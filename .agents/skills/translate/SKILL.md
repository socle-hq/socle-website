---
name: translate
description: Put a text of a Socle project (website, app, changelog) into its other languages, or check a translation. Use it whenever a text that exists in several languages is added or changed, and when a language is added. The base text is written first with the write skill.
---

# Translating for Socle

The result must read as if a professional had written it in that language, never as a translation.
The same file is used in every Socle repository, like the `write` skill: change it in one, copy it to the others.

This skill is steps 3 and 4 of the process described in the `write` skill: write, review, translate, review each language. When the maintainer asks to review texts that exist, read every language, give one list and wait for an answer before changing anything.

## 1. Start from a good base text

The base language gives the meaning, not the wording. In Socle it is English. An unclear base gives six unclear texts, so first write or review it with the `write` skill (`.agents/skills/write/SKILL.md`). If you find a problem in it while translating, correct the base, then every language.

## 2. Write each language

1. Know where the text appears (button, title, label under an icon, sentence) and how much room it has.
2. Put the base text aside and write what a native speaker would say in that place. The order, the number of words and the image can change; the meaning cannot.
3. Use the project's own words (section 4), the same word for the same thing everywhere.
4. Copy the names of system menus and buttons from the system (section 5).
5. Do every language in the same change.

## 3. Reread, without the English

Review each language as if it were the only one, with the two reviews of the `write` skill (each text alone, then the whole page). A sentence that sounds translated is written again, even if it is correct.

Then read all the languages side by side: same meaning, same facts, same promise, nothing added.

## 4. Words and form of address

| | Address | Variety | Queue | Tools | Settings | Levels |
|---|---|---|---|---|---|---|
| French | vous | international | File d'attente | Outils | Paramètres | Léger, Recommandé, Fort |
| German | Sie | standard | Warteschlange | Werkzeuge | Einstellungen | Leicht, Empfohlen, Stark |
| Spanish | tú | neutral: "video", "equipo", never "vídeo", "ordenador" | Cola | Herramientas | Ajustes | Ligero, Recomendado, Fuerte |
| Portuguese | você | Brazil | Fila | Ferramentas | Configurações | Leve, Recomendado, Forte |
| Indonesian | Anda | standard | Antrean | Alat | Pengaturan | Ringan, Disarankan, Kuat |

- The app is the reference for every other word: `locales/<lang>/main.ftl` in socle-tools. Look there before choosing a word. If the app's word is wrong, say so to the maintainer: it changes in the app first.
- "Socle" and "Socle Tools" are never translated. File names and formats stay as they are.
- Each language keeps its own marks: « … » with non-breaking spaces and a space before : ; ? ! in French, „…“ in German, "¿…?" and "¡…!" in Spanish, decimal comma in all five, "Mo" for MB in French.

## 5. Names of menus, buttons, folders and keys

Never translate them by hand: people look for the exact words on their screen.

- **macOS:** the page of support.apple.com in that language. French: "menu Apple", not "menu Pomme".
- **Linux:** the translations of GNOME Files, `po/<lang>.po` in GNOME/nautilus.
- **Windows:** Microsoft's help pages are often machine-translated. Compare with guides that show the real window.
- **Keys:** "Strg" in German, not "Ctrl".

If a name cannot be checked, tell the maintainer which one. Do not guess in silence.

## 6. Files

- **App (`main.ftl`, Fluent):** keep every key and every `{ $variable }` exactly. Do not build a sentence from pieces. Keep the plural branches the file already has; the noun itself does not change in Indonesian.
- **Changelog:** same versions and same parts as the root `CHANGELOG.md`, with the headings already used in that language.
- **Website (`src/i18n.ts`, `src/tools.ts`):** tool names are copied from the app. Check the page descriptions, share texts and texts for screen readers too: they are not visible on the page and are easy to forget.

## 7. Look at it on screen

Open every language where the text appears, on phone, tablet and desktop, menus and tabs open:

- nothing cut or overflowing, no word alone on the last line of a title or label;
- a title takes about the same number of lines in every language. If one is longer, find a shorter natural wording before changing the style.

## 8. Report

Give the maintainer the texts that changed, what each one means when it is not in a language they read, and the names that could not be checked. Say that a text was reviewed by a native speaker only if it was.
