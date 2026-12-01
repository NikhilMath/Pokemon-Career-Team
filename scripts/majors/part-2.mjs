// College majors Part 2: the next four most common US
// bachelor's majors (NCES degree counts): Engineering, Computer Science,
// Communications and Education.

export default {
  // Posted. Frozen parts are never rebuilt or re-exported, so their slides
  // stay exactly as they went out, whatever changes in later parts.
  frozen: true,

  title: 'Your college major’s Pokémon team',

  // No majors named here: people should swipe to find theirs.
  tiktok: {
    title: "Your college major's Pokémon team, Part 2",
    hashtags: '#pokemon #collegemajor #college #studytok #pokemonteam #fyp',
    description: `Part 2, going down the most common majors. Is yours in this one? Swipe to find out.

Drop your major in the comments and follow. Your team could be the next video.`,
  },

  // Inteleon, the one who always has the answer.
  cover: {
    file: '01-cover',
    pokemon: 'Inteleon',
    bg: '#0F766E',
    lines: ['Your', 'college major’s', 'Pokémon team'],
    ask: 'Drop your major in the comments and follow. Your team could be the next video',
  },

  majors: [
    {
      file: '02-engineering',
      major: 'Engineering',
      subtitle: 'Sleep is not part of the curriculum',
      bg: '#EA580C', icon: 'gear',
      notes: ['Calculus', 'All-nighters', 'Lab reports'],
      team: [
        ['Magearna', ['Steel', 'Fairy']],
        ['Golurk', ['Ground', 'Ghost']],
        ['Revavroom', ['Steel', 'Poison']],
        ['Copperajah', ['Steel']],
        ['Steelix', ['Steel', 'Ground']],
        ['Durant', ['Bug', 'Steel']],
      ],
    },
    {
      file: '03-computer-science',
      major: 'Computer Science',
      subtitle: 'It works on my machine',
      bg: '#0F766E', icon: 'code',
      notes: ['Debugging', 'Energy drinks', 'LeetCode'],
      team: [
        ['Porygon', ['Normal']],
        ['Genesect', ['Bug', 'Steel']],
        ['Joltik', ['Bug', 'Electric']],
        ['Charjabug', ['Bug', 'Electric']],
        ['Magnemite', ['Electric', 'Steel']],
        ['Sableye', ['Dark', 'Ghost']],
      ],
    },
    {
      file: '04-communications',
      major: 'Communications',
      subtitle: 'Main character in every group chat',
      bg: '#DC2626', icon: 'megaphone',
      notes: ['Public speaking', 'Social media', 'Podcast ideas'],
      team: [
        ['Meloetta', ['Normal', 'Psychic']],
        ['Toucannon', ['Normal', 'Flying']],
        ['Kricketune', ['Bug']],
        ['Murkrow', ['Dark', 'Flying']],
        ['Squawkabilly', ['Normal', 'Flying']],
        ['Oricorio', ['Fire', 'Flying']],
      ],
    },
    {
      file: '05-education',
      major: 'Education',
      subtitle: 'Future teacher, current coffee drinker',
      bg: '#A16207', icon: 'book',
      notes: ['Lesson plans', 'Student teaching', 'Gold stars'],
      team: [
        ['Victini', ['Psychic', 'Fire']],
        ['Hoothoot', ['Normal', 'Flying']],
        ['Machop', ['Fighting']],
        ['Grookey', ['Grass']],
        ['Tandemaus', ['Normal']],
        ['Pichu', ['Electric']],
      ],
    },
  ],

  closing: {
    file: '06-closing',
    headline: 'Is your major next?',
    sub: 'Drop your major in the comments and follow. Your team could be the next video.',
  },
};
