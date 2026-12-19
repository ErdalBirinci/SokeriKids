# QA Checklist (manual checks)

The automated checks (`node scripts/verify.mjs`, `node tests/run.mjs`) run in Node only. They do not render
pages in a real browser: V9 (SVG art kit), V12 (every route and item) and the art and print unit tests use the
minimal DOM stub in `scripts/lib/dom-stub.mjs`, which checks structure, attributes and text, not pixels or paper.
The checks below need a person with a browser and a printer. Screens were built without visual rendering in this
environment, so none of the visual items below were verified by the build agent.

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
- [ ] Touch targets are at least 48 px on a phone.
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
