// Birth months Part 1: August, October, March, January. The months are spread
// across the three parts in a random order; each team is picked for its
// month. Birthstones, flowers and seasons come from MONTHS in
// scripts/templates/months.mjs.

export default {
  title: 'Your birth month’s Pokémon team',

  tiktok: {
    title: "Your birth month's Pokémon team, Part 1",
    description: `Is your birth month in Part 1? The months are in a random order, so keep swiping.

August: It's the dog days of summer, so the legendary dog Entei is here with Houndoom, Yamper and Lycanroc, and Maractus and Sandaconda can handle the hottest month.

October: Gourgeist is the jack-o'-lantern, Chandelure lights the haunted house, Crobat is the bat, and Giratina came straight from the Distortion World.

March: Chansey carries a lucky egg for St. Patrick's Day, Leafeon and Snivy are wearing green, and the legendary Tornadus is the March wind.

January: Articuno brings the blizzard, Glaceon and Beartic love the cold, Snom is bundled up, and Hariyama is at the gym for its New Year's resolution (until February).

Did your month get the right team? Tell me in the comments. Part 2 has May, December, February and June. Follow so you don't miss it.`,
  },

  cover: {
    file: '01-cover',
    pokemon: 'Eevee',
    bg: '#9F1239',
    lines: ['Your', 'birth', 'month’s', 'Pokémon', 'team'],
  },

  months: [
    {
      file: '02-august',
      month: 'August',
      bg: '#4D7C0F',
      subtitle: 'The dog days of summer',
      team: [
        ['Houndoom', ['Dark', 'Fire']],
        ['Yamper', ['Electric']],
        ['Lycanroc', ['Rock']],
        ['Maractus', ['Grass']],
        ['Sandaconda', ['Ground']],
        ['Entei', ['Fire']],
      ],
    },
    {
      file: '03-october',
      month: 'October',
      bg: '#C2410C',
      subtitle: 'Spooky season, all month long',
      team: [
        ['Gourgeist', ['Ghost', 'Grass']],
        ['Banette', ['Ghost']],
        ['Chandelure', ['Ghost', 'Fire']],
        ['Spiritomb', ['Ghost', 'Dark']],
        ['Crobat', ['Poison', 'Flying']],
        ['Giratina', ['Ghost', 'Dragon']],
      ],
    },
    {
      file: '04-march',
      month: 'March',
      bg: '#0E7490',
      subtitle: 'Lucky, green and windy, with spring on the way',
      team: [
        ['Chansey', ['Normal']],
        ['Leafeon', ['Grass']],
        ['Whimsicott', ['Grass', 'Fairy']],
        ['Tornadus', ['Flying']],
        ['Snivy', ['Grass']],
        ['Smoliv', ['Grass', 'Normal']],
      ],
    },
    {
      file: '05-january',
      month: 'January',
      bg: '#9F1239',
      subtitle: 'Snow days, cold mornings and gym resolutions',
      team: [
        ['Glaceon', ['Ice']],
        ['Beartic', ['Ice']],
        ['Snom', ['Ice', 'Bug']],
        ['Piloswine', ['Ice', 'Ground']],
        ['Articuno', ['Ice', 'Flying']],
        ['Hariyama', ['Fighting']],
      ],
    },
  ],

  closing: {
    file: '06-closing',
    bg: '#0F172A',
    sub: 'Comment your birthday and tell me if your team fits.',
  },
};
