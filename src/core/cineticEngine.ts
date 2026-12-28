import { Slide } from './types';
import type {
  HuashuArtStyleId,
  HuashuGrammarId,
  HuashuSoundscapeId,
} from './huashuArtEngine';
import type { DrawingStyleId } from './proceduralDrawingEngine';
import type {
  ExplainerAspectRatio,
  ExplainerChannelId,
  ExplainerVisualSpec,
} from './explainerVideoEngine';

export type CineticPaceId = 'calm' | 'crisp' | 'launch';
export type CineticLookId = 'cinema_dark' | 'clean_editorial' | 'aurora_studio';
export type CineticTransitionId = 'crossfade' | 'slide_push' | 'zoom_through' | 'wipe_reveal';

export type CineticAudioSyncMode = 'pause_snap' | 'weighted_text' | 'equal';

export interface CineticFilmConfig {
  pace: CineticPaceId;
  look: CineticLookId;
  transition: CineticTransitionId;
  includeIntroOutro: boolean;
  includeFilmGrain: boolean;
  includeLetterbox: boolean;
  includeAmbientScore: boolean;
  audioSyncMode?: CineticAudioSyncMode;
  huashuArtStyle?: HuashuArtStyleId;
  huashuGrammar?: HuashuGrammarId;
  huashuSoundscape?: HuashuSoundscapeId;
  drawingStyle?: DrawingStyleId;
  drawingDrawOn?: boolean;
  includeDrawingFoley?: boolean;
  explainerChannel?: ExplainerChannelId;
  explainerAspect?: ExplainerAspectRatio;
  explainerAccentOverride?: string;
  /** Target video duration in seconds (0 = auto; 30..300 supported for up to 5 minutes). */
  targetDurationSec?: number;
  /** Output container format (defaults to universal H.264/AAC 'mp4'). */
  outputFormat?: 'mp4' | 'webm';
}

export const MAX_VIDEO_DURATION_SEC = 300;

export interface DurationPresetOption {
  seconds: number;
  labelAr: string;
  labelEn: string;
  recommendedScenes: number;
  recommendedWords: number;
  recommendedTurns: number;
}

export const COURSE_DURATION_PRESETS: DurationPresetOption[] = [
  { seconds: 0, labelAr: 'تلقائي (حسب المحتوى / الصوت)', labelEn: 'Auto (Content / Audio)', recommendedScenes: 6, recommendedWords: 180, recommendedTurns: 8 },
  { seconds: 60, labelAr: 'دقيقة واحدة (~1:00)', labelEn: '1 Minute (~1:00)', recommendedScenes: 6, recommendedWords: 155, recommendedTurns: 8 },
  { seconds: 120, labelAr: 'دقيقتان (~2:00)', labelEn: '2 Minutes (~2:00)', recommendedScenes: 10, recommendedWords: 310, recommendedTurns: 14 },
  { seconds: 180, labelAr: '3 دقائق (~3:00)', labelEn: '3 Minutes (~3:00)', recommendedScenes: 14, recommendedWords: 465, recommendedTurns: 20 },
  { seconds: 240, labelAr: '4 دقائق (~4:00)', labelEn: '4 Minutes (~4:00)', recommendedScenes: 18, recommendedWords: 620, recommendedTurns: 26 },
  { seconds: 300, labelAr: '5 دقائق كاملة (~5:00)', labelEn: '5 Full Minutes (~5:00)', recommendedScenes: 22, recommendedWords: 780, recommendedTurns: 32 },
];

export const DEFAULT_CINETIC_CONFIG: CineticFilmConfig = {
  pace: 'crisp',
  look: 'cinema_dark',
  transition: 'slide_push',
  includeIntroOutro: true,
  includeFilmGrain: true,
  includeLetterbox: false,
  includeAmbientScore: true,
  audioSyncMode: 'pause_snap',
  huashuArtStyle: 'none',
  huashuGrammar: 'kinetic_type',
  huashuSoundscape: 'cinema_pad',
  drawingStyle: 'none',
  drawingDrawOn: true,
  includeDrawingFoley: false,
  explainerChannel: 'none',
  explainerAspect: '16:9',
  explainerAccentOverride: '',
  targetDurationSec: 0,
  outputFormat: 'mp4',
};

export type CineticVideoMode = 'slides' | 'creative_sources';

export type CineticCreativeLayout =
  | 'hero_kinetic'
  | 'big_stat'
  | 'split_contrast'
  | 'process_steps'
  | 'quote_spotlight';

export type CineticCreativeAccent = 'primary' | 'secondary' | 'emerald' | 'rose';

export interface CineticCreativeScene {
  id: string;
  act: string;
  kicker: string;
  headline: string;
  subtitle: string;
  narration: string;
  sourceRef: string;
  layout: CineticCreativeLayout;
  metric?: string;
  metricLabel?: string;
  bullets?: string[];
  accentShift: CineticCreativeAccent;
  durationSec: number;
  visualSpec?: ExplainerVisualSpec;
  backgroundImageDataUrl?: string;
  imageAttribution?: string;
}

export interface CineticCreativeStoryboard {
  filmTitle: string;
  filmSubtitle: string;
  scenes: CineticCreativeScene[];
  sourceCountUsed: number;
  modelUsed?: string;
}

export const CREATIVE_LAYOUT_LABELS: Record<
  CineticCreativeLayout,
  { ar: string; en: string }
> = {
  hero_kinetic: { ar: 'عنوان حركي', en: 'Hero Kinetic' },
  big_stat: { ar: 'رقم بارز', en: 'Big Stat' },
  split_contrast: { ar: 'مقارنة مزدوجة', en: 'Split Contrast' },
  process_steps: { ar: 'خطوات متسلسلة', en: 'Process Steps' },
  quote_spotlight: { ar: 'مقولة محورية', en: 'Quote Spotlight' },
};

export function creativeStoryboardToSlidesLike(
  storyboard: CineticCreativeStoryboard
): Pick<Slide, 'title' | 'notes' | 'elements'>[] {
  return storyboard.scenes.map((sc) => ({
    title: sc.headline,
    notes: sc.narration || sc.subtitle,
    elements: [],
  }));
}

export interface CineticPaceSpec {
  id: CineticPaceId;
  labelAr: string;
  labelEn: string;
  bpm: number;
  defaultSecondsPerSlide: number;
  transitionFraction: number;
  creepZoom: number;
  driftPx: number;
  introSec: number;
  outroSec: number;
  descAr: string;
  descEn: string;
}

export const CINETIC_PACE_PRESETS: Record<CineticPaceId, CineticPaceSpec> = {
  calm: {
    id: 'calm',
    labelAr: 'هادئ أكاديمي (90 BPM)',
    labelEn: 'Calm Academic (90 BPM)',
    bpm: 90,
    defaultSecondsPerSlide: 4.5,
    transitionFraction: 0.16,
    creepZoom: 0.025,
    driftPx: 8,
    introSec: 2.6,
    outroSec: 2.4,
    descAr: 'وقفات قراءة مريحة وحركة كاميرا ناعمة للمحاضرات العلمية',
    descEn: 'Extended reading holds with gentle drift for lectures',
  },
  crisp: {
    id: 'crisp',
    labelAr: 'تحريري سريع (116 BPM)',
    labelEn: 'Crisp Editorial (116 BPM)',
    bpm: 116,
    defaultSecondsPerSlide: 3.1,
    transitionFraction: 0.18,
    creepZoom: 0.04,
    driftPx: 14,
    introSec: 2.2,
    outroSec: 2.0,
    descAr: 'إيقاع Cinetic متوازن مع انتقالات متزامنة مع النبض',
    descEn: 'Balanced Cinetic rhythm with beat-synced crisp transitions',
  },
  launch: {
    id: 'launch',
    labelAr: 'فيلم إطلاق سينمائي (128 BPM)',
    labelEn: 'Launch Film (128 BPM)',
    bpm: 128,
    defaultSecondsPerSlide: 2.3,
    transitionFraction: 0.22,
    creepZoom: 0.06,
    driftPx: 20,
    introSec: 2.0,
    outroSec: 2.0,
    descAr: 'إيقاع سريع وحركي لعرض المقرر كفيلم ترويجي متقن',
    descEn: 'High-energy kinetic pacing inspired by launch films',
  },
};

export interface CineticLookSpec {
  id: CineticLookId;
  labelAr: string;
  labelEn: string;
  stageBgStart: string;
  stageBgEnd: string;
  cardShadow: string;
  frameBorder: string;
  barBg: string;
  barTrack: string;
  accent: string;
  accentSecondary: string;
  textPrimary: string;
  textMuted: string;
  grainAlpha: number;
  vignetteAlpha: number;
}

export const CINETIC_LOOK_PRESETS: Record<CineticLookId, CineticLookSpec> = {
  cinema_dark: {
    id: 'cinema_dark',
    labelAr: 'سينما داكنة',
    labelEn: 'Cinema Dark',
    stageBgStart: '#0B1120',
    stageBgEnd: '#111827',
    cardShadow: 'rgba(0,0,0,0.52)',
    frameBorder: 'rgba(148,163,184,0.22)',
    barBg: 'rgba(11,17,32,0.92)',
    barTrack: 'rgba(148,163,184,0.22)',
    accent: '#38BDF8',
    accentSecondary: '#F59E0B',
    textPrimary: '#F8FAFC',
    textMuted: '#94A3B8',
    grainAlpha: 0.045,
    vignetteAlpha: 0.38,
  },
  clean_editorial: {
    id: 'clean_editorial',
    labelAr: 'تحريري مضيء',
    labelEn: 'Clean Editorial',
    stageBgStart: '#F8F6F1',
    stageBgEnd: '#ECE7DC',
    cardShadow: 'rgba(15,23,42,0.16)',
    frameBorder: 'rgba(15,23,42,0.12)',
    barBg: 'rgba(248,246,241,0.94)',
    barTrack: 'rgba(15,23,42,0.12)',
    accent: '#0B57D0',
    accentSecondary: '#C2410C',
    textPrimary: '#0F172A',
    textMuted: '#475569',
    grainAlpha: 0.025,
    vignetteAlpha: 0.14,
  },
  aurora_studio: {
    id: 'aurora_studio',
    labelAr: 'أورورا ستوديو',
    labelEn: 'Aurora Studio',
    stageBgStart: '#09152E',
    stageBgEnd: '#1E1B4B',
    cardShadow: 'rgba(0,0,0,0.48)',
    frameBorder: 'rgba(165,180,252,0.28)',
    barBg: 'rgba(9,21,46,0.9)',
    barTrack: 'rgba(165,180,252,0.2)',
    accent: '#818CF8',
    accentSecondary: '#2DD4BF',
    textPrimary: '#F8FAFC',
    textMuted: '#C7D2FE',
    grainAlpha: 0.035,
    vignetteAlpha: 0.32,
  },
};

export const CINETIC_TRANSITION_OPTIONS: {
  id: CineticTransitionId;
  labelAr: string;
  labelEn: string;
}[] = [
  { id: 'slide_push', labelAr: 'انزلاق سينمائي (Push)', labelEn: 'Slide Push' },
  { id: 'wipe_reveal', labelAr: 'مسح كاشف (Wipe)', labelEn: 'Wipe Reveal' },
  { id: 'zoom_through', labelAr: 'تعمق بؤري (Zoom)', labelEn: 'Zoom Through' },
  { id: 'crossfade', labelAr: 'تلاشٍ ناعم (Crossfade)', labelEn: 'Crossfade' },
];

// ==================== NON-LINEAR EASING CURVES ====================

export function clamp01(t: number): number {
  return t < 0 ? 0 : t > 1 ? 1 : t;
}

export function easeOutCubic(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

export function easeOutQuint(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 5);
}

export function easeOutExpo(t: number): number {
  const x = clamp01(t);
  return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
}

export function easeInOutQuint(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 16 * x * x * x * x * x : 1 - Math.pow(-2 * x + 2, 5) / 2;
}

// ==================== TIMELINE & ACT STRUCTURE ====================

export interface CineticSegment {
  kind: 'intro' | 'slide' | 'outro';
  slideIndex: number; // -1 for intro/outro
  actLabel: string;
  title: string;
  startSec: number;
  endSec: number;
  durationSec: number;
}

export interface CineticTimeline {
  bpm: number;
  totalSec: number;
  totalBeats: number;
  audioOffsetSec: number;
  segments: CineticSegment[];
}

export interface CineticTimelineSyncOptions {
  /** Relative positive weight per slide/scene (e.g. narration character length or preferred duration). */
  weights?: number[];
  /** Optional explicit per-slide durations in seconds (overrides targetDurationSec splitting). */
  slideDurationsSec?: number[];
  /** Exact audio duration in seconds; when set with includeIntroOutro, narration starts after a compact intro card and finishes before outro. */
  audioDurationSec?: number;
}

/**
 * Computes proportional speech/reading weights from slide notes (or title fallback)
 * so slides with more narration stay on screen longer during audio-video sync.
 */
export function computeSlideSpeechWeights(
  slides: Pick<Slide, 'title' | 'notes'>[]
): number[] {
  return slides.map((s) => {
    const notesLen = String(s.notes || '').trim().length;
    const titleLen = String(s.title || '').trim().length;
    // Prefer spoken notes length; clamp to keep pacing balanced
    const raw = notesLen > 0 ? notesLen : Math.max(24, titleLen * 2.5);
    return Math.max(20, Math.min(480, raw));
  });
}

/**
 * Analyzes mono PCM audio samples and snaps scene cut boundaries onto the quietest
 * natural pauses near each weighted target time, keeping every segment readable.
 */
export function detectAudioSceneBoundaries(
  samples: Float32Array | number[],
  sampleRate: number,
  sceneCount: number,
  weights?: number[]
): number[] {
  const safeCount = Math.max(1, Math.floor(sceneCount));
  const totalSec = sampleRate > 0 ? samples.length / sampleRate : 0;
  if (safeCount === 1 || totalSec <= 0.5) {
    return [Math.max(0.5, totalSec)];
  }

  const safeWeights = Array.from({ length: safeCount }, (_, i) => {
    const w = weights?.[i];
    return typeof w === 'number' && Number.isFinite(w) && w > 0 ? w : 1;
  });
  const weightSum = safeWeights.reduce((a, b) => a + b, 0) || safeCount;

  // Compute 40ms RMS energy envelope
  const windowSamples = Math.max(1, Math.floor(sampleRate * 0.04));
  const numWindows = Math.max(1, Math.ceil(samples.length / windowSamples));
  const rms = new Float32Array(numWindows);
  for (let w = 0; w < numWindows; w++) {
    const start = w * windowSamples;
    const end = Math.min(samples.length, start + windowSamples);
    let sumSq = 0;
    for (let i = start; i < end; i++) {
      const v = samples[i];
      sumSq += v * v;
    }
    rms[w] = Math.sqrt(sumSq / Math.max(1, end - start));
  }

  // Smooth RMS with a 3-window moving average so single-sample dips don't hijack a cut
  const smooth = new Float32Array(numWindows);
  for (let w = 0; w < numWindows; w++) {
    const a = rms[Math.max(0, w - 1)];
    const b = rms[w];
    const c = rms[Math.min(numWindows - 1, w + 1)];
    smooth[w] = (a + b + c) / 3;
  }

  const minSegSec = Math.min(1.3, (totalSec / safeCount) * 0.45);
  const windowSec = windowSamples / sampleRate;
  const cuts: number[] = [0];
  let cumWeight = 0;

  for (let i = 0; i < safeCount - 1; i++) {
    cumWeight += safeWeights[i];
    const targetSec = (cumWeight / weightSum) * totalSec;
    const avgSeg = totalSec / safeCount;
    const searchHalf = Math.max(0.35, Math.min(1.8, avgSeg * 0.24));

    const prevCut = cuts[cuts.length - 1];
    const minCut = prevCut + minSegSec;
    const maxCut = totalSec - minSegSec * (safeCount - 1 - i);
    const loSec = Math.max(minCut, targetSec - searchHalf);
    const hiSec = Math.min(maxCut, targetSec + searchHalf);

    if (loSec >= hiSec) {
      cuts.push(Math.max(minCut, Math.min(maxCut, targetSec)));
      continue;
    }

    const loW = Math.max(0, Math.floor(loSec / windowSec));
    const hiW = Math.min(numWindows - 1, Math.ceil(hiSec / windowSec));
    let bestW = Math.round(targetSec / windowSec);
    let bestScore = Number.POSITIVE_INFINITY;
    for (let w = loW; w <= hiW; w++) {
      // Slight distance bias so ties stay close to the weighted target
      const distPenalty = Math.abs(w * windowSec - targetSec) * 0.004;
      const score = smooth[w] + distPenalty;
      if (score < bestScore) {
        bestScore = score;
        bestW = w;
      }
    }
    const chosen = Math.max(minCut, Math.min(maxCut, bestW * windowSec));
    cuts.push(chosen);
  }
  cuts.push(totalSec);

  return cuts.slice(1).map((end, idx) => Math.max(0.4, end - cuts[idx]));
}

export function buildCineticTimeline(
  slides: Pick<Slide, 'title'>[],
  targetDurationSec: number | undefined,
  config: CineticFilmConfig,
  syncOpts?: CineticTimelineSyncOptions
): CineticTimeline {
  const pace = CINETIC_PACE_PRESETS[config.pace];
  const safeSlides = slides.length > 0 ? slides : [{ title: 'Course Overview' }];
  const hasSyncedAudio =
    typeof syncOpts?.audioDurationSec === 'number' &&
    Number.isFinite(syncOpts.audioDurationSec) &&
    syncOpts.audioDurationSec > 1;

  // Compact intro/outro when narration audio is synced so speech aligns cleanly with ACT 01..N
  const introSec = config.includeIntroOutro
    ? hasSyncedAudio
      ? Math.min(1.4, pace.introSec)
      : pace.introSec
    : 0;
  const outroSec = config.includeIntroOutro
    ? hasSyncedAudio
      ? Math.min(1.6, pace.outroSec)
      : pace.outroSec
    : 0;

  let slideDurations: number[];
  if (
    Array.isArray(syncOpts?.slideDurationsSec) &&
    syncOpts.slideDurationsSec.length === safeSlides.length &&
    syncOpts.slideDurationsSec.every((d) => typeof d === 'number' && Number.isFinite(d) && d > 0)
  ) {
    slideDurations = syncOpts.slideDurationsSec.map((d) => d);
  } else {
    const effectiveTarget =
      typeof targetDurationSec === 'number' && Number.isFinite(targetDurationSec) && targetDurationSec > 2
        ? Math.min(MAX_VIDEO_DURATION_SEC, targetDurationSec)
        : typeof config.targetDurationSec === 'number' &&
            Number.isFinite(config.targetDurationSec) &&
            config.targetDurationSec > 2
          ? Math.min(MAX_VIDEO_DURATION_SEC, config.targetDurationSec)
          : undefined;
    const minSlideTotal = safeSlides.length * 1.1;
    const defaultSlideTotal = safeSlides.length * pace.defaultSecondsPerSlide;
    const slideTotalSec = hasSyncedAudio
      ? Math.max(minSlideTotal, Math.min(MAX_VIDEO_DURATION_SEC, syncOpts!.audioDurationSec!))
      : effectiveTarget !== undefined
        ? Math.max(minSlideTotal, effectiveTarget - introSec - outroSec)
        : defaultSlideTotal;

    const hasWeights =
      Array.isArray(syncOpts?.weights) &&
      syncOpts.weights.length === safeSlides.length &&
      syncOpts.weights.some((w) => typeof w === 'number' && Number.isFinite(w) && w > 0);

    if (hasWeights) {
      const ws = syncOpts!.weights!.map((w) => (Number.isFinite(w) && w > 0 ? w : 1));
      const sum = ws.reduce((a, b) => a + b, 0) || safeSlides.length;
      slideDurations = ws.map((w) => (w / sum) * slideTotalSec);
    } else {
      const perSlideSec = slideTotalSec / safeSlides.length;
      slideDurations = safeSlides.map(() => perSlideSec);
    }
  }

  const segments: CineticSegment[] = [];
  let cursor = 0;

  if (introSec > 0) {
    segments.push({
      kind: 'intro',
      slideIndex: -1,
      actLabel: 'ACT 00 · OPEN',
      title: safeSlides[0]?.title || 'Course Film',
      startSec: cursor,
      endSec: cursor + introSec,
      durationSec: introSec,
    });
    cursor += introSec;
  }

  safeSlides.forEach((slide, idx) => {
    const dur = slideDurations[idx];
    const actNum = String(idx + 1).padStart(2, '0');
    segments.push({
      kind: 'slide',
      slideIndex: idx,
      actLabel: `ACT ${actNum}`,
      title: slide.title || `Slide ${idx + 1}`,
      startSec: cursor,
      endSec: cursor + dur,
      durationSec: dur,
    });
    cursor += dur;
  });

  if (outroSec > 0) {
    segments.push({
      kind: 'outro',
      slideIndex: -1,
      actLabel: 'FINALE',
      title: 'Course Summary',
      startSec: cursor,
      endSec: cursor + outroSec,
      durationSec: outroSec,
    });
    cursor += outroSec;
  }

  return {
    bpm: pace.bpm,
    totalSec: cursor,
    totalBeats: Math.round((cursor * pace.bpm) / 60),
    audioOffsetSec: introSec,
    segments,
  };
}

// ==================== FILM LINT / SELF-CRITIQUE ====================

export interface CineticLintCheck {
  id: string;
  level: 'pass' | 'warn';
  titleAr: string;
  titleEn: string;
  detailAr: string;
  detailEn: string;
}

export interface CineticLintReport {
  score: number;
  grade: 'A' | 'B' | 'C';
  checks: CineticLintCheck[];
}

export function lintCineticFilm(
  slides: Pick<Slide, 'title' | 'elements'>[],
  config: CineticFilmConfig,
  hasAudio: boolean
): CineticLintReport {
  const pace = CINETIC_PACE_PRESETS[config.pace];
  const checks: CineticLintCheck[] = [];

  // 1. Slide count & runtime rhythm
  const count = slides.length;
  const countOk = count >= 3 && count <= 24;
  checks.push({
    id: 'runtime',
    level: countOk ? 'pass' : 'warn',
    titleAr: 'إيقاع وعدد اللقطات',
    titleEn: 'Runtime & Shot Count',
    detailAr: countOk
      ? `${count} لقطة متوازنة بمعدل ${pace.bpm} BPM.`
      : `عدد الشرائح (${count}) يفضّل أن يكون بين 3 و24 لإيقاع سينمائي أفضل.`,
    detailEn: countOk
      ? `${count} balanced shots paced at ${pace.bpm} BPM.`
      : `${count} slides; 3–24 shots yield stronger cinematic pacing.`,
  });

  // 2. Fragment title brevity (Cinetic plain-language short-phrase rule)
  const longTitles = slides.filter((s) => (s.title || '').trim().split(/\s+/).length > 9).length;
  checks.push({
    id: 'typography_voice',
    level: longTitles === 0 ? 'pass' : 'warn',
    titleAr: 'إيجاز العناوين الحركية',
    titleEn: 'Kinetic Title Brevity',
    detailAr:
      longTitles === 0
        ? 'كل عناوين الشرائح قصيرة ومناسبة للعرض الحركي السريع.'
        : `${longTitles} شريحة تحتوي عنواناً طويلاً (يفضّل ≤ 9 كلمات لكل لقطة).`,
    detailEn:
      longTitles === 0
        ? 'All slide titles are crisp fragments ideal for motion holds.'
        : `${longTitles} slide(s) have long titles (> 9 words); shorter phrases read faster.`,
  });

  // 3. Visual framing & motion life
  const hasLife = config.includeIntroOutro || config.includeFilmGrain || config.transition !== 'crossfade';
  checks.push({
    id: 'motion_life',
    level: hasLife ? 'pass' : 'warn',
    titleAr: 'حيوية الكاميرا والإخراج',
    titleEn: 'Camera Drift & Framing',
    detailAr: hasLife
      ? 'الانتقالات الحركية والانزياح المستمر مفعّلان لمنع الجمود البصري.'
      : 'فعّل بطاقتي البداية/الخاتمة أو انتقالاً حركياً لإضفاء طابع سينمائي.',
    detailEn: hasLife
      ? 'Continuous creep, transitions, and framing prevent dead static holds.'
      : 'Enable intro/outro cards or a dynamic transition for stronger film feel.',
  });

  // 4. Audio / Score synchronization
  const audioOk = hasAudio || config.includeAmbientScore;
  checks.push({
    id: 'audio_sync',
    level: audioOk ? 'pass' : 'warn',
    titleAr: 'الصوت والموسيقى الإيقاعية',
    titleEn: 'Audio & Score Sync',
    detailAr: hasAudio
      ? 'سرد/بودكاست AI متزامن مباشرة مع الخط الزمني للفيديو.'
      : config.includeAmbientScore
        ? `موسيقى خلفية هادئة مولدة تلقائياً ومضبوطة على ${pace.bpm} BPM.`
        : 'الفيديو صامت حالياً — فعّل الموسيقى الإيقاعية أو ولّد تعليقاً صوتياً.',
    detailEn: hasAudio
      ? 'AI narration/podcast audio synced directly to the video timeline.'
      : config.includeAmbientScore
        ? `Subtle procedural ambient score synced to ${pace.bpm} BPM.`
        : 'Video is silent — enable ambient score or synthesize AI narration.',
  });

  // 5. Huashu Art Motion anti-slideshow QA gate (deterministic style + explainer grammar)
  const hasHuashuGrammar = Boolean(config.huashuGrammar && config.huashuGrammar !== 'kinetic_type');
  const hasHuashuArt = Boolean(config.huashuArtStyle && config.huashuArtStyle !== 'none');
  const huashuPass = hasHuashuArt || hasHuashuGrammar || config.transition !== 'crossfade';
  checks.push({
    id: 'huashu_qa',
    level: huashuPass ? 'pass' : 'warn',
    titleAr: 'بوابة جودة Huashu الفنية',
    titleEn: 'Huashu Art & Motion QA',
    detailAr:
      hasHuashuArt || hasHuashuGrammar
        ? `أسلوب فني/منهجية شرح ثابتة البذرة (بدون وميض عشوائي) مع إيقاع ${pace.bpm} BPM.`
        : 'يمكن اختيار وصفة فنية (فان غوخ/مونيه/باوهاوس) أو أسلوب شرح (3Blue1Brown/Vox) لرفع الهوية البصرية.',
      detailEn:
        hasHuashuArt || hasHuashuGrammar
          ? `Deterministic art/grammar layers active (seed-locked, flicker-free) at ${pace.bpm} BPM.`
          : 'Pick an art recipe (Van Gogh/Monet/Bauhaus) or grammar (3B1B/Vox) to elevate visual identity.',
  });

  // 6. Explainer Video channel visual grounding
  const hasExplainer = Boolean(config.explainerChannel && config.explainerChannel !== 'none');
  checks.push({
    id: 'explainer_grounding',
    level: 'pass',
    titleAr: 'ربط الرسوم والمشاهد بالمصدر (Explainer)',
    titleEn: 'Source-Grounded Explainer Visuals',
    detailAr: hasExplainer
      ? `قالب قناة ${config.explainerChannel} نشط بأبعاد ${config.explainerAspect || '16:9'} مع رسوم ومخططات مولّدة مباشرة من المصادر.`
      : `الأبعاد الحالية ${config.explainerAspect || '16:9'} — يمكنك اختيار قالب قناة (Kurzgesagt / Vox / 3Blue1Brown / Data Story) لربط الرسوم بالموضوع.`,
    detailEn: hasExplainer
      ? `Channel template "${config.explainerChannel}" active (${config.explainerAspect || '16:9'}) with source-derived visual diagrams.`
      : `Format ${config.explainerAspect || '16:9'} — pick a channel style (Kurzgesagt / Vox / 3Blue1Brown / Data Story) for source-bound diagrams.`,
  });

  const passed = checks.filter((c) => c.level === 'pass').length;
  const score = Math.round((passed / checks.length) * 100);
  const grade: 'A' | 'B' | 'C' = score >= 90 ? 'A' : score >= 70 ? 'B' : 'C';

  return { score, grade, checks };
}

// ==================== EDITABLE CODE EXPORTS (CINETIC DUAL OUTPUT) ====================

function escapeHtml(raw: string): string {
  return String(raw ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeJsString(raw: string): string {
  return JSON.stringify(String(raw ?? '')).replace(/<\//g, '<\\/');
}

/**
 * Exports an editable React / Remotion film composition inspired by Leonxlnx/cinetic
 * containing the course's real acts, BPM pacing, easing constants, and slide titles.
 */
export function generateCineticRemotionCode(
  courseTitle: string,
  slides: Pick<Slide, 'title' | 'notes'>[],
  config: CineticFilmConfig,
  isRtl: boolean
): string {
  const pace = CINETIC_PACE_PRESETS[config.pace];
  const look = CINETIC_LOOK_PRESETS[config.look];
  const timeline = buildCineticTimeline(slides, undefined, config);
  const fps = 30;
  const totalFrames = Math.max(fps * 4, Math.round(timeline.totalSec * fps));

  const scenesJson = JSON.stringify(
    timeline.segments.map((seg) => ({
      kind: seg.kind,
      act: seg.actLabel,
      title: seg.title,
      notes: seg.slideIndex >= 0 ? (slides[seg.slideIndex]?.notes || '').slice(0, 180) : '',
      from: Math.round(seg.startSec * fps),
      durationInFrames: Math.max(15, Math.round(seg.durationSec * fps)),
    })),
    null,
    2
  );

  return `// Generated by Alpha Slides · Cinetic Motion Director (Remotion-compatible)
// Inspired by https://github.com/Leonxlnx/cinetic
import React from 'react';
import { AbsoluteFill, Composition, interpolate, Sequence, useCurrentFrame, useVideoConfig } from 'remotion';

export const FILM_CONFIG = {
  title: ${safeJsString(courseTitle || 'Course Film')},
  direction: ${safeJsString(isRtl ? 'rtl' : 'ltr')},
  fps: ${fps},
  width: 1280,
  height: 720,
  bpm: ${pace.bpm},
  pace: ${safeJsString(config.pace)},
  look: ${safeJsString(config.look)},
  transition: ${safeJsString(config.transition)},
  accent: ${safeJsString(look.accent)},
  stageBgStart: ${safeJsString(look.stageBgStart)},
  stageBgEnd: ${safeJsString(look.stageBgEnd)},
  textPrimary: ${safeJsString(look.textPrimary)},
  textMuted: ${safeJsString(look.textMuted)},
  totalFrames: ${totalFrames},
} as const;

export const SCENES = ${scenesJson};

const easeOutQuint = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 5);

const CineticSceneCard: React.FC<{
  act: string;
  title: string;
  notes?: string;
  kind: string;
}> = ({ act, title, notes, kind }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const enter = easeOutQuint(frame / Math.max(12, Math.round(durationInFrames * 0.2)));
  const creep = interpolate(frame, [0, durationInFrames], [1, 1 + ${pace.creepZoom}], {
    extrapolateRight: 'clamp',
  });
  const translateY = (1 - enter) * 28;

  return (
    <AbsoluteFill
      dir={FILM_CONFIG.direction}
      style={{
        background: \`linear-gradient(135deg, \${FILM_CONFIG.stageBgStart}, \${FILM_CONFIG.stageBgEnd})\`,
        color: FILM_CONFIG.textPrimary,
        fontFamily: 'system-ui, -apple-system, sans-serif',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 80,
      }}
    >
      <div
        style={{
          transform: \`scale(\${creep}) translateY(\${translateY}px)\`,
          opacity: enter,
          maxWidth: 960,
          width: '100%',
          textAlign: FILM_CONFIG.direction === 'rtl' ? 'right' : 'left',
        }}
      >
        <div
          style={{
            fontSize: 16,
            letterSpacing: 3,
            fontWeight: 700,
            color: FILM_CONFIG.accent,
            marginBottom: 18,
          }}
        >
          {act} · {FILM_CONFIG.bpm} BPM
        </div>
        <h1 style={{ fontSize: kind === 'intro' ? 68 : 52, lineHeight: 1.15, margin: 0 }}>
          {title}
        </h1>
        {notes && (
          <p style={{ fontSize: 22, color: FILM_CONFIG.textMuted, marginTop: 24, lineHeight: 1.55 }}>
            {notes}
          </p>
        )}
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          height: 5,
          width: \`\${(frame / durationInFrames) * 100}%\`,
          background: FILM_CONFIG.accent,
        }}
      />
    </AbsoluteFill>
  );
};

export const CineticCourseFilm: React.FC = () => (
  <AbsoluteFill>
    {SCENES.map((scene, idx) => (
      <Sequence key={idx} from={scene.from} durationInFrames={scene.durationInFrames}>
        <CineticSceneCard
          act={scene.act}
          title={scene.title}
          notes={scene.notes}
          kind={scene.kind}
        />
      </Sequence>
    ))}
  </AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
  <Composition
    id="CineticCourseFilm"
    component={CineticCourseFilm}
    durationInFrames={FILM_CONFIG.totalFrames}
    fps={FILM_CONFIG.fps}
    width={FILM_CONFIG.width}
    height={FILM_CONFIG.height}
  />
);
`;
}

/**
 * Generates a standalone interactive HTML kinetic film player (safe escaping, zero external scripts).
 */
export function generateCineticHtmlPlayer(
  courseTitle: string,
  slides: Pick<Slide, 'title' | 'notes'>[],
  config: CineticFilmConfig,
  isRtl: boolean
): string {
  const pace = CINETIC_PACE_PRESETS[config.pace];
  const look = CINETIC_LOOK_PRESETS[config.look];
  const timeline = buildCineticTimeline(slides, undefined, config);

  const safeData = JSON.stringify(
    timeline.segments.map((seg) => ({
      kind: seg.kind,
      act: seg.actLabel,
      title: seg.title,
      notes: seg.slideIndex >= 0 ? (slides[seg.slideIndex]?.notes || '').slice(0, 200) : '',
      startSec: Number(seg.startSec.toFixed(2)),
      endSec: Number(seg.endSec.toFixed(2)),
    }))
  ).replace(/<\//g, '<\\/');

  return `<!DOCTYPE html>
<html lang="${isRtl ? 'ar' : 'en'}" dir="${isRtl ? 'rtl' : 'ltr'}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escapeHtml(courseTitle || 'Cinetic Course Film')}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      background: linear-gradient(135deg, ${look.stageBgStart}, ${look.stageBgEnd});
      color: ${look.textPrimary};
      font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      overflow: hidden;
      padding: 40px;
    }
    .stage {
      width: min(1040px, 100%);
      aspect-ratio: 16 / 9;
      border-radius: 20px;
      border: 1px solid ${look.frameBorder};
      box-shadow: 0 32px 80px ${look.cardShadow};
      background: linear-gradient(135deg, ${look.stageBgStart}, ${look.stageBgEnd});
      padding: 64px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      position: relative;
      overflow: hidden;
    }
    .act {
      font-size: 13px;
      font-weight: 800;
      letter-spacing: 0.18em;
      color: ${look.accent};
      margin-bottom: 16px;
    }
    .title {
      font-size: clamp(28px, 4.4vw, 56px);
      font-weight: 800;
      line-height: 1.15;
      transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.45s ease;
    }
    .notes {
      margin-top: 22px;
      font-size: clamp(14px, 1.8vw, 20px);
      color: ${look.textMuted};
      max-width: 720px;
      line-height: 1.6;
    }
    .bar {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 5px;
      background: ${look.barTrack};
    }
    .bar > i {
      display: block;
      height: 100%;
      width: 0%;
      background: ${look.accent};
      transition: width 0.08s linear;
    }
    .controls {
      margin-top: 20px;
      display: flex;
      gap: 12px;
      align-items: center;
      font-size: 13px;
      color: ${look.textMuted};
    }
    button {
      background: ${look.accent};
      color: #fff;
      border: 0;
      border-radius: 999px;
      padding: 9px 20px;
      font-weight: 700;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <div class="stage">
    <div class="act" id="actLabel">ACT 00</div>
    <h1 class="title" id="sceneTitle">${escapeHtml(courseTitle || 'Course Film')}</h1>
    <p class="notes" id="sceneNotes"></p>
    <div class="bar"><i id="progressBar"></i></div>
  </div>
  <div class="controls">
    <button id="toggleBtn">${isRtl ? 'تشغيل / إيقاف' : 'Play / Pause'}</button>
    <span id="clockLabel">0.0s / ${timeline.totalSec.toFixed(1)}s · ${pace.bpm} BPM</span>
  </div>
  <script>
    const SCENES = ${safeData};
    const TOTAL = ${Number(timeline.totalSec.toFixed(2))};
    let playing = true;
    let t = 0;
    let last = performance.now();
    let activeIdx = -1;

    const actEl = document.getElementById('actLabel');
    const titleEl = document.getElementById('sceneTitle');
    const notesEl = document.getElementById('sceneNotes');
    const barEl = document.getElementById('progressBar');
    const clockEl = document.getElementById('clockLabel');
    const btn = document.getElementById('toggleBtn');

    btn.addEventListener('click', () => {
      playing = !playing;
      last = performance.now();
    });

    function tick(now) {
      const dt = (now - last) / 1000;
      last = now;
      if (playing) {
        t += dt;
        if (t >= TOTAL) t = 0;
      }
      const idx = Math.max(0, SCENES.findIndex((s) => t >= s.startSec && t < s.endSec));
      if (idx !== activeIdx && SCENES[idx]) {
        activeIdx = idx;
        const sc = SCENES[idx];
        actEl.textContent = sc.act + ' · ${pace.bpm} BPM';
        titleEl.style.opacity = '0';
        titleEl.style.transform = 'translateY(18px)';
        setTimeout(() => {
          titleEl.textContent = sc.title;
          notesEl.textContent = sc.notes || '';
          titleEl.style.opacity = '1';
          titleEl.style.transform = 'translateY(0)';
        }, 60);
      }
      barEl.style.width = ((t / TOTAL) * 100).toFixed(2) + '%';
      clockEl.textContent = t.toFixed(1) + 's / ' + TOTAL.toFixed(1) + 's · ${pace.bpm} BPM';
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  </script>
</body>
</html>`;
}
