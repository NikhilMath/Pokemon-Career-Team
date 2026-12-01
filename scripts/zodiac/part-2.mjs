// Zodiac Part 2: Leo, Virgo, Libra, Scorpio.

export default {
  // Posted. Frozen parts are never rebuilt or re-exported, so their slides
  // stay exactly as they went out, whatever changes in later parts.
  frozen: true,

  title: 'Your zodiac sign’s Pokémon team',

  tiktok: {
    title: "Your zodiac sign's Pokémon team, Part 2",
    hashtags: '#pokemon #zodiac #zodiacsigns #astrology #pokemonteam #fyp',
    description: `Part 2 of 3: Leo, Virgo, Libra and Scorpio. Find your sign.

Leo: Pyroar is the king of the jungle, Solgaleo is literally the sun, and Cinderace is always showing off.

Virgo: Metagross has a plan for the plan, Leavanny sews everything by hand, and Indeedee already cleaned up after you.

Libra: Milotic is the prettiest Pokémon there is, Bronzong keeps everything in balance, and Butterfree still can't pick a restaurant.

Scorpio: Drapion has the scorpion stinger, Gengar is lurking in your shadow, and Umbreon only comes out at night.

Did I get your sign right? Part 3 has Sagittarius, Capricorn, Aquarius and Pisces. Follow so you don't miss it.`,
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
