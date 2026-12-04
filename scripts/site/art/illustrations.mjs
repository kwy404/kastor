// Spot prints for docs, guides and hubs, cut in the same linocut language as
// the hero (scripts/site/art/linocut.mjs): walnut ink, birch paper, an ember
// accent and teal river lines. Inline SVG takes its colors from CSS
// variables so it follows the theme; standalone files get fixed colors.

const V = {
  paper: 'var(--il-paper, #f8f1e3)',
  ink: 'var(--il-ink, #2b1b12)',
  wood: 'var(--il-wood, #e6b878)',
  ring: 'var(--il-ring, #a8642c)',
  ember: 'var(--il-ember, #d2491b)',
  river: 'var(--il-river, #1c6b73)',
  cut: 'var(--il-cut, #f8f1e3)',
};

const frame = (id, inner) => `<defs><clipPath id="${id}-c"><rect x="4" y="4" width="312" height="192" rx="8"/></clipPath></defs><g clip-path="url(#${id}-c)"><rect width="320" height="200" fill="${V.paper}"/>${inner}</g><rect x="4" y="4" width="312" height="192" rx="8" fill="none" stroke="${V.ink}" stroke-width="3"/>`;

function log(x, y, r, label = '') {
  const rings = [0.72, 0.48, 0.26].map((k) => `<ellipse cx="${x + r * 0.06}" cy="${y - r * 0.04}" rx="${(r * k).toFixed(1)}" ry="${(r * k * 0.95).toFixed(1)}" fill="none" stroke="${V.ring}" stroke-width="1.6"/>`).join('');
  const tag = label ? `<rect x="${x - label.length * 4 - 6}" y="${y - 8}" width="${label.length * 8 + 12}" height="16" rx="2" fill="${V.paper}" stroke="${V.ink}" stroke-width="1.5"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-family="JetBrains Mono, Consolas, monospace" font-size="10" font-weight="700" fill="${V.ink}">${label}</text>` : '';
  return `<circle cx="${x + 4}" cy="${y + 4}" r="${r}" fill="${V.ink}" opacity=".22"/><circle cx="${x}" cy="${y}" r="${r}" fill="${V.wood}"/>${rings}<circle cx="${x}" cy="${y}" r="${r - 2}" fill="none" stroke="${V.ink}" stroke-width="4"/>${tag}`;
}

const waves = (y0) => {
  let out = '';
  for (let y = y0, i = 0; y < 200; y += 9, i++) {
    let d = `M${-20 + (i % 2) * 14} ${y}`;
    for (let x = 0; x < 360; x += 28) d += ' q7 -4 14 0 t14 0';
    out += `<path d="${d}" fill="none" stroke="${V.cut}" stroke-width="1.6" stroke-linecap="round"/>`;
  }
  return `<rect x="0" y="${y0 - 6}" width="320" height="${200 - y0 + 6}" fill="${V.river}"/>${out}`;
};

const pine = (x, base, h) => {
  const w = h * 0.4;
  return `<path d="M${x} ${base - h}L${x + w * 0.5} ${base - h * 0.55}H${x - w * 0.5}ZM${x} ${base - h * 0.75}L${x + w * 0.75} ${base - h * 0.3}H${x - w * 0.75}ZM${x} ${base - h * 0.5}L${x + w} ${base - h * 0.08}H${x - w}Z" fill="${V.ink}"/><path d="M${x - w * 0.2} ${base - h * 0.4}l${w * 0.18} -4M${x - w * 0.35} ${base - h * 0.2}l${w * 0.2} -4" stroke="${V.cut}" stroke-width="1.5" stroke-linecap="round"/>`;
};

const hatch = (x0, y0, w, h, step = 7) => {
  let d = '';
  for (let x = x0 - h; x < x0 + w; x += step) d += `M${x} ${y0 + h}l${h} ${-h}`;
  return `<path d="${d}" stroke="${V.ink}" stroke-width="1" opacity=".18"/>`;
};

/** Guides: an open field book under a pine, a log resting on the page. */
function guide(id) {
  const lines = (x, y) => [0, 1, 2, 3, 4].map((i) => `<path d="M${x} ${y + i * 11}h${i === 4 ? 40 : 64}" stroke="${V.ink}" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>`).join('');
  return frame(id, `${hatch(0, 0, 320, 120, 9)}${pine(56, 168, 120)}${waves(176)}
<path d="M92 66 L178 58 L178 162 L92 168Z" fill="${V.cut}" stroke="${V.ink}" stroke-width="3" stroke-linejoin="round"/><path d="M178 58 L264 66 L264 168 L178 162Z" fill="${V.cut}" stroke="${V.ink}" stroke-width="3" stroke-linejoin="round"/>
${lines(104, 82)}${lines(192, 82)}<path d="M104 84h18" stroke="${V.ember}" stroke-width="3" stroke-linecap="round"/>
${log(246, 150, 26, 'N+1')}`);
}

/** Migrate: logs float down the river from an old crate to the new pile. */
function migrate(id) {
  return frame(id, `${hatch(0, 0, 320, 110, 9)}${waves(128)}
<rect x="22" y="70" width="70" height="52" rx="3" fill="${V.cut}" stroke="${V.ink}" stroke-width="3"/><path d="M22 88h70M22 104h70M36 70v52M78 70v52" stroke="${V.ink}" stroke-width="1.6"/>
${log(120, 156, 16)}${log(172, 150, 16)}
<path d="M110 120 q50 -36 104 -6" fill="none" stroke="${V.ember}" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/><path d="M206 106l10 8l-12 4" fill="none" stroke="${V.ember}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
${log(236, 106, 20)}${log(282, 106, 20)}${log(259, 68, 20, 'v2')}`);
}

/** Frameworks: a rack of stamped crates, one for every setup. */
function frameworks(id) {
  const crate = (x, y, mark) => `<rect x="${x + 4}" y="${y + 4}" width="66" height="46" rx="3" fill="${V.ink}" opacity=".22"/><rect x="${x}" y="${y}" width="66" height="46" rx="3" fill="${V.wood}" stroke="${V.ink}" stroke-width="3"/><path d="M${x} ${y + 15}h66M${x} ${y + 31}h66" stroke="${V.ring}" stroke-width="1.6"/><text x="${x + 33}" y="${y + 28}" text-anchor="middle" font-family="JetBrains Mono, Consolas, monospace" font-size="11" font-weight="700" fill="${V.ink}">${mark}</text>`;
  return frame(id, `${hatch(0, 0, 320, 200, 10)}<path d="M28 96h264M28 160h264" stroke="${V.ink}" stroke-width="5" stroke-linecap="round"/>
${crate(42, 46, 'SSR')}${crate(126, 46, 'API')}${crate(210, 46, 'EDGE')}${crate(84, 110, 'CLI')}${crate(168, 110, 'APP')}
<circle cx="276" cy="140" r="9" fill="${V.ember}"/><path d="M276 131v-12" stroke="${V.ink}" stroke-width="3" stroke-linecap="round"/>`);
}

/** Reference: a cut list clipped to a board, with a carpenter's pencil. */
function reference(id) {
  const rows = [0, 1, 2, 3, 4, 5].map((i) => `<path d="M104 ${80 + i * 15}h26M140 ${80 + i * 15}h${50 + ((i * 23) % 40)}" stroke="${V.ink}" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>`).join('');
  return frame(id, `${hatch(0, 0, 320, 200, 10)}<rect x="90" y="40" width="150" height="150" rx="6" fill="${V.wood}" stroke="${V.ink}" stroke-width="3"/><rect x="100" y="56" width="130" height="126" fill="${V.cut}" stroke="${V.ink}" stroke-width="2"/><rect x="140" y="32" width="50" height="18" rx="4" fill="${V.ink}"/>
<text x="165" y="70" text-anchor="middle" font-family="JetBrains Mono, Consolas, monospace" font-size="9" font-weight="700" fill="${V.ember}">CUT LIST</text>${rows}
<g transform="rotate(-38 262 120)"><rect x="232" y="114" width="70" height="12" rx="2" fill="${V.ember}" stroke="${V.ink}" stroke-width="2"/><path d="M232 114 l-12 6 l12 6Z" fill="${V.cut}" stroke="${V.ink}" stroke-width="2" stroke-linejoin="round"/></g>`);
}

/** Hubs: a woodpile under the sun. */
function hub(id) {
  const rays = [0, 1, 2, 3, 4, 5, 6, 7]
    .map((i) => {
      const a = (i / 8) * Math.PI * 2;
      return `<path d="M${(252 + Math.cos(a) * 36).toFixed(1)} ${(58 + Math.sin(a) * 36).toFixed(1)}L${(252 + Math.cos(a) * 46).toFixed(1)} ${(58 + Math.sin(a) * 46).toFixed(1)}" stroke="${V.ember}" stroke-width="4" stroke-linecap="round"/>`;
    })
    .join('');
  return frame(id, `${hatch(0, 0, 320, 130, 9)}<circle cx="252" cy="58" r="30" fill="${V.ember}"/>${rays}${pine(40, 172, 110)}${waves(182)}
${log(112, 150, 22)}${log(160, 150, 22)}${log(208, 150, 22)}${log(136, 110, 22)}${log(184, 110, 22)}${log(160, 70, 22, 'db')}`);
}

const ART = { guide, migrate, frameworks, reference, hub };

/** An illustration as inline SVG. `kind` is one of guide, migrate, frameworks, reference, hub. */
export function illustration(kind = 'guide', { id = `il-${kind}`, cls = 'il', label = '' } = {}) {
  const draw = ART[kind] || guide;
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
  return `<svg class="${cls}" viewBox="0 0 320 200" width="320" height="200" ${a11y}>${draw(id)}</svg>`;
}

/** A standalone file with fixed colors. */
export function illustrationFile(kind, mode = 'light') {
  const vars = mode === 'dark'
    ? { paper: '#221b16', ink: '#efe3cb', wood: '#7a5634', ring: '#c58a52', ember: '#ff8a4c', river: '#2f6f74', cut: '#221b16' }
    : { paper: '#f8f1e3', ink: '#2b1b12', wood: '#e6b878', ring: '#a8642c', ember: '#d2491b', river: '#1c6b73', cut: '#f8f1e3' };
  const style = Object.entries(vars).map(([k, v]) => `--il-${k}:${v}`).join(';');
  return illustration(kind, { id: `f-${kind}` }).replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" style="${style}" `).replace(' aria-hidden="true"', ` role="img" aria-label="kastor ${kind} illustration"`);
}
