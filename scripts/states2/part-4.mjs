// US states, Round 2, Part 4 of 5: New York, North Carolina, Indiana,
// Oregon, Alabama, Oklahoma, Idaho, West Virginia, Rhode Island and South
// Dakota. Every pick is about one real place and is pinned there on the
// state's map. See part-1.mjs for how a state is laid out.
// Slides are written to slides/states-round-2-part-4/.

export default {
  // Made, not posted yet: take this line out (and freeze the part) once
  // it's on TikTok.
  unposted: true,

  title: 'Your state’s Pokémon team, Round 2',

  // No states named here: people should swipe to find theirs.
  tiktok: {
    title: "Your state's Pokémon team, Round 2 (Part 4)",
    description: `Round 2, Part 4: ten more states, every Pokémon pinned to a real place in your state for a reason only locals know. Is yours in here? Swipe to find out.

From one of these states? Tell me what I missed. Not in yet? Follow, the last ten are next.`,
  },

  // Dialga, the fourth generation's legend, for the fourth part.
  cover: {
    file: '01-cover',
    pokemon: 'Dialga',
    lines: ['Your state’s', 'Pokémon team'],
    promise: 'Every pick is pinned to a real place only locals know.',
    ask: 'Ten more states. Is yours here?',
  },

  states: [
    {
      file: '02-new-york',
      state: 'New York',
      capital: 'Albany', joined: 1788, order: 11,
      tell: '“Upstate is anything past the Bronx.”',
      bg: '#FF9F1C', deep: '#101B3B',
      team: [
        ['Victini', ['Psychic', 'Fire'], 'The Miracle on Ice', 'Lake Placid', 'College kids beat the Soviets here in 1980. You can still skate on that rink.', [-73.98, 44.28]],
        ['Bouffalant', ['Normal'], 'Wings', 'Anchor Bar, Buffalo', 'Invented here in 1964. Nobody in Buffalo calls them Buffalo wings.', [-78.87, 42.9]],
        ['Garbodor', ['Poison'], 'The Garbage Plate', 'Rochester', 'Mac salad, home fries, two hots and meat sauce. Best ordered at 2 a.m.', [-77.61, 43.16]],
        ['Pumpkaboo', ['Ghost', 'Grass'], 'The Headless Horseman', 'Sleepy Hollow', 'North Tarrytown officially renamed itself Sleepy Hollow in 1996.', [-73.86, 41.09]],
        ['Comfey', ['Fairy'], 'Woodstock', 'Bethel', 'It wasn’t in Woodstock. It was on a dairy farm over 40 miles away, in Bethel.', [-74.88, 41.7]],
        ['Swalot', ['Poison'], 'The hot dog contest', 'Coney Island', 'Every Fourth of July. The record is 76 hot dogs in ten minutes.', [-73.98, 40.575]],
      ],
    },
    {
      file: '03-north-carolina',
      state: 'North Carolina',
      capital: 'Raleigh', joined: 1789, order: 12,
      tell: '“Eastern or Lexington style?”',
      bg: '#62B6F0', deep: '#0A2038',
      team: [
        ['Mesprit', ['Psychic'], 'The Brown Mountain Lights', 'Linville Gorge', 'Glowing orbs over the ridge. The government has studied them twice.', [-81.88, 35.95]],
        ['Cherrim', ['Grass'], 'Cheerwine', 'Salisbury', 'A cherry soda made here since 1917. There is no wine in it.', [-80.47, 35.67]],
        ['Swirlix', ['Fairy'], 'The Hot Light', 'Winston-Salem', 'Krispy Kreme started here in 1937. When the red sign is lit, you pull over.', [-80.24, 36.1]],
        ['Unown', ['Psychic'], 'The Lost Colony', 'Roanoke Island', 'Over a hundred settlers vanished. All they left was one carved word: CROATOAN.', [-75.67, 35.94]],
        ['Dubwool', ['Normal'], 'Rameses', 'Chapel Hill', 'UNC’s mascot is a live ram with Carolina blue horns. Duke is just down the road.', [-79.05, 35.91]],
        ['Loudred', ['Normal'], 'The Hollerin’ Contest', 'Spivey’s Corner', 'For 47 years a town of about 500 crowned the national champion yeller.', [-78.48, 35.19]],
      ],
    },
    {
      file: '04-indiana',
      state: 'Indiana',
      capital: 'Indianapolis', joined: 1816, order: 19,
      tell: '“The tenderloin’s bigger than the bun.”',
      bg: '#F2CC3A', deep: '#101C3A',
      team: [
        ['Terrakion', ['Rock', 'Fighting'], 'Indiana limestone', 'Bedford', 'The Empire State Building and the Pentagon were both quarried here.', [-86.49, 38.86]],
        ['Stunfisk', ['Ground', 'Electric'], 'The breaded tenderloin', 'Nick’s Kitchen, Huntington', 'Pounded flat, fried, three times wider than the bun. Born here in 1908.', [-85.5, 40.88]],
        ['Purugly', ['Normal'], 'Garfield', 'Fairmount', 'His creator grew up here. There are Garfield statues all over Grant County.', [-85.65, 40.42]],
        ['Whimsicott', ['Grass', 'Fairy'], 'Orville Redenbacher', 'Valparaiso', 'He perfected his popcorn here. The town gave him a statue and a festival.', [-87.06, 41.47]],
        ['Alcremie', ['Fairy'], 'Sugar cream pie', 'Winchester', 'The state pie. One bakery in a town of 5,000 turns out thousands a day.', [-84.98, 40.17]],
        ['Clawitzer', ['Water'], 'The shrimp cocktail', 'St. Elmo, Indianapolis', 'The horseradish sauce makes grown adults cry. That’s the whole point.', [-86.16, 39.77]],
      ],
    },
    {
      file: '05-oregon',
      state: 'Oregon',
      capital: 'Salem', joined: 1859, order: 33,
      tell: '“It’s OR-uh-gun.”',
      bg: '#43B581', deep: '#08261B',
      team: [
        ['Giratina', ['Ghost', 'Dragon'], 'The Oregon Vortex', 'Gold Hill', 'Balls roll uphill and people change height. Open since 1930, never explained.', [-123.08, 42.49]],
        ['Wailord', ['Water'], 'The exploding whale', 'Florence', 'In 1970 the state used half a ton of dynamite on a beached whale. It rained blubber.', [-124.1, 43.97]],
        ['Flabébé', ['Fairy'], 'Mill Ends Park', 'Portland', 'The world’s smallest park is a two-foot circle in a median. It’s for leprechauns.', [-122.67, 45.52]],
        ['Miltank', ['Normal'], 'The Creamery', 'Tillamook', 'A farmers’ co-op since 1909. The free sample line is a rite of passage.', [-123.84, 45.46]],
        ['Tauros', ['Normal'], 'The Round-Up', 'Pendleton', 'A rodeo every September since 1910. The whole town yells “Let ’er Buck.”', [-118.79, 45.67]],
        ['Porygon', ['Normal'], 'The last Blockbuster', 'Bend', 'One store left on the planet. You can still rent a DVD here.', [-121.3, 44.07]],
      ],
    },
    {
      file: '06-alabama',
      state: 'Alabama',
      capital: 'Montgomery', joined: 1819, order: 22,
      tell: '“Roll Tide or War Eagle?”',
      bg: '#E84A5F', deep: '#2A0A12',
      team: [
        ['Volcanion', ['Fire', 'Water'], 'Vulcan', 'Birmingham', 'The biggest cast-iron statue in the world. His bare backside faces Homewood.', [-86.8, 33.49]],
        ['Gimmighoul', ['Ghost'], 'Unclaimed Baggage', 'Scottsboro', 'Where the airlines’ lost suitcases end up for sale. A whole store of them.', [-86.03, 34.67]],
        ['Pinsir', ['Bug'], 'The Boll Weevil Monument', 'Enterprise', 'A statue thanking the bug that ate the cotton and made farmers plant peanuts.', [-85.85, 31.31]],
        ['Wishiwashi', ['Water'], 'Jubilee', 'Fairhope', 'A few summer nights a year, crabs and flounder crowd the shore by the thousands.', [-87.9, 30.52]],
        ['Exploud', ['Normal'], 'The Muscle Shoals sound', 'Muscle Shoals', 'Aretha and the Stones both came to this small river town to record.', [-87.67, 34.74]],
        ['Jolteon', ['Electric'], 'Talladega', 'Lincoln', 'Banked at 33 degrees. Cars got so fast NASCAR had to slow them down.', [-86.07, 33.57]],
      ],
    },
    {
      file: '07-oklahoma',
      state: 'Oklahoma',
      capital: 'Oklahoma City', joined: 1907, order: 46,
      tell: '“It’s my-AM-uh, not Miami.”',
      bg: '#F28F3B', deep: '#2B1206',
      team: [
        ['Palkia', ['Water', 'Dragon'], 'The Center of the Universe', 'Tulsa', 'Stand on the circle and your voice echoes back. Nobody outside it hears a thing.', [-95.99, 36.157]],
        ['Wailmer', ['Water'], 'The Blue Whale', 'Catoosa', 'An 80-foot smiling whale, built in a pond in 1972 as an anniversary gift.', [-95.73, 36.19]],
        ['Gloom', ['Grass', 'Poison'], 'The onion burger', 'El Reno', 'A Depression trick: smash onions into the beef to stretch it. Still done daily.', [-97.96, 35.53]],
        ['Mankey', ['Fighting'], 'Cow chip throwing', 'Beaver', 'The world championship has been held in the Panhandle since 1970.', [-100.52, 36.82]],
        ['Carbink', ['Rock', 'Fairy'], 'The Great Salt Plains', 'Jet', 'The only place on Earth you can dig up hourglass selenite crystals.', [-98.18, 36.75]],
        ['Whiscash', ['Water', 'Ground'], 'Noodling', 'Pauls Valley', 'Catching a 60-pound catfish with your bare hand as the bait. There’s a tournament.', [-97.22, 34.74]],
      ],
    },
    {
      file: '08-idaho',
      state: 'Idaho',
      capital: 'Boise', joined: 1890, order: 43,
      tell: '“It’s BOY-see, not BOY-zee.”',
      bg: '#8FB339', deep: '#16240A',
      team: [
        ['Zekrom', ['Dragon', 'Electric'], 'Atomic City', 'Arco', 'The first town on Earth lit by nuclear power, for about an hour in 1955.', [-113.3, 43.64]],
        ['Gyarados', ['Water', 'Flying'], 'Shoshone Falls', 'Twin Falls', '212 feet, taller than Niagara. Roaring in spring, a trickle by August.', [-114.4, 42.59]],
        ['Kingdra', ['Water', 'Dragon'], 'The lake Navy', 'Bayview', 'The Navy tests submarine designs in Lake Pend Oreille. It’s 1,150 feet deep.', [-116.56, 47.98]],
        ['Zebstrika', ['Electric'], 'The Appaloosa', 'Moscow', 'The spotted horse the Nez Perce bred on the Palouse. Its museum is here.', [-117.0, 46.73]],
        ['Torkoal', ['Fire'], 'The geyser on a timer', 'Soda Springs', 'Drilled into by accident in 1937. Now it erupts every hour, on the hour.', [-111.6, 42.65]],
        ['Lillipup', ['Normal'], 'Dog Bark Park', 'Cottonwood', 'A 30-foot beagle you can sleep inside. It’s a bed and breakfast.', [-116.35, 46.05]],
      ],
    },
    {
      file: '09-west-virginia',
      state: 'West Virginia',
      capital: 'Charleston', joined: 1863, order: 35,
      tell: '“No, not western Virginia.”',
      bg: '#F4B942', deep: '#0F1D3A',
      team: [
        ['Urshifu', ['Fighting', 'Dark'], 'John Henry', 'Talcott', 'He beat a steam drill through Big Bend Tunnel with a hammer, the song says.', [-80.75, 37.65]],
        ['Whismur', ['Normal'], 'The Quiet Zone', 'Green Bank', 'No cell service, no Wi-Fi, by law. The giant telescope is listening.', [-79.84, 38.43]],
        ['Beheeyem', ['Psychic'], 'The Flatwoods Monster', 'Flatwoods', 'Ten feet tall with glowing eyes, seen once in 1952. The town built it chairs.', [-80.65, 38.72]],
        ['Emolga', ['Electric', 'Flying'], 'Bridge Day', 'Fayetteville', 'One Saturday a year it’s legal to parachute off an 876-foot bridge.', [-81.08, 38.07]],
        ['Excadrill', ['Ground', 'Steel'], 'The Greenbrier bunker', 'White Sulphur Springs', 'For 30 years a bunker for all of Congress hid under a luxury hotel.', [-80.31, 37.79]],
        ['Altaria', ['Dragon', 'Flying'], 'Country Roads', 'Morgantown', '60,000 fans sing it after every WVU win. Its writers had never been here.', [-79.95, 39.65]],
      ],
    },
    {
      file: '10-rhode-island',
      state: 'Rhode Island',
      capital: 'Providence', joined: 1790, order: 13,
      tell: '“It’s where the Almacs used to be.”',
      bg: '#4DB6E8', deep: '#08203A',
      team: [
        ['Reshiram', ['Dragon', 'Fire'], 'WaterFire', 'Downtown Providence', 'About 80 bonfires lit on the rivers and tended from boats all night.', [-71.41, 41.827]],
        ['Milcery', ['Fairy'], 'Coffee milk', 'Lincoln', 'The official state drink. Like chocolate milk, but with coffee syrup.', [-71.44, 41.92]],
        ['Snom', ['Ice', 'Bug'], 'Del’s', 'Cranston', 'Frozen lemonade from a truck. No straw: you squeeze the cup.', [-71.46, 41.77]],
        ['Heracross', ['Bug', 'Fighting'], 'The Big Blue Bug', 'I-95, Providence', 'A 58-foot termite on a roof by the highway. He wears antlers at Christmas.', [-71.41, 41.8]],
        ['Mismagius', ['Ghost'], 'Mercy Brown', 'Exeter', 'In 1892 the town dug her up as a suspected vampire. People still leave things.', [-71.54, 41.58]],
        ['Furfrou', ['Normal'], 'The Breakers', 'Newport', 'A 70-room “summer cottage” the Vanderbilts used a few weeks a year.', [-71.3, 41.47]],
      ],
    },
    {
      file: '11-south-dakota',
      state: 'South Dakota',
      capital: 'Pierre', joined: 1889, order: 40,
      tell: '“It’s pronounced Peer.”',
      bg: '#E9724C', deep: '#2A0F0A',
      team: [
        ['Cosmog', ['Psychic'], 'The dark matter lab', 'Lead', 'A gold mine turned physics lab. Almost a mile down, they’re hunting dark matter.', [-103.77, 44.35]],
        ['Bunnelby', ['Normal'], 'Wall Drug', 'Wall', 'The billboards start 300 miles out. Still free ice water, still 5-cent coffee.', [-102.24, 43.99]],
        ['Pidgey', ['Normal', 'Flying'], 'The Corn Palace', 'Mitchell', 'Murals made of real corn, redone every year. Birds call it lunch.', [-98.03, 43.71]],
        ['Rhyperior', ['Ground', 'Rock'], 'Crazy Horse', 'The Black Hills', 'Started in 1948 and still being carved. His face alone is nine stories tall.', [-103.62, 43.84]],
        ['Basculin', ['Water'], 'Walleye', 'Lake Oahe, Pierre', 'The state fish and the state obsession. Oahe runs 231 miles up the Missouri.', [-100.4, 44.45]],
        ['Mamoswine', ['Ice', 'Ground'], 'The Mammoth Site', 'Hot Springs', 'A sinkhole trapped 61 mammoths. They’re still digging them out, indoors.', [-103.48, 43.42]],
      ],
    },
  ],

  closing: {
    file: '12-closing',
    headline: 'Did I get your state right?',
    sub: 'Tell me what a local would add. The last 10 states are next.',
  },
};
