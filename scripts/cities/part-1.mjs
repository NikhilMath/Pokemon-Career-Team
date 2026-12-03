// Cities Part 1: Logan, Utah first, then eight big US cities drawn at
// random from the 48 biggest: Atlanta, New York, Baltimore, Nashville,
// San Jose, Seattle, Cleveland and Austin. Later parts are the cities
// people comment.
// Slides are written to slides/cities-part-1/ and exported to
// export/cities-part-1/.
//
// Each city is its own subway line: `bg` is the line's color (also the lit
// state on the map). `map` is where the city's pin goes on the 1000x620 US
// map: get it from its longitude and latitude with
// scripts/tools/gen-city-map.mjs. `metro` is the metro area's population,
// rounded. Each team member is [name, types, why]: six per city, one per
// stop, and the why is a few words under its name.

export default {
  title: 'Your city’s Pokémon team',

  // No cities named here: people should swipe to find theirs.
  tiktok: {
    title: "Your city's Pokémon team, Part 1",
    description: `Is your city in Part 1? Swipe to find out.

Not in here? Comment your city. The city in the most-liked comment gets into Part 2, so like the ones you want to see. Follow so you don't miss it.`,
  },

  // Rayquaza, the sky-high Pokémon, over the whole transit map.
  cover: {
    file: '01-cover',
    pokemon: 'Rayquaza',
    lines: ['Your city’s', 'Pokémon', 'team'],
    ask: 'Comment your city. The most liked one makes Part 2',
  },

  cities: [
    {
      file: '02-logan',
      city: 'Logan',
      state: 'Utah',
      nickname: 'Cache Valley',
      metro: '150,000',
      subtitle: 'Will drive up the canyon for a raspberry shake in a blizzard',
      map: [286.6, 215.2], // -111.834, 41.737
      bg: '#0F3B7A',
      team: [
        ['Uxie', ['Psychic'], 'Bear Lake'],
        ['Ursaluna', ['Ground', 'Normal'], 'Old Ephraim'],
        ['Tauros', ['Normal'], 'Big Blue'],
        ['Vanilluxe', ['Ice'], 'Aggie Ice Cream'],
        ['Miltank', ['Normal'], 'Cheese curds'],
        ['Luvdisc', ['Water'], 'True Aggie Night'],
      ],
    },
    {
      file: '03-atlanta',
      city: 'Atlanta',
      state: 'Georgia',
      nickname: 'The ATL',
      metro: '6.4 million',
      subtitle: 'Leave 2 hours early for a 10 minute drive',
      map: [761.4, 404.2], // -84.388, 33.749
      bg: '#D62839',
      team: [
        ['Ho-Oh', ['Fire', 'Flying'], 'Rose from the ashes'],
        ['Talonflame', ['Fire', 'Flying'], 'Falcons'],
        ['Corviknight', ['Flying', 'Steel'], 'Busiest airport'],
        ['Slowpoke', ['Water', 'Psychic'], 'I-285 traffic'],
        ['Trevenant', ['Ghost', 'Grass'], 'City in a forest'],
        ['Toxtricity', ['Electric', 'Poison'], 'Hip-hop'],
      ],
    },
    {
      file: '04-new-york',
      city: 'New York',
      state: 'New York',
      nickname: 'The Big Apple',
      metro: '19.9 million',
      subtitle: 'Will tell you they’re from New York within 5 minutes',
      map: [913.9, 217.5], // -74.006, 40.713
      bg: '#00933C',
      team: [
        ['Darkrai', ['Dark'], 'Never sleeps'],
        ['Applin', ['Grass', 'Dragon'], 'The Big Apple'],
        ['Copperajah', ['Steel'], 'Statue of Liberty'],
        ['Rattata', ['Normal'], 'Subway rats'],
        ['Pidove', ['Normal', 'Flying'], 'Pigeons'],
        ['Meloetta', ['Normal', 'Psychic'], 'Broadway'],
      ],
    },
    {
      file: '05-baltimore',
      city: 'Baltimore',
      state: 'Maryland',
      nickname: 'Charm City',
      metro: '2.9 million',
      subtitle: 'Puts Old Bay on everything, hon',
      map: [877.7, 258.4], // -76.612, 39.290
      bg: '#5B2C83',
      team: [
        ['Jirachi', ['Steel', 'Psychic'], 'Star-Spangled Banner'],
        ['Kingler', ['Water'], 'Old Bay crabs'],
        ['Murkrow', ['Dark', 'Flying'], 'Ravens'],
        ['Fletchinder', ['Fire', 'Flying'], 'Orioles'],
        ['Sylveon', ['Fairy'], 'Charm City'],
        ['Mantine', ['Water', 'Flying'], 'Inner Harbor'],
      ],
    },
    {
      file: '06-nashville',
      city: 'Nashville',
      state: 'Tennessee',
      nickname: 'Music City',
      metro: '2.2 million',
      subtitle: 'Bachelorette party capital of the world',
      map: [712.2, 354.8], // -86.782, 36.163
      bg: '#E0457B',
      team: [
        ['Regigigas', ['Normal'], 'Titans'],
        ['Exploud', ['Normal'], 'Music City'],
        ['Blaziken', ['Fire', 'Fighting'], 'Hot chicken'],
        ['Spinda', ['Normal'], 'Honky-tonks'],
        ['Cyclizar', ['Dragon', 'Normal'], 'Pedal taverns'],
        ['Kricketune', ['Bug'], 'Country music'],
      ],
    },
    {
      file: '07-san-jose',
      city: 'San Jose',
      state: 'California',
      nickname: 'Silicon Valley',
      metro: '2 million',
      subtitle: 'A one bedroom costs more than your house',
      map: [97.5, 274.6], // -121.886, 37.338
      bg: '#0EA5E9',
      team: [
        ['Magearna', ['Steel', 'Fairy'], 'Silicon Valley'],
        ['Porygon-Z', ['Normal'], 'Coders'],
        ['Sharpedo', ['Water', 'Dark'], 'Sharks'],
        ['Gengar', ['Ghost', 'Poison'], 'Winchester Mystery House'],
        ['Donphan', ['Ground'], 'Earthquakes'],
        ['Minior', ['Rock', 'Flying'], 'Lick Observatory'],
      ],
    },
    {
      file: '08-seattle',
      city: 'Seattle',
      state: 'Washington',
      nickname: 'The Emerald City',
      metro: '4.1 million',
      subtitle: 'Doesn’t own an umbrella, on principle',
      map: [153, 50.6], // -122.332, 47.606
      bg: '#0E8A94',
      team: [
        ['Kyogre', ['Water'], 'Rain, all year'],
        ['Jolteon', ['Electric'], 'Coffee buzz'],
        ['Magikarp', ['Water'], 'Pike Place fish toss'],
        ['Staraptor', ['Normal', 'Flying'], 'Seahawks'],
        ['Avalugg', ['Ice'], 'Mount Rainier'],
        ['Obstagoon', ['Dark', 'Normal'], 'Grunge'],
      ],
    },
    {
      file: '09-cleveland',
      city: 'Cleveland',
      state: 'Ohio',
      nickname: 'The Land',
      metro: '2.2 million',
      subtitle: 'The river caught fire and they’re still proud',
      map: [784.4, 224.5], // -81.694, 41.499
      bg: '#8B5E34',
      team: [
        ['Volcanion', ['Fire', 'Water'], 'River on fire'],
        ['Rillaboom', ['Grass'], 'Rock and Roll Hall of Fame'],
        ['Abomasnow', ['Grass', 'Ice'], 'Lake-effect snow'],
        ['Mightyena', ['Dark'], 'Dawg Pound'],
        ['Golurk', ['Ground', 'Ghost'], 'Guardians'],
        ['Delibird', ['Ice', 'Flying'], 'A Christmas Story house'],
      ],
    },
    {
      file: '10-austin',
      city: 'Austin',
      state: 'Texas',
      nickname: 'Live Music Capital',
      metro: '2.5 million',
      subtitle: 'Moved here in 2021, already a local',
      map: [514, 495.1], // -97.743, 30.267
      bg: '#BF5700',
      team: [
        ['Hoopa', ['Psychic', 'Ghost'], 'Keep Austin Weird'],
        ['Crobat', ['Poison', 'Flying'], 'Bridge bats'],
        ['Torkoal', ['Fire'], 'BBQ smokers'],
        ['Bouffalant', ['Normal'], 'Longhorns'],
        ['Chatot', ['Normal', 'Flying'], 'Live music'],
        ['Floatzel', ['Water'], 'Barton Springs'],
      ],
    },
  ],

  closing: {
    file: '11-closing',
    headline: 'Is your city next?',
    sub: 'Comment your city. The city in the most-liked comment makes Part 2, so like the ones you want to see.',
  },
};
