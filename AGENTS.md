# Socle Tools website — instructions for agents

Read this before changing anything in this repository. Every agent follows it; `CLAUDE.md` only points here.

## What this is

- The public site of [Socle Tools](https://github.com/socle-hq/socle-tools), the first project of the Socle brand: an offline desktop app for files (PDF, images, video and audio), open source and free.
- Address: https://socle.heyramzy.com (set in `public/CNAME` and `astro.config.mjs`).
- Pages: home (hero, how it works in 3 steps, the promise, download, first launch help), tools (every tool of the current release, by category), what's new and privacy.
- Six languages, the same as the app: English (`/`), Français (`/fr/`), Deutsch (`/de/`), Español (`/es/`), Português (`/pt-br/`), Bahasa Indonesia (`/id/`).

## Stack and commands

- Astro 5.18.1, static output, `trailingSlash: 'always'`, `build.format: 'directory'`. pnpm 11.29.1 (`packageManager` in `package.json`).
- `pnpm install`, `pnpm dev` (http://localhost:4321), `pnpm build` (writes `dist/`). Without a global pnpm: `npx -y pnpm@11.29.1 build`.
- No test suite. Check a change by building, serving `dist/` (for example `python3 -m http.server` from `dist/`) and looking at it in a browser at phone (360, 390), tablet (768, 900), desktop (1280, 1440) and ultra-wide (2560×1080, 3440×1440) sizes, light and dark, in more than one language.

## Structure

- `src/pages/` — routes only. `index.astro`, `tools/`, `whats-new/`, `privacy/` for English; `[lang]/…` for the other languages; `sitemap.xml.ts` lists every page in every language.
- `src/components/` — `Page.astro` (home), `Tools.astro` (tools page), `WhatsNew.astro`, `Privacy.astro`, shared by every language; `Header.astro`, `Footer.astro` (also holds the shared client script: theme, segmented controls, menu and language list animations), `HeadCommon.astro` (meta, hreflang, share tags), `Sprite.astro` (inline Lucide icons).
- `src/i18n.ts` — every string of the home, header, footer, what's new and privacy pages, per language. Terms follow the app's own translations.
- `src/changelog.ts` — reads the What's new content at build time from the `main` branch of socle-tools: `CHANGELOG.md` (English, the reference) and `locales/<language>/CHANGELOG.md` (translations, English shown for a missing version). `## Unreleased` sections are ignored. Never copied by hand. The build fails if `CHANGELOG.md` can't be read; `SOCLE_TOOLS_REF=<branch>` reads another branch for a local check. `WhatsNew.astro` shows it; the latest version also appears at the top of the download section.
- `src/release.ts` — the installers' fixed names and their sizes, read at build time from the latest release (first byte only). A size GitHub doesn't give is left out; the build goes on.
- `src/tools.ts` — the tools page content per language: names and descriptions copied from the app's `locales/<lang>/main.ftl` in socle-tools.
- `src/styles/socle.css` — design tokens from the Socle design system. `src/styles/site.css` — page styles.
- `public/` — copied as is: brand files, fonts, app screenshots (`assets/screens/<language>/`, light and dark), share image, `CNAME`, `robots.txt`, licences.

## Workflow

- Work on `dev` (or a branch from it). Only `main` deploys: `.github/workflows/deploy.yml` publishes to GitHub Pages on every push to `main`.
- After a change: build, check (see above), commit and push to `dev`, then show the maintainer a preview.
- Before showing a change, look at every part it touched, up close, as the maintainer will: a screenshot of each changed element at phone, tablet and desktop sizes, light and dark. Check the details, not only that it renders: even margins on all sides, nothing stuck to an edge or cut by its frame, text and arrows that wrap cleanly, alignment with the elements around it. A picture placed in a frame (an app screen, an icon, a card) gets the same air on the left and on the right and never touches the frame. Fix what you find before showing it.
- Then look at the whole page, not only the change: titles of the same level have the same size, the page title is the largest, a title is always larger than what it introduces, and labels and buttons hold in the longest language.
- When app screens are made or replaced, check each one in its place on the page at four sizes: large screen (2560), desktop (1440), tablet (768) and phone (390), light and dark. It must be sharp, whole, centred in its frame, and its text readable or at least recognisable on a phone.
- Open and merge a pull request `dev` → `main` only when the maintainer says so. Several changes are usually grouped before one merge.
- `scripts/clean-branches.sh` deletes the merged branches on GitHub, except `main` and `dev`; the maintainer runs it. Leave GitHub's "Automatically delete head branches" setting off: it would delete `dev` too.
- Commit messages and documentation in English.
- Comments only where they are needed: a reason or a constraint the code can't show ("switch to main at 0.1.0"). No comment that repeats what the code says.

## Site rules

- No tracking, no analytics, no cookies, nothing loaded from other servers (fonts, scripts, images all self-hosted).
- Fonts: Hanken Grotesk and JetBrains Mono, self-hosted (SIL OFL). Icons: Lucide (ISC), inlined in `Sprite.astro`; licence in `public/assets/icons/`.
- Logos are used as they are: never redrawn, recoloured or cropped. No logo of another brand.
- Plain words: no internal tool names (FFmpeg, yt-dlp, qpdf) in the text.
- Only real app screenshots. No drawn or invented screens of the app.
- Never claim what is not true. The privacy text and the tools list must match the app's actual release.
- The visitor's language is never forced: each language has its own address; a visitor whose browser prefers another language is offered it once.
- Every language gets the same change: a string added or changed in one language is added or changed in all of them.
- It must work in every current browser (Safari on iPhone and Mac, Firefox, Chrome, Edge), not only Chromium.

## Writing the text

- Write the way a person talks to another person: short sentences, one idea each. Say what the app does, not how the visitor should feel.
- Do not tell visitors what they already know or can work out alone. Example: the phone note says "Socle Tools installs on a computer." and nothing more; the visitor knows how to open the page on a computer.
- No marketing words: powerful, seamless, effortless, discover, unlock, elevate, revolutionary, and their equivalents in every language.
- None of these habits: lists of three for rhythm, "not just X, but Y", rhetorical questions, dashes for effect, sentences that repeat what was just said.
- Never promise what the app does not do. No invented figures, quotes or testimonials.
- **Key rule: translate like a professional, never word for word.** English is the reference for the meaning, not for the wording. Before showing or merging any translated text:
  - Read each sentence alone, without the English. If it sounds translated, rewrite it the way a native speaker would say it.
  - Then ask what a reader who has never seen the English would understand. If it can mean something else, or nothing, change it. "Socle" is also a common word in French: "Un projet Socle" can read as "a base project", so write "Un projet de Socle".
  - Names of menus, buttons and folders in macOS, Windows and Linux are never translated by hand: copy them from the maker's own help pages in that language (French: "menu Apple", not "menu Pomme"). Sources: support.apple.com for macOS, the GNOME Files translations (`po/<lang>.po` in GNOME/nautilus) for Linux. Microsoft's help pages are often machine-translated: check a Windows button against guides that show the real window too. Keys too: "Strg" in German, not "Ctrl". If one can't be checked, say so to the maintainer.
  - Use the app's own words (`locales/<lang>/main.ftl` in socle-tools), and the same word for the same thing on every page.
  - Keep one form of address and one regional variety per language on the whole site: "vous" in French, "Sie" in German, "tú" and neutral Spanish ("video", "equipo"), "você" in Brazilian Portuguese, "Anda" in Indonesian.
  - Check every language, not only the one being discussed.
- Before keeping a text, read it aloud. If it sounds like an advert or a machine, write it again, more simply.

## Design rules

- Brand colours: Pine #0B4F4A and Pink #FF7AA2. Pink appears once per screen at most.
- One primary action per screen. Light and dark themes, chosen in the footer (system, light, dark).
- Motion only where it explains something or answers an action (the file trip in the hero lanes, button press, menu and language list open and close, First launch tab crossfade, segmented control highlight). No scroll-reveal or decorative animation. Nothing loops: the hero file trip plays once (again on hover or tap), the "How it works" demo plays one round of its three steps and rests on the last. All motion is off under `prefers-reduced-motion`.
- `[hidden]{display:none!important}` is global: toggle visibility with the `hidden` attribute, never against a class's `display`.
- Download buttons point to the fixed file names that socle-tools publishes with every release (`releases/latest/download/Socle-Tools-windows-x64-setup.exe`, `…-mac-apple-silicon.dmg`, `…-mac-intel.dmg`, `…-linux-x86_64.AppImage`), so they never change per release. They are plain links, not `Ext.astro`: a download opens no page. Linux's second button, Other formats, opens the release page (.deb).
- A link that leaves the site uses `Ext.astro`: it opens in a new tab and tells screen readers so. The up-right arrow is used sparingly, only where leaving the site would surprise (today: GitHub in the header).
- A page other than home has a back link that names a fixed destination ("Back to home"), never "previous page".
- Header: navigation shown above 900px; at 900px and below, a menu button with three uneven bars (20/14/8px) that become an X when open.
- Section rhythm comes from `--gap` (`clamp(72px, calc(9vw + 36px), 136px)`); do not add ad-hoc section margins.
- Hero title in languages other than English: capped at 14ch and a smaller size so it stays at about three lines on desktop.
- On a phone, the download section shows a short note that the app installs on a computer, and the "Other systems" link is hidden.

## Follow-ups

- At each app release, check the tools in `src/tools.ts` against the release. The version and the tool count in its texts are filled in automatically (`{version}` from the changelog, `{count}` from the list).
- When the tools list grows past about 25 to 30 tools, add a row of category links at the top of the tools page to jump to each category.
- The site is rebuilt only on a push to `main` (or a manual run of the Deploy workflow): a new version in the changelog shows on What's new after the next deploy.
- The "How it works" screens are made by `scripts/screens.mjs` from the app's 0.1 prototype (`socle-tools/design/`) and the app's own translations, in every language, light and dark, with a closer view for phones. Never edit them by hand: run the script again. It stops if a text has no translation, and writes `src/screens.json`, where the step 1 drop-zone overlay reads its position. Step 2 shows the tool choice screen (only the PDF part: three PDFs dropped), then Compress PDF. Replace them with captures of the real app when it matches; never a drawn screen.
- The hero has no badge above the title. A badge may come back for a release with news that speaks to everyone, linking to the What's new page (`/whats-new/#<version>`), never to GitHub release notes. Reuse its design, kept in commit e839aae (`.pill` in `src/styles/site.css`, markup in `src/components/Page.astro`):

  ```css
  .pill{display:inline-flex;align-items:center;gap:10px;padding:5px 12px 5px 6px;border:1px solid var(--line);border-radius:99px;text-decoration:none;font-size:13.5px;color:var(--muted-foreground);background:var(--surface)}
  .pill b{font:500 11.5px var(--font-mono);color:var(--primary-soft-foreground);background:var(--primary-soft);padding:3px 8px;border-radius:99px}
  .pill:hover{color:var(--foreground)}
  .pill svg{transition:transform .2s}.pill:hover svg{transform:translateX(2px)}
  ```

  ```html
  <a class="pill" href="…"><b>0.1</b>Text<svg width="14" height="14" aria-hidden="true"><use href="#i-arrow"/></svg></a>
  ```
