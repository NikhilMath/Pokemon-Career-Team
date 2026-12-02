// US states Part 5: every state came from the comments: Kentucky, Virginia,
// South Carolina and Michigan. (West Virginia, Nebraska and New Hampshire
// were asked for too, but they were already in Part 3.) More states are
// coming before it's posted.
// Slides are written to slides/states-part-5/ and exported to
// export/states-part-5/. See part-1.mjs for how a state is laid out.

export default {
  // Still being filled in: the sidebar marks it with a yield sign until
  // this is removed.
  wip: true,

  title: 'Your state’s Pokémon team',

  // No states named here: people should swipe to find theirs.
  tiktok: {
    title: "Your state's Pokémon team, Part 5",
    description: `Every state in Part 5 came from your comments. Is yours here? Swipe to find out.

Not in here? Comment your state. The state in the most-liked comment gets into Part 6, so like the ones you want to see. Follow so you don't miss it.`,
  },

  // Zekrom, Reshiram's partner from Unova (the region based on the US).
  cover: {
    file: '01-cover',
    pokemon: 'Zekrom',
    lines: ['Your state’s', 'Pokémon team'],
    ask: 'More of your picks. Is your state here?',
  },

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
  ],

  closing: {
    file: '06-closing',
    headline: 'Is your state next?',
    sub: 'Comment your state. The state in the most-liked comment makes Part 6, so like the ones you want to see.',
  },
};
