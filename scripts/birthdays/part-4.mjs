// Birthdays Part 4: December 16 and December 12 came from the comments. More birthdays come
// before it's posted, so it stays marked wip (and Birthdays' size of 8 keeps
// the yellow yield sign on the site) until it has eight dates.
// Slides are written to slides/birthdays-part-4/ and exported to
// export/birthdays-part-4/. See part-2.mjs for how a date is laid out.

export default {
  // Still collecting birthdays from the comments.
  wip: true,

  title: 'Your birthday’s Pokémon team',
  reverse: true,

  // No dates named here: people should swipe to find theirs. The reverse
  // birthday Pokémon is explained here, once.
  tiktok: {
    title: "Your birthday's Pokémon team, Part 4",
    description: `More of your birthdays from the comments. Is yours here? Swipe to find out. Every date has a birthday Pokémon, the one whose Pokédex number matches the day of the year, and a reverse birthday Pokémon, counting the same day back from the end of the Pokédex.

Not in here? Comment your birthday and it'll be in the next video. Don't forget to follow so you see it.`,
  },

  // Swirlix, the cotton candy Pokémon that lives on sweets.
  cover: {
    file: '01-cover',
    pokemon: 'Swirlix',
    lines: ['Your birthday’s', 'Pokémon team'],
    ask: 'Your birthdays from the comments. Is yours here?',
  },

  birthdays: [
    {
      file: '02-december-16',
      date: 'December 16',
      bg: '#0EA5E9', bg2: '#0C4A6E', // turquoise
      drop: 30, // shorter drips: Castform's curl reaches high
      // Day 351 is #351 Castform; reverse #675 is Pangoro. Kyurem is the deep winter freeze, Decidueye is Sagittarius' archer, Stantler is Santa's reindeer, and Cryogonal is a snowflake.
      team: [
        ['Castform', ['Normal']],
        ['Pangoro', ['Fighting', 'Dark']],
        ['Kyurem', ['Dragon', 'Ice'], 'Deep winter freeze'],
        ['Decidueye', ['Grass', 'Ghost'], 'Sagittarius archer'],
        ['Stantler', ['Normal'], 'Santa’s reindeer'],
        ['Cryogonal', ['Ice'], 'Snowflake'],
      ],
    },
    {
      file: '03-december-12',
      date: 'December 12',
      bg: '#22D3EE', bg2: '#155E75', // light turquoise (December 16 has the deep one)
      drop: 30, // shorter drips, clear of the top row
      // Day 347 is #347 Anorith; reverse #679 is Honedge. Articuno brings the December snow, Decidueye is Sagittarius' archer, Abomasnow is the Christmas tree, and Delibird delivers presents.
      team: [
        ['Anorith', ['Rock', 'Bug']],
        ['Honedge', ['Steel', 'Ghost']],
        ['Articuno', ['Ice', 'Flying'], 'December snow'],
        ['Decidueye', ['Grass', 'Ghost'], 'Sagittarius archer'],
        ['Abomasnow', ['Grass', 'Ice'], 'Christmas tree'],
        ['Delibird', ['Ice', 'Flying'], 'Presents'],
      ],
    },
  ],

  closing: {
    file: '04-closing',
    headline: 'Is your birthday next?',
    sub: 'Comment your birthday and it’ll be in the next video. Don’t forget to follow so you see it.',
  },
};
