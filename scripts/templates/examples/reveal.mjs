// The "reveal" format (Testing / Examples Part 1): a video where one team of
// six is uncovered one Pokémon at a time.
//
// Every reveal slide is the same picture: a heading, a row of six moons that
// counts the reveals, and six rows down the page, one per Pokémon. A row
// that is still hidden shows the Pokémon as a black shape on a dim moon with
// "???" where its name goes; its reason is hidden on purpose until it is
// revealed. A revealed row shows the art in color on a lit moon with the
// name and reason, and the newest one is the bright yellow row.
//
// Nothing may move between slides (the video cuts from one to the next), so
// every box here has a fixed size and the three row states only change
// colors, never sizes or borders.

import { esc, fontLink } from '../common.mjs';
import { spriteSlug } from '../../slides-data.mjs';

export const fonts = fontLink('Unbounded:wght@700;900');

export const css = `
.slide.rv { background: #14123A; color: #F4F1FF; }
.rv .sky { background:
  radial-gradient(900px 700px at 78% 6%, #3B2F8F 0%, rgba(59,47,143,0) 70%),
  radial-gradient(900px 800px at 10% 100%, #2A1B66 0%, rgba(42,27,102,0) 70%),
  #14123A; }
.rv .stars { background-image:
  radial-gradient(3px 3px at 60px 90px, #fff 50%, transparent 51%),
  radial-gradient(2px 2px at 210px 40px, #C9C2FF 50%, transparent 51%),
  radial-gradient(4px 4px at 330px 250px, #FFE27A 50%, transparent 51%),
  radial-gradient(2px 2px at 120px 310px, #fff 50%, transparent 51%),
  radial-gradient(3px 3px at 400px 150px, #C9C2FF 50%, transparent 51%),
  radial-gradient(2px 2px at 280px 380px, #fff 50%, transparent 51%);
  background-size: 440px 420px; opacity: .55; }
.rv .display { font-family: 'Unbounded', 'Rubik', sans-serif; font-weight: 900; text-transform: uppercase; }
/* The sky is drawn first; everything else sits on top of it. */
.rv .head, .rv .progress, .rv .rows, .rv .part, .rv .kicker, .rv .big { position: relative; z-index: 1; }
.rv .mascot, .rv .shapes, .rv .hook, .rv .cards { z-index: 1; }

/* Reveal slides */
.rv .head { height: 168px; }
.rv .kicker { font-size: 34px; font-weight: 700; letter-spacing: 5px; text-transform: uppercase; color: #B9B0FF; line-height: 44px; }
.rv .title { font-size: 106px; line-height: 120px; letter-spacing: -2px; color: #FFD84D; white-space: nowrap; }
.rv .progress { height: 84px; display: flex; align-items: center; gap: 14px; }
.rv .pip { width: 48px; height: 48px; border-radius: 50%; border: 4px solid #5B50B8; background: #221D5C; flex: none; }
.rv .pip.on { background: #FFD84D; border-color: #FFD84D; }
.rv .pip.now { box-shadow: 0 0 0 6px rgba(255,216,77,.3); }
.rv .count { margin-left: auto; width: 400px; padding-right: 4px; text-align: right; font-size: 38px; white-space: nowrap; color: #F4F1FF; }

.rv .rows { display: grid; grid-template-rows: repeat(6, 172px); row-gap: 15px; margin-top: 1px; }
.rv .row { position: relative; height: 172px; border-radius: 34px; border: 4px solid #3A3190; background: #1E1A52; }
.rv .moon { position: absolute; left: 16px; top: 10px; width: 144px; height: 144px; border-radius: 50%; background: #6258C4; }
.rv .art { position: absolute; left: 8px; top: 2px; width: 160px; height: 160px; object-fit: contain; }
.rv .txt { position: absolute; left: 188px; top: 0; width: 520px; height: 164px; display: flex; flex-direction: column; justify-content: center; }
.rv .name { font-size: 42px; line-height: 56px; white-space: nowrap; }
.rv .why { font-size: 33px; line-height: 44px; font-weight: 500; white-space: nowrap; color: #CFC8FF; }
.rv .num { position: absolute; right: 26px; top: 0; height: 164px; width: 80px; display: flex; align-items: center; justify-content: flex-end; font-size: 60px; color: #4A4399; }

/* Still hidden: a black shape, "???" and a blank bar where the reason goes. */
.rv .row.hidden .art { filter: brightness(0); opacity: .92; }
.rv .row.hidden .name { color: #7D73D6; letter-spacing: 10px; }
.rv .row.hidden .why { width: 300px; height: 20px; margin: 12px 0; border-radius: 10px; background: #3A3190; }

/* Revealed */
.rv .row.shown { background: #2A2470; border-color: #6A5EE0; }
.rv .row.shown .moon { background: #FFE89A; }
.rv .row.shown .num { color: #8A7FF0; }

/* The newest one */
.rv .row.new { background: #FFD84D; border-color: #FFF3B8; color: #14123A; box-shadow: 0 0 44px rgba(255,216,77,.5); }
.rv .row.new .moon { background: #FFF8D6; }
.rv .row.new .why { color: #3A2F12; font-weight: 700; }
.rv .row.new .num { color: #C99A12; }

/* Cover and closing */
.rv .bigmoon { position: absolute; left: 210px; top: 584px; width: 660px; height: 660px; border-radius: 50%; background: radial-gradient(circle at 38% 34%, #FFF6C9 0%, #FFD84D 62%, #E9B92E 100%); box-shadow: 0 0 140px rgba(255,216,77,.45); }
.rv .crater { position: absolute; border-radius: 50%; background: rgba(201,154,18,.28); }
.rv .part { display: inline-block; font-size: 34px; padding: 12px 26px; border-radius: 40px; background: #FFD84D; color: #14123A; }
.rv.cover .kicker { margin-top: 34px; font-size: 40px; line-height: 52px; }
.rv.cover .big { font-size: 98px; line-height: 114px; letter-spacing: -2px; margin-top: 10px; }
.rv.cover .big span { display: block; white-space: nowrap; }
.rv.cover .big .hot { color: #FFD84D; }
.rv .mascot { position: absolute; left: 280px; top: 654px; width: 520px; height: 520px; object-fit: contain; filter: drop-shadow(0 24px 30px rgba(20,18,58,.45)); }
.rv .shapes { position: absolute; left: 72px; top: 1272px; width: 828px; display: flex; justify-content: space-between; }
.rv .shape { width: 122px; height: 122px; border-radius: 50%; background: #2A2470; border: 4px solid #6A5EE0; display: flex; align-items: center; justify-content: center; font-size: 58px; color: #FFD84D; }
.rv .hook { position: absolute; left: 72px; top: 1426px; width: 828px; text-align: center; font-size: 42px; line-height: 54px; font-weight: 700; color: #F4F1FF; }

.rv.closing .big { font-size: 112px; line-height: 118px; letter-spacing: -2px; color: #FFD84D; margin-top: 28px; }
.rv.closing .big span + span { color: #F4F1FF; }
.rv.closing .big span { display: block; white-space: nowrap; }
.rv.closing .mascot { top: 630px; }
.rv .cards { position: absolute; left: 72px; top: 1262px; width: 828px; display: grid; row-gap: 18px; }
.rv .cta { height: 120px; border-radius: 34px; display: flex; align-items: center; justify-content: center; font-size: 42px; font-weight: 700; background: #2A2470; border: 4px solid #6A5EE0; color: #F4F1FF; }
.rv .cta.follow { background: #FFD84D; border-color: #FFF3B8; color: #14123A; font-family: 'Unbounded', 'Rubik', sans-serif; font-weight: 900; text-transform: uppercase; font-size: 40px; }
`;

const sprite = (name) => `../../sprites/${spriteSlug(name)}.png`;
const sky = '<div class="bleed sky"></div><div class="bleed stars"></div>';
const moon = (top) => `<div class="bleed"><div class="bigmoon"${top ? ` style="top:${top}px"` : ''}><div class="crater" style="left:100px;top:390px;width:120px;height:120px"></div><div class="crater" style="left:450px;top:130px;width:90px;height:90px"></div><div class="crater" style="left:480px;top:450px;width:60px;height:60px"></div></div></div>`;

export const coverSlide = (part) => {
  const c = part.cover;
  const [first, ...rest] = c.lines;
  return `<main class="slide rv cover">
  ${sky}
  ${moon()}
  <div class="part display">Part ${part.n}</div>
  <div class="kicker">${esc(c.kicker)}</div>
  <h1 class="big display"><span>${esc(first)}</span>${rest.map((l) => `<span class="hot">${esc(l)}</span>`).join('')}</h1>
  <img class="mascot" src="${sprite(c.pokemon)}" alt="${esc(c.pokemon)}">
  <div class="shapes">${Array.from({ length: 6 }, () => '<div class="shape display">?</div>').join('')}</div>
  <p class="hook">${esc(c.hook)}</p>
</main>`;
};

const COUNT = ['one', 'two', 'three', 'four', 'five', 'six'];

export const itemSlide = (part, it) => {
  const n = it.revealed;
  const total = it.team.length;
  const state = (i) => (i >= n ? 'hidden' : i === n - 1 ? 'new' : 'shown');
  const count = n === 0 ? `Guess all ${COUNT[total - 1] ?? total}` : `${n} of ${total}`;
  return `<main class="slide rv">
  ${sky}
  <header class="head">
    <div class="kicker">${esc(part.heading.kicker)}</div>
    <h1 class="title display">${esc(part.heading.title)}</h1>
  </header>
  <div class="progress">
    ${it.team.map((_, i) => `<div class="pip${i < n ? ' on' : ''}${i === n - 1 ? ' now' : ''}"></div>`).join('')}
    <div class="count display">${esc(count)}</div>
  </div>
  <div class="rows">
${it.team.map(([name, , why], i) => {
    const s = state(i);
    const open = s !== 'hidden';
    return `    <div class="row ${s}">
      <div class="moon"></div>
      <img class="art" src="${sprite(name)}" alt="${open ? esc(name) : 'Hidden'}">
      <div class="txt"><div class="name display">${open ? esc(name) : '???'}</div><div class="why">${open ? esc(why) : ''}</div></div>
      <div class="num display">${i + 1}</div>
    </div>`;
  }).join('\n')}
  </div>
</main>`;
};

export const closingSlide = (part) => {
  const c = part.closing;
  return `<main class="slide rv closing">
  ${sky}
  ${moon(560)}
  <div class="part display">Part ${part.n}</div>
  <h1 class="big display">${c.lines.map((l) => `<span>${esc(l)}</span>`).join('')}</h1>
  <img class="mascot" src="${sprite(c.pokemon)}" alt="${esc(c.pokemon)}">
  <div class="cards">
    <div class="cta">${esc(c.ask)}</div>
    <div class="cta follow">${esc(c.follow)}</div>
  </div>
</main>`;
};
