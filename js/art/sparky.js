// Sparky: a small friendly star guide. Local drawing box: 160 x 168 (star centered at 80, 84).
import { svgEl, shape, stroke, dot, starPath, translate } from './svg.js';

export function buildSparky(options = {}) {
  const { mode = 'color', detail = 1, idPrefix = 'sparky', x = 0, y = 0, scale = 1 } = options;
  const S = (tag, region, fill, attrs) => shape(tag, attrs, [], { mode, region: idPrefix + '-' + region, fill });
  const L = (tag, attrs) => stroke(tag, attrs, []);
  const parts = [];

  if (detail >= 2) {
    parts.push(L('path', { d: 'M 148 34 l 9 -9' }));
    parts.push(L('path', { d: 'M 140 20 l 5 -12' }));
    parts.push(L('path', { d: 'M 12 122 l -8 9' }));
  }
  parts.push(S('path', 'star', '#f7c948', { d: starPath(80, 86, 62, 31) }));
  parts.push(S('circle', 'cheek-l', '#f7b6c8', { cx: 58, cy: 100, r: 7 }));
  parts.push(S('circle', 'cheek-r', '#f7b6c8', { cx: 102, cy: 100, r: 7 }));
  parts.push(dot(68, 84, { class: 'art-eye' }));
  parts.push(dot(92, 84, { class: 'art-eye' }));
  parts.push(L('path', { d: 'M 68 100 q 12 12 24 0' }));
  return svgEl('g', { class: 'sparky-g', transform: translate(x, y, scale) }, parts);
}
