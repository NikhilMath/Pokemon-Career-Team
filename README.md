# Pokémon Career Team

A TikTok photo-slideshow series: "Your Pokémon team based on your job", released in parts. Each part is a cover, six jobs and a closing slide, built as HTML and exported to 1080×1920 PNGs. Sprites and type data come from [PokéAPI](https://pokeapi.co).

**Website:** https://nikhilmath.github.io/Pokemon-Career-Team/. Every part stays listed down the left side with the jobs it covered. Pick one to swipe through its slides, download them one at a time or all at once as a `.zip`, and copy the TikTok title and description that went with it.

| Part | Jobs |
| --- | --- |
| 1 | IT Worker, Nurse, Teacher, Chef, Construction Worker, Office Worker |
| 2 | 911 Dispatcher, Ranch Worker, Barista, Electrician, Flight Attendant, Lifeguard |

Careers never repeat: `npm run build` stops if a job title from an earlier part comes back.

## Layout

| Path | What it is |
| --- | --- |
| `scripts/parts/part-<n>.mjs` | One part's content: jobs, teams, colors, cover, closing text and its TikTok title and description |
| `scripts/slides-data.mjs` | The list of parts, plus shared type colors and icons |
| `slides/part-<n>/*.html` | One HTML file per slide (generated; all parts share `slides/slides.css`) |
| `export/part-<n>/*.png` | The 1080×1920 PNGs to post, plus `pokemon-team-part-<n>.zip` |
| `sprites/*.png` | PokéAPI artwork, one per Pokémon (`porygon-z.png`, `sirfetchd.png`, …) |
| `photos/part-<n>/*.jpg` | Three real-life photos per job from [Pexels](https://www.pexels.com) (free to use), shown under each team |
| `part-<n>.html`, `index.html`, `assets/` | The website: one page per part, with `index.html` showing the newest part (generated), plus its CSS/JS |

## Making changes

```bash
npm install                  # first time only
npx playwright install chromium
```

Edit a part in `scripts/parts/`, then:

```bash
npm run all
```

That runs three steps, which you can also run on their own:

- `npm run sprites` downloads any missing sprites from PokéAPI and checks every typing against the API.
- `npm run build` regenerates every part's slides and the website pages.
- `npm run export` renders every slide to `export/part-<n>/*.png` with Playwright, rebuilds each part's `.zip`, and warns about anything that lands under TikTok's UI.

### Starting a new part

1. Add `frozen: true` to the previous part once it's posted. Frozen parts are never rebuilt or re-exported, so they stay exactly as posted (each part keeps its own copy of `slides.css`). New features only go into the new part.
2. Copy `scripts/parts/part-1.mjs` to the next number (for example `part-2.mjs`) and swap in the new jobs, teams, colors and cover Pokémon.
3. Import it in `scripts/slides-data.mjs` and add it to the end of `PARTS`.
4. Run `npm run all`. The new part gets its own page, becomes the home page, and joins the list on the left.

## TikTok safe zones

TikTok draws its own UI over the edges of a photo post, so all slide content stays inside **x 72–900, y 160–1520** of the 1080×1920 canvas:

| Edge | Reserved | Covered by |
| --- | --- | --- |
| Top | 160px | "Following / For You" tabs |
| Right | 180px | Like, comment, save and share buttons, plus the "1/8" counter |
| Bottom | 400px | Username, caption, sound and the bottom bar |
| Left | 72px | Edge margin |

`npm run export` flags any element that crosses those lines. Only solid backgrounds and the faint Pokéball watermark on the cover run into them.

Commit and push to `main`, and GitHub Pages picks it up within a minute or two.

Pokémon and Pokémon names are trademarks of Nintendo, Creatures and Game Freak. Fan-made, not affiliated.
