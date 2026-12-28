import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Box,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Film,
  FolderArchive,
  Globe2,
  Grid,
  Image as ImageIcon,
  Layers,
  Loader2,
  Lock,
  Maximize2,
  Mic,
  Minimize2,
  Music,
  Pause,
  Play,
  Plus,
  Redo2,
  Repeat,
  RotateCcw,
  Scissors,
  Sparkles,
  Square,
  Trash2,
  Undo2,
  Upload,
  UserPlus,
  Users,
  Video,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  ACTION_PRESETS,
  ASPECT_RATIO_DIMENSIONS,
  CAMERA_OPTIONS,
  CINEMATIC_FX_OPTIONS,
  JOURNALIST_FORMAT_OPTIONS,
  MOTION_LAYER_CATALOG,
  ACTION_CATEGORIES,
  ARABIC_DIALECTS,
  ARABIC_DIALECT_GROUPS,
  EYE_COLOR_SWATCHES,
  HAIR_COLOR_SWATCHES,
  HAIR_STYLE_OPTIONS,
  MOOD_OPTIONS,
  OUTFIT_OPTIONS,
  PROP_OPTIONS,
  RHETORIC_LEVEL_OPTIONS,
  SCENE_SETTING_OPTIONS,
  SKIN_TONE_SWATCHES,
  SONNET_STYLE_FORMAT_OPTIONS,
  STAGE_OBJECT_CATALOG,
  STAGE_OBJECT_CATEGORIES,
  STICKMAN_BACKGROUNDS,
  STUDIO_MODES,
  THREE_GROUND_Y,
  THREE_OBJECT_ANIMATION_OPTIONS,
  THREE_OBJECT_CATALOG,
  THREE_OBJECT_CATEGORIES,
  THREE_OBJECT_PLACEMENT_LABELS,
  THREE_PHYSICS_PRESETS,
  THREE_WATER_Y,
  TRANSITION_OPTIONS,
  VOICE_EMOTION_OPTIONS,
  buildStickmanSlides,
  captureSceneSnapshotPng,
  createDefaultActor,
  createDefaultMotionLayer,
  createDefaultStageObject,
  createSceneThreeObject,
  disposeThreeVideoCompositor,
  ensureSceneHasRichMotionGraphics,
  enrichProjectMotionGraphics,
  exportAllShotsZip,
  exportSpriteSequenceZip,
  getBackgroundMeta,
  getDefaultObjectsForSetting,
  getDefaultZLayerForKind,
  getPhysicalDefaultCoords,
  getTemplatesForStudioMode,
  getThreeObjectMeta,
  getTotalProjectDuration,
  inferActionFromText,
  inferMoodFromText,
  isGhibliBackground,
  isJournalistBackground,
  isLegoBackground,
  isOpusBackground,
  isPixar2DBackground,
  isSonnetStyleBackground,
  isStickman3DBackground,
  applyCastConsistencyLock,
  applyStyleLockToProject,
  loadStudioProjectDraft,
  renderProjectTimelineFrame,
  renderStickmanMotionFrame,
  renderStickmanProjectToVideo,
  resolveCharacterLook,
  resolveSceneAtTime,
  saveStudioProjectDraft,
  buildThreeScenarioForScene,
  getAllowedAnimationsForKind,
  scaleProjectScenesToDuration,
  suggestThreeObjectsForScene,
  syncProjectToSceneTimings,
  triggerDownload,
  uid,
  validateThreeScenePlacement,
  type ActorEnterAnim,
  type ArabicDialectId,
  type CharacterHairStyle,
  type CinematicFxKind,
  type JournalistFormatId,
  type MotionEnterAnim,
  type MotionGraphicKind,
  type MotionGraphicLayer,
  type ParticleStyle,
  type ProjectSpeakerProfile,
  type RhetoricLevelId,
  type SceneDialogueTurn,
  type SceneSettingId,
  type SceneStageObject,
  type SceneThreeObject,
  type SonnetStyleFormatId,
  type SpeakerRoleKey,
  type StageObjectAnim,
  type StageObjectCategory,
  type StageObjectKind,
  type StickmanActionCategory,
  type StickmanOutfitId,
  type StickmanActor,
  type StickmanAspectRatio,
  type StickmanBackgroundId,
  type StickmanJointOffsets,
  type StickmanMotionProject,
  type StickmanMotionScene,
  type StudioRenderMode,
  type ThreeObjectAnimationKind,
  type ThreeObjectCategoryId,
  type ThreePhysicsPresetId,
  type VoiceEmotionId,
  type VoiceSpeakerMode,
} from '../core/stickmanMotionEngine';
import {
  STICKMAN_TTS_VOICES,
  generateStudioSceneBackdropDataUrl,
  polishNarrationForHumanVoice,
  requestSmartAiIconsForProject,
  syncSceneGraphicsAndIconsToSpeech,
  synthesizeSyncedSceneVoiceover,
} from '../core/stickmanAiStory';
import { STORY_MUSIC_PRESETS, composeProceduralMusicWav, type StoryMusicPresetId } from '../core/storyMusicEngine';
import type { Presentation, Slide } from '../core/types';
import type { VideoOutputFormat } from '../core/videoExportClient';
import { FREE_IMAGE_ENGINE_OPTIONS, type FreeImageEngineId } from '../core/topicImageClient';
import {
  FREE_VIDEO_MODEL_OPTIONS,
  generateFreeAiVideoClip,
  type FreeVideoModelId,
  type GeneratedFreeVideoClip,
} from '../core/freeVideoClient';
import { FreeMediaGenModal } from './FreeMediaGenModal';
import { SonnetLibraryModal, type SonnetLibraryTab } from './SonnetLibraryModal';
import { StickmanAiStoryModal } from './StickmanAiStoryModal';
import { VisualAssetLibraryPanel } from './VisualAssetLibraryPanel';
import {
  buildLayerFromSonnetAsset,
  type SonnetLibraryStyleId,
} from '../core/sonnetAssetLibrary';

interface StickmanMotionStudioModalProps {
  presentation: Presentation;
  initialStudioMode?: StudioRenderMode;
  onAppendSlides: (slides: Slide[]) => void;
  onReplaceDeck: (slides: Slide[], title: string) => void;
  onClose: () => void;
}

function buildStudioDefaultSpeakers(
  current: ProjectSpeakerProfile[] | undefined,
  primaryVoice: string,
  isRtl: boolean
): ProjectSpeakerProfile[] {
  const defaults: ProjectSpeakerProfile[] = [
    { role: 'A', name: isRtl ? 'المذيع / الراوي' : 'Anchor / Narrator', voice: primaryVoice || 'Charon' },
    { role: 'B', name: isRtl ? 'الضيف / المراسل' : 'Guest / Reporter', voice: 'Aoede' },
    { role: 'C', name: isRtl ? 'صحفي / مشارك 3' : 'Journalist / Speaker 3', voice: 'Puck' },
  ];
  return defaults.map((d, idx) => {
    const existing = current?.find((c) => c.role === d.role) || current?.[idx];
    return existing ? { ...d, ...existing, voice: existing.voice || d.voice } : d;
  });
}

type LeftTab = 'scenes' | 'cast' | 'objects' | 'assets' | 'motion' | 'templates';

const CHECKER_BG_STYLE: React.CSSProperties = {
  backgroundImage:
    'linear-gradient(45deg, rgba(148,163,184,0.22) 25%, transparent 25%), linear-gradient(-45deg, rgba(148,163,184,0.22) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(148,163,184,0.22) 75%), linear-gradient(-45deg, transparent 75%, rgba(148,163,184,0.22) 75%)',
  backgroundSize: '20px 20px',
  backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
};

const QUICK_COLORS = ['#0F172A', '#FFFFFF', '#2563EB', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899', '#06B6D4', '#FACC15'];

function fmtTime(sec: number): string {
  const s = Math.max(0, sec);
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, '0')}:${rem.toFixed(1).padStart(4, '0')}`;
}

export const StickmanMotionStudioModal: React.FC<StickmanMotionStudioModalProps> = ({
  presentation,
  initialStudioMode = 'stickman',
  onAppendSlides,
  onReplaceDeck,
  onClose,
}) => {
  const [isRtl, setIsRtl] = useState(true);
  const [studioMode, setStudioMode] = useState<StudioRenderMode>(initialStudioMode);
  const modeMeta = STUDIO_MODES[studioMode];
  const [project, setProject] = useState<StickmanMotionProject>(() => loadStudioProjectDraft(initialStudioMode));
  const [historyPast, setHistoryPast] = useState<StickmanMotionProject[]>([]);
  const [historyFuture, setHistoryFuture] = useState<StickmanMotionProject[]>([]);

  const [activeSceneId, setActiveSceneId] = useState<string>(() => project.scenes[0]?.id || '');
  const [selectedActorId, setSelectedActorId] = useState<string | null>(() => project.scenes[0]?.actors[0]?.id || null);
  const [selectedLayerId, setSelectedLayerId] = useState<string | null>(null);
  const [selectedObjectId, setSelectedObjectId] = useState<string | null>(null);
  const [selectedThreeObjectId, setSelectedThreeObjectId] = useState<string | null>(null);
  const [objectsSubTab, setObjectsSubTab] = useState<'3d' | '2d'>('3d');
  const [threeCategory, setThreeCategory] = useState<'all' | ThreeObjectCategoryId>('all');
  const [threeSearch, setThreeSearch] = useState('');
  const [objCategory, setObjCategory] = useState<StageObjectCategory>('nature');
  const [actionCategory, setActionCategory] = useState<StickmanActionCategory>('all');
  const [leftTab, setLeftTab] = useState<LeftTab>('scenes');
  const [showJoints, setShowJoints] = useState(false);

  // Playback
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [playFullTimeline, setPlayFullTimeline] = useState(true);
  const [loopEnabled, setLoopEnabled] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [playheadSec, setPlayheadSec] = useState(1.2);
  const [onionSkin, setOnionSkin] = useState(false);
  const [showSafeGuides, setShowSafeGuides] = useState(false);
  const [isStageFullscreen, setIsStageFullscreen] = useState(false);
  const stageContainerRef = useRef<HTMLDivElement | null>(null);
  const exportVideoPlayerRef = useRef<HTMLVideoElement | null>(null);

  // Toast / feedback
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [voiceWarningMsg, setVoiceWarningMsg] = useState<string | null>(null);
  const [busyAction, setBusyAction] = useState<string | null>(null);

  // Export Video Dialog (Post-Production MP4 Mastering)
  const [showAiStoryModal, setShowAiStoryModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportFormat, setExportFormat] = useState<VideoOutputFormat>('mp4');
  const [exportRes, setExportRes] = useState<'720p' | '1080p'>('1080p');
  const [exportFps, setExportFps] = useState<24 | 30 | 60>(30);
  const [customAudioBlob, setCustomAudioBlob] = useState<Blob | null>(null);
  const [customAudioName, setCustomAudioName] = useState('');
  const [voicePreviewUrl, setVoicePreviewUrl] = useState<string | null>(null);
  const [includeVoiceover, setIncludeVoiceover] = useState(true);
  const [voiceVolume, setVoiceVolume] = useState(1);
  const [generatingVoice, setGeneratingVoice] = useState(false);
  const [polishingNarration, setPolishingNarration] = useState(false);
  const [aiGeneratingIcons, setAiGeneratingIcons] = useState(false);
  const [generatingBackdropSceneId, setGeneratingBackdropSceneId] = useState<string | null>(null);
  const [backdropImageEngine, setBackdropImageEngine] = useState<FreeImageEngineId>('auto');
  const [freeVideoModel, setFreeVideoModel] = useState<FreeVideoModelId>('auto');
  const [generatingFreeClipSceneId, setGeneratingFreeClipSceneId] = useState<string | null>(null);
  const [sceneFreeVideoClips, setSceneFreeVideoClips] = useState<Record<string, GeneratedFreeVideoClip>>({});
  const [showFreeMediaModal, setShowFreeMediaModal] = useState(false);
  const [showSonnetLibraryModal, setShowSonnetLibraryModal] = useState(false);
  const [sonnetLibraryTab, setSonnetLibraryTab] = useState<SonnetLibraryTab>('scenarios');
  const [sonnetLibraryStyle, setSonnetLibraryStyle] = useState<'all' | SonnetLibraryStyleId>('all');

  const [includeMusic, setIncludeMusic] = useState(true);
  const [customMusicBlob, setCustomMusicBlob] = useState<Blob | null>(null);
  const [customMusicName, setCustomMusicName] = useState('');
  const [musicPreviewUrl, setMusicPreviewUrl] = useState<string | null>(null);
  const [generatingMusicPreview, setGeneratingMusicPreview] = useState(false);
  const [isPreviewingMusic, setIsPreviewingMusic] = useState(false);

  const [exportProgress, setExportProgress] = useState(0);
  const [exportStatusText, setExportStatusText] = useState('');
  const [exportElapsedSec, setExportElapsedSec] = useState(0);
  const [isExporting, setIsExporting] = useState(false);
  const exportStartedAtRef = useRef<number>(0);
  const [exportedVideo, setExportedVideo] = useState<{
    url: string;
    ext: VideoOutputFormat;
    usedFallback: boolean;
    hasAudio: boolean;
    mp4Error?: string;
    sizeBytes?: number;
  } | null>(null);
  const exportAbortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!isExporting) return;
    const timer = window.setInterval(() => {
      if (exportStartedAtRef.current > 0) {
        setExportElapsedSec(Math.max(0, (Date.now() - exportStartedAtRef.current) / 1000));
      }
    }, 250);
    return () => window.clearInterval(timer);
  }, [isExporting]);

  // Live audio playback refs
  const voiceAudioRef = useRef<HTMLAudioElement | null>(null);
  const musicAudioRef = useRef<HTMLAudioElement | null>(null);
  const previewMusicPlayerRef = useRef<HTMLAudioElement | null>(null);
  const autoMusicKeyRef = useRef<string>('');
  const playheadRef = useRef<number>(playheadSec);
  playheadRef.current = playheadSec;

  // Canvas & Dragging
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scratchCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const dragRef = useRef<{
    kind: 'actor' | 'layer' | 'object';
    id: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const totalDuration = useMemo(() => getTotalProjectDuration(project), [project]);

  const activeSceneIndex = useMemo(() => {
    const idx = project.scenes.findIndex((s) => s.id === activeSceneId);
    return idx >= 0 ? idx : 0;
  }, [project.scenes, activeSceneId]);

  const activeScene = project.scenes[activeSceneIndex] || project.scenes[0];

  const activeSceneStartOffset = useMemo(() => {
    let acc = 0;
    for (let i = 0; i < activeSceneIndex; i++) acc += project.scenes[i].durationSec;
    return acc;
  }, [project.scenes, activeSceneIndex]);

  const selectedActor = useMemo(
    () => activeScene?.actors.find((a) => a.id === selectedActorId) || null,
    [activeScene, selectedActorId]
  );

  const selectedLayer = useMemo(
    () => activeScene?.layers.find((l) => l.id === selectedLayerId) || null,
    [activeScene, selectedLayerId]
  );

  const selectedObject = useMemo(
    () => activeScene?.stageObjects?.find((o) => o.id === selectedObjectId) || null,
    [activeScene, selectedObjectId]
  );

  const dims = ASPECT_RATIO_DIMENSIONS[project.aspectRatio];
  const isTransparentPreview = activeScene?.backgroundId === 'transparent';

  const flashStatus = useCallback((msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => {
      setStatusMsg((prev) => (prev === msg ? null : prev));
    }, 2800);
  }, []);

  // Persist draft cleanly per studio mode
  useEffect(() => {
    saveStudioProjectDraft(project, studioMode);
  }, [project, studioMode]);

  const handleSwitchStudioMode = useCallback(
    (nextMode: StudioRenderMode) => {
      if (nextMode === studioMode) return;
      saveStudioProjectDraft(project, studioMode);
      const nextDraft = loadStudioProjectDraft(nextMode);
      setStudioMode(nextMode);
      setProject(nextDraft);
      setHistoryPast([]);
      setHistoryFuture([]);
      setActiveSceneId(nextDraft.scenes[0]?.id || '');
      setSelectedActorId(nextDraft.scenes[0]?.actors[0]?.id || null);
      setSelectedLayerId(null);
      setSelectedObjectId(null);
      setIsPlaying(false);
      setPlayheadSec(1);
      setIsPreviewingMusic(false);
      if (musicPreviewUrl) URL.revokeObjectURL(musicPreviewUrl);
      setMusicPreviewUrl(null);
      autoMusicKeyRef.current = '';
      const meta = STUDIO_MODES[nextMode];
      setStatusMsg(isRtl ? `تم التبديل إلى ${meta.titleAr}` : `Switched to ${meta.titleEn}`);
    },
    [studioMode, project, isRtl, musicPreviewUrl]
  );

  const updateProject = useCallback((updater: (prev: StickmanMotionProject) => StickmanMotionProject, pushHistory = true) => {
    setProject((prev) => {
      if (pushHistory) {
        setHistoryPast((p) => [...p.slice(-24), prev]);
        setHistoryFuture([]);
      }
      return { ...updater(prev), updatedAt: new Date().toISOString() };
    });
  }, []);

  const handleUndo = useCallback(() => {
    setHistoryPast((past) => {
      if (!past.length) return past;
      const previous = past[past.length - 1];
      setHistoryFuture((fut) => [project, ...fut.slice(0, 24)]);
      setProject(previous);
      return past.slice(0, -1);
    });
  }, [project]);

  const handleRedo = useCallback(() => {
    setHistoryFuture((fut) => {
      if (!fut.length) return fut;
      const next = fut[0];
      setHistoryPast((past) => [...past.slice(-24), project]);
      setProject(next);
      return fut.slice(1);
    });
  }, [project]);

  const updateActiveScene = useCallback(
    (updater: (scene: StickmanMotionScene) => StickmanMotionScene, pushHistory = true) => {
      updateProject(
        (prev) => ({
          ...prev,
          scenes: prev.scenes.map((s, idx) => (idx === activeSceneIndex ? updater(s) : s)),
        }),
        pushHistory
      );
    },
    [activeSceneIndex, updateProject]
  );

  const updateSelectedActor = useCallback(
    (patch: Partial<StickmanActor>, pushHistory = true) => {
      if (!selectedActorId) return;
      updateActiveScene(
        (s) => ({
          ...s,
          actors: s.actors.map((a) => (a.id === selectedActorId ? { ...a, ...patch } : a)),
        }),
        pushHistory
      );
    },
    [selectedActorId, updateActiveScene]
  );

  const updateSelectedActorJoint = useCallback(
    (joint: keyof StickmanJointOffsets, val: number) => {
      if (!selectedActorId) return;
      updateActiveScene(
        (s) => ({
          ...s,
          actors: s.actors.map((a) =>
            a.id === selectedActorId
              ? { ...a, joints: { ...(a.joints || {}), [joint]: val } }
              : a
          ),
        }),
        false
      );
    },
    [selectedActorId, updateActiveScene]
  );

  const updateSelectedLayer = useCallback(
    (patch: Partial<MotionGraphicLayer>, pushHistory = true) => {
      if (!selectedLayerId) return;
      updateActiveScene(
        (s) => ({
          ...s,
          layers: s.layers.map((l) => (l.id === selectedLayerId ? { ...l, ...patch } : l)),
        }),
        pushHistory
      );
    },
    [selectedLayerId, updateActiveScene]
  );

  // Playback loop (requestAnimationFrame)
  useEffect(() => {
    if (!isPlaying) return;
    let raf = 0;
    let lastMs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - lastMs) / 1000) * playbackSpeed;
      lastMs = now;
      setPlayheadSec((prev) => {
        const limit = playFullTimeline ? totalDuration : activeScene.durationSec;
        const next = prev + dt;
        if (next >= limit) {
          if (loopEnabled) return 0;
          setIsPlaying(false);
          return limit;
        }
        return next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying, playbackSpeed, loopEnabled, playFullTimeline, totalDuration, activeScene.durationSec]);

  // Eagerly compose procedural background music whenever a preset is active so <audio> is preloaded BEFORE clicking Play
  useEffect(() => {
    if (!includeMusic || project.bgAudioPresetId === 'none' || customMusicBlob || musicPreviewUrl) return;
    const key = `${project.bgAudioPresetId}|${project.title}`;
    if (autoMusicKeyRef.current === key || generatingMusicPreview) return;
    autoMusicKeyRef.current = key;
    let cancelled = false;
    setGeneratingMusicPreview(true);
    composeProceduralMusicWav({
      presetId: project.bgAudioPresetId,
      durationSec: Math.max(12, Math.min(40, Math.ceil(totalDuration))),
      seedText: project.title,
    })
      .then((res) => {
        if (!cancelled) {
          setMusicPreviewUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return res.url;
          });
        } else {
          URL.revokeObjectURL(res.url);
        }
      })
      .catch(() => {
        autoMusicKeyRef.current = '';
      })
      .finally(() => {
        if (!cancelled) setGeneratingMusicPreview(false);
      });
    return () => {
      cancelled = true;
    };
  }, [
    includeMusic,
    project.bgAudioPresetId,
    project.title,
    customMusicBlob,
    musicPreviewUrl,
    generatingMusicPreview,
    totalDuration,
  ]);

  // Synchronous user-gesture audio unlock helper called right inside Play click handlers
  const handleTogglePlayback = useCallback(() => {
    const limit = playFullTimeline ? totalDuration : activeScene.durationSec;
    const willPlay = !isPlaying;
    const nextHead = willPlay && playheadRef.current >= limit - 0.05 ? 0 : playheadRef.current;
    if (willPlay && nextHead !== playheadRef.current) {
      setPlayheadSec(nextHead);
    }

    const timelineTime = playFullTimeline ? nextHead : activeSceneStartOffset + nextHead;
    const vEl = voiceAudioRef.current;
    const mEl = musicAudioRef.current;

    if (willPlay) {
      previewMusicPlayerRef.current?.pause();
      setIsPreviewingMusic(false);

      if (vEl && voicePreviewUrl && includeVoiceover && !isMuted) {
        vEl.volume = Math.min(1, Math.max(0, voiceVolume));
        vEl.playbackRate = playbackSpeed;
        try {
          if (Math.abs(vEl.currentTime - timelineTime) > 0.35 && Number.isFinite(timelineTime)) {
            vEl.currentTime = Math.min(timelineTime, vEl.duration || timelineTime);
          }
        } catch {
          /* ignore before metadata */
        }
        vEl.play().catch((err) => {
          const msg = err instanceof Error ? err.message : '';
          if (msg) {
            setVoiceWarningMsg(
              isRtl
                ? 'تعذّر تشغيل الصوت تلقائياً — اضغط على مشغّل الصوت بالأسفل أو أعد توليد الصوت.'
                : 'Audio playback blocked — click Play on the audio track below or regenerate voiceover.'
            );
          }
        });
      }

      if (mEl && musicPreviewUrl && includeMusic && project.bgAudioPresetId !== 'none' && !isMuted) {
        const duckFactor = includeVoiceover && voicePreviewUrl ? 0.6 : 1;
        mEl.volume = Math.min(1, Math.max(0.18, project.bgAudioVolume * duckFactor));
        mEl.playbackRate = playbackSpeed;
        try {
          const musicDur = mEl.duration && Number.isFinite(mEl.duration) && mEl.duration > 0 ? mEl.duration : 0;
          const target = musicDur ? timelineTime % musicDur : timelineTime;
          if (Math.abs(mEl.currentTime - target) > 1.2 && Number.isFinite(target)) {
            mEl.currentTime = target;
          }
        } catch {
          /* ignore before metadata */
        }
        mEl.play().catch(() => {});
      }
    } else {
      vEl?.pause();
      mEl?.pause();
    }

    setIsPlaying(willPlay);
  }, [
    isPlaying,
    playFullTimeline,
    totalDuration,
    activeScene.durationSec,
    activeSceneStartOffset,
    voicePreviewUrl,
    musicPreviewUrl,
    includeVoiceover,
    includeMusic,
    project.bgAudioPresetId,
    project.bgAudioVolume,
    isMuted,
    voiceVolume,
    playbackSpeed,
  ]);

  // Sync live <audio> playback with studio play/pause, mute, volume, speed & playhead
  useEffect(() => {
    const vEl = voiceAudioRef.current;
    const mEl = musicAudioRef.current;
    const shouldPlay = isPlaying && !showExportModal;
    const timelineTime = playFullTimeline ? playheadRef.current : activeSceneStartOffset + playheadRef.current;

    if (vEl) {
      vEl.volume = isMuted || !includeVoiceover ? 0 : Math.min(1, Math.max(0, voiceVolume));
      vEl.playbackRate = playbackSpeed;
      if (shouldPlay && voicePreviewUrl && includeVoiceover && !isMuted) {
        if (Math.abs(vEl.currentTime - timelineTime) > 0.35 && Number.isFinite(timelineTime)) {
          try {
            vEl.currentTime = Math.min(timelineTime, vEl.duration || timelineTime);
          } catch {
            /* ignore before metadata ready */
          }
        }
        if (vEl.paused && (!vEl.duration || timelineTime < vEl.duration - 0.05)) {
          vEl.play().catch((err) => {
            if (err && typeof err === 'object' && 'name' in err && (err as { name?: string }).name === 'AbortError') return;
            const msg = err instanceof Error ? err.message : '';
            if (msg) {
              setVoiceWarningMsg(
                isRtl
                  ? 'تعذّر تشغيل الصوت تلقائياً — اضغط على مشغّل الصوت بالأسفل أو أعد توليد الصوت.'
                  : 'Audio playback blocked — click Play on the audio track below or regenerate voiceover.'
              );
            }
          });
        }
      } else if (!vEl.paused) {
        vEl.pause();
      }
    }

    if (mEl) {
      const duckFactor = includeVoiceover && voicePreviewUrl ? 0.6 : 1;
      mEl.volume = isMuted || !includeMusic ? 0 : Math.min(1, Math.max(0.18, project.bgAudioVolume * duckFactor));
      mEl.playbackRate = playbackSpeed;
      if (shouldPlay && musicPreviewUrl && includeMusic && project.bgAudioPresetId !== 'none' && !isMuted) {
        const musicDur = mEl.duration && Number.isFinite(mEl.duration) && mEl.duration > 0 ? mEl.duration : 0;
        const target = musicDur ? timelineTime % musicDur : timelineTime;
        if (Math.abs(mEl.currentTime - target) > 1.2 && Number.isFinite(target)) {
          try {
            mEl.currentTime = target;
          } catch {
            /* ignore before metadata ready */
          }
        }
        if (mEl.paused) {
          mEl.play().catch(() => {});
        }
      } else if (!mEl.paused) {
        mEl.pause();
      }
    }
  }, [
    isPlaying,
    showExportModal,
    isMuted,
    includeVoiceover,
    includeMusic,
    voiceVolume,
    project.bgAudioVolume,
    project.bgAudioPresetId,
    playbackSpeed,
    voicePreviewUrl,
    musicPreviewUrl,
    playFullTimeline,
    activeSceneStartOffset,
  ]);

  // Pause both audio tracks immediately on unmount
  useEffect(() => {
    const vEl = voiceAudioRef.current;
    const mEl = musicAudioRef.current;
    return () => {
      vEl?.pause();
      mEl?.pause();
    };
  }, []);

  // Re-sync live audio when playhead loops back to 0 during playback
  useEffect(() => {
    if (!isPlaying || showExportModal) return;
    if (playheadSec < 0.08) {
      if (voiceAudioRef.current && voiceAudioRef.current.currentTime > 0.4) {
        try {
          voiceAudioRef.current.currentTime = playFullTimeline ? 0 : activeSceneStartOffset;
        } catch {
          /* ignore */
        }
        if (includeVoiceover && !isMuted) voiceAudioRef.current.play().catch(() => {});
      }
      if (musicAudioRef.current && musicAudioRef.current.currentTime > 0.4 && playFullTimeline) {
        try {
          musicAudioRef.current.currentTime = 0;
        } catch {
          /* ignore */
        }
      }
    }
  }, [playheadSec, isPlaying, showExportModal, playFullTimeline, activeSceneStartOffset, includeVoiceover, isMuted]);

  // Fullscreen toggle helper (CSS fullscreen + optional native API for safe iframe support)
  const toggleStageFullscreen = useCallback(() => {
    setIsStageFullscreen((prev) => {
      const next = !prev;
      try {
        if (next) {
          stageContainerRef.current?.requestFullscreen?.()?.catch?.(() => {});
        } else if (document.fullscreenElement) {
          document.exitFullscreen?.()?.catch?.(() => {});
        }
      } catch {
        /* Safe fallback to CSS fullscreen inside sandboxed iframes */
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement && stageContainerRef.current) {
        // Keep CSS fullscreen only if user didn't hit Esc on native fullscreen
        setIsStageFullscreen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName?.toLowerCase();
      const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target as HTMLElement | null)?.isContentEditable;
      if (e.key === 'Escape' && isStageFullscreen) {
        e.preventDefault();
        setIsStageFullscreen(false);
        try {
          if (document.fullscreenElement) document.exitFullscreen?.()?.catch?.(() => {});
        } catch {
          /* ignore */
        }
      } else if ((e.key === 'f' || e.key === 'F') && !isTyping && !showExportModal && !showAiStoryModal && !showFreeMediaModal && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        toggleStageFullscreen();
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isStageFullscreen, showExportModal, showAiStoryModal, showFreeMediaModal, toggleStageFullscreen]);

  // Render live canvas preview (Full HD 1080p supersampled in Fullscreen!)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !activeScene) return;
    const renderW = isStageFullscreen ? dims.hdW : dims.w;
    const renderH = isStageFullscreen ? dims.hdH : dims.h;
    if (canvas.width !== renderW || canvas.height !== renderH) {
      canvas.width = renderW;
      canvas.height = renderH;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (!scratchCanvasRef.current) {
      scratchCanvasRef.current = document.createElement('canvas');
    }

    if (playFullTimeline && isPlaying) {
      renderProjectTimelineFrame(
        ctx,
        project,
        playheadSec,
        {
          width: renderW,
          height: renderH,
          studioMode,
          enable3DPhysics: project.enable3DPhysics,
          cinemaGrade: true,
          onionSkin: isStageFullscreen ? false : onionSkin,
          showSafeGuides: isStageFullscreen ? false : showSafeGuides,
          selectedActorId: null,
          selectedLayerId: null,
        },
        scratchCanvasRef.current
      );
    } else {
      const localT = playFullTimeline
        ? Math.min(activeScene.durationSec, Math.max(0, playheadSec - activeSceneStartOffset))
        : Math.min(activeScene.durationSec, Math.max(0, playheadSec));
      renderStickmanMotionFrame(ctx, activeScene, localT, {
        width: renderW,
        height: renderH,
        studioMode,
        enable3DPhysics: project.enable3DPhysics,
        cinemaGrade: true,
        onionSkin: isStageFullscreen ? false : onionSkin,
        showSafeGuides: isStageFullscreen ? false : showSafeGuides,
        selectedActorId: isPlaying || isStageFullscreen ? null : selectedActorId,
        selectedLayerId: isPlaying || isStageFullscreen ? null : selectedLayerId,
        selectedObjectId: isPlaying || isStageFullscreen ? null : selectedObjectId,
      });
    }
  }, [
    project,
    studioMode,
    activeScene,
    activeSceneStartOffset,
    playheadSec,
    isPlaying,
    playFullTimeline,
    onionSkin,
    showSafeGuides,
    selectedActorId,
    selectedLayerId,
    selectedObjectId,
    isStageFullscreen,
    dims.w,
    dims.h,
    dims.hdW,
    dims.hdH,
  ]);

  // Current local scene time helper
  const getCurrentLocalTime = useCallback(() => {
    if (playFullTimeline) {
      const resolved = resolveSceneAtTime(project, playheadSec);
      return resolved.scene.id === activeScene.id
        ? resolved.localTimeSec
        : Math.min(activeScene.durationSec, Math.max(0, playheadSec - activeSceneStartOffset));
    }
    return Math.min(activeScene.durationSec, Math.max(0, playheadSec));
  }, [playFullTimeline, project, playheadSec, activeScene, activeSceneStartOffset]);

  // Pointer drag on canvas to select & move actors / motion layers directly
  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isPlaying || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;

    // Hit test motion layers first (foreground)
    const localT = getCurrentLocalTime();
    for (let i = activeScene.layers.length - 1; i >= 0; i--) {
      const l = activeScene.layers[i];
      if (l.kind === 'particles' || l.kind === 'speed_lines') continue;
      if (localT < l.startTime || localT > l.endTime) continue;
      const dist = Math.hypot(nx - l.x, ny - l.y);
      if (dist < 0.085) {
        setSelectedLayerId(l.id);
        setSelectedActorId(null);
        setSelectedObjectId(null);
        dragRef.current = { kind: 'layer', id: l.id, startX: nx, startY: ny, origX: l.x, origY: l.y };
        e.currentTarget.setPointerCapture(e.pointerId);
        return;
      }
    }

    // Hit test front stage objects
    const objs = activeScene.stageObjects || [];
    for (let i = objs.length - 1; i >= 0; i--) {
      const o = objs[i];
      if (o.layerOrder !== 'front') continue;
      if (Math.hypot(nx - o.x, ny - (o.y - 0.06 * o.scale)) < 0.075 * o.scale) {
        setSelectedObjectId(o.id);
        setSelectedActorId(null);
        setSelectedLayerId(null);
        dragRef.current = { kind: 'object', id: o.id, startX: nx, startY: ny, origX: o.x, origY: o.y };
        e.currentTarget.setPointerCapture(e.pointerId);
        return;
      }
    }

    // Hit test stickman actors
    for (let i = activeScene.actors.length - 1; i >= 0; i--) {
      const a = activeScene.actors[i];
      const dx = Math.abs(nx - a.x);
      const dy = a.y - ny;
      if (dx < 0.07 * a.scale && dy > -0.04 && dy < 0.28 * a.scale) {
        setSelectedActorId(a.id);
        setSelectedLayerId(null);
        setSelectedObjectId(null);
        dragRef.current = { kind: 'actor', id: a.id, startX: nx, startY: ny, origX: a.x, origY: a.y };
        e.currentTarget.setPointerCapture(e.pointerId);
        return;
      }
    }

    // Hit test back stage objects
    for (let i = objs.length - 1; i >= 0; i--) {
      const o = objs[i];
      if (o.layerOrder === 'front') continue;
      if (Math.hypot(nx - o.x, ny - (o.y - 0.07 * o.scale)) < 0.085 * o.scale) {
        setSelectedObjectId(o.id);
        setSelectedActorId(null);
        setSelectedLayerId(null);
        dragRef.current = { kind: 'object', id: o.id, startX: nx, startY: ny, origX: o.x, origY: o.y };
        e.currentTarget.setPointerCapture(e.pointerId);
        return;
      }
    }

    setSelectedActorId(null);
    setSelectedLayerId(null);
    setSelectedObjectId(null);
  };

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    const dx = nx - dragRef.current.startX;
    const dy = ny - dragRef.current.startY;
    const nextX = Math.max(0.05, Math.min(0.95, dragRef.current.origX + dx));
    const nextY = Math.max(0.08, Math.min(0.96, dragRef.current.origY + dy));

    if (dragRef.current.kind === 'actor') {
      const id = dragRef.current.id;
      updateActiveScene(
        (s) => ({
          ...s,
          actors: s.actors.map((a) => (a.id === id ? { ...a, x: nextX, y: nextY } : a)),
        }),
        false
      );
    } else if (dragRef.current.kind === 'object') {
      const id = dragRef.current.id;
      updateActiveScene(
        (s) => ({
          ...s,
          stageObjects: (s.stageObjects || []).map((o) => (o.id === id ? { ...o, x: nextX, y: nextY } : o)),
        }),
        false
      );
    } else {
      const id = dragRef.current.id;
      updateActiveScene(
        (s) => ({
          ...s,
          layers: s.layers.map((l) => (l.id === id ? { ...l, x: nextX, y: nextY } : l)),
        }),
        false
      );
    }
  };

  const handleCanvasPointerUp = () => {
    dragRef.current = null;
  };

  // Scene CRUD
  const selectScene = (sceneId: string) => {
    const idx = project.scenes.findIndex((s) => s.id === sceneId);
    if (idx < 0) return;
    setActiveSceneId(sceneId);
    setSelectedActorId(project.scenes[idx].actors[0]?.id || null);
    setSelectedLayerId(null);
    let acc = 0;
    for (let i = 0; i < idx; i++) acc += project.scenes[i].durationSec;
    setPlayheadSec(playFullTimeline ? acc + Math.min(1, project.scenes[idx].durationSec * 0.4) : 1);
  };

  const addScene = () => {
    const bgId =
      activeScene?.backgroundId ||
      (studioMode === 'pixar_2d'
        ? 'pixar_piazza_2d'
        : studioMode === 'ghibli_2d'
          ? 'ghibli_summer_hill'
          : studioMode === 'opus_motion'
            ? 'opus_parchment'
            : studioMode === 'stickman_3d'
              ? 'stick3d_neon_arena'
              : studioMode === 'lego_3d'
                ? 'lego_sunny_city'
                : studioMode === 'journalist'
                  ? 'news_anchor_desk'
                  : studioMode === 'sonnet_styles'
                    ? 'yt_collage_cork'
                    : 'stick_b1_minimal');
    const rawNewScene: StickmanMotionScene = {
      id: uid('sc'),
      studioMode,
      title: isRtl ? `مشهد ${project.scenes.length + 1}` : `Scene ${project.scenes.length + 1}`,
      durationSec: 4,
      backgroundId: bgId,
      camera: 'zoom_in',
      cameraStrength: studioMode === 'opus_motion' ? 0.25 : 0.45,
      transition: 'fade',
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
      groundY: 0.78,
      showVignette: false,
      whiteboardDrawDuration: 1.1,
      notes: '',
      actors:
        studioMode === 'opus_motion'
          ? []
          : [createDefaultActor({ name: isRtl ? 'بطل' : 'Hero', x: 0.5, y: 0.78 }, bgId)],
      layers:
        studioMode === 'opus_motion'
          ? [createDefaultMotionLayer('opus_bento_cards', 4, isRtl, false)]
          : studioMode === 'sonnet_styles'
            ? [createDefaultMotionLayer('collage_cutout_card', 4, isRtl, false)]
            : [],
    };
    const newScene = ensureSceneHasRichMotionGraphics(rawNewScene, { studioMode, isRtl });
    updateProject((prev) => ({ ...prev, scenes: [...prev.scenes, newScene] }));
    setActiveSceneId(newScene.id);
    setSelectedActorId(newScene.actors[0]?.id || null);
    setSelectedLayerId(newScene.layers[0]?.id || null);
    flashStatus(isRtl ? 'تمت إضافة مشهد جديد' : 'Added new scene');
  };

  useEffect(() => {
    return () => {
      disposeThreeVideoCompositor();
    };
  }, []);

  const duplicateScene = (sceneId: string) => {
    const idx = project.scenes.findIndex((s) => s.id === sceneId);
    if (idx < 0) return;
    const orig = project.scenes[idx];
    const copy: StickmanMotionScene = {
      ...orig,
      id: uid('sc'),
      title: `${orig.title} (2)`,
      actors: orig.actors.map((a) => ({ ...a, id: uid('act') })),
      layers: orig.layers.map((l) => ({ ...l, id: uid('lyr') })),
    };
    updateProject((prev) => {
      const next = [...prev.scenes];
      next.splice(idx + 1, 0, copy);
      return { ...prev, scenes: next };
    });
    setActiveSceneId(copy.id);
  };

  const moveScene = (sceneId: string, dir: -1 | 1) => {
    const idx = project.scenes.findIndex((s) => s.id === sceneId);
    const target = idx + dir;
    if (idx < 0 || target < 0 || target >= project.scenes.length) return;
    updateProject((prev) => {
      const next = [...prev.scenes];
      const [item] = next.splice(idx, 1);
      next.splice(target, 0, item);
      return { ...prev, scenes: next };
    });
  };

  const deleteScene = (sceneId: string) => {
    if (project.scenes.length <= 1) {
      flashStatus(isRtl ? 'يجب بقاء مشهد واحد على الأقل' : 'Keep at least one scene');
      return;
    }
    const nextScenes = project.scenes.filter((s) => s.id !== sceneId);
    updateProject((prev) => ({ ...prev, scenes: nextScenes }));
    if (activeSceneId === sceneId) {
      setActiveSceneId(nextScenes[0].id);
      setSelectedActorId(nextScenes[0].actors[0]?.id || null);
      setSelectedLayerId(null);
    }
  };

  // Actors & Layers CRUD
  const addActor = () => {
    const bgId = activeScene.backgroundId;
    const offset = (activeScene.actors.length % 3) * 0.18 - 0.12;
    const actor = createDefaultActor(
      {
        name: isRtl ? `شخصية ${activeScene.actors.length + 1}` : `Actor ${activeScene.actors.length + 1}`,
        x: Math.max(0.15, Math.min(0.85, 0.5 + offset)),
        y: activeScene.groundY,
        flipX: activeScene.actors.length % 2 === 1,
        action: activeScene.actors.length % 2 === 0 ? 'explaining' : 'thinking',
      },
      bgId
    );
    updateActiveScene((s) => ({ ...s, actors: [...s.actors, actor] }));
    setSelectedActorId(actor.id);
    setSelectedLayerId(null);
  };

  const duplicateActor = (actorId: string) => {
    const orig = activeScene.actors.find((a) => a.id === actorId);
    if (!orig) return;
    const copy: StickmanActor = { ...orig, id: uid('act'), x: Math.min(0.9, orig.x + 0.12), name: `${orig.name} 2` };
    updateActiveScene((s) => ({ ...s, actors: [...s.actors, copy] }));
    setSelectedActorId(copy.id);
  };

  const deleteActor = (actorId: string) => {
    updateActiveScene((s) => ({ ...s, actors: s.actors.filter((a) => a.id !== actorId) }));
    if (selectedActorId === actorId) setSelectedActorId(null);
  };

  const addMotionLayer = (kind: MotionGraphicKind) => {
    const isDark = getBackgroundMeta(activeScene.backgroundId).isDark;
    const layer = createDefaultMotionLayer(kind, activeScene.durationSec, isRtl, isDark);
    updateActiveScene((s) => ({ ...s, layers: [...s.layers, layer] }));
    setSelectedLayerId(layer.id);
    setSelectedActorId(null);
    flashStatus(isRtl ? 'تمت إضافة عنصر موشن غرافيك' : 'Motion layer added');
  };

  const deleteLayer = (layerId: string) => {
    updateActiveScene((s) => ({ ...s, layers: s.layers.filter((l) => l.id !== layerId) }));
    if (selectedLayerId === layerId) setSelectedLayerId(null);
  };

  const handleInsertVisualAssetLayer = (layer: MotionGraphicLayer) => {
    updateActiveScene((s) => ({ ...s, layers: [...s.layers, layer] }));
    setSelectedLayerId(layer.id);
    setSelectedActorId(null);
    setSelectedObjectId(null);
    const localPreviewTime = Math.min(activeScene.durationSec - 0.1, Math.max(0.5, layer.startTime + 0.15));
    setPlayheadSec(playFullTimeline ? activeSceneStartOffset + localPreviewTime : localPreviewTime);
    flashStatus(isRtl ? `تم إدراج: ${layer.title || 'عنصر بصري'}` : `Inserted: ${layer.title || 'Visual Asset'}`);
  };

  const handleScanActiveSceneAssets = () => {
    const before = activeScene.layers.length;
    const enriched = syncSceneGraphicsAndIconsToSpeech(activeScene, project.title, isRtl);
    const added = Math.max(0, enriched.layers.length - before);
    updateActiveScene(() => enriched);
    if (added > 0) {
      flashStatus(
        isRtl
          ? `تم مزامنة الجرافيك وإدراج ${added} شخصية/أيقونة متطابقة مع الكلام`
          : `Synced graphics and inserted ${added} speech-matched icon(s)`
      );
    } else {
      flashStatus(
        isRtl
          ? 'تم مزامنة توقيت ونصوص الجرافيك مع السرد (لم يُذكر عنصر جديد)'
          : 'Synced motion graphics to spoken narration (no new entities detected)'
      );
    }
  };

  const handleRunSmartAiIcons = async () => {
    if (aiGeneratingIcons) return;
    setAiGeneratingIcons(true);
    try {
      const res = await requestSmartAiIconsForProject(project);
      updateProject(() => res.project);
      if (res.addedCount > 0) {
        flashStatus(
          isRtl
            ? `تمت إضافة ${res.addedCount} بطاقة وأيقونة ذكية (${res.generatedCount} مولدة بالذكاء)!`
            : `Added ${res.addedCount} smart icons/entities (${res.generatedCount} AI generated)!`
        );
      } else {
        flashStatus(
          isRtl ? 'المشاهد مزودة بالفعل بالأيقونات المناسبة' : 'Scenes already have matching icons'
        );
      }
    } catch {
      flashStatus(isRtl ? 'تعذّر توليد الأيقونات الذكية حالياً' : 'Smart icon generation failed');
    } finally {
      setAiGeneratingIcons(false);
    }
  };

  // Capture & Export Actions
  const handleSnapshot = (transparent = false, res: '720p' | '1080p' = '1080p') => {
    try {
      const localT = getCurrentLocalTime();
      const url = captureSceneSnapshotPng(project, activeScene, localT, { resolution: res, transparent });
      const safe = (activeScene.title || 'stickman_shot').replace(/[^\p{L}\p{N}_-]+/gu, '_');
      triggerDownload(url, `${safe}${transparent ? '_transparent' : ''}.png`);
      flashStatus(
        transparent
          ? isRtl
            ? 'تم حفظ لقطة PNG شفافة بنجاح'
            : 'Saved transparent PNG cutout'
          : isRtl
          ? 'تم التقاط وحفظ الصورة PNG بنجاح'
          : 'Snapshot saved as PNG'
      );
    } catch {
      flashStatus(isRtl ? 'تعذّر حفظ اللقطة' : 'Snapshot failed');
    }
  };

  const handleExportAllZip = async () => {
    try {
      setBusyAction('zip');
      await exportAllShotsZip(project, {
        resolution: '1080p',
        transparent: activeScene.backgroundId === 'transparent',
      });
      flashStatus(isRtl ? 'تم تحميل جميع اللقطات في ملف ZIP' : 'Downloaded all shots ZIP');
    } catch {
      flashStatus(isRtl ? 'تعذّر إنشاء ملف ZIP' : 'ZIP export failed');
    } finally {
      setBusyAction(null);
    }
  };

  const handleExportSpriteFrames = async () => {
    try {
      setBusyAction('sprites');
      await exportSpriteSequenceZip(project, activeScene, 12, {
        resolution: '720p',
        transparent: activeScene.backgroundId === 'transparent',
      });
      flashStatus(isRtl ? 'تم تصدير تسلسل الإطارات (12 PNG)' : 'Exported 12-frame PNG sequence');
    } catch {
      flashStatus(isRtl ? 'تعذّر تصدير الإطارات' : 'Frame sequence export failed');
    } finally {
      setBusyAction(null);
    }
  };

  const handleInsertSlides = (replace: boolean) => {
    const slides = buildStickmanSlides(project, presentation.dimensions);
    if (replace) {
      onReplaceDeck(slides, project.title);
    } else {
      onAppendSlides(slides);
    }
    flashStatus(isRtl ? `تم إدراج ${slides.length} شريحة في العرض` : `Inserted ${slides.length} slides`);
    onClose();
  };

  const handleApplyBackground = (bgId: StickmanBackgroundId) => {
    const meta = getBackgroundMeta(bgId);
    updateActiveScene((s) => ({
      ...s,
      backgroundId: bgId,
      showGroundLine:
        studioMode === 'stickman' &&
        bgId !== 'transparent' &&
        bgId !== 'chroma_green' &&
        bgId !== 'chroma_blue' &&
        !isPixar2DBackground(bgId) &&
        !isGhibliBackground(bgId) &&
        !isOpusBackground(bgId) &&
        !isJournalistBackground(bgId) &&
        !isSonnetStyleBackground(bgId),
      actors: s.actors.map((a) => ({
        ...a,
        strokeColor: meta.defaultStroke,
        accentColor: meta.defaultAccent,
      })),
    }));
  };

  const handleGenerateStudioVoiceover = async () => {
    const lang = project.language || (isRtl ? 'ar' : 'en');
    const sceneInputs = project.scenes.map((s) => {
      const sub = s.layers.find((l) => l.kind === 'subtitle_bar' || l.kind === 'kinetic_title')?.title || '';
      const primaryActor = s.actors.find((a) => a.speaking) || s.actors[0];
      return {
        id: s.id,
        text: (s.notes || sub || s.title || '').trim(),
        turns: s.turns && s.turns.length > 0 ? s.turns : undefined,
        mood: primaryActor?.mood,
        action: primaryActor?.action,
        setting: s.setting,
      };
    });

    if (!sceneInputs.some((s) => s.text.length > 0 || (s.turns && s.turns.length > 0))) {
      flashStatus(isRtl ? 'أضف نصاً أو ملاحظات سردية للمشاهد أولاً' : 'Add narration text or titles to your scenes first');
      return;
    }

    setGeneratingVoice(true);
    try {
      const activeSpeakers = buildStudioDefaultSpeakers(
        project.speakers,
        project.voiceName || 'Kore',
        isRtl
      );
      const res = await synthesizeSyncedSceneVoiceover(sceneInputs, {
        language: lang,
        arabicDialect: project.arabicDialect || 'msa',
        voiceEmotion: project.voiceEmotion || 'auto',
        rhetoricLevel: project.rhetoricLevel || 'natural_human',
        voice: project.voiceName || 'Kore',
        speakerMode: project.voiceSpeakerMode || 'single',
        speakers: activeSpeakers,
        tone: studioMode === 'journalist' ? 'news' : 'story',
        pauseMs: 320,
      });
      if (voicePreviewUrl) URL.revokeObjectURL(voicePreviewUrl);
      setCustomAudioBlob(res.blob);
      setCustomAudioName(`${res.label} · ${isRtl ? 'مزامنة تلقائية' : 'Synced'}`);
      setVoicePreviewUrl(res.url);
      setIncludeVoiceover(true);
      setVoiceWarningMsg(null);
      window.setTimeout(() => {
        voiceAudioRef.current?.load();
      }, 20);
      if (res.sceneTimings.length > 0) {
        updateProject((p) => syncProjectToSceneTimings(p, res.sceneTimings));
      }
      flashStatus(
        isRtl
          ? `تم توليد الصوت ومزامنة جميع المشاهد (${res.totalDurationSec.toFixed(1)} ث)!`
          : `Voiceover generated & all scenes synced (${res.totalDurationSec.toFixed(1)}s)!`
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : isRtl ? 'تعذّر توليد الصوت' : 'Voiceover generation failed';
      setVoiceWarningMsg(msg);
      flashStatus(msg);
    } finally {
      setGeneratingVoice(false);
    }
  };

  const handlePolishNarration = async () => {
    const lang = project.language || (isRtl ? 'ar' : 'en');
    const sceneInputs = project.scenes
      .map((s) => {
        const sub = s.layers.find((l) => l.kind === 'subtitle_bar' || l.kind === 'kinetic_title')?.title || '';
        const primaryActor = s.actors.find((a) => a.speaking) || s.actors[0];
        return {
          id: s.id,
          text: (s.notes || sub || s.title || '').trim(),
          mood: primaryActor?.mood,
          action: primaryActor?.action,
        };
      })
      .filter((s) => s.text.length > 0);

    if (sceneInputs.length === 0) {
      flashStatus(isRtl ? 'أضف نصاً سردياً للمشاهد أولاً' : 'Add narration text to your scenes first');
      return;
    }

    setPolishingNarration(true);
    try {
      const res = await polishNarrationForHumanVoice(sceneInputs, {
        language: lang,
        arabicDialect: project.arabicDialect || 'msa',
        rhetoricLevel: project.rhetoricLevel || 'natural_human',
      });
      const polishedMap = new Map(res.scenes.map((item) => [item.id, item.polishedText]));
      updateProject((p) => ({
        ...p,
        scenes: p.scenes.map((sc) =>
          polishedMap.has(sc.id) ? { ...sc, notes: polishedMap.get(sc.id)! } : sc
        ),
      }));
      flashStatus(
        isRtl
          ? 'تم تحسين البلاغة والنطق والتشكيل بنجاح! أعد توليد الصوت للاستماع.'
          : 'Narration polished for natural human delivery & eloquence!'
      );
    } catch (err) {
      flashStatus(err instanceof Error ? err.message : isRtl ? 'تعذّر تحسين النص' : 'Polish failed');
    } finally {
      setPolishingNarration(false);
    }
  };

  const handleMatchDurationToVoice = async () => {
    if (!customAudioBlob) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const buf = await ctx.decodeAudioData((await customAudioBlob.arrayBuffer()).slice(0));
      await ctx.close();
      if (buf.duration > 1.5) {
        updateProject((p) => scaleProjectScenesToDuration(p, Math.ceil(buf.duration + 0.6)));
        flashStatus(isRtl ? `تم ضبط مدة الفيديو على ${buf.duration.toFixed(1)} ثانية` : `Synced video to ${buf.duration.toFixed(1)}s`);
      }
    } catch {
      flashStatus(isRtl ? 'تعذّر قراءة مدة الملف الصوتي' : 'Could not read audio duration');
    }
  };

  const handlePreviewMusic = async () => {
    if (project.bgAudioPresetId === 'none') return;
    const player = previewMusicPlayerRef.current;
    if (isPreviewingMusic && player) {
      player.pause();
      player.currentTime = 0;
      setIsPreviewingMusic(false);
      return;
    }

    if (musicPreviewUrl && player) {
      try {
        player.src = musicPreviewUrl;
        player.volume = Math.min(1, Math.max(0.32, project.bgAudioVolume));
        player.currentTime = 0;
        await player.play();
        setIsPreviewingMusic(true);
        return;
      } catch {
        // Fall through to re-generate if existing blob URL expired
      }
    }

    setGeneratingMusicPreview(true);
    try {
      const res = await composeProceduralMusicWav({
        presetId: project.bgAudioPresetId,
        durationSec: Math.max(12, Math.min(40, Math.ceil(totalDuration))),
        seedText: project.title,
      });
      if (musicPreviewUrl) URL.revokeObjectURL(musicPreviewUrl);
      setMusicPreviewUrl(res.url);
      if (previewMusicPlayerRef.current) {
        previewMusicPlayerRef.current.src = res.url;
        previewMusicPlayerRef.current.volume = Math.min(1, Math.max(0.32, project.bgAudioVolume));
        previewMusicPlayerRef.current.currentTime = 0;
        previewMusicPlayerRef.current
          .play()
          .then(() => setIsPreviewingMusic(true))
          .catch(() => {});
      }
    } catch {
      flashStatus(isRtl ? 'تعذّر تشغيل معاينة الموسيقى' : 'Music preview unavailable');
    } finally {
      setGeneratingMusicPreview(false);
    }
  };

  const handleRunVideoExport = async () => {
    if (isExporting) return;
    exportStartedAtRef.current = Date.now();
    setExportElapsedSec(0);
    setIsExporting(true);
    setExportProgress(2);
    setExportStatusText(isRtl ? 'جارٍ تحضير محرك Three.js ودمج الصوت…' : 'Preparing Three.js renderer & audio mix…');
    setExportedVideo(null);
    const ac = new AbortController();
    exportAbortRef.current = ac;

    try {
      let voiceBlobForExport: Blob | null = customAudioBlob;
      let workingProject = project;
      if (includeVoiceover && !voiceBlobForExport) {
        const sceneInputs = project.scenes
          .map((s) => {
            const sub = s.layers.find((l) => l.kind === 'subtitle_bar' || l.kind === 'kinetic_title')?.title || '';
            const primaryActor = s.actors.find((a) => a.speaking) || s.actors[0];
            return {
              id: s.id,
              text: (s.notes || sub || s.title || '').trim(),
              mood: primaryActor?.mood,
              action: primaryActor?.action,
              setting: s.setting,
              turns: s.turns,
            };
          })
          .filter((s) => s.text.length > 0 || (s.turns && s.turns.length > 0));

        if (sceneInputs.length > 0) {
          setExportStatusText(
            isRtl
              ? 'جارٍ توليد صوت الراوي تلقائياً قبل إنتاج الفيديو…'
              : 'Auto-generating voiceover before rendering video…'
          );
          try {
            const lang = project.language || (isRtl ? 'ar' : 'en');
            const activeSpeakers = buildStudioDefaultSpeakers(
              project.speakers,
              project.voiceName || 'Kore',
              isRtl
            );
            const ttsRes = await synthesizeSyncedSceneVoiceover(sceneInputs, {
              language: lang,
              arabicDialect: project.arabicDialect || 'msa',
              voiceEmotion: project.voiceEmotion || 'auto',
              rhetoricLevel: project.rhetoricLevel || 'natural_human',
              voice: project.voiceName || 'Kore',
              speakerMode: project.voiceSpeakerMode || 'single',
              speakers: activeSpeakers,
              tone: studioMode === 'journalist' ? 'news' : 'story',
              pauseMs: 320,
            });
            voiceBlobForExport = ttsRes.blob;
            if (voicePreviewUrl) URL.revokeObjectURL(voicePreviewUrl);
            setCustomAudioBlob(ttsRes.blob);
            setCustomAudioName(`${ttsRes.label} · ${isRtl ? 'مزامنة تلقائية' : 'Synced'}`);
            setVoicePreviewUrl(ttsRes.url);
            setVoiceWarningMsg(null);
            window.setTimeout(() => {
              voiceAudioRef.current?.load();
            }, 20);
            if (ttsRes.sceneTimings.length > 0) {
              workingProject = syncProjectToSceneTimings(workingProject, ttsRes.sceneTimings);
              updateProject(() => workingProject);
            }
          } catch (ttsErr) {
            const errTxt = ttsErr instanceof Error ? ttsErr.message : '';
            if (errTxt) setVoiceWarningMsg(errTxt);
          }
        }
      }

      const result = await renderStickmanProjectToVideo(workingProject, {
        format: exportFormat,
        resolution: exportRes,
        fps: exportFps,
        customAudioBlob: voiceBlobForExport,
        customMusicBlob,
        includeVoiceover,
        includeMusic,
        voiceVolume,
        musicVolume: workingProject.bgAudioVolume,
        isRtl,
        abortSignal: ac.signal,
        onProgress: (pct, msg) => {
          setExportProgress(pct);
          setExportStatusText(msg);
        },
      });
      setExportedVideo({
        url: result.url,
        ext: result.extension,
        usedFallback: result.usedFallbackWebm,
        hasAudio: result.hasAudio,
        mp4Error: result.mp4Error,
        sizeBytes: result.fileSizeBytes,
      });
    } catch (err) {
      setExportStatusText(err instanceof Error ? err.message : isRtl ? 'حدث خطأ أثناء التصدير' : 'Export error');
    } finally {
      setIsExporting(false);
    }
  };

  const t = useCallback((ar: string, en: string) => (isRtl ? ar : en), [isRtl]);

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-[120] flex flex-col bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
    >
      {/* Hidden synchronized audio tracks for live Studio playback */}
      <audio
        ref={voiceAudioRef}
        src={voicePreviewUrl || undefined}
        preload="auto"
        onCanPlay={() => {
          const vEl = voiceAudioRef.current;
          if (vEl && isPlaying && !showExportModal && includeVoiceover && !isMuted) {
            const timelineTime = playFullTimeline ? playheadRef.current : activeSceneStartOffset + playheadRef.current;
            vEl.volume = Math.min(1, Math.max(0, voiceVolume));
            vEl.playbackRate = playbackSpeed;
            try {
              if (Number.isFinite(timelineTime) && Math.abs(vEl.currentTime - timelineTime) > 0.35) {
                vEl.currentTime = Math.min(timelineTime, vEl.duration || timelineTime);
              }
            } catch {
              /* ignore before seekable */
            }
            if (vEl.paused && (!vEl.duration || timelineTime < vEl.duration - 0.05)) {
              vEl.play().catch(() => {});
            }
          }
        }}
        onError={() => {
          setVoiceWarningMsg(
            isRtl
              ? 'تعذّر فك تشفير الصوت في المتصفح — اضغط «إعادة توليد الصوت».'
              : 'Could not decode audio track — click Re-Generate Voice.'
          );
        }}
        className="hidden"
      />
      <audio
        ref={musicAudioRef}
        src={musicPreviewUrl || undefined}
        loop
        preload="auto"
        onCanPlay={() => {
          const mEl = musicAudioRef.current;
          if (mEl && isPlaying && !showExportModal && includeMusic && project.bgAudioPresetId !== 'none' && !isMuted) {
            const timelineTime = playFullTimeline ? playheadRef.current : activeSceneStartOffset + playheadRef.current;
            const duckFactor = includeVoiceover && voicePreviewUrl ? 0.6 : 1;
            mEl.volume = Math.min(1, Math.max(0.18, project.bgAudioVolume * duckFactor));
            mEl.playbackRate = playbackSpeed;
            try {
              const musicDur = mEl.duration && Number.isFinite(mEl.duration) && mEl.duration > 0 ? mEl.duration : 0;
              const target = musicDur ? timelineTime % musicDur : timelineTime;
              if (Number.isFinite(target) && Math.abs(mEl.currentTime - target) > 1.2) {
                mEl.currentTime = target;
              }
            } catch {
              /* ignore before seekable */
            }
            if (mEl.paused) {
              mEl.play().catch(() => {});
            }
          }
        }}
        className="hidden"
      />
      <audio
        ref={previewMusicPlayerRef}
        src={musicPreviewUrl || undefined}
        preload="auto"
        onPlay={() => setIsPreviewingMusic(true)}
        onPause={() => setIsPreviewingMusic(false)}
        onEnded={() => setIsPreviewingMusic(false)}
        className="hidden"
      />
      {/* Top Studio Header */}
      <header className="h-14 shrink-0 px-4 flex items-center justify-between gap-3 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-8 h-8 rounded-lg text-white flex items-center justify-center shrink-0"
            style={{ backgroundColor: modeMeta.badgeColor }}
          >
            <Film className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <input
              value={project.title}
              onChange={(e) => updateProject((p) => ({ ...p, title: e.target.value }), false)}
              className="bg-transparent text-sm font-bold text-slate-900 dark:text-slate-100 outline-none focus:underline truncate max-w-[200px]"
              aria-label={t('اسم المشروع', 'Project title')}
            />
            <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
              {t(modeMeta.titleAr, modeMeta.titleEn)} · {project.scenes.length} {t('مشاهد', 'scenes')} · {totalDuration.toFixed(1)}s
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Studio Engine Switcher */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg overflow-x-auto">
            {(['stickman', 'stickman_3d', 'pixar_2d', 'ghibli_2d', 'lego_3d', 'journalist', 'opus_motion', 'sonnet_styles'] as StudioRenderMode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => handleSwitchStudioMode(m)}
                className={`px-2 py-1 text-[11px] font-bold rounded-md whitespace-nowrap shrink-0 transition-colors ${
                  studioMode === m
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {m === 'pixar_2d'
                  ? t('بيكسار', 'Pixar')
                  : m === 'ghibli_2d'
                    ? t('جيبلي', 'Ghibli')
                    : m === 'opus_motion'
                      ? t('أوبوس', 'Opus')
                      : m === 'journalist'
                        ? t('الصحفي', 'News')
                        : m === 'stickman_3d'
                          ? t('ستيك 3D', 'Stick 3D')
                          : m === 'lego_3d'
                            ? t('ليغو', 'LEGO')
                            : m === 'sonnet_styles'
                              ? t('ستايلات يوتيوب', 'YT Styles')
                              : t('ستيك مان', 'Stickman')}
              </button>
            ))}
          </div>

          {/* Aspect Ratio Switcher */}
          <div className="hidden lg:flex items-center bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg">
            {(['16:9', '9:16', '1:1'] as StickmanAspectRatio[]).map((ar) => (
              <button
                key={ar}
                onClick={() => updateProject((p) => ({ ...p, aspectRatio: ar }))}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md whitespace-nowrap transition-colors ${
                  project.aspectRatio === ar
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {ar}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsRtl((v) => !v)}
            className="px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            {isRtl ? 'EN' : 'AR'}
          </button>

          <button
            onClick={handleUndo}
            disabled={!historyPast.length}
            title={t('تراجع', 'Undo')}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 shrink-0"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            onClick={handleRedo}
            disabled={!historyFuture.length}
            title={t('إعادة', 'Redo')}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 shrink-0"
          >
            <Redo2 className="w-4 h-4" />
          </button>

          <button
            onClick={() => handleSnapshot(false, '1080p')}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
          >
            <Camera className="w-3.5 h-3.5" />
            {t('لقطة PNG', 'Snap PNG')}
          </button>

          <button
            onClick={() => setShowFreeMediaModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white whitespace-nowrap shrink-0"
          >
            <Film className="w-3.5 h-3.5" />
            {t('فيديو وصور مجانية', 'Free AI Media')}
          </button>

          <button
            onClick={() => setShowAiStoryModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {t('قصة بالذكاء الاصطناعي', 'AI Story Video')}
          </button>

          <button
            onClick={() => {
              setExportFormat('mp4');
              setShowExportModal(true);
            }}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-lg bg-blue-600 hover:bg-blue-700 text-white whitespace-nowrap shrink-0"
          >
            <Video className="w-3.5 h-3.5" />
            {t('إنتاج MP4 نهائي', 'Generate MP4')}
          </button>

          <button
            onClick={onClose}
            aria-label={t('إغلاق', 'Close')}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main 3-Column Studio Body */}
      <div className="flex-1 min-h-0 flex overflow-hidden">
        {/* Left Library / Cast Panel */}
        <aside className="w-72 shrink-0 flex flex-col bg-white dark:bg-slate-900 border-e border-slate-200 dark:border-slate-800">
          <div className="grid grid-cols-6 border-b border-slate-200 dark:border-slate-800 text-[10px] font-semibold">
            {(
              [
                { id: 'scenes', icon: Film, ar: 'مشاهد', en: 'Scenes' },
                { id: 'cast', icon: Users, ar: 'أشخاص', en: 'Cast' },
                { id: 'objects', icon: Box, ar: 'أشياء', en: 'Objects' },
                { id: 'assets', icon: Globe2, ar: 'مكتبات', en: 'Assets' },
                { id: 'motion', icon: Sparkles, ar: 'موشن', en: 'Motion' },
                { id: 'templates', icon: Layers, ar: 'قوالب', en: 'Presets' },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = leftTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setLeftTab(tab.id)}
                  className={`py-2.5 flex flex-col items-center gap-1 border-b-2 transition-colors whitespace-nowrap ${
                    active
                      ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-950/30'
                      : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{t(tab.ar, tab.en)}</span>
                </button>
              );
            })}
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
            {leftTab === 'scenes' && (
              <>
                <button
                  onClick={addScene}
                  className="w-full py-2 px-3 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 hover:border-blue-500 text-xs font-semibold flex items-center justify-center gap-1.5 text-slate-700 dark:text-slate-200"
                >
                  <Plus className="w-3.5 h-3.5" />
                  {t('إضافة مشهد جديد', 'Add Scene')}
                </button>
                {project.scenes.map((sc, idx) => {
                  const active = sc.id === activeScene.id;
                  const meta = getBackgroundMeta(sc.backgroundId);
                  return (
                    <div
                      key={sc.id}
                      onClick={() => selectScene(sc.id)}
                      className={`p-2.5 rounded-lg border cursor-pointer transition-colors ${
                        active
                          ? 'border-blue-600 bg-blue-50/60 dark:bg-blue-950/30'
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="w-5 h-5 rounded border border-slate-300 dark:border-slate-600 shrink-0"
                            style={
                              meta.swatch === 'checker'
                                ? CHECKER_BG_STYLE
                                : { backgroundColor: meta.swatch }
                            }
                          />
                          <div className="min-w-0">
                            <div className="text-xs font-bold truncate">
                              {idx + 1}. {sc.title}
                            </div>
                            <div className="text-[10px] text-slate-500 dark:text-slate-400 tabular-nums">
                              {sc.durationSec.toFixed(1)}s · {sc.actors.length} {t('شخصية', 'actors')} · {sc.layers.length} {t('موشن', 'FX')}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5 shrink-0">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              duplicateScene(sc.id);
                            }}
                            title={t('نسخ', 'Duplicate')}
                            className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700"
                          >
                            <Copy className="w-3 h-3" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteScene(sc.id);
                            }}
                            title={t('حذف', 'Delete')}
                            className="p-1 rounded hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </>
            )}

            {leftTab === 'cast' && (
              <>
                <button
                  onClick={addActor}
                  className="w-full py-2 px-3 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  {t('إضافة شخصية ستيك مان', 'Add Stickman Actor')}
                </button>
                <div className="space-y-1.5">
                  {activeScene.actors.map((a) => {
                    const selected = a.id === selectedActorId;
                    return (
                      <div
                        key={a.id}
                        onClick={() => {
                          setSelectedActorId(a.id);
                          setSelectedLayerId(null);
                        }}
                        className={`p-2.5 rounded-lg border cursor-pointer flex items-center justify-between gap-2 ${
                          selected
                            ? 'border-blue-600 bg-blue-50/60 dark:bg-blue-950/30'
                            : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="w-4 h-4 rounded-full border border-slate-400 shrink-0"
                            style={{ backgroundColor: a.accentColor }}
                          />
                          <div className="min-w-0">
                            <div className="text-xs font-bold truncate">{a.name}</div>
                            <div className="text-[10px] text-slate-500 dark:text-slate-400">
                              {ACTION_PRESETS.find((p) => p.id === a.action)?.[isRtl ? 'labelAr' : 'labelEn']} · {PROP_OPTIONS.find((p) => p.id === a.prop)?.[isRtl ? 'labelAr' : 'labelEn']}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              duplicateActor(a.id);
                            }}
                            className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700"
                          >
                            <Copy className="w-3 h-3" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteActor(a.id);
                            }}
                            className="p-1 rounded hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
                {activeScene.actors.length === 0 && (
                  <p className="text-xs text-slate-500 text-center py-6">
                    {t('لا توجد شخصيات في هذا المشهد.', 'No actors in this scene.')}
                  </p>
                )}
              </>
            )}

            {leftTab === 'objects' && (
              <>
                {/* 3D Three.js Library vs 2D Stage Props Switcher */}
                <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => setObjectsSubTab('3d')}
                    className={`py-1.5 rounded-md transition-colors whitespace-nowrap ${
                      objectsSubTab === '3d'
                        ? 'bg-white dark:bg-slate-900 text-orange-600 dark:text-orange-400 shadow-sm'
                        : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    {t(`مكتبة 3D (${THREE_OBJECT_CATALOG.length})`, `3D Library (${THREE_OBJECT_CATALOG.length})`)}
                  </button>
                  <button
                    type="button"
                    onClick={() => setObjectsSubTab('2d')}
                    className={`py-1.5 rounded-md transition-colors whitespace-nowrap ${
                      objectsSubTab === '2d'
                        ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
                        : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    {t('أشياء 2D وبيئة', '2D Props & Env')}
                  </button>
                </div>

                {objectsSubTab === '3d' && (() => {
                  const activeThreeList = activeScene.threeObjects || [];
                  const liveValidation =
                    activeThreeList.length > 0 ? validateThreeScenePlacement(activeThreeList) : null;
                  return (
                  <div className="space-y-2.5">
                    <div className="grid grid-cols-1 gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          const layerTxt = activeScene.layers.map((l) => `${l.title || ''} ${l.subtitle || ''}`).join(' ');
                          const scn = buildThreeScenarioForScene({
                            text: `${activeScene.title || ''} ${activeScene.notes || ''} ${layerTxt}`,
                            setting: activeScene.setting,
                            backgroundId: activeScene.backgroundId,
                            studioMode,
                            seed: activeScene.id,
                          });
                          updateProject((prev) => ({ ...prev, enable3DPhysics: true }));
                          updateActiveScene((s) => ({
                            ...s,
                            threeObjects: scn.objects,
                            threePreset:
                              studioMode === 'opus_motion' || studioMode === 'stickman_3d' || studioMode === 'lego_3d'
                                ? s.threePreset || scn.recommendedPreset
                                : scn.recommendedPreset,
                          }));
                          setSelectedThreeObjectId(scn.objects[0]?.id || null);
                          flashStatus(
                            t(
                              `${scn.titleAr} — ${scn.validation.summaryAr}`,
                              `${scn.titleEn} — ${scn.validation.summaryEn}`
                            )
                          );
                        }}
                        className="w-full py-2 px-2.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-[11px] font-bold flex items-center justify-center gap-1.5 shadow-sm whitespace-nowrap shrink-0"
                      >
                        <Sparkles className="w-3.5 h-3.5 shrink-0" />
                        {t('سيناريو 3D ذكي لهذا المشهد', 'Smart 3D Scenario for Scene')}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          let totalObjects = 0;
                          updateProject((prev) => ({
                            ...prev,
                            enable3DPhysics: true,
                            scenes: prev.scenes.map((sc) => {
                              const layerTxt = sc.layers.map((l) => `${l.title || ''} ${l.subtitle || ''}`).join(' ');
                              const scn = buildThreeScenarioForScene({
                                text: `${sc.title || ''} ${sc.notes || ''} ${layerTxt}`,
                                setting: sc.setting,
                                backgroundId: sc.backgroundId,
                                studioMode: prev.studioMode || studioMode,
                                seed: sc.id,
                              });
                              totalObjects += scn.objects.length;
                              return {
                                ...sc,
                                threeObjects: scn.objects,
                                threePreset:
                                  studioMode === 'opus_motion' || studioMode === 'stickman_3d' || studioMode === 'lego_3d'
                                    ? sc.threePreset || scn.recommendedPreset
                                    : scn.recommendedPreset,
                              };
                            }),
                          }));
                          flashStatus(
                            t(
                              `تم بناء وتدقيق سيناريو 3D لكل المشاهد (${totalObjects} عنصراً متمركزاً)`,
                              `Built & verified 3D scenario across all scenes (${totalObjects} grounded objects)`
                            )
                          );
                        }}
                        className="w-full py-1.5 px-2.5 rounded-lg border border-orange-300 dark:border-orange-800/80 bg-orange-50/70 dark:bg-orange-950/30 hover:bg-orange-100/80 dark:hover:bg-orange-950/50 text-orange-700 dark:text-orange-300 text-[10px] font-bold flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
                      >
                        <Layers className="w-3 h-3 shrink-0" />
                        {t('تطبيق السيناريو على كل المشاهد', 'Apply Scenario to All Scenes')}
                      </button>
                    </div>

                    {liveValidation && (
                      <div
                        className={`rounded-lg border px-2 py-1.5 text-[10px] flex items-center justify-between gap-2 ${
                          liveValidation.isClean
                            ? 'border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-200'
                            : 'border-amber-300 dark:border-amber-700 bg-amber-50/80 dark:bg-amber-950/35 text-amber-800 dark:text-amber-200'
                        }`}
                      >
                        <span className="flex items-center gap-1.5 min-w-0 leading-snug">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">
                            {t(liveValidation.summaryAr, liveValidation.summaryEn)}
                          </span>
                        </span>
                        {!liveValidation.isClean && (
                          <button
                            type="button"
                            onClick={() => {
                              updateActiveScene((s) => ({
                                ...s,
                                threeObjects: liveValidation.objects,
                              }));
                              flashStatus(
                                t(
                                  `تم تثبيت الأماكن والحركة (${liveValidation.fixes.length} تعديلات)`,
                                  `Fixed placement & motion (${liveValidation.fixes.length} adjustments)`
                                )
                              );
                            }}
                            className="px-1.5 py-0.5 rounded bg-amber-600 hover:bg-amber-700 text-white text-[9px] font-bold shrink-0 whitespace-nowrap"
                          >
                            {t('تصحيح الآن', 'Fix Now')}
                          </button>
                        )}
                      </div>
                    )}

                    <input
                      type="text"
                      value={threeSearch}
                      onChange={(e) => setThreeSearch(e.target.value)}
                      placeholder={t('ابحث: صاروخ، شجرة، سيارة، كتاب…', 'Search: rocket, tree, car, book…')}
                      className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 outline-none focus:border-orange-500"
                    />

                    <div className="flex flex-wrap gap-1 text-[10px]">
                      <button
                        type="button"
                        onClick={() => setThreeCategory('all')}
                        className={`px-2 py-0.5 rounded-md border font-semibold whitespace-nowrap ${
                          threeCategory === 'all'
                            ? 'border-orange-600 bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-300'
                            : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {t('الكل', 'All')}
                      </button>
                      {THREE_OBJECT_CATEGORIES.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setThreeCategory(cat.id)}
                          className={`px-2 py-0.5 rounded-md border font-semibold whitespace-nowrap ${
                            threeCategory === cat.id
                              ? 'border-orange-600 bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-300'
                              : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          {t(cat.labelAr, cat.labelEn)}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 max-h-56 overflow-y-auto pr-0.5">
                      {THREE_OBJECT_CATALOG.filter((item) => {
                        if (threeCategory !== 'all' && item.category !== threeCategory) return false;
                        const q = threeSearch.trim().toLowerCase();
                        if (!q) return true;
                        return (
                          item.labelAr.toLowerCase().includes(q) ||
                          item.labelEn.toLowerCase().includes(q) ||
                          item.kind.toLowerCase().includes(q) ||
                          item.keywords.some((k) => k.toLowerCase().includes(q))
                        );
                      }).map((item) => {
                        const placeLabel = THREE_OBJECT_PLACEMENT_LABELS[item.placement];
                        return (
                          <button
                            key={item.kind}
                            type="button"
                            title={t(placeLabel.ar, placeLabel.en)}
                            onClick={() => {
                              const existingCount = activeScene.threeObjects?.length || 0;
                              const coords = getPhysicalDefaultCoords(item.kind, existingCount);
                              const created = createSceneThreeObject(item.kind, {
                                x: coords.x,
                                y: coords.y,
                                z: coords.z,
                                placement: coords.placement,
                                animation: coords.animation,
                                phase: existingCount * 0.9,
                              });
                              updateProject((prev) => ({ ...prev, enable3DPhysics: true }));
                              updateActiveScene((s) => ({
                                ...s,
                                threeObjects: [...(s.threeObjects || []), created],
                              }));
                              setSelectedThreeObjectId(created.id);
                              flashStatus(
                                t(
                                  `تمت إضافة: ${item.labelAr} (${placeLabel.ar})`,
                                  `Added 3D: ${item.labelEn} (${placeLabel.en})`
                                )
                              );
                            }}
                            className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-orange-500 hover:bg-orange-50/40 dark:hover:bg-orange-950/30 text-start text-[11px] font-semibold flex flex-col gap-0.5"
                          >
                            <span className="flex items-center gap-1.5 min-w-0">
                              <span
                                className="w-2.5 h-2.5 rounded-full shrink-0 border border-black/15"
                                style={{ backgroundColor: item.defaultColor }}
                              />
                              <span className="truncate">{t(item.labelAr, item.labelEn)}</span>
                            </span>
                            <span className="text-[9px] font-normal text-slate-500 dark:text-slate-400 truncate ps-4">
                              {t(placeLabel.ar, placeLabel.en)}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Active 3D Objects in Scene */}
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-bold text-slate-600 dark:text-slate-300">
                          {t('مجسمات 3D بالمشهد', 'Active 3D Objects')} ({activeScene.threeObjects?.length || 0})
                        </span>
                        {(activeScene.threeObjects?.length || 0) > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              updateActiveScene((s) => ({ ...s, threeObjects: [] }));
                              setSelectedThreeObjectId(null);
                            }}
                            className="text-[10px] text-orange-600 hover:underline font-semibold"
                          >
                            {t('رجوع للتلقائي الذكي', 'Use Auto Topic')}
                          </button>
                        )}
                      </div>

                      {(!activeScene.threeObjects || activeScene.threeObjects.length === 0) && (
                        <div className="text-[10px] text-slate-500 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-lg p-2">
                          {t(
                            'يعرض المحرك الآن مجسمات 3D تلقائية متوافقة مع موضوع المشهد. اضغط على أي مجسم أعلاه لتخصيصه يدوياً.',
                            'Showing automatic topic-matched 3D objects. Click any item above to customize manually.'
                          )}
                        </div>
                      )}

                      {(activeScene.threeObjects || []).map((obj) => {
                        const meta = getThreeObjectMeta(obj.kind);
                        const placement = obj.placement || meta.placement;
                        const placeLabel = THREE_OBJECT_PLACEMENT_LABELS[placement];
                        const isSurfaceLocked =
                          placement === 'ground' || placement === 'road' || placement === 'water';
                        const isSel = obj.id === selectedThreeObjectId;
                        return (
                          <div
                            key={obj.id}
                            className={`rounded-lg border p-2 space-y-1.5 text-[11px] ${
                              isSel
                                ? 'border-orange-500 bg-orange-50/40 dark:bg-orange-950/20'
                                : 'border-slate-200 dark:border-slate-800'
                            }`}
                          >
                            <div
                              onClick={() => setSelectedThreeObjectId(isSel ? null : obj.id)}
                              className="flex items-center justify-between gap-2 cursor-pointer"
                            >
                              <span className="font-semibold flex items-center gap-1.5 truncate">
                                <span
                                  className="w-2.5 h-2.5 rounded-full shrink-0"
                                  style={{ backgroundColor: obj.color || meta.defaultColor }}
                                />
                                <span className="truncate">{t(meta.labelAr, meta.labelEn)}</span>
                                <span className="text-[9px] font-normal text-slate-500 dark:text-slate-400 shrink-0">
                                  · {t(placeLabel.ar, placeLabel.en)}
                                </span>
                              </span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  updateActiveScene((s) => ({
                                    ...s,
                                    threeObjects: (s.threeObjects || []).filter((x) => x.id !== obj.id),
                                  }));
                                  if (selectedThreeObjectId === obj.id) setSelectedThreeObjectId(null);
                                }}
                                className="p-0.5 rounded hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>

                            {isSel && (
                              <div className="space-y-1.5 pt-1 border-t border-slate-200 dark:border-slate-700 text-[10px]">
                                <div className="grid grid-cols-2 gap-1.5">
                                  <label className="space-y-0.5">
                                    <span className="text-slate-500">X ({obj.x.toFixed(1)})</span>
                                    <input
                                      type="range"
                                      min={-3.6}
                                      max={3.6}
                                      step={0.1}
                                      value={obj.x}
                                      onChange={(e) =>
                                        updateActiveScene((s) => ({
                                          ...s,
                                          threeObjects: (s.threeObjects || []).map((x) =>
                                            x.id === obj.id ? { ...x, x: Number(e.target.value) } : x
                                          ),
                                        }), false)
                                      }
                                      className="w-full accent-orange-500"
                                    />
                                  </label>
                                  <div className="space-y-0.5">
                                    <span className="text-slate-500 flex items-center justify-between">
                                      <span>
                                        {isSurfaceLocked
                                          ? t('الارتفاع (مثبّت)', 'Y (Anchored)')
                                          : `Y (${obj.y.toFixed(1)})`}
                                      </span>
                                      {isSurfaceLocked && (
                                        <button
                                          type="button"
                                          onClick={() =>
                                            updateActiveScene((s) => ({
                                              ...s,
                                              threeObjects: (s.threeObjects || []).map((x) =>
                                                x.id === obj.id
                                                  ? {
                                                      ...x,
                                                      y: placement === 'water' ? THREE_WATER_Y : THREE_GROUND_Y,
                                                      animation: meta.defaultAnimation,
                                                    }
                                                  : x
                                              ),
                                            }))
                                          }
                                          className="text-[9px] text-orange-600 hover:underline font-semibold"
                                        >
                                          {t('تثبيت', 'Snap')}
                                        </button>
                                      )}
                                    </span>
                                    {isSurfaceLocked ? (
                                      <div className="text-[9px] text-emerald-700 dark:text-emerald-300 bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/70 rounded px-1.5 py-0.5 truncate">
                                        {t('مثبّت تلقائياً على السطح', 'Auto-anchored to surface')}
                                      </div>
                                    ) : (
                                      <input
                                        type="range"
                                        min={placement === 'sky' ? 0.85 : -1.2}
                                        max={1.9}
                                        step={0.1}
                                        value={obj.y}
                                        onChange={(e) =>
                                          updateActiveScene((s) => ({
                                            ...s,
                                            threeObjects: (s.threeObjects || []).map((x) =>
                                              x.id === obj.id ? { ...x, y: Number(e.target.value) } : x
                                            ),
                                          }), false)
                                        }
                                        className="w-full accent-orange-500"
                                      />
                                    )}
                                  </div>
                                  <label className="space-y-0.5">
                                    <span className="text-slate-500">{t('العمق Z', 'Depth Z')} ({obj.z.toFixed(1)})</span>
                                    <input
                                      type="range"
                                      min={-4.4}
                                      max={-0.9}
                                      step={0.1}
                                      value={obj.z}
                                      onChange={(e) =>
                                        updateActiveScene((s) => ({
                                          ...s,
                                          threeObjects: (s.threeObjects || []).map((x) =>
                                            x.id === obj.id ? { ...x, z: Number(e.target.value) } : x
                                          ),
                                        }), false)
                                      }
                                      className="w-full accent-orange-500"
                                    />
                                  </label>
                                  <label className="space-y-0.5">
                                    <span className="text-slate-500">{t('الحجم', 'Scale')} ({obj.scale.toFixed(2)})</span>
                                    <input
                                      type="range"
                                      min={0.4}
                                      max={1.7}
                                      step={0.05}
                                      value={obj.scale}
                                      onChange={(e) =>
                                        updateActiveScene((s) => ({
                                          ...s,
                                          threeObjects: (s.threeObjects || []).map((x) =>
                                            x.id === obj.id ? { ...x, scale: Number(e.target.value) } : x
                                          ),
                                        }), false)
                                      }
                                      className="w-full accent-orange-500"
                                    />
                                  </label>
                                </div>
                                <div className="flex items-center gap-1.5">
                                  {(() => {
                                    const allowedAnims = getAllowedAnimationsForKind(obj.kind);
                                    const safeAnim = allowedAnims.includes(obj.animation)
                                      ? obj.animation
                                      : allowedAnims[0];
                                    return (
                                      <select
                                        value={safeAnim}
                                        disabled={allowedAnims.length <= 1}
                                        onChange={(e) =>
                                          updateActiveScene((s) => ({
                                            ...s,
                                            threeObjects: (s.threeObjects || []).map((x) =>
                                              x.id === obj.id
                                                ? { ...x, animation: e.target.value as ThreeObjectAnimationKind }
                                                : x
                                            ),
                                          }))
                                        }
                                        className="flex-1 px-1.5 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 disabled:opacity-75 disabled:cursor-not-allowed"
                                      >
                                        {THREE_OBJECT_ANIMATION_OPTIONS.filter((a) =>
                                          allowedAnims.includes(a.id)
                                        ).map((a) => (
                                          <option key={a.id} value={a.id}>
                                            {t(a.labelAr, a.labelEn)}
                                          </option>
                                        ))}
                                      </select>
                                    );
                                  })()}
                                  <input
                                    type="color"
                                    value={obj.color || meta.defaultColor}
                                    onChange={(e) =>
                                      updateActiveScene((s) => ({
                                        ...s,
                                        threeObjects: (s.threeObjects || []).map((x) =>
                                          x.id === obj.id ? { ...x, color: e.target.value } : x
                                        ),
                                      }), false)
                                    }
                                    className="w-7 h-6 rounded border border-slate-300 dark:border-slate-700 cursor-pointer"
                                  />
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  );
                })()}

                {objectsSubTab === '2d' && (
                <>
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    {t('بيئة المشهد (تناسب القصة)', 'Story Scene Setting')}
                  </div>
                  <select
                    value={activeScene.setting || 'none'}
                    onChange={(e) => {
                      const nextSetting = e.target.value as SceneSettingId;
                      const meta = SCENE_SETTING_OPTIONS.find((o) => o.id === nextSetting);
                      updateActiveScene((s) => ({
                        ...s,
                        setting: nextSetting,
                        cinematicFx: meta?.defaultFx || s.cinematicFx || 'none',
                      }));
                    }}
                    className="w-full px-2 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    {SCENE_SETTING_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {t(opt.labelAr, opt.labelEn)}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => {
                      const st = activeScene.setting || 'city';
                      const bgMeta = getBackgroundMeta(activeScene.backgroundId);
                      const defs = getDefaultObjectsForSetting(st, activeSceneIndex === project.scenes.length - 1);
                      const built = defs.map((d) =>
                        createDefaultStageObject(d.kind, { ...d, accentColor: bgMeta.defaultAccent })
                      );
                      updateActiveScene((s) => ({
                        ...s,
                        stageObjects: built,
                      }));
                      flashStatus(t('تمت إضافة أشياء ومؤثرات متناسقة مع البيئة!', 'Populated matching scene objects!'));
                    }}
                    className="w-full py-1.5 px-2.5 rounded-lg bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-[11px] font-bold hover:opacity-90"
                  >
                    {t('توزيع أشياء مناسبة للبيئة تلقائياً', 'Auto-populate matching objects')}
                  </button>
                  <div className="grid grid-cols-2 gap-1 pt-1 text-[10px]">
                    {([
                      ['home_interior', 'داخلي: بيت', 'Indoor Home'],
                      ['home_exterior', 'خارجي: أمام بيت', 'Outdoor Home'],
                      ['mosque_courtyard', 'ساحة مسجد', 'Mosque'],
                      ['church_square', 'ساحة كنيسة', 'Church'],
                      ['temple_garden', 'حديقة معبد', 'Temple'],
                      ['city', 'مدينة وسيارات', 'City & Cars'],
                    ] as Array<[SceneSettingId, string, string]>).map(([id, ar, en]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => {
                          const meta = SCENE_SETTING_OPTIONS.find((o) => o.id === id);
                          const bgMeta = getBackgroundMeta(activeScene.backgroundId);
                          const defs = getDefaultObjectsForSetting(id, activeSceneIndex === project.scenes.length - 1);
                          updateActiveScene((s) => ({
                            ...s,
                            setting: id,
                            cinematicFx: meta?.defaultFx || s.cinematicFx || 'none',
                            stageObjects: defs.map((d) => createDefaultStageObject(d.kind, { ...d, accentColor: bgMeta.defaultAccent })),
                          }));
                          flashStatus(t(`تم تطبيق مشهد: ${ar}`, `Applied: ${en}`));
                        }}
                        className={`py-1 px-1.5 rounded-md border font-semibold truncate ${
                          activeScene.setting === id
                            ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300'
                            : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {t(ar, en)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                  <div className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    {t('المؤثرات البصرية السينمائية', 'Cinematic Atmospheric FX')}
                  </div>
                  <select
                    value={activeScene.cinematicFx || 'none'}
                    onChange={(e) => updateActiveScene((s) => ({ ...s, cinematicFx: e.target.value as CinematicFxKind }))}
                    className="w-full px-2 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    {CINEMATIC_FX_OPTIONS.map((fx) => (
                      <option key={fx.id} value={fx.id}>
                        {t(fx.labelAr, fx.labelEn)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                  <div className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    {t('مكتبة الأوبجكت (اضغط للإضافة)', 'Stage Objects Library')}
                  </div>
                  <div className="grid grid-cols-2 gap-1 text-[10px]">
                    {STAGE_OBJECT_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setObjCategory(cat.id)}
                        className={`py-1 px-2 rounded-md border font-semibold ${
                          objCategory === cat.id
                            ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300'
                            : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {t(cat.labelAr, cat.labelEn)}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 max-h-56 overflow-y-auto pt-1">
                    {STAGE_OBJECT_CATALOG.filter((o) => o.category === objCategory).map((item) => (
                      <button
                        key={item.kind}
                        type="button"
                        onClick={() => {
                          const bgMeta = getBackgroundMeta(activeScene.backgroundId);
                          const created = createDefaultStageObject(item.kind, {
                            x: ((activeScene.stageObjects?.length || 0) % 2 === 0 ? 0.14 : 0.86),
                            accentColor: bgMeta.defaultAccent,
                          });
                          updateActiveScene((s) => ({
                            ...s,
                            stageObjects: [...(s.stageObjects || []), created],
                          }));
                          setSelectedObjectId(created.id);
                          setSelectedActorId(null);
                          setSelectedLayerId(null);
                        }}
                        className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-500 hover:bg-blue-50/40 dark:hover:bg-blue-950/30 text-start text-[11px] font-semibold"
                      >
                        + {t(item.labelAr, item.labelEn)}
                      </button>
                    ))}
                  </div>
                </div>

                {(activeScene.stageObjects?.length || 0) > 0 && (
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1">
                    <div className="text-[11px] font-semibold text-slate-500">
                      {t('الأشياء الموجودة في المشهد', 'Active Objects')} ({activeScene.stageObjects?.length})
                    </div>
                    {(activeScene.stageObjects || []).map((o) => {
                      const meta = STAGE_OBJECT_CATALOG.find((m) => m.kind === o.kind);
                      const sel = o.id === selectedObjectId;
                      return (
                        <div
                          key={o.id}
                          onClick={() => {
                            setSelectedObjectId(o.id);
                            setSelectedActorId(null);
                            setSelectedLayerId(null);
                          }}
                          className={`px-2 py-1.5 rounded-lg border cursor-pointer flex items-center justify-between gap-2 text-xs ${
                            sel
                              ? 'border-blue-600 bg-blue-50/60 dark:bg-blue-950/30'
                              : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                          }`}
                        >
                          <span className="truncate font-semibold">{meta ? t(meta.labelAr, meta.labelEn) : o.kind}</span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              updateActiveScene((s) => ({
                                ...s,
                                stageObjects: (s.stageObjects || []).filter((x) => x.id !== o.id),
                              }));
                              if (selectedObjectId === o.id) setSelectedObjectId(null);
                            }}
                            className="p-1 rounded hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
                </>
                )}
              </>
            )}

            {leftTab === 'assets' && (
              <VisualAssetLibraryPanel
                isRtl={isRtl}
                activeScene={activeScene}
                selectedLayerId={selectedLayerId}
                aiGeneratingIcons={aiGeneratingIcons}
                onInsertLayer={handleInsertVisualAssetLayer}
                onSelectLayer={(layerId) => {
                  setSelectedLayerId(layerId);
                  setSelectedActorId(null);
                  setSelectedObjectId(null);
                }}
                onDeleteLayer={deleteLayer}
                onRunSmartAiIcons={handleRunSmartAiIcons}
                onScanActiveScene={handleScanActiveSceneAssets}
              />
            )}

            {leftTab === 'motion' && (
              <>
                <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {t('إضافة عنصر موشن غرافيك', 'Add Motion Graphic')}
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {[...MOTION_LAYER_CATALOG]
                    .sort((a, b) => {
                      if (studioMode === 'opus_motion') {
                        const aOp = a.kind.startsWith('opus_') ? 0 : 1;
                        const bOp = b.kind.startsWith('opus_') ? 0 : 1;
                        return aOp - bOp;
                      }
                      if (studioMode === 'sonnet_styles') {
                        const sonnetSet = new Set([
                          'collage_cutout_card',
                          'doodle_sketch_note',
                          'comic_action_burst',
                          'kinetic_word_slam',
                          'action_3d_hook_banner',
                        ]);
                        const aS = sonnetSet.has(a.kind) ? 0 : 1;
                        const bS = sonnetSet.has(b.kind) ? 0 : 1;
                        return aS - bS;
                      }
                      return 0;
                    })
                    .map((item) => (
                    <button
                      key={item.kind}
                      onClick={() => addMotionLayer(item.kind)}
                      className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-500 hover:bg-blue-50/40 dark:hover:bg-blue-950/30 text-start text-[11px] font-semibold transition-colors"
                    >
                      + {t(item.labelAr, item.labelEn)}
                    </button>
                  ))}
                </div>
                {activeScene.layers.length > 0 && (
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {t('الطبقات في المشهد', 'Active Layers')}
                    </div>
                    {activeScene.layers.map((l) => {
                      const sel = l.id === selectedLayerId;
                      return (
                        <div
                          key={l.id}
                          onClick={() => {
                            setSelectedLayerId(l.id);
                            setSelectedActorId(null);
                          }}
                          className={`p-2 rounded-lg border cursor-pointer flex items-center justify-between gap-2 text-xs ${
                            sel
                              ? 'border-blue-600 bg-blue-50/60 dark:bg-blue-950/30'
                              : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="font-bold truncate">
                              {l.title || MOTION_LAYER_CATALOG.find((m) => m.kind === l.kind)?.[isRtl ? 'labelAr' : 'labelEn']}
                            </div>
                            <div className="text-[10px] text-slate-500 tabular-nums">
                              {l.startTime.toFixed(1)}s → {l.endTime.toFixed(1)}s
                            </div>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteLayer(l.id);
                            }}
                            className="p-1 rounded hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            )}

            {leftTab === 'templates' && (
              <div className="space-y-2">
                <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {t(`قوالب ${modeMeta.titleAr}`, `${modeMeta.titleEn} Templates`)}
                </div>
                {getTemplatesForStudioMode(studioMode).map((tpl) => (
                  <button
                    key={tpl.id}
                    onClick={() => {
                      const next = tpl.build();
                      updateProject(() => next);
                      setActiveSceneId(next.scenes[0].id);
                      setSelectedActorId(next.scenes[0].actors[0]?.id || null);
                      setSelectedLayerId(null);
                      setPlayheadSec(1);
                      flashStatus(t(`تم تحميل قالب: ${tpl.labelAr}`, `Loaded: ${tpl.labelEn}`));
                    }}
                    className="w-full p-3 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-500 hover:bg-blue-50/40 dark:hover:bg-blue-950/30 text-start transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold">{t(tpl.labelAr, tpl.labelEn)}</span>
                      <span className="text-[10px] font-semibold text-slate-500 tabular-nums">{tpl.aspectRatio}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-snug">
                      {t(tpl.descAr, tpl.descEn)}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </aside>

        {/* Center Viewport & Capture Controls */}
        <main className="flex-1 min-w-0 flex flex-col bg-slate-100 dark:bg-slate-950">
          {/* Quick Capture & Mode Strip */}
          <div className="px-4 py-2 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80">
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                onClick={() => handleSnapshot(false, '1080p')}
                className="px-2.5 py-1 text-xs font-semibold rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-1 whitespace-nowrap"
              >
                <Camera className="w-3.5 h-3.5" />
                {t('لقطة HD', 'HD Shot')}
              </button>
              <button
                onClick={() => handleSnapshot(true, '1080p')}
                className="px-2.5 py-1 text-xs font-semibold rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-1 whitespace-nowrap"
              >
                <Scissors className="w-3.5 h-3.5" />
                {t('شفاف PNG', 'Cutout PNG')}
              </button>
              <button
                onClick={() => handleApplyBackground(activeScene.backgroundId === 'chroma_green' ? 'stick_b1_minimal' : 'chroma_green')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md border flex items-center gap-1 whitespace-nowrap ${
                  activeScene.backgroundId === 'chroma_green'
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                {t('كروما خضراء', 'Chroma')}
              </button>
              <button
                onClick={handleExportAllZip}
                disabled={busyAction !== null}
                className="px-2.5 py-1 text-xs font-semibold rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-1 whitespace-nowrap disabled:opacity-50"
              >
                <FolderArchive className="w-3.5 h-3.5" />
                {busyAction === 'zip' ? t('جارٍ التجهيز…', 'Packing…') : t('كل اللقطات ZIP', 'All Shots ZIP')}
              </button>
              <button
                onClick={handleExportSpriteFrames}
                disabled={busyAction !== null}
                className="px-2.5 py-1 text-xs font-semibold rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-1 whitespace-nowrap disabled:opacity-50"
              >
                <ImageIcon className="w-3.5 h-3.5" />
                {busyAction === 'sprites' ? t('جارٍ الحفظ…', 'Saving…') : t('12 إطار PNG', '12 Frames')}
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={toggleStageFullscreen}
                className="px-2.5 py-1 text-xs font-semibold rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-1 whitespace-nowrap shrink-0"
                title={t('ملء الشاشة (F)', 'Fullscreen (F)')}
              >
                {isStageFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                {isStageFullscreen ? t('تصغير', 'Exit') : t('ملء الشاشة', 'Fullscreen')}
              </button>
              <button
                onClick={() => handleInsertSlides(false)}
                className="px-2.5 py-1 text-xs font-semibold rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-900 whitespace-nowrap shrink-0"
              >
                {t('إدراج كشرائح', 'Insert Slides')}
              </button>
            </div>
          </div>

          {/* Live Stage Canvas (Supports Fullscreen Theater Mode) */}
          <div
            ref={stageContainerRef}
            className={
              isStageFullscreen
                ? 'fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center p-4 select-none'
                : 'flex-1 min-h-0 flex items-center justify-center p-4 overflow-hidden relative'
            }
          >
            {isStageFullscreen && (
              <div className="absolute top-4 inset-x-4 z-10 flex items-center justify-between gap-3 pointer-events-none">
                <div className="pointer-events-auto px-3.5 py-1.5 rounded-xl bg-slate-900/75 backdrop-blur-md border border-white/15 text-white text-xs font-semibold flex items-center gap-2">
                  <Film className="w-3.5 h-3.5 text-sky-400" />
                  <span className="truncate max-w-[260px]">{project.title}</span>
                  <span className="text-white/50">·</span>
                  <span className="text-sky-300 tabular-nums">1080p HD · Opus 5.6</span>
                </div>
                <div className="pointer-events-auto flex items-center gap-2">
                  <button
                    onClick={() => {
                      setIsStageFullscreen(false);
                      try {
                        if (document.fullscreenElement) document.exitFullscreen?.()?.catch?.(() => {});
                      } catch {
                        /* ignore */
                      }
                      setExportFormat('mp4');
                      setShowExportModal(true);
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg whitespace-nowrap shrink-0"
                  >
                    <Video className="w-3.5 h-3.5" />
                    {t('إنتاج MP4 نهائي', 'Generate MP4')}
                  </button>
                  <button
                    onClick={toggleStageFullscreen}
                    className="px-3 py-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 backdrop-blur-md border border-white/20 text-white text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0"
                    title={t('خروج من ملء الشاشة (Esc)', 'Exit Fullscreen (Esc)')}
                  >
                    <Minimize2 className="w-3.5 h-3.5" />
                    {t('خروج', 'Exit')}
                  </button>
                </div>
              </div>
            )}

            <div
              className={
                isStageFullscreen
                  ? 'relative flex items-center justify-center max-w-full max-h-[calc(100vh-140px)] rounded-xl overflow-hidden shadow-2xl border border-white/15'
                  : 'relative max-w-full max-h-full rounded-xl overflow-hidden shadow-xl border border-slate-300/80 dark:border-slate-700'
              }
              style={{
                aspectRatio: `${dims.w} / ${dims.h}`,
                height: isStageFullscreen
                  ? project.aspectRatio === '9:16'
                    ? 'calc(100vh - 140px)'
                    : undefined
                  : project.aspectRatio === '9:16'
                    ? '100%'
                    : undefined,
                width: isStageFullscreen
                  ? project.aspectRatio === '9:16'
                    ? 'auto'
                    : 'min(calc(100vw - 40px), calc((100vh - 140px) * 16 / 9))'
                  : project.aspectRatio === '9:16'
                    ? 'auto'
                    : 'min(100%, 880px)',
                ...(isTransparentPreview ? CHECKER_BG_STYLE : {}),
              }}
            >
              <canvas
                ref={canvasRef}
                onPointerDown={isStageFullscreen ? undefined : handleCanvasPointerDown}
                onPointerMove={isStageFullscreen ? undefined : handleCanvasPointerMove}
                onPointerUp={isStageFullscreen ? undefined : handleCanvasPointerUp}
                onPointerCancel={isStageFullscreen ? undefined : handleCanvasPointerUp}
                onDoubleClick={toggleStageFullscreen}
                className={`w-full h-full block ${isStageFullscreen ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing touch-none'}`}
              />
            </div>

            {isStageFullscreen && (
              <div className="absolute bottom-4 inset-x-4 max-w-3xl mx-auto z-10 px-4 py-2.5 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-white/15 text-white flex flex-wrap items-center gap-2.5 shadow-2xl">
                <button
                  onClick={handleTogglePlayback}
                  className="w-9 h-9 rounded-xl bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shrink-0"
                  aria-label={isPlaying ? t('إيقاف مؤقت', 'Pause') : t('تشغيل', 'Play')}
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => {
                    setIsPlaying(false);
                    setPlayheadSec(0);
                    if (voiceAudioRef.current) voiceAudioRef.current.currentTime = 0;
                    if (musicAudioRef.current) musicAudioRef.current.currentTime = 0;
                  }}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 shrink-0"
                  aria-label={t('إيقاف', 'Stop')}
                >
                  <Square className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setLoopEnabled((v) => !v)}
                  className={`p-2 rounded-lg shrink-0 ${loopEnabled ? 'bg-blue-600/80 text-white' : 'bg-white/10 hover:bg-white/20 text-white/75'}`}
                  title={t('تكرار التشغيل', 'Loop')}
                >
                  <Repeat className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setIsMuted((v) => !v)}
                  className={`p-2 rounded-lg shrink-0 ${isMuted ? 'bg-red-600/80 text-white' : 'bg-white/10 hover:bg-white/20 text-white'}`}
                  title={isMuted ? t('إلغاء كتم الصوت', 'Unmute') : t('كتم الصوت', 'Mute')}
                >
                  {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </button>

                <input
                  type="range"
                  min={0}
                  max={Math.max(0.1, playFullTimeline ? totalDuration : activeScene.durationSec)}
                  step={0.05}
                  value={Math.min(playFullTimeline ? totalDuration : activeScene.durationSec, playheadSec)}
                  onChange={(e) => {
                    const nextT = Number(e.target.value);
                    setPlayheadSec(nextT);
                    if (voiceAudioRef.current && playFullTimeline) {
                      try {
                        voiceAudioRef.current.currentTime = nextT;
                      } catch {
                        /* ignore */
                      }
                    }
                  }}
                  className="flex-1 min-w-[120px] accent-sky-400 cursor-pointer"
                  aria-label={t('شريط التوقيت', 'Timeline scrubber')}
                />

                <span className="text-xs font-mono tabular-nums text-white/90 whitespace-nowrap shrink-0">
                  {fmtTime(playheadSec)} / {fmtTime(playFullTimeline ? totalDuration : activeScene.durationSec)}
                </span>
                <button
                  onClick={() => setPlayFullTimeline((v) => !v)}
                  className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-semibold whitespace-nowrap shrink-0"
                >
                  {playFullTimeline ? t('الفيلم كامل', 'Full Movie') : t('المشهد', 'Scene')}
                </button>
              </div>
            )}

            {statusMsg && !isStageFullscreen && (
              <div className="absolute bottom-5 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-lg bg-slate-900/90 text-white text-xs font-semibold shadow-lg flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                {statusMsg}
              </div>
            )}
          </div>

          {/* Playback Controls Bar */}
          <div className="px-4 py-2.5 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={handleTogglePlayback}
                className="w-9 h-9 rounded-lg bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shrink-0"
                aria-label={isPlaying ? t('إيقاف مؤقت', 'Pause') : t('تشغيل', 'Play')}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button
                onClick={() => {
                  setIsPlaying(false);
                  setPlayheadSec(0);
                  if (voiceAudioRef.current) voiceAudioRef.current.currentTime = 0;
                  if (musicAudioRef.current) musicAudioRef.current.currentTime = 0;
                }}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label={t('إيقاف', 'Stop')}
              >
                <Square className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setLoopEnabled((v) => !v)}
                className={`p-2 rounded-lg border ${
                  loopEnabled
                    ? 'border-blue-600 text-blue-600 bg-blue-50 dark:bg-blue-950/40'
                    : 'border-slate-200 dark:border-slate-700 text-slate-500'
                }`}
                title={t('تكرار التشغيل', 'Loop')}
              >
                <Repeat className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsMuted((v) => !v)}
                className={`p-2 rounded-lg border ${
                  isMuted
                    ? 'border-red-500 text-red-500 bg-red-50 dark:bg-red-950/30'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
                title={isMuted ? t('إلغاء كتم الصوت', 'Unmute') : t('كتم الصوت', 'Mute')}
                aria-label={isMuted ? t('إلغاء كتم الصوت', 'Unmute') : t('كتم الصوت', 'Mute')}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
              {voicePreviewUrl ? (
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap">
                  {isMuted
                    ? t('صامت', 'Muted')
                    : includeVoiceover && includeMusic && project.bgAudioPresetId !== 'none'
                      ? t('صوت + موسيقى', 'Voice + Music')
                      : includeVoiceover
                        ? t('صوت الراوي', 'Voice')
                        : includeMusic && (musicPreviewUrl || project.bgAudioPresetId !== 'none')
                          ? t('موسيقى فقط', 'Music')
                          : t('بدون صوت بعد', 'No Audio')}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleGenerateStudioVoiceover}
                  disabled={generatingVoice}
                  className="px-2 py-0.5 rounded-md border border-blue-200 dark:border-blue-800/80 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 text-[11px] font-bold flex items-center gap-1 whitespace-nowrap disabled:opacity-50"
                  title={t('توليد صوت الراوي تلقائياً لجميع المشاهد', 'Generate AI voiceover for all scenes')}
                >
                  {generatingVoice ? <Loader2 className="w-3 h-3 animate-spin" /> : <Mic className="w-3 h-3" />}
                  {generatingVoice ? t('جارٍ التوليد…', 'Generating…') : t('توليد صوت الراوي', 'Generate Voice')}
                </button>
              )}
              <span className="text-xs font-mono tabular-nums text-slate-700 dark:text-slate-200 px-1.5">
                {fmtTime(playheadSec)} / {fmtTime(playFullTimeline ? totalDuration : activeScene.durationSec)}
              </span>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => setPlayFullTimeline((v) => !v)}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded-md border whitespace-nowrap ${
                  playFullTimeline
                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {playFullTimeline ? t('كل المشاهد', 'Full Movie') : t('المشهد الحالي', 'Scene Only')}
              </button>
              <select
                value={playbackSpeed}
                onChange={(e) => setPlaybackSpeed(Number(e.target.value))}
                className="px-2 py-1 text-[11px] font-semibold rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 tabular-nums"
              >
                <option value={0.5}>0.5×</option>
                <option value={1}>1×</option>
                <option value={1.5}>1.5×</option>
                <option value={2}>2×</option>
              </select>
              <button
                onClick={() => setOnionSkin((v) => !v)}
                className={`px-2 py-1 text-[11px] font-semibold rounded-md border whitespace-nowrap ${
                  onionSkin
                    ? 'border-purple-600 bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {t('تتبع الحركة', 'Onion Skin')}
              </button>
              <button
                onClick={() => setShowSafeGuides((v) => !v)}
                className={`p-1.5 rounded-md border ${
                  showSafeGuides
                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-600'
                    : 'border-slate-200 dark:border-slate-700 text-slate-500'
                }`}
                title={t('شبكة الأمان', 'Safe Area Guides')}
              >
                <Grid className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={toggleStageFullscreen}
                className="px-2.5 py-1 text-[11px] font-semibold rounded-md border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1 whitespace-nowrap shrink-0"
                title={t('ملء الشاشة (F)', 'Fullscreen (F)')}
              >
                {isStageFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                {t('ملء الشاشة', 'Fullscreen')}
              </button>
              <button
                onClick={() => {
                  setExportFormat('mp4');
                  setShowExportModal(true);
                }}
                className="px-2.5 py-1 text-[11px] font-bold rounded-md bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-1 whitespace-nowrap shrink-0"
              >
                <Video className="w-3.5 h-3.5" />
                {t('MP4 نهائي', 'Final MP4')}
              </button>
            </div>
          </div>
        </main>

        {/* Right Context Inspector */}
        <aside className="w-80 shrink-0 bg-white dark:bg-slate-900 border-s border-slate-200 dark:border-slate-800 overflow-y-auto p-3.5 space-y-4">
          {selectedActor ? (
            <>
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <div className="text-xs font-bold">
                  {studioMode === 'pixar_2d'
                    ? t('توجيه شخصية بيكسار', 'Pixar Character')
                    : studioMode === 'ghibli_2d'
                      ? t('توجيه شخصية أنمي جيبلي', 'Ghibli 2D Character')
                      : studioMode === 'opus_motion'
                        ? t('مقدّم أوبوس', 'Opus Presenter')
                        : studioMode === 'journalist'
                          ? t('توجيه الصحفي والمذيع', 'TV Journalist Actor')
                          : studioMode === 'stickman_3d'
                            ? t('شخصية ستيك مان 3D', 'Stickman 3D FX Actor')
                            : studioMode === 'lego_3d'
                              ? t('شخصية ليغو ميني فيغر', 'LEGO Minifigure')
                              : studioMode === 'sonnet_styles'
                                ? t('شخصية ستايلات يوتيوب', 'YouTube Style Actor')
                                : t('توجيه الشخصية', 'Stickman Actor')}
                </div>
                <button
                  onClick={() => setSelectedActorId(null)}
                  className="text-[11px] text-blue-600 hover:underline"
                >
                  {t('إعدادات المشهد', 'Scene')}
                </button>
              </div>

              <label className="block space-y-1">
                <span className="text-[11px] font-semibold text-slate-500">{t('الاسم', 'Name')}</span>
                <input
                  value={selectedActor.name}
                  onChange={(e) => updateSelectedActor({ name: e.target.value }, false)}
                  className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </label>

              {/* Auto-Match Emotion & Action to Scene Text */}
              <button
                type="button"
                onClick={() => {
                  const sceneText = `${activeScene.title || ''} ${activeScene.notes || ''} ${activeScene.layers.filter((l) => l.kind === 'subtitle_bar' || l.kind === 'kinetic_title' || l.kind === 'speech_bubble').map((l) => l.title).join(' ')}`;
                  const matchedMood = inferMoodFromText(sceneText, 'neutral');
                  const actorIdx = activeScene.actors.findIndex((a) => a.id === selectedActor.id);
                  const matchedAction = inferActionFromText(sceneText, {
                    isSpeaker: selectedActor.speaking,
                    isSecondActor: activeScene.actors.length > 1 && actorIdx > 0,
                    mood: matchedMood,
                    setting: activeScene.setting,
                  });
                  updateSelectedActor({ mood: matchedMood, action: matchedAction });
                  flashStatus(t('تم ضبط المشاعر والحركة تلقائياً حسب نص المشهد', 'Matched emotion & pose to scene story'));
                }}
                className="w-full py-1.5 px-2.5 rounded-lg border border-blue-200 dark:border-blue-800/70 bg-blue-50/70 dark:bg-blue-950/30 hover:bg-blue-100 dark:hover:bg-blue-900/40 text-[11px] font-semibold text-blue-700 dark:text-blue-300 transition-colors"
              >
                {t('ضبط المشاعر والحركة تلقائياً حسب القصة', 'Auto-match emotion & pose to scene')}
              </button>

              {/* Action Preset Grid with Story Category Filter */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-[11px] font-semibold text-slate-500">
                    {t(`الحركة / الوضعية (${ACTION_PRESETS.length})`, `Action / Pose (${ACTION_PRESETS.length})`)}
                  </div>
                </div>
                <div className="flex flex-wrap gap-1">
                  {ACTION_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActionCategory(cat.id)}
                      className={`px-2 py-0.5 text-[10px] font-semibold rounded border transition-colors ${
                        actionCategory === cat.id
                          ? 'border-slate-900 dark:border-slate-100 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {t(cat.labelAr, cat.labelEn)}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-1 max-h-44 overflow-y-auto pr-0.5">
                  {ACTION_PRESETS.filter((act) => actionCategory === 'all' || act.category === actionCategory).map((act) => (
                    <button
                      key={act.id}
                      type="button"
                      onClick={() => updateSelectedActor({ action: act.id })}
                      className={`py-1.5 px-1 text-[10px] font-semibold rounded-md border transition-colors truncate ${
                        selectedActor.action === act.id
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : 'border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {t(act.labelAr, act.labelEn)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mood & Prop */}
              <div className="grid grid-cols-2 gap-2">
                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-slate-500">{t(`المشاعر وتعابير الوجه (${MOOD_OPTIONS.length})`, `Emotion (${MOOD_OPTIONS.length})`)}</span>
                  <select
                    value={selectedActor.mood}
                    onChange={(e) => updateSelectedActor({ mood: e.target.value as StickmanActor['mood'] })}
                    className="w-full px-2 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    {MOOD_OPTIONS.map((m) => (
                      <option key={m.id} value={m.id}>
                        {t(m.labelAr, m.labelEn)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-slate-500">{t('الأداة / الإكسسوار', 'Prop')}</span>
                  <select
                    value={selectedActor.prop}
                    onChange={(e) => updateSelectedActor({ prop: e.target.value as StickmanActor['prop'] })}
                    className="w-full px-2 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    {PROP_OPTIONS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {t(p.labelAr, p.labelEn)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* Cultural Outfit Selector */}
              <div className="space-y-1.5">
                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-slate-500">
                    {t('الزي الثقافي / الملابس', 'Cultural Outfit')}
                  </span>
                  <select
                    value={selectedActor.outfit || 'none'}
                    onChange={(e) => updateSelectedActor({ outfit: e.target.value as StickmanOutfitId })}
                    className="w-full px-2 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    {OUTFIT_OPTIONS.map((o) => (
                      <option key={o.id} value={o.id}>
                        {t(o.labelAr, o.labelEn)}
                      </option>
                    ))}
                  </select>
                </label>
                {selectedActor.characterId && (
                  <button
                    type="button"
                    onClick={() => {
                      const chosenOutfit = selectedActor.outfit || 'none';
                      const charId = selectedActor.characterId;
                      updateProject((prev) => ({
                        ...prev,
                        cast: (prev.cast || []).map((c) => (c.id === charId ? { ...c, outfit: chosenOutfit } : c)),
                        scenes: prev.scenes.map((sc) => ({
                          ...sc,
                          actors: sc.actors.map((a) => (a.characterId === charId ? { ...a, outfit: chosenOutfit } : a)),
                        })),
                      }));
                      flashStatus(t('تم تثبيت هذا الزي للشخصية في جميع المشاهد!', 'Locked outfit for this character across all scenes!'));
                    }}
                    className="w-full py-1 px-2 rounded-md border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-[10px] font-semibold text-slate-600 dark:text-slate-300"
                  >
                    {t('تثبيت هذا الزي للشخصية في كل المشاهد', 'Apply outfit to this character in all scenes')}
                  </button>
                )}
              </div>

              {/* Character 2D Look Customization (Pixar 2D & Ghibli 2D) */}
              {studioMode !== 'stickman' && (() => {
                const resolvedLook = resolveCharacterLook(selectedActor, studioMode);
                return (
                  <div className="space-y-2 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-slate-700 dark:text-slate-200">
                        {t('تصميم الشخصية (شعر وبشرة وألوان)', '2D Character Look')}
                      </span>
                    </div>

                    <label className="block space-y-1">
                      <span className="text-[10px] font-semibold text-slate-500">{t('تسريحة الشعر', 'Hair Style')}</span>
                      <select
                        value={resolvedLook.hairStyle}
                        onChange={(e) => updateSelectedActor({ hairStyle: e.target.value as CharacterHairStyle })}
                        className="w-full px-2 py-1 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                      >
                        {HAIR_STYLE_OPTIONS.map((h) => (
                          <option key={h.id} value={h.id}>
                            {t(h.labelAr, h.labelEn)}
                          </option>
                        ))}
                      </select>
                    </label>

                    <div className="space-y-1">
                      <div className="text-[10px] font-semibold text-slate-500">{t('لون الشعر', 'Hair Color')}</div>
                      <div className="flex items-center gap-1 flex-wrap">
                        {HAIR_COLOR_SWATCHES.map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => updateSelectedActor({ hairColor: c })}
                            className={`w-4 h-4 rounded-full border ${
                              resolvedLook.hairColor === c ? 'ring-2 ring-blue-600 scale-110' : 'border-slate-300 dark:border-slate-600'
                            }`}
                            style={{ backgroundColor: c }}
                          />
                        ))}
                        <input
                          type="color"
                          value={resolvedLook.hairColor}
                          onChange={(e) => updateSelectedActor({ hairColor: e.target.value }, false)}
                          className="w-5 h-5 rounded cursor-pointer border-0 bg-transparent"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="text-[10px] font-semibold text-slate-500">{t('لون البشرة', 'Skin Tone')}</div>
                      <div className="flex items-center gap-1 flex-wrap">
                        {SKIN_TONE_SWATCHES.map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => updateSelectedActor({ skinTone: c })}
                            className={`w-4 h-4 rounded-full border ${
                              resolvedLook.skinTone === c ? 'ring-2 ring-blue-600 scale-110' : 'border-slate-300 dark:border-slate-600'
                            }`}
                            style={{ backgroundColor: c }}
                          />
                        ))}
                        <input
                          type="color"
                          value={resolvedLook.skinTone}
                          onChange={(e) => updateSelectedActor({ skinTone: e.target.value }, false)}
                          className="w-5 h-5 rounded cursor-pointer border-0 bg-transparent"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-1.5 text-[10px]">
                      <label className="flex flex-col items-center gap-0.5 p-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                        <span className="font-semibold text-slate-500">{t('القميص', 'Top')}</span>
                        <input
                          type="color"
                          value={resolvedLook.topColor}
                          onChange={(e) => updateSelectedActor({ topColor: e.target.value }, false)}
                          className="w-6 h-5 rounded cursor-pointer border-0 bg-transparent"
                        />
                      </label>
                      <label className="flex flex-col items-center gap-0.5 p-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                        <span className="font-semibold text-slate-500">{t('السروال', 'Pants')}</span>
                        <input
                          type="color"
                          value={resolvedLook.bottomColor}
                          onChange={(e) => updateSelectedActor({ bottomColor: e.target.value }, false)}
                          className="w-6 h-5 rounded cursor-pointer border-0 bg-transparent"
                        />
                      </label>
                      <label className="flex flex-col items-center gap-0.5 p-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                        <span className="font-semibold text-slate-500">{t('العيون', 'Eyes')}</span>
                        <div className="flex items-center gap-0.5">
                          {EYE_COLOR_SWATCHES.slice(0, 3).map((ec) => (
                            <button
                              key={ec}
                              type="button"
                              onClick={() => updateSelectedActor({ eyeColor: ec })}
                              className={`w-3 h-3 rounded-full border ${
                                resolvedLook.eyeColor === ec ? 'ring-1 ring-blue-600' : 'border-slate-300 dark:border-slate-600'
                              }`}
                              style={{ backgroundColor: ec }}
                            />
                          ))}
                        </div>
                      </label>
                    </div>

                    {selectedActor.characterId && (
                      <button
                        type="button"
                        onClick={() => {
                          const charId = selectedActor.characterId;
                          updateProject((prev) => ({
                            ...prev,
                            cast: (prev.cast || []).map((c) =>
                              c.id === charId
                                ? {
                                    ...c,
                                    hairStyle: resolvedLook.hairStyle,
                                    hairColor: resolvedLook.hairColor,
                                    skinTone: resolvedLook.skinTone,
                                    eyeColor: resolvedLook.eyeColor,
                                    topColor: resolvedLook.topColor,
                                    bottomColor: resolvedLook.bottomColor,
                                  }
                                : c
                            ),
                            scenes: prev.scenes.map((sc) => ({
                              ...sc,
                              actors: sc.actors.map((a) =>
                                a.characterId === charId
                                  ? {
                                      ...a,
                                      hairStyle: resolvedLook.hairStyle,
                                      hairColor: resolvedLook.hairColor,
                                      skinTone: resolvedLook.skinTone,
                                      eyeColor: resolvedLook.eyeColor,
                                      topColor: resolvedLook.topColor,
                                      bottomColor: resolvedLook.bottomColor,
                                    }
                                  : a
                              ),
                            })),
                          }));
                          flashStatus(t('تم تثبيت مظهر الشخصية في كل المشاهد!', 'Locked character look across all scenes!'));
                        }}
                        className="w-full py-1 px-2 rounded-md border border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 text-[10px] font-semibold text-slate-600 dark:text-slate-300"
                      >
                        {t('تثبيت المظهر للشخصية في كل المشاهد', 'Lock look across all scenes')}
                      </button>
                    )}
                  </div>
                );
              })()}

              {/* Toggle Chips */}
              <div className="grid grid-cols-2 gap-1.5 text-[11px] font-semibold">
                <button
                  onClick={() => updateSelectedActor({ speaking: !selectedActor.speaking })}
                  className={`py-1.5 px-2 rounded-md border ${
                    selectedActor.speaking ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300' : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {t('تحريك الشفاه', 'Lip Sync')}
                </button>
                <button
                  onClick={() => updateSelectedActor({ flipX: !selectedActor.flipX })}
                  className={`py-1.5 px-2 rounded-md border ${
                    selectedActor.flipX ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300' : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {t('عكس الاتجاه', 'Flip X')}
                </button>
                <button
                  onClick={() => updateSelectedActor({ showShadow: !selectedActor.showShadow })}
                  className={`py-1.5 px-2 rounded-md border ${
                    selectedActor.showShadow ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300' : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {t('ظل أرضي', 'Shadow')}
                </button>
                <button
                  onClick={() => updateSelectedActor({ showLabel: !selectedActor.showLabel })}
                  className={`py-1.5 px-2 rounded-md border ${
                    selectedActor.showLabel ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300' : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {t('إظهار الاسم', 'Show Name')}
                </button>
              </div>

              {/* Scale, Stroke, Speed, Entrance */}
              <div className="space-y-2">
                <label className="block">
                  <div className="flex justify-between text-[11px] font-semibold text-slate-500">
                    <span>{t('الحجم', 'Scale')}</span>
                    <span className="tabular-nums">{selectedActor.scale.toFixed(2)}×</span>
                  </div>
                  <input
                    type="range"
                    min={0.4}
                    max={2.4}
                    step={0.05}
                    value={selectedActor.scale}
                    onChange={(e) => updateSelectedActor({ scale: Number(e.target.value) }, false)}
                    className="w-full accent-blue-600"
                  />
                </label>
                <label className="block">
                  <div className="flex justify-between text-[11px] font-semibold text-slate-500">
                    <span>{t('سُمك الخط', 'Stroke')}</span>
                    <span className="tabular-nums">{selectedActor.strokeWidth.toFixed(1)}px</span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={14}
                    step={0.5}
                    value={selectedActor.strokeWidth}
                    onChange={(e) => updateSelectedActor({ strokeWidth: Number(e.target.value) }, false)}
                    className="w-full accent-blue-600"
                  />
                </label>
                <label className="block">
                  <div className="flex justify-between text-[11px] font-semibold text-slate-500">
                    <span>{t('سرعة الحركة', 'Action Speed')}</span>
                    <span className="tabular-nums">{selectedActor.speed.toFixed(1)}×</span>
                  </div>
                  <input
                    type="range"
                    min={0.4}
                    max={2.5}
                    step={0.1}
                    value={selectedActor.speed}
                    onChange={(e) => updateSelectedActor({ speed: Number(e.target.value) }, false)}
                    className="w-full accent-blue-600"
                  />
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <label className="block space-y-1">
                    <span className="text-[11px] font-semibold text-slate-500">{t('دخول الشخصية', 'Entrance')}</span>
                    <select
                      value={selectedActor.enterAnim}
                      onChange={(e) => updateSelectedActor({ enterAnim: e.target.value as ActorEnterAnim })}
                      className="w-full px-2 py-1 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    >
                      <option value="none">{t('فوري', 'Instant')}</option>
                      <option value="pop">{t('بروز Pop', 'Pop')}</option>
                      <option value="fade">{t('تلاشي', 'Fade')}</option>
                      <option value="slide_left">{t('من اليسار', 'Slide Left')}</option>
                      <option value="slide_right">{t('من اليمين', 'Slide Right')}</option>
                      <option value="drop">{t('سقوط مرن', 'Drop')}</option>
                      <option value="draw_on">{t('رسم حي', 'Draw-On')}</option>
                    </select>
                  </label>
                  <label className="block space-y-1">
                    <span className="text-[11px] font-semibold text-slate-500">{t('تأخير الدخول (ث)', 'Delay (s)')}</span>
                    <input
                      type="number"
                      min={0}
                      max={10}
                      step={0.1}
                      value={selectedActor.enterDelay}
                      onChange={(e) => updateSelectedActor({ enterDelay: Math.max(0, Number(e.target.value)) })}
                      className="w-full px-2 py-1 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 tabular-nums"
                    />
                  </label>
                </div>
              </div>

              {/* Colors */}
              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold text-slate-500">{t('لون الخط', 'Stroke Color')}</div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {QUICK_COLORS.map((c) => (
                    <button
                      key={c}
                      onClick={() => updateSelectedActor({ strokeColor: c })}
                      className={`w-5 h-5 rounded-full border ${
                        selectedActor.strokeColor === c ? 'ring-2 ring-blue-600 scale-110' : 'border-slate-300 dark:border-slate-600'
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                  <input
                    type="color"
                    value={selectedActor.strokeColor}
                    onChange={(e) => updateSelectedActor({ strokeColor: e.target.value }, false)}
                    className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent"
                  />
                </div>
                <div className="text-[11px] font-semibold text-slate-500 pt-1">{t('لون الإكسسوار / التمييز', 'Accent Color')}</div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {QUICK_COLORS.map((c) => (
                    <button
                      key={c}
                      onClick={() => updateSelectedActor({ accentColor: c })}
                      className={`w-5 h-5 rounded-full border ${
                        selectedActor.accentColor === c ? 'ring-2 ring-blue-600 scale-110' : 'border-slate-300 dark:border-slate-600'
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                  <input
                    type="color"
                    value={selectedActor.accentColor}
                    onChange={(e) => updateSelectedActor({ accentColor: e.target.value }, false)}
                    className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent"
                  />
                </div>
              </div>

              {/* Collapsible Manual Joint Sliders */}
              <div className="border-t border-slate-200 dark:border-slate-800 pt-2">
                <button
                  onClick={() => setShowJoints((v) => !v)}
                  className="w-full flex items-center justify-between text-xs font-bold py-1"
                >
                  <span>{t('تحكم يدوي بالمفاصل', 'Manual Joint Rig')}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${showJoints ? 'rotate-180' : ''}`} />
                </button>
                {showJoints && (
                  <div className="space-y-1.5 pt-2">
                    <button
                      onClick={() => updateSelectedActor({ joints: {} })}
                      className="text-[11px] text-blue-600 flex items-center gap-1 mb-1"
                    >
                      <RotateCcw className="w-3 h-3" />
                      {t('إعادة ضبط المفاصل', 'Reset Joints')}
                    </button>
                    {(
                      [
                        ['headTilt', t('ميل الرأس', 'Head Tilt'), -60, 60],
                        ['torsoLean', t('انحناء الجذع', 'Torso Lean'), -55, 55],
                        ['lShoulder', t('الكتف الأيسر', 'L Shoulder'), -160, 160],
                        ['lElbow', t('الكوع الأيسر', 'L Elbow'), -160, 160],
                        ['rShoulder', t('الكتف الأيمن', 'R Shoulder'), -160, 160],
                        ['rElbow', t('الكوع الأيمن', 'R Elbow'), -160, 160],
                        ['lHip', t('الورك الأيسر', 'L Hip'), -110, 110],
                        ['rHip', t('الورك الأيمن', 'R Hip'), -110, 110],
                      ] as const
                    ).map(([key, label, min, max]) => (
                      <label key={key} className="block">
                        <div className="flex justify-between text-[10px] text-slate-500">
                          <span>{label}</span>
                          <span className="tabular-nums">{selectedActor.joints?.[key] ?? 0}°</span>
                        </div>
                        <input
                          type="range"
                          min={min}
                          max={max}
                          step={2}
                          value={selectedActor.joints?.[key] ?? 0}
                          onChange={(e) => updateSelectedActorJoint(key, Number(e.target.value))}
                          className="w-full accent-blue-600"
                        />
                      </label>
                    ))}
                  </div>
                )}
              </div>
            </>
          ) : selectedObject ? (
            <>
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <div className="text-xs font-bold">
                  {t('تخصيص العنصر', 'Stage Object')}:{' '}
                  {STAGE_OBJECT_CATALOG.find((m) => m.kind === selectedObject.kind)?.[isRtl ? 'labelAr' : 'labelEn'] || selectedObject.kind}
                </div>
                <button
                  onClick={() => setSelectedObjectId(null)}
                  className="text-[11px] text-blue-600 hover:underline"
                >
                  {t('إعدادات المشهد', 'Scene')}
                </button>
              </div>

              <label className="block space-y-1">
                <span className="text-[11px] font-semibold text-slate-500 flex justify-between">
                  <span>{t('الحجم', 'Scale')}</span>
                  <span className="tabular-nums">{selectedObject.scale.toFixed(2)}×</span>
                </span>
                <input
                  type="range"
                  min={0.35}
                  max={2.4}
                  step={0.05}
                  value={selectedObject.scale}
                  onChange={(e) =>
                    updateActiveScene(
                      (s) => ({
                        ...s,
                        stageObjects: (s.stageObjects || []).map((o) =>
                          o.id === selectedObject.id ? { ...o, scale: Number(e.target.value) } : o
                        ),
                      }),
                      false
                    )
                  }
                  className="w-full accent-blue-600"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-[11px] font-semibold text-slate-500 flex justify-between">
                  <span>{t('الدوران', 'Rotation')}</span>
                  <span className="tabular-nums">{Math.round(selectedObject.rotation || 0)}°</span>
                </span>
                <input
                  type="range"
                  min={-45}
                  max={45}
                  step={1}
                  value={selectedObject.rotation || 0}
                  onChange={(e) =>
                    updateActiveScene(
                      (s) => ({
                        ...s,
                        stageObjects: (s.stageObjects || []).map((o) =>
                          o.id === selectedObject.id ? { ...o, rotation: Number(e.target.value) } : o
                        ),
                      }),
                      false
                    )
                  }
                  className="w-full accent-blue-600"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-[11px] font-semibold text-slate-500 flex justify-between">
                  <span>{t('الشفافية', 'Opacity')}</span>
                  <span className="tabular-nums">{Math.round((selectedObject.opacity ?? 0.95) * 100)}%</span>
                </span>
                <input
                  type="range"
                  min={0.2}
                  max={1}
                  step={0.05}
                  value={selectedObject.opacity ?? 0.95}
                  onChange={(e) =>
                    updateActiveScene(
                      (s) => ({
                        ...s,
                        stageObjects: (s.stageObjects || []).map((o) =>
                          o.id === selectedObject.id ? { ...o, opacity: Number(e.target.value) } : o
                        ),
                      }),
                      false
                    )
                  }
                  className="w-full accent-blue-600"
                />
              </label>

              <div className="grid grid-cols-2 gap-2">
                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-slate-500">{t('الحركة', 'Animation')}</span>
                  <select
                    value={selectedObject.anim || 'none'}
                    onChange={(e) =>
                      updateActiveScene((s) => ({
                        ...s,
                        stageObjects: (s.stageObjects || []).map((o) =>
                          o.id === selectedObject.id ? { ...o, anim: e.target.value as StageObjectAnim } : o
                        ),
                      }))
                    }
                    className="w-full px-2 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    <option value="none">{t('ثابت', 'None')}</option>
                    <option value="sway">{t('تمايل ناعم', 'Sway')}</option>
                    <option value="float">{t('طفو', 'Float')}</option>
                    <option value="bob">{t('ارتداد خفيف', 'Bob')}</option>
                    <option value="pulse">{t('نبض', 'Pulse')}</option>
                    <option value="spin">{t('دوران مستمر', 'Spin')}</option>
                    <option value="drive">{t('سير / قيادة (للمركبات)', 'Drive / Cruise')}</option>
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-slate-500">{t('الترتيب', 'Layer Order')}</span>
                  <select
                    value={selectedObject.layerOrder || 'back'}
                    onChange={(e) =>
                      updateActiveScene((s) => ({
                        ...s,
                        stageObjects: (s.stageObjects || []).map((o) =>
                          o.id === selectedObject.id ? { ...o, layerOrder: e.target.value as 'back' | 'front' } : o
                        ),
                      }))
                    }
                    className="w-full px-2 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    <option value="back">{t('خلف الشخصيات', 'Behind Cast')}</option>
                    <option value="front">{t('أمام الشخصيات', 'In Front')}</option>
                  </select>
                </label>
              </div>

              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold text-slate-500">{t('لون التمييز', 'Accent Color')}</div>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_COLORS.map((hex) => (
                    <button
                      key={hex}
                      onClick={() =>
                        updateActiveScene((s) => ({
                          ...s,
                          stageObjects: (s.stageObjects || []).map((o) =>
                            o.id === selectedObject.id ? { ...o, accentColor: hex } : o
                          ),
                        }))
                      }
                      className={`w-6 h-6 rounded-md border ${selectedObject.accentColor === hex ? 'border-blue-600 ring-2 ring-blue-300' : 'border-slate-300 dark:border-slate-600'}`}
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <button
                  onClick={() =>
                    updateActiveScene((s) => ({
                      ...s,
                      stageObjects: (s.stageObjects || []).map((o) =>
                        o.id === selectedObject.id ? { ...o, flipX: !o.flipX } : o
                      ),
                    }))
                  }
                  className="py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  {t('عكس الاتجاه', 'Flip Horizontal')}
                </button>
                <button
                  onClick={() => {
                    updateActiveScene((s) => ({
                      ...s,
                      stageObjects: (s.stageObjects || []).filter((o) => o.id !== selectedObject.id),
                    }));
                    setSelectedObjectId(null);
                  }}
                  className="py-1.5 rounded-lg bg-red-50 dark:bg-red-950/40 text-red-600 border border-red-200 dark:border-red-900 text-xs font-semibold"
                >
                  {t('حذف العنصر', 'Delete')}
                </button>
              </div>
            </>
          ) : selectedLayer ? (
            <>
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <div className="text-xs font-bold">{t('تخصيص موشن غرافيك', 'Motion Layer')}</div>
                <button
                  onClick={() => setSelectedLayerId(null)}
                  className="text-[11px] text-blue-600 hover:underline"
                >
                  {t('إعدادات المشهد', 'Scene')}
                </button>
              </div>

              {selectedLayer.kind !== 'particles' && selectedLayer.kind !== 'speed_lines' && (
                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-slate-500">{t('النص الرئيسي', 'Title Text')}</span>
                  <input
                    value={selectedLayer.title}
                    onChange={(e) => updateSelectedLayer({ title: e.target.value }, false)}
                    className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  />
                </label>
              )}

              {(selectedLayer.kind === 'kinetic_title' ||
                selectedLayer.kind === 'lower_third' ||
                selectedLayer.kind === 'floating_card' ||
                selectedLayer.kind === 'opus_terminal_code' ||
                selectedLayer.kind === 'opus_architecture_flow' ||
                selectedLayer.kind === 'opus_math_curve' ||
                selectedLayer.kind === 'opus_metric_hero') && (
                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-slate-500">{t('النص الفرعي', 'Subtitle')}</span>
                  <input
                    value={selectedLayer.subtitle || ''}
                    onChange={(e) => updateSelectedLayer({ subtitle: e.target.value }, false)}
                    className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  />
                </label>
              )}

              {(selectedLayer.kind === 'check_list' ||
                selectedLayer.kind === 'opus_terminal_code' ||
                selectedLayer.kind === 'opus_architecture_flow' ||
                selectedLayer.kind === 'opus_chart_bars' ||
                selectedLayer.kind === 'opus_bento_cards' ||
                selectedLayer.kind === 'opus_timeline_steps' ||
                selectedLayer.kind === 'opus_comparison_split') && (
                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-slate-500">{t('العناصر / الأسطر (سطر لكل عنصر)', 'Items / Lines (one per line)')}</span>
                  <textarea
                    rows={4}
                    value={(selectedLayer.items || []).join('\n')}
                    onChange={(e) => updateSelectedLayer({ items: e.target.value.split('\n') }, false)}
                    className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  />
                </label>
              )}

              {(selectedLayer.kind === 'stat_counter' || selectedLayer.kind === 'opus_metric_hero') && (
                <div className="grid grid-cols-2 gap-2">
                  <label className="block space-y-1">
                    <span className="text-[11px] font-semibold text-slate-500">{t('الرقم المستهدف', 'Value')}</span>
                    <input
                      type="number"
                      value={selectedLayer.numericValue ?? (selectedLayer.kind === 'opus_metric_hero' ? 10 : 94)}
                      onChange={(e) => updateSelectedLayer({ numericValue: Number(e.target.value) })}
                      className="w-full px-2 py-1 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 tabular-nums"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-[11px] font-semibold text-slate-500">{t('اللاحقة', 'Suffix')}</span>
                    <input
                      value={selectedLayer.numericSuffix ?? (selectedLayer.kind === 'opus_metric_hero' ? 'x' : '%')}
                      onChange={(e) => updateSelectedLayer({ numericSuffix: e.target.value }, false)}
                      className="w-full px-2 py-1 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    />
                  </label>
                </div>
              )}

              {selectedLayer.kind === 'progress_ring' && (
                <label className="block">
                  <div className="flex justify-between text-[11px] font-semibold text-slate-500">
                    <span>{t('النسبة المئوية', 'Percentage')}</span>
                    <span className="tabular-nums">{selectedLayer.percent ?? 82}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={selectedLayer.percent ?? 82}
                    onChange={(e) => updateSelectedLayer({ percent: Number(e.target.value) }, false)}
                    className="w-full accent-blue-600"
                  />
                </label>
              )}

              {selectedLayer.kind === 'particles' && (
                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-slate-500">{t('نوع الجزيئات', 'Particle Style')}</span>
                  <select
                    value={selectedLayer.particleStyle || 'confetti'}
                    onChange={(e) => updateSelectedLayer({ particleStyle: e.target.value as ParticleStyle })}
                    className="w-full px-2 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    <option value="confetti">{t('احتفال Confetti', 'Confetti')}</option>
                    <option value="sparks">{t('شرار Sparks', 'Sparks')}</option>
                    <option value="snow">{t('ثلوج Snow', 'Snow')}</option>
                    <option value="dust">{t('غبار مضيء Dust', 'Dust')}</option>
                    <option value="bokeh">{t('بوكيه سينمائي Bokeh', 'Bokeh')}</option>
                    <option value="leaves">{t('أوراق شجر متساقطة', 'Falling Leaves')}</option>
                    <option value="hearts">{t('قلوب متصاعدة', 'Floating Hearts')}</option>
                    <option value="bubbles">{t('فقاعات مضيئة', 'Bubbles')}</option>
                  </select>
                </label>
              )}

              <label className="block space-y-1">
                <span className="text-[11px] font-semibold text-slate-500">{t('حركة الدخول', 'Enter Animation')}</span>
                <select
                  value={selectedLayer.enterAnim}
                  onChange={(e) => updateSelectedLayer({ enterAnim: e.target.value as MotionEnterAnim })}
                  className="w-full px-2 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option value="pop">{t('بروز Pop', 'Pop')}</option>
                  <option value="bounce">{t('ارتداد Bounce', 'Bounce')}</option>
                  <option value="slide_up">{t('انزلاق لأعلى', 'Slide Up')}</option>
                  <option value="slide_side">{t('انزلاق جانبي', 'Slide Side')}</option>
                  <option value="typewriter">{t('آلة كاتبة', 'Typewriter')}</option>
                  <option value="draw_on">{t('رسم خطي', 'Draw On')}</option>
                  <option value="fade">{t('تلاشي Fade', 'Fade')}</option>
                </select>
              </label>

              <div className="grid grid-cols-2 gap-2">
                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-slate-500">{t('بداية (ث)', 'Start (s)')}</span>
                  <input
                    type="number"
                    min={0}
                    max={activeScene.durationSec}
                    step={0.1}
                    value={selectedLayer.startTime}
                    onChange={(e) => updateSelectedLayer({ startTime: Math.max(0, Number(e.target.value)) })}
                    className="w-full px-2 py-1 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 tabular-nums"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-slate-500">{t('نهاية (ث)', 'End (s)')}</span>
                  <input
                    type="number"
                    min={0.2}
                    max={activeScene.durationSec}
                    step={0.1}
                    value={selectedLayer.endTime}
                    onChange={(e) => updateSelectedLayer({ endTime: Math.min(activeScene.durationSec, Math.max(0.3, Number(e.target.value))) })}
                    className="w-full px-2 py-1 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 tabular-nums"
                  />
                </label>
              </div>

              <label className="block">
                <div className="flex justify-between text-[11px] font-semibold text-slate-500">
                  <span>{t('الحجم', 'Scale')}</span>
                  <span className="tabular-nums">{selectedLayer.scale.toFixed(2)}×</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={2}
                  step={0.05}
                  value={selectedLayer.scale}
                  onChange={(e) => updateSelectedLayer({ scale: Number(e.target.value) }, false)}
                  className="w-full accent-blue-600"
                />
              </label>

              <label className="block">
                <div className="flex justify-between text-[11px] font-semibold text-slate-500">
                  <span>{t('حجم الخط', 'Font Size')}</span>
                  <span className="tabular-nums">{selectedLayer.fontSize}px</span>
                </div>
                <input
                  type="range"
                  min={14}
                  max={68}
                  step={1}
                  value={selectedLayer.fontSize}
                  onChange={(e) => updateSelectedLayer({ fontSize: Number(e.target.value) }, false)}
                  className="w-full accent-blue-600"
                />
              </label>

              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold text-slate-500">{t('اللون الأساسي / التمييز', 'Color / Accent')}</div>
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-1.5 text-xs">
                    <input
                      type="color"
                      value={selectedLayer.color}
                      onChange={(e) => updateSelectedLayer({ color: e.target.value }, false)}
                      className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent"
                    />
                    {t('النص', 'Text')}
                  </label>
                  <label className="flex items-center gap-1.5 text-xs">
                    <input
                      type="color"
                      value={selectedLayer.accentColor}
                      onChange={(e) => updateSelectedLayer({ accentColor: e.target.value }, false)}
                      className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent"
                    />
                    {t('التمييز', 'Accent')}
                  </label>
                </div>
              </div>

              {/* Depth Layering & Multi-Tier Shadow Separation */}
              <div className="border-t border-slate-200 dark:border-slate-800 pt-2.5 space-y-2">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                  <Layers className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>{t('ترتيب الطبقة والظل (Depth)', 'Z-Layer & Cast Shadow')}</span>
                </div>
                <div className="grid grid-cols-4 gap-1">
                  {([
                    { tier: 0, ar: 'خلفية', en: 'BG 0' },
                    { tier: 1, ar: 'أساس', en: 'Base 1' },
                    { tier: 2, ar: 'عائم', en: 'Mid 2' },
                    { tier: 3, ar: 'أمامي', en: 'Top 3' },
                  ] as const).map(({ tier, ar, en }) => {
                    const currentTier = selectedLayer.zLayer ?? getDefaultZLayerForKind(selectedLayer.kind);
                    const active = currentTier === tier;
                    return (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => updateSelectedLayer({ zLayer: tier })}
                        className={`py-1 px-1 rounded-md border text-[10px] font-bold whitespace-nowrap shrink-0 ${
                          active
                            ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300'
                            : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        {t(ar, en)}
                      </button>
                    );
                  })}
                </div>
                <label className="block">
                  <div className="flex justify-between text-[11px] font-semibold text-slate-500">
                    <span>{t('عمق الظل وفصل الطبقات', 'Shadow Depth')}</span>
                    <span className="tabular-nums">{Math.round((selectedLayer.shadowDepth ?? 0.78) * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={selectedLayer.shadowDepth ?? 0.78}
                    onChange={(e) => updateSelectedLayer({ shadowDepth: Number(e.target.value) }, false)}
                    className="w-full accent-blue-600"
                  />
                </label>
              </div>

              <button
                onClick={() => deleteLayer(selectedLayer.id)}
                className="w-full py-1.5 rounded-lg border border-red-200 dark:border-red-900/60 text-red-600 text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                {t('حذف العنصر', 'Delete Layer')}
              </button>
            </>
          ) : (
            <>
              <div className="border-b border-slate-200 dark:border-slate-800 pb-2 text-xs font-bold">
                {t('إعدادات المشهد والكاميرا', 'Scene & Camera')}
              </div>

              <label className="block space-y-1">
                <span className="text-[11px] font-semibold text-slate-500">{t('عنوان المشهد', 'Scene Title')}</span>
                <input
                  value={activeScene.title}
                  onChange={(e) => updateActiveScene((s) => ({ ...s, title: e.target.value }), false)}
                  className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </label>

              <label className="block">
                <div className="flex justify-between text-[11px] font-semibold text-slate-500">
                  <span>{t('مدة المشهد', 'Duration')}</span>
                  <span className="tabular-nums">{activeScene.durationSec.toFixed(1)}s</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={12}
                  step={0.5}
                  value={activeScene.durationSec}
                  onChange={(e) => {
                    const nextDur = Number(e.target.value);
                    updateActiveScene((s) => ({
                      ...s,
                      durationSec: nextDur,
                      layers: s.layers.map((l) => ({ ...l, endTime: Math.min(nextDur, Math.max(l.startTime + 0.5, l.endTime)) })),
                    }), false);
                  }}
                  className="w-full accent-blue-600"
                />
              </label>

              {studioMode === 'journalist' && (
                <div className="space-y-1.5 p-2 rounded-lg bg-red-50/70 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50">
                  <div className="text-[11px] font-bold text-red-700 dark:text-red-300">
                    {t('قوالب ستوديو الصحفي (5 وضعيات)', 'Journalist Broadcast Formats')}
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    {JOURNALIST_FORMAT_OPTIONS.map((fmt, fmtIdx) => {
                      const activeFmt = (project.journalistFormat || 'news_bulletin') === fmt.id;
                      return (
                        <button
                          key={fmt.id}
                          type="button"
                          onClick={() => {
                            const templates = getTemplatesForStudioMode('journalist');
                            const matched = templates[fmtIdx] || templates[0];
                            if (matched) {
                              const next = matched.build();
                              updateProject(() => ({ ...next, journalistFormat: fmt.id as JournalistFormatId }));
                              setActiveSceneId(next.scenes[0]?.id || '');
                              setSelectedActorId(next.scenes[0]?.actors[0]?.id || null);
                              setPlayheadSec(1);
                              flashStatus(t(`تم تحميل: ${fmt.labelAr}`, `Loaded: ${fmt.labelEn}`));
                            }
                          }}
                          className={`px-2 py-1 rounded border text-[10px] font-bold text-start transition-colors ${
                            activeFmt
                              ? 'border-red-600 bg-red-600 text-white'
                              : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-red-400'
                          }`}
                        >
                          {t(fmt.labelAr, fmt.labelEn)}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {studioMode === 'sonnet_styles' && (
                <div className="space-y-1.5 p-2 rounded-lg bg-sky-50/70 dark:bg-sky-950/20 border border-sky-200 dark:border-sky-900/50">
                  <div className="text-[11px] font-bold text-sky-800 dark:text-sky-200">
                    {t('ستايلات يوتيوب الخمسة (قالب جاهز لكل نمط)', '5 YouTube Animation Styles')}
                  </div>
                  <div className="grid grid-cols-1 gap-1">
                    {SONNET_STYLE_FORMAT_OPTIONS.map((fmt, fmtIdx) => {
                      const activeFmt = (project.sonnetStyleFormat || 'motion_collage') === fmt.id;
                      return (
                        <button
                          key={fmt.id}
                          type="button"
                          onClick={() => {
                            const templates = getTemplatesForStudioMode('sonnet_styles');
                            const matched = templates[fmtIdx] || templates[0];
                            if (matched) {
                              const next = matched.build();
                              updateProject(() => ({ ...next, sonnetStyleFormat: fmt.id as SonnetStyleFormatId }));
                              setActiveSceneId(next.scenes[0]?.id || '');
                              setSelectedActorId(next.scenes[0]?.actors[0]?.id || null);
                              setPlayheadSec(1);
                              flashStatus(t(`تم تحميل ستايل: ${fmt.labelAr}`, `Loaded style: ${fmt.labelEn}`));
                            }
                          }}
                          className={`px-2 py-1.5 rounded border text-[10px] font-bold text-start transition-colors ${
                            activeFmt
                              ? 'border-sky-600 bg-sky-600 text-white'
                              : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-sky-400'
                          }`}
                        >
                          <div>{t(fmt.labelAr, fmt.labelEn)}</div>
                          <div className={`text-[9px] font-normal mt-0.5 line-clamp-1 ${activeFmt ? 'text-sky-100' : 'text-slate-500 dark:text-slate-400'}`}>
                            {t(fmt.descAr, fmt.descEn)}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  <div className="pt-1.5 border-t border-sky-200/80 dark:border-sky-800/60 space-y-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        const cur = project.sonnetStyleFormat;
                        setSonnetLibraryStyle(
                          cur === 'motion_collage' || cur === 'doodle_sketch' || cur === 'motion_comics'
                            ? cur
                            : 'all'
                        );
                        setSonnetLibraryTab('scenarios');
                        setShowSonnetLibraryModal(true);
                      }}
                      className="w-full py-1.5 px-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      {t('فتح مكتبة السيناريوهات والعناصر (384)', 'Open Scenarios & Assets Library (384)')}
                    </button>
                    <div className="grid grid-cols-3 gap-1">
                      {([
                        { tab: 'scenarios' as SonnetLibraryTab, ar: 'سيناريوهات', en: 'Scenarios' },
                        { tab: 'scenes' as SonnetLibraryTab, ar: 'مشاهد', en: 'Scenes' },
                        { tab: 'backgrounds' as SonnetLibraryTab, ar: 'خلفيات', en: 'Backdrops' },
                        { tab: 'objects' as SonnetLibraryTab, ar: 'أشياء', en: 'Objects' },
                        { tab: 'characters' as SonnetLibraryTab, ar: 'شخصيات', en: 'Characters' },
                        { tab: 'icons' as SonnetLibraryTab, ar: 'أيقونات', en: 'Icons' },
                      ]).map((item) => (
                        <button
                          key={item.tab}
                          type="button"
                          onClick={() => {
                            const cur = project.sonnetStyleFormat;
                            setSonnetLibraryStyle(
                              cur === 'motion_collage' || cur === 'doodle_sketch' || cur === 'motion_comics'
                                ? cur
                                : 'all'
                            );
                            setSonnetLibraryTab(item.tab);
                            setShowSonnetLibraryModal(true);
                          }}
                          className="py-1 px-1.5 rounded border border-sky-200 dark:border-sky-800 bg-white dark:bg-slate-900 hover:border-sky-500 text-sky-800 dark:text-sky-200 text-[9px] font-bold text-center transition-colors"
                        >
                          {t(item.ar, item.en)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Scene Narration & Multi-Speaker Dialogue Script */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold text-slate-500">
                  {t('نص السرد الصوتي للمشهد', 'Scene Narration Script')}
                </span>
                <textarea
                  rows={2}
                  value={activeScene.notes || ''}
                  onChange={(e) => updateActiveScene((s) => ({ ...s, notes: e.target.value }), false)}
                  placeholder={t('اكتب ما يقال صوتياً في هذا المشهد...', 'Write narration text for this scene...')}
                  className="w-full px-2.5 py-1.5 text-[11px] rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 resize-y"
                />

                {(project.voiceSpeakerMode || 'single') !== 'single' && (
                  <div className="space-y-1.5 p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300">
                        {t('حوار المتحدثين بالمشهد', 'Scene Dialogue Turns')}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const roleList: SpeakerRoleKey[] =
                            project.voiceSpeakerMode === 'multi' ? ['A', 'B', 'C'] : ['A', 'B'];
                          const currTurns = activeScene.turns || [];
                          const nextRole = roleList[currTurns.length % roleList.length];
                          const spList = buildStudioDefaultSpeakers(
                            project.speakers,
                            project.voiceName || 'Kore',
                            isRtl
                          );
                          const spObj = spList.find((sp) => sp.role === nextRole) || spList[0];
                          const newTurn: SceneDialogueTurn = {
                            id: uid('turn'),
                            speakerRole: nextRole,
                            speakerName: spObj.name,
                            voice: spObj.voice,
                            text: '',
                          };
                          updateActiveScene((s) => ({ ...s, turns: [...(s.turns || []), newTurn] }));
                        }}
                        className="px-1.5 py-0.5 rounded bg-blue-600 text-white text-[10px] font-bold"
                      >
                        {t('+ سطر حوار', '+ Turn')}
                      </button>
                    </div>
                    {(activeScene.turns || []).map((turn, tIdx) => (
                      <div key={turn.id || tIdx} className="flex items-start gap-1">
                        <select
                          value={turn.speakerRole}
                          onChange={(e) => {
                            const role = e.target.value as SpeakerRoleKey;
                            const spList = buildStudioDefaultSpeakers(
                              project.speakers,
                              project.voiceName || 'Kore',
                              isRtl
                            );
                            const spObj = spList.find((sp) => sp.role === role);
                            updateActiveScene(
                              (s) => ({
                                ...s,
                                turns: (s.turns || []).map((it, idx) =>
                                  idx === tIdx
                                    ? {
                                        ...it,
                                        speakerRole: role,
                                        speakerName: spObj?.name || role,
                                        voice: spObj?.voice || it.voice,
                                      }
                                    : it
                                ),
                              }),
                              false
                            );
                          }}
                          className="w-11 px-1 py-1 text-[10px] font-bold rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                        >
                          <option value="A">A</option>
                          <option value="B">B</option>
                          <option value="C">C</option>
                          <option value="D">D</option>
                        </select>
                        <input
                          value={turn.text}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateActiveScene(
                              (s) => ({
                                ...s,
                                turns: (s.turns || []).map((it, idx) =>
                                  idx === tIdx ? { ...it, text: val } : it
                                ),
                              }),
                              false
                            );
                          }}
                          placeholder={t('نص المتحدث...', 'Spoken line...')}
                          className="flex-1 min-w-0 px-2 py-1 text-[10px] rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateActiveScene((s) => ({
                              ...s,
                              turns: (s.turns || []).filter((_, idx) => idx !== tIdx),
                            }))
                          }
                          className="px-1.5 py-1 text-[10px] text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded"
                          title={t('حذف السطر', 'Delete turn')}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Backgrounds */}
              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold text-slate-500">{t('الخلفية والستايل', 'Background Style')}</div>
                <div className="grid grid-cols-2 gap-1.5 max-h-56 overflow-y-auto pr-0.5">
                  {[...STICKMAN_BACKGROUNDS]
                    .sort((a, b) => {
                      const aMatch = a.category === studioMode ? 0 : 1;
                      const bMatch = b.category === studioMode ? 0 : 1;
                      return aMatch - bMatch;
                    })
                    .map((bg) => (
                      <button
                        key={bg.id}
                        onClick={() => handleApplyBackground(bg.id)}
                        className={`p-1.5 rounded-lg border flex items-center gap-1.5 text-[10px] font-semibold text-start ${
                          activeScene.backgroundId === bg.id
                            ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40'
                            : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded border border-slate-300 dark:border-slate-600 shrink-0"
                          style={bg.swatch === 'checker' ? CHECKER_BG_STYLE : { backgroundColor: bg.swatch }}
                        />
                        <span className="truncate">{t(bg.labelAr, bg.labelEn)}</span>
                      </button>
                    ))}
                </div>

                {/* Integrated Free AI Scene Backdrop & AI Video Clip Generator for ALL Studio Modes */}
                <div className="pt-2 space-y-2 border-t border-slate-200 dark:border-slate-800">
                  <div className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                    {t('توليد خلفية أو فيديو للمشهد (نماذج مجانية)', 'Free AI Scene Backdrop & Clip')}
                  </div>
                  <select
                    value={backdropImageEngine}
                    onChange={(e) => setBackdropImageEngine(e.target.value as FreeImageEngineId)}
                    className="w-full px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[10px]"
                  >
                    {FREE_IMAGE_ENGINE_OPTIONS.map((eng) => (
                      <option key={eng.id} value={eng.id}>
                        {t(eng.labelAr, eng.labelEn)}
                      </option>
                    ))}
                  </select>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={generatingBackdropSceneId === activeScene.id}
                      onClick={async () => {
                        const targetScene = activeScene;
                        setGeneratingBackdropSceneId(targetScene.id);
                        try {
                          const url = await generateStudioSceneBackdropDataUrl({
                            scene: targetScene,
                            storyTitle: project.title,
                            aspectRatio: project.aspectRatio,
                            studioMode,
                            sceneIndex: activeSceneIndex,
                            imageEngine: backdropImageEngine,
                          });
                          if (url) {
                            updateProject((prev) => ({
                              ...prev,
                              scenes: prev.scenes.map((sc) =>
                                sc.id === targetScene.id ? { ...sc, customBgImageUrl: url } : sc
                              ),
                            }));
                            flashStatus(
                              t(
                                `تم توليد خلفية ${modeMeta.titleAr} للمشهد!`,
                                `Generated AI ${modeMeta.titleEn} backdrop!`
                              )
                            );
                          } else {
                            flashStatus(
                              t(
                                'تعذّر توليد الخلفية الآن — جرّب نموذجاً مجانياً آخر.',
                                'Backdrop unavailable right now — try another free model.'
                              )
                            );
                          }
                        } finally {
                          setGeneratingBackdropSceneId(null);
                        }
                      }}
                      className="flex-1 py-1.5 px-2.5 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 hover:opacity-95 disabled:opacity-50 text-white text-[10px] font-bold flex items-center justify-center gap-1.5"
                    >
                      {generatingBackdropSceneId === activeScene.id ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <Sparkles className="w-3 h-3" />
                      )}
                      {generatingBackdropSceneId === activeScene.id
                        ? t('جارٍ رسم الخلفية…', 'Generating…')
                        : activeScene.customBgImageUrl
                          ? t('إعادة توليد الخلفية', 'Regenerate Backdrop')
                          : t('توليد خلفية بالذكاء', 'AI Scene Backdrop')}
                    </button>
                    {activeScene.customBgImageUrl && (
                      <button
                        type="button"
                        onClick={() => updateActiveScene((s) => ({ ...s, customBgImageUrl: undefined }))}
                        title={t('إزالة الخلفية المولدة', 'Clear generated backdrop')}
                        className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-red-50 dark:hover:bg-red-950/40 text-red-600"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  {activeScene.customBgImageUrl && (
                    <div className="relative h-14 rounded-lg overflow-hidden border border-orange-200 dark:border-orange-800/60">
                      <img
                        src={activeScene.customBgImageUrl}
                        alt={activeScene.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-1 start-1 px-1.5 py-0.5 rounded bg-black/60 text-white text-[9px] font-bold">
                        {modeMeta.titleEn} AI
                      </span>
                    </div>
                  )}

                  {/* Inline Free AI Video Clip Generator for Active Scene */}
                  <div className="pt-1 space-y-1.5">
                    <select
                      value={freeVideoModel}
                      onChange={(e) => setFreeVideoModel(e.target.value as FreeVideoModelId)}
                      className="w-full px-2 py-1 rounded-lg border border-emerald-200 dark:border-emerald-800/60 bg-white dark:bg-slate-900 text-[10px]"
                    >
                      {FREE_VIDEO_MODEL_OPTIONS.map((vm) => (
                        <option key={vm.id} value={vm.id}>
                          {t(vm.labelAr, vm.labelEn)}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      disabled={generatingFreeClipSceneId === activeScene.id}
                      onClick={async () => {
                        const targetScene = activeScene;
                        const prompt = [targetScene.notes, targetScene.title, project.title]
                          .filter(Boolean)
                          .join('. ')
                          .slice(0, 460);
                        setGeneratingFreeClipSceneId(targetScene.id);
                        try {
                          const clip = await generateFreeAiVideoClip({
                            prompt,
                            model: freeVideoModel,
                            aspectRatio:
                              project.aspectRatio === '9:16' || project.aspectRatio === '1:1'
                                ? project.aspectRatio
                                : '16:9',
                            durationSec: 3,
                          });
                          setSceneFreeVideoClips((prev) => ({ ...prev, [targetScene.id]: clip }));
                          flashStatus(
                            t(
                              `تم توليد مقطع فيديو AI (${clip.provider}) للمشهد!`,
                              `Generated AI clip (${clip.provider}) for scene!`
                            )
                          );
                        } catch (err) {
                          flashStatus(
                            err instanceof Error
                              ? err.message
                              : t(
                                  'مساحات ZeroGPU المجانية مزدحمة مؤقتاً — أعد المحاولة بعد دقيقة.',
                                  'Free ZeroGPU Spaces busy — retry shortly.'
                                )
                          );
                        } finally {
                          setGeneratingFreeClipSceneId(null);
                        }
                      }}
                      className="w-full py-1.5 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-[10px] font-bold flex items-center justify-center gap-1.5"
                    >
                      {generatingFreeClipSceneId === activeScene.id ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <Film className="w-3 h-3" />
                      )}
                      {generatingFreeClipSceneId === activeScene.id
                        ? t('جارٍ توليد مقطع الفيديو…', 'Generating Clip…')
                        : t('توليد مقطع فيديو AI للمشهد', 'Generate Free AI Clip')}
                    </button>
                    {sceneFreeVideoClips[activeScene.id] && (
                      <div className="space-y-1 p-1.5 rounded-lg border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/40 dark:bg-emerald-950/20">
                        <video
                          src={sceneFreeVideoClips[activeScene.id].dataUrl}
                          controls
                          loop
                          playsInline
                          className="w-full max-h-28 rounded bg-black object-contain"
                        />
                        <a
                          href={sceneFreeVideoClips[activeScene.id].dataUrl}
                          download={`scene-ai-clip.${sceneFreeVideoClips[activeScene.id].mimeType.includes('webm') ? 'webm' : 'mp4'}`}
                          className="w-full py-1 rounded bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[10px] font-bold flex items-center justify-center gap-1"
                        >
                          <Download className="w-3 h-3" />
                          {t('تحميل مقطع AI', 'Download Clip')}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Thematic Setting & Cinematic FX */}
              <div className="grid grid-cols-2 gap-2">
                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-slate-500">{t('بيئة المشهد', 'Scene Setting')}</span>
                  <select
                    value={activeScene.setting || 'none'}
                    onChange={(e) => {
                      const nextSetting = e.target.value as SceneSettingId;
                      const meta = SCENE_SETTING_OPTIONS.find((o) => o.id === nextSetting);
                      updateActiveScene((s) => ({
                        ...s,
                        setting: nextSetting,
                        cinematicFx: meta?.defaultFx || s.cinematicFx || 'none',
                      }));
                    }}
                    className="w-full px-2 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    {SCENE_SETTING_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {t(opt.labelAr, opt.labelEn)}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-slate-500">{t('المؤثر السينمائي', 'Cinematic FX')}</span>
                  <select
                    value={activeScene.cinematicFx || 'none'}
                    onChange={(e) => updateActiveScene((s) => ({ ...s, cinematicFx: e.target.value as CinematicFxKind }))}
                    className="w-full px-2 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    {CINEMATIC_FX_OPTIONS.map((fx) => (
                      <option key={fx.id} value={fx.id}>
                        {t(fx.labelAr, fx.labelEn)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* Camera & Transition */}
              <div className="grid grid-cols-2 gap-2">
                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-slate-500">{t('حركة الكاميرا', 'Camera')}</span>
                  <select
                    value={activeScene.camera}
                    onChange={(e) => updateActiveScene((s) => ({ ...s, camera: e.target.value as StickmanMotionScene['camera'] }))}
                    className="w-full px-2 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    {CAMERA_OPTIONS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {t(c.labelAr, c.labelEn)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-slate-500">{t('الانتقال', 'Transition')}</span>
                  <select
                    value={activeScene.transition}
                    onChange={(e) => updateActiveScene((s) => ({ ...s, transition: e.target.value as StickmanMotionScene['transition'] }))}
                    className="w-full px-2 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    {TRANSITION_OPTIONS.map((tr) => (
                      <option key={tr.id} value={tr.id}>
                        {t(tr.labelAr, tr.labelEn)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block">
                <div className="flex justify-between text-[11px] font-semibold text-slate-500">
                  <span>{t('قوة حركة الكاميرا', 'Camera Strength')}</span>
                  <span className="tabular-nums">{Math.round(activeScene.cameraStrength * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={activeScene.cameraStrength}
                  onChange={(e) => updateActiveScene((s) => ({ ...s, cameraStrength: Number(e.target.value) }), false)}
                  className="w-full accent-blue-600"
                />
              </label>

              <div className="grid grid-cols-2 gap-1.5 text-[11px] font-semibold">
                <button
                  onClick={() => updateActiveScene((s) => ({ ...s, showGroundLine: !s.showGroundLine }))}
                  className={`py-1.5 rounded-md border ${
                    activeScene.showGroundLine ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300' : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {t('خط الأرضية', 'Ground Line')}
                </button>
                <button
                  onClick={() => updateActiveScene((s) => ({ ...s, showVignette: !s.showVignette }))}
                  className={`py-1.5 rounded-md border ${
                    activeScene.showVignette ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300' : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {t('إطار سينمائي', 'Vignette')}
                </button>
              </div>

              {/* Three.js 3D & Physics Rig */}
              <div className="border-t border-slate-200 dark:border-slate-800 pt-2.5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-700 dark:text-slate-200">
                    <Box className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                    <span>{t('عمق Three.js والفيزياء', 'Three.js 3D & Physics')}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      updateProject((prev) => ({
                        ...prev,
                        enable3DPhysics: prev.enable3DPhysics === false ? true : false,
                      }))
                    }
                    className={`px-2 py-0.5 rounded-md border text-[10px] font-bold whitespace-nowrap shrink-0 ${
                      project.enable3DPhysics !== false
                        ? 'border-orange-500 bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {project.enable3DPhysics !== false ? t('مفعّل', 'On') : t('معطّل', 'Off')}
                  </button>
                </div>

                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-slate-500">{t('نمط الفيزياء 3D', 'Physics Rig Preset')}</span>
                  <select
                    value={activeScene.threePreset || 'auto'}
                    onChange={(e) =>
                      updateActiveScene((s) => ({ ...s, threePreset: e.target.value as ThreePhysicsPresetId }))
                    }
                    className="w-full px-2 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    {THREE_PHYSICS_PRESETS.map((preset) => (
                      <option key={preset.id} value={preset.id}>
                        {t(preset.labelAr, preset.labelEn)}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <div className="flex justify-between text-[11px] font-semibold text-slate-500">
                    <span>{t('قوة الفيزياء والحركة 3D', 'Physics Intensity')}</span>
                    <span className="tabular-nums">{Math.round((activeScene.threeIntensity ?? 0.9) * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min={0.2}
                    max={1.4}
                    step={0.05}
                    value={activeScene.threeIntensity ?? 0.9}
                    onChange={(e) =>
                      updateActiveScene((s) => ({ ...s, threeIntensity: Number(e.target.value) }), false)
                    }
                    className="w-full accent-orange-500"
                  />
                </label>

                <button
                  type="button"
                  onClick={() => {
                    updateProject((prev) => enrichProjectMotionGraphics(prev));
                    flashStatus(
                      t(
                        'تم تطبيق الموشن غرافيك والظلال والفيزياء 3D على جميع المشاهد!',
                        'Applied motion graphics, shadows & 3D physics to all scenes!'
                      )
                    );
                  }}
                  className="w-full py-1.5 px-2.5 rounded-lg border border-blue-200 dark:border-blue-800/70 bg-blue-50 dark:bg-blue-950/40 hover:bg-blue-100 dark:hover:bg-blue-950/70 text-blue-700 dark:text-blue-300 text-[11px] font-bold flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>{t('تطبيق موشن غرافيك لكل المشاهد', 'Add Motion Graphics to All Scenes')}</span>
                </button>
              </div>

              {/* Visual Style & Cast Consistency Locks */}
              <div className="border-t border-slate-200 dark:border-slate-800 pt-3 space-y-2">
                <div className="flex items-center gap-1.5 text-[11px] font-bold">
                  <Lock className="w-3.5 h-3.5 text-blue-600" />
                  {t('ثبات الستايل والشخصيات', 'Style & Cast Consistency')}
                </div>
                <div className="grid grid-cols-1 gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      updateProject((p) =>
                        applyStyleLockToProject(p, {
                          primaryBackgroundId: activeScene.backgroundId,
                          showVignette: activeScene.showVignette,
                          showGroundLine: activeScene.showGroundLine,
                        })
                      );
                      flashStatus(t('تم توحيد نفس الستايل البصري على كل المشاهد', 'Unified visual style across all scenes'));
                    }}
                    className="w-full px-2.5 py-1.5 text-[11px] font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/40 text-start"
                  >
                    {t('توحيد ستايل هذا المشهد على كل الفيديو', 'Apply this style to whole video')}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      updateProject((p) => {
                        const baseCast =
                          p.cast && p.cast.length > 0
                            ? p.cast
                            : activeScene.actors.map((a, idx) => ({
                                id: a.characterId || `char_${idx + 1}`,
                                name: a.name,
                                accentColor: a.accentColor,
                                strokeColor: a.strokeColor,
                                strokeWidth: a.strokeWidth,
                                scale: 1.0,
                                prop: a.prop,
                              }));
                        return applyCastConsistencyLock({ ...p, cast: baseCast });
                      });
                      flashStatus(t('تم تثبيت الشخصيات والألوان في كل المشاهد', 'Locked characters & colors across all scenes'));
                    }}
                    className="w-full px-2.5 py-1.5 text-[11px] font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/40 text-start"
                  >
                    {t('تثبيت الشخصيات في كل المشاهد', 'Lock characters across all scenes')}
                  </button>
                </div>
              </div>

              {/* Narrator Voiceover Quick Controls */}
              <div className="border-t border-slate-200 dark:border-slate-800 pt-3 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold">
                    <Mic className="w-3.5 h-3.5 text-blue-600" />
                    {t('صوت الراوي (Voiceover)', 'Narrator Voiceover')}
                  </div>
                  <label className="flex items-center gap-1 text-[10px] font-semibold text-slate-500 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeVoiceover}
                      onChange={(e) => setIncludeVoiceover(e.target.checked)}
                      className="accent-blue-600"
                    />
                    {t('تفعيل', 'On')}
                  </label>
                </div>
                <div className="grid grid-cols-3 gap-1 bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg">
                  {(
                    [
                      { id: 'single', ar: 'صوت واحد', en: '1 Voice' },
                      { id: 'dual', ar: 'شخصان', en: '2 Voices' },
                      { id: 'multi', ar: '3+ أشخاص', en: '3+ Voices' },
                    ] as Array<{ id: VoiceSpeakerMode; ar: string; en: string }>
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        updateProject(
                          (p) => ({
                            ...p,
                            voiceSpeakerMode: opt.id,
                            speakers: buildStudioDefaultSpeakers(p.speakers, p.voiceName || 'Kore', isRtl),
                          }),
                          false
                        )
                      }
                      className={`py-1 rounded text-[10px] font-bold transition-colors ${
                        (project.voiceSpeakerMode || 'single') === opt.id
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {t(opt.ar, opt.en)}
                    </button>
                  ))}
                </div>
                {(project.voiceSpeakerMode || 'single') !== 'single' && (
                  <div className="space-y-1.5 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                    {buildStudioDefaultSpeakers(project.speakers, project.voiceName || 'Kore', isRtl)
                      .slice(0, project.voiceSpeakerMode === 'multi' ? 3 : 2)
                      .map((sp, spIdx) => (
                        <div key={sp.role} className="flex items-center gap-1">
                          <span className="px-1.5 py-0.5 rounded bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-[10px] font-bold">
                            {sp.role}
                          </span>
                          <input
                            value={sp.name}
                            onChange={(e) => {
                              const nextName = e.target.value;
                              updateProject((p) => {
                                const list = buildStudioDefaultSpeakers(p.speakers, p.voiceName || 'Kore', isRtl);
                                return {
                                  ...p,
                                  speakers: list.map((it, i) => (i === spIdx ? { ...it, name: nextName } : it)),
                                };
                              }, false);
                            }}
                            className="flex-1 min-w-0 px-1.5 py-0.5 text-[10px] rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                          />
                          <select
                            value={spIdx === 0 ? project.voiceName || sp.voice : sp.voice}
                            onChange={(e) => {
                              const nextV = e.target.value;
                              updateProject((p) => {
                                const list = buildStudioDefaultSpeakers(p.speakers, p.voiceName || 'Kore', isRtl);
                                return {
                                  ...p,
                                  voiceName: spIdx === 0 ? nextV : p.voiceName,
                                  speakers: list.map((it, i) => (i === spIdx ? { ...it, voice: nextV } : it)),
                                };
                              }, false);
                            }}
                            className="max-w-[100px] px-1 py-0.5 text-[10px] rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                          >
                            {STICKMAN_TTS_VOICES.map((v) => (
                              <option key={v.id} value={v.id}>
                                {t(v.labelAr, v.labelEn)}
                              </option>
                            ))}
                          </select>
                        </div>
                      ))}
                  </div>
                )}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleGenerateStudioVoiceover}
                    disabled={generatingVoice}
                    className="flex-1 py-1.5 px-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-[11px] font-bold flex items-center justify-center gap-1.5"
                  >
                    {generatingVoice ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Mic className="w-3.5 h-3.5" />}
                    {generatingVoice
                      ? t('جارٍ توليد الصوت…', 'Generating…')
                      : voicePreviewUrl
                        ? t('إعادة توليد الصوت', 'Re-Generate Voice')
                        : t('توليد صوت الراوي', 'Generate Voiceover')}
                  </button>
                  <select
                    value={project.voiceName || 'Kore'}
                    onChange={(e) => updateProject((p) => ({ ...p, voiceName: e.target.value }), false)}
                    className="px-2 py-1.5 text-[11px] rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 max-w-[115px]"
                  >
                    {STICKMAN_TTS_VOICES.map((v) => (
                      <option key={v.id} value={v.id}>
                        {t(v.labelAr, v.labelEn)}
                      </option>
                    ))}
                  </select>
                </div>
                {voiceWarningMsg && (
                  <div className="text-[10px] font-medium text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-lg px-2 py-1">
                    {voiceWarningMsg}
                  </div>
                )}
                {voicePreviewUrl && (
                  <audio src={voicePreviewUrl} controls preload="auto" className="w-full h-8" />
                )}
              </div>

              {/* Project Audio */}
              <div className="border-t border-slate-200 dark:border-slate-800 pt-3 space-y-2">
                <div className="flex items-center gap-1.5 text-[11px] font-bold">
                  <Music className="w-3.5 h-3.5 text-blue-600" />
                  {t('موسيقى الفيديو الخلفية', 'Background Soundtrack')}
                </div>
                <select
                  value={project.bgAudioPresetId}
                  onChange={(e) => {
                    const val = e.target.value as 'none' | StoryMusicPresetId;
                    setCustomMusicBlob(null);
                    setCustomMusicName('');
                    if (musicPreviewUrl) URL.revokeObjectURL(musicPreviewUrl);
                    setMusicPreviewUrl(null);
                    autoMusicKeyRef.current = '';
                    setIncludeMusic(val !== 'none');
                    updateProject((p) => ({
                      ...p,
                      bgAudioPresetId: val,
                    }));
                  }}
                  className="w-full px-2 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option value="none">{t('بدون موسيقى', 'No Music')}</option>
                  {STORY_MUSIC_PRESETS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {t(m.labelAr, m.labelEn)}
                    </option>
                  ))}
                </select>
                {project.bgAudioPresetId !== 'none' && (
                  <div className="flex items-center gap-2 pt-0.5">
                    <button
                      type="button"
                      onClick={handlePreviewMusic}
                      disabled={generatingMusicPreview}
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors ${
                        isPreviewingMusic
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/40'
                      }`}
                    >
                      {generatingMusicPreview
                        ? t('جارٍ التجهيز…', 'Loading…')
                        : isPreviewingMusic
                          ? t('إيقاف المعاينة', 'Stop')
                          : t('تشغيل الموسيقى', 'Preview')}
                    </button>
                    <input
                      type="range"
                      min={0.05}
                      max={0.85}
                      step={0.05}
                      value={project.bgAudioVolume}
                      onChange={(e) => updateProject((p) => ({ ...p, bgAudioVolume: Number(e.target.value) }), false)}
                      className="flex-1 accent-blue-600"
                      aria-label={t('مستوى الموسيقى', 'Music volume')}
                    />
                    <span className="text-[10px] text-slate-500 tabular-nums w-8 text-end">
                      {Math.round(project.bgAudioVolume * 100)}%
                    </span>
                  </div>
                )}
              </div>
            </>
          )}
        </aside>
      </div>

      {/* Bottom Timeline Strip */}
      <footer className="shrink-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-4 py-2.5 space-y-2">
        {/* Scrubber */}
        <div className="flex items-center gap-3">
          <span className="text-[11px] font-semibold text-slate-500 whitespace-nowrap">
            {t('شريط الزمن', 'Timeline')}
          </span>
          <input
            type="range"
            min={0}
            max={Math.max(0.5, playFullTimeline ? totalDuration : activeScene.durationSec)}
            step={0.05}
            value={Math.min(playheadSec, playFullTimeline ? totalDuration : activeScene.durationSec)}
            onChange={(e) => {
              const nextSec = Number(e.target.value);
              setIsPlaying(false);
              setPlayheadSec(nextSec);
              const targetTime = playFullTimeline ? nextSec : activeSceneStartOffset + nextSec;
              if (voiceAudioRef.current) {
                try {
                  voiceAudioRef.current.currentTime = Math.min(targetTime, voiceAudioRef.current.duration || targetTime);
                } catch {
                  /* ignore */
                }
              }
              if (musicAudioRef.current && musicAudioRef.current.duration) {
                try {
                  musicAudioRef.current.currentTime = targetTime % musicAudioRef.current.duration;
                } catch {
                  /* ignore */
                }
              }
            }}
            className="flex-1 accent-blue-600"
          />
          <span className="text-[11px] font-mono tabular-nums text-slate-500 whitespace-nowrap">
            {fmtTime(playheadSec)}
          </span>
        </div>

        {/* Scene Cards Track */}
        <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
          {project.scenes.map((sc, idx) => {
            const active = sc.id === activeScene.id;
            const meta = getBackgroundMeta(sc.backgroundId);
            return (
              <div
                key={sc.id}
                onClick={() => selectScene(sc.id)}
                className={`shrink-0 w-44 p-2 rounded-lg border cursor-pointer transition-colors ${
                  active
                    ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40'
                    : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span
                      className="w-3.5 h-3.5 rounded border border-slate-300 dark:border-slate-600 shrink-0"
                      style={meta.swatch === 'checker' ? CHECKER_BG_STYLE : { backgroundColor: meta.swatch }}
                    />
                    <span className="text-[11px] font-bold truncate">
                      {idx + 1}. {sc.title}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-500 tabular-nums shrink-0">{sc.durationSec.toFixed(1)}s</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full rounded bg-slate-200 dark:bg-slate-700 overflow-hidden flex gap-0.5">
                  {sc.layers.length === 0 ? (
                    <div className="h-full w-full bg-slate-300/70 dark:bg-slate-600/70" />
                  ) : (
                    sc.layers.slice(0, 4).map((l) => (
                      <div
                        key={l.id}
                        className="h-full rounded-sm flex-1"
                        style={{ backgroundColor: l.accentColor || '#2563EB' }}
                      />
                    ))
                  )}
                </div>
                <div className="mt-1 flex items-center justify-between text-[10px] text-slate-500">
                  <span>{sc.actors.length} {t('شخصية', 'actors')} · {sc.layers.length} FX</span>
                  <div className="flex items-center gap-0.5">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        moveScene(sc.id, -1);
                      }}
                      disabled={idx === 0}
                      className="p-0.5 rounded hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-30"
                    >
                      {isRtl ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        moveScene(sc.id, 1);
                      }}
                      disabled={idx === project.scenes.length - 1}
                      className="p-0.5 rounded hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-30"
                    >
                      {isRtl ? <ChevronLeft className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
          <button
            onClick={addScene}
            className="shrink-0 w-24 h-[68px] rounded-lg border border-dashed border-slate-300 dark:border-slate-700 hover:border-blue-500 flex flex-col items-center justify-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-blue-600"
          >
            <Plus className="w-4 h-4" />
            {t('مشهد', 'Scene')}
          </button>
        </div>
      </footer>

      {/* Post-Production MP4 Video Mastering Dialog */}
      {showExportModal && (
        <div className="fixed inset-0 z-[130] bg-black/50 flex items-center justify-center p-4">
          <div className="w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-bold">
                  {t(`توليد الفيديو النهائي MP4 بعد الإنتاج — ${modeMeta.titleAr}`, `Post-Production MP4 Mastering — ${modeMeta.titleEn}`)}
                </h3>
                <p className="text-[11px] text-slate-500 tabular-nums">
                  {project.scenes.length} {t('مشاهد', 'scenes')} · {totalDuration.toFixed(1)}s · {project.aspectRatio} · Opus 5.6 HD
                </p>
              </div>
              <button
                onClick={() => {
                  if (isExporting) exportAbortRef.current?.abort();
                  setShowExportModal(false);
                }}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Two-Stage Post-Production Readiness Banner */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
              <div className="px-3 py-2 rounded-xl border border-emerald-200 dark:border-emerald-800/80 bg-emerald-50/70 dark:bg-emerald-950/30 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-emerald-800 dark:text-emerald-300">
                    {t('1. الإنتاج والمعاينة جاهزة', '1. Production Ready')}
                  </div>
                  <div className="text-emerald-700/85 dark:text-emerald-300/80 tabular-nums">
                    {project.scenes.length} {t('مشاهد', 'scenes')} · {totalDuration.toFixed(1)}s ·{' '}
                    {customAudioBlob || voicePreviewUrl
                      ? t('صوت جاهز', 'Voice ready')
                      : includeMusic && project.bgAudioPresetId !== 'none'
                        ? t('موسيقى جاهزة', 'Music ready')
                        : t('بدون صوت بعد', 'No audio yet')}
                  </div>
                </div>
              </div>
              <div className="px-3 py-2 rounded-xl border border-blue-200 dark:border-blue-800/80 bg-blue-50/70 dark:bg-blue-950/30 flex items-start gap-2">
                <Video className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-blue-800 dark:text-blue-300">
                    {t('2. توليد ملف MP4 نهائي', '2. Render Final MP4')}
                  </div>
                  <div className="text-blue-700/85 dark:text-blue-300/80">
                    {t('راجع وعدّل مشاهدك أولاً ثم اضغط توليد MP4.', 'Finish edits & preview first, then generate MP4.')}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <label className="space-y-1">
                <span className="font-semibold text-slate-500">{t('الصيغة', 'Format')}</span>
                <select
                  value={exportFormat}
                  onChange={(e) => setExportFormat(e.target.value as VideoOutputFormat)}
                  className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option value="mp4">MP4 (H.264 · AAC)</option>
                  <option value="webm">WebM (Fast)</option>
                </select>
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-500">{t('الدقة', 'Quality')}</span>
                <select
                  value={exportRes}
                  onChange={(e) => setExportRes(e.target.value as '720p' | '1080p')}
                  className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option value="1080p">1080p Full HD (9–12 Mbps)</option>
                  <option value="720p">720p HD (5 Mbps)</option>
                </select>
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-500">FPS</span>
                <select
                  value={exportFps}
                  onChange={(e) => setExportFps(Number(e.target.value) as 24 | 30 | 60)}
                  className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 tabular-nums"
                >
                  <option value={24}>24 FPS (Cinema)</option>
                  <option value={30}>30 FPS (Smooth)</option>
                  <option value={60}>60 FPS (Ultra)</option>
                </select>
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-500">{t('لغة الصوت والكتابة', 'Language')}</span>
                <select
                  value={project.language || (isRtl ? 'ar' : 'en')}
                  onChange={(e) => {
                    const lang = e.target.value as 'ar' | 'en' | 'fr';
                    updateProject((p) => ({ ...p, language: lang }), false);
                  }}
                  className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option value="ar">العربية</option>
                  <option value="en">English</option>
                  <option value="fr">Français</option>
                </select>
              </label>
            </div>

            {/* Voiceover Section */}
            <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-2 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="flex items-center gap-2 font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeVoiceover}
                    onChange={(e) => setIncludeVoiceover(e.target.checked)}
                    className="accent-blue-600"
                  />
                  <Mic className="w-3.5 h-3.5 text-blue-600" />
                  <span>{t('التعليق الصوتي (Voiceover)', 'Voiceover Narration')}</span>
                </label>
                <select
                  value={project.voiceName || 'Kore'}
                  onChange={(e) => updateProject((p) => ({ ...p, voiceName: e.target.value }), false)}
                  className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px]"
                >
                  {STICKMAN_TTS_VOICES.map((v) => (
                    <option key={v.id} value={v.id}>
                      {t(v.labelAr, v.labelEn)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-slate-500">
                    {t('عدد المتحدثين والحوار:', 'Speakers / Dialogue:')}
                  </span>
                  <div className="grid grid-cols-3 gap-1 bg-white dark:bg-slate-900 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
                    {(
                      [
                        { id: 'single', ar: 'صوت واحد', en: '1 Voice' },
                        { id: 'dual', ar: 'حوار شخصين', en: '2 Voices' },
                        { id: 'multi', ar: '3+ أشخاص', en: '3+ Voices' },
                      ] as Array<{ id: VoiceSpeakerMode; ar: string; en: string }>
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          updateProject(
                            (p) => ({
                              ...p,
                              voiceSpeakerMode: opt.id,
                              speakers: buildStudioDefaultSpeakers(p.speakers, p.voiceName || 'Kore', isRtl),
                            }),
                            false
                          )
                        }
                        className={`px-2 py-0.5 rounded text-[11px] font-bold transition-colors ${
                          (project.voiceSpeakerMode || 'single') === opt.id
                            ? 'bg-blue-600 text-white'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {t(opt.ar, opt.en)}
                      </button>
                    ))}
                  </div>
                </div>
                {(project.voiceSpeakerMode || 'single') !== 'single' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                    {buildStudioDefaultSpeakers(project.speakers, project.voiceName || 'Kore', isRtl)
                      .slice(0, project.voiceSpeakerMode === 'multi' ? 3 : 2)
                      .map((sp, spIdx) => (
                        <div key={sp.role} className="space-y-1">
                          <div className="flex items-center gap-1">
                            <span className="px-1.5 py-0.5 rounded bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-[10px] font-bold">
                              {sp.role}
                            </span>
                            <input
                              value={sp.name}
                              onChange={(e) => {
                                const nextName = e.target.value;
                                updateProject((p) => {
                                  const list = buildStudioDefaultSpeakers(p.speakers, p.voiceName || 'Kore', isRtl);
                                  return {
                                    ...p,
                                    speakers: list.map((it, i) => (i === spIdx ? { ...it, name: nextName } : it)),
                                  };
                                }, false);
                              }}
                              className="flex-1 min-w-0 px-1.5 py-0.5 text-[11px] rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                            />
                          </div>
                          <select
                            value={spIdx === 0 ? project.voiceName || sp.voice : sp.voice}
                            onChange={(e) => {
                              const nextV = e.target.value;
                              updateProject((p) => {
                                const list = buildStudioDefaultSpeakers(p.speakers, p.voiceName || 'Kore', isRtl);
                                return {
                                  ...p,
                                  voiceName: spIdx === 0 ? nextV : p.voiceName,
                                  speakers: list.map((it, i) => (i === spIdx ? { ...it, voice: nextV } : it)),
                                };
                              }, false);
                            }}
                            className="w-full px-1.5 py-1 text-[11px] rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                          >
                            {STICKMAN_TTS_VOICES.map((v) => (
                              <option key={v.id} value={v.id}>
                                {t(v.labelAr, v.labelEn)}
                              </option>
                            ))}
                          </select>
                        </div>
                      ))}
                  </div>
                )}
              </div>

              <div className={`grid grid-cols-1 ${(project.language || (isRtl ? 'ar' : 'en')) === 'ar' ? 'sm:grid-cols-2' : ''} gap-2`}>
                {(project.language || (isRtl ? 'ar' : 'en')) === 'ar' && (
                  <label className="block space-y-1">
                    <span className="text-[11px] font-semibold text-slate-500">
                      {t('اللهجة العربية', 'Arabic Dialect')}
                    </span>
                    <select
                      value={project.arabicDialect || 'msa'}
                      onChange={(e) =>
                        updateProject((p) => ({ ...p, arabicDialect: e.target.value as ArabicDialectId }), false)
                      }
                      className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px]"
                    >
                      {ARABIC_DIALECT_GROUPS.map((grp) => (
                        <optgroup key={grp.id} label={t(grp.labelAr, grp.labelEn)}>
                          {ARABIC_DIALECTS.filter((d) => d.group === grp.id).map((d) => (
                            <option key={d.id} value={d.id}>
                              {t(d.labelAr, d.labelEn)}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </label>
                )}
                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-slate-500">
                    {t('مشاعر ونبرة الصوت', 'Voice Emotion')}
                  </span>
                  <select
                    value={project.voiceEmotion || 'auto'}
                    onChange={(e) =>
                      updateProject((p) => ({ ...p, voiceEmotion: e.target.value as VoiceEmotionId }), false)
                    }
                    className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px]"
                  >
                    {VOICE_EMOTION_OPTIONS.map((em) => (
                      <option key={em.id} value={em.id}>
                        {t(em.labelAr, em.labelEn)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={`block space-y-1 ${(project.language || (isRtl ? 'ar' : 'en')) === 'ar' ? 'sm:col-span-2' : ''}`}>
                  <span className="text-[11px] font-semibold text-slate-500">
                    {t('مستوى البلاغة والأداء البشري', 'Eloquence & Human Delivery')}
                  </span>
                  <select
                    value={project.rhetoricLevel || 'natural_human'}
                    onChange={(e) =>
                      updateProject((p) => ({ ...p, rhetoricLevel: e.target.value as RhetoricLevelId }), false)
                    }
                    className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px]"
                  >
                    {RHETORIC_LEVEL_OPTIONS.map((rh) => (
                      <option key={rh.id} value={rh.id}>
                        {t(rh.labelAr, rh.labelEn)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleGenerateStudioVoiceover}
                  disabled={generatingVoice}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold flex items-center gap-1.5 disabled:opacity-50"
                >
                  {generatingVoice ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Mic className="w-3.5 h-3.5" />}
                  {generatingVoice ? t('جارٍ توليد الصوت…', 'Generating…') : t('توليد صوت الراوي', 'Generate Voiceover')}
                </button>
                <button
                  type="button"
                  onClick={handlePolishNarration}
                  disabled={polishingNarration}
                  className="px-2.5 py-1.5 rounded-lg border border-blue-200 dark:border-blue-800 bg-blue-50/70 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 font-bold flex items-center gap-1.5 disabled:opacity-50"
                  title={t('يرفع مستوى البلاغة واللهجة ويضيف التشكيل والوقف البشري للنطق السليم', 'Elevates eloquence, pure dialect, and pronunciation pauses')}
                >
                  {polishingNarration ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                  {polishingNarration ? t('جارٍ التحسين…', 'Polishing…') : t('تحسين البلاغة والنطق', 'Polish Script')}
                </button>
                <label className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 cursor-pointer flex items-center gap-1 font-semibold">
                  <Upload className="w-3 h-3" />
                  {t('رفع صوت', 'Upload')}
                  <input
                    type="file"
                    accept="audio/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) {
                        setCustomAudioBlob(f);
                        setCustomAudioName(f.name);
                        setVoicePreviewUrl(URL.createObjectURL(f));
                        setIncludeVoiceover(true);
                      }
                    }}
                  />
                </label>
                {customAudioBlob && (
                  <button
                    type="button"
                    onClick={handleMatchDurationToVoice}
                    className="px-2.5 py-1.5 rounded-lg border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 font-semibold text-[11px]"
                  >
                    {t('ضبط المدة على الصوت', 'Sync Length')}
                  </button>
                )}
              </div>

              {voiceWarningMsg && (
                <div className="text-[11px] font-medium text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-lg px-2.5 py-1.5">
                  {voiceWarningMsg}
                </div>
              )}

              {voicePreviewUrl && (
                <audio src={voicePreviewUrl} controls className="w-full h-8" />
              )}
              {customAudioName && (
                <div className="flex items-center gap-2 text-[11px] text-slate-500">
                  <span className="truncate flex-1">{customAudioName}</span>
                  <span>{t('الصوت', 'Vol')}</span>
                  <input
                    type="range"
                    min={0.2}
                    max={1.4}
                    step={0.05}
                    value={voiceVolume}
                    onChange={(e) => setVoiceVolume(Number(e.target.value))}
                    className="w-20 accent-blue-600"
                  />
                  <span className="tabular-nums w-8 text-end">{Math.round(voiceVolume * 100)}%</span>
                </div>
              )}
            </div>

            {/* Optional Music Section */}
            <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-2 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="flex items-center gap-2 font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeMusic}
                    onChange={(e) => setIncludeMusic(e.target.checked)}
                    className="accent-emerald-600"
                  />
                  <Music className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{t('موسيقى خلفية (اختياري)', 'Background Music (Optional)')}</span>
                </label>
                {includeMusic && (
                  <select
                    value={project.bgAudioPresetId}
                    onChange={(e) => {
                      const val = e.target.value as 'none' | StoryMusicPresetId;
                      setCustomMusicBlob(null);
                      setCustomMusicName('');
                      if (musicPreviewUrl) URL.revokeObjectURL(musicPreviewUrl);
                      setMusicPreviewUrl(null);
                      autoMusicKeyRef.current = '';
                      updateProject((p) => ({ ...p, bgAudioPresetId: val }), false);
                    }}
                    className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px]"
                  >
                    <option value="none">{t('بدون موسيقى', 'No Music')}</option>
                    {STORY_MUSIC_PRESETS.map((m) => (
                      <option key={m.id} value={m.id}>
                        {t(m.labelAr, m.labelEn)}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {includeMusic && (
                <>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePreviewMusic}
                      disabled={generatingMusicPreview || project.bgAudioPresetId === 'none'}
                      className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold disabled:opacity-40"
                    >
                      {generatingMusicPreview
                        ? t('جارٍ التجهيز…', 'Loading…')
                        : isPreviewingMusic
                          ? t('إيقاف المعاينة', 'Stop Preview')
                          : t('معاينة الموسيقى', 'Preview Music')}
                    </button>
                    <label className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 cursor-pointer flex items-center gap-1 font-semibold">
                      <Upload className="w-3 h-3" />
                      {t('رفع موسيقى خاصة', 'Upload MP3/WAV')}
                      <input
                        type="file"
                        accept="audio/*"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) {
                            setCustomMusicBlob(f);
                            setCustomMusicName(f.name);
                            setMusicPreviewUrl(URL.createObjectURL(f));
                          }
                        }}
                      />
                    </label>
                    <div className="flex items-center gap-1.5 ms-auto text-[11px] text-slate-500">
                      <span>{t('العلو', 'Vol')}</span>
                      <input
                        type="range"
                        min={0.05}
                        max={0.8}
                        step={0.05}
                        value={project.bgAudioVolume}
                        onChange={(e) => updateProject((p) => ({ ...p, bgAudioVolume: Number(e.target.value) }), false)}
                        className="w-20 accent-emerald-600"
                      />
                      <span className="tabular-nums w-8 text-end">{Math.round(project.bgAudioVolume * 100)}%</span>
                    </div>
                  </div>
                  {customMusicName && (
                    <div className="text-[11px] text-emerald-700 dark:text-emerald-400 truncate">{customMusicName}</div>
                  )}
                  {musicPreviewUrl && (
                    <audio
                      src={musicPreviewUrl}
                      controls
                      onPlay={() => {
                        previewMusicPlayerRef.current?.pause();
                        setIsPreviewingMusic(false);
                      }}
                      className="w-full h-8"
                    />
                  )}
                </>
              )}
            </div>

            {(isExporting || exportStatusText) && (() => {
              const stageIdx = exportProgress >= 100 ? 4 : exportProgress >= 83 ? 3 : exportProgress >= 8 ? 2 : 1;
              const etaSec =
                isExporting && exportProgress >= 8 && exportProgress < 99 && exportElapsedSec > 1
                  ? Math.max(1, Math.round((exportElapsedSec * (100 - exportProgress)) / exportProgress))
                  : null;
              const stages = [
                { id: 1, ar: '1. تجهيز الصوت', en: '1. Prepare' },
                { id: 2, ar: '2. رندرة 3D', en: '2. Render 3D' },
                { id: 3, ar: '3. ترميز MP4', en: '3. Mux MP4' },
                { id: 4, ar: '4. جاهز', en: '4. Done' },
              ];
              return (
                <div className="p-3 rounded-xl border border-blue-200 dark:border-blue-800/80 bg-blue-50/60 dark:bg-blue-950/30 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-blue-900 dark:text-blue-200 flex items-center gap-1.5">
                      {isExporting ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-600" />
                      ) : exportProgress >= 100 ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      ) : null}
                      {t('تقدّم إنتاج الفيديو', 'Video Production Progress')}
                    </span>
                    <span className="font-mono text-sm font-extrabold text-blue-700 dark:text-sky-300 tabular-nums">
                      {exportProgress}%
                    </span>
                  </div>

                  <div className="h-3.5 rounded-full bg-slate-200/90 dark:bg-slate-800 overflow-hidden shadow-inner">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        exportProgress >= 100
                          ? 'bg-emerald-500'
                          : 'bg-gradient-to-r from-blue-600 via-sky-500 to-indigo-500'
                      }`}
                      style={{ width: `${Math.max(isExporting ? 4 : 0, exportProgress)}%` }}
                    />
                  </div>

                  <div className="grid grid-cols-4 gap-1 text-[10px] font-bold">
                    {stages.map((st) => (
                      <div
                        key={st.id}
                        className={`text-center py-1 rounded-md border ${
                          stageIdx > st.id || exportProgress >= 100
                            ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                            : stageIdx === st.id && isExporting
                              ? 'border-blue-400 dark:border-blue-600 bg-white dark:bg-slate-900 text-blue-700 dark:text-sky-300'
                              : 'border-transparent text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        {t(st.ar, st.en)}
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 dark:text-slate-300">
                    <span className="truncate">{exportStatusText}</span>
                    <span className="tabular-nums font-mono text-[10px] text-slate-500 dark:text-slate-400 shrink-0">
                      {exportElapsedSec > 0 ? `${Math.round(exportElapsedSec)}s` : ''}
                      {etaSec !== null ? ` · ${t(`متبقي ~${etaSec}ث`, `ETA ~${etaSec}s`)}` : ''}
                    </span>
                  </div>

                  {isExporting && (
                    <div className="flex items-center justify-end gap-2 pt-0.5">
                      <button
                        type="button"
                        onClick={() => setShowExportModal(false)}
                        className="px-2.5 py-1 rounded-md border border-slate-300 dark:border-slate-700 text-[10px] font-semibold hover:bg-white dark:hover:bg-slate-800"
                      >
                        {t('تصغير ومتابعة التصفح', 'Minimize')}
                      </button>
                      <button
                        type="button"
                        onClick={() => exportAbortRef.current?.abort()}
                        className="px-2.5 py-1 rounded-md border border-red-300 dark:border-red-800 text-red-600 dark:text-red-400 text-[10px] font-semibold hover:bg-red-50 dark:hover:bg-red-950/30"
                      >
                        {t('إلغاء الإنتاج', 'Cancel')}
                      </button>
                    </div>
                  )}
                </div>
              );
            })()}

            {exportedVideo && (
              <div className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    {t('النسخة النهائية جاهزة', 'Master Video Ready')}
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-[10px] font-mono tabular-nums uppercase">
                      {exportedVideo.ext}
                      {exportedVideo.sizeBytes ? ` · ${(exportedVideo.sizeBytes / (1024 * 1024)).toFixed(2)} MB` : ''}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      exportVideoPlayerRef.current?.requestFullscreen?.()?.catch?.(() => {});
                    }}
                    className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-[11px] font-semibold flex items-center gap-1 whitespace-nowrap shrink-0"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    {t('ملء الشاشة', 'Fullscreen')}
                  </button>
                </div>
                <video
                  ref={exportVideoPlayerRef}
                  src={exportedVideo.url}
                  controls
                  className="w-full max-h-64 rounded-xl bg-black border border-slate-700/60"
                />
                <div
                  className={`text-[11px] font-medium px-2.5 py-1.5 rounded-lg border ${
                    exportedVideo.hasAudio
                      ? 'text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                      : 'text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800'
                  }`}
                >
                  {exportedVideo.hasAudio
                    ? t('الفيديو يحتوي على مسار صوتي مدمج جاهز للتشغيل.', 'Audio track embedded and ready to play.')
                    : t(
                        'تنبيه: تم تصدير الفيديو بدون مسار صوتي. ولّد صوت الراوي أو فعّل موسيقى الخلفية ثم أعد التوليد.',
                        'Warning: exported video has no audio track. Generate voiceover or enable music and re-render.'
                      )}
                  {exportedVideo.usedFallback && exportedVideo.mp4Error && (
                    <div className="mt-1 text-[10px] opacity-85">
                      {t(`تعذّر التحويل إلى MP4: ${exportedVideo.mp4Error} (تم الحفظ بصيغة WebM مع الصوت).`, `MP4 fallback: ${exportedVideo.mp4Error} (saved as WebM with audio).`)}
                    </div>
                  )}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {t('يمكنك تعديل أي مشهد أو صوت في الاستوديو ثم إعادة توليد نسخة MP4 جديدة في أي وقت.', 'You can refine any scene or audio track anytime and re-generate a fresh MP4 master.')}
                </div>
                <button
                  onClick={() => {
                    const safe = (project.title || 'stickman_video').replace(/[^\p{L}\p{N}_-]+/gu, '_');
                    triggerDownload(exportedVideo.url, `${safe}.${exportedVideo.ext}`);
                  }}
                  className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Download className="w-4 h-4" />
                  {t(`تحميل الفيديو النهائي (${exportedVideo.ext.toUpperCase()})`, `Download Final ${exportedVideo.ext.toUpperCase()}`)}
                </button>
              </div>
            )}

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => handleInsertSlides(true)}
                className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                {t('استبدال شرائح العرض', 'Replace Deck Slides')}
              </button>
              <button
                onClick={handleRunVideoExport}
                disabled={isExporting}
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                {isExporting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Video className="w-3.5 h-3.5" />}
                {isExporting
                  ? t('جارٍ توليد MP4…', 'Generating MP4…')
                  : exportedVideo
                    ? t(`إعادة توليد ${exportFormat.toUpperCase()}`, `Re-Generate ${exportFormat.toUpperCase()}`)
                    : t(`توليد فيديو ${exportFormat.toUpperCase()} نهائي`, `Generate Final ${exportFormat.toUpperCase()}`)}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Video Production Progress Banner when Export Modal is minimized */}
      {isExporting && !showExportModal && (
        <div
          onClick={() => setShowExportModal(true)}
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[150] w-[min(92vw,420px)] cursor-pointer rounded-2xl bg-slate-900/95 text-white border border-sky-500/50 shadow-2xl px-4 py-3 space-y-2 backdrop-blur-md"
        >
          <div className="flex items-center justify-between gap-2 text-xs font-bold">
            <span className="flex items-center gap-2 truncate">
              <Loader2 className="w-4 h-4 animate-spin text-sky-400 shrink-0" />
              <span className="truncate">{exportStatusText || t('جارٍ إنتاج فيديو MP4…', 'Rendering MP4 video…')}</span>
            </span>
            <span className="font-mono text-sky-300 tabular-nums shrink-0">{exportProgress}%</span>
          </div>
          <div className="h-2 rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 via-sky-400 to-indigo-400 transition-all duration-300"
              style={{ width: `${Math.max(4, exportProgress)}%` }}
            />
          </div>
        </div>
      )}

      {showAiStoryModal && (
        <StickmanAiStoryModal
          isRtl={isRtl}
          defaultAspectRatio={project.aspectRatio}
          studioMode={studioMode}
          onGenerated={({ project: nextProj, audioBlob, audioUrl, audioLabel, voiceWarning, modelUsed, freeVideoModel: nextFreeVideoModel }) => {
            if (nextFreeVideoModel) {
              setFreeVideoModel(nextFreeVideoModel);
            }
            if (nextProj.studioMode && nextProj.studioMode !== studioMode) {
              setStudioMode(nextProj.studioMode);
            }
            updateProject(() => nextProj);
            setActiveSceneId(nextProj.scenes[0]?.id || '');
            setSelectedActorId(nextProj.scenes[0]?.actors[0]?.id || null);
            setSelectedLayerId(null);
            setPlayheadSec(0);
            setIsPlaying(false);
            setIncludeMusic(nextProj.bgAudioPresetId !== 'none');
            setCustomMusicBlob(null);
            setCustomMusicName('');
            if (musicPreviewUrl) URL.revokeObjectURL(musicPreviewUrl);
            setMusicPreviewUrl(null);
            autoMusicKeyRef.current = '';
            if (audioBlob) {
              if (voicePreviewUrl) URL.revokeObjectURL(voicePreviewUrl);
              setCustomAudioBlob(audioBlob);
              setCustomAudioName(audioLabel || (isRtl ? 'تعليق الراوي AI' : 'AI Voiceover'));
              setVoicePreviewUrl(audioUrl || URL.createObjectURL(audioBlob));
              setIncludeVoiceover(true);
              setVoiceWarningMsg(null);
            } else {
              if (voicePreviewUrl) URL.revokeObjectURL(voicePreviewUrl);
              setCustomAudioBlob(null);
              setCustomAudioName('');
              setVoicePreviewUrl(null);
              setVoiceWarningMsg(voiceWarning || null);
            }
            setShowAiStoryModal(false);
            flashStatus(
              audioBlob
                ? t(
                    `تم توليد القصة (${nextProj.scenes.length} مشاهد) + صوت الراوي (${modelUsed})`,
                    `Generated ${nextProj.scenes.length}-scene story + AI voiceover (${modelUsed})`
                  )
                : voiceWarning
                  ? t(
                      `تم توليد القصة ولكن تعذّر توليد صوت الراوي: ${voiceWarning}`,
                      `Story generated, but voiceover failed: ${voiceWarning}`
                    )
                  : t(
                      `تم توليد القصة (${nextProj.scenes.length} مشاهد) بنجاح (${modelUsed})`,
                      `Generated ${nextProj.scenes.length}-scene story (${modelUsed})`
                    )
            );
          }}
          onClose={() => setShowAiStoryModal(false)}
        />
      )}
      {showFreeMediaModal && (
        <FreeMediaGenModal
          isRtl={isRtl}
          defaultPrompt={activeScene?.notes || activeScene?.title || project.title}
          defaultAspectRatio={
            project.aspectRatio === '9:16' || project.aspectRatio === '1:1'
              ? project.aspectRatio
              : '16:9'
          }
          onApplyImageToScene={(dataUrl, provider) => {
            updateActiveScene((sc) => ({ ...sc, customBgImageUrl: dataUrl }));
            flashStatus(
              t(
                `تم تعيين الصورة المولّدة (${provider}) كخلفية للمشهد!`,
                `Applied generated image (${provider}) as scene backdrop!`
              )
            );
          }}
          onClose={() => setShowFreeMediaModal(false)}
        />
      )}
      {showSonnetLibraryModal && (
        <SonnetLibraryModal
          isOpen={showSonnetLibraryModal}
          isRtl={isRtl}
          initialStyle={sonnetLibraryStyle}
          initialTab={sonnetLibraryTab}
          onClose={() => setShowSonnetLibraryModal(false)}
          onApplyScenario={(scenario, mode) => {
            const newScenes = scenario.buildScenes(isRtl);
            if (!newScenes.length) return;
            updateProject((prev) => ({
              ...prev,
              sonnetStyleFormat: scenario.style,
              scenes: mode === 'replace' ? newScenes : [...prev.scenes, ...newScenes],
            }));
            setActiveSceneId(newScenes[0].id);
            setSelectedActorId(null);
            setSelectedLayerId(null);
            setPlayheadSec(0.8);
            setShowSonnetLibraryModal(false);
            flashStatus(
              mode === 'replace'
                ? t(
                    `تم تطبيق سيناريو: ${scenario.titleAr} (${newScenes.length} مشاهد)`,
                    `Applied scenario: ${scenario.titleEn} (${newScenes.length} scenes)`
                  )
                : t(
                    `تم إلحاق سيناريو: ${scenario.titleAr} (+${newScenes.length} مشاهد)`,
                    `Appended scenario: ${scenario.titleEn} (+${newScenes.length} scenes)`
                  )
            );
          }}
          onApplyScene={(scenePreset, mode) => {
            const built = scenePreset.buildScene(isRtl);
            updateProject((prev) => ({
              ...prev,
              sonnetStyleFormat: scenePreset.style,
              scenes:
                mode === 'replace'
                  ? prev.scenes.map((sc) => (sc.id === activeSceneId ? built : sc))
                  : [...prev.scenes, built],
            }));
            setActiveSceneId(built.id);
            setSelectedActorId(null);
            setSelectedLayerId(null);
            setPlayheadSec(0.8);
            setShowSonnetLibraryModal(false);
            flashStatus(
              mode === 'replace'
                ? t(`تم تغيير المشهد إلى: ${scenePreset.titleAr}`, `Replaced scene with: ${scenePreset.titleEn}`)
                : t(`تمت إضافة مشهد: ${scenePreset.titleAr}`, `Added scene: ${scenePreset.titleEn}`)
            );
          }}
          onApplyBackground={(bgId, scope) => {
            updateProject((prev) => ({
              ...prev,
              scenes: prev.scenes.map((sc) =>
                scope === 'all' || sc.id === activeSceneId
                  ? { ...sc, backgroundId: bgId, customBgImageUrl: undefined }
                  : sc
              ),
            }));
            setShowSonnetLibraryModal(false);
            flashStatus(
              scope === 'all'
                ? t('تم تطبيق الخلفية على جميع المشاهد', 'Applied background to all scenes')
                : t('تم تطبيق الخلفية على المشهد الحالي', 'Applied background to current scene')
            );
          }}
          onInsertAsset={(asset) => {
            const openSlots: Array<{ x: number; y: number }> = [
              { x: 0.82, y: 0.54 },
              { x: 0.18, y: 0.54 },
              { x: 0.82, y: 0.28 },
              { x: 0.18, y: 0.28 },
              { x: 0.72, y: 0.66 },
              { x: 0.28, y: 0.66 },
            ];
            const existingCount = activeScene.layers.filter((l) => l.kind === 'visual_asset_card').length;
            const slot = openSlots[existingCount % openSlots.length];
            const layer = buildLayerFromSonnetAsset(asset, activeScene.durationSec, {
              x: slot.x,
              y: slot.y,
            });
            updateActiveScene((sc) => ({ ...sc, layers: [...sc.layers, layer] }));
            setSelectedLayerId(layer.id);
            flashStatus(t(`تم إدراج: ${asset.titleAr}`, `Inserted: ${asset.titleEn}`));
          }}
        />
      )}
    </div>
  );
};
