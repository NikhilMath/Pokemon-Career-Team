// Birth months Part 2: May, December, February, June. The months are spread
// across the three parts in a random order; each team is picked for its
// month. Birthstones, flowers and seasons come from MONTHS in
// scripts/templates/months.mjs.

export default {
  title: 'Your birth month’s Pokémon team',

  tiktok: {
    title: "Your birth month's Pokémon team, Part 2",
    description: `Is your birth month in Part 2? The months are in a random order, so keep swiping.

May: Xerneas makes everything bloom, Roserade and Flabébé are May flowers, Ribombee and Vespiquen are busy pollinating, and Vivillon is the first butterfly of the year.

December: Delibird delivers the presents, Stantler is the reindeer, Abomasnow is the Christmas tree, Chingling is jingle bells, and Regice is the snowman.

February: Enamorus is the legendary of love, Luvdisc is a literal heart, Smoochum wants a kiss, Swoobat has a heart-shaped nose, and Spritzee is the perfume for date night.

June: Groudon and Sunflora bring the summer sun, Wingull is the seagull stealing your fries, and Pyukumuku is what you step on at the beach.

Did your month get the right team? Tell me in the comments. Part 3 has September, November, July and April. Follow so you don't miss it.`,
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
