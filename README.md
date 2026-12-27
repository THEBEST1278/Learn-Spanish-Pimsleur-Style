# Learn Spanish by Ear

*Aprende español de oído*

A free, audio-first course in **Mexican Spanish** for English speakers. It works like Pimsleur and
Anki combined: **you learn by listening and speaking, with no reading required at the start.**

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw, by way of
Learn Hebrew by Ear: the same method and engine, adapted for Spanish.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From week two: Letters.** Five minutes on how Mexicans say the letters.
4. **When you have spare minutes: Listen.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## The method

- **Words** is audio flashcards with spaced repetition (like Anki). Every phrase has two cards:
  *What does this mean?* (Spanish → English, trains the ear) and *How do you say…?* (English →
  Spanish, trains the mouth). Due cards come back just before you'd forget them.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation between Diego and Sofía
  ([app/dialogues.js](app/dialogues.js)): the conversation at natural speed, each line built up from its
  end, saying the line before you hear it, lines coming back at growing intervals, and the conversation
  again at the end.
- **Letters** teaches how Mexicans say the alphabet you already know
  ([app/letters.js](app/letters.js)): the five pure vowels, the letters that sound different from English
  (*h*, *j*, *ll*, *ñ*, *z*, *r* and *rr*…), and the written accent. **Read** shows phrases you already
  know by ear, written, to read aloud.
- **Listen** is practice the app marks for you, nothing self-rated: who a phrase is said to, sound
  pairs (*pero* / *perro*, *papa* / *papá*, *peso* / *piso*), and new sentences made only of words you know.
- **Patterns** (Words › Patterns): Spanish and English share thousands of words from Latin. English
  *-tion* is *-ción*, *-ty* is *-dad*, *-ly* is *-mente*: learn the pattern and guess the word.
- **Songs:** traditional Mexican songs, taught line by line: *Los pollitos dicen*, *Naranja dulce*,
  *Arroz con leche*, *Las mañanitas*, *De colores* and Psalm 23.
- **Follow along:** while Spanish plays, the text and its pronunciation guide are shown with the word
  being spoken lit up. Tap a word to hear it on its own and see what it means.

### The pronunciation guide

Each Spanish word has a guide written for English speakers, the stressed syllable in capitals:
*gracias* is *GRA-syas*, *buenas noches* is *BWE-nas NO-ches*. Vowels are always short and pure
(*a* as in father, *e* as in bet, *i* as in ski, *o* as in note without the glide, *u* as in rule).
*j* and *ge*/*gi* are a strong *h*, *ll* and *y* are *y*, *ñ* is *ny*, *z* and *ce*/*ci* are *s*, *v*
is *b*, and *rr* (and an *r* at the start of a word) is a rolled *rr*.

### Him or her

Some Spanish words change with who is speaking and who is being spoken to. "I'm tired" is *estoy
cansado* from a man and *estoy cansada* from a woman. "Are you tired?" is *¿estás cansado?* to a man and
*¿estás cansada?* to a woman. The app asks two things and fills in every phrase to match:

- **I speak as** a man or a woman: your own forms.
- **I'm talking to** a man or a woman: the listener's forms. The question says which it wants:
  *are you tired? (to a woman)*.

In a Talk lesson, each person speaks in their own forms and talks to the other.

### Native speaker audio

Wherever a native speaker has recorded a phrase, the app plays their recording instead of the computer
voice (learners can turn this off under More › Settings).

## Status

- **Phases 0 and 1:** the engine works for Spanish: computer voices (Microsoft's Jorge and Dalia, from
  Mexico), follow-along text with the pronunciation guide, both gender settings, native speaker audio.
- **Phase 2:** A1, Units 1 to 28 (greetings, numbers and pesos, the café, food, shopping and the
  tianguis, directions, the camión, metro and Uber, the airport, the hotel, family, free time and futbol,
  days and time, weather, feelings, health, the phone and WhatsApp, holidays, Mother's Day and the
  posadas, faith, reactions, around town, problems, opinions), each with a Talk conversation.
- **Phase 3:** spelling and sounds (Letters), Sounds flashcards and a list of every sound (the spelling
  that makes it, like the ñ in año, stands out in each word and lights up while it is said), Read, a
  printable chart.
- **Phase 4:** Listen drills (to him or to her, 12 sound pairs, 85 new sentences in 21 sets) and 12 word
  patterns.
- **Phase 5:** A2, Units 29 to 38 (past and future, want to / need to / can, a day's routine, verb
  patterns, but / because / if, already / never, telling a story), the How to use guide and Today card,
  six songs, and sync between devices.
- **Phase 6:** B1, Units 39 to 50 (how things used to be, what was going on, what had already happened,
  wishes and the subjunctive, opinions, what if, renting a place, work, complaints, the doctor, saying
  what others said, sharing your faith): 144 phrases, 12 longer conversations, 60 new sentences and 5
  longer texts to read. A native speaker has checked the phrases we were least sure of; the rest still needs a read.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Spanish the engine needs: codes, voices, gender forms
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          spelling and sounds, for the Letters tab
app/tones.js            the sound pairs for Listen › Tricky sounds (Spanish has no tones)
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        word stories, and the word patterns (Words › Patterns)
app/songs.js            the songs
app/native-audio.js     which phrases have native recordings (written by tools/add_native.py)
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
docs/recording-*.md     what to record (tools/recording_list.js)
docs/RECORDING-GUIDE.md how to record your voice, step by step
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

Add an item to a unit in `app/course.js`:

```js
{ id: 'want-coffee', en: 'I want a coffee', th: 'quiero un café', rom: 'KYE-ro un ka-FE' },
```

`{male|female}` is the speaker's form, `{>to a man|to a woman}` the listener's. Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: pronunciation guide, gender marks, missing meanings
python tools/generate_audio.py      # computer voices for every new phrase and form
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

### Adding native recordings

See [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md). In short: record the phrases in
[docs/recording-male.md](docs/recording-male.md), name each file after the phrase's file name
(`1a2b3c4d5e.m4a`), put them in a folder and run:

```sh
python tools/add_native.py --voice male --by "Your name" path/to/folder
node tools/recording_list.js
sh tools/bump.sh
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Help tab links to it. To build it
yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

The app is plain static files: there is nothing to build. To publish with **GitHub Pages**: repository
**Settings › Pages**, source **Deploy from a branch**, branch `main`, folder `/ (root)`. On a free
GitHub plan the repository must be public. Personal links (`<site>/dana`) work through the 404 page.

**Sync between devices** runs on a small Cloudflare Worker (`worker/`). Its address is `syncUrl` in
`app/lang.js`, and it only accepts requests from the sites in `ALLOWED_ORIGINS` in
`worker/wrangler.toml`. A learner's progress is kept under the name in their personal link, so the same
link on a phone and a laptop shares progress, live. There are no passwords: the link is the key. On a new
device, the first screen also takes the name from a link (*Already learning on another device?*). To
redeploy: `cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
