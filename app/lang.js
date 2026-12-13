// The language this app teaches. Everything the engine (app.js) needs to know about Mexican Spanish is here.
(function () {
  const api = {
    code: 'es',
    bcp47: 'es-MX',           // browser speech and speech recognition
    name: 'Spanish',
    dir: 'ltr',
    // The two people in every conversation (the voices are Microsoft's Jorge and Dalia, from Mexico).
    speakers: { male: 'Diego', female: 'Sofía' },
    testPhrase: 'hola, ¿cómo estás?',
    // Anything that is not part of a word: letters with their accents stay.
    notLetters: /[^A-Za-zÀ-ÖØ-öø-ÿ]/g,
    // A word, for counting words and spotting text in the language.
    wordRe: /[A-Za-zÀ-ÖØ-öø-ÿ]/,
    // The pronunciation guide has one guide word per Spanish word, syllables split by hyphens, the
    // stressed syllable in capitals: GRA-syas. A whole word is one unit when lighting it up.
    romUnit: /[^\s]+/g,
    // Spanish has no vowel points: what you read is what is printed.
    plainReading: false,
    stripPoints: s => s,
    // Speech recognition: compare loosely, without accents, capitals or punctuation (¿ and ¡ included).
    speechNorm: s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[\s.,!?¡¿…'"-]/g, ''),
    // Where synced progress is stored. Empty: sync is off.
    syncUrl: 'https://learn-spanish-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` make the sound of the card `it` (one true / false per
    // character), so they can stand out and light up: the ll in calle, the ñ in niño.
    //   a vowel: its first place in the word (casa, agua), with or without an accent
    //   a written accent (á, é…): that letter
    //   a spelling: everywhere it is, except an r that is half of rr
    //   and the same sound spelled another way: rr at the start of a word is a single r (rosa),
    //   j is also g before e or i (gente), and ge also gi or j (página), y also ll (ll and y sound the same in Mexico), c before e or i
    //   also z (both are s in Mexico)
    part(it, text) {
      const chars = [...text], low = chars.map(c => c.toLowerCase()), on = chars.map(() => false);
      const bare = c => c.normalize('NFD').replace(/[̀-́̃̈]/g, '').normalize('NFC');
      const sp = [...it.th.toLowerCase()];
      const at = (i, eq = (a, b) => a === b) => sp.every((c, k) => low[i + k] != null && eq(low[i + k], c));
      if (it.kind === 'vowel') {
        const i = low.findIndex(c => bare(c) === sp[0] && c !== 'ü');
        if (i >= 0) on[i] = true;
      } else {
        for (let i = 0; i + sp.length <= chars.length; i++) {
          if (!at(i)) continue;
          if (it.th === 'r' && chars.length > 1 && (low[i - 1] === 'r' || low[i + 1] === 'r' || i === 0 || low[i - 1] === ' ')) continue;
          sp.forEach((c, k) => { on[i + k] = true; });
        }
      }
      if (on.some(Boolean)) return on;
      const other = {
        rr: () => low.flatMap((c, i) => (c === 'r' && (i === 0 || low[i - 1] === ' ') ? [i] : [])),
        j: () => low.flatMap((c, i) => (c === 'g' && 'eéií'.includes(low[i + 1] || '-') ? [i] : [])),
        ge: () => low.flatMap((c, i) => (c === 'j' ? [i] : c === 'g' && 'eéií'.includes(low[i + 1] || '-') ? [i, i + 1] : [])),
        ll: () => low.flatMap((c, i) => (c === 'y' ? [i] : [])),
        y: () => low.flatMap((c, i) => (c === 'l' && low[i + 1] === 'l' ? [i, i + 1] : [])),
        ci: () => low.flatMap((c, i) => (c === 'z' || (c === 'c' && 'eéií'.includes(low[i + 1] || '-')) ? [i] : [])),
        z: () => low.flatMap((c, i) => (c === 'c' && 'eéií'.includes(low[i + 1] || '-') ? [i] : [])),
        v: () => low.flatMap((c, i) => (c === 'b' ? [i] : [])),
      }[it.th];
      if (other) other().forEach(i => { on[i] = true; });
      return on;
    },

    // The Letters tab: spelling and sounds (the Latin alphabet is already known).
    letters: {
      tab: 'Sounds of the letters',
      kinds: { vowel: 'vowel', consonant: 'spelling', stress: 'written accent' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which spelling makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} cards: the five vowels, the spellings that sound different from English, and the written accents, a few new ones each round`,
      spoken: false,            // a card's name is a key word, not the letter's name: "same as" shows the spelling
      today: 'Five minutes on spelling and sounds.',
    },

    // Gendered words, written inline in the course text:
    //   {cansado|cansada}       the speaker's form: male | female
    //   {>bienvenido|bienvenida} the listener's form: to a man | to a woman
    // speakerFemale / listenerFemale pick the side. The pronunciation guide uses the same marks.
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
