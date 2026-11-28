// Pieces every slide template shares.

import { spriteSlug } from '../slides-data.mjs';

export const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

export const FONT_LINKS = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Rubik:wght@500;700;900&display=swap" rel="stylesheet">`;

// One 1080x1920 slide. Each part's folder has its own slides.css. `head`
// adds anything else a series needs, like an extra display font.
export const slidePage = (title, body, head = '') => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=1080">
<title>${esc(title)}</title>
${FONT_LINKS}${head}
<link rel="stylesheet" href="slides.css">
</head>
<body>
${body}
</body>
</html>
`;

// Just the Pokémon, no name or type badges: the art gets the whole cell.
export const member = ([name]) => `    <div class="mon"><img src="../../sprites/${spriteSlug(name)}.png" alt="${esc(name)}" onerror="this.parentElement.classList.add('missing');this.remove()"></div>`;

// A Google Font for a series' display type (Rubik is always loaded).
export const fontLink = (family) => `\n<link href="https://fonts.googleapis.com/css2?family=${family}&display=swap" rel="stylesheet">`;
