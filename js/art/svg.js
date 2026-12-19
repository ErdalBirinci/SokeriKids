// Safe SVG builder used by every piece of artwork. createElementNS only; no style or event attributes.
import { appendChildren } from '../dom.js';

export const SVG_NS = 'http://www.w3.org/2000/svg';
const FORBIDDEN_ATTR = /^(?:style|on[a-z]+)$/i;

export function svgEl(tag, attrs = {}, children = []) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs || {})) {
    if (value === null || value === undefined || value === false) continue;
    if (FORBIDDEN_ATTR.test(key)) throw new Error('Unsafe SVG attribute: ' + key);
    if (key === 'class') { node.setAttribute('class', String(value)); continue; }
    if (key === 'text') { node.textContent = String(value); continue; }
    node.setAttribute(key, value === true ? '' : String(value));
  }
  return appendChildren(node, children);
}

export function svgRoot(viewBox, attrs = {}, children = []) {
  const mode = attrs.mode || 'color';
  const a = { ...attrs };
  delete a.mode;
  a.viewBox = viewBox;
  a.class = 'art art-' + mode + (a.class ? ' ' + a.class : '');
  if (!a.role && !a['aria-hidden']) a.role = 'img';
  return svgEl('svg', a, children);
}

// Closed shape. In line mode the fill becomes white and data-region marks it for coloring.
export function shape(tag, attrs = {}, children = [], opts = {}) {
  const { mode = 'color', region, fill } = opts;
  if (!region) throw new Error('Closed shape needs a region');
  const a = { ...attrs };
  a.class = 'art-shape' + (a.class ? ' ' + a.class : '');
  a['data-region'] = region;
  a.fill = mode === 'line' ? '#ffffff' : (fill || a.fill || '#ffffff');
  return svgEl(tag, a, children);
}

// Open stroke (line, curve, ring with fill none).
export function stroke(tag, attrs = {}, children = [], opts = {}) {
  const a = { ...attrs };
  a.class = 'art-stroke' + (opts.class ? ' ' + opts.class : '') + (a.class ? ' ' + a.class : '');
  if (!('fill' in a)) a.fill = 'none';
  return svgEl(tag, a, children);
}

// Small round dot drawn as an open path with a round cap (never a closed shape).
export function dot(x, y, opts = {}) {
  return svgEl('path', { d: 'M ' + x + ' ' + y + ' h 0.01', class: 'art-dot' + (opts.class ? ' ' + opts.class : '') });
}

// SVG text generated at runtime from data (numbers, the child's name). Always carries data-generated.
export function textEl(attrs = {}, text) {
  const a = { 'data-generated': 'runtime', 'text-anchor': 'middle', 'dominant-baseline': 'central', ...attrs };
  const node = svgEl('text', a);
  node.appendChild(document.createTextNode(String(text)));
  return node;
}

export function starPath(cx, cy, outer, inner, points = 5, rot = -Math.PI / 2) {
  const pts = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = rot + (i * Math.PI) / points;
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  return pts.map((p, i) => (i === 0 ? 'M ' : 'L ') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ') + ' Z';
}

export function translate(x = 0, y = 0, scale = 1) {
  const parts = [];
  if (x || y) parts.push('translate(' + x + ' ' + y + ')');
  if (scale !== 1) parts.push('scale(' + scale + ')');
  return parts.join(' ');
}
