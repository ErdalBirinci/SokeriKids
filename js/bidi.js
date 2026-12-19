// Bidirectional text helpers. The child's name is inserted only through these helpers:
// as a <bdi> element in HTML, or as an SVG <text> element with unicode-bidi="plaintext".
import { h } from './dom.js';
import { svgEl } from './art/svg.js';

const RTL_RE = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/;
const LETTER_RE = /\p{L}/u;

// Direction of the first strong character, or "ltr" when there is none.
export function firstStrongDir(str) {
  for (const ch of String(str === null || str === undefined ? '' : str)) {
    if (RTL_RE.test(ch)) return 'rtl';
    if (LETTER_RE.test(ch)) return 'ltr';
  }
  return 'ltr';
}

// Append the name inside <bdi>. When the name is empty, show the blank writing line instead.
export function appendName(container, name, blankText) {
  const clean = String(name || '');
  const bdi = h('bdi', { class: clean ? 'child-name' : 'blank-line', dir: clean ? firstStrongDir(clean) : 'auto' });
  bdi.textContent = clean || String(blankText || '____________');
  container.appendChild(bdi);
  return bdi;
}

// Build an SVG <text> element for a name with explicit direction handling. No string concatenation.
export function appendSvgName(parent, name, attrs = {}, blankText = '____________') {
  const clean = String(name || '');
  const text = svgEl('text', {
    'text-anchor': 'middle',
    'dominant-baseline': 'central',
    'unicode-bidi': 'plaintext',
    dir: clean ? firstStrongDir(clean) : 'ltr',
    class: clean ? 'svg-name' : 'svg-blank-name',
    ...attrs
  });
  text.textContent = clean || String(blankText);
  parent.appendChild(text);
  return text;
}

export function createNameNode(name, blankText) {
  const wrap = h('span', { class: 'name-wrap' });
  return appendName(wrap, name, blankText);
}
