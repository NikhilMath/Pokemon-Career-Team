// Slide designs for the Starbucks Order series: "Your Pokémon team based
// on your Starbucks order". A café, drawn from scratch (a plain cup and our
// own café: no logo, siren or wordmark).
//
// An order's slide, top to bottom:
//   the cup        that drink, drawn with its real layers, ice and lid,
//                  standing on a wooden shelf with the order in marker on it
//   the name       on the wall beside the cup, with a handwritten note on
//                  what the order says about you
//   the menu board a chalkboard hanging under the shelf with the team of
//                  six, each with a chalked reason. The legendary or
//                  mythical is "Today's special".
// The wall is the order's own color (`bg`), the chalk its `accent`, and the
// shelf, the picture frames and the counter hold that drink's own things
// (pumpkins, strawberries, a matcha whisk…). The drawings are in
// coffee/art.mjs.
//
// A team member in the part files is [name, [types], reason] and the
// team's one legendary or mythical adds 'special'.
//
// Like every series, the cover, closing slide and caption never say which
// orders are in a part, so people swipe to find theirs.

import { spriteSlug } from '../slides-data.mjs';
import { esc, slidePage, fontLink } from './common.mjs';
import { cup, openCup, mysteryCup, scene } from './coffee/art.mjs';

// Fraunces for names and titles, Kalam for the chalk, Caveat Brush for
// the marker on the cups and notes.
const FONTS = fontLink('Fraunces:ital,opsz,wght@0,9..144,800;0,9..144,900;1,9..144,900')
  + fontLink('Kalam:wght@700') + fontLink('Caveat+Brush');

const COVER = { wall: '#43281B', accent: '#FFC56B' };
const vars = (wall, accent) => `style="--wall:${esc(wall)};--accent:${esc(accent)}"`;
const backdrop = (key, where) => `<div class="bleed bg">${scene(key, where)}</div>`;

// The largest size at which `text` fits in `width` pixels of Fraunces
// (about 0.48 of an em a letter), up to `max`.
const fit = (text, width, max) => Math.min(max, Math.floor(width / (text.length * 0.48)));

const mon = ([name, , why, special]) => `      <div class="mon${special ? ' special' : ''}">
        ${special ? '<span class="tag">Today’s special</span>' : ''}
        <div class="pic"><img src="../../sprites/${spriteSlug(name)}.png" alt="${esc(name)}" onerror="this.parentElement.classList.add('missing');this.remove()"></div>
        <h3 style="font-size:${fit(name, 250, 36)}px">${esc(name)}</h3>
        <p class="why">${esc(why)}</p>
      </div>`;

export const itemSlide = (part, it) => {
  for (const [name, , why] of it.team) if (!why) throw new Error(`${it.name}: ${name} needs a reason`);
  if (it.team.filter((m) => m[3] === 'special').length !== 1) throw new Error(`${it.name}: mark exactly one team member 'special'`);
  const longest = it.lines.reduce((a, b) => (b.length > a.length ? b : a));
  return slidePage(`Your Pokémon team if your order is ${it.name}`, `<main class="slide order" ${vars(it.bg, it.accent)}>
  ${backdrop(it.drink, 'item')}
  <header class="head">
    ${cup(it.drink, it.mark)}
    <div class="title">
      <p class="kicker">Your Pokémon team if your order is</p>
      <h1 style="font-size:${fit(longest, 536, 100)}px">${it.lines.map((l) => `<span>${esc(l)}</span>`).join('')}</h1>
      <p class="note">${esc(it.says)}</p>
    </div>
  </header>
  <section class="board">
    <p class="board-head"><span>Your team</span></p>
    <div class="grid">
${it.team.map(mon).join('\n')}
    </div>
    <p class="board-foot">Not your order? Comment it for Part ${part.n + 1}.</p>
  </section>
</main>`, FONTS);
};

// The mascot sitting in a paper cup with `mark` in marker on its sleeve.
const peek = (name, mark, scale) => {
  const c = openCup(mark);
  return `<div class="peek" style="--s:${scale}">
      ${c.back}
      <img src="../../sprites/cover-${spriteSlug(name)}.png" alt="${esc(name)}" onerror="this.remove()">
      ${c.front}
    </div>`;
};

// The cover: the title huge on the café wall, and on the counter a paper
// cup with the part number on its sleeve and the mascot looking out of it,
// between two cups that give nothing away.
export const coverSlide = (part) => {
  const c = part.cover;
  const [first, ...rest] = c.lines;
  return slidePage(`${part.title} (cover)`, `<main class="slide cover" ${vars(COVER.wall, COVER.accent)}>
  ${backdrop(null, 'cover')}
  <p class="kicker">${esc(c.kicker)}</p>
  <h1><span>${esc(first)}</span>${rest.map((l) => `<span><em>${esc(l)}</em></span>`).join('')}</h1>
  <p class="note">${c.hook.split('|').map(esc).join('<br>')}</p>
  <div class="counter">
    ${mysteryCup()}
    ${peek(c.pokemon, [`Part ${part.n}`], 2)}
    ${mysteryCup()}
  </div>
  <p class="ask">${esc(c.ask)}</p>
</main>`, FONTS);
};

// A cup of something hot, as chalk lines.
const chalkCup = `<svg class="doodle" viewBox="0 0 200 220" aria-hidden="true"><g fill="none" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
<path d="M34 92 H166 L150 204 H50 Z"/><path d="M24 76 H176 V92 H24 Z"/><path d="M44 130 Q100 144 156 130 M50 170 Q100 184 150 170"/>
<path d="M76 56 q-14 -12 0 -24 q14 -12 0 -24 M124 56 q-14 -12 0 -24 q14 -12 0 -24"/></g></svg>`;

// The closing slide: a chalkboard A-frame, the kind that stands outside a
// café, with the question and what to do, and the mascot's cup beside it.
export const closingSlide = (part) => {
  const c = part.closing;
  return slidePage(c.headline, `<main class="slide closing" ${vars(COVER.wall, COVER.accent)}>
  ${backdrop(null, 'closing')}
  <div class="legs"></div>
  <section class="aframe">
    <h1>${esc(c.headline)}</h1>
    <p class="sub">${esc(c.sub)}</p>
    <ul class="menu">${(c.menu ?? []).map((m) => `<li><span>${esc(m)}</span><i></i><b>?</b></li>`).join('')}</ul>
    <div class="brewing">${chalkCup}<p>Part ${part.n + 1} is brewing.</p></div>
  </section>
  ${peek(part.cover.pokemon, [`Part ${part.n + 1}?`], 1.36)}
</main>`, FONTS);
};

export const siteCredits = () => '';
export const assets = () => [];
