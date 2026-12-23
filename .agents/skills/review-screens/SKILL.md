---
name: review-screens
description: Check how a website looks and works on every screen, phone, tablet, laptop and large screen, in light and dark and in every language, before showing it or putting it online. Use it after any visible change (page, section, text, image, style), when a page is created, when a language is added, and when the maintainer asks for a review of the screens.
---

# Checking a site on every screen

The maintainer should never be the one who finds a cut word or a badly placed picture. Look before you show.

It works for any site. The rules of one project (themes, languages, pages, design choices) are in its `AGENTS.md`, and they win. The wording is not judged here: use the `write-content` and `translate-content` skills.

## 1. Know what to check

- **What changed**, and everything that uses the same component, style or text: a change made for one page often reaches others.
- **Which pages, languages and themes exist.** List them from the project, not from memory.
- **Full review or change?** After a change: the parts it touched, closely, then the whole page once. For a full review, a new page or a new language: everything.

Check the built site, not only the development server, and make sure it is the latest build.

## 2. The screens

| Screen | Size | What usually breaks |
|---|---|---|
| Small phone | 320 and 360 wide | long words, two buttons side by side |
| Phone | 390 × 844 | order of the blocks, menu, text size |
| Phone on its side | 844 × 390 | fixed header that hides the page, menus that do not scroll |
| Tablet | 768 and 834 wide | columns too narrow, gaps between two layouts |
| Small laptop | 1024 | header full, two columns squeezed |
| Desktop | 1440 × 900 | alignment, what is seen before scrolling |
| Large screen | 1920 and 2560 wide | lines too long, content lost in the middle, blurred images |

Check also just under and just over each width where the layout changes (the `@media` values in the styles).

## 3. Let the script find what can be measured

The site must be served locally or online, and Playwright installed.

```bash
node .agents/skills/review-screens/scripts/check.mjs http://localhost:8080 --pages /,/about/ --out /tmp/screens
```

It opens each page at each width, reports the problems below and saves full-page pictures in light and dark.

- `overflow`: the page moves sideways, or an element goes past the edge.
- `cut`: a text is larger than its box.
- `alone`: one short word alone on the last line of a title, a button or a short text.
- `hyphen`: a word cut at its hyphen ("e-" / "mail").
- `small`: a button or link that is small (under 24 px) and too close to another one for a finger.
- `image`, `error`: an image that does not load, an error in the page.

Options: `--widths 390,768,1440`, `--themes light`, `--no-pictures`. A report with nothing in it is not a finished check: it does not see whether something is ugly, badly aligned or unclear.

## 4. Look at the pictures, close up

Open the pictures. For a change, crop each touched part at phone, tablet and desktop size and look at it large. Put the languages side by side in one image: differences are seen at once.

- **Edges:** even margins on all sides, nothing stuck to an edge or cut by its frame.
- **Alignment:** what should line up does: icons with their text, columns, buttons in a row.
- **Text:** clean line breaks, comfortable length, readable size, enough contrast in both themes.
- **Sizes:** titles of the same level have the same size, and a title is larger than what it introduces.
- **Images:** sharp, whole, not stretched, readable or at least recognisable on a phone.
- **Space:** the same rhythm between sections, no large hole, nothing squeezed.
- **Longest language:** buttons, menus and labels hold in it.
- **Both themes:** no text, border, logo or picture that disappears.

## 5. Use it, do not only look

A closed menu hides its mistakes. On a phone and on a desktop:

- open every menu, list, tab, "read more" and window, and look at each one open;
- press each button and link: right place, visible reaction, nothing hidden under the header;
- fill in and send forms, with a mistake too: the error is next to its field, the keyboard does not hide it;
- go through the page with the Tab key: visible focus, logical order;
- turn on reduced motion: nothing is missing or stays hidden;
- look at what depends on the visitor: language, theme, system, first visit.

Check in Safari and Firefox too when they are available. If only one browser could be used, say it.

## 6. Correct, then check again

Correct the cause, not the one screen where it was seen: the same problem is often at other widths and in other languages. A shorter natural wording comes before a change of style. After each correction, run the script again and look again at what it touched: a correction often moves something else.

## 7. Report

Say in a few lines:

- what was checked: pages, sizes, themes, languages, browsers;
- what was found and corrected;
- what remains, with a picture and a proposal;
- what was **not** checked. Never say "everything is checked" for a part you did not open.

When the maintainer finds a problem that this list missed, correct it everywhere, and propose a line to add here if it can happen on any site.
