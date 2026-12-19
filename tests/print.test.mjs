import { test, assert, eq } from './harness.mjs';
import { installDom, StubEvent } from '../scripts/lib/dom-stub.mjs';
import { computePackPages, packPageCount, PACK_CATEGORIES } from '../js/pack.js';
import { paperHref, applyPaper, printPages, normalizePaper } from '../js/print.js';
import { h } from '../js/dom.js';
import { baseDefaults } from '../js/settings.js';
import { loadBundle, loadEnabledLanguages } from '../scripts/lib/content.mjs';
import {
  coloringPage, feelingsPages, guidePages, schoolPage, certificatePage, storyPages, buildPackPages, COLORING_IDS
} from '../js/printables.js';

// Install a fresh DOM stub and build the print-related part of the shell.
// Tests call this themselves because other test files may replace the global DOM.
function setupDom() {
  const dom = installDom({ languages: ['en-GB'] });
  const doc = dom.document;
  const link = doc.createElement('link');
  link.setAttribute('id', 'print-paper');
  doc.head.appendChild(link);
  const root = doc.createElement('div');
  root.setAttribute('id', 'print-root');
  doc.body.appendChild(root);
  return { doc, win: dom.window, link, root };
}

async function englishBundle() {
  const languages = await loadEnabledLanguages();
  const lang = languages.find((l) => l.code === 'en');
  const bundle = await loadBundle('en');
  return { ...bundle, lang };
}

test('paper stylesheet switching uses the two print stylesheets', () => {
  const { doc, link } = setupDom();
  eq(paperHref('a4'), './css/print-a4.css');
  eq(paperHref('letter'), './css/print-letter.css');
  eq(paperHref('anything'), './css/print-a4.css');
  eq(normalizePaper('letter'), 'letter');
  eq(applyPaper(doc, 'letter'), 'letter');
  eq(link.getAttribute('href'), './css/print-letter.css');
  eq(doc.body.getAttribute('data-paper'), 'letter');
  eq(applyPaper(doc, 'a4'), 'a4');
  eq(link.getAttribute('href'), './css/print-a4.css');
});

test('print pack page counts and the 60-page warning', () => {
  eq(PACK_CATEGORIES.length, 7);
  eq(packPageCount('coloring'), 8);
  eq(packPageCount('puzzles', { band: '3-5', wordsearchEnabled: true }), 8);
  eq(packPageCount('puzzles', { band: '6-8', wordsearchEnabled: true }), 10);
  eq(packPageCount('puzzles', { band: '9-12', wordsearchEnabled: true }), 12);
  eq(packPageCount('puzzles', { band: '9-12', wordsearchEnabled: false }), 8);
  eq(packPageCount('stories', { band: '3-5' }), 8);
  eq(packPageCount('stories', { band: '6-8' }), 18);
  eq(packPageCount('stories', { band: '9-12' }), 22);
  const all = computePackPages(PACK_CATEGORIES, { band: '6-8', wordsearchEnabled: true });
  eq(all.total, 58);
  eq(all.warn, false);
  const young = computePackPages(PACK_CATEGORIES, { band: '3-5', wordsearchEnabled: true });
  eq(young.total, 46);
  const big = computePackPages(PACK_CATEGORIES, { band: '9-12', wordsearchEnabled: true });
  eq(big.total, 64);
  eq(big.warn, true, '9-12 full pack is above 60 pages');
  const bigNoWs = computePackPages(PACK_CATEGORIES, { band: '9-12', wordsearchEnabled: false });
  eq(bigNoWs.total, 60);
  eq(bigNoWs.warn, false, 'warn only above 60 pages');
  eq(computePackPages(['coloring', 'feelings'], {}).total, 11);
  eq(computePackPages([], {}).total, 0);
});

test('printPages prepares the print root, calls print once and cleans up on afterprint', () => {
  const { doc, win, root } = setupDom();
  const p1 = h('section', { class: 'print-page', text: 'one' });
  const p2 = h('section', { class: 'print-page', text: 'two' });
  const observed = { calls: 0, printingDuring: null, childrenDuring: 0 };
  win.print = () => {
    observed.calls += 1;
    observed.printingDuring = doc.body.classList.contains('printing');
    observed.childrenDuring = root.children.length;
  };
  eq(printPages([]), false);
  eq(printPages([p1, p2]), true);
  eq(observed.calls, 1);
  eq(observed.printingDuring, true);
  eq(observed.childrenDuring, 2);
  eq(root.children.length, 2, 'pages remain in the print root until afterprint');
  win.dispatchEvent(new StubEvent('afterprint', { bubbles: false }));
  eq(root.children.length, 0);
  eq(doc.body.classList.contains('printing'), false);
});

test('English printable pages match the expected counts', async () => {
  setupDom();
  const bundle = await englishBundle();
  const settings = { ...baseDefaults(['en-GB']), character: { skin: 1, hair: 'curly', hairColor: 2, clothing: 3, glasses: true, sensor: true, pump: true, expression: 'happy' } };
  eq(COLORING_IDS.length, 8);
  for (const id of COLORING_IDS) {
    const page = coloringPage({ id, band: id <= 4 ? '3-5' : '9-12', bundle, settings, site: { siteUrl: 'https://example.test/SokeriKids/' } });
    eq(page.classList.contains('print-page'), true);
    eq(page.getAttribute('lang'), 'en');
    eq(page.getAttribute('dir'), 'ltr');
    assert(page.querySelector('.footer-disclaimer').textContent.includes('Not medical advice'));
    assert(page.querySelector('.footer-site').textContent.includes('example.test/SokeriKids'));
    assert(page.querySelector('svg').classList.contains('art-line'));
  }
  eq(storyPages({ storyKey: 'A', version: '3-5', bundle, settings }).length, 8);
  eq(storyPages({ storyKey: 'A', version: '6-8', bundle, settings }).length, 10);
  eq(storyPages({ storyKey: 'A', version: '9-12', bundle, settings }).length, 12);
  eq(storyPages({ storyKey: 'B', version: '6-8', bundle, settings }).length, 8);
  eq(storyPages({ storyKey: 'B', version: '9-12', bundle, settings }).length, 10);
  eq(feelingsPages(bundle, settings).length, 3);
  eq(guidePages(bundle).length, 8);
  for (const kind of ['teacher', 'caregiverCard', 'sibling', 'classPoster', 'bagList']) {
    eq(schoolPage({ kind, bundle, settings }).classList.contains('print-page'), true);
  }
  const namedSettings = { ...settings, childName: 'Ada' };
  for (const cert of bundle.certificates) {
    const page = certificatePage({ id: cert.id, bundle, settings: namedSettings });
    const nameNode = page.querySelector('.child-name');
    assert(nameNode, 'certificate shows the name inside bdi');
    eq(nameNode.localName, 'bdi');
    eq(nameNode.getAttribute('dir'), 'ltr');
    eq(nameNode.textContent, 'Ada');
  }
  const blankSettings = { ...settings, childName: '' };
  const blankPage = certificatePage({ id: 'brave', bundle, settings: blankSettings });
  assert(blankPage.querySelector('.blank-line'), 'blank line is shown when no name is set');
  eq(blankPage.querySelector('.blank-line').textContent, bundle.ui.common.blankLine);
  const withName = certificatePage({ id: 'brave', bundle, settings: { ...settings, childName: 'أحمد' } });
  eq(withName.querySelector('.child-name').getAttribute('dir'), 'rtl');
  eq(withName.querySelector('.child-name').textContent, 'أحمد');
});

test('caregiver card shows the emergency number only when set', async () => {
  setupDom();
  const bundle = await englishBundle();
  const base = baseDefaults(['en-GB']);
  const empty = schoolPage({ kind: 'caregiverCard', bundle, settings: base });
  eq(empty.querySelector('.emergency-value'), null);
  assert(empty.querySelector('.emergency-line .write-line'), 'blank line when no number is set');
  const filled = schoolPage({ kind: 'caregiverCard', bundle, settings: { ...base, emergencyNumber: '+1 555-0100' } });
  eq(filled.querySelector('.emergency-value').textContent, '+1 555-0100');
  assert(filled.textContent.includes(bundle.school.caregiverCard.planLine));
});

test('printed pack page count matches the builder for English bands', async () => {
  setupDom();
  const bundle = await englishBundle();
  const settings = baseDefaults(['en-GB']);
  for (const band of ['3-5', '6-8', '9-12']) {
    const pages = buildPackPages({ bundle, settings, band, categories: PACK_CATEGORIES, site: { siteUrl: 'https://example.test/' } });
    const expected = computePackPages(PACK_CATEGORIES, { band, wordsearchEnabled: true });
    eq(pages.length, expected.total, 'pack page count for ' + band);
  }
});
