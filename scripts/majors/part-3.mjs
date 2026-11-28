// College majors Part 3: eight majors this time, picked from what
// people comment: Criminal Justice, Political Science, Economics, Marketing, Accounting, Kinesiology, Graphic Design, Social Work.

export default {
  title: 'Your college major’s Pokémon team',

  // No majors named here: people should swipe to find theirs.
  tiktok: {
    title: "Your college major's Pokémon team, Part 3",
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
      team: [
        ['Cobalion', ['Steel', 'Fighting']],
        ['Growlithe', ['Fire']],
        ['Mightyena', ['Dark']],
        ['Dusknoir', ['Ghost']],
        ['Honchkrow', ['Dark', 'Flying']],
        ['Pangoro', ['Fighting', 'Dark']],
      ],
    },
    {
      file: '03-political-science',
      major: 'Political Science',
      subtitle: 'Already planning the law school application',
      bg: '#B91C1C', icon: 'columns',
      notes: ['Debate club', 'Law school', 'Hot takes'],
      team: [
        ['Regigigas', ['Normal']],
        ['Nidoking', ['Poison', 'Ground']],
        ['Nidoqueen', ['Poison', 'Ground']],
        ['Kingdra', ['Water', 'Dragon']],
        ['Tyrantrum', ['Rock', 'Dragon']],
        ['Kecleon', ['Normal']],
      ],
    },
    {
      file: '04-economics',
      major: 'Economics',
      subtitle: 'Will explain inflation to you at a party',
      bg: '#15803D', icon: 'trend',
      notes: ['Supply & demand', 'Graphs', 'Stock tips'],
      team: [
        ['Hoopa', ['Psychic', 'Ghost']],
        ['Ursaring', ['Normal']],
        ['Combee', ['Bug', 'Flying']],
        ['Spoink', ['Psychic']],
        ['Klink', ['Steel']],
        ['Purrloin', ['Dark']],
      ],
    },
    {
      file: '05-marketing',
      major: 'Marketing',
      subtitle: 'Can sell you anything, including this video',
      bg: '#C026D3', icon: 'target',
      notes: ['Branding', 'Canva', 'Instagram'],
      team: [
        ['Ho-Oh', ['Fire', 'Flying']],
        ['Lopunny', ['Normal']],
        ['Beautifly', ['Bug', 'Flying']],
        ['Sudowoodo', ['Rock']],
        ['Chinchou', ['Water', 'Electric']],
        ['Cutiefly', ['Bug', 'Fairy']],
      ],
    },
    {
      file: '06-accounting',
      major: 'Accounting',
      subtitle: 'The numbers always add up (eventually)',
      bg: '#0369A1', icon: 'calculator',
      notes: ['Excel', 'Tax season', 'CPA exam'],
      team: [
        ['Registeel', ['Steel']],
        ['Magneton', ['Electric', 'Steel']],
        ['Unown', ['Psychic']],
        ['Bronzor', ['Steel', 'Psychic']],
        ['Watchog', ['Normal']],
        ['Elgyem', ['Psychic']],
      ],
    },
    {
      file: '07-kinesiology',
      major: 'Kinesiology',
      subtitle: 'Will tell you your squat form is wrong',
      bg: '#EA580C', icon: 'dumbbell',
      notes: ['Anatomy', 'Gym', 'Pre-PT'],
      team: [
        ['Terrakion', ['Rock', 'Fighting']],
        ['Hitmonlee', ['Fighting']],
        ['Hitmonchan', ['Fighting']],
        ['Machoke', ['Fighting']],
        ['Hawlucha', ['Fighting', 'Flying']],
        ['Mienfoo', ['Fighting']],
      ],
    },
    {
      file: '08-graphic-design',
      major: 'Graphic Design',
      subtitle: 'Can’t unsee bad kerning',
      bg: '#9333EA', icon: 'pen',
      notes: ['Adobe', 'Fonts', 'Critiques'],
      team: [
        ['Diancie', ['Rock', 'Fairy']],
        ['Grafaiai', ['Poison', 'Normal']],
        ['Inkay', ['Dark', 'Psychic']],
        ['Illumise', ['Bug']],
        ['Volbeat', ['Bug']],
        ['Kirlia', ['Psychic', 'Fairy']],
      ],
    },
    {
      file: '09-social-work',
      major: 'Social Work',
      subtitle: 'Here for everyone, running on coffee',
      bg: '#0D9488', icon: 'heart',
      notes: ['Case files', 'Empathy', 'Advocacy'],
      team: [
        ['Latias', ['Dragon', 'Psychic']],
        ['Bewear', ['Normal', 'Fighting']],
        ['Goodra', ['Dragon']],
        ['Swablu', ['Normal', 'Flying']],
        ['Teddiursa', ['Normal']],
        ['Cleffa', ['Fairy']],
      ],
    },
  ],

  closing: {
    file: '10-closing',
    headline: 'Is your major next?',
    sub: 'Drop your major in the comments and follow. Your team could be the next video.',
  },
};
