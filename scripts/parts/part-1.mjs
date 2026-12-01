// Part 1: the first six jobs. Slides are written to slides/part-1/ and
// exported to export/part-1/.

export default {
  // Posted. Frozen parts are never rebuilt or re-exported, so their slides
  // stay exactly as they went out, whatever changes in later parts.
  frozen: true,

  title: 'Your Pokémon team based on your job',

  // What went with the slideshow on TikTok, kept here so the site shows it.
  tiktok: {
    title: 'Your job picked your Pokémon team 👀',
    hashtags: '#pokemon #pokemonteam #jobs #worktok #pokemontiktok #fyp',
    description: `Swipe to find your job ➡️ Did I nail yours?

💻 IT Worker: Porygon-Z (made of code, still buggy), Rotom in every broken printer, and Ditto asking if you tried turning it off and on again.

🩺 Nurse: Blissey pulling a double shift with a smile, Audino hearing your heartbeat, and Snorlax for post-shift energy.

📚 Teacher: Alakazam knows the answer before you ask, Chatot repeats the same lesson five periods in a row, and Kangaskhan carries 30 kids at all times.

🍳 Chef: Magmortar doesn't use the oven, it IS the oven. Sirfetch'd brings its own leek, and Gyarados runs the dinner rush.

🦺 Construction Worker: Machamp with four arms and zero breaks, Excadrill digging the foundation by lunch, and Probopass the site foreman. Look at that mustache.

💼 Office Worker: Slowking in middle management, Komala asleep at the desk since 2019, and Pelipper hitting reply-all. Every. Time.

Don't see your job? Drop it in the comments 👇 The most-liked careers get their own team next round.`,
  },

  // Slide 1. The cover Pokémon's full-size artwork is fetched by `npm run sprites`.
  cover: {
    file: '01-cover',
    pokemon: 'Rotom',
    bg: '#E11D74',
    lines: ['Your', 'Pokémon', 'team', 'based on', 'your job'],
  },

  jobs: [
    {
      file: '02-it-worker',
      job: 'Information Technology Worker',
      short: 'IT Worker',
      subtitle: 'Help desk, sysadmins & whoever fixes the Wi-Fi',
      bg: '#2563EB', fg: '#FFFFFF', icon: 'laptop',
      // Photos from Pexels (free to use): [file in photos/part-1/, Pexels id, photographer]
      photos: [
        ['it-1.jpg', 6804590, 'cottonbro studio'],
        ['it-2.jpg', 31869847, 'Bulat843'],
        ['it-3.jpg', 4705628, 'cottonbro studio'],
      ],
      team: [
        ['Porygon-Z', ['Normal']],
        ['Rotom', ['Electric', 'Ghost']],
        ['Magnezone', ['Electric', 'Steel']],
        ['Ditto', ['Normal']],
        ['Klinklang', ['Steel']],
        ['Slowpoke', ['Water', 'Psychic']],
      ],
    },
    {
      file: '03-nurse',
      job: 'Nurse',
      subtitle: 'Twelve-hour shifts, zero complaints (out loud)',
      bg: '#DB2777', fg: '#FFFFFF', icon: 'medical',
      // Photos from Pexels (free to use): [file in photos/part-1/, Pexels id, photographer]
      photos: [
        ['nurse-1.jpg', 5430213, 'Wundef Media'],
        ['nurse-2.jpg', 6129236, 'RDNE Stock project'],
        ['nurse-3.jpg', 6098055, 'Laura James'],
      ],
      team: [
        ['Blissey', ['Normal']],
        ['Audino', ['Normal']],
        ['Alomomola', ['Water']],
        ['Comfey', ['Fairy']],
        ['Hatterene', ['Psychic', 'Fairy']],
        ['Snorlax', ['Normal']],
      ],
    },
    {
      file: '04-teacher',
      job: 'Teacher',
      subtitle: 'Shaping young minds on a coffee budget',
      bg: '#C2410C', fg: '#FFFFFF', icon: 'book',
      // Photos from Pexels (free to use): [file in photos/part-1/, Pexels id, photographer]
      photos: [
        ['teacher-1.jpg', 8617773, 'Yan Krukau'],
        ['teacher-2.jpg', 5905923, 'Katerina Holmes'],
        ['teacher-3.jpg', 8423069, 'Pavel Danilyuk'],
      ],
      team: [
        ['Alakazam', ['Psychic']],
        ['Exploud', ['Normal']],
        ['Chatot', ['Normal', 'Flying']],
        ['Xatu', ['Psychic', 'Flying']],
        ['Smeargle', ['Normal']],
        ['Kangaskhan', ['Normal']],
      ],
    },
    {
      file: '05-chef',
      job: 'Chef',
      subtitle: 'Yes, chef. Behind. Hot pan.',
      bg: '#DC2626', fg: '#FFFFFF', icon: 'chefHat',
      // Photos from Pexels (free to use): [file in photos/part-1/, Pexels id, photographer]
      photos: [
        ['chef-1.jpg', 27685507, '神尾之風'],
        ['chef-2.jpg', 4253315, 'cottonbro studio'],
        ['chef-3.jpg', 4590943, 'ArtHouse Studio'],
      ],
      team: [
        ['Magmortar', ['Fire']],
        ["Sirfetch'd", ['Fighting']],
        ['Slurpuff', ['Fairy']],
        ['Garganacl', ['Rock']],
        ['Scovillain', ['Grass', 'Fire']],
        ['Gyarados', ['Water', 'Flying']],
      ],
    },
    {
      file: '06-construction-worker',
      job: 'Construction Worker',
      subtitle: 'Hard hats on, coffee in hand, 6 a.m. start',
      bg: '#FACC15', fg: '#1C1917', icon: 'hardHat',
      // Photos from Pexels (free to use): [file in photos/part-1/, Pexels id, photographer]
      photos: [
        ['construction-1.jpg', 38146879, 'Bulat843'],
        ['construction-2.jpg', 36601725, 'Harrun Muhammad'],
        ['construction-3.jpg', 11293626, 'Safari Consoler'],
      ],
      team: [
        ['Conkeldurr', ['Fighting']],
        ['Excadrill', ['Ground', 'Steel']],
        ['Tinkaton', ['Fairy', 'Steel']],
        ['Machamp', ['Fighting']],
        ['Diggersby', ['Normal', 'Ground']],
        ['Probopass', ['Rock', 'Steel']],
      ],
    },
    {
      file: '07-office-worker',
      job: 'Office Worker',
      subtitle: 'Per my last email…',
      bg: '#7C3AED', fg: '#FFFFFF', icon: 'briefcase',
      // Photos from Pexels (free to use): [file in photos/part-1/, Pexels id, photographer]
      photos: [
        ['office-1.jpg', 7438090, 'cottonbro studio'],
        ['office-2.jpg', 7993573, 'Thirdman'],
        ['office-3.jpg', 12911261, 'Mizuno K'],
      ],
      team: [
        ['Slowking', ['Water', 'Psychic']],
        ['Gholdengo', ['Steel', 'Ghost']],
        ['Klefki', ['Steel', 'Fairy']],
        // The brief had Komala as Normal/Dragon and Musharna as Psychic/Fairy;
        // PokéAPI (and the games) have both as single-type.
        ['Komala', ['Normal']],
        ['Musharna', ['Psychic']],
        ['Pelipper', ['Water', 'Flying']],
      ],
    },
  ],

  closing: {
    file: '08-closing',
    bg: '#0F172A',
    headline: 'Most-liked careers make the next round',
    sub: 'Comment your job and like the ones you want to see. The top comments get their Pokémon team next.',
  },
};
