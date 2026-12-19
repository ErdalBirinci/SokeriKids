// Scene compositions (viewBox 0 0 400 300) built from the shared art kit.
// Each scene is available in line mode (coloring) and color mode.
import { svgRoot, shape } from './svg.js';
import { buildChild, buildGrownup, DEFAULT_CHARACTER } from './child.js';
import { buildWobbly } from './wobbly.js';
import { buildSparky } from './sparky.js';
import { buildProp } from './props.js';

export const SCENE_NAMES = [
  'hello', 'gear', 'wobblyHello', 'park', 'night', 'school', 'team', 'birthday',
  'wobblyVisit', 'tellGrownup', 'rest', 'wobblyBye', 'proud', 'friends',
  'sparkyQuestions', 'playTogether', 'cover', 'coverB'
];
export const COLORING_SCENES = ['hello', 'gear', 'wobblyHello', 'park', 'night', 'school', 'team', 'birthday'];
export const COLORING_EXPRESSIONS = { hello: 'happy', gear: 'happy', wobblyHello: 'happy', park: 'excited', night: 'sleepy', school: 'happy', team: 'proud', birthday: 'excited' };

export function sceneSvg(name, options = {}) {
  if (!SCENE_NAMES.includes(name)) throw new Error('Unknown scene: ' + name);
  const { mode = 'color', detail = 1, character = DEFAULT_CHARACTER, expression = null, idPrefix = 'scene', label = '' } = options;
  const expr = expression || COLORING_EXPRESSIONS[name] || character.expression || 'happy';
  const parts = [];
  const S = (tag, region, fill, attrs) => shape(tag, attrs, [], { mode, region: idPrefix + '-' + region, fill });
  const kidAt = (bx, feet, s, extra = {}) => buildChild({
    ...character, mode, detail, expression: extra.expression || expr, ...extra,
    idPrefix: idPrefix + '-k' + Math.round(bx), x: bx - 100 * s, y: feet - 296 * s, scale: s
  });
  const friendAt = (bx, feet, s, extra = {}) => buildChild({
    ...DEFAULT_CHARACTER, skin: 2, hair: 'curly', hairColor: 1, clothing: 5, glasses: false, sensor: false, pump: false,
    mode, detail, expression: 'happy', ...extra, idPrefix: idPrefix + '-f' + Math.round(bx), x: bx - 100 * s, y: feet - 296 * s, scale: s
  });
  const adultAt = (bx, feet, s, extra = {}) => {
    const sg = s * 1.1;
    return buildGrownup({
      skin: 3, hair: 'bun', hairColor: 1, clothing: 4, glasses: false, expression: 'happy', ...extra,
      mode, detail, idPrefix: idPrefix + '-a' + Math.round(bx), x: bx - 100 * sg, y: feet - 296 * sg, scale: s
    });
  };
  const wob = (cx, cy, s, wexpr = 'happy') => buildWobbly({ expression: wexpr, mode, detail, idPrefix: idPrefix + '-w', x: cx - 110 * s, y: cy - 100 * s, scale: s });
  const spark = (cx, cy, s) => buildSparky({ mode, detail, idPrefix: idPrefix + '-s', x: cx - 80 * s, y: cy - 86 * s, scale: s });
  const prop = (pname, cx, cy, s, color = null) => buildProp(pname, { mode, detail, idPrefix: idPrefix + '-p-' + pname + '-' + Math.round(cx) + '-' + Math.round(cy), x: cx, y: cy, scale: s, color });
  const outdoor = () => {
    parts.push(S('rect', 'sky', '#e8f4fb', { x: 0, y: 0, width: 400, height: 300 }));
    parts.push(S('rect', 'ground', '#cdeccd', { x: 0, y: 232, width: 400, height: 68 }));
  };
  const indoor = () => {
    parts.push(S('rect', 'wall', '#fdf1e3', { x: 0, y: 0, width: 400, height: 300 }));
    parts.push(S('rect', 'floor', '#f3dcc0', { x: 0, y: 224, width: 400, height: 76 }));
  };
  const nightSky = () => {
    parts.push(S('rect', 'sky', '#31406e', { x: 0, y: 0, width: 400, height: 300 }));
    parts.push(S('rect', 'ground', '#3f5288', { x: 0, y: 232, width: 400, height: 68 }));
  };
  const bubble = (bname, cx, cy, w, h) => {
    parts.push(S('rect', bname, '#ffffff', { x: cx - w / 2, y: cy - h / 2, width: w, height: h, rx: 15 }));
    parts.push(S('path', bname + '-tail', '#ffffff', { d: 'M ' + (cx - 10) + ' ' + (cy + h / 2 - 2) + ' L ' + (cx + 12) + ' ' + (cy + h / 2 - 2) + ' L ' + (cx + 2) + ' ' + (cy + h / 2 + 10) + ' Z' }));
  };

  switch (name) {
    case 'hello':
      outdoor();
      parts.push(prop('sun', 58, 52, 0.85), prop('cloud', 302, 50, 0.85));
      parts.push(kidAt(196, 270, 0.74), spark(322, 86, 0.56));
      break;
    case 'gear':
      outdoor();
      parts.push(prop('sun', 52, 46, 0.7));
      parts.push(prop('pen', 84, 74, 0.64), prop('pump', 162, 72, 0.58), prop('sensor', 240, 74, 0.6), prop('meter', 318, 72, 0.58));
      parts.push(kidAt(200, 272, 0.7));
      break;
    case 'wobblyHello':
      outdoor();
      parts.push(prop('sun', 346, 50, 0.7), prop('star', 56, 66, 0.4));
      parts.push(wob(148, 142, 1.0, 'happy'), kidAt(312, 272, 0.62), spark(360, 128, 0.42));
      break;
    case 'park':
      outdoor();
      parts.push(prop('sun', 58, 52, 0.85), prop('cloud', 305, 50, 0.85), prop('tree', 62, 220, 1.0), prop('slide', 336, 238, 0.95));
      parts.push(kidAt(196, 270, 0.72), spark(332, 92, 0.46), prop('ball', 298, 252, 0.48));
      break;
    case 'night':
      nightSky();
      parts.push(prop('moon', 338, 58, 0.95), prop('star', 74, 54, 0.4), prop('star', 160, 42, 0.32), prop('star', 250, 72, 0.3));
      parts.push(prop('bed', 256, 238, 1.0), kidAt(96, 270, 0.68, { expression: expr || 'sleepy' }), spark(352, 112, 0.34));
      break;
    case 'school':
      outdoor();
      parts.push(prop('sun', 52, 48, 0.8), prop('cloud', 318, 46, 0.7), prop('school', 282, 218, 1.0), prop('tree', 88, 214, 0.85));
      parts.push(kidAt(160, 272, 0.68), prop('backpack', 92, 250, 0.42));
      break;
    case 'team':
      outdoor();
      parts.push(prop('sun', 52, 50, 0.8));
      parts.push(adultAt(84, 270, 0.86), adultAt(318, 270, 0.86, { skin: 5, hair: 'short', hairColor: 0, clothing: 6, glasses: true }));
      parts.push(kidAt(200, 272, 0.68, { expression: expr || 'proud' }), prop('heart', 200, 58, 0.48), spark(358, 76, 0.36));
      break;
    case 'birthday':
      outdoor();
      parts.push(prop('sun', 56, 50, 0.8), prop('cloud', 320, 48, 0.75));
      parts.push(prop('balloon', 78, 112, 0.8), prop('balloon', 130, 88, 0.62), prop('balloon', 346, 116, 0.72));
      parts.push(prop('table', 272, 238, 0.95), prop('cake', 272, 194, 0.78), kidAt(140, 272, 0.68), spark(354, 62, 0.34));
      break;
    case 'wobblyVisit':
      outdoor();
      parts.push(prop('sun', 58, 52, 0.8), prop('cloud', 312, 50, 0.8), prop('tree', 64, 220, 0.95));
      parts.push(kidAt(256, 270, 0.72), wob(104, 132, 0.86, 'wobbling'));
      break;
    case 'tellGrownup':
      outdoor();
      parts.push(prop('sun', 352, 48, 0.75), prop('tree', 56, 218, 0.9));
      parts.push(adultAt(118, 270, 0.88, { expression: 'calm' }), kidAt(254, 270, 0.7), wob(348, 104, 0.5, 'happy'));
      break;
    case 'rest':
      indoor();
      parts.push(prop('bed', 86, 236, 0.95), adultAt(314, 270, 0.84, { skin: 5, hair: 'short', hairColor: 0, clothing: 6 }));
      parts.push(kidAt(198, 270, 0.7), wob(62, 86, 0.52, 'happy'), prop('heart', 200, 56, 0.4));
      break;
    case 'wobblyBye':
      outdoor();
      parts.push(prop('sun', 56, 50, 0.8), prop('cloud', 312, 48, 0.8), prop('tree', 62, 218, 0.9));
      parts.push(wob(118, 104, 0.8, 'waving'), kidAt(264, 270, 0.72), spark(354, 82, 0.42));
      break;
    case 'proud':
      outdoor();
      parts.push(prop('sun', 56, 50, 0.8), prop('cloud', 310, 48, 0.8));
      parts.push(kidAt(196, 272, 0.74), spark(324, 86, 0.54), prop('heart', 84, 118, 0.42), prop('heart', 136, 74, 0.28));
      break;
    case 'friends':
      outdoor();
      parts.push(prop('sun', 350, 48, 0.7), prop('cloud', 64, 48, 0.7));
      parts.push(friendAt(70, 270, 0.58, { skin: 4, hair: 'braids', hairColor: 0, clothing: 2 }), kidAt(190, 272, 0.66), friendAt(318, 270, 0.54, { skin: 1, hair: 'curly', hairColor: 3, clothing: 6 }));
      parts.push(spark(358, 124, 0.38));
      break;
    case 'sparkyQuestions':
      indoor();
      parts.push(bubble('bubble-1', 292, 46, 116, 34), bubble('bubble-2', 92, 60, 92, 30));
      parts.push(kidAt(132, 270, 0.72), spark(302, 126, 0.86));
      break;
    case 'playTogether':
      outdoor();
      parts.push(prop('sun', 58, 52, 0.8), prop('cloud', 306, 48, 0.8), prop('tree', 62, 218, 0.9));
      parts.push(kidAt(168, 272, 0.7), spark(296, 126, 0.66), prop('ball', 338, 250, 0.5));
      break;
    case 'cover':
      outdoor();
      parts.push(prop('sun', 58, 50, 0.85), prop('cloud', 306, 48, 0.85), prop('tree', 62, 220, 0.9));
      parts.push(kidAt(154, 272, 0.76), wob(310, 134, 0.84, 'happy'), spark(56, 128, 0.4));
      break;
    case 'coverB':
      outdoor();
      parts.push(prop('sun', 58, 50, 0.85), prop('cloud', 308, 46, 0.85), prop('book', 74, 244, 0.56));
      parts.push(kidAt(174, 272, 0.74), spark(312, 116, 0.8), prop('heart', 348, 222, 0.34));
      break;
    default:
      throw new Error('Unknown scene: ' + name);
  }

  return svgRoot('0 0 400 300', {
    mode,
    class: 'scene scene-' + name,
    role: 'img',
    'aria-label': label || name,
    'data-scene': name
  }, parts);
}
