import { test, assert, eq } from './harness.mjs';
import { loadLanguages, loadBundle, splitSentences, placeholders, cpLen } from '../scripts/lib/content.mjs';
import { validateRegistry, checkCounts } from '../scripts/checks/content-checks.mjs';

test('registry is valid and has seven entries with only en enabled until translated', async () => {
  const langs = await loadLanguages();
  eq(langs.length, 7);
  eq(langs.map((l) => l.code).sort(), ['ar', 'de', 'en', 'es', 'fi', 'fr', 'tr']);
  eq(validateRegistry(langs), []);
});

test('English content has all required counts', async () => {
  const bundle = await loadBundle('en');
  eq(checkCounts(bundle, 'en'), []);
});

test('sentence splitter handles terminators, quotes and leading punctuation', () => {
  eq(splitSentences('One. Two! Three?'), ['One.', 'Two!', 'Three?']);
  eq(splitSentences('He said, "Hello." Then he left.'), ['He said, "Hello."', 'Then he left.']);
  eq(splitSentences('¿Qué tal? ¡Muy bien!'), ['¿Qué tal?', '¡Muy bien!']);
  eq(splitSentences('هل هذا صحيح؟ نعم.'), ['هل هذا صحيح؟', 'نعم.']);
  eq(splitSentences('Wait… Ready.'), ['Wait…', 'Ready.']);
});

test('placeholder extraction is stable', () => {
  eq(placeholders('Story by: {name} on {date} and {name}'), ['date', 'name']);
  eq(placeholders('No placeholders'), []);
});

test('code point length counts astral characters once', () => {
  eq(cpLen('a😀b'), 3);
});
