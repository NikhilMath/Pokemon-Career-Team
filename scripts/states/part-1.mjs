// US states Part 1: eight states, starting with the biggest: California,
// Texas, Florida, New York, Pennsylvania, Illinois, Ohio and Georgia.
// Later parts are the states people comment.
// Slides are written to slides/states-part-1/ and exported to
// export/states-part-1/.
//
// Each state: `bg`/`bg2` are the slide's colors (top to bottom), `plate`
// is its license plate (background, letters, accent for the nickname and
// joke). Each team member is [name, types, why]: the why goes on a highway
// sign under it.

export default {
  // Posted. Frozen parts are never rebuilt or re-exported, so their slides
  // stay exactly as they went out, whatever changes in later parts.
  frozen: true,

  title: 'Your state’s Pokémon team',

  // No states named here: people should swipe to find theirs.
  tiktok: {
    title: "Your state's Pokémon team, Part 1",
    hashtags: '#pokemon #usstates #pokemonteam #pokemontiktok #fyp #alabama #alaska #arizona #arkansas #california #colorado #connecticut #delaware #florida #georgia #hawaii #idaho #illinois #indiana #iowa #kansas #kentucky #louisiana #maine #maryland #massachusetts #michigan #minnesota #mississippi #missouri #montana #nebraska #nevada #newhampshire #newjersey #newmexico #newyork #northcarolina #northdakota #ohio #oklahoma #oregon #pennsylvania #rhodeisland #southcarolina #southdakota #tennessee #texas #utah #vermont #virginia #washington #westvirginia #wisconsin #wyoming',
    description: `Is your state in Part 1? Swipe to find out.

Not in here? Comment your state. The state in the most-liked comment gets into Part 2, so like the ones you want to see. Follow so you don't miss it.`,
  },

  // Braviary, the bald eagle Pokémon from Unova (the region based on New
  // York), for a US series.
  cover: {
    file: '01-cover',
    pokemon: 'Braviary',
    lines: ['Your state’s', 'Pokémon team'],
    ask: 'Comment your state. The most liked one makes Part 2',
  },

  states: [
    {
      file: '02-california',
      state: 'California',
      nickname: 'The Golden State',
      subtitle: 'Brings up the weather every single day',
      bg: '#F08A24', bg2: '#8A2E0C',
      plate: { bg: '#FAFAF7', ink: '#1E3A8A', accent: '#B91C1C' },
      // Groudon shakes the ground (earthquakes and droughts), Exeggutor is a palm tree, Gholdengo is the Gold Rush, Rotom is Silicon Valley tech, Popplio is the sea lions on the pier, and Sunflora is the sunshine.
      team: [
        ['Groudon', ['Ground'], 'Earthquakes'],
        ['Exeggutor', ['Grass', 'Psychic'], 'Palm trees'],
        ['Gholdengo', ['Steel', 'Ghost'], 'Gold Rush'],
        ['Rotom', ['Electric', 'Ghost'], 'Silicon Valley'],
        ['Popplio', ['Water'], 'Pier sea lions'],
        ['Sunflora', ['Grass'], 'Sunshine'],
      ],
    },
    {
      file: '03-texas',
      state: 'Texas',
      nickname: 'The Lone Star State',
      subtitle: 'Everything’s bigger here, including this team',
      bg: '#C2570C', bg2: '#4A2208',
      plate: { bg: '#F5F1E8', ink: '#111827', accent: '#BF0A30' },
      // Deoxys came from space (Houston, mission control), Tauros is a longhorn, Mudsdale works the ranch, Sandshrew is the armadillo, Wailord is everything's bigger in Texas, and Torkoal is the BBQ smoker.
      team: [
        ['Deoxys', ['Psychic'], 'NASA Houston'],
        ['Tauros', ['Normal'], 'Longhorns'],
        ['Mudsdale', ['Ground'], 'Ranch life'],
        ['Sandshrew', ['Ground'], 'Armadillos'],
        ['Wailord', ['Water'], 'Everything’s bigger'],
        ['Torkoal', ['Fire'], 'BBQ smoker'],
      ],
    },
    {
      file: '04-florida',
      state: 'Florida',
      nickname: 'The Sunshine State',
      subtitle: 'Hurricane party? Never heard of evacuating',
      bg: '#14B8A6', bg2: '#0B4F63',
      plate: { bg: '#FFFFFF', ink: '#15803D', accent: '#EA580C' },
      // Kyogre brings the hurricanes, Feraligatr is the gators, Flamigo is the flamingos, Pelipper is the pelicans, Slowbro is retirement taking it slow, and Primeape is Florida Man.
      team: [
        ['Kyogre', ['Water'], 'Hurricanes'],
        ['Feraligatr', ['Water'], 'Gators'],
        ['Flamigo', ['Flying', 'Fighting'], 'Flamingos'],
        ['Pelipper', ['Water', 'Flying'], 'Pelicans'],
        ['Slowbro', ['Water', 'Psychic'], 'Retirees'],
        ['Primeape', ['Fighting'], 'Florida Man'],
      ],
    },
    {
      file: '05-new-york',
      state: 'New York',
      nickname: 'The Empire State',
      subtitle: 'Walks faster than you, on purpose',
      bg: '#1E3A8A', bg2: '#0A1430',
      plate: { bg: '#F4C542', ink: '#0F2A6B', accent: '#0F2A6B' },
      // Meloetta sings on Broadway, Pidove is the pigeons, Rattata is the subway rats, Meowth is the bodega cat, Persian is Wall Street, and Gurdurr is the construction that never ends.
      team: [
        ['Meloetta', ['Normal', 'Psychic'], 'Broadway'],
        ['Pidove', ['Normal', 'Flying'], 'Pigeons'],
        ['Rattata', ['Normal'], 'Subway rats'],
        ['Meowth', ['Normal'], 'Bodega cat'],
        ['Persian', ['Normal'], 'Wall Street'],
        ['Gurdurr', ['Fighting'], 'Construction'],
      ],
    },
    {
      file: '06-pennsylvania',
      state: 'Pennsylvania',
      nickname: 'The Keystone State',
      subtitle: 'Will fight you over the best cheesesteak',
      bg: '#24508F', bg2: '#0C1D3A',
      plate: { bg: '#FFFFFF', ink: '#1E3A8A', accent: '#B8860B' },
      // Registeel is Pittsburgh steel, Bronzong is the Liberty Bell, Alcremie is Hershey chocolate, Steelix is the steel mills, Hitmonchan is Rocky running the steps, and Ponyta pulls the Amish buggy.
      team: [
        ['Registeel', ['Steel'], 'Pittsburgh steel'],
        ['Bronzong', ['Steel', 'Psychic'], 'Liberty Bell'],
        ['Alcremie', ['Fairy'], 'Chocolate'],
        ['Steelix', ['Steel', 'Ground'], 'Steel mills'],
        ['Hitmonchan', ['Fighting'], 'Rocky'],
        ['Ponyta', ['Fire'], 'Amish buggies'],
      ],
    },
    {
      file: '07-illinois',
      state: 'Illinois',
      nickname: 'Land of Lincoln',
      subtitle: 'Deep dish is pizza and that’s final',
      bg: '#3B9FD6', bg2: '#123F5E',
      plate: { bg: '#FFFFFF', ink: '#1E3A8A', accent: '#C8102E' },
      // Tornadus is the Windy City, Munchlax eats the whole deep dish, Bronzor is the mirror-shiny Bean, Beartic is the Bears and the winters, Bouffalant is the Bulls, and Gyarados is Lake Michigan.
      team: [
        ['Tornadus', ['Flying'], 'Windy City'],
        ['Munchlax', ['Normal'], 'Deep dish'],
        ['Bronzor', ['Steel', 'Psychic'], 'The Bean'],
        ['Beartic', ['Ice'], 'Da Bears'],
        ['Bouffalant', ['Normal'], 'The Bulls'],
        ['Gyarados', ['Water', 'Flying'], 'Lake Michigan'],
      ],
    },
    {
      file: '08-ohio',
      state: 'Ohio',
      nickname: 'The Buckeye State',
      subtitle: 'Weird things only happen here',
      bg: '#BB0000', bg2: '#3F0909',
      plate: { bg: '#FFFFFF', ink: '#1F2937', accent: '#BB0000' },
      // Giratina rules a world where everything's a little off (only in Ohio), Seedot is a buckeye nut, Pidgeot is the Wright brothers' first flight, Toxtricity is the Rock & Roll Hall of Fame, Castform is four seasons in one day, and Sunkern is the cornfields.
      team: [
        ['Giratina', ['Ghost', 'Dragon'], 'Only in Ohio'],
        ['Seedot', ['Grass'], 'Buckeyes'],
        ['Pidgeot', ['Normal', 'Flying'], 'First flight'],
        ['Toxtricity', ['Electric', 'Poison'], 'Rock & Roll'],
        ['Castform', ['Normal'], 'Wild weather'],
        ['Sunkern', ['Grass'], 'Cornfields'],
      ],
    },
    {
      file: '09-georgia',
      state: 'Georgia',
      nickname: 'The Peach State',
      subtitle: 'Bless your heart (not a compliment)',
      bg: '#F28A63', bg2: '#8C3324',
      plate: { bg: '#FFFFFF', ink: '#1F2937', accent: '#E4572E' },
      // Ho-Oh is the phoenix on Atlanta's city seal, Talonflame is the Falcons, Bounsweet is the peaches, Polteageist is the sweet tea, Snorlax is blocking traffic on I-285, and Goomy is the humidity.
      team: [
        ['Ho-Oh', ['Fire', 'Flying'], 'Atlanta’s phoenix'],
        ['Talonflame', ['Fire', 'Flying'], 'The Falcons'],
        ['Bounsweet', ['Grass'], 'Peaches'],
        ['Polteageist', ['Ghost'], 'Sweet tea'],
        ['Snorlax', ['Normal'], 'I-285 traffic'],
        ['Goomy', ['Dragon'], 'Humidity'],
      ],
    },
  ],

  closing: {
    file: '10-closing',
    headline: 'Is your state next?',
    sub: 'Comment your state. The state in the most-liked comment makes Part 2, so like the ones you want to see.',
  },
};
