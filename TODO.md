# TODO

Each phase exits only when `node scripts/verify.mjs` and `node tests/run.mjs` both exit 0.
A commit is made after each green phase.

## Phase 0: Setup
- [x] Folder structure, package.json, site.config.js, .nojekyll, icons
- [x] content/languages.js with all seven entries, only "en" enabled
- [x] content/layout-limits.js
- [x] scripts/serve.mjs, scripts/verify.mjs (V1-V14 as far as applicable), tests/run.mjs
- [x] lint-terms skeleton (en + brands)
- [x] TODO.md, DECISIONS.md, knowledge.md, README skeleton, git init
- [x] Exit: verify + tests green on skeleton

## Phase 1: Foundation
- [x] index.html shell with exact CSP, tokens/base CSS (logical properties only)
- [x] router, i18n engine with on-demand language loading, language switcher
- [x] detection banner, translation-review notice, bidi helper, storage, sanitizer
- [x] settings screen (name, band, paper, emergency number, ink saver, text size, spacing, reset)
- [x] print engine with A4 + Letter stylesheets, accessibility baseline, dark mode
- [x] Exit: all screens reachable in English, language infrastructure works, checks green

## Phase 2: Art kit
- [x] svg.js, child, Wobbly, Sparky, props, scenes, customizer preview
- [x] feelings cards and certificates (English text)
- [x] Exit: kit renders in line and color modes, tests green (V9 plus art tests cover every scene, character option, expression and prop in both modes; no browser rendering was done)

## Phase 3: Coloring pages
- [x] 8 coloring pages with detail 1 (ages 3-5) and detail 2, preview cards, print
- [x] Exit: checks green

## Phase 4: Puzzle engine
- [x] maze, word search, matching, spot the difference, connect the dots, index
- [x] answer keys, seeded PRNG, "New puzzle", print with / without answers
- [x] Exit: tests green (200+ seeds per type and band)

## Phase 5: English content (source of truth)
- [x] Story A (3 versions), Story B (2 versions), family guide (8 pages)
- [x] school and caregiver pages, About text, facts, puzzle words and situations
- [x] CONTENT_REVIEW.md
- [x] Exit: all checks green with English only

## Phase 6: Print Pack, PWA and offline
- [x] Print Pack builder with page count and >60 warning (puzzles include answer-key pages; 9-12 full pack = 64 pages triggers the warning)
- [x] manifest, build-precache, service worker, update banner
- [x] README, QA_CHECKLIST.md
- [x] Exit: checks green

## Phase 7: Interactive coloring
- [x] fill, 24-color palette, eraser, undo/redo (50), reset
- [x] Download PNG 2480x3508, print colored page, keyboard regions
- [x] Exit: checks green (interaction itself needs a real browser; see QA_CHECKLIST.md)

## Phase 8a: Turkish (tr)
- [x] Content files natively, lint-terms/tr.js, palette, names override (Titri, Pırıl)
- [x] Enable after checks pass, CONTENT_REVIEW.md update, commit

## Phase 8b: Spanish (es)
- [x] Content files natively, lint-terms/es.js, palette
- [x] Enable after checks pass, CONTENT_REVIEW.md update, commit

## Phase 8c: French (fr)
- [x] Content files natively, lint-terms/fr.js, palette, typography spacing
- [x] Enable after checks pass, CONTENT_REVIEW.md update, commit

## Phase 8d: German (de)
- [x] Content files natively, lint-terms/de.js, palette
- [x] Enable after checks pass, CONTENT_REVIEW.md update, commit

## Phase 8e: Finnish (fi)
- [x] Content files natively, lint-terms/fi.js, palette
- [x] Enable after checks pass, CONTENT_REVIEW.md update, commit

## Phase 8f: Arabic (ar)
- [x] Content files natively, lint-terms/ar.js, palette, RTL layout checks (V12 renders ar with dir=rtl in the DOM stub; CSS uses logical properties only; no real browser was available)
- [x] Enable after checks pass, CONTENT_REVIEW.md update, commit

## Phase 9: Final audit
- [x] Re-audit sections 3, 4, 5 in every enabled language (facts, safety wording, neutral forms, word lists, counts)
- [x] Run all checks, write FINAL_REPORT.md
- [x] Exit: definition of done satisfied, honest report (what was and was not verified is stated there)

## Follow-up (2026-12-19)
- [x] RTL preview anchoring fix (D24), mobile fixes at 320/375 px (D25)
- [x] Browser checks: light/dark contrast, PNG download, character customizer, emergency number, offline reload, headless Chrome print pagination (A4 + Letter)
- [x] Fill `authorName`, create GitHub repository, publish with GitHub Pages (D26)
- [x] Re-run verify + tests, update FINAL_REPORT.md, DECISIONS.md (D1-D26), QA_CHECKLIST.md, README.md
- [ ] Native-speaker review of each language (needs people; flags stay false until then)
- [ ] Pediatric diabetes expert review (needs a person; `reviewedBy` stays null until then)
- [x] GitHub Actions workflow `.github/workflows/checks.yml` runs `node scripts/verify.mjs` and `node tests/run.mjs` on every push and pull request
- [x] Child-friendly home hero (D27): colorful scene with the child's character, Wobbly and Sparky, greeting, prompt and three play buttons; seven languages; checked in light, dark, RTL and at 375/320 px
- [x] Live-site mobile check in Chrome with phone profiles and touch events (360/390/320 px), plus Arabic RTL at 360 px: no horizontal overflow, play buttons tap and navigate, skip link raised to 48 px (D28)
- [x] Live-site check in real Firefox 162.0.1 (headless WebDriver BiDi) at 390 px and 1280 px: no horizontal overflow, play buttons fit and navigate, no console errors
- [x] Modern home visual refresh (D29): new flat hero illustration (`js/art/homeart.js`), sticker-style play buttons, icon cards, dotted pastel hero; no external assets, no new text keys; checked in light/dark, 375/320 px, Arabic RTL and all seven languages
- [x] Cartoon hero redesign (D30): redrew the home hero as a cute chibi/cartoon scene (`js/art/heroscene.js`) with big glossy eyes, waving pose, balloons, round Wobbly and Sparky; icons and doodles stay in `js/art/homeart.js`; checked in light/dark, 375/320 px, Arabic RTL, all seven languages and four character setups
- [x] Automatic updates for returning visitors (D31): `sw.js` calls `skipWaiting` on install, registration uses `updateViaCache: 'none'`, update check runs when the tab becomes visible; old-cache tab and version-switch update tested locally
- [x] Premium visual refresh (D32): header/nav/footer styling, ambient page background, page-header banners, elevated tinted cards, framed previews, home band icon and mini previews on all four print tiles; cascade fix for home card styles; checked in light/dark, 305/360/1366 px, Arabic RTL and all 11 routes
- [ ] Physical print, real phones, Safari/iOS Safari, Firefox for Android/iOS, screen reader and full keyboard pass (manual QA_CHECKLIST.md)
