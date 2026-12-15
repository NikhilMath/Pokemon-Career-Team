// The "ranked" format: a team with roles instead of six equals.
//
// One slide is one kind of person, and their six Pokémon are drawn as a
// lineup where the size and place of each says how much it matters:
//
//   Your ace                        the big bright panel at the top
//   Your starter, Your legendary    two outlined cards under it
//   The tank, The wildcard          two smaller, plainer cards
//   The one that would betray you   the joke: a crooked paper notice with
//                                   hazard tape, the Pokémon turned away
//
// Each one shows its role, its name and a few words of reason. A slide
// sets its own dark background (`bg`) and one bright colour (`accent`);
// everything else is the same on every slide. The data is in
// scripts/examples/part-<n>.mjs: a team member is
// [name, [types], role, reason].

import { esc, fontLink } from '../common.mjs';
import { spriteSlug } from '../../slides-data.mjs';

export const fonts = fontLink('Anton') + fontLink('Barlow+Condensed:wght@500;600;700');

const ROLES = {
  ace: 'Your ace',
  starter: 'Your starter',
  legendary: 'Your legendary',
  tank: 'The tank',
  wildcard: 'The wildcard',
  traitor: 'The one that would betray you',
};

export const css = `
.slide {
  background: var(--bg); color: #fff;
  display: flex; flex-direction: column;
  font-family: 'Barlow Condensed', 'Rubik', sans-serif;
}
.bg { background:
  radial-gradient(900px 700px at 45% 30%, color-mix(in srgb, var(--accent) 26%, transparent), transparent 70%),
  repeating-linear-gradient(115deg, rgba(255,255,255,.035) 0 3px, transparent 3px 46px); }
.bg::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 55%, rgba(0,0,0,.55)); }
h1, h2, h3, .role, .pill, .part { font-family: 'Anton', 'Rubik', sans-serif; font-weight: 400; text-transform: uppercase; }
img { display: block; object-fit: contain; }
/* Keep the content above the background wash, which would otherwise dim it. */
.slide > :not(.bg) { position: relative; }

/* The lineup */
.head { height: 176px; }
.kicker { font-size: 40px; font-weight: 700; letter-spacing: 3px; text-transform: uppercase; color: var(--accent); line-height: 44px; }
.head h1 { font-size: 128px; line-height: 132px; letter-spacing: 2px; }

.role { font-size: 30px; line-height: 36px; letter-spacing: 2px; }
.why { font-weight: 600; }

.ace {
  position: relative; height: 440px; margin-top: 16px; border-radius: 36px;
  background: var(--accent); color: var(--bg);
  display: flex; align-items: center; overflow: hidden;
  box-shadow: 0 18px 0 rgba(0,0,0,.35);
}
.ace .rays { position: absolute; left: 0; top: 0; width: 440px; height: 440px; border-radius: 50%;
  background: repeating-conic-gradient(rgba(255,255,255,.34) 0 10deg, transparent 10deg 20deg);
  -webkit-mask: radial-gradient(closest-side, #000 35%, transparent); mask: radial-gradient(closest-side, #000 35%, transparent); }
.ace img { position: relative; width: 400px; height: 400px; margin-left: 12px; filter: drop-shadow(0 14px 0 rgba(0,0,0,.22)); }
.ace .txt { position: relative; flex: 1; padding: 0 28px 0 8px; }
.ace .role { display: inline-block; background: var(--bg); color: var(--accent); font-size: 40px; line-height: 60px; padding: 0 20px; border-radius: 10px; }
.ace h2 { font-size: 88px; line-height: 96px; margin-top: 14px; letter-spacing: 1px; }
.ace .why { font-size: 44px; line-height: 46px; margin-top: 8px; font-weight: 700; }

.row { display: flex; gap: 16px; margin-top: 30px; }
.card { flex: 1; min-width: 0; display: flex; align-items: center; gap: 10px; border-radius: 26px; padding: 0 14px 0 10px; }
.card .txt { flex: 1; min-width: 0; }
.card .role { color: var(--accent); white-space: nowrap; letter-spacing: 1px; }
.card h3 { letter-spacing: 1px; }
.card .why { color: rgba(255,255,255,.88); }

.second .card { height: 236px; background: rgba(255,255,255,.10); border: 4px solid var(--accent); }
.second img { width: 152px; height: 152px; }
.second h3 { font-size: 46px; line-height: 54px; }
.second .why { font-size: 36px; line-height: 38px; }

.third { margin-top: 16px; }
.third .card { height: 196px; background: rgba(255,255,255,.07); border: 3px solid rgba(255,255,255,.16); }
.third img { width: 136px; height: 136px; }
.third h3 { font-size: 40px; line-height: 48px; }
.third .why { font-size: 33px; line-height: 35px; }

/* The traitor: a paper notice, taped on crooked. */
.traitor-wrap { flex: 1; display: flex; align-items: center; justify-content: center; }
.traitor {
  width: 776px; height: 172px; transform: rotate(-2deg);
  background: #F6ECCF; color: #1B1410; border-radius: 6px;
  display: flex; align-items: center; overflow: hidden;
  box-shadow: 0 10px 0 rgba(0,0,0,.4);
}
.traitor .tape { align-self: stretch; width: 34px; background: repeating-linear-gradient(135deg, #1B1410 0 14px, #FFC400 14px 28px); }
.traitor .txt { flex: 1; padding-left: 22px; }
.traitor .role { color: #C8102E; }
.traitor h3 { font-size: 54px; line-height: 60px; letter-spacing: 1px; }
.traitor .why { font-size: 40px; line-height: 42px; font-weight: 700; }
.traitor img { width: 148px; height: 148px; margin-right: 20px; transform: scaleX(-1) rotate(8deg); filter: grayscale(.35); }

/* Cover */
.cover { align-items: flex-start; }
.part { font-size: 40px; line-height: 64px; padding: 0 24px; border-radius: 12px; background: var(--accent); color: var(--bg); letter-spacing: 2px; }
.cover h1 { font-size: 136px; line-height: 140px; margin-top: 26px; letter-spacing: 2px; }
.cover h1 span { display: block; }
.cover h1 span:last-child { color: var(--accent); font-size: 290px; line-height: 290px; }
.cover .sub { font-size: 52px; line-height: 56px; font-weight: 700; text-transform: uppercase; letter-spacing: 3px; margin-top: 6px; }
.stage { position: relative; align-self: stretch; height: 440px; margin-top: 10px; display: flex; justify-content: center; align-items: center; }
.stage .rays { position: absolute; width: 440px; height: 440px; border-radius: 50%;
  background: repeating-conic-gradient(color-mix(in srgb, var(--accent) 60%, transparent) 0 10deg, transparent 10deg 20deg);
  -webkit-mask: radial-gradient(closest-side, #000 30%, transparent); mask: radial-gradient(closest-side, #000 30%, transparent); }
.stage img { position: relative; width: 430px; height: 430px; filter: drop-shadow(0 16px 0 rgba(0,0,0,.35)); }
.pills { align-self: stretch; display: flex; flex-wrap: wrap; gap: 14px; justify-content: center; margin-top: 12px; }
.pill { font-size: 36px; line-height: 60px; padding: 0 20px; border-radius: 10px; letter-spacing: 1px; border: 3px solid var(--accent); color: var(--accent); }
.pill.top { background: var(--accent); color: var(--bg); }
.pill.odd { background: #F6ECCF; color: #C8102E; border-color: #F6ECCF; transform: rotate(-2deg); margin: 4px 12px 0; }
.hook { align-self: stretch; text-align: center; font-size: 48px; line-height: 52px; font-weight: 700; margin-top: auto; }

/* Closing */
.closing { align-items: flex-start; }
.closing h1 { font-size: 176px; line-height: 180px; letter-spacing: 2px; margin-top: 30px; }
.closing h1 em { font-style: normal; color: var(--accent); }
.closing .body { font-size: 60px; line-height: 66px; font-weight: 700; margin-top: 30px; }
.closing .follow { font-size: 60px; line-height: 104px; padding: 0 36px; margin-top: 40px; border-radius: 16px; }
.closing .traitor-wrap { align-self: stretch; }
.closing .traitor { height: 250px; }
.closing .traitor h3 { font-size: 76px; line-height: 84px; margin-top: 6px; }
.closing .traitor img { width: 200px; height: 200px; }
`;

const vars = (o) => `style="--bg:${esc(o.bg)};--accent:${esc(o.accent ?? '#FFD23F')}"`;
const img = (name) => `<img src="../../sprites/${spriteSlug(name)}.png" alt="${esc(name)}">`;

const block = (tag, [name, , role, why]) => `<div class="txt">
        <div class="role">${esc(ROLES[role])}</div>
        <${tag}>${esc(name)}</${tag}>
        <div class="why">${esc(why)}</div>
      </div>`;

const card = (m) => `      <div class="card">${img(m[0])}${block('h3', m)}</div>`;

export const coverSlide = (part) => {
  const c = part.cover;
  return `<main class="slide cover" ${vars(c)}>
  <div class="bleed bg"></div>
  <div class="part">Part ${part.n === 2 ? 1 : part.n}</div>
  <h1>${c.lines.map((l) => `<span>${esc(l)}</span>`).join('')}</h1>
  <div class="sub">${esc(c.sub)}</div>
  <div class="stage"><div class="rays"></div>${img(c.pokemon)}</div>
  <div class="pills">
    <div class="pill top">${esc(ROLES.ace)}</div>
    <div class="pill">${esc(ROLES.starter)}</div>
    <div class="pill">${esc(ROLES.legendary)}</div>
    <div class="pill">${esc(ROLES.tank)}</div>
    <div class="pill">${esc(ROLES.wildcard)}</div>
    <div class="pill odd">${esc(ROLES.traitor)}</div>
  </div>
  <div class="hook">${esc(c.hook)}</div>
</main>`;
};

export const itemSlide = (part, it) => {
  const by = Object.fromEntries(it.team.map((m) => [m[2], m]));
  for (const r of Object.keys(ROLES)) if (!by[r]) throw new Error(`${it.file}: no ${r} on the team`);
  return `<main class="slide lineup" ${vars(it)}>
  <div class="bleed bg"></div>
  <div class="head">
    <div class="kicker">${esc(it.kicker)}</div>
    <h1>${esc(it.heading ?? it.label)}</h1>
  </div>
  <div class="ace"><div class="rays"></div>${img(by.ace[0])}${block('h2', by.ace)}</div>
  <div class="row second">
${card(by.starter)}
${card(by.legendary)}
  </div>
  <div class="row third">
${card(by.tank)}
${card(by.wildcard)}
  </div>
  <div class="traitor-wrap"><div class="traitor"><div class="tape"></div>${block('h3', by.traitor)}${img(by.traitor[0])}</div></div>
</main>`;
};

export const closingSlide = (part) => {
  const c = part.closing;
  const words = c.headline.split(' ');
  const last = words.pop();
  return `<main class="slide closing" ${vars(c)}>
  <div class="bleed bg"></div>
  <h1>${esc(words.join(' '))} <em>${esc(last)}</em></h1>
  <div class="body">${esc(c.body)}</div>
  <div class="part follow">${esc(c.follow)}</div>
  <div class="traitor-wrap"><div class="traitor"><div class="tape"></div><div class="txt">
        <div class="role">${esc(ROLES.traitor)}</div>
        <h3>${esc(c.note)}</h3>
      </div>${img(c.pokemon)}</div></div>
</main>`;
};
