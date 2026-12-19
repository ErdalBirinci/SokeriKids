// Perfect maze generator (recursive backtracker) and solver. Deterministic for a given seed.
import { createRng } from '../prng.js';

export const MAZE_SIZES = { '3-5': 6, '6-8': 10, '9-12': 16 };

// Maze cells have walls: n, e, s, w (true = wall present). Start = cell 0, goal = last cell.
export function generateMaze({ size, seed = 1 }) {
  if (!Number.isInteger(size) || size < 4 || size > 24) throw new Error('Invalid maze size: ' + size);
  const rng = createRng(seed);
  const cells = Array.from({ length: size * size }, () => ({ n: true, e: true, s: true, w: true, v: false }));
  const stack = [0];
  cells[0].v = true;
  while (stack.length) {
    const cur = stack[stack.length - 1];
    const r = Math.floor(cur / size);
    const c = cur % size;
    const options = [];
    if (r > 0 && !cells[cur - size].v) options.push([cur - size, 'n', 's']);
    if (c < size - 1 && !cells[cur + 1].v) options.push([cur + 1, 'e', 'w']);
    if (r < size - 1 && !cells[cur + size].v) options.push([cur + size, 's', 'n']);
    if (c > 0 && !cells[cur - 1].v) options.push([cur - 1, 'w', 'e']);
    if (!options.length) { stack.pop(); continue; }
    const [next, wall, back] = rng.pick(options);
    cells[cur][wall] = false;
    cells[next][back] = false;
    cells[next].v = true;
    stack.push(next);
  }
  return { size, cells: cells.map(({ n, e, s, w }) => ({ n, e, s, w })) };
}

export function mazeNeighbors(maze, index) {
  const { size, cells } = maze;
  const cell = cells[index];
  const out = [];
  if (!cell.n) out.push(index - size);
  if (!cell.e) out.push(index + 1);
  if (!cell.s) out.push(index + size);
  if (!cell.w) out.push(index - 1);
  return out;
}

// Shortest path from start (0) to finish (size*size - 1) as a list of cell indices, or null.
export function solveMaze(maze) {
  const { size, cells } = maze;
  if (!cells || cells.length !== size * size) return null;
  const start = 0;
  const goal = size * size - 1;
  const prev = new Map([[start, -1]]);
  const queue = [start];
  let head = 0;
  while (head < queue.length) {
    const cur = queue[head++];
    if (cur === goal) break;
    for (const next of mazeNeighbors(maze, cur)) {
      if (!prev.has(next)) { prev.set(next, cur); queue.push(next); }
    }
  }
  if (!prev.has(goal)) return null;
  const path = [];
  let cur = goal;
  while (cur !== -1) { path.push(cur); cur = prev.get(cur); }
  return path.reverse();
}

// A maze is perfect when it is a tree: connected, walls consistent and exactly cells-1 openings.
export function isPerfectMaze(maze) {
  const { size, cells } = maze;
  if (cells.length !== size * size) return false;
  let edges = 0;
  for (let i = 0; i < cells.length; i++) {
    const r = Math.floor(i / size);
    const c = i % size;
    const cell = cells[i];
    if (r === 0 && !cell.n) return false;
    if (r === size - 1 && !cell.s) return false;
    if (c === 0 && !cell.w) return false;
    if (c === size - 1 && !cell.e) return false;
    if (r < size - 1) {
      if (!cell.s !== !cells[i + size].n) return false;
      if (!cell.s) edges += 1;
    }
    if (c < size - 1) {
      if (!cell.e !== !cells[i + 1].w) return false;
      if (!cell.e) edges += 1;
    }
  }
  const seen = new Set([0]);
  const stack = [0];
  while (stack.length) {
    const cur = stack.pop();
    for (const next of mazeNeighbors(maze, cur)) {
      if (!seen.has(next)) { seen.add(next); stack.push(next); }
    }
  }
  return seen.size === cells.length && edges === cells.length - 1;
}
