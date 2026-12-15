// US states, Round 2, Part 1 of 5: Texas, Ohio, New Jersey, Minnesota,
// Colorado, Georgia, Maine, Utah, Louisiana and Michigan. Round 1 gave all
// 50 states a team from the things everyone knows. Round 2 does all 50
// again, ten a part in a mixed-up order, with six more things the state is
// known for, and nothing repeats a pick's reason from Round 1.
// Slides are written to slides/states-round-2-part-1/.
//
// Like Round 1, a pick only goes in if the match is obvious at a glance: a
// thing people from the state would name, and a Pokémon that plainly is
// that thing. No pick should need its place or a paragraph to make sense.
//
// Each state: `bg` is its color (its outline, the discs, its chip on the
// site), `deep` the dark page behind it. (`capital`, `joined`, `order` and
// `tell` are for the atlas layout's index card, which this part's `big`
// layout leaves out.) Each team member is
//   [name, types, what it stands for, a short line on why this Pokémon]
// Six per state, at least one legendary or mythical, no two from one
// evolution line.

export default {
  // Made, not posted yet: take this line out (and freeze the part) once
  // it's on TikTok.
  unposted: true,

  // Big Pokémon two across on flat discs, a short reason under each, no
  // pin map or index card.
  layout: 'big',

  title: 'Your state’s Pokémon team, Round 2',

  // No states named here: people should swipe to find theirs.
  tiktok: {
    title: "Your state's Pokémon team, Round 2 (Part 1)",
    description: `Round 1 did all 50 states. Round 2 goes deeper: six more Pokémon for your state, picked for the things people from there actually talk about. Is yours in Part 1? Swipe to find out.

From one of these states? Tell me what I missed. All 50 are coming in 5 parts, so follow to catch yours.`,
  },

  // Mewtwo, the sequel nobody could beat the first time either.
  cover: {
    file: '01-cover',
    pokemon: 'Mewtwo',
    lines: ['Your state’s', 'Pokémon team'],
    promise: 'Six more picks for every state. The stuff people from there actually talk about.',
    ask: 'Is your state in this part?',
  },

  states: [
    {
      file: '02-texas',
      state: 'Texas',
      capital: 'Austin', joined: 1845, order: 28,
      tell: '“We’ll stop at Buc-ee’s on the way.”',
      bg: '#F0803C', deep: '#2E1407',
      team: [
        ['Jirachi', ['Steel', 'Psychic'], 'The Lone Star', 'A star, for the Lone Star State.'],
        ['Bibarel', ['Normal', 'Water'], 'Buc-ee’s', 'It’s a beaver. So is Buc-ee.'],
        ['Passimian', ['Fighting'], 'Friday night lights', 'Throws berries like a quarterback.'],
        ['Excadrill', ['Ground', 'Steel'], 'Oil country', 'A living drill.'],
        ['Bramblin', ['Grass', 'Ghost'], 'Tumbleweeds', 'It is one.'],
        ['Seviper', ['Poison'], 'Rattlesnakes', 'A venomous snake. Watch your step.'],
      ],
    },
    {
      file: '03-ohio',
      state: 'Ohio',
      capital: 'Columbus', joined: 1803, order: 17,
      tell: '“O-H!” (and you answer “I-O!”)',
      bg: '#E5484D', deep: '#2B090C',
      team: [
        ['Lunala', ['Psychic', 'Ghost'], 'First on the moon', 'The moon, for Neil Armstrong’s home state.'],
        ['Tangela', ['Grass'], 'Cincinnati chili', 'Looks like spaghetti. That’s what the chili goes on.'],
        ['Machamp', ['Fighting'], 'Where the NFL began', 'All muscle, for football’s hometown.'],
        ['Fletchling', ['Normal', 'Flying'], 'Cardinals', 'A little red bird, like the state bird.'],
        ['Houndoom', ['Dark', 'Fire'], 'The Hell Is Real sign', 'A hellhound for the highway billboard.'],
        ['Mudsdale', ['Ground'], 'Amish country', 'A draft horse to pull the buggy.'],
      ],
    },
    {
      file: '04-new-jersey',
      state: 'New Jersey',
      capital: 'Trenton', joined: 1787, order: 3,
      tell: '“Oh yeah? What exit?”',
      bg: '#F2B824', deep: '#16203F',
      team: [
        ['Regigigas', ['Normal'], 'The Giants', 'A giant. New York’s Giants play in Jersey.'],
        ['Koffing', ['Poison'], 'Full-service gas', 'Full of gas. You can’t pump your own here.'],
        ['Honchkrow', ['Dark', 'Flying'], 'The Sopranos', 'It’s called the Big Boss Pokémon.'],
        ['Meowth', ['Normal'], 'Atlantic City', 'It loves coins. So do the casinos.'],
        ['Toxtricity', ['Electric', 'Poison'], 'Springsteen', 'Strums its chest like a guitar.'],
        ['Munchlax', ['Normal'], 'Diners', 'Always hungry, and a diner is always open.'],
      ],
    },
    {
      file: '05-minnesota',
      state: 'Minnesota',
      capital: 'Saint Paul', joined: 1858, order: 32,
      tell: '“Duck, duck, gray duck.”',
      bg: '#3FBAD1', deep: '#06262E',
      team: [
        ['Meloetta', ['Normal', 'Psychic'], 'Prince', 'The singing Pokémon, for Prince.'],
        ['Lechonk', ['Normal'], 'Spam', 'A pig. Spam was invented here.'],
        ['Audino', ['Normal'], 'Minnesota Nice', 'The kindest Pokémon there is.'],
        ['Glalie', ['Ice'], 'Winter', 'A frozen face. Yours too, in January.'],
        ['Decidueye', ['Grass', 'Ghost'], 'Target', 'An archer that never misses. Target is from here.'],
        ['Slugma', ['Fire'], 'The Jucy Lucy', 'Molten inside, like the burger.'],
      ],
    },
    {
      file: '06-colorado',
      state: 'Colorado',
      capital: 'Denver', joined: 1876, order: 38,
      tell: '“I-70 was a parking lot.”',
      bg: '#5AA9F0', deep: '#0B2038',
      team: [
        ['Spectrier', ['Ghost'], 'The airport horse', 'A ghost horse. Denver’s has glowing red eyes.'],
        ['Gogoat', ['Grass'], 'Mountain goats', 'A goat built for climbing.'],
        ['Sentret', ['Normal'], 'Prairie dogs', 'Stands up tall to keep watch, just like them.'],
        ['Gengar', ['Ghost', 'Poison'], 'The Shining hotel', 'A ghost for the haunted Stanley Hotel.'],
        ['Sunflora', ['Grass'], '300 days of sun', 'Happiest in the sunshine.'],
        ['Combusken', ['Fire', 'Fighting'], 'Mike the Headless Chicken', 'A chicken. Mike lived 18 months without a head.'],
      ],
    },
    {
      file: '07-georgia',
      state: 'Georgia',
      capital: 'Atlanta', joined: 1788, order: 4,
      tell: '“Which Peachtree?”',
      bg: '#F28B6B', deep: '#2E100B',
      team: [
        ['Celebi', ['Psychic', 'Grass'], 'Vidalia onions', 'Fans call it the onion fairy.'],
        ['Greedent', ['Normal'], 'Waffle House', 'Never stops eating. Waffle House never closes.'],
        ['Granbull', ['Fairy'], 'Uga', 'A bulldog, like the one on the sideline.'],
        ['Vileplume', ['Grass', 'Poison'], 'Pollen season', 'Sheds clouds of pollen. Everything turns yellow.'],
        ['Tangrowth', ['Grass'], 'Kudzu', 'A mass of vines that covers everything.'],
        ['Sceptile', ['Grass'], 'The Masters', 'As green as the jacket.'],
      ],
    },
    {
      file: '08-maine',
      state: 'Maine',
      capital: 'Augusta', joined: 1820, order: 23,
      tell: '“You can’t get there from here.”',
      bg: '#6CC08B', deep: '#0A2A1C',
      team: [
        ['Articuno', ['Ice', 'Flying'], 'Nor’easters', 'A blizzard with wings.'],
        ['Stantler', ['Normal'], 'Moose', 'The closest thing Pokémon has to a moose.'],
        ['Hitmonlee', ['Fighting'], 'The L.L.Bean boot', 'All leg, for the famous boot.'],
        ['Toucannon', ['Normal', 'Flying'], 'Puffins', 'Big bright beak, like a puffin.'],
        ['Seel', ['Water'], 'Harbor seals', 'A seal, like the ones on the rocks.'],
        ['Ursaring', ['Normal'], 'Black bears', 'A big bear in the woods.'],
      ],
    },
    {
      file: '09-utah',
      state: 'Utah',
      capital: 'Salt Lake City', joined: 1896, order: 45,
      tell: '“Oh my heck.”',
      bg: '#F2994A', deep: '#2C1408',
      team: [
        ['Zeraora', ['Electric'], 'The Salt Flats', 'Lightning fast. Cars pass 600 mph here.'],
        ['Reuniclus', ['Psychic'], 'Green Jell-O', 'It’s green jelly. So is the state snack.'],
        ['Gholdengo', ['Steel', 'Ghost'], 'The Golden Spike', 'Solid gold, like the last spike in the railroad.'],
        ['Togekiss', ['Fairy', 'Flying'], 'Angels Landing', 'Angel wings for Angels Landing.'],
        ['Miltank', ['Normal'], 'Bear Lake shakes', 'The milk Pokémon, for raspberry shakes.'],
        ['Chatot', ['Normal', 'Flying'], 'The Jazz', 'Its head is a music note.'],
      ],
    },
    {
      file: '10-louisiana',
      state: 'Louisiana',
      capital: 'Baton Rouge', joined: 1812, order: 18,
      tell: '“I’m going to make groceries.”',
      bg: '#A66BE0', deep: '#1D0C33',
      team: [
        ['Raikou', ['Electric'], 'LSU Tigers', 'A tiger that roars like thunder. So does the stadium.'],
        ['Scovillain', ['Grass', 'Fire'], 'Tabasco', 'A hot pepper. Tabasco is made here.'],
        ['Fidough', ['Fairy'], 'Beignets', 'A dog made of dough, for fried dough.'],
        ['Feraligatr', ['Water'], 'Gators', 'A gator. The swamp is full of them.'],
        ['Lycanroc', ['Rock'], 'The Rougarou', 'A werewolf, like the one in Cajun stories.'],
        ['Rillaboom', ['Grass'], 'Jazz', 'A drummer, for where jazz was born.'],
      ],
    },
    {
      file: '11-michigan',
      state: 'Michigan',
      capital: 'Lansing', joined: 1837, order: 26,
      tell: '“I live right here.” (points at hand)',
      bg: '#4C8DF0', deep: '#0A1A3A',
      team: [
        ['Glastrier', ['Ice'], 'Mackinac Island', 'A horse. Cars are banned on the island.'],
        ['Snorlax', ['Normal'], 'Sleeping Bear Dunes', 'A sleeping bear. It’s in the name.'],
        ['Dhelmise', ['Ghost', 'Grass'], 'The Edmund Fitzgerald', 'A sunken ship’s anchor, for the famous wreck.'],
        ['Corsola', ['Water', 'Rock'], 'Petoskey stones', 'Coral. The stones are fossil coral.'],
        ['Houndour', ['Dark', 'Fire'], 'Coney dogs', 'A hot dog, for Detroit’s coney dogs.'],
        ['Pyroar', ['Fire', 'Normal'], 'The Lions', 'A lion. Detroit never stopped believing.'],
      ],
    },
  ],

  closing: {
    file: '12-closing',
    headline: 'Did I get your state right?',
    sub: 'Tell me what a local would add. 40 states to go.',
  },
};
