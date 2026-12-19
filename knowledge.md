# Sokeri Kids: project context

Sokeri Kids is a free, static, privacy-first website for young children (ages 3-5, 6-8, 9-12)
who have type 1 diabetes, and for their families, siblings, grandparents, caregivers and teachers.
It offers emotional support, play and printable materials only. It gives no medical advice.

## Key facts

- Hosting: GitHub Pages subfolder (`https://erdalbirinci.github.io/SokeriKids/`). Relative paths only.
- Stack: vanilla HTML, CSS and JavaScript (ES modules). No frameworks, no build step, no dependencies.
- Content lives in `content/i18n/<code>/*.js` (pure JS data modules) so Node scripts can import and check it.
- English is the source of truth. Six more languages are planned: tr, es, fr, de, fi, ar.
- All DOM is built with `createElement` / `createElementNS` / `textContent`. Never `innerHTML`.
- CSS and JS use logical properties only, so Arabic (RTL) works without a mirrored stylesheet.
- Artwork is built in code as SVG from one shared kit in `js/art/`.
- Health sentences may only come from the closed fact list F1-F8 in `content/i18n/en/facts.js`.

## Commands

- `node scripts/verify.mjs` checks V1-V14.
- `node tests/run.mjs` runs unit tests.
- `node scripts/serve.mjs` serves the site at http://127.0.0.1:8080/.
- `node scripts/build-precache.mjs` regenerates `precache-manifest.js` (run before committing).

## Folder map

- `content/`: registry, layout limits, per-language content modules.
- `js/`: core modules (router, i18n, storage, print, ...), `js/art/` (SVG kit), `js/puzzles/` (generators), `js/views/` (one file per screen).
- `css/`: design tokens, base, layout, components, print styles.
- `scripts/`: verify, lint, serve, precache. `tests/`: unit tests.
- `docs` live at the repository root: README, SPEC, TODO, DECISIONS, CONTENT_REVIEW, QA_CHECKLIST, FINAL_REPORT, licenses.
