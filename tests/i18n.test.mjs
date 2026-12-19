import { test, eq, assert } from './harness.mjs';
import { installDom } from '../scripts/lib/dom-stub.mjs';
import {
  enabledLanguages, findLanguage, loadLanguage, t, suggestLanguage, applyDocumentLanguage, CONTENT_FILES
} from '../js/i18n.js';

test('enabled languages list English first and is sorted by code', () => {
  const list = enabledLanguages();
  assert(list.length >= 1);
  eq(list[0].code, 'en');
  for (const l of list) assert(l.enabled === true);
  const rest = list.slice(1).map((l) => l.code);
  eq(rest, rest.slice().sort());
});

test('findLanguage falls back to the default language', () => {
  eq(findLanguage('en').code, 'en');
  eq(findLanguage('zz').code, 'en');
  eq(findLanguage(undefined).code, 'en');
});

test('loadLanguage loads all content files on demand and caches them', async () => {
  const bundle = await loadLanguage('en');
  for (const f of CONTENT_FILES) assert(bundle[f], 'missing bundle part ' + f);
  eq(bundle.lang.code, 'en');
  const again = await loadLanguage('en');
  assert(bundle === again, 'bundle should be cached');
});

test('t() resolves dotted keys and replaces placeholders', async () => {
  const bundle = await loadLanguage('en');
  eq(t(bundle, 'home.title'), 'Welcome to Sokeri Kids');
  eq(t(bundle, 'stories.storyBy', { name: 'X' }), 'Story by: X');
  eq(t(bundle, 'does.not.exist'), '');
});

test('language suggestion never auto-switches and respects choices', () => {
  eq(suggestLanguage(['en-US'], 'en', { languageChosen: false, suggestionDismissed: false }), null);
  eq(suggestLanguage(['tr-TR', 'en'], 'en', { languageChosen: true, suggestionDismissed: false }), null);
  eq(suggestLanguage(['tr-TR', 'en'], 'en', { languageChosen: false, suggestionDismissed: true }), null);
  eq(suggestLanguage(['tr-TR', 'en'], 'tr', { languageChosen: false, suggestionDismissed: false }), null);
  eq(suggestLanguage([], 'en', { languageChosen: false, suggestionDismissed: false }), null);
  const tr = enabledLanguages().find((l) => l.code === 'tr');
  if (tr) {
    const pick = suggestLanguage(['tr-TR', 'en-US'], 'en', { languageChosen: false, suggestionDismissed: false });
    assert(pick && pick.code === 'tr', 'Turkish browser should suggest Turkish');
    eq(suggestLanguage(['tr'], 'en', { languageChosen: false, suggestionDismissed: false }).code, 'tr');
  }
  const notEnabled = suggestLanguage(['ja-JP'], 'en', { languageChosen: false, suggestionDismissed: false });
  eq(notEnabled, null);
});

test('applyDocumentLanguage sets html lang, dir and classes', () => {
  const dom = installDom();
  const doc = dom.document;
  doc.documentElement.lang = 'fr';
  applyDocumentLanguage(doc, { lang: { code: 'en', dir: 'ltr' }, ui: { meta: { title: 'T', description: 'D' } } });
  eq(doc.documentElement.lang, 'en');
  eq(doc.documentElement.dir, 'ltr');
  assert(doc.documentElement.classList.contains('lang-en'));
  eq(doc.title, 'T');
  applyDocumentLanguage(doc, { lang: { code: 'ar', dir: 'rtl' }, ui: { meta: { title: 'T2', description: 'D2' } } });
  eq(doc.documentElement.lang, 'ar');
  eq(doc.documentElement.dir, 'rtl');
  assert(doc.documentElement.classList.contains('lang-ar'));
  assert(!doc.documentElement.classList.contains('lang-en'));
  eq(doc.title, 'T2');
});

test('first strong direction helper handles right-to-left and left-to-right names', async () => {
  const { firstStrongDir } = await import('../js/bidi.js');
  eq(firstStrongDir('أحمد'), 'rtl');
  eq(firstStrongDir('Ada'), 'ltr');
  eq(firstStrongDir('小明'), 'ltr');
  eq(firstStrongDir('123'), 'ltr');
  eq(firstStrongDir(''), 'ltr');
});
