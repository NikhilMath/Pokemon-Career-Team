// The careers look from Part 4 on (`look: 'scenes'` in a part file, styled
// by slides/careers-scenes.css). Parts 1 to 3 keep the plain look in
// ../careers.mjs.
//
//   job slide   a drawn scene of the workplace fills the slide (scenes.mjs).
//               The job sits on a name tag: the "Your Pokémon team if
//               you're a…" line on its colored band, the title, the
//               subtitle. Under it the six Pokémon are stickers on dark
//               tiles, three across, each with a label that is a small
//               name tag of its own: its name on a colored strip, its
//               reason under it. The first of the six is the team's
//               legendary or mythical: a gold edge and gold stars beside
//               its name, nothing more (all six are equals).
//   cover       a staff ID badge on a lanyard, with the cover Pokémon as
//               the photo.
//   closing     the same badge as a "now hiring" card: how to get a job
//               into the next part.
//
// Like every part, the cover and closing slide never name a job inside.

import { ICONS, spriteSlug } from '../../slides-data.mjs';
import { esc, slidePage, fontLink } from '../common.mjs';
import { scene } from './scenes.mjs';

// Rubik (always loaded) for titles, Barlow Condensed for the reason labels.
const FONTS = fontLink('Barlow+Condensed:wght@600;700;800');

const icon = (name) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;
const STAR = '<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 1.8 3.1 6.6 7.1.9-5.2 5 1.3 7.1L12 17.9l-6.3 3.5L7 14.3l-5.2-5 7.1-.9z"/></svg>';

const LEAD = 'Your Pokémon team if you’re a…';
const vars = (o) => `style="--bg:${esc(o.bg)};--accent:${esc(o.accent)};--ink:${esc(o.ink)}"`;

// The title is as big as fits the name tag (704px wide, Rubik 900 is about
// 0.6em a letter). A long one goes on two lines, sized by its longest word.
const titleSize = (job) => {
  const one = Math.floor(704 / (job.length * 0.6));
  if (one >= 84) return Math.min(one, 124);
  const longest = Math.max(...job.split(' ').map((w) => w.length));
  return Math.min(Math.floor(704 / (longest * 0.6)), 104);
};

const tile = (j) => ([name, , why], i) => {
  if (!why) throw new Error(`${j.job}: ${name} needs a reason (the third item in its team entry)`);
  return `    <figure class="mon${i === 0 ? ' legend' : ''}">
      <div class="art"><img src="../../sprites/${spriteSlug(name)}.png" alt="${esc(name)}" onerror="this.closest('.mon').classList.add('missing');this.remove()"></div>
      <figcaption><b class="name">${i === 0 ? STAR : ''}${esc(name)}${i === 0 ? STAR : ''}</b><span class="why">${esc(why)}</span></figcaption>
    </figure>`;
};

export const itemSlide = (part, j) => slidePage(`${(j.lead ?? LEAD).replace(/…$/, '')} ${j.job}`, `<main class="slide job" ${vars(j)}>
  <div class="bleed backdrop">${scene(j.scene)}</div>
  <header class="tag">
    <div class="band">
      <p class="label">${esc(j.lead ?? LEAD)}</p>
      <div class="seal" aria-hidden="true">${icon(j.icon)}</div>
    </div>
    <h1 class="title" style="font-size:${titleSize(j.job)}px">${esc(j.job)}</h1>
    <p class="subtitle">${esc(j.subtitle)}</p>
  </header>
  <section class="team">
${j.team.map(tile(j)).join('\n')}
  </section>
  <footer class="cta"><span>Which team is yours? Drop your job in the comments.</span></footer>
</main>`, FONTS);

// The lanyard a badge hangs from: two straps down from the top edge to a
// metal clip. Decoration, so it may run under TikTok's top bar.
const LANYARD = `<svg class="bleed lanyard" viewBox="0 0 1080 420" width="1080" height="420" aria-hidden="true">
    <path d="M250 -20 L452 300 L500 300 L330 -20Z" fill="var(--strap)"/>
    <path d="M722 -20 L520 300 L472 300 L642 -20Z" fill="var(--strap2)"/>
    <path d="M290 -20 L476 300M682 -20 L496 300" stroke="#fff" stroke-opacity=".35" stroke-width="5" stroke-dasharray="18 14" fill="none"/>
    <rect x="446" y="282" width="80" height="46" rx="10" fill="#CBD5E1"/>
    <rect x="446" y="282" width="80" height="16" rx="8" fill="#F1F5F9"/>
    <rect x="468" y="322" width="36" height="74" rx="14" fill="none" stroke="#94A3B8" stroke-width="12"/>
    <rect x="468" y="322" width="36" height="74" rx="14" fill="none" stroke="#E2E8F0" stroke-width="4"/>
  </svg>`;

const BARCODE = `<svg class="barcode" viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">${
  [4, 2, 6, 2, 3, 8, 2, 4, 2, 7, 3, 2, 5, 2, 8, 3, 2, 4, 6, 2, 3, 5, 2, 7, 2, 4].reduce((a, w, i) => {
    if (i % 2 === 0) a.out += `<rect x="${a.x}" y="0" width="${w}" height="60"/>`;
    a.x += w + 1.6;
    return a;
  }, { x: 0, out: '' }).out}</svg>`;

const follow = (n) => `<p class="follow">Follow so you don’t miss Part ${n + 1}</p>`;

export const coverSlide = ({ n, cover }) => slidePage(`Your Pokémon team based on your job, Part ${n} (cover)`, `<main class="slide cover" style="--bg:${esc(cover.bg)}">
  <div class="bleed backdrop">${scene('cover')}</div>
  ${LANYARD}
  <section class="badge">
    <div class="slot bleed"></div>
    <p class="edition">${esc(cover.edition)}</p>
    <h1>${cover.lines.map(esc).join('<br>')}</h1>
    <div class="id">
      <div class="photo"><div class="rays bleed"></div><img src="../../sprites/cover-${spriteSlug(cover.pokemon)}.png" alt="${esc(cover.pokemon)}"></div>
      <div class="part"><span>Part</span><b>${n}</b></div>
    </div>
    <p class="hook">${esc(cover.hook)}</p>
    ${BARCODE}
  </section>
  ${follow(n)}
</main>`, FONTS);

export const closingSlide = ({ n, cover, closing }) => slidePage(closing.headline, `<main class="slide closing" style="--bg:${esc(closing.bg)}">
  <div class="bleed backdrop">${scene('cover')}</div>
  ${LANYARD}
  <section class="badge">
    <div class="slot bleed"></div>
    <p class="edition">${esc(closing.band)}</p>
    <h1>${esc(closing.headline)}</h1>
    <ol class="steps">
${closing.steps.map((s, i) => `      <li><b>${i + 1}</b><span>${esc(s)}</span></li>`).join('\n')}
    </ol>
    <div class="foot">
      <p class="hook">${esc(closing.sub)}</p>
      <img class="peek" src="../../sprites/cover-${spriteSlug(cover.pokemon)}.png" alt="${esc(cover.pokemon)}">
    </div>
  </section>
  ${follow(n)}
</main>`, FONTS);
