// Spelling and sounds for the Letters tab. The Latin alphabet is already known: this is how Mexicans
// say it, grouped in the order the sounds are learned. Spanish is spelled the way it sounds, so once
// these are known, any word can be read aloud.
//
// Each item is one spelling and the sound it makes.
//   th      – the spelling, shown big on screen
//   name    – a key word with that sound, said by the voice (stands in for a letter's name)
//   rom     – the key word's pronunciation guide
//   kind    – 'vowel', 'consonant' (a spelling) or 'stress' (a written accent)
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – another word with it {th, rom, en}
//   same    – a spelling that sounds the same; note – optional, shown and said
// Every key word and example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, rom, sound, say, example, more = {}) => ({ id: 'L:' + th, th, name, rom, kind, sound, say, example, ...more });
  const ex = (th, rom, en) => ({ th, rom, en });

  window.LETTERS = {
    groups: [
      {
        key: 'vowels', title: 'Sounds 1 · The five vowels',
        items: [
          S('vowel', 'a', 'casa', 'KA-sa', 'a', 'a, as in father. Always the same, short and clear', ex('agua', 'A-gwa', 'water')),
          S('vowel', 'e', 'mesa', 'ME-sa', 'e', 'e, as in bet. Short, never ee', ex('leche', 'LE-che', 'milk')),
          S('vowel', 'i', 'sí', 'si', 'i', 'i, as in ski, but short', ex('vino', 'BI-no', 'wine')),
          S('vowel', 'o', 'todo', 'TO-do', 'o', 'o, as in more, short. Never oh-oo', ex('ojo', 'O-ho', 'eye')),
          S('vowel', 'u', 'uno', 'U-no', 'u', 'u, as in rule, short', ex('luna', 'LU-na', 'moon')),
        ],
      },
      {
        key: 'consonants-1', title: 'Sounds 2 · h, j, ge, ll, y, ñ',
        items: [
          S('consonant', 'h', 'hola', 'O-la', 'silent', 'h is always silent', ex('hora', 'O-ra', 'hour')),
          S('consonant', 'j', 'jugo', 'HU-go', 'h', 'j sounds like a strong h, from the throat', ex('gente', 'HEN-te', 'people'), { same: 'ge' }),
          S('consonant', 'ge', 'general', 'he-ne-RAL', 'he', 'g before e or i sounds like j: a strong h', ex('página', 'PA-hi-na', 'page'), { same: 'j' }),
          S('consonant', 'll', 'calle', 'KA-ye', 'y', 'll sounds like y in yes', ex('pollo', 'PO-yo', 'chicken'), { same: 'y' }),
          S('consonant', 'y', 'yo', 'yo', 'y', 'y sounds like y in yes. Alone, y means and, and sounds like i', ex('mayo', 'MA-yo', 'May'), { same: 'll' }),
          S('consonant', 'ñ', 'niño', 'NI-nyo', 'ny', 'ñ sounds like the ny in canyon', ex('mañana', 'ma-NYA-na', 'tomorrow')),
        ],
      },
      {
        key: 'consonants-2', title: 'Sounds 3 · ci, z, qu, gu, v',
        items: [
          S('consonant', 'ci', 'cine', 'SI-ne', 's', 'c before e or i sounds like s in Mexico', ex('gracias', 'GRA-syas', 'thank you'), { same: 'z' }),
          S('consonant', 'z', 'zapato', 'sa-PA-to', 's', 'z sounds like s in Mexico, never like the z in zoo', ex('azul', 'a-SUL', 'blue'), { same: 'ci' }),
          S('consonant', 'qu', 'queso', 'KE-so', 'k', 'qu sounds like k: the u is silent', ex('aquí', 'a-KI', 'here')),
          S('consonant', 'gu', 'guitarra', 'gi-TA-rra', 'g', 'gu before e or i is a hard g, as in go: the u is silent', ex('guerra', 'GE-rra', 'war'), { note: 'with two dots, ü, the u is said: pingüino' }),
          S('consonant', 'v', 'vaca', 'BA-ka', 'b', 'v sounds just like b: there is no English v sound', ex('vamos', 'BA-mos', "let's go"), { same: 'b' }),
        ],
      },
      {
        key: 'consonants-3', title: 'Sounds 4 · r, rr, ch, x',
        items: [
          S('consonant', 'r', 'pero', 'PE-ro', 'r', 'a single r is a quick tap of the tongue, like the tt in butter said fast', ex('caro', 'KA-ro', 'expensive')),
          S('consonant', 'rr', 'perro', 'PE-rro', 'rr', 'rr is a rolled r: the tongue trills', ex('rosa', 'RRO-sa', 'rose'), { note: 'an r at the start of a word is rolled too' }),
          S('consonant', 'ch', 'chile', 'CHI-le', 'ch', 'ch, as in church', ex('mucho', 'MU-cho', 'a lot')),
          S('consonant', 'x', 'México', 'ME-hi-ko', 'h', 'x in México and Oaxaca sounds like j: a strong h', ex('Oaxaca', 'wa-HA-ka', 'Oaxaca'), { note: 'in most other words it is ks, as in taxi; in words from Nahuatl it can be sh' }),
        ],
      },
      {
        key: 'accents', title: 'Sounds 5 · The written accent',
        items: [
          S('stress', 'á', 'papá', 'pa-PA', 'stress', 'a written accent marks the syllable you stress. Papa is potato; papá is dad', ex('está', 'es-TA', 'is')),
          S('stress', 'é', 'café', 'ka-FE', 'stress', 'the accent says: stress this syllable', ex('inglés', 'in-GLES', 'English')),
          S('stress', 'í', 'día', 'DI-a', 'stress', 'on i or u, the accent splits two vowels: dí-a, not dya', ex('aquí', 'a-KI', 'here')),
          S('stress', 'ó', 'canción', 'kan-SYON', 'stress', 'words ending in -ción always carry an accent', ex('corazón', 'ko-ra-SON', 'heart')),
          S('stress', 'ú', 'música', 'MU-si-ka', 'stress', 'the accent can sit far back in a word', ex('número', 'NU-me-ro', 'number')),
        ],
      },
    ],
  };
})();
