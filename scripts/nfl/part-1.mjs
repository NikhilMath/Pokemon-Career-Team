// NFL Team Part 1: five rivalries, ten teams. This series is a matchup, not
// a list: every rivalry is two slides.
//
//   the kickoff   both teams split down the slide, three Pokémon a side,
//                 each with the reason it is on that team
//   the final     the three drives (first against first, and so on), each
//                 won by type advantage, then the score: a won drive is a
//                 touchdown, so every game ends 14 to 7 or 21 to 0
//
// A rivalry is written once, with `game()` below, and comes out as those
// two entries in `slides`. In a rivalry:
//   home, away  the two sides: `name`, `color` (the field on its half),
//               `accent` (name plates and trim), `emblem` (one of the
//               drawings in scripts/templates/nfl/art.mjs) and `team`.
//               A member is [name, [types], reason]. Three a side, at least
//               one legendary or mythical each, and reasons of about 45
//               letters at most (two lines on the slide).
//   drives      one per pair, in order. `beats` is the two types that
//               decide it, attacker first, and `why` is the line under it
//               (about 45 letters). The winner is worked out from `beats`,
//               and the template refuses anything that is not true in the
//               games: the attacking type has to be one of the winner's own
//               and super effective, and the loser must have no super
//               effective type of its own to answer with.
//   weather     what falls over the field: snow, embers, sparks, rain, dust
//
// The type logic in this part:
//   Packers 14, Bears 7       Fighting beats Normal (Bewear), Water beats
//                             Rock (Politoed), Ice beats Flying (Glastrier)
//   Chiefs 7, Raiders 14      Fire beats Steel (Ho-Oh), Dark beats Ghost
//                             (Darkrai), Water beats Fire (Sharpedo)
//   Steelers 14, Ravens 7     Fire beats Steel (Chandelure), Rock beats
//                             Flying (Bastiodon), Electric beats Flying
//                             (Electivire)
//   49ers 7, Seahawks 14      Fairy beats Fighting (Dachsbun), Ground beats
//                             Steel (Seismitoad), Water beats Fire (Kyogre)
//   Cowboys 14, Eagles 7      Flying beats Grass (Lugia), Psychic beats
//                             Fighting (Jirachi), Electric beats Flying
//                             (Rotom)
//
// Names and colors only: no logos, helmets or wordmarks. The cover, the
// closing slide and the caption never say which teams are inside. The
// design is scripts/templates/nfl.mjs and slides/nfl.css.

const kebab = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

// One rivalry as its two slides. `n` is the game's number in the part.
// Both entries carry both teams (`teams`, and `team` with all six) so the
// sprite and team checks see them; `verdict: true` marks the second slide.
const game = (n, g) => {
  const name = `${g.home.name} vs ${g.away.name}`;
  const shared = { ...g, game: n, teams: [g.home.team, g.away.team], team: [...g.home.team, ...g.away.team] };
  const no = (i) => String(i).padStart(2, '0');
  return [
    { ...shared, file: `${no(n * 2)}-${kebab(name)}`, name, kind: 'kickoff', bg: g.home.color },
    { ...shared, file: `${no(n * 2 + 1)}-${kebab(name)}-final`, name: `${name}: the final`, kind: 'final', verdict: true, bg: g.away.color },
  ];
};

const GAMES = [
  {
    tagline: 'The NFL’s oldest rivalry, since 1921',
    weather: 'snow',
    home: {
      name: 'Packers', color: '#1A5C3A', accent: '#FFB612', emblem: 'cheese',
      team: [
        ['Miltank', ['Normal'], 'Where every cheesehead’s cheese comes from'],
        ['Politoed', ['Water'], 'Green, gold and born to do the Lambeau Leap'],
        ['Glastrier', ['Ice'], 'At home on the frozen tundra of Lambeau'],
      ],
    },
    away: {
      name: 'Bears', color: '#0F1E4A', accent: '#F0561D', emblem: 'paw',
      team: [
        ['Bewear', ['Normal', 'Fighting'], 'A bear that hits like the ’85 defense'],
        ['Tyranitar', ['Rock', 'Dark'], 'A true Monster of the Midway'],
        ['Tornadus', ['Flying'], 'The Windy City’s own storm'],
      ],
    },
    drives: [
      { beats: ['Fighting', 'Normal'], why: 'One bear hug and the dairy is closed.' },
      { beats: ['Water', 'Rock'], why: 'Rain on the monster. The Leap is good.' },
      { beats: ['Ice', 'Flying'], why: 'The wind freezes solid on the tundra.' },
    ],
  },
  {
    tagline: 'Bad blood since the AFL, 1960',
    weather: 'embers',
    home: {
      name: 'Chiefs', color: '#C8102E', accent: '#FFC62A', emblem: 'arrow',
      team: [
        ['Ho-Oh', ['Fire', 'Flying'], 'Red and gold royalty for Chiefs Kingdom'],
        ['Decidueye', ['Grass', 'Ghost'], 'A sharpshooting archer, made for Arrowhead'],
        ['Torkoal', ['Fire'], 'Smokes all day like Kansas City barbecue'],
      ],
    },
    away: {
      name: 'Raiders', color: '#17191D', accent: '#C3CBD1', emblem: 'swords',
      team: [
        ['Doublade', ['Steel', 'Ghost'], 'Two crossed swords, ready to raid'],
        ['Darkrai', ['Dark'], 'Came straight out of the Black Hole'],
        ['Sharpedo', ['Water', 'Dark'], 'Called the bully of the sea. Very Raiders.'],
      ],
    },
    drives: [
      { beats: ['Fire', 'Steel'], why: 'Sacred fire melts both swords.' },
      { beats: ['Dark', 'Ghost'], why: 'The arrow vanishes in the Black Hole.' },
      { beats: ['Water', 'Fire'], why: 'The smoker gets soaked. Just win, baby.' },
    ],
  },
  {
    tagline: 'The hardest hits in the AFC North',
    weather: 'sparks',
    home: {
      name: 'Steelers', color: '#1B1C20', accent: '#FFB612', emblem: 'towel',
      team: [
        ['Registeel', ['Steel'], 'Forged in the Steel City'],
        ['Bastiodon', ['Rock', 'Steel'], 'A living wall. The Steel Curtain itself.'],
        ['Electivire', ['Electric'], 'Black and gold, built like a linebacker'],
      ],
    },
    away: {
      name: 'Ravens', color: '#3A1C8F', accent: '#C9B6FF', emblem: 'feather',
      team: [
        ['Chandelure', ['Ghost', 'Fire'], 'Purple flames, gothic as a Poe poem'],
        ['Yveltal', ['Dark', 'Flying'], 'A giant dark bird, scary as that defense'],
        ['Corviknight', ['Flying', 'Steel'], 'Literally the Raven Pokémon, in armor'],
      ],
    },
    drives: [
      { beats: ['Fire', 'Steel'], why: 'Even Pittsburgh steel has a melting point.' },
      { beats: ['Rock', 'Flying'], why: 'Nothing flies through the Steel Curtain.' },
      { beats: ['Electric', 'Flying'], why: 'Metal armor in a lightning storm. Ouch.' },
    ],
  },
  {
    tagline: 'The NFC West’s loudest feud',
    weather: 'rain',
    home: {
      name: '49ers', color: '#A3080C', accent: '#E0BB6C', emblem: 'pickaxe',
      team: [
        ['Dachsbun', ['Fairy'], 'Fresh San Francisco sourdough'],
        ['Gholdengo', ['Steel', 'Ghost'], 'Solid gold, straight from the 1849 rush'],
        ['Moltres', ['Fire', 'Flying'], 'Red and gold, burning for the Faithful'],
      ],
    },
    away: {
      name: 'Seahawks', color: '#0B2A52', accent: '#7ED321', emblem: 'flag',
      team: [
        ['Hawlucha', ['Fighting', 'Flying'], 'A hawk that hits like the Legion of Boom'],
        ['Seismitoad', ['Water', 'Ground'], 'Shakes the ground just like the 12s do'],
        ['Kyogre', ['Water'], 'Navy blue and brings the Seattle rain'],
      ],
    },
    drives: [
      { beats: ['Fairy', 'Fighting'], why: 'The lucha hawk can’t crack the crust.' },
      { beats: ['Ground', 'Steel'], why: 'The quake buries the gold again.' },
      { beats: ['Water', 'Fire'], why: 'Seattle rain puts the fire out.' },
    ],
  },
  {
    tagline: 'NFC East grudge match since 1960',
    weather: 'dust',
    home: {
      name: 'Cowboys', color: '#0C3A8C', accent: '#B9C7D6', emblem: 'hat',
      team: [
        ['Maractus', ['Grass'], 'Prickly, proud and built for Texas heat'],
        ['Jirachi', ['Steel', 'Psychic'], 'A lone star, still wishing for ring six'],
        ['Rotom', ['Electric', 'Ghost'], 'Lives inside that giant Jerry World screen'],
      ],
    },
    away: {
      name: 'Eagles', color: '#00545C', accent: '#E3E9EC', emblem: 'bell',
      team: [
        ['Lugia', ['Psychic', 'Flying'], 'Silver wings, just like the helmet'],
        ['Hitmonchan', ['Fighting'], 'Runs the Rocky steps every morning'],
        ['Braviary', ['Normal', 'Flying'], 'An actual eagle. Fly, Eagles, fly.'],
      ],
    },
    drives: [
      { beats: ['Flying', 'Grass'], why: 'Silver wings flatten the cactus.' },
      { beats: ['Psychic', 'Fighting'], why: 'The star sees every punch coming.' },
      { beats: ['Electric', 'Flying'], why: 'The big screen zaps the bird.' },
    ],
  },
];

export default {
  title: 'Your NFL team’s Pokémon team',

  // Made but not on TikTok yet. Remove this line once it is posted.
  unposted: true,

  // No teams named here: people should swipe to find theirs.
  tiktok: {
    title: 'Your NFL team vs its rival, Pokémon edition, Part 1',
    description: `Every NFL team gets three Pokémon, and so does its biggest rival. Then they play it out: three drives, and real type advantage scores the touchdown. Is your team in here, and does it win?

Think your team got robbed? Comment your team and its rival, and follow. They could kick off Part 2.`,
  },

  // Zekrom and Reshiram, rivals themselves, are on no team: the cover
  // gives nothing away. (cover-reshiram.png is already in sprites/.)
  cover: {
    file: '01-cover',
    pokemon: 'Zekrom',
    rival: 'Reshiram',
    kicker: 'Pokémon rivalry week',
    lines: ['Your NFL team', 'its biggest', 'rival'],
    rules: ['3 Pokémon a side', 'Real type matchups', 'One winner'],
    hook: 'Is your team in here? Does it win?',
    ask: 'Comment your team and follow. It could kick off Part 2.',
  },

  slides: GAMES.flatMap((g, i) => game(i + 1, g)),

  closing: {
    file: '12-closing',
    headline: 'Who plays next?',
    sub: 'Comment your team and its rival',
    follow: 'Follow for Part 2',
    note: '22 teams are still waiting for kickoff. Yours could be next.',
  },
};
