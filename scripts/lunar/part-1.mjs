// Chinese zodiac Part 1: six of the twelve animals, in an order drawn at
// random (Part 2 has the other six). Slides are written to
// slides/lunar-part-1/ and exported to export/lunar-part-1/.
//
// Each animal: `bg`/`bg2` are its colors (top to bottom). Its character,
// years and the lantern come from the template. Each team member is
// [name, types, why]; `why` is the gold plaque under it.

export default {
  title: 'Your Chinese zodiac’s Pokémon team',

  // No animals named here: people should swipe to find theirs.
  tiktok: {
    title: "Your Chinese zodiac's Pokémon team, Part 1",
    hashtags: '#pokemon #chinesezodiac #lunarnewyear #pokemonteam #pokemontiktok #fyp',
    description: `Is your animal in this part? Swipe to find your birth year. Every Pokémon has a reason it's on the team.

Born in January or early February? Your animal might be the year before, since the Lunar New Year starts later.

Comment your animal and follow for Part 2.`,
  },

  // Gyarados: the carp that leaps the Dragon Gate and becomes a dragon.
  cover: {
    file: '01-cover',
    pokemon: 'Gyarados',
    lines: ['Your Chinese zodiac’s', 'Pokémon team'],
    ask: 'Is your animal in this part?',
  },

  animals: [
    {
      file: '02-dragon',
      animal: 'Dragon',
      bg: '#0F766E', bg2: '#042F2C', // jade
      // Rayquaza is a long Chinese-style sky dragon, Gyarados is the carp that becomes a dragon, Dragonair controls the weather like the dragon kings, Dragonite and Garchomp are the Dragon's heart and power, and Charizard breathes fire.
      team: [
        ['Rayquaza', ['Dragon', 'Flying'], 'Sky dragon'],
        ['Gyarados', ['Water', 'Flying'], 'Carp turned dragon'],
        ['Dragonair', ['Dragon'], 'Controls the weather'],
        ['Dragonite', ['Dragon', 'Flying'], 'Big heart'],
        ['Garchomp', ['Dragon', 'Ground'], 'Powerful'],
        ['Charizard', ['Fire', 'Flying'], 'Breathes fire'],
      ],
    },
    {
      file: '03-dog',
      animal: 'Dog',
      bg: '#9A4A1C', bg2: '#3A1A08', // brown
      // Dogs are loyal and protective: Zacian is the legendary hero dog, Arcanine the loyal one, Houndoom the guard, Rockruff the best friend and Yamper the excited one.
      team: [
        ['Growlithe', ['Fire'], 'Year of the Dog'],
        ['Zacian', ['Fairy'], 'Protects everyone'],
        ['Arcanine', ['Fire'], 'Loyal to the end'],
        ['Rockruff', ['Rock'], 'Best friend'],
        ['Yamper', ['Electric'], 'Always excited'],
        ['Houndoom', ['Dark', 'Fire'], 'Guards the house'],
      ],
    },
    {
      file: '04-horse',
      animal: 'Horse',
      bg: '#EA580C', bg2: '#5C1D06', // orange
      // Horses are fast, hardworking and free: Rapidash and Zebstrika run, Mudsdale works, Keldeo is the free-spirited mythical pony and Spectrier the legendary ghost horse.
      team: [
        ['Ponyta', ['Fire'], 'Year of the Horse'],
        ['Rapidash', ['Fire'], 'Fast as fire'],
        ['Keldeo', ['Water', 'Fighting'], 'Free spirit'],
        ['Mudsdale', ['Ground'], 'Workhorse'],
        ['Zebstrika', ['Electric'], 'Lightning gallop'],
        ['Spectrier', ['Ghost'], 'Ghost horse'],
      ],
    },
    {
      file: '05-ox',
      animal: 'Ox',
      bg: '#1D4ED8', bg2: '#0B1A4A', // deep blue
      // The Ox is strong, steady and hardworking: Tauros and Bouffalant are the bulls, Terrakion the legendary strength, Conkeldurr the worker, Miltank the farm and Copperajah the gentle giant.
      team: [
        ['Tauros', ['Normal'], 'Year of the Ox'],
        ['Terrakion', ['Rock', 'Fighting'], 'Strong and steady'],
        ['Bouffalant', ['Normal'], 'Headstrong'],
        ['Conkeldurr', ['Fighting'], 'Hard worker'],
        ['Miltank', ['Normal'], 'Farm life'],
        ['Copperajah', ['Steel'], 'Gentle giant'],
      ],
    },
    {
      file: '06-pig',
      animal: 'Pig',
      bg: '#DB2777', bg2: '#5A0F32', // rose
      // Pigs are generous, easygoing and lucky: Jirachi grants wishes (good fortune), Lechonk is the Pig that came last in the Great Race, Snorlax loves food, Emboar has a big heart and Swinub takes it easy.
      team: [
        ['Tepig', ['Fire'], 'Year of the Pig'],
        ['Jirachi', ['Steel', 'Psychic'], 'Brings good fortune'],
        ['Lechonk', ['Normal'], 'Last in the race'],
        ['Snorlax', ['Normal'], 'Loves food'],
        ['Emboar', ['Fire', 'Fighting'], 'Big heart'],
        ['Swinub', ['Ice', 'Ground'], 'Easygoing'],
      ],
    },
    {
      file: '07-rat',
      animal: 'Rat',
      bg: '#475569', bg2: '#0F172A', // charcoal
      // The Rat is clever and quick, and won the Great Race by tricking the Cat: Uxie is the being of knowledge, Pikachu and Dedenne are mice, Maushold a big family, Meowth the Cat it tricked.
      team: [
        ['Raticate', ['Normal'], 'Year of the Rat'],
        ['Uxie', ['Psychic'], 'Quick-witted'],
        ['Pikachu', ['Electric'], 'Famous mouse'],
        ['Maushold', ['Normal'], 'Big family'],
        ['Dedenne', ['Electric', 'Fairy'], 'Antenna mouse'],
        ['Meowth', ['Normal'], 'The Cat it tricked'],
      ],
    },
  ],

  closing: {
    file: '08-closing',
    headline: 'Was your animal here?',
    sub: 'The other six are in Part 2. Comment your animal and follow so you see it.',
  },
};
