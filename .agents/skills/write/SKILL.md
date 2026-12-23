---
name: write
description: Write or review any text people will see in a site or an app (titles, buttons, labels, paragraphs, error messages, help, share texts, changelogs), in any language, even when the project has only one. Use it before a text is first written, whenever one is changed, and when a page is built or redesigned.
---

# Writing text people understand at once

The reader must understand each text the first time, without help, and find nothing odd in it. The maintainer should not have to correct wording afterwards: the review below is part of writing, not an extra step.

This skill works for any project and any language. Rules of one project (tone, "tu" or "vous", chosen words) are in its `AGENTS.md`, and they win. If the text exists in several languages, write the base language with this skill, then use the `translate` skill.

## 1. Before writing

Know these four things. Look for them in the project first; ask only if a wrong guess would change the text.

- **Who reads it**, and what they already know.
- **Where it appears:** title, button, label under an icon, sentence, error. How much room there is, and what is next to it.
- **What the reader must understand or do.** One thing per text.
- **What is true.** Check facts in the product, not in memory. Never invent a figure, a quote, a feature or a promise.

## 2. Write

- **Use the expression people really use.** A sentence can be correct and still be one nobody says. Think of how a person would say it to a friend in that language, then write that.
- Short sentences, one idea each. Say what it does, not how the reader should feel.
- Everyday words. A technical word stays only if the readers use it themselves; otherwise say what it means for them.
- Write in the language directly. Do not think in English and convert: it leaves odd sentences even in a site with one language.
- A button says what happens when it is pressed. An error says what happened and what to do next.
- Leave out what the reader already knows or can work out alone.
- No advert words (powerful, seamless, effortless, discover, unlock, elevate, revolutionary, and their equivalents in every language).
- No machine habits: three items for rhythm, "not just X, but Y", rhetorical questions, dashes for effect, a last sentence that repeats the others.

## 3. Review every text alone

Take each text out of the page, titles and small labels included, and read it as someone who has never heard of the project. Ask:

1. **Would someone say this?** Read it aloud. If you would not say it, write it again.
2. **Who or what?** "It", "they", "the", "this" must point to one thing only.
3. **Can it mean something else?** Look for the second meaning on purpose, project names that are common words included.
4. **Is it true exactly as written?** Watch "all", "most", "never", "nothing".
5. **Would a neighbour know every word?**
6. **Does it say something?** If removing it loses nothing, remove it.

One "no" is enough: rewrite the text, then ask all six again.

## 4. Review the whole page

- The same thing has the same name everywhere, and one name is used for one thing.
- The reader is addressed in the same way from start to end.
- Read only the titles, in order: they tell the story of the page.
- No sentence says again what another one said.
- Texts that are not visible count too: page description, share text, texts for screen readers.
- On screen, on phone and desktop: nothing cut, no word alone on the last line of a title or label. A shorter natural wording comes before a change of style.

## 5. When in doubt

Do not let a weak sentence through in silence. Show the maintainer the text, say in a few words what bothers you, and give two wordings with the one you recommend.

When handing over a page, list the texts that are new or changed, so they can be read in one go.

## 6. Real corrections

Each of these was written, looked fine, and had to be corrected. Learn the kind of mistake, not the sentence.

| Before | Problem | After |
|---|---|---|
| Someone else's server | Whose? Reads oddly as a label | A website's server |
| The website's server | "The" makes it one known site | A website's server |
| Most websites send your files to their servers | Not true: most websites do not | Most online tools send your files to their servers |
| The app isn't signed yet | Technical word: signed by whom? | The app doesn't have an Apple or Microsoft certificate yet |
| It only removes the mark | What is "it"? | This line only removes the mark |
| Lancez la ligne, puis ouvrez-la | Opens the line or the app? | Exécutez la ligne, puis rouvrez l'app |
| A video for a message | The idea does not come across | A video that's easy to send |
| Type what you want | Want what? | Type what you want to do |
| Un projet Socle | "Socle" is a common word: "a base project" | Un projet de Socle |
| Ne collectent rien sur vous | Vague | Ne collectent aucune donnée sur vous |
| Installs on a computer. Open this page on a computer to download it | The second sentence is obvious | Installs on a computer |

When the maintainer corrects a text, fix every other text with the same mistake. If the mistake is of a new kind, propose a line for this table.
