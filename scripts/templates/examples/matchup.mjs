// The "matchup" format for the Testing / Examples series: a head-to-head
// that looks like a fight card, not a grid of six. Two sides, each in its
// own color (purple on top, orange below) with a yellow "VS" on the black
// slash between them.
//
// A part in this format has two kinds of slide, set by `kind` in its data:
//   'card'     both sides, each with its name and a team of three, and under
//              each Pokémon a few words on why it is there
//   'verdict'  the three duels as a scoreboard (first against first, and so
//              on), each decided by type advantage, then the score and a
//              winner banner. The loser of a duel is greyed out.
// The reasons are only on the fight card; the verdict's lines are about
// types instead.
//
// The cover shows two blacked-out Pokémon and never names the sides, and
// the closing slide is an empty fight card asking for the next matchup.

import { spriteSlug } from '../../slides-data.mjs';
import { esc, fontLink } from '../common.mjs';

export const fonts = fontLink('Anton');

// The games' type colors, for the type names in a duel's rule.
const TYPE = {
  Normal: '#A8A77A', Fire: '#EE8130', Water: '#6390F0', Electric: '#F7D02C', Grass: '#7AC74C',
  Ice: '#96D9D6', Fighting: '#C22E28', Poison: '#A33EA1', Ground: '#E2BF65', Flying: '#A98FF3',
  Psychic: '#F95587', Bug: '#A6B91A', Rock: '#B6A136', Ghost: '#735797', Dragon: '#6F35FC',
  Dark: '#705746', Steel: '#B7B7CE', Fairy: '#D685AD',
};
const LIGHT_TYPES = ['Electric', 'Ice', 'Ground', 'Steel', 'Normal', 'Grass', 'Bug', 'Fairy'];

const art = (name) => `<img src="../../sprites/${spriteSlug(name)}.png" alt="${esc(name)}">`;

// The two colors split by a black slash, behind every slide.
const backdrop = (extra = '') => `<div class="bleed bg${extra}">
    <div class="half top"></div>
    <div class="half bottom"></div>
    <div class="slash"></div>
  </div>`;

const vsBadge = '<div class="vs"><span>VS</span></div>';

const typeWord = (t) => {
  if (!TYPE[t]) throw new Error(`Unknown type "${t}" in a duel`);
  return `<b class="type" style="background:${TYPE[t]};color:${LIGHT_TYPES.includes(t) ? '#111' : '#fff'}">${esc(t)}</b>`;
};

// One Pokémon on the fight card: art, name plate, and why it is there.
const fighter = ([name, , why]) => {
  if (!why) throw new Error(`${name} needs a reason (the third item in its team entry)`);
  return `      <figure class="fighter">
        <div class="art">${art(name)}</div>
        <figcaption><span class="name">${esc(name)}</span><span class="why">${esc(why)}</span></figcaption>
      </figure>`;
};

const cardSlide = (it) => {
  const [a, b] = it.sides;
  return `<main class="slide mu card">
  ${backdrop()}
  <section class="side a">
    <p class="event">${esc(it.event ?? 'Main event')}</p>
    <h1>${esc(a.name)}</h1>
    <div class="row">
${a.team.map(fighter).join('\n')}
    </div>
  </section>
  ${vsBadge}
  <section class="side b">
    <div class="row">
${b.team.map(fighter).join('\n')}
    </div>
    <h1>${esc(b.name)}</h1>
  </section>
</main>`;
};

// One duel: the two Pokémon either side of the rule that decides it.
const duel = (it, d, i) => {
  const [a, b] = it.sides;
  const corner = (side, mon, won) => `<div class="corner ${side} ${won ? 'won' : 'lost'}">
        <div class="art">${art(mon[0])}</div>
        <span class="name">${esc(mon[0])}</span>
      </div>`;
  return `    <article class="duel win-${d.winner}">
      ${corner('a', a.team[i], d.winner === 'a')}
      <div class="call">
        <p class="round">Round ${i + 1}</p>
        <p class="rule">${typeWord(d.beats[0])}<i>beats</i>${typeWord(d.beats[1])}</p>
        <p class="why">${esc(d.why)}</p>
      </div>
      ${corner('b', b.team[i], d.winner === 'b')}
    </article>`;
};

const verdictSlide = (it) => {
  const [a, b] = it.sides;
  const score = { a: 0, b: 0 };
  for (const d of it.duels) score[d.winner]++;
  if (score.a === score.b) throw new Error('A matchup needs a winner: the duels are tied');
  const w = score.a > score.b ? 'a' : 'b';
  const winner = w === 'a' ? a : b;
  return `<main class="slide mu verdict">
  <div class="bleed bg dark"><div class="half top"></div><div class="half bottom"></div></div>
  <header>
    <p class="event">${esc(a.name)} vs ${esc(b.name)}</p>
    <h1>The verdict</h1>
  </header>
  <section class="duels">
${it.duels.map((d, i) => duel(it, d, i)).join('\n')}
  </section>
  <section class="result win-${w}">
    <div class="score">
      <span class="tile a"><em>${esc(a.short ?? a.name)}</em><strong>${score.a}</strong></span>
      <span class="tile b"><strong>${score.b}</strong><em>${esc(b.short ?? b.name)}</em></span>
    </div>
    <div class="banner">
      <p class="kicker">Winner, ${score[w]} to ${score[w === 'a' ? 'b' : 'a']}</p>
      <p class="champ">${esc(winner.name)}</p>
    </div>
  </section>
</main>`;
};

export const itemSlide = (part, it) => (it.kind === 'verdict' ? verdictSlide(it) : cardSlide(it));

export const coverSlide = (part) => {
  const c = part.cover;
  const [top, bottom] = c.lines ?? ['Your side', 'Their side'];
  const [s1, s2] = c.silhouettes ?? [];
  const shadow = (name) => (name ? `<div class="shadow">${art(name)}<b>?</b></div>` : '');
  return `<main class="slide mu cover">
  ${backdrop()}
  <section class="side a">
    <p class="marks"><span class="part">${esc(c.partLabel ?? `Part ${part.n}`)}</span><span class="event">Pokémon team showdown</span></p>
    <div class="pair">
      <h1>${esc(top).replace(' ', '<br>')}</h1>
      ${shadow(s1)}
    </div>
  </section>
  ${vsBadge}
  <section class="side b">
    <div class="pair">
      ${shadow(s2)}
      <h1>${esc(bottom).replace(' ', '<br>')}</h1>
    </div>
    <p class="hook">${esc(c.hook ?? '')}</p>
  </section>
</main>`;
};

export const closingSlide = (part) => {
  const c = part.closing;
  return `<main class="slide mu closing">
  ${backdrop()}
  <section class="side a">
    <p class="event">Next on the card</p>
    <h1>${esc(c.headline)}</h1>
    <div class="blank"><b>?</b><span>Your pick</span></div>
  </section>
  ${vsBadge}
  <section class="side b">
    <div class="blank"><span>Your pick</span><b>?</b></div>
    <p class="ask">${esc(c.ask ?? 'Comment your matchup')}</p>
    <p class="follow">${esc(c.follow ?? 'Follow for the next fight')}</p>
  </section>
</main>`;
};

export const css = `
.mu {
  --a: #5B21D6; --a2: #2E0F7A;
  --b: #F0471A; --b2: #8F1D05;
  --hi: #FFD60A; --ink: #0B0B12;
  background: var(--ink);
  color: #fff;
  display: flex;
  flex-direction: column;
}
.mu h1, .mu .event, .mu .name, .mu .vs, .mu .part, .mu .round, .mu .rule, .mu .champ,
.mu .kicker, .mu .tile, .mu .ask, .mu .follow, .mu .blank, .mu .shadow b {
  font-family: 'Anton', 'Rubik', sans-serif;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 0.01em;
}

/* The backdrop is positioned, so lift the content above it. */
.mu > :not(.bleed) { position: relative; z-index: 1; }

/* Backdrop: the slash runs through the middle of the safe box (y 840). */
.mu .bg .half { position: absolute; inset: 0; }
.mu .bg .top {
  background:
    radial-gradient(circle, rgba(255,255,255,.13) 3px, transparent 4px) 0 0 / 28px 28px,
    linear-gradient(165deg, var(--a) 20%, var(--a2));
  clip-path: polygon(0 0, 100% 0, 100% 764px, 0 904px);
}
.mu .bg .bottom {
  background:
    radial-gradient(circle, rgba(0,0,0,.16) 3px, transparent 4px) 0 0 / 28px 28px,
    linear-gradient(165deg, var(--b) 35%, var(--b2));
  clip-path: polygon(0 936px, 100% 796px, 100% 100%, 0 100%);
}
.mu .bg .slash {
  position: absolute; inset: 0;
  background: var(--hi);
  clip-path: polygon(0 914px, 100% 774px, 100% 786px, 0 926px);
}

.mu .side { flex: 1 1 0; min-height: 0; display: flex; flex-direction: column; }
.mu .side.b { justify-content: flex-end; }

.mu .event {
  align-self: flex-start;
  font-size: 34px; line-height: 1; letter-spacing: 0.08em;
  background: var(--ink); color: var(--hi);
  padding: 10px 18px 12px;
}

.mu .vs {
  flex: 0 0 150px;
  display: flex; align-items: center; justify-content: center;
}
.mu .vs span {
  width: 210px; height: 150px;
  display: flex; align-items: center; justify-content: center;
  font-size: 118px; line-height: 1; padding-bottom: 6px;
  color: var(--ink); background: var(--hi);
  clip-path: polygon(14% 0, 100% 0, 86% 100%, 0 100%);
}

/* ---------- 02: the fight card ---------- */
.card h1 { font-size: 150px; line-height: 1; white-space: nowrap; text-shadow: 6px 6px 0 var(--ink); }
.card .side.a h1 { margin-top: 10px; }
.card .side.b h1 { text-align: right; margin-top: 18px; }
.card .row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; align-items: start; }
.card .side.a .row { margin-top: 2px; }
.card .fighter { display: flex; flex-direction: column; align-items: center; min-width: 0; }
.card .art { width: 100%; height: 222px; display: flex; align-items: flex-end; justify-content: center; }
.card .art img {
  max-width: 100%; max-height: 100%; object-fit: contain;
  filter: drop-shadow(0 0 0 #fff) drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(8px 10px 0 rgba(0,0,0,.35));
}
.card figcaption { width: 100%; display: flex; flex-direction: column; align-items: center; text-align: center; }
.card .name {
  font-size: 44px; line-height: 1; margin-top: 8px;
  background: var(--ink); padding: 7px 16px 10px;
  clip-path: polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%);
}
.card .why { text-wrap: balance; font-size: 31px; line-height: 1.12; font-weight: 700; margin-top: 8px; height: 70px; text-shadow: 0 2px 0 rgba(0,0,0,.35); }

/* ---------- 03: the verdict ---------- */
.mu .bg.dark .top { clip-path: none; background:
  radial-gradient(circle, rgba(255,255,255,.05) 3px, transparent 4px) 0 0 / 28px 28px,
  linear-gradient(100deg, var(--a2) 0%, var(--ink) 42%, var(--ink) 52%, var(--b2) 100%); }
.mu .bg.dark .bottom { display: none; }
.verdict header { display: flex; flex-direction: column; }
.verdict .event { font-size: 32px; }
.verdict h1 { font-size: 150px; line-height: 1.02; margin-top: 4px; white-space: nowrap; }
.verdict .duels { display: flex; flex-direction: column; gap: 14px; margin-top: 12px; }
.verdict .duel {
  height: 252px;
  display: grid; grid-template-columns: 196px minmax(0, 1fr) 196px; align-items: center;
  background: rgba(255,255,255,.07);
  border: 4px solid rgba(255,255,255,.16);
}
.verdict .duel.win-a { background: linear-gradient(90deg, var(--a) 0%, rgba(91,33,214,.25) 45%, rgba(255,255,255,.05) 75%); border-color: var(--a); }
.verdict .duel.win-b { background: linear-gradient(270deg, var(--b) 0%, rgba(240,71,26,.25) 45%, rgba(255,255,255,.05) 75%); border-color: var(--b); }
.verdict .corner { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; padding: 8px; }
.verdict .corner .art { width: 172px; height: 172px; display: flex; align-items: center; justify-content: center; }
.verdict .corner img { max-width: 100%; max-height: 100%; object-fit: contain; }
.verdict .corner .name { font-size: 34px; line-height: 1; margin-top: 8px; }
.verdict .corner.won img { filter: drop-shadow(0 0 0 #fff) drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff); }
.verdict .corner.lost img { filter: grayscale(1) brightness(.95) contrast(.9); opacity: .8; }
.verdict .corner.lost .name { color: rgba(255,255,255,.6); text-decoration: line-through; text-decoration-thickness: 3px; }
.verdict .call { display: flex; flex-direction: column; align-items: center; text-align: center; padding: 0 6px; }
.verdict .round { font-size: 32px; line-height: 1; color: var(--hi); letter-spacing: 0.1em; }
.verdict .rule { display: flex; align-items: center; justify-content: center; gap: 10px; margin-top: 10px; font-size: 46px; line-height: 1; white-space: nowrap; }
.verdict .rule .type { font-weight: 400; padding: 6px 12px 9px; }
.verdict .rule i { font-style: normal; font-size: 32px; }
.verdict .call .why { text-wrap: balance; font-size: 30px; line-height: 1.15; font-weight: 500; margin-top: 12px; }

.verdict .result { flex: 1; display: flex; flex-direction: column; margin-top: 14px; min-height: 0; }
.verdict .score { display: grid; grid-template-columns: 1fr 1fr; }
.verdict .tile { display: flex; align-items: center; justify-content: space-between; height: 112px; padding: 0 26px; }
.verdict .tile.a { background: var(--a); }
.verdict .tile.b { background: var(--b); }
.verdict .tile em { font-style: normal; font-size: 60px; line-height: 1; }
.verdict .tile strong { font-weight: 400; font-size: 96px; line-height: 1; }
.verdict .win-b .tile.a, .verdict .win-a .tile.b { filter: saturate(.55) brightness(.6); }
.verdict .banner {
  flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center;
  background: var(--hi); color: var(--ink);
}
.verdict .kicker { font-size: 38px; line-height: 1; letter-spacing: 0.1em; }
.verdict .champ { font-size: 132px; line-height: 1.02; white-space: nowrap; }

/* ---------- 01: the cover ---------- */
.cover .marks { display: flex; align-items: stretch; gap: 0; }
.cover .part { font-size: 40px; line-height: 1; background: var(--hi); color: var(--ink); padding: 10px 18px 12px; }
.cover .event { font-size: 40px; }
.cover .pair { flex: 1; display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 0; }
.cover h1 { font-size: 196px; line-height: .98; text-shadow: 8px 8px 0 var(--ink); }
.cover .side.b h1 { text-align: right; }
.cover .shadow { position: relative; width: 370px; height: 370px; flex: 0 0 370px; display: flex; align-items: center; justify-content: center; }
.cover .shadow img { max-width: 100%; max-height: 100%; object-fit: contain; filter: brightness(0) drop-shadow(0 0 0 var(--hi)) ; opacity: .92; }
.cover .side.b .shadow img { transform: scaleX(-1); }
.cover .shadow b { position: absolute; font-size: 170px; line-height: 1; color: var(--hi); }
.cover .hook {
  font-size: 44px; line-height: 1.15; font-weight: 700;
  background: var(--ink); padding: 22px 28px 24px;
  border-left: 14px solid var(--hi);
}

/* ---------- closing ---------- */
.closing h1 { font-size: 106px; line-height: 1.02; margin-top: 12px; white-space: nowrap; text-shadow: 6px 6px 0 var(--ink); }
.closing .blank {
  flex: 1; margin: 22px 0; min-height: 0;
  display: flex; align-items: center; justify-content: space-between; padding: 0 44px;
  border: 8px dashed rgba(255,255,255,.85);
  background: rgba(0,0,0,.22);
}
.closing .blank b { font-weight: 400; font-size: 230px; line-height: 1; color: var(--hi); }
.closing .blank span { font-size: 96px; line-height: 1; }
.closing .side.b .blank { margin-top: 30px; }
.closing .ask { font-size: 80px; line-height: 1.02; white-space: nowrap; text-shadow: 5px 5px 0 var(--ink); }
.closing .follow {
  font-size: 66px; line-height: 1; margin-top: 16px;
  background: var(--hi); color: var(--ink); padding: 20px 26px 24px; text-align: center;
}
`;
