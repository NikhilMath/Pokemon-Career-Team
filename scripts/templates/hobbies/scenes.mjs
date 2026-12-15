// Background scenes for the Hobbies series: one drawing per hobby, so a
// slide says its hobby before anyone reads the title. Each is an inline SVG
// the size of the whole slide (1080x1920), drawn inside the decorative
// .bleed layer, so it may run under TikTok's UI and the layout check
// ignores it.
//
// Where things go: the cards and the ace panel cover x 72–900, y 350–1520,
// and the title sits straight on the background at y 160–336. So a scene
// keeps its boldest art in the bottom 400px, the right strip (x 900–1080),
// the thin left strip and the top 150px, and stays quiet behind the title.
//
// Colors come from the slide: classes in slides/hobbies.css paint with the
// slide's --accent and --bg (a = accent, w = white, k = black, d = the
// background color, m1…m5 = the background with more and more accent mixed
// in). A scene may add a few colors of its own (a flame, leaves, paint).

// The same "random" numbers on every build, so the slides don't change
// between builds.
const rng = (seed) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};
const n = (v) => Math.round(v * 10) / 10;

const svg = (defs, body) => `<svg class="scene" viewBox="0 0 1080 1920" width="1080" height="1920" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs>
<filter id="b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="b14" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
<filter id="b40" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="40"/></filter>
<linearGradient id="fadeDown" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></linearGradient>
${defs}
</defs>
${body}
</svg>`;

// A picture made of square pixels: rows of text, X = a pixel.
const pix = (rows, x, y, s, attrs) => rows.map((row, r) => [...row].map((ch, c) => (ch === '.' ? '' : `<rect x="${x + c * s}" y="${y + r * s}" width="${s}" height="${s}" ${attrs}/>`)).join('')).join('');

// A four-pointed sparkle.
const sparkle = (x, y, r, attrs) => `<path d="M${x},${y - r} Q${x},${y} ${x + r},${y} Q${x},${y} ${x},${y + r} Q${x},${y} ${x - r},${y} Q${x},${y} ${x},${y - r}Z" ${attrs}/>`;

/* ---------- Gaming: a neon arcade floor, falling blocks, a gamepad ---------- */
const gaming = () => {
  const r = rng(7);
  const H = 1592;
  let stars = '';
  for (let i = 0; i < 46; i++) {
    const top = i < 26;
    const x = top ? r() * 1080 : (r() < 0.3 ? r() * 60 : 905 + r() * 170);
    const y = top ? r() * 150 : 170 + r() * 900;
    const s = 5 + Math.floor(r() * 3) * 3;
    stars += `<rect x="${n(x)}" y="${n(y)}" width="${s}" height="${s}" class="${r() < 0.4 ? 'a' : 'w'}" opacity="${n(0.2 + r() * 0.45)}"/>`;
  }
  // The floor: lines running to one point on the horizon, and cross lines
  // that bunch up toward it.
  let grid = '';
  for (let k = -14; k <= 14; k++) grid += `<line x1="540" y1="${H}" x2="${540 + k * 170}" y2="1920"/>`;
  for (let i = 1; i <= 9; i++) { const y = n(H + 328 * (i / 9) ** 2.1); grid += `<line x1="0" y1="${y}" x2="1080" y2="${y}"/>`; }
  // Blocks stacked up the right edge, and one still falling.
  const cell = 42;
  const heights = [6, 9, 5, 8];
  let blocks = '';
  heights.forEach((h, c) => {
    for (let row = 0; row < h; row++) {
      const x = 912 + c * cell, y = H - (row + 1) * cell;
      const kind = (row * 3 + c * 5 + Math.floor(row / 2)) % 4;
      const cls = kind === 0 ? 'a' : kind === 1 ? 'm4' : kind === 2 ? 'm2' : 'm3';
      blocks += `<rect x="${x + 2}" y="${y + 2}" width="${cell - 4}" height="${cell - 4}" rx="4" class="${cls}"/><rect x="${x + 7}" y="${y + 7}" width="${cell - 22}" height="6" class="w" opacity=".35"/>`;
    }
  });
  const falling = [[1, 0], [1, 1], [1, 2], [2, 2]].map(([c, row]) => `<rect x="${914 + c * cell}" y="${520 + row * cell + 2}" width="${cell - 4}" height="${cell - 4}" rx="4" class="a"/><rect x="${919 + c * cell}" y="${527 + row * cell}" width="${cell - 22}" height="6" class="w" opacity=".4"/>`).join('');
  const heart = ['.XX.XX.', 'XXXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..', '...X...'];
  const crown = ['X..X..X', 'X.XXX.X', 'XXXXXXX', 'XXXXXXX'];
  const coin = ['.XXXX.', 'XX..XX', 'X.XX.X', 'X.XX.X', 'XX..XX', '.XXXX.'];
  return svg(`<linearGradient id="gFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--accent)" stop-opacity=".34"/><stop offset=".55" style="stop-color:var(--accent)" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient>
<linearGradient id="gPad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:color-mix(in srgb,var(--accent) 30%,var(--bg))"/><stop offset="1" style="stop-color:color-mix(in srgb,var(--accent) 8%,var(--bg))"/></linearGradient>`, `
${stars}
<g opacity=".95">${pix(heart, 72, 52, 11, 'class="a"')}${pix(heart, 164, 52, 11, 'class="a"')}${pix(heart, 256, 52, 11, 'class="a" opacity=".3"')}</g>
${pix(crown, 780, 62, 13, 'class="w" opacity=".55"')}
${pix(coin, 640, 56, 11, 'class="a" opacity=".6"')}
${pix(coin, 8, 760, 8, 'class="a" opacity=".5"')}${pix(coin, 8, 1180, 8, 'class="a" opacity=".5"')}
<rect x="0" y="${H}" width="1080" height="${1920 - H}" fill="url(#gFloor)"/>
<g class="al" stroke-width="6" opacity=".5" filter="url(#b6)">${grid}</g>
<g class="al" stroke-width="2.5" opacity=".85">${grid}</g>
<ellipse cx="540" cy="${H}" rx="700" ry="46" class="a" opacity=".55" filter="url(#b40)"/>
<rect x="0" y="${H - 3}" width="1080" height="6" class="a"/>
<rect x="0" y="${H - 1}" width="1080" height="2" class="w" opacity=".8"/>
<g opacity=".9">${blocks}</g>
<g opacity=".75">${falling}</g>
<g opacity=".3" class="a"><rect x="956" y="320" width="38" height="190" opacity=".25"/><rect x="956" y="420" width="38" height="90" opacity=".4"/></g>
<ellipse cx="500" cy="1880" rx="250" ry="26" class="k" opacity=".5" filter="url(#b14)"/>
<g transform="translate(270 1632) scale(1.15)">
  <path d="M100,20 h200 c60,0 90,40 100,110 c8,60 0,110 -40,110 c-35,0 -50,-40 -80,-70 h-160 c-30,30 -45,70 -80,70 c-40,0 -48,-50 -40,-110 c10,-70 40,-110 100,-110z" class="a" opacity=".6" filter="url(#b14)"/>
  <path d="M100,20 h200 c60,0 90,40 100,110 c8,60 0,110 -40,110 c-35,0 -50,-40 -80,-70 h-160 c-30,30 -45,70 -80,70 c-40,0 -48,-50 -40,-110 c10,-70 40,-110 100,-110z" fill="url(#gPad)" style="stroke:var(--accent)" stroke-width="6"/>
  <path d="M96,66 h28 v24 h24 v28 h-24 v24 h-28 v-24 h-24 v-28 h24z" class="a"/>
  <circle cx="290" cy="74" r="15" class="a"/><circle cx="290" cy="134" r="15" class="a"/><circle cx="260" cy="104" r="15" class="w" opacity=".85"/><circle cx="320" cy="104" r="15" class="w" opacity=".85"/>
  <rect x="168" y="96" width="26" height="12" rx="6" class="w" opacity=".6"/><rect x="206" y="96" width="26" height="12" rx="6" class="w" opacity=".6"/>
  <path d="M120,36 h160" class="wl" stroke-width="4" opacity=".35" stroke-linecap="round"/>
</g>`);
};

/* ---------- Working out: a loaded barbell, a rack of plates, chalk ---------- */
const workingOut = () => {
  const r = rng(11);
  const F = 1604;
  let holes = '';
  for (let y = 40; y < F - 30; y += 62) holes += `<circle cx="1002" cy="${y}" r="7" class="k" opacity=".55"/>`;
  const plate = (cy, rad, cls) => `<circle cx="1002" cy="${cy}" r="${rad}" class="k" opacity=".35" transform="translate(6 8)"/><circle cx="1002" cy="${cy}" r="${rad}" class="${cls}"/><circle cx="1002" cy="${cy}" r="${rad - 9}" class="kl" stroke-width="3" opacity=".3"/><circle cx="1002" cy="${cy}" r="${n(rad * 0.52)}" class="k" opacity=".28"/><circle cx="1002" cy="${cy}" r="${n(rad * 0.26)}" class="m1"/><circle cx="1002" cy="${cy}" r="9" class="w" opacity=".8"/>`;
  let dust = '';
  for (let i = 0; i < 60; i++) {
    const a = r() * Math.PI * 2, d = 40 + r() * 330;
    dust += `<circle cx="${n(540 + Math.cos(a) * d * 1.5)}" cy="${n(1700 - Math.abs(Math.sin(a)) * d * 0.45)}" r="${n(1.5 + r() * 4)}" class="w" opacity="${n(0.15 + r() * 0.45)}"/>`;
  }
  let tiles = '';
  for (let x = -200; x <= 1280; x += 148) tiles += `<line x1="${n(540 + (x - 540) * 0.72)}" y1="${F}" x2="${n(540 + (x - 540) * 1.5)}" y2="1920"/>`;
  [1650, 1722, 1826].forEach((y) => { tiles += `<line x1="0" y1="${y}" x2="1080" y2="${y}"/>`; });
  // One side of the bar's plates, mirrored for the other.
  const side = `<rect x="80" y="1727" width="190" height="26" rx="6" fill="#C9CED6"/>
<rect x="128" y="1600" width="46" height="280" rx="14" class="a"/><rect x="136" y="1612" width="10" height="256" rx="5" class="w" opacity=".3"/>
<rect x="180" y="1622" width="38" height="236" rx="12" class="m4"/><rect x="186" y="1634" width="8" height="212" rx="4" class="w" opacity=".2"/>
<rect x="224" y="1662" width="26" height="156" rx="9" fill="#E9ECF1"/>
<rect x="254" y="1712" width="20" height="56" rx="5" fill="#8E95A1"/>`;
  return svg(`<linearGradient id="wFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:color-mix(in srgb,var(--accent) 16%,var(--bg))"/><stop offset="1" style="stop-color:color-mix(in srgb,#000 55%,var(--bg))"/></linearGradient>
<radialGradient id="wLamp" cx=".5" cy="0" r="1"><stop offset="0" style="stop-color:var(--accent)" stop-opacity=".5"/><stop offset="1" style="stop-color:var(--accent)" stop-opacity="0"/></radialGradient>`, `
<rect x="0" y="1548" width="1080" height="22" class="a" opacity=".5"/>
<rect x="0" y="1576" width="1080" height="8" class="a" opacity=".25"/>
<rect x="0" y="${F}" width="1080" height="${1920 - F}" fill="url(#wFloor)"/>
<g class="kl" stroke-width="4" opacity=".4">${tiles}</g>
<rect x="0" y="${F}" width="1080" height="5" class="w" opacity=".18"/>
<ellipse cx="540" cy="${F + 40}" rx="520" ry="90" fill="url(#wLamp)" opacity=".6"/>

<rect x="560" y="64" width="520" height="20" rx="10" fill="#B9BEC7" opacity=".7"/>
<rect x="560" y="64" width="520" height="6" rx="3" class="w" opacity=".4"/>
<rect x="540" y="52" width="26" height="44" rx="8" class="a" opacity=".8"/>
<g opacity=".5"><rect x="690" y="60" width="70" height="28" rx="6" class="w" opacity=".5" filter="url(#b6)"/><rect x="800" y="60" width="70" height="28" rx="6" class="w" opacity=".5" filter="url(#b6)"/></g>

<rect x="980" y="0" width="44" height="${F}" class="m2"/>
<rect x="980" y="0" width="8" height="${F}" class="w" opacity=".14"/>
${holes}
<rect x="930" y="${F - 26}" width="150" height="26" rx="6" class="m3"/>
<rect x="962" y="34" width="118" height="70" rx="10" class="m3"/>
${plate(1000, 70, 'm4')}${plate(1210, 58, 'm5')}${plate(1410, 76, 'a')}

<ellipse cx="540" cy="1884" rx="470" ry="20" class="k" opacity=".55" filter="url(#b14)"/>
<rect x="250" y="1731" width="580" height="18" rx="6" fill="#D5D9E0"/>
<rect x="250" y="1731" width="580" height="5" rx="2" class="w" opacity=".7"/>
<g class="kl" stroke-width="2" opacity=".35">${Array.from({ length: 26 }, (_, i) => `<line x1="${410 + i * 10}" y1="1732" x2="${410 + i * 10}" y2="1748"/>`).join('')}</g>
${side}<g transform="translate(1080 0) scale(-1 1)">${side}</g>
<ellipse cx="540" cy="1690" rx="250" ry="70" class="w" opacity=".16" filter="url(#b40)"/>
<ellipse cx="420" cy="1760" rx="120" ry="40" class="w" opacity=".12" filter="url(#b40)"/>
${dust}`);
};

/* ---------- Reading: shelves of books, a lamp, an open book ---------- */
const reading = () => {
  const r = rng(5);
  const shelf = (x0, x1) => {
    let out = `<rect x="${x0}" y="0" width="${x1 - x0}" height="1920" class="k" opacity=".3"/>`;
    for (let top = -30; top < 1700; top += 236) {
      const base = top + 222;
      let x = x0 + 4;
      while (x < x1 - 14) {
        const w = 20 + Math.floor(r() * 22);
        const h = 130 + Math.floor(r() * 74);
        const cls = ['a', 'm3', 'm4', 'm2', 'm5', 'w'][Math.floor(r() * 6)];
        const op = cls === 'w' ? 0.22 : cls === 'a' ? 0.75 : 1;
        if (r() < 0.12 && x + 70 < x1) {
          out += `<g transform="rotate(14 ${x} ${base})"><rect x="${x}" y="${base - h}" width="${w}" height="${h}" rx="3" class="${cls}" opacity="${op}"/></g>`;
          x += w + 34;
          continue;
        }
        out += `<rect x="${x}" y="${base - h}" width="${w}" height="${h}" rx="3" class="${cls}" opacity="${op}"/><rect x="${x + 4}" y="${base - h + 18}" width="${w - 8}" height="5" class="k" opacity=".35"/><rect x="${x + 4}" y="${base - h + 28}" width="${w - 8}" height="5" class="k" opacity=".35"/><rect x="${x + 4}" y="${base - 34}" width="${w - 8}" height="8" class="w" opacity=".25"/>`;
        x += w + 3;
      }
      out += `<rect x="${x0}" y="${base}" width="${x1 - x0}" height="14" class="m3"/><rect x="${x0}" y="${base + 14}" width="${x1 - x0}" height="12" class="k" opacity=".45"/>`;
    }
    return out;
  };
  const page = (x, y, rot, s, op) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" opacity="${op}"><path d="M0,0 C18,-8 40,-6 60,2 L56,76 C38,68 18,68 -4,74Z" fill="#FFF6DD"/><path d="M8,14 C22,9 36,10 50,15 M7,28 C22,23 36,24 49,29 M6,42 C21,37 35,38 48,43 M5,56 C20,51 30,52 40,55" stroke="#8A6F4B" stroke-width="2.5" fill="none" opacity=".55"/></g>`;
  return svg(`<radialGradient id="rGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFC56B" stop-opacity=".6"/><stop offset=".5" stop-color="#FFB14A" stop-opacity=".18"/><stop offset="1" stop-color="#FFB14A" stop-opacity="0"/></radialGradient>
<linearGradient id="rCone" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD58A" stop-opacity=".6"/><stop offset="1" stop-color="#FFD58A" stop-opacity="0"/></linearGradient>
<linearGradient id="rDesk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:color-mix(in srgb,var(--accent) 22%,var(--bg))"/><stop offset="1" style="stop-color:color-mix(in srgb,#000 50%,var(--bg))"/></linearGradient>`, `
${shelf(0, 62)}${shelf(910, 1080)}
<rect x="0" y="0" width="62" height="1920" fill="url(#fadeDown)" opacity=".5"/>
<ellipse cx="620" cy="1640" rx="560" ry="330" fill="url(#rGlow)"/>
${page(250, 44, -14, 1, 0.5)}${page(520, 70, 10, 0.8, 0.35)}${page(730, 36, 22, 0.9, 0.45)}
<rect x="0" y="1722" width="1080" height="198" fill="url(#rDesk)"/>
<rect x="0" y="1722" width="1080" height="8" class="a" opacity=".45"/>

<path d="M770,1700 L900,1560 L640,1722 L400,1722Z" fill="url(#rCone)" opacity=".5"/>
<ellipse cx="560" cy="1726" rx="330" ry="26" fill="#FFD58A" opacity=".3" filter="url(#b14)"/>

<g>
  <rect x="96" y="1672" width="250" height="50" rx="8" class="a"/><rect x="108" y="1684" width="226" height="8" class="k" opacity=".25"/><rect x="330" y="1678" width="10" height="38" fill="#FFF6DD"/>
  <rect x="116" y="1626" width="220" height="46" rx="8" class="m4"/><rect x="128" y="1650" width="60" height="8" class="w" opacity=".4"/><rect x="320" y="1632" width="10" height="34" fill="#FFF6DD"/>
  <rect x="88" y="1584" width="236" height="42" rx="8" fill="#C0563F"/><rect x="100" y="1594" width="212" height="6" class="k" opacity=".25"/><rect x="308" y="1590" width="10" height="30" fill="#FFF6DD"/>
  <rect x="130" y="1548" width="180" height="36" rx="8" class="m5"/><rect x="250" y="1560" width="46" height="8" class="k" opacity=".3"/>
</g>

<g>
  <path d="M412,1722 C412,1690 430,1660 470,1650 C520,1640 560,1650 590,1672 C620,1650 660,1640 710,1650 C750,1660 768,1690 768,1722Z" class="a"/>
  <path d="M424,1712 C426,1684 444,1664 474,1658 C520,1650 560,1660 590,1682Z" fill="#FFF6DD"/>
  <path d="M756,1712 C754,1684 736,1664 706,1658 C660,1650 620,1660 590,1682Z" fill="#FFF0CC"/>
  <path d="M590,1682 L590,1716" stroke="#8A6F4B" stroke-width="4" opacity=".6"/>
  <path d="M450,1680 C490,1668 530,1672 566,1688 M448,1694 C490,1682 530,1686 568,1700 M616,1688 C650,1672 692,1668 730,1680 M614,1700 C650,1686 692,1682 734,1694" stroke="#8A6F4B" stroke-width="3" fill="none" opacity=".5"/>
</g>
${page(600, 1578, -24, 0.9, 0.95)}${page(700, 1540, 18, 0.7, 0.8)}${page(455, 1556, 30, 0.6, 0.7)}

<g>
  <ellipse cx="880" cy="1722" rx="74" ry="12" class="k" opacity=".5"/>
  <rect x="822" y="1702" width="116" height="20" rx="10" class="m5"/>
  <path d="M880,1704 L930,1600 L846,1560" fill="none" class="l5" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="930" cy="1600" r="11" class="a"/>
  <path d="M790,1546 L880,1540 L900,1600 L770,1640Z" class="a"/>
  <path d="M770,1640 L900,1600" stroke="#FFE7A8" stroke-width="8" stroke-linecap="round"/>
  <ellipse cx="832" cy="1626" rx="22" ry="12" fill="#FFF1C4" transform="rotate(-17 832 1626)"/>
  <ellipse cx="820" cy="1640" rx="80" ry="44" fill="#FFD58A" opacity=".5" filter="url(#b14)"/>
</g>`);
};

/* ---------- Cooking: a tiled wall, a pot and a pan on the flames ---------- */
const cooking = () => {
  const r = rng(3);
  let tiles = '';
  for (let row = 0; row < 26; row++) {
    for (let col = -1; col < 9; col++) {
      const x = col * 136 + (row % 2 ? 68 : 0), y = row * 68 - 20;
      const lit = r();
      tiles += `<rect x="${x + 3}" y="${y + 3}" width="130" height="62" rx="5" class="${lit < 0.12 ? 'a' : 'w'}" opacity="${lit < 0.12 ? 0.07 : lit < 0.4 ? 0.045 : 0.022}"/>`;
    }
  }
  const flame = (x, y, s, o = 1) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><path d="M0,0 C-26,-18 -22,-52 -4,-76 C-2,-58 10,-54 12,-70 C30,-48 30,-18 0,0Z" fill="#FF8A2B"/><path d="M0,-2 C-14,-14 -12,-34 -2,-48 C2,-36 10,-36 10,-44 C20,-28 16,-10 0,-2Z" fill="#FFD94A"/><path d="M0,-2 C-6,-8 -6,-18 0,-24 C6,-18 6,-8 0,-2Z" fill="#FFF7D6"/></g>`;
  const steam = (x, y, s, o) => `<path d="M0,0 C-30,-30 30,-52 0,-86 C-30,-120 28,-142 2,-178 C-18,-206 16,-224 4,-250" transform="translate(${x} ${y}) scale(${s})" class="wl" stroke-width="${n(13 / s)}" stroke-linecap="round" opacity="${o}"/>`;
  return svg(`<radialGradient id="cFire" cx=".5" cy="1" r=".75"><stop offset="0" stop-color="#FF7A1A" stop-opacity=".75"/><stop offset=".5" stop-color="#FF5A2A" stop-opacity=".22"/><stop offset="1" stop-color="#FF5A2A" stop-opacity="0"/></radialGradient>
<linearGradient id="cPot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D9DEE5"/><stop offset=".25" stop-color="#F6F8FA"/><stop offset=".6" stop-color="#AEB6C1"/><stop offset="1" stop-color="#7B8491"/></linearGradient>
<linearGradient id="cPan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A4047"/><stop offset="1" stop-color="#15181C"/></linearGradient>
<linearGradient id="cTileFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".08" stop-color="#fff"/><stop offset=".1" stop-color="#555"/><stop offset=".2" stop-color="#555"/><stop offset=".3" stop-color="#fff"/><stop offset="1" stop-color="#fff"/></linearGradient>
<mask id="cMask"><rect width="1080" height="1920" fill="url(#cTileFade)"/></mask>`, `
<g mask="url(#cMask)">${tiles}</g>

<rect x="0" y="112" width="1080" height="14" rx="4" class="m4"/>
<rect x="0" y="126" width="1080" height="8" class="k" opacity=".4"/>
<g>
  <rect x="96" y="36" width="56" height="76" rx="10" class="m3"/><rect x="90" y="26" width="68" height="16" rx="6" class="a" opacity=".8"/><rect x="106" y="62" width="36" height="26" rx="4" class="w" opacity=".3"/>
  <rect x="170" y="52" width="48" height="60" rx="9" class="m2"/><rect x="165" y="43" width="58" height="14" rx="6" class="a" opacity=".6"/>
  <path d="M290,112 C262,112 252,92 250,72 L370,72 C368,92 358,112 330,112Z" class="m5"/><path d="M244,66 h132 v8 h-132z" class="a" opacity=".8"/>
  <path d="M262,60 C262,50 358,50 358,60 L366,66 h-112z" class="m3"/>
  <rect x="440" y="24" width="26" height="88" rx="10" class="m3"/><rect x="446" y="8" width="14" height="22" rx="4" class="m5"/>
  <rect x="482" y="44" width="34" height="68" rx="12" class="m2"/><rect x="490" y="30" width="18" height="18" rx="4" class="a" opacity=".7"/>
  <rect x="700" y="40" width="60" height="72" rx="10" class="m3"/><rect x="694" y="30" width="72" height="16" rx="6" class="a" opacity=".8"/>
  <rect x="780" y="58" width="46" height="54" rx="9" class="m2"/><rect x="775" y="49" width="56" height="14" rx="6" class="a" opacity=".6"/>
</g>

<rect x="905" y="196" width="175" height="10" rx="5" fill="#B9C0CA" opacity=".8"/>
<g fill="none" stroke="#B9C0CA" stroke-width="5" opacity=".9"><path d="M940,202 v20 a8,8 0 0 0 16,0"/><path d="M996,202 v20 a8,8 0 0 0 16,0"/><path d="M1048,202 v20 a8,8 0 0 0 16,0"/></g>
<g opacity=".9">
  <rect x="943" y="226" width="10" height="170" rx="5" fill="#C9CFD8"/><path d="M924,396 h48 v10 c0,34 -48,34 -48,0z" fill="#C9CFD8"/>
  <rect x="999" y="226" width="10" height="150" rx="5" class="a"/><path d="M984,376 h40 l6,96 c0,8 -52,8 -52,0z" fill="#C9CFD8"/><g stroke="#000" stroke-opacity=".3" stroke-width="5"><line x1="996" y1="396" x2="994" y2="456"/><line x1="1012" y1="396" x2="1014" y2="456"/></g>
  <rect x="1051" y="226" width="10" height="130" rx="5" class="a"/><g fill="none" stroke="#C9CFD8" stroke-width="4"><path d="M1056,356 C1026,400 1032,470 1056,486 C1080,470 1086,400 1056,356"/><path d="M1056,356 C1042,400 1044,466 1056,486 C1068,466 1070,400 1056,356"/><line x1="1056" y1="356" x2="1056" y2="486"/></g>
</g>

<rect x="0" y="1500" width="1080" height="420" fill="url(#cFire)"/>
${steam(940, 1690, 1.5, 0.2)}${steam(1010, 1640, 1.9, 0.14)}
${steam(450, 1612, 0.42, 0.75)}${steam(520, 1606, 0.5, 0.8)}${steam(600, 1610, 0.42, 0.7)}

<rect x="0" y="1846" width="1080" height="74" fill="#101215"/>
<rect x="0" y="1846" width="1080" height="6" fill="#5A626D"/>
<g fill="#22262B"><rect x="250" y="1826" width="440" height="14" rx="5"/><rect x="290" y="1836" width="16" height="14"/><rect x="634" y="1836" width="16" height="14"/><rect x="742" y="1826" width="300" height="14" rx="5"/><rect x="770" y="1836" width="16" height="14"/><rect x="1000" y="1836" width="16" height="14"/></g>
<ellipse cx="470" cy="1836" rx="230" ry="46" fill="#FF7A1A" opacity=".6" filter="url(#b14)"/>
<ellipse cx="890" cy="1836" rx="160" ry="40" fill="#FF7A1A" opacity=".5" filter="url(#b14)"/>
${[310, 356, 402, 448, 494, 540, 586, 632].map((x, i) => flame(x, 1830, i % 2 ? 0.62 : 0.8)).join('')}
${[790, 838, 886, 934, 982].map((x, i) => flame(x, 1830, i % 2 ? 0.7 : 0.55)).join('')}

<g>
  <rect x="236" y="1652" width="66" height="22" rx="11" fill="#8B94A1"/><rect x="638" y="1652" width="66" height="22" rx="11" fill="#6F7885"/>
  <path d="M280,1628 h380 v130 c0,24 -18,40 -40,40 h-300 c-22,0 -40,-16 -40,-40z" fill="url(#cPot)"/>
  <rect x="280" y="1700" width="380" height="16" class="a"/>
  <path d="M270,1630 C290,1596 650,1596 670,1630 v8 h-400z" fill="#C3CAD3"/><path d="M300,1620 C340,1604 420,1602 460,1604" stroke="#fff" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/>
  <rect x="440" y="1580" width="60" height="22" rx="10" class="a"/>
  <rect x="270" y="1632" width="400" height="8" fill="#7B8491"/>
</g>

<g>
  <path d="M760,1770 h260 l-16,46 c-4,8 -12,12 -22,12 h-184 c-10,0 -18,-4 -22,-12z" fill="url(#cPan)"/>
  <rect x="752" y="1762" width="276" height="12" rx="6" fill="#59616C"/>
  <path d="M1020,1774 L1080,1746 L1080,1764 L1024,1790Z" fill="#22262B"/>
  <ellipse cx="846" cy="1760" rx="46" ry="12" fill="#FFF6DD"/><ellipse cx="840" cy="1757" rx="17" ry="7" fill="#FFC531"/>
  <ellipse cx="946" cy="1761" rx="40" ry="10" fill="#FFF6DD"/><ellipse cx="952" cy="1758" rx="15" ry="6" fill="#FFC531"/>
</g>

<g>
  <rect x="70" y="1846" width="150" height="0" />
  <rect x="96" y="1690" width="64" height="156" rx="16" class="m4"/><rect x="104" y="1660" width="48" height="40" rx="14" class="m5"/><circle cx="128" cy="1650" r="16" class="a"/><rect x="96" y="1760" width="64" height="12" class="k" opacity=".3"/>
  <rect x="24" y="1730" width="52" height="116" rx="12" fill="#E9ECF1" opacity=".9"/><rect x="28" y="1712" width="44" height="26" rx="8" fill="#B9C0CA"/><g fill="#555"><circle cx="42" cy="1722" r="2.5"/><circle cx="50" cy="1728" r="2.5"/><circle cx="58" cy="1722" r="2.5"/></g>
</g>`);
};

/* ---------- Hiking: ridges, pines, a trail, a sun ---------- */
const hiking = () => {
  const pine = (x, base, h, cls) => {
    const w = h * 0.44;
    let out = `<rect x="${n(x - h * 0.03)}" y="${n(base - h * 0.16)}" width="${n(h * 0.06)}" height="${n(h * 0.16)}" fill="#3A2A1A"/>`;
    for (let i = 0; i < 5; i++) {
      const top = base - h + (h * 0.84) * (i / 5) * 0.86;
      const bot = base - h + (h * 0.84) * ((i + 1.75) / 5.75);
      const half = (w / 2) * ((i + 1.6) / 6.2);
      out += `<path d="M${n(x)},${n(top)} L${n(x + half)},${n(bot)} Q${n(x)},${n(bot - h * 0.03)} ${n(x - half)},${n(bot)}Z" class="${cls}"/>`;
    }
    return out;
  };
  const bird = (x, y, s) => `<path d="M${x - 16 * s},${y} q${8 * s},${-10 * s} ${16 * s},0 q${8 * s},${-10 * s} ${16 * s},0" class="wl" stroke-width="${2.5 + s}" stroke-linecap="round" opacity=".55"/>`;
  return svg(`<radialGradient id="hSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE27A" stop-opacity=".75"/><stop offset=".35" stop-color="#FFC23C" stop-opacity=".22"/><stop offset="1" stop-color="#FFC23C" stop-opacity="0"/></radialGradient>
<linearGradient id="hHaze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--accent)" stop-opacity="0"/><stop offset="1" style="stop-color:var(--accent)" stop-opacity=".22"/></linearGradient>
<linearGradient id="hTrail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9D7A0"/><stop offset="1" stop-color="#B99A5E"/></linearGradient>`, `
<circle cx="940" cy="150" r="330" fill="url(#hSun)"/>
<g stroke="#FFE27A" stroke-width="9" stroke-linecap="round" opacity=".7"><line x1="1036.0" y1="150.0" x2="1058.0" y2="150.0"/><line x1="1028.7" y1="186.7" x2="1058.3" y2="199.0"/><line x1="1007.9" y1="217.9" x2="1023.4" y2="233.4"/><line x1="976.7" y1="238.7" x2="989.0" y2="268.3"/><line x1="940.0" y1="246.0" x2="940.0" y2="268.0"/><line x1="903.3" y1="238.7" x2="891.0" y2="268.3"/><line x1="872.1" y1="217.9" x2="856.6" y2="233.4"/><line x1="851.3" y1="186.7" x2="821.7" y2="199.0"/><line x1="844.0" y1="150.0" x2="822.0" y2="150.0"/><line x1="851.3" y1="113.3" x2="821.7" y2="101.0"/><line x1="872.1" y1="82.1" x2="856.6" y2="66.6"/><line x1="903.3" y1="61.3" x2="891.0" y2="31.7"/><line x1="940.0" y1="54.0" x2="940.0" y2="32.0"/><line x1="976.7" y1="61.3" x2="989.0" y2="31.7"/><line x1="1007.9" y1="82.1" x2="1023.4" y2="66.6"/><line x1="1028.7" y1="113.3" x2="1058.3" y2="101.0"/></g>
<circle cx="940" cy="150" r="74" fill="#FFE27A"/>
<circle cx="940" cy="150" r="74" fill="#FFF3B8" opacity=".5" filter="url(#b6)"/>
<g class="w" opacity=".13"><path d="M90,92 c0,-22 30,-30 44,-14 c10,-22 50,-18 54,6 c22,-4 34,22 12,30 h-106 c-22,0 -26,-22 -4,-22z"/><path d="M520,62 c0,-18 24,-24 36,-11 c8,-18 40,-14 43,5 c18,-3 27,18 10,24 h-85 c-18,0 -21,-18 -4,-18z"/></g>
${bird(700, 110, 1)}${bird(752, 84, 0.7)}${bird(660, 70, 0.6)}

<path d="M0,470 L180,410 L400,356 L520,280 L610,340 L730,226 L840,340 L1000,290 L1080,370 L1080,1400 L0,1400Z" class="m2" opacity=".55"/>
<path d="M730,226 L772,270 L750,274 L734,258 L712,276 L690,264Z M520,280 L552,302 L530,306 L516,296 L494,300Z M1000,290 L1040,334 L1014,330 L998,318 L972,326 L958,304Z" class="w" opacity=".28"/>
<rect x="0" y="1100" width="1080" height="500" fill="url(#hHaze)"/>
<path d="M0,1500 L70,1400 L150,1470 L300,1300 L420,1430 L560,1330 L700,1450 L860,1290 L990,1210 L1080,1300 L1080,1920 L0,1920Z" class="m2"/>
<path d="M990,1210 L1034,1254 L1012,1262 L996,1244 L972,1262 L948,1244Z M860,1290 L896,1326 L872,1322 L856,1338 L832,1318Z" class="w" opacity=".5"/>
<path d="M0,1590 L110,1540 L230,1576 L380,1532 L520,1574 L650,1536 L800,1570 L930,1470 L1010,1520 L1080,1480 L1080,1920 L0,1920Z" class="m3"/>
${pine(934, 1500, 96, 'm2')}${pine(1050, 1500, 80, 'm2')}${pine(120, 1556, 60, 'm2')}${pine(390, 1548, 54, 'm2')}${pine(660, 1552, 58, 'm2')}
<path d="M0,1660 C160,1590 330,1640 480,1612 C640,1582 800,1640 1080,1570 L1080,1920 L0,1920Z" class="m4"/>
<path d="M0,1760 C200,1690 420,1730 600,1700 C800,1668 940,1720 1080,1680 L1080,1920 L0,1920Z" class="m1"/>

<path d="M360,1920 C420,1840 660,1800 600,1752 C560,1720 470,1720 520,1688 C560,1664 640,1660 660,1640 C672,1628 640,1618 620,1612 L632,1610 C664,1616 700,1628 690,1646 C672,1672 596,1676 572,1694 C552,1712 650,1716 690,1756 C760,1824 600,1850 640,1920Z" fill="url(#hTrail)"/>
<path d="M430,1880 l30,-4 M520,1838 l26,-8 M600,1790 l18,-12" stroke="#8C7444" stroke-width="5" stroke-linecap="round" opacity=".6"/>

<g>
  <rect x="246" y="1690" width="14" height="150" rx="4" fill="#7A5A36"/>
  <path d="M170,1700 h150 l30,22 l-30,22 h-150z" fill="#C79A5B"/><path d="M186,1722 h112" stroke="#5E4526" stroke-width="6" stroke-linecap="round"/>
  <path d="M190,1760 h140 v38 h-140 l-26,-19z" fill="#A9803F"/><path d="M204,1779 h100" stroke="#5E4526" stroke-width="6" stroke-linecap="round"/>
</g>
<g class="k" opacity=".55"><ellipse cx="800" cy="1846" rx="62" ry="26"/><ellipse cx="866" cy="1862" rx="40" ry="18"/></g>
<path d="M746,1846 c0,-30 30,-42 54,-42 c30,0 62,16 62,42z" fill="#59606A"/><path d="M830,1864 c0,-20 20,-26 36,-26 c20,0 40,10 40,26z" fill="#6B737E"/><path d="M770,1822 c10,-10 24,-14 36,-14" stroke="#fff" stroke-width="4" opacity=".3" fill="none" stroke-linecap="round"/>

${pine(988, 1730, 470, 'm1')}${pine(1060, 1760, 330, 'm2')}${pine(916, 1770, 220, 'm1')}
${pine(24, 1700, 380, 'm1')}${pine(92, 1716, 150, 'm2')}
<path d="M988,1260 l40,96 M988,1300 l-36,90" stroke="#fff" stroke-width="3" opacity=".08"/>
<rect x="0" y="1700" width="1080" height="220" fill="url(#fadeDown)" opacity=".55"/>`);
};

/* ---------- Fishing: a dock, a rod, the line and what is under it ---------- */
const fishing = () => {
  const r = rng(21);
  const S = 1574;
  const fish = (x, y, s, cls, o, flip = false) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})" opacity="${o}"><path d="M-60,0 C-40,-30 20,-34 56,-4 L86,-30 L80,0 L86,30 L56,4 C20,34 -40,30 -60,0Z" class="${cls}"/><path d="M-10,-24 C0,-44 24,-44 30,-22Z" class="${cls}"/><circle cx="-36" cy="-6" r="5" class="k" opacity=".7"/><path d="M-18,-14 C-10,-4 -10,6 -18,16" class="kl" stroke-width="3" opacity=".3"/></g>`;
  let bubbles = '';
  for (let i = 0; i < 22; i++) bubbles += `<circle cx="${n(60 + r() * 960)}" cy="${n(S + 40 + r() * 290)}" r="${n(3 + r() * 9)}" class="wl" stroke-width="2.5" opacity="${n(0.2 + r() * 0.35)}"/>`;
  let stars = '';
  for (let i = 0; i < 26; i++) stars += `<circle cx="${n(r() * 1080)}" cy="${n(r() * 150)}" r="${n(1.5 + r() * 2.5)}" class="w" opacity="${n(0.25 + r() * 0.5)}"/>`;
  const weed = (x, h, cls) => `<path d="M${x},1920 C${x - 30},${1920 - h * 0.3} ${x + 34},${1920 - h * 0.6} ${x - 6},${1920 - h} C${x + 50},${1920 - h * 0.62} ${x - 8},${1920 - h * 0.3} ${x + 22},1920Z" class="${cls}"/>`;
  const reed = (x, top, lean) => `<path d="M${x},${S + 6} Q${x + lean * 0.4},${(S + top) / 2} ${x + lean},${top}" class="l5" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="${x + lean - 7}" y="${top - 8}" width="14" height="54" rx="7" fill="#8A5A34" transform="rotate(${lean * 0.25} ${x + lean} ${top + 20})"/>`;
  return svg(`<linearGradient id="fWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:color-mix(in srgb,var(--accent) 62%,var(--bg))"/><stop offset=".3" style="stop-color:color-mix(in srgb,var(--accent) 30%,var(--bg))"/><stop offset="1" style="stop-color:color-mix(in srgb,#000 45%,var(--bg))"/></linearGradient>
<linearGradient id="fRay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<radialGradient id="fMoon" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF6D0" stop-opacity=".5"/><stop offset="1" stop-color="#FFF6D0" stop-opacity="0"/></radialGradient>`, `
${stars}
<circle cx="960" cy="96" r="190" fill="url(#fMoon)"/>
<path d="M960,40 a58,58 0 1 0 50,86 a46,46 0 0 1 -50,-86z" fill="#FFF3C4"/>

${reed(18, 1340, 10)}${reed(40, 1400, -8)}${reed(58, 1300, 6)}
<path d="M30,${S + 4} Q8,1480 -6,1440 M46,${S + 4} Q64,1490 70,1456" class="l4" stroke-width="6" fill="none" stroke-linecap="round"/>

<path d="M0,${S} q45,-12 90,0 t90,0 t90,0 t90,0 t90,0 t90,0 t90,0 t90,0 t90,0 t90,0 t90,0 t90,0 L1080,1920 L0,1920Z" fill="url(#fWater)"/>
<path d="M0,${S} q45,-12 90,0 t90,0 t90,0 t90,0 t90,0 t90,0 t90,0 t90,0 t90,0 t90,0 t90,0 t90,0" class="wl" stroke-width="5" opacity=".75"/>
<path d="M-30,${S + 26} q45,-10 90,0 t90,0 t90,0 t90,0 t90,0 t90,0 t90,0 t90,0 t90,0 t90,0 t90,0 t90,0 t90,0" class="wl" stroke-width="3" opacity=".3"/>
<path d="M120,${S} L300,${S} L190,1920 L-60,1920Z M420,${S} L520,${S} L520,1920 L380,1920Z M640,${S} L760,${S} L900,1920 L720,1920Z" fill="url(#fRay)" opacity=".7"/>

<g>
  <path d="M96,1536 h330 c-6,30 -30,48 -66,48 h-212 c-30,0 -46,-20 -52,-48z" fill="#8A5A34"/>
  <path d="M96,1536 h330 l-4,14 h-322z" fill="#C58B52"/>
  <path d="M190,1550 h150" stroke="#5E3B1E" stroke-width="5" opacity=".6"/>
  <path d="M148,1584 h212 c36,0 60,18 66,48 h-330 c6,-28 22,-48 52,-48z" class="k" opacity=".22" transform="translate(0 10)"/>
</g>

<g>
  <rect x="930" y="1530" width="150" height="20" rx="4" fill="#C58B52"/>
  <rect x="930" y="1550" width="150" height="10" fill="#7A4E2A"/>
  <g stroke="#5E3B1E" stroke-width="3" opacity=".6"><line x1="968" y1="1530" x2="968" y2="1550"/><line x1="1006" y1="1530" x2="1006" y2="1550"/><line x1="1044" y1="1530" x2="1044" y2="1550"/></g>
  <rect x="946" y="1560" width="26" height="250" fill="#6B4424"/><rect x="946" y="1560" width="8" height="250" fill="#8A5A34"/>
  <rect x="1034" y="1560" width="26" height="300" fill="#6B4424"/><rect x="1034" y="1560" width="8" height="300" fill="#8A5A34"/>
  <rect x="940" y="1640" width="38" height="170" class="k" opacity=".25"/><rect x="1028" y="1640" width="38" height="220" class="k" opacity=".25"/>
  <ellipse cx="959" cy="${S + 4}" rx="34" ry="7" class="wl" stroke-width="3" opacity=".6"/><ellipse cx="1047" cy="${S + 4}" rx="34" ry="7" class="wl" stroke-width="3" opacity=".6"/>
</g>

<path d="M1064,1528 Q1010,1300 926,1040" fill="none" stroke="#E8EDF2" stroke-width="9" stroke-linecap="round"/>
<path d="M1064,1528 Q1046,1450 1028,1384" fill="none" class="al" stroke-width="16" stroke-linecap="round"/>
<circle cx="1014" cy="1396" r="20" fill="#3A4047"/><circle cx="1014" cy="1396" r="9" fill="#C9CFD8"/><path d="M1000,1410 l-18,14" stroke="#C9CFD8" stroke-width="6" stroke-linecap="round"/>
<g fill="none" stroke="#C9CFD8" stroke-width="4"><circle cx="985" cy="1236" r="6"/><circle cx="950" cy="1120" r="5"/><circle cx="926" cy="1040" r="5"/></g>
<path d="M926,1040 Q910,1300 914,${S - 22}" fill="none" stroke="#fff" stroke-width="2.5" opacity=".85"/>
<path d="M914,${S + 20} L914,1716 c0,22 -30,22 -30,2" fill="none" stroke="#fff" stroke-width="2.5" opacity=".7"/>
<path d="M884,1718 l-8,-12" stroke="#fff" stroke-width="3" opacity=".8" stroke-linecap="round"/>
<ellipse cx="914" cy="${S + 2}" rx="46" ry="10" class="wl" stroke-width="3" opacity=".8"/><ellipse cx="914" cy="${S + 2}" rx="86" ry="18" class="wl" stroke-width="2.5" opacity=".4"/><ellipse cx="914" cy="${S + 2}" rx="130" ry="26" class="wl" stroke-width="2" opacity=".2"/>
<path d="M896,${S - 4} a18,18 0 0 1 36,0z" fill="#FF4B4B"/><path d="M896,${S - 4} a18,18 0 0 0 36,0z" fill="#fff"/><rect x="911" y="${S - 36}" width="6" height="16" fill="#FF4B4B"/>

${fish(620, 1738, 1.25, 'm5', 1)}
<path d="M560,1730 C590,1722 640,1722 670,1734" class="wl" stroke-width="4" opacity=".25" stroke-linecap="round"/>
${fish(250, 1690, 0.55, 'a', 0.75)}${fish(330, 1722, 0.5, 'a', 0.6)}${fish(180, 1740, 0.5, 'a', 0.65)}${fish(280, 1774, 0.45, 'a', 0.5)}
${fish(470, 1860, 0.7, 'm4', 0.8, true)}
${bubbles}
${weed(60, 230, 'm4')}${weed(120, 150, 'm3')}${weed(760, 190, 'm4')}${weed(820, 120, 'm3')}${weed(1000, 160, 'm4')}
<path d="M-20,1920 C40,1880 120,1890 200,1904 C320,1880 420,1900 520,1908 C640,1886 760,1896 880,1904 C960,1890 1040,1894 1100,1920Z" class="k" opacity=".5"/>`);
};

/* ---------- Photography: a lens, film strips, lights out of focus ---------- */
const photography = () => {
  const r = rng(9);
  let bokeh = '';
  for (let i = 0; i < 34; i++) {
    const zone = r();
    const x = zone < 0.45 ? r() * 1080 : zone < 0.8 ? r() * 1080 : 900 + r() * 180;
    const y = zone < 0.45 ? r() * 140 : zone < 0.8 ? 1530 + r() * 390 : 200 + r() * 1300;
    const rad = 14 + r() * 46;
    const cls = r() < 0.6 ? 'a' : 'w';
    const o = n(0.06 + r() * 0.16);
    bokeh += `<circle cx="${n(x)}" cy="${n(y)}" r="${n(rad)}" class="${cls}" opacity="${o}"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(rad)}" class="${cls === 'a' ? 'al' : 'wl'}" stroke-width="2" opacity="${n(o * 1.6)}"/>`;
  }
  const strip = (x, w, tilt) => {
    let out = `<g transform="rotate(${tilt} ${x + w / 2} 960)"><rect x="${x}" y="-80" width="${w}" height="2080" fill="#08080A"/><rect x="${x}" y="-80" width="${w}" height="2080" class="a" opacity=".08"/>`;
    for (let y = -70; y < 2000; y += 44) out += `<rect x="${x + 7}" y="${y}" width="16" height="24" rx="4" class="a" opacity=".55"/><rect x="${x + w - 23}" y="${y}" width="16" height="24" rx="4" class="a" opacity=".55"/>`;
    if (w > 100) for (let y = -60, i = 0; y < 2000; y += 196, i++) out += `<rect x="${x + 32}" y="${y}" width="${w - 64}" height="176" rx="8" class="${i % 3 === 1 ? 'm4' : 'm2'}"/><path d="M${x + 32},${y + 176} l${(w - 64) * 0.4},-70 l${(w - 64) * 0.25},40 l${(w - 64) * 0.15},-24 l${(w - 64) * 0.2},54z" class="a" opacity=".3"/><circle cx="${x + w - 56}" cy="${y + 38}" r="12" class="a" opacity=".45"/>`;
    return `${out}</g>`;
  };
  const cx = 500, cy = 1850;
  // The aperture: seven blades around a seven-sided opening.
  let blades = '';
  const N = 7, R = 196, open = 78;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2, a2 = ((i + 1) / N) * Math.PI * 2;
    const p1 = [cx + Math.cos(a) * open, cy + Math.sin(a) * open];
    const p2 = [cx + Math.cos(a2) * open, cy + Math.sin(a2) * open];
    const o1 = [cx + Math.cos(a2 + 0.95) * R, cy + Math.sin(a2 + 0.95) * R];
    const o0 = [cx + Math.cos(a + 0.95) * R, cy + Math.sin(a + 0.95) * R];
    blades += `<path d="M${n(p1[0])},${n(p1[1])} L${n(p2[0])},${n(p2[1])} L${n(o1[0])},${n(o1[1])} A${R},${R} 0 0 0 ${n(o0[0])},${n(o0[1])}Z" class="${i % 2 ? 'm2' : 'm3'}" style="stroke:var(--accent)" stroke-width="2.5" stroke-opacity=".7"/>`;
  }
  let ridges = '';
  for (let i = 0; i < 72; i++) { const a = (i / 72) * Math.PI * 2; ridges += `<line x1="${n(cx + Math.cos(a) * 286)}" y1="${n(cy + Math.sin(a) * 286)}" x2="${n(cx + Math.cos(a) * 304)}" y2="${n(cy + Math.sin(a) * 304)}"/>`; }
  const corner = (x, y, sx, sy) => `<path d="M${x},${y + 70 * sy} L${x},${y} L${x + 70 * sx},${y}" class="wl" stroke-width="6" opacity=".5" stroke-linecap="round" stroke-linejoin="round"/>`;
  return svg(`<radialGradient id="pGlass" cx=".4" cy=".35" r=".8"><stop offset="0" style="stop-color:color-mix(in srgb,var(--accent) 55%,#0A0A12)"/><stop offset=".6" stop-color="#0A0A12"/><stop offset="1" stop-color="#000"/></radialGradient>
<radialGradient id="pFlash" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset=".3" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`, `
${bokeh}
${strip(0, 60, 0)}
${strip(928, 150, 3)}
${corner(96, 30, 1, 1)}${corner(880, 30, -1, 1)}
<circle cx="800" cy="84" r="120" fill="url(#pFlash)"/>
${sparkle(800, 84, 62, 'class="w" opacity=".9"')}${sparkle(800, 84, 30, 'class="a"')}
<g opacity=".5"><circle cx="150" cy="84" r="16" fill="#FF4B4B"/><circle cx="150" cy="84" r="26" fill="none" stroke="#FF4B4B" stroke-width="3" opacity=".6"/></g>
<g class="wl" stroke-width="3" opacity=".3"><path d="M440,84 h80 M480,44 v80"/><circle cx="480" cy="84" r="26"/></g>

<ellipse cx="${cx}" cy="1900" rx="420" ry="40" class="a" opacity=".25" filter="url(#b40)"/>
<circle cx="${cx}" cy="${cy}" r="318" fill="#050506"/>
<circle cx="${cx}" cy="${cy}" r="312" class="m2"/>
<g stroke="#000" stroke-width="5" opacity=".6">${ridges}</g>
<circle cx="${cx}" cy="${cy}" r="282" fill="#0B0B0E"/>
<circle cx="${cx}" cy="${cy}" r="270" fill="none" class="al" stroke-width="7"/>
<circle cx="${cx}" cy="${cy}" r="246" class="m1"/>
<circle cx="${cx}" cy="${cy}" r="246" fill="none" class="wl" stroke-width="2" opacity=".25" stroke-dasharray="3 14"/>
<circle cx="${cx}" cy="${cy}" r="214" fill="#000"/>
<circle cx="${cx}" cy="${cy}" r="204" fill="url(#pGlass)"/>
<g>${blades}</g>
<circle cx="${cx}" cy="${cy}" r="204" fill="none" class="al" stroke-width="4" opacity=".8"/>
<path d="M${cx - 150},${cy - 110} A186,186 0 0 1 ${cx - 30},${cy - 184}" class="wl" stroke-width="16" opacity=".35" stroke-linecap="round"/>
<path d="M${cx + 10},${cy - 186} A186,186 0 0 1 ${cx + 46},${cy - 180}" class="wl" stroke-width="16" opacity=".25" stroke-linecap="round"/>
<circle cx="${cx - 26}" cy="${cy - 30}" r="16" class="w" opacity=".5"/><circle cx="${cx + 20}" cy="${cy + 10}" r="8" class="a" opacity=".7"/>
<g transform="translate(96 1560)" opacity=".75"><path d="M0,60 L0,0 L60,0" class="wl" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>
<g transform="translate(880 1560)" opacity=".75"><path d="M0,60 L0,0 L-60,0" class="wl" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`);
};

/* ---------- Gardening: soil, sprouts, a watering can, vines ---------- */
const gardening = () => {
  const r = rng(13);
  const G = 1668;
  const leaf = (x, y, rot, s, fill) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(rot)}) scale(${s})"><path d="M0,0 C12,-24 44,-24 60,0 C44,24 12,24 0,0Z" fill="${fill}"/><path d="M4,0 L52,0" stroke="#0B3A22" stroke-width="2.5" opacity=".45"/></g>`;
  const flower = (x, y, s, o = 1) => `<g transform="translate(${n(x)} ${n(y)}) scale(${s})" opacity="${o}">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-15" rx="10" ry="15" class="a" transform="rotate(${a})"/>`).join('')}<circle r="8" fill="#FFE27A"/></g>`;
  // A vine: a wavy line with leaves on both sides and a flower now and then.
  const vine = (pts, seed) => {
    const rr = rng(seed);
    let d = `M${pts[0][0]},${pts[0][1]}`;
    let out = '';
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
      const mx = (x0 + x1) / 2 + (i % 2 ? 26 : -26), my = (y0 + y1) / 2;
      d += ` Q${n(mx)},${n(my)} ${x1},${y1}`;
      const ang = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;
      out += leaf(mx, my, ang + (i % 2 ? 62 : -62), 0.7 + rr() * 0.5, i % 3 ? '#3FAE6B' : '#7BD88F');
      out += leaf(x1, y1, ang + (i % 2 ? -70 : 70), 0.6 + rr() * 0.4, i % 2 ? '#2F8F5B' : '#57C27F');
      if (i % 3 === 2) out += flower(x1 + (i % 2 ? -14 : 14), y1 - 6, 0.9 + rr() * 0.4);
    }
    return `<path d="${d}" fill="none" stroke="#2F8F5B" stroke-width="6" stroke-linecap="round"/>${out}`;
  };
  let pebbles = '';
  for (let i = 0; i < 36; i++) pebbles += `<ellipse cx="${n(r() * 1080)}" cy="${n(G + 40 + r() * 210)}" rx="${n(4 + r() * 12)}" ry="${n(3 + r() * 6)}" class="${r() < 0.5 ? 'w' : 'k'}" opacity="${n(0.1 + r() * 0.2)}"/>`;
  const roots = (x) => `<path d="M${x},${G + 6} c-4,30 -30,40 -36,74 M${x},${G + 6} c2,34 6,50 0,96 M${x},${G + 6} c6,28 30,36 34,66 M${x - 18},${G + 50} c-16,6 -24,16 -30,30 M${x + 16},${G + 44} c14,6 20,14 28,30" fill="none" stroke="#C9A77A" stroke-width="3" opacity=".5" stroke-linecap="round"/>`;
  return svg(`<linearGradient id="gSoil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A3A22"/><stop offset=".5" stop-color="#3A2414"/><stop offset="1" stop-color="#1C110A"/></linearGradient>
<radialGradient id="gSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF1A8" stop-opacity=".45"/><stop offset="1" stop-color="#FFF1A8" stop-opacity="0"/></radialGradient>`, `
<circle cx="540" cy="1640" r="520" fill="url(#gSun)" opacity=".5"/>
${vine([[0, -10], [70, 30], [150, 20], [240, 62], [330, 34], [420, 78]], 2)}
${vine([[1080, -10], [1010, 40], [940, 26], [870, 70], [790, 44], [700, 86], [620, 52]], 4)}
${vine([[30, 130], [16, 300], [40, 480], [14, 660], [42, 840], [16, 1020], [40, 1200], [18, 1380]], 6)}

<rect x="984" y="700" width="14" height="${G - 700}" rx="5" fill="#B98A52"/>
<g stroke="#B98A52" stroke-width="8" stroke-linecap="round"><line x1="930" y1="860" x2="1052" y2="860"/><line x1="930" y1="1120" x2="1052" y2="1120"/><line x1="930" y1="1380" x2="1052" y2="1380"/></g>
<rect x="926" y="760" width="10" height="${G - 760}" rx="5" fill="#9C7240"/><rect x="1046" y="760" width="10" height="${G - 760}" rx="5" fill="#9C7240"/>
${vine([[990, G], [1040, 1560], [950, 1450], [1040, 1340], [950, 1230], [1040, 1120], [950, 1010], [1040, 900], [960, 800], [1010, 720]], 8)}

<path d="M0,${G} q60,-14 120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 L1080,1920 L0,1920Z" fill="url(#gSoil)"/>
<path d="M0,${G} q60,-14 120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0" fill="none" stroke="#3FAE6B" stroke-width="9" stroke-linecap="round"/>
${Array.from({ length: 40 }, (_, i) => { const x = 10 + i * 27 + r() * 10; return `<path d="M${n(x)},${G - 2} q${n(-4 + r() * 8)},-14 ${n(-6 + r() * 12)},-${n(16 + r() * 16)}" stroke="${i % 2 ? '#57C27F' : '#2F8F5B'}" stroke-width="4" fill="none" stroke-linecap="round"/>`; }).join('')}
${pebbles}
${roots(408)}${roots(532)}${roots(668)}${roots(806)}
<path d="M160,1800 c20,-22 40,22 60,0 s40,22 60,0 s40,-22 58,-4" fill="none" class="al" stroke-width="13" stroke-linecap="round"/><circle cx="340" cy="1796" r="2.5" class="k"/>

<g>
  <path d="M408,${G} C404,1640 410,1624 408,1606" stroke="#3FAE6B" stroke-width="7" fill="none" stroke-linecap="round"/>
  ${leaf(408, 1612, -150, 0.8, '#7BD88F')}${leaf(408, 1612, -30, 0.8, '#57C27F')}
</g>
<g>
  <path d="M532,${G} C536,1630 526,1590 532,1552" stroke="#2F8F5B" stroke-width="8" fill="none" stroke-linecap="round"/>
  ${leaf(532, 1640, -160, 0.95, '#57C27F')}${leaf(532, 1618, -24, 0.95, '#3FAE6B')}${leaf(531, 1586, -150, 0.8, '#7BD88F')}${leaf(531, 1566, -34, 0.75, '#57C27F')}
</g>
<g>
  <path d="M668,${G} C664,1630 672,1600 668,1574" stroke="#2F8F5B" stroke-width="8" fill="none" stroke-linecap="round"/>
  ${leaf(668, 1650, -165, 1.05, '#3FAE6B')}${leaf(668, 1640, -20, 1.0, '#57C27F')}
  <path d="M640,1540 c0,-10 12,-8 14,0 c4,-12 24,-12 28,0 c2,-8 14,-10 14,0 c2,30 -12,46 -28,46 s-30,-16 -28,-46z" class="a"/>
  <path d="M668,1548 c-6,10 -6,24 0,36" stroke="#000" stroke-opacity=".2" stroke-width="3" fill="none"/>
</g>
<g>
  <path d="M806,${G} C812,1630 800,1600 806,1572" stroke="#2F8F5B" stroke-width="8" fill="none" stroke-linecap="round"/>
  ${leaf(806, 1644, -158, 0.95, '#57C27F')}${leaf(806, 1626, -26, 0.9, '#3FAE6B')}
  ${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<ellipse cx="806" cy="1540" rx="11" ry="24" class="a" transform="rotate(${a} 806 1560)"/>`).join('')}
  <circle cx="806" cy="1560" r="14" fill="#FFD54A"/><circle cx="806" cy="1560" r="7" fill="#C98A1A"/>
</g>

<g>
  <path d="M96,1584 h150 l-10,86 h-130z" fill="#6FB7D9"/><path d="M96,1584 h150 l-3,22 h-144z" fill="#9AD3EE"/>
  <path d="M240,1640 L316,1570 l14,14 L246,1668z" fill="#4F9CC0"/>
  <path d="M304,1554 l44,36 l-12,12 l-40,-38z" fill="#9AD3EE"/>
  <path d="M110,1590 C40,1580 40,1660 106,1656" fill="none" stroke="#4F9CC0" stroke-width="12" stroke-linecap="round"/>
  <path d="M124,1584 C130,1540 216,1540 220,1584" fill="none" stroke="#4F9CC0" stroke-width="10" stroke-linecap="round"/>
  <rect x="104" y="1626" width="134" height="8" fill="#000" opacity=".15"/>
  <g fill="#9AD3EE"><path d="M352,1602 q-8,12 0,16 q8,-4 0,-16z"/><path d="M372,1596 q-8,12 0,16 q8,-4 0,-16z"/><path d="M362,1626 q-8,12 0,16 q8,-4 0,-16z"/><path d="M386,1620 q-8,12 0,16 q8,-4 0,-16z"/><path d="M344,1634 q-8,12 0,16 q8,-4 0,-16z"/></g>
</g>
${flower(900, 1870, 1.2, 0.6)}${flower(60, 1880, 1, 0.5)}
<rect x="0" y="1760" width="1080" height="160" fill="url(#fadeDown)" opacity=".6"/>`);
};

/* ---------- Drawing: brush strokes, splatters, a pencil, sketches ---------- */
const drawing = () => {
  const r = rng(17);
  const splat = (x, y, s, fill, o) => {
    let out = `<circle cx="${x}" cy="${y}" r="${n(18 * s)}" fill="${fill}"/>`;
    for (let i = 0; i < 12; i++) {
      const a = r() * Math.PI * 2, d = (22 + r() * 60) * s;
      out += `<circle cx="${n(x + Math.cos(a) * d)}" cy="${n(y + Math.sin(a) * d)}" r="${n((2 + r() * 8) * s)}" fill="${fill}"/>`;
      if (i % 4 === 0) out += `<path d="M${x},${y} L${n(x + Math.cos(a) * d * 1.3)},${n(y + Math.sin(a) * d * 1.3)}" stroke="${fill}" stroke-width="${n(5 * s)}" stroke-linecap="round"/>`;
    }
    return `<g opacity="${o}" filter="url(#rough)">${out}</g>`;
  };
  let grain = '';
  for (let i = 0; i < 130; i++) { const x = r() * 1080, y = r() * 1920, l = 20 + r() * 60; grain += `<line x1="${n(x)}" y1="${n(y)}" x2="${n(x + l)}" y2="${n(y + (r() - 0.5) * 6)}"/>`; }
  // A brush stroke: a fat line, then thinner dry lines trailing past its end.
  const stroke = (d, color, w, o) => `<g filter="url(#rough)" opacity="${o}" fill="none" stroke="${color}" stroke-linecap="round"><path d="${d}" stroke-width="${w}"/><path d="${d}" stroke-width="${w * 0.12}" transform="translate(0 ${-w * 0.62})" stroke-dasharray="180 26 90 40" opacity=".8"/><path d="${d}" stroke-width="${w * 0.1}" transform="translate(0 ${w * 0.64})" stroke-dasharray="120 34 200 20" opacity=".7"/></g><path d="${d}" fill="none" stroke="#fff" stroke-width="${w * 0.08}" transform="translate(0 ${-w * 0.2})" opacity="${o * 0.25}" stroke-linecap="round" stroke-dasharray="260 60"/>`;
  return svg(`<filter id="rough" x="-10%" y="-30%" width="120%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="16" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="sketch" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="1" seed="2" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="5"/></filter>
<linearGradient id="dPencil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE873"/><stop offset=".34" stop-color="#FFE873"/><stop offset=".34" stop-color="#FFD21F"/><stop offset=".68" stop-color="#FFD21F"/><stop offset=".68" stop-color="#E0A800"/><stop offset="1" stop-color="#E0A800"/></linearGradient>`, `
<g class="wl" stroke-width="1.5" opacity=".06">${grain}</g>

${stroke('M560,74 C680,30 800,110 1060,52', '#FF5D73', 46, 0.75)}
${splat(980, 120, 0.7, '#FF5D73', 0.7)}
${splat(150, 80, 0.8, '#4FC3F7', 0.6)}
<path d="M16,-20 v420 a14,14 0 0 0 28,0 v-420z M40,-20 v250 a10,10 0 0 0 20,0 v-250z" fill="#4FC3F7" opacity=".7"/><circle cx="30" cy="470" r="11" fill="#4FC3F7" opacity=".7"/>

<g filter="url(#sketch)" class="wl" stroke-width="3" opacity=".42" stroke-linecap="round" stroke-linejoin="round">
  <path d="M940,300 h90 v90 h-90z M970,270 h90 v90 h-90z M940,300 l30,-30 M1030,300 l30,-30 M940,390 l30,-30 M1030,390 l30,-30"/>
  <circle cx="990" cy="560" r="56"/><ellipse cx="990" cy="560" rx="56" ry="18"/><ellipse cx="990" cy="560" rx="20" ry="56"/>
  <path d="M990,730 l16,44 l46,2 l-36,28 l14,46 l-40,-26 l-38,26 l12,-46 l-36,-28 l46,-2z"/>
  <path d="M990,1010 m0,0 c10,-10 26,0 22,14 c-6,20 -36,18 -42,-2 c-8,-30 26,-50 52,-34 c34,20 28,74 -10,84 c-46,12 -84,-34 -66,-78"/>
  <path d="M930,1200 l60,-100 l60,100z M930,1200 l60,30 l60,-30 M990,1100 v130"/>
  <path d="M924,1340 h130 M924,1340 l0,-20 M956,1340 v-12 M989,1340 v-20 M1022,1340 v-12 M1054,1340 v-20"/>
  <path d="M930,1420 c30,-30 50,30 80,0 s40,-20 50,0"/>
</g>

${stroke('M-40,1650 C180,1560 360,1700 600,1610 S900,1560 1120,1640', 'var(--accent)', 84, 0.95)}
${stroke('M-40,1800 C140,1740 300,1840 520,1790 S860,1730 1120,1800', '#FF5D73', 70, 0.9)}
${stroke('M300,1900 C480,1850 700,1920 1120,1870', '#4FC3F7', 64, 0.9)}
${splat(120, 1880, 1.1, 'var(--accent)', 0.9)}
${splat(940, 1720, 0.9, '#4FC3F7', 0.85)}
${splat(700, 1560, 0.5, '#FF5D73', 0.8)}
${splat(60, 1560, 0.6, '#fff', 0.5)}

<path d="M84,1730 c40,-50 70,40 110,0 s60,-50 96,-4 s40,40 66,6" filter="url(#sketch)" fill="none" stroke="#1A1D2B" stroke-width="7" stroke-linecap="round" opacity=".85"/>
<g transform="translate(366 1736) rotate(-17)">
  <rect x="60" y="-30" width="560" height="60" fill="#000" opacity=".3" transform="translate(8 16)"/>
  <path d="M0,0 L74,-30 L74,30Z" fill="#F0CFA0"/><path d="M0,0 L26,-10.5 L26,10.5Z" fill="#2A2D38"/>
  <rect x="74" y="-30" width="440" height="60" fill="url(#dPencil)"/>
  <rect x="514" y="-30" width="52" height="60" fill="#C9CFD8"/><g stroke="#8E95A1" stroke-width="4"><line x1="526" y1="-30" x2="526" y2="30"/><line x1="540" y1="-30" x2="540" y2="30"/><line x1="554" y1="-30" x2="554" y2="30"/></g>
  <path d="M566,-30 h44 a16,16 0 0 1 16,16 v28 a16,16 0 0 1 -16,16 h-44z" fill="#FF8FA8"/>
</g>

<g transform="translate(880 1900) rotate(-64)">
  <rect x="0" y="-13" width="250" height="26" rx="13" fill="#8A5A34"/><rect x="0" y="-13" width="250" height="8" rx="4" fill="#B07A48"/>
  <rect x="240" y="-17" width="56" height="34" fill="#C9CFD8"/>
  <path d="M296,-17 c40,-12 80,0 104,17 c-24,17 -64,29 -104,17z" fill="#3A2A1A"/><path d="M350,-12 c20,0 36,6 50,12 c-14,6 -30,12 -50,12z" style="fill:var(--accent)"/>
</g>`);
};

/* ---------- Dancing: a mirror ball, spotlights, a lit dance floor ---------- */
const dancing = () => {
  const r = rng(29);
  const H = 1596, VY = 1130;
  let tiles = '';
  const rows = [0, 0.1, 0.24, 0.42, 0.66, 1].map((t) => H + (1920 - H) * t);
  for (let ri = 0; ri < rows.length - 1; ri++) {
    for (let c = -8; c < 8; c++) {
      const xa = (y, k) => 540 + k * 172 * ((y - VY) / (1920 - VY));
      const y0 = rows[ri], y1 = rows[ri + 1];
      const roll = r();
      const cls = (ri + c + 16) % 2 === 0 ? 'a' : 'm2';
      const o = cls === 'a' ? (roll < 0.3 ? 1 : 0.6) : 1;
      const fill = roll > 0.9 ? 'fill="#fff"' : roll > 0.8 ? 'fill="#5CE1FF"' : `class="${cls}"`;
      tiles += `<path d="M${n(xa(y0, c) + 2)},${n(y0 + 2)} L${n(xa(y0, c + 1) - 2)},${n(y0 + 2)} L${n(xa(y1, c + 1) - 3)},${n(y1 - 2)} L${n(xa(y1, c) + 3)},${n(y1 - 2)}Z" ${fill} opacity="${roll > 0.8 ? 0.85 : o}"/>`;
    }
  }
  // The mirror ball: rows of little mirrors, a few catching the light.
  const bx = 968, by = 168, br = 96;
  let facets = '';
  for (let lat = -5; lat <= 5; lat++) {
    const y = by + (lat / 6) * br, half = Math.sqrt(br * br - (y - by) ** 2), h = br / 6 - 3;
    const count = Math.max(3, Math.round(half / 11));
    for (let i = 0; i < count; i++) {
      const u0 = -1 + (2 * i) / count, u1 = -1 + (2 * (i + 1)) / count;
      const x0 = bx + Math.sin(u0 * Math.PI / 2) * half, x1 = bx + Math.sin(u1 * Math.PI / 2) * half;
      const roll = r();
      const fill = roll < 0.16 ? '#fff' : roll < 0.4 ? 'var(--accent)' : roll < 0.55 ? '#5CE1FF' : roll < 0.8 ? '#B9A6D8' : '#6E5A8E';
      facets += `<rect x="${n(x0 + 1.2)}" y="${n(y - h / 2)}" width="${n(Math.max(1, x1 - x0 - 2.4))}" height="${n(h)}" style="fill:${fill}"/>`;
    }
  }
  let dots = '';
  for (let i = 0; i < 70; i++) {
    const a = r() * Math.PI * 2, d = 160 + r() * 1500;
    const x = bx + Math.cos(a) * d * 0.9, y = by + Math.abs(Math.sin(a)) * d;
    if (x < -20 || y > H - 10) continue;
    const quiet = x > 60 && x < 900 && y > 140 && y < 360;
    dots += `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(7 + r() * 9)}" ry="${n(5 + r() * 6)}" transform="rotate(${n(a * 57)} ${n(x)} ${n(y)})" class="${r() < 0.5 ? 'a' : 'w'}" opacity="${quiet ? 0.07 : n(0.14 + r() * 0.3)}"/>`;
  }
  const note = (x, y, s, rot, o) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" opacity="${o}" class="a"><ellipse cx="0" cy="0" rx="17" ry="12" transform="rotate(-20)"/><rect x="13" y="-84" width="6" height="84"/><ellipse cx="56" cy="-14" rx="17" ry="12" transform="rotate(-20 56 -14)"/><rect x="69" y="-98" width="6" height="84"/><path d="M13,-84 L75,-98 L75,-76 L13,-62Z"/></g>`;
  const speaker = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#120818"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="none" class="al" stroke-width="4" opacity=".8"/><circle cx="${x + w / 2}" cy="${y + h * 0.3}" r="${n(w * 0.2)}" class="m3"/><circle cx="${x + w / 2}" cy="${y + h * 0.3}" r="${n(w * 0.08)}" class="a"/><circle cx="${x + w / 2}" cy="${y + h * 0.68}" r="${n(w * 0.34)}" class="m3"/><circle cx="${x + w / 2}" cy="${y + h * 0.68}" r="${n(w * 0.34)}" fill="none" class="al" stroke-width="3"/><circle cx="${x + w / 2}" cy="${y + h * 0.68}" r="${n(w * 0.14)}" class="a"/>`;
  return svg(`<linearGradient id="dBeamA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--accent)" stop-opacity=".42"/><stop offset="1" style="stop-color:var(--accent)" stop-opacity="0"/></linearGradient>
<linearGradient id="dBeamB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5CE1FF" stop-opacity=".34"/><stop offset="1" stop-color="#5CE1FF" stop-opacity="0"/></linearGradient>
<linearGradient id="dBeamC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE27A" stop-opacity=".3"/><stop offset="1" stop-color="#FFE27A" stop-opacity="0"/></linearGradient>
<radialGradient id="dBall" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
<linearGradient id="dFloorFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient>`, `
<path d="M40,-20 L110,-20 L520,1600 L-140,1600Z" fill="url(#dBeamA)" opacity=".5"/>
<path d="M330,-20 L390,-20 L1010,1600 L560,1600Z" fill="url(#dBeamB)" opacity=".4"/>
<path d="M620,-20 L680,-20 L420,1600 L60,1600Z" fill="url(#dBeamC)" opacity=".3"/>
<g fill="#1A0A20"><rect x="0" y="0" width="1080" height="18"/><path d="M50,18 h60 l10,34 h-80z M330,18 h60 l10,34 h-80z M620,18 h60 l10,34 h-80z"/></g>
<g><ellipse cx="80" cy="54" rx="40" ry="8" class="a"/><ellipse cx="360" cy="54" rx="40" ry="8" fill="#5CE1FF"/><ellipse cx="650" cy="54" rx="40" ry="8" fill="#FFE27A"/></g>
${dots}

<rect x="${bx - 2}" y="0" width="4" height="${by - br}" fill="#B9A6D8"/>
<circle cx="${bx}" cy="${by}" r="${br + 60}" class="a" opacity=".3" filter="url(#b40)"/>
<circle cx="${bx}" cy="${by}" r="${br}" fill="#2A1638"/>
${facets}
<circle cx="${bx}" cy="${by}" r="${br}" fill="url(#dBall)"/>
${sparkle(bx - 46, by - 50, 46, 'class="w"')}${sparkle(bx + 60, by + 30, 26, 'class="w" opacity=".9"')}${sparkle(bx - 96, by + 76, 20, 'class="a"')}${sparkle(bx + 20, by + 124, 16, 'class="w" opacity=".8"')}

${note(950, 520, 1, -8, 0.6)}${note(980, 820, 0.75, 10, 0.45)}${note(940, 1120, 0.9, -12, 0.5)}
${sparkle(30, 420, 22, 'class="w" opacity=".6"')}${sparkle(36, 900, 16, 'class="a" opacity=".8"')}${sparkle(1040, 660, 18, 'class="w" opacity=".6"')}${sparkle(28, 1320, 20, 'class="w" opacity=".5"')}

${speaker(928, 1290, 152, 306)}
${speaker(0, 1410, 64, 186)}

<rect x="0" y="${H}" width="1080" height="${1920 - H}" fill="#12061A"/>
${tiles}
<rect x="0" y="${H}" width="1080" height="${1920 - H}" fill="url(#dFloorFade)"/>
<ellipse cx="540" cy="${H}" rx="640" ry="40" class="a" opacity=".6" filter="url(#b40)"/>
<rect x="0" y="${H - 3}" width="1080" height="6" class="a"/>
<ellipse cx="300" cy="1760" rx="220" ry="60" class="a" opacity=".25" filter="url(#b40)"/>
<ellipse cx="760" cy="1720" rx="200" ry="50" fill="#5CE1FF" opacity=".2" filter="url(#b40)"/>
${sparkle(210, 1640, 26, 'class="w" opacity=".9"')}${sparkle(700, 1790, 34, 'class="w" opacity=".9"')}${sparkle(470, 1700, 16, 'class="w" opacity=".7"')}`);
};

/* ---------- Cover and closing: a theatre stage with five places on it ---------- */
const stage = () => {
  const r = rng(31);
  let confetti = '';
  for (let i = 0; i < 70; i++) {
    const zone = r();
    const x = zone < 0.5 ? r() * 1080 : zone < 0.75 ? 905 + r() * 170 : r() * 1080;
    const y = zone < 0.5 ? 130 + r() * 40 - 60 : zone < 0.75 ? 200 + r() * 1300 : 1530 + r() * 120;
    const col = ['var(--accent)', '#fff', '#FFD54A', '#FF5D8A', '#5CE1FF'][Math.floor(r() * 5)];
    confetti += `<rect x="${n(x)}" y="${n(y)}" width="${n(8 + r() * 10)}" height="${n(14 + r() * 12)}" rx="2" transform="rotate(${n(r() * 180)} ${n(x)} ${n(y)})" style="fill:${col}" opacity="${n(0.45 + r() * 0.5)}"/>`;
  }
  // Curtain folds: stripes of light and shadow.
  const curtain = (x0, x1) => {
    let out = `<rect x="${x0}" y="0" width="${x1 - x0}" height="1650" class="m4"/>`;
    const w = 34;
    for (let x = x0; x < x1; x += w) out += `<rect x="${x}" y="0" width="${w * 0.45}" height="1650" class="k" opacity=".32"/><rect x="${x + w * 0.6}" y="0" width="${w * 0.2}" height="1650" class="w" opacity=".12"/>`;
    return out;
  };
  let valance = '';
  for (let x = -40; x < 1080; x += 160) valance += `<path d="M${x},0 h160 v64 q-80,84 -160,0z" class="m4"/><path d="M${x + 10},60 q70,70 140,0" fill="none" class="k" stroke="#000" stroke-width="10" opacity=".25"/><path d="M${x + 30},34 q50,52 100,0" fill="none" stroke="#fff" stroke-width="5" opacity=".14"/><path d="M${x},64 q80,84 160,0" fill="none" style="stroke:#FFD54A" stroke-width="7"/><circle cx="${x}" cy="72" r="13" fill="#FFD54A"/><rect x="${x - 5}" y="80" width="10" height="34" rx="5" fill="#FFD54A"/>`;
  let heads = '';
  for (let i = 0; i < 15; i++) {
    const x = 20 + i * 76 + (r() - 0.5) * 30, y = 1830 + (i % 2) * 26 + r() * 14, s = 0.9 + r() * 0.35;
    heads += `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s)})"><circle r="30"/><path d="M-58,110 c0,-52 26,-72 58,-72 s58,20 58,72z"/>${i % 4 === 1 ? '<path d="M40,70 L64,-40 L80,-36 L62,84Z"/><circle cx="72" cy="-46" r="14"/>' : ''}${i % 5 === 3 ? '<path d="M-40,70 L-60,-30 L-76,-26 L-60,84Z"/><circle cx="-68" cy="-38" r="14"/>' : ''}</g>`;
  }
  const lights = [150, 280, 410, 540, 670, 800, 930].map((x) => `<circle cx="${x}" cy="1792" r="26" fill="#FFE9A8" opacity=".55" filter="url(#b14)"/><circle cx="${x}" cy="1792" r="10" fill="#FFF6D6"/>`).join('');
  const block = (x, w, top, cls, star) => `<rect x="${x}" y="${top}" width="${w}" height="${1770 - top}" class="${cls}"/><rect x="${x}" y="${top}" width="${w}" height="10" class="w" opacity=".35"/><rect x="${x + w - 12}" y="${top}" width="12" height="${1770 - top}" class="k" opacity=".25"/>${star ? `<path d="M${x + w / 2},${top + 34} l12,26 l28,3 l-21,19 l6,28 l-25,-14 l-25,14 l6,-28 l-21,-19 l28,-3z" class="d"/>` : ''}`;
  return svg(`<linearGradient id="sBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="sBeamA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--accent)" stop-opacity=".4"/><stop offset="1" style="stop-color:var(--accent)" stop-opacity="0"/></linearGradient>
<linearGradient id="sFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:color-mix(in srgb,var(--accent) 34%,var(--bg))"/><stop offset="1" style="stop-color:color-mix(in srgb,var(--accent) 8%,var(--bg))"/></linearGradient>`, `
<path d="M150,60 L250,60 L760,1640 L120,1640Z" fill="url(#sBeamA)" opacity=".45"/>
<path d="M830,60 L930,60 L960,1640 L320,1640Z" fill="url(#sBeamA)" opacity=".45"/>
<path d="M490,60 L590,60 L860,1640 L220,1640Z" fill="url(#sBeam)" opacity=".35"/>
${curtain(0, 64)}${curtain(912, 1080)}
<rect x="0" y="0" width="64" height="1650" fill="url(#fadeDown)" opacity=".5"/><rect x="912" y="0" width="168" height="1650" fill="url(#fadeDown)" opacity=".5"/>
${valance}
<rect x="0" y="0" width="1080" height="16" fill="#FFD54A" opacity=".9"/>
${confetti}

<path d="M-40,1650 Q540,1580 1120,1650 L1120,1920 L-40,1920Z" fill="url(#sFloor)"/>
<path d="M-40,1650 Q540,1580 1120,1650" fill="none" class="al" stroke-width="6"/>
<g class="kl" stroke-width="3" opacity=".25"><path d="M540,1616 L540,1800 M360,1622 L300,1800 M720,1622 L780,1800 M180,1634 L60,1800 M900,1634 L1020,1800"/></g>
<ellipse cx="540" cy="1700" rx="420" ry="60" class="w" opacity=".16" filter="url(#b40)"/>
${block(178, 140, 1690, 'm4', false)}${block(322, 140, 1640, 'm5', false)}${block(466, 148, 1570, 'a', true)}${block(618, 140, 1640, 'm5', false)}${block(762, 140, 1690, 'm4', false)}
<path d="M-40,1770 Q540,1740 1120,1770 L1120,1920 L-40,1920Z" fill="#0B0616"/>
<path d="M-40,1770 Q540,1740 1120,1770" fill="none" style="stroke:#FFD54A" stroke-width="5" opacity=".9"/>
${lights}
<g fill="#000" opacity=".92">${heads}</g>
<g fill="none" class="al" stroke-width="3" opacity=".35">${''}</g>`);
};

const SCENES = { gaming, 'working-out': workingOut, reading, cooking, hiking, fishing, photography, gardening, drawing, dancing, stage };

// The drawing for a scene name (a hobby's `scene`, or 'stage' for the cover
// and the closing slide).
export const scene = (key) => {
  const draw = SCENES[key];
  if (!draw) throw new Error(`No background scene called "${key}". There is one for each of: ${Object.keys(SCENES).join(', ')}`);
  return draw();
};
