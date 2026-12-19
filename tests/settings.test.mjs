import { test, eq, assert } from './harness.mjs';
import { MemoryStorage } from '../scripts/lib/dom-stub.mjs';
import { resetStorageProbe } from '../js/storage.js';
import {
  baseDefaults, detectPaper, validateSettings, loadSettings, saveSettings, resetEverything, BANDS, PAPERS
} from '../js/settings.js';

function freshStorage() {
  const ls = new MemoryStorage();
  Object.defineProperty(globalThis, 'localStorage', { value: ls, configurable: true, writable: true });
  resetStorageProbe();
  return ls;
}

test('paper defaults: Letter for US and CA browsers, A4 otherwise', () => {
  eq(detectPaper(['en-US']), 'letter');
  eq(detectPaper(['en-CA', 'en']), 'letter');
  eq(detectPaper(['fr-CA']), 'letter');
  eq(detectPaper(['en-GB']), 'a4');
  eq(detectPaper(['de-DE']), 'a4');
  eq(detectPaper(['tr-TR']), 'a4');
  eq(detectPaper([]), 'a4');
  eq(detectPaper(undefined), 'a4');
});

test('base defaults are English, A4 unless region is US or CA, empty name and emergency', () => {
  const d = baseDefaults(['de-DE']);
  eq(d.language, 'en');
  eq(d.paper, 'a4');
  eq(d.ageBand, '6-8');
  eq(d.childName, '');
  eq(d.emergencyNumber, '');
  eq(d.inkSaver, false);
  eq(d.textSize, 'normal');
  eq(d.spacing, 'normal');
  eq(BANDS, ['3-5', '6-8', '9-12']);
  eq(PAPERS, ['a4', 'letter']);
});

test('validateSettings repairs invalid values', () => {
  const s = validateSettings({
    language: 'xx!', childName: '<b>Ada</b> 1', ageBand: '99', paper: 'tabloid', emergencyNumber: 'abc+1 555',
    textSize: 'huge', spacing: 'wide', inkSaver: 1, character: { skin: 99, hair: 'mohawk', hairColor: -1, clothing: 3, glasses: true }
  }, ['en-GB']);
  eq(s.language, 'en');
  eq(s.childName, 'bAdab');
  eq(s.ageBand, '6-8');
  eq(s.paper, 'a4');
  eq(s.emergencyNumber, '+1 555');
  eq(s.textSize, 'normal');
  eq(s.spacing, 'wide');
  eq(s.inkSaver, true);
  eq(s.character.skin, 0);
  eq(s.character.hair, 'short');
  eq(s.character.hairColor, 0);
  eq(s.character.clothing, 3);
  eq(s.character.glasses, true);
});

test('v1 settings migrate to the current schema', () => {
  const old = {
    schemaVersion: 1, name: '  Ada  ', band: '3-5', paperSize: 'letter', emergency: '+1 555 0100',
    language: 'en', character: { skin: 2, hair: 'curly' }
  };
  const s = validateSettings(old, ['de-DE']);
  eq(s.schemaVersion, 2);
  eq(s.childName, 'Ada');
  eq(s.ageBand, '3-5');
  eq(s.paper, 'letter');
  eq(s.paperChosen, true);
  eq(s.emergencyNumber, '+1 555 0100');
  eq(s.character.skin, 2);
  eq(s.character.hair, 'curly');
  eq(s.character.pump, false);
});

test('v1 settings without a paper value use the detected default', () => {
  const ls = freshStorage();
  ls.setItem('sokerikids.settings', JSON.stringify({ schemaVersion: 1, name: 'Ada' }));
  const s = loadSettings(['en-US']);
  eq(s.paper, 'letter');
  eq(s.paperChosen, false);
  eq(s.childName, 'Ada');
});

test('save and load round trip, and resetEverything clears stored data', () => {
  const ls = freshStorage();
  const saved = saveSettings({ ...baseDefaults(['en-GB']), childName: 'Ada', paper: 'letter', paperChosen: true, inkSaver: true, emergencyNumber: '+1 555' });
  eq(saved.paper, 'letter');
  eq(ls.getItem('sokerikids.schemaVersion'), '2');
  const loaded = loadSettings(['en-GB']);
  eq(loaded.childName, 'Ada');
  eq(loaded.paper, 'letter');
  eq(loaded.inkSaver, true);
  ls.setItem('other.key', 'keep');
  const fresh = resetEverything(['en-GB']);
  eq(fresh.childName, '');
  eq(fresh.paper, 'a4');
  eq(ls.getItem('sokerikids.settings'), null);
  assert(ls.getItem('other.key') === 'keep');
});

test('saved user paper setting wins over browser region', () => {
  freshStorage();
  saveSettings({ ...baseDefaults(['en-US']), paper: 'a4', paperChosen: true });
  const loaded = loadSettings(['en-US']);
  eq(loaded.paper, 'a4');
});
