// US states, Round 2, Part 3 of 5: Florida, Illinois, Washington, Missouri,
// Kentucky, New Mexico, Vermont, Nebraska, Mississippi and Hawaii. Every
// pick is about one real place and is pinned there on the state's map. See
// part-1.mjs for how a state is laid out.
// Slides are written to slides/states-round-2-part-3/.

export default {
  // Made, not posted yet: take this line out (and freeze the part) once
  // it's on TikTok.
  unposted: true,

  title: 'Your state’s Pokémon team, Round 2',

  // No states named here: people should swipe to find theirs.
  tiktok: {
    title: "Your state's Pokémon team, Round 2 (Part 3)",
    description: `Round 2, Part 3: ten more states, every Pokémon pinned to a real place in your state for a reason only locals know. Is yours in here? Swipe to find out.

From one of these states? Tell me what I missed. Not in yet? Follow, 20 more are coming.`,
  },

  // Rayquaza, the third generation's legend, for the third part.
  cover: {
    file: '01-cover',
    pokemon: 'Rayquaza',
    lines: ['Your state’s', 'Pokémon team'],
    promise: 'Every pick is pinned to a real place only locals know.',
    ask: 'Halfway there. Is your state here?',
  },

  states: [
    {
      file: '02-florida',
      state: 'Florida',
      capital: 'Tallahassee', joined: 1845, order: 27,
      tell: '“Pub subs are on sale.”',
      bg: '#FF7A59', deep: '#06283A',
      team: [
        ['Lunala', ['Psychic', 'Ghost'], 'Pad 39A', 'Kennedy Space Center', 'Apollo 11 left for the moon from this launch pad. It’s still in use.', [-80.6, 28.61]],
        ['Torchic', ['Fire'], 'The Pub Sub', 'Publix HQ, Lakeland', 'A chicken tender sub from a grocery store deli. People text each other when it’s on sale.', [-81.95, 28.04]],
        ['Vaporeon', ['Water'], 'The mermaids', 'Weeki Wachee', 'Live mermaid shows in a natural spring since 1947. It’s a state park.', [-82.57, 28.52]],
        ['Dewgong', ['Water', 'Ice'], 'Manatee season', 'Blue Spring, Orange City', 'Hundreds of manatees crowd into the 72-degree spring every winter.', [-81.34, 28.94]],
        ['Skitty', ['Normal'], 'Hemingway’s cats', 'Key West', 'About 60 cats live at his house. Half of them have six toes.', [-81.8, 24.55]],
        ['Magikarp', ['Water'], 'The Mullet Toss', 'Perdido Key', 'Every April people throw a dead fish over the state line into Alabama.', [-87.52, 30.28]],
      ],
    },
    {
      file: '03-illinois',
      state: 'Illinois',
      capital: 'Springfield', joined: 1818, order: 21,
      tell: '“No ketchup.”',
      bg: '#F25F5C', deep: '#0E1F3D',
      team: [
        ['Latios', ['Dragon', 'Psychic'], 'Superman’s hometown', 'Metropolis', 'The official home of Superman, with a 15-foot statue on the square.', [-88.73, 37.15]],
        ['Wobbuffet', ['Psychic'], 'Malört', 'Chicago', 'Tastes like grapefruit and regret. Every visitor gets handed one shot.', [-87.65, 41.9]],
        ['Mudbray', ['Ground'], 'The Horseshoe', 'Springfield', 'Toast, a burger patty and a pile of fries, all buried in cheese sauce.', [-89.65, 39.8]],
        ['Pikachu', ['Electric'], 'The Catsup Bottle', 'Collinsville', 'A 170-foot water tower shaped like a bottle of catsup. Chicago is not amused.', [-89.98, 38.66]],
        ['Golurk', ['Ground', 'Ghost'], 'The Gemini Giant', 'Wilmington', 'A 30-foot fiberglass spaceman holding a rocket on Route 66.', [-88.15, 41.31]],
        ['Gourgeist', ['Ghost', 'Grass'], 'The pumpkin capital', 'Morton', 'Most of the world’s canned pumpkin comes from around this one town.', [-89.46, 40.61]],
      ],
    },
    {
      file: '04-washington',
      state: 'Washington',
      capital: 'Olympia', joined: 1889, order: 42,
      tell: '“The mountain’s out today.”',
      bg: '#3DBE8B', deep: '#07261D',
      team: [
        ['Zapdos', ['Electric', 'Flying'], 'Grand Coulee Dam', 'Grand Coulee', 'Almost a mile wide, and the biggest power plant in the country.', [-118.98, 47.96]],
        ['Ditto', ['Normal'], 'The Gum Wall', 'Post Alley, Seattle', 'An alley covered in chewed gum. Cleaned once, in 2015. It came back.', [-122.34, 47.61]],
        ['Drifloon', ['Ghost', 'Flying'], 'D.B. Cooper', 'Ariel', 'Jumped from a 727 in 1971 with $200,000. Ariel still throws him a party.', [-122.49, 45.96]],
        ['Crobat', ['Poison', 'Flying'], 'Twilight', 'Forks', 'One of the rainiest towns in America, picked for the books off a web search.', [-124.39, 47.95]],
        ['Cloyster', ['Water', 'Ice'], 'Geoducks', 'Olympia', 'Say “gooey-duck.” A three-foot clam, and a college mascot.', [-122.9, 47.04]],
        ['Hoppip', ['Grass', 'Flying'], 'Hops', 'Yakima Valley', 'About three quarters of America’s hops grow here. Your IPA started in Yakima.', [-120.51, 46.6]],
      ],
    },
    {
      file: '05-missouri',
      state: 'Missouri',
      capital: 'Jefferson City', joined: 1821, order: 24,
      tell: '“Is the ravioli toasted?”',
      bg: '#C9A227', deep: '#1F1608',
      team: [
        ['Groudon', ['Ground'], 'The New Madrid quakes', 'New Madrid', 'In 1812 they rang church bells in Boston and ran the Mississippi backward.', [-89.53, 36.59]],
        ['Fuecoco', ['Fire'], 'Toasted ravioli', 'The Hill, St. Louis', 'Dropped in a fryer by accident in the 1940s. Now it’s on every menu.', [-90.28, 38.62]],
        ['Grafaiai', ['Poison', 'Normal'], 'Tom Sawyer’s fence', 'Hannibal', 'Kids race to whitewash it every July. Twain grew up two doors down.', [-91.36, 39.71]],
        ['Kricketune', ['Bug'], 'The Strip', 'Branson', 'An Ozark town of 12,000 that claims more theater seats than Broadway.', [-93.22, 36.64]],
        ['Mudsdale', ['Ground'], 'The Clydesdales', 'Warm Springs Ranch, Boonville', 'Budweiser’s horses are born on this ranch. A grown one weighs a ton.', [-92.74, 38.97]],
        ['Blastoise', ['Water'], 'City of Fountains', 'Kansas City', 'More fountains than any city but Rome, or so Kansas City says.', [-94.58, 39.1]],
      ],
    },
    {
      file: '06-kentucky',
      state: 'Kentucky',
      capital: 'Frankfort', joined: 1792, order: 15,
      tell: '“It’s LOO-uh-vul.”',
      bg: '#4A90E2', deep: '#0A1C3A',
      team: [
        ['Cresselia', ['Psychic'], 'The moonbow', 'Cumberland Falls', 'A rainbow made by moonlight. It shows up here on schedule, every full moon.', [-84.34, 36.84]],
        ['Shuckle', ['Bug', 'Rock'], 'Bourbon barrels', 'Bardstown', 'There are more than two barrels aging here for every Kentuckian.', [-85.47, 37.81]],
        ['Dugtrio', ['Ground'], 'The Corvette sinkhole', 'Bowling Green', 'In 2014 the museum floor opened up and swallowed eight Corvettes.', [-86.37, 37.0]],
        ['Timburr', ['Fighting'], 'The Big Bat', 'Louisville', 'A 120-foot baseball bat leans on the Slugger factory downtown.', [-85.76, 38.26]],
        ['Zangoose', ['Normal'], 'Hatfields and McCoys', 'Pikeville', 'The feud ran along the Tug Fork for decades. The truce was signed in 2003.', [-82.52, 37.48]],
        ['Elgyem', ['Psychic'], 'The Kelly goblins', 'Hopkinsville', 'A farm family reported little silver men in 1955. “Little green men” starts here.', [-87.49, 36.87]],
      ],
    },
    {
      file: '07-new-mexico',
      state: 'New Mexico',
      capital: 'Santa Fe', joined: 1912, order: 47,
      tell: '“Red or green?” “Christmas.”',
      bg: '#F2C94C', deep: '#2E0F0F',
      team: [
        ['Kubfu', ['Fighting'], 'Smokey Bear', 'Capitan', 'The real one was a cub pulled from a 1950 wildfire here. He’s buried in town.', [-105.57, 33.55]],
        ['Chandelure', ['Ghost', 'Fire'], 'Zozobra', 'Santa Fe', 'A 50-foot puppet stuffed with everyone’s written worries, burned every year since 1924.', [-105.94, 35.69]],
        ['Magnezone', ['Electric', 'Steel'], 'The Very Large Array', 'Magdalena', '27 radio dishes on railroad tracks across the plains. Yes, from Contact.', [-107.62, 34.08]],
        ['Aerodactyl', ['Rock', 'Flying'], 'Shiprock', 'Navajo Nation', 'Tsé Bitʼaʼí, the rock with wings. It stands 1,583 feet above the desert.', [-108.84, 36.69]],
        ['Chatot', ['Normal', 'Flying'], 'Truth or Consequences', 'T or C', 'The town renamed itself after a radio game show in 1950 to win a broadcast.', [-107.25, 33.13]],
        ['Azumarill', ['Water', 'Fairy'], 'The Blue Hole', 'Santa Rosa', 'An 80-foot-deep spring in the desert, 62 degrees all year. People scuba here.', [-104.67, 34.94]],
      ],
    },
    {
      file: '08-vermont',
      state: 'Vermont',
      capital: 'Montpelier', joined: 1791, order: 14,
      tell: '“Jeezum Crow.”',
      bg: '#5CB85C', deep: '#0B2613',
      team: [
        ['Regice', ['Ice'], 'Snowflake Bentley', 'Jericho', 'A farmer here took the first photo of a snowflake in 1885. Then 5,000 more.', [-72.99, 44.5]],
        ['Dragonair', ['Dragon'], 'Champ', 'Burlington', 'The lake monster is protected by law. The baseball team is named after it.', [-73.25, 44.47]],
        ['Vanillish', ['Ice'], 'Maple creemees', 'Waitsfield', 'Never call it soft serve. It’s a creemee, and it’s maple.', [-72.83, 44.19]],
        ['Gigalith', ['Rock'], 'Rock of Ages', 'Barre', 'One of the biggest granite quarries on Earth. The town cemetery is its gallery.', [-72.49, 44.16]],
        ['Yamper', ['Electric'], 'Dog Mountain', 'St. Johnsbury', 'A chapel for dogs. The walls are covered in notes to pets people miss.', [-71.99, 44.44]],
        ['Litwick', ['Ghost', 'Fire'], 'The Coolidge homestead', 'Plymouth Notch', 'He was sworn in as president here at 2:47 a.m., by his dad, by lamplight.', [-72.72, 43.53]],
      ],
    },
    {
      file: '09-nebraska',
      state: 'Nebraska',
      capital: 'Lincoln', joined: 1867, order: 37,
      tell: '“Chili comes with a cinnamon roll.”',
      bg: '#E4572E', deep: '#2A0D08',
      team: [
        ['Shaymin', ['Grass'], 'Arbor Day', 'Nebraska City', 'Invented here in 1872. They planted about a million trees the first day.', [-95.86, 40.68]],
        ['Stonjourner', ['Rock'], 'Carhenge', 'Alliance', 'Stonehenge, rebuilt from 39 old cars painted gray, in a field.', [-102.86, 42.14]],
        ['Dachsbun', ['Fairy'], 'The Runza', 'Lincoln', 'Beef and cabbage baked in a bread pocket. Sold at every Husker game.', [-96.7, 40.82]],
        ['Persian', ['Normal'], 'Warren Buffett’s house', 'Omaha', 'One of the richest men alive still lives in the house he bought for $31,500.', [-95.99, 41.26]],
        ['Rhyhorn', ['Ground', 'Rock'], 'Ashfall Fossil Beds', 'Royal', 'Rhinos still lying where volcanic ash buried them 12 million years ago.', [-98.15, 42.42]],
        ['Klinklang', ['Steel'], 'Bailey Yard', 'North Platte', 'The biggest rail yard in the world. Thousands of cars roll through a day.', [-100.82, 41.14]],
      ],
    },
    {
      file: '10-mississippi',
      state: 'Mississippi',
      capital: 'Jackson', joined: 1817, order: 20,
      tell: '“Comeback sauce on the side.”',
      bg: '#6C8EF2', deep: '#0C1836',
      team: [
        ['Darkrai', ['Dark'], 'The Crossroads', 'Clarksdale', 'Highways 61 and 49, where Robert Johnson is said to have traded his soul for the blues.', [-90.57, 34.2]],
        ['Toxtricity', ['Electric', 'Poison'], 'Elvis’s birthplace', 'Tupelo', 'A two-room house his dad built for $180. It’s still standing.', [-88.7, 34.26]],
        ['Teddiursa', ['Normal'], 'The first teddy bear', 'Onward', 'In 1902 Roosevelt refused to shoot a tied-up bear near here. A toymaker heard.', [-90.93, 32.72]],
        ['Clauncher', ['Water'], 'Blessing of the Fleet', 'Biloxi', 'Every spring a priest blesses the shrimp boats as they parade past.', [-88.89, 30.39]],
        ['Capsakid', ['Grass'], 'Delta hot tamales', 'Greenville', 'Wrapped in corn husks and simmered, not steamed. Greenville has a festival.', [-91.06, 33.41]],
        ['Gardevoir', ['Psychic', 'Fairy'], 'The Grove', 'Oxford', 'Ten acres of tailgate tents with chandeliers. They may lose the game, never the party.', [-89.53, 34.36]],
      ],
    },
    {
      file: '11-hawaii',
      state: 'Hawaii',
      capital: 'Honolulu', joined: 1959, order: 50,
      tell: '“Mauka or makai?”',
      bg: '#2EC4B6', deep: '#06262E',
      team: [
        ['Solgaleo', ['Psychic', 'Steel'], 'Haleakalā', 'Maui', 'The House of the Sun. You need a reservation now to watch it rise.', [-156.25, 20.71]],
        ['Spoink', ['Psychic'], 'Spam musubi', 'Honolulu', 'Hawaii eats about seven million cans of Spam a year. Try the gas station ones.', [-157.86, 21.31]],
        ['Tinkatink', ['Fairy', 'Steel'], 'The Menehune Fishpond', 'Līhuʻe, Kauaʻi', 'Legend says the little people built its 900-foot wall in a single night.', [-159.37, 21.95]],
        ['Minior', ['Rock', 'Flying'], 'Mauna Kea', 'Hawaiʻi Island', 'Thirteen telescopes above the clouds. It snows up there.', [-155.47, 19.82]],
        ['Vanillite', ['Ice'], 'Shave ice', 'Haleʻiwa', 'Not “shaved.” Not a snow cone. Matsumoto’s has had a line since 1951.', [-158.1, 21.59]],
        ['Blaziken', ['Fire', 'Fighting'], 'The wild chickens', 'Kauaʻi', 'Thousands roam the island. Hurricane Iniki blew the coops open in 1992.', [-159.5, 22.08]],
      ],
    },
  ],

  closing: {
    file: '12-closing',
    headline: 'Did I get your state right?',
    sub: 'Tell me what a local would add. 20 states to go.',
  },
};
