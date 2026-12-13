// Spanish has no tones, so the engine's tone tools (from the Thai course) stay switched off: check()
// never finds a tone. What is used here is SOUNDS, the pairs for Listen › Tricky sounds: words that
// differ in one sound an English speaker easily mixes up, and KINDS, their labels on the Listen page.
//   { key, kind, title, words: [[Spanish, pronunciation, meaning], ...] }
// Every pair should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const SOUNDS = [
    { key: 'r-rr-1', kind: 'r', title: 'r or rr', words: [['pero', 'PE-ro', 'but'], ['perro', 'PE-rro', 'dog']] },
    { key: 'r-rr-2', kind: 'r', title: 'r or rr', words: [['caro', 'KA-ro', 'expensive'], ['carro', 'KA-rro', 'car']] },
    { key: 'r-rr-3', kind: 'r', title: 'r or rr', words: [['cero', 'SE-ro', 'zero'], ['cerro', 'SE-rro', 'hill']] },
    { key: 'n-ny-1', kind: 'ny', title: 'n or ñ', words: [['cana', 'KA-na', 'a gray hair'], ['caña', 'KA-nya', 'cane, sugarcane']] },
    { key: 'n-ny-2', kind: 'ny', title: 'n or ñ', words: [['pena', 'PE-na', 'shame, sorrow'], ['peña', 'PE-nya', 'rock; a music club']] },
    { key: 'stress-1', kind: 'stress', title: 'which syllable is stressed', words: [['papa', 'PA-pa', 'potato'], ['papá', 'pa-PA', 'dad']] },
    { key: 'stress-2', kind: 'stress', title: 'which syllable is stressed', words: [['hablo', 'A-blo', 'I speak'], ['habló', 'a-BLO', 'he spoke']] },
    { key: 'stress-3', kind: 'stress', title: 'which syllable is stressed', words: [['esta', 'ES-ta', 'this'], ['está', 'es-TA', 'is']] },
    { key: 'stress-4', kind: 'stress', title: 'which syllable is stressed', words: [['como', 'KO-mo', 'I eat; like'], ['comió', 'ko-MYO', 'he ate']] },
    { key: 'vowel-1', kind: 'vowel', title: 'one vowel apart', words: [['peso', 'PE-so', 'peso; weight'], ['piso', 'PI-so', 'floor']] },
    { key: 'vowel-2', kind: 'vowel', title: 'one vowel apart', words: [['mesa', 'ME-sa', 'table'], ['misa', 'MI-sa', 'Mass']] },
    { key: 'vowel-3', kind: 'vowel', title: 'one vowel apart', words: [['casa', 'KA-sa', 'house'], ['cosa', 'KO-sa', 'thing']] },
  ];
  const KINDS = { r: 'r or rr', ny: 'n or ñ', stress: 'Stress', vowel: 'Vowels' };
  const api = {
    check: () => null,
    CONTRASTS: [], SOUNDS, KINDS,
    CHART: { rows: {}, cols: [] },
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
