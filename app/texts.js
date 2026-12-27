// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Spanish, pronunciation guide, meaning]
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["abierto", "a-BYER-to", "Open"],
    ["cerrado hoy", "se-RRA-do oy", "Closed today"],
    ["salida", "sa-LI-da", "Exit"],
    ["baño", "BA-nyo", "Toilet"],
    ["farmacia", "far-MA-sya", "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Ana introduces herself", kind: "An introduction", lines: [
    ["¡hola! me llamo Ana.", "¡O-la! me YA-mo A-na.", "Hello! My name is Ana."],
    ["vivo en Guadalajara.", "BI-bo en gwa-da-la-HA-ra.", "I live in Guadalajara."],
    ["tengo treinta años y soy maestra.", "TEN-go TREYN-ta A-nyos i soy ma-ES-tra.", "I'm thirty, and I'm a teacher."],
    ["estoy casada y tengo dos hijos.", "es-TOY ka-SA-da i TEN-go dos I-hos.", "I'm married and I have two children."],
    ["me gusta la música.", "me GUS-ta la MU-si-ka.", "I like music."],
  ], questions: [
    ["How old is Ana?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["¡hola! perdón, llego tarde.", "¡O-la! per-DON, YE-go TAR-de.", "Hi! Sorry, I'm late."],
    ["está lloviendo mucho.", "es-TA yo-BYEN-do MU-cho.", "It's raining a lot."],
    ["estoy en el camión.", "es-TOY en el ka-MYON.", "I'm on the bus."],
    ["llego al café en diez minutos.", "YE-go al ka-FE en dyes mi-NU-tos.", "I'll be at the café in ten minutes."],
    ["¡tengo mucha hambre! ¡hasta luego!", "¡TEN-go MU-cha AM-bre! ¡AS-ta LWE-go!", "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "shopping", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["por favor, ve al mercado.", "por fa-BOR, be al mer-KA-do.", "Please go to the market."],
    ["necesitamos pan, leche y huevos.", "ne-se-si-TA-mos pan, LE-che i WE-bos.", "We need bread, milk and eggs."],
    ["y un kilo de jitomates.", "i un KI-lo de hi-to-MA-tes.", "And a kilo of tomatoes."],
    ["no compres pescado: está muy caro.", "no KOM-pres pes-KA-do: es-TA muy KA-ro.", "Don't buy fish: it's too expensive."],
    ["¡gracias! nos vemos en la noche.", "¡GRA-syas! nos BE-mos en la NO-che.", "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past-1", voice: "female", title: "A message from Oaxaca", kind: "A message", lines: [
    ["¡hola! ahora estoy en Oaxaca.", "¡O-la! a-O-ra es-TOY en wa-HA-ka.", "Hi! I'm in Oaxaca now."],
    ["es mi primera vez aquí, y está muy bonito.", "es mi pri-ME-ra bes a-KI, i es-TA muy bo-NI-to.", "This is my first time here, and it's very beautiful."],
    ["ayer fui al museo.", "a-YER fwi al mu-SE-o.", "Yesterday I went to the museum."],
    ["la comida está muy buena y es barata.", "la ko-MI-da es-TA muy BWE-na i es ba-RA-ta.", "The food is very good, and it's cheap."],
    ["mañana va a llover, entonces me quedo en el hotel.", "ma-NYA-na ba a yo-BER, en-TON-ses me KE-do en el o-TEL.", "Tomorrow it will rain, so I'm staying at the hotel."],
    ["¡te extraño!", "¡te eks-TRA-nyo!", "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["¡hola, mi amor! ¿cómo estás hoy?", "¡O-la, mi a-MOR! ¿KO-mo es-TAS oy?", "Hello, my dear! How are you today?"],
    ["tu mamá dice que tienes fiebre.", "tu ma-MA DI-se ke TYE-nes FYE-bre.", "Your mum says you have a fever."],
    ["toma té y duerme mucho.", "TO-ma te i DWER-me MU-cho.", "Drink tea and sleep a lot."],
    ["no vayas al trabajo mañana.", "no BA-yas al tra-BA-ho ma-NYA-na.", "Don't go to work tomorrow."],
    ["oro por ti todos los días.", "O-ro por ti TO-dos los DI-as.", "I pray for you every day."],
    ["¡que te mejores! ¡Dios te bendiga!", "¡ke te me-HO-res! ¡dyos te ben-DI-ga!", "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["un día, Lupita fue al mercado.", "un DI-a, lu-PI-ta fwe al mer-KA-do.", "One day Lupita went to the market."],
    ["de repente dijo: \"¿dónde está mi cartera?\"", "de rre-PEN-te DI-ho: \"¿DON-de es-TA mi kar-TE-ra?\"", "Suddenly she said: “Where is my wallet?”"],
    ["estaba muy preocupada.", "es-TA-ba muy pre-o-ku-PA-da.", "She was very worried."],
    ["un señor dijo: \"¿es su cartera?\"", "un se-NYOR DI-ho: \"¿es su kar-TE-ra?\"", "A man said: “Is this your wallet?”"],
    ["\"¡sí! ¡gracias!\", dijo Lupita.", "\"¡si! ¡GRA-syas!\", DI-ho lu-PI-ta.", "“Yes! Thank you!” said Lupita."],
    ["al final estaba contenta. \"¡gracias a Dios!\"", "al fi-NAL es-TA-ba kon-TEN-ta. \"¡GRA-syas a dyos!\"", "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Lupita go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
