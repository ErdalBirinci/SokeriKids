# Sokeri Kids Build Specification (Global Edition, v2): summary

This file summarizes the binding requirements used during the build. The full specification is the
source of truth; this summary lists every requirement area so reviewers can check the work.

## 0. Working rules

- Work phase by phase. After each phase run `node scripts/verify.mjs` and `node tests/run.mjs`.
- No placeholders, no elisions, no "TODO" comments in shipped files.
- No npm packages, no network, no downloaded assets. Node built-ins only (Node 18+).
- Health statements may only come from the closed fact list (F1-F8).
- English is the source of truth. Other languages are written one at a time.
- Everything scripts cannot check goes to QA_CHECKLIST.md. FINAL_REPORT.md is honest about what was verified.

## 1. Product

- Name: Sokeri Kids. Free, privacy-first, static, global site with printable and interactive materials for
  children (ages 3-5, 6-8, 9-12) with type 1 diabetes and their families, siblings, grandparents, caregivers,
  teachers. Comfort, play and feelings only. It does not teach medical care.
- Languages: English default plus tr, fi, es, de, fr, ar. One registry entry and one content folder per language.
- Hosting: GitHub Pages subfolder `https://erdalbirinci.github.io/SokeriKids/`. Relative paths, `.nojekyll`, offline.
- Browsers: current and previous Chrome, Edge, Firefox, Safari (iOS Safari 15+). No `file://` support.

## 2. Hard technical constraints

- Vanilla HTML, CSS, JS modules. No frameworks, build step, CDN, external fonts or remote images.
- `package.json`: `"type": "module"`, `"private": true`, no dependencies, scripts verify, test, serve, precache.
- Content in JS data modules loaded with dynamic `import()`, precached for offline.
- Exact CSP meta in every HTML page. No inline script, style element, style attribute or inline event handler.
- No innerHTML / outerHTML / insertAdjacentHTML. DOM built with createElement / createElementNS / textContent.
- Logical CSS properties only (right-to-left safe). Physical properties are flagged by V13.
- Hash routes: home, coloring, puzzles, stories, feelings, certificates, family, school, pack, settings, about.
  Optional item id after a slash. No personal data in the URL.
- localStorage keys prefixed `sokerikids.` with a schema version key, try/catch plus in-memory fallback.
- Repository under 5 MB, no binary files.

## 3. Safety and content rules

- Disclaimer on every page footer and printed page: "For comfort and fun only. Not medical advice. Always
  follow your diabetes team's plan." Each language has a native version.
- Forbidden in all content: doses, insulin amounts, injection or device instructions, glucose numbers or units,
  carbohydrate amounts, how-to-treat instructions; brand or drug names; cure claims; food blame; good/bad
  food or numbers; cheating, naughty, guilt, blame, shame, fear or comparison language; scary imagery; body
  shaming; "diabetic" as a noun, patient, sick, ill, disease, suffer, victim, burden. Person-first wording.
- Closed fact list F1-F8 (content/i18n/en/facts.js). Every health sentence lists its fact id in CONTENT_REVIEW.md.
- Rewards only for courage, effort, kindness, curiosity, patience and teamwork.
- Gender-neutral characters. First-person child stories. No gendered first-person adjectives or nouns in
  Spanish, French, German or Arabic. No pronouns or gendered articles for Wobbly and Sparky.
- No assumed family structure. Diverse skin tones, hair, headscarf, glasses; optional generic devices.
- `reviewedBy: null`, `nativeReviewed: false`; non-English languages show a dismissible native-review notice.
- Cultural neutrality: no religious, national or holiday symbols, no culture-specific foods, no regional games.

## 4. Privacy and security

- No network requests, tracking or accounts. About page states this plainly.
- Child's first name: optional, stored locally, one-tap clear, reset everything. Trim, collapse spaces, max 24
  code points, letters, marks, spaces, hyphen and apostrophe only, any script. Insert only via textContent or
  SVG text with bdi or explicit direction. Hostile-input tests.

## 5. Languages and localization

- Registry fields: code, nativeName, dir, locale, enabled, isDefault, nativeReviewed, lengthFactor, wordsearch, fontClass.
  Switcher order: English first, then alphabetical by code.
- Never auto-switch language. One-time dismissible suggestion banner in the suggested language.
- Paper default A4; Letter when browser region is US or CA (user setting wins).
- Content files per language: ui, facts, feelings, certificates, storyA, storyB, guide, school, puzzles.
- Key, placeholder and item-count parity with English enforced by V1.
- Global English source style; native translation with correct typography per language.
- `{name}` must stand alone (V5).
- Default character names Wobbly and Sparky; Turkish overrides to Titri and Pırıl.
- Reading limits in code points: sentence max = band words x 7 x lengthFactor; ages 3-5 max 2 sentences per
  page; slot limits in content/layout-limits.js scaled by lengthFactor; printed areas sized for factor 1.3.
- RTL: html lang/dir on change, logical CSS, artwork not mirrored, directional icons mirrored, Western digits,
  bdi names, Arabic word search disabled.
- Word search alphabets and normalization per language; Arabic disabled.
- System font stacks with `:lang()`.

## 6. Screens and navigation

- Home, Coloring, Puzzles, Stories, Feelings, Certificates, Family Guide, School and Caregivers, Print Pack,
  Settings, About and Safety.
- Header with accessible language menu and settings link. Skip link, landmarks, logical headings, visible focus.
- Settings: language, child's name, default age band, paper size, emergency number, ink saver, text size,
  reading spacing, character customizer, clear name, reset everything with two-step confirmation.
- Footer: disclaimer, translation-review notice when applicable, link to About.

## 7. Character and art kit

- One SVG kit in js/art/: child builder (6 skin tones, 7 hair styles, 6 hair colors, 8 clothing colors,
  glasses, sensor, pump, 8 expressions), Wobbly (4 expressions), Sparky, props, scenes.
- Line and color modes; closed shapes in line mode carry `data-region` and white fill; detail 1 and 2.
- Customizer preview in Settings. Original artwork, no text baked into art.

## 8. Content

- 8 coloring pages; 5 puzzle types with seeded generation, new puzzle, show answer, print with/without answers;
  Story A (8/10/12 pages) and Story B (8/10 pages, ages 6-8 and 9-12); 12 feelings cards plus chart;
  6 certificates; 8-page Family Welcome Guide; 5 school and caregiver pages; About and Safety page.

## 9. Print system

- `<section class="print-page">` units, portrait, hreflang/dir. Print stylesheets print-common, print-a4,
  print-letter; one `<link id="print-paper">` switched by the paper setting.
- A4: 10mm margin, box 190mm x 275mm. Letter: 10mm margin, box 195mm x 257mm. No break after last page.
- Hidden `#print-root`, body class, window.print() only after user click, cleanup on afterprint.
- Ink saver removes backgrounds and decorative borders. Disclaimer and site address footer on every print page.
- Print Pack: language, band, categories, page count, warning above 60 pages.

## 10. Interactive coloring

- Click or tap a region to fill. 24 named colors with translated aria-labels, eraser, undo/redo (50), reset,
  Download PNG (SVG to canvas 2480x3508, toBlob), print colored page. Keyboard focusable regions.

## 11. PWA and offline

- manifest.webmanifest, SVG icons, classic service worker with importScripts of generated precache manifest,
  cache-first, navigation fallback, old cache cleanup, "Update ready, reload" message.

## 12. Accessibility and visual design

- WCAG 2.2 AA: contrast, keyboard, focus, 48px targets, reduced motion, text resizing, no color-only meaning.
- role="img" with aria-label or aria-hidden on SVGs. Light and dark UI; print always light. Tokens in css/tokens.css.

## 13. File structure

See the repository layout in README.md. Added helper modules are logged in DECISIONS.md.

## 14. Automated checks

V1 parity and registry; V2 modules and counts; V3 layout limits; V4 forbidden-content lint; V5 name rule;
V6 sentence length; V7 external URLs, CSP, unsafe APIs; V8 HTML baseline; V9 SVG generators; V10 precache,
manifest, icons, service worker; V11 size, binary files, JS line counts; V12 routes render in every enabled
language; V13 logical properties; V14 name insertion through the bidi helper.

## 15. Phases

Phase 0 setup, 1 foundation, 2 art kit, 3 coloring, 4 puzzles, 5 English content, 6 Print Pack and PWA,
7 interactive coloring, 8a-8f languages (tr, es, fr, de, fi, ar), 9 final audit and FINAL_REPORT.md.

## 16-17. README and definition of done

README covers purpose, safety, features, privacy, languages and review status, local run, checks, GitHub Pages
deployment, adding a language, marking native review, editing character names and theme, precache version,
licenses, PNG icon note, expert review and reviewedBy. Done means all checks green, every enabled language
complete, no forbidden content, no gendered first-person forms, QA_CHECKLIST.md and FINAL_REPORT.md complete.
