// Birthdays Part 1: eight random dates (one from each of eight months, in
// the order they were drawn). Later parts are the birthdays people comment.
// Slides are written to slides/birthdays-part-1/ and exported to
// export/birthdays-part-1/.
//
// Each date: `bg`/`bg2` are the cake's colors (top to bottom; `bg` is also
// the date's color on the frosting), picked from its birthstone. Each team
// member is [name, types, why]; the first is the birthday Pokémon, whose
// Pokédex number is the date's day of the year (its tag is written for it).

export default {
  title: 'Your birthday’s Pokémon team',

  // No dates named here: people should swipe to find theirs.
  tiktok: {
    title: "Your birthday's Pokémon team, Part 1",
    hashtags: '#pokemon #birthday #pokedex #pokemonteam #pokemontiktok #fyp',
    description: `Is your birthday in here? Swipe to find out. Every date has its own birthday Pokémon: the one whose Pokédex number matches the day of the year.

Comment your birthday and it'll be in the next video. Don't forget to follow so you see it.`,
  },

  // Alcremie, the Pokémon made of cake and cream.
  cover: {
    file: '01-cover',
    pokemon: 'Alcremie',
    lines: ['Your birthday’s', 'Pokémon team'],
    ask: 'Comment your birthday and it’ll be in the next video',
  },

  birthdays: [
    {
      file: '02-july-14',
      date: 'July 14',
      bg: '#E11D48', bg2: '#7F1D3A', // ruby
      // Day 196 is #196 Espeon. Ruby is the birthstone, so Groudon from Pokémon Ruby and Torchic, its starter. Krabby is Cancer's crab, Wingull is beach days, Sunflora is midsummer sun.
      team: [
        ['Espeon', ['Psychic']],
        ['Groudon', ['Ground'], 'Pokémon Ruby'],
        ['Torchic', ['Fire'], 'Ruby’s starter'],
        ['Krabby', ['Water'], 'Cancer crab'],
        ['Wingull', ['Water', 'Flying'], 'Beach days'],
        ['Sunflora', ['Grass'], 'Midsummer sun'],
      ],
    },
    {
      file: '03-march-31',
      date: 'March 31',
      bg: '#0EA5E9', bg2: '#0C4A6E', // aquamarine
      // Day 91 is #091 Cloyster. Suicune purifies water (aquamarine), Mareep is Aries' ram, Primeape is the Aries temper, Bellossom is spring, and Zorua is the prank the night before April Fools.
      team: [
        ['Cloyster', ['Water', 'Ice']],
        ['Suicune', ['Water'], 'Aquamarine waters'],
        ['Mareep', ['Electric'], 'Aries ram'],
        ['Primeape', ['Fighting'], 'Aries temper'],
        ['Bellossom', ['Grass'], 'First spring flowers'],
        ['Zorua', ['Dark'], 'April Fools’ eve'],
      ],
    },
    {
      file: '04-november-16',
      date: 'November 16',
      bg: '#F59E0B', bg2: '#7C3A0A', // topaz
      // Day 321 is #321 Wailord. Darkrai is Scorpio's mysterious side, Drapion is the scorpion, Umbreon only comes out at night, Sawsbuck wears fall leaves, and Sableye eats gems like topaz.
      team: [
        ['Wailord', ['Water']],
        ['Darkrai', ['Dark'], 'Scorpio mystery'],
        ['Drapion', ['Poison', 'Dark'], 'Scorpio sting'],
        ['Umbreon', ['Dark'], 'Night owl'],
        ['Sawsbuck', ['Normal', 'Grass'], 'Fall leaves'],
        ['Sableye', ['Dark', 'Ghost'], 'Topaz snack'],
      ],
    },
    {
      file: '05-august-19',
      date: 'August 19',
      bg: '#65A30D', bg2: '#294D08', // peridot
      // Day 232 is #232 Donphan. Solgaleo is the sun lion and Pyroar the lion for Leo, Cinderace is the main character, Arcanine is the dog days of summer, and Leafeon is peridot green.
      team: [
        ['Donphan', ['Ground']],
        ['Solgaleo', ['Psychic', 'Steel'], 'Leo sun'],
        ['Pyroar', ['Fire', 'Normal'], 'Leo lion'],
        ['Cinderace', ['Fire'], 'Main character'],
        ['Arcanine', ['Fire'], 'Dog days of summer'],
        ['Leafeon', ['Grass'], 'Peridot green'],
      ],
    },
    {
      file: '06-june-14',
      date: 'June 14',
      bg: '#8B5CF6', bg2: '#3F2A7A', // pearl
      // Day 166 is #166 Ledian. Pearl is the birthstone, so Palkia from Pokémon Pearl, Piplup its starter and Clamperl with its pearl. Plusle and Minun are the Gemini twins.
      team: [
        ['Ledian', ['Bug', 'Flying']],
        ['Palkia', ['Water', 'Dragon'], 'Pokémon Pearl'],
        ['Piplup', ['Water'], 'Pearl’s starter'],
        ['Clamperl', ['Water'], 'A real pearl'],
        ['Plusle', ['Electric'], 'Gemini twin'],
        ['Minun', ['Electric'], 'Other twin'],
      ],
    },
    {
      file: '07-may-6',
      date: 'May 6',
      bg: '#10B981', bg2: '#065F46', // emerald
      // Day 127 is #127 Pinsir. Emerald is the birthstone, so Rayquaza from Pokémon Emerald and Treecko, its starter. Tauros is Taurus' bull, Snorlax is Taurus' love of comfort, and Florges is May flowers.
      team: [
        ['Pinsir', ['Bug']],
        ['Rayquaza', ['Dragon', 'Flying'], 'Pokémon Emerald'],
        ['Treecko', ['Grass'], 'Emerald’s starter'],
        ['Tauros', ['Normal'], 'Taurus bull'],
        ['Snorlax', ['Normal'], 'Taurus comfort'],
        ['Florges', ['Fairy'], 'May flowers'],
      ],
    },
    {
      file: '08-january-1',
      date: 'January 1',
      bg: '#BE123C', bg2: '#4C0519', // garnet
      // Day 1 is #001 Bulbasaur. Dialga turns the year over, Hoothoot counts down to midnight, Gogoat is Capricorn's goat, Machop is the gym resolution, and Snom is the middle of winter.
      team: [
        ['Bulbasaur', ['Grass', 'Poison']],
        ['Dialga', ['Steel', 'Dragon'], 'A new year'],
        ['Hoothoot', ['Normal', 'Flying'], 'Midnight countdown'],
        ['Gogoat', ['Grass'], 'Capricorn goat'],
        ['Machop', ['Fighting'], 'Gym resolution'],
        ['Snom', ['Ice', 'Bug'], 'Deep winter'],
      ],
    },
    {
      file: '09-december-4',
      date: 'December 4',
      bg: '#14B8A6', bg2: '#115E59', // turquoise
      // Day 339 is #339 Barboach. Articuno brings the first snow, Decidueye is Sagittarius' archer, Delibird and Stantler are the holiday season, and Snover is the tree going up.
      team: [
        ['Barboach', ['Water', 'Ground']],
        ['Articuno', ['Ice', 'Flying'], 'First snow'],
        ['Decidueye', ['Grass', 'Ghost'], 'Sagittarius archer'],
        ['Delibird', ['Ice', 'Flying'], 'Holiday season'],
        ['Stantler', ['Normal'], 'Reindeer'],
        ['Snover', ['Grass', 'Ice'], 'Tree goes up'],
      ],
    },
  ],

  closing: {
    file: '10-closing',
    headline: 'Is your birthday next?',
    sub: 'Comment your birthday and it’ll be in the next video. Don’t forget to follow so you see it.',
  },
};
