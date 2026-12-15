// Slide designs for the careers series: a cover, one slide per job and a
// closing slide. Parts 1 and 2 (frozen) showed three photos of the job under
// the team; from Part 3 on, each Pokémon has a tag under it saying why it's there.
// From Part 4 on (a part with `look: 'scenes'`) the slides are the designs in
// careers/look.mjs instead: a drawn scene of each workplace, a name tag and
// sticker tiles. Nothing below changes for the earlier parts.

import { ICONS, spriteSlug } from '../slides-data.mjs';
import { esc, slidePage, member as plainMember } from './common.mjs';
import * as scenesLook from './careers/look.mjs';

const icon = (name) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;

// A row of three real-life photos of the job under the team.
const photoRow = (part, j) => j.photos?.length ? `
  <section class="photos">
${j.photos.map(([file]) => `    <img src="../../photos/${part.slug}/${file}" alt="">`).join('\n')}
  </section>
  <p class="credit">Photos are NOT AI generated, they come from pexels.com</p>` : '';

// A team member with a name-badge tag under it saying why it was picked.
const reasonMember = ([name, , why]) => `    <figure class="mon has-why">
      <div class="art"><img src="../../sprites/${spriteSlug(name)}.png" alt="${esc(name)}" onerror="this.parentElement.classList.add('missing');this.remove()"></div>
      <figcaption>${esc(why)}</figcaption>
    </figure>`;

// Jobs with photos are the old look; every other job needs a reason per Pokémon.
const member = (j) => {
  if (j.photos?.length) return plainMember;
  return (m) => {
    if (!m[2]) throw new Error(`${j.job}: ${m[0]} needs a reason (the third item in its team entry)`);
    return reasonMember(m);
  };
};

// `lead` swaps the line above the title for slides that aren't a job title,
// like "Unemployed" ("Your Pokémon team if you’re…").
const LEAD = 'Your Pokémon team if you’re a…';
export const itemSlide = (part, j) => (part.look === 'scenes' ? scenesLook.itemSlide(part, j) : slidePage(`${(j.lead ?? LEAD).replace(/…$/, '')} ${j.job}`, `<main class="slide job" style="--bg:${j.bg};--fg:${j.fg}">
  <header>
    <div class="label-row">
      <p class="label">${esc(j.lead ?? LEAD)}</p>
      <div class="icon" aria-hidden="true">${icon(j.icon)}</div>
    </div>
    <h1 class="title">${esc(j.job)}</h1>
    <p class="subtitle">${esc(j.subtitle)}</p>
  </header>
  <section class="team">
${j.team.map(member(j)).join('\n')}
  </section>${photoRow(part, j)}
  <footer class="cta">Which team is yours? Drop your job in the comments.</footer>
</main>`));

// Faint Pokéball behind the cover headline.
const POKEBALL = `<svg class="pokeball bleed" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="7" aria-hidden="true">
    <circle cx="50" cy="50" r="45"/><path d="M5 50h31M64 50h31"/><circle cx="50" cy="50" r="13"/>
  </svg>`;

// On the cover and closing slide: follow so you see the next part.
const follow = (n) => `<p class="follow">Follow so you don’t miss Part ${n + 1}</p>`;

export const coverSlide = (part) => (part.look === 'scenes' ? scenesLook.coverSlide(part) : plainCover(part));
const plainCover = ({ n, title, cover }) => slidePage(`${title} (cover)`, `<main class="slide cover" style="--bg:${cover.bg};--fg:#FFFFFF">
  ${POKEBALL}
  <p class="part-badge">Part ${n}</p>
  <h1>${cover.lines.map(esc).join('<br>')}</h1>
  <img class="hero" src="../../sprites/cover-${spriteSlug(cover.pokemon)}.png" alt="${esc(cover.pokemon)}">
  ${follow(n)}
</main>`);

export const closingSlide = (part) => (part.look === 'scenes' ? scenesLook.closingSlide(part) : plainClosing(part));
const plainClosing = ({ n, jobs, closing }) => slidePage(closing.headline, `<main class="slide closing" style="--bg:${closing.bg};--fg:#FFFFFF">
  <div class="bars" aria-hidden="true">${jobs.map((j) => `<span style="--c:${j.bg}"></span>`).join('')}</div>
  <h1>${esc(closing.headline)}</h1>
  <p>${esc(closing.sub)}</p>
  ${follow(n)}
</main>`);

// Pexels doesn't require credit, but it's nice to give.
export const siteCredits = (part) => {
  const people = [...new Set(part.jobs.flatMap((j) => (j.photos ?? []).map(([, , who]) => who)))];
  return people.length ? ` Job photos are NOT AI generated, they come from <a href="https://www.pexels.com" rel="noopener">pexels.com</a>, by ${people.map(esc).join(', ')}.` : '';
};

export const assets = (part) => part.jobs.flatMap((j) => (j.photos ?? []).map(([f]) => `photos/${part.slug}/${f}`));
