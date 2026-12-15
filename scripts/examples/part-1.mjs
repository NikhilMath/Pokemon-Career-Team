// Testing / Examples Part 1: the "reveal" format, made to be posted as a
// video. One team of six, shown one Pokémon at a time. The first slide
// after the cover has all six as black shapes with "???" for names; each
// slide after it is the same picture with one more Pokémon shown in color
// with its name and reason, so the video looks like the team being
// uncovered. Nothing moves between slides: only `revealed` changes.
//
// Subject: night owls. The six are defined once, in TEAM, in the order they
// are revealed, and every slide uses that same list.
// Slides are written to slides/examples-part-1/. The design is in
// scripts/templates/examples/reveal.mjs.

// Umbreon's rings glow at night, Rotom lives inside electronics (the phone
// you are still on), Gengar hides in shadows, Chandelure is the lamp that
// never goes off, Noctowl is the night owl itself, and Snorlax, saved for
// last, is what the next morning looks like.
export const TEAM = [
  ['Umbreon', ['Dark'], 'Glows after midnight'],
  ['Rotom', ['Electric', 'Ghost'], 'On your phone at 3 a.m.'],
  ['Gengar', ['Ghost', 'Poison'], 'Only comes out after dark'],
  ['Chandelure', ['Ghost', 'Fire'], 'Lights are still on'],
  ['Noctowl', ['Normal', 'Flying'], 'The actual night owl'],
  ['Snorlax', ['Normal'], 'You, the next morning'],
];

const BG = '#14123A';
const NAMES = ['All hidden', 'First reveal', 'Second reveal', 'Third reveal', 'Fourth reveal', 'Fifth reveal', 'Full team'];
const FILES = ['02-all-hidden', '03-first-reveal', '04-second-reveal', '05-third-reveal', '06-fourth-reveal', '07-fifth-reveal', '08-full-team'];

export default {
  // On the site, a part of this series is named after its format.
  title: 'Reveal video',
  format: 'reveal',

  // No Pokémon named here: the video is the reveal.
  tiktok: {
    title: 'Your Pokémon team if you are a night owl, Part 1',
    description: `Six Pokémon for everyone who is still awake, revealed one at a time. How many can you guess from the shapes before they show up?

Comment who should get a team next and follow for Part 2.`,
  },

  // Hoothoot is on the cover and the closing slide only; it is not on the team.
  cover: {
    file: '01-cover',
    bg: BG,
    pokemon: 'Hoothoot',
    kicker: 'Your Pokémon team',
    lines: ['If you are a', 'night owl'],
    hook: 'Six Pokémon. Revealed one at a time.',
  },

  // What the top of every reveal slide says.
  heading: { kicker: 'Your Pokémon team', title: 'Night owl' },

  // Seven slides, the same except for how many of the six are shown.
  slides: NAMES.map((name, revealed) => ({
    file: FILES[revealed],
    name,
    bg: BG,
    revealed,
    team: TEAM,
    // The full team stays up longer in the video so it can be read.
    ...(revealed === TEAM.length ? { hold: 2.2 } : {}),
  })),

  closing: {
    file: '09-closing',
    pokemon: 'Hoothoot',
    headline: 'Still awake?',
    lines: ['Still', 'awake?'],
    ask: 'Comment who gets a team next',
    follow: 'Follow for Part 2',
  },

  // Hard cuts would hide the reveal, so each slide fades into the next.
  video: { transition: 'fade', swipe: 0.18, cover: 1.6, item: 1.3, closing: 2.5 },
};
