// Music Genre Part 1: ten genres, a team of six for each.
//
// Every genre is a record and its team is the tracklist: the first three
// listed are side A (A1 to A3, the left column), the last three side B.
// A team member is [name, [types], reason] and the team's legendary or
// mythical adds 'legendary' or 'mythical' as a fourth item, which marks its
// track with that word. The
// reason sits under the name: keep it to two short lines (about 45
// letters), true to the Pokémon and knowing about the genre's fans.
//
// A genre has `name` (the album title on its slide and its label on the
// site), `look` (its lettering, colors and drawing: see LOOKS in
// scripts/templates/music.mjs, .g-<look> in slides/music.css and the
// drawings in scripts/templates/music/scenes.mjs), `tagline` (the line
// under the title) and `bg` (the color the website uses for it).
// The comment above each team says why its Pokémon were picked.

export default {
  title: 'Your music taste’s Pokémon team',

  // Made but not on TikTok yet. Remove this line once it is posted.
  unposted: true,

  // No genres named here: people should swipe to find theirs.
  tiktok: {
    title: 'Your Pokémon team based on your music taste, Part 1',
    description: `Every genre gets its own record, and the tracklist is your team of six. Is the music you listen to in here? Swipe to find your team.

Not in here? Comment your genre. The next part comes from the comments, so follow to catch yours.`,
  },

  // The cover shows ten blank sleeves in the ten colors, but no genre and
  // none of the Pokémon picked. Jigglypuff is only the mascot, on no team.
  cover: {
    file: '01-cover',
    pokemon: 'Jigglypuff',
    lines: ['Your Pokémon team', 'based on the', 'music', 'you listen to'],
    hook: 'Is your genre in here?',
    sub: 'Comment yours and follow. It could be in Part 2.',
  },

  slides: [
    {
      file: '02-country',
      name: 'Country',
      look: 'country',
      bg: '#FFC24B',
      tagline: 'Trucks, dogs, heartbreak and a cold one',
      // Mudsdale is a draft horse that hauls ten tons, Tauros is the rodeo bull, Stoutland is the loyal old dog, Kricketune's cry is played like a violin, Maractus is a cactus that dances in rhythm, and Glastrier is a horse made of ice.
      team: [
        ['Mudsdale', ['Ground'], 'Hauls more than your truck ever will'],
        ['Tauros', ['Normal'], 'Nobody lasts eight seconds on it'],
        ['Stoutland', ['Normal'], 'The good old dog in every other song'],
        ['Kricketune', ['Bug'], 'Plays the fiddle solo on the porch'],
        ['Maractus', ['Grass'], 'First one up for the line dance'],
        ['Glastrier', ['Ice'], 'A horse and a cold one, all in one', 'legendary'],
      ],
    },
    {
      file: '03-hip-hop',
      name: 'Hip-hop',
      look: 'hiphop',
      bg: '#E8342A',
      tagline: 'Bars, beats and bass that rattles the trunk',
      // Exploud is built like a speaker stack, Scrafty wears its skin like sagging pants, Gholdengo is made of a thousand gold coins, Grafaiai paints walls with its fingers, Hitmontop spins on its head, and Regieleki is the fastest Pokémon there is.
      team: [
        ['Exploud', ['Normal'], 'Bass you can hear two blocks away'],
        ['Scrafty', ['Dark', 'Fighting'], 'Has been sagging since day one'],
        ['Gholdengo', ['Steel', 'Ghost'], 'The chain is real gold, all of it'],
        ['Grafaiai', ['Poison', 'Normal'], 'Tagged every wall on the block'],
        ['Hitmontop', ['Fighting'], 'Headspins in the middle of the cypher'],
        ['Regieleki', ['Electric'], 'The fastest flow there is', 'legendary'],
      ],
    },
    {
      file: '04-pop',
      name: 'Pop',
      look: 'pop',
      bg: '#FF5FA8',
      tagline: 'You know every word and so does everyone',
      // Primarina is the diva whose singing is its whole act, Pikachu is the one everybody on earth knows, Sylveon is all ribbons and bows, Tsareena is a queen known for high kicks, Alcremie is pure sugar, and Meloetta sings and dances.
      team: [
        ['Primarina', ['Water', 'Fairy'], 'The main pop girl. Never misses a note'],
        ['Pikachu', ['Electric'], 'Everybody knows it. That is the point'],
        ['Sylveon', ['Fairy'], 'Ribbons, bows and a whole pink era'],
        ['Tsareena', ['Grass'], 'Lands the high kick in the choreo'],
        ['Alcremie', ['Fairy'], 'Pure sugar, and you love it anyway'],
        ['Meloetta', ['Normal', 'Psychic'], 'Sings and dances at the same time', 'mythical'],
      ],
    },
    {
      file: '05-metal',
      name: 'Metal',
      look: 'metal',
      bg: '#E01E2B',
      tagline: 'It is not noise. You just do not get it',
      // Toxtricity strums the organs on its chest like a guitar, Obstagoon screams with its tongue out, Aggron is made of and eats metal, Houndoom has the skull and horns, Bouffalant headbutts with a giant head of hair, and Giratina looks like an album cover.
      team: [
        ['Toxtricity', ['Electric', 'Poison'], 'Shreds the solo on its own chest'],
        ['Obstagoon', ['Dark', 'Normal'], 'Tongue out, screaming every word'],
        ['Aggron', ['Steel', 'Rock'], 'Heavy metal, literally. It eats iron'],
        ['Houndoom', ['Dark', 'Fire'], 'Skull, horns and fire. Horns up'],
        ['Bouffalant', ['Normal'], 'All that hair is for headbanging'],
        ['Giratina', ['Ghost', 'Dragon'], 'Walked straight off the album cover', 'legendary'],
      ],
    },
    {
      file: '06-indie',
      name: 'Indie',
      look: 'indie',
      bg: '#8FB39A',
      tagline: 'You liked them before they blew up',
      // Unown is the one nobody has heard of, Mimikyu made its own outfit from a rag, Decidueye wears a hood, Cubone cries at night, Klefki collects things it cannot use, and Jirachi wakes for one week every thousand years.
      team: [
        ['Unown', ['Psychic'], 'You probably have not heard of it'],
        ['Mimikyu', ['Ghost', 'Fairy'], 'Made the whole outfit by hand'],
        ['Decidueye', ['Grass', 'Ghost'], 'Hood up, headphones in, do not talk'],
        ['Cubone', ['Ground'], 'Only listens to the sad ones'],
        ['Klefki', ['Steel', 'Fairy'], 'Collects vinyl, owns no record player'],
        ['Jirachi', ['Steel', 'Psychic'], 'New album every thousand years', 'mythical'],
      ],
    },
    {
      file: '07-edm',
      name: 'EDM',
      look: 'edm',
      bg: '#19E3FF',
      tagline: 'Wait for the drop',
      // Porygon-Z is a program that glitches, Volbeat's tail lights up, Xurkitree is a living bundle of cables and lights, Noivern blasts sound waves from its ears, Ludicolo dances whenever it hears music, and Zekrom's tail is a generator.
      team: [
        ['Porygon-Z', ['Normal'], 'Glitches out right on the drop'],
        ['Volbeat', ['Bug'], 'Brought its own glow stick'],
        ['Xurkitree', ['Electric'], 'Is the entire laser show'],
        ['Noivern', ['Flying', 'Dragon'], 'Ears built like subwoofers'],
        ['Ludicolo', ['Water', 'Grass'], 'Has been dancing since Friday'],
        ['Zekrom', ['Dragon', 'Electric'], 'Its tail powers the main stage', 'legendary'],
      ],
    },
    {
      file: '08-k-pop',
      name: 'K-pop',
      look: 'kpop',
      bg: '#C9A7FF',
      tagline: 'Lightstick charged, fan chant memorized',
      // Falinks is six members moving as one, Oricorio is a dancer, Ampharos has a light on the end of its tail, Milotic is called the most beautiful Pokémon, Togepi is the baby everyone protects, and Mew is the one almost nobody ever finds.
      team: [
        ['Falinks', ['Fighting'], 'Six members, perfectly in sync'],
        ['Oricorio', ['Fire', 'Flying'], 'Learned the point choreo in a day'],
        ['Ampharos', ['Electric'], 'Its tail is the lightstick'],
        ['Milotic', ['Water'], 'The visual of the group. Your bias'],
        ['Togepi', ['Fairy'], 'The maknae everybody protects'],
        ['Mew', ['Psychic'], 'The photocard nobody ever pulls', 'mythical'],
      ],
    },
    {
      file: '09-classic-rock',
      name: 'Classic rock',
      look: 'rock',
      bg: '#F2A93B',
      tagline: 'They do not make them like this anymore',
      // Golem is a rock that rolls, Rillaboom is a drummer, Drampa is the kindly old dragon, Charizard's tail is a flame held up, Krookodile always looks like it has shades on, and Ho-Oh keeps coming back.
      team: [
        ['Golem', ['Rock', 'Ground'], 'It is a rock and it rolls'],
        ['Rillaboom', ['Grass'], 'Ten minute drum solo, no notes'],
        ['Drampa', ['Normal', 'Dragon'], 'Saw them live back in 1975'],
        ['Charizard', ['Fire', 'Flying'], 'Lighter up for the slow one'],
        ['Krookodile', ['Ground', 'Dark'], 'Sunglasses on, indoors, at night'],
        ['Ho-Oh', ['Fire', 'Flying'], 'Back for another farewell tour', 'legendary'],
      ],
    },
    {
      file: '10-r-and-b',
      name: 'R&B',
      look: 'rnb',
      bg: '#F0C27B',
      tagline: 'Slow jams for the late drive home',
      // Lapras sings as it carries people across the water, Altaria hums in a soprano, Gardevoir feels its trainer's emotions, Litwick is a candle, Luvdisc is a heart, and Cresselia is the crescent moon that brings good dreams.
      team: [
        ['Lapras', ['Water', 'Ice'], 'Sings you the whole ride home'],
        ['Altaria', ['Dragon', 'Flying'], 'Hits the high note like it is nothing'],
        ['Gardevoir', ['Psychic', 'Fairy'], 'Feels every heartbreak in the room'],
        ['Litwick', ['Ghost', 'Fire'], 'Sets the mood lighting'],
        ['Luvdisc', ['Water'], 'Sends the risky text at 2 a.m.'],
        ['Cresselia', ['Psychic'], 'Slow jams under a crescent moon', 'legendary'],
      ],
    },
    {
      file: '11-emo',
      name: 'Emo',
      look: 'emo',
      bg: '#FF2E63',
      tagline: 'It was never a phase',
      // Gothitelle is the goth one, Banette is a doll that holds a grudge, Absol is blamed for disasters it only warns about, Whismur cries and then gets deafeningly loud, Sandile has black rings around its eyes, and Darkrai is all black with hair over one eye.
      team: [
        ['Gothitelle', ['Psychic'], 'It was never a phase, mom'],
        ['Banette', ['Ghost'], 'Still holding a grudge from 2007'],
        ['Absol', ['Dark'], 'Nobody understands it. Nobody'],
        ['Whismur', ['Normal'], 'Cries first, then screams the chorus'],
        ['Sandile', ['Ground', 'Dark'], 'Eyeliner on before breakfast'],
        ['Darkrai', ['Dark'], 'All black, fringe over one eye', 'mythical'],
      ],
    },
  ],

  closing: {
    file: '12-closing',
    headline: 'What do you listen to?',
    sub: 'Comment your genre and I will build its team next.',
    follow: 'Follow for Part 2',
  },
};
