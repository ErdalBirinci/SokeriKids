# Sokeri Kids

Free, privacy-first, static, global website with printable and interactive materials for young children (ages 3-5, 6-8 and 9-12) who have recently been diagnosed with type 1 diabetes, and for their families, siblings, grandparents, caregivers and teachers.

## Safety statement

Sokeri Kids is for comfort and fun only. It is **not medical advice** and it is **not a medical device**. It does not teach medical care, and it does not explain how to treat low or high blood sugar. Always follow your diabetes team's plan.

Health-related sentences come only from a closed list of eight facts (F1-F8) in `content/i18n/en/facts.js`. Every one of them is listed in `CONTENT_REVIEW.md` next to the fact it relies on, for every enabled language. The site does not claim medical or native-speaker review unless the owner sets `reviewedBy` in `site.config.js` or `nativeReviewed: true` in `content/languages.js`.

## Features

- **Home:** a modern illustrated welcome hero for children with the child's own character, Wobbly and Sparky, a short prompt and three big sticker-style play buttons (Coloring, Puzzles, Stories), followed by colored icon cards for the age band picker, entry cards and quick print tiles.
- **Coloring pages (8)**: line art for ages 3-5 (simple shapes) and 6-8/9-12 (more detail). Print them, or color them online (tap or click a shape, 24 colors, eraser, undo/redo, reset, download PNG, print the colored page).
- **Puzzles**: mazes, word searches, matching, spot the difference and connect the dots. Every puzzle is generated from a seed, so it is reproducible, and each has an answer key.
- **Stories**: Story A "Wobbly Visits" in three versions (8 / 10 / 12 pages) and Story B "Sparky Asks Questions" (8 / 10 pages), with colorable illustrations and a note page for grown-ups. Read on screen or print.
- **Feelings cards**: twelve colorable feelings cards (6 per sheet), a feelings chart and gentle talking prompts.
- **Certificates (6)**: for courage, effort, kindness, curiosity, patience and teamwork only. Never for food choices or numbers.
- **Family Welcome Guide (8 pages)** and **School and caregiver pages** (teacher note, grandparent and caregiver card, sibling page, class poster, bag list).
- **Print Pack**: choose age band and categories, see the page count before printing, and print everything in one go (a warning appears above 60 pages).
- **Settings**: language, child's name (optional), age band, paper size (A4 or Letter), emergency number for the caregiver card, ink saver, text size, reading spacing and a character customizer.
- **PWA / offline**: after the first visit the site works offline (service worker with a generated precache list). It is installable where the browser supports SVG icons.
- **Accessibility**: skip link, landmarks, logical headings, visible focus, 48 px touch targets, reduced-motion support, dark mode, logical CSS for right-to-left languages.
- **Character names and child's name** use bidirectional text helpers so names in any script display correctly.

## Privacy

No accounts, no cookies, no analytics, no tracking and no network requests. Nothing you type is sent anywhere. The optional child's name, the settings and the emergency number are stored only in this browser's `localStorage` under keys starting with `sokerikids.`. Because nothing personal leaves the device, the site is designed to respect children's privacy laws such as GDPR and COPPA. The site makes no legal claims beyond "no personal data is collected or sent". You can clear the name with one tap or remove everything with "Reset everything".

## Supported languages and review status

| Code | Language | Direction | Status | Native review | Length factor |
|------|----------|-----------|--------|---------------|---------------|
| en | English | ltr | enabled (source of truth) | not yet reviewed | 1.0 |
| tr | Türkçe | ltr | enabled (Phase 8a) | not yet reviewed | 1.15 |
| es | Español | ltr | enabled (Phase 8b) | not yet reviewed | 1.25 |
| fr | Français | ltr | enabled (Phase 8c) | not yet reviewed | 1.3 |
| de | Deutsch | ltr | enabled (Phase 8d) | not yet reviewed | 1.3 |
| fi | Suomi | ltr | enabled (Phase 8e) | not yet reviewed | 1.25 |
| ar | العربية | rtl | enabled (Phase 8f, word search disabled) | not yet reviewed | 1.0 |

The live table is the Language section of the About and Safety page, which reads `content/languages.js` and `site.config.js`. For every enabled language except English, a small dismissible notice says that the translation has not yet been checked by a native speaker, shown only while `nativeReviewed` is `false`.

## Run locally

The site uses ES modules, so it must be served over HTTP (opening `index.html` with `file://` is not supported).

```
node scripts/serve.mjs
```

Then open http://127.0.0.1:8080/ in a browser. The server uses only Node built-ins.

## Run checks

```
node scripts/verify.mjs
node tests/run.mjs
```

or `npm run verify` and `npm test`. Both exit non-zero on any failure.

GitHub Actions runs the same two commands on every push and every pull request
(`.github/workflows/checks.yml`, Node.js 24, no npm install needed).

`verify.mjs` runs checks V1-V14:

- V1 registry, key parity, placeholder parity, item counts against English
- V2 content modules load and required counts exist
- V3 layout limits (code points, multiplied by the language length factor)
- V4 forbidden-content lint (`scripts/lint-content.mjs` with `scripts/lint-terms/<code>.js` and `brands.js`)
- V5 `{name}` standalone rule
- V6 sentence length per age band
- V7 no external URLs, exact CSP, no unsafe APIs or inline code
- V8 HTML lang, viewport, title, landmarks, accessible names
- V9 SVG generators produce well-formed output, line-mode regions and labels
- V10 precache list equals the real file list, manifest and icons exist, `sw.js` parses
- V11 repository size under 5 MB, no binary files, JS line-count limits
- V12 every route and item renders in every enabled language (in a minimal DOM stub)
- V13 logical CSS properties only
- V14 the child's name is inserted only through the bidi helper

The checks run in Node only. They cannot see a real browser or a printer. `QA_CHECKLIST.md` lists every manual check (print preview on A4 and Letter in Chrome, Safari and Firefox, iOS Safari printing, offline mode, right-to-left layout and printing, screen reader and keyboard passes, overflow with the longest languages, and so on).

Unit tests (`tests/run.mjs`) cover the sanitizer, storage fallback, settings migrations, i18n, seeded PRNG, all puzzle generators for 200 seeds per type and band (maze perfection, word search placement and solving for every enabled language, matching pairs, spot the difference, connect the dots), the art kit, the print engine and the printable page counts.

## Deploy to GitHub Pages (step by step)

Status: published at `https://erdalbirinci.github.io/SokeriKids/` from `ErdalBirinci/SokeriKids` (branch `master`, folder `/`).
The steps below describe how it was set up and how to repeat it for another repository.

1. Create a repository (for example `SokeriKids`) and push this folder to its default branch.
2. Make sure `.nojekyll` is committed (it is in this folder; it stops GitHub Pages from running Jekyll).
3. In the repository, open Settings > Pages.
4. Under "Build and deployment", choose "Deploy from a branch", pick the default branch and the folder `/ (root)`. Save.
5. Wait for the Pages build to finish. The site is served at `https://<user>.github.io/SokeriKids/`.
6. All paths in the site are relative, so the subfolder works unchanged.
7. If the site URL changes, edit `siteUrl` in `site.config.js`, then run `npm run precache` and commit.
8. After deploying a change, open the site once and reload when "Update ready, reload" appears.

## Add or swap a language

1. Add one entry to `content/languages.js` with `code`, `nativeName`, `dir`, `locale`, `enabled: false`, `isDefault: false` (only English is the default), `nativeReviewed: false`, `lengthFactor`, `wordsearch: { enabled, alphabet, normalize }` and `fontClass`. If the language needs its own font stack, add a `:lang()` rule in `css/base.css`.
2. Add the folder `content/i18n/<code>/` with the nine modules: `ui.js`, `facts.js`, `feelings.js`, `certificates.js`, `storyA.js`, `storyB.js`, `guide.js`, `school.js`, `puzzles.js`. Keys, placeholders, item counts and order must match English exactly. Translate `ui.palette` (24 color names) and `names` (`wobbly`, `sparky`) inside `ui.js`.
3. Add `scripts/lint-terms/<code>.js` with the insulin pattern and at least 3 natural patterns per category L1-L14 (or an explicit comment explaining why a category has no natural equivalent). See `scripts/lint-terms/en.js` for the shape.
4. Run `npm run precache` to include the new files in the offline cache.
5. Run `node scripts/verify.mjs` and `node tests/run.mjs` with `enabled: false`. Completeness checks (V1) and tests (word search, every 200 seeds) run on enabled languages only. Once the content is complete and linted, set `enabled: true`, run both commands again, and fix any parity, limit, sentence-length or lint errors.
6. After both pass, add the language's health-sentence table and gendered-form decisions to `CONTENT_REVIEW.md`.
7. To wrap a language's own uppercase rules for word search, add a normalizer in `js/puzzles/wordsearch.js` (`WORDSEARCH_NORMALIZERS`) and reference its name in the registry.

## Mark a language as natively reviewed

After a native speaker has checked the content with the checklist in `CONTENT_REVIEW.md`, set `nativeReviewed: true` for that language in `content/languages.js`. The dismissible review notice then disappears for that language, and the About page shows "Reviewed". Run `npm run verify` and `npm run precache`, then commit.

## Edit character names and theme

- Character names: set `names.wobbly` and `names.sparky` in `content/i18n/<code>/ui.js`. They must be short, friendly and gender-neutral. Turkish uses "Titri" and "Pırıl". Record overrides in `DECISIONS.md`.
- Theme: all colors, radii, spacing, font sizes and line widths are CSS custom properties in `css/tokens.css`. Change that one file to retheme the whole site (light and dark). Print output stays light.

## Update the service worker version after changes

After adding, removing or editing any file under `css/`, `js/`, `content/`, `icons/`, `index.html`, `manifest.webmanifest` or `site.config.js`, run:

```
npm run precache
```

This regenerates `precache-manifest.js` with a new content hash (cache version). Commit the regenerated file with your change. `verify.mjs` (V10) fails if the precache list is stale or does not match the real files.

## License notes

- Code: MIT License (`LICENSE-CODE`).
- Content (text, translations, artwork): CC BY-NC 4.0 (`LICENSE-CONTENT`). The owner may change this license file if needed.
- The site includes no third-party libraries, fonts, images or analytics.

## PNG icons

Some platforms, notably iOS when adding the site to the home screen, need PNG icons. This project ships only SVG icons (`icons/icon.svg` and `icons/icon-maskable.svg`) because binary files are not allowed in the repository. The owner can export PNG icons from the SVGs (for example 192x192, 512x512 and 180x180) and add them to `icons/` and to `manifest.webmanifest`, then run `npm run precache`.

## Expert review

Before sharing the site widely, ask a pediatric diabetes professional (diabetes team / certified diabetes educator) to review the content with the checklist in `CONTENT_REVIEW.md`. If changes are needed, apply them with the closed fact list F1-F8 in mind: do not add health statements outside the list.

After review, set `reviewedBy` in `site.config.js` (for example `"Reviewed by Dr. A. Example, pediatric endocrinologist, March 2027"`). The About page shows the line only when `reviewedBy` is not `null`. If the reviewer finds that a new health statement is needed, do not add it; log it in `DECISIONS.md` as "NEEDS EXPERT REVIEW".
