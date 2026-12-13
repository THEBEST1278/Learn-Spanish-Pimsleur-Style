// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Spanish, pronunciation, meaning of the piece on its own]
//   note:  optional; the story behind it, or other words built the same way
window.ETYMOLOGY = {
  'adiós': { en: 'goodbye', parts: [['a', 'a', 'to'], ['Dios', 'dyos', 'God']], note: 'Goodbye is: (I leave you) to God. English goodbye began the same way: God be with you.' },
  'bienvenido': { en: 'welcome (to a man)', parts: [['bien', 'byen', 'well'], ['venido', 'be-NI-do', 'come']], note: 'Well come, just like English welcome. To a woman: bienvenida.' },
  'bienvenida': { en: 'welcome (to a woman)', parts: [['bien', 'byen', 'well'], ['venida', 'be-NI-da', 'come']] },
  'ojalá': { en: 'I hope so, hopefully', parts: [['ojalá', 'o-ha-LA', 'from Arabic: if God wills']], note: 'Arabic was spoken in Spain for eight hundred years, and left thousands of words: almohada, pillow; azúcar, sugar; aceite, oil.' },
  'azúcar': { en: 'sugar', parts: [['azúcar', 'a-SU-kar', 'from Arabic as-sukkar']], note: 'Words that start with a- or al- often come from Arabic, where al means the.' },
  'cacahuate': { en: 'peanut', parts: [['cacahuate', 'ka-ka-WA-te', 'from Nahuatl tlālcacahuatl, earth cacao']], note: 'Nahuatl, the language of the Aztecs, gave Spanish (and English) chocolate, tomato, avocado and chili.' },
  'jitomate': { en: 'tomato', parts: [['jitomate', 'hi-to-MA-te', 'from Nahuatl xictomatl, navel tomato']], note: 'Tomate alone, in Mexico, is the green tomatillo.' },
  'tianguis': { en: 'open-air street market', parts: [['tianguis', 'TYAN-gis', 'from Nahuatl tianquiztli, market']], note: 'The Aztec markets amazed the Spanish when they arrived; the word lived on.' },
  'zócalo': { en: 'main square', parts: [['zócalo', 'SO-ka-lo', 'plinth, the base of a statue']], note: 'Mexico City\'s main square once had only the base of a planned monument. People called it el zócalo, the base, and the name spread to every town square.' },
  'cumpleaños': { en: 'birthday', parts: [['cumple', 'KUM-ple', 'completes'], ['años', 'A-nyos', 'years']], note: 'The day you complete your years.' },
  'desayuno': { en: 'breakfast', parts: [['des-', 'des', 'un-, undoing'], ['ayuno', 'a-YU-no', 'fast']], note: 'Breaking the fast, exactly like English break-fast.' },
  'contraseña': { en: 'password', parts: [['contra', 'KON-tra', 'against, counter'], ['seña', 'SE-nya', 'sign']], note: 'A countersign: the word a guard asked for.' },
  'aeropuerto': { en: 'airport', parts: [['aero', 'a-E-ro', 'air'], ['puerto', 'PWER-to', 'port']] },
  'pasaporte': { en: 'passport', parts: [['pasa', 'PA-sa', 'passes'], ['porte', 'POR-te', 'port, gate']] },
  'despacio': { en: 'slowly', parts: [['de', 'de', 'with'], ['espacio', 'es-PA-syo', 'space']], note: 'With space, unhurried.' },
  'domingo': { en: 'Sunday', parts: [['domingo', 'do-MIN-go', 'from Latin dominicus, the Lord\'s (day)']], note: 'Sábado comes from Sabbath. Monday to Friday are named after the moon (lunes), Mars (martes), Mercury (miércoles), Jupiter (jueves) and Venus (viernes).' },
  'miércoles': { en: 'Wednesday', parts: [['miércoles', 'MYER-ko-les', 'Mercury\'s (day)']] },
  'mañana': { en: 'tomorrow; morning', parts: [['mañana', 'ma-NYA-na', 'from Latin (hora) maneana, an early hour']], note: 'The same word is morning (la mañana) and tomorrow (mañana): what comes in the morning.' },
  'ahorita': { en: 'right now; in a while', parts: [['ahora', 'a-O-ra', 'now'], ['-ita', 'I-ta', 'little']], note: 'A little now. Mexicans add -ito and -ita everywhere to make a word small and friendly: cafecito, poquito.' },
  'vámonos': { en: "let's go!", parts: [['vamos', 'BA-mos', "we go, let's go"], ['nos', 'nos', 'ourselves']], note: 'Let\'s take ourselves off: the s of vamos drops before nos.' },
};

// Word patterns: Spanish and English share thousands of words from Latin, and their endings change in
// regular ways. The word card shows a tapped word's pattern and other words that follow it, and
// Words › Patterns lists them all. (The engine calls them roots, from the Hebrew course.)
//   { root: the Spanish ending, en: the English ending, note (optional), words: [[Spanish, pronunciation, meaning], ...] }
// Every pattern and word should be checked by a native speaker (docs/REVIEW.md).
window.ROOTS = [
  { root: '-ción', en: 'English -tion', words: [['estación', 'es-ta-SYON', 'station'], ['información', 'in-for-ma-SYON', 'information'], ['reservación', 'rre-ser-ba-SYON', 'reservation'], ['educación', 'e-du-ka-SYON', 'education; good manners'], ['nación', 'na-SYON', 'nation']] },
  { root: '-dad', en: 'English -ty', words: [['ciudad', 'syu-DAD', 'city'], ['universidad', 'u-ni-ber-si-DAD', 'university'], ['posibilidad', 'po-si-bi-li-DAD', 'possibility'], ['calidad', 'ka-li-DAD', 'quality']] },
  { root: '-mente', en: 'English -ly', words: [['normalmente', 'nor-mal-MEN-te', 'normally, usually'], ['exactamente', 'ek-sak-ta-MEN-te', 'exactly'], ['finalmente', 'fi-nal-MEN-te', 'finally'], ['rápidamente', 'RRA-pi-da-MEN-te', 'rapidly']] },
  { root: '-ble', en: 'English -ble', words: [['increíble', 'in-kre-I-ble', 'incredible, amazing'], ['posible', 'po-SI-ble', 'possible'], ['terrible', 'te-RRI-ble', 'terrible'], ['amable', 'a-MA-ble', 'kind, friendly']] },
  { root: '-ante, -ente', en: 'English -ant, -ent', words: [['importante', 'im-por-TAN-te', 'important'], ['interesante', 'in-te-re-SAN-te', 'interesting'], ['restaurante', 'rres-taw-RAN-te', 'restaurant'], ['diferente', 'di-fe-REN-te', 'different'], ['inteligente', 'in-te-li-HEN-te', 'intelligent']] },
  { root: '-ía', en: 'English -y', words: [['tecnología', 'tek-no-lo-HI-a', 'technology'], ['policía', 'po-li-SI-a', 'police'], ['energía', 'e-ner-HI-a', 'energy'], ['farmacia', 'far-MA-sya', 'pharmacy'], ['familia', 'fa-MI-lya', 'family']] },
  { root: '-ario', en: 'English -ary', words: [['aniversario', 'a-ni-ber-SA-ryo', 'anniversary'], ['diccionario', 'dik-syo-NA-ryo', 'dictionary'], ['vocabulario', 'bo-ka-bu-LA-ryo', 'vocabulary'], ['salario', 'sa-LA-ryo', 'salary']] },
  { root: '-oso', en: 'English -ous', words: [['delicioso', 'de-li-SYO-so', 'delicious'], ['famoso', 'fa-MO-so', 'famous'], ['nervioso', 'ner-BYO-so', 'nervous'], ['generoso', 'he-ne-RO-so', 'generous']] },
  { root: '-ista', en: 'English -ist', words: [['turista', 'tu-RIS-ta', 'tourist'], ['artista', 'ar-TIS-ta', 'artist'], ['dentista', 'den-TIS-ta', 'dentist']] },
  { root: '-ema, -ama', en: 'English -em, -am', words: [['problema', 'pro-BLE-ma', 'problem'], ['sistema', 'sis-TE-ma', 'system'], ['programa', 'pro-GRA-ma', 'program']], note: 'These end in -a but are masculine: el problema.' },
  { root: '-ico', en: 'English -ic, -ical', words: [['médico', 'ME-di-ko', 'doctor; medical'], ['fantástico', 'fan-TAS-ti-ko', 'fantastic'], ['público', 'PU-bli-ko', 'public'], ['música', 'MU-si-ka', 'music']] },
  { root: '-al', en: 'English -al (the same)', note: 'Many words are simply the same, said the Spanish way.', words: [['hospital', 'os-pi-TAL', 'hospital'], ['final', 'fi-NAL', 'final, end'], ['normal', 'nor-MAL', 'normal'], ['capital', 'ka-pi-TAL', 'capital']] },
];
