// US states, Round 2, Part 5 of 5, the last one: Massachusetts, Virginia,
// Maryland, Iowa, Nevada, Arkansas, New Hampshire, Wyoming, Delaware and
// North Dakota. With it all 50 states have a second team. Every pick is
// about one real place and is pinned there on the state's map. See
// part-1.mjs for how a state is laid out.
// Slides are written to slides/states-round-2-part-5/.

export default {
  // Made, not posted yet: take this line out (and freeze the part) once
  // it's on TikTok.
  unposted: true,

  title: 'Your state’s Pokémon team, Round 2',

  // No states named here: people should swipe to find theirs.
  tiktok: {
    title: "Your state's Pokémon team, Round 2 (Part 5)",
    description: `Round 2, the last part: the final ten states, every Pokémon pinned to a real place in your state for a reason only locals know. Is yours in here? Swipe to find out.

Not in here? Yours is in Parts 1 to 4. Tell me what I missed in your state, and what series I should do next.`,
  },

  // Arceus, said to have made everything, to finish the map.
  cover: {
    file: '01-cover',
    pokemon: 'Arceus',
    lines: ['Your state’s', 'Pokémon team'],
    promise: 'Every pick is pinned to a real place only locals know.',
    ask: 'The last ten states. Is yours here?',
  },

  states: [
    {
      file: '02-massachusetts',
      state: 'Massachusetts',
      capital: 'Boston', joined: 1788, order: 6,
      tell: '“Bang a U-ey at the packie.”',
      bg: '#E5566D', deep: '#0E1B3A',
      team: [
        ['Hoopa', ['Psychic', 'Ghost'], 'The first basketball game', 'Springfield', 'A gym teacher nailed two peach baskets to a YMCA balcony in 1891.', [-72.59, 42.1]],
        ['Caterpie', ['Bug'], 'Smoots', 'The Harvard Bridge', 'In 1958 MIT measured the bridge with a freshman. It’s 364.4 Smoots and one ear.', [-71.12, 42.36]],
        ['Grimer', ['Poison'], 'The Molasses Flood', 'North End, Boston', 'In 1919 a tank burst and a 25-foot wave of molasses hit the city at 35 mph.', [-71.03, 42.39]],
        ['Slakoth', ['Normal'], 'The first Dunkin’', 'Quincy', 'Opened in 1950 and still pouring. A “regular” means cream and sugar.', [-71.0, 42.25]],
        ['Geodude', ['Rock', 'Ground'], 'Plymouth Rock', 'Plymouth', 'It’s about the size of a couch, in a pit. Every school trip is let down.', [-70.66, 41.96]],
        ['Swablu', ['Normal', 'Flying'], 'Fluff', 'Lynn', 'Made here for almost a century. The Fluffernutter is the unofficial state sandwich.', [-70.95, 42.47]],
      ],
    },
    {
      file: '03-virginia',
      state: 'Virginia',
      capital: 'Richmond', joined: 1788, order: 10,
      tell: '“NoVA doesn’t count.”',
      bg: '#3FA7D6', deep: '#0A1F38',
      team: [
        ['Keldeo', ['Water', 'Fighting'], 'The Pony Swim', 'Chincoteague', 'Every July the wild ponies swim the channel from Assateague. Misty was real.', [-75.38, 37.93]],
        ['Onix', ['Rock', 'Ground'], 'Natural Bridge', 'Rockbridge County', 'Jefferson bought this 215-foot stone arch from the king for 20 shillings.', [-79.54, 37.63]],
        ['Diggersby', ['Normal', 'Ground'], 'The Bunny Man', 'Clifton', 'A man in a rabbit suit with an axe by the railroad overpass. NoVA’s own legend.', [-77.39, 38.78]],
        ['Seedot', ['Grass'], 'Mr. Peanut', 'Suffolk', 'Drawn by a 14-year-old here in 1916 for a contest. He won five dollars.', [-76.58, 36.73]],
        ['Staryu', ['Water'], 'The Roanoke Star', 'Mill Mountain', 'An 88-foot neon star put up for one Christmas in 1949. It never came down.', [-79.93, 37.25]],
        ['Chimecho', ['Psychic'], 'The Stalacpipe Organ', 'Luray Caverns', 'An organ that plays the cave itself by tapping stalactites across 3.5 acres.', [-78.48, 38.66]],
      ],
    },
    {
      file: '04-maryland',
      state: 'Maryland',
      capital: 'Annapolis', joined: 1788, order: 7,
      tell: '“Goin’ downy ocean, hon.”',
      bg: '#F2A541', deep: '#2A0C0C',
      team: [
        ['Phione', ['Water'], 'Chessie', 'Kent Island', 'The bay’s own sea serpent. A 1982 home video got it studied at the Smithsonian.', [-76.32, 38.94]],
        ['Slurpuff', ['Fairy'], 'Smith Island cake', 'Ewell', 'Eight to ten thin layers. The state dessert, from an island you reach by boat.', [-76.03, 37.99]],
        ['Duskull', ['Ghost'], 'Mr. Boh', 'Brewers Hill, Baltimore', 'A one-eyed man with a mustache winks from a rooftop over the city.', [-76.57, 39.28]],
        ['Escavalier', ['Bug', 'Steel'], 'Jousting', 'Cordova', 'The official state sport since 1962. Riders spear tiny rings at a gallop.', [-75.99, 38.87]],
        ['Archeops', ['Rock', 'Flying'], 'The Snallygaster', 'Middletown', 'Half bird, half reptile. It has haunted Frederick County since the 1700s.', [-77.54, 39.44]],
        ['Wingull', ['Water', 'Flying'], 'Thrasher’s fries', 'Ocean City', 'Since 1929. Salt and vinegar only. They will not give you ketchup.', [-75.08, 38.33]],
      ],
    },
    {
      file: '05-iowa',
      state: 'Iowa',
      capital: 'Des Moines', joined: 1846, order: 29,
      tell: '“Grab a Casey’s breakfast pizza.”',
      bg: '#F2C230', deep: '#1B2410',
      team: [
        ['Jirachi', ['Steel', 'Psychic'], 'Captain Kirk’s birthplace', 'Riverside', 'He’ll be born here on March 22, 2228. The town already put up the plaque.', [-91.58, 41.48]],
        ['Cyclizar', ['Dragon', 'Normal'], 'RAGBRAI', 'Des Moines', 'Two newspaper writers started it in 1973. Now thousands bike across the state.', [-93.62, 41.59]],
        ['Empoleon', ['Water', 'Steel'], 'The American Gothic house', 'Eldon', 'The real house with the pointy window. They lend you overalls and a pitchfork.', [-92.21, 40.92]],
        ['Ekans', ['Poison'], 'Snake Alley', 'Burlington', 'Five half-curves and two quarter-curves in a single block of brick.', [-91.1, 40.81]],
        ['Diancie', ['Rock', 'Fairy'], 'The Grotto of the Redemption', 'West Bend', 'One priest spent 42 years building it out of gems, geodes and petrified wood.', [-94.44, 42.96]],
        ['Marill', ['Water', 'Fairy'], 'The Ice Cream Capital', 'Le Mars', 'Blue Bunny makes more ice cream here than any one town on Earth.', [-96.17, 42.79]],
      ],
    },
    {
      file: '06-nevada',
      state: 'Nevada',
      capital: 'Carson City', joined: 1864, order: 36,
      tell: '“It’s Ne-VAD-a, not Ne-VAH-da.”',
      bg: '#F25C9A', deep: '#2A0B22',
      team: [
        ['Dialga', ['Steel', 'Dragon'], 'The bristlecone pines', 'Great Basin', 'Trees here were seedlings when the pyramids went up. One was nearly 5,000.', [-114.3, 38.99]],
        ['Mr. Mime', ['Psychic', 'Fairy'], 'The Clown Motel', 'Tonopah', '2,000 clowns in the lobby, next door to a miners’ graveyard. People book it on purpose.', [-117.23, 38.07]],
        ['Cubone', ['Ground'], 'The Loneliest Road', 'US 50, Austin', 'Life magazine warned drivers off it in 1986. Nevada turned that into a brag.', [-117.07, 39.49]],
        ['Wooloo', ['Normal'], 'Basque dinner', 'The Star, Elko', 'Sheepherders’ boarding houses still serve family style. Start with a picon punch.', [-115.76, 40.83]],
        ['Electrode', ['Electric'], 'The Sphere', 'Las Vegas', 'A 366-foot LED ball that stares down the Strip with a giant emoji face.', [-115.16, 36.12]],
        ['Camerupt', ['Fire', 'Ground'], 'The camel races', 'Virginia City', 'It began as a newspaper hoax in 1959. Then somebody showed up with camels.', [-119.65, 39.31]],
      ],
    },
    {
      file: '07-arkansas',
      state: 'Arkansas',
      capital: 'Little Rock', joined: 1836, order: 25,
      tell: '“Woo Pig Sooie!”',
      bg: '#D64550', deep: '#2A0A10',
      team: [
        ['Ho-Oh', ['Fire', 'Flying'], 'The Lord God Bird', 'Brinkley', 'The ivory-billed woodpecker was thought extinct, then “seen” here in 2004.', [-91.19, 34.89]],
        ['Slaking', ['Normal'], 'The Fouke Monster', 'Fouke', 'A seven-foot swamp ape with its own 1972 movie. The gas station is the museum.', [-93.89, 33.26]],
        ['Raichu', ['Electric'], 'Cheese dip', 'Little Rock', 'Arkansas says it invented it in 1935 and holds the world championship.', [-92.29, 34.75]],
        ['Haunter', ['Ghost', 'Poison'], 'The Crescent Hotel', 'Eureka Springs', 'A fake doctor ran a “cancer hospital” here in the 1930s. Now it sells ghost tours.', [-93.74, 36.41]],
        ['Seismitoad', ['Water', 'Ground'], 'Toad Suck Daze', 'Conway', 'A real festival named for a real place called Toad Suck. There are toad races.', [-92.44, 35.09]],
        ['Murkrow', ['Dark', 'Flying'], 'Johnny Cash’s boyhood home', 'Dyess', 'A New Deal farm colony in the Delta. He picked cotton here until he was 18.', [-90.21, 35.59]],
      ],
    },
    {
      file: '08-new-hampshire',
      state: 'New Hampshire',
      capital: 'Concord', joined: 1788, order: 9,
      tell: '“Wicked good. And no sales tax.”',
      bg: '#7BC67B', deep: '#0C2616',
      team: [
        ['Zamazenta', ['Fighting'], 'The Chinook', 'Wonalancet', 'The state dog was bred here to pull sleds in Antarctica. Once only 11 were left.', [-71.35, 43.91]],
        ['Orbeetle', ['Bug', 'Psychic'], 'The Hill abduction', 'Route 3, Lincoln', 'The first famous alien abduction story, 1961. The state put up a highway marker.', [-71.68, 44.05]],
        ['Sigilyph', ['Psychic', 'Flying'], 'America’s Stonehenge', 'Salem', 'Stone chambers nobody can date. Maybe 4,000 years old, maybe a root cellar.', [-71.21, 42.84]],
        ['Krabby', ['Water'], 'The Seacoast', 'Hampton Beach', '18 miles of ocean, the shortest coastline of any coastal state.', [-70.81, 42.91]],
        ['Octillery', ['Water'], 'The first paintball game', 'Henniker', 'Twelve friends played it in the woods here in 1981 with tree-marking guns.', [-71.82, 43.18]],
        ['Castform', ['Normal'], 'The Old Farmer’s Almanac', 'Dublin', 'Printed every year since 1792. The weather formula is kept in a black tin box.', [-72.06, 42.91]],
      ],
    },
    {
      file: '09-wyoming',
      state: 'Wyoming',
      capital: 'Cheyenne', joined: 1890, order: 44,
      tell: '“It’s not that windy today.”',
      bg: '#E8A33D', deep: '#2A1608',
      team: [
        ['Entei', ['Fire'], 'The caldera', 'Norris, Yellowstone', 'The whole park sits on a supervolcano. The ground here rises and sinks.', [-110.7, 44.72]],
        ['Rapidash', ['Fire'], 'Steamboat', 'Laramie', 'The bucking horse on every license plate was real. Almost nobody could ride him.', [-105.59, 41.31]],
        ['Wyrdeer', ['Normal', 'Psychic'], 'The antler arches', 'Jackson', 'Four arches of elk antlers on the town square. Boy Scouts gather them each spring.', [-110.76, 43.48]],
        ['Relicanth', ['Water', 'Rock'], 'Fossil Butte', 'Kemmerer', 'A 50-million-year-old lake bed. Split the rock and you can keep the fish.', [-110.76, 41.86]],
        ['Nidoqueen', ['Poison', 'Ground'], 'The Equality State', 'South Pass City', 'Women voted here in 1869, 51 years before the rest of the country.', [-108.8, 42.47]],
        ['Coalossal', ['Rock', 'Fire'], 'The Powder River Basin', 'Gillette', 'About 40 percent of America’s coal comes from open pits around this one town.', [-105.5, 44.29]],
      ],
    },
    {
      file: '10-delaware',
      state: 'Delaware',
      capital: 'Dover', joined: 1787, order: 1,
      tell: '“Above the canal or below it?”',
      bg: '#56B4D3', deep: '#0A1F33',
      team: [
        ['Thundurus', ['Electric', 'Flying'], 'Caesar Rodney’s ride', 'Dover', 'He rode 80 miles overnight through a thunderstorm to break the tie for independence.', [-75.52, 39.16]],
        ['Oinkologne', ['Normal'], 'Scrapple', 'Bridgeville', 'The biggest scrapple plant in the world is here. Don’t ask. Fry it crispy.', [-75.6, 38.74]],
        ['Tyranitar', ['Rock', 'Dark'], 'Miles the Monster', 'Dover Motor Speedway', 'A 46-foot concrete monster holding a full-size race car over his head.', [-75.53, 39.19]],
        ['Carvanha', ['Water', 'Dark'], 'Dogfish Head', 'Milton', 'It opened in 1995 as the smallest brewery in America. It isn’t small now.', [-75.31, 38.78]],
        ['Ariados', ['Bug', 'Poison'], 'Nylon', 'Wilmington', 'Invented in a DuPont lab here in 1935. The first stockings sold out in hours.', [-75.55, 39.75]],
        ['Haxorus', ['Dragon'], 'Return Day', 'Georgetown', 'Two days after every election, winners and losers parade together and bury a hatchet.', [-75.39, 38.69]],
      ],
    },
    {
      file: '11-north-dakota',
      state: 'North Dakota',
      capital: 'Bismarck', joined: 1889, order: 39,
      tell: '“Uff da.”',
      bg: '#5FC9A8', deep: '#08261F',
      team: [
        ['Mew', ['Psychic'], 'The Best for Last Club', 'Fargo', 'So many people save this state for number 50 that Fargo hands out a certificate.', [-96.79, 46.88]],
        ['Skarmory', ['Steel', 'Flying'], 'The Enchanted Highway', 'Regent', '32 miles of giant scrap-metal sculptures. Geese in Flight is 110 feet tall.', [-102.56, 46.42]],
        ['Bouffalant', ['Normal'], 'Dakota Thunder', 'Jamestown', 'A 26-foot, 60-ton concrete buffalo. Rare white bison graze below it.', [-98.71, 46.89]],
        ['Tauros', ['Normal'], 'Pitchfork fondue', 'Medora', 'Steaks speared on a pitchfork and dunked in hot oil, on a bluff, before the musical.', [-103.52, 46.91]],
        ['Feebas', ['Water'], 'Høstfest', 'Minot', 'The biggest Scandinavian festival on the continent. Yes, there is lutefisk.', [-101.29, 48.23]],
        ['Drednaw', ['Water', 'Rock'], 'The W’eel Turtle', 'Dunseith', 'A two-ton turtle welded from 2,000 tire rims at the edge of the Turtle Mountains.', [-100.06, 48.81]],
      ],
    },
  ],

  closing: {
    file: '12-closing',
    headline: 'All 50 states, twice',
    sub: 'Find yours in Parts 1 to 5. Tell me what I missed, and what to do next.',
  },
};
