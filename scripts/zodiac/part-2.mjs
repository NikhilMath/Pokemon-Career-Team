// Zodiac Part 2: Leo, Virgo, Libra, Scorpio.

export default {
  title: 'Your zodiac sign’s Pokémon team',

  // No signs named here: people should swipe to find theirs.
  tiktok: {
    title: "Your zodiac sign's Pokémon team, Part 2",
    description: `Part 2 of 3. Is your sign in this one? Swipe to find out.

Did your sign get the right team? Tell me in the comments. Still waiting on yours? Follow so you don't miss Part 3.`,
  },

  // Solgaleo, the sun lion, for Leo's part.
  cover: {
    file: '01-cover',
    pokemon: 'Solgaleo',
    bg: '#7C2D12',
    lines: ['Your', 'zodiac', 'sign’s', 'Pokémon', 'team'],
  },

  signs: [
    {
      file: '02-leo',
      sign: 'Leo',
      bg: '#EA580C',
      traits: ['Confident', 'Dramatic', 'Main character'],
      team: [
        ['Pyroar', ['Fire', 'Normal']],
        ['Solgaleo', ['Psychic', 'Steel']],
        ['Arcanine', ['Fire']],
        ['Volcarona', ['Bug', 'Fire']],
        ['Cinderace', ['Fire']],
        ['Tsareena', ['Grass']],
      ],
    },
    {
      file: '03-virgo',
      sign: 'Virgo',
      bg: '#4D7C0F',
      traits: ['Organized', 'Picky', 'Helpful'],
      team: [
        ['Gardevoir', ['Psychic', 'Fairy']],
        ['Metagross', ['Steel', 'Psychic']],
        ['Leavanny', ['Bug', 'Grass']],
        ['Florges', ['Fairy']],
        ['Indeedee', ['Psychic', 'Normal']],
        ['Bellossom', ['Grass']],
      ],
    },
    {
      file: '04-libra',
      sign: 'Libra',
      bg: '#DB2777',
      traits: ['Charming', 'Stylish', 'Indecisive'],
      team: [
        ['Milotic', ['Water']],
        ['Sylveon', ['Fairy']],
        ['Dragonair', ['Dragon']],
        ['Gothitelle', ['Psychic']],
        ['Butterfree', ['Bug', 'Flying']],
        ['Bronzong', ['Steel', 'Psychic']],
      ],
    },
    {
      file: '05-scorpio',
      sign: 'Scorpio',
      bg: '#9F1239',
      traits: ['Intense', 'Mysterious', 'Secretive'],
      team: [
        ['Drapion', ['Poison', 'Dark']],
        ['Gliscor', ['Ground', 'Flying']],
        ['Gengar', ['Ghost', 'Poison']],
        ['Umbreon', ['Dark']],
        ['Greninja', ['Water', 'Dark']],
        ['Mismagius', ['Ghost']],
      ],
    },
  ],

  closing: {
    file: '06-closing',
    bg: '#0B1026',
    sub: 'Did your sign get the right team? Tell me in the comments.',
  },
};
