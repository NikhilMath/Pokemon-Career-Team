// Birth months Part 2: May, December, February, June. The months are spread
// across the three parts in a random order; each team is picked for its
// month. Birthstones, flowers and seasons come from MONTHS in
// scripts/templates/months.mjs.

export default {
  title: 'Your birth month’s Pokémon team',

  // No months named here: people should swipe to find theirs.
  tiktok: {
    title: "Your birth month's Pokémon team, Part 2",
    hashtags: '#pokemon #birthmonth #pokemonteam #pokemontiktok #fyp',
    description: `Part 2 of 3. The months are in a random order, so is yours in this one? Swipe to find out.

Did your month get the right team? Tell me in the comments. Still waiting on yours? Follow so you don't miss Part 3.`,
  },

  cover: {
    file: '01-cover',
    pokemon: 'Pikachu',
    bg: '#047857',
    lines: ['Your', 'birth', 'month’s', 'Pokémon', 'team'],
  },

  months: [
    {
      file: '02-may',
      month: 'May',
      bg: '#047857',
      subtitle: 'Everything’s in bloom',
      team: [
        ['Roserade', ['Grass', 'Poison']],
        ['Xerneas', ['Fairy']],
        ['Flabébé', ['Fairy']],
        ['Ribombee', ['Bug', 'Fairy']],
        ['Vespiquen', ['Bug', 'Flying']],
        ['Vivillon', ['Bug', 'Flying']],
      ],
    },
    {
      file: '03-december',
      month: 'December',
      bg: '#0F766E',
      subtitle: 'Snow, lights and presents',
      team: [
        ['Delibird', ['Ice', 'Flying']],
        ['Stantler', ['Normal']],
        ['Abomasnow', ['Grass', 'Ice']],
        ['Chingling', ['Psychic']],
        ['Spheal', ['Ice', 'Water']],
        ['Regice', ['Ice']],
      ],
    },
    {
      file: '04-february',
      month: 'February',
      bg: '#7E22CE',
      subtitle: 'Valentine’s month, so love is in the air',
      team: [
        ['Luvdisc', ['Water']],
        ['Enamorus', ['Fairy', 'Flying']],
        ['Swoobat', ['Psychic', 'Flying']],
        ['Smoochum', ['Ice', 'Psychic']],
        ['Spritzee', ['Fairy']],
        ['Wigglytuff', ['Normal', 'Fairy']],
      ],
    },
    {
      file: '05-june',
      month: 'June',
      bg: '#BE185D',
      subtitle: 'First days of summer and beach trips',
      team: [
        ['Sunflora', ['Grass']],
        ['Wingull', ['Water', 'Flying']],
        ['Buizel', ['Water']],
        ['Pyukumuku', ['Water']],
        ['Corsola', ['Water', 'Rock']],
        ['Groudon', ['Ground']],
      ],
    },
  ],

  closing: {
    file: '06-closing',
    bg: '#0F172A',
    sub: 'Comment your birthday and tell me if your team fits.',
  },
};
