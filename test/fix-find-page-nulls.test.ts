import Database from 'better-sqlite3';
import { afterAll, describe, expect, it } from 'vitest';
import type { Executor } from '../src/core/ir';
import { kastor, t, table, toSchemaIR } from '../src/index';
import { postgresDialect } from '../src/postgres';
import { sqlite } from '../src/sqlite';
import { createSchema } from './pg-sqlite-shared';

const items = table('items', { id: t.id(), name: t.string(20), rank: t.int().nullable() });
const schema = { items };
const adapter = sqlite(new Database(':memory:'));
await createSchema(adapter.dialect, adapter.executor, toSchemaIR(schema));
const db = kastor({ adapter, schema });
await db.items.createMany({
  data: [
    { name: 'a', rank: 2 },
    { name: 'b', rank: null },
    { name: 'c', rank: 1 },
    { name: 'd', rank: null },
    { name: 'e', rank: 2 },
    { name: 'f', rank: 3 },
  ],
});
afterAll(() => adapter.executor.close?.());

async function walk(orderBy: object, first: number): Promise<string[]> {
  const seen: string[] = [];
  let after: string | undefined;
  for (let guard = 0; guard < 10; guard++) {
    const page = await db.items.findPage({ first, orderBy, after } as never);
    seen.push(...page.items.map((i: { name: string }) => i.name));
    if (!page.pageInfo.hasNextPage) break;
    after = page.pageInfo.endCursor!;
  }
  return seen;
}

describe('findPage over a nullable column', () => {
  it('visits every row once going forward, nulls first on ascending order', async () => {
    const all = (await db.items.findMany({ orderBy: [{ rank: 'asc' }, { id: 'asc' }] })).map((i) => i.name);
    expect(all).toEqual(['b', 'd', 'c', 'a', 'e', 'f']);
    expect(await walk([{ rank: 'asc' }, { id: 'asc' }], 2)).toEqual(all);
    expect(await walk([{ rank: 'asc' }, { id: 'asc' }], 1)).toEqual(all);
  });

  it('visits every row once on descending order, where nulls come last', async () => {
    const all = (await db.items.findMany({ orderBy: [{ rank: 'desc' }, { id: 'asc' }] })).map((i) => i.name);
    expect(all).toEqual(['f', 'a', 'e', 'c', 'b', 'd']);
    expect(await walk([{ rank: 'desc' }, { id: 'asc' }], 2)).toEqual(all);
    expect(await walk([{ rank: 'desc' }, { id: 'asc' }], 1)).toEqual(all);
  });

  it('honours an explicit nulls position', async () => {
    const order = [{ rank: { sort: 'asc', nulls: 'last' } }, { id: 'asc' }];
    const all = (await db.items.findMany({ orderBy: order as never })).map((i) => i.name);
    expect(all).toEqual(['c', 'a', 'e', 'f', 'b', 'd']);
    expect(await walk(order, 2)).toEqual(all);
  });

  it('pages backwards across the nulls', async () => {
    const order = [{ rank: 'asc' }, { id: 'asc' }];
    const last = await db.items.findPage({ first: 2, orderBy: order as never, after: (await db.items.findPage({ first: 4, orderBy: order as never })).pageInfo.endCursor! });
    expect(last.items.map((i) => i.name)).toEqual(['e', 'f']);
    const back = await db.items.findPage({ first: 3, orderBy: order as never, before: last.pageInfo.startCursor! } as never);
    expect(back.items.map((i: { name: string }) => i.name)).toEqual(['d', 'c', 'a']);
  });

  it('moves a findMany cursor past nulls the same way', async () => {
    const rows = await db.items.findMany({ cursor: { id: 4 }, orderBy: [{ rank: 'asc' }, { id: 'asc' }] });
    expect(rows.map((i) => i.name)).toEqual(['d', 'c', 'a', 'e', 'f']);
  });

  it('puts NULL last in the keyset on PostgreSQL, where NULL sorts as the largest value', () => {
    const exec: Executor = { query: async () => ({ rows: [] }), transaction: (fn) => fn(exec) };
    const pg = kastor({ adapter: { dialect: postgresDialect, executor: exec }, schema });
    const cursor = Buffer.from(JSON.stringify([2, 1])).toString('base64url');
    const sql = pg.items.findPage({ first: 2, orderBy: { rank: 'asc' }, after: cursor }).toSQL()[0]!.sql;
    expect(sql).not.toContain('"id" IS NULL');
    expect(sql).toContain('("t0"."rank" > $1) OR ("t0"."rank" IS NULL)');
  });
});
