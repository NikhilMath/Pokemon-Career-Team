// Testing / Examples Part 4: the "guess" format.
//
// Guess first, answer second. One slide shows a team of six with no label
// and asks "Whose team is this?", with a few hints and a 3-2-1 countdown.
// The next slide is the same team in the same places, with the answer
// stamped across the top and the reason for each Pokémon filled in.
//
// A real series in this format would run several pairs of slides (mystery,
// answer, mystery, answer...). This example has one pair. The answer here
// is beach lovers; nothing on the cover, the mystery slide, the slide names
// or the caption says so.
//
// Both slides use the same TEAM list, so the Pokémon can't move between
// the question and the answer. Each entry is [name, [types], reason]; the
// reason is only drawn on the answer slide.

const TEAM = [
  ['Palossand', ['Ghost', 'Ground'], 'Sandcastle builder'],
  ['Exeggutor', ['Grass', 'Psychic'], 'Palm tree shade'],
  ['Wingull', ['Water', 'Flying'], 'Steals your fries'],
  ['Kingler', ['Water'], 'Rock pool crab'],
  ['Lapras', ['Water', 'Ice'], 'Floats all day'],
  ['Slowpoke', ['Water', 'Psychic'], 'Naps on the towel'],
];

// Hints tease the kind of person without naming the place. The answer
// slide shows them again, ticked off.
const HINTS = [
  'Lives for summer',
  'Never wears real shoes',
  'Always a bit sunburnt',
  'Checks the forecast',
];

export default {
  // On the site, a part of this series is named after its format.
  title: 'Guess first',
  format: 'guess',

  // The caption doesn't name the answer either.
  tiktok: {
    title: 'Guess whose Pokémon team this is, Part 1',
    description: `Six Pokémon and four hints. Guess who the team belongs to before you swipe to the answer.

Did you get it? Comment your guess, and tell me whose team I should hide next. Follow for Part 2.`,
  },

  // Psyduck, the confused one, is the mascot: it is not on any team. The
  // marker says Part 1 because this is what a first cover of the series
  // would look like (the example itself is Part 4 of Testing / Examples).
  cover: {
    file: '01-cover',
    bg: '#2A1458',
    pokemon: 'Psyduck',
    kicker: 'Guess the team',
    part: 'Part 1',
    lines: ['Whose', 'Pokémon', 'team?'],
    hook: 'Six Pokémon, four hints. Guess before you swipe.',
  },

  slides: [
    {
      file: '02-mystery-team',
      name: 'Mystery team',
      bg: '#2A1458',
      kicker: 'Round 1',
      question: ['Whose team', 'is this?'],
      hints: HINTS,
      next: 'Answer on the next slide',
      team: TEAM,
    },
    {
      file: '03-the-answer',
      name: 'The answer',
      bg: '#0E8FA8',
      reveal: true,
      kicker: 'It was...',
      answer: ['Beach', 'lovers'],
      hints: HINTS,
      ask: 'Did you guess it? Tell me below.',
      hold: 4,
      team: TEAM,
    },
  ],

  closing: {
    file: '04-closing',
    kicker: 'Round over',
    headline: 'Did you guess it?',
    steps: [
      ['Comment', 'whose team I should hide next'],
      ['Follow', 'so you get Part 2 first'],
    ],
  },

  // A fade from the question to the answer, and a longer look at the answer.
  video: { transition: 'fade', swipe: 0.25, cover: 1.8, item: 3.5, closing: 2.5 },
};
