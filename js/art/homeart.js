// Modern flat icons and doodles for the home screen. No text, no style attributes.
// Every filled shape carries a unique data-region so V9/V12 SVG checks pass.
import { svgEl, starPath, translate } from './svg.js';

const INK = '#2b2b33';

function sparkPath(cx, cy, r) {
  return 'M ' + cx + ' ' + (cy - r) + ' Q ' + cx + ' ' + cy + ' ' + (cx + r) + ' ' + cy
    + ' Q ' + cx + ' ' + cy + ' ' + cx + ' ' + (cy + r)
    + ' Q ' + cx + ' ' + cy + ' ' + (cx - r) + ' ' + cy
    + ' Q ' + cx + ' ' + cy + ' ' + cx + ' ' + (cy - r) + ' Z';
}

// Small 64x64 picture icons for play buttons, cards and the privacy note.
export function homeIcon(name, options = {}) {
  const { idPrefix = 'home-icon', className = '' } = options;
  const base = (tag, region, fill, attrs = {}, stroked = true) => svgEl(tag, {
    fill, 'data-region': idPrefix + '-' + region,
    stroke: stroked ? INK : 'none', 'stroke-width': stroked ? 2.8 : 0,
    'stroke-linejoin': 'round', 'stroke-linecap': 'round', ...attrs
  });
  const K = (tag, region, fill, attrs = {}) => base(tag, region, fill, attrs, true);
  const N = (tag, region, fill, attrs = {}) => base(tag, region, fill, attrs, false);
  const L = (attrs = {}) => svgEl('path', { fill: 'none', stroke: INK, 'stroke-width': 2.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...attrs });
  const ln = (x1, y1, x2, y2, extra = {}) => svgEl('line', { x1, y1, x2, y2, fill: 'none', stroke: INK, 'stroke-width': 2.8, 'stroke-linecap': 'round', ...extra });
  const parts = [];
  switch (name) {
    case 'paint':
      parts.push(svgEl('g', { transform: 'rotate(-30 32 32)' }, [
        K('polygon', 'crayon-tip', '#ff6b9d', { points: '32,4 23,20 41,20' }),
        K('rect', 'crayon-body', '#ff6b9d', { x: 23, y: 20, width: 18, height: 38, rx: 5 }),
        K('rect', 'crayon-label', '#fff4dc', { x: 23, y: 29, width: 18, height: 17 }),
        ln(27, 35, 37, 35, { stroke: '#ff6b9d' }),
        ln(27, 40, 34, 40, { stroke: '#ff6b9d' })
      ]));
      parts.push(N('path', 'spark-1', '#ffd34d', { d: sparkPath(53, 11, 8) }));
      parts.push(N('path', 'spark-2', '#8b5cf6', { d: sparkPath(10, 12, 5) }));
      break;
    case 'puzzle':
      parts.push(K('path', 'piece', '#ffc24d', { d: 'M 18 16 H 26 A 6 6 0 0 1 38 16 H 46 A 4 4 0 0 1 50 20 V 28 A 7 7 0 0 1 50 42 V 46 A 4 4 0 0 1 46 50 H 32 A 7 7 0 0 0 18 50 A 4 4 0 0 1 14 46 V 36 A 7 7 0 0 0 14 22 V 20 A 4 4 0 0 1 18 16 Z' }));
      parts.push(N('circle', 'shine', '#fff3c9', { cx: 25, cy: 25, r: 4 }));
      parts.push(N('path', 'spark', '#8b5cf6', { d: sparkPath(54, 12, 7) }));
      break;
    case 'book':
      parts.push(K('rect', 'cover', '#2f8fe0', { x: 7, y: 17, width: 50, height: 38, rx: 9 }));
      parts.push(K('path', 'page-l', '#fffaf0', { d: 'M 12 21 C 19 18 26 18 32 22 V 49 C 26 45 19 45 12 48 Z' }));
      parts.push(K('path', 'page-r', '#fffaf0', { d: 'M 52 21 C 45 18 38 18 32 22 V 49 C 38 45 45 45 52 48 Z' }));
      parts.push(ln(32, 22, 32, 49));
      parts.push(ln(17, 29, 27, 29, { stroke: '#b9c7d8', 'stroke-width': 2.4 }));
      parts.push(ln(37, 29, 47, 29, { stroke: '#b9c7d8', 'stroke-width': 2.4 }));
      parts.push(ln(37, 35, 45, 35, { stroke: '#b9c7d8', 'stroke-width': 2.4 }));
      parts.push(N('path', 'spark', '#ffd34d', { d: sparkPath(52, 10, 7) }));
      break;
    case 'child':
      parts.push(K('path', 'shirt', '#7fd3f2', { d: 'M 13 58 C 17 49 47 49 51 58 Z' }));
      parts.push(K('circle', 'face', '#f6c9a4', { cx: 32, cy: 34, r: 21 }));
      parts.push(K('path', 'hair', '#3b2a22', { d: 'M 11 34 C 10 16 22 7 32 7 C 44 7 55 17 53 34 C 47 23 40 21 32 21 C 24 21 17 24 11 34 Z' }));
      parts.push(N('circle', 'cheek-l', '#ff9bb6', { cx: 21, cy: 41, r: 3.6 }));
      parts.push(N('circle', 'cheek-r', '#ff9bb6', { cx: 43, cy: 41, r: 3.6 }));
      parts.push(N('circle', 'eye-l', INK, { cx: 25, cy: 35, r: 2.7 }));
      parts.push(N('circle', 'eye-r', INK, { cx: 39, cy: 35, r: 2.7 }));
      parts.push(L({ d: 'M 25 43 Q 32 50 39 43' }));
      break;
    case 'family': {
      const heart = (region, color, x, y, s) => {
        parts.push(K('path', region, color, {
          d: 'M 0 30 C -40 4 -40 -26 -18 -30 C -6 -32 0 -22 0 -14 C 0 -22 6 -32 18 -30 C 40 -26 40 4 0 30 Z',
          transform: translate(x, y, s)
        }));
      };
      heart('heart-1', '#ff6b9d', 28, 30, 0.66);
      heart('heart-2', '#ffc24d', 49, 48, 0.34);
      parts.push(N('path', 'spark', '#8b5cf6', { d: sparkPath(55, 13, 7) }));
      break;
    }
    case 'school':
      parts.push(K('rect', 'body', '#ffe2b0', { x: 10, y: 27, width: 44, height: 29, rx: 6 }));
      parts.push(K('polygon', 'roof', '#ff7a59', { points: '5,28 32,8 59,28' }));
      parts.push(K('circle', 'clock', '#ffffff', { cx: 32, cy: 22, r: 5 }));
      parts.push(ln(32, 19.5, 32, 22, { 'stroke-width': 2 }));
      parts.push(ln(32, 22, 34.5, 23.5, { 'stroke-width': 2 }));
      parts.push(K('rect', 'win-l', '#bfe6fb', { x: 15, y: 36, width: 9, height: 9, rx: 2 }));
      parts.push(K('rect', 'win-r', '#bfe6fb', { x: 40, y: 36, width: 9, height: 9, rx: 2 }));
      parts.push(K('rect', 'door', '#2f8fe0', { x: 27, y: 39, width: 10, height: 17, rx: 3 }));
      parts.push(ln(32, 8, 32, 3));
      parts.push(K('polygon', 'flag', '#ffd34d', { points: '32,3 45,6.5 32,10' }));
      break;
    case 'maze':
      parts.push(K('rect', 'board', '#f3edff', { x: 6, y: 6, width: 52, height: 52, rx: 12 }));
      parts.push(svgEl('path', { d: 'M 16 45 V 27 H 33 V 43 H 47 V 22', fill: 'none', stroke: '#8b5cf6', 'stroke-width': 4.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
      parts.push(N('circle', 'start', '#2fb673', { cx: 16, cy: 45, r: 4.5 }));
      parts.push(K('path', 'star', '#ffc24d', { d: starPath(47, 17, 8, 4) }));
      break;
    case 'feelings':
      parts.push(K('circle', 'face-back', '#ffb3cf', { cx: 42, cy: 24, r: 15 }));
      parts.push(N('circle', 'eye-b1', INK, { cx: 38, cy: 22, r: 2.2 }));
      parts.push(N('circle', 'eye-b2', INK, { cx: 46, cy: 22, r: 2.2 }));
      parts.push(K('circle', 'face-front', '#ffd34d', { cx: 25, cy: 38, r: 19 }));
      parts.push(N('circle', 'eye-f1', INK, { cx: 19, cy: 35, r: 2.5 }));
      parts.push(N('circle', 'eye-f2', INK, { cx: 31, cy: 35, r: 2.5 }));
      parts.push(L({ d: 'M 18 43 Q 25 50 32 43' }));
      break;
    case 'award':
      parts.push(K('polygon', 'ribbon-l', '#8b5cf6', { points: '20,36 12,58 24,52 29,43' }));
      parts.push(K('polygon', 'ribbon-r', '#ff6b9d', { points: '44,36 52,58 40,52 35,43' }));
      parts.push(K('circle', 'medal', '#ffd34d', { cx: 32, cy: 27, r: 17 }));
      parts.push(N('path', 'star', '#fff6cf', { d: starPath(32, 27, 9.5, 4.6) }));
      break;
    case 'lock':
      parts.push(svgEl('path', { d: 'M 21 29 V 21 A 11 11 0 0 1 43 21 V 29', fill: 'none', stroke: INK, 'stroke-width': 4.5, 'stroke-linecap': 'round' }));
      parts.push(K('rect', 'body', '#ffc24d', { x: 14, y: 28, width: 36, height: 27, rx: 8 }));
      parts.push(N('circle', 'keyhole', INK, { cx: 32, cy: 39, r: 3.6 }));
      parts.push(N('rect', 'keyhole-stem', INK, { x: 30.4, y: 40, width: 3.2, height: 8, rx: 1.6 }));
      break;
    default:
      throw new Error('Unknown home icon: ' + name);
  }
  return svgEl('svg', { viewBox: '0 0 64 64', class: 'home-icon' + (className ? ' ' + className : ''), 'aria-hidden': 'true' }, parts);
}

// Small decorative doodles placed around the hero (48x48 viewBox).
export function homeDoodle(name, options = {}) {
  const { className = '', idPrefix = 'home-doodle' } = options;
  let shape;
  if (name === 'sparkle') shape = svgEl('path', { d: sparkPath(24, 24, 21), fill: '#ffd34d', 'data-region': idPrefix + '-shape' });
  else if (name === 'plus') shape = svgEl('path', { d: 'M 19 5 H 29 V 19 H 43 V 29 H 29 V 43 H 19 V 29 H 5 V 19 H 19 Z', fill: '#5bb8ef', 'data-region': idPrefix + '-shape' });
  else if (name === 'ring') shape = svgEl('circle', { cx: 24, cy: 24, r: 16, fill: 'none', stroke: '#8b5cf6', 'stroke-width': 7, 'data-region': idPrefix + '-ring' });
  else if (name === 'dots') {
    shape = svgEl('g', {}, [
      svgEl('circle', { cx: 12, cy: 30, r: 7, fill: '#ffd34d', 'data-region': idPrefix + '-d1' }),
      svgEl('circle', { cx: 27, cy: 18, r: 5, fill: '#ff8fbd', 'data-region': idPrefix + '-d2' }),
      svgEl('circle', { cx: 38, cy: 33, r: 6, fill: '#5bb8ef', 'data-region': idPrefix + '-d3' })
    ]);
  } else throw new Error('Unknown home doodle: ' + name);
  return svgEl('svg', { viewBox: '0 0 48 48', class: 'home-doodle' + (className ? ' ' + className : ''), 'aria-hidden': 'true' }, [shape]);
}
