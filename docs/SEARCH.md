# Search: notes

How the site is set up for search engines, and what to do outside the site. A note for later, not a rule for agents.

## On the site

- **Page title and hero do different jobs.** The hero speaks to people already on the site (the slogan). The page title (`<title>`) and description speak to people searching: they say what the app does, with the words people type (compress, convert, PDF, images, videos, offline), in every language.
- **The share title** (`og:title`, what WhatsApp or LinkedIn show) keeps the slogan: people read it, nobody searches for it.
- **Descriptions** stay at about 155 characters, the length Google shows, and cover every family of tools evenly (PDF, images, video, audio), not one favourite.
- **The words people type, and the app's own.** "Compress videos", not "shrink"; say it is an app ("logiciel" in French) for Windows, Mac and Linux.
- **Stay true.** "Offline" fits the app, but not every tool: Download media needs a connection. So the tools page says "free tools", not "offline tools".
- **Nothing by hand.** The version comes from the changelog, the tool count from `src/tools.ts`.
- **Structured data.** The home page describes the app to Google (`SoftwareApplication`), with its list of tools read from `src/tools.ts`.
- **Titles of the tool pages** use the words people type in that language, which may differ from the name in the app ("PDF verkleinern" for "PDF komprimieren").
- **Languages.** Every page exists in every language of the app and links the others (hreflang). The sitemap (`/sitemap.xml`) lists them all. A new page goes into `src/pages/sitemap.xml.ts`.
- **No questions section** on the home page: tried, removed, it repeated what the page already says. Worth it only for real questions the page doesn't answer.

## Google Search Console

The property is the domain `heyramzy.com`.

1. **Sitemaps:** in "Add a new sitemap", paste `https://socle.heyramzy.com/sitemap.xml` and Submit. Do it again after adding pages, so Google reads the list again.
2. **URL inspection:** paste an address in the top bar ("Inspect any URL"), wait, then "Request indexing". It only puts the page first in line; done on 21 December 2026 for `/`, `/fr/`, `/tools/` and `/fr/tools/`. Other languages are found through the sitemap and the language links. About 10 requests a day.
3. **After one or two weeks:**
   - Indexing > Pages: how many pages are indexed (all 54 is the goal) and why others are not yet.
   - Performance > Search results: the words people typed. Use them to adjust titles and descriptions.

## Outside the site

- **Bing Webmaster Tools** (bing.com/webmasters): import the Google Search Console setup. Also covers DuckDuckGo, Ecosia and Yahoo.
- **GitHub, socle-tools:** the site address in "Website", topics (`pdf`, `offline`, `privacy`, `image-converter`, `video-compression`, `open-source`), a link to the site at the top of the README.
- **AlternativeTo:** list Socle Tools as an alternative to the well-known online PDF and file tools.
- **Ideas, not decided:** Show HN on Hacker News, Reddit (r/opensource, r/privacy, r/linux, French communities), Product Hunt; the stores winget, Homebrew, Flathub.

## One page per tool

- Five tools have their own page, in every language: Convert images, Compress video, Extract audio, Compress PDF, Merge PDF. Each answers one search ("convert HEIC to JPG offline", "compress video for Discord").
- Each page carries the words people type in its title, its big title and its first sentence: "HEIC to JPG", "compress a video", "reduce the size", "MP4 to MP3", "extract audio", "compress a PDF", and what the same search says in each language ("MP4 in MP3 umwandeln", "video ke MP3"). They were read from the pages Google already shows for these searches, not from search volumes. Correct them with what Search Console shows, then decide whether other tools need a page.
- A page must say something of its own: formats, limits, what to choose. No near-copies.

## What to expect

A new site takes a few weeks to a few months to show up well. The first visitors come from the name "Socle Tools" and from links; generic words ("compress pdf") come later, against large sites.
