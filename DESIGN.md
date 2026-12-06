# DESIGN.md — Grooveyard website

Design system for the Grooveyard landing page. Read this before generating any HTML, CSS or components for the site. It follows the nine-section DESIGN.md structure used by the awesome-design-md collection (a plain-text design system for AI agents), plus three extra sections at the end: voice, a page blueprint, and how to translate this look into the macOS app.

Product in one line: **Grooveyard copies your Apple Music library to your MP3 player.** Free, open source (MIT), macOS 13+, unsigned `.dmg` from GitHub Releases. Repo: https://github.com/JonUXD/grooveyard

---

## 1. Visual Theme & Atmosphere

**Mood:** a well-loved record shop and a 1970s hi-fi manual. Warm paper, ink-brown text, a teal that matches the app, and one spark of amber like the label on a vinyl record. Friendly and a little cheeky, never glossy or "techy".

**References to draw from (feel, not copying):** record sleeves, mixtape J-cards, cassette labels, 70s hi-fi catalogues, screen-printed posters, sticker sheets.

**Density:** airy. Few elements per screen, generous margins, one idea per section.

**Signature moves**
- Paper background with a very faint grain.
- Chunky 2px ink outlines and **hard offset shadows** (no blur) on cards and buttons, like screen-printed stickers.
- Concentric "groove" circles as a decorative motif (hero background, section dividers, loading states).
- Track-list numbering (A1, A2, B1…) instead of "Step 1, 2, 3".
- The app icon (USB stick with a vinyl record) is the hero illustration.

**Not this:** glassmorphism, neon gradients, dark-mode-first "developer" look, stock 3D blobs, emoji as icons.

## 2. Color Palette & Roles

| Name | Hex | Role |
|---|---|---|
| Cream Paper | `#F5ECD7` | Page background |
| Warm Ivory | `#FBF5E6` | Cards, sleeves, raised surfaces |
| Ink Brown | `#2B1D14` | Primary text, outlines, hard shadows |
| Sepia | `#6B5A4A` | Secondary text, captions, metadata |
| Tan Line | `#D9C9A3` | Hairlines, dividers, disabled outlines |
| Groove Teal | `#0F766E` | Brand colour, primary buttons, links (same as the app accent) |
| Deep Teal | `#0A4F4B` | Dark sections, footer, icon gradient end |
| Bright Teal | `#17A89B` | Icon gradient start, hover glow on dark |
| Label Amber | `#F5B83D` | Highlights, badges, the one "spark" per section |
| Rust | `#B5481F` | Secondary accent: small ribbons, warnings, link hover |

**Contrast (measured, WCAG AA needs 4.5:1 for body text)**
- Ink Brown on Cream Paper 13.9, on Warm Ivory 15.0, on Label Amber 9.2.
- Sepia on Cream Paper 5.6, on Warm Ivory 6.1.
- Groove Teal on Cream Paper 4.7 (ok for text and links). Warm Ivory on Groove Teal 5.0 (button text).
- Label Amber on Deep Teal 5.3 and on Ink Brown 9.2. **Never put Amber text on Cream or Ivory** (fails).
- Rust on Cream Paper 4.6 (borderline: use for bold or large text, not paragraph text). Ivory on Rust 4.9.

**Rules**
- 70% paper tones, 20% teal, 8% ink, at most 2% amber/rust per screen.
- Amber is a highlight, never a background for large areas.
- Dark sections use Deep Teal with Cream text. No pure black, no pure white anywhere.

**Icon gradient (reference):** linear, top-left `#17A89B` to bottom-right `#0A4F4B`.

## 3. Typography Rules

All free (Google Fonts, SIL Open Font License). Self-host them for speed and privacy.

| Role | Font | Fallback |
|---|---|---|
| Display / headings | **Fraunces** (variable; use soft, slightly "wonky" optical settings for a vintage feel) | `"Georgia", serif` |
| Body | **DM Sans** | `system-ui, -apple-system, sans-serif` |
| Labels, numbers, code, track numbers | **Space Mono** | `ui-monospace, "SF Mono", monospace` |

| Style | Font | Size / line height | Weight | Notes |
|---|---|---|---|---|
| Hero title | Fraunces | clamp(48px, 8vw, 96px) / 1.0 | 800 | Tight tracking (-0.02em) |
| H2 | Fraunces | clamp(32px, 5vw, 48px) / 1.1 | 700 | |
| H3 | Fraunces | 24px / 1.2 | 600 | |
| Body | DM Sans | 18px / 1.6 | 400 | Max line length 62ch |
| Small / caption | DM Sans | 14px / 1.5 | 400 | Sepia |
| Label (eyebrow, badges, track numbers) | Space Mono | 13px / 1.2 | 700 | Uppercase, +0.08em tracking |
| Code | Space Mono | 15px / 1.5 | 400 | On Warm Ivory with a Tan Line border |

Rules: at most 2 weights per family on a page. Left-align body text. Never use italics for long text.

## 4. Component Stylings

**Shared:** 2px solid Ink Brown outline. Hard shadow `4px 4px 0 #2B1D14` (no blur). Radius 12px on surfaces, 999px on pills.

**Primary button ("Download for Mac")**
- Default: Groove Teal fill, Warm Ivory text (DM Sans 700, 18px), padding 14px 24px, 2px ink outline, hard shadow 4px.
- Hover: translate(-2px,-2px), shadow grows to 6px. Active: translate(4px,4px), shadow 0 (presses into the page).
- Focus-visible: 3px Label Amber outline offset 3px.
- Label: "Download Grooveyard 1.0.0" with a small mono sub-label "macOS 13+ · free · .dmg".

**Secondary button ("View on GitHub")**: Warm Ivory fill, Ink Brown text, same outline and shadow, same states.

**Card / "sleeve"**: Warm Ivory, 2px ink outline, radius 12px, hard shadow 6px, padding 24–32px. Optional tilt of ±1° on desktop for a pinned-up look (no tilt for reduced-motion users or on mobile).

**Badge / sticker**: pill, Label Amber fill, Ink Brown Space Mono text (uppercase), 2px ink outline, e.g. "FREE", "OPEN SOURCE", "NO ACCOUNT".

**Track-list item (How it works)**: row with a mono track number in a circle (A1…), a Fraunces H3 title, a one-line description in DM Sans, and a dotted Tan Line leader to a mono "0:30" style time estimate (decorative, e.g. "scan 0:10").

**Code block (Terminal commands)**: Warm Ivory, 2px ink outline, Space Mono, copy button in the corner (secondary style, small).

**Navigation**: top bar on Cream Paper, bottom border 2px ink. Left: icon (32px) + "Grooveyard" in Fraunces 700. Right: "How it works", "FAQ", "GitHub", and the primary button (compact). On mobile: wordmark + primary button only.

**Links**: Groove Teal, underlined (2px, offset 3px). Hover: Rust. Visited: unchanged.

**Footer**: Deep Teal background, Cream text, Label Amber for the small "spin" accent. Contains GitHub link, licence (MIT), "Not affiliated with Apple".

**Icon assets**: `assets/icon/icon-flat-1024.png` (and the SVG layers in `assets/icon/`) from the app repo.

## 5. Layout Principles

- **Max content width:** 1080px, centred. Prose blocks max 62ch.
- **Grid:** 12 columns, 24px gutters on desktop, 16px on mobile. Prefer asymmetric splits (7/5) for hero and features.
- **Spacing scale (px):** 4, 8, 16, 24, 40, 64, 96, 144. Section padding: 96px top/bottom desktop, 64px mobile.
- **Rhythm:** alternate Cream Paper and Deep Teal sections; at most one Deep Teal section visible at a time.
- **Whitespace:** one primary action per screen. Do not put two buttons of equal weight side by side except in the hero (primary + secondary).
- **Texture:** paper grain overlay (inline SVG noise at about 4% opacity) over the whole page; halftone dots allowed as a faint section decoration at 6% opacity.

## 6. Depth & Elevation

No blurred shadows. Depth comes from outlines and offsets only.

| Level | Treatment |
|---|---|
| 0 Page | Cream Paper, grain |
| 1 Card | 2px ink outline, shadow 4px 4px 0 Ink Brown |
| 2 Raised / hover | shadow 6px 6px 0 Ink Brown, translate(-2px,-2px) |
| 3 Pressed | shadow 0, translate(4px,4px) |
| 4 Overlay (menu, modal) | Warm Ivory, 2px outline, shadow 8px 8px 0 Ink Brown, backdrop Ink Brown at 40% |

Motion: 120ms ease-out for hover/press; a slow 24s linear rotation on the decorative vinyl in the hero. Respect `prefers-reduced-motion` (no rotation, no tilt).

## 7. Do's and Don'ts

**Do**
- Show the real icon and real app screenshots (once available), framed like a record sleeve.
- Keep one amber highlight per section, no more.
- Use the track-list pattern for the four steps (Scan, Select, Preview, Export).
- State the facts plainly: free, open source, never changes your Music library, never overwrites files.
- Explain the "Open Anyway" first-launch step on the page itself, calmly, with a short numbered list.
- Keep text on paper colours; keep amber only as a fill or on dark.

**Don't**
- Don't use blurred drop shadows, gradients other than the icon's, or glass effects.
- Don't use Apple's logos, SF Symbols as brand art, or anything that imitates the Apple Music icon (red/pink gradient with a white note). Don't use the word "iPod" in headlines.
- Don't claim it works with streaming-only songs, with Windows, or with iPhone sync.
- Don't use stock photos of people, or fake testimonials or fake download counts.
- Don't autoplay audio or add tracking. The app has no analytics, and the page should have none either.

## 8. Responsive Behavior

| Breakpoint | Width | Layout |
|---|---|---|
| Mobile | < 640px | Single column, 16px margins, hero stacks (icon above text), nav shows wordmark + primary button |
| Tablet | 640–1023px | 2 columns for features, hero still stacked, section padding 80px |
| Desktop | ≥ 1024px | 12-column grid, hero 7/5 split, tilted cards allowed |

- Touch targets at least 44×44px; buttons full-width on mobile.
- Hard shadows shrink to 3px on mobile.
- Hero title uses `clamp()` so it never wraps awkwardly; test at 360px wide.
- Code blocks scroll horizontally, never wrap.
- Images: WebP or PNG with `width`/`height` set; lazy-load below the fold.

## 9. Agent Prompt Guide

**Quick reference**
- Background `#F5ECD7`, cards `#FBF5E6`, text `#2B1D14`, secondary text `#6B5A4A`, lines `#D9C9A3`.
- Primary `#0F766E`, dark section `#0A4F4B`, spark `#F5B83D`, accent `#B5481F`.
- Fonts: Fraunces (headings), DM Sans (body), Space Mono (labels/code).
- Surfaces: 2px `#2B1D14` outline, hard shadow `4px 4px 0 #2B1D14`, radius 12px.

**Prompts you can reuse**
1. *Hero:* "Build the Grooveyard hero using DESIGN.md: Cream Paper background with grain, left side: eyebrow badge 'FREE · OPEN SOURCE', Fraunces H1 'Copy your Apple Music library to your MP3 player.', one sentence of body text, primary button 'Download Grooveyard 1.0.0' and secondary 'View on GitHub'. Right side: the app icon at about 360px inside a sleeve card, with slowly rotating concentric groove circles behind it."
2. *How it works:* "Create a section titled 'Track list' with four rows A1 Scan, A2 Select, B1 Preview, B2 Export, styled as a mixtape J-card per DESIGN.md. Each row: mono track number, Fraunces title, one short sentence, dotted leader, decorative mono time."
3. *Install and first launch:* "Make a card with the three install steps (drag to Applications, 'Open Anyway' in System Settings > Privacy & Security, allow Music access). Calm tone, Warm Ivory card, code-style chips for menu names."
4. *Footer:* "Deep Teal footer with Cream text, links to GitHub, Releases and the MIT licence, and the line 'Not affiliated with or endorsed by Apple.'"

**Check before finishing:** contrast table respected, only one amber highlight per section, no blurred shadows, works at 360px, `prefers-reduced-motion` honoured, no tracking scripts.

---

## 10. Voice & Content (extension)

Warm, plain, a little playful, never salesy. Short sentences. Talk about the player, not "devices".

**Tagline:** Copy your Apple Music library to your MP3 player.
**Alternate taglines:** Your music, off the Mac and into your pocket. · Tidy folders for your old-school player.

**Facts to repeat (they are true and they build trust):** reads your library through Music and never changes it; copies files exactly as they are; checks every copy; never overwrites; repeat exports are quick; no accounts, no network, no analytics; free and open source (MIT).

**Be upfront about limits:** macOS 13 or later; songs must be files on your Mac (streaming-only songs have no file to copy); the app is not notarised, so the first launch needs "Open Anyway".

**Words to use:** library, player, folders, copy, tidy, groove. **Avoid:** sync (it does not sync iPods), rip, hack, magic, seamless.

## 11. Page Blueprint (extension)

1. **Nav** (wordmark, links, compact download button)
2. **Hero** (see prompt 1)
3. **Why** (3 short sleeves: "Players read folders", "Your library isn't a folder tree", "Grooveyard bridges them")
4. **Track list** (Scan, Select, Preview, Export, with real screenshots later)
5. **Safety** (a Deep Teal section: never changes your library, never overwrites, checks every copy, quick repeat exports)
6. **Install & first launch** (3 steps, with the Open Anyway explanation)
7. **FAQ** (Does it work with streaming songs? Why the warning? Does it change my Music library? Which players work? Is it free? Where is the code?)
8. **Footer**

## 12. Translating this look to the macOS app (extension)

The app must stay a native Mac app. Borrow the personality, not the chrome.

| Web | App (SwiftUI) |
|---|---|
| Groove Teal `#0F766E` | Already the accent (`Theme.accent`) |
| Cream Paper / Warm Ivory | Optional warm tint for card backgrounds in light mode only; keep system colours for dark mode |
| Label Amber | Single highlight: progress bar tint, the "main folder" label, the finished-state check |
| Rust | Warnings and "not copied" counts (currently `Theme.danger`/`Theme.warning`) |
| Fraunces | Window titles and page headers only (bundle the font, or use `.design(.serif)` as a safe default) |
| Space Mono | Folder paths and tracks (already `Theme.mono`) |
| Hard offset shadows, 2px outlines | Do not copy; use native cards with a subtle border |
| Track numbers (A1, A2) | Sidebar step numbers could become "A1/A2/B1/B2" as a small easter egg |
| Grain, groove circles | Empty states and the Export "finished" screen only |

Keep accessibility first: Dynamic Type sizes, system light/dark, at least 4.5:1 contrast, and nothing that slows down the copy screens.

---

*Reference for the format:* https://github.com/VoltAgent/awesome-design-md (DESIGN.md collection; the concept comes from Google Stitch). *Colours and facts in this file come from the Grooveyard repo (`assets/icon/`, `README.md`).*

## 13. Tech Stack & Implementation (extension)

**Stack:** Astro (static output) + plain CSS with custom properties, deployed to Vercel (Cloudflare Pages is an equivalent alternative). No UI framework, no CSS framework, no analytics. Versions should be checked when the project starts.

**Why:** the site is one static page. Astro ships HTML and CSS with no JavaScript by default, keeps sections as small reusable components, and is easy for any AI agent to read and edit.

**Repo:** separate from the app, e.g. `grooveyard-web`, with its own `AGENTS.md` and this `DESIGN.md` in the root.

**Suggested structure**
```
grooveyard-web/
├── AGENTS.md
├── DESIGN.md
├── astro.config.mjs
├── public/
│   ├── favicon.svg
│   └── og-image.png
├── src/
│   ├── assets/            # app icon, screenshots
│   ├── components/        # Nav, Hero, TrackList, Safety, Install, Faq, Footer
│   ├── layouts/Base.astro # <head>, fonts, grain overlay
│   ├── pages/index.astro
│   └── styles/
│       ├── tokens.css     # colours, fonts, spacing, shadows (from sections 2-6)
│       └── global.css     # reset, typography, buttons, cards
└── package.json           # engines.node pins Node for Vercel builds
```

**Design tokens (`tokens.css`)**

Tokens are named by role, not by colour, so a palette change never means renaming. `src/styles/tokens.css` is the source of truth; this is the mapping:

```css
:root {
  --surface: #F5ECD7;          /* Cream Paper */
  --surface-raised: #FBF5E6;   /* Warm Ivory */
  --surface-inverse: #0A4F4B;  /* Deep Teal */
  --ink: #2B1D14;              /* Ink Brown */
  --ink-muted: #6B5A4A;        /* Sepia */
  --line: #D9C9A3;             /* Tan Line */
  --accent: #0F766E;           /* Groove Teal */
  --accent-glow: #17A89B;      /* Bright Teal */
  --highlight: #F5B83D;        /* Label Amber */
  --warning: #B5481F;          /* Rust */

  --on-accent: var(--surface-raised);
  --on-inverse: var(--surface);
  --on-highlight: var(--ink);

  --font-display: "Fraunces", Georgia, serif;
  --font-body: "DM Sans", system-ui, -apple-system, sans-serif;
  --font-mono: "Space Mono", ui-monospace, "SF Mono", monospace;

  --radius: 12px;
  --border: 2px solid var(--ink);
  --shadow: 4px 4px 0 var(--ink);
  --shadow-raised: 6px 6px 0 var(--ink);

  --space-1: 4px; --space-2: 8px; --space-3: 16px; --space-4: 24px;
  --space-5: 40px; --space-6: 64px; --space-7: 96px; --space-8: 144px;
}
@media (max-width: 639px) { :root { --shadow-offset: 3px; } }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
```

Fonts are self-hosted Latin-subset `.woff2` files in `public/fonts/` (OFL, see `public/fonts/LICENSE.md`). Shared URLs (download, repo, licence) live in `src/links.ts`.

**Implementation rules**
- Self-host fonts (Fontsource packages or downloaded woff2 files); no requests to Google Fonts or any third party.
- The download button always links to `https://github.com/JonUXD/grooveyard/releases/latest`, so the page never needs a version bump. Show the version in text only if it is read from the GitHub API at build time.
- JavaScript only for small enhancements (copy button on code blocks). The page must work with JavaScript disabled.
- Images: use Astro's image handling, set `width`/`height`, `loading="lazy"` below the fold, meaningful `alt` text.
- Accessibility: semantic landmarks (`header`, `main`, `footer`), one `h1`, visible focus ring (Label Amber outline), skip-to-content link, contrast per section 2.
- SEO/social: title, meta description, Open Graph image, canonical URL. No analytics or cookies, so no cookie banner.
- Performance goal: Lighthouse 95+ on all four scores on mobile; total page weight under 500 KB excluding the screenshot.

**Deploy:** Vercel's Git integration builds with `npm run build` (Astro preset, output `dist/`) on every push. `main` goes to production; other branches get preview URLs. Node version comes from `engines` in `package.json`. Keep Vercel Web Analytics and Speed Insights off. A custom domain is optional and is added in the Vercel dashboard.

**Definition of done for the page:** matches section 11 blueprint, passes the "Check before finishing" list in section 9, works at 360 px wide, and loads with JavaScript disabled.