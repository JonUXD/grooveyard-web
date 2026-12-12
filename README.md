# grooveyard-web

The website for [Grooveyard](https://github.com/JonUXD/grooveyard), a free Mac app that copies your Apple Music library to your MP3 player.

Live at **https://grooveyard.vercel.app**

A single static page built with [Astro](https://astro.build) and plain CSS. No JavaScript is shipped, there's no analytics, and the fonts are self-hosted.

## Run it locally

Needs [nvm](https://github.com/nvm-sh/nvm). The Node version is pinned in `.nvmrc`.

```sh
nvm use
npm install
npm run dev        # http://localhost:4321
```

To see the production build:

```sh
npm run build
npm run preview
```

## Project layout

```
DESIGN.md              design system: colours, type, components, voice, page blueprint
AGENTS.md              rules for AI agents working on this repo
src/pages/             index.astro (the page) and 404.astro
src/components/        one file per section: Nav, Hero, Why, TrackList, Safety, Install, Faq, Footer
src/styles/tokens.css  design tokens, named by role
src/styles/global.css  reset, typography, buttons, cards
src/assets/            app icon and screenshots (optimised to WebP by Astro at build time)
public/                favicon, fonts, paper grain texture
scripts/screenshots.mjs  turns raw app screenshots into web-ready WebP
```

## Updating screenshots

Drop raw screenshots into `screenshots-raw/` (not committed) using the names `a1-scan`, `a2-select`, `b1-preview` and `b2-export`, then run:

```sh
npm run screenshots
```

Check the results in `src/assets/screenshots/` for personal data before committing.

## Deploy

Every push to `main` is deployed by Vercel. Other branches get a preview URL.

## Licence

The site code is under the [MIT License](LICENSE). Fonts (Fraunces, DM Sans, Space Mono) are under the SIL Open Font License; see `public/fonts/LICENSE.md`. Not affiliated with or endorsed by Apple.
