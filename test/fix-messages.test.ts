import Database from 'better-sqlite3';
import { describe, expect, it } from 'vitest';
import { kastor, t, table } from '../src/index';
import { sqlite } from '../src/sqlite';

const events = table('events', { id: t.id(), at: t.datetime() });

describe('validation messages', () => {
  it('says an invalid Date is invalid instead of calling it a Date', async () => {
    const adapter = sqlite(new Database(':memory:'));
    const db = kastor({ adapter, schema: { events } });
    await expect(db.events.create({ data: { at: new Date('nope') } })).rejects.toThrow('expected a valid Date, got an invalid Date');
    await adapter.executor.close?.();
  });
});
