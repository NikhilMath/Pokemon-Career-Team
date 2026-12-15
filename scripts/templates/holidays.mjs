// Slide designs for the Favorite Holiday series: "Your Pokémon team based
// on your favorite holiday". Every slide is a page of a wall calendar
// hanging in that holiday's own world:
//
//   the scene      a full drawing behind everything (holidays/scenes.mjs):
//                  its sky above the page, its ground below, more down the
//                  right edge
//   the page       spiral binding, the holiday's name, and the torn-off
//                  date leaf pinned to the corner
//   six squares    one per Pokémon, like days of the month: the Pokémon
//                  as a sticker, its name, and the reason written in the
//                  square by hand. The legendary's square has a gold star.
//
// A holiday sets its scene and the page's colors (`paper`, `ink`,
// `accent`), so some pages are dark (Halloween, New Year's Eve) and the
// rest are each tinted their own way. A team member in the part files is
// [name, [types], reason], with 'star' as a fourth item on the team's
// legendary or mythical.
//
// Like every series, the cover, closing slide and caption never say which
// holidays are in a part, so people swipe to find theirs.

import { spriteSlug } from '../slides-data.mjs';
import { esc, slidePage, fontLink } from './common.mjs';
import { scene } from './holidays/scenes.mjs';

// Fraunces for names and titles, Caveat for everything written by hand.
const FONTS = fontLink('Fraunces:opsz,wght@9..144,900') + fontLink('Caveat:wght@700');

const vars = (o) => `style="--paper:${esc(o.paper)};--ink:${esc(o.ink)};--accent:${esc(o.accent)}"`;
const backdrop = (key) => `<div class="bleed bg">${scene(key)}</div>`;

// The largest size at which `text` fits on one line `width` pixels wide,
// at about `em` of the font size a letter. The stylesheet caps it.
const fit = (text, width, em) => `style="--fit:${Math.floor(width / (text.length * em))}px"`;

// The wire of the spiral binding along the top of a page.
const rings = (n) => `<div class="rings">${'<i></i>'.repeat(n)}</div>`;

const STAR = '<svg class="star" viewBox="-60 -60 120 120" aria-hidden="true"><circle r="56" fill="#F7C948" stroke="#B7791F" stroke-width="4"/><circle r="45" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="3 6" opacity="0.8"/><path d="M0,-36 L10,-12 L36,-11 L15,5 L23,31 L0,16 L-23,31 L-15,5 L-36,-11 L-10,-12Z" fill="#fff"/></svg>';

// The torn-off leaf pinned to the page's corner: when the holiday is.
const leaf = ([top, big, small]) => `<div class="leaf${small ? ' has-small' : ''}">
      <span class="pin"></span>
      <span class="band">${esc(top)}</span>
      <span class="big">${esc(big)}</span>
${small ? `      <span class="small">${esc(small)}</span>\n` : ''}    </div>`;

// A note's text, with short hyphenated words ("Love-Hate", "full-size")
// kept on one line.
const note = (text) => esc(text).replace(/\S+-\S+/g, (w) => (w.length <= 12 ? `<span class="nb">${w}</span>` : w));

// One square of the page: the Pokémon as a sticker, its name and the note.
const day = ([name, , why, mark], label) => {
  if (!why) throw new Error(`${label}: ${name} needs a reason (the third item in its team entry)`);
  const special = mark === 'star';
  return `      <div class="day${special ? ' special' : ''}">
        ${special ? STAR : ''}
        <div class="art"><img src="../../sprites/${spriteSlug(name)}.png" alt="${esc(name)}" onerror="this.parentElement.classList.add('missing');this.remove()"></div>
        <div class="txt">
          <h3 ${fit(name, 196, 0.68)}>${esc(name)}</h3>
          <p class="why">${note(why)}</p>
        </div>
      </div>`;
};

export const itemSlide = (part, it) => {
  const name = it.name ?? it.label;
  if (it.team.length !== 6) throw new Error(`${name}: a team is six Pokémon, this one has ${it.team.length}`);
  if (!it.team.some((m) => m[3] === 'star')) throw new Error(`${name}: mark the team's legendary or mythical with 'star' (the fourth item in its team entry)`);
  return slidePage(`Your Pokémon team if your favorite holiday is ${name}`, `<main class="slide page" ${vars(it)}>
  ${backdrop(it.scene)}
  <section class="sheet">
    ${rings(23)}
    ${leaf(it.when)}
    <header class="head">
      <p class="kicker">Your team if your favorite holiday is</p>
      <h1 ${fit(name, 770, 0.56)}>${esc(name)}</h1>
    </header>
    <div class="grid">
${it.team.map((m) => day(m, name)).join('\n')}
    </div>
    <p class="cta">${esc(part.cta ?? 'Wrong team? Comment your favorite holiday.')}</p>
  </section>
</main>`, FONTS);
};

const hero = (name) => `<img class="hero" src="../../sprites/cover-${spriteSlug(name)}.png" alt="${esc(name)}" onerror="this.remove()">`;

// A small torn-off leaf with a question mark, in one holiday's colors.
const mystery = (cls, paper, band, ink) => `<span class="fly ${cls}" style="--p:${paper};--b:${band};--i:${ink}"><b></b><em>?</em></span>`;

// The cover: the title with its last word huge, then a fat tear-off
// calendar whose date is a question mark, a mascot that is on no team and
// a few loose leaves in other holidays' colors.
export const coverSlide = (part) => {
  const c = part.cover;
  const lines = [...c.lines];
  const last = lines.pop();
  return slidePage(`${part.title} (cover)`, `<main class="slide cover">
  ${backdrop('wall')}
  <p class="part">Part ${part.n}</p>
  <h1>${lines.map((l) => `<span>${esc(l)}</span>`).join('')}<strong>${esc(last)}</strong></h1>
  <div class="stage">
    ${mystery('f1', '#1D1429', '#FF8A1F', '#FFE9C7')}
    ${mystery('f2', '#FFF0F3', '#E8315B', '#7A1030')}
    <div class="pad">
      ${rings(9)}
      <span class="band">${esc(c.band ?? 'Which day is yours?')}</span>
      <span class="q">?</span>
      <span class="note">${esc(c.note ?? 'every holiday gets a team')}</span>
    </div>
    ${mystery('f3', '#F1F8E4', '#1E9E4A', '#0D4A2B')}
    ${hero(c.pokemon)}
  </div>
  <p class="hook">${esc(c.hook)}</p>
  <p class="ask">${esc(c.ask)}</p>
</main>`, FONTS);
};

// The closing slide: the question, then a month of crossed-off days with
// one circled for the next part, the mascot, and the comment ask.
export const closingSlide = (part) => {
  const c = part.closing;
  const next = `Part ${part.n + 1}`;
  const X = '<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M10,12 Q30,28 50,50 M50,10 Q34,30 10,52" fill="none" stroke-width="6" stroke-linecap="round"/></svg>';
  const cells = Array.from({ length: 15 }, (_, i) => {
    if (i === 6) return `<span class="sq next"><svg viewBox="0 0 160 120" aria-hidden="true" preserveAspectRatio="none"><path d="M82,8 C30,4 6,34 10,64 C14,100 60,114 96,110 C136,106 156,80 150,50 C144,20 104,6 62,12" fill="none" stroke-width="6" stroke-linecap="round"/></svg><b>${esc(next)}</b></span>`;
    return `<span class="sq">${i < 6 ? X : '<i>?</i>'}</span>`;
  }).join('');
  return slidePage(c.headline, `<main class="slide closing">
  ${backdrop('wall')}
  <h1>${esc(c.headline)}</h1>
  <section class="sheet month">
    ${rings(23)}
    <div class="squares">${cells}</div>
    ${hero(c.pokemon ?? part.cover.pokemon)}
  </section>
  <p class="sub">${esc(c.sub)}</p>
  <p class="part follow">${esc(c.follow ?? `Follow for ${next}`)}</p>
</main>`, FONTS);
};

export const siteCredits = () => '';
export const assets = () => [];
