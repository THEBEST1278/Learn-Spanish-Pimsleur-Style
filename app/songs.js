// Songs for the Song tab. Only songs whose words are free to use: traditional Mexican and Latin American
// songs (dominio público) and a Bible verse from the Reina-Valera of 1909. (A modern song needs its
// writer's permission; one without it can still be "words only", with sections: [], teaching its
// vocabulary while the lyrics are read at the source.)
//   sections: lines of th (Spanish; spaces mark the pieces used for reverse building), rom
//             (pronunciation guide, one per word), en (meaning), gloss: [English, Spanish] pairs in
//             English order, so the meaning lights up word by word
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// Traditional songs are sung with small differences from town to town; these are common Mexican versions.
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: 'pollitos',
    title: 'los pollitos dicen',
    titleEn: 'Los Pollitos Dicen',
    artist: 'Traditional · a children\'s song',
    source: yt('Los pollitos dicen canción'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'The little chicks say peep, peep, peep: the first song many Mexican children learn. The easiest place to start.',
    sections: [
      { name: 'Song', lines: [
        { th: 'los pollitos dicen pío, pío, pío', rom: 'los po-YI-tos DI-sen PI-o, PI-o, PI-o', en: 'The little chicks say peep, peep, peep',
          gloss: [['The', 'los'], ['little chicks', 'pollitos'], ['say', 'dicen'], ['peep', 'pío']] },
        { th: 'cuando tienen hambre, cuando tienen frío', rom: 'KWAN-do TYE-nen AM-bre, KWAN-do TYE-nen FRI-o', en: 'when they are hungry, when they are cold',
          gloss: [['when', 'cuando'], ['they are', 'tienen'], ['hungry', 'hambre'], ['cold', 'frío']] },
        { th: 'la gallina busca el maíz y el trigo', rom: 'la ga-YI-na BUS-ka el ma-IS i el TRI-go', en: 'The hen looks for the corn and the wheat',
          gloss: [['The', 'la'], ['hen', 'gallina'], ['looks for', 'busca'], ['the corn', 'maíz'], ['and', 'y'], ['the wheat', 'trigo']] },
        { th: 'les da la comida y les presta abrigo', rom: 'les da la ko-MI-da i les PRES-ta a-BRI-go', en: 'she gives them food and keeps them warm',
          gloss: [['she gives', 'da'], ['them', 'les'], ['food', 'comida'], ['and', 'y'], ['keeps them warm', ['presta', 'abrigo']]] },
      ] },
    ],
    words: [
      { id: 'song-pollitos', en: 'little chicks', th: 'pollitos', rom: 'po-YI-tos' },
      { id: 'song-dicen', en: 'they say', th: 'dicen', rom: 'DI-sen' },
      { id: 'song-gallina', en: 'hen', th: 'gallina', rom: 'ga-YI-na' },
      { id: 'song-busca', en: 'looks for', th: 'busca', rom: 'BUS-ka' },
      { id: 'song-maiz', en: 'corn', th: 'maíz', rom: 'ma-IS' },
      { id: 'song-comida', en: 'food; the main afternoon meal', th: 'comida', rom: 'ko-MI-da' },
      { id: 'song-abrigo', en: 'shelter, warmth; a coat', th: 'abrigo', rom: 'a-BRI-go' },
    ],
  },
  {
    id: 'naranja-dulce',
    title: 'naranja dulce',
    titleEn: 'Naranja Dulce',
    artist: 'Traditional · a circle game song',
    source: yt('Naranja dulce limón partido canción'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'Sweet orange, cut lemon: children sing it in a circle, and the one in the middle picks someone to hug.',
    sections: [
      { name: 'Song', lines: [
        { th: 'naranja dulce, limón partido', rom: 'na-RAN-ha DUL-se, li-MON par-TI-do', en: 'Sweet orange, cut lemon',
          gloss: [['Sweet', 'dulce'], ['orange', 'naranja'], ['cut', 'partido'], ['lemon', 'limón']] },
        { th: 'dame un abrazo que yo te pido', rom: 'DA-me un a-BRA-so ke yo te PI-do', en: 'give me a hug, I am asking you',
          gloss: [['give me', 'dame'], ['a hug', 'abrazo'], ['I', 'yo'], ['am asking', 'pido'], ['you', 'te']] },
        { th: 'si fueran falsos mis juramentos', rom: 'si FWE-ran FAL-sos mis hu-ra-MEN-tos', en: 'if my promises were false',
          gloss: [['if', 'si'], ['my', 'mis'], ['promises', 'juramentos'], ['were', 'fueran'], ['false', 'falsos']] },
        { th: 'en poco tiempo se olvidarán', rom: 'en PO-ko TYEM-po se ol-bi-da-RAN', en: 'in a little while they would be forgotten',
          gloss: [['in', 'en'], ['a little', 'poco'], ['while', 'tiempo'], ['they would be forgotten', ['se', 'olvidarán']]] },
      ] },
    ],
    words: [
      { id: 'song-naranja', en: 'orange (the fruit)', th: 'naranja', rom: 'na-RAN-ha' },
      { id: 'song-dulce', en: 'sweet; a candy', th: 'dulce', rom: 'DUL-se' },
      { id: 'song-limon', en: 'lime, lemon', th: 'limón', rom: 'li-MON',
        note: [{ en: 'In Mexico a limón is the small green lime.' }] },
      { id: 'song-dame', en: 'give me', th: 'dame', rom: 'DA-me' },
      { id: 'song-abrazo', en: 'a hug', th: 'abrazo', rom: 'a-BRA-so' },
      { id: 'song-pido', en: 'I ask for', th: 'pido', rom: 'PI-do' },
    ],
  },
  {
    id: 'arroz-con-leche',
    title: 'arroz con leche',
    titleEn: 'Arroz con Leche',
    artist: 'Traditional · a circle game song',
    source: yt('Arroz con leche me quiero casar canción'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'Rice pudding, I want to get married: an old song from Spain, sung in a circle all over Mexico.',
    sections: [
      { name: 'Song', lines: [
        { th: 'arroz con leche, me quiero casar', rom: 'a-RROS kon LE-che, me KYE-ro ka-SAR', en: 'Rice pudding, I want to get married',
          gloss: [['Rice pudding', ['arroz', 'leche']], ['I want', 'quiero'], ['to get married', ['me', 'casar']]] },
        { th: 'con una mexicana de la capital', rom: 'kon U-na me-hi-KA-na de la ka-pi-TAL', en: 'to a Mexican girl from the capital',
          gloss: [['to', 'con'], ['a', 'una'], ['Mexican girl', 'mexicana'], ['from', 'de'], ['the capital', 'capital']] },
        { th: 'que sepa coser, que sepa bordar', rom: 'ke SE-pa ko-SER, ke SE-pa bor-DAR', en: 'who knows how to sew, who knows how to embroider',
          gloss: [['who', 'que'], ['knows how', 'sepa'], ['to sew', 'coser'], ['to embroider', 'bordar']] },
        { th: 'que ponga la mesa en su santo lugar', rom: 'ke PON-ga la ME-sa en su SAN-to lu-GAR', en: 'who sets the table in its proper place',
          gloss: [['who', 'que'], ['sets', 'ponga'], ['the table', 'mesa'], ['in', 'en'], ['its', 'su'], ['proper', 'santo'], ['place', 'lugar']] },
      ] },
    ],
    words: [
      { id: 'song-arroz', en: 'rice', th: 'arroz', rom: 'a-RROS' },
      { id: 'song-leche', en: 'milk', th: 'leche', rom: 'LE-che' },
      { id: 'song-casar', en: 'to marry (casarse: to get married)', th: 'casar', rom: 'ka-SAR' },
      { id: 'song-sepa', en: 'knows (how to), in a wish', th: 'sepa', rom: 'SE-pa' },
      { id: 'song-coser', en: 'to sew', th: 'coser', rom: 'ko-SER' },
      { id: 'song-lugar', en: 'place', th: 'lugar', rom: 'lu-GAR' },
    ],
  },
  {
    id: 'mananitas',
    title: 'las mañanitas',
    titleEn: 'Las Mañanitas',
    artist: 'Traditional · the Mexican birthday song',
    source: yt('Las mañanitas tradicional'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'Sung early in the morning on birthdays and saints\' days, often by a mariachi under the window. Every Mexican knows it.',
    sections: [
      { name: 'Verse 1', lines: [
        { th: 'estas son las mañanitas', rom: 'ES-tas son las ma-nya-NI-tas', en: 'These are the morning songs',
          gloss: [['These', 'estas'], ['are', 'son'], ['the', 'las'], ['morning songs', 'mañanitas']] },
        { th: 'que cantaba el rey David', rom: 'ke kan-TA-ba el rrey da-BID', en: 'that King David used to sing',
          gloss: [['that', 'que'], ['King', 'rey'], ['David', 'David'], ['used to sing', 'cantaba']] },
        { th: 'hoy por ser día de tu santo', rom: 'oy por ser DI-a de tu SAN-to', en: "today, because it's your saint's day",
          gloss: [['today', 'hoy'], ["because it's", ['por', 'ser']], ['your', 'tu'], ["saint's", 'santo'], ['day', 'día']] },
        { th: 'te las cantamos a ti', rom: 'te las kan-TA-mos a ti', en: 'we sing them to you',
          gloss: [['we sing', 'cantamos'], ['them', 'las'], ['to you', ['a', 'ti']]] },
      ] },
      { name: 'Verse 2', lines: [
        { th: 'despierta, mi bien, despierta', rom: 'des-PYER-ta, mi byen, des-PYER-ta', en: 'Wake up, my dear, wake up',
          gloss: [['Wake up', 'despierta'], ['my', 'mi'], ['dear', 'bien']] },
        { th: 'mira que ya amaneció', rom: 'MI-ra ke ya a-ma-ne-SYO', en: 'look, the day has already dawned',
          gloss: [['look', 'mira'], ['already', 'ya'], ['the day has dawned', 'amaneció']] },
        { th: 'ya los pajarillos cantan', rom: 'ya los pa-ha-RI-yos KAN-tan', en: 'the little birds are already singing',
          gloss: [['already', 'ya'], ['the', 'los'], ['little birds', 'pajarillos'], ['are singing', 'cantan']] },
        { th: 'la luna ya se metió', rom: 'la LU-na ya se me-TYO', en: 'the moon has already gone down',
          gloss: [['the', 'la'], ['moon', 'luna'], ['already', 'ya'], ['has gone down', ['se', 'metió']]] },
      ] },
    ],
    words: [
      { id: 'song-mananitas', en: 'morning songs (for a birthday)', th: 'mañanitas', rom: 'ma-nya-NI-tas' },
      { id: 'song-cantaba', en: 'used to sing', th: 'cantaba', rom: 'kan-TA-ba' },
      { id: 'song-rey', en: 'king', th: 'rey', rom: 'rrey' },
      { id: 'song-santo', en: "saint; saint's day", th: 'santo', rom: 'SAN-to' },
      { id: 'song-despierta', en: 'wake up!', th: 'despierta', rom: 'des-PYER-ta' },
      { id: 'song-amanecio', en: 'the day dawned', th: 'amaneció', rom: 'a-ma-ne-SYO' },
      { id: 'song-pajarillos', en: 'little birds', th: 'pajarillos', rom: 'pa-ha-RI-yos' },
      { id: 'song-luna', en: 'moon', th: 'luna', rom: 'LU-na' },
    ],
  },
  {
    id: 'de-colores',
    title: 'de colores',
    titleEn: 'De Colores',
    artist: 'Traditional',
    source: yt('De colores canción tradicional'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'In colors: the fields, the birds and the rainbow, and the great loves of many colors. Sung at retreats, schools and family parties.',
    sections: [
      { name: 'Song', lines: [
        { th: 'de colores, de colores se visten los campos en la primavera', rom: 'de ko-LO-res, de ko-LO-res se BIS-ten los KAM-pos en la pri-ma-BE-ra', en: 'In colors, in colors the fields dress in the spring',
          gloss: [['In', 'de'], ['colors', 'colores'], ['the fields', 'campos'], ['dress', ['se', 'visten']], ['in', 'en'], ['the spring', 'primavera']] },
        { th: 'de colores, de colores son los pajaritos que vienen de afuera', rom: 'de ko-LO-res, de ko-LO-res son los pa-ha-RI-tos ke BYE-nen de a-FWE-ra', en: 'in colors, in colors are the little birds that come from far away',
          gloss: [['in', 'de'], ['colors', 'colores'], ['are', 'son'], ['the little birds', 'pajaritos'], ['that', 'que'], ['come', 'vienen'], ['from far away', 'afuera']] },
        { th: 'de colores, de colores es el arco iris que vemos lucir', rom: 'de ko-LO-res, de ko-LO-res es el AR-ko I-ris ke BE-mos lu-SIR', en: 'in colors, in colors is the rainbow we see shining',
          gloss: [['in', 'de'], ['colors', 'colores'], ['is', 'es'], ['the rainbow', ['arco', 'iris']], ['we see', 'vemos'], ['shining', 'lucir']] },
        { th: 'y por eso los grandes amores de muchos colores me gustan a mí', rom: 'i por E-so los GRAN-des a-MO-res de MU-chos ko-LO-res me GUS-tan a mi', en: 'and that is why I love the great loves of many colors',
          gloss: [['and', 'y'], ['that is why', ['por', 'eso']], ['I love', ['gustan', 'mí']], ['the great', 'grandes'], ['loves', 'amores'], ['of many', 'muchos'], ['colors', 'colores']] },
      ] },
    ],
    words: [
      { id: 'song-colores', en: 'colors', th: 'colores', rom: 'ko-LO-res' },
      { id: 'song-visten', en: 'they dress', th: 'visten', rom: 'BIS-ten' },
      { id: 'song-campos', en: 'fields, the countryside', th: 'campos', rom: 'KAM-pos' },
      { id: 'song-primavera', en: 'spring (the season)', th: 'primavera', rom: 'pri-ma-BE-ra' },
      { id: 'song-pajaritos', en: 'little birds', th: 'pajaritos', rom: 'pa-ha-RI-tos' },
      { id: 'song-arco-iris', en: 'rainbow', th: 'arco iris', rom: 'AR-ko I-ris' },
      { id: 'song-amores', en: 'loves', th: 'amores', rom: 'a-MO-res' },
    ],
  },
  {
    id: 'mi-pastor',
    title: 'Jehová es mi pastor',
    titleEn: 'Jehová Es Mi Pastor',
    artist: 'Psalm 23:1 · many melodies',
    source: yt('Jehová es mi pastor nada me faltará alabanza'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'Psalm 23:1: the Lord is my shepherd, I shall not want, in the words of the Reina-Valera Bible. Sung in churches all over Mexico.',
    sections: [
      { name: 'Song', lines: [
        { th: 'Jehová es mi pastor', rom: 'he-o-BA es mi pas-TOR', en: 'The Lord is my shepherd',
          gloss: [['The Lord', 'Jehová'], ['is', 'es'], ['my', 'mi'], ['shepherd', 'pastor']] },
        { th: 'nada me faltará', rom: 'NA-da me fal-ta-RA', en: 'I shall not want for anything',
          gloss: [['I', 'me'], ['shall want', 'faltará'], ['for anything', 'nada']] },
      ] },
    ],
    words: [
      { id: 'song-jehova', en: 'the Lord (Jehovah, the name of God in the Reina-Valera Bible)', th: 'Jehová', rom: 'he-o-BA' },
      { id: 'song-pastor', en: 'shepherd; pastor', th: 'pastor', rom: 'pas-TOR' },
      { id: 'song-faltara', en: 'will be lacking', th: 'faltará', rom: 'fal-ta-RA' },
    ],
  },
];

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
