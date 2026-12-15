// Birth order, Part 1 (the only part): a team of six for each place in the
// family. Four everybody expects (oldest, middle, youngest, only) and two
// bonus slides the cover does not give away (twin, oldest daughter).
//
// Every slide is that kid's fridge door: `bg` is the door's enamel color,
// `accent` the color of its magnets, `photo` the backdrop inside its
// snapshots and `letters` the colors of the alphabet magnets that spell its
// name. `thing` is the object drawn beside the note at the top and `extra`
// the one stuck beside the handle (both drawn in
// scripts/templates/siblings.mjs). `lead` is the label-maker strip above the
// name, `tag` the note beside the object and `ask` the note at the bottom.
//
// A team member is [name, [types], reason] and the team's legendary or
// mythical has 'legend' as a fourth item (it gets the gold star). Members
// are laid out left, right, left, right, so the twin team pairs up across
// its double door. Reasons are one or two short lines (about 55 letters).
//
// The order was shuffled, and the middle child is last on purpose.
//
// Slides are written to slides/siblings-part-1/. The design is
// scripts/templates/siblings.mjs and slides/siblings.css.

export default {
  title: 'Your birth order’s Pokémon team',

  // Made but not on TikTok yet. Remove this line once it is posted.
  unposted: true,

  // The whole series is this one part.
  total: 1,

  // No birth orders named here beyond the teaser: people swipe to find theirs.
  tiktok: {
    title: 'Your Pokémon team based on your birth order',
    description: `Every kid in the family gets a team of six, and every pick comes with a reason you will want to send to a sibling. Swipe to find yours, then find theirs.

Comment your birth order and tell me which line was a little too accurate. Tag the brother or sister who needs to see their slide, and follow for more Pokémon teams.`,
  },

  // Maushold (a whole family in one Pokémon) is only the family photo on
  // the cover and the closing slide. It is on no team.
  cover: {
    file: '01-cover',
    pokemon: 'Maushold',
    bg: '#F1E9D8',
    photo: '#5AA9E6',
    caption: 'One of us was the favorite.',
    tease: 'Oldest, middle, youngest or only?',
    hook: 'Swipe to find yours. Then send your sibling theirs.',
    ask: 'Comment your birth order and follow for more teams.',
  },

  slides: [
    {
      name: 'Youngest child',
      file: '02-youngest-child',
      bg: '#E2507C',
      accent: '#FFD23F',
      photo: '#FFC2D4',
      letters: ['#FFFFFF', '#FFD23F', '#7FE7F2', '#C5F27A', '#FFE9A8'],
      lead: 'Your Pokémon team if you are the',
      tag: 'Got away with everything.',
      thing: 'tee',
      extra: 'pacifier',
      ask: 'Tag the sibling who got grounded for something you did.',
      // Togepi is the baby that never hatches all the way, Jirachi grants wishes, Purrloin's Pokédex entry says people forgive its stealing because it is cute, Scraggy's loose skin looks like trousers that are too big, Eevee can become anything, and Pichu is the baby that cries sparks.
      team: [
        ['Togepi', ['Fairy'], 'Still called the baby. Is 27 years old.'],
        ['Jirachi', ['Steel', 'Psychic'], 'Asked once and got it. You asked for years.', 'legend'],
        ['Purrloin', ['Dark'], 'Took your stuff, looked cute, was forgiven.'],
        ['Scraggy', ['Dark', 'Fighting'], 'Lives in hand-me-downs two sizes too big.'],
        ['Eevee', ['Normal'], 'Could become anything and they would be proud.'],
        ['Pichu', ['Electric'], 'Cried one time. You got grounded.'],
      ],
    },
    {
      name: 'Oldest child',
      file: '03-oldest-child',
      bg: '#1E3A6E',
      accent: '#FFC93C',
      photo: '#BFD4F7',
      letters: ['#FFC93C', '#FF6F61', '#FFFFFF', '#6FD3FF', '#9BE36B'],
      lead: 'Your Pokémon team if you are the',
      tag: 'The third parent.',
      thing: 'trophy',
      extra: 'keys',
      ask: 'Tag the sibling you basically raised.',
      // Kangaskhan carries its child everywhere, Dialga rules time (curfews), Porygon was the first Pokémon made by people and got upgraded twice, Lapras ferries people on its back, Machamp has four arms to carry things, and Gardevoir will do anything to protect the one it looks after.
      team: [
        ['Kangaskhan', ['Normal'], 'Was raising a kid while still being a kid.'],
        ['Dialga', ['Steel', 'Dragon'], 'Had a 9 p.m. curfew. You never had one.', 'legend'],
        ['Porygon', ['Normal'], 'Version one. Your parents were still testing.'],
        ['Lapras', ['Water', 'Ice'], 'Free rides to school, practice and back.'],
        ['Machamp', ['Fighting'], 'Carried every grocery bag and every expectation.'],
        ['Gardevoir', ['Psychic', 'Fairy'], 'Took the blame so you would not get yelled at.'],
      ],
    },
    {
      name: 'Only child',
      file: '04-only-child',
      bg: '#12958F',
      accent: '#FF6B5B',
      photo: '#B9EEE6',
      letters: ['#FFFFFF', '#FFD84D', '#FF8A7A', '#BFF5E6', '#FFE9A8'],
      lead: 'Your Pokémon team if you are an',
      tag: 'Shared nothing. Negotiates like a lawyer.',
      thing: 'stocking',
      extra: 'crown',
      ask: 'No sibling to tag. Send it to your parents instead.',
      // Arceus is said to have made the universe, Alakazam is the genius, Persian is the pampered house cat, Mr. Mime makes things out of thin air, Snorlax takes up all the room there is, and Delibird carries presents.
      team: [
        ['Arceus', ['Normal'], 'The whole universe revolved around it.', 'legend'],
        ['Alakazam', ['Psychic'], 'Raised around adults. Argues like one.'],
        ['Persian', ['Normal'], 'Never shared a room, a snack or the remote.'],
        ['Mr. Mime', ['Psychic', 'Fairy'], 'Built an imaginary sibling out of thin air.'],
        ['Snorlax', ['Normal'], 'The whole back seat, every road trip.'],
        ['Delibird', ['Ice', 'Flying'], 'Every present under the tree had one name on it.'],
      ],
    },
    {
      name: 'Twin',
      file: '05-twin',
      bg: '#C9403A',
      bg2: '#2A67C4',
      accent: '#FFD23F',
      photo: '#FFD0C4',
      photo2: '#C4DBFF',
      letters: ['#FFFFFF', '#FFD23F', '#FFFFFF', '#FFD23F'],
      lead: 'Your Pokémon team if you are a',
      tag: 'Yes, twins. No, not telepathic.',
      thing: 'dolls',
      extra: 'cherries',
      ask: 'Tag your twin. Yes, the other one.',
      // Latias and Latios are the twin legendaries, Plusle and Minun are the matching pair, Ditto copies whoever is next to it, and Doduo is two heads on one body.
      team: [
        ['Latias', ['Dragon', 'Psychic'], 'Has never had a birthday cake to herself.', 'legend'],
        ['Latios', ['Dragon', 'Psychic'], 'Born four minutes earlier. Mentions it daily.', 'legend'],
        ['Plusle', ['Electric'], 'Half of a set. Not sold separately.'],
        ['Minun', ['Electric'], 'Dressed to match until the age of nine.'],
        ['Ditto', ['Normal'], 'Answers to the wrong name. Stopped correcting it.'],
        ['Doduo', ['Normal', 'Flying'], 'No, they can not read each other’s mind.'],
      ],
    },
    {
      name: 'Oldest daughter',
      file: '06-oldest-daughter',
      bg: '#65439A',
      accent: '#FF9EC4',
      photo: '#DCCBF7',
      letters: ['#FFD84D', '#FFFFFF', '#FF9EC4', '#8FE8D0', '#FFB36B'],
      lead: 'Your Pokémon team if you are the',
      tag: 'The family’s unpaid manager.',
      thing: 'list',
      extra: 'calendar',
      ask: 'Tag the oldest daughter. She is busy, but she will answer.',
      // Blissey nurses everyone, Tsareena is the queen who keeps the others in line, Cresselia chases away nightmares, Vespiquen runs the hive, Audino hears how everybody is feeling, and Miltank feeds everyone with its milk.
      team: [
        ['Blissey', ['Normal'], 'Takes care of everyone. Nobody asks how she is.'],
        ['Cresselia', ['Psychic'], 'Fixes everyone’s bad nights. Sleeps four hours.', 'legend'],
        ['Tsareena', ['Grass'], 'One look and the younger ones behave.'],
        ['Vespiquen', ['Bug', 'Flying'], 'Runs the entire hive. Does not get paid.'],
        ['Audino', ['Normal'], 'Mom’s therapist since the age of nine.'],
        ['Miltank', ['Normal'], 'Fed the whole house before she ate.'],
      ],
    },
    {
      name: 'Middle child',
      file: '07-middle-child',
      bg: '#5E7F35',
      accent: '#FF8A4C',
      photo: '#DDEDB8',
      letters: ['#FFE066', '#FFFFFF', '#FFA36B', '#A8E8FF', '#F9C0E4'],
      lead: 'Your Pokémon team if you are the',
      tag: 'Forgotten at the grocery store. Twice.',
      thing: 'photo',
      extra: 'nametag',
      ask: 'Last slide. Of course it is. Tag the family and see who notices.',
      // Kecleon turns invisible, Zapdos is the middle one of the three legendary birds (No. 144, 145, 146), Ivysaur is the middle evolution, Psyduck is always confused, Dugtrio is three heads in a row, and Mimikyu only wants to be noticed.
      team: [
        ['Kecleon', ['Normal'], 'Invisible at dinner since the baby arrived.'],
        ['Zapdos', ['Electric', 'Flying'], 'The middle bird. You named the other two first.', 'legend'],
        ['Ivysaur', ['Grass', 'Poison'], 'The middle evolution. Nobody picks the middle one.'],
        ['Psyduck', ['Water'], 'Left at the grocery store. Still confused about it.'],
        ['Dugtrio', ['Ground'], 'Guess which head never gets a word in.'],
        ['Mimikyu', ['Ghost', 'Fairy'], 'Just wants somebody to notice. Anybody.'],
      ],
    },
  ],

  closing: {
    file: '08-closing',
    bg: '#F2B632',
    photo: '#5AA9E6',
    headline: 'Who was the favorite?',
    lines: ['Who was', 'the', 'favorite?'],
    sub: 'Comment your birth order, then tag the sibling who needs to see their slide.',
    follow: 'Follow for more Pokémon teams',
    caption: 'Settle it in the comments.',
  },
};
