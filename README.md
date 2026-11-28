# Your Pokémon team based on your job

An 8-slide TikTok photo slideshow (cover, six jobs and a closing slide), built as HTML and exported to 1080×1920 PNGs. Sprites and type data come from [PokéAPI](https://pokeapi.co).

**Website:** https://nikhilmath.github.io/Pokemon-Career-Team/. Swipe through the slides and download them one at a time or all at once as a `.zip`.

## Layout

| Path | What it is |
| --- | --- |
| `scripts/slides-data.mjs` | All slide content: jobs, teams, jokes, colors, cover and closing text |
| `slides/*.html` | One HTML file per slide (generated, plus the shared `slides.css`) |
| `export/*.png` | The 1080×1920 PNGs to post, plus `pokemon-team-slides.zip` |
| `sprites/*.png` | PokéAPI artwork, one per Pokémon (`porygon-z.png`, `sirfetchd.png`, …) |
| `index.html`, `assets/` | The website (generated `index.html` + its CSS/JS) |

## Making changes

```bash
npm install                  # first time only
npx playwright install chromium
```

Edit `scripts/slides-data.mjs`, then:

```bash
npm run all
```

That runs three steps, which you can also run on their own:

- `npm run sprites` downloads any missing sprites from PokéAPI and checks every typing against the API.
- `npm run build` regenerates `slides/*.html` and `index.html`.
- `npm run export` renders every slide to `export/*.png` with Playwright, rebuilds the `.zip`, and warns about anything that lands under TikTok's UI.

## TikTok safe zones

TikTok draws its own UI over the edges of a photo post, so all slide content stays inside **x 72–900, y 160–1440** of the 1080×1920 canvas:

| Edge | Reserved | Covered by |
| --- | --- | --- |
| Top | 160px | "Following / For You" tabs |
| Right | 180px | Like, comment, save and share buttons, plus the "1/8" counter |
| Bottom | 480px | Username, caption, sound and the bottom bar |
| Left | 72px | Edge margin |

`npm run export` flags any element that crosses those lines. Only solid backgrounds and the faint Pokéball watermark on the cover run into them. On the website, **Show TikTok zones** overlays the zones on any slide.

Commit and push to `main`, and GitHub Pages picks it up within a minute or two.

Pokémon and Pokémon names are trademarks of Nintendo, Creatures and Game Freak. Fan-made, not affiliated.
