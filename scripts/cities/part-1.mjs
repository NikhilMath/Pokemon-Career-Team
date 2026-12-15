// Cities Part 1: Logan, Utah first, then nine big US cities drawn at
// random from the 48 biggest: Atlanta, New York, Baltimore, Nashville,
// San Jose, Seattle, Cleveland, Austin and Oklahoma City. Every part has
// 10 cities; later parts are the cities people comment.
// Slides are written to slides/cities-part-1/ and exported to
// export/cities-part-1/.
//
// Each city is its own subway line: `bg` is the line's color (also the lit
// state on the map). `map` is where the city's pin goes on the 1000x620 US
// map: get it from its longitude and latitude with
// scripts/tools/gen-city-map.mjs. `metro` is the metro area's population,
// rounded. Each team member is [name, types, why]: six per city, one per
// stop, and the why is a short sentence under its name.

export default {
  // Posted. Frozen parts are never rebuilt or re-exported, so their slides
  // stay exactly as they went out, whatever changes in later parts.
  frozen: true,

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
        ['Uxie', ['Psychic'], 'It guards Bear Lake up the canyon.'],
        ['Ursaluna', ['Ground', 'Normal'], 'Old Ephraim, the legendary grizzly.'],
        ['Tauros', ['Normal'], 'Big Blue, the Aggies’ bull.'],
        ['Vanilluxe', ['Ice'], 'Aggie Ice Cream, made on campus.'],
        ['Miltank', ['Normal'], 'Dairy farms and squeaky cheese curds.'],
        ['Luvdisc', ['Water'], 'A True Aggie Night kiss.'],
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
        ['Ho-Oh', ['Fire', 'Flying'], 'Atlanta rose from the ashes.'],
        ['Talonflame', ['Fire', 'Flying'], 'A falcon for the Falcons.'],
        ['Corviknight', ['Flying', 'Steel'], 'A flying taxi for the busiest airport.'],
        ['Slowpoke', ['Water', 'Psychic'], 'As slow as I-285 traffic.'],
        ['Trevenant', ['Ghost', 'Grass'], 'It’s the City in a Forest.'],
        ['Toxtricity', ['Electric', 'Poison'], 'A rock star for the hip-hop capital.'],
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
        ['Darkrai', ['Dark'], 'It’s the city that never sleeps.'],
        ['Applin', ['Grass', 'Dragon'], 'It lives in the Big Apple.'],
        ['Copperajah', ['Steel'], 'Green copper, like Lady Liberty.'],
        ['Rattata', ['Normal'], 'The subway rats run the city.'],
        ['Pidove', ['Normal', 'Flying'], 'The pigeons own every park bench.'],
        ['Meloetta', ['Normal', 'Psychic'], 'It sings and dances on Broadway.'],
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
        ['Jirachi', ['Steel', 'Psychic'], 'A star for the Star-Spangled Banner.'],
        ['Kingler', ['Water'], 'Blue crabs covered in Old Bay.'],
        ['Murkrow', ['Dark', 'Flying'], 'A black bird for the Ravens.'],
        ['Fletchinder', ['Fire', 'Flying'], 'Orange and black, like the Orioles.'],
        ['Sylveon', ['Fairy'], 'It knows Charm, for Charm City.'],
        ['Mantine', ['Water', 'Flying'], 'It glides through the Inner Harbor.'],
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
        ['Regigigas', ['Normal'], 'A real titan for the Titans.'],
        ['Exploud', ['Normal'], 'The loudest Pokémon for Music City.'],
        ['Blaziken', ['Fire', 'Fighting'], 'A fiery chicken for hot chicken.'],
        ['Spinda', ['Normal'], 'It stumbles out of the honky-tonks.'],
        ['Cyclizar', ['Dragon', 'Normal'], 'You pedal it like a pedal tavern.'],
        ['Kricketune', ['Bug'], 'It fiddles country music.'],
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
        ['Magearna', ['Steel', 'Fairy'], 'A genius machine for Silicon Valley.'],
        ['Porygon-Z', ['Normal'], 'Made of code, like everyone here.'],
        ['Sharpedo', ['Water', 'Dark'], 'A shark for the Sharks.'],
        ['Gengar', ['Ghost', 'Poison'], 'It haunts the Winchester Mystery House.'],
        ['Donphan', ['Ground'], 'Its Earthquake is for the Earthquakes.'],
        ['Minior', ['Rock', 'Flying'], 'A shooting star from Lick Observatory.'],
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
        ['Kyogre', ['Water'], 'It makes it rain, all year.'],
        ['Jolteon', ['Electric'], 'Wired on its third coffee.'],
        ['Magikarp', ['Water'], 'The fish they toss at Pike Place.'],
        ['Staraptor', ['Normal', 'Flying'], 'A sharp-eyed bird for the Seahawks.'],
        ['Avalugg', ['Ice'], 'Snowy and huge, like Mount Rainier.'],
        ['Obstagoon', ['Dark', 'Normal'], 'Ripped jeans, for grunge.'],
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
        ['Volcanion', ['Fire', 'Water'], 'Fire and water, like the river that burned.'],
        ['Rillaboom', ['Grass'], 'A drummer for the Rock Hall.'],
        ['Abomasnow', ['Grass', 'Ice'], 'It brings the lake-effect snow.'],
        ['Mightyena', ['Dark'], 'It barks in the Dawg Pound.'],
        ['Golurk', ['Ground', 'Ghost'], 'A stone guardian for the Guardians.'],
        ['Delibird', ['Ice', 'Flying'], 'It delivers A Christmas Story presents.'],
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
        ['Hoopa', ['Psychic', 'Ghost'], 'It keeps Austin weird.'],
        ['Crobat', ['Poison', 'Flying'], 'The bats under Congress Avenue bridge.'],
        ['Torkoal', ['Fire'], 'It smokes all day, like Texas BBQ.'],
        ['Bouffalant', ['Normal'], 'Big horns for the Longhorns.'],
        ['Chatot', ['Normal', 'Flying'], 'It never stops singing live music.'],
        ['Floatzel', ['Water'], 'It floats in Barton Springs.'],
      ],
    },
    {
      file: '11-oklahoma-city',
      city: 'Oklahoma City',
      state: 'Oklahoma',
      nickname: 'The Big Friendly',
      metro: '1.5 million',
      subtitle: 'Watches the weatherman like it’s the Super Bowl',
      map: [520.2, 378.3], // -97.516, 35.468
      bg: '#841617',
      team: [
        ['Thundurus', ['Electric', 'Flying'], 'Thunder for the Thunder.'],
        ['Tornadus', ['Flying'], 'Tornado Alley runs right through.'],
        ['Bouffalant', ['Normal'], 'Rumble, the Thunder’s bison.'],
        ['Mudsdale', ['Ground'], 'A rodeo horse from Stockyards City.'],
        ['Swellow', ['Normal', 'Flying'], 'A scissor-tail, the state bird.'],
        ['Hippowdon', ['Ground'], 'It kicks up Dust Bowl dirt.'],
      ],
    },
  ],

  closing: {
    file: '12-closing',
    headline: 'Is your city next?',
    sub: 'Comment your city. The city in the most-liked comment makes Part 2, so like the ones you want to see.',
  },
};
