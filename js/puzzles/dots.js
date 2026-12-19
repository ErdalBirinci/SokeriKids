// Connect the dots: closed shapes resampled to equally spaced numbered dots (Western digits).
const TAU = Math.PI * 2;

function starPoints() {
  const pts = [];
  const cx = 150, cy = 160, outer = 116, inner = 48;
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  return pts;
}

function heartPoints() {
  const pts = [];
  const steps = 90;
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * TAU;
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    pts.push([150 + x * 6.1, 142 + y * 6.1]);
  }
  return pts;
}

function cloudPoints() {
  return [
    [70, 192], [50, 170], [60, 140], [88, 128], [96, 100], [130, 82], [166, 90], [184, 112],
    [214, 116], [234, 142], [228, 172], [200, 194], [160, 200], [120, 198]
  ];
}

function housePoints() {
  return [[70, 72], [150, 34], [230, 72], [230, 252], [172, 252], [172, 184], [128, 184], [128, 252], [70, 252]];
}

function sunPoints() {
  const pts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * TAU;
    pts.push([150 + Math.cos(a) * 112, 152 + Math.sin(a) * 112]);
  }
  return pts;
}

export const DOTS_SHAPES = ['star', 'heart', 'cloud', 'house', 'sun'];
export const DOTS_COUNTS = { '3-5': 10, '6-8': 20, '9-12': 40 };

export function shapePoints(shape) {
  if (shape === 'star') return starPoints();
  if (shape === 'heart') return heartPoints();
  if (shape === 'cloud') return cloudPoints();
  if (shape === 'house') return housePoints();
  if (shape === 'sun') return sunPoints();
  throw new Error('Unknown dots shape: ' + shape);
}

// Resample a closed polyline to `count` points at equal arc length along the perimeter.
export function resampleClosed(points, count) {
  if (!Array.isArray(points) || points.length < 3) throw new Error('At least 3 points are required');
  if (!Number.isInteger(count) || count < 3) throw new Error('count must be at least 3');
  const pts = points.map(([x, y]) => ({ x, y }));
  const n = pts.length;
  const segs = [];
  let total = 0;
  for (let i = 0; i < n; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % n];
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    segs.push({ a, b, len });
    total += len;
  }
  const step = total / count;
  const out = [];
  let segIndex = 0;
  let segStart = 0;
  for (let k = 0; k < count; k++) {
    const target = k * step;
    while (segIndex < segs.length - 1 && segStart + segs[segIndex].len < target) {
      segStart += segs[segIndex].len;
      segIndex += 1;
    }
    const seg = segs[segIndex];
    const t = seg.len === 0 ? 0 : Math.min(1, Math.max(0, (target - segStart) / seg.len));
    out.push({ x: Number((seg.a.x + (seg.b.x - seg.a.x) * t).toFixed(2)), y: Number((seg.a.y + (seg.b.y - seg.a.y) * t).toFixed(2)) });
  }
  return out;
}

export function generateDots({ shape, count }) {
  if (!DOTS_SHAPES.includes(shape)) throw new Error('Unknown dots shape: ' + shape);
  if (!Number.isInteger(count) || count < 3 || count > 60) throw new Error('count must be 3..60');
  const pts = resampleClosed(shapePoints(shape), count);
  return { shape, count, points: pts.map((p, i) => ({ index: i + 1, x: p.x, y: p.y })) };
}

export function polygonLength(points) {
  let total = 0;
  for (let i = 0; i < points.length; i++) {
    const a = points[i];
    const b = points[(i + 1) % points.length];
    total += Math.hypot(b.x - a.x, b.y - a.y);
  }
  return total;
}
