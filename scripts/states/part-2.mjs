// US states Part 2: New Jersey and Arizona from the comments, then the
// smallest states by population going up: Wyoming, Vermont, Alaska, North
// Dakota, South Dakota and Delaware.
// Slides are written to slides/states-part-2/ and exported to
// export/states-part-2/. See part-1.mjs for how a state is laid out.

export default {
  title: 'Your state’s Pokémon team',

  // No states named here: people should swipe to find theirs.
  tiktok: {
    title: "Your state's Pokémon team, Part 2",
    hashtags: '#pokemon #usstates #pokemonteam #pokemontiktok #fyp #alabama #alaska #arizona #arkansas #california #colorado #connecticut #delaware #florida #georgia #hawaii #idaho #illinois #indiana #iowa #kansas #kentucky #louisiana #maine #maryland #massachusetts #michigan #minnesota #mississippi #missouri #montana #nebraska #nevada #newhampshire #newjersey #newmexico #newyork #northcarolina #northdakota #ohio #oklahoma #oregon #pennsylvania #rhodeisland #southcarolina #southdakota #tennessee #texas #utah #vermont #virginia #washington #westvirginia #wisconsin #wyoming',
    description: `Is your state in Part 2? Some came from your comments. Swipe to find out.

Not in here? Comment your state. The state in the most-liked comment gets into Part 3, so like the ones you want to see. Follow so you don't miss it.`,
  },

  // Landorus, the land legendary from Unova (the region based on the US),
  // for a road trip across the country.
  cover: {
    file: '01-cover',
    pokemon: 'Landorus',
    lines: ['Your state’s', 'Pokémon team'],
    ask: 'Is your state in this part? Comment it if not',
  },

  states: [
    {
      file: '02-new-jersey',
      state: 'New Jersey',
      nickname: 'The Garden State',
      subtitle: 'Has never pumped their own gas, never will',
      bg: '#D9A441', bg2: '#5A3A10',
      plate: { bg: '#F3E9B5', ink: '#111111', accent: '#111111' },
      // Yveltal is the Jersey Devil, Ampharos is Edison's light bulb, Roserade is the Garden State, Grumpig is pork roll, Kingler is the Jersey Shore, and Ninjask is the mosquitoes.
      team: [
        ['Yveltal', ['Dark', 'Flying'], 'Jersey Devil'],
        ['Ampharos', ['Electric'], 'Edison’s light bulb'],
        ['Roserade', ['Grass', 'Poison'], 'Garden State'],
        ['Grumpig', ['Psychic'], 'Pork roll'],
        ['Kingler', ['Water'], 'Jersey Shore'],
        ['Ninjask', ['Bug', 'Flying'], 'Mosquitoes'],
      ],
    },
    {
      file: '03-arizona',
      state: 'Arizona',
      nickname: 'The Grand Canyon State',
      subtitle: 'It’s a dry heat (it is still 118°)',
      bg: '#D9692B', bg2: '#5B1E0F',
      plate: { bg: '#F7E3C0', ink: '#7A1F2B', accent: '#C2410C' },
      // Heatran is the heat, Cacturne is the saguaros, Excadrill digs the Grand Canyon, Seviper is the rattlesnakes, Dodrio is the roadrunners, and Skorupi is the scorpions.
      team: [
        ['Heatran', ['Fire', 'Steel'], 'It’s a dry heat'],
        ['Cacturne', ['Grass', 'Dark'], 'Saguaros'],
        ['Excadrill', ['Ground', 'Steel'], 'Grand Canyon'],
        ['Seviper', ['Poison'], 'Rattlesnakes'],
        ['Dodrio', ['Normal', 'Flying'], 'Roadrunners'],
        ['Skorupi', ['Poison', 'Bug'], 'Scorpions'],
      ],
    },
    {
      file: '04-wyoming',
      state: 'Wyoming',
      nickname: 'The Cowboy State',
      subtitle: 'More cows than people, and that’s fine',
      bg: '#8B5A2B', bg2: '#2C1A0D',
      plate: { bg: '#FFFFFF', ink: '#1F2A44', accent: '#8B1E1E' },
      // Volcanion blasts steam like Old Faithful, Bouffalant is the bison, Mudsdale is the cowboys' horse, Stantler is the elk, Stonjourner is Devils Tower, and Diggersby is the jackalope.
      team: [
        ['Volcanion', ['Fire', 'Water'], 'Old Faithful'],
        ['Bouffalant', ['Normal'], 'Bison'],
        ['Mudsdale', ['Ground'], 'Cowboys'],
        ['Stantler', ['Normal'], 'Elk'],
        ['Stonjourner', ['Rock'], 'Devils Tower'],
        ['Diggersby', ['Normal', 'Ground'], 'Jackalopes'],
      ],
    },
    {
      file: '05-vermont',
      state: 'Vermont',
      nickname: 'The Green Mountain State',
      subtitle: 'Puts maple syrup on everything, even snow',
      bg: '#2F7A3E', bg2: '#0F2E18',
      plate: { bg: '#1F6B35', ink: '#FFFFFF', accent: '#F2E8C9' },
      // Ogerpon is the green mountains, Trevenant is the maple trees, Sawsbuck is the fall leaves, Vanilluxe is Ben & Jerry's, Miltank is the dairy farms, and Abomasnow is the snowy winters.
      team: [
        ['Ogerpon', ['Grass'], 'Green Mountains'],
        ['Trevenant', ['Ghost', 'Grass'], 'Maple syrup'],
        ['Sawsbuck', ['Normal', 'Grass'], 'Fall leaves'],
        ['Vanilluxe', ['Ice'], 'Ben & Jerry’s'],
        ['Miltank', ['Normal'], 'Dairy farms'],
        ['Abomasnow', ['Grass', 'Ice'], 'Snowy winters'],
      ],
    },
    {
      file: '06-alaska',
      state: 'Alaska',
      nickname: 'The Last Frontier',
      subtitle: 'Sun sets at 4pm, or doesn’t set at all',
      bg: '#2C5E8C', bg2: '#0A1A2E',
      plate: { bg: '#F8F3D6', ink: '#1E3A8A', accent: '#D4A017' },
      // Suicune, the Aurora Pokémon, is the northern lights, Ursaring is the grizzlies, Wyrdeer is the moose, Basculin is the salmon run, Avalugg is the glaciers, and Braviary is the bald eagles.
      team: [
        ['Suicune', ['Water'], 'Northern lights'],
        ['Ursaring', ['Normal'], 'Grizzly bears'],
        ['Wyrdeer', ['Normal', 'Psychic'], 'Moose'],
        ['Basculin', ['Water'], 'Salmon run'],
        ['Avalugg', ['Ice'], 'Glaciers'],
        ['Braviary', ['Normal', 'Flying'], 'Bald eagles'],
      ],
    },
    {
      file: '07-north-dakota',
      state: 'North Dakota',
      nickname: 'The Peace Garden State',
      subtitle: 'Nobody has ever met someone from here',
      bg: '#C9A227', bg2: '#4A3A0A',
      plate: { bg: '#FFFFFF', ink: '#1F3A93', accent: '#A16207' },
      // Kyurem is the polar vortex, Muk is the oil fields, Sunflora is the sunflowers (ND grows the most), Watchog is the prairie dogs, Chatot is the "oh ya, you betcha" accent, and Brambleghast is the tumbleweeds.
      team: [
        ['Kyurem', ['Dragon', 'Ice'], 'Polar vortex'],
        ['Muk', ['Poison'], 'Oil fields'],
        ['Sunflora', ['Grass'], 'Sunflowers'],
        ['Watchog', ['Normal'], 'Prairie dogs'],
        ['Chatot', ['Normal', 'Flying'], 'Oh ya, you betcha'],
        ['Brambleghast', ['Grass', 'Ghost'], 'Tumbleweeds'],
      ],
    },
    {
      file: '08-south-dakota',
      state: 'South Dakota',
      nickname: 'The Mount Rushmore State',
      subtitle: 'Drove six hours to see four faces',
      bg: '#2F6690', bg2: '#0E2236',
      plate: { bg: '#EEF4FA', ink: '#1D4E89', accent: '#7A4A1E' },
      // Regirock is the faces carved in Mount Rushmore, Rhyperior is the Badlands, Cyclizar is the Sturgis bike rally, Unfezant is pheasant hunting, Tyrantrum is Sue the T. rex (found in SD), and Noibat is the bats in Wind Cave.
      team: [
        ['Regirock', ['Rock'], 'Mount Rushmore'],
        ['Rhyperior', ['Ground', 'Rock'], 'Badlands'],
        ['Cyclizar', ['Dragon', 'Normal'], 'Sturgis Rally'],
        ['Unfezant', ['Normal', 'Flying'], 'Pheasants'],
        ['Tyrantrum', ['Rock', 'Dragon'], 'T. rex Sue'],
        ['Noibat', ['Flying', 'Dragon'], 'Wind Cave bats'],
      ],
    },
    {
      file: '09-delaware',
      state: 'Delaware',
      nickname: 'The First State',
      subtitle: 'No sales tax, no idea where it is',
      bg: '#1B6E8C', bg2: '#0A2A36',
      plate: { bg: '#14161C', ink: '#F2C14E', accent: '#F2C14E' },
      // Arceus, the first Pokémon, is the First State, Torchic is the Blue Hens, Kabuto is the horseshoe crabs, Kingambit is the big companies incorporated here, Palossand is the beaches, and Pumpkaboo is Punkin Chunkin.
      team: [
        ['Arceus', ['Normal'], 'The First State'],
        ['Torchic', ['Fire'], 'Blue Hens'],
        ['Kabuto', ['Rock', 'Water'], 'Horseshoe crabs'],
        ['Kingambit', ['Dark', 'Steel'], 'Big companies'],
        ['Palossand', ['Ghost', 'Ground'], 'Beaches'],
        ['Pumpkaboo', ['Ghost', 'Grass'], 'Punkin Chunkin'],
      ],
    },
  ],

  closing: {
    file: '10-closing',
    headline: 'Is your state next?',
    sub: 'Comment your state. The state in the most-liked comment makes Part 3, so like the ones you want to see.',
  },
};
