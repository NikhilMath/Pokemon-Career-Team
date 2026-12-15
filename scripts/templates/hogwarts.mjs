// Slide designs for the Hogwarts houses series: a portrait gallery in a
// castle. Unlike the other series (a title over a 2x3 grid), each house
// slide is that house's common-room wall in its colours, with the six
// Pokémon hung on it as framed portraits. Under every portrait an engraved
// nameplate gives the Pokémon's name and why it was sorted there. The one
// legendary on the team gets the grand frame, four times the size of the
// others, with a "House legend" ribbon.
//
// The four rooms share one system (name, three trait plaques, the wall of
// frames, a pennant down the side) but each has its own wall, metal and
// light: Gryffindor is scarlet damask, gold frames, floating candles and a
// hearth; Slytherin is green dungeon stone, silver frames, lanterns and
// windows into the lake; Hufflepuff is honey-yellow panelling, black
// frames, hanging plants and barrels; Ravenclaw is a midnight-blue tower,
// bronze frames, stars and a tall window.
//
// All heraldry here is original: plain shields in the house colours with a
// geometric device (a sword, a gem, a honeycomb, a moon and star). No
// official crests, lettering or characters. The cover never says which
// Pokémon are inside, so people swipe to find their house.

import { spriteSlug } from '../slides-data.mjs';
import { esc, slidePage, fontLink } from './common.mjs';

const FONTS = fontLink('Cinzel+Decorative:wght@700;900')
  + fontLink('Cinzel:wght@600;800;900')
  + fontLink('Crimson+Pro:ital,wght@0,600;0,700;1,600');

// Each house: its two colours and the device on its shield (drawn in a
// 100x120 box, original shapes only).
const HOUSES = {
  Gryffindor: {
    field: '#9B1322', metal: '#F2C14E',
    // An upright sword.
    device: '<path d="M50 20l7 12v36h-14V32z"/><rect x="32" y="66" width="36" height="8" rx="3"/><rect x="45" y="74" width="10" height="16" rx="2"/><circle cx="50" cy="95" r="6"/>',
  },
  Slytherin: {
    field: '#14573C', metal: '#D9DEE4',
    // A cut gem.
    device: '<path d="M50 30l22 22-22 40-22-40z"/><path d="M28 52h44M50 30l-9 22 9 40 9-40z" fill="none" stroke="#14573C" stroke-width="2.5"/>',
  },
  Hufflepuff: {
    field: '#F2BC24', metal: '#1B1508',
    // Three cells of honeycomb.
    device: '<path d="M50 28l13 7.5v15L50 58l-13-7.500v-15z"/><path d="M35 56l13 7.500v15L35 86l-13-7.500v-15z"/><path d="M65 56l13 7.500v15L65 86l-13-7.500v-15z"/>',
  },
  Ravenclaw: {
    field: '#1A3A8F', metal: '#D8975A',
    // A crescent moon and a star.
    device: '<path d="M58 28a30 30 0 1 0 14 54a24 24 0 1 1-14-54z"/><path d="M68 40l3.500 8.500 9 .7-7 6 2.300 9-7.800-5-7.800 5 2.300-9-7-6 9-.7z"/>',
  },
};

const house = (name) => {
  const h = HOUSES[name];
  if (!h) throw new Error(`No house called "${name}" (Gryffindor, Slytherin, Hufflepuff or Ravenclaw)`);
  return h;
};

const SHIELD = 'M6 6h88v52c0 32-22 50-44 58C28 108 6 90 6 58z';

// An original shield in the house's colours.
const shield = (name, cls = 'shield') => {
  const h = house(name);
  return `<svg class="${cls}" viewBox="0 0 100 122" aria-hidden="true">
      <path d="${SHIELD}" fill="${h.field}" stroke="${h.metal}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M12 12h30v46c0 22-12 36-26 44C13 92 12 76 12 58z" fill="#fff" opacity=".12"/>
      <g fill="${h.metal}">${h.device}</g>
    </svg>`;
};

// A floating candle with a halo.
const candle = (x, y, h = 70, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      <circle r="70" cy="-16" fill="url(#halo)"/>
      <rect x="-9" width="18" height="${h}" rx="3" fill="#EFE0BA"/>
      <rect x="-9" width="6" height="${h}" rx="3" fill="#fff" opacity=".45"/>
      <path d="M-9 6c4 6 6 2 9 8 3-5 6-3 9-8v-4h-18z" fill="#FFF7DE"/>
      <path d="M0-36c11 17 9 31 0 34-9-3-11-17 0-34z" fill="#FFB52E"/>
      <path d="M0-21c5 9 4 16 0 17-4-1-5-8 0-17z" fill="#FFF6C2"/>
    </g>`;

const HALO = (color = '#FFC65A') => `<radialGradient id="halo"><stop offset="0" stop-color="${color}" stop-opacity=".75"/><stop offset=".45" stop-color="${color}" stop-opacity=".22"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`;

// Numbers that look scattered but are the same on every build.
const scatter = (n, seed = 7) => {
  let s = seed;
  const next = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  return Array.from({ length: n }, () => [next(), next(), next()]);
};

// What hangs around each room, outside the wall of portraits. All of it is
// decoration (.bleed): the top band, the right-hand strip and the floor
// under the safe box.
const ROOMS = {
  // Floating candles and the glow of a hearth.
  Gryffindor: () => `<svg class="room bleed" viewBox="0 0 1080 1920" aria-hidden="true">
    <defs>${HALO()}
      <radialGradient id="fire" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#FFD76A"/><stop offset=".35" stop-color="#FF7A1A"/><stop offset="1" stop-color="#7A0C16" stop-opacity="0"/></radialGradient>
    </defs>
    ${candle(120, 86, 58)}${candle(318, 52, 44, 0.9)}${candle(560, 96, 50)}${candle(800, 58, 60, 0.95)}
    ${candle(990, 790, 70, 1.1)}${candle(950, 1010, 54, 0.9)}${candle(1010, 1230, 64)}
    <ellipse cx="486" cy="1930" rx="620" ry="330" fill="url(#fire)" opacity=".8"/>
    <path d="M96 1920v-190c0-110 170-178 390-178s390 68 390 178v190h-90v-170c0-66-130-108-300-108s-300 42-300 108v170z" fill="#2A0508"/>
    <path d="M96 1920v-190c0-110 170-178 390-178s390 68 390 178v190h-28v-184c0-92-154-150-362-150s-362 58-362 150v184z" fill="#F2C14E" opacity=".55"/>
    <g fill="#FF9A2E">
      <path d="M330 1920c-30-70 10-110 30-170 30 50 70 70 60 170z"/>
      <path d="M430 1920c-50-110 20-170 50-260 50 90 110 130 80 260z"/>
      <path d="M570 1920c-30-80 20-120 40-190 40 60 80 90 60 190z"/>
    </g>
    <g fill="#FFE08A">
      <path d="M452 1920c-24-70 14-104 30-160 30 56 62 84 44 160z"/>
      <path d="M350 1920c-12-40 6-60 16-92 16 30 34 44 26 92z"/>
      <path d="M588 1920c-14-44 8-66 20-100 18 32 38 50 28 100z"/>
    </g>
  </svg>`,

  // Lanterns on chains and three windows into the green of the lake.
  Slytherin: () => {
    const lantern = (x, y, drop) => `<g transform="translate(${x} 0)">
      <path d="M0 0v${drop}" stroke="#9AA3AD" stroke-width="5" stroke-dasharray="12 7"/>
      <circle cy="${drop + 44}" r="120" fill="url(#halo)"/>
      <path d="M-26 ${drop + 8}h52l-8-18h-36z" fill="#C9D0D8"/>
      <rect x="-24" y="${drop + 8}" width="48" height="70" rx="6" fill="#0B2A1D" stroke="#C9D0D8" stroke-width="5"/>
      <rect x="-13" y="${drop + 18}" width="26" height="50" rx="4" fill="#7CFFB0"/>
      <rect x="-13" y="${drop + 18}" width="26" height="50" rx="4" fill="#E9FFF1" opacity=".5"/>
      <path d="M-30 ${drop + 78}h60l-10 12h-40z" fill="#C9D0D8"/>
    </g>`;
    const arch = (x) => `<g transform="translate(${x} 1570)">
      <path d="M0 350V110C0 40 50 0 100 0s100 40 100 110v240z" fill="url(#lake)" stroke="#0A1F16" stroke-width="16"/>
      <path d="M100 4v346M4 150h192" stroke="#0A1F16" stroke-width="9"/>
      <path d="M0 350V110C0 40 50 0 100 0s100 40 100 110v240" fill="none" stroke="#C9D0D8" stroke-width="3" opacity=".5"/>
    </g>`;
    return `<svg class="room bleed" viewBox="0 0 1080 1920" aria-hidden="true">
    <defs>${HALO('#5CFF9D')}
      <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7DFFB8"/><stop offset=".5" stop-color="#1FA36A"/><stop offset="1" stop-color="#06402A"/></linearGradient>
    </defs>
    ${lantern(150, 0, 26)}${lantern(486, 0, 8)}${lantern(800, 0, 34)}
    ${lantern(990, 0, 800)}
    ${arch(126)}${arch(386)}${arch(646)}
    <g fill="#D8FFE9" opacity=".7">${scatter(16, 11).map(([a, b, c]) => `<circle cx="${Math.round(140 + a * 690)}" cy="${Math.round(1600 + b * 300)}" r="${(3 + c * 6).toFixed(1)}"/>`).join('')}</g>
  </svg>`;
  },

  // Vines from the ceiling, barrels and plants along the floor.
  Hufflepuff: () => {
    const vine = (x, len, flip = 1) => {
      const leaves = Array.from({ length: Math.floor(len / 34) }, (_, i) => {
        const y = 24 + i * 34;
        const side = (i % 2 ? 1 : -1) * flip;
        const sway = Math.sin(i * 0.9) * 10;
        return `<path transform="translate(${sway.toFixed(1)} ${y}) rotate(${side * 38})" d="M0 0c14-12 34-10 40 0-6 10-26 12-40 0z" fill="${i % 3 ? '#2F6B2A' : '#4C8C34'}"/>`;
      }).join('');
      return `<g transform="translate(${x} -6)"><path d="M0 0c12 ${len / 3} -12 ${(len * 2) / 3} 0 ${len}" fill="none" stroke="#3B2A0C" stroke-width="5"/>${leaves}</g>`;
    };
    const barrel = (x, r) => `<g transform="translate(${x} ${1920 - r + 40})">
      <circle r="${r}" fill="#5B3A12"/><circle r="${r - 12}" fill="#B57A2A"/><circle r="${r - 30}" fill="#C98C36"/>
      <path d="M${-r + 30} 0h${2 * r - 60}M0 ${-r + 30}v${2 * r - 60}" stroke="#7A4E18" stroke-width="6"/>
      <circle r="${r - 12}" fill="none" stroke="#1B1508" stroke-width="8"/><circle r="16" fill="#1B1508"/>
    </g>`;
    const pot = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
      <g fill="#2F6B2A"><path d="M0-10c-50-30-80-90-60-130 40 20 62 70 60 130z"/><path d="M0-10c50-30 80-90 60-130-40 20-62 70-60 130z"/><path d="M0-10c-20-60-10-130 0-160 10 30 20 100 0 160z" fill="#4C8C34"/></g>
      <path d="M-46-10h92l-12 80h-68z" fill="#8A4A1C"/><rect x="-52" y="-18" width="104" height="18" rx="5" fill="#A85C24"/>
    </g>`;
    return `<svg class="room bleed" viewBox="0 0 1080 1920" aria-hidden="true">
    <defs>${HALO('#FFF2B0')}</defs>
    ${vine(110, 150)}${vine(300, 96, -1)}${vine(520, 140)}${vine(740, 104, -1)}
    ${vine(950, 860)}${vine(1010, 1060, -1)}${vine(1050, 700)}
    <rect y="1640" width="1080" height="30" fill="#3B2A0C"/><rect y="1640" width="1080" height="8" fill="#6B4A14"/>
    ${pot(150, 1640, 0.9)}${pot(486, 1640, 1.05)}${pot(820, 1640, 0.9)}
    ${barrel(180, 150)}${barrel(500, 170)}${barrel(830, 150)}
  </svg>`;
  },

  // Stars, a crescent moon, and a tall window on the night sky.
  Ravenclaw: () => {
    const star = (x, y, r) => `<path transform="translate(${x} ${y}) scale(${r})" d="M0-10l2.400 7.600L10 0l-7.600 2.400L0 10l-2.400-7.600L-10 0l7.600-2.400z"/>`;
    const top = scatter(16, 23).map(([a, b, c]) => star(Math.round(40 + a * 860), Math.round(20 + b * 120), (0.7 + c * 1.3).toFixed(2))).join('');
    const side = scatter(16, 41).map(([a, b, c]) => star(Math.round(925 + a * 135), Math.round(690 + b * 820), (0.7 + c * 1.5).toFixed(2))).join('');
    const sky = scatter(34, 5).map(([a, b, c]) => star(Math.round(190 + a * 590), Math.round(1600 + b * 300), (0.5 + c * 1.2).toFixed(2))).join('');
    return `<svg class="room bleed" viewBox="0 0 1080 1920" aria-hidden="true">
    <defs>${HALO('#BFD4FF')}
      <linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1440"/><stop offset="1" stop-color="#3552B8"/></linearGradient>
    </defs>
    <g fill="#F4E3C3">${top}${side}</g>
    <circle cx="992" cy="800" r="120" fill="url(#halo)"/>
    <path d="M1012 742a62 62 0 1 0 30 112a50 50 0 1 1-30-112z" fill="#FBE7C2"/>
    <path d="M150 1920v-190c0-120 150-190 336-190s336 70 336 190v190z" fill="url(#night)" stroke="#D8975A" stroke-width="14"/>
    <path d="M486 1540v380M318 1574v346M654 1574v346M160 1720h652" stroke="#D8975A" stroke-width="8" opacity=".9"/>
    <g fill="#FFF6DD">${sky}</g>
    <path d="M250 1800l90-70 80 40 110-80 90 60 100-50" fill="none" stroke="#FFF6DD" stroke-width="3" opacity=".7"/>
    <g fill="#FFF6DD"><circle cx="250" cy="1800" r="7"/><circle cx="340" cy="1730" r="7"/><circle cx="420" cy="1770" r="7"/><circle cx="530" cy="1690" r="8"/><circle cx="620" cy="1750" r="7"/><circle cx="720" cy="1700" r="7"/></g>
  </svg>`;
  },
};

// The pennant hanging down the right-hand strip, with the house's shield.
const pennant = (name) => `<div class="pennant bleed"><i></i>${shield(name, 'crest')}</div>`;

// One framed portrait. The legend's frame is the grand one.
const portrait = ([name, , why, legend]) => {
  if (!why) throw new Error(`${name} needs a reason (the third item in its team entry)`);
  return `    <figure class="portrait${legend ? ' legend' : ''}">
      ${legend ? '<p class="ribbon"><span>House legend</span></p>' : ''}
      <div class="frame">${legend ? '<i class="c tl"></i><i class="c tr"></i><i class="c bl"></i><i class="c br"></i>' : ''}
        <div class="canvas"><img src="../../sprites/${spriteSlug(name)}.png" alt="${esc(name)}" onerror="this.parentElement.classList.add('missing');this.remove()"></div>
      </div>
      <figcaption class="plate"><b>${esc(name)}</b><span>${esc(why)}</span></figcaption>
    </figure>`;
};

// The legend first (it takes the big frame), then the rest in order.
const hang = (team) => {
  const legends = team.filter((m) => m[3]);
  if (legends.length !== 1) throw new Error(`A house team needs exactly one legend (a fourth item, true); found ${legends.length}`);
  if (team.length !== 6) throw new Error(`A house team is six Pokémon; found ${team.length}`);
  return [...legends, ...team.filter((m) => !m[3])];
};

// The name is sized so every house fills the width on one line.
const nameSize = (name) => Math.min(128, Math.floor(796 / (name.length * 0.735)));

// The display font joins T and H into one glyph, which makes Slytherin hard
// to read: setting the H as its own box keeps the letters apart.
const unjoined = (name) => esc(name).replace(/(?<=t)h/gi, '<span class="cut">$&</span>');

export const itemSlide = (part, it) => slidePage(`Your Pokémon team if you’re in ${it.house}`, `<main class="slide room-${it.house.toLowerCase()}" style="--bg:${it.bg}">
  <div class="wall bleed"></div>
  ${house(it.house) && ROOMS[it.house]()}
  ${pennant(it.house)}
  <header>
    <p class="label">Your Pokémon team if you’re in…</p>
    <h1 class="name" style="font-size:${nameSize(it.house)}px">${unjoined(it.house)}</h1>
    <ul class="traits">${it.traits.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
  </header>
  <section class="gallery">
${hang(it.team).map(portrait).join('\n')}
  </section>
</main>`, FONTS);

// Follow for the next part, or for the next series after the last one.
const follow = (part) => part.n < (part.series.total ?? Infinity)
  ? `<p class="follow">Follow so you don’t miss Part ${part.n + 1}</p>`
  : '<p class="follow">Follow for the next series</p>';

const ORDER = ['Gryffindor', 'Slytherin', 'Hufflepuff', 'Ravenclaw'];

// Candles floating in the hall, for the cover and the closing slide.
const hallCandles = (spots) => `<svg class="room bleed" viewBox="0 0 1080 1920" aria-hidden="true">
    <defs>${HALO()}</defs>
    ${spots.map(([x, y, h, s]) => candle(x, y, h, s)).join('')}
  </svg>`;

// A tall pointed hat with a bent tip, as a shadow on the stone.
const hat = () => `<svg class="hat bleed" viewBox="0 0 600 600" aria-hidden="true">
    <path d="M96 508C170 392 214 262 268 150c28-58 96-112 196-76-58 4-92 34-96 92 6 132 56 246 132 342z"/>
    <ellipse cx="300" cy="512" rx="292" ry="62"/>
    <path class="fold" d="M214 372c60 26 150 22 196-8M246 290c44 16 96 12 128-8M150 470c90 34 220 34 306 2"/>
  </svg>`;

export const coverSlide = (part) => slidePage(`${part.title} (cover)`, `<main class="slide hall cover" style="--bg:${part.cover.bg ?? '#1B1430'}">
  <div class="stone bleed"></div>
  <div class="banners bleed">${ORDER.map((h) => `<div class="banner b-${h.toLowerCase()}">${shield(h, 'crest')}</div>`).join('')}</div>
  <div class="rod bleed"></div>
  ${hallCandles([[36, 720, 60, 1], [1000, 640, 66, 1.1], [968, 900, 50, 0.9], [40, 1050, 56, 0.9], [1010, 1180, 60, 1], [120, 1640, 60, 1], [420, 1700, 70, 1.1], [760, 1650, 56, 1], [960, 1760, 60, 1]])}
  <h1 class="ctitle">${part.cover.lines.map((l, i, all) => `<span class="${i === all.length - 1 ? 'big' : 'top'}">${esc(l)}</span>`).join('')}</h1>
  <div class="stage">
    <div class="aura bleed"></div>
    ${hat()}
    <img class="hero" src="../../sprites/${spriteSlug(part.cover.pokemon)}.png" alt="${esc(part.cover.pokemon)}">
    <p class="seal">${part.cover.seal.map((l, i) => `<span class="s${i}">${esc(l)}</span>`).join('')}</p>
  </div>
  <p class="ask">${esc(part.cover.ask)}</p>
  <p class="hook">${esc(part.cover.hook)}</p>
</main>`, FONTS);

export const closingSlide = (part) => slidePage(part.closing.headline, `<main class="slide hall closing" style="--bg:${part.cover.bg ?? '#1B1430'}">
  <div class="stone bleed"></div>
  ${hallCandles([[150, 110, 60, 1], [420, 70, 50, 0.9], [700, 120, 64, 1], [990, 420, 60, 1], [1000, 900, 66, 1.1], [960, 1240, 54, 0.9], [130, 1660, 60, 1], [470, 1720, 70, 1.1], [800, 1650, 56, 1]])}
  <div class="shields">${ORDER.map((h) => shield(h)).join('')}</div>
  <h1 class="headline">${esc(part.closing.headline)}</h1>
  <p class="sub">${esc(part.closing.sub)}</p>
  ${follow(part)}
</main>`, FONTS);

export const siteCredits = () => '';
export const assets = () => [];
