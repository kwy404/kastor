// Build check for the site translations. It fails the build when a locale file
// misses a key that English has, and when a built page in another language still
// shows an English interface string (as text or as an aria-label).

/** Every leaf of a strings object as [path, value]. */
function leaves(obj, path = []) {
  if (typeof obj === 'string') return [[path.join('.'), obj]];
  if (Array.isArray(obj)) return obj.flatMap((v, i) => leaves(v, [...path, String(i)]));
  if (obj && typeof obj === 'object') return Object.entries(obj).flatMap(([k, v]) => leaves(v, [...path, k]));
  return [];
}

/** Sections that hold interface text shown on every page. */
const CHROME = ['chrome', 'docs', 'author', 'more', 'foot'];

const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * @param {Record<string, object>} strings one strings object per locale, `en` included
 * @param {Record<string, string>} pages built files by path, e.g. { 'pt-br/x.html': '<html>' }
 * @param {(path: string) => string | null} localeOf locale of a built page, or null to skip it
 * @returns {string[]} problems, empty when every locale is complete
 */
export function checkLocales(strings, pages, localeOf) {
  const problems = [];
  const en = new Map(leaves(strings.en));
  for (const [lang, s] of Object.entries(strings)) {
    if (lang === 'en') continue;
    const own = new Map(leaves(s));
    for (const [key, value] of en) {
      if (!own.has(key)) problems.push(`${lang}.json misses "${key}" (en: ${value})`);
      else if (value.trim() !== '' && own.get(key).trim() === '') problems.push(`${lang}.json has an empty "${key}"`);
    }
  }
  const english = leaves(Object.fromEntries(CHROME.map((k) => [k, strings.en[k]])));
  for (const [rel, html] of Object.entries(pages)) {
    if (!rel.endsWith('.html')) continue;
    const lang = localeOf(rel);
    if (!lang || lang === 'en') continue;
    const own = new Map(leaves(Object.fromEntries(CHROME.map((k) => [k, strings[lang][k]]))));
    for (const [key, value] of english) {
      if (value.length < 3 || own.get(key) === value) continue;
      const shown = new RegExp(`(>\\s*${escRe(value)}\\s*<|aria-label="${escRe(value)}[" ])`);
      if (shown.test(html)) problems.push(`${rel} shows the English "${value}" (${key}) instead of the ${lang} text`);
    }
  }
  return problems;
}
