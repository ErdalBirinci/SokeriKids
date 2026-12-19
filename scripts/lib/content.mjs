// Shared helpers for verify.mjs, build-precache.mjs and tests. Node built-ins only.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const ROOT = path.resolve(fileURLToPath(new URL('../..', import.meta.url)));
export const CONTENT_FILES = ['ui', 'facts', 'feelings', 'certificates', 'storyA', 'storyB', 'guide', 'school', 'puzzles'];

export async function importProject(relPath) {
  const url = pathToFileURL(path.join(ROOT, relPath)).href;
  return (await import(url)).default;
}

export async function loadLanguages() {
  return importProject('content/languages.js');
}

export async function loadLimits() {
  return importProject('content/layout-limits.js');
}

export async function loadEnabledLanguages() {
  const langs = await loadLanguages();
  return langs.filter((l) => l.enabled);
}

export function contentDir(code) {
  return path.join(ROOT, 'content', 'i18n', code);
}

export function contentExists(code) {
  return CONTENT_FILES.every((f) => fs.existsSync(path.join(contentDir(code), f + '.js')));
}

export async function loadBundle(code) {
  const out = {};
  for (const f of CONTENT_FILES) {
    const file = path.join(contentDir(code), f + '.js');
    if (!fs.existsSync(file)) throw new Error('Missing content file: content/i18n/' + code + '/' + f + '.js');
    out[f] = (await import(pathToFileURL(file).href)).default;
  }
  return out;
}

export function cpLen(str) {
  return [...String(str)].length;
}

export function walkStrings(value, visit, p = []) {
  if (typeof value === 'string') { visit(value, p); return; }
  if (Array.isArray(value)) { value.forEach((v, i) => walkStrings(v, visit, [...p, String(i)])); return; }
  if (value && typeof value === 'object') {
    for (const k of Object.keys(value)) walkStrings(value[k], visit, [...p, k]);
  }
}

export function flattenStrings(obj) {
  const map = new Map();
  walkStrings(obj, (s, p) => map.set(p.join('.'), s));
  return map;
}

export function placeholders(str) {
  const out = [];
  for (const m of String(str).matchAll(/\{([a-zA-Z]+)\}/g)) out.push(m[1]);
  return [...new Set(out)].sort();
}

// Split text into sentences. Recognizes . ! ? ؟ … and leading ¡ ¿ punctuation.
// Closing quotes/brackets after a terminator stay in the same sentence.
export function splitSentences(text) {
  const chars = [...String(text)];
  const closing = new Set(['.', '!', '?', '؟', '…', '"', '”', '’', ')', ']']);
  const out = [];
  let cur = '';
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    cur += ch;
    if (ch === '.' || ch === '!' || ch === '?' || ch === '؟' || ch === '…') {
      let j = i + 1;
      while (j < chars.length && closing.has(chars[j])) { cur += chars[j]; j++; }
      const next = chars[j];
      if (next === undefined || /\s/.test(next)) {
        out.push(cur);
        cur = '';
        i = j - 1;
      }
    }
  }
  if (cur.trim()) out.push(cur);
  return out
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

export function listFiles(dir, base = dir, exts = null) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...listFiles(full, base, exts));
    else {
      const rel = path.relative(base, full).split(path.sep).join('/');
      if (!exts || exts.some((e) => rel.endsWith(e))) out.push(rel);
    }
  }
  return out.sort();
}

export function walkProject(dir, visit, skip = new Set(['.git', 'node_modules', '.cloud-attachments'])) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skip.has(entry.name)) continue;
    if (entry.isDirectory() && entry.name.startsWith('.') && entry.name !== '.github') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkProject(full, visit, skip);
    else visit(path.relative(ROOT, full).split(path.sep).join('/'), full);
  }
}

export function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
