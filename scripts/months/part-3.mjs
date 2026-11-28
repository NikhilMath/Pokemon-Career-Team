// Birth months Part 3: September, November, July, April. The months are spread
// across the three parts in a random order; each team is picked for its
// month. Birthstones, flowers and seasons come from MONTHS in
// scripts/templates/months.mjs.

export default {
  title: 'Your birth month’s Pokémon team',

  tiktok: {
    title: "Your birth month's Pokémon team, Part 3",
    description: `Is your birth month in Part 3? The months are in a random order, so keep swiping.

September: Uxie is the legendary of knowledge, Kadabra is studying, Applin is the apple for the teacher, Nuzleaf is the first leaf to fall, and Ursaluna is out under the harvest moon.

November: Calyrex is literally the King of Bountiful Harvest, Greedent and Swalot are going back for thirds, Tropius brought the fruit, Dachsbun is the dinner rolls, and Furret is napping it off.

July: Voltorb is the fireworks, Braviary is the bald eagle, Moltres and Torkoal are the heat wave, and Vanillish is the ice cream that saves you.

April: Kyogre brings the April showers, Politoed loves the rain, Mimikyu and Impidimp are pulling April Fools' pranks, and Buneary and Togepi are the Easter bunny and the egg.

Did your month get the right team? Tell me in the comments. That's all 12 months. Comment what series I should do next and follow so you don't miss it.`,
  },

  cover: {
    file: '01-cover',
    pokemon: 'Mew',
    bg: '#1D4ED8',
    lines: ['Your', 'birth', 'month’s', 'Pokémon', 'team'],
  },

  months: [
    {
      file: '02-september',
      month: 'September',
      bg: '#1D4ED8',
      subtitle: 'Back to school as the leaves start to turn',
      team: [
        ['Kadabra', ['Psychic']],
        ['Applin', ['Grass', 'Dragon']],
        ['Ursaluna', ['Ground', 'Normal']],
        ['Nuzleaf', ['Grass', 'Dark']],
        ['Rowlet', ['Grass', 'Flying']],
        ['Uxie', ['Psychic']],
      ],
    },
    {
      file: '03-november',
      month: 'November',
      bg: '#A16207',
      subtitle: 'Big feasts, falling leaves and naps after dinner',
      team: [
        ['Greedent', ['Normal']],
        ['Tropius', ['Grass', 'Flying']],
        ['Swalot', ['Poison']],
        ['Furret', ['Normal']],
        ['Dachsbun', ['Fairy']],
        ['Calyrex', ['Psychic', 'Grass']],
      ],
    },
    {
      file: '04-july',
      month: 'July',
      bg: '#DC2626',
      subtitle: 'Fireworks, heat waves and ice cream',
      team: [
        ['Voltorb', ['Electric']],
        ['Braviary', ['Normal', 'Flying']],
        ['Torkoal', ['Fire']],
        ['Flareon', ['Fire']],
        ['Vanillish', ['Ice']],
        ['Moltres', ['Fire', 'Flying']],
      ],
    },
    {
      file: '05-april',
      month: 'April',
      bg: '#475569',
      subtitle: 'Rain showers, pranks and Easter eggs',
      team: [
        ['Politoed', ['Water']],
        ['Kyogre', ['Water']],
        ['Mimikyu', ['Ghost', 'Fairy']],
        ['Impidimp', ['Dark', 'Fairy']],
        ['Buneary', ['Normal']],
        ['Togepi', ['Fairy']],
      ],
    },
  ],

  closing: {
    file: '06-closing',
    bg: '#0F172A',
    sub: 'Comment your birthday and tell me if your team fits.',
  },
};
