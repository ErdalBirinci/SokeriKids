// Settings model: defaults, validation, migration and persistence.
import { getJSON, setJSON, setSchemaVersion, clearAll, SCHEMA_VERSION } from './storage.js';
import { sanitizeName, sanitizeEmergency } from './sanitize.js';
import { HAIR_STYLES, EXPRESSIONS, SKIN_TONES, HAIR_COLORS, CLOTHING_COLORS, DEFAULT_CHARACTER } from './art/child.js';

export const BANDS = ['3-5', '6-8', '9-12'];
export const PAPERS = ['a4', 'letter'];
export const TEXT_SIZES = ['normal', 'large', 'xlarge'];
export const SPACINGS = ['normal', 'wide'];
const SETTINGS_KEY = 'settings';

export function defaultCharacter() {
  return { ...DEFAULT_CHARACTER };
}

export function detectPaper(browserLanguages) {
  const list = Array.isArray(browserLanguages) && browserLanguages.length ? browserLanguages : ['en'];
  const primary = String(list[0] || 'en');
  const parts = primary.split(/[-_]/);
  const region = parts.length > 1 ? parts[1].toUpperCase() : '';
  return region === 'US' || region === 'CA' ? 'letter' : 'a4';
}

export function baseDefaults(browserLanguages) {
  return {
    schemaVersion: SCHEMA_VERSION,
    language: 'en',
    languageChosen: false,
    childName: '',
    ageBand: '6-8',
    paper: detectPaper(browserLanguages),
    paperChosen: false,
    emergencyNumber: '',
    inkSaver: false,
    textSize: 'normal',
    spacing: 'normal',
    character: defaultCharacter(),
    suggestionDismissed: false
  };
}

function clampIndex(value, list, fallback) {
  const n = Number(value);
  if (Number.isInteger(n) && n >= 0 && n < list.length) return n;
  return fallback;
}

export function validateCharacter(input) {
  const c = input && typeof input === 'object' ? input : {};
  return {
    skin: clampIndex(c.skin, SKIN_TONES, DEFAULT_CHARACTER.skin),
    hair: HAIR_STYLES.includes(c.hair) ? c.hair : DEFAULT_CHARACTER.hair,
    hairColor: clampIndex(c.hairColor, HAIR_COLORS, DEFAULT_CHARACTER.hairColor),
    clothing: clampIndex(c.clothing, CLOTHING_COLORS, DEFAULT_CHARACTER.clothing),
    glasses: !!c.glasses,
    sensor: !!c.sensor,
    pump: !!c.pump,
    expression: EXPRESSIONS.includes(c.expression) ? c.expression : DEFAULT_CHARACTER.expression
  };
}

// Accept v1 (older field names) and v2 objects, and always return a complete, valid settings object.
export function validateSettings(input, browserLanguages) {
  const base = baseDefaults(browserLanguages);
  const raw = input && typeof input === 'object' ? input : {};
  const legacy = raw.schemaVersion === 1 || !('childName' in raw);
  const out = { ...base };
  const language = raw.language;
  if (typeof language === 'string' && /^[a-z]{2}$/.test(language)) out.language = language;
  out.languageChosen = !!(raw.languageChosen || raw.languageSelected || legacy === false && raw.languageChosen);
  const rawName = raw.childName !== undefined ? raw.childName : (legacy ? raw.name : '');
  out.childName = sanitizeName(rawName);
  const band = raw.ageBand !== undefined ? raw.ageBand : (legacy ? raw.band : '');
  if (BANDS.includes(band)) out.ageBand = band;
  const paper = raw.paper !== undefined ? raw.paper : (legacy ? raw.paperSize : '');
  if (PAPERS.includes(paper)) { out.paper = paper; out.paperChosen = true; } else out.paper = base.paper;
  if (raw.paperChosen === true) out.paperChosen = true;
  const emergency = raw.emergencyNumber !== undefined ? raw.emergencyNumber : (legacy ? raw.emergency : '');
  out.emergencyNumber = sanitizeEmergency(emergency);
  out.inkSaver = !!raw.inkSaver;
  if (TEXT_SIZES.includes(raw.textSize)) out.textSize = raw.textSize;
  if (SPACINGS.includes(raw.spacing)) out.spacing = raw.spacing;
  out.character = validateCharacter(raw.character);
  out.suggestionDismissed = !!(raw.suggestionDismissed || raw.suggestionDismissedAt);
  out.schemaVersion = SCHEMA_VERSION;
  return out;
}

export function loadSettings(browserLanguages) {
  const langs = browserLanguages || (typeof navigator !== 'undefined' ? (navigator.languages || [navigator.language || 'en-US']) : ['en-US']);
  const stored = getJSON(SETTINGS_KEY, null);
  const merged = validateSettings(stored, langs);
  // A v1 stored object did not have a paper setting; keep the detected default in that case.
  if (stored && stored.schemaVersion === 1 && stored.paperSize === undefined && stored.paper === undefined) {
    merged.paper = detectPaper(langs);
    merged.paperChosen = false;
  }
  return merged;
}

export function saveSettings(settings) {
  const clean = validateSettings(settings, typeof navigator !== 'undefined' ? (navigator.languages || [navigator.language]) : undefined);
  clean.paperChosen = !!settings.paperChosen;
  setJSON(SETTINGS_KEY, clean);
  setSchemaVersion(SCHEMA_VERSION);
  return clean;
}

export function resetEverything(browserLanguages) {
  clearAll();
  return baseDefaults(browserLanguages);
}

export function settingsStorageKey() {
  return SETTINGS_KEY;
}
