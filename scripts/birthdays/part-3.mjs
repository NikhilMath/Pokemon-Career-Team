// Birthdays Part 3: May 1, August 11, November 25, February 25, February 21
// and June 28 came from the comments, then two random dates: March 17 and
// October 9.
// Slides are written to slides/birthdays-part-3/ and exported to
// export/birthdays-part-3/. See part-2.mjs for how a date is laid out.

export default {
  // Posted. Frozen parts are never rebuilt or re-exported, so their slides
  // stay exactly as they went out, whatever changes in later parts.
  frozen: true,

  title: 'Your birthday’s Pokémon team',
  reverse: true,

  // No dates named here: people should swipe to find theirs. The reverse
  // birthday Pokémon is explained here, once.
  tiktok: {
    title: "Your birthday's Pokémon team, Part 3",
    description: `Lots of the birthdays in Part 3 came from your comments. Is yours here? Swipe to find out. Every date has a birthday Pokémon, the one whose Pokédex number matches the day of the year, and a reverse birthday Pokémon, counting the same day back from the end of the Pokédex.

Not in here? Comment your birthday and it'll be in the next video. Don't forget to follow so you see it.`,
  },

  // Togepi, the Pokémon that shares happiness with everyone at the party.
  cover: {
    file: '01-cover',
    pokemon: 'Togepi',
    lines: ['Your birthday’s', 'Pokémon team'],
    ask: 'More of your birthdays. Is yours here?',
  },

  birthdays: [
    {
      file: '02-may-1',
      date: 'May 1',
      bg: '#10B981', bg2: '#064E3B', // emerald
      // Day 122 is #122 Mr. Mime; reverse #904 is Overqwil. Emerald is the birthstone, so Rayquaza from Pokémon Emerald. Tauros is Taurus' bull, Comfey wears a May Day flower crown, and Bellossom is spring in bloom.
      team: [
        ['Mr. Mime', ['Psychic', 'Fairy']],
        ['Overqwil', ['Dark', 'Poison']],
        ['Rayquaza', ['Dragon', 'Flying'], 'Pokémon Emerald'],
        ['Tauros', ['Normal'], 'Taurus bull'],
        ['Comfey', ['Fairy'], 'May Day flowers'],
        ['Bellossom', ['Grass'], 'Spring in bloom'],
      ],
    },
    {
      file: '03-august-11',
      date: 'August 11',
      bg: '#84CC16', bg2: '#365314', // peridot
      // Day 224 is #224 Octillery; reverse #802 is Marshadow, the mythical. Jirachi grants wishes on shooting stars, and the Perseid meteor shower peaks this week. Pyroar is Leo's lion, Larvitar is peridot green, and Wingull is beach days.
      team: [
        ['Octillery', ['Water']],
        ['Marshadow', ['Fighting', 'Ghost']],
        ['Jirachi', ['Steel', 'Psychic'], 'Perseid shooting stars'],
        ['Pyroar', ['Fire', 'Normal'], 'Leo lion'],
        ['Larvitar', ['Rock', 'Ground'], 'Peridot green'],
        ['Wingull', ['Water', 'Flying'], 'Beach days'],
      ],
    },
    {
      file: '04-november-25',
      date: 'November 25',
      bg: '#F59E0B', bg2: '#78350F', // topaz
      // Day 330 is #330 Flygon; reverse #696 is Tyrunt. Zapdos is topaz yellow, Decidueye is Sagittarius' archer, Snorlax is the Thanksgiving feast, and Applin is pie season.
      team: [
        ['Flygon', ['Ground', 'Dragon']],
        ['Tyrunt', ['Rock', 'Dragon']],
        ['Zapdos', ['Electric', 'Flying'], 'Topaz yellow'],
        ['Decidueye', ['Grass', 'Ghost'], 'Sagittarius archer'],
        ['Snorlax', ['Normal'], 'Thanksgiving feast'],
        ['Applin', ['Grass', 'Dragon'], 'Pie season'],
      ],
    },
    {
      file: '05-february-25',
      date: 'February 25',
      bg: '#C084FC', bg2: '#581C87', // light amethyst (February 21 has the deep one)
      // Day 56 is #056 Mankey; reverse #970 is Glimmora. Articuno is the last of winter, Milotic is Pisces' water, Espeon is amethyst purple, and Politoed is Leap Day week (frogs leap).
      team: [
        ['Mankey', ['Fighting']],
        ['Glimmora', ['Rock', 'Poison']],
        ['Articuno', ['Ice', 'Flying'], 'Last of winter'],
        ['Milotic', ['Water'], 'Pisces water'],
        ['Espeon', ['Psychic'], 'Amethyst purple'],
        ['Politoed', ['Water'], 'Leap Day week'],
      ],
    },
    {
      file: '06-february-21',
      date: 'February 21',
      bg: '#7C3AED', bg2: '#2E1065', // deep amethyst
      // Day 52 is #052 Meowth; reverse #974 is Cetoddle. Tornadus is the late winter winds, Lumineon is Pisces' fish, Mismagius is amethyst purple, and Budew means spring is near.
      team: [
        ['Meowth', ['Normal']],
        ['Cetoddle', ['Ice']],
        ['Tornadus', ['Flying'], 'Late winter winds'],
        ['Lumineon', ['Water'], 'Pisces fish'],
        ['Mismagius', ['Ghost'], 'Amethyst purple'],
        ['Budew', ['Grass', 'Poison'], 'Spring is near'],
      ],
    },
    {
      file: '07-june-28',
      date: 'June 28',
      bg: '#818CF8', bg2: '#312E81', // moonstone
      // Day 180 is #180 Flaaffy; reverse #846 is Arrokuda. Moonstone is the birthstone, so Cresselia, the moon Pokémon. Krabby is Cancer's crab, Kecleon changes color like alexandrite (June's other stone), and Ludicolo is summer vacation.
      team: [
        ['Flaaffy', ['Electric']],
        ['Arrokuda', ['Water']],
        ['Cresselia', ['Psychic'], 'Moonstone glow'],
        ['Krabby', ['Water'], 'Cancer crab'],
        ['Kecleon', ['Normal'], 'Color-changing alexandrite'],
        ['Ludicolo', ['Water', 'Grass'], 'Summer vacation'],
      ],
    },
    {
      file: '08-march-17',
      date: 'March 17',
      bg: '#2DD4BF', bg2: '#134E4A', // aquamarine
      // Day 77 is #077 Ponyta; reverse #949 is Toedscruel. Virizion is St. Patrick's Day green, Lapras is aquamarine blue, Wishiwashi is Pisces' school of fish, and Cherubi blooms for the first day of spring.
      team: [
        ['Ponyta', ['Fire']],
        ['Toedscruel', ['Ground', 'Grass']],
        ['Virizion', ['Grass', 'Fighting'], 'St. Patrick’s Day green'],
        ['Lapras', ['Water', 'Ice'], 'Aquamarine blue'],
        ['Wishiwashi', ['Water'], 'Pisces school of fish'],
        ['Cherubi', ['Grass'], 'First day of spring'],
      ],
    },
    {
      file: '09-october-9',
      date: 'October 9',
      bg: '#FB7185', bg2: '#881337', // opal and pink tourmaline
      // Day 283 is #283 Surskit; reverse #743 is Ribombee. Ho-Oh's rainbow wings are opal's play of color, Sylveon is pink tourmaline, Hitmontop balances on its head like Libra's scales, and Pumpkaboo is pumpkin patch season.
      team: [
        ['Surskit', ['Bug', 'Water']],
        ['Ribombee', ['Bug', 'Fairy']],
        ['Ho-Oh', ['Fire', 'Flying'], 'Opal rainbow'],
        ['Sylveon', ['Fairy'], 'Pink tourmaline'],
        ['Hitmontop', ['Fighting'], 'Libra balance'],
        ['Pumpkaboo', ['Ghost', 'Grass'], 'Pumpkin patch'],
      ],
    },
  ],

  closing: {
    file: '10-closing',
    headline: 'Is your birthday next?',
    sub: 'Comment your birthday and it’ll be in the next video. Don’t forget to follow so you see it.',
  },
};
