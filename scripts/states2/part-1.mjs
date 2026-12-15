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
        ['Regigigas', ['Normal'], 'Big Tex', 'Fair Park, Dallas', 'A 55-foot cowboy who says “Howdy, folks!” at the State Fair every fall.', [-96.76, 32.78]],
        ['Bibarel', ['Normal', 'Water'], 'Buc-ee’s', 'Lake Jackson', 'The beaver started here in 1982. Now road trips get planned around the bathrooms.', [-95.43, 29.03]],
        ['Golbat', ['Poison', 'Flying'], 'The bat bridge', 'Congress Avenue, Austin', 'About 1.5 million bats pour out from under the bridge at sunset.', [-97.745, 30.26]],
        ['Lampent', ['Ghost', 'Fire'], 'The Marfa Lights', 'Marfa', 'Glowing orbs on the horizon since the 1880s. Nobody has explained them.', [-104.02, 30.31]],
        ['Passimian', ['Fighting'], 'Friday night lights', 'Odessa', 'Ratliff Stadium seats about 18,000. For high school football.', [-102.37, 31.85]],
        ['Revavroom', ['Steel', 'Poison'], 'Cadillac Ranch', 'Amarillo', 'Ten Cadillacs buried nose-down in a field. Bring your own spray paint.', [-101.99, 35.19]],
      ],
    },
    {
      file: '03-ohio',
      state: 'Ohio',
      capital: 'Columbus', joined: 1803, order: 17,
      tell: '“O-H!” (and you answer “I-O!”)',
      bg: '#E5484D', deep: '#2B090C',
      team: [
        ['Rayquaza', ['Dragon', 'Flying'], 'Serpent Mound', 'Peebles', 'A 1,348-foot snake built out of earth. Nobody is sure who made it.', [-83.43, 39.03]],
        ['Honchkrow', ['Dark', 'Flying'], 'Cedar Point', 'Sandusky', 'A whole peninsula of roller coasters in Lake Erie. One is called Valravn.', [-82.68, 41.48]],
        ['Tangela', ['Grass'], 'Cincinnati chili', 'Cincinnati', 'Chili on spaghetti under a mountain of cheese. Order it “a three-way.”', [-84.51, 39.1]],
        ['Machamp', ['Fighting'], 'Where the NFL began', 'Canton', 'The league was founded in a car showroom here in 1920.', [-81.4, 40.82]],
        ['Houndoom', ['Dark', 'Fire'], 'The Hell Is Real sign', 'I-71, Mount Sterling', 'The billboard everyone passes between Columbus and Cincinnati.', [-83.27, 39.72]],
        ['Muk', ['Poison'], 'The burning river', 'Cleveland', 'The Cuyahoga caught fire in 1969. That fire helped start the EPA.', [-81.7, 41.49]],
      ],
    },
    {
      file: '04-new-jersey',
      state: 'New Jersey',
      capital: 'Trenton', joined: 1787, order: 3,
      tell: '“Oh yeah? What exit?”',
      bg: '#F2B824', deep: '#16203F',
      team: [
        ['Suicune', ['Water'], 'The Great Falls', 'Paterson', 'A 77-foot waterfall in the middle of a city. Hamilton built a factory town on it.', [-74.18, 40.916]],
        ['Copperajah', ['Steel'], 'Lucy the Elephant', 'Margate', 'A six-story elephant built in 1881. You can climb up inside her.', [-74.51, 39.32]],
        ['Ponyta', ['Fire'], 'The Stone Pony', 'Asbury Park', 'The bar where Springsteen got his start. He still drops in.', [-74.0, 40.22]],
        ['Koffing', ['Poison'], 'Full service only', 'Molly Pitcher rest stop', 'The last state where pumping your own gas is against the law.', [-74.49, 40.32]],
        ['Sharpedo', ['Water', 'Dark'], 'Action Park', 'Vernon', 'The 80s water park with a looping slide. Locals called it Traction Park.', [-74.51, 41.19]],
        ['Tauros', ['Normal'], 'Cowtown Rodeo', 'Pilesgrove', 'The oldest weekly rodeo in America, since 1929. Yes, in New Jersey.', [-75.33, 39.65]],
      ],
    },
    {
      file: '05-minnesota',
      state: 'Minnesota',
      capital: 'Saint Paul', joined: 1858, order: 32,
      tell: '“Duck, duck, gray duck.”',
      bg: '#3FBAD1', deep: '#06262E',
      team: [
        ['Registeel', ['Steel'], 'The Iron Range', 'Hibbing', 'The Hull-Rust pit is over three miles long. Its ore became America’s steel.', [-92.94, 47.43]],
        ['Slugma', ['Fire'], 'The Jucy Lucy', 'South Minneapolis', 'A burger with molten cheese inside. Two bars both say they invented it.', [-93.26, 44.94]],
        ['Wooper', ['Water', 'Ground'], 'The headwaters', 'Lake Itasca', 'Where you can wade across the Mississippi in about ten steps.', [-95.21, 47.24]],
        ['Lechonk', ['Normal'], 'The SPAM Museum', 'Austin', 'Spam was born here in 1937. The museum is free.', [-92.97, 43.67]],
        ['Steelix', ['Steel', 'Ground'], 'The Lift Bridge', 'Duluth', 'It rises for thousand-foot ore boats. People line up to watch.', [-92.09, 46.78]],
        ['Tangrowth', ['Grass'], 'The biggest ball of twine', 'Darwin', 'Rolled by one man over 29 years. It weighs 17,400 pounds.', [-94.41, 45.1]],
      ],
    },
    {
      file: '06-colorado',
      state: 'Colorado',
      capital: 'Denver', joined: 1876, order: 38,
      tell: '“I-70 was a parking lot.”',
      bg: '#5AA9F0', deep: '#0B2038',
      team: [
        ['Spectrier', ['Ghost'], 'Blucifer', 'Denver airport', 'A 32-foot blue horse with glowing red eyes. It fell on its own sculptor.', [-104.67, 39.85]],
        ['Quaquaval', ['Water', 'Fighting'], 'Casa Bonita', 'Lakewood', 'A pink restaurant with cliff divers. The South Park guys bought it.', [-105.07, 39.74]],
        ['Hippowdon', ['Ground'], 'Great Sand Dunes', 'Mosca', 'The tallest dunes in North America, with snowy peaks right behind them.', [-105.59, 37.73]],
        ['Claydol', ['Ground', 'Psychic'], 'Cliff Palace', 'Mesa Verde', '150 rooms built into a cliff around 1200. Then everyone left.', [-108.47, 37.17]],
        ['Combusken', ['Fire', 'Fighting'], 'Mike the Headless Chicken', 'Fruita', 'He lived 18 months without a head. Fruita throws him a festival.', [-108.73, 39.16]],
        ['Gengar', ['Ghost', 'Poison'], 'The Stanley Hotel', 'Estes Park', 'Stephen King spent one night in room 217 and wrote The Shining.', [-105.52, 40.38]],
      ],
    },
    {
      file: '07-georgia',
      state: 'Georgia',
      capital: 'Atlanta', joined: 1788, order: 4,
      tell: '“Which Peachtree?”',
      bg: '#F28B6B', deep: '#2E100B',
      team: [
        ['Marshadow', ['Fighting', 'Ghost'], 'Bonaventure Cemetery', 'Savannah', 'Spanish moss, marble angels, and the book that made it famous.', [-81.05, 32.04]],
        ['Munchlax', ['Normal'], 'Waffle House No. 1', 'Avondale Estates', 'Opened in 1955. FEMA really does track storms by which ones stay open.', [-84.27, 33.77]],
        ['Oddish', ['Grass', 'Poison'], 'Vidalia onions', 'Vidalia', 'Sweet enough to bite like an apple. By law they only grow in 20 counties.', [-82.41, 32.22]],
        ['Quagsire', ['Water', 'Ground'], 'The Okefenokee', 'Waycross', '438,000 acres of blackwater swamp. The name means trembling earth.', [-82.28, 30.74]],
        ['Sceptile', ['Grass'], 'The green jacket', 'Augusta National', 'The pimento cheese sandwich at the Masters is still $1.50.', [-82.02, 33.5]],
        ['Granbull', ['Fairy'], 'Uga', 'Athens', 'A real bulldog in a jersey, with an air-conditioned doghouse on the sideline.', [-83.37, 33.95]],
      ],
    },
    {
      file: '08-maine',
      state: 'Maine',
      capital: 'Augusta', joined: 1820, order: 23,
      tell: '“You can’t get there from here.”',
      bg: '#6CC08B', deep: '#0A2A1C',
      team: [
        ['Regirock', ['Rock'], 'Katahdin', 'Baxter State Park', 'Mile 2,190, the end of the Appalachian Trail. Thoreau never made the top.', [-68.92, 45.9]],
        ['Machop', ['Fighting'], 'Moxie', 'Lisbon Falls', 'A bitter soda older than Coke. “You’ve got moxie” comes from it.', [-70.06, 44.0]],
        ['Stantler', ['Normal'], 'Moose country', 'Greenville', 'Around Moosehead Lake, locals say moose outnumber people three to one.', [-69.59, 45.46]],
        ['Hitmonlee', ['Fighting'], 'The L.L.Bean boot', 'Freeport', 'A 16-foot boot outside a store that hasn’t locked its doors since 1951.', [-70.1, 43.86]],
        ['Toucannon', ['Normal', 'Flying'], 'The puffins', 'Eastern Egg Rock', 'Gone by 1900. Brought back in the 1970s with decoys and borrowed chicks.', [-69.38, 43.86]],
        ['Diglett', ['Ground'], 'Harvest break', 'Presque Isle', 'Schools in Aroostook County still close so kids can pick potatoes.', [-68.01, 46.68]],
      ],
    },
    {
      file: '09-utah',
      state: 'Utah',
      capital: 'Salt Lake City', joined: 1896, order: 45,
      tell: '“Oh my heck.”',
      bg: '#F2994A', deep: '#2C1408',
      team: [
        ['Zeraora', ['Electric'], 'The Salt Flats', 'Wendover', 'So flat you can see the Earth curve. Cars have passed 600 mph here.', [-113.9, 40.76]],
        ['Reuniclus', ['Psychic'], 'Green Jell-O', 'Salt Lake City', 'The official state snack since 2001. Often with shredded carrots in it.', [-111.89, 40.76]],
        ['Gholdengo', ['Steel', 'Ghost'], 'The Golden Spike', 'Promontory Summit', 'Where the railroads met in 1869. The last spike was 17.6-karat gold.', [-112.55, 41.62]],
        ['Miltank', ['Normal'], 'Raspberry shakes', 'Garden City', 'The entire reason to drive to Bear Lake in August.', [-111.39, 41.95]],
        ['Togekiss', ['Fairy', 'Flying'], 'Angels Landing', 'Zion', 'The last half mile is a chain bolted to a cliff. You need a permit now.', [-112.95, 37.27]],
        ['Sableye', ['Dark', 'Ghost'], 'Goblin Valley', 'Hanksville', 'Thousands of mushroom-shaped rocks. Galaxy Quest was filmed here.', [-110.7, 38.57]],
      ],
    },
    {
      file: '10-louisiana',
      state: 'Louisiana',
      capital: 'Baton Rouge', joined: 1812, order: 18,
      tell: '“I’m going to make groceries.”',
      bg: '#A66BE0', deep: '#1D0C33',
      team: [
        ['Raikou', ['Electric'], 'Death Valley', 'Tiger Stadium, Baton Rouge', 'LSU keeps a live tiger. In 1988 the crowd registered as an earthquake.', [-91.18, 30.41]],
        ['Scovillain', ['Grass', 'Fire'], 'Tabasco', 'Avery Island', 'Every bottle on Earth comes from this one salt dome island.', [-91.91, 29.9]],
        ['Fidough', ['Fairy'], 'Beignets', 'Café du Monde, New Orleans', 'Open since 1862. Do not wear black.', [-90.06, 29.957]],
        ['Lycanroc', ['Rock'], 'The Rougarou', 'Houma', 'The swamp werewolf Cajun parents use to get kids to behave.', [-90.72, 29.6]],
        ['Baltoy', ['Ground', 'Psychic'], 'Poverty Point', 'Epps', 'Earth mounds older than the Parthenon, built one basket at a time.', [-91.41, 32.63]],
        ['Rillaboom', ['Grass'], 'Zydeco', 'Opelousas', 'Accordion and a washboard you wear. This is its world capital.', [-92.08, 30.53]],
      ],
    },
    {
      file: '11-michigan',
      state: 'Michigan',
      capital: 'Lansing', joined: 1837, order: 26,
      tell: '“I live right here.” (points at hand)',
      bg: '#4C8DF0', deep: '#0A1A3A',
      team: [
        ['Glastrier', ['Ice'], 'Mackinac Island', 'Mackinac Island', 'Cars have been banned since 1898. Everything moves by horse, even UPS.', [-84.62, 45.85]],
        ['Drilbur', ['Ground'], 'Pasties', 'Calumet', 'Hand pies copper miners carried underground. Yoopers argue ketchup or gravy.', [-88.45, 47.25]],
        ['Snorlax', ['Normal'], 'Sleeping Bear Dunes', 'Empire', 'Named for a mother bear waiting for her cubs. The cubs are the two islands.', [-86.04, 44.88]],
        ['Dhelmise', ['Ghost', 'Grass'], 'The Edmund Fitzgerald', 'Whitefish Point', 'Lost in 1975 with all 29 aboard. Her bell is in the museum here.', [-84.96, 46.77]],
        ['Houndour', ['Dark', 'Fire'], 'Coney dogs', 'Lafayette Blvd, Detroit', 'Lafayette and American sit side by side. You pick one for life.', [-83.05, 42.33]],
        ['Corsola', ['Water', 'Rock'], 'Petoskey stones', 'Petoskey', 'Fossil coral 350 million years old. Wet one and the pattern appears.', [-84.96, 45.37]],
      ],
    },
  ],

  closing: {
    file: '12-closing',
    headline: 'Did I get your state right?',
    sub: 'Tell me what a local would add. 40 states to go.',
  },
};
