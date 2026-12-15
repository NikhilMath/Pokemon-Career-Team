// Testing / Examples Part 5: the "evolve" format.
//
// Instead of a team of six, each slide is ONE partner that grows up with
// you: a three-stage evolution line tells a story over time (day one, six
// months in, five years in). Every stage has its own label, a level, the
// Pokémon and a one-line caption, and the arrow between two stages says
// what happened in between. Two slides here to show the range: going to the
// gym, and learning to cook.
//
// A slide is:
//   file, name     the slide's file and the label the site shows
//   subject        the big title on the slide
//   bg, bg2        background, top and bottom
//   accent, ink    the highlight colour and the text colour that sits on it
//   team           the three stages in order, each
//                  [Pokémon, [types], stage label, level, caption, what
//                  happened before this stage (on the arrow; none on the first)]
//
// The gym line is Larvitar, Pupitar, Tyranitar and not Machop, Machoke,
// Machamp, because sprites/ has no Machoke artwork (and Pupitar, a shell
// that can't move its arms, is the better joke for month six anyway).

export default {
  // On the site, a part of this series is named after its format.
  title: 'One evolving partner',
  format: 'evolve',
  // The whole idea is one evolution line, so the no-shared-line rule is off.
  oneLine: true,

  // Nothing here names a subject or a Pokémon: people should swipe.
  tiktok: {
    title: 'Your Pokémon partner evolves with you, Part 1',
    description: `One partner, three stages: day one, six months in and five years in. Swipe to see which stage you are at.

What should evolve next? Comment a hobby, a job or a habit and follow for Part 2.`,
  },

  // The cover shows the best-known evolution line, which is in none of the
  // slides, so it explains the format without giving a slide away.
  cover: {
    file: '01-cover',
    bg: '#1B1464', bg2: '#0A0730',
    accent: '#FFD23F', ink: '#1B1464',
    part: 'Part 1',
    kicker: 'One partner. Three stages.',
    lines: ['Your', 'partner', 'evolves', 'with you'],
    line: [['Pichu', 'Lv. 1'], ['Pikachu', 'Lv. 30'], ['Raichu', 'Lv. 99']],
    say: 'What? Your partner is evolving!',
    hook: 'Day one or five years in: which stage are you?',
  },

  slides: [
    {
      file: '02-gym',
      name: 'Going to the gym',
      subject: 'Going to the gym',
      bg: '#2B3A55', bg2: '#0E1422',
      accent: '#C6FF3D', ink: '#0E1422',
      team: [
        ['Larvitar', ['Rock', 'Ground'], 'Day one', 5, 'Tiny. Eats a mountain of snacks "for the gains".'],
        ['Pupitar', ['Rock', 'Ground'], 'Six months in', 30, 'So sore it cannot lift its arms. Calls it a bulk.', '180 protein shakes later'],
        ['Tyranitar', ['Rock', 'Dark'], 'Five years in', 55, 'Turns sideways to fit through doors. Never skips leg day.', 'One new wardrobe later'],
      ],
    },
    {
      file: '03-cooking',
      name: 'Learning to cook',
      subject: 'Learning to cook',
      bg: '#B3261E', bg2: '#3A0A0A',
      accent: '#FFC93C', ink: '#3A0A0A',
      team: [
        ['Torchic', ['Fire'], 'Day one', 5, 'Sets off the smoke alarm making toast.'],
        ['Combusken', ['Fire', 'Fighting'], 'Six months in', 16, 'Knows one recipe. Makes it for every guest.', '40 burnt dinners later'],
        ['Blaziken', ['Fire', 'Fighting'], 'Five years in', 36, 'No recipe, no timer. Flips the pan with its wrists on fire.', 'One good knife later'],
      ],
    },
  ],

  closing: {
    file: '04-closing',
    bg: '#1B1464', bg2: '#0A0730',
    accent: '#FFD23F', ink: '#1B1464',
    kicker: 'Your turn',
    headline: 'What should evolve next?',
    ask: 'Comment a hobby, a job or a habit. It gets a partner that grows up with it.',
    follow: 'Follow for Part 2',
  },
};
