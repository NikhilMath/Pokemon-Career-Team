// Birthdays Part 2: June 2 and April 12, the birthdays people commented.
// Slides are written to slides/birthdays-part-2/ and exported to
// export/birthdays-part-2/.
//
// Each date: `bg`/`bg2` are the cake's colors (top to bottom; `bg` is also
// the date's color on the frosting), picked from its birthstone. Each team
// member is [name, types, why]; the first is the birthday Pokémon (Pokédex
// number = day of the year) and the second is the reverse birthday Pokémon
// (#1026 minus the day); both tags are written for them.

export default {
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
  ],

  closing: {
    file: '04-closing',
    headline: 'Is your birthday next?',
    sub: 'Comment your birthday and it’ll be in the next video. Don’t forget to follow so you see it.',
  },
};
