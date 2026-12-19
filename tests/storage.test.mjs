import { test, eq, assert } from './harness.mjs';
import { MemoryStorage } from '../scripts/lib/dom-stub.mjs';
import {
  PREFIX, SCHEMA_VERSION, resetStorageProbe, storageAvailable, getItem, setItem, removeItem,
  getJSON, setJSON, clearAll, getSchemaVersion, setSchemaVersion
} from '../js/storage.js';

function useStorage(value) {
  Object.defineProperty(globalThis, 'localStorage', { value, configurable: true, writable: true });
  resetStorageProbe();
}

test('storage works when localStorage throws (in-memory fallback)', () => {
  useStorage({
    getItem() { throw new Error('blocked'); },
    setItem() { throw new Error('blocked'); },
    removeItem() { throw new Error('blocked'); },
    key() { throw new Error('blocked'); },
    get length() { throw new Error('blocked'); }
  });
  eq(storageAvailable(), false);
  eq(setItem('a', '1'), false);
  eq(getItem('a'), '1');
  eq(setItem('a', '2'), false);
  eq(getItem('a'), '2');
  removeItem('a');
  eq(getItem('a'), null);
  setJSON('obj', { x: 1 });
  eq(getJSON('obj', null), { x: 1 });
  clearAll();
  eq(getItem('obj'), null);
});

test('storage works when localStorage is missing', () => {
  useStorage(undefined);
  eq(storageAvailable(), false);
  setItem('k', 'v');
  eq(getItem('k'), 'v');
});

test('storage uses the sokerikids. prefix and schema version', () => {
  const ls = new MemoryStorage();
  useStorage(ls);
  eq(storageAvailable(), true);
  setItem('settings', '{"a":1}');
  eq(ls.getItem(PREFIX + 'settings'), '{"a":1}');
  eq(getItem('settings'), '{"a":1}');
  setSchemaVersion(SCHEMA_VERSION);
  eq(getSchemaVersion(), SCHEMA_VERSION);
  eq(ls.getItem(PREFIX + 'schemaVersion'), String(SCHEMA_VERSION));
});

test('corrupt JSON falls back to the default and clearAll keeps foreign keys', () => {
  const ls = new MemoryStorage();
  ls.setItem('other.app', 'keep-me');
  useStorage(ls);
  setItem('bad', '{not json');
  eq(getJSON('bad', { ok: true }), { ok: true });
  setItem('one', '1');
  setItem('two', '2');
  clearAll();
  eq(getItem('one'), null);
  eq(getItem('two'), null);
  eq(ls.getItem('other.app'), 'keep-me');
  assert(ls.length === 1);
});
