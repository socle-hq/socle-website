# Socle Tools website — instructions for agents

Read this before changing anything in this repository. Every agent follows it; `CLAUDE.md` only points here.

## What this is

- The public site of [Socle Tools](https://github.com/socle-hq/socle-tools), the first project of the Socle brand: an offline desktop app for files (PDF, images, video and audio), open source and free.
- Address: https://socle.heyramzy.com (set in `public/CNAME` and `astro.config.mjs`).
- Pages: home (hero, how it works in 3 steps, the promise, download, first launch help), tools (every tool of the current release, by category), one page for each of five tools (`/tools/<tool>/`), what's new and privacy.
- Six languages, the same as the app: English (`/`), Français (`/fr/`), Deutsch (`/de/`), Español (`/es/`), Português (`/pt-br/`), Bahasa Indonesia (`/id/`).

## Stack and commands

- Astro 5.18.1, static output, `trailingSlash: 'always'`, `build.format: 'directory'`. pnpm 11.29.1 (`packageManager` in `package.json`).
- `pnpm install`, `pnpm dev` (http://localhost:4321), `pnpm build` (writes `dist/`). Without a global pnpm: `npx -y pnpm@11.29.1 build`.
- No test suite. Check a change by building, serving `dist/` (for example `python3 -m http.server` from `dist/`) and looking at it in a browser at phone (360, 390), tablet (768, 900), desktop (1280, 1440) and ultra-wide (2560×1080, 3440×1440) sizes, light and dark, in more than one language.

## Structure

- `src/pages/` — routes only. `index.astro`, `tools/`, `whats-new/`, `privacy/` for English; `[lang]/…` for the other languages; `sitemap.xml.ts` lists every page in every language.
- `src/components/` — `Page.astro` (home), `Tools.astro` (tools page), `ToolPage.astro` (one tool), `WhatsNew.astro`, `Privacy.astro`, shared by every language; `Header.astro`, `Footer.astro` (also holds the shared client script: theme, segmented controls, menu and language list animations), `HeadCommon.astro` (meta, hreflang, share tags), `Sprite.astro` (inline Lucide icons).
- `src/i18n.ts` — every string of the home, header, footer, what's new and privacy pages, per language. Terms follow the app's own translations.
- `src/changelog.ts` — reads the What's new content at build time from the latest published release of socle-tools, whose tag GitHub gives in the redirect of a download link: `CHANGELOG.md` (English, the reference) and `locales/<language>/CHANGELOG.md` (translations, English shown for a missing version). `## Unreleased` sections are ignored. Never copied by hand. The build fails if `CHANGELOG.md` can't be read; `SOCLE_TOOLS_REF=<branch>` reads another branch for a local check. `WhatsNew.astro` shows it; the latest version also appears at the top of the download section.
- `src/release.ts` — the installers' fixed names and their sizes, read at build time from the latest release (first byte only). A size GitHub doesn't give is left out; the build goes on.
- `src/tools.ts` — the tools page content per language: names and descriptions copied from the app's `locales/<lang>/main.ftl` in socle-tools.
- `src/tool-pages.ts` — the pages for one tool, per language: search title and description, three steps, three short answers to what people wonder. Never a list of the options seen in the app: say why the reader needs it and what it changes for them. `toolPageIds` lists the tools that have a page; the tools page, the sitemap and the routes follow it. The address is the same in every language.
- `src/styles/socle.css` — design tokens from the Socle design system. `src/styles/site.css` — page styles.
- `public/` — copied as is: brand files, fonts, app screenshots (`assets/screens/<language>/`, light and dark), share image, `CNAME`, `robots.txt`, licences.
- `docs/WORDS.md` — the words, form of address and text files of Socle, read by both writing skills.
- `.agents/skills/` — `write-content` (how texts are written and reviewed), `translate-content` (how they are put into the other languages), and `review-screens` (how a page is checked on every screen), written for any project; `.claude/skills/` holds relative symlinks to them.

## Workflow

- Work on `dev` (or a branch from it). Only `main` deploys: `.github/workflows/deploy.yml` publishes to GitHub Pages on every push to `main`.
- After a change: build, review with the skills, commit and push to `dev`, then show the maintainer a preview.
- **Every visible change goes through the `review-screens` skill** (`.agents/skills/review-screens/SKILL.md`) before it is shown. Here: six languages, light and dark, home, tools, one-tool, what's new and privacy pages.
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
- It must work in every current browser (Safari on iPhone and Mac, Firefox, Chrome, Edge), not only Chromium.

## Writing the text

- **Every page, section and text goes through the `write-content` skill** (`.agents/skills/write-content/SKILL.md`), in any language, before it is shown.
- **Then the `translate-content` skill** (`.agents/skills/translate-content/SKILL.md`) for the other five languages. The base language is English.
- **The word list is `docs/WORDS.md`.** What is true only for Socle goes there, never in the skills: they are reused in other projects.
- `write-content`, `translate-content` and the word list are used in socle-tools too: a change to one goes to both repositories.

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
- Hero title: about three lines on desktop and phone, one sentence per line on tablet (600 to 960px). Languages other than English use a smaller size, and shrink with the screen under 375px.
- On a phone, the download section shows a short note that the app installs on a computer, and the "Other systems" link is hidden.

## Follow-ups

- At each app release, check the tools in `src/tools.ts` against the release. The version and the tool count in its texts are filled in automatically (`{version}` from the changelog, `{count}` from the list).
- When the tools list grows past about 25 to 30 tools, add a row of category links at the top of the tools page to jump to each category.
- The site is rebuilt only on a push to `main` (or a manual run of the Deploy workflow): run Deploy after each published release of the app, to show its version and its changelog. A later correction of the changelog on `main` of socle-tools shows with the next release.
- The "How it works" screens are made by `scripts/screens.mjs` from the app's 0.1 prototype (`socle-tools/design/`) and the app's own translations, in every language, light and dark, with a closer view for phones. Never edit them by hand: run the script again. It stops if a text has no translation, and writes `src/screens.json`, where the step 1 drop-zone overlay reads its position. Step 2 shows the tool choice screen (only the PDF part: three PDFs dropped), then Compress PDF. Replace them with captures of the real app when it matches; never a drawn screen.
- The one-tool screens (`<tool>-tool[-phone]-<theme>.webp`) are captures of the real app 0.0.13, cropped to the tool: no sidebar, no Back button. On phones, only the options, or the files above them. The options column is widened, and the video presets are stacked, so that no text wraps or is cut. On phones and tablets a narrower capture is used, where the maintainer agreed to shorten the hints (one example instead of four): it must stay readable, never squeezed. Take them again when a tool's screen changes, and update their heights in `src/tool-pages.ts`. Check the facts against the app too: formats, sizes, options.
- The pictures that open a tool page (`src/components/ToolArt.astro`) are drawn: real things (sheets of paper, a filmed bird), one movement, the one the tool makes. No people, floating icons or decorative shapes. No panel behind them: they sit on the page itself, like the rest of the site. One colour rule for all: the controls are pine, the file shown keeps its own natural colours (white paper, a bird in the morning light) and pink marks only what the tool gives (the clip that holds the merged file, the extracted sound); avoid terracotta, apricot and cream, which read as an AI look. The start must be the real kind of file: Extract audio opens on a filmed scene, never on something that is already sound (a record, a cassette); play is pressed, the bird sings, each note leaves its beak, crosses the edge of the video and lands as a bar, then the MP3 can be played (the browser makes the two notes, no file is loaded; never without a click). A document shown must look like an ordinary file: pure white paper, an everyday office typeface (Times, Calibri), a plain layout, real sentences in the reader's language, no handwriting font, no grey lines, no clip art. The finished picture alone must explain the tool. They play when they come into view and stay finished with reduced motion.
- A tool page can show a result (`result` in `src/tool-pages.ts`) in place of the screen and the steps: five seconds cut without re-encoding from the file the app made (`public/assets/examples/`), and the two real sizes. It plays once, and stays still with reduced motion. Never invent a size: put the file through the app. Compress video: Pexels video 1550080 (free to use, Pexels License), 4K, 37 s, 99.4 MB, “For a message” in 0.0.13 gives 8.3 MB.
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
