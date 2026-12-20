// Shared page chrome for the kastor site: head, top bar, docs sidebar,
// search dialog and footer. Used by scripts/build-site.mjs. The look is
// described in scripts/site/DESIGN.md (the timber yard print).
import { readFileSync } from 'node:fs';
import { logo } from './art/brand.mjs';
import { GLYPHS } from './art/glyphs.mjs';
import { DATABASES, sprite as brandSprite } from './art/icons.mjs';
import { illustration } from './art/illustrations.mjs';
import { kerf } from './art/linocut.mjs';
import { assetQuery } from './asset-version.mjs';

export const SITE = 'https://kwy404.github.io/kastor/';
export const VERSION = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8')).version;
export const MONSOON_CSS = 'https://cdn.jsdelivr.net/npm/monsooncss@0.2.0/dist/monsoon.min.css';
export const VOODOO_JS = 'https://cdn.jsdelivr.net/npm/voodoojs@1.1.1/dist/voodoo.full.min.js';
export const GITHUB = 'https://github.com/kwy404/kastor';
export const NPM = 'https://www.npmjs.com/package/kastor-orm';
export const AUTHOR_GH = 'https://github.com/kwy404';
export const AUTHOR_IN = 'https://www.linkedin.com/in/alexandre-silva-173687256/';
export const UPDATED = '2026-12-04';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The four languages of the home page. */
export const LANGS = ['en', 'pt', 'es', 'ja'];
const HOME_PATH = { en: '', pt: 'pt/', es: 'es/', ja: 'ja/' };
export const homePath = (lang) => HOME_PATH[lang];
const STRINGS = Object.fromEntries(LANGS.map((l) => [l, JSON.parse(readFileSync(new URL(`./i18n/${l}.json`, import.meta.url), 'utf8'))]));
/** Strings for a language; the Portuguese guides (pt-BR) use the pt file. */
export function strings(lang = 'en') {
  return STRINGS[lang === 'pt-BR' ? 'pt' : lang] || STRINGS.en;
}
const short = (lang) => (lang === 'pt-BR' ? 'pt' : lang || 'en');

export const MORE = [
  ['Monsoon', 'https://kwy404.github.io/monsoon/', 'Utility-first CSS with no build step'],
  ['Voodoo.js', 'https://kwy404.github.io/Voodoo.js/', 'Reactive attributes for plain HTML'],
  ['glyphfox', 'https://kwy404.github.io/glyphfox/', 'Icons that move, morph and fuse'],
  ['breakhound', 'https://kwy404.github.io/breakhound/', 'Find bugs in any JavaScript library'],
  ['vueleap', 'https://kwy404.github.io/vueleap/', 'Vue 2 to Vue 3 migration'],
  ['graphemely', 'https://kwy404.github.io/graphemely/', 'Grapheme aware string utilities'],
  ['numberparrot', 'https://kwy404.github.io/numberparrot/', 'Parse localized numbers'],
  ['edgegoat', 'https://kwy404.github.io/edgegoat/', 'Edge case inputs for testing'],
  ['cookieowl', 'https://kwy404.github.io/cookieowl/', 'Cookie consent that blocks trackers first'],
  ['installkite', 'https://kwy404.github.io/installkite/', 'Make any website an installable PWA'],
  ['a11ymedic', 'https://kwy404.github.io/a11ymedic/', 'Accessibility checks with the exact fix'],
  ['fontsketch', 'https://kwy404.github.io/fontsketch/', 'Create your own font in the browser'],
];

export function ui(name, cls = 'ic') {
  return `<svg class="${cls}" aria-hidden="true"><use href="#u-${name}"/></svg>`;
}
export function icon(name, cls = 'bic') {
  return `<svg class="${cls}" aria-hidden="true"><use href="#ic-${name}"/></svg>`;
}
export function dbIcon(id, cls = 'dbic') {
  return `<svg class="${cls}" aria-hidden="true"><use href="#db-${id}"/></svg>`;
}
export function rtIcon(id, cls = 'rtic') {
  return `<svg class="${cls}" aria-hidden="true"><use href="#rt-${id}"/></svg>`;
}

export function sprite() {
  const glyphs = Object.entries(GLYPHS)
    .map(([n, d]) => `<symbol id="u-${n}" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${d}</g></symbol>`)
    .join('');
  return `<svg class="sprite" aria-hidden="true" focusable="false">${glyphs}${brandSprite()}</svg>`;
}

const THEME_SNIPPET = `<script>(function(){try{var t=localStorage.getItem('voodoo:theme');if(t&&t.charAt(0)==='"')t=JSON.parse(t);var r=document.documentElement;if(t==='light'||t==='dark'){r.setAttribute('data-theme',t);r.style.colorScheme='only '+t}else{r.removeAttribute('data-theme')}}catch(e){}})();</script>`;

/** Keeps the chosen theme in browsers that force dark pages: `only light` or `only dark`, in the meta and inline. */
const FORCE_SCHEME = `<script>(function(){var r=document.documentElement,q=matchMedia('(prefers-color-scheme: light)');function t(){var a=r.getAttribute('data-theme');if(a==='light'||a==='dark')return a;return q.matches?'light':'dark'}function p(){var c='only '+t(),m=document.querySelectorAll('meta[name=color-scheme]'),i;if(r.style.colorScheme!==c)r.style.colorScheme=c;for(i=0;i<m.length;i++)if(m[i].content!==c)m[i].content=c}var z=document.createElement('style');z.textContent=':root[data-theme=light]{color-scheme:only light!important}:root[data-theme=dark]{color-scheme:only dark!important}';(document.head||r).appendChild(z);p();new MutationObserver(p).observe(r,{attributes:true,attributeFilter:['data-theme','style']});if(q.addEventListener)q.addEventListener('change',p);document.addEventListener('DOMContentLoaded',p)})();</script>`;

/** On the English home page only: a first visit follows the browser language once. */
const LANG_REDIRECT = `<script>(function(){try{if(localStorage.getItem('kastor:lang'))return;var l=(navigator.languages&&navigator.languages[0]||navigator.language||'').toLowerCase().slice(0,2);localStorage.setItem('kastor:lang','auto');if(l==='pt'||l==='es'||l==='ja')location.replace(l+'/'+location.hash)}catch(e){}})();</script>`;

const FONTS = 'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&amp;family=JetBrains+Mono:wght@400;500;600&amp;family=Zilla+Slab:wght@500;600;700&amp;display=swap';

/**
 * The document head.
 * p: { path, title, description, lang, ogType, ogImage, ogAlt, jsonld, noindex, alternates: [[hreflang, path]], depth, kind }
 */
export function head(p) {
  const t = strings(p.lang);
  const url = SITE + (p.path || '');
  const prefix = p.root ?? (p.depth ? '../'.repeat(p.depth) : '');
  const ogImage = SITE + (p.ogImage || 'og.png');
  const alts = (p.alternates || []).map(([lang, path]) => `<link rel="alternate" hreflang="${lang}" href="${SITE}${path}">`).join('\n');
  const ld = p.jsonld ? `\n<script type="application/ld+json">\n${JSON.stringify(p.jsonld, null, 2).replace(/</g, '\\u003c')}\n</script>` : '';
  const locale = p.lang === 'pt-BR' ? 'pt_BR' : t.ogLocale;
  return `<!doctype html>
<html lang="${p.lang || 'en'}">
<head>${FORCE_SCHEME}
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
${THEME_SNIPPET}${p.kind === 'home' && short(p.lang) === 'en' ? `\n${LANG_REDIRECT}` : ''}
<script src="${prefix}seasons.js${assetQuery()}"></script>
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
${alts}
<meta name="author" content="Alexandre Kohler">
<meta name="theme-color" content="#f2e8d5" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#15110e" media="(prefers-color-scheme: dark)">
<script>(function(){var r=document.documentElement,m=document.querySelectorAll('meta[name="theme-color"]'),c=[],d,l,i;for(i=0;i<m.length;i++){c.push(m[i].content);var q=m[i].media||"";if(/dark/.test(q))d=m[i].content;else if(/light/.test(q))l=m[i].content}function s(){var t=r.getAttribute("data-theme");for(var j=0;j<m.length;j++)m[j].content=t==="dark"&&d?d:t==="light"&&l?l:c[j]}s();new MutationObserver(s).observe(r,{attributes:true,attributeFilter:["data-theme"]})})();</script>
<meta property="og:type" content="${p.ogType || 'website'}">
<meta property="og:site_name" content="kastor">
<meta property="og:locale" content="${locale}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(p.ogAlt || t.meta.ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(p.title)}">
<meta name="twitter:description" content="${esc(p.description)}">
<meta name="twitter:image" content="${ogImage}">
<link rel="icon" href="${prefix}favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="${MONSOON_CSS}">
<link rel="stylesheet" href="${prefix}site.css${assetQuery()}">
<script src="${VOODOO_JS}" data-manual defer></script>
<script type="module" src="${prefix}site.js${assetQuery()}"></script>${ld}
</head>`;
}

const NAV = [
  ['playground', '#playground'],
  ['databases', '#databases'],
  ['features', '#features'],
  ['frameworks', 'frameworks.html'],
  ['migrate', 'migrate-to-kastor.html'],
  ['api', 'api.html'],
  ['guides', 'guides.html'],
];

/** The brand lockup: the K of logs and the name. */
function brand(home, label, ver = true) {
  return `<a href="${home}" class="brand" aria-label="${label}">${logo({ size: 28, id: `kl-${ver ? 'top' : 'foot'}` })}<span class="brand-name">kastor</span>${ver ? `<span class="brand-ver">${VERSION}</span>` : ''}</a>`;
}

let pickId = 0;
/**
 * A listbox picker drawn by the page (no native select): a button and a
 * list of options. site.js wires the keyboard (arrows, Home, End, Enter,
 * Escape, type ahead) and the selection.
 */
function picker({ kind, cls = '', label, current, currentLabel, lead = '', options, attrs = '' }) {
  const id = `pick-${kind}-${++pickId}`;
  const opts = options
    .map((o) => `<li role="option" id="${id}-${o.value}" data-value="${o.value}"${o.href ? ` data-href="${o.href}"` : ''}${o.lang ? ` lang="${o.lang}"` : ''} aria-selected="${o.value === current}">${o.icon || ''}<span>${o.label}</span>${ui('check', 'ic kx-opt-ok')}</li>`)
    .join('');
  return `<div class="kx-pick ${cls}" data-pick="${kind}"${attrs}><span class="sr-only" id="${id}-l">${label}</span><button type="button" class="kx-pick-btn" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}-list" aria-labelledby="${id}-l ${id}-v">${lead}<span class="kx-pick-v" id="${id}-v" data-pick-label>${currentLabel}</span>${ui('down', 'ic kx-pick-chev')}</button><ul class="kx-pick-list" id="${id}-list" role="listbox" tabindex="-1" aria-labelledby="${id}-l" hidden>${opts}</ul></div>`;
}

/** The database picker, on pages whose examples follow it. */
export function dbSwitch(cls = 'db-switch', lang = 'en') {
  const t = strings(lang);
  return picker({
    kind: 'db',
    cls,
    label: t.chrome.dbLabel,
    current: 'postgres',
    currentLabel: 'PostgreSQL',
    lead: `<svg class="dbic" aria-hidden="true"><use data-db-icon href="#db-postgres"/></svg>`,
    options: DATABASES.map((d) => ({ value: d.id, label: esc(d.name), icon: `<svg class="dbic" aria-hidden="true"><use href="#db-${d.id}"/></svg>` })),
    attrs: ' data-db-switch',
  });
}

/** The language picker: the four home pages, or the translation of this page when it has one. */
function langSwitch(p, prefix) {
  const cur = short(p.lang);
  const t = strings(p.lang);
  const target = (l) => (p.langLinks && p.langLinks[l]) || `${prefix}${HOME_PATH[l]}` || './';
  return picker({
    kind: 'lang',
    cls: 'lang-pick',
    label: t.chrome.langLabel,
    current: cur,
    currentLabel: cur.toUpperCase(),
    lead: ui('globe'),
    options: LANGS.map((l) => ({ value: l, label: STRINGS[l].langName, href: target(l), lang: STRINGS[l].htmlLang })),
  });
}

/** The sticky top bar. */
export function topbar(p) {
  const depth = p.depth || 0;
  const prefix = p.root ?? (depth ? '../'.repeat(depth) : '');
  const t = strings(p.lang);
  const homeOf = p.kind === 'home' ? './' : p.root ?? (depth ? prefix : './');
  const links = NAV.map(([key, href]) => {
    const h = href.startsWith('#') ? `${homeOf}${href}` : `${prefix}${href}`;
    return `<a href="${h}" class="top-link"${key === p.nav ? ' aria-current="page"' : ''}>${t.chrome.nav[key]}</a>`;
  }).join('');
  return `<a href="#main" class="skip-link">${t.chrome.skip}</a>
<header class="topbar" v-data="{ open: false }" @keydown.escape="open = false">
  <div class="wrap topbar-in">
    ${brand(homeOf, t.chrome.home)}
    <nav id="topnav" class="topnav" :class="{ 'is-open': open }" aria-label="${t.chrome.navLabel}" @click="open = false">${links}</nav>
    <div class="top-right">
      ${p.dbSwitch ? dbSwitch('db-switch', p.lang) : ''}
      ${langSwitch(p, prefix)}
      <button type="button" class="search-btn" data-search-open v-hotkey="mod+k" aria-haspopup="dialog" aria-label="${t.chrome.searchLabel}">${ui('search')}<span class="search-label">${t.chrome.search}</span><kbd class="kbd kbd-sm">Ctrl K</kbd></button>
      <style>@media(max-width:480px){.sponsor-link{display:none!important}}</style><a class="icon-btn gh-btn sponsor-link" href="https://github.com/sponsors/kwy404" rel="noopener" aria-label="Sponsor" title="Sponsor"><svg class="ic" viewBox="0 0 24 24" style="fill:#ea4aaa;stroke:none" aria-hidden="true" focusable="false"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3 4.5 6.6 4.5c2.2 0 4 1.2 5.4 3.1 1.4-1.9 3.2-3.1 5.4-3.1 3.6 0 5.7 3.7 4.2 7.2C19.5 16.4 12 21 12 21z"/></svg></a><a href="${GITHUB}" class="icon-btn gh-btn" aria-label="${t.chrome.github}">${ui('github')}</a>
      <button type="button" class="icon-btn theme-btn" v-theme-toggle aria-label="${t.chrome.theme}" title="${t.chrome.theme}">${ui('sun', 'ic ti-light')}${ui('moon', 'ic ti-dark')}</button>
      <a href="${homeOf}#start" class="btn btn-sm top-cta">${t.chrome.getStarted}</a>
      <button type="button" class="icon-btn nav-btn" aria-controls="topnav" :aria-expanded="open ? 'true' : 'false'" aria-expanded="false" @click="open = !open" aria-label="${t.chrome.menu}">${ui('menu')}</button>
    </div>
  </div>
</header>`;
}

/** The Ctrl K search dialog, filled by site.js from search.json. */
export function searchDialog(p) {
  const depth = p.depth || 0;
  const prefix = p.root ?? (depth ? '../'.repeat(depth) : '');
  const t = strings(p.lang).chrome;
  return `<dialog id="search" class="modal modal-top search-dlg" aria-label="${t.searchLabel}" data-root="${prefix}">
  <div class="command-palette" v-data="{ q: '', sel: 0 }" @keydown.down.prevent="sel = Math.min(sel + 1, hits(q, S.ready).length - 1)" @keydown.up.prevent="sel = Math.max(sel - 1, 0)" @keydown.enter.prevent="go(q, sel)">
    <label class="command-palette-search">${ui('search')}<input id="search-input" class="command-palette-input" v-model="q" @input="sel = 0" placeholder="${t.searchPlaceholder}" autocomplete="off" spellcheck="false" aria-label="${t.searchLabel}" aria-controls="search-results"></label>
    <div id="search-results" class="command-palette-list" role="listbox" aria-label="${t.searchResults}">
      <p class="command-palette-heading" v-if="!q">${t.searchSuggestions}</p>
      <a v-for="(r, i) in hits(q, S.ready)" :key="r.url" :href="r.href" class="command-palette-item" role="option" :aria-selected="i === sel ? 'true' : 'false'" @mouseenter="sel = i"><span class="hit-kind" v-text="r.kind"></span><span class="hit-text"><span class="hit-title" v-text="r.title"></span><span class="hit-sub" v-text="r.sub"></span></span>${ui('chevron', 'ic hit-go')}</a>
      <div class="command-palette-empty search-empty" v-if="q && !hits(q, S.ready).length"><img src="${prefix}assets/mascot-head.svg" class="brand-light" width="64" height="64" alt="" loading="lazy" data-season-art="mascot-head"><img src="${prefix}assets/mascot-head-dark.svg" class="brand-dark" width="64" height="64" alt="" loading="lazy" data-season-art="mascot-head-dark"><p>${t.searchEmpty}</p><p class="search-empty-sub">${t.searchEmptySub}</p></div>
    </div>
    <div class="command-palette-footer"><span><kbd class="kbd kbd-xs">Enter</kbd> ${t.searchOpen}</span><span><kbd class="kbd kbd-xs">&uarr;</kbd> <kbd class="kbd kbd-xs">&darr;</kbd> ${t.searchMove}</span><span><kbd class="kbd kbd-xs">Esc</kbd> ${t.searchClose}</span></div>
  </div>
  <form method="dialog" class="modal-backdrop"><button aria-label="${t.searchCloseButton}">${t.searchClose}</button></form>
</dialog>`;
}

const guideHref = (meta) => (meta.lang === 'pt-BR' ? `pt-br/${meta.slug}.html` : `${meta.slug}.html`);

/** The footer, the same on every page. */
export function footer(guides, p) {
  const depth = p.depth || 0;
  const prefix = p.root ?? (depth ? '../'.repeat(depth) : '');
  const home = p.kind === 'home' ? './' : p.root ?? (depth ? prefix : './');
  const t = strings(p.lang);
  const f = t.foot;
  const en = guides.filter((x) => x.meta.lang === 'en');
  // English guide titles on a page in another language are marked as English.
  const enAttr = p.lang && p.lang !== 'en' ? ' lang="en" hreflang="en"' : '';
  const list = (items) => items.map((x) => `<li><a href="${prefix}${guideHref(x.meta)}"${enAttr}>${esc(x.meta.crumb)}</a></li>`).join('');
  const notes = list(en.filter((x) => !x.meta.section).slice(0, 7));
  const migrate = list(en.filter((x) => x.meta.section === 'migrate').slice(0, 6));
  const fws = list(en.filter((x) => x.meta.section === 'frameworks').slice(0, 7));
  const more = MORE.map(([n, u], i) => `<li><a href="${u}">${n}</a><small>${t.more[i]}</small></li>`).join('');
  const L = f.links;
  return `<footer class="site-foot">
  ${kerf()}
  <div class="wrap">
    <div class="foot-top">
      <div class="foot-about">
        ${brand(home, t.chrome.home, false)}
        <p>${f.about}</p>
        <div class="foot-install"><code><span aria-hidden="true">$</span> npm i kastor-orm</code><button type="button" class="k-copy k-copy-sm" v-copy="npm i kastor-orm" aria-label="${t.chrome.copy}: npm i kastor-orm">${ui('copy')}</button></div>
        <p class="foot-links"><a href="${GITHUB}" class="icon-btn" aria-label="${t.chrome.github}">${ui('github')}</a><a href="${NPM}" class="icon-btn" aria-label="${t.chrome.npm}">${ui('npm')}</a><a href="${GITHUB}/blob/main/CHANGELOG.md" class="foot-chip">${ui('book')}${f.changelog}</a></p>
      </div>
      <div class="foot-grid">
        <nav aria-labelledby="f-site"><h2 id="f-site" class="foot-title">${f.product}</h2><ul>
          <li><a href="${home}#playground">${L.playground}</a></li><li><a href="${home}#databases">${L.databases}</a></li><li><a href="${home}#features">${L.features}</a></li><li><a href="${home}#studio">${L.studio}</a></li><li><a href="${home}#start">${L.start}</a></li><li><a href="${prefix}api.html">${L.api}</a></li><li><a href="${prefix}guides.html">${L.guides}</a></li><li><a href="${prefix}pt-br/">${L.pt}</a></li>
        </ul></nav>
        <nav aria-labelledby="f-migrate"><h2 id="f-migrate" class="foot-title">${f.migrate}</h2><ul><li><a href="${prefix}migrate-to-kastor.html">${L.migrate}</a></li>${migrate}</ul></nav>
        <nav aria-labelledby="f-fw"><h2 id="f-fw" class="foot-title">${f.frameworks}</h2><ul><li><a href="${prefix}frameworks.html">${L.frameworks}</a></li>${fws}</ul></nav>
        <nav aria-labelledby="f-guides"><h2 id="f-guides" class="foot-title">${f.guides}</h2><ul>${notes}</ul></nav>
        <nav aria-labelledby="f-more" class="foot-more-nav"><h2 id="f-more" class="foot-title">${f.more}</h2><ul class="foot-more">${more}</ul></nav>
      </div>
    </div>
    <div class="foot-bottom">
      <p>${f.madeBy} <a href="${AUTHOR_GH}" rel="me noopener">Alexandre Kohler</a><a href="${AUTHOR_GH}" class="foot-ic" rel="me noopener" aria-label="${t.author.github}">${ui('github')}</a><a href="${AUTHOR_IN}" class="foot-ic" rel="me noopener" aria-label="${t.author.linkedin}">${ui('linkedin')}</a></p>
      <p>${f.builtWith}</p>
    </div>
  </div>
  <div class="kas-peek" v-data="{ up: false }" :class="{ 'is-up': up }">
    <p class="kas-say" role="status" v-show="up" style="display:none">${f.kasSay}</p>
    <button type="button" class="kas-btn" @click="up = !up" :aria-expanded="up ? 'true' : 'false'" aria-expanded="false" aria-label="${f.kasButton}"><img src="${prefix}assets/mascot-head.svg" class="brand-light" width="64" height="64" alt="" loading="lazy" data-season-art="mascot-head"><img src="${prefix}assets/mascot-head-dark.svg" class="brand-dark" width="64" height="64" alt="" loading="lazy" data-season-art="mascot-head-dark"></button>
  </div>
</footer>`;
}

// ---------- Docs layout ----------

const DOCS_OVERVIEW = [
  ['intro', './', ''],
  ['playground', './#playground', ''],
  ['start', './#start', ''],
  ['api', 'api.html', 'api.html'],
  ['frameworks', 'frameworks.html', 'frameworks.html'],
  ['migrateTo', 'migrate-to-kastor.html', 'migrate-to-kastor.html'],
  ['all', 'guides.html', 'guides.html'],
];

/** The left sidebar of docs pages: overview, then every guide by section. */
function docsNav(guides, p) {
  const prefix = p.depth ? '../'.repeat(p.depth) : '';
  const here = p.path || '';
  const d = strings(p.lang).docs;
  const link = (label, href, path, attrs = '') => `<li><a href="${href}"${path && path === here ? ' aria-current="page"' : ''}${attrs}>${label}</a></li>`;
  const overview = DOCS_OVERVIEW.map(([key, href, path]) => link(d[key], href.startsWith('./') ? (prefix || './') + href.slice(2) : prefix + href, path)).join('');
  const en = guides.filter((g) => g.meta.lang === 'en');
  const pt = guides.filter((g) => g.meta.lang === 'pt-BR');
  const groups = [
    [d.guides, en.filter((g) => !g.meta.section)],
    [d.migrate, en.filter((g) => g.meta.section === 'migrate')],
    [d.fw, en.filter((g) => g.meta.section === 'frameworks')],
    ['Em portugu&ecirc;s', pt],
  ];
  const group = ([title, items]) => {
    if (!items.length) return '';
    const open = items.some((g) => guideHref(g.meta) === here);
    const lis = items.map((g) => link(esc(g.meta.crumb), prefix + guideHref(g.meta), guideHref(g.meta), g.meta.lang !== p.lang ? ` lang="${g.meta.lang}" hreflang="${g.meta.lang}"` : '')).join('');
    return `<details class="dn-group"${open ? ' open' : ''}><summary>${title}<span class="dn-count">${items.length}</span>${ui('chevron', 'ic dn-chev')}</summary><ul>${lis}</ul></details>`;
  };
  return `<p class="dn-title">${d.overview}</p><ul class="dn-list">${overview}</ul>${groups.map(group).join('')}`;
}

function docsShell(body, guides, p) {
  const d = strings(p.lang).docs;
  return `<div class="docs" v-data="{ side: false }" @keydown.escape="side = false">
  <aside id="docs-side" class="docs-side" :class="{ 'is-open': side }" aria-label="${d.aside}">
    <nav class="docs-nav" aria-label="${d.nav}">${docsNav(guides, p)}</nav>
  </aside>
  <div class="docs-main">
    <button type="button" class="docs-menu" @click="side = !side" aria-controls="docs-side" :aria-expanded="side ? 'true' : 'false'" aria-expanded="false">${ui('sidebar')}<span>${d.menu}</span></button>
${body}
  </div>
</div>`;
}

/** Puts the spot print that fits the page on guide covers and hubs. */
function restyle(body, p, guides) {
  const g = guides.find((x) => guideHref(x.meta) === p.path);
  const kind = g ? (g.meta.section === 'migrate' ? 'migrate' : g.meta.section === 'frameworks' ? 'frameworks' : 'guide') : p.nav === 'api' ? 'reference' : p.nav === 'migrate' ? 'migrate' : p.nav === 'frameworks' ? 'frameworks' : 'hub';
  return body
    .replace(/<div class="g-cover-art" aria-hidden="true">[\s\S]*?<\/div>/, `<div class="g-cover-art" aria-hidden="true">${illustration(kind, { id: 'il-cover' })}</div>`)
    .replace(/<img src="[^"]*mascot\.svg" class="brand-light hub-kas"[^>]*><img src="[^"]*mascot-dark\.svg" class="brand-dark hub-kas"[^>]*>/, `<div class="hub-art" aria-hidden="true">${illustration(kind, { id: 'il-hub' })}</div>`);
}

/** Wraps a page body with the shared chrome. */
export function page(p, body, guides) {
  const docs = p.kind === 'guide' || p.kind === 'doc';
  let main = restyle(body, p, guides);
  if (docs) main = docsShell(main, guides, p);
  return `${head(p)}
<body class="antialiased page-${p.kind}${docs ? ' has-docs' : ''}">
${sprite()}
${topbar(p)}
<main id="main">
${main}
</main>
${footer(guides, p)}
${searchDialog(p)}
</body>
</html>
`;
}
