// Slide designs for the Hobbies series: "Your Pokémon squad based on your
// hobby". Unlike the other series (six equals in a grid), a team here is
// five Pokémon with a role each, drawn as a lineup where the size and
// place of each says how much it matters:
//
//   Your ace                        the big bright panel at the top
//   Your starter, Your legendary    two cards outlined in the slide's color
//   The tank, The wildcard          two smaller, plainer cards
//
// Every Pokémon shows its role, its name and a few words on why it is
// there. A hobby sets its own dark background (`bg`) and one bright color
// (`accent`); everything else is the same on every slide. A team member in
// the part files is [name, [types], role, reason], and every team needs
// exactly one of each role (the order does not matter: the design places
// them by role).
//
// The format started as a test in Testing / Examples with a sixth slot
// along the bottom. That was dropped: there are five roles, and the ace
// panel and the four cards fill the slide.
//
// Like every series, the cover, closing slide and caption never say which
// hobbies are in a part, so people swipe to find theirs.

import { spriteSlug } from '../slides-data.mjs';
import { esc, slidePage, fontLink } from './common.mjs';

// Anton for names and roles, Barlow Condensed for the reasons.
const FONTS = fontLink('Anton') + fontLink('Barlow+Condensed:wght@600;700');

// The five roles, in the order the cover lists them.
const ROLES = {
  ace: 'Your ace',
  starter: 'Your starter',
  legendary: 'Your legendary',
  tank: 'The tank',
  wildcard: 'The wildcard',
};

const vars = (o) => `style="--bg:${esc(o.bg)};--accent:${esc(o.accent)}"`;
const art = (name) => `<img src="../../sprites/${spriteSlug(name)}.png" alt="${esc(name)}">`;
const mascot = (name) => `<div class="stage"><div class="rays"></div><img src="../../sprites/cover-${spriteSlug(name)}.png" alt="${esc(name)}"></div>`;

// Long names shrink to stay on one line: the largest size at which `text`
// fits in `width` pixels of Anton capitals (about half an em a letter).
// The stylesheet caps it at the normal size, so short names don't grow.
const fit = (text, width) => `class="fit" style="--fit:${Math.floor(width / (text.length * 0.52))}px"`;

// One of the four cards under the ace: its role on a tab across the top
// edge, then the Pokémon, its name and why it is there.
const card = ([name, , role, why]) => `    <div class="card">
      <div class="role">${esc(ROLES[role])}</div>
      ${art(name)}
      <h3 ${fit(name, 366)}>${esc(name)}</h3>
      <p class="why">${esc(why)}</p>
    </div>`;

export const itemSlide = (part, it) => {
  const by = {};
  for (const m of it.team) {
    const [name, , role, why] = m;
    if (!ROLES[role]) throw new Error(`${it.hobby}: ${name} has the role "${role}", which is not one of ${Object.keys(ROLES).join(', ')}`);
    if (by[role]) throw new Error(`${it.hobby}: two Pokémon are "${role}" (${by[role][0]} and ${name})`);
    if (!why) throw new Error(`${it.hobby}: ${name} needs a reason (the fourth item in its team entry)`);
    by[role] = m;
  }
  for (const r of Object.keys(ROLES)) if (!by[r]) throw new Error(`${it.hobby}: nobody on the team is "${r}"`);
  const [ace, , , aceWhy] = by.ace;
  return slidePage(`Your Pokémon squad if you are into ${it.hobby}`, `<main class="slide lineup" ${vars(it)}>
  <div class="bleed bg"></div>
  <header class="head">
    <p class="kicker">${esc(it.kicker ?? part.kicker ?? 'Your squad if you are into')}</p>
    <h1 ${fit(it.hobby, 828)}>${esc(it.hobby)}</h1>
  </header>
  <section class="ace">
    <div class="rays"></div>
    ${art(ace)}
    <div class="txt">
      <div class="role">${esc(ROLES.ace)}</div>
      <h2 ${fit(ace, 340)}>${esc(ace)}</h2>
      <p class="why">${esc(aceWhy)}</p>
    </div>
  </section>
  <section class="row second">
${card(by.starter)}
${card(by.legendary)}
  </section>
  <section class="row third">
${card(by.tank)}
${card(by.wildcard)}
  </section>
</main>`, FONTS);
};

// The five roles as tags, the ace's filled in.
const pills = () => `<div class="pills">
${Object.entries(ROLES).map(([k, label]) => `    <span class="pill${k === 'ace' ? ' top' : ''}">${esc(label)}</span>`).join('\n')}
  </div>`;

// The cover: the part number, the title with its last line huge in the
// part's color, a mascot that is on no team, and the five roles.
export const coverSlide = (part) => {
  const c = part.cover;
  return slidePage(`${part.title} (cover)`, `<main class="slide cover" ${vars(c)}>
  <div class="bleed bg"></div>
  <p class="part">Part ${part.n}</p>
  <h1>${c.lines.map((l) => `<span>${esc(l)}</span>`).join('')}</h1>
  <p class="sub">${esc(c.sub)}</p>
  ${mascot(c.pokemon)}
  ${pills()}
  <p class="hook">${esc(c.hook)}</p>
</main>`, FONTS);
};

// The closing slide: the question (its last word in the part's color),
// what to comment, the follow button, then the five roles beside the
// cover's mascot.
export const closingSlide = (part) => {
  const c = part.closing;
  const words = c.headline.split(' ');
  const last = words.pop();
  return slidePage(c.headline, `<main class="slide closing" ${vars({ bg: c.bg ?? part.cover.bg, accent: c.accent ?? part.cover.accent })}>
  <div class="bleed bg"></div>
  <h1>${esc(words.join(' '))} <em>${esc(last)}</em></h1>
  <p class="body">${esc(c.body)}</p>
  <p class="part follow">${esc(c.follow ?? `Follow for Part ${part.n + 1}`)}</p>
  <div class="foot">
    ${pills()}
    ${mascot(c.pokemon ?? part.cover.pokemon)}
  </div>
</main>`, FONTS);
};

export const siteCredits = () => '';
export const assets = () => [];
