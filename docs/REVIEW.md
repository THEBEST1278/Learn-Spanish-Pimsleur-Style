# Checking the Spanish: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native Mexican's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would a Mexican actually say it this way?** The course teaches everyday spoken Mexican Spanish, not
   textbook Spanish. If people would say it differently, change it.
2. **Gender forms.** Some phrases have a male and a female version, written like `{cansado|cansada}`
   (the speaker) or `{>cansado|cansada}` (the person spoken to). Please check both.
3. **The pronunciation guide.** It is written for English speakers, the stressed syllable in capitals:
   *GRA-syas*, *BWE-nas NO-ches*. Is the stress right? Does it give a fair idea of the sound?
4. **The English meaning** and the short notes the narrator reads.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `whats-up`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **Spelling and sounds** in [app/letters.js](../app/letters.js): the key words and how each sound is described.
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Sound pairs** in [app/tones.js](../app/tones.js): pairs of words one sound apart (*pero* / *perro*).
- **Word patterns** in [app/etymology.js](../app/etymology.js): English and Spanish words that match.
- **Songs** in [app/songs.js](../app/songs.js): traditional lyrics, and their translations.

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `id-like-water` | *quisiera un agua*: natural, or *me da un agua*? |
| `stop-here` | Is *aquí, por favor* what people say to a taxi driver? Or *aquí me bajo*? |
| `ac-broken` | *el aire no funciona*: natural? |
| `transfer` | *¿aceptan transferencia?*: what people ask at a shop? |
| `cool`, `how-cool` | *¡qué padre!* and *¡qué chido!*: both fine for learners? |
| `count-me-in` | *me apunto*: common in Mexico, or more Spain? |
| `holiday-plans` | *el puente* for a long weekend: natural? |
| `call-back` | *te llamo luego* or *te marco al rato*? |
| `sunscreen` | *bloqueador* is the Mexican word? |
| `okay` | *¡órale!*: is "okay, sure" a fair meaning? |
| Pronunciation | The guide writes *ll* and *y* as *y*, and *z* and *ce/ci* as *s*. Good defaults? |
| `grandma-cooked` | *mi abuela cocinaba muy rico*: natural for cooking well? |
| `what-were-you-like` | *¿cómo eras de niño?*: right for "as a child"? |
| `so-you-know` | *para que sepas*: friendly, or a little rude? |
| `seems-so` | *me parece que sí* for "I think so", or just *creo que sí*? |
| `wouldve-been-better` | *habría sido mejor* or *hubiera sido mejor*: which do people say? |
| `if-were-you` | *si yo fuera tú* or *yo que tú*: which first? |
| `deposit` | *¿cuánto piden de depósito?*: natural on the phone? |
| `overcharged` | *me cobraron de más* |
| `how-solve` | *¿cómo lo podemos resolver?*: polite enough in a store? |
| `since-when-hurts` | *¿desde cuándo le duele?*: what a doctor asks? |
| `let-me-know` | *me avisas*: natural at the end of a chat? |
| `had-done` conversation | *una disculpa*, *ándale*, *¡sale!* and *yo invito* in the B1 conversations: used the right way? |
