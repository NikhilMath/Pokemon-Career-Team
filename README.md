# Pokémon Team Series

TikTok photo-slideshow series of "your Pokémon team based on …", released in parts. Slides are built as HTML and exported to 1080×1920 PNGs. Sprites and type data come from [PokéAPI](https://pokeapi.co).

**Website:** https://nikhilmath.github.io/Pokemon-Career-Team/. It has three levels, so no page gets longer as series are added:

- **Home** (`index.html`): every series as a card with its newest cover and how many parts and teams it has. Series sit under Ready to grow, Planned and Finished, each tagged with its theme (Who you are, Where you live, …). Parts that still need work are listed at the top.
- **A series** (`series-<id>.html`): its parts with what each covered, and **Covered so far**, everything the series has done. Type in "Have I done… ?" and it says Already done (and in which part) or Not covered yet; A to Z sorts it, Copy list copies it, and Check a list of requests takes a pasted list of comments and marks each one new, already done or a maybe.
- **A part** (`<slug>.html`): swipe through its slides, download them one at a time or all at once as a `.zip`, and copy the TikTok title and description. The series' other parts are a row of buttons at the top. On a phone, Save all, Title, Caption and Video stay along the bottom once you scroll.

Search (the button at the top of every page, or press `/`) looks through every series, part and everything covered, plus the planned series; a result for one item opens its part on that slide (`cities-part-2.html#03-boise`). `covered.html` lists everything every series has covered on one page.

**Planned series** are ideas with nothing made yet. They're a list of names in `PLANNED` in `scripts/slides-data.mjs` and show as dashed cards under Planned on the home page, so they don't get forgotten: Car Make, NFL Team, Starbucks Order, Music Genre, Favorite Holiday, Premier League club, Love Language and Birth order. (Hogwarts Houses started here and is now a series.)

**Rule for every series** (from college majors and birth months on; zodiac and careers Parts 1 and 2 are frozen as posted): a part's cover, closing slide and TikTok caption never say which months, signs, majors, states, birthdays, animals or hobbies are in it (or in the next part), so people swipe all the way through hoping theirs comes up. Each series also has its own cover style, and every team has at least one legendary or mythical (`npm run sprites` checks this for series marked `special`).

### Testing / Examples (not for posting)

One part per format, to see what a format looks like before a real series uses it. It sits under Testing at the bottom of the home page and isn't counted with the real series. Each part names its `format`, and `scripts/templates/examples/<format>.mjs` draws it and carries its own styles.

| Part | Format | What it is |
| --- | --- | --- |
| 1 | Reveal video | One team shown as silhouettes, then revealed one Pokémon a slide. Its video cuts instead of swiping, so it plays as a reveal |
| 2 | Matchup | Two sides head to head on a fight card, then a verdict decided by type advantage |
| 3 | Trainer card | A collectible card per personality: partner, team, signature move, weakness, catch rate and a badge |
| 4 | Guess first | A team with only hints, then the answer on the next slide |
| 5 | One evolving partner | One evolution line that grows up with you, in three stages |

The team-with-roles format started here and became the Hobbies series.

`node scripts/tools/preview-example.mjs <n> <png folder>` draws one of these parts on its own while working on it. A part can set how its video plays with `video` (`transition`, `swipe`, `cover`, `item`, `closing`) and hold one slide longer with `hold`; see `scripts/video.mjs`.

### Hobbies

"Your Pokémon team based on your hobby", 10 hobbies a part; after Part 1, the hobbies people comment. Unlike every other series (six equals in a grid), a team is five, built around one Pokémon: **your buddy**, on a big panel in the slide's color with rays behind it, in the middle of the slide. The other four are on four matching cards (two above the buddy, two below) with no title; one of them is the team's legendary or mythical, top right, picked out only by an outline in the slide's color and two sparkles. "Your buddy" is the only label on a slide, the header is just the hobby's name, and every Pokémon has a few words under its name on why it's there. Every slide is dark with one bright color of its own and has its own scene drawn behind the lineup (an arcade floor for gaming, a gym for working out, bookshelves for reading and so on), so the ten look different as you swipe. The cover says "Your Pokémon team based on your HOBBY" with the last word huge, over a mascot that's on no team and the idea in one strip (a buddy badge with two blank spots on each side); the closing slide says it again beside the mascot. Names are set in Anton, reasons in Barlow Condensed.

The format started in Testing / Examples as a squad with named roles (ace, starter, legendary, tank, wildcard, and a sixth slot along the bottom). The roles were dropped: only the buddy is labeled.

| Part | Hobbies |
| --- | --- |
| 1 (posted) | Gaming, Working out, Reading, Cooking, Hiking, Fishing, Photography, Gardening, Drawing, Dancing |

A team member is `[name, [types], role, reason]` with one each of `ace`, `starter`, `legendary`, `tank` and `wildcard`; the build stops if a role is missing or doubled. Music genres, cars, sports teams, coffee orders and holidays are kept for their own planned series. A part marked `unposted: true` says "Not on TikTok yet" on the site: remove the line once it's posted.

### Hogwarts Houses (1 part)

"Your Hogwarts house's Pokémon team", all four houses in one part: Gryffindor, Slytherin, Hufflepuff, Ravenclaw. A portrait gallery: each slide is that house's common-room wall in its colors (Gryffindor's hearth and floating candles, Slytherin's dungeon lanterns and lake windows, Hufflepuff's cellar barrels and vines, Ravenclaw's starry tower window), with the six Pokémon as framed portraits and a nameplate saying why each is there. The one legendary or mythical on each team hangs in the grand frame marked House legend. No team has two Pokémon from one evolution line, and no Pokémon is on two houses. The shields and banners are original drawings, not the official crests. House names are set in Cinzel Decorative.

| Part | Houses |
| --- | --- |
| 1 | Gryffindor, Slytherin, Hufflepuff, Ravenclaw |

### Pokémon GO best attacking team

The best raid (PvE) team for one type per part, from Pokémon GO Hub's attacker rankings. Each part has five teams, each ranked #1 to #6 by damage: Shadows only, Megas only, Legendaries only (no Shadows; Ultra Beasts and mythicals count), Regular only (no legendaries, Shadows or Megas), and the best team you could possibly have at the end, with one Mega since you can only Mega one at a time. Every card shows the Pokémon's rank, a Mega (gold) or Shadow (purple) tag, and its best fast and charged move, with an asterisk on moves that need an Elite TM (legacy moves on Pokémon GO Hub). Raid-battle look in Russo One; the cover is a Raid Pass stamped with the type, and every slide asks people to comment what type to do next. Three layouts were tried for Fire before picking this one.

| Part | Type |
| --- | --- |
| 1 | Fire |

A new type needs its own attacker file like `scripts/attackers/fire.mjs`, and its colors and icon in `TYPES` in `scripts/templates/attackers.mjs`.

### Chinese zodiac (2 parts)

"Your Chinese zodiac's Pokémon team". Each part is a cover, six animals and a closing slide, in an order drawn at random. Lunar New Year look: a gold double frame, faint gold clouds and a red lantern with the animal's character on it. Every animal slide has its own colors, its Chinese character brushed huge behind the team, and chips with its four latest birth years, and a gold plaque under each Pokémon says why it's there. The cover is a red envelope with the part number on a gold seal. Titles use Alfa Slab One, characters Ma Shan Zheng. Captions remind people born in January or early February that their animal might be the year before.

| Part | Animals |
| --- | --- |
| 1 | Dragon, Dog, Horse, Ox, Pig, Rat |
| 2 | Goat, Rooster, Snake, Tiger, Monkey, Rabbit |

### Cities

"Your city's Pokémon team", 10 cities a part, starting with Logan, Utah and nine big US cities drawn at random, then 10 mid-sized cities (metros of about 400,000 to 1 million); after that, the cities people comment. Unlike every other series (dark slides, team in a 2x3 grid), it's a subway map on light map paper: each city is its own transit line, in its own color, snaking across the slide with six stops, one per Pokémon, each with its name and a short sentence on why it was picked. A white inset shows where the city is (the US, its state lit in the line's color, a pin on the city), with its nickname and metro population as route tags. The cover and closing slide are a whole transit map with no names under a black station sign, with the part number in a round line bullet. Names are set in Big Shoulders Display.

| Part | Cities |
| --- | --- |
| 1 | Logan, Atlanta, New York, Baltimore, Nashville, San Jose, Seattle, Cleveland, Austin, Oklahoma City (after Logan, drawn at random) |
| 2 | Mid-sized cities, drawn at random: Chattanooga, Boise, Savannah, Madison, Reno, Des Moines, Lexington, Albuquerque, Portland (Maine), Spokane |

The map reuses the US map from the states series. A new city needs its `map` point: run `scripts/tools/gen-city-map.mjs point <longitude> <latitude>` (instructions at the top of the file).

### Birthdays

"Your birthday's Pokémon team". Every slide is a birthday cake: cream frosting drips over the date, and the cake below is in the date's birthstone color with rainbow sprinkles and the date huge behind the team. Chips give the date's zodiac sign, birthstone and day of the year. Every date has a birthday Pokémon, the one whose National Pokédex number is its day of the year (counting Feb 29, so July 14 is day 196: #196 Espeon); it leads the team with a gold tag, and every other Pokémon has a tag saying why it's there. The cover's part number is a striped number candle, and titles use Lilita One. Captions ask people to comment their birthday for the next video.

From Part 2 on, every date also has a **reverse birthday Pokémon**: the same day counted back from the end of the National Pokédex, fixed at 1025 so new games don't change it (#1026 minus the day: April 4 is day 95, so #95 Onix and reverse #931 Squawkabilly). It's second on the team with a dark tag, gold on black, and a part turns it on with `reverse: true`. The idea gets explained once, on the cover or in the caption. The frosting's straight edge always sits below the title, so the whole title is on cream (under the chips on date slides, under "Pokémon team" on the cover), and its drips never touch a Pokémon. `npm run export` flags any slide where the edge cuts through the title or the drips come within 20px of a Pokémon.

| Part | Dates |
| --- | --- |
| 1 | July 14, March 31, November 16, August 19, June 14, May 6, January 1, December 4 (drawn at random; posted and frozen, no reverse Pokémon) |
| 2 | June 2, April 12 (commented), then April 13, February 9, July 29, September 3, January 18, December 22 (drawn at random; posted and frozen) |
| 3 | May 1, August 11, November 25, February 25, February 21, June 28 (commented), then March 17, October 9 (drawn at random; posted and frozen) |

**No slide says "Legendary"** (from 2026-12-15 on; posted parts keep theirs). A team's legendary or mythical stands out by its look or a label in the series' own theme ("Headliner" on a record, "First class" on a stamp), never by the word.

### The eight series started 2026-12-15

Each has its first part made and none is on TikTok yet. Every one has its own template in `scripts/templates/<id>.mjs` (some with a folder of drawings beside it), its own stylesheet `slides/<id>.css`, and parts in `scripts/<id>/part-<n>.mjs` under the key `slides`, each with a `name`. Every team has a legendary or mythical and a reason under every Pokémon.

| Series (id) | Run | Part 1 | The look |
| --- | --- | --- | --- |
| Car Make (`cars`) | Open, 10 makes a part | Toyota, Honda, Ford, Tesla, Jeep, Subaru, BMW, Chevrolet, Dodge, Nissan | The view from that make's driver's seat: the name on the windshield banner, a scene through the glass, something on the dash, and the team as six gauges in the instrument cluster above a trip computer with the make's joke readout. The legendary has a gold bezel and a "Limited edition" plate. Racing Sans One and Chakra Petch. |
| NFL Team (`nfl`) | Open, 5 rivalries a part | Packers vs Bears, Chiefs vs Raiders, Steelers vs Ravens, 49ers vs Seahawks, Cowboys vs Eagles | A night game on television. Each rivalry is two slides: the kickoff (three Pokémon a side, a reason each) and the final, where three drives are each won by real type advantage. The template works the winners out from its own type chart and refuses to draw an untrue matchup. Original emblems only, no logos. Kanit. |
| Starbucks Order (`coffee`) | Open, 10 orders a part | Iced caramel macchiato, Pink drink, Black coffee, Pumpkin spice latte, Iced matcha latte, Caramel Frappuccino, Vanilla sweet cream cold brew, Iced chai latte, Iced brown sugar oatmilk shaken espresso, A water and a cake pop | A drawn café: each order's own cup on a wooden shelf with its real layers, the order's name on a tiled wall in the drink's color, and the team on a chalk menu board with the legendary as "Today's special". Plain cups, no logo. Fraunces, Kalam, Caveat Brush. |
| Music Genre (`music`) | Open, 10 genres a part | Country, Hip-hop, Pop, Metal, Indie, EDM, K-pop, Classic rock, R&B, Emo | A record collection: each slide is a sleeve with the genre as the album title in its own lettering, a vinyl sliding out, a drawn scene, and the team as the tracklist, A1 to B3. No artists named. Unbounded and Rubik, plus one title font per genre. |
| Favorite Holiday (`holidays`) | Open, 8 holidays a part | Fourth of July, Halloween, Valentine's Day, Thanksgiving, Diwali, New Year's Eve, St. Patrick's Day, Christmas | A spiral-bound wall calendar page hanging in that holiday's own drawn world, with a date leaf pinned to the corner and the team in six day squares, reasons handwritten, a gold star on the legendary. Fraunces and Caveat. |
| Premier League club (`clubs`) | 2 parts, 10 clubs each | Newcastle United, Everton, Arsenal, Brighton, West Ham United, Liverpool, Crystal Palace, Leeds United, Manchester City, Aston Villa | Matchday from above: six Pokémon in formation on a mown pitch under a supporters' scarf with the club's name, each with a name plate, a small shirt in the club's kit and a squad number, and a captain's C on the legendary. No crests, sponsors or players. Saira Condensed. Part 2's ten clubs are listed at the top of the part file. |
| Love Language (`love`) | 1 part, all five | Quality time, Acts of service, Words of affirmation, Receiving gifts, Physical touch | A love letter in an airmail envelope with a wax seal; the team is six postage stamps with a handwritten line each, the legendary a gold "First class" stamp with a "Special delivery" postmark. Fraunces and Kalam. |
| Birth order (`siblings`) | 1 part | Youngest child, Oldest child, Only child, Twin, Oldest daughter, Middle child | The family fridge: the birth order in alphabet magnets, the team as six snapshots under magnets with handwritten reasons, a gold star sticker on the legendary, and that kid's own things stuck to the door. Fredoka and Patrick Hand. |

### US states, Round 2 (5 parts)

"Your state's Pokémon team, Round 2": all 50 states again, ten a part in a mixed-up order. Round 1 used what everyone knows about a state; Round 2 uses what locals know. Every pick is about one real place in the state (a town, a landmark, a diner, a stadium) and nothing repeats a reason from Round 1. It's an atlas instead of a road trip: a dark chart in the state's color with the state's own map on it and six numbered pins, each stuck in the real spot its pick is about (set by longitude and latitude). Beside the map, an index card gives the capital, the year and order it became a state, and one thing only locals say. Below, the team is six cream cards numbered like the pins, Pokémon on alternating sides: the Pokémon and the place, what it stands for, and a sentence on why. The cover and closing slide are the whole US chart with a pin in every state under a ROUND 2 rubber stamp. State names are set in DM Serif Display, labels in Courier Prime.

| Part | States |
| --- | --- |
| 1 (made, not on TikTok yet) | Texas, Ohio, New Jersey, Minnesota, Colorado, Georgia, Maine, Utah, Louisiana, Michigan |
| 2 (made, not on TikTok yet) | California, Pennsylvania, Tennessee, Wisconsin, Arizona, South Carolina, Montana, Kansas, Connecticut, Alaska |
| 3 (made, not on TikTok yet) | Florida, Illinois, Washington, Missouri, Kentucky, New Mexico, Vermont, Nebraska, Mississippi, Hawaii |
| 4 (made, not on TikTok yet) | New York, North Carolina, Indiana, Oregon, Alabama, Oklahoma, Idaho, West Virginia, Rhode Island, South Dakota |
| 5 (made, not on TikTok yet) | Massachusetts, Virginia, Maryland, Iowa, Nevada, Arkansas, New Hampshire, Wyoming, Delaware, North Dakota |

A team member is `[name, [types], what it stands for, where that is, a sentence on why, [longitude, latitude]]`. The pin is placed from the longitude and latitude by `scripts/templates/albers.mjs` (the Albers USA projection the outlines are drawn in) and `state-frames.mjs` (generated by `scripts/tools/gen-state-frames.mjs`), so no packages are needed; pins that would overlap are nudged apart. The build stops if a spot is off its state's map.

### US states

"Your state's Pokémon team", all 50 states in six parts: the biggest states first, then the states people commented, filled out with the smallest states going up. Finished. Road-trip look, and every state slide is its own: the state's colors, its outline large behind the team, and its name on a license plate in its plate colors, with its nickname on top and a joke along the bottom. A green highway sign under each Pokémon says why it's on the team. The cover is a highway guide sign with an interstate shield for the part number, over the US map with no state singled out. Names are set in Bebas Neue.

| Part | States |
| --- | --- |
| 1 | California, Texas, Florida, New York, Pennsylvania, Illinois, Ohio, Georgia |
| 2 | New Jersey, Arizona (from the comments), then the smallest by population going up: Wyoming, Vermont, Alaska, North Dakota, South Dakota, Delaware |
| 3 | The next smallest by population going up: Montana, Rhode Island, Maine, New Hampshire, Hawaii, West Virginia, Idaho, Nebraska |
| 4 | All from the comments: Tennessee, Washington, Oklahoma, Wisconsin, North Carolina, Massachusetts, Connecticut, Utah |
| 5 | Kentucky, Virginia, South Carolina, Michigan (from the comments), then the smallest left going up: New Mexico, Mississippi, Kansas, Arkansas |
| 6 | The last ten, smallest going up: Iowa, Nevada, Oregon, Louisiana, Alabama, Minnesota, Colorado, Missouri, Maryland, Indiana |

State outlines come from [us-atlas](https://github.com/topojson/us-atlas) (US Census Bureau boundaries), simplified into `scripts/templates/state-shapes.mjs` by `scripts/tools/gen-state-shapes.mjs`. All 50 are there, so later parts only need their data file.

### College majors

"Your college major's Pokémon team", starting with the most common US majors (NCES bachelor's degree counts) and going down. Notebook paper look: highlighted major names, sticker Pokémon, sticky notes, and a cover written in Permanent Marker with the cover Pokémon taped on.

| Part | Majors |
| --- | --- |
| 1 | Business, Nursing, Biology, Psychology |
| 2 | Engineering, Computer Science, Communications, Education |
| 3 | Criminal Justice, Political Science, Economics, Marketing, Accounting, Kinesiology, Graphic Design, Social Work |
| 4 | English, History, Chemistry, Mathematics, Sociology, Music, Finance, Public Health |
| 5 | Pharmacy, Computer Engineering, Zoology, Automotive Restoration (commented), then Physics, Philosophy, Architecture, Art, Nutrition, Biochemistry (ten majors, 12 slides) |

Parts 1 to 3 are posted and frozen. From Part 3 on, each part has eight majors (10 slides), and captions say the majors come from the comments.

### Birth months (3 parts)

"Your birth month's Pokémon team". Each part is a cover, four months and a closing slide, styled as a calendar: each month in its birthstone's color, with its birthstone, flower and season under a team picked for that month. The months are spread across the parts in a random order, so the cover asks "Is your month in this part?" The cover is a wall-calendar page, and titles use Shrikhand.

| Part | Months |
| --- | --- |
| 1 | August, October, March, January |
| 2 | May, December, February, June |
| 3 | September, November, July, April |

### Zodiac signs (3 parts, posted and frozen)

"Your zodiac sign's Pokémon team". Each part is a cover, four signs and a closing slide, in a night-sky look: the sign's constellation behind its team and three personality traits where the careers slides have job photos.

| Part | Signs |
| --- | --- |
| 1 | Aries, Taurus, Gemini, Cancer |
| 2 | Leo, Virgo, Libra, Scorpio |
| 3 | Sagittarius, Capricorn, Aquarius, Pisces |

### Careers

"Your Pokémon team based on your job". Each part is a cover, its jobs and a closing slide (six jobs in Parts 1 and 2, eight from Part 3 on). Parts 1 and 2 showed three photos of the job under the team; from Part 3 on, a white tag under each Pokémon says why it's on the team (the third item in its team entry), and every team has a legendary or mythical. A slide that isn't a job title (like Unemployed) sets `lead` to change the line above the title to "Your Pokémon team if you're…".

From Part 4 on the slides have a new look (Parts 1 to 3 are frozen and keep theirs). A part opts in with `look: 'scenes'` and `css: 'careers-scenes.css'` in its part file. Each job is a drawn scene of its workplace (a rink, a cellar, a stadium: the job's `scene`, one of the drawings in `scripts/templates/careers/scenes.mjs`), with the job on a name tag and the six Pokémon as stickers on tiles. Each tile's label is a small name tag too: the Pokémon's name on a strip in the slide's color and its reason under it. The first Pokémon in a team is its legendary or mythical and gets a gold edge and gold stars by its name. The cover and closing slide are a staff badge on a lanyard. Part 4 is the niche jobs edition: jobs nobody ever makes a team for.

| Part | Jobs |
| --- | --- |
| 1 | IT Worker, Nurse, Teacher, Chef, Construction Worker, Office Worker |
| 2 | 911 Dispatcher, Ranch Worker, Barista, Electrician, Flight Attendant, Lifeguard |
| 3 | Firefighter, Doctor, Truck Driver, Retail Worker, Mechanic, Veterinarian, On Disability, Unemployed |
| 4 | Zamboni Driver, Beekeeper, Storm Chaser, Tattoo Artist, Mascot Performer, Lighthouse Keeper, Sommelier, Mortician |

Nothing repeats inside a series: `npm run build` stops if a job (or sign) from an earlier part comes back.

## Layout

| Path | What it is |
| --- | --- |
| `scripts/parts/part-<n>.mjs` | One careers part: jobs, teams, colors, cover, closing text and its TikTok title and description |
| `scripts/zodiac/part-<n>.mjs` | One zodiac part: signs, teams, traits, colors, cover and TikTok copy |
| `scripts/months/part-<n>.mjs` | One birth-month part: months, teams, colors, cover and TikTok copy |
| `scripts/majors/part-<n>.mjs` | One college-majors part: majors, teams, sticky notes, colors, cover and TikTok copy |
| `scripts/birthdays/part-<n>.mjs` | One birthdays part: dates, cake colors, teams (with the reason for each Pokémon), cover and TikTok copy |
| `scripts/cities/part-<n>.mjs` | One cities part: cities, teams (a short sentence on why for each Pokémon), line color, map point, metro population, nickname, cover and TikTok copy |
| `scripts/states2/part-<n>.mjs` | One US states Round 2 part: states, their color, capital, statehood and local saying, and teams (what each Pokémon stands for, where, why, and the longitude and latitude of its pin) |
| `scripts/states/part-<n>.mjs` | One US-states part: states, teams (with the reason for each Pokémon), slide and plate colors, nicknames, cover and TikTok copy |
| `scripts/hobbies/part-<n>.mjs` | One hobbies part: hobbies, teams of five (which Pokémon is the buddy, slot `ace`; which the legendary, and the reason for each), each slide's background, bright color and scene, cover and TikTok copy |
| `scripts/attackers/part-<n>.mjs` | One Pokémon GO part: its type, five teams, cover and TikTok copy. Each attacker's moves and damage are in a file per type (`fire.mjs`) |
| `scripts/slides-data.mjs` | Every series and its parts, each series' theme (`group`), the planned series (`PLANNED`), plus shared icons |
| `scripts/templates/*.mjs` | Each series' slide designs (`careers.mjs`, with the look from Part 4 on in `careers/look.mjs` and its workplace scenes in `careers/scenes.mjs`; `zodiac.mjs`, which also holds sign dates and constellations; `months.mjs`, which holds birthstones, flowers and seasons; `majors.mjs`; `states.mjs`, with every state's outline in `state-shapes.mjs`; `birthdays.mjs`, which works out each date's sign, birthstone and day of the year; `hobbies.mjs`, which places a squad around its ace, with each hobby's background scene in `hobbies/scenes.mjs`) |
| `slides/<slug>/*.html` | One HTML file per slide (generated). Each part keeps its own copy of its series' stylesheet (`slides/slides.css` for careers Parts 1 to 3 and `slides/careers-scenes.css` from Part 4 on, `slides/zodiac.css`, `slides/months.css`, `slides/majors.css`, `slides/states.css`, `slides/birthdays.css`, `slides/hobbies.css`) |
| `export/<slug>/*.png` | The 1080×1920 PNGs to post, plus `pokemon-team-<slug>.zip`. Slugs are `part-<n>` for careers, `zodiac-part-<n>`, `months-part-<n>`, `majors-part-<n>`, `states-part-<n>`, `birthdays-part-<n>` and `hobbies-part-<n>` |
| `sprites/*.png` | PokéAPI artwork, one per Pokémon (`porygon-z.png`, `sirfetchd.png`, …) |
| `photos/part-<n>/*.jpg` | Careers Parts 1 and 2's job photos from [Pexels](https://www.pexels.com) (free to use). Later parts use a reason under each Pokémon instead |
| `index.html`, `series-<id>.html`, `<slug>.html`, `covered.html` | The website (generated): the home page, one page per series, one per part, and everything covered on one page |
| `assets/` | The site's CSS and JS: `site.js` runs a part's slideshow, `nav.js` runs search and the "have I done it?" checks, and `catalog.js` (generated) is the search index, loaded when search is first opened |
| `thumbs/<slug>.jpg` | A small copy of each part's cover for the site's cards (`npm run thumbs`, also run by `npm run export`; needs ffmpeg) |

## Making changes

```bash
npm install                  # first time only
npx playwright install chromium
```

Edit a part in `scripts/parts/` or `scripts/zodiac/`, then:

```bash
npm run all
```

That runs three steps, which you can also run on their own:

- `npm run sprites` downloads any missing sprites from PokéAPI and checks every typing against the API.
- `npm run build` regenerates every part's slides and the website pages.
- `npm run export` (or `npm run export -- <slug>` for only the parts named) renders every slide to `export/<slug>/*.png` with Playwright, rebuilds each part's `.zip` and YouTube Shorts video, and warns about anything that lands under TikTok's UI.

### YouTube Shorts videos

Shorts only takes videos, so every part also has a 1080×1920 MP4 (`export/<slug>/pokemon-team-<slug>.mp4`), with a Download video button on its page and Save video to Photos on phones. `npm run video` makes them from the exported PNGs (`npm run video -- majors-part-5` for one part), so it works on frozen parts without touching their slides; it needs ffmpeg (`brew install ffmpeg`). The cover holds 2.5 seconds, each item slide 4 (5 for Cities and Pokémon GO, which have more to read), the closing slide 3, with a quick swipe between slides. Every video stays under a minute and has a silent audio track, so you can add a sound in the YouTube app.

### Starting a new part

1. Add `frozen: true` to the previous part once it's posted. Frozen parts are never rebuilt or re-exported, so they stay exactly as posted (each part keeps its own copy of `slides.css`). New features only go into the new part.
2. Copy the series' last part file to the next number (for example `scripts/parts/part-3.mjs`) and swap in the new jobs, teams, colors and cover Pokémon.
3. Import it in `scripts/slides-data.mjs` and add it to the end of that series' `parts`.
4. Run `npm run all`. The new part gets its own page and joins its series' page, the search and the home page.

### Starting a new series

Add an entry at the top of `SERIES_LIST` in `scripts/slides-data.mjs` with its own folder of part files, a slide template in `scripts/templates/` and a stylesheet in `slides/`. Give it a `group` (its theme, one of `GROUPS`), and if it was on the planned list, delete it from `PLANNED`. It gets its own card on the home page and its own `series-<id>.html`. Older series aren't touched.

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
