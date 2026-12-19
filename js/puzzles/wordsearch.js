// Word search generator and solver. Deterministic for a given seed.
import { createRng } from '../prng.js';

function upperNoAccents(word, locale, keep) {
  const up = String(word).toLocaleUpperCase(locale);
  let out = '';
  for (const ch of up) {
    if (keep && keep.includes(ch)) { out += ch; continue; }
    out += ch.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  return out;
}

// Uppercase normalization per registry wordsearch.normalize value.
// Spanish keeps Ñ, German keeps Ä Ö Ü and never produces ß, Turkish uses dotted/dotless I correctly.
export const WORDSEARCH_NORMALIZERS = {
  en: (w) => upperNoAccents(w, 'en', ''),
  tr: (w) => String(w).toLocaleUpperCase('tr').replace(/ẞ/g, 'SS'),
  fi: (w) => upperNoAccents(w, 'fi', ''),
  es: (w) => upperNoAccents(w, 'es', 'Ñ'),
  de: (w) => upperNoAccents(w, 'de', 'ÄÖÜ').replace(/ẞ/g, 'SS'),
  fr: (w) => upperNoAccents(w, 'fr', ''),
  ar: (w) => String(w)
};

export function generateWordSearch(options) {
  const { words, size, diagonals = false, reversed = false, seed = 1, normalize = 'en', alphabet } = options;
  if (!Array.isArray(words) || words.length === 0) throw new Error('words are required');
  if (!Number.isInteger(size) || size < 5 || size > 20) throw new Error('Invalid word search size: ' + size);
  const normFn = WORDSEARCH_NORMALIZERS[normalize] || WORDSEARCH_NORMALIZERS.en;
  const filler = [...String(alphabet || 'ABCDEFGHIJKLMNOPQRSTUVWXYZ')];
  if (!filler.length) throw new Error('alphabet is required');
  const rng = createRng(seed);
  const seen = new Set();
  const entries = words.map((word) => {
    const letters = normFn(word);
    const chars = [...letters];
    if (!chars.length || chars.length > size) throw new Error('word does not fit: ' + word);
    if (chars.some((ch) => ch === ' ')) throw new Error('word has spaces: ' + word);
    if (seen.has(letters)) throw new Error('duplicate word: ' + word);
    seen.add(letters);
    return { word, letters, chars };
  });
  const dirs = [];
  const base = diagonals ? [[0, 1], [1, 0], [1, 1], [1, -1]] : [[0, 1], [1, 0]];
  for (const [dr, dc] of base) {
    dirs.push([dr, dc]);
    if (reversed) dirs.push([-dr, -dc]);
  }
  const grid = Array.from({ length: size }, () => Array(size).fill(''));
  const placements = new Map();
  const order = entries.slice().sort((a, b) => b.chars.length - a.chars.length);
  for (const entry of order) {
    const len = entry.chars.length;
    const candidates = [];
    for (const [dr, dc] of dirs) {
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          const er = r + dr * (len - 1);
          const ec = c + dc * (len - 1);
          if (er < 0 || er >= size || ec < 0 || ec >= size) continue;
          let ok = true;
          const cells = [];
          for (let k = 0; k < len; k++) {
            const rr = r + dr * k;
            const cc = c + dc * k;
            if (grid[rr][cc] && grid[rr][cc] !== entry.chars[k]) { ok = false; break; }
            cells.push([rr, cc]);
          }
          if (ok) candidates.push({ r, c, dr, dc, cells });
        }
      }
    }
    if (!candidates.length) throw new Error('could not place word: ' + entry.word);
    const pick = rng.pick(candidates);
    entry.chars.forEach((ch, k) => { grid[pick.cells[k][0]][pick.cells[k][1]] = ch; });
    placements.set(entry.word, {
      word: entry.word, letters: entry.letters, row: pick.r, col: pick.c, dr: pick.dr, dc: pick.dc, cells: pick.cells
    });
  }
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!grid[r][c]) grid[r][c] = rng.pick(filler);
    }
  }
  return { size, words: words.slice(), grid, placements: words.map((w) => placements.get(w)) };
}

// Find every word in the grid in all 8 directions. Returns [{ word, hits: [{ row, col, dr, dc, cells }] }].
export function solveWordSearch(puzzle, normalize = 'en') {
  const normFn = WORDSEARCH_NORMALIZERS[normalize] || WORDSEARCH_NORMALIZERS.en;
  const dirs = [[0, 1], [1, 0], [-1, 0], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
  const size = puzzle.size;
  return puzzle.words.map((word) => {
    const chars = [...normFn(word)];
    const hits = [];
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        for (const [dr, dc] of dirs) {
          let ok = true;
          const cells = [];
          for (let k = 0; k < chars.length; k++) {
            const rr = r + dr * k;
            const cc = c + dc * k;
            if (rr < 0 || rr >= size || cc < 0 || cc >= size || puzzle.grid[rr][cc] !== chars[k]) { ok = false; break; }
            cells.push([rr, cc]);
          }
          if (ok) hits.push({ row: r, col: c, dr, dc, cells });
        }
      }
    }
    return { word, hits };
  });
}

export function answerCells(puzzle) {
  const set = new Set();
  for (const p of puzzle.placements) for (const [r, c] of p.cells) set.add(r + ',' + c);
  return set;
}
