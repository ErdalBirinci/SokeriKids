// Checks V1-V6: content registry, parity, counts, layout limits, forbidden content, name rule, sentences.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, CONTENT_FILES, loadLanguages, loadLimits, loadBundle, contentExists, flattenStrings, placeholders, cpLen, splitSentences } from '../lib/content.mjs';
import { lintBundle, validateTermFile } from '../lint-content.mjs';
import { importProject } from '../lib/content.mjs';

const KNOWN_FEELINGS = ['happy', 'proud', 'brave', 'calm', 'excited', 'shy', 'worried', 'scared', 'angry', 'sad', 'tired', 'frustrated'];
const KNOWN_CERTS = ['brave', 'told', 'helped', 'tried', 'patient', 'team'];
const STORY_A_COUNTS = { '3-5': 8, '6-8': 10, '9-12': 12 };
const STORY_B_COUNTS = { '6-8': 8, '9-12': 10 };
const NAME_OCCURRENCE = new RegExp("(?<![\\p{L}\\p{M}'\u2019-])\\{name\\}(?![\\p{L}\\p{M}'\u2019-])", 'gu');

export function validateRegistry(langs) {
  const errs = [];
  if (!Array.isArray(langs) || langs.length === 0) return ['language registry is empty'];
  const codes = new Set();
  const defaults = langs.filter((l) => l.isDefault);
  if (defaults.length !== 1 || defaults[0].code !== 'en') errs.push('exactly one default language must exist and it must be "en"');
  if (defaults.length === 1 && !defaults[0].enabled) errs.push('the default language must be enabled');
  for (const l of langs) {
    if (!/^[a-z]{2}$/.test(l.code || '')) errs.push('invalid language code: ' + l.code);
    if (codes.has(l.code)) errs.push('duplicate language code: ' + l.code);
    codes.add(l.code);
    if (!l.nativeName) errs.push(l.code + ': missing nativeName');
    if (!['ltr', 'rtl'].includes(l.dir)) errs.push(l.code + ': dir must be "ltr" or "rtl"');
    if (!l.locale) errs.push(l.code + ': missing locale');
    if (typeof l.enabled !== 'boolean') errs.push(l.code + ': enabled must be a boolean');
    if (typeof l.nativeReviewed !== 'boolean') errs.push(l.code + ': nativeReviewed must be a boolean');
    if (l.isDefault !== (l.code === 'en')) errs.push(l.code + ': isDefault must be true only for "en"');
    if (typeof l.lengthFactor !== 'number' || !(l.lengthFactor > 0)) errs.push(l.code + ': invalid lengthFactor');
    if (!l.fontClass) errs.push(l.code + ': missing fontClass');
    const ws = l.wordsearch || {};
    if (typeof ws.enabled !== 'boolean') errs.push(l.code + ': wordsearch.enabled must be a boolean');
    if (!ws.normalize) errs.push(l.code + ': wordsearch.normalize missing');
    if (ws.enabled) {
      const chars = [...String(ws.alphabet || '')];
      if (chars.length < 20) errs.push(l.code + ': wordsearch alphabet has fewer than 20 letters');
      if (chars.some((ch) => !/\p{Lu}/u.test(ch))) errs.push(l.code + ': wordsearch alphabet must contain uppercase letters only');
      if (new Set(chars).size !== chars.length) errs.push(l.code + ': wordsearch alphabet has duplicate letters');
      if (!ws.alphabet.includes('A') || !ws.alphabet.includes('Z')) errs.push(l.code + ': wordsearch alphabet must include A and Z');
    }
    if (l.code === 'ar' && ws.enabled) errs.push('ar: word search must be disabled');
  }
  return errs;
}

export function checkCounts(bundle, label) {
  const errs = [];
  const say = (msg) => errs.push(label + ': ' + msg);
  const facts = bundle.facts || {};
  const factKeys = Object.keys(facts).sort();
  if (factKeys.join(',') !== 'f1,f2,f3,f4,f5,f6,f7,f8') say('facts must have exactly keys f1-f8');
  for (const k of factKeys) if (!facts[k] || !facts[k].trim()) say('fact ' + k + ' is empty');

  const feelings = bundle.feelings || [];
  if (feelings.length !== 12) say('feelings must have 12 items, found ' + feelings.length);
  if (feelings.map((f) => f.id).join(',') !== KNOWN_FEELINGS.join(',')) say('feelings ids or order do not match the known 12 feelings');
  for (const f of feelings) if (!f.word || !f.prompt) say('feeling ' + f.id + ' needs word and prompt');

  const certs = bundle.certificates || [];
  if (certs.length !== 6) say('certificates must have 6 items, found ' + certs.length);
  if (certs.map((c) => c.id).join(',') !== KNOWN_CERTS.join(',')) say('certificate ids or order do not match the known 6 certificates');

  const coloringKeys = Object.keys(bundle.ui.coloring || {}).filter((k) => /^p\d+$/.test(k)).sort();
  if (coloringKeys.join(',') !== 'p1,p2,p3,p4,p5,p6,p7,p8') say('ui.coloring must have keys p1-p8');

  for (const [storyName, counts] of [['storyA', STORY_A_COUNTS], ['storyB', STORY_B_COUNTS]]) {
    const story = bundle[storyName] || {};
    const versions = Object.keys(story.versions || {}).sort();
    const want = Object.keys(counts).sort();
    if (versions.join(',') !== want.join(',')) say(storyName + ' versions must be ' + want.join(', '));
    for (const band of Object.keys(counts)) {
      const pages = (story.versions && story.versions[band] && story.versions[band].pages) || [];
      if (pages.length !== counts[band]) say(storyName + ' ' + band + ' must have ' + counts[band] + ' pages, found ' + pages.length);
      const last = pages[pages.length - 1];
      if (!last || last.kind !== 'note') say(storyName + ' ' + band + ' must end with the note page');
      pages.forEach((p, i) => {
        if (p.kind === 'note') {
          if (!p.title || !Array.isArray(p.prompts) || p.prompts.length < 3) say(storyName + ' ' + band + ' note page needs a title and at least 3 prompts');
        } else {
          if (!p.text) say(storyName + ' ' + band + ' page ' + (i + 1) + ' has no text');
          if (!p.scene || !p.scene.name || !p.scene.expression) say(storyName + ' ' + band + ' page ' + (i + 1) + ' needs scene.name and scene.expression');
        }
      });
    }
  }

  const guidePages = (bundle.guide && bundle.guide.pages) || [];
  if (guidePages.length !== 8) say('guide must have 8 pages, found ' + guidePages.length);
  const ids = new Set();
  guidePages.forEach((p, i) => {
    if (!p.id || !p.title) say('guide page ' + (i + 1) + ' needs id and title');
    if (ids.has(p.id)) say('guide page id is duplicated: ' + p.id);
    ids.add(p.id);
    if (!Array.isArray(p.blocks) || p.blocks.length === 0) say('guide page ' + p.id + ' has no blocks');
  });

  const school = bundle.school || {};
  for (const part of ['teacher', 'caregiverCard', 'sibling', 'classPoster', 'bagList']) {
    if (!school[part]) say('school.' + part + ' is missing');
  }
  if (school.teacher && (!Array.isArray(school.teacher.points) || school.teacher.points.length < 4)) say('school.teacher needs at least 4 points');
  if (school.caregiverCard && (!school.caregiverCard.planLine || !school.caregiverCard.emergencyLabel)) say('school.caregiverCard needs planLine and emergencyLabel');
  if (school.sibling && (!Array.isArray(school.sibling.facts) || school.sibling.facts.length < 4 || !Array.isArray(school.sibling.activitySteps))) say('school.sibling needs facts and activitySteps');
  if (school.classPoster && (!Array.isArray(school.classPoster.facts) || school.classPoster.facts.length < 4)) say('school.classPoster needs at least 4 facts');
  if (school.bagList && !(school.bagList.lineCount >= 4)) say('school.bagList.lineCount must be at least 4');

  const pz = bundle.puzzles || {};
  const wordCounts = { easy: 5, medium: 7, hard: 9 };
  for (const [level, n] of Object.entries(wordCounts)) {
    const words = (pz.words && pz.words[level]) || [];
    if (words.length !== n) say('puzzles.words.' + level + ' must have ' + n + ' words, found ' + words.length);
    if (new Set(words).size !== words.length) say('puzzles.words.' + level + ' has duplicate words');
    for (const w of words) if (cpLen(w) < 3) say('word "' + w + '" is shorter than 3 letters');
  }
  if (!Array.isArray(pz.situations) || pz.situations.length !== 8) say('puzzles.situations must have 8 items');
  else {
    const idsSeen = new Set();
    for (const s of pz.situations) {
      if (!s.id || !s.text || !s.feeling) say('puzzle situation needs id, text and feeling');
      if (idsSeen.has(s.id)) say('duplicate situation id: ' + s.id);
      idsSeen.add(s.id);
      if (!KNOWN_FEELINGS.includes(s.feeling)) say('situation ' + s.id + ' uses unknown feeling ' + s.feeling);
    }
  }
  if (!Array.isArray(pz.feelingsForMatching) || pz.feelingsForMatching.length !== 6) say('puzzles.feelingsForMatching must have 6 feelings');
  else if (new Set(pz.feelingsForMatching).size !== 6 || pz.feelingsForMatching.some((f) => !KNOWN_FEELINGS.includes(f))) say('puzzles.feelingsForMatching must be 6 distinct known feelings');
  if (!Array.isArray(pz.shadowsProps) || pz.shadowsProps.length !== 4) say('puzzles.shadowsProps must have 4 props');
  if (!pz.dotsShapes || !pz.dotsShapes['3-5'] || !pz.dotsShapes['6-8'] || !pz.dotsShapes['9-12']) say('puzzles.dotsShapes must define a shape for each band');

  const paletteKeys = Object.keys(bundle.ui.palette || {});
  if (paletteKeys.length !== 24) say('ui.palette must have 24 color names, found ' + paletteKeys.length);
  return errs;
}

export async function checkV1() {
  const errors = [];
  const langs = await loadLanguages();
  errors.push(...validateRegistry(langs));
  const en = await loadBundle('en');
  const enFlat = {};
  for (const f of CONTENT_FILES) enFlat[f] = flattenStrings(en[f]);
  for (const lang of langs.filter((l) => l.enabled)) {
    if (!contentExists(lang.code)) { errors.push(lang.code + ': content folder is incomplete'); continue; }
    const bundle = await loadBundle(lang.code);
    if (lang.code === 'en') continue;
    for (const f of CONTENT_FILES) {
      const flat = flattenStrings(bundle[f]);
      const ref = enFlat[f];
      for (const [key, value] of ref) {
        if (!flat.has(key)) errors.push(lang.code + '/' + f + ': missing key "' + key + '"');
        else {
          const got = flat.get(key);
          if (!got.trim()) errors.push(lang.code + '/' + f + ': empty string at "' + key + '"');
          const a = placeholders(value).join(',');
          const b = placeholders(got).join(',');
          if (a !== b) errors.push(lang.code + '/' + f + ': placeholder mismatch at "' + key + '" (' + a + ' vs ' + b + ')');
        }
      }
      for (const key of flat.keys()) if (!ref.has(key)) errors.push(lang.code + '/' + f + ': extra key "' + key + '"');
    }
    // no empty strings in any enabled language, including English
    for (const f of CONTENT_FILES) {
      for (const [key, value] of flattenStrings(bundle[f])) {
        if (!value.trim()) errors.push(lang.code + '/' + f + ': empty string at "' + key + '"');
        if (f === 'ui' && key === 'meta.title') continue;
      }
    }
    errors.push(...parityStructure(lang.code, en, bundle));
    errors.push(...checkCounts(bundle, lang.code));
  }
  for (const f of CONTENT_FILES) {
    for (const [key, value] of enFlat[f]) {
      if (!value.trim()) errors.push('en/' + f + ': empty string at "' + key + '"');
    }
  }
  errors.push(...checkCounts(en, 'en'));
  return { id: 'V1', title: 'Registry, key parity, placeholders, counts', errors };
}

function same(a, b) { return JSON.stringify(a) === JSON.stringify(b); }

function parityStructure(code, en, bundle) {
  const errs = [];
  const say = (msg) => errs.push(code + ': ' + msg);
  if (!same(bundle.feelings.map((f) => f.id), en.feelings.map((f) => f.id))) say('feelings ids/order differ from English');
  if (!same(bundle.certificates.map((c) => c.id), en.certificates.map((c) => c.id))) say('certificates ids/order differ from English');
  for (const storyName of ['storyA', 'storyB']) {
    const a = en[storyName].versions;
    const b = bundle[storyName].versions;
    if (!same(Object.keys(a).sort(), Object.keys(b).sort())) { say(storyName + ' versions differ'); continue; }
    for (const band of Object.keys(a)) {
      const pa = a[band].pages;
      const pb = (b[band] && b[band].pages) || [];
      if (pa.length !== pb.length) { say(storyName + ' ' + band + ' page count differs'); continue; }
      pa.forEach((page, i) => {
        const q = pb[i] || {};
        if ((page.kind || 'story') !== (q.kind || 'story')) say(storyName + ' ' + band + ' page ' + (i + 1) + ' kind differs');
        if (page.kind === 'note') {
          if ((page.prompts || []).length !== (q.prompts || []).length) say(storyName + ' ' + band + ' note prompts count differs');
        } else if (!same(page.scene, q.scene)) say(storyName + ' ' + band + ' page ' + (i + 1) + ' scene differs');
      });
    }
  }
  const ga = en.guide.pages;
  const gb = bundle.guide.pages;
  if (ga.length !== gb.length) say('guide page count differs');
  else ga.forEach((p, i) => {
    const q = gb[i] || {};
    if (p.id !== q.id) say('guide page ' + (i + 1) + ' id differs');
    if (!Array.isArray(q.blocks) || p.blocks.length !== q.blocks.length) { say('guide page ' + p.id + ' block count differs'); return; }
    p.blocks.forEach((blk, j) => {
      const other = q.blocks[j] || {};
      if (blk.type !== other.type) say('guide page ' + p.id + ' block ' + (j + 1) + ' type differs');
      if (Array.isArray(blk.items)) {
        if (!Array.isArray(other.items) || blk.items.length !== other.items.length) say('guide page ' + p.id + ' block ' + (j + 1) + ' item count differs');
        else if (blk.type === 'examples') {
          blk.items.forEach((ex, k) => { if (!other.items[k] || ex.band !== other.items[k].band) say('guide page ' + p.id + ' example band differs'); });
        }
      }
    });
  });
  const sa = en.school;
  const sb = bundle.school;
  const pairs = [['teacher.points', sa.teacher.points.length, (sb.teacher.points || []).length], ['caregiverCard.contactLines', sa.caregiverCard.contactLines.length, (sb.caregiverCard.contactLines || []).length], ['sibling.facts', sa.sibling.facts.length, (sb.sibling.facts || []).length], ['sibling.activitySteps', sa.sibling.activitySteps.length, (sb.sibling.activitySteps || []).length], ['classPoster.facts', sa.classPoster.facts.length, (sb.classPoster.facts || []).length]];
  for (const [name, x, y] of pairs) if (x !== y) say('school.' + name + ' item count differs (' + x + ' vs ' + y + ')');
  if (sa.bagList.lineCount !== sb.bagList.lineCount) say('school.bagList.lineCount differs');
  for (const level of ['easy', 'medium', 'hard']) {
    if ((en.puzzles.words[level] || []).length !== (bundle.puzzles.words[level] || []).length) say('puzzles.words.' + level + ' count differs');
  }
  if (!same(bundle.puzzles.situations.map((s) => s.id + ':' + s.feeling), en.puzzles.situations.map((s) => s.id + ':' + s.feeling))) say('puzzles.situations ids/feelings differ');
  if (!same(bundle.puzzles.feelingsForMatching, en.puzzles.feelingsForMatching)) say('puzzles.feelingsForMatching differs');
  if (!same(bundle.puzzles.shadowsProps, en.puzzles.shadowsProps)) say('puzzles.shadowsProps differs');
  if (!same(bundle.puzzles.dotsShapes, en.puzzles.dotsShapes)) say('puzzles.dotsShapes differs');
  if (!same(Object.keys(bundle.facts).sort(), Object.keys(en.facts).sort())) say('facts keys differ');
  return errs;
}

export async function checkV2() {
  const errors = [];
  for (const f of CONTENT_FILES) {
    if (!fs.existsSync(path.join(ROOT, 'content', 'i18n', 'en', f + '.js'))) errors.push('missing English content file: ' + f + '.js');
  }
  const langs = await loadLanguages();
  for (const lang of langs.filter((l) => l.enabled)) {
    if (!contentExists(lang.code)) { errors.push(lang.code + ': content modules missing'); continue; }
    try {
      const bundle = await loadBundle(lang.code);
      errors.push(...checkCounts(bundle, lang.code));
    } catch (e) { errors.push(lang.code + ': failed to import content: ' + e.message); }
  }
  return { id: 'V2', title: 'Content modules, required counts', errors };
}

export function checkLimits(bundle, lang, limits) {
  const errs = [];
  const f = lang.lengthFactor;
  const E = limits.slots;
  const say = (where, len, limit) => errs.push(lang.code + ': ' + where + ' has ' + len + ' code points, limit ' + Math.round(limit * f));
  const slot = (text, base, where) => { const len = cpLen(text); if (len > Math.round(base * f)) say(where, len, base); };

  for (const storyName of ['storyA', 'storyB']) {
    for (const [band, ver] of Object.entries(bundle[storyName].versions || {})) {
      ver.pages.forEach((page, i) => {
        if (page.kind === 'note') {
          page.prompts.forEach((p, j) => slot(p, E.storyNotePrompt, storyName + ' ' + band + ' note prompt ' + (j + 1)));
        } else {
          slot(page.text, E.story[band], storyName + ' ' + band + ' page ' + (i + 1) + ' text');
        }
      });
    }
  }
  for (const page of bundle.guide.pages) {
    let total = 0;
    const walk = (v) => { if (typeof v === 'string') total += cpLen(v); else if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === 'object') Object.values(v).forEach(walk); };
    walk(page);
    if (total > Math.round(E.guidePage * f)) say('guide page ' + page.id + ' body', total, E.guidePage);
  }
  bundle.feelings.forEach((fl) => {
    slot(fl.word, E.feelingWord, 'feeling ' + fl.id + ' word');
    slot(fl.prompt, E.feelingPrompt, 'feeling ' + fl.id + ' prompt');
  });
  bundle.certificates.forEach((c) => slot(c.title, E.certificateTitle, 'certificate ' + c.id + ' title'));
  bundle.puzzles.situations.forEach((s) => slot(s.text, E.situation, 'situation ' + s.id));
  for (const [k, v] of Object.entries(bundle.facts)) slot(v, E.fact, 'fact ' + k);
  const schoolParts = [['teacher', bundle.school.teacher], ['caregiverCard', bundle.school.caregiverCard], ['sibling', bundle.school.sibling], ['classPoster', bundle.school.classPoster], ['bagList', bundle.school.bagList]];
  for (const [name, part] of schoolParts) {
    let total = 0;
    const walk = (v) => { if (typeof v === 'string') total += cpLen(v); else if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === 'object') Object.values(v).forEach(walk); };
    walk(part);
    if (total > Math.round(E.schoolPart * f)) say('school.' + name, total, E.schoolPart);
  }
  const home = bundle.ui.home;
  for (const key of ['forChildText', 'forFamilyText', 'forSchoolText', 'tileColoringText', 'tileMazeText', 'tileFeelingsText', 'tileCertificateText', 'bandHelp', 'privacy']) {
    slot(home[key], E.homeCard, 'ui.home.' + key);
  }
  return errs;
}

export function checkSentences(bundle, lang, limits) {
  const errs = [];
  const f = lang.lengthFactor;
  const maxFor = (band) => limits.bandWords[band] * limits.charsPerWord * f;
  const check = (text, band, where) => {
    const max = maxFor(band);
    for (const s of splitSentences(text)) {
      const len = cpLen(s);
      if (len > max) errs.push(lang.code + ': ' + where + ' sentence has ' + len + ' code points (max ' + Math.floor(max) + ' for ' + band + '): "' + s.slice(0, 60) + '"');
    }
  };
  const bandMax = '9-12';
  for (const storyName of ['storyA', 'storyB']) {
    for (const [band, ver] of Object.entries(bundle[storyName].versions || {})) {
      ver.pages.forEach((page, i) => {
        if (page.kind === 'note') page.prompts.forEach((p, j) => check(p, band, storyName + ' ' + band + ' note prompt ' + (j + 1)));
        else {
          const sentences = splitSentences(page.text);
          check(page.text, band, storyName + ' ' + band + ' page ' + (i + 1));
          const cap = limits.maxSentencesPerPage[band];
          if (cap && sentences.length > cap) errs.push(lang.code + ': ' + storyName + ' ' + band + ' page ' + (i + 1) + ' has ' + sentences.length + ' sentences (max ' + cap + ')');
        }
      });
    }
  }
  bundle.feelings.forEach((fl) => { check(fl.word, bandMax, 'feeling ' + fl.id + ' word'); check(fl.prompt, bandMax, 'feeling ' + fl.id + ' prompt'); });
  bundle.certificates.forEach((c) => check(c.title, bandMax, 'certificate ' + c.id));
  bundle.puzzles.situations.forEach((s) => check(s.text, bandMax, 'situation ' + s.id));
  for (const [k, v] of Object.entries(bundle.facts)) check(v, bandMax, 'fact ' + k);
  for (const page of bundle.guide.pages) {
    const walk = (v, where) => {
      if (typeof v === 'string') check(v, bandMax, where);
      else if (Array.isArray(v)) v.forEach((x, i) => walk(x, where + '[' + i + ']'));
      else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => { if (typeof x === 'string') check(x, bandMax, where + '.' + k); else if (['items'].includes(k)) walk(x, where + '.' + k); else if (x && typeof x === 'object') walk(x, where + '.' + k); });
    };
    walk(page, 'guide ' + page.id);
  }
  const school = bundle.school;
  const walkSchool = (v, where) => {
    if (typeof v === 'string') { if (where !== 'bagList.lineLabel') check(v, bandMax, where); }
    else if (Array.isArray(v)) v.forEach((x, i) => walkSchool(x, where + '[' + i + ']'));
    else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => walkSchool(x, where + '.' + k));
  };
  walkSchool(school, 'school');
  return errs;
}

export async function checkV3V6() {
  const e3 = [];
  const e6 = [];
  const limits = await loadLimits();
  const langs = await loadLanguages();
  for (const lang of langs.filter((l) => l.enabled)) {
    const bundle = await loadBundle(lang.code);
    e3.push(...checkLimits(bundle, lang, limits));
    e6.push(...checkSentences(bundle, lang, limits));
  }
  return [
    { id: 'V3', title: 'Layout limits per language', errors: e3 },
    { id: 'V6', title: 'Sentence length per band', errors: e6 }
  ];
}

export async function checkV4V5() {
  const e4 = [];
  const e5 = [];
  const brands = await importProject('scripts/lint-terms/brands.js');
  const langs = await loadLanguages();
  for (const lang of langs.filter((l) => l.enabled)) {
    const termPath = path.join(ROOT, 'scripts', 'lint-terms', lang.code + '.js');
    if (!fs.existsSync(termPath)) { e4.push(lang.code + ': missing scripts/lint-terms/' + lang.code + '.js'); continue; }
    const terms = await importProject('scripts/lint-terms/' + lang.code + '.js');
    for (const p of validateTermFile(terms)) e4.push(lang.code + ': ' + p);
    if (!Array.isArray(brands) || brands.length < 10) e4.push('brands.js: brand list is too short');
    const bundle = await loadBundle(lang.code);
    for (const hit of lintBundle(lang.code, bundle, terms, brands)) {
      e4.push(lang.code + '/' + hit.file + ' ' + hit.path + ' [' + hit.category + '] "' + hit.match + '" in: ' + hit.text.slice(0, 90));
    }
    for (const f of CONTENT_FILES) {
      const walk = (v, p) => {
        if (typeof v === 'string') {
          const occurrences = v.split('{name}').length - 1;
          if (occurrences > 0) {
            NAME_OCCURRENCE.lastIndex = 0;
            const good = (v.match(NAME_OCCURRENCE) || []).length;
            if (good !== occurrences) e5.push(lang.code + '/' + f + ' ' + p.join('.') + ': {name} must stand alone: "' + v.slice(0, 90) + '"');
          }
        } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, [...p, String(i)]));
        else if (v && typeof v === 'object') Object.keys(v).forEach((k) => walk(v[k], [...p, k]));
      };
      walk(bundle[f], []);
    }
  }
  return [
    { id: 'V4', title: 'Forbidden content lint', errors: e4 },
    { id: 'V5', title: '{name} standalone rule', errors: e5 }
  ];
}
