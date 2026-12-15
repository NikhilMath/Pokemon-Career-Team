// The "guess" format (Testing / Examples Part 5): a quiz-show look.
//
// A mystery slide shows six Pokémon on dark cards under "Whose team is
// this?", with hint chips and a 3-2-1 countdown; the tag under each Pokémon
// is just "?", on purpose, because the reasons would give the answer away.
// The slide after it (`reveal: true` in the data) is the same team on the
// same cards in the same places, with the answer stamped at the top, the
// hints ticked off and every reason filled in. Both slides are drawn by the
// same function on a fixed layout, so nothing moves between them except
// the colours and the words.
//
// Everything sits on a 828x1360 stage, which is exactly TikTok's safe box;
// only the backgrounds (.bleed) run to the edges.

import { esc, fontLink } from '../common.mjs';
import { spriteSlug } from '../../slides-data.mjs';

export const fonts = fontLink('Bowlby+One');

export const css = `
.slide { background: var(--bg, #2A1458); color: #fff; }
.stage { position: relative; width: 828px; height: 1360px; }
.display { font-family: 'Bowlby One', 'Rubik', sans-serif; font-weight: 400; text-transform: uppercase; }

/* Backgrounds. Quiz night: a spotlight and big faint question marks. */
.bg-quiz { background:
  radial-gradient(ellipse 760px 900px at 486px 980px, rgba(255, 210, 63, .20), transparent 70%),
  radial-gradient(ellipse 900px 700px at 486px 0, #4A1FA0, transparent 75%),
  linear-gradient(#2A1458, #170A36); }
.bg-quiz i { position: absolute; font-family: 'Bowlby One', sans-serif; font-style: normal; color: rgba(255, 255, 255, .055); line-height: 1; }
/* The answer: sea, then sand, with a sun. */
.bg-beach { background: linear-gradient(#18B7CE 0, #0E8FA8 34%, #0B7C96 73.2%, #F0CB80 73.25%, #E3AE5C 100%); }
.bg-beach .sun { position: absolute; left: 700px; top: -150px; width: 620px; height: 620px; border-radius: 50%; background: radial-gradient(circle, rgba(255, 233, 140, .9) 0 34%, rgba(255, 233, 140, .28) 34.5% 62%, rgba(255, 233, 140, .12) 62.5% 100%); }
.bg-beach .foam { position: absolute; left: -40px; right: -40px; top: 1346px; height: 60px; background: radial-gradient(circle at 50% 100%, #F0CB80 0 29px, transparent 30px) 0 0 / 60px 60px repeat-x; border-bottom: 6px solid #F0CB80; }

/* Top line: what round it is, and the part marker on the cover. */
.kicker { position: absolute; left: 0; top: 0; height: 60px; padding: 0 26px; display: flex; align-items: center; border-radius: 30px; background: #FFD23F; color: #1B0B3C; font-weight: 900; font-size: 32px; letter-spacing: 3px; text-transform: uppercase; }
.kicker.right { left: auto; right: 0; background: transparent; color: #FFD23F; border: 4px solid #FFD23F; }

/* The question. */
.question { position: absolute; left: 0; top: 80px; width: 828px; font-size: 104px; line-height: 1.04; white-space: nowrap; color: #fff; text-shadow: 0 8px 0 #12062B; }
.question em { font-style: normal; color: #FFD23F; }

/* The answer, stamped. */
.stamp { position: absolute; left: 74px; top: 74px; width: 680px; height: 240px; display: flex; flex-direction: column; justify-content: center; align-items: center; transform: rotate(-3deg); background: #FFF6DE; border: 10px solid #E8402F; border-radius: 22px; outline: 5px solid #FFF6DE; box-shadow: 0 16px 0 rgba(4, 50, 62, .35); color: #E8402F; font-size: 106px; line-height: .98; letter-spacing: 2px; }

/* Hints. */
/* Same boxes in the same places on both slides: a "?" dot on the question
   turns into a tick on the answer. The dashed line is an outline so it
   takes no room. */
.hints { position: absolute; left: 0; top: 350px; width: 828px; height: 164px; display: flex; flex-wrap: wrap; justify-content: center; align-content: center; gap: 16px 14px; }
.hint { height: 72px; padding: 0 20px 0 14px; display: flex; align-items: center; gap: 10px; border-radius: 36px; outline: 4px dashed rgba(255, 255, 255, .65); outline-offset: -4px; font-weight: 700; font-size: 31px; white-space: nowrap; }
.reveal .hint { outline: 0; background: #06566A; }
.tick { width: 32px; height: 32px; border-radius: 50%; background: #FFD23F; position: relative; flex: none; }
.tick.unknown { display: flex; align-items: center; justify-content: center; font-style: normal; font-weight: 900; font-size: 24px; line-height: 1; color: #1B0B3C; }
.reveal .tick::after { content: ''; position: absolute; left: 11px; top: 5px; width: 8px; height: 16px; border: solid #06566A; border-width: 0 5px 5px 0; transform: rotate(42deg); }

/* The team: three across, two down, the same on both slides. */
.team { position: absolute; left: 0; top: 536px; width: 828px; display: grid; grid-template-columns: repeat(3, 264px); grid-auto-rows: 326px; gap: 22px 18px; }
.cell { position: relative; }
.card { position: absolute; left: 0; top: 0; width: 264px; height: 260px; border-radius: 28px; background: rgba(255, 255, 255, .09); border: 4px solid rgba(255, 210, 63, .85); }
.reveal .card { background: rgba(255, 255, 255, .30); border-color: #fff; }
.cell img { position: absolute; left: 22px; top: 12px; width: 220px; height: 220px; object-fit: contain; filter: drop-shadow(0 10px 8px rgba(0, 0, 0, .35)); }
.tag { position: absolute; left: 12px; top: 232px; width: 240px; height: 88px; display: flex; align-items: center; justify-content: center; text-align: center; border-radius: 18px; font-weight: 900; font-size: 31px; line-height: 1.1; padding: 0 10px; }
.tag.hidden { background: #FFD23F; color: #1B0B3C; font-family: 'Bowlby One', sans-serif; font-weight: 400; font-size: 60px; box-shadow: 0 6px 0 #12062B; }
.tag.reason { background: #fff; color: #0A4A5C; box-shadow: 0 6px 0 rgba(4, 50, 62, .45); }

/* Bottom line: the countdown, or the ask. */
.foot { position: absolute; left: 0; top: 1248px; width: 828px; height: 112px; display: flex; align-items: center; gap: 16px; }
.count { width: 96px; height: 96px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-family: 'Bowlby One', sans-serif; font-size: 58px; flex: none; border: 6px solid #FFD23F; color: #FFD23F; }
.count.c2 { background: rgba(255, 210, 63, .28); }
.count.c1 { background: #FFD23F; color: #1B0B3C; }
.next { margin-left: 10px; font-weight: 900; font-size: 38px; line-height: 1.12; text-wrap: balance; }
.arrow { margin-left: auto; margin-right: 14px; width: 34px; height: 34px; border: solid #FFD23F; border-width: 10px 10px 0 0; transform: rotate(45deg); flex: none; }
.reveal .foot { justify-content: center; }
.ask { height: 88px; padding: 0 34px; display: flex; align-items: center; border-radius: 44px; background: #0A4A5C; color: #fff; font-weight: 900; font-size: 36px; box-shadow: 0 6px 0 rgba(4, 50, 62, .35); }

/* Cover. */
.cover .title { position: absolute; left: 0; top: 82px; width: 828px; font-size: 138px; line-height: 1.1; color: #fff; text-shadow: 0 10px 0 #12062B; }
.cover .title span { display: block; white-space: nowrap; }
/* Room for the accent on the E of Pokémon. */
.cover .title span:nth-child(2) { margin-top: 30px; }
.cover .title span:last-child { color: #FFD23F; }
.cover .ring { position: absolute; left: 134px; top: 590px; width: 560px; height: 560px; border-radius: 50%; background: radial-gradient(circle, rgba(255, 210, 63, .95) 0 58%, rgba(255, 210, 63, .35) 58.5% 100%); }
.cover .mascot { position: absolute; left: 174px; top: 610px; width: 480px; height: 480px; object-fit: contain; filter: drop-shadow(0 16px 10px rgba(0, 0, 0, .4)); }
.cover .q { position: absolute; width: 132px; height: 132px; border-radius: 30px; background: #fff; color: #2A1458; display: flex; align-items: center; justify-content: center; font-size: 96px; box-shadow: 0 10px 0 #12062B; }
.cover .hook { position: absolute; left: 0; top: 1196px; width: 828px; height: 164px; padding: 0 40px; display: flex; align-items: center; justify-content: center; text-align: center; border-radius: 34px; background: #fff; color: #1B0B3C; font-weight: 900; font-size: 46px; line-height: 1.15; box-shadow: 0 10px 0 #12062B; }

/* Closing. */
.closing .title { position: absolute; left: 0; top: 96px; width: 828px; font-size: 124px; line-height: 1; color: #fff; text-shadow: 0 10px 0 #12062B; }
.closing .title em { font-style: normal; color: #FFD23F; }
.closing .row { position: absolute; left: 0; top: 400px; width: 828px; display: grid; grid-template-columns: repeat(3, 264px); gap: 18px; }
.closing .mini { height: 264px; border-radius: 28px; border: 4px solid rgba(255, 210, 63, .85); background: rgba(255, 255, 255, .09); display: flex; align-items: center; justify-content: center; font-size: 170px; color: #FFD23F; text-shadow: 0 8px 0 #12062B; }
.closing .steps { position: absolute; left: 0; top: 716px; width: 828px; display: grid; gap: 26px; }
.closing .step { height: 296px; padding: 0 44px; border-radius: 34px; background: #fff; color: #1B0B3C; display: flex; flex-direction: column; justify-content: center; box-shadow: 0 10px 0 #12062B; }
.closing .step b { font-family: 'Bowlby One', sans-serif; font-weight: 400; text-transform: uppercase; font-size: 92px; line-height: 1.05; color: #5B21D6; }
.closing .step span { font-weight: 700; font-size: 46px; line-height: 1.15; }
.closing .step:last-child { background: #FFD23F; }
`;

const sprite = (name) => `../../sprites/${spriteSlug(name)}.png`;

// The dark quiz background, with question marks scattered behind.
const QUIZ_BG = `<div class="bleed bg-quiz">${[
  [-40, 40, 520, -14], [760, 300, 420, 12], [-70, 900, 460, 10],
  [800, 1040, 520, -10], [240, 1540, 420, 8], [700, 1620, 300, -16],
].map(([x, y, s, r]) => `<i style="left:${x}px;top:${y}px;font-size:${s}px;transform:rotate(${r}deg)">?</i>`).join('')}</div>`;

const BEACH_BG = '<div class="bleed bg-beach"><div class="sun"></div><div class="foam"></div></div>';

export const coverSlide = (part) => {
  const c = part.cover;
  return `<main class="slide cover" style="--bg:${esc(c.bg)}">
  ${QUIZ_BG}
  <div class="stage">
    <div class="kicker">${esc(c.kicker)}</div>
    <div class="kicker right">${esc(c.part)}</div>
    <h1 class="title display">${c.lines.map((l) => `<span>${esc(l)}</span>`).join('')}</h1>
    <div class="ring"></div>
    <img class="mascot" src="${sprite(c.pokemon)}" alt="${esc(c.pokemon)}">
    <div class="q display" style="left:20px;top:640px;transform:rotate(-10deg)">?</div>
    <div class="q display" style="left:676px;top:700px;transform:rotate(9deg)">?</div>
    <div class="q display" style="left:60px;top:980px;transform:rotate(7deg)">?</div>
    <p class="hook">${esc(c.hook)}</p>
  </div>
</main>`;
};

// One function for the question and for the answer, so the team stays put.
export const itemSlide = (part, it) => {
  const reveal = Boolean(it.reveal);
  const head = reveal
    ? `<div class="stamp display">${it.answer.map((l) => `<span>${esc(l)}</span>`).join('')}</div>`
    : `<h1 class="question display">${it.question.map((l, i) => (i ? `<em>${esc(l)}</em>` : esc(l))).join('<br>')}</h1>`;
  const hints = it.hints.map((h) => `<span class="hint">${reveal ? '<i class="tick"></i>' : '<i class="tick unknown">?</i>'}${esc(h)}</span>`).join('');
  const team = it.team.map(([name, , reason]) => `
      <div class="cell">
        <div class="card"></div>
        <img src="${sprite(name)}" alt="${esc(name)}">
        ${reveal ? `<div class="tag reason">${esc(reason)}</div>` : '<div class="tag hidden">?</div>'}
      </div>`).join('');
  const foot = reveal
    ? `<div class="ask">${esc(it.ask)}</div>`
    : `<div class="count c3">3</div><div class="count c2">2</div><div class="count c1">1</div><div class="next">${esc(it.next)}</div><div class="arrow"></div>`;
  return `<main class="slide ${reveal ? 'reveal' : 'mystery'}" style="--bg:${esc(it.bg)}">
  ${reveal ? BEACH_BG : QUIZ_BG}
  <div class="stage">
    <div class="kicker">${esc(it.kicker)}</div>
    ${head}
    <div class="hints">${hints}</div>
    <div class="team">${team}
    </div>
    <div class="foot">${foot}</div>
  </div>
</main>`;
};

export const closingSlide = (part) => {
  const c = part.closing;
  const words = c.headline.split(' ');
  const last = words.pop();
  return `<main class="slide closing" style="--bg:${esc(part.cover.bg)}">
  ${QUIZ_BG}
  <div class="stage">
    <div class="kicker">${esc(c.kicker)}</div>
    <h1 class="title display">${esc(words.join(' '))} <em>${esc(last)}</em></h1>
    <div class="row"><div class="mini display">?</div><div class="mini display">?</div><div class="mini display">?</div></div>
    <div class="steps">${c.steps.map(([b, s]) => `<div class="step"><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('')}</div>
  </div>
</main>`;
};
