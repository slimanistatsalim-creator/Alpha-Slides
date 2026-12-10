import { ShapeElement } from './types';

function esc(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function buildShapeSvgInner(el: ShapeElement): string {
  const { width: w, height: h, fill, stroke, strokeWidth, cornerRadius, shapeKind } = el;
  const sw = strokeWidth ?? 0;
  let body = '';

  if (shapeKind === 'ellipse') {
    body = `<ellipse cx="${w / 2}" cy="${h / 2}" rx="${w / 2}" ry="${h / 2}" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${sw}"/>`;
  } else if (shapeKind === 'pill') {
    const rx = Math.min(w, h) / 2;
    body = `<rect x="0" y="0" width="${w}" height="${h}" rx="${rx}" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${sw}"/>`;
  } else if (shapeKind === 'triangle') {
    body = `<polygon points="${w / 2},0 ${w},${h} 0,${h}" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${sw}"/>`;
  } else if (shapeKind === 'diamond') {
    body = `<polygon points="${w / 2},0 ${w},${h / 2} ${w / 2},${h} 0,${h / 2}" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${sw}"/>`;
  } else if (shapeKind === 'line') {
    body = `<line x1="0" y1="${h / 2}" x2="${w}" y2="${h / 2}" stroke="${esc(stroke !== 'transparent' ? stroke : fill)}" stroke-width="${Math.max(2, sw)}"/>`;
  } else if (shapeKind === 'arrow_right') {
    const shaftH = h * 0.44;
    const y1 = (h - shaftH) / 2;
    const headX = w * 0.65;
    body = `<polygon points="0,${y1} ${headX},${y1} ${headX},0 ${w},${h / 2} ${headX},${h} ${headX},${y1 + shaftH} 0,${y1 + shaftH}" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${sw}"/>`;
  } else if (shapeKind === 'arrow_up') {
    const shaftW = w * 0.44;
    const x1 = (w - shaftW) / 2;
    const headY = h * 0.35;
    body = `<polygon points="${w / 2},0 ${w},${headY} ${x1 + shaftW},${headY} ${x1 + shaftW},${h} ${x1},${h} ${x1},${headY} 0,${headY}" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${sw}"/>`;
  } else if (shapeKind === 'arrow_down') {
    const shaftW = w * 0.44;
    const x1 = (w - shaftW) / 2;
    const headY = h * 0.65;
    body = `<polygon points="${x1},0 ${x1 + shaftW},0 ${x1 + shaftW},${headY} ${w},${headY} ${w / 2},${h} 0,${headY} ${x1},${headY}" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${sw}"/>`;
  } else if (shapeKind === 'double_arrow') {
    const shaftH = h * 0.44;
    const y1 = (h - shaftH) / 2;
    const headL = w * 0.25;
    const headR = w * 0.75;
    body = `<polygon points="0,${h / 2} ${headL},0 ${headL},${y1} ${headR},${y1} ${headR},0 ${w},${h / 2} ${headR},${h} ${headR},${y1 + shaftH} ${headL},${y1 + shaftH} ${headL},${h}" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${sw}"/>`;
  } else if (shapeKind === 'pentagon' || shapeKind === 'chevron_right') {
    const tip = Math.min(w * 0.22, 34);
    body = `<polygon points="0,0 ${w - tip},0 ${w},${h / 2} ${w - tip},${h} 0,${h} ${tip * 0.72},${h / 2}" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${sw}"/>`;
  } else if (shapeKind === 'hexagon') {
    const dx = Math.min(w * 0.2, 36);
    body = `<polygon points="${dx},0 ${w - dx},0 ${w},${h / 2} ${w - dx},${h} ${dx},${h} 0,${h / 2}" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${sw}"/>`;
  } else if (shapeKind === 'octagon') {
    const dx = w * 0.28;
    const dy = h * 0.28;
    body = `<polygon points="${dx},0 ${w - dx},0 ${w},${dy} ${w},${h - dy} ${w - dx},${h} ${dx},${h} 0,${h - dy} 0,${dy}" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${sw}"/>`;
  } else if (shapeKind === 'parallelogram') {
    const slant = w * 0.18;
    body = `<polygon points="${slant},0 ${w},0 ${w - slant},${h} 0,${h}" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${sw}"/>`;
  } else if (shapeKind === 'trapezoid') {
    const inset = w * 0.18;
    body = `<polygon points="${inset},0 ${w - inset},0 ${w},${h} 0,${h}" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${sw}"/>`;
  } else if (shapeKind === 'cross') {
    const x1 = w * 0.34;
    const x2 = w * 0.66;
    const y1 = h * 0.34;
    const y2 = h * 0.66;
    body = `<polygon points="${x1},0 ${x2},0 ${x2},${y1} ${w},${y1} ${w},${y2} ${x2},${y2} ${x2},${h} ${x1},${h} ${x1},${y2} 0,${y2} 0,${y1} ${x1},${y1}" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${sw}"/>`;
  } else if (shapeKind === 'heart') {
    const d = `M ${w / 2} ${h * 0.92} C ${w * 0.12} ${h * 0.68} 0 ${h * 0.42} 0 ${h * 0.26} C 0 ${h * 0.08} ${w * 0.16} 0 ${w * 0.31} 0 C ${w * 0.42} 0 ${w * 0.48} ${h * 0.08} ${w / 2} ${h * 0.18} C ${w * 0.52} ${h * 0.08} ${w * 0.58} 0 ${w * 0.69} 0 C ${w * 0.84} 0 ${w} ${h * 0.08} ${w} ${h * 0.26} C ${w} ${h * 0.42} ${w * 0.88} ${h * 0.68} ${w / 2} ${h * 0.92} Z`;
    body = `<path d="${d}" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${sw}"/>`;
  } else if (shapeKind === 'cloud') {
    const d = `M ${w * 0.24} ${h * 0.84} H ${w * 0.78} C ${w * 0.92} ${h * 0.84} ${w} ${h * 0.72} ${w} ${h * 0.58} C ${w} ${h * 0.45} ${w * 0.9} ${h * 0.35} ${w * 0.78} ${h * 0.34} C ${w * 0.74} ${h * 0.14} ${w * 0.58} 0 ${w * 0.42} ${h * 0.04} C ${w * 0.29} ${h * 0.07} ${w * 0.2} ${h * 0.19} ${w * 0.19} ${h * 0.33} C ${w * 0.08} ${h * 0.36} 0 ${h * 0.47} 0 ${h * 0.6} C 0 ${h * 0.74} ${w * 0.1} ${h * 0.84} ${w * 0.24} ${h * 0.84} Z`;
    body = `<path d="${d}" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${sw}"/>`;
  } else if (shapeKind === 'cylinder') {
    const ry = Math.min(18, h * 0.16);
    body = `<path d="M 0 ${ry} A ${w / 2} ${ry} 0 0 1 ${w} ${ry} L ${w} ${h - ry} A ${w / 2} ${ry} 0 0 1 0 ${h - ry} Z" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${sw}"/><ellipse cx="${w / 2}" cy="${ry}" rx="${w / 2}" ry="${ry}" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${sw}" opacity="0.88"/>`;
  } else if (shapeKind === 'callout') {
    const r = Math.max(8, Math.min(cornerRadius || 10, 20));
    const tailH = Math.min(20, h * 0.24);
    const bodyH = h - tailH;
    const d = `M ${r} 0 H ${w - r} Q ${w} 0 ${w} ${r} V ${bodyH - r} Q ${w} ${bodyH} ${w - r} ${bodyH} H ${w * 0.42} L ${w * 0.24} ${h} L ${w * 0.27} ${bodyH} H ${r} Q 0 ${bodyH} 0 ${bodyH - r} V ${r} Q 0 0 ${r} 0 Z`;
    body = `<path d="${d}" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${sw}"/>`;
  } else if (shapeKind === 'star' || shapeKind === 'badge_star') {
    const pts: string[] = [];
    const cx = w / 2;
    const cy = h / 2;
    const outerR = Math.min(w, h) / 2;
    const pointsCount = shapeKind === 'badge_star' ? 8 : 5;
    const innerR = outerR * (shapeKind === 'badge_star' ? 0.68 : 0.42);
    for (let i = 0; i < pointsCount * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = -Math.PI / 2 + (i * Math.PI) / pointsCount;
      pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
    }
    body = `<polygon points="${pts.join(' ')}" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${sw}"/>`;
  } else {
    const rx = shapeKind === 'rounded' ? Math.max(8, cornerRadius) : cornerRadius;
    body = `<rect x="0" y="0" width="${w}" height="${h}" rx="${rx}" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${sw}"/>`;
  }

  if (el.label) {
    const labelY = shapeKind === 'callout' ? (h * 0.76) / 2 + 5 : h / 2 + 5;
    body += `<text x="${w / 2}" y="${labelY}" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="${el.labelSize ?? 14}" font-weight="600" fill="${esc(el.labelColor ?? '#ffffff')}">${esc(el.label)}</text>`;
  }
  return body;
}
