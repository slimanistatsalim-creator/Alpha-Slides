import {
  SCENE_SETTING_OPTIONS,
  VALID_OUTFITS,
  VEHICLE_OBJECT_KINDS,
  applyCastConsistencyLock,
  applyStyleLockToProject,
  createDefaultActor,
  createDefaultMotionLayer,
  createDefaultStageObject,
  ensureSceneHasRichMotionGraphics,
  getBackgroundMeta,
  getDefaultObjectsForSetting,
  getDefaultZLayerForKind,
  inferAnimalFromText,
  inferOutfitFromText,
  inferSettingFromText,
  inferVehicleFromText,
  resolveEffectiveThreePreset,
  resolveStoryMatchedAction,
  resolveStoryMatchedMood,
  suggestThreeObjectsForScene,
  THREE_PHYSICS_PRESETS,
  isGhibliBackground,
  isJournalistBackground,
  isLegoBackground,
  isOpusBackground,
  isPixar2DBackground,
  isSonnetStyleBackground,
  isStickman3DBackground,
  uid,
  type CameraMotionKind,
  type CharacterHairStyle,
  type CinematicFxKind,
  type JournalistFormatId,
  type ThreePhysicsPresetId,
  type MotionGraphicKind,
  type MotionGraphicLayer,
  type ProjectSpeakerProfile,
  type SceneDialogueTurn,
  type SceneSettingId,
  type SceneStageObject,
  type SceneTransitionKind,
  type SceneVoiceTiming,
  type SpeakerRoleKey,
  type SonnetStyleFormatId,
  type StickmanActionPreset,
  type StickmanAspectRatio,
  type StickmanBackgroundId,
  type StickmanCharacterProfile,
  type StickmanMood,
  type StickmanMotionProject,
  type StickmanMotionScene,
  type StickmanOutfitId,
  type StickmanProp,
  type StageObjectAnim,
  type StageObjectKind,
  type StudioRenderMode,
  type VoiceSpeakerMode,
  type ArabicDialectId,
  type RhetoricLevelId,
  type VoiceEmotionId,
} from './stickmanMotionEngine';
import { BROADCAST_VOICE_PRESETS } from './arabicDialects';
import {
  findMentionedFiguresInText,
  findMentionedFiguresWithPositions,
  getFigureFallbackPortraitDataUrl,
  normalizeArabicSearch,
  resolveFigureRealPortraitDataUrl,
  searchFamousFigures,
  type FamousFigureEntry,
} from './famousFiguresCatalog';
import {
  findMentionedAssetsInText,
  findMentionedAssetsWithPositions,
  renderVisualAssetDataUrl,
  searchVisualAssets,
  type VisualAssetItem,
} from './visualAssetLibrary';
import type { StoryMusicPresetId } from './storyMusicEngine';
import { generateTopicImageDataUrl } from './topicImageClient';

export type StickmanSourceKind = 'youtube' | 'pdf' | 'file' | 'website' | 'text';

export interface StickmanAiSourceItem {
  id: string;
  kind: StickmanSourceKind;
  title: string;
  location: string;
  content: string;
  meta?: string;
}

export type StickmanStoryTone =
  | 'educational'
  | 'adventure'
  | 'comedy'
  | 'drama'
  | 'motivational'
  | 'mystery';

export const STICKMAN_STORY_TONES: Array<{ id: StickmanStoryTone; labelAr: string; labelEn: string }> = [
  { id: 'adventure', labelAr: 'مغامرة مشوّقة', labelEn: 'Adventure' },
  { id: 'educational', labelAr: 'شرح تعليمي ذكي', labelEn: 'Educational' },
  { id: 'motivational', labelAr: 'ملهم وتحفيزي', labelEn: 'Motivational' },
  { id: 'comedy', labelAr: 'كوميدي خفيف', labelEn: 'Comedy' },
  { id: 'drama', labelAr: 'دراما مؤثرة', labelEn: 'Drama' },
  { id: 'mystery', labelAr: 'غموض وتشويق', labelEn: 'Mystery' },
];

export interface VideoDurationPreset {
  sec: number;
  labelAr: string;
  labelEn: string;
  recommendedScenes: number;
  wordsHintAr: string;
  wordsHintEn: string;
}

export const VIDEO_DURATION_PRESETS: VideoDurationPreset[] = [
  { sec: 30, labelAr: '30 ثانية (قصير)', labelEn: '30s (Short)', recommendedScenes: 4, wordsHintAr: '~60 كلمة', wordsHintEn: '~70 words' },
  { sec: 60, labelAr: 'دقيقة واحدة (60 ث)', labelEn: '60s (Standard)', recommendedScenes: 6, wordsHintAr: '~115 كلمة', wordsHintEn: '~140 words' },
  { sec: 90, labelAr: 'دقيقة ونصف (90 ث)', labelEn: '90s (Story)', recommendedScenes: 8, wordsHintAr: '~175 كلمة', wordsHintEn: '~210 words' },
  { sec: 120, labelAr: 'دقيقتان (120 ث)', labelEn: '2 min (Full)', recommendedScenes: 10, wordsHintAr: '~230 كلمة', wordsHintEn: '~280 words' },
  { sec: 180, labelAr: '3 دقائق (ملحمي)', labelEn: '3 min (Extended)', recommendedScenes: 12, wordsHintAr: '~345 كلمة', wordsHintEn: '~420 words' },
];

export interface AiStickmanActorPayload {
  characterId?: string;
  name: string;
  action: string;
  mood: string;
  prop: string;
  outfit?: string;
  speaking: boolean;
  accentColor?: string;
  scale?: number;
}

export interface AiStickmanScenePayload {
  title: string;
  durationSec: number;
  backgroundId: string;
  camera: string;
  transition: string;
  headline: string;
  subtitle: string;
  narration: string;
  speechText?: string;
  keyConcept?: string;
  sceneIcons?: string[];
  motionKind?: string;
  motionTitle?: string;
  motionValue?: number;
  motionSuffix?: string;
  motionItems?: string[];
  fx?: string;
  threePreset?: string;
  setting?: string;
  cinematicFx?: string;
  stageObjects?: Array<{
    kind: string;
    x?: number;
    y?: number;
    scale?: number;
    anim?: string;
    layerOrder?: 'back' | 'front';
  }>;
  turns?: Array<{
    speakerRole?: string;
    speakerName?: string;
    emotion?: string;
    text: string;
  }>;
  actors: AiStickmanActorPayload[];
}

export interface AiStickmanCharacterPayload {
  id?: string;
  name: string;
  role?: string;
  prop: string;
  outfit?: string;
  accentColor: string;
  hairStyle?: CharacterHairStyle;
  hairColor?: string;
  skinTone?: string;
  eyeColor?: string;
  topColor?: string;
  scale?: number;
}

export interface AiStickmanStoryResponse {
  title: string;
  studioMode?: StudioRenderMode;
  journalistFormat?: JournalistFormatId;
  sonnetStyleFormat?: SonnetStyleFormatId;
  speakerMode?: VoiceSpeakerMode;
  speakers?: Array<{ role: string; name: string; voice?: string }>;
  bgAudioPresetId: string;
  primaryBackgroundId?: string;
  targetDurationSec?: number;
  styleLocked?: boolean;
  arabicDialect?: ArabicDialectId;
  voiceEmotion?: VoiceEmotionId;
  rhetoricLevel?: RhetoricLevelId;
  storyArc?: { hook?: string; conflict?: string; climax?: string; resolution?: string };
  characters?: AiStickmanCharacterPayload[];
  scenes: AiStickmanScenePayload[];
  narrationScript: string;
  modelUsed?: string;
}

export async function extractStickmanSourceFromUrl(rawUrl: string): Promise<StickmanAiSourceItem> {
  const url = rawUrl.trim();
  if (!url) throw new Error('Enter a valid URL.');

  try {
    const resp = await fetch('/api/courses/extract-url', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url }),
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) throw new Error(data.error || `HTTP ${resp.status}`);
    const isYt = /youtube\.com|youtu\.be/i.test(url) || data.kind === 'youtube';
    return {
      id: uid('src'),
      kind: isYt ? 'youtube' : 'website',
      title: String(data.title || url).slice(0, 120),
      location: String(data.location || url),
      content: String(data.content || `Video / web source: ${url}`),
      meta: isYt ? 'YouTube' : 'Web',
    };
  } catch (err) {
    const ytMatch = url.match(/(?:v=|youtu\.be\/|shorts\/)([a-zA-Z0-9_-]{11})/);
    if (ytMatch) {
      return {
        id: uid('src'),
        kind: 'youtube',
        title: `YouTube Video (${ytMatch[1]})`,
        location: url,
        content: `YouTube video source URL: ${url}. Create an engaging story inspired by this video link.`,
        meta: 'YouTube',
      };
    }
    throw err instanceof Error ? err : new Error('Failed to extract URL source.');
  }
}

export async function extractStickmanSourceFromFile(
  file: File,
  language: 'ar' | 'en' | 'fr' = 'ar'
): Promise<StickmanAiSourceItem> {
  const lower = file.name.toLowerCase();
  const isPdf = lower.endsWith('.pdf') || file.type === 'application/pdf';
  const isPlainText = /\.(txt|md|csv|json|srt|vtt)$/i.test(lower) || file.type.startsWith('text/');
  const sizeLabel = file.size > 1024 * 1024
    ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
    : `${Math.max(1, Math.round(file.size / 1024))} KB`;

  if (isPlainText) {
    const text = (await file.text()).slice(0, 24000);
    return {
      id: uid('src'),
      kind: 'file',
      title: file.name,
      location: file.name,
      content: text,
      meta: sizeLabel,
    };
  }

  const mimeType =
    file.type ||
    (isPdf
      ? 'application/pdf'
      : /\.(mp4|webm|mov|mkv|avi)$/.test(lower)
        ? 'video/mp4'
        : /\.(mp3|wav|m4a|ogg)$/.test(lower)
          ? 'audio/mpeg'
          : 'application/octet-stream');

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
    id: uid('src'),
    kind: isPdf ? 'pdf' : 'file',
    title: String(data.title || file.name).slice(0, 120),
    location: file.name,
    content: String(data.content || ''),
    meta: isPdf ? `PDF · ${sizeLabel}` : sizeLabel,
  };
}

export function createPastedTextSource(title: string, text: string): StickmanAiSourceItem {
  const cleaned = text.trim();
  const inferredTitle = title.trim() || cleaned.split(/\n|[.!?؟]/)[0]?.slice(0, 48) || 'نص ملصوق';
  return {
    id: uid('src'),
    kind: 'text',
    title: inferredTitle,
    location: 'pasted_text',
    content: cleaned.slice(0, 24000),
    meta: `${cleaned.split(/\s+/).filter(Boolean).length}w`,
  };
}

/**
 * Pure mapper converting a structured AI storyboard into a complete, playable
 * StickmanMotionProject with smart actor staging, matched contrast, and motion graphics.
 */
export function mapAiStoryboardToStickmanProject(
  payload: AiStickmanStoryResponse,
  opts: {
    aspectRatio: StickmanAspectRatio;
    language: 'ar' | 'en' | 'fr';
    studioMode?: StudioRenderMode;
    journalistFormat?: JournalistFormatId;
    sonnetStyleFormat?: SonnetStyleFormatId;
    speakerMode?: VoiceSpeakerMode;
    speakers?: ProjectSpeakerProfile[];
    preferredBackground?: 'auto' | StickmanBackgroundId;
    preferredOutfit?: 'auto' | StickmanOutfitId;
    preferredSetting?: 'auto' | SceneSettingId;
    vehicleMode?: 'auto' | 'none' | StageObjectKind;
    lockStyle?: boolean;
    targetDurationSec?: number;
    arabicDialect?: ArabicDialectId;
    voiceEmotion?: VoiceEmotionId;
    rhetoricLevel?: RhetoricLevelId;
  }
): StickmanMotionProject {
  const isRtl = opts.language === 'ar';
  const isVertical = opts.aspectRatio === '9:16';
  const lockStyle = opts.lockStyle !== false;

  const candidateBg = (payload.primaryBackgroundId || payload.scenes[0]?.backgroundId || 'stick_b1_minimal') as StickmanBackgroundId;
  const studioMode: StudioRenderMode =
    opts.studioMode ||
    payload.studioMode ||
    (isPixar2DBackground(candidateBg)
      ? 'pixar_2d'
      : isGhibliBackground(candidateBg)
        ? 'ghibli_2d'
        : isOpusBackground(candidateBg)
          ? 'opus_motion'
          : isStickman3DBackground(candidateBg)
            ? 'stickman_3d'
            : isLegoBackground(candidateBg)
              ? 'lego_3d'
              : isJournalistBackground(candidateBg)
                ? 'journalist'
                : isSonnetStyleBackground(candidateBg)
                  ? 'sonnet_styles'
                  : 'stickman');

  let primaryBgId: StickmanBackgroundId =
    opts.preferredBackground && opts.preferredBackground !== 'auto' ? opts.preferredBackground : candidateBg;
  if (!opts.preferredBackground || opts.preferredBackground === 'auto') {
    if (studioMode === 'pixar_2d' && !isPixar2DBackground(primaryBgId)) {
      primaryBgId = 'pixar_piazza_2d';
    } else if (studioMode === 'ghibli_2d' && !isGhibliBackground(primaryBgId)) {
      primaryBgId = 'ghibli_summer_hill';
    } else if (studioMode === 'opus_motion' && !isOpusBackground(primaryBgId)) {
      primaryBgId = 'opus_parchment';
    } else if (studioMode === 'stickman_3d' && !isStickman3DBackground(primaryBgId)) {
      primaryBgId = 'stick3d_neon_arena';
    } else if (studioMode === 'lego_3d' && !isLegoBackground(primaryBgId)) {
      primaryBgId = 'lego_sunny_city';
    } else if (studioMode === 'journalist' && !isJournalistBackground(primaryBgId)) {
      primaryBgId = 'news_anchor_desk';
    } else if (studioMode === 'sonnet_styles' && !isSonnetStyleBackground(primaryBgId)) {
      const fmt = opts.sonnetStyleFormat || payload.sonnetStyleFormat;
      primaryBgId =
        fmt === 'doodle_sketch'
          ? 'yt_doodle_board'
          : fmt === 'motion_comics'
            ? 'yt_comic_halftone'
            : fmt === 'kinetic_typography'
              ? 'yt_kinetic_stage'
              : fmt === 'action_3d_intro'
                ? 'yt_action_3d_grid'
                : 'yt_collage_cork';
    }
  }

  const primaryMeta = getBackgroundMeta(primaryBgId);

  const fullStoryText = `${payload.title || ''} ${payload.narrationScript || ''} ${payload.scenes.map((s) => `${s.title} ${s.headline} ${s.narration}`).join(' ')}`;
  const inferredStoryOutfit = inferOutfitFromText(fullStoryText);

  const cast: StickmanCharacterProfile[] = (Array.isArray(payload.characters) && payload.characters.length > 0
    ? payload.characters
    : [{ id: 'char_1', name: isRtl ? 'البطل' : 'Hero', prop: 'tie', accentColor: primaryMeta.defaultAccent, scale: 1.05 }]
  )
    .slice(0, 4)
    .map((c, idx) => {
      const explicitOutfit = opts.preferredOutfit && opts.preferredOutfit !== 'auto' ? opts.preferredOutfit : undefined;
      const aiOutfit = c.outfit && VALID_OUTFITS.has(c.outfit as StickmanOutfitId) ? (c.outfit as StickmanOutfitId) : undefined;
      const resolvedOutfit: StickmanOutfitId = explicitOutfit ?? (aiOutfit && aiOutfit !== 'none' ? aiOutfit : inferredStoryOutfit);
      return {
        id: c.id || `char_${idx + 1}`,
        name: c.name || (isRtl ? `شخصية ${idx + 1}` : `Hero ${idx + 1}`),
        role: c.role || '',
        accentColor: c.accentColor || primaryMeta.defaultAccent,
        strokeColor: primaryMeta.defaultStroke,
        strokeWidth: 4.2,
        scale: typeof c.scale === 'number' && Number.isFinite(c.scale) ? Math.min(1.25, Math.max(0.88, c.scale)) : 1.0,
        prop: (c.prop || 'tie') as StickmanProp,
        outfit: resolvedOutfit,
        hairStyle: c.hairStyle,
        hairColor: c.hairColor,
        skinTone: c.skinTone,
        eyeColor: c.eyeColor,
        topColor: c.topColor || c.accentColor || primaryMeta.defaultAccent,
      };
    });

  const findCastMember = (a: AiStickmanActorPayload, fallbackIdx: number) => {
    if (a.characterId) {
      const byId = cast.find((c) => c.id === a.characterId);
      if (byId) return byId;
    }
    const nm = (a.name || '').trim().toLowerCase();
    if (nm) {
      const byName = cast.find((c) => c.name.trim().toLowerCase() === nm);
      if (byName) return byName;
    }
    return cast[fallbackIdx] || cast[0];
  };

  let prevCamera: CameraMotionKind | null = null;
  let prevMotionKind: MotionGraphicKind | null = null;
  const CAMERA_ROTATION: CameraMotionKind[] = ['zoom_in', 'pan_ltr', 'dramatic_push', 'pan_rtl', 'zoom_out', 'handheld_drift'];

  const scenes: StickmanMotionScene[] = payload.scenes.map((sc, idx) => {
    const bgId: StickmanBackgroundId = lockStyle
      ? primaryBgId
      : opts.preferredBackground && opts.preferredBackground !== 'auto'
        ? opts.preferredBackground
        : ((sc.backgroundId || primaryBgId) as StickmanBackgroundId);
    const bgMeta = getBackgroundMeta(bgId);
    const isDark = bgMeta.isDark;
    const dur = Math.max(3.5, Math.min(24, Number(sc.durationSec) || 6));
    const groundY = isVertical ? 0.8 : 0.78;

    // Resolve story-matched thematic setting before actors so posture can align with worship/home/travel context
    const sceneTextForMatch = `${sc.title || ''} ${sc.headline || ''} ${sc.narration || ''} ${sc.subtitle || ''} ${sc.speechText || ''}`;
    const validSettings = new Set(SCENE_SETTING_OPTIONS.map((o) => o.id));
    const resolvedSetting: SceneSettingId =
      opts.preferredSetting && opts.preferredSetting !== 'auto' && validSettings.has(opts.preferredSetting)
        ? opts.preferredSetting
        : studioMode === 'opus_motion'
          ? (sc.setting && validSettings.has(sc.setting as SceneSettingId) ? (sc.setting as SceneSettingId) : 'none')
          : sc.setting && validSettings.has(sc.setting as SceneSettingId) && sc.setting !== 'none'
            ? (sc.setting as SceneSettingId)
            : inferSettingFromText(`${payload.title || ''} ${sceneTextForMatch}`);

    const rawActors = Array.isArray(sc.actors) && sc.actors.length > 0
      ? sc.actors.slice(0, 2)
      : studioMode === 'opus_motion'
        ? []
        : [{ characterId: cast[0].id, name: cast[0].name, action: '', mood: '', prop: cast[0].prop, speaking: true }];

    const actors = rawActors.map((a, aIdx) => {
      const twoActors = rawActors.length === 2;
      const castMember = findCastMember(a, aIdx);
      const x = twoActors
        ? (aIdx === 0 ? (isVertical ? 0.3 : 0.28) : (isVertical ? 0.7 : 0.72))
        : (sc.motionKind && sc.motionKind !== 'none' && !isVertical ? 0.28 : 0.5);
      const flipX = twoActors ? aIdx === 1 : false;
      const baseScale = isVertical ? 1.02 : twoActors ? 1.04 : 1.12;
      const isSpeaking = Boolean(a.speaking);

      // Ground every character's emotion & posture strictly in this scene's narrative beat
      const resolvedMood: StickmanMood = resolveStoryMatchedMood(sceneTextForMatch, a.mood);
      const resolvedAction: StickmanActionPreset = resolveStoryMatchedAction(sceneTextForMatch, a.action, {
        isSpeaker: isSpeaking,
        isSecondActor: twoActors && aIdx === 1,
        mood: resolvedMood,
        setting: resolvedSetting,
      });

      return createDefaultActor(
        {
          characterId: castMember.id,
          name: castMember.name,
          x,
          y: groundY,
          scale: Number((baseScale * (castMember.scale || 1)).toFixed(2)),
          flipX,
          strokeColor: bgMeta.defaultStroke,
          strokeWidth: castMember.strokeWidth,
          accentColor: castMember.accentColor,
          action: resolvedAction,
          mood: resolvedMood,
          prop: (a.prop || castMember.prop || 'none') as StickmanProp,
          outfit: castMember.outfit || (a.outfit && VALID_OUTFITS.has(a.outfit as StickmanOutfitId) ? (a.outfit as StickmanOutfitId) : inferredStoryOutfit),
          hairStyle: castMember.hairStyle,
          hairColor: castMember.hairColor,
          skinTone: castMember.skinTone,
          eyeColor: castMember.eyeColor,
          topColor: castMember.topColor,
          speaking: isSpeaking,
          showLabel: twoActors,
          enterAnim: bgId === 'stick_b9_whiteboard' ? 'draw_on' : aIdx === 0 ? 'pop' : 'slide_right',
          enterDelay: aIdx * 0.22,
        },
        bgId
      );
    });

    const layers: MotionGraphicLayer[] = [];

    // Background FX (Z-Layer 0 — always present or auto-added below for motion depth)
    if (sc.fx === 'particles') {
      layers.push({
        ...createDefaultMotionLayer('particles', dur, isRtl, isDark),
        particleStyle:
          idx === payload.scenes.length - 1 || studioMode === 'lego_3d'
            ? 'confetti'
            : studioMode === 'stickman_3d'
              ? 'sparks'
              : studioMode === 'opus_motion'
                ? 'bokeh'
                : 'dust',
        color: bgMeta.defaultAccent,
        accentColor: '#FACC15',
        zLayer: 0,
        shadowDepth: 0.4,
      });
    } else if (sc.fx === 'speed_lines') {
      layers.push({
        ...createDefaultMotionLayer('speed_lines', dur, isRtl, isDark),
        accentColor: bgMeta.defaultAccent,
        zLayer: 0,
        shadowDepth: 0.4,
      });
    }

    // Scene Headline (Kinetic Title, Z-Layer 2 — floats above Opus boards / behind front badges)
    if (sc.headline) {
      const noActorsCentered = rawActors.length === 0;
      layers.push({
        ...createDefaultMotionLayer('kinetic_title', dur, isRtl, isDark),
        title: sc.headline,
        subtitle: '',
        x: isVertical || rawActors.length === 2 || noActorsCentered ? 0.5 : 0.62,
        y: noActorsCentered ? 0.14 : isVertical ? 0.19 : 0.2,
        fontSize: isVertical ? 36 : 34,
        color: bgMeta.defaultStroke,
        accentColor: bgMeta.defaultAccent,
        enterAnim: bgId === 'stick_b9_whiteboard' ? 'typewriter' : 'slide_up',
        startTime: 0.15,
        endTime: dur,
        zLayer: 2,
        shadowDepth: 0.8,
      });
    }

    // Featured motion graphic widget — smartly match narration cues & avoid consecutive identical generic cards
    const spokenFullForGraphic = `${sc.narration || ''} ${(sc.turns || []).map((t) => t.text).join(' ')} ${sc.subtitle || ''}`.trim();
    const preCue = extractSpeechMatchedGraphicCue(spokenFullForGraphic, isRtl);
    let mk = sc.motionKind as MotionGraphicKind | 'none' | undefined;
    const isGenericRepeat = mk === prevMotionKind && (mk === 'floating_card' || mk === 'kinetic_title' || !mk);
    if (studioMode !== 'sonnet_styles' && (!mk || mk === 'none' || mk === 'kinetic_title' || mk === 'floating_card' || isGenericRepeat)) {
      if (studioMode === 'opus_motion') {
        if (preCue.stat && preCue.stat.suffix) mk = 'opus_metric_hero';
        else if (preCue.contrast) mk = 'opus_comparison_split';
        else if (preCue.steps.length >= 3) mk = idx % 2 === 0 ? 'opus_timeline_steps' : 'opus_architecture_flow';
        else if (isGenericRepeat) mk = (['opus_bento_cards', 'opus_timeline_steps', 'opus_chart_bars', 'opus_architecture_flow'][idx % 4]) as MotionGraphicKind;
      } else if (studioMode === 'journalist' && preCue.isUrgent && mk !== 'warning_banner') {
        mk = 'warning_banner';
      } else {
        if (preCue.isUrgent && (!mk || mk === 'floating_card' || mk === 'kinetic_title')) {
          mk = 'warning_banner';
        } else if (preCue.stat && preCue.stat.suffix) {
          mk = preCue.stat.suffix === '%' && preCue.stat.value <= 100 ? 'progress_ring' : 'stat_counter';
        } else if (preCue.contrast) {
          mk = 'vs_badge';
        } else if (preCue.steps.length >= 3 && (isGenericRepeat || mk === 'floating_card')) {
          mk = 'check_list';
        } else if (isGenericRepeat) {
          mk = idx % 2 === 0 ? 'check_list' : 'floating_card';
        }
      }
    }

    if (mk && mk !== 'none' && mk !== 'kinetic_title' && mk !== 'speech_bubble') {
      prevMotionKind = mk;
      const noActorsCentered = rawActors.length === 0;
      const mLayer = createDefaultMotionLayer(mk, dur, isRtl, isDark);
      mLayer.startTime = 0.4;
      mLayer.endTime = dur;
      mLayer.accentColor = bgMeta.defaultAccent;
      mLayer.x = isVertical || rawActors.length === 2 || noActorsCentered ? 0.5 : 0.68;
      mLayer.y = noActorsCentered ? 0.53 : isVertical ? 0.42 : 0.48;
      mLayer.zLayer = getDefaultZLayerForKind(mk);
      mLayer.shadowDepth = mk.startsWith('opus_') || mk === 'floating_card' || mk === 'stat_counter' ? 0.94 : 0.78;
      if (sc.motionTitle) mLayer.title = sc.motionTitle;
      if (Array.isArray(sc.motionItems) && sc.motionItems.length > 0) {
        mLayer.items = sc.motionItems.slice(0, 6);
      }
      if (mk === 'stat_counter' || mk === 'opus_metric_hero') {
        mLayer.numericValue = typeof sc.motionValue === 'number' ? sc.motionValue : (mk === 'opus_metric_hero' ? 10 : 95);
        mLayer.numericSuffix = sc.motionSuffix ?? (mk === 'opus_metric_hero' ? 'x' : '%');
        if (mk === 'stat_counter') mLayer.color = '#FFFFFF';
      } else if (mk === 'progress_ring') {
        mLayer.percent = typeof sc.motionValue === 'number' ? Math.min(100, Math.max(0, sc.motionValue)) : 85;
        mLayer.color = bgMeta.defaultStroke;
      } else if (mk === 'check_list') {
        mLayer.color = '#FFFFFF';
      } else if (mk === 'vs_badge') {
        mLayer.x = 0.5;
        mLayer.y = isVertical ? 0.56 : 0.54;
        if (preCue.contrast && !mLayer.subtitle) {
          mLayer.subtitle = `${preCue.contrast.sideA} ⚡ ${preCue.contrast.sideB}`;
        }
      } else if (mk === 'warning_banner' && (!sc.motionTitle || sc.motionTitle.length < 3)) {
        mLayer.title = sc.keyConcept || preCue.headlineFallback || sc.headline || '';
      }
      layers.push(mLayer);
    }

    // Align and enrich motion graphic layers directly with statistics, contrasts, steps & key concepts in the spoken script
    const speechAlignedLayers = alignSceneMotionGraphicsToSpeech(layers, {
      spokenText: spokenFullForGraphic,
      headline: sc.headline,
      keyConcept: sc.keyConcept,
      studioMode,
      dur,
      isRtl,
      isDark,
      isVertical,
      actorCount: rawActors.length,
      accent: bgMeta.defaultAccent,
      stroke: bgMeta.defaultStroke,
    });
    layers.length = 0;
    layers.push(...speechAlignedLayers);

    // Speech bubble (short character reaction, Z-Layer 3 foreground)
    if (sc.speechText && sc.speechText.trim()) {
      layers.push({
        ...createDefaultMotionLayer('speech_bubble', dur, isRtl, isDark),
        title: sc.speechText.trim(),
        x: rawActors.length === 2 ? 0.42 : isVertical ? 0.5 : 0.46,
        y: isVertical ? 0.36 : 0.46,
        fontSize: 20,
        startTime: 0.65,
        endTime: Math.max(2, dur - 0.25),
        accentColor: bgMeta.defaultAccent,
        zLayer: 3,
        shadowDepth: 0.88,
      });
    }

    // Subtitle bar with story beat (avoid repeating the exact same phrase as headline)
    const rawCaption = (sc.subtitle || '').trim();
    const rawHeadline = (sc.headline || '').trim();
    const isDuplicateHeadline =
      rawCaption.length > 0 &&
      rawHeadline.length > 0 &&
      normalizeArabicSearch(rawCaption) === normalizeArabicSearch(rawHeadline);
    const captionText = isDuplicateHeadline
      ? (sc.narration || rawCaption)
      : (rawCaption || sc.narration);
    if (captionText) {
      layers.push({
        ...createDefaultMotionLayer('subtitle_bar', dur, isRtl, isDark),
        title: captionText,
        x: 0.5,
        y: isVertical ? 0.91 : 0.9,
        width: isVertical ? 0.9 : 0.8,
        fontSize: isVertical ? 19 : 21,
        startTime: 0.2,
        endTime: dur,
        accentColor: bgMeta.defaultAccent,
        zLayer: 3,
        shadowDepth: 0.86,
      });
    }

    // Resolve thematic cinematic FX and animated stage objects using the already-computed setting
    const settingMeta = SCENE_SETTING_OPTIONS.find((o) => o.id === resolvedSetting);
    const resolvedFx: CinematicFxKind =
      studioMode === 'opus_motion'
        ? (sc.cinematicFx && sc.cinematicFx !== 'none' ? (sc.cinematicFx as CinematicFxKind) : 'none')
        : sc.cinematicFx && sc.cinematicFx !== 'none'
          ? (sc.cinematicFx as CinematicFxKind)
          : settingMeta?.defaultFx || (idx === payload.scenes.length - 1 ? 'sunbeams' : 'floating_clouds');

    const vehicleSet = new Set<StageObjectKind>(VEHICLE_OBJECT_KINDS);
    const rawObjs = Array.isArray(sc.stageObjects) ? sc.stageObjects : [];
    let stageObjects: SceneStageObject[] =
      rawObjs.length > 0
        ? rawObjs.slice(0, 5).map((o, oIdx) =>
            createDefaultStageObject(o.kind as StageObjectKind, {
              x: typeof o.x === 'number' && Number.isFinite(o.x) ? Math.min(0.94, Math.max(0.06, o.x)) : oIdx % 2 === 0 ? 0.12 : 0.88,
              y: typeof o.y === 'number' && Number.isFinite(o.y) ? Math.min(0.84, Math.max(0.14, o.y)) : undefined,
              scale: typeof o.scale === 'number' && Number.isFinite(o.scale) ? o.scale : undefined,
              anim: (o.anim as StageObjectAnim) || undefined,
              layerOrder: o.layerOrder || 'back',
              accentColor: bgMeta.defaultAccent,
            })
          )
        : studioMode === 'opus_motion'
          ? []
          : getDefaultObjectsForSetting(resolvedSetting, idx === payload.scenes.length - 1 && payload.scenes.length >= 3).map((def) =>
              createDefaultStageObject(def.kind, { ...def, accentColor: bgMeta.defaultAccent })
            );

    // Optional / automatic vehicle control (keep Opus clean unless user requested an explicit vehicle)
    if (opts.vehicleMode === 'none') {
      stageObjects = stageObjects.filter((o) => !vehicleSet.has(o.kind));
    } else if (opts.vehicleMode && opts.vehicleMode !== 'auto') {
      if (!stageObjects.some((o) => o.kind === opts.vehicleMode)) {
        const isIndoor = resolvedSetting === 'home_interior' || resolvedSetting === 'home_kitchen' || resolvedSetting === 'office' || resolvedSetting === 'lab' || resolvedSetting === 'classroom';
        if (!isIndoor || idx === 0) {
          stageObjects.push(
            createDefaultStageObject(opts.vehicleMode, {
              x: 0.84,
              y: opts.vehicleMode === 'airplane' ? 0.24 : opts.vehicleMode === 'rocket' ? 0.44 : 0.78,
              anim: opts.vehicleMode === 'rocket' || opts.vehicleMode === 'hot_air_balloon' ? 'float' : 'drive',
              layerOrder: 'back',
              accentColor: bgMeta.defaultAccent,
            })
          );
        }
      }
    } else if (studioMode !== 'opus_motion' && !stageObjects.some((o) => vehicleSet.has(o.kind))) {
      const autoVeh = inferVehicleFromText(sceneTextForMatch, resolvedSetting);
      if (autoVeh) {
        stageObjects.push(
          createDefaultStageObject(autoVeh, {
            x: 0.84,
            y: autoVeh === 'airplane' ? 0.24 : autoVeh === 'rocket' ? 0.44 : 0.78,
            anim: autoVeh === 'rocket' || autoVeh === 'hot_air_balloon' ? 'float' : 'bob',
            layerOrder: 'back',
            accentColor: bgMeta.defaultAccent,
          })
        );
      }
    }

    // Auto-add cute Pixar animal companion when mentioned in the scene narrative (non-Opus narrative worlds)
    const animalKinds = new Set<StageObjectKind>(['cat_orange', 'dog_golden', 'cow', 'horse', 'sheep']);
    if (studioMode !== 'opus_motion' && !stageObjects.some((o) => animalKinds.has(o.kind))) {
      const autoAnimal = inferAnimalFromText(sceneTextForMatch);
      if (autoAnimal) {
        stageObjects.push(
          createDefaultStageObject(autoAnimal, {
            x: 0.16,
            y: 0.78,
            anim: 'bob',
            layerOrder: 'front',
            accentColor: bgMeta.defaultAccent,
          })
        );
      }
    }

    const validThreeIds = new Set<string>(THREE_PHYSICS_PRESETS.map((p) => p.id));
    const combinedThreeText = `${sc.title || ''} ${sc.headline || ''} ${sc.subtitle || ''} ${sc.narration || ''}`;
    const matched3D = suggestThreeObjectsForScene({
      text: combinedThreeText,
      setting: resolvedSetting,
      backgroundId: bgId,
      studioMode,
      seed: `${payload.title || 'story'}_${idx}`,
    });
    const resolvedThreePreset: ThreePhysicsPresetId =
      sc.threePreset && validThreeIds.has(sc.threePreset) && sc.threePreset !== 'none'
        ? (sc.threePreset as ThreePhysicsPresetId)
        : studioMode === 'opus_motion' || studioMode === 'stickman_3d' || studioMode === 'lego_3d'
          ? resolveEffectiveThreePreset('auto', studioMode)
          : matched3D.recommendedPreset;

    const validRoles = new Set<SpeakerRoleKey>(['A', 'B', 'C', 'D']);
    const defaultRoleVoice = (r: SpeakerRoleKey): string =>
      r === 'A' ? 'Charon' : r === 'B' ? 'Aoede' : r === 'C' ? 'Puck' : 'Kore';
    const sceneTurns: SceneDialogueTurn[] | undefined =
      Array.isArray(sc.turns) && sc.turns.length > 0
        ? sc.turns
            .filter((t) => t && typeof t.text === 'string' && t.text.trim())
            .map((t, tIdx) => {
              const roleRaw = String(t.speakerRole || 'A').trim().toUpperCase() as SpeakerRoleKey;
              const speakerRole: SpeakerRoleKey = validRoles.has(roleRaw) ? roleRaw : (['A', 'B', 'C', 'D'][tIdx % 4] as SpeakerRoleKey);
              const matchedSpeaker =
                opts.speakers?.find((sp) => sp.role === speakerRole) ||
                payload.speakers?.find((sp) => String(sp.role || '').toUpperCase() === speakerRole);
              return {
                id: uid('trn'),
                speakerRole,
                speakerName: matchedSpeaker?.name || t.speakerName?.trim() || cast[tIdx % cast.length]?.name || `${speakerRole}`,
                voice: matchedSpeaker?.voice || defaultRoleVoice(speakerRole),
                emotion: (t.emotion as VoiceEmotionId | undefined) || opts.voiceEmotion || payload.voiceEmotion || 'auto',
                text: t.text.trim(),
              };
            })
        : undefined;

    const rawScene: StickmanMotionScene = {
      id: uid('sc'),
      studioMode,
      title: sc.title || `${isRtl ? 'المشهد' : 'Scene'} ${idx + 1}`,
      durationSec: dur,
      backgroundId: bgId,
      setting: resolvedSetting,
      cinematicFx: resolvedFx,
      threePreset: resolvedThreePreset,
      threeObjects: matched3D.objects,
      threeIntensity:
        studioMode === 'opus_motion' || studioMode === 'stickman_3d' || studioMode === 'lego_3d' ? 0.95 : 0.85,
      stageObjects,
      camera: (() => {
        const requested = (sc.camera || (idx === 0 ? 'zoom_in' : CAMERA_ROTATION[idx % CAMERA_ROTATION.length])) as CameraMotionKind;
        const resolvedCam =
          prevCamera && requested === prevCamera
            ? CAMERA_ROTATION.find((c) => c !== prevCamera && c !== CAMERA_ROTATION[(idx + CAMERA_ROTATION.length - 1) % CAMERA_ROTATION.length]) ||
              CAMERA_ROTATION[(idx + 1) % CAMERA_ROTATION.length]
            : requested;
        prevCamera = resolvedCam;
        return resolvedCam;
      })(),
      cameraStrength: 0.55,
      transition: (idx === 0 ? 'cut' : sc.transition || 'fade') as SceneTransitionKind,
      showGroundLine:
        studioMode === 'stickman' &&
        bgId !== 'transparent' &&
        bgId !== 'chroma_green' &&
        bgId !== 'chroma_blue' &&
        !isPixar2DBackground(bgId) &&
        !isGhibliBackground(bgId) &&
        !isOpusBackground(bgId) &&
        !isStickman3DBackground(bgId) &&
        !isLegoBackground(bgId) &&
        !isJournalistBackground(bgId) &&
        !isSonnetStyleBackground(bgId),
      groundY,
      showVignette: isDark,
      whiteboardDrawDuration: 1.3,
      actors,
      layers,
      notes: sc.narration || sc.subtitle || '',
      turns: sceneTurns,
      sceneIcons: Array.isArray(sc.sceneIcons) ? sc.sceneIcons.map((s) => String(s || '').trim()).filter(Boolean).slice(0, 4) : undefined,
      keyConcept: typeof sc.keyConcept === 'string' && sc.keyConcept.trim() ? sc.keyConcept.trim().slice(0, 80) : undefined,
    };

    const enriched = ensureSceneHasRichMotionGraphics(rawScene, { studioMode, isRtl });
    const turnTexts = (sceneTurns || []).map((t) => t.text).join(' ');
    const sceneMentionText = [
      sc.title,
      sc.headline,
      sc.subtitle,
      sc.narration,
      sc.speechText,
      turnTexts,
      ...(sc.sceneIcons || []),
    ]
      .filter(Boolean)
      .join(' ');
    return injectMentionedEntitiesIntoScene(
      enriched,
      idx === 0 ? payload.title || '' : '',
      isRtl,
      sceneMentionText
    );
  });

  const resolvedSpeakerMode: VoiceSpeakerMode =
    opts.speakerMode ||
    payload.speakerMode ||
    (scenes.some((s) => (s.turns?.length || 0) > 2)
      ? 'multi'
      : scenes.some((s) => (s.turns?.length || 0) === 2)
        ? 'dual'
        : 'single');
  const speakerRolesNeeded: SpeakerRoleKey[] =
    resolvedSpeakerMode === 'multi' ? ['A', 'B', 'C'] : resolvedSpeakerMode === 'dual' ? ['A', 'B'] : ['A'];
  const defaultSpeakerList: ProjectSpeakerProfile[] = speakerRolesNeeded.map((role, rIdx) => {
    const provided = opts.speakers?.find((sp) => sp.role === role);
    if (provided) return provided;
    const payloadSp = payload.speakers?.find((sp) => sp.role.toUpperCase() === role);
    const fallbackVoice =
      role === 'A' ? 'Charon' : role === 'B' ? 'Aoede' : role === 'C' ? 'Puck' : 'Kore';
    const voice = payloadSp?.voice || fallbackVoice;
    return {
      role,
      name: payloadSp?.name || cast[rIdx]?.name || (isRtl ? `المتحدث ${role}` : `Speaker ${role}`),
      voice,
    };
  });

  let project: StickmanMotionProject = {
    id: uid('proj'),
    studioMode,
    journalistFormat: opts.journalistFormat || payload.journalistFormat,
    sonnetStyleFormat: opts.sonnetStyleFormat || payload.sonnetStyleFormat,
    title: payload.title || (isRtl ? 'قصة جديدة' : 'AI Stickman Story'),
    aspectRatio: opts.aspectRatio,
    fps: 30,
    enable3DPhysics: true,
    language: opts.language,
    arabicDialect: opts.arabicDialect || payload.arabicDialect || 'msa',
    voiceEmotion: opts.voiceEmotion || payload.voiceEmotion || 'auto',
    rhetoricLevel: opts.rhetoricLevel || payload.rhetoricLevel || 'natural_human',
    voiceName: defaultSpeakerList[0]?.voice || 'Kore',
    voiceSpeakerMode: resolvedSpeakerMode,
    speakers: defaultSpeakerList,
    voiceVolume: 1,
    targetDurationSec: opts.targetDurationSec || payload.targetDurationSec || 60,
    cast,
    visualStyle: {
      lockEnabled: lockStyle,
      primaryBackgroundId: primaryBgId,
      strokeColor: primaryMeta.defaultStroke,
      accentColor: primaryMeta.defaultAccent,
      strokeWidth: 4.2,
      showVignette: primaryMeta.isDark,
      showGroundLine:
        studioMode === 'stickman' &&
        primaryBgId !== 'transparent' &&
        primaryBgId !== 'chroma_green' &&
        primaryBgId !== 'chroma_blue' &&
        !isPixar2DBackground(primaryBgId) &&
        !isGhibliBackground(primaryBgId) &&
        !isOpusBackground(primaryBgId) &&
        !isStickman3DBackground(primaryBgId) &&
        !isLegoBackground(primaryBgId) &&
        !isJournalistBackground(primaryBgId) &&
        !isSonnetStyleBackground(primaryBgId),
      defaultTransition: (payload.scenes[1]?.transition || 'fade') as SceneTransitionKind,
      labelAr: primaryMeta.labelAr,
      labelEn: primaryMeta.labelEn,
    },
    bgAudioPresetId: (payload.bgAudioPresetId ||
      (studioMode === 'ghibli_2d'
        ? 'warm_acoustic'
        : studioMode === 'opus_motion'
          ? 'calm_lofi'
          : studioMode === 'stickman_3d' || studioMode === 'journalist' || studioMode === 'sonnet_styles'
            ? 'scifi_synth'
            : 'playful_adventure')) as StoryMusicPresetId,
    bgAudioVolume: studioMode === 'journalist' ? 0.18 : 0.28,
    scenes,
    updatedAt: new Date().toISOString(),
  };

  project = applyCastConsistencyLock(project);
  if (lockStyle) {
    project = applyStyleLockToProject(project);
  }
  return project;
}

export const STICKMAN_TTS_VOICES: Array<{ id: string; labelAr: string; labelEn: string }> = [
  { id: 'Charon', labelAr: 'طارق / كارون (صوت إذاعي رصين وفصيح)', labelEn: 'Charon (Warm broadcast male)' },
  { id: 'Kore', labelAr: 'نورا / كوري (صوت واضح ومشرق)', labelEn: 'Kore (Clear studio female)' },
  { id: 'Aoede', labelAr: 'سارة / آويدي (نبرة دافئة معبّرة وحيوية)', labelEn: 'Aoede (Warm expressive female)' },
  { id: 'Puck', labelAr: 'كريم / باك (صوت محاور حيوي ومتحمس)', labelEn: 'Puck (Lively conversational male)' },
  { id: 'Fenrir', labelAr: 'فيصل / فنرير (صوت رسمي قوي)', labelEn: 'Fenrir (Bold formal male)' },
  { id: 'Zephyr', labelAr: 'ليلى / زفير (صوت مراسلة رشيق وحيوي)', labelEn: 'Zephyr (Crisp reporter female)' },
  // Documentary & Newsroom Broadcast Style Voices (NatGeo Abu Dhabi, NatGeo America, Al Jazeera, BBC)
  ...BROADCAST_VOICE_PRESETS.map((p) => ({
    id: p.id,
    labelAr: p.labelAr,
    labelEn: p.labelEn,
  })),
  // Lively Arabic Neural Voices with crisp i'rab & expressive articulation
  { id: 'ar-JO-TaimNeural - ar-JO (Male)', labelAr: 'تيم (حيوي وطاقة عالية — إعراب واضح)', labelEn: 'Taim (Vibrant Arabic male — crisp i\'rab)' },
  { id: 'ar-LB-RamiNeural - ar-LB (Male)', labelAr: 'رامي (حماسي مشرق — حيوي وسلس)', labelEn: 'Rami (Energetic Arabic male)' },
  { id: 'ar-QA-MoazNeural - ar-QA (Male)', labelAr: 'معاذ (وثائقي دافئ وفصيح — إعراب متقن)', labelEn: 'Moaz (Articulate documentary male)' },
  { id: 'ar-SA-HamedNeural - ar-SA (Male)', labelAr: 'حامد (فصحى جزلة وإعراب دقيق — واثق وحيوي)', labelEn: 'Hamed (Classical MSA male — exact i\'rab)' },
  { id: 'ar-EG-ShakirNeural - ar-EG (Male)', labelAr: 'شاكر (راوٍ معبّر وحيوي — مخارج واضحة)', labelEn: 'Shakir (Expressive storyteller male)' },
  { id: 'ar-AE-HamdanNeural - ar-AE (Male)', labelAr: 'حمدان (إذاعي عصري وحيوي)', labelEn: 'Hamdan (Lively broadcast male)' },
  { id: 'ar-SY-LaithNeural - ar-SY (Male)', labelAr: 'ليث (شبابي دافئ وحماسي)', labelEn: 'Laith (Warm youthful male)' },
  { id: 'ar-DZ-IsmaelNeural - ar-DZ (Male)', labelAr: 'إسماعيل (حيوي وطبيعي — مغاربي وفصيح)', labelEn: 'Ismael (Vibrant Algerian/MSA male)' },
  { id: 'ar-JO-SanaNeural - ar-JO (Female)', labelAr: 'سنا (مشرقة وحيوية — إعراب سليم)', labelEn: 'Sana (Bright vibrant female — crisp i\'rab)' },
  { id: 'ar-LB-LaylaNeural - ar-LB (Female)', labelAr: 'ليلى (رشيقة ومفعمة بالحيوية)', labelEn: 'Layla (Lively expressive female)' },
  { id: 'ar-QA-AmalNeural - ar-QA (Female)', labelAr: 'أمل (فصيحة واضحة الإعراب ونابضة بالدفء)', labelEn: 'Amal (Articulate MSA female — exact i\'rab)' },
  { id: 'ar-SA-ZariyahNeural - ar-SA (Female)', labelAr: 'زارية (فصحى راقية وإعراب دقيق)', labelEn: 'Zariyah (Refined MSA female — exact i\'rab)' },
  { id: 'ar-EG-SalmaNeural - ar-EG (Female)', labelAr: 'سلمى (دافئة حيوية وملوّنة الأداء)', labelEn: 'Salma (Dynamic warm female)' },
  { id: 'ar-AE-FatimaNeural - ar-AE (Female)', labelAr: 'فاطمة (إعلامية حيوية وواضحة المخارج)', labelEn: 'Fatima (Crisp lively anchor female)' },
  { id: 'ar-SY-AmanyNeural - ar-SY (Female)', labelAr: 'أماني (عذبة وحيوية ومعبّرة)', labelEn: 'Amany (Expressive melodic female)' },
  { id: 'ar-DZ-AminaNeural - ar-DZ (Female)', labelAr: 'أمينة (طبيعية حيوية وقريبة للقلب)', labelEn: 'Amina (Warm Algerian/MSA female)' },
];

export async function generateStickmanProjectFromAi(params: {
  topic: string;
  premise?: string;
  sources: StickmanAiSourceItem[];
  language: 'ar' | 'en' | 'fr';
  studioMode?: StudioRenderMode;
  journalistFormat?: JournalistFormatId;
  sonnetStyleFormat?: SonnetStyleFormatId;
  speakerMode?: VoiceSpeakerMode;
  speakers?: ProjectSpeakerProfile[];
  arabicDialect?: ArabicDialectId;
  voiceEmotion?: VoiceEmotionId;
  rhetoricLevel?: RhetoricLevelId;
  sceneCount: number;
  targetDurationSec?: number;
  lockStyle?: boolean;
  tone: StickmanStoryTone;
  aspectRatio: StickmanAspectRatio;
  preferredBackground: 'auto' | StickmanBackgroundId;
  preferredOutfit?: 'auto' | StickmanOutfitId;
  preferredSetting?: 'auto' | SceneSettingId;
  vehicleMode?: 'auto' | 'none' | StageObjectKind;
  model: string;
}): Promise<{ project: StickmanMotionProject; narrationScript: string; modelUsed: string }> {
  const studioMode = params.studioMode || 'stickman';
  const resp = await fetch('/api/stories/generate-stickman', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      topic: params.topic,
      premise: params.premise || '',
      sources: params.sources.map((s) => ({
        title: s.title,
        kind: s.kind,
        location: s.location,
        content: s.content,
      })),
      language: params.language,
      studioMode,
      journalistFormat: params.journalistFormat,
      sonnetStyleFormat: params.sonnetStyleFormat,
      speakerMode: params.speakerMode || 'single',
      speakers: params.speakers,
      arabicDialect: params.arabicDialect || 'msa',
      voiceEmotion: params.voiceEmotion || 'auto',
      rhetoricLevel: params.rhetoricLevel || 'natural_human',
      sceneCount: params.sceneCount,
      targetDurationSec: params.targetDurationSec || 60,
      lockStyle: params.lockStyle !== false,
      tone: params.tone,
      aspectRatio: params.aspectRatio,
      preferredBackground: params.preferredBackground === 'auto' ? '' : params.preferredBackground,
      preferredOutfit: params.preferredOutfit && params.preferredOutfit !== 'auto' ? params.preferredOutfit : '',
      preferredSetting: params.preferredSetting && params.preferredSetting !== 'auto' ? params.preferredSetting : '',
      vehicleMode: params.vehicleMode || 'auto',
      model: params.model,
    }),
  });

  const data = (await resp.json().catch(() => ({}))) as AiStickmanStoryResponse & { error?: string };
  if (!resp.ok || !Array.isArray(data?.scenes) || data.scenes.length === 0) {
    throw new Error(data?.error || `HTTP ${resp.status}`);
  }

  const project = mapAiStoryboardToStickmanProject(data, {
    aspectRatio: params.aspectRatio,
    language: params.language,
    studioMode,
    journalistFormat: params.journalistFormat,
    sonnetStyleFormat: params.sonnetStyleFormat,
    speakerMode: params.speakerMode,
    speakers: params.speakers,
    preferredBackground: params.preferredBackground,
    preferredOutfit: params.preferredOutfit,
    preferredSetting: params.preferredSetting,
    vehicleMode: params.vehicleMode,
    lockStyle: params.lockStyle !== false,
    targetDurationSec: params.targetDurationSec || 60,
    arabicDialect: params.arabicDialect || 'msa',
    voiceEmotion: params.voiceEmotion || 'auto',
    rhetoricLevel: params.rhetoricLevel || 'natural_human',
  });

  return {
    project,
    narrationScript: data.narrationScript || project.scenes.map((s) => s.notes).filter(Boolean).join(' ... '),
    modelUsed: data.modelUsed || 'AI',
  };
}

function buildSettingEnvironmentCue(setting?: SceneSettingId): string {
  switch (setting) {
    case 'home_interior':
      return 'cozy sunny family living room interior, warm lamp light, wooden shelves, soft pastel sofa, sunny window bokeh';
    case 'home_exterior':
      return 'charming red-roofed suburban cottage home with white picket fence, lush green lawn, blooming garden flowers, blue sky';
    case 'home_kitchen':
      return 'warm sunlit animated kitchen interior, wooden counter, fruit bowl, pastel cabinets, cozy morning rays';
    case 'mosque_courtyard':
      return 'grand peaceful white marble mosque courtyard with turquoise dome, twin minarets, swaying palm trees, golden sunlight';
    case 'church_square':
      return 'picturesque cobblestone town square with stone bell-tower church, blooming trees, warm afternoon sky';
    case 'temple_garden':
      return 'serene ornate crimson pagoda temple in tranquil garden, lotus pond, glowing lanterns, blossoms';
    case 'city':
      return 'vibrant bustling modern city skyline with sunlit glass towers, green park boulevard, fluffy clouds, bright blue sky';
    case 'forest':
      return 'lush enchanted sunlit forest trail, towering mossy trees, colorful wildflowers, golden sunbeams through canopy';
    case 'desert':
      return 'warm golden Sahara sand dunes with oasis palm trees, glowing sun, rich orange sky';
    case 'ocean':
      return 'sparkling turquoise tropical ocean bay, soft sandy beach, palm trees, calm waves under bright clouds';
    case 'space':
      return 'magical colorful cosmic outer space nebula, glowing planets, twinkling stars, deep indigo galaxy';
    case 'classroom':
      return 'sunny warm school classroom & wooden library bookshelves, globe, golden afternoon light through windows';
    case 'office':
      return 'bright creative studio desk space, big window overlooking skyline, warm lamps, indoor plants';
    case 'lab':
      return 'whimsical futuristic colorful invention workshop, glowing glass flasks, warm brass gears, bright volumetric glow';
    case 'mountain':
      return 'breathtaking alpine lake reflecting snow-capped peaks, lush emerald pine forest, fluffy white clouds';
    case 'castle':
      return 'storybook cobblestone courtyard overlooking majestic castle towers under golden pink sunset clouds';
    case 'market':
      return 'lively traditional lantern-lit sunlit village bazaar street with warm arches and flower baskets';
    default:
      return 'vibrant sunlit Mediterranean town square, warm terracotta houses, lush foliage, bright volumetric sky';
  }
}

async function compressBackdropDataUrl(dataUrl: string, aspectRatio: StickmanAspectRatio): Promise<string> {
  if (typeof document === 'undefined' || typeof Image === 'undefined') return dataUrl;
  return new Promise<string>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const targetW = aspectRatio === '9:16' ? 504 : aspectRatio === '1:1' ? 640 : 896;
        const targetH = aspectRatio === '9:16' ? 896 : aspectRatio === '1:1' ? 640 : 504;
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        const scale = Math.max(targetW / (img.naturalWidth || targetW), targetH / (img.naturalHeight || targetH));
        const dw = (img.naturalWidth || targetW) * scale;
        const dh = (img.naturalHeight || targetH) * scale;
        ctx.drawImage(img, (targetW - dw) / 2, (targetH - dh) / 2, dw, dh);
        const compressed = canvas.toDataURL('image/jpeg', 0.74);
        resolve(compressed && compressed.length < dataUrl.length ? compressed : dataUrl);
      } catch {
        resolve(dataUrl);
      }
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

const STUDIO_MODE_BACKDROP_STYLE_CUES: Record<string, { prefix: string; styleNote: string }> = {
  pixar_2d: {
    prefix: '3D animated Pixar feature film scenery environment backdrop ONLY',
    styleNote:
      'authentic Pixar / Disney 3D CGI animated movie environment art, lush saturated colors, soft subsurface global illumination, golden volumetric light rays, shallow depth of field bokeh, clean uncluttered center stage for foreground character acting',
  },
  ghibli_2d: {
    prefix: 'Studio Ghibli hand-painted watercolor anime scenery backdrop ONLY',
    styleNote:
      'authentic Studio Ghibli painterly gouache and watercolor background art, sunlit clouds, nostalgic warm atmosphere, rich foliage, clean uncluttered center stage',
  },
  stickman: {
    prefix: 'Minimalist clean editorial vector explainer stage backdrop ONLY',
    styleNote:
      'crisp modern explainer video background, subtle paper texture or clean soft gradient, balanced architectural silhouettes, uncluttered center space for animated stickman figure',
  },
  stickman_3d: {
    prefix: 'Stylized 3D studio lighting stage environment backdrop ONLY',
    styleNote:
      'cinematic 3D miniature stage lighting, soft volumetric fog, rim lighting, depth of field, clean center floor for 3D animated character',
  },
  lego_3d: {
    prefix: 'Toy brick miniature diorama city or world backdrop ONLY',
    styleNote:
      'vibrant toy plastic brick diorama photography, tilt-shift depth of field, studio tabletop lighting, playful colorful world',
  },
  journalist: {
    prefix: 'Modern television broadcast newsroom or field journalism backdrop ONLY',
    styleNote:
      'professional TV broadcast studio set lighting, subtle glass screens and blurred city skyline, high-contrast clean newsdesk atmosphere',
  },
  opus_motion: {
    prefix: 'High-contrast modern motion graphics abstract background ONLY',
    styleNote:
      'minimalist dark editorial motion graphics backdrop, subtle geometric light sweeps, sleek depth, generous negative space for kinetic typography',
  },
  sonnet_styles: {
    prefix: 'Editorial documentary YouTube visual storytelling backdrop ONLY',
    styleNote:
      'cinematic illustrated documentary backdrop, warm contrast, textured atmospheric depth, clean focal framing',
  },
};

export async function generateStudioSceneBackdropDataUrl(params: {
  scene: StickmanMotionScene;
  storyTitle: string;
  aspectRatio: StickmanAspectRatio;
  studioMode?: string;
  sceneIndex?: number;
  imageEngine?: import('./topicImageClient').FreeImageEngineId;
}): Promise<string | null> {
  const { scene, storyTitle, aspectRatio, studioMode = 'pixar_2d', sceneIndex = 0, imageEngine } = params;
  const envCue = buildSettingEnvironmentCue(scene.setting);
  const sceneContext = (scene.title || scene.notes || storyTitle || '').slice(0, 120);
  const cue = STUDIO_MODE_BACKDROP_STYLE_CUES[studioMode] || STUDIO_MODE_BACKDROP_STYLE_CUES.pixar_2d;
  const promptTopic = `${cue.prefix}: ${envCue}. Scene atmosphere: ${sceneContext}`;
  try {
    const res = await generateTopicImageDataUrl({
      topic: promptTopic,
      styleNote: cue.styleNote,
      negativeCue:
        'NO people, NO children, NO characters, NO faces, NO animals, NO text, NO letters, NO watermark, NO split grid, NO collage',
      aspectRatio,
      strictPrompt: true,
      quality: 'balanced',
      imageEngine,
      seed: 2026 + sceneIndex * 97,
    });
    if (!res?.dataUrl) return null;
    return await compressBackdropDataUrl(res.dataUrl, aspectRatio);
  } catch {
    return null;
  }
}

export async function generatePixarSceneBackdropDataUrl(params: {
  scene: StickmanMotionScene;
  storyTitle: string;
  aspectRatio: StickmanAspectRatio;
  sceneIndex?: number;
  imageEngine?: import('./topicImageClient').FreeImageEngineId;
}): Promise<string | null> {
  return generateStudioSceneBackdropDataUrl({ ...params, studioMode: 'pixar_2d' });
}

export async function generateStudioProjectBackdrops(
  project: StickmanMotionProject,
  onProgress?: (completed: number, total: number) => void,
  imageEngine?: import('./topicImageClient').FreeImageEngineId
): Promise<StickmanMotionProject> {
  const scenes = [...project.scenes];
  const total = scenes.length;
  if (total === 0) return project;

  let done = 0;
  const nextUrls: Array<string | undefined> = scenes.map((s) => s.customBgImageUrl);
  const concurrency = 2;
  let cursor = 0;

  const worker = async () => {
    while (cursor < total) {
      const idx = cursor++;
      const url = await generateStudioSceneBackdropDataUrl({
        scene: scenes[idx],
        storyTitle: project.title,
        aspectRatio: project.aspectRatio,
        studioMode: project.studioMode || 'pixar_2d',
        sceneIndex: idx,
        imageEngine,
      });
      if (url) nextUrls[idx] = url;
      done += 1;
      onProgress?.(done, total);
    }
  };

  await Promise.all(Array.from({ length: Math.min(concurrency, total) }, () => worker()));

  return {
    ...project,
    scenes: scenes.map((sc, idx) => (nextUrls[idx] ? { ...sc, customBgImageUrl: nextUrls[idx] } : sc)),
  };
}

export async function generatePixarProjectBackdrops(
  project: StickmanMotionProject,
  onProgress?: (completed: number, total: number) => void,
  imageEngine?: import('./topicImageClient').FreeImageEngineId
): Promise<StickmanMotionProject> {
  return generateStudioProjectBackdrops(project, onProgress, imageEngine);
}

export interface SyncedVoiceSceneInput {
  id: string;
  text: string;
  mood?: string;
  action?: string;
  setting?: string;
  emotion?: VoiceEmotionId;
  situation?: string;
  turns?: SceneDialogueTurn[];
}

export async function synthesizeSyncedSceneVoiceover(
  scenes: SyncedVoiceSceneInput[],
  opts: {
    language: 'ar' | 'en' | 'fr';
    arabicDialect?: ArabicDialectId;
    voiceEmotion?: VoiceEmotionId;
    rhetoricLevel?: RhetoricLevelId;
    voice?: string;
    speakerMode?: VoiceSpeakerMode;
    speakers?: ProjectSpeakerProfile[];
    tone?: string;
    pauseMs?: number;
  }
): Promise<{
  blob: Blob;
  url: string;
  mimeType: string;
  label: string;
  modelUsed: string;
  usedFallbackVoice: boolean;
  fallbackReason?: string;
  totalDurationSec: number;
  sceneTimings: SceneVoiceTiming[];
}> {
  const usable = scenes.map((s) => ({
    id: s.id,
    text: (s.text || '').trim(),
    mood: s.mood,
    action: s.action,
    setting: s.setting,
    emotion: s.emotion,
    situation: s.situation,
    turns: Array.isArray(s.turns)
      ? s.turns.filter((t) => t.text && t.text.trim().length > 0).map((t) => ({
          speakerRole: t.speakerRole,
          speakerName: t.speakerName,
          voice: t.voice,
          emotion: t.emotion,
          text: t.text.trim(),
        }))
      : undefined,
  }));
  if (!usable.some((s) => s.text.length > 0 || (s.turns && s.turns.length > 0))) {
    throw new Error('No narration script available for scenes.');
  }

  const resp = await fetch('/api/courses/generate-audio', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(95_000),
    body: JSON.stringify({
      mode: 'scenes',
      language: opts.language,
      arabicDialect: opts.arabicDialect || 'msa',
      voiceEmotion: opts.voiceEmotion || 'auto',
      rhetoricLevel: opts.rhetoricLevel || 'natural_human',
      voice: opts.voice || opts.speakers?.[0]?.voice || 'Kore',
      speakerMode: opts.speakerMode || 'single',
      speakers: opts.speakers,
      styleHint: opts.tone || 'story',
      pauseMs: opts.pauseMs ?? 350,
      scenes: usable,
    }),
  });
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok || !data?.audioBase64) {
    throw new Error(data?.error || `HTTP ${resp.status}`);
  }
  const binStr = atob(String(data.audioBase64));
  const bytes = new Uint8Array(binStr.length);
  for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
  const mimeType = String(data.mimeType || 'audio/wav');
  const blob = new Blob([bytes], { type: mimeType });
  const sceneTimings: SceneVoiceTiming[] = Array.isArray(data.sceneTimings) ? data.sceneTimings : [];
  const computedDur = sceneTimings.reduce((acc, s) => Math.max(acc, (s.startSec || 0) + (s.audioDurationSec || 0)), 0);
  const usedFallbackVoice = Boolean(data.usedFallbackVoice);
  const modelUsed = String(data.modelUsed || 'AI Voiceover');

  return {
    blob,
    url: URL.createObjectURL(blob),
    mimeType,
    modelUsed,
    usedFallbackVoice,
    fallbackReason: typeof data.fallbackReason === 'string' ? data.fallbackReason : undefined,
    totalDurationSec: Number(data.totalDurationSec) || computedDur || 0,
    sceneTimings,
    label: usedFallbackVoice
      ? `${modelUsed} (${opts.voice || 'Kore'})`
      : `صوت بشري طبيعي · ${modelUsed} (${opts.voice || 'Kore'})`,
  };
}

export async function synthesizeStickmanVoiceover(
  narrationScript: string,
  opts: {
    language: 'ar' | 'en' | 'fr';
    arabicDialect?: ArabicDialectId;
    voiceEmotion?: VoiceEmotionId;
    rhetoricLevel?: RhetoricLevelId;
    voice?: string;
    styleHint?: string;
    situation?: string;
  }
): Promise<{ blob: Blob; url: string; mimeType: string; label: string; usedFallbackVoice: boolean; fallbackReason?: string }> {
  const text = narrationScript.trim();
  if (!text) throw new Error('No narration script available.');

  const resp = await fetch('/api/courses/generate-audio', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(95_000),
    body: JSON.stringify({
      mode: 'narration',
      language: opts.language,
      arabicDialect: opts.arabicDialect || 'msa',
      voiceEmotion: opts.voiceEmotion || 'auto',
      rhetoricLevel: opts.rhetoricLevel || 'natural_human',
      voice: opts.voice || 'Kore',
      styleHint: opts.styleHint || 'story',
      situation: opts.situation || '',
      text,
    }),
  });
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok || !data?.audioBase64) {
    throw new Error(data?.error || `HTTP ${resp.status}`);
  }
  const binStr = atob(String(data.audioBase64));
  const bytes = new Uint8Array(binStr.length);
  for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
  const mimeType = String(data.mimeType || 'audio/wav');
  const blob = new Blob([bytes], { type: mimeType });
  const usedFallbackVoice = Boolean(data.usedFallbackVoice);
  const modelUsed = String(data.modelUsed || 'AI Voiceover');
  return {
    blob,
    url: URL.createObjectURL(blob),
    mimeType,
    usedFallbackVoice,
    fallbackReason: typeof data.fallbackReason === 'string' ? data.fallbackReason : undefined,
    label: usedFallbackVoice
      ? `${modelUsed} (${opts.voice || 'Kore'})`
      : `صوت بشري طبيعي · ${modelUsed} (${opts.voice || 'Kore'})`,
  };
}

export async function polishNarrationForHumanVoice(
  scenes: Array<{ id: string; text: string; mood?: string; action?: string }>,
  opts: {
    language: 'ar' | 'en' | 'fr';
    arabicDialect?: ArabicDialectId;
    rhetoricLevel?: RhetoricLevelId;
    model?: string;
  }
): Promise<{ scenes: Array<{ id: string; polishedText: string }>; modelUsed: string }> {
  const resp = await fetch('/api/courses/polish-narration', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      language: opts.language,
      arabicDialect: opts.arabicDialect || 'msa',
      rhetoricLevel: opts.rhetoricLevel || 'natural_human',
      model: opts.model,
      scenes,
    }),
  });
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok || !Array.isArray(data?.scenes)) {
    throw new Error(data?.error || `HTTP ${resp.status}`);
  }
  return {
    scenes: data.scenes as Array<{ id: string; polishedText: string }>,
    modelUsed: String(data.modelUsed || 'AI'),
  };
}

// =========================================================================
// SPEECH-SYNCHRONIZED GRAPHICS + AUTOMATIC ENTITY / ICON INSERTION ENGINE
// =========================================================================

function normalizeArabicDigits(input: string): string {
  return String(input || '').replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
}

export interface SpeechGraphicCue {
  stat?: { value: number; suffix: string; label: string; ratio: number };
  contrast?: { sideA: string; sideB: string; ratio: number };
  steps: string[];
  isUrgent: boolean;
  isQuestion: boolean;
  isWisdomOrQuote: boolean;
  headlineFallback: string;
}

const ARABIC_WORD_MULTIPLIERS: Array<[RegExp, number, string]> = [
  [/ضعف(?:ان|ين)/, 2, 'x'],
  [/ثلاث(?:ة)?\s*أضعاف/, 3, 'x'],
  [/أربع(?:ة)?\s*أضعاف/, 4, 'x'],
  [/خمس(?:ة)?\s*أضعاف/, 5, 'x'],
  [/عشر(?:ة)?\s*أضعاف/, 10, 'x'],
  [/نصف(?:\s+ال|\s+)/, 50, '%'],
];

export function extractSpeechMatchedGraphicCue(spokenText: string, isRtl = true): SpeechGraphicCue {
  const clean = normalizeArabicDigits(spokenText).replace(/\s+/g, ' ').trim();
  const words = clean.split(' ').filter(Boolean);
  const headlineFallback = words.slice(0, 6).join(' ');

  // 1. Numeric / Year / Statistical cue
  let stat: SpeechGraphicCue['stat'];
  const statRegex = /(\d+(?:\.\d+)?)\s*(%|بالمئة|في المئة|بالمية|x|×|أضعاف|ضعفًا|ضعفا|ضعف|مليون|مليار|ألف|ميل|كم|ساعة|ساعات|ثانية|ثوان|دول|دولة|عامًا|عام|سنة)?/i;
  const yearMatch = clean.match(/(?:عام|سنة|في)\s+(1\d{3}|20\d{2})\b/);
  const statMatch = clean.match(statRegex);
  if (statMatch) {
    const val = Number(statMatch[1]);
    if (Number.isFinite(val) && val > 0 && val < 1_000_000) {
      const unitRaw = (statMatch[2] || '').trim();
      const suffix =
        !unitRaw
          ? ''
          : /%|بالمئة|في المئة|بالمية/.test(unitRaw)
            ? '%'
            : /x|×/i.test(unitRaw)
              ? 'x'
              : ` ${unitRaw}`;
      const matchIdx = clean.indexOf(statMatch[0]);
      const ratio = clean.length > 0 ? Math.min(1, Math.max(0, matchIdx / clean.length)) : 0.25;
      const beforeWords = clean
        .slice(Math.max(0, matchIdx - 42), matchIdx)
        .trim()
        .split(/\s+/)
        .slice(-3)
        .join(' ');
      const afterWords = clean
        .slice(matchIdx + statMatch[0].length, matchIdx + statMatch[0].length + 42)
        .trim()
        .split(/\s+/)
        .slice(0, 3)
        .join(' ');
      const label = (afterWords || beforeWords || (isRtl ? 'مؤشر رئيسي' : 'Key Metric')).replace(/[.,،!؟]/g, '').trim();
      stat = { value: val, suffix, label, ratio };
    }
  } else if (yearMatch) {
    const yearVal = Number(yearMatch[1]);
    const matchIdx = clean.indexOf(yearMatch[0]);
    const afterWords = clean
      .slice(matchIdx + yearMatch[0].length, matchIdx + yearMatch[0].length + 36)
      .trim()
      .split(/\s+/)
      .slice(0, 3)
      .join(' ')
      .replace(/[.,،!؟]/g, '')
      .trim();
    stat = {
      value: yearVal,
      suffix: '',
      label: afterWords || (isRtl ? 'محطة زمنية' : 'Key Year'),
      ratio: clean.length > 0 ? Math.min(1, Math.max(0, matchIdx / clean.length)) : 0.25,
    };
  } else {
    for (const [rx, value, suffix] of ARABIC_WORD_MULTIPLIERS) {
      const m = clean.match(rx);
      if (m) {
        const matchIdx = m.index ?? 0;
        const afterWords = clean
          .slice(matchIdx + m[0].length, matchIdx + m[0].length + 32)
          .trim()
          .split(/\s+/)
          .slice(0, 3)
          .join(' ')
          .replace(/[.,،!؟]/g, '')
          .trim();
        stat = {
          value,
          suffix,
          label: afterWords || (isRtl ? 'مقارنة رقمية' : 'Key Ratio'),
          ratio: clean.length > 0 ? Math.min(1, Math.max(0, matchIdx / clean.length)) : 0.3,
        };
        break;
      }
    }
  }

  // 2. Contrast / Comparison cue (scan up to full clause boundary, then trim to nearest 4 words each side)
  let contrast: SpeechGraphicCue['contrast'];
  const contrastMatch = clean.match(/(?:^|[\s،,.!؟])([^.,،!؟]{3,80}?)\s+(?:مقابل|في المقابل|بدلاً من|بدلا من|بينما|عكس|أمام|أكثر من|أقل من|vs\.?|versus)\s+([^.,،!؟]{3,80}?)(?:[.,،!؟]|$)/i);
  if (contrastMatch) {
    const trimSide = (s: string) =>
      s
        .split(/\s+/)
        .slice(-4)
        .join(' ')
        .replace(/[.,،!؟]/g, '')
        .trim();
    const trimRight = (s: string) =>
      s
        .split(/\s+/)
        .slice(0, 4)
        .join(' ')
        .replace(/[.,،!؟]/g, '')
        .trim();
    const sideA = trimSide(contrastMatch[1]);
    const sideB = trimRight(contrastMatch[2]);
    if (sideA.length >= 2 && sideB.length >= 2) {
      const idx = clean.indexOf(contrastMatch[0]);
      contrast = {
        sideA,
        sideB,
        ratio: clean.length > 0 ? Math.min(1, Math.max(0, idx / clean.length)) : 0.3,
      };
    }
  }

  // 3. Clauses / Steps
  const steps = clean
    .split(/[،,;؛\n]|(?:\s+(?:ثم|أولاً|ثانياً|ثالثاً|أخيراً|and then|first|second|finally)\s+)/i)
    .map((s) => s.replace(/^[.\-•\d)]+\s*/, '').trim())
    .filter((s) => s.length >= 6 && s.length <= 48)
    .slice(0, 4);

  const isUrgent = /تحذير|احذر|خطر|كارثة|صدمة|مفاجأة|انتبه|تهديد|لغز|اختفاء|عاجل|warning|danger|critical|alert/i.test(clean);
  const isQuestion = /[؟?]/.test(clean) || /^(?:هل|لماذا|كيف|ماذا|أليس|أين|متى|why|how|what)(?=\s|$|[؟?])/i.test(clean);
  const isWisdomOrQuote = /(?:^|\s)(?:قال|يقول|الحكمة|العبرة|القاعدة|الدرس|تذكّر|تذكر|الخلاصة|المعنى|wisdom|lesson|remember)(?=\s|$|[.,،؛:!؟])/i.test(clean);

  return { stat, contrast, steps, isUrgent, isQuestion, isWisdomOrQuote, headlineFallback };
}

export function alignSceneMotionGraphicsToSpeech(
  layers: MotionGraphicLayer[],
  opts: {
    spokenText: string;
    headline?: string;
    keyConcept?: string;
    studioMode?: StudioRenderMode;
    dur: number;
    isRtl: boolean;
    isDark: boolean;
    isVertical: boolean;
    actorCount: number;
    accent: string;
    stroke: string;
  }
): MotionGraphicLayer[] {
  const cue = extractSpeechMatchedGraphicCue(opts.spokenText, opts.isRtl);
  if (!opts.spokenText.trim()) return layers;

  const next = layers.map((l) => ({ ...l }));
  const isSonnet = opts.studioMode === 'sonnet_styles';
  const isOpus = opts.studioMode === 'opus_motion';

  for (const layer of next) {
    // 1. Enrich empty or generic item lists with real spoken clauses
    if (
      (layer.kind === 'check_list' ||
        layer.kind === 'opus_timeline_steps' ||
        layer.kind === 'opus_architecture_flow' ||
        layer.kind === 'collage_cutout_card') &&
      (!layer.items || layer.items.length === 0) &&
      cue.steps.length >= 2
    ) {
      layer.items = cue.steps.slice(0, 4);
    }

    if (layer.kind === 'opus_comparison_split' && (!layer.items || layer.items.length < 2) && cue.contrast) {
      layer.items = [cue.contrast.sideA, cue.contrast.sideB];
    }

    // 2. Sync numeric stats & timing strictly to unit-bearing spoken statistics (eliminates mismatched AI placeholders)
    if ((layer.kind === 'stat_counter' || layer.kind === 'progress_ring' || layer.kind === 'opus_metric_hero') && cue.stat) {
      const hasSpokenUnit = Boolean(cue.stat.suffix && cue.stat.suffix.trim().length > 0);
      if (hasSpokenUnit || layer.numericValue == null || layer.numericValue === 95 || layer.numericValue === 10) {
        layer.numericValue = cue.stat.value;
        layer.numericSuffix = cue.stat.suffix || layer.numericSuffix || '';
      }
      if (layer.kind === 'progress_ring' && cue.stat.suffix === '%' && cue.stat.value <= 100) {
        layer.percent = Math.min(100, Math.max(5, cue.stat.value));
      }
      if (!layer.title || layer.title.length < 3 || hasSpokenUnit) {
        layer.title = cue.stat.label || layer.title;
      }
      layer.startTime = Math.min(Math.max(0.25, opts.dur - 1.5), Number((0.25 + cue.stat.ratio * opts.dur * 0.65).toFixed(2)));
    }

    // 3. Populate sonnet / doodle / comic / kinetic / warning cards cleanly with spoken concepts
    if (
      (layer.kind === 'collage_cutout_card' ||
        layer.kind === 'doodle_sketch_note' ||
        layer.kind === 'kinetic_word_slam' ||
        layer.kind === 'action_3d_hook_banner' ||
        layer.kind === 'warning_banner') &&
      (!layer.subtitle || layer.subtitle.length < 4)
    ) {
      layer.subtitle = opts.keyConcept || cue.steps[0] || cue.headlineFallback;
    }

    if (layer.kind === 'floating_card' && (!layer.subtitle || layer.subtitle.length < 3)) {
      layer.subtitle = opts.keyConcept || cue.steps[0] || cue.headlineFallback;
    }
    if (layer.kind === 'floating_card' && (!layer.title || layer.title.length < 3)) {
      layer.title = cue.isQuestion
        ? opts.isRtl ? 'سؤال جوهري' : 'Key Question'
        : cue.isWisdomOrQuote
          ? opts.isRtl ? 'حكمة المشهد' : 'Key Takeaway'
          : cue.isUrgent
            ? opts.isRtl ? 'تنبيه مهم' : 'Alert'
            : opts.keyConcept || opts.headline || cue.headlineFallback;
    }
    if ((layer.kind === 'warning_banner' || layer.kind === 'comic_action_burst') && (!layer.title || layer.title.length < 3)) {
      layer.title = opts.keyConcept || cue.headlineFallback || opts.headline || '';
    }
    if (cue.isUrgent && (layer.kind === 'floating_card' || layer.kind === 'kinetic_title') && layer.accentColor === opts.accent) {
      layer.accentColor = '#EF4444';
    }
  }

  // 4. Smart automatic promotion: if the speech clearly cites a strong percentage/multiplier, contrast,
  // or urgent warning and no matching visual widget exists yet, inject a speech-timed widget (excluding Opus/Sonnet presets)
  const hasMetricOrCompare = next.some(
    (l) =>
      l.kind === 'stat_counter' ||
      l.kind === 'progress_ring' ||
      l.kind === 'opus_metric_hero' ||
      l.kind === 'opus_chart_bars' ||
      l.kind === 'opus_comparison_split' ||
      l.kind === 'vs_badge' ||
      l.kind === 'warning_banner'
  );

  if (!hasMetricOrCompare && !isOpus && !isSonnet && cue.stat && cue.stat.suffix) {
    const statKind: MotionGraphicKind = cue.stat.suffix === '%' && cue.stat.value <= 100 ? 'progress_ring' : 'stat_counter';
    const statLayer = createDefaultMotionLayer(statKind, opts.dur, opts.isRtl, opts.isDark);
    statLayer.title = cue.stat.label;
    statLayer.numericValue = cue.stat.value;
    statLayer.numericSuffix = cue.stat.suffix;
    statLayer.percent = Math.min(100, Math.max(5, cue.stat.value));
    statLayer.accentColor = opts.accent;
    statLayer.color = statKind === 'stat_counter' ? '#FFFFFF' : opts.stroke;
    statLayer.x = opts.isVertical || opts.actorCount === 2 ? 0.5 : 0.68;
    statLayer.y = opts.isVertical ? 0.38 : 0.44;
    statLayer.scale = 0.88;
    statLayer.startTime = Math.min(Math.max(0.3, opts.dur - 1.5), Number((0.25 + cue.stat.ratio * opts.dur * 0.65).toFixed(2)));
    statLayer.endTime = opts.dur;
    statLayer.zLayer = 2;
    const hasFloating = next.some((l) => l.kind === 'floating_card');
    if (hasFloating) {
      statLayer.y = 0.34;
      statLayer.x = opts.actorCount === 2 ? 0.5 : 0.74;
    }
    next.push(statLayer);
  } else if (!hasMetricOrCompare && !isOpus && !isSonnet && cue.contrast) {
    const vsLayer = createDefaultMotionLayer('vs_badge', opts.dur, opts.isRtl, opts.isDark);
    vsLayer.title = 'VS';
    vsLayer.subtitle = `${cue.contrast.sideA} ⚡ ${cue.contrast.sideB}`;
    vsLayer.x = 0.5;
    vsLayer.y = opts.isVertical ? 0.42 : 0.46;
    vsLayer.scale = 0.9;
    vsLayer.accentColor = opts.accent;
    vsLayer.startTime = Math.min(Math.max(0.3, opts.dur - 1.5), Number((0.25 + cue.contrast.ratio * opts.dur * 0.65).toFixed(2)));
    vsLayer.endTime = opts.dur;
    vsLayer.zLayer = 2;
    next.push(vsLayer);
  } else if (!hasMetricOrCompare && !isOpus && !isSonnet && cue.isUrgent) {
    const warnLayer = createDefaultMotionLayer('warning_banner', opts.dur, opts.isRtl, opts.isDark);
    warnLayer.title = opts.keyConcept || cue.headlineFallback || (opts.isRtl ? 'نقطة تحذير!' : 'Warning!');
    warnLayer.subtitle = cue.steps[0] || '';
    warnLayer.x = 0.5;
    warnLayer.y = opts.isVertical ? 0.28 : 0.22;
    warnLayer.scale = 0.85;
    warnLayer.accentColor = '#EF4444';
    warnLayer.startTime = 0.35;
    warnLayer.endTime = opts.dur;
    warnLayer.zLayer = 3;
    next.push(warnLayer);
  }

  return next;
}

const WING_SLOTS_RIGHT_FIRST = [
  { x: 0.86, y: 0.32 },
  { x: 0.86, y: 0.58 },
  { x: 0.14, y: 0.32 },
  { x: 0.14, y: 0.58 },
];

const WING_SLOTS_BALANCED = [
  { x: 0.85, y: 0.32 },
  { x: 0.15, y: 0.32 },
  { x: 0.85, y: 0.58 },
  { x: 0.15, y: 0.58 },
];

const WING_SLOTS_LEFT_FIRST = [
  { x: 0.14, y: 0.32 },
  { x: 0.14, y: 0.58 },
  { x: 0.86, y: 0.32 },
  { x: 0.86, y: 0.58 },
];

function pickOpenWingSlot(
  existingLayers: MotionGraphicLayer[],
  indexFallback: number,
  actors?: Array<{ x: number }>
): { x: number; y: number } {
  const obstacles = existingLayers.filter(
    (l) =>
      l.kind === 'visual_asset_card' ||
      l.kind === 'floating_card' ||
      l.kind === 'stat_counter' ||
      l.kind === 'progress_ring' ||
      l.kind === 'check_list' ||
      l.kind === 'vs_badge' ||
      l.kind === 'speech_bubble' ||
      l.kind === 'collage_cutout_card' ||
      l.kind === 'doodle_sketch_note' ||
      l.kind === 'comic_action_burst' ||
      l.kind.startsWith('opus_')
  );
  const pool =
    actors && actors.length === 1
      ? actors[0].x < 0.45
        ? WING_SLOTS_RIGHT_FIRST
        : actors[0].x > 0.55
          ? WING_SLOTS_LEFT_FIRST
          : WING_SLOTS_BALANCED
      : WING_SLOTS_BALANCED;

  const extendedPool = [
    ...pool,
    { x: 0.88, y: 0.24 },
    { x: 0.12, y: 0.24 },
    { x: 0.88, y: 0.72 },
    { x: 0.12, y: 0.72 },
  ];

  // Prefer the first slot with no visual-card collision and strong distance from widgets/actors
  let bestSlot = pool[indexFallback % pool.length];
  let bestScore = -Infinity;
  for (const slot of extendedPool) {
    const visualOverlap = obstacles.some(
      (l) => l.kind === 'visual_asset_card' && Math.abs(l.x - slot.x) < 0.15 && Math.abs(l.y - slot.y) < 0.18
    );
    if (visualOverlap) continue;

    let minDist = 1.0;
    for (const obs of obstacles) {
      const dx = (obs.x - slot.x) * 1.1;
      const dy = obs.y - slot.y;
      const d = Math.hypot(dx, dy);
      if (d < minDist) minDist = d;
    }
    for (const act of actors || []) {
      const dx = (act.x - slot.x) * 1.15;
      const dy = 0.62 - slot.y;
      const d = Math.hypot(dx, dy);
      if (d < minDist) minDist = d;
    }
    if (minDist > bestScore) {
      bestScore = minDist;
      bestSlot = slot;
    }
  }
  return bestSlot;
}

function computeSpeechAlignedStartTime(matchRatio: number, sceneDurationSec: number, fallbackOrder: number): number {
  const dur = Math.max(2, sceneDurationSec || 5);
  if (!Number.isFinite(matchRatio) || matchRatio < 0) {
    return Math.min(Math.max(0.25, dur - 1.4), Number((0.3 + fallbackOrder * 0.45).toFixed(2)));
  }
  const maxStart = Math.max(0.45, dur - 1.5);
  const timed = 0.2 + Math.min(1, Math.max(0, matchRatio)) * Math.max(0.4, dur - 1.8);
  return Math.min(maxStart, Number(timed.toFixed(2)));
}

export function createFigureAssetLayer(
  figure: FamousFigureEntry,
  sceneDurationSec: number,
  opts?: { x?: number; y?: number; scale?: number; isRtl?: boolean; startTime?: number }
): MotionGraphicLayer {
  const isRtl = opts?.isRtl ?? true;
  if (typeof fetch !== 'undefined') {
    void resolveFigureRealPortraitDataUrl(figure);
  }
  return {
    ...createDefaultMotionLayer('visual_asset_card', sceneDurationSec, isRtl, true),
    title: isRtl ? figure.nameAr : figure.nameEn,
    subtitle: isRtl ? figure.titleAr.slice(0, 26) : `${figure.countryAr} · ${figure.years}`,
    x: opts?.x ?? 0.85,
    y: opts?.y ?? 0.36,
    scale: opts?.scale ?? 0.9,
    accentColor: figure.accentColor,
    bgColor: 'rgba(15, 23, 42, 0.92)',
    startTime: opts?.startTime ?? 0.3,
    endTime: Math.max(2, sceneDurationSec),
    enterAnim: 'pop',
    zLayer: 2,
    assetFigureId: figure.id,
    assetDomain: 'famous_figures',
    assetFallbackDataUrl: getFigureFallbackPortraitDataUrl(figure),
    assetIsPortrait: true,
  };
}

export function createDomainAssetLayer(
  asset: VisualAssetItem,
  sceneDurationSec: number,
  opts?: { x?: number; y?: number; scale?: number; isRtl?: boolean; startTime?: number }
): MotionGraphicLayer {
  const isRtl = opts?.isRtl ?? true;
  return {
    ...createDefaultMotionLayer('visual_asset_card', sceneDurationSec, isRtl, true),
    title: isRtl ? asset.labelAr : asset.labelEn,
    subtitle: asset.subLabelAr,
    x: opts?.x ?? 0.15,
    y: opts?.y ?? 0.36,
    scale: opts?.scale ?? 0.86,
    accentColor: asset.accentColor,
    bgColor: 'rgba(15, 23, 42, 0.9)',
    startTime: opts?.startTime ?? 0.35,
    endTime: Math.max(2, sceneDurationSec),
    enterAnim: 'pop',
    zLayer: 2,
    assetId: asset.id,
    assetDomain: asset.domain,
    assetDataUrl: renderVisualAssetDataUrl(asset),
    assetIsPortrait: false,
  };
}

export function injectMentionedEntitiesIntoScene(
  scene: StickmanMotionScene,
  fallbackTopicText = '',
  isRtl = true,
  explicitText?: string
): StickmanMotionScene {
  const turnTexts = (scene.turns || []).map((t) => t.text).join(' ');
  const layerTexts = scene.layers
    .filter((l) => l.kind !== 'visual_asset_card')
    .map((l) => `${l.title || ''} ${l.subtitle || ''}`)
    .join(' ');
  const spokenOnly = [scene.notes, turnTexts].filter(Boolean).join(' ').trim();
  const spokenPrimary = spokenOnly || scene.title || '';
  const hintKeywords = (scene.sceneIcons || []).join(' ');
  const combined = [explicitText, spokenPrimary, scene.title, hintKeywords, layerTexts, fallbackTopicText]
    .filter(Boolean)
    .join(' ');

  // Match entities along primary spoken narration first for exact word-aligned timestamps
  const figHits = findMentionedFiguresWithPositions(spokenPrimary || combined, 3);
  const assetHits = findMentionedAssetsWithPositions(spokenPrimary || combined, 3);

  // Also scan combined + AI sceneIcons keywords for any remaining entities
  const figList: Array<{ figure: FamousFigureEntry; matchRatio: number }> = [...figHits];
  if (figList.length < 2) {
    for (const fig of findMentionedFiguresInText(combined, 2)) {
      if (!figList.some((x) => x.figure.id === fig.id)) {
        figList.push({ figure: fig, matchRatio: -1 });
      }
    }
  }

  const assetList: Array<{ item: VisualAssetItem; matchRatio: number }> = [...assetHits];
  if (assetList.length < 3) {
    for (const asset of findMentionedAssetsInText(combined, 3)) {
      if (!assetList.some((x) => x.item.id === asset.id)) {
        assetList.push({ item: asset, matchRatio: -1 });
      }
    }
  }

  // Fallback resolve AI-provided sceneIcons queries via catalog search
  for (const hint of scene.sceneIcons || []) {
    if (figList.length + assetList.length >= 4) break;
    const figMatch = searchFamousFigures(hint, { limit: 1 }).items[0];
    if (figMatch && !figList.some((x) => x.figure.id === figMatch.id)) {
      const idx = normalizeArabicSearch(spokenPrimary).indexOf(normalizeArabicSearch(hint));
      const ratio = idx >= 0 && spokenPrimary.length > 0 ? idx / Math.max(1, spokenPrimary.length) : -1;
      figList.push({ figure: figMatch, matchRatio: ratio });
      continue;
    }
    const assetMatch = searchVisualAssets(hint, 'all', 1).items[0];
    if (assetMatch && !assetList.some((x) => x.item.id === assetMatch.id)) {
      const idx = normalizeArabicSearch(spokenPrimary).indexOf(normalizeArabicSearch(hint));
      const ratio = idx >= 0 && spokenPrimary.length > 0 ? idx / Math.max(1, spokenPrimary.length) : -1;
      assetList.push({ item: assetMatch, matchRatio: ratio });
    }
  }

  // Semantic fallback map when exact entity names are absent so spoken topics always pair with accurate icons
  if (figList.length === 0 && assetList.length === 0) {
    const semanticFallbacks: Array<{ rx: RegExp; query: string }> = [
      { rx: /دماغ|عقل|تفكير|ذاكرة|ذكاء|brain|mind|memory/i, query: 'brain' },
      { rx: /قلب|مشاعر|عاطفة|نبض|حب|heart|emotion/i, query: 'heart' },
      { rx: /علم|اكتشاف|بحث|مختبر|تجربة|ذرة|science|lab|atom/i, query: 'microscope' },
      { rx: /فضاء|كوكب|نجم|مجرة|صاروخ|قمر|space|planet|rocket/i, query: 'rocket' },
      { rx: /كتاب|قراءة|تعلم|دراسة|معرفة|جامعة|مدرسة|book|study/i, query: 'book' },
      { rx: /حاسوب|كمبيوتر|إنترنت|برمجة|خوارزمية|تقنية|تكنولوجيا|computer|tech/i, query: 'laptop' },
      { rx: /مال|اقتصاد|ثروة|أرباح|تجارة|بنك|استثمار|سوق|money|economy/i, query: 'bank' },
      { rx: /سيارة|طريق|قيادة|سرعة|محرك|car|drive/i, query: 'car' },
      { rx: /طائرة|سفر|مطار|تحليق|طيران|airplane|flight/i, query: 'airplane' },
      { rx: /سفينة|بحر|محيط|موج|ميناء|ship|ocean/i, query: 'ship' },
      { rx: /طبيب|علاج|مستشفى|دواء|صحة|مرض|doctor|health/i, query: 'doctor' },
      { rx: /منزل|بيت|أسرة|عائلة|غرفة|house|home/i, query: 'house' },
      { rx: /شمس|نهار|ضوء|نور|طاقة|sun|energy/i, query: 'sun' },
      { rx: /طعام|أكل|مطبخ|غذاء|خبز|food|bread/i, query: 'bread' },
      { rx: /فاكهة|تفاح|عنب|تمر|fruit|apple/i, query: 'apple' },
    ];
    const normSpoken = normalizeArabicSearch(spokenPrimary);
    for (const rule of semanticFallbacks) {
      if (assetList.length >= 2) break;
      const m = spokenPrimary.match(rule.rx);
      if (!m) continue;
      const hit = searchVisualAssets(rule.query, 'all', 1).items[0];
      if (!hit || assetList.some((x) => x.item.id === hit.id)) continue;
      const hitIdx = normSpoken.indexOf(normalizeArabicSearch(m[0]));
      const ratio = hitIdx >= 0 && normSpoken.length > 0 ? hitIdx / Math.max(1, normSpoken.length) : -1;
      assetList.push({ item: hit, matchRatio: ratio });
    }
  }

  if (figList.length === 0 && assetList.length === 0) {
    return scene;
  }

  const nextLayers = [...scene.layers];
  const existingFigIds = new Set(nextLayers.map((l) => l.assetFigureId).filter(Boolean));
  const existingAssetIds = new Set(nextLayers.map((l) => l.assetId).filter(Boolean));
  let slotCounter = nextLayers.filter((l) => l.kind === 'visual_asset_card').length;

  const usedMatchOffsets: number[] = [];
  let lastStartTime = -1;
  const pickStaggeredStart = (matchRatio: number, fallbackIdx: number): number => {
    const raw = computeSpeechAlignedStartTime(matchRatio, scene.durationSec, fallbackIdx);
    const maxStart = Math.max(0.45, scene.durationSec - 1.3);
    const staggered = lastStartTime >= 0 && raw < lastStartTime + 0.35
      ? Math.min(maxStart, Number((lastStartTime + 0.35).toFixed(2)))
      : raw;
    lastStartTime = staggered;
    return staggered;
  };

  for (const { figure: fig, matchRatio } of figList) {
    if (existingFigIds.has(fig.id)) continue;
    if (slotCounter >= 4) break;
    const slot = pickOpenWingSlot(nextLayers, slotCounter, scene.actors);
    nextLayers.push(
      createFigureAssetLayer(fig, scene.durationSec, {
        x: slot.x,
        y: slot.y,
        scale: 0.9,
        isRtl,
        startTime: pickStaggeredStart(matchRatio, slotCounter),
      })
    );
    existingFigIds.add(fig.id);
    if (matchRatio >= 0) usedMatchOffsets.push(Math.round(matchRatio * 100));
    slotCounter += 1;
  }

  for (const { item: asset, matchRatio } of assetList) {
    if (existingAssetIds.has(asset.id)) continue;
    if (slotCounter >= 4) break;
    // Skip a duplicate secondary asset firing on the exact same spoken word (e.g. "الحاسوب" matching both laptop & chip)
    const offsetPct = matchRatio >= 0 ? Math.round(matchRatio * 100) : -1;
    if (offsetPct >= 0 && usedMatchOffsets.some((o) => Math.abs(o - offsetPct) <= 2)) continue;
    const slot = pickOpenWingSlot(nextLayers, slotCounter, scene.actors);
    nextLayers.push(
      createDomainAssetLayer(asset, scene.durationSec, {
        x: slot.x,
        y: slot.y,
        scale: 0.85,
        isRtl,
        startTime: pickStaggeredStart(matchRatio, slotCounter),
      })
    );
    existingAssetIds.add(asset.id);
    if (offsetPct >= 0) usedMatchOffsets.push(offsetPct);
    slotCounter += 1;
  }

  return nextLayers.length === scene.layers.length ? scene : { ...scene, layers: nextLayers };
}

/**
 * Combines both speech-matched motion graphics alignment AND speech-timed icon/figure insertion
 * for any edited or generated scene.
 */
export function syncSceneGraphicsAndIconsToSpeech(
  scene: StickmanMotionScene,
  fallbackTopicText = '',
  isRtl = true
): StickmanMotionScene {
  const bgMeta = getBackgroundMeta(scene.backgroundId);
  const spokenText = `${scene.notes || ''} ${(scene.turns || []).map((t) => t.text).join(' ')}`.trim();
  const syncedLayers = alignSceneMotionGraphicsToSpeech(scene.layers, {
    spokenText,
    headline: scene.title,
    keyConcept: scene.keyConcept,
    studioMode: scene.studioMode,
    dur: scene.durationSec,
    isRtl,
    isDark: bgMeta.isDark,
    isVertical: false,
    actorCount: scene.actors.length,
    accent: scene.customAccent || scene.actors[0]?.accentColor || bgMeta.defaultAccent,
    stroke: bgMeta.defaultStroke,
  });
  return injectMentionedEntitiesIntoScene(
    { ...scene, layers: syncedLayers },
    fallbackTopicText,
    isRtl
  );
}

/**
 * Combines local semantic/entity recognition across all 2,035+ figures and 16 visual domains
 * with Gemini AI's custom vector icon synthesis (/api/stories/generate-smart-icons)
 * to automatically enrich video scenes with matching portraits, flags, objects & custom SVG icons.
 */
export async function requestSmartAiIconsForProject(
  project: StickmanMotionProject,
  opts?: { model?: string }
): Promise<{
  project: StickmanMotionProject;
  addedCount: number;
  generatedCount: number;
}> {
  const isRtl = project.language !== 'en';
  let addedCount = 0;
  let generatedCount = 0;

  // Step 1: Immediate local mention scanning & speech-synced timing across every scene
  let updatedScenes = project.scenes.map((sc, idx) => {
    const before = sc.layers.length;
    const enriched = injectMentionedEntitiesIntoScene(
      sc,
      idx === 0 ? project.title : '',
      isRtl
    );
    addedCount += Math.max(0, enriched.layers.length - before);
    return enriched;
  });

  // Step 2: AI Topic-to-Icon matching & custom vector SVG generation
  try {
    const resp = await fetch('/api/stories/generate-smart-icons', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        topic: project.title,
        language: project.language === 'en' ? 'en' : 'ar',
        model: opts?.model,
        scenes: updatedScenes.map((s) => ({
          id: s.id,
          title: s.title,
          keyConcept: s.keyConcept || '',
          sceneIcons: s.sceneIcons || [],
          narration: s.notes || s.layers.find((l) => l.kind === 'subtitle_bar')?.title || '',
        })),
      }),
    });

    if (resp.ok) {
      const data = (await resp.json()) as {
        detectedEntities?: Array<{ sceneIndex: number; name: string; category: string }>;
        customIcons?: Array<{
          id: string;
          sceneIndex: number;
          titleAr: string;
          titleEn: string;
          accentColor: string;
          bgColor: string;
          dataUrl: string;
        }>;
      };

      const findWordRatioInScene = (sc: StickmanMotionScene, phrase: string): number => {
        const spoken = normalizeArabicSearch(`${sc.notes || ''} ${(sc.turns || []).map((t) => t.text).join(' ')}`);
        const needle = normalizeArabicSearch(phrase);
        if (!spoken || !needle) return -1;
        const idx = spoken.indexOf(needle);
        return idx >= 0 ? idx / Math.max(1, spoken.length) : -1;
      };

      // Insert AI-detected entities matched against our 2,035+ figures or 16 domains
      for (const ent of data.detectedEntities || []) {
        const scIdx = Math.min(updatedScenes.length - 1, Math.max(0, ent.sceneIndex || 0));
        const sc = updatedScenes[scIdx];
        if (!sc) continue;
        const visualCount = sc.layers.filter((l) => l.kind === 'visual_asset_card').length;
        if (visualCount >= 4) continue;
        const ratio = findWordRatioInScene(sc, ent.name);
        const startTime = computeSpeechAlignedStartTime(ratio, sc.durationSec, visualCount);

        if (ent.category === 'figure') {
          const hit = searchFamousFigures(ent.name, { limit: 1 }).items[0];
          if (hit && !sc.layers.some((l) => l.assetFigureId === hit.id)) {
            const slot = pickOpenWingSlot(sc.layers, visualCount, sc.actors);
            updatedScenes[scIdx] = {
              ...sc,
              layers: [
                ...sc.layers,
                createFigureAssetLayer(hit, sc.durationSec, { x: slot.x, y: slot.y, isRtl, startTime }),
              ],
            };
            addedCount += 1;
            continue;
          }
        }

        const assetHit = searchVisualAssets(ent.name, 'all', 1).items[0];
        if (assetHit && !sc.layers.some((l) => l.assetId === assetHit.id)) {
          const slot = pickOpenWingSlot(sc.layers, visualCount, sc.actors);
          updatedScenes[scIdx] = {
            ...sc,
            layers: [
              ...sc.layers,
              createDomainAssetLayer(assetHit, sc.durationSec, { x: slot.x, y: slot.y, isRtl, startTime }),
            ],
          };
          addedCount += 1;
        }
      }

      // Insert AI-synthesized custom vector SVG icons tailored specifically to video topics
      for (const icon of data.customIcons || []) {
        const scIdx = Math.min(updatedScenes.length - 1, Math.max(0, icon.sceneIndex || 0));
        const sc = updatedScenes[scIdx];
        if (!sc || !icon.dataUrl) continue;
        const visualCount = sc.layers.filter((l) => l.kind === 'visual_asset_card').length;
        if (visualCount >= 4) continue;
        const slot = pickOpenWingSlot(sc.layers, visualCount, sc.actors);
        const ratio = findWordRatioInScene(sc, isRtl ? icon.titleAr : icon.titleEn);
        const startTime = computeSpeechAlignedStartTime(ratio, sc.durationSec, visualCount);
        const aiLayer: MotionGraphicLayer = {
          ...createDefaultMotionLayer('visual_asset_card', sc.durationSec, isRtl, true),
          title: isRtl ? icon.titleAr : icon.titleEn,
          subtitle: isRtl ? 'أيقونة متزامنة مع الكلام' : 'Speech-Synced Icon',
          x: slot.x,
          y: slot.y,
          scale: 0.85,
          accentColor: icon.accentColor || '#38BDF8',
          bgColor: 'rgba(15, 23, 42, 0.92)',
          startTime,
          endTime: Math.max(2, sc.durationSec),
          enterAnim: 'pop',
          zLayer: 2,
          assetId: icon.id,
          assetDomain: 'ai_generated',
          assetDataUrl: icon.dataUrl,
          assetIsPortrait: false,
        };
        updatedScenes[scIdx] = {
          ...sc,
          layers: [...sc.layers, aiLayer],
        };
        generatedCount += 1;
        addedCount += 1;
      }
    }
  } catch {
    // Keep local matches safely if AI endpoint fails
  }

  return {
    project: {
      ...project,
      scenes: updatedScenes,
    },
    addedCount,
    generatedCount,
  };
}

