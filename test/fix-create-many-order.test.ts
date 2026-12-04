import Database from 'better-sqlite3';
import { afterAll, describe, expect, it } from 'vitest';
import { kastor, t, table, toSchemaIR } from '../src/index';
import { sqlite } from '../src/sqlite';
import { createSchema } from './pg-sqlite-shared';

const users = table('users', { id: t.id(), name: t.string(50), age: t.int().nullable() });
const schema = { users };
const adapter = sqlite(new Database(':memory:'));
await createSchema(adapter.dialect, adapter.executor, toSchemaIR(schema));
const db = kastor({ adapter, schema });
afterAll(() => adapter.executor.close?.());

describe('createManyAndReturn', () => {
  it('returns rows in the order they were passed, even when their columns differ', async () => {
    const rows = await db.users.createManyAndReturn({ data: [{ name: 'a' }, { name: 'b', age: 1 }, { name: 'c' }, { name: 'd', age: 2 }] });
    expect(rows.map((r) => r.name)).toEqual(['a', 'b', 'c', 'd']);
    expect(rows.map((r) => r.age)).toEqual([null, 1, null, 2]);
  });
});
