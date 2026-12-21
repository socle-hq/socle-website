# Socle Tools website — instructions for agents

Read this before changing anything in this repository. Every agent follows it; `CLAUDE.md` only points here.

## What this is

- The public site of [Socle Tools](https://github.com/socle-hq/socle-tools), the first project of the Socle brand: an offline desktop app for files (PDF, images, video and audio), open source and free.
- Address: https://socle.heyramzy.com (set in `public/CNAME` and `astro.config.mjs`).
- Pages: home (hero, how it works in 3 steps, the promise, download, first launch help), tools (every tool of the current release, by category), what's new and privacy.
- Five languages, the same as the app: English (`/`), Français (`/fr/`), Español (`/es/`), Português (`/pt-br/`), Bahasa Indonesia (`/id/`).

## Stack and commands

- Astro 5.18.1, static output, `trailingSlash: 'always'`, `build.format: 'directory'`. pnpm 11.29.1 (`packageManager` in `package.json`).
- `pnpm install`, `pnpm dev` (http://localhost:4321), `pnpm build` (writes `dist/`). Without a global pnpm: `npx -y pnpm@11.29.1 build`.
- No test suite. Check a change by building, serving `dist/` (for example `python3 -m http.server` from `dist/`) and looking at it in a browser at phone (360, 390), tablet (768, 900), desktop (1280, 1440) and ultra-wide (2560×1080, 3440×1440) sizes, light and dark, in more than one language.

## Structure

- `src/pages/` — routes only. `index.astro`, `tools/`, `whats-new/`, `privacy/` for English; `[lang]/…` for the other languages; `sitemap.xml.ts` lists every page in every language.
- `src/components/` — `Page.astro` (home), `Tools.astro` (tools page), `WhatsNew.astro`, `Privacy.astro`, shared by every language; `Header.astro`, `Footer.astro` (also holds the shared client script: theme, segmented controls, menu and language list animations), `HeadCommon.astro` (meta, hreflang, share tags), `Sprite.astro` (inline Lucide icons).
- `src/i18n.ts` — every string of the home, header, footer, what's new and privacy pages, per language. Terms follow the app's own translations.
- `src/changelog.ts` — reads the What's new content at build time from socle-tools: `CHANGELOG.md` (English, the reference) and `locales/<language>/CHANGELOG.md` (translations, English shown for a missing version). Never copied by hand. The build fails if `CHANGELOG.md` can't be read; `SOCLE_TOOLS_REF=<branch>` reads another branch for a local check. `WhatsNew.astro` shows it; the latest version also appears at the top of the download section.
- `src/release.ts` — the installers' fixed names and their sizes, read at build time from the latest release (first byte only). A size GitHub doesn't give is left out; the build goes on.
- `src/tools.ts` — the tools page content per language: names and descriptions copied from the app's `locales/<lang>/main.ftl` in socle-tools.
- `src/styles/socle.css` — design tokens from the Socle design system. `src/styles/site.css` — page styles.
- `public/` — copied as is: brand files, fonts, app screenshots (`assets/screens/`, light and dark), share image, `CNAME`, `robots.txt`, licences.

## Workflow

- Work on `dev` (or a branch from it). Only `main` deploys: `.github/workflows/deploy.yml` publishes to GitHub Pages on every push to `main`.
- After a change: build, check (see above), commit and push to `dev`, then show the maintainer a preview.
- Open and merge a pull request `dev` → `main` only when the maintainer says so. Several changes are usually grouped before one merge.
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
- Every language gets the same change: a string added or changed in one language is added or changed in all five.
- It must work in every current browser (Safari on iPhone and Mac, Firefox, Chrome, Edge), not only Chromium.

## Writing the text

- Write the way a person talks to another person: short sentences, one idea each. Say what the app does, not how the visitor should feel.
- Do not tell visitors what they already know or can work out alone. Example: the phone note says "Socle Tools installs on a computer." and nothing more; the visitor knows how to open the page on a computer.
- No marketing words: powerful, seamless, effortless, discover, unlock, elevate, revolutionary, and their equivalents in every language.
- None of these habits: lists of three for rhythm, "not just X, but Y", rhetorical questions, dashes for effect, sentences that repeat what was just said.
- Never promise what the app does not do. No invented figures, quotes or testimonials.
- Write each language as a native speaker would, not word for word from English, using the app's own terms.
- Before keeping a text, read it aloud. If it sounds like an advert or a machine, write it again, more simply.

## Search

- The page title (`<title>`) and the hero heading do different jobs. The hero speaks to people already on the site (the slogan). The page title and description speak to people searching: they name what the app does, with the words people type (compress, convert, PDF, images, videos, offline), in every language.
- The share title (`og:title`) keeps the slogan: it is read by people, not matched against a search.
- A description stays at about 155 characters, the length Google shows, and covers every family of tools evenly (PDF, images, video, audio), not one favourite.
- Every claim stays true: "offline" fits the app, but not every tool (Download media needs a connection), so the tools page says "free tools", not "offline tools".
- Version and tool count are never written by hand: `{version}` comes from the changelog, `{count}` from `src/tools.ts`.
- The home page's structured data (`SoftwareApplication`) lists the tools, read from `src/tools.ts`.
- A new page goes into `src/pages/sitemap.xml.ts` with its five languages; each page links its other languages (hreflang), so search engines find all of them from one.
- No questions section on the home page: it repeated what the page already says. Bring one back only for real questions the page doesn't answer.
- Later, at 0.1.0: one page per tool (for example `/fr/tools/compresser-pdf/`), with names and texts from the app, is the next step for search.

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
- At 0.1.0, switch the install help link from `blob/dev/docs/INSTALL.md` to `blob/main/docs/INSTALL.md`, and What's new from branch `dev` to `main` (`REF` in `src/changelog.ts`).
- The site is rebuilt only on a push to `main` (or a manual run of the Deploy workflow): a new version in the changelog shows on What's new after the next deploy.
- Step 2 of "How it works" uses the Compress PDF screenshot. A real capture of the app's tool list could replace or join it later; never a drawn one.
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
