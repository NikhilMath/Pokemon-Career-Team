// Birthdays Part 2: June 2 and April 12 first (the birthdays people
// commented), then six more random dates.
// Slides are written to slides/birthdays-part-2/ and exported to
// export/birthdays-part-2/.
//
// Each date: `bg`/`bg2` are the cake's colors (top to bottom; `bg` is also
// the date's color on the frosting), picked from its birthstone. Each team
// member is [name, types, why]; the first is the birthday Pokémon (Pokédex
// number = day of the year) and the second is the reverse birthday Pokémon
// (#1026 minus the day); both tags are written for them.

export default {
  // Posted. Frozen parts are never rebuilt or re-exported, so their slides
  // stay exactly as they went out, whatever changes in later parts.
  frozen: true,

  title: 'Your birthday’s Pokémon team',
  reverse: true,

  // No dates named here: people should swipe to find theirs. The reverse
  // birthday Pokémon is explained here, once.
  tiktok: {
    title: "Your birthday's Pokémon team, Part 2",
    description: `Is your birthday in here? Swipe to find out. Every date has a birthday Pokémon, the one whose Pokédex number matches the day of the year. New this part: a reverse birthday Pokémon, counting the same day back from the end of the Pokédex.

Comment your birthday and it'll be in the next video. Don't forget to follow so you see it.`,
  },

  // Slurpuff, the Pokémon that smells out sweets like cake.
  cover: {
    file: '01-cover',
    pokemon: 'Slurpuff',
    lines: ['Your birthday’s', 'Pokémon team'],
    ask: 'Comment your birthday and it’ll be in the next video',
  },

  birthdays: [
    {
      file: '02-june-2',
      date: 'June 2',
      bg: '#EC4899', bg2: '#701A4B', // pink pearl
      // Day 154 is #154 Meganium; reverse #872 is Snom. Pearl is the birthstone, so Palkia from Pokémon Pearl and Spoink with the pearl on its head. Girafarig has two heads, Gemini's two sides, and Volbeat lights up early summer nights like a firefly.
      team: [
        ['Meganium', ['Grass']],
        ['Snom', ['Ice', 'Bug']],
        ['Palkia', ['Water', 'Dragon'], 'Pokémon Pearl'],
        ['Spoink', ['Psychic'], 'Pearl on its head'],
        ['Girafarig', ['Normal', 'Psychic'], 'Gemini two sides'],
        ['Volbeat', ['Bug'], 'Summer fireflies'],
      ],
    },
    {
      file: '03-april-12',
      date: 'April 12',
      bg: '#64748B', bg2: '#1E293B', // diamond
      // Day 103 is #103 Exeggutor; reverse #923 is Pawmot. Diamond is the birthstone, so Dialga from Pokémon Diamond and Carbink, a living jewel. Dubwool is Aries' ram, and Lotad waits under its lily pad for April showers.
      team: [
        ['Exeggutor', ['Grass', 'Psychic']],
        ['Pawmot', ['Electric', 'Fighting']],
        ['Dialga', ['Steel', 'Dragon'], 'Pokémon Diamond'],
        ['Carbink', ['Rock', 'Fairy'], 'Diamond sparkle'],
        ['Dubwool', ['Normal'], 'Aries ram'],
        ['Lotad', ['Water', 'Grass'], 'April showers'],
      ],
    },
    {
      file: '04-april-13',
      date: 'April 13',
      bg: '#38BDF8', bg2: '#0C4A6E', // icy diamond (April 12 has the slate one)
      // Day 104 is #104 Cubone; reverse #922 is Pawmo (the day before has Pawmot). Diancie is a diamond jewel, Mareep is Aries' ram, Cherrim opens for spring, and Sceptile is spring green.
      team: [
        ['Cubone', ['Ground']],
        ['Pawmo', ['Electric', 'Fighting']],
        ['Diancie', ['Rock', 'Fairy'], 'Diamond jewel'],
        ['Mareep', ['Electric'], 'Aries ram'],
        ['Cherrim', ['Grass'], 'Spring blossoms'],
        ['Sceptile', ['Grass'], 'Spring green'],
      ],
    },
    {
      file: '05-february-9',
      date: 'February 9',
      bg: '#9333EA', bg2: '#3B0764', // amethyst
      // Day 40 is #040 Wigglytuff; reverse #986 is Brute Bonnet. Latias, red and white with a heart-like shape, is Valentine's week. Gengar is amethyst purple, Azumarill carries water for Aquarius, and Cubchoo means it's still winter.
      team: [
        ['Wigglytuff', ['Normal', 'Fairy']],
        ['Brute Bonnet', ['Grass', 'Dark']],
        ['Latias', ['Dragon', 'Psychic'], 'Valentine’s week'],
        ['Gengar', ['Ghost', 'Poison'], 'Amethyst purple'],
        ['Azumarill', ['Water', 'Fairy'], 'Aquarius water'],
        ['Cubchoo', ['Ice'], 'Still winter'],
      ],
    },
    {
      file: '06-july-29',
      date: 'July 29',
      bg: '#E11D48', bg2: '#881337', // ruby
      // Day 211 is #211 Qwilfish; reverse #815 is Cinderace. Ruby is the birthstone, so Groudon from Pokémon Ruby. Litleo is Leo's lion, Psyduck is pool days, and Torkoal is the summer heat.
      team: [
        ['Qwilfish', ['Water', 'Poison']],
        ['Cinderace', ['Fire']],
        ['Groudon', ['Ground'], 'Pokémon Ruby'],
        ['Litleo', ['Fire', 'Normal'], 'Leo lion'],
        ['Psyduck', ['Water'], 'Pool days'],
        ['Torkoal', ['Fire'], 'Summer heat'],
      ],
    },
    {
      file: '07-september-3',
      date: 'September 3',
      bg: '#2563EB', bg2: '#172554', // sapphire
      // Day 247 is #247 Pupitar; reverse #779 is Bruxish. Sapphire is the birthstone, so Kyogre from Pokémon Sapphire and Mudkip, its starter. Gardevoir is Virgo's maiden, and Sunflora is the last of summer.
      team: [
        ['Pupitar', ['Rock', 'Ground']],
        ['Bruxish', ['Water', 'Psychic']],
        ['Kyogre', ['Water'], 'Pokémon Sapphire'],
        ['Mudkip', ['Water'], 'Sapphire’s starter'],
        ['Gardevoir', ['Psychic', 'Fairy'], 'Virgo maiden'],
        ['Sunflora', ['Grass'], 'Last of summer'],
      ],
    },
    {
      file: '08-january-18',
      date: 'January 18',
      bg: '#991B1B', bg2: '#3F0A0A', // garnet
      // Day 18 is #018 Pidgeot; reverse #1008 is Miraidon, the legendary. Skiddo is Capricorn's goat, Beartic is deep winter, Machamp is the New Year gym crowd, and Sableye snacks on gems like garnet.
      team: [
        ['Pidgeot', ['Normal', 'Flying']],
        ['Miraidon', ['Electric', 'Dragon']],
        ['Skiddo', ['Grass'], 'Capricorn goat'],
        ['Beartic', ['Ice'], 'Deep winter'],
        ['Machamp', ['Fighting'], 'New Year gym'],
        ['Sableye', ['Dark', 'Ghost'], 'Garnet snack'],
      ],
    },
    {
      file: '09-december-22',
      date: 'December 22',
      bg: '#06B6D4', bg2: '#164E63', // turquoise
      // Day 357 is #357 Tropius; reverse #669 is Flabébé. Regice is the first day of winter, Delibird is Christmas week, Gogoat is Capricorn's goat, and Vaporeon is turquoise blue.
      team: [
        ['Tropius', ['Grass', 'Flying']],
        ['Flabébé', ['Fairy']],
        ['Regice', ['Ice'], 'First day of winter'],
        ['Delibird', ['Ice', 'Flying'], 'Christmas week'],
        ['Gogoat', ['Grass'], 'Capricorn goat'],
        ['Vaporeon', ['Water'], 'Turquoise blue'],
      ],
    },
  ],

  closing: {
    file: '10-closing',
    headline: 'Is your birthday next?',
    sub: 'Comment your birthday and it’ll be in the next video. Don’t forget to follow so you see it.',
  },
};
