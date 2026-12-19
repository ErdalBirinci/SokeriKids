# QA Checklist (manual checks)

The automated checks (`node scripts/verify.mjs`, `node tests/run.mjs`) run in Node only. They do not render
pages in a real browser: V9 (SVG art kit), V12 (every route and item) and the art and print unit tests use the
minimal DOM stub in `scripts/lib/dom-stub.mjs`, which checks structure, attributes and text, not pixels or paper.
The checks below need a person with a browser and a printer. Most visual items below were not verified.
Browser checks on 2026-12-19 (packaged Chromium and headless Chrome on the local server at http://127.0.0.1:8123/,
plus live checks on https://erdalbirinci.github.io/SokeriKids/ in Chrome with phone emulation and touch events and in
headless Firefox 162.0.1) covered the items in the next section. Physical printing, Safari/iOS Safari, real phones,
touch screens, screen readers, a full keyboard pass and native/expert review remain unchecked.

## Checked on 2026-12-19 (Chromium; live phone emulation in Chrome; Firefox 162.0.1)

- [x] All 11 routes open with no console errors and HTTP 200 for every request.
- [x] No broken internal links; every `#route` link resolves; no external links exist.
- [x] English interactive flows: online coloring (fill, eraser, undo, redo, reset, print colored page), puzzles for all
      three bands (show/hide answer, new puzzle, print with and without answers), all five story readers page by page,
      feelings / certificates / family guide / school print buttons, Print Pack counts and print page count, Settings
      (name saved and shown on certificates, text size, spacing, ink saver, Letter paper, reset confirm and cancel).
- [x] Arabic: `lang="ar" dir="rtl"` on every route, no horizontal screen overflow, RTL layout checked on screenshots
      of home, puzzles, story reader, family guide, pack, settings and online coloring; word search not offered in
      ages 9-12 (4 puzzle cards); review notice appears and can be dismissed.
- [x] Arabic preview bug (D24) found and fixed: print-page previews in cards now anchor to the right in RTL and are
      visible on home, coloring, feelings, certificates, family guide and school.
- [x] tr, es, fr, de, fi quick pass (home, puzzles, family, pack, online coloring): no view error, no overflow, no bad text.
- [x] Mobile widths 320 and 375 CSS px in the desktop browser window: language dropdown stays on screen (D25), the
      stories and settings cards do not overflow, print previews fit, footer link is 48 px high, no page-level horizontal
      overflow on any route.
- [x] Light and dark theme contrast script on six routes: no text ratio below 4.5:1 (3:1 for large text). Light home
      page inspected as a screenshot.
- [x] PNG download produced an `image/png` blob 2480x3508 (263,783 bytes), print copy kept the fills.
- [x] Character customizer: all 8 controls change the preview, values persist after reload.
- [x] Emergency number accepts digits, spaces, plus and hyphen only, max 15 characters, and appears only on the
      caregiver card.
- [x] Offline: service worker active, 115 files cached; with the local server stopped, reload, family guide and
      Arabic content still worked from the cache.
- [x] Print output pagination in headless Chrome `Page.printToPDF` (A4 and Letter): exact page counts for Print Pack
      (58, 46, 60 Arabic, 64 Letter), coloring (8), family guide (8) and stories 6-8 (18).
- [x] Home hero (D27): screenshots in English light and dark, Arabic RTL and at 375 px; all seven languages show no
      clipped play-button labels and no horizontal overflow; the three play buttons open Coloring, Puzzles and Stories.
- [x] Home visual refresh (D29): screenshots in English light and dark, 375 px and 320 px mobile, and Arabic RTL on desktop;
      no horizontal overflow in any of the seven languages, no clipped hero title or play-button label, three play buttons open
      the right pages; empty console; V12 passes with the new SVG art (unique `data-region` on every filled shape).
- [x] Cartoon hero redesign (D30): chibi kid with a waving pose, glossy Wobbly and Sparky in `js/art/heroscene.js`; seen
      zoomed and normal in light and dark with braids+glasses+sensor+pump, default short hair, headscarf and curly hair;
      375/320 px and Arabic RTL; all seven languages show no overflow or clipped labels; three play buttons open the right
      pages; empty console.
- [x] Automatic updates (D31): a tab controlled by the old cache reloaded by itself into the new worker and cache without
      clicking the update banner; a changed precache version plus `reg.update()` made the page reload by itself into the
      new cache; fresh private window on the live site showed the new hero.
- [x] Premium visual refresh (D32): frosted sticky header, gradient nav pills, plum gradient footer, pastel page-header banners,
      elevated tinted cards, framed paper previews and mini previews on all four home print tiles; seen in light and dark at
      1366 px (home, coloring, puzzles, settings, About) and Arabic RTL; no page overflow on any of the 11 routes at desktop,
      in Arabic RTL or at 305 CSS px, and all controls at least 44 px high on the small screen.
- [x] Deployed to GitHub Pages; live site checked with HTTP 200.
- [x] Live site in Chrome 159 headless with mobile device emulation, touch events and mobile user agents: Android
      profile 360x800@3x, iPhone-user-agent profile 390x844@3x and small profile 320x568@2x. No horizontal overflow
      on Home in English or Arabic (360 px profile, RTL); play buttons 278x86, 308x86 and 238x86 px with no clipped
      labels; real touch taps (touchStart/touchEnd) on all three buttons opened `#coloring`, `#puzzles` and `#stories`;
      header, nav and footer controls measure 48 px high. Skip link measured 41 px high and was fixed to 48 px (D28).
- [x] Live site in real Firefox 162.0.1 (headless, WebDriver BiDi) at 390x844 with DPR 3 and at 1280x900: no
      horizontal overflow, no console errors, hero art above text at 390 px and text above art at 1280 px, play buttons
      308x86 and 160x116 px with no clipping, all three buttons open the right pages. Desktop Firefox only (no touch
      events); Firefox for Android/iOS was not tested.
- [x] Safari and iOS Safari: not tested (no WebKit browser on this Windows machine).
- [ ] Not checked in Chromium: real print dialog and print preview window, physical printer output, ink saver on paper,
      printed stroke width, Safari and iOS Safari, real phone and touch screen, Firefox for Android/iOS, full
      keyboard-only pass, language suggestion banner, screen readers, reduced motion, browser zoom 200%, extra large
      text on paper, RTL on paper.
- [ ] Not checked in Chromium: real print dialog and print preview window, physical printer output, ink saver on paper,
      printed stroke width, iOS/Safari/Firefox, real phone/touch, full keyboard-only pass, language suggestion banner,
      screen readers, reduced motion, browser zoom 200%, extra large text on paper, RTL on paper.

## Setup

- [ ] Run `node scripts/serve.mjs` and open http://127.0.0.1:8080/ in Chrome, Edge, Firefox and Safari
      (including iOS Safari 15 or newer).
- [ ] Confirm the console has no errors and the service worker registers (Application panel).

## Print preview

- [ ] Print preview on A4 in Chrome, Firefox and Safari: every page is one portrait sheet, no blank page at the end.
- [ ] Switch paper size to Letter in Settings and confirm the Letter stylesheet is used (print preview shows Letter).
- [ ] iOS Safari: share > Print on a coloring page, a story, a feelings sheet, a certificate and the Print Pack.
- [ ] Ink saver: background colors and decorative borders disappear; line art stays readable.
- [ ] Every printed page shows the disclaimer and the site address in the footer.
- [ ] Printed stroke width of coloring pages is about 0.8 mm or more on paper.
- [ ] Print Pack shows the correct page count, and a warning above 60 pages.
- [ ] Puzzles print with and without answers; answer keys are correct on paper.

## Languages and layout

- [ ] Switch language in every enabled language; html lang and dir change; layout follows reading direction.
- [ ] Arabic: full RTL layout, navigation and buttons read right to left; arrows/back/next icons are mirrored;
      artwork is not mirrored; puzzle numbers are Western digits 0-9; word search is not offered.
- [ ] Longest-language overflow check: German and French pages at normal, large and extra large text sizes
      stay inside their print boxes; no text overflows a text area or a card.
- [ ] Wide reading spacing works and does not clip text.
- [ ] French typography shows narrow no-break spaces before ? ! : ; and does not wrap awkwardly.
- [ ] Turkish shows ç ğ ı İ ö ş ü correctly; Finnish shows ä ö; Spanish shows ñ ¿ ¡; German shows ß ä ö ü;
      Arabic joins letters correctly.
- [ ] Translation-review notice appears for non-English languages while nativeReviewed is false and can be dismissed.
- [ ] Language suggestion banner appears once for a matching browser language, never switches automatically.
- [ ] Names in different scripts (Latin, Arabic, Cyrillic, CJK, emoji stripped) display correctly inside text and in print.

## Settings and data

- [ ] Child name saves, decorates stories and certificates, and "Clear name" removes it with one tap.
- [ ] "Reset everything" asks twice and clears all `sokerikids.` storage keys.
- [ ] Emergency number accepts digits, spaces, plus and hyphen, up to 15 characters; it appears only on the caregiver card;
      a blank line shows when empty.
- [ ] Blocking storage (private mode or disabled cookies) still leaves the whole site usable.
- [ ] Paper size, ink saver, text size, reading spacing and character customizer persist after reload.
- [ ] Character customizer preview updates all options: 6 skin tones, 7 hair styles, 6 hair colors, 8 clothing colors,
      glasses, sensor, pump, 8 expressions.

## Navigation and accessibility

- [ ] Keyboard-only pass: skip link, header language menu (open, arrow, Escape), all navigation, coloring regions,
      puzzle buttons, settings controls.
- [ ] Visible focus on every interactive element.
- [ ] Screen reader pass (VoiceOver/NVDA): landmarks, headings, buttons, puzzle labels, coloring regions,
      SVG images have names, decorative art is skipped.
- [ ] Touch targets are at least 48 px on a phone (measured on emulated phone profiles and in Firefox: all Home
      controls are 48 px or more high; skip link fixed to 48 px, D28; real touch screen not checked).
- [ ] Contrast is sufficient in light and dark mode.
- [ ] Reduced motion is respected.
- [ ] Very large text: text size setting and browser zoom to 200% cause no clipped content.
- [ ] No meaning relies on color alone (except coloring art).

## Offline and PWA

- [ ] After the first visit, turn off the network and reload: the site and every enabled language work offline.
- [ ] Install as an app / add to home screen; the SVG icon shows (iOS home-screen icons need PNG icons exported
      from the SVG; see README).
- [ ] After changing files and running `npm run precache`, the next visit shows "Update ready, reload"; clicking it reloads.

## Interactive coloring

- [ ] Click/tap fills a region; mouse, touch and keyboard (Tab, Enter/Space) all work.
- [ ] 24 palette colors have accessible names in the current language.
- [ ] Eraser, undo, redo (up to 50 steps) and reset work.
- [ ] Download PNG produces a 2480x3508 PNG with the colored artwork.
- [ ] Print colored page keeps the chosen colors.

## Content spot checks

- [ ] Print each of the 8 coloring pages in ages 3-5 (simple) and 6-8/9-12 (detailed).
- [ ] Every story (3 versions of A, 2 versions of B) prints with cover and note page; page text stays with its picture.
- [ ] Family guide prints on 8 pages with fill-in lines empty.
- [ ] Sibling page, class poster, teacher note, caregiver card and bag list print on one page each.
- [ ] Feelings cards: 12 cards, 6 per sheet, cut lines, chart page.
- [ ] 6 certificates print in portrait with Sparky and a colorable border.
