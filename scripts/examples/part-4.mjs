// Testing / Examples Part 4: the "card" format, to see what it looks like.
//
// The idea: instead of six Pokémon in a grid, each slide is ONE collectible
// trainer card for a kind of person ("Trainer class: The Introvert"). The
// card has what a real card has: an ID number, a big picture of the partner
// Pokémon, the other five team members listed like attacks with the reason
// each is there, a signature move with a power number, a weakness, a joke
// "catch rate", a gym badge and a line of flavor text, all inside a shiny
// foil border.
//
// A slide is:
//   name      what the site calls the slide (unique)
//   klass     the trainer class printed on the card, e.g. 'The Introvert'
//   size      (optional) font size of the class name in px, if it is long
//   id        the card's ID number
//   meter     [label, value]: the joke stat in the card's top corner
//   bg, bg2   the table the card sits on (top and bottom colors)
//   accent    the card's ink color for labels and bars
//   team      six Pokémon as [name, [types], reason]. The FIRST one is the
//             partner, drawn big in the picture window; the other five are
//             the rows under it.
//   move      { name, text, power }: the signature move
//   weakness  one short line
//   catchRate { value, note }
//   badge     { name, shape }: shape is 'moon' or 'spiral' (drawn in card.mjs)
//   flavor    the italic line at the bottom of the card
//
// The cover shows a face-down mystery card, so it gives no class away.
// Slides are written to slides/examples-part-4/. The design is in
// scripts/templates/examples/card.mjs.

export default {
  // On the site, a part of this series is named after its format.
  title: 'Trainer card',
  format: 'card',

  // No classes named here: people should swipe to see the cards.
  tiktok: {
    title: 'Your Pokémon trainer card based on your personality, Part 1',
    description: `Every personality gets its own trainer card: a team of six, a signature move, a weakness and a badge. Swipe to see if one of these is yours.

Not in here? Comment your personality and I'll print your card next. Follow for Part 2.`,
  },

  cover: {
    file: '01-cover',
    bg: '#17133A', bg2: '#060414',
    // What a real series' first cover would say (this is Examples Part 4).
    part: 'Part 1',
    kicker: 'Trainer cards',
    lines: ['What’s your', 'trainer card?'],
    hook: 'Your personality picks the team.',
  },

  slides: [
    {
      file: '02-the-introvert',
      name: 'The Introvert',
      klass: 'The Introvert',
      id: '0417',
      meter: ['Social battery', '12%'],
      bg: '#2B2A6B', bg2: '#0B0A24',
      accent: '#3B2F8F',
      // Snorlax would rather stay in and nap, Shuckle lives inside its shell, Mimikyu hides under a costume so nobody looks at it, Umbreon only comes out at night, Slowpoke takes days to react to anything, and Cloyster stays shut and only opens for a moment.
      team: [
        ['Snorlax', ['Normal'], 'Cancelled plans? Perfect.'],
        ['Shuckle', ['Bug', 'Rock'], 'Never leaves the shell'],
        ['Mimikyu', ['Ghost', 'Fairy'], 'Wears a mask to socialize'],
        ['Umbreon', ['Dark'], 'Only goes out after dark'],
        ['Slowpoke', ['Water', 'Psychic'], 'Texts back three days later'],
        ['Cloyster', ['Water', 'Ice'], 'Opens up to two people'],
      ],
      move: { name: 'Irish Goodbye', text: 'Gone before anyone notices.', power: '90' },
      weakness: 'Surprise phone calls',
      catchRate: { value: '3%', note: 'Flees small talk' },
      badge: { name: 'Do Not Disturb Badge', shape: 'moon' },
      flavor: 'Recharges alone. Loves you from a distance.',
    },
    {
      file: '03-the-overthinker',
      name: 'The Overthinker',
      klass: 'The Overthinker',
      size: 104,
      id: '0903',
      meter: ['Open tabs', '47'],
      bg: '#0F5C5C', bg2: '#041C1F',
      accent: '#0B5563',
      // Psyduck always has a headache, Metagross has four brains linked together, Girafarig's tail is a second head with its own mind, Noctowl is awake all night, Xatu stares at the past and the future all day, and Unown are letters, so they are the text being reread.
      team: [
        ['Psyduck', ['Water'], 'Thought its way into a headache'],
        ['Metagross', ['Steel', 'Psychic'], 'Four brains, all worried'],
        ['Girafarig', ['Normal', 'Psychic'], 'Second head, second guesses'],
        ['Noctowl', ['Normal', 'Flying'], 'Wide awake at 3 a.m.'],
        ['Xatu', ['Psychic', 'Flying'], 'Sees every worst case coming'],
        ['Unown', ['Psychic'], 'Reads into every text'],
      ],
      move: { name: 'Replay', text: 'Relives one chat from 2019.', power: '40x' },
      weakness: '“We need to talk”',
      catchRate: { value: '50%', note: 'Still deciding' },
      badge: { name: 'Spiral Badge', shape: 'spiral' },
      flavor: 'Drafted this text nine times. Still has not sent it.',
    },
  ],

  closing: {
    file: '04-closing',
    bg: '#17133A', bg2: '#060414',
    headline: 'Which class are you?',
    slot: 'Your card here',
    lines: ['Comment your personality.', 'I’ll print your card next.'],
    follow: 'Follow for Part 2',
  },
};
