// Spot the difference generator. Nine fixed cells in a 300x300 picture; one difference per chosen cell.
// Because each difference owns a whole cell, differences never overlap.
import { createRng } from '../prng.js';

export const SPOTDIFF_COUNTS = { '3-5': 3, '6-8': 5, '9-12': 7 };
export const DIFF_KINDS = ['color', 'missing', 'extra', 'size'];
export const DIFF_COLOR = '#8a4fd3';
export const BASE_PROPS = ['sun', 'cloud', 'star', 'balloon', 'tree', 'house', 'heart', 'ball', 'book'];
export const CELL_SIZE = 100;
export const BASE_SCALE = 0.72;
export const BIG_SCALE = 0.88;
export const EXTRA_SCALE = 0.34;

export function generateSpotDiff({ count, seed = 1 }) {
  if (!Number.isInteger(count) || count < 1 || count > 9) throw new Error('count must be 1..9');
  const rng = createRng(seed);
  const all = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  const picked = rng.shuffle(all).slice(0, count).sort((a, b) => a - b);
  const offset = rng.int(0, DIFF_KINDS.length - 1);
  const items = BASE_PROPS.map((prop, cell) => ({
    cell, prop, x: (cell % 3) * CELL_SIZE + 50, y: Math.floor(cell / 3) * CELL_SIZE + 50, scale: BASE_SCALE, color: null
  }));
  const diffs = picked.map((cell, i) => {
    const kind = DIFF_KINDS[(i + offset) % DIFF_KINDS.length];
    return {
      id: 'd' + (i + 1), cell, kind, prop: BASE_PROPS[cell],
      x: (cell % 3) * CELL_SIZE + 50, y: Math.floor(cell / 3) * CELL_SIZE + 50,
      bbox: { x: (cell % 3) * CELL_SIZE, y: Math.floor(cell / 3) * CELL_SIZE, w: CELL_SIZE, h: CELL_SIZE },
      color: DIFF_COLOR
    };
  });
  return { size: 300, items, diffs };
}

// Draw list for picture A (variant 0, base) or picture B (variant 1, with differences).
export function variantItems(puzzle, variant) {
  if (variant === 0) return puzzle.items.map((it) => ({ ...it }));
  const byCell = new Map(puzzle.diffs.map((d) => [d.cell, d]));
  const out = [];
  for (const it of puzzle.items) {
    const d = byCell.get(it.cell);
    if (!d) { out.push({ ...it }); continue; }
    if (d.kind === 'missing') continue;
    if (d.kind === 'color') out.push({ ...it, color: d.color });
    else if (d.kind === 'size') out.push({ ...it, scale: BIG_SCALE });
    else {
      out.push({ ...it });
      out.push({ ...it, prop: 'star', x: it.x + 24, y: it.y - 24, scale: EXTRA_SCALE, color: null, extra: true });
    }
  }
  return out;
}

export function bboxesOverlap(a, b) {
  return !(a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y);
}
