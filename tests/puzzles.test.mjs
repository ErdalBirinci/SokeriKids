import { test, assert, eq } from './harness.mjs';
import { loadBundle, loadEnabledLanguages } from '../scripts/lib/content.mjs';
import { generateMaze, solveMaze, isPerfectMaze, mazeNeighbors, MAZE_SIZES } from '../js/puzzles/maze.js';
import { generateWordSearch, solveWordSearch, WORDSEARCH_NORMALIZERS, answerCells } from '../js/puzzles/wordsearch.js';
import { buildMatching, verifyMatching } from '../js/puzzles/matching.js';
import { generateSpotDiff, variantItems, bboxesOverlap, SPOTDIFF_COUNTS, DIFF_KINDS } from '../js/puzzles/spotdiff.js';
import { generateDots, shapePoints, DOTS_SHAPES, DOTS_COUNTS, polygonLength } from '../js/puzzles/dots.js';
import {
  wordsearchConfigsFor, generateWordSearchFor, generateMatchingFor, generateSpotDiffFor, generateDotsFor, buildPuzzleSet, matchingKindForBand
} from '../js/puzzles/index.js';

const SEEDS = 200;
const SEED_LIST = Array.from({ length: SEEDS }, (_, i) => i + 1);

test('maze is perfect and solvable for 200 seeds in each age band', () => {
  for (const [band, size] of Object.entries(MAZE_SIZES)) {
    for (const seed of SEED_LIST) {
      const maze = generateMaze({ size, seed: 'maze:' + band + ':' + seed });
      assert(isPerfectMaze(maze), 'maze must be perfect (' + band + ' seed ' + seed + ')');
      const path = solveMaze(maze);
      assert(Array.isArray(path), 'maze must be solvable');
      eq(path[0], 0);
      eq(path[path.length - 1], size * size - 1);
      eq(new Set(path).size, path.length, 'path must not repeat cells');
      for (let i = 1; i < path.length; i++) {
        const prev = path[i - 1];
        const cur = path[i];
        assert(mazeNeighbors(maze, prev).includes(cur), 'path step must use an open wall');
      }
      eq(JSON.stringify(generateMaze({ size, seed: 'maze:' + band + ':' + seed })), JSON.stringify(maze));
    }
  }
  assert(JSON.stringify(generateMaze({ size: 10, seed: 1 })) !== JSON.stringify(generateMaze({ size: 10, seed: 2 })));
});

test('word search places every word, solver finds all, figures use only the alphabet (200 seeds per config and enabled language)', async () => {
  const langs = (await loadEnabledLanguages()).filter((l) => l.wordsearch.enabled);
  assert(langs.length >= 1);
  for (const lang of langs) {
    const bundle = await loadBundle(lang.code);
    const alphabet = new Set([...lang.wordsearch.alphabet]);
    for (const band of ['6-8', '9-12']) {
      for (const cfg of wordsearchConfigsFor(band, true)) {
        for (const seed of SEED_LIST) {
          const p = generateWordSearchFor({
            band, level: cfg.level, seed: 'ws:' + lang.code + ':' + band + ':' + cfg.level + ':' + seed,
            words: bundle.puzzles.words, normalize: lang.wordsearch.normalize, alphabet: lang.wordsearch.alphabet
          });
          eq(p.size, cfg.size);
          eq(p.placements.length, cfg.count, 'placement count');
          eq(p.grid.length, cfg.size);
          eq(new Set(p.grid.flat()).size <= alphabet.size, true);
          for (const row of p.grid) {
            eq(row.length, cfg.size);
            for (const ch of row) assert(alphabet.has(ch), 'filler or letter outside alphabet: ' + ch);
          }
          const normWords = p.placements.map((pl) => pl.letters);
          eq(new Set(normWords).size, cfg.count, 'no duplicate words');
          for (const pl of p.placements) {
            const chars = [...pl.letters];
            assert(chars.length >= 3);
            if (!cfg.diagonals) assert(pl.dr === 0 || pl.dc === 0, 'no diagonals for easy');
            if (!cfg.reversed) assert(pl.dr >= 0 && pl.dc >= 0, 'no reversed words for easy');
            pl.cells.forEach(([r, c], k) => eq(p.grid[r][c], chars[k], 'grid matches placed word'));
          }
          const solved = solveWordSearch(p, lang.wordsearch.normalize);
          for (const s of solved) {
            assert(s.hits.length >= 1, 'solver must find ' + s.word);
            const placed = p.placements.find((pl) => pl.word === s.word);
            assert(s.hits.some((h) => JSON.stringify(h.cells) === JSON.stringify(placed.cells)), 'solver finds the placed cells for ' + s.word);
          }
          if (seed <= 3) {
            const again = generateWordSearchFor({
              band, level: cfg.level, seed: 'ws:' + lang.code + ':' + band + ':' + cfg.level + ':' + seed,
              words: bundle.puzzles.words, normalize: lang.wordsearch.normalize, alphabet: lang.wordsearch.alphabet
            });
            eq(JSON.stringify(again), JSON.stringify(p));
          }
        }
      }
    }
  }
});

test('word search rejects duplicate words, words that do not fit and empty input', () => {
  let threw = 0;
  try { generateWordSearch({ words: ['STAR', 'STAR'], size: 8, alphabet: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', seed: 1 }); } catch (e) { threw++; }
  try { generateWordSearch({ words: ['ABCDEFGHIJ'], size: 8, alphabet: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', seed: 1 }); } catch (e) { threw++; }
  try { generateWordSearch({ words: [], size: 8, alphabet: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', seed: 1 }); } catch (e) { threw++; }
  eq(threw, 3);
});

test('uppercasing rules: Turkish dotted and dotless I, German never produces sharp s', () => {
  eq(WORDSEARCH_NORMALIZERS.tr('istanbul'), '\u0130STANBUL');
  eq(WORDSEARCH_NORMALIZERS.tr('\u0131rmak'), 'IRMAK');
  eq('i'.toLocaleUpperCase('tr'), '\u0130');
  eq('\u0131'.toLocaleUpperCase('tr'), 'I');
  eq(WORDSEARCH_NORMALIZERS.de('stra\u00dfe'), 'STRASSE');
  eq(WORDSEARCH_NORMALIZERS.de('Stra\u1e9ee'), 'STRASSE');
  assert(!WORDSEARCH_NORMALIZERS.de('gro\u00df').includes('\u00df'));
  eq(WORDSEARCH_NORMALIZERS.de('\u00e4pfel'), '\u00c4PFEL');
  eq(WORDSEARCH_NORMALIZERS.es('ni\u00f1o'), 'NI\u00d1O');
  eq(WORDSEARCH_NORMALIZERS.es('ping\u00fcino'), 'PINGUINO');
  eq(WORDSEARCH_NORMALIZERS.fr('\u00e9t\u00e9'), 'ETE');
  eq(WORDSEARCH_NORMALIZERS.en('star'), 'STAR');
});

test('word search works with accented alphabets', () => {
  const tr = generateWordSearch({ words: ['I\u015eIK', '\u00c7\u0130\u00c7EK', 'G\u00dcNE\u015e', 'ARKADA\u015e', 'YILDIZ'], size: 8, seed: 7, normalize: 'tr', alphabet: 'ABC\u00c7DEFG\u011eHI\u0130JKLMNO\u00d6PRS\u015eTU\u00dcVYZ' });
  const solved = solveWordSearch(tr, 'tr');
  for (const s of solved) assert(s.hits.length >= 1, 'Turkish word found: ' + s.word);
  const de = generateWordSearch({ words: ['GR\u00dc\u00dfE', 'STERN', 'MUT', 'SPIEL', 'FREUND'], size: 10, seed: 3, diagonals: true, reversed: true, normalize: 'de', alphabet: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ\u00c4\u00d6\u00dc' });
  for (const row of de.grid) for (const ch of row) assert(ch !== '\u00df' && ch !== '\u1e9e');
  for (const pl of de.placements) {
    assert(!pl.letters.includes('\u00df') && !pl.letters.includes('\u1e9e'), 'German grid never contains sharp s');
    if (pl.word.includes('\u00df')) eq(pl.letters, 'GR\u00dcSSE', 'German sharp s becomes SS');
  }
  for (const s of solveWordSearch(de, 'de')) assert(s.hits.length >= 1);
  eq(answerCells(tr).size >= 15, true);
});

test('matching pairs are unique, consistent and deterministic for 200 seeds in each band', async () => {
  const bundle = await loadBundle('en');
  for (const band of ['3-5', '6-8', '9-12']) {
    const kind = matchingKindForBand(band);
    const expected = band === '3-5' ? 4 : band === '6-8' ? 6 : 8;
    for (const seed of SEED_LIST) {
      const m = generateMatchingFor({ kind, bundle, seed: 'match:' + band + ':' + seed });
      assert(verifyMatching(m), 'matching must verify');
      eq(m.left.length, expected);
      eq(m.right.length, expected);
      eq(m.pairs.length, expected);
      eq(new Set(m.right.map((r) => r.id)).size, expected);
      const identity = m.right.every((r, i) => r.id === m.left[i].matchId);
      assert(!identity, 'right column must be shuffled');
      for (const p of m.pairs) {
        const l = m.left.find((x) => x.row === p.left);
        const r = m.right.find((x) => x.column === p.right);
        eq(l.id, p.leftId);
        eq(r.id, p.rightId);
        eq(l.matchId, r.id);
      }
      eq(JSON.stringify(generateMatchingFor({ kind, bundle, seed: 'match:' + band + ':' + seed })), JSON.stringify(m));
    }
  }
  let threw = 0;
  try { buildMatching({ left: [{ id: 'a', matchId: 'x' }, { id: 'b', matchId: 'x' }], right: [{ id: 'x' }, { id: 'y' }], seed: 1 }); } catch (e) { threw++; }
  try { buildMatching({ left: [{ id: 'a', matchId: 'z' }], right: [{ id: 'x' }], seed: 1 }); } catch (e) { threw++; }
  eq(threw, 2);
});

test('spot the difference has exactly N distinct non-overlapping differences (200 seeds per band)', () => {
  for (const band of ['3-5', '6-8', '9-12']) {
    const want = SPOTDIFF_COUNTS[band];
    for (const seed of SEED_LIST) {
      const p = generateSpotDiffFor(band, 'spot:' + band + ':' + seed);
      eq(p.diffs.length, want);
      eq(new Set(p.diffs.map((d) => d.cell)).size, want, 'each difference owns a different cell');
      eq(new Set(p.diffs.map((d) => d.id)).size, want);
      for (const d of p.diffs) assert(DIFF_KINDS.includes(d.kind), 'valid difference kind');
      for (let i = 0; i < p.diffs.length; i++) {
        for (let j = i + 1; j < p.diffs.length; j++) {
          assert(!bboxesOverlap(p.diffs[i].bbox, p.diffs[j].bbox), 'differences must not overlap');
        }
      }
      const base = variantItems(p, 0);
      const changed = variantItems(p, 1);
      eq(base.length, 9);
      for (const d of p.diffs) {
        const baseItem = base.find((it) => it.cell === d.cell);
        const changedHere = changed.filter((it) => it.cell === d.cell);
        if (d.kind === 'missing') eq(changedHere.length, 0);
        else if (d.kind === 'extra') { eq(changedHere.length, 2); eq(changedHere[1].extra, true); }
        else if (d.kind === 'color') { assert(changedHere[0].color && changedHere[0].color !== baseItem.color); }
        else { assert(changedHere[0].scale !== baseItem.scale); }
      }
      eq(JSON.stringify(generateSpotDiffFor(band, 'spot:' + band + ':' + seed)), JSON.stringify(p));
    }
  }
  let threwDiff = 0;
  try { generateSpotDiff({ count: 10, seed: 1 }); } catch (e) { threwDiff += 1; }
  eq(threwDiff, 1);
});

// Arc-length position of each dot along the outline polygon (dots lie exactly on the outline).
function arcPositions(poly, dots) {
  const segs = [];
  let total = 0;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    segs.push({ a, b, len, start: total });
    total += len;
  }
  const out = dots.map((p) => {
    let best = null;
    for (const s of segs) {
      const dx = s.b[0] - s.a[0];
      const dy = s.b[1] - s.a[1];
      const t = Math.max(0, Math.min(1, ((p.x - s.a[0]) * dx + (p.y - s.a[1]) * dy) / (s.len * s.len)));
      const d = Math.hypot(p.x - (s.a[0] + t * dx), p.y - (s.a[1] + t * dy));
      if (!best || d < best.d) best = { d, pos: s.start + t * s.len };
    }
    assert(best.d < 0.05, 'dot must lie on the outline');
    return best.pos;
  });
  return { out, total };
}

test('connect the dots: sequential, distinct, closed and evenly spaced (all shapes, 10/20/40 dots)', () => {
  for (const shape of DOTS_SHAPES) {
    const poly = shapePoints(shape);
    for (const count of [10, 20, 40]) {
      const d = generateDots({ shape, count });
      eq(d.points.length, count);
      d.points.forEach((p, i) => eq(p.index, i + 1));
      for (let i = 0; i < count; i++) {
        for (let j = i + 1; j < count; j++) {
          const dist = Math.hypot(d.points[i].x - d.points[j].x, d.points[i].y - d.points[j].y);
          assert(dist > 0.5, 'dots must be distinct: ' + shape + ' ' + count + ' ' + i + '/' + j);
        }
        assert(d.points[i].x >= 0 && d.points[i].x <= 300 && d.points[i].y >= 0 && d.points[i].y <= 300, 'dots stay inside the 300x300 box: ' + shape);
      }
      const { out, total } = arcPositions(poly, d.points);
      const step = total / count;
      for (let i = 0; i < count; i++) {
        const next = out[(i + 1) % count] + (i + 1 === count ? total : 0);
        const gap = next - out[i];
        assert(Math.abs(gap - step) <= step * 0.02, 'arc spacing must be even: ' + shape + ' ' + count + ' gap ' + gap + ' step ' + step);
      }
      assert(polygonLength(d.points) > 100, 'closed polygon has a real perimeter');
      eq(JSON.stringify(generateDots({ shape, count })), JSON.stringify(d));
    }
  }
});

test('dots configuration cycles shapes and keeps band counts', () => {
  for (const band of ['3-5', '6-8', '9-12']) {
    const shapes = new Set();
    for (let seed = 0; seed < 10; seed++) {
      const d = generateDotsFor({ band, preferredShape: 'star', seed });
      eq(d.count, DOTS_COUNTS[band]);
      shapes.add(d.shape);
    }
    eq(shapes.size, DOTS_SHAPES.length);
  }
});

test('puzzle set per band is complete, keyed, deterministic and contains the right word searches', async () => {
  const bundle = await loadBundle('en');
  const en = { code: 'en', wordsearch: { enabled: true, alphabet: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', normalize: 'en' } };
  const ar = { code: 'ar', wordsearch: { enabled: false, alphabet: '', normalize: 'ar' } };
  for (const band of ['3-5', '6-8', '9-12']) {
    const set = buildPuzzleSet({ band, seed: 5, bundle, langEntry: en });
    const types = set.map((it) => it.type);
    const ws = set.filter((it) => it.type === 'wordsearch');
    eq(ws.length, band === '3-5' ? 0 : band === '6-8' ? 1 : 2);
    assert(types.includes('maze') && types.includes('matching') && types.includes('spotdiff') && types.includes('dots'));
    eq(new Set(set.map((it) => it.key)).size, set.length);
    const again = buildPuzzleSet({ band, seed: 5, bundle, langEntry: en });
    eq(JSON.stringify(again.map((it) => it.data)), JSON.stringify(set.map((it) => it.data)));
    const arSet = buildPuzzleSet({ band, seed: 5, bundle, langEntry: ar });
    eq(arSet.filter((it) => it.type === 'wordsearch').length, 0, 'no word search when disabled');
  }
});
