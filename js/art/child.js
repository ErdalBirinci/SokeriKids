// Child character builder. Local drawing box: 200 x 300 (head center 100, 92; feet at 296).
import { svgEl, shape, stroke, dot, translate } from './svg.js';

export const SKIN_TONES = [
  { id: 't1', hex: '#f8dccb' }, { id: 't2', hex: '#f1c7a5' }, { id: 't3', hex: '#e0a97d' },
  { id: 't4', hex: '#c68a5a' }, { id: 't5', hex: '#9c6644' }, { id: 't6', hex: '#6e4a33' }
];
export const HAIR_COLORS = [
  { id: 'h1', hex: '#2b2b2b' }, { id: 'h2', hex: '#4a2f1f' }, { id: 'h3', hex: '#7a4a26' },
  { id: 'h4', hex: '#b07a3c' }, { id: 'h5', hex: '#d9b26f' }, { id: 'h6', hex: '#8a8a8a' }
];
export const CLOTHING_COLORS = [
  { id: 'c1', hex: '#e5484d' }, { id: 'c2', hex: '#f28c28' }, { id: 'c3', hex: '#f5c518' }, { id: 'c4', hex: '#3aa655' },
  { id: 'c5', hex: '#2f9fd6' }, { id: 'c6', hex: '#2f6fd6' }, { id: 'c7', hex: '#8a4fd3' }, { id: 'c8', hex: '#f48fb1' }
];
export const HAIR_STYLES = ['short', 'curly', 'braids', 'long', 'bun', 'bald', 'headscarf'];
export const EXPRESSIONS = ['happy', 'calm', 'brave', 'worried', 'sleepy', 'excited', 'shy', 'proud'];
export const DEFAULT_CHARACTER = { skin: 0, hair: 'short', hairColor: 0, clothing: 0, glasses: false, sensor: false, pump: false, expression: 'happy' };

function pick(list, index) {
  const n = Number(index);
  return list[Number.isInteger(n) && n >= 0 && n < list.length ? n : 0];
}

function faceFeatures(o) {
  const { S, L, expression, left, right, ey, my, faceY, detail, glasses } = o;
  const out = [];
  const closedEyes = expression === 'sleepy' || expression === 'tired';
  if (closedEyes) {
    out.push(L('path', { d: 'M ' + (left - 8) + ' ' + ey + ' q 8 7 16 0' }));
    out.push(L('path', { d: 'M ' + (right - 8) + ' ' + ey + ' q 8 7 16 0' }));
  } else {
    out.push(dot(left, ey, { class: 'art-eye' }));
    out.push(dot(right, ey, { class: 'art-eye' }));
  }
  const brow = (lx, ly, dx, dy, rx, ry, ex, ey2) => {
    out.push(L('path', { d: 'M ' + (left + lx) + ' ' + (ey + ly) + ' l ' + dx + ' ' + dy }));
    out.push(L('path', { d: 'M ' + (right + rx) + ' ' + (ey + ry) + ' l ' + ex + ' ' + ey2 }));
  };
  if (expression === 'worried') brow(-10, -14, 16, -4, -6, -18, 16, 4);
  else if (expression === 'sad') brow(-10, -11, 16, -6, -6, -17, 16, 6);
  else if (expression === 'brave') brow(-10, -17, 16, 3, -6, -14, 16, -3);
  else if (expression === 'angry' || expression === 'frustrated') brow(-10, -18, 16, 5, -6, -13, 16, -5);
  else if (expression === 'scared') brow(-10, -15, 16, -5, -6, -20, 16, 5);
  if (detail >= 2) out.push(L('path', { d: 'M ' + (left + 17) + ' ' + (ey + 8) + ' q 3 6 -2 8' }));
  if (closedEyes || expression === 'scared') {
    const rx = expression === 'scared' ? 9 : 7;
    const ry = expression === 'scared' ? 10 : 5;
    out.push(S('ellipse', 'mouth', '#7a4a4a', { cx: (left + right) / 2, cy: my + 1, rx, ry }));
  } else {
    let d;
    if (expression === 'happy') d = 'M ' + (left + 1) + ' ' + (my - 2) + ' q 16 16 32 0';
    else if (expression === 'calm') d = 'M ' + (left + 5) + ' ' + (my - 1) + ' q 12 9 24 0';
    else if (expression === 'brave') d = 'M ' + (left + 3) + ' ' + (my - 1) + ' q 14 7 28 0';
    else if (expression === 'worried' || expression === 'frustrated') d = 'M ' + (left + 3) + ' ' + my + ' q 7 -5 14 0 q 7 5 14 0';
    else if (expression === 'excited') d = 'M ' + (left - 5) + ' ' + (my - 4) + ' q 22 26 44 0';
    else if (expression === 'shy') d = 'M ' + (left + 7) + ' ' + my + ' q 10 7 20 0';
    else if (expression === 'angry') d = 'M ' + (left + 3) + ' ' + (my + 4) + ' q 14 -11 28 0';
    else if (expression === 'sad') d = 'M ' + (left + 1) + ' ' + (my + 4) + ' q 16 -14 32 0';
    else d = 'M ' + (left - 1) + ' ' + (my - 3) + ' q 18 18 36 0';
    out.push(L('path', { d }));
    if (expression === 'shy') {
      out.push(S('circle', 'blush-l', '#f7a8b8', { cx: left - 15, cy: faceY + 14, r: 9 }));
      out.push(S('circle', 'blush-r', '#f7a8b8', { cx: right + 15, cy: faceY + 14, r: 9 }));
    }
  }
  if (glasses) {
    out.push(L('circle', { cx: left, cy: ey, r: 15 }));
    out.push(L('circle', { cx: right, cy: ey, r: 15 }));
    out.push(L('line', { x1: left + 15, y1: ey, x2: right - 15, y2: ey }));
  }
  return out;
}

function hairParts(style, hex, S) {
  const cap = 'M 46 96 C 44 48 74 28 100 28 C 126 28 156 48 154 96 C 142 72 122 62 100 62 C 78 62 58 72 46 96 Z';
  if (style === 'curly') {
    return [
      S('path', 'hair', hex, { d: cap }),
      S('circle', 'curl-1', hex, { cx: 58, cy: 56, r: 16 }), S('circle', 'curl-2', hex, { cx: 80, cy: 42, r: 16 }),
      S('circle', 'curl-3', hex, { cx: 104, cy: 40, r: 16 }), S('circle', 'curl-4', hex, { cx: 128, cy: 48, r: 16 }),
      S('circle', 'curl-5', hex, { cx: 146, cy: 68, r: 13 })
    ];
  }
  if (style === 'braids') {
    return [
      S('path', 'hair', hex, { d: cap }),
      S('circle', 'braid-l1', hex, { cx: 44, cy: 122, r: 13 }), S('circle', 'braid-l2', hex, { cx: 42, cy: 148, r: 12 }), S('circle', 'braid-l3', hex, { cx: 44, cy: 172, r: 10 }),
      S('circle', 'braid-r1', hex, { cx: 156, cy: 122, r: 13 }), S('circle', 'braid-r2', hex, { cx: 158, cy: 148, r: 12 }), S('circle', 'braid-r3', hex, { cx: 156, cy: 172, r: 10 })
    ];
  }
  if (style === 'long') {
    return [
      S('path', 'hair-l', hex, { d: 'M 48 82 C 32 112 30 164 46 200 C 60 176 58 120 64 96 Z' }),
      S('path', 'hair-r', hex, { d: 'M 152 82 C 168 112 170 164 154 200 C 140 176 142 120 136 96 Z' }),
      S('path', 'hair', hex, { d: cap })
    ];
  }
  if (style === 'bun') {
    return [S('circle', 'bun', hex, { cx: 100, cy: 26, r: 20 }), S('path', 'hair', hex, { d: cap })];
  }
  if (style === 'bald') return [];
  if (style === 'headscarf') return [];
  return [S('path', 'hair', hex, { d: cap })];
}

export function buildChild(options = {}) {
  const o = { ...DEFAULT_CHARACTER, mode: 'color', detail: 1, idPrefix: 'child', x: 0, y: 0, scale: 1, ...options };
  const mode = o.mode === 'line' ? 'line' : 'color';
  const skin = pick(SKIN_TONES, o.skin).hex;
  const hairHex = pick(HAIR_COLORS, o.hairColor).hex;
  const cloth = pick(CLOTHING_COLORS, o.clothing).hex;
  const id = o.idPrefix;
  const S = (tag, region, fill, attrs) => shape(tag, attrs, [], { mode, region: id + '-' + region, fill });
  const L = (tag, attrs) => stroke(tag, attrs, []);
  const scarf = o.hair === 'headscarf';
  const faceY = scarf ? 104 : 92;
  const parts = [];

  parts.push(S('ellipse', 'shoe-l', '#8a4fd3', { cx: 78, cy: 284, rx: 26, ry: 12 }));
  parts.push(S('ellipse', 'shoe-r', '#8a4fd3', { cx: 122, cy: 284, rx: 26, ry: 12 }));
  parts.push(S('rect', 'leg-l', skin, { x: 72, y: 236, width: 22, height: 46, rx: 10 }));
  parts.push(S('rect', 'leg-r', skin, { x: 106, y: 236, width: 22, height: 46, rx: 10 }));
  parts.push(S('rect', 'body', cloth, { x: 58, y: 150, width: 84, height: 104, rx: 28 }));
  parts.push(S('rect', 'arm-l', cloth, { x: 32, y: 158, width: 24, height: 74, rx: 12 }));
  parts.push(S('rect', 'arm-r', cloth, { x: 144, y: 158, width: 24, height: 74, rx: 12 }));
  parts.push(S('circle', 'hand-l', skin, { cx: 44, cy: 238, r: 13 }));
  parts.push(S('circle', 'hand-r', skin, { cx: 156, cy: 238, r: 13 }));

  if (o.sensor) {
    parts.push(S('rect', 'sensor', '#86e0b6', { x: 141, y: 170, width: 20, height: 26, rx: 6 }));
    parts.push(S('circle', 'sensor-dot', '#ffffff', { cx: 151, cy: 183, r: 4 }));
  }
  if (o.pump) {
    parts.push(L('path', { d: 'M 122 242 C 152 236 160 214 156 200' }));
    parts.push(S('rect', 'pump', '#8a94a6', { x: 80, y: 230, width: 42, height: 26, rx: 8 }));
    parts.push(S('rect', 'pump-screen', '#bfe3f7', { x: 87, y: 235, width: 18, height: 10, rx: 3 }));
    parts.push(S('circle', 'pump-btn', '#ffffff', { cx: 112, cy: 243, r: 4 }));
  }

  if (scarf) {
    parts.push(S('circle', 'head', skin, { cx: 100, cy: 92, r: 52 }));
    parts.push(S('path', 'scarf', cloth, { d: 'M 44 106 C 40 52 72 26 100 26 C 128 26 160 52 156 106 C 156 134 146 156 132 170 L 68 170 C 54 156 44 134 44 106 Z' }));
    parts.push(S('ellipse', 'face', skin, { cx: 100, cy: 104, rx: 38, ry: 42 }));
  } else {
    parts.push(S('circle', 'face', skin, { cx: 100, cy: 92, r: 52 }));
    for (const node of hairParts(o.hair, hairHex, S)) parts.push(node);
  }

  for (const node of faceFeatures({ S, L, expression: o.expression, left: 83, right: 117, ey: faceY - 4, my: faceY + 20, faceY, detail: o.detail, glasses: !!o.glasses })) {
    parts.push(node);
  }
  return svgEl('g', { class: 'character', transform: translate(o.x, o.y, o.scale) }, parts);
}

export function buildGrownup(options = {}) {
  const o = { hair: 'bun', expression: 'happy', ...options };
  return buildChild({ ...o, sensor: false, scale: (o.scale || 1) * 1.1 });
}

// Round feeling face for feelings cards and the faces matching puzzle. Local box: 120 x 120.
export function buildFeelingFace(options = {}) {
  const { expression = 'happy', mode = 'color', detail = 1, idPrefix = 'face', x = 0, y = 0, scale = 1 } = options;
  const S = (tag, region, fill, attrs) => shape(tag, attrs, [], { mode, region: idPrefix + '-' + region, fill });
  const L = (tag, attrs) => stroke(tag, attrs, []);
  const parts = [
    S('circle', 'face', '#f8dccb', { cx: 60, cy: 62, r: 46 }),
    S('path', 'hair', '#4a2f1f', { d: 'M 16 66 C 14 30 36 14 60 14 C 84 14 106 30 104 66 C 94 46 80 38 60 38 C 40 38 26 46 16 66 Z' })
  ];
  for (const node of faceFeatures({ S, L, expression, left: 46, right: 74, ey: 58, my: 82, faceY: 62, detail, glasses: false })) parts.push(node);
  return svgEl('g', { class: 'feeling-face', transform: translate(x, y, scale) }, parts);
}
