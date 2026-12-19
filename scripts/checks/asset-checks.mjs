// Checks V10 and V11: precache consistency, PWA assets, repository size, binary files, JS line counts.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { ROOT, walkProject, listFiles } from '../lib/content.mjs';

export async function checkV10() {
  const errors = [];
  const { collectPrecacheFiles, computeVersion } = await import('../build-precache.mjs');
  const manifestPath = path.join(ROOT, 'precache-manifest.js');
  if (!fs.existsSync(manifestPath)) {
    errors.push('precache-manifest.js is missing. Run: node scripts/build-precache.mjs');
  } else {
    const sandbox = { self: {} };
    try {
      vm.runInNewContext(fs.readFileSync(manifestPath, 'utf8'), sandbox, { filename: 'precache-manifest.js' });
      const listed = sandbox.self.__PRECACHE_FILES || [];
      const real = collectPrecacheFiles();
      const missing = real.filter((f) => !listed.includes(f));
      const extra = listed.filter((f) => !real.includes(f));
      for (const f of missing) errors.push('precache list is missing: ' + f);
      for (const f of extra) errors.push('precache list has a file that does not exist: ' + f);
      if (!missing.length && !extra.length && listed.join('|') !== real.join('|')) errors.push('precache list is not sorted or differs from the real list');
      if (sandbox.self.__PRECACHE_VERSION !== computeVersion(real)) errors.push('precache version is stale. Run: node scripts/build-precache.mjs');
    } catch (e) {
      errors.push('precache-manifest.js failed to evaluate: ' + e.message);
    }
  }
  for (const icon of ['icons/icon.svg', 'icons/icon-maskable.svg']) {
    if (!fs.existsSync(path.join(ROOT, icon))) errors.push(icon + ' is missing');
  }
  const manifestFile = path.join(ROOT, 'manifest.webmanifest');
  if (!fs.existsSync(manifestFile)) errors.push('manifest.webmanifest is missing');
  else {
    try {
      const m = JSON.parse(fs.readFileSync(manifestFile, 'utf8'));
      for (const key of ['name', 'short_name', 'lang', 'start_url', 'scope', 'display', 'icons']) {
        if (!(key in m)) errors.push('manifest.webmanifest: missing ' + key);
      }
      if (m.start_url !== './' || m.scope !== './') errors.push('manifest.webmanifest: start_url and scope must be "./"');
      if (!Array.isArray(m.icons) || m.icons.length < 2) errors.push('manifest.webmanifest: needs at least two icons');
    } catch (e) { errors.push('manifest.webmanifest is not valid JSON: ' + e.message); }
  }
  const swPath = path.join(ROOT, 'sw.js');
  if (!fs.existsSync(swPath)) errors.push('sw.js is missing');
  else {
    const sw = fs.readFileSync(swPath, 'utf8');
    try { new vm.Script(sw, { filename: 'sw.js' }); } catch (e) { errors.push('sw.js does not parse: ' + e.message); }
    if (!sw.includes("importScripts('./precache-manifest.js')") && !sw.includes("importScripts('precache-manifest.js')")) errors.push("sw.js must call importScripts with precache-manifest.js");
    if (!sw.includes('skipWaiting')) errors.push('sw.js must call skipWaiting when asked');
  }
  return { id: 'V10', title: 'Precache list, manifest, icons, service worker', errors };
}

const BINARY_EXT = ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.ico', '.bmp', '.woff', '.woff2', '.ttf', '.otf', '.eot', '.pdf', '.zip', '.gz', '.mp3', '.mp4', '.wav', '.ogg', '.wasm', '.exe', '.dll'];

export function checkV11() {
  const errors = [];
  const warnings = [];
  let total = 0;
  let count = 0;
  walkProject(ROOT, (rel, full) => {
    const stat = fs.statSync(full);
    total += stat.size;
    count += 1;
    const ext = path.extname(rel).toLowerCase();
    if (BINARY_EXT.includes(ext)) errors.push('binary file is not allowed: ' + rel);
    else {
      const buf = fs.readFileSync(full);
      const sample = buf.subarray(0, Math.min(buf.length, 8192));
      if (sample.includes(0)) errors.push('file looks binary (NUL byte): ' + rel);
    }
    if (rel.startsWith('js/') && rel.endsWith('.js')) {
      const lineCount = fs.readFileSync(full, 'utf8').split('\n').length;
      if (lineCount > 600) errors.push(rel + ' has ' + lineCount + ' lines (hard maximum 600)');
      else if (lineCount > 400) warnings.push(rel + ' has ' + lineCount + ' lines (target is under 400)');
    }
  });
  if (total > 5 * 1024 * 1024) errors.push('repository is ' + (total / 1024 / 1024).toFixed(2) + ' MB; limit is 5 MB');
  for (const doc of ['README.md', 'SPEC.md', 'TODO.md', 'DECISIONS.md', 'CONTENT_REVIEW.md', 'QA_CHECKLIST.md', 'FINAL_REPORT.md', 'LICENSE-CODE', 'LICENSE-CONTENT']) {
    if (!fs.existsSync(path.join(ROOT, doc))) errors.push('required document is missing: ' + doc);
  }
  return { id: 'V11', title: 'Repo size, no binary files, JS line counts', errors, warnings, info: count + ' files, ' + (total / 1024).toFixed(1) + ' KB' };
}

export function listJsFiles() {
  const dir = path.join(ROOT, 'js');
  return fs.existsSync(dir) ? listFiles(dir, dir, ['.js']).map((f) => 'js/' + f) : [];
}
