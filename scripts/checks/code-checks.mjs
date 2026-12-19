// Checks V7, V8, V13, V14: external URLs, CSP, unsafe APIs, HTML basics, logical CSS, name insertion.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, listFiles } from '../lib/content.mjs';

export const CSP_EXACT = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; manifest-src 'self'; worker-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'";

const EXTERNAL_URL = /(?:https?:)?\/\/[a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d+)?/i;
const NAMESPACE_URL = 'www.w3.org/2000/svg';

function read(rel) { return fs.readFileSync(path.join(ROOT, rel), 'utf8'); }
function exists(rel) { return fs.existsSync(path.join(ROOT, rel)); }
function lines(src) { return src.split(/\r?\n/); }

export function scanUrls() {
  const errors = [];
  const files = [];
  if (exists('index.html')) files.push('index.html');
  for (const dir of ['css', 'content', 'js', 'icons']) {
    const abs = path.join(ROOT, dir);
    if (fs.existsSync(abs)) files.push(...listFiles(abs).map((f) => dir + '/' + f));
  }
  for (const f of ['site.config.js', 'manifest.webmanifest', 'sw.js']) if (exists(f)) files.push(f);
  for (const rel of files) {
    if (!/\.(html|css|js|svg|webmanifest)$/.test(rel)) continue;
    const src = read(rel);
    lines(src).forEach((line, i) => {
      let clean = line.split(NAMESPACE_URL).join('');
      if (rel === 'site.config.js' && /siteUrl\s*:/.test(line)) clean = '';
      if (EXTERNAL_URL.test(clean)) errors.push(rel + ':' + (i + 1) + ' external URL: ' + line.trim().slice(0, 110));
    });
  }
  return errors;
}

export function checkV7() {
  const errors = [];
  errors.push(...scanUrls());
  if (!exists('index.html')) errors.push('index.html is missing');
  else {
    const html = read('index.html');
    const m = html.match(/<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]+)"\s*\/?>/i);
    if (!m) errors.push('index.html: CSP meta tag is missing');
    else if (m[1] !== CSP_EXACT) errors.push('index.html: CSP meta content is not exact');
    if (/<style[\s>]/i.test(html)) errors.push('index.html: inline <style> element found');
    if (/\sstyle\s*=/i.test(html)) errors.push('index.html: style attribute found');
    if (/<[^>]+\son[a-z]+\s*=/i.test(html)) errors.push('index.html: inline event handler found');
    if (/javascript:/i.test(html)) errors.push('index.html: javascript: URL found');
    for (const tag of html.match(/<script\b[^>]*>/gi) || []) {
      if (!/\bsrc\s*=/.test(tag)) errors.push('index.html: inline script tag found: ' + tag);
    }
  }
  const jsFiles = fs.existsSync(path.join(ROOT, 'js')) ? listFiles(path.join(ROOT, 'js'), path.join(ROOT, 'js'), ['.js']).map((f) => 'js/' + f) : [];
  const forbidden = [
    [/\binnerHTML\b/, 'innerHTML'],
    [/\bouterHTML\b/, 'outerHTML'],
    [/\binsertAdjacentHTML\b/, 'insertAdjacentHTML'],
    [/\beval\s*\(/, 'eval('],
    [/\bnew\s+Function\b/, 'new Function'],
    [/\bdocument\.write\b/, 'document.write'],
    [/\.style\.cssText\b/, 'style.cssText']
  ];
  for (const rel of jsFiles) {
    const src = read(rel);
    lines(src).forEach((line, i) => {
      for (const [re, name] of forbidden) if (re.test(line)) errors.push(rel + ':' + (i + 1) + ' uses ' + name);
      if (/setAttribute\(\s*['"](?:style|on[a-z]+)['"]/i.test(line)) errors.push(rel + ':' + (i + 1) + ' sets a forbidden attribute');
    });
  }
  return { id: 'V7', title: 'No external URLs, exact CSP, no unsafe APIs', errors };
}

export function checkV8() {
  const errors = [];
  if (!exists('index.html')) return { id: 'V8', title: 'HTML baseline', errors: ['index.html is missing'] };
  const html = read('index.html');
  const htmlTag = (html.match(/<html\b[^>]*>/i) || [''])[0];
  if (!/\blang\s*=\s*"[a-z]{2}"/.test(htmlTag)) errors.push('index.html: <html> needs a lang attribute');
  if (!/<meta\s+name="viewport"\s+content="[^"]*width=device-width/i.test(html)) errors.push('index.html: viewport meta is missing');
  if (!/<title>[^<]+<\/title>/i.test(html)) errors.push('index.html: title is missing');
  if (!/<main\b[^>]*>/i.test(html)) errors.push('index.html: main landmark is missing');
  if (!/<header\b/i.test(html)) errors.push('index.html: header landmark is missing');
  if (!/<footer\b/i.test(html)) errors.push('index.html: footer landmark is missing');
  for (const img of html.match(/<img\b[^>]*>/gi) || []) {
    if (!/\balt\s*=/.test(img)) errors.push('index.html: <img> without alt: ' + img);
  }
  const interactive = html.match(/<(?:a|button)\b[^>]*>[\s\S]*?<\/(?:a|button)>/gi) || [];
  for (const el of interactive) {
    const open = el.match(/^<[^>]+>/)[0];
    const text = el.replace(/^<[^>]+>/, '').replace(/<[^>]+>/g, '').trim();
    if (!text && !/aria-label\s*=\s*"[^"]+"/.test(open) && !/aria-labelledby\s*=\s*"[^"]+"/.test(open) && !/title\s*=\s*"[^"]+"/.test(open)) {
      errors.push('index.html: interactive element without an accessible name: ' + open.slice(0, 80));
    }
  }
  return { id: 'V8', title: 'HTML lang, viewport, title, landmarks, names', errors };
}

const CSS_PATTERNS = [
  [/(?:^|[;{\s])(?:margin|padding|border)-(?:left|right)(?:-[a-z]+)?\s*:/i, 'physical box property'],
  [/(?:^|[;{\s])(?:left|right)\s*:\s*[^:]/i, 'physical inset property'],
  [/text-align\s*:\s*(?:left|right)\b/i, 'physical text-align value'],
  [/float\s*:\s*(?:left|right)\b/i, 'physical float value'],
  [/border-(?:top|bottom)-(?:left|right)-radius\s*:/i, 'physical corner radius'],
  [/background-position(?:-x)?\s*:\s*(?:left|right)\b/i, 'physical background position']
];
const JS_PATTERNS = [
  [/\.style\.(?:left|right|marginLeft|marginRight|paddingLeft|paddingRight|borderLeft|borderRight|textAlign)\b/, 'physical style property'],
  [/\.style\.setProperty\(\s*['"](?:left|right|margin-left|margin-right|padding-left|padding-right|border-left|border-right|text-align)['"]/, 'physical setProperty'],
  [/\.style\.cssText\b/, 'cssText assignment']
];

export function checkV13() {
  const errors = [];
  const cssDir = path.join(ROOT, 'css');
  const cssFiles = fs.existsSync(cssDir) ? listFiles(cssDir, cssDir, ['.css']).map((f) => 'css/' + f) : [];
  for (const rel of cssFiles) {
    lines(read(rel)).forEach((line, i) => {
      if (line.includes('rtl-ok:')) return;
      for (const [re, name] of CSS_PATTERNS) if (re.test(line)) errors.push(rel + ':' + (i + 1) + ' ' + name + ': ' + line.trim().slice(0, 90));
    });
  }
  const jsDir = path.join(ROOT, 'js');
  const jsFiles = fs.existsSync(jsDir) ? listFiles(jsDir, jsDir, ['.js']).map((f) => 'js/' + f) : [];
  for (const rel of jsFiles) {
    lines(read(rel)).forEach((line, i) => {
      if (line.includes('rtl-ok:')) return;
      for (const [re, name] of JS_PATTERNS) if (re.test(line)) errors.push(rel + ':' + (i + 1) + ' ' + name);
    });
  }
  return { id: 'V13', title: 'Logical CSS properties only', errors };
}

export function checkV14() {
  const errors = [];
  const jsDir = path.join(ROOT, 'js');
  if (!fs.existsSync(path.join(jsDir, 'bidi.js'))) return { id: 'V14', title: 'Name insertion through bidi helper', errors: ['js/bidi.js is missing'] };
  const bidiSrc = read('js/bidi.js');
  if (!bidiSrc.includes('bdi')) errors.push('js/bidi.js: must wrap names in <bdi>');
  if (!bidiSrc.includes('unicode-bidi')) errors.push('js/bidi.js: must set unicode-bidi for SVG names');
  if (!/export function appendName\b/.test(bidiSrc)) errors.push('js/bidi.js: appendName helper is missing');
  // Files where settings.childName is allowed without the bidi helper: the storage/model layer and the settings form.
  const modelFiles = new Set(['js/bidi.js', 'js/sanitize.js', 'js/settings.js', 'js/views/settings.js']);
  const files = listFiles(jsDir, jsDir, ['.js']).map((f) => 'js/' + f);
  for (const rel of files) {
    lines(read(rel)).forEach((line, i) => {
      const loc = rel + ':' + (i + 1);
      const code = line.replace(/\/\/.*$/, '');
      if (!modelFiles.has(rel) && /\bchildName\b/.test(code)) {
        const ok = /appendName|appendSvgName|bylineNode/.test(code);
        if (!ok) errors.push(loc + ' uses childName without the bidi helper: ' + line.trim().slice(0, 90));
      }
      if (/`[^`]*\$\{[^}]*\bchildName\b[^}]*\}/.test(code)) errors.push(loc + ' inserts the child name in a template literal');
      if (/\+\s*(?:[a-zA-Z_$]+\.)*childName\b/.test(code)) errors.push(loc + ' concatenates the child name into a string');
      if (/\bchildName\s*\+\s*['"`]/.test(code)) errors.push(loc + ' concatenates the child name into a string');
      if (/textContent\s*=\s*[^;\n]*childName\b/.test(code)) errors.push(loc + ' writes the child name with textContent directly');
      if (/['"`]\{name\}['"`]/.test(code) && rel !== 'js/printables.js' && rel !== 'js/i18n.js') errors.push(loc + ' handles the {name} placeholder outside the byline helper');
      if (/replace\(\s*['"`]\{name\}['"`]/.test(code)) errors.push(loc + ' replaces {name} without the bidi helper');
    });
  }
  const printables = read('js/printables.js');
  if (!/export function bylineNode\b/.test(printables)) errors.push('js/printables.js: bylineNode helper (bdi-wrapped) is missing');
  return { id: 'V14', title: 'Name insertion through bidi helper', errors };
}
