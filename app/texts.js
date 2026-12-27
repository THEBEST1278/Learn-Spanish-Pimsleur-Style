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
  // ----- B1 -----
  { key: "grandma-story", level: "B1", after: "used-to", voice: "female", title: "When I was a girl", kind: "A memory", lines: [
    ["cuando era niña, vivía en un pueblo muy chico.", "KWAN-do E-ra NI-nya, bi-BI-a en un PWE-blo muy CHI-ko.", "When I was a girl, I lived in a very small town."],
    ["no había luz, y en la noche mi papá nos contaba historias.", "no a-BI-a lus, i en la NO-che mi pa-PA nos kon-TA-ba is-TO-ryas.", "There was no electricity, and at night my dad told us stories."],
    ["mis hermanos y yo caminábamos una hora para llegar a la escuela.", "mis er-MA-nos i yo ka-mi-NA-ba-mos U-na O-ra PA-ra ye-GAR a la es-KWE-la.", "My brothers and I walked an hour to get to school."],
    ["un día empezó a llover y el río creció mucho.", "un DI-a em-pe-SO a yo-BER i el RRI-o kre-SYO MU-cho.", "One day it started to rain and the river rose a lot."],
    ["no podíamos regresar, y un señor nos llevó en su caballo.", "no po-DI-a-mos rre-gre-SAR, i un se-NYOR nos ye-BO en su ka-BA-yo.", "We couldn't go back, and a man took us on his horse."],
    ["hoy hay un puente, pero todavía me acuerdo de ese caballo.", "oy ay un PWEN-te, PE-ro to-da-BI-a me a-KWER-do de E-se ka-BA-yo.", "Today there's a bridge, but I still remember that horse."],
  ], questions: [
    ["How did the children get to school?", "On foot", "By bus", "On horseback"],
    ["Why couldn't they go home?", "The river had risen", "It was dark", "The bridge had broken"],
    ["What is there today that wasn't there before?", "A bridge", "A school", "A river"],
  ] },
  { key: "apartment-ad", level: "B1", after: "renting", voice: "male", title: "Apartment for rent", kind: "An ad", lines: [
    ["se renta departamento en el centro, cerca del metro.", "se RREN-ta de-par-ta-MEN-to en el SEN-tro, SER-ka del ME-tro.", "Apartment for rent downtown, near the metro."],
    ["dos recámaras, un baño y cocina con estufa y refri.", "dos rre-KA-ma-ras, un BA-nyo i ko-SI-na kon es-TU-fa i RRE-fri.", "Two bedrooms, one bathroom, and a kitchen with stove and fridge."],
    ["renta: ocho mil pesos al mes, más un mes de depósito.", "RREN-ta: O-cho mil PE-sos al mes, mas un mes de de-PO-si-to.", "Rent: eight thousand pesos a month, plus one month's deposit."],
    ["el agua está incluida; la luz y el internet, no.", "el A-gwa es-TA in-KLWI-da; la lus i el in-ter-NET, no.", "Water is included; electricity and internet are not."],
    ["no se aceptan mascotas.", "no se a-SEP-tan mas-KO-tas.", "No pets."],
    ["para verlo, llame después de las seis de la tarde.", "PA-ra BER-lo, YA-me des-PWES de las seys de la TAR-de.", "To see it, call after six in the evening."],
  ], questions: [
    ["You have a dog. Can you rent it?", "No, pets aren't allowed", "Yes", "Only with a bigger deposit"],
    ["What do you pay for separately?", "Electricity and internet", "Water", "Nothing"],
    ["When should you call?", "After six in the evening", "Before six", "In the morning"],
  ] },
  { key: "complaint-mail", level: "B1", after: "complaints", voice: "female", title: "An e-mail to a store", kind: "An e-mail", lines: [
    ["buenos días. hace dos semanas compré una lámpara en su tienda.", "BWE-nos DI-as. A-se dos se-MA-nas kom-PRE U-na LAM-pa-ra en su TYEN-da.", "Good morning. Two weeks ago I bought a lamp in your store."],
    ["me dijeron que llegaba en tres días, pero llegó ayer.", "me di-HE-ron ke ye-GA-ba en tres DI-as, PE-ro ye-GO a-YER.", "They told me it would arrive in three days, but it arrived yesterday."],
    ["además, llegó rota y no es del color que pedí.", "a-de-MAS, ye-GO RRO-ta i no es del ko-LOR ke pe-DI.", "Also, it arrived broken, and it isn't the color I ordered."],
    ["llamé dos veces, pero nadie me ayudó.", "ya-ME dos BE-ses, PE-ro NA-dye me a-yu-DO.", "I called twice, but nobody helped me."],
    ["quisiera que me la cambiaran o que me devolvieran mi dinero.", "ki-SYE-ra ke me la kam-BYA-ran o ke me de-bol-BYE-ran mi di-NE-ro.", "I would like you to exchange it or give me my money back."],
    ["gracias por su ayuda. Ana Torres", "GRA-syas por su a-YU-da. A-na TO-rres", "Thank you for your help. Ana Torres"],
  ], questions: [
    ["What did Ana buy?", "A lamp", "A table", "A phone"],
    ["How many things went wrong with the lamp itself?", "Two: broken, and the wrong color", "One: it was broken", "None: it was only late"],
    ["What does she want?", "A new one or her money back", "A discount", "A phone call"],
  ] },
  { key: "lost-wallet", level: "B1", after: "he-said", voice: "male", title: "The wallet", kind: "A story", lines: [
    ["Mateo iba en el camión cuando vio una cartera en el piso.", "ma-TE-o I-ba en el ka-MYON KWAN-do byo U-na kar-TE-ra en el PI-so.", "Mateo was on the bus when he saw a wallet on the floor."],
    ["adentro había mucho dinero y la foto de una familia.", "a-DEN-tro a-BI-a MU-cho di-NE-ro i la FO-to de U-na fa-MI-lya.", "Inside there was a lot of money and a photo of a family."],
    ["un amigo le dijo: si yo fuera tú, no diría nada.", "un a-MI-go le DI-ho: si yo FWE-ra tu, no di-RI-a NA-da.", "A friend told him: if I were you, I wouldn't say anything."],
    ["pero Mateo buscó la dirección y fue a la casa esa misma noche.", "PE-ro ma-TE-o bus-KO la di-rek-SYON i fwe a la KA-sa E-sa MIS-ma NO-che.", "But Mateo looked for the address and went to the house that same night."],
    ["abrió una señora. cuando vio la cartera, empezó a llorar.", "a-BRYO U-na se-NYO-ra. KWAN-do byo la kar-TE-ra, em-pe-SO a yo-RAR.", "A lady opened. When she saw the wallet, she began to cry."],
    ["le contó que era el dinero para la operación de su hijo.", "le kon-TO ke E-ra el di-NE-ro PA-ra la o-pe-ra-SYON de su I-ho.", "She told him it was the money for her son's operation."],
    ["le preguntó cómo le podía pagar. él dijo: con un café.", "le pre-gun-TO KO-mo le po-DI-a pa-GAR. el DI-ho: kon un ka-FE.", "She asked him how she could repay him. He said: with a coffee."],
  ], questions: [
    ["Where did Mateo find the wallet?", "On a bus", "In a café", "At the lady's house"],
    ["What did his friend think he should do?", "Say nothing", "Go to the police", "Look for the address"],
    ["What was the money for?", "A son's operation", "A trip", "The rent"],
    ["What did Mateo ask for?", "A coffee", "Money", "Nothing"],
  ] },
  { key: "prayer-letter", level: "B1", after: "sharing-faith", voice: "female", title: "News from a friend", kind: "A letter", lines: [
    ["querida Sara: espero que tú y tu familia estén bien.", "ke-RI-da SA-ra: es-PE-ro ke tu i tu fa-MI-lya es-TEN byen.", "Dear Sara: I hope you and your family are well."],
    ["te cuento que mi mamá ya salió del hospital, gracias a Dios.", "te KWEN-to ke mi ma-MA ya sa-LYO del os-pi-TAL, GRA-syas a dyos.", "I want to tell you that my mom is out of the hospital now, thank God."],
    ["cuando estaba enferma, yo tenía mucho miedo y no podía dormir.", "KWAN-do es-TA-ba en-FER-ma, yo te-NI-a MU-cho MYE-do i no po-DI-a dor-MIR.", "When she was sick, I was very afraid and couldn't sleep."],
    ["una noche leí un versículo: no tengas miedo, porque yo estoy contigo.", "U-na NO-che le-I un ber-SI-ku-lo: no TEN-gas MYE-do, POR-ke yo es-TOY kon-TI-go.", "One night I read a verse: do not be afraid, for I am with you."],
    ["desde ese día sentí paz. sé que estabas orando por nosotros.", "DES-de E-se DI-a sen-TI pas. se ke es-TA-bas o-RAN-do por no-SO-tros.", "From that day I felt peace. I know you were praying for us."],
    ["ojalá pudieras venir en Navidad. ¡te extrañamos!", "o-ha-LA pu-DYE-ras be-NIR en na-bi-DAD. ¡te eks-tra-NYA-mos!", "I wish you could come at Christmas. We miss you!"],
  ], questions: [
    ["How is the friend's mother now?", "Out of the hospital", "Still in the hospital", "Coming to visit Sara"],
    ["What helped her friend sleep again?", "A verse she read", "A medicine", "A phone call"],
    ["What does she wish?", "That Sara could come at Christmas", "That Sara would write more", "That she could travel"],
  ] },
];
