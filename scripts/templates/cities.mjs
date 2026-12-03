// Slide designs for the Cities series. Same bones as the other series (a
// big title, six Pokémon with a white outline, a row under the team, a
// cover and a closing slide), styled like a city at night with a transit
// map. Every city has its own colors and a skyline along the bottom; the
// name is set huge in Anton with a joke under it, and a map card shows
// where the city is: the US with its state lit up in the city's color and
// a pin on the city, next to its state, metro size and nickname. Under each
// Pokémon, a subway-style stop sign says why it's on the team.
//
// The cover is a black station sign with a round line bullet for the part
// number, over a night skyline. Like every series, the cover, closing
// slide and caption never say which cities are in a part, so people swipe
// to find theirs.

import { spriteSlug } from '../slides-data.mjs';
import { esc, slidePage, fontLink } from './common.mjs';
import { STATE_SHAPES, US_BORDERS, US_NATION } from './state-shapes.mjs';
import { STATE_BOXES } from './state-boxes.mjs';

const ANTON = fontLink('Anton');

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
      <circle class="ring" cx="${x}" cy="${y}" r="46"/>
      <circle class="ring" cx="${x}" cy="${y}" r="28"/>
      <circle class="pin" cx="${x}" cy="${y}" r="15"/>
    </svg>`;
};

// A night skyline: buildings with some windows lit. The same seed always
// draws the same skyline, so each city keeps its own.
const skyline = (seed, cls = 'skyline') => {
  let s = seed;
  const rand = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const H = 520;
  let out = '';
  for (let x = -10; x < 1090;) {
    const w = 60 + Math.floor(rand() * 90);
    const h = 120 + Math.floor(rand() * 360);
    const top = H - h;
    out += `<rect class="b" x="${x}" y="${top}" width="${w}" height="${h}"/>`;
    if (rand() < 0.25) out += `<rect class="b" x="${x + w / 2 - 3}" y="${top - 50}" width="6" height="50"/>`;
    for (let wy = top + 22; wy < H - 30; wy += 34) {
      for (let wx = x + 12; wx < x + w - 18; wx += 22) {
        if (rand() < 0.32) out += `<rect class="w" x="${wx}" y="${wy}" width="9" height="14"/>`;
      }
    }
    x += w + 4;
  }
  return `<svg class="${cls} bleed" viewBox="0 0 1080 ${H}" preserveAspectRatio="none" aria-hidden="true">${out}</svg>`;
};

const seedOf = (text) => [...text].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 2147483647, 7) || 1;

// Long names step down so the city fits on one line.
const titleSize = (name) => Math.min(200, Math.floor(1500 / name.length));

// A team member with a stop sign under it saying why it was picked.
const member = ([name, , why]) => {
  if (!why) throw new Error(`${name} needs a reason (the third item in its team entry)`);
  return `    <figure class="mon">
      <div class="art"><img src="../../sprites/${spriteSlug(name)}.png" alt="${esc(name)}" onerror="this.parentElement.classList.add('missing');this.remove()"></div>
      <figcaption>${esc(why)}</figcaption>
    </figure>`;
};

export const itemSlide = (part, it) => slidePage(`Your Pokémon team if you live in ${it.city}`, `<main class="slide city" style="--bg:${it.bg};--bg2:${it.bg2};--line:${it.line}">
  ${skyline(seedOf(it.city))}
  <header>
    <p class="label">Your Pokémon team if you live in…</p>
    <h1 class="title" style="font-size:${titleSize(it.city)}px">${esc(it.city)}</h1>
    <p class="joke">${esc(it.subtitle)}</p>
  </header>
  <section class="where">
    ${cityMap(it)}
    <dl class="facts">
      <div><dt>State</dt><dd>${esc(it.state)}</dd></div>
      <div><dt>Metro</dt><dd>${esc(it.metro)} people</dd></div>
      <div><dt>Known as</dt><dd>${esc(it.nickname)}</dd></div>
    </dl>
  </section>
  <section class="team">
${it.team.map(member).join('\n')}
  </section>
  <footer class="cta">Comment your city and follow me. I’ll do yours next.</footer>
</main>`, ANTON);

// Follow for the next part, or for the next series after the last one.
const follow = (part) => part.n < (part.series.total ?? Infinity)
  ? `<p class="follow">Follow so you don’t miss Part ${part.n + 1}</p>`
  : '<p class="follow">Follow for the next series</p>';

// A black station sign, with the part number in a round line bullet.
const stationSign = (part) => `<div class="station">
    <span class="bullet" aria-label="Part ${part.n}"><small>Part</small>${part.n}</span>
    <h1>${part.cover.lines.map((l) => esc(l)).join('<br>')}</h1>
  </div>`;

export const coverSlide = (part) => slidePage(`${part.title} (cover)`, `<main class="slide night cover">
  ${skyline(seedOf(`cover ${part.n}`))}
  ${stationSign(part)}
  <img class="hero" src="../../sprites/cover-${spriteSlug(part.cover.pokemon)}.png" alt="${esc(part.cover.pokemon)}">
  <p class="ask">${esc(part.cover.ask)}</p>
  ${follow(part)}
</main>`, ANTON);

export const closingSlide = (part) => slidePage(part.closing.headline, `<main class="slide night closing">
  ${skyline(seedOf(`closing ${part.n}`))}
  <svg class="usmap bleed" viewBox="-10 -10 1020 640" aria-hidden="true">
    <path class="land" d="${US_NATION}"/>
    <path class="lines" d="${US_BORDERS}"/>
  </svg>
  <div class="station"><h1>${esc(part.closing.headline)}</h1></div>
  <p class="sub">${esc(part.closing.sub)}</p>
  ${follow(part)}
</main>`, ANTON);

export const siteCredits = () => '';
export const assets = () => [];
