// Background scenes for the careers look from Part 4 on: one drawing per
// job, so a slide says where you work before anyone reads the title. Each
// is an inline SVG the size of the whole slide (1080x1920), drawn inside
// the decorative .bleed layer, so it may run under TikTok's UI and the
// layout check ignores it.
//
// Where things go: the name tag and the tiles cover x 72–900, y 172–1520.
// So a scene keeps its boldest art in the bottom 400px, the right strip
// (x 900–1080) and the top 170px, and stays quiet in the middle, where it
// only shows between the tiles.
//
// Each scene brings its own colors (a job's `bg`, `accent` and `ink` in its
// part file are picked to match it).

// The same "random" numbers on every build, so the slides don't change
// between builds.
const rng = (seed) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};
const n = (v) => Math.round(v * 10) / 10;

const svg = (defs, body) => `<svg class="scene" viewBox="0 0 1080 1920" width="1080" height="1920" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs>
<filter id="b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
<filter id="b10" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
<filter id="b24" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="24"/></filter>
<filter id="b60" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="60"/></filter>
${defs}
</defs>
${body}
</svg>`;

const grad = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') =>
  `<linearGradient id="${id}" ${dir}>${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a === undefined ? '' : ` stop-opacity="${a}"`}/>`).join('')}</linearGradient>`;
const radial = (id, stops, at = '') =>
  `<radialGradient id="${id}" ${at}>${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a === undefined ? '' : ` stop-opacity="${a}"`}/>`).join('')}</radialGradient>`;

// A four-pointed sparkle.
const sparkle = (x, y, r, attrs) => `<path d="M${x},${y - r} Q${x},${y} ${x + r},${y} Q${x},${y} ${x},${y + r} Q${x},${y} ${x - r},${y} Q${x},${y} ${x},${y - r}Z" ${attrs}/>`;

// Small dots scattered in a box: stars, a crowd, dust.
const dots = (seed, count, [x0, y0, x1, y1], rMin, rMax, fill, oMin = 0.3, oMax = 1) => {
  const r = rng(seed);
  let out = '';
  for (let i = 0; i < count; i++) {
    const c = typeof fill === 'function' ? fill(r()) : fill;
    out += `<circle cx="${n(x0 + r() * (x1 - x0))}" cy="${n(y0 + r() * (y1 - y0))}" r="${n(rMin + r() * (rMax - rMin))}" fill="${c}" opacity="${n(oMin + r() * (oMax - oMin))}"/>`;
  }
  return out;
};

// ---------- Zamboni Driver: the rink between periods ----------

function rink() {
  const r = rng(11);
  // Light banks hanging from the rafters.
  const bank = (x) => `<ellipse cx="${x}" cy="150" rx="170" ry="90" fill="#BFE6FF" opacity=".28" filter="url(#b60)"/>
    <path d="M${x - 70} 122 L${x + 70} 122 L${x + 330} 1500 L${x - 330} 1500Z" fill="url(#cone)" opacity=".5"/>
    <rect x="${x - 4}" y="0" width="8" height="92" fill="#0A1626"/>
    <rect x="${x - 86}" y="88" width="172" height="36" rx="8" fill="#16263B"/>
    ${[-60, -20, 20, 60].map((d) => `<rect x="${x + d - 15}" y="96" width="30" height="24" rx="5" fill="#F2FBFF"/>`).join('')}`;
  // Championship banners in the right strip (no words on them).
  const banner = (x, y, c1, c2) => `<path d="M${x} ${y} h110 v230 l-55 -44 l-55 44Z" fill="${c1}"/>
    <path d="M${x} ${y + 30} h110 v26 h-110Z" fill="${c2}"/><path d="M${x} ${y + 150} h110 v14 h-110Z" fill="${c2}" opacity=".8"/>
    <circle cx="${x + 55}" cy="${y + 105}" r="30" fill="none" stroke="${c2}" stroke-width="7"/>
    <path d="M${x + 55} ${y + 86} l6 13 14 2 -10 10 2 14 -12 -7 -12 7 2 -14 -10 -10 14 -2Z" fill="${c2}"/>
    <rect x="${x - 6}" y="${y - 8}" width="122" height="12" rx="4" fill="#0A1626"/>`;
  // The crowd in the stands: rows of little heads.
  let crowd = '';
  for (let row = 0; row < 13; row++) {
    const y = 600 + row * 62;
    crowd += `<rect x="0" y="${y + 18}" width="1080" height="6" fill="#0A1A30" opacity=".55"/>`;
    for (let x = 14 + (row % 2) * 16; x < 1080; x += 34) {
      const c = ['#7DD3FC', '#F87171', '#E2E8F0', '#FCD34D', '#93C5FD', '#1E3A5F'][Math.floor(r() * 6)];
      crowd += `<circle cx="${n(x + r() * 6)}" cy="${n(y + r() * 6)}" r="11" fill="${c}" opacity="${n(0.16 + r() * 0.2)}"/>`;
    }
  }
  // Skate marks on the ice that hasn't been done yet.
  let cuts = '';
  for (let i = 0; i < 26; i++) {
    const x = 20 + r() * 420, y = 1650 + r() * 250, w = 60 + r() * 150, b = (r() - 0.5) * 50;
    cuts += `<path d="M${n(x)} ${n(y)} q${n(w / 2)} ${n(b)} ${n(w)} ${n((r() - 0.5) * 20)}" stroke="#8CC6E8" stroke-width="${n(1.5 + r() * 2)}" fill="none" opacity=".75"/>`;
  }
  const wheel = (x) => `<circle cx="${x}" cy="1798" r="40" fill="#111827"/><circle cx="${x}" cy="1798" r="40" fill="none" stroke="#374151" stroke-width="6" stroke-dasharray="7 6"/>
    <circle cx="${x}" cy="1798" r="17" fill="#CBD5E1"/><circle cx="${x}" cy="1798" r="6" fill="#475569"/>`;
  return svg(
    grad('sky', [[0, '#050D1C'], [0.35, '#0B2545'], [0.8, '#174A7C']])
    + grad('cone', [[0, '#DFF4FF', 0.35], [1, '#DFF4FF', 0]])
    + grad('ice', [[0, '#F1FAFF'], [1, '#B4DDF5']])
    + grad('wet', [[0, '#FFFFFF', 0.95], [1, '#DDF3FF', 0.5]], 'x1="1" y1="0" x2="0" y2="0"')
    + grad('glass', [[0, '#BFE6FF', 0.3], [1, '#BFE6FF', 0.08]])
    + grad('tank', [[0, '#FFFFFF'], [1, '#CFE0EE']]),
    `<rect width="1080" height="1920" fill="url(#sky)"/>
    <path d="M0 40 H1080 M0 74 H1080" stroke="#0A1626" stroke-width="10"/>
    <path d="${Array.from({ length: 14 }, (_, i) => `M${i * 84} 74 l42 -34 l42 34`).join(' ')}" stroke="#0A1626" stroke-width="6" fill="none"/>
    ${crowd}
    ${[150, 480, 810].map(bank).join('')}
    ${banner(940, 210, '#1D4ED8', '#F8FAFC')}${banner(940, 500, '#F8FAFC', '#DC2626')}${banner(940, 790, '#DC2626', '#FDE68A')}
    <rect x="0" y="1404" width="1080" height="140" fill="url(#glass)"/>
    ${[40, 300, 560, 820].map((x) => `<rect x="${x}" y="1404" width="10" height="140" fill="#E2F3FF" opacity=".6"/><path d="M${x + 40} 1420 l60 0 l-90 110 l-60 0Z" fill="#fff" opacity=".1"/>`).join('')}
    <rect x="0" y="1396" width="1080" height="12" fill="#E2F3FF" opacity=".8"/>
    <rect x="0" y="1540" width="1080" height="96" fill="#F8FAFC"/>
    <rect x="0" y="1540" width="1080" height="16" fill="#2563EB"/>
    <rect x="0" y="1618" width="1080" height="18" fill="#FACC15"/>
    <path d="${[120, 380, 640, 900].map((x) => `M${x} 1556 V1618`).join(' ')}" stroke="#CBD5E1" stroke-width="4"/>
    <rect x="0" y="1636" width="1080" height="284" fill="url(#ice)"/>
    <path d="M840 1636 h56 l110 284 h-80Z" fill="#2563EB" opacity=".75"/>
    <ellipse cx="230" cy="1850" rx="250" ry="70" fill="none" stroke="#DC2626" stroke-width="10" opacity=".8"/>
    <ellipse cx="230" cy="1850" rx="22" ry="7" fill="#DC2626" opacity=".85"/>
    ${cuts}
    <path d="M0 1752 H452 L440 1852 H0Z" fill="url(#wet)"/>
    <path d="M0 1764 H430 M0 1840 H424" stroke="#fff" stroke-width="4" opacity=".9"/>
    <path d="M60 1790 h120 M240 1812 h90 M30 1826 h60" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/>
    <ellipse cx="640" cy="1842" rx="250" ry="16" fill="#1E3A5F" opacity=".3"/>
    <path d="M452 1812 h92 v40 h-104 q-6 -24 12 -40Z" fill="#1F2937"/>
    <rect x="436" y="1850" width="112" height="10" rx="4" fill="#94A3B8"/>
    <path d="M500 1752 H838 q22 0 22 22 V1820 H500Z" fill="#1D4ED8"/>
    <path d="M560 1650 H800 q26 0 34 26 L856 1752 H560Z" fill="url(#tank)"/>
    <path d="M560 1700 H848 l8 26 H560Z" fill="#DC2626"/>
    <path d="M560 1650 H800 q26 0 34 26 l4 12 H560Z" fill="#fff" opacity=".6"/>
    <path d="M600 1668 V1740 M660 1668 V1740 M720 1668 V1740 M780 1668 V1740" stroke="#94A3B8" stroke-width="3" opacity=".6"/>
    <path d="M478 1700 h82 v52 h-82Z" fill="#1E3A8A"/>
    <path d="M486 1640 h22 v64 h-22Z" fill="#0F172A"/><path d="M480 1696 h60 v16 h-60Z" fill="#0F172A"/>
    <path d="M540 1700 l16 -40" stroke="#0F172A" stroke-width="7" stroke-linecap="round"/><ellipse cx="558" cy="1656" rx="20" ry="7" fill="none" stroke="#0F172A" stroke-width="6" transform="rotate(-22 558 1656)"/>
    <rect x="688" y="1628" width="26" height="22" rx="8" fill="#F59E0B"/><circle cx="701" cy="1636" r="46" fill="#FBBF24" opacity=".5" filter="url(#b10)"/>
    <rect x="834" y="1770" width="26" height="20" rx="6" fill="#FEF9C3"/><path d="M858 1772 L1080 1730 V1840 L858 1790Z" fill="#FEF9C3" opacity=".22"/>
    ${wheel(588)}${wheel(772)}
    <rect x="500" y="1772" width="360" height="8" fill="#1E40AF"/>
    <g stroke="#DC2626" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M966 1700 q40 -16 80 0 V1800 M966 1700 V1800"/></g>
    <path d="M966 1800 l-22 30 h124 l-22 -30" fill="none" stroke="#DC2626" stroke-width="7" stroke-linejoin="round"/>
    <path d="${Array.from({ length: 7 }, (_, i) => `M${972 + i * 12} 1704 V1800`).join(' ')} ${Array.from({ length: 7 }, (_, i) => `M968 ${1712 + i * 13} H1044`).join(' ')}" stroke="#fff" stroke-width="2" opacity=".9"/>
    <ellipse cx="930" cy="1872" rx="20" ry="8" fill="#0F172A"/><ellipse cx="930" cy="1868" rx="20" ry="8" fill="#1F2937"/>
    ${dots(12, 26, [0, 180, 1080, 1380], 1.5, 4, '#fff', 0.15, 0.5)}`,
  );
}

// ---------- Beekeeper: hives in a meadow at golden hour ----------

function apiary() {
  const r = rng(23);
  // Honeycomb in the top corners, with honey dripping off the top edge.
  const hex = (cx, cy, s, fill, o = 1) => {
    const p = Array.from({ length: 6 }, (_, i) => `${n(cx + s * Math.cos(Math.PI / 3 * i + Math.PI / 6))},${n(cy + s * Math.sin(Math.PI / 3 * i + Math.PI / 6))}`).join(' ');
    return `<polygon points="${p}" fill="${fill}" opacity="${o}" stroke="#92400E" stroke-width="5" stroke-linejoin="round"/>`;
  };
  let comb = '';
  const S = 44, w = S * Math.sqrt(3);
  for (let row = -1; row < 16; row++) {
    for (let col = -1; col < 15; col++) {
      const cx = col * w + (row % 2 ? w / 2 : 0), cy = row * S * 1.5;
      // Thick in the top corners and down the right strip, thinning out.
      const edge = Math.min(cy / 190, 1) + Math.min(Math.abs(cx - 430) / 620, 1) * -0.75;
      const strip = cx > 915 ? (cy - 120) / 900 : 9;
      if (Math.min(edge + 0.55, strip) > r() * 0.7 + 0.05) continue;
      comb += hex(cx, cy, S - 3, ['#F59E0B', '#FBBF24', '#D97706', '#FCD34D'][Math.floor(r() * 4)], cy > 220 ? 0.85 : 1);
    }
  }
  const bee = (x, y, s, flip = 1, tilt = 0) => `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${s * flip} ${s})">
    <ellipse cx="-6" cy="-20" rx="13" ry="22" fill="#fff" opacity=".75" transform="rotate(-28 -6 -20)"/>
    <ellipse cx="12" cy="-20" rx="12" ry="20" fill="#fff" opacity=".6" transform="rotate(18 12 -20)"/>
    <ellipse cx="0" cy="0" rx="30" ry="20" fill="#FACC15"/>
    <path d="M-10 -19 v38 M6 -19.5 v39" stroke="#1C1917" stroke-width="9"/>
    <circle cx="27" cy="-2" r="13" fill="#1C1917"/><circle cx="32" cy="-6" r="3.5" fill="#fff"/>
    <path d="M-29 0 l-12 0" stroke="#1C1917" stroke-width="5" stroke-linecap="round"/>
  </g>`;
  const trail = (d) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="3 14" stroke-linecap="round" opacity=".75"/>`;
  // A stacked hive: `boxes` supers on a stand, with a tin roof.
  const hive = (x, base, wd, boxes, colors) => {
    let out = `<path d="M${x + 14} ${base} v34 M${x + wd - 14} ${base} v34" stroke="#57321A" stroke-width="14"/><rect x="${x - 8}" y="${base - 12}" width="${wd + 16}" height="16" rx="4" fill="#6B3F1D"/>`;
    for (let i = 0; i < boxes; i++) {
      const y = base - 12 - (i + 1) * 96;
      out += `<rect x="${x}" y="${y}" width="${wd}" height="96" fill="${colors[i % colors.length]}"/>
        <rect x="${x}" y="${y}" width="${wd}" height="96" fill="url(#boxshade)"/>
        <rect x="${x}" y="${y + 90}" width="${wd}" height="6" fill="#000" opacity=".16"/>
        <rect x="${x + wd / 2 - 34}" y="${y + 34}" width="68" height="14" rx="7" fill="#000" opacity=".22"/>`;
    }
    const top = base - 12 - boxes * 96;
    out += `<rect x="${x + wd / 2 - 46}" y="${base - 30}" width="92" height="12" rx="3" fill="#1C1917"/>
      <rect x="${x - 12}" y="${top - 26}" width="${wd + 24}" height="28" rx="6" fill="#94A3B8"/><rect x="${x - 12}" y="${top - 26}" width="${wd + 24}" height="10" rx="5" fill="#E2E8F0"/>`;
    return out;
  };
  const flower = (x, y, h, c, s = 1) => `<path d="M${x} ${y} q${n(6 * s)} ${n(-h / 2)} 0 ${-h}" stroke="#3F6212" stroke-width="${n(6 * s)}" fill="none"/>
    <path d="M${x} ${n(y - h * 0.45)} q${n(22 * s)} ${n(-16 * s)} ${n(34 * s)} ${n(2 * s)} q${n(-18 * s)} ${n(10 * s)} ${n(-34 * s)} ${n(-2 * s)}Z" fill="#4D7C0F"/>
    ${Array.from({ length: 10 }, (_, i) => `<ellipse cx="${x}" cy="${n(y - h - 20 * s)}" rx="${n(7 * s)}" ry="${n(18 * s)}" fill="${c}" transform="rotate(${i * 36} ${x} ${y - h})"/>`).join('')}
    <circle cx="${x}" cy="${y - h}" r="${n(11 * s)}" fill="#78350F"/>`;
  const lavender = (x, y, h) => `<path d="M${x} ${y} V${y - h}" stroke="#3F6212" stroke-width="5"/>${Array.from({ length: 6 }, (_, i) => `<ellipse cx="${x + (i % 2 ? 6 : -6)}" cy="${y - h + i * 13}" rx="8" ry="10" fill="${i % 2 ? '#8B5CF6' : '#A78BFA'}"/>`).join('')}`;
  let meadow = '';
  for (let i = 0; i < 40; i++) {
    const x = 10 + r() * 1060;
    // Short around the smoker, so it shows.
    meadow += lavender(n(x), n(1850 + r() * 90), n(x > 600 && x < 840 ? 30 + r() * 20 : 60 + r() * 60));
  }
  let grass = '';
  for (let i = 0; i < 90; i++) {
    const x = r() * 1080, y = 1640 + r() * 280, h = 18 + r() * 26;
    grass += `M${n(x)} ${n(y)} q${n((r() - 0.5) * 14)} ${n(-h / 2)} ${n((r() - 0.5) * 18)} ${n(-h)} `;
  }
  return svg(
    grad('sky', [[0, '#7C2D12'], [0.3, '#C2410C'], [0.62, '#F59E0B'], [0.82, '#FDE68A']])
    + radial('sun', [[0, '#FFFBEB', 1], [0.35, '#FEF3C7', 0.9], [1, '#FDE68A', 0]])
    + grad('boxshade', [[0, '#000', 0], [0.7, '#000', 0], [1, '#000', 0.22]], 'x1="0" y1="0" x2="1" y2="0"')
    + grad('hill', [[0, '#65A30D'], [1, '#365314']])
    + grad('drip', [[0, '#D97706'], [1, '#F59E0B']]),
    `<rect width="1080" height="1920" fill="url(#sky)"/>
    <circle cx="960" cy="1470" r="330" fill="url(#sun)"/>
    <circle cx="960" cy="1470" r="110" fill="#FFFBEB"/>
    <path d="M0 1560 Q240 1470 520 1540 T1080 1500 V1920 H0Z" fill="#A16207" opacity=".55"/>
    <path d="M0 1610 Q300 1530 620 1600 T1080 1580 V1920 H0Z" fill="#4D7C0F"/>
    ${comb}
    <path d="M0 0 H1080 V70 q-18 34 -36 0 q-12 -22 -30 0 v110 q-17 34 -34 0 V70 q-20 -26 -44 0 q-28 40 -60 0 q-60 -30 -120 -6 q-40 22 -70 0 v40 q-14 28 -28 0 v-40 q-50 -26 -110 -2 q-70 26 -140 0 q-30 -14 -52 4 v64 q-15 30 -30 0 v-64 q-30 -20 -60 0 q-50 30 -96 0 v96 q-18 36 -36 0 V66 q-22 -24 -54 -4 q-40 24 -80 6Z" fill="url(#drip)"/>
    <path d="M0 0 H1080 V22 H0Z" fill="#B45309"/>
    <path d="M1020 96 v70 M148 96 v54 M434 80 v28" stroke="#FEF3C7" stroke-width="7" stroke-linecap="round" opacity=".7"/>
    <path d="M0 1700 Q340 1640 700 1690 T1080 1680 V1920 H0Z" fill="url(#hill)"/>
    <path d="${grass}" stroke="#84CC16" stroke-width="3" fill="none" opacity=".6"/>
    ${hive(96, 1806, 230, 3, ['#FFFBEB', '#FEF3C7', '#FFFBEB'])}
    ${hive(388, 1836, 210, 2, ['#BAE6FD', '#FFFBEB'])}
    <g transform="translate(672 1648) scale(1.35)">
      <path d="M104 -10 q40 -30 26 -70 q44 20 30 -60" stroke="#fff" stroke-width="30" stroke-linecap="round" fill="none" opacity=".55" filter="url(#b10)"/>
      <circle cx="112" cy="-22" r="16" fill="#fff" opacity=".8"/><circle cx="134" cy="-52" r="22" fill="#fff" opacity=".7"/><circle cx="122" cy="-92" r="26" fill="#fff" opacity=".55"/><circle cx="156" cy="-128" r="30" fill="#fff" opacity=".4"/>
      <path d="M-56 46 l56 -20 v96 l-56 20Z" fill="#7C2D12"/><path d="M-56 46 l56 -20 v96" fill="none" stroke="#451A03" stroke-width="5"/>
      <rect x="0" y="30" width="86" height="120" rx="8" fill="#CBD5E1"/><rect x="0" y="30" width="26" height="120" rx="8" fill="#F1F5F9"/><rect x="0" y="80" width="86" height="8" fill="#64748B"/>
      <path d="M0 30 L28 -18 L96 12 L86 30Z" fill="#94A3B8"/><path d="M28 -18 L96 12 L104 -2 L44 -30Z" fill="#64748B"/>
    </g>
    ${flower(930, 1900, 250, '#FACC15', 1.5)}${flower(1030, 1910, 180, '#FDE047', 1.2)}${flower(858, 1910, 130, '#FBBF24', 1)}
    ${meadow}
    ${trail('M960 520 q-70 60 -10 120 q70 50 20 130')}${bee(960, 500, 1.1, -1, -14)}
    ${trail('M990 1010 q60 50 0 110 q-50 60 10 110')}${bee(994, 990, 0.9, 1, 10)}
    ${trail('M330 1640 q90 -70 170 -10 q60 40 120 -10')}${bee(318, 1650, 1, -1, 8)}
    ${bee(660, 1604, 0.8, 1, -12)}${bee(36, 760, 0.75, 1, -8)}${bee(232, 1500, 0.7, -1, 0)}`,
  );
}

// ---------- Storm Chaser: a tornado over the plains ----------

function storm() {
  const r = rng(37);
  let shelf = '';
  for (let i = 0; i < 26; i++) shelf += `<circle cx="${n(r() * 1080)}" cy="${n(150 + r() * 120)}" r="${n(70 + r() * 80)}" fill="#0C1719"/>`;
  let mammatus = '';
  for (let i = 0; i < 22; i++) mammatus += `<ellipse cx="${n(i * 52 + r() * 20)}" cy="${n(292 + r() * 30)}" rx="${n(34 + r() * 16)}" ry="${n(24 + r() * 12)}" fill="#1D3030"/>`;
  let rain = '';
  for (let i = 0; i < 150; i++) {
    const x = r() * 1180, y = r() * 1700, l = 30 + r() * 50;
    rain += `M${n(x)} ${n(y)} l${n(-l * 0.32)} ${n(l)} `;
  }
  let debris = '';
  for (let i = 0; i < 40; i++) {
    const a = r() * Math.PI * 2, d = 30 + r() * 170;
    debris += `<rect x="${n(900 + Math.cos(a) * d)}" y="${n(1560 + Math.sin(a) * d * 0.5 - r() * 110)}" width="${n(4 + r() * 12)}" height="${n(3 + r() * 6)}" fill="#1C1917" opacity="${n(0.5 + r() * 0.5)}" transform="rotate(${n(r() * 180)} 900 1560)"/>`;
  }
  let bands = '';
  for (let i = 0; i < 16; i++) {
    const y = 420 + i * 72, half = 300 - i * 15.5 + r() * 10, cx = 930 - i * 2 + Math.sin(i * 0.9) * 26;
    bands += `<path d="M${n(cx - half)} ${y} q${n(half)} ${n(34 + r() * 16)} ${n(half * 2)} 0" stroke="#A3B8A0" stroke-width="${n(4 + r() * 5)}" fill="none" opacity="${n(0.14 + r() * 0.18)}"/>`;
  }
  const pole = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 V-260 M-46 -232 H46 M-36 -200 H36" stroke="#141A17" stroke-width="12" stroke-linecap="round"/></g>`;
  const wheel = (x) => `<circle cx="${x}" cy="1806" r="44" fill="#0B0F0E"/><circle cx="${x}" cy="1806" r="20" fill="#9CA3AF"/><circle cx="${x}" cy="1806" r="7" fill="#374151"/>`;
  return svg(
    grad('sky', [[0, '#081012'], [0.28, '#17302E'], [0.6, '#36564A'], [0.78, '#8A9A54'], [0.82, '#D9CF6A']])
    + grad('funnel', [[0, '#0A1414'], [0.4, '#6F8A7E'], [0.62, '#44605A'], [1, '#0A1414']], 'x1="0" y1="0" x2="1" y2="0"')
    + grad('field', [[0, '#6B6A2A'], [1, '#1B2412']])
    + grad('road', [[0, '#3A4042'], [1, '#17191B']])
    + radial('hz', [[0, '#FEF9C3', 0.9], [1, '#FEF9C3', 0]]),
    `<rect width="1080" height="1920" fill="url(#sky)"/>
    <ellipse cx="420" cy="1570" rx="620" ry="120" fill="url(#hz)"/>
    <path d="M630 380 Q760 700 846 1100 Q884 1330 880 1566 L924 1566 Q950 1300 1010 1060 Q1090 720 1240 380Z" fill="url(#funnel)"/>
    ${bands}
    <ellipse cx="900" cy="1556" rx="210" ry="64" fill="#2A2418" opacity=".85" filter="url(#b24)"/>
    ${debris}
    ${shelf}${mammatus}
    <rect width="1080" height="170" fill="#0C1719"/>
    <g fill="none" stroke-linejoin="round" stroke-linecap="round">
      <path d="M990 250 L940 520 L1000 560 L930 860 L986 900 L948 1180 M940 520 L880 640 M930 860 L1010 1000" stroke="#FEF08A" stroke-width="26" opacity=".5" filter="url(#b10)"/>
      <path d="M990 250 L940 520 L1000 560 L930 860 L986 900 L948 1180 M940 520 L880 640 M930 860 L1010 1000" stroke="#FEFCE8" stroke-width="7"/>
    </g>
    <ellipse cx="990" cy="260" rx="200" ry="90" fill="#FEF9C3" opacity=".22" filter="url(#b60)"/>
    <path d="M0 1570 H1080 V1920 H0Z" fill="url(#field)"/>
    <path d="M0 1570 H1080" stroke="#2B3318" stroke-width="6"/>
    <path d="M610 1570 L660 1570 L560 1920 L-140 1920Z" fill="url(#road)"/>
    <g stroke="#FACC15" stroke-linecap="round"><path d="M630 1584 L620 1606" stroke-width="5"/><path d="M604 1636 L584 1676" stroke-width="7"/><path d="M556 1722 L522 1786" stroke-width="10"/><path d="M486 1846 L448 1920" stroke-width="13"/></g>
    ${pole(690, 1596, 0.3)}${pole(740, 1628, 0.5)}
    <path d="M690 1526 Q716 1532 740 1512" stroke="#141A17" stroke-width="3" fill="none"/>
    <ellipse cx="300" cy="1852" rx="270" ry="16" fill="#000" opacity=".45"/>
    <path d="M470 1740 L720 1700 V1800 L470 1790Z" fill="#FEF9C3" opacity=".2"/>
    <path d="M70 1700 H250 L296 1632 H420 L478 1716 H520 q22 0 22 22 V1806 H70Z" fill="#F1F5F9"/>
    <path d="M70 1700 H250 V1806 H70Z" fill="#E2E8F0"/>
    <path d="M70 1752 H542 V1776 H70Z" fill="#FACC15"/><path d="M70 1776 H542 V1806 H70Z" fill="#1F2937"/>
    <path d="M306 1648 H410 L454 1712 H264Z" fill="#0F2A2E"/><path d="M352 1648 V1712" stroke="#F1F5F9" stroke-width="8"/>
    <path d="M318 1656 l24 0 l-30 48 l-24 0Z" fill="#7DD3FC" opacity=".3"/>
    <rect x="516" y="1730" width="26" height="20" rx="6" fill="#FEF9C3"/><rect x="70" y="1716" width="14" height="26" fill="#EF4444"/>
    <path d="M300 1632 V1596 H416 V1632" fill="none" stroke="#111827" stroke-width="7"/>
    <ellipse cx="386" cy="1590" rx="34" ry="22" fill="#F8FAFC"/><path d="M352 1594 H420" stroke="#94A3B8" stroke-width="4"/>
    <path d="M320 1596 V1500" stroke="#111827" stroke-width="6"/><path d="M296 1500 H344 M320 1500 l0 -22" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
    <circle cx="296" cy="1500" r="9" fill="#EF4444"/><circle cx="344" cy="1500" r="9" fill="#EF4444"/><circle cx="320" cy="1476" r="9" fill="#EF4444"/>
    <path d="M150 1700 V1560" stroke="#111827" stroke-width="4"/>
    ${wheel(180)}${wheel(440)}
    <path d="${rain}" stroke="#D6E6DF" stroke-width="2.5" opacity=".22" fill="none"/>`,
  );
}

// ---------- Tattoo Artist: the studio after dark ----------

function tattoo() {
  // A neon tube: a wide blurred glow under a bright core.
  const neon = (d, c) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" opacity=".55" filter="url(#b10)"/>
    <path d="${d}" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>`;
  // Flash sheets: framed drawings on the wall.
  const frame = (x, y, w, h, art, tilt = 0) => `<g transform="rotate(${tilt} ${x + w / 2} ${y + h / 2})">
    <rect x="${x - 6}" y="${y + 8}" width="${w + 12}" height="${h + 6}" fill="#000" opacity=".45" filter="url(#b4)"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#111114"/>
    <rect x="${x + 10}" y="${y + 10}" width="${w - 20}" height="${h - 20}" fill="#F5E9D0"/>
    <g transform="translate(${x + w / 2} ${y + h / 2})" fill="none" stroke="#1C1917" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${art}</g>
  </g>`;
  const anchor = `<circle cx="0" cy="-58" r="13"/><path d="M0 -45 V62 M-28 -18 H28"/><path d="M-50 22 q6 40 50 42 q44 -2 50 -42" /><path d="M-62 30 l12 -18 l14 16 M62 30 l-12 -18 l-14 16" /><path d="M-50 22 q6 40 50 42" stroke="#E11D48"/>`;
  const rose = `<path d="M0 -6 q-22 -22 -8 -44 q22 -14 36 6 q14 26 -8 44 q-28 14 -44 -12 q-10 -30 16 -46" stroke="#E11D48" stroke-width="6"/><path d="M0 -6 q10 -10 6 -22" stroke="#E11D48"/><path d="M0 12 V72"/><path d="M0 44 q-34 -6 -40 -34 q32 0 40 34Z" fill="#4D7C0F" stroke="#1C1917"/><path d="M0 56 q30 -4 38 -30 q-30 0 -38 30Z" fill="#4D7C0F" stroke="#1C1917"/>`;
  const dagger = `<path d="M0 -76 L14 -30 V26 H-14 V-30Z" fill="#CBD5E1"/><path d="M0 -70 V26"/><path d="M-34 26 H34" stroke-width="9"/><path d="M-8 30 H8 V62 H-8Z" fill="#E11D48"/><circle cx="0" cy="72" r="9" fill="#FACC15"/>`;
  const swallow = `<path d="M-60 -26 q40 -12 62 16 q24 -34 60 -30 q-26 10 -34 40 q-4 26 -34 34 l-30 30 l6 -34 q-22 -14 -30 -56Z" fill="#1D4ED8"/><path d="M2 -10 q-8 26 -24 34" stroke="#F5E9D0"/><circle cx="40" cy="-26" r="3" fill="#1C1917"/><path d="M-6 22 q14 4 30 -8" stroke="#E11D48"/>`;
  const heart = `<path d="M0 46 C-70 0 -62 -62 -24 -62 C-8 -62 0 -48 0 -40 C0 -48 8 -62 24 -62 C62 -62 70 0 0 46Z" fill="#E11D48"/><path d="M-66 -4 q66 -30 132 0 l-6 30 q-60 -26 -120 0Z" fill="#F5E9D0"/><path d="M-40 -34 q8 -14 20 -12" stroke="#F5E9D0"/>`;
  // Checkerboard floor, drawn to a vanishing point.
  const VX = 480, VY = 1250, y0 = 1612;
  const rows = [1612, 1650, 1700, 1766, 1850, 1960];
  const xAt = (xb, y) => VX + (xb - VX) * ((y - VY) / (1960 - VY));
  let floor = '';
  for (let ri = 0; ri < rows.length - 1; ri++) {
    for (let c = -8; c < 12; c++) {
      if ((c + ri) % 2) continue;
      const xa = c * 260, xb = (c + 1) * 260, ya = rows[ri], yb = rows[ri + 1];
      floor += `<path d="M${n(xAt(xa, ya))} ${ya} L${n(xAt(xb, ya))} ${ya} L${n(xAt(xb, yb))} ${yb} L${n(xAt(xa, yb))} ${yb}Z" fill="#F4F4F5"/>`;
    }
  }
  const bottle = (x, c, h = 54) => `<rect x="${x}" y="${1640 - h}" width="24" height="${h}" rx="5" fill="${c}"/><rect x="${x + 6}" y="${1640 - h - 16}" width="12" height="18" fill="#18181B"/><rect x="${x + 3}" y="${1640 - h + 12}" width="18" height="16" fill="#fff" opacity=".8"/>`;
  return svg(
    grad('wall', [[0, '#101014'], [0.6, '#1E1B26'], [1, '#231C2B']])
    + grad('pad', [[0, '#8B8B95'], [0.6, '#4B4B55'], [1, '#2A2A30']])
    + grad('chrome', [[0, '#F8FAFC'], [0.5, '#94A3B8'], [1, '#E2E8F0']], 'x1="0" y1="0" x2="1" y2="0"')
    + radial('ring', [[0.62, '#fff', 0], [0.7, '#FFF7ED', 1], [0.86, '#FFF7ED', 1], [1, '#fff', 0]]),
    `<rect width="1080" height="1920" fill="url(#wall)"/>
    <path d="${Array.from({ length: 28 }, (_, i) => `M0 ${i * 60} H1080`).join(' ')}" stroke="#fff" stroke-width="2" opacity=".035"/>
    <path d="${Array.from({ length: 28 }, (_, i) => Array.from({ length: 9 }, (_, j) => `M${j * 140 + (i % 2) * 70} ${i * 60} v60`).join(' ')).join(' ')}" stroke="#fff" stroke-width="2" opacity=".035"/>
    <ellipse cx="930" cy="110" rx="330" ry="220" fill="#FB7185" opacity=".3" filter="url(#b60)"/>
    <ellipse cx="170" cy="90" rx="320" ry="200" fill="#22D3EE" opacity=".22" filter="url(#b60)"/>
    <ellipse cx="540" cy="80" rx="260" ry="150" fill="#FACC15" opacity=".12" filter="url(#b60)"/>
    ${neon('M960 152 C880 100 890 30 936 30 C952 30 960 46 960 54 C960 46 968 30 984 30 C1030 30 1040 100 960 152Z', '#FB7185')}
    ${neon('M850 92 L900 92 M1020 92 L1068 92 M1054 78 L1068 92 L1054 106', '#FB7185')}
    ${neon('M80 34 L230 34 Q262 34 262 66 L262 108 Q262 140 230 140 L80 140 Q48 140 48 108 L48 66 Q48 34 80 34Z', '#22D3EE')}
    ${neon('M156 60 L128 92 L156 92 L132 122', '#FDE047')}
    ${neon('M560 26 L578 70 L626 72 L588 102 L602 148 L560 122 L518 148 L532 102 L494 72 L542 70Z', '#FDE047')}
    ${neon('M330 60 q30 -40 60 0 q30 40 60 0 M650 110 q30 -40 60 0 q30 40 60 0', '#A78BFA')}
    ${frame(918, 220, 150, 200, anchor, 2)}
    ${frame(912, 456, 156, 210, rose, -2)}
    ${frame(920, 702, 148, 200, dagger, 1.5)}
    ${frame(914, 938, 154, 196, swallow, -1.5)}
    ${frame(918, 1170, 150, 196, heart, 2)}
    ${frame(-64, 560, 124, 170, '<path d="M14 -52 L-16 6 H10 L-12 54" stroke="#E11D48"/>', -2)}
    ${frame(-70, 780, 130, 180, '<path d="M10 -44 a44 44 0 1 0 22 70 a34 34 0 1 1 -22 -70Z" fill="#FACC15"/>', 2)}
    <rect x="0" y="1560" width="1080" height="52" fill="#0B0B0E"/><rect x="0" y="1560" width="1080" height="6" fill="#FB7185" opacity=".5"/>
    <rect x="0" y="${y0}" width="1080" height="308" fill="#111114"/>
    ${floor}
    <rect x="0" y="${y0}" width="1080" height="308" fill="#FB7185" opacity=".08"/>
    <ellipse cx="400" cy="1846" rx="300" ry="22" fill="#000" opacity=".5"/>
    <path d="M330 1838 H470 l14 16 H316Z" fill="url(#chrome)"/><rect x="386" y="1736" width="28" height="104" fill="url(#chrome)"/>
    <path d="M110 1560 q-22 -6 -16 -26 L150 1400 q10 -20 32 -12 l44 16 q20 8 12 28 L186 1560 q-8 20 -30 12Z" fill="url(#pad)" stroke="#FB7185" stroke-opacity=".6" stroke-width="4" transform="rotate(4 160 1480)"/>
    <path d="M140 1548 L196 1424" stroke="#52525B" stroke-width="4" stroke-dasharray="3 12" stroke-linecap="round" transform="rotate(4 160 1480)"/>
    <path d="M150 1620 q-10 -40 30 -52 l52 -150 q10 -24 36 -16 l34 12 q22 10 14 34 l-40 126 H520 q30 0 30 30 v38 q0 24 -26 24 H190 q-34 0 -40 -46Z" fill="url(#pad)" stroke="#FB7185" stroke-opacity=".6" stroke-width="4"/>
    <path d="M300 1594 H520 M252 1584 l44 -136" stroke="#52525B" stroke-width="4" stroke-dasharray="3 12" stroke-linecap="round"/>
    <path d="M540 1636 l150 70 q22 12 12 34 l-12 26 q-10 20 -32 10 L520 1716Z" fill="url(#pad)" stroke="#FB7185" stroke-opacity=".6" stroke-width="4"/>
    <rect x="300" y="1560" width="170" height="26" rx="13" fill="#27272A"/><rect x="372" y="1586" width="16" height="40" fill="#52525B"/>
    <rect x="170" y="1716" width="390" height="24" rx="10" fill="#52525B"/>
    <ellipse cx="800" cy="1872" rx="110" ry="14" fill="#000" opacity=".5"/>
    <rect x="792" y="1660" width="14" height="190" fill="url(#chrome)"/><path d="M730 1850 H868 l10 16 H720Z" fill="url(#chrome)"/>
    <circle cx="734" cy="1876" r="10" fill="#27272A"/><circle cx="866" cy="1876" r="10" fill="#27272A"/>
    <rect x="700" y="1640" width="200" height="22" rx="8" fill="url(#chrome)"/><rect x="712" y="1750" width="176" height="14" rx="6" fill="url(#chrome)"/>
    ${bottle(712, '#FB7185')}${bottle(742, '#22D3EE', 62)}${bottle(772, '#FACC15')}${bottle(802, '#18181B', 66)}
    <g transform="translate(852 1604) rotate(-28)"><rect x="-12" y="-34" width="24" height="44" rx="6" fill="#27272A"/><rect x="-18" y="-26" width="12" height="26" rx="5" fill="#FB7185"/><rect x="6" y="-26" width="12" height="26" rx="5" fill="#FB7185"/><rect x="-5" y="10" width="10" height="40" fill="#CBD5E1"/><path d="M0 50 V68" stroke="#E2E8F0" stroke-width="3"/></g>
    <path d="M846 1574 q-30 -60 30 -80 q70 -20 40 -90" stroke="#18181B" stroke-width="5" fill="none"/>
    <path d="M990 1900 V1500" stroke="#3F3F46" stroke-width="12"/><path d="M940 1900 H1040" stroke="#3F3F46" stroke-width="14" stroke-linecap="round"/>
    <circle cx="990" cy="1470" r="120" fill="#FFF7ED" opacity=".3" filter="url(#b24)"/>
    <circle cx="990" cy="1470" r="84" fill="none" stroke="#FFF7ED" stroke-width="20"/><circle cx="990" cy="1470" r="84" fill="none" stroke="#fff" stroke-width="8"/>`,
  );
}

// ---------- Mascot Performer: the stadium on game night ----------

function stadium() {
  const r = rng(51);
  const tower = (x, flip) => `<path d="M${x - 16} 1560 L${x - 8} 330 H${x + 8} L${x + 16} 1560Z" fill="#0B1030"/>
    <path d="${Array.from({ length: 12 }, (_, i) => `M${x - 14} ${420 + i * 96} L${x + 14} ${468 + i * 96} L${x - 14} ${516 + i * 96}`).join(' ')}" stroke="#2A3270" stroke-width="4" fill="none"/>
    <ellipse cx="${x}" cy="250" rx="260" ry="200" fill="#FEF9C3" opacity=".3" filter="url(#b60)"/>
    <path d="M${x - 70} 250 L${x + 70} 250 L${x + flip * 760} 1700 L${x + flip * 200} 1700Z" fill="url(#beam)" opacity=".55"/>
    <rect x="${x - 84}" y="180" width="168" height="150" rx="10" fill="#0B1030"/>
    ${[0, 1, 2].map((row) => [0, 1, 2].map((c) => `<circle cx="${x - 50 + c * 50}" cy="${210 + row * 45}" r="18" fill="#FFFBEB"/><circle cx="${x - 50 + c * 50}" cy="${210 + row * 45}" r="26" fill="#FEF9C3" opacity=".5" filter="url(#b4)"/>`).join('')).join('')}`;
  // Bunting across the top.
  let flags = '';
  const cols = ['#EF4444', '#FACC15', '#F8FAFC', '#38BDF8', '#F97316'];
  for (let i = 0; i < 16; i++) {
    const x = 10 + i * 68, y = 36 + Math.sin((i + 0.5) / 16 * Math.PI) * 44;
    flags += `<path d="M${x} ${n(y)} h56 l-28 62Z" fill="${cols[i % cols.length]}"/>`;
  }
  // The crowd: tiers of colored heads.
  let crowd = '';
  for (let row = 0; row < 15; row++) {
    const y = 700 + row * 58;
    crowd += `<rect x="0" y="${y + 20}" width="1080" height="8" fill="#0B1030" opacity=".5"/>`;
    for (let x = 12 + (row % 2) * 15; x < 1080; x += 30) {
      const c = ['#EF4444', '#FACC15', '#F8FAFC', '#EF4444', '#FB923C', '#1E1B4B', '#FDE68A'][Math.floor(r() * 7)];
      crowd += `<circle cx="${n(x + r() * 6)}" cy="${n(y + r() * 8)}" r="11" fill="${c}" opacity="${n(0.2 + r() * 0.3)}"/>`;
    }
  }
  let confetti = '';
  for (let i = 0; i < 130; i++) {
    const x = r() * 1080, y = r() * 1920;
    const mid = x > 60 && x < 910 && y > 170 && y < 1500;
    const c = ['#EF4444', '#FACC15', '#F8FAFC', '#38BDF8', '#F97316', '#A78BFA'][Math.floor(r() * 6)];
    confetti += `<rect x="${n(x)}" y="${n(y)}" width="${n(10 + r() * 14)}" height="${n(6 + r() * 6)}" rx="2" fill="${c}" opacity="${mid ? 0.5 : 0.95}" transform="rotate(${n(r() * 180)} ${n(x)} ${n(y)})"/>`;
  }
  let stripes = '';
  for (let i = 0; i < 9; i++) {
    const xa = -400 + i * 220, xb = xa + 110;
    stripes += `<path d="M${n(540 + (xa - 540) * 0.62)} 1640 L${n(540 + (xb - 540) * 0.62)} 1640 L${xb} 1920 L${xa} 1920Z" fill="#fff" opacity=".07"/>`;
  }
  const pom = (x, y, rad, c1, c2) => Array.from({ length: 26 }, (_, i) => {
    const a = (i / 26) * Math.PI * 2 + r(), l = rad * (0.7 + r() * 0.4);
    return `<path d="M${x} ${y} L${n(x + Math.cos(a) * l)} ${n(y + Math.sin(a) * l)}" stroke="${i % 2 ? c1 : c2}" stroke-width="12" stroke-linecap="round"/>`;
  }).join('');
  return svg(
    grad('sky', [[0, '#080B2A'], [0.45, '#1B2166'], [0.8, '#3B2A86']])
    + grad('beam', [[0, '#FEF9C3', 0.4], [1, '#FEF9C3', 0]])
    + grad('turf', [[0, '#22A045'], [1, '#0F5F2A']])
    + radial('fur', [[0, '#FDBA74'], [1, '#EA580C']], 'cx="0.4" cy="0.35" r="0.8"'),
    `<rect width="1080" height="1920" fill="url(#sky)"/>
    ${dots(52, 40, [0, 0, 1080, 600], 1, 2.5, '#fff', 0.3, 0.8)}
    ${crowd}
    ${tower(36, 1)}${tower(1000, -1)}
    <path d="M10 36 Q540 130 1090 36" stroke="#E2E8F0" stroke-width="4" fill="none" opacity=".7"/>
    ${flags}
    <rect x="0" y="1566" width="1080" height="74" fill="#111742"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${i * 180 + 8}" y="1576" width="164" height="54" rx="6" fill="${['#EF4444', '#FACC15', '#F8FAFC', '#38BDF8', '#F97316', '#EF4444'][i]}" opacity=".9"/><path d="M${i * 180 + 30} 1603 h120" stroke="#111742" stroke-width="10" stroke-linecap="round" opacity=".35"/>`).join('')}
    <rect x="0" y="1640" width="1080" height="280" fill="url(#turf)"/>
    ${stripes}
    <path d="M0 1668 H1080" stroke="#fff" stroke-width="10" opacity=".9"/>
    <path d="${Array.from({ length: 12 }, (_, i) => `M${i * 100 - 10} 1700 l-6 26`).join(' ')}" stroke="#fff" stroke-width="6" opacity=".7"/>
    <ellipse cx="880" cy="1880" rx="190" ry="20" fill="#000" opacity=".35"/>
    <circle cx="772" cy="1640" r="46" fill="#EA580C"/><circle cx="772" cy="1640" r="24" fill="#FED7AA"/>
    <circle cx="990" cy="1640" r="46" fill="#EA580C"/><circle cx="990" cy="1640" r="24" fill="#FED7AA"/>
    <path d="M740 1770 q0 -150 140 -150 q142 0 142 150 q0 112 -142 112 q-140 0 -140 -112Z" fill="url(#fur)"/>
    <path d="M748 1730 l-22 -8 l20 28 M1014 1730 l22 -8 l-20 28 M760 1836 l-18 14 l30 4 M1004 1836 l18 14 l-30 4" fill="#EA580C"/>
    <ellipse cx="881" cy="1810" rx="92" ry="62" fill="#FFEDD5"/>
    <ellipse cx="832" cy="1716" rx="30" ry="38" fill="#fff"/><ellipse cx="930" cy="1716" rx="30" ry="38" fill="#fff"/>
    <ellipse cx="838" cy="1722" rx="14" ry="20" fill="#111827"/><ellipse cx="924" cy="1722" rx="14" ry="20" fill="#111827"/>
    <circle cx="843" cy="1714" r="5" fill="#fff"/><circle cx="929" cy="1714" r="5" fill="#fff"/>
    <path d="M800 1668 q30 -22 62 -4 M900 1664 q32 -18 62 4" stroke="#7C2D12" stroke-width="9" stroke-linecap="round" fill="none"/>
    <ellipse cx="881" cy="1772" rx="24" ry="16" fill="#111827"/>
    <path d="M812 1806 q69 66 138 0 q-69 22 -138 0Z" fill="#111827"/>
    <path d="M826 1812 q55 36 110 0 M848 1808 v32 M870 1810 v38 M892 1810 v38 M914 1808 v32" stroke="#4B5563" stroke-width="3" fill="none"/>
    <ellipse cx="290" cy="1876" rx="240" ry="16" fill="#000" opacity=".3"/>
    <path d="M150 1742 L330 1690 V1860 L150 1810Z" fill="#EF4444"/><path d="M330 1690 V1860 l26 -8 V1698Z" fill="#B91C1C"/>
    <path d="M196 1730 L226 1721 V1832 L196 1824Z" fill="#F8FAFC"/>
    <rect x="120" y="1750" width="32" height="54" rx="8" fill="#F8FAFC"/><path d="M170 1808 q-8 44 18 50 q22 2 16 -44" fill="none" stroke="#1F2937" stroke-width="10"/>
    ${pom(470, 1820, 62, '#FACC15', '#F8FAFC')}${pom(560, 1858, 50, '#EF4444', '#FACC15')}
    ${confetti}`,
  );
}

// ---------- Lighthouse Keeper: the light over a night sea ----------

function lighthouse() {
  const r = rng(67);
  let waves = '';
  for (let i = 0; i < 9; i++) {
    const y = 1590 + i * 40, amp = 6 + i * 2.2, len = 90 + i * 22, off = r() * 200;
    let d = `M${n(-off)} ${y}`;
    for (let x = -off; x < 1200; x += len) d += ` q${n(len / 4)} ${n(-amp)} ${n(len / 2)} 0 t${n(len / 2)} 0`;
    waves += `<path d="${d} V1920 H-300Z" fill="${['#12506A', '#0F4359', '#0C384C'][i % 3]}" opacity="${n(0.55 + i * 0.05)}"/><path d="${d}" stroke="#7DD3FC" stroke-width="${n(2 + i * 0.3)}" fill="none" opacity=".35"/>`;
  }
  let glints = '';
  for (let i = 0; i < 26; i++) {
    const y = 1586 + r() * 320, w = 20 + r() * 70 * ((y - 1560) / 300 + 0.4);
    glints += `<rect x="${n(560 + (r() - 0.5) * (120 + (y - 1560) * 1.1) - w / 2)}" y="${n(y)}" width="${n(w)}" height="${n(3 + r() * 3)}" rx="2" fill="#FDE68A" opacity="${n(0.25 + r() * 0.5)}"/>`;
  }
  const gull = (x, y, s, o = 0.9) => `<path d="M${x - 26 * s} ${y} q${13 * s} ${-16 * s} ${26 * s} 0 q${13 * s} ${-16 * s} ${26 * s} 0" stroke="#F1F5F9" stroke-width="${n(5 * s)}" stroke-linecap="round" fill="none" opacity="${o}"/>`;
  const cloud = (x, y, s, o) => `<g opacity="${o}" fill="#1E4A63"><ellipse cx="${x}" cy="${y}" rx="${150 * s}" ry="${26 * s}"/><ellipse cx="${x - 60 * s}" cy="${y - 16 * s}" rx="${70 * s}" ry="${26 * s}"/><ellipse cx="${x + 50 * s}" cy="${y - 22 * s}" rx="${86 * s}" ry="${32 * s}"/></g>`;
  // The tower stands in the right strip, lamp above the tiles' top edge.
  const TOP = 470, BASE = 1650;
  const edge = (y) => 62 - 22 * ((BASE - y) / (BASE - TOP)); // half width at y
  const band = (ya, yb) => `<path d="M${n(985 - edge(ya))} ${ya} L${n(985 + edge(ya))} ${ya} L${n(985 + edge(yb))} ${yb} L${n(985 - edge(yb))} ${yb}Z" fill="#DC2626"/>`;
  return svg(
    grad('sky', [[0, '#040B18'], [0.4, '#0A2338'], [0.8, '#12506A']])
    + grad('beamL', [[0, '#FDE68A', 0], [0.75, '#FDE68A', 0.34], [1, '#FEF3C7', 0.85]], 'x1="0" y1="0" x2="1" y2="0"')
    + grad('beamR', [[0, '#FEF3C7', 0.85], [1, '#FDE68A', 0.2]], 'x1="0" y1="0" x2="1" y2="0"')
    + grad('shade', [[0, '#000', 0], [0.55, '#000', 0], [1, '#000', 0.38]], 'x1="0" y1="0" x2="1" y2="0"')
    + grad('rock', [[0, '#1F2937'], [1, '#070B12']]),
    `<rect width="1080" height="1920" fill="url(#sky)"/>
    ${dots(68, 90, [0, 0, 1080, 1300], 1, 3, '#fff', 0.25, 0.95)}
    ${sparkle(310, 96, 18, 'fill="#fff" opacity=".9"')}${sparkle(640, 60, 12, 'fill="#fff" opacity=".8"')}${sparkle(36, 420, 12, 'fill="#fff" opacity=".7"')}
    <circle cx="130" cy="92" r="120" fill="#E0F2FE" opacity=".16" filter="url(#b24)"/>
    <path d="M130 30 a62 62 0 1 0 54 92 a50 50 0 1 1 -54 -92Z" fill="#F8FAFC"/>
    ${cloud(520, 130, 1, 0.8)}${cloud(860, 70, 0.7, 0.7)}${cloud(120, 1380, 0.9, 0.5)}
    <path d="M985 410 L-80 150 L-80 640Z" fill="url(#beamL)"/>
    <path d="M985 410 L1100 380 L1100 450Z" fill="url(#beamR)"/>
    <circle cx="985" cy="410" r="130" fill="#FDE68A" opacity=".5" filter="url(#b24)"/>
    <rect x="0" y="1560" width="1080" height="360" fill="#0C384C"/>
    <ellipse cx="560" cy="1566" rx="420" ry="40" fill="#FDE68A" opacity=".16" filter="url(#b24)"/>
    <g transform="translate(190 1552)"><path d="M-70 0 H74 l-16 26 H-56Z" fill="#06121C"/><rect x="-30" y="-26" width="44" height="26" fill="#06121C"/><rect x="14" y="-14" width="40" height="14" fill="#06121C"/><rect x="-18" y="-50" width="12" height="26" fill="#06121C"/>
      <circle cx="-16" cy="-12" r="3.5" fill="#FDE68A"/><circle cx="0" cy="-12" r="3.5" fill="#FDE68A"/><circle cx="34" cy="-6" r="3" fill="#FDE68A"/></g>
    ${waves}
    ${glints}
    <path d="M600 1920 L650 1760 L720 1730 L770 1672 L850 1660 L900 1628 L1080 1616 V1920Z" fill="url(#rock)"/>
    <path d="M650 1760 L720 1730 L770 1672 L850 1660 L900 1628 L1080 1616" stroke="#475569" stroke-width="5" fill="none" opacity=".7"/>
    <path d="M700 1920 L740 1800 L800 1790 L850 1740 L930 1750 L990 1700 L1080 1720 V1920Z" fill="#060A10" opacity=".7"/>
    <path d="M590 1900 q20 -40 50 -20 q10 -50 50 -30 M620 1840 q10 -34 36 -22" stroke="#E0F2FE" stroke-width="7" stroke-linecap="round" fill="none" opacity=".8"/>
    <path d="M790 1640 h90 v-52 l-45 -34 l-45 34Z" fill="#E2E8F0"/><path d="M780 1592 l55 -42 l55 42" stroke="#7F1D1D" stroke-width="12" stroke-linejoin="round" fill="none"/>
    <rect x="822" y="1600" width="26" height="26" fill="#FDE68A"/><circle cx="835" cy="1612" r="30" fill="#FDE68A" opacity=".35" filter="url(#b10)"/>
    <path d="M${n(985 - edge(BASE))} ${BASE} L${n(985 - edge(TOP))} ${TOP} H${n(985 + edge(TOP))} L${n(985 + edge(BASE))} ${BASE}Z" fill="#F8FAFC"/>
    ${band(620, 800)}${band(980, 1160)}${band(1340, 1520)}
    <path d="M${n(985 - edge(BASE))} ${BASE} L${n(985 - edge(TOP))} ${TOP} H${n(985 + edge(TOP))} L${n(985 + edge(BASE))} ${BASE}Z" fill="url(#shade)"/>
    <rect x="972" y="700" width="22" height="40" rx="11" fill="#0F172A"/><rect x="972" y="1060" width="22" height="40" rx="11" fill="#0F172A"/><rect x="972" y="1420" width="22" height="40" rx="11" fill="#FDE68A"/>
    <path d="M966 1650 v-64 q19 -22 38 0 v64Z" fill="#7F1D1D"/>
    <rect x="928" y="452" width="114" height="20" rx="4" fill="#0F172A"/>
    <path d="M934 452 V420 M960 452 V420 M1010 452 V420 M1036 452 V420 M930 420 H1040" stroke="#0F172A" stroke-width="5"/>
    <rect x="950" y="352" width="70" height="100" fill="#FEF3C7"/><rect x="950" y="352" width="70" height="100" fill="#FDE68A" opacity=".6"/>
    <circle cx="985" cy="404" r="20" fill="#fff"/>
    <path d="M950 352 V452 M973 352 V452 M997 352 V452 M1020 352 V452" stroke="#0F172A" stroke-width="5"/>
    <path d="M940 352 H1030 L1010 312 Q985 290 960 312Z" fill="#B91C1C"/><path d="M985 296 V270" stroke="#0F172A" stroke-width="6"/><circle cx="985" cy="266" r="8" fill="#0F172A"/>
    ${gull(940, 190, 1)}${gull(1010, 240, 0.7, 0.7)}${gull(420, 1500, 0.8, 0.6)}${gull(40, 250, 0.7, 0.6)}${gull(700, 1540, 0.6, 0.6)}
    <g transform="translate(330 1760) rotate(-8)"><path d="M-26 0 h52 l-10 44 h-32Z" fill="#DC2626"/><rect x="-22" y="16" width="44" height="10" fill="#F8FAFC"/><path d="M-12 0 L0 -60 L12 0" stroke="#111827" stroke-width="6" fill="none"/><circle cx="0" cy="-66" r="9" fill="#F87171"/><circle cx="0" cy="-66" r="30" fill="#F87171" opacity=".4" filter="url(#b10)"/></g>`,
  );
}

// ---------- Sommelier: the cellar ----------

function cellar() {
  const r = rng(83);
  // Stone blocks in the wall.
  let stones = '';
  for (let row = 0; row < 30; row++) {
    for (let col = -1; col < 8; col++) {
      const x = col * 160 + (row % 2) * 80, y = row * 64;
      stones += `<rect x="${x + 3}" y="${y + 3}" width="154" height="58" rx="8" fill="${['#3B1620', '#42191F', '#34131C', '#4A1E22'][Math.floor(r() * 4)]}" opacity="${n(0.5 + r() * 0.4)}"/>`;
    }
  }
  // A brick arch across the top.
  const arch = (cx, cy, rx, ry, wd) => {
    let out = `<path d="M${cx - rx} ${cy} A${rx} ${ry} 0 0 1 ${cx + rx} ${cy}" fill="none" stroke="#6B2A1E" stroke-width="${wd}"/>`;
    for (let i = 0; i <= 22; i++) {
      const a = Math.PI + (i / 22) * Math.PI;
      out += `<path d="M${n(cx + Math.cos(a) * (rx - wd / 2))} ${n(cy + Math.sin(a) * (ry - wd / 2))} L${n(cx + Math.cos(a) * (rx + wd / 2))} ${n(cy + Math.sin(a) * (ry + wd / 2))}" stroke="#2A0D12" stroke-width="5"/>`;
    }
    return out;
  };
  const lantern = (x) => `<path d="M${x} 0 V46" stroke="#0E0507" stroke-width="6"/>
    <circle cx="${x}" cy="100" r="170" fill="#FBBF24" opacity=".3" filter="url(#b60)"/>
    <path d="M${x - 30} 60 h60 l10 76 h-80Z" fill="#FDE68A"/><path d="M${x - 30} 60 h60 l10 76 h-80Z" fill="none" stroke="#0E0507" stroke-width="7" stroke-linejoin="round"/>
    <path d="M${x} 60 V136 M${x - 36} 98 H${x + 36}" stroke="#0E0507" stroke-width="5"/>
    <path d="M${x - 36} 60 L${x} 40 L${x + 36} 60Z" fill="#0E0507"/><rect x="${x - 44}" y="134" width="88" height="10" rx="4" fill="#0E0507"/>
    <path d="M${x} 118 q-12 -16 0 -34 q12 18 0 34Z" fill="#F97316"/>`;
  // The rack in the right strip: a wooden lattice with a bottle end in every diamond.
  let rack = '';
  for (let row = 0; row < 14; row++) {
    for (let col = 0; col < 2; col++) {
      const cx = 950 + col * 92 + (row % 2) * 46 - 22, cy = 240 + row * 86;
      rack += `<circle cx="${cx}" cy="${cy}" r="30" fill="#0B1F14"/><circle cx="${cx}" cy="${cy}" r="30" fill="none" stroke="#14532D" stroke-width="5"/><circle cx="${cx}" cy="${cy}" r="13" fill="${r() > 0.5 ? '#7F1D1D' : '#B4873A'}"/><circle cx="${cx - 9}" cy="${cy - 11}" r="5" fill="#fff" opacity=".35"/>`;
    }
  }
  let lattice = '';
  for (let i = -2; i < 18; i++) lattice += `M904 ${154 + i * 86} l184 172 M1088 ${154 + i * 86} l-184 172 `;
  // A barrel seen end on.
  const barrel = (cx, cy, R) => `<ellipse cx="${cx + 10}" cy="${cy + R + 6}" rx="${R}" ry="14" fill="#000" opacity=".4"/>
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="#3F2212"/>
    <circle cx="${cx}" cy="${cy}" r="${R - 8}" fill="#57534E"/><circle cx="${cx}" cy="${cy}" r="${R - 20}" fill="url(#wood)"/>
    <g stroke="#6B3F1D" stroke-width="3" opacity=".8">${[-0.7, -0.42, -0.14, 0.14, 0.42, 0.7].map((f) => { const x = cx + f * (R - 20), h = Math.sqrt((R - 20) ** 2 - (f * (R - 20)) ** 2); return `<path d="M${n(x)} ${n(cy - h)} V${n(cy + h)}"/>`; }).join('')}</g>
    <circle cx="${cx}" cy="${cy}" r="${R - 20}" fill="url(#glow)"/>
    <circle cx="${cx}" cy="${cy}" r="${n(R * 0.36)}" fill="none" stroke="#5B2A12" stroke-width="5" opacity=".7"/>
    ${[[-1, -1], [1, -1], [0, -1], [-0.5, 0], [0.5, 0], [0, 1]].map(([dx, dy]) => `<circle cx="${n(cx + dx * R * 0.1)}" cy="${n(cy + dy * R * 0.1)}" r="${n(R * 0.055)}" fill="#5B2A12" opacity=".75"/>`).join('')}
    <rect x="${cx - 9}" y="${cy + R * 0.56}" width="18" height="22" rx="4" fill="#D4A24C"/><rect x="${cx - 20}" y="${cy + R * 0.56 + 18}" width="40" height="10" rx="4" fill="#B4873A"/>`;
  const glass = (x, y, s, tilt = 0) => `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${s})">
    <path d="M-34 -120 H34 Q44 -40 0 -34 Q-44 -40 -34 -120Z" fill="#fff" opacity=".2"/>
    <path d="M-36 -84 H36 Q36 -40 0 -36 Q-36 -40 -36 -84Z" fill="#9F1239"/><ellipse cx="0" cy="-84" rx="36" ry="6" fill="#BE123C"/>
    <path d="M-34 -120 H34 Q44 -40 0 -34 Q-44 -40 -34 -120Z" fill="none" stroke="#FDF2F8" stroke-width="3.5" opacity=".9"/>
    <path d="M0 -34 V4" stroke="#FDF2F8" stroke-width="5"/><ellipse cx="0" cy="6" rx="26" ry="6" fill="#FDF2F8" opacity=".85"/>
    <path d="M-22 -110 q-6 30 4 54" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".8"/>
  </g>`;
  return svg(
    grad('wall', [[0, '#1A070C'], [0.5, '#2A0D15'], [1, '#170609']])
    + radial('wood', [[0, '#C68B4E'], [1, '#8A5526']])
    + radial('glow', [[0, '#FDE68A', 0.25], [1, '#000', 0.25]], 'cx="0.35" cy="0.3" r="0.9"')
    + grad('floor', [[0, '#2B1410'], [1, '#0E0507']]),
    `<rect width="1080" height="1920" fill="url(#wall)"/>
    ${stones}
    <rect width="1080" height="1920" fill="#1A070C" opacity=".35"/>
    ${arch(300, 210, 330, 190, 44)}${arch(900, 210, 300, 190, 44)}
    <path d="M-40 210 A340 196 0 0 1 640 210 V0 H-40Z M590 210 A310 196 0 0 1 1210 210 V0 H590Z" fill="#0E0507" opacity=".55"/>
    ${lantern(250)}${lantern(700)}
    <rect x="900" y="170" width="180" height="1300" fill="#0E0507" opacity=".8"/>
    ${rack}
    <path d="${lattice}" stroke="#6B3F1D" stroke-width="14"/>
    <path d="${lattice}" stroke="#A16B3A" stroke-width="4" opacity=".7"/>
    <rect x="896" y="160" width="14" height="1320" fill="#3F2212"/><rect x="896" y="1470" width="184" height="18" fill="#3F2212"/><rect x="896" y="160" width="184" height="16" fill="#3F2212"/>
    <ellipse cx="420" cy="1560" rx="560" ry="200" fill="#F59E0B" opacity=".16" filter="url(#b60)"/>
    <rect x="0" y="1850" width="1080" height="70" fill="url(#floor)"/>
    <path d="M0 1850 H1080 M150 1850 l-30 70 M420 1850 l-10 70 M700 1850 l20 70" stroke="#4A2A1E" stroke-width="4"/>
    ${barrel(330, 1500, 128)}${barrel(600, 1500, 128)}
    ${barrel(170, 1710, 150)}${barrel(480, 1710, 150)}${barrel(790, 1710, 150)}
    <path d="M40 1856 l40 -40 h800 l40 40Z" fill="#2A140C"/>
    <g>
      <path d="M900 1920 V1650 q0 -16 16 -16 h160 V1920Z" fill="#6B3F1D"/><path d="M900 1700 H1080 M900 1850 H1080" stroke="#57534E" stroke-width="16"/>
      <path d="M940 1640 V1920 M990 1640 V1920 M1040 1640 V1920" stroke="#4A2A12" stroke-width="3"/>
      <ellipse cx="990" cy="1636" rx="100" ry="16" fill="#A16B3A"/><ellipse cx="990" cy="1636" rx="100" ry="16" fill="none" stroke="#3F2212" stroke-width="4"/>
    </g>
    <circle cx="1040" cy="1540" r="90" fill="#FBBF24" opacity=".4" filter="url(#b24)"/>
    <rect x="1030" y="1560" width="22" height="72" rx="4" fill="#FEF3C7"/><path d="M1041 1560 q-13 -18 0 -40 q13 22 0 40Z" fill="#F59E0B"/><path d="M1041 1556 q-6 -9 0 -20 q6 11 0 20Z" fill="#FEF9C3"/>
    <path d="M932 1632 V1476 q0 -22 10 -34 V1396 h20 v46 q10 12 10 34 V1632Z" fill="#14351F"/>
    <rect x="940" y="1390" width="24" height="40" rx="4" fill="#B4873A"/><rect x="934" y="1520" width="36" height="70" fill="#FEF3C7"/><path d="M940 1540 h24 M940 1556 h24 M946 1572 h12" stroke="#7F1D1D" stroke-width="4"/>
    <path d="M938 1480 V1620" stroke="#fff" stroke-width="4" opacity=".25"/>
    ${glass(1000, 1628, 0.72)}
    ${dots(84, 40, [0, 170, 900, 1500], 1.5, 3.5, '#FDE68A', 0.1, 0.4)}`,
  );
}

// ---------- Mortician: the funeral home at dusk ----------

function parlor() {
  const r = rng(97);
  const cloud = (x, y, s, o) => `<g opacity="${o}" fill="#4C3577"><ellipse cx="${x}" cy="${y}" rx="${170 * s}" ry="${22 * s}"/><ellipse cx="${x - 60 * s}" cy="${y - 14 * s}" rx="${80 * s}" ry="${22 * s}"/><ellipse cx="${x + 60 * s}" cy="${y - 18 * s}" rx="${90 * s}" ry="${26 * s}"/></g>`;
  const win = (x, y, w, h) => `<path d="M${x} ${y + h} V${y + w / 2} a${w / 2} ${w / 2} 0 0 1 ${w} 0 V${y + h}Z" fill="#FDE68A"/><path d="M${x + w / 2} ${y} V${y + h} M${x} ${y + h * 0.55} H${x + w}" stroke="#1B1030" stroke-width="5"/>
    <circle cx="${x + w / 2}" cy="${y + h / 2}" r="${w}" fill="#FCD34D" opacity=".28" filter="url(#b10)"/>`;
  let fence = '';
  for (let x = 6; x < 1080; x += 46) fence += `<path d="M${x} 1920 V1872 l8 -24 l8 24 V1920Z" fill="#0B0616"/>`;
  // A calla lily: a white cone on a green stem.
  const lily = (x, y, tilt, s = 1) => `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${s})"><path d="M0 0 q-8 110 6 210" stroke="#3F6212" stroke-width="9" fill="none"/>
    <path d="M0 6 q-44 -40 -30 -104 q12 -30 34 -6 q40 -20 34 26 q-4 50 -38 84Z" fill="#F8FAFC"/><path d="M4 -90 q30 0 30 16 q-8 44 -34 78" fill="#E2E8F0"/>
    <path d="M2 -20 V-78" stroke="#FACC15" stroke-width="9" stroke-linecap="round"/></g>`;
  const leaf = (x, y, tilt) => `<path d="M${x} ${y} q-30 -90 0 -180 q30 90 0 180Z" fill="#4D7C0F" transform="rotate(${tilt} ${x} ${y})"/>`;
  const stone = (x, y, s, o) => `<path d="M${x - 26 * s} ${y} V${y - 50 * s} a${26 * s} ${26 * s} 0 0 1 ${52 * s} 0 V${y}Z" fill="#3A2A5C" opacity="${o}"/>`;
  return svg(
    grad('sky', [[0, '#0D0719'], [0.35, '#251543'], [0.7, '#553A85'], [0.84, '#B88BC0']])
    + grad('lawn', [[0, '#231640'], [1, '#0D0719']])
    + grad('car', [[0, '#A99BD0'], [0.22, '#4A3F6B'], [1, '#1A1330']])
    + radial('halo', [[0, '#FEF9C3', 0.55], [1, '#FEF9C3', 0]]),
    `<rect width="1080" height="1920" fill="url(#sky)"/>
    ${dots(98, 70, [0, 0, 1080, 1000], 1, 2.8, '#fff', 0.2, 0.85)}
    <circle cx="960" cy="110" r="230" fill="url(#halo)"/><circle cx="960" cy="110" r="74" fill="#FEFCE8"/>
    <circle cx="936" cy="92" r="14" fill="#E7E5C8" opacity=".7"/><circle cx="984" cy="134" r="9" fill="#E7E5C8" opacity=".7"/>
    ${cloud(300, 120, 1, 0.75)}${cloud(820, 190, 0.8, 0.6)}${cloud(600, 40, 0.7, 0.5)}${cloud(140, 1390, 1, 0.4)}
    <path d="M0 1600 Q300 1520 640 1570 T1080 1540 V1920 H0Z" fill="#1B1030"/>
    ${stone(700, 1562, 1, 0.9)}${stone(772, 1552, 0.8, 0.8)}${stone(628, 1566, 0.7, 0.8)}
    <path d="M986 1740 V560" stroke="#07050C" stroke-width="16"/><path d="M986 1740 l-34 20 h68Z" fill="#07050C"/>
    <path d="M986 640 q-60 -10 -60 -64 M986 640 q60 -10 60 -64" stroke="#07050C" stroke-width="8" fill="none"/>
    <circle cx="986" cy="500" r="180" fill="#FCD34D" opacity=".32" filter="url(#b60)"/>
    <path d="M954 560 l10 -100 h44 l10 100Z" fill="#FDE68A"/><path d="M954 560 l10 -100 h44 l10 100Z M986 460 V560" fill="none" stroke="#07050C" stroke-width="7" stroke-linejoin="round"/>
    <path d="M950 460 h72 l-36 -40Z" fill="#07050C"/><circle cx="986" cy="414" r="8" fill="#07050C"/>
    <g>
      <path d="M40 1800 V1620 H470 V1800Z" fill="#150C28"/>
      <path d="M20 1626 L80 1540 H430 L490 1626Z" fill="#0B0616"/>
      <path d="M190 1620 V1470 h110 V1620Z" fill="#150C28"/><path d="M176 1476 L245 1380 L314 1476Z" fill="#0B0616"/><path d="M245 1380 V1344" stroke="#0B0616" stroke-width="6"/><circle cx="245" cy="1340" r="7" fill="#0B0616"/>
      ${win(222, 1500, 46, 90)}${win(80, 1660, 54, 100)}${win(372, 1660, 54, 100)}
      <path d="M206 1800 V1706 a39 39 0 0 1 78 0 V1800Z" fill="#3B1F1F"/><circle cx="270" cy="1756" r="5" fill="#FDE68A"/>
      <path d="M176 1690 H314 l14 -22 H162Z" fill="#0B0616"/><path d="M180 1690 V1800 M310 1690 V1800" stroke="#3A2A5C" stroke-width="10"/>
      <path d="M30 1800 H480" stroke="#3A2A5C" stroke-width="10"/>
    </g>
    <path d="M0 1790 Q400 1760 1080 1800 V1920 H0Z" fill="url(#lawn)"/>
    <path d="M300 1920 Q470 1822 1080 1836 V1920Z" fill="#4A3878" opacity=".75"/>
    <ellipse cx="700" cy="1874" rx="270" ry="14" fill="#000" opacity=".5"/>
    <path d="M440 1846 V1760 q0 -18 20 -20 L520 1736 q20 -56 76 -58 H880 q40 0 46 40 l6 60 q22 6 22 30 v38Z" fill="url(#car)"/>
    <path d="M540 1736 q16 -40 58 -40 h60 v40Z" fill="#8B7BB5" opacity=".7"/><path d="M676 1696 H880 q22 0 26 24 l2 16 H676Z" fill="#2B2140"/>
    <path d="M690 1704 q26 26 0 52 M740 1704 q26 26 0 52 M790 1704 q26 26 0 52 M840 1704 q26 26 0 52" stroke="#C4B5FD" stroke-width="5" fill="none" opacity=".7"/>
    <path d="M700 1790 q60 -50 120 0 q-60 30 -120 0" fill="none" stroke="#C4B5FD" stroke-width="5" opacity=".6"/>
    <path d="M444 1802 H950" stroke="#E9E3FF" stroke-width="5" opacity=".85"/>
    <rect x="436" y="1770" width="22" height="18" rx="5" fill="#FEF9C3"/><path d="M438 1772 L240 1740 V1830 L438 1790Z" fill="#FEF9C3" opacity=".16"/>
    <rect x="940" y="1776" width="14" height="24" rx="4" fill="#EF4444"/>
    ${[536, 846].map((x) => `<circle cx="${x}" cy="1846" r="44" fill="#07050C"/><circle cx="${x}" cy="1846" r="44" fill="none" stroke="#3A2A5C" stroke-width="4"/><circle cx="${x}" cy="1846" r="24" fill="#E2E8F0"/><circle cx="${x}" cy="1846" r="8" fill="#475569"/>`).join('')}
    ${fence}
    <path d="M0 1890 H1080" stroke="#0B0616" stroke-width="10"/>
    ${leaf(1000, 1900, -24)}${leaf(1010, 1900, 18)}${leaf(1030, 1910, 40)}
    ${lily(940, 1640, -16, 1.1)}${lily(1010, 1590, 6, 1.2)}${lily(1050, 1700, 26, 1)}
    ${dots(99, 14, [0, 1300, 880, 1560], 2, 4, '#FDE68A', 0.2, 0.6)}`,
  );
}

// ---------- Cover and closing: behind the staff badge ----------

function cover() {
  const r = rng(5);
  let rays = '';
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2, b = a + Math.PI / 18;
    rays += `<path d="M486 900 L${n(486 + Math.cos(a) * 2000)} ${n(900 + Math.sin(a) * 2000)} L${n(486 + Math.cos(b) * 2000)} ${n(900 + Math.sin(b) * 2000)}Z" fill="#fff" opacity=".055"/>`;
  }
  let halftone = '';
  for (let row = 0; row < 16; row++) {
    for (let col = 0; col < 16; col++) {
      const d = Math.hypot(col, 15 - row);
      if (d > 15) continue;
      halftone += `<circle cx="${1090 - col * 34 - (row % 2) * 17}" cy="${150 + row * 30}" r="${n(11 - d * 0.7)}" fill="#F472B6" opacity=".45"/>`;
    }
  }
  // Hazard tape across the bottom.
  const tape = (y, tilt) => `<g transform="rotate(${tilt} 540 ${y})"><rect x="-80" y="${y - 44}" width="1240" height="88" fill="#FACC15"/>
    ${Array.from({ length: 22 }, (_, i) => `<path d="M${-80 + i * 60} ${y + 44} l44 -88 h30 l-44 88Z" fill="#1E1033"/>`).join('')}
    <rect x="-80" y="${y - 44}" width="1240" height="8" fill="#1E1033"/><rect x="-80" y="${y + 36}" width="1240" height="8" fill="#1E1033"/></g>`;
  let bits = '';
  for (let i = 0; i < 16; i++) bits += sparkle(n(r() * 1080), n(r() * 1500), n(10 + r() * 18), `fill="#FDE68A" opacity="${n(0.3 + r() * 0.5)}"`);
  return svg(
    grad('sky', [[0, '#6D28D9'], [0.55, '#4C1D95'], [1, '#2E1065']])
    + radial('spot', [[0, '#C4B5FD', 0.55], [1, '#C4B5FD', 0]]),
    `<rect width="1080" height="1920" fill="url(#sky)"/>
    <ellipse cx="486" cy="900" rx="700" ry="800" fill="url(#spot)"/>
    ${rays}
    ${halftone}
    ${bits}
    ${tape(1660, -5)}${tape(1810, 4)}`,
  );
}

const SCENES = { rink, apiary, storm, tattoo, stadium, lighthouse, cellar, parlor, cover };

// The scene for a slide: `key` is a job's `scene` in its part file.
export function scene(key) {
  if (!SCENES[key]) throw new Error(`No careers scene called "${key}" (scripts/templates/careers/scenes.mjs has: ${Object.keys(SCENES).join(', ')})`);
  return SCENES[key]();
}
