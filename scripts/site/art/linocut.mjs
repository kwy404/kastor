// The linocut art of the site: the timber yard scene in the hero, the end
// grain slice of the migrations section, the saw kerf divider and the spot
// prints. Colors come from CSS variables (--k-ink, --k-paper, --k-ember, ...)
// so the same markup prints as the birch sheet in light mode and as the
// lodge at night in dark mode. Coordinates are hand placed on the viewBox.

const r1 = (n) => Math.round(n * 10) / 10;

/** Concentric growth rings, a little off center like real wood. */
function rings(x, y, r, n = 4, cls = 'kx-ring') {
  let out = '';
  for (let i = 1; i <= n; i++) {
    const k = i / (n + 1);
    out += `<ellipse class="${cls}" cx="${r1(x + (1 - k) * r * 0.08)}" cy="${r1(y - (1 - k) * r * 0.05)}" rx="${r1(r * k)}" ry="${r1(r * k * 0.96)}"/>`;
  }
  return out;
}

/** One log seen from its cut end, with an optional stamped label. */
function logEnd(x, y, r, label = '') {
  const crack = `<path class="kx-crack" d="M${x} ${y} l${r1(r * 0.55)} ${r1(-r * 0.18)} l${r1(r * 0.2)} ${r1(r * 0.08)}"/>`;
  const stamp = label
    ? `<g class="kx-stamp"><rect x="${r1(x - label.length * 5.1 - 9)}" y="${y - 12}" width="${r1(label.length * 10.2 + 18)}" height="24" rx="3"/><text x="${x}" y="${y + 5.5}" text-anchor="middle">${label}</text></g>`
    : '';
  return `<g class="kx-log${label ? ' kx-log-named' : ''}"${label ? ` data-log="${label}"` : ''}><circle class="kx-log-shadow" cx="${x + 7}" cy="${y + 6}" r="${r}"/><circle class="kx-wood" cx="${x}" cy="${y}" r="${r}"/>${rings(x, y, r)}<circle class="kx-pith" cx="${r1(x + r * 0.08)}" cy="${r1(y - r * 0.05)}" r="2.6"/>${crack}<circle class="kx-bark" cx="${x}" cy="${y}" r="${r - 3}"/>${stamp}</g>`;
}

/** A pine cut from the block: three tiers and gouge marks. */
function pine(x, base, h, cls = '') {
  const w = h * 0.42;
  const tier = (top, bot, half) => `<path d="M${x} ${r1(top)} L${r1(x + half)} ${r1(bot)} L${r1(x - half)} ${r1(bot)} Z"/>`;
  const marks = [0.32, 0.55, 0.78].map((t) => `<path class="kx-gouge" d="M${r1(x - w * t * 0.5)} ${r1(base - h + h * t)} l${r1(w * t * 0.3)} ${r1(-h * 0.06)}"/>`).join('');
  return `<g class="kx-pine ${cls}"><rect class="kx-ink" x="${x - 3}" y="${base - h * 0.12}" width="6" height="${r1(h * 0.14)}"/><g class="kx-ink">${tier(base - h, base - h * 0.55, w * 0.5)}${tier(base - h * 0.75, base - h * 0.32, w * 0.75)}${tier(base - h * 0.5, base - h * 0.1, w)}</g>${marks}</g>`;
}

/** Wavy river lines, carved out of the teal block. */
function river(y0, y1, width) {
  let out = '';
  let row = 0;
  for (let y = y0 + 14; y < y1; y += 15, row++) {
    const off = (row % 2) * 30;
    let d = `M${-60 + off} ${y}`;
    for (let x = -60 + off; x < width + 60; x += 60) d += ` q15 -6 30 0 t30 0`;
    out += `<path class="kx-wave${row % 2 ? ' kx-wave-b' : ''}" d="${d}"/>`;
  }
  return out;
}

/** Kas, cut in linoleum: sitting on the top of the pile with a mallet. */
function kas(cx, base) {
  const x = (n) => r1(cx + n);
  const y = (n) => r1(base + n);
  return `<g class="kx-kas">
  <g class="kx-tail"><ellipse class="kx-ink" cx="${x(54)}" cy="${y(-34)}" rx="20" ry="44" transform="rotate(48 ${x(54)} ${y(-34)})"/><path class="kx-gouge" d="M${x(34)} ${y(-58)} l34 28M${x(40)} ${y(-70)} l34 28M${x(46)} ${y(-46)} l26 22M${x(48)} ${y(-74)} l-16 34M${x(64)} ${y(-62)} l-16 34"/></g>
  <ellipse class="kx-ink" cx="${x(-22)}" cy="${y(-3)}" rx="17" ry="8"/><ellipse class="kx-ink" cx="${x(22)}" cy="${y(-3)}" rx="17" ry="8"/>
  <path class="kx-ink" d="M${x(-44)} ${y(-8)} C${x(-52)} ${y(-60)} ${x(-34)} ${y(-98)} ${x(0)} ${y(-98)} C${x(34)} ${y(-98)} ${x(52)} ${y(-60)} ${x(44)} ${y(-8)} Z"/>
  <path class="kx-belly" d="M${x(-26)} ${y(-10)} C${x(-32)} ${y(-50)} ${x(-18)} ${y(-74)} ${x(0)} ${y(-74)} C${x(18)} ${y(-74)} ${x(32)} ${y(-50)} ${x(26)} ${y(-10)} Z"/>
  <path class="kx-fur" d="M${x(-12)} ${y(-60)} l4 6M${x(8)} ${y(-56)} l4 6M${x(-16)} ${y(-38)} l4 6M${x(4)} ${y(-34)} l4 6M${x(-6)} ${y(-20)} l4 6M${x(14)} ${y(-22)} l3 6"/>
  <path class="kx-gouge" d="M${x(-40)} ${y(-30)} l6 -10M${x(-42)} ${y(-48)} l6 -10M${x(38)} ${y(-30)} l-6 -10M${x(40)} ${y(-48)} l-6 -10"/>
  <circle class="kx-ink" cx="${x(-27)}" cy="${y(-139)}" r="10"/><circle class="kx-ink" cx="${x(27)}" cy="${y(-139)}" r="10"/>
  <circle class="kx-ear" cx="${x(-27)}" cy="${y(-139)}" r="4.5"/><circle class="kx-ear" cx="${x(27)}" cy="${y(-139)}" r="4.5"/>
  <circle class="kx-ink" cx="${x(0)}" cy="${y(-114)}" r="37"/>
  <path class="kx-gouge" d="M${x(-30)} ${y(-112)} l7 -3M${x(-31)} ${y(-100)} l7 -2M${x(30)} ${y(-112)} l-7 -3M${x(31)} ${y(-100)} l-7 -2"/>
  <ellipse class="kx-belly" cx="${x(0)}" cy="${y(-99)}" rx="20" ry="14"/>
  <ellipse class="kx-ink" cx="${x(0)}" cy="${y(-108)}" rx="8" ry="5.5"/><path class="kx-shine" d="M${x(-3)} ${y(-110)} q3 -2 6 0"/>
  <rect class="kx-tooth" x="${x(-6.5)}" y="${y(-95)}" width="13" height="13" rx="2"/><path class="kx-ink-line" d="M${x(0)} ${y(-95)} v13"/>
  <circle class="kx-eye" cx="${x(-14)}" cy="${y(-122)}" r="5.5"/><circle class="kx-eye" cx="${x(14)}" cy="${y(-122)}" r="5.5"/>
  <circle class="kx-ink" cx="${x(-13)}" cy="${y(-121)}" r="3"/><circle class="kx-ink" cx="${x(15)}" cy="${y(-121)}" r="3"/>
  <path class="kx-hat" d="M${x(-36)} ${y(-138)} C${x(-36)} ${y(-172)} ${x(36)} ${y(-172)} ${x(36)} ${y(-138)} Z"/>
  <rect class="kx-hat" x="${x(-44)}" y="${y(-142)}" width="88" height="9" rx="4"/>
  <path class="kx-hat-cut" d="M${x(-6)} ${y(-166)} v24M${x(6)} ${y(-166)} v24"/>
  <text class="kx-hat-k" x="${x(0)}" y="${y(-147)}" text-anchor="middle">K</text>
  <g class="kx-mallet"><path class="kx-ink-line kx-arm" d="M${x(34)} ${y(-64)} q22 -6 30 -30"/><path class="kx-handle" d="M${x(58)} ${y(-80)} l26 -40"/><rect class="kx-mallet-head" x="${x(70)}" y="${y(-142)}" width="38" height="22" rx="4" transform="rotate(-33 ${x(89)} ${y(-131)})"/></g>
  <path class="kx-ink-line kx-arm" d="M${x(-34)} ${y(-64)} q-10 14 2 26"/>
</g>`;
}

/** The pile: four rows of logs, four of them stamped with table names. */
export const LOGS = [
  // [x, y, label]
  [448, 452, ''], [544, 452, ''], [640, 452, 'users'], [736, 452, ''], [832, 452, ''],
  [496, 369, ''], [592, 369, 'posts'], [688, 369, ''], [784, 369, 'tags'],
  [544, 286, ''], [640, 286, ''], [736, 286, 'post_tags'],
  [592, 203, ''], [688, 203, ''],
];
export const SCENE = { w: 1200, h: 630, y0: -30 };

/** The hero woodblock. */
export function heroScene({ id = 'kx' } = {}) {
  const sunRays = Array.from({ length: 18 }, (_, i) => {
    const a = (i / 18) * Math.PI * 2;
    const c = Math.cos(a);
    const s = Math.sin(a);
    return `<path d="M${r1(c * 92)} ${r1(s * 92)} L${r1(c * 118 - s * 7)} ${r1(s * 118 + c * 7)} L${r1(c * 118 + s * 7)} ${r1(s * 118 - c * 7)} Z"/>`;
  }).join('');
  const stars = [[90, 70], [210, 40], [330, 110], [420, 50], [770, 60], [860, 130], [1130, 60], [1170, 160], [60, 180], [520, 90]]
    .map(([sx, sy], i) => `<path class="kx-star" d="M${sx} ${sy - 5} l1.6 3.4 3.4 1.6 -3.4 1.6 -1.6 3.4 -1.6 -3.4 -3.4 -1.6 3.4 -1.6Z" style="--d:${(i % 5) * 0.7}s"/>`)
    .join('');
  const hatch = Array.from({ length: 40 }, (_, i) => `<path d="M${i * 32 - 40} 600 l60 -120"/>`).join('');
  const logs = LOGS.map(([x, y, label]) => logEnd(x, y, 46, label)).join('');
  return `<svg class="kx-scene" viewBox="0 ${SCENE.y0} ${SCENE.w} ${SCENE.h}" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
  <defs>
    <clipPath id="${id}-hill"><path d="M0 470 C140 420 260 446 380 430 C520 410 600 440 760 428 C900 416 1040 404 1200 432 V600 H0 Z"/></clipPath>
    <pattern id="${id}-grain" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)"><path class="kx-grain-line" d="M0 6h12"/></pattern>
  </defs>
  <g class="kx-sky">${stars}
    <g class="kx-sun" transform="translate(980 150)"><g class="kx-rays">${sunRays}</g><circle r="80" class="kx-disc"/><circle r="80" class="kx-disc-cut" fill="url(#${id}-grain)"/><g class="kx-craters"><circle cx="-24" cy="-18" r="13"/><circle cx="22" cy="16" r="18"/><circle cx="28" cy="-30" r="7"/></g></g>
    <path class="kx-bird" d="M250 150 q10 -10 20 0 q10 -10 20 0"/><path class="kx-bird" d="M300 126 q7 -7 14 0 q7 -7 14 0"/>
  </g>
  <g class="kx-far">${pine(70, 470, 200, 'kx-far-pine')}${pine(150, 462, 250)}${pine(240, 470, 170, 'kx-far-pine')}${pine(1010, 452, 230)}${pine(1090, 458, 280)}${pine(1170, 466, 190, 'kx-far-pine')}</g>
  <path class="kx-hill" d="M0 470 C140 420 260 446 380 430 C520 410 600 440 760 428 C900 416 1040 404 1200 432 V600 H0 Z"/>
  <g class="kx-hatch" clip-path="url(#${id}-hill)">${hatch}</g>
  <path class="kx-bank" d="M0 500 C200 492 420 504 640 498 C860 492 1020 504 1200 496 V600 H0 Z"/>
  <g class="kx-river"><path class="kx-water" d="M0 512 C220 506 420 516 640 510 C860 504 1020 514 1200 508 V600 H0 Z"/><g class="kx-waves">${river(512, 600, SCENE.w)}</g></g>
  <g class="kx-crate"><rect class="kx-crate-box" x="226" y="420" width="150" height="80" rx="4"/><path class="kx-crate-slat" d="M226 446h150M226 474h150M244 420v80M358 420v80"/><text class="kx-crate-top" x="301" y="438" text-anchor="middle">KASTOR</text><text class="kx-brand" x="301" y="466" text-anchor="middle" data-hero-db>POSTGRESQL</text><text class="kx-crate-top" x="301" y="492" text-anchor="middle">ONE SCHEMA</text></g>
  <g class="kx-iron"><path class="kx-iron-rod" d="M178 498 L214 404"/><rect class="kx-iron-grip" x="203" y="384" width="14" height="30" rx="5" transform="rotate(21 210 399)"/><circle class="kx-iron-glow" cx="178" cy="498" r="9"/></g>
  <g class="kx-pile">${logs}</g>
  ${kas(640, 160)}
  <g class="kx-signature"><text x="1180" y="590" text-anchor="end">KAS FECIT</text></g>
</svg>`;
}

/** The end grain slice: one ring per migration, outermost is the latest. */
export function ringSlice(count, { id = 'slice' } = {}) {
  const cx = 160;
  const cy = 160;
  const R = 138;
  const bands = Array.from({ length: count }, (_, i) => {
    const outer = R - 14 - ((count - 1 - i) * (R - 40)) / count;
    return `<circle class="kx-band" data-ring="${i}" cx="${cx}" cy="${cy}" r="${r1(outer)}"/>`;
  })
    .reverse()
    .join('');
  const fine = Array.from({ length: 11 }, (_, i) => `<circle class="kx-fine" cx="${cx + 2}" cy="${cy - 1}" r="${r1(18 + i * 10.5)}"/>`).join('');
  return `<svg class="kx-slice" viewBox="0 0 320 320" aria-hidden="true" focusable="false"><defs><clipPath id="${id}-c"><circle cx="${cx}" cy="${cy}" r="${R - 6}"/></clipPath></defs><circle class="kx-slice-shadow" cx="${cx + 8}" cy="${cy + 8}" r="${R}"/><circle class="kx-slice-bark" cx="${cx}" cy="${cy}" r="${R}"/><circle class="kx-slice-wood" cx="${cx}" cy="${cy}" r="${R - 9}"/>${bands}<g clip-path="url(#${id}-c)">${fine}<path class="kx-check" d="M${cx} ${cy} L${cx + 120} ${cy - 30} M${cx} ${cy} l-70 96"/></g><circle class="kx-pith" cx="${cx + 2}" cy="${cy - 1}" r="5"/></svg>`;
}

/** The saw kerf: a carved zigzag line between two plates. */
export function kerf() {
  let d = 'M0 10';
  for (let x = 0; x < 1200; x += 24) d += ` l12 -8 l12 8`;
  return `<svg class="kx-kerf" viewBox="0 0 1200 20" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;
}

/** Small prints for empty states and the closing band: a stack of three logs. */
export function logStack({ cls = 'kx-stack' } = {}) {
  return `<svg class="${cls}" viewBox="0 0 220 170" aria-hidden="true" focusable="false">${logEnd(62, 120, 40)}${logEnd(158, 120, 40)}${logEnd(110, 52, 40, 'kastor')}</svg>`;
}
