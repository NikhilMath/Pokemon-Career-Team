// US states Part 5: Kentucky, Virginia, South Carolina and Michigan from the
// comments (West Virginia, Nebraska and New Hampshire were asked for too, but
// they were already in Part 3), then the smallest states left by population
// going up: New Mexico, Mississippi, Kansas and Arkansas. Part 6 has the last
// ten.
// Slides are written to slides/states-part-5/ and exported to
// export/states-part-5/. See part-1.mjs for how a state is laid out.

export default {
  title: 'Your state’s Pokémon team',

  // No states named here: people should swipe to find theirs.
  tiktok: {
    title: "Your state's Pokémon team, Part 5",
    description: `Part 5, half from your comments. Is your state here? Swipe to find out.

Not in here? Part 6 is the last one, with every state left, so all 50 get a team. Follow so you don't miss it.`,
  },

  // Zekrom, Reshiram's partner from Unova (the region based on the US).
  cover: {
    file: '01-cover',
    pokemon: 'Zekrom',
    lines: ['Your state’s', 'Pokémon team'],
    ask: 'More of your picks. Is your state here?',
  },

  // Under every state's team. Part 6 is every state left, so no need to
  // ask for states anymore.
  cta: 'Not here? Part 6 has every state left. Follow me.',

  states: [
    {
      file: '02-kentucky',
      state: 'Kentucky',
      nickname: 'The Bluegrass State',
      subtitle: 'Horses, bourbon, and a bucket of chicken',
      bg: '#2F5DA8', bg2: '#0D1F3D',
      plate: { bg: '#FFFFFF', ink: '#0B3D91', accent: '#2F5DA8' },
      // Keldeo, the Colt Pokémon, is the Kentucky Derby, Torchic is the fried chicken, Mamoswine is Mammoth Cave, Gholdengo is the Fort Knox gold, Liepard is the Kentucky Wildcats, and Kricketune is bluegrass music.
      team: [
        ['Keldeo', ['Water', 'Fighting'], 'Kentucky Derby'],
        ['Torchic', ['Fire'], 'Fried chicken'],
        ['Mamoswine', ['Ice', 'Ground'], 'Mammoth Cave'],
        ['Gholdengo', ['Steel', 'Ghost'], 'Fort Knox gold'],
        ['Liepard', ['Dark'], 'Wildcats'],
        ['Kricketune', ['Bug'], 'Bluegrass music'],
      ],
    },
    {
      file: '03-virginia',
      state: 'Virginia',
      nickname: 'The Old Dominion',
      subtitle: 'For lovers, and for sitting in traffic on I-95',
      bg: '#8C2A2A', bg2: '#2E0B0B',
      plate: { bg: '#FFFFFF', ink: '#1E2A5A', accent: '#8C2A2A' },
      // Enamorus, the Love-Hate Pokémon, is "Virginia is for Lovers", Krabby is the Chesapeake blue crabs, Oinkologne is Smithfield ham, Fletchling is the cardinal, the state bird, Kingambit is the Mother of Presidents (eight were born here), and Kecleon, which turns invisible, is the CIA.
      team: [
        ['Enamorus', ['Fairy', 'Flying'], 'Virginia is for Lovers'],
        ['Krabby', ['Water'], 'Blue crabs'],
        ['Oinkologne', ['Normal'], 'Smithfield ham'],
        ['Fletchling', ['Normal', 'Flying'], 'Cardinals'],
        ['Kingambit', ['Dark', 'Steel'], 'Mother of Presidents'],
        ['Kecleon', ['Normal'], 'CIA spies'],
      ],
    },
    {
      file: '04-south-carolina',
      state: 'South Carolina',
      nickname: 'The Palmetto State',
      subtitle: 'Sweet tea is not optional',
      bg: '#2A6F6A', bg2: '#0B2624',
      plate: { bg: '#FFFFFF', ink: '#1E3A5F', accent: '#2A6F6A' },
      // Cresselia, the Lunar Pokémon, is the crescent moon on the flag, Exeggutor is the palmetto tree, Combusken is the Gamecocks, Clauncher is shrimp and grits, Feraligatr is the Lowcountry gators, and Sandygast is Myrtle Beach.
      team: [
        ['Cresselia', ['Psychic'], 'Crescent moon flag'],
        ['Exeggutor', ['Grass', 'Psychic'], 'Palmetto trees'],
        ['Combusken', ['Fire', 'Fighting'], 'Gamecocks'],
        ['Clauncher', ['Water'], 'Shrimp and grits'],
        ['Feraligatr', ['Water'], 'Lowcountry gators'],
        ['Sandygast', ['Ghost', 'Ground'], 'Myrtle Beach'],
      ],
    },
    {
      file: '05-michigan',
      state: 'Michigan',
      nickname: 'The Great Lakes State',
      subtitle: 'Shows you where they live on their hand',
      bg: '#E0AE14', bg2: '#00274C',
      plate: { bg: '#FFFFFF', ink: '#00274C', accent: '#B8860B' },
      // Azelf, a lake guardian, is the Great Lakes, Revavroom, the engine Pokémon, is the Motor City, Cherubi is the Traverse City cherries, Toxtricity is Motown, Weavile's claws are the Wolverines, and Lanturn is the lighthouses (Michigan has the most).
      team: [
        ['Azelf', ['Psychic'], 'Great Lakes'],
        ['Revavroom', ['Steel', 'Poison'], 'Motor City'],
        ['Cherubi', ['Grass'], 'Cherries'],
        ['Toxtricity', ['Electric', 'Poison'], 'Motown'],
        ['Weavile', ['Dark', 'Ice'], 'Wolverines'],
        ['Lanturn', ['Water', 'Electric'], 'Lighthouses'],
      ],
    },
    {
      file: '06-new-mexico',
      state: 'New Mexico',
      nickname: 'Land of Enchantment',
      subtitle: 'Red or green? Answer carefully.',
      bg: '#1F8A8A', bg2: '#0A2E2E',
      plate: { bg: '#F7D046', ink: '#B22222', accent: '#B22222' },
      // Deoxys, the alien virus from space, is Roswell, Capsakid is the Hatch green chile, Drifblim is the Albuquerque Balloon Fiesta, Palossand is White Sands, Dodrio is the roadrunner (the state bird), and Noivern is the bats of Carlsbad Caverns.
      team: [
        ['Deoxys', ['Psychic'], 'Roswell aliens'],
        ['Capsakid', ['Grass'], 'Green chile'],
        ['Drifblim', ['Ghost', 'Flying'], 'Balloon Fiesta'],
        ['Palossand', ['Ghost', 'Ground'], 'White Sands'],
        ['Dodrio', ['Normal', 'Flying'], 'Roadrunners'],
        ['Noivern', ['Flying', 'Dragon'], 'Carlsbad Caverns bats'],
      ],
    },
    {
      file: '07-mississippi',
      state: 'Mississippi',
      nickname: 'The Magnolia State',
      subtitle: 'Can spell it faster than you can',
      bg: '#2B4C7E', bg2: '#0E1A2E',
      plate: { bg: '#FFFFFF', ink: '#1F3A6B', accent: '#B5862B' },
      // Suicune, which purifies rivers, is the Mississippi River, Whiscash is the catfish farms (Mississippi raises the most), Chatot is the mockingbird (the state bird, which copies sounds like Chatot), Lilligant is the magnolias, Politoed is Kermit (Jim Henson grew up in Leland), and Meowth is the Biloxi casinos.
      team: [
        ['Suicune', ['Water'], 'Mississippi River'],
        ['Whiscash', ['Water', 'Ground'], 'Catfish farms'],
        ['Chatot', ['Normal', 'Flying'], 'Mockingbirds'],
        ['Lilligant', ['Grass'], 'Magnolias'],
        ['Politoed', ['Water'], 'Kermit’s hometown'],
        ['Meowth', ['Normal'], 'Biloxi casinos'],
      ],
    },
    {
      file: '08-kansas',
      state: 'Kansas',
      nickname: 'The Sunflower State',
      subtitle: 'Flatter than a pancake. Scientifically proven.',
      bg: '#C98E12', bg2: '#3D2606',
      plate: { bg: '#FFFFFF', ink: '#1F3C88', accent: '#C98E12' },
      // Landorus, which makes crops grow, is the wheat fields, Sunflora is the sunflowers, Lillipup is Toto from The Wizard of Oz, Staraptor is the Jayhawks, Tauros is the Dodge City cattle drives, and Stunfisk, the flattest Pokémon, is how flat it is.
      team: [
        ['Landorus', ['Ground', 'Flying'], 'Wheat fields'],
        ['Sunflora', ['Grass'], 'Sunflowers'],
        ['Lillipup', ['Normal'], 'Toto from Oz'],
        ['Staraptor', ['Normal', 'Flying'], 'Jayhawks'],
        ['Tauros', ['Normal'], 'Cattle drives'],
        ['Stunfisk', ['Ground', 'Electric'], 'Flat as a pancake'],
      ],
    },
    {
      file: '09-arkansas',
      state: 'Arkansas',
      nickname: 'The Natural State',
      subtitle: 'Calls the hogs at full volume, on purpose',
      bg: '#9D2235', bg2: '#2E0810',
      plate: { bg: '#FFFFFF', ink: '#9D2235', accent: '#1F4E8C' },
      // Diancie is the Crater of Diamonds, where you keep what you dig up, Piloswine is the Razorbacks, Volcanion, which shoots steam, is Hot Springs, Torterra, with a forest on its back, is the Ozarks, Ducklett is the Stuttgart duck calling contest, and Gimmighoul, which hoards coins, is Walmart's hometown.
      team: [
        ['Diancie', ['Rock', 'Fairy'], 'Crater of Diamonds'],
        ['Piloswine', ['Ice', 'Ground'], 'Razorbacks'],
        ['Volcanion', ['Fire', 'Water'], 'Hot Springs'],
        ['Torterra', ['Grass', 'Ground'], 'Ozark Mountains'],
        ['Ducklett', ['Water', 'Flying'], 'Duck calling contest'],
        ['Gimmighoul', ['Ghost'], 'Walmart’s hometown'],
      ],
    },
  ],

  closing: {
    file: '10-closing',
    headline: 'Is your state next?',
    sub: 'Part 6 is the last one: every state left, so all 50 get a team.',
  },
};
