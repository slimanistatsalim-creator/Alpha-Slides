import { createSeededRng } from './huashuArtEngine';
import type { ExplainerChannelSpec, ExplainerVisualSpec, SourceVisualInput } from './explainerVideoEngine';

export type StickmanStyleId =
  | 'stick_b1_minimal'
  | 'stick_b2_handdrawn'
  | 'stick_b3_retrotv'
  | 'stick_b4_thriller'
  | 'stick_b5_presenter'
  | 'stick_b9_whiteboard';

export type StickmanPose =
  | 'explaining'
  | 'comparing'
  | 'thinking'
  | 'celebrating'
  | 'climbing'
  | 'warning';

export interface StickmanShotSpec {
  pose: StickmanPose;
  speechText: string;
  boardTitle: string;
  boardMetric?: string;
  stepLabels: string[];
  sourceTag: string;
  mood: 'neutral' | 'excited' | 'curious' | 'urgent';
  isWhiteboardDrawOn: boolean;
  hasCornerPresenter: boolean;
  hasRetroCrt: boolean;
  hasSpotlight: boolean;
}

export const STICKMAN_DIRECTOR_STYLES: ExplainerChannelSpec[] = [
  {
    id: 'stick_b1_minimal',
    labelAr: 'Stickman B1 · رسم خطي بسيط (Minimal Line Art)',
    labelEn: 'Stickman B1 · Minimal Line Art',
    badge: 'B1',
    descAr: 'خلفية ورق بيضاء وشخصيات ستيك مان سوداء واضحة تشرح فكرة المصدر مباشرة.',
    descEn: 'Clean near-white paper with crisp black stickmen explaining your source topic.',
    isDark: false,
    bgStart: '#FCFCFA',
    bgEnd: '#F3F2EE',
    surface: '#FFFFFF',
    primaryText: '#141413',
    secondaryText: '#57534E',
    accent: '#2563EB',
    secondaryAccent: '#EF4444',
    tertiaryAccent: '#F59E0B',
    headingFont: 'Cairo',
    bodyFont: 'Cairo',
    defaultVisualKind: 'flow_diagram',
  },
  {
    id: 'stick_b2_handdrawn',
    labelAr: 'Stickman B2 · كرتوني يدوي ملوّن (Colorful Hand-Drawn)',
    labelEn: 'Stickman B2 · Colorful Hand-Drawn',
    badge: 'B2',
    descAr: 'دفتر رسم دافئ وألوان هادئة مع شخصيات معبّرة ورموز قصصية مرتبطة بالموضوع.',
    descEn: 'Warm sketchbook paper, soft pastel fills, expressive storytelling stick figures.',
    isDark: false,
    bgStart: '#FEF9EF',
    bgEnd: '#F8EED8',
    surface: '#FFFDF7',
    primaryText: '#1E293B',
    secondaryText: '#64748B',
    accent: '#EA580C',
    secondaryAccent: '#0D9488',
    tertiaryAccent: '#7C3AED',
    headingFont: 'Cairo',
    bodyFont: 'Cairo',
    defaultVisualKind: 'comparison_cards',
  },
  {
    id: 'stick_b3_retrotv',
    labelAr: 'Stickman B3 · تلفاز ريترو مضيء (Retro CRT TV)',
    labelEn: 'Stickman B3 · Retro CRT TV',
    badge: 'B3',
    descAr: 'شاشة CRT داكنة بخطوط مسح ضوئية وشخصيات ستيك مان متوهجة تشرح الموضوع.',
    descEn: 'Dark retro CRT monitor with phosphor scanlines and glowing stick figures.',
    isDark: true,
    bgStart: '#0B1214',
    bgEnd: '#102124',
    surface: '#14292E',
    primaryText: '#E6FFF8',
    secondaryText: '#7EE8C9',
    accent: '#34F5B5',
    secondaryAccent: '#FBBF24',
    tertiaryAccent: '#60A5FA',
    headingFont: 'Cairo',
    bodyFont: 'Cairo',
    defaultVisualKind: 'terminal_steps',
  },
  {
    id: 'stick_b4_thriller',
    labelAr: 'Stickman B4 · تشويق وإضاءة درامية (Survival Thriller)',
    labelEn: 'Stickman B4 · Survival Thriller',
    badge: 'B4',
    descAr: 'إضاءة درامية عالية التباين وبقعة ضوء تحذيرية لسرد المخاطر والتحديات.',
    descEn: 'High-contrast noir spotlight framing for tension hooks, warnings, and stakes.',
    isDark: true,
    bgStart: '#0A0A0D',
    bgEnd: '#1C1013',
    surface: '#1F161A',
    primaryText: '#F8FAFC',
    secondaryText: '#FCA5A5',
    accent: '#EF4444',
    secondaryAccent: '#FACC15',
    tertiaryAccent: '#E2E8F0',
    headingFont: 'Cairo',
    bodyFont: 'Cairo',
    defaultVisualKind: 'hero_emblem',
  },
  {
    id: 'stick_b5_presenter',
    labelAr: 'Stickman B5 · مقدّم متكلم + مشهد (Character Explainer)',
    labelEn: 'Stickman B5 · Character Explainer',
    badge: 'B5',
    descAr: 'شخصية مقدّم في الزاوية بتحريك شفاه متزامن بينما تمثل الشخصيات الفكرة على المسرح.',
    descEn: 'Dedicated lip-synced presenter avatar in the corner while stickmen act the topic.',
    isDark: false,
    bgStart: '#F5F7FF',
    bgEnd: '#E8EEFF',
    surface: '#FFFFFF',
    primaryText: '#0F172A',
    secondaryText: '#475569',
    accent: '#4F46E5',
    secondaryAccent: '#0EA5E9',
    tertiaryAccent: '#10B981',
    headingFont: 'Cairo',
    bodyFont: 'Cairo',
    defaultVisualKind: 'orbit_system',
  },
  {
    id: 'stick_b9_whiteboard',
    labelAr: 'Stickman B9 · سبورة بيضاء تُرسم حياً (Pure-Code Whiteboard)',
    labelEn: 'Stickman B9 · Pure-Code Whiteboard',
    badge: 'B9',
    descAr: 'محرك سبورة بيضاء مجاني بالكامل (بديل VideoScribe/Doodly) يرسم كل خطوة قلمياً أمام المشاهد.',
    descEn: 'Zero-API procedural whiteboard engine drawing every stroke live line-by-line.',
    isDark: false,
    bgStart: '#FFFFFF',
    bgEnd: '#F8FAFC',
    surface: '#FFFFFF',
    primaryText: '#111827',
    secondaryText: '#6B7280',
    accent: '#1D4ED8',
    secondaryAccent: '#16A34A',
    tertiaryAccent: '#DC2626',
    headingFont: 'Cairo',
    bodyFont: 'Cairo',
    defaultVisualKind: 'timeline_track',
  },
];

export const STICKMAN_STYLE_IDS: StickmanStyleId[] = STICKMAN_DIRECTOR_STYLES.map(
  (s) => s.id as StickmanStyleId
);

export function isStickmanChannel(id?: string): id is StickmanStyleId {
  return Boolean(id && id.startsWith('stick_b') && STICKMAN_STYLE_IDS.includes(id as StickmanStyleId));
}

export function getStickmanStyleSpec(id?: string): ExplainerChannelSpec {
  return (
    STICKMAN_DIRECTOR_STYLES.find((s) => s.id === id) ?? STICKMAN_DIRECTOR_STYLES[0]
  );
}

function shortPhrase(text: string, maxWords = 5): string {
  const words = String(text || '')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean);
  if (words.length <= maxWords) return words.join(' ');
  return `${words.slice(0, maxWords).join(' ')}…`;
}

/**
 * Directs a stickman shot strictly from the scene's topic, narration, source bullets,
 * layout, and chosen Stickman Director style (B1..B9).
 */
export function resolveStickmanShot(
  scene: SourceVisualInput,
  styleId: StickmanStyleId,
  visualSpec?: ExplainerVisualSpec
): StickmanShotSpec {
  const textBlob = [
    scene.headline,
    scene.subtitle,
    scene.narration,
    ...(scene.bullets || []),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  let pose: StickmanPose = 'explaining';
  let mood: StickmanShotSpec['mood'] = 'neutral';

  if (
    styleId === 'stick_b4_thriller' ||
    /risk|warn|danger|mistake|fail|trap|crisis|تحذير|خطر|مخاطر|خطأ|أزمة|فشل|تهديد/.test(
      textBlob
    )
  ) {
    pose = 'warning';
    mood = 'urgent';
  } else if (
    scene.layout === 'split_contrast' ||
    /vs|versus|compare|contrast|difference|مقابل|مقارنة|الفرق|بينما/.test(textBlob)
  ) {
    pose = 'comparing';
    mood = 'curious';
  } else if (
    scene.layout === 'process_steps' ||
    /step|phase|stage|roadmap|growth|climb|خطو|مرحل|خارطة|تدرج|نمو|صعود/.test(textBlob)
  ) {
    pose = 'climbing';
    mood = 'excited';
  } else if (
    scene.layout === 'big_stat' ||
    Boolean(scene.metric && /\d/.test(scene.metric))
  ) {
    pose = 'celebrating';
    mood = 'excited';
  } else if (
    scene.layout === 'quote_spotlight' ||
    /why|how|question|\?|؟|لماذا|كيف|تخيل|فكر/.test(textBlob)
  ) {
    pose = 'thinking';
    mood = 'curious';
  }

  const stepLabels = (
    visualSpec?.nodes?.map((n) => shortPhrase(n.label, 3)) ||
    (scene.bullets || []).map((b) => shortPhrase(b, 3))
  )
    .filter(Boolean)
    .slice(0, 4);

  if (stepLabels.length === 0) {
    stepLabels.push(shortPhrase(scene.headline, 3));
  }

  const speechSource =
    scene.subtitle || scene.narration || visualSpec?.highlightTerm || scene.headline;

  return {
    pose,
    speechText: shortPhrase(speechSource, 7),
    boardTitle: shortPhrase(visualSpec?.highlightTerm || scene.headline, 4),
    boardMetric: scene.metric ? shortPhrase(scene.metric, 2) : undefined,
    stepLabels,
    sourceTag: (scene.sourceRef || visualSpec?.sourceRef || 'S1').toUpperCase(),
    mood,
    isWhiteboardDrawOn: styleId === 'stick_b9_whiteboard',
    hasCornerPresenter: styleId === 'stick_b5_presenter',
    hasRetroCrt: styleId === 'stick_b3_retrotv',
    hasSpotlight: styleId === 'stick_b4_thriller',
  };
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

/**
 * Draws the atmospheric backdrop matching Stickman Video Director B1–B9 styles.
 */
export function drawStickmanBackdrop(
  ctx: CanvasRenderingContext2D,
  styleId: StickmanStyleId,
  W: number,
  H: number,
  elapsedSec: number,
  seed = 77,
  customAccent?: string
): void {
  const spec = getStickmanStyleSpec(styleId);
  const accent = customAccent && /^#[0-9a-fA-F]{3,8}$/.test(customAccent) ? customAccent : spec.accent;
  const rng = createSeededRng(seed);

  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, spec.bgStart);
  grad.addColorStop(1, spec.bgEnd);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  if (styleId === 'stick_b1_minimal' || styleId === 'stick_b9_whiteboard') {
    // Crisp subtle dot grid paper / whiteboard
    ctx.fillStyle = styleId === 'stick_b9_whiteboard' ? '#CBD5E1' : '#D6D3D1';
    ctx.globalAlpha = styleId === 'stick_b9_whiteboard' ? 0.35 : 0.4;
    const step = 34;
    for (let y = 20; y < H; y += step) {
      for (let x = 20; x < W; x += step) {
        ctx.beginPath();
        ctx.arc(x, y, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    if (styleId === 'stick_b9_whiteboard') {
      // Subtle whiteboard tray line at bottom
      ctx.globalAlpha = 0.25;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, H - 4);
      ctx.lineTo(W, H - 4);
      ctx.stroke();
    }
  } else if (styleId === 'stick_b2_handdrawn') {
    // Warm notebook horizontal ruled lines + pastel corner blotches
    ctx.strokeStyle = '#D4A373';
    ctx.globalAlpha = 0.14;
    ctx.lineWidth = 1;
    for (let y = 44; y < H; y += 36) {
      ctx.beginPath();
      ctx.moveTo(28, y);
      ctx.lineTo(W - 28, y);
      ctx.stroke();
    }
    // Soft pastel watercolor blobs
    ctx.globalAlpha = 0.14;
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(W * 0.88, H * 0.18, Math.min(W, H) * 0.24, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = spec.secondaryAccent;
    ctx.beginPath();
    ctx.arc(W * 0.12, H * 0.82, Math.min(W, H) * 0.22, 0, Math.PI * 2);
    ctx.fill();
  } else if (styleId === 'stick_b3_retrotv') {
    // Glowing CRT phosphor scanlines + vignette + subtle bezel
    ctx.fillStyle = '#000000';
    ctx.globalAlpha = 0.28;
    for (let y = 0; y < H; y += 4) {
      ctx.fillRect(0, y, W, 1.5);
    }
    const glow = ctx.createRadialGradient(W * 0.5, H * 0.5, 40, W * 0.5, H * 0.5, Math.max(W, H) * 0.62);
    glow.addColorStop(0, `${accent}24`);
    glow.addColorStop(1, 'rgba(0,0,0,0.58)');
    ctx.globalAlpha = 1;
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);
    // Faint static specks
    ctx.fillStyle = accent;
    for (let i = 0; i < 18; i++) {
      ctx.globalAlpha = 0.08 + 0.08 * Math.sin(elapsedSec * 9 + i);
      ctx.fillRect(rng() * W, rng() * H, 12 + rng() * 34, 1.5);
    }
    ctx.globalAlpha = 0.45;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    roundRect(ctx, 12, 12, W - 24, H - 24, 24);
    ctx.stroke();
  } else if (styleId === 'stick_b4_thriller') {
    // Dramatic overhead cone spotlight
    const cone = ctx.createRadialGradient(W * 0.5, H * 0.05, 18, W * 0.5, H * 0.55, Math.max(W, H) * 0.58);
    cone.addColorStop(0, `${accent}36`);
    cone.addColorStop(0.45, 'rgba(255,255,255,0.06)');
    cone.addColorStop(1, 'rgba(0,0,0,0.72)');
    ctx.fillStyle = cone;
    ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = 0.35;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4;
    ctx.fillRect(0, 0, W, 6);
  } else if (styleId === 'stick_b5_presenter') {
    // Clean studio stage with subtle architectural arc
    ctx.strokeStyle = accent;
    ctx.globalAlpha = 0.1;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(W * 0.5, H * 1.12, W * 0.62, Math.PI, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 0.08;
    ctx.fillStyle = spec.secondaryAccent;
    ctx.beginPath();
    ctx.arc(W * 0.15, H * 0.22, 110, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

interface DrawStickmanOptions {
  cx: number;
  feetY: number;
  scale: number;
  strokeColor: string;
  accentColor: string;
  fillHead?: string;
  pose: StickmanPose;
  mood: StickmanShotSpec['mood'];
  elapsedSec: number;
  speaking?: boolean;
  flipX?: boolean;
  drawProgress?: number; // 0..1 stroke reveal for B9 whiteboard
  glowColor?: string;
}

/**
 * Draws an expressive, animated stickman figure with jointed limbs, facial expressions,
 * lip-syncing mouth, and optional progressive stroke reveal (for B9 pure-code whiteboard).
 */
export function drawStickmanFigure(ctx: CanvasRenderingContext2D, opts: DrawStickmanOptions): { penX: number; penY: number } {
  const {
    cx,
    feetY,
    scale,
    strokeColor,
    accentColor,
    fillHead,
    pose,
    mood,
    elapsedSec,
    speaking = false,
    flipX = false,
    drawProgress = 1,
    glowColor,
  } = opts;

  const p = Math.max(0.05, Math.min(1, drawProgress));
  const bob = Math.sin(elapsedSec * 3.1) * 3.2 * scale;
  const wave = Math.sin(elapsedSec * 4.5) * 0.16;

  const hipY = feetY - 56 * scale + bob * 0.4;
  const shoulderY = hipY - 58 * scale + bob * 0.3;
  const headR = 23 * scale;
  const headY = shoulderY - headR - 6 * scale;
  const dir = flipX ? -1 : 1;

  // Limb targets by pose
  let rArmElbow = { x: 24 * dir * scale, y: shoulderY + 12 * scale };
  let rArmHand = { x: 46 * dir * scale, y: shoulderY - 8 * scale + Math.sin(elapsedSec * 4.2) * 8 * scale };
  let lArmElbow = { x: -24 * dir * scale, y: shoulderY + 20 * scale };
  let lArmHand = { x: -34 * dir * scale, y: shoulderY + 42 * scale };

  if (pose === 'celebrating') {
    rArmElbow = { x: 26 * dir * scale, y: shoulderY - 12 * scale };
    rArmHand = { x: 42 * dir * scale, y: shoulderY - 46 * scale + wave * 24 * scale };
    lArmElbow = { x: -26 * dir * scale, y: shoulderY - 12 * scale };
    lArmHand = { x: -42 * dir * scale, y: shoulderY - 46 * scale - wave * 24 * scale };
  } else if (pose === 'thinking') {
    rArmElbow = { x: 20 * dir * scale, y: shoulderY + 14 * scale };
    rArmHand = { x: 10 * dir * scale, y: headY + 16 * scale };
    lArmElbow = { x: -20 * dir * scale, y: shoulderY + 24 * scale };
    lArmHand = { x: 2 * dir * scale, y: shoulderY + 24 * scale };
  } else if (pose === 'warning') {
    rArmElbow = { x: 28 * dir * scale, y: shoulderY - 10 * scale };
    rArmHand = { x: 38 * dir * scale, y: shoulderY - 44 * scale };
    lArmElbow = { x: -28 * dir * scale, y: shoulderY - 10 * scale };
    lArmHand = { x: -38 * dir * scale, y: shoulderY - 44 * scale };
  } else if (pose === 'climbing') {
    rArmElbow = { x: 24 * dir * scale, y: shoulderY - 14 * scale };
    rArmHand = { x: 38 * dir * scale, y: shoulderY - 34 * scale + Math.sin(elapsedSec * 5) * 6 * scale };
    lArmElbow = { x: -18 * dir * scale, y: shoulderY + 8 * scale };
    lArmHand = { x: -34 * dir * scale, y: shoulderY + 24 * scale };
  } else if (pose === 'comparing') {
    rArmElbow = { x: 28 * dir * scale, y: shoulderY + 6 * scale };
    rArmHand = { x: 54 * dir * scale, y: shoulderY - 4 * scale };
    lArmElbow = { x: -26 * dir * scale, y: shoulderY + 16 * scale };
    lArmHand = { x: -42 * dir * scale, y: shoulderY + 6 * scale };
  }

  ctx.save();
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = Math.max(2.6, 5.2 * scale);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (glowColor) {
    ctx.shadowColor = glowColor;
    ctx.shadowBlur = 14;
  }

  let penX = cx;
  let penY = feetY;

  // 1. Head (0..0.3)
  const headP = Math.min(1, p / 0.3);
  if (fillHead && headP >= 0.99) {
    ctx.fillStyle = fillHead;
    ctx.beginPath();
    ctx.arc(cx, headY, headR, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.beginPath();
  ctx.arc(cx, headY, headR, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * headP);
  ctx.stroke();
  penX = cx + Math.cos(-Math.PI / 2 + Math.PI * 2 * headP) * headR;
  penY = headY + Math.sin(-Math.PI / 2 + Math.PI * 2 * headP) * headR;

  // Facial expression when head finishes drawing
  if (headP >= 0.95) {
    ctx.save();
    ctx.shadowBlur = 0;
    ctx.fillStyle = strokeColor;
    const eyeY = headY - 4 * scale;
    const eyeOffset = 7.5 * scale;
    const eyeR = Math.max(1.8, 2.5 * scale);
    const blink = Math.sin(elapsedSec * 0.9) > 0.96;

    if (blink) {
      ctx.lineWidth = Math.max(1.5, 2.2 * scale);
      ctx.beginPath();
      ctx.moveTo(cx - eyeOffset - 3 * scale, eyeY);
      ctx.lineTo(cx - eyeOffset + 3 * scale, eyeY);
      ctx.moveTo(cx + eyeOffset - 3 * scale, eyeY);
      ctx.lineTo(cx + eyeOffset + 3 * scale, eyeY);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(cx - eyeOffset + dir * 1.5 * scale, eyeY, eyeR, 0, Math.PI * 2);
      ctx.arc(cx + eyeOffset + dir * 1.5 * scale, eyeY, eyeR, 0, Math.PI * 2);
      ctx.fill();
    }

    // Expressive brows for curious/urgent
    if (mood === 'urgent') {
      ctx.lineWidth = Math.max(1.8, 2.4 * scale);
      ctx.beginPath();
      ctx.moveTo(cx - eyeOffset - 4 * scale, eyeY - 7 * scale);
      ctx.lineTo(cx - eyeOffset + 4 * scale, eyeY - 4 * scale);
      ctx.moveTo(cx + eyeOffset - 4 * scale, eyeY - 4 * scale);
      ctx.lineTo(cx + eyeOffset + 4 * scale, eyeY - 7 * scale);
      ctx.stroke();
    }

    // Mouth (lip-sync when speaking)
    ctx.lineWidth = Math.max(1.8, 2.5 * scale);
    const mouthY = headY + 9 * scale;
    if (speaking && Math.sin(elapsedSec * 14) > 0.1) {
      ctx.fillStyle = mood === 'urgent' ? accentColor : strokeColor;
      ctx.beginPath();
      ctx.ellipse(cx, mouthY, 5.5 * scale, (3 + Math.abs(Math.sin(elapsedSec * 18)) * 3.5) * scale, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (mood === 'excited') {
      ctx.beginPath();
      ctx.arc(cx, mouthY - 3 * scale, 7 * scale, 0.2, Math.PI - 0.2);
      ctx.stroke();
    } else if (mood === 'urgent') {
      ctx.beginPath();
      ctx.arc(cx, mouthY + 5 * scale, 6 * scale, Math.PI + 0.3, Math.PI * 2 - 0.3);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(cx - 5 * scale, mouthY);
      ctx.lineTo(cx + 5 * scale, mouthY);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 2. Spine (0.3..0.5)
  if (p > 0.3) {
    const t = Math.min(1, (p - 0.3) / 0.2);
    const endY = shoulderY + (hipY - shoulderY) * t;
    ctx.beginPath();
    ctx.moveTo(cx, shoulderY);
    ctx.lineTo(cx, endY);
    ctx.stroke();
    penX = cx;
    penY = endY;
  }

  // 3. Arms (0.5..0.75)
  if (p > 0.5) {
    const t = Math.min(1, (p - 0.5) / 0.25);
    ctx.beginPath();
    ctx.moveTo(cx, shoulderY + 4 * scale);
    ctx.lineTo(cx + rArmElbow.x * t, shoulderY + 4 * scale + (rArmElbow.y - (shoulderY + 4 * scale)) * t);
    if (t > 0.5) {
      const t2 = (t - 0.5) / 0.5;
      ctx.lineTo(
        cx + rArmElbow.x + (rArmHand.x - rArmElbow.x) * t2,
        rArmElbow.y + (rArmHand.y - rArmElbow.y) * t2
      );
    }
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx, shoulderY + 4 * scale);
    ctx.lineTo(cx + lArmElbow.x * t, shoulderY + 4 * scale + (lArmElbow.y - (shoulderY + 4 * scale)) * t);
    if (t > 0.5) {
      const t2 = (t - 0.5) / 0.5;
      ctx.lineTo(
        cx + lArmElbow.x + (lArmHand.x - lArmElbow.x) * t2,
        lArmElbow.y + (lArmHand.y - lArmElbow.y) * t2
      );
    }
    ctx.stroke();

    // Accent tie/scarf badge on torso
    if (t > 0.8) {
      ctx.save();
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = Math.max(2, 4 * scale);
      ctx.beginPath();
      ctx.moveTo(cx, shoulderY + 6 * scale);
      ctx.lineTo(cx, shoulderY + 24 * scale);
      ctx.stroke();
      ctx.restore();
    }

    penX = cx + rArmHand.x;
    penY = rArmHand.y;
  }

  // 4. Legs (0.75..1.0)
  if (p > 0.75) {
    const t = Math.min(1, (p - 0.75) / 0.25);
    const stride = pose === 'climbing' ? Math.sin(elapsedSec * 5) * 8 * scale : 0;
    const footSpread = 22 * scale;
    const legEndY = hipY + (feetY - hipY) * t;

    ctx.beginPath();
    ctx.moveTo(cx, hipY);
    ctx.lineTo(cx - footSpread * t + stride, legEndY);
    ctx.moveTo(cx, hipY);
    ctx.lineTo(cx + footSpread * t - stride, legEndY);
    ctx.stroke();

    penX = cx + footSpread * t;
    penY = legEndY;
  }

  ctx.restore();
  return { penX, penY };
}

function clipCanvasText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  const raw = String(text || '');
  if (ctx.measureText(raw).width <= maxWidth) return raw;
  let out = raw;
  while (out.length > 2 && ctx.measureText(`${out}…`).width > maxWidth) {
    out = out.slice(0, -1);
  }
  return `${out}…`;
}

export interface StickmanBounds {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Renders the full Stickman Video Director shot (characters + topic-grounded props + speech bubbles
 * + B5 corner presenter + B9 whiteboard animated pen stroke tip).
 */
export function drawStickmanSceneStage(
  ctx: CanvasRenderingContext2D,
  scene: SourceVisualInput,
  styleId: StickmanStyleId,
  visualSpec: ExplainerVisualSpec,
  bounds: StickmanBounds,
  localT: number,
  elapsedSec: number,
  isRtl: boolean,
  customAccent?: string
): void {
  const spec = getStickmanStyleSpec(styleId);
  const accent = customAccent && /^#[0-9a-fA-F]{3,8}$/.test(customAccent) ? customAccent : spec.accent;
  const shot = resolveStickmanShot(scene, styleId, visualSpec);
  const { x, y, w, h } = bounds;
  const ink = spec.isDark ? spec.primaryText : '#18181B';
  const cardBg = spec.isDark ? 'rgba(255,255,255,0.08)' : '#FFFFFF';
  const headFill = styleId === 'stick_b2_handdrawn' ? '#FFF5E1' : styleId === 'stick_b3_retrotv' ? '#0B1E1F' : spec.surface;
  const glow = styleId === 'stick_b3_retrotv' ? accent : undefined;

  const drawProgress = shot.isWhiteboardDrawOn
    ? Math.min(1, localT / 0.55)
    : Math.min(1, localT / 0.25);

  const floorY = y + h - 36;
  const baseScale = Math.max(0.62, Math.min(1.18, h / 250));

  ctx.save();
  // Ground sketch line
  ctx.strokeStyle = spec.isDark ? `${accent}55` : 'rgba(24,24,27,0.18)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x + 12, floorY);
  ctx.lineTo(x + 12 + (w - 24) * drawProgress, floorY);
  ctx.stroke();

  let activePen = { penX: x + 12 + (w - 24) * drawProgress, penY: floorY };

  // Pose-specific choreography & source-grounded props
  if (shot.pose === 'comparing') {
    const leftX = x + w * 0.24;
    const rightX = x + w * 0.76;
    const cardW = Math.max(120, Math.min(260, w * 0.36));
    const cardH = Math.min(118, h * 0.42);
    const items = visualSpec.nodes.slice(0, 2);

    items.forEach((it, idx) => {
      const cxCard = idx === 0 ? x + w * 0.28 : x + w * 0.72;
      const col = idx === 0 ? accent : spec.secondaryAccent;
      ctx.save();
      ctx.globalAlpha = Math.min(1, drawProgress * 1.4);
      ctx.fillStyle = cardBg;
      ctx.strokeStyle = col;
      ctx.lineWidth = 2.5;
      roundRect(ctx, cxCard - cardW / 2, y + 18, cardW, cardH, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = spec.primaryText;
      ctx.font = `800 ${Math.max(12, Math.round(14 * baseScale))}px "Cairo", system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(clipCanvasText(ctx, it.label, cardW - 22), cxCard, y + 18 + cardH * 0.38);
      if (it.detail) {
        ctx.fillStyle = spec.secondaryText;
        ctx.font = '600 11px "Cairo", system-ui, sans-serif';
        ctx.fillText(clipCanvasText(ctx, it.detail, cardW - 22), cxCard, y + 18 + cardH * 0.72);
      }
      ctx.restore();
    });

    drawStickmanFigure(ctx, {
      cx: leftX,
      feetY: floorY,
      scale: baseScale * 0.9,
      strokeColor: ink,
      accentColor: accent,
      fillHead: headFill,
      pose: 'comparing',
      mood: shot.mood,
      elapsedSec,
      speaking: localT < 0.7,
      drawProgress,
      glowColor: glow,
    });
    activePen = drawStickmanFigure(ctx, {
      cx: rightX,
      feetY: floorY,
      scale: baseScale * 0.9,
      strokeColor: ink,
      accentColor: spec.secondaryAccent,
      fillHead: headFill,
      pose: 'comparing',
      mood: shot.mood,
      elapsedSec: elapsedSec + 1.2,
      flipX: true,
      drawProgress,
      glowColor: glow,
    });
  } else if (shot.pose === 'climbing') {
    const steps = shot.stepLabels.slice(0, 4);
    const stepW = Math.max(76, (w * 0.62) / Math.max(1, steps.length));
    const startX = isRtl ? x + w - 24 - stepW : x + w * 0.28;

    steps.forEach((lbl, idx) => {
      const frac = (idx + 1) / steps.length;
      const sh = Math.max(36, Math.min(h * 0.56, (h - 90) * frac));
      const sx = isRtl ? startX - idx * (stepW + 8) : startX + idx * (stepW + 8);
      const sy = floorY - sh;

      ctx.save();
      ctx.globalAlpha = Math.min(1, Math.max(0.15, (drawProgress - idx * 0.12) * 2.2));
      ctx.fillStyle = idx === steps.length - 1 ? accent : cardBg;
      ctx.strokeStyle = idx === steps.length - 1 ? accent : ink;
      ctx.lineWidth = 2;
      roundRect(ctx, sx, sy, stepW, sh, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = idx === steps.length - 1 ? (spec.id === 'stick_b3_retrotv' ? '#081018' : '#FFFFFF') : spec.primaryText;
      ctx.font = '700 11px "Cairo", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(clipCanvasText(ctx, lbl, stepW - 12), sx + stepW / 2, sy + 20);
      ctx.restore();
    });

    const climberX = isRtl ? startX + stepW * 0.5 : x + w * 0.18;
    activePen = drawStickmanFigure(ctx, {
      cx: climberX,
      feetY: floorY,
      scale: baseScale,
      strokeColor: ink,
      accentColor: accent,
      fillHead: headFill,
      pose: 'climbing',
      mood: 'excited',
      elapsedSec,
      speaking: true,
      flipX: isRtl,
      drawProgress,
      glowColor: glow,
    });
  } else {
    // Explaining / Celebrating / Thinking / Warning with topic whiteboard prop
    const actorX = isRtl ? x + w * 0.78 : x + w * 0.22;
    const boardW = Math.min(w * 0.52, 460);
    const boardH = Math.min(h * 0.62, 220);
    const boardX = isRtl ? x + 24 : x + w - boardW - 24;
    const boardY = y + Math.max(16, (floorY - y - boardH) * 0.35);

    // Draw topic-grounded whiteboard / card prop
    ctx.save();
    ctx.globalAlpha = Math.min(1, drawProgress * 1.4);
    ctx.fillStyle = cardBg;
    ctx.strokeStyle = shot.pose === 'warning' ? spec.accent : ink;
    ctx.lineWidth = styleId === 'stick_b9_whiteboard' ? 3 : 2.5;
    roundRect(ctx, boardX, boardY, boardW, boardH, 16);
    ctx.fill();
    ctx.stroke();

    // Accent strip
    ctx.fillStyle = accent;
    roundRect(ctx, boardX, boardY, boardW, 9, 4);
    ctx.fill();

    // Board headline / highlight term
    ctx.fillStyle = spec.primaryText;
    ctx.font = `800 ${Math.max(15, Math.round(20 * baseScale))}px "Cairo", system-ui, sans-serif`;
    ctx.textAlign = isRtl ? 'right' : 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(
      clipCanvasText(ctx, shot.boardTitle, boardW - 36),
      isRtl ? boardX + boardW - 18 : boardX + 18,
      boardY + 24
    );

    if (shot.boardMetric) {
      ctx.fillStyle = accent;
      ctx.font = `900 ${Math.max(26, Math.round(38 * baseScale))}px "Cairo", system-ui, sans-serif`;
      ctx.fillText(
        shot.boardMetric,
        isRtl ? boardX + boardW - 18 : boardX + 18,
        boardY + 58
      );
    }

    // Bullet points drawn directly from source
    const listStartY = shot.boardMetric ? boardY + 114 : boardY + 64;
    shot.stepLabels.slice(0, 3).forEach((lbl, idx) => {
      const ly = listStartY + idx * 30;
      if (ly > boardY + boardH - 22) return;
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(isRtl ? boardX + boardW - 22 : boardX + 22, ly + 8, 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = spec.secondaryText;
      ctx.font = '700 13px "Cairo", system-ui, sans-serif';
      ctx.fillText(
        clipCanvasText(ctx, lbl, boardW - 56),
        isRtl ? boardX + boardW - 36 : boardX + 36,
        ly
      );
    });

    // Source citation stamp inside corner of whiteboard
    ctx.fillStyle = accent;
    ctx.font = '700 10px monospace';
    ctx.textAlign = isRtl ? 'left' : 'right';
    ctx.fillText(`[${shot.sourceTag}]`, isRtl ? boardX + 14 : boardX + boardW - 14, boardY + boardH - 18);
    ctx.restore();

    // Pointer line connecting stickman hand toward the topic board
    if (drawProgress > 0.75 && (shot.pose === 'explaining' || shot.pose === 'celebrating')) {
      ctx.save();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.5;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.moveTo(actorX + (isRtl ? -44 : 44) * baseScale, floorY - 122 * baseScale);
      ctx.lineTo(isRtl ? boardX + boardW + 6 : boardX - 6, boardY + boardH * 0.45);
      ctx.stroke();
      ctx.restore();
    }

    // Speech / thought bubble above actor
    if (drawProgress > 0.6 && shot.speechText) {
      const bubW = Math.min(230, w * 0.34);
      const bubX = Math.max(x + 8, Math.min(x + w - bubW - 8, actorX - bubW / 2));
      const bubY = Math.max(y + 4, floorY - 195 * baseScale);
      ctx.save();
      ctx.fillStyle = cardBg;
      ctx.strokeStyle = shot.pose === 'warning' ? spec.accent : accent;
      ctx.lineWidth = 2;
      roundRect(ctx, bubX, bubY, bubW, 38, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = spec.primaryText;
      ctx.font = '700 11px "Cairo", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(clipCanvasText(ctx, shot.speechText, bubW - 18), bubX + bubW / 2, bubY + 19);
      ctx.restore();
    }

    activePen = drawStickmanFigure(ctx, {
      cx: actorX,
      feetY: floorY,
      scale: baseScale,
      strokeColor: ink,
      accentColor: accent,
      fillHead: headFill,
      pose: shot.pose,
      mood: shot.mood,
      elapsedSec,
      speaking: true,
      flipX: isRtl,
      drawProgress,
      glowColor: glow,
    });
  }

  // B5 Corner Presenter Avatar (pinned lip-synced character badge)
  if (shot.hasCornerPresenter) {
    const px = isRtl ? x + 52 : x + w - 52;
    const py = floorY - 46;
    ctx.save();
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(px, py, 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(px, py, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(px, py, 30, 0, Math.PI * 2);
    ctx.clip();
    drawStickmanFigure(ctx, {
      cx: px,
      feetY: py + 58,
      scale: 0.45,
      strokeColor: '#0F172A',
      accentColor: accent,
      fillHead: '#EEF2FF',
      pose: 'explaining',
      mood: 'excited',
      elapsedSec: elapsedSec * 1.3,
      speaking: true,
    });
    ctx.restore();
  }

  // B9 Pure-Code Whiteboard animated marker pen tip while drawing
  if (shot.isWhiteboardDrawOn && drawProgress < 0.99) {
    ctx.save();
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(activePen.penX, activePen.penY, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(activePen.penX, activePen.penY);
    ctx.lineTo(activePen.penX + 22, activePen.penY - 34);
    ctx.stroke();
    ctx.restore();
  }

  // Clean bottom handwritten/editorial caption bar
  const caption = shortPhrase(scene.narration || scene.subtitle || scene.headline, 12);
  if (caption) {
    ctx.save();
    ctx.font = '700 13px "Cairo", system-ui, sans-serif';
    const cw = Math.min(w - 32, ctx.measureText(caption).width + 28);
    const cxBar = x + (w - cw) / 2;
    const cyBar = floorY + 8;
    ctx.fillStyle = spec.isDark ? 'rgba(0,0,0,0.55)' : 'rgba(15,23,42,0.08)';
    roundRect(ctx, cxBar, cyBar, cw, 26, 8);
    ctx.fill();
    ctx.fillStyle = spec.isDark ? spec.primaryText : '#334155';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(clipCanvasText(ctx, caption, cw - 16), x + w / 2, cyBar + 13);
    ctx.restore();
  }

  ctx.restore();
}
