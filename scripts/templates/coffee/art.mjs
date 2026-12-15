// The drawings for the Starbucks Order series: every cup, the café behind
// it and the things on the counter. All original SVG: a plain cup, no logo.
//
//   cup(key, mark)      one order's cup, 260x380, standing on its bottom edge
//   openCup(mark)       the cover's paper cup with no lid, in two layers so
//                       a Pokémon can sit inside it
//   mysteryCup()        a frosted cup with a question mark on its label
//   scene(key, where)   the café: wall, lamps, shelf, counter and, with a
//                       drink key, that drink's props

import { esc } from '../common.mjs';

const MARKER = `font-family="'Caveat Brush', cursive" fill="#1d1a18" text-anchor="middle"`;

// The marker writing: one or two short lines centered on (x, y).
const marker = (lines, x, y, size) => lines.map((l, i) =>
  `<text ${MARKER} x="${x}" y="${y + (i - (lines.length - 1) / 2) * size * 0.9}" font-size="${size}" dominant-baseline="middle">${esc(l)}</text>`).join('');

// ---------------------------------------------------------------- cold cups

const COLD = 'M38 120 L222 120 L197 354 Q196 364 186 364 L74 364 Q64 364 63 354 Z';

const ice = (x, y, r, s = 46) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="9" transform="rotate(${r} ${x + s / 2} ${y + s / 2})" fill="rgba(255,255,255,.15)" stroke="rgba(255,255,255,.6)" stroke-width="2.5"/>
<path d="M${x + 8} ${y + 10} h${s * 0.4}" transform="rotate(${r} ${x + s / 2} ${y + s / 2})" stroke="rgba(255,255,255,.65)" stroke-width="3" stroke-linecap="round"/>`;

const cubes = (list) => list.map((c) => ice(...c)).join('');
const ICE = [[58, 146, -12], [112, 150, 18], [164, 144, -6], [82, 196, 24], [140, 202, -20]];
const dots = (list, fill, r = 2.2) => list.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join('');

const grad = (id, stops) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;

const strawberry = (x, y, r, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">
<path d="M0 -15 C11 -24 25 -8 0 18 C-25 -8 -11 -24 0 -15Z" fill="#d3213b"/>
<path d="M0 -8 C6 -14 15 -5 0 10 C-15 -5 -6 -14 0 -8Z" fill="#f58a9b"/>
${dots([[-9, -6], [9, -6], [-5, 3], [5, 3], [0, 9]], '#ffe2a8', 1.4)}</g>`;

// What is inside each cold cup: [gradients, drawing]. The liquid's top is
// at y 138 (118 for the Frappuccino, whose whipped cream fills the dome).
const FILL = {
  macchiato: [
    grad('liq', [[0, '#3a1d0c'], [0.3, '#6b3b1a'], [0.5, '#b98552'], [0.66, '#ead5b6'], [1, '#f8efe0']]),
    `<rect x="30" y="138" width="200" height="232" fill="url(#liq)"/>
${cubes(ICE)}
<g fill="none" stroke="#c47a14" stroke-width="5" stroke-linecap="round" opacity=".95">
<path d="M48 138 q7 34 0 62 q-5 22 5 44"/><path d="M92 138 q-6 26 3 46"/><path d="M150 138 q8 30 -2 58 q-6 16 2 30"/><path d="M212 138 q-8 36 -1 66 q4 18 -4 38"/><path d="M180 138 q4 18 -2 32"/>
</g>`,
  ],
  pink: [
    grad('liq', [[0, '#f9bdd2'], [1, '#ec7fa8']]),
    `<rect x="30" y="138" width="200" height="232" fill="url(#liq)"/>
${strawberry(78, 168, -20)}${strawberry(176, 190, 25, 1.1)}${strawberry(120, 232, 8, 0.95)}${strawberry(92, 330, 30, 0.9)}${strawberry(166, 322, -24)}
${cubes([[100, 142, 14], [150, 146, -10], [56, 196, -18], [150, 222, 20]])}`,
  ],
  matcha: [
    grad('liq', [[0, '#5f9632'], [0.36, '#86b550'], [0.58, '#bcd596'], [0.76, '#eaf0d8'], [1, '#f8f7ec']]),
    `<rect x="30" y="138" width="200" height="232" fill="url(#liq)"/>
<path d="M40 232 q22 22 40 -4 q16 30 40 2 q18 26 40 -2 q18 22 40 0" fill="none" stroke="#86b550" stroke-width="10" opacity=".45" stroke-linecap="round"/>
${cubes(ICE)}`,
  ],
  coldbrew: [
    grad('liq', [[0, '#3a2014'], [1, '#1c0e08']]) + grad('cream', [[0, '#f4e6cf', 1], [0.3, '#f1dfc3', 0.95], [1, '#e9d2b0', 0]]),
    `<rect x="30" y="138" width="200" height="232" fill="url(#liq)"/>
<path d="M30 138 H230 V176 c-8 50 -20 18 -28 84 c-6 -56 -18 -34 -26 44 c-8 -92 -22 -52 -30 28 c-6 -70 -20 -60 -28 34 c-8 -66 -22 -84 -30 -22 c-6 -40 -18 -60 -28 -90 Z" fill="url(#cream)"/>
<rect x="30" y="138" width="200" height="26" fill="#f6ead6"/>
${cubes(ICE)}`,
  ],
  frapp: [
    grad('liq', [[0, '#e0c198'], [1, '#c79b68']]),
    `<rect x="30" y="118" width="200" height="252" fill="url(#liq)"/>
${dots([[60, 160], [90, 210], [130, 180], [170, 230], [200, 170], [80, 290], [120, 260], [160, 310], [110, 340], [180, 280], [70, 240], [150, 150]], 'rgba(255,255,255,.35)', 3)}
<g fill="none" stroke="#b0680f" stroke-width="5.5" stroke-linecap="round" opacity=".9">
<path d="M42 150 q26 34 52 6 t52 4 t52 -2 t30 6"/><path d="M50 214 q24 30 48 4 t48 6 t48 -4 t22 4"/><path d="M58 280 q22 26 42 4 t42 4 t42 -2"/>
</g>`,
  ],
  chai: [
    grad('liq', [[0, '#ead2ae'], [1, '#c48f5e']]),
    `<rect x="30" y="138" width="200" height="232" fill="url(#liq)"/>
<rect x="30" y="138" width="200" height="14" fill="#f5e8d0"/>
${cubes(ICE)}
${dots([[60, 160], [84, 250], [100, 300], [150, 270], [186, 180], [120, 190], [170, 330], [76, 334], [200, 240], [136, 240], [108, 156], [180, 290]], '#7d4a20', 2.4)}`,
  ],
  shaken: [
    grad('liq', [[0, '#d2a271'], [0.5, '#9a643a'], [1, '#55301a']]),
    `<rect x="30" y="138" width="200" height="232" fill="url(#liq)"/>
${cubes([...ICE, [70, 250, 10], [130, 258, -14], [104, 306, 22]])}
<rect x="30" y="138" width="200" height="34" fill="#f1e2c6"/>
${dots([[52, 150], [70, 162], [92, 148], [118, 160], [140, 150], [164, 162], [186, 150], [206, 160], [104, 166], [154, 168]], 'rgba(255,255,255,.75)', 5)}
${dots([[60, 146], [100, 152], [130, 144], [150, 158], [176, 146], [196, 152], [80, 156], [120, 148]], '#8a4f1f', 2)}`,
  ],
  water: [
    grad('liq', [[0, '#d9f0fb', 0.75], [1, '#a9d8f2', 0.75]]),
    `<rect x="30" y="138" width="200" height="232" fill="url(#liq)"/>
${cubes(ICE)}
<g fill="none" stroke="rgba(255,255,255,.9)" stroke-width="2.5"><circle cx="90" cy="290" r="6"/><circle cx="150" cy="320" r="4"/><circle cx="170" cy="268" r="5"/><circle cx="110" cy="336" r="3.5"/></g>`,
  ],
};

const STRAW = { macchiato: '#2f8f5b', pink: '#ffffff', matcha: '#f4c7d9', coldbrew: '#1d1a18', frapp: '#2f8f5b', chai: '#e9b15c', shaken: '#f6efe2', water: '#7ec4ea' };

const flatLid = `<path d="M26 104 Q26 96 34 96 H226 Q234 96 234 104 V114 Q234 122 226 122 H34 Q26 122 26 114Z" fill="rgba(255,255,255,.62)" stroke="#fff" stroke-width="3"/>
<path d="M36 104 H224" stroke="rgba(255,255,255,.9)" stroke-width="3" stroke-linecap="round"/>`;

// The Frappuccino's dome: whipped cream with caramel across it, under glass.
const dome = `<g>
<path d="M44 120 C40 96 60 92 66 82 C74 62 100 66 106 56 C116 40 146 40 154 56 C162 66 188 62 194 82 C202 92 220 96 216 120Z" fill="#fffaf0" stroke="#e6d8bf" stroke-width="2.5"/>
<path d="M70 100 q18 -14 36 -2 M118 78 q14 -12 30 0 M152 102 q16 -12 34 0 M96 116 q30 -12 66 0" fill="none" stroke="#e6d8bf" stroke-width="3" stroke-linecap="round"/>
<g fill="none" stroke="#b96d10" stroke-width="5" stroke-linecap="round"><path d="M62 104 q20 -30 44 -34 t44 -16"/><path d="M86 116 q26 -30 52 -34 t40 -12"/><path d="M128 118 q24 -22 44 -24 t26 -8"/></g>
<path d="M28 122 C28 54 86 30 130 30 C174 30 232 54 232 122Z" fill="rgba(255,255,255,.16)" stroke="#fff" stroke-width="3"/>
<path d="M52 96 C58 66 84 50 108 44" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="5" stroke-linecap="round"/>
<path d="M24 118 Q24 112 32 112 H228 Q236 112 236 118 Q236 126 228 126 H32 Q24 126 24 118Z" fill="rgba(255,255,255,.7)" stroke="#fff" stroke-width="3"/>
</g>`;

// A white label on the cup with the order in marker, as a barista writes it.
const label = (lines, y = 270) => `<g transform="rotate(-4 130 ${y})">
<rect x="74" y="${y - 33}" width="112" height="66" rx="6" fill="rgba(0,0,0,.2)" transform="translate(2 4)"/>
<rect x="74" y="${y - 33}" width="112" height="66" rx="6" fill="#fffdf6"/>
${marker(lines, 130, y + 2, lines.length > 1 ? 27 : (lines[0].length > 4 ? 34 : 44))}
</g>`;

const cakePop = (x, y, r = 0, s = 1, ball = '#f58fb5') => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">
<path d="M0 0 V-96" stroke="#fffdf6" stroke-width="7" stroke-linecap="round"/>
<path d="M0 0 V-96" stroke="rgba(0,0,0,.12)" stroke-width="2" transform="translate(2 0)"/>
<circle cx="0" cy="-124" r="38" fill="${ball}"/>
<path d="M-26 -140 A34 34 0 0 1 8 -158" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="6" stroke-linecap="round"/>
<path d="M-30 -104 A38 38 0 0 0 30 -100" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="6" stroke-linecap="round"/>
<g stroke="#fff" stroke-width="4" stroke-linecap="round"><path d="M-12 -132 l8 4"/><path d="M12 -144 l4 8"/><path d="M-2 -110 l8 -4"/><path d="M18 -116 l6 5"/><path d="M-22 -118 l5 -7"/><path d="M2 -150 l-7 3"/></g>
</g>`;

const cold = (key, mark) => {
  const [defs, fill] = FILL[key];
  const frapp = key === 'frapp';
  // The water is a smaller cup, with the cake pop leaning on it.
  const small = key === 'water';
  return `<svg class="cup" viewBox="0 0 260 380" width="260" height="380" aria-hidden="true">
<defs>${defs}<clipPath id="inside"><path d="${COLD}"/></clipPath></defs>
<ellipse cx="${small ? 124 : 130}" cy="370" rx="${small ? 108 : 86}" ry="7" fill="rgba(0,0,0,.32)"/>
<g${small ? ' transform="translate(-6 60) scale(.84)"' : ''}>
<path d="M172 ${frapp ? 6 : 12} L136 352" stroke="${STRAW[key]}" stroke-width="14" stroke-linecap="round"/>
<path d="M168 ${frapp ? 6 : 12} L132 352" stroke="rgba(0,0,0,.14)" stroke-width="3" stroke-linecap="round"/>
<g clip-path="url(#inside)">${fill}</g>
<path d="${COLD}" fill="rgba(255,255,255,.10)" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/>
<path d="M56 140 L76 340" stroke="rgba(255,255,255,.55)" stroke-width="7" stroke-linecap="round"/>
<path d="M204 150 L192 300" stroke="rgba(255,255,255,.25)" stroke-width="4" stroke-linecap="round"/>
${frapp ? dome : flatLid}
${frapp ? `<path d="M172 6 L162 40" stroke="${STRAW[key]}" stroke-width="14" stroke-linecap="round"/>` : ''}
${label(mark, 306)}
</g>
${small ? cakePop(214, 368, 4, 0.92) : ''}
</svg>`;
};

// ----------------------------------------------------------------- hot cups

const HOT = 'M50 132 L210 132 L191 362 Q190 370 181 370 L79 370 Q70 370 69 362 Z';
const paper = `<linearGradient id="paper" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ded5c5"/><stop offset=".3" stop-color="#fffdf8"/><stop offset=".7" stop-color="#fbf7ee"/><stop offset="1" stop-color="#d6ccbb"/></linearGradient>
<linearGradient id="kraft" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a97d50"/><stop offset=".3" stop-color="#d2a877"/><stop offset=".75" stop-color="#c79b69"/><stop offset="1" stop-color="#9c7146"/></linearGradient>`;

// The cardboard sleeve, with the order in marker on it.
const sleeve = (mark, size) => `<path d="M54 198 L206 198 L197 306 L63 306 Z" fill="url(#kraft)"/>
<g stroke="rgba(90,55,25,.22)" stroke-width="2">${[72, 88, 104, 120, 136, 152, 168, 184].map((x) => `<path d="M${x} 200 L${x + (130 - x) * 0.06} 304"/>`).join('')}</g>
<path d="M54 198 L206 198" stroke="rgba(255,255,255,.35)" stroke-width="2"/>
<g transform="rotate(-4 130 252)">${marker(mark, 130, 254, size)}</g>`;

const steam = (xs) => `<g fill="none" stroke="rgba(255,255,255,.6)" stroke-width="7" stroke-linecap="round">${xs.map(([x, y]) => `<path d="M${x} ${y} q-16 -14 0 -28 q16 -14 0 -28"/>`).join('')}</g>`;

const hot = (key, mark) => {
  const size = mark.length > 1 ? 34 : (mark[0].length > 4 ? 46 : 60);
  const top = key === 'psl'
    // No lid: whipped cream piled up with pumpkin spice on it.
    ? `<ellipse cx="130" cy="132" rx="82" ry="11" fill="#efe8da"/>
<g fill="#fffaf0" stroke="#e5d6bb" stroke-width="2.5"><ellipse cx="130" cy="122" rx="76" ry="22"/><ellipse cx="130" cy="100" rx="58" ry="20"/><ellipse cx="130" cy="80" rx="40" ry="17"/><ellipse cx="130" cy="63" rx="22" ry="13"/><ellipse cx="132" cy="50" rx="9" ry="8"/></g>
<path d="M70 122 q20 10 40 0 M96 100 q22 9 44 0 M108 80 q16 8 34 0 M150 120 q18 8 36 -2" fill="none" stroke="#e5d6bb" stroke-width="3" stroke-linecap="round"/>
${dots([[84, 114], [104, 126], [130, 112], [158, 124], [178, 114], [100, 96], [126, 90], [152, 100], [118, 74], [142, 78], [130, 58], [168, 104], [92, 106], [140, 66]], '#a2531a', 2.6)}
<path d="M50 132 Q130 152 210 132" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
${steam([[80, 60], [186, 64]])}`
    : `<path d="M60 112 L66 90 Q68 82 76 82 H184 Q192 82 194 90 L200 112Z" fill="#f1ece1" stroke="#d9d0bf" stroke-width="2"/>
<ellipse cx="166" cy="88" rx="13" ry="3.5" fill="#bfb6a4"/>
<rect x="40" y="110" width="180" height="24" rx="10" fill="#fffdf8" stroke="#d9d0bf" stroke-width="2"/>
<path d="M52 118 H208" stroke="#e4dccd" stroke-width="3" stroke-linecap="round"/>
${steam([[100, 74], [132, 62], [164, 74]])}`;
  return `<svg class="cup" viewBox="0 0 260 380" width="260" height="380" aria-hidden="true">
<defs>${paper}</defs>
<ellipse cx="130" cy="370" rx="84" ry="7" fill="rgba(0,0,0,.32)"/>
<path d="${HOT}" fill="url(#paper)"/>
${sleeve(mark, size)}
${top}
</svg>`;
};

export const cup = (key, mark) => (key === 'black' || key === 'psl' ? hot(key, mark) : cold(key, mark));

// The cover's cup: a paper cup with no lid. `back` is the inside of the
// rim, `front` the cup itself; whatever is drawn between them sits in it.
export const openCup = (mark) => ({
  back: `<svg class="cup-back" viewBox="0 0 260 380" aria-hidden="true"><ellipse cx="130" cy="370" rx="92" ry="8" fill="rgba(0,0,0,.4)"/><ellipse cx="130" cy="134" rx="80" ry="15" fill="#b9ae9a"/><ellipse cx="130" cy="138" rx="72" ry="10" fill="#8d8270"/></svg>`,
  front: `<svg class="cup-front" viewBox="0 0 260 380" aria-hidden="true"><defs>${paper}</defs>
<path d="M50 134 Q130 164 210 134 L191 362 Q190 370 181 370 L79 370 Q70 370 69 362 Z" fill="url(#paper)"/>
<path d="M50 134 Q130 164 210 134" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
<path d="M55 212 Q130 232 205 212 L197 310 Q130 328 63 310 Z" fill="url(#kraft)"/>
<path d="M55 212 Q130 232 205 212" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="2"/>
<g transform="rotate(-4 130 268)">${marker(mark, 130, 272, mark[0].length > 6 ? 44 : 54)}</g>
</svg>`,
});

// A cup that gives nothing away: frosted, with a question mark.
export const mysteryCup = () => `<svg class="mystery" viewBox="0 0 260 380" aria-hidden="true">
<ellipse cx="130" cy="370" rx="86" ry="7" fill="rgba(0,0,0,.35)"/>
<path d="M172 12 L150 110" stroke="rgba(255,255,255,.5)" stroke-width="14" stroke-linecap="round"/>
<path d="${COLD}" fill="rgba(255,255,255,.16)" stroke="rgba(255,255,255,.7)" stroke-width="3.5" stroke-linejoin="round"/>
<path d="M56 140 L76 340" stroke="rgba(255,255,255,.4)" stroke-width="7" stroke-linecap="round"/>
<path d="M26 104 Q26 96 34 96 H226 Q234 96 234 104 V114 Q234 122 226 122 H34 Q26 122 26 114Z" fill="rgba(255,255,255,.4)" stroke="rgba(255,255,255,.8)" stroke-width="3"/>
<g transform="rotate(-4 130 250)"><rect x="76" y="198" width="108" height="104" rx="8" fill="#fffdf6"/>${marker(['?'], 130, 254, 96)}</g>
</svg>`;

// -------------------------------------------------------------------- props
// Each is drawn in a 100x100 box standing on its bottom edge.

const P = {
  bean: `<g transform="rotate(24 50 54)"><ellipse cx="50" cy="54" rx="29" ry="41" fill="#5b3418"/><path d="M44 16 Q64 54 44 92" fill="none" stroke="#2c1608" stroke-width="5" stroke-linecap="round"/><path d="M30 34 Q28 54 34 70" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="5" stroke-linecap="round"/></g>`,
  strawberry: `<path d="M50 98 C8 70 6 40 20 28 C36 16 64 16 80 28 C94 40 92 70 50 98Z" fill="#dc2540"/><path d="M24 40 Q22 56 32 72" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="6" stroke-linecap="round"/>${dots([[36, 44], [52, 40], [68, 46], [30, 60], [46, 58], [62, 62], [74, 60], [40, 76], [56, 78], [50, 90]], '#ffe0a0', 2.4)}<path d="M50 30 L24 14 L42 16 L50 0 L58 16 L76 14 Z" fill="#3c9a3a"/>`,
  pumpkin: `<rect x="44" y="12" width="12" height="22" rx="5" fill="#5d7a2a"/><ellipse cx="26" cy="64" rx="22" ry="32" fill="#d8641a"/><ellipse cx="74" cy="64" rx="22" ry="32" fill="#d8641a"/><ellipse cx="38" cy="64" rx="20" ry="34" fill="#e8781f"/><ellipse cx="62" cy="64" rx="20" ry="34" fill="#e8781f"/><ellipse cx="50" cy="64" rx="16" ry="35" fill="#f39233"/><path d="M40 40 Q36 62 42 86" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="5" stroke-linecap="round"/>`,
  leaf: `<path d="M50 96 L50 62 L22 70 L30 54 L6 44 L28 36 L22 14 L42 26 L50 2 L58 26 L78 14 L72 36 L94 44 L70 54 L78 70 L50 62" fill="#e0902a" stroke="#b9601a" stroke-width="3" stroke-linejoin="round"/>`,
  caramel: `<rect x="6" y="58" width="46" height="40" rx="8" fill="#c27a18"/><rect x="48" y="62" width="46" height="36" rx="8" fill="#a9640f"/><rect x="26" y="22" width="46" height="40" rx="8" fill="#dc9a36"/><path d="M34 32 h20 M14 68 h16 M56 72 h18" stroke="rgba(255,255,255,.5)" stroke-width="5" stroke-linecap="round"/>`,
  bowl: `<path d="M6 46 H94 Q92 98 50 98 Q8 98 6 46Z" fill="#f3ecdd"/><ellipse cx="50" cy="46" rx="44" ry="11" fill="#e0d7c4"/><ellipse cx="50" cy="47" rx="38" ry="8" fill="#7fae3f"/><path d="M30 46 q10 -5 20 0 t20 0" fill="none" stroke="#b6d77c" stroke-width="3" stroke-linecap="round"/><path d="M18 60 Q20 80 34 90" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
  whisk: `<rect x="42" y="2" width="16" height="44" rx="7" fill="#d9b876"/><path d="M42 40 h16" stroke="#3a2a14" stroke-width="5"/><g fill="none" stroke="#e7cd92" stroke-width="4" stroke-linecap="round"><path d="M44 46 Q14 70 22 98"/><path d="M47 46 Q30 72 36 98"/><path d="M50 46 V98"/><path d="M53 46 Q70 72 64 98"/><path d="M56 46 Q86 70 78 98"/></g>`,
  dollop: `<g fill="#fffaf0" stroke="#e3d5bd" stroke-width="2.5"><ellipse cx="50" cy="84" rx="42" ry="14"/><ellipse cx="50" cy="66" rx="33" ry="13"/><ellipse cx="50" cy="50" rx="24" ry="11"/><ellipse cx="50" cy="36" rx="14" ry="9"/><ellipse cx="51" cy="25" rx="6" ry="6"/></g><g fill="none" stroke="#b96d10" stroke-width="4.5" stroke-linecap="round"><path d="M16 80 q18 -22 34 -26 t26 -22"/><path d="M40 92 q20 -20 36 -24"/></g>`,
  cube: `<path d="M50 14 L90 34 L50 54 L10 34Z" fill="#e3f4fd" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M10 34 L50 54 V98 L10 78Z" fill="#b9def3" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M90 34 L50 54 V98 L90 78Z" fill="#93c7e6" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M20 48 V70" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
  anise: `<g transform="translate(50 54)">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<g transform="rotate(${a})"><path d="M0 -6 C12 -18 10 -36 0 -44 C-10 -36 -12 -18 0 -6Z" fill="#7a3d1c" stroke="#4f2510" stroke-width="2"/><ellipse cx="0" cy="-24" rx="3.5" ry="7" fill="#d9a05a"/></g>`).join('')}<circle r="7" fill="#4f2510"/></g>`,
  cinnamon: `<g transform="rotate(-14 50 70)"><rect x="4" y="56" width="92" height="20" rx="10" fill="#9a5424"/><rect x="4" y="56" width="92" height="7" rx="3.5" fill="#b96a30"/><circle cx="92" cy="66" r="7" fill="none" stroke="#5e2f10" stroke-width="3"/></g><g transform="rotate(8 50 84)"><rect x="8" y="76" width="88" height="20" rx="10" fill="#8a4a1e"/><rect x="8" y="76" width="88" height="7" rx="3.5" fill="#a86028"/><circle cx="12" cy="86" r="7" fill="none" stroke="#5e2f10" stroke-width="3"/></g>`,
  shaker: `<path d="M26 40 H74 L68 98 H32Z" fill="#cdd5db"/><path d="M26 40 H74 L72 56 H28Z" fill="#aeb8c0"/><path d="M30 22 H70 L74 40 H26Z" fill="#dfe5e9"/><rect x="38" y="4" width="24" height="18" rx="5" fill="#bfc8cf"/><path d="M38 46 L42 92" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
  sugar: `<rect x="8" y="60" width="38" height="38" rx="5" fill="#b9783a"/><rect x="50" y="62" width="38" height="36" rx="5" fill="#a06530"/><rect x="28" y="24" width="38" height="38" rx="5" fill="#cf9150"/>${dots([[36, 34], [50, 44], [58, 32], [18, 72], [32, 86], [62, 74], [76, 88], [44, 54]], 'rgba(255,255,255,.45)', 2)}`,
  cakepop: `<g transform="scale(.62)">${cakePop(80, 160)}</g>`,
  cakepop2: `<g transform="scale(.62)">${cakePop(80, 160, 0, 1, '#8b5a3c')}</g>`,
  drop: `<path d="M50 6 C76 44 84 58 84 68 A34 34 0 0 1 16 68 C16 58 24 44 50 6Z" fill="#8fd0f3"/><path d="M34 60 Q30 74 40 84" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
};

// Which props each drink gets: the one on the shelf and in the picture
// frame, then the row along the counter.
const PROPS = {
  macchiato: ['caramel', ['caramel', 'bean', 'caramel', 'bean', 'caramel']],
  pink: ['strawberry', ['strawberry', 'strawberry', 'cube', 'strawberry', 'strawberry']],
  black: ['bean', ['bean', 'bean', 'bean', 'bean', 'bean']],
  psl: ['pumpkin', ['pumpkin', 'leaf', 'pumpkin', 'cinnamon', 'pumpkin']],
  matcha: ['bowl', ['whisk', 'bowl', 'whisk', 'bowl', 'whisk']],
  frapp: ['dollop', ['dollop', 'caramel', 'dollop', 'caramel', 'dollop']],
  coldbrew: ['cube', ['cube', 'bean', 'cube', 'bean', 'cube']],
  chai: ['anise', ['cinnamon', 'anise', 'cinnamon', 'anise', 'cinnamon']],
  shaken: ['shaker', ['sugar', 'shaker', 'sugar', 'cinnamon', 'sugar']],
  water: ['cakepop', ['cakepop', 'drop', 'cakepop2', 'drop', 'cakepop']],
};

const prop = (name, x, base, size, rot = 0) => `<g transform="translate(${x} ${base - size}) scale(${size / 100}) rotate(${rot} 50 50)">${P[name]}</g>`;

// ------------------------------------------------------------------ the café

const lamp = (x, drop) => `<path d="M${x} 0 V${drop}" stroke="#16120f" stroke-width="5"/>
<circle cx="${x}" cy="${drop + 74}" r="150" fill="url(#glow)"/>
<path d="M${x - 16} ${drop} h32 l40 62 h-112 Z" fill="#1b1714"/>
<path d="M${x - 56} ${drop + 62} h112" stroke="var(--accent)" stroke-width="5" stroke-linecap="round"/>
<ellipse cx="${x}" cy="${drop + 66}" rx="26" ry="12" fill="#ffe7ae"/>`;

// The whole room behind a slide. `where` says how it is laid out:
//   'item'     a shelf at y 528 for the cup, the counter along the bottom
//   'cover'    no shelf; the counter is higher, at y 1330, for the big cup
//   'closing'  no shelf; a wooden floor from y 1400
export const scene = (key, where = 'item') => {
  const [solo, row] = PROPS[key] ?? [];
  const counterTop = where === 'cover' ? 1330 : where === 'closing' ? 1400 : 1690;
  const shelf = where === 'item' ? `<rect x="0" y="568" width="1080" height="46" fill="url(#under)"/>
<rect x="0" y="528" width="1080" height="16" fill="#c08a52"/>
<rect x="0" y="544" width="1080" height="24" fill="url(#wood)"/>
<path d="M0 544 H1080" stroke="rgba(0,0,0,.25)" stroke-width="2"/>` : '';
  const things = solo && where === 'item' ? `${prop(solo, 928, 530, 128)}
<g transform="rotate(3 990 800)"><rect x="922" y="690" width="150" height="196" rx="4" fill="#1b1714"/><rect x="934" y="702" width="126" height="172" fill="#fbf3e2"/>${prop(solo, 950, 842, 94)}</g>
<g transform="rotate(-4 996 1060)"><circle cx="996" cy="1060" r="74" fill="#1b1714"/><circle cx="996" cy="1060" r="62" fill="#fbf3e2"/>${prop(row[1], 956, 1100, 80)}</g>
${row.map((name, i) => prop(name, 30 + i * 212 + (i % 2) * 14, counterTop + 22 - (i % 2) * 8, 150 + (i % 2 ? -18 : 12), (i % 2 ? 8 : -6))).join('\n')}` : '';
  return `<svg class="scene" viewBox="0 0 1080 1920" aria-hidden="true">
<defs>
<pattern id="tiles" width="160" height="120" patternUnits="userSpaceOnUse"><path d="M0 0 H160 M0 60 H160 M0 0 V60 M80 60 V120" fill="none" stroke="rgba(255,255,255,.09)" stroke-width="3"/><path d="M0 3 H160 M0 63 H160" fill="none" stroke="rgba(0,0,0,.10)" stroke-width="2"/></pattern>
<radialGradient id="glow"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".55"/><stop offset=".4" stop-color="#ffe2a0" stop-opacity=".16"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></radialGradient>
<radialGradient id="light" cx=".45" cy=".22" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></radialGradient>
<linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8c5a2d"/><stop offset="1" stop-color="#5e3a1b"/></linearGradient>
<linearGradient id="under" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".4"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
<linearGradient id="front" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b2c16"/><stop offset="1" stop-color="#24140a"/></linearGradient>
</defs>
<rect width="1080" height="1920" style="fill:var(--wall)"/>
<rect width="1080" height="1920" fill="url(#tiles)"/>
<rect width="1080" height="1920" fill="url(#light)"/>
${lamp(170, 30)}${lamp(540, 8)}${lamp(930, 46)}
${shelf}
<rect x="0" y="${counterTop}" width="1080" height="44" fill="#c08a52"/>
<path d="M0 ${counterTop + 4} H1080" stroke="rgba(255,255,255,.3)" stroke-width="3"/>
<rect x="0" y="${counterTop + 44}" width="1080" height="${1920 - counterTop - 44}" fill="url(#front)"/>
<rect x="0" y="${counterTop + 44}" width="1080" height="22" fill="url(#under)"/>
<g stroke="rgba(0,0,0,.28)" stroke-width="4">${[90, 270, 450, 630, 810, 990].map((x) => `<path d="M${x} ${counterTop + 44} V1920"/>`).join('')}</g>
${things}
</svg>`;
};
