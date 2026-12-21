// Every series on the site and its parts, plus shared pieces.
//
// A series is a run of TikTok slideshows on one theme (careers, zodiac
// signs, …). Each part's content lives in its own file under the series'
// folder. `npm run build` turns them into slides/<slug>/*.html and the
// website pages; `npm run export` turns the slides into PNGs in
// export/<slug>/.

import careers1 from './parts/part-1.mjs';
import careers2 from './parts/part-2.mjs';
import careers3 from './parts/part-3.mjs';
import careers4 from './parts/part-4.mjs';
import zodiac1 from './zodiac/part-1.mjs';
import zodiac2 from './zodiac/part-2.mjs';
import zodiac3 from './zodiac/part-3.mjs';
import majors1 from './majors/part-1.mjs';
import majors2 from './majors/part-2.mjs';
import majors3 from './majors/part-3.mjs';
import majors4 from './majors/part-4.mjs';
import majors5 from './majors/part-5.mjs';
import months1 from './months/part-1.mjs';
import months2 from './months/part-2.mjs';
import months3 from './months/part-3.mjs';
import states1 from './states/part-1.mjs';
import states2 from './states/part-2.mjs';
import states3 from './states/part-3.mjs';
import states4 from './states/part-4.mjs';
import states5 from './states/part-5.mjs';
import states6 from './states/part-6.mjs';
import statesR1 from './states2/part-1.mjs';
import statesR2 from './states2/part-2.mjs';
import statesR3 from './states2/part-3.mjs';
import statesR4 from './states2/part-4.mjs';
import statesR5 from './states2/part-5.mjs';
import cars1 from './cars/part-1.mjs';
import nfl1 from './nfl/part-1.mjs';
import coffee1 from './coffee/part-1.mjs';
import music1 from './music/part-1.mjs';
import holidays1 from './holidays/part-1.mjs';
import clubs1 from './clubs/part-1.mjs';
import love1 from './love/part-1.mjs';
import siblings1 from './siblings/part-1.mjs';
import birthdays1 from './birthdays/part-1.mjs';
import birthdays2 from './birthdays/part-2.mjs';
import birthdays3 from './birthdays/part-3.mjs';
import birthdays4 from './birthdays/part-4.mjs';
import lunar1 from './lunar/part-1.mjs';
import lunar2 from './lunar/part-2.mjs';
import attackers1 from './attackers/part-1.mjs';
import attackers2 from './attackers/part-2.mjs';
import cities1 from './cities/part-1.mjs';
import cities2 from './cities/part-2.mjs';
import hobbies1 from './hobbies/part-1.mjs';
import hogwarts1 from './hogwarts/part-1.mjs';
import examples1 from './examples/part-1.mjs';
import examples2 from './examples/part-2.mjs';
import examples3 from './examples/part-3.mjs';
import examples4 from './examples/part-4.mjs';
import examples5 from './examples/part-5.mjs';

export const SITE_TITLE = 'Pokémon Team Series';

// Series are listed on the site alphabetically by name. Inside a series,
// parts are oldest first. To start a new part, copy the series' last part
// file to the next number and add it to `parts`.
//
//   template  which slide designs it uses (scripts/templates/<template>.mjs)
//   css       its slide stylesheet in slides/, copied into each part's folder
//             (a part file can name its own `css` for a new look: careers
//             Part 4 on use slides/careers-scenes.css)
//   prefix    file and URL prefix: careers keep the plain part-<n> they
//             launched with
//   total     how many parts the series has, if it's a fixed run (careers,
//             majors, states and birthdays have none: they keep going)
//   finished  every part is out: listed under Finished at the bottom of the
//             sidebar
//   size      how many items a full part has: a part with fewer shows the
//             yellow yield sign on the site until it's full
//   group     its theme (a key of GROUPS below): a tag on its card
//   test      not a real series: formats being tried out. It sits under
//             Testing at the bottom of the home page and isn't counted
//   special   every team needs a legendary or mythical (checked by
//             `npm run sprites`); the rule for every series from majors on
const SERIES_LIST = [
  {
    // All four houses in one part: each house's common-room wall, with the
    // team as framed portraits and the one legendary in the grand frame.
    id: 'hogwarts',
    group: 'into',
    name: 'Hogwarts Houses',
    title: 'Your Hogwarts house’s Pokémon team',
    template: 'hogwarts',
    css: 'hogwarts.css',
    src: 'scripts/hogwarts',
    prefix: 'hogwarts-part-',
    special: true,
    total: 1,
    finished: true,
    parts: [hogwarts1],
  },
  {
    // Hobbies, 10 a part. A team here is five built around one Pokémon,
    // your buddy (slot 'ace' in the data), instead of six equals.
    id: 'hobbies',
    group: 'into',
    name: 'Hobbies',
    title: 'Your hobby’s Pokémon team',
    template: 'hobbies',
    css: 'hobbies.css',
    src: 'scripts/hobbies',
    prefix: 'hobbies-part-',
    size: 10,
    special: true,
    parts: [hobbies1],
    upcoming: 'Next up: the hobbies people comment.',
  },
  {
    // Not for posting: one part per slide or video format, to see what a
    // format looks like before a real series uses it. Each part names its
    // `format`, drawn by scripts/templates/examples/<format>.mjs.
    id: 'examples',
    group: 'test',
    name: 'Testing / Examples',
    title: 'Formats to try',
    template: 'examples',
    css: 'examples.css',
    src: 'scripts/examples',
    prefix: 'examples-part-',
    test: true,
    parts: [examples1, examples2, examples3, examples4, examples5],
  },
  {
    // US cities, 10 a part: Part 1 was big cities drawn at random, Part 2
    // mid-sized cities, later parts the cities people comment.
    id: 'cities',
    group: 'place',
    name: 'Cities',
    title: 'Your city’s Pokémon team',
    template: 'cities',
    css: 'cities.css',
    src: 'scripts/cities',
    prefix: 'cities-part-',
    size: 10,
    special: true,
    parts: [cities1, cities2],
    upcoming: 'Next up: the city in the most-liked comment makes Part 3.',
  },
  {
    // Each part is one type: its best raid team of Shadows only, Megas only,
    // Legendaries only and Regular only, then the best team possible.
    id: 'attackers',
    group: 'go',
    name: 'Pokémon GO best attacking team',
    title: 'Pokémon GO best attacking team',
    template: 'attackers',
    css: 'attackers.css',
    src: 'scripts/attackers',
    prefix: 'attackers-part-',
    parts: [attackers1, attackers2],
    upcoming: 'Next up: the type people comment.',
  },
  {
    id: 'lunar',
    group: 'you',
    name: 'Chinese zodiac',
    title: 'Your Chinese zodiac’s Pokémon team',
    template: 'lunar',
    css: 'lunar.css',
    src: 'scripts/lunar',
    prefix: 'lunar-part-',
    special: true,
    total: 2,
    parts: [lunar1, lunar2],
    finished: true,
  },
  {
    id: 'birthdays',
    group: 'you',
    name: 'Birthdays',
    title: 'Your birthday’s Pokémon team',
    template: 'birthdays',
    css: 'birthdays.css',
    src: 'scripts/birthdays',
    prefix: 'birthdays-part-',
    size: 8,
    special: true,
    parts: [birthdays1, birthdays2, birthdays3, birthdays4],
    upcoming: 'Next up: the birthdays people comment.',
  },
  {
    id: 'states',
    group: 'place',
    name: 'US states',
    title: 'Your state’s Pokémon team',
    template: 'states',
    css: 'states.css',
    src: 'scripts/states',
    prefix: 'states-part-',
    special: true,
    total: 6,
    parts: [states1, states2, states3, states4, states5, states6],
    finished: true,
  },
  {
    // The view from each make's driver's seat: the team in the gauges.
    id: 'cars',
    group: 'into',
    name: 'Car Make',
    title: 'Your car’s Pokémon team',
    template: 'cars',
    css: 'cars.css',
    src: 'scripts/cars',
    prefix: 'cars-part-',
    special: true,
    size: 10,
    upcoming: 'Next up: the cars people comment.',
    parts: [cars1],
  },
  {
    // Rivalries, two slides each: the kickoff, then the final, where three
    // drives are won by real type advantage. A night game on television.
    id: 'nfl',
    group: 'into',
    name: 'NFL Team',
    title: 'Your NFL team’s Pokémon team',
    template: 'nfl',
    css: 'nfl.css',
    src: 'scripts/nfl',
    prefix: 'nfl-part-',
    special: true,
    size: 10,
    upcoming: 'Next up: the rivalries people comment.',
    parts: [nfl1],
  },
  {
    // A drawn café: each order's own cup on the shelf, the team on the
    // chalk menu board under it.
    id: 'coffee',
    group: 'into',
    name: 'Starbucks Order',
    title: 'Your Starbucks order’s Pokémon team',
    template: 'coffee',
    css: 'coffee.css',
    src: 'scripts/coffee',
    prefix: 'coffee-part-',
    special: true,
    size: 10,
    upcoming: 'Next up: the orders people comment.',
    parts: [coffee1],
  },
  {
    // Every genre is a record sleeve in its own lettering, the team its
    // tracklist.
    id: 'music',
    group: 'into',
    name: 'Music Genre',
    title: 'Your music taste’s Pokémon team',
    template: 'music',
    css: 'music.css',
    src: 'scripts/music',
    prefix: 'music-part-',
    special: true,
    size: 10,
    upcoming: 'Next up: the genres people comment.',
    parts: [music1],
  },
  {
    // A wall calendar page hanging in each holiday's own drawn world.
    id: 'holidays',
    group: 'into',
    name: 'Favorite Holiday',
    title: 'Your favorite holiday’s Pokémon team',
    template: 'holidays',
    css: 'holidays.css',
    src: 'scripts/holidays',
    prefix: 'holidays-part-',
    special: true,
    size: 8,
    upcoming: 'Next up: the holidays people comment.',
    parts: [holidays1],
  },
  {
    // Matchday from above: six in formation on the pitch, under a
    // supporters' scarf with the club's name. 20 clubs in two parts.
    id: 'clubs',
    group: 'into',
    name: 'Premier League club',
    title: 'Your club’s Pokémon team',
    template: 'clubs',
    css: 'clubs.css',
    src: 'scripts/clubs',
    prefix: 'clubs-part-',
    special: true,
    size: 10,
    total: 2,
    upcoming: 'Next up: the other ten clubs.',
    parts: [clubs1],
  },
  {
    // All five in one part: a love letter in an envelope, the team as
    // postage stamps.
    id: 'love',
    group: 'you',
    name: 'Love Language',
    title: 'Your love language’s Pokémon team',
    template: 'love',
    css: 'love.css',
    src: 'scripts/love',
    prefix: 'love-part-',
    special: true,
    total: 1,
    parts: [love1],
  },
  {
    // One part: the family fridge, the team as snapshots under magnets.
    id: 'siblings',
    group: 'you',
    name: 'Birth order',
    title: 'Your birth order’s Pokémon team',
    template: 'siblings',
    css: 'siblings.css',
    src: 'scripts/siblings',
    prefix: 'siblings-part-',
    special: true,
    total: 1,
    parts: [siblings1],
  },
  {
    // All 50 states again, ten a part: an atlas page per state, with every
    // pick about one real place and pinned there on the state's own map.
    id: 'states2',
    group: 'place',
    name: 'US states, Round 2',
    title: 'Your state’s Pokémon team, Round 2',
    template: 'states2',
    css: 'states2.css',
    src: 'scripts/states2',
    prefix: 'states-round-2-part-',
    size: 10,
    special: true,
    total: 5,
    parts: [statesR1, statesR2, statesR3, statesR4, statesR5],
    finished: true,
  },
  {
    id: 'majors',
    group: 'work',
    name: 'College majors',
    title: 'Your college major’s Pokémon team',
    template: 'majors',
    css: 'majors.css',
    src: 'scripts/majors',
    prefix: 'majors-part-',
    special: true,
    parts: [majors1, majors2, majors3, majors4, majors5],
    upcoming: 'Next up: the majors people comment.',
  },
  {
    id: 'months',
    group: 'you',
    name: 'Birth months',
    title: 'Your birth month’s Pokémon team',
    template: 'months',
    css: 'months.css',
    src: 'scripts/months',
    prefix: 'months-part-',
    special: true,
    total: 3,
    parts: [months1, months2, months3],
    finished: true,
  },
  {
    id: 'zodiac',
    group: 'you',
    name: 'Zodiac signs',
    title: 'Your zodiac sign’s Pokémon team',
    template: 'zodiac',
    css: 'zodiac.css',
    src: 'scripts/zodiac',
    prefix: 'zodiac-part-',
    total: 3,
    parts: [zodiac1, zodiac2, zodiac3],
    finished: true,
  },
  {
    id: 'careers',
    group: 'work',
    name: 'Careers',
    title: 'Your Pokémon team based on your job',
    template: 'careers',
    css: 'slides.css',
    src: 'scripts/parts',
    prefix: 'part-',
    special: true,
    parts: [careers1, careers2, careers3, careers4],
    upcoming: 'Next up: the most-liked careers from the comments.',
  },
];

// Themes a series can belong to. A series with no `group` (or a new one not listed here) lands
// in Other.
export const GROUPS = {
  you: 'Who you are',
  place: 'Where you live',
  work: 'School and work',
  into: 'What you’re into',
  go: 'Pokémon GO',
  test: 'Testing',
  other: 'Other',
};

// Series that are only an idea so far: no parts, no slides, no content.
// They sit under Planned on the home page (and come up in search) so they
// don't get forgotten. To start one, move it into SERIES_LIST above with
// its template, styles and first part, and delete it here. `note` is an
// optional line under the name.
export const PLANNED = [
];

// Each part learns its number, slug and series, and its slides (`items`:
// jobs, signs, months, majors, states, cities, birthdays, animals, hobbies
// or raid teams) get a common `label` for the site.
export const SERIES = [...SERIES_LIST].sort((a, b) => a.name.localeCompare(b.name)).map((s) => {
  const series = { ...s, group: GROUPS[s.group] ? s.group : 'other' };
  series.parts = s.parts.map((p, i) => ({
    ...p,
    n: i + 1,
    slug: `${s.prefix}${i + 1}`,
    src: `${s.src}/part-${i + 1}.mjs`,
    series,
    items: (p.jobs ?? p.signs ?? p.months ?? p.majors ?? p.states ?? p.cities ?? p.birthdays ?? p.animals ?? p.hobbies ?? p.teams ?? p.slides ?? p.houses ?? []).map((it) => ({ ...it, label: it.job ?? it.sign ?? it.month ?? it.major ?? it.city ?? it.state ?? it.date ?? it.animal ?? it.hobby ?? it.group ?? it.name ?? it.house })),
  }));
  return series;
});

export const PARTS = SERIES.flatMap((s) => s.parts);

// Nothing repeats inside a series: no career (or sign) gets two slides.
// Raid teams are per type, so "No Megas" comes back once per type.
// Stop the build if a title comes back (ignoring case, spacing and
// punctuation).
for (const s of SERIES) {
  const seen = new Map();
  for (const p of s.parts) {
    for (const it of p.items) {
      const key = `${p.type ?? ''} ${it.label}`.toLowerCase().replace(/[^a-z0-9]+/g, '');
      if (seen.has(key)) throw new Error(`"${it.label}" in ${s.name} Part ${p.n} was already done in Part ${seen.get(key)}. It can't repeat.`);
      seen.set(key, p.n);
    }
  }
}

// Line icons on a 24x24 grid, stroked with currentColor (the slide background).
export const ICONS = {
  laptop:
    '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19.5h20"/>',
  medical:
    '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
  book:
    '<path d="M12 6.5C10.5 5 8 4.5 3 4.5v14c5 0 7.5.5 9 2 1.5-1.5 4-2 9-2v-14c-5 0-7.5.5-9 2z"/><path d="M12 6.5v14"/>',
  chefHat:
    '<path d="M6 13.5a4 4 0 1 1 2.2-7.3A4 4 0 0 1 15.8 6.2a4 4 0 1 1 2.2 7.3V19H6z"/><path d="M6 16h12"/>',
  hardHat:
    '<path d="M10 11V5.5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1V11"/><path d="M4 15v-2.5A6.5 6.5 0 0 1 10 6.2"/><path d="M14 6.2a6.5 6.5 0 0 1 6 6.3V15"/><rect x="2" y="15" width="20" height="3.5" rx="1.2"/>',
  headset:
    '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19c0 1.5-2 2.5-5 2.5h-1.5"/>',
  horseshoe:
    '<path d="M7 20H4.5L4 12a8 8 0 0 1 16 0l-.5 8H17l.5-8a5.5 5.5 0 0 0-11 0z"/>',
  coffee:
    '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H16.5"/><path d="M8 3.5c0 1.2 1 1.3 1 2.5M12 3.5c0 1.2 1 1.3 1 2.5"/>',
  bolt:
    '<path d="M13 2.5 5 13.5h6l-1 8 8-11h-6z"/>',
  plane:
    '<path d="M21 4.5c.6-.6.6-1.5 0-2s-1.4-.6-2 0l-4.5 4.5L4 4 2.5 5.5l8.5 5L7.5 14H4.5L3 15.5l4 1.5 1.5 4L10 19.5v-3l3.5-3.5 5 8.5 1.5-1.5L17 9.5z"/>',
  lifebuoy:
    '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="m5.6 5.6 3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6"/>',
  gear:
    '<circle cx="12" cy="12" r="3.2"/><circle cx="12" cy="12" r="7"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8"/>',
  code:
    '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
  megaphone:
    '<path d="M3 10v4h4l8 5V5L7 10z"/><path d="M18 9a4 4 0 0 1 0 6"/><path d="m7 14 1.5 5H11l-1.5-5"/>',
  scale:
    '<path d="M12 3v18M7 21h10M5 7h14"/><path d="M5 7 2.5 13a3 3 0 0 0 5 0z"/><path d="m19 7-2.5 6a3 3 0 0 0 5 0z"/>',
  columns:
    '<path d="M3 9h18L12 3.5z"/><path d="M5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 21h18M4 18h16"/>',
  trend:
    '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 6-7"/><path d="M15 7h5v5"/>',
  target:
    '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  calculator:
    '<rect x="5" y="2.5" width="14" height="19" rx="2"/><path d="M8 6h8v4H8z"/><path d="M8.5 14h.01M12 14h.01M15.5 14h.01M8.5 17.5h.01M12 17.5h.01M15.5 17.5h.01"/>',
  dumbbell:
    '<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>',
  pen:
    '<path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z"/><path d="m14.5 5.5 3 3"/>',
  heart:
    '<path d="M12 20s-8-4.6-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.4 12 20 12 20z"/>',
  scroll:
    '<path d="M7 4h11a2 2 0 0 1 2 2v1h-4"/><path d="M16 7v11a2.5 2.5 0 0 1-2.5 2.5H5A2.5 2.5 0 0 1 7.5 18V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1h4"/><path d="M10 9.5h3M10 13h3"/>',
  flask:
    '<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/>',
  sigma:
    '<path d="M18 5V4H6l6.5 8L6 20h12v-1"/>',
  users:
    '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14a6.5 6.5 0 0 1 3.5 6"/>',
  note:
    '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
  dollar:
    '<path d="M12 2.5v19"/><path d="M17 6.5c-.8-1.4-2.6-2.2-5-2.2-3 0-5 1.4-5 3.6 0 5 10 2.6 10 7.6 0 2.2-2 3.7-5 3.7-2.6 0-4.4-1-5.2-2.6"/>',
  shield:
    '<path d="M12 21s-7.5-3-7.5-9.5V5.5L12 3l7.5 2.5v6C19.5 18 12 21 12 21z"/><path d="m9 12 2 2 4-4"/>',
  briefcase:
    '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/><path d="M3 13h18"/>',
  dna:
    '<path d="M7 3c0 4.5 10 4.5 10 9s-10 4.5-10 9M17 3c0 4.5-10 4.5-10 9s10 4.5 10 9"/><path d="M8.5 6h7M8.5 18h7M10 9.3h4M10 14.7h4"/>',
  brain:
    '<path d="M12 5a3 3 0 0 0-5.6-1.2A3 3 0 0 0 4 8.2a3 3 0 0 0 0 5.6 3 3 0 0 0 2.4 4.4A3 3 0 0 0 12 19z"/><path d="M12 5a3 3 0 0 1 5.6-1.2A3 3 0 0 1 20 8.2a3 3 0 0 1 0 5.6 3 3 0 0 1-2.4 4.4A3 3 0 0 1 12 19z"/><path d="M12 5v14"/>',
  claw:
    '<path d="M7 3c2.5 5 2.5 11-1.5 18M12.5 3c2.5 5 2.5 11-1.5 18M18 3c2.5 5 2.5 11-1.5 18"/>',
  flame:
    '<path d="M12 22c4 0 7-2.8 7-6.8 0-3.6-2.4-6.2-4.3-8.2-.4 2-1.4 3.4-2.7 4C12.4 7.6 11 4.6 8.5 2c.2 3.8-3.5 6.6-3.5 12C5 18.6 8 22 12 22z"/><path d="M12 22c-1.8 0-3-1.3-3-3.1 0-2 1.6-3.2 3-4.9 1.4 1.7 3 2.9 3 4.9 0 1.8-1.2 3.1-3 3.1z"/>',
  stethoscope:
    '<path d="M6 3H5a1 1 0 0 0-1 1v5a5 5 0 0 0 10 0V4a1 1 0 0 0-1-1h-1"/><path d="M9 14v1a5 5 0 0 0 10 0v-2"/><circle cx="19" cy="11" r="2"/>',
  truck:
    '<path d="M2 6h12v10H2z"/><path d="M14 9h4l3 3.5V16h-7"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17.5" cy="17.5" r="2"/>',
  cart:
    '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12.4a1.5 1.5 0 0 0 1.5 1.1h8.6a1.5 1.5 0 0 0 1.5-1.2L21 7H6"/>',
  wrench:
    '<path d="M14.7 6.3a4 4 0 0 0 5.3 5.3l-9.4 9.4a2.1 2.1 0 0 1-3-3l9.4-9.4"/><path d="M14.7 6.3a4 4 0 0 1 5.3-3.3l-2.6 2.6.4 2 2 .4 2.6-2.6a4 4 0 0 1-2.4 4.6"/>',
  paw:
    '<circle cx="5.5" cy="10" r="2"/><circle cx="9" cy="5.5" r="2"/><circle cx="15" cy="5.5" r="2"/><circle cx="18.5" cy="10" r="2"/><path d="M12 11c-3 0-6 4.5-6 7a2.5 2.5 0 0 0 3.5 2.3c1.6-.7 3.4-.7 5 0A2.5 2.5 0 0 0 18 18c0-2.5-3-7-6-7z"/>',
  search:
    '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  snowflake:
    '<path d="M12 2.5v19M3.8 7.2l16.4 9.6M20.2 7.2 3.8 16.8"/><path d="m9.5 4 2.5 2 2.5-2M9.5 20l2.5-2 2.5 2M4 10.5l2.8-.9-.5-3M20 13.5l-2.8.9.5 3M20 10.5l-2.8-.9.5-3M4 13.5l2.8.9-.5 3"/>',
  honeycomb:
    '<path d="m12 2.5 4 2.3v4.6l-4 2.3-4-2.3V4.8z"/><path d="m8 11.7 4 2.3v4.6l-4 2.3-4-2.3V14z"/><path d="m16 11.7 4 2.3v4.6l-4 2.3-4-2.3"/>',
  tornado:
    '<path d="M3 4.5h18M5.5 8.5h13M8 12.5h9M10.5 16.5h5M12.5 20.5h1.5"/>',
  needle:
    '<path d="M12 3c3.5 4.5 5.5 7.3 5.5 10.3a5.5 5.5 0 0 1-11 0C6.5 10.3 8.5 7.5 12 3z"/><path d="M9.5 13.5a2.5 2.5 0 0 0 2.5 2.5"/>',
  star:
    '<path d="m12 2.8 2.8 5.9 6.4.8-4.7 4.5 1.2 6.4L12 17.3l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z"/>',
  lighthouse:
    '<path d="M9.5 9h5l1.5 12H8z"/><path d="M9 6h6v3H9zM10.5 6V4l1.5-1.5L13.5 4v2M8.8 14h6.4M3 5.5l3.5 1.5M3 9.5l3.5-1M21 5.5 17.5 7M21 9.5l-3.5-1M5 21h14"/>',
  wineglass:
    '<path d="M7 3h10c.3 5-1.5 9-5 9S6.7 8 7 3z"/><path d="M12 12v8.5M8 20.5h8M7.2 7h9.6"/>',
  lily:
    '<path d="M12 21V11"/><path d="M12 11C8.5 9.5 7.5 6 8 3c2 .5 3.3 1.8 4 3.5.7-1.7 2-3 4-3.5.5 3-.5 6.5-4 8z"/><path d="M12 17c-2-.2-3.5-1.2-4.5-3M12 19c2-.2 3.5-1.2 4.5-3"/>',
};

// "Porygon-Z" -> "porygon-z", "Sirfetch'd" -> "sirfetchd"
export function spriteSlug(name) {
  return name
    .toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/['’.]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
