// The home page, in four languages: the timber yard hero, the database
// stamps, the playground with its five step tutorial, the product story
// (types, includes, migrations with growth rings, studio), 60 second starts,
// the support matrix, the feature tour, runtimes and the FAQ. Prose comes
// from scripts/site/i18n/<lang>.json; code samples are the same everywhere.
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { DATABASES, RUNTIMES } from './art/icons.mjs';
import { LOGS, SCENE, heroScene, kerf, logStack, ringSlice } from './art/linocut.mjs';
import { DB_INFO } from './content/databases.mjs';
import { FEATURES } from './content/features.mjs';
import { FRAMEWORKS } from './content/frameworks.mjs';
import { PRESETS, TUTORIAL } from './playground/presets.mjs';
import { AUTHOR_GH, AUTHOR_IN, GITHUB, NPM, SITE, UPDATED, VERSION, dbIcon, esc, icon, rtIcon, strings, ui } from './layout.mjs';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));

/** Replaces {name} placeholders. */
const fill = (s, vars) => String(s).replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : `{${k}}`));

function eyebrow(iconName, label, no) {
  return `<p class="eyebrow">${no ? `<span class="eb-no">No. ${String(no).padStart(2, '0')}</span>` : ''}${icon(iconName, 'bic eb-ic')}<span>${label}</span></p>`;
}

function secHead(iconName, label, title, lead, id, { center = false, no = 0 } = {}) {
  return `<header class="sec-head${center ? ' sec-head-c' : ''}">
  ${eyebrow(iconName, label, no)}
  <h2 id="${id}-title">${title}</h2>
  ${lead ? `<p class="lead">${lead}</p>` : ''}
</header>`;
}

function copyBox(id, cmd, label, t, extra = '') {
  return `<div class="install${extra}" role="group" aria-label="${label}"><code id="${id}"><span class="install-p" aria-hidden="true">$</span> ${esc(cmd)}</code><button type="button" class="k-copy" v-copy="${esc(cmd)}" aria-label="${t.chrome.copy}: ${esc(cmd)}">${ui('copy')}<span class="sr-only">${t.chrome.copy}</span></button></div>`;
}

/** Shiki output of `frame`, without the frame: just the highlighted pre. */
function hl(frame, code, lang = 'ts') {
  const html = frame(code, { lang, title: 'x' });
  return /<pre class="shiki"[\s\S]*<\/pre>/.exec(html)[0];
}

/** Three cut log ends in place of window dots. */
const ENDS = '<span class="win-dots" aria-hidden="true"><i></i><i></i><i></i></span>';

/** A window: log ends, a file tab and a body. */
function win(title, body, { lang = 'ts', cls = '', tabs = '' } = {}) {
  return `<div class="win ${cls}"><div class="win-bar">${ENDS}${tabs || `<span class="win-title">${fileBadge(lang)}<span>${esc(title)}</span></span>`}</div><div class="win-body">${body}</div></div>`;
}

function checks(items, icons) {
  return `<ul class="feat-list">${items.map(([strong, text], i) => `<li><span class="fl-tile">${icon(icons[i], 'bic fl-ic')}</span><span><strong>${strong}</strong> ${text}</span></li>`).join('')}</ul>`;
}

/** The FAQ of a language, with links made relative to the page. */
export function faqItems(lang = 'en') {
  const root = lang === 'en' ? '' : '../';
  return strings(lang).faq.items.map(([q, a]) => ({ q, a: fill(a, { root }) }));
}
/** English FAQ, used by the search index. */
export const FAQ = faqItems('en');

export function homeJsonLd(guides, lang = 'en') {
  const t = strings(lang);
  const url = SITE + (lang === 'en' ? '' : `${lang}/`);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareSourceCode',
        name: 'kastor',
        alternateName: 'kastor-orm',
        description: t.meta.description,
        url,
        codeRepository: GITHUB,
        programmingLanguage: 'TypeScript',
        runtimePlatform: 'Node.js 18+, Bun, Deno, Cloudflare Workers',
        license: 'https://opensource.org/licenses/MIT',
        version: VERSION,
        author: { '@type': 'Person', name: 'Alexandre Kohler', url: AUTHOR_GH },
        inLanguage: t.htmlLang,
      },
      {
        '@type': 'SoftwareApplication',
        name: 'kastor',
        alternateName: 'kastor ORM',
        description: 'TypeScript ORM for almost every database: schema in plain TypeScript with instant type inference, no generate step, nested includes in one query, automatic migrations and a local studio.',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Node.js 18+, Bun, Deno, Cloudflare Workers',
        softwareVersion: VERSION,
        license: 'https://opensource.org/licenses/MIT',
        url,
        downloadUrl: NPM,
        codeRepository: GITHUB,
        programmingLanguage: 'TypeScript',
        image: `${SITE}og.png`,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        author: { '@type': 'Person', name: 'Alexandre Kohler', url: AUTHOR_GH, sameAs: [AUTHOR_GH, AUTHOR_IN] },
        dateModified: UPDATED,
      },
      { '@type': 'WebSite', name: 'kastor', url: SITE, inLanguage: ['en', 'pt-BR', 'es', 'ja'] },
      {
        '@type': 'FAQPage',
        inLanguage: t.htmlLang,
        mainEntity: faqItems(lang).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') } })),
      },
      {
        '@type': 'ItemList',
        name: 'kastor guides',
        itemListElement: guides
          .filter((g) => g.meta.lang === 'en')
          .map((g, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}${g.meta.slug}.html`, name: g.meta.h1 })),
      },
    ],
  };
}

// ---------- Hero ----------

/** Columns of the four stamped logs, from the playground schema. */
const LOG_TABLES = {
  users: { cols: [['id', 't.id()'], ['email', 't.string(255).unique()'], ['name', 't.string().nullable()'], ['role', "t.enum(['user', 'admin'])"], ['createdAt', 't.datetime().defaultNow()']], joins: ['posts'] },
  posts: { cols: [['id', 't.id()'], ['title', 't.string(200)'], ['published', 't.boolean().default(false)'], ['views', 't.int().default(0)'], ['authorId', 't.int().references(() => users.id)']], joins: ['users', 'post_tags'] },
  tags: { cols: [['id', 't.id()'], ['name', 't.string(50).unique()']], joins: ['post_tags'] },
  post_tags: { cols: [['postId', 't.int().references(() => posts.id)'], ['tagId', 't.int().references(() => tags.id)']], joins: ['posts', 'tags'] },
};

function hero(t, root) {
  const h = t.hero;
  const hrefs = ['#playground', '#start', `${root}api.html`];
  const entries = h.entries
    .map(([title, d], i) => `<li><a href="${hrefs[i]}" class="entry"><span class="entry-no" aria-hidden="true">${String.fromCharCode(65 + i)}</span><span class="entry-t">${title}${ui('arrow', 'ic entry-go')}</span><span class="entry-d">${d}</span></a></li>`)
    .join('');
  const logs = LOGS.filter(([, , label]) => label)
    .map(([x, y, label]) => {
      const tb = LOG_TABLES[label];
      const cols = tb.cols.map(([c, def]) => `<li><code>${c}</code><span>${esc(def)}</span></li>`).join('');
      const left = ((x / SCENE.w) * 100).toFixed(2);
      const top = (((y - SCENE.y0) / SCENE.h) * 100).toFixed(2);
      return `<div class="kx-logpin" style="--x:${left}%;--y:${top}%"><button type="button" class="kx-logbtn" aria-expanded="false" aria-controls="log-${label}" data-log-btn><span class="sr-only">${label}: ${tb.cols.length} ${h.columns}</span></button><div class="kx-logcard" id="log-${label}" hidden><p class="kx-logcard-h"><code>${label}</code><span>${tb.cols.length} ${h.columns}</span></p><ul>${cols}</ul><p class="kx-logcard-j">${ui('arrow')}${h.relation} ${tb.joins.map((j) => `<code>${j}</code>`).join(', ')}</p></div></div>`;
    })
    .join('');
  return `<section class="k-hero kx-hero" aria-labelledby="hero-title">
  <div class="wrap hero-in">
    <div class="hero-text">
      <a href="${GITHUB}/blob/main/CHANGELOG.md" class="hero-pill"><span class="hp-new">${h.stamp}</span><span>${h.stampText}</span>${ui('chevron')}</a>
      <h1 id="hero-title">${h.title}</h1>
      <p class="lead">${h.lead}</p>
      <div class="hero-cta">
        <a href="#playground" class="btn btn-lg btn-solid">${ui('play')}${h.tutorial}</a>
        <a href="#start" class="btn btn-lg btn-line">${h.start}${ui('arrow')}</a>
        ${copyBox('install-cmd', 'npm i kastor-orm', h.install, t, ' install-pill')}
      </div>
    </div>
    <nav class="kx-cutlist" aria-label="${h.entriesLabel}"><p class="kx-cutlist-h" aria-hidden="true">${h.cutList}</p><ol class="hero-entries">${entries}</ol></nav>
  </div>
  <div class="kx-stage"><div class="kx-print">
    <p class="sr-only">${h.sceneLabel}</p>
    ${heroScene({ id: 'hero' })}
    ${logs}
    <div class="season-stage" data-season-stage><img class="ss-accent brand-light" data-season-art="accent" width="600" height="480" alt="" hidden><img class="ss-accent brand-dark" data-season-art="accent-dark" width="600" height="480" alt="" hidden><img class="ss-kas brand-light" data-season-art="mascot" width="512" height="512" alt="" hidden><img class="ss-kas brand-dark" data-season-art="mascot-dark" width="512" height="512" alt="" hidden></div>
  </div></div>
  <p class="wrap kx-hint">${ui('info')}<span>${h.logHint}</span></p>
</section>`;
}

function logoStrip(t) {
  const items = DATABASES.map((d) => `<li><button type="button" class="strip-db" data-db="${d.id}" :aria-pressed="S.db === '${d.id}' ? 'true' : 'false'" aria-pressed="${d.id === 'postgres'}" @click="setDb('${d.id}')">${dbIcon(d.id, 'dbic strip-ic')}<span>${esc(d.name)}</span></button></li>`).join('');
  return `<section class="strip" aria-labelledby="strip-title" v-data="{}">
  <div class="wrap">
    <h2 id="strip-title" class="strip-title">${ui('database')}<span>${t.strip.title}</span></h2>
    <ul class="strip-list">${items}</ul>
  </div>
</section>`;
}

// ---------- Story ----------

const TYPES_SCHEMA = `import { table, t } from 'kastor-orm'

export const users = table('users', {
  id: t.id(),
  email: t.string(255).unique(),
  name: t.string().nullable(),
  role: t.enum(['user', 'admin']).default('user'),
  createdAt: t.datetime().defaultNow(),
})

export const posts = table('posts', {
  id: t.id(),
  title: t.string(200),
  published: t.boolean().default(false),
  authorId: t.int().references(() => users.id),
})`;

const TYPES_APP = `import { db } from './db'

const user = await db.users.findUnique({
  where: { email: 'ada@acme.com' },
  include: { posts: true },
})

user?.posts[0].title`;

const TYPES_TIP = `const user: {
  id: number
  email: string
  name: string | null
  role: 'user' | 'admin'
  createdAt: Date
  posts: {
    id: number
    title: string
    published: boolean
    authorId: number
  }[]
} | null`;

function storyTypes(frame, t) {
  const s = t.types;
  const app = hl(frame, TYPES_APP).replace(/<span style="([^"]*)">user<\/span>/, '<span class="hover-tok" style="$1">user</span>');
  return `<section class="story" id="types" aria-labelledby="types-title">
  <div class="wrap story-in">
    <div class="story-copy">
      ${secHead('types', s.eyebrow, s.title, s.lead, 'types', { no: 2 })}
      ${checks(s.points, ['schema', 'no-codegen', 'relations', 'errors'])}
    </div>
    <div class="story-vis vis-types">
      ${win('src/db/schema.ts', hl(frame, TYPES_SCHEMA), { cls: 'win-back' })}
      <div class="win win-front"><div class="win-bar">${ENDS}<span class="win-title">${fileBadge('ts')}<span>src/app.ts</span></span><span class="win-badge">${ui('check')}${s.upToDate}</span></div><div class="win-body">${app}
        <div class="type-tip" role="note" aria-label="${s.tipLabel}"><p class="tip-head">${ui('spark')}${s.tipHead}</p>${hl(frame, TYPES_TIP)}</div>
      </div></div>
    </div>
  </div>
</section>`;
}

const INCLUDE_QUERY = `const authors = await db.users.findMany({
  where: { email: { endsWith: '@acme.com' } },
  select: {
    name: true,
    posts: {
      where: { published: true },
      orderBy: { views: 'desc' },
      take: 3,
      select: { title: true, views: true },
    },
  },
})`;

/** The schema in three steps of its history, for the growth rings. */
const HISTORY = [
  `export const users = table('users', {
  id: t.id(),
  email: t.string(255).unique(),
  name: t.string().nullable(),
  role: t.enum(['user', 'admin']).default('user'),
  createdAt: t.datetime().defaultNow(),
})
export const posts = table('posts', {
  id: t.id(),
  title: t.string(200),
  published: t.boolean().default(false),
})`,
];
HISTORY.push(HISTORY[0].replace("  published: t.boolean().default(false),\n})", "  published: t.boolean().default(false),\n  authorId: t.int().references(() => users.id),\n})"));
HISTORY.push(HISTORY[1].replace("  title: t.string(200),\n", "  title: t.string(200),\n  slug: t.string(220).unique(),\n  views: t.int().default(0),\n"));

/** Compiles the include example and the migration history with the real code bundled for the playground. */
async function compileExamples() {
  try {
    const asset = (f) => pathToFileURL(join(ROOT, 'docs', 'assets', f)).href;
    const K = await import(asset('pg-kastor.js'));
    const app = await import(asset('pg-app.js'));
    const { SCHEMA } = await import(asset('pg-presets.js'));
    const parsed = app.evalSchema(SCHEMA);
    const executor = { query: async () => ({ rows: [] }), transaction: async (fn) => fn(executor) };
    const includes = {};
    for (const id of ['postgres', 'mysql', 'sqlite', 'mssql', 'oracle', 'mongodb']) {
      const db = K.kastor({ adapter: { dialect: K.DIALECTS[id], executor }, schema: parsed.tables, relations: parsed.relations });
      const [st] = await app.evalQuery(INCLUDE_QUERY.replace(/^const authors = await /, ''))(db, K.sql).toSQL();
      includes[id] = id === 'mongodb' ? JSON.stringify(JSON.parse(st.sql), null, 2) : app.formatSql(st.sql);
    }
    const tables = HISTORY.map((src) => app.evalSchema(src).tables);
    const rings = tables.map((to, i) => K.planChange('postgres', i ? tables[i - 1] : {}, to).map((s) => `${s};`).join('\n\n'));
    return { includes, rings };
  } catch (e) {
    console.warn(`home: could not compile the examples (${e.message})`);
    return { includes: null, rings: null };
  }
}
let COMPILED = { includes: null, rings: null };
/** Compiles the examples once the playground bundle for this build exists. */
export async function prepareHome() {
  COMPILED = await compileExamples();
}

function storyIncludes(frame, t) {
  const s = t.includes;
  const INCLUDE_SQL = COMPILED.includes;
  const ids = INCLUDE_SQL ? Object.keys(INCLUDE_SQL) : [];
  const name = (id) => DATABASES.find((d) => d.id === id).name;
  const tabs = ids.map((id, i) => `<button type="button" role="tab" class="seg-tab" id="inc-t-${id}" aria-controls="inc-p-${id}" :aria-selected="incDb(S.db) === '${id}' ? 'true' : 'false'" aria-selected="${i === 0}" @click="setDb('${id}')">${dbIcon(id)}<span>${esc(name(id))}</span></button>`).join('');
  const panels = ids.map((id, i) => `<div role="tabpanel" class="inc-panel" id="inc-p-${id}" aria-labelledby="inc-t-${id}" v-show="incDb(S.db) === '${id}'"${i ? ' style="display:none"' : ''}>${hl(frame, INCLUDE_SQL[id], id === 'mongodb' ? 'json' : 'sql')}</div>`).join('');
  const out = INCLUDE_SQL
    ? `<div class="win win-sql" v-data="{}"><div class="win-bar win-bar-tabs" role="tablist" aria-label="${t.start.tabs}">${tabs}</div><div class="win-body">${panels}</div><p class="win-foot">${ui('check')}${s.foot}</p></div>`
    : '';
  const icons = ['database', 'one-query', 'query'];
  return `<section class="story story-rev" id="includes" aria-labelledby="includes-title">
  <div class="wrap">
    ${secHead('one-query', s.eyebrow, s.title, s.lead, 'includes', { center: true, no: 3 })}
    <div class="inc-grid">
      ${win('src/feed.ts', hl(frame, INCLUDE_QUERY), { cls: 'win-q' })}
      <div class="inc-arrow" aria-hidden="true"><svg viewBox="0 0 64 40" class="kx-joint"><path d="M2 8h22l6 8h4l6-8h22v24H40l-6-8h-4l-6 8H2z"/></svg></div>
      ${out}
    </div>
    <div class="inc-points">${s.points.map(([strong, text], i) => `<p><span class="fl-tile">${icon(icons[i], 'bic')}</span><span><strong>${strong}</strong> ${text}</span></p>`).join('')}</div>
  </div>
</section>`;
}

/** Terminal output of kastor migrate dev, recorded from a real run on Postgres. */
const MIGRATE_OUT = `<span class="t-p">$</span> npx kastor migrate dev --name add_slug_and_views

<span class="t-b t-c">kastor</span> <span class="t-d">/</span> <span class="t-b">migrate dev</span>

  <span class="t-d">Config    </span>  kastor.config.ts
  <span class="t-d">Database  </span>  postgres
  <span class="t-d">Schema    </span>  src/db/schema.ts
  <span class="t-d">Migrations</span>  kastor/migrations

<span class="t-ok">ok</span>    Loaded 2 tables from the schema
<span class="t-b">Changes</span>  <span class="t-ok">3 to add</span><span class="t-d">,</span> <span class="t-w">0 to change</span><span class="t-d">,</span> <span class="t-r">0 to drop</span>

  <span class="t-ok">+</span> Add column posts.slug
  <span class="t-ok">+</span> Add column posts.views
  <span class="t-ok">+</span> Create unique index posts_slug_key on posts (slug)

  <span class="t-w">warn</span>  Column posts.slug is required and has no default, so adding
        it fails if posts already has rows.
        <span class="t-d">Give it a default, make it nullable, or fill it in a second migration.</span>

<span class="t-ok">ok</span>    Wrote <span class="t-b">kastor/migrations/20261014093012_add_slug_and_views/migration.sql</span>
<span class="t-ok">ok</span>    Applied <span class="t-b">20261014093012_add_slug_and_views</span> <span class="t-d">41 ms</span>`;

const MIGRATE_DIFF = `export const posts = table('posts', {
  id: t.id(),
  title: t.string(200),
  slug: t.string(220).unique(),
  views: t.int().default(0),
  published: t.boolean().default(false),
})`;

/** The end grain slice: one ring per migration, its SQL file below. */
function growthRings(frame, t) {
  const s = t.migrations;
  const rings = COMPILED.rings;
  if (!rings) return '';
  const n = rings.length;
  const stamps = ['20261012', '20261013', '20261014'];
  const opts = s.rings
    .map(([nameTxt, label], i) => `<button type="button" role="radio" class="kx-ringbtn" data-ring="${i}" aria-checked="${i === n - 1}" tabindex="${i === n - 1 ? 0 : -1}"><span class="kx-ringdot" aria-hidden="true">${i + 1}</span><span class="kx-ringtxt"><code>${stamps[i]}_${nameTxt}</code><span>${label}</span></span></button>`)
    .join('');
  const panels = rings.map((sql, i) => `<div class="kx-ringsql" data-ring-panel="${i}"${i === n - 1 ? '' : ' hidden'}>${frame(sql, { lang: 'sql', title: `${stamps[i]}_${s.rings[i][0]}/migration.sql`, compact: true })}</div>`).join('');
  return `<div class="kx-rings" data-rings>
  <div class="kx-rings-art">${ringSlice(n, { id: 'mig' })}</div>
  <div class="kx-rings-copy">
    <h3>${s.ringsTitle}</h3>
    <p>${s.ringsLead}</p>
    <div class="kx-ringlist" role="radiogroup" aria-label="${s.ringsLabel}">${opts}</div>
  </div>
  <div class="kx-rings-out">${panels}</div>
</div>`;
}

function storyMigrations(frame, t, root) {
  const s = t.migrations;
  const diff = hl(frame, MIGRATE_DIFF).replace(/<span class="line">((?:(?!<span class="line">)[\s\S])*?(?:slug|views)<)/g, '<span class="line line-add">$1');
  const points = s.points.map(([a, b]) => [a, fill(b, { root })]);
  return `<section class="story" id="migrations" aria-labelledby="migrations-title">
  <div class="wrap story-in">
    <div class="story-copy">
      ${secHead('migrations', s.eyebrow, s.title, s.lead, 'migrations', { no: 4 })}
      ${checks(points, ['shield', 'raw-sql', 'branch', 'logs', 'deploy'])}
    </div>
    <div class="story-vis vis-mig">
      ${win('src/db/schema.ts', diff, { cls: 'win-diff' })}
      <div class="win win-term"><div class="win-bar">${ENDS}<span class="win-title">${fileBadge('bash')}<span>Terminal</span></span></div><div class="win-body"><pre class="term" tabindex="0"><code>${MIGRATE_OUT}</code></pre></div></div>
    </div>
  </div>
  <div class="wrap">${growthRings(frame, t)}</div>
</section>`;
}

function studio(t, root) {
  const s = t.studio;
  const shot = (view, alt) => `<img src="${root}assets/studio-${view}-light.png" class="brand-light" width="1200" height="680" alt="${alt}" loading="lazy" decoding="async"><img src="${root}assets/studio-${view}-dark.png" class="brand-dark" width="1200" height="680" alt="${alt}" loading="lazy" decoding="async">`;
  const icons = ['shield', 'search', 'relations'];
  return `<section id="studio" class="story story-studio" aria-labelledby="studio-title">
  <div class="wrap">
    ${secHead('studio', s.eyebrow, s.title, s.lead, 'studio', { center: true, no: 5 })}
    <figure class="studio-shot" v-data="{ view: 'data' }">
      <div class="seg" role="tablist" aria-label="${s.views}">
        <button type="button" role="tab" class="seg-tab" :aria-selected="view === 'data' ? 'true' : 'false'" aria-selected="true" @click="view = 'data'">${icon('schema', 'bic')}${s.data}</button>
        <button type="button" role="tab" class="seg-tab" :aria-selected="view === 'diagram' ? 'true' : 'false'" aria-selected="false" @click="view = 'diagram'">${icon('relations', 'bic')}${s.diagram}</button>
      </div>
      <div class="browser"><div class="browser-bar">${ENDS}<span class="browser-url">${ui('info', 'ic')}127.0.0.1:5555</span></div>
        <div class="browser-body"><div v-show="view === 'data'">${shot('data', s.altData)}</div><div v-show="view === 'diagram'" style="display:none">${shot('diagram', s.altDiagram)}</div></div>
      </div>
      <figcaption>${s.caption}</figcaption>
    </figure>
    <ul class="studio-points">${s.points.map((p, i) => `<li><span class="fl-tile">${icon(icons[i], 'bic')}</span><span>${p}</span></li>`).join('')}</ul>
  </div>
</section>`;
}

const RT_LINKS = { node: 'express-orm.html', bun: 'bun-orm.html', deno: 'deno-orm.html', workers: 'cloudflare-workers-orm.html', vercel: 'nextjs-app-router-orm.html', netlify: 'frameworks.html' };

function runtimes(t, root) {
  const s = t.runtimes;
  const rts = RUNTIMES.map((r) => `<a href="${root}${RT_LINKS[r.id]}" class="rt-card"><span class="rt-tile">${rtIcon(r.id)}</span><span class="rt-name">${esc(r.name)}</span><span class="rt-note">${esc(s.notes[r.id] || r.note)}</span></a>`).join('');
  const fws = FRAMEWORKS.map((f) => `<a href="${root}frameworks.html#${f.id}" class="fw-card"><span class="fw-name">${esc(f.name)}</span><span class="fw-tag">${esc(t.fwTags[f.id] || f.tag)}</span>${ui('arrow', 'ic fw-go')}</a>`).join('');
  return `<section id="runtimes" class="sec story-rt" aria-labelledby="runtimes-title">
  <div class="wrap">
    ${secHead('edge', s.eyebrow, s.title, s.lead, 'runtimes', { center: true, no: 9 })}
    <div class="rt-grid">${rts}</div>
    <div id="frameworks" class="fw-block">
      <h3 class="fw-title">${fill(s.fwTitle, { n: FRAMEWORKS.length })}</h3>
      <div class="fw-grid">${fws}</div>
      <p class="g-all"><a href="${root}frameworks.html" class="btn btn-line">${s.allSetups}${ui('arrow')}</a><a href="${root}guides.html#frameworks" class="btn btn-ghost-k">${s.fwGuides}${ui('arrow')}</a></p>
    </div>
  </div>
</section>`;
}

// ---------- Playground ----------

export function fileBadge(lang) {
  const map = { ts: ['#2f5d9e', 'TS'], tsx: ['#2f5d9e', 'TSX'], js: ['#8a6d00', 'JS'], sql: ['#a8360f', 'SQL'], json: ['#6b5a14', '{}'], bash: ['#3d6b2a', '$_'], toml: ['#8a3a1c', 'TML'], yaml: ['#9b2a2a', 'YML'], text: ['#5a4330', '>_'], prisma: ['#2d3748', 'PR'], php: ['#5e5e96', 'PHP'], python: ['#2f6391', 'PY'], ruby: ['#9b2a25', 'RB'], svelte: ['#b8420e', 'SV'], vue: ['#2a7a55', 'VUE'], astro: ['#7f3aab', 'AS'], dockerfile: ['#1d6ea8', 'DK'] };
  const [color, label] = map[lang] || map.text;
  const size = label.length > 2 ? 5.2 : 6.4;
  return `<svg class="file-ic" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><rect width="16" height="16" rx="3" fill="${color}"/><text x="8" y="11" text-anchor="middle" font-family="JetBrains Mono, Consolas, monospace" font-size="${size}" font-weight="700" fill="#fff">${esc(label)}</text></svg>`;
}

function playground(t) {
  const s = t.playground;
  const steps = t.tutorial.length === TUTORIAL.length ? t.tutorial : TUTORIAL;
  const presets = PRESETS.map((p, i) => `<button type="button" class="chip-btn" data-preset="${i}" aria-pressed="${i === 0}">${esc(p.label)}</button>`).join('');
  const dbTabs = DATABASES.map(
    (d, i) => `<button type="button" role="tab" class="db-tab" data-dialect="${d.id}" aria-selected="${i === 0}" id="pg-db-${d.id}">${dbIcon(d.id)}<span>${esc(d.name.replace(' / Turso', ''))}</span></button>`,
  ).join('');
  const pills = steps.map((st, i) => `<li><button type="button" class="tut-pill" data-step="${i}"${i === 0 ? ' aria-current="step"' : ''}><span class="tut-no" aria-hidden="true"><span>${i + 1}</span>${ui('check', 'ic tut-ok')}</span><span class="tut-name">${esc(st.title)}</span></button></li>`).join('');
  const runtime = { ...s, tutorial: t.tutorial };
  for (const k of ['eyebrow', 'title', 'lead', 'modeLabel', 'stepsLabel', 'files', 'output', 'dbs', 'examplesLabel', 'noscript', 'finish', 'finishCta', 'tutorial_', 'examples', 'back', 'show', 'next', 'outType', 'outSql', 'outMigration', 'outRows', 'sideBySide', 'typeHere', 'loading', 'foot']) if (k !== 'tutorial') delete runtime[k];
  return `<section id="playground" class="sec sec-playground" aria-labelledby="playground-title">
  ${kerf()}
  <div class="wrap">
    ${secHead('cli', s.eyebrow, s.title, s.lead, 'playground', { center: true, no: 1 })}
    <script type="application/json" id="pg-i18n">${JSON.stringify(runtime).replace(/</g, '\\u003c')}</script>
    <div class="pg" data-playground>
      <div class="pg-modes" role="tablist" aria-label="${s.modeLabel}"><button type="button" role="tab" class="pg-mode" data-mode="tutorial" aria-selected="true">${ui('book')}${s.tutorial}</button><button type="button" role="tab" class="pg-mode" data-mode="examples" aria-selected="false">${ui('spark')}${s.examples}</button></div>
      <div class="tut" data-tutorial>
        <div class="tut-track" aria-hidden="true"><span class="tut-fill" data-progress></span></div>
        <ol class="tut-steps" aria-label="${s.stepsLabel}">${pills}</ol>
        <div class="tut-card">
          <div class="tut-copy">
            <p class="tut-count" data-step-count>${fill(s.stepCount, { n: 1, total: steps.length })}</p>
            <h3 class="tut-title" data-step-title>${esc(steps[0].title)}</h3>
            <p class="tut-text" data-step-text>${steps[0].text}</p>
            <p class="tut-state" data-step-state role="status">${s.yourTurn}</p>
          </div>
          <div class="tut-actions">
            <button type="button" class="btn btn-sm btn-ghost-k" data-prev disabled>${s.back}</button>
            <button type="button" class="btn btn-sm btn-line" data-show>${ui('spark')}${s.show}</button>
            <button type="button" class="btn btn-sm btn-line" data-next>${s.next}${ui('arrow')}</button>
          </div>
          <div class="tut-finish" data-finish hidden><p>${s.finish}</p><a href="#start" class="btn btn-sm btn-solid">${s.finishCta}${ui('arrow')}</a></div>
        </div>
      </div>
      <div class="pg-presets" role="group" aria-label="${s.examplesLabel}" hidden>${presets}</div>
      <div class="pg-grid">
        <div class="pg-pane pg-edit">
          <div class="pg-bar" role="tablist" aria-label="${s.files}">
            ${ENDS}
            <button type="button" role="tab" class="pg-file" data-file="schema" aria-selected="true" id="pg-f-schema">${fileBadge('ts')}schema.ts</button>
            <button type="button" role="tab" class="pg-file" data-file="query" aria-selected="false" id="pg-f-query">${fileBadge('ts')}query.ts</button>
            <span class="pg-status" data-status aria-live="polite">${s.loading}</span>
          </div>
          <div class="pg-editors">
            <div class="ed" data-editor="schema"><pre class="ed-hl" aria-hidden="true"><code></code></pre><textarea class="ed-ta" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="schema.ts" wrap="off"></textarea></div>
            <div class="ed" data-editor="query" hidden><pre class="ed-hl" aria-hidden="true"><code></code></pre><textarea class="ed-ta" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="query.ts" wrap="off"></textarea></div>
          </div>
          <div class="pg-diag" data-diag hidden></div>
        </div>
        <div class="pg-pane pg-out">
          <div class="pg-bar" role="tablist" aria-label="${s.output}">
            <button type="button" role="tab" class="pg-otab" data-out="type" aria-selected="true">${s.outType}</button>
            <button type="button" role="tab" class="pg-otab" data-out="sql" aria-selected="false">${s.outSql}</button>
            <button type="button" role="tab" class="pg-otab" data-out="migration" aria-selected="false">${s.outMigration}</button>
            <button type="button" role="tab" class="pg-otab" data-out="rows" aria-selected="false">${s.outRows}</button>
          </div>
          <div class="pg-dbs" role="tablist" aria-label="${s.dbs}" data-dbs hidden>${dbTabs}<span class="pg-all"><span id="pg-all-l">${s.sideBySide}</span><button type="button" role="switch" class="kx-switch" aria-checked="false" aria-labelledby="pg-all-l" data-all><span class="kx-knob"></span></button></span></div>
          <div class="pg-body">
            <div data-panel="type"><pre class="out-code" tabindex="0"><code data-type>${s.typeHere}</code></pre></div>
            <div data-panel="sql" hidden><div class="sql-list" data-sql></div></div>
            <div data-panel="migration" hidden><div class="sql-list" data-migration></div></div>
            <div data-panel="rows" hidden><div data-rows><p class="pg-note">${s.rowsNote}</p><button type="button" class="btn btn-sm btn-solid" data-run>${ui('play')}${s.run}</button></div></div>
          </div>
          <p class="pg-foot" data-foot>${fill(s.foot, { version: VERSION })}</p>
        </div>
      </div>
      <noscript><p class="pg-note">${s.noscript}</p></noscript>
    </div>
  </div>
</section>`;
}

// ---------- Reference sections ----------

function matrix(features, t) {
  const s = t.matrix;
  const yes = (label) => `<span class="ok" title="${label}">${ui('check')}<span class="sr-only">${s.yes}</span></span>`;
  const rows = DATABASES.map((d) => {
    const info = DB_INFO[d.id];
    const f = features[d.id] || {};
    return `<tr :class="{ 'is-on': S.db === '${d.id}' }">
  <th scope="row"><span class="db-name">${dbIcon(d.id)}<span>${esc(d.name)}</span></span></th>
  <td><code>${esc(d.entry)}</code></td>
  <td><code>${esc(info.driver)}</code></td>
  <td>${f.jsonAggregation === false && d.id !== 'mongodb' ? `<span class="k-tag">${s.inList}</span>` : esc(info.includes)}</td>
  <td>${esc(info.returning)}</td>
  <td>${esc(info.upsert)}</td>
  <td>${esc(info.pagination)}</td>
  <td>${d.id === 'd1' ? s.batch : yes(s.cols[7])}</td>
  <td>${yes(s.cols[8])}</td>
</tr>`;
  }).join('\n');
  return `<section id="databases" class="sec sec-plate" aria-labelledby="databases-title" v-data="{}">
  <div class="wrap">
    ${secHead('database', s.eyebrow, s.title, s.lead, 'databases', { no: 7 })}
    <div class="matrix-wrap" tabindex="0" role="region" aria-label="${s.label}">
      <table class="matrix">
        <thead><tr>${s.cols.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead>
        <tbody>
${rows}
        </tbody>
      </table>
    </div>
    <p class="matrix-note">${ui('info')}<span>${s.note}</span></p>
  </div>
</section>`;
}

function tour(frame, t) {
  const s = t.tour;
  const n = FEATURES.length;
  const tf = (f) => t.features[f.id] || [f.title, f.text];
  const tabs = FEATURES.map(
    (f, i) => `<button type="button" role="tab" class="tour-tab" id="tour-t-${f.id}" aria-controls="tour-p-${f.id}" :aria-selected="tab === ${i} ? 'true' : 'false'" aria-selected="${i === 0}" @click="tab = ${i}"><span class="tour-tile">${icon(f.icon)}</span><span>${esc(tf(f)[0])}</span></button>`,
  ).join('');
  const panels = FEATURES.map(
    (f, i) => `<div role="tabpanel" class="tour-panel" id="tour-p-${f.id}" aria-labelledby="tour-t-${f.id}" v-show="tab === ${i}"${i ? ' style="display:none"' : ''}>
  <div class="tour-copy"><h3>${esc(tf(f)[0])}</h3><p>${esc(tf(f)[1])}</p></div>
  ${frame(f.code, { lang: f.lang || 'ts', title: f.file, kind: f.kind || 'editor' })}
</div>`,
  ).join('\n');
  return `<section id="tour" class="sec sec-tour" aria-labelledby="tour-title">
  <div class="wrap">
    ${secHead('package', s.eyebrow, s.title, fill(s.lead, { n }), 'tour', { no: 8 })}
    <div class="tour" v-data="{ tab: 0 }">
      <div class="tour-tabs" role="tablist" aria-label="${s.label}" aria-orientation="vertical" @keydown.down.prevent="tab = (tab + 1) % ${n}" @keydown.up.prevent="tab = (tab + ${n - 1}) % ${n}">${tabs}</div>
      <div class="tour-panels">${panels}</div>
    </div>
  </div>
</section>`;
}

function starts(frame, t) {
  const s = t.start;
  const tabs = DATABASES.map(
    (d, i) => `<button type="button" role="tab" class="start-tab" id="st-t-${d.id}" aria-controls="st-p-${d.id}" :aria-selected="S.db === '${d.id}' ? 'true' : 'false'" aria-selected="${i === 0}" @click="setDb('${d.id}')">${dbIcon(d.id)}<span>${esc(d.name)}</span></button>`,
  ).join('');
  const panels = DATABASES.map((d, i) => {
    const info = DB_INFO[d.id];
    const note = t.dbNotes[d.id] || info.note;
    const migrate = d.id === 'mongodb' ? 'npx kastor db push' : 'npx kastor migrate dev --name init';
    return `<div role="tabpanel" class="start-panel" id="st-p-${d.id}" aria-labelledby="st-t-${d.id}" v-show="S.db === '${d.id}'"${i ? ' style="display:none"' : ''}>
  <ol class="k-steps">
    <li><span class="step-no">1</span><div><h3>${s.step1}</h3>${frame(info.install, { kind: 'terminal', lang: 'bash', title: 'Terminal', compact: true })}</div></li>
    <li><span class="step-no">2</span><div><h3>${s.step2}</h3><p>${esc(note).replace(/`([^`]+)`/g, '<code>$1</code>')}</p>${frame(info.setup, { lang: 'ts', title: d.id === 'd1' ? 'src/worker.ts' : 'src/db/index.ts', compact: true })}</div></li>
    <li><span class="step-no">3</span><div><h3>${s.step3}</h3>${frame(migrate, { kind: 'terminal', lang: 'bash', title: 'Terminal', compact: true })}${frame(`const users = await db.users.findMany({ include: { posts: true } })`, { lang: 'ts', title: 'src/app.ts', compact: true })}</div></li>
  </ol>
</div>`;
  }).join('\n');
  return `<section id="start" class="sec" aria-labelledby="start-title">
  <div class="wrap">
    ${secHead('cli', s.eyebrow, s.title, s.lead, 'start', { no: 6 })}
    <div class="start" v-data="{}">
      <div class="start-tabs" role="tablist" aria-label="${s.tabs}">${tabs}</div>
      <div class="start-panels">${panels}</div>
    </div>
  </div>
</section>`;
}

function faq(t, lang) {
  const s = t.faq;
  const items = faqItems(lang).map((f, i) => `<details class="collapse q"${i === 0 ? ' open' : ''}><summary class="collapse-title"><span class="q-no">Q${i + 1}</span>${esc(f.q)}</summary><div class="collapse-content"><p>${f.a}</p></div></details>`).join('');
  return `<section id="faq" class="sec sec-plate" aria-labelledby="faq-title">
  <div class="wrap faq-in">
    <div>${secHead('errors', s.eyebrow, s.title, s.lead, 'faq', { no: 10 })}</div>
    <div class="accordion collapse-plus">${items}</div>
  </div>
</section>`;
}

function migrateTeaser(guides, t, root) {
  const list = guides.filter((g) => g.meta.lang === 'en' && g.meta.section === 'migrate');
  if (!list.length) return '';
  return `<p class="kx-migrate-line"><a href="${root}migrate-to-kastor.html" class="chip-link">${t.chrome.nav.migrate}${ui('arrow')}</a>${list.map((g) => `<a href="${root}${g.meta.slug}.html" class="chip-link">${esc(g.meta.hubTag || g.meta.crumb)}</a>`).join('')}</p>`;
}

function closing(t, guides, root) {
  const s = t.closing;
  return `<section class="closing" aria-labelledby="closing-title">
  <div class="wrap">
    <div class="closing-in">
      <div class="closing-mark" aria-hidden="true">${logStack()}</div>
      <h2 id="closing-title">${s.title}</h2>
      <p>${s.text}</p>
      <div class="closing-cta">
        <a href="#start" class="btn btn-lg btn-solid">${s.cta}${ui('arrow')}</a>
        ${copyBox('closing-cmd', 'npm i kastor-orm', t.hero.install, t, ' install-pill')}
      </div>
      ${migrateTeaser(guides, t, root)}
    </div>
  </div>
</section>`;
}

export function homeBody(ctx) {
  const { frame, features = {}, guides = [], lang = 'en' } = ctx;
  const t = strings(lang);
  const root = lang === 'en' ? '' : '../';
  return [
    hero(t, root),
    logoStrip(t),
    playground(t),
    `<div id="features" class="stories">`,
    storyTypes(frame, t),
    storyIncludes(frame, t),
    storyMigrations(frame, t, root),
    studio(t, root),
    `</div>`,
    starts(frame, t),
    matrix(features, t),
    tour(frame, t),
    runtimes(t, root),
    faq(t, lang),
    closing(t, guides, root),
  ].join('\n');
}
