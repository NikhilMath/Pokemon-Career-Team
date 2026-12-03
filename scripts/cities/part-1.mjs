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
// stop, and the why is a short sentence under its name.

export default {
  title: 'Your city’s Pokémon team',

  // No cities named here: people should swipe to find theirs.
  tiktok: {
    title: "Your city's Pokémon team, Part 1",
    description: `Is your city in Part 1? Swipe to find out why every Pokémon made the team.

Not in here? Comment your city. The city in the most-liked comment gets into Part 2, so like the ones you want to see. Follow so you don't miss it.`,
  },

  // Rayquaza, the sky-high Pokémon, over the whole transit map.
  cover: {
    file: '01-cover',
    pokemon: 'Rayquaza',
    lines: ['Your city’s', 'Pokémon', 'team'],
    ask: 'Every Pokémon has a reason. Is your city here?',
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
        ['Uxie', ['Psychic'], 'A lake guardian for Bear Lake, the bright blue lake up Logan Canyon.'],
        ['Ursaluna', ['Ground', 'Normal'], 'Old Ephraim, the giant grizzly whose grave is up the canyon.'],
        ['Tauros', ['Normal'], 'Big Blue, the bull who cheers on the Utah State Aggies.'],
        ['Vanilluxe', ['Ice'], 'Aggie Ice Cream, made right on campus. Get the Aggie Bull Tracks.'],
        ['Miltank', ['Normal'], 'Cache Valley dairy farms, and the squeaky cheese curds they make.'],
        ['Luvdisc', ['Water'], 'True Aggie Night: a kiss on the Block A under a full moon.'],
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
        ['Ho-Oh', ['Fire', 'Flying'], 'The phoenix on the city seal. Atlanta rose from the ashes.'],
        ['Talonflame', ['Fire', 'Flying'], 'A bird of prey for the Atlanta Falcons.'],
        ['Corviknight', ['Flying', 'Steel'], 'The Flying Taxi Pokémon, for the busiest airport in the world.'],
        ['Slowpoke', ['Water', 'Psychic'], 'Moves exactly as fast as I-285 at 5 p.m.'],
        ['Trevenant', ['Ghost', 'Grass'], 'Atlanta is the City in a Forest, with trees everywhere.'],
        ['Toxtricity', ['Electric', 'Poison'], 'A rock star for the hip-hop capital of the South.'],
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
        ['Darkrai', ['Dark'], 'Gives everyone nightmares, so it’s the city that never sleeps.'],
        ['Applin', ['Grass', 'Dragon'], 'A Pokémon living in an apple, for the Big Apple.'],
        ['Copperajah', ['Steel'], 'Green copper and huge, like the Statue of Liberty.'],
        ['Rattata', ['Normal'], 'The subway rats. You will see one carrying a pizza slice.'],
        ['Pidove', ['Normal', 'Flying'], 'The pigeons that run every park bench in the city.'],
        ['Meloetta', ['Normal', 'Psychic'], 'The Melody Pokémon sings and dances, so it’s Broadway.'],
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
        ['Jirachi', ['Steel', 'Psychic'], 'A star for the Star-Spangled Banner, written at Fort McHenry.'],
        ['Kingler', ['Water'], 'Steamed blue crabs, covered in Old Bay.'],
        ['Murkrow', ['Dark', 'Flying'], 'A black bird for the Ravens.'],
        ['Fletchinder', ['Fire', 'Flying'], 'Orange and black, just like the Orioles.'],
        ['Sylveon', ['Fairy'], 'It always knows the move Charm, for Charm City.'],
        ['Mantine', ['Water', 'Flying'], 'Glides past the boats in the Inner Harbor.'],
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
        ['Regigigas', ['Normal'], 'A literal titan, for the Tennessee Titans.'],
        ['Exploud', ['Normal'], 'The loudest Pokémon there is, for Music City.'],
        ['Blaziken', ['Fire', 'Fighting'], 'A fiery chicken, for Nashville hot chicken.'],
        ['Spinda', ['Normal'], 'Wobbles everywhere it goes, like closing time on Broadway.'],
        ['Cyclizar', ['Dragon', 'Normal'], 'You ride it like a bike, so it’s the pedal taverns.'],
        ['Kricketune', ['Bug'], 'It plays its arms like a fiddle, for country music.'],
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
        ['Magearna', ['Steel', 'Fairy'], 'A machine built by a genius, the heart of Silicon Valley.'],
        ['Porygon-Z', ['Normal'], 'Made of pure code, for all the software engineers.'],
        ['Sharpedo', ['Water', 'Dark'], 'A shark, for the San Jose Sharks.'],
        ['Gengar', ['Ghost', 'Poison'], 'Haunts the Winchester Mystery House and its stairs to nowhere.'],
        ['Donphan', ['Ground'], 'Its Earthquake is for the soccer team, the San Jose Earthquakes.'],
        ['Minior', ['Rock', 'Flying'], 'A shooting star, seen from Lick Observatory on Mount Hamilton.'],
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
        ['Kyogre', ['Water'], 'It makes it rain, and in Seattle the rain never stops.'],
        ['Jolteon', ['Electric'], 'Wired like the city on its third coffee of the day.'],
        ['Magikarp', ['Water'], 'The fish they throw at Pike Place Market.'],
        ['Staraptor', ['Normal', 'Flying'], 'A sharp-eyed hawk for the Seahawks.'],
        ['Avalugg', ['Ice'], 'A snowy mountain of ice, like Mount Rainier.'],
        ['Obstagoon', ['Dark', 'Normal'], 'Loud and in ripped clothes, for grunge.'],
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
        ['Volcanion', ['Fire', 'Water'], 'Fire and water at once, like the Cuyahoga River that caught fire.'],
        ['Rillaboom', ['Grass'], 'The drummer, for the Rock and Roll Hall of Fame.'],
        ['Abomasnow', ['Grass', 'Ice'], 'Brings snowstorms, like the lake-effect snow off Lake Erie.'],
        ['Mightyena', ['Dark'], 'Barks louder than anyone in the Browns’ Dawg Pound.'],
        ['Golurk', ['Ground', 'Ghost'], 'A stone guardian, like the bridge statues the Guardians are named after.'],
        ['Delibird', ['Ice', 'Flying'], 'Delivers presents, for the A Christmas Story house.'],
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
        ['Hoopa', ['Psychic', 'Ghost'], 'A mischief maker, keeping Austin weird.'],
        ['Crobat', ['Poison', 'Flying'], 'For the bats that fly out from under the Congress Avenue bridge.'],
        ['Torkoal', ['Fire'], 'Smokes all day, like a Texas barbecue pit.'],
        ['Bouffalant', ['Normal'], 'Big horns, for the Texas Longhorns.'],
        ['Chatot', ['Normal', 'Flying'], 'It never stops singing, for the Live Music Capital.'],
        ['Floatzel', ['Water'], 'Floats through Barton Springs all summer.'],
      ],
    },
  ],

  closing: {
    file: '11-closing',
    headline: 'Is your city next?',
    sub: 'Comment your city. The city in the most-liked comment makes Part 2, so like the ones you want to see.',
  },
};
