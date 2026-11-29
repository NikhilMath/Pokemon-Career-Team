// Slide designs for the Chinese zodiac series. Same bones as the other
// series (a big title, six Pokémon with a white outline, a cover and a
// closing slide), dressed for the Lunar New Year: a gold double frame, a
// faint cloud pattern, and a red lantern hanging in the top-right corner.
// Like each zodiac sign had its own constellation, every animal has its own
// look: its own colors, its Chinese character brushed huge behind the team
// and painted on the lantern, and chips with its four latest birth years.
// A gold plaque under each Pokémon says why it's on the team.
//
// The cover is a red envelope with a gold seal holding the part number.
// Like every series, the cover, closing slide and caption never say which
// animals are in a part, so people swipe to find theirs.

import { spriteSlug } from '../slides-data.mjs';
import { esc, slidePage, fontLink } from './common.mjs';

const FONTS = fontLink('Alfa+Slab+One') + fontLink('Ma+Shan+Zheng');

// The twelve animals in zodiac order, with their characters. 2020 was a
// Rat year, so an animal's years are 2020 + its place + 12n.
const ANIMALS = [
  ['Rat', '鼠'], ['Ox', '牛'], ['Tiger', '虎'], ['Rabbit', '兔'], ['Dragon', '龙'], ['Snake', '蛇'],
  ['Horse', '马'], ['Goat', '羊'], ['Monkey', '猴'], ['Rooster', '鸡'], ['Dog', '狗'], ['Pig', '猪'],
];
const THIS_YEAR = 2026;

// "Dragon" → its character and its four latest years (oldest first).
export function animalInfo(animal) {
  const i = ANIMALS.findIndex(([a]) => a === animal);
  if (i < 0) throw new Error(`"${animal}" isn't one of the twelve animals`);
  let latest = 2020 + i;
  while (latest > THIS_YEAR) latest -= 12;
  while (latest + 12 <= THIS_YEAR) latest += 12;
  return { char: ANIMALS[i][1], years: [36, 24, 12, 0].map((d) => latest - d) };
}

// Faint gold clouds and a double gold frame around the slide.
const backdrop = `<svg class="clouds bleed" viewBox="0 0 1080 1920" aria-hidden="true">
    <defs><pattern id="cloud" width="180" height="120" patternUnits="userSpaceOnUse">
      <path d="M20 80a22 22 0 0 1 22-22 26 26 0 0 1 50-8 20 20 0 0 1 28 18 16 16 0 0 1-2 32H38a18 18 0 0 1-18-20z" fill="none" stroke="currentColor" stroke-width="4"/>
      <path d="M110 30a12 12 0 0 1 22-6 10 10 0 0 1 16 10" fill="none" stroke="currentColor" stroke-width="4"/>
    </pattern></defs>
    <rect width="1080" height="1920" fill="url(#cloud)"/>
  </svg>
  <div class="frame bleed" aria-hidden="true"></div>`;

// A red lantern hanging from the top of the slide, its character on it.
const lantern = (char, cls = '') => `<svg class="lantern bleed ${cls}" viewBox="0 0 200 420" aria-hidden="true">
    <path d="M100 0v70" stroke="#FCD34D" stroke-width="5"/>
    <rect x="62" y="66" width="76" height="22" rx="6" fill="#FCD34D"/>
    <ellipse cx="100" cy="190" rx="92" ry="110" fill="#DC2626" stroke="#7F1D1D" stroke-width="4"/>
    <path d="M100 80c-46 30-46 190 0 220M100 80c46 30 46 190 0 220M100 80c-80 30-80 190 0 220M100 80c80 30 80 190 0 220" fill="none" stroke="#B91C1C" stroke-width="4"/>
    <text x="100" y="228" text-anchor="middle" font-family="Ma Shan Zheng, serif" font-size="110" fill="#FCD34D">${char}</text>
    <rect x="62" y="292" width="76" height="22" rx="6" fill="#FCD34D"/>
    <path d="M100 314v24" stroke="#FCD34D" stroke-width="5"/>
    <path d="M86 338h28l-4 80h-20z" fill="#DC2626"/>
  </svg>`;

const member = ([name, , why]) => {
  if (!why) throw new Error(`${name} needs a reason (the third item in its team entry)`);
  return `    <figure class="mon">
      <div class="art"><img src="../../sprites/${spriteSlug(name)}.png" alt="${esc(name)}" onerror="this.parentElement.classList.add('missing');this.remove()"></div>
      <figcaption>${esc(why)}</figcaption>
    </figure>`;
};

const follow = (part) => part.n < (part.series.total ?? Infinity)
  ? `<p class="follow">Follow so you don’t miss Part ${part.n + 1}</p>`
  : '<p class="follow">Follow for the next series</p>';

export const itemSlide = (part, it) => {
  const info = animalInfo(it.animal);
  return slidePage(`Your Pokémon team if you were born in the Year of the ${it.animal}`, `<main class="slide animal" style="--bg:${it.bg};--bg2:${it.bg2}">
  ${backdrop}
  <div class="glyph bleed" aria-hidden="true">${info.char}</div>
  ${lantern(info.char)}
  <header>
    <p class="label">Your Pokémon team if you were born in the Year of the…</p>
    <h1 class="title">${esc(it.animal)}</h1>
    <ul class="chips">
${info.years.map((y) => `      <li>${y}</li>`).join('\n')}
    </ul>
  </header>
  <section class="team">
${it.team.map(member).join('\n')}
  </section>
  <footer class="cta">${part.n < (part.series.total ?? Infinity) ? `Comment your animal and follow for Part ${part.n + 1}` : 'Comment your animal and follow for more'}</footer>
</main>`, FONTS);
};

// A red envelope: a gold seal with the part number on its flap.
export const coverSlide = (part) => slidePage(`${part.title} (cover)`, `<main class="slide envelope cover">
  ${backdrop}
  <svg class="flap bleed" viewBox="0 0 1080 1920" aria-hidden="true"><path d="M0 0H1080V430Q540 760 0 430Z"/></svg>
  <div class="seal" aria-label="Part ${part.n}"><span class="part">Part</span><span class="num">${part.n}</span></div>
  <h1>${part.cover.lines.map((l, i, all) => i === all.length - 1 ? `<span>${esc(l)}</span>` : esc(l)).join('<br>')}</h1>
  <img class="hero" src="../../sprites/cover-${spriteSlug(part.cover.pokemon)}.png" alt="${esc(part.cover.pokemon)}">
  <p class="ask">${esc(part.cover.ask)}</p>
  ${follow(part)}
</main>`, FONTS);

export const closingSlide = (part) => slidePage(part.closing.headline, `<main class="slide envelope closing">
  ${backdrop}
  ${lantern('福', 'left')}
  ${lantern('福')}
  <h1>${esc(part.closing.headline)}</h1>
  <p class="sub">${esc(part.closing.sub)}</p>
  ${follow(part)}
</main>`, FONTS);

export const siteCredits = () => '';
export const assets = () => [];
