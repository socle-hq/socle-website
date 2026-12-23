# Socle Tools website

The site of [Socle Tools](https://github.com/socle-hq/socle-tools), at https://socle.heyramzy.com, in the six languages of the app: English, Français, Deutsch, Español, Português and Bahasa Indonesia.

Built with [Astro](https://astro.build) into static HTML, and deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Work on it

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # writes dist/
```

- `src/components/Page.astro` is the home page, `Tools.astro` the tools page and `Privacy.astro` the privacy page, each shared by every language. `Header.astro`, `Footer.astro` and `HeadCommon.astro` are used by all three.
- `src/tools.ts` lists the app's tools, with their names and descriptions copied from the app's own translations (`locales/<lang>/main.ftl` in socle-tools). Check it against each release: the page must list exactly what that release does.
- `src/i18n.ts` holds every word, per language. Terms follow the app's own translations. The privacy text must stay true: check the app's README before changing it.
- `src/styles/` holds the design tokens (`socle.css`) and the page styles (`site.css`).
- `public/` is copied as it is: brand files, fonts, screens, the share image, `CNAME` and `robots.txt`.

The visitor's language is never forced: each language has its own address (`/fr/`, `/es/`, `/pt-br/`, `/id/`), and a visitor whose browser prefers another one is offered it once.

## Rules

- No tracking, no analytics, no cookies, and nothing loaded from other servers.
- Fonts: Hanken Grotesk and JetBrains Mono, self-hosted under the SIL Open Font License (see `public/assets/fonts/`).
- Icons: from [Lucide](https://lucide.dev), the app's own icon set, inlined in `Sprite.astro`, under the ISC License (see `public/assets/icons/`).
- Socle and Socle Tools are trademarks; the logos are used as they are.
