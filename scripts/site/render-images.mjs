// Renders the PNG images (social preview, Open Graph images) with a headless
// Edge or Chrome. Templates are plain HTML pages built from the same art as
// the site. Run with: node scripts/build-site.mjs --images
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { pathToFileURL } from 'node:url';
import { logo } from './art/brand.mjs';
import { DATABASES, dbSymbol } from './art/icons.mjs';
import { illustration } from './art/illustrations.mjs';
import { heroScene } from './art/linocut.mjs';
import { VERSION } from './layout.mjs';

const BROWSERS = [
  process.env.KASTOR_BROWSER,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/microsoft-edge',
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700;800&family=Zilla+Slab:wght@700&display=block">';
// The site stylesheet gives the cards the same tokens and the same scene colors as the pages.
const SITE_CSS = readFileSync(new URL('./static/site.css', import.meta.url), 'utf8');

function base(w, h, body, extra = '') {
  return `<!doctype html><html data-theme="light"><head><meta charset="utf-8">${FONTS}<style>${SITE_CSS}
*,*::before,*::after{box-sizing:border-box;animation:none!important;transition:none!important}
html,body{margin:0;width:${w}px;height:${h}px;overflow:hidden}
body{position:relative;background:var(--bg);color:var(--fg);font-family:var(--font-sans);-webkit-font-smoothing:antialiased}
.og-brand{display:flex;align-items:center;gap:12px;font:700 34px var(--font-display);color:var(--fg)}
.og-brand svg{width:36px;height:36px}
.og-ver{font:700 15px var(--font-mono);border:2px solid var(--edge);border-radius:3px;padding:3px 8px;transform:rotate(-3deg);margin-left:6px}
.og-h{font-family:var(--font-display);font-weight:700;line-height:.98;letter-spacing:-.015em;color:var(--fg)}
.og-h em{font-style:normal;color:var(--k-ember-t)}
.og-chip{display:inline-flex;align-items:center;gap:8px;height:38px;padding:0 14px 0 10px;border:2px solid var(--edge);border-radius:5px 7px 4px 6px;background:var(--card);box-shadow:2px 2px 0 var(--ink-edge);font:600 16px var(--font-sans);color:var(--fg)}
.og-chip svg{width:20px;height:20px}
.og-frame{position:absolute;border:3px solid var(--edge);border-radius:12px 16px 10px 15px;background:var(--k-sky);overflow:hidden;box-shadow:8px 8px 0 var(--ink-edge)}
.og-frame .kx-print{position:absolute;top:0;left:50%;height:100%;aspect-ratio:40/21;transform:translateX(-50%)}
.og-kicker{font:700 16px var(--font-mono);letter-spacing:.12em;text-transform:uppercase;color:var(--fg-2)}
.og-kicker b{display:inline-block;padding:4px 8px;border:2px solid var(--k-ember-t);border-radius:3px;color:var(--k-ember-t);transform:rotate(-4deg);margin-right:10px}
.og-foot{position:absolute;font:700 15px var(--font-mono);letter-spacing:.06em;color:var(--fg-2)}
.og-kerf{position:absolute;left:0;width:100%;height:14px;color:var(--line-3)}
${extra}
</style></head><body>${body}</body></html>`;
}

function chips(list) {
  return list.map((d) => `<span class="og-chip"><svg viewBox="0 0 24 24">${dbSymbol(d, 'currentColor')}</svg>${esc(d.name)}</span>`).join('');
}

const kerfLine = (y) => {
  let d = 'M0 10';
  for (let x = 0; x < 1400; x += 24) d += ' l12 -8 l12 8';
  return `<svg class="og-kerf" style="top:${y}px" viewBox="0 0 1400 20" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2"/></svg>`;
};

/** The large brand card used for the GitHub social preview and docs/og.png: the timber yard print beside the title. */
export function brandCard(w, h) {
  const k = h / 630;
  const shown = DATABASES.filter((d) => ['postgres', 'mysql', 'sqlite', 'mongodb'].includes(d.id));
  return base(
    w,
    h,
    `<div style="position:absolute;left:${60 * k}px;top:${54 * k}px;width:${560 * k}px">
  <div class="og-brand">${logo({ size: 36, id: 'og-logo' })}kastor<span class="og-ver">${VERSION}</span></div>
  <div class="og-h" style="font-size:${70 * k}px;margin-top:${40 * k}px">The TypeScript ORM for <em>every database</em>.</div>
  <div style="font-size:${23 * k}px;color:var(--fg-2);margin-top:${22 * k}px;line-height:1.45">Schema in plain TypeScript, types as you type. No generate step. Nested includes in one query.</div>
  <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:${28 * k}px">${chips(shown)}<span class="og-chip" style="padding-left:14px">+6 more</span></div>
</div>
<div class="og-frame" style="left:${650 * k}px;top:${54 * k}px;width:${w - 650 * k - 52 * k}px;height:${470 * k}px"><div class="kx-print">${heroScene({ id: 'og' })}</div></div>
<div class="og-foot" style="left:${650 * k}px;bottom:${40 * k}px">kwy404.github.io/kastor</div>`,
  );
}

const SECTION = { migrate: ['MIGRATE', 'migrate'], frameworks: ['SETUPS', 'frameworks'] };

/** One Open Graph image per guide: the title and a spot print. */
export function guideCard(meta, w = 1200, h = 630) {
  const pt = meta.lang === 'pt-BR';
  const [label, kind] = SECTION[meta.section] || [pt ? 'GUIA' : 'GUIDE', 'guide'];
  const len = meta.h1.length;
  const size = len > 70 ? 50 : len > 50 ? 58 : 66;
  return base(
    w,
    h,
    `<div style="position:absolute;left:64px;top:56px" class="og-brand">${logo({ size: 36, id: 'og-logo' })}kastor</div>
<div style="position:absolute;left:64px;top:170px;width:560px">
  <div class="og-kicker"><b>${label}</b>${esc(meta.crumb.toUpperCase())}</div>
  <div class="og-h" style="font-size:${size}px;margin-top:26px">${esc(meta.h1)}</div>
</div>
<div class="og-frame" style="right:60px;top:150px;width:480px;height:300px;background:var(--card)">${illustration(kind, { id: 'og-il' }).replace('width="320" height="200"', 'width="100%" height="100%"')}</div>
${kerfLine(520)}
<div class="og-foot" style="left:64px;bottom:40px;display:flex;gap:28px"><span>kwy404.github.io/kastor</span><span>${esc(meta.readTime)}</span></div>`,
  );
}

function findBrowser() {
  return BROWSERS.find((b) => existsSync(b));
}

function shoot(browser, profile, html, png, w, h) {
  return new Promise((resolve) => {
    if (existsSync(png)) rmSync(png);
    const child = spawn(browser, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', `--user-data-dir=${profile}`, '--virtual-time-budget=6000', `--window-size=${w},${h}`, `--screenshot=${png}`, pathToFileURL(html).href], { stdio: 'ignore' });
    const started = Date.now();
    const timer = setInterval(() => {
      const done = existsSync(png) && statSync(png).size > 0;
      if (done || Date.now() - started > 45000) {
        clearInterval(timer);
        setTimeout(() => {
          try {
            child.kill();
          } catch {
            // already gone
          }
          resolve(done);
        }, 400);
      }
    }, 250);
  });
}

/** Renders the social preview, docs/og.png and one card per guide. */
export async function renderImages(root, guides) {
  const browser = findBrowser();
  if (!browser) throw new Error('No Edge or Chrome found: set KASTOR_BROWSER to a Chromium based browser');
  const work = mkdtempSync(join(tmpdir(), 'kastor-img-'));
  const profile = join(work, 'profile');
  mkdirSync(join(root, 'docs', 'og'), { recursive: true });
  const jobs = [
    ['social-preview', brandCard(1280, 640), join(root, 'assets', 'social-preview.png'), 1280, 640],
    ['og', brandCard(1200, 630), join(root, 'docs', 'og.png'), 1200, 630],
    ...guides.map((g) => [`og-${g.meta.lang}-${g.meta.slug}`, guideCard(g.meta), join(root, 'docs', 'og', `${g.meta.lang === 'pt-BR' ? 'pt-br-' : ''}${g.meta.slug}.png`), 1200, 630]),
  ];
  const results = [];
  for (const [name, html, png, w, h] of jobs) {
    const file = join(work, `${name}.html`);
    writeFileSync(file, html);
    const ok = await shoot(browser, join(profile, name), file, png, w, h);
    results.push([png, ok]);
    console.log(`${ok ? 'rendered' : 'FAILED  '} ${relative(root, png)}`);
  }
  try {
    rmSync(work, { recursive: true, force: true });
  } catch {
    // the browser may still hold the profile for a moment
  }
  return results;
}
