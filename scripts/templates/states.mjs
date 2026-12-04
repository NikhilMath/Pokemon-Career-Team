// Slide designs for the US states series. Same bones as the other series
// (a big title, six Pokémon with a white outline, a row under the team, a
// cover and a closing slide), styled like a road trip. Like each zodiac
// sign had its own color and constellation, every state has its own look:
// the slide is in the state's colors with the state's outline large behind
// its team, and the name is on a license plate in the state's plate
// colors, with its nickname on top and a joke along the bottom. Under each
// Pokémon, a green highway sign says why it's on the team.
//
// The cover is a highway guide sign with an interstate shield for the part
// number, over the whole US map with no state singled out. Like every
// series, the cover, closing slide and caption never say which states are
// in a part, so people swipe to find theirs.

import { spriteSlug } from '../slides-data.mjs';
import { esc, slidePage, fontLink } from './common.mjs';
import { STATE_SHAPES, US_BORDERS, US_NATION } from './state-shapes.mjs';

const BEBAS = fontLink('Bebas+Neue');

// The state's outline, large and faint behind its team.
const outline = (state) => {
  const shape = STATE_SHAPES[state];
  if (!shape) throw new Error(`No outline for "${state}" (use the full state name)`);
  return `<svg class="outline bleed" viewBox="-3 -3 106 106" aria-hidden="true"><path d="${shape.d}"/></svg>`;
};

// The whole US map, every state alike.
const usMap = () => `<svg class="usmap bleed" viewBox="-10 -10 1020 640" aria-hidden="true">
    <path class="land" d="${US_NATION}"/>
    <path class="lines" d="${US_BORDERS}"/>
  </svg>`;

// Long names step down so the state fits on one line of the plate.
const plateSize = (name) => Math.min(190, Math.floor(700 / (name.length * 0.42)));

// A team member with a highway sign under it saying why it was picked.
const member = ([name, , why]) => {
  if (!why) throw new Error(`${name} needs a reason (the third item in its team entry)`);
  return `    <figure class="mon">
      <div class="art"><img src="../../sprites/${spriteSlug(name)}.png" alt="${esc(name)}" onerror="this.parentElement.classList.add('missing');this.remove()"></div>
      <figcaption>${esc(why)}</figcaption>
    </figure>`;
};

const bolts = '<span class="bolt tl"></span><span class="bolt tr"></span><span class="bolt bl"></span><span class="bolt br"></span>';

export const itemSlide = (part, it) => slidePage(`Your Pokémon team if you’re from ${it.state}`, `<main class="slide state" style="--bg:${it.bg};--bg2:${it.bg2};--plate:${it.plate.bg};--plate-ink:${it.plate.ink};--plate-accent:${it.plate.accent}">
  ${outline(it.state)}
  <header>
    <p class="label">Your Pokémon team if you’re from…</p>
    <div class="plate">
      ${bolts}
      <p class="nick">${esc(it.nickname)}</p>
      <h1 class="title" style="font-size:${plateSize(it.state)}px">${esc(it.state)}</h1>
      <p class="slogan">${esc(it.subtitle)}</p>
    </div>
  </header>
  <section class="team">
${it.team.map(member).join('\n')}
  </section>
  <footer class="cta">${esc(part.cta ?? 'Comment your state and follow me. I’ll do yours next.')}</footer>
</main>`, BEBAS);

// Follow for the next part, or for the next series after the last one.
const follow = (part) => part.n < (part.series.total ?? Infinity)
  ? `<p class="follow">Follow so you don’t miss Part ${part.n + 1}</p>`
  : '<p class="follow">Follow for the next series</p>';

// An interstate shield with the part number.
const shield = (n) => `<svg class="shield" viewBox="0 0 200 210" aria-label="Part ${n}">
    <defs><clipPath id="inner"><path d="M100 22c22 8 50 7 74 1 5 26 5 52 0 76-9 46-40 72-74 86-34-14-65-40-74-86-5-24-5-50 0-76 24 6 52 7 74-1z"/></clipPath></defs>
    <path d="M100 6c28 10 62 9 92 1 7 32 7 64 0 94-11 56-49 88-92 103C57 189 19 157 8 101 1 71 1 39 8 7c30 8 64 9 92-1z" fill="#fff"/>
    <g clip-path="url(#inner)"><rect width="200" height="210" fill="#1E40AF"/><rect width="200" height="66" fill="#C8102E"/></g>
    <text x="100" y="56" class="shield-top">PART</text>
    <text x="100" y="160" class="shield-n">${n}</text>
  </svg>`;

export const coverSlide = (part) => slidePage(`${part.title} (cover)`, `<main class="slide road cover">
  ${usMap()}
  ${shield(part.n)}
  <h1 class="guide">${part.cover.lines.map((l, i, all) => i === all.length - 1 ? `<span>${esc(l)}</span>` : esc(l)).join('<br>')}</h1>
  <img class="hero" src="../../sprites/cover-${spriteSlug(part.cover.pokemon)}.png" alt="${esc(part.cover.pokemon)}">
  <p class="ask">${esc(part.cover.ask)}</p>
  ${follow(part)}
</main>`, BEBAS);

export const closingSlide = (part) => slidePage(part.closing.headline, `<main class="slide road closing">
  ${usMap()}
  <h1 class="guide">${esc(part.closing.headline)}</h1>
  <p class="sub">${esc(part.closing.sub)}</p>
  ${follow(part)}
</main>`, BEBAS);

export const siteCredits = () => '';
export const assets = () => [];
