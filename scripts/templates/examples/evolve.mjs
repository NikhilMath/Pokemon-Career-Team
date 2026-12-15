// The "evolve" format (Testing / Examples Part 5): one partner Pokémon that
// grows up with you, instead of a team of six.
//
// A slide is one subject ("Going to the gym") and one evolution line of
// three stages, stacked down the slide and getting bigger each time: the
// art sits in a glowing "it's evolving" burst, alternating left and right,
// next to a stage label (Day one / Six months in / Five years in), the
// Pokémon's name, a level with an XP bar that fills up, and a one-line
// caption, which is that Pokémon's reason for being there. An arrow between
// two stages says what happened in between.
//
// The look is a game's evolution screen: a dark background, chunky Bungee
// titles and one loud accent colour per slide (part data: bg, bg2, accent,
// ink). Everything sits inside TikTok's safe box; only the background
// (.bleed) runs to the edges.

import { esc, fontLink } from '../common.mjs';
import { spriteSlug } from '../../slides-data.mjs';

export const fonts = fontLink('Bungee');

export const css = `
.slide {
  color: #fff;
  background: linear-gradient(180deg, var(--bg) 0%, var(--bg2) 100%);
  display: flex; flex-direction: column;
}
.bleed.grid {
  background-image:
    linear-gradient(rgba(255,255,255,.05) 2px, transparent 2px),
    linear-gradient(90deg, rgba(255,255,255,.05) 2px, transparent 2px);
  background-size: 90px 90px;
}
.bleed.shine { background: radial-gradient(900px 700px at 45% 8%, rgba(255,255,255,.16), transparent 70%); }
.display { font-family: 'Bungee', 'Rubik', sans-serif; font-weight: 400; text-transform: uppercase; }

/* The burst behind a Pokémon: rays and a soft glow. */
.art { position: relative; flex: none; display: grid; place-items: center; }
.art .burst {
  position: absolute; inset: 0; border-radius: 50%;
  background:
    radial-gradient(closest-side, rgba(255,255,255,.95) 0%, rgba(255,255,255,.35) 45%, transparent 72%),
    repeating-conic-gradient(from 0deg, var(--accent) 0deg 9deg, transparent 9deg 22.5deg);
  -webkit-mask: radial-gradient(closest-side, #000 60%, transparent 100%);
          mask: radial-gradient(closest-side, #000 60%, transparent 100%);
  opacity: .9;
}
.art img { position: absolute; left: 6%; top: 6%; width: 88%; height: 88%; object-fit: contain; filter: drop-shadow(0 10px 0 rgba(0,0,0,.28)); }

.pill {
  display: inline-block; align-self: flex-start;
  background: var(--accent); color: var(--ink);
  border-radius: 999px; padding: 10px 28px 8px;
  font-size: 32px; line-height: 1.1; letter-spacing: .02em;
}

/* ---- A subject slide ---- */
.evo header { flex: none; }
.evo .kicker { font-size: 30px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--accent); }
.evo h1 { font-size: 76px; line-height: 1.02; margin-top: 8px; text-shadow: 0 6px 0 rgba(0,0,0,.3); }
.stages { flex: 1; min-height: 0; display: flex; flex-direction: column; margin-top: 18px; }
.stage {
  flex: none; display: flex; align-items: center; gap: 24px;
  background: rgba(255,255,255,.09); border: 3px solid rgba(255,255,255,.2);
  border-radius: 40px; padding: 14px 26px;
}
.stage.flip { flex-direction: row-reverse; }
.stage.s1 { height: 288px; } .stage.s1 .art { width: 252px; height: 252px; }
.stage.s2 { height: 330px; } .stage.s2 .art { width: 298px; height: 298px; }
.stage.s3 { height: 392px; border-color: var(--accent); background: rgba(255,255,255,.14); }
.stage.s3 .art { width: 352px; height: 352px; }
.stage .txt { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.stage .pill { font-size: 28px; padding: 8px 22px 6px; }
.stage .name { font-size: 50px; font-weight: 900; line-height: 1.05; margin-top: 10px; }
.stage .lvl { display: flex; align-items: center; gap: 14px; margin-top: 6px; }
.stage .lvl b { font-size: 32px; color: var(--accent); white-space: nowrap; }
.stage .xp { flex: 1; height: 16px; border-radius: 8px; background: rgba(0,0,0,.4); overflow: hidden; }
.stage .xp i { display: block; height: 100%; background: var(--accent); border-radius: 8px; }
.stage .why { font-size: 34px; font-weight: 500; line-height: 1.18; margin-top: 10px; text-wrap: balance; }
.arrow { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; gap: 16px; }
.arrow svg { width: 46px; height: 46px; flex: none; }
.arrow span { font-size: 30px; font-weight: 700; font-style: italic; color: var(--accent); }

/* ---- Cover ---- */
.cover .top { display: flex; align-items: center; gap: 22px; flex: none; }
.cover .top .kicker { font-size: 32px; font-weight: 700; letter-spacing: .04em; }
.cover h1 { font-size: 146px; line-height: .94; margin-top: 28px; text-shadow: 0 9px 0 rgba(0,0,0,.35); flex: none; }
.cover h1 .hot { color: var(--accent); }
.cover .line { flex: 1; min-height: 0; display: flex; align-items: flex-end; justify-content: space-between; padding-bottom: 6px; }
.cover .step { display: flex; flex-direction: column; align-items: center; gap: 6px; }
.cover .step b { font-size: 30px; color: var(--accent); }
.cover .step.c1 .art { width: 170px; height: 170px; }
.cover .step.c2 .art { width: 240px; height: 240px; }
.cover .step.c3 .art { width: 310px; height: 310px; }
.cover .go { width: 44px; height: 44px; flex: none; margin-bottom: 80px; }
.cover .hook {
  flex: none; margin-top: 22px; background: var(--accent); color: var(--ink);
  border-radius: 32px; padding: 26px 34px; font-size: 44px; font-weight: 900; line-height: 1.12; text-wrap: balance;
}

.cover .say {
  flex: none; margin-top: 30px; align-self: flex-start;
  border: 4px solid #fff; border-radius: 18px; background: rgba(0,0,0,.35);
  padding: 16px 26px; font-size: 36px; font-weight: 700;
}
/* ---- Closing ---- */
.closing { justify-content: center; }
.closing h1 { font-size: 150px; line-height: .98; margin-top: 30px; text-shadow: 0 9px 0 rgba(0,0,0,.35); }
.closing .eggs { display: flex; align-items: center; gap: 18px; margin-top: 56px; }
.closing .egg { position: relative; display: grid; place-items: center; flex: none; }
.closing .egg .burst { position: absolute; inset: 0; border-radius: 50%;
  background: radial-gradient(closest-side, rgba(255,255,255,.95) 0%, rgba(255,255,255,.35) 45%, transparent 72%),
    repeating-conic-gradient(from 0deg, var(--accent) 0deg 9deg, transparent 9deg 22.5deg);
  -webkit-mask: radial-gradient(closest-side, #000 60%, transparent 100%); mask: radial-gradient(closest-side, #000 60%, transparent 100%); }
.closing .egg span { position: relative; color: var(--ink); line-height: 1; }
.closing .e1 { width: 150px; height: 150px; } .closing .e1 span { font-size: 70px; }
.closing .e2 { width: 210px; height: 210px; } .closing .e2 span { font-size: 100px; }
.closing .e3 { width: 290px; height: 290px; } .closing .e3 span { font-size: 140px; }
.closing .go { width: 44px; height: 44px; flex: none; }
.closing .ask { font-size: 44px; font-weight: 700; line-height: 1.2; margin-top: 56px; text-wrap: balance; }
.closing .follow { margin-top: 44px; font-size: 44px; padding: 20px 40px 16px; }
`;

const vars = (o) => `--bg:${o.bg};--bg2:${o.bg2 ?? o.bg};--accent:${o.accent ?? '#FFD23F'};--ink:${o.ink ?? '#111'}`;
const backdrop = '<div class="bleed grid"></div><div class="bleed shine"></div>';
const art = (name) => `<div class="art"><div class="burst"></div><img src="../../sprites/${spriteSlug(name)}.png" alt="${esc(name)}"></div>`;
// The evolution arrow: `turn` 0 points down, -90 points right.
const chevrons = (cls, turn = 0) => `<svg class="${cls}" viewBox="0 0 48 48" aria-hidden="true"><g transform="rotate(${turn} 24 24)" fill="none" stroke="var(--accent)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 8l16 13L40 8"/><path d="M8 27l16 13 16-13"/></g></svg>`;

export const coverSlide = (part) => {
  const c = part.cover;
  const steps = c.line.map(([name, lv], i) => `<div class="step c${i + 1}">${art(name)}<b class="display">${esc(lv)}</b></div>`);
  return `<main class="slide cover" style="${vars(c)}">
  ${backdrop}
  <div class="top"><span class="pill display">${esc(c.part)}</span><span class="kicker">${esc(c.kicker)}</span></div>
  <h1 class="display">${c.lines.map((l, i) => `<span${i === 2 ? ' class="hot"' : ''}>${esc(l)}</span>`).join('<br>')}</h1>
  <p class="say">${esc(c.say)}</p>
  <div class="line">${steps.join(chevrons('go', -90))}</div>
  <p class="hook">${esc(c.hook)}</p>
</main>`;
};

export const itemSlide = (part, it) => {
  const top = Math.max(...it.team.map((m) => m[3]));
  const rows = it.team.map(([name, , stage, level, why, before], i) => `${before ? `<div class="arrow">${chevrons('')}<span>${esc(before)}</span></div>` : ''}
    <section class="stage s${i + 1}${i % 2 ? ' flip' : ''}">
      ${art(name)}
      <div class="txt">
        <span class="pill display">${esc(stage)}</span>
        <p class="name">${esc(name)}</p>
        <p class="lvl"><b class="display">Lv. ${esc(level)}</b><span class="xp"><i style="width:${Math.round((level / top) * 100)}%"></i></span></p>
        <p class="why">${esc(why)}</p>
      </div>
    </section>`);
  return `<main class="slide evo" style="${vars(it)}">
  ${backdrop}
  <header>
    <p class="kicker">Your partner evolves</p>
    <h1 class="display">${esc(it.subject ?? it.label)}</h1>
  </header>
  <div class="stages">
    ${rows.join('\n    ')}
  </div>
</main>`;
};

export const closingSlide = (part) => {
  const c = part.closing;
  return `<main class="slide closing" style="${vars({ bg: '#1B1464', ...c })}">
  ${backdrop}
  <span class="pill display">${esc(c.kicker)}</span>
  <h1 class="display">${esc(c.headline)}</h1>
  <div class="eggs">
    <div class="egg e1"><div class="burst"></div><span class="display">?</span></div>${chevrons('go', -90)}
    <div class="egg e2"><div class="burst"></div><span class="display">?</span></div>${chevrons('go', -90)}
    <div class="egg e3"><div class="burst"></div><span class="display">?</span></div>
  </div>
  <p class="ask">${esc(c.ask)}</p>
  <span class="pill display follow">${esc(c.follow)}</span>
</main>`;
};
