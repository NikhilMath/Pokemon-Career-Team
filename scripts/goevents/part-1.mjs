// Pokémon GO events Part 1: "What your favorite GO event says about you".
// Eight well-known events: Community Day, Safari Zone, Raid Hour,
// Halloween, GO Battle Weekend, Spotlight Hour, GO Fest and the holiday
// event. Later parts are the events people comment.
// Slides are written to slides/go-events-part-1/ and exported to
// export/go-events-part-1/.
//
// Each event: `roast` goes on its ticket, `bg`/`bg2` are its colors (top to
// bottom), and each team member is [name, types, why].

export default {
  title: 'What your favorite GO event says about you',

  // No events named here: people should swipe to find theirs.
  tiktok: {
    title: 'What your favorite Pokémon GO event says about you, Part 1',
    description: `Is your favorite event in here? Swipe to find out what it says about you, and your Pokémon team.

Comment your favorite event and it'll be in the next video. Follow so you see it.`,
  },

  // Meltan, the Mythical Pokémon first found in Pokémon GO.
  cover: {
    file: '01-cover',
    pokemon: 'Meltan',
    lines: ['What your', 'favorite', 'GO event', 'says about you'],
    ask: 'Comment your favorite event and it’ll be in the next video',
  },

  events: [
    {
      file: '02-community-day',
      event: 'Community Day',
      roast: 'Has 400 of one Pokémon and still wants more',
      bg: '#F97316', bg2: '#7C2D12',
      team: [
        ['Pikachu', ['Electric'], 'First Community Day'],
        ['Zygarde', ['Dragon', 'Ground'], 'Walking all day'],
        ['Dragonite', ['Dragon', 'Flying'], 'Draco Meteor'],
        ['Charizard', ['Fire', 'Flying'], 'Blast Burn'],
        ['Bulbasaur', ['Grass', 'Poison'], 'Frenzy Plant'],
        ['Eevee', ['Normal'], 'Eevee weekend'],
      ],
    },
    {
      file: '03-safari-zone',
      event: 'Safari Zone',
      roast: 'Booked a flight to catch a Kangaskhan',
      bg: '#A16207', bg2: '#3F2205',
      team: [
        ['Raikou', ['Electric'], 'Worth the trip'],
        ['Kangaskhan', ['Normal'], 'Only in Australia'],
        ['Tauros', ['Normal'], 'Only in North America'],
        ['Chansey', ['Normal'], 'Rare spawn'],
        ['Scyther', ['Bug', 'Flying'], 'Safari classic'],
        ['Pinsir', ['Bug'], 'Safari Zone OG'],
      ],
    },
    {
      file: '04-raid-hour',
      event: 'Raid Hour',
      roast: 'Plans the whole week around Wednesday at 6',
      bg: '#E11D48', bg2: '#4C0519',
      team: [
        ['Mewtwo', ['Psychic'], 'Legendary raid boss'],
        ['Machamp', ['Fighting'], 'Fighting counter'],
        ['Rhyperior', ['Ground', 'Rock'], 'Rock counter'],
        ['Metagross', ['Steel', 'Psychic'], 'Steel counter'],
        ['Mamoswine', ['Ice', 'Ground'], 'Ice counter'],
        ['Garchomp', ['Dragon', 'Ground'], 'Dragon counter'],
      ],
    },
    {
      file: '05-halloween',
      event: 'Halloween',
      roast: 'Thinks every Pokémon looks better in a costume',
      bg: '#4C3A8C', bg2: '#140F26',
      team: [
        ['Darkrai', ['Dark'], 'Halloween raids'],
        ['Gengar', ['Ghost', 'Poison'], 'Ghost spawns'],
        ['Pumpkaboo', ['Ghost', 'Grass'], 'Pumpkin patch'],
        ['Mismagius', ['Ghost'], 'Witch vibes'],
        ['Drifloon', ['Ghost', 'Flying'], 'Spooky balloon'],
        ['Mimikyu', ['Ghost', 'Fairy'], 'In costume'],
      ],
    },
    {
      file: '06-go-battle-weekend',
      event: 'GO Battle Weekend',
      roast: 'Has a strong opinion about shield baiting',
      bg: '#DB2777', bg2: '#500724',
      team: [
        ['Registeel', ['Steel'], 'Great League wall'],
        ['Medicham', ['Fighting', 'Psychic'], 'Counter spam'],
        ['Azumarill', ['Water', 'Fairy'], 'Bubble rat'],
        ['Swampert', ['Water', 'Ground'], 'Hydro Cannon'],
        ['Altaria', ['Dragon', 'Flying'], 'Sky Attack'],
        ['Umbreon', ['Dark'], 'Never faints'],
      ],
    },
    {
      file: '07-spotlight-hour',
      event: 'Spotlight Hour',
      roast: 'Shows up for one hour, every single Tuesday',
      bg: '#CA8A04', bg2: '#4A2F03',
      team: [
        ['Jirachi', ['Steel', 'Psychic'], 'Wishing for a shiny'],
        ['Pidgey', ['Normal', 'Flying'], 'Lucky Egg grind'],
        ['Magikarp', ['Water'], 'Candy grind'],
        ['Bidoof', ['Normal'], 'Bidoof breakout'],
        ['Ditto', ['Normal'], 'Disguised spawn'],
        ['Snorlax', ['Normal'], 'Couch session'],
      ],
    },
    {
      file: '08-go-fest',
      event: 'GO Fest',
      roast: 'Bought the ticket, the battery pack and the sunscreen',
      bg: '#2563EB', bg2: '#172554',
      team: [
        ['Mew', ['Psychic'], 'Special research'],
        ['Unown', ['Psychic'], 'Spelling it out'],
        ['Rotom', ['Electric', 'Ghost'], 'Battery at 3%'],
        ['Slowpoke', ['Water', 'Psychic'], 'Laggy servers'],
        ['Exeggcute', ['Grass', 'Psychic'], 'Big crowds'],
        ['Sunflora', ['Grass'], 'All day in the sun'],
      ],
    },
    {
      file: '09-holiday-event',
      event: 'Holiday Event',
      roast: 'Catches Pokémon with hot cocoa in hand',
      bg: '#16A34A', bg2: '#14532D',
      team: [
        ['Articuno', ['Ice', 'Flying'], 'Snow boost'],
        ['Delibird', ['Ice', 'Flying'], 'Holiday classic'],
        ['Stantler', ['Normal'], 'Reindeer'],
        ['Cubchoo', ['Ice'], 'Cold outside'],
        ['Snover', ['Grass', 'Ice'], 'Tree goes up'],
        ['Snorunt', ['Ice'], 'Snow day'],
      ],
    },
  ],

  closing: {
    file: '10-closing',
    headline: 'Is your event next?',
    sub: 'Comment your favorite event and it’ll be in the next video. Don’t forget to follow so you see it.',
  },
};
