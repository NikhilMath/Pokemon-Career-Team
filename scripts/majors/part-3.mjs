// College majors Part 3: eight majors this time, picked from what
// people comment: Criminal Justice, Political Science, Economics, Marketing, Accounting, Kinesiology, Graphic Design, Social Work.

export default {
  // Posted. Frozen parts are never rebuilt or re-exported, so their slides
  // stay exactly as they went out, whatever changes in later parts.
  frozen: true,

  title: 'Your college major’s Pokémon team',

  // No majors named here: people should swipe to find theirs.
  tiktok: {
    title: "Your college major's Pokémon team, Part 3",
    hashtags: '#pokemon #collegemajor #college #studytok #pokemonteam #fyp',
    description: `Part 3, and it's twice as long: eight majors this time. Is yours in here? Swipe to find out.

Every major in this series comes from your comments. Drop yours below and follow. Your team could be the next video.`,
  },

  cover: {
    file: '01-cover',
    pokemon: 'Espathra',
    bg: '#9333EA',
    lines: ['Your', 'college major’s', 'Pokémon team'],
    ask: 'Drop your major in the comments and follow. Your team could be the next video',
  },

  majors: [
    {
      file: '02-criminal-justice',
      major: 'Criminal Justice',
      subtitle: 'Has watched every true crime documentary',
      bg: '#1E3A8A', icon: 'scale',
      notes: ['Law & Order', 'Forensics', 'Mock trials'],
      // Cobalion leads the Swords of Justice, Detective Pikachu solves cases, Growlithe is Officer Jenny's partner, Meowth is Team Rocket, Honchkrow is the mob boss, Mightyena is the K9 unit.
      team: [
        ['Cobalion', ['Steel', 'Fighting']],
        ['Pikachu', ['Electric']],
        ['Growlithe', ['Fire']],
        ['Meowth', ['Normal']],
        ['Honchkrow', ['Dark', 'Flying']],
        ['Mightyena', ['Dark']],
      ],
    },
    {
      file: '03-political-science',
      major: 'Political Science',
      subtitle: 'Already planning the law school application',
      bg: '#B91C1C', icon: 'columns',
      notes: ['Debate club', 'Law school', 'Hot takes'],
      // Rayquaza ended the Groudon-Kyogre war (diplomacy), Nidoking and Nidoqueen are the monarchy, Kingambit climbed to lead its pack, Kecleon changes colors to match any side, Primeape is every debate.
      team: [
        ['Rayquaza', ['Dragon', 'Flying']],
        ['Nidoking', ['Poison', 'Ground']],
        ['Nidoqueen', ['Poison', 'Ground']],
        ['Kingambit', ['Dark', 'Steel']],
        ['Kecleon', ['Normal']],
        ['Primeape', ['Fighting']],
      ],
    },
    {
      file: '04-economics',
      major: 'Economics',
      subtitle: 'Will explain inflation to you at a party',
      bg: '#15803D', icon: 'trend',
      notes: ['Supply & demand', 'Graphs', 'Stock tips'],
      // Meltan eats coins (inflation), Gholdengo is made of coins, Bouffalant and Ursaring are the bull and bear markets, Combee is the workforce, Gimmighoul is saving every coin.
      team: [
        ['Meltan', ['Steel']],
        ['Gholdengo', ['Steel', 'Ghost']],
        ['Bouffalant', ['Normal']],
        ['Ursaring', ['Normal']],
        ['Combee', ['Bug', 'Flying']],
        ['Gimmighoul', ['Ghost']],
      ],
    },
    {
      file: '05-marketing',
      major: 'Marketing',
      subtitle: 'Can sell you anything, including this video',
      bg: '#C026D3', icon: 'target',
      notes: ['Branding', 'Canva', 'Instagram'],
      // Ho-Oh is the flashiest brand, Mimikyu rebranded itself as Pikachu, Toucannon is the cereal box mascot, Lopunny is the influencer, Jigglypuff sings the jingle, Sudowoodo fakes it till it makes it.
      team: [
        ['Ho-Oh', ['Fire', 'Flying']],
        ['Mimikyu', ['Ghost', 'Fairy']],
        ['Toucannon', ['Normal', 'Flying']],
        ['Lopunny', ['Normal']],
        ['Jigglypuff', ['Normal', 'Fairy']],
        ['Sudowoodo', ['Rock']],
      ],
    },
    {
      file: '06-accounting',
      major: 'Accounting',
      subtitle: 'The numbers always add up (eventually)',
      bg: '#0369A1', icon: 'calculator',
      notes: ['Excel', 'Tax season', 'CPA exam'],
      // Uxie remembers every number, Porygon is the calculator, Psyduck has tax-season headaches, Noctowl is up all night, Watchog checks every receipt, Slowking calmly balances the books.
      team: [
        ['Uxie', ['Psychic']],
        ['Porygon', ['Normal']],
        ['Psyduck', ['Water']],
        ['Noctowl', ['Normal', 'Flying']],
        ['Watchog', ['Normal']],
        ['Slowking', ['Water', 'Psychic']],
      ],
    },
    {
      file: '07-kinesiology',
      major: 'Kinesiology',
      subtitle: 'Will tell you your squat form is wrong',
      bg: '#EA580C', icon: 'dumbbell',
      notes: ['Anatomy', 'Gym', 'Pre-PT'],
      // Marshadow copies your form to correct it, Machamp lives at the gym, Hitmonlee and Hitmonchan are kicks and punches, Conkeldurr lifts, Hawlucha does flips.
      team: [
        ['Marshadow', ['Fighting', 'Ghost']],
        ['Machamp', ['Fighting']],
        ['Hitmonlee', ['Fighting']],
        ['Hitmonchan', ['Fighting']],
        ['Conkeldurr', ['Fighting']],
        ['Hawlucha', ['Fighting', 'Flying']],
      ],
    },
    {
      file: '08-graphic-design',
      major: 'Graphic Design',
      subtitle: 'Can’t unsee bad kerning',
      bg: '#9333EA', icon: 'pen',
      notes: ['Adobe', 'Fonts', 'Critiques'],
      // Diancie is jewel-level aesthetic, Smeargle paints, Grafaiai does graffiti, Vivillon is all patterns, Inkay works in ink, Sylveon is the pastel palette.
      team: [
        ['Diancie', ['Rock', 'Fairy']],
        ['Smeargle', ['Normal']],
        ['Grafaiai', ['Poison', 'Normal']],
        ['Vivillon', ['Bug', 'Flying']],
        ['Inkay', ['Dark', 'Psychic']],
        ['Sylveon', ['Fairy']],
      ],
    },
    {
      file: '09-social-work',
      major: 'Social Work',
      subtitle: 'Here for everyone, running on coffee',
      bg: '#0D9488', icon: 'heart',
      notes: ['Case files', 'Empathy', 'Advocacy'],
      // Latias senses how people feel, Blissey and Audino take care of everyone, Bewear gives hugs, Comfey brings comfort, Togekiss shares happiness.
      team: [
        ['Latias', ['Dragon', 'Psychic']],
        ['Blissey', ['Normal']],
        ['Audino', ['Normal']],
        ['Bewear', ['Normal', 'Fighting']],
        ['Comfey', ['Fairy']],
        ['Togekiss', ['Fairy', 'Flying']],
      ],
    },
  ],

  closing: {
    file: '10-closing',
    headline: 'Is your major next?',
    sub: 'Drop your major in the comments and follow. Your team could be the next video.',
  },
};
