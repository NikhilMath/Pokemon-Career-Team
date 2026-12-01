// Part 2: 911 Dispatcher and Ranch Worker (asked for in Part 1's comments)
// plus four more. Slides are written to slides/part-2/ and exported to
// export/part-2/. Photos are in photos/part-2/.

export default {
  // Posted. Frozen parts are never rebuilt or re-exported, so their slides
  // stay exactly as they went out, whatever changes in later parts.
  frozen: true,

  title: 'Your Pokémon team based on your job',

  tiktok: {
    title: "Your job's Pokémon team, Part 2",
    hashtags: '#pokemon #pokemonteam #jobs #worktok #pokemontiktok #fyp',
    description: `You asked, so here's Part 2. Swipe to find your job.

911 Dispatcher: Ampharos is the light in everyone's worst night, Hypno keeps every caller calm, and Noctowl hasn't slept since 2015.

Ranch Worker: Tauros needs wrangling, Miltank is the real boss, and Stoutland has been herding Wooloo since sunrise.

Barista: Polteageist is literally made of tea, Coalossal is the espresso machine, and Slakoth is every 6 a.m. customer.

Electrician: Galvantula runs the wiring, Toxtricity is the live wire, and Electivire is why you don't touch anything.

Flight Attendant: Togekiss serves with a smile, Jigglypuff puts the whole cabin to sleep, and Corviknight is literally an air taxi.

Lifeguard: Floatzel is a built-in float, Lapras ferries everyone back to shore, and Palossand is the sandcastle that fights back.

Don't see your job? Drop it in the comments. The most-liked careers make Part 3. Follow so you don't miss it.

Photos are NOT AI generated, they come from pexels.com`,
  },

  cover: {
    file: '01-cover',
    pokemon: 'Tauros',
    bg: '#16A34A',
    lines: ['Your', 'Pokémon', 'team', 'based on', 'your job'],
  },

  jobs: [
    {
      file: '02-911-dispatcher',
      job: '911 Dispatcher',
      subtitle: 'Calm voice, ten screens, zero bathroom breaks',
      bg: '#DC2626', fg: '#FFFFFF', icon: 'headset',
      // Photos from Pexels (free to use): [file in photos/part-2/, Pexels id, photographer]
      photos: [
        ['dispatcher-1.jpg', 5453853, 'Tima Miroshnichenko'],
        ['dispatcher-2.jpg', 8866751, 'Yan Krukau'],
        ['dispatcher-3.jpg', 7658307, 'Pavel Danilyuk'],
      ],
      team: [
        ['Ampharos', ['Electric']],
        ['Hypno', ['Psychic']],
        ['Noctowl', ['Normal', 'Flying']],
        ['Chimecho', ['Psychic']],
        ['Loudred', ['Normal']],
        ['Porygon2', ['Normal']],
      ],
    },
    {
      file: '03-ranch-worker',
      job: 'Ranch Worker',
      subtitle: 'Up before the sun, and the fences won’t fix themselves',
      bg: '#92400E', fg: '#FFFFFF', icon: 'horseshoe',
      // Photos from Pexels (free to use): [file in photos/part-2/, Pexels id, photographer]
      photos: [
        ['ranch-1.jpg', 14131394, 'Beyza Eren'],
        ['ranch-2.jpg', 33188999, 'Ömer Faruk Bener'],
        ['ranch-3.jpg', 18130924, 'Meyra'],
      ],
      team: [
        ['Tauros', ['Normal']],
        ['Miltank', ['Normal']],
        ['Mudsdale', ['Ground']],
        ['Stoutland', ['Normal']],
        ['Wooloo', ['Normal']],
        ['Gogoat', ['Grass']],
      ],
    },
    {
      file: '04-barista',
      job: 'Barista',
      subtitle: 'Oat milk, extra shot, name spelled wrong',
      bg: '#0F766E', fg: '#FFFFFF', icon: 'coffee',
      // Photos from Pexels (free to use): [file in photos/part-2/, Pexels id, photographer]
      photos: [
        ['barista-1.jpg', 2101154, 'Elle Hughes'],
        ['barista-2.jpg', 13735882, 'Mizuno K'],
        ['barista-3.jpg', 6205642, 'Tim Douglas'],
      ],
      team: [
        ['Polteageist', ['Ghost']],
        ['Alcremie', ['Fairy']],
        ['Coalossal', ['Rock', 'Fire']],
        ['Ninjask', ['Bug', 'Flying']],
        ['Cinccino', ['Normal']],
        ['Slakoth', ['Normal']],
      ],
    },
    {
      file: '05-electrician',
      job: 'Electrician',
      subtitle: 'Don’t touch that. Seriously.',
      bg: '#FACC15', fg: '#1C1917', icon: 'bolt',
      // Photos from Pexels (free to use): [file in photos/part-2/, Pexels id, photographer]
      photos: [
        ['electrician-1.jpg', 5691588, 'Ksenia Chernaya'],
        ['electrician-2.jpg', 34054464, 'Bulat843'],
        ['electrician-3.jpg', 33118659, 'Bulat843'],
      ],
      team: [
        ['Electivire', ['Electric']],
        ['Galvantula', ['Bug', 'Electric']],
        ['Toxtricity', ['Electric', 'Poison']],
        ['Luxray', ['Electric']],
        ['Pawmot', ['Electric', 'Fighting']],
        ['Raichu', ['Electric']],
      ],
    },
    {
      file: '06-flight-attendant',
      job: 'Flight Attendant',
      subtitle: 'Please return your tray tables to the upright position',
      bg: '#4F46E5', fg: '#FFFFFF', icon: 'plane',
      // Photos from Pexels (free to use): [file in photos/part-2/, Pexels id, photographer]
      photos: [
        ['flight-1.jpg', 17380462, 'Alejandro Quiñonez'],
        ['flight-2.jpg', 16691890, 'Alejandro Quiñonez'],
        ['flight-3.jpg', 5778267, 'RDNE Stock project'],
      ],
      team: [
        ['Togekiss', ['Fairy', 'Flying']],
        ['Altaria', ['Dragon', 'Flying']],
        ['Swanna', ['Water', 'Flying']],
        ['Corviknight', ['Flying', 'Steel']],
        ['Jigglypuff', ['Normal', 'Fairy']],
        ['Drifblim', ['Ghost', 'Flying']],
      ],
    },
    {
      file: '07-lifeguard',
      job: 'Lifeguard',
      subtitle: 'Walk, don’t run!',
      bg: '#0284C7', fg: '#FFFFFF', icon: 'lifebuoy',
      // Photos from Pexels (free to use): [file in photos/part-2/, Pexels id, photographer]
      photos: [
        ['lifeguard-1.jpg', 35650315, 'Gilberto Mattos'],
        ['lifeguard-2.jpg', 31119381, 'Bruno Curly'],
        ['lifeguard-3.jpg', 13830241, 'Johan Tufvesson'],
      ],
      team: [
        ['Floatzel', ['Water']],
        ['Lapras', ['Water', 'Ice']],
        ['Primarina', ['Water', 'Fairy']],
        ['Lanturn', ['Water', 'Electric']],
        ['Palossand', ['Ghost', 'Ground']],
        ['Starmie', ['Water', 'Psychic']],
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
