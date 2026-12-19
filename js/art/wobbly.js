// Wobbly: a soft, round, jelly-like cloud friend. Never scary. Local drawing box: 220 x 200.
import { svgEl, shape, stroke, dot, translate } from './svg.js';

export const WOBBLY_EXPRESSIONS = ['happy', 'sleepy', 'waving', 'wobbling'];

export function buildWobbly(options = {}) {
  const { expression = 'happy', mode = 'color', detail = 1, idPrefix = 'wobbly', x = 0, y = 0, scale = 1 } = options;
  const expr = WOBBLY_EXPRESSIONS.includes(expression) ? expression : 'happy';
  const S = (tag, region, fill, attrs) => shape(tag, attrs, [], { mode, region: idPrefix + '-' + region, fill });
  const L = (tag, attrs) => stroke(tag, attrs, []);
  const parts = [];

  if (expr === 'wobbling') {
    parts.push(L('path', { d: 'M 20 76 q -8 -12 0 -24' }));
    parts.push(L('path', { d: 'M 200 76 q 8 -12 0 -24' }));
    parts.push(L('path', { d: 'M 12 118 q -8 -12 0 -24' }));
    parts.push(L('path', { d: 'M 208 118 q 8 -12 0 -24' }));
  }
  parts.push(S('path', 'body', '#bfe3f7', { d: 'M 110 30 C 150 28 184 54 186 96 C 188 136 158 166 110 166 C 62 166 32 136 34 96 C 36 54 70 28 110 30 Z' }));
  if (expr === 'waving') {
    parts.push(S('path', 'arm', '#bfe3f7', { d: 'M 176 104 C 198 96 206 78 198 66 C 192 58 182 66 186 78 C 188 88 180 94 172 96 Z' }));
    parts.push(L('path', { d: 'M 208 56 q 8 -8 16 -4' }));
    parts.push(L('path', { d: 'M 210 70 q 10 0 16 8' }));
  }
  parts.push(S('circle', 'cheek-l', '#f7b6c8', { cx: 74, cy: 116, r: 10 }));
  parts.push(S('circle', 'cheek-r', '#f7b6c8', { cx: 146, cy: 116, r: 10 }));

  if (expr === 'sleepy') {
    parts.push(L('path', { d: 'M 80 92 q 9 8 18 0' }));
    parts.push(L('path', { d: 'M 122 92 q 9 8 18 0' }));
    parts.push(S('ellipse', 'mouth', '#7a4a4a', { cx: 110, cy: 122, rx: 7, ry: 5 }));
  } else if (expr === 'wobbling') {
    parts.push(dot(88, 90, { class: 'art-eye' }));
    parts.push(dot(132, 90, { class: 'art-eye' }));
    parts.push(S('ellipse', 'mouth', '#7a4a4a', { cx: 110, cy: 120, rx: 7, ry: 6 }));
  } else {
    parts.push(dot(88, 90, { class: 'art-eye' }));
    parts.push(dot(132, 90, { class: 'art-eye' }));
    parts.push(L('path', { d: 'M 96 106 q 14 14 28 0' }));
  }
  return svgEl('g', { class: 'wobbly-g', transform: translate(x, y, scale) }, parts);
}
