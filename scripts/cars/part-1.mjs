// Car Make Part 1: ten car makes, a team of six for each.
//
// Every slide is the view from the driver's seat of that make: the name
// on a banner across the top of the windshield, a scene through the glass
// (`scene`, one of the drawings in scripts/templates/cars/scenes.mjs), and
// the team as six gauges on the dash, with a trip computer underneath.
//
// A team member is [name, [types], reason] and the legendary or mythical
// shown as the limited edition adds `true` as a fourth item (one a team).
// The reason sits under the name on its gauge: keep it under about 45
// letters so it stays within three short lines. Reasons are things that
// are true about the make or how its drivers are known, told fondly.
//
// A make's colors: `bg` is its banner (and its color on the website), `ink`
// the banner's lettering, `glow` the gauge lighting, `dash` the dashboard.
// `trip` is the trip computer's joke: [label, big readout, line under it],
// and `lights` the warning lights that are on (engine, oil, battery, tire,
// fuel).
//
// Slides are written to slides/cars-part-1/. The design is
// scripts/templates/cars.mjs and slides/cars.css.

export default {
  title: 'Your car’s Pokémon team',

  // Made but not on TikTok yet. Remove this line once it is posted.
  unposted: true,

  // No makes named here: people should swipe to find theirs.
  tiktok: {
    title: 'Your Pokémon team based on the car you drive, Part 1',
    description: `Every car make gets a team of six, and every pick has a reason. Is your car in here? Swipe to find out what you are really driving.

Not in here? Comment what you drive. The next part comes from the comments, so follow to catch yours.`,
  },

  // Revavroom (an engine on wheels) is only the mascot and is on no team.
  cover: {
    file: '01-cover',
    pokemon: 'Revavroom',
    lines: ['Your Pokémon team', 'based on the', 'car', 'you drive'],
    hook: 'Is your car in here?',
    ask: 'Comment what you drive and follow. It could be in Part 2.',
  },

  // On every make's slide, in the trip computer.
  cta: 'Comment your car for Part 2',

  slides: [
    {
      file: '02-toyota',
      name: 'Toyota',
      scene: 'toyota',
      bg: '#D4102A', ink: '#FFFFFF', glow: '#F4F7FF', dash: '#B49B74',
      trip: ['Odometer', '312,847 mi', 'Original everything.'],
      lights: [],
      // Bidoof is plain and everywhere like a beige Camry, Slowpoke is the Prius holding up the left lane, Mudsdale hauls heavy loads through mud like a Tacoma, Shuckle hides in its shell and outlasts everything, Registeel is a body of metal nothing can scratch, and Latios outruns a jet like the Supra everyone points at.
      team: [
        ['Bidoof', ['Normal'], 'The beige Camry. Plain and absolutely everywhere.'],
        ['Slowpoke', ['Water', 'Psychic'], 'The Prius doing 55 in the left lane.'],
        ['Mudsdale', ['Ground'], 'The Tacoma. Hauls anything through mud.'],
        ['Shuckle', ['Bug', 'Rock'], '300,000 miles and it is not even tired.'],
        ['Registeel', ['Steel'], 'Cannot be killed. Ask any mechanic.'],
        ['Latios', ['Dragon', 'Psychic'], 'The Supra. Faster than a jet, and everyone points.', true],
      ],
    },
    {
      file: '03-honda',
      name: 'Honda',
      scene: 'honda',
      bg: '#F3F3F1', ink: '#D5152B', glow: '#FF3355', dash: '#1D1E24',
      trip: ['Tachometer', '8,200 rpm', 'Still in second gear.'],
      lights: ['engine'],
      // Charmander is a starter like the Civic everybody had first, Toxtricity is a loud punk like a Civic exhaust at night, Kangaskhan always has a kid on board like the Odyssey, Scizor is red with wings like the Type R, Lapras ferries people safely like the CR-V, and Zeraora moves like lightning the moment VTEC comes on.
      team: [
        ['Charmander', ['Fire'], 'The Civic. Everybody’s starter car.'],
        ['Toxtricity', ['Electric', 'Poison'], 'That Civic exhaust you hear at 2 a.m.'],
        ['Kangaskhan', ['Normal'], 'The Odyssey. Always a kid on board.'],
        ['Scizor', ['Bug', 'Steel'], 'The red Type R with the huge wing.'],
        ['Lapras', ['Water', 'Ice'], 'The CR-V. Gets everyone there safely.'],
        ['Zeraora', ['Electric'], 'VTEC just kicked in.', true],
      ],
    },
    {
      file: '04-ford',
      name: 'Ford',
      scene: 'ford',
      bg: '#0E3A8C', ink: '#FFFFFF', glow: '#6FD3FF', dash: '#4C515A',
      trip: ['Payload today', '0 lb', 'The bed is still spotless.'],
      lights: ['fuel'],
      // Tauros is the Ford Taurus by name, Rapidash is a wild horse like the Mustang, Slaking is hugely strong and never uses it like a truck that tows nothing, Tyrantrum is a dinosaur like the Raptor, Growlithe is the police dog for the Explorer in the mirror, and Raikou is the thunder beast for the F-150 Lightning.
      team: [
        ['Tauros', ['Normal'], 'The Ford Taurus. It had to be.'],
        ['Rapidash', ['Fire'], 'The Mustang. Keep it away from crowds.'],
        ['Slaking', ['Normal'], 'Can tow 13,000 pounds. Never has.'],
        ['Tyrantrum', ['Rock', 'Dragon'], 'The Raptor. Bigger than it needs to be.'],
        ['Growlithe', ['Fire'], 'That Explorer in your mirror is a cop.'],
        ['Raikou', ['Electric'], 'The F-150 Lightning, obviously.', true],
      ],
    },
    {
      file: '05-tesla',
      name: 'Tesla',
      scene: 'tesla',
      bg: '#C7CBD1', ink: '#17181C', glow: '#8FA0FF', dash: '#E6E3DD',
      trip: ['Battery', '9%', 'Next charger: 31 miles.'],
      lights: ['battery'],
      // Porygon is made of a few flat polygons like the Cybertruck, Rotom lives inside electronics like the giant touchscreen, Abra sleeps 18 hours a day and still gets around, Skarmory has steel wings like the Model X doors, Jolteon is gone in a flash, and Miraidon is an electric ride from the future.
      team: [
        ['Porygon', ['Normal'], 'The Cybertruck. Very low polygon count.'],
        ['Rotom', ['Electric', 'Ghost'], 'Lives in the giant touchscreen.'],
        ['Abra', ['Psychic'], 'Asleep 18 hours a day. Autopilot is on.'],
        ['Skarmory', ['Steel', 'Flying'], 'The Model X with the wing doors.'],
        ['Jolteon', ['Electric'], 'Zero to 60 before you can blink.'],
        ['Miraidon', ['Electric', 'Dragon'], 'An electric ride from the future.', true],
      ],
    },
    {
      file: '06-jeep',
      name: 'Jeep',
      scene: 'jeep',
      bg: '#4B5320', ink: '#F4E9B8', glow: '#FF9A3C', dash: '#474D33',
      trip: ['Ducks on dash', '14', 'And counting.'],
      lights: ['engine', 'tire'],
      // Psyduck is the rubber duck on every Jeep's dash, Quagsire lives happily in mud, Gogoat carries riders straight up mountains, Primeape is always furious like the angry eyes grille, Lampent is a light that never goes out like the check engine light, and Terrakion charges through boulders like a Rubicon.
      team: [
        ['Psyduck', ['Water'], 'Duck, duck, Jeep.'],
        ['Quagsire', ['Water', 'Ground'], 'Covered in mud and proud of it.'],
        ['Gogoat', ['Grass'], 'Goes straight up the mountain.'],
        ['Primeape', ['Fighting'], 'The angry eyes grille.'],
        ['Lampent', ['Ghost', 'Fire'], 'The check engine light. It stays on.'],
        ['Terrakion', ['Rock', 'Fighting'], 'The Rubicon. Drives straight over boulders.', true],
      ],
    },
    {
      file: '07-subaru',
      name: 'Subaru',
      scene: 'subaru',
      bg: '#0D47A1', ink: '#F5C542', glow: '#5BE39A', dash: '#27303B',
      trip: ['Dogs on board', '2', 'Nose prints on every window.'],
      lights: ['tire'],
      // Stoutland is the big shaggy dog in the back, Mamoswine plows through snow like all-wheel drive, Koffing is the cloud around every WRX, Sawsbuck lives in the woods where every Outback is parked, Smeargle marks everything it owns like a bumper full of stickers, and Jirachi is a star because Subaru is the Japanese name of the Pleiades star cluster.
      team: [
        ['Stoutland', ['Normal'], 'The big dog riding in the back.'],
        ['Mamoswine', ['Ice', 'Ground'], 'First one up the hill when it snows.'],
        ['Koffing', ['Poison'], 'The cloud around every WRX.'],
        ['Sawsbuck', ['Normal', 'Grass'], 'Parked at the trailhead by sunrise.'],
        ['Smeargle', ['Normal'], 'A sticker from every national park.'],
        ['Jirachi', ['Steel', 'Psychic'], 'Subaru is named after a star cluster.', true],
      ],
    },
    {
      file: '08-bmw',
      name: 'BMW',
      scene: 'bmw',
      bg: '#0E0F12', ink: '#FFFFFF', glow: '#FF5A2A', dash: '#7B4B2A',
      trip: ['Turn signals used', '0', 'Lifetime total.'],
      lights: ['engine', 'oil'],
      // Zigzagoon only moves in zigzags, Gengar appears right behind you, Sharpedo is the bully of the sea at 75 mph, Gholdengo is a body of a thousand coins like the repair bill, Snorlax blocks the road like a car across two spots, and Mewtwo was engineered to be the ultimate.
      team: [
        ['Zigzagoon', ['Normal'], 'Zigzags across lanes. No signal.'],
        ['Gengar', ['Ghost', 'Poison'], 'Suddenly right on your bumper.'],
        ['Sharpedo', ['Water', 'Dark'], 'The M3. Does 75 and wants you to move.'],
        ['Gholdengo', ['Steel', 'Ghost'], 'The repair bill, paid in coins.'],
        ['Snorlax', ['Normal'], 'Parked across two spots.'],
        ['Mewtwo', ['Psychic'], 'Engineered to be the ultimate machine.', true],
      ],
    },
    {
      file: '09-chevrolet',
      name: 'Chevrolet',
      scene: 'chevrolet',
      bg: '#D2A02A', ink: '#1B1610', glow: '#3FD6E0', dash: '#3A2E22',
      trip: ['Average mpg', '13.9', 'Downhill, with a tailwind.'],
      lights: ['fuel'],
      // Mantine is a ray like the Corvette Stingray, Golem is the old truck slogan "Like a Rock", Beedrill is yellow and black like the striped Camaro, Wailord is the biggest thing around like the Suburban, Ditto could be anything like a rental Malibu, and Silvally sounds like Silverado.
      team: [
        ['Mantine', ['Water', 'Flying'], 'The Corvette Stingray. It is right there.'],
        ['Golem', ['Rock', 'Ground'], 'Like a rock.'],
        ['Beedrill', ['Bug', 'Poison'], 'The yellow Camaro with black stripes.'],
        ['Wailord', ['Water'], 'The Suburban. Biggest thing on the road.'],
        ['Ditto', ['Normal'], 'The rental Malibu. Could be anyone’s.'],
        ['Silvally', ['Normal'], 'Silverado. Silvally. Close enough.', true],
      ],
    },
    {
      file: '10-dodge',
      name: 'Dodge',
      scene: 'dodge',
      bg: '#5B2A86', ink: '#FFFFFF', glow: '#A6E22E', dash: '#1C1722',
      trip: ['Rear tires', '4% left', 'Third set this year.'],
      lights: ['tire', 'fuel'],
      // Incineroar is a fire cat like the Hellcat, Exploud is the loudest thing around, Torkoal pours out smoke like a burnout, Guzzlord swallows everything like a V8 swallows gas, Machamp is pure muscle, and Giratina is the banished demon for the Demon, which the NHRA banned from its drag strips.
      team: [
        ['Incineroar', ['Fire', 'Dark'], 'The Hellcat. A cat straight from hell.'],
        ['Exploud', ['Normal'], 'You hear it from three blocks away.'],
        ['Torkoal', ['Fire'], 'Burnout smoke at every green light.'],
        ['Guzzlord', ['Dark', 'Dragon'], 'Eleven miles to the gallon.'],
        ['Machamp', ['Fighting'], 'American muscle. All of it.'],
        ['Giratina', ['Ghost', 'Dragon'], 'The Demon. Banished from the drag strip.', true],
      ],
    },
    {
      file: '11-nissan',
      name: 'Nissan',
      scene: 'nissan',
      bg: '#5A5F66', ink: '#FFFFFF', glow: '#FFB300', dash: '#34373C',
      trip: ['Current speed', '104 mph', 'On the spare. No front bumper.'],
      lights: ['engine', 'oil', 'battery', 'tire', 'fuel'],
      // Tyranitar looks like Godzilla, the GT-R's nickname; Mimikyu is patched together and still out there, Donphan rolls like a tire, Ninjask is too fast to see, Wobbuffet takes every hit and stays up, and Zygarde is shaped like the Z.
      team: [
        ['Tyranitar', ['Rock', 'Dark'], 'The GT-R. They call it Godzilla.'],
        ['Mimikyu', ['Ghost', 'Fairy'], 'The Altima. Held together with tape.'],
        ['Donphan', ['Ground'], 'Doing 90 on the donut spare.'],
        ['Ninjask', ['Bug', 'Flying'], 'Weaving through traffic, too fast to see.'],
        ['Wobbuffet', ['Psychic'], 'Takes every hit and keeps going.'],
        ['Zygarde', ['Dragon', 'Ground'], 'The Nissan Z. Look at the shape.', true],
      ],
    },
  ],

  closing: {
    file: '12-closing',
    headline: 'Did we miss your car?',
    sub: 'Comment what you drive. The next part comes from the comments.',
    follow: 'Follow for Part 2',
  },
};
