import { createSeededRng } from './huashuArtEngine';
import {
  drawStickmanBackdrop,
  drawStickmanSceneStage,
  isStickmanChannel,
  STICKMAN_DIRECTOR_STYLES,
  type StickmanStyleId,
} from './stickmanDirectorEngine';
import { Presentation, Slide, ThemeSpec } from './types';

export { isStickmanChannel, STICKMAN_DIRECTOR_STYLES };
export type { StickmanStyleId };

export type ExplainerChannelId =
  | 'none'
  | 'kurzgesagt'
  | 'vox'
  | '3blue1brown'
  | 'lemmino'
  | 'fern'
  | 'launch_3d'
  | 'cli_demo'
  | 'data_story'
  | StickmanStyleId;

export type ExplainerAspectRatio = '16:9' | '9:16' | '1:1' | '4:3';

export const EXPLAINER_ASPECT_OPTIONS: {
  id: ExplainerAspectRatio;
  labelAr: string;
  labelEn: string;
}[] = [
  { id: '16:9', labelAr: '16:9 (يوتيوب / عرض)', labelEn: '16:9 (YouTube HD)' },
  { id: '9:16', labelAr: '9:16 (شورتس / ريلز)', labelEn: '9:16 (Shorts / Reels)' },
  { id: '1:1', labelAr: '1:1 (مربع اجتماعي)', labelEn: '1:1 (Square Post)' },
  { id: '4:3', labelAr: '4:3 (أكاديمي كلاسيكي)', labelEn: '4:3 (Classic Deck)' },
];

export type ExplainerVisualKind =
  | 'orbit_system'
  | 'flow_diagram'
  | 'comparison_cards'
  | 'bar_chart'
  | 'timeline_track'
  | 'network_graph'
  | 'terminal_steps'
  | 'hero_emblem';

export interface ExplainerVisualNode {
  label: string;
  detail?: string;
  value?: number;
  badge?: string;
}

export interface ExplainerVisualSpec {
  visualKind: ExplainerVisualKind;
  highlightTerm: string;
  nodes: ExplainerVisualNode[];
  equationOrCode?: string;
  sourceRef: string;
}

export interface ExplainerChannelSpec {
  id: ExplainerChannelId;
  labelAr: string;
  labelEn: string;
  badge: string;
  descAr: string;
  descEn: string;
  isDark: boolean;
  bgStart: string;
  bgEnd: string;
  surface: string;
  primaryText: string;
  secondaryText: string;
  accent: string;
  secondaryAccent: string;
  tertiaryAccent: string;
  headingFont: string;
  bodyFont: string;
  defaultVisualKind: ExplainerVisualKind;
}

export const EXPLAINER_CHANNEL_STYLES: ExplainerChannelSpec[] = [
  {
    id: 'none',
    labelAr: 'افتراضي (بدون قالب قناة)',
    labelEn: 'Default (No Channel Style)',
    badge: 'OFF',
    descAr: 'يستخدم مظهر Cinetic أو الأسلوب الفني المختار حالياً.',
    descEn: 'Uses the active Cinetic look or art style.',
    isDark: true,
    bgStart: '#0B1120',
    bgEnd: '#111827',
    surface: '#1E293B',
    primaryText: '#F8FAFC',
    secondaryText: '#94A3B8',
    accent: '#38BDF8',
    secondaryAccent: '#F59E0B',
    tertiaryAccent: '#10B981',
    headingFont: 'Cairo',
    bodyFont: 'Cairo',
    defaultVisualKind: 'hero_emblem',
  },
  {
    id: 'kurzgesagt',
    labelAr: 'Kurzgesagt (فضائي ورسوم متجهة)',
    labelEn: 'Kurzgesagt (Cosmic Flat Vector)',
    badge: 'KZ',
    descAr: 'ألوان كونية مشرقة ومدارات كوكبية ورسوم مفاهيمية مبسطة.',
    descEn: 'Vibrant cosmic indigo, glowing flat-vector orbits, crisp concepts.',
    isDark: true,
    bgStart: '#0C1236',
    bgEnd: '#1E1B5E',
    surface: '#23206D',
    primaryText: '#FFFFFF',
    secondaryText: '#C7D2FE',
    accent: '#00E5FF',
    secondaryAccent: '#FF6B6B',
    tertiaryAccent: '#FFD166',
    headingFont: 'Cairo',
    bodyFont: 'Cairo',
    defaultVisualKind: 'orbit_system',
  },
  {
    id: 'vox',
    labelAr: 'Vox (وثائقي صحفي وهايلايتر)',
    labelEn: 'Vox (Editorial Paper & Tape)',
    badge: 'VOX',
    descAr: 'خلفية ورق دافئة ونقاط طباعة مع تمييز أصفر وإشارات مصدرية.',
    descEn: 'Warm newsprint paper, halftone dots, highlighter callouts, cited tape.',
    isDark: false,
    bgStart: '#F5EFE2',
    bgEnd: '#EAE1CC',
    surface: '#FFFDF7',
    primaryText: '#141413',
    secondaryText: '#524E46',
    accent: '#FFE033',
    secondaryAccent: '#E63946',
    tertiaryAccent: '#1D3557',
    headingFont: 'Cairo',
    bodyFont: 'Cairo',
    defaultVisualKind: 'comparison_cards',
  },
  {
    id: '3blue1brown',
    labelAr: '3Blue1Brown (رياضيات ومحاور مضيئة)',
    labelEn: '3Blue1Brown (Math Coordinate Grid)',
    badge: '3B1B',
    descAr: 'لوح داكن مع شبكة إحداثيات ومنحنيات ومتجهات سماوية وذهبية.',
    descEn: 'Deep chalkboard, glowing cyan/gold coordinate grid, vector curves.',
    isDark: true,
    bgStart: '#05070B',
    bgEnd: '#0E1420',
    surface: '#111827',
    primaryText: '#F8FAFC',
    secondaryText: '#9CC8DF',
    accent: '#58C4DD',
    secondaryAccent: '#FFFF00',
    tertiaryAccent: '#83C167',
    headingFont: 'Cairo',
    bodyFont: 'Cairo',
    defaultVisualKind: 'network_graph',
  },
  {
    id: 'lemmino',
    labelAr: 'LEMMiNO (وثائقي غامض ورادار)',
    labelEn: 'LEMMiNO (Atmospheric Documentary)',
    badge: 'LMN',
    descAr: 'أجواء وثائقية داكنة مع حلقات رادار دقيقة وتفاصيل زمنية متزنة.',
    descEn: 'Obsidian slate, subtle radar sweeps, cool telemetry lines, calm pacing.',
    isDark: true,
    bgStart: '#090D12',
    bgEnd: '#141C24',
    surface: '#1B2530',
    primaryText: '#E2E8F0',
    secondaryText: '#8FA3B8',
    accent: '#64D2FF',
    secondaryAccent: '#E2E8F0',
    tertiaryAccent: '#94A3B8',
    headingFont: 'Cairo',
    bodyFont: 'Cairo',
    defaultVisualKind: 'timeline_track',
  },
  {
    id: 'fern',
    labelAr: 'Fern (تحقيق ثلاثي الأبعاد أيزومتري)',
    labelEn: 'Fern (Isometric 3D Investigation)',
    badge: 'FERN',
    descAr: 'شبكة معمارية داكنة وكتل أيزومترية مضاءة بضوء كهرماني تحقيقي.',
    descEn: 'Dark architectural grid, isometric stacked layers, amber spotlight.',
    isDark: true,
    bgStart: '#091518',
    bgEnd: '#12292E',
    surface: '#163339',
    primaryText: '#F1F5F9',
    secondaryText: '#94B8BE',
    accent: '#F59E0B',
    secondaryAccent: '#2DD4BF',
    tertiaryAccent: '#FB7185',
    headingFont: 'Cairo',
    bodyFont: 'Cairo',
    defaultVisualKind: 'flow_diagram',
  },
  {
    id: 'launch_3d',
    labelAr: 'Tech Launch (إطلاق تقني ثلاثي الأبعاد)',
    labelEn: 'Tech Launch (Floating 3D Glass)',
    badge: '3D',
    descAr: 'بطاقات زجاجية عائمة بمنظور حديث وإضاءة حواف متوهجة.',
    descEn: 'Glossy dark canvas, floating glassmorphic perspective cards, neon rim.',
    isDark: true,
    bgStart: '#060612',
    bgEnd: '#141236',
    surface: '#1C1B3F',
    primaryText: '#FFFFFF',
    secondaryText: '#B8B8E0',
    accent: '#818CF8',
    secondaryAccent: '#38BDF8',
    tertiaryAccent: '#F472B6',
    headingFont: 'Cairo',
    bodyFont: 'Cairo',
    defaultVisualKind: 'hero_emblem',
  },
  {
    id: 'cli_demo',
    labelAr: 'CLI Demo (طرفية وأكواد حية)',
    labelEn: 'CLI Demo (Animated Terminal)',
    badge: 'CLI',
    descAr: 'نافذة طرفية تفاعلية تعرض الخطوات والأوامر والمعادلات المستخرجة.',
    descEn: 'Live terminal window typing source commands, formulas, and steps.',
    isDark: true,
    bgStart: '#0B0F14',
    bgEnd: '#161B22',
    surface: '#0D1117',
    primaryText: '#E6EDF3',
    secondaryText: '#8B949E',
    accent: '#3FB950',
    secondaryAccent: '#58A6FF',
    tertiaryAccent: '#D29922',
    headingFont: 'Cairo',
    bodyFont: 'Cairo',
    defaultVisualKind: 'terminal_steps',
  },
  {
    id: 'data_story',
    labelAr: 'Data Story (إنفوغرافيك وبيانات)',
    labelEn: 'Data Story (FT Infographic Charts)',
    badge: 'DATA',
    descAr: 'لوح بياني تحليلي يعرض الأرقام والمقارنات المستخرجة من المصدر.',
    descEn: 'Editorial salmon/cream canvas with animated bars and source metrics.',
    isDark: false,
    bgStart: '#FFF6EC',
    bgEnd: '#F5E6D3',
    surface: '#FFFFFF',
    primaryText: '#1F2933',
    secondaryText: '#5A6772',
    accent: '#0D7680',
    secondaryAccent: '#C93B2B',
    tertiaryAccent: '#D97706',
    headingFont: 'Cairo',
    bodyFont: 'Cairo',
    defaultVisualKind: 'bar_chart',
  },
  ...STICKMAN_DIRECTOR_STYLES,
];

export const EXPLAINER_VISUAL_KIND_LABELS: Record<
  ExplainerVisualKind,
  { ar: string; en: string }
> = {
  orbit_system: { ar: 'مدارات مفاهيمية', en: 'Orbit System' },
  flow_diagram: { ar: 'مخطط تدفق', en: 'Flow Diagram' },
  comparison_cards: { ar: 'بطاقات مقارنة', en: 'Comparison' },
  bar_chart: { ar: 'رسم بياني بالأعمدة', en: 'Bar Chart' },
  timeline_track: { ar: 'خط زمني', en: 'Timeline' },
  network_graph: { ar: 'شبكة علاقات', en: 'Network Graph' },
  terminal_steps: { ar: 'طرفية / معادلات', en: 'Terminal / Code' },
  hero_emblem: { ar: 'أيقونة محورية', en: 'Hero Emblem' },
};

export function getExplainerChannel(
  id?: ExplainerChannelId,
  customAccent?: string
): ExplainerChannelSpec {
  const base = EXPLAINER_CHANNEL_STYLES.find((c) => c.id === id) ?? EXPLAINER_CHANNEL_STYLES[0];
  const accentTrim = typeof customAccent === 'string' ? customAccent.trim() : '';
  if (accentTrim && /^#[0-9a-fA-F]{3,8}$/.test(accentTrim)) {
    return { ...base, accent: accentTrim };
  }
  return base;
}

export function getExplainerDimensions(aspect?: ExplainerAspectRatio): {
  width: number;
  height: number;
} {
  if (aspect === '9:16') return { width: 720, height: 1280 };
  if (aspect === '1:1') return { width: 960, height: 960 };
  if (aspect === '4:3') return { width: 1080, height: 810 };
  return { width: 1280, height: 720 };
}

// ==================== ZERO-API SOURCE-GROUNDED VISUAL EXTRACTOR ====================

function parseFirstNumber(text: string): number | undefined {
  const m = String(text || '').match(/(\d+(?:[.,]\d+)?)/);
  if (!m) return undefined;
  const n = Number(m[1].replace(',', '.'));
  return Number.isFinite(n) && n > 0 ? n : undefined;
}

function shortenPhrase(text: string, maxWords = 5): string {
  const words = String(text || '')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean);
  if (words.length <= maxWords) return words.join(' ');
  return `${words.slice(0, maxWords).join(' ')}…`;
}

export interface SourceVisualInput {
  headline: string;
  subtitle?: string;
  narration?: string;
  bullets?: string[];
  metric?: string;
  metricLabel?: string;
  layout?: string;
  sourceRef?: string;
  visualSpec?: ExplainerVisualSpec;
  backgroundImageDataUrl?: string;
}

/**
 * Guarantees every scene or slide has a real topic-grounded ExplainerVisualSpec
 * extracted strictly from its source content (never generic placeholder art).
 */
export function resolveSceneVisualSpec(
  scene: SourceVisualInput,
  channelId?: ExplainerChannelId
): ExplainerVisualSpec {
  if (scene.visualSpec && Array.isArray(scene.visualSpec.nodes) && scene.visualSpec.nodes.length > 0) {
    return {
      ...scene.visualSpec,
      sourceRef: scene.visualSpec.sourceRef || scene.sourceRef || 'S1',
      highlightTerm: scene.visualSpec.highlightTerm || shortenPhrase(scene.headline, 3),
    };
  }

  const ch = getExplainerChannel(channelId);
  const bullets = (scene.bullets || []).map((b) => b.trim()).filter(Boolean);
  const sourceText = [scene.headline, scene.subtitle, scene.narration, ...bullets]
    .filter(Boolean)
    .join(' — ');
  const sourceRef = (scene.sourceRef || 'S1').toUpperCase();
  const metricNum = parseFirstNumber(scene.metric || '');

  // Extract meaningful candidate nodes from bullets or sentences
  let nodes: ExplainerVisualNode[] = [];
  if (bullets.length > 0) {
    nodes = bullets.slice(0, 5).map((b, i) => ({
      label: shortenPhrase(b, 4),
      detail: b.length > 28 ? shortenPhrase(b, 9) : undefined,
      value: parseFirstNumber(b) ?? (metricNum ? Math.max(12, Math.round(metricNum * (1 - i * 0.16))) : 78 - i * 14),
      badge: `0${i + 1}`,
    }));
  } else {
    const clauses = String(scene.narration || scene.subtitle || scene.headline)
      .split(/[،,;:.!؟?\n—–-]+/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 6);
    const chosen = clauses.length > 0 ? clauses : [scene.headline];
    nodes = chosen.slice(0, 4).map((c, i) => ({
      label: shortenPhrase(c, 4),
      detail: shortenPhrase(c, 8),
      value: parseFirstNumber(c) ?? (metricNum && i === 0 ? metricNum : 86 - i * 15),
      badge: `0${i + 1}`,
    }));
  }

  if (metricNum && scene.metricLabel) {
    nodes.unshift({
      label: shortenPhrase(scene.metricLabel, 3),
      detail: scene.metric,
      value: metricNum,
      badge: scene.metric,
    });
    nodes = nodes.slice(0, 5);
  }

  // Pick visualKind that best fits the scene content + channel style
  let visualKind: ExplainerVisualKind = ch.id !== 'none' ? ch.defaultVisualKind : 'flow_diagram';
  if (scene.layout === 'big_stat' || (metricNum && nodes.some((n) => n.value && n.value > 0))) {
    visualKind = 'bar_chart';
  } else if (scene.layout === 'split_contrast' && nodes.length >= 2) {
    visualKind = 'comparison_cards';
  } else if (scene.layout === 'process_steps' && nodes.length >= 2) {
    visualKind = ch.id === 'lemmino' ? 'timeline_track' : ch.id === 'cli_demo' ? 'terminal_steps' : 'flow_diagram';
  } else if (scene.layout === 'quote_spotlight') {
    visualKind = ch.id === 'kurzgesagt' ? 'orbit_system' : 'hero_emblem';
  } else if (/[=∑∫√→]|function |const |npm |python |SELECT /i.test(sourceText)) {
    visualKind = 'terminal_steps';
  }

  const eqMatch = sourceText.match(/([A-Za-z0-9_α-ωΑ-Ω\s+\-*/^()]+=[^،,.]{2,26})/);
  const equationOrCode =
    eqMatch?.[1]?.trim() ||
    (ch.id === 'cli_demo'
      ? `source[${sourceRef}] -> "${shortenPhrase(scene.headline, 5)}"`
      : undefined);

  return {
    visualKind,
    highlightTerm: shortenPhrase(scene.metricLabel || scene.headline, 3),
    nodes: nodes.length > 0 ? nodes : [{ label: shortenPhrase(scene.headline, 4), value: 80, badge: '01' }],
    equationOrCode,
    sourceRef,
  };
}

// ==================== CANVAS HELPERS ====================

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

function easeOutBack(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

function easeOutCubic(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - x, 3);
}

function clipText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  const raw = String(text || '');
  if (ctx.measureText(raw).width <= maxWidth) return raw;
  let out = raw;
  while (out.length > 2 && ctx.measureText(`${out}…`).width > maxWidth) {
    out = out.slice(0, -1);
  }
  return `${out}…`;
}

// ==================== ICONIC CHANNEL BACKDROPS ====================

export function drawExplainerChannelBackdrop(
  ctx: CanvasRenderingContext2D,
  channelId: ExplainerChannelId | undefined,
  W: number,
  H: number,
  elapsedSec: number,
  seed = 77,
  customAccent?: string
): boolean {
  if (!channelId || channelId === 'none') return false;
  if (isStickmanChannel(channelId)) {
    drawStickmanBackdrop(ctx, channelId, W, H, elapsedSec, seed, customAccent);
    return true;
  }
  const ch = getExplainerChannel(channelId, customAccent);
  const rng = createSeededRng(seed);

  // Base gradient
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, ch.bgStart);
  grad.addColorStop(1, ch.bgEnd);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  if (channelId === 'kurzgesagt') {
    // Glowing cosmic nebula + soft stars + orbital arcs
    const neb1 = ctx.createRadialGradient(W * 0.78, H * 0.25, 20, W * 0.78, H * 0.25, W * 0.42);
    neb1.addColorStop(0, `${ch.secondaryAccent}28`);
    neb1.addColorStop(1, 'transparent');
    ctx.fillStyle = neb1;
    ctx.fillRect(0, 0, W, H);

    const neb2 = ctx.createRadialGradient(W * 0.22, H * 0.78, 20, W * 0.22, H * 0.78, W * 0.45);
    neb2.addColorStop(0, `${ch.accent}24`);
    neb2.addColorStop(1, 'transparent');
    ctx.fillStyle = neb2;
    ctx.fillRect(0, 0, W, H);

    for (let i = 0; i < 42; i++) {
      const sx = rng() * W;
      const sy = rng() * H;
      const sr = 1 + rng() * 2.2;
      const twinkle = 0.35 + 0.45 * Math.sin(elapsedSec * (1.2 + rng() * 2) + i);
      ctx.globalAlpha = twinkle;
      ctx.fillStyle = i % 5 === 0 ? ch.tertiaryAccent : '#FFFFFF';
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 0.16;
    ctx.strokeStyle = ch.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(W * 0.5, H * 0.52, W * 0.44, H * 0.32, -0.18, 0, Math.PI * 2);
    ctx.stroke();
  } else if (channelId === 'vox') {
    // Halftone editorial grid + diagonal accent tape corner
    ctx.fillStyle = '#000000';
    ctx.globalAlpha = 0.055;
    const step = 28;
    for (let y = 14; y < H; y += step) {
      for (let x = 14; x < W; x += step) {
        ctx.beginPath();
        ctx.arc(x, y, 1.35, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    // Signature Vox yellow tape bar along top
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = ch.accent;
    ctx.fillRect(0, 0, W, 10);
    ctx.globalAlpha = 0.12;
    ctx.fillStyle = ch.secondaryAccent;
    ctx.fillRect(W - 140, H - 140, 220, 220);
  } else if (channelId === '3blue1brown') {
    // Crisp mathematical coordinate plane + animated sine curve
    ctx.strokeStyle = '#58C4DD';
    ctx.globalAlpha = 0.14;
    ctx.lineWidth = 1;
    const step = 52;
    for (let x = 0; x < W; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y < H; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    // Main axes
    ctx.globalAlpha = 0.32;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(0, H * 0.5);
    ctx.lineTo(W, H * 0.5);
    ctx.moveTo(W * 0.5, 0);
    ctx.lineTo(W * 0.5, H);
    ctx.stroke();
    // Subtle drifting harmonic wave
    ctx.globalAlpha = 0.2;
    ctx.strokeStyle = ch.secondaryAccent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 8) {
      const y = H * 0.78 + Math.sin(x * 0.012 + elapsedSec * 1.4) * 28;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  } else if (channelId === 'lemmino') {
    // Atmospheric radar rings + faint sweeping hand
    const cx = W * 0.75;
    const cy = H * 0.5;
    ctx.strokeStyle = ch.accent;
    for (let r = 80; r <= Math.max(W, H) * 0.55; r += 90) {
      ctx.globalAlpha = 0.075;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    const sweepAngle = elapsedSec * 0.45;
    ctx.globalAlpha = 0.14;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(sweepAngle) * W * 0.5, cy + Math.sin(sweepAngle) * W * 0.5);
    ctx.stroke();
    // Faint horizontal scanlines
    ctx.globalAlpha = 0.04;
    ctx.fillStyle = '#FFFFFF';
    for (let y = 0; y < H; y += 6) {
      ctx.fillRect(0, y, W, 1);
    }
  } else if (channelId === 'fern') {
    // Isometric diamond grid + warm amber spotlight
    ctx.strokeStyle = ch.secondaryAccent;
    ctx.globalAlpha = 0.1;
    ctx.lineWidth = 1;
    const sp = 68;
    for (let i = -H; i < W + H; i += sp) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + H * 1.6, H);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i - H * 1.6, H);
      ctx.stroke();
    }
    const spot = ctx.createRadialGradient(W * 0.5, 0, 30, W * 0.5, H * 0.3, W * 0.6);
    spot.addColorStop(0, `${ch.accent}2B`);
    spot.addColorStop(1, 'transparent');
    ctx.globalAlpha = 1;
    ctx.fillStyle = spot;
    ctx.fillRect(0, 0, W, H);
  } else if (channelId === 'launch_3d') {
    // Glossy aurora rim glow + subtle floating perspective frame
    const glow = ctx.createRadialGradient(W * 0.3, H * 0.2, 10, W * 0.3, H * 0.2, W * 0.55);
    glow.addColorStop(0, `${ch.accent}35`);
    glow.addColorStop(1, 'transparent');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    const glow2 = ctx.createRadialGradient(W * 0.8, H * 0.8, 10, W * 0.8, H * 0.8, W * 0.5);
    glow2.addColorStop(0, `${ch.tertiaryAccent}25`);
    glow2.addColorStop(1, 'transparent');
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1.5;
    roundRect(ctx, W * 0.04, H * 0.05, W * 0.92, H * 0.9, 28);
    ctx.stroke();
  } else if (channelId === 'cli_demo') {
    // Subtle monospace matrix dots + top terminal accent strip
    ctx.fillStyle = ch.accent;
    ctx.globalAlpha = 0.85;
    ctx.fillRect(0, 0, W, 5);
    ctx.globalAlpha = 0.06;
    for (let y = 26; y < H; y += 34) {
      for (let x = 26; x < W; x += 34) {
        ctx.fillRect(x, y, 2, 2);
      }
    }
  } else if (channelId === 'data_story') {
    // Financial Times / NYT style ruled paper background
    ctx.fillStyle = ch.secondaryAccent;
    ctx.globalAlpha = 0.95;
    ctx.fillRect(0, 0, W, 8);
    ctx.strokeStyle = 'rgba(31,41,51,0.08)';
    ctx.globalAlpha = 1;
    ctx.lineWidth = 1;
    for (let y = 80; y < H; y += 56) {
      ctx.beginPath();
      ctx.moveTo(40, y);
      ctx.lineTo(W - 40, y);
      ctx.stroke();
    }
  }

  ctx.restore();
  return true;
}

// ==================== SOURCE-GROUNDED TOPIC VISUAL RENDERER ====================

export interface VisualBounds {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Draws an animated, topic-grounded visual illustration/diagram straight from the scene's
 * real source nodes, metrics, equations, and citation ref.
 */
export function drawExplainerTopicVisual(
  ctx: CanvasRenderingContext2D,
  spec: ExplainerVisualSpec,
  channelId: ExplainerChannelId | undefined,
  bounds: VisualBounds,
  localT: number,
  elapsedSec: number,
  isRtl: boolean,
  customAccent?: string
) {
  const ch = getExplainerChannel(channelId, customAccent);
  const anim = easeOutCubic(Math.min(1, localT / 0.45));
  const { x, y, w, h } = bounds;
  const cx = x + w / 2;
  const cy = y + h / 2;
  const nodes = spec.nodes.slice(0, 5);
  const cardBg = ch.isDark ? 'rgba(255,255,255,0.075)' : 'rgba(255,255,255,0.92)';
  const cardBorder = ch.isDark ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.15)';
  const colors = [ch.accent, ch.secondaryAccent, ch.tertiaryAccent, '#38BDF8', '#A78BFA'];

  ctx.save();
  ctx.globalAlpha = Math.max(0.05, anim);

  if (spec.visualKind === 'orbit_system') {
    const outerR = Math.min(w, h) * 0.36;
    const innerR = Math.min(w, h) * 0.16;

    // Orbit rings
    ctx.strokeStyle = ch.isDark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.16)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Core glowing planet/concept
    const coreGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, innerR * 1.15);
    coreGrad.addColorStop(0, ch.accent);
    coreGrad.addColorStop(1, ch.secondaryAccent);
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, innerR * easeOutBack(anim), 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = ch.id === 'vox' ? '#141413' : '#08101F';
    ctx.font = `800 ${Math.max(13, Math.round(innerR * 0.25))}px "Cairo", system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(clipText(ctx, spec.highlightTerm, innerR * 1.75), cx, cy);

    // Orbiting source nodes
    nodes.forEach((node, idx) => {
      const baseAngle = (idx / Math.max(1, nodes.length)) * Math.PI * 2 - Math.PI / 2;
      const angle = baseAngle + elapsedSec * 0.22;
      const nx = cx + Math.cos(angle) * outerR;
      const ny = cy + Math.sin(angle) * outerR;
      const nodePop = easeOutBack(Math.min(1, Math.max(0, localT - idx * 0.06) / 0.35));
      const nr = Math.max(24, Math.min(44, Math.min(w, h) * 0.085)) * nodePop;

      // Connector beam
      ctx.strokeStyle = `${colors[idx % colors.length]}66`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * innerR, cy + Math.sin(angle) * innerR);
      ctx.lineTo(nx, ny);
      ctx.stroke();

      // Planet dot
      ctx.fillStyle = colors[idx % colors.length];
      ctx.beginPath();
      ctx.arc(nx, ny, nr * 0.52, 0, Math.PI * 2);
      ctx.fill();

      // Label pill below/beside node
      ctx.font = `700 ${Math.max(11, Math.round(Math.min(w, h) * 0.032))}px "Cairo", system-ui, sans-serif`;
      const labelTxt = clipText(ctx, node.label, 145);
      const tw = ctx.measureText(labelTxt).width + 18;
      ctx.fillStyle = cardBg;
      ctx.strokeStyle = colors[idx % colors.length];
      ctx.lineWidth = 1.5;
      roundRect(ctx, nx - tw / 2, ny + nr * 0.42, tw, 26, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ch.primaryText;
      ctx.fillText(labelTxt, nx, ny + nr * 0.42 + 13);
    });
  } else if (spec.visualKind === 'bar_chart') {
    const padX = 24;
    const padTop = 36;
    const padBot = 44;
    const chartW = w - padX * 2;
    const chartH = h - padTop - padBot;
    const maxVal = Math.max(1, ...nodes.map((n) => n.value ?? 50));
    const barGap = Math.max(12, Math.round(chartW * 0.05));
    const barW = Math.max(24, (chartW - barGap * (nodes.length - 1)) / Math.max(1, nodes.length));

    // Container card
    ctx.fillStyle = cardBg;
    ctx.strokeStyle = cardBorder;
    ctx.lineWidth = 1.5;
    roundRect(ctx, x, y, w, h, 18);
    ctx.fill();
    ctx.stroke();

    // Baseline
    const baseY = y + padTop + chartH;
    ctx.strokeStyle = ch.secondaryText;
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    ctx.moveTo(x + padX, baseY);
    ctx.lineTo(x + w - padX, baseY);
    ctx.stroke();
    ctx.globalAlpha = anim;

    nodes.forEach((node, idx) => {
      const val = node.value ?? 50;
      const frac = Math.max(0.12, val / maxVal);
      const grow = easeOutBack(Math.min(1, Math.max(0, localT - idx * 0.07) / 0.42));
      const bh = Math.max(18, chartH * frac * grow);
      const bx = x + padX + idx * (barW + barGap);
      const by = baseY - bh;

      ctx.fillStyle = colors[idx % colors.length];
      roundRect(ctx, bx, by, barW, bh, 8);
      ctx.fill();

      // Value on top
      ctx.fillStyle = ch.primaryText;
      ctx.font = '800 14px "Cairo", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(node.badge && /\d/.test(node.badge) ? node.badge : String(Math.round(val)), bx + barW / 2, by - 6);

      // Label underneath
      ctx.fillStyle = ch.secondaryText;
      ctx.font = '700 11px "Cairo", system-ui, sans-serif';
      ctx.textBaseline = 'top';
      ctx.fillText(clipText(ctx, node.label, barW + barGap * 0.7), bx + barW / 2, baseY + 10);
    });
  } else if (spec.visualKind === 'flow_diagram') {
    const count = nodes.length;
    const vertical = h > w * 1.15;
    const gap = vertical ? 18 : 20;
    const stepW = vertical ? w - 24 : (w - gap * (count - 1)) / Math.max(1, count);
    const stepH = vertical ? (h - gap * (count - 1)) / Math.max(1, count) : Math.min(180, h * 0.62);

    nodes.forEach((node, idx) => {
      const orderIdx = isRtl && !vertical ? count - 1 - idx : idx;
      const sx = vertical ? x + 12 : x + orderIdx * (stepW + gap);
      const sy = vertical ? y + idx * (stepH + gap) : cy - stepH / 2;
      const pop = easeOutCubic(Math.min(1, Math.max(0, localT - idx * 0.08) / 0.35));

      ctx.save();
      ctx.globalAlpha = pop;
      ctx.translate(0, (1 - pop) * 16);

      // Card
      ctx.fillStyle = cardBg;
      ctx.strokeStyle = colors[idx % colors.length];
      ctx.lineWidth = 2;
      roundRect(ctx, sx, sy, stepW, stepH, 16);
      ctx.fill();
      ctx.stroke();

      // Step badge
      ctx.fillStyle = colors[idx % colors.length];
      roundRect(ctx, sx + 14, sy + 14, 34, 24, 7);
      ctx.fill();
      ctx.fillStyle = ch.id === 'vox' ? '#141413' : '#06101C';
      ctx.font = '800 12px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(idx + 1).padStart(2, '0'), sx + 31, sy + 26);

      // Text
      ctx.fillStyle = ch.primaryText;
      ctx.font = `800 ${Math.max(13, Math.round(Math.min(stepW, stepH) * 0.14))}px "Cairo", system-ui, sans-serif`;
      ctx.textAlign = isRtl ? 'right' : 'left';
      ctx.fillText(clipText(ctx, node.label, stepW - 28), isRtl ? sx + stepW - 14 : sx + 14, sy + stepH * 0.56);

      if (node.detail) {
        ctx.fillStyle = ch.secondaryText;
        ctx.font = '600 11px "Cairo", system-ui, sans-serif';
        ctx.fillText(clipText(ctx, node.detail, stepW - 28), isRtl ? sx + stepW - 14 : sx + 14, sy + stepH * 0.78);
      }

      // Connector arrow to next card
      if (idx < count - 1) {
        ctx.fillStyle = ch.accent;
        if (vertical) {
          const ax = sx + stepW / 2;
          const ay = sy + stepH + gap / 2;
          ctx.beginPath();
          ctx.arc(ax, ay, 4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const ax = isRtl ? sx - gap / 2 : sx + stepW + gap / 2;
          const ay = sy + stepH / 2;
          ctx.beginPath();
          ctx.arc(ax, ay, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    });
  } else if (spec.visualKind === 'comparison_cards') {
    const pair = nodes.slice(0, 2);
    if (pair.length === 1) pair.push({ label: spec.highlightTerm, detail: `[${spec.sourceRef}]`, badge: 'B' });
    const gap = 22;
    const vertical = h > w * 1.1;
    const cw = vertical ? w : (w - gap) / 2;
    const chH = vertical ? (h - gap) / 2 : Math.min(h, 240);

    pair.forEach((item, idx) => {
      const px = vertical ? x : x + idx * (cw + gap);
      const py = vertical ? y + idx * (chH + gap) : cy - chH / 2;
      const accent = idx === 0 ? ch.accent : ch.secondaryAccent;

      ctx.fillStyle = cardBg;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.5;
      roundRect(ctx, px, py, cw, chH, 16);
      ctx.fill();
      ctx.stroke();

      // Header bar
      ctx.fillStyle = accent;
      roundRect(ctx, px, py, cw, 10, 4);
      ctx.fill();

      ctx.fillStyle = ch.primaryText;
      ctx.font = '800 18px "Cairo", system-ui, sans-serif';
      ctx.textAlign = isRtl ? 'right' : 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(clipText(ctx, item.label, cw - 36), isRtl ? px + cw - 18 : px + 18, py + 30);

      ctx.fillStyle = ch.secondaryText;
      ctx.font = '600 13px "Cairo", system-ui, sans-serif';
      ctx.fillText(
        clipText(ctx, item.detail || `[${spec.sourceRef}]`, cw - 36),
        isRtl ? px + cw - 18 : px + 18,
        py + 70
      );
    });
  } else if (spec.visualKind === 'timeline_track') {
    const lineY = cy;
    ctx.strokeStyle = ch.accent;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + 24, lineY);
    ctx.lineTo(x + 24 + (w - 48) * anim, lineY);
    ctx.stroke();

    nodes.forEach((node, idx) => {
      const frac = nodes.length === 1 ? 0.5 : idx / (nodes.length - 1);
      const nx = x + 36 + frac * (w - 72);
      const above = idx % 2 === 0;
      const ny = above ? lineY - 56 : lineY + 56;
      const accent = colors[idx % colors.length];

      ctx.strokeStyle = accent;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(nx, lineY);
      ctx.lineTo(nx, ny);
      ctx.stroke();

      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(nx, lineY, 8, 0, Math.PI * 2);
      ctx.fill();

      const bw = Math.min(180, w / Math.max(2, nodes.length - 0.5));
      ctx.fillStyle = cardBg;
      ctx.strokeStyle = cardBorder;
      ctx.lineWidth = 1.5;
      roundRect(ctx, nx - bw / 2, above ? ny - 46 : ny, bw, 46, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = ch.primaryText;
      ctx.font = '700 12px "Cairo", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(clipText(ctx, node.label, bw - 14), nx, (above ? ny - 46 : ny) + 23);
    });
  } else if (spec.visualKind === 'network_graph') {
    const pts = nodes.map((node, i) => {
      const ang = (i / Math.max(1, nodes.length)) * Math.PI * 2 + elapsedSec * 0.14;
      const rx = w * 0.34;
      const ry = h * 0.32;
      return {
        node,
        x: cx + Math.cos(ang) * rx,
        y: cy + Math.sin(ang) * ry,
      };
    });

    // Connecting constellation edges
    ctx.strokeStyle = ch.accent;
    ctx.lineWidth = 1.6;
    for (let i = 0; i < pts.length; i++) {
      const next = pts[(i + 1) % pts.length];
      ctx.globalAlpha = 0.45 * anim;
      ctx.beginPath();
      ctx.moveTo(pts[i].x, pts[i].y);
      ctx.lineTo(next.x, next.y);
      ctx.stroke();

      ctx.globalAlpha = 0.25 * anim;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(pts[i].x, pts[i].y);
      ctx.stroke();
    }
    ctx.globalAlpha = anim;

    // Central concept node
    ctx.fillStyle = ch.accent;
    ctx.beginPath();
    ctx.arc(cx, cy, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#06101C';
    ctx.font = '800 11px "Cairo", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(clipText(ctx, spec.highlightTerm, 42), cx, cy);

    pts.forEach((p, idx) => {
      ctx.fillStyle = cardBg;
      ctx.strokeStyle = colors[idx % colors.length];
      ctx.lineWidth = 2;
      const lw = Math.min(150, Math.max(96, w * 0.24));
      roundRect(ctx, p.x - lw / 2, p.y - 18, lw, 36, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ch.primaryText;
      ctx.font = '700 12px "Cairo", system-ui, sans-serif';
      ctx.fillText(clipText(ctx, p.node.label, lw - 16), p.x, p.y);
    });
  } else if (spec.visualKind === 'terminal_steps') {
    // macOS-style CLI window with live typing animation
    ctx.fillStyle = '#0D1117';
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 1.5;
    roundRect(ctx, x, y, w, h, 14);
    ctx.fill();
    ctx.stroke();

    // Window header bar
    ctx.fillStyle = '#161B22';
    roundRect(ctx, x, y, w, 34, 14);
    ctx.fill();
    const dotColors = ['#FF5F56', '#FFBD2E', '#27C93F'];
    dotColors.forEach((dc, i) => {
      ctx.fillStyle = dc;
      ctx.beginPath();
      ctx.arc(x + 20 + i * 18, y + 17, 5, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = '#8B949E';
    ctx.font = '600 11px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`explainer · [${spec.sourceRef}]`, cx, y + 17);

    const lines = [
      `$ analyze --source ${spec.sourceRef} --topic "${spec.highlightTerm}"`,
      ...(spec.equationOrCode ? [`> ${spec.equationOrCode}`] : []),
      ...nodes.map((n, i) => `✓ [${i + 1}] ${n.label}${n.detail ? ` — ${n.detail}` : ''}`),
    ];

    const visibleCharsRatio = Math.min(1, localT / 0.72);
    let totalLen = lines.reduce((acc, l) => acc + l.length, 0);
    let charBudget = Math.max(12, Math.round(totalLen * visibleCharsRatio));

    ctx.textAlign = 'left';
    ctx.font = '600 14px ui-monospace, SFMono-Regular, Menlo, monospace';
    lines.forEach((line, idx) => {
      if (charBudget <= 0) return;
      const shown = line.slice(0, charBudget);
      charBudget -= line.length;
      const ly = y + 60 + idx * 32;
      if (ly > y + h - 22) return;
      ctx.fillStyle = line.startsWith('$')
        ? ch.accent
        : line.startsWith('>')
          ? ch.secondaryAccent
          : '#E6EDF3';
      ctx.fillText(clipText(ctx, shown, w - 40), x + 20, ly);
    });
  } else {
    // hero_emblem: layered concentric topic emblem + key concept badges
    const r = Math.min(w, h) * 0.28;
    for (let ring = 3; ring >= 1; ring--) {
      ctx.strokeStyle = colors[ring % colors.length];
      ctx.globalAlpha = 0.22 * anim;
      ctx.lineWidth = ring === 1 ? 3 : 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, r * (0.65 + ring * 0.28) + Math.sin(elapsedSec + ring) * 4, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = anim;
    const emblemGrad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    emblemGrad.addColorStop(0, ch.accent);
    emblemGrad.addColorStop(1, ch.secondaryAccent);
    ctx.fillStyle = emblemGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = ch.id === 'vox' ? '#141413' : '#08101F';
    ctx.font = `900 ${Math.max(16, Math.round(r * 0.28))}px "Cairo", system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(clipText(ctx, spec.highlightTerm, r * 1.25), cx, cy);

    // Floating source pills around the emblem
    nodes.slice(0, 3).forEach((n, idx) => {
      const py = y + h * 0.2 + idx * (h * 0.28);
      const px = isRtl ? x + 20 : x + w - 190;
      const bw = 170;
      ctx.fillStyle = cardBg;
      ctx.strokeStyle = colors[idx % colors.length];
      ctx.lineWidth = 1.5;
      roundRect(ctx, px, py, bw, 36, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ch.primaryText;
      ctx.font = '700 12px "Cairo", system-ui, sans-serif';
      ctx.fillText(clipText(ctx, n.label, bw - 16), px + bw / 2, py + 18);
    });
  }

  ctx.restore();
}

// ==================== STANDALONE SOURCE-GROUNDED PNG IMAGE GENERATOR ====================

export async function renderExplainerSceneImagePng(
  scene: SourceVisualInput,
  channelId: ExplainerChannelId | undefined,
  aspect: ExplainerAspectRatio = '16:9',
  isRtl = true,
  customAccent?: string
): Promise<{ blob: Blob; url: string; dataUrl: string; spec: ExplainerVisualSpec }> {
  const effectiveChannel: ExplainerChannelId =
    channelId && channelId !== 'none' ? channelId : 'kurzgesagt';
  const ch = getExplainerChannel(effectiveChannel, customAccent);
  const { width: W, height: H } = getExplainerDimensions(aspect);
  const spec = resolveSceneVisualSpec(scene, effectiveChannel);

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable.');

  drawExplainerChannelBackdrop(ctx, effectiveChannel, W, H, 1.4, 77, customAccent);

  const pad = Math.round(Math.min(W, H) * 0.055);
  // Top channel badge + source ref
  ctx.save();
  ctx.fillStyle = ch.accent;
  roundRect(ctx, isRtl ? W - pad - 120 : pad, pad, 120, 30, 8);
  ctx.fill();
  ctx.fillStyle = ch.id === 'vox' ? '#141413' : '#08101F';
  ctx.font = '900 12px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${ch.badge} · [${spec.sourceRef}]`, isRtl ? W - pad - 60 : pad + 60, pad + 15);

  // Title & subtitle grounded in source
  ctx.textAlign = isRtl ? 'right' : 'left';
  ctx.fillStyle = ch.primaryText;
  const titleSize = aspect === '9:16' ? 36 : aspect === '1:1' ? 34 : 42;
  ctx.font = `900 ${titleSize}px "Cairo", system-ui, sans-serif`;
  ctx.textBaseline = 'top';
  ctx.fillText(clipText(ctx, scene.headline, W - pad * 2), isRtl ? W - pad : pad, pad + 48);

  if (scene.subtitle) {
    ctx.fillStyle = ch.secondaryText;
    ctx.font = `600 ${aspect === '9:16' ? 19 : 20}px "Cairo", system-ui, sans-serif`;
    ctx.fillText(clipText(ctx, scene.subtitle, W - pad * 2), isRtl ? W - pad : pad, pad + 48 + titleSize + 14);
  }
  ctx.restore();

  // Source-grounded visual diagram (+ optional AI/web topic photograph side-by-side)
  const visualTop = aspect === '9:16' ? pad + 185 : pad + 144;
  const visualBottom = H - pad - 24;
  const visualW = W - pad * 2;
  const visualH = Math.max(200, visualBottom - visualTop);

  let loadedImg: HTMLImageElement | null = null;
  if (scene.backgroundImageDataUrl) {
    loadedImg = await new Promise<HTMLImageElement | null>((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = scene.backgroundImageDataUrl!;
    });
  }

  if (loadedImg) {
    const gapPx = 18;
    const isPort = aspect === '9:16';
    const box = isPort
      ? { x: pad, y: visualTop, w: visualW, h: Math.round(visualH * 0.44) }
      : {
          x: isRtl ? pad : pad + visualW - Math.round(visualW * 0.44),
          y: visualTop,
          w: Math.round(visualW * 0.44),
          h: visualH,
        };
    const diagBox = isPort
      ? { x: pad, y: visualTop + box.h + gapPx, w: visualW, h: Math.max(120, visualH - box.h - gapPx) }
      : {
          x: isRtl ? pad + box.w + gapPx : pad,
          y: visualTop,
          w: visualW - box.w - gapPx,
          h: visualH,
        };

    const iw = loadedImg.naturalWidth || loadedImg.width || box.w;
    const ih = loadedImg.naturalHeight || loadedImg.height || box.h;
    const sc = Math.max(box.w / iw, box.h / ih);
    ctx.save();
    roundRect(ctx, box.x, box.y, box.w, box.h, 16);
    ctx.clip();
    ctx.drawImage(
      loadedImg,
      box.x + (box.w - iw * sc) / 2,
      box.y + (box.h - ih * sc) / 2,
      iw * sc,
      ih * sc
    );
    ctx.restore();
    ctx.strokeStyle = `${ch.accent}88`;
    ctx.lineWidth = 2;
    roundRect(ctx, box.x, box.y, box.w, box.h, 16);
    ctx.stroke();

    if (isStickmanChannel(effectiveChannel)) {
      drawStickmanSceneStage(
        ctx,
        scene,
        effectiveChannel,
        spec,
        diagBox,
        1,
        1.4,
        isRtl,
        customAccent
      );
    } else {
      drawExplainerTopicVisual(
        ctx,
        spec,
        effectiveChannel,
        diagBox,
        1,
        1.4,
        isRtl,
        customAccent
      );
    }
  } else {
    if (isStickmanChannel(effectiveChannel)) {
      drawStickmanSceneStage(
        ctx,
        scene,
        effectiveChannel,
        spec,
        { x: pad, y: visualTop, w: visualW, h: visualH },
        1,
        1.4,
        isRtl,
        customAccent
      );
    } else {
      drawExplainerTopicVisual(
        ctx,
        spec,
        effectiveChannel,
        { x: pad, y: visualTop, w: visualW, h: visualH },
        1,
        1.4,
        isRtl,
        customAccent
      );
    }
  }

  // Convert to PNG blob + dataUrl
  const dataUrl = canvas.toDataURL('image/png');
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('PNG export failed'))), 'image/png');
  });
  const url = URL.createObjectURL(blob);
  return { blob, url, dataUrl, spec };
}

// ==================== PRESENTATION THEME & SLIDE BUILDERS ====================

export function buildThemeFromExplainerChannel(channelId: ExplainerChannelId): ThemeSpec {
  const ch = getExplainerChannel(channelId === 'none' ? 'kurzgesagt' : channelId);
  return {
    id: `explainer_${ch.id}`,
    name: ch.labelEn,
    category: 'Explainer Video',
    background: ch.bgStart,
    surface: ch.surface,
    primaryText: ch.primaryText,
    secondaryText: ch.secondaryText,
    accent: ch.accent,
    chartPalette: [ch.accent, ch.secondaryAccent, ch.tertiaryAccent, ch.primaryText],
    headingFont: ch.headingFont,
    bodyFont: ch.bodyFont,
  };
}

export function applyExplainerChannelToPresentation(
  presentation: Presentation,
  channelId: ExplainerChannelId
): Presentation {
  const theme = buildThemeFromExplainerChannel(channelId);
  const ch = getExplainerChannel(channelId === 'none' ? 'kurzgesagt' : channelId);
  return {
    ...presentation,
    theme,
    slides: presentation.slides.map((s) => ({
      ...s,
      backgroundColor: theme.background,
      backgroundGradient: `linear-gradient(135deg, ${ch.bgStart}, ${ch.bgEnd})`,
      elements: s.elements.map((el) => {
        if (el.type === 'text') {
          return {
            ...el,
            color: el.fontSize >= 24 ? theme.primaryText : theme.secondaryText,
          };
        }
        return el;
      }),
    })),
    updatedAt: new Date().toISOString(),
  };
}

export function buildExplainerSlide(
  scene: SourceVisualInput,
  imageDataUrl: string,
  channelId: ExplainerChannelId,
  slideWidth = 960,
  slideHeight = 540
): Slide {
  const ch = getExplainerChannel(channelId === 'none' ? 'kurzgesagt' : channelId);
  const ref = scene.sourceRef || 'S1';
  return {
    id: `exp_sld_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    title: scene.headline || ch.labelEn,
    layout: 'title_only',
    backgroundColor: ch.bgStart,
    transition: { kind: 'fade', durationMs: 550 },
    notes: `${scene.narration || scene.subtitle || ''}\n[Source: ${ref} · Style: ${ch.labelEn}]`.trim(),
    elements: [
      {
        id: `exp_img_${Date.now().toString(36)}`,
        type: 'image',
        x: 0,
        y: 0,
        width: slideWidth,
        height: slideHeight,
        rotation: 0,
        opacity: 1,
        zIndex: 1,
        src: imageDataUrl,
        alt: scene.headline || ch.labelEn,
        objectFit: 'cover',
        borderRadius: 0,
      },
    ],
  };
}
