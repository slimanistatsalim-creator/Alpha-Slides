import {
  DrawInkPoint,
  DrawInkStroke,
  DrawToolMode,
  EquationElement,
  ShapeElement,
  ShapeKind,
} from './types';

export interface DrawPenPreset {
  id: string;
  label: string;
  tool: Exclude<DrawToolMode, 'select' | 'lasso' | 'eraser'>;
  color: string;
  width: number;
  opacity: number;
  rainbow?: boolean;
}

export const DEFAULT_DRAW_PENS: DrawPenPreset[] = [
  { id: 'pen_black', label: 'Black Pen', tool: 'pen', color: '#111827', width: 3.2, opacity: 0.96 },
  { id: 'pen_red', label: 'Red Pen', tool: 'pen', color: '#EF4444', width: 3.2, opacity: 0.96 },
  {
    id: 'pen_galaxy',
    label: 'Galaxy Pen',
    tool: 'pen',
    color: '#6366F1',
    width: 4.5,
    opacity: 0.95,
    rainbow: true,
  },
  { id: 'pencil_slate', label: 'Pencil', tool: 'pencil', color: '#475569', width: 2.5, opacity: 0.78 },
  {
    id: 'hl_yellow',
    label: 'Yellow Highlighter',
    tool: 'highlighter',
    color: '#FACC15',
    width: 16,
    opacity: 0.42,
  },
  {
    id: 'fountain_blue',
    label: 'Fountain Pen',
    tool: 'fountain',
    color: '#0B57D0',
    width: 4.8,
    opacity: 0.96,
  },
  { id: 'brush_green', label: 'Green Brush', tool: 'brush', color: '#10B981', width: 8, opacity: 0.85 },
];

export function snapPointWithRuler(
  origin: DrawInkPoint,
  current: DrawInkPoint,
  rulerAngleDeg: number
): DrawInkPoint {
  const rad = (rulerAngleDeg * Math.PI) / 180;
  const dx = current.x - origin.x;
  const dy = current.y - origin.y;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const proj = dx * cos + dy * sin;
  return {
    x: origin.x + proj * cos,
    y: origin.y + proj * sin,
  };
}

function pointToSegmentDistSq(p: DrawInkPoint, a: DrawInkPoint, b: DrawInkPoint): number {
  const l2 = (b.x - a.x) ** 2 + (b.y - a.y) ** 2;
  if (l2 === 0) return (p.x - a.x) ** 2 + (p.y - a.y) ** 2;
  let t = ((p.x - a.x) * (b.x - a.x) + (p.y - a.y) * (b.y - a.y)) / l2;
  t = Math.max(0, Math.min(1, t));
  const px = a.x + t * (b.x - a.x);
  const py = a.y + t * (b.y - a.y);
  return (p.x - px) ** 2 + (p.y - py) ** 2;
}

export function isPointNearStroke(
  pt: DrawInkPoint,
  stroke: DrawInkStroke,
  tolerance = 14
): boolean {
  const threshSq = (tolerance + stroke.width / 2) ** 2;
  const pts = stroke.points;
  if (pts.length === 0) return false;
  if (pts.length === 1) {
    return (pt.x - pts[0].x) ** 2 + (pt.y - pts[0].y) ** 2 <= threshSq;
  }
  for (let i = 0; i < pts.length - 1; i++) {
    if (pointToSegmentDistSq(pt, pts[i], pts[i + 1]) <= threshSq) {
      return true;
    }
  }
  return false;
}

function isPointInPolygon(pt: DrawInkPoint, poly: DrawInkPoint[]): boolean {
  if (poly.length < 3) return false;
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x;
    const yi = poly[i].y;
    const xj = poly[j].x;
    const yj = poly[j].y;
    const intersect =
      yi > pt.y !== yj > pt.y && pt.x < ((xj - xi) * (pt.y - yi)) / (yj - yi || 1e-6) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

export function filterStrokesByLasso(
  strokes: DrawInkStroke[],
  lassoPoints: DrawInkPoint[]
): string[] {
  if (lassoPoints.length < 3) return [];
  return strokes
    .filter((st) => st.points.some((p) => isPointInPolygon(p, lassoPoints)))
    .map((st) => st.id);
}

export function getStrokeBounds(points: DrawInkPoint[]): {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
  width: number;
  height: number;
} {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const p of points) {
    if (p.x < minX) minX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.x > maxX) maxX = p.x;
    if (p.y > maxY) maxY = p.y;
  }
  return {
    minX,
    minY,
    maxX,
    maxY,
    width: Math.max(24, maxX - minX),
    height: Math.max(24, maxY - minY),
  };
}

export function recognizeInkAsShape(
  stroke: DrawInkStroke,
  id: string,
  zIndex: number,
  fallbackAccent: string
): ShapeElement {
  const pts = stroke.points;
  const bounds = getStrokeBounds(pts);
  const first = pts[0] ?? { x: 0, y: 0 };
  const last = pts[pts.length - 1] ?? first;
  const startEndDist = Math.hypot(last.x - first.x, last.y - first.y);
  const diag = Math.hypot(bounds.width, bounds.height);

  // Measure path length
  let pathLen = 0;
  for (let i = 1; i < pts.length; i++) {
    pathLen += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  }

  let shapeKind: ShapeKind = 'rounded';
  const isOpenStraight = startEndDist > diag * 0.65 && pathLen < startEndDist * 1.38;

  if (isOpenStraight) {
    shapeKind = 'arrow_right';
  } else {
    // Check circularity vs rectangularity
    const cx = bounds.minX + bounds.width / 2;
    const cy = bounds.minY + bounds.height / 2;
    const rx = bounds.width / 2;
    const ry = bounds.height / 2;
    let radialErr = 0;
    let topHalfWidth = 0;
    let bottomHalfWidth = 0;
    let topCount = 0;
    let bottomCount = 0;

    for (const p of pts) {
      const nx = (p.x - cx) / Math.max(1, rx);
      const ny = (p.y - cy) / Math.max(1, ry);
      radialErr += Math.abs(Math.hypot(nx, ny) - 1);
      if (p.y < cy - bounds.height * 0.15) {
        topHalfWidth = Math.max(topHalfWidth, Math.abs(p.x - cx));
        topCount += 1;
      } else if (p.y > cy + bounds.height * 0.15) {
        bottomHalfWidth = Math.max(bottomHalfWidth, Math.abs(p.x - cx));
        bottomCount += 1;
      }
    }
    const meanRadialErr = radialErr / Math.max(1, pts.length);
    if (meanRadialErr < 0.19) {
      shapeKind = 'ellipse';
    } else if (topCount > 0 && bottomCount > 0 && topHalfWidth < bottomHalfWidth * 0.55) {
      shapeKind = 'triangle';
    } else {
      shapeKind = 'rect';
    }
  }

  return {
    id,
    type: 'shape',
    shapeKind,
    x: Math.round(bounds.minX),
    y: Math.round(bounds.minY),
    width: Math.round(Math.max(48, bounds.width)),
    height: Math.round(Math.max(36, bounds.height)),
    rotation: 0,
    opacity: 1,
    zIndex,
    fill: stroke.tool === 'highlighter' ? stroke.color : '#FFFFFF',
    stroke: stroke.color || fallbackAccent,
    strokeWidth: Math.max(2, Math.min(6, Math.round(stroke.width))),
    cornerRadius: shapeKind === 'rect' ? 4 : 12,
  };
}

export function recognizeInkAsEquation(
  strokes: DrawInkStroke[],
  id: string,
  zIndex: number,
  color: string,
  backgroundColor: string
): EquationElement {
  const allPts = strokes.flatMap((s) => s.points);
  const bounds =
    allPts.length > 0
      ? getStrokeBounds(allPts)
      : { minX: 200, minY: 160, maxX: 520, maxY: 250, width: 320, height: 90 };

  const latexGuesses = [
    'x^2 + y^2 = r^2',
    '\\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
    '\\int_{0}^{\\infty} e^{-x^2}\\,dx = \\frac{\\sqrt{\\pi}}{2}',
    '\\sum_{i=1}^{n} x_i = \\mu n',
  ];
  const guess = latexGuesses[Math.max(0, strokes.length - 1) % latexGuesses.length];

  return {
    id,
    type: 'equation',
    x: Math.round(bounds.minX),
    y: Math.round(bounds.minY),
    width: Math.round(Math.max(240, bounds.width)),
    height: Math.round(Math.max(76, bounds.height)),
    rotation: 0,
    opacity: 1,
    zIndex,
    latex: guess,
    fontSize: 24,
    color,
    backgroundColor,
  };
}

export function renderInkStrokeSvg(stroke: DrawInkStroke): string {
  if (stroke.points.length === 0) return '';
  const strokePaint = stroke.rainbow ? 'url(#alphaRainbowInkGrad)' : stroke.color;
  if (stroke.points.length === 1) {
    const p = stroke.points[0];
    const r = Math.max(1.5, stroke.width / 2);
    return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${r}" fill="${strokePaint}" fill-opacity="${stroke.opacity}" />`;
  }
  const ptsAttr = stroke.points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const dashAttr = stroke.tool === 'pencil' ? ' stroke-dasharray="1.5 1.2"' : '';
  return `<polyline fill="none" stroke="${strokePaint}" stroke-width="${stroke.width}" stroke-opacity="${stroke.opacity}" stroke-linecap="round" stroke-linejoin="round"${dashAttr} points="${ptsAttr}" />`;
}
