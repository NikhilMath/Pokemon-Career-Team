// Clearer and Clearer: one animated page per part. The page traces the
// sprite and animates it itself (slides/guess.js); `npm run export` records
// it to MP4.

import { esc, FONT_LINKS, fontLink } from './common.mjs';
import { spriteSlug } from '../slides-data.mjs';

export const LEVEL_COLORS = { Easy: '#4ade80', Medium: '#facc15', Hard: '#fb923c', Expert: '#f43f5e' };

export function videoPage(part) {
  const cfg = {
    sprite: `../../sprites/${spriteSlug(part.pokemon)}.png`,
    color: part.color,
    points: part.points,
    duration: part.duration,
  };
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=1080">
<title>Guess the Pokémon</title>
${FONT_LINKS}${fontLink('Orbitron:wght@700;900')}
<link rel="stylesheet" href="guess.css">
</head>
<body style="--line:${part.color};--level:${LEVEL_COLORS[part.level]}">
<div class="slide">
  <div class="bleed bg"></div>
  <div class="corner tl"></div><div class="corner tr"></div><div class="corner bl"></div><div class="corner br"></div>
  <canvas id="draw" width="1080" height="1920"></canvas>
  <h1 class="title">GUESS THE<br>POKÉMON</h1>
  <div class="level"><span>LEVEL: ${esc(part.level.toUpperCase())}</span></div>
  <div class="meter">
    <div class="stat"><b id="points">0</b><span>POINTS</span></div>
    <div class="stat"><b id="pct">0.0%</b><span id="pass">PASS 1</span></div>
  </div>
  <div id="count">3</div>
  <div id="answer"><small>IT'S</small>${esc(part.pokemon.toUpperCase())}</div>
  <p class="ask">Comment your guess</p>
  <p id="after">Did you get it? Follow for the next one</p>
</div>
<script>window.GUESS = ${JSON.stringify(cfg)};</script>
<script src="guess.js"></script>
<script>
(async () => {
  await document.fonts.ready;
  await Guess.setup();
  if (location.search.includes('export')) Guess.render(0); else Guess.play();
})();
</script>
</body>
</html>
`;
}

export const assets = () => ['slides/guess.js'];
export const siteCredits = () => '';
