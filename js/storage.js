// localStorage wrapper with prefix, schema version and an in-memory fallback.
// Every read and write is guarded, so the app works when storage is blocked.
export const PREFIX = 'sokerikids.';
export const SCHEMA_VERSION = 2;

const memory = new Map();
let probed = false;
let usable = false;

function backend() {
  if (!probed) {
    probed = true;
    try {
      const ls = globalThis.localStorage;
      if (!ls) { usable = false; return null; }
      const probe = PREFIX + '__probe';
      ls.setItem(probe, '1');
      ls.removeItem(probe);
      usable = true;
    } catch (e) {
      usable = false;
    }
  }
  if (!usable) return null;
  try { return globalThis.localStorage || null; } catch (e) { return null; }
}

export function resetStorageProbe() {
  probed = false;
  usable = false;
}

export function storageAvailable() {
  return !!backend();
}

export function getItem(key) {
  const k = PREFIX + key;
  try {
    const b = backend();
    if (b) {
      const v = b.getItem(k);
      if (v !== null) return v;
    }
  } catch (e) { /* fall through to memory */ }
  return memory.has(k) ? memory.get(k) : null;
}

export function setItem(key, value) {
  const k = PREFIX + key;
  const s = String(value);
  memory.set(k, s);
  try {
    const b = backend();
    if (b) { b.setItem(k, s); return true; }
  } catch (e) { /* keep the in-memory copy */ }
  return false;
}

export function removeItem(key) {
  const k = PREFIX + key;
  memory.delete(k);
  try {
    const b = backend();
    if (b) b.removeItem(k);
  } catch (e) { /* ignore */ }
}

export function getJSON(key, fallback) {
  const raw = getItem(key);
  if (raw === null) return fallback;
  try { return JSON.parse(raw); } catch (e) { return fallback; }
}

export function setJSON(key, value) {
  let text;
  try { text = JSON.stringify(value); } catch (e) { return false; }
  return setItem(key, text);
}

export function clearAll() {
  memory.clear();
  try {
    const b = backend();
    if (b) {
      const keys = [];
      for (let i = 0; i < b.length; i++) {
        const k = b.key(i);
        if (k && k.indexOf(PREFIX) === 0) keys.push(k);
      }
      for (const k of keys) b.removeItem(k);
    }
  } catch (e) { /* ignore */ }
}

export function getSchemaVersion() {
  const raw = getItem('schemaVersion');
  return raw === null ? 0 : Number(raw) || 0;
}

export function setSchemaVersion(version) {
  setItem('schemaVersion', String(version));
}

export function memorySnapshot() {
  return new Map(memory);
}
