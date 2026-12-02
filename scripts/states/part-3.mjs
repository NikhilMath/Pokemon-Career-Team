// US states Part 3: the next smallest states by population going up
// (2020 Census): Montana, Rhode Island, Maine, New Hampshire, Hawaii, West
// Virginia, Idaho and Nebraska.
// Slides are written to slides/states-part-3/ and exported to
// export/states-part-3/. See part-1.mjs for how a state is laid out.

export default {
  // Posted. Frozen parts are never rebuilt or re-exported, so their slides
  // stay exactly as they went out, whatever changes in later parts.
  frozen: true,

  title: 'Your state’s Pokémon team',

  // No states named here: people should swipe to find theirs.
  tiktok: {
    title: "Your state's Pokémon team, Part 3",
    description: `Is your state in Part 3? Swipe to find out.

Not in here? Comment your state. The state in the most-liked comment gets into Part 4, so like the ones you want to see. Follow so you don't miss it.`,
  },

  // Victini lives on Liberty Garden, Unova's Statue of Liberty island, so it
  // fits a US series after Braviary and Landorus.
  cover: {
    file: '01-cover',
    pokemon: 'Victini',
    lines: ['Your state’s', 'Pokémon team'],
    ask: 'Swipe to find your state. Not here? Comment it',
  },

  states: [
    {
      file: '02-montana',
      state: 'Montana',
      nickname: 'Big Sky Country',
      subtitle: 'Next town is two hours away, so “close by”',
      bg: '#5C5AA8', bg2: '#1E1C45',
      plate: { bg: '#DCEBF7', ink: '#1E3A5F', accent: '#B45309' },
      // Rayquaza rules the big sky, Ursaluna is the grizzlies, Regice is Glacier National Park, Gogoat is the mountain goats, Copperajah is the Butte copper mines, and Goldeen is fly fishing.
      team: [
        ['Rayquaza', ['Dragon', 'Flying'], 'Big Sky'],
        ['Ursaluna', ['Ground', 'Normal'], 'Grizzly bears'],
        ['Regice', ['Ice'], 'Glacier National Park'],
        ['Gogoat', ['Grass'], 'Mountain goats'],
        ['Copperajah', ['Steel'], 'Butte copper mines'],
        ['Goldeen', ['Water'], 'Fly fishing'],
      ],
    },
    {
      file: '03-rhode-island',
      state: 'Rhode Island',
      nickname: 'The Ocean State',
      subtitle: 'Thinks a 30-minute drive is a road trip',
      bg: '#24508C', bg2: '#0B1B38',
      plate: { bg: '#FFFFFF', ink: '#1D4E89', accent: '#2B7BB9' },
      // Manaphy, Prince of the Sea, is the Ocean State, Shellder is the quahogs, Malamar is the fried calamari (the state appetizer), Combusken is the Rhode Island Red chicken, Dhelmise is Newport sailing, and Joltik is the smallest state.
      team: [
        ['Manaphy', ['Water'], 'The Ocean State'],
        ['Shellder', ['Water'], 'Quahogs'],
        ['Malamar', ['Dark', 'Psychic'], 'Fried calamari'],
        ['Combusken', ['Fire', 'Fighting'], 'Rhode Island Reds'],
        ['Dhelmise', ['Ghost', 'Grass'], 'Newport sailing'],
        ['Joltik', ['Bug', 'Electric'], 'Smallest state'],
      ],
    },
    {
      file: '04-maine',
      state: 'Maine',
      nickname: 'The Pine Tree State',
      subtitle: 'Wicked cold, and wicked proud of it',
      bg: '#1F5F5B', bg2: '#0A2423',
      plate: { bg: '#FFFFFF', ink: '#1E2A4A', accent: '#1F5F5B' },
      // Solgaleo is the first sunrise in the US (Cadillac Mountain), Crawdaunt is the lobsters, Lanturn is the lighthouses, Pineco is the Pine Tree State, Mr. Mime is Stephen King's clown, and Starly is the chickadee, the state bird.
      team: [
        ['Solgaleo', ['Psychic', 'Steel'], 'First sunrise'],
        ['Crawdaunt', ['Water', 'Dark'], 'Lobsters'],
        ['Lanturn', ['Water', 'Electric'], 'Lighthouses'],
        ['Pineco', ['Bug'], 'Pine Tree State'],
        ['Mr. Mime', ['Psychic', 'Fairy'], 'Stephen King'],
        ['Starly', ['Normal', 'Flying'], 'Chickadees'],
      ],
    },
    {
      file: '05-new-hampshire',
      state: 'New Hampshire',
      nickname: 'The Granite State',
      subtitle: 'Live free or die (and pay no sales tax)',
      bg: '#B5502A', bg2: '#3D160A',
      plate: { bg: '#FFFFFF', ink: '#14532D', accent: '#9A3412' },
      // Terrakion, the rock Sword of Justice, is "Live Free or Die", Probopass's mustached rock face is the Old Man of the Mountain, Leavanny is the leaf peepers, Exploud is the first-in-the-nation primary, Teddiursa is the black bears, and Cryogonal is Mount Washington's record cold.
      team: [
        ['Terrakion', ['Rock', 'Fighting'], 'Live Free or Die'],
        ['Probopass', ['Rock', 'Steel'], 'Old Man of the Mountain'],
        ['Leavanny', ['Bug', 'Grass'], 'Leaf peepers'],
        ['Exploud', ['Normal'], 'First primary'],
        ['Teddiursa', ['Normal'], 'Black bears'],
        ['Cryogonal', ['Ice'], 'Mount Washington'],
      ],
    },
    {
      file: '06-hawaii',
      state: 'Hawaii',
      nickname: 'The Aloha State',
      subtitle: 'Lives in paradise, still pays $9 for milk',
      bg: '#E0577A', bg2: '#5B1636',
      plate: { bg: '#FFFFFF', ink: '#1E3A8A', accent: '#DB2777' },
      // Tapu Koko guards Alola, the region based on Hawaii, Camerupt is Kilauea, Mantine is the surfing, Bellossom dances the hula, Tropius is the tropical fruit, and Tirtouga is the sea turtles.
      team: [
        ['Tapu Koko', ['Electric', 'Fairy'], 'Alola is Hawaii'],
        ['Camerupt', ['Fire', 'Ground'], 'Kilauea'],
        ['Mantine', ['Water', 'Flying'], 'Surfing'],
        ['Bellossom', ['Grass'], 'Hula'],
        ['Tropius', ['Grass', 'Flying'], 'Tropical fruit'],
        ['Tirtouga', ['Water', 'Rock'], 'Sea turtles'],
      ],
    },
    {
      file: '07-west-virginia',
      state: 'West Virginia',
      nickname: 'The Mountain State',
      subtitle: 'Every road is uphill, both ways',
      bg: '#3F6B2A', bg2: '#16260E',
      plate: { bg: '#FFFFFF', ink: '#002855', accent: '#C99700' },
      // Lunala, red-eyed with huge dark wings, is Mothman, Coalossal is coal country, Golem is the Mountain State, Buizel is whitewater rafting on the New River, Appletun is the Golden Delicious apple (first grown here), and Dachsbun is the pepperoni rolls.
      team: [
        ['Lunala', ['Psychic', 'Ghost'], 'Mothman'],
        ['Coalossal', ['Rock', 'Fire'], 'Coal country'],
        ['Golem', ['Rock', 'Ground'], 'Mountain State'],
        ['Buizel', ['Water'], 'Whitewater rafting'],
        ['Appletun', ['Grass', 'Dragon'], 'Golden Delicious'],
        ['Dachsbun', ['Fairy'], 'Pepperoni rolls'],
      ],
    },
    {
      file: '08-idaho',
      state: 'Idaho',
      nickname: 'The Gem State',
      subtitle: 'Not Iowa. Not Ohio. The potato one.',
      bg: '#8E2C48', bg2: '#2E0B18',
      plate: { bg: '#FFFFFF', ink: '#B91C1C', accent: '#1E3A8A' },
      // Diancie, the Jewel Pokémon, is the Gem State, Diglett digs up the famous potatoes, Arbok is the Snake River, Glaceon is Sun Valley skiing, Clefable is Craters of the Moon, and Rapidash is the Boise State Broncos.
      team: [
        ['Diancie', ['Rock', 'Fairy'], 'The Gem State'],
        ['Diglett', ['Ground'], 'Famous potatoes'],
        ['Arbok', ['Poison'], 'Snake River'],
        ['Glaceon', ['Ice'], 'Sun Valley skiing'],
        ['Clefable', ['Fairy'], 'Craters of the Moon'],
        ['Rapidash', ['Fire'], 'Boise State Broncos'],
      ],
    },
    {
      file: '09-nebraska',
      state: 'Nebraska',
      nickname: 'The Cornhusker State',
      subtitle: 'There is a lot of corn. A lot.',
      bg: '#A3142B', bg2: '#3A0710',
      plate: { bg: '#FFFFFF', ink: '#1E3A8A', accent: '#A3142B' },
      // Thundurus is the Tornado Alley storms, Scyther is the corn harvest, Onix is Chimney Rock, Swanna is the sandhill cranes, Shuckle (famous for making juice) is Kool-Aid, invented here, and Conkeldurr is Cornhuskers football.
      team: [
        ['Thundurus', ['Electric', 'Flying'], 'Tornado Alley'],
        ['Scyther', ['Bug', 'Flying'], 'Corn harvest'],
        ['Onix', ['Rock', 'Ground'], 'Chimney Rock'],
        ['Swanna', ['Water', 'Flying'], 'Sandhill cranes'],
        ['Shuckle', ['Bug', 'Rock'], 'Kool-Aid'],
        ['Conkeldurr', ['Fighting'], 'Cornhuskers'],
      ],
    },
  ],

  closing: {
    file: '10-closing',
    headline: 'Is your state next?',
    sub: 'Comment your state. The state in the most-liked comment makes Part 4, so like the ones you want to see.',
  },
};
