// Slide designs for the Pokémon GO events series: "What your favorite GO
// event says about you". Same bones as the other series (a big title, six
// Pokémon with a white outline, a cover and a closing slide), but each
// event's ticket carries a one-line roast of the people who love it, and
// the team is theirs. Styled as event passes: every event's name is printed on
// a ticket with punched notches, a tear-off "Admit one" stub and a barcode.
// The background is a street map (it's a walking game). Like each zodiac
// sign had its own constellation, every event has its own look: its own
// colors, its own map and its own barcode. A tag under each Pokémon says
// why it's on the team.
//
// The cover is the title over a ticket for the part number. Like every series,
// the cover, closing slide and caption never say which events are in a
// part, so people swipe to find theirs.

import { spriteSlug } from '../slides-data.mjs';
import { esc, slidePage, fontLink } from './common.mjs';

const BUNGEE = fontLink('Bungee');

// A fixed scatter (seeded, so every build is the same).
function rng(seed) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

// A street map: parks, a grid of side streets at a slight angle, and two
// winding main roads, all in white at low opacity.
const map = (seed) => {
  const r = rng(`map-${seed}`);
  const tilt = -20 + r() * 40;
  const parks = Array.from({ length: 3 }, () =>
    `<ellipse cx="${Math.round(r() * 1080)}" cy="${Math.round(r() * 1920)}" rx="${Math.round(110 + r() * 160)}" ry="${Math.round(80 + r() * 130)}" class="park"/>`);
  const streets = [];
  for (let i = 0; i < 16; i++) {
    const across = i % 2 === 0;
    const at = -400 + r() * 2700;
    streets.push(across
      ? `<line x1="-800" y1="${Math.round(at)}" x2="1900" y2="${Math.round(at)}" class="street"/>`
      : `<line x1="${Math.round(at - 800)}" y1="-800" x2="${Math.round(at - 800)}" y2="2700" class="street"/>`);
  }
  const road = () => {
    const y0 = Math.round(r() * 1920), y1 = Math.round(r() * 1920);
    return `<path d="M-60 ${y0}C${Math.round(300 + r() * 200)} ${Math.round(r() * 1920)} ${Math.round(600 + r() * 200)} ${Math.round(r() * 1920)} 1140 ${y1}" class="road"/>`;
  };
  return `<svg class="map bleed" viewBox="0 0 1080 1920" aria-hidden="true">
    ${parks.join('')}
    <g transform="rotate(${tilt.toFixed(1)} 540 960)">${streets.join('')}</g>
    ${road()}${road()}
  </svg>`;
};

// A barcode for the stub (different for every ticket).
const barcode = (seed) => {
  const r = rng(`bars-${seed}`);
  let y = 0;
  const bars = [];
  while (y < 200) {
    const h = 2 + Math.floor(r() * 7);
    bars.push(`<rect x="0" y="${y}" width="80" height="${h}"/>`);
    y += h + 2 + Math.floor(r() * 6);
  }
  return `<svg class="barcode" viewBox="0 0 80 200" preserveAspectRatio="none" aria-hidden="true">${bars.join('')}</svg>`;
};

// Sized so the name fits the ticket in two lines at most: by its longest
// word, or half the name if that's longer (Bungee is about 0.8em a letter).
const titleSize = (name, room = 600, max = 112) => {
  const chars = Math.max(...name.split(' ').map((w) => w.length), Math.ceil(name.length / 2));
  return Math.min(max, Math.floor(room / (chars * 0.8)));
};

const ticket = ({ seed, kicker, title, size, sub, stub }) => `<div class="ticket-wrap">
    <div class="ticket">
      <div class="main">
        <p class="kicker">${esc(kicker)}</p>
        <p class="title" style="font-size:${size}px">${title}</p>
        ${sub ? `<p class="when">${esc(sub)}</p>` : ''}
      </div>
      <div class="stub">
        <span class="admit">${esc(stub)}</span>
        ${barcode(seed)}
      </div>
    </div>
  </div>`;

// A team member with a tag under it saying why it was picked.
const member = ([name, , why]) => {
  if (!why) throw new Error(`${name} needs a reason (the third item in its team entry)`);
  return `    <figure class="mon">
      <div class="art"><img src="../../sprites/${spriteSlug(name)}.png" alt="${esc(name)}" onerror="this.parentElement.classList.add('missing');this.remove()"></div>
      <figcaption>${esc(why)}</figcaption>
    </figure>`;
};

export const itemSlide = (part, it) => slidePage(`What it says about you if your favorite GO event is ${it.event}`, `<main class="slide event" style="--bg:${it.bg};--bg2:${it.bg2}">
  ${map(it.event)}
  <header>
    <p class="label">If your favorite GO event is…</p>
    ${ticket({ seed: it.event, kicker: 'What it says about you', title: esc(it.event), size: titleSize(it.event), sub: it.roast, stub: 'Admit one' })}
    <p class="your-team">…and your Pokémon team</p>
  </header>
  <section class="team">
${it.team.map(member).join('\n')}
  </section>
  <footer class="cta">Comment your favorite event and it’ll be in the next video. Follow to see it.</footer>
</main>`, BUNGEE);

// Follow for the next part, or for the next series after the last one.
const follow = (part) => part.n < (part.series.total ?? Infinity)
  ? `<p class="follow">Follow so you don’t miss Part ${part.n + 1}</p>`
  : '<p class="follow">Follow for the next series</p>';

export const coverSlide = (part) => slidePage(`${part.title} (cover)`, `<main class="slide lobby cover">
  ${map(`cover-${part.n}`)}
  <h1 class="headline">${part.cover.lines.map(esc).join('<br>')}</h1>
  ${ticket({ seed: `cover-${part.n}`, kicker: 'Event pass', title: `Part ${part.n}`, size: 150, stub: 'Admit one' })}
  <img class="hero" src="../../sprites/cover-${spriteSlug(part.cover.pokemon)}.png" alt="${esc(part.cover.pokemon)}">
  <p class="ask">${esc(part.cover.ask)}</p>
  ${follow(part)}
</main>`, BUNGEE);

export const closingSlide = (part) => slidePage(part.closing.headline, `<main class="slide lobby closing">
  ${map(`closing-${part.n}`)}
  ${ticket({ seed: `closing-${part.n}`, kicker: 'Next event', title: esc(part.closing.headline), size: titleSize(part.closing.headline), stub: 'Admit one' })}
  <p class="sub">${esc(part.closing.sub)}</p>
  ${follow(part)}
</main>`, BUNGEE);

export const siteCredits = () => '';
export const assets = () => [];
