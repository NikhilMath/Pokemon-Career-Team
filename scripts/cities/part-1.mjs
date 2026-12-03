// Cities Part 1: eight big US cities drawn at random from the 48 biggest:
// Atlanta, New York, Baltimore, Nashville, San Jose, Seattle, Cleveland and
// Austin. Later parts are the cities people comment.
// Slides are written to slides/cities-part-1/ and exported to
// export/cities-part-1/.
//
// Each city: `bg`/`bg2` are the slide's colors (top to bottom), `line` is
// its accent (the lit state on the map, the windows, the stripe on each
// stop sign). `map` is where the city's pin goes on the 1000x620 US map:
// get it from its longitude and latitude with scripts/tools/gen-city-map.mjs.
// `metro` is the metro area's population (2024 Census estimate, rounded).
// Each team member is [name, types, why]: the why goes on a sign under it.

export default {
  title: 'Your city’s Pokémon team',

  // No cities named here: people should swipe to find theirs.
  tiktok: {
    title: "Your city's Pokémon team, Part 1",
    description: `Is your city in Part 1? Swipe to find out.

Not in here? Comment your city. The city in the most-liked comment gets into Part 2, so like the ones you want to see. Follow so you don't miss it.`,
  },

  // Rayquaza, the sky-high Pokémon, flying over the city at night.
  cover: {
    file: '01-cover',
    pokemon: 'Rayquaza',
    lines: ['Your city’s', 'Pokémon', 'team'],
    ask: 'Comment your city. The most liked one makes Part 2',
  },

  cities: [
    {
      file: '02-atlanta',
      city: 'Atlanta',
      state: 'Georgia',
      nickname: 'The ATL',
      metro: '6.4 million',
      subtitle: 'Leave 2 hours early for a 10 minute drive',
      map: [761.4, 404.2], // -84.388, 33.749
      bg: '#C81E3A', bg2: '#3A0710', line: '#FDBA74',
      // Ho-Oh is the phoenix on the city seal (Atlanta rose from the ashes), Talonflame is the Falcons, Corviknight, the Flying Taxi Pokémon, is the world's busiest airport, Slowpoke is the I-285 traffic, Trevenant is the City in a Forest, and Toxtricity is the hip-hop.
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
      file: '03-new-york',
      city: 'New York',
      state: 'New York',
      nickname: 'The Big Apple',
      metro: '19.9 million',
      subtitle: 'Will tell you they’re from New York within 5 minutes',
      map: [913.9, 217.5], // -74.006, 40.713
      bg: '#2B3A5C', bg2: '#080C18', line: '#FCCC0A',
      // Darkrai, who keeps everyone up with nightmares, is the city that never sleeps, Applin is the Big Apple, Copperajah, green copper, is the Statue of Liberty, Rattata is the subway rats, Pidove is the pigeons, and Meloetta, the Melody Pokémon, is Broadway.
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
      file: '04-baltimore',
      city: 'Baltimore',
      state: 'Maryland',
      nickname: 'Charm City',
      metro: '2.9 million',
      subtitle: 'Puts Old Bay on everything, hon',
      map: [877.7, 258.4], // -76.612, 39.290
      bg: '#4B2A86', bg2: '#150829', line: '#FB923C',
      // Jirachi, the wish-granting star, is the Star-Spangled Banner (written at Fort McHenry), Kingler is the crabs with Old Bay, Murkrow is the Ravens, Fletchinder, orange and black, is the Orioles, Sylveon is Charm City, and Mantine is the Inner Harbor.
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
      file: '05-nashville',
      city: 'Nashville',
      state: 'Tennessee',
      nickname: 'Music City',
      metro: '2.2 million',
      subtitle: 'Bachelorette party capital of the world',
      map: [712.2, 354.8], // -86.782, 36.163
      bg: '#C0266B', bg2: '#2E0619', line: '#FDE68A',
      // Regigigas, the colossal Pokémon, is the Titans, Exploud is Music City, Blaziken is the hot chicken, Spinda's wobbly dance is the honky-tonks on Broadway, Cyclizar, a Pokémon you ride like a bike, is the pedal taverns, and Tauros is the cowboy boots.
      team: [
        ['Regigigas', ['Normal'], 'Titans'],
        ['Exploud', ['Normal'], 'Music City'],
        ['Blaziken', ['Fire', 'Fighting'], 'Hot chicken'],
        ['Spinda', ['Normal'], 'Honky-tonks'],
        ['Cyclizar', ['Dragon', 'Normal'], 'Pedal taverns'],
        ['Tauros', ['Normal'], 'Cowboy boots'],
      ],
    },
    {
      file: '06-san-jose',
      city: 'San Jose',
      state: 'California',
      nickname: 'Capital of Silicon Valley',
      metro: '2 million',
      subtitle: 'A one bedroom costs more than your house',
      map: [97.5, 274.6], // -121.886, 37.338
      bg: '#0E7C86', bg2: '#03181B', line: '#67E8F9',
      // Magearna, the machine built by a scientist, is Silicon Valley, Porygon-Z is the coders, Sharpedo is the Sharks, Gengar is the haunted Winchester Mystery House, Donphan is the San Jose Earthquakes, and Minior, a shooting star, is Lick Observatory up on Mount Hamilton.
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
      file: '07-seattle',
      city: 'Seattle',
      state: 'Washington',
      nickname: 'The Emerald City',
      metro: '4.1 million',
      subtitle: 'Doesn’t own an umbrella, on principle',
      map: [153, 50.6], // -122.332, 47.606
      bg: '#0B7A4B', bg2: '#03200F', line: '#A7F3D0',
      // Kyogre brings the rain that never stops, Jolteon is the coffee buzz, Magikarp is the fish they throw at Pike Place Market, Staraptor is the Seahawks, Avalugg is snowy Mount Rainier, and Obstagoon is grunge.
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
      file: '08-cleveland',
      city: 'Cleveland',
      state: 'Ohio',
      nickname: 'The Land',
      metro: '2.2 million',
      subtitle: 'The river caught fire and they’re still proud',
      map: [784.4, 224.5], // -81.694, 41.499
      bg: '#1E3A6E', bg2: '#081226', line: '#F43F5E',
      // Volcanion, fire and water, is the Cuyahoga River that caught fire, Rillaboom, the drummer, is the Rock and Roll Hall of Fame, Abomasnow is the lake-effect snow, Mightyena is the Browns' Dawg Pound, Golurk is the stone Guardians of Traffic (the baseball team's namesake), and Delibird is the A Christmas Story house.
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
      file: '09-austin',
      city: 'Austin',
      state: 'Texas',
      nickname: 'Live Music Capital',
      metro: '2.5 million',
      subtitle: 'Moved here in 2021, already a local',
      map: [514, 495.1], // -97.743, 30.267
      bg: '#BF5700', bg2: '#3A1500', line: '#FDE047',
      // Hoopa, the mischief Pokémon, keeps Austin weird, Crobat is the bats under the Congress Avenue bridge, Torkoal is the barbecue smokers, Bouffalant is the Longhorns, Chatot is the Live Music Capital, and Floatzel is Barton Springs.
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
    file: '10-closing',
    headline: 'Is your city next?',
    sub: 'Comment your city. The city in the most-liked comment makes Part 2, so like the ones you want to see.',
  },
};
