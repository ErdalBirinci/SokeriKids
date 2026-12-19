// Culture-neutral props and generic devices, all drawn around the origin (0, 0).
import { svgEl, shape, stroke, starPath, translate } from './svg.js';

export const PROP_NAMES = [
  'sun', 'cloud', 'moon', 'star', 'tree', 'house', 'school', 'slide', 'backpack', 'ball', 'book', 'bike',
  'balloon', 'cake', 'heart', 'bed', 'table', 'pen', 'pump', 'sensor', 'meter'
];
const MAIN_REGIONS = new Set(['body', 'crown', 'cover', 'roof', 'tier-2', 'chute']);

function sunRays(inner, outer, n = 8) {
  const rays = [];
  for (let i = 0; i < n; i++) {
    const a = (i * 2 * Math.PI) / n;
    rays.push(stroke('line', {
      x1: (Math.cos(a) * inner).toFixed(1), y1: (Math.sin(a) * inner).toFixed(1),
      x2: (Math.cos(a) * outer).toFixed(1), y2: (Math.sin(a) * outer).toFixed(1)
    }));
  }
  return rays;
}

export function buildProp(name, options = {}) {
  const { mode = 'color', detail = 1, idPrefix = 'prop', x = 0, y = 0, scale = 1, color = null } = options;
  const S = (tag, region, fill, attrs) => shape(tag, attrs, [], {
    mode,
    region: idPrefix + '-' + region,
    fill: color && MAIN_REGIONS.has(region) ? color : fill
  });
  const L = (tag, attrs) => stroke(tag, attrs, []);
  const parts = [];

  switch (name) {
    case 'sun':
      parts.push(...sunRays(32, 42));
      parts.push(S('circle', 'body', '#f7c948', { cx: 0, cy: 0, r: 26 }));
      break;
    case 'cloud':
      parts.push(S('path', 'body', '#d6ecfa', { d: 'M -36 12 C -46 12 -50 2 -42 -4 C -38 -10 -30 -10 -26 -6 C -24 -22 -6 -28 4 -18 C 14 -26 32 -20 32 -4 C 44 -4 46 12 34 14 L -34 14 Z' }));
      break;
    case 'moon':
      parts.push(S('path', 'body', '#f7e3a1', { d: 'M 10 -32 A 34 34 0 1 0 10 32 A 26 26 0 1 1 10 -32 Z' }));
      break;
    case 'star':
      parts.push(S('path', 'body', '#f7c948', { d: starPath(0, 0, 34, 16) }));
      break;
    case 'tree':
      parts.push(S('rect', 'trunk', '#8b5a2b', { x: -9, y: 0, width: 18, height: 42, rx: 4 }));
      parts.push(S('circle', 'crown', '#3aa655', { cx: 0, cy: -16, r: 32 }));
      break;
    case 'house':
      parts.push(S('rect', 'body', '#ffd9a0', { x: -34, y: -6, width: 68, height: 48, rx: 4 }));
      parts.push(S('polygon', 'roof', '#e5484d', { points: '-42,-6 0,-42 42,-6' }));
      parts.push(S('rect', 'win-l', '#bfe3f7', { x: -28, y: 4, width: 14, height: 14, rx: 2 }));
      parts.push(S('rect', 'win-r', '#bfe3f7', { x: 14, y: 4, width: 14, height: 14, rx: 2 }));
      parts.push(S('rect', 'door', '#8b5a2b', { x: -9, y: 16, width: 18, height: 26, rx: 3 }));
      break;
    case 'school':
      parts.push(S('rect', 'body', '#ffe0b3', { x: -42, y: -14, width: 84, height: 56, rx: 4 }));
      parts.push(S('polygon', 'roof', '#2f6fd6', { points: '-50,-14 0,-48 50,-14' }));
      parts.push(S('circle', 'clock', '#ffffff', { cx: 0, cy: -26, r: 7 }));
      parts.push(S('rect', 'win-l', '#bfe3f7', { x: -34, y: 0, width: 16, height: 16, rx: 2 }));
      parts.push(S('rect', 'win-r', '#bfe3f7', { x: 18, y: 0, width: 16, height: 16, rx: 2 }));
      parts.push(S('rect', 'door', '#8b5a2b', { x: -10, y: 12, width: 20, height: 30, rx: 3 }));
      parts.push(L('line', { x1: 0, y1: -48, x2: 0, y2: -60 }));
      parts.push(S('polygon', 'flag', '#f5c518', { points: '0,-60 20,-55 0,-50' }));
      break;
    case 'slide':
      parts.push(S('path', 'chute', '#f5c518', { d: 'M -18 -34 L 42 16 L 42 30 L -18 -18 Z' }));
      parts.push(S('rect', 'platform', '#f28c28', { x: -42, y: -36, width: 26, height: 10, rx: 3 }));
      parts.push(L('line', { x1: -38, y1: -30, x2: -38, y2: 30 }));
      parts.push(L('line', { x1: -22, y1: -30, x2: -22, y2: 30 }));
      parts.push(L('line', { x1: -38, y1: -14, x2: -22, y2: -14 }));
      parts.push(L('line', { x1: -38, y1: 2, x2: -22, y2: 2 }));
      parts.push(L('line', { x1: -38, y1: 18, x2: -22, y2: 18 }));
      break;
    case 'backpack':
      parts.push(L('path', { d: 'M -10 -26 q 10 -16 20 0' }));
      parts.push(S('rect', 'body', '#f28c28', { x: -28, y: -24, width: 56, height: 64, rx: 18 }));
      parts.push(S('rect', 'pocket', '#ffd9a0', { x: -16, y: 10, width: 32, height: 22, rx: 8 }));
      break;
    case 'ball':
      parts.push(S('circle', 'body', '#e5484d', { cx: 0, cy: 0, r: 28 }));
      parts.push(L('path', { d: 'M -28 0 q 28 -18 56 0' }));
      parts.push(L('path', { d: 'M 0 -28 q 14 28 0 56' }));
      break;
    case 'book':
      parts.push(S('rect', 'cover', '#2f6fd6', { x: -30, y: -24, width: 60, height: 48, rx: 6 }));
      parts.push(S('rect', 'pages', '#ffffff', { x: -22, y: -16, width: 44, height: 32, rx: 3 }));
      parts.push(L('line', { x1: -14, y1: -24, x2: -14, y2: 24 }));
      break;
    case 'bike':
      parts.push(L('circle', { cx: -24, cy: 14, r: 16 }));
      parts.push(L('circle', { cx: 24, cy: 14, r: 16 }));
      parts.push(L('path', { d: 'M -24 14 L -6 -10 L 14 -10 L 24 14 M -6 -10 L 2 14 L -24 14 M 14 -10 L 10 -22 L 22 -22' }));
      parts.push(S('rect', 'seat', '#8b5a2b', { x: -14, y: -18, width: 16, height: 5, rx: 2 }));
      break;
    case 'balloon':
      parts.push(L('path', { d: 'M 0 22 q 8 12 0 26' }));
      parts.push(S('ellipse', 'body', '#f48fb1', { cx: 0, cy: -14, rx: 22, ry: 28 }));
      parts.push(S('polygon', 'knot', '#f48fb1', { points: '-5,15 5,15 0,22' }));
      break;
    case 'cake':
      parts.push(S('ellipse', 'plate', '#d6ecfa', { cx: 0, cy: 30, rx: 42, ry: 8 }));
      parts.push(S('rect', 'tier-1', '#ffc9a3', { x: -34, y: 2, width: 68, height: 28, rx: 6 }));
      parts.push(S('rect', 'tier-2', '#f48fb1', { x: -24, y: -18, width: 48, height: 22, rx: 6 }));
      for (let i = 0; i < 3; i++) {
        const cx = -14 + i * 14;
        parts.push(S('rect', 'candle-' + (i + 1), '#4db8e8', { x: cx - 3, y: -32, width: 6, height: 14, rx: 2 }));
        parts.push(S('ellipse', 'flame-' + (i + 1), '#f5c518', { cx, cy: -41, rx: 4, ry: 6 }));
      }
      break;
    case 'heart':
      parts.push(S('path', 'body', '#e5484d', { d: 'M 0 30 C -40 4 -40 -26 -18 -30 C -6 -32 0 -22 0 -14 C 0 -22 6 -32 18 -30 C 40 -26 40 4 0 30 Z' }));
      break;
    case 'bed':
      parts.push(S('rect', 'headboard', '#c9a37a', { x: -46, y: -30, width: 12, height: 60, rx: 4 }));
      parts.push(S('rect', 'leg-l', '#c9a37a', { x: -44, y: 24, width: 8, height: 12, rx: 3 }));
      parts.push(S('rect', 'leg-r', '#c9a37a', { x: 36, y: 24, width: 8, height: 12, rx: 3 }));
      parts.push(S('rect', 'frame', '#c9a37a', { x: -46, y: 6, width: 92, height: 18, rx: 4 }));
      parts.push(S('rect', 'mattress', '#ffffff', { x: -36, y: -12, width: 80, height: 18, rx: 6 }));
      parts.push(S('rect', 'pillow', '#d6ecfa', { x: -36, y: -24, width: 26, height: 14, rx: 6 }));
      parts.push(S('rect', 'blanket', '#8a4fd3', { x: -6, y: -14, width: 50, height: 20, rx: 6 }));
      break;
    case 'table':
      parts.push(S('rect', 'top', '#c9a37a', { x: -44, y: -6, width: 88, height: 12, rx: 4 }));
      parts.push(S('rect', 'leg-l', '#c9a37a', { x: -36, y: 6, width: 8, height: 34, rx: 3 }));
      parts.push(S('rect', 'leg-r', '#c9a37a', { x: 28, y: 6, width: 8, height: 34, rx: 3 }));
      break;
    case 'pen':
      parts.push(S('rect', 'body', '#4db8e8', { x: -10, y: -30, width: 20, height: 52, rx: 8 }));
      parts.push(S('rect', 'cap', '#2f6fd6', { x: -10, y: -30, width: 20, height: 16, rx: 6 }));
      parts.push(S('rect', 'button', '#ffffff', { x: 3, y: -8, width: 4, height: 10, rx: 2 }));
      parts.push(S('rect', 'tip', '#d6ecfa', { x: -4, y: 22, width: 8, height: 8, rx: 3 }));
      break;
    case 'pump':
      parts.push(L('path', { d: 'M 22 -10 q 18 6 10 30 q -4 12 -18 14' }));
      parts.push(S('rect', 'body', '#8a94a6', { x: -22, y: -30, width: 44, height: 60, rx: 12 }));
      parts.push(S('rect', 'screen', '#bfe3f7', { x: -14, y: -22, width: 28, height: 20, rx: 5 }));
      parts.push(S('circle', 'btn-1', '#ffffff', { cx: -8, cy: 14, r: 4 }));
      parts.push(S('circle', 'btn-2', '#ffffff', { cx: 8, cy: 14, r: 4 }));
      break;
    case 'sensor':
      parts.push(S('rect', 'body', '#86e0b6', { x: -20, y: -24, width: 40, height: 48, rx: 14 }));
      parts.push(S('circle', 'dot', '#ffffff', { cx: 0, cy: 0, r: 9 }));
      parts.push(L('circle', { cx: 0, cy: 0, r: 15 }));
      break;
    case 'meter':
      parts.push(S('rect', 'body', '#f48fb1', { x: -18, y: -34, width: 36, height: 68, rx: 12 }));
      parts.push(S('rect', 'screen', '#ffffff', { x: -12, y: -26, width: 24, height: 22, rx: 4 }));
      parts.push(S('circle', 'btn-1', '#ffffff', { cx: -7, cy: 16, r: 4 }));
      parts.push(S('circle', 'btn-2', '#ffffff', { cx: 7, cy: 16, r: 4 }));
      break;
    default:
      throw new Error('Unknown prop: ' + name);
  }
  return svgEl('g', { class: 'prop prop-' + name, transform: translate(x, y, scale) }, parts);
}
