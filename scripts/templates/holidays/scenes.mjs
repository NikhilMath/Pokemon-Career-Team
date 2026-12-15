// The world behind each calendar page in the Favorite Holiday series: one
// full-color drawing per holiday, 1080x1920, all original SVG.
//
// The calendar page covers x 72–900, y 440–1520, so a scene keeps its
// art where it shows: the band above the page (the sky, y 0–440), the
// strip down the right edge (x 900–1080) and the ground below (y 1520 on).
// What is behind the page is only gradient.
//
// scene(key) returns the drawing; 'wall' is the one the cover and the
// closing slide share. Scatter (stars, snow, confetti, leaves) comes from
// a seeded generator, so a scene is the same every time it is drawn.

const rng = (seed) => () => {
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const f = (n) => Math.round(n * 10) / 10;
const pick = (r, list) => list[Math.floor(r() * list.length)];

const BLUR = '<filter id="b12" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="12"/></filter><filter id="b30" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="30"/></filter><filter id="b60" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="60"/></filter>';
const wrap = (defs, body) => `<svg class="scene" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>${BLUR}${defs}</defs>${body}</svg>`;
const grad = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a == null ? '' : ` stop-opacity="${a}"`}/>`).join('')}</linearGradient>`;
const sky = (stops) => `${''}<rect width="1080" height="1920" fill="url(#sky)"/>`;
const glow = (cx, cy, r, c, o = 0.5, blur = 'b30') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}" opacity="${o}" filter="url(#${blur})"/>`;

const stars = (seed, n, yMax, c = '#fff') => {
  const r = rng(seed);
  let s = '';
  for (let i = 0; i < n; i++) s += `<circle cx="${f(r() * 1080)}" cy="${f(r() * yMax)}" r="${f(1 + r() * 2.2)}" fill="${c}" opacity="${f(0.3 + r() * 0.7)}"/>`;
  return s;
};

// A firework: a soft glow, long sparks that droop a little at the tips
// and a shorter ring between them.
const burst = (cx, cy, R, c, n = 18, c2 = '#fff', w = 5) => {
  let s = glow(cx, cy, R * 0.8, c, 0.35, 'b60');
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.2;
    const len = R * (i % 2 ? 0.82 : 1);
    const x1 = cx + Math.cos(a) * R * 0.16, y1 = cy + Math.sin(a) * R * 0.16;
    const x2 = cx + Math.cos(a) * len, y2 = cy + Math.sin(a) * len + R * 0.1;
    const mx = cx + Math.cos(a) * len * 0.62, my = cy + Math.sin(a) * len * 0.62 - R * 0.02;
    s += `<path d="M${f(x1)},${f(y1)} Q${f(mx)},${f(my)} ${f(x2)},${f(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
    s += `<circle cx="${f(x2)}" cy="${f(y2)}" r="${w * 1.3}" fill="${c2}"/>`;
    const b = a + Math.PI / n;
    s += `<line x1="${f(cx + Math.cos(b) * R * 0.28)}" y1="${f(cy + Math.sin(b) * R * 0.28)}" x2="${f(cx + Math.cos(b) * R * 0.52)}" y2="${f(cy + Math.sin(b) * R * 0.52)}" stroke="${c2}" stroke-width="${w * 0.7}" stroke-linecap="round" opacity="0.85"/>`;
  }
  return s + `<circle cx="${cx}" cy="${cy}" r="${R * 0.07}" fill="#fff"/>`;
};

const pine = (x, base, h, fill, snow) => {
  const w = h * 0.52;
  let s = `<rect x="${f(x - h * 0.04)}" y="${f(base - h * 0.14)}" width="${f(h * 0.08)}" height="${f(h * 0.14)}" fill="${fill}"/>`;
  for (let i = 0; i < 3; i++) {
    const top = base - h + i * h * 0.24, bot = base - h * 0.1 - (2 - i) * h * 0.22, hw = w * (0.5 + i * 0.25) / 1;
    s += `<path d="M${f(x)},${f(top)} L${f(x + hw / 1.3)},${f(bot)} L${f(x - hw / 1.3)},${f(bot)}Z" fill="${fill}"/>`;
    if (snow) s += `<path d="M${f(x)},${f(top)} L${f(x + hw * 0.36)},${f(top + (bot - top) * 0.46)} Q${f(x)},${f(top + (bot - top) * 0.3)} ${f(x - hw * 0.36)},${f(top + (bot - top) * 0.46)}Z" fill="${snow}"/>`;
  }
  return s;
};

const HEART = 'M0,-22 C-14,-52 -62,-40 -56,-2 C-52,26 -18,44 0,64 C18,44 52,26 56,-2 C62,-40 14,-52 0,-22Z';
const heart = (cx, cy, s, fill, rot = 0, extra = '') => `<path d="${HEART}" transform="translate(${cx},${cy}) rotate(${rot}) scale(${s})" fill="${fill}" ${extra}/>`;

const flame = (cx, cy, s) => `${glow(cx, cy - 14 * s, 46 * s, '#FF9F1C', 0.55)}<path d="M${cx},${cy - 44 * s} C${cx + 20 * s},${cy - 18 * s} ${cx + 15 * s},${cy} ${cx},${cy} C${cx - 15 * s},${cy} ${cx - 20 * s},${cy - 18 * s} ${cx},${cy - 44 * s}Z" fill="#FFC93C"/><path d="M${cx},${cy - 24 * s} C${cx + 9 * s},${cy - 10 * s} ${cx + 7 * s},${cy - 2 * s} ${cx},${cy - 2 * s} C${cx - 7 * s},${cy - 2 * s} ${cx - 9 * s},${cy - 10 * s} ${cx},${cy - 24 * s}Z" fill="#FFF6C8"/>`;

// A string of bulbs sagging between two points.
const lights = (x1, y1, x2, y2, sag, n, colors, r = 13) => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + sag * 2;
  let s = `<path d="M${x1},${y1} Q${mx},${my} ${x2},${y2}" stroke="#0b0f14" stroke-width="4" fill="none" opacity="0.8"/>`;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, u = 1 - t;
    const x = u * u * x1 + 2 * u * t * mx + t * t * x2, y = u * u * y1 + 2 * u * t * my + t * t * y2;
    const c = colors[i % colors.length];
    s += `${glow(f(x), f(y + r), r * 2.4, c, 0.55, 'b12')}<rect x="${f(x - 5)}" y="${f(y - 3)}" width="10" height="9" fill="#1b1f26"/><ellipse cx="${f(x)}" cy="${f(y + r + 3)}" rx="${r * 0.72}" ry="${r}" fill="${c}"/><ellipse cx="${f(x - r * 0.22)}" cy="${f(y + r - 2)}" rx="${r * 0.2}" ry="${r * 0.36}" fill="#fff" opacity="0.7"/>`;
  }
  return s;
};

const pumpkin = (cx, cy, s, face = true) => {
  const g = (d) => `<g transform="translate(${cx},${cy}) scale(${s})">${d}</g>`;
  let d = face ? `<circle r="120" fill="#FF9A2E" opacity="0.4" filter="url(#b30)"/>` : '';
  d += '<path d="M-6,-70 C-10,-92 4,-104 18,-100 L20,-90 C10,-90 6,-82 8,-68Z" fill="#4E6B2A"/>';
  d += '<ellipse cx="-44" cy="0" rx="48" ry="64" fill="#D9600E"/><ellipse cx="44" cy="0" rx="48" ry="64" fill="#D9600E"/><ellipse cx="-20" cy="0" rx="44" ry="69" fill="#EE7718"/><ellipse cx="20" cy="0" rx="44" ry="69" fill="#EE7718"/><ellipse cx="0" cy="0" rx="30" ry="71" fill="#F98A26"/>';
  d += '<ellipse cx="-30" cy="-36" rx="10" ry="20" fill="#FFB25E" opacity="0.6" transform="rotate(18 -30 -36)"/>';
  if (face) d += '<g fill="#FFE27A"><path d="M-46,-22 L-14,-12 L-40,4Z"/><path d="M46,-22 L14,-12 L40,4Z"/><path d="M0,-6 L9,10 L-9,10Z"/><path d="M-52,18 L-36,26 L-26,18 L-12,30 L0,22 L12,30 L26,18 L36,26 L52,18 C40,50 -40,50 -52,18Z"/></g>';
  return g(d);
};

const BAT = 'M0,0 C-10,-14 -24,-16 -34,-6 C-30,-8 -26,-4 -24,2 C-20,-2 -14,-2 -10,4 C-6,0 -3,0 0,6 C3,0 6,0 10,4 C14,-2 20,-2 24,2 C26,-4 30,-8 34,-6 C24,-16 10,-14 0,0Z';
const bat = (x, y, s, rot = 0) => `<path d="${BAT}" transform="translate(${x},${y}) rotate(${rot}) scale(${s})" fill="#0D0616"/>`;

const cloud = (x, y, s, c = '#fff', o = 1) => `<g transform="translate(${x},${y}) scale(${s})" fill="${c}" opacity="${o}"><ellipse cx="0" cy="0" rx="70" ry="26"/><circle cx="-30" cy="-14" r="26"/><circle cx="6" cy="-28" r="34"/><circle cx="40" cy="-10" r="24"/></g>`;

const confetti = (seed, n, colors, y0 = 0, y1 = 1920) => {
  const r = rng(seed);
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = f(r() * 1080), y = f(y0 + r() * (y1 - y0)), w = f(8 + r() * 12), h = f(5 + r() * 8);
    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="${pick(r, colors)}" opacity="${f(0.55 + r() * 0.45)}" transform="rotate(${Math.round(r() * 180)} ${x} ${y})"/>`;
  }
  return s;
};

// ---------- Fourth of July: fireworks over the lake ----------
const july4 = () => {
  const r = rng(4);
  let trees = '';
  for (let x = -20; x < 1110; x += 30 + r() * 26) trees += pine(f(x), 1592, 70 + r() * 90, '#070B22');
  let refl = '';
  for (const [x, c] of [[230, '#FF3B4E'], [610, '#FFE9B0'], [930, '#4FB6FF'], [420, '#FFD166']]) {
    for (let i = 0; i < 16; i++) {
      const y = 1606 + i * 19 + r() * 8, w = 30 + r() * 90 + i * 3;
      refl += `<rect x="${f(x - w / 2 + (r() - 0.5) * 50)}" y="${f(y)}" width="${f(w)}" height="5" rx="2.5" fill="${c}" opacity="${f(0.55 - i * 0.025)}"/>`;
    }
  }
  let bunting = '<path d="M-10,18 Q270,150 540,60 Q810,150 1090,18" stroke="#F4F1E6" stroke-width="4" fill="none"/>';
  const cols = ['#D8232F', '#F4F1E6', '#2B59C3'];
  for (let i = 0; i < 22; i++) {
    const t = (i + 0.5) / 22, seg = t < 0.5 ? t * 2 : (t - 0.5) * 2, u = 1 - seg;
    const [ax, ay, bx, by, cx, cy] = t < 0.5 ? [-10, 18, 270, 150, 540, 60] : [540, 60, 810, 150, 1090, 18];
    const x = u * u * ax + 2 * u * seg * bx + seg * seg * cx, y = u * u * ay + 2 * u * seg * by + seg * seg * cy;
    bunting += `<path d="M${f(x - 22)},${f(y - 2)} L${f(x + 22)},${f(y - 2)} L${f(x)},${f(y + 52)}Z" fill="${cols[i % 3]}"/>`;
  }
  let planks = '';
  for (let i = 0; i <= 9; i++) {
    const t = i / 9, y = 1668 + t * t * 252, hw = 78 + t * t * 172;
    planks += `<line x1="${f(540 - hw)}" y1="${f(y)}" x2="${f(540 + hw)}" y2="${f(y)}" stroke="#3E2A18" stroke-width="${f(2 + t * 3)}"/>`;
  }
  return wrap(
    grad('sky', [[0, '#060A26'], [0.3, '#121A52'], [0.72, '#2B2B78'], [0.83, '#5A3384']]) + grad('water', [[0, '#27308A'], [1, '#080C2A']]) + grad('wood', [[0, '#A77A48'], [1, '#6B4A2E']]),
    `${sky()}${stars(41, 150, 1500)}
    ${burst(232, 262, 168, '#FF3B4E', 18, '#FFD0D4')}${burst(612, 196, 196, '#FFE9B0', 22, '#FFFFFF')}${burst(934, 322, 146, '#4FB6FF', 16, '#D9F1FF')}${burst(430, 372, 62, '#FFD166', 12, '#fff', 3.5)}
    ${burst(992, 742, 104, '#FF3B4E', 14, '#FFD0D4', 4)}${burst(986, 1150, 92, '#FFE9B0', 14, '#fff', 4)}${burst(30, 700, 78, '#4FB6FF', 12, '#fff', 3.5)}${burst(1010, 1420, 60, '#4FB6FF', 12, '#fff', 3)}
    <path d="M990,1500 Q1004,1100 992,860" stroke="#FFD0D4" stroke-width="3" fill="none" opacity="0.35" stroke-dasharray="4 12"/>
    ${bunting}
    <path d="M0,1572 Q270,1540 540,1566 T1080,1556 L1080,1600 L0,1600Z" fill="#070B22"/>${trees}
    <rect y="1592" width="1080" height="328" fill="url(#water)"/>${refl}
    <g fill="#070B22"><path d="M70,1716 Q150,1748 250,1716 L236,1742 Q150,1760 86,1742Z"/><rect x="156" y="1664" width="5" height="60"/><path d="M161,1664 L204,1680 L161,1694Z" fill="#D8232F"/></g>
    <path d="M462,1668 L618,1668 L790,1920 L290,1920Z" fill="url(#wood)"/>${planks}
    <g fill="#4A311C"><rect x="448" y="1590" width="20" height="96" rx="4"/><rect x="612" y="1590" width="20" height="96" rx="4"/><rect x="330" y="1760" width="30" height="160" rx="5"/><rect x="720" y="1760" width="30" height="160" rx="5"/></g>
    <path d="M458,1600 Q540,1640 622,1600" stroke="#F4F1E6" stroke-width="3" fill="none"/>
    <g><path d="M478,1610 L502,1618 L486,1644Z" fill="#D8232F"/><path d="M518,1622 L544,1624 L530,1652Z" fill="#F4F1E6"/><path d="M560,1622 L586,1616 L578,1646Z" fill="#2B59C3"/></g>
    <g transform="translate(250,1838)"><rect x="-70" y="-50" width="140" height="82" rx="10" fill="#D8232F"/><rect x="-76" y="-66" width="152" height="26" rx="8" fill="#F4F1E6"/><rect x="-18" y="-76" width="36" height="12" rx="4" fill="#9AA3B5"/></g>`,
  );
};

// ---------- Halloween: the house on the hill and a porch of pumpkins ----------
const halloween = () => {
  const r = rng(31);
  let fence = '';
  for (let i = 0; i < 9; i++) {
    const x = 918 + i * 20, y = 1262 + i * 27;
    fence += `<path d="M${x},${y} L${x + 5},${y - 46 - (i % 3) * 5} L${x + 10},${y}Z"/>`;
  }
  let leaves = '';
  for (let i = 0; i < 26; i++) {
    const x = f(r() * 1080), y = f(1640 + r() * 270);
    leaves += `<ellipse cx="${x}" cy="${y}" rx="${f(8 + r() * 8)}" ry="${f(4 + r() * 3)}" fill="${pick(r, ['#8A3A0F', '#B5541C', '#6B2A10', '#C77A1A'])}" transform="rotate(${Math.round(r() * 180)} ${x} ${y})"/>`;
  }
  const win = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2.4}" fill="#FF9A2E"/><rect x="${x + w / 2 - 2}" y="${y}" width="4" height="${h}" fill="#0D0616"/><rect x="${x}" y="${y + h / 2}" width="${w}" height="4" fill="#0D0616"/>`;
  const corn = (x, y, rot) => `<g transform="translate(${x},${y}) rotate(${rot})"><path d="M0,-22 L16,16 L-16,16Z" fill="#F98A26"/><path d="M0,-22 L6,-8 L-6,-8Z" fill="#FFF6E0"/><path d="M-11,4 L11,4 L16,16 L-16,16Z" fill="#FFD23F"/></g>`;
  return wrap(
    grad('sky', [[0, '#10061E'], [0.28, '#2B1150'], [0.72, '#5E2560'], [0.86, '#8A3550']]),
    `${sky()}${stars(13, 90, 900, '#F6E3FF')}
    ${glow(812, 236, 250, '#FFD27A', 0.42, 'b60')}<circle cx="812" cy="236" r="152" fill="#FFE9A8"/>
    <g fill="#F1D283"><circle cx="760" cy="190" r="26"/><circle cx="856" cy="280" r="36"/><circle cx="870" cy="170" r="14"/><circle cx="770" cy="310" r="16"/></g>
    <g fill="#2B1150" opacity="0.75"><ellipse cx="700" cy="300" rx="150" ry="16"/><ellipse cx="930" cy="200" rx="130" ry="13"/><ellipse cx="420" cy="120" rx="170" ry="12" opacity="0.6"/></g>
    ${bat(560, 150, 2.4, -8)}${bat(442, 262, 1.6, 10)}${bat(650, 352, 1.2, -4)}${bat(840, 226, 1.9, 6)}${bat(978, 560, 1.8, -12)}${bat(1004, 880, 1.3, 8)}${bat(36, 620, 1.1, 0)}
    <g fill="#0D0616">
      <path d="M-10,404 Q120,350 250,358 Q420,366 560,420 Q760,700 900,1240 L1090,1492 L1090,1930 L-10,1930Z"/>
      <rect x="150" y="232" width="184" height="140"/><path d="M130,238 L242,120 L354,238Z"/>
      <rect x="292" y="150" width="62" height="222"/><path d="M280,156 L323,60 L366,156Z"/>
      <rect x="176" y="126" width="20" height="60"/><rect x="170" y="120" width="32" height="10"/>
      <rect x="96" y="300" width="60" height="72"/><path d="M84,304 L126,262 L168,304Z"/>
      <path d="M420,392 q0,-34 18,-34 q18,0 18,34Z"/><path d="M486,408 q0,-28 15,-28 q15,0 15,28Z"/><rect x="60" y="340" width="6" height="40"/><rect x="48" y="350" width="30" height="6"/>
      ${fence}<path d="M914,1250 L1084,1480 L1084,1490 L914,1262Z"/>
    </g>
    ${win(184, 270, 34, 52)}${win(246, 270, 34, 52)}${win(308, 196, 30, 46)}${win(112, 318, 26, 34)}<rect x="226" y="330" width="0" height="0"/>
    ${glow(215, 300, 60, '#FF9A2E', 0.35)}
    <g stroke="#0D0616" stroke-linecap="round" fill="none">
      <path d="M1010,1440 C1000,1200 1030,1000 996,820 C980,740 1000,660 990,600" stroke-width="34"/>
      <path d="M1000,900 C960,840 930,820 906,760" stroke-width="14"/><path d="M930,810 C920,780 924,760 916,730" stroke-width="7"/>
      <path d="M998,760 C1030,700 1050,690 1084,640" stroke-width="13"/><path d="M992,640 C970,600 960,570 940,540" stroke-width="10"/><path d="M962,580 C950,574 936,572 922,576" stroke-width="5"/>
      <path d="M992,620 C1006,570 1024,540 1030,500" stroke-width="9"/><path d="M1016,1100 C1050,1060 1064,1040 1084,1030" stroke-width="12"/>
    </g>
    <rect y="1560" width="1080" height="360" fill="#140A1C"/>
    <rect y="1640" width="1080" height="100" fill="#3A2418"/><rect y="1640" width="1080" height="10" fill="#4E3222"/>
    <rect y="1740" width="1080" height="96" fill="#2E1C12"/><rect y="1740" width="1080" height="10" fill="#3E281A"/>
    <rect y="1836" width="1080" height="90" fill="#22140C"/><rect y="1836" width="1080" height="10" fill="#33200F"/>
    <g stroke="#1A0E08" stroke-width="3">${[130, 330, 560, 760, 960].map((x) => `<line x1="${x}" y1="1650" x2="${x}" y2="1740"/><line x1="${x + 90}" y1="1750" x2="${x + 90}" y2="1836"/>`).join('')}</g>
    ${glow(220, 1700, 200, '#FF8A1F', 0.3, 'b60')}${glow(980, 1790, 180, '#FF8A1F', 0.28, 'b60')}
    ${leaves}
    ${pumpkin(800, 1606, 0.78)}${pumpkin(216, 1612, 1.5)}${pumpkin(524, 1700, 1.02)}${pumpkin(978, 1716, 1.3)}
    ${corn(380, 1800, 20)}${corn(430, 1818, -50)}${corn(690, 1780, 110)}${corn(660, 1870, -20)}${corn(110, 1870, 70)}${corn(836, 1880, 200)}`,
  );
};

// ---------- Valentine's Day: heart balloons and a box of chocolates ----------
const valentine = () => {
  const r = rng(14);
  let tiny = '';
  for (let i = 0; i < 46; i++) tiny += heart(f(r() * 1080), f(r() * 1560), f(0.14 + r() * 0.22), pick(r, ['#fff', '#FFE3EA', '#E8315B']), Math.round(r() * 50 - 25), `opacity="${f(0.35 + r() * 0.45)}"`);
  const balloon = (x, y, s, c, rot, len = 420) => `<path d="M${x},${y + 60 * s} C${x + 30},${y + len * 0.4} ${x - 30},${y + len * 0.7} ${x + 10},${y + len}" stroke="#A82A4C" stroke-width="3" fill="none"/>
    ${heart(x, y, s, c, rot)}<path d="M${x - 8 * s},${y + 60 * s} L${x + 8 * s},${y + 60 * s} L${x},${y + 74 * s}Z" fill="${c}" transform="rotate(${rot} ${x} ${y})"/>
    <ellipse cx="${x - 26 * s}" cy="${y - 14 * s}" rx="${8 * s}" ry="${15 * s}" fill="#fff" opacity="0.55" transform="rotate(${rot + 28} ${x - 26 * s} ${y - 14 * s})"/>`;
  const choc = (x, y, c, swirl = true) => `<circle cx="${x}" cy="${y}" r="31" fill="#F1C9A0"/><circle cx="${x}" cy="${y}" r="31" fill="none" stroke="#D9A877" stroke-width="3" stroke-dasharray="5 4"/>${c ? `<circle cx="${x}" cy="${y}" r="23" fill="${c}"/><ellipse cx="${x - 8}" cy="${y - 9}" rx="7" ry="4" fill="#fff" opacity="0.3"/>${swirl ? `<path d="M${x - 12},${y + 4} q6,-12 12,0 t12,0" stroke="#F1C9A0" stroke-width="3" fill="none" opacity="0.8"/>` : ''}` : `<circle cx="${x}" cy="${y}" r="20" fill="#E3B487"/>`}`;
  const rose = (x, y, s, rot) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M0,30 C10,120 -6,210 6,300" stroke="#2F7D4A" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M4,150 C40,120 70,130 84,150 C60,172 30,170 4,150Z" fill="#3A9A5C"/><path d="M0,220 C-36,196 -66,204 -78,224 C-54,244 -26,242 0,220Z" fill="#2F7D4A"/><circle r="52" fill="#B3123F"/><circle cx="-10" cy="-6" r="38" fill="#D11F50"/><path d="M-34,-6 C-30,-36 14,-40 24,-14 C30,6 6,22 -8,10 C-18,2 -8,-14 4,-8" stroke="#8E0E32" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-50,14 C-30,44 30,44 50,14 C40,60 -40,60 -50,14Z" fill="#9C0F36"/></g>`;
  let petals = '';
  for (let i = 0; i < 18; i++) { const x = f(r() * 1080), y = f(1640 + r() * 270); petals += `<path d="M0,-12 C12,-10 14,8 0,14 C-14,8 -12,-10 0,-12Z" transform="translate(${x},${y}) rotate(${Math.round(r() * 360)}) scale(${f(0.8 + r() * 0.8)})" fill="${pick(r, ['#E8315B', '#FF7FA5', '#C2185B'])}"/>`; }
  return wrap(
    grad('sky', [[0, '#FFD9E2'], [0.45, '#FFA9C0'], [0.8, '#F4668D']]) + grad('table', [[0, '#A8244E'], [1, '#6E0E2C']]),
    `${sky()}${cloud(220, 130, 1.5, '#fff', 0.55)}${cloud(760, 400, 1.2, '#fff', 0.45)}${cloud(980, 90, 1.1, '#fff', 0.5)}${tiny}
    ${balloon(352, 300, 1.25, '#FF7FA5', 8)}${balloon(770, 310, 1.35, '#FF8FB0', -6)}${balloon(176, 220, 1.9, '#E8315B', -10)}${balloon(566, 196, 1.75, '#C2185B', 4)}${balloon(958, 214, 1.8, '#E8315B', 10, 520)}
    ${balloon(996, 720, 1.25, '#C2185B', -8)}${balloon(962, 1120, 1.05, '#FF7FA5', 9, 360)}${balloon(32, 840, 0.9, '#E8315B', 6, 300)}
    <path d="M-10,1600 Q540,1560 1090,1600 L1090,1930 L-10,1930Z" fill="url(#table)"/>
    <path d="M-10,1600 Q540,1560 1090,1600" stroke="#F7B9CB" stroke-width="5" fill="none" stroke-dasharray="2 16" stroke-linecap="round"/>
    ${petals}
    <g transform="translate(772,1716) rotate(-13)"><rect x="-150" y="-92" width="300" height="184" rx="8" fill="#FFF6EE"/><path d="M-150,-92 L0,26 L150,-92" stroke="#E7C9BE" stroke-width="5" fill="none"/><path d="M-150,92 L-40,-6 M150,92 L40,-6" stroke="#E7C9BE" stroke-width="4" fill="none"/>${heart(0, 12, 0.6, '#E8315B')}</g>
    <g transform="translate(316,1736) rotate(-8)">
      <path d="${HEART}" transform="translate(10,14) scale(3.5)" fill="#4A0A1E" opacity="0.45"/>
      <path d="${HEART}" transform="scale(3.5)" fill="#D4A63A"/><path d="${HEART}" transform="scale(3.3)" fill="#C2185B"/><path d="${HEART}" transform="translate(0,2) scale(2.95)" fill="#5A1024"/>
      ${choc(-98, -70, '#5B3319')}${choc(-28, -78, '#3E2110', false)}${choc(40, -84, '#7A4A2A')}${choc(108, -66, null)}${choc(-70, -4, '#7A4A2A', false)}${choc(0, -12, '#5B3319')}${choc(72, -8, '#3E2110')}${choc(-36, 58, null)}${choc(34, 54, '#7A4A2A')}${choc(0, 122, '#5B3319', false)}
    </g>
    ${rose(1010, 1560, 1.1, 196)}`,
  );
};

// ---------- Thanksgiving: the window, the leaf garland and the long table ----------
const thanksgiving = () => {
  const r = rng(26);
  const cols = ['#E8590C', '#F59E0B', '#B91C1C', '#92400E', '#FBBF24', '#D97706'];
  const leaf = (x, y, s, rot, c) => `<g transform="translate(${f(x)},${f(y)}) rotate(${rot}) scale(${f(s)})"><path d="M0,-30 C6,-18 20,-20 22,-8 C30,-6 26,6 18,10 C20,20 8,22 2,18 L0,34 L-2,18 C-8,22 -20,20 -18,10 C-26,6 -30,-6 -22,-8 C-20,-20 -6,-18 0,-30Z" fill="${c}"/><path d="M0,-22 L0,30" stroke="#5A2A0C" stroke-width="2" opacity="0.5"/></g>`;
  let garland = '';
  for (let i = 0; i < 64; i++) {
    const t = i / 63, x = t * 1080, y = 46 + Math.sin(t * Math.PI) * 30 + Math.abs(Math.sin(t * Math.PI * 3)) * 70;
    garland += leaf(x + (r() - 0.5) * 16, y + (r() - 0.5) * 22, 0.9 + r() * 0.7, Math.round(r() * 360), pick(r, cols));
  }
  for (let i = 0; i < 40; i++) garland += leaf(1010 + Math.sin(i * 0.5) * 30 + (r() - 0.5) * 20, 150 + i * 34, 0.85 + r() * 0.6, Math.round(r() * 360), pick(r, cols));
  for (let i = 0; i < 10; i++) garland += leaf(30 + (r() - 0.5) * 30, 150 + i * 120 + r() * 40, 0.8 + r() * 0.5, Math.round(r() * 360), pick(r, cols));
  let stripes = '';
  for (let x = 20; x < 1080; x += 56) stripes += `<rect x="${x}" y="0" width="20" height="1620" fill="#fff" opacity="0.045"/>`;
  let trees = '';
  for (const [x, y, s, c] of [[390, 330, 1, '#E8590C'], [470, 350, 0.8, '#FBBF24'], [690, 326, 1.1, '#B91C1C'], [620, 352, 0.75, '#F59E0B'], [750, 356, 0.7, '#E8590C']]) trees += `<rect x="${x - 4 * s}" y="${y}" width="${8 * s}" height="${44 * s}" fill="#4A2511"/><circle cx="${x}" cy="${y - 10 * s}" r="${34 * s}" fill="${c}"/><circle cx="${x - 22 * s}" cy="${y + 6 * s}" r="${22 * s}" fill="${c}"/><circle cx="${x + 22 * s}" cy="${y + 4 * s}" r="${24 * s}" fill="${c}"/>`;
  const candle = (x, y) => `<rect x="${x - 34}" y="${y + 150}" width="68" height="16" rx="8" fill="#B8862B"/><rect x="${x - 8}" y="${y + 100}" width="16" height="54" fill="#D4A63A"/><ellipse cx="${x}" cy="${y + 100}" rx="26" ry="8" fill="#E8C35A"/><rect x="${x - 13}" y="${y}" width="26" height="100" rx="4" fill="#FFF3DC"/><rect x="${x - 13}" y="${y}" width="9" height="100" rx="4" fill="#fff" opacity="0.6"/>${flame(x, y - 2, 1.1)}`;
  const plate = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="120" ry="44" fill="#E9DCC0"/><ellipse rx="112" ry="39" fill="#FFFBF2"/><ellipse rx="76" ry="25" fill="none" stroke="#E9DCC0" stroke-width="4"/></g>`;
  let checks = '';
  for (let x = -20; x < 1100; x += 60) checks += `<rect x="${x}" y="1702" width="30" height="92" fill="#8A3410" opacity="0.4"/>`;
  return wrap(
    grad('sky', [[0, '#6B2B0C'], [0.6, '#96461A'], [1, '#7A3410']]) + grad('glass', [[0, '#5B3A6E'], [0.4, '#E86A3A'], [0.75, '#FFB547'], [1, '#FFD98A']]) + grad('cloth', [[0, '#FFF8E8'], [1, '#EAD9B6']]),
    `${sky()}${stripes}
    ${glow(540, 240, 330, '#FFB547', 0.3, 'b60')}
    <rect x="296" y="26" width="488" height="404" rx="10" fill="#F3E3C3"/><rect x="320" y="50" width="440" height="356" fill="url(#glass)"/>
    <circle cx="540" cy="318" r="46" fill="#FFF1B8"/>
    <path d="M320,340 Q420,290 540,330 T760,310 L760,406 L320,406Z" fill="#8A3A14"/><path d="M320,376 Q470,340 600,372 T760,360 L760,406 L320,406Z" fill="#5E2A10"/>${trees}
    <g stroke="#3E1F0C" stroke-width="3" fill="none" opacity="0.7"><path d="M450,110 q12,-12 24,0 q12,-12 24,0"/><path d="M610,150 q10,-10 20,0 q10,-10 20,0"/><path d="M540,90 q8,-8 16,0 q8,-8 16,0"/></g>
    <rect x="532" y="50" width="16" height="356" fill="#F3E3C3"/><rect x="320" y="216" width="440" height="16" fill="#F3E3C3"/><rect x="280" y="406" width="520" height="30" rx="6" fill="#E6D2AA"/>
    <path d="M222,20 C250,150 230,300 270,440 L330,440 C300,300 320,150 300,20Z" fill="#7F1D1D"/><path d="M858,20 C830,150 850,300 810,440 L750,440 C780,300 760,150 780,20Z" fill="#7F1D1D"/>
    <path d="M250,20 C270,160 256,300 290,440" stroke="#5F1414" stroke-width="6" fill="none"/><path d="M830,20 C810,160 824,300 790,440" stroke="#5F1414" stroke-width="6" fill="none"/>
    <rect x="200" y="8" width="680" height="20" rx="10" fill="#B8862B"/>
    ${garland}
    <rect y="1400" width="1080" height="240" fill="#4A2511" opacity="0.55"/><rect y="1400" width="1080" height="10" fill="#F3E3C3" opacity="0.5"/>
    <path d="M-20,1640 Q540,1568 1100,1640 L1100,1930 L-20,1930Z" fill="url(#cloth)"/>
    <rect x="-20" y="1702" width="1120" height="92" fill="#C8541A" opacity="0.9"/>${checks}<rect x="-20" y="1702" width="1120" height="6" fill="#FBBF24"/><rect x="-20" y="1788" width="1120" height="6" fill="#FBBF24"/>
    ${glow(318, 1570, 120, '#FFB547', 0.35, 'b60')}${glow(762, 1570, 120, '#FFB547', 0.35, 'b60')}
    ${candle(318, 1572)}${candle(762, 1572)}
    <g transform="translate(540,1712)">
      <ellipse cy="34" rx="214" ry="62" fill="#C9B58C"/><ellipse cy="26" rx="210" ry="58" fill="#F4EBD6"/>
      <g fill="#4E8A3A"><circle cx="-150" cy="22" r="22"/><circle cx="-120" cy="44" r="20"/><circle cx="150" cy="24" r="22"/><circle cx="118" cy="46" r="20"/><circle cx="-30" cy="62" r="18"/><circle cx="40" cy="64" r="18"/></g>
      <g fill="#F59E0B"><circle cx="-88" cy="58" r="15"/><circle cx="90" cy="60" r="15"/><circle cx="0" cy="70" r="13"/></g>
      <ellipse cx="-112" cy="-6" rx="54" ry="34" fill="#9A4E14" transform="rotate(-28 -112 -6)"/><ellipse cx="112" cy="-6" rx="54" ry="34" fill="#9A4E14" transform="rotate(28 112 -6)"/>
      <rect x="-176" y="-58" width="34" height="14" rx="7" fill="#FFF6E3" transform="rotate(-36 -160 -50)"/><rect x="142" y="-58" width="34" height="14" rx="7" fill="#FFF6E3" transform="rotate(36 160 -50)"/>
      <ellipse cy="-30" rx="124" ry="80" fill="#A8571A"/><ellipse cx="-10" cy="-42" rx="100" ry="60" fill="#C7722A"/><ellipse cx="-34" cy="-62" rx="46" ry="22" fill="#E09A4A" opacity="0.8"/>
    </g>
    <g transform="translate(176,1812)">
      <ellipse cy="14" rx="150" ry="52" fill="#B9C0C9"/><ellipse rx="142" ry="48" fill="#E2A857"/><ellipse rx="118" ry="38" fill="#B5471A"/>
      <g stroke="#E8B86A" stroke-width="15" stroke-linecap="round"><path d="M-104,-16 L104,-16"/><path d="M-116,6 L116,6"/><path d="M-96,26 L96,26"/><path d="M-70,-34 L-90,30"/><path d="M-20,-38 L-30,36"/><path d="M30,-38 L36,36"/><path d="M76,-32 L94,28"/></g>
      <ellipse rx="142" ry="48" fill="none" stroke="#C98C3C" stroke-width="12" stroke-dasharray="16 10"/>
    </g>
    <g transform="translate(906,1836)"><ellipse cy="26" rx="126" ry="40" fill="#C9B58C"/><path d="M-120,0 C-110,80 110,80 120,0Z" fill="#3F7CAC"/><ellipse rx="120" ry="36" fill="#2F6690"/><path d="M-100,-4 C-90,-70 -30,-74 0,-60 C40,-84 100,-60 100,-4 C60,16 -60,16 -100,-4Z" fill="#FFF8E1"/><rect x="-22" y="-74" width="44" height="22" rx="4" fill="#FBBF24" transform="rotate(-10)"/></g>
    ${pumpkin(934, 1640, 0.62, false)}${pumpkin(76, 1650, 0.5, false)}
    ${plate(470, 1900, 1)}${plate(760, 1906, 0.9)}`,
  );
};

// ---------- Diwali: marigold garlands, a lantern, diyas and a rangoli ----------
const diwali = () => {
  const r = rng(108);
  let toran = '<rect y="0" width="1080" height="26" fill="#4A0E4E"/>';
  for (let i = 0; i < 19; i++) {
    const x = 30 + i * 57, n = 3 + Math.round(1.6 + 1.6 * Math.cos(i * 0.66));
    toran += `<line x1="${x}" y1="20" x2="${x}" y2="${40 + n * 27}" stroke="#2F7D4A" stroke-width="3"/>`;
    for (let k = 0; k < n; k++) {
      const c = (i + k) % 2 ? '#FFC93C' : '#FF8A1F', y = 44 + k * 27;
      toran += `<circle cx="${x}" cy="${y}" r="14.5" fill="${c}"/><circle cx="${x}" cy="${y}" r="9" fill="none" stroke="#E8590C" stroke-width="2" stroke-dasharray="3 3" opacity="0.7"/><circle cx="${x - 4}" cy="${y - 5}" r="3.5" fill="#FFF3B0" opacity="0.8"/>`;
    }
    toran += `<path d="M${x},${42 + n * 27} C${x + 14},${56 + n * 27} ${x + 10},${82 + n * 27} ${x},${96 + n * 27} C${x - 10},${82 + n * 27} ${x - 14},${56 + n * 27} ${x},${42 + n * 27}Z" fill="#2F9E5B"/>`;
  }
  let town = '';
  let x = -10;
  while (x < 1090) {
    const w = 70 + r() * 90, top = 330 + r() * 70;
    town += `<rect x="${f(x)}" y="${f(top)}" width="${f(w)}" height="1300" fill="${r() > 0.5 ? '#1B0B33' : '#230F40'}"/>`;
    if (r() > 0.4) town += `<path d="M${f(x + w * 0.2)},${f(top)} a${f(w * 0.3)},${f(w * 0.3)} 0 0 1 ${f(w * 0.6)},0Z" fill="#1B0B33"/>`;
    for (let lx = x + 6; lx < x + w - 4; lx += 13) town += `<circle cx="${f(lx)}" cy="${f(top + 5)}" r="3.4" fill="${pick(r, ['#FFC93C', '#FF8A1F', '#FFE9A8'])}"/>`;
    for (let wy = top + 28; wy < top + 110; wy += 40) for (let wx = x + 14; wx < x + w - 22; wx += 34) if (r() > 0.35) town += `<rect x="${f(wx)}" y="${f(wy)}" width="16" height="22" rx="8" fill="#FFC93C" opacity="${f(0.6 + r() * 0.4)}"/>`;
    x += w;
  }
  let side = '<rect x="900" y="470" width="190" height="1100" fill="#2A1150"/>';
  for (let wy = 880; wy < 1500; wy += 190) side += `<path d="M946,${wy + 130} L946,${wy + 50} a44,44 0 0 1 88,0 L1034,${wy + 130}Z" fill="#FFC93C"/><path d="M946,${wy + 130} L946,${wy + 50} a44,44 0 0 1 88,0 L1034,${wy + 130}Z" fill="none" stroke="#FF8A1F" stroke-width="6"/><rect x="987" y="${wy + 10}" width="6" height="120" fill="#B5541C"/><rect x="930" y="${wy + 130}" width="120" height="14" rx="4" fill="#4A1F7A"/>${[944, 990, 1036].map((dx) => `<circle cx="${dx}" cy="${wy + 124}" r="5" fill="#FFF3B0"/>`).join('')}`;
  const kandil = `<g transform="translate(990,612)"><line x1="0" y1="-160" x2="0" y2="-96" stroke="#FFE9A8" stroke-width="3"/>${glow(0, 0, 130, '#FF8A1F', 0.5, 'b60')}
    <path d="M-34,-96 L34,-96 L70,-40 L70,40 L34,96 L-34,96 L-70,40 L-70,-40Z" fill="#E91E8C"/><path d="M-34,-96 L34,-96 L34,96 L-34,96Z" fill="#FFC93C"/><path d="M-34,-96 L-70,-40 L-34,-40Z M34,-96 L70,-40 L34,-40Z M-34,96 L-70,40 L-34,40Z M34,96 L70,40 L34,40Z" fill="#FF8A1F"/>
    <path d="M0,-44 L12,-12 L44,0 L12,12 L0,44 L-12,12 L-44,0 L-12,-12Z" fill="#E8590C"/><circle r="9" fill="#FFF3B0"/><rect x="-40" y="-104" width="80" height="12" rx="4" fill="#B5179E"/><rect x="-40" y="92" width="80" height="12" rx="4" fill="#B5179E"/>
    ${[-30, -15, 0, 15, 30].map((dx, i) => `<path d="M${dx},104 q${i % 2 ? 8 : -8},60 0,${150 + (i % 2) * 30}" stroke="${['#FFC93C', '#E91E8C', '#FF8A1F', '#E91E8C', '#FFC93C'][i]}" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
  const ring = (n, rad, len, wid, c, off = 0) => {
    let s = '';
    for (let i = 0; i < n; i++) s += `<path d="M0,${-rad} C${wid},${-rad - len * 0.35} ${wid * 0.7},${-rad - len * 0.8} 0,${-rad - len} C${-wid * 0.7},${-rad - len * 0.8} ${-wid},${-rad - len * 0.35} 0,${-rad}Z" fill="${c}" transform="rotate(${f((i / n) * 360 + off)})"/>`;
    return s;
  };
  let dots = '';
  for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2; dots += `<circle cx="${f(Math.cos(a) * 312)}" cy="${f(Math.sin(a) * 312)}" r="7" fill="#fff"/>`; }
  const rangoli = `<g transform="translate(486,1768) scale(1,0.46)"><circle r="330" fill="#3A0A2A" opacity="0.5"/>${dots}${ring(16, 200, 96, 44, '#E91E8C')}${ring(16, 200, 62, 26, '#FF7FC1')}${ring(16, 132, 86, 40, '#FFC93C', 11.25)}${ring(12, 76, 70, 34, '#19A974')}${ring(8, 28, 60, 30, '#FF8A1F', 22.5)}<circle r="34" fill="#fff"/><circle r="18" fill="#E91E8C"/><circle r="226" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="3 14" stroke-linecap="round"/></g>`;
  const diya = (cx, cy, s = 1) => `<g transform="translate(${cx},${cy}) scale(${s})">${flame(0, -8, 1)}<ellipse cy="26" rx="54" ry="12" fill="#2A0820" opacity="0.5"/><path d="M-56,-6 C-50,34 50,34 56,-6 L74,-12 C70,-2 62,2 56,2Z" fill="#B5541C"/><path d="M-56,-6 C-30,6 30,6 56,-6 C30,-16 -30,-16 -56,-6Z" fill="#E07B39"/><ellipse cy="-6" rx="40" ry="6" fill="#F6B04A"/><g fill="#FFE9A8"><circle cx="-30" cy="12" r="3.5"/><circle cx="-10" cy="17" r="3.5"/><circle cx="10" cy="17" r="3.5"/><circle cx="30" cy="12" r="3.5"/></g></g>`;
  let tiles = '';
  for (let i = 0; i < 7; i++) tiles += `<line x1="${540 + (i - 3) * 90}" y1="1560" x2="${540 + (i - 3) * 330}" y2="1920" stroke="#7A1458" stroke-width="2" opacity="0.6"/>`;
  return wrap(
    grad('sky', [[0, '#120735'], [0.4, '#350E5A'], [0.74, '#7A1458'], [0.84, '#A8264E']]) + grad('floor', [[0, '#641040'], [1, '#34092A']]),
    `${sky()}${stars(9, 70, 420, '#FFE9A8')}
    ${burst(168, 262, 104, '#FFC93C', 16, '#FFF3B0', 4)}${burst(872, 252, 118, '#FF6FB1', 16, '#FFD6EA', 4)}${burst(524, 306, 78, '#6EE7D8', 14, '#fff', 3.5)}${burst(36, 760, 64, '#FF6FB1', 12, '#fff', 3)}
    ${town}${side}${toran}${kandil}
    <rect y="1548" width="1080" height="372" fill="url(#floor)"/>${tiles}<rect y="1548" width="1080" height="8" fill="#FFC93C" opacity="0.5"/>
    ${glow(486, 1768, 300, '#FF8A1F', 0.22, 'b60')}${rangoli}
    ${diya(300, 1596, 0.7)}${diya(680, 1596, 0.7)}${diya(110, 1668, 0.95)}${diya(872, 1672, 0.95)}${diya(972, 1840, 1.3)}${diya(64, 1856, 1.2)}${diya(1000, 1582, 0.6)}`,
  );
};

// ---------- New Year's Eve: the ball over the city and the crowd below ----------
const nye = () => {
  const r = rng(1231);
  let town = '';
  let x = -10;
  while (x < 1090) {
    const w = 56 + r() * 84, top = 250 + r() * 150;
    town += `<rect x="${f(x)}" y="${f(top)}" width="${f(w)}" height="1400" fill="${pick(r, ['#0A0D24', '#0F1432', '#131A40'])}"/>`;
    for (let wy = top + 16; wy < top + 1300; wy += 26) for (let wx = x + 8; wx < x + w - 12; wx += 18) if (r() > 0.62) town += `<rect x="${f(wx)}" y="${f(wy)}" width="9" height="13" fill="${pick(r, ['#FFD98A', '#FFF1C9', '#9FD3FF'])}" opacity="${f(0.35 + r() * 0.6)}"/>`;
    x += w + 2;
  }
  let facets = '';
  for (let i = -3; i <= 3; i++) facets += `<ellipse cx="540" cy="150" rx="${Math.abs(i) * 17 + 1}" ry="56" fill="none" stroke="#8A6A1E" stroke-width="2" opacity="0.6"/><ellipse cx="540" cy="150" rx="56" ry="${Math.abs(i) * 17 + 1}" fill="none" stroke="#8A6A1E" stroke-width="2" opacity="0.6"/>`;
  let rays = '';
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, l = i % 2 ? 96 : 132; rays += `<line x1="${f(540 + Math.cos(a) * 68)}" y1="${f(150 + Math.sin(a) * 68)}" x2="${f(540 + Math.cos(a) * l)}" y2="${f(150 + Math.sin(a) * l)}" stroke="#FFF1C9" stroke-width="4" stroke-linecap="round"/>`; }
  const person = (cx, cy, s, hat, arm) => `<g transform="translate(${cx},${cy}) scale(${s})"><circle r="34" fill="#05060F"/><path d="M-70,170 C-70,60 -40,36 0,36 C40,36 70,60 70,170Z" fill="#05060F"/>${arm ? `<path d="M${arm * 40},70 L${arm * 78},-70" stroke="#05060F" stroke-width="22" stroke-linecap="round"/><rect x="${arm * 78 - 13}" y="-112" width="26" height="44" rx="5" fill="#CFE6FF"/>` : ''}${hat ? `<path d="M-24,-22 L4,-96 L28,-18Z" fill="${hat}"/><circle cx="4" cy="-98" r="9" fill="#fff"/><path d="M-12,-52 L18,-46 M-18,-36 L24,-30" stroke="#05060F" stroke-width="4" opacity="0.45"/>` : ''}</g>`;
  let crowd = '';
  const hats = ['#F2C14E', '#FF5C8A', '#5CC8FF', null, null];
  for (let i = 0; i < 13; i++) crowd += person(30 + i * 86 + r() * 20, 1640 + r() * 26, 0.62, pick(r, hats), r() > 0.7 ? (r() > 0.5 ? 1 : -1) : 0);
  for (let i = 0; i < 8; i++) crowd += person(60 + i * 140 + r() * 30, 1780 + r() * 30, 1.12, pick(r, hats), r() > 0.55 ? (r() > 0.5 ? 1 : -1) : 0);
  const streamer = (x0, y0, len, c, amp = 26) => { let d = `M${x0},${y0}`; for (let y = 0; y < len; y += 40) d += ` q${amp},20 0,40 q${-amp},20 0,40`; return `<path d="${d}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.9"/>`; };
  return wrap(
    grad('sky', [[0, '#04050E'], [0.45, '#0B1233'], [0.85, '#1D2260']]) + `<radialGradient id="ball" cx="0.38" cy="0.32" r="0.75"><stop offset="0" stop-color="#fff"/><stop offset="0.5" stop-color="#FFE9A8"/><stop offset="1" stop-color="#D49A1E"/></radialGradient>`,
    `${sky()}${stars(77, 120, 700)}
    ${burst(196, 210, 150, '#F2C14E', 20, '#FFF6D6', 4.5)}${burst(888, 196, 166, '#F2C14E', 22, '#fff', 4.5)}${burst(360, 86, 60, '#FF5C8A', 12, '#fff', 3)}${burst(730, 372, 52, '#5CC8FF', 12, '#fff', 3)}
    ${town}
    <rect x="482" y="300" width="116" height="1300" fill="#161C48"/><rect x="500" y="262" width="80" height="40" fill="#161C48"/><rect x="534" y="40" width="12" height="230" fill="#8E97B8"/>
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="496" y="${320 + i * 26}" width="88" height="8" fill="#FFD98A" opacity="${0.9 - i * 0.12}"/>`).join('')}
    ${glow(540, 150, 150, '#FFE9A8', 0.6, 'b60')}${rays}<circle cx="540" cy="150" r="58" fill="url(#ball)"/>${facets}
    ${streamer(940, -20, 600, '#F2C14E')}${streamer(1030, -20, 900, '#FF5C8A', 22)}${streamer(980, 700, 520, '#5CC8FF', 24)}${streamer(30, -20, 380, '#FF5C8A', 20)}${streamer(1040, 1100, 400, '#F2C14E', 22)}
    ${confetti(5, 190, ['#F2C14E', '#fff', '#FF5C8A', '#5CC8FF', '#C9CEE0'])}
    <path d="M0,1920 L300,1500 L420,1500Z M1080,1920 L780,1500 L660,1500Z" fill="#fff" opacity="0.06"/>
    ${glow(540, 1900, 520, '#F2C14E', 0.4, 'b60')}
    ${crowd}${confetti(8, 40, ['#F2C14E', '#fff', '#FF5C8A', '#5CC8FF'], 1540, 1900)}`,
  );
};

// ---------- St. Patrick's Day: a rainbow over green hills to the pot of gold ----------
const stpatrick = () => {
  const r = rng(317);
  const bands = ['#E63946', '#F4A261', '#FFD23F', '#3DBE6A', '#3A86FF', '#8E5BD6'];
  const bow = bands.map((c, i) => `<ellipse cx="520" cy="1770" rx="${480 - i * 17}" ry="${1500 - i * 17}" fill="none" stroke="${c}" stroke-width="18"/>`).join('');
  const clover = (x, y, s, c, four) => {
    const n = four ? 4 : 3;
    let d = `<path d="M0,0 C6,30 -4,60 10,92" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    for (let i = 0; i < n; i++) d += `<path d="${HEART}" transform="rotate(${(i * 360) / n + 180}) translate(0,-40) scale(0.62)" fill="${c}" stroke="#0F5A2A" stroke-width="5"/>`;
    return `<g transform="translate(${f(x)},${f(y)}) rotate(${Math.round(r() * 50 - 25)}) scale(${f(s)})">${d}<circle r="6" fill="#0D4A2B" opacity="0.35"/></g>`;
  };
  let clovers = '';
  for (let i = 0; i < 30; i++) clovers += clover(r() * 1080, 1650 + r() * 270, 0.6 + r() * 0.8, pick(r, ['#1F7A3A', '#2E9E4F', '#167036', '#3DBE6A']), i === 7 || i === 23);
  let wall = '';
  for (let wx = -10; wx < 1090;) { const w = 44 + r() * 40; wall += `<rect x="${f(wx)}" y="${f(1566 + r() * 8)}" width="${f(w)}" height="${f(34 + r() * 8)}" rx="14" fill="${pick(r, ['#9AA3A8', '#7F898F', '#B4BCC0'])}"/>`; wx += w - 4; }
  for (let wx = 10; wx < 1090;) { const w = 40 + r() * 36; wall += `<rect x="${f(wx)}" y="${f(1540 + r() * 6)}" width="${f(w)}" height="30" rx="13" fill="${pick(r, ['#8D969B', '#A7AFB4', '#737D83'])}"/>`; wx += w - 2; }
  const sheep = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-14" y="6" width="5" height="18" fill="#2B2B2B"/><rect x="8" y="6" width="5" height="18" fill="#2B2B2B"/><ellipse rx="24" ry="16" fill="#fff"/><circle cx="-14" cy="-8" r="10" fill="#fff"/><circle cx="6" cy="-12" r="11" fill="#fff"/><ellipse cx="24" cy="-4" rx="9" ry="8" fill="#2B2B2B"/></g>`;
  let coins = '';
  for (let i = 0; i < 26; i++) { const a = r() * Math.PI, d = r() * 92; coins += `<ellipse cx="${f(Math.cos(a) * d)}" cy="${f(-112 - Math.sin(a) * d * 0.5)}" rx="20" ry="9" fill="#FFD23F" stroke="#C98A04" stroke-width="3"/>`; }
  const spark = (x, y, s) => `<path d="M0,-22 L5,-5 L22,0 L5,5 L0,22 L-5,5 L-22,0 L-5,-5Z" transform="translate(${x},${y}) scale(${s})" fill="#fff"/>`;
  return wrap(
    grad('sky', [[0, '#4FB3EA'], [0.2, '#9BD8F5'], [0.3, '#DDF3E2']]) + grad('pot', [[0, '#3A3A44'], [1, '#101014']], 1, 0),
    `${sky()}${glow(140, 200, 150, '#FFF2A8', 0.7, 'b60')}<circle cx="140" cy="200" r="66" fill="#FFE46B"/>
    ${cloud(700, 150, 1.5)}${cloud(330, 96, 1.0, '#fff', 0.9)}${cloud(980, 300, 1.1, '#fff', 0.95)}
    <path d="M-10,400 Q200,330 420,380 T860,360 Q980,340 1090,372 L1090,1930 L-10,1930Z" fill="#7BCB6B"/>
    <path d="M-10,430 Q260,372 520,420 T1090,410 L1090,1930 L-10,1930Z" fill="#59B85A"/>
    <g transform="translate(180,388)"><rect x="-44" y="-30" width="88" height="46" fill="#FFFDF4"/><path d="M-56,-28 Q0,-76 56,-28Z" fill="#B58A3C"/><rect x="-8" y="-12" width="16" height="28" fill="#1F7A3A"/><rect x="-34" y="-16" width="14" height="14" fill="#4A8FB8"/><rect x="20" y="-16" width="14" height="14" fill="#4A8FB8"/><rect x="24" y="-66" width="12" height="22" fill="#8D969B"/></g>
    ${sheep(560, 398, 0.9)}${sheep(486, 410, 0.7)}${sheep(36, 520, 0.8)}
    <path d="M-10,760 Q300,700 600,760 T1090,720 L1090,1930 L-10,1930Z" fill="#46A84E"/>
    <path d="M900,744 Q990,720 1090,726" stroke="#2E8B3D" stroke-width="8" fill="none" stroke-dasharray="14 8"/>${sheep(1010, 800, 1.1)}${sheep(950, 860, 0.8)}
    <path d="M-10,1120 Q400,1050 760,1110 T1090,1090 L1090,1930 L-10,1930Z" fill="#379A46"/>
    <path d="M900,1108 Q1000,1086 1090,1098" stroke="#2A7D38" stroke-width="8" fill="none" stroke-dasharray="14 8"/>
    <g opacity="0.92">${bow}</g>
    <path d="M-10,1560 Q540,1520 1090,1560 L1090,1930 L-10,1930Z" fill="#2E8B3D"/>${wall}
    <path d="M-10,1620 Q540,1596 1090,1620 L1090,1930 L-10,1930Z" fill="#267A36"/>
    ${clovers}
    <g transform="translate(884,1800)">${glow(0, -120, 150, '#FFD23F', 0.55, 'b60')}
      <ellipse cy="76" rx="130" ry="18" fill="#0D4A2B" opacity="0.4"/>
      <path d="M-120,-96 C-150,-20 -120,80 0,80 C120,80 150,-20 120,-96Z" fill="url(#pot)"/>
      ${coins}<ellipse cy="-98" rx="128" ry="22" fill="none" stroke="#2B2B33" stroke-width="16"/>
      <path d="M-128,-98 a128,22 0 0 0 256,0" fill="none" stroke="#4A4A56" stroke-width="16"/>
      <ellipse cx="-70" cy="-20" rx="14" ry="40" fill="#fff" opacity="0.12" transform="rotate(14 -70 -20)"/>
      <g fill="#FFD23F" stroke="#C98A04" stroke-width="3"><ellipse cx="-170" cy="78" rx="22" ry="9"/><ellipse cx="-206" cy="96" rx="22" ry="9"/><ellipse cx="150" cy="88" rx="22" ry="9"/><ellipse cx="-150" cy="100" rx="22" ry="9"/></g>
      ${spark(-60, -170, 1.1)}${spark(54, -196, 0.8)}${spark(100, -140, 0.6)}
    </g>`,
  );
};

// ---------- Christmas: the cabin in the snow, the lit tree and the presents ----------
const christmas = () => {
  const r = rng(1225);
  let snow = '';
  for (let i = 0; i < 190; i++) snow += `<circle cx="${f(r() * 1080)}" cy="${f(r() * 1920)}" r="${f(2 + r() * 4.5)}" fill="#fff" opacity="${f(0.45 + r() * 0.55)}"/>`;
  let pines = '';
  for (const [x, h] of [[60, 150], [520, 120], [600, 170], [700, 130], [790, 190], [880, 140], [990, 200], [1060, 150], [130, 110]]) pines += pine(x, 404 + (x % 7) * 3, h, '#0F4D2E', '#EAF3FB');
  const bulbs = ['#FF4D4D', '#FFD23F', '#3DBE6A', '#4FB6FF', '#FF7AC8'];
  const tree = () => {
    let s = `<rect x="964" y="1700" width="52" height="90" fill="#5A3418"/>${glow(990, 1200, 300, '#FFD98A', 0.18, 'b60')}`;
    const tiers = [[620, 800, 96], [730, 960, 136], [880, 1150, 176], [1060, 1370, 216], [1270, 1590, 256], [1480, 1730, 290]];
    tiers.forEach(([top, bot, hw], i) => {
      s += `<path d="M990,${top} L${990 + hw},${bot} Q990,${bot + 34} ${990 - hw},${bot}Z" fill="${i % 2 ? '#0F5C36' : '#12703F'}"/>`;
      s += `<path d="M${990 - hw * 0.8},${bot - 40} Q990,${bot + 10} ${990 + hw * 0.8},${bot - 40}" stroke="#F2C14E" stroke-width="6" fill="none" stroke-dasharray="2 13" stroke-linecap="round"/>`;
      for (let k = 0; k < 4 + i; k++) {
        const t = (k + 0.5) / (4 + i), x = 990 - hw * 0.72 + t * hw * 1.44, y = bot - 24 - Math.sin(t * Math.PI) * -18 - r() * (bot - top) * 0.45, c = pick(r, bulbs);
        s += `${glow(f(x), f(y), 22, c, 0.6, 'b12')}<circle cx="${f(x)}" cy="${f(y)}" r="${k % 2 ? 12 : 8}" fill="${c}"/><circle cx="${f(x - 3)}" cy="${f(y - 3)}" r="3" fill="#fff" opacity="0.8"/>`;
      }
      s += `<path d="M990,${top} L${990 + hw * 0.34},${top + (bot - top) * 0.4} Q990,${top + (bot - top) * 0.26} ${990 - hw * 0.34},${top + (bot - top) * 0.4}Z" fill="#fff" opacity="0.9"/>`;
    });
    s += `${glow(990, 596, 80, '#FFD23F', 0.75)}<path d="M0,-52 L13,-16 L52,-16 L21,7 L32,46 L0,23 L-32,46 L-21,7 L-52,-16 L-13,-16Z" transform="translate(990,600)" fill="#FFD23F" stroke="#E3A008" stroke-width="3"/>`;
    return s;
  };
  const gift = (x, y, w, h, c, rib, rot = 0) => `<g transform="translate(${x},${y}) rotate(${rot})"><rect x="${-w / 2 + 8}" y="${h - 6}" width="${w}" height="14" rx="7" fill="#9DB8D6" opacity="0.6"/><rect x="${-w / 2}" y="0" width="${w}" height="${h}" rx="6" fill="${c}"/><rect x="${-w / 2}" y="0" width="${w}" height="${h}" rx="6" fill="#000" opacity="0.08"/><rect x="${-w / 2 - 8}" y="-26" width="${w + 16}" height="34" rx="6" fill="${c}"/><rect x="-13" y="-26" width="26" height="${h + 26}" fill="${rib}"/><rect x="${-w / 2}" y="${h * 0.45}" width="${w}" height="18" fill="${rib}" opacity="0.9"/><path d="M0,-26 C-40,-76 -70,-40 -8,-26Z M0,-26 C40,-76 70,-40 8,-26Z" fill="${rib}"/><circle cy="-28" r="9" fill="${rib}"/></g>`;
  const snowman = `<g transform="translate(726,1716)"><ellipse cy="112" rx="110" ry="16" fill="#9DB8D6" opacity="0.6"/><circle cy="40" r="78" fill="#fff"/><circle cy="-66" r="54" fill="#fff"/><circle cy="40" r="78" fill="none" stroke="#C9DDF2" stroke-width="4"/><circle cy="-66" r="54" fill="none" stroke="#C9DDF2" stroke-width="4"/>
    <path d="M-52,-36 Q0,-10 52,-36 L52,-18 Q0,8 -52,-18Z" fill="#C81E2D"/><path d="M30,-22 L62,40 L40,48 L16,-12Z" fill="#A5182A"/>
    <g fill="#1B1F26"><circle cx="-18" cy="-80" r="6"/><circle cx="18" cy="-80" r="6"/><circle cy="14" r="7"/><circle cy="44" r="7"/><circle cy="74" r="7"/><rect x="-44" y="-124" width="88" height="14" rx="5"/><rect x="-30" y="-176" width="60" height="56" rx="5"/></g><rect x="-30" y="-136" width="60" height="12" fill="#1E7A46"/>
    <path d="M0,-70 L46,-58 L0,-56Z" fill="#F98A26"/><path d="M-76,24 L-140,-20 M-120,-6 L-138,10 M76,24 L136,-26 M118,-10 L140,6" stroke="#5A3418" stroke-width="7" stroke-linecap="round"/></g>`;
  return wrap(
    grad('sky', [[0, '#06162F'], [0.35, '#103463'], [0.8, '#2C62A3']]) + grad('snow', [[0, '#F4F9FF'], [1, '#C4D9F0']]),
    `${sky()}${stars(25, 90, 420)}
    ${glow(170, 200, 90, '#FFF6D6', 0.4)}<circle cx="170" cy="200" r="46" fill="#FFF6D6"/><circle cx="190" cy="188" r="40" fill="#0A2348"/>
    <path d="M-10,380 Q220,300 470,372 T900,350 Q1000,340 1090,366 L1090,1930 L-10,1930Z" fill="#BCD3EC"/>${pines}
    <g transform="translate(330,340)">
      ${glow(0, 20, 150, '#FFD27A', 0.35, 'b60')}
      <rect x="64" y="-150" width="30" height="62" fill="#6B2A1A"/><rect x="58" y="-156" width="42" height="12" rx="4" fill="#fff"/>
      <g fill="#EAF3FB" opacity="0.8"><circle cx="84" cy="-184" r="16"/><circle cx="104" cy="-218" r="22"/><circle cx="92" cy="-262" r="28"/></g>
      <rect x="-110" y="-50" width="220" height="130" fill="#7A3B1E"/><g stroke="#5A2A14" stroke-width="3"><line x1="-110" y1="-18" x2="110" y2="-18"/><line x1="-110" y1="14" x2="110" y2="14"/><line x1="-110" y1="46" x2="110" y2="46"/></g>
      <path d="M-136,-44 L0,-138 L136,-44Z" fill="#5A2A14"/><path d="M-142,-40 L0,-146 L142,-40 L122,-40 L0,-120 L-122,-40Z" fill="#fff"/>
      <rect x="-84" y="-22" width="52" height="52" fill="#FFD27A"/><rect x="34" y="-22" width="52" height="52" fill="#FFD27A"/><g fill="#5A2A14"><rect x="-60" y="-22" width="4" height="52"/><rect x="-84" y="2" width="52" height="4"/><rect x="58" y="-22" width="4" height="52"/><rect x="34" y="2" width="52" height="4"/></g>
      <rect x="-20" y="4" width="40" height="76" fill="#8E1220"/><circle cy="30" r="14" fill="none" stroke="#1E7A46" stroke-width="7"/><circle cy="18" r="4" fill="#FF4D4D"/>
    </g>
    <path d="M-10,424 Q300,380 560,420 T1090,404 L1090,1930 L-10,1930Z" fill="url(#snow)"/>
    ${lights(-10, 10, 540, 30, 44, 11, bulbs)}${lights(540, 30, 1090, 10, 44, 11, bulbs.slice(2).concat(bulbs.slice(0, 2)))}
    ${tree()}
    <path d="M-10,1580 Q260,1530 520,1572 T1090,1560 L1090,1930 L-10,1930Z" fill="#EAF3FB"/><path d="M-10,1700 Q300,1650 620,1704 T1090,1690 L1090,1930 L-10,1930Z" fill="#F8FBFF"/>
    ${snowman}
    ${gift(150, 1650, 190, 150, '#C81E2D', '#F2C14E', -4)}${gift(372, 1720, 150, 116, '#1E7A46', '#FFFFFF', 5)}${gift(540, 1780, 130, 100, '#F2C14E', '#C81E2D', -6)}${gift(250, 1810, 120, 90, '#2B59C3', '#DDE6F2', 8)}${gift(916, 1790, 150, 110, '#C81E2D', '#FFFFFF', 4)}
    ${snow}`,
  );
};

// ---------- The cover and the closing slide: a wall of lights and torn-off days ----------
const wall = () => {
  const r = rng(2026);
  let dots = '';
  for (let y = 30; y < 1920; y += 60) for (let x = (y / 60) % 2 ? 30 : 60; x < 1080; x += 60) dots += `<path d="M${x},${y - 7} L${x + 2},${y - 2} L${x + 7},${y} L${x + 2},${y + 2} L${x},${y + 7} L${x - 2},${y + 2} L${x - 7},${y} L${x - 2},${y - 2}Z" fill="#fff" opacity="0.05"/>`;
  let bokeh = '';
  for (let i = 0; i < 26; i++) bokeh += `<circle cx="${f(r() * 1080)}" cy="${f(r() * 1500)}" r="${f(24 + r() * 60)}" fill="${pick(r, ['#FFD23F', '#FF7A59', '#FF7AC8', '#6EE7D8', '#fff'])}" opacity="${f(0.05 + r() * 0.1)}" filter="url(#b12)"/>`;
  const papers = [['#F8F4EA', '#D8232F'], ['#1D1429', '#FF8A1F'], ['#FFF0F3', '#E8315B'], ['#FBF1DC', '#C8541A'], ['#FFF3DA', '#E91E8C'], ['#12162B', '#F2C14E'], ['#F1F8E4', '#1E9E4A'], ['#FFF9F0', '#1E7A46'], ['#EAF3FB', '#2B59C3']];
  let pile = '';
  for (let i = 0; i < 30; i++) {
    const [p, b] = papers[i % papers.length], x = f(-40 + r() * 1100), y = f(1590 + r() * 290), s = f(0.9 + r() * 0.6);
    pile += `<g transform="translate(${x},${y}) rotate(${Math.round(r() * 80 - 40)}) scale(${s})"><rect x="-74" y="-84" width="150" height="176" rx="5" fill="#000" opacity="0.25"/><rect x="-78" y="-90" width="150" height="176" rx="5" fill="${p}"/><rect x="-78" y="-90" width="150" height="44" rx="5" fill="${b}"/><path d="M-78,86 l12,-8 l13,8 l12,-8 l13,8 l12,-8 l13,8 l12,-8 l13,8 l12,-8 l13,8 l12,-8 l11,8Z" fill="${p}"/><rect x="-40" y="-20" width="74" height="12" rx="6" fill="${b}" opacity="0.5"/><rect x="-52" y="8" width="98" height="10" rx="5" fill="${b}" opacity="0.28"/><rect x="-30" y="32" width="54" height="10" rx="5" fill="${b}" opacity="0.28"/></g>`;
  }
  const bulbs = ['#FF4D4D', '#FFD23F', '#3DBE6A', '#4FB6FF', '#FF7AC8', '#FF8A1F'];
  return wrap(
    grad('sky', [[0, '#062A30'], [0.5, '#0B4148'], [1, '#05252B']]),
    `${sky()}${dots}${bokeh}
    ${glow(480, 900, 520, '#1FA3A3', 0.25, 'b60')}
    ${lights(-10, 6, 560, 20, 50, 12, bulbs, 14)}${lights(560, 20, 1090, 0, 46, 11, bulbs.slice(3).concat(bulbs.slice(0, 3)), 14)}
    ${confetti(12, 90, ['#FFD23F', '#FF7A59', '#FF7AC8', '#6EE7D8', '#fff'], 120, 1560)}
    <rect y="1640" width="1080" height="280" fill="#041B20" opacity="0.5"/>
    ${pile}`,
  );
};

const SCENES = { july4, halloween, valentine, thanksgiving, diwali, nye, stpatrick, christmas, wall };

export const scene = (key) => {
  if (!SCENES[key]) throw new Error(`holidays: no scene called "${key}" (have ${Object.keys(SCENES).join(', ')})`);
  return SCENES[key]();
};
