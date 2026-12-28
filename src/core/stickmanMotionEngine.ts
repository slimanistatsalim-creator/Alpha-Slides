import JSZip from 'jszip';
import { drawStickmanBackdrop, getStickmanStyleSpec, isStickmanChannel } from './stickmanDirectorEngine';
import { composeProceduralMusicWav, encodeAudioBufferToWavBlob, type StoryMusicPresetId } from './storyMusicEngine';
import { convertVideoBlobToMp4, resolveVideoFileExtension, type VideoOutputFormat } from './videoExportClient';
import type { ImageElement, Slide, SlideDimensions } from './types';
import {
  createDefaultStageObject,
  drawCinematicFxLayer,
  drawSceneSettingLayer,
  drawStageObject,
  type CinematicFxKind,
  type SceneSettingId,
  type SceneStageObject,
  type StickmanOutfitId,
} from './stickmanSceneryEngine';
import {
  drawStickmanExpression,
  type StickmanActionPreset,
  type StickmanMood,
} from './stickmanEmotionEngine';
import {
  getCachedFigurePortraitDataUrl,
  getFamousFigureById,
  getFigureFallbackPortraitDataUrl,
  resolveFigureRealPortraitDataUrl,
} from './famousFiguresCatalog';
import { getVisualAssetById, renderVisualAssetDataUrl } from './visualAssetLibrary';
import {
  EXTRA_STUDIO_BACKGROUNDS,
  GHIBLI_2D_BACKGROUNDS,
  JOURNALIST_BACKGROUNDS,
  JOURNALIST_FORMAT_OPTIONS,
  LEGO_BACKGROUNDS,
  OPUS_BACKGROUNDS,
  PIXAR_2D_BACKGROUNDS,
  SONNET_STYLE_BACKGROUNDS,
  SONNET_STYLE_FORMAT_OPTIONS,
  STICKMAN_3D_BACKGROUNDS,
  STUDIO_MODES,
  drawExtraStudioBackdrop,
  drawLegoMinifigCharacter,
  drawStickman3DCharacter,
  drawStyled2DCharacter,
  isGhibliBackground,
  isJournalistBackground,
  isLegoBackground,
  isOpusBackground,
  isPixar2DBackground,
  isSonnetStyleBackground,
  isStickman3DBackground,
  type CharacterHairStyle,
  type GhibliBackgroundId,
  type JournalistBackgroundId,
  type JournalistFormatId,
  type JournalistFormatMeta,
  type LegoBackgroundId,
  type OpusBackgroundId,
  type Pixar2DBackgroundId,
  type SonnetStyleBackgroundId,
  type SonnetStyleFormatId,
  type SonnetStyleFormatMeta,
  type Stickman3DBackgroundId,
  type StudioRenderMode,
} from './studioArtEngines';
import {
  THREE_PHYSICS_PRESETS,
  computePhysicsElevationShadow,
  disposeThreeVideoCompositor,
  renderThreeVideoBackdropOverlay,
  resolveEffectiveThreePreset,
  simulatePhysicsBodies,
  type SceneThreeObject,
  type ThreePhysicsPresetId,
} from './threeVideoPhysicsEngine';

export {
  THREE_BUILDING_Z,
  THREE_GROUND_Y,
  THREE_OBJECT_ANIMATION_OPTIONS,
  THREE_OBJECT_CATALOG,
  THREE_OBJECT_CATEGORIES,
  THREE_OBJECT_PLACEMENT_LABELS,
  THREE_PHYSICS_PRESETS,
  THREE_ROAD_Z,
  THREE_TREE_Z,
  THREE_WATER_Y,
  buildThreeLibraryObject,
  buildThreeScenarioForScene,
  computePhysicsElevationShadow,
  createSceneThreeObject,
  disposeThreeObjectGroup,
  disposeThreeVideoCompositor,
  getAllowedAnimationsForKind,
  getPhysicalDefaultCoords,
  getThreeObjectMeta,
  inferThreeThemeFromText,
  recommendThreePresetForTheme,
  renderThreeVideoBackdropOverlay,
  resolveEffectiveThreePreset,
  simulatePhysicsBodies,
  suggestThreeObjectsForScene,
  validateThreeScenePlacement,
  type ElevationShadowMetrics,
  type PhysicsBodyState,
  type PhysicsWorldSnapshot,
  type SceneThreeObject,
  type ThreeObjectAnimationKind,
  type ThreeObjectCatalogItem,
  type ThreeObjectCategoryId,
  type ThreeObjectCategoryMeta,
  type ThreeObjectKind,
  type ThreeObjectPlacement,
  type ThreePhysicsPresetId,
  type ThreePhysicsPresetMeta,
  type ThreePlacementFix,
  type ThreeScenarioResult,
  type ThreeScenarioValidationResult,
  type ThreeThemeId,
} from './threeVideoPhysicsEngine';

export {
  EXTRA_STUDIO_BACKGROUNDS,
  GHIBLI_2D_BACKGROUNDS,
  GHIBLI_2D_BG_IDS,
  HAIR_COLOR_SWATCHES,
  HAIR_STYLE_OPTIONS,
  JOURNALIST_BACKGROUNDS,
  JOURNALIST_BG_IDS,
  JOURNALIST_FORMAT_OPTIONS,
  LEGO_BACKGROUNDS,
  LEGO_BG_IDS,
  OPUS_BACKGROUNDS,
  OPUS_BG_IDS,
  PIXAR_2D_BACKGROUNDS,
  PIXAR_2D_BG_IDS,
  SKIN_TONE_SWATCHES,
  SONNET_STYLE_BACKGROUNDS,
  SONNET_STYLE_BG_IDS,
  SONNET_STYLE_FORMAT_OPTIONS,
  STICKMAN_3D_BACKGROUNDS,
  STICKMAN_3D_BG_IDS,
  EYE_COLOR_SWATCHES,
  STUDIO_MODES,
  isGhibliBackground,
  isJournalistBackground,
  isLegoBackground,
  isOpusBackground,
  isPixar2DBackground,
  isSonnetStyleBackground,
  isStickman3DBackground,
  resolveCharacterLook,
  type CharacterHairStyle,
  type ExtraBackgroundMeta,
  type GhibliBackgroundId,
  type JournalistBackgroundId,
  type JournalistFormatId,
  type JournalistFormatMeta,
  type LegoBackgroundId,
  type OpusBackgroundId,
  type Pixar2DBackgroundId,
  type SonnetStyleBackgroundId,
  type SonnetStyleFormatId,
  type SonnetStyleFormatMeta,
  type Stickman3DBackgroundId,
  type StudioExtraBackgroundId,
  type StudioModeMeta,
  type StudioRenderMode,
} from './studioArtEngines';

export {
  ACTION_CATEGORIES,
  ACTION_PRESETS,
  MOOD_OPTIONS,
  VALID_ACTION_SET,
  VALID_MOOD_SET,
  drawStickmanExpression,
  inferActionFromText,
  inferMoodFromText,
  resolveStoryMatchedAction,
  resolveStoryMatchedMood,
  type StickmanActionCategory,
  type StickmanActionMeta,
  type StickmanActionPreset,
  type StickmanMood,
  type StickmanMoodMeta,
} from './stickmanEmotionEngine';
export {
  ARABIC_DIALECTS,
  ARABIC_DIALECT_GROUPS,
  RHETORIC_LEVEL_OPTIONS,
  VALID_ARABIC_DIALECT_IDS,
  VALID_RHETORIC_LEVEL_IDS,
  VALID_VOICE_EMOTION_IDS,
  VOICE_EMOTION_OPTIONS,
  describeSceneSituation,
  getArabicDialectMeta,
  getEdgeProsodyForEmotion,
  getRhetoricLevelMeta,
  getVoiceEmotionMeta,
  mapMoodAndActionToVoiceEmotion,
  prepareSpokenTextForTts,
  type ArabicDialectGroup,
  type ArabicDialectId,
  type ArabicDialectMeta,
  type RhetoricLevelId,
  type RhetoricLevelMeta,
  type VoiceEmotionId,
  type VoiceEmotionMeta,
} from './arabicDialects';
import type { ArabicDialectId, RhetoricLevelId, VoiceEmotionId } from './arabicDialects';

export {
  BUILDING_OBJECT_KINDS,
  CINEMATIC_FX_OPTIONS,
  OUTFIT_OPTIONS,
  SCENE_SETTING_OPTIONS,
  STAGE_OBJECT_CATALOG,
  STAGE_OBJECT_CATEGORIES,
  VALID_OUTFITS,
  VEHICLE_OBJECT_KINDS,
  createDefaultStageObject,
  getDefaultObjectsForSetting,
  inferAnimalFromText,
  inferOutfitFromText,
  inferSettingFromText,
  inferVehicleFromText,
  type CinematicFxKind,
  type SceneSettingId,
  type SceneStageObject,
  type StageObjectAnim,
  type StageObjectCategory,
  type StageObjectKind,
  type StickmanOutfitId,
} from './stickmanSceneryEngine';

export type StickmanAspectRatio = '16:9' | '9:16' | '1:1' | '4:3';

export type StickmanBackgroundId =
  | 'stick_b1_minimal'
  | 'stick_b2_handdrawn'
  | 'stick_b3_retrotv'
  | 'stick_b4_thriller'
  | 'stick_b5_presenter'
  | 'stick_b9_whiteboard'
  | Pixar2DBackgroundId
  | GhibliBackgroundId
  | OpusBackgroundId
  | Stickman3DBackgroundId
  | LegoBackgroundId
  | JournalistBackgroundId
  | SonnetStyleBackgroundId
  | 'transparent'
  | 'chroma_green'
  | 'chroma_blue'
  | 'solid_white'
  | 'solid_dark'
  | 'grid_blueprint'
  | 'spotlight_noir'
  | 'warm_studio'
  | 'sky_horizon'
  | 'neon_stage';

// StickmanActionPreset & StickmanMood are imported and re-exported from './stickmanEmotionEngine'

export type StickmanProp =
  | 'none'
  | 'tie'
  | 'hat'
  | 'cap'
  | 'glasses'
  | 'crown'
  | 'cape'
  | 'backpack'
  | 'laptop'
  | 'phone'
  | 'briefcase'
  | 'megaphone'
  | 'sword'
  | 'wand'
  | 'coffee'
  | 'lightbulb'
  | 'pointer_stick'
  | 'shield'
  | 'microphone';

export type ActorEnterAnim =
  | 'none'
  | 'fade'
  | 'pop'
  | 'slide_left'
  | 'slide_right'
  | 'drop'
  | 'draw_on';

export interface StickmanJointOffsets {
  headTilt?: number;
  torsoLean?: number;
  lShoulder?: number;
  lElbow?: number;
  rShoulder?: number;
  rElbow?: number;
  lHip?: number;
  lKnee?: number;
  rHip?: number;
  rKnee?: number;
  bobOffset?: number;
}

export interface StickmanActor {
  id: string;
  characterId?: string;
  name: string;
  x: number; // 0..1 normalized horizontal position
  y: number; // 0..1 normalized feet Y position
  scale: number; // 0.35..2.8
  flipX: boolean;
  strokeColor: string;
  accentColor: string;
  headFill?: string;
  strokeWidth: number;
  action: StickmanActionPreset;
  mood: StickmanMood;
  speaking: boolean;
  blinkEnabled: boolean;
  prop: StickmanProp;
  outfit?: StickmanOutfitId;
  hairStyle?: CharacterHairStyle;
  hairColor?: string;
  skinTone?: string;
  eyeColor?: string;
  topColor?: string;
  bottomColor?: string;
  shoeColor?: string;
  enterDelay: number; // sec
  enterAnim: ActorEnterAnim;
  speed: number; // 0.4..2.5
  showShadow: boolean;
  showLabel?: boolean;
  joints?: StickmanJointOffsets;
}

export type MotionGraphicKind =
  | 'kinetic_title'
  | 'subtitle_bar'
  | 'lower_third'
  | 'speech_bubble'
  | 'callout_arrow'
  | 'stat_counter'
  | 'progress_ring'
  | 'shape_burst'
  | 'speed_lines'
  | 'floating_card'
  | 'particles'
  | 'check_list'
  | 'vs_badge'
  | 'warning_banner'
  | 'opus_terminal_code'
  | 'opus_architecture_flow'
  | 'opus_chart_bars'
  | 'opus_bento_cards'
  | 'opus_math_curve'
  | 'opus_timeline_steps'
  | 'opus_comparison_split'
  | 'opus_metric_hero'
  | 'news_live_bug'
  | 'news_ticker_bar'
  | 'visual_asset_card'
  | 'collage_cutout_card'
  | 'doodle_sketch_note'
  | 'comic_action_burst'
  | 'kinetic_word_slam'
  | 'action_3d_hook_banner';

export type MotionEnterAnim =
  | 'fade'
  | 'pop'
  | 'slide_up'
  | 'slide_side'
  | 'typewriter'
  | 'draw_on'
  | 'bounce';

export type ParticleStyle = 'confetti' | 'sparks' | 'snow' | 'dust' | 'bokeh' | 'leaves' | 'hearts' | 'bubbles';

export interface MotionGraphicLayer {
  id: string;
  kind: MotionGraphicKind;
  title: string;
  subtitle?: string;
  items?: string[];
  x: number; // 0..1
  y: number; // 0..1
  width?: number; // 0..1 fraction of frame width
  scale: number;
  color: string;
  accentColor: string;
  bgColor?: string;
  fontSize: number;
  startTime: number; // sec relative to scene start
  endTime: number; // sec relative to scene start
  enterAnim: MotionEnterAnim;
  enterDuration: number; // sec
  rotation: number; // deg
  opacity: number; // 0..1
  particleStyle?: ParticleStyle;
  arrowTargetX?: number; // 0..1
  arrowTargetY?: number; // 0..1
  numericValue?: number;
  numericPrefix?: string;
  numericSuffix?: string;
  percent?: number; // 0..100
  /** Depth stacking tier (0=ambient backdrop, 1=base board, 2=elevated card, 3=foreground callout/HUD) */
  zLayer?: number;
  /** Shadow intensity 0..1 for multi-layer depth separation */
  shadowDepth?: number;
  /** Linked domain asset ID (vegetables, fruits, anatomy, tools, flags, places, vehicles, etc.) */
  assetId?: string;
  /** Visual asset domain ID */
  assetDomain?: string;
  /** Pre-rendered CORS-safe data:image/svg+xml or base64 Data URL */
  assetDataUrl?: string;
  /** Fallback CORS-safe Data URL shown immediately while real portrait resolves */
  assetFallbackDataUrl?: string;
  /** Linked famous figure ID from 2,000+ scientists & celebrities library */
  assetFigureId?: string;
  /** Renders circular portrait medallion rim when true */
  assetIsPortrait?: boolean;
}

export type CameraMotionKind =
  | 'static'
  | 'zoom_in'
  | 'zoom_out'
  | 'pan_ltr'
  | 'pan_rtl'
  | 'dramatic_push'
  | 'handheld_drift'
  | 'shake_impact';

export type SceneTransitionKind =
  | 'cut'
  | 'fade'
  | 'wipe_ltr'
  | 'wipe_rtl'
  | 'slide_up'
  | 'zoom_blur'
  | 'iris_circle'
  | 'flash_white';

export type VoiceSpeakerMode = 'single' | 'dual' | 'multi';

export type SpeakerRoleKey = 'A' | 'B' | 'C' | 'D';

export interface ProjectSpeakerProfile {
  role: SpeakerRoleKey;
  name: string;
  voice: string;
}

export interface SceneDialogueTurn {
  id: string;
  speakerRole: SpeakerRoleKey;
  speakerName: string;
  voice?: string;
  emotion?: VoiceEmotionId;
  text: string;
}

export interface StickmanMotionScene {
  id: string;
  title: string;
  durationSec: number;
  backgroundId: StickmanBackgroundId;
  studioMode?: StudioRenderMode;
  customBgColor?: string;
  customAccent?: string;
  customBgImageUrl?: string;
  camera: CameraMotionKind;
  cameraStrength: number; // 0..1
  transition: SceneTransitionKind;
  showGroundLine: boolean;
  groundY: number; // 0..1
  showVignette: boolean;
  whiteboardDrawDuration: number; // sec
  actors: StickmanActor[];
  layers: MotionGraphicLayer[];
  notes: string;
  turns?: SceneDialogueTurn[];
  setting?: SceneSettingId;
  cinematicFx?: CinematicFxKind;
  stageObjects?: SceneStageObject[];
  threeObjects?: SceneThreeObject[];
  threePreset?: ThreePhysicsPresetId;
  threeIntensity?: number; // 0..1
  voiceStartSec?: number;
  voiceDurationSec?: number;
  sceneIcons?: string[];
  keyConcept?: string;
}

export interface StickmanCharacterProfile {
  id: string;
  name: string;
  role?: string;
  accentColor: string;
  strokeColor?: string;
  headFill?: string;
  strokeWidth: number;
  scale: number;
  prop: StickmanProp;
  outfit?: StickmanOutfitId;
  hairStyle?: CharacterHairStyle;
  hairColor?: string;
  skinTone?: string;
  eyeColor?: string;
  topColor?: string;
  bottomColor?: string;
  shoeColor?: string;
}

export interface StickmanVisualStyleLock {
  lockEnabled: boolean;
  primaryBackgroundId: StickmanBackgroundId;
  strokeColor: string;
  accentColor: string;
  strokeWidth: number;
  showVignette: boolean;
  showGroundLine: boolean;
  defaultTransition: SceneTransitionKind;
  labelAr?: string;
  labelEn?: string;
}

export interface SceneVoiceTiming {
  id: string;
  startSec: number;
  audioDurationSec: number;
  sceneDurationSec: number;
}

export interface StickmanMotionProject {
  id: string;
  title: string;
  studioMode?: StudioRenderMode;
  journalistFormat?: JournalistFormatId;
  sonnetStyleFormat?: SonnetStyleFormatId;
  aspectRatio: StickmanAspectRatio;
  fps: 24 | 30;
  bgAudioPresetId: 'none' | StoryMusicPresetId;
  bgAudioVolume: number; // 0..1
  language?: 'ar' | 'en' | 'fr';
  arabicDialect?: ArabicDialectId;
  voiceEmotion?: VoiceEmotionId;
  rhetoricLevel?: RhetoricLevelId;
  voiceName?: string;
  voiceSpeakerMode?: VoiceSpeakerMode;
  speakers?: ProjectSpeakerProfile[];
  voiceVolume?: number; // 0..1.5
  targetDurationSec?: number;
  enable3DPhysics?: boolean;
  cast?: StickmanCharacterProfile[];
  visualStyle?: StickmanVisualStyleLock;
  scenes: StickmanMotionScene[];
  updatedAt: string;
}

export function hasArabicText(text?: string): boolean {
  return Boolean(text && /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(text));
}

export function scaleProjectScenesToDuration(
  project: StickmanMotionProject,
  targetTotalSec: number
): StickmanMotionProject {
  const currentTotal = project.scenes.reduce((sum, s) => sum + Math.max(0.5, s.durationSec), 0);
  if (currentTotal <= 0 || targetTotalSec <= 0 || !project.scenes.length) return project;
  const clampedTarget = Math.max(project.scenes.length * 1.8, Math.min(300, targetTotalSec));
  const ratio = clampedTarget / currentTotal;
  return {
    ...project,
    scenes: project.scenes.map((sc) => {
      const nextDur = Math.max(1.8, Math.round(sc.durationSec * ratio * 10) / 10);
      return {
        ...sc,
        durationSec: nextDur,
        layers: sc.layers.map((l) => ({
          ...l,
          startTime: Math.min(nextDur - 0.3, Math.round(l.startTime * ratio * 10) / 10),
          endTime: Math.min(nextDur, Math.max(0.5, Math.round((l.endTime >= sc.durationSec - 0.25 ? nextDur : l.endTime * ratio) * 10) / 10)),
        })),
      };
    }),
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Aligns every scene's exact duration and layer timing to measured per-scene TTS WAV durations
 * so video transitions, motion layers, and subtitles stay locked to the narrator's voice.
 */
export function syncProjectToSceneTimings(
  project: StickmanMotionProject,
  timings: SceneVoiceTiming[]
): StickmanMotionProject {
  if (!timings.length || !project.scenes.length) return project;
  const byId = new Map(timings.map((t) => [t.id, t]));
  return {
    ...project,
    scenes: project.scenes.map((sc, idx) => {
      const match = byId.get(sc.id) || timings[idx];
      if (!match) return sc;
      const oldDur = Math.max(0.5, sc.durationSec);
      const nextDur = Math.max(1.8, Number(match.sceneDurationSec.toFixed(2)));
      const ratio = nextDur / oldDur;
      return {
        ...sc,
        durationSec: nextDur,
        voiceStartSec: Number(match.startSec.toFixed(3)),
        voiceDurationSec: Number(match.audioDurationSec.toFixed(3)),
        layers: sc.layers.map((l) => {
          const isFullSpan = l.endTime >= oldDur - 0.3;
          const nextStart =
            l.kind === 'subtitle_bar'
              ? 0.08
              : Math.min(Math.max(0, nextDur - 0.6), Number((l.startTime * ratio).toFixed(2)));
          const nextEnd =
            isFullSpan || l.kind === 'subtitle_bar' || l.kind === 'particles' || l.kind === 'speed_lines'
              ? nextDur
              : Math.min(nextDur, Math.max(nextStart + 0.5, Number((l.endTime * ratio).toFixed(2))));
          return {
            ...l,
            startTime: nextStart,
            endTime: nextEnd,
          };
        }),
      };
    }),
    updatedAt: new Date().toISOString(),
  };
}

const WEARABLE_SIGNATURE_PROPS = new Set<StickmanProp>([
  'tie',
  'hat',
  'cap',
  'glasses',
  'crown',
  'cape',
  'backpack',
]);

/**
 * Enforces canonical cast identity (name, accent color, stroke, scale, and wearable outfit prop)
 * across every scene so recurring characters never morph or change identity mid-story.
 */
export function applyCastConsistencyLock(project: StickmanMotionProject): StickmanMotionProject {
  if (!project.cast || project.cast.length === 0) return project;
  const byId = new Map(project.cast.map((c) => [c.id, c]));
  const byName = new Map(project.cast.map((c) => [c.name.trim().toLowerCase(), c]));
  const isVertical = project.aspectRatio === '9:16';

  return {
    ...project,
    scenes: project.scenes.map((sc) => ({
      ...sc,
      actors: sc.actors.map((actor, idx) => {
        const canonical =
          (actor.characterId && byId.get(actor.characterId)) ||
          byName.get(actor.name.trim().toLowerCase()) ||
          project.cast?.[idx];
        if (!canonical) return actor;
        const baseScale = isVertical ? 1.0 : sc.actors.length === 2 ? 1.02 : 1.1;
        const lockedScale = Number((baseScale * Math.min(1.25, Math.max(0.85, canonical.scale || 1))).toFixed(2));
        const keepProp = WEARABLE_SIGNATURE_PROPS.has(canonical.prop)
          ? canonical.prop
          : actor.prop === 'none'
            ? canonical.prop
            : actor.prop;
        return {
          ...actor,
          characterId: canonical.id,
          name: canonical.name,
          accentColor: canonical.accentColor,
          strokeColor: canonical.strokeColor || actor.strokeColor,
          headFill: canonical.headFill ?? actor.headFill,
          strokeWidth: canonical.strokeWidth || actor.strokeWidth,
          scale: lockedScale,
          prop: keepProp,
          outfit: canonical.outfit ?? actor.outfit ?? 'none',
          hairStyle: canonical.hairStyle ?? actor.hairStyle,
          hairColor: canonical.hairColor ?? actor.hairColor,
          skinTone: canonical.skinTone ?? actor.skinTone,
          eyeColor: canonical.eyeColor ?? actor.eyeColor,
          topColor: canonical.topColor ?? actor.topColor,
          bottomColor: canonical.bottomColor ?? actor.bottomColor,
          shoeColor: canonical.shoeColor ?? actor.shoeColor,
        };
      }),
    })),
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Enforces one cohesive visual style (background, ink/stroke, accent, vignette, ground line, transition)
 * from the opening frame to the final frame of the video.
 */
export function applyStyleLockToProject(
  project: StickmanMotionProject,
  override?: Partial<StickmanVisualStyleLock>
): StickmanMotionProject {
  const firstBg = override?.primaryBackgroundId || project.visualStyle?.primaryBackgroundId || project.scenes[0]?.backgroundId || 'stick_b1_minimal';
  const meta = getBackgroundMeta(firstBg);
  const style: StickmanVisualStyleLock = {
    lockEnabled: true,
    primaryBackgroundId: firstBg,
    strokeColor: override?.strokeColor || project.visualStyle?.strokeColor || meta.defaultStroke,
    accentColor: override?.accentColor || project.visualStyle?.accentColor || meta.defaultAccent,
    strokeWidth: override?.strokeWidth || project.visualStyle?.strokeWidth || 4.2,
    showVignette: override?.showVignette ?? project.visualStyle?.showVignette ?? meta.isDark,
    showGroundLine:
      override?.showGroundLine ??
      project.visualStyle?.showGroundLine ??
      (firstBg !== 'transparent' &&
        firstBg !== 'chroma_green' &&
        firstBg !== 'chroma_blue' &&
        !isPixar2DBackground(firstBg) &&
        !isGhibliBackground(firstBg) &&
        !isOpusBackground(firstBg) &&
        !isStickman3DBackground(firstBg) &&
        !isLegoBackground(firstBg) &&
        !isJournalistBackground(firstBg) &&
        !isSonnetStyleBackground(firstBg)),
    defaultTransition: override?.defaultTransition || project.visualStyle?.defaultTransition || 'fade',
    labelAr: override?.labelAr || project.visualStyle?.labelAr || meta.labelAr,
    labelEn: override?.labelEn || project.visualStyle?.labelEn || meta.labelEn,
  };

  return {
    ...project,
    visualStyle: style,
    scenes: project.scenes.map((sc, idx) => ({
      ...sc,
      backgroundId: style.primaryBackgroundId,
      showVignette: style.showVignette,
      showGroundLine: style.showGroundLine,
      transition: idx === 0 ? 'cut' : style.defaultTransition,
      actors: sc.actors.map((a) => ({
        ...a,
        strokeColor: style.strokeColor,
        strokeWidth: style.strokeWidth,
      })),
      layers: sc.layers.map((l) => {
        if (l.kind === 'kinetic_title' || l.kind === 'progress_ring') {
          return { ...l, color: style.strokeColor, accentColor: style.accentColor };
        }
        if (l.kind === 'subtitle_bar' || l.kind === 'speech_bubble' || l.kind === 'lower_third' || l.kind === 'speed_lines') {
          return { ...l, accentColor: style.accentColor };
        }
        return l;
      }),
    })),
    updatedAt: new Date().toISOString(),
  };
}

export interface StickmanJointPose {
  head: { x: number; y: number; r: number; tilt: number };
  neck: { x: number; y: number };
  shoulder: { x: number; y: number };
  hip: { x: number; y: number };
  lElbow: { x: number; y: number };
  lHand: { x: number; y: number };
  rElbow: { x: number; y: number };
  rHand: { x: number; y: number };
  lKnee: { x: number; y: number };
  lFoot: { x: number; y: number };
  rKnee: { x: number; y: number };
  rFoot: { x: number; y: number };
  dir: number;
  bobY: number;
}

export interface StickmanBackgroundMeta {
  id: StickmanBackgroundId;
  labelAr: string;
  labelEn: string;
  isDark: boolean;
  swatch: string;
  defaultStroke: string;
  defaultAccent: string;
  category: 'director' | 'stickman_3d' | 'pixar_2d' | 'ghibli_2d' | 'lego_3d' | 'opus_motion' | 'journalist' | 'sonnet_styles' | 'keying' | 'studio';
}

export const STICKMAN_MOTION_STORAGE_KEY = 'alpha_stickman_motion_studio_v1';

export const ASPECT_RATIO_DIMENSIONS: Record<StickmanAspectRatio, { w: number; h: number; label: string; hdW: number; hdH: number }> = {
  '16:9': { w: 1280, h: 720, hdW: 1920, hdH: 1080, label: '16:9 YouTube' },
  '9:16': { w: 720, h: 1280, hdW: 1080, hdH: 1920, label: '9:16 Reels' },
  '1:1': { w: 960, h: 960, hdW: 1080, hdH: 1080, label: '1:1 Square' },
  '4:3': { w: 1024, h: 768, hdW: 1440, hdH: 1080, label: '4:3 Classic' },
};

export const STICKMAN_BACKGROUNDS: StickmanBackgroundMeta[] = [
  ...EXTRA_STUDIO_BACKGROUNDS.map((b) => ({
    id: b.id,
    labelAr: b.labelAr,
    labelEn: b.labelEn,
    isDark: b.isDark,
    swatch: b.swatch,
    defaultStroke: b.defaultStroke,
    defaultAccent: b.defaultAccent,
    category: b.studioMode,
  })),
  { id: 'stick_b1_minimal', labelAr: 'B1 · ورق أبيض نظيف', labelEn: 'B1 · Minimal Paper', isDark: false, swatch: '#FCFCFA', defaultStroke: '#141413', defaultAccent: '#2563EB', category: 'director' },
  { id: 'stick_b2_handdrawn', labelAr: 'B2 · دفتر دافئ', labelEn: 'B2 · Sketchbook', isDark: false, swatch: '#FEF9EF', defaultStroke: '#1E293B', defaultAccent: '#EA580C', category: 'director' },
  { id: 'stick_b3_retrotv', labelAr: 'B3 · تلفاز ريترو CRT', labelEn: 'B3 · Retro CRT', isDark: true, swatch: '#0B1214', defaultStroke: '#E6FFF8', defaultAccent: '#34F5B5', category: 'director' },
  { id: 'stick_b4_thriller', labelAr: 'B4 · تشويق درامي', labelEn: 'B4 · Thriller Spot', isDark: true, swatch: '#0A0A0D', defaultStroke: '#F8FAFC', defaultAccent: '#EF4444', category: 'director' },
  { id: 'stick_b5_presenter', labelAr: 'B5 · استوديو المقدّم', labelEn: 'B5 · Presenter Stage', isDark: false, swatch: '#F8FAFC', defaultStroke: '#0F172A', defaultAccent: '#0D9488', category: 'director' },
  { id: 'stick_b9_whiteboard', labelAr: 'B9 · سبورة بيضاء رسم حي', labelEn: 'B9 · Whiteboard Draw', isDark: false, swatch: '#FFFFFF', defaultStroke: '#0F172A', defaultAccent: '#2563EB', category: 'director' },
  { id: 'transparent', labelAr: 'خلفية شفافة (PNG Cutout)', labelEn: 'Transparent (Alpha)', isDark: false, swatch: 'checker', defaultStroke: '#0F172A', defaultAccent: '#2563EB', category: 'keying' },
  { id: 'chroma_green', labelAr: 'كروما خضراء (Chroma Key)', labelEn: 'Chroma Green', isDark: false, swatch: '#00B140', defaultStroke: '#FFFFFF', defaultAccent: '#FACC15', category: 'keying' },
  { id: 'chroma_blue', labelAr: 'كروما زرقاء', labelEn: 'Chroma Blue', isDark: true, swatch: '#0047AB', defaultStroke: '#FFFFFF', defaultAccent: '#38BDF8', category: 'keying' },
  { id: 'solid_white', labelAr: 'أبيض صافي', labelEn: 'Pure White', isDark: false, swatch: '#FFFFFF', defaultStroke: '#111827', defaultAccent: '#2563EB', category: 'studio' },
  { id: 'solid_dark', labelAr: 'داكن صافي', labelEn: 'Studio Dark', isDark: true, swatch: '#0F172A', defaultStroke: '#F8FAFC', defaultAccent: '#38BDF8', category: 'studio' },
  { id: 'grid_blueprint', labelAr: 'مخطط هندسي أزرق', labelEn: 'Blueprint Grid', isDark: true, swatch: '#0B2545', defaultStroke: '#E0F2FE', defaultAccent: '#38BDF8', category: 'studio' },
  { id: 'spotlight_noir', labelAr: 'مسرح إضاءة نوار', labelEn: 'Spotlight Noir', isDark: true, swatch: '#111115', defaultStroke: '#F8FAFC', defaultAccent: '#F59E0B', category: 'studio' },
  { id: 'warm_studio', labelAr: 'استوديو سينمائي دافئ', labelEn: 'Warm Studio', isDark: false, swatch: '#F6EEE3', defaultStroke: '#292524', defaultAccent: '#D97706', category: 'studio' },
  { id: 'sky_horizon', labelAr: 'سماء وأفق مفتوح', labelEn: 'Sky Horizon', isDark: false, swatch: '#CBE7FF', defaultStroke: '#0F172A', defaultAccent: '#F97316', category: 'studio' },
  { id: 'neon_stage', labelAr: 'مسرح نيون مستقبلي', labelEn: 'Neon Stage', isDark: true, swatch: '#0C0A1D', defaultStroke: '#F8FAFC', defaultAccent: '#22D3EE', category: 'studio' },
];

// ACTION_PRESETS & MOOD_OPTIONS are re-exported from './stickmanEmotionEngine'

export const PROP_OPTIONS: Array<{ id: StickmanProp; labelAr: string; labelEn: string }> = [
  { id: 'none', labelAr: 'بدون', labelEn: 'None' },
  { id: 'tie', labelAr: 'ربطة عنق', labelEn: 'Tie' },
  { id: 'hat', labelAr: 'قبعة رسمية', labelEn: 'Top Hat' },
  { id: 'cap', labelAr: 'كاب', labelEn: 'Cap' },
  { id: 'glasses', labelAr: 'نظارات', labelEn: 'Glasses' },
  { id: 'crown', labelAr: 'تاج', labelEn: 'Crown' },
  { id: 'cape', labelAr: 'عباءة بطل', labelEn: 'Cape' },
  { id: 'backpack', labelAr: 'حقيبة ظهر', labelEn: 'Backpack' },
  { id: 'briefcase', labelAr: 'حقيبة عمل', labelEn: 'Briefcase' },
  { id: 'laptop', labelAr: 'لابتوب', labelEn: 'Laptop' },
  { id: 'phone', labelAr: 'هاتف', labelEn: 'Phone' },
  { id: 'megaphone', labelAr: 'مكبر صوت', labelEn: 'Megaphone' },
  { id: 'microphone', labelAr: 'ميكروفون', labelEn: 'Mic' },
  { id: 'pointer_stick', labelAr: 'عصا شرح', labelEn: 'Pointer' },
  { id: 'lightbulb', labelAr: 'فكرة / مصباح', labelEn: 'Idea Bulb' },
  { id: 'coffee', labelAr: 'كوب قهوة', labelEn: 'Coffee' },
  { id: 'sword', labelAr: 'سيف', labelEn: 'Sword' },
  { id: 'shield', labelAr: 'درع', labelEn: 'Shield' },
  { id: 'wand', labelAr: 'عصا سحرية', labelEn: 'Wand' },
];

export const MOTION_LAYER_CATALOG: Array<{ kind: MotionGraphicKind; labelAr: string; labelEn: string; defaultTitleAr: string; defaultTitleEn: string }> = [
  { kind: 'kinetic_title', labelAr: 'عنوان متحرك', labelEn: 'Kinetic Title', defaultTitleAr: 'فكرة المشهد', defaultTitleEn: 'SCENE TITLE' },
  { kind: 'subtitle_bar', labelAr: 'ترجمة سفلية', labelEn: 'Subtitle Bar', defaultTitleAr: 'هنا يظهر النص المرافق للقطة بشكل سينمائي واضح', defaultTitleEn: 'Crisp caption bar synchronized with your shot.' },
  { kind: 'lower_third', labelAr: 'بطاقة تعريف (Lower Third)', labelEn: 'Lower Third', defaultTitleAr: 'الراوي', defaultTitleEn: 'Alex Carter' },
  { kind: 'speech_bubble', labelAr: 'فقاعة حوار', labelEn: 'Speech Bubble', defaultTitleAr: 'شاهد كيف تعمل!', defaultTitleEn: 'Watch how this works!' },
  { kind: 'callout_arrow', labelAr: 'سهم توضيحي', labelEn: 'Callout Arrow', defaultTitleAr: 'نقطة مهمة', defaultTitleEn: 'Key Detail' },
  { kind: 'stat_counter', labelAr: 'عدّاد رقمي', labelEn: 'Stat Counter', defaultTitleAr: 'معدل النجاح', defaultTitleEn: 'Growth Rate' },
  { kind: 'progress_ring', labelAr: 'حلقة نسبة', labelEn: 'Progress Ring', defaultTitleAr: 'الإنجاز', defaultTitleEn: 'Complete' },
  { kind: 'floating_card', labelAr: 'بطاقة عائِمة', labelEn: 'Floating Card', defaultTitleAr: 'ملخص سريع', defaultTitleEn: 'Quick Summary' },
  { kind: 'check_list', labelAr: 'قائمة نقاط متحركة', labelEn: 'Animated List', defaultTitleAr: 'الخطوات الأساسية', defaultTitleEn: 'Action Steps' },
  { kind: 'vs_badge', labelAr: 'شارة مقارنة VS', labelEn: 'VS Badge', defaultTitleAr: 'VS', defaultTitleEn: 'VS' },
  { kind: 'warning_banner', labelAr: 'شريط تحذير', labelEn: 'Warning Banner', defaultTitleAr: 'تنبيه مهم', defaultTitleEn: 'WATCH OUT' },
  { kind: 'shape_burst', labelAr: 'انفجار أشكال', labelEn: 'Shape Burst', defaultTitleAr: 'بوم!', defaultTitleEn: 'BOOM!' },
  { kind: 'speed_lines', labelAr: 'خطوط سرعة أنمي', labelEn: 'Speed Lines', defaultTitleAr: '', defaultTitleEn: '' },
  { kind: 'particles', labelAr: 'جزيئات متحركة', labelEn: 'Particles', defaultTitleAr: '', defaultTitleEn: '' },
  { kind: 'opus_terminal_code', labelAr: 'أوبوس · شاشة كود متحركة', labelEn: 'Opus · Live Code Terminal', defaultTitleAr: 'agent-pipeline.ts', defaultTitleEn: 'agent-pipeline.ts' },
  { kind: 'opus_architecture_flow', labelAr: 'أوبوس · مخطط معماري مترابط', labelEn: 'Opus · Node Architecture Flow', defaultTitleAr: 'تدفق المعالجة الذكية', defaultTitleEn: 'Reasoning Pipeline' },
  { kind: 'opus_chart_bars', labelAr: 'أوبوس · أعمدة بيانات متحركة', labelEn: 'Opus · Animated Bar Chart', defaultTitleAr: 'مقارنة الأداء والدقة', defaultTitleEn: 'Benchmark Comparison' },
  { kind: 'opus_bento_cards', labelAr: 'أوبوس · شبكة بطاقات Bento', labelEn: 'Opus · Modular Bento Grid', defaultTitleAr: 'الركائز الأربع', defaultTitleEn: 'Core Architecture' },
  { kind: 'opus_math_curve', labelAr: 'أوبوس · منحنى رياضي تفاعلي', labelEn: 'Opus · 3B1B Math Plot', defaultTitleAr: 'f(x) = e^{-x²/2} · sin(ωx)', defaultTitleEn: 'f(x) = e^{-x²/2} · sin(ωx)' },
  { kind: 'opus_timeline_steps', labelAr: 'أوبوس · خط زمني متسلسل', labelEn: 'Opus · Sequential Roadmap', defaultTitleAr: 'مراحل التنفيذ', defaultTitleEn: 'Execution Steps' },
  { kind: 'opus_comparison_split', labelAr: 'أوبوس · مقارنة لوحين قبل/بعد', labelEn: 'Opus · Before / After Split', defaultTitleAr: 'التحول المعماري', defaultTitleEn: 'Paradigm Shift' },
  { kind: 'opus_metric_hero', labelAr: 'أوبوس · رقم رئيسي ومدار هندسي', labelEn: 'Opus · Hero Metric Orb', defaultTitleAr: 'تسريع الاستجابة', defaultTitleEn: 'Latency Reduction' },
  { kind: 'news_live_bug', labelAr: 'شارة بث مباشر / عاجل', labelEn: 'Broadcast LIVE / Breaking Bug', defaultTitleAr: 'مباشر', defaultTitleEn: 'LIVE' },
  { kind: 'news_ticker_bar', labelAr: 'شريط أخبار عاجلة متحرك', labelEn: 'News Ticker Bar', defaultTitleAr: 'تغطية خاصة ومستمرة لآخر التطورات الميدانية والرسمية', defaultTitleEn: 'LIVE COVERAGE: Developing updates from our news desk and field correspondents.' },
  { kind: 'visual_asset_card', labelAr: 'بطاقة أيقونة / شخصية', labelEn: 'Icon / Figure Card', defaultTitleAr: 'عنصر مرئي', defaultTitleEn: 'Visual Item' },
  { kind: 'collage_cutout_card', labelAr: 'كولاج · قصاصة ورقية ولاصق أرشيف', labelEn: 'Collage · Archival Cutout Card', defaultTitleAr: 'قصاصة وثائقية', defaultTitleEn: 'Archival Evidence' },
  { kind: 'doodle_sketch_note', labelAr: 'دودل · رسم وملاحظة بقلم التخطيط', labelEn: 'Doodle · Sketchbook Note', defaultTitleAr: 'شرح القاعدة الأساسية', defaultTitleEn: 'Core Principle' },
  { kind: 'comic_action_burst', labelAr: 'كوميكس · فقاعة وانفجار قصصي', labelEn: 'Comics · Action SFX Burst', defaultTitleAr: 'انفجار الحدث!', defaultTitleEn: 'PLOT TWIST!' },
  { kind: 'kinetic_word_slam', labelAr: 'تايبوجرافي · نصوص إيقاعية متحركة', labelEn: 'Kinetic · Beat-Synced Words', defaultTitleAr: 'فكرة تغير قواعد اللعبة', defaultTitleEn: 'WORDS IN MOTION' },
  { kind: 'action_3d_hook_banner', labelAr: 'افتتاحية 3D · لافتة هوك أول 5 ثوانٍ', labelEn: '3D Action · 5-Second Hook Banner', defaultTitleAr: 'لا ترمش في أول 5 ثوانٍ!', defaultTitleEn: 'FIRST 5 SECONDS HOOK!' },
];

export const CAMERA_OPTIONS: Array<{ id: CameraMotionKind; labelAr: string; labelEn: string }> = [
  { id: 'static', labelAr: 'ثابت', labelEn: 'Static' },
  { id: 'zoom_in', labelAr: 'تقريب سينمائي', labelEn: 'Zoom In' },
  { id: 'zoom_out', labelAr: 'تبعيد كاشف', labelEn: 'Zoom Out' },
  { id: 'pan_ltr', labelAr: 'تحريك يسار←يمين', labelEn: 'Pan L→R' },
  { id: 'pan_rtl', labelAr: 'تحريك يمين←يسار', labelEn: 'Pan R→L' },
  { id: 'dramatic_push', labelAr: 'دفع درامي', labelEn: 'Dramatic Push' },
  { id: 'handheld_drift', labelAr: 'كاميرا محمولة', labelEn: 'Handheld' },
  { id: 'shake_impact', labelAr: 'اهتزاز صدمة', labelEn: 'Impact Shake' },
];

export const TRANSITION_OPTIONS: Array<{ id: SceneTransitionKind; labelAr: string; labelEn: string }> = [
  { id: 'cut', labelAr: 'قطع مباشر', labelEn: 'Cut' },
  { id: 'fade', labelAr: 'تلاشي ناعم', labelEn: 'Fade' },
  { id: 'wipe_ltr', labelAr: 'مسح جانبي ←', labelEn: 'Wipe L→R' },
  { id: 'wipe_rtl', labelAr: 'مسح جانبي →', labelEn: 'Wipe R→L' },
  { id: 'slide_up', labelAr: 'انزلاق لأعلى', labelEn: 'Slide Up' },
  { id: 'zoom_blur', labelAr: 'تقريب انتقالي', labelEn: 'Zoom Dissolve' },
  { id: 'iris_circle', labelAr: 'دائرة سينمائية', labelEn: 'Iris Circle' },
  { id: 'flash_white', labelAr: 'وميض أبيض', labelEn: 'Flash White' },
];

export function getBackgroundMeta(id: StickmanBackgroundId): StickmanBackgroundMeta {
  return STICKMAN_BACKGROUNDS.find((b) => b.id === id) || STICKMAN_BACKGROUNDS[0];
}

export function uid(prefix = 'sm'): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}_${Date.now().toString(36).slice(-3)}`;
}

// ============================================================================
// EASING HELPERS
// ============================================================================
export function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

export function easeOutCubic(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

export function easeOutBack(t: number): number {
  const x = clamp01(t);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

export function easeOutBounce(t: number): number {
  let x = clamp01(t);
  const n1 = 7.5625;
  const d1 = 2.75;
  if (x < 1 / d1) return n1 * x * x;
  if (x < 2 / d1) return n1 * (x -= 1.5 / d1) * x + 0.75;
  if (x < 2.5 / d1) return n1 * (x -= 2.25 / d1) * x + 0.9375;
  return n1 * (x -= 2.625 / d1) * x + 0.984375;
}

/** Smooth underdamped spring curve matching Remotion / Claude Opus motion physics */
export function springEase(t: number): number {
  const x = clamp01(t);
  if (x === 0 || x === 1) return x;
  return 1 - Math.exp(-6.4 * x) * Math.cos(8.5 * x);
}

export function computeLayerProgress(layer: MotionGraphicLayer, timeSec: number): {
  visible: boolean;
  enterP: number; // 0..1 eased
  exitP: number; // 1 = fully visible, 0 = exited
  rawP: number; // 0..1 linear enter
  lifeP: number; // 0..1 across full layer lifetime
} {
  if (timeSec < layer.startTime || timeSec > layer.endTime) {
    return { visible: false, enterP: 0, exitP: 0, rawP: 0, lifeP: 0 };
  }
  const dur = Math.max(0.05, layer.endTime - layer.startTime);
  const enterDur = Math.max(0.08, Math.min(dur * 0.6, layer.enterDuration || 0.45));
  const rawP = clamp01((timeSec - layer.startTime) / enterDur);
  let enterP = easeOutCubic(rawP);
  if (layer.enterAnim === 'pop') enterP = easeOutBack(rawP);
  if (layer.enterAnim === 'bounce') enterP = easeOutBounce(rawP);
  if (layer.enterAnim === 'typewriter' || layer.enterAnim === 'draw_on') enterP = rawP;

  const exitWindow = Math.min(0.32, dur * 0.25);
  const timeLeft = layer.endTime - timeSec;
  const exitP = timeLeft < exitWindow ? easeOutCubic(timeLeft / Math.max(0.05, exitWindow)) : 1;
  const lifeP = clamp01((timeSec - layer.startTime) / dur);

  return { visible: true, enterP, exitP, rawP, lifeP };
}

// ============================================================================
// ARTICULATED STICKMAN KINEMATIC POSE SOLVER
// ============================================================================
function deg2rad(d: number): number {
  return (d * Math.PI) / 180;
}

function limbEnd(ox: number, oy: number, len: number, angleDeg: number): { x: number; y: number } {
  const r = deg2rad(angleDeg);
  return {
    x: ox + Math.sin(r) * len,
    y: oy + Math.cos(r) * len,
  };
}

/**
 * Pure kinematic solver for stickman joint positions (in scaled pixel offsets relative
 * to actor feet at (0, 0)). Used by renderer and verified in unit tests.
 */
export function solveStickmanPose(
  action: StickmanActionPreset,
  timeSec: number,
  scale: number,
  flipX = false,
  speed = 1,
  offsets?: StickmanJointOffsets
): StickmanJointPose {
  const t = timeSec * Math.max(0.25, speed);
  const dir = flipX ? -1 : 1;

  const upperArm = 30 * scale;
  const lowerArm = 28 * scale;
  const thigh = 33 * scale;
  const shin = 33 * scale;
  const torsoLen = 58 * scale;
  const headR = 23 * scale;

  // Defaults (standing angles relative to downward vertical: + = forward, - = backward)
  let torsoLean = 0;
  let headTilt = 0;
  let bobY = Math.sin(t * 2.8) * 2.5 * scale;
  let hipBaseY = -(thigh + shin) * 0.96;

  let lShoulder = -14;
  let lElbow = -18;
  let rShoulder = 18;
  let rElbow = 26;
  let lHip = -11;
  let lKnee = -13;
  let rHip = 11;
  let rKnee = 10;

  switch (action) {
    case 'idle': {
      // Calm, natural breathing — no random bobbing or dancing
      bobY = Math.sin(t * 1.9) * 1.5 * scale;
      lShoulder = -11 + Math.sin(t * 1.7) * 1.6;
      lElbow = -6;
      rShoulder = 11 - Math.sin(t * 1.7) * 1.6;
      rElbow = 9;
      break;
    }
    case 'talking_calm': {
      // Grounded conversational posture with gentle measured hand phrasing
      bobY = Math.sin(t * 1.8) * 1.4 * scale;
      headTilt = Math.sin(t * 1.6) * 2.5;
      rShoulder = 34 + Math.sin(t * 2.5) * 6;
      rElbow = 78 + Math.cos(t * 2.9) * 10;
      lShoulder = -12 + Math.sin(t * 2.1) * 3;
      lElbow = 16;
      break;
    }
    case 'listening': {
      // Attentive calm stance with subtle understanding head nod
      torsoLean = 3;
      bobY = Math.sin(t * 1.7) * 1.1 * scale;
      headTilt = Math.max(0, Math.sin(t * 2.2)) * 4.5;
      lShoulder = -10;
      lElbow = 42;
      rShoulder = 10;
      rElbow = 44;
      break;
    }
    case 'nodding': {
      // Clear respectful affirmative nod
      bobY = Math.sin(t * 1.8) * 1.2 * scale;
      headTilt = 4 + Math.sin(t * 4.2) * 7;
      torsoLean = 2;
      lShoulder = -12;
      lElbow = 32;
      rShoulder = 12;
      rElbow = 36;
      break;
    }
    case 'greeting_respect': {
      // Dignified hand-over-heart greeting / warm respect
      torsoLean = 5;
      headTilt = 6;
      bobY = Math.sin(t * 1.6) * 1.0 * scale;
      rShoulder = 14;
      rElbow = 128;
      lShoulder = -14;
      lElbow = 12;
      break;
    }
    case 'bowing': {
      // Graceful respectful bow
      const bend = 0.5 + 0.5 * Math.sin(t * 1.6);
      torsoLean = 18 + bend * 14;
      headTilt = 10;
      bobY = bend * 2 * scale;
      lShoulder = 6;
      lElbow = 4;
      rShoulder = 10;
      rElbow = 6;
      break;
    }
    case 'praying': {
      // Serene cupped hands raised gently in prayer / supplication
      torsoLean = 4;
      headTilt = -4 + Math.sin(t * 1.4) * 2;
      bobY = Math.sin(t * 1.5) * 1.1 * scale;
      lShoulder = 34;
      lElbow = 112 + Math.sin(t * 1.8) * 3;
      rShoulder = 38;
      rElbow = 116 + Math.sin(t * 1.8) * 3;
      lHip = -7;
      lKnee = -5;
      rHip = 7;
      rKnee = 5;
      break;
    }
    case 'sad_slump': {
      // Heavy downcast posture — bowed head, slumped shoulders, still sorrow
      torsoLean = 14;
      headTilt = 18;
      bobY = 3.5 * scale + Math.sin(t * 1.4) * 1.2 * scale;
      lShoulder = 6;
      lElbow = 18;
      rShoulder = 10;
      rElbow = 20;
      lHip = -6;
      lKnee = -4;
      rHip = 6;
      rKnee = 4;
      break;
    }
    case 'crying': {
      // Hands raised near face with gentle trembling sobs
      const sob = Math.sin(t * 6.5) * 1.2 * scale;
      torsoLean = 16;
      headTilt = 14 + Math.sin(t * 6.5) * 2;
      bobY = 4 * scale + sob;
      lShoulder = 42;
      lElbow = 152 + Math.sin(t * 6.5) * 3;
      rShoulder = 46;
      rElbow = 156 - Math.sin(t * 6.5) * 3;
      lHip = -8;
      lKnee = -4;
      rHip = 8;
      rKnee = 4;
      break;
    }
    case 'scared': {
      // Recoiling defensively with trembling palms forward
      const tremor = Math.sin(t * 14) * 1.8;
      torsoLean = -14;
      headTilt = -6;
      bobY = 3 * scale;
      lShoulder = 42 + tremor;
      lElbow = 122;
      rShoulder = 48 - tremor;
      rElbow = 128;
      lHip = -22;
      lKnee = -12;
      rHip = 10;
      rKnee = -6;
      break;
    }
    case 'comforting': {
      // Warm gentle hand reaching outward in reassurance
      torsoLean = 8;
      headTilt = 6;
      bobY = Math.sin(t * 1.8) * 1.2 * scale;
      rShoulder = 62 + Math.sin(t * 2.0) * 4;
      rElbow = 82 + Math.sin(t * 2.0) * 4;
      lShoulder = 24;
      lElbow = 72;
      break;
    }
    case 'pleading': {
      // Both palms held outward earnestly asking for help/mercy
      torsoLean = 10;
      headTilt = -5;
      bobY = Math.sin(t * 2.1) * 1.5 * scale;
      lShoulder = 52;
      lElbow = 98 + Math.sin(t * 2.8) * 5;
      rShoulder = 58;
      rElbow = 104 + Math.sin(t * 2.8) * 5;
      break;
    }
    case 'shrugging': {
      // Expressive puzzled shrug — palms out, head tilted
      const lift = 0.5 + 0.5 * Math.sin(t * 1.9);
      bobY = -lift * 1.5 * scale;
      headTilt = 8 * (Math.sin(t * 1.5) >= 0 ? 1 : 0.7);
      lShoulder = -42 - lift * 6;
      lElbow = -112;
      rShoulder = 42 + lift * 6;
      rElbow = 112;
      break;
    }
    case 'determined': {
      // Strong grounded resolve — chest forward, steady clenched stance
      torsoLean = 6;
      headTilt = -2;
      bobY = Math.sin(t * 1.8) * 1.0 * scale;
      lShoulder = -18;
      lElbow = 26;
      rShoulder = 32;
      rElbow = 106;
      lHip = -18;
      lKnee = -14;
      rHip = 18;
      rKnee = 12;
      break;
    }
    case 'arms_crossed': {
      // Steady skeptical / confident / watchful posture
      torsoLean = -2;
      headTilt = -2 + Math.sin(t * 1.5) * 1.5;
      bobY = Math.sin(t * 1.6) * 0.9 * scale;
      lShoulder = 18;
      lElbow = 104;
      rShoulder = -16;
      rElbow = -102;
      lHip = -12;
      rHip = 12;
      break;
    }
    case 'reading': {
      // Holding an open book calmly, tracking gently with the head
      torsoLean = 7;
      headTilt = 14 + Math.sin(t * 1.6) * 2.5;
      bobY = Math.sin(t * 1.5) * 0.9 * scale;
      lShoulder = 28;
      lElbow = 96;
      rShoulder = 34;
      rElbow = 98;
      break;
    }
    case 'inspecting': {
      // Leaning forward carefully examining a clue or object
      torsoLean = 18;
      headTilt = 8;
      bobY = Math.sin(t * 1.9) * 1.2 * scale;
      rShoulder = 78;
      rElbow = 124 + Math.sin(t * 2.2) * 4;
      lShoulder = -18;
      lElbow = 22;
      lHip = -16;
      lKnee = -12;
      rHip = 18;
      rKnee = 10;
      break;
    }
    case 'walk': {
      const cyc = t * 4.8;
      const swing = Math.sin(cyc);
      torsoLean = 5;
      bobY = -Math.abs(Math.cos(cyc)) * 4.5 * scale;
      hipBaseY = -(thigh + shin) * 0.94;
      lHip = -swing * 26;
      lKnee = lHip - Math.max(0, -swing) * 24 - 5;
      rHip = swing * 26;
      rKnee = rHip - Math.max(0, swing) * 24 - 5;
      lShoulder = swing * 22;
      lElbow = lShoulder + 18;
      rShoulder = -swing * 22;
      rElbow = rShoulder + 20;
      break;
    }
    case 'run': {
      const cyc = t * 8.8;
      const swing = Math.sin(cyc);
      torsoLean = 20;
      headTilt = -10;
      bobY = -Math.abs(Math.sin(cyc)) * 14 * scale;
      hipBaseY = -(thigh + shin) * 0.89;
      lHip = -swing * 46;
      lKnee = lHip - 48 - Math.max(0, -swing) * 16;
      rHip = swing * 46;
      rKnee = rHip - 48 - Math.max(0, swing) * 16;
      lShoulder = swing * 48;
      lElbow = lShoulder + 78;
      rShoulder = -swing * 48;
      rElbow = rShoulder + 78;
      break;
    }
    case 'jump': {
      const phase = (t * 1.9) % 1;
      const arc = Math.sin(phase * Math.PI);
      bobY = -arc * 64 * scale;
      torsoLean = arc > 0.2 ? -3 : 8;
      lShoulder = 112 + arc * 28;
      lElbow = 136 + arc * 20;
      rShoulder = -112 - arc * 28;
      rElbow = -136 - arc * 20;
      lHip = -16 - arc * 24;
      lKnee = lHip - (arc > 0.25 ? 54 : 18);
      rHip = 20 + arc * 20;
      rKnee = rHip - (arc > 0.25 ? 50 : 16);
      break;
    }
    case 'wave': {
      // Gentle natural greeting wave — no erratic shaking
      bobY = Math.sin(t * 2.0) * 1.4 * scale;
      headTilt = Math.sin(t * 2.0) * 3;
      rShoulder = 122;
      rElbow = 148 + Math.sin(t * 5.8) * 18;
      lShoulder = -14;
      lElbow = -6;
      break;
    }
    case 'explaining': {
      // Natural purposeful teaching/explaining gesture (calm cadence, not bouncy)
      bobY = Math.sin(t * 1.9) * 1.5 * scale;
      headTilt = Math.sin(t * 1.8) * 2.8;
      rShoulder = 52 + Math.sin(t * 2.7) * 8;
      rElbow = 96 + Math.cos(t * 3.1) * 14;
      lShoulder = -22 + Math.sin(t * 2.2) * 5;
      lElbow = 26 + Math.sin(t * 2.2) * 8;
      break;
    }
    case 'presenting': {
      torsoLean = 4;
      bobY = Math.sin(t * 1.7) * 1.1 * scale;
      rShoulder = 76 + Math.sin(t * 2.1) * 4;
      rElbow = 94 + Math.sin(t * 2.1) * 5;
      lShoulder = -18;
      lElbow = 44;
      break;
    }
    case 'pointing': {
      torsoLean = 7;
      rShoulder = 90;
      rElbow = 92 + Math.sin(t * 2.8) * 2.5;
      lShoulder = -24;
      lElbow = -14;
      lHip = -14;
      lKnee = -12;
      rHip = 16;
      rKnee = 10;
      break;
    }
    case 'thinking': {
      // Quiet reflective chin-on-hand posture
      torsoLean = -2;
      headTilt = 8 + Math.sin(t * 1.5) * 2;
      bobY = Math.sin(t * 1.5) * 1.0 * scale;
      rShoulder = 42;
      rElbow = 148 + Math.sin(t * 1.8) * 2.5;
      lShoulder = -12;
      lElbow = 68;
      break;
    }
    case 'celebrating': {
      // Dignified joyful cheer (controlled lift, not frantic dancing)
      const lift = Math.max(0, Math.sin(t * 2.8)) * 5 * scale;
      bobY = -lift;
      lShoulder = -138 + Math.sin(t * 3.6) * 7;
      lElbow = -156 + Math.sin(t * 3.6) * 8;
      rShoulder = 138 - Math.sin(t * 3.6) * 7;
      rElbow = 156 - Math.sin(t * 3.6) * 8;
      lHip = -16;
      lKnee = -16;
      rHip = 16;
      rKnee = 16;
      break;
    }
    case 'victory': {
      torsoLean = -4;
      bobY = Math.sin(t * 1.9) * 1.4 * scale;
      rShoulder = 148 + Math.sin(t * 2.4) * 4;
      rElbow = 164;
      lShoulder = -24;
      lElbow = 52;
      lHip = -14;
      rHip = 16;
      break;
    }
    case 'climbing': {
      const cyc = t * 4.0;
      torsoLean = 16;
      bobY = -Math.abs(Math.sin(cyc)) * 8 * scale;
      lShoulder = 92 + Math.sin(cyc) * 38;
      lElbow = lShoulder + 34;
      rShoulder = 92 - Math.sin(cyc) * 38;
      rElbow = rShoulder + 34;
      lHip = 24 - Math.sin(cyc) * 30;
      lKnee = lHip - 42;
      rHip = 24 + Math.sin(cyc) * 30;
      rKnee = rHip - 42;
      break;
    }
    case 'comparing': {
      bobY = Math.sin(t * 1.8) * 1.3 * scale;
      const tilt = Math.sin(t * 1.9) * 7;
      lShoulder = -78 + tilt;
      lElbow = -92 + tilt;
      rShoulder = 78 + tilt;
      rElbow = 92 + tilt;
      headTilt = tilt * 0.4;
      break;
    }
    case 'warning': {
      // Firm raised "stop / caution" palm instead of frantic arm waving
      bobY = Math.sin(t * 2.0) * 1.0 * scale;
      torsoLean = 4;
      rShoulder = 86;
      rElbow = 148 + Math.sin(t * 3.0) * 3;
      lShoulder = -18;
      lElbow = 30;
      lHip = -14;
      rHip = 16;
      break;
    }
    case 'surprised': {
      // Natural held startle reaction with subtle settle
      const settle = Math.min(1, t * 2.5);
      const recoil = 1 - settle * 0.35;
      bobY = -2 * recoil * scale;
      torsoLean = -10 * recoil;
      headTilt = -4;
      lShoulder = -82 * recoil;
      lElbow = -132 * recoil;
      rShoulder = 82 * recoil;
      rElbow = 132 * recoil;
      lHip = -18;
      lKnee = -20;
      rHip = 18;
      rKnee = 20;
      break;
    }
    case 'sitting': {
      torsoLean = 3;
      bobY = Math.sin(t * 1.6) * 1.0 * scale;
      hipBaseY = -shin * 0.94;
      lHip = 86;
      lKnee = 2;
      rHip = 82;
      rKnee = 5;
      lShoulder = 18;
      lElbow = 72;
      rShoulder = 24;
      rElbow = 78;
      break;
    }
    case 'typing': {
      torsoLean = 11;
      hipBaseY = -shin * 0.94;
      lHip = 86;
      lKnee = 2;
      rHip = 82;
      rKnee = 5;
      lShoulder = 34;
      lElbow = 90 + Math.sin(t * 14) * 3.5;
      rShoulder = 38;
      rElbow = 92 - Math.sin(t * 13) * 3.5;
      headTilt = 10;
      break;
    }
    case 'kicking': {
      const k = Math.max(0, Math.sin(t * 4.2));
      torsoLean = -12 * k;
      lHip = -16;
      lKnee = -16;
      rHip = 14 + k * 74;
      rKnee = rHip + (1 - k) * 4;
      lShoulder = -40 - k * 26;
      lElbow = -74;
      rShoulder = 22 - k * 40;
      rElbow = 60;
      break;
    }
  }

  // Apply manual overrides
  if (offsets) {
    torsoLean += offsets.torsoLean || 0;
    headTilt += offsets.headTilt || 0;
    bobY += (offsets.bobOffset || 0) * scale;
    lShoulder += offsets.lShoulder || 0;
    lElbow += offsets.lElbow || 0;
    rShoulder += offsets.rShoulder || 0;
    rElbow += offsets.rElbow || 0;
    lHip += offsets.lHip || 0;
    lKnee += offsets.lKnee || 0;
    rHip += offsets.rHip || 0;
    rKnee += offsets.rKnee || 0;
  }

  const hip = { x: 0, y: hipBaseY + bobY };
  const leanRad = deg2rad(torsoLean * dir);
  const shoulder = {
    x: hip.x + Math.sin(leanRad) * torsoLen,
    y: hip.y - Math.cos(leanRad) * torsoLen,
  };
  const neck = {
    x: shoulder.x + Math.sin(leanRad) * (6 * scale),
    y: shoulder.y - Math.cos(leanRad) * (6 * scale),
  };
  const headRad = deg2rad((torsoLean + headTilt * 0.5) * dir);
  const head = {
    x: neck.x + Math.sin(headRad) * headR,
    y: neck.y - Math.cos(headRad) * headR,
    r: headR,
    tilt: (torsoLean + headTilt) * dir,
  };

  const lElbowPt = limbEnd(shoulder.x, shoulder.y, upperArm, lShoulder * dir);
  const lHandPt = limbEnd(lElbowPt.x, lElbowPt.y, lowerArm, lElbow * dir);
  const rElbowPt = limbEnd(shoulder.x, shoulder.y, upperArm, rShoulder * dir);
  const rHandPt = limbEnd(rElbowPt.x, rElbowPt.y, lowerArm, rElbow * dir);

  const lKneePt = limbEnd(hip.x, hip.y, thigh, lHip * dir);
  const lFootPt = limbEnd(lKneePt.x, lKneePt.y, shin, lKnee * dir);
  const rKneePt = limbEnd(hip.x, hip.y, thigh, rHip * dir);
  const rFootPt = limbEnd(rKneePt.x, rKneePt.y, shin, rKnee * dir);

  return {
    head,
    neck,
    shoulder,
    hip,
    lElbow: lElbowPt,
    lHand: lHandPt,
    rElbow: rElbowPt,
    rHand: rHandPt,
    lKnee: lKneePt,
    lFoot: lFootPt,
    rKnee: rKneePt,
    rFoot: rFootPt,
    dir,
    bobY,
  };
}

// ============================================================================
// DRAWING HELPERS: STICKMAN + PROPS + FACE
// ============================================================================
function drawLine(ctx: CanvasRenderingContext2D, a: { x: number; y: number }, b: { x: number; y: number }) {
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);
  ctx.stroke();
}

function drawRoundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function drawStickmanProp(
  ctx: CanvasRenderingContext2D,
  prop: StickmanProp,
  pose: StickmanJointPose,
  scale: number,
  strokeColor: string,
  accentColor: string,
  timeSec: number
) {
  if (prop === 'none') return;
  const d = pose.dir;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  switch (prop) {
    case 'tie': {
      ctx.fillStyle = accentColor;
      ctx.beginPath();
      ctx.moveTo(pose.shoulder.x, pose.shoulder.y + 4 * scale);
      ctx.lineTo(pose.shoulder.x - 5 * scale, pose.shoulder.y + 12 * scale);
      ctx.lineTo(pose.shoulder.x + (pose.hip.x - pose.shoulder.x) * 0.65, pose.shoulder.y + 38 * scale);
      ctx.lineTo(pose.shoulder.x + 5 * scale, pose.shoulder.y + 12 * scale);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'cape': {
      const flutter = Math.sin(timeSec * 8) * 12 * scale;
      ctx.fillStyle = accentColor;
      ctx.globalAlpha = 0.88;
      ctx.beginPath();
      ctx.moveTo(pose.shoulder.x, pose.shoulder.y + 2 * scale);
      ctx.quadraticCurveTo(
        pose.shoulder.x - 36 * d * scale,
        pose.hip.y - 12 * scale + flutter * 0.4,
        pose.shoulder.x - 54 * d * scale,
        pose.hip.y + 34 * scale + flutter
      );
      ctx.lineTo(pose.shoulder.x - 16 * d * scale, pose.hip.y + 24 * scale + flutter * 0.5);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'hat': {
      ctx.save();
      ctx.translate(pose.head.x, pose.head.y - pose.head.r * 0.82);
      ctx.rotate(deg2rad(pose.head.tilt));
      ctx.fillStyle = strokeColor;
      ctx.fillRect(-26 * scale, -4 * scale, 52 * scale, 6 * scale);
      ctx.fillRect(-16 * scale, -32 * scale, 32 * scale, 29 * scale);
      ctx.fillStyle = accentColor;
      ctx.fillRect(-16 * scale, -10 * scale, 32 * scale, 6 * scale);
      ctx.restore();
      break;
    }
    case 'cap': {
      ctx.save();
      ctx.translate(pose.head.x, pose.head.y - pose.head.r * 0.55);
      ctx.rotate(deg2rad(pose.head.tilt));
      ctx.fillStyle = accentColor;
      ctx.beginPath();
      ctx.arc(0, 0, pose.head.r * 0.96, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(d > 0 ? -4 * scale : -30 * scale, -3 * scale, 34 * scale, 6 * scale);
      ctx.restore();
      break;
    }
    case 'crown': {
      ctx.save();
      ctx.translate(pose.head.x, pose.head.y - pose.head.r * 0.88);
      ctx.rotate(deg2rad(pose.head.tilt));
      ctx.fillStyle = '#FACC15';
      ctx.strokeStyle = '#B45309';
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(-16 * scale, 2 * scale);
      ctx.lineTo(-18 * scale, -16 * scale);
      ctx.lineTo(-6 * scale, -6 * scale);
      ctx.lineTo(0, -22 * scale);
      ctx.lineTo(6 * scale, -6 * scale);
      ctx.lineTo(18 * scale, -16 * scale);
      ctx.lineTo(16 * scale, 2 * scale);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      break;
    }
    case 'glasses': {
      ctx.save();
      ctx.translate(pose.head.x, pose.head.y - 2 * scale);
      ctx.rotate(deg2rad(pose.head.tilt));
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 2.6 * scale;
      ctx.beginPath();
      ctx.arc(-5 * scale + d * 4 * scale, 0, 6.5 * scale, 0, Math.PI * 2);
      ctx.moveTo(1.5 * scale + d * 4 * scale, 0);
      ctx.lineTo(5 * scale + d * 4 * scale, 0);
      ctx.arc(11 * scale + d * 4 * scale, 0, 6.5 * scale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      break;
    }
    case 'backpack': {
      drawRoundedRect(ctx, pose.shoulder.x - (d > 0 ? 22 : -4) * scale, pose.shoulder.y + 8 * scale, 18 * scale, 36 * scale, 6 * scale);
      ctx.fillStyle = accentColor;
      ctx.fill();
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 2.2 * scale;
      ctx.stroke();
      break;
    }
    case 'briefcase': {
      const bx = pose.rHand.x - 14 * scale;
      const by = pose.rHand.y + 2 * scale;
      drawRoundedRect(ctx, bx, by, 28 * scale, 20 * scale, 4 * scale);
      ctx.fillStyle = accentColor;
      ctx.fill();
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(bx + 9 * scale, by);
      ctx.lineTo(bx + 9 * scale, by - 6 * scale);
      ctx.lineTo(bx + 19 * scale, by - 6 * scale);
      ctx.lineTo(bx + 19 * scale, by);
      ctx.stroke();
      break;
    }
    case 'laptop': {
      const lx = pose.rHand.x + 2 * d * scale;
      const ly = pose.rHand.y - 2 * scale;
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 3.2 * scale;
      drawLine(ctx, { x: lx - 14 * scale, y: ly }, { x: lx + 14 * scale, y: ly });
      ctx.strokeStyle = accentColor;
      drawLine(ctx, { x: lx + 10 * d * scale, y: ly }, { x: lx + 18 * d * scale, y: ly - 22 * scale });
      break;
    }
    case 'phone': {
      drawRoundedRect(ctx, pose.rHand.x - 6 * scale, pose.rHand.y - 16 * scale, 12 * scale, 22 * scale, 3 * scale);
      ctx.fillStyle = '#0F172A';
      ctx.fill();
      ctx.fillStyle = accentColor;
      ctx.fillRect(pose.rHand.x - 4 * scale, pose.rHand.y - 13 * scale, 8 * scale, 14 * scale);
      break;
    }
    case 'megaphone': {
      ctx.save();
      ctx.translate(pose.rHand.x, pose.rHand.y);
      ctx.fillStyle = accentColor;
      ctx.beginPath();
      ctx.moveTo(0, -4 * scale);
      ctx.lineTo(28 * d * scale, -18 * scale);
      ctx.lineTo(28 * d * scale, 16 * scale);
      ctx.lineTo(0, 4 * scale);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      // Sound arcs
      const pulse = (timeSec * 3) % 1;
      ctx.globalAlpha = 1 - pulse;
      ctx.beginPath();
      ctx.arc(32 * d * scale, -1 * scale, (10 + pulse * 18) * scale, d > 0 ? -0.6 : Math.PI - 0.6, d > 0 ? 0.6 : Math.PI + 0.6);
      ctx.stroke();
      ctx.restore();
      break;
    }
    case 'microphone': {
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 3 * scale;
      drawLine(ctx, pose.rHand, { x: pose.rHand.x + 8 * d * scale, y: pose.rHand.y - 16 * scale });
      ctx.fillStyle = accentColor;
      ctx.beginPath();
      ctx.arc(pose.rHand.x + 10 * d * scale, pose.rHand.y - 19 * scale, 7 * scale, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'pointer_stick': {
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 3.2 * scale;
      drawLine(ctx, pose.rHand, { x: pose.rHand.x + 56 * d * scale, y: pose.rHand.y - 34 * scale });
      ctx.fillStyle = accentColor;
      ctx.beginPath();
      ctx.arc(pose.rHand.x + 56 * d * scale, pose.rHand.y - 34 * scale, 4.5 * scale, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'lightbulb': {
      const bx = pose.head.x + 28 * d * scale;
      const by = pose.head.y - 34 * scale + Math.sin(timeSec * 4) * 3 * scale;
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(bx, by, 13 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#475569';
      ctx.fillRect(bx - 5 * scale, by + 11 * scale, 10 * scale, 6 * scale);
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 2.2 * scale;
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 - Math.PI / 2 + timeSec * 0.4;
        drawLine(
          ctx,
          { x: bx + Math.cos(a) * 18 * scale, y: by + Math.sin(a) * 18 * scale },
          { x: bx + Math.cos(a) * 26 * scale, y: by + Math.sin(a) * 26 * scale }
        );
      }
      break;
    }
    case 'coffee': {
      const cx = pose.rHand.x - 2 * scale;
      const cy = pose.rHand.y - 12 * scale;
      drawRoundedRect(ctx, cx - 7 * scale, cy, 14 * scale, 16 * scale, 3 * scale);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
      // Steam
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.moveTo(cx - 2 * scale, cy - 3 * scale);
      ctx.quadraticCurveTo(cx + Math.sin(timeSec * 5) * 4 * scale, cy - 10 * scale, cx - 2 * scale, cy - 18 * scale);
      ctx.stroke();
      break;
    }
    case 'sword': {
      ctx.save();
      ctx.translate(pose.rHand.x, pose.rHand.y);
      ctx.rotate(d * -0.45);
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 5 * scale;
      drawLine(ctx, { x: 0, y: 0 }, { x: 0, y: -54 * scale });
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 4 * scale;
      drawLine(ctx, { x: -12 * scale, y: -6 * scale }, { x: 12 * scale, y: -6 * scale });
      ctx.restore();
      break;
    }
    case 'shield': {
      const sx = pose.lHand.x;
      const sy = pose.lHand.y - 4 * scale;
      ctx.fillStyle = accentColor;
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 2.6 * scale;
      ctx.beginPath();
      ctx.moveTo(sx - 15 * scale, sy - 16 * scale);
      ctx.lineTo(sx + 15 * scale, sy - 16 * scale);
      ctx.lineTo(sx + 15 * scale, sy + 2 * scale);
      ctx.quadraticCurveTo(sx, sy + 24 * scale, sx - 15 * scale, sy + 2 * scale);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'wand': {
      const tip = { x: pose.rHand.x + 38 * d * scale, y: pose.rHand.y - 34 * scale };
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 3.2 * scale;
      drawLine(ctx, pose.rHand, tip);
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(tip.x, tip.y, (6 + Math.sin(timeSec * 10) * 1.5) * scale, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
  }
  ctx.restore();
}

/**
 * Renders animated cultural clothing directly onto the stickman's articulated skeleton:
 * Gulf (Thobe/Ghutra/Abaya), European (Formal Suit/Historic Coat),
 * Chinese (Hanfu/Qipao), and African (Dashiki/Boubou Royal Robe).
 */
function drawStickmanOutfitBody(
  ctx: CanvasRenderingContext2D,
  outfit: StickmanOutfitId | undefined,
  pose: StickmanJointPose,
  scale: number,
  strokeColor: string,
  accentColor: string
) {
  if (!outfit || outfit === 'none') return;
  const s = scale;
  const d = pose.dir;
  const sh = pose.shoulder;
  const hp = pose.hip;
  const midY = (pose.lKnee.y + pose.rKnee.y) * 0.5;
  const hemY = Math.max(hp.y + 42 * s, midY + 12 * s);
  const waistW = 13 * s;
  const shW = 17 * s;

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  switch (outfit) {
    case 'gulf': {
      // Flowing white thobe + subtle gold bisht trim
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = Math.max(1.8, 2.5 * s);
      ctx.beginPath();
      ctx.moveTo(sh.x - shW * 0.85, sh.y + 2 * s);
      ctx.lineTo(sh.x + shW * 0.85, sh.y + 2 * s);
      ctx.lineTo(hp.x + waistW * 1.65, hemY);
      ctx.lineTo(hp.x - waistW * 1.65, hemY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Gold embroidered placket & trim
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = Math.max(1.6, 2.6 * s);
      drawLine(ctx, { x: sh.x, y: sh.y + 3 * s }, { x: sh.x + (hp.x - sh.x) * 0.65, y: sh.y + 28 * s });
      break;
    }
    case 'gulf_abaya': {
      // Flowing dark/accent abaya robe with subtle gold border
      ctx.fillStyle = '#1E293B';
      ctx.strokeStyle = accentColor || '#D97706';
      ctx.lineWidth = Math.max(1.8, 2.4 * s);
      ctx.beginPath();
      ctx.moveTo(sh.x - shW * 0.9, sh.y + 1 * s);
      ctx.lineTo(sh.x + shW * 0.9, sh.y + 1 * s);
      ctx.lineTo(hp.x + waistW * 1.95, hemY + 4 * s);
      ctx.lineTo(hp.x - waistW * 1.95, hemY + 4 * s);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Gold trim down center
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = Math.max(1.4, 2 * s);
      drawLine(ctx, { x: sh.x, y: sh.y + 3 * s }, { x: hp.x, y: hemY + 2 * s });
      break;
    }
    case 'european_suit': {
      // Tailored suit jacket + white shirt V + lapel + tie
      ctx.fillStyle = '#1E293B';
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = Math.max(1.8, 2.2 * s);
      ctx.beginPath();
      ctx.moveTo(sh.x - shW, sh.y + 2 * s);
      ctx.lineTo(sh.x + shW, sh.y + 2 * s);
      ctx.lineTo(hp.x + waistW * 1.15, hp.y + 10 * s);
      ctx.lineTo(hp.x - waistW * 1.15, hp.y + 10 * s);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // White shirt V
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(sh.x - 6 * s, sh.y + 2 * s);
      ctx.lineTo(sh.x + 6 * s, sh.y + 2 * s);
      ctx.lineTo(sh.x + (hp.x - sh.x) * 0.45, sh.y + 26 * s);
      ctx.closePath();
      ctx.fill();
      // Accent tie
      ctx.fillStyle = accentColor || '#DC2626';
      ctx.beginPath();
      ctx.moveTo(sh.x - 2.5 * s, sh.y + 6 * s);
      ctx.lineTo(sh.x + 2.5 * s, sh.y + 6 * s);
      ctx.lineTo(sh.x + (hp.x - sh.x) * 0.4, sh.y + 28 * s);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'european_historic': {
      // Long noble coat with gold buttons & wide collar
      ctx.fillStyle = accentColor || '#4C1D95';
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = Math.max(1.8, 2.3 * s);
      ctx.beginPath();
      ctx.moveTo(sh.x - shW, sh.y + 2 * s);
      ctx.lineTo(sh.x + shW, sh.y + 2 * s);
      ctx.lineTo(hp.x + waistW * 1.85, hemY - 2 * s);
      ctx.lineTo(hp.x - waistW * 1.85, hemY - 2 * s);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // White ruffle collar
      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath();
      ctx.ellipse(sh.x, sh.y + 3 * s, 11 * s, 5 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      // Gold waist sash
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(hp.x - waistW * 1.05, hp.y - 4 * s, waistW * 2.1, 6 * s);
      break;
    }
    case 'chinese_hanfu': {
      // Traditional crossed-collar Hanfu robe + crimson/gold waist sash
      ctx.fillStyle = accentColor || '#DC2626';
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = Math.max(1.8, 2.4 * s);
      ctx.beginPath();
      ctx.moveTo(sh.x - shW, sh.y + 2 * s);
      ctx.lineTo(sh.x + shW, sh.y + 2 * s);
      ctx.lineTo(hp.x + waistW * 1.95, hemY + 2 * s);
      ctx.lineTo(hp.x - waistW * 1.95, hemY + 2 * s);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // White/gold crossed collar
      ctx.strokeStyle = '#FEF08A';
      ctx.lineWidth = Math.max(2, 3.2 * s);
      drawLine(ctx, { x: sh.x - 9 * s, y: sh.y + 2 * s }, { x: sh.x + 8 * d * s, y: sh.y + 26 * s });
      drawLine(ctx, { x: sh.x + 9 * s, y: sh.y + 2 * s }, { x: sh.x - 5 * d * s, y: sh.y + 20 * s });
      // Wide flowing sash belt
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(hp.x - waistW * 1.15, hp.y - 8 * s, waistW * 2.3, 9 * s);
      break;
    }
    case 'chinese_qipao': {
      // Elegant fitted Qipao / Cheongsam with mandarin collar & gold frog buttons
      ctx.fillStyle = accentColor || '#E11D48';
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = Math.max(1.6, 2.2 * s);
      ctx.beginPath();
      ctx.moveTo(sh.x - shW * 0.78, sh.y + 2 * s);
      ctx.lineTo(sh.x + shW * 0.78, sh.y + 2 * s);
      ctx.lineTo(hp.x + waistW * 1.25, hemY - 6 * s);
      ctx.lineTo(hp.x - waistW * 1.25, hemY - 6 * s);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Mandarin collar + diagonal gold trim
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(sh.x - 7 * s, sh.y - 2 * s, 14 * s, 6 * s);
      drawLine(ctx, { x: sh.x, y: sh.y + 4 * s }, { x: sh.x + 11 * d * s, y: sh.y + 18 * s });
      break;
    }
    case 'african_dashiki': {
      // Vibrant patterned Dashiki tunic + geometric V border
      ctx.fillStyle = accentColor || '#EA580C';
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = Math.max(1.8, 2.3 * s);
      ctx.beginPath();
      ctx.moveTo(sh.x - shW * 1.05, sh.y + 2 * s);
      ctx.lineTo(sh.x + shW * 1.05, sh.y + 2 * s);
      ctx.lineTo(hp.x + waistW * 1.4, hp.y + 16 * s);
      ctx.lineTo(hp.x - waistW * 1.4, hp.y + 16 * s);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Geometric golden V-embroidered chest motif
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = Math.max(2, 3 * s);
      ctx.beginPath();
      ctx.moveTo(sh.x - 10 * s, sh.y + 4 * s);
      ctx.lineTo(sh.x, sh.y + 28 * s);
      ctx.lineTo(sh.x + 10 * s, sh.y + 4 * s);
      ctx.stroke();
      // Diamond dots on hem
      ctx.fillStyle = '#FEF08A';
      for (const ox of [-10, 0, 10]) {
        ctx.beginPath();
        ctx.arc(hp.x + ox * s, hp.y + 10 * s, 2.5 * s, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'african_robe': {
      // Royal wide Boubou robe with vibrant Kente accent strips
      ctx.fillStyle = accentColor || '#059669';
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = Math.max(1.8, 2.4 * s);
      ctx.beginPath();
      ctx.moveTo(sh.x - shW * 1.2, sh.y + 2 * s);
      ctx.lineTo(sh.x + shW * 1.2, sh.y + 2 * s);
      ctx.lineTo(hp.x + waistW * 2.0, hemY + 2 * s);
      ctx.lineTo(hp.x - waistW * 2.0, hemY + 2 * s);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Vertical Kente strip down front
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(sh.x - 4 * s, sh.y + 4 * s, 8 * s, hemY - sh.y - 4 * s);
      ctx.fillStyle = '#EF4444';
      ctx.fillRect(sh.x - 4 * s, hp.y - 8 * s, 8 * s, 8 * s);
      break;
    }
  }
  ctx.restore();
}

function drawStickmanOutfitHeadgear(
  ctx: CanvasRenderingContext2D,
  outfit: StickmanOutfitId | undefined,
  pose: StickmanJointPose,
  scale: number,
  strokeColor: string,
  accentColor: string,
  opts?: { alreadyInHeadSpace?: boolean; faceFill?: string }
) {
  if (!outfit || outfit === 'none') return;
  const s = scale;
  ctx.save();
  if (!opts?.alreadyInHeadSpace) {
    ctx.translate(pose.head.x, pose.head.y);
    ctx.rotate(deg2rad(pose.head.tilt));
  }
  const r = pose.head.r;

  switch (outfit) {
    case 'gulf': {
      // Flowing white Ghutra/Shemagh drape + black Iqal cord ring
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = Math.max(1.6, 2.2 * s);
      ctx.beginPath();
      ctx.moveTo(-r * 1.12, -r * 0.25);
      ctx.quadraticCurveTo(-r * 1.05, -r * 1.18, 0, -r * 1.18);
      ctx.quadraticCurveTo(r * 1.05, -r * 1.18, r * 1.12, -r * 0.25);
      ctx.lineTo(r * 1.24, r * 0.85);
      ctx.lineTo(r * 0.85, r * 0.72);
      ctx.lineTo(r * 0.86, -r * 0.3);
      ctx.quadraticCurveTo(0, -r * 0.86, -r * 0.86, -r * 0.3);
      ctx.lineTo(-r * 0.85, r * 0.72);
      ctx.lineTo(-r * 1.24, r * 0.85);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Black Iqal double ring
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = Math.max(3, 5.2 * s);
      ctx.beginPath();
      ctx.moveTo(-r * 0.92, -r * 0.74);
      ctx.quadraticCurveTo(0, -r * 0.92, r * 0.92, -r * 0.74);
      ctx.stroke();
      break;
    }
    case 'gulf_abaya': {
      // Flowing Shayla/Hijab framing the head gently
      ctx.fillStyle = '#1E293B';
      ctx.strokeStyle = accentColor || '#F59E0B';
      ctx.lineWidth = Math.max(1.4, 2 * s);
      ctx.beginPath();
      ctx.arc(0, -r * 0.06, r * 1.18, Math.PI * 0.82, Math.PI * 2.18);
      ctx.lineTo(r * 1.16, r * 1.08);
      ctx.lineTo(-r * 1.16, r * 1.08);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Re-open clear face oval preserving head skin/fill so eyes/mouth remain expressive
      ctx.fillStyle = opts?.faceFill || '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(0, r * 0.06, r * 0.78, r * 0.82, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'european_historic': {
      // Classic European tricorn / noble hat
      ctx.fillStyle = '#1E293B';
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = Math.max(1.5, 2 * s);
      ctx.beginPath();
      ctx.moveTo(-r * 1.32, -r * 0.62);
      ctx.quadraticCurveTo(0, -r * 1.48, r * 1.32, -r * 0.62);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'chinese_hanfu': {
      // Traditional hair topknot & jade hairpin OR woven headband
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(0, -r * 1.06, r * 0.42, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = Math.max(2, 2.8 * s);
      drawLine(ctx, { x: -r * 0.78, y: -r * 1.12 }, { x: r * 0.78, y: -r * 1.02 });
      break;
    }
    case 'chinese_qipao': {
      // Classic twin hair buns with red/gold silk ribbons
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(-r * 0.88, -r * 0.78, r * 0.34, 0, Math.PI * 2);
      ctx.arc(r * 0.88, -r * 0.78, r * 0.34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(-r * 0.88, -r * 0.78, r * 0.14, 0, Math.PI * 2);
      ctx.arc(r * 0.88, -r * 0.78, r * 0.14, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'african_dashiki': {
      // Kufi embroidered cap
      ctx.fillStyle = accentColor || '#EA580C';
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = Math.max(1.6, 2.2 * s);
      ctx.beginPath();
      ctx.roundRect(-r * 0.86, -r * 1.24, r * 1.72, r * 0.62, 6 * s);
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'african_robe': {
      // Vibrant tall royal headwrap / Gele turban
      ctx.fillStyle = '#FACC15';
      ctx.strokeStyle = accentColor || '#059669';
      ctx.lineWidth = Math.max(2, 2.6 * s);
      ctx.beginPath();
      ctx.ellipse(0, -r * 0.88, r * 1.24, r * 0.56, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }
  }
  ctx.restore();
}

function drawStickmanActor(
  ctx: CanvasRenderingContext2D,
  actor: StickmanActor,
  canvasW: number,
  canvasH: number,
  sceneTimeSec: number,
  whiteboardDrawDuration: number,
  options?: { isGhost?: boolean; ghostColor?: string; isSelected?: boolean; studioMode?: StudioRenderMode; backgroundId?: StickmanBackgroundId }
) {
  const localT = sceneTimeSec - actor.enterDelay;
  if (localT < 0 && !options?.isGhost) return;
  const activeT = Math.max(0, localT);

  const scale = actor.scale * Math.min(canvasW, canvasH) / 720 * 1.15;
  const baseX = actor.x * canvasW;
  const baseY = actor.y * canvasH;

  // Entrance transform
  let enterX = 0;
  let enterY = 0;
  let enterScale = 1;
  let enterAlpha = 1;
  let drawProgress = 1;

  if (!options?.isGhost && actor.enterAnim !== 'none') {
    const enterDur = actor.enterAnim === 'draw_on' ? Math.max(0.5, whiteboardDrawDuration) : 0.45;
    const p = clamp01(activeT / enterDur);
    if (actor.enterAnim === 'fade') enterAlpha = easeOutCubic(p);
    if (actor.enterAnim === 'pop') enterScale = Math.max(0.01, easeOutBack(p));
    if (actor.enterAnim === 'slide_left') enterX = -(1 - easeOutCubic(p)) * canvasW * 0.25;
    if (actor.enterAnim === 'slide_right') enterX = (1 - easeOutCubic(p)) * canvasW * 0.25;
    if (actor.enterAnim === 'drop') enterY = -(1 - easeOutBounce(p)) * canvasH * 0.35;
    if (actor.enterAnim === 'draw_on') drawProgress = p;
  }

  const pose = solveStickmanPose(actor.action, activeT, scale * enterScale, actor.flipX, actor.speed, actor.joints);
  const stroke = options?.isGhost ? options.ghostColor || '#06B6D4' : actor.strokeColor;
  const accent = options?.isGhost ? options.ghostColor || '#06B6D4' : actor.accentColor;

  ctx.save();
  ctx.translate(baseX + enterX, baseY + enterY);
  ctx.globalAlpha = options?.isGhost ? 0.24 : enterAlpha;

  // Ground shadow
  if (actor.showShadow && !options?.isGhost) {
    ctx.save();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.14)';
    ctx.beginPath();
    ctx.ellipse(0, 4 * scale, 28 * scale * enterScale, 7 * scale * enterScale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const isSonnetAction3D = options?.studioMode === 'sonnet_styles' && options?.backgroundId === 'yt_action_3d_grid';
  if (options?.studioMode === 'stickman_3d' || options?.studioMode === 'lego_3d' || isSonnetAction3D) {
    const s = scale * enterScale;
    const shHalf = (options?.studioMode === 'lego_3d' || isSonnetAction3D ? 18.0 : 12.2) * s;
    const lShoulderPos = { x: pose.shoulder.x - pose.dir * shHalf * 0.85, y: pose.shoulder.y + 3 * s };
    const rShoulderPos = { x: pose.shoulder.x + pose.dir * shHalf * 0.85, y: pose.shoulder.y + 2.8 * s };
    const drawPropBehind = () => {
      if (actor.prop === 'cape' || actor.prop === 'backpack') {
        drawStickmanProp(ctx, actor.prop, pose, s, stroke, accent, activeT);
      }
    };
    const drawPropFront = () => {
      if (actor.prop !== 'cape' && actor.prop !== 'backpack' && actor.prop !== 'tie') {
        drawStickmanProp(ctx, actor.prop, pose, s, stroke, accent, activeT);
      }
    };
    if (options.studioMode === 'stickman_3d') {
      drawStickman3DCharacter(ctx, actor, { ...pose, lShoulderPos, rShoulderPos }, s, activeT, {
        isGhost: options.isGhost,
        ghostColor: options.ghostColor,
        isSelected: options.isSelected,
        drawPropBehind,
        drawPropFront,
      });
    } else {
      drawLegoMinifigCharacter(ctx, actor, { ...pose, lShoulderPos, rShoulderPos }, s, activeT, {
        isGhost: options.isGhost,
        ghostColor: options.ghostColor,
        isSelected: options.isSelected,
        drawPropBehind,
        drawPropFront,
      });
    }
    ctx.restore();
    return;
  }

  const bgIdStr = options?.backgroundId || '';
  const isSonnet2DStyled =
    options?.studioMode === 'sonnet_styles' &&
    (bgIdStr.startsWith('yt_collage_') || bgIdStr.startsWith('yt_comic_'));
  if (
    options?.studioMode === 'pixar_2d' ||
    options?.studioMode === 'ghibli_2d' ||
    options?.studioMode === 'journalist' ||
    isSonnet2DStyled
  ) {
    const s = scale * enterScale;
    const styledMode =
      options.studioMode === 'ghibli_2d' || (options?.studioMode === 'sonnet_styles' && bgIdStr.startsWith('yt_comic_'))
        ? 'ghibli_2d'
        : 'pixar_2d';
    const shHalf = (styledMode === 'ghibli_2d' ? 11.5 : 13.0) * s;
    const lShoulderPos = { x: pose.shoulder.x - pose.dir * shHalf * 0.78, y: pose.shoulder.y + 3.2 * s };
    const rShoulderPos = { x: pose.shoulder.x + pose.dir * shHalf * 0.72, y: pose.shoulder.y + 2.8 * s };
    drawStyled2DCharacter(
      ctx,
      styledMode,
      actor,
      { ...pose, lShoulderPos, rShoulderPos },
      s,
      activeT,
      {
        isGhost: options.isGhost,
        ghostColor: options.ghostColor,
        isSelected: options.isSelected,
        drawPropBehind: () => {
          if (actor.prop === 'cape' || actor.prop === 'backpack') {
            drawStickmanProp(ctx, actor.prop, pose, s, stroke, accent, activeT);
          }
        },
        drawPropFront: () => {
          if (actor.action === 'reading' && actor.prop === 'none') {
            const bx = (pose.lHand.x + pose.rHand.x) / 2 + pose.dir * 8 * s;
            const by = (pose.lHand.y + pose.rHand.y) / 2 - 4 * s;
            ctx.save();
            ctx.translate(bx, by);
            ctx.rotate(pose.dir * -0.15);
            ctx.fillStyle = '#FEF3C7';
            ctx.strokeStyle = stroke;
            ctx.lineWidth = Math.max(1.5, 2.2 * s);
            ctx.beginPath();
            ctx.moveTo(0, -10 * s);
            ctx.lineTo(-16 * s, -14 * s);
            ctx.lineTo(-16 * s, 8 * s);
            ctx.lineTo(0, 12 * s);
            ctx.lineTo(16 * s, 8 * s);
            ctx.lineTo(16 * s, -14 * s);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            drawLine(ctx, { x: 0, y: -10 * s }, { x: 0, y: 12 * s });
            ctx.restore();
          }
          if (actor.prop !== 'cape' && actor.prop !== 'backpack' && actor.prop !== 'tie') {
            drawStickmanProp(ctx, actor.prop, pose, s, stroke, accent, activeT);
          }
        },
      }
    );
    ctx.restore();
    return;
  }

  // Cape draws behind body
  if (actor.prop === 'cape' && !options?.isGhost) {
    drawStickmanProp(ctx, 'cape', pose, scale * enterScale, stroke, accent, activeT);
  }
  if (actor.prop === 'backpack' && !options?.isGhost) {
    drawStickmanProp(ctx, 'backpack', pose, scale * enterScale, stroke, accent, activeT);
  }

  ctx.strokeStyle = stroke;
  ctx.lineWidth = Math.max(1.5, actor.strokeWidth * scale * enterScale);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Progressive whiteboard reveal
  const isDrawing = drawProgress < 0.995;
  if (isDrawing) {
    ctx.setLineDash([1000 * drawProgress, 2000]);
  }

  // Legs
  drawLine(ctx, pose.hip, pose.lKnee);
  drawLine(ctx, pose.lKnee, pose.lFoot);
  drawLine(ctx, pose.hip, pose.rKnee);
  drawLine(ctx, pose.rKnee, pose.rFoot);

  // Torso
  drawLine(ctx, pose.hip, pose.shoulder);
  drawLine(ctx, pose.shoulder, pose.neck);

  // Arms
  drawLine(ctx, pose.shoulder, pose.lElbow);
  drawLine(ctx, pose.lElbow, pose.lHand);
  drawLine(ctx, pose.shoulder, pose.rElbow);
  drawLine(ctx, pose.rElbow, pose.rHand);

  // Cultural outfit body layer (draws cleanly over torso, behind arms/head)
  if (!options?.isGhost && actor.outfit && actor.outfit !== 'none') {
    drawStickmanOutfitBody(ctx, actor.outfit, pose, scale * enterScale, stroke, accent);
  }

  // Tie draws over torso
  if (actor.prop === 'tie' && !options?.isGhost) {
    drawStickmanProp(ctx, 'tie', pose, scale * enterScale, stroke, accent, activeT);
  }

  // Head
  ctx.beginPath();
  ctx.arc(pose.head.x, pose.head.y, pose.head.r, 0, Math.PI * 2);
  if (actor.headFill && !options?.isGhost) {
    ctx.fillStyle = actor.headFill;
    ctx.fill();
  }
  ctx.stroke();

  if (isDrawing) {
    ctx.setLineDash([]);
  }

  // Cultural outfit headgear (frames face cleanly before drawing facial features)
  if (!options?.isGhost && drawProgress > 0.55 && actor.outfit && actor.outfit !== 'none') {
    drawStickmanOutfitHeadgear(ctx, actor.outfit, pose, scale * enterScale, stroke, accent, {
      faceFill: actor.headFill || '#FFFFFF',
    });
  }

  // Face (skip when ghosting)
  if (!options?.isGhost && drawProgress > 0.55) {
    ctx.save();
    ctx.translate(pose.head.x, pose.head.y);
    ctx.rotate(deg2rad(pose.head.tilt));
    const blinking = actor.blinkEnabled && (activeT % 3.6) > 3.45;
    drawStickmanExpression(ctx, actor.mood, {
      s: scale * enterScale,
      dir: pose.dir,
      stroke,
      accent,
      speaking: actor.speaking,
      blinking,
      timeSec: activeT,
    });
    ctx.restore();

    // Contextual open book when reading and no conflicting hand prop is selected
    if (actor.action === 'reading' && actor.prop === 'none') {
      const s = scale * enterScale;
      const bx = (pose.lHand.x + pose.rHand.x) / 2 + pose.dir * 8 * s;
      const by = (pose.lHand.y + pose.rHand.y) / 2 - 4 * s;
      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(pose.dir * -0.15);
      ctx.fillStyle = '#FEF3C7';
      ctx.strokeStyle = stroke;
      ctx.lineWidth = Math.max(1.5, 2.2 * s);
      ctx.beginPath();
      ctx.moveTo(0, -10 * s);
      ctx.lineTo(-16 * s, -14 * s);
      ctx.lineTo(-16 * s, 8 * s);
      ctx.lineTo(0, 12 * s);
      ctx.lineTo(16 * s, 8 * s);
      ctx.lineTo(16 * s, -14 * s);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawLine(ctx, { x: 0, y: -10 * s }, { x: 0, y: 12 * s });
      ctx.restore();
    }

    // Foreground props
    if (actor.prop !== 'cape' && actor.prop !== 'backpack' && actor.prop !== 'tie') {
      drawStickmanProp(ctx, actor.prop, pose, scale * enterScale, stroke, accent, activeT);
    }

    // Name label
    if (actor.showLabel && actor.name) {
      ctx.save();
      ctx.font = `700 ${Math.round(13 * scale)}px Cairo, system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillStyle = stroke;
      ctx.fillText(actor.name, pose.head.x, pose.head.y - pose.head.r - 16 * scale);
      ctx.restore();
    }

    // Selection guide ring
    if (options?.isSelected) {
      ctx.save();
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      const boxW = 92 * scale;
      const boxH = 178 * scale;
      ctx.strokeRect(-boxW / 2, -boxH + 10 * scale, boxW, boxH);
      ctx.restore();
    }
  }

  ctx.restore();
}

// ============================================================================
// MOTION GRAPHICS LAYER RENDERER (WITH MULTI-TIER DEPTH & UMBRA SHADOWS)
// ============================================================================
export function getDefaultZLayerForKind(kind: MotionGraphicKind): number {
  switch (kind) {
    case 'particles':
    case 'speed_lines':
      return 0;
    case 'opus_terminal_code':
    case 'opus_architecture_flow':
    case 'opus_chart_bars':
    case 'opus_bento_cards':
    case 'opus_math_curve':
    case 'opus_timeline_steps':
    case 'opus_comparison_split':
    case 'check_list':
      return 1;
    case 'kinetic_title':
    case 'floating_card':
    case 'stat_counter':
    case 'progress_ring':
    case 'opus_metric_hero':
    case 'warning_banner':
    case 'visual_asset_card':
    case 'collage_cutout_card':
    case 'doodle_sketch_note':
    case 'kinetic_word_slam':
      return 2;
    case 'comic_action_burst':
    case 'action_3d_hook_banner':
      return 3;
    default:
      // speech_bubble, callout_arrow, vs_badge, shape_burst, lower_third, subtitle_bar
      return 3;
  }
}

const decodedAssetImages = new Map<string, HTMLImageElement | 'loading' | 'error'>();
const triggeredFigurePortraitLookups = new Set<string>();

function getOrLoadDecodedAssetImage(dataUrl?: string): HTMLImageElement | null {
  if (!dataUrl || typeof Image === 'undefined') return null;
  const cached = decodedAssetImages.get(dataUrl);
  if (cached && cached !== 'loading' && cached !== 'error') {
    return cached.complete && cached.naturalWidth > 0 ? cached : null;
  }
  if (cached === 'loading' || cached === 'error') return null;

  decodedAssetImages.set(dataUrl, 'loading');
  try {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      decodedAssetImages.set(dataUrl, img);
    };
    img.onerror = () => {
      decodedAssetImages.set(dataUrl, 'error');
    };
    img.src = dataUrl;
  } catch {
    decodedAssetImages.set(dataUrl, 'error');
  }
  return null;
}

function resolveVisualAssetLayerUrl(layer: MotionGraphicLayer): {
  primaryUrl?: string;
  fallbackUrl?: string;
  isRealPhoto: boolean;
} {
  if (layer.assetFigureId) {
    const cachedReal = getCachedFigurePortraitDataUrl(layer.assetFigureId);
    const fig = getFamousFigureById(layer.assetFigureId);
    if (!cachedReal && fig && typeof fetch !== 'undefined' && !triggeredFigurePortraitLookups.has(fig.id)) {
      triggeredFigurePortraitLookups.add(fig.id);
      void resolveFigureRealPortraitDataUrl(fig);
    }
    const fallbackUrl = layer.assetFallbackDataUrl || (fig ? getFigureFallbackPortraitDataUrl(fig) : layer.assetDataUrl);
    if (cachedReal) {
      return { primaryUrl: cachedReal, fallbackUrl, isRealPhoto: true };
    }
    return { primaryUrl: fallbackUrl, fallbackUrl, isRealPhoto: false };
  }

  let dataUrl = layer.assetDataUrl;
  if (!dataUrl && layer.assetId) {
    const item = getVisualAssetById(layer.assetId);
    if (item) dataUrl = renderVisualAssetDataUrl(item);
  }
  return { primaryUrl: dataUrl, fallbackUrl: layer.assetFallbackDataUrl, isRealPhoto: false };
}

function drawElevatedShadowPanel(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number,
  fillStyle: string,
  borderStyle: string,
  borderWidth: number,
  baseUnit: number,
  elev: ReturnType<typeof computePhysicsElevationShadow>,
  options?: { isDark?: boolean; accentGlow?: string }
) {
  // 1) Offset deeper shadow plate behind card so Z-layers visibly separate
  if (elev.plateAlpha > 0.02) {
    ctx.save();
    drawRoundedRect(ctx, x + elev.plateOffsetDx, y + elev.plateOffsetDy, w, h, radius);
    ctx.fillStyle = `rgba(2, 6, 23, ${elev.plateAlpha.toFixed(3)})`;
    ctx.fill();
    ctx.restore();
  }

  // 2) Directional key-light drop shadow + main panel body
  ctx.save();
  drawRoundedRect(ctx, x, y, w, h, radius);
  ctx.shadowColor = options?.accentGlow && elev.zLayer >= 2
    ? `rgba(2, 6, 23, ${Math.min(0.68, elev.keyShadowAlpha + 0.1).toFixed(3)})`
    : `rgba(2, 6, 23, ${elev.keyShadowAlpha.toFixed(3)})`;
  ctx.shadowBlur = elev.keyShadowBlur;
  ctx.shadowOffsetX = elev.keyShadowDx;
  ctx.shadowOffsetY = elev.keyShadowDy;
  ctx.fillStyle = fillStyle;
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;

  // 3) Outer crisp rim stroke
  ctx.strokeStyle = borderStyle;
  ctx.lineWidth = borderWidth;
  ctx.stroke();

  // 4) Top specular inner highlight edge for subtle 3D bevel lift
  if (elev.rimAlpha > 0.02) {
    ctx.strokeStyle = options?.isDark
      ? `rgba(255, 255, 255, ${(elev.rimAlpha * 0.55).toFixed(3)})`
      : `rgba(255, 255, 255, ${(elev.rimAlpha * 0.95).toFixed(3)})`;
    ctx.lineWidth = Math.max(1, 1.3 * baseUnit);
    ctx.beginPath();
    ctx.moveTo(x + radius * 0.85, y + 1.4 * baseUnit);
    ctx.lineTo(x + w - radius * 0.85, y + 1.4 * baseUnit);
    ctx.stroke();
  }
  ctx.restore();
}

function drawMotionLayer(
  ctx: CanvasRenderingContext2D,
  layer: MotionGraphicLayer,
  canvasW: number,
  canvasH: number,
  sceneTimeSec: number,
  isSelected = false,
  isDarkBackdrop = false
) {
  const prog = computeLayerProgress(layer, sceneTimeSec);
  if (!prog.visible) return;

  const baseUnit = Math.min(canvasW, canvasH) / 720;
  const cx = layer.x * canvasW;
  const cy = layer.y * canvasH;
  const fontSize = Math.max(12, Math.round(layer.fontSize * baseUnit * layer.scale));

  const zLayer = layer.zLayer ?? getDefaultZLayerForKind(layer.kind);
  const shadowDepth = layer.shadowDepth ?? (layer.kind.startsWith('opus_') || layer.kind === 'floating_card' ? 0.88 : 0.68);
  let layerSeed = 0;
  for (let i = 0; i < layer.id.length; i++) layerSeed = (layerSeed * 31 + layer.id.charCodeAt(i)) | 0;
  const elev = computePhysicsElevationShadow({
    zLayer,
    timeSec: sceneTimeSec,
    enterP: prog.enterP,
    shadowDepth,
    baseUnit,
    isDarkBackdrop,
    seed: layerSeed,
  });

  let offsetX = elev.floatX;
  let offsetY = elev.floatY;
  let scaleAnim = elev.scaleMult;
  if (layer.enterAnim === 'slide_up') offsetY += (1 - prog.enterP) * 44 * baseUnit;
  if (layer.enterAnim === 'slide_side') offsetX -= (1 - prog.enterP) * 70 * baseUnit;
  if (layer.enterAnim === 'pop' || layer.enterAnim === 'bounce') scaleAnim *= Math.max(0.05, prog.enterP);

  const alpha = layer.opacity * prog.exitP * (layer.enterAnim === 'fade' ? prog.enterP : Math.min(1, prog.rawP * 2.5));

  ctx.save();
  ctx.globalAlpha = clamp01(alpha);

  // Full-frame FX layers don't rotate around cx/cy
  if (layer.kind === 'speed_lines') {
    ctx.strokeStyle = layer.accentColor || '#F59E0B';
    ctx.lineWidth = 2.5 * baseUnit;
    const count = 28;
    const halfDiag = Math.hypot(canvasW, canvasH) * 0.65;
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + Math.floor(sceneTimeSec * 12) * 0.09;
      const inner = (200 + ((i * 37) % 120)) * baseUnit;
      ctx.globalAlpha = (0.18 + ((i * 19) % 25) / 100) * alpha;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * inner, cy + Math.sin(ang) * inner);
      ctx.lineTo(cx + Math.cos(ang) * halfDiag, cy + Math.sin(ang) * halfDiag);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  if (layer.kind === 'particles') {
    const pStyle = layer.particleStyle || 'confetti';
    const colors = [layer.color, layer.accentColor, '#FACC15', '#34D399', '#F472B6'];
    const count = pStyle === 'bokeh' ? 18 : 38;
    for (let i = 0; i < count; i++) {
      const seed = i * 97.31;
      const speedY = pStyle === 'snow' || pStyle === 'dust' ? 40 + (i % 6) * 14 : 110 + (i % 7) * 28;
      const px = ((Math.sin(seed) * 0.5 + 0.5) * canvasW + Math.sin(sceneTimeSec * 1.4 + seed) * 26 * baseUnit + canvasW) % canvasW;
      const py = ((seed * 13 + sceneTimeSec * speedY) % (canvasH + 80)) - 40;
      ctx.fillStyle = pStyle === 'snow' ? '#FFFFFF' : colors[i % colors.length];
      ctx.globalAlpha = (pStyle === 'bokeh' ? 0.16 : 0.72) * alpha;
      if (pStyle === 'confetti') {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(sceneTimeSec * 3 + seed);
        ctx.fillRect(-5 * baseUnit, -3 * baseUnit, 10 * baseUnit, 6 * baseUnit);
        ctx.restore();
      } else if (pStyle === 'sparks') {
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + Math.sin(seed) * 14 * baseUnit, py - 14 * baseUnit);
        ctx.lineWidth = 2.5 * baseUnit;
        ctx.strokeStyle = colors[i % colors.length];
        ctx.stroke();
      } else if (pStyle === 'leaves') {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(Math.sin(sceneTimeSec * 2 + seed) * 0.9);
        ctx.fillStyle = i % 2 === 0 ? '#10B981' : '#F59E0B';
        ctx.beginPath();
        ctx.ellipse(0, 0, 8 * baseUnit, 4 * baseUnit, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (pStyle === 'hearts') {
        const hs = (5 + (i % 3) * 2) * baseUnit;
        ctx.save();
        ctx.translate(px, canvasH - py);
        ctx.fillStyle = i % 2 === 0 ? '#EF4444' : '#F472B6';
        ctx.beginPath();
        ctx.moveTo(0, hs);
        ctx.bezierCurveTo(-hs * 1.4, -hs * 0.2, -hs * 1.2, -hs * 1.4, 0, -hs * 0.4);
        ctx.bezierCurveTo(hs * 1.2, -hs * 1.4, hs * 1.4, -hs * 0.2, 0, hs);
        ctx.fill();
        ctx.restore();
      } else if (pStyle === 'bubbles') {
        const br = (6 + (i % 4) * 4) * baseUnit;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.lineWidth = 1.6 * baseUnit;
        ctx.beginPath();
        ctx.arc(px, canvasH - py, br, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
        ctx.fill();
      } else {
        const r = (pStyle === 'bokeh' ? 20 + (i % 4) * 12 : 3.5 + (i % 4) * 1.5) * baseUnit;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
    return;
  }

  // Positioned callout arrow (uses arrowTargetX/Y)
  if (layer.kind === 'callout_arrow') {
    const tx = (layer.arrowTargetX ?? Math.max(0.1, layer.x - 0.14)) * canvasW;
    const ty = (layer.arrowTargetY ?? Math.min(0.9, layer.y + 0.14)) * canvasH;
    const mx = (cx + tx) / 2;
    const my = Math.min(cy, ty) - 42 * baseUnit;
    ctx.strokeStyle = layer.accentColor;
    ctx.lineWidth = 4 * baseUnit;
    ctx.lineCap = 'round';
    ctx.setLineDash([500 * prog.enterP, 1000]);
    ctx.beginPath();
    ctx.moveTo(cx, cy + 16 * baseUnit);
    ctx.quadraticCurveTo(mx, my, tx, ty);
    ctx.stroke();
    ctx.setLineDash([]);
    if (prog.enterP > 0.72) {
      const ang = Math.atan2(ty - my, tx - mx);
      ctx.fillStyle = layer.accentColor;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(tx - Math.cos(ang - 0.5) * 16 * baseUnit, ty - Math.sin(ang - 0.5) * 16 * baseUnit);
      ctx.lineTo(tx - Math.cos(ang + 0.5) * 16 * baseUnit, ty - Math.sin(ang + 0.5) * 16 * baseUnit);
      ctx.closePath();
      ctx.fill();
    }
    if (layer.title) {
      ctx.font = `800 ${fontSize}px Cairo, system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillStyle = layer.color;
      ctx.fillText(layer.title, cx, cy);
    }
    ctx.restore();
    return;
  }

  ctx.translate(cx + offsetX, cy + offsetY);
  ctx.rotate(deg2rad(layer.rotation));
  ctx.scale(scaleAnim, scaleAnim);

  const visibleText = (text: string) =>
    layer.enterAnim === 'typewriter'
      ? text.slice(0, Math.max(1, Math.ceil(text.length * prog.enterP)))
      : text;

  ctx.direction = hasArabicText(`${layer.title || ''} ${layer.subtitle || ''}`) ? 'rtl' : 'ltr';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  switch (layer.kind) {
    case 'kinetic_title': {
      ctx.font = `900 ${fontSize}px Cairo, system-ui, sans-serif`;
      const main = visibleText(layer.title || '');
      ctx.shadowColor = isDarkBackdrop ? 'rgba(0,0,0,0.48)' : 'rgba(15,23,42,0.22)';
      ctx.shadowBlur = Math.max(10 * baseUnit, elev.keyShadowBlur * 0.7);
      ctx.shadowOffsetX = elev.keyShadowDx * 0.45;
      ctx.shadowOffsetY = elev.keyShadowDy * 0.5;
      ctx.fillStyle = layer.color;
      ctx.fillText(main, 0, 0);
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;
      const lineW = Math.min(canvasW * 0.42, ctx.measureText(main).width * 0.72) * prog.enterP;
      ctx.fillStyle = layer.accentColor;
      ctx.fillRect(-lineW / 2, fontSize * 0.65, lineW, 5 * baseUnit);
      if (layer.subtitle) {
        ctx.font = `600 ${Math.round(fontSize * 0.44)}px Cairo, system-ui, sans-serif`;
        ctx.fillStyle = layer.color;
        ctx.globalAlpha *= 0.86;
        ctx.fillText(layer.subtitle, 0, fontSize * 1.15);
      }
      break;
    }
    case 'subtitle_bar': {
      const boxW = Math.min(canvasW * 0.84, (layer.width || 0.74) * canvasW);
      const boxH = fontSize * 2.2;
      drawElevatedShadowPanel(
        ctx,
        -boxW / 2,
        -boxH / 2,
        boxW,
        boxH,
        14 * baseUnit,
        layer.bgColor || 'rgba(15, 23, 42, 0.88)',
        'rgba(248, 250, 252, 0.16)',
        1.4 * baseUnit,
        baseUnit,
        elev,
        { isDark: true }
      );
      ctx.fillStyle = layer.accentColor;
      ctx.fillRect(-boxW / 2 + 12 * baseUnit, boxH / 2 - 4 * baseUnit, Math.max(0, (boxW - 24 * baseUnit) * prog.lifeP), 4 * baseUnit);

      // Split long spoken scripts into synchronized readable phrases so subtitles pace with speech
      const fullSub = (layer.title || '').trim();
      const subWords = fullSub.split(/\s+/).filter(Boolean);
      let activeCaption = visibleText(fullSub);
      if (subWords.length > 10 && layer.enterAnim !== 'typewriter') {
        const wordsPerChunk = 8;
        const chunkCount = Math.ceil(subWords.length / wordsPerChunk);
        const chunkIdx = Math.min(chunkCount - 1, Math.floor(clamp01(prog.lifeP) * chunkCount));
        activeCaption = subWords.slice(chunkIdx * wordsPerChunk, (chunkIdx + 1) * wordsPerChunk).join(' ');
      }
      ctx.font = `700 ${fontSize}px Cairo, system-ui, sans-serif`;
      ctx.fillStyle = layer.color || '#FFFFFF';
      ctx.fillText(activeCaption, 0, 0, boxW - 28 * baseUnit);
      break;
    }
    case 'lower_third': {
      const isAr = hasArabicText(`${layer.title || ''} ${layer.subtitle || ''}`);
      const boxW = 300 * baseUnit * layer.scale;
      const boxH = 74 * baseUnit * layer.scale;
      drawElevatedShadowPanel(
        ctx,
        -boxW / 2,
        -boxH / 2,
        boxW,
        boxH,
        10 * baseUnit,
        layer.bgColor || 'rgba(15, 23, 42, 0.92)',
        'rgba(248, 250, 252, 0.18)',
        1.5 * baseUnit,
        baseUnit,
        elev,
        { isDark: true }
      );
      ctx.fillStyle = layer.accentColor;
      ctx.fillRect(isAr ? boxW / 2 - 8 * baseUnit : -boxW / 2, -boxH / 2, 8 * baseUnit, boxH);
      ctx.direction = isAr ? 'rtl' : 'ltr';
      ctx.textAlign = isAr ? 'right' : 'left';
      const textX = isAr ? boxW / 2 - 22 * baseUnit : -boxW / 2 + 22 * baseUnit;
      ctx.font = `800 ${Math.round(fontSize)}px Cairo, system-ui, sans-serif`;
      ctx.fillStyle = layer.color || '#FFFFFF';
      ctx.fillText(visibleText(layer.title || ''), textX, -10 * baseUnit, boxW - 36 * baseUnit);
      if (layer.subtitle) {
        ctx.font = `500 ${Math.round(fontSize * 0.62)}px Cairo, system-ui, sans-serif`;
        ctx.fillStyle = layer.accentColor;
        ctx.fillText(layer.subtitle, textX, 16 * baseUnit, boxW - 36 * baseUnit);
      }
      ctx.direction = 'inherit';
      break;
    }
    case 'speech_bubble': {
      ctx.font = `700 ${fontSize}px Cairo, system-ui, sans-serif`;
      const text = visibleText(layer.title || '');
      const metrics = ctx.measureText(text);
      const boxW = Math.max(130 * baseUnit, Math.min(canvasW * 0.44, metrics.width + 44 * baseUnit));
      const boxH = fontSize * 2.25;
      drawElevatedShadowPanel(
        ctx,
        -boxW / 2,
        -boxH / 2,
        boxW,
        boxH,
        18 * baseUnit,
        layer.bgColor || '#FFFFFF',
        layer.accentColor,
        3 * baseUnit,
        baseUnit,
        elev,
        { isDark: false }
      );
      // Tail
      ctx.fillStyle = layer.bgColor || '#FFFFFF';
      ctx.strokeStyle = layer.accentColor;
      ctx.lineWidth = 3 * baseUnit;
      ctx.beginPath();
      ctx.moveTo(-14 * baseUnit, boxH / 2 - 2 * baseUnit);
      ctx.lineTo(-26 * baseUnit, boxH / 2 + 18 * baseUnit);
      ctx.lineTo(4 * baseUnit, boxH / 2 - 2 * baseUnit);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = layer.color || '#0F172A';
      ctx.fillText(text, 0, 0, boxW - 24 * baseUnit);
      break;
    }
    case 'stat_counter': {
      const target = layer.numericValue ?? 94;
      const current = Math.round(target * easeOutCubic(clamp01((sceneTimeSec - layer.startTime) / 1.1)));
      const boxW = 240 * baseUnit * layer.scale;
      const boxH = 128 * baseUnit * layer.scale;
      drawElevatedShadowPanel(
        ctx,
        -boxW / 2,
        -boxH / 2,
        boxW,
        boxH,
        16 * baseUnit,
        layer.bgColor || 'rgba(15, 23, 42, 0.92)',
        layer.accentColor,
        2.6 * baseUnit,
        baseUnit,
        elev,
        { isDark: true, accentGlow: layer.accentColor }
      );
      ctx.font = `900 ${Math.round(fontSize * 1.65)}px Cairo, system-ui, sans-serif`;
      ctx.fillStyle = layer.accentColor;
      ctx.fillText(`${layer.numericPrefix || ''}${current}${layer.numericSuffix ?? '%'}`, 0, -12 * baseUnit);
      ctx.font = `700 ${Math.round(fontSize * 0.62)}px Cairo, system-ui, sans-serif`;
      ctx.fillStyle = layer.color || '#FFFFFF';
      ctx.fillText(layer.title || '', 0, 34 * baseUnit, boxW - 20 * baseUnit);
      break;
    }
    case 'progress_ring': {
      const pct = clamp01(((layer.percent ?? 82) / 100) * easeOutCubic(clamp01((sceneTimeSec - layer.startTime) / 1.2)));
      const r = 56 * baseUnit * layer.scale;
      ctx.save();
      ctx.shadowColor = `rgba(2, 6, 23, ${elev.keyShadowAlpha.toFixed(3)})`;
      ctx.shadowBlur = elev.keyShadowBlur * 0.7;
      ctx.shadowOffsetX = elev.keyShadowDx * 0.5;
      ctx.shadowOffsetY = elev.keyShadowDy * 0.6;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(148,163,184,0.28)';
      ctx.lineWidth = 11 * baseUnit;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + pct * Math.PI * 2);
      ctx.strokeStyle = layer.accentColor;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();
      ctx.font = `900 ${Math.round(fontSize * 0.95)}px Cairo, system-ui, sans-serif`;
      ctx.fillStyle = layer.color;
      ctx.fillText(`${Math.round(pct * 100)}%`, 0, -2 * baseUnit);
      if (layer.title) {
        ctx.font = `700 ${Math.round(fontSize * 0.45)}px Cairo, system-ui, sans-serif`;
        ctx.fillText(layer.title, 0, r + 24 * baseUnit);
      }
      break;
    }
    case 'floating_card': {
      const boxW = Math.max(240 * baseUnit, (layer.width || 0.34) * canvasW);
      const boxH = 128 * baseUnit * layer.scale;
      drawElevatedShadowPanel(
        ctx,
        -boxW / 2,
        -boxH / 2,
        boxW,
        boxH,
        16 * baseUnit,
        layer.bgColor || 'rgba(255,255,255,0.96)',
        layer.accentColor,
        2.6 * baseUnit,
        baseUnit,
        elev,
        { isDark: Boolean(layer.bgColor && layer.bgColor.startsWith('#0')), accentGlow: layer.accentColor }
      );
      ctx.font = `800 ${fontSize}px Cairo, system-ui, sans-serif`;
      ctx.fillStyle = layer.color || '#0F172A';
      ctx.fillText(visibleText(layer.title || ''), 0, -18 * baseUnit, boxW - 30 * baseUnit);
      if (layer.subtitle) {
        ctx.font = `500 ${Math.round(fontSize * 0.65)}px Cairo, system-ui, sans-serif`;
        ctx.fillStyle = layer.accentColor;
        ctx.fillText(layer.subtitle, 0, 22 * baseUnit, boxW - 30 * baseUnit);
      }
      break;
    }
    case 'check_list': {
      const items = (layer.items && layer.items.length > 0 ? layer.items : ['الخطوة الأولى', 'الخطوة الثانية', 'النتيجة النهائية']).slice(0, 5);
      const isAr = hasArabicText(`${layer.title || ''} ${items.join(' ')}`);
      const boxW = 310 * baseUnit * layer.scale;
      const rowH = 38 * baseUnit * layer.scale;
      const boxH = (items.length * rowH) + 56 * baseUnit;
      drawElevatedShadowPanel(
        ctx,
        -boxW / 2,
        -boxH / 2,
        boxW,
        boxH,
        14 * baseUnit,
        layer.bgColor || 'rgba(15,23,42,0.9)',
        layer.accentColor,
        2.5 * baseUnit,
        baseUnit,
        elev,
        { isDark: true, accentGlow: layer.accentColor }
      );
      ctx.direction = isAr ? 'rtl' : 'ltr';
      ctx.font = `800 ${Math.round(fontSize * 0.8)}px Cairo, system-ui, sans-serif`;
      ctx.fillStyle = layer.accentColor;
      ctx.fillText(layer.title || 'Steps', 0, -boxH / 2 + 26 * baseUnit);
      items.forEach((item, idx) => {
        const ip = clamp01((sceneTimeSec - layer.startTime - idx * 0.35) / 0.35);
        if (ip <= 0) return;
        const y = -boxH / 2 + 60 * baseUnit + idx * rowH;
        const checkX = isAr ? boxW / 2 - 28 * baseUnit : -boxW / 2 + 28 * baseUnit;
        const textX = isAr ? boxW / 2 - 48 * baseUnit : -boxW / 2 + 48 * baseUnit;
        ctx.save();
        ctx.globalAlpha *= ip;
        ctx.fillStyle = '#22C55E';
        ctx.beginPath();
        ctx.arc(checkX, y, 10 * baseUnit, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2.4 * baseUnit;
        ctx.beginPath();
        ctx.moveTo(checkX - 5 * baseUnit, y);
        ctx.lineTo(checkX - 1 * baseUnit, y + 4 * baseUnit);
        ctx.lineTo(checkX + 5 * baseUnit, y - 4 * baseUnit);
        ctx.stroke();
        ctx.textAlign = isAr ? 'right' : 'left';
        ctx.font = `700 ${Math.round(fontSize * 0.68)}px Cairo, system-ui, sans-serif`;
        ctx.fillStyle = layer.color || '#FFFFFF';
        ctx.fillText(item, textX, y, boxW - 64 * baseUnit);
        ctx.restore();
      });
      ctx.direction = 'inherit';
      break;
    }
    case 'vs_badge': {
      const r = 46 * baseUnit * layer.scale;
      ctx.fillStyle = `rgba(2, 6, 23, ${Math.min(0.45, elev.plateAlpha).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(elev.plateOffsetDx * 0.85, elev.plateOffsetDy * 0.85, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.save();
      ctx.shadowColor = `rgba(2, 6, 23, ${elev.keyShadowAlpha.toFixed(3)})`;
      ctx.shadowBlur = elev.keyShadowBlur;
      ctx.shadowOffsetX = elev.keyShadowDx;
      ctx.shadowOffsetY = elev.keyShadowDy;
      ctx.fillStyle = layer.accentColor;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 5 * baseUnit;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.font = `900 ${Math.round(fontSize * 1.15)}px Cairo, system-ui, sans-serif`;
      ctx.fillStyle = layer.color || '#FFFFFF';
      ctx.fillText(layer.title || 'VS', 0, 2 * baseUnit);
      break;
    }
    case 'warning_banner': {
      const boxW = Math.min(canvasW * 0.64, 420 * baseUnit * layer.scale);
      const boxH = 62 * baseUnit * layer.scale;
      const pulse = 1 + Math.sin(sceneTimeSec * 8) * 0.03;
      ctx.scale(pulse, pulse);
      drawElevatedShadowPanel(
        ctx,
        -boxW / 2,
        -boxH / 2,
        boxW,
        boxH,
        10 * baseUnit,
        layer.bgColor || '#DC2626',
        '#FACC15',
        3.5 * baseUnit,
        baseUnit,
        elev,
        { isDark: true, accentGlow: '#FACC15' }
      );
      ctx.font = `900 ${fontSize}px Cairo, system-ui, sans-serif`;
      ctx.fillStyle = layer.color || '#FFFFFF';
      ctx.fillText(`⚠ ${layer.title || 'WARNING'}`, 0, 2 * baseUnit, boxW - 28 * baseUnit);
      break;
    }
    case 'news_live_bug': {
      const tagW = Math.max(128 * baseUnit * layer.scale, (layer.title?.length || 4) * 14 * baseUnit * layer.scale + 54 * baseUnit);
      const subW = layer.subtitle ? Math.min(240 * baseUnit * layer.scale, layer.subtitle.length * 11 * baseUnit + 32 * baseUnit) : 0;
      const totalW = tagW + subW;
      const boxH = 38 * baseUnit * layer.scale;
      const accent = layer.accentColor || '#DC2626';
      drawElevatedShadowPanel(
        ctx,
        -totalW / 2,
        -boxH / 2,
        totalW,
        boxH,
        8 * baseUnit,
        layer.bgColor || 'rgba(15, 23, 42, 0.92)',
        'rgba(248, 250, 252, 0.25)',
        1.5 * baseUnit,
        baseUnit,
        elev,
        { isDark: true, accentGlow: accent }
      );
      // Left/Right red LIVE pill segment inside badge
      ctx.fillStyle = accent;
      drawRoundedRect(ctx, -totalW / 2 + 3 * baseUnit, -boxH / 2 + 3 * baseUnit, tagW - 6 * baseUnit, boxH - 6 * baseUnit, 6 * baseUnit);
      ctx.fill();
      const pulseR = 4.2 * baseUnit * (0.85 + 0.25 * Math.sin(sceneTimeSec * 6));
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-totalW / 2 + 18 * baseUnit, 0, pulseR, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = `900 ${Math.round(fontSize * 0.68)}px Cairo, system-ui, sans-serif`;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(layer.title || 'LIVE', -totalW / 2 + tagW / 2 + 6 * baseUnit, 1 * baseUnit, tagW - 28 * baseUnit);
      if (layer.subtitle && subW > 0) {
        ctx.font = `700 ${Math.round(fontSize * 0.6)}px Cairo, system-ui, sans-serif`;
        ctx.fillStyle = '#E2E8F0';
        ctx.fillText(layer.subtitle, -totalW / 2 + tagW + subW / 2, 1 * baseUnit, subW - 18 * baseUnit);
      }
      break;
    }
    case 'news_ticker_bar': {
      const barW = Math.min(canvasW * 0.94, canvasW * 0.92);
      const barH = 44 * baseUnit * layer.scale;
      const badgeW = 112 * baseUnit * layer.scale;
      const accent = layer.accentColor || '#DC2626';
      drawElevatedShadowPanel(
        ctx,
        -barW / 2,
        -barH / 2,
        barW,
        barH,
        8 * baseUnit,
        layer.bgColor || 'rgba(15, 23, 42, 0.94)',
        accent,
        2 * baseUnit,
        baseUnit,
        elev,
        { isDark: true, accentGlow: accent }
      );
      const rtlTicker = hasArabicText(layer.title);
      const badgeX = rtlTicker ? barW / 2 - badgeW - 3 * baseUnit : -barW / 2 + 3 * baseUnit;
      ctx.fillStyle = accent;
      drawRoundedRect(ctx, badgeX, -barH / 2 + 3 * baseUnit, badgeW, barH - 6 * baseUnit, 6 * baseUnit);
      ctx.fill();
      ctx.font = `900 ${Math.round(fontSize * 0.72)}px Cairo, system-ui, sans-serif`;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(rtlTicker ? 'الأخبار' : 'BREAKING', badgeX + badgeW / 2, 1 * baseUnit, badgeW - 10 * baseUnit);
      const textAreaLeft = rtlTicker ? -barW / 2 + 16 * baseUnit : -barW / 2 + badgeW + 18 * baseUnit;
      const textAreaRight = rtlTicker ? barW / 2 - badgeW - 18 * baseUnit : barW / 2 - 16 * baseUnit;
      const textCenterX = (textAreaLeft + textAreaRight) / 2;
      const maxTextW = Math.max(120, textAreaRight - textAreaLeft);
      ctx.font = `700 ${Math.round(fontSize * 0.7)}px Cairo, system-ui, sans-serif`;
      ctx.fillStyle = layer.color || '#F8FAFC';
      ctx.fillText(layer.title || '', textCenterX, 1 * baseUnit, maxTextW);
      break;
    }
    case 'visual_asset_card': {
      const cardW = 148 * baseUnit * layer.scale;
      const hasSub = Boolean(layer.subtitle && layer.subtitle.trim().length > 0);
      const cardH = (hasSub ? 174 : 156) * baseUnit * layer.scale;
      const accent = layer.accentColor || '#38BDF8';
      const panelBg = layer.bgColor || (isDarkBackdrop ? 'rgba(15, 23, 42, 0.92)' : 'rgba(255, 255, 255, 0.95)');
      const borderCol = isSelected ? '#FACC15' : accent;

      drawElevatedShadowPanel(
        ctx,
        -cardW / 2,
        -cardH / 2,
        cardW,
        cardH,
        18 * baseUnit,
        panelBg,
        borderCol,
        2.2 * baseUnit,
        baseUnit,
        elev,
        { isDark: isDarkBackdrop || panelBg.includes('15, 23, 42'), accentGlow: accent }
      );

      const resolved = resolveVisualAssetLayerUrl(layer);
      const img =
        getOrLoadDecodedAssetImage(resolved.primaryUrl) ||
        getOrLoadDecodedAssetImage(resolved.fallbackUrl);

      const artSize = 96 * baseUnit * layer.scale;
      const artTop = -cardH / 2 + 14 * baseUnit * layer.scale;
      const artCenterY = artTop + artSize / 2;

      if (img) {
        ctx.save();
        if (layer.assetIsPortrait) {
          ctx.beginPath();
          ctx.arc(0, artCenterY, artSize / 2, 0, Math.PI * 2);
          ctx.closePath();
          ctx.clip();
          // Draw center-cropped portrait
          const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
          let dw = artSize;
          let dh = artSize;
          if (aspect > 1) dw = artSize * aspect;
          else dh = artSize / Math.max(0.25, aspect);
          ctx.drawImage(img, -dw / 2, artCenterY - dh / 2, dw, dh);
        } else {
          drawRoundedRect(ctx, -artSize / 2, artTop, artSize, artSize, 14 * baseUnit);
          ctx.clip();
          ctx.drawImage(img, -artSize / 2, artTop, artSize, artSize);
        }
        ctx.restore();

        if (layer.assetIsPortrait) {
          ctx.strokeStyle = resolved.isRealPhoto ? '#F59E0B' : accent;
          ctx.lineWidth = 2.6 * baseUnit;
          ctx.beginPath();
          ctx.arc(0, artCenterY, artSize / 2, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else {
        // Immediate clean monogram placeholder when running headless or on first decode frame
        ctx.save();
        ctx.fillStyle = `${accent}28`;
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2 * baseUnit;
        ctx.beginPath();
        ctx.arc(0, artCenterY, artSize * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.font = `900 ${Math.round(28 * baseUnit * layer.scale)}px Cairo, system-ui, sans-serif`;
        ctx.fillStyle = accent;
        ctx.fillText((layer.title || '★').trim().slice(0, 2), 0, artCenterY + 2 * baseUnit);
        ctx.restore();
      }

      const titleY = artTop + artSize + 19 * baseUnit * layer.scale;
      ctx.font = `800 ${Math.round(Math.min(18, Math.max(12, fontSize * 0.56)))}px Cairo, system-ui, sans-serif`;
      ctx.fillStyle = isDarkBackdrop || panelBg.includes('15, 23, 42') ? '#F8FAFC' : '#0F172A';
      ctx.fillText(layer.title || '', 0, titleY, cardW - 18 * baseUnit);

      if (hasSub) {
        ctx.font = `600 ${Math.round(Math.min(14, Math.max(10, fontSize * 0.42)))}px Cairo, system-ui, sans-serif`;
        ctx.fillStyle = isDarkBackdrop || panelBg.includes('15, 23, 42') ? '#CBD5E1' : '#475569';
        ctx.fillText(layer.subtitle || '', 0, titleY + 18 * baseUnit * layer.scale, cardW - 18 * baseUnit);
      }
      break;
    }
    case 'shape_burst': {
      const spikes = 10;
      const outer = 72 * baseUnit * layer.scale;
      const inner = 44 * baseUnit * layer.scale;
      ctx.save();
      ctx.shadowColor = `rgba(2, 6, 23, ${elev.keyShadowAlpha.toFixed(3)})`;
      ctx.shadowBlur = elev.keyShadowBlur;
      ctx.shadowOffsetX = elev.keyShadowDx;
      ctx.shadowOffsetY = elev.keyShadowDy;
      ctx.fillStyle = layer.accentColor;
      ctx.beginPath();
      for (let i = 0; i < spikes * 2; i++) {
        const rad = i % 2 === 0 ? outer : inner;
        const a = (i * Math.PI) / spikes + Math.sin(sceneTimeSec * 4) * 0.05;
        if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = layer.color || '#0F172A';
      ctx.lineWidth = 3.5 * baseUnit;
      ctx.beginPath();
      for (let i = 0; i < spikes * 2; i++) {
        const rad = i % 2 === 0 ? outer : inner;
        const a = (i * Math.PI) / spikes + Math.sin(sceneTimeSec * 4) * 0.05;
        if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.font = `900 ${Math.round(fontSize * 0.9)}px Cairo, system-ui, sans-serif`;
      ctx.fillStyle = layer.color || '#0F172A';
      ctx.fillText(layer.title || 'POP!', 0, 2 * baseUnit);
      break;
    }

    case 'opus_terminal_code': {
      const boxW = Math.min(canvasW * 0.82, 560 * baseUnit * layer.scale);
      const boxH = 290 * baseUnit * layer.scale;
      const lines = (
        layer.items && layer.items.length > 0
          ? layer.items
          : [
              'const agent = opus.createPipeline({',
              '  model: "claude-opus-motion",',
              '  steps: ["analyze", "compose", "verify"],',
              '  precision: 0.994',
              '});',
              'await agent.renderVideo({ fps: 60 });',
            ]
      ).slice(0, 6);
      const accent = layer.accentColor || '#D97757';

      drawElevatedShadowPanel(
        ctx,
        -boxW / 2,
        -boxH / 2,
        boxW,
        boxH,
        16 * baseUnit,
        layer.bgColor || '#0D1117',
        'rgba(248, 250, 252, 0.16)',
        1.6 * baseUnit,
        baseUnit,
        elev,
        { isDark: true, accentGlow: accent }
      );

      // Terminal Header Bar (Recessed sub-plane)
      const hdrH = 38 * baseUnit;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.055)';
      drawRoundedRect(ctx, -boxW / 2 + 1, -boxH / 2 + 1, boxW - 2, hdrH, 14 * baseUnit);
      ctx.fill();

      const dotCols = ['#FF5F56', '#FFBD2E', '#27C93F'];
      dotCols.forEach((col, dIdx) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(-boxW / 2 + (22 + dIdx * 18) * baseUnit, -boxH / 2 + hdrH / 2, 5 * baseUnit, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.direction = 'ltr';
      ctx.textAlign = 'center';
      ctx.font = `600 ${Math.round(13 * baseUnit * layer.scale)}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.fillStyle = '#94A3B8';
      ctx.fillText(layer.title || 'pipeline.ts', 0, -boxH / 2 + hdrH / 2);

      // Typewriter lines with syntax tinting
      const codeElapsed = Math.max(0, sceneTimeSec - layer.startTime - 0.15);
      const totalChars = lines.reduce((acc, l) => acc + l.length, 0);
      const typedTotal = Math.min(totalChars, Math.floor(codeElapsed * 36) + 2);
      let rem = typedTotal;
      const lineStep = 31 * baseUnit * layer.scale;
      const startY = -boxH / 2 + hdrH + 30 * baseUnit;
      const codeX = -boxW / 2 + 52 * baseUnit;

      lines.forEach((line, lIdx) => {
        const take = Math.max(0, Math.min(line.length, rem));
        rem -= line.length;
        const y = startY + lIdx * lineStep;

        // Gutter line number
        ctx.textAlign = 'right';
        ctx.font = `500 ${Math.round(13 * baseUnit * layer.scale)}px ui-monospace, monospace`;
        ctx.fillStyle = 'rgba(148, 163, 184, 0.42)';
        ctx.fillText(String(lIdx + 1).padStart(2, '0'), -boxW / 2 + 38 * baseUnit, y);

        if (take <= 0) return;
        const shown = line.slice(0, take);
        const trimmed = shown.trim();
        ctx.textAlign = 'left';
        ctx.font = `600 ${Math.round(15 * baseUnit * layer.scale)}px ui-monospace, SFMono-Regular, Menlo, monospace`;
        ctx.fillStyle = trimmed.startsWith('//') || trimmed.startsWith('#')
          ? '#64748B'
          : trimmed.startsWith('const ') || trimmed.startsWith('await ') || trimmed.startsWith('import ') || trimmed.startsWith('def ') || trimmed.startsWith('return ')
            ? '#C084FC'
            : shown.includes('"') || shown.includes("'")
              ? '#34D399'
              : '#E2E8F0';
        ctx.fillText(shown, codeX, y, boxW - 76 * baseUnit);

        // Blinking caret on active line
        if (rem <= 0 && take <= line.length && Math.floor(sceneTimeSec * 4) % 2 === 0) {
          const cw = Math.min(boxW - 90 * baseUnit, ctx.measureText(shown).width);
          ctx.fillStyle = accent;
          ctx.fillRect(codeX + cw + 4 * baseUnit, y - 9 * baseUnit, 7 * baseUnit, 18 * baseUnit);
        }
      });

      // Output status bar at bottom
      const doneRatio = clamp01(typedTotal / Math.max(1, totalChars));
      if (doneRatio > 0.72) {
        const subText = layer.subtitle || '✓ Compiled & verified';
        ctx.font = `700 ${Math.round(12 * baseUnit * layer.scale)}px Cairo, ui-monospace, monospace`;
        ctx.textAlign = 'left';
        ctx.fillStyle = '#34D399';
        ctx.fillText(subText, -boxW / 2 + 22 * baseUnit, boxH / 2 - 20 * baseUnit, boxW - 44 * baseUnit);
      }
      ctx.direction = 'inherit';
      break;
    }

    case 'opus_architecture_flow': {
      const nodes = (
        layer.items && layer.items.length > 0
          ? layer.items
          : ['استيعاب الفكرة', 'تحليل البنية', 'توليد الحركة', 'تصدير الدقة']
      ).slice(0, 4);
      const count = nodes.length;
      const isAr = hasArabicText(`${layer.title || ''} ${nodes.join(' ')}`);
      const panelW = Math.min(canvasW * 0.88, 660 * baseUnit * layer.scale);
      const panelH = 220 * baseUnit * layer.scale;
      const accent = layer.accentColor || '#D97757';
      const isDarkCard = !layer.bgColor || layer.bgColor.includes('15, 23') || layer.bgColor.startsWith('#0') || layer.bgColor.startsWith('#1');

      drawElevatedShadowPanel(
        ctx,
        -panelW / 2,
        -panelH / 2,
        panelW,
        panelH,
        18 * baseUnit,
        layer.bgColor || 'rgba(15, 23, 42, 0.9)',
        isDarkCard ? 'rgba(248, 250, 252, 0.16)' : 'rgba(15, 23, 42, 0.14)',
        1.6 * baseUnit,
        baseUnit,
        elev,
        { isDark: isDarkCard, accentGlow: accent }
      );

      // Header
      ctx.direction = isAr ? 'rtl' : 'ltr';
      ctx.textAlign = 'center';
      ctx.font = `800 ${Math.round(fontSize * 0.68)}px Cairo, system-ui, sans-serif`;
      ctx.fillStyle = isDarkCard ? '#F8FAFC' : '#0F172A';
      ctx.fillText(layer.title || (isAr ? 'معمارية التنفيذ' : 'System Architecture'), 0, -panelH / 2 + 30 * baseUnit, panelW - 40 * baseUnit);

      const nodeW = (panelW - (count + 1) * 28 * baseUnit) / count;
      const nodeH = 88 * baseUnit * layer.scale;
      const flowY = 12 * baseUnit;
      const elapsed = Math.max(0, sceneTimeSec - layer.startTime);

      const nodeCenters = nodes.map((_, i) => {
        const orderedIdx = isAr ? count - 1 - i : i;
        return -panelW / 2 + 28 * baseUnit + orderedIdx * (nodeW + 28 * baseUnit) + nodeW / 2;
      });

      // Draw animated connector lines + travelling signal pulse
      for (let i = 0; i < count - 1; i++) {
        const x1 = nodeCenters[i];
        const x2 = nodeCenters[i + 1];
        const dirSign = x2 >= x1 ? 1 : -1;
        const startX = x1 + dirSign * (nodeW * 0.5);
        const endX = x2 - dirSign * (nodeW * 0.5);
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
        ctx.lineWidth = 2.4 * baseUnit;
        ctx.beginPath();
        ctx.moveTo(startX, flowY);
        ctx.lineTo(endX, flowY);
        ctx.stroke();

        // Moving signal orb
        const sigT = ((elapsed * 0.9 - i * 0.22) % 1 + 1) % 1;
        const sx = startX + (endX - startX) * sigT;
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(sx, flowY, 4.5 * baseUnit, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw each elevated node card casting its own layered shadow over the base board
      const subNodeElev = computePhysicsElevationShadow({
        zLayer: Math.min(3, zLayer + 1),
        timeSec: sceneTimeSec,
        enterP: prog.enterP,
        shadowDepth,
        baseUnit,
        isDarkBackdrop: isDarkCard,
        seed: layerSeed + 7,
      });
      nodes.forEach((label, i) => {
        const sp = springEase(clamp01((elapsed - i * 0.16) / 0.55));
        if (sp <= 0.02) return;
        const nx = nodeCenters[i];
        const isActive = Math.floor(elapsed * 1.15) % count === i;
        ctx.save();
        ctx.translate(nx, flowY + (isActive ? -4 * baseUnit : 0));
        ctx.scale(sp * (isActive ? 1.05 : 1), sp * (isActive ? 1.05 : 1));
        drawElevatedShadowPanel(
          ctx,
          -nodeW / 2,
          -nodeH / 2,
          nodeW,
          nodeH,
          12 * baseUnit,
          isActive ? accent : isDarkCard ? '#1E293B' : '#FFFFFF',
          isActive ? accent : 'rgba(148, 163, 184, 0.35)',
          1.8 * baseUnit,
          baseUnit,
          subNodeElev,
          { isDark: isDarkCard || isActive, accentGlow: isActive ? accent : undefined }
        );

        ctx.font = `900 ${Math.round(12 * baseUnit * layer.scale)}px ui-monospace, monospace`;
        ctx.fillStyle = isActive ? 'rgba(255,255,255,0.88)' : accent;
        ctx.fillText(`0${i + 1}`, 0, -nodeH * 0.22);

        ctx.font = `700 ${Math.round(14 * baseUnit * layer.scale)}px Cairo, system-ui, sans-serif`;
        ctx.fillStyle = isActive ? '#FFFFFF' : isDarkCard ? '#F1F5F9' : '#0F172A';
        ctx.fillText(label, 0, nodeH * 0.12, nodeW - 14 * baseUnit);
        ctx.restore();
      });

      if (layer.subtitle) {
        ctx.font = `500 ${Math.round(12 * baseUnit * layer.scale)}px Cairo, system-ui, sans-serif`;
        ctx.fillStyle = isDarkCard ? '#94A3B8' : '#475569';
        ctx.fillText(layer.subtitle, 0, panelH / 2 - 20 * baseUnit, panelW - 36 * baseUnit);
      }
      ctx.direction = 'inherit';
      break;
    }

    case 'opus_chart_bars': {
      const rawItems = (
        layer.items && layer.items.length > 0
          ? layer.items
          : ['Baseline: 34', 'Legacy: 58', 'Hybrid: 79', 'Opus Engine: 96']
      ).slice(0, 5);
      const parsed = rawItems.map((it, idx) => {
        const m = it.match(/^(.*?)\s*[:|]\s*(\d+(?:\.\d+)?)$/);
        if (m) return { label: m[1].trim(), val: Number(m[2]) };
        const fallbackVals = [36, 58, 76, 94, 88];
        return { label: it.trim(), val: fallbackVals[idx % fallbackVals.length] };
      });
      const maxVal = Math.max(100, ...parsed.map((p) => p.val));
      const boxW = Math.min(canvasW * 0.84, 540 * baseUnit * layer.scale);
      const boxH = 280 * baseUnit * layer.scale;
      const accent = layer.accentColor || '#D97757';
      const isAr = hasArabicText(`${layer.title || ''} ${rawItems.join(' ')}`);

      drawElevatedShadowPanel(
        ctx,
        -boxW / 2,
        -boxH / 2,
        boxW,
        boxH,
        18 * baseUnit,
        layer.bgColor || 'rgba(15, 23, 42, 0.92)',
        'rgba(148, 163, 184, 0.24)',
        1.6 * baseUnit,
        baseUnit,
        elev,
        { isDark: true, accentGlow: accent }
      );

      ctx.direction = isAr ? 'rtl' : 'ltr';
      ctx.textAlign = 'center';
      ctx.font = `800 ${Math.round(fontSize * 0.68)}px Cairo, system-ui, sans-serif`;
      ctx.fillStyle = '#F8FAFC';
      ctx.fillText(layer.title || (isAr ? 'مقارنة المؤشرات' : 'Performance Metrics'), 0, -boxH / 2 + 28 * baseUnit, boxW - 36 * baseUnit);

      const plotLeft = -boxW / 2 + 38 * baseUnit;
      const plotW = boxW - 76 * baseUnit;
      const plotBottom = boxH / 2 - 46 * baseUnit;
      const plotH = boxH - 114 * baseUnit;

      // Subtle reference gridlines
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
      ctx.lineWidth = 1 * baseUnit;
      for (let g = 0; g <= 3; g++) {
        const gy = plotBottom - (g / 3) * plotH;
        ctx.beginPath();
        ctx.moveTo(plotLeft, gy);
        ctx.lineTo(plotLeft + plotW, gy);
        ctx.stroke();
      }

      const slotW = plotW / parsed.length;
      const barW = Math.min(62 * baseUnit, slotW * 0.56);
      const elapsed = Math.max(0, sceneTimeSec - layer.startTime);

      parsed.forEach((d, i) => {
        const grow = springEase(clamp01((elapsed - i * 0.12) / 0.75));
        const ratio = clamp01(d.val / maxVal) * grow;
        const bh = Math.max(6 * baseUnit, ratio * plotH);
        const bx = plotLeft + i * slotW + (slotW - barW) / 2;
        const by = plotBottom - bh;
        const isPeak = d.val === Math.max(...parsed.map((x) => x.val));

        // Elevated bar with cast shadow
        ctx.save();
        drawRoundedRect(ctx, bx, by, barW, bh, 8 * baseUnit);
        ctx.shadowColor = isPeak ? 'rgba(217, 119, 87, 0.42)' : 'rgba(2, 6, 23, 0.45)';
        ctx.shadowBlur = (isPeak ? 16 : 10) * baseUnit;
        ctx.shadowOffsetX = 4 * baseUnit;
        ctx.shadowOffsetY = 5 * baseUnit;
        ctx.fillStyle = isPeak ? accent : 'rgba(148, 163, 184, 0.48)';
        ctx.fill();
        ctx.restore();

        // Value readout above bar
        ctx.font = `800 ${Math.round(14 * baseUnit * layer.scale)}px ui-monospace, Cairo, sans-serif`;
        ctx.fillStyle = isPeak ? accent : '#E2E8F0';
        ctx.fillText(`${Math.round(d.val * clamp01(grow))}${layer.numericSuffix ?? '%'}`, bx + barW / 2, by - 12 * baseUnit);

        // Label under axis
        ctx.font = `600 ${Math.round(12 * baseUnit * layer.scale)}px Cairo, system-ui, sans-serif`;
        ctx.fillStyle = '#CBD5E1';
        ctx.fillText(d.label, bx + barW / 2, plotBottom + 20 * baseUnit, slotW - 8 * baseUnit);
      });
      ctx.direction = 'inherit';
      break;
    }

    case 'opus_bento_cards': {
      const cards = (
        layer.items && layer.items.length > 0
          ? layer.items
          : ['بنية معيارية', 'تحريك فيزيائي', 'تزامن صوتي دقيق', 'تصدير 1080p فائق']
      ).slice(0, 4);
      const isAr = hasArabicText(`${layer.title || ''} ${cards.join(' ')}`);
      const gridW = Math.min(canvasW * 0.84, 580 * baseUnit * layer.scale);
      const gridH = 260 * baseUnit * layer.scale;
      const accent = layer.accentColor || '#D97757';
      const elapsed = Math.max(0, sceneTimeSec - layer.startTime);

      ctx.direction = isAr ? 'rtl' : 'ltr';
      ctx.textAlign = 'center';
      if (layer.title) {
        ctx.font = `800 ${Math.round(fontSize * 0.72)}px Cairo, system-ui, sans-serif`;
        ctx.fillStyle = layer.color || '#F8FAFC';
        ctx.fillText(layer.title, 0, -gridH / 2 - 20 * baseUnit, gridW);
      }

      const gap = 14 * baseUnit;
      const cols = cards.length <= 2 ? cards.length : 2;
      const rows = Math.ceil(cards.length / cols);
      const cw = (gridW - gap * (cols - 1)) / cols;
      const ch = (gridH - gap * (rows - 1)) / rows;

      cards.forEach((raw, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const cxCard = -gridW / 2 + col * (cw + gap) + cw / 2;
        const cyCard = -gridH / 2 + row * (ch + gap) + ch / 2;
        const sp = springEase(clamp01((elapsed - i * 0.14) / 0.55));
        if (sp <= 0.02) return;

        const cardElev = computePhysicsElevationShadow({
          zLayer: Math.min(3, zLayer + (i === 0 ? 1 : 0)),
          timeSec: sceneTimeSec,
          enterP: sp,
          shadowDepth,
          baseUnit,
          isDarkBackdrop: true,
          seed: layerSeed + i * 19,
        });
        const [head, sub] = raw.split('::').map((s) => s.trim());
        ctx.save();
        ctx.translate(cxCard + cardElev.floatX * 0.35, cyCard + cardElev.floatY * 0.35);
        ctx.scale(sp, sp);
        drawElevatedShadowPanel(
          ctx,
          -cw / 2,
          -ch / 2,
          cw,
          ch,
          16 * baseUnit,
          layer.bgColor || 'rgba(15, 23, 42, 0.92)',
          i === 0 ? accent : 'rgba(148, 163, 184, 0.28)',
          (i === 0 ? 2.2 : 1.5) * baseUnit,
          baseUnit,
          cardElev,
          { isDark: true, accentGlow: i === 0 ? accent : undefined }
        );

        // Number pill marker
        ctx.font = `800 ${Math.round(12 * baseUnit * layer.scale)}px ui-monospace, monospace`;
        ctx.fillStyle = accent;
        ctx.fillText(`0${i + 1}`, 0, -ch * 0.24);

        ctx.font = `800 ${Math.round(17 * baseUnit * layer.scale)}px Cairo, system-ui, sans-serif`;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(head, 0, sub ? 0 : 8 * baseUnit, cw - 24 * baseUnit);
        if (sub) {
          ctx.font = `500 ${Math.round(12 * baseUnit * layer.scale)}px Cairo, system-ui, sans-serif`;
          ctx.fillStyle = '#94A3B8';
          ctx.fillText(sub, 0, ch * 0.24, cw - 24 * baseUnit);
        }
        ctx.restore();
      });
      ctx.direction = 'inherit';
      break;
    }

    case 'opus_math_curve': {
      const boxW = Math.min(canvasW * 0.84, 560 * baseUnit * layer.scale);
      const boxH = 265 * baseUnit * layer.scale;
      const accent = layer.accentColor || '#38BDF8';
      const elapsed = Math.max(0, sceneTimeSec - layer.startTime);
      const traceP = clamp01(elapsed / 1.55);

      drawElevatedShadowPanel(
        ctx,
        -boxW / 2,
        -boxH / 2,
        boxW,
        boxH,
        18 * baseUnit,
        layer.bgColor || 'rgba(12, 18, 34, 0.94)',
        'rgba(56, 189, 248, 0.32)',
        1.6 * baseUnit,
        baseUnit,
        elev,
        { isDark: true, accentGlow: accent }
      );

      // Title formula top
      ctx.direction = hasArabicText(layer.title || '') ? 'rtl' : 'ltr';
      ctx.font = `700 ${Math.round(fontSize * 0.6)}px ui-monospace, Cairo, monospace`;
      ctx.fillStyle = '#E2E8F0';
      ctx.fillText(layer.title || 'y = e^{-x²/2} · sin(ωx)', 0, -boxH / 2 + 26 * baseUnit, boxW - 36 * baseUnit);

      // Axes
      const padX = 36 * baseUnit;
      const plotW = boxW - padX * 2;
      const axY = 18 * baseUnit;
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = 1.3 * baseUnit;
      ctx.beginPath();
      ctx.moveTo(-plotW / 2, axY);
      ctx.lineTo(plotW / 2, axY);
      ctx.moveTo(0, -boxH / 2 + 48 * baseUnit);
      ctx.lineTo(0, boxH / 2 - 36 * baseUnit);
      ctx.stroke();

      // Traced damped harmonic wave curve
      const samples = 64;
      const amp = boxH * 0.25;
      const pts: Array<{ x: number; y: number }> = [];
      const activeCount = Math.max(2, Math.floor(samples * traceP));
      for (let i = 0; i <= activeCount; i++) {
        const u = (i / samples) * 2 - 1; // -1..1
        const px = u * (plotW * 0.48);
        const val = Math.sin(u * 6.5 + elapsed * 1.6) * Math.exp(-1.2 * u * u);
        const py = axY - val * amp;
        pts.push({ x: px, y: py });
      }

      if (pts.length > 1) {
        ctx.save();
        ctx.shadowColor = accent;
        ctx.shadowBlur = 12 * baseUnit;
        ctx.strokeStyle = accent;
        ctx.lineWidth = 3.2 * baseUnit;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
        ctx.stroke();
        ctx.restore();

        // Glowing focal point at live frontier
        const tip = pts[pts.length - 1];
        ctx.fillStyle = '#FACC15';
        ctx.beginPath();
        ctx.arc(tip.x, tip.y, 6 * baseUnit, 0, Math.PI * 2);
        ctx.fill();
      }

      if (layer.subtitle) {
        ctx.font = `600 ${Math.round(12 * baseUnit * layer.scale)}px Cairo, system-ui, sans-serif`;
        ctx.fillStyle = '#94A3B8';
        ctx.fillText(layer.subtitle, 0, boxH / 2 - 18 * baseUnit, boxW - 36 * baseUnit);
      }
      ctx.direction = 'inherit';
      break;
    }

    case 'opus_timeline_steps': {
      const steps = (
        layer.items && layer.items.length > 0
          ? layer.items
          : ['الفكرة', 'الهيكلة', 'التحريك', 'الإخراج']
      ).slice(0, 5);
      const isAr = hasArabicText(`${layer.title || ''} ${steps.join(' ')}`);
      const boxW = Math.min(canvasW * 0.88, 660 * baseUnit * layer.scale);
      const boxH = 175 * baseUnit * layer.scale;
      const accent = layer.accentColor || '#D97757';
      const elapsed = Math.max(0, sceneTimeSec - layer.startTime);

      drawElevatedShadowPanel(
        ctx,
        -boxW / 2,
        -boxH / 2,
        boxW,
        boxH,
        18 * baseUnit,
        layer.bgColor || 'rgba(15, 23, 42, 0.9)',
        'rgba(148, 163, 184, 0.24)',
        1.5 * baseUnit,
        baseUnit,
        elev,
        { isDark: true, accentGlow: accent }
      );

      ctx.direction = isAr ? 'rtl' : 'ltr';
      ctx.textAlign = 'center';
      ctx.font = `800 ${Math.round(fontSize * 0.65)}px Cairo, system-ui, sans-serif`;
      ctx.fillStyle = '#F8FAFC';
      ctx.fillText(layer.title || (isAr ? 'خارطة الطريق' : 'Execution Roadmap'), 0, -boxH / 2 + 28 * baseUnit, boxW - 36 * baseUnit);

      const spanW = boxW - 110 * baseUnit;
      const startX = isAr ? spanW / 2 : -spanW / 2;
      const endX = isAr ? -spanW / 2 : spanW / 2;
      const spineY = 4 * baseUnit;
      const spineP = easeOutCubic(clamp01(elapsed / 1.1));

      // Background spine
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
      ctx.lineWidth = 3 * baseUnit;
      ctx.beginPath();
      ctx.moveTo(startX, spineY);
      ctx.lineTo(endX, spineY);
      ctx.stroke();

      // Animated progress spine
      ctx.strokeStyle = accent;
      ctx.beginPath();
      ctx.moveTo(startX, spineY);
      ctx.lineTo(startX + (endX - startX) * spineP, spineY);
      ctx.stroke();

      steps.forEach((step, idx) => {
        const u = steps.length === 1 ? 0.5 : idx / (steps.length - 1);
        const sx = startX + (endX - startX) * u;
        const sp = springEase(clamp01((elapsed - idx * 0.22) / 0.45));
        if (sp <= 0.02) return;

        ctx.save();
        ctx.translate(sx, spineY);
        ctx.scale(sp, sp);
        ctx.shadowColor = 'rgba(2, 6, 23, 0.55)';
        ctx.shadowBlur = 10 * baseUnit;
        ctx.shadowOffsetX = 3 * baseUnit;
        ctx.shadowOffsetY = 4 * baseUnit;
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(0, 0, 16 * baseUnit, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2.2 * baseUnit;
        ctx.stroke();

        ctx.font = `900 ${Math.round(13 * baseUnit * layer.scale)}px ui-monospace, sans-serif`;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(String(idx + 1), 0, 1 * baseUnit);
        ctx.restore();

        ctx.font = `700 ${Math.round(13 * baseUnit * layer.scale)}px Cairo, system-ui, sans-serif`;
        ctx.fillStyle = '#E2E8F0';
        ctx.fillText(step, sx, spineY + 38 * baseUnit, (spanW / Math.max(2, steps.length)) + 16 * baseUnit);
      });
      ctx.direction = 'inherit';
      break;
    }

    case 'opus_comparison_split': {
      const items = (
        layer.items && layer.items.length >= 2
          ? layer.items
          : ['الطريقة التقليدية :: بطيء ومتكرر', 'كلود أوبوس :: ذكاء هندسي متكامل']
      ).slice(0, 4);
      const isAr = hasArabicText(`${layer.title || ''} ${items.join(' ')}`);
      const boxW = Math.min(canvasW * 0.86, 610 * baseUnit * layer.scale);
      const boxH = 240 * baseUnit * layer.scale;
      const accent = layer.accentColor || '#D97757';
      const colW = (boxW - 22 * baseUnit) / 2;

      ctx.direction = isAr ? 'rtl' : 'ltr';
      ctx.textAlign = 'center';
      if (layer.title) {
        ctx.font = `800 ${Math.round(fontSize * 0.68)}px Cairo, system-ui, sans-serif`;
        ctx.fillStyle = layer.color || '#F8FAFC';
        ctx.fillText(layer.title, 0, -boxH / 2 - 20 * baseUnit, boxW);
      }

      const leftList = items.slice(0, Math.ceil(items.length / 2));
      const rightList = items.slice(Math.ceil(items.length / 2));

      // Recessed Traditional Panel (zLayer 0) vs Elevated Opus Panel (zLayer + 1)
      const leftElev = computePhysicsElevationShadow({
        zLayer: Math.max(0, zLayer - 1),
        timeSec: sceneTimeSec,
        enterP: prog.enterP,
        shadowDepth: shadowDepth * 0.75,
        baseUnit,
        isDarkBackdrop: true,
        seed: layerSeed + 1,
      });
      const rightElev = computePhysicsElevationShadow({
        zLayer: Math.min(3, zLayer + 1),
        timeSec: sceneTimeSec,
        enterP: prog.enterP,
        shadowDepth,
        baseUnit,
        isDarkBackdrop: true,
        seed: layerSeed + 9,
      });

      drawElevatedShadowPanel(
        ctx,
        -boxW / 2,
        -boxH / 2,
        colW,
        boxH,
        16 * baseUnit,
        'rgba(30, 41, 59, 0.84)',
        'rgba(148, 163, 184, 0.28)',
        1.6 * baseUnit,
        baseUnit,
        leftElev,
        { isDark: true }
      );

      drawElevatedShadowPanel(
        ctx,
        boxW / 2 - colW,
        -boxH / 2 - 6 * baseUnit,
        colW,
        boxH,
        16 * baseUnit,
        layer.bgColor || 'rgba(15, 23, 42, 0.95)',
        accent,
        2.4 * baseUnit,
        baseUnit,
        rightElev,
        { isDark: true, accentGlow: accent }
      );

      ctx.font = `800 ${Math.round(14 * baseUnit * layer.scale)}px Cairo, system-ui, sans-serif`;
      ctx.fillStyle = '#94A3B8';
      ctx.fillText(isAr ? 'قبل' : 'BEFORE', -boxW / 2 + colW / 2, -boxH / 2 + 28 * baseUnit);
      ctx.fillStyle = accent;
      ctx.fillText(isAr ? 'بأسلوب أوبوس' : 'CLAUDE OPUS', boxW / 2 - colW / 2, -boxH / 2 + 22 * baseUnit);

      leftList.forEach((txt, i) => {
        ctx.font = `600 ${Math.round(15 * baseUnit * layer.scale)}px Cairo, system-ui, sans-serif`;
        ctx.fillStyle = '#CBD5E1';
        ctx.fillText(`• ${txt}`, -boxW / 2 + colW / 2, -16 * baseUnit + i * 44 * baseUnit, colW - 26 * baseUnit);
      });
      rightList.forEach((txt, i) => {
        ctx.font = `700 ${Math.round(15 * baseUnit * layer.scale)}px Cairo, system-ui, sans-serif`;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(`✓ ${txt}`, boxW / 2 - colW / 2, -22 * baseUnit + i * 44 * baseUnit, colW - 26 * baseUnit);
      });
      ctx.direction = 'inherit';
      break;
    }

    case 'opus_metric_hero': {
      const target = layer.numericValue ?? 10;
      const elapsed = Math.max(0, sceneTimeSec - layer.startTime);
      const countP = springEase(clamp01(elapsed / 1.15));
      const val = Math.round(target * clamp01(countP));
      const accent = layer.accentColor || '#D97757';
      const radius = 104 * baseUnit * layer.scale;

      // Rotating outer dashed orbital arc
      ctx.save();
      ctx.rotate(elapsed * 0.45);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.4 * baseUnit;
      ctx.setLineDash([18 * baseUnit, 12 * baseUnit]);
      ctx.beginPath();
      ctx.arc(0, 0, radius + 16 * baseUnit, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Offset dark circular cast shadow underneath hero badge
      ctx.fillStyle = `rgba(2, 6, 23, ${Math.min(0.55, elev.plateAlpha + 0.12).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(elev.plateOffsetDx, elev.plateOffsetDy, radius, 0, Math.PI * 2);
      ctx.fill();

      // Core sleek badge with directional shadow
      ctx.save();
      ctx.shadowColor = `rgba(2, 6, 23, ${elev.keyShadowAlpha.toFixed(3)})`;
      ctx.shadowBlur = elev.keyShadowBlur;
      ctx.shadowOffsetX = elev.keyShadowDx;
      ctx.shadowOffsetY = elev.keyShadowDy;
      ctx.fillStyle = layer.bgColor || 'rgba(15, 23, 42, 0.94)';
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = 'rgba(248, 250, 252, 0.24)';
      ctx.lineWidth = 2 * baseUnit;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.stroke();

      ctx.font = `900 ${Math.round(fontSize * 1.45)}px ui-monospace, Cairo, sans-serif`;
      ctx.fillStyle = accent;
      ctx.fillText(`${layer.numericPrefix || ''}${val}${layer.numericSuffix ?? 'x'}`, 0, -10 * baseUnit);

      ctx.font = `700 ${Math.round(15 * baseUnit * layer.scale)}px Cairo, system-ui, sans-serif`;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(layer.title || 'Speedup', 0, 34 * baseUnit, radius * 1.7);
      if (layer.subtitle) {
        ctx.font = `500 ${Math.round(13 * baseUnit * layer.scale)}px Cairo, system-ui, sans-serif`;
        ctx.fillStyle = layer.color || '#94A3B8';
        ctx.fillText(layer.subtitle, 0, radius + 36 * baseUnit);
      }
      break;
    }

    case 'collage_cutout_card': {
      const cardW = Math.min(canvasW * 0.62, 430 * baseUnit * layer.scale);
      const cardH = (layer.items && layer.items.length > 0 ? 180 : 128) * baseUnit * layer.scale;
      const accent = layer.accentColor || '#D97706';
      const isAr = hasArabicText(`${layer.title || ''} ${layer.subtitle || ''} ${(layer.items || []).join(' ')}`);

      // Hard cutout paper shadow + slight editorial tilt
      ctx.save();
      ctx.rotate(-0.025);
      ctx.fillStyle = 'rgba(28, 25, 23, 0.24)';
      ctx.fillRect(-cardW / 2 + 8 * baseUnit, -cardH / 2 + 10 * baseUnit, cardW, cardH);

      // Torn archival parchment card body
      ctx.fillStyle = layer.bgColor || '#FFFDF7';
      ctx.strokeStyle = '#D6C7B2';
      ctx.lineWidth = 2 * baseUnit;
      ctx.beginPath();
      const teeth = 18;
      ctx.moveTo(-cardW / 2, -cardH / 2);
      ctx.lineTo(cardW / 2, -cardH / 2);
      ctx.lineTo(cardW / 2, cardH / 2);
      for (let t = teeth; t >= 0; t--) {
        const tx = -cardW / 2 + (t / teeth) * cardW;
        const ty = cardH / 2 + (t % 2 === 0 ? 3.5 : -2.5) * baseUnit;
        ctx.lineTo(tx, ty);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Masking tape strips on top corners
      const drawTape = (tx: number, ty: number, rot: number) => {
        ctx.save();
        ctx.translate(tx, ty);
        ctx.rotate(rot);
        ctx.fillStyle = 'rgba(253, 224, 71, 0.72)';
        ctx.strokeStyle = 'rgba(202, 138, 4, 0.35)';
        ctx.lineWidth = 1;
        ctx.fillRect(-28 * baseUnit, -9 * baseUnit, 56 * baseUnit, 18 * baseUnit);
        ctx.strokeRect(-28 * baseUnit, -9 * baseUnit, 56 * baseUnit, 18 * baseUnit);
        ctx.restore();
      };
      drawTape(-cardW / 2 + 34 * baseUnit, -cardH / 2 + 2 * baseUnit, -0.32);
      drawTape(cardW / 2 - 34 * baseUnit, -cardH / 2 + 2 * baseUnit, 0.28);

      // Marker highlight bar behind headline
      const hlW = Math.min(cardW - 44 * baseUnit, Math.max(120 * baseUnit, (layer.title?.length || 8) * 14 * baseUnit));
      ctx.fillStyle = `${accent}3A`;
      ctx.fillRect(-hlW / 2, -cardH / 2 + 28 * baseUnit, hlW, 24 * baseUnit);

      ctx.direction = isAr ? 'rtl' : 'ltr';
      ctx.textAlign = 'center';
      ctx.font = `900 ${Math.round(fontSize * 0.86)}px Cairo, Georgia, serif`;
      ctx.fillStyle = layer.color || '#1C1917';
      ctx.fillText(layer.title || (isAr ? 'وثيقة أرشيفية' : 'Archival Evidence'), 0, -cardH / 2 + 39 * baseUnit, cardW - 36 * baseUnit);

      if (layer.subtitle) {
        ctx.font = `600 ${Math.round(fontSize * 0.56)}px Cairo, Georgia, serif`;
        ctx.fillStyle = '#44403C';
        ctx.fillText(layer.subtitle, 0, -cardH / 2 + 78 * baseUnit, cardW - 38 * baseUnit);
      }
      if (layer.items && layer.items.length > 0) {
        ctx.font = `700 ${Math.round(fontSize * 0.48)}px Cairo, system-ui, sans-serif`;
        ctx.fillStyle = '#57534E';
        layer.items.slice(0, 2).forEach((item, i) => {
          ctx.fillText(`✦ ${item}`, 0, -cardH / 2 + (112 + i * 26) * baseUnit, cardW - 42 * baseUnit);
        });
      }
      ctx.direction = 'inherit';
      ctx.restore();
      break;
    }

    case 'doodle_sketch_note': {
      const boxW = Math.min(canvasW * 0.64, 420 * baseUnit * layer.scale);
      const boxH = 148 * baseUnit * layer.scale;
      const accent = layer.accentColor || '#2563EB';
      const ink = layer.color || '#0F172A';
      const isAr = hasArabicText(`${layer.title || ''} ${layer.subtitle || ''}`);
      const drawP = springEase(clamp01((sceneTimeSec - layer.startTime) / Math.max(0.35, layer.enterDuration || 0.7)));

      ctx.save();
      // White marker-board backing
      drawRoundedRect(ctx, -boxW / 2, -boxH / 2, boxW, boxH, 12 * baseUnit);
      ctx.fillStyle = layer.bgColor || 'rgba(255, 255, 255, 0.92)';
      ctx.fill();

      // Double hand-drawn sketchy ink rectangle
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2.6 * baseUnit;
      ctx.setLineDash([drawP * (boxW * 2 + boxH * 2), 9999]);
      ctx.strokeRect(-boxW / 2, -boxH / 2, boxW, boxH);
      ctx.lineWidth = 1.4 * baseUnit;
      ctx.strokeStyle = `${accent}AA`;
      ctx.strokeRect(-boxW / 2 + 5 * baseUnit, -boxH / 2 + 5 * baseUnit, boxW - 10 * baseUnit, boxH - 10 * baseUnit);
      ctx.setLineDash([]);

      // Hand-drawn lightbulb / star doodle corner
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.2 * baseUnit;
      ctx.beginPath();
      ctx.arc(-boxW / 2 + 30 * baseUnit, -boxH / 2 + 30 * baseUnit, 11 * baseUnit, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-boxW / 2 + 30 * baseUnit, -boxH / 2 + 12 * baseUnit);
      ctx.lineTo(-boxW / 2 + 30 * baseUnit, -boxH / 2 + 6 * baseUnit);
      ctx.moveTo(-boxW / 2 + 44 * baseUnit, -boxH / 2 + 20 * baseUnit);
      ctx.lineTo(-boxW / 2 + 50 * baseUnit, -boxH / 2 + 16 * baseUnit);
      ctx.stroke();

      ctx.direction = isAr ? 'rtl' : 'ltr';
      ctx.textAlign = 'center';
      ctx.font = `900 ${Math.round(fontSize * 0.85)}px Cairo, system-ui, sans-serif`;
      ctx.fillStyle = ink;
      ctx.fillText(layer.title || (isAr ? 'ملاحظة مهمة على السبورة' : 'Sketchbook Concept'), 0, -16 * baseUnit, boxW - 56 * baseUnit);

      // Sketchy underline wave under title
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3 * baseUnit;
      ctx.beginPath();
      const uw = Math.min(boxW * 0.68, 220 * baseUnit) * drawP;
      ctx.moveTo(-uw / 2, 10 * baseUnit);
      ctx.quadraticCurveTo(0, 4 * baseUnit, uw / 2, 10 * baseUnit);
      ctx.stroke();

      if (layer.subtitle) {
        ctx.font = `700 ${Math.round(fontSize * 0.56)}px Cairo, system-ui, sans-serif`;
        ctx.fillStyle = '#334155';
        ctx.fillText(layer.subtitle, 0, 38 * baseUnit, boxW - 44 * baseUnit);
      }
      ctx.direction = 'inherit';
      ctx.restore();
      break;
    }

    case 'comic_action_burst': {
      const spikes = 14;
      const outerX = 168 * baseUnit * layer.scale;
      const outerY = 88 * baseUnit * layer.scale;
      const innerX = 122 * baseUnit * layer.scale;
      const innerY = 60 * baseUnit * layer.scale;
      const accent = layer.accentColor || '#FACC15';
      const secColor = layer.bgColor || '#EF4444';
      const isAr = hasArabicText(layer.title || '');

      ctx.save();
      ctx.rotate(-0.06);
      // Hard black comic offset drop shadow
      ctx.fillStyle = '#09090B';
      ctx.beginPath();
      for (let i = 0; i < spikes * 2; i++) {
        const rx = i % 2 === 0 ? outerX : innerX;
        const ry = i % 2 === 0 ? outerY : innerY;
        const a = (i * Math.PI) / spikes;
        const px = Math.cos(a) * rx + 8 * baseUnit;
        const py = Math.sin(a) * ry + 8 * baseUnit;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();

      // Main comic burst gradient
      const burstGrad = ctx.createRadialGradient(0, 0, 14 * baseUnit, 0, 0, outerX);
      burstGrad.addColorStop(0, accent);
      burstGrad.addColorStop(1, secColor);
      ctx.fillStyle = burstGrad;
      ctx.strokeStyle = '#09090B';
      ctx.lineWidth = 4 * baseUnit;
      ctx.beginPath();
      for (let i = 0; i < spikes * 2; i++) {
        const rx = i % 2 === 0 ? outerX : innerX;
        const ry = i % 2 === 0 ? outerY : innerY;
        const a = (i * Math.PI) / spikes;
        const px = Math.cos(a) * rx;
        const py = Math.sin(a) * ry;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.direction = isAr ? 'rtl' : 'ltr';
      ctx.textAlign = 'center';
      ctx.font = `900 ${Math.round(fontSize * 0.96)}px Cairo, Impact, sans-serif`;
      ctx.lineWidth = 5 * baseUnit;
      ctx.strokeStyle = '#09090B';
      const caption = layer.title || (isAr ? 'مفاجأة القصة!' : 'PLOT TWIST!');
      ctx.strokeText(caption, 0, -2 * baseUnit, outerX * 1.45);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(caption, 0, -2 * baseUnit, outerX * 1.45);

      if (layer.subtitle) {
        ctx.font = `800 ${Math.round(fontSize * 0.5)}px Cairo, sans-serif`;
        ctx.fillStyle = '#FEF08A';
        ctx.strokeStyle = '#09090B';
        ctx.lineWidth = 3 * baseUnit;
        ctx.strokeText(layer.subtitle, 0, 30 * baseUnit, outerX * 1.3);
        ctx.fillText(layer.subtitle, 0, 30 * baseUnit, outerX * 1.3);
      }
      ctx.direction = 'inherit';
      ctx.restore();
      break;
    }

    case 'kinetic_word_slam': {
      const rawWords = (layer.title || 'فكرة تغير قواعد اللعبة')
        .split(/\s+/)
        .filter(Boolean);
      const words = rawWords.length > 0 ? rawWords : ['KINETIC', 'MOTION'];
      const elapsed = Math.max(0, sceneTimeSec - layer.startTime);
      const spanSec = Math.max(1.4, (layer.endTime || 4) - layer.startTime);
      const wordInterval = Math.max(0.18, Math.min(0.45, (spanSec * 0.72) / Math.max(1, words.length)));
      const revealedCount = Math.max(1, Math.min(words.length, Math.floor(elapsed / wordInterval) + 1));
      const activeIdx = revealedCount - 1;
      const wordAge = clamp01((elapsed - activeIdx * wordInterval) / 0.18);
      const slamScale = 1 + (1 - easeOutBack(wordAge)) * 0.38;
      const accent = layer.accentColor || '#F43F5E';
      const isAr = hasArabicText(words.join(' '));
      const boxW = Math.min(canvasW * 0.84, 620 * baseUnit * layer.scale);

      ctx.save();
      // High-contrast kinetic ribbon behind active line
      ctx.fillStyle = layer.bgColor || 'rgba(15, 23, 42, 0.92)';
      drawRoundedRect(ctx, -boxW / 2, -62 * baseUnit, boxW, 124 * baseUnit, 14 * baseUnit);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3 * baseUnit;
      ctx.stroke();

      // Beat equalizer bars on left/right
      for (let b = 0; b < 4; b++) {
        const bh = (12 + Math.abs(Math.sin(sceneTimeSec * 9 + b * 1.3)) * 28) * baseUnit;
        ctx.fillStyle = accent;
        ctx.fillRect(-boxW / 2 + (18 + b * 9) * baseUnit, -bh / 2, 5 * baseUnit, bh);
        ctx.fillRect(boxW / 2 - (23 + b * 9) * baseUnit, -bh / 2, 5 * baseUnit, bh);
      }

      ctx.direction = isAr ? 'rtl' : 'ltr';
      ctx.textAlign = 'center';
      const visiblePhrase = words.slice(0, revealedCount).join(' ');
      ctx.save();
      ctx.scale(slamScale, slamScale);
      ctx.font = `900 ${Math.round(fontSize * 1.08)}px Cairo, Impact, sans-serif`;
      ctx.fillStyle = layer.color || '#FFFFFF';
      ctx.fillText(visiblePhrase, 0, -6 * baseUnit, boxW - 110 * baseUnit);
      ctx.restore();

      // Rhythm progress bar
      const ratio = revealedCount / words.length;
      ctx.fillStyle = 'rgba(255,255,255,0.14)';
      ctx.fillRect(-boxW * 0.36, 36 * baseUnit, boxW * 0.72, 6 * baseUnit);
      ctx.fillStyle = accent;
      ctx.fillRect(-boxW * 0.36, 36 * baseUnit, boxW * 0.72 * ratio, 6 * baseUnit);
      ctx.direction = 'inherit';
      ctx.restore();
      break;
    }

    case 'action_3d_hook_banner': {
      const boxW = Math.min(canvasW * 0.82, 560 * baseUnit * layer.scale);
      const boxH = 108 * baseUnit * layer.scale;
      const accent = layer.accentColor || '#06B6D4';
      const isAr = hasArabicText(`${layer.title || ''} ${layer.subtitle || ''}`);
      const pulse = 1 + Math.sin(sceneTimeSec * 7) * 0.025;

      ctx.save();
      ctx.scale(pulse, pulse);
      // 3D beveled arcade bottom extrusion slab
      ctx.fillStyle = '#0F172A';
      drawRoundedRect(ctx, -boxW / 2 + 6 * baseUnit, -boxH / 2 + 9 * baseUnit, boxW, boxH, 16 * baseUnit);
      ctx.fill();

      // Vibrant gradient face
      const g = ctx.createLinearGradient(-boxW / 2, 0, boxW / 2, 0);
      g.addColorStop(0, layer.bgColor || '#1E1B4B');
      g.addColorStop(1, '#312E81');
      drawRoundedRect(ctx, -boxW / 2, -boxH / 2, boxW, boxH, 16 * baseUnit);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3.2 * baseUnit;
      ctx.stroke();

      // 3D "5S HOOK" pill accent badge inside frame
      ctx.fillStyle = accent;
      drawRoundedRect(ctx, -boxW / 2 + 16 * baseUnit, -boxH / 2 + 14 * baseUnit, 84 * baseUnit, 24 * baseUnit, 6 * baseUnit);
      ctx.fill();
      ctx.font = `900 ${Math.round(12 * baseUnit * layer.scale)}px ui-monospace, Cairo, sans-serif`;
      ctx.fillStyle = '#0F172A';
      ctx.fillText('3D HOOK', -boxW / 2 + 58 * baseUnit, -boxH / 2 + 26 * baseUnit);

      ctx.direction = isAr ? 'rtl' : 'ltr';
      ctx.textAlign = 'center';
      ctx.font = `900 ${Math.round(fontSize * 0.92)}px Cairo, system-ui, sans-serif`;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(layer.title || (isAr ? 'افتتاحية أول 5 ثوانٍ!' : 'FIRST 5 SECONDS HOOK!'), 0, 2 * baseUnit, boxW - 44 * baseUnit);

      if (layer.subtitle) {
        ctx.font = `700 ${Math.round(fontSize * 0.5)}px Cairo, system-ui, sans-serif`;
        ctx.fillStyle = '#BAE6FD';
        ctx.fillText(layer.subtitle, 0, 32 * baseUnit, boxW - 44 * baseUnit);
      }
      ctx.direction = 'inherit';
      ctx.restore();
      break;
    }
  }

  if (isSelected) {
    ctx.strokeStyle = '#2563EB';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.strokeRect(-100 * baseUnit, -42 * baseUnit, 200 * baseUnit, 84 * baseUnit);
  }
  ctx.restore();
}

// ============================================================================
// BACKGROUND & CAMERA RENDERER
// ============================================================================
const sceneBgImageCache = new Map<string, HTMLImageElement>();

function getCachedSceneBgImage(url?: string): HTMLImageElement | null {
  if (!url || typeof Image === 'undefined') return null;
  let img = sceneBgImageCache.get(url);
  if (!img) {
    if (sceneBgImageCache.size >= 40) {
      const oldestKey = sceneBgImageCache.keys().next().value;
      if (oldestKey) sceneBgImageCache.delete(oldestKey);
    }
    img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = url;
    sceneBgImageCache.set(url, img);
  }
  return img.complete && img.naturalWidth > 0 ? img : null;
}

export async function preloadSceneBackgroundImages(scenes: StickmanMotionScene[]): Promise<void> {
  if (typeof Image === 'undefined') return;
  const urls = Array.from(new Set(scenes.map((s) => s.customBgImageUrl).filter((u): u is string => Boolean(u))));
  await Promise.all(
    urls.map(
      (url) =>
        new Promise<void>((resolve) => {
          const existing = getCachedSceneBgImage(url);
          if (existing) {
            resolve();
            return;
          }
          const img = sceneBgImageCache.get(url);
          if (!img) {
            resolve();
            return;
          }
          const timer = setTimeout(() => resolve(), 5000);
          const done = () => {
            clearTimeout(timer);
            resolve();
          };
          img.addEventListener('load', done, { once: true });
          img.addEventListener('error', done, { once: true });
        })
    )
  );
}

function drawStudioBackground(
  ctx: CanvasRenderingContext2D,
  scene: StickmanMotionScene,
  W: number,
  H: number,
  elapsedSec: number,
  forceTransparent: boolean
) {
  if (forceTransparent || scene.backgroundId === 'transparent') {
    ctx.clearRect(0, 0, W, H);
    return;
  }

  const customImg = getCachedSceneBgImage(scene.customBgImageUrl);
  if (customImg) {
    const iw = customImg.naturalWidth || W;
    const ih = customImg.naturalHeight || H;
    const scale = Math.max(W / iw, H / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (W - dw) / 2;
    const dy = (H - dh) / 2;
    ctx.drawImage(customImg, dx, dy, dw, dh);
    // Subtle ground warmth wash & contrast separation so animated foreground characters pop crisply
    const wash = ctx.createLinearGradient(0, H * 0.58, 0, H);
    wash.addColorStop(0, 'rgba(15, 23, 42, 0)');
    wash.addColorStop(1, 'rgba(15, 23, 42, 0.24)');
    ctx.fillStyle = wash;
    ctx.fillRect(0, H * 0.58, W, H * 0.42);
    return;
  }

  if (drawExtraStudioBackdrop(ctx, scene.backgroundId, W, H, elapsedSec)) {
    return;
  }

  if (isStickmanChannel(scene.backgroundId)) {
    let numericSeed = 17;
    for (let i = 0; i < scene.id.length; i++) {
      numericSeed = ((numericSeed * 31) + scene.id.charCodeAt(i)) >>> 0;
    }
    drawStickmanBackdrop(ctx, scene.backgroundId, W, H, elapsedSec, numericSeed, scene.customAccent);
    return;
  }

  ctx.save();
  switch (scene.backgroundId) {
    case 'chroma_green':
      ctx.fillStyle = scene.customBgColor || '#00B140';
      ctx.fillRect(0, 0, W, H);
      break;
    case 'chroma_blue':
      ctx.fillStyle = scene.customBgColor || '#0047AB';
      ctx.fillRect(0, 0, W, H);
      break;
    case 'solid_white':
      ctx.fillStyle = scene.customBgColor || '#FFFFFF';
      ctx.fillRect(0, 0, W, H);
      break;
    case 'solid_dark':
      ctx.fillStyle = scene.customBgColor || '#0F172A';
      ctx.fillRect(0, 0, W, H);
      break;
    case 'grid_blueprint': {
      ctx.fillStyle = scene.customBgColor || '#0B2545';
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.16)';
      ctx.lineWidth = 1;
      const step = Math.max(32, Math.round(W / 28));
      for (let x = 0; x < W; x += step) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y < H; y += step) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }
      break;
    }
    case 'spotlight_noir': {
      ctx.fillStyle = '#09090B';
      ctx.fillRect(0, 0, W, H);
      const grad = ctx.createRadialGradient(W * 0.5, H * 0.42, W * 0.04, W * 0.5, H * 0.48, W * 0.62);
      grad.addColorStop(0, 'rgba(255, 241, 214, 0.3)');
      grad.addColorStop(0.48, 'rgba(245, 158, 11, 0.08)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0.92)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
      break;
    }
    case 'warm_studio': {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#FDF8F3');
      g.addColorStop(0.7, '#F2E5D5');
      g.addColorStop(1, '#E4CEB5');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      break;
    }
    case 'sky_horizon': {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#7DD3FC');
      g.addColorStop(0.68, '#E0F2FE');
      g.addColorStop(0.69, '#86EFAC');
      g.addColorStop(1, '#4ADE80');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      // Soft clouds drifting
      ctx.fillStyle = 'rgba(255,255,255,0.78)';
      for (let i = 0; i < 3; i++) {
        const cx = ((i * W * 0.4 + elapsedSec * 16) % (W + 220)) - 110;
        const cy = H * (0.18 + (i % 2) * 0.12);
        ctx.beginPath();
        ctx.ellipse(cx, cy, 58, 22, 0, 0, Math.PI * 2);
        ctx.ellipse(cx + 36, cy - 10, 42, 20, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'neon_stage': {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#09071A');
      g.addColorStop(0.68, '#171036');
      g.addColorStop(1, '#09071A');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      // Perspective floor grid
      const horizonY = H * scene.groundY;
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.34)';
      ctx.lineWidth = 1.6;
      for (let i = -8; i <= 8; i++) {
        ctx.beginPath();
        ctx.moveTo(W * 0.5 + i * 35, horizonY);
        ctx.lineTo(W * 0.5 + i * 190, H);
        ctx.stroke();
      }
      for (let r = 1; r <= 6; r++) {
        const p = Math.pow(r / 6, 1.7);
        const y = horizonY + p * (H - horizonY);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }
      break;
    }
  }
  ctx.restore();
}

export interface RenderFrameOptions {
  width: number;
  height: number;
  studioMode?: StudioRenderMode;
  enable3DPhysics?: boolean;
  transparent?: boolean;
  onionSkin?: boolean;
  selectedActorId?: string | null;
  selectedLayerId?: string | null;
  selectedObjectId?: string | null;
  showSafeGuides?: boolean;
  /** Enables cinema-grade rim lighting, bloom & filmic mastering pass (default true for non-transparent output). */
  cinemaGrade?: boolean;
}

/**
 * Renders a single frame of a StickmanMotionScene at `sceneTimeSec`.
 * Used identically for live preview, PNG snapshots, sprite sheets, and MP4/WebM export.
 */
export function renderStickmanMotionFrame(
  ctx: CanvasRenderingContext2D,
  scene: StickmanMotionScene,
  sceneTimeSec: number,
  opts: RenderFrameOptions
) {
  const { width: W, height: H, transparent = false, onionSkin = false } = opts;
  try {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
  } catch {
    // ignore minimal mock contexts in headless tests
  }
  const resolvedStudioMode: StudioRenderMode =
    opts.studioMode ||
    scene.studioMode ||
    (isPixar2DBackground(scene.backgroundId)
      ? 'pixar_2d'
      : isGhibliBackground(scene.backgroundId)
        ? 'ghibli_2d'
        : isOpusBackground(scene.backgroundId)
          ? 'opus_motion'
          : isStickman3DBackground(scene.backgroundId)
            ? 'stickman_3d'
            : isLegoBackground(scene.backgroundId)
              ? 'lego_3d'
              : isJournalistBackground(scene.backgroundId)
                ? 'journalist'
                : isSonnetStyleBackground(scene.backgroundId)
                  ? 'sonnet_styles'
                  : 'stickman');
  const dur = Math.max(0.5, scene.durationSec);
  const p = clamp01(sceneTimeSec / dur);
  const strength = clamp01(scene.cameraStrength);

  drawStudioBackground(ctx, scene, W, H, sceneTimeSec, transparent);

  // Camera transform
  ctx.save();
  let camScale = 1;
  let camX = 0;
  let camY = 0;
  if (scene.camera === 'zoom_in') camScale = 1 + p * 0.14 * strength;
  if (scene.camera === 'zoom_out') camScale = 1.14 - p * 0.14 * strength;
  if (scene.camera === 'pan_ltr') {
    camScale = 1 + 0.1 * strength;
    camX = (-0.5 + p) * W * 0.08 * strength;
  }
  if (scene.camera === 'pan_rtl') {
    camScale = 1 + 0.1 * strength;
    camX = (0.5 - p) * W * 0.08 * strength;
  }
  if (scene.camera === 'dramatic_push') camScale = 1 + easeOutCubic(p) * 0.24 * strength;
  if (scene.camera === 'handheld_drift') {
    camScale = 1 + 0.04 * strength;
    camX = Math.sin(sceneTimeSec * 1.9) * 10 * strength;
    camY = Math.cos(sceneTimeSec * 1.4) * 7 * strength;
  }
  if (scene.camera === 'shake_impact') {
    const decay = Math.max(0, 1 - p * 2.2);
    camX = Math.sin(sceneTimeSec * 48) * 14 * decay * strength;
    camY = Math.cos(sceneTimeSec * 56) * 10 * decay * strength;
  }

  ctx.translate(W / 2 + camX, H / 2 + camY);
  ctx.scale(camScale, camScale);
  ctx.translate(-W / 2, -H / 2);

  // Thematic story environment layer (blends harmoniously with locked style; skipped when a custom AI backdrop image is loaded)
  const bgMeta = getBackgroundMeta(scene.backgroundId);
  const accentForScene = scene.customAccent || scene.actors[0]?.accentColor || bgMeta.defaultAccent;
  const hasLoadedAiBackdrop = Boolean(getCachedSceneBgImage(scene.customBgImageUrl));
  if (!transparent && scene.backgroundId !== 'transparent' && !hasLoadedAiBackdrop) {
    drawSceneSettingLayer(ctx, scene.setting, W, H, scene.groundY, sceneTimeSec, bgMeta.isDark, accentForScene);
  }

  // Real Three.js 3D & Deterministic Physics Depth Backdrop Overlay (composite onto video frame)
  const effectiveThreePreset = resolveEffectiveThreePreset(scene.threePreset, resolvedStudioMode);
  const isKeyingBg =
    transparent ||
    scene.backgroundId === 'transparent' ||
    scene.backgroundId === 'chroma_green' ||
    scene.backgroundId === 'chroma_blue';
  if (opts.enable3DPhysics !== false && !isKeyingBg && effectiveThreePreset !== 'none') {
    const layerText = Array.isArray(scene.layers)
      ? scene.layers
          .map((l) => `${l.title || ''} ${l.subtitle || ''}`)
          .join(' ')
      : '';
    renderThreeVideoBackdropOverlay(ctx, {
      width: W,
      height: H,
      timeSec: sceneTimeSec,
      seed: scene.id || scene.title || resolvedStudioMode,
      preset: effectiveThreePreset,
      accentColor: accentForScene,
      isDark: bgMeta.isDark,
      intensity: scene.threeIntensity ?? 0.9,
      opacity:
        resolvedStudioMode === 'opus_motion' ||
        resolvedStudioMode === 'stickman_3d' ||
        resolvedStudioMode === 'lego_3d' ||
        (resolvedStudioMode === 'sonnet_styles' && scene.backgroundId === 'yt_action_3d_grid')
          ? 0.92
          : 0.72,
      threeObjects: scene.threeObjects,
      sceneText: `${scene.title || ''} ${scene.notes || ''} ${layerText}`,
      setting: scene.setting,
      backgroundId: scene.backgroundId,
      studioMode: resolvedStudioMode,
    });
  }

  // Ground contact ambient band & horizon line for crisp 2D/3D grounding
  if (!isKeyingBg) {
    const gy = H * scene.groundY;
    ctx.save();
    const contactShade = ctx.createLinearGradient(0, gy - H * 0.015, 0, gy + H * 0.07);
    contactShade.addColorStop(0, 'rgba(15, 23, 42, 0)');
    contactShade.addColorStop(0.28, bgMeta.isDark ? 'rgba(2, 6, 23, 0.24)' : 'rgba(15, 23, 42, 0.09)');
    contactShade.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = contactShade;
    ctx.fillRect(0, gy - H * 0.015, W, H * 0.085);
    ctx.restore();
  }
  if (scene.showGroundLine && !transparent && scene.backgroundId !== 'transparent') {
    const gy = H * scene.groundY;
    ctx.save();
    ctx.strokeStyle = bgMeta.isDark ? 'rgba(248, 250, 252, 0.28)' : 'rgba(15, 23, 42, 0.22)';
    ctx.lineWidth = Math.max(2, H * 0.004);
    ctx.beginPath();
    ctx.moveTo(W * 0.06, gy);
    ctx.lineTo(W * 0.94, gy);
    ctx.stroke();
    ctx.restore();
  }

  // Background stage objects (behind actors)
  if (Array.isArray(scene.stageObjects)) {
    for (const obj of scene.stageObjects) {
      if ((obj.layerOrder || 'back') === 'back') {
        drawStageObject(ctx, obj, W, H, sceneTimeSec, bgMeta.defaultStroke, accentForScene, opts.selectedObjectId === obj.id);
      }
    }
  }

  // Background cinematic FX & particle layers
  if (!transparent && scene.backgroundId !== 'transparent' && scene.cinematicFx && scene.cinematicFx !== 'none') {
    drawCinematicFxLayer(ctx, scene.cinematicFx, W, H, sceneTimeSec, accentForScene, bgMeta.isDark);
  }
  for (const layer of scene.layers) {
    if (layer.kind === 'particles' || layer.kind === 'speed_lines') {
      drawMotionLayer(ctx, layer, W, H, sceneTimeSec, opts.selectedLayerId === layer.id, bgMeta.isDark);
    }
  }

  // Onion-skin ghost silhouettes
  if (onionSkin) {
    for (const actor of scene.actors) {
      if (sceneTimeSec > 0.16) {
        drawStickmanActor(ctx, actor, W, H, sceneTimeSec - 0.16, scene.whiteboardDrawDuration, {
          isGhost: true,
          ghostColor: '#A855F7',
          studioMode: resolvedStudioMode,
          backgroundId: scene.backgroundId,
        });
      }
      if (sceneTimeSec > 0.08) {
        drawStickmanActor(ctx, actor, W, H, sceneTimeSec - 0.08, scene.whiteboardDrawDuration, {
          isGhost: true,
          ghostColor: '#06B6D4',
          studioMode: resolvedStudioMode,
          backgroundId: scene.backgroundId,
        });
      }
    }
  }

  // Actors
  for (const actor of scene.actors) {
    drawStickmanActor(ctx, actor, W, H, sceneTimeSec, scene.whiteboardDrawDuration, {
      isSelected: opts.selectedActorId === actor.id,
      studioMode: resolvedStudioMode,
      backgroundId: scene.backgroundId,
    });
  }

  // Foreground stage objects (in front of actors)
  if (Array.isArray(scene.stageObjects)) {
    for (const obj of scene.stageObjects) {
      if (obj.layerOrder === 'front') {
        drawStageObject(ctx, obj, W, H, sceneTimeSec, bgMeta.defaultStroke, accentForScene, opts.selectedObjectId === obj.id);
      }
    }
  }

  // Foreground motion graphic layers sorted strictly by depth zLayer (0 -> 1 -> 2 -> 3)
  const orderedFgLayers = scene.layers
    .filter((l) => l.kind !== 'particles' && l.kind !== 'speed_lines')
    .sort((a, b) => (a.zLayer ?? getDefaultZLayerForKind(a.kind)) - (b.zLayer ?? getDefaultZLayerForKind(b.kind)));
  for (const layer of orderedFgLayers) {
    drawMotionLayer(ctx, layer, W, H, sceneTimeSec, opts.selectedLayerId === layer.id, bgMeta.isDark);
  }

  ctx.restore();

  // Optional vignette
  if (scene.showVignette && !transparent && scene.backgroundId !== 'transparent') {
    const vig = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.34, W / 2, H / 2, Math.max(W, H) * 0.72);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(0,0,0,0.34)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);
  }

  // Opus 5.6 Editorial Cinema Grade (volumetric light shafts, horizon sheen, filmic rim & editorial corner ticks)
  const isKeyingExport =
    transparent ||
    scene.backgroundId === 'transparent' ||
    scene.backgroundId === 'chroma_green' ||
    scene.backgroundId === 'chroma_blue';
  if (opts.cinemaGrade !== false && !isKeyingExport) {
    ctx.save();
    // Subtle overhead cinema key sheen for crisp perceived contrast
    const keySheen = ctx.createLinearGradient(0, 0, 0, H * 0.36);
    keySheen.addColorStop(
      0,
      resolvedStudioMode === 'stickman_3d'
        ? 'rgba(125, 211, 252, 0.085)'
        : resolvedStudioMode === 'lego_3d'
          ? 'rgba(255, 252, 235, 0.095)'
          : resolvedStudioMode === 'pixar_2d'
            ? 'rgba(255, 243, 214, 0.105)'
            : resolvedStudioMode === 'opus_motion'
              ? 'rgba(217, 119, 87, 0.075)'
              : 'rgba(255, 255, 255, 0.05)'
    );
    keySheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = keySheen;
    ctx.fillRect(0, 0, W, H * 0.36);

    // Delicate diagonal volumetric light shafts for depth & cinematic atmosphere
    if (
      resolvedStudioMode === 'opus_motion' ||
      resolvedStudioMode === 'pixar_2d' ||
      resolvedStudioMode === 'ghibli_2d' ||
      resolvedStudioMode === 'stickman_3d'
    ) {
      for (let i = 0; i < 3; i++) {
        const sway = Math.sin(sceneTimeSec * 0.32 + i * 1.6) * W * 0.025;
        const bx = W * (0.14 + i * 0.28) + sway;
        const bw = W * 0.11;
        const beamGrad = ctx.createLinearGradient(bx, 0, bx + W * 0.18, H * 0.78);
        const beamAlpha =
          resolvedStudioMode === 'stickman_3d' ? 0.055 : bgMeta.isDark ? 0.048 : 0.038;
        beamGrad.addColorStop(
          0,
          resolvedStudioMode === 'stickman_3d'
            ? `rgba(125, 211, 252, ${beamAlpha})`
            : `rgba(255, 244, 214, ${beamAlpha})`
        );
        beamGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = beamGrad;
        ctx.beginPath();
        ctx.moveTo(bx, 0);
        ctx.lineTo(bx + bw, 0);
        ctx.lineTo(bx + bw + W * 0.2, H * 0.8);
        ctx.lineTo(bx + W * 0.14, H * 0.8);
        ctx.closePath();
        ctx.fill();
      }
    }

    // Soft side anamorphic rim light bloom tailored to the studio
    const rimGrad = ctx.createRadialGradient(
      W * (0.5 + Math.sin(sceneTimeSec * 0.35) * 0.16),
      H * 0.14,
      Math.min(W, H) * 0.04,
      W * 0.5,
      H * 0.25,
      Math.max(W, H) * 0.62
    );
    if (resolvedStudioMode === 'stickman_3d') {
      rimGrad.addColorStop(0, 'rgba(168, 85, 247, 0.095)');
      rimGrad.addColorStop(0.55, 'rgba(56, 189, 248, 0.035)');
    } else if (resolvedStudioMode === 'lego_3d') {
      rimGrad.addColorStop(0, 'rgba(255, 250, 220, 0.09)');
      rimGrad.addColorStop(0.55, 'rgba(56, 189, 248, 0.03)');
    } else if (resolvedStudioMode === 'opus_motion') {
      rimGrad.addColorStop(0, 'rgba(217, 119, 87, 0.085)');
      rimGrad.addColorStop(0.55, 'rgba(56, 189, 248, 0.025)');
    } else {
      rimGrad.addColorStop(0, 'rgba(255, 247, 237, 0.065)');
      rimGrad.addColorStop(0.55, 'rgba(255, 247, 237, 0.018)');
    }
    rimGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = rimGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle specular horizon glow grounding the lower stage
    const horizonGrad = ctx.createLinearGradient(0, H * 0.68, 0, H);
    horizonGrad.addColorStop(0, 'rgba(255,255,255,0)');
    horizonGrad.addColorStop(
      0.55,
      resolvedStudioMode === 'stickman_3d'
        ? 'rgba(56, 189, 248, 0.045)'
        : resolvedStudioMode === 'opus_motion'
          ? 'rgba(217, 119, 87, 0.035)'
          : 'rgba(255, 247, 237, 0.03)'
    );
    horizonGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = horizonGrad;
    ctx.fillRect(0, H * 0.68, W, H * 0.32);

    // Fine editorial corner frame ticks on Opus 5.6 motion canvas
    if (resolvedStudioMode === 'opus_motion') {
      const m = Math.min(W, H) * 0.032;
      const tick = Math.min(W, H) * 0.022;
      ctx.strokeStyle = bgMeta.isDark ? 'rgba(248, 250, 252, 0.18)' : 'rgba(15, 23, 42, 0.14)';
      ctx.lineWidth = Math.max(1, Math.min(W, H) * 0.0018);
      ctx.beginPath();
      ctx.moveTo(m, m + tick); ctx.lineTo(m, m); ctx.lineTo(m + tick, m);
      ctx.moveTo(W - m - tick, m); ctx.lineTo(W - m, m); ctx.lineTo(W - m, m + tick);
      ctx.moveTo(m, H - m - tick); ctx.lineTo(m, H - m); ctx.lineTo(m + tick, H - m);
      ctx.moveTo(W - m - tick, H - m); ctx.lineTo(W - m, H - m); ctx.lineTo(W - m, H - m - tick);
      ctx.stroke();
    }

    // Delicate edge framing polish that elevates perceived depth & clarity
    const edgeDepth = ctx.createRadialGradient(W * 0.5, H * 0.5, Math.min(W, H) * 0.42, W * 0.5, H * 0.5, Math.max(W, H) * 0.78);
    edgeDepth.addColorStop(0, 'rgba(0, 0, 0, 0)');
    edgeDepth.addColorStop(1, bgMeta.isDark ? 'rgba(2, 6, 23, 0.24)' : 'rgba(15, 23, 42, 0.08)');
    ctx.fillStyle = edgeDepth;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  // Safe area guides (preview only)
  if (opts.showSafeGuides) {
    ctx.save();
    ctx.strokeStyle = 'rgba(37, 99, 235, 0.42)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 6]);
    ctx.strokeRect(W * 0.06, H * 0.06, W * 0.88, H * 0.88);
    // Rule of thirds
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.beginPath();
    ctx.moveTo(W / 3, 0); ctx.lineTo(W / 3, H);
    ctx.moveTo((W * 2) / 3, 0); ctx.lineTo((W * 2) / 3, H);
    ctx.moveTo(0, H / 3); ctx.lineTo(W, H / 3);
    ctx.moveTo(0, (H * 2) / 3); ctx.lineTo(W, (H * 2) / 3);
    ctx.stroke();
    ctx.restore();
  }
}

export function getTotalProjectDuration(project: StickmanMotionProject): number {
  return project.scenes.reduce((sum, s) => sum + Math.max(0.5, s.durationSec), 0);
}

export function resolveSceneAtTime(
  project: StickmanMotionProject,
  globalTimeSec: number
): { sceneIndex: number; scene: StickmanMotionScene; localTimeSec: number; transitionAlpha: number } {
  const scenes = project.scenes;
  if (!scenes.length) {
    throw new Error('Project has no scenes');
  }
  const t = Math.max(0, globalTimeSec);
  let acc = 0;
  for (let i = 0; i < scenes.length; i++) {
    const dur = Math.max(0.5, scenes[i].durationSec);
    if (t < acc + dur || i === scenes.length - 1) {
      const localTimeSec = Math.min(dur, Math.max(0, t - acc));
      const transitionAlpha = i > 0 && localTimeSec < 0.4 ? localTimeSec / 0.4 : 1;
      return { sceneIndex: i, scene: scenes[i], localTimeSec, transitionAlpha };
    }
    acc += dur;
  }
  const last = scenes[scenes.length - 1];
  return { sceneIndex: scenes.length - 1, scene: last, localTimeSec: last.durationSec, transitionAlpha: 1 };
}

/**
 * Renders full timeline at `globalTimeSec`, including scene transitions.
 */
export function renderProjectTimelineFrame(
  ctx: CanvasRenderingContext2D,
  project: StickmanMotionProject,
  globalTimeSec: number,
  opts: RenderFrameOptions,
  scratchCanvas?: HTMLCanvasElement | null
) {
  const resolved = resolveSceneAtTime(project, globalTimeSec);
  const { sceneIndex, scene, localTimeSec } = resolved;
  const transDur = 0.42;

  const effectiveOpts: RenderFrameOptions = {
    ...opts,
    studioMode: opts.studioMode || project.studioMode,
    enable3DPhysics: opts.enable3DPhysics ?? project.enable3DPhysics,
  };

  if (sceneIndex === 0 || scene.transition === 'cut' || localTimeSec >= transDur || !scratchCanvas) {
    renderStickmanMotionFrame(ctx, scene, localTimeSec, effectiveOpts);
    return;
  }

  const prevScene = project.scenes[sceneIndex - 1];
  const p = easeOutCubic(localTimeSec / transDur);
  const { width: W, height: H } = opts;

  if (scratchCanvas.width !== W || scratchCanvas.height !== H) {
    scratchCanvas.width = W;
    scratchCanvas.height = H;
  }
  const sCtx = scratchCanvas.getContext('2d');
  if (!sCtx) {
    renderStickmanMotionFrame(ctx, scene, localTimeSec, effectiveOpts);
    return;
  }

  // Draw previous scene tail onto main canvas
  renderStickmanMotionFrame(ctx, prevScene, prevScene.durationSec, { ...effectiveOpts, showSafeGuides: false, selectedActorId: null, selectedLayerId: null });
  // Draw incoming scene onto scratch
  renderStickmanMotionFrame(sCtx, scene, localTimeSec, { ...effectiveOpts, showSafeGuides: false, selectedActorId: null, selectedLayerId: null });

  ctx.save();
  switch (scene.transition) {
    case 'fade':
      ctx.globalAlpha = p;
      ctx.drawImage(scratchCanvas, 0, 0);
      break;
    case 'wipe_ltr':
      ctx.beginPath();
      ctx.rect(0, 0, W * p, H);
      ctx.clip();
      ctx.drawImage(scratchCanvas, 0, 0);
      break;
    case 'wipe_rtl':
      ctx.beginPath();
      ctx.rect(W * (1 - p), 0, W * p, H);
      ctx.clip();
      ctx.drawImage(scratchCanvas, 0, 0);
      break;
    case 'slide_up':
      ctx.drawImage(scratchCanvas, 0, H * (1 - p));
      break;
    case 'zoom_blur':
      ctx.globalAlpha = p;
      ctx.translate(W / 2, H / 2);
      ctx.scale(1.18 - 0.18 * p, 1.18 - 0.18 * p);
      ctx.translate(-W / 2, -H / 2);
      ctx.drawImage(scratchCanvas, 0, 0);
      break;
    case 'iris_circle':
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, Math.hypot(W, H) * 0.55 * p, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(scratchCanvas, 0, 0);
      break;
    case 'flash_white':
      ctx.drawImage(scratchCanvas, 0, 0);
      ctx.fillStyle = `rgba(255,255,255,${Math.max(0, 1 - p * 1.4)})`;
      ctx.fillRect(0, 0, W, H);
      break;
  }
  ctx.restore();
}

// ============================================================================
// DEFAULT ACTORS, LAYERS & READY-MADE TEMPLATES
// ============================================================================
export function createDefaultActor(
  overrides?: Partial<StickmanActor>,
  bgId: StickmanBackgroundId = 'stick_b1_minimal'
): StickmanActor {
  const bg = getBackgroundMeta(bgId);
  return {
    id: uid('act'),
    name: 'بطل',
    x: 0.5,
    y: 0.78,
    scale: 1.05,
    flipX: false,
    strokeColor: bg.defaultStroke,
    accentColor: bg.defaultAccent,
    strokeWidth: 5.5,
    action: 'explaining',
    mood: 'happy',
    speaking: true,
    blinkEnabled: true,
    prop: 'tie',
    enterDelay: 0,
    enterAnim: 'pop',
    speed: 1,
    showShadow: true,
    showLabel: false,
    ...overrides,
  };
}

export function createDefaultMotionLayer(
  kind: MotionGraphicKind,
  sceneDurationSec = 4,
  isRtl = true,
  isDark = false
): MotionGraphicLayer {
  const meta = MOTION_LAYER_CATALOG.find((m) => m.kind === kind) || MOTION_LAYER_CATALOG[0];
  const title = isRtl ? meta.defaultTitleAr : meta.defaultTitleEn;
  const fg = isDark ? '#F8FAFC' : '#0F172A';
  const base: MotionGraphicLayer = {
    id: uid('lyr'),
    kind,
    title,
    x: 0.5,
    y: 0.22,
    scale: 1,
    color: kind === 'subtitle_bar' || kind === 'lower_third' || kind === 'stat_counter' || kind === 'check_list' || kind === 'warning_banner' ? '#FFFFFF' : fg,
    accentColor: '#2563EB',
    fontSize: 34,
    startTime: 0.2,
    endTime: Math.max(1.5, sceneDurationSec),
    enterAnim: 'pop',
    enterDuration: 0.45,
    rotation: 0,
    opacity: 1,
    zLayer: getDefaultZLayerForKind(kind),
    shadowDepth: kind.startsWith('opus_') || kind === 'floating_card' || kind === 'stat_counter' ? 0.88 : 0.68,
  };

  switch (kind) {
    case 'subtitle_bar':
      return { ...base, y: 0.88, fontSize: 22, enterAnim: 'slide_up', bgColor: 'rgba(15, 23, 42, 0.86)' };
    case 'lower_third':
      return { ...base, x: 0.26, y: 0.84, fontSize: 24, subtitle: isRtl ? 'مدرب ومقدم محتوى' : 'Creator & Host', enterAnim: 'slide_side', bgColor: 'rgba(15, 23, 42, 0.9)' };
    case 'speech_bubble':
      return { ...base, x: 0.65, y: 0.32, fontSize: 22, color: '#0F172A', bgColor: '#FFFFFF', enterAnim: 'pop' };
    case 'callout_arrow':
      return { ...base, x: 0.72, y: 0.36, arrowTargetX: 0.54, arrowTargetY: 0.52, fontSize: 20, enterAnim: 'draw_on' };
    case 'stat_counter':
      return { ...base, x: 0.75, y: 0.36, fontSize: 34, numericValue: 96, numericSuffix: '%', bgColor: 'rgba(15,23,42,0.9)', enterAnim: 'pop' };
    case 'progress_ring':
      return { ...base, x: 0.76, y: 0.42, fontSize: 28, percent: 84, enterAnim: 'pop' };
    case 'floating_card':
      return { ...base, x: 0.72, y: 0.34, fontSize: 24, color: '#0F172A', bgColor: '#FFFFFF', subtitle: isRtl ? 'نقطة رئيسية واضحة' : 'Clear takeaway point', enterAnim: 'slide_up' };
    case 'check_list':
      return { ...base, x: 0.74, y: 0.46, fontSize: 22, items: isRtl ? ['تحديد الفكرة', 'تنفيذ اللقطة', 'تصدير الفيديو'] : ['Pick idea', 'Direct shot', 'Export MP4'], bgColor: 'rgba(15,23,42,0.88)' };
    case 'vs_badge':
      return { ...base, x: 0.5, y: 0.52, fontSize: 30, color: '#FFFFFF', accentColor: '#EF4444', enterAnim: 'bounce' };
    case 'warning_banner':
      return { ...base, x: 0.5, y: 0.18, fontSize: 28, color: '#FFFFFF', accentColor: '#FACC15', bgColor: '#DC2626', enterAnim: 'pop' };
    case 'news_live_bug':
      return { ...base, x: 0.18, y: 0.1, fontSize: 24, color: '#FFFFFF', accentColor: '#DC2626', bgColor: 'rgba(15, 23, 42, 0.92)', subtitle: isRtl ? 'الاستوديو المركزي' : 'WORLD DESK', enterAnim: 'fade', startTime: 0 };
    case 'news_ticker_bar':
      return { ...base, x: 0.5, y: 0.93, fontSize: 24, color: '#F8FAFC', accentColor: '#DC2626', bgColor: 'rgba(15, 23, 42, 0.94)', enterAnim: 'slide_up', startTime: 0 };
    case 'visual_asset_card':
      return { ...base, x: 0.84, y: 0.44, fontSize: 26, color: '#F8FAFC', accentColor: '#38BDF8', bgColor: 'rgba(15, 23, 42, 0.9)', enterAnim: 'pop', startTime: 0.25 };
    case 'shape_burst':
      return { ...base, x: 0.72, y: 0.28, fontSize: 24, color: '#0F172A', accentColor: '#FACC15', enterAnim: 'bounce' };
    case 'speed_lines':
      return { ...base, x: 0.5, y: 0.5, enterAnim: 'fade', accentColor: '#F59E0B', startTime: 0 };
    case 'particles':
      return { ...base, x: 0.5, y: 0.5, particleStyle: 'confetti', color: '#38BDF8', accentColor: '#F472B6', enterAnim: 'fade', startTime: 0 };
    case 'opus_terminal_code':
      return {
        ...base,
        x: 0.5,
        y: 0.53,
        fontSize: 22,
        color: '#F8FAFC',
        accentColor: '#D97757',
        bgColor: '#0D1117',
        subtitle: isRtl ? '✓ تم التنفيذ والتحقق بدقة' : '✓ Compiled & verified cleanly',
        items: [
          'const video = opus.compose({',
          '  scenes: ["hook", "architecture", "metrics"],',
          '  physics: "spring-damped",',
          '  resolution: "1080p60"',
          '});',
          'await video.render();',
        ],
        enterAnim: 'fade',
      };
    case 'opus_architecture_flow':
      return {
        ...base,
        x: 0.5,
        y: 0.54,
        fontSize: 26,
        color: '#F8FAFC',
        accentColor: '#D97757',
        bgColor: 'rgba(15, 23, 42, 0.9)',
        items: isRtl ? ['المدخلات', 'الاستدلال', 'البناء الهندسي', 'الإخراج النهائي'] : ['Prompt', 'Reasoning', 'Architecture', 'Render'],
        subtitle: isRtl ? 'تدفق بيانات متزامن بدون أخطاء' : 'Deterministic multi-stage pipeline',
        enterAnim: 'slide_up',
      };
    case 'opus_chart_bars':
      return {
        ...base,
        x: 0.5,
        y: 0.54,
        fontSize: 26,
        color: '#F8FAFC',
        accentColor: '#D97757',
        bgColor: 'rgba(15, 23, 42, 0.9)',
        numericSuffix: '%',
        items: isRtl ? ['الجيل السابق: 42', 'الهجين: 68', 'المحسّن: 84', 'كلود أوبوس: 97'] : ['Baseline: 42', 'Standard: 68', 'Tuned: 84', 'Opus: 97'],
        enterAnim: 'slide_up',
      };
    case 'opus_bento_cards':
      return {
        ...base,
        x: 0.5,
        y: 0.55,
        fontSize: 24,
        color: isDark ? '#F8FAFC' : '#191918',
        accentColor: '#D97757',
        bgColor: 'rgba(15, 23, 42, 0.9)',
        items: isRtl
          ? ['كود حي :: كتابة تفاعلية دقيقة', 'عقد مترابطة :: تدفق إشارات مرئي', 'بيانات متحركة :: أعمدة ومنحنيات', 'إخراج فائق :: 1080p بسلاسة']
          : ['Live Code :: Syntax typewriter', 'Node Graph :: Signal packets', 'Data Plots :: Spring physics', '1080p Export :: Crisp typography'],
        enterAnim: 'fade',
      };
    case 'opus_math_curve':
      return {
        ...base,
        x: 0.5,
        y: 0.54,
        fontSize: 24,
        color: '#F8FAFC',
        accentColor: '#38BDF8',
        bgColor: 'rgba(12, 18, 34, 0.92)',
        subtitle: isRtl ? 'تخميد متوازن يحاكي الفيزياء الحقيقية' : 'Critically damped harmonic convergence',
        enterAnim: 'fade',
      };
    case 'opus_timeline_steps':
      return {
        ...base,
        x: 0.5,
        y: 0.56,
        fontSize: 24,
        color: '#F8FAFC',
        accentColor: '#D97757',
        bgColor: 'rgba(15, 23, 42, 0.9)',
        items: isRtl ? ['تحليل الفكرة', 'هيكلة المشاهد', 'تطبيق الفيزياء', 'تصدير الفيديو'] : ['Analyze', 'Architect', 'Animate', 'Export'],
        enterAnim: 'slide_up',
      };
    case 'opus_comparison_split':
      return {
        ...base,
        x: 0.5,
        y: 0.56,
        fontSize: 24,
        color: isDark ? '#F8FAFC' : '#191918',
        accentColor: '#D97757',
        bgColor: 'rgba(15, 23, 42, 0.92)',
        items: isRtl
          ? ['قوالب جامدة بدون منطق', 'تعديل يدوي شاق', 'موشن غرافيك متكيف ذكي', 'تزامن صوتي وفيزيائي تلقائي']
          : ['Static rigid templates', 'Manual keyframe drudgery', 'Adaptive motion intelligence', 'Synced voice & spring physics'],
        enterAnim: 'slide_up',
      };
    case 'opus_metric_hero':
      return {
        ...base,
        x: 0.5,
        y: 0.52,
        fontSize: 38,
        numericValue: 10,
        numericSuffix: 'x',
        color: isDark ? '#CBD5E1' : '#475569',
        accentColor: '#D97757',
        bgColor: 'rgba(15, 23, 42, 0.92)',
        subtitle: isRtl ? 'مقارنة بسير العمل اليدوي التقليدي' : 'Faster editorial motion production',
        enterAnim: 'pop',
      };
    case 'collage_cutout_card':
      return {
        ...base,
        x: 0.64,
        y: 0.34,
        fontSize: 28,
        color: '#1C1917',
        accentColor: '#D97706',
        bgColor: '#FFFDF7',
        subtitle: isRtl ? 'قصة موثقة من الأرشيف والخرائط' : 'Documented archival evidence',
        items: isRtl ? ['سياق تاريخي دقيق', 'مصدر موثوق'] : ['Verified Timeline', 'Archival Record'],
        enterAnim: 'pop',
      };
    case 'doodle_sketch_note':
      return {
        ...base,
        x: 0.66,
        y: 0.35,
        fontSize: 26,
        color: '#0F172A',
        accentColor: '#2563EB',
        bgColor: 'rgba(255, 255, 255, 0.94)',
        subtitle: isRtl ? 'شرح مبسط بالرسم اليدوي' : 'Step-by-step whiteboard rule',
        enterAnim: 'draw_on',
      };
    case 'comic_action_burst':
      return {
        ...base,
        x: 0.66,
        y: 0.3,
        fontSize: 28,
        color: '#FFFFFF',
        accentColor: '#FACC15',
        bgColor: '#EF4444',
        subtitle: isRtl ? 'لحظة التحول الدرامي' : 'CRITICAL MOMENT',
        enterAnim: 'bounce',
      };
    case 'kinetic_word_slam':
      return {
        ...base,
        x: 0.5,
        y: 0.34,
        fontSize: 32,
        color: '#FFFFFF',
        accentColor: '#F43F5E',
        bgColor: 'rgba(15, 23, 42, 0.92)',
        enterAnim: 'pop',
      };
    case 'action_3d_hook_banner':
      return {
        ...base,
        x: 0.5,
        y: 0.22,
        fontSize: 28,
        color: '#FFFFFF',
        accentColor: '#22D3EE',
        bgColor: '#1E1B4B',
        subtitle: isRtl ? 'مشهد افتتاحي جاذب بأسلوب 3D' : 'High-retention 3D opening scene',
        enterAnim: 'bounce',
      };
    default:
      return base;
  }
}

/**
 * Guarantees every scene across all studio modes has multi-layer motion graphics
 * (background particle bed Z0 + featured kinetic/card layer + optional subtitle bar Z3)
 * and a valid Three.js + physics backdrop preset.
 */
export function ensureSceneHasRichMotionGraphics(
  scene: StickmanMotionScene,
  options?: {
    studioMode?: StudioRenderMode;
    isRtl?: boolean;
  }
): StickmanMotionScene {
  const mode =
    options?.studioMode ||
    scene.studioMode ||
    (isPixar2DBackground(scene.backgroundId)
      ? 'pixar_2d'
      : isGhibliBackground(scene.backgroundId)
        ? 'ghibli_2d'
        : isOpusBackground(scene.backgroundId)
          ? 'opus_motion'
          : isStickman3DBackground(scene.backgroundId)
            ? 'stickman_3d'
            : isLegoBackground(scene.backgroundId)
              ? 'lego_3d'
              : isJournalistBackground(scene.backgroundId)
                ? 'journalist'
                : isSonnetStyleBackground(scene.backgroundId)
                  ? 'sonnet_styles'
                  : 'stickman');
  const bgMeta = getBackgroundMeta(scene.backgroundId);
  const isRtl = options?.isRtl ?? hasArabicText(`${scene.title} ${scene.notes}`);
  const accent = scene.customAccent || scene.actors[0]?.accentColor || bgMeta.defaultAccent;
  const stroke = bgMeta.defaultStroke;
  const dur = Math.max(2, scene.durationSec || 4);

  const normalizedLayers: MotionGraphicLayer[] = scene.layers.map((l) => ({
    ...l,
    zLayer: l.zLayer ?? getDefaultZLayerForKind(l.kind),
    shadowDepth: l.shadowDepth ?? (l.kind.startsWith('opus_') || l.kind === 'floating_card' || l.kind === 'stat_counter' ? 0.9 : 0.72),
  }));

  const hasParticleOrLines = normalizedLayers.some((l) => l.kind === 'particles' || l.kind === 'speed_lines');
  const hasHeroOrTitle = normalizedLayers.some(
    (l) =>
      l.kind === 'kinetic_title' ||
      l.kind === 'floating_card' ||
      l.kind.startsWith('opus_') ||
      l.kind === 'check_list' ||
      l.kind === 'stat_counter' ||
      l.kind === 'collage_cutout_card' ||
      l.kind === 'doodle_sketch_note' ||
      l.kind === 'comic_action_burst' ||
      l.kind === 'kinetic_word_slam' ||
      l.kind === 'action_3d_hook_banner'
  );
  const hasSubtitle = normalizedLayers.some((l) => l.kind === 'subtitle_bar' || l.kind === 'lower_third');

  const additions: MotionGraphicLayer[] = [];

  if (!hasParticleOrLines && scene.backgroundId !== 'transparent' && scene.backgroundId !== 'chroma_green' && scene.backgroundId !== 'chroma_blue') {
    additions.push({
      ...createDefaultMotionLayer('particles', dur, isRtl, bgMeta.isDark),
      particleStyle:
        mode === 'ghibli_2d'
          ? 'leaves'
          : mode === 'pixar_2d' || mode === 'stickman_3d'
            ? 'sparks'
            : mode === 'lego_3d'
              ? 'confetti'
              : 'bokeh',
      color: accent,
      accentColor: stroke,
      zLayer: 0,
      shadowDepth: 0.4,
    });
  }

  if (!hasHeroOrTitle) {
    if (mode === 'opus_motion') {
      additions.push({
        ...createDefaultMotionLayer('opus_bento_cards', dur, isRtl, bgMeta.isDark),
        title: scene.title || (isRtl ? 'نظرة تحليلية' : 'Key Insights'),
        accentColor: accent,
        color: stroke,
        zLayer: 1,
        shadowDepth: 0.92,
      });
    } else if (mode === 'sonnet_styles') {
      const sonnetKind: MotionGraphicKind =
        scene.backgroundId.startsWith('yt_doodle_')
          ? 'doodle_sketch_note'
          : scene.backgroundId.startsWith('yt_comic_')
            ? 'comic_action_burst'
            : scene.backgroundId === 'yt_kinetic_stage'
              ? 'kinetic_word_slam'
              : scene.backgroundId === 'yt_action_3d_grid'
                ? 'action_3d_hook_banner'
                : 'collage_cutout_card';
      additions.push({
        ...createDefaultMotionLayer(sonnetKind, dur, isRtl, bgMeta.isDark),
        title: scene.title || (isRtl ? 'مشهد يوتيوب تفاعلي' : 'YouTube Style Scene'),
        subtitle: scene.notes?.trim().slice(0, 56) || undefined,
        accentColor: accent,
        zLayer: getDefaultZLayerForKind(sonnetKind),
        shadowDepth: 0.86,
      });
    } else {
      additions.push({
        ...createDefaultMotionLayer('kinetic_title', dur, isRtl, bgMeta.isDark),
        title: scene.title || (isRtl ? 'مشهد القصة' : 'Story Scene'),
        x: 0.5,
        y: 0.16,
        fontSize: 34,
        color: stroke,
        accentColor: accent,
        zLayer: 2,
        shadowDepth: 0.78,
      });
    }
  }

  if (mode === 'opus_motion' && !normalizedLayers.some((l) => l.zLayer === 3 && l.kind !== 'subtitle_bar')) {
    additions.push({
      ...createDefaultMotionLayer('floating_card', dur, isRtl, bgMeta.isDark),
      title: scene.title || (isRtl ? 'طبقة تحليلية عائمة' : 'Layered Highlight'),
      subtitle: isRtl ? 'عمق وظلال متدرجة' : 'Layered Z-Depth',
      x: 0.8,
      y: 0.22,
      scale: 0.8,
      fontSize: 18,
      color: '#F8FAFC',
      bgColor: 'rgba(15, 23, 42, 0.94)',
      accentColor: accent,
      zLayer: 3,
      shadowDepth: 0.96,
    });
  }

  if (mode === 'journalist') {
    if (!normalizedLayers.some((l) => l.kind === 'news_live_bug')) {
      additions.push({
        ...createDefaultMotionLayer('news_live_bug', dur, isRtl, bgMeta.isDark),
        title: isRtl ? 'مباشر' : 'LIVE',
        subtitle: scene.title || (isRtl ? 'التغطية الإخبارية' : 'News Coverage'),
        accentColor: '#DC2626',
        zLayer: 3,
      });
    }
    if (!normalizedLayers.some((l) => l.kind === 'news_ticker_bar')) {
      additions.push({
        ...createDefaultMotionLayer('news_ticker_bar', dur, isRtl, bgMeta.isDark),
        title: scene.notes?.trim() || scene.title || (isRtl ? 'تغطية إخبارية متواصلة لأهم التطورات' : 'Live continuous coverage of top developments'),
        accentColor: accent,
        zLayer: 3,
      });
    }
  } else if (!hasSubtitle && scene.notes && scene.notes.trim().length > 2) {
    additions.push({
      ...createDefaultMotionLayer('subtitle_bar', dur, isRtl, bgMeta.isDark),
      title: scene.notes.trim(),
      y: 0.9,
      fontSize: 20,
      accentColor: accent,
      zLayer: 3,
      shadowDepth: 0.85,
    });
  }

  return {
    ...scene,
    studioMode: scene.studioMode || mode,
    threePreset: scene.threePreset || resolveEffectiveThreePreset('auto', mode),
    threeIntensity: scene.threeIntensity ?? 0.9,
    layers: [...normalizedLayers, ...additions],
  };
}

export function enrichProjectMotionGraphics(project: StickmanMotionProject): StickmanMotionProject {
  const mode = project.studioMode || 'stickman';
  const isRtl = project.language ? project.language === 'ar' : true;
  return {
    ...project,
    enable3DPhysics: project.enable3DPhysics ?? true,
    scenes: project.scenes.map((sc) => ensureSceneHasRichMotionGraphics(sc, { studioMode: mode, isRtl })),
    updatedAt: new Date().toISOString(),
  };
}

export interface StudioTemplateMeta {
  id: string;
  labelAr: string;
  labelEn: string;
  descAr: string;
  descEn: string;
  aspectRatio: StickmanAspectRatio;
  build: () => StickmanMotionProject;
}

export const STICKMAN_TEMPLATES: StudioTemplateMeta[] = [
  {
    id: 'youtube_explainer',
    labelAr: 'شرح يوتيوب احترافي (3 مشاهد)',
    labelEn: 'YouTube Explainer (3 Scenes)',
    descAr: 'خطّاف سريع + مقارنة + نتيجة مع عدّاد رقمي وموشن غرافيك كامل.',
    descEn: 'Hook + VS comparison + animated stat finale ready for capture & MP4.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'ستيك مان · شرح سريع',
      aspectRatio: '16:9',
      fps: 30,
      bgAudioPresetId: 'playful_adventure',
      bgAudioVolume: 0.35,
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'المقدمة · الخطّاف',
          durationSec: 4,
          backgroundId: 'stick_b1_minimal',
          camera: 'zoom_in',
          cameraStrength: 0.65,
          transition: 'cut',
          showGroundLine: true,
          groundY: 0.78,
          showVignette: false,
          whiteboardDrawDuration: 1.2,
          notes: 'مشهد افتتاحي يشد انتباه المشاهد.',
          actors: [
            createDefaultActor({
              name: 'المقدّم',
              x: 0.28,
              y: 0.78,
              scale: 1.2,
              action: 'wave',
              mood: 'excited',
              prop: 'tie',
              accentColor: '#2563EB',
            }, 'stick_b1_minimal'),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('kinetic_title', 4, true, false),
              title: 'كيف تصنع فكرة لا تُنسى؟',
              subtitle: '٣ خطوات بسيطة باستخدام الستيك مان',
              x: 0.63,
              y: 0.34,
              fontSize: 40,
              accentColor: '#2563EB',
            },
            {
              ...createDefaultMotionLayer('speech_bubble', 4, true, false),
              title: 'خلينا نبدأ!',
              x: 0.44,
              y: 0.56,
              startTime: 0.55,
              accentColor: '#2563EB',
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 4, true, false),
              title: 'البساطة تجعل أي فكرة معقدة سهلة الفهم في ثوانٍ.',
              y: 0.9,
              fontSize: 21,
            },
          ],
        },
        {
          id: uid('sc'),
          title: 'المقارنة · قبل وبعد',
          durationSec: 4.5,
          backgroundId: 'stick_b2_handdrawn',
          camera: 'pan_ltr',
          cameraStrength: 0.5,
          transition: 'wipe_ltr',
          showGroundLine: true,
          groundY: 0.78,
          showVignette: false,
          whiteboardDrawDuration: 1.1,
          notes: 'مقارنة بصرية واضحة بين الأسلوب العادي والأسلوب البصري.',
          actors: [
            createDefaultActor({
              name: 'الطريقة القديمة',
              x: 0.26,
              y: 0.78,
              scale: 1.05,
              action: 'thinking',
              mood: 'curious',
              prop: 'backpack',
              speaking: false,
              accentColor: '#64748B',
              showLabel: true,
            }, 'stick_b2_handdrawn'),
            createDefaultActor({
              name: 'الأسلوب الذكي',
              x: 0.74,
              y: 0.78,
              scale: 1.12,
              flipX: true,
              action: 'presenting',
              mood: 'happy',
              prop: 'lightbulb',
              accentColor: '#EA580C',
              showLabel: true,
            }, 'stick_b2_handdrawn'),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('kinetic_title', 4.5, true, false),
              title: 'الفرق واضح من أول لحظة',
              x: 0.5,
              y: 0.16,
              fontSize: 36,
              accentColor: '#EA580C',
            },
            {
              ...createDefaultMotionLayer('vs_badge', 4.5, true, false),
              title: 'VS',
              x: 0.5,
              y: 0.54,
              accentColor: '#EA580C',
            },
          ],
        },
        {
          id: uid('sc'),
          title: 'النتيجة · الإنجاز',
          durationSec: 4,
          backgroundId: 'stick_b3_retrotv',
          camera: 'dramatic_push',
          cameraStrength: 0.55,
          transition: 'iris_circle',
          showGroundLine: true,
          groundY: 0.79,
          showVignette: true,
          whiteboardDrawDuration: 1,
          notes: 'مشهد ختامي مع عدّاد رقمي واحتفال.',
          actors: [
            createDefaultActor({
              name: 'البطل',
              x: 0.3,
              y: 0.79,
              scale: 1.18,
              action: 'celebrating',
              mood: 'excited',
              prop: 'crown',
              strokeColor: '#E6FFF8',
              accentColor: '#34F5B5',
            }, 'stick_b3_retrotv'),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('particles', 4, true, true),
              particleStyle: 'confetti',
              color: '#34F5B5',
              accentColor: '#FBBF24',
            },
            {
              ...createDefaultMotionLayer('stat_counter', 4, true, true),
              title: 'تفاعل المشاهدين',
              numericValue: 94,
              numericSuffix: '%',
              x: 0.68,
              y: 0.42,
              accentColor: '#34F5B5',
              color: '#FFFFFF',
            },
            {
              ...createDefaultMotionLayer('lower_third', 4, true, true),
              title: 'Alpha Stickman Studio',
              subtitle: 'لقطات جاهزة وفيديو MP4',
              x: 0.25,
              y: 0.87,
              accentColor: '#34F5B5',
            },
          ],
        },
      ],
    }),
  },
  {
    id: 'reels_vertical',
    labelAr: 'ريلز / شورتس عمودي 9:16',
    labelEn: 'Reels / Shorts 9:16',
    descAr: 'قالب سريع مخصص للتيك توك وإنستغرام ريلز ويوتيوب شورتس.',
    descEn: 'Punchy vertical layout with kinetic hook, speed lines & list.',
    aspectRatio: '9:16',
    build: () => ({
      id: uid('proj'),
      title: 'ريلز ستيك مان',
      aspectRatio: '9:16',
      fps: 30,
      bgAudioPresetId: 'scifi_synth',
      bgAudioVolume: 0.4,
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'خطّاف الريلز',
          durationSec: 3.5,
          backgroundId: 'neon_stage',
          camera: 'shake_impact',
          cameraStrength: 0.6,
          transition: 'cut',
          showGroundLine: true,
          groundY: 0.78,
          showVignette: true,
          whiteboardDrawDuration: 0.9,
          notes: 'بداية سريعة بخطوط السرعة.',
          actors: [
            createDefaultActor({
              name: 'البطل',
              x: 0.5,
              y: 0.78,
              scale: 1.25,
              action: 'jump',
              mood: 'excited',
              prop: 'cape',
              strokeColor: '#F8FAFC',
              accentColor: '#22D3EE',
            }, 'neon_stage'),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('speed_lines', 3.5, true, true),
              accentColor: '#22D3EE',
            },
            {
              ...createDefaultMotionLayer('kinetic_title', 3.5, true, true),
              title: 'سر الـ ١٠ ثوانٍ!',
              subtitle: 'احفظ الفيديو قبل ما تنساه',
              x: 0.5,
              y: 0.22,
              fontSize: 44,
              color: '#FFFFFF',
              accentColor: '#22D3EE',
            },
          ],
        },
        {
          id: uid('sc'),
          title: 'القائمة السريعة',
          durationSec: 4,
          backgroundId: 'solid_dark',
          camera: 'zoom_in',
          cameraStrength: 0.45,
          transition: 'slide_up',
          showGroundLine: true,
          groundY: 0.84,
          showVignette: true,
          whiteboardDrawDuration: 0.9,
          notes: '٣ خطوات مركزة.',
          actors: [
            createDefaultActor({
              name: 'المدرّب',
              x: 0.5,
              y: 0.84,
              scale: 1.05,
              action: 'pointing',
              mood: 'happy',
              prop: 'pointer_stick',
              strokeColor: '#F8FAFC',
              accentColor: '#FACC15',
            }, 'solid_dark'),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('check_list', 4, true, true),
              title: 'ابدأ الآن',
              items: ['فكرة واحدة مركزة', 'حركة واضحة بالستيك مان', 'تصدير MP4 جاهز'],
              x: 0.5,
              y: 0.34,
              fontSize: 28,
              accentColor: '#FACC15',
            },
          ],
        },
      ],
    }),
  },
  {
    id: 'whiteboard_draw',
    labelAr: 'سبورة بيضاء برسم حي (Whiteboard)',
    labelEn: 'Whiteboard Draw-On',
    descAr: 'الشخصيات تُرسم أمام المشاهد تدريجياً كأفلام الشرح التعليمية.',
    descEn: 'Progressive stroke-reveal characters explaining step-by-step.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'درس سبورة بيضاء',
      aspectRatio: '16:9',
      fps: 30,
      bgAudioPresetId: 'warm_acoustic',
      bgAudioVolume: 0.3,
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'الخطوة الأولى',
          durationSec: 5,
          backgroundId: 'stick_b9_whiteboard',
          camera: 'static',
          cameraStrength: 0.4,
          transition: 'cut',
          showGroundLine: true,
          groundY: 0.78,
          showVignette: false,
          whiteboardDrawDuration: 1.8,
          notes: 'رسم حي للستيك مان والخطوات.',
          actors: [
            createDefaultActor({
              name: 'المعلّم',
              x: 0.28,
              y: 0.78,
              scale: 1.2,
              action: 'explaining',
              mood: 'happy',
              prop: 'glasses',
              enterAnim: 'draw_on',
              accentColor: '#2563EB',
            }, 'stick_b9_whiteboard'),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('kinetic_title', 5, true, false),
              title: 'الدرس الأول: كيف ترسم فكرتك',
              x: 0.56,
              y: 0.22,
              fontSize: 36,
              enterAnim: 'typewriter',
              enterDuration: 1.4,
              accentColor: '#2563EB',
            },
            {
              ...createDefaultMotionLayer('callout_arrow', 5, true, false),
              title: 'ابدأ من هنا',
              x: 0.64,
              y: 0.44,
              arrowTargetX: 0.42,
              arrowTargetY: 0.58,
              startTime: 1.2,
              accentColor: '#EF4444',
            },
            {
              ...createDefaultMotionLayer('progress_ring', 5, true, false),
              title: 'الوضوح',
              percent: 90,
              x: 0.76,
              y: 0.58,
              startTime: 1.6,
              accentColor: '#10B981',
            },
          ],
        },
      ],
    }),
  },
  {
    id: 'chroma_cutout',
    labelAr: 'لقطات شفافة / كروما خضراء',
    labelEn: 'Green Screen / Cutouts',
    descAr: 'جاهز للقص والدمج مباشرة في Premiere و CapCut و After Effects.',
    descEn: 'Clean chroma-key shot for video editors and compositing.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'لقطة كروما خضراء',
      aspectRatio: '16:9',
      fps: 30,
      bgAudioPresetId: 'none',
      bgAudioVolume: 0,
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'لقطة المقدم كروما',
          durationSec: 4,
          backgroundId: 'chroma_green',
          camera: 'static',
          cameraStrength: 0,
          transition: 'cut',
          showGroundLine: false,
          groundY: 0.82,
          showVignette: false,
          whiteboardDrawDuration: 0.8,
          notes: 'جاهز للتصدير كفيديو كروما أو PNG شفاف.',
          actors: [
            createDefaultActor({
              name: 'المقدّم',
              x: 0.5,
              y: 0.84,
              scale: 1.45,
              action: 'presenting',
              mood: 'happy',
              prop: 'megaphone',
              strokeColor: '#FFFFFF',
              accentColor: '#FACC15',
              strokeWidth: 7,
              showShadow: false,
            }, 'chroma_green'),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('kinetic_title', 4, true, true),
              title: 'لقطة كروما احترافية',
              x: 0.5,
              y: 0.16,
              fontSize: 34,
              color: '#FFFFFF',
              accentColor: '#FACC15',
              zLayer: 2,
            },
            {
              ...createDefaultMotionLayer('lower_third', 4, true, true),
              title: 'المقدّم الرسمي',
              subtitle: 'تصميم جاهز للدمج مع موشن غرافيك',
              x: 0.28,
              y: 0.86,
              accentColor: '#FACC15',
              zLayer: 3,
            },
          ],
        },
      ],
    }),
  },
  {
    id: 'thriller_warning',
    labelAr: 'تحذير وتشويق درامي',
    labelEn: 'Thriller Warning',
    descAr: 'مشهد درامي بإضاءة نوار وشريط تحذير ومؤثر صدمة.',
    descEn: 'Dramatic noir spotlight hook with pulsing warning banner.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'تحذير مهم',
      aspectRatio: '16:9',
      fps: 30,
      bgAudioPresetId: 'mystery_noir',
      bgAudioVolume: 0.4,
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'الموقف الخطير',
          durationSec: 4,
          backgroundId: 'stick_b4_thriller',
          camera: 'shake_impact',
          cameraStrength: 0.5,
          transition: 'flash_white',
          showGroundLine: true,
          groundY: 0.8,
          showVignette: true,
          whiteboardDrawDuration: 0.9,
          notes: 'مشهد تشويقي مع إضاءة مسرحية.',
          actors: [
            createDefaultActor({
              name: 'الشاهد',
              x: 0.5,
              y: 0.8,
              scale: 1.25,
              action: 'warning',
              mood: 'urgent',
              prop: 'shield',
              strokeColor: '#F8FAFC',
              accentColor: '#EF4444',
            }, 'stick_b4_thriller'),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('warning_banner', 4, true, true),
              title: 'احذر من هذا الخطأ الشائع',
              x: 0.5,
              y: 0.2,
              accentColor: '#FACC15',
              bgColor: '#DC2626',
            },
            {
              ...createDefaultMotionLayer('shape_burst', 4, true, true),
              title: 'STOP!',
              x: 0.78,
              y: 0.44,
              startTime: 0.7,
              color: '#0F172A',
              accentColor: '#FACC15',
            },
          ],
        },
      ],
    }),
  },
];

export const PIXAR_2D_TEMPLATES: StudioTemplateMeta[] = [
  {
    id: 'pixar2d_harbor_dream',
    labelAr: 'بيكسار 2D · حلم الميناء الدافئ (3 مشاهد)',
    labelEn: 'Pixar 2D · Harbor Dreamers (3 Scenes)',
    descAr: 'قصة رسوم بيكسار ثلاثية الأبعاد دافئة في ساحة مشمسة وميناء المساء.',
    descEn: 'Warm volumetric Pixar storybook adventure across a sunlit piazza and evening harbor.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'حلم الصباح عند الميناء',
      studioMode: 'pixar_2d',
      aspectRatio: '16:9',
      fps: 30,
      bgAudioPresetId: 'playful_adventure',
      bgAudioVolume: 0.3,
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'لقاء الساحة المشمسة',
          durationSec: 4.5,
          backgroundId: 'pixar_piazza_2d',
          studioMode: 'pixar_2d',
          camera: 'zoom_in',
          cameraStrength: 0.55,
          transition: 'cut',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: false,
          whiteboardDrawDuration: 0.8,
          setting: 'home_exterior',
          cinematicFx: 'sunbeams',
          notes: 'في صباح دافئ بالساحة المتوسطية، التقى لوكا وريم عند النافورة حاملين خريطة القارب القديم.',
          actors: [
            createDefaultActor({
              name: 'لوكا',
              x: 0.32,
              y: 0.8,
              scale: 1.15,
              action: 'talking_calm',
              mood: 'happy',
              prop: 'none',
              hairStyle: 'curly_puff',
              hairColor: '#4A2C1D',
              skinTone: '#F4C59F',
              eyeColor: '#047857',
              topColor: '#FF6B57',
              bottomColor: '#1E3A5F',
              shoeColor: '#B91C1C',
              accentColor: '#E05A47',
              showLabel: true,
            }, 'pixar_piazza_2d'),
            createDefaultActor({
              name: 'ريم',
              x: 0.68,
              y: 0.8,
              scale: 1.1,
              flipX: true,
              speaking: false,
              action: 'listening',
              mood: 'curious',
              prop: 'backpack',
              hairStyle: 'bob_cut',
              hairColor: '#2B1D14',
              skinTone: '#FDE2C8',
              eyeColor: '#1D4ED8',
              topColor: '#2EC4B6',
              bottomColor: '#334155',
              shoeColor: '#D97706',
              accentColor: '#2EC4B6',
              showLabel: true,
            }, 'pixar_piazza_2d'),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('particles', 4.5, true, false),
              particleStyle: 'sparks',
              color: '#F59E0B',
              accentColor: '#E05A47',
              zLayer: 0,
            },
            {
              ...createDefaultMotionLayer('kinetic_title', 4.5, true, false),
              title: 'مغامرة القارب الشراعي',
              subtitle: 'لوحة غواش 2D ملونة',
              x: 0.5,
              y: 0.18,
              fontSize: 38,
              color: '#2B2118',
              accentColor: '#E05A47',
              zLayer: 2,
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 4.5, true, false),
              title: 'في صباح دافئ، قررا بناء أسرع قارب صغير في الميناء.',
              y: 0.91,
              fontSize: 20,
              accentColor: '#E05A47',
              zLayer: 3,
            },
          ],
        },
        {
          id: uid('sc'),
          title: 'ورشة الرسم والابتكار',
          durationSec: 4.5,
          backgroundId: 'pixar_atelier_2d',
          studioMode: 'pixar_2d',
          threePreset: 'gravity_bounce',
          camera: 'pan_ltr',
          cameraStrength: 0.45,
          transition: 'fade',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: false,
          whiteboardDrawDuration: 0.8,
          setting: 'home_interior',
          cinematicFx: 'sunbeams',
          notes: 'داخل الغرفة المشمسة، راحا يرثمان الأشرعة الملونة ويجربان كل التفاصيل بدقة.',
          actors: [
            createDefaultActor({
              name: 'ريم',
              x: 0.34,
              y: 0.8,
              scale: 1.15,
              action: 'inspecting',
              mood: 'focused',
              prop: 'lightbulb',
              hairStyle: 'bob_cut',
              hairColor: '#2B1D14',
              skinTone: '#FDE2C8',
              eyeColor: '#1D4ED8',
              topColor: '#2EC4B6',
              bottomColor: '#334155',
              accentColor: '#EA580C',
            }, 'pixar_atelier_2d'),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('particles', 4.5, true, false),
              particleStyle: 'bokeh',
              color: '#EA580C',
              accentColor: '#FDBA74',
              zLayer: 0,
            },
            {
              ...createDefaultMotionLayer('floating_card', 4.5, true, false),
              title: 'تصميم الأشرعة',
              subtitle: 'إبداع في الورشة المضيئة',
              x: 0.74,
              y: 0.22,
              fontSize: 22,
              accentColor: '#EA580C',
              zLayer: 2,
            },
            {
              ...createDefaultMotionLayer('speech_bubble', 4.5, true, false),
              title: 'الفكرة اكتملت أخيراً!',
              x: 0.62,
              y: 0.44,
              accentColor: '#EA580C',
              zLayer: 3,
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 4.5, true, false),
              title: 'داخل الغرفة المشمسة، جرّبا كل التفاصيل بدقة.',
              y: 0.91,
              fontSize: 20,
              accentColor: '#EA580C',
              zLayer: 3,
            },
          ],
        },
        {
          id: uid('sc'),
          title: 'انطلاق المساء في الميناء',
          durationSec: 4.5,
          backgroundId: 'pixar_harbor_2d',
          studioMode: 'pixar_2d',
          threePreset: 'spring_lattice',
          camera: 'zoom_out',
          cameraStrength: 0.5,
          transition: 'iris_circle',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: true,
          whiteboardDrawDuration: 0.8,
          setting: 'ocean',
          cinematicFx: 'fireflies',
          notes: 'وعند الغروب الذهبي، انطلقا نحو الأفق تحت أضواء الميناء.',
          actors: [
            createDefaultActor({
              name: 'لوكا',
              x: 0.44,
              y: 0.8,
              scale: 1.15,
              action: 'pointing',
              mood: 'proud',
              prop: 'none',
              hairStyle: 'curly_puff',
              hairColor: '#4A2C1D',
              skinTone: '#F4C59F',
              eyeColor: '#047857',
              topColor: '#FF6B57',
              bottomColor: '#1E3A5F',
              strokeColor: '#F8FAFC',
              accentColor: '#FB923C',
            }, 'pixar_harbor_2d'),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('particles', 4.5, true, true),
              particleStyle: 'sparks',
              color: '#FBBF24',
              accentColor: '#FB923C',
              zLayer: 0,
            },
            {
              ...createDefaultMotionLayer('kinetic_title', 4.5, true, true),
              title: 'رحلة نحو الأفق',
              x: 0.5,
              y: 0.16,
              fontSize: 34,
              color: '#F8FAFC',
              accentColor: '#FB923C',
              zLayer: 2,
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 4.5, true, true),
              title: 'عند الغروب، أصبحت الفكرة رحلة حقيقية فوق الماء.',
              y: 0.91,
              fontSize: 20,
              accentColor: '#FB923C',
              zLayer: 3,
            },
          ],
        },
      ],
    }),
  },
  {
    id: 'pixar2d_jazz_city',
    labelAr: 'بيكسار 2D · يوم في مدينة الألوان',
    labelEn: 'Pixar 2D · Geometric City Story',
    descAr: 'تصميم هندسي جريء بأسلوب بيكسار 2D الكلاسيكي مع شخصيات أنيقة.',
    descEn: 'Bold geometric 2D flat Pixar animation set in a sunset downtown skyline.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'إيقاع المدينة الملونة',
      studioMode: 'pixar_2d',
      aspectRatio: '16:9',
      fps: 30,
      bgAudioPresetId: 'calm_lofi',
      bgAudioVolume: 0.3,
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'جولة في المدينة',
          durationSec: 5,
          backgroundId: 'pixar_city_2d',
          studioMode: 'pixar_2d',
          threePreset: 'gravity_bounce',
          camera: 'pan_ltr',
          cameraStrength: 0.5,
          transition: 'cut',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: false,
          whiteboardDrawDuration: 0.8,
          setting: 'city',
          cinematicFx: 'floating_clouds',
          notes: 'مشى عادل في شوارع المدينة يبحث عن اللحن الضائع وسط ناطحات السحاب.',
          actors: [
            createDefaultActor({
              name: 'عادل',
              x: 0.48,
              y: 0.8,
              scale: 1.18,
              action: 'walk',
              mood: 'happy',
              prop: 'coffee',
              hairStyle: 'short_neat',
              hairColor: '#1E1B18',
              skinTone: '#B9784E',
              eyeColor: '#2B2118',
              topColor: '#3A86FF',
              bottomColor: '#1E293B',
              accentColor: '#0EA5E9',
            }, 'pixar_city_2d'),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('particles', 5, true, false),
              particleStyle: 'bokeh',
              color: '#0EA5E9',
              accentColor: '#F59E0B',
              zLayer: 0,
            },
            {
              ...createDefaultMotionLayer('kinetic_title', 5, true, false),
              title: 'إيقاع المدينة الدافئة',
              x: 0.5,
              y: 0.2,
              fontSize: 38,
              color: '#1E293B',
              accentColor: '#0EA5E9',
              zLayer: 2,
            },
            {
              ...createDefaultMotionLayer('lower_third', 5, true, false),
              title: 'عادل · صباح في المدينة',
              subtitle: 'قصة موشن ثنائية الأبعاد',
              x: 0.26,
              y: 0.85,
              accentColor: '#0EA5E9',
              zLayer: 3,
            },
          ],
        },
      ],
    }),
  },
  {
    id: 'pixar2d_midnight_moon',
    labelAr: 'بيكسار 2D · ليلة القمر والفضول',
    labelEn: 'Pixar 2D · Indigo Moon Night',
    descAr: 'مشهد ليلي شاعري ثنائي الأبعاد بنجوم هندسية وإضاءة دافئة.',
    descEn: 'Dreamy 2D flat indigo night sky with luminous stars and crescent moon.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'حكاية القمر المضيء',
      studioMode: 'pixar_2d',
      aspectRatio: '16:9',
      fps: 30,
      bgAudioPresetId: 'warm_acoustic',
      bgAudioVolume: 0.28,
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'تحت ضوء القمر',
          durationSec: 5,
          backgroundId: 'pixar_midnight_2d',
          studioMode: 'pixar_2d',
          threePreset: 'quantum_orbit',
          camera: 'zoom_in',
          cameraStrength: 0.45,
          transition: 'cut',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: true,
          whiteboardDrawDuration: 0.8,
          setting: 'none',
          cinematicFx: 'stars_twinkle',
          notes: 'في ليلة هادئة تحت القمر الفضي، فتحت سارة دفتر أسرارها لتدوّن أمنيتها.',
          actors: [
            createDefaultActor({
              name: 'سارة',
              x: 0.5,
              y: 0.8,
              scale: 1.18,
              action: 'reading',
              mood: 'grateful',
              prop: 'none',
              hairStyle: 'ponytail',
              hairColor: '#854D27',
              skinTone: '#FDE2C8',
              eyeColor: '#6D28D9',
              topColor: '#FF9F1C',
              bottomColor: '#334155',
              strokeColor: '#F8FAFC',
              accentColor: '#FBBF24',
            }, 'pixar_midnight_2d'),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('particles', 5, true, true),
              particleStyle: 'sparks',
              color: '#FBBF24',
              accentColor: '#A78BFA',
              zLayer: 0,
            },
            {
              ...createDefaultMotionLayer('kinetic_title', 5, true, true),
              title: 'حكاية القمر المضيء',
              x: 0.5,
              y: 0.16,
              fontSize: 36,
              color: '#F8FAFC',
              accentColor: '#FBBF24',
              zLayer: 2,
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 5, true, true),
              title: 'بعض الأحلام تبدأ برسمة بسيطة تحت ضوء القمر.',
              y: 0.9,
              fontSize: 21,
              accentColor: '#FBBF24',
              zLayer: 3,
            },
          ],
        },
      ],
    }),
  },
];

export const GHIBLI_2D_TEMPLATES: StudioTemplateMeta[] = [
  {
    id: 'ghibli_summer_journey',
    labelAr: 'جيبلي · رحلة تل الصيف والغيوم (3 مشاهد)',
    labelEn: 'Ghibli · Summer Clouds Journey (3 Scenes)',
    descAr: 'عالم أنمي مرسوم يدوياً بغيوم ميازاكي البيضاء، غابة الأرواح المضيئة، وبحيرة اليراعات.',
    descEn: 'Hand-painted Studio Ghibli watercolor journey across sunlit hills, spirit forest & starlight lake.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'نسيم الصيف البعيد',
      studioMode: 'ghibli_2d',
      aspectRatio: '16:9',
      fps: 24,
      bgAudioPresetId: 'warm_acoustic',
      bgAudioVolume: 0.32,
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'تل الغيوم العالية',
          durationSec: 5,
          backgroundId: 'ghibli_summer_hill',
          studioMode: 'ghibli_2d',
          camera: 'pan_ltr',
          cameraStrength: 0.48,
          transition: 'cut',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: false,
          whiteboardDrawDuration: 0.9,
          setting: 'none',
          cinematicFx: 'floating_clouds',
          notes: 'وقف أمين ومي فوق التل الأخضر يراقبان الغيوم البيضاء وهي تعبر سماء الصيف الصافية.',
          actors: [
            createDefaultActor({
              name: 'أمين',
              x: 0.36,
              y: 0.79,
              scale: 1.14,
              action: 'talking_calm',
              mood: 'calm',
              prop: 'backpack',
              hairStyle: 'spiky_youth',
              hairColor: '#241C18',
              skinTone: '#F4C59F',
              eyeColor: '#3E2723',
              topColor: '#3B6E8C',
              bottomColor: '#3B4252',
              shoeColor: '#4A3224',
              accentColor: '#16A34A',
              showLabel: true,
            }, 'ghibli_summer_hill'),
            createDefaultActor({
              name: 'مي',
              x: 0.64,
              y: 0.79,
              scale: 1.08,
              flipX: true,
              speaking: false,
              action: 'listening',
              mood: 'happy',
              prop: 'none',
              hairStyle: 'long_flowing',
              hairColor: '#4E3122',
              skinTone: '#FDE2C8',
              eyeColor: '#1F4E5F',
              topColor: '#D97757',
              bottomColor: '#4E3B31',
              shoeColor: '#5A321C',
              accentColor: '#D97757',
              showLabel: true,
            }, 'ghibli_summer_hill'),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('particles', 5, true, false),
              particleStyle: 'leaves',
              color: '#16A34A',
              accentColor: '#86EFAC',
              zLayer: 0,
            },
            {
              ...createDefaultMotionLayer('kinetic_title', 5, true, false),
              title: 'نسيم التلّ الأخضر',
              subtitle: 'لوحة أنمي مرسومة يدوياً',
              x: 0.5,
              y: 0.18,
              fontSize: 38,
              color: '#2C221E',
              accentColor: '#16A34A',
              zLayer: 2,
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 5, true, false),
              title: 'عندما تهبّ رياح الصيف، تهمس الغيوم بأسرار الطريق الجديد.',
              y: 0.91,
              fontSize: 20,
              accentColor: '#16A34A',
              zLayer: 3,
            },
          ],
        },
        {
          id: uid('sc'),
          title: 'معبد الغابة وأشعة الشمس',
          durationSec: 5,
          backgroundId: 'ghibli_forest_shrine',
          studioMode: 'ghibli_2d',
          threePreset: 'spring_lattice',
          camera: 'zoom_in',
          cameraStrength: 0.45,
          transition: 'fade',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: false,
          whiteboardDrawDuration: 0.9,
          setting: 'none',
          cinematicFx: 'sunbeams',
          notes: 'دخل الاثنان بين الأشجار القديمة حيث تتسلل خيوط الشمس الذهبية فوق طريق المعبد الحجري.',
          actors: [
            createDefaultActor({
              name: 'مي',
              x: 0.46,
              y: 0.79,
              scale: 1.15,
              action: 'inspecting',
              mood: 'curious',
              prop: 'none',
              hairStyle: 'long_flowing',
              hairColor: '#4E3122',
              skinTone: '#FDE2C8',
              eyeColor: '#1F4E5F',
              topColor: '#D97757',
              bottomColor: '#4E3B31',
              accentColor: '#15803D',
            }, 'ghibli_forest_shrine'),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('particles', 5, true, false),
              particleStyle: 'bokeh',
              color: '#FBBF24',
              accentColor: '#15803D',
              zLayer: 0,
            },
            {
              ...createDefaultMotionLayer('floating_card', 5, true, false),
              title: 'مزار الغابة العتيق',
              subtitle: 'أشعة الشمس الذهبية',
              x: 0.76,
              y: 0.25,
              fontSize: 21,
              accentColor: '#15803D',
              zLayer: 2,
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 5, true, false),
              title: 'بين ظلال الغابة العتيقة، قادتهما الأشعة نحو المزار القديم.',
              y: 0.91,
              fontSize: 20,
              accentColor: '#15803D',
              zLayer: 3,
            },
          ],
        },
        {
          id: uid('sc'),
          title: 'بحيرة اليراعات والنجوم',
          durationSec: 5,
          backgroundId: 'ghibli_starlight_lake',
          studioMode: 'ghibli_2d',
          threePreset: 'quantum_orbit',
          camera: 'zoom_out',
          cameraStrength: 0.4,
          transition: 'fade',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: true,
          whiteboardDrawDuration: 0.9,
          setting: 'none',
          cinematicFx: 'fireflies',
          notes: 'وفي سكون الليل، أضاءت اليراعات صفحة البحيرة لتمنح قلبيهما سلاماً أبدياً.',
          actors: [
            createDefaultActor({
              name: 'أمين',
              x: 0.38,
              y: 0.79,
              scale: 1.12,
              action: 'idle',
              mood: 'grateful',
              prop: 'none',
              hairStyle: 'spiky_youth',
              hairColor: '#241C18',
              skinTone: '#F4C59F',
              eyeColor: '#3E2723',
              topColor: '#3B6E8C',
              bottomColor: '#3B4252',
              strokeColor: '#F8FAFC',
              accentColor: '#FACC15',
            }, 'ghibli_starlight_lake'),
            createDefaultActor({
              name: 'مي',
              x: 0.62,
              y: 0.79,
              scale: 1.08,
              flipX: true,
              speaking: false,
              action: 'idle',
              mood: 'calm',
              prop: 'none',
              hairStyle: 'long_flowing',
              hairColor: '#4E3122',
              skinTone: '#FDE2C8',
              eyeColor: '#1F4E5F',
              topColor: '#D97757',
              bottomColor: '#4E3B31',
              strokeColor: '#F8FAFC',
              accentColor: '#FACC15',
            }, 'ghibli_starlight_lake'),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('particles', 5, true, true),
              particleStyle: 'sparks',
              color: '#FACC15',
              accentColor: '#38BDF8',
              zLayer: 0,
            },
            {
              ...createDefaultMotionLayer('kinetic_title', 5, true, true),
              title: 'بحيرة اليراعات',
              x: 0.5,
              y: 0.16,
              fontSize: 34,
              color: '#F8FAFC',
              accentColor: '#FACC15',
              zLayer: 2,
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 5, true, true),
              title: 'تحت سماء النجوم واليراعات، يولد في القلب أملٌ لا ينطفئ.',
              y: 0.91,
              fontSize: 20,
              accentColor: '#FACC15',
              zLayer: 3,
            },
          ],
        },
      ],
    }),
  },
  {
    id: 'ghibli_lantern_twilight',
    labelAr: 'جيبلي · بلدة الفوانيس المضيئة',
    labelEn: 'Ghibli · Twilight Lantern Town',
    descAr: 'أزقة حجرية وفوانيس ورقية دافئة مستوحاة من سينما ميازاكي المسائية.',
    descEn: 'Warm paper lanterns and tiled dusk streets in nostalgic anime style.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'زقاق الفوانيس الدافئة',
      studioMode: 'ghibli_2d',
      aspectRatio: '16:9',
      fps: 24,
      bgAudioPresetId: 'mystery_noir',
      bgAudioVolume: 0.3,
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'غروب البلدة القديمة',
          durationSec: 5,
          backgroundId: 'ghibli_lantern_town',
          studioMode: 'ghibli_2d',
          camera: 'zoom_in',
          cameraStrength: 0.45,
          transition: 'cut',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: true,
          whiteboardDrawDuration: 0.9,
          setting: 'market',
          cinematicFx: 'fireflies',
          notes: 'عندما اشتعلت الفوانيس الورقية عند المغيب، استعادت المدينة نبضها الساحر.',
          actors: [
            createDefaultActor({
              name: 'شيزوكو',
              x: 0.5,
              y: 0.79,
              scale: 1.15,
              action: 'walk',
              mood: 'curious',
              prop: 'none',
              hairStyle: 'twin_braids',
              hairColor: '#241C18',
              skinTone: '#FDE2C8',
              eyeColor: '#2D211B',
              topColor: '#7A5C8E',
              bottomColor: '#3B4252',
              strokeColor: '#F8FAFC',
              accentColor: '#F97316',
            }, 'ghibli_lantern_town'),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('particles', 5, true, true),
              particleStyle: 'bokeh',
              color: '#F97316',
              accentColor: '#FACC15',
              zLayer: 0,
            },
            {
              ...createDefaultMotionLayer('kinetic_title', 5, true, true),
              title: 'زقاق الفوانيس الدافئة',
              x: 0.5,
              y: 0.16,
              fontSize: 34,
              color: '#F8FAFC',
              accentColor: '#F97316',
              zLayer: 2,
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 5, true, true),
              title: 'مع أول فانوس مضيء، تفتح البلدة أبواب حكاياتها.',
              y: 0.9,
              fontSize: 21,
              accentColor: '#F97316',
              zLayer: 3,
            },
          ],
        },
      ],
    }),
  },
  {
    id: 'ghibli_rain_station',
    labelAr: 'جيبلي · محطة المطر وطاحونة البحر',
    labelEn: 'Ghibli · Coastal Windmill & Rain Track',
    descAr: 'مشهدان حالمون بين المطر على محطة البحر وطاحونة الجرف الأخضر.',
    descEn: 'Reflective coastal train stop in the rain followed by sunny windmill cliffs.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'قطار المطر وطاحونة الساحل',
      studioMode: 'ghibli_2d',
      aspectRatio: '16:9',
      fps: 24,
      bgAudioPresetId: 'calm_lofi',
      bgAudioVolume: 0.3,
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'انتظار القطار تحت المطر',
          durationSec: 4.5,
          backgroundId: 'ghibli_rain_train',
          studioMode: 'ghibli_2d',
          camera: 'static',
          cameraStrength: 0.35,
          transition: 'cut',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: false,
          whiteboardDrawDuration: 0.9,
          setting: 'none',
          cinematicFx: 'rain',
          notes: 'وقف المسافر على الرصيف المبتل يستمع إلى صوت قطرات المطر بهدوء.',
          actors: [
            createDefaultActor({
              name: 'كازو',
              x: 0.48,
              y: 0.79,
              scale: 1.15,
              action: 'thinking',
              mood: 'calm',
              prop: 'briefcase',
              hairStyle: 'short_neat',
              hairColor: '#1E242B',
              skinTone: '#F4C59F',
              eyeColor: '#2D211B',
              topColor: '#5E8C61',
              bottomColor: '#2F4858',
              accentColor: '#0284C7',
            }, 'ghibli_rain_train'),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('particles', 4.5, true, false),
              particleStyle: 'bokeh',
              color: '#38BDF8',
              accentColor: '#BAE6FD',
            },
            {
              ...createDefaultMotionLayer('kinetic_title', 4.5, true, false),
              title: 'محطة المطر الهادئة',
              x: 0.5,
              y: 0.16,
              fontSize: 34,
              color: '#0F172A',
              accentColor: '#0284C7',
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 4.5, true, false),
              title: 'وقف المسافر على الرصيف المبتل يستمع إلى صوت قطرات المطر.',
              y: 0.9,
              fontSize: 20,
              accentColor: '#0284C7',
            },
          ],
        },
        {
          id: uid('sc'),
          title: 'إشراقة طاحونة البحر',
          durationSec: 4.5,
          backgroundId: 'ghibli_coastal_wind',
          studioMode: 'ghibli_2d',
          threePreset: 'spring_lattice',
          camera: 'pan_ltr',
          cameraStrength: 0.5,
          transition: 'fade',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: false,
          whiteboardDrawDuration: 0.9,
          setting: 'none',
          cinematicFx: 'floating_clouds',
          notes: 'وحين انقشعت الغيوم، دارت الطاحونة فوق الجرف المطل على البحر الأزرق.',
          actors: [
            createDefaultActor({
              name: 'كازو',
              x: 0.48,
              y: 0.79,
              scale: 1.15,
              action: 'wave',
              mood: 'happy',
              prop: 'none',
              hairStyle: 'short_neat',
              hairColor: '#1E242B',
              skinTone: '#F4C59F',
              eyeColor: '#2D211B',
              topColor: '#5E8C61',
              bottomColor: '#2F4858',
              accentColor: '#E11D48',
            }, 'ghibli_coastal_wind'),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('particles', 4.5, true, false),
              particleStyle: 'leaves',
              color: '#34D399',
              accentColor: '#FACC15',
            },
            {
              ...createDefaultMotionLayer('floating_card', 4.5, true, false),
              title: 'طاحونة الجرف الأخضر',
              subtitle: 'إطلالة الساحل المشرق',
              x: 0.76,
              y: 0.28,
              fontSize: 21,
              accentColor: '#E11D48',
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 4.5, true, false),
              title: 'انقشعت الغيوم ودارت الطاحونة فوق البحر الأزرق.',
              y: 0.9,
              fontSize: 20,
              accentColor: '#E11D48',
            },
          ],
        },
      ],
    }),
  },
];

export const OPUS_TEMPLATES: StudioTemplateMeta[] = [
  {
    id: 'opus_architecture_explainer',
    labelAr: 'أوبوس · شرح معماري وكود حي (3 مشاهد)',
    labelEn: 'Opus · System Architecture & Live Code (3 Scenes)',
    descAr: 'فيديو شبيه بأسلوب Claude Opus وRemotion: شبكة معمارية مترابطة + شاشة كود متحركة + مقارنة أداء.',
    descEn: 'Signature Claude Opus motion video: connected pipeline nodes, animated code terminal & benchmark bars.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'كيف يفكّر محرك أوبوس الهندسي؟',
      studioMode: 'opus_motion',
      aspectRatio: '16:9',
      fps: 30,
      bgAudioPresetId: 'calm_lofi',
      bgAudioVolume: 0.25,
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'المعمارية المتكاملة',
          durationSec: 4.5,
          backgroundId: 'opus_parchment',
          studioMode: 'opus_motion',
          threePreset: 'editorial_depth',
          camera: 'zoom_in',
          cameraStrength: 0.28,
          transition: 'cut',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: false,
          whiteboardDrawDuration: 0.6,
          setting: 'none',
          cinematicFx: 'none',
          notes: 'من الفكرة الخام إلى إخراج مرئي متناغم عبر أربع مراحل هندسية دقيقة.',
          actors: [],
          layers: [
            {
              ...createDefaultMotionLayer('particles', 4.5, true, false),
              particleStyle: 'bokeh',
              color: '#D97757',
              accentColor: '#94A3B8',
              zLayer: 0,
            },
            {
              ...createDefaultMotionLayer('opus_architecture_flow', 4.5, true, false),
              y: 0.54,
              zLayer: 1,
              shadowDepth: 0.92,
            },
            {
              ...createDefaultMotionLayer('kinetic_title', 4.5, true, false),
              title: 'هندسة الفيديو الخوارزمي',
              y: 0.16,
              fontSize: 36,
              color: '#191918',
              accentColor: '#D97757',
              zLayer: 2,
            },
            {
              ...createDefaultMotionLayer('floating_card', 4.5, true, false),
              title: 'طبقة عليا مع ظل',
              subtitle: 'عمق Three.js 3D',
              x: 0.82,
              y: 0.22,
              scale: 0.78,
              fontSize: 17,
              color: '#F8FAFC',
              bgColor: '#0F172A',
              accentColor: '#D97757',
              zLayer: 3,
              shadowDepth: 0.95,
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 4.5, true, false),
              title: 'كل مرحلة تنقل البيانات بسلاسة مع نبضات فيزيائية دقيقة.',
              y: 0.9,
              fontSize: 20,
              accentColor: '#D97757',
              zLayer: 3,
            },
          ],
        },
        {
          id: uid('sc'),
          title: 'تشغيل الكود المباشر',
          durationSec: 4.5,
          backgroundId: 'opus_terminal',
          studioMode: 'opus_motion',
          threePreset: 'glass_cards_3d',
          camera: 'static',
          cameraStrength: 0.2,
          transition: 'fade',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: false,
          whiteboardDrawDuration: 0.6,
          setting: 'none',
          cinematicFx: 'none',
          notes: 'يكتب النظام مشاهد الكود والبيانات في الزمن الحقيقي بوضوح تام.',
          actors: [],
          layers: [
            {
              ...createDefaultMotionLayer('particles', 4.5, true, true),
              particleStyle: 'bokeh',
              color: '#38BDF8',
              accentColor: '#F97316',
              zLayer: 0,
            },
            {
              ...createDefaultMotionLayer('opus_terminal_code', 4.5, true, true),
              y: 0.54,
              zLayer: 1,
              shadowDepth: 0.92,
            },
            {
              ...createDefaultMotionLayer('kinetic_title', 4.5, true, true),
              title: 'توليد المشاهد برمجياً',
              y: 0.14,
              fontSize: 34,
              color: '#F8FAFC',
              accentColor: '#F97316',
              zLayer: 2,
            },
            {
              ...createDefaultMotionLayer('floating_card', 4.5, true, true),
              title: 'تزامن 60 FPS',
              subtitle: 'تدرّج طبقات + ظلال',
              x: 0.81,
              y: 0.26,
              scale: 0.78,
              fontSize: 17,
              color: '#FFFFFF',
              bgColor: '#0F172A',
              accentColor: '#38BDF8',
              zLayer: 3,
              shadowDepth: 0.96,
            },
          ],
        },
        {
          id: uid('sc'),
          title: 'مؤشر القفزة في الأداء',
          durationSec: 4.5,
          backgroundId: 'opus_keynote_warm',
          studioMode: 'opus_motion',
          threePreset: 'gravity_bounce',
          camera: 'zoom_in',
          cameraStrength: 0.25,
          transition: 'fade',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: false,
          whiteboardDrawDuration: 0.6,
          setting: 'none',
          cinematicFx: 'none',
          notes: 'النتيجة: دقة أعلى وسرعة إنتاج تصل إلى عشرة أضعاف.',
          actors: [],
          layers: [
            {
              ...createDefaultMotionLayer('particles', 4.5, true, true),
              particleStyle: 'bokeh',
              color: '#D97757',
              accentColor: '#FACC15',
              zLayer: 0,
            },
            {
              ...createDefaultMotionLayer('opus_chart_bars', 4.5, true, true),
              y: 0.54,
              zLayer: 1,
              shadowDepth: 0.94,
            },
            {
              ...createDefaultMotionLayer('kinetic_title', 4.5, true, true),
              title: 'النتيجة المقاسة',
              y: 0.15,
              fontSize: 34,
              color: '#FAF9F5',
              accentColor: '#D97757',
              zLayer: 2,
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 4.5, true, true),
              title: 'النتيجة: دقة أعلى وسرعة إنتاج تصل إلى عشرة أضعاف.',
              y: 0.91,
              fontSize: 20,
              accentColor: '#D97757',
              zLayer: 3,
            },
          ],
        },
      ],
    }),
  },
  {
    id: 'opus_math_bento_story',
    labelAr: 'أوبوس · رياضيات وبطاقات Bento (مشهدان)',
    labelEn: 'Opus · Math Plot & Bento Showcase (2 Scenes)',
    descAr: 'منحنى رياضي بأسلوب 3Blue1Brown يليه استعراض بطاقات Bento ونتيجة رقمية مدارية.',
    descEn: '3B1B illuminated curve plotting followed by staggered Bento cards and metric orb.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'فيزياء التخميد والجمال الهندسي',
      studioMode: 'opus_motion',
      aspectRatio: '16:9',
      fps: 30,
      bgAudioPresetId: 'scifi_synth',
      bgAudioVolume: 0.22,
      enable3DPhysics: true,
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'معادلة الحركة الموزونة',
          durationSec: 4.5,
          backgroundId: 'opus_math_dark',
          studioMode: 'opus_motion',
          threePreset: 'quantum_orbit',
          camera: 'zoom_in',
          cameraStrength: 0.22,
          transition: 'cut',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: false,
          whiteboardDrawDuration: 0.6,
          setting: 'none',
          cinematicFx: 'none',
          notes: 'هنا يتزن التذبذب الرياضي ليصنع حركة ناعمة مريحة للعين.',
          actors: [],
          layers: [
            {
              ...createDefaultMotionLayer('particles', 4.5, true, true),
              particleStyle: 'bokeh',
              color: '#38BDF8',
              accentColor: '#D97757',
              zLayer: 0,
            },
            {
              ...createDefaultMotionLayer('opus_math_curve', 4.5, true, true),
              y: 0.52,
              zLayer: 1,
              shadowDepth: 0.94,
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 4.5, true, true),
              title: 'معادلة التخميد المتوازن تمنح الحركة سلاسة فيزيائية.',
              y: 0.91,
              fontSize: 20,
              accentColor: '#38BDF8',
              zLayer: 3,
            },
          ],
        },
        {
          id: uid('sc'),
          title: 'بطاقات المكونات الأربع',
          durationSec: 4.5,
          backgroundId: 'opus_glass_ui',
          studioMode: 'opus_motion',
          threePreset: 'glass_cards_3d',
          camera: 'static',
          cameraStrength: 0.2,
          transition: 'fade',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: false,
          whiteboardDrawDuration: 0.6,
          setting: 'none',
          cinematicFx: 'none',
          notes: 'أربع ركائز تحول أي شرح تقني إلى فيديو احترافي خلال ثوانٍ.',
          actors: [],
          layers: [
            {
              ...createDefaultMotionLayer('particles', 4.5, true, true),
              particleStyle: 'bokeh',
              color: '#D97757',
              accentColor: '#38BDF8',
              zLayer: 0,
            },
            {
              ...createDefaultMotionLayer('opus_bento_cards', 4.5, true, true),
              title: 'عناصر الإبهار البصري',
              y: 0.54,
              zLayer: 1,
              shadowDepth: 0.92,
            },
            {
              ...createDefaultMotionLayer('floating_card', 4.5, true, true),
              title: 'فيزياء نوابض مخمّدة',
              subtitle: 'تباعد طبقات + ظلال حقيقية',
              x: 0.78,
              y: 0.2,
              fontSize: 18,
              scale: 0.85,
              color: '#F8FAFC',
              bgColor: 'rgba(15, 23, 42, 0.95)',
              accentColor: '#D97757',
              zLayer: 3,
              shadowDepth: 0.95,
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 4.5, true, true),
              title: 'أربع ركائز تحول أي شرح تقني إلى فيديو احترافي.',
              y: 0.91,
              fontSize: 20,
              accentColor: '#D97757',
              zLayer: 3,
            },
          ],
        },
      ],
    }),
  },
  {
    id: 'opus_layered_depth_showcase',
    labelAr: 'أوبوس 3D · طبقات متراكبة وظلال عميقة (3 مشاهد)',
    labelEn: 'Opus 3D · Multi-Layer Depth & Cast Shadows (3 Scenes)',
    descAr: 'يجمع بين فضاء Three.js الثلاثي الأبعاد والفيزياء مع بطاقات متراكبة وظلال متدرجة تفصل كل طبقة بوضوح.',
    descEn: 'Three.js physics 3D rig paired with staggered zLayer cards and crisp directional drop shadows.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'عمق الطبقات في فيديوهات أوبوس',
      studioMode: 'opus_motion',
      aspectRatio: '16:9',
      fps: 30,
      bgAudioPresetId: 'scifi_synth',
      bgAudioVolume: 0.24,
      enable3DPhysics: true,
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'تراكم الطبقات الذكي',
          durationSec: 5,
          backgroundId: 'opus_glass_ui',
          studioMode: 'opus_motion',
          threePreset: 'editorial_depth',
          threeIntensity: 1.0,
          camera: 'zoom_in',
          cameraStrength: 0.28,
          transition: 'cut',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: false,
          whiteboardDrawDuration: 0.6,
          setting: 'none',
          cinematicFx: 'none',
          notes: 'المشهد يجمع عمق Three.js مع أربع طبقات متدرجة وظلال تفصل كل عنصر.',
          actors: [],
          layers: [
            {
              ...createDefaultMotionLayer('particles', 5, true, true),
              particleStyle: 'bokeh',
              color: '#38BDF8',
              accentColor: '#D97757',
              zLayer: 0,
            },
            {
              ...createDefaultMotionLayer('opus_architecture_flow', 5, true, true),
              title: 'طبقات الموشن المتزامنة',
              x: 0.48,
              y: 0.54,
              zLayer: 1,
              shadowDepth: 0.92,
            },
            {
              ...createDefaultMotionLayer('kinetic_title', 5, true, true),
              title: 'عمق ثلاثي الأبعاد وظلال متعددة',
              subtitle: 'Three.js + فيزياء + تباين الطبقات',
              x: 0.5,
              y: 0.14,
              fontSize: 34,
              color: '#F8FAFC',
              accentColor: '#D97757',
              zLayer: 2,
            },
            {
              ...createDefaultMotionLayer('floating_card', 5, true, true),
              title: 'طبقة عائمة + ظل عميق',
              subtitle: 'Z-Tier 3 Parallax',
              x: 0.81,
              y: 0.28,
              scale: 0.82,
              fontSize: 18,
              color: '#FFFFFF',
              bgColor: '#0F172A',
              accentColor: '#38BDF8',
              zLayer: 3,
              shadowDepth: 0.96,
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 5, true, true),
              title: 'كل طبقة تطفو في مستواها مع ظل واقعي يبرز الفارق بينها.',
              y: 0.91,
              fontSize: 20,
              accentColor: '#D97757',
              zLayer: 3,
            },
          ],
        },
        {
          id: uid('sc'),
          title: 'كود + بطاقة مؤشر متراكبة',
          durationSec: 5,
          backgroundId: 'opus_terminal',
          studioMode: 'opus_motion',
          threePreset: 'glass_cards_3d',
          threeIntensity: 1.0,
          camera: 'pan_ltr',
          cameraStrength: 0.22,
          transition: 'fade',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: false,
          whiteboardDrawDuration: 0.6,
          setting: 'none',
          cinematicFx: 'none',
          notes: 'شاشة الكود في المستوى المتوسط تطفو فوقها بطاقة عدّاد رقمي بظل ملموس.',
          actors: [],
          layers: [
            {
              ...createDefaultMotionLayer('opus_terminal_code', 5, true, true),
              x: 0.44,
              y: 0.52,
              scale: 0.94,
              zLayer: 1,
              shadowDepth: 0.9,
            },
            {
              ...createDefaultMotionLayer('stat_counter', 5, true, true),
              title: 'استقرار الإطارات',
              numericValue: 60,
              numericSuffix: ' FPS',
              x: 0.8,
              y: 0.62,
              scale: 0.88,
              accentColor: '#38BDF8',
              zLayer: 3,
              shadowDepth: 0.96,
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 5, true, true),
              title: 'تتراكب نوافذ الكود مع بطاقات الإحصاء بفضل الظلال متعددة الطبقات.',
              y: 0.91,
              fontSize: 20,
              accentColor: '#38BDF8',
              zLayer: 3,
            },
          ],
        },
        {
          id: uid('sc'),
          title: 'الأعمدة البيانية وفيزياء الارتداد',
          durationSec: 5,
          backgroundId: 'opus_keynote_warm',
          studioMode: 'opus_motion',
          threePreset: 'gravity_bounce',
          threeIntensity: 0.95,
          camera: 'zoom_in',
          cameraStrength: 0.24,
          transition: 'fade',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: false,
          whiteboardDrawDuration: 0.6,
          setting: 'none',
          cinematicFx: 'none',
          notes: 'أجسام ثلاثية الأبعاد ترتد بفيزياء الجاذبية خلف مخطط الأداء المقارن.',
          actors: [],
          layers: [
            {
              ...createDefaultMotionLayer('opus_chart_bars', 5, true, true),
              x: 0.42,
              y: 0.54,
              scale: 0.92,
              zLayer: 1,
              shadowDepth: 0.92,
            },
            {
              ...createDefaultMotionLayer('opus_metric_hero', 5, true, true),
              title: 'تسارع الإخراج',
              numericValue: 12,
              numericSuffix: 'x',
              x: 0.8,
              y: 0.44,
              scale: 0.82,
              accentColor: '#D97757',
              zLayer: 3,
              shadowDepth: 0.96,
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 5, true, true),
              title: 'انتاج فيديو متكامل بثلاثي الأبعاد وفيزياء وحركة غرافيك عالية الدقة.',
              y: 0.91,
              fontSize: 20,
              accentColor: '#D97757',
              zLayer: 3,
            },
          ],
        },
      ],
    }),
  },
];

export const STICKMAN_3D_TEMPLATES: StudioTemplateMeta[] = [
  {
    id: 'stick3d_neon_duel',
    labelAr: 'ستيك مان 3D · عرض حلبة النيون والمؤثرات',
    labelEn: 'Stickman 3D · Neon Arena Showcase',
    descAr: 'شخصيات ستيك مان ثلاثية الأبعاد لامعة بهالات ضوئية وحلبة نيون وفيزياء Three.js.',
    descEn: 'Glossy 3D capsule stickmen with glowing aura trails, neon spotlights, and arena physics.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'قوة الأبعاد الثلاثية والمؤثرات',
      studioMode: 'stickman_3d',
      aspectRatio: '16:9',
      fps: 30,
      bgAudioPresetId: 'scifi_synth',
      bgAudioVolume: 0.28,
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'دخول حلبة النيون',
          durationSec: 4.5,
          backgroundId: 'stick3d_neon_arena',
          studioMode: 'stickman_3d',
          threePreset: 'stick3d_arena',
          threeIntensity: 1.0,
          camera: 'zoom_in',
          cameraStrength: 0.35,
          transition: 'cut',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: true,
          whiteboardDrawDuration: 0.5,
          setting: 'none',
          cinematicFx: 'none',
          notes: 'مرحباً بكم في ستوديو ستيك مان ثلاثي الأبعاد مع هالات ضوئية وحركة ناعمة.',
          actors: [
            createDefaultActor(
              {
                name: 'نيون',
                x: 0.38,
                y: 0.78,
                scale: 1.18,
                strokeColor: '#F8FAFC',
                accentColor: '#38BDF8',
                topColor: '#0EA5E9',
                action: 'celebrating',
                mood: 'happy',
                prop: 'none',
                speaking: true,
              },
              'stick3d_neon_arena'
            ),
            createDefaultActor(
              {
                name: 'أورورا',
                x: 0.65,
                y: 0.78,
                scale: 1.15,
                flipX: true,
                strokeColor: '#F8FAFC',
                accentColor: '#A855F7',
                topColor: '#9333EA',
                action: 'wave',
                mood: 'excited',
                prop: 'none',
                speaking: false,
              },
              'stick3d_neon_arena'
            ),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('particles', 4.5, true, true),
              particleStyle: 'sparks',
              color: '#38BDF8',
              accentColor: '#EC4899',
              zLayer: 0,
            },
            {
              ...createDefaultMotionLayer('kinetic_title', 4.5, true, true),
              title: 'ستيك مان 3D بالمؤثرات',
              x: 0.5,
              y: 0.16,
              fontSize: 40,
              color: '#FFFFFF',
              accentColor: '#38BDF8',
              zLayer: 2,
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 4.5, true, true),
              title: 'إضاءة حجمية وهالات طاقة ثلاثية الأبعاد مع فيزياء واقعية.',
              y: 0.91,
              fontSize: 20,
              accentColor: '#38BDF8',
              zLayer: 3,
            },
          ],
        },
        {
          id: uid('sc'),
          title: 'القفزة الكونية',
          durationSec: 4.5,
          backgroundId: 'stick3d_cyber_grid',
          studioMode: 'stickman_3d',
          threePreset: 'quantum_orbit',
          threeIntensity: 1.0,
          camera: 'pan_ltr',
          cameraStrength: 0.3,
          transition: 'fade',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: true,
          whiteboardDrawDuration: 0.5,
          setting: 'none',
          cinematicFx: 'none',
          notes: 'في عالم الشبكة السيبرانية تتفاعل الشخصيات مع المدارات المضيئة.',
          actors: [
            createDefaultActor(
              {
                name: 'نيون',
                x: 0.5,
                y: 0.78,
                scale: 1.24,
                strokeColor: '#F8FAFC',
                accentColor: '#EC4899',
                topColor: '#DB2777',
                action: 'jump',
                mood: 'excited',
                prop: 'wand',
                speaking: true,
              },
              'stick3d_cyber_grid'
            ),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('speed_lines', 4.5, true, true),
              accentColor: '#EC4899',
              zLayer: 0,
            },
            {
              ...createDefaultMotionLayer('stat_counter', 4.5, true, true),
              title: 'طاقة المؤثرات',
              numericValue: 100,
              numericSuffix: '%',
              x: 0.8,
              y: 0.32,
              scale: 0.86,
              accentColor: '#EC4899',
              zLayer: 3,
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 4.5, true, true),
              title: 'مدارات طاقة ثلاثية الأبعاد تزيد المشهد حيوية وإبهاراً.',
              y: 0.91,
              fontSize: 20,
              accentColor: '#EC4899',
              zLayer: 3,
            },
          ],
        },
      ],
    }),
  },
  {
    id: 'stick3d_golden_keynote',
    labelAr: 'ستيك مان 3D · تقديم فخم على المسرح الذهبي',
    labelEn: 'Stickman 3D · Golden Stage Presentation',
    descAr: 'مقدّم ثلاثي الأبعاد لامع تحت إضاءة المسرح الذهبي مع بطاقات موشن غرافيك.',
    descEn: 'Glossy metallic presenter under dramatic golden spotlight with elevated motion cards.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'العرض الذهبي ثلاثي الأبعاد',
      studioMode: 'stickman_3d',
      aspectRatio: '16:9',
      fps: 30,
      bgAudioPresetId: 'scifi_synth',
      bgAudioVolume: 0.24,
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'إشراقة الفكرة',
          durationSec: 5,
          backgroundId: 'stick3d_golden_stage',
          studioMode: 'stickman_3d',
          threePreset: 'stick3d_arena',
          threeIntensity: 0.95,
          camera: 'zoom_in',
          cameraStrength: 0.25,
          transition: 'cut',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: true,
          whiteboardDrawDuration: 0.5,
          setting: 'none',
          cinematicFx: 'none',
          notes: 'كل فكرة عظيمة تبدأ بلحظة إشراق واحدة على المسرح.',
          actors: [
            createDefaultActor(
              {
                name: 'المقدّم',
                x: 0.34,
                y: 0.78,
                scale: 1.18,
                strokeColor: '#FEF3C7',
                accentColor: '#F59E0B',
                topColor: '#D97706',
                action: 'presenting',
                mood: 'proud',
                prop: 'microphone',
                speaking: true,
              },
              'stick3d_golden_stage'
            ),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('particles', 5, true, true),
              particleStyle: 'bokeh',
              color: '#FBBF24',
              zLayer: 0,
            },
            {
              ...createDefaultMotionLayer('floating_card', 5, true, true),
              title: 'الفكرة المحورية',
              subtitle: 'تصميم بصري لامع',
              x: 0.68,
              y: 0.42,
              scale: 0.96,
              color: '#FEF3C7',
              bgColor: '#1C1917',
              accentColor: '#F59E0B',
              zLayer: 2,
              shadowDepth: 0.95,
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 5, true, true),
              title: 'اعرض أفكارك بأسلوب ثلاثي الأبعاد لامع وجذاب.',
              y: 0.91,
              fontSize: 20,
              accentColor: '#F59E0B',
              zLayer: 3,
            },
          ],
        },
      ],
    }),
  },
  {
    id: 'stick3d_aurora_story',
    labelAr: 'ستيك مان 3D · رحلة الشفق الكوني (Reels)',
    labelEn: 'Stickman 3D · Cosmic Aurora Journey (9:16)',
    descAr: 'فيديو عمودي سريع ومبهر بألوان الشفق القطبي والهالات المضيئة.',
    descEn: 'Vertical reel featuring aurora curtains, floating crystal lab, and energetic sparks.',
    aspectRatio: '9:16',
    build: () => ({
      id: uid('proj'),
      title: 'رحلة الشفق الكوني',
      studioMode: 'stickman_3d',
      aspectRatio: '9:16',
      fps: 30,
      bgAudioPresetId: 'scifi_synth',
      bgAudioVolume: 0.28,
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'تحت الشفق',
          durationSec: 4.5,
          backgroundId: 'stick3d_void_aurora',
          studioMode: 'stickman_3d',
          threePreset: 'quantum_orbit',
          threeIntensity: 1.0,
          camera: 'dramatic_push',
          cameraStrength: 0.35,
          transition: 'cut',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: false,
          whiteboardDrawDuration: 0.5,
          setting: 'none',
          cinematicFx: 'none',
          notes: 'انطلق في رحلة بين النجوم مع مؤثرات الضوء والحركة.',
          actors: [
            createDefaultActor(
              {
                name: 'ستار',
                x: 0.5,
                y: 0.78,
                scale: 1.25,
                strokeColor: '#F8FAFC',
                accentColor: '#2DD4BF',
                topColor: '#0D9488',
                action: 'explaining',
                mood: 'excited',
                prop: 'none',
                speaking: true,
              },
              'stick3d_void_aurora'
            ),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('particles', 4.5, true, true),
              particleStyle: 'sparks',
              color: '#A855F7',
              accentColor: '#2DD4BF',
              zLayer: 0,
            },
            {
              ...createDefaultMotionLayer('kinetic_title', 4.5, true, true),
              title: 'عالم الشفق الكوني',
              x: 0.5,
              y: 0.16,
              fontSize: 36,
              color: '#FFFFFF',
              accentColor: '#2DD4BF',
              zLayer: 2,
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 4.5, true, true),
              title: 'حركة انسيابية وإضاءة ساحرة تناسب مقاطع الريلز.',
              y: 0.9,
              fontSize: 20,
              accentColor: '#2DD4BF',
              zLayer: 3,
            },
          ],
        },
      ],
    }),
  },
];

export const LEGO_3D_TEMPLATES: StudioTemplateMeta[] = [
  {
    id: 'lego_city_adventure',
    labelAr: 'ليغو · مغامرة مدينة المكعبات (مشهدان)',
    labelEn: 'LEGO · Sunny Brick City Adventure (2 Scenes)',
    descAr: 'شخصيات ميني فيغر لامعة في مدينة المكعبات مع مكعبات Three.js ترتد بفيزياء واقعية.',
    descEn: 'Classic glossy LEGO minifigures in a studded brick city with bouncing ABS bricks.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'مغامرة مدينة الليغو',
      studioMode: 'lego_3d',
      aspectRatio: '16:9',
      fps: 30,
      bgAudioPresetId: 'playful_adventure',
      bgAudioVolume: 0.28,
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'صباح الخير يا مدينة المكعبات!',
          durationSec: 4.5,
          backgroundId: 'lego_sunny_city',
          studioMode: 'lego_3d',
          threePreset: 'lego_brick_world',
          threeIntensity: 1.0,
          camera: 'zoom_in',
          cameraStrength: 0.25,
          transition: 'cut',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: false,
          whiteboardDrawDuration: 0.45,
          setting: 'none',
          cinematicFx: 'none',
          notes: 'هيا نبني اليوم أعلى برج في مدينة المكعبات الملونة!',
          actors: [
            createDefaultActor(
              {
                name: 'أمين',
                x: 0.36,
                y: 0.78,
                scale: 1.24,
                strokeColor: '#0F172A',
                accentColor: '#E11D48',
                topColor: '#E11D48',
                bottomColor: '#0055BF',
                skinTone: '#FFD500',
                action: 'wave',
                mood: 'happy',
                prop: 'none',
                speaking: true,
              },
              'lego_sunny_city'
            ),
            createDefaultActor(
              {
                name: 'سارة',
                x: 0.64,
                y: 0.78,
                scale: 1.22,
                flipX: true,
                strokeColor: '#0F172A',
                accentColor: '#16A34A',
                topColor: '#16A34A',
                bottomColor: '#1E293B',
                skinTone: '#FFD500',
                action: 'celebrating',
                mood: 'excited',
                prop: 'none',
                speaking: false,
              },
              'lego_sunny_city'
            ),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('particles', 4.5, true, false),
              particleStyle: 'confetti',
              color: '#E11D48',
              accentColor: '#FACC15',
              zLayer: 0,
            },
            {
              ...createDefaultMotionLayer('kinetic_title', 4.5, true, false),
              title: 'عالم مكعبات الليغو',
              x: 0.5,
              y: 0.16,
              fontSize: 40,
              color: '#0F172A',
              accentColor: '#E11D48',
              zLayer: 2,
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 4.5, true, false),
              title: 'هيا نبني معاً مدينة مليئة بالألوان والمغامرات!',
              y: 0.91,
              fontSize: 20,
              accentColor: '#E11D48',
              zLayer: 3,
            },
          ],
        },
        {
          id: uid('sc'),
          title: 'العمل الجماعي في الورشة',
          durationSec: 4.5,
          backgroundId: 'lego_workshop_table',
          studioMode: 'lego_3d',
          threePreset: 'lego_brick_world',
          threeIntensity: 1.0,
          camera: 'pan_ltr',
          cameraStrength: 0.22,
          transition: 'fade',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: false,
          whiteboardDrawDuration: 0.45,
          setting: 'none',
          cinematicFx: 'none',
          notes: 'كل مكعب صغير يصنع فرقاً كبيراً عندما نبني معاً.',
          actors: [
            createDefaultActor(
              {
                name: 'أمين',
                x: 0.45,
                y: 0.78,
                scale: 1.28,
                strokeColor: '#0F172A',
                accentColor: '#2563EB',
                topColor: '#2563EB',
                bottomColor: '#334155',
                skinTone: '#FFD500',
                action: 'explaining',
                mood: 'proud',
                prop: 'lightbulb',
                speaking: true,
              },
              'lego_workshop_table'
            ),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('stat_counter', 4.5, true, false),
              title: 'عدد المكعبات',
              numericValue: 250,
              numericSuffix: '+',
              x: 0.78,
              y: 0.34,
              scale: 0.85,
              accentColor: '#2563EB',
              zLayer: 3,
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 4.5, true, false),
              title: 'فكرة بسيطة + مكعبات ملونة = إبداع بلا حدود!',
              y: 0.91,
              fontSize: 20,
              accentColor: '#2563EB',
              zLayer: 3,
            },
          ],
        },
      ],
    }),
  },
  {
    id: 'lego_space_mission',
    labelAr: 'ليغو · مهمة محطة الفضاء',
    labelEn: 'LEGO · Space Station Mission',
    descAr: 'رائد فضاء ليغو في محطة المكعبات مع كواكب ومكعبات عائمة في الجاذبية.',
    descEn: 'LEGO astronaut adventure aboard a glowing orbit brick station.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'مهمة ليغو الفضائية',
      studioMode: 'lego_3d',
      aspectRatio: '16:9',
      fps: 30,
      bgAudioPresetId: 'scifi_synth',
      bgAudioVolume: 0.26,
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'الوصول للمحطة المدارية',
          durationSec: 4.5,
          backgroundId: 'lego_space_station',
          studioMode: 'lego_3d',
          threePreset: 'lego_brick_world',
          threeIntensity: 1.0,
          camera: 'zoom_out',
          cameraStrength: 0.28,
          transition: 'cut',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: false,
          whiteboardDrawDuration: 0.45,
          setting: 'none',
          cinematicFx: 'none',
          notes: 'المكعبات تطفو في الفضاء! استعدوا لاكتشاف كوكب جديد.',
          actors: [
            createDefaultActor(
              {
                name: 'رائد الليغو',
                x: 0.5,
                y: 0.78,
                scale: 1.28,
                strokeColor: '#F8FAFC',
                accentColor: '#FACC15',
                topColor: '#E2E8F0',
                bottomColor: '#64748B',
                skinTone: '#FFD500',
                action: 'jump',
                mood: 'excited',
                prop: 'none',
                speaking: true,
              },
              'lego_space_station'
            ),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('particles', 4.5, true, true),
              particleStyle: 'sparks',
              color: '#FACC15',
              accentColor: '#38BDF8',
              zLayer: 0,
            },
            {
              ...createDefaultMotionLayer('kinetic_title', 4.5, true, true),
              title: 'مهمة محطة الفضاء',
              x: 0.5,
              y: 0.16,
              fontSize: 38,
              color: '#F8FAFC',
              accentColor: '#FACC15',
              zLayer: 2,
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 4.5, true, true),
              title: 'استكشاف النجوم بمكعبات الليغو اللامعة!',
              y: 0.91,
              fontSize: 20,
              accentColor: '#FACC15',
              zLayer: 3,
            },
          ],
        },
      ],
    }),
  },
  {
    id: 'lego_castle_knights',
    labelAr: 'ليغو · قلعة الفرسان والكنز',
    labelEn: 'LEGO · Castle Knights Quest',
    descAr: 'قصة فرسان ليغو في القلعة الكلاسيكية مع دروع وسيوف ومؤثرات مبهجة.',
    descEn: 'Playful medieval brick castle adventure with knights, flags, and treasure.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'حكاية قلعة الليغو',
      studioMode: 'lego_3d',
      aspectRatio: '16:9',
      fps: 30,
      bgAudioPresetId: 'playful_adventure',
      bgAudioVolume: 0.28,
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'أمام بوابة القلعة',
          durationSec: 4.5,
          backgroundId: 'lego_castle_kingdom',
          studioMode: 'lego_3d',
          threePreset: 'lego_brick_world',
          threeIntensity: 0.95,
          camera: 'zoom_in',
          cameraStrength: 0.26,
          transition: 'cut',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: false,
          whiteboardDrawDuration: 0.45,
          setting: 'none',
          cinematicFx: 'none',
          notes: 'الأعلام ترفرف فوق القلعة وبانتظارنا مغامرة شيقة!',
          actors: [
            createDefaultActor(
              {
                name: 'الفارس',
                x: 0.46,
                y: 0.78,
                scale: 1.26,
                strokeColor: '#0F172A',
                accentColor: '#D97706',
                topColor: '#DC2626',
                bottomColor: '#334155',
                skinTone: '#FFD500',
                action: 'presenting',
                mood: 'proud',
                prop: 'sword',
                speaking: true,
              },
              'lego_castle_kingdom'
            ),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('particles', 4.5, true, false),
              particleStyle: 'confetti',
              color: '#FACC15',
              accentColor: '#DC2626',
              zLayer: 0,
            },
            {
              ...createDefaultMotionLayer('kinetic_title', 4.5, true, false),
              title: 'قلعة الفرسان',
              x: 0.5,
              y: 0.16,
              fontSize: 40,
              color: '#0F172A',
              accentColor: '#DC2626',
              zLayer: 2,
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 4.5, true, false),
              title: 'مغامرة مرحة داخل قلعة مبنية بالكامل من المكعبات!',
              y: 0.91,
              fontSize: 20,
              accentColor: '#D97706',
              zLayer: 3,
            },
          ],
        },
      ],
    }),
  },
];

export const JOURNALIST_TEMPLATES: StudioTemplateMeta[] = [
  {
    id: 'journalist_news_bulletin',
    labelAr: 'نشرة أخبار رئيسية (مذيع الاستوديو)',
    labelEn: 'News Bulletin (Anchor Desk)',
    descAr: 'مذيع أخبار داخل استوديو تلفزيوني احترافي يلقي النشرة مع شريط أخبار وعناوين مباشرة.',
    descEn: 'Studio news anchor delivering headline bulletin from the broadcast desk.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'نشرة الأخبار الرئيسية',
      studioMode: 'journalist',
      journalistFormat: 'news_bulletin',
      aspectRatio: '16:9',
      fps: 30,
      bgAudioPresetId: 'scifi_synth',
      bgAudioVolume: 0.2,
      language: 'ar',
      arabicDialect: 'msa',
      voiceEmotion: 'news_anchor',
      rhetoricLevel: 'eloquent_literary',
      voiceSpeakerMode: 'single',
      speakers: [{ role: 'A', name: 'المذيع طارق', voice: 'Charon' }],
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'عناوين النشرة الرئيسية',
          durationSec: 5.5,
          backgroundId: 'news_anchor_desk',
          studioMode: 'journalist',
          threePreset: 'editorial_depth',
          threeIntensity: 0.82,
          camera: 'zoom_in',
          cameraStrength: 0.2,
          transition: 'cut',
          showGroundLine: false,
          groundY: 0.8,
          showVignette: false,
          whiteboardDrawDuration: 0.4,
          setting: 'news_desk_studio',
          cinematicFx: 'none',
          stageObjects: [
            createDefaultStageObject('news_desk', { x: 0.5, y: 0.82, scale: 1.08, layerOrder: 'front', accentColor: '#2563EB' }),
            createDefaultStageObject('broadcast_camera', { x: 0.14, y: 0.82, scale: 0.85, layerOrder: 'front', flipX: true }),
          ],
          notes: 'أهلاً بكم إلى نشرة الأخبار، نستعرض في هذه الجولة أبرز التطورات الاقتصادية والتقنية اليوم.',
          turns: [
            {
              id: uid('trn'),
              speakerRole: 'A',
              speakerName: 'المذيع طارق',
              voice: 'Charon',
              emotion: 'news_anchor',
              text: 'أهلاً بكم إلى نشرة الأخبار الرئيسية، نستعرض في هذه الجولة أبرز التطورات الاقتصادية والتقنية حول العالم.',
            },
          ],
          actors: [
            createDefaultActor(
              {
                name: 'المذيع طارق',
                x: 0.5,
                y: 0.8,
                scale: 1.18,
                topColor: '#1E293B',
                bottomColor: '#0F172A',
                accentColor: '#2563EB',
                action: 'presenting',
                mood: 'proud',
                prop: 'tie',
                speaking: true,
              },
              'news_anchor_desk'
            ),
          ],
          layers: [
            { ...createDefaultMotionLayer('news_live_bug', 5.5, true, true), title: 'مباشر', subtitle: 'استوديو الأخبار', zLayer: 3 },
            { ...createDefaultMotionLayer('lower_third', 5.5, true, true), title: 'طارق المنصور', subtitle: 'مقدم النشرة الرئيسية', x: 0.28, y: 0.78, accentColor: '#2563EB', zLayer: 3 },
            { ...createDefaultMotionLayer('news_ticker_bar', 5.5, true, true), title: 'نشرة الأخبار: تحولات متسارعة في قطاع التكنولوجيا والطاقة النظيفة', accentColor: '#2563EB', zLayer: 3 },
          ],
        },
      ],
    }),
  },
  {
    id: 'journalist_field_report',
    labelAr: 'مراسل ميداني (نقل خبر من الخارج)',
    labelEn: 'Field Report (Live From Scene)',
    descAr: 'تحويل الكلمة من مذيع الاستوديو إلى مراسل ينقل الخبر مباشرة من الموقع الخارجي.',
    descEn: 'Studio anchor hands off to an outdoor live field reporter beside an SNG van.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'تغطية ميدانية مباشرة',
      studioMode: 'journalist',
      journalistFormat: 'field_report',
      aspectRatio: '16:9',
      fps: 30,
      bgAudioPresetId: 'scifi_synth',
      bgAudioVolume: 0.18,
      language: 'ar',
      arabicDialect: 'msa',
      voiceEmotion: 'field_reporter',
      rhetoricLevel: 'eloquent_literary',
      voiceSpeakerMode: 'dual',
      speakers: [
        { role: 'A', name: 'المذيع طارق', voice: 'Charon' },
        { role: 'B', name: 'المراسلة سارة', voice: 'Aoede' },
      ],
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'رسالة المراسل من الموقع',
          durationSec: 6.5,
          backgroundId: 'news_field_outdoor',
          studioMode: 'journalist',
          threePreset: 'editorial_depth',
          threeIntensity: 0.85,
          camera: 'handheld_drift',
          cameraStrength: 0.22,
          transition: 'cut',
          showGroundLine: false,
          groundY: 0.8,
          showVignette: false,
          whiteboardDrawDuration: 0.4,
          setting: 'field_broadcast',
          cinematicFx: 'none',
          stageObjects: [
            createDefaultStageObject('satellite_van', { x: 0.8, y: 0.8, scale: 0.96, layerOrder: 'back', anim: 'none' }),
            createDefaultStageObject('broadcast_camera', { x: 0.2, y: 0.82, scale: 0.86, layerOrder: 'front', flipX: true }),
          ],
          notes: 'طارق ينقل الكلمة إلى المراسلة سارة التي تصف المشهد الحي من الساحة الخارجية.',
          turns: [
            {
              id: uid('trn'),
              speakerRole: 'A',
              speakerName: 'المذيع طارق',
              voice: 'Charon',
              emotion: 'news_anchor',
              text: 'ننتقل الآن مباشرة إلى مراسلتنا سارة في قلب الحدث لتطلعنا على آخر المستجدات.',
            },
            {
              id: uid('trn'),
              speakerRole: 'B',
              speakerName: 'المراسلة سارة',
              voice: 'Aoede',
              emotion: 'field_reporter',
              text: 'شكراً طارق، أتواجد الآن أمام مركز الحدث حيث تتواصل التغطية الميدانية وسط إقبال واسع واهتمام إعلامي لافت.',
            },
          ],
          actors: [
            createDefaultActor(
              {
                name: 'المراسلة سارة',
                x: 0.45,
                y: 0.8,
                scale: 1.16,
                topColor: '#2563EB',
                bottomColor: '#1E293B',
                accentColor: '#0EA5E9',
                hairStyle: 'long_flowing',
                action: 'presenting',
                mood: 'focused',
                prop: 'microphone',
                speaking: true,
              },
              'news_field_outdoor'
            ),
          ],
          layers: [
            { ...createDefaultMotionLayer('news_live_bug', 6.5, true, true), title: 'مباشر', subtitle: 'التغطية الميدانية', accentColor: '#DC2626', zLayer: 3 },
            { ...createDefaultMotionLayer('lower_third', 6.5, true, true), title: 'سارة الحسن', subtitle: 'مراسلة القناة — البث الخارجي', x: 0.3, y: 0.78, accentColor: '#0EA5E9', zLayer: 3 },
            { ...createDefaultMotionLayer('news_ticker_bar', 6.5, true, true), title: 'نقل مباشر من الميدان: متابعة مستمرة للتطورات أولاً بأول', accentColor: '#0EA5E9', zLayer: 3 },
          ],
        },
      ],
    }),
  },
  {
    id: 'journalist_interview',
    labelAr: 'حوار صحفي (مذيع يحاور ضيفاً)',
    labelEn: 'Journalist Interview (1-on-1)',
    descAr: 'حوار ثنائي بصوتين مختلفين بين الصحفي والضيف داخل استوديو المقابلات.',
    descEn: 'Dual-voice studio interview between a journalist host and a guest expert.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'حوار ومقابلة صحفية',
      studioMode: 'journalist',
      journalistFormat: 'interview',
      aspectRatio: '16:9',
      fps: 30,
      bgAudioPresetId: 'calm_lofi',
      bgAudioVolume: 0.16,
      language: 'ar',
      arabicDialect: 'msa',
      voiceEmotion: 'interview_host',
      rhetoricLevel: 'eloquent_literary',
      voiceSpeakerMode: 'dual',
      speakers: [
        { role: 'A', name: 'المحاورة نادية', voice: 'Aoede' },
        { role: 'B', name: 'الضيف د. كريم', voice: 'Puck' },
      ],
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'سؤال وجواب في الاستوديو',
          durationSec: 7.0,
          backgroundId: 'news_interview_set',
          studioMode: 'journalist',
          threePreset: 'editorial_depth',
          threeIntensity: 0.78,
          camera: 'pan_ltr',
          cameraStrength: 0.18,
          transition: 'cut',
          showGroundLine: false,
          groundY: 0.8,
          showVignette: false,
          whiteboardDrawDuration: 0.4,
          setting: 'interview_set',
          cinematicFx: 'none',
          stageObjects: [
            createDefaultStageObject('news_desk', { x: 0.5, y: 0.83, scale: 0.9, layerOrder: 'front', accentColor: '#D97706' }),
          ],
          notes: 'حوار معمق حول مستقبل التحول الرقمي وأثره على سوق العمل.',
          turns: [
            {
              id: uid('trn'),
              speakerRole: 'A',
              speakerName: 'المحاورة نادية',
              voice: 'Aoede',
              emotion: 'interview_host',
              text: 'دكتور كريم، ما أبرز التحولات التي تتوقعونها في قطاع الابتكار خلال العام المقبل؟',
            },
            {
              id: uid('trn'),
              speakerRole: 'B',
              speakerName: 'الضيف د. كريم',
              voice: 'Puck',
              emotion: 'proud_dignified',
              text: 'نحن أمام نقلة نوعية حقيقية تجعل الكفاءة وجودة الإنتاج في متناول المؤسسات الصغيرة قبل الكبيرة.',
            },
          ],
          actors: [
            createDefaultActor(
              {
                name: 'نادية',
                x: 0.34,
                y: 0.8,
                scale: 1.12,
                topColor: '#334155',
                accentColor: '#D97706',
                hairStyle: 'bob_cut',
                action: 'talking_calm',
                mood: 'curious',
                prop: 'microphone',
                speaking: true,
              },
              'news_interview_set'
            ),
            createDefaultActor(
              {
                name: 'د. كريم',
                x: 0.66,
                y: 0.8,
                scale: 1.12,
                flipX: true,
                topColor: '#1E293B',
                accentColor: '#2563EB',
                action: 'explaining',
                mood: 'proud',
                prop: 'glasses',
                speaking: true,
              },
              'news_interview_set'
            ),
          ],
          layers: [
            { ...createDefaultMotionLayer('news_live_bug', 7.0, true, true), title: 'لقاء خاص', subtitle: 'حوار المساء', accentColor: '#D97706', zLayer: 3 },
            { ...createDefaultMotionLayer('news_ticker_bar', 7.0, true, true), title: 'حوار خاص: قراءة تحليلية لمستقبل الابتكار والتكنولوجيا', accentColor: '#D97706', zLayer: 3 },
          ],
        },
      ],
    }),
  },
  {
    id: 'journalist_press_conference',
    labelAr: 'مؤتمر صحفي لشخصية (حوار متعدد)',
    labelEn: 'Press Conference (3+ Speakers)',
    descAr: 'شخصية مسؤولة على المنصة تجيب عن أسئلة عدة صحفيين بأصوات متعددة مميزة.',
    descEn: 'Keynote figure at the podium answering questions from multiple journalists.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'مؤتمر صحفي وإعلان رسمي',
      studioMode: 'journalist',
      journalistFormat: 'press_conference',
      aspectRatio: '16:9',
      fps: 30,
      bgAudioPresetId: 'epic_orchestral',
      bgAudioVolume: 0.14,
      language: 'ar',
      arabicDialect: 'msa',
      voiceEmotion: 'press_conference',
      rhetoricLevel: 'eloquent_literary',
      voiceSpeakerMode: 'multi',
      speakers: [
        { role: 'A', name: 'المتحدث الرسمي', voice: 'Charon' },
        { role: 'B', name: 'صحفي أخبار اليوم', voice: 'Puck' },
        { role: 'C', name: 'صحفية الاقتصاد', voice: 'Kore' },
      ],
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'كلمة المنصة وأسئلة الصحفيين',
          durationSec: 8.0,
          backgroundId: 'news_press_podium',
          studioMode: 'journalist',
          threePreset: 'editorial_depth',
          threeIntensity: 0.85,
          camera: 'dramatic_push',
          cameraStrength: 0.18,
          transition: 'cut',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: false,
          whiteboardDrawDuration: 0.4,
          setting: 'press_podium_hall',
          cinematicFx: 'none',
          stageObjects: [
            createDefaultStageObject('press_podium', { x: 0.36, y: 0.82, scale: 1.08, layerOrder: 'front', accentColor: '#2563EB' }),
            createDefaultStageObject('press_mic_stand', { x: 0.74, y: 0.82, scale: 0.95, layerOrder: 'front' }),
          ],
          notes: 'المتحدث الرسمي يجيب عن أسئلة الصحفيين خلال المؤتمر الصحفي.',
          turns: [
            {
              id: uid('trn'),
              speakerRole: 'B',
              speakerName: 'صحفي أخبار اليوم',
              voice: 'Puck',
              emotion: 'interview_host',
              text: 'سيدي الوزير، متى يدخل المشروع الجديد حيز التنفيذ الفعلي في المناطق الكبرى؟',
            },
            {
              id: uid('trn'),
              speakerRole: 'A',
              speakerName: 'المتحدث الرسمي',
              voice: 'Charon',
              emotion: 'press_conference',
              text: 'المرحلة الأولى تنطلق مطلع الشهر القادم وفق الجدول الزمني المعتمد وبشراكة كاملة مع الكفاءات الوطنية.',
            },
            {
              id: uid('trn'),
              speakerRole: 'C',
              speakerName: 'صحفية الاقتصاد',
              voice: 'Kore',
              emotion: 'field_reporter',
              text: 'وهل تشمل الخطة فرص تدريب وتمويل للمشروعات الناشئة؟',
            },
            {
              id: uid('trn'),
              speakerRole: 'A',
              speakerName: 'المتحدث الرسمي',
              voice: 'Charon',
              emotion: 'press_conference',
              text: 'بالتأكيد، خصصنا مساراً مستقلاً لدعم المبادرات الشبابية ورواد الأعمال.',
            },
          ],
          actors: [
            createDefaultActor(
              {
                name: 'المتحدث الرسمي',
                x: 0.36,
                y: 0.78,
                scale: 1.18,
                topColor: '#1E293B',
                accentColor: '#2563EB',
                action: 'presenting',
                mood: 'proud',
                prop: 'tie',
                speaking: true,
              },
              'news_press_podium'
            ),
            createDefaultActor(
              {
                name: 'الصحفيون',
                x: 0.72,
                y: 0.8,
                scale: 1.06,
                flipX: true,
                topColor: '#475569',
                accentColor: '#F59E0B',
                action: 'listening',
                mood: 'curious',
                prop: 'microphone',
                speaking: true,
              },
              'news_press_podium'
            ),
          ],
          layers: [
            { ...createDefaultMotionLayer('news_live_bug', 8.0, true, true), title: 'مؤتمر صحفي', subtitle: 'بث مباشر', accentColor: '#2563EB', zLayer: 3 },
            { ...createDefaultMotionLayer('news_ticker_bar', 8.0, true, true), title: 'المؤتمر الصحفي: إطلاق الحزمة التنفيذية للمرحلة الأولى مطلع الشهر القادم', accentColor: '#2563EB', zLayer: 3 },
          ],
        },
      ],
    }),
  },
  {
    id: 'journalist_breaking_news',
    labelAr: 'خبر عاجل ونقل أخبار مهمة',
    labelEn: 'Breaking News Flash',
    descAr: 'قالب عاجل سريع الإيقاع مع شريط تنبيه أحمر ومراسل لنقل أخبار هامة وعاجلة.',
    descEn: 'High-contrast breaking news alert broadcast with urgent anchor briefing.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'خبر عاجل · تغطية خاصة',
      studioMode: 'journalist',
      journalistFormat: 'breaking_news',
      aspectRatio: '16:9',
      fps: 30,
      bgAudioPresetId: 'mystery_noir',
      bgAudioVolume: 0.22,
      language: 'ar',
      arabicDialect: 'msa',
      voiceEmotion: 'breaking_urgent',
      rhetoricLevel: 'eloquent_literary',
      voiceSpeakerMode: 'single',
      speakers: [{ role: 'A', name: 'مذيع العاجل', voice: 'Charon' }],
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'بيان عاجل ومهم',
          durationSec: 5.0,
          backgroundId: 'news_breaking_room',
          studioMode: 'journalist',
          threePreset: 'editorial_depth',
          threeIntensity: 0.9,
          camera: 'dramatic_push',
          cameraStrength: 0.25,
          transition: 'flash_white',
          showGroundLine: false,
          groundY: 0.8,
          showVignette: true,
          whiteboardDrawDuration: 0.35,
          setting: 'breaking_newsroom',
          cinematicFx: 'none',
          stageObjects: [
            createDefaultStageObject('news_desk', { x: 0.5, y: 0.82, scale: 1.06, layerOrder: 'front', accentColor: '#DC2626' }),
            createDefaultStageObject('broadcast_camera', { x: 0.86, y: 0.82, scale: 0.84, layerOrder: 'front' }),
          ],
          notes: 'خبر عاجل يردنا الآن: صدور القرار التنفيذي الجديد وسط ترقب واسع في الأسواق والمؤسسات.',
          turns: [
            {
              id: uid('trn'),
              speakerRole: 'A',
              speakerName: 'مذيع العاجل',
              voice: 'Charon',
              emotion: 'breaking_urgent',
              text: 'خبر عاجل يردنا الآن: صدور الإعلان الرسمي المرتقب وسط ترقب واسع ومتابعة فورية للتفاصيل.',
            },
          ],
          actors: [
            createDefaultActor(
              {
                name: 'مذيع العاجل',
                x: 0.5,
                y: 0.8,
                scale: 1.18,
                topColor: '#991B1B',
                bottomColor: '#0F172A',
                accentColor: '#EF4444',
                action: 'presenting',
                mood: 'urgent',
                prop: 'tie',
                speaking: true,
              },
              'news_breaking_room'
            ),
          ],
          layers: [
            { ...createDefaultMotionLayer('news_live_bug', 5.0, true, true), title: 'عاجل', subtitle: 'يصلنا الآن', accentColor: '#EF4444', zLayer: 3 },
            { ...createDefaultMotionLayer('warning_banner', 5.0, true, true), title: 'خبر عاجل — تفاصيل وتحديثات فورية', y: 0.16, bgColor: '#DC2626', accentColor: '#FACC15', zLayer: 2 },
            { ...createDefaultMotionLayer('news_ticker_bar', 5.0, true, true), title: 'عاجل: تغطية مستمرة ومباشرة فور ورود البيانات الرسمية', accentColor: '#EF4444', zLayer: 3 },
          ],
        },
      ],
    }),
  },
];

export const SONNET_STYLES_TEMPLATES: StudioTemplateMeta[] = [
  {
    id: 'sonnet_motion_collage',
    labelAr: '١ · موشن كولاج وثائقي (قصاصات وأرشيف Vox)',
    labelEn: '1 · Motion Collage (Vox Documentary)',
    descAr: 'قصاصات ورقية ومشابك وخرائط أرشيفية لقنوات التاريخ والقصص الحقيقية بأسلوب Vox.',
    descEn: 'Archival cutouts, masking tape & documentary maps for history & true stories.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'موشن كولاج · أسرار قناة السويس',
      studioMode: 'sonnet_styles',
      sonnetStyleFormat: 'motion_collage',
      aspectRatio: '16:9',
      fps: 30,
      bgAudioPresetId: 'calm_lofi',
      bgAudioVolume: 0.22,
      language: 'ar',
      arabicDialect: 'msa',
      voiceEmotion: 'storyteller_warm',
      rhetoricLevel: 'eloquent_literary',
      voiceSpeakerMode: 'single',
      speakers: [{ role: 'A', name: 'الراوي الوثائقي', voice: 'Charon' }],
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'وثيقة الأرشيف الأولى',
          durationSec: 6.0,
          backgroundId: 'yt_collage_cork',
          studioMode: 'sonnet_styles',
          threePreset: 'editorial_depth',
          threeIntensity: 0.8,
          camera: 'zoom_in',
          cameraStrength: 0.16,
          transition: 'cut',
          showGroundLine: false,
          groundY: 0.8,
          showVignette: false,
          whiteboardDrawDuration: 0.45,
          setting: 'none',
          cinematicFx: 'none',
          notes: 'في عام ١٨٦٩، تغيرت خريطة التجارة العالمية إلى الأبد عبر ممر مائي واحد.',
          actors: [
            createDefaultActor(
              {
                name: 'المؤرخ',
                x: 0.24,
                y: 0.8,
                scale: 1.08,
                topColor: '#92400E',
                bottomColor: '#292524',
                accentColor: '#D97706',
                action: 'presenting',
                mood: 'proud',
                prop: 'glasses',
                speaking: true,
              },
              'yt_collage_cork'
            ),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('collage_cutout_card', 6.0, true, false),
              x: 0.64,
              y: 0.36,
              title: 'ممر التجارة العالمي ١٨٦٩',
              subtitle: 'اختصار ٣٠٠٠ ميل بحري بين الشرق والغرب',
              items: ['خرائط أرشيفية موثقة', 'قصاصات صحفية نادرة'],
              accentColor: '#D97706',
              zLayer: 2,
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 6.0, true, false),
              title: 'في عام ١٨٦٩، تغيرت خريطة التجارة العالمية عبر ممر مائي تاريخي.',
              accentColor: '#D97706',
              zLayer: 3,
            },
          ],
        },
      ],
    }),
  },
  {
    id: 'sonnet_doodle_sketch',
    labelAr: '٢ · رسوم الدودل والسبورة التخطيطية (شروحات وعلوم)',
    labelEn: '2 · Doodle Animation (Science & Finance)',
    descAr: 'سبورة رسم تفاعلية بخط اليد لشرح العلوم والاقتصاد واللغات بأسلوب ممتع وبسيط.',
    descEn: 'Hand-drawn whiteboard doodles for explaining science, economics & languages.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'رسوم الدودل · قوة الفائدة المركبة',
      studioMode: 'sonnet_styles',
      sonnetStyleFormat: 'doodle_sketch',
      aspectRatio: '16:9',
      fps: 30,
      bgAudioPresetId: 'scifi_synth',
      bgAudioVolume: 0.2,
      language: 'ar',
      arabicDialect: 'msa',
      voiceEmotion: 'curious_intrigued',
      rhetoricLevel: 'conversational_warm',
      voiceSpeakerMode: 'single',
      speakers: [{ role: 'A', name: 'الشارح العلمي', voice: 'Puck' }],
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'قاعدة النمو الأسي بالرسم',
          durationSec: 6.0,
          backgroundId: 'yt_doodle_board',
          studioMode: 'sonnet_styles',
          threePreset: 'spring_lattice',
          threeIntensity: 0.75,
          camera: 'pan_ltr',
          cameraStrength: 0.14,
          transition: 'cut',
          showGroundLine: false,
          groundY: 0.8,
          showVignette: false,
          whiteboardDrawDuration: 0.85,
          setting: 'classroom',
          cinematicFx: 'none',
          notes: 'تخيل لو ضاعفت تعلمك ١٪ يومياً فقط؛ في نهاية العام تصبح أفضل بـ ٣٧ ضعفاً.',
          actors: [
            createDefaultActor(
              {
                name: 'المعلم',
                x: 0.22,
                y: 0.8,
                scale: 1.05,
                strokeColor: '#0F172A',
                accentColor: '#2563EB',
                action: 'pointing',
                mood: 'happy',
                prop: 'pointer_stick',
                speaking: true,
              },
              'yt_doodle_board'
            ),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('doodle_sketch_note', 6.0, true, false),
              x: 0.65,
              y: 0.36,
              title: 'قاعدة ١٪ يومياً = ×٣٧ سنوياً',
              subtitle: 'تراكم الخطوات الصغيرة يصنع قفزة عملاقة',
              accentColor: '#2563EB',
              zLayer: 2,
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 6.0, true, false),
              title: 'تراكم ١٪ تحسن كل يوم يرفع مستواك إلى ٣٧ ضعفاً في عام واحد.',
              accentColor: '#2563EB',
              zLayer: 3,
            },
          ],
        },
      ],
    }),
  },
  {
    id: 'sonnet_motion_comics',
    labelAr: '٣ · موشن كوميكس (مغامرات ورعب وغموض)',
    labelEn: '3 · Motion Comics (Mystery & Adventure)',
    descAr: 'قصص مصورة متحركة بنقاط هالفتون وانفجارات درامية لقنوات الغموض والمغامرة.',
    descEn: 'Halftone comic panels with dramatic lighting & explosive action SFX.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'موشن كوميكس · سر البوابة المغلقة',
      studioMode: 'sonnet_styles',
      sonnetStyleFormat: 'motion_comics',
      aspectRatio: '16:9',
      fps: 30,
      bgAudioPresetId: 'mystery_noir',
      bgAudioVolume: 0.26,
      language: 'ar',
      arabicDialect: 'msa',
      voiceEmotion: 'suspense_whisper',
      rhetoricLevel: 'poetic_epic',
      voiceSpeakerMode: 'dual',
      speakers: [
        { role: 'A', name: 'البطل المغامر', voice: 'Charon' },
        { role: 'B', name: 'الراوي الغامض', voice: 'Fenrir' },
      ],
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'لحظة الصدمة والاكتشاف',
          durationSec: 5.5,
          backgroundId: 'yt_comic_halftone',
          studioMode: 'sonnet_styles',
          threePreset: 'glass_cards_3d',
          threeIntensity: 0.9,
          camera: 'shake_impact',
          cameraStrength: 0.35,
          transition: 'cut',
          showGroundLine: false,
          groundY: 0.8,
          showVignette: true,
          whiteboardDrawDuration: 0.35,
          setting: 'none',
          cinematicFx: 'none',
          notes: 'عند منتصف الليل، انفتح الباب الحديدي ليكشف ما أخفوه طوال قرن كامل!',
          actors: [
            createDefaultActor(
              {
                name: 'المغامر',
                x: 0.28,
                y: 0.8,
                scale: 1.12,
                topColor: '#DC2626',
                bottomColor: '#1E293B',
                accentColor: '#FACC15',
                action: 'surprised',
                mood: 'shocked',
                prop: 'cape',
                speaking: true,
              },
              'yt_comic_halftone'
            ),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('speed_lines', 5.5, true, true),
              accentColor: '#FACC15',
              zLayer: 0,
            },
            {
              ...createDefaultMotionLayer('comic_action_burst', 5.5, true, true),
              x: 0.68,
              y: 0.34,
              title: 'انكشف السر!',
              subtitle: 'الفصل الأول — لغز منتصف الليل',
              accentColor: '#FACC15',
              bgColor: '#EF4444',
              zLayer: 3,
            },
          ],
        },
      ],
    }),
  },
  {
    id: 'sonnet_kinetic_typography',
    labelAr: '٤ · التايبوغرافيا الحركية (نصوص متزامنة مع الإيقاع)',
    labelEn: '4 · Kinetic Typography (Beat-Synced)',
    descAr: 'نصوص عملاقة تندفع كلمة بكلمة على نبض الإيقاع لشد الانتباه في المحتوى السريع.',
    descEn: 'Rhythmic word-by-word typography slams synced with energetic audio.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'تايبوجرافي حركي · ٣ قواعد للنجاح',
      studioMode: 'sonnet_styles',
      sonnetStyleFormat: 'kinetic_typography',
      aspectRatio: '16:9',
      fps: 30,
      bgAudioPresetId: 'calm_lofi',
      bgAudioVolume: 0.28,
      language: 'ar',
      arabicDialect: 'msa',
      voiceEmotion: 'excited_epic',
      rhetoricLevel: 'conversational_warm',
      voiceSpeakerMode: 'single',
      speakers: [{ role: 'A', name: 'المذيع الحماسي', voice: 'Puck' }],
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'النص الحركي الصادم',
          durationSec: 5.0,
          backgroundId: 'yt_kinetic_stage',
          studioMode: 'sonnet_styles',
          threePreset: 'editorial_depth',
          threeIntensity: 0.85,
          camera: 'dramatic_push',
          cameraStrength: 0.24,
          transition: 'cut',
          showGroundLine: false,
          groundY: 0.82,
          showVignette: false,
          whiteboardDrawDuration: 0.3,
          setting: 'none',
          cinematicFx: 'none',
          notes: 'المونتاج الذكي لا يبدأ بالبرنامج بل يبدأ بالخطاف في الثانية الأولى!',
          actors: [
            createDefaultActor(
              {
                name: 'المقدم',
                x: 0.18,
                y: 0.82,
                scale: 1.0,
                strokeColor: '#F8FAFC',
                accentColor: '#F43F5E',
                action: 'celebrating',
                mood: 'excited',
                prop: 'megaphone',
                speaking: true,
              },
              'yt_kinetic_stage'
            ),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('kinetic_word_slam', 5.0, true, true),
              x: 0.56,
              y: 0.38,
              title: 'الثانية الأولى تصنع الفرق كله',
              accentColor: '#F43F5E',
              zLayer: 2,
            },
            {
              ...createDefaultMotionLayer('subtitle_bar', 5.0, true, true),
              title: 'كل كلمة تظهر على الإيقاع لرفع نسبة الاحتفاظ بالمشاهد.',
              accentColor: '#F43F5E',
              zLayer: 3,
            },
          ],
        },
      ],
    }),
  },
  {
    id: 'sonnet_action_3d_intro',
    labelAr: '٥ · افتتاحية 3D الحركية (أسلوب روبلوكس أول 5 ثوانٍ)',
    labelEn: '5 · 3D Roblox Action Hook (First 5s)',
    descAr: 'مشهد افتتاحي ثلاثي الأبعاد حيوي بأسلوب روبلوكس والألعاب لجذب المشاهد فوراً.',
    descEn: 'High-energy blocky 3D Roblox action scene designed for the first 5-second hook.',
    aspectRatio: '16:9',
    build: () => ({
      id: uid('proj'),
      title: 'افتتاحية 3D · تحدي الـ 5 ثوانٍ',
      studioMode: 'sonnet_styles',
      sonnetStyleFormat: 'action_3d_intro',
      aspectRatio: '16:9',
      fps: 30,
      bgAudioPresetId: 'epic_orchestral',
      bgAudioVolume: 0.25,
      language: 'ar',
      arabicDialect: 'msa',
      voiceEmotion: 'excited_epic',
      rhetoricLevel: 'conversational_warm',
      voiceSpeakerMode: 'single',
      speakers: [{ role: 'A', name: 'بطل الافتتاحية', voice: 'Puck' }],
      updatedAt: new Date().toISOString(),
      scenes: [
        {
          id: uid('sc'),
          title: 'انطلاقة 3D في أول 5 ثوانٍ',
          durationSec: 5.0,
          backgroundId: 'yt_action_3d_grid',
          studioMode: 'sonnet_styles',
          threePreset: 'lego_brick_world',
          threeIntensity: 1.0,
          camera: 'zoom_in',
          cameraStrength: 0.3,
          transition: 'cut',
          showGroundLine: false,
          groundY: 0.78,
          showVignette: false,
          whiteboardDrawDuration: 0.3,
          setting: 'none',
          cinematicFx: 'none',
          notes: 'ماذا لو قدرت تبني مشهد افتتاحي ثلاثي الأبعاد يشد المشاهد في أول خمس ثواني؟',
          actors: [
            createDefaultActor(
              {
                name: 'البطل 3D',
                x: 0.38,
                y: 0.78,
                scale: 1.15,
                topColor: '#2563EB',
                bottomColor: '#1E293B',
                accentColor: '#22D3EE',
                action: 'jump',
                mood: 'excited',
                prop: 'sword',
                speaking: true,
              },
              'yt_action_3d_grid'
            ),
            createDefaultActor(
              {
                name: 'المنافس 3D',
                x: 0.72,
                y: 0.78,
                scale: 1.12,
                flipX: true,
                topColor: '#DC2626',
                bottomColor: '#0F172A',
                accentColor: '#FACC15',
                action: 'run',
                mood: 'determined',
                prop: 'shield',
              },
              'yt_action_3d_grid'
            ),
          ],
          layers: [
            {
              ...createDefaultMotionLayer('action_3d_hook_banner', 5.0, true, true),
              x: 0.5,
              y: 0.2,
              title: 'افتتاحية أول ٥ ثوانٍ بأسلوب 3D!',
              subtitle: 'حركة وأكشن لجذب المشاهد فوراً',
              accentColor: '#22D3EE',
              zLayer: 3,
            },
          ],
        },
      ],
    }),
  },
];

export function getTemplatesForStudioMode(mode: StudioRenderMode): StudioTemplateMeta[] {
  if (mode === 'stickman_3d') return STICKMAN_3D_TEMPLATES;
  if (mode === 'pixar_2d') return PIXAR_2D_TEMPLATES;
  if (mode === 'ghibli_2d') return GHIBLI_2D_TEMPLATES;
  if (mode === 'lego_3d') return LEGO_3D_TEMPLATES;
  if (mode === 'opus_motion') return OPUS_TEMPLATES;
  if (mode === 'journalist') return JOURNALIST_TEMPLATES;
  if (mode === 'sonnet_styles') return SONNET_STYLES_TEMPLATES;
  return STICKMAN_TEMPLATES;
}

export function createStarterProjectForMode(mode: StudioRenderMode): StickmanMotionProject {
  if (mode === 'stickman_3d') return STICKMAN_3D_TEMPLATES[0].build();
  if (mode === 'pixar_2d') return PIXAR_2D_TEMPLATES[0].build();
  if (mode === 'ghibli_2d') return GHIBLI_2D_TEMPLATES[0].build();
  if (mode === 'lego_3d') return LEGO_3D_TEMPLATES[0].build();
  if (mode === 'opus_motion') return OPUS_TEMPLATES[0].build();
  if (mode === 'journalist') return JOURNALIST_TEMPLATES[0].build();
  if (mode === 'sonnet_styles') return SONNET_STYLES_TEMPLATES[0].build();
  return STICKMAN_TEMPLATES[0].build();
}

export function createStarterStickmanProject(): StickmanMotionProject {
  return createStarterProjectForMode('stickman');
}

export function loadStudioProjectDraft(mode: StudioRenderMode = 'stickman'): StickmanMotionProject {
  const storageKey = STUDIO_MODES[mode]?.storageKey || STICKMAN_MOTION_STORAGE_KEY;
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw) {
      const parsed = JSON.parse(raw) as StickmanMotionProject;
      if (parsed && Array.isArray(parsed.scenes) && parsed.scenes.length > 0) {
        return { ...parsed, studioMode: parsed.studioMode || mode };
      }
    }
  } catch {
    // ignore corrupted draft
  }
  return createStarterProjectForMode(mode);
}

export function saveStudioProjectDraft(project: StickmanMotionProject, mode?: StudioRenderMode): void {
  const effectiveMode = mode || project.studioMode || 'stickman';
  const storageKey = STUDIO_MODES[effectiveMode]?.storageKey || STICKMAN_MOTION_STORAGE_KEY;
  try {
    localStorage.setItem(storageKey, JSON.stringify({
      ...project,
      studioMode: effectiveMode,
      updatedAt: new Date().toISOString(),
    }));
  } catch {
    // ignore quota errors
  }
}

export function loadStickmanProjectDraft(): StickmanMotionProject {
  return loadStudioProjectDraft('stickman');
}

export function saveStickmanProjectDraft(project: StickmanMotionProject): void {
  saveStudioProjectDraft(project, project.studioMode || 'stickman');
}

// ============================================================================
// SNAPSHOT, ZIP, SPRITE SEQUENCE, SLIDES & MP4/WEBM EXPORT
// ============================================================================
export function captureSceneSnapshotPng(
  project: StickmanMotionProject,
  scene: StickmanMotionScene,
  timeSec: number,
  options?: { resolution?: '720p' | '1080p'; transparent?: boolean }
): string {
  const dims = ASPECT_RATIO_DIMENSIONS[project.aspectRatio];
  const w = options?.resolution === '1080p' ? dims.hdW : dims.w;
  const h = options?.resolution === '1080p' ? dims.hdH : dims.h;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D unavailable');
  renderStickmanMotionFrame(ctx, scene, timeSec, {
    width: w,
    height: h,
    studioMode: project.studioMode,
    enable3DPhysics: project.enable3DPhysics,
    transparent: Boolean(options?.transparent),
  });
  return canvas.toDataURL('image/png');
}

export function triggerDownload(url: string, filename: string): void {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function dataUrlToBlob(dataUrl: string): Blob {
  const [header, base64] = dataUrl.split(',');
  const mime = header.match(/data:(.*?);/)?.[1] || 'image/png';
  const bin = atob(base64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}

export async function exportAllShotsZip(
  project: StickmanMotionProject,
  options?: { resolution?: '720p' | '1080p'; transparent?: boolean }
): Promise<void> {
  const zip = new JSZip();
  const manifest: Array<{ index: number; file: string; title: string; durationSec: number; notes: string }> = [];
  for (let i = 0; i < project.scenes.length; i++) {
    const sc = project.scenes[i];
    const captureTime = Math.min(sc.durationSec, Math.max(0.8, sc.durationSec * 0.55));
    const url = captureSceneSnapshotPng(project, sc, captureTime, options);
    const filename = `shot_${String(i + 1).padStart(2, '0')}.png`;
    zip.file(filename, dataUrlToBlob(url));
    manifest.push({
      index: i + 1,
      file: filename,
      title: sc.title,
      durationSec: sc.durationSec,
      notes: sc.notes,
    });
  }
  zip.file('storyboard.json', JSON.stringify({ title: project.title, aspectRatio: project.aspectRatio, shots: manifest }, null, 2));
  const blob = await zip.generateAsync({ type: 'blob' });
  const blobUrl = URL.createObjectURL(blob);
  const safeName = (project.title || 'stickman_shots').replace(/[^\p{L}\p{N}_-]+/gu, '_');
  triggerDownload(blobUrl, `${safeName}_shots.zip`);
  setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
}

export async function exportSpriteSequenceZip(
  project: StickmanMotionProject,
  scene: StickmanMotionScene,
  frameCount = 12,
  options?: { resolution?: '720p' | '1080p'; transparent?: boolean }
): Promise<void> {
  const zip = new JSZip();
  const total = Math.max(2, Math.min(48, frameCount));
  for (let i = 0; i < total; i++) {
    const t = (i / Math.max(1, total - 1)) * scene.durationSec;
    const url = captureSceneSnapshotPng(project, scene, t, options);
    zip.file(`frame_${String(i + 1).padStart(3, '0')}.png`, dataUrlToBlob(url));
  }
  const blob = await zip.generateAsync({ type: 'blob' });
  const blobUrl = URL.createObjectURL(blob);
  const safeName = (scene.title || 'sprite').replace(/[^\p{L}\p{N}_-]+/gu, '_');
  triggerDownload(blobUrl, `${safeName}_frames.zip`);
  setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
}

export function buildStickmanSlides(
  project: StickmanMotionProject,
  dimensions?: SlideDimensions
): Slide[] {
  const slideW = dimensions?.width || 1280;
  const slideH = dimensions?.height || 720;

  return project.scenes.map((sc, idx) => {
    const bgMeta = getBackgroundMeta(sc.backgroundId);
    const captureTime = Math.min(sc.durationSec, Math.max(0.9, sc.durationSec * 0.55));
    const pngDataUrl = captureSceneSnapshotPng(project, sc, captureTime, {
      resolution: '720p',
      transparent: sc.backgroundId === 'transparent',
    });

    const imgEl: ImageElement = {
      id: uid('img'),
      type: 'image',
      src: pngDataUrl,
      alt: sc.title || `Shot ${idx + 1}`,
      x: 0,
      y: 0,
      width: slideW,
      height: slideH,
      rotation: 0,
      opacity: 1,
      zIndex: 1,
      objectFit: 'contain',
      borderRadius: 0,
    };

    const transKind = sc.transition === 'fade'
      ? 'fade'
      : sc.transition === 'wipe_ltr' || sc.transition === 'wipe_rtl'
      ? 'wipe'
      : sc.transition === 'slide_up'
      ? 'push'
      : sc.transition === 'iris_circle'
      ? 'shape'
      : sc.transition === 'flash_white'
      ? 'flash'
      : 'cut';

    return {
      id: uid('sld'),
      title: sc.title || `Shot ${idx + 1}`,
      layout: 'blank',
      backgroundColor: bgMeta.swatch === 'checker' ? '#FFFFFF' : bgMeta.swatch,
      transition: { kind: transKind, durationMs: 450 },
      notes: sc.notes || `${sc.title} (${sc.durationSec}s)`,
      elements: [imgEl],
    };
  });
}

function pickSupportedRecorderMime(): string {
  const candidates = [
    'video/webm;codecs=vp9,opus',
    'video/webm;codecs=vp8,opus',
    'video/webm;codecs=vp9',
    'video/webm',
    'video/mp4',
  ];
  for (const m of candidates) {
    if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(m)) {
      return m;
    }
  }
  return '';
}

export interface VideoExportOptions {
  format: VideoOutputFormat;
  resolution: '720p' | '1080p';
  fps: 24 | 30 | 60;
  customAudioBlob?: Blob | null;
  customMusicBlob?: Blob | null;
  includeVoiceover?: boolean;
  includeMusic?: boolean;
  voiceVolume?: number;
  musicVolume?: number;
  isRtl?: boolean;
  onProgress?: (pct: number, statusText: string) => void;
  abortSignal?: AbortSignal;
}

/**
 * Offline WebAudio stereo mixer that cleanly blends narrator voiceover + optional
 * background music (with subtle ducking and smooth fade-in/fade-out) into one WAV Blob.
 */
export async function mixVoiceAndMusicToWav(params: {
  voiceBlob?: Blob | null;
  musicBlob?: Blob | null;
  durationSec: number;
  voiceVolume?: number;
  musicVolume?: number;
}): Promise<Blob | null> {
  const { voiceBlob, musicBlob, durationSec } = params;
  if (!voiceBlob && !musicBlob) return null;

  const OfflineCtx =
    window.OfflineAudioContext ||
    (window as unknown as { webkitOfflineAudioContext?: typeof OfflineAudioContext }).webkitOfflineAudioContext;
  if (!OfflineCtx) {
    return voiceBlob || musicBlob || null;
  }

  const sampleRate = 24000;
  const targetLen = Math.max(sampleRate, Math.floor(sampleRate * Math.max(1, durationSec)));
  const ctx = new OfflineCtx(2, targetLen, sampleRate);

  const decodeSafe = async (blob?: Blob | null): Promise<AudioBuffer | null> => {
    if (!blob || blob.size < 44) return null;
    try {
      const ab = await blob.arrayBuffer();
      return await ctx.decodeAudioData(ab.slice(0));
    } catch {
      return null;
    }
  };

  const voiceBuf = await decodeSafe(voiceBlob);
  const musicBuf = await decodeSafe(musicBlob);

  if (!voiceBuf && !musicBuf) return voiceBlob || musicBlob || null;

  if (musicBuf) {
    const src = ctx.createBufferSource();
    src.buffer = musicBuf;
    src.loop = musicBuf.duration < durationSec;
    const gain = ctx.createGain();
    const baseVol = Math.max(0.08, Math.min(1, params.musicVolume ?? 0.34));
    // Duck music softly when voiceover is present while keeping warmth & presence clear
    const effectiveVol = voiceBuf ? Math.max(0.14, baseVol * 0.65) : Math.max(0.24, baseVol);
    gain.gain.setValueAtTime(0.001, 0);
    gain.gain.linearRampToValueAtTime(effectiveVol, Math.min(0.8, durationSec * 0.15));
    gain.gain.setValueAtTime(effectiveVol, Math.max(0.85, durationSec - 1.2));
    gain.gain.linearRampToValueAtTime(0.001, durationSec);
    src.connect(gain);
    gain.connect(ctx.destination);
    src.start(0);
  }

  if (voiceBuf) {
    const src = ctx.createBufferSource();
    src.buffer = voiceBuf;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(Math.max(0, Math.min(1.5, params.voiceVolume ?? 1)), 0);
    src.connect(gain);
    gain.connect(ctx.destination);
    src.start(0);
  }

  const rendered = await ctx.startRendering();
  return encodeAudioBufferToWavBlob(rendered);
}

export async function renderStickmanProjectToVideo(
  project: StickmanMotionProject,
  options: VideoExportOptions
): Promise<{
  blob: Blob;
  url: string;
  extension: VideoOutputFormat;
  mimeType: string;
  usedFallbackWebm: boolean;
  hasAudio: boolean;
  fileSizeBytes: number;
  mp4Error?: string;
}> {
  const totalDur = getTotalProjectDuration(project);
  if (totalDur <= 0 || !project.scenes.length) {
    throw new Error('No scenes to render.');
  }

  await preloadSceneBackgroundImages(project.scenes);

  const dims = ASPECT_RATIO_DIMENSIONS[project.aspectRatio];
  const W = options.resolution === '1080p' ? dims.hdW : dims.w;
  const H = options.resolution === '1080p' ? dims.hdH : dims.h;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable.');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const scratch = document.createElement('canvas');
  scratch.width = W;
  scratch.height = H;

  // Prepare Voiceover + Optional Background Music (properly mixed!)
  const wantsVoice = options.includeVoiceover !== false && Boolean(options.customAudioBlob);
  const voiceBlobForMix = wantsVoice ? options.customAudioBlob || null : null;

  const wantsMusic =
    options.includeMusic !== false &&
    (Boolean(options.customMusicBlob) ||
      (project.bgAudioPresetId !== 'none' && (options.musicVolume ?? project.bgAudioVolume) > 0.01));

  let musicBlobForMix: Blob | null = options.customMusicBlob || null;
  if (!musicBlobForMix && wantsMusic && project.bgAudioPresetId !== 'none') {
    options.onProgress?.(
      3,
      options.isRtl ? 'جارٍ توليد الموسيقى الخلفية…' : 'Composing background soundtrack…'
    );
    try {
      const music = await composeProceduralMusicWav({
        presetId: project.bgAudioPresetId,
        durationSec: Math.max(12, Math.min(120, Math.ceil(totalDur + 1))),
        seedText: project.title,
      });
      musicBlobForMix = music.blob;
    } catch {
      musicBlobForMix = null;
    }
  }

  let audioBlobForMux: Blob | null = null;
  if (voiceBlobForMix && musicBlobForMix) {
    options.onProgress?.(
      6,
      options.isRtl ? 'جارٍ دمج الصوت مع الموسيقى الخلفية…' : 'Mixing voiceover with background music…'
    );
    try {
      audioBlobForMux = await mixVoiceAndMusicToWav({
        voiceBlob: voiceBlobForMix,
        musicBlob: musicBlobForMix,
        durationSec: totalDur,
        voiceVolume: options.voiceVolume ?? project.voiceVolume ?? 1,
        musicVolume: options.musicVolume ?? project.bgAudioVolume ?? 0.28,
      });
    } catch {
      audioBlobForMux = voiceBlobForMix;
    }
  } else {
    audioBlobForMux = voiceBlobForMix || musicBlobForMix || null;
  }

  // Attach real audio track directly to MediaRecorder stream so BOTH WebM AND MP4 have audio!
  const stream = canvas.captureStream(options.fps);
  let liveAudioCtx: AudioContext | null = null;
  let liveAudioSrc: AudioBufferSourceNode | null = null;
  const hasAudio = Boolean(audioBlobForMux && audioBlobForMux.size > 44);

  if (audioBlobForMux && audioBlobForMux.size > 44) {
    try {
      const AudioCtxCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtxCtor) {
        liveAudioCtx = new AudioCtxCtor();
        if (liveAudioCtx.state === 'suspended') {
          await liveAudioCtx.resume().catch(() => {});
        }
        const ab = await audioBlobForMux.arrayBuffer();
        const decoded = await liveAudioCtx.decodeAudioData(ab.slice(0));
        const dest = liveAudioCtx.createMediaStreamDestination();
        liveAudioSrc = liveAudioCtx.createBufferSource();
        liveAudioSrc.buffer = decoded;
        liveAudioSrc.connect(dest);
        dest.stream.getAudioTracks().forEach((tr) => stream.addTrack(tr));
      }
    } catch {
      // Server FFmpeg mux will still attach audioBlobForMux for MP4
    }
  }

  const mime = pickSupportedRecorderMime();
  const targetBitrate = options.resolution === '1080p' ? (options.fps >= 60 ? 12_000_000 : 9_000_000) : 5_000_000;
  const recorder = mime
    ? new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: targetBitrate })
    : new MediaRecorder(stream);

  const chunks: Blob[] = [];
  recorder.ondataavailable = (ev) => {
    if (ev.data && ev.data.size > 0) chunks.push(ev.data);
  };

  const stopPromise = new Promise<void>((resolve, reject) => {
    recorder.onstop = () => resolve();
    recorder.onerror = (ev) => reject(new Error((ev as unknown as { error?: Error }).error?.message || 'Recorder error'));
  });

  recorder.start(120);
  if (liveAudioSrc && liveAudioCtx) {
    try {
      liveAudioSrc.start(liveAudioCtx.currentTime);
    } catch {
      // ignore if already started/disposed
    }
  }

  const startMs = performance.now();
  const frameIntervalMs = 1000 / options.fps;
  let lastFrameReported = -1;

  while (true) {
    if (options.abortSignal?.aborted) {
      try { liveAudioSrc?.stop(); } catch { /* ignore */ }
      recorder.stop();
      if (liveAudioCtx) await liveAudioCtx.close().catch(() => {});
      throw new Error(options.isRtl ? 'تم إلغاء التصدير.' : 'Export canceled.');
    }
    const elapsedSec = (performance.now() - startMs) / 1000;
    const clampedSec = Math.min(totalDur, elapsedSec);

    renderProjectTimelineFrame(ctx, project, clampedSec, {
      width: W,
      height: H,
      transparent: false,
      showSafeGuides: false,
      studioMode: project.studioMode,
      enable3DPhysics: project.enable3DPhysics,
      cinemaGrade: true,
    }, scratch);

    const pct = Math.min(82, Math.round(8 + (clampedSec / totalDur) * 74));
    if (pct !== lastFrameReported) {
      lastFrameReported = pct;
      options.onProgress?.(
        pct,
        options.isRtl
          ? `جارٍ تسجيل الفيديو (${clampedSec.toFixed(1)}s / ${totalDur.toFixed(1)}s)…`
          : `Recording video (${clampedSec.toFixed(1)}s / ${totalDur.toFixed(1)}s)…`
      );
    }

    if (elapsedSec >= totalDur) break;
    await new Promise((r) => setTimeout(r, Math.max(8, frameIntervalMs * 0.7)));
  }

  try { liveAudioSrc?.stop(); } catch { /* ignore */ }
  recorder.stop();
  await stopPromise;
  stream.getTracks().forEach((tr) => tr.stop());
  if (liveAudioCtx) await liveAudioCtx.close().catch(() => {});

  const rawBlob = new Blob(chunks, { type: recorder.mimeType || mime || 'video/webm' });
  let finalBlob = rawBlob;
  let finalExt: VideoOutputFormat = resolveVideoFileExtension(rawBlob.type);
  let finalMime = rawBlob.type || 'video/webm';
  let usedFallbackWebm = false;
  let mp4Error: string | undefined;

  if (options.format === 'mp4') {
    try {
      options.onProgress?.(88, options.isRtl ? 'جارٍ التحويل إلى MP4 (H.264)…' : 'Converting to MP4 (H.264)…');
      const conv = await convertVideoBlobToMp4(rawBlob, {
        isRtl: options.isRtl,
        audioBlob: audioBlobForMux,
        onStatus: (msg) => options.onProgress?.(92, msg),
      });
      finalBlob = conv.blob;
      finalExt = conv.extension;
      finalMime = conv.mimeType;
    } catch (err) {
      usedFallbackWebm = true;
      mp4Error = err instanceof Error ? err.message : 'MP4 conversion failed';
      options.onProgress?.(
        96,
        options.isRtl
          ? 'تعذّر التحويل إلى MP4 — تم حفظ نسخة WebM بالصوت.'
          : 'MP4 conversion unavailable — saved WebM fallback with audio.'
      );
    }
  }

  options.onProgress?.(100, options.isRtl ? 'اكتمل تصدير الفيديو!' : 'Video export complete!');
  return {
    blob: finalBlob,
    url: URL.createObjectURL(finalBlob),
    extension: finalExt,
    mimeType: finalMime,
    usedFallbackWebm,
    hasAudio,
    mp4Error,
    fileSizeBytes: finalBlob.size,
  };
}

// Re-export stickman director style helper for UI swatches
export { getStickmanStyleSpec };
