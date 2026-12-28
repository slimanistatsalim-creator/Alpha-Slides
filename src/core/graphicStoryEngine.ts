import JSZip from 'jszip';
import { createId } from './courseEngine';
import { ImageElement, Presentation, Slide, TextElement, TransitionKind } from './types';
import { encodeAudioBufferToWavBlob } from './storyMusicEngine';
import { convertVideoBlobToMp4, resolveVideoFileExtension } from './videoExportClient';

export type StoryArtStyle =
  | 'cinematic_comic'
  | 'franco_belgian'
  | 'manga_noir'
  | 'manhwa_color'
  | 'vintage_silver_age'
  | 'noir_detective'
  | 'spider_verse'
  | 'ghibli_anime'
  | 'modern_anime'
  | 'retro_90s_anime'
  | 'pixar_3d'
  | 'classic_90s_2d'
  | 'arcane_painterly'
  | 'claymation'
  | 'felt_wool_stopmotion'
  | 'tim_burton_gothic'
  | 'vintage_rubber_hose'
  | 'cartoon_90s_upa'
  | 'paper_diorama'
  | 'low_poly_3d'
  | 'watercolor_storybook'
  | 'arabic_miniature'
  | 'oil_impasto'
  | 'gouache_editorial'
  | 'charcoal_pastel'
  | 'ink_wash_sumie'
  | 'stickman_director'
  | 'flat_editorial'
  | 'cyber_sketch';

export type StoryStyleCategory = 'all' | 'comic' | 'anime_3d' | 'fine_art' | 'stylized';

export const STORY_STYLE_CATEGORIES: Array<{ id: StoryStyleCategory; labelAr: string; labelEn: string }> = [
  { id: 'all', labelAr: 'الكل (29)', labelEn: 'All (29)' },
  { id: 'comic', labelAr: 'كوميكس', labelEn: 'Comics' },
  { id: 'anime_3d', labelAr: 'أنمي و3D', labelEn: 'Anime & 3D' },
  { id: 'fine_art', labelAr: 'فنون يدوية', labelEn: 'Fine Art' },
  { id: 'stylized', labelAr: 'حديث وتخطيطي', labelEn: 'Stylized' },
];

export type StoryPageLayout =
  | 'classic_2x2'
  | 'cinema_3_rows'
  | 'hero_top_3'
  | 'splash_full'
  | 'dynamic_5';

export type StoryBubbleType = 'speech' | 'thought' | 'shout' | 'whisper' | 'narration';

export type StoryMood =
  | 'heroic'
  | 'mysterious'
  | 'warm'
  | 'tense'
  | 'joyful'
  | 'melancholic'
  | 'dramatic'
  | 'scientific';

export type StoryOrientation = 'landscape' | 'portrait';

export type StoryProductionFormat =
  | 'graphic_comic'
  | 'children_picture_book'
  | 'illustrated_novel'
  | 'video_storyboard'
  | 'manga_webtoon'
  | 'bedtime_fairy_tale'
  | 'motion_comic_reel'
  | 'newspaper_strip'
  | 'visual_novel'
  | 'documentary_explainer';

export interface StoryProductionFormatPreset {
  id: StoryProductionFormat;
  labelAr: string;
  labelEn: string;
  summaryAr: string;
  summaryEn: string;
  defaultOrientation: StoryOrientation;
  defaultLayout: StoryPageLayout | 'mixed';
  defaultGenre: string;
  defaultTransition: StoryTransitionStyle;
  defaultCameraMotion: StoryCameraMotion;
  defaultVideoMode: StoryVideoMode;
  defaultPageCount: number;
  suggestedArtStyle: StoryArtStyle;
  captionMode: 'comic_panel' | 'storybook_plate' | 'novel_prose' | 'cinematic_sub' | 'visual_novel_box' | 'strip_classic';
  hidePanelBadges?: boolean;
  hideSfx?: boolean;
}

export const STORY_PRODUCTION_FORMATS: StoryProductionFormatPreset[] = [
  {
    id: 'graphic_comic',
    labelAr: 'كوميكس / رواية مصورة',
    labelEn: 'Graphic Comic',
    summaryAr: 'شبكة مشاهد متعددة مع فقاعات حوار ومؤثرات صوتية.',
    summaryEn: 'Multi-panel grids with speech bubbles and dramatic SFX.',
    defaultOrientation: 'landscape',
    defaultLayout: 'mixed',
    defaultGenre: 'adventure',
    defaultTransition: 'cinematic_fade',
    defaultCameraMotion: 'gentle_zoom',
    defaultVideoMode: 'panel_cinema',
    defaultPageCount: 3,
    suggestedArtStyle: 'cinematic_comic',
    captionMode: 'comic_panel',
  },
  {
    id: 'children_picture_book',
    labelAr: 'كتاب أطفال مصوّر',
    labelEn: "Children's Book",
    summaryAr: 'صفحة كاملة مرسومة وسرد دافئ مبسّط للقراءة بصوت عالٍ.',
    summaryEn: 'Full-page warm art with gentle read-aloud narration.',
    defaultOrientation: 'portrait',
    defaultLayout: 'splash_full',
    defaultGenre: 'kids_fable',
    defaultTransition: 'page_turn',
    defaultCameraMotion: 'gentle_zoom',
    defaultVideoMode: 'page_overview',
    defaultPageCount: 4,
    suggestedArtStyle: 'watercolor_storybook',
    captionMode: 'storybook_plate',
    hidePanelBadges: true,
    hideSfx: true,
  },
  {
    id: 'illustrated_novel',
    labelAr: 'قصة روائية مصورة',
    labelEn: 'Illustrated Novel',
    summaryAr: 'فصول أدبية وسرد روائي غني مرفق بلوحات فنية كبيرة.',
    summaryEn: 'Literary prose chapters paired with atmospheric plates.',
    defaultOrientation: 'portrait',
    defaultLayout: 'splash_full',
    defaultGenre: 'history_doc',
    defaultTransition: 'film_dissolve',
    defaultCameraMotion: 'gentle_zoom',
    defaultVideoMode: 'page_overview',
    defaultPageCount: 4,
    suggestedArtStyle: 'oil_impasto',
    captionMode: 'novel_prose',
    hidePanelBadges: true,
    hideSfx: true,
  },
  {
    id: 'video_storyboard',
    labelAr: 'قصة فيديو (ستوري بورد)',
    labelEn: 'Video Story',
    summaryAr: 'لقطات سينمائية عريضة جاهزة للتعليق الصوتي والمونتاج.',
    summaryEn: 'Widescreen cinema frames with voiceover subtitle bars.',
    defaultOrientation: 'landscape',
    defaultLayout: 'cinema_3_rows',
    defaultGenre: 'adventure',
    defaultTransition: 'whip_pan',
    defaultCameraMotion: 'dramatic_push',
    defaultVideoMode: 'panel_cinema',
    defaultPageCount: 3,
    suggestedArtStyle: 'pixar_3d',
    captionMode: 'cinematic_sub',
    hideSfx: true,
  },
  {
    id: 'manga_webtoon',
    labelAr: 'مانغا / ويب تون عمودي',
    labelEn: 'Manga / Webtoon',
    summaryAr: 'تتابع عمودي سريع الإيقاع مناسب للهاتف ولقطات مقربة.',
    summaryEn: 'Vertical scroll rhythm with expressive close-up beats.',
    defaultOrientation: 'portrait',
    defaultLayout: 'cinema_3_rows',
    defaultGenre: 'adventure',
    defaultTransition: 'ken_burns_zoom',
    defaultCameraMotion: 'dramatic_push',
    defaultVideoMode: 'panel_cinema',
    defaultPageCount: 4,
    suggestedArtStyle: 'manhwa_color',
    captionMode: 'comic_panel',
  },
  {
    id: 'bedtime_fairy_tale',
    labelAr: 'حكاية قبل النوم',
    labelEn: 'Bedtime Tale',
    summaryAr: 'إيقاع هادئ وشاعري برسوم حالمة ونهاية تربوية مريحة.',
    summaryEn: 'Soothing lyrical pacing with dreamy cozy illustrations.',
    defaultOrientation: 'landscape',
    defaultLayout: 'splash_full',
    defaultGenre: 'kids_fable',
    defaultTransition: 'cinematic_fade',
    defaultCameraMotion: 'gentle_zoom',
    defaultVideoMode: 'page_overview',
    defaultPageCount: 4,
    suggestedArtStyle: 'ghibli_anime',
    captionMode: 'storybook_plate',
    hidePanelBadges: true,
    hideSfx: true,
  },
  {
    id: 'motion_comic_reel',
    labelAr: 'موشن كوميك / ريلز قصير',
    labelEn: 'Motion Reel',
    summaryAr: 'طولي سريع (Shorts/Reels) بخطاف قوي في المشهد الأول.',
    summaryEn: 'Fast vertical short-form story built for viral pacing.',
    defaultOrientation: 'portrait',
    defaultLayout: 'cinema_3_rows',
    defaultGenre: 'scifi',
    defaultTransition: 'whip_pan',
    defaultCameraMotion: 'dramatic_push',
    defaultVideoMode: 'story_reel_dynamic',
    defaultPageCount: 3,
    suggestedArtStyle: 'spider_verse',
    captionMode: 'cinematic_sub',
  },
  {
    id: 'newspaper_strip',
    labelAr: 'شريط كاريكاتير صحفي',
    labelEn: 'Comic Strip',
    summaryAr: '3 مشاهد متتابعة: تمهيد ثم تصاعد ثم مفارقة طريفة.',
    summaryEn: 'Classic 3-beat setup, build-up, and witty punchline strip.',
    defaultOrientation: 'landscape',
    defaultLayout: 'cinema_3_rows',
    defaultGenre: 'comedy',
    defaultTransition: 'page_turn',
    defaultCameraMotion: 'static',
    defaultVideoMode: 'comic_dub_theater',
    defaultPageCount: 2,
    suggestedArtStyle: 'cartoon_90s_upa',
    captionMode: 'strip_classic',
  },
  {
    id: 'visual_novel',
    labelAr: 'رواية بصرية حوارية',
    labelEn: 'Visual Novel',
    summaryAr: 'تركيز على تعابير الشخصيات ومربع حوار سينمائي أسفل المشهد.',
    summaryEn: 'Character-driven scenes with bottom dialogue plates.',
    defaultOrientation: 'landscape',
    defaultLayout: 'splash_full',
    defaultGenre: 'mystery',
    defaultTransition: 'blur_focus',
    defaultCameraMotion: 'gentle_zoom',
    defaultVideoMode: 'comic_dub_theater',
    defaultPageCount: 4,
    suggestedArtStyle: 'modern_anime',
    captionMode: 'visual_novel_box',
    hidePanelBadges: true,
    hideSfx: true,
  },
  {
    id: 'documentary_explainer',
    labelAr: 'قصة وثائقية وتعليمية',
    labelEn: 'Documentary Story',
    summaryAr: 'سرد معرفي موثّق بالمصادر ولقطات توضيحية مترابطة.',
    summaryEn: 'Fact-grounded visual chapters ideal for learning and explainers.',
    defaultOrientation: 'landscape',
    defaultLayout: 'hero_top_3',
    defaultGenre: 'history_doc',
    defaultTransition: 'film_dissolve',
    defaultCameraMotion: 'pan_ltr',
    defaultVideoMode: 'panel_cinema',
    defaultPageCount: 3,
    suggestedArtStyle: 'gouache_editorial',
    captionMode: 'cinematic_sub',
    hideSfx: true,
  },
];

export function getProductionFormatPreset(format?: StoryProductionFormat): StoryProductionFormatPreset {
  return STORY_PRODUCTION_FORMATS.find((f) => f.id === format) ?? STORY_PRODUCTION_FORMATS[0];
}

export type StorySourceKind = 'youtube' | 'video' | 'website' | 'pdf' | 'audio' | 'image' | 'file' | 'ai' | 'text';

export interface StorySourceItem {
  id: string;
  kind: StorySourceKind;
  title: string;
  location: string;
  content: string;
  sizeOrMeta?: string;
  embedUrl?: string;
  status: 'ready' | 'error';
  /** True when this source was already used in a previous generated story. */
  isPrevious?: boolean;
}

const DEFAULT_STARTER_TITLES = new Set([
  'رحلة الضوء: قصة مصورة تفاعلية',
  'journey of light: graphic story',
  'untitled graphic story',
  'graphic story',
]);

export function isDefaultStarterTitle(title?: string | null): boolean {
  const norm = String(title || '').trim().toLowerCase();
  return !norm || DEFAULT_STARTER_TITLES.has(norm);
}

/**
 * Returns only freshly imported sources (not used in a previous story) so
 * newly generated stories never blend with earlier story sources.
 */
export function getActiveStorySources(sources: StorySourceItem[]): StorySourceItem[] {
  const fresh = sources.filter((s) => !s.isPrevious);
  return fresh;
}

/**
 * Guarantees a newly generated story title never matches a starter title
 * or any previously generated title in avoidTitles.
 */
export function ensureDistinctStoryTitle(
  candidate: string,
  avoidTitles: string[] = [],
  sourceTitles: string[] = []
): string {
  const norm = (t: string) => t.trim().toLowerCase().replace(/\s+/g, ' ');
  const blocked = new Set(avoidTitles.map(norm).filter(Boolean));
  const cleanCandidate = String(candidate || '').trim();

  if (cleanCandidate && !isDefaultStarterTitle(cleanCandidate) && !blocked.has(norm(cleanCandidate))) {
    return cleanCandidate.slice(0, 140);
  }

  const cleanSource = sourceTitles
    .map((t) => String(t || '').replace(/\.[a-z0-9]{2,5}$/i, '').trim())
    .find((t) => t.length >= 3 && !blocked.has(norm(t)));

  if (cleanSource) {
    const derived = cleanSource.slice(0, 96);
    if (!blocked.has(norm(derived))) return derived;
  }

  const base = cleanCandidate && !isDefaultStarterTitle(cleanCandidate)
    ? cleanCandidate.slice(0, 110)
    : cleanSource
      ? cleanSource.slice(0, 110)
      : 'قصة مصورة جديدة';

  let n = 2;
  let next = `${base} (${n})`;
  while (blocked.has(norm(next)) && n < 100) {
    n += 1;
    next = `${base} (${n})`;
  }
  return next.slice(0, 140);
}

export interface StoryCharacter {
  id: string;
  name: string;
  role: string;
  visualDescription: string;
  accentColor: string;
}

export interface StoryBubble {
  id: string;
  speaker: string;
  text: string;
  type: StoryBubbleType;
  /** Percentage 15..85 inside the panel */
  x: number;
  /** Percentage 15..82 inside the panel */
  y: number;
}

export interface StoryPanel {
  id: string;
  title: string;
  caption: string;
  sfx: string;
  cameraAngle: string;
  mood: StoryMood;
  visualPrompt: string;
  sourceRef: string;
  characterNames: string[];
  bubbles: StoryBubble[];
  imageUrl?: string;
  imageProvider?: string;
}

export type StoryTransitionStyle =
  | 'cinematic_fade'
  | 'ken_burns_zoom'
  | 'iris_reveal'
  | 'whip_pan'
  | 'film_dissolve'
  | 'curtain_split'
  | 'page_turn'
  | 'blur_focus';

export type StoryCameraMotion =
  | 'gentle_zoom'
  | 'pan_ltr'
  | 'pan_rtl'
  | 'dramatic_push'
  | 'static';

export interface StoryTransitionPreset {
  id: StoryTransitionStyle;
  labelAr: string;
  labelEn: string;
  slideTransitionKind: TransitionKind;
  durationMs: number;
}

export const STORY_TRANSITION_PRESETS: StoryTransitionPreset[] = [
  { id: 'cinematic_fade', labelAr: 'تلاشٍ سينمائي ناعم', labelEn: 'Cinematic Fade', slideTransitionKind: 'fade', durationMs: 650 },
  { id: 'ken_burns_zoom', labelAr: 'تقريب كين بيرنز', labelEn: 'Ken Burns Zoom', slideTransitionKind: 'zoom', durationMs: 750 },
  { id: 'iris_reveal', labelAr: 'فتحة عدسة (Iris)', labelEn: 'Iris Reveal', slideTransitionKind: 'shape', durationMs: 700 },
  { id: 'whip_pan', labelAr: 'تحريك سينيمائي سريع (Whip Pan)', labelEn: 'Whip Pan', slideTransitionKind: 'push', durationMs: 520 },
  { id: 'film_dissolve', labelAr: 'ذوبان فيلمي متداخل', labelEn: 'Film Dissolve', slideTransitionKind: 'dissolve', durationMs: 700 },
  { id: 'curtain_split', labelAr: 'ستارة سينمائية منقسمة', labelEn: 'Curtain Split', slideTransitionKind: 'split', durationMs: 680 },
  { id: 'page_turn', labelAr: 'تقليب صفحة مصوّرة', labelEn: 'Page Turn', slideTransitionKind: 'cover', durationMs: 650 },
  { id: 'blur_focus', labelAr: 'تركيز عدسة سينمائية', labelEn: 'Blur Focus', slideTransitionKind: 'morph', durationMs: 720 },
];

export const STORY_CAMERA_MOTIONS: Array<{ id: StoryCameraMotion; labelAr: string; labelEn: string }> = [
  { id: 'gentle_zoom', labelAr: 'تقريب سينمائي هادئ', labelEn: 'Gentle Zoom In' },
  { id: 'pan_ltr', labelAr: 'بانوراما أفقية (LTR)', labelEn: 'Slow Pan LTR' },
  { id: 'pan_rtl', labelAr: 'بانوراما عكسية (RTL)', labelEn: 'Slow Pan RTL' },
  { id: 'dramatic_push', labelAr: 'دفع درامي للتركيز', labelEn: 'Dramatic Push' },
  { id: 'static', labelAr: 'إطار ثابت نقي', labelEn: 'Static Frame' },
];

export interface StoryPage {
  id: string;
  pageTitle: string;
  layoutTemplate: StoryPageLayout;
  panels: StoryPanel[];
  transitionOverride?: StoryTransitionStyle;
}

export interface GraphicStoryProject {
  id: string;
  title: string;
  logline: string;
  genre: string;
  artStyle: StoryArtStyle;
  productionFormat?: StoryProductionFormat;
  language: 'ar' | 'en' | 'fr';
  orientation: StoryOrientation;
  visualSeed: number;
  styleBible: string;
  colorPalette: string[];
  transitionStyle: StoryTransitionStyle;
  cameraMotion: StoryCameraMotion;
  characters: StoryCharacter[];
  pages: StoryPage[];
  sources: StorySourceItem[];
  updatedAt: string;
}

export interface StoryArtStylePreset {
  id: StoryArtStyle;
  category: Exclude<StoryStyleCategory, 'all'>;
  labelAr: string;
  labelEn: string;
  promptCue: string;
  negativeCue: string;
  styleLockSummary: string;
  paperBg: string;
  inkColor: string;
  accentColor: string;
  gutterColor: string;
  palette: string[];
}

export const STORY_ART_STYLES: StoryArtStylePreset[] = [
  // ── Comics & Graphic Novels ──
  {
    id: 'cinematic_comic',
    category: 'comic',
    labelAr: 'كوميكس سينمائي',
    labelEn: 'Cinematic Comic',
    promptCue: 'Modern cinematic graphic novel comic panel, bold inked contours, painterly cel-shading, dramatic chiaroscuro rim lighting, deep atmospheric perspective, no text',
    negativeCue: 'photorealistic photo, 3d plastic render, watercolor wash, inconsistent style, speech bubbles, text, watermark',
    styleLockSummary: 'One unified cinematic graphic novel style, identical inked line weight, dramatic chiaroscuro lighting, consistent character faces and outfits across every panel, zero text',
    paperBg: '#f6f5f2',
    inkColor: '#0f172a',
    accentColor: '#1d4ed8',
    gutterColor: '#e2e8f0',
    palette: ['#0f172a', '#1d4ed8', '#f59e0b', '#f6f5f2'],
  },
  {
    id: 'franco_belgian',
    category: 'comic',
    labelAr: 'خط واضح أوروبي',
    labelEn: 'Ligne Claire',
    promptCue: 'European Franco-Belgian Ligne Claire comic illustration, crisp uniform black ink outlines, luminous flat vibrant colors, minimal shading, intricate architecture, no text',
    negativeCue: 'heavy gradients, blurry edges, photorealistic, dark noir shadows, text, speech bubbles',
    styleLockSummary: 'Strict Franco-Belgian Ligne Claire art style, uniform black ink outlines, luminous flat fills, identical character proportions and costumes across every panel, zero text',
    paperBg: '#fbfaf5',
    inkColor: '#111827',
    accentColor: '#0284c7',
    gutterColor: '#ffffff',
    palette: ['#111827', '#0284c7', '#f59e0b', '#fbfaf5'],
  },
  {
    id: 'manga_noir',
    category: 'comic',
    labelAr: 'مانغا حبرية',
    labelEn: 'Manga Ink',
    promptCue: 'High-contrast Japanese manga black and white ink illustration, crisp G-pen linework, subtle halftone screentones, dynamic speed lines, expressive eyes, no text',
    negativeCue: 'color paint, watercolor, 3d render, photograph, blurry shading, text, speech bubbles',
    styleLockSummary: 'Strict monochrome Japanese manga ink style with black G-pen lines and halftone screentones, zero color drift, identical character hairstyles and features across every panel',
    paperBg: '#ffffff',
    inkColor: '#09090b',
    accentColor: '#27272a',
    gutterColor: '#f4f4f5',
    palette: ['#09090b', '#3f3f46', '#a1a1aa', '#ffffff'],
  },
  {
    id: 'manhwa_color',
    category: 'comic',
    labelAr: 'ويب تون ملوّن',
    labelEn: 'Webtoon Color',
    promptCue: 'Polished Korean webtoon manhwa digital illustration, sleek sharp lineart, radiant soft-cell shading, glowing ambient highlights, expressive modern characters, no text',
    negativeCue: 'black and white manga, vintage halftone, oil painting texture, photorealistic photo, text, speech bubbles',
    styleLockSummary: 'Unified modern Korean webtoon digital illustration style, sleek lineart and soft radiant cel-shading, consistent character faces and modern outfits across every panel',
    paperBg: '#f8fafc',
    inkColor: '#1e1b4b',
    accentColor: '#4f46e5',
    gutterColor: '#eef2ff',
    palette: ['#1e1b4b', '#4f46e5', '#06b6d4', '#f8fafc'],
  },
  {
    id: 'vintage_silver_age',
    category: 'comic',
    labelAr: 'كوميكس كلاسيكي',
    labelEn: 'Vintage Comic',
    promptCue: 'Classic 1960s silver-age comic book panel art, aged cream newsprint texture, Ben-Day halftone dots, bold heroic black ink crosshatching, primary retro palette, no text',
    negativeCue: 'modern 3d render, anime eyes, glossy digital airbrush, photograph, text, speech bubbles',
    styleLockSummary: 'Consistent retro 1960s comic book style with aged paper texture, Ben-Day halftone shading, bold ink crosshatching, identical vintage palette and hero designs throughout',
    paperBg: '#f7f1e1',
    inkColor: '#18181b',
    accentColor: '#dc2626',
    gutterColor: '#efe7d2',
    palette: ['#18181b', '#dc2626', '#2563eb', '#f59e0b'],
  },
  {
    id: 'noir_detective',
    category: 'comic',
    labelAr: 'نوار غامض',
    labelEn: 'Noir Graphic',
    promptCue: 'Moody graphic novel noir illustration, stark heavy black ink shadows, high-contrast chiaroscuro, rain-slicked reflections, selective crimson accent light, no text',
    negativeCue: 'pastel colors, cheerful cartoon, bright flat fills, watercolor flowers, text, speech bubbles',
    styleLockSummary: 'Strict graphic novel noir aesthetic, heavy black ink shadows, selective warm amber and crimson accents, consistent moody lighting and character silhouettes across every panel',
    paperBg: '#e5e7eb',
    inkColor: '#0a0a0a',
    accentColor: '#be123c',
    gutterColor: '#111827',
    palette: ['#0a0a0a', '#334155', '#be123c', '#f1f5f9'],
  },
  {
    id: 'spider_verse',
    category: 'comic',
    labelAr: 'سبايدر فيرس',
    labelEn: 'Spider-Verse',
    promptCue: 'Into the Spider-Verse animation style, comic book aesthetic, halftone dots, chromatic aberration, bold ink lines, dynamic action pose, vibrant neon colors, 2.5D render, no text',
    negativeCue: 'flat muted pastel, watercolor wash, photorealistic photo, plain 3d plastic, text, speech bubbles',
    styleLockSummary: 'Strict Into the Spider-Verse 2.5D comic style, bold ink outlines, halftone dots, chromatic aberration, vibrant neon palette across every panel, zero text',
    paperBg: '#f3f0ff',
    inkColor: '#0f172a',
    accentColor: '#e11d48',
    gutterColor: '#1e1b4b',
    palette: ['#0f172a', '#e11d48', '#06b6d4', '#facc15'],
  },
  // ── Anime & 3D ──
  {
    id: 'ghibli_anime',
    category: 'anime_3d',
    labelAr: 'استوديو جيبلي',
    labelEn: 'Studio Ghibli',
    promptCue: 'Studio Ghibli style, Hayao Miyazaki aesthetic, hand-drawn 2D animation, soft watercolor backgrounds, lush nature, nostalgic warm atmosphere, whimsical, no text',
    negativeCue: 'photorealistic, western comic crosshatching, harsh neon, low-poly, text, speech bubbles',
    styleLockSummary: 'Unified Studio Ghibli hand-drawn 2D anime style, soft watercolor backgrounds, lush nature, nostalgic warm atmosphere, identical character faces and palette throughout',
    paperBg: '#f4f8f5',
    inkColor: '#1f2937',
    accentColor: '#059669',
    gutterColor: '#e6f2ea',
    palette: ['#1f2937', '#059669', '#38bdf8', '#fef3c7'],
  },
  {
    id: 'modern_anime',
    category: 'anime_3d',
    labelAr: 'أنمي ياباني حديث',
    labelEn: 'Modern Anime',
    promptCue: 'modern Japanese anime style, Makoto Shinkai aesthetic, vibrant cel shading, dramatic sky, glowing light particles, crisp lineart, highly detailed background, 4k, no text',
    negativeCue: 'western cartoon, monochrome manga, claymation, photorealistic photo, blurry low quality, text, speech bubbles',
    styleLockSummary: 'Unified modern Japanese anime style inspired by Makoto Shinkai, vibrant cel shading, dramatic sky, glowing light particles, crisp lineart across every panel',
    paperBg: '#f0f7ff',
    inkColor: '#0f172a',
    accentColor: '#2563eb',
    gutterColor: '#dbeafe',
    palette: ['#0f172a', '#2563eb', '#38bdf8', '#fbbf24'],
  },
  {
    id: 'retro_90s_anime',
    category: 'anime_3d',
    labelAr: 'أنمي التسعينيات',
    labelEn: '90s Retro Anime',
    promptCue: '1990s retro anime aesthetic, vintage cel animation, soft VHS glow, film grain, muted pastel color palette, classic anime eyes, nostalgic lo-fi atmosphere, no text',
    negativeCue: 'modern glossy 3d render, harsh neon cyberpunk, photorealistic photo, thick western cartoon, text, speech bubbles',
    styleLockSummary: 'Consistent 1990s retro cel anime aesthetic, soft VHS glow, subtle film grain, muted pastel palette, classic anime proportions across every panel',
    paperBg: '#f7f2f7',
    inkColor: '#27272a',
    accentColor: '#db2777',
    gutterColor: '#ede4ed',
    palette: ['#27272a', '#db2777', '#6366f1', '#fde68a'],
  },
  {
    id: 'pixar_3d',
    category: 'anime_3d',
    labelAr: 'بيكسار وديزني 3D',
    labelEn: '3D Film Render',
    promptCue: '3D Disney Pixar animation style, expressive big eyes, soft volumetric lighting, vibrant colors, highly detailed textures, cute proportions, Unreal Engine 5 render, 8k, no text',
    negativeCue: '2d flat drawing, ink outlines, black and white sketch, harsh grain, text, speech bubbles',
    styleLockSummary: 'Consistent 3D Disney Pixar animation style, expressive big eyes, soft volumetric lighting, vibrant detailed textures, identical 3D character proportions across every panel',
    paperBg: '#f3f6fb',
    inkColor: '#0f172a',
    accentColor: '#0ea5e9',
    gutterColor: '#e2ecf7',
    palette: ['#0f172a', '#0ea5e9', '#f97316', '#f8fafc'],
  },
  {
    id: 'classic_90s_2d',
    category: 'anime_3d',
    labelAr: 'ديزني كلاسيكي 2D',
    labelEn: '90s Classic 2D',
    promptCue: '1990s classic 2D Disney animation style, hand-drawn cel animation, fluid linework, painted watercolor backgrounds, nostalgic warm color palette, expressive character design, no text',
    negativeCue: '3d cgi render, anime sharp eyes, monochrome sketch, neon cyberpunk, text, speech bubbles',
    styleLockSummary: 'Unified 1990s classic 2D cel animation style, fluid hand-drawn linework, painted watercolor backgrounds, nostalgic warm palette across every panel',
    paperBg: '#fcf7ee',
    inkColor: '#292524',
    accentColor: '#d97706',
    gutterColor: '#f3e8d2',
    palette: ['#292524', '#d97706', '#0284c7', '#fcf7ee'],
  },
  {
    id: 'arcane_painterly',
    category: 'anime_3d',
    labelAr: 'آركين (Fortiche)',
    labelEn: 'Arcane Painterly',
    promptCue: 'Arcane League of Legends art style, Fortiche Studio aesthetic, 3D character with hand-painted oil brush textures, dramatic chiaroscuro lighting, gritty atmosphere, expressive facial strokes, no text',
    negativeCue: 'flat vector art, cute chibi cartoon, bright pastel kids style, clean plastic 3d, text, speech bubbles',
    styleLockSummary: 'Strict Arcane Fortiche painterly 3D style, visible hand-painted oil brush textures, dramatic chiaroscuro lighting, gritty expressive portraits across every panel',
    paperBg: '#f1f0f5',
    inkColor: '#18181b',
    accentColor: '#7c3aed',
    gutterColor: '#27272a',
    palette: ['#18181b', '#7c3aed', '#06b6d4', '#f59e0b'],
  },
  {
    id: 'claymation',
    category: 'anime_3d',
    labelAr: 'صلصال (Claymation)',
    labelEn: 'Claymation',
    promptCue: 'claymation style, Aardman Animations aesthetic, stop-motion animation, visible clay fingerprints, handmade miniature set, soft studio lighting, depth of field, no text',
    negativeCue: '2d vector flat art, anime lineart, photorealistic human skin, sharp neon digital, text',
    styleLockSummary: 'Strict handcrafted Aardman-inspired stop-motion claymation style, visible clay fingerprints, miniature handmade sets, soft studio lighting across every panel',
    paperBg: '#faf5ef',
    inkColor: '#292524',
    accentColor: '#ea580c',
    gutterColor: '#f1e7dc',
    palette: ['#292524', '#ea580c', '#0d9488', '#faf5ef'],
  },
  {
    id: 'felt_wool_stopmotion',
    category: 'anime_3d',
    labelAr: 'دمى الصوف واللبّاد',
    labelEn: 'Felt & Wool',
    promptCue: 'needle felted wool animation style, stop-motion puppet, fuzzy felt textures, miniature handmade world, cozy soft lighting, shallow depth of field, macro photography look, no text',
    negativeCue: '2d flat drawing, glossy plastic 3d, sharp comic ink outlines, gritty neon, text, speech bubbles',
    styleLockSummary: 'Unified needle-felted wool stop-motion style, fuzzy handmade felt puppet textures, cozy soft miniature lighting, shallow depth of field across every panel',
    paperBg: '#fbf7f2',
    inkColor: '#44403c',
    accentColor: '#be123c',
    gutterColor: '#f3ebe1',
    palette: ['#44403c', '#be123c', '#0f766e', '#fde68a'],
  },
  {
    id: 'tim_burton_gothic',
    category: 'anime_3d',
    labelAr: 'قوطي (تيم بيرتون)',
    labelEn: 'Gothic Stop-Motion',
    promptCue: 'Tim Burton stop-motion animation style, gothic whimsical aesthetic, elongated thin proportions, large hollow eyes, moody desaturated colors, eerie moonlight, textured puppet skin, no text',
    negativeCue: 'bright cheerful rainbow, cute glossy chibi, sunny flat vector, photorealistic, text, speech bubbles',
    styleLockSummary: 'Strict gothic whimsical stop-motion style inspired by Tim Burton, elongated proportions, large hollow eyes, desaturated moody colors and eerie moonlight across every panel',
    paperBg: '#e9ecef',
    inkColor: '#0f172a',
    accentColor: '#475569',
    gutterColor: '#1e293b',
    palette: ['#0f172a', '#475569', '#6366f1', '#cbd5e1'],
  },
  {
    id: 'paper_diorama',
    category: 'anime_3d',
    labelAr: 'قصاصات ورقية',
    labelEn: 'Paper Cutout',
    promptCue: 'Layered architectural paper-cutout shadowbox illustration, stacked matte cardstock planes, crisp soft drop shadows between layers, warm museum lighting, no text',
    negativeCue: 'glossy 3d plastic, photorealistic faces, heavy comic ink lines, text, watermark',
    styleLockSummary: 'Unified layered paper-cutout diorama style, stacked matte paper planes with subtle drop shadows and cohesive color palette across every panel',
    paperBg: '#f8f5ef',
    inkColor: '#1c1917',
    accentColor: '#0f766e',
    gutterColor: '#ece6da',
    palette: ['#1c1917', '#0f766e', '#d97706', '#f8f5ef'],
  },
  {
    id: 'low_poly_3d',
    category: 'anime_3d',
    labelAr: 'مضلعات 3D',
    labelEn: 'Low-Poly 3D',
    promptCue: 'Clean stylized low-poly 3D geometric illustration, crisp faceted polygon planes, soft atmospheric gradient lighting, modern isometric depth, cohesive palette, no text',
    negativeCue: 'hand-drawn ink sketch, watercolor bleed, photorealistic texture, text, speech bubbles',
    styleLockSummary: 'Strict stylized low-poly geometric 3D style, faceted clean planes, consistent atmospheric lighting and locked palette across every panel',
    paperBg: '#f1f5f9',
    inkColor: '#0f172a',
    accentColor: '#0284c7',
    gutterColor: '#e2e8f0',
    palette: ['#0f172a', '#0284c7', '#14b8a6', '#f1f5f9'],
  },
  // ── Fine Art & Illustration ──
  {
    id: 'watercolor_storybook',
    category: 'fine_art',
    labelAr: 'أكواريل قصصي',
    labelEn: 'Watercolor',
    promptCue: 'Hand-painted watercolor children storybook illustration, cold-press textured cotton paper, luminous translucent washes, delicate sepia ink contours, gentle warmth, no text',
    negativeCue: '3d render, hard neon cyber, vector flat shapes, harsh digital edges, text, speech bubbles',
    styleLockSummary: 'Unified hand-painted watercolor storybook style on cold-press textured paper, translucent washes, soft sepia contours, identical character designs across every panel',
    paperBg: '#faf7f2',
    inkColor: '#292524',
    accentColor: '#0f766e',
    gutterColor: '#f5f0e6',
    palette: ['#292524', '#0f766e', '#d97706', '#faf7f2'],
  },
  {
    id: 'arabic_miniature',
    category: 'fine_art',
    labelAr: 'فن عربي معاصر',
    labelEn: 'Arabic Heritage',
    promptCue: 'Contemporary Arabic illustrated storybook art, subtle geometric architectural elegance, rich jewel-toned pigments, golden rim lighting, refined ink detailing, no text',
    negativeCue: 'sci-fi cyber neon, monochrome manga, low-poly, cartoon clip-art, text, speech bubbles',
    styleLockSummary: 'Consistent contemporary Arabic illustrated storybook aesthetic, jewel-toned pigments with golden rim light, refined heritage detailing, identical characters throughout',
    paperBg: '#f8f6f1',
    inkColor: '#1c1917',
    accentColor: '#b45309',
    gutterColor: '#ede9e0',
    palette: ['#1c1917', '#b45309', '#0f766e', '#f8f6f1'],
  },
  {
    id: 'oil_impasto',
    category: 'fine_art',
    labelAr: 'لوحة زيتية',
    labelEn: 'Oil Painting',
    promptCue: 'Expressive fine-art oil painting illustration, rich visible impasto brushwork, warm chiaroscuro gallery lighting, painterly canvas texture, cinematic composition, no text',
    negativeCue: 'flat vector icons, clean anime lineart, neon cyber wireframe, photograph, text',
    styleLockSummary: 'Strict expressive oil painting style with rich impasto brushwork and warm gallery chiaroscuro lighting, consistent color grading and character portraits across all panels',
    paperBg: '#f5f0e8',
    inkColor: '#1c1917',
    accentColor: '#9a3412',
    gutterColor: '#e8dfd1',
    palette: ['#1c1917', '#9a3412', '#d97706', '#f5f0e8'],
  },
  {
    id: 'gouache_editorial',
    category: 'fine_art',
    labelAr: 'غواش فني دافئ',
    labelEn: 'Gouache Art',
    promptCue: 'Mid-century gouache editorial storybook illustration, velvety opaque matte paint strokes, harmonious muted warm palette, charming stylized shapes, crisp framing, no text',
    negativeCue: 'glossy 3d render, photorealistic photo, harsh black manga ink, neon cyber, text',
    styleLockSummary: 'Unified matte gouache editorial illustration style, velvety opaque brushstrokes, warm harmonious palette, identical character shapes across every panel',
    paperBg: '#f9f5ee',
    inkColor: '#1f2937',
    accentColor: '#c2410c',
    gutterColor: '#efe7d8',
    palette: ['#1f2937', '#c2410c', '#0d9488', '#f9f5ee'],
  },
  {
    id: 'charcoal_pastel',
    category: 'fine_art',
    labelAr: 'فحم وباستيل',
    labelEn: 'Charcoal Pastel',
    promptCue: 'Fine-art charcoal and soft chalk pastel sketch on toned cream paper, expressive hatched shading, warm spotlight highlights, intimate cinematic framing, no text',
    negativeCue: 'flat glossy vector, 3d plastic render, bright neon cartoon, photograph, text',
    styleLockSummary: 'Strict charcoal and soft chalk pastel illustration on toned warm paper, consistent hatched shading and restrained amber highlights throughout the entire story',
    paperBg: '#f6f2ea',
    inkColor: '#18181b',
    accentColor: '#b45309',
    gutterColor: '#eae3d6',
    palette: ['#18181b', '#52525b', '#b45309', '#f6f2ea'],
  },
  {
    id: 'ink_wash_sumie',
    category: 'fine_art',
    labelAr: 'حبر مائي شرقي',
    labelEn: 'Sumi-e Ink',
    promptCue: 'Poetic East Asian sumi-e ink wash painting on textured rice paper, sweeping calligraphic brush strokes, misty negative space, subtle vermilion accent stamp tone, no text',
    negativeCue: '3d render, glossy anime neon, western thick comic borders, photograph, text',
    styleLockSummary: 'Consistent poetic sumi-e ink wash style on rice paper with flowing brushwork, misty negative space, and subtle vermilion accents across every panel',
    paperBg: '#f7f5ef',
    inkColor: '#18181b',
    accentColor: '#b91c1c',
    gutterColor: '#ebe7dc',
    palette: ['#18181b', '#57534e', '#b91c1c', '#f7f5ef'],
  },
  // ── Stylized & Modern ──
  {
    id: 'stickman_director',
    category: 'stylized',
    labelAr: 'ستيك مان حركي',
    labelEn: 'Stickman Director',
    promptCue: 'Expressive minimalist stickman storyboard illustration, crisp bold black marker ink gestures, clever visual metaphors, subtle crimson focal accent, clean off-white paper, no text',
    negativeCue: 'photorealistic human, 3d render, oil painting texture, cluttered background, text',
    styleLockSummary: 'Strict minimalist stickman marker-ink storyboard style, bold clean lines on white paper, single crimson focal accent, consistent expressive gestures across every panel',
    paperBg: '#ffffff',
    inkColor: '#0f172a',
    accentColor: '#dc2626',
    gutterColor: '#f8fafc',
    palette: ['#0f172a', '#dc2626', '#64748b', '#ffffff'],
  },
  {
    id: 'vintage_rubber_hose',
    category: 'stylized',
    labelAr: 'كرتون 1930 كلاسيكي',
    labelEn: '1930s Cartoon',
    promptCue: '1930s vintage rubber hose cartoon style, classic black and white monochrome animation, pie-eyed expressive characters, curved flexible limbs, aged film grain, subtle sepia tint, no text',
    negativeCue: 'modern 3d render, vibrant neon colors, anime eyes, photorealistic photo, text, speech bubbles',
    styleLockSummary: 'Strict 1930s vintage rubber hose black-and-white cartoon style, pie-eyed characters, aged film grain and sepia warmth across every panel',
    paperBg: '#f4f0e4',
    inkColor: '#18181b',
    accentColor: '#52525b',
    gutterColor: '#e7e0ce',
    palette: ['#18181b', '#52525b', '#a8a29e', '#f4f0e4'],
  },
  {
    id: 'cartoon_90s_upa',
    category: 'stylized',
    labelAr: 'كرتون 90s مبالغ فيه',
    labelEn: '90s Cartoon UPA',
    promptCue: '1990s Cartoon Network style, thick bold black outlines, exaggerated dynamic poses, vibrant flat colors, retro UPA animation influence, playful and energetic, no text',
    negativeCue: 'photorealistic photo, soft watercolor wash, 3d cgi render, muted dreary colors, text, speech bubbles',
    styleLockSummary: 'Unified 1990s Cartoon Network and retro UPA animation style, thick bold black outlines, exaggerated playful poses, vibrant flat fills across every panel',
    paperBg: '#fffbeb',
    inkColor: '#0f172a',
    accentColor: '#ea580c',
    gutterColor: '#fef3c7',
    palette: ['#0f172a', '#ea580c', '#06b6d4', '#facc15'],
  },
  {
    id: 'flat_editorial',
    category: 'stylized',
    labelAr: 'فيكتور هندسي مسطّح',
    labelEn: 'Flat Vector 2D',
    promptCue: 'modern flat vector illustration style, clean geometric shapes, lineless art, bold harmonious colors, minimalist editorial animation aesthetic, smooth gradients, no text',
    negativeCue: 'grungy charcoal sketch, photorealistic photo, cluttered texture, comic halftone, text',
    styleLockSummary: 'Unified modern flat vector 2D style, clean geometric shapes, lineless art, bold harmonious colors and smooth gradients across every panel',
    paperBg: '#f8fafc',
    inkColor: '#0f172a',
    accentColor: '#0369a1',
    gutterColor: '#ffffff',
    palette: ['#0f172a', '#0369a1', '#0d9488', '#f8fafc'],
  },
  {
    id: 'cyber_sketch',
    category: 'stylized',
    labelAr: 'اسكتش تخطيطي',
    labelEn: 'Blueprint Ink',
    promptCue: 'Fine architectural technical ink sketchbook illustration, precise cross-hatching, clean perspective construction lines, subtle cobalt blue accent washes, no text',
    negativeCue: '3d cartoon render, watercolor floral blobs, heavy neon pink, photograph, text',
    styleLockSummary: 'Strict technical blueprint ink sketch style, crisp construction lines and cobalt accent washes, identical drafting weight across every panel',
    paperBg: '#f4f7fb',
    inkColor: '#0f172a',
    accentColor: '#1e40af',
    gutterColor: '#e6edf6',
    palette: ['#0f172a', '#1e40af', '#0284c7', '#f4f7fb'],
  },
];

export const STORY_GENRES = [
  { id: 'adventure', labelAr: 'مغامرة وتشويق', labelEn: 'Adventure' },
  { id: 'educational', labelAr: 'تعليمي وتبسيط علوم', labelEn: 'Educational' },
  { id: 'history_doc', labelAr: 'تاريخي ووثائقي', labelEn: 'Documentary' },
  { id: 'scifi', labelAr: 'خيال علمي ومستقبل', labelEn: 'Sci-Fi' },
  { id: 'kids_fable', labelAr: 'قصة تربوية وخيالية', labelEn: 'Fable' },
  { id: 'mystery', labelAr: 'غموض وتحقيق', labelEn: 'Mystery' },
  { id: 'case_study', labelAr: 'قصة نجاح وأعمال', labelEn: 'Case Study' },
  { id: 'comedy', labelAr: 'كوميديا ومواقف', labelEn: 'Comedy' },
] as const;

export const STORY_LAYOUT_PRESETS: Array<{
  id: StoryPageLayout;
  labelAr: string;
  labelEn: string;
  panelCount: number;
}> = [
  { id: 'classic_2x2', labelAr: '4 مشاهد (2×2)', labelEn: 'Classic 2×2', panelCount: 4 },
  { id: 'hero_top_3', labelAr: 'بطولي + 3 مشاهد', labelEn: 'Hero + 3', panelCount: 4 },
  { id: 'cinema_3_rows', labelAr: '3 مشاهد سينمائية', labelEn: 'Cinema Strip', panelCount: 3 },
  { id: 'dynamic_5', labelAr: '5 مشاهد ديناميكية', labelEn: 'Dynamic 5', panelCount: 5 },
  { id: 'splash_full', labelAr: 'صفحة كاملة (Splash)', labelEn: 'Full Splash', panelCount: 1 },
];

export interface NormalizedBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Returns normalized 0..1 panel boxes within the page art frame, respecting reading direction.
 */
export function getPanelBoxesForLayout(
  layout: StoryPageLayout,
  isRtl = false
): NormalizedBox[] {
  const mirror = (boxes: NormalizedBox[]): NormalizedBox[] =>
    isRtl ? boxes.map((b) => ({ ...b, x: 1 - b.x - b.w })) : boxes;

  const g = 0.022;
  switch (layout) {
    case 'splash_full':
      return [{ x: 0, y: 0, w: 1, h: 1 }];
    case 'cinema_3_rows': {
      const h = (1 - g * 2) / 3;
      return [
        { x: 0, y: 0, w: 1, h },
        { x: 0, y: h + g, w: 1, h },
        { x: 0, y: (h + g) * 2, w: 1, h },
      ];
    }
    case 'hero_top_3': {
      const topH = 0.52;
      const botY = topH + g;
      const botH = 1 - botY;
      const w3 = (1 - g * 2) / 3;
      return mirror([
        { x: 0, y: 0, w: 1, h: topH },
        { x: 0, y: botY, w: w3, h: botH },
        { x: w3 + g, y: botY, w: w3, h: botH },
        { x: (w3 + g) * 2, y: botY, w: w3, h: botH },
      ]);
    }
    case 'dynamic_5': {
      const topH = 0.44;
      const botY = topH + g;
      const botH = 1 - botY;
      const leftW = 0.6;
      const rightX = leftW + g;
      const rightW = 1 - rightX;
      const w3 = (1 - g * 2) / 3;
      return mirror([
        { x: 0, y: 0, w: leftW, h: topH },
        { x: rightX, y: 0, w: rightW, h: topH },
        { x: 0, y: botY, w: w3, h: botH },
        { x: w3 + g, y: botY, w: w3, h: botH },
        { x: (w3 + g) * 2, y: botY, w: w3, h: botH },
      ]);
    }
    case 'classic_2x2':
    default: {
      const w = (1 - g) / 2;
      const h = (1 - g) / 2;
      return mirror([
        { x: 0, y: 0, w, h },
        { x: w + g, y: 0, w, h },
        { x: 0, y: h + g, w, h },
        { x: w + g, y: h + g, w, h },
      ]);
    }
  }
}

export function getMoodPalette(mood: StoryMood): { bg1: string; bg2: string; glow: string; ink: string } {
  switch (mood) {
    case 'heroic':
      return { bg1: '#0f294a', bg2: '#1e4e79', glow: '#f59e0b', ink: '#f8fafc' };
    case 'mysterious':
      return { bg1: '#111827', bg2: '#312e81', glow: '#38bdf8', ink: '#e2e8f0' };
    case 'warm':
      return { bg1: '#451a03', bg2: '#9a3412', glow: '#fbbf24', ink: '#fef3c7' };
    case 'tense':
      return { bg1: '#1c1917', bg2: '#7f1d1d', glow: '#ef4444', ink: '#fee2e2' };
    case 'joyful':
      return { bg1: '#064e3b', bg2: '#0f766e', glow: '#fde047', ink: '#f0fdf4' };
    case 'melancholic':
      return { bg1: '#1e293b', bg2: '#334155', glow: '#93c5fd', ink: '#e2e8f0' };
    case 'dramatic':
      return { bg1: '#09090b', bg2: '#27272a', glow: '#f97316', ink: '#fafafa' };
    case 'scientific':
      return { bg1: '#082f49', bg2: '#0369a1', glow: '#2dd4bf', ink: '#f0f9ff' };
    default:
      return { bg1: '#0f172a', bg2: '#334155', glow: '#38bdf8', ink: '#f8fafc' };
  }
}

export function getArtStylePreset(style: StoryArtStyle): StoryArtStylePreset {
  return STORY_ART_STYLES.find((s) => s.id === style) ?? STORY_ART_STYLES[0];
}

export function getDefaultPaletteForStyle(style: StoryArtStyle): string[] {
  const preset = getArtStylePreset(style);
  return preset.palette?.length >= 3
    ? [...preset.palette]
    : [preset.inkColor, preset.accentColor, '#f59e0b', preset.paperBg];
}

export function getLockedStyleBibleForStyle(style: StoryArtStyle): string {
  return getArtStylePreset(style).styleLockSummary;
}

export function getTransitionPreset(style?: StoryTransitionStyle): StoryTransitionPreset {
  return STORY_TRANSITION_PRESETS.find((t) => t.id === style) ?? STORY_TRANSITION_PRESETS[0];
}

export function randomVisualSeed(): number {
  return Math.floor(100000 + Math.random() * 899999);
}

/**
 * Strips conflicting art-medium terms from a panel's scene description so
 * no panel accidentally overrides the story's ONE locked art style.
 */
export function sanitizeScenePromptForLockedStyle(
  rawScene: string,
  lockedStyle: StoryArtStyle
): string {
  let cleaned = String(rawScene || '').trim();
  if (!cleaned) return '';

  const styleRules: Array<{ match: RegExp; keepFor: StoryArtStyle[] }> = [
    { match: /\b(?:japanese\s+)?manga(?:\s+ink|\s+panel|\s+style)?\b/gi, keepFor: ['manga_noir'] },
    { match: /\bhalftone\s+(?:screentone(?:s)?|dots)\b/gi, keepFor: ['manga_noir', 'vintage_silver_age', 'spider_verse'] },
    { match: /\bblack[- ]and[- ]white\s+(?:ink|manga|comic|cartoon)\b/gi, keepFor: ['manga_noir', 'noir_detective', 'ink_wash_sumie', 'charcoal_pastel', 'vintage_rubber_hose'] },
    { match: /\b(?:watercolor|aquarelle)\b/gi, keepFor: ['watercolor_storybook', 'ghibli_anime', 'classic_90s_2d'] },
    { match: /\boil\s+(?:painting|impasto|brush)\b/gi, keepFor: ['oil_impasto', 'arcane_painterly'] },
    { match: /\bgouache\b/gi, keepFor: ['gouache_editorial'] },
    { match: /\b(?:pixar|3d\s+(?:render|animation|animated|cgi)|low[- ]poly)\b/gi, keepFor: ['pixar_3d', 'low_poly_3d', 'arcane_painterly'] },
    { match: /\bclaymation\b/gi, keepFor: ['claymation'] },
    { match: /\bpaper[- ]cutout\b/gi, keepFor: ['paper_diorama'] },
    { match: /\bstickman\b/gi, keepFor: ['stickman_director'] },
    { match: /\b(?:ligne\s+claire|franco[- ]belgian)\b/gi, keepFor: ['franco_belgian'] },
    { match: /\b(?:webtoon|manhwa)\b/gi, keepFor: ['manhwa_color'] },
    { match: /\b(?:photorealistic|photograph|live[- ]action|dsrl|dslr)\b/gi, keepFor: [] },
    { match: /\bcomic\s+panel\b/gi, keepFor: ['cinematic_comic', 'franco_belgian', 'vintage_silver_age', 'noir_detective', 'spider_verse'] },
  ];

  for (const rule of styleRules) {
    if (!rule.keepFor.includes(lockedStyle)) {
      cleaned = cleaned.replace(rule.match, '');
    }
  }

  return cleaned
    .replace(/\s*,\s*,+/g, ',')
    .replace(/\s{2,}/g, ' ')
    .replace(/^[\s,.;-]+|[\s,.;-]+$/g, '')
    .trim();
}

export function synthesizeCharacterLook(
  char: Pick<StoryCharacter, 'name' | 'role' | 'visualDescription' | 'accentColor'>,
  index = 0
): string {
  const existing = String(char.visualDescription || '').trim();
  if (existing.length >= 6) return existing;
  const fallbackOutfits = [
    'distinctive dark teal explorer jacket, tidy dark hair, determined eyes',
    'tailored warm amber coat, round glasses, crisp notebook in hand',
    'royal indigo tunic, distinct silver brooch badge, calm sharp expression',
    'olive utility vest over cream shirt, rolled sleeves, sturdy satchel',
  ];
  return `${char.role || 'Recurring character'} ${char.name}, ${fallbackOutfits[index % fallbackOutfits.length]}`;
}

/**
 * Returns ONLY the characters actually participating in a given panel
 * (by characterNames, speech bubbles, or explicit scene prompt mention).
 * Never injects unrelated protagonists into scenic/crowd/other-character panels.
 */
export function getPanelActiveCharacters(
  panel: Pick<StoryPanel, 'title' | 'visualPrompt' | 'characterNames' | 'bubbles'>,
  story: Pick<GraphicStoryProject, 'characters'>
): Array<{ char: StoryCharacter; index: number }> {
  const haystack = `${panel.title || ''} ${panel.visualPrompt || ''}`.toLowerCase();
  const active: Array<{ char: StoryCharacter; index: number }> = [];
  story.characters.forEach((c, idx) => {
    const cleanName = c.name.trim().toLowerCase();
    if (!cleanName) return;
    const inNames = panel.characterNames.some((n) => n.trim().toLowerCase() === cleanName);
    const inBubbles = panel.bubbles.some((b) => b.speaker.trim().toLowerCase() === cleanName);
    const inText = cleanName.length >= 2 && haystack.includes(cleanName);
    if (inNames || inBubbles || inText) {
      active.push({ char: c, index: idx });
    }
  });
  return active.slice(0, 3);
}

/**
 * Compiles a per-panel character sheet listing ONLY the characters in that panel.
 * Returns empty string for scenic/landscape/object/crowd scenes without named cast.
 */
export function buildPanelCharacterSheet(
  panel: Pick<StoryPanel, 'title' | 'visualPrompt' | 'characterNames' | 'bubbles'>,
  story: Pick<GraphicStoryProject, 'characters'>
): string {
  return getPanelActiveCharacters(panel, story)
    .map(({ char, index }) => `${char.name} (${synthesizeCharacterLook(char, index)})`)
    .filter(Boolean)
    .join('; ')
    .slice(0, 360);
}

/**
 * Compiles a full story character sheet across the cast.
 */
export function buildStoryCharacterSheet(story: Pick<GraphicStoryProject, 'characters'>): string {
  return story.characters
    .slice(0, 6)
    .map((c, idx) => `${c.name} (${synthesizeCharacterLook(c, idx)})`)
    .filter(Boolean)
    .join('; ')
    .slice(0, 420);
}

export interface PanelStoryContextPayload {
  storyTitle: string;
  storyLogline: string;
  genre: string;
  panelTitle: string;
  panelCaption: string;
  panelDialogue: string;
  cameraAngle: string;
  mood: string;
}

/**
 * Extracts structured narrative context for a single panel so image synthesis can
 * translate Arabic/short prompts into literal English depictions faithful to the story.
 */
export function buildPanelStoryContext(
  panel: Pick<StoryPanel, 'title' | 'caption' | 'bubbles' | 'cameraAngle' | 'mood'>,
  story: Pick<GraphicStoryProject, 'title'> & Partial<Pick<GraphicStoryProject, 'logline' | 'genre'>>
): PanelStoryContextPayload {
  const dialogue = (panel.bubbles || [])
    .slice(0, 3)
    .map((b) => (b.speaker ? `${b.speaker}: ${b.text}` : b.text))
    .filter(Boolean)
    .join(' | ')
    .slice(0, 260);
  return {
    storyTitle: String(story.title || '').slice(0, 140),
    storyLogline: String(story.logline || '').slice(0, 280),
    genre: String(story.genre || '').slice(0, 48),
    panelTitle: String(panel.title || '').slice(0, 100),
    panelCaption: String(panel.caption || '').slice(0, 280),
    panelDialogue: dialogue,
    cameraAngle: String(panel.cameraAngle || 'dynamic shot').slice(0, 48),
    mood: String(panel.mood || 'heroic').slice(0, 32),
  };
}

export function buildPanelArtPrompt(
  panel: StoryPanel,
  story: Pick<
    GraphicStoryProject,
    'title' | 'artStyle' | 'characters' | 'styleBible' | 'colorPalette'
  > & Partial<Pick<GraphicStoryProject, 'logline' | 'genre'>>
): string {
  const preset = getArtStylePreset(story.artStyle);
  const activeChars = getPanelActiveCharacters(panel, story);
  const charNote = activeChars
    .map(({ char, index }) => `${char.name}: ${synthesizeCharacterLook(char, index)}`)
    .filter(Boolean)
    .join('; ');
  const rawVisual = String(panel.visualPrompt || '').trim();
  const isWeakOrTitleOnly =
    rawVisual.length < 28 ||
    (story.title && rawVisual.toLowerCase() === story.title.trim().toLowerCase());
  const dialogueHint =
    isWeakOrTitleOnly && panel.bubbles?.length
      ? panel.bubbles
          .slice(0, 2)
          .map((b) => b.text)
          .filter(Boolean)
          .join(' / ')
      : '';
  const combinedRawScene = isWeakOrTitleOnly
    ? [rawVisual, panel.caption, dialogueHint, panel.title].filter(Boolean).join('. ')
    : rawVisual;
  const sceneBody = sanitizeScenePromptForLockedStyle(
    combinedRawScene || panel.caption || panel.title || story.title,
    story.artStyle
  );
  const paletteNote =
    Array.isArray(story.colorPalette) && story.colorPalette.length > 0
      ? `Locked palette: ${story.colorPalette.slice(0, 4).join(', ')}`
      : '';
  // Lock ONE art style while preserving full scene fidelity and ONLY this panel's active cast
  return [
    `SINGLE UNIFIED ART STYLE (${preset.labelEn}): ${preset.promptCue}`,
    `SCENE & COMPOSITION (${panel.cameraAngle || 'dynamic shot'}, mood ${panel.mood}): ${sceneBody || panel.title || story.title}`,
    charNote ? `CHARACTERS IN THIS SCENE (keep each character's own distinct look): ${charNote}` : '',
    paletteNote,
    'Zero text, zero speech bubbles, coherent single-artist visual style.',
  ]
    .filter(Boolean)
    .join('. ')
    .slice(0, 760);
}

export function createStarterStory(language: 'ar' | 'en' | 'fr' = 'ar'): GraphicStoryProject {
  const isAr = language === 'ar';
  return {
    id: createId('story'),
    title: isAr ? 'رحلة الضوء: قصة مصورة تفاعلية' : 'Journey of Light: Graphic Story',
    logline: isAr
      ? 'مغامرة معرفية تجمع بين الخيال البصري والعلم بأسلوب الرواية المصورة عالية الجودة.'
      : 'A visual adventure blending cinematic storytelling and discovery in graphic novel form.',
    genre: 'adventure',
    artStyle: 'cinematic_comic',
    productionFormat: 'graphic_comic',
    language,
    orientation: 'landscape',
    visualSeed: 424812,
    styleBible:
      'Consistent graphic novel rendering, identical character faces, hairstyles, and outfits across every panel, warm golden rim lighting with deep navy shadows, unified line weight, no text or speech bubbles in the artwork',
    colorPalette: ['#0f172a', '#1d4ed8', '#f59e0b', '#f6f5f2'],
    transitionStyle: 'cinematic_fade',
    cameraMotion: 'gentle_zoom',
    characters: [
      {
        id: 'char_1',
        name: isAr ? 'ليلى' : 'Layla',
        role: isAr ? 'باحثة ومستكشفة' : 'Explorer',
        visualDescription: 'Young scientist wearing a navy explorer jacket, brass compass pendant, determined dark eyes',
        accentColor: '#0b57d0',
      },
      {
        id: 'char_2',
        name: isAr ? 'طارق' : 'Tariq',
        role: isAr ? 'مهندس بصريات' : 'Engineer',
        visualDescription: 'Inventive engineer with round glasses, rolled-up slate sleeves, carrying a sketching notebook',
        accentColor: '#0f766e',
      },
    ],
    sources: [],
    pages: [
      {
        id: createId('page'),
        pageTitle: isAr ? 'الصفحة الأولى: الاكتشاف' : 'Page 1: The Discovery',
        layoutTemplate: 'hero_top_3',
        panels: [
          {
            id: createId('panel'),
            title: isAr ? 'فجر المرصد' : 'Dawn at the Observatory',
            caption: isAr
              ? 'مع أول خيط فجر، فُتحت بوابة المرصد القديم لتبدأ الرحلة.'
              : 'At first light, the old observatory dome parted to reveal the sky.',
            sfx: '',
            cameraAngle: 'Wide Establishing Shot',
            mood: 'heroic',
            visualPrompt: 'Wide cinematic establishing shot of a grand brass-and-stone observatory atop a misty mountain at golden sunrise, dramatic rays of light cutting through clouds',
            sourceRef: 'ORIGINAL',
            characterNames: [isAr ? 'ليلى' : 'Layla'],
            bubbles: [
              {
                id: createId('bub'),
                speaker: isAr ? 'ليلى' : 'Layla',
                text: isAr ? 'اليوم نرى ما لم تره أي عدسة من قبل!' : 'Today we see what no lens has ever seen!',
                type: 'speech',
                x: isAr ? 72 : 28,
                y: 26,
              },
            ],
          },
          {
            id: createId('panel'),
            title: isAr ? 'المعادلة الغامضة' : 'The Hidden Note',
            caption: isAr
              ? 'على الطاولة، كشف دفتر قديم مسارًا جديدًا للضوء.'
              : 'On the desk, an antique notebook sketched a forgotten light path.',
            sfx: '',
            cameraAngle: 'Close-Up',
            mood: 'mysterious',
            visualPrompt: 'Dramatic close-up of antique parchment notebook glowing under warm desk lamp light, geometric prism sketches and brass calipers beside it',
            sourceRef: 'ORIGINAL',
            characterNames: [isAr ? 'طارق' : 'Tariq'],
            bubbles: [],
          },
          {
            id: createId('panel'),
            title: isAr ? 'تشغيل المنشور' : 'Aligning the Prism',
            caption: isAr
              ? 'ثبّت طارق العدسة الأخيرة في مكانها بدقة متناهية.'
              : 'Tariq locked the final crystal prism cleanly into alignment.',
            sfx: isAr ? 'تك!' : 'CLICK!',
            cameraAngle: 'Over the Shoulder',
            mood: 'tense',
            visualPrompt: 'Over-the-shoulder view of an engineer carefully rotating a crystalline glass prism inside a brass mount, faint beam of blue light refracting across dusty air',
            sourceRef: 'ORIGINAL',
            characterNames: [isAr ? 'طارق' : 'Tariq'],
            bubbles: [
              {
                id: createId('bub'),
                speaker: isAr ? 'طارق' : 'Tariq',
                text: isAr ? 'ثبّتي الزاوية عند 42 درجة.' : 'Hold the mirror steady at 42 degrees.',
                type: 'speech',
                x: 50,
                y: 24,
              },
            ],
          },
          {
            id: createId('panel'),
            title: isAr ? 'انفجار الطيف' : 'The Spectrum Awakens',
            caption: isAr
              ? 'انفجرت القاعة بألوان لم يشهدها أحد من قبل!'
              : 'The chamber erupted in vivid refracted bands of living light!',
            sfx: isAr ? 'ووم!' : 'FLASH!',
            cameraAngle: 'Low Angle Dynamic',
            mood: 'joyful',
            visualPrompt: 'Dynamic low-angle comic panel of two delighted young scientists looking upward as radiant prism beams paint emerald, gold, and cobalt arcs across domed ceiling',
            sourceRef: 'ORIGINAL',
            characterNames: [isAr ? 'ليلى' : 'Layla', isAr ? 'طارق' : 'Tariq'],
            bubbles: [
              {
                id: createId('bub'),
                speaker: isAr ? 'ليلى' : 'Layla',
                text: isAr ? 'لقد نجحنا!' : 'It actually worked!',
                type: 'shout',
                x: 50,
                y: 26,
              },
            ],
          },
        ],
      },
    ],
    updatedAt: new Date().toISOString(),
  };
}

export function normalizeGraphicStory(
  raw: Record<string, unknown>,
  fallback?: Partial<GraphicStoryProject>
): GraphicStoryProject {
  const language: 'ar' | 'en' | 'fr' =
    raw.language === 'en' || raw.language === 'fr' || raw.language === 'ar'
      ? raw.language
      : fallback?.language || 'ar';
  const orientation: StoryOrientation =
    raw.orientation === 'portrait' || raw.orientation === 'landscape'
      ? raw.orientation
      : fallback?.orientation || 'landscape';
  const artStyle: StoryArtStyle = STORY_ART_STYLES.some((s) => s.id === raw.artStyle)
    ? (raw.artStyle as StoryArtStyle)
    : fallback?.artStyle || 'cinematic_comic';

  const characters: StoryCharacter[] = Array.isArray(raw.characters)
    ? raw.characters.slice(0, 8).map((c, idx) => {
        const obj = (c || {}) as Record<string, unknown>;
        const name = String(obj.name || `Character ${idx + 1}`).slice(0, 60);
        const role = String(obj.role || 'Cast').slice(0, 60);
        const accentColor =
          typeof obj.accentColor === 'string' && /^#[0-9a-fA-F]{6}$/.test(obj.accentColor)
            ? obj.accentColor
            : ['#0b57d0', '#0f766e', '#b45309', '#be123c', '#4338ca', '#334155'][idx % 6];
        const rawVisual = String(obj.visualDescription || '').trim().slice(0, 300);
        return {
          id: String(obj.id || createId('char')),
          name,
          role,
          visualDescription: rawVisual || synthesizeCharacterLook({ name, role, visualDescription: '', accentColor }, idx),
          accentColor,
        };
      })
    : fallback?.characters || [];

  const pagesRaw = Array.isArray(raw.pages) ? raw.pages : [];
  const pages: StoryPage[] = pagesRaw.slice(0, 12).map((pg, pIdx) => {
    const pObj = (pg || {}) as Record<string, unknown>;
    const layoutTemplate: StoryPageLayout = STORY_LAYOUT_PRESETS.some((l) => l.id === pObj.layoutTemplate)
      ? (pObj.layoutTemplate as StoryPageLayout)
      : 'classic_2x2';
    const rawPanels = Array.isArray(pObj.panels) ? pObj.panels : [];
    const panels: StoryPanel[] = rawPanels.slice(0, 6).map((pn, i) => {
      const pnObj = (pn || {}) as Record<string, unknown>;
      const rawBubbles = Array.isArray(pnObj.bubbles) ? pnObj.bubbles : [];
      const bubbles: StoryBubble[] = rawBubbles.slice(0, 5).map((b, bi) => {
        const bObj = (b || {}) as Record<string, unknown>;
        const bType: StoryBubbleType = ['speech', 'thought', 'shout', 'whisper', 'narration'].includes(
          String(bObj.type)
        )
          ? (String(bObj.type) as StoryBubbleType)
          : 'speech';
        return {
          id: String(bObj.id || createId('bub')),
          speaker: String(bObj.speaker || '').slice(0, 50),
          text: String(bObj.text || '').slice(0, 220),
          type: bType,
          x:
            typeof bObj.x === 'number' && Number.isFinite(bObj.x)
              ? Math.min(85, Math.max(15, bObj.x))
              : bi % 2 === 0
                ? language === 'ar'
                  ? 70
                  : 30
                : language === 'ar'
                  ? 30
                  : 70,
          y:
            typeof bObj.y === 'number' && Number.isFinite(bObj.y)
              ? Math.min(82, Math.max(15, bObj.y))
              : 24 + bi * 14,
        };
      });
      const mood: StoryMood = [
        'heroic',
        'mysterious',
        'warm',
        'tense',
        'joyful',
        'melancholic',
        'dramatic',
        'scientific',
      ].includes(String(pnObj.mood))
        ? (String(pnObj.mood) as StoryMood)
        : 'heroic';

      return {
        id: String(pnObj.id || createId(`p${pIdx}_${i}`)),
        title: String(pnObj.title || `${language === 'ar' ? 'مشهد' : 'Panel'} ${i + 1}`).slice(0, 90),
        caption: String(pnObj.caption || '').slice(0, 320),
        sfx: String(pnObj.sfx || '').slice(0, 28),
        cameraAngle: String(pnObj.cameraAngle || 'Medium Shot').slice(0, 48),
        mood,
        visualPrompt: String(pnObj.visualPrompt || '').slice(0, 460),
        sourceRef: String(pnObj.sourceRef || 'ORIGINAL').slice(0, 32),
        characterNames: Array.isArray(pnObj.characterNames)
          ? pnObj.characterNames.map((n) => String(n).slice(0, 50)).slice(0, 5)
          : [],
        bubbles,
        imageUrl: typeof pnObj.imageUrl === 'string' && pnObj.imageUrl ? pnObj.imageUrl : undefined,
        imageProvider: typeof pnObj.imageProvider === 'string' ? pnObj.imageProvider : undefined,
      };
    });

    const transitionOverride: StoryTransitionStyle | undefined = STORY_TRANSITION_PRESETS.some(
      (t) => t.id === pObj.transitionOverride
    )
      ? (pObj.transitionOverride as StoryTransitionStyle)
      : undefined;

    return {
      id: String(pObj.id || createId('page')),
      pageTitle: String(pObj.pageTitle || `${language === 'ar' ? 'صفحة' : 'Page'} ${pIdx + 1}`).slice(0, 90),
      layoutTemplate,
      panels,
      transitionOverride,
    };
  });

  const visualSeed =
    typeof raw.visualSeed === 'number' && Number.isFinite(raw.visualSeed) && raw.visualSeed > 0
      ? Math.round(raw.visualSeed)
      : typeof fallback?.visualSeed === 'number' && fallback.visualSeed > 0
        ? Math.round(fallback.visualSeed)
        : randomVisualSeed();

  const colorPalette =
    Array.isArray(raw.colorPalette) &&
    raw.colorPalette.filter((c) => typeof c === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(c)).length >= 2
      ? raw.colorPalette
          .filter((c): c is string => typeof c === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(c))
          .slice(0, 6)
      : Array.isArray(fallback?.colorPalette) && fallback.colorPalette.length >= 2
        ? fallback.colorPalette.slice(0, 6)
        : getDefaultPaletteForStyle(artStyle);

  const styleBible =
    typeof raw.styleBible === 'string' && raw.styleBible.trim()
      ? raw.styleBible.trim().slice(0, 420)
      : fallback?.styleBible?.trim()
        ? fallback.styleBible.trim().slice(0, 420)
        : 'Consistent illustration style, identical character faces, hairstyles, and outfits across every panel, unified line weight and lighting';

  const transitionStyle: StoryTransitionStyle = STORY_TRANSITION_PRESETS.some(
    (t) => t.id === raw.transitionStyle
  )
    ? (raw.transitionStyle as StoryTransitionStyle)
    : fallback?.transitionStyle || 'cinematic_fade';

  const cameraMotion: StoryCameraMotion = STORY_CAMERA_MOTIONS.some((m) => m.id === raw.cameraMotion)
    ? (raw.cameraMotion as StoryCameraMotion)
    : fallback?.cameraMotion || 'gentle_zoom';

  return {
    id: String(raw.id || fallback?.id || createId('story')),
    title: String(raw.title || fallback?.title || 'Graphic Story').slice(0, 140),
    logline: String(raw.logline || fallback?.logline || '').slice(0, 380),
    genre: String(raw.genre || fallback?.genre || 'adventure').slice(0, 48),
    artStyle,
    productionFormat: STORY_PRODUCTION_FORMATS.some((f) => f.id === raw.productionFormat)
      ? (raw.productionFormat as StoryProductionFormat)
      : fallback?.productionFormat || 'graphic_comic',
    language,
    orientation,
    visualSeed,
    styleBible,
    colorPalette,
    transitionStyle,
    cameraMotion,
    characters,
    pages,
    sources: Array.isArray(raw.sources)
      ? (raw.sources as StorySourceItem[]).slice(0, 24)
      : fallback?.sources || [],
    updatedAt: new Date().toISOString(),
  };
}

function escapeXml(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function wrapTextLines(text: string, maxChars: number, maxLines = 4): string[] {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    if (!line) {
      line = w;
    } else if (line.length + 1 + w.length <= maxChars) {
      line = `${line} ${w}`;
    } else {
      lines.push(line);
      line = w;
      if (lines.length === maxLines - 1) break;
    }
  }
  const consumed = lines.join(' ').split(/\s+/).filter(Boolean).length;
  const remaining = words.slice(consumed).join(' ');
  if (remaining) {
    lines.push(remaining.length > maxChars + 4 ? `${remaining.slice(0, maxChars + 1)}…` : remaining);
  }
  return lines.slice(0, maxLines);
}

/**
 * Generates a print-quality SVG comic page (works offline, in PPTX/PDF exports, and as slides).
 */
export function renderStoryPageToSvg(
  page: StoryPage,
  story: GraphicStoryProject,
  pageIndex: number,
  totalPages: number,
  renderOptions?: { suppressTextOverlays?: boolean }
): string {
  const suppressText = Boolean(renderOptions?.suppressTextOverlays);
  const isRtl = story.language === 'ar';
  const preset = getArtStylePreset(story.artStyle);
  const formatPreset = getProductionFormatPreset(story.productionFormat);
  const capMode = formatPreset.captionMode;
  const isStorybook = capMode === 'storybook_plate';
  const isNovel = capMode === 'novel_prose';
  const isCinemaSub = capMode === 'cinematic_sub';
  const isVisualNovel = capMode === 'visual_novel_box';
  const isStrip = capMode === 'strip_classic';
  const W = story.orientation === 'portrait' ? 1200 : 1600;
  const H = story.orientation === 'portrait' ? 1600 : 1000;
  const margin = isStorybook || isNovel ? 54 : 44;
  const headerH = isCinemaSub ? 56 : 68;
  const footerH = 44;
  const gridX = margin;
  const gridY = margin + headerH;
  const gridW = W - margin * 2;
  const gridH = H - margin * 2 - headerH - footerH;

  const boxes = getPanelBoxesForLayout(page.layoutTemplate, isRtl);
  const dirAttr = isRtl ? 'rtl' : 'ltr';
  const fontStack = isRtl
    ? "'Tajawal', 'Cairo', 'Noto Sans Arabic', system-ui, sans-serif"
    : isNovel || isStorybook
      ? "'Georgia', 'Merriweather', 'Plus Jakarta Sans', serif"
      : "'Plus Jakarta Sans', 'DM Sans', system-ui, sans-serif";

  const defs: string[] = [];
  const panelMarkup: string[] = [];
  const panelCornerRadius = isStorybook ? 18 : isNovel ? 6 : isCinemaSub ? 8 : 4;

  boxes.forEach((box, idx) => {
    const panel = page.panels[idx];
    if (!panel) return;
    const px = gridX + box.x * gridW;
    const py = gridY + box.y * gridH;
    const pw = box.w * gridW;
    const ph = box.h * gridH;
    const clipId = `clip_p_${pageIndex}_${idx}`;
    const gradId = `grad_p_${pageIndex}_${idx}`;
    const pal = getMoodPalette(panel.mood);

    defs.push(
      `<clipPath id="${clipId}"><rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="${panelCornerRadius}"/></clipPath>`
    );
    defs.push(
      `<linearGradient id="${gradId}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${pal.bg1}"/><stop offset="100%" stop-color="${pal.bg2}"/></linearGradient>`
    );

    const artLayer = panel.imageUrl
      ? `<image href="${escapeXml(panel.imageUrl)}" x="${px}" y="${py}" width="${pw}" height="${ph}" preserveAspectRatio="xMidYMid slice"/>`
      : `
        <rect x="${px}" y="${py}" width="${pw}" height="${ph}" fill="url(#${gradId})"/>
        <circle cx="${px + pw * 0.72}" cy="${py + ph * 0.34}" r="${Math.min(pw, ph) * 0.34}" fill="${pal.glow}" fill-opacity="0.22"/>
        <path d="M ${px} ${py + ph * 0.8} Q ${px + pw * 0.3} ${py + ph * 0.62} ${px + pw * 0.6} ${py + ph * 0.78} T ${px + pw} ${py + ph * 0.7} L ${px + pw} ${py + ph} L ${px} ${py + ph} Z" fill="${pal.bg1}" fill-opacity="0.55"/>
        <text x="${px + pw / 2}" y="${py + ph * 0.56}" text-anchor="middle" font-family="${fontStack}" font-size="${Math.round(Math.max(16, Math.min(26, pw * 0.036)))}" font-weight="700" fill="${pal.ink}" fill-opacity="0.9">${escapeXml(panel.title)}</text>
      `;

    // Format-aware caption bar / storybook plate / literary prose card / lower-third subtitle
    const maxCapLines = isStorybook || isNovel ? 4 : isVisualNovel ? 3 : 2;
    const capDivisor = isStorybook || isNovel ? 15.5 : 12.5;
    const captionLines = panel.caption ? wrapTextLines(panel.caption, Math.max(24, Math.floor(pw / capDivisor)), maxCapLines) : [];
    const capLineH = isStorybook || isNovel ? 30 : 24;
    const capFontSize = isStorybook ? 21 : isNovel ? 19 : isVisualNovel ? 18 : 16;
    const capH = captionLines.length > 0 ? (isStorybook || isNovel ? 30 : 18) + captionLines.length * capLineH : 0;

    let capMarkup = '';
    if (captionLines.length > 0) {
      if (isStorybook) {
        capMarkup = `
          <rect x="${px + 22}" y="${py + ph - capH - 18}" width="${pw - 44}" height="${capH}" rx="16" fill="#fffdf7" fill-opacity="0.94" stroke="${preset.accentColor}" stroke-opacity="0.45" stroke-width="2"/>
          <line x1="${px + pw * 0.36}" y1="${py + ph - capH - 8}" x2="${px + pw * 0.64}" y2="${py + ph - capH - 8}" stroke="${preset.accentColor}" stroke-width="2.5" stroke-linecap="round"/>
          ${captionLines
            .map(
              (ln, li) =>
                `<text x="${px + pw / 2}" y="${py + ph - capH + 14 + li * capLineH}" text-anchor="middle" direction="${dirAttr}" font-family="${fontStack}" font-size="${capFontSize}" font-weight="600" fill="#1e293b">${escapeXml(ln)}</text>`
            )
            .join('')}
        `;
      } else if (isNovel) {
        capMarkup = `
          <rect x="${px + 18}" y="${py + ph - capH - 16}" width="${pw - 36}" height="${capH}" rx="3" fill="#fcfaf2" fill-opacity="0.96" stroke="${preset.inkColor}" stroke-opacity="0.32" stroke-width="1.5"/>
          <rect x="${isRtl ? px + pw - 22 : px + 18}" y="${py + ph - capH - 16}" width="4" height="${capH}" fill="${preset.accentColor}"/>
          ${captionLines
            .map(
              (ln, li) =>
                `<text x="${isRtl ? px + pw - 36 : px + 36}" y="${py + ph - capH + 14 + li * capLineH}" text-anchor="${isRtl ? 'end' : 'start'}" direction="${dirAttr}" font-family="${fontStack}" font-size="${capFontSize}" font-weight="500" fill="#111827">${escapeXml(ln)}</text>`
            )
            .join('')}
        `;
      } else if (isCinemaSub) {
        capMarkup = `
          <rect x="${px + 16}" y="${py + ph - capH - 14}" width="${pw - 32}" height="${capH}" rx="8" fill="#09090b" fill-opacity="0.78"/>
          <rect x="${isRtl ? px + pw - 21 : px + 16}" y="${py + ph - capH - 14}" width="5" height="${capH}" rx="2" fill="${preset.accentColor}"/>
          ${captionLines
            .map(
              (ln, li) =>
                `<text x="${px + pw / 2}" y="${py + ph - capH + 12 + li * 23}" text-anchor="middle" direction="${dirAttr}" font-family="${fontStack}" font-size="${capFontSize}" font-weight="700" fill="#f8fafc">${escapeXml(ln)}</text>`
            )
            .join('')}
        `;
      } else if (isVisualNovel) {
        const speakerLabel = panel.bubbles[0]?.speaker || '';
        const vnSpeakerBar = speakerLabel
          ? `<rect x="${isRtl ? px + pw - 208 : px + 28}" y="${py + ph - capH - 42}" width="180" height="28" rx="6" fill="${preset.accentColor}"/>
             <text x="${isRtl ? px + pw - 118 : px + 118}" y="${py + ph - capH - 23}" text-anchor="middle" direction="${dirAttr}" font-family="${fontStack}" font-size="14" font-weight="800" fill="#ffffff">${escapeXml(speakerLabel)}</text>`
          : '';
        capMarkup = `
          ${vnSpeakerBar}
          <rect x="${px + 20}" y="${py + ph - capH - 16}" width="${pw - 40}" height="${capH}" rx="12" fill="#0f172a" fill-opacity="0.86" stroke="#f8fafc" stroke-opacity="0.35" stroke-width="1.8"/>
          ${captionLines
            .map(
              (ln, li) =>
                `<text x="${isRtl ? px + pw - 40 : px + 40}" y="${py + ph - capH + 12 + li * 23}" text-anchor="${isRtl ? 'end' : 'start'}" direction="${dirAttr}" font-family="${fontStack}" font-size="${capFontSize}" font-weight="600" fill="#f8fafc">${escapeXml(ln)}</text>`
            )
            .join('')}
        `;
      } else {
        capMarkup = `
          <rect x="${px + 12}" y="${py + ph - capH - 12}" width="${pw - 24}" height="${capH}" rx="${isStrip ? 2 : 4}" fill="#fffdf7" fill-opacity="0.95" stroke="${preset.inkColor}" stroke-width="2"/>
          ${captionLines
            .map(
              (ln, li) =>
                `<text x="${isRtl ? px + pw - 26 : px + 26}" y="${py + ph - capH + 14 + li * 23}" text-anchor="${isRtl ? 'end' : 'start'}" direction="${dirAttr}" font-family="${fontStack}" font-size="16" font-weight="600" fill="#111827">${escapeXml(ln)}</text>`
            )
            .join('')}
        `;
      }
    }

    const maxBubblesForFormat = isStorybook || isNovel ? 1 : isVisualNovel ? 2 : 3;
    const bubblesMarkup = panel.bubbles
      .slice(0, maxBubblesForFormat)
      .map((b) => {
        const bw = Math.min(pw * 0.58, Math.max(170, Math.min(340, b.text.length * 9 + 46)));
        const maxCh = Math.max(16, Math.floor((bw - 34) / 8.8));
        const lines = wrapTextLines(b.text, maxCh, 3);
        const bh = 24 + lines.length * 21 + (b.speaker ? 14 : 0);
        const cx = px + (b.x / 100) * pw;
        const cy = py + (b.y / 100) * ph;
        const bx = Math.max(px + 14, Math.min(px + pw - bw - 14, cx - bw / 2));
        const by = Math.max(py + 14, Math.min(py + ph - bh - capH - (isVisualNovel ? 50 : 22), cy - bh / 2));
        const fill = b.type === 'shout' ? '#fef08a' : b.type === 'narration' ? '#fefce8' : '#ffffff';
        const dash = b.type === 'whisper' ? ' stroke-dasharray="5,4"' : '';
        const rx = b.type === 'thought' ? 22 : b.type === 'narration' ? 4 : isStorybook ? 20 : 16;
        const strokeW = isStorybook || isNovel ? 1.6 : 2.4;
        const tailX = bx + bw * 0.5;
        const tail =
          b.type === 'speech' || b.type === 'shout'
            ? `<polygon points="${tailX - 8},${by + bh - 1} ${tailX + 8},${by + bh - 1} ${tailX + (isRtl ? -12 : 12)},${by + bh + 16}" fill="${fill}" stroke="${preset.inkColor}" stroke-width="${strokeW}"/>
               <line x1="${tailX - 7}" y1="${by + bh - 1}" x2="${tailX + 7}" y2="${by + bh - 1}" stroke="${fill}" stroke-width="3"/>`
            : '';
        const speakerMarkup = b.speaker
          ? `<text x="${isRtl ? bx + bw - 16 : bx + 16}" y="${by + 18}" text-anchor="${isRtl ? 'end' : 'start'}" direction="${dirAttr}" font-family="${fontStack}" font-size="11" font-weight="700" fill="${preset.accentColor}">${escapeXml(b.speaker)}</text>`
          : '';
        const textStartY = by + (b.speaker ? 37 : 26);

        return `
          <g>
            <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="${rx}" fill="${fill}" stroke="${preset.inkColor}" stroke-width="${strokeW}"${dash}/>
            ${tail}
            ${speakerMarkup}
            ${lines
              .map(
                (ln, li) =>
                  `<text x="${bx + bw / 2}" y="${textStartY + li * 20}" text-anchor="middle" direction="${dirAttr}" font-family="${fontStack}" font-size="15" font-weight="${b.type === 'shout' ? '800' : '600'}" fill="#0f172a">${escapeXml(ln)}</text>`
              )
              .join('')}
          </g>
        `;
      })
      .join('');

    const sfxMarkup =
      panel.sfx && !formatPreset.hideSfx
        ? `<text x="${isRtl ? px + 26 : px + pw - 26}" y="${py + 46}" text-anchor="${isRtl ? 'start' : 'end'}" transform="rotate(${isRtl ? -7 : 7}, ${isRtl ? px + 56 : px + pw - 56}, ${py + 42})" font-family="${fontStack}" font-size="28" font-weight="900" fill="#fde047" stroke="${preset.inkColor}" stroke-width="5" paint-order="stroke">${escapeXml(panel.sfx)}</text>`
        : '';

    const indexTag = formatPreset.hidePanelBadges
      ? ''
      : isCinemaSub
        ? `
          <rect x="${isRtl ? px + pw - 62 : px + 10}" y="${py + 10}" width="52" height="22" rx="4" fill="#09090b" fill-opacity="0.72"/>
          <text x="${isRtl ? px + pw - 36 : px + 36}" y="${py + 25}" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#38bdf8">SC-${String(idx + 1).padStart(2, '0')}</text>
        `
        : `
          <rect x="${isRtl ? px + pw - 34 : px + 8}" y="${py + 8}" width="26" height="22" rx="3" fill="${preset.inkColor}" fill-opacity="0.88"/>
          <text x="${isRtl ? px + pw - 21 : px + 21}" y="${py + 23}" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700" fill="#ffffff">${idx + 1}</text>
        `;

    const borderStrokeW = isStorybook ? 2.5 : isNovel ? 1.8 : isStrip ? 4.2 : isCinemaSub ? 1.8 : 3.5;
    panelMarkup.push(`
      <g clip-path="url(#${clipId})">
        ${artLayer}
        ${suppressText ? '' : sfxMarkup}
        ${suppressText ? '' : bubblesMarkup}
        ${suppressText ? '' : capMarkup}
        ${suppressText ? '' : indexTag}
      </g>
      <rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="${panelCornerRadius}" fill="none" stroke="${isStorybook ? preset.accentColor : preset.inkColor}" stroke-opacity="${isStorybook || isNovel ? 0.45 : 1}" stroke-width="${borderStrokeW}"/>
    `);
  });

  const headerLine = isRtl
    ? `<text x="${W - margin}" y="${margin + 34}" text-anchor="end" direction="rtl" font-family="${fontStack}" font-size="${isStorybook ? 30 : 28}" font-weight="800" fill="${preset.inkColor}">${escapeXml(story.title)}</text>
       <text x="${margin}" y="${margin + 34}" text-anchor="start" direction="rtl" font-family="${fontStack}" font-size="16" font-weight="600" fill="${preset.inkColor}" fill-opacity="0.65">${escapeXml(page.pageTitle)}</text>`
    : `<text x="${margin}" y="${margin + 34}" text-anchor="start" font-family="${fontStack}" font-size="${isStorybook ? 30 : 28}" font-weight="800" fill="${preset.inkColor}">${escapeXml(story.title)}</text>
       <text x="${W - margin}" y="${margin + 34}" text-anchor="end" font-family="${fontStack}" font-size="16" font-weight="600" fill="${preset.inkColor}" fill-opacity="0.65">${escapeXml(page.pageTitle)}</text>`;

  const outerFrame = isNovel
    ? `<rect x="20" y="20" width="${W - 40}" height="${H - 40}" fill="none" stroke="${preset.inkColor}" stroke-opacity="0.22" stroke-width="2"/>
       <rect x="28" y="28" width="${W - 56}" height="${H - 56}" fill="none" stroke="${preset.accentColor}" stroke-opacity="0.25" stroke-width="1"/>`
    : `<rect x="20" y="20" width="${W - 40}" height="${H - 40}" rx="${isStorybook ? 20 : 0}" fill="none" stroke="${preset.inkColor}" stroke-opacity="0.14" stroke-width="1.5"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <defs>${defs.join('')}</defs>
    <rect width="${W}" height="${H}" fill="${isNovel ? '#faf6ee' : preset.paperBg}"/>
    ${outerFrame}
    ${headerLine}
    <line x1="${margin}" y1="${margin + 50}" x2="${W - margin}" y2="${margin + 50}" stroke="${isStorybook ? preset.accentColor : preset.inkColor}" stroke-opacity="${isStorybook || isNovel ? 0.45 : 1}" stroke-width="${isNovel ? 1.5 : 2}"/>
    ${panelMarkup.join('')}
    <text x="${W / 2}" y="${H - 22}" text-anchor="middle" font-family="monospace" font-size="13" font-weight="600" fill="${preset.inkColor}" fill-opacity="0.6">${pageIndex + 1} / ${totalPages}</text>
  </svg>`;
}

/**
 * Compresses raster panel images to crisp JPEG data URLs to prevent Chrome OOM crashes
 * while leaving vector SVG data URLs untouched.
 */
export async function compressPanelImageDataUrl(
  dataUrl: string,
  maxDim = 960,
  quality = 0.84
): Promise<string> {
  if (!dataUrl || !dataUrl.startsWith('data:image/') || dataUrl.startsWith('data:image/svg+xml')) {
    return dataUrl;
  }
  if (typeof document === 'undefined') return dataUrl;
  return new Promise<string>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const nw = img.naturalWidth || img.width || 1;
        const nh = img.naturalHeight || img.height || 1;
        const scale = Math.min(1, maxDim / Math.max(nw, nh));
        const tw = Math.max(1, Math.round(nw * scale));
        const th = Math.max(1, Math.round(nh * scale));
        const canvas = document.createElement('canvas');
        canvas.width = tw;
        canvas.height = th;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, tw, th);
        const compressed = canvas.toDataURL('image/jpeg', quality);
        canvas.width = 0;
        canvas.height = 0;
        img.src = '';
        resolve(compressed.length < dataUrl.length ? compressed : dataUrl);
      } catch {
        resolve(dataUrl);
      }
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

async function rasterizeSvgToCanvas(
  svg: string,
  targetW: number,
  targetH: number
): Promise<HTMLCanvasElement> {
  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const blobUrl = URL.createObjectURL(blob);
  const img = new Image();
  img.crossOrigin = 'anonymous';
  try {
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('Failed to rasterize story page SVG.'));
      img.src = blobUrl;
    });
    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      canvas.width = 0;
      canvas.height = 0;
      throw new Error('Canvas unavailable.');
    }
    ctx.drawImage(img, 0, 0, targetW, targetH);
    return canvas;
  } finally {
    img.src = '';
    URL.revokeObjectURL(blobUrl);
  }
}

/**
 * Renders an SVG comic page cleanly into a PNG data URL using a transient Blob URL
 * to avoid giant URI-encoded strings in memory.
 */
export async function renderStoryPageToPngDataUrl(
  page: StoryPage,
  story: GraphicStoryProject,
  pageIndex: number,
  totalPages: number
): Promise<string> {
  const svg = renderStoryPageToSvg(page, story, pageIndex, totalPages);
  const W = story.orientation === 'portrait' ? 1200 : 1600;
  const H = story.orientation === 'portrait' ? 1600 : 1000;
  const canvas = await rasterizeSvgToCanvas(svg, W, H);
  try {
    return canvas.toDataURL('image/png');
  } finally {
    canvas.width = 0;
    canvas.height = 0;
  }
}

export async function exportAllPagesAsZip(story: GraphicStoryProject): Promise<Blob> {
  const zip = new JSZip();
  for (let i = 0; i < story.pages.length; i++) {
    const dataUrl = await renderStoryPageToPngDataUrl(story.pages[i], story, i, story.pages.length);
    const base64 = dataUrl.split(',')[1] || '';
    zip.file(`page_${String(i + 1).padStart(2, '0')}.png`, base64, { base64: true });
  }
  zip.file('script.md', buildStoryMarkdownScript(story));
  zip.file('story.json', JSON.stringify(story, null, 2));
  return zip.generateAsync({ type: 'blob' });
}

export function buildStoryMarkdownScript(story: GraphicStoryProject): string {
  const lines: string[] = [
    `# ${story.title}`,
    '',
    story.logline ? `> ${story.logline}` : '',
    '',
    `- **Production Format:** ${getProductionFormatPreset(story.productionFormat).labelEn} (${story.productionFormat || 'graphic_comic'})`,
    `- **Genre:** ${story.genre}`,
    `- **Art Style:** ${story.artStyle}`,
    `- **Language:** ${story.language}`,
    `- **Pages:** ${story.pages.length}`,
    '',
  ];
  if (story.characters.length > 0) {
    lines.push('## Characters');
    for (const c of story.characters) {
      lines.push(`- **${c.name}** (${c.role}): ${c.visualDescription}`);
    }
    lines.push('');
  }
  story.pages.forEach((pg, pIdx) => {
    lines.push(`## ${pIdx + 1}. ${pg.pageTitle} (${pg.layoutTemplate})`);
    pg.panels.forEach((pn, i) => {
      lines.push(`### Panel ${i + 1}: ${pn.title}`);
      if (pn.caption) lines.push(`- **Caption:** ${pn.caption}`);
      for (const b of pn.bubbles) {
        lines.push(`- **${b.speaker || b.type} (${b.type}):** "${b.text}"`);
      }
      if (pn.sfx) lines.push(`- **SFX:** ${pn.sfx}`);
      lines.push(`- **Visual Prompt:** ${pn.visualPrompt}`);
      lines.push('');
    });
  });
  return lines.filter((l) => l !== undefined).join('\n');
}

export function buildStorySlides(story: GraphicStoryProject, _base?: Presentation): Slide[] {
  const preset = getArtStylePreset(story.artStyle);
  return story.pages.map((page, idx) => {
    const svg = renderStoryPageToSvg(page, story, idx, story.pages.length);
    const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    const isPortrait = story.orientation === 'portrait';
    const width = isPortrait ? 430 : 920;
    const height = isPortrait ? 520 : 518;
    const x = Math.round((960 - width) / 2);
    const y = Math.round((540 - height) / 2);

    const imgEl: ImageElement = {
      id: createId('el'),
      type: 'image',
      x,
      y,
      width,
      height,
      rotation: 0,
      opacity: 1,
      zIndex: 1,
      src: dataUrl,
      alt: `${story.title} — ${page.pageTitle}`,
      objectFit: 'contain',
      borderRadius: 6,
      borderColor: '#cbd5e1',
      borderWidth: 1,
    };

    const notesText = page.panels
      .map((p, pi) => {
        const bubbleLines = p.bubbles.map((b) => `${b.speaker || 'Speaker'}: ${b.text}`).join(' | ');
        return `[Panel ${pi + 1}] ${p.caption}${bubbleLines ? ` — ${bubbleLines}` : ''}`;
      })
      .join('\n');

    const transPreset = getTransitionPreset(page.transitionOverride || story.transitionStyle);

    return {
      id: createId('slide'),
      title: `${story.title} — ${page.pageTitle}`,
      backgroundColor: preset.paperBg,
      transition: { kind: transPreset.slideTransitionKind, durationMs: transPreset.durationMs },
      notes: notesText,
      elements: [imgEl],
    };
  });
}

export function buildStoryCoverSlide(story: GraphicStoryProject): Slide {
  const preset = getArtStylePreset(story.artStyle);
  const titleEl: TextElement = {
    id: createId('el'),
    type: 'text',
    x: 72,
    y: 170,
    width: 816,
    height: 120,
    rotation: 0,
    opacity: 1,
    zIndex: 2,
    text: story.title,
    fontFamily: story.language === 'ar' ? 'Tajawal' : 'Plus Jakarta Sans',
    fontSize: 44,
    fontWeight: '700',
    italic: false,
    underline: false,
    textDirection: story.language === 'ar' ? 'rtl' : 'ltr',
    color: preset.inkColor,
    backgroundColor: 'transparent',
    align: 'center',
    listStyle: 'none',
    lineHeight: 1.2,
  };
  const subEl: TextElement = {
    id: createId('el'),
    type: 'text',
    x: 110,
    y: 300,
    width: 740,
    height: 90,
    rotation: 0,
    opacity: 0.85,
    zIndex: 2,
    text: story.logline,
    fontFamily: story.language === 'ar' ? 'Tajawal' : 'Plus Jakarta Sans',
    fontSize: 20,
    fontWeight: '400',
    italic: false,
    underline: false,
    textDirection: story.language === 'ar' ? 'rtl' : 'ltr',
    color: preset.inkColor,
    backgroundColor: 'transparent',
    align: 'center',
    listStyle: 'none',
    lineHeight: 1.45,
  };
  return {
    id: createId('slide'),
    title: story.title,
    backgroundColor: preset.paperBg,
    transition: { kind: 'fade', durationMs: 500 },
    notes: story.logline,
    elements: [titleEl, subEl],
  };
}

/**
 * Universal file ingestion helper for the Graphic Story Studio (text, code, Office docs, PDF, audio, video, images).
 */
export async function extractStoryFileSource(
  file: File,
  language: 'ar' | 'en' | 'fr'
): Promise<StorySourceItem> {
  const lower = file.name.toLowerCase();
  const sizeLabel = `${Math.max(1, Math.round(file.size / 1024))} KB`;

  if (/\.(txt|md|csv|json|xml|html|htm|rtf|tex|srt|vtt)$/.test(lower)) {
    const text = (await file.text()).slice(0, 14000);
    return {
      id: createId('src'),
      kind: 'file',
      title: file.name,
      location: file.name,
      sizeOrMeta: sizeLabel,
      content: text,
      status: 'ready',
    };
  }

  if (/\.(docx|pptx|xlsx|odt|odp)$/.test(lower)) {
    const buf = await file.arrayBuffer();
    const zip = await JSZip.loadAsync(buf);
    const paths = Object.keys(zip.files)
      .filter(
        (p) =>
          p.endsWith('.xml') &&
          (p.startsWith('word/document') ||
            p.startsWith('ppt/slides/slide') ||
            p.startsWith('xl/sharedStrings') ||
            p.startsWith('xl/worksheets/sheet'))
      )
      .sort();
    const chunks: string[] = [];
    for (const p of paths.slice(0, 60)) {
      const xml = await zip.files[p].async('string');
      const stripped = xml
        .replace(/<\/(w:p|a:p|row|si)>/gi, '\n')
        .replace(/<[^>]+>/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/[ \t]+/g, ' ')
        .trim();
      if (stripped) chunks.push(stripped);
    }
    return {
      id: createId('src'),
      kind: 'file',
      title: file.name,
      location: file.name,
      sizeOrMeta: sizeLabel,
      content: chunks.join('\n\n').slice(0, 14000) || `Document: ${file.name}`,
      status: 'ready',
    };
  }

  const isBinaryMedia =
    file.type === 'application/pdf' ||
    file.type.startsWith('image/') ||
    file.type.startsWith('audio/') ||
    file.type.startsWith('video/') ||
    /\.(pdf|png|jpg|jpeg|webp|gif|mp3|wav|m4a|ogg|flac|mp4|webm|mov|mkv|avi)$/.test(lower);

  if (isBinaryMedia) {
    const mimeType =
      file.type ||
      (lower.endsWith('.pdf')
        ? 'application/pdf'
        : /\.(mp4|webm|mov|mkv|avi)$/.test(lower)
          ? 'video/mp4'
          : /\.(mp3|wav|m4a|ogg|flac)$/.test(lower)
            ? 'audio/mpeg'
            : 'image/png');
    const dataBase64 = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const res = String(reader.result || '');
        resolve(res.includes(',') ? res.split(',')[1] : res);
      };
      reader.onerror = () => reject(new Error('Failed to read file.'));
      reader.readAsDataURL(file);
    });
    const resp = await fetch('/api/courses/extract-file', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fileName: file.name, mimeType, dataBase64, language }),
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      throw new Error(data.error || `HTTP ${resp.status}`);
    }
    return {
      id: createId('src'),
      kind: (data.kind as StorySourceKind) || 'file',
      title: data.title || file.name,
      location: file.name,
      sizeOrMeta: sizeLabel,
      content: String(data.content || ''),
      status: 'ready',
    };
  }

  // Fallback text attempt for any other file type
  const fallbackText = (await file.text()).slice(0, 10000);
  return {
    id: createId('src'),
    kind: 'file',
    title: file.name,
    location: file.name,
    sizeOrMeta: sizeLabel,
    content: fallbackText || `Uploaded file: ${file.name}`,
    status: 'ready',
  };
}

export interface StoryDialogueLine {
  speaker: 'A' | 'B';
  name: string;
  text: string;
  style?: string;
}

/**
 * Removes graphic/art-style references (e.g. "بأسلوب بيكسار", "in anime style",
 * "comic book", "3D Pixar", "watercolor", "graphic novel") from story text so
 * spoken narration and dialogue stay purely inside the story world.
 */
export function stripGraphicStyleMentions(text: string): string {
  if (!text) return '';
  let out = String(text);
  const patterns: RegExp[] = [
    // Arabic phrases introducing graphic/animation style
    /\s*[\(\[—–-]?\s*(?:بأسلوب|بنمط|بطراز|بشكل|على طريقة|في أسلوب|في عالم|بجرافيك|بتصميم)\s+(?:ال)?(?:بيكسار|ديزني|جيبلي|أنمي|انمي|مانغا|مانجا|ويب\s*تون|كوميكس|كوميك|كاريكاتير|رسوم\s+(?:ال)?متحركة|صلصال|طين|صوف|لباد|سبايدر\s*فيرس|آركين|تيم\s*برتون|ألوان\s+(?:ال)?مائية|لوحة\s+(?:ال)?زيتية|فحم|باستيل|حبر|غواش|فيكتور|ثلاثي\s+الأبعاد|ثنائي\s+الأبعاد|رواية\s+(?:ال)?مصورة|قصة\s+(?:ال)?مصورة|كلاسيكي\s+(?:ال)?قديم|خط\s+(?:ال)?واضح|3D|2D|CGI)(?:\s+(?:ال)?(?:حديث|كلاسيكي|قديم|متحركة|ثلاثية\s+الأبعاد|ثنائية\s+الأبعاد|ملوّن|ملون|ياباني|أوروبي|سينمائي|والإضاءة|والتفاصيل|وديزني|وبيكسار|عالية\s+الجودة))*\s*[\)\]]?/gi,
    // English/French style tags
    /\s*[\(\[—–-]?\s*(?:in\s+(?:the\s+)?|rendered\s+in\s+|drawn\s+in\s+|en\s+style\s+|style\s+)?(?:3D\s+)?(?:Disney\s+)?(?:Pixar|Studio\s+Ghibli|Ghibli|Makoto\s+Shinkai|Anime|Manga|Webtoon|Manhwa|Comic(?:\s+Book)?|Graphic\s+Novel|Cartoon(?:\s+Network)?|Claymation|Stop[- ]Motion|Spider[- ]Verse|Arcane|Fortiche|Tim\s+Burton|Rubber\s+Hose|Watercolor|Oil\s+Painting|Impasto|Gouache|Sumi[- ]?e|Ligne\s+Claire|Halftone|Cel[- ]Shad(?:ed|ing)|Flat\s+Vector|Low[- ]Poly|Paper\s+Diorama|Storybook\s+Illustration)(?:\s+(?:animation|art|illustration|aesthetic|render))?(?:\s+style)?[\)\]]?/gi,
    // Standalone stray style words in narration captions
    /\s*(?:كوميكس|أنمي|انمي|مانغا|مانجا|رسوم\s+متحركة|جرافيك\s+نوفل|3D\s+render|Unreal\s+Engine\s*\d*)\s*/gi,
  ];
  for (const rx of patterns) {
    out = out.replace(rx, ' ');
  }
  return out
    .replace(/\s+([.,!؟?;:،])/g, '$1')
    .replace(/\(\s*\)|\[\s*\]/g, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/^[\s.,،—–-]+|[\s—–-]+$/g, '')
    .trim();
}

/**
 * Builds clean single-speaker narration text covering the title, logline, captions, and bubbles
 * without ever mentioning the graphic/art style type.
 */
export function buildStoryNarrationScript(story: GraphicStoryProject): string {
  const parts: string[] = [];
  const pushClean = (raw: string) => {
    const clean = stripGraphicStyleMentions(raw);
    if (clean) parts.push(clean);
  };
  if (story.title.trim()) pushClean(story.title);
  if (story.logline.trim()) pushClean(story.logline);

  story.pages.forEach((pg) => {
    if (pg.pageTitle.trim()) pushClean(pg.pageTitle);
    pg.panels.forEach((pn) => {
      if (pn.caption.trim()) pushClean(pn.caption);
      pn.bubbles.forEach((b) => {
        const cleanText = stripGraphicStyleMentions(b.text);
        if (!cleanText) return;
        const prefix = b.speaker.trim() ? `${b.speaker.trim()}: ` : '';
        parts.push(`${prefix}${cleanText}`);
      });
    });
  });

  return parts.join('. ').replace(/\.\s*\./g, '.').slice(0, 15000);
}

/**
 * Builds dual-speaker dramatic dialogue lines suitable for Gemini dual-speaker TTS
 * without ever mentioning the graphic/art style type.
 */
export function buildStoryDialogueLines(story: GraphicStoryProject): StoryDialogueLine[] {
  const isAr = story.language === 'ar';
  const charA = story.characters[0]?.name?.trim() || (isAr ? 'الراوي' : 'Narrator');
  const charB = story.characters[1]?.name?.trim() || (isAr ? 'البطل' : 'Co-Lead');
  const lines: StoryDialogueLine[] = [];

  const cleanTitle = stripGraphicStyleMentions(story.title);
  const cleanLogline = stripGraphicStyleMentions(story.logline);
  if (cleanTitle) {
    lines.push({
      speaker: 'A',
      name: charA,
      text: cleanLogline ? `${cleanTitle}. ${cleanLogline}` : cleanTitle,
      style: 'Warm expressive storyteller opening the story',
    });
  }

  for (const pg of story.pages) {
    for (const pn of pg.panels) {
      const cleanCap = stripGraphicStyleMentions(pn.caption);
      if (cleanCap) {
        lines.push({
          speaker: 'A',
          name: charA,
          text: cleanCap,
          style: `Expressive narrative voice matching ${pn.mood} mood`,
        });
      }
      for (const b of pn.bubbles) {
        if (!b.text.trim()) continue;
        const isFirst =
          b.speaker.trim().toLowerCase() === charA.toLowerCase() || b.type === 'narration';
        lines.push({
          speaker: isFirst ? 'A' : 'B',
          name: b.speaker.trim() || (isFirst ? charA : charB),
          text: b.text.trim(),
          style:
            b.type === 'shout'
              ? 'Energetic dramatic shout'
              : b.type === 'whisper'
                ? 'Soft quiet whisper'
                : b.type === 'thought'
                  ? 'Reflective internal monologue'
                  : 'Natural expressive character dialogue',
        });
      }
      if (lines.length >= 38) break;
    }
    if (lines.length >= 38) break;
  }

  return lines.slice(0, 38);
}

function startStoryAmbientBed(
  ctx: AudioContext,
  dest: MediaStreamAudioDestinationNode,
  volume = 0.08
): () => void {
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, ctx.currentTime);
  master.gain.exponentialRampToValueAtTime(Math.max(0.01, Math.min(0.25, volume)), ctx.currentTime + 1.2);
  master.connect(dest);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(520, ctx.currentTime);
  filter.Q.setValueAtTime(0.8, ctx.currentTime);
  filter.connect(master);

  const oscs: OscillatorNode[] = [];
  const freqs = [110, 164.81, 220, 261.63]; // warm A minor/sus atmospheric chord
  freqs.forEach((f, idx) => {
    const osc = ctx.createOscillator();
    osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(f, ctx.currentTime);
    osc.detune.setValueAtTime((idx - 1.5) * 4, ctx.currentTime);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.18 / freqs.length, ctx.currentTime);
    osc.connect(g);
    g.connect(filter);
    osc.start();
    oscs.push(osc);
  });

  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.setValueAtTime(0.16, ctx.currentTime);
  lfoGain.gain.setValueAtTime(140, ctx.currentTime);
  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);
  lfo.start();

  return () => {
    try {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setTargetAtTime(0.0001, now, 0.25);
      setTimeout(() => {
        oscs.forEach((o) => {
          try {
            o.stop();
          } catch {
            // ignore
          }
        });
        try {
          lfo.stop();
        } catch {
          // ignore
        }
      }, 650);
    } catch {
      // ignore
    }
  };
}

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function drawCanvasWithCamera(
  ctx: CanvasRenderingContext2D,
  source: HTMLCanvasElement,
  W: number,
  H: number,
  motion: StoryCameraMotion,
  localT: number,
  alpha = 1
) {
  const t = easeInOutCubic(localT);
  let zoom = 1;
  let panX = 0;
  let panY = 0;

  switch (motion) {
    case 'static':
      zoom = 1;
      break;
    case 'pan_ltr':
      zoom = 1.07;
      panX = (0.5 - t) * W * 0.045;
      break;
    case 'pan_rtl':
      zoom = 1.07;
      panX = (t - 0.5) * W * 0.045;
      break;
    case 'dramatic_push':
      zoom = 1 + t * 0.11;
      panY = -t * H * 0.015;
      break;
    case 'gentle_zoom':
    default:
      zoom = 1 + t * 0.045;
      break;
  }

  const dw = W * zoom;
  const dh = H * zoom;
  const dx = (W - dw) / 2 + panX;
  const dy = (H - dh) / 2 + panY;

  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.drawImage(source, dx, dy, dw, dh);
  ctx.restore();
}

function drawCinematicTransition(
  ctx: CanvasRenderingContext2D,
  prev: HTMLCanvasElement | null,
  curr: HTMLCanvasElement,
  W: number,
  H: number,
  style: StoryTransitionStyle,
  progress: number,
  motion: StoryCameraMotion,
  currLocalT: number
) {
  const p = easeInOutCubic(progress);

  if (!prev) {
    // First page gentle fade-in from cinema slate
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, W, H);
    drawCanvasWithCamera(ctx, curr, W, H, motion, currLocalT, p);
    return;
  }

  switch (style) {
    case 'ken_burns_zoom': {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, W, H);
      ctx.save();
      const sOut = 1 + p * 0.14;
      ctx.globalAlpha = 1 - p;
      ctx.drawImage(prev, (W - W * sOut) / 2, (H - H * sOut) / 2, W * sOut, H * sOut);
      ctx.restore();
      ctx.save();
      const sIn = 1.12 - p * 0.12;
      ctx.globalAlpha = p;
      ctx.drawImage(curr, (W - W * sIn) / 2, (H - H * sIn) / 2, W * sIn, H * sIn);
      ctx.restore();
      break;
    }
    case 'iris_reveal': {
      drawCanvasWithCamera(ctx, prev, W, H, motion, 1, 1);
      const maxR = Math.hypot(W, H) * 0.56;
      ctx.save();
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, Math.max(1, maxR * p), 0, Math.PI * 2);
      ctx.clip();
      drawCanvasWithCamera(ctx, curr, W, H, motion, currLocalT, 1);
      ctx.restore();
      break;
    }
    case 'whip_pan': {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, W, H);
      const offset = Math.round(W * p);
      ctx.save();
      ctx.translate(-offset, 0);
      drawCanvasWithCamera(ctx, prev, W, H, 'static', 1, 1 - p * 0.35);
      ctx.restore();
      ctx.save();
      ctx.translate(W - offset, 0);
      drawCanvasWithCamera(ctx, curr, W, H, motion, currLocalT, 1);
      ctx.restore();
      break;
    }
    case 'film_dissolve': {
      // Soft dip through warm dark cinema frame
      ctx.fillStyle = '#09090b';
      ctx.fillRect(0, 0, W, H);
      if (p < 0.5) {
        drawCanvasWithCamera(ctx, prev, W, H, motion, 1, 1 - p * 2);
      } else {
        drawCanvasWithCamera(ctx, curr, W, H, motion, currLocalT, (p - 0.5) * 2);
      }
      break;
    }
    case 'curtain_split': {
      drawCanvasWithCamera(ctx, prev, W, H, motion, 1, 1);
      const halfW = (W / 2) * p;
      ctx.save();
      ctx.beginPath();
      ctx.rect(W / 2 - halfW, 0, halfW * 2, H);
      ctx.clip();
      drawCanvasWithCamera(ctx, curr, W, H, motion, currLocalT, 1);
      ctx.restore();
      break;
    }
    case 'page_turn': {
      drawCanvasWithCamera(ctx, curr, W, H, motion, currLocalT, 1);
      const slideX = Math.round(W * p);
      ctx.save();
      ctx.translate(-slideX, 0);
      ctx.drawImage(prev, 0, 0, W, H);
      const edgeGrad = ctx.createLinearGradient(W - 44, 0, W, 0);
      edgeGrad.addColorStop(0, 'rgba(15,23,42,0)');
      edgeGrad.addColorStop(1, `rgba(15,23,42,${(0.42 * (1 - p)).toFixed(2)})`);
      ctx.fillStyle = edgeGrad;
      ctx.fillRect(W - 44, 0, 44, H);
      ctx.restore();
      break;
    }
    case 'blur_focus': {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, W, H);
      ctx.save();
      ctx.globalAlpha = 1 - p;
      const bOut = (p * 5).toFixed(1);
      if ('filter' in ctx) ctx.filter = `blur(${bOut}px)`;
      ctx.drawImage(prev, 0, 0, W, H);
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = p;
      const bIn = ((1 - p) * 6).toFixed(1);
      if ('filter' in ctx) ctx.filter = `blur(${bIn}px)`;
      drawCanvasWithCamera(ctx, curr, W, H, motion, currLocalT, 1);
      ctx.restore();
      if ('filter' in ctx) ctx.filter = 'none';
      break;
    }
    case 'cinematic_fade':
    default: {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, W, H);
      drawCanvasWithCamera(ctx, prev, W, H, motion, 1, 1 - p);
      drawCanvasWithCamera(ctx, curr, W, H, motion, currLocalT, p);
      break;
    }
  }
}

export type StoryVideoMode =
  | 'panel_cinema'
  | 'comic_dub_theater'
  | 'story_reel_dynamic'
  | 'page_overview';

export const FREE_VIDEO_DIRECTOR_OPTIONS: Array<{
  id: StoryVideoMode;
  labelAr: string;
  labelEn: string;
}> = [
  { id: 'panel_cinema', labelAr: 'مخرج اللقطات السينمائي (Ken Burns)', labelEn: 'Director: Motion Comic Cinema' },
  { id: 'comic_dub_theater', labelAr: 'مسرح الدبلجة الحواري (تركيز النص)', labelEn: 'Director: Dubbing Theater Focus' },
  { id: 'story_reel_dynamic', labelAr: 'مونتاج ريلز ديناميكي سريع', labelEn: 'Director: Dynamic Story Reel' },
  { id: 'page_overview', labelAr: 'استعراض الكتاب الكامل (بانوراما)', labelEn: 'Director: Full Page Overview' },
];

export function easeOutCubic(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - x, 3);
}

/**
 * Spring overshoot curve for pop-in speech bubbles, badges, and SFX impact stamps.
 */
export function easeOutBack(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  if (x === 0 || x === 1) return x;
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

/**
 * Computes progressive word-by-word text reveal synced to panel timeline progress (RTL & LTR safe).
 */
export function computeProgressiveWords(
  text: string,
  progress: number
): { visibleText: string; activeWord: string; shownCount: number; totalCount: number } {
  const trimmed = (text || '').trim();
  if (!trimmed) return { visibleText: '', activeWord: '', shownCount: 0, totalCount: 0 };
  const words = trimmed.split(/\s+/).filter(Boolean);
  const p = Math.max(0, Math.min(1, progress));
  if (p <= 0) return { visibleText: '', activeWord: '', shownCount: 0, totalCount: words.length };
  if (p >= 1) {
    return {
      visibleText: words.join(' '),
      activeWord: words[words.length - 1] || '',
      shownCount: words.length,
      totalCount: words.length,
    };
  }
  const shownCount = Math.max(1, Math.min(words.length, Math.ceil(p * words.length)));
  return {
    visibleText: words.slice(0, shownCount).join(' '),
    activeWord: words[shownCount - 1] || '',
    shownCount,
    totalCount: words.length,
  };
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function wrapCanvasLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = (text || '').trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = '';
  for (let i = 0; i < words.length; i++) {
    const candidate = current ? `${current} ${words[i]}` : words[i];
    if (ctx.measureText(candidate).width <= maxWidth || !current) {
      current = candidate;
    } else {
      lines.push(current);
      if (lines.length >= maxLines - 1) {
        const rest = words.slice(i).join(' ');
        lines.push(ctx.measureText(rest).width > maxWidth ? `${rest.slice(0, Math.max(8, Math.floor(rest.length * 0.8)))}…` : rest);
        return lines;
      }
      current = words[i];
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, maxLines);
}

/**
 * Draws lightweight, deterministic mood-matched atmospheric particles and a gliding
 * volumetric light sweep directly on the main canvas (zero extra canvas allocations).
 */
function drawLivingSceneAtmosphere(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  mood: StoryMood | undefined,
  elapsedSec: number
) {
  const m = String(mood || 'warm').toLowerCase();
  const isRain = m.includes('tense') || m.includes('melanch') || m.includes('dramat');
  const isMist = m.includes('myster') || m.includes('noir') || m.includes('eerie');
  const isEmber = m.includes('hero') || m.includes('triumph') || m.includes('hopef');
  const isTech = m.includes('scien') || m.includes('futur') || m.includes('cyber');

  ctx.save();
  // Subtle gliding diagonal volumetric light beam
  const beamX = ((elapsedSec * 0.08) % 1.6 - 0.3) * W;
  const beamW = W * 0.24;
  const beamGrad = ctx.createLinearGradient(beamX - beamW, 0, beamX + beamW, H * 0.85);
  beamGrad.addColorStop(0, 'rgba(255,255,255,0)');
  beamGrad.addColorStop(0.5, isTech ? 'rgba(56,189,248,0.065)' : isEmber ? 'rgba(253,224,71,0.065)' : 'rgba(255,255,255,0.055)');
  beamGrad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = beamGrad;
  ctx.fillRect(0, 0, W, H);

  if (isRain) {
    ctx.strokeStyle = 'rgba(203,213,225,0.22)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    const drops = 34;
    for (let i = 0; i < drops; i++) {
      const seed = (i * 197.3) % 1000;
      const rx = ((seed * 1.7 + elapsedSec * 220) % (W + 120)) - 60;
      const ry = ((seed * 2.9 + elapsedSec * 640) % (H + 80)) - 40;
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 9, ry + 26);
    }
    ctx.stroke();
  } else {
    const count = isMist ? 18 : 26;
    for (let i = 0; i < count; i++) {
      const f = i * 1.6180339;
      const baseX = ((Math.sin(f * 13.7) * 0.5 + 0.5) * W + Math.sin(elapsedSec * (0.35 + (i % 4) * 0.1) + f) * 26 + W) % W;
      const drift = isEmber ? -elapsedSec * (28 + (i % 5) * 9) : isMist ? -elapsedSec * (8 + (i % 3) * 4) : -elapsedSec * (14 + (i % 4) * 6);
      const baseY = (((Math.cos(f * 9.3) * 0.5 + 0.5) * H + drift) % H + H) % H;
      const pulse = 0.45 + 0.55 * Math.sin(elapsedSec * (1.8 + (i % 3) * 0.6) + f * 3);
      const r = isMist ? 16 + (i % 5) * 8 : isTech ? 1.8 + (i % 3) * 1.2 : 2 + (i % 4) * 1.6;
      const alpha = isMist ? 0.05 * pulse : (isEmber ? 0.34 : 0.24) * pulse;

      ctx.beginPath();
      ctx.arc(baseX, baseY, r, 0, Math.PI * 2);
      ctx.fillStyle = isEmber
        ? `rgba(251,191,36,${alpha.toFixed(3)})`
        : isTech
          ? `rgba(56,189,248,${alpha.toFixed(3)})`
          : isMist
            ? `rgba(186,230,253,${alpha.toFixed(3)})`
            : `rgba(255,247,214,${alpha.toFixed(3)})`;
      ctx.fill();
    }
  }
  ctx.restore();
}

/**
 * Brief radial cut energy burst / soft flash when entering a new panel.
 */
function drawPanelCutEnergy(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  segT: number,
  mood: StoryMood | undefined,
  mode: StoryVideoMode
) {
  if (segT >= 0.14) return;
  const k = 1 - segT / 0.14;
  const energetic = mode === 'story_reel_dynamic' || mood === 'dramatic' || mood === 'heroic';
  ctx.save();
  ctx.fillStyle = `rgba(255,255,255,${(k * (energetic ? 0.18 : 0.08)).toFixed(3)})`;
  ctx.fillRect(0, 0, W, H);
  if (energetic) {
    const cx = W / 2;
    const cy = H / 2;
    const maxR = Math.hypot(W, H) * 0.56;
    ctx.strokeStyle = `rgba(255,255,255,${(k * 0.22).toFixed(3)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2 + 0.12;
      ctx.moveTo(cx + Math.cos(ang) * (maxR * 0.52), cy + Math.sin(ang) * (maxR * 0.52));
      ctx.lineTo(cx + Math.cos(ang) * maxR, cy + Math.sin(ang) * maxR);
    }
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Computes subtle 1-frame camera punch shake on energetic SFX impact moments.
 */
function computeSfxShakeOffset(sfx: string | undefined, segT: number): { x: number; y: number } {
  if (!sfx || segT < 0.06 || segT > 0.24) return { x: 0, y: 0 };
  const decay = 1 - (segT - 0.06) / 0.18;
  const mag = 6.5 * decay * decay;
  return {
    x: Math.sin(segT * 190) * mag,
    y: Math.cos(segT * 230) * mag * 0.75,
  };
}

/**
 * Animated chapter header slide-in chip shown briefly at the start of each page.
 */
function drawChapterHeaderReveal(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  storyTitle: string,
  pageTitle: string,
  pageLocalT: number,
  isRtl: boolean,
  accentColor: string
) {
  if (pageLocalT > 0.3) return;
  const enter = easeOutCubic(Math.min(1, pageLocalT / 0.07));
  const exit = pageLocalT > 0.22 ? 1 - easeOutCubic((pageLocalT - 0.22) / 0.08) : 1;
  const alpha = Math.max(0, Math.min(1, enter * exit));
  if (alpha < 0.02) return;

  const fontStack = isRtl
    ? "'Tajawal', 'Cairo', 'Noto Sans Arabic', system-ui, sans-serif"
    : "'Plus Jakarta Sans', 'DM Sans', system-ui, sans-serif";
  const padX = Math.round(W * 0.032);
  const topY = Math.round(H * 0.055) + (1 - enter) * -18;
  const titleText = pageTitle || storyTitle;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.direction = isRtl ? 'rtl' : 'ltr';
  ctx.font = `800 ${Math.round(Math.max(18, W * 0.021))}px ${fontStack}`;
  const mainW = ctx.measureText(titleText).width;
  ctx.font = `600 ${Math.round(Math.max(12, W * 0.012))}px ${fontStack}`;
  const subW = storyTitle && storyTitle !== titleText ? ctx.measureText(storyTitle).width : 0;
  const chipW = Math.min(W * 0.68, Math.max(mainW, subW) + 46);
  const chipH = subW > 0 ? 64 : 46;
  const chipX = isRtl ? W - padX - chipW : padX;

  drawRoundedRectPath(ctx, chipX, topY, chipW, chipH, 10);
  ctx.fillStyle = 'rgba(15,23,42,0.78)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Animated accent underline wipe
  const lineW = Math.max(12, (chipW - 24) * enter);
  const lineX = isRtl ? chipX + chipW - 12 - lineW : chipX + 12;
  ctx.fillStyle = accentColor;
  ctx.fillRect(lineX, topY + chipH - 4, lineW, 3);

  ctx.textAlign = isRtl ? 'right' : 'left';
  ctx.textBaseline = 'top';
  const tx = isRtl ? chipX + chipW - 18 : chipX + 18;
  if (subW > 0) {
    ctx.font = `600 ${Math.round(Math.max(11, W * 0.011))}px ${fontStack}`;
    ctx.fillStyle = 'rgba(226,232,240,0.82)';
    ctx.fillText(storyTitle, tx, topY + 10);
    ctx.font = `800 ${Math.round(Math.max(17, W * 0.019))}px ${fontStack}`;
    ctx.fillStyle = '#ffffff';
    ctx.fillText(titleText, tx, topY + 28);
  } else {
    ctx.font = `800 ${Math.round(Math.max(17, W * 0.019))}px ${fontStack}`;
    ctx.fillStyle = '#ffffff';
    ctx.fillText(titleText, tx, topY + 12);
  }
  ctx.restore();
}

/**
 * Renders crisp kinetic typography directly on the video canvas for the focused panel:
 * staggered spring pop-in bubbles with word-by-word reveal, animated SFX impact stamp
 * with expanding shockwave ring, and cinematic lower-third narration subtitle bar.
 */
function drawKineticPanelOverlays(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  panel: StoryPanel,
  segT: number,
  isRtl: boolean,
  inkColor: string,
  accentColor: string
) {
  const fontStack = isRtl
    ? "'Tajawal', 'Cairo', 'Noto Sans Arabic', system-ui, sans-serif"
    : "'Plus Jakarta Sans', 'DM Sans', system-ui, sans-serif";

  ctx.save();
  ctx.direction = isRtl ? 'rtl' : 'ltr';

  // 1) Elastic SFX Impact Stamp + Shockwave Ring
  if (panel.sfx && segT >= 0.05 && segT <= 0.72) {
    const localIn = Math.min(1, (segT - 0.05) / 0.16);
    const localOut = segT > 0.56 ? 1 - (segT - 0.56) / 0.16 : 1;
    const slamScale = 2.0 - 1.0 * easeOutBack(localIn);
    const sx = isRtl ? W * 0.16 : W * 0.84;
    const sy = H * 0.16;

    // Expanding shockwave ring
    if (segT < 0.32) {
      const rp = (segT - 0.05) / 0.27;
      ctx.save();
      ctx.globalAlpha = Math.max(0, (1 - rp) * 0.7);
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = Math.max(1.5, 6 * (1 - rp));
      ctx.beginPath();
      ctx.arc(sx, sy, 22 + rp * Math.min(W, H) * 0.12, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, localIn * 1.6 * localOut));
    ctx.translate(sx, sy);
    ctx.rotate(((isRtl ? -7 : 7) * Math.PI) / 180);
    ctx.scale(slamScale, slamScale);
    const sfxSize = Math.round(Math.max(30, W * 0.036));
    ctx.font = `900 ${sfxSize}px ${fontStack}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 7;
    ctx.strokeStyle = inkColor || '#0f172a';
    ctx.strokeText(panel.sfx, 0, 0);
    ctx.fillStyle = '#fde047';
    ctx.fillText(panel.sfx, 0, 0);
    ctx.restore();
  }

  // 2) Staggered Spring Pop-in Dialogue Bubbles with Progressive Word-by-Word Reveal
  const bubbles = (panel.bubbles || []).slice(0, 3);
  bubbles.forEach((b, i) => {
    const startT = 0.08 + i * 0.16;
    if (segT < startT) return;
    const popT = Math.min(1, (segT - startT) / 0.14);
    const scale = Math.max(0.2, easeOutBack(popT));
    const revealSpan = Math.max(0.18, 0.56 - i * 0.06);
    const wordT = Math.min(1, (segT - startT) / revealSpan);
    const { visibleText } = computeProgressiveWords(b.text, wordT);
    if (!visibleText) return;

    const fontSize = Math.round(Math.max(15, W * 0.0145));
    ctx.font = `${b.type === 'shout' ? '800' : '700'} ${fontSize}px ${fontStack}`;
    const maxBubbleW = Math.min(W * 0.42, 460);
    const innerPadX = 18;
    const allLines = wrapCanvasLines(ctx, b.text, maxBubbleW - innerPadX * 2, 3);
    const shownLines = wrapCanvasLines(ctx, visibleText, maxBubbleW - innerPadX * 2, 3);

    const maxLineW = allLines.reduce((acc, ln) => Math.max(acc, ctx.measureText(ln).width), 80);
    const bw = Math.min(maxBubbleW, Math.max(150, maxLineW + innerPadX * 2));
    const lineH = Math.round(fontSize * 1.38);
    const speakerH = b.speaker ? 18 : 0;
    const bh = 22 + allLines.length * lineH + speakerH;

    // Position safely above lower-third caption zone
    const targetX = W * Math.max(0.22, Math.min(0.78, (b.x || (isRtl ? 68 : 32)) / 100));
    const targetY = H * Math.max(0.2, Math.min(0.62, (b.y || 34 + i * 20) / 100));
    const bx = Math.max(24, Math.min(W - bw - 24, targetX - bw / 2));
    const by = Math.max(24, Math.min(H - bh - H * 0.16, targetY - bh / 2));
    const cx = bx + bw / 2;
    const cy = by + bh / 2;

    const fill = b.type === 'shout' ? '#fef08a' : b.type === 'narration' ? '#fefce8' : '#ffffff';
    const rx = b.type === 'thought' ? 24 : b.type === 'narration' ? 6 : 18;

    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, popT * 1.8));
    ctx.translate(cx, cy + (1 - easeOutCubic(popT)) * 12);
    ctx.scale(scale, scale);
    ctx.translate(-cx, -cy);

    ctx.shadowColor = 'rgba(15,23,42,0.28)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 6;
    drawRoundedRectPath(ctx, bx, by, bw, bh, rx);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.shadowColor = 'transparent';

    if (b.type === 'whisper') ctx.setLineDash([6, 4]);
    ctx.lineWidth = b.type === 'shout' ? 3 : 2.2;
    ctx.strokeStyle = inkColor || '#0f172a';
    ctx.stroke();
    ctx.setLineDash([]);

    // Bubble tail for speech/shout
    if (b.type === 'speech' || b.type === 'shout') {
      ctx.beginPath();
      ctx.moveTo(cx - 8, by + bh - 1);
      ctx.lineTo(cx + 8, by + bh - 1);
      ctx.lineTo(cx + (isRtl ? -12 : 12), by + bh + 15);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = inkColor || '#0f172a';
      ctx.stroke();
      // Clean seam line inside bubble border
      ctx.beginPath();
      ctx.moveTo(cx - 7, by + bh - 1);
      ctx.lineTo(cx + 7, by + bh - 1);
      ctx.strokeStyle = fill;
      ctx.lineWidth = 3.5;
      ctx.stroke();
    }

    if (b.speaker) {
      ctx.font = `800 ${Math.round(Math.max(11, fontSize * 0.72))}px ${fontStack}`;
      ctx.fillStyle = accentColor;
      ctx.textAlign = isRtl ? 'right' : 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(b.speaker, isRtl ? bx + bw - innerPadX : bx + innerPadX, by + 9);
    }

    ctx.font = `${b.type === 'shout' ? '800' : '700'} ${fontSize}px ${fontStack}`;
    ctx.fillStyle = '#0f172a';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    const textY0 = by + (b.speaker ? 28 : 13);
    shownLines.forEach((ln, li) => {
      ctx.fillText(ln, cx, textY0 + li * lineH);
    });
    ctx.restore();
  });

  // 3) Lower-Third Cinematic Narration Subtitle Bar
  if (panel.caption && segT >= 0.04) {
    const enter = easeOutCubic(Math.min(1, (segT - 0.04) / 0.12));
    const wordT = Math.min(1, (segT - 0.04) / 0.62);
    const { visibleText } = computeProgressiveWords(panel.caption, wordT);
    const capFontSize = Math.round(Math.max(17, W * 0.0175));
    ctx.font = `700 ${capFontSize}px ${fontStack}`;
    const barW = Math.min(W - 64, Math.round(W * 0.84));
    const barX = (W - barW) / 2;
    const allCapLines = wrapCanvasLines(ctx, panel.caption, barW - 56, 2);
    const shownCapLines = wrapCanvasLines(ctx, visibleText || ' ', barW - 56, 2);
    const capLineH = Math.round(capFontSize * 1.42);
    const barH = 26 + allCapLines.length * capLineH;
    const barY = H - barH - Math.round(H * 0.036) + (1 - enter) * 24;

    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, enter));
    drawRoundedRectPath(ctx, barX, barY, barW, barH, 12);
    ctx.fillStyle = 'rgba(15,23,42,0.84)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Accent side indicator strip (reading start edge)
    const stripX = isRtl ? barX + barW - 5 : barX;
    ctx.fillStyle = accentColor;
    ctx.fillRect(stripX, barY + 8, 5, barH - 16);

    // Progressive reading underline
    const progW = Math.max(8, (barW - 24) * Math.min(1, segT / 0.88));
    const progX = isRtl ? barX + barW - 12 - progW : barX + 12;
    ctx.fillStyle = 'rgba(56,189,248,0.85)';
    ctx.fillRect(progX, barY + barH - 3, progW, 2.5);

    ctx.font = `700 ${capFontSize}px ${fontStack}`;
    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = isRtl ? 'right' : 'left';
    ctx.textBaseline = 'top';
    const tx = isRtl ? barX + barW - 24 : barX + 24;
    shownCapLines.forEach((ln, li) => {
      ctx.fillText(ln, tx, barY + 11 + li * capLineH);
    });
    ctx.restore();
  }

  ctx.restore();
}

function drawCinemaPolish(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  overallProgress: number,
  enabled: boolean,
  pageCount = 1
) {
  if (!enabled) return;
  // Soft radial vignette for theatrical depth (zero extra canvas allocation)
  const vig = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.36, W / 2, H / 2, Math.hypot(W, H) * 0.54);
  vig.addColorStop(0, 'rgba(9,13,24,0)');
  vig.addColorStop(1, 'rgba(9,13,24,0.28)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);

  // Hairline bottom cinema progress bar with chapter tick marks
  const barH = 4;
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.fillRect(0, H - barH, W, barH);
  ctx.fillStyle = 'rgba(56,189,248,0.9)';
  ctx.fillRect(0, H - barH, Math.round(W * Math.max(0, Math.min(1, overallProgress))), barH);
  if (pageCount > 1) {
    ctx.fillStyle = 'rgba(15,23,42,0.75)';
    for (let i = 1; i < pageCount; i++) {
      ctx.fillRect(Math.round((i / pageCount) * W) - 1, H - barH, 2, barH);
    }
  }
}

interface FocusRect {
  cx: number;
  cy: number;
  scale: number;
}

/**
 * Computes smooth Motion-Comic camera targets for a page:
 * establishing full page frame -> panel-by-panel reading order focus (RTL/LTR aware).
 */
function buildPanelCameraPath(page: StoryPage, isRtl: boolean, isPortrait: boolean): FocusRect[] {
  const boxes = getPanelBoxesForLayout(page.layoutTemplate, isRtl);
  const svgW = isPortrait ? 1200 : 1600;
  const svgH = isPortrait ? 1600 : 1000;
  const margin = 44;
  const headerH = 68;
  const footerH = 44;
  const gx = margin / svgW;
  const gy = (margin + headerH) / svgH;
  const gw = (svgW - margin * 2) / svgW;
  const gh = (svgH - margin * 2 - headerH - footerH) / svgH;

  const path: FocusRect[] = [{ cx: 0.5, cy: 0.5, scale: 1.0 }];
  for (let i = 0; i < Math.min(page.panels.length, boxes.length); i++) {
    const b = boxes[i];
    const bx = gx + b.x * gw;
    const by = gy + b.y * gh;
    const bw = b.w * gw;
    const bh = b.h * gh;
    const targetScale = Math.min(1.62, Math.max(1.12, Math.min(0.86 / Math.max(0.25, bw), 0.86 / Math.max(0.25, bh))));
    path.push({
      cx: bx + bw / 2,
      cy: by + bh / 2,
      scale: targetScale,
    });
  }
  return path;
}

function drawCanvasFocused(
  ctx: CanvasRenderingContext2D,
  source: HTMLCanvasElement,
  W: number,
  H: number,
  path: FocusRect[],
  localT: number,
  alpha = 1,
  mode: StoryVideoMode = 'panel_cinema',
  shake: { x: number; y: number } = { x: 0, y: 0 },
  elapsedSec = 0
): { panelIdx: number; segT: number } {
  if (path.length <= 1) {
    drawCanvasWithCamera(ctx, source, W, H, 'gentle_zoom', localT, alpha);
    return { panelIdx: -1, segT: localT };
  }
  const segCount = path.length;
  const pos = Math.max(0, Math.min(segCount - 0.0001, localT * segCount));
  const idx = Math.floor(pos);
  const segT = pos - idx;
  const a = path[idx];
  const b = path[Math.min(path.length - 1, idx + 1)];

  const holdFrac = mode === 'story_reel_dynamic' ? 0.52 : mode === 'comic_dub_theater' ? 0.72 : 0.66;
  const zoomBoost = mode === 'story_reel_dynamic' ? 0.065 : mode === 'comic_dub_theater' ? 0.14 : 0.04;
  const moveT = segT < holdFrac ? 0 : easeInOutCubic((segT - holdFrac) / Math.max(0.05, 1 - holdFrac));
  const breathZoom = (segT < holdFrac ? segT / holdFrac : 1) * zoomBoost + Math.sin(elapsedSec * 1.15) * 0.008;

  const cx = a.cx + (b.cx - a.cx) * moveT + Math.sin(elapsedSec * 0.7) * 0.004;
  const cy = a.cy + (b.cy - a.cy) * moveT + Math.cos(elapsedSec * 0.55) * 0.003;
  const extraDubScale = mode === 'comic_dub_theater' && idx > 0 ? 1.08 : 1;
  const scale = (a.scale + (b.scale - a.scale) * moveT) * extraDubScale + breathZoom;

  const dw = W * scale;
  const dh = H * scale;
  // Clamp crop inside source frame so no empty black bars bleed into viewport
  const dx = Math.max(W - dw, Math.min(0, W / 2 - cx * dw)) + shake.x;
  const dy = Math.max(H - dh, Math.min(0, H / 2 - cy * dh)) + shake.y;

  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.drawImage(source, dx, dy, dw, dh);
  ctx.restore();

  return { panelIdx: idx - 1, segT };
}

/**
 * Computes a guaranteed video duration so every page and panel receives comfortable screen time
 * whether a voiceover track is short, long, or absent.
 */
export function computeStoryVideoDurationSec(
  pageCount: number,
  totalPanels: number,
  defaultSecPerPage: number,
  voiceDurationSec?: number | null
): number {
  const safePages = Math.max(1, Math.floor(pageCount || 1));
  const safePanels = Math.max(safePages, Math.floor(totalPanels || safePages));
  const safeSecPerPage = Math.max(3, Math.min(20, defaultSecPerPage || 6));
  const minVisualSec = Math.max(safePages * 4, safePanels * 1.8);
  const baseSec =
    typeof voiceDurationSec === 'number' && Number.isFinite(voiceDurationSec) && voiceDurationSec > 1.5
      ? Math.max(minVisualSec, voiceDurationSec + 0.6)
      : Math.max(minVisualSec, safePages * safeSecPerPage);
  return Math.min(300, baseSec);
}

function getOfflineAudioCtor(): typeof OfflineAudioContext | null {
  if (typeof window === 'undefined') return null;
  return (
    window.OfflineAudioContext ||
    (window as unknown as { webkitOfflineAudioContext?: typeof OfflineAudioContext }).webkitOfflineAudioContext ||
    null
  );
}

async function decodeAudioUrlOffline(url: string): Promise<AudioBuffer | null> {
  const OfflineCtx = getOfflineAudioCtor();
  if (!OfflineCtx || !url) return null;
  try {
    const resp = await fetch(url);
    if (!resp.ok) return null;
    const arr = await resp.arrayBuffer();
    if (!arr || arr.byteLength < 64) return null;
    // Minimal 1-frame OfflineAudioContext decodes WAV/MP3/OGG without any user gesture!
    const decoder = new OfflineCtx(1, 1, 24000);
    return await decoder.decodeAudioData(arr);
  } catch {
    return null;
  }
}

/**
 * Deterministically mixes voiceover + looping/ducked music (or optional ambient pad)
 * into a single stereo WAV Blob using OfflineAudioContext. Works 100% of the time
 * even after long async workflows when browser user activation has expired.
 */
export async function mixStoryAudioTracksToWavBlob(params: {
  voiceBuffer: AudioBuffer | null;
  musicBuffer: AudioBuffer | null;
  durationSec: number;
  includeAmbientScore?: boolean;
  voiceVolume?: number;
  musicVolume?: number;
  ambientVolume?: number;
  voiceOffsetSec?: number;
}): Promise<Blob | null> {
  const OfflineCtx = getOfflineAudioCtor();
  if (!OfflineCtx) return null;

  const hasVoice = Boolean(params.voiceBuffer);
  const hasMusic = Boolean(params.musicBuffer);
  const wantsAmbient = !hasMusic && Boolean(params.includeAmbientScore);
  if (!hasVoice && !hasMusic && !wantsAmbient) return null;

  const sampleRate = 24000;
  const safeDur = Math.max(1, Math.min(300, params.durationSec));
  const totalFrames = Math.max(sampleRate, Math.ceil(safeDur * sampleRate));
  const offline = new OfflineCtx(2, totalFrames, sampleRate);

  if (params.voiceBuffer) {
    const vSrc = offline.createBufferSource();
    vSrc.buffer = params.voiceBuffer;
    const vGain = offline.createGain();
    vGain.gain.setValueAtTime(Math.max(0.15, Math.min(1.25, params.voiceVolume ?? 1.0)), 0);
    vSrc.connect(vGain);
    vGain.connect(offline.destination);
    const startAt = Math.max(0, Math.min(safeDur - 0.1, params.voiceOffsetSec ?? 0));
    vSrc.start(startAt);
  }

  if (params.musicBuffer) {
    const mSrc = offline.createBufferSource();
    mSrc.buffer = params.musicBuffer;
    mSrc.loop = true;
    const mGain = offline.createGain();
    const targetVol = Math.max(
      0.06,
      Math.min(0.95, params.musicVolume ?? (hasVoice ? 0.24 : 0.6))
    );
    mGain.gain.setValueAtTime(0.001, 0);
    mGain.gain.linearRampToValueAtTime(targetVol, Math.min(0.6, safeDur * 0.1));
    mGain.gain.setValueAtTime(targetVol, Math.max(0.7, safeDur - 1.4));
    mGain.gain.linearRampToValueAtTime(0.001, safeDur);
    mSrc.connect(mGain);
    mGain.connect(offline.destination);
    mSrc.start(0);
  } else if (wantsAmbient) {
    const master = offline.createGain();
    const ambLevel = Math.max(0.02, Math.min(0.28, params.ambientVolume ?? (hasVoice ? 0.08 : 0.16)));
    master.gain.setValueAtTime(0.001, 0);
    master.gain.linearRampToValueAtTime(ambLevel, Math.min(1.0, safeDur * 0.15));
    master.gain.setValueAtTime(ambLevel, Math.max(1.1, safeDur - 1.4));
    master.gain.linearRampToValueAtTime(0.001, safeDur);
    master.connect(offline.destination);

    const filter = offline.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(560, 0);
    filter.Q.setValueAtTime(0.8, 0);
    filter.connect(master);

    const freqs = [110, 164.81, 220, 261.63];
    freqs.forEach((f, idx) => {
      const osc = offline.createOscillator();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f, 0);
      osc.detune.setValueAtTime((idx - 1.5) * 4, 0);
      const g = offline.createGain();
      g.gain.setValueAtTime(0.22 / freqs.length, 0);
      osc.connect(g);
      g.connect(filter);
      osc.start(0);
      osc.stop(safeDur);
    });
  }

  const rendered = await offline.startRendering();
  return encodeAudioBufferToWavBlob(rendered);
}

/**
 * Renders the Graphic Story as an animated video with 4 free Video Director engines,
 * selectable transitions, dual-track Voiceover + AI Music Score mixing via OfflineAudioContext
 * + server FFmpeg muxing (100% immune to suspended browser AudioContext),
 * and low-memory canvas management (OOM-safe).
 */
export async function renderStoryToVideo(
  story: GraphicStoryProject,
  options?: {
    secPerPage?: number;
    videoMode?: StoryVideoMode;
    videoResolution?: '720p' | '1080p';
    cinemaPolish?: boolean;
    kineticTextMotion?: boolean;
    sceneAtmosphere?: boolean;
    transitionStyle?: StoryTransitionStyle;
    cameraMotion?: StoryCameraMotion;
    audioUrl?: string | null;
    musicUrl?: string | null;
    includeAmbientScore?: boolean;
    voiceVolume?: number;
    musicVolume?: number;
    ambientVolume?: number;
    onProgress?: (pct: number, msg: string) => void;
    outputFormat?: 'mp4' | 'webm';
  }
): Promise<{
  blob: Blob;
  url: string;
  mimeType: string;
  extension: 'mp4' | 'webm';
  durationSec: number;
  hasVoice: boolean;
  hasMusic: boolean;
}> {
  const isRtl = story.language === 'ar';
  const isPortrait = story.orientation === 'portrait';
  const videoMode: StoryVideoMode = options?.videoMode ?? 'panel_cinema';
  const is1080 = options?.videoResolution === '1080p';
  const cinemaPolish = options?.cinemaPolish ?? true;
  const useKineticText = (options?.kineticTextMotion ?? true) && videoMode !== 'page_overview';
  const useAtmosphere = options?.sceneAtmosphere ?? true;
  const stylePreset = getArtStylePreset(story.artStyle);
  const defaultSecPerPage = Math.max(
    3,
    Math.min(16, options?.secPerPage ?? (videoMode === 'story_reel_dynamic' ? 5 : videoMode === 'page_overview' ? 4 : 6))
  );
  const defaultTransition = options?.transitionStyle ?? story.transitionStyle ?? 'cinematic_fade';
  const cameraMotion = options?.cameraMotion ?? story.cameraMotion ?? 'gentle_zoom';
  const W = isPortrait ? (is1080 ? 900 : 720) : is1080 ? 1600 : 1280;
  const H = isPortrait ? (is1080 ? 1200 : 960) : is1080 ? 900 : 720;

  options?.onProgress?.(5, isRtl ? 'جارٍ تحضير الصفحات المصوّرة…' : 'Rasterizing illustrated pages…');
  const pageCanvases: HTMLCanvasElement[] = [];
  const pagePaths: FocusRect[][] = [];
  const releasePages = () => {
    while (pageCanvases.length > 0) {
      const c = pageCanvases.pop();
      if (c) {
        c.width = 0;
        c.height = 0;
      }
    }
  };

  try {
    let totalPanels = 0;
    for (let i = 0; i < story.pages.length; i++) {
      // Suppress baked SVG text overlays whenever dynamic canvas kinetic typography is active (zero double-text!)
      const svg = renderStoryPageToSvg(story.pages[i], story, i, story.pages.length, {
        suppressTextOverlays: useKineticText,
      });
      const pageCanvas = await rasterizeSvgToCanvas(svg, W, H);
      pageCanvases.push(pageCanvas);
      pagePaths.push(buildPanelCameraPath(story.pages[i], isRtl, isPortrait));
      totalPanels += story.pages[i].panels.length;
    }

    // Decode voice & music offline (NEVER blocked by expired user gesture / suspended AudioContext)
    let voiceBuffer: AudioBuffer | null = null;
    let musicBuffer: AudioBuffer | null = null;
    if (options?.audioUrl) {
      options?.onProgress?.(8, isRtl ? 'جارٍ تجهيز الصوت ومزامنته…' : 'Decoding & syncing voice track…');
      voiceBuffer = await decodeAudioUrlOffline(options.audioUrl);
    }
    if (options?.musicUrl) {
      options?.onProgress?.(10, isRtl ? 'جارٍ تجهيز الموسيقى التصويرية…' : 'Decoding soundtrack score…');
      musicBuffer = await decodeAudioUrlOffline(options.musicUrl);
    }

    const pageCount = Math.max(1, pageCanvases.length);
    const totalSec = computeStoryVideoDurationSec(
      pageCount,
      totalPanels,
      defaultSecPerPage,
      voiceBuffer?.duration ?? null
    );
    const effectiveSecPerPage = totalSec / pageCount;
    const transitionSec = Math.min(
      videoMode === 'story_reel_dynamic' ? 0.5 : 0.85,
      Math.max(0.35, effectiveSecPerPage * (videoMode === 'story_reel_dynamic' ? 0.14 : 0.2))
    );

    const wantsAudio =
      Boolean(voiceBuffer) || Boolean(musicBuffer) || Boolean(options?.includeAmbientScore);

    // Pre-mix deterministic stereo WAV master track for guaranteed FFmpeg muxing into MP4
    let mixedAudioBlob: Blob | null = null;
    if (wantsAudio) {
      options?.onProgress?.(
        11,
        isRtl ? 'جارٍ مكساج الصوت والموسيقى بجودة استوديو…' : 'Mixing studio voiceover & soundtrack…'
      );
      try {
        mixedAudioBlob = await mixStoryAudioTracksToWavBlob({
          voiceBuffer,
          musicBuffer,
          durationSec: totalSec,
          includeAmbientScore: options?.includeAmbientScore,
          voiceVolume: options?.voiceVolume,
          musicVolume: options?.musicVolume,
          ambientVolume: options?.ambientVolume,
        });
      } catch {
        mixedAudioBlob = null;
      }
    }

    // Secondary live Web Audio path (best-effort for WebM-only downloads)
    let audioCtx: AudioContext | null = null;
    let audioDest: MediaStreamAudioDestinationNode | null = null;
    let stopAmbient: (() => void) | null = null;
    let voiceSource: AudioBufferSourceNode | null = null;
    let musicSource: AudioBufferSourceNode | null = null;

    if (wantsAudio && typeof window !== 'undefined') {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtor) {
        try {
          audioCtx = new AudioCtor();
          audioDest = audioCtx.createMediaStreamDestination();
        } catch {
          audioCtx = null;
          audioDest = null;
        }
      }
    }

    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      if (audioCtx) await audioCtx.close().catch(() => {});
      throw new Error('Canvas 2D unavailable.');
    }
    ctx.imageSmoothingEnabled = true;
    if ('imageSmoothingQuality' in ctx) ctx.imageSmoothingQuality = 'high';

    const canvasStream = canvas.captureStream(25);
    const tracks: MediaStreamTrack[] = [...canvasStream.getVideoTracks()];
    if (audioDest) {
      tracks.push(...audioDest.stream.getAudioTracks());
    }
    const combinedStream = new MediaStream(tracks);

    const mimeCandidates = audioDest
      ? ['video/webm;codecs=vp8,opus', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8', 'video/webm']
      : ['video/webm;codecs=vp8', 'video/webm;codecs=vp9', 'video/webm'];
    const mimeType =
      mimeCandidates.find((m) => typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(m)) ||
      'video/webm';

    const recorder = new MediaRecorder(combinedStream, {
      mimeType,
      videoBitsPerSecond: is1080 ? 4_500_000 : 3_200_000,
    });
    const chunks: BlobPart[] = [];
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };
    const stopped = new Promise<Blob>((resolve, reject) => {
      recorder.onstop = () => resolve(new Blob(chunks, { type: mimeType }));
      recorder.onerror = () => reject(new Error('Video recording failed.'));
    });

    if (audioCtx && audioDest) {
      if (audioCtx.state === 'suspended') {
        await audioCtx.resume().catch(() => {});
      }
      if (audioCtx.state === 'running') {
        if (voiceBuffer) {
          voiceSource = audioCtx.createBufferSource();
          voiceSource.buffer = voiceBuffer;
          const vGain = audioCtx.createGain();
          vGain.gain.setValueAtTime(Math.max(0.15, Math.min(1.25, options?.voiceVolume ?? 1.0)), audioCtx.currentTime);
          voiceSource.connect(vGain);
          vGain.connect(audioDest);
          voiceSource.start(audioCtx.currentTime);
        }
        if (musicBuffer) {
          musicSource = audioCtx.createBufferSource();
          musicSource.buffer = musicBuffer;
          musicSource.loop = true;
          const mGain = audioCtx.createGain();
          const mVol = voiceBuffer ? options?.musicVolume ?? 0.24 : options?.musicVolume ?? 0.6;
          mGain.gain.setValueAtTime(Math.max(0.06, Math.min(0.95, mVol)), audioCtx.currentTime);
          musicSource.connect(mGain);
          mGain.connect(audioDest);
          musicSource.start(audioCtx.currentTime);
        } else if (options?.includeAmbientScore) {
          const ambLevel = voiceBuffer ? options?.ambientVolume ?? 0.08 : options?.ambientVolume ?? 0.16;
          stopAmbient = startStoryAmbientBed(audioCtx, audioDest, ambLevel);
        }
      }
    }

    recorder.start(1000);
    const start = performance.now();
    const frameIntervalMs = 40; // ~25fps cap prevents Chrome GPU/RAM OOM spikes

    await new Promise<void>((resolve) => {
      const tick = () => {
        const tickStart = performance.now();
        const elapsed = (tickStart - start) / 1000;
        if (elapsed >= totalSec) {
          resolve();
          return;
        }
        const pIdx = Math.min(pageCanvases.length - 1, Math.floor(elapsed / effectiveSecPerPage));
        const pageElapsed = elapsed - pIdx * effectiveSecPerPage;
        const localT = pageElapsed / effectiveSecPerPage;
        const currCanvas = pageCanvases[pIdx];
        const prevCanvas = pIdx > 0 ? pageCanvases[pIdx - 1] : null;
        const activeTransition = story.pages[pIdx]?.transitionOverride || defaultTransition;

        const activePageObj = story.pages[pIdx];
        let activeMood: StoryMood | undefined = activePageObj?.panels[0]?.mood;

        if (pageElapsed < transitionSec) {
          drawCinematicTransition(
            ctx,
            prevCanvas,
            currCanvas,
            W,
            H,
            activeTransition,
            pageElapsed / transitionSec,
            cameraMotion,
            localT
          );
          if (useAtmosphere) {
            drawLivingSceneAtmosphere(ctx, W, H, activeMood, elapsed);
          }
          if (useKineticText && activePageObj) {
            drawChapterHeaderReveal(
              ctx,
              W,
              H,
              story.title,
              activePageObj.pageTitle,
              localT,
              isRtl,
              stylePreset.accentColor
            );
          }
        } else {
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(0, 0, W, H);
          if (videoMode === 'page_overview') {
            drawCanvasWithCamera(ctx, currCanvas, W, H, cameraMotion, localT, 1);
            if (useAtmosphere) {
              drawLivingSceneAtmosphere(ctx, W, H, activeMood, elapsed);
            }
          } else {
            const path = pagePaths[pIdx];
            const segCount = Math.max(1, path.length);
            const approxPos = Math.max(0, Math.min(segCount - 0.0001, localT * segCount));
            const approxIdx = Math.floor(approxPos);
            const approxSegT = approxPos - approxIdx;
            const approxPanel = approxIdx > 0 ? activePageObj?.panels[approxIdx - 1] : undefined;
            const shake =
              useKineticText && approxPanel
                ? computeSfxShakeOffset(approxPanel.sfx, approxSegT)
                : { x: 0, y: 0 };

            const focus = drawCanvasFocused(
              ctx,
              currCanvas,
              W,
              H,
              path,
              localT,
              1,
              videoMode,
              shake,
              elapsed
            );
            const focusedPanel = focus.panelIdx >= 0 ? activePageObj?.panels[focus.panelIdx] : undefined;
            activeMood = focusedPanel?.mood ?? activeMood;

            if (useAtmosphere) {
              drawLivingSceneAtmosphere(ctx, W, H, activeMood, elapsed);
              if (focusedPanel) {
                drawPanelCutEnergy(ctx, W, H, focus.segT, focusedPanel.mood, videoMode);
              }
            }
            if (useKineticText && activePageObj) {
              if (focus.panelIdx < 0) {
                drawChapterHeaderReveal(
                  ctx,
                  W,
                  H,
                  story.title,
                  activePageObj.pageTitle,
                  localT,
                  isRtl,
                  stylePreset.accentColor
                );
              } else if (focusedPanel) {
                drawKineticPanelOverlays(
                  ctx,
                  W,
                  H,
                  focusedPanel,
                  focus.segT,
                  isRtl,
                  stylePreset.inkColor,
                  stylePreset.accentColor
                );
              }
            }
          }
        }

        drawCinemaPolish(ctx, W, H, elapsed / totalSec, cinemaPolish, pageCanvases.length);

        const pct = Math.min(88, Math.round(12 + (elapsed / totalSec) * 76));
        options?.onProgress?.(
          pct,
          isRtl
            ? `تسجيل الصفحة ${pIdx + 1} من ${pageCanvases.length}…`
            : `Recording page ${pIdx + 1} of ${pageCanvases.length}…`
        );

        const spent = performance.now() - tickStart;
        setTimeout(tick, Math.max(16, Math.round(frameIntervalMs - spent)));
      };
      tick();
    });

    if (voiceSource) {
      try {
        voiceSource.stop();
      } catch {
        // ignore
      }
    }
    if (musicSource) {
      try {
        musicSource.stop();
      } catch {
        // ignore
      }
    }
    stopAmbient?.();
    recorder.stop();
    let blob = await stopped;
    canvasStream.getTracks().forEach((t) => t.stop());
    if (audioCtx) {
      await audioCtx.close().catch(() => {});
    }

    const hadVoice = Boolean(voiceBuffer);
    const hadMusic = Boolean(musicBuffer || (!musicBuffer && options?.includeAmbientScore));

    // Release all canvas and audio memory BEFORE MP4 upload/transcode
    releasePages();
    canvas.width = 0;
    canvas.height = 0;
    voiceBuffer = null;
    musicBuffer = null;

    let finalMime = mimeType;
    let extension: 'mp4' | 'webm' = resolveVideoFileExtension(mimeType);
    const shouldMuxOrConvert =
      (options?.outputFormat ?? 'mp4') === 'mp4' &&
      (extension !== 'mp4' || Boolean(mixedAudioBlob));
    if (shouldMuxOrConvert) {
      options?.onProgress?.(
        92,
        isRtl ? 'جارٍ تحويل الفيديو ودمج الصوت والموسيقى في MP4…' : 'Muxing voice & music into MP4 (H.264 · AAC)…'
      );
      try {
        const mp4 = await convertVideoBlobToMp4(blob, {
          isRtl,
          audioBlob: mixedAudioBlob,
          onStatus: (msg) => options?.onProgress?.(95, msg),
        });
        blob = mp4.blob;
        finalMime = mp4.mimeType;
        extension = mp4.extension;
      } catch {
        // keep recorded WebM if MP4 encoder unavailable
      }
    }
    mixedAudioBlob = null;

    options?.onProgress?.(100, isRtl ? 'الفيديو جاهز للتنزيل!' : 'Story video ready!');
    return {
      blob,
      url: URL.createObjectURL(blob),
      mimeType: finalMime,
      extension,
      durationSec: totalSec,
      hasVoice: hadVoice,
      hasMusic: hadMusic,
    };
  } finally {
    releasePages();
  }
}
