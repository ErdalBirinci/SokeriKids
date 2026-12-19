// Pair matching logic. Left items each point to one right item via matchId. Deterministic for a seed.
import { createRng } from '../prng.js';

export function buildMatching({ left, right, seed = 1 }) {
  if (!Array.isArray(left) || !Array.isArray(right) || left.length === 0) throw new Error('left and right items are required');
  if (left.length !== right.length) throw new Error('columns must have the same length');
  const leftIds = new Set(left.map((l) => l.id));
  const leftTargets = new Set(left.map((l) => l.matchId));
  const rightIds = new Set(right.map((r) => r.id));
  if (leftIds.size !== left.length) throw new Error('duplicate left id');
  if (leftTargets.size !== left.length) throw new Error('duplicate match target');
  if (rightIds.size !== right.length) throw new Error('duplicate right id');
  for (const target of leftTargets) if (!rightIds.has(target)) throw new Error('missing match target: ' + target);
  const rng = createRng(seed);
  let order = rng.shuffle(right);
  const identity = order.every((r, i) => r.id === left[i].matchId);
  if (identity && order.length > 1) order = order.slice(1).concat(order.slice(0, 1));
  const rightItems = order.map((r, i) => ({ ...r, column: i + 1 }));
  const rows = left.map((l, i) => ({ ...l, row: i + 1 }));
  const pairs = rows.map((l) => {
    const idx = rightItems.findIndex((r) => r.id === l.matchId);
    return { left: l.row, leftId: l.id, right: idx + 1, rightId: l.matchId };
  });
  return { left: rows, right: rightItems, pairs };
}

export function verifyMatching(match) {
  if (!match || !Array.isArray(match.pairs) || !Array.isArray(match.left) || !Array.isArray(match.right)) return false;
  if (match.pairs.length !== match.left.length || match.left.length !== match.right.length) return false;
  const rows = new Set();
  const cols = new Set();
  for (const p of match.pairs) {
    if (rows.has(p.left) || cols.has(p.right)) return false;
    rows.add(p.left);
    cols.add(p.right);
    const l = match.left.find((x) => x.row === p.left);
    const r = match.right.find((x) => x.column === p.right);
    if (!l || !r) return false;
    if (l.id !== p.leftId || r.id !== p.rightId) return false;
    if (l.matchId !== r.id) return false;
  }
  return rows.size === match.left.length && cols.size === match.right.length;
}
