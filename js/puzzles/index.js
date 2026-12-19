// Puzzle configuration per age band and generators that combine content with the puzzle modules.
import { generateMaze, solveMaze, isPerfectMaze, MAZE_SIZES } from './maze.js';
import { generateWordSearch, solveWordSearch, WORDSEARCH_NORMALIZERS, answerCells } from './wordsearch.js';
import { buildMatching, verifyMatching } from './matching.js';
import { generateSpotDiff, SPOTDIFF_COUNTS } from './spotdiff.js';
import { generateDots, DOTS_COUNTS, DOTS_SHAPES } from './dots.js';

export const WORDSEARCH_LEVELS = {
  '6-8': [{ level: 'easy', size: 8, count: 5, diagonals: false, reversed: false }],
  '9-12': [
    { level: 'medium', size: 10, count: 7, diagonals: true, reversed: true },
    { level: 'hard', size: 12, count: 9, diagonals: true, reversed: true }
  ]
};

export function wordsearchConfigsFor(band, enabled) {
  if (!enabled) return [];
  return (WORDSEARCH_LEVELS[band] || []).slice();
}

export function matchingKindForBand(band) {
  if (band === '3-5') return 'shadows';
  if (band === '6-8') return 'faces';
  return 'situations';
}

export function generateMazeFor(band, seed) {
  return generateMaze({ size: MAZE_SIZES[band], seed });
}

export function generateWordSearchFor({ band, level, seed, words, normalize, alphabet }) {
  const cfg = (WORDSEARCH_LEVELS[band] || []).find((c) => c.level === level);
  if (!cfg) throw new Error('No word search configuration for ' + band + ' ' + level);
  return generateWordSearch({
    words: words[level].slice(0, cfg.count),
    size: cfg.size,
    diagonals: cfg.diagonals,
    reversed: cfg.reversed,
    seed,
    normalize,
    alphabet
  });
}

export function generateMatchingFor({ kind, bundle, seed }) {
  if (kind === 'shadows') {
    const ids = bundle.puzzles.shadowsProps;
    return buildMatching({ left: ids.map((id) => ({ id, matchId: id })), right: ids.map((id) => ({ id })), seed });
  }
  const words = new Map(bundle.feelings.map((f) => [f.id, f.word]));
  if (kind === 'faces') {
    const ids = bundle.puzzles.feelingsForMatching;
    return buildMatching({ left: ids.map((id) => ({ id, matchId: id })), right: ids.map((id) => ({ id, word: words.get(id) })), seed });
  }
  if (kind === 'situations') {
    const sits = bundle.puzzles.situations;
    const feelings = [...new Set(sits.map((s) => s.feeling))];
    return buildMatching({
      left: sits.map((s) => ({ id: s.id, matchId: s.feeling, text: s.text })),
      right: feelings.map((id) => ({ id, word: words.get(id) })),
      seed
    });
  }
  throw new Error('Unknown matching kind: ' + kind);
}

export function generateSpotDiffFor(band, seed) {
  return generateSpotDiff({ count: SPOTDIFF_COUNTS[band], seed });
}

// The band's preferred shape comes from content (puzzles.dotsShapes). New seeds cycle through the other shapes.
export function generateDotsFor({ band, preferredShape, seed }) {
  const first = DOTS_SHAPES.includes(preferredShape) ? preferredShape : DOTS_SHAPES[0];
  const order = [first, ...DOTS_SHAPES.filter((s) => s !== first)];
  const n = Math.abs(Math.trunc(Number(seed) || 0));
  return generateDots({ shape: order[n % order.length], count: DOTS_COUNTS[band] });
}

// Build the full, ordered puzzle set for an age band.
export function buildPuzzleSet({ band, seed, bundle, langEntry }) {
  const list = [];
  list.push({ type: 'maze', key: 'maze', band, seed: 'maze:' + seed, data: generateMazeFor(band, 'maze:' + band + ':' + seed) });
  const wsEnabled = !!(langEntry && langEntry.wordsearch && langEntry.wordsearch.enabled);
  for (const cfg of wordsearchConfigsFor(band, wsEnabled)) {
    list.push({
      type: 'wordsearch', key: 'wordsearch-' + cfg.level, band, level: cfg.level, seed: 'ws-' + cfg.level + ':' + seed,
      data: generateWordSearchFor({
        band, level: cfg.level, seed: 'ws:' + (langEntry ? langEntry.code : 'en') + ':' + band + ':' + cfg.level + ':' + seed,
        words: bundle.puzzles.words, normalize: langEntry.wordsearch.normalize, alphabet: langEntry.wordsearch.alphabet
      })
    });
  }
  const mkind = matchingKindForBand(band);
  list.push({ type: 'matching', key: 'matching', band, kind: mkind, data: generateMatchingFor({ kind: mkind, bundle, seed: 'match:' + band + ':' + seed }) });
  const diffCount = SPOTDIFF_COUNTS[band];
  list.push({ type: 'spotdiff', key: 'spotdiff', band, data: generateSpotDiffFor(band, 'spot:' + band + ':' + seed) });
  list.push({
    type: 'dots', key: 'dots', band, seed: 'dots:' + seed,
    data: generateDotsFor({ band, preferredShape: bundle.puzzles.dotsShapes[band], seed })
  });
  return list;
}

export {
  generateMaze, solveMaze, isPerfectMaze, MAZE_SIZES,
  generateWordSearch, solveWordSearch, WORDSEARCH_NORMALIZERS, answerCells,
  buildMatching, verifyMatching, generateSpotDiff, SPOTDIFF_COUNTS, generateDots, DOTS_COUNTS, DOTS_SHAPES
};
