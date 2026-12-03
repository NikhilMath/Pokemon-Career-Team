// Slide designs for the Cities series: a subway map. Every other series is
// a dark slide with its team in a 2x3 grid; this one is on light map paper
// and the team rides a transit line instead. Each city is its own line,
// in its own color, snaking across the slide with six stops, one per
// Pokémon: the Pokémon sits above its stop, with its name and a sentence
// on why it was picked below. A white inset in the corner shows where the
// city is (the US, its state lit in the line's color, a pin on the city).
// Names are set in Big Shoulders Display, like station signage.
//
// The cover and closing slide are a whole transit map of colored lines
// with no names on it, under a black station sign. Like every series, the
// cover, closing slide and caption never say which cities are in a part,
// so people swipe to find theirs.

import { spriteSlug } from '../slides-data.mjs';
import { esc, slidePage, fontLink } from './common.mjs';
import { STATE_SHAPES, US_BORDERS, US_NATION } from './state-shapes.mjs';
import { STATE_BOXES } from './state-boxes.mjs';

const SHOULDERS = fontLink('Big+Shoulders+Display:wght@800;900');

// A state's outline (STATE_SHAPES draws it centered in a 100x100 box),
// moved onto the 1000x620 US map.
const stateOnMap = (state) => {
  const shape = STATE_SHAPES[state];
  const box = STATE_BOXES[state];
  if (!shape || !box) throw new Error(`No outline for "${state}" (use the full state name)`);
  const [x, y, w] = box;
  const k = w / shape.w;
  return `<path class="home" transform="translate(${x} ${y}) scale(${+k.toFixed(4)}) translate(${+(-(100 - shape.w) / 2).toFixed(2)} ${+(-(100 - shape.h) / 2).toFixed(2)})" d="${shape.d}"/>`;
};

// The US with the city's state lit up and a pin on the city.
const cityMap = (it) => {
  if (!it.map) throw new Error(`${it.city} needs a map point (scripts/tools/gen-city-map.mjs)`);
  const [x, y] = it.map;
  return `<svg class="map" viewBox="-10 -10 1020 640" role="img" aria-label="Map of the US with ${esc(it.city)} marked">
        <path class="land" d="${US_NATION}"/>
        ${stateOnMap(it.state)}
        <path class="lines" d="${US_BORDERS}"/>
        <circle class="ring" cx="${x}" cy="${y}" r="44"/>
        <circle class="pin" cx="${x}" cy="${y}" r="17"/>
      </svg>`;
};

// The team's line: six stops in three rows, snaking left to right, right
// to left, then left to right again and off the slide toward the next
// city. Coordinates are px inside the 828x1030 .route box.
const ROW = 343;          // height of a row
const LINE_Y = 200;       // where the line runs in each row
const COLS = [207, 621];  // the two stops' centers in a row
const R = ROW / 2;        // the bends between rows
const STOPS = [
  [COLS[0], 0], [COLS[1], 0],
  [COLS[1], 1], [COLS[0], 1],
  [COLS[0], 2], [COLS[1], 2],
];
const routePath = () => {
  const y = (row) => row * ROW + LINE_Y;
  return `M -80 ${y(0)} H 700 A ${R} ${R} 0 0 1 700 ${y(1)} H 128 A ${R} ${R} 0 0 0 128 ${y(2)} H 1000`;
};

const stop = ([name, , why], i) => {
  if (!why) throw new Error(`${name} needs a reason (the third item in its team entry)`);
  const [cx, row] = STOPS[i];
  return `    <figure class="stop" style="left:${cx - 207}px;top:${row * ROW}px">
      <div class="art"><img src="../../sprites/${spriteSlug(name)}.png" alt="${esc(name)}" onerror="this.parentElement.classList.add('missing');this.remove()"></div>
      <figcaption><b>${esc(name)}</b>${esc(why)}</figcaption>
    </figure>`;
};

const route = (it) => {
  if (it.team.length !== 6) throw new Error(`${it.city} needs six Pokémon`);
  return `<section class="route">
    <svg class="track bleed" viewBox="0 0 828 1030" aria-hidden="true">
      <path class="casing" d="${routePath()}"/>
      <path class="rail" d="${routePath()}"/>
${STOPS.map(([cx, row]) => `      <circle class="station" cx="${cx}" cy="${row * ROW + LINE_Y}" r="19"/>`).join('\n')}
    </svg>
${it.team.map(stop).join('\n')}
  </section>`;
};

// Long names step down so the city fits next to the map inset.
const titleSize = (name) => Math.min(180, Math.floor(500 / (name.length * 0.5)));

export const itemSlide = (part, it) => slidePage(`Your Pokémon team if you live in ${it.city}`, `<main class="slide city" style="--line:${it.bg}">
  <header>
    <div class="name">
      <p class="label"><span class="bullet">${esc(it.city[0])}</span>Your Pokémon team if you live in…</p>
      <h1 class="title" style="font-size:${titleSize(it.city)}px">${esc(it.city)}</h1>
    </div>
    <div class="inset">
      ${cityMap(it)}
      <p>${esc(it.state)}</p>
    </div>
    <p class="facts"><span>${esc(it.nickname)}</span><span>${esc(it.metro)} people</span></p>
    <p class="joke">${esc(it.subtitle)}</p>
  </header>
  ${route(it)}
</main>`, SHOULDERS);

// Follow for the next part, or for the next series after the last one.
const follow = (part) => part.n < (part.series.total ?? Infinity)
  ? `<p class="follow">Follow so you don’t miss Part ${part.n + 1}</p>`
  : '<p class="follow">Follow for the next series</p>';

// A whole transit map with no names: colored lines at 45° bends, white
// stations, filling the slide behind the cover and closing.
const SYSTEM = [
  ['#D62839', 'M -40 420 H 300 L 520 640 V 1100 L 760 1340 H 1120'],
  ['#0F3B7A', 'M 180 -40 V 520 L 420 760 H 1120'],
  ['#00933C', 'M -40 1500 H 220 L 480 1240 V 860 L 700 640 V -40'],
  ['#E0457B', 'M 860 -40 V 300 L 560 600 H -40'],
  ['#0EA5E9', 'M -40 980 H 360 L 600 1220 V 1960'],
  ['#BF5700', 'M 1120 1020 H 820 L 640 840 V 500 L 900 240 H 1120'],
  ['#5B2C83', 'M 120 1960 V 1660 L 380 1400 H 1120'],
];
const STATIONS = [[300, 420], [520, 640], [520, 1100], [760, 1340], [180, 300], [420, 760], [700, 640], [480, 1240], [220, 1500], [860, 300], [560, 600], [360, 980], [600, 1220], [820, 1020], [640, 840], [900, 240], [380, 1400], [120, 1660], [480, 980]];
const system = () => `<svg class="system bleed" viewBox="0 0 1080 1920" aria-hidden="true">
${SYSTEM.map(([c, d]) => `    <path d="${d}" stroke="${c}"/>`).join('\n')}
${STATIONS.map(([x, y]) => `    <circle cx="${x}" cy="${y}" r="16"/>`).join('\n')}
  </svg>`;

// A black station sign, with the part number in a round line bullet.
const stationSign = (lines, n) => `<div class="sign">
    ${n ? `<span class="part" aria-label="Part ${n}"><small>Part</small>${n}</span>` : ''}
    <h1>${lines.map((l) => esc(l)).join('<br>')}</h1>
  </div>`;

export const coverSlide = (part) => slidePage(`${part.title} (cover)`, `<main class="slide paper cover">
  ${system()}
  ${stationSign(part.cover.lines, part.n)}
  <img class="hero" src="../../sprites/cover-${spriteSlug(part.cover.pokemon)}.png" alt="${esc(part.cover.pokemon)}">
  <p class="ask">${esc(part.cover.ask)}</p>
  ${follow(part)}
</main>`, SHOULDERS);

export const closingSlide = (part) => slidePage(part.closing.headline, `<main class="slide paper closing">
  ${system()}
  ${stationSign([part.closing.headline])}
  <p class="sub">${esc(part.closing.sub)}</p>
  ${follow(part)}
</main>`, SHOULDERS);

export const siteCredits = () => '';
export const assets = () => [];
