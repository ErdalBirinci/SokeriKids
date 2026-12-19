// Forbidden-content lint (V4). This is a safety net, not a substitute for native or expert review.
import { CONTENT_FILES, walkStrings } from './lib/content.mjs';

const EMERGENCY_NUMBERS = /\b(?:911|112|999|000)\b/g;

export function lintText(text, { terms, brands, locale, allowInsulin }) {
  const lower = String(text).toLocaleLowerCase(locale || 'en');
  const hits = [];
  const test = (category, re, value) => {
    re.lastIndex = 0;
    const m = re.exec(value);
    if (m) hits.push({ category, match: m[0] });
  };
  if (!allowInsulin && terms.insulin) test('INSULIN', terms.insulin, lower);
  for (const [category, list] of Object.entries(terms.terms || {})) {
    for (const re of list) test(category, re, lower);
  }
  for (const re of brands || []) test('BRAND', re, lower);
  EMERGENCY_NUMBERS.lastIndex = 0;
  const em = EMERGENCY_NUMBERS.exec(lower);
  if (em) hits.push({ category: 'EMERGENCY', match: em[0] });
  return hits;
}

export function lintBundle(code, bundle, terms, brands) {
  const problems = [];
  const locale = terms.locale || code;
  for (const file of CONTENT_FILES) {
    const data = bundle[file];
    if (!data) continue;
    walkStrings(data, (text, p) => {
      const allowInsulin = file === 'facts';
      const hits = lintText(text, { terms, brands, locale, allowInsulin });
      for (const h of hits) {
        problems.push({
          file,
          path: p.join('.'),
          category: h.category,
          match: h.match,
          text
        });
      }
    });
  }
  return problems;
}

export function validateTermFile(terms) {
  const problems = [];
  if (!terms || typeof terms !== 'object') return ['term file has no default export object'];
  if (!terms.insulin) problems.push('missing insulin pattern');
  for (let i = 1; i <= 14; i++) {
    const key = 'L' + i;
    const list = terms.terms && terms.terms[key];
    if (!Array.isArray(list)) problems.push('missing category ' + key);
    else if (list.length < 3) problems.push('category ' + key + ' has fewer than 3 entries');
    else if (!list.every((r) => r instanceof RegExp)) problems.push('category ' + key + ' has a non-RegExp entry');
  }
  return problems;
}
