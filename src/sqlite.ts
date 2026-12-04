/**
 * kastor-orm/sqlite: SQLite through better-sqlite3, node:sqlite (`DatabaseSync`)
 * or bun:sqlite. The driver is detected from the object you pass.
 *
 * ```ts
 * import Database from 'better-sqlite3'
 * import { sqlite } from 'kastor-orm/sqlite'
 * const db = kastor({ adapter: sqlite(new Database('app.db')), schema })
 * ```
 */
import { errors } from './core/errors';
import type { Adapter } from './core/ir';
import { sqliteDialect } from './dialects/sqlite/dialect';
import { detectSyncDriver, syncConnection, type SyncSqliteDriver } from './dialects/sqlite/drivers';
import { syncExecutor } from './dialects/sqlite/executor-sync';

export interface SqliteOptions {
  /**
   * Foreign key enforcement (`PRAGMA foreign_keys`). SQLite itself leaves it
   * off unless the build says otherwise; kastor turns it on. Default `true`.
   */
  foreignKeys?: boolean;
  /**
   * SQLite's built in `LOWER()` and `UPPER()` only change ASCII letters, so
   * `mode: 'insensitive'` does not match `Élan` with `élan`. With `true`,
   * kastor replaces both functions on this connection with JavaScript's
   * Unicode aware `toLowerCase()` and `toUpperCase()`. Needs better-sqlite3
   * or a node:sqlite with `DatabaseSync#function` (Node 22.13 and later).
   * Rebuild expression indexes that use LOWER() or UPPER() after turning it on.
   * Default `false`.
   */
  unicodeCase?: boolean;
}

type FunctionRegistry = { function?: (name: string, options: { deterministic: boolean }, fn: (value: unknown) => unknown) => unknown };

/** Replaces LOWER() and UPPER() with Unicode aware versions on drivers that can register functions. */
function registerUnicodeCase(db: SyncSqliteDriver): void {
  const kind = detectSyncDriver(db);
  const register = (db as FunctionRegistry).function;
  if (kind === 'bun:sqlite' || typeof register !== 'function') {
    throw errors.invalidArgument(
      `sqlite({ unicodeCase: true }) needs a driver that can register SQL functions, and ${kind ?? 'this driver'} cannot.`,
      'Use better-sqlite3 or node:sqlite on Node 22.13 or later, or keep a lower case copy of the column and filter on it.',
    );
  }
  const lower = (v: unknown) => (typeof v === 'string' ? v.toLowerCase() : v);
  const upper = (v: unknown) => (typeof v === 'string' ? v.toUpperCase() : v);
  register.call(db, 'lower', { deterministic: true }, lower);
  register.call(db, 'upper', { deterministic: true }, upper);
}

/** Adapter for a better-sqlite3 Database, a node:sqlite DatabaseSync or a bun:sqlite Database. */
export function sqlite(db: SyncSqliteDriver, options: SqliteOptions = {}): Adapter {
  if (options.unicodeCase) registerUnicodeCase(db);
  const connection = syncConnection(db);
  connection.execute(`PRAGMA foreign_keys = ${options.foreignKeys === false ? 'OFF' : 'ON'}`, []);
  return { dialect: sqliteDialect, executor: syncExecutor(connection) };
}

export { sqliteDialect, sqliteHooks } from './dialects/sqlite/dialect';
export { detectSyncDriver, syncConnection } from './dialects/sqlite/drivers';
export { syncExecutor } from './dialects/sqlite/executor-sync';
export { needsForeignKeysOff } from './dialects/sqlite/ddl';
export type {
  BetterSqliteLike,
  BunSqliteLike,
  NodeSqliteLike,
  SyncSqliteDriver,
  SyncSqliteKind,
} from './dialects/sqlite/drivers';
export type { SyncSqliteConnection } from './dialects/sqlite/executor-sync';
