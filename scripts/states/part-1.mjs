// US states Part 1: eight states, starting with the biggest: California,
// Texas, Florida, New York, Pennsylvania, Illinois, Ohio and Georgia.
// Later parts are the states people comment.
// Slides are written to slides/states-part-1/ and exported to
// export/states-part-1/.
//
// Each state: `bg`/`bg2` are the slide's colors (top to bottom), `plate`
// is its license plate (background, letters, accent for the nickname and
// joke), `notes` are the three highway signs.

export default {
  title: 'Your state’s Pokémon team',

  // No states named here: people should swipe to find theirs.
  tiktok: {
    title: "Your state's Pokémon team, Part 1",
    description: `Is your state in Part 1? Swipe to find out.

Every state after this comes from your comments. Drop yours below and follow. Your team could be the next video.`,
  },

  // Braviary, the bald eagle Pokémon from Unova (the region based on New
  // York), for a US series.
  cover: {
    file: '01-cover',
    pokemon: 'Braviary',
    lines: ['Your state’s', 'Pokémon team'],
    ask: 'Drop your state in the comments and follow. Your team could be the next video',
  },

  states: [
    {
      file: '02-california',
      state: 'California',
      nickname: 'The Golden State',
      subtitle: 'Brings up the weather every single day',
      bg: '#F08A24', bg2: '#8A2E0C',
      plate: { bg: '#FAFAF7', ink: '#1E3A8A', accent: '#B91C1C' },
      notes: ['Beaches', 'Hollywood', 'Earthquakes'],
      // Groudon shakes the ground (earthquakes and droughts), Exeggutor is a palm tree, Gholdengo is the Gold Rush, Rotom is Silicon Valley tech, Popplio is the sea lions on the pier, and Sunflora is the sunshine.
      team: [
        ['Groudon', ['Ground']],
        ['Exeggutor', ['Grass', 'Psychic']],
        ['Gholdengo', ['Steel', 'Ghost']],
        ['Rotom', ['Electric', 'Ghost']],
        ['Popplio', ['Water']],
        ['Sunflora', ['Grass']],
      ],
    },
    {
      file: '03-texas',
      state: 'Texas',
      nickname: 'The Lone Star State',
      subtitle: 'Everything’s bigger here, including this team',
      bg: '#C2570C', bg2: '#4A2208',
      plate: { bg: '#F5F1E8', ink: '#111827', accent: '#BF0A30' },
      notes: ['BBQ', 'Cowboy boots', 'Heat'],
      // Deoxys came from space (Houston, mission control), Tauros is a longhorn, Mudsdale works the ranch, Sandshrew is the armadillo, Wailord is everything's bigger in Texas, and Torkoal is the BBQ smoker.
      team: [
        ['Deoxys', ['Psychic']],
        ['Tauros', ['Normal']],
        ['Mudsdale', ['Ground']],
        ['Sandshrew', ['Ground']],
        ['Wailord', ['Water']],
        ['Torkoal', ['Fire']],
      ],
    },
    {
      file: '04-florida',
      state: 'Florida',
      nickname: 'The Sunshine State',
      subtitle: 'Hurricane party? Never heard of evacuating',
      bg: '#14B8A6', bg2: '#0B4F63',
      plate: { bg: '#FFFFFF', ink: '#15803D', accent: '#EA580C' },
      notes: ['Gators', 'Hurricanes', 'Theme parks'],
      // Kyogre brings the hurricanes, Feraligatr is the gators, Flamigo is the flamingos, Pelipper is the pelicans, Slowbro is retirement taking it slow, and Primeape is Florida Man.
      team: [
        ['Kyogre', ['Water']],
        ['Feraligatr', ['Water']],
        ['Flamigo', ['Flying', 'Fighting']],
        ['Pelipper', ['Water', 'Flying']],
        ['Slowbro', ['Water', 'Psychic']],
        ['Primeape', ['Fighting']],
      ],
    },
    {
      file: '05-new-york',
      state: 'New York',
      nickname: 'The Empire State',
      subtitle: 'Walks faster than you, on purpose',
      bg: '#1E3A8A', bg2: '#0A1430',
      plate: { bg: '#F4C542', ink: '#0F2A6B', accent: '#0F2A6B' },
      notes: ['Subway', 'Pizza', 'Broadway'],
      // Meloetta sings on Broadway, Pidove is the pigeons, Rattata is the subway rats, Meowth is the bodega cat, Persian is Wall Street, and Gurdurr is the construction that never ends.
      team: [
        ['Meloetta', ['Normal', 'Psychic']],
        ['Pidove', ['Normal', 'Flying']],
        ['Rattata', ['Normal']],
        ['Meowth', ['Normal']],
        ['Persian', ['Normal']],
        ['Gurdurr', ['Fighting']],
      ],
    },
    {
      file: '06-pennsylvania',
      state: 'Pennsylvania',
      nickname: 'The Keystone State',
      subtitle: 'Will fight you over the best cheesesteak',
      bg: '#24508F', bg2: '#0C1D3A',
      plate: { bg: '#FFFFFF', ink: '#1E3A8A', accent: '#B8860B' },
      notes: ['Cheesesteaks', 'Liberty Bell', 'Chocolate'],
      // Registeel is Pittsburgh steel, Bronzong is the Liberty Bell, Alcremie is Hershey chocolate, Steelix is the steel mills, Hitmonchan is Rocky running the steps, and Ponyta pulls the Amish buggy.
      team: [
        ['Registeel', ['Steel']],
        ['Bronzong', ['Steel', 'Psychic']],
        ['Alcremie', ['Fairy']],
        ['Steelix', ['Steel', 'Ground']],
        ['Hitmonchan', ['Fighting']],
        ['Ponyta', ['Fire']],
      ],
    },
    {
      file: '07-illinois',
      state: 'Illinois',
      nickname: 'Land of Lincoln',
      subtitle: 'Deep dish is pizza and that’s final',
      bg: '#3B9FD6', bg2: '#123F5E',
      plate: { bg: '#FFFFFF', ink: '#1E3A8A', accent: '#C8102E' },
      notes: ['Deep dish', 'The Bean', 'Windy City'],
      // Tornadus is the Windy City, Munchlax eats the whole deep dish, Bronzor is the mirror-shiny Bean, Beartic is the Bears and the winters, Bouffalant is the Bulls, and Gyarados is Lake Michigan.
      team: [
        ['Tornadus', ['Flying']],
        ['Munchlax', ['Normal']],
        ['Bronzor', ['Steel', 'Psychic']],
        ['Beartic', ['Ice']],
        ['Bouffalant', ['Normal']],
        ['Gyarados', ['Water', 'Flying']],
      ],
    },
    {
      file: '08-ohio',
      state: 'Ohio',
      nickname: 'The Buckeye State',
      subtitle: 'Weird things only happen here',
      bg: '#BB0000', bg2: '#3F0909',
      plate: { bg: '#FFFFFF', ink: '#1F2937', accent: '#BB0000' },
      notes: ['Buckeyes', 'Cornfields', 'Roller coasters'],
      // Giratina rules a world where everything's a little off (only in Ohio), Seedot is a buckeye nut, Pidgeot is the Wright brothers' first flight, Toxtricity is the Rock & Roll Hall of Fame, Castform is four seasons in one day, and Sunkern is the cornfields.
      team: [
        ['Giratina', ['Ghost', 'Dragon']],
        ['Seedot', ['Grass']],
        ['Pidgeot', ['Normal', 'Flying']],
        ['Toxtricity', ['Electric', 'Poison']],
        ['Castform', ['Normal']],
        ['Sunkern', ['Grass']],
      ],
    },
    {
      file: '09-georgia',
      state: 'Georgia',
      nickname: 'The Peach State',
      subtitle: 'Bless your heart (not a compliment)',
      bg: '#F28A63', bg2: '#8C3324',
      plate: { bg: '#FFFFFF', ink: '#1F2937', accent: '#E4572E' },
      notes: ['Peaches', 'Sweet tea', 'Traffic'],
      // Ho-Oh is the phoenix on Atlanta's city seal, Talonflame is the Falcons, Bounsweet is the peaches, Polteageist is the sweet tea, Snorlax is blocking traffic on I-285, and Goomy is the humidity.
      team: [
        ['Ho-Oh', ['Fire', 'Flying']],
        ['Talonflame', ['Fire', 'Flying']],
        ['Bounsweet', ['Grass']],
        ['Polteageist', ['Ghost']],
        ['Snorlax', ['Normal']],
        ['Goomy', ['Dragon']],
      ],
    },
  ],

  closing: {
    file: '10-closing',
    headline: 'Is your state next?',
    sub: 'Drop your state in the comments and follow. Your team could be the next video.',
  },
};
