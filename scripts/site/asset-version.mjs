// One version for every script and stylesheet the site pages load: the first 10 hex characters of
// a sha256 over the asset sources. Pages and modules ask for their files with ?v=<version>, so a
// browser that cached an old site.js never runs it against new markup. Existing ?v= stamps and
// CRLF line endings are ignored while hashing, so the result is the same on every checkout.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const STAMP = /\?v=[0-9a-f]{10}/g;
/** The files the version covers, relative to docs/. */
export const ASSETS = ['site.css', 'site.js', 'seasons.js', 'assets/pg-app.js', 'assets/pg-kastor.js', 'assets/pg-presets.js', 'assets/pg-worker.js'];

export function assetVersion(docs) {
  const h = createHash('sha256');
  for (const rel of ASSETS) {
    const file = join(docs, rel);
    if (existsSync(file)) h.update(readFileSync(file, 'utf8').replace(/\r\n/g, '\n').replace(STAMP, ''));
  }
  return h.digest('hex').slice(0, 10);
}

/** Adds ?v= to the relative module imports of a script: from './x.js', import('./x.js'), new URL('./x.js', import.meta.url). */
export function stampImports(text, v) {
  return text
    .replace(/(\bfrom\s*['"]|\bimport\s*\(\s*['"])(\.{1,2}\/[^'"?]+\.js)(\?v=[0-9a-f]{10})?(['"])/g, `$1$2?v=${v}$4`)
    .replace(/(new URL\(\s*['"])(\.{1,2}\/[^'"?]+\.js)(\?v=[0-9a-f]{10})?(['"]\s*,\s*import\.meta\.url)/g, `$1$2?v=${v}$4`);
}

let current = '';
/** The version the page head asks for; empty until the build has set it. */
export const setAssetVersion = (v) => { current = v; };
export const assetQuery = () => (current ? `?v=${current}` : '');
