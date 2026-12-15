// US states, Round 2, Part 1 of 5: Texas, Ohio, New Jersey, Minnesota,
// Colorado, Georgia, Maine, Utah, Louisiana and Michigan. Round 1 gave all
// 50 states a team from the things everyone knows. Round 2 does all 50
// again, ten a part in a mixed-up order, with the things locals know: every
// pick is about one real place in the state and is pinned there on the
// state's map, and nothing repeats a pick's reason from Round 1.
// Slides are written to slides/states-round-2-part-1/.
//
// Each state: `bg` is its color (the map, and its chip on the site), `deep`
// the dark chart behind it. `capital`, `joined` (year) and `order` (which
// state it was) go on the index card with `tell`, something only locals
// say. Each team member is
//   [name, types, what it stands for, where that is, a sentence on why,
//    [longitude, latitude]]
// and the pin goes at that longitude and latitude. Six per state, at least
// one legendary or mythical, no two from one evolution line.

export default {
  // Made, not posted yet: take this line out (and freeze the part) once
  // it's on TikTok.
  unposted: true,

  // A try-out: big Pokémon two across, small reasons, no pin map or index
  // card. Take this line out to go back to the atlas page.
  layout: 'big',

  title: 'Your state’s Pokémon team, Round 2',

  // No states named here: people should swipe to find theirs.
  tiktok: {
    title: "Your state's Pokémon team, Round 2 (Part 1)",
    description: `Round 1 did all 50 states. Round 2 goes deeper: every Pokémon is pinned to a real place in your state, for a reason only locals know. Is yours in Part 1? Swipe to find out.

From one of these states? Tell me what I missed. All 50 are coming in 5 parts, so follow to catch yours.`,
  },

  // Mewtwo, the sequel nobody could beat the first time either.
  cover: {
    file: '01-cover',
    pokemon: 'Mewtwo',
    lines: ['Your state’s', 'Pokémon team'],
    promise: 'This time every pick is pinned to a real place only locals know.',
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
        ['Regigigas', ['Normal'], 'Big Tex', 'Fair Park, Dallas', 'The biggest thing around. So is the 55-foot cowboy.', [-96.76, 32.78]],
        ['Bibarel', ['Normal', 'Water'], 'Buc-ee’s', 'Lake Jackson', 'It’s a beaver. So is Buc-ee.', [-95.43, 29.03]],
        ['Golbat', ['Poison', 'Flying'], 'The bat bridge', 'Congress Avenue, Austin', 'Bats. 1.5 million of them live under this bridge.', [-97.745, 30.26]],
        ['Lampent', ['Ghost', 'Fire'], 'The Marfa Lights', 'Marfa', 'A ghost lamp, for lights nobody can explain.', [-104.02, 30.31]],
        ['Passimian', ['Fighting'], 'Friday night lights', 'Odessa', 'Throws berries like a quarterback.', [-102.37, 31.85]],
        ['Revavroom', ['Steel', 'Poison'], 'Cadillac Ranch', 'Amarillo', 'It’s a car engine. They buried ten Cadillacs here.', [-101.99, 35.19]],
      ],
    },
    {
      file: '03-ohio',
      state: 'Ohio',
      capital: 'Columbus', joined: 1803, order: 17,
      tell: '“O-H!” (and you answer “I-O!”)',
      bg: '#E5484D', deep: '#2B090C',
      team: [
        ['Rayquaza', ['Dragon', 'Flying'], 'Serpent Mound', 'Peebles', 'Giant serpent, meet the 1,348-foot snake made of dirt.', [-83.43, 39.03]],
        ['Honchkrow', ['Dark', 'Flying'], 'Cedar Point', 'Sandusky', 'Big dark bird, same as the Valravn coaster.', [-82.68, 41.48]],
        ['Tangela', ['Grass'], 'Cincinnati chili', 'Cincinnati', 'Looks like a pile of noodles. So does the chili.', [-84.51, 39.1]],
        ['Machamp', ['Fighting'], 'Where the NFL began', 'Canton', 'Four arms of muscle. The NFL started here.', [-81.4, 40.82]],
        ['Houndoom', ['Dark', 'Fire'], 'The Hell Is Real sign', 'I-71, Mount Sterling', 'A hellhound for the Hell Is Real billboard.', [-83.27, 39.72]],
        ['Muk', ['Poison'], 'The burning river', 'Cleveland', 'Living sludge. This river was so dirty it caught fire.', [-81.7, 41.49]],
      ],
    },
    {
      file: '04-new-jersey',
      state: 'New Jersey',
      capital: 'Trenton', joined: 1787, order: 3,
      tell: '“Oh yeah? What exit?”',
      bg: '#F2B824', deep: '#16203F',
      team: [
        ['Suicune', ['Water'], 'The Great Falls', 'Paterson', 'The water legend gets the 77-foot waterfall.', [-74.18, 40.916]],
        ['Copperajah', ['Steel'], 'Lucy the Elephant', 'Margate', 'An elephant for the six-story elephant.', [-74.51, 39.32]],
        ['Ponyta', ['Fire'], 'The Stone Pony', 'Asbury Park', 'A pony for the bar where Springsteen started.', [-74.0, 40.22]],
        ['Koffing', ['Poison'], 'Full service only', 'Molly Pitcher rest stop', 'Full of gas, and you can’t pump your own here.', [-74.49, 40.32]],
        ['Sharpedo', ['Water', 'Dark'], 'Action Park', 'Vernon', 'Dangerous in the water, like Traction Park.', [-74.51, 41.19]],
        ['Tauros', ['Normal'], 'Cowtown Rodeo', 'Pilesgrove', 'A bull. America’s oldest weekly rodeo is here.', [-75.33, 39.65]],
      ],
    },
    {
      file: '05-minnesota',
      state: 'Minnesota',
      capital: 'Saint Paul', joined: 1858, order: 32,
      tell: '“Duck, duck, gray duck.”',
      bg: '#3FBAD1', deep: '#06262E',
      team: [
        ['Registeel', ['Steel'], 'The Iron Range', 'Hibbing', 'Made of steel. This is where the steel came from.', [-92.94, 47.43]],
        ['Slugma', ['Fire'], 'The Jucy Lucy', 'South Minneapolis', 'Molten inside, just like the burger.', [-93.26, 44.94]],
        ['Wooper', ['Water', 'Ground'], 'The headwaters', 'Lake Itasca', 'Small enough to wade the Mississippi. Here, so are you.', [-95.21, 47.24]],
        ['Lechonk', ['Normal'], 'The SPAM Museum', 'Austin', 'A pig for the town that invented Spam.', [-92.97, 43.67]],
        ['Steelix', ['Steel', 'Ground'], 'The Lift Bridge', 'Duluth', 'A long steel body, like the bridge that lifts for ships.', [-92.09, 46.78]],
        ['Tangrowth', ['Grass'], 'The biggest ball of twine', 'Darwin', 'A ball of vines for the 17,400-pound ball of twine.', [-94.41, 45.1]],
      ],
    },
    {
      file: '06-colorado',
      state: 'Colorado',
      capital: 'Denver', joined: 1876, order: 38,
      tell: '“I-70 was a parking lot.”',
      bg: '#5AA9F0', deep: '#0B2038',
      team: [
        ['Spectrier', ['Ghost'], 'Blucifer', 'Denver airport', 'Ghost horse. The airport has one with red eyes.', [-104.67, 39.85]],
        ['Quaquaval', ['Water', 'Fighting'], 'Casa Bonita', 'Lakewood', 'A show-off diver, like the ones at dinner here.', [-105.07, 39.74]],
        ['Hippowdon', ['Ground'], 'Great Sand Dunes', 'Mosca', 'Lives in sand. These are the tallest dunes around.', [-105.59, 37.73]],
        ['Claydol', ['Ground', 'Psychic'], 'Cliff Palace', 'Mesa Verde', 'Ancient clay figure for a cliff city from 1200.', [-108.47, 37.17]],
        ['Combusken', ['Fire', 'Fighting'], 'Mike the Headless Chicken', 'Fruita', 'A chicken. Mike lived 18 months without a head.', [-108.73, 39.16]],
        ['Gengar', ['Ghost', 'Poison'], 'The Stanley Hotel', 'Estes Park', 'A ghost for the hotel behind The Shining.', [-105.52, 40.38]],
      ],
    },
    {
      file: '07-georgia',
      state: 'Georgia',
      capital: 'Atlanta', joined: 1788, order: 4,
      tell: '“Which Peachtree?”',
      bg: '#F28B6B', deep: '#2E100B',
      team: [
        ['Marshadow', ['Fighting', 'Ghost'], 'Bonaventure Cemetery', 'Savannah', 'Hides in shadows. Savannah’s cemetery has plenty.', [-81.05, 32.04]],
        ['Munchlax', ['Normal'], 'Waffle House No. 1', 'Avondale Estates', 'Never stops eating. Waffle House never closes.', [-84.27, 33.77]],
        ['Oddish', ['Grass', 'Poison'], 'Vidalia onions', 'Vidalia', 'A bulb in the dirt, like a Vidalia onion.', [-82.41, 32.22]],
        ['Quagsire', ['Water', 'Ground'], 'The Okefenokee', 'Waycross', 'Swamp dweller, and this is 438,000 acres of it.', [-82.28, 30.74]],
        ['Sceptile', ['Grass'], 'The green jacket', 'Augusta National', 'As green as the Masters jacket.', [-82.02, 33.5]],
        ['Granbull', ['Fairy'], 'Uga', 'Athens', 'A bulldog, same as the real one on the sideline.', [-83.37, 33.95]],
      ],
    },
    {
      file: '08-maine',
      state: 'Maine',
      capital: 'Augusta', joined: 1820, order: 23,
      tell: '“You can’t get there from here.”',
      bg: '#6CC08B', deep: '#0A2A1C',
      team: [
        ['Regirock', ['Rock'], 'Katahdin', 'Baxter State Park', 'A giant made of rock for the end of the Appalachian Trail.', [-68.92, 45.9]],
        ['Machop', ['Fighting'], 'Moxie', 'Lisbon Falls', 'Small but gutsy. That’s what moxie means.', [-70.06, 44.0]],
        ['Stantler', ['Normal'], 'Moose country', 'Greenville', 'Closest thing to a moose. They outnumber people here.', [-69.59, 45.46]],
        ['Hitmonlee', ['Fighting'], 'The L.L.Bean boot', 'Freeport', 'All leg, for the 16-foot boot.', [-70.1, 43.86]],
        ['Toucannon', ['Normal', 'Flying'], 'The puffins', 'Eastern Egg Rock', 'Big bright beak, like a puffin.', [-69.38, 43.86]],
        ['Diglett', ['Ground'], 'Harvest break', 'Presque Isle', 'Pops out of the dirt like the potatoes kids pick.', [-68.01, 46.68]],
      ],
    },
    {
      file: '09-utah',
      state: 'Utah',
      capital: 'Salt Lake City', joined: 1896, order: 45,
      tell: '“Oh my heck.”',
      bg: '#F2994A', deep: '#2C1408',
      team: [
        ['Zeraora', ['Electric'], 'The Salt Flats', 'Wendover', 'Lightning fast. Cars pass 600 mph out here.', [-113.9, 40.76]],
        ['Reuniclus', ['Psychic'], 'Green Jell-O', 'Salt Lake City', 'It’s green jelly. So is the state snack.', [-111.89, 40.76]],
        ['Gholdengo', ['Steel', 'Ghost'], 'The Golden Spike', 'Promontory Summit', 'Solid gold, like the last spike in the railroad.', [-112.55, 41.62]],
        ['Miltank', ['Normal'], 'Raspberry shakes', 'Garden City', 'The milk Pokémon for Bear Lake’s shakes.', [-111.39, 41.95]],
        ['Togekiss', ['Fairy', 'Flying'], 'Angels Landing', 'Zion', 'Angel wings for Angels Landing.', [-112.95, 37.27]],
        ['Sableye', ['Dark', 'Ghost'], 'Goblin Valley', 'Hanksville', 'A cave goblin for a valley of goblin rocks.', [-110.7, 38.57]],
      ],
    },
    {
      file: '10-louisiana',
      state: 'Louisiana',
      capital: 'Baton Rouge', joined: 1812, order: 18,
      tell: '“I’m going to make groceries.”',
      bg: '#A66BE0', deep: '#1D0C33',
      team: [
        ['Raikou', ['Electric'], 'Death Valley', 'Tiger Stadium, Baton Rouge', 'A tiger that roars thunder. So does Tiger Stadium.', [-91.18, 30.41]],
        ['Scovillain', ['Grass', 'Fire'], 'Tabasco', 'Avery Island', 'A hot pepper. All the Tabasco on Earth is made here.', [-91.91, 29.9]],
        ['Fidough', ['Fairy'], 'Beignets', 'Café du Monde, New Orleans', 'A dog made of dough for fried dough since 1862.', [-90.06, 29.957]],
        ['Lycanroc', ['Rock'], 'The Rougarou', 'Houma', 'A werewolf, like the one in Cajun swamp stories.', [-90.72, 29.6]],
        ['Baltoy', ['Ground', 'Psychic'], 'Poverty Point', 'Epps', 'Ancient clay doll for mounds older than the Parthenon.', [-91.41, 32.63]],
        ['Rillaboom', ['Grass'], 'Zydeco', 'Opelousas', 'A drummer for the capital of washboard music.', [-92.08, 30.53]],
      ],
    },
    {
      file: '11-michigan',
      state: 'Michigan',
      capital: 'Lansing', joined: 1837, order: 26,
      tell: '“I live right here.” (points at hand)',
      bg: '#4C8DF0', deep: '#0A1A3A',
      team: [
        ['Glastrier', ['Ice'], 'Mackinac Island', 'Mackinac Island', 'A horse. Cars have been banned here since 1898.', [-84.62, 45.85]],
        ['Drilbur', ['Ground'], 'Pasties', 'Calumet', 'A miner. Pasties were a miner’s lunch.', [-88.45, 47.25]],
        ['Snorlax', ['Normal'], 'Sleeping Bear Dunes', 'Empire', 'A sleeping bear. It’s in the name.', [-86.04, 44.88]],
        ['Dhelmise', ['Ghost', 'Grass'], 'The Edmund Fitzgerald', 'Whitefish Point', 'A sunken ship’s anchor for the wreck of 1975.', [-84.96, 46.77]],
        ['Houndour', ['Dark', 'Fire'], 'Coney dogs', 'Lafayette Blvd, Detroit', 'A hot dog for Detroit’s coney dogs.', [-83.05, 42.33]],
        ['Corsola', ['Water', 'Rock'], 'Petoskey stones', 'Petoskey', 'Coral. These stones are fossil coral.', [-84.96, 45.37]],
      ],
    },
  ],

  closing: {
    file: '12-closing',
    headline: 'Did I get your state right?',
    sub: 'Tell me what a local would add. 40 states to go.',
  },
};
