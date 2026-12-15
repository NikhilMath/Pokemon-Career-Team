// Part 3: eight jobs, including two people asked about that aren't a job
// title (On Disability, Unemployed). From this part on, no job photos: each
// Pokémon has a reason tag under it (the third item in its team entry), and
// every team has a legendary or mythical. Slides go to slides/part-3/ and
// export/part-3/.

export default {
  title: 'Your Pokémon team based on your job',

  // Posted on TikTok: its slides never change. (Three teams have two Pokémon
  // from one evolution line; that rule came after it was posted.)
  frozen: true,

  // The caption never names the jobs, so people swipe to find theirs.
  tiktok: {
    title: "Your job's Pokémon team, Part 3",
    description: `Part 3 is here, with eight jobs this time. Swipe to find yours.

Every Pokémon has a reason it made the team, and every team has a legendary or mythical.

Is your job in this one? If not, drop it in the comments. The most-liked careers make Part 4. Follow so you don't miss it.`,
  },

  cover: {
    file: '01-cover',
    pokemon: 'Lucario',
    bg: '#EA580C',
    lines: ['Your', 'Pokémon', 'team', 'based on', 'your job'],
  },

  jobs: [
    {
      file: '02-firefighter',
      job: 'Firefighter',
      subtitle: 'Runs in when everyone else runs out',
      bg: '#B91C1C', fg: '#FFFFFF', icon: 'flame',
      team: [
        ['Entei', ['Fire'], 'Walks right into the fire'],
        ['Blastoise', ['Water'], 'Two built-in fire hoses'],
        ['Squirtle', ['Water'], 'Squirtle Squad, on duty'],
        ['Arcanine', ['Fire'], 'The firehouse dog'],
        ['Machamp', ['Fighting'], 'Carries four people out'],
        ['Torkoal', ['Fire'], 'Smells like smoke all shift'],
      ],
    },
    {
      file: '03-doctor',
      job: 'Doctor',
      subtitle: 'Twelve years of school, still unreadable handwriting',
      bg: '#0E7490', fg: '#FFFFFF', icon: 'stethoscope',
      team: [
        ['Ho-Oh', ['Fire', 'Flying'], 'Brings you back to life'],
        ['Blissey', ['Normal'], 'Heals anything'],
        ['Audino', ['Normal'], 'Hears your heartbeat'],
        ['Alakazam', ['Psychic'], 'IQ of 5,000'],
        ['Chansey', ['Normal'], 'Always on call'],
        ['Comfey', ['Fairy'], 'Get-well flowers included'],
      ],
    },
    {
      file: '04-truck-driver',
      job: 'Truck Driver',
      subtitle: '1,000 miles and three gas station coffees',
      bg: '#1D4ED8', fg: '#FFFFFF', icon: 'truck',
      team: [
        ['Regigigas', ['Normal'], 'Towed whole continents'],
        ['Copperajah', ['Steel'], 'Hauls tons all day'],
        ['Revavroom', ['Steel', 'Poison'], 'Literally an engine'],
        ['Cyclizar', ['Dragon', 'Normal'], 'Built for long rides'],
        ['Hoothoot', ['Normal', 'Flying'], 'Awake all night'],
        ['Snorlax', ['Normal'], 'Never skips a truck stop'],
      ],
    },
    {
      file: '05-retail-worker',
      job: 'Retail Worker',
      subtitle: 'No, we don’t have more in the back',
      bg: '#15803D', fg: '#FFFFFF', icon: 'cart',
      team: [
        ['Hoopa', ['Psychic', 'Ghost'], 'Finds it in the back'],
        ['Kecleon', ['Normal'], 'Runs every shop'],
        ['Gholdengo', ['Steel', 'Ghost'], 'Made of 1,000 coins'],
        ['Klefki', ['Steel', 'Fairy'], 'Holds every store key'],
        ['Delibird', ['Ice', 'Flying'], 'Gift wrap station'],
        ['Cinccino', ['Normal'], 'Dusts every shelf'],
      ],
    },
    {
      file: '06-mechanic',
      job: 'Mechanic',
      subtitle: 'That noise? Yeah, that’s not good.',
      bg: '#334155', fg: '#FFFFFF', icon: 'wrench',
      team: [
        ['Heatran', ['Fire', 'Steel'], 'Welds anything'],
        ['Klinklang', ['Steel'], 'Literally gears'],
        ['Tinkaton', ['Fairy', 'Steel'], 'A hammer for every job'],
        ['Magnezone', ['Electric', 'Steel'], 'Finds every lost bolt'],
        ['Rotom', ['Electric', 'Ghost'], 'Lives in the engine'],
        ['Muk', ['Poison'], 'Oil stains for days'],
      ],
    },
    {
      file: '07-veterinarian',
      job: 'Veterinarian',
      subtitle: 'Every patient bites, and none can say where it hurts',
      bg: '#65A30D', fg: '#FFFFFF', icon: 'paw',
      team: [
        ['Xerneas', ['Fairy'], 'Gives life to every creature'],
        ['Sylveon', ['Fairy'], 'Calms any scared pet'],
        ['Kangaskhan', ['Normal'], 'Gentle with the babies'],
        ['Lillipup', ['Normal'], 'Good boy, it’s just a shot'],
        ['Skitty', ['Normal'], 'Will not go in the carrier'],
        ['Eevee', ['Normal'], 'First checkup nerves'],
      ],
    },
    {
      file: '08-on-disability',
      lead: 'Your Pokémon team if you’re…',
      job: 'On Disability',
      subtitle: 'Doing hard things every day, no applause',
      bg: '#7C3AED', fg: '#FFFFFF', icon: 'heart',
      team: [
        ['Magearna', ['Steel', 'Fairy'], 'Built different, and proud'],
        ['Shedinja', ['Bug', 'Ghost'], 'One HP, still fighting'],
        ['Mimikyu', ['Ghost', 'Fairy'], 'Not every fight is visible'],
        ['Stoutland', ['Normal'], 'Best service dog around'],
        ['Wobbuffet', ['Psychic'], 'Takes every hit, bounces back'],
        ['Snorlax', ['Normal'], 'Rest days count'],
      ],
    },
    {
      file: '09-unemployed',
      lead: 'Your Pokémon team if you’re…',
      job: 'Unemployed',
      subtitle: 'Between opportunities. Very busy, actually.',
      bg: '#0F766E', fg: '#FFFFFF', icon: 'search',
      team: [
        ['Jirachi', ['Steel', 'Psychic'], 'Wishing for a callback'],
        ['Ditto', ['Normal'], 'Could be anything, really'],
        ['Unown', ['Psychic'], 'Cover letter #47'],
        ['Psyduck', ['Water'], 'Every interview: headache'],
        ['Meowth', ['Normal'], 'Stretching every coin'],
        ['Slaking', ['Normal'], 'Up by noon, no guilt'],
      ],
    },
  ],

  closing: {
    file: '10-closing',
    bg: '#0F172A',
    headline: 'Most-liked careers make the next round',
    sub: 'Comment your job and like the ones you want to see. The top comments get their Pokémon team next.',
  },
};
