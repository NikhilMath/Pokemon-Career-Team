// Slide designs for the college majors series. Same bones as the other
// series (big title, six Pokémon with a white outline, a row under the
// team, a cover and a closing slide), on notebook paper: ruled lines and a
// red margin, the major highlighted like a textbook, the team as stickers
// with an ink rim, and three sticky notes under it. The cover is written in
// marker with the cover Pokémon taped to the page.
//
// Like every series, the cover, closing slide and caption never say which
// majors are in a part, so people swipe to find theirs.

import { ICONS, spriteSlug } from '../slides-data.mjs';
import { esc, slidePage, member, fontLink } from './common.mjs';

const MARKER = fontLink('Permanent+Marker');

const icon = (name) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;

export const itemSlide = (part, it) => slidePage(`Your Pokémon team if you major in ${it.major}`, `<main class="slide major" style="--c:${it.bg}">
  <header>
    <div class="label-row">
      <p class="label">Your Pokémon team if you major in…</p>
      <div class="icon" aria-hidden="true">${icon(it.icon)}</div>
    </div>
    <h1 class="title${it.major.length > 11 ? ' long' : ''}"><mark>${esc(it.major)}</mark></h1>
    <p class="subtitle">${esc(it.subtitle)}</p>
  </header>
  <section class="team">
${it.team.map(member).join('\n')}
  </section>
  <ul class="notes">
${it.notes.map((n) => `    <li>${esc(n)}</li>`).join('\n')}
  </ul>
  <footer class="cta">Not your major? Comment it and yours could be next.</footer>
</main>`);

// Follow for the next part, or for the next series after the last one.
const follow = (part) => part.n < (part.series.total ?? Infinity)
  ? `<p class="follow">Follow so you don’t miss Part ${part.n + 1}</p>`
  : '<p class="follow">Follow for the next series</p>';

export const coverSlide = (part) => slidePage(`${part.title} (cover)`, `<main class="slide cover">
  <p class="stamp">Part ${part.n}${part.series.total ? ` of ${part.series.total}` : ''}</p>
  <h1>${part.cover.lines.map((l, i, all) => i === all.length - 1 ? `<mark>${esc(l)}</mark>` : esc(l)).join('<br>')}</h1>
  <div class="photo">
    <span class="tape left" aria-hidden="true"></span><span class="tape right" aria-hidden="true"></span>
    <img class="hero" src="../../sprites/cover-${spriteSlug(part.cover.pokemon)}.png" alt="${esc(part.cover.pokemon)}">
  </div>
  <p class="ask">${esc(part.cover.ask)}</p>
  ${follow(part)}
</main>`, MARKER);

export const closingSlide = (part) => slidePage(part.closing.headline, `<main class="slide closing">
  <h1>${esc(part.closing.headline)}</h1>
  <p>${esc(part.closing.sub)}</p>
  ${follow(part)}
</main>`, MARKER);

export const siteCredits = () => '';
export const assets = () => [];
