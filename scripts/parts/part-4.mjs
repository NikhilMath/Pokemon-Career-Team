// Part 4: eight niche jobs, the kind nobody ever makes a team for. From this
// part on the careers slides have a new look (`look: 'scenes'`, styled by
// slides/careers-scenes.css): each job is a drawn scene of its workplace
// (`scene`, one of the drawings in scripts/templates/careers/scenes.mjs)
// with the title on a name tag and the team on sticker tiles. Parts 1 to 3
// are frozen and keep the look they were posted with.
//
// A job sets `bg` (its dark base color: the name tag, the tiles and the
// site), `accent` (its one bright color) and `ink` (dark text on the
// accent). A team entry is [name, [types], reason]; the first one is the
// team's legendary or mythical, which gets gold stars by its name. Slides go to
// slides/part-4/ and export/part-4/.

export default {
  title: 'Your Pokémon team based on your job',

  // Made, not on TikTok yet. Once it is posted: delete this line and add
  // `frozen: true`.
  unposted: true,

  look: 'scenes',
  css: 'careers-scenes.css',

  // The caption never names the jobs, so people swipe to find theirs.
  tiktok: {
    title: "Your job's Pokémon team, Part 4",
    description: `Part 4 goes niche: eight jobs nobody ever makes a team for. Swipe to see if yours finally made it.

Every Pokémon has a reason it's on the team. Didn't see your job? Comment it. The most-liked ones make Part 5, so follow.`,
  },

  cover: {
    file: '01-cover',
    pokemon: 'Meowth',
    bg: '#4C1D95',
    lines: ['Your', 'Pokémon', 'team based', 'on your job'],
    edition: 'The niche jobs edition',
    hook: 'Nobody ever does your job? We did.',
  },

  jobs: [
    {
      file: '02-zamboni-driver',
      job: 'Zamboni Driver',
      subtitle: 'Top speed 9 mph. Gets a standing ovation anyway.',
      bg: '#0C2D55', accent: '#7DD3FC', ink: '#082040', icon: 'snowflake', scene: 'rink',
      team: [
        ['Articuno', ['Ice', 'Flying'], 'One flap, rink refrozen'],
        ['Avalugg', ['Ice'], 'Basically a walking rink'],
        ['Glalie', ['Ice'], 'A hockey puck with a face'],
        ['Eiscue', ['Ice'], 'Head is one big ice cube'],
        ['Hitmonchan', ['Fighting'], 'Here for the hockey fights'],
        ['Piplup', ['Water'], 'Belly-slides the fresh ice'],
      ],
    },
    {
      file: '03-beekeeper',
      job: 'Beekeeper',
      subtitle: 'Gets stung at work. Brings home honey.',
      bg: '#4A2506', accent: '#FCD34D', ink: '#3B1D04', icon: 'honeycomb', scene: 'apiary',
      team: [
        ['Shaymin', ['Grass'], 'Makes the whole field bloom'],
        ['Vespiquen', ['Bug', 'Flying'], 'The queen. You just work here.'],
        ['Beedrill', ['Bug', 'Poison'], 'The one that got in the suit'],
        ['Ribombee', ['Bug', 'Fairy'], 'Same-day pollen delivery'],
        ['Teddiursa', ['Normal'], 'Keeps sampling the product'],
        ['Koffing', ['Poison'], 'The smoker. Calms the hive.'],
      ],
    },
    {
      file: '04-storm-chaser',
      job: 'Storm Chaser',
      subtitle: 'Tornado warning? Grabs the car keys.',
      bg: '#12302D', accent: '#FDE047', ink: '#10201E', icon: 'tornado', scene: 'storm',
      team: [
        ['Tornadus', ['Flying'], 'The tornado you’re chasing'],
        ['Castform', ['Normal'], 'A live weather report'],
        ['Manectric', ['Electric'], 'Lightning rod on four legs'],
        ['Pelipper', ['Water', 'Flying'], 'Brings the rain itself'],
        ['Shiftry', ['Grass', 'Dark'], 'Whips up the wind for fun'],
        ['Drifblim', ['Ghost', 'Flying'], 'Goes where the wind goes'],
      ],
    },
    {
      file: '05-tattoo-artist',
      job: 'Tattoo Artist',
      subtitle: '“It only hurts a little.” It does not.',
      bg: '#1B1B22', accent: '#FB7185', ink: '#19090F', icon: 'needle', scene: 'tattoo',
      team: [
        ['Rayquaza', ['Dragon', 'Flying'], 'The dragon everyone asks for'],
        ['Smeargle', ['Normal'], 'Signs every piece it does'],
        ['Grafaiai', ['Poison', 'Normal'], 'Mixes its own ink'],
        ['Octillery', ['Water'], 'Never runs out of ink'],
        ['Qwilfish', ['Water', 'Poison'], 'Needles for days'],
        ['Arbok', ['Poison'], 'Born with a chest piece'],
      ],
    },
    {
      file: '06-mascot-performer',
      job: 'Mascot Performer',
      subtitle: '105 degrees in the suit. Still dancing.',
      bg: '#7F1230', accent: '#FDE68A', ink: '#4A0A1C', icon: 'star', scene: 'stadium',
      team: [
        ['Victini', ['Psychic', 'Fire'], 'Home team always wins'],
        ['Mimikyu', ['Ghost', 'Fairy'], 'Somebody’s in that costume'],
        ['Ludicolo', ['Water', 'Grass'], 'Cannot stop dancing'],
        ['Pikachu', ['Electric'], 'Most famous mascot alive'],
        ['Mr. Mime', ['Psychic', 'Fairy'], 'Whole act, zero words'],
        ['Spinda', ['Normal'], 'Dizzy from the spin move'],
      ],
    },
    {
      file: '07-lighthouse-keeper',
      job: 'Lighthouse Keeper',
      subtitle: 'Coworkers: one lamp and 4,000 seagulls',
      bg: '#0A3442', accent: '#FDBA4D', ink: '#072630', icon: 'lighthouse', scene: 'lighthouse',
      team: [
        ['Lugia', ['Psychic', 'Flying'], 'Shows up on stormy nights'],
        ['Ampharos', ['Electric'], 'Has lit a real lighthouse'],
        ['Wingull', ['Water', 'Flying'], 'Seagull 1 of 4,000'],
        ['Lanturn', ['Water', 'Electric'], 'Backup bulb, underwater'],
        ['Dhelmise', ['Ghost', 'Grass'], 'What happens without you'],
        ['Krabby', ['Water'], 'Your only neighbor'],
      ],
    },
    {
      file: '08-sommelier',
      job: 'Sommelier',
      subtitle: 'Smells a grape, names the hillside',
      bg: '#4A1024', accent: '#F2C572', ink: '#33091A', icon: 'wineglass', scene: 'cellar',
      team: [
        ['Zarude', ['Dark', 'Grass'], 'Tends the vines by hand'],
        ['Shuckle', ['Bug', 'Rock'], 'Ferments berries in its shell'],
        ['Slurpuff', ['Fairy'], 'Best nose in the business'],
        ['Lickitung', ['Normal'], 'Seven feet of palate'],
        ['Applin', ['Grass', 'Dragon'], 'Notes of green apple'],
        ['Persian', ['Normal'], 'Judges your house red'],
      ],
    },
    {
      file: '09-mortician',
      job: 'Mortician',
      subtitle: 'The last person to ever let you down',
      bg: '#2A1B45', accent: '#C4B5FD', ink: '#1D1233', icon: 'lily', scene: 'parlor',
      team: [
        ['Giratina', ['Ghost', 'Dragon'], 'Runs the other side'],
        ['Cofagrigus', ['Ghost'], 'Brought its own casket'],
        ['Houndstone', ['Ghost'], 'Came with a headstone'],
        ['Chandelure', ['Ghost', 'Fire'], 'Mood lighting, handled'],
        ['Florges', ['Fairy'], 'Does all the arrangements'],
        ['Gothitelle', ['Psychic'], 'Wears black every single day'],
      ],
    },
  ],

  closing: {
    file: '10-closing',
    bg: '#4C1D95',
    band: 'Now hiring for Part 5',
    headline: 'Didn’t see your job?',
    sub: 'The weirder the job, the better the team.',
    steps: ['Comment your job', 'Like the ones you want', 'Most-liked make Part 5'],
  },
};
