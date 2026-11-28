// Part 1: the first six jobs. Slides are written to slides/part-1/ and
// exported to export/part-1/.

export default {
  title: 'Your Pokémon team based on your job',

  // What went with the slideshow on TikTok, kept here so the site shows it.
  tiktok: {
    title: 'Your job picked your Pokémon team 👀',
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
