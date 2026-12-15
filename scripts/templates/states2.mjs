// Slide designs for US states, Round 2: an atlas. Round 1 was a road trip
// (a license plate, six Pokémon in a grid, a highway sign under each). This
// one is a page from an atlas: the state's own map in its color on a dark
// chart, with six numbered pins, one per Pokémon, each stuck in the real
// spot its pick is about (a town, a landmark, a stadium). Next to the map,
// an index card with the capital, the year it became a state and one thing
// only locals say. Below, the team as six cards, numbered like the pins:
// the Pokémon, what it stands for, where that is, and a sentence on why.
// State names are set in DM Serif Display, labels in Courier Prime.
//
// The cover and closing slide are the whole US chart with a pin in every
// state and a big ROUND 2 stamp. Like every series, the cover, closing
// slide and caption never say which states are in a part.

import { spriteSlug } from '../slides-data.mjs';
import { esc, slidePage } from './common.mjs';
import { STATE_SHAPES, US_BORDERS, US_NATION } from './state-shapes.mjs';
import { STATE_BOXES } from './state-boxes.mjs';
import { STATE_FRAMES } from './state-frames.mjs';
import { albersUsa } from './albers.mjs';

const FONTS = '\n<link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Courier+Prime:wght@700&display=swap" rel="stylesheet">';

// The map box on a state slide, in px, and the size of a pin.
const MAP_W = 392, MAP_H = 264, PAD = 24, PIN = 17;

const ordinal = (n) => `${n}${n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'}`;

// The state's outline with a numbered pin where each pick is. A pick's last
// item is [longitude, latitude]. Pins that would overlap are nudged apart
// just enough to read both numbers.
const stateMap = (it) => {
  const shape = STATE_SHAPES[it.state];
  const frame = STATE_FRAMES[it.state];
  if (!shape || !frame) throw new Error(`No outline for "${it.state}" (use the full state name)`);
  const [k, dx, dy] = frame;
  const x0 = (100 - shape.w) / 2, y0 = (100 - shape.h) / 2;
  const s = Math.min((MAP_W - 2 * PAD) / shape.w, (MAP_H - 2 * PAD) / shape.h);
  const ox = (MAP_W - shape.w * s) / 2, oy = (MAP_H - shape.h * s) / 2;
  const pins = it.team.map(([name, , , , , at]) => {
    if (!Array.isArray(at)) throw new Error(`${it.state}: ${name} needs a spot, [longitude, latitude], as its last item`);
    const [px, py] = albersUsa(at[0], at[1], it.state);
    const x = ox + (k * px + dx - x0) * s, y = oy + (k * py + dy - y0) * s;
    if (x < -8 || x > MAP_W + 8 || y < -8 || y > MAP_H + 8) throw new Error(`${it.state}: ${name}'s spot ${at} is off the state's map`);
    return { x, y };
  });
  const gap = PIN * 2 + 3;
  for (let pass = 0; pass < 60; pass++) {
    for (let i = 0; i < pins.length; i++) {
      for (let j = i + 1; j < pins.length; j++) {
        const a = pins[i], b = pins[j];
        let vx = b.x - a.x, vy = b.y - a.y;
        const d = Math.hypot(vx, vy);
        if (d >= gap) continue;
        if (d < 0.01) { vx = 1; vy = 0.3; }
        const push = (gap - d) / 2 / (Math.hypot(vx, vy) || 1);
        a.x -= vx * push; a.y -= vy * push; b.x += vx * push; b.y += vy * push;
      }
    }
    for (const p of pins) {
      p.x = Math.min(MAP_W - PIN - 2, Math.max(PIN + 2, p.x));
      p.y = Math.min(MAP_H - PIN - 2, Math.max(PIN + 2, p.y));
    }
  }
  return `<svg class="map" viewBox="0 0 ${MAP_W} ${MAP_H}" role="img" aria-label="Map of ${esc(it.state)} with the six picks pinned">
        <path class="land" transform="translate(${+ox.toFixed(1)} ${+oy.toFixed(1)}) scale(${+s.toFixed(3)}) translate(${+(-x0).toFixed(2)} ${+(-y0).toFixed(2)})" d="${shape.d}"/>
${pins.map((p, i) => `        <g class="pin" transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})"><circle r="${PIN}"/><text y="8">${i + 1}</text></g>`).join('\n')}
      </svg>`;
};

// One pick: the Pokémon, its pin number, what it stands for, where, and why.
const pick = (it) => ([name, , what, where, why], i) => {
  if (!what || !where || !why) throw new Error(`${it.state}: ${name} needs what it stands for, where that is, and a sentence on why`);
  return `    <figure class="pick${i % 2 ? ' flip' : ''}">
      <div class="art"><img src="../../sprites/${spriteSlug(name)}.png" alt="${esc(name)}" onerror="this.parentElement.classList.add('missing');this.remove()"><span class="num">${i + 1}</span></div>
      <figcaption>
        <p class="where">${esc(name)} · ${esc(where)}</p>
        <h2>${esc(what)}</h2>
        <p class="why">${unbroken(why)}</p>
      </figcaption>
    </figure>`;
};

// Long names step down so the state fits on one line.
const titleSize = (name) => Math.min(150, Math.floor(828 / (name.length * 0.5)));

// Words with a hyphen (Buc-ee’s, Ne-VAD-a) never break across lines.
const unbroken = (text) => esc(text).split(' ').map((w) => (w.includes('-') ? `<span class="nb">${w}</span>` : w)).join(' ');

const compass = '<svg class="compass bleed" viewBox="-100 -100 200 200" aria-hidden="true"><circle r="78"/><circle r="62"/><path d="M0-96 14-14 96 0 14 14 0 96-14 14-96 0-14-14Z"/><path class="minor" d="M48-48 10 0 48 48 0 10-48 48-10 0-48-48 0-10Z"/></svg>';

// The state's outline alone, no pins, to sit beside its name.
const stateMark = (it) => {
  const shape = STATE_SHAPES[it.state];
  if (!shape) throw new Error(`No outline for "${it.state}" (use the full state name)`);
  const x0 = (100 - shape.w) / 2, y0 = (100 - shape.h) / 2;
  return `<svg class="mark" viewBox="${+(x0 - 2).toFixed(2)} ${+(y0 - 2).toFixed(2)} ${+(shape.w + 4).toFixed(2)} ${+(shape.h + 4).toFixed(2)}" role="img" aria-label="Map of ${esc(it.state)}"><path class="land" d="${shape.d}"/></svg>`;
};

// A big pick: the Pokémon large on its own chart, the words small below.
const bigPick = (it) => ([name, , what, where, why]) => {
  if (!what || !where || !why) throw new Error(`${it.state}: ${name} needs what it stands for, where that is, and a sentence on why`);
  return `    <figure class="pick">
      <i class="tape" aria-hidden="true"></i>
      <div class="art"><img src="../../sprites/${spriteSlug(name)}.png" alt="${esc(name)}" onerror="this.parentElement.classList.add('missing');this.remove()"></div>
      <figcaption>
        <p class="where">${esc(name)} · ${esc(where)}</p>
        <h2>${esc(what)}</h2>
        <p class="why">${unbroken(why)}</p>
      </figcaption>
    </figure>`;
};

// `layout: 'big'` in a part file: no pin map and no index card. The state's
// outline sits beside its name and the six Pokémon fill the page, two across.
const bigSlide = (part, it) => slidePage(`Your Pokémon team if you’re from ${it.state}, Round 2`, `<main class="slide state big" style="--c:${it.bg};--deep:${it.deep}">
  ${compass}
  <header>
    <p class="label"><b>Round 2</b>Your Pokémon team if you’re from…</p>
    <div class="named">
      <h1 class="title" style="font-size:${Math.min(132, Math.floor(640 / (it.state.length * 0.5)))}px">${esc(it.state)}</h1>
      ${stateMark(it)}
    </div>
  </header>
  <section class="team">
${it.team.map(bigPick(it)).join('\n')}
  </section>
  <footer class="cta">${esc(part.cta ?? 'From here? Comment what I missed.')}</footer>
</main>`, FONTS.replace('&display', '&family=Patrick+Hand&display'));

export const itemSlide = (part, it) => {
  if (it.team.length !== 6) throw new Error(`${it.state} needs six Pokémon`);
  if (part.layout === 'big') return bigSlide(part, it);
  return slidePage(`Your Pokémon team if you’re from ${it.state}, Round 2`, `<main class="slide state" style="--c:${it.bg};--deep:${it.deep}">
  ${compass}
  <header>
    <p class="label"><b>Round 2</b>Your Pokémon team if you’re from…</p>
    <h1 class="title" style="font-size:${titleSize(it.state)}px">${esc(it.state)}</h1>
  </header>
  <section class="plate">
    <div class="chart">
      ${stateMap(it)}
    </div>
    <dl class="card">
      <div><dt>Capital</dt><dd>${esc(it.capital)}</dd></div>
      <div><dt>A state since</dt><dd>${it.joined}, the ${ordinal(it.order)}</dd></div>
      <div class="tell"><dt>Only locals say</dt><dd>${unbroken(it.tell)}</dd></div>
    </dl>
  </section>
  <section class="team">
${it.team.map(pick(it)).join('\n')}
  </section>
  <footer class="cta">${esc(part.cta ?? 'From here? Comment what I missed.')}</footer>
</main>`, FONTS);
};

// Follow for the next part, or for the next series after the last one.
const follow = (part) => part.n < (part.series.total ?? Infinity)
  ? `<p class="follow">Follow so you don’t miss Part ${part.n + 1}</p>`
  : '<p class="follow">Follow for the next series</p>';

// The whole US chart with a pin in every state, all alike, so it gives
// nothing away about which states a part has.
const usChart = () => `<svg class="us bleed" viewBox="-10 -10 1020 640" aria-hidden="true">
    <path class="land" d="${US_NATION}"/>
    <path class="lines" d="${US_BORDERS}"/>
${Object.values(STATE_BOXES).map(([x, y, w, h]) => `    <circle cx="${(x + w / 2).toFixed(1)}" cy="${(y + h / 2).toFixed(1)}" r="9"/>`).join('\n')}
  </svg>`;

const stamp = '<p class="stamp">Round <b>2</b></p>';

export const coverSlide = (part) => slidePage(`${part.title} (cover)`, `<main class="slide chartpage cover">
  ${usChart()}
  ${compass}
  <p class="partno">Part ${part.n}${part.series.total ? ` of ${part.series.total}` : ''}</p>
  <h1 class="head">${part.cover.lines.map((l) => esc(l)).join('<br>')}</h1>
  ${stamp}
  <p class="promise">${esc(part.cover.promise)}</p>
  <img class="hero" src="../../sprites/cover-${spriteSlug(part.cover.pokemon)}.png" alt="${esc(part.cover.pokemon)}">
  <p class="ask">${esc(part.cover.ask)}</p>
  ${follow(part)}
</main>`, FONTS);

export const closingSlide = (part) => slidePage(part.closing.headline, `<main class="slide chartpage closing">
  ${usChart()}
  ${compass}
  ${stamp}
  <h1 class="head">${esc(part.closing.headline)}</h1>
  <p class="sub">${esc(part.closing.sub)}</p>
  ${follow(part)}
</main>`, FONTS);

export const siteCredits = () => '';
export const assets = () => [];
