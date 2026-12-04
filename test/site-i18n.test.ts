// The site build fails when a locale misses a string or a localized page still
// shows English interface text. These tests pin that check down.
import { readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkLocales } from '../scripts/site/i18n-check.mjs';

const dir = resolve('scripts/site/i18n');
const load = (l: string) => JSON.parse(readFileSync(join(dir, `${l}.json`), 'utf8'));
const all = Object.fromEntries(['en', 'pt', 'es', 'ja'].map((l) => [l, load(l)]));
const localeOf = (rel: string) => (rel.startsWith('pt-br/') ? 'pt' : (/^(pt|es|ja)\//.exec(rel)?.[1] ?? null));

describe('site translations', () => {
  it('every locale has every English key', () => {
    expect(checkLocales(all, {}, localeOf)).toEqual([]);
  });

  it('reports a key missing in a locale', () => {
    const es = structuredClone(all.es);
    delete es.docs.breadcrumb;
    const problems: string[] = checkLocales({ ...all, es }, {}, localeOf);
    expect(problems).toEqual([expect.stringContaining('es.json misses "docs.breadcrumb"')]);
  });

  it('reports an English label on a localized page', () => {
    const page = '<button aria-label="Copy src/app.ts"><span>Copy</span></button><nav aria-label="Breadcrumb"></nav>';
    const problems: string[] = checkLocales(all, { 'pt-br/x.html': page, 'x.html': page }, localeOf);
    expect(problems.some((p) => p.includes('pt-br/x.html') && p.includes('"Copy"'))).toBe(true);
    expect(problems.some((p) => p.includes('"Breadcrumb"'))).toBe(true);
    expect(problems.some((p) => p.startsWith('x.html'))).toBe(false);
  });

  it('the built Portuguese guides have no English copy buttons', () => {
    const out = resolve('docs/pt-br');
    for (const f of readdirSync(out).filter((x) => x.endsWith('.html'))) {
      const html = readFileSync(join(out, f), 'utf8');
      expect(html, f).not.toMatch(/<span>Copy<\/span>|aria-label="Copy /);
      if (html.includes('class="frame-copy"')) expect(html, f).toContain('<span>Copiar</span>');
    }
  });
});
