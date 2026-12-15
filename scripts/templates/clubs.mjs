// Slide designs for the Premier League club series: "Your Pokémon team
// based on the club you support". Matchday, seen from above: every club
// slide is a pitch with the team lined up on it in formation,
//
//   the striker (number 9)          one, with the reason beside it
//   two in midfield (10 and 8)
//   two at the back (5 and 4)
//   the keeper (number 1)           one, with the reason beside it
//
// under a stand full of supporters in the club's colors, who hold up a
// knitted bar scarf with the club's name on it. Each Pokémon has a name
// plate in the club's color with a little shirt in the club's kit (plain,
// stripes, pinstripes, or a body with different sleeves) and its squad
// number, and the reason it was picked underneath. The legendary can wear
// the captain's armband (a yellow C). A strip of LED hoarding between the
// stand and the pitch carries the comment ask.
//
// Fan-made: no crests, badges, sponsors or league logos anywhere. Names and
// colors only; the scarf, shirts, pitch and crowd are drawn here.
//
// A club in the part file sets:
//   kit:    { pattern: 'plain' | 'stripes' | 'pinstripes' | 'sleeves', c1, c2, trim }
//   scarf:  { bg, bar, text }      the scarf's body, its bars and the letters
//   dark:   the stand's dark base color
//   mow:    how the pitch is cut: 'bands' | 'columns' | 'checks' | 'diagonal' | 'rings'
//   nickname, chant:               the two chips under the scarf
//   team:   six of [name, [types], reason, 'c'?] in the order striker, two
//           midfielders, two defenders, keeper. 'c' gives the armband.
//
// The cover is a matchday programme under the floodlights and the closing
// slide is full time, with a ticket stub for the next part. Neither names
// a club, so people swipe to find theirs.

import { spriteSlug } from '../slides-data.mjs';
import { esc, slidePage, fontLink } from './common.mjs';

// Saira Condensed for everything set large; Rubik (always loaded) for the
// small print on the ticket.
const FONTS = fontLink('Saira+Condensed:wght@600;700;800;900');

const NUMBERS = [9, 10, 8, 5, 4, 1];
const TOTAL = 2;

const img = (name) => `<img src="../../sprites/${spriteSlug(name)}.png" alt="${esc(name)}" onerror="this.parentElement.classList.add('missing');this.remove()">`;
const hero = (name) => `<img src="../../sprites/cover-${spriteSlug(name)}.png" alt="${esc(name)}" onerror="this.parentElement.classList.add('missing');this.remove()">`;

// White or near-black, whichever reads on `hex`.
const on = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  const lum = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  return lum > 0.6 ? '#14161A' : '#FFFFFF';
};

// The largest size at which `text` fits on one line `width` pixels wide in
// Saira Condensed capitals (about 0.5em a letter); the stylesheet caps it.
const fit = (text, width) => `style="--fit:${Math.floor(width / (text.length * 0.5))}px"`;

// The same "random" numbers every build, so a slide never changes by itself.
const rng = (seed) => () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
};

// ---------- Drawings ----------

// A shirt in the club's kit with a squad number on it.
let shirtId = 0;
const shirt = (kit, number) => {
  const id = `sh${++shirtId}`;
  const { pattern, c1, c2, trim = c2 } = kit;
  const body = 'M24 8 L31 4 Q50 19 69 4 L76 8 L76 90 L24 90 Z';
  const sleeves = 'M31 4 L9 14 L0 36 L16 44 L24 32 L24 8 Z M69 4 L91 14 L100 36 L84 44 L76 32 L76 8 Z';
  let fill = '';
  if (pattern === 'stripes') fill = [0, 2, 4].map((i) => `<rect x="${24 + i * 10.4}" y="0" width="10.4" height="92" fill="${c2}"/>`).join('');
  if (pattern === 'pinstripes') fill = [0, 1, 2, 3, 4, 5].map((i) => `<rect x="${28 + i * 8.6}" y="0" width="1.6" height="92" fill="${c2}" opacity=".75"/>`).join('');
  const sleeveFill = pattern === 'sleeves' ? c2 : c1;
  return `<svg class="shirt" viewBox="-3 0 106 94" aria-hidden="true">
        <defs><clipPath id="${id}"><path d="${body}"/></clipPath></defs>
        <path d="${sleeves}" fill="${sleeveFill}" stroke="#0B0D10" stroke-width="3" stroke-linejoin="round"/>
        <path d="${body}" fill="${c1}"/>
        <g clip-path="url(#${id})">${fill}</g>
        <path d="${body}" fill="none" stroke="#0B0D10" stroke-width="3" stroke-linejoin="round"/>
        <path d="M31 4 Q50 19 69 4" fill="none" stroke="${trim}" stroke-width="5" stroke-linecap="round"/>
        <text x="50" y="72" text-anchor="middle" font-size="46" fill="${on(c1)}" stroke="${c1}" stroke-width="7" paint-order="stroke" stroke-linejoin="round">${number}</text>
      </svg>`;
};

// A stand full of supporters between y0 and y1: rows of heads and
// shoulders, the back rows smaller and dimmer. `colors` are their shirts.
const SKIN = ['#F1C9A5', '#E0AC86', '#C68D64', '#9A6845', '#6E4630', '#F6D7BA'];
const crowd = (y0, y1, colors, seed, { step = 46, row = 42, fade = true } = {}) => {
  const r = rng(seed);
  const out = [];
  const rows = Math.ceil((y1 - y0) / row) + 1;
  for (let j = 0; j < rows; j++) {
    const y = y0 + j * row;
    const dim = fade ? 0.55 + 0.45 * (j / rows) : 1;
    for (let x = (j % 2 ? -step / 2 : 0) - 10; x < 1100; x += step) {
      const dx = x + (r() - 0.5) * 10;
      const dy = y + (r() - 0.5) * 8;
      const c = colors[Math.floor(r() * colors.length)];
      const s = SKIN[Math.floor(r() * SKIN.length)];
      const up = r() < 0.12;
      out.push(`<g opacity="${dim.toFixed(2)}"><ellipse cx="${dx.toFixed(0)}" cy="${(dy + 30).toFixed(0)}" rx="19" ry="17" fill="${c}"/>${up ? `<rect x="${(dx - 21).toFixed(0)}" y="${(dy - 14).toFixed(0)}" width="7" height="36" rx="3.5" fill="${c}"/><rect x="${(dx + 14).toFixed(0)}" y="${(dy - 14).toFixed(0)}" width="7" height="36" rx="3.5" fill="${c}"/>` : ''}<circle cx="${dx.toFixed(0)}" cy="${(dy + 6).toFixed(0)}" r="10.5" fill="${s}"/></g>`);
    }
  }
  return out.join('');
};

// How the groundsman cut the grass.
const MOW = {
  bands: '<pattern id="mow" width="182" height="182" patternUnits="userSpaceOnUse"><rect width="182" height="91" fill="#fff" opacity=".1"/></pattern>',
  columns: '<pattern id="mow" width="152" height="152" patternUnits="userSpaceOnUse" x="30"><rect width="76" height="152" fill="#fff" opacity=".1"/></pattern>',
  checks: '<pattern id="mow" width="182.4" height="182" patternUnits="userSpaceOnUse" x="30" y="10"><rect width="91.2" height="91" fill="#fff" opacity=".1"/><rect x="91.2" y="91" width="91.2" height="91" fill="#fff" opacity=".1"/></pattern>',
  diagonal: '<pattern id="mow" width="150" height="150" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><rect width="75" height="150" fill="#fff" opacity=".1"/></pattern>',
  rings: '',
};
const rings = () => [9, 7, 5, 3, 1].map((i) => `<circle cx="486" cy="1011" r="${i * 95}" fill="#fff" opacity=".1"/><circle cx="486" cy="1011" r="${(i - 1) * 95}" fill="#1E8B3C"/>`).join('');

// The pitch from above, under the stand: mown grass, the markings, a goal
// with its net at the near end, the boards behind it and the far stand.
const ground = (it) => {
  const { c1, c2 } = it.kit;
  const seed = [...it.name].reduce((a, ch) => a + ch.charCodeAt(0), 7);
  const fans = [c1, c1, c1, c2, c2, it.scarf.bg, '#20242B'];
  const boards = Array.from({ length: 7 }, (_, i) => `<rect x="${i * 160 - 20}" y="1640" width="160" height="56" fill="${i % 2 ? c2 : c1}"/>`).join('');
  return `<div class="bleed ground">
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" aria-hidden="true">
      <defs>
        ${MOW[it.mow] ?? MOW.bands}
        <pattern id="net" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M0 0 L14 14 M14 0 L0 14" stroke="#fff" stroke-width="1.6" opacity=".8"/></pattern>
        <linearGradient id="standShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".72"/><stop offset=".55" stop-color="#000" stop-opacity=".38"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient>
        <linearGradient id="lowShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".2"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></linearGradient>
        <radialGradient id="lights" cx=".45" cy=".5" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient>
      </defs>
      <rect width="1080" height="440" fill="${it.dark}"/>
      ${crowd(-10, 400, fans, seed)}
      <rect width="1080" height="440" fill="url(#standShade)"/>
      <rect y="440" width="1080" height="1480" fill="#1E8B3C"/>
      ${it.mow === 'rings' ? rings() : '<rect y="440" width="1080" height="1200" fill="url(#mow)"/>'}
      <rect y="440" width="1080" height="1200" fill="url(#lights)"/>
      <g fill="none" stroke="#fff" stroke-width="6" opacity=".82">
        <rect x="30" y="462" width="912" height="1098"/>
        <path d="M30 1011 H942"/>
        <circle cx="486" cy="1011" r="122"/>
        <rect x="226" y="462" width="520" height="200"/>
        <rect x="361" y="462" width="250" height="76"/>
        <path d="M402 662 A104 104 0 0 0 570 662"/>
        <rect x="226" y="1360" width="520" height="200"/>
        <rect x="361" y="1484" width="250" height="76"/>
        <path d="M402 1360 A104 104 0 0 1 570 1360"/>
        <path d="M30 486 A24 24 0 0 0 54 462 M918 462 A24 24 0 0 0 942 486 M30 1536 A24 24 0 0 1 54 1560 M918 1560 A24 24 0 0 1 942 1536"/>
      </g>
      <g fill="#fff" opacity=".82"><circle cx="486" cy="1011" r="8"/><circle cx="486" cy="604" r="7"/><circle cx="486" cy="1418" r="7"/></g>
      <rect x="406" y="1560" width="160" height="58" fill="#0d3d1c" opacity=".45"/>
      <rect x="406" y="1560" width="160" height="58" fill="url(#net)"/>
      <path d="M406 1560 V1618 H566 V1560" fill="none" stroke="#fff" stroke-width="7"/>
      <rect y="1632" width="1080" height="8" fill="#0A0C0F"/>
      ${boards}
      <rect y="1640" width="1080" height="56" fill="#000" opacity=".12"/>
      <rect y="1696" width="1080" height="224" fill="${it.dark}"/>
      ${crowd(1700, 1930, fans, seed + 3, { fade: false })}
      <rect y="1696" width="1080" height="224" fill="url(#lowShade)"/>
    </svg>
  </div>`;
};

// A supporter's fist gripping the scarf, fingers wrapped over the front,
// with the arm in a sleeve of the club's color running down behind the
// hoarding. Drawn in the scarf's own box (132 tall).
const fist = (x, skin, sleeve) => `<g transform="translate(${x} 0)">
      <path d="M-4 150 H68 L72 222 H-8 Z" fill="${sleeve}" stroke="#0B0D10" stroke-width="4"/>
      <rect x="-8" y="140" width="80" height="22" rx="6" fill="#fff" opacity=".85" stroke="#0B0D10" stroke-width="4"/>
      <rect x="-6" y="-16" width="76" height="166" rx="26" fill="${skin}" stroke="#0B0D10" stroke-width="4"/>
      <path d="M-4 22 H50 M-4 58 H54 M-4 94 H50" stroke="#0B0D10" stroke-width="4" stroke-linecap="round" opacity=".55"/>
      <path d="M52 -6 Q70 30 60 122" stroke="#0B0D10" stroke-width="4" fill="none" stroke-linecap="round" opacity=".35"/>
    </g>`;

// A football, drawn the old way: white with dark patches.
const ball = (cx, cy, r) => {
  const pent = (px, py, pr, rot) => Array.from({ length: 5 }, (_, i) => { const a = rot + i * 1.2566; return `${(px + pr * Math.sin(a)).toFixed(1)},${(py - pr * Math.cos(a)).toFixed(1)}`; }).join(' ');
  const outer = Array.from({ length: 5 }, (_, i) => { const a = i * 1.2566; return [cx + r * 0.78 * Math.sin(a), cy - r * 0.78 * Math.cos(a), a]; });
  return `<g>
      <ellipse cx="${cx + r * 0.1}" cy="${cy + r * 0.98}" rx="${r * 1.05}" ry="${r * 0.2}" fill="#000" opacity=".35"/>
      <clipPath id="ballclip"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#F7F7F2"/>
      <g clip-path="url(#ballclip)">
        <polygon points="${pent(cx, cy, r * 0.3, 0)}" fill="#15171C"/>
        ${outer.map(([x, y, a]) => `<polygon points="${pent(x, y, r * 0.3, a + Math.PI)}" fill="#15171C"/><path d="M${(cx + r * 0.3 * Math.sin(a)).toFixed(1)} ${(cy - r * 0.3 * Math.cos(a)).toFixed(1)} L${(cx + r * 0.52 * Math.sin(a)).toFixed(1)} ${(cy - r * 0.52 * Math.cos(a)).toFixed(1)}" stroke="#15171C" stroke-width="${r * 0.035}"/>`).join('')}
        <circle cx="${cx - r * 0.3}" cy="${cy - r * 0.35}" r="${r * 1.1}" fill="none" stroke="#000" stroke-width="${r * 0.5}" opacity=".12"/>
      </g>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#15171C" stroke-width="${r * 0.05}"/>
    </g>`;
};

// The night match on the cover and the closing slide: floodlights, a stand
// in every club's colors at once, and the pitch running away from you.
const EVERYONE = ['#D8202F', '#1F5FD0', '#F4F4F4', '#7A263A', '#7CC3F2', '#14161A', '#F7D417', '#F58220', '#2F9E5B', '#C8102E', '#0B3FA8', '#F4F4F4'];
const lamp = (x) => `<g transform="translate(${x} 0)">
      <rect x="-9" y="150" width="18" height="760" fill="#0A1030"/>
      <path d="M-9 300 L9 340 M9 300 L-9 340 M-9 420 L9 460 M9 420 L-9 460 M-9 540 L9 580 M9 540 L-9 580 M-9 660 L9 700 M9 660 L-9 700" stroke="#182560" stroke-width="4"/>
      <rect x="-86" y="34" width="172" height="124" rx="10" fill="#0A1030"/>
      ${[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => `<circle cx="${-60 + c * 40}" cy="${58 + r * 38}" r="14" fill="#FFFBE0"/>`).join('')).join('')}
    </g>`;
const night = () => {
  const stripes = [];
  for (let i = -8; i < 9; i++) {
    const bx = 486 + i * 190;
    const tx = 486 + i * 190 * 0.27;
    stripes.push(`<path d="M${tx} 1030 L${tx + 190 * 0.27} 1030 L${bx + 190} 1920 L${bx} 1920 Z" fill="${i % 2 ? '#22933F' : '#1C8038'}"/>`);
  }
  return `<div class="bleed night">
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060B2A"/><stop offset="1" stop-color="#1A2C78"/></linearGradient>
        <radialGradient id="glow"><stop offset="0" stop-color="#FFF6C2" stop-opacity=".75"/><stop offset=".35" stop-color="#FFF6C2" stop-opacity=".18"/><stop offset="1" stop-color="#FFF6C2" stop-opacity="0"/></radialGradient>
        <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF8CF" stop-opacity=".3"/><stop offset="1" stop-color="#FFF8CF" stop-opacity="0"/></linearGradient>
        <linearGradient id="crowdShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060B2A" stop-opacity=".8"/><stop offset="1" stop-color="#060B2A" stop-opacity=".3"/></linearGradient>
        <radialGradient id="spot" cx=".5" cy=".35" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>
      </defs>
      <rect width="1080" height="1920" fill="url(#sky)"/>
      <path d="M62 150 L-260 1920 L620 1920 Z" fill="url(#beam)"/>
      <path d="M1010 150 L460 1920 L1340 1920 Z" fill="url(#beam)"/>
      <circle cx="62" cy="96" r="330" fill="url(#glow)"/>
      <circle cx="1010" cy="96" r="330" fill="url(#glow)"/>
      ${lamp(62)}${lamp(1010)}
      <g transform="translate(0 96)">
      <path d="M0 800 L1080 770 V830 H0 Z" fill="#070C2C"/>
      <rect y="826" width="1080" height="190" fill="#0B1238"/>
      ${crowd(822, 980, EVERYONE, 41, { fade: false })}
      <rect y="826" width="1080" height="190" fill="url(#crowdShade)"/>
      <rect y="1000" width="1080" height="34" fill="#05081C"/>
      ${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 124 - 10}" y="1004" width="116" height="26" rx="3" fill="${EVERYONE[(i * 5) % EVERYONE.length]}" opacity=".85"/>`).join('')}
      <rect y="1030" width="1080" height="890" fill="#1E8B3C"/>
      ${stripes.join('')}
      <rect y="1030" width="1080" height="890" fill="url(#spot)"/>
      <path d="M0 1052 H1080" stroke="#fff" stroke-width="6" opacity=".8"/>
      <path d="M-40 1262 H1120" stroke="#fff" stroke-width="9" opacity=".8"/>
      <ellipse cx="486" cy="1262" rx="350" ry="90" fill="none" stroke="#fff" stroke-width="9" opacity=".8"/>
      </g>
      ${ball(880, 1740, 150)}
    </svg>
  </div>`;
};

// ---------- Club slides ----------

const plate = (it, [name, , , flag], i) => `<div class="plate">
      ${shirt(it.kit, NUMBERS[i])}
      <h3>${esc(name)}</h3>${flag === 'c' ? '<span class="cap" title="Captain">C</span>' : ''}
    </div>`;

const player = (it, m, i, cls = '') => `<div class="player ${cls}">
    <div class="art">${img(m[0])}</div>
    <div class="txt">
    ${plate(it, m, i)}
    <p class="why">${esc(m[2])}</p>
    </div>
  </div>`;

export const itemSlide = (part, it) => {
  if (it.team.length !== 6) throw new Error(`${it.name}: a line-up is six, not ${it.team.length}`);
  for (const [name, , why] of it.team) if (!why) throw new Error(`${it.name}: ${name} needs a reason`);
  const k = it.kit;
  const s = it.scarf;
  const style = `--c1:${k.c1};--c2:${k.c2};--on1:${on(k.c1)};--dark:${it.dark};--sbg:${s.bg};--sbar:${s.bar};--stx:${s.text};--chip:${it.chip ?? k.c1};--onchip:${on(it.chip ?? k.c1)}`;
  const t = it.team;
  return slidePage(`Your Pokémon team if you support ${it.name}`, `<main class="slide club" style="${esc(style)}">
  ${ground(it)}
  <p class="kicker">Your Pokémon team if you support…</p>
  <div class="scarfrow">
    <div class="bleed scarf"><svg viewBox="0 0 1500 132" width="1500" height="132" aria-hidden="true" style="overflow:visible">${fist(268, '#E0AC86', k.c1)}${fist(1226, '#9A6845', k.c2)}</svg></div>
    <h1 ${fit(it.name, 770)}>${esc(it.name)}</h1>
  </div>
  <div class="bleed led"></div>
  <div class="chips"><span class="chip nick">${esc(it.nickname)}</span><span class="chip">${esc(it.chant)}</span></div>
  <p class="board"><span>Comment your club</span><i></i><span>Part ${part.n} of ${part.series?.total ?? TOTAL}</span></p>
  <section class="pitch">
  ${player(it, t[0], 0, 'solo')}
  <div class="line">
  ${player(it, t[1], 1)}
  ${player(it, t[2], 2)}
  </div>
  <div class="line">
  ${player(it, t[3], 3)}
  ${player(it, t[4], 4)}
  </div>
  ${player(it, t[5], 5, 'solo keeper')}
  </section>
</main>`, FONTS);
};

// ---------- Cover and closing slide ----------

export const coverSlide = (part) => {
  const c = part.cover;
  const total = part.series?.total ?? TOTAL;
  return slidePage(`${part.title} (cover)`, `<main class="slide cover">
  ${night()}
  <div class="mast"><span class="prog">Matchday programme</span><span class="no">Part ${part.n} of ${total}</span></div>
  <h1><span>Your Pokémon team</span><span>based on the</span><em>club</em><span class="big">you support</span></h1>
  <div class="hero">${hero(c.pokemon)}</div>
  <p class="hook">${esc(c.hook)}</p>
  <p class="ask">${esc(c.ask)}</p>
</main>`, FONTS);
};

export const closingSlide = (part) => {
  const c = part.closing;
  const total = part.series?.total ?? TOTAL;
  const next = Math.min(part.n + 1, total);
  const bars = [5, 2, 3, 6, 2, 4, 2, 7, 3, 2, 5, 3, 2, 6, 4, 2, 3, 5];
  let x = 0;
  const code = bars.map((w, i) => { const r = `<rect x="${x}" y="0" width="${w}" height="60" fill="#14161A"/>`; x += w + (i % 3 ? 3 : 5); return r; }).join('');
  return slidePage(c.headline, `<main class="slide closing">
  ${night()}
  <div class="mast"><span class="prog">Full time</span><span class="no">Part ${part.n} of ${total}</span></div>
  <h1>${esc(c.headline)}</h1>
  <p class="sub">${esc(c.sub)}</p>
  <div class="foot">
    <div class="ticket">
      <div class="stub"><b>Admit</b><b>one</b></div>
      <div class="main">
        <small>Next fixture</small>
        <strong>Part ${next}</strong>
        <span>Follow to get in</span>
        <svg viewBox="0 0 ${x} 60" width="${x * 1.6}" height="40" aria-hidden="true">${code}</svg>
      </div>
    </div>
    <div class="hero">${hero(c.pokemon ?? part.cover.pokemon)}</div>
  </div>
</main>`, FONTS);
};

export const siteCredits = () => '';
export const assets = () => [];
