// Cartoon hero illustration for the home screen (480x400 viewBox).
// Big-head chibi kid with a waving pose, bouncy Wobbly and Sparky, smiling sun and park.
// No text, no style attributes; every filled closed shape carries a unique data-region (V9/V12).
import { svgEl, starPath } from './svg.js';
import { SKIN_TONES, HAIR_COLORS, CLOTHING_COLORS, DEFAULT_CHARACTER } from './child.js';

const INK = '#2b2b33';
const f1 = (v) => Math.round(v * 10) / 10;

function pick(list, index, fallback = 0) {
  const n = Number(index);
  return list[Number.isInteger(n) && n >= 0 && n < list.length ? n : fallback];
}

function shade(hex, factor) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (factor < 0) { r = Math.round(r * (1 + factor)); g = Math.round(g * (1 + factor)); b = Math.round(b * (1 + factor)); }
  else { r = Math.round(r + (255 - r) * factor); g = Math.round(g + (255 - g) * factor); b = Math.round(b + (255 - b) * factor); }
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function star4(cx, cy, r) {
  return 'M ' + cx + ' ' + (cy - r) + ' Q ' + cx + ' ' + cy + ' ' + (cx + r) + ' ' + cy
    + ' Q ' + cx + ' ' + cy + ' ' + cx + ' ' + (cy + r)
    + ' Q ' + cx + ' ' + cy + ' ' + (cx - r) + ' ' + cy
    + ' Q ' + cx + ' ' + cy + ' ' + cx + ' ' + (cy - r) + ' Z';
}

export function homeHeroArt(options = {}) {
  const { character = {}, idPrefix = 'home-hero', label = 'Sokeri Kids', className = '' } = options;
  const ch = { ...DEFAULT_CHARACTER, ...character };
  let n = 0;
  const id = (name) => idPrefix + '-' + name;
  const R = () => idPrefix + '-r' + (++n);
  const D = (tag, fill, attrs = {}) => {
    const a = { ...attrs };
    a.fill = fill;
    a['data-region'] = R();
    a.class = 'hs';
    return svgEl(tag, a);
  };
  const O = (tag, fill, attrs = {}, w = 3.6) => D(tag, fill, {
    stroke: INK, 'stroke-width': w, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', ...attrs
  });
  const P = (d, stroke, w, extra = {}) => svgEl('path', {
    d, fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra
  });
  const G = (transform, children) => svgEl('g', { transform }, children);
  const limb = (d, outerW, innerW, color) => [P(d, INK, outerW), P(d, color, innerW)];
  const eye = (cx, cy, rx, ry, color = '#3a2a24') => [
    O('ellipse', color, { cx, cy, rx, ry }, 2.2),
    D('circle', '#ffffff', { cx: f1(cx - rx * 0.34), cy: f1(cy - ry * 0.36), r: f1(Math.max(1.6, rx * 0.36)) }),
    D('circle', '#ffffff', { cx: f1(cx + rx * 0.3), cy: f1(cy + ry * 0.34), r: f1(Math.max(1, rx * 0.18)), opacity: '0.9' })
  ];
  const parts = [];

  const defs = svgEl('defs', {}, [
    svgEl('linearGradient', { id: id('sky'), x1: '0', y1: '0', x2: '0', y2: '1' }, [
      svgEl('stop', { offset: '0', 'stop-color': '#8ed5ff' }),
      svgEl('stop', { offset: '0.6', 'stop-color': '#d3f1ff' }),
      svgEl('stop', { offset: '1', 'stop-color': '#f2fbf0' })
    ]),
    svgEl('linearGradient', { id: id('hill-back'), x1: '0', y1: '0', x2: '0', y2: '1' }, [
      svgEl('stop', { offset: '0', 'stop-color': '#b4ecbd' }),
      svgEl('stop', { offset: '1', 'stop-color': '#8adca0' })
    ]),
    svgEl('linearGradient', { id: id('hill-front'), x1: '0', y1: '0', x2: '0', y2: '1' }, [
      svgEl('stop', { offset: '0', 'stop-color': '#8fe19f' }),
      svgEl('stop', { offset: '1', 'stop-color': '#5cc777' })
    ]),
    svgEl('linearGradient', { id: id('sun'), x1: '0', y1: '0', x2: '0', y2: '1' }, [
      svgEl('stop', { offset: '0', 'stop-color': '#ffe678' }),
      svgEl('stop', { offset: '1', 'stop-color': '#ffc233' })
    ]),
    svgEl('radialGradient', { id: id('balloon-pink'), cx: '0.35', cy: '0.3', r: '0.8' }, [
      svgEl('stop', { offset: '0', 'stop-color': '#ffb8d3' }),
      svgEl('stop', { offset: '1', 'stop-color': '#ff6b9d' })
    ]),
    svgEl('linearGradient', { id: id('balloon-yellow'), x1: '0', y1: '0', x2: '0', y2: '1' }, [
      svgEl('stop', { offset: '0', 'stop-color': '#ffe57a' }),
      svgEl('stop', { offset: '1', 'stop-color': '#ffbf3c' })
    ]),
    svgEl('linearGradient', { id: id('wob'), x1: '0', y1: '0', x2: '0', y2: '1' }, [
      svgEl('stop', { offset: '0', 'stop-color': '#cdf2ff' }),
      svgEl('stop', { offset: '1', 'stop-color': '#84cff3' })
    ]),
    svgEl('linearGradient', { id: id('spark'), x1: '0', y1: '0', x2: '0', y2: '1' }, [
      svgEl('stop', { offset: '0', 'stop-color': '#ffe780' }),
      svgEl('stop', { offset: '1', 'stop-color': '#ffb92e' })
    ])
  ]);

  // Sky and smiling sun
  parts.push(D('rect', 'url(#' + id('sky') + ')', { x: 0, y: 0, width: 480, height: 400 }));
  parts.push(D('circle', '#fff3b0', { cx: 62, cy: 56, r: 54, opacity: '0.4' }));
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI * 2 * i) / 8 + Math.PI / 8;
    parts.push(svgEl('line', {
      x1: f1(62 + Math.cos(a) * 40), y1: f1(56 + Math.sin(a) * 40),
      x2: f1(62 + Math.cos(a) * 54), y2: f1(56 + Math.sin(a) * 54),
      stroke: '#ffb02e', 'stroke-width': 8, 'stroke-linecap': 'round'
    }));
  }
  parts.push(O('circle', 'url(#' + id('sun') + ')', { cx: 62, cy: 56, r: 29 }, 3.2));
  parts.push(D('circle', '#5a3b2e', { cx: 52, cy: 51, r: 3.2 }));
  parts.push(D('circle', '#5a3b2e', { cx: 72, cy: 51, r: 3.2 }));
  parts.push(D('circle', '#ffffff', { cx: 51, cy: 50, r: 1.2 }));
  parts.push(D('circle', '#ffffff', { cx: 71, cy: 50, r: 1.2 }));
  parts.push(P('M 54 62 Q 62 70 70 62', '#8a4a2f', 2.8));
  parts.push(D('ellipse', '#ff8fa3', { cx: 44, cy: 60, rx: 5.5, ry: 3.4, opacity: '0.6' }));
  parts.push(D('ellipse', '#ff8fa3', { cx: 80, cy: 60, rx: 5.5, ry: 3.4, opacity: '0.6' }));

  // Rainbow bands behind the hills
  ['#ffa9cc', '#ffe07d', '#a9ecbe', '#a3dcff'].forEach((col, i) => {
    const r = 200 - i * 16;
    parts.push(P('M ' + (300 - r) + ' 345 A ' + r + ' ' + r + ' 0 0 1 ' + (300 + r) + ' 345', col, 15, { opacity: '0.66' }));
  });

  // Fluffy clouds and birds
  const cloud = (cx, cy, s) => {
    parts.push(D('circle', '#ffffff', { cx: f1(cx - 24 * s), cy: f1(cy + 6 * s), r: f1(15 * s) }));
    parts.push(D('circle', '#ffffff', { cx: f1(cx - 4 * s), cy: f1(cy - 10 * s), r: f1(22 * s) }));
    parts.push(D('circle', '#ffffff', { cx: f1(cx + 22 * s), cy: f1(cy + 2 * s), r: f1(18 * s) }));
    parts.push(D('rect', '#ffffff', { x: f1(cx - 37 * s), y: f1(cy + 4 * s), width: f1(76 * s), height: f1(17 * s), rx: f1(8.5 * s) }));
  };
  cloud(160, 42, 0.9);
  cloud(424, 98, 0.68);
  parts.push(P('M 126 98 q 7 -8 14 0 q 7 -8 14 0', '#4f6f9c', 3.4));
  parts.push(P('M 154 84 q 5 -6 10 0 q 5 -6 10 0', '#4f6f9c', 2.8));

  // Hills, tree, shadows and meadow details
  parts.push(D('path', 'url(#' + id('hill-back') + ')', { d: 'M 0 306 C 74 276 146 280 214 304 C 286 330 366 300 480 282 L 480 400 L 0 400 Z' }));
  parts.push(O('path', '#b0713f', { d: 'M 46 346 C 45 324 44 308 46 294 L 62 294 C 64 310 63 326 62 346 Z' }, 3.4));
  parts.push(O('circle', '#4cc78a', { cx: 54, cy: 272, r: 31 }, 3.6));
  parts.push(O('circle', '#39b47a', { cx: 30, cy: 292, r: 20 }, 3.4));
  parts.push(O('circle', '#66d69d', { cx: 80, cy: 290, r: 21 }, 3.4));
  parts.push(P('M 36 258 q 8 -10 18 -10', '#b9f2cf', 4));
  parts.push(D('circle', '#ff9cc2', { cx: 62, cy: 262, r: 3.2 }));
  parts.push(D('circle', '#ffe066', { cx: 44, cy: 284, r: 3 }));
  parts.push(D('circle', '#ff9cc2', { cx: 74, cy: 282, r: 3 }));
  parts.push(D('path', 'url(#' + id('hill-front') + ')', { d: 'M 0 344 C 84 318 170 330 242 352 C 318 376 398 344 480 336 L 480 400 L 0 400 Z' }));
  parts.push(D('ellipse', '#3f9e5d', { cx: 212, cy: 358, rx: 62, ry: 11, opacity: '0.3' }));
  parts.push(D('ellipse', '#3f9e5d', { cx: 386, cy: 338, rx: 44, ry: 8, opacity: '0.22' }));

  const flower = (x, y, petal, s) => {
    const h = 18 * s;
    parts.push(P('M ' + x + ' ' + y + ' q 2 ' + f1(-h * 0.5) + ' -1 ' + f1(-h), '#2f9e57', 3.2 * Math.max(0.8, s)));
    parts.push(D('ellipse', '#49b86c', { cx: f1(x + 5 * s), cy: f1(y - h * 0.45), rx: f1(6 * s), ry: f1(2.8 * s), transform: 'rotate(-28 ' + f1(x + 5 * s) + ' ' + f1(y - h * 0.45) + ')' }));
    const fy = y - h;
    for (let i = 0; i < 5; i++) {
      const a = (Math.PI * 2 * i) / 5 - Math.PI / 2;
      parts.push(O('circle', petal, { cx: f1(x + Math.cos(a) * 6 * s), cy: f1(fy + Math.sin(a) * 6 * s), r: f1(4.4 * s) }, 1.8));
    }
    parts.push(O('circle', '#ffd34d', { cx: x, cy: f1(fy), r: f1(3.6 * s) }, 1.8));
  };
  flower(122, 384, '#ffffff', 1);
  flower(296, 390, '#ffc4dc', 0.95);
  flower(444, 380, '#ffffff', 1);
  parts.push(P('M 148 382 q 4 -10 9 -13', '#2f9e57', 3.4));
  parts.push(P('M 340 384 q 5 -9 10 -11', '#2f9e57', 3.4));
  parts.push(P('M 256 390 q -3 -8 -8 -10', '#2f9e57', 3.2));
  parts.push(G('translate(346 306) rotate(14)', [
    O('ellipse', '#ffa9cc', { cx: -7, cy: -3, rx: 8, ry: 10 }, 2.2),
    O('ellipse', '#ffa9cc', { cx: 7, cy: -3, rx: 8, ry: 10 }, 2.2),
    O('ellipse', '#ffd0e4', { cx: -6, cy: 7, rx: 6, ry: 7 }, 2),
    O('ellipse', '#ffd0e4', { cx: 6, cy: 7, rx: 6, ry: 7 }, 2),
    P('M 0 -10 L 0 10', INK, 3),
    P('M -2 -12 Q -8 -18 -11 -16', INK, 2),
    P('M 2 -12 Q 8 -18 11 -16', INK, 2),
    D('circle', '#ffffff', { cx: -9, cy: -5, r: 2 }),
    D('circle', '#ffffff', { cx: 9, cy: -5, r: 2 })
  ]));
  parts.push(D('path', star4(238, 122, 9), '#fff3b0'));
  parts.push(D('path', star4(118, 124, 6), '#ffffff', { opacity: '0.9' }));
  parts.push(D('circle', '#ffd0e4', { cx: 450, cy: 196, r: 4 }));
  parts.push(D('circle', '#fff3b0', { cx: 150, cy: 170, r: 3.5 }));

  // Cartoon kid: big head, tiny body, waving pose. Follows the customizer options.
  const skin = pick(SKIN_TONES, ch.skin).hex;
  const hairHex = pick(HAIR_COLORS, ch.hairColor).hex;
  const cloth = pick(CLOTHING_COLORS, ch.clothing).hex;
  const clothDark = shade(cloth, -0.24);
  const clothLight = shade(cloth, 0.42);
  const hairLight = shade(hairHex, 0.45);
  const skinLine = '#c98b6b';
  const shorts = '#4a6fb5';
  const scarf = ch.hair === 'headscarf';
  const kid = [];

  // balloon string from the waving hand (behind the arm)
  kid.push(P('M 102 -190 C 116 -204 114 -232 124 -260', INK, 2.4));

  const shoe = (cx, cy, rot) => G('translate(' + cx + ' ' + cy + ') rotate(' + rot + ')', [
    O('path', '#8a4fd3', { d: 'M -23 -12 C -23 -24 -9 -28 2 -26 C 14 -24 25 -14 26 -3 C 27 6 17 9 2 9 C -13 9 -23 3 -23 -12 Z' }, 3.4),
    O('path', '#ffffff', { d: 'M -23 -2 C -9 3 11 3 26 -2 C 27 5 17 10 2 10 C -13 10 -23 6 -23 -2 Z' }, 3),
    P('M -8 -17 q 8 -3 14 0', '#e9dcff', 2.4),
    P('M -5 -11 q 8 -3 14 0', '#e9dcff', 2.4),
    D('ellipse', '#ffffff', { cx: 12, cy: -18, rx: 4.5, ry: 2.4, opacity: '0.65' })
  ]);
  kid.push(shoe(-30, 4, 0));
  kid.push(shoe(32, -1, -10));
  kid.push(...limb('M -25 -34 C -27 -24 -27 -16 -26 -8', 22, 15, skin));
  kid.push(...limb('M 21 -34 C 26 -24 29 -16 31 -8', 22, 15, skin));

  // left arm relaxed (viewer left) with open hand
  kid.push(...limb('M -38 -114 Q -54 -106 -62 -90', 27, 17, cloth));
  kid.push(...limb('M -64 -86 Q -70 -76 -74 -66', 20, 13, skin));
  kid.push(O('ellipse', skin, { cx: -76, cy: -56, rx: 10.5, ry: 11 }, 3));
  kid.push(O('ellipse', skin, { cx: -66, cy: -57, rx: 4.5, ry: 5.5, transform: 'rotate(-25 -66 -57)' }, 2.6));
  kid.push(P('M -80 -52 q 1 4 0 7', skinLine, 2.4));
  kid.push(P('M -75 -51 q 1 4 0 7', skinLine, 2.4));

  // right arm raised and waving (viewer right), clear of the braids and face
  kid.push(...limb('M 38 -114 Q 56 -120 68 -136', 27, 17, cloth));
  kid.push(...limb('M 71 -140 Q 82 -156 92 -172', 20, 13, skin));
  kid.push(O('ellipse', skin, { cx: 97, cy: -184, rx: 11, ry: 12, transform: 'rotate(20 97 -184)' }, 3));
  kid.push(O('ellipse', skin, { cx: 86, cy: -183, rx: 4.5, ry: 6, transform: 'rotate(-28 86 -183)' }, 2.6));
  kid.push(P('M 101 -193 q 1 4 0 7', skinLine, 2.4));
  kid.push(P('M 105 -189 q 1 4 0 7', skinLine, 2.4));
  kid.push(P('M 118 -210 q 10 6 8 18', INK, 3.2, { opacity: '0.85' }));
  kid.push(P('M 122 -194 q 6 5 4 11', INK, 2.8, { opacity: '0.7' }));

  // neck, shorts and t-shirt
  kid.push(O('rect', skin, { x: -11, y: -146, width: 22, height: 28, rx: 11 }, 3));
  kid.push(O('path', shorts, { d: 'M -45 -59 C -48 -46 -47 -34 -41 -28 C -22 -24 22 -24 41 -28 C 47 -34 48 -46 45 -59 C 24 -64 -24 -64 -45 -59 Z' }, 3.4));
  kid.push(P('M 0 -58 L 0 -36', shade(shorts, -0.25), 2.6));
  kid.push(O('path', cloth, { d: 'M -38 -118 C -50 -104 -52 -80 -46 -56 C -30 -46 30 -46 46 -56 C 52 -80 50 -104 38 -118 C 22 -128 -22 -128 -38 -118 Z' }, 3.6));
  kid.push(D('ellipse', clothLight, { cx: -24, cy: -94, rx: 8, ry: 20, opacity: '0.4', transform: 'rotate(8 -24 -94)' }));
  kid.push(P('M -30 -59 Q 0 -52 30 -59', clothDark, 3));
  kid.push(O('path', '#fff7dd', { d: starPath(14, -88, 11, 5.2) }, 2.4));

  // head group, tilted a little for a playful look
  const head = [];
  if (ch.hair === 'long') {
    head.push(O('path', hairHex, { d: 'M -64 -4 C -80 24 -80 58 -64 78 C -50 62 -52 26 -50 4 Z' }, 3.4));
    head.push(O('path', hairHex, { d: 'M 64 -4 C 80 24 80 58 64 78 C 50 62 52 26 50 4 Z' }, 3.4));
  }
  if (ch.hair === 'braids') {
    const braid = (dir) => {
      const b = [];
      [[54, 30, 12.5], [59, 45, 11.5], [63, 59, 10.5], [67, 72, 9]].forEach((p) => b.push(O('circle', hairHex, { cx: dir * p[0], cy: p[1], r: p[2] }, 3.2)));
      b.push(O('ellipse', '#ff8fbd', { cx: dir * 69, cy: 82, rx: 8, ry: 5.5 }, 2.6));
      return b;
    };
    head.push(...braid(-1));
    head.push(...braid(1));
  }
  if (!scarf) {
    head.push(O('circle', skin, { cx: -66, cy: 8, r: 12 }, 3.2));
    head.push(O('circle', skin, { cx: 66, cy: 8, r: 12 }, 3.2));
    head.push(P('M -69 5 q 4 4 0 9', skinLine, 2.4));
    head.push(P('M 69 5 q -4 4 0 9', skinLine, 2.4));
  }
  if (scarf) {
    head.push(O('path', cloth, { d: 'M -68 6 C -74 -34 -42 -68 0 -68 C 44 -68 74 -34 68 6 C 66 34 58 56 48 70 L -48 70 C -58 56 -66 34 -68 6 Z' }, 3.6));
    head.push(O('ellipse', skin, { cx: 0, cy: 8, rx: 46, ry: 47 }, 3.4));
    head.push(P('M -44 -38 q 14 10 30 12', clothDark, 2.8));
    head.push(O('path', cloth, { d: 'M 40 44 C 52 40 64 46 66 58 C 54 62 46 62 40 58 Z' }, 3));
    head.push(P('M 48 52 q 8 -2 12 2', clothDark, 2.4));
  } else {
    head.push(O('ellipse', skin, { cx: 0, cy: 0, rx: 64, ry: 58 }, 3.6));
  }
  const cap = 'M -66 -8 C -70 -48 -40 -72 0 -72 C 42 -72 70 -46 66 -6 C 56 -28 40 -38 22 -36 C 8 -34 -6 -20 -22 -22 C -40 -24 -54 -18 -66 -8 Z';
  if (ch.hair === 'short') {
    head.push(O('path', hairHex, { d: cap }, 3.6));
    head.push(O('path', hairHex, { d: 'M -6 -68 C 0 -86 22 -88 28 -76 C 16 -78 8 -72 8 -64 Z' }, 3.2));
    head.push(P('M -34 -52 q 12 -10 24 -10', hairLight, 4));
  } else if (ch.hair === 'curly') {
    [[-44, -24, 19], [-22, -46, 22], [4, -56, 23], [30, -46, 21], [50, -24, 18], [-34, -10, 13], [-10, -18, 14], [16, -18, 14], [40, -10, 12]].forEach((c) => head.push(O('circle', hairHex, { cx: c[0], cy: c[1], r: c[2] }, 3.4)));
    head.push(P('M -30 -44 q 10 -8 20 -8', hairLight, 4));
  } else if (ch.hair === 'long' || ch.hair === 'braids') {
    head.push(O('path', hairHex, { d: cap }, 3.6));
    head.push(P('M -34 -52 q 12 -10 24 -10', hairLight, 4));
  } else if (ch.hair === 'bun') {
    head.push(O('circle', hairHex, { cx: 6, cy: -78, r: 23 }, 3.6));
    head.push(O('path', hairHex, { d: cap }, 3.6));
    head.push(P('M -4 -92 q 8 -6 16 -2', hairLight, 4));
    head.push(D('ellipse', '#ff8fbd', { cx: 6, cy: -60, rx: 14, ry: 4.5 }));
  } else if (ch.hair === 'bald') {
    head.push(D('ellipse', '#ffffff', { cx: -24, cy: -34, rx: 14, ry: 6, opacity: '0.4', transform: 'rotate(-20 -24 -34)' }));
    head.push(P('M -36 -22 q 8 -9 18 -9', '#ffffff', 3.4, { opacity: '0.65' }));
  }

  head.push(D('ellipse', '#ff8fa3', { cx: -45, cy: 25, rx: 10, ry: 6.5, opacity: '0.6' }));
  head.push(D('ellipse', '#ff8fa3', { cx: 45, cy: 25, rx: 10, ry: 6.5, opacity: '0.6' }));
  head.push(...eye(-22, 8, 9.5, 12.5));
  head.push(...eye(22, 8, 9.5, 12.5));
  head.push(P('M -32 -10 Q -22 -17 -12 -10', INK, 3.2));
  head.push(P('M 12 -10 Q 22 -17 32 -10', INK, 3.2));
  if (ch.glasses) {
    head.push(D('circle', '#ffffff', { cx: -22, cy: 8, r: 18, opacity: '0.2' }));
    head.push(D('circle', '#ffffff', { cx: 22, cy: 8, r: 18, opacity: '0.2' }));
    head.push(O('circle', 'none', { cx: -22, cy: 8, r: 18 }, 3));
    head.push(O('circle', 'none', { cx: 22, cy: 8, r: 18 }, 3));
    head.push(P('M -4 6 Q 0 2 4 6', INK, 3));
    head.push(P('M -40 6 L -58 3', INK, 3));
    head.push(P('M 40 6 L 58 3', INK, 3));
  }
  head.push(P('M -3 19 Q 0 23 4 19', '#8a4a2f', 2.8));
  head.push(O('path', '#7a3535', { d: 'M -17 28 Q 0 33 17 28 Q 13 48 0 48 Q -13 48 -17 28 Z' }, 3));
  head.push(D('ellipse', '#ff8fa3', { cx: 0, cy: 43, rx: 8, ry: 4.5 }));
  [[-12, 22], [-7, 25], [9, 22], [14, 25]].forEach((p) => head.push(D('circle', shade(skin, -0.28), { cx: p[0], cy: p[1], r: 1.3, opacity: '0.55' })));
  kid.push(G('translate(0 -196) rotate(-5)', head));

  if (ch.sensor) {
    kid.push(G('translate(53 -122) rotate(30)', [
      D('ellipse', '#ffffff', { cx: 0, cy: 0, rx: 9, ry: 11, opacity: '0.9' }),
      O('rect', '#86e0b6', { x: -6, y: -7, width: 12, height: 14, rx: 4 }, 2.4),
      D('circle', '#ffffff', { cx: 0, cy: 0, r: 2.4 })
    ]));
  }
  if (ch.pump) {
    kid.push(P('M 20 -54 C 8 -64 -2 -60 -8 -70', INK, 2.2));
    kid.push(P('M 20 -54 C 8 -64 -2 -60 -8 -70', '#bfe3f7', 1.1));
    kid.push(O('rect', '#8a94a6', { x: 16, y: -52, width: 26, height: 18, rx: 6 }, 2.8));
    kid.push(D('rect', '#bfe3f7', { x: 21, y: -48, width: 11, height: 7, rx: 2 }));
    kid.push(D('circle', '#ffffff', { cx: 36, cy: -43, r: 2 }));
  }
  parts.push(G('translate(206 348)', kid));

  // Balloons: one tied to the waving hand, one floating free
  parts.push(P('M 272 86 q -5 8 2 13 q 6 5 0 11', INK, 2.2));
  parts.push(O('ellipse', 'url(#' + id('balloon-pink') + ')', { cx: 330, cy: 54, rx: 22, ry: 26 }, 3.2));
  parts.push(O('polygon', '#ff6b9d', { points: '326,79 334,79 330,88' }, 2.8));
  parts.push(P('M 318 52 q 2 -12 10 -16', '#ffffff', 5, { opacity: '0.75' }));
  parts.push(D('circle', '#ffffff', { cx: 336, cy: 40, r: 3, opacity: '0.55' }));
  parts.push(O('ellipse', 'url(#' + id('balloon-yellow') + ')', { cx: 272, cy: 66, rx: 15, ry: 18 }, 2.8));
  parts.push(O('polygon', '#ffbf3c', { points: '269,83 275,83 272,90' }, 2.4));
  parts.push(P('M 264 64 q 2 -8 7 -11', '#ffffff', 3.6, { opacity: '0.8' }));

  // Wobbly: squishy blue cloud buddy with a wave and a curl
  parts.push(G('translate(386 212) rotate(3)', [
    O('ellipse', '#6fb9e6', { cx: -26, cy: 60, rx: 17, ry: 10 }, 3.2),
    O('ellipse', '#6fb9e6', { cx: 26, cy: 60, rx: 17, ry: 10 }, 3.2),
    ...limb('M -52 10 Q -66 16 -76 26', 18, 11, '#9fdcf7'),
    O('circle', '#c9f0ff', { cx: -82, cy: 30, r: 9 }, 3),
    ...limb('M 52 2 Q 68 -6 78 -20', 18, 11, '#9fdcf7'),
    O('circle', '#c9f0ff', { cx: 84, cy: -26, r: 10 }, 3),
    O('ellipse', '#c9f0ff', { cx: 74, cy: -25, rx: 4.2, ry: 5.6, transform: 'rotate(-30 74 -25)' }, 2.4),
    P('M 97 -40 q 7 3 8 11', INK, 3, { opacity: '0.85' }),
    P('M 102 -28 q 5 4 4 9', INK, 2.6, { opacity: '0.7' }),
    O('path', 'url(#' + id('wob') + ')', { d: 'M 0 -56 C 18 -58 34 -48 42 -34 C 58 -30 66 -14 64 4 C 64 34 36 58 0 60 C -36 58 -64 34 -64 4 C -66 -14 -58 -30 -42 -34 C -34 -48 -18 -58 0 -56 Z' }, 3.6),
    P('M -4 -56 C -6 -70 12 -74 16 -62 C 18 -54 10 -52 7 -57', INK, 3.4),
    P('M -38 -18 C -40 -32 -28 -42 -14 -44', '#ffffff', 6, { opacity: '0.8' }),
    D('circle', '#ffffff', { cx: -44, cy: 2, r: 4, opacity: '0.7' }),
    ...eye(-22, 2, 8.5, 11),
    ...eye(22, 2, 8.5, 11),
    D('ellipse', '#ff8fa3', { cx: -42, cy: 20, rx: 9, ry: 5.5, opacity: '0.65' }),
    D('ellipse', '#ff8fa3', { cx: 42, cy: 20, rx: 9, ry: 5.5, opacity: '0.65' }),
    O('path', '#6d3b4a', { d: 'M -14 20 Q 0 24 14 20 Q 11 38 0 38 Q -11 38 -14 20 Z' }, 2.8),
    D('ellipse', '#ff8fa3', { cx: 0, cy: 33, rx: 6.5, ry: 3.6 })
  ]));

  // Sparky: chunky little star pal waving back at the kid
  parts.push(G('translate(74 146) rotate(-8) scale(0.88)', [
    O('ellipse', '#f5a623', { cx: -14, cy: 44, rx: 10, ry: 6.5 }, 3),
    O('ellipse', '#f5a623', { cx: 14, cy: 44, rx: 10, ry: 6.5 }, 3),
    ...limb('M -32 10 Q -46 14 -54 22', 12, 7, '#ffd65c'),
    O('circle', '#ffd65c', { cx: -58, cy: 24, r: 6 }, 2.6),
    ...limb('M 32 8 Q 46 2 54 -8', 12, 7, '#ffd65c'),
    O('circle', '#ffd65c', { cx: 58, cy: -12, r: 6.5 }, 2.6),
    P('M 66 -20 q 6 2 7 9', INK, 2.8, { opacity: '0.85' }),
    O('path', 'url(#' + id('spark') + ')', { d: starPath(0, 0, 43, 24) }, 3.8),
    P('M -20 -18 Q -12 -26 -2 -28', '#fff6c9', 4.5, { opacity: '0.85' }),
    ...eye(-12, 0, 6.2, 8.4),
    ...eye(12, 0, 6.2, 8.4),
    D('ellipse', '#ff8fa3', { cx: -23, cy: 10, rx: 7, ry: 4.5, opacity: '0.6' }),
    D('ellipse', '#ff8fa3', { cx: 23, cy: 10, rx: 7, ry: 4.5, opacity: '0.6' }),
    O('path', '#7a3535', { d: 'M -9 11 Q 0 15 9 11 Q 7 25 0 25 Q -7 25 -9 11 Z' }, 2.4),
    D('ellipse', '#ff8fa3', { cx: 0, cy: 21, rx: 4.4, ry: 2.4 })
  ]));

  // Twinkles around the friends
  parts.push(D('path', star4(304, 124, 8), '#ffffff', { opacity: '0.95' }));
  parts.push(D('path', star4(342, 150, 7), '#fff3b0'));
  parts.push(D('path', star4(452, 156, 6), '#ffffff', { opacity: '0.9' }));
  parts.push(D('path', star4(42, 110, 6), '#fff3b0'));
  parts.push(D('circle', '#ffffff', { cx: 136, cy: 128, r: 3.5, opacity: '0.9' }));
  parts.push(D('circle', '#ffd0e4', { cx: 286, cy: 172, r: 4 }));
  parts.push(D('circle', '#ffffff', { cx: 446, cy: 260, r: 3.5, opacity: '0.9' }));
  return svgEl('svg', {
    viewBox: '0 0 480 400',
    class: 'art art-color hero-illustration' + (className ? ' ' + className : ''),
    role: 'img',
    'aria-label': label
  }, [defs, ...parts]);
}
