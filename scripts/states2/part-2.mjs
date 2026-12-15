// US states, Round 2, Part 2 of 5: California, Pennsylvania, Tennessee,
// Wisconsin, Arizona, South Carolina, Montana, Kansas, Connecticut and
// Alaska. Every pick is about one real place and is pinned there on the
// state's map. See part-1.mjs for how a state is laid out.
// Slides are written to slides/states-round-2-part-2/.

export default {
  // Made, not posted yet: take this line out (and freeze the part) once
  // it's on TikTok.
  unposted: true,

  title: 'Your state’s Pokémon team, Round 2',

  // No states named here: people should swipe to find theirs.
  tiktok: {
    title: "Your state's Pokémon team, Round 2 (Part 2)",
    description: `Round 2, Part 2: ten more states, and every Pokémon is pinned to a real place in your state for a reason only locals know. Is yours in here? Swipe to find out.

From one of these states? Tell me what I missed. Not in yet? Follow, all 50 are coming.`,
  },

  // Lugia, the second generation's legend, for the second part.
  cover: {
    file: '01-cover',
    pokemon: 'Lugia',
    lines: ['Your state’s', 'Pokémon team'],
    promise: 'Every pick is pinned to a real place only locals know.',
    ask: 'Ten more states. Is yours here?',
  },

  states: [
    {
      file: '02-california',
      state: 'California',
      capital: 'Sacramento', joined: 1850, order: 31,
      tell: '“Take the 101 to the 405.”',
      bg: '#F5A623', deep: '#2C1606',
      team: [
        ['Xerneas', ['Fairy'], 'General Sherman', 'Sequoia National Park', 'The largest tree on Earth, and about 2,200 years old.', [-118.75, 36.58]],
        ['Morpeko', ['Electric', 'Dark'], 'Animal Style', 'Baldwin Park', 'The first In-N-Out opened here in 1948. The secret menu is not a secret.', [-117.96, 34.07]],
        ['Roggenrola', ['Rock'], 'The Racetrack', 'Death Valley', 'Rocks slide across the desert on their own. It took until 2014 to see how.', [-117.56, 36.68]],
        ['Dusclops', ['Ghost'], 'The Winchester house', 'San Jose', '160 rooms, stairs into the ceiling, doors to nowhere. She never stopped building.', [-121.95, 37.32]],
        ['Clefairy', ['Fairy'], 'Mount Shasta', 'Siskiyou County', 'Locals will tell you a lost civilization lives inside. Only half joking.', [-122.19, 41.41]],
        ['Sudowoodo', ['Rock'], 'Joshua trees', 'Twentynine Palms', 'Not actually a tree. It’s a giant yucca, and it only grows around here.', [-116.17, 33.9]],
      ],
    },
    {
      file: '03-pennsylvania',
      state: 'Pennsylvania',
      capital: 'Harrisburg', joined: 1787, order: 2,
      tell: '“Yinz” or “youse.” Pick a side.',
      bg: '#5B8DEF', deep: '#0C1B3D',
      team: [
        ['Heatran', ['Fire', 'Steel'], 'Centralia', 'Columbia County', 'The coal under town caught fire in 1962. It is still burning.', [-76.34, 40.8]],
        ['Bidoof', ['Normal'], 'Punxsutawney Phil', 'Gobbler’s Knob', 'On the job since 1887. His handlers insist it’s the same groundhog.', [-78.96, 40.93]],
        ['Greedent', ['Normal'], 'A Primanti’s sandwich', 'The Strip, Pittsburgh', 'The fries and the coleslaw go inside the sandwich. Since 1933.', [-79.99, 40.45]],
        ['Darmanitan', ['Fire'], 'Gritty', 'South Philadelphia', 'The Flyers’ mascot showed up in 2018. The city adopted him in a day.', [-75.17, 39.9]],
        ['Riolu', ['Fighting'], 'The Little League World Series', 'South Williamsport', 'Every August since 1947. Kids sled down the hill on cardboard.', [-77.0, 41.23]],
        ['Smeargle', ['Normal'], 'Crayola', 'Easton', 'About three billion crayons a year come out of the Lehigh Valley.', [-75.22, 40.69]],
      ],
    },
    {
      file: '04-tennessee',
      state: 'Tennessee',
      capital: 'Nashville', joined: 1796, order: 16,
      tell: '“I’ll have a meat and three.”',
      bg: '#FF8A3D', deep: '#2F1505',
      team: [
        ['Mewtwo', ['Psychic'], 'The Secret City', 'Oak Ridge', 'Built in 1942 for the Manhattan Project. 75,000 people, on no map.', [-84.27, 36.01]],
        ['Psyduck', ['Water'], 'The Peabody Ducks', 'Memphis', 'Five ducks ride the elevator down at 11 and march to the lobby fountain.', [-90.05, 35.14]],
        ['Vivillon', ['Bug', 'Flying'], 'Dollywood', 'Pigeon Forge', 'Dolly’s symbol is the butterfly. The cinnamon bread has its own line.', [-83.53, 35.8]],
        ['Spinda', ['Normal'], 'Jack Daniel’s', 'Lynchburg', 'Every drop is made here, in Moore County. Moore County is dry.', [-86.37, 35.28]],
        ['Woobat', ['Psychic', 'Flying'], 'Ruby Falls', 'Chattanooga', 'A 145-foot waterfall inside a mountain, found by accident in 1928.', [-85.34, 35.02]],
        ['Jigglypuff', ['Normal', 'Fairy'], 'The honky-tonks', 'Lower Broadway, Nashville', 'Live music from 10 a.m. Locals leave it to the bachelorette parties.', [-86.78, 36.16]],
      ],
    },
    {
      file: '05-wisconsin',
      state: 'Wisconsin',
      capital: 'Madison', joined: 1848, order: 30,
      tell: '“Where’s the bubbler?”',
      bg: '#F4C430', deep: '#1F2A10',
      team: [
        ['Articuno', ['Ice', 'Flying'], 'The ice caves', 'Apostle Islands, Bayfield', 'Some winters Lake Superior freezes hard enough to walk out to them.', [-90.82, 46.81]],
        ['Dedenne', ['Electric', 'Fairy'], 'Fresh cheese curds', 'Ellsworth', 'They squeak against your teeth. If they don’t, they’re a day old.', [-92.49, 44.73]],
        ['Girafarig', ['Normal', 'Psychic'], 'House on the Rock', 'Spring Green', 'The world’s biggest carousel has 269 animals. Not one is a horse.', [-90.13, 43.1]],
        ['Hawlucha', ['Fighting', 'Flying'], 'The Lambeau Leap', 'Green Bay', 'The only NFL team owned by its fans. The ticket wait is decades long.', [-88.06, 44.5]],
        ['Rhydon', ['Ground', 'Rock'], 'The Hodag', 'Rhinelander', 'A horned swamp beast “caught” in 1893. A hoax, and now the school mascot.', [-89.41, 45.64]],
        ['Dodrio', ['Normal', 'Flying'], 'The Racing Sausages', 'Milwaukee', 'Brat, Polish, Italian, Hot Dog and Chorizo race at every Brewers home game.', [-87.97, 43.03]],
      ],
    },
    {
      file: '06-arizona',
      state: 'Arizona',
      capital: 'Phoenix', joined: 1912, order: 48,
      tell: '“We don’t change our clocks.”',
      bg: '#E8623A', deep: '#2E0E08',
      team: [
        ['Deoxys', ['Psychic'], 'Meteor Crater', 'Winslow', 'Nearly a mile across. Apollo astronauts trained in the bottom of it.', [-111.02, 35.03]],
        ['Corviknight', ['Flying', 'Steel'], 'London Bridge', 'Lake Havasu City', 'The real one. Bought in 1968 and shipped over in 10,276 numbered blocks.', [-114.35, 34.47]],
        ['Inteleon', ['Water'], 'The O.K. Corral', 'Tombstone', 'The gunfight lasted 30 seconds. They’ve reenacted it daily ever since.', [-110.07, 31.71]],
        ['Tepig', ['Fire'], 'The Sonoran dog', 'Tucson', 'Wrapped in bacon, with beans, in a soft roll. Tucson is a UNESCO food city.', [-110.97, 32.22]],
        ['Sandaconda', ['Ground'], 'Antelope Canyon', 'Page', 'Sandstone carved by flash floods on Navajo land. Guides know every photo spot.', [-111.37, 36.86]],
        ['Flygon', ['Ground', 'Dragon'], 'Haboobs', 'Phoenix', 'A mile-high wall of dust that rolls over the city every summer.', [-112.07, 33.45]],
      ],
    },
    {
      file: '07-south-carolina',
      state: 'South Carolina',
      capital: 'Columbia', joined: 1788, order: 8,
      tell: '“Mustard or vinegar?”',
      bg: '#4FB0C6', deep: '#08242E',
      team: [
        ['Moltres', ['Fire', 'Flying'], 'The Carolina Reaper', 'Fort Mill', 'The world’s hottest pepper for ten years was bred in a greenhouse here.', [-80.94, 35.01]],
        ['Bounsweet', ['Grass'], 'The Peachoid', 'Gaffney', 'A 135-foot peach on I-85. This state grows more peaches than Georgia.', [-81.65, 35.07]],
        ['Torterra', ['Grass', 'Ground'], 'The Angel Oak', 'Johns Island', 'A live oak at least 400 years old. Its shade covers 17,000 square feet.', [-80.08, 32.72]],
        ['Ludicolo', ['Water', 'Grass'], 'South of the Border', 'Dillon', 'Billboards for a hundred miles of I-95, then a 200-foot sombrero.', [-79.37, 34.5]],
        ['Kecleon', ['Normal'], 'The Lizard Man', 'Bishopville', 'Seven feet tall with red eyes, first reported in 1988. Lee County sells the shirts.', [-80.25, 34.22]],
        ['Kirlia', ['Psychic', 'Fairy'], 'The Shag', 'North Myrtle Beach', 'The state dance, born in the Ocean Drive beach clubs in the 1940s.', [-78.68, 33.82]],
      ],
    },
    {
      file: '08-montana',
      state: 'Montana',
      capital: 'Helena', joined: 1889, order: 41,
      tell: '“406.” The whole state, one area code.',
      bg: '#58B8A4', deep: '#082721',
      team: [
        ['Kyurem', ['Dragon', 'Ice'], 'Rogers Pass', 'Lincoln', 'It hit 70 below in 1954. Still the coldest ever recorded in the lower 48.', [-112.37, 47.08]],
        ['Cherubi', ['Grass'], 'Huckleberry everything', 'Hungry Horse', 'Shakes, pie, jam. They can’t be farmed, so somebody picked each one.', [-114.06, 48.39]],
        ['Tyrantrum', ['Rock', 'Dragon'], 'Hell Creek', 'Jordan', 'The first T. rex ever found came out of these badlands in 1902.', [-106.91, 47.32]],
        ['Primarina', ['Water', 'Fairy'], 'The Sip ’n Dip', 'Great Falls', 'A tiki bar where mermaids swim behind the glass. Open since 1962.', [-111.3, 47.5]],
        ['Lapras', ['Water', 'Ice'], 'The Flathead Lake Monster', 'Polson', 'Sightings since 1889 in the biggest freshwater lake in the West.', [-114.16, 47.69]],
        ['Cyclizar', ['Dragon', 'Normal'], 'Evel Knievel', 'Butte', 'Butte’s own. He broke 433 bones, and the town throws him a festival.', [-112.53, 46.0]],
      ],
    },
    {
      file: '09-kansas',
      state: 'Kansas',
      capital: 'Topeka', joined: 1861, order: 34,
      tell: '“It’s the Ar-KAN-zas River.”',
      bg: '#F2C14E', deep: '#12233F',
      team: [
        ['Kyogre', ['Water'], 'The inland sea', 'Monument Rocks', 'Kansas was ocean floor. The 70-foot chalk towers are full of sea monsters.', [-100.76, 38.79]],
        ['Arcanine', ['Fire'], 'Boot Hill', 'Dodge City', '“Get out of Dodge” means this Dodge. Wyatt Earp was the law here.', [-100.02, 37.75]],
        ['Skwovet', ['Normal'], 'The first Pizza Hut', 'Wichita', 'Two brothers borrowed $600 from their mom in 1958. The hut is still on campus.', [-97.29, 37.72]],
        ['Rapidash', ['Fire'], 'The Flint Hills', 'Strong City', 'The last big tallgrass prairie. They set it on fire every spring, on purpose.', [-96.56, 38.43]],
        ['Nosepass', ['Rock'], 'Dead center', 'Lebanon', 'The exact middle of the lower 48 is a stone marker and a tiny chapel.', [-98.58, 39.83]],
        ['Ambipom', ['Normal'], 'Allen Fieldhouse', 'Lawrence', 'The man who invented basketball coached here. He had a losing record.', [-95.25, 38.95]],
      ],
    },
    {
      file: '10-connecticut',
      state: 'Connecticut',
      capital: 'Hartford', joined: 1788, order: 5,
      tell: '“Pepe’s or Sally’s?”',
      bg: '#7C9CF5', deep: '#0E1838',
      team: [
        ['Celebi', ['Psychic', 'Grass'], 'The Charter Oak', 'Hartford', 'In 1687 they hid the colony’s charter from the king inside a tree.', [-72.67, 41.76]],
        ['Clamperl', ['Water'], 'White clam apizza', 'Wooster Street, New Haven', 'Say “ah-BEETS.” Coal-fired since 1925, and the line is part of it.', [-72.92, 41.3]],
        ['Banette', ['Ghost'], 'Annabelle', 'Monroe', 'The real doll is a Raggedy Ann, locked in a glass case.', [-73.21, 41.33]],
        ['Rotom', ['Electric', 'Ghost'], 'ESPN', 'Bristol', 'SportsCenter comes from a town of 60,000 because land was cheap in 1979.', [-72.95, 41.67]],
        ['Zoroark', ['Dark'], 'Gillette Castle', 'East Haddam', 'Built by the actor who played Sherlock Holmes, with 47 trick doors.', [-72.43, 41.42]],
        ['Lanturn', ['Water', 'Electric'], 'The Submarine Capital', 'Groton', 'The first nuclear submarine was built here. So are the newest ones.', [-72.08, 41.39]],
      ],
    },
    {
      file: '11-alaska',
      state: 'Alaska',
      capital: 'Juneau', joined: 1959, order: 49,
      tell: '“I’m headed Outside.” (the lower 48)',
      bg: '#6FD3E3', deep: '#07222E',
      team: [
        ['Zacian', ['Fairy'], 'The Iditarod', 'Nome', 'About 1,000 miles by dog team. The last finisher gets a red lantern.', [-165.4, 64.5]],
        ['Abomasnow', ['Grass', 'Ice'], 'Denali', 'Talkeetna', '20,310 feet. Only about one visitor in three ever sees the top.', [-151.0, 63.07]],
        ['Bewear', ['Normal', 'Fighting'], 'Fat Bear Week', 'Katmai', 'Every October the internet votes on which bear got the fattest.', [-155.78, 58.55]],
        ['Delibird', ['Ice', 'Flying'], 'North Pole', 'North Pole, Alaska', 'A real town near Fairbanks. Letters to Santa get answered from here.', [-147.35, 64.75]],
        ['Umbreon', ['Dark'], 'Polar night', 'Utqiaġvik', 'The sun sets in November and stays gone for about 65 days.', [-156.79, 71.29]],
        ['Xatu', ['Psychic', 'Flying'], 'Totem poles', 'Ketchikan', 'More standing totem poles than anywhere else on Earth.', [-131.65, 55.34]],
      ],
    },
  ],

  closing: {
    file: '12-closing',
    headline: 'Did I get your state right?',
    sub: 'Tell me what a local would add. 30 states to go.',
  },
};
