// The sleeve art for the Music Genre series: one drawing per genre, each an
// inline SVG the size of the slide (1080x1920) that sits behind the
// tracklist. All original drawings, no logos or real artwork.
//
// TikTok's safe box is x 72–900, y 160–1520 and the tracklist fills it, so
// a scene keeps its real art in three places: the top band (y under 150),
// the right strip (x over 915; the record slides out of the sleeve there
// between y 720 and 1280, so stay above or below that) and the bottom
// band (y over 1535).

// A small seeded random, so a scene draws the same way every time.
const rng = (seed) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};
const f = (n) => Math.round(n * 10) / 10;

const svg = (body) => `<svg class="scene" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;

// A slice of light on a record, between two angles (degrees).
const wedge = (r, a1, a2) => {
  const p = (a) => `${f(r * Math.cos(a * Math.PI / 180))} ${f(r * Math.sin(a * Math.PI / 180))}`;
  return `<path d="M0 0L${p(a1)}A${r} ${r} 0 0 1 ${p(a2)}Z" fill="#fff" opacity=".1"/>`;
};

// A vinyl record: grooves, two slices of light and a label in the color
// given (a CSS color, so `var(--accent)` works).
export const record = (cx, cy, r, label = 'var(--accent)', ink = 'var(--accent2)') => `<g transform="translate(${cx} ${cy})">
<circle r="${r}" fill="#08080a"/>
<circle r="${r - 3}" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="2"/>
${[0.93, 0.87, 0.81, 0.75, 0.69, 0.63, 0.57, 0.51, 0.45].map((k) => `<circle r="${f(r * k)}" fill="none" stroke="#fff" stroke-opacity="${k > 0.7 ? 0.09 : 0.06}" stroke-width="${k === 0.69 ? 4 : 1.5}"/>`).join('')}
${wedge(r * 0.97, 200, 222)}${wedge(r * 0.97, 20, 42)}${wedge(r * 0.97, 228, 233)}${wedge(r * 0.97, 48, 53)}
<circle r="${f(r * 0.37)}" style="fill:${label}"/>
<circle r="${f(r * 0.31)}" fill="none" style="stroke:${ink}" stroke-width="${f(r * 0.012)}" opacity=".8"/>
<rect x="${f(-r * 0.2)}" y="${f(-r * 0.22)}" width="${f(r * 0.4)}" height="${f(r * 0.045)}" rx="${f(r * 0.02)}" style="fill:${ink}"/>
<rect x="${f(-r * 0.14)}" y="${f(-r * 0.15)}" width="${f(r * 0.28)}" height="${f(r * 0.022)}" rx="${f(r * 0.011)}" style="fill:${ink}" opacity=".7"/>
<rect x="${f(-r * 0.16)}" y="${f(r * 0.14)}" width="${f(r * 0.32)}" height="${f(r * 0.022)}" rx="${f(r * 0.011)}" style="fill:${ink}" opacity=".7"/>
<rect x="${f(-r * 0.1)}" y="${f(r * 0.19)}" width="${f(r * 0.2)}" height="${f(r * 0.022)}" rx="${f(r * 0.011)}" style="fill:${ink}" opacity=".5"/>
<circle r="${f(r * 0.04)}" fill="#08080a"/>
</g>`;

// A four-point sparkle.
const sparkle = (x, y, s, fill = '#fff', o = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-10Q1.2-1.2 10 0Q1.2 1.2 0 10Q-1.2 1.2-10 0Q-1.2-1.2 0-10Z" fill="${fill}" opacity="${o}"/>`;

// A heart, about 20 wide at scale 1, centered.
const heart = (x, y, s, fill, extra = '') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 9C-14-1-10-11-4.6-11C-1.8-11 0-8.8 0-7C0-8.8 1.8-11 4.6-11C10-11 14-1 0 9Z" fill="${fill}" ${extra}/>`;

// Dots scattered in a box.
const dots = (seed, n, x0, y0, x1, y1, fill, rmin = 1, rmax = 3, o = 0.8) => {
  const r = rng(seed);
  let s = '';
  for (let i = 0; i < n; i++) s += `<circle cx="${f(x0 + r() * (x1 - x0))}" cy="${f(y0 + r() * (y1 - y0))}" r="${f(rmin + r() * (rmax - rmin))}" fill="${fill}" opacity="${f(o * (0.4 + r() * 0.6))}"/>`;
  return s;
};

// Points along a sagging string from (x0,y0) to (x1,y1).
const sag = (x0, y0, x1, y1, drop, n) => Array.from({ length: n }, (_, i) => {
  const t = (i + 0.5) / n;
  return [f(x0 + (x1 - x0) * t), f(y0 + (y1 - y0) * t + drop * 4 * t * (1 - t))];
});
const sagPath = (x0, y0, x1, y1, drop) => `M${x0} ${y0}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + drop * 2} ${x1} ${y1}`;

// ---------- Country: a honky-tonk at dusk ----------
const country = () => {
  const bulbs = ['#FFC24B', '#FF5D8F', '#7BE0D6', '#FFF2C9'];
  const string = (x0, y0, x1, y1, drop, n, k) => `<path d="${sagPath(x0, y0, x1, y1, drop)}" fill="none" stroke="#1a0b14" stroke-width="4"/>` +
    sag(x0, y0, x1, y1, drop, n).map(([x, y], i) => `<circle cx="${x}" cy="${y + 12}" r="26" fill="${bulbs[(i + k) % 4]}" opacity=".18"/><rect x="${x - 5}" y="${y - 2}" width="10" height="9" fill="#1a0b14"/><ellipse cx="${x}" cy="${y + 16}" rx="9" ry="12" fill="${bulbs[(i + k) % 4]}"/>`).join('');
  const cactus = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0V-250a22 22 0 0 1 44 0V0Z" fill="#17402f"/><path d="M-22-110h-36a26 26 0 0 1-26-26v-50a15 15 0 0 1 30 0v38a8 8 0 0 0 8 8h24Z" fill="#17402f"/><path d="M22-150h30a8 8 0 0 0 8-8v-52a15 15 0 0 1 30 0v64a26 26 0 0 1-26 26h-42Z" fill="#17402f"/><path d="M-8-255V0M8-255V0M-70-186v46M75-210v54" stroke="#2f6b4c" stroke-width="3" fill="none"/></g>`;
  return svg(`<defs><radialGradient id="cSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFD27A"/><stop offset=".6" stop-color="#FF7A3C" stop-opacity=".7"/><stop offset="1" stop-color="#FF7A3C" stop-opacity="0"/></radialGradient>
<filter id="cGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter></defs>
${dots(11, 70, 0, 0, 1080, 900, '#FFF2C9', 1, 3, 0.8)}
<circle cx="992" cy="330" r="150" fill="#FFF2C9" opacity=".08"/><circle cx="992" cy="330" r="62" fill="#FFF2C9"/><circle cx="1014" cy="312" r="54" fill="#3a1650"/>
${string(-20, 20, 560, 40, 46, 7, 0)}${string(560, 40, 1100, 10, 52, 7, 2)}
<circle cx="560" cy="1700" r="330" fill="url(#cSun)"/>
<path d="M0 1700V1640l90-8 30-50h150l34 44 120 6 40-70h170l30 60 150 10 50-46h130l40 54 56 4v96Z" fill="#4a1c3f"/>
<path d="M0 1720h1080v200H0Z" fill="#1a0b14"/>
<path d="M-10 1920V1600h30v-44h120v-30h120v30h100v44h30v320Z" fill="#2a1220"/>
<path d="M-10 1600h400v14H-10Z" fill="#3d1b2c"/>
<rect x="236" y="1650" width="110" height="96" rx="4" fill="#FFC24B"/><path d="M236 1698h110M291 1650v96" stroke="#2a1220" stroke-width="6"/>
<rect x="250" y="1790" width="44" height="84" fill="#5a2a22"/><rect x="296" y="1790" width="44" height="84" fill="#5a2a22"/><path d="M256 1800h32M256 1814h32M256 1828h32M302 1800h32M302 1814h32M302 1828h32" stroke="#2a1220" stroke-width="4"/>
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
<g filter="url(#cGlow)" stroke="#FF5D8F" stroke-width="14" opacity=".9"><path d="M70 1640h66v96c0 14 8 22 22 26l44 14c12 4 18 12 18 22v16H70v-22l10-12Z"/></g>
<path d="M70 1640h66v96c0 14 8 22 22 26l44 14c12 4 18 12 18 22v16H70v-22l10-12Z" stroke="#FFD6E4" stroke-width="6"/>
<path d="M82 1668c18 10 30 10 44 0M70 1814h150" stroke="#FFC24B" stroke-width="5"/>
<path d="M176 1576l8 18 20 2-15 13 5 20-18-11-18 11 5-20-15-13 20-2Z" stroke="#FFC24B" stroke-width="5"/>
</g>
<g transform="translate(430 1750)"><path d="M0 60V20l40-6 40-50h110l34 50h110a16 16 0 0 1 16 16v30Z" fill="#0f0610"/><path d="M92 6l28-34h64l22 34Z" fill="#FF9A4A" opacity=".55"/><circle cx="78" cy="66" r="34" fill="#0f0610"/><circle cx="78" cy="66" r="15" fill="#4a1c3f"/><circle cx="282" cy="66" r="34" fill="#0f0610"/><circle cx="282" cy="66" r="15" fill="#4a1c3f"/><path d="M350 30l120 24v20l-120-26Z" fill="#FFE9A8" opacity=".35"/><circle cx="346" cy="36" r="7" fill="#FFE9A8"/></g>
${cactus(960, 1870, 1.1)}${cactus(836, 1800, 0.5)}
<g fill="#3d1b2c"><path d="M-10 1846h1100v12H-10ZM-10 1880h1100v12H-10Z"/>${[40, 220, 400, 580, 760, 940].map((x) => `<path d="M${x} 1826l10-12 10 12v94h-20Z"/>`).join('')}</g>`);
};

// ---------- Hip-hop: a boombox against a painted wall ----------
const hiphop = () => {
  let bricks = '';
  for (let row = 0; row < 40; row++) for (let col = -1; col < 9; col++) bricks += `<rect x="${col * 136 + (row % 2 ? 68 : 0)}" y="${row * 48}" width="130" height="42" rx="3"/>`;
  const chain = (pts) => pts.map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${i % 2 ? 9 : 16}" ry="${i % 2 ? 16 : 9}" fill="none" stroke="#FFC53D" stroke-width="6"/><ellipse cx="${x - 2}" cy="${y - 2}" rx="${i % 2 ? 9 : 16}" ry="${i % 2 ? 16 : 9}" fill="none" stroke="#FFF0B0" stroke-width="1.5" opacity=".8"/>`).join('');
  const can = (x, y, s, c, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><rect x="-34" y="-150" width="68" height="150" rx="8" fill="${c}"/><rect x="-34" y="-110" width="68" height="46" fill="#fff" opacity=".85"/><rect x="-34" y="-150" width="14" height="150" rx="6" fill="#fff" opacity=".22"/><path d="M-30-150q30-34 60 0Z" fill="#c9c9c9"/><rect x="-12" y="-184" width="24" height="20" rx="4" fill="#f2f2f2"/><rect x="10" y="-178" width="8" height="6" fill="#222"/></g>`;
  const speaker = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#0c0c0c"/><circle cx="${x}" cy="${y}" r="${r - 8}" fill="none" stroke="#FFC53D" stroke-width="5"/><circle cx="${x}" cy="${y}" r="${r * 0.66}" fill="#1d1d1d"/><circle cx="${x}" cy="${y}" r="${r * 0.3}" fill="#3a3a3a"/><circle cx="${x - r * 0.1}" cy="${y - r * 0.1}" r="${r * 0.12}" fill="#777"/>${[0, 60, 120, 180, 240, 300].map((a) => `<circle cx="${f(x + (r - 8) * Math.cos(a * Math.PI / 180))}" cy="${f(y + (r - 8) * Math.sin(a * Math.PI / 180))}" r="4" fill="#111"/>`).join('')}`;
  const drip = (x, y, w, h, c) => `<path d="M${x} ${y}h${w}v${h}a${w / 2} ${w / 2} 0 0 1-${w} 0Z" fill="${c}"/>`;
  return svg(`<g fill="#fff" opacity=".045">${bricks}</g>
<g opacity=".9">${chain(sag(-30, -10, 640, 0, 62, 17))}${chain(sag(640, 0, 1110, -20, 56, 12))}</g>
<g transform="translate(990 210)"><path d="M0-230V-70" stroke="#111" stroke-width="8"/><rect x="-22" y="-80" width="44" height="150" rx="10" fill="#2a2a2a"/><rect x="-22" y="-80" width="44" height="26" fill="#FFC53D"/><circle cy="110" r="56" fill="#9a9a9a"/><path d="M-56 110h112M-44 76h88M-44 144h88M0 54v112M-30 62v96M30 62v96" stroke="#555" stroke-width="3"/><rect x="-60" y="62" width="120" height="14" rx="7" fill="#FFC53D"/></g>
<path d="M0 1560h1080v360H0Z" fill="#0a0a0a" opacity=".75"/>
<path d="M0 1560q60-18 130 0t150-6 170 8 190-10 200 8 240-4v18H0Z" fill="#E8342A"/>
${drip(96, 1566, 22, 70, '#E8342A')}${drip(300, 1562, 16, 40, '#E8342A')}${drip(560, 1566, 26, 96, '#E8342A')}${drip(846, 1560, 18, 54, '#E8342A')}${drip(1010, 1562, 22, 82, '#E8342A')}
<g transform="translate(70 1640)">
<path d="M90 0V-40a26 26 0 0 1 26-26h308a26 26 0 0 1 26 26V0" fill="none" stroke="#8a8a8a" stroke-width="16"/>
<path d="M470-10l70-110" stroke="#bdbdbd" stroke-width="6" stroke-linecap="round"/><circle cx="540" cy="-120" r="7" fill="#FFC53D"/>
<rect width="540" height="270" rx="22" fill="#b9b9b9"/><rect x="8" y="8" width="524" height="254" rx="16" fill="#262626"/>
<rect x="8" y="8" width="524" height="46" rx="16" fill="#3a3a3a"/>
${[40, 76, 112, 148].map((x) => `<rect x="${x}" y="18" width="26" height="24" rx="4" fill="#d8d8d8"/>`).join('')}
<rect x="300" y="20" width="200" height="22" rx="4" fill="#111"/><rect x="300" y="20" width="200" height="22" rx="4" fill="none" stroke="#FFC53D" stroke-width="2"/><path d="M372 20v22" stroke="#E8342A" stroke-width="4"/>
${speaker(110, 160, 84)}${speaker(430, 160, 84)}
<rect x="206" y="84" width="128" height="88" rx="8" fill="#0c0c0c"/><rect x="216" y="94" width="108" height="56" rx="6" fill="#d8c9a8"/><circle cx="246" cy="122" r="14" fill="#262626"/><circle cx="294" cy="122" r="14" fill="#262626"/><circle cx="246" cy="122" r="5" fill="#d8c9a8"/><circle cx="294" cy="122" r="5" fill="#d8c9a8"/>
${[212, 238, 264, 290, 316].map((x, i) => `<rect x="${x}" y="190" width="20" height="34" rx="3" fill="${i === 2 ? '#E8342A' : '#d8d8d8'}"/>`).join('')}
</g>
${can(720, 1900, 1.15, '#E8342A', -6)}${can(820, 1904, 1, '#FFC53D', 4)}${can(960, 1930, 1.2, '#2D7BFF', 96)}
${dots(7, 40, 640, 1580, 780, 1700, '#E8342A', 2, 6, 0.9)}
<g fill="none" stroke="#FFC53D" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"><path d="M920 1640l60-30v60l60-34"/><path d="M1016 1616l28 18-34 14"/></g>`);
};

// ---------- Pop: a glitter stage ----------
const pop = () => {
  const beads = (pts, cols) => pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="15" fill="${cols[i % cols.length]}"/><circle cx="${x - 5}" cy="${y - 5}" r="4" fill="#fff" opacity=".8"/>`).join('');
  const C = ['#FFF06A', '#FF5FA8', '#7CF5FF', '#fff', '#B58CFF', '#FF9A5C'];
  let tiles = '';
  for (let i = -5; i <= 5; i++) tiles += `<path d="M${i * 22}-110V110M-110 ${i * 22}H110" stroke="#5b3fa8" stroke-width="2"/>`;
  const r = rng(31);
  let confetti = '';
  for (let i = 0; i < 46; i++) confetti += `<rect x="${f(r() * 1080)}" y="${f(1540 + r() * 380)}" width="18" height="9" rx="2" fill="${C[i % 6]}" transform="rotate(${f(r() * 180)} ${f(r() * 1080)} ${f(1540 + r() * 380)})" opacity=".9"/>`;
  return svg(`<defs><clipPath id="pBall"><circle r="96"/></clipPath><linearGradient id="pBeam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
<path d="${sagPath(-20, 20, 470, 30, 44)}" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>${beads(sag(-20, 20, 470, 30, 44, 13), C)}
<path d="${sagPath(470, 30, 900, 10, 50)}" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>${beads(sag(470, 30, 900, 10, 50, 12), ['#7CF5FF', '#fff', '#FF5FA8', '#FFF06A'])}
<g transform="translate(990 250)"><path d="M0-260V-96" stroke="#fff" stroke-width="5"/><circle r="150" fill="#fff" opacity=".12"/><circle r="96" fill="#d9d2ff"/><g clip-path="url(#pBall)">${tiles}<path d="M-96-96h90v70h-90Z" fill="#fff" opacity=".55"/><path d="M-10 20h60v60h-60Z" fill="#FF5FA8" opacity=".35"/><path d="M30-70h50v44h-50Z" fill="#7CF5FF" opacity=".5"/><circle r="96" fill="none" stroke="#5b3fa8" stroke-width="6"/></g></g>
${sparkle(900, 150, 4, '#fff')}${sparkle(1040, 420, 3, '#FFF06A')}${sparkle(940, 520, 5, '#fff')}${sparkle(1020, 640, 2.4, '#7CF5FF')}${sparkle(40, 600, 3, '#fff', 0.8)}${sparkle(30, 1100, 2.4, '#FFF06A', 0.9)}
<path d="M120 1920L260 1500h120L330 1920Z" fill="url(#pBeam)" opacity=".5"/><path d="M700 1920L640 1500h130L900 1920Z" fill="url(#pBeam)" opacity=".5"/>
<ellipse cx="540" cy="1960" rx="760" ry="250" fill="#3b1a8a"/><ellipse cx="540" cy="1960" rx="760" ry="250" fill="none" stroke="#FFF06A" stroke-width="10"/><ellipse cx="540" cy="1990" rx="700" ry="230" fill="#5a2bc0" opacity=".7"/>
${[...Array(15)].map((_, i) => { const a = Math.PI * (1.08 + 0.84 * i / 14); return `<circle cx="${f(540 + 760 * Math.cos(a))}" cy="${f(1960 + 250 * Math.sin(a))}" r="11" fill="#fff"/>`; }).join('')}
${confetti}
<g transform="translate(210 1900) rotate(-8)"><rect x="-7" y="-250" width="14" height="260" rx="5" fill="#f4f0ff"/><rect x="-22" y="-306" width="44" height="74" rx="14" fill="#FF5FA8"/><circle cy="-330" r="44" fill="#FFF06A"/><path d="M-44-330h88M-36-354h72M-36-306h72M0-374v88M-24-366v72M24-366v72" stroke="#d1a600" stroke-width="3"/><rect x="-28" y="-300" width="56" height="12" rx="6" fill="#fff"/></g>
<g transform="translate(740 1730) rotate(6)">${heart(-84, 0, 8.4, '#2a0d52')}${heart(84, 0, 8.4, '#2a0d52')}${heart(-84, -2, 6.6, '#FF5FA8')}${heart(84, -2, 6.6, '#FF5FA8')}<path d="M-26-40q26-20 52 0" fill="none" stroke="#2a0d52" stroke-width="12" stroke-linecap="round"/><path d="M-120-52l32-10M120-52l-32-10" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/></g>
${heart(480, 1640, 4.2, '#fff', 'opacity=".9"')}${heart(560, 1740, 2.6, '#FFF06A')}${heart(980, 1600, 3.4, '#FF5FA8')}${heart(60, 1610, 3, '#7CF5FF')}
${sparkle(400, 1760, 4, '#fff')}${sparkle(930, 1830, 5, '#FFF06A')}${sparkle(620, 1600, 3, '#fff')}`);
};

// ---------- Metal: amp stacks and the pit ----------
const metal = () => {
  const amp = (x, y) => `<g transform="translate(${x} ${y})">
<rect x="6" y="-84" width="288" height="84" rx="6" fill="#111"/><rect x="14" y="-76" width="272" height="68" fill="#1c1c1f"/><rect x="14" y="-40" width="272" height="32" fill="#c8c8cc"/>${[40, 78, 116, 154, 192, 230, 262].map((k) => `<circle cx="${k}" cy="-24" r="9" fill="#111"/><path d="M${k}-24v-8" stroke="#E01E2B" stroke-width="3"/>`).join('')}<rect x="30" y="-68" width="90" height="16" fill="#E01E2B"/>
${[0, 330].map((dy) => `<rect y="${dy}" width="300" height="324" rx="8" fill="#111"/><rect x="12" y="${dy + 12}" width="276" height="300" fill="#1c1c1f"/><path d="${[...Array(12)].map((_, i) => `M12 ${dy + 12 + i * 25}h276`).join('')}" stroke="#2c2c31" stroke-width="2"/>${[[82, 86], [218, 86], [82, 238], [218, 238]].map(([cx, cy]) => `<circle cx="${cx}" cy="${dy + cy}" r="60" fill="#0a0a0b"/><circle cx="${cx}" cy="${dy + cy}" r="60" fill="none" stroke="#3a3a40" stroke-width="5"/><circle cx="${cx}" cy="${dy + cy}" r="36" fill="#18181b"/><circle cx="${cx}" cy="${dy + cy}" r="15" fill="#2c2c31"/>`).join('')}${[[6, 6], [294, 6], [6, 318], [294, 318]].map(([cx, cy]) => `<path d="M${cx - 10} ${dy + cy - 10}h20v20h-20Z" fill="#8a8a90"/>`).join('')}`).join('')}</g>`;
  const horns = (x, y, s, rot) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" fill="#050505"><path d="M-22 60h44l10 260h-64Z"/><rect x="-34" y="0" width="68" height="70" rx="20"/><rect x="-34" y="-74" width="19" height="96" rx="9.5"/><rect x="15" y="-62" width="19" height="84" rx="9.5"/><rect x="-18" y="24" width="44" height="18" rx="9" fill="#1c1c1f"/></g>`;
  const bolt = (x, y, s, o = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M20 0L-14 62h20L-12 130L34 52H12L36 0Z" fill="#fff" opacity="${o}"/>`;
  return svg(`<defs><radialGradient id="mFire" cx=".5" cy="1" r=".9"><stop offset="0" stop-color="#FF6A1F"/><stop offset=".4" stop-color="#E01E2B" stop-opacity=".8"/><stop offset="1" stop-color="#E01E2B" stop-opacity="0"/></radialGradient></defs>
<g fill="#8a8a90">${[...Array(19)].map((_, i) => `<path d="M${i * 60 - 30} 0l30 92 30-92Z"/><path d="M${i * 60 - 30} 0l30 92V0Z" fill="#d6d6da"/>`).join('')}</g><rect width="1080" height="18" fill="#2c2c31"/>
<g fill="none" stroke="#8a8a90" stroke-width="7">${[...Array(13)].map((_, i) => `<ellipse cx="${990 + (i % 2 ? 0 : 0)}" cy="${120 + i * 44}" rx="${i % 2 ? 9 : 16}" ry="${i % 2 ? 26 : 26}"/>`).join('')}</g>
<path d="M968 690h44l-22 40Z" fill="#d6d6da"/>
${bolt(930, 150, 1.6, 0.9)}${bolt(1024, 400, 1, 0.6)}${bolt(20, 520, 0.9, 0.35)}
<rect y="1380" width="1080" height="540" fill="url(#mFire)"/>
${amp(-70, 1280)}${amp(850, 1280)}
<g fill="#FF8A1F" opacity=".9"><path d="M300 1920q-30-90 20-150q0 60 40 80q-10-90 60-150q-10 80 40 120q10-50 40-70q0 90 30 170Z"/><path d="M560 1920q-20-110 40-190q-4 70 36 100q0-70 50-110q-10 90 40 130q10-40 30-56q4 70 20 126Z" fill="#FFB02E"/></g>
${horns(250, 1700, 1, -8)}${horns(420, 1760, 0.8, 6)}${horns(560, 1690, 1.05, -2)}${horns(700, 1770, 0.82, 10)}${horns(820, 1710, 0.95, -6)}${horns(130, 1790, 0.75, 4)}${horns(960, 1800, 0.78, 8)}`);
};

// ---------- Indie: the record crate in the bedroom ----------
const indie = () => {
  const leaf = (x, y, s, rot, c) => `<path transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" d="M0 0C-24-14-26-46 0-66C26-46 24-14 0 0Z" fill="${c}"/><path transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" d="M0 0V-60" stroke="#1f3327" stroke-width="2" fill="none"/>`;
  const vine = (x, len, seed) => { const r = rng(seed); let s = `<path d="M${x} 90q${20 * (r() - 0.5)} ${len / 2} 0 ${len}" stroke="#35593f" stroke-width="5" fill="none"/>`; for (let y = 120; y < 90 + len; y += 46) s += leaf(x + (r() - 0.5) * 12, y, 0.75 + r() * 0.3, (r() > 0.5 ? 1 : -1) * (100 + r() * 40), r() > 0.5 ? '#4f8a5b' : '#6aa56f'); return s; };
  const bulb = (pts) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y + 12}" r="24" fill="#FFD98A" opacity=".2"/><circle cx="${x}" cy="${y + 12}" r="8" fill="#FFE9B8"/>`).join('');
  const polaroid = (x, y, rot, c, inner) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-58" y="-68" width="116" height="136" fill="#f6efe0"/><rect x="-48" y="-58" width="96" height="92" fill="${c}"/>${inner}<rect x="-26" y="-80" width="52" height="22" fill="#E8B84A" opacity=".8"/></g>`;
  const spines = ['#C8553D', '#E8B84A', '#f6efe0', '#3F6F8F', '#C8553D', '#8FB39A', '#2c3a2f', '#E8B84A', '#f6efe0', '#B86A8A', '#3F6F8F'];
  return svg(`<defs><pattern id="iGrain" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#fff" opacity=".05"/><circle cx="5.5" cy="5" r=".8" fill="#000" opacity=".08"/></pattern></defs>
<rect width="1080" height="1920" fill="url(#iGrain)"/>
<path d="${sagPath(-20, 30, 480, 20, 40)}" stroke="#1f3327" stroke-width="3" fill="none"/>${bulb(sag(-20, 30, 480, 20, 40, 8))}
<path d="${sagPath(480, 20, 900, 40, 36)}" stroke="#1f3327" stroke-width="3" fill="none"/>${bulb(sag(480, 20, 900, 40, 36, 7))}
<path d="M990-10V30M940 40l50-50 50 50" stroke="#d9c7a3" stroke-width="4" fill="none"/>
${vine(940, 520, 3)}${vine(1040, 430, 5)}${vine(990, 610, 8)}${vine(905, 300, 9)}
<path d="M924 36h132l-14 70h-104Z" fill="#C8553D"/><rect x="916" y="28" width="148" height="18" rx="5" fill="#a8432f"/>
<rect y="1700" width="1080" height="220" fill="#22342a"/><rect y="1700" width="1080" height="12" fill="#3d5a47"/>
${polaroid(120, 1620, -7, '#3F6F8F', '<circle cx="14" cy="-26" r="16" fill="#FFE9B8"/><path d="M-48 34l30-40 24 26 18-16 24 30Z" fill="#22342a"/>')}
${polaroid(262, 1606, 5, '#C8553D', '<path d="M-48 34q48-60 96 0Z" fill="#E8B84A"/><circle cx="0" cy="-20" r="14" fill="#f6efe0"/>')}
<g transform="translate(60 1700)">
${spines.map((c, i) => `<rect x="${20 + i * 30}" y="${-34 - (i * 7) % 18}" width="26" height="150" fill="${c}"/><rect x="${20 + i * 30}" y="${-34 - (i * 7) % 18}" width="6" height="150" fill="#000" opacity=".15"/>`).join('')}
<circle cx="200" cy="-20" r="74" fill="#08080a"/><circle cx="200" cy="-20" r="56" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="2"/><circle cx="200" cy="-20" r="24" fill="#E8B84A"/><circle cx="200" cy="-20" r="4" fill="#08080a"/>
<rect y="60" width="380" height="150" fill="#b98a55"/><rect y="60" width="380" height="14" fill="#d6a971"/><path d="M0 110h380M0 160h380" stroke="#8a6238" stroke-width="5"/><rect x="130" y="90" width="120" height="34" rx="17" fill="#22342a"/>${[10, 370].map((x) => `<rect x="${x - 8}" y="60" width="16" height="150" fill="#8a6238"/>`).join('')}
</g>
<g transform="translate(480 1760) rotate(-5)"><rect width="230" height="140" rx="12" fill="#f6efe0"/><rect x="14" y="14" width="202" height="76" rx="8" fill="#E8B84A"/><rect x="30" y="26" width="170" height="18" fill="#f6efe0"/><rect x="50" y="52" width="130" height="30" rx="15" fill="#22342a"/><circle cx="76" cy="67" r="11" fill="#f6efe0"/><circle cx="154" cy="67" r="11" fill="#f6efe0"/><path d="M40 140l14-34h122l14 34Z" fill="#d9c7a3"/><path d="M36 32h90" stroke="#22342a" stroke-width="3"/></g>
<g transform="translate(900 1920)"><path d="M-86-150h172l-22 150h-128Z" fill="#C8553D"/><rect x="-98" y="-170" width="196" height="30" rx="8" fill="#a8432f"/>
<path d="M0-170q-10-90-70-150M0-170q4-110 50-200M0-170q-40-60-130-70M0-170q50-50 130-60" stroke="#35593f" stroke-width="7" fill="none"/>
${leaf(-74, -318, 2.2, -30, '#4f8a5b')}${leaf(54, -366, 2.5, 18, '#6aa56f')}${leaf(-134, -238, 2, -74, '#6aa56f')}${leaf(134, -228, 2.1, 70, '#4f8a5b')}</g>
<g transform="translate(748 1700)"><path d="M0 0h84v70a24 24 0 0 1-24 24h-36a24 24 0 0 1-24-24Z" fill="#f6efe0"/><path d="M84 18h14a18 18 0 0 1 0 36h-14" stroke="#f6efe0" stroke-width="10" fill="none"/><path d="M0 14h84" stroke="#8FB39A" stroke-width="8"/><path d="M26-14q-10-16 0-30M52-14q-10-16 0-30" stroke="#f6efe0" stroke-width="4" fill="none" opacity=".5"/></g>`);
};

// ---------- EDM: the main stage at the drop ----------
const edm = () => {
  const lasers = (x, y, a0, a1, n, c, len = 2400, o = 0.38) => [...Array(n)].map((_, i) => { const a = (a0 + (a1 - a0) * i / (n - 1)) * Math.PI / 180; return `<path d="M${x} ${y}L${f(x + len * Math.cos(a))} ${f(y + len * Math.sin(a))}" stroke="${c}" stroke-width="${i % 2 ? 3 : 6}" opacity="${f(o * (i % 2 ? 1 : 0.55))}"/>`; }).join('');
  const hand = (x, y, s, rot) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" fill="#04040c"><path d="M-22 40h44l12 280h-68Z"/><ellipse cy="14" rx="36" ry="40"/>${[[-30, -6], [-12, -3], [6, 0], [24, 8]].map(([dx, a], i) => `<rect x="${dx - 8}" y="${-78 + Math.abs(i - 1.3) * 10}" width="16" height="70" rx="8" transform="rotate(${a * 3} ${dx} 0)"/>`).join('')}<rect x="-58" y="-6" width="34" height="16" rx="8" transform="rotate(30 -40 0)"/></g>`;
  const array = (x, y) => [...Array(7)].map((_, i) => `<g transform="translate(${x + i * i * 1.6} ${y + i * 60}) rotate(${-i * 3.2})"><rect x="-70" y="0" width="140" height="54" rx="6" fill="#0c0d24"/><rect x="-62" y="7" width="124" height="40" rx="3" fill="#191b44"/><circle cx="-34" cy="27" r="14" fill="#04040c"/><circle cx="34" cy="27" r="14" fill="#04040c"/><rect x="-8" y="12" width="16" height="30" fill="#04040c"/></g>`).join('');
  return svg(`<defs><radialGradient id="eHalo" cx=".5" cy=".5" r=".5"><stop offset=".55" stop-color="#FF2BD6" stop-opacity="0"/><stop offset=".8" stop-color="#FF2BD6" stop-opacity=".9"/><stop offset="1" stop-color="#FF2BD6" stop-opacity="0"/></radialGradient><linearGradient id="eFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#19E3FF" stop-opacity=".5"/><stop offset="1" stop-color="#19E3FF" stop-opacity="0"/></linearGradient></defs>
${lasers(160, -30, 20, 110, 9, '#19E3FF')}${lasers(900, -30, 70, 160, 9, '#FF2BD6')}
<rect x="0" y="0" width="1080" height="34" fill="#0c0d24"/>${[...Array(18)].map((_, i) => `<path d="M${i * 60} 0l30 34 30-34" stroke="#2a2d6e" stroke-width="5" fill="none"/>`).join('')}
${[160, 900].map((x) => `<rect x="${x - 34}" y="24" width="68" height="50" rx="8" fill="#191b44"/><circle cx="${x}" cy="78" r="26" fill="#fff"/><circle cx="${x}" cy="78" r="60" fill="#fff" opacity=".18"/>`).join('')}
<path d="M990 34V110" stroke="#2a2d6e" stroke-width="8"/>${array(990, 110)}
<circle cx="540" cy="1740" r="330" fill="url(#eHalo)"/><circle cx="540" cy="1740" r="262" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/>
<rect y="1540" width="1080" height="380" fill="url(#eFloor)" opacity=".4"/>
${lasers(540, 1700, 196, 344, 11, '#B6FF3C', 620, 0.6)}
<g transform="translate(540 1700)">
<path d="M-300 0h600l40 240h-680Z" fill="#0c0d24"/><path d="M-300 0h600l6 36h-612Z" fill="#191b44"/>
${[...Array(12)].map((_, i) => `<rect x="${-276 + i * 47}" y="${70 + (i * 37) % 60}" width="34" height="${150 - (i * 37) % 60}" fill="${i % 3 ? '#19E3FF' : '#FF2BD6'}" opacity=".85"/>`).join('')}
<rect x="-270" y="-34" width="210" height="34" rx="6" fill="#23265c"/><ellipse cx="-165" cy="-36" rx="84" ry="20" fill="#04040c"/><ellipse cx="-165" cy="-36" rx="30" ry="7" fill="#19E3FF"/>
<rect x="60" y="-34" width="210" height="34" rx="6" fill="#23265c"/><ellipse cx="165" cy="-36" rx="84" ry="20" fill="#04040c"/><ellipse cx="165" cy="-36" rx="30" ry="7" fill="#FF2BD6"/>
<rect x="-50" y="-44" width="100" height="44" rx="6" fill="#2f3380"/>${[-30, -10, 10, 30].map((x) => `<rect x="${x - 4}" y="-58" width="8" height="26" rx="3" fill="#fff"/>`).join('')}
</g>
${dots(4, 60, 0, 1540, 1080, 1800, '#fff', 2, 5, 0.9)}
${hand(110, 1760, 1, -10)}${hand(270, 1820, 0.8, 8)}${hand(430, 1840, 0.9, -4)}${hand(650, 1836, 0.86, 6)}${hand(820, 1800, 0.95, -8)}${hand(980, 1770, 1.05, 10)}`);
};

// ---------- K-pop: the lightstick ocean ----------
const kpop = () => {
  const r = rng(19);
  const C = ['#8AF3FF', '#FF8AD8', '#fff', '#C9A7FF', '#B8FFD9'];
  const rows = [[1600, 0.55, 22, 0.55], [1680, 0.75, 17, 0.75], [1780, 1, 13, 0.95], [1900, 1.4, 9, 1]];
  let sticks = '';
  rows.forEach(([y, s, n, o], k) => {
    for (let i = 0; i < n; i++) {
      const x = f((i + 0.5 + (r() - 0.5) * 0.5) * 1080 / n);
      const c = C[Math.floor(r() * C.length)];
      sticks += `<g transform="translate(${x} ${f(y + r() * 40)}) rotate(${f((r() - 0.5) * 30)}) scale(${s})" opacity="${o}"><circle cy="-40" r="64" fill="${c}" opacity=".22"/><rect x="-7" y="0" width="14" height="150" rx="7" fill="#f4f0ff"/><rect x="-12" y="-8" width="24" height="18" rx="5" fill="#d9d2ff"/><circle cy="-40" r="36" fill="${c}"/><circle cy="-40" r="36" fill="none" stroke="#fff" stroke-width="4" opacity=".8"/>${k % 2 ? heart(0, -40, 1.6, '#fff', 'opacity=".9"') : sparkle(0, -40, 2, '#fff', 0.9)}</g>`;
    }
  });
  const card = (x, y, rot, c, inner) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0-66V-110" stroke="#fff" stroke-width="3"/><rect x="-46" y="-66" width="92" height="132" rx="12" fill="#fff"/><rect x="-38" y="-58" width="76" height="116" rx="8" fill="${c}"/>${inner}<circle cy="-56" r="5" fill="#3b2a7a"/></g>`;
  const beam = (x, a, c) => `<path transform="translate(${x} 96) rotate(${a})" d="M-16 0h32l150 1500h-332Z" fill="${c}" opacity=".13"/>`;
  return svg(`${beam(150, 14, '#8AF3FF')}${beam(420, -8, '#FF8AD8')}${beam(690, 10, '#fff')}${beam(900, -14, '#C9A7FF')}
<rect y="34" width="1080" height="16" fill="#1c1247"/><rect y="78" width="1080" height="10" fill="#1c1247"/>${[...Array(22)].map((_, i) => `<path d="M${i * 50} 50l25 28 25-28" stroke="#1c1247" stroke-width="5" fill="none"/>`).join('')}
${[150, 420, 690, 900].map((x, i) => `<rect x="${x - 26}" y="84" width="52" height="40" rx="8" fill="#1c1247"/><circle cx="${x}" cy="128" r="20" fill="${C[i]}"/><circle cx="${x}" cy="128" r="44" fill="${C[i]}" opacity=".25"/>`).join('')}
<path d="M930 150q60 30 150 10" stroke="#fff" stroke-width="3" fill="none"/>
${card(962, 300, -6, '#FFD3EE', heart(0, 6, 3.4, '#FF5FB8'))}${card(1030, 470, 7, '#CFF7FF', sparkle(0, 4, 3.6, '#5a7bff'))}${card(968, 610, -4, '#E4D5FF', heart(0, 6, 3.4, '#8a5cff'))}
<path d="M1030 360V190M968 500V420" stroke="#fff" stroke-width="3" opacity="0"/>
${dots(23, 50, 0, 1520, 1080, 1700, '#fff', 2, 7, 0.7)}
${sticks}`);
};

// ---------- Classic rock: lighters up ----------
const rock = () => {
  const rays = [...Array(18)].map((_, i) => { const a0 = (180 + i * 10) * Math.PI / 180, a1 = (185 + i * 10) * Math.PI / 180; return `<path d="M540 1960L${f(540 + 2400 * Math.cos(a0))} ${f(1960 + 2400 * Math.sin(a0))}L${f(540 + 2400 * Math.cos(a1))} ${f(1960 + 2400 * Math.sin(a1))}Z" fill="${['#F2A93B', '#D9482B', '#F4E3BF'][i % 3]}" opacity=".13"/>`; }).join('');
  const lighter = (x, y, s, rot) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><circle cy="-150" r="70" fill="#F2A93B" opacity=".25"/><path d="M0-200c-26 34-22 58 0 72c22-14 26-38 0-72Z" fill="#F2A93B"/><path d="M0-168c-12 16-10 30 0 38c10-8 12-22 0-38Z" fill="#FFF2C9"/><rect x="-13" y="-122" width="26" height="18" rx="3" fill="#c8c8cc"/><rect x="-17" y="-106" width="34" height="74" rx="5" fill="#D9482B"/><g fill="#120904"><rect x="-36" y="-50" width="72" height="74" rx="22"/><path d="M-24 14h48l12 300h-72Z"/><rect x="-44" y="-40" width="30" height="20" rx="10"/></g></g>`;
  const par = (x) => `<g transform="translate(${x} 0)"><path d="M0 20V50" stroke="#120904" stroke-width="8"/><path d="M-34 50h68l-10 60h-48Z" fill="#120904"/><ellipse cy="110" rx="24" ry="8" fill="#F4E3BF"/><path d="M-24 112l-90 380h228l-90-380Z" fill="#F2A93B" opacity=".12"/></g>`;
  return svg(`${rays}
<rect width="1080" height="24" fill="#120904"/>${[110, 300, 490, 680, 870, 1010].map(par).join('')}
<g transform="translate(990 420)" fill="none" stroke="#F4E3BF" stroke-width="6" opacity=".85"><circle r="64"/><circle r="44" stroke="#D9482B"/><circle r="24" stroke="#F2A93B"/><path d="M0-110V-74M0 74V110M-110 0h36M74 0h36" stroke-linecap="round"/></g>
<path transform="translate(960 190) scale(1.5)" d="M20 0L-14 62h20L-12 130L34 52H12L36 0Z" fill="#F2A93B"/>
<rect y="1800" width="1080" height="120" fill="#120904"/>
<g transform="translate(730 1560)">
<rect x="20" y="0" width="270" height="76" rx="8" fill="#120904"/><rect x="30" y="10" width="250" height="56" fill="#3a2010"/><rect x="30" y="38" width="250" height="28" fill="#d8b46a"/>${[60, 96, 132, 168, 204, 240].map((k) => `<circle cx="${k}" cy="52" r="9" fill="#120904"/><path d="M${k} 52v-8" stroke="#F4E3BF" stroke-width="3"/>`).join('')}
<rect y="80" width="310" height="300" rx="10" fill="#120904"/><rect x="14" y="94" width="282" height="272" fill="#2b1608"/><path d="${[...Array(14)].map((_, i) => `M14 ${94 + i * 20}h282`).join('')}${[...Array(14)].map((_, i) => `M${14 + i * 21} 94v272`).join('')}" stroke="#4a2a12" stroke-width="2"/>
${[[86, 164], [224, 164], [86, 300], [224, 300]].map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="56" fill="#120904" opacity=".8"/><circle cx="${cx}" cy="${cy}" r="30" fill="#1f1006"/>`).join('')}
<rect x="100" y="98" width="110" height="20" fill="#F2A93B"/></g>
<g transform="translate(180 1800) rotate(52)">
<rect x="-17" y="-420" width="34" height="340" fill="#5a3418"/><rect x="-17" y="-420" width="34" height="340" fill="none" stroke="#120904" stroke-width="2"/>${[...Array(11)].map((_, i) => `<path d="M-17 ${-400 + i * 28}h34" stroke="#d8b46a" stroke-width="3"/>`).join('')}${[-330, -274, -218, -162].map((y) => `<circle cy="${y}" r="5" fill="#F4E3BF"/>`).join('')}
<path d="M-22-420h44l8-30q4-70-30-100q-34 26-30 100Z" fill="#120904"/>${[-450, -480, -510].map((y) => `<circle cx="-30" cy="${y}" r="8" fill="#c8c8cc"/><circle cx="30" cy="${y}" r="8" fill="#c8c8cc"/>`).join('')}
<path d="M-18-90c-50-40-104-20-110 30c-4 36 22 50 20 80c-2 34-30 60-22 110c10 60 70 90 130 90s120-30 130-90c8-50-20-76-22-110c-2-30 24-44 20-80c-6-50-60-70-110-30Z" fill="#D9482B"/>
<path d="M-18-90c-50-40-104-20-110 30c-4 36 22 50 20 80c-2 34-30 60-22 110c10 60 70 90 130 90s120-30 130-90c8-50-20-76-22-110c-2-30 24-44 20-80c-6-50-60-70-110-30Z" fill="none" stroke="#120904" stroke-width="6"/>
<path d="M-70 20c-20 60-30 110 0 150c20 26 70 30 100 20c-30-40-20-100-20-170Z" fill="#F4E3BF"/>
<rect x="-30" y="-20" width="60" height="22" rx="4" fill="#120904"/><rect x="-30" y="60" width="60" height="22" rx="4" fill="#120904"/><rect x="-36" y="130" width="72" height="16" rx="4" fill="#c8c8cc"/>
<circle cx="70" cy="150" r="11" fill="#120904"/><circle cx="96" cy="190" r="11" fill="#120904"/>
${[-10, -4, 2, 8].map((x) => `<path d="M${x}-540V138" stroke="#F4E3BF" stroke-width="1.5" opacity=".8"/>`).join('')}
</g>
${lighter(470, 1790, 0.8, -6)}${lighter(610, 1830, 0.72, 8)}${lighter(350, 1900, 0.6, 4)}`);
};

// ---------- R&B: candles and velvet ----------
const rnb = () => {
  const candle = (x, h, w = 46) => `<g transform="translate(${x} 1900)"><circle cy="${-h - 44}" r="110" fill="#F0C27B" opacity=".13"/><circle cy="${-h - 44}" r="54" fill="#F0C27B" opacity=".2"/><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h + 30}" rx="6" fill="#f3e6d3"/><rect x="${-w / 2}" y="${-h}" width="${w * 0.3}" height="${h + 30}" rx="6" fill="#fff" opacity=".45"/><path d="M${-w / 2} ${-h + 6}q${w * 0.2} 30 ${w * 0.34} 0v40a${w * 0.08} ${w * 0.08} 0 0 0 ${w * 0.16} 0v-34q${w * 0.2} 14 ${w * 0.5}-6v-12h${-w}Z" fill="#fff" opacity=".7"/><path d="M0 ${-h}v-14" stroke="#2a0a2e" stroke-width="3"/><path d="M0 ${-h - 84}c-22 30-18 52 0 64c18-12 22-34 0-64Z" fill="#F0C27B"/><path d="M0 ${-h - 54}c-10 14-8 26 0 32c8-6 10-18 0-32Z" fill="#fff8e6"/></g>`;
  const folds = [...Array(8)].map((_, i) => `<rect x="${920 + i * 22}" y="0" width="22" height="700" fill="${i % 2 ? '#6b1541' : '#4a0d2f'}"/><rect x="${920 + i * 22}" y="0" width="5" height="700" fill="#000" opacity=".2"/>`).join('');
  return svg(`<defs><clipPath id="rCurt"><path d="M920 0h160v560q-90 60-110 150q-40-60-50-150Z"/></clipPath></defs>
${dots(41, 46, 0, 0, 1080, 1500, '#F0C27B', 2, 7, 0.35)}
<g clip-path="url(#rCurt)">${folds}</g>
<path d="M934 548q60 30 150-10" stroke="#F0C27B" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M956 560v70M950 630h12l-6 40Z" stroke="#F0C27B" stroke-width="5" fill="#F0C27B"/>
<path d="M0 0h1080v60q-90 100-180 0q-90 110-180 0q-90 110-180 0q-90 110-180 0q-90 110-180 0q-90 100-180 0Z" fill="#6b1541"/>
<path d="M0 60q90 100 180 0q90 110 180 0q90 110 180 0q90 110 180 0q90 110 180 0q90 100 180 0" fill="none" stroke="#F0C27B" stroke-width="6"/>
${[90, 270, 450, 630, 810, 990].map((x) => `<path d="M${x} 112v30" stroke="#F0C27B" stroke-width="5"/><circle cx="${x}" cy="150" r="9" fill="#F0C27B"/>`).join('')}
<path d="M0 1790q270-70 540 0t540 0v130H0Z" fill="#3a0a2a"/><path d="M0 1790q270-70 540 0t540 0" fill="none" stroke="#F0C27B" stroke-width="3" opacity=".6"/>
<path d="M0 1840q270-60 540 0t540 0v80H0Z" fill="#1c0518"/>
${candle(80, 250, 54)}${candle(170, 150)}${candle(260, 310, 50)}${candle(352, 110, 60)}
<g transform="translate(560 1850) rotate(-14)"><path d="M0 0q70 20 150-10" stroke="#2f5d3a" stroke-width="8" fill="none"/><path d="M70 12c10-34 44-34 52-8c-18 16-36 16-52 8Z" fill="#2f5d3a"/><circle cx="-24" cy="-8" r="44" fill="#a3123c"/><path d="M-24-8m-30 0a30 30 0 0 1 56-14a22 22 0 0 0-40 20a14 14 0 0 0 26 6a8 8 0 0 1-14-2" fill="none" stroke="#5e0822" stroke-width="6" stroke-linecap="round"/><path d="M-66 2q20 36 60 32q30-4 24-40" fill="none" stroke="#c9214f" stroke-width="6" stroke-linecap="round"/></g>
<g transform="translate(850 1900)"><ellipse cy="6" rx="110" ry="20" fill="#120310"/><rect x="-8" y="-250" width="16" height="256" fill="#b08a4a"/><path d="M-70-250a70 70 0 0 1 140 0" fill="none" stroke="#b08a4a" stroke-width="10"/><rect x="-54" y="-380" width="108" height="150" rx="34" fill="#F0C27B"/><rect x="-54" y="-380" width="108" height="150" rx="34" fill="none" stroke="#7a5a26" stroke-width="5"/>${[-350, -326, -302, -278, -254].map((y) => `<path d="M-50 ${y}h100" stroke="#7a5a26" stroke-width="5"/>`).join('')}<path d="M0-378v146" stroke="#7a5a26" stroke-width="5"/><rect x="-60" y="-316" width="120" height="20" rx="6" fill="#7a5a26"/></g>
<g transform="translate(800 300)"><circle r="120" fill="#F0C27B" opacity=".08"/><path d="M20-62a66 66 0 1 0 40 104a52 52 0 0 1-40-104Z" fill="#F6DDB0"/></g>${sparkle(690, 250, 2.4, "#F6DDB0", 0.9)}${sparkle(860, 190, 1.6, "#F6DDB0", 0.8)}${sparkle(640, 340, 1.4, "#F6DDB0", 0.7)}`);
};

// ---------- Emo: it was never a phase ----------
const emo = () => {
  const checks = (y, rows, size) => { let s = ''; for (let row = 0; row < rows; row++) for (let col = 0; col < Math.ceil(1080 / size) + 1; col++) if ((row + col) % 2) s += `<rect x="${col * size}" y="${y + row * size}" width="${size}" height="${size}"/>`; return s; };
  const stud = (x, y) => `<path d="M${x - 16} ${y - 16}h32v32h-32Z" fill="#8f8f96"/><path d="M${x - 16} ${y - 16}l16 16-16 16Z" fill="#d9d9de"/><path d="M${x - 16} ${y - 16}l16 16 16-16Z" fill="#f4f4f6"/><path d="M${x + 16} ${y - 16}l-16 16 16 16Z" fill="#6a6a70"/>`;
  const star = (x, y, s, rot, c) => `<path transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" d="M0-20l6 13 14 1-11 10 4 14-13-8-13 8 4-14-11-10 14-1Z" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`;
  const pin = (x, y, rot, s = 1) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" fill="none" stroke="#d9d9de" stroke-width="6" stroke-linecap="round"><path d="M-70 0h130a14 14 0 0 1 0 28h-120"/><circle cx="-78" cy="6" r="9"/><path d="M52-6h26v40h-26Z" fill="#8f8f96" stroke="none"/></g>`;
  return svg(`<g fill="#fff" opacity=".92">${checks(0, 2, 45)}</g>
<rect y="90" width="1080" height="8" fill="#FF2E63"/>
<rect x="950" y="98" width="84" height="640" fill="#141414"/><rect x="950" y="98" width="84" height="640" fill="none" stroke="#2c2c2c" stroke-width="4"/>
${[...Array(11)].map((_, i) => stud(972, 140 + i * 52) + stud(1012, 140 + i * 52)).join('')}
<path d="M950 738h84l-42 50Z" fill="#141414"/>
${star(620, 250, 2.2, -12, '#FF2E63')}${star(760, 330, 1.5, 14, '#fff')}${star(850, 220, 1.1, 6, '#fff')}<path d="M560 380q30-20 60 0t60 0 60 0 60 0 60 0" fill="none" stroke="#fff" stroke-width="4" opacity=".5"/>${star(40, 640, 1.6, 12, '#fff')}${star(36, 1180, 1.2, -10, '#FF2E63')}${star(1010, 1400, 1.7, 8, '#fff')}${star(960, 1340, 1, -14, '#FF2E63')}
<g fill="#fff" opacity=".92">${checks(1550, 2, 45)}</g><rect y="1640" width="1080" height="8" fill="#FF2E63"/>
<g transform="translate(250 1770) rotate(-8)">
<path d="M0 100C-170-10-130-130-60-130C-24-130 0-100 0-76L-26-30l40 34-34 50Z" fill="#FF2E63"/>
<path d="M34 100C190-10 150-130 80-130C50-130 30-110 22-84l34 44-40 40 30 46Z" fill="#FF2E63"/>
<g stroke="#fff" stroke-width="6" stroke-linecap="round"><path d="M-40-48l44 4M-36-4l52 6M-32 50l52-2"/></g>
<path d="M-110-70q14-40 50-34" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none" opacity=".7"/></g>
${pin(210, 1700, -24, 0.9)}
<g transform="translate(560 1700) rotate(5)"><rect width="320" height="190" rx="14" fill="#1b1b1b"/><rect width="320" height="190" rx="14" fill="none" stroke="#fff" stroke-width="5"/><rect x="22" y="20" width="276" height="100" rx="8" fill="#f1ece0"/><path d="M40 44h180M40 64h120" stroke="#141414" stroke-width="5" stroke-linecap="round"/><path d="M40 100q20-14 40 0t40 0 40 0" stroke="#FF2E63" stroke-width="5" fill="none"/><rect x="70" y="76" width="180" height="0" /><rect x="84" y="132" width="152" height="40" rx="20" fill="#0a0a0a"/><circle cx="114" cy="152" r="13" fill="#f1ece0"/><circle cx="206" cy="152" r="13" fill="#f1ece0"/>${heart(262, 62, 2.2, '#FF2E63')}</g>
<g transform="translate(960 1790) rotate(-10)" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M-40-70q40-36 80 0v60q0 20-20 26l-40 12q-20-6-20-26Z" fill="#141414"/><path d="M-20-50l12 12M-8-50l-12 12M8-50l12 12M20-50l-12 12" stroke="#FF2E63"/><path d="M-18-8h36" /></g>
<path d="M0 1905q60-30 120 0t120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0" fill="none" stroke="#FF2E63" stroke-width="6" opacity=".7"/>`);
};

// ---------- The cover and the closing slide: the collection ----------
// Ten blank sleeves fanned out in the ten genres' colors (no names), the
// top one with its record sliding out.
const SLEEVES = ['#FFC24B', '#E8342A', '#FF5FA8', '#8a8a90', '#8FB39A', '#19E3FF', '#C9A7FF', '#D9482B', '#F0C27B', '#FF2E63'];
const collection = (cx, cy, size) => {
  const notes = (x, y, s, rot, c) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" fill="${c}"><ellipse cx="-14" cy="26" rx="14" ry="10"/><ellipse cx="26" cy="16" rx="14" ry="10"/><path d="M-4 26V-24L40-34V16h-8V-14L4-8V26Z"/></g>`;
  const fan = SLEEVES.map((c, i) => { const a = -27 + i * 6; return `<g transform="translate(${cx} ${cy + size * 0.9}) rotate(${a}) translate(${-size / 2} ${-size * 1.4})"><rect width="${size}" height="${size}" rx="10" fill="${c}"/><rect width="${size}" height="${size}" rx="10" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="4"/><rect x="${size * 0.07}" y="${size * 0.07}" width="${size * 0.86}" height="${size * 0.86}" rx="4" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="3"/>${i === 9 ? `<text x="${size * 0.76}" y="${size * 0.9}" text-anchor="middle" font-family="Unbounded, Rubik, sans-serif" font-weight="900" font-size="${size * 0.44}" fill="#fff">?</text>` : ''}</g>`; }).join('');
  return `<circle cx="${cx}" cy="${cy}" r="${size * 0.95}" fill="#7B4DFF" opacity=".28"/>
${fan}
${record(cx, cy - size * 0.08, size * 0.47, '#FFD23F', '#1a0b2e')}
${notes(cx - size * 0.72, cy - size * 0.5, 1.6, -12, '#FFD23F')}${notes(cx + size * 0.74, cy - size * 0.62, 1.3, 14, '#FF5FA8')}${notes(cx + size * 0.82, cy + size * 0.14, 1, -8, '#19E3FF')}${notes(cx - size * 0.84, cy + size * 0.08, 1.1, 10, '#fff')}`;
};

// The edges of the cover: equalizer bars rising from the bottom in the ten
// colors, and a row of sleeve spines along the top.
const frame = () => {
  const r = rng(77);
  let bars = '';
  for (let i = 0; i < 20; i++) {
    const n = 2 + Math.floor(r() * 6);
    for (let k = 0; k < n; k++) bars += `<rect x="${i * 54 + 4}" y="${1880 - k * 46}" width="46" height="36" rx="6" fill="${SLEEVES[i % 10]}" opacity="${f(1 - k * 0.11)}"/>`;
  }
  let spines = '';
  let x = -6;
  for (let i = 0; x < 1080; i++) { const w = 26 + Math.floor(r() * 30); const h = 100 + Math.floor(r() * 40); spines += `<rect x="${x}" y="0" width="${w - 3}" height="${h}" fill="${SLEEVES[(i * 3) % 10]}"/><rect x="${x}" y="0" width="5" height="${h}" fill="#000" opacity=".25"/><rect x="${x + (w - 3) / 2 - 3}" y="${h - 46}" width="6" height="30" fill="#000" opacity=".3"/>`; x += w; }
  return `${dots(88, 60, 0, 150, 1080, 1560, '#fff', 1.5, 4, 0.35)}${spines}<rect y="0" width="1080" height="150" fill="#000" opacity=".25"/>${bars}`;
};

const cover = () => svg(`${frame()}${collection(486, 1010, 470)}`);
const closing = () => svg(`${frame()}${collection(486, 1010, 480)}`);

const SCENES = { country, hiphop, pop, metal, indie, edm, kpop, rock, rnb, emo, cover, closing };

export const scene = (key) => {
  if (!SCENES[key]) throw new Error(`no sleeve art called "${key}" (have: ${Object.keys(SCENES).join(', ')})`);
  return SCENES[key]();
};
