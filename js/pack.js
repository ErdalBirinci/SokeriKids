// Print Pack selection logic and page counting. Pure functions, usable in Node tests.
import limits from '../content/layout-limits.js';

export const PACK_CATEGORIES = ['coloring', 'puzzles', 'stories', 'feelings', 'certificates', 'family', 'school'];

// Page count for one category at a given age band.
// Puzzles: 1 maze + word searches (1 for ages 6-8, 2 for 9-12 when enabled) + 1 matching + 1 spot the difference + 1 dots,
// and one answer-key page for each puzzle.
export function packPageCount(category, options = {}) {
  const band = options.band || '6-8';
  const wsEnabled = options.wordsearchEnabled !== false;
  switch (category) {
    case 'coloring': return 8;
    case 'puzzles': {
      const ws = band === '3-5' || !wsEnabled ? 0 : (band === '9-12' ? 2 : 1);
      return 2 * (4 + ws);
    }
    // Story A plus Story B (ages 6-8 and 9-12), including the note page of each book.
    case 'stories': return band === '3-5' ? 8 : band === '6-8' ? 18 : 22;
    case 'feelings': return 3;
    case 'certificates': return 6;
    case 'family': return 8;
    case 'school': return 5;
    default: throw new Error('Unknown pack category: ' + category);
  }
}

export function computePackPages(categories, options = {}) {
  const selected = PACK_CATEGORIES.filter((c) => Array.isArray(categories) && categories.includes(c));
  const byCategory = {};
  let total = 0;
  for (const c of selected) {
    const n = packPageCount(c, options);
    byCategory[c] = n;
    total += n;
  }
  return { categories: selected, byCategory, total, warn: total > limits.packWarnPages };
}
