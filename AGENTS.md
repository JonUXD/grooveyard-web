Read DESIGN.md before changing any visual or copy. Keep the site static Astro, plain CSS, no extra dependencies unless asked.

## Setup
- Node comes from `.nvmrc` (Astro 7 needs Node 22.23.4+). Run `nvm use` before any npm command; the default Node 20 fails.
- `npm run dev` (http://localhost:4321), `npm run build`, `npm run preview`.

## Rules
- Colours, fonts, spacing and shadows live in `src/styles/tokens.css`, named by role (`--surface`, `--ink`, `--accent`, `--highlight`...). Never hard-code hex values in components.
- Shared URLs (download, repo, licence) live in `src/links.ts`. The download button always points to `releases/latest`; don't hard-code a version.
- Copy must match what the app really does. Check claims against the app repo (https://github.com/JonUXD/grooveyard, README and `Sources/`) before adding or changing them.
- The paper grain is a pre-rendered tile (`public/grain.webp`). Don't replace it with an SVG `feTurbulence` filter: it cost about 2 s of main-thread time on mobile.
- No analytics, trackers or third-party requests (fonts are self-hosted in `public/fonts/`). Keep Vercel Web Analytics and Speed Insights off.
- The page must work without JavaScript.

## Screenshots
1. Put raw files in `screenshots-raw/` (gitignored), named `a1-scan`, `a2-select`, `b1-preview`, `b2-export` and optionally `player` (.png, .jpg or .webp).
2. Run `npm run screenshots`. It crops the macOS window shadow, resizes to 2000px wide max, strips metadata and writes WebP to `src/assets/screenshots/`.
3. Before committing, look at every screenshot for personal data (usernames in paths, etc.).

## Before finishing
- `npm run build` passes.
- Check at 360px wide and on desktop, with `prefers-reduced-motion` on.
- Lighthouse (mobile) stays at 100 for performance, accessibility, best practices and SEO.

## Git
The owner runs all git commands. Don't commit or push; finish by giving paste-ready commands. Commit messages are one line, 15 words at most.

## Deploy
Vercel (project `grooveyard`, https://grooveyard.vercel.app) builds every push: `main` goes to production, other branches get preview URLs.
