// Language registry access, on-demand content loading, translation lookup and detection logic.
import languages from '../content/languages.js';

export const CONTENT_FILES = ['ui', 'facts', 'feelings', 'certificates', 'storyA', 'storyB', 'guide', 'school', 'puzzles'];

const cache = new Map();

// Enabled languages: English first, then alphabetical by code.
export function enabledLanguages() {
  const list = languages.filter((l) => l.enabled);
  return list.sort((a, b) => {
    if (a.code === 'en') return -1;
    if (b.code === 'en') return 1;
    return a.code < b.code ? -1 : a.code > b.code ? 1 : 0;
  });
}

export function findLanguage(code) {
  const enabled = enabledLanguages();
  return enabled.find((l) => l.code === code) || enabled.find((l) => l.isDefault) || enabled[0];
}

export function registryEntries() {
  return languages;
}

export async function loadLanguage(code) {
  const lang = findLanguage(code);
  if (cache.has(lang.code)) return cache.get(lang.code);
  const loaded = await Promise.all(CONTENT_FILES.map(async (name) => {
    const mod = await import('../content/i18n/' + lang.code + '/' + name + '.js');
    return [name, mod.default];
  }));
  const bundle = { lang, code: lang.code };
  for (const [name, data] of loaded) bundle[name] = data;
  cache.set(lang.code, bundle);
  return bundle;
}

export function getPath(obj, path) {
  let cur = obj;
  for (const part of String(path).split('.')) {
    if (cur === null || cur === undefined) return undefined;
    cur = cur[part];
  }
  return cur;
}

// Translate a dotted key from ui and replace {placeholders} with values from vars.
export function t(bundle, path, vars = {}) {
  const raw = getPath(bundle.ui, path);
  const template = typeof raw === 'string' ? raw : '';
  return template.replace(/\{([a-zA-Z]+)\}/g, (whole, key) => (key in vars ? String(vars[key]) : whole));
}

export function hasPath(bundle, path) {
  return typeof getPath(bundle.ui, path) === 'string';
}

// Language suggestion for a first visit. Never switches automatically.
// Returns the suggested language entry, or null.
export function suggestLanguage(browserLanguages, currentCode, settings) {
  if (!settings || settings.languageChosen || settings.suggestionDismissed) return null;
  if (currentCode && currentCode !== 'en') return null;
  const list = Array.isArray(browserLanguages) && browserLanguages.length ? browserLanguages : [];
  const first = String(list[0] || '').toLowerCase();
  if (!first) return null;
  const primary = first.split(/[-_]/)[0];
  if (!primary || primary === 'en') return null;
  const match = enabledLanguages().find((l) => l.code === primary && l.code !== 'en');
  return match || null;
}

export function applyDocumentLanguage(doc, bundle) {
  const root = doc.documentElement;
  root.lang = bundle.lang.code;
  root.dir = bundle.lang.dir;
  root.setAttribute('data-lang', bundle.lang.code);
  const classes = (root.getAttribute('class') || '').split(/\s+/).filter(Boolean);
  for (const c of classes) if (c.indexOf('lang-') === 0) root.classList.remove(c);
  root.classList.add('lang-' + bundle.lang.code);
  if (bundle.ui && bundle.ui.meta) {
    if (bundle.ui.meta.title) doc.title = bundle.ui.meta.title;
    const meta = doc.querySelector('meta[name="description"]');
    if (meta && bundle.ui.meta.description) meta.setAttribute('content', bundle.ui.meta.description);
  }
}

export function clearLanguageCache() {
  cache.clear();
}
