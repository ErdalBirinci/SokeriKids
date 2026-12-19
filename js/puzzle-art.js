// Rendering of puzzle data as SVG/HTML. Used for previews, printing and answer keys.
import { h } from './dom.js';
import { svgEl, svgRoot, shape, textEl, starPath } from './art/svg.js';
import { buildProp } from './art/props.js';
import { buildFeelingFace } from './art/child.js';
import { variantItems, DIFF_KINDS } from './puzzles/spotdiff.js';
import { answerCells } from './puzzles/wordsearch.js';

// ---------- Maze ----------
export function renderMazeSvg({ maze, showAnswer = false, label = '', idPrefix = 'maze' }) {
  const size = maze.size;
  const pad = 18;
  const box = 400;
  const cell = (box - pad * 2) / size;
  const wallW = size <= 6 ? 6 : size <= 10 ? 5 : 4;
  const parts = [];
  const px = (c) => pad + c * cell;
  const addWall = (x1, y1, x2, y2) => parts.push(svgEl('line', { x1, y1, x2, y2, class: 'maze-wall', stroke: '#2b2b2b', 'stroke-width': wallW, 'stroke-linecap': 'round' }));
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const cl = maze.cells[r * size + c];
      if (cl.n) addWall(px(c), px(r), px(c + 1), px(r));
      if (cl.w) addWall(px(c), px(r), px(c), px(r + 1));
      if (r === size - 1 && cl.s) addWall(px(c), px(r + 1), px(c + 1), px(r + 1));
      if (c === size - 1 && cl.e) addWall(px(c + 1), px(r), px(c + 1), px(r + 1));
    }
  }
  const center = (idx) => ({ x: px(idx % size) + cell / 2, y: px(Math.floor(idx / size)) + cell / 2 });
  if (showAnswer) {
    const path = [];
    let cur = 0;
    const goal = size * size - 1;
    // follow BFS predecessors from the solver logic via simple search on open walls
    const prev = new Map([[0, -1]]);
    const queue = [0];
    while (queue.length) {
      const node = queue.shift();
      if (node === goal) break;
      const cl = maze.cells[node];
      const moves = [];
      if (!cl.n) moves.push(node - size);
      if (!cl.e) moves.push(node + 1);
      if (!cl.s) moves.push(node + size);
      if (!cl.w) moves.push(node - 1);
      for (const m of moves) if (!prev.has(m)) { prev.set(m, node); queue.push(m); }
    }
    let node = goal;
    while (node !== undefined && node !== -1) { path.push(node); node = prev.get(node); }
    path.reverse();
    const pts = path.map((idx) => { const p = center(idx); return p.x.toFixed(1) + ',' + p.y.toFixed(1); }).join(' ');
    parts.push(svgEl('polyline', { points: pts, fill: 'none', class: 'maze-answer', stroke: '#e5484d', 'stroke-width': Math.max(3.5, cell * 0.16), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
    cur = goal;
  }
  const start = center(0);
  const goal = center(size * size - 1);
  const r = cell * 0.26;
  parts.push(shape('circle', { cx: start.x, cy: start.y - r * 0.3, r }, [], { mode: 'color', region: idPrefix + '-start-head', fill: '#f8dccb' }));
  parts.push(shape('rect', { x: start.x - r * 0.9, y: start.y + r * 0.5, width: r * 1.8, height: r * 1.5, rx: r * 0.6 }, [], { mode: 'color', region: idPrefix + '-start-body', fill: '#e5484d' }));
  parts.push(svgEl('path', { d: starPath(goal.x, goal.y, r * 1.5, r * 0.7), fill: '#f7c948', stroke: '#2b2b2b', 'stroke-width': 1.5, 'data-region': idPrefix + '-finish-star', class: 'art-shape' }));
  return svgRoot('0 0 400 400', { mode: 'color', class: 'maze-svg', role: 'img', 'aria-label': label }, parts);
}

// ---------- Word search ----------
export function renderWordSearchHtml({ result, showAnswer = false, label = '', langCode = 'en' }) {
  const marked = showAnswer ? answerCells(result) : new Set();
  const grid = h('div', { class: 'ws-grid ws-size-' + result.size, dir: 'ltr', lang: langCode });
  for (let r = 0; r < result.size; r++) {
    for (let c = 0; c < result.size; c++) {
      const on = marked.has(r + ',' + c);
      grid.appendChild(h('span', { class: 'ws-cell' + (on ? ' ws-mark' : ''), text: result.grid[r][c] }));
    }
  }
  const words = h('ul', { class: 'ws-words', dir: 'ltr', lang: langCode });
  for (const p of result.placements) words.appendChild(h('li', { class: 'ws-word', text: p.word }));
  return h('div', { class: 'ws-wrap', role: 'group', 'aria-label': label }, [grid, words]);
}

// ---------- Matching ----------
function pictureSvg(propName, label, prefix, shadow) {
  const p = buildProp(propName, { mode: 'color', detail: 1, idPrefix: prefix, x: 50, y: 50, scale: 0.95 });
  const cls = 'match-pic' + (shadow ? ' art-shadow' : '');
  return svgRoot('0 0 100 100', { mode: 'color', class: cls, role: 'img', 'aria-label': label }, [p]);
}

function faceSvg(expression, label, prefix) {
  const g = buildFeelingFace({ expression, mode: 'color', detail: 1, idPrefix: prefix, x: 0, y: 0, scale: 1 });
  return svgRoot('0 0 120 120', { mode: 'color', class: 'match-face', role: 'img', 'aria-label': label }, [g]);
}

export function renderMatchingHtml({ match, kind, ui, showAnswer = false }) {
  const left = [];
  const right = [];
  for (const item of match.left) {
    let content;
    if (kind === 'shadows') content = pictureSvg(item.id, ui.puzzles.shapes[item.id] || ui.art.sceneLabel, 'ml-' + item.id, false);
    else if (kind === 'faces') content = faceSvg(item.id, ui.art.faceLabel, 'mf-' + item.id);
    else content = h('span', { class: 'match-text', text: item.text });
    left.push(h('div', { class: 'match-item' }, [h('span', { class: 'match-num', text: String(item.row) }), content]));
  }
  for (const item of match.right) {
    let content;
    if (kind === 'shadows') content = pictureSvg(item.id, ui.art.shadowLabel, 'mr-' + item.id, true);
    else content = h('span', { class: 'match-text match-word', text: item.word });
    right.push(h('div', { class: 'match-item' }, [content, h('span', { class: 'match-num', text: String(item.column) })]));
  }
  const board = h('div', { class: 'match-board match-' + kind, role: 'group', 'aria-label': ui.puzzles.matchingTitle }, [
    h('div', { class: 'match-col match-left' }, left),
    h('div', { class: 'match-col match-right' }, right)
  ]);
  const nodes = [board];
  if (showAnswer) {
    const list = match.pairs.map((p) => h('li', { text: p.left + ' \u2013 ' + p.right }));
    nodes.push(h('div', { class: 'answer-key' }, [h('h4', { text: ui.common.answerKey }), h('ul', { class: 'pair-list' }, list)]));
  }
  return h('div', { class: 'match-wrap' }, nodes);
}

// ---------- Spot the difference ----------
function diffPanel(puzzle, variant, { answer = false, label = '', idPrefix }) {
  const parts = [];
  parts.push(shape('rect', { x: 0, y: 0, width: 300, height: 300 }, [], { mode: 'color', region: idPrefix + '-bg', fill: '#e8f4fb' }));
  parts.push(svgEl('rect', { x: 3, y: 3, width: 294, height: 294, rx: 10, fill: 'none', class: 'art-stroke' }));
  const items = variantItems(puzzle, variant);
  items.forEach((it, i) => {
    parts.push(buildProp(it.prop, {
      mode: 'color', detail: 1, idPrefix: idPrefix + '-' + it.prop + '-' + it.cell + (it.extra ? '-x' : ''),
      x: it.x, y: it.y, scale: it.scale, color: it.color || null
    }));
  });
  if (answer) {
    for (const d of puzzle.diffs) {
      parts.push(svgEl('circle', { cx: d.x, cy: d.y, r: 46, fill: 'none', class: 'diff-ring', stroke: '#e5484d', 'stroke-width': 4, 'stroke-dasharray': '10 6' }));
    }
  }
  return svgRoot('0 0 300 300', { mode: 'color', class: 'diff-svg', role: 'img', 'aria-label': label }, parts);
}

export function renderSpotDiffHtml({ puzzle, ui, showAnswer = false, idPrefix = 'sd' }) {
  if (showAnswer) {
    const panel = diffPanel(puzzle, 1, { answer: true, label: ui.art.answerLabel, idPrefix: idPrefix + '-ans' });
    return h('div', { class: 'spotdiff-wrap spotdiff-answer' }, [h('div', { class: 'diff-panel' }, [panel])]);
  }
  const a = diffPanel(puzzle, 0, { answer: false, label: ui.puzzles.pictureA, idPrefix: idPrefix + '-a' });
  const b = diffPanel(puzzle, 1, { answer: false, label: ui.puzzles.pictureB, idPrefix: idPrefix + '-b' });
  return h('div', { class: 'spotdiff-wrap' }, [
    h('div', { class: 'diff-panel' }, [h('p', { class: 'panel-label', text: ui.puzzles.pictureA }), a]),
    h('div', { class: 'diff-panel' }, [h('p', { class: 'panel-label', text: ui.puzzles.pictureB }), b])
  ]);
}

// ---------- Connect the dots ----------
export function renderDotsSvg({ dots, showAnswer = false, label = '', idPrefix = 'dots' }) {
  const count = dots.points.length;
  const fontSize = count <= 10 ? 15 : count <= 20 ? 12 : 9;
  const dotR = count <= 10 ? 3.4 : count <= 20 ? 2.8 : 2.2;
  const off = count <= 10 ? 17 : count <= 20 ? 13 : 10;
  const parts = [];
  if (showAnswer) {
    const pts = dots.points.map((p) => p.x + ',' + p.y).join(' ');
    parts.push(svgEl('polygon', { points: pts, fill: 'none', class: 'dots-answer', stroke: '#e5484d', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }));
  }
  for (const p of dots.points) {
    parts.push(shape('circle', { cx: p.x, cy: p.y, r: dotR }, [], { mode: 'color', region: idPrefix + '-dot-' + p.index, fill: '#2b2b2b' }));
    const dx = p.x - 150;
    const dy = p.y - 150;
    const dist = Math.hypot(dx, dy) || 1;
    const tx = Math.max(12, Math.min(288, p.x + (dx / dist) * off));
    const ty = Math.max(12, Math.min(294, p.y + (dy / dist) * off));
    parts.push(textEl({ x: tx.toFixed(1), y: ty.toFixed(1), 'font-size': fontSize, 'font-weight': '700', fill: '#2b2b2b', dir: 'ltr', class: 'dots-num' }, String(p.index)));
  }
  return svgRoot('0 0 300 300', { mode: 'color', class: 'dots-svg', role: 'img', 'aria-label': label }, parts);
}

export { DIFF_KINDS };
