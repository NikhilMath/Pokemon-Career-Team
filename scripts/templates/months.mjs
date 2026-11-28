// Slide designs for the birth-month series. Same bones as the other series
// (big title, six Pokémon with a white outline, a row under the team, a
// cover with a Part badge and a closing slide), styled as a calendar: each
// month is in its birthstone's color with a tear-off calendar page for an
// icon, a big faint month number behind the team, and the month's
// birthstone, flower and season on white cards under it. The months come
// in a random order across the parts, so the cover asks if yours is in it.

import { spriteSlug } from '../slides-data.mjs';
import { esc, slidePage, member } from './common.mjs';

// Seasons are the Northern Hemisphere's.
export const MONTHS = {
  January:   { n: 1,  stone: 'Garnet',     flower: 'Carnation',        season: 'Winter' },
  February:  { n: 2,  stone: 'Amethyst',   flower: 'Violet',           season: 'Winter' },
  March:     { n: 3,  stone: 'Aquamarine', flower: 'Daffodil',         season: 'Spring' },
  April:     { n: 4,  stone: 'Diamond',    flower: 'Daisy',            season: 'Spring' },
  May:       { n: 5,  stone: 'Emerald',    flower: 'Lily of the valley', season: 'Spring' },
  June:      { n: 6,  stone: 'Pearl',      flower: 'Rose',             season: 'Summer' },
  July:      { n: 7,  stone: 'Ruby',       flower: 'Larkspur',         season: 'Summer' },
  August:    { n: 8,  stone: 'Peridot',    flower: 'Gladiolus',        season: 'Summer' },
  September: { n: 9,  stone: 'Sapphire',   flower: 'Aster',            season: 'Fall' },
  October:   { n: 10, stone: 'Opal',       flower: 'Marigold',         season: 'Fall' },
  November:  { n: 11, stone: 'Topaz',      flower: 'Chrysanthemum',    season: 'Fall' },
  December:  { n: 12, stone: 'Turquoise',  flower: 'Holly',            season: 'Winter' },
};

const abbr = (m) => m.slice(0, 3);

// A little tear-off calendar page: the month on a colored strip, its
// number underneath.
const page = (m, bg) => `<div class="page" style="--c:${bg}" aria-hidden="true"><span>${abbr(m)}</span><b>${MONTHS[m].n}</b></div>`;

export const itemSlide = (part, it) => {
  const m = MONTHS[it.month];
  return slidePage(`Your Pokémon team if you were born in ${it.month}`, `<main class="slide month" style="--bg:${it.bg}">
  <p class="watermark bleed" aria-hidden="true">${String(m.n).padStart(2, '0')}</p>
  <header>
    <div class="label-row">
      <p class="label">Your Pokémon team if you were born in…</p>
      ${page(it.month, it.bg)}
    </div>
    <h1 class="title">${esc(it.month)}</h1>
    <p class="subtitle">${esc(it.subtitle)}</p>
  </header>
  <section class="team">
${it.team.map(member).join('\n')}
  </section>
  <dl class="facts">
    <div><dt>Birthstone</dt><dd>${esc(m.stone)}</dd></div>
    <div><dt>Flower</dt><dd>${esc(m.flower)}</dd></div>
    <div><dt>Season</dt><dd>${esc(m.season)}</dd></div>
  </dl>
  <footer class="cta">Comment your birthday if this is your team.</footer>
</main>`);
};

// A faint month grid behind the cover Pokémon.
const grid = () => `<svg class="grid bleed" viewBox="0 0 700 520" aria-hidden="true">
    ${Array.from({ length: 35 }, (_, i) => `<rect x="${(i % 7) * 100 + 6}" y="${Math.floor(i / 7) * 104 + 6}" width="88" height="92" rx="14"/>`).join('')}
  </svg>`;

const follow = (part) => part.n < part.series.total
  ? `<p class="follow">Follow so you don’t miss Part ${part.n + 1}</p>`
  : '<p class="follow">Follow for the next series</p>';

export const coverSlide = (part) => slidePage(`${part.title} (cover)`, `<main class="slide cover" style="--bg:${part.cover.bg}">
  ${grid()}
  <p class="part-badge">Part ${part.n} of ${part.series.total}</p>
  <h1>${part.cover.lines.map(esc).join('<br>')}</h1>
  <p class="random">Is your month in this part?</p>
  <img class="hero" src="../../sprites/cover-${spriteSlug(part.cover.pokemon)}.png" alt="${esc(part.cover.pokemon)}">
  <ul class="cover-months">
${part.months.map((it) => `    <li style="--c:${it.bg}">${esc(it.month)}</li>`).join('\n')}
  </ul>
  ${follow(part)}
</main>`);

const list = (names) => `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;

export const closingSlide = (part) => {
  const next = part.series.parts[part.n];
  const headline = next ? `${list(next.months.map((it) => it.month))} are next` : 'That’s all 12 months';
  return slidePage(headline, `<main class="slide closing" style="--bg:${part.closing.bg}">
  <div class="pages">${part.months.map((it) => page(it.month, it.bg)).join('')}</div>
  <h1>${esc(headline)}</h1>
  <p>${esc(part.closing.sub)}</p>
  ${follow(part)}
</main>`);
};

export const siteCredits = () => '';
export const assets = () => [];
