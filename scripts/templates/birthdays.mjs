// Slide designs for the birthdays series. Same bones as the other series
// (a big title, six Pokémon with a white outline, a cover and a closing
// slide), but every slide is a birthday cake: cream frosting drips down
// from the top over the title, and the cake below is in the date's colors,
// covered in sprinkles. Like each zodiac sign had its own constellation,
// every date has its own look: its colors, its own drips and sprinkles, the
// date written huge in the cake behind the team, and chips with its zodiac
// sign, birthstone and day of the year.
//
// Every date has a birthday Pokémon: the one whose National Pokédex number
// is the date's day of the year (counting Feb 29, so every date keeps the
// same number: July 14 is day 196, so #196 Espeon). It leads the team with
// a gold tag; the other five each have a tag saying why they're there.
//
// The cover's part number is a giant striped number candle. Like every
// series, the cover, closing slide and caption never say which dates are in
// a part, so people swipe to find theirs.

import { spriteSlug } from '../slides-data.mjs';
import { esc, slidePage, fontLink } from './common.mjs';
import { MONTHS } from './months.mjs';

const LILITA = fontLink('Lilita+One');

// Days in each month of a leap year, so Feb 29 has a number of its own.
const DAYS = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

// [last day of the sign in its starting month, sign] for each month: the
// usual tropical-zodiac ranges, as in the zodiac series.
const SIGN_CHANGES = [
  [19, 'Capricorn', 'Aquarius'], [18, 'Aquarius', 'Pisces'], [20, 'Pisces', 'Aries'],
  [19, 'Aries', 'Taurus'], [20, 'Taurus', 'Gemini'], [20, 'Gemini', 'Cancer'],
  [22, 'Cancer', 'Leo'], [22, 'Leo', 'Virgo'], [22, 'Virgo', 'Libra'],
  [22, 'Libra', 'Scorpio'], [21, 'Scorpio', 'Sagittarius'], [21, 'Sagittarius', 'Capricorn'],
];

// "July 14" → its month, day, sign, birthstone and day of the year.
export function dateInfo(date) {
  const [monthName, dayText] = date.split(' ');
  const month = MONTHS[monthName];
  const day = Number(dayText);
  if (!month || !(day >= 1 && day <= DAYS[month.n - 1])) throw new Error(`"${date}" isn't a date like "July 14"`);
  const [last, before, after] = SIGN_CHANGES[month.n - 1];
  return {
    month: month.n,
    day,
    sign: day <= last ? before : after,
    stone: month.stone,
    dayOfYear: DAYS.slice(0, month.n - 1).reduce((a, b) => a + b, 0) + day,
  };
}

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

const SPRINKLES = ['#FDE047', '#F9A8D4', '#93C5FD', '#FFFFFF', '#86EFAC', '#FDBA74', '#C4B5FD'];

// Rainbow sprinkles all over the cake.
const sprinkles = (seed, count = 150) => {
  const r = rng(seed);
  const bits = Array.from({ length: count }, () => {
    const x = Math.round(r() * 1080), y = Math.round(r() * 1920);
    return `<rect x="${x}" y="${y}" width="8" height="26" rx="4" fill="${SPRINKLES[Math.floor(r() * SPRINKLES.length)]}" opacity="${(0.55 + r() * 0.4).toFixed(2)}" transform="rotate(${Math.round(r() * 180)} ${x} ${y})"/>`;
  });
  return `<svg class="sprinkles bleed" viewBox="0 0 1080 1920" aria-hidden="true">${bits.join('')}</svg>`;
};

// Cream frosting from the top of the slide down to `base`, dripping
// unevenly below it, by up to `maxDrop` (seeded, so each slide keeps its
// own drips).
const frosting = (seed, base, maxDrop = 160) => {
  const r = rng(`drip-${seed}`);
  let d = `M0 0H1080V${base}`;
  let x = 1080;
  while (x > 0) {
    const w = Math.min(x, 70 + Math.round(r() * 90));
    const drop = r() < 0.75 ? Math.round(maxDrop * (0.2 + r() * 0.8)) : 0;
    const x1 = x - w;
    // A rounded drip hanging from the middle of this stretch.
    d += drop
      ? `C${x - w * 0.1} ${base} ${x - w * 0.22} ${base + drop} ${x - w / 2} ${base + drop}C${x1 + w * 0.22} ${base + drop} ${x1 + w * 0.1} ${base} ${x1} ${base}`
      : `L${x1} ${base}`;
    x = x1;
  }
  return `<svg class="frosting bleed" data-base="${base}" viewBox="0 0 1080 1920" aria-hidden="true"><path d="${d}Z"/></svg>`;
};

// A giant striped number candle, lit, for the part number.
const candle = (n) => `<div class="candle" aria-label="Part ${n}">
    <svg class="flame" viewBox="0 0 60 100" aria-hidden="true"><path d="M30 4C44 30 56 46 56 64a26 26 0 0 1-52 0C4 46 16 30 30 4z" fill="#FB923C"/><path d="M30 34c8 14 14 22 14 32a14 14 0 0 1-28 0c0-10 6-18 14-32z" fill="#FDE047"/><rect x="28" y="88" width="4" height="12" fill="#3B2A00"/></svg>
    <span class="num">${n}</span>
    <span class="part">Part</span>
  </div>`;

// Long dates step down so they fit one line.
const titleSize = (date) => Math.min(160, Math.floor(800 / (date.length * 0.56)));

// From Part 2 on (parts with `reverse: true`), every date also has a
// reverse birthday Pokémon: the same day counted back from the end of the
// National Pokédex, fixed at 1025 so later games don't shift it (day 1 is
// #1025, day 196 is #830). It's second on the team with a dark tag.
const DEX_SIZE = 1025;
export const reverseNumber = (dayOfYear) => DEX_SIZE + 1 - dayOfYear;

// A team member with a tag under it: the birthday Pokémon's is gold, the
// reverse birthday Pokémon's is its dark mirror.
const member = (dayOfYear, reverse) => ([name, , why], i) => {
  const rev = reverse && i === 1;
  const tag = i === 0 ? `Birthday Pokémon #${dayOfYear}` : rev ? `Reverse birthday #${reverseNumber(dayOfYear)}` : why;
  if (!tag) throw new Error(`${name} needs a reason (the third item in its team entry)`);
  return `    <figure class="mon${i === 0 ? ' star' : rev ? ' rev' : ''}">
      <div class="art"><img src="../../sprites/${spriteSlug(name)}.png" alt="${esc(name)}" onerror="this.parentElement.classList.add('missing');this.remove()"></div>
      <figcaption>${esc(tag)}</figcaption>
    </figure>`;
};

export const itemSlide = (part, it) => {
  const info = dateInfo(it.date);
  return slidePage(`Your Pokémon team if your birthday is ${it.date}`, `<main class="slide day" style="--bg:${it.bg};--bg2:${it.bg2}">
  ${sprinkles(it.date)}
  ${/* Ends under the chips, clear of the team's top row. A date whose top
     row has tall art (like Castform) can set a shorter \`drop\`. */''}
  ${frosting(it.date, 450, it.drop ?? 48)}
  <div class="numerals bleed" aria-hidden="true">${info.month}/${info.day}</div>
  <header>
    <p class="label">Your Pokémon team if your birthday is…</p>
    <h1 class="title" style="font-size:${titleSize(it.date)}px">${esc(it.date)}</h1>
    <ul class="chips">
      <li>${info.sign}</li>
      <li>${info.stone}</li>
      <li>Day ${info.dayOfYear} of the year</li>
    </ul>
  </header>
  <section class="team">
${it.team.map(member(info.dayOfYear, part.reverse)).join('\n')}
  </section>
  <footer class="cta">Comment your birthday and it’ll be in the next video. Follow to see it.</footer>
</main>`, LILITA);
};

// Follow for the next part, or for the next series after the last one.
const follow = (part) => part.n < (part.series.total ?? Infinity)
  ? `<p class="follow">Follow so you don’t miss Part ${part.n + 1}</p>`
  : '<p class="follow">Follow for the next series</p>';

export const coverSlide = (part) => slidePage(`${part.title} (cover)`, `<main class="slide cake cover">
  ${sprinkles(`cover-${part.n}`)}
  ${/* Ends under the title (cream behind all of it), clear of the hero. */''}
  ${frosting(`cover-${part.n}`, 755, 66)}
  ${candle(part.n)}
  <h1>${part.cover.lines.map((l, i, all) => i === all.length - 1 ? `<span>${esc(l)}</span>` : esc(l)).join('<br>')}</h1>
  <img class="hero" src="../../sprites/cover-${spriteSlug(part.cover.pokemon)}.png" alt="${esc(part.cover.pokemon)}">
  <p class="ask">${esc(part.cover.ask)}</p>
  ${follow(part)}
</main>`, LILITA);

export const closingSlide = (part) => slidePage(part.closing.headline, `<main class="slide cake closing">
  ${sprinkles(`closing-${part.n}`)}
  ${frosting(`closing-${part.n}`, 860)}
  <h1>${esc(part.closing.headline)}</h1>
  <p class="sub">${esc(part.closing.sub)}</p>
  ${follow(part)}
</main>`, LILITA);

export const siteCredits = () => '';
export const assets = () => [];
