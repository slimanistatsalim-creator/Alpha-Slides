import { createSeededRng } from './huashuArtEngine';
import { Presentation, Slide, ThemeSpec } from './types';

// Inspired by https://github.com/cloveric/claude-drawing-skill
// Zero-API procedural illustration engine with 8 iconic tactile mediums,
// staged stroke-by-stroke draw-on animation, brush/paper audio foley,
// and direct Presentation theme & illustrated slide generation.

export type DrawingStyleId =
  | 'none'
  | 'ink_wash'
  | 'watercolor'
  | 'stained_glass'
  | 'roman_mosaic'
  | 'art_deco'
  | 'shadow_puppet'
  | 'sketchbook_doodle'
  | 'grainy_storybook';

export interface DrawingStyleSpec {
  id: DrawingStyleId;
  labelAr: string;
  labelEn: string;
  bg: string;
  surface: string;
  primaryText: string;
  secondaryText: string;
  accent: string;
  secondaryAccent: string;
  palette: string[];
  foleyKind: 'brush' | 'pencil' | 'glass' | 'harp' | 'paper';
  isDark: boolean;
}

export const PROCEDURAL_DRAWING_STYLES: DrawingStyleSpec[] = [
  {
    id: 'none',
    labelAr: 'بدون رسم إجرائي',
    labelEn: 'None (Standard)',
    bg: '#0B1120',
    surface: '#111827',
    primaryText: '#F8FAFC',
    secondaryText: '#94A3B8',
    accent: '#38BDF8',
    secondaryAccent: '#F59E0B',
    palette: ['#38BDF8', '#F59E0B'],
    foleyKind: 'brush',
    isDark: true,
  },
  {
    id: 'ink_wash',
    labelAr: 'حبر مائي (Ink Wash / 水墨)',
    labelEn: 'Ink Wash (Sumi-e)',
    bg: '#F4F0E6',
    surface: '#E9E2D2',
    primaryText: '#1F2421',
    secondaryText: '#4F5753',
    accent: '#2B3A42',
    secondaryAccent: '#B83B2A',
    palette: ['#1F2421', '#4A5759', '#8D99AE', '#B83B2A'],
    foleyKind: 'brush',
    isDark: false,
  },
  {
    id: 'watercolor',
    labelAr: 'ألوان مائية (Watercolor)',
    labelEn: 'Watercolor Wash',
    bg: '#FAF8F5',
    surface: '#F0ECE4',
    primaryText: '#1E293B',
    secondaryText: '#475569',
    accent: '#0284C7',
    secondaryAccent: '#E11D48',
    palette: ['#38BDF8', '#818CF8', '#FB7185', '#34D399', '#FBBF24'],
    foleyKind: 'brush',
    isDark: false,
  },
  {
    id: 'stained_glass',
    labelAr: 'زجاج معشّق (Stained Glass)',
    labelEn: 'Stained Glass',
    bg: '#101422',
    surface: '#181E34',
    primaryText: '#FEF9C3',
    secondaryText: '#CBD5E1',
    accent: '#F59E0B',
    secondaryAccent: '#38BDF8',
    palette: ['#DC2626', '#2563EB', '#F59E0B', '#10B981', '#9333EA'],
    foleyKind: 'glass',
    isDark: true,
  },
  {
    id: 'roman_mosaic',
    labelAr: 'فسيفساء رومانية (Mosaic)',
    labelEn: 'Roman Mosaic',
    bg: '#EFE6D5',
    surface: '#E2D4BC',
    primaryText: '#292524',
    secondaryText: '#57534E',
    accent: '#B45309',
    secondaryAccent: '#1D4ED8',
    palette: ['#B45309', '#C2410C', '#1D4ED8', '#0F766E', '#D6C7AE'],
    foleyKind: 'glass',
    isDark: false,
  },
  {
    id: 'art_deco',
    labelAr: 'آرت ديكو ذهبي (Art Deco)',
    labelEn: 'Art Deco Gold',
    bg: '#0E1C26',
    surface: '#142736',
    primaryText: '#FEF3C7',
    secondaryText: '#CBD5E1',
    accent: '#D4AF37',
    secondaryAccent: '#2DD4BF',
    palette: ['#D4AF37', '#FDE68A', '#2DD4BF', '#1E3A5F'],
    foleyKind: 'harp',
    isDark: true,
  },
  {
    id: 'shadow_puppet',
    labelAr: 'خيال الظل (Shadow Puppet)',
    labelEn: 'Shadow Puppet',
    bg: '#2D160B',
    surface: '#3D1E10',
    primaryText: '#FEF3C7',
    secondaryText: '#FCD34D',
    accent: '#F59E0B',
    secondaryAccent: '#EF4444',
    palette: ['#F59E0B', '#D97706', '#991B1B', '#1C1917'],
    foleyKind: 'paper',
    isDark: true,
  },
  {
    id: 'sketchbook_doodle',
    labelAr: 'دفتر رسومات (Sketchbook)',
    labelEn: 'Sketchbook Doodle',
    bg: '#FCFBF7',
    surface: '#F3F1E8',
    primaryText: '#1E293B',
    secondaryText: '#475569',
    accent: '#2563EB',
    secondaryAccent: '#EA580C',
    palette: ['#1E293B', '#2563EB', '#EA580C', '#64748B'],
    foleyKind: 'pencil',
    isDark: false,
  },
  {
    id: 'grainy_storybook',
    labelAr: 'كتاب قصص محبب (Storybook)',
    labelEn: 'Grainy Storybook',
    bg: '#FDEEDB',
    surface: '#F8DFC1',
    primaryText: '#3B2F2F',
    secondaryText: '#6B5555',
    accent: '#D97706',
    secondaryAccent: '#0D9488',
    palette: ['#FB923C', '#F472B6', '#2DD4BF', '#818CF8', '#FACC15'],
    foleyKind: 'paper',
    isDark: false,
  },
];

export function getDrawingStyle(id?: DrawingStyleId | string): DrawingStyleSpec {
  return PROCEDURAL_DRAWING_STYLES.find((s) => s.id === id) ?? PROCEDURAL_DRAWING_STYLES[0];
}

// ==================== PRESENTATION THEME & SLIDE HELPERS ====================

export function buildThemeFromDrawingStyle(styleId: DrawingStyleId): ThemeSpec {
  const spec = getDrawingStyle(styleId);
  return {
    id: `drawing_${spec.id}`,
    name: `Drawing · ${spec.labelEn}`,
    category: 'Procedural Drawing',
    background: spec.bg,
    surface: spec.surface,
    primaryText: spec.primaryText,
    secondaryText: spec.secondaryText,
    accent: spec.accent,
    chartPalette: spec.palette.slice(0, 4),
    headingFont: 'Cairo',
    bodyFont: 'Tajawal',
  };
}

export function applyDrawingStyleToPresentation(
  presentation: Presentation,
  styleId: DrawingStyleId
): Presentation {
  const theme = buildThemeFromDrawingStyle(styleId);
  return {
    ...presentation,
    theme,
    slides: presentation.slides.map((slide) => ({
      ...slide,
      backgroundColor: theme.background,
      elements: slide.elements.map((el) => {
        if (el.type === 'text') {
          return {
            ...el,
            color: el.fontSize >= 20 ? theme.primaryText : theme.secondaryText,
            fontFamily: el.fontSize >= 20 ? theme.headingFont : theme.bodyFont,
          };
        }
        return el;
      }),
    })),
  };
}

// ==================== STAGED DRAW-ON PROCEDURAL ILLUSTRATION ====================

/**
 * Draws a deterministic, flicker-free procedural illustration directly on Canvas.
 * `progress` (0..1) stages the artwork progressively like a stroke-by-stroke draw-on animation:
 *  - 0.00..0.28: ground wash & atmosphere
 *  - 0.28..0.72: main pigment/tiles/rays/shards appearing progressively
 *  - 0.72..1.00: crisp ink contours, gold details, or pencil cross-hatching
 */
export function drawProceduralIllustration(
  ctx: CanvasRenderingContext2D,
  styleId: DrawingStyleId | undefined,
  W: number,
  H: number,
  progress = 1,
  seed = 77
): boolean {
  if (!styleId || styleId === 'none') return false;
  const spec = getDrawingStyle(styleId);
  const p = Math.max(0.05, Math.min(1, progress));
  const rng = createSeededRng(seed);

  ctx.save();
  // Stage 1: Base paper / ground tone
  ctx.fillStyle = spec.bg;
  ctx.fillRect(0, 0, W, H);

  if (styleId === 'ink_wash') {
    // Stage 1: Misty ink mountains wash
    const washAlpha = Math.min(1, p / 0.45);
    ctx.globalAlpha = 0.2 * washAlpha;
    for (let layer = 0; layer < 3; layer++) {
      ctx.fillStyle = spec.palette[layer % spec.palette.length];
      ctx.beginPath();
      const baseY = H * (0.48 + layer * 0.14);
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 48) {
        const y = baseY - Math.abs(Math.sin(x * 0.004 + layer * 1.4)) * (110 - layer * 22);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fill();
    }
    // Stage 2: Translucent bleeding ink pools
    const poolCount = Math.floor(14 * Math.min(1, Math.max(0, (p - 0.1) / 0.55)));
    for (let i = 0; i < poolCount; i++) {
      const cx = rng() * W;
      const cy = rng() * H;
      const rad = 45 + rng() * 140;
      const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, rad);
      g.addColorStop(0, i % 5 === 0 ? `${spec.secondaryAccent}22` : `${spec.accent}1C`);
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.fill();
    }
    // Stage 3: Brushstroke bamboo/seal lines
    const strokeCount = Math.floor(10 * Math.min(1, Math.max(0, (p - 0.45) / 0.55)));
    ctx.lineCap = 'round';
    for (let i = 0; i < strokeCount; i++) {
      const sx = rng() * W * 0.25 + (i % 2 === 0 ? 18 : W * 0.72);
      const sy = H * (0.15 + rng() * 0.65);
      ctx.strokeStyle = spec.accent;
      ctx.globalAlpha = 0.28;
      ctx.lineWidth = 2 + rng() * 5;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(sx + (rng() - 0.5) * 90, sy - 40, sx + (rng() - 0.5) * 140, sy - 95);
      ctx.stroke();
    }
    if (p > 0.75) {
      // Classic vermilion Hanko seal stamp
      ctx.globalAlpha = Math.min(0.65, (p - 0.75) * 2.5);
      ctx.fillStyle = spec.secondaryAccent;
      ctx.fillRect(W - 76, 36, 34, 34);
    }
  } else if (styleId === 'watercolor') {
    const blooms = Math.floor(24 * Math.min(1, p / 0.85));
    for (let i = 0; i < blooms; i++) {
      const cx = rng() * W;
      const cy = rng() * H;
      const r = 60 + rng() * 190;
      const color = spec.palette[i % spec.palette.length];
      const g = ctx.createRadialGradient(cx, cy, r * 0.12, cx, cy, r);
      g.addColorStop(0, `${color}1A`);
      g.addColorStop(0.75, `${color}2E`);
      g.addColorStop(1, 'transparent');
      ctx.globalAlpha = 0.72;
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (p > 0.55) {
      // Delicate wet-edge splashes
      ctx.globalAlpha = 0.25;
      const splats = Math.floor(28 * ((p - 0.55) / 0.45));
      for (let i = 0; i < splats; i++) {
        ctx.fillStyle = spec.palette[i % spec.palette.length];
        ctx.beginPath();
        ctx.arc(rng() * W, rng() * H, 2 + rng() * 6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (styleId === 'stained_glass') {
    const cols = 10;
    const rows = 6;
    const cw = W / cols;
    const ch = H / rows;
    const total = cols * rows;
    const visible = Math.floor(total * Math.min(1, p / 0.8));
    let idx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        idx++;
        if (idx > visible) break;
        const jx = (rng() - 0.5) * 18;
        const jy = (rng() - 0.5) * 14;
        const col = spec.palette[(r * 3 + c + Math.floor(rng() * 2)) % spec.palette.length];
        ctx.fillStyle = col;
        ctx.globalAlpha = 0.22 + (idx % 3) * 0.06;
        ctx.beginPath();
        ctx.moveTo(c * cw + jx, r * ch + jy);
        ctx.lineTo((c + 1) * cw, r * ch - jy);
        ctx.lineTo((c + 1) * cw - jx, (r + 1) * ch);
        ctx.lineTo(c * cw, (r + 1) * ch + jy);
        ctx.closePath();
        ctx.fill();

        if (p > 0.35) {
          ctx.strokeStyle = '#07090F';
          ctx.globalAlpha = 0.65;
          ctx.lineWidth = 3;
          ctx.stroke();
        }
      }
    }
  } else if (styleId === 'roman_mosaic') {
    const tile = 34;
    const gap = 4;
    const cols = Math.ceil(W / tile);
    const rows = Math.ceil(H / tile);
    const maxTiles = Math.floor(cols * rows * Math.min(1, p / 0.9));
    let drawn = 0;
    for (let r = 0; r < rows && drawn < maxTiles; r++) {
      for (let c = 0; c < cols && drawn < maxTiles; c++) {
        drawn++;
        const isBorder = r === 0 || c === 0 || r === rows - 1 || c === cols - 1;
        const color = isBorder
          ? spec.accent
          : rng() < 0.72
            ? spec.surface
            : spec.palette[Math.floor(rng() * spec.palette.length)];
        ctx.fillStyle = color;
        ctx.globalAlpha = isBorder ? 0.38 : 0.24 + rng() * 0.14;
        ctx.fillRect(c * tile + gap / 2, r * tile + gap / 2, tile - gap, tile - gap);
      }
    }
  } else if (styleId === 'art_deco') {
    // Stage 1: Sunburst golden rays from bottom center
    const rays = Math.floor(18 * Math.min(1, p / 0.6));
    const cx = W / 2;
    const cy = H * 0.96;
    ctx.strokeStyle = spec.accent;
    ctx.lineWidth = 2;
    for (let i = 0; i < rays; i++) {
      const ang = Math.PI + (i / 17) * Math.PI;
      ctx.globalAlpha = i % 2 === 0 ? 0.22 : 0.12;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(ang) * W * 0.85, cy + Math.sin(ang) * W * 0.85);
      ctx.stroke();
    }
    // Stage 2: Concentric deco arches
    const arches = Math.floor(4 * Math.min(1, Math.max(0, (p - 0.25) / 0.45)));
    for (let a = 1; a <= arches; a++) {
      ctx.globalAlpha = 0.25;
      ctx.strokeStyle = a % 2 === 0 ? spec.secondaryAccent : spec.accent;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, a * 165, Math.PI, 0);
      ctx.stroke();
    }
    // Stage 3: Stepped geometric gold corners
    if (p > 0.65) {
      ctx.globalAlpha = 0.45 * ((p - 0.65) / 0.35);
      ctx.strokeStyle = spec.accent;
      ctx.lineWidth = 2;
      ctx.strokeRect(20, 20, W - 40, H - 40);
      ctx.strokeRect(30, 30, W - 60, H - 60);
    }
  } else if (styleId === 'shadow_puppet') {
    // Glowing warm lantern backlight
    const g = ctx.createRadialGradient(W / 2, H * 0.42, 40, W / 2, H * 0.42, W * 0.6);
    g.addColorStop(0, `${spec.accent}44`);
    g.addColorStop(0.55, `${spec.secondaryAccent}22`);
    g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // Layered dark cut-paper silhouette hills & arches
    const layers = Math.floor(3 * Math.min(1, p / 0.7));
    for (let l = 0; l < layers; l++) {
      ctx.fillStyle = '#0F0805';
      ctx.globalAlpha = 0.38 + l * 0.14;
      ctx.beginPath();
      const base = H * (0.62 + l * 0.11);
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 64) {
        const y = base - Math.abs(Math.sin(x * 0.0055 + l * 2.1)) * (72 - l * 14);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fill();
    }
  } else if (styleId === 'sketchbook_doodle') {
    // Notebook dot grid
    ctx.fillStyle = '#CBD5E1';
    ctx.globalAlpha = 0.45;
    for (let x = 28; x < W; x += 36) {
      for (let y = 28; y < H; y += 36) {
        ctx.fillRect(x, y, 2, 2);
      }
    }
    // Progressive hand-drawn graphite loops & margin doodles
    const doodles = Math.floor(18 * Math.min(1, p / 0.9));
    ctx.lineCap = 'round';
    for (let i = 0; i < doodles; i++) {
      const dx = rng() * W;
      const dy = rng() * H;
      const r = 18 + rng() * 52;
      ctx.strokeStyle = i % 3 === 0 ? spec.accent : i % 5 === 0 ? spec.secondaryAccent : spec.primaryText;
      ctx.globalAlpha = 0.18;
      ctx.lineWidth = 2;
      ctx.beginPath();
      if (i % 2 === 0) {
        ctx.arc(dx, dy, r, 0, Math.PI * 1.85);
      } else {
        ctx.moveTo(dx - r, dy);
        ctx.quadraticCurveTo(dx, dy - r * 0.6, dx + r, dy + r * 0.2);
      }
      ctx.stroke();
    }
  } else if (styleId === 'grainy_storybook') {
    // Soft pastel storybook clouds & layered cozy hills
    const hillCount = Math.floor(3 * Math.min(1, p / 0.55));
    for (let h = 0; h < hillCount; h++) {
      ctx.fillStyle = spec.palette[h % spec.palette.length];
      ctx.globalAlpha = 0.2;
      ctx.beginPath();
      ctx.ellipse(W * (0.25 + h * 0.28), H * 0.96, W * 0.42, 160 + h * 26, 0, Math.PI, 0);
      ctx.fill();
    }
    const clouds = Math.floor(7 * Math.min(1, Math.max(0, (p - 0.25) / 0.6)));
    for (let c = 0; c < clouds; c++) {
      const cx = rng() * W;
      const cy = 60 + rng() * (H * 0.38);
      ctx.fillStyle = '#FFFFFF';
      ctx.globalAlpha = 0.42;
      ctx.beginPath();
      ctx.arc(cx, cy, 28 + rng() * 24, 0, Math.PI * 2);
      ctx.arc(cx + 32, cy + 6, 22 + rng() * 18, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
  return true;
}

/** Exports a standalone full-HD PNG illustration generated purely with code (zero API). */
export async function renderProceduralIllustrationPng(
  styleId: DrawingStyleId,
  title?: string,
  subtitle?: string,
  isRtl = false,
  width = 1280,
  height = 720
): Promise<{ blob: Blob; url: string; dataUrl: string }> {
  const effectiveStyle = styleId === 'none' ? 'watercolor' : styleId;
  const spec = getDrawingStyle(effectiveStyle);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D unavailable.');

  drawProceduralIllustration(ctx, effectiveStyle, width, height, 1.0, 2026);

  if (title) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = spec.primaryText;
    ctx.font = '800 50px system-ui, -apple-system, sans-serif';
    ctx.fillText(title.slice(0, 56), width / 2, height / 2 - 18);
    if (subtitle) {
      ctx.fillStyle = spec.secondaryText;
      ctx.font = '500 24px system-ui, -apple-system, sans-serif';
      ctx.fillText(subtitle.slice(0, 80), width / 2, height / 2 + 46);
    }
    ctx.font = '700 13px monospace';
    ctx.fillStyle = spec.accent;
    ctx.fillText(
      isRtl ? `فن إجرائي · ${spec.labelAr}` : `PROCEDURAL DRAWING · ${spec.labelEn.toUpperCase()}`,
      width / 2,
      height - 46
    );
    ctx.restore();
  }

  const dataUrl = canvas.toDataURL('image/png');
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('PNG export failed'))), 'image/png');
  });
  return { blob, url: URL.createObjectURL(blob), dataUrl };
}

/** Builds a ready-to-insert Presentation Slide containing a code-drawn procedural illustration! */
export function buildProceduralDrawingSlide(
  title: string,
  subtitle: string,
  imageDataUrl: string,
  styleId: DrawingStyleId,
  slideWidth = 960,
  slideHeight = 540
): Slide {
  const spec = getDrawingStyle(styleId === 'none' ? 'watercolor' : styleId);
  return {
    id: `draw_sld_${Date.now().toString(36)}`,
    title: title || spec.labelEn,
    layout: 'title_only',
    backgroundColor: spec.bg,
    transition: { kind: 'fade', durationMs: 600 },
    notes: `${spec.labelEn} procedural illustration (claude-drawing-skill style).`,
    elements: [
      {
        id: `draw_img_${Date.now().toString(36)}`,
        type: 'image',
        x: 0,
        y: 0,
        width: slideWidth,
        height: slideHeight,
        rotation: 0,
        opacity: 1,
        zIndex: 1,
        src: imageDataUrl,
        alt: title || spec.labelEn,
        objectFit: 'cover',
        borderRadius: 0,
      },
      {
        id: `draw_cap_${Date.now().toString(36)}`,
        type: 'text',
        x: 64,
        y: slideHeight - 76,
        width: slideWidth - 128,
        height: 44,
        rotation: 0,
        opacity: 0.9,
        zIndex: 2,
        text: subtitle || spec.labelAr,
        fontFamily: 'Cairo',
        fontSize: 16,
        fontWeight: '600',
        italic: false,
        underline: false,
        color: spec.primaryText,
        backgroundColor: 'transparent',
        align: 'center',
        listStyle: 'none',
        lineHeight: 1.3,
      },
    ],
  };
}

// ==================== TACTILE BRUSH / PAPER / PENCIL AUDIO FOLEY ====================

export function startDrawingFoleyTrack(
  audioCtx: BaseAudioContext,
  dest: AudioNode,
  styleId: DrawingStyleId | undefined,
  durationSec: number,
  duckedForSpeech: boolean,
  startOffsetSec = 0
): () => void {
  const spec = getDrawingStyle(styleId === 'none' ? 'watercolor' : styleId);
  const master = audioCtx.createGain();
  master.gain.value = duckedForSpeech ? 0.032 : 0.09;
  master.connect(dest);

  // Create deterministic soft white-noise buffer for brush/pencil/paper texture
  const sampleRate = audioCtx.sampleRate;
  const bufLen = Math.min(sampleRate * 4, Math.max(sampleRate, Math.floor(sampleRate * 2)));
  const noiseBuf = audioCtx.createBuffer(1, bufLen, sampleRate);
  const data = noiseBuf.getChannelData(0);
  const rng = createSeededRng(404);
  for (let i = 0; i < bufLen; i++) data[i] = rng() * 2 - 1;

  const noise = audioCtx.createBufferSource();
  noise.buffer = noiseBuf;
  noise.loop = true;

  const filter = audioCtx.createBiquadFilter();
  if (spec.foleyKind === 'pencil') {
    filter.type = 'bandpass';
    filter.frequency.value = 2600;
    filter.Q.value = 2.4;
  } else if (spec.foleyKind === 'paper') {
    filter.type = 'bandpass';
    filter.frequency.value = 1200;
    filter.Q.value = 1.2;
  } else {
    filter.type = 'lowpass';
    filter.frequency.value = spec.foleyKind === 'glass' ? 1800 : 880;
  }

  const env = audioCtx.createGain();
  const t0 = Math.max(audioCtx.currentTime, startOffsetSec);
  env.gain.setValueAtTime(0.0001, t0);

  // Rhythmic gentle stroke sweeps matching staged draw-on motion
  const strokeStep = spec.foleyKind === 'pencil' ? 0.45 : spec.foleyKind === 'glass' ? 1.1 : 1.5;
  const count = Math.min(180, Math.ceil(durationSec / strokeStep));
  for (let i = 0; i < count; i++) {
    const st = t0 + i * strokeStep;
    env.gain.setValueAtTime(0.0001, st);
    env.gain.linearRampToValueAtTime(spec.foleyKind === 'pencil' ? 0.55 : 0.38, st + 0.06);
    env.gain.exponentialRampToValueAtTime(0.0001, st + Math.min(0.65, strokeStep * 0.75));
  }

  noise.connect(filter);
  filter.connect(env);
  env.connect(master);
  noise.start(t0);
  noise.stop(t0 + durationSec + 0.05);

  const extraOscs: OscillatorNode[] = [];
  if (spec.foleyKind === 'glass' || spec.foleyKind === 'harp') {
    const osc = audioCtx.createOscillator();
    const og = audioCtx.createGain();
    osc.type = spec.foleyKind === 'harp' ? 'triangle' : 'sine';
    osc.frequency.value = spec.foleyKind === 'harp' ? 523.25 : 880;
    og.gain.value = 0.0001;
    const notes = spec.foleyKind === 'harp' ? [1, 1.25, 1.5, 1.875] : [1, 1.189, 1.498];
    for (let i = 0; i < Math.min(120, Math.ceil(durationSec / 1.4)); i++) {
      const bt = t0 + i * 1.4;
      osc.frequency.setValueAtTime(
        (spec.foleyKind === 'harp' ? 523.25 : 880) * notes[i % notes.length],
        bt
      );
      og.gain.setValueAtTime(0.0001, bt);
      og.gain.linearRampToValueAtTime(0.24, bt + 0.02);
      og.gain.exponentialRampToValueAtTime(0.0001, bt + 0.85);
    }
    osc.connect(og);
    og.connect(master);
    osc.start(t0);
    osc.stop(t0 + durationSec + 0.05);
    extraOscs.push(osc);
  }

  return () => {
    try {
      noise.stop();
      extraOscs.forEach((o) => {
        try {
          o.stop();
        } catch {
          // ignore
        }
      });
      master.disconnect();
    } catch {
      // ignore teardown errors
    }
  };
}

let activeFoleyStop: (() => void) | null = null;
let activeFoleyCtx: AudioContext | null = null;

/** Live 3.2s tactile preview of brush/pencil/glass/harp drawing foley. */
export async function previewDrawingFoley(styleId: DrawingStyleId): Promise<void> {
  if (activeFoleyStop) {
    activeFoleyStop();
    activeFoleyStop = null;
  }
  if (activeFoleyCtx) {
    await activeFoleyCtx.close().catch(() => {});
    activeFoleyCtx = null;
  }
  const AudioCtxCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AudioCtxCtor();
  if (ctx.state === 'suspended') {
    await ctx.resume().catch(() => {});
  }
  activeFoleyCtx = ctx;
  const stop = startDrawingFoleyTrack(ctx, ctx.destination, styleId, 3.2, false);
  activeFoleyStop = () => {
    stop();
    void ctx.close().catch(() => {});
    if (activeFoleyCtx === ctx) activeFoleyCtx = null;
  };
  setTimeout(() => {
    if (activeFoleyStop) {
      activeFoleyStop();
      activeFoleyStop = null;
    }
  }, 3300);
}

/** Offline-mixes narration audio with subtle brush/paper/chime foley matched to the chosen Drawing Style. */
export async function mixNarrationWithDrawingFoley(
  audioDataUrl: string,
  styleId: DrawingStyleId
): Promise<{ blob: Blob; url: string; durationSec: number }> {
  const resp = await fetch(audioDataUrl);
  const rawBytes = await resp.arrayBuffer();
  const AudioCtxCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const tmpCtx = new AudioCtxCtor();
  const decoded = await tmpCtx.decodeAudioData(rawBytes);
  await tmpCtx.close().catch(() => {});

  const durationSec = Math.min(decoded.duration + 0.6, 180);
  const sampleRate = 44100;
  const offline = new OfflineAudioContext(
    Math.min(2, decoded.numberOfChannels || 1),
    Math.ceil(durationSec * sampleRate),
    sampleRate
  );

  const speech = offline.createBufferSource();
  speech.buffer = decoded;
  speech.connect(offline.destination);
  speech.start(0);

  startDrawingFoleyTrack(offline, offline.destination, styleId, durationSec, true, 0);

  const rendered = await offline.startRendering();
  // Encode PCM 16-bit WAV
  const numChannels = Math.min(2, rendered.numberOfChannels);
  const len = rendered.length;
  const blockAlign = numChannels * 2;
  const dataSize = len * blockAlign;
  const ab = new ArrayBuffer(44 + dataSize);
  const view = new DataView(ab);
  const ws = (off: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i));
  };
  ws(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  ws(8, 'WAVE');
  ws(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true);
  ws(36, 'data');
  view.setUint32(40, dataSize, true);
  const chans = Array.from({ length: numChannels }, (_, c) => rendered.getChannelData(c));
  let offset = 44;
  for (let i = 0; i < len; i++) {
    for (let c = 0; c < numChannels; c++) {
      const sample = Math.max(-1, Math.min(1, chans[c][i]));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += 2;
    }
  }
  const blob = new Blob([ab], { type: 'audio/wav' });
  return { blob, url: URL.createObjectURL(blob), durationSec };
}
