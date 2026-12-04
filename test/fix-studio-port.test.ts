import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createServer, type Server } from 'node:net';
import { join, resolve } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { main } from '../src/cli/index';
import { MemoryStream } from '../src/cli/ui';

const root = resolve('.');
const posix = (p: string): string => p.split(String.fromCharCode(92)).join('/');

describe('kastor studio when the port is taken', () => {
  let dir: string;
  let blocker: Server;
  let port: number;

  beforeAll(async () => {
    mkdirSync(join(root, '.kastor'), { recursive: true });
    dir = mkdtempSync(join(root, '.kastor', 'port-'));
    blocker = createServer();
    await new Promise<void>((done) => blocker.listen(0, '127.0.0.1', done));
    port = (blocker.address() as { port: number }).port;
    writeFileSync(join(dir, 'schema.ts'), `import { table, t } from '${posix(join(root, 'src/core/schema'))}';\nexport const users = table('users', { id: t.id() });\n`);
    writeFileSync(
      join(dir, 'kastor.config.ts'),
      `import Database from 'better-sqlite3';
import { sqlite } from '${posix(join(root, 'src/sqlite'))}';
export default {
  schema: './schema.ts',
  adapter: () => sqlite(new Database(':memory:')),
  migrations: './kastor/migrations',
  studio: { port: ${port} },
};
`,
    );
  });
  afterAll(async () => {
    await new Promise((done) => blocker.close(done));
    rmSync(dir, { recursive: true, force: true });
  });

  const run = async (argv: string[]): Promise<{ code: number; err: string }> => {
    const stderr = new MemoryStream();
    const code = await main(argv, { cwd: dir, stdout: new MemoryStream(), stderr, env: { NO_COLOR: '1' }, prompt: null, openUrl: () => undefined });
    return { code, err: stderr.text };
  };

  it('names the port from kastor.config.ts', async () => {
    const r = await run(['studio']);
    expect(r.code).toBe(1);
    expect(r.err).toContain(`Port ${port} is taken.`);
  });

  it('names the port from --port', async () => {
    const r = await run(['studio', '--port', String(port)]);
    expect(r.code).toBe(1);
    expect(r.err).toContain(`Port ${port} is taken.`);
  });
});
