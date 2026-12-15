// Slide designs for the Hobbies series: "Your Pokémon squad based on your
// hobby". Unlike the other series (six equals in a grid), a team here is
// five Pokémon built around one of them, the ace:
//
//   two cards, side by side         the second is the team's legendary
//   YOUR ACE                        the big bright panel in the middle
//   two more cards, side by side
//
// "Your ace" is the only label on a slide. The four around it are the rest
// of the squad and carry no title: the four cards are one size and style,
// and the legendary's is only picked out by an outline in the slide's
// color and two sparkles. Every Pokémon shows its name and a few words on
// why it is there.
//
// A hobby sets its own dark background (`bg`), one bright color (`accent`)
// and the picture drawn behind its lineup (`scene`, one of the drawings in
// hobbies/scenes.mjs; the cover and the closing slide share the 'stage'
// one); everything else is the same on every slide. A team member in the
// part files is [name, [types], slot, reason]. The slot is 'ace' (one),
// 'legendary' (one, a real legendary or mythical, never the ace) or
// 'squad' (three). The first 'squad' in the list sits top left beside the
// legendary; the other two go under the ace, in the order listed.
//
// Like every series, the cover, closing slide and caption never say which
// hobbies are in a part, so people swipe to find theirs.

import { spriteSlug } from '../slides-data.mjs';
import { esc, slidePage, fontLink } from './common.mjs';
import { scene } from './hobbies/scenes.mjs';

// Anton for names and the ace's label, Barlow Condensed for the reasons.
const FONTS = fontLink('Anton') + fontLink('Barlow+Condensed:wght@600;700');

// How many of each slot a team has. Only the ace's is ever shown.
const SLOTS = { ace: 1, legendary: 1, squad: 3 };
const ACE = 'Your buddy';

const vars = (o) => `style="--bg:${esc(o.bg)};--accent:${esc(o.accent)}"`;
const art = (name) => `<img src="../../sprites/${spriteSlug(name)}.png" alt="${esc(name)}">`;
const mascot = (name) => `<div class="stage"><div class="rays"></div><img src="../../sprites/cover-${spriteSlug(name)}.png" alt="${esc(name)}"></div>`;

// The background layer: the slide's scene, drawn edge to edge. A hobby
// without one gets the plain glow.
const backdrop = (key) => `<div class="bleed bg">${key ? scene(key) : ''}</div>`;

// Long names shrink to stay on one line: the largest size at which `text`
// fits in `width` pixels of Anton capitals (about half an em a letter).
// The stylesheet caps it at the normal size, so short names don't grow.
const fit = (text, width) => `class="fit" style="--fit:${Math.floor(width / (text.length * 0.52))}px"`;

// One of the four cards around the ace: the Pokémon, its name and why it
// is there. No label. `extra` adds a class (the legendary's outline).
const card = ([name, , , why], extra = '') => `    <div class="card${extra}">
      ${art(name)}
      <h3 ${fit(name, 366)}>${esc(name)}</h3>
      <p class="why">${esc(why)}</p>
    </div>`;

export const itemSlide = (part, it) => {
  const by = { ace: [], legendary: [], squad: [] };
  for (const m of it.team) {
    const [name, , slot, why] = m;
    if (!by[slot]) throw new Error(`${it.hobby}: ${name} has the slot "${slot}", which is not one of ${Object.keys(SLOTS).join(', ')}`);
    if (!why) throw new Error(`${it.hobby}: ${name} needs a reason (the fourth item in its team entry)`);
    by[slot].push(m);
  }
  for (const [slot, count] of Object.entries(SLOTS)) {
    if (by[slot].length !== count) throw new Error(`${it.hobby}: needs ${count} "${slot}" but has ${by[slot].length}`);
  }
  const [ace, , , aceWhy] = by.ace[0];
  const [first, ...rest] = by.squad;
  return slidePage(`Your Pokémon team if you are into ${it.hobby}`, `<main class="slide lineup" ${vars(it)}>
  ${backdrop(it.scene)}
  <header class="head">
    <h1 ${fit(it.hobby, 828)}>${esc(it.hobby)}</h1>
  </header>
  <section class="row">
${card(first)}
${card(by.legendary[0], ' rare')}
  </section>
  <section class="ace">
    <div class="rays"></div>
    ${art(ace)}
    <div class="txt">
      <div class="role">${esc(ACE)}</div>
      <h2 ${fit(ace, 300)}>${esc(ace)}</h2>
      <p class="why">${esc(aceWhy)}</p>
    </div>
  </section>
  <section class="row under">
${rest.map((m) => card(m)).join('\n')}
  </section>
</main>`, FONTS);
};

// The idea in one picture, with nobody given away: a big badge for the
// ace in the middle and two blank spots on each side for the squad.
const formation = () => `<div class="formation">
    <span class="spot">?</span><span class="spot">?</span>
    <span class="spot lead"><b>${esc(ACE)}</b></span>
    <span class="spot">?</span><span class="spot">?</span>
  </div>`;

// The cover: the part number, the title with its last line huge in the
// part's color, a mascot that is on no team, and the formation.
export const coverSlide = (part) => {
  const c = part.cover;
  return slidePage(`${part.title} (cover)`, `<main class="slide cover" ${vars(c)}>
  ${backdrop(c.scene ?? 'stage')}
  <p class="part">Part ${part.n}</p>
  <h1>${c.lines.map((l) => `<span>${esc(l)}</span>`).join('')}</h1>
${c.sub ? `  <p class="sub">${esc(c.sub)}</p>\n` : ''}  ${mascot(c.pokemon)}
  ${formation()}
  <p class="hook">${esc(c.hook)}</p>
</main>`, FONTS);
};

// The closing slide: the question (its last word in the part's color),
// what to comment, the follow button, then the ace's label and a line
// about the rest of the squad beside the cover's mascot.
export const closingSlide = (part) => {
  const c = part.closing;
  const words = c.headline.split(' ');
  const last = words.pop();
  return slidePage(c.headline, `<main class="slide closing" ${vars({ bg: c.bg ?? part.cover.bg, accent: c.accent ?? part.cover.accent })}>
  ${backdrop(c.scene ?? part.cover.scene ?? 'stage')}
  <h1>${esc(words.join(' '))} <em>${esc(last)}</em></h1>
  <p class="body">${esc(c.body)}</p>
  <p class="part follow">${esc(c.follow ?? `Follow for Part ${part.n + 1}`)}</p>
  <div class="foot">
    <div class="pitch">
      <span class="tag">${esc(ACE)}</span>
      <p>${esc(c.pitch ?? 'and the four that back it up')}</p>
    </div>
    ${mascot(c.pokemon ?? part.cover.pokemon)}
  </div>
</main>`, FONTS);
};

export const siteCredits = () => '';
export const assets = () => [];
