// The "card" format of the Testing / Examples series: every slide is one
// collectible trainer card that fills TikTok's safe box (828x1360), sitting
// on a dark table. The data is in scripts/examples/part-4.mjs.
//
// What is on a card, top to bottom:
//   a bar with the ID number and a joke meter, the trainer class in big
//   condensed type, a holographic picture window with the partner Pokémon
//   (the first of the team) and why it is there, the other five Pokémon as
//   rows with a reason each (like a card's attacks), the signature move
//   with a power number, then weakness, catch rate and a badge, and one
//   italic line of flavor text.
//
// The foil is all CSS: a rainbow conic gradient is the card's border, and
// the picture window is rainbow gradients under thin white stripes. The
// badges are small SVGs drawn here (badge.shape picks one).
//
// The cover shows a face-down card with a question mark, so it gives
// nothing away; the closing slide shows an empty slot for the viewer's card.

import { esc, fontLink } from '../common.mjs';
import { spriteSlug } from '../../slides-data.mjs';

export const fonts = fontLink('Big+Shoulders+Display:wght@800;900&family=Chakra+Petch:wght@600;700');

const FOIL = 'conic-gradient(from 200deg at 50% 50%, #F9A8D4, #FDE68A, #A7F3D0, #93C5FD, #C4B5FD, #F9A8D4, #FDE68A, #A7F3D0, #93C5FD, #C4B5FD, #F9A8D4)';
const HOLO = `repeating-linear-gradient(115deg, rgba(255,255,255,.55) 0 3px, rgba(255,255,255,0) 3px 22px),
    radial-gradient(circle at 18% 22%, rgba(255,255,255,.9) 0 60px, rgba(255,255,255,0) 220px),
    linear-gradient(125deg, #F9A8D4 0%, #FDE68A 22%, #A7F3D0 44%, #93C5FD 66%, #C4B5FD 84%, #F9A8D4 100%)`;

export const css = `
.slide { background: linear-gradient(180deg, var(--bg), var(--bg2)); color: #1B1730; }
.table { background:
    radial-gradient(ellipse 900px 700px at 45% 40%, rgba(255,255,255,.16), rgba(255,255,255,0) 70%),
    repeating-linear-gradient(45deg, rgba(255,255,255,.035) 0 2px, rgba(255,255,255,0) 2px 26px),
    repeating-linear-gradient(-45deg, rgba(255,255,255,.035) 0 2px, rgba(255,255,255,0) 2px 26px); }

/* The card: a foil border around cream card stock. */
.tc { width: 100%; height: 100%; padding: 14px; border-radius: 46px; background: ${FOIL};
  box-shadow: 0 30px 60px rgba(0,0,0,.55), inset 0 0 0 2px rgba(255,255,255,.7); }
.tc-in { height: 100%; border-radius: 34px; background: linear-gradient(170deg, #FFFDF6, #F3ECDA);
  box-shadow: inset 0 0 0 3px rgba(27,23,48,.85); padding: 18px 28px 16px;
  display: flex; flex-direction: column; gap: 10px; overflow: hidden; }
.lab { font-family: 'Chakra Petch', sans-serif; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; }

.tc-top { display: flex; justify-content: space-between; align-items: center; font-size: 30px; color: var(--accent); }
.tc-top b { background: var(--accent); color: #fff; padding: 2px 14px 3px; border-radius: 10px; margin-left: 10px; }

.tc-title { display: flex; flex-direction: column; }
.tc-title .lab { font-size: 30px; color: #6B6580; }
.tc-title h1 { font-family: 'Big Shoulders Display', sans-serif; font-weight: 900; text-transform: uppercase;
  font-size: var(--size, 124px); line-height: .9; letter-spacing: .005em; white-space: nowrap; }

/* The picture window. */
.tc-art { position: relative; flex: 1 1 0; min-height: 0; border-radius: 18px; background: ${HOLO};
  box-shadow: inset 0 0 0 4px var(--accent), inset 0 0 0 8px rgba(255,255,255,.75); overflow: hidden; }
.tc-art img { position: absolute; left: 50%; top: 8px; height: calc(100% - 80px); transform: translateX(-50%);
  filter: drop-shadow(0 10px 0 rgba(27,23,48,.18)); }
.tc-art .no { position: absolute; right: 22px; top: 6px; font-family: 'Big Shoulders Display', sans-serif; font-weight: 900; font-size: 64px; color: rgba(27,23,48,.3); }
.tc-art .tag { position: absolute; left: 4px; top: 4px; background: var(--accent); color: #fff; font-size: 30px; padding: 4px 18px 6px 16px; border-radius: 14px 0 18px 0; }
.tc-art figcaption { position: absolute; left: 4px; right: 4px; bottom: 4px; height: 68px; background: rgba(27,23,48,.92); color: #fff;
  border-radius: 0 0 14px 14px; display: flex; align-items: center; gap: 16px; padding: 0 20px; font-size: 33px; font-weight: 500; white-space: nowrap; }
.tc-art figcaption .lab { color: #FDE68A; font-size: 32px; }

/* The other five, as rows. */
.tc-team { list-style: none; display: flex; flex-direction: column; }
.tc-team li { display: flex; align-items: center; gap: 18px; height: 76px; border-bottom: 2px solid rgba(27,23,48,.16); }
.tc-team li:first-child { border-top: 2px solid rgba(27,23,48,.16); }
.tc-team .chip { flex: none; width: 70px; height: 70px; border-radius: 50%; background: ${HOLO}; box-shadow: inset 0 0 0 3px var(--accent); display: grid; place-items: center; }
.tc-team img { width: 66px; height: 66px; object-fit: contain; }
.tc-team .who { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
.tc-team .lab { font-size: 30px; line-height: 1.05; color: var(--accent); }
.tc-team .why { font-size: 34px; line-height: 1.1; font-weight: 500; white-space: nowrap; }
.tc-team .no { flex: none; font-family: 'Big Shoulders Display', sans-serif; font-weight: 900; font-size: 56px; color: rgba(27,23,48,.16); }

/* Signature move. */
.tc-move { display: flex; align-items: center; gap: 18px; background: var(--accent); color: #fff; border-radius: 16px; padding: 10px 22px 12px; }
.tc-move .txt { flex: 1; min-width: 0; }
.tc-move .lab { font-size: 30px; color: #FDE68A; }
.tc-move .lab span { color: #fff; }
.tc-move p { font-size: 32px; line-height: 1.15; font-weight: 500; white-space: nowrap; }
.tc-move .pow { flex: none; font-family: 'Big Shoulders Display', sans-serif; font-weight: 900; font-size: 92px; line-height: 1; }

/* Weakness, catch rate, badge. */
.tc-stats { display: grid; grid-template-columns: 1fr 270px; grid-template-rows: 1fr 1fr; gap: 10px 12px; }
.tc-stats > div { border: 3px solid rgba(27,23,48,.85); border-radius: 16px; padding: 6px 16px 9px; background: rgba(255,255,255,.6); }
.tc-stats .lab { display: block; font-size: 30px; line-height: 1.15; color: var(--accent); }
.tc-stats p { font-size: 32px; line-height: 1.15; font-weight: 700; white-space: nowrap; }
.tc-stats .catch { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.tc-stats .catch p { font-size: 30px; font-weight: 500; }
.tc-stats .big { flex: none; font-family: 'Big Shoulders Display', sans-serif; font-weight: 900; font-size: 78px; line-height: .9; }
.tc-stats .badge { grid-column: 2; grid-row: 1 / 3; padding: 8px 6px 10px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; background: ${HOLO}; text-align: center; }
.tc-stats .badge svg { width: 104px; height: 104px; display: block; }
.tc-stats .badge p { font-size: 30px; line-height: 1.05; white-space: normal; }

.tc-foot { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; }
.tc-foot i { font-size: 30px; color: #4A4560; white-space: nowrap; }

/* Cover: a face-down card. */
.cover, .closing { color: #fff; display: flex; flex-direction: column; }
.cv-top { display: flex; align-items: center; gap: 18px; font-size: 34px; color: #FDE68A; }
.cv-top b { background: ${FOIL}; color: #1B1730; padding: 6px 20px 8px; border-radius: 12px; }
.cover h1 { margin-top: 26px; font-family: 'Big Shoulders Display', sans-serif; font-weight: 900; text-transform: uppercase; font-size: 140px; line-height: .88; }
.cover h1 span { display: block; white-space: nowrap; }
.cover h1 span:last-child { background: linear-gradient(100deg, #F9A8D4, #FDE68A 30%, #A7F3D0 55%, #93C5FD 80%, #C4B5FD); -webkit-background-clip: text; background-clip: text; color: transparent; }
.cv-stage { flex: 1; min-height: 0; display: grid; place-items: center; }
.mystery { width: 520px; height: 720px; padding: 12px; border-radius: 36px; background: ${FOIL}; transform: rotate(-5deg); box-shadow: 0 30px 60px rgba(0,0,0,.6); }
.mystery-in { height: 100%; border-radius: 26px; background: ${HOLO}; box-shadow: inset 0 0 0 3px rgba(27,23,48,.85); display: flex; flex-direction: column; align-items: center; padding: 22px 26px; gap: 12px; color: #1B1730; }
.mystery .lab { font-size: 30px; align-self: stretch; display: flex; justify-content: space-between; }
.mystery .q { flex: 1; display: grid; place-items: center; font-family: 'Big Shoulders Display', sans-serif; font-weight: 900; font-size: 430px; line-height: .8; color: #1B1730; }
.mystery .bar { align-self: stretch; height: 30px; border-radius: 8px; background: rgba(27,23,48,.88); }
.mystery .bar.s { width: 62%; align-self: flex-start; }
.cv-hook { font-size: 44px; white-space: nowrap; line-height: 1.2; font-weight: 700; }

/* Closing: an empty slot for your card. */
.closing h1 { font-family: 'Big Shoulders Display', sans-serif; font-weight: 900; text-transform: uppercase; font-size: 158px; line-height: .88; }
.closing h1 span { display: block; white-space: nowrap; }
.slot { width: 460px; height: 620px; border-radius: 36px; border: 6px dashed rgba(255,255,255,.7); transform: rotate(4deg); display: grid; place-items: center; text-align: center; font-size: 58px; line-height: 1.1; color: #FDE68A; background: rgba(255,255,255,.06); padding: 30px; }
.cl-lines { font-size: 52px; line-height: 1.15; font-weight: 700; }
.cl-follow { margin-top: 26px; align-self: flex-start; background: ${FOIL}; color: #1B1730; font-size: 48px; padding: 12px 34px 16px; border-radius: 18px; }
`;

const vars = (o) => `--bg:${o.bg};--bg2:${o.bg2 ?? o.bg};${o.accent ? `--accent:${o.accent};` : ''}${o.size ? `--size:${o.size}px;` : ''}`;
const sprite = (name) => `<img src="../../sprites/${spriteSlug(name)}.png" alt="${esc(name)}">`;

// A badge: a metal shape with a symbol cut into it.
const BADGES = {
  moon: `<polygon points="50,4 90,27 90,73 50,96 10,73 10,27" fill="url(#m)" stroke="#1B1730" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="50,15 80,32 80,68 50,85 20,68 20,32" fill="none" stroke="rgba(255,255,255,.8)" stroke-width="2"/>
    <path d="M60 28a24 24 0 1 0 12 38a19 19 0 0 1-12-38z" fill="#1B1730"/>`,
  spiral: `<circle cx="50" cy="50" r="45" fill="url(#m)" stroke="#1B1730" stroke-width="4"/>
    <circle cx="50" cy="50" r="36" fill="none" stroke="rgba(255,255,255,.8)" stroke-width="2"/>
    <path d="M50 50c0-5 7-5 7 1c0 8-13 9-14-1c-1-12 19-15 22 0c2 16-25 20-30 1c-3-15 13-25 26-22" fill="none" stroke="#1B1730" stroke-width="5.5" stroke-linecap="round"/>`,
};
const badge = (b) => `<svg viewBox="0 0 100 100" role="img" aria-label="${esc(b.name)}"><defs><linearGradient id="m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF6C9"/><stop offset=".45" stop-color="#E8B93C"/><stop offset=".6" stop-color="#FFF1A8"/><stop offset="1" stop-color="#B9831B"/></linearGradient></defs>${BADGES[b.shape] ?? BADGES.moon}</svg>`;

export const coverSlide = (part) => {
  const c = part.cover;
  return `<main class="slide cover" style="${vars(c)}">
  <div class="bleed table"></div>
  <p class="cv-top lab"><b>${esc(c.part)}</b><span>${esc(c.kicker)}</span></p>
  <h1>${c.lines.map((l) => `<span>${esc(l)}</span>`).join('')}</h1>
  <div class="cv-stage">
    <div class="mystery"><div class="mystery-in">
      <p class="lab"><span>Trainer class</span><span>No. ????</span></p>
      <p class="q">?</p>
      <span class="bar"></span><span class="bar s"></span>
    </div></div>
  </div>
  <p class="cv-hook">${esc(c.hook)}</p>
</main>`;
};

export const itemSlide = (part, it) => {
  const [[partner, , why], ...rest] = it.team;
  return `<main class="slide" style="${vars(it)}">
  <div class="bleed table"></div>
  <article class="tc"><div class="tc-in">
    <p class="tc-top lab"><span>Card No. ${esc(it.id)}</span><span>${esc(it.meter[0])}<b>${esc(it.meter[1])}</b></span></p>
    <div class="tc-title"><p class="lab">Trainer class</p><h1>${esc(it.klass)}</h1></div>
    <figure class="tc-art">
      ${sprite(partner)}
      <span class="tag lab">Partner</span><span class="no">01</span>
      <figcaption><span class="lab">${esc(partner)}</span><span>${esc(why)}</span></figcaption>
    </figure>
    <ul class="tc-team">
${rest.map(([name, , reason], i) => `      <li><span class="chip">${sprite(name)}</span><span class="who"><span class="lab">${esc(name)}</span><span class="why">${esc(reason)}</span></span><span class="no">0${i + 2}</span></li>`).join('\n')}
    </ul>
    <div class="tc-move"><div class="txt"><p class="lab">Signature move: <span>${esc(it.move.name)}</span></p><p>${esc(it.move.text)}</p></div><span class="pow">${esc(it.move.power)}</span></div>
    <div class="tc-stats">
      <div><span class="lab">Weakness</span><p>${esc(it.weakness)}</p></div>
      <div class="catch"><div><span class="lab">Catch rate</span><p>${esc(it.catchRate.note)}</p></div><span class="big">${esc(it.catchRate.value)}</span></div>
      <div class="badge">${badge(it.badge)}<p>${it.badge.name.split(' Badge').map(esc).join('<br>Badge')}</p></div>
    </div>
    <p class="tc-foot"><i>${esc(it.flavor)}</i></p>
  </div></article>
</main>`;
};

export const closingSlide = (part) => {
  const c = part.closing;
  return `<main class="slide closing" style="${vars(c)}">
  <div class="bleed table"></div>
  <h1>${c.headline.split(' ').reduce((a, w, i, all) => (i < Math.ceil(all.length / 2) ? [`${a[0]} ${w}`.trim(), a[1]] : [a[0], `${a[1]} ${w}`.trim()]), ['', '']).map((l) => `<span>${esc(l)}</span>`).join('')}</h1>
  <div class="cv-stage"><div class="slot lab">${esc(c.slot)}</div></div>
  <p class="cl-lines">${c.lines.map(esc).join('<br>')}</p>
  <p class="cl-follow lab">${esc(c.follow)}</p>
</main>`;
};
