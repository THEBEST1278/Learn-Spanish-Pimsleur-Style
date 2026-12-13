// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Spanish, pronunciation, meaning]   gender marks {m|f} and {>m|f} as in course.js
// node tools/check_course.js checks these too.
window.SENTENCES = [
  { unit: 'greetings', items: [
    ['buenos días, ¿cómo estás?', 'BWE-nos DI-as, ¿KO-mo es-TAS?', 'Good morning, how are you?'],
    ['buenas noches, ¿cómo estás?', 'BWE-nas NO-ches, ¿KO-mo es-TAS?', 'Good evening, how are you?'],
    ['bien, ¿y tú?', 'byen, ¿i tu?', 'Fine, and you?'],
    ['no, gracias', 'no, GRA-syas', 'No, thank you.'],
    ['sí, por favor', 'si, por fa-BOR', 'Yes, please.'],
  ] },
  { unit: 'getting-by', items: [
    ['no hablo inglés', 'no A-blo in-GLES', "I don't speak English."],
    ['¿hablas español?', '¿A-blas es-pa-NYOL?', 'Do you speak Spanish?'],
    ['entiendo un poco', 'en-TYEN-do un PO-ko', 'I understand a little.'],
    ['no sé español', 'no se es-pa-NYOL', "I don't know Spanish."],
  ] },
  { unit: 'numbers', items: [
    ['uno, dos, tres', 'U-no, dos, tres', 'one, two, three'],
    ['cuatro, cinco, seis', 'KWA-tro, SIN-ko, seys', 'four, five, six'],
    ['siete, ocho, nueve', 'SYE-te, O-cho, NWE-be', 'seven, eight, nine'],
    ['diez, nueve, ocho', 'dyes, NWE-be, O-cho', 'ten, nine, eight'],
  ] },
  { unit: 'money', items: [
    ['cuesta veinte pesos', 'KWES-ta BEYN-te PE-sos', 'It costs twenty pesos.'],
    ['cuesta cincuenta pesos', 'KWES-ta sin-KWEN-ta PE-sos', 'It costs fifty pesos.'],
    ['no está caro', 'no es-TA KA-ro', "It's not expensive."],
    ['está muy barato', 'es-TA muy ba-RA-to', "It's very cheap."],
  ] },
  { unit: 'want-have-can', items: [
    ['quiero café', 'KYE-ro ka-FE', 'I want coffee.'],
    ['no quiero agua', 'no KYE-ro A-gwa', "I don't want water."],
    ['¿tienes wifi?', '¿TYE-nes WAY-fay?', 'Do you have wifi?'],
    ['no tengo café', 'no TEN-go ka-FE', "I don't have coffee."],
  ] },
  { unit: 'question-words', items: [
    ['¿dónde está?', '¿DON-de es-TA?', 'Where is it?'],
    ['¿quién es?', '¿kyen es?', 'Who is it?'],
    ['¿cuándo abre?', '¿KWAN-do A-bre?', 'When does it open?'],
    ['¿qué es?', '¿ke es?', 'What is it?'],
  ] },
  { unit: 'cafe', items: [
    ['dos cafés, por favor', 'dos ka-FES, por fa-BOR', 'Two coffees, please.'],
    ['un café sin leche', 'un ka-FE sin LE-che', 'A coffee without milk.'],
    ['un jugo para llevar', 'un HU-go PA-ra ye-BAR', 'A juice to go.'],
    ['café con azúcar', 'ka-FE kon a-SU-kar', 'Coffee with sugar.'],
  ] },
  { unit: 'food', items: [
    ['tengo mucha hambre', 'TEN-go MU-cha AM-bre', "I'm very hungry."],
    ['dos tacos sin carne', 'dos TA-kos sin KAR-ne', 'Two tacos without meat.'],
    ['¿qué me recomiendas?', '¿ke me rre-ko-MYEN-das?', 'What do you recommend? (to a friend)'],
    ['no pica mucho', 'no PI-ka MU-cho', "It's not very spicy."],
  ] },
  { unit: 'shopping', items: [
    ['¿me lo llevo?', '¿me lo YE-bo?', 'Shall I take it?'],
    ['está abierto', 'es-TA a-BYER-to', "It's open."],
    ['no está cerrado', 'no es-TA se-RRA-do', "It's not closed."],
    ['¿tiene una bolsa?', '¿TYE-ne U-na BOL-sa?', 'Do you have a bag?'],
  ] },
  { unit: 'directions', items: [
    ['está a la izquierda', 'es-TA a la is-KYER-da', "It's on the left."],
    ['está a la derecha', 'es-TA a la de-RE-cha', "It's on the right."],
    ['no está lejos', 'no es-TA LE-hos', "It's not far."],
    ['¿está cerca?', '¿es-TA SER-ka?', 'Is it close?'],
  ] },
  { unit: 'transport', items: [
    ['dos boletos, por favor', 'dos bo-LE-tos, por fa-BOR', 'Two tickets, please.'],
    ['al centro, por favor', 'al SEN-tro, por fa-BOR', 'Downtown, please.'],
    ['¿qué camión va al aeropuerto?', '¿ke ka-MYON ba al a-e-ro-PWER-to?', 'Which bus goes to the airport?'],
    ['me bajo en el centro', 'me BA-ho en el SEN-tro', "I'm getting off downtown."],
  ] },
  { unit: 'about-you', items: [
    ['vivo en México', 'BI-bo en ME-hi-ko', 'I live in Mexico.'],
    ['¿dónde trabajas?', '¿DON-de tra-BA-has?', 'Where do you work?'],
    ['tengo veinte años', 'TEN-go BEYN-te A-nyos', "I'm twenty."],
    ['no estoy {casado|casada}', 'no es-TOY {ka-SA-do|ka-SA-da}', "I'm not married."],
  ] },
  { unit: 'family', items: [
    ['tengo un hijo', 'TEN-go un I-ho', 'I have a son.'],
    ['tengo una hija', 'TEN-go U-na I-ha', 'I have a daughter.'],
    ['no tengo hijos', 'no TEN-go I-hos', "I don't have children."],
    ['ella es mi mamá', 'E-ya es mi ma-MA', 'She is my mom.'],
  ] },
  { unit: 'free-time', items: [
    ['me gusta la música', 'me GUS-ta la MU-si-ka', 'I like music.'],
    ['no me gusta el futbol', 'no me GUS-ta el FUT-bol', "I don't like soccer."],
    ['¿te gusta leer?', '¿te GUS-ta le-ER?', 'Do you like to read?'],
    ['me encanta la playa', 'me en-KAN-ta la PLA-ya', 'I love the beach.'],
  ] },
  { unit: 'days', items: [
    ['hoy es lunes', 'oy es LU-nes', 'Today is Monday.'],
    ['mañana es sábado', 'ma-NYA-na es SA-ba-do', 'Tomorrow is Saturday.'],
    ['ayer fue domingo', 'a-YER fwe do-MIN-go', 'Yesterday was Sunday.'],
    ['nos vemos el viernes', 'nos BE-mos el BYER-nes', 'See you on Friday.'],
  ] },
  { unit: 'telling-time', items: [
    ['son las dos', 'son las dos', "It's two o'clock."],
    ['son las dos y media', 'son las dos i ME-dya', "It's half past two."],
    ['a las nueve de la noche', 'a las NWE-be de la NO-che', 'At nine at night.'],
    ['en diez minutos', 'en dyes mi-NU-tos', 'In ten minutes.'],
  ] },
  { unit: 'weather', items: [
    ['hoy hace frío', 'oy A-se FRI-o', "It's cold today."],
    ['mañana hace calor', 'ma-NYA-na A-se ka-LOR', "It's hot tomorrow."],
    ['no está lloviendo', 'no es-TA yo-BYEN-do', "It's not raining."],
    ['hoy hace sol', 'oy A-se sol', "It's sunny today."],
  ] },
  { unit: 'feelings', items: [
    ['estoy muy {cansado|cansada}', 'es-TOY muy {kan-SA-do|kan-SA-da}', "I'm very tired."],
    ['no estoy triste', 'no es-TOY TRIS-te', "I'm not sad."],
    ['¿estás {>contento|contenta}?', '¿es-TAS {>kon-TEN-to|kon-TEN-ta}?', 'Are you happy?'],
    ['estoy muy bien', 'es-TOY muy byen', "I'm very well."],
  ] },
  { unit: 'health', items: [
    ['me duele mucho la cabeza', 'me DWE-le MU-cho la ka-BE-sa', 'My head hurts a lot.'],
    ['no me siento bien', 'no me SYEN-to byen', "I don't feel well."],
    ['¿dónde está el doctor?', '¿DON-de es-TA el dok-TOR?', 'Where is the doctor?'],
    ['necesito una farmacia', 'ne-se-SI-to U-na far-MA-sya', 'I need a pharmacy.'],
  ] },
  { unit: 'past-1', items: [
    ['ayer comí tacos', 'a-YER ko-MI TA-kos', 'Yesterday I ate tacos.'],
    ['fui al centro', 'fwi al SEN-tro', 'I went downtown.'],
    ['compré un café', 'kom-PRE un ka-FE', 'I bought a coffee.'],
    ['no dormí bien', 'no dor-MI byen', "I didn't sleep well."],
  ] },
  { unit: 'future-1', items: [
    ['voy a comer tacos', 'boy a ko-MER TA-kos', "I'm going to eat tacos."],
    ['mañana voy al centro', 'ma-NYA-na boy al SEN-tro', "Tomorrow I'm going downtown."],
    ['vamos a ir a la playa', 'BA-mos a ir a la PLA-ya', "We're going to go to the beach."],
    ['el lunes voy a trabajar', 'el LU-nes boy a tra-ba-HAR', "On Monday I'm going to work."],
  ] },
];
