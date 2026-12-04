// Regression tests for the 0.2.2 fixes: descending indexes and decimal precision
// in db pull, --rename with too many dots, --port validation and Unicode case
// folding on SQLite.
import Database from 'better-sqlite3';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ArgsError, parseArgs, parseRenameFlags } from '../src/cli/args';
import { main } from '../src/cli/index';
import { MemoryStream } from '../src/cli/ui';
import { index, kastor, table, t, toSchemaIR } from '../src/index';
import type { SchemaIR } from '../src/index';
import { generateSchema } from '../src/migrate/codegen';
import { diffSchemas } from '../src/migrate/diff';
import { planStatements } from '../src/migrate/engine';
import { sqlite } from '../src/sqlite';
import { postgresDialect, cockroachDialect } from '../src/dialects/postgres/dialect';
import { sqliteDialect } from '../src/dialects/sqlite/dialect';
import { mysqlDialect } from '../src/dialects/mysql/dialect';
import { mssqlDialect } from '../src/dialects/mssql/dialect';
import { oracleDialect } from '../src/dialects/oracle/dialect';
import { mongoDialect } from '../src/dialects/mongodb/index';

const events = table('events', { id: t.id(), kind: t.string(40), createdAt: t.datetime() }, { indexes: (c) => [index(c.createdAt, c.id).desc(c.createdAt), index(c.kind).desc()] });
const empty: SchemaIR = { tables: [], enums: [] } as unknown as SchemaIR;

describe('descending indexes', () => {
  it('keeps the sort order in the schema IR', () => {
    const ir = toSchemaIR({ events });
    const idx = ir.tables[0]!.indexes;
    expect(idx.find((i) => i.columns.length === 2)?.desc).toEqual(['createdAt']);
    expect(idx.find((i) => i.columns[0] === 'kind')?.desc).toEqual(['kind']);
  });

  it('writes DESC in CREATE INDEX on every SQL database and -1 on MongoDB', () => {
    const after = toSchemaIR({ events });
    for (const dialect of [postgresDialect, cockroachDialect, sqliteDialect, mysqlDialect, mssqlDialect, oracleDialect]) {
      const { ops } = diffSchemas(empty, after, { dialect });
      const sql = planStatements(dialect, empty, ops).flatMap((s) => s.statements).join('\n');
      expect(sql, dialect.name).toMatch(/"?\[?createdAt\]?"?`? DESC, ["`[]?id/);
    }
    const { ops } = diffSchemas(empty, after, { dialect: mongoDialect });
    const mongo = planStatements(mongoDialect, empty, ops).flatMap((s) => s.statements).join('\n');
    expect(mongo).toContain('"createdAt":-1');
  });

  it('sees a change of sort order as a change', () => {
    const asc = toSchemaIR({ events: table('events', { id: t.id(), kind: t.string(40), createdAt: t.datetime() }, { indexes: (c) => [index(c.createdAt, c.id), index(c.kind)] }) });
    const { ops } = diffSchemas(asc, toSchemaIR({ events }), { dialect: postgresDialect });
    expect(ops.some((o) => o.kind === 'createIndex')).toBe(true);
  });

  it('db pull reads DESC back on SQLite, and a pulled schema diffs clean', async () => {
    const conn = new Database(':memory:');
    const adapter = sqlite(conn);
    const after = toSchemaIR({ events });
    const { ops } = diffSchemas(empty, after, { dialect: sqliteDialect });
    for (const s of planStatements(sqliteDialect, empty, ops).flatMap((p) => p.statements)) conn.exec(s);
    const live = await adapter.dialect.introspect!(adapter.executor);
    const pulled = live.tables.find((x) => x.name === 'events')!;
    expect(pulled.indexes.find((i) => i.columns.length === 2)?.desc).toEqual(['createdAt']);
    const code = generateSchema(live, { dialect: sqliteDialect, source: 'sqlite' }).code;
    expect(code).toContain('index(c.createdAt, c.id).desc(c.createdAt)');
    expect(code).toContain('index(c.kind).desc()');
    expect(diffSchemas(live, after, { dialect: sqliteDialect }).ops).toEqual([]);
  });
});

describe('decimal precision in db pull', () => {
  it('reads DECIMAL(p) as a scale of 0 and writes t.decimal(p, 0)', async () => {
    const conn = new Database(':memory:');
    conn.exec('CREATE TABLE prices (id INTEGER PRIMARY KEY AUTOINCREMENT, whole DECIMAL(10) NOT NULL, exact DECIMAL(12, 4) NOT NULL)');
    const adapter = sqlite(conn);
    const live = await adapter.dialect.introspect!(adapter.executor);
    const cols = live.tables[0]!.columns;
    expect(cols.find((c) => c.name === 'whole')).toMatchObject({ precision: 10, scale: 0 });
    const code = generateSchema(live, { dialect: sqliteDialect, source: 'sqlite' }).code;
    expect(code).toContain('whole: t.decimal(10, 0)');
    expect(code).toContain('exact: t.decimal(12, 4)');
  });

  it('never turns a precision without a scale into decimal(10, 2)', () => {
    const ir = { tables: [{ name: 'p', columns: [{ name: 'id', type: 'int', nullable: false, default: { kind: 'autoincrement' } }, { name: 'n', type: 'decimal', nullable: false, precision: 10 }], primaryKey: ['id'], indexes: [], foreignKeys: [] }] } as unknown as SchemaIR;
    expect(generateSchema(ir, { dialect: postgresDialect, source: 'postgres' }).code).toContain('n: t.decimal(10, 0)');
  });
});

describe('--rename', () => {
  it('refuses names with more than one dot instead of dropping a part', () => {
    expect(() => parseRenameFlags(['a.b.c:x'])).toThrow(ArgsError);
    expect(() => parseRenameFlags(['a.b.c:x'])).toThrow(/at most one dot/);
    expect(() => parseRenameFlags(['users.name:users.full.name'])).toThrow(/at most one dot/);
  });

  it('refuses empty parts and a table renamed to a column', () => {
    expect(() => parseRenameFlags(['users.:x'])).toThrow(/empty/);
    expect(() => parseRenameFlags(['users:accounts.name'])).toThrow(/table rename/);
  });

  it('still parses the two valid forms', () => {
    expect(parseRenameFlags(['users:accounts', 'users.name:fullName'])).toEqual([
      { kind: 'table', from: 'users', to: 'accounts' },
      { kind: 'column', table: 'users', from: 'name', to: 'fullName' },
    ]);
  });
});

describe('--port', () => {
  it('refuses an empty number instead of reading it as 0', () => {
    expect(() => parseArgs(['studio', '--port='])).toThrow(/needs a number/);
  });

  const root = resolve('.');
  const posix = (p: string): string => p.split(String.fromCharCode(92)).join('/');
  let dir: string;
  beforeAll(() => {
    mkdirSync(join(root, '.kastor'), { recursive: true });
    dir = mkdtempSync(join(root, '.kastor', 'port-range-'));
    writeFileSync(join(dir, 'schema.ts'), `import { table, t } from '${posix(join(root, 'src/core/schema'))}';\nexport const users = table('users', { id: t.id() });\n`);
    writeFileSync(join(dir, 'kastor.config.ts'), `import Database from 'better-sqlite3';\nimport { sqlite } from '${posix(join(root, 'src/sqlite'))}';\nexport default { schema: './schema.ts', adapter: () => sqlite(new Database(':memory:')), migrations: './kastor/migrations' };\n`);
  });
  afterAll(() => rmSync(dir, { recursive: true, force: true }));

  it.each([['99999'], ['65536'], ['1.5'], ['-3']])('prints a clear message for --port %s', async (value) => {
    const stderr = new MemoryStream();
    const code = await main(['studio', '--port', value], { cwd: dir, stdout: new MemoryStream(), stderr, env: { NO_COLOR: '1' }, prompt: null, openUrl: () => undefined });
    expect(code).toBe(1);
    expect(stderr.text).toContain(`--port is ${Number(value)}, which is not a port.`);
    expect(stderr.text).toContain('1 to 65535');
  });
});

describe('SQLite Unicode case folding', () => {
  const words = table('words', { id: t.id(), text: t.string(40) });
  const seed = async (unicodeCase: boolean) => {
    const conn = new Database(':memory:');
    conn.exec('CREATE TABLE words (id INTEGER PRIMARY KEY AUTOINCREMENT, text TEXT NOT NULL)');
    const db = kastor({ adapter: sqlite(conn, { unicodeCase }), schema: { words } });
    await db.words.createMany({ data: [{ text: 'Élan' }, { text: 'ÇA VA' }, { text: 'plain' }] });
    return db;
  };

  it('built in LOWER() is ASCII only, which is why the option exists', async () => {
    const db = await seed(false);
    expect(await db.words.count({ where: { text: { equals: 'élan', mode: 'insensitive' } } })).toBe(0);
  });

  it('matches non ASCII letters case insensitively with unicodeCase', async () => {
    const db = await seed(true);
    expect(await db.words.count({ where: { text: { equals: 'élan', mode: 'insensitive' } } })).toBe(1);
    expect(await db.words.count({ where: { text: { contains: 'ça', mode: 'insensitive' } } })).toBe(1);
    expect(await db.words.count({ where: { text: { startsWith: 'PLA', mode: 'insensitive' } } })).toBe(1);
  });

  it('says which drivers cannot do it', () => {
    const bunLike = { prepare: () => ({}), query: () => ({}), run: () => ({}), close: () => undefined };
    expect(() => sqlite(bunLike as never, { unicodeCase: true })).toThrow(/needs a driver that can register SQL functions/);
  });
});

describe('SQLite Unicode case folding on node:sqlite', async () => {
  const mod = await import(/* @vite-ignore */ String('node:sqlite')).catch(() => null);
  const DatabaseSync = mod?.DatabaseSync as (new (path: string) => { exec(sql: string): void; function?: unknown }) | undefined;
  const can = Boolean(DatabaseSync && typeof DatabaseSync.prototype.function === 'function');
  it.skipIf(!can)('registers the Unicode functions on DatabaseSync', async () => {
    const conn = new DatabaseSync!(':memory:');
    conn.exec("CREATE TABLE words (id INTEGER PRIMARY KEY AUTOINCREMENT, text TEXT NOT NULL); INSERT INTO words (text) VALUES ('Élan')");
    const words = table('words', { id: t.id(), text: t.string(40) });
    const db = kastor({ adapter: sqlite(conn as never, { unicodeCase: true }), schema: { words } });
    expect(await db.words.count({ where: { text: { equals: 'élan', mode: 'insensitive' } } })).toBe(1);
  });
});
