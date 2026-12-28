import { Presentation, ThemeSpec } from './types';

// Inspired by https://github.com/alchaincyf/huashu-art-motion
// Deterministic code-driven Art Style Recipes, Explainer Video Grammars,
// Procedural Audio Soundscapes, and Presentation Theme Presets.

export type HuashuArtStyleId =
  | 'none'
  | 'van_gogh_impasto'
  | 'monet_ripples'
  | 'bauhaus_geo'
  | 'ukiyo_ink'
  | 'pixel_arcade'
  | 'minimal_blueprint';

export type HuashuGrammarId =
  | 'kinetic_type'
  | 'three_b_one_b'
  | 'vox_collage'
  | 'whiteboard'
  | 'kurzgesagt'
  | 'keynote_ui'
  | 'finance_charts';

export type HuashuSoundscapeId =
  | 'cinema_pad'
  | 'impressionist_piano'
  | 'math_pluck'
  | 'editorial_tick'
  | 'lofi_sketch'
  | 'deep_cosmos';

export interface HuashuArtStyleSpec {
  id: HuashuArtStyleId;
  labelAr: string;
  labelEn: string;
  palette: {
    background: string;
    surface: string;
    primaryText: string;
    secondaryText: string;
    accent: string;
    secondaryAccent: string;
    chartPalette: string[];
  };
  headingFont: string;
  bodyFont: string;
  defaultSoundscape: HuashuSoundscapeId;
  defaultGrammar: HuashuGrammarId;
  isDark: boolean;
}

export interface HuashuGrammarSpec {
  id: HuashuGrammarId;
  labelAr: string;
  labelEn: string;
  descAr: string;
  descEn: string;
  recommendedSoundscape: HuashuSoundscapeId;
  voiceMoodAr: string;
  voiceMoodEn: string;
}

export interface HuashuSoundscapeSpec {
  id: HuashuSoundscapeId;
  labelAr: string;
  labelEn: string;
  rootHz: number;
  chordRatios: number[];
  pulseHz: number;
  waveType: OscillatorType;
  filterHz: number;
  pulseGain: number;
  padGain: number;
}

export const HUASHU_ART_STYLES: HuashuArtStyleSpec[] = [
  {
    id: 'none',
    labelAr: 'افتراضي (Cinetic نظيف)',
    labelEn: 'Default (Clean Cinetic)',
    palette: {
      background: '#0B1120',
      surface: '#111827',
      primaryText: '#F8FAFC',
      secondaryText: '#94A3B8',
      accent: '#38BDF8',
      secondaryAccent: '#F59E0B',
      chartPalette: ['#38BDF8', '#F59E0B', '#10B981', '#818CF8'],
    },
    headingFont: 'Cairo',
    bodyFont: 'Tajawal',
    defaultSoundscape: 'cinema_pad',
    defaultGrammar: 'kinetic_type',
    isDark: true,
  },
  {
    id: 'van_gogh_impasto',
    labelAr: 'فان غوخ إمباستو (فرش دوّامية)',
    labelEn: 'Van Gogh Impasto',
    palette: {
      background: '#0F1E3A',
      surface: '#162A4D',
      primaryText: '#FEF3C7',
      secondaryText: '#CBD5E1',
      accent: '#FBBF24',
      secondaryAccent: '#60A5FA',
      chartPalette: ['#FBBF24', '#60A5FA', '#F59E0B', '#38BDF8'],
    },
    headingFont: 'Cairo',
    bodyFont: 'Tajawal',
    defaultSoundscape: 'impressionist_piano',
    defaultGrammar: 'kinetic_type',
    isDark: true,
  },
  {
    id: 'monet_ripples',
    labelAr: 'مونيه تموجات مائية (انطباعي)',
    labelEn: 'Monet Water Ripples',
    palette: {
      background: '#EDF4F2',
      surface: '#E2ECEA',
      primaryText: '#1E293B',
      secondaryText: '#475569',
      accent: '#0D9488',
      secondaryAccent: '#8B5CF6',
      chartPalette: ['#0D9488', '#8B5CF6', '#3B82F6', '#EC4899'],
    },
    headingFont: 'Cairo',
    bodyFont: 'Tajawal',
    defaultSoundscape: 'impressionist_piano',
    defaultGrammar: 'whiteboard',
    isDark: false,
  },
  {
    id: 'bauhaus_geo',
    labelAr: 'باوهاوس هندسي (حديث)',
    labelEn: 'Bauhaus Geometric',
    palette: {
      background: '#F5EFE0',
      surface: '#EAE2CE',
      primaryText: '#171717',
      secondaryText: '#404040',
      accent: '#D92B2B',
      secondaryAccent: '#1D4ED8',
      chartPalette: ['#D92B2B', '#1D4ED8', '#EAB308', '#171717'],
    },
    headingFont: 'Cairo',
    bodyFont: 'Tajawal',
    defaultSoundscape: 'math_pluck',
    defaultGrammar: 'vox_collage',
    isDark: false,
  },
  {
    id: 'ukiyo_ink',
    labelAr: 'حبر أوكييو-إي (ياباني)',
    labelEn: 'Ukiyo-e Ink Waves',
    palette: {
      background: '#F7F1E3',
      surface: '#ECE3CE',
      primaryText: '#1E272E',
      secondaryText: '#485460',
      accent: '#C0392B',
      secondaryAccent: '#1E3799',
      chartPalette: ['#C0392B', '#1E3799', '#D35400', '#2C3E50'],
    },
    headingFont: 'Cairo',
    bodyFont: 'Tajawal',
    defaultSoundscape: 'lofi_sketch',
    defaultGrammar: 'whiteboard',
    isDark: false,
  },
  {
    id: 'pixel_arcade',
    labelAr: 'بكسل آرت (رقمي هندسي)',
    labelEn: 'Pixel Arcade',
    palette: {
      background: '#111022',
      surface: '#1A1836',
      primaryText: '#F8FAFC',
      secondaryText: '#A5B4FC',
      accent: '#22C55E',
      secondaryAccent: '#F59E0B',
      chartPalette: ['#22C55E', '#F59E0B', '#EC4899', '#38BDF8'],
    },
    headingFont: 'Cairo',
    bodyFont: 'Tajawal',
    defaultSoundscape: 'math_pluck',
    defaultGrammar: 'kurzgesagt',
    isDark: true,
  },
  {
    id: 'minimal_blueprint',
    labelAr: 'مخطط هندسي (Blueprint)',
    labelEn: 'Minimal Blueprint',
    palette: {
      background: '#0A2540',
      surface: '#103257',
      primaryText: '#E0F2FE',
      secondaryText: '#93C5FD',
      accent: '#38BDF8',
      secondaryAccent: '#FACC15',
      chartPalette: ['#38BDF8', '#FACC15', '#34D399', '#A78BFA'],
    },
    headingFont: 'Cairo',
    bodyFont: 'Tajawal',
    defaultSoundscape: 'editorial_tick',
    defaultGrammar: 'three_b_one_b',
    isDark: true,
  },
];

export const HUASHU_EXPLAINER_GRAMMARS: HuashuGrammarSpec[] = [
  {
    id: 'kinetic_type',
    labelAr: 'تايبوغرافي حركي (Kinetic Type)',
    labelEn: 'Kinetic Typography',
    descAr: 'عناوين بارزة وحركة متزامنة مع النبض.',
    descEn: 'Bold fragment headlines synced to beat cuts.',
    recommendedSoundscape: 'cinema_pad',
    voiceMoodAr: 'إلقاء حيوي وواضح وسريع الإيقاع',
    voiceMoodEn: 'Crisp, energetic editorial pacing',
  },
  {
    id: 'three_b_one_b',
    labelAr: '3Blue1Brown (رياضيات ومنطق)',
    labelEn: '3Blue1Brown (Math Vectors)',
    descAr: 'محاور بيانية ومنحنيات ضوئية هادئة للعلوم والرياضيات.',
    descEn: 'Glowing vector axes and smooth curves for STEM concepts.',
    recommendedSoundscape: 'math_pluck',
    voiceMoodAr: 'شرح علمي هادئ وتدريجي وواضح',
    voiceMoodEn: 'Calm, intuitive, progressive STEM narration',
  },
  {
    id: 'vox_collage',
    labelAr: 'Vox (صحافة بصرية وكولاج)',
    labelEn: 'Vox Editorial Collage',
    descAr: 'خطوط تمييز حمراء وشرائط لاصقة وتأكيد بصري.',
    descEn: 'Highlighter marks, red emphasis rules, editorial framing.',
    recommendedSoundscape: 'editorial_tick',
    voiceMoodAr: 'أسلوب وثائقي تحليلي شيّق',
    voiceMoodEn: 'Curious, investigative documentary voice',
  },
  {
    id: 'whiteboard',
    labelAr: 'سبورة بيضاء (Whiteboard)',
    labelEn: 'Whiteboard Sketch',
    descAr: 'تسطير تدريجي وإطارات مرسومة يدوياً للشرح التعليمي.',
    descEn: 'Progressive ink underlines and sketch frames.',
    recommendedSoundscape: 'lofi_sketch',
    voiceMoodAr: 'شرح تعليمي دافئ وبسيط كالأستاذ',
    voiceMoodEn: 'Warm, approachable classroom explanation',
  },
  {
    id: 'kurzgesagt',
    labelAr: 'Kurzgesagt (مدارات كونية)',
    labelEn: 'Kurzgesagt Orbital',
    descAr: 'مدارات ضوئية وحلقات متجهة بألوان حادة وواضحة.',
    descEn: 'Glowing orbital arcs and high-contrast flat vector rings.',
    recommendedSoundscape: 'deep_cosmos',
    voiceMoodAr: 'سرد معرفي مشوّق ومُلهم',
    voiceMoodEn: 'Wonder-filled, engaging science storytelling',
  },
  {
    id: 'keynote_ui',
    labelAr: 'Keynote UI (عرض أنيق)',
    labelEn: 'Keynote UI Stage',
    descAr: 'مسرح زجاجي هادئ ومؤشرات دقيقة للمنتجات والمحاضرات.',
    descEn: 'Minimal glass stage framing with clean corner accents.',
    recommendedSoundscape: 'cinema_pad',
    voiceMoodAr: 'إلقاء تنفيذي رزين وواثق',
    voiceMoodEn: 'Confident, poised keynote delivery',
  },
  {
    id: 'finance_charts',
    labelAr: 'مؤشرات مالية وبيانات (Finance)',
    labelEn: 'Finance Charts & Ticker',
    descAr: 'شبكة بيانات مؤسسية وشريط مؤشرات متحرك للأرقام.',
    descEn: 'Institutional data grid and animated metric ticker lines.',
    recommendedSoundscape: 'editorial_tick',
    voiceMoodAr: 'تحليل موضوعي دقيق بالأرقام',
    voiceMoodEn: 'Sharp, analytical briefing delivery',
  },
];

export const HUASHU_SOUNDSCAPE_PROFILES: Record<HuashuSoundscapeId, HuashuSoundscapeSpec> = {
  cinema_pad: {
    id: 'cinema_pad',
    labelAr: 'باد سينمائي دافئ',
    labelEn: 'Cinema Warm Pad',
    rootHz: 110, // A2
    chordRatios: [1, 1.5],
    pulseHz: 220,
    waveType: 'sine',
    filterHz: 520,
    pulseGain: 0.16,
    padGain: 0.55,
  },
  impressionist_piano: {
    id: 'impressionist_piano',
    labelAr: 'بيانو/نغم انطباعي (فان غوخ/مونيه)',
    labelEn: 'Impressionist Chime',
    rootHz: 146.83, // D3
    chordRatios: [1, 1.25, 1.5],
    pulseHz: 440,
    waveType: 'triangle',
    filterHz: 960,
    pulseGain: 0.14,
    padGain: 0.42,
  },
  math_pluck: {
    id: 'math_pluck',
    labelAr: 'نبض علمي نقي (3B1B / باوهاوس)',
    labelEn: 'Minimal Math Pluck',
    rootHz: 130.81, // C3
    chordRatios: [1, 1.5, 2],
    pulseHz: 523.25,
    waveType: 'sine',
    filterHz: 1100,
    pulseGain: 0.18,
    padGain: 0.36,
  },
  editorial_tick: {
    id: 'editorial_tick',
    labelAr: 'إيقاع تحريري وثائقي (Vox / مالي)',
    labelEn: 'Editorial Pulse & Tick',
    rootHz: 98, // G2
    chordRatios: [1, 1.5],
    pulseHz: 329.63,
    waveType: 'triangle',
    filterHz: 680,
    pulseGain: 0.2,
    padGain: 0.4,
  },
  lofi_sketch: {
    id: 'lofi_sketch',
    labelAr: 'لو-فاي هادئ (سبورة / حبر)',
    labelEn: 'Lo-Fi Sketch Ambient',
    rootHz: 123.47, // B2
    chordRatios: [1, 1.189, 1.498],
    pulseHz: 246.94,
    waveType: 'sine',
    filterHz: 460,
    pulseGain: 0.12,
    padGain: 0.5,
  },
  deep_cosmos: {
    id: 'deep_cosmos',
    labelAr: 'فضاء عميق (Kurzgesagt)',
    labelEn: 'Deep Cosmos Drone',
    rootHz: 82.41, // E2
    chordRatios: [1, 1.5, 2.25],
    pulseHz: 164.81,
    waveType: 'sine',
    filterHz: 420,
    pulseGain: 0.15,
    padGain: 0.58,
  },
};

export function getHuashuArtStyle(id?: HuashuArtStyleId | string): HuashuArtStyleSpec {
  return HUASHU_ART_STYLES.find((s) => s.id === id) ?? HUASHU_ART_STYLES[0];
}

export function getHuashuGrammar(id?: HuashuGrammarId | string): HuashuGrammarSpec {
  return HUASHU_EXPLAINER_GRAMMARS.find((g) => g.id === id) ?? HUASHU_EXPLAINER_GRAMMARS[0];
}

/** Deterministic PRNG (Mulberry32) so brushstrokes & particles stay 100% stable across frames. */
export function createSeededRng(seed = 1337): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ==================== PRESENTATION THEME INTEGRATION ====================

export function buildThemeFromHuashuStyle(styleId: HuashuArtStyleId): ThemeSpec {
  const spec = getHuashuArtStyle(styleId);
  return {
    id: `huashu_${spec.id}`,
    name: `Huashu · ${spec.labelEn}`,
    category: 'Huashu Art Motion',
    background: spec.palette.background,
    surface: spec.palette.surface,
    primaryText: spec.palette.primaryText,
    secondaryText: spec.palette.secondaryText,
    accent: spec.palette.accent,
    chartPalette: [...spec.palette.chartPalette],
    headingFont: spec.headingFont,
    bodyFont: spec.bodyFont,
  };
}

export function applyHuashuStyleToPresentation(
  presentation: Presentation,
  styleId: HuashuArtStyleId
): Presentation {
  const theme = buildThemeFromHuashuStyle(styleId);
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

// ==================== PROCEDURAL CANVAS ART BACKDROPS ====================

export function drawHuashuArtBackdrop(
  ctx: CanvasRenderingContext2D,
  styleId: HuashuArtStyleId | undefined,
  W: number,
  H: number,
  elapsedSec: number,
  seed = 42
): boolean {
  if (!styleId || styleId === 'none') return false;
  const spec = getHuashuArtStyle(styleId);
  const rng = createSeededRng(seed);

  ctx.save();
  ctx.fillStyle = spec.palette.background;
  ctx.fillRect(0, 0, W, H);

  if (styleId === 'van_gogh_impasto') {
    // Swirling starry impasto brushstrokes with gentle slow flow
    const swirls = 3;
    const centers = [
      { x: W * 0.25, y: H * 0.28 },
      { x: W * 0.72, y: H * 0.34 },
      { x: W * 0.52, y: H * 0.7 },
    ];
    ctx.lineCap = 'round';
    for (let i = 0; i < 190; i++) {
      const c = centers[i % swirls];
      const baseAngle = rng() * Math.PI * 2;
      const radius = 38 + rng() * 320;
      const ang = baseAngle + elapsedSec * 0.08 * (i % 2 === 0 ? 1 : -0.7);
      const sx = c.x + Math.cos(ang) * radius;
      const sy = c.y + Math.sin(ang) * radius * 0.65;
      const tangent = ang + Math.PI / 2;
      const len = 18 + rng() * 32;
      ctx.strokeStyle =
        i % 7 === 0
          ? spec.palette.accent
          : i % 3 === 0
            ? spec.palette.secondaryAccent
            : '#1E3A8A';
      ctx.globalAlpha = i % 7 === 0 ? 0.28 : 0.22;
      ctx.lineWidth = 4 + rng() * 6;
      ctx.beginPath();
      ctx.moveTo(sx - Math.cos(tangent) * (len / 2), sy - Math.sin(tangent) * (len / 2));
      ctx.lineTo(sx + Math.cos(tangent) * (len / 2), sy + Math.sin(tangent) * (len / 2));
      ctx.stroke();
    }
  } else if (styleId === 'monet_ripples') {
    // Soft shimmering impressionist water ripples
    ctx.lineCap = 'round';
    for (let i = 0; i < 120; i++) {
      const rx = rng() * W;
      const ry = rng() * H;
      const drift = Math.sin(elapsedSec * 0.7 + i * 0.4) * 14;
      const len = 28 + rng() * 75;
      ctx.strokeStyle = i % 3 === 0 ? spec.palette.accent : i % 2 === 0 ? spec.palette.secondaryAccent : '#99F6E4';
      ctx.globalAlpha = 0.18 + (i % 4) * 0.04;
      ctx.lineWidth = 3 + rng() * 5;
      ctx.beginPath();
      ctx.moveTo(rx + drift, ry);
      ctx.lineTo(rx + drift + len, ry + Math.sin(i) * 4);
      ctx.stroke();
    }
  } else if (styleId === 'bauhaus_geo') {
    // Clean modernist primary color geometric blocks & diagonal lines
    const shapes = 9;
    const colors = [spec.palette.accent, spec.palette.secondaryAccent, '#EAB308', '#171717'];
    for (let i = 0; i < shapes; i++) {
      const bx = rng() * W;
      const by = rng() * H;
      const sz = 48 + rng() * 140;
      const shift = Math.sin(elapsedSec * 0.4 + i) * 8;
      ctx.fillStyle = colors[i % colors.length];
      ctx.globalAlpha = i % 4 === 3 ? 0.07 : 0.12;
      if (i % 3 === 0) {
        ctx.beginPath();
        ctx.arc(bx + shift, by, sz * 0.48, 0, Math.PI * 2);
        ctx.fill();
      } else if (i % 3 === 1) {
        ctx.fillRect(bx, by + shift, sz, sz * 0.65);
      } else {
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + sz, by + shift);
        ctx.lineTo(bx + sz * 0.4, by + sz * 0.9);
        ctx.closePath();
        ctx.fill();
      }
    }
  } else if (styleId === 'ukiyo_ink') {
    // Layered sumi-e woodblock ink waves + subtle vermilion seal sun
    ctx.globalAlpha = 0.14;
    ctx.fillStyle = spec.palette.accent;
    ctx.beginPath();
    ctx.arc(W * 0.82, H * 0.24, 96, 0, Math.PI * 2);
    ctx.fill();

    for (let band = 0; band < 5; band++) {
      const baseY = H * (0.58 + band * 0.09);
      ctx.strokeStyle = band % 2 === 0 ? spec.palette.secondaryAccent : spec.palette.primaryText;
      ctx.globalAlpha = 0.14 + band * 0.025;
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let x = 0; x <= W; x += 28) {
        const y = baseY + Math.sin(x * 0.008 + elapsedSec * 0.6 + band * 1.1) * (16 + band * 4);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  } else if (styleId === 'pixel_arcade') {
    // Crisp quantized retro pixel blocks drifting slowly
    const px = 32;
    const colors = [spec.palette.accent, spec.palette.secondaryAccent, '#EC4899', '#38BDF8'];
    for (let i = 0; i < 65; i++) {
      const col = Math.floor(rng() * (W / px));
      const row = Math.floor(rng() * (H / px));
      const blink = 0.08 + 0.09 * (0.5 + 0.5 * Math.sin(elapsedSec * 1.8 + i * 0.7));
      ctx.fillStyle = colors[i % colors.length];
      ctx.globalAlpha = blink;
      ctx.fillRect(col * px + 2, row * px + 2, px - 4, px - 4);
    }
  } else if (styleId === 'minimal_blueprint') {
    // Fine architectural blueprint grid + subtle ticks
    const small = 32;
    const big = 128;
    ctx.strokeStyle = spec.palette.accent;
    ctx.globalAlpha = 0.09;
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += small) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y < H; y += small) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    ctx.globalAlpha = 0.2;
    ctx.lineWidth = 1.5;
    for (let x = 0; x < W; x += big) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y < H; y += big) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    // Corner crosshairs
    ctx.strokeStyle = spec.palette.secondaryAccent;
    ctx.globalAlpha = 0.35;
    [[36, 36], [W - 36, 36]].forEach(([cx, cy]) => {
      ctx.beginPath();
      ctx.moveTo(cx - 12, cy);
      ctx.lineTo(cx + 12, cy);
      ctx.moveTo(cx, cy - 12);
      ctx.lineTo(cx, cy + 12);
      ctx.stroke();
    });
  }

  ctx.restore();
  return true;
}

/**
 * Renders subtle Huashu Explainer Grammar structural cues on the stage edge
 * (never obscures content — reinforces the chosen educational storytelling grammar).
 */
export function drawHuashuGrammarOverlay(
  ctx: CanvasRenderingContext2D,
  grammarId: HuashuGrammarId | undefined,
  W: number,
  H: number,
  barHeight: number,
  localT: number,
  elapsedSec: number,
  accent: string,
  secondaryAccent: string
) {
  if (!grammarId || grammarId === 'kinetic_type') return;
  const playableH = H - barHeight;
  ctx.save();

  if (grammarId === 'three_b_one_b') {
    // Glowing mathematical vector axes + smooth sine wave curve at lower edge
    ctx.strokeStyle = accent;
    ctx.globalAlpha = 0.28;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(32, playableH - 36);
    ctx.lineTo(W - 32, playableH - 36);
    ctx.stroke();

    ctx.strokeStyle = secondaryAccent;
    ctx.globalAlpha = 0.32;
    ctx.lineWidth = 2;
    ctx.beginPath();
    const maxX = 32 + (W - 64) * Math.min(1, 0.35 + localT * 0.65);
    for (let x = 32; x <= maxX; x += 12) {
      const y = playableH - 36 - Math.sin((x - 32) * 0.015 + elapsedSec * 1.4) * 14;
      if (x === 32) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  } else if (grammarId === 'vox_collage') {
    // Editorial red emphasis rule & corner highlighter tag
    ctx.fillStyle = '#EF4444';
    ctx.globalAlpha = 0.85;
    ctx.fillRect(0, 0, Math.max(8, W * Math.min(1, localT * 1.2)), 5);
    ctx.fillStyle = '#FACC15';
    ctx.globalAlpha = 0.32;
    ctx.fillRect(28, playableH - 18, 120, 10);
  } else if (grammarId === 'whiteboard') {
    // Subtle progressive ink stroke underline across bottom of stage
    const drawW = (W - 80) * Math.min(1, localT * 1.15);
    ctx.strokeStyle = accent;
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(40, playableH - 14);
    ctx.quadraticCurveTo(40 + drawW / 2, playableH - 22, 40 + drawW, playableH - 13);
    ctx.stroke();
  } else if (grammarId === 'kurzgesagt') {
    // Orbital arc rings with traveling dot
    ctx.strokeStyle = accent;
    ctx.globalAlpha = 0.24;
    ctx.lineWidth = 1.5;
    const rx = W * 0.44;
    const ry = playableH * 0.42;
    ctx.beginPath();
    ctx.ellipse(W / 2, playableH / 2, rx, ry, -0.1, 0, Math.PI * 2);
    ctx.stroke();
    const ang = elapsedSec * 0.65;
    ctx.fillStyle = secondaryAccent;
    ctx.globalAlpha = 0.7;
    ctx.beginPath();
    ctx.arc(W / 2 + Math.cos(ang) * rx, playableH / 2 + Math.sin(ang) * ry, 5, 0, Math.PI * 2);
    ctx.fill();
  } else if (grammarId === 'keynote_ui') {
    // Sleek minimal glass corner brackets
    ctx.strokeStyle = accent;
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 2;
    const m = 22;
    const L = 18;
    // Top-left & Top-right
    ctx.beginPath();
    ctx.moveTo(m, m + L);
    ctx.lineTo(m, m);
    ctx.lineTo(m + L, m);
    ctx.moveTo(W - m - L, m);
    ctx.lineTo(W - m, m);
    ctx.lineTo(W - m, m + L);
    ctx.stroke();
  } else if (grammarId === 'finance_charts') {
    // Subtle institutional sparkline & top ticker stripe
    ctx.strokeStyle = accent;
    ctx.globalAlpha = 0.3;
    ctx.lineWidth = 2;
    ctx.beginPath();
    const pts = 24;
    for (let i = 0; i < pts; i++) {
      const x = 36 + (i / (pts - 1)) * (W - 72);
      const y =
        playableH -
        18 -
        (Math.sin(i * 0.8 + elapsedSec * 0.7) * 0.5 + 0.5) * 18 -
        (i / pts) * 10;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  ctx.restore();
}

// ==================== PROCEDURAL HUASHU AUDIO SOUNDSCAPES ====================

export function startHuashuSoundscape(
  audioCtx: BaseAudioContext,
  dest: AudioNode,
  profileId: HuashuSoundscapeId | undefined,
  bpm: number,
  durationSec: number,
  duckedForSpeech: boolean,
  startOffsetSec = 0
): () => void {
  const spec = HUASHU_SOUNDSCAPE_PROFILES[profileId ?? 'cinema_pad'] ?? HUASHU_SOUNDSCAPE_PROFILES.cinema_pad;
  const master = audioCtx.createGain();
  master.gain.value = duckedForSpeech ? 0.045 : 0.13;
  master.connect(dest);

  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = spec.filterHz;

  const padGain = audioCtx.createGain();
  const t0 = Math.max(audioCtx.currentTime, startOffsetSec);
  padGain.gain.setValueAtTime(0.001, t0);
  padGain.gain.linearRampToValueAtTime(spec.padGain, t0 + Math.min(1.0, durationSec * 0.15));
  padGain.gain.setValueAtTime(spec.padGain, t0 + Math.max(1.2, durationSec - 1.2));
  padGain.gain.linearRampToValueAtTime(0.001, t0 + durationSec);

  filter.connect(padGain);
  padGain.connect(master);

  const oscs: OscillatorNode[] = [];
  spec.chordRatios.forEach((ratio, idx) => {
    const osc = audioCtx.createOscillator();
    osc.type = idx === 0 ? 'sine' : spec.waveType;
    osc.frequency.value = spec.rootHz * ratio;
    osc.connect(filter);
    osc.start(t0);
    osc.stop(t0 + durationSec + 0.05);
    oscs.push(osc);
  });

  // Beat-grid melodic/percussive pulse aligned to BPM
  const beatSec = 60 / Math.max(60, bpm);
  const pulseOsc = audioCtx.createOscillator();
  const pulseGain = audioCtx.createGain();
  pulseOsc.type = spec.waveType;
  pulseOsc.frequency.value = spec.pulseHz;
  pulseGain.gain.value = 0.0001;
  pulseOsc.connect(pulseGain);
  pulseGain.connect(master);

  const notes = [1, 1.122, 1.25, 1.5];
  const maxBeats = Math.min(320, Math.ceil(durationSec / beatSec));
  for (let b = 0; b < maxBeats; b++) {
    const bt = t0 + b * beatSec;
    if (b % 2 === 0) {
      pulseOsc.frequency.setValueAtTime(spec.pulseHz * notes[(b / 2) % notes.length], bt);
      pulseGain.gain.setValueAtTime(0.0001, bt);
      pulseGain.gain.linearRampToValueAtTime(spec.pulseGain, bt + 0.025);
      pulseGain.gain.exponentialRampToValueAtTime(0.0001, bt + Math.min(0.45, beatSec * 0.85));
    }
  }
  pulseOsc.start(t0);
  pulseOsc.stop(t0 + durationSec + 0.05);
  oscs.push(pulseOsc);

  return () => {
    try {
      oscs.forEach((o) => {
        try {
          o.stop();
        } catch {
          // already stopped
        }
      });
      master.disconnect();
    } catch {
      // ignore teardown errors
    }
  };
}

let activePreviewStop: (() => void) | null = null;
let activePreviewCtx: AudioContext | null = null;

/** Plays a crisp 4-second live preview of any Huashu soundscape profile directly in the browser. */
export async function previewHuashuSoundscape(profileId: HuashuSoundscapeId, bpm = 112): Promise<void> {
  if (activePreviewStop) {
    activePreviewStop();
    activePreviewStop = null;
  }
  if (activePreviewCtx) {
    await activePreviewCtx.close().catch(() => {});
    activePreviewCtx = null;
  }
  const AudioCtxCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AudioCtxCtor();
  if (ctx.state === 'suspended') {
    await ctx.resume().catch(() => {});
  }
  activePreviewCtx = ctx;
  const stop = startHuashuSoundscape(ctx, ctx.destination, profileId, bpm, 4.0, false);
  activePreviewStop = () => {
    stop();
    void ctx.close().catch(() => {});
    if (activePreviewCtx === ctx) activePreviewCtx = null;
  };
  setTimeout(() => {
    if (activePreviewStop) {
      activePreviewStop();
      activePreviewStop = null;
    }
  }, 4100);
}

/** Encodes a mono/stereo AudioBuffer to standard PCM 16-bit WAV bytes. */
function audioBufferToWavBlob(buffer: AudioBuffer): Blob {
  const numChannels = Math.min(2, buffer.numberOfChannels);
  const sampleRate = buffer.sampleRate;
  const length = buffer.length;
  const bytesPerSample = 2;
  const blockAlign = numChannels * bytesPerSample;
  const dataSize = length * blockAlign;
  const arrayBuf = new ArrayBuffer(44 + dataSize);
  const view = new DataView(arrayBuf);

  const writeStr = (off: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i));
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, dataSize, true);

  let offset = 44;
  const channels = Array.from({ length: numChannels }, (_, c) => buffer.getChannelData(c));
  for (let i = 0; i < length; i++) {
    for (let c = 0; c < numChannels; c++) {
      const sample = Math.max(-1, Math.min(1, channels[c][i]));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += 2;
    }
  }
  return new Blob([arrayBuf], { type: 'audio/wav' });
}

/**
 * Offline-mixes generated narration/podcast audio with a beat-synced Huashu procedural
 * ambient soundscape, returning a ready-to-download mastered WAV Blob URL.
 */
export async function mixNarrationWithHuashuSoundscape(
  audioDataUrl: string,
  profileId: HuashuSoundscapeId,
  bpm = 112
): Promise<{ blob: Blob; url: string; durationSec: number }> {
  const resp = await fetch(audioDataUrl);
  const rawBytes = await resp.arrayBuffer();
  const AudioCtxCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const tmpCtx = new AudioCtxCtor();
  const decoded = await tmpCtx.decodeAudioData(rawBytes);
  await tmpCtx.close().catch(() => {});

  const durationSec = Math.min(decoded.duration + 0.8, 180);
  const sampleRate = 44100;
  const offline = new OfflineAudioContext(
    Math.min(2, decoded.numberOfChannels || 1),
    Math.ceil(durationSec * sampleRate),
    sampleRate
  );

  const speech = offline.createBufferSource();
  speech.buffer = decoded;
  const speechGain = offline.createGain();
  speechGain.gain.value = 1.0;
  speech.connect(speechGain);
  speechGain.connect(offline.destination);
  speech.start(0);

  startHuashuSoundscape(offline, offline.destination, profileId, bpm, durationSec, true, 0);

  const rendered = await offline.startRendering();
  const blob = audioBufferToWavBlob(rendered);
  return { blob, url: URL.createObjectURL(blob), durationSec };
}
