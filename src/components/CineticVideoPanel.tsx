import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  AudioWaveform,
  Brush,
  CheckCircle2,
  Clock,
  Code2,
  Copy,
  Download,
  FileCode,
  Film,
  Globe,
  Grid2x2,
  ImagePlus,
  Layers,
  Link2,
  Loader2,
  Mic,
  Music,
  Palette,
  Plus,
  RefreshCw,
  Search,
  Sliders,
  Sparkles,
  Trash2,
  Video,
  Volume2,
  Wand2,
  X,
} from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import { FREE_AI_MODEL_OPTIONS } from '../core/courseEngine';
import {
  convertVideoBlobToMp4,
  resolveVideoFileExtension,
  VideoOutputFormat,
} from '../core/videoExportClient';
import {
  fetchImageUrlAsDataUrl,
  FREE_IMAGE_ENGINE_OPTIONS,
  FreeImageEngineId,
  generateTopicImageDataUrl,
  searchWebImages,
  WebImageSearchResult,
} from '../core/topicImageClient';
import {
  FREE_VIDEO_MODEL_OPTIONS,
  FreeVideoModelId,
  generateFreeAiVideoClip,
  GeneratedFreeVideoClip,
} from '../core/freeVideoClient';
import {
  buildCineticTimeline,
  CINETIC_LOOK_PRESETS,
  CINETIC_PACE_PRESETS,
  CINETIC_TRANSITION_OPTIONS,
  CineticAudioSyncMode,
  CineticCreativeLayout,
  CineticCreativeScene,
  CineticCreativeStoryboard,
  CineticFilmConfig,
  CineticLookId,
  CineticPaceId,
  CineticTransitionId,
  CineticVideoMode,
  COURSE_DURATION_PRESETS,
  CREATIVE_LAYOUT_LABELS,
  creativeStoryboardToSlidesLike,
  DEFAULT_CINETIC_CONFIG,
  generateCineticHtmlPlayer,
  generateCineticRemotionCode,
  lintCineticFilm,
  MAX_VIDEO_DURATION_SEC,
} from '../core/cineticEngine';
import {
  generateCineticContactSheet,
  generateCreativeContactSheet,
} from '../core/courseVideoEngine';
import {
  HUASHU_ART_STYLES,
  HUASHU_EXPLAINER_GRAMMARS,
  HUASHU_SOUNDSCAPE_PROFILES,
  HuashuArtStyleId,
  HuashuGrammarId,
  HuashuSoundscapeId,
  mixNarrationWithHuashuSoundscape,
  previewHuashuSoundscape,
} from '../core/huashuArtEngine';
import {
  buildProceduralDrawingSlide,
  DrawingStyleId,
  mixNarrationWithDrawingFoley,
  previewDrawingFoley,
  PROCEDURAL_DRAWING_STYLES,
  renderProceduralIllustrationPng,
} from '../core/proceduralDrawingEngine';
import {
  buildExplainerSlide,
  EXPLAINER_ASPECT_OPTIONS,
  EXPLAINER_CHANNEL_STYLES,
  EXPLAINER_VISUAL_KIND_LABELS,
  ExplainerChannelId,
  ExplainerVisualKind,
  isStickmanChannel,
  renderExplainerSceneImagePng,
  resolveSceneVisualSpec,
  STICKMAN_DIRECTOR_STYLES,
} from '../core/explainerVideoEngine';
import { Presentation, Slide } from '../core/types';

export interface VideoSourceInput {
  title: string;
  kind?: string;
  location?: string;
  content: string;
}

export interface CineticVideoPanelProps {
  slides: Slide[];
  presentation: Presentation;
  courseTitle: string;
  hasAudio: boolean;
  audioDataUrl?: string | null;
  isRtl: boolean;
  language?: string;
  sources?: VideoSourceInput[];
  selectedAiModel?: string;
  isRecording: boolean;
  progress: number;
  statusLabel: string;
  videoUrl: string | null;
  videoMimeType?: string | null;
  safeSlug: string;
  onRender: (
    config: CineticFilmConfig,
    mode: CineticVideoMode,
    creativeStoryboard: CineticCreativeStoryboard | null
  ) => void;
  onDownloadUrl: (url: string, filename: string) => void;
  onAudioGenerated?: (dataUrl: string, blobUrl: string) => void;
  onApplyHuashuStyle?: (styleId: HuashuArtStyleId) => void;
  onApplyDrawingStyle?: (styleId: DrawingStyleId) => void;
  onApplyExplainerChannel?: (channelId: ExplainerChannelId) => void;
  onInsertDrawingSlide?: (slide: Slide) => void;
  onNotify?: (msg: string, isError?: boolean) => void;
}

function downloadTextFile(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const CineticVideoPanel: React.FC<CineticVideoPanelProps> = ({
  slides,
  presentation,
  courseTitle,
  hasAudio,
  audioDataUrl = null,
  isRtl,
  language,
  sources = [],
  selectedAiModel = 'auto',
  isRecording,
  progress,
  statusLabel,
  videoUrl,
  videoMimeType = null,
  safeSlug,
  onRender,
  onDownloadUrl,
  onAudioGenerated,
  onApplyHuashuStyle,
  onApplyDrawingStyle,
  onApplyExplainerChannel,
  onInsertDrawingSlide,
  onNotify,
}) => {
  const [mode, setMode] = useState<CineticVideoMode>('slides');
  const [config, setConfig] = useState<CineticFilmConfig>(DEFAULT_CINETIC_CONFIG);
  const [showLintDetails, setShowLintDetails] = useState(false);
  const [isExportingSheet, setIsExportingSheet] = useState(false);
  const [isConvertingMp4, setIsConvertingMp4] = useState(false);
  const [isMixingWav, setIsMixingWav] = useState(false);
  const [isMixingFoley, setIsMixingFoley] = useState(false);
  const [isRenderingDrawPng, setIsRenderingDrawPng] = useState(false);
  const [renderingSceneId, setRenderingSceneId] = useState<string | null>(null);
  const [isExportingAllSlides, setIsExportingAllSlides] = useState(false);

  // Creative from-scratch state
  const [sceneCount, setSceneCount] = useState<number>(6);
  const [styleNote, setStyleNote] = useState<string>('');
  const [videoAiModel, setVideoAiModel] = useState<string>(selectedAiModel || 'auto');
  const [isGeneratingStoryboard, setIsGeneratingStoryboard] = useState(false);
  const [isGeneratingSyncedAudio, setIsGeneratingSyncedAudio] = useState(false);
  const [storyboard, setStoryboard] = useState<CineticCreativeStoryboard | null>(null);
  const [expandedSceneId, setExpandedSceneId] = useState<string | null>(null);

  useEffect(() => {
    setVideoAiModel(selectedAiModel || 'auto');
  }, [selectedAiModel]);

  // Scene topic AI image & internet image picker state
  const [imageBusySceneId, setImageBusySceneId] = useState<string | null>(null);
  const [freeImageEngine, setFreeImageEngine] = useState<FreeImageEngineId>('auto');
  const [freeVideoModel, setFreeVideoModel] = useState<FreeVideoModelId>('auto');
  const [videoBusySceneId, setVideoBusySceneId] = useState<string | null>(null);
  const [sceneVideoClips, setSceneVideoClips] = useState<Record<string, GeneratedFreeVideoClip>>({});
  const [isBatchGeneratingImages, setIsBatchGeneratingImages] = useState(false);
  const [batchImageProgress, setBatchImageProgress] = useState('');
  const [webPickerSceneId, setWebPickerSceneId] = useState<string | null>(null);
  const [webQuery, setWebQuery] = useState('');
  const [webUrlInput, setWebUrlInput] = useState('');
  const [webResults, setWebResults] = useState<WebImageSearchResult[]>([]);
  const [isSearchingWeb, setIsSearchingWeb] = useState(false);
  const [isFetchingUrlId, setIsFetchingUrlId] = useState<string | null>(null);

  const usableSources = useMemo(
    () => sources.filter((s) => (s.content || '').trim().length > 0),
    [sources]
  );

  const activeItems = useMemo(
    () =>
      mode === 'creative_sources' && storyboard
        ? creativeStoryboardToSlidesLike(storyboard)
        : slides,
    [mode, storyboard, slides]
  );

  const activeTitle =
    mode === 'creative_sources' && storyboard?.filmTitle
      ? storyboard.filmTitle
      : courseTitle;

  const timeline = useMemo(
    () => buildCineticTimeline(activeItems, undefined, config),
    [activeItems, config]
  );

  const lintReport = useMemo(
    () => lintCineticFilm(activeItems, config, hasAudio),
    [activeItems, config, hasAudio]
  );

  const handleGenerateCreativeStoryboard = async () => {
    if (usableSources.length === 0 && !courseTitle.trim() && !styleNote.trim()) {
      onNotify?.(
        isRtl
          ? 'اكتب موضوعاً أو توجيهاً إبداعياً أو أضف مصدراً واحداً على الأقل.'
          : 'Enter a topic, creative prompt, or add at least one readable source.',
        true
      );
      return;
    }

    setIsGeneratingStoryboard(true);
    try {
      const resp = await fetch('/api/courses/generate-creative-video-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: courseTitle,
          language: language || (isRtl ? 'ar' : 'en'),
          pace: config.pace,
          sceneCount,
          targetDurationSec: config.targetDurationSec ?? 0,
          styleNote: styleNote.trim(),
          explainerChannel: config.explainerChannel ?? 'kurzgesagt',
          aspectRatio: config.explainerAspect ?? '16:9',
          model: videoAiModel,
          sources: usableSources,
        }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        throw new Error(data.error || `HTTP ${resp.status}`);
      }
      if (!Array.isArray(data.scenes) || data.scenes.length === 0) {
        throw new Error(
          isRtl ? 'لم يرجع الذكاء الاصطناعي مشاهد إبداعية، أعد المحاولة.' : 'AI returned no creative scenes.'
        );
      }

      const next: CineticCreativeStoryboard = {
        filmTitle: String(data.filmTitle || courseTitle || styleNote.trim() || 'Explainer Film'),
        filmSubtitle: String(data.filmSubtitle || ''),
        scenes: data.scenes as CineticCreativeScene[],
        sourceCountUsed: Number(data.sourceCountUsed) || usableSources.length,
        modelUsed: typeof data.modelUsed === 'string' ? data.modelUsed : undefined,
      };
      setStoryboard(next);
      setExpandedSceneId(next.scenes[0]?.id ?? null);
      onNotify?.(
        isRtl
          ? `تم توليد ستوري بورد إبداعي (${next.scenes.length} مشاهد)${next.sourceCountUsed > 0 ? ` من ${next.sourceCountUsed} مصدر` : ''}${next.modelUsed ? ` · ${next.modelUsed}` : ''}!`
          : `Generated creative storyboard (${next.scenes.length} scenes)${next.sourceCountUsed > 0 ? ` from ${next.sourceCountUsed} source(s)` : ''}!`
      );
    } catch (err) {
      onNotify?.(
        err instanceof Error ? err.message : isRtl ? 'فشل توليد المشاهد الإبداعية.' : 'Creative storyboard generation failed.',
        true
      );
    } finally {
      setIsGeneratingStoryboard(false);
    }
  };

  const handleGenerateSyncedAudio = async () => {
    if (!storyboard || storyboard.scenes.length === 0) {
      onNotify?.(
        isRtl ? 'ولّد الستوري بورد الإبداعي أولاً قبل توليد الصوت المتزامن.' : 'Generate a creative storyboard first.',
        true
      );
      return;
    }
    const narrationScript = storyboard.scenes
      .map((s) => (s.narration || s.subtitle || s.headline).trim())
      .filter(Boolean)
      .join(' ... ');
    if (!narrationScript) {
      onNotify?.(isRtl ? 'لا يوجد نص سرد لتوليد الصوت.' : 'No narration text found in scenes.', true);
      return;
    }

    setIsGeneratingSyncedAudio(true);
    try {
      const resp = await fetch('/api/courses/generate-audio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'narration',
          language: language || (isRtl ? 'ar' : 'en'),
          text: narrationScript.slice(0, 16000),
        }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data.audioBase64) {
        throw new Error(data.error || `HTTP ${resp.status}`);
      }
      const mime = String(data.mimeType || 'audio/wav');
      const dataUrl = `data:${mime};base64,${data.audioBase64}`;
      const bin = atob(String(data.audioBase64));
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const blobUrl = URL.createObjectURL(new Blob([bytes], { type: mime }));
      onAudioGenerated?.(dataUrl, blobUrl);
      onNotify?.(
        isRtl
          ? 'تم توليد التعليق الصوتي الطويل وربطه للمزامنة التلقائية مع مشاهد الفيلم!'
          : 'Synthesized extended narration audio and linked it for automatic scene sync!'
      );
    } catch (err) {
      onNotify?.(
        err instanceof Error ? err.message : isRtl ? 'فشل توليد الصوت المتزامن.' : 'Synced audio generation failed.',
        true
      );
    } finally {
      setIsGeneratingSyncedAudio(false);
    }
  };

  const handleUpdateSceneField = (
    sceneId: string,
    field: 'headline' | 'subtitle' | 'narration',
    value: string
  ) => {
    setStoryboard((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        scenes: prev.scenes.map((sc) =>
          sc.id === sceneId ? { ...sc, [field]: value } : sc
        ),
      };
    });
  };

  const handleUpdateScenePatch = (sceneId: string, patch: Partial<CineticCreativeScene>) => {
    setStoryboard((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        scenes: prev.scenes.map((sc) => (sc.id === sceneId ? { ...sc, ...patch } : sc)),
      };
    });
  };

  const handleUpdateSceneVisualKind = (sceneId: string, visualKind: ExplainerVisualKind) => {
    setStoryboard((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        scenes: prev.scenes.map((sc) => {
          if (sc.id !== sceneId) return sc;
          const base = resolveSceneVisualSpec(sc, config.explainerChannel);
          return {
            ...sc,
            visualSpec: { ...base, visualKind },
          };
        }),
      };
    });
  };

  const handleUpdateSceneHighlightAndCode = (
    sceneId: string,
    patch: { highlightTerm?: string; equationOrCode?: string }
  ) => {
    setStoryboard((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        scenes: prev.scenes.map((sc) => {
          if (sc.id !== sceneId) return sc;
          const base = resolveSceneVisualSpec(sc, config.explainerChannel);
          return {
            ...sc,
            visualSpec: {
              ...base,
              highlightTerm:
                patch.highlightTerm !== undefined ? patch.highlightTerm : base.highlightTerm,
              equationOrCode:
                patch.equationOrCode !== undefined ? patch.equationOrCode : base.equationOrCode,
            },
          };
        }),
      };
    });
  };

  const handleAddBlankScene = () => {
    const idx = (storyboard?.scenes.length ?? 0) + 1;
    const newId = `cs_manual_${Date.now()}_${idx}`;
    const newScene: CineticCreativeScene = {
      id: newId,
      act: `ACT ${String(idx).padStart(2, '0')}`,
      kicker: isRtl ? 'مشهد مخصص' : 'CUSTOM SCENE',
      headline: isRtl ? `فكرة المشهد ${idx}` : `Scene ${idx} Headline`,
      subtitle: isRtl ? 'وصف بصري موجز للمشهد قابل للتعديل الحر.' : 'Editable visual subtitle for this scene.',
      narration: isRtl ? 'نص السرد الصوتي لهذا المشهد.' : 'Spoken voiceover narration for this scene.',
      sourceRef: usableSources.length > 0 ? 'S1' : 'TOPIC',
      layout: 'hero_kinetic',
      bullets: isRtl
        ? ['نقطة أولى', 'نقطة ثانية', 'نقطة ثالثة']
        : ['First point', 'Second point', 'Third point'],
      accentShift: 'primary',
      durationSec: 6,
    };
    setStoryboard((prev) => {
      if (!prev) {
        return {
          filmTitle: courseTitle || styleNote.trim() || (isRtl ? 'فيلم Explainer مخصص' : 'Custom Explainer Film'),
          filmSubtitle: styleNote.trim(),
          scenes: [newScene],
          sourceCountUsed: usableSources.length,
        };
      }
      if (prev.scenes.length >= 24) return prev;
      return { ...prev, scenes: [...prev.scenes, newScene] };
    });
    setExpandedSceneId(newId);
  };

  const handleDuplicateScene = (sceneId: string) => {
    setStoryboard((prev) => {
      if (!prev || prev.scenes.length >= 24) return prev;
      const idx = prev.scenes.findIndex((s) => s.id === sceneId);
      if (idx < 0) return prev;
      const clone: CineticCreativeScene = {
        ...prev.scenes[idx],
        id: `cs_dup_${Date.now()}`,
        act: `ACT ${String(idx + 2).padStart(2, '0')}`,
      };
      const next = [...prev.scenes];
      next.splice(idx + 1, 0, clone);
      return { ...prev, scenes: next };
    });
  };

  const handleMoveScene = (sceneId: string, dir: -1 | 1) => {
    setStoryboard((prev) => {
      if (!prev) return prev;
      const idx = prev.scenes.findIndex((s) => s.id === sceneId);
      const target = idx + dir;
      if (idx < 0 || target < 0 || target >= prev.scenes.length) return prev;
      const next = [...prev.scenes];
      const [item] = next.splice(idx, 1);
      next.splice(target, 0, item);
      return { ...prev, scenes: next };
    });
  };

  const handleDeleteScene = (sceneId: string) => {
    setStoryboard((prev) => {
      if (!prev) return prev;
      const filtered = prev.scenes.filter((sc) => sc.id !== sceneId);
      return filtered.length > 0 ? { ...prev, scenes: filtered } : null;
    });
  };

  const handleGenerateSceneAiImage = async (sc: CineticCreativeScene) => {
    setImageBusySceneId(sc.id);
    try {
      const styleHint = [
        styleNote.trim(),
        config.explainerChannel && config.explainerChannel !== 'none'
          ? `${config.explainerChannel} visual style`
          : '',
      ]
        .filter(Boolean)
        .join(', ');
      const res = await generateTopicImageDataUrl({
        topic: sc.headline || storyboard?.filmTitle || courseTitle,
        subtitle: sc.subtitle,
        styleNote: styleHint,
        aspectRatio: config.explainerAspect ?? '16:9',
        imageEngine: freeImageEngine,
      });
      handleUpdateScenePatch(sc.id, {
        backgroundImageDataUrl: res.dataUrl,
        imageAttribution: res.attribution || res.provider,
      });
      onNotify?.(
        isRtl
          ? `تم توليد صورة مناسبة للمشهد "${sc.headline.slice(0, 32)}"!`
          : `Generated topic image for "${sc.headline.slice(0, 32)}"!`
      );
    } catch (err) {
      onNotify?.(
        err instanceof Error ? err.message : isRtl ? 'فشل توليد صورة المشهد.' : 'Scene image generation failed.',
        true
      );
    } finally {
      setImageBusySceneId(null);
    }
  };

  const handleGenerateSceneFreeVideo = async (sc: CineticCreativeScene) => {
    setVideoBusySceneId(sc.id);
    try {
      const prompt = [sc.headline, sc.subtitle, sc.narration].filter(Boolean).join('. ').slice(0, 460);
      const clip = await generateFreeAiVideoClip({
        prompt,
        model: freeVideoModel,
        aspectRatio:
          config.explainerAspect === '9:16' || config.explainerAspect === '1:1'
            ? config.explainerAspect
            : '16:9',
        durationSec: 3,
      });
      setSceneVideoClips((prev) => ({ ...prev, [sc.id]: clip }));
      onNotify?.(
        isRtl
          ? `تم توليد مقطع فيديو AI (${clip.provider}) للمشهد "${sc.headline.slice(0, 28)}"!`
          : `Generated AI video clip (${clip.provider}) for "${sc.headline.slice(0, 28)}"!`
      );
    } catch (err) {
      onNotify?.(
        err instanceof Error
          ? err.message
          : isRtl
            ? 'تعذّر توليد الفيديو حالياً — مساحات ZeroGPU مزدحمة مؤقتاً.'
            : 'Free AI video Spaces are currently busy.',
        true
      );
    } finally {
      setVideoBusySceneId(null);
    }
  };

  const handleBatchGenerateSceneImages = async () => {
    if (!storyboard || storyboard.scenes.length === 0) return;
    setIsBatchGeneratingImages(true);
    let doneCount = 0;
    const targets = storyboard.scenes;
    try {
      const styleHint = [
        styleNote.trim(),
        config.explainerChannel && config.explainerChannel !== 'none'
          ? `${config.explainerChannel} visual style`
          : '',
      ]
        .filter(Boolean)
        .join(', ');
      for (let i = 0; i < targets.length; i++) {
        const sc = targets[i];
        setBatchImageProgress(`${i + 1}/${targets.length}`);
        try {
          const res = await generateTopicImageDataUrl({
            topic: sc.headline || storyboard.filmTitle || courseTitle,
            subtitle: sc.subtitle,
            styleNote: styleHint,
            aspectRatio: config.explainerAspect ?? '16:9',
            imageEngine: freeImageEngine,
          });
          handleUpdateScenePatch(sc.id, {
            backgroundImageDataUrl: res.dataUrl,
            imageAttribution: res.attribution || res.provider,
          });
          doneCount++;
        } catch {
          // continue generating remaining scenes
        }
      }
      onNotify?.(
        isRtl
          ? `تم تزويد ${doneCount} من ${targets.length} مشهد بصور مناسبة للموضوع!`
          : `Generated topic images for ${doneCount} of ${targets.length} scenes!`
      );
    } finally {
      setIsBatchGeneratingImages(false);
      setBatchImageProgress('');
    }
  };

  const runWebImageSearch = async (queryText: string) => {
    const q = queryText.trim();
    if (!q) return;
    setIsSearchingWeb(true);
    try {
      const results = await searchWebImages({
        query: q,
        language: language || (isRtl ? 'ar' : 'en'),
        limit: 9,
      });
      setWebResults(results);
      if (results.length === 0) {
        onNotify?.(
          isRtl ? 'لم يتم العثور على صور مطابقة، جرّب كلمات بحث أخرى.' : 'No web photos matched, try different keywords.',
          true
        );
      }
    } catch (err) {
      onNotify?.(
        err instanceof Error ? err.message : isRtl ? 'فشل البحث في الإنترنت.' : 'Web image search failed.',
        true
      );
    } finally {
      setIsSearchingWeb(false);
    }
  };

  const handleOpenWebPickerForScene = (sc: CineticCreativeScene) => {
    if (webPickerSceneId === sc.id) {
      setWebPickerSceneId(null);
      return;
    }
    const seedQuery = sc.headline || storyboard?.filmTitle || courseTitle || '';
    setWebPickerSceneId(sc.id);
    setWebQuery(seedQuery);
    setWebUrlInput('');
    setWebResults([]);
    if (seedQuery.trim()) {
      void runWebImageSearch(seedQuery);
    }
  };

  const handlePickWebImageForScene = async (sceneId: string, item: WebImageSearchResult) => {
    setIsFetchingUrlId(item.id);
    try {
      let fetched;
      try {
        fetched = await fetchImageUrlAsDataUrl(item.fullUrl);
      } catch {
        fetched = await fetchImageUrlAsDataUrl(item.thumbUrl);
      }
      handleUpdateScenePatch(sceneId, {
        backgroundImageDataUrl: fetched.dataUrl,
        imageAttribution: item.attribution || item.source,
      });
      setWebPickerSceneId(null);
      onNotify?.(
        isRtl ? `تم جلب الصورة من ${item.source} وإرفاقها بالمشهد!` : `Fetched photo from ${item.source} into scene!`
      );
    } catch (err) {
      onNotify?.(
        err instanceof Error ? err.message : isRtl ? 'فشل تنزيل الصورة المحددة.' : 'Failed to fetch selected photo.',
        true
      );
    } finally {
      setIsFetchingUrlId(null);
    }
  };

  const handleFetchDirectUrlForScene = async (sceneId: string) => {
    const raw = webUrlInput.trim();
    if (!raw) return;
    setIsFetchingUrlId('direct');
    try {
      const fetched = await fetchImageUrlAsDataUrl(raw);
      handleUpdateScenePatch(sceneId, {
        backgroundImageDataUrl: fetched.dataUrl,
        imageAttribution: 'Web URL',
      });
      setWebUrlInput('');
      setWebPickerSceneId(null);
      onNotify?.(
        isRtl ? 'تم جلب الصورة من الرابط وإرفاقها بالمشهد!' : 'Fetched image from URL into scene!'
      );
    } catch (err) {
      onNotify?.(
        err instanceof Error ? err.message : isRtl ? 'تعذر جلب الصورة من الرابط.' : 'Failed to load image URL.',
        true
      );
    } finally {
      setIsFetchingUrlId(null);
    }
  };

  const handleRenderClick = () => {
    if (mode === 'creative_sources') {
      if (!storyboard || storyboard.scenes.length === 0) {
        onNotify?.(
          isRtl
            ? 'ولّد الستوري بورد الإبداعي من المصادر أولاً قبل الإنتاج.'
            : 'Generate a creative storyboard from your sources first before rendering.',
          true
        );
        return;
      }
      onRender(config, 'creative_sources', storyboard);
      return;
    }
    onRender(config, 'slides', null);
  };

  const handleExportContactSheet = async () => {
    if (mode === 'creative_sources') {
      if (!storyboard || storyboard.scenes.length === 0) {
        onNotify?.(
          isRtl
            ? 'ولّد الستوري بورد الإبداعي أولاً لتصدير لوحة اللقطات.'
            : 'Generate a creative storyboard first to export contact sheet.',
          true
        );
        return;
      }
      setIsExportingSheet(true);
      try {
        const sheet = await generateCreativeContactSheet(storyboard, config, hasAudio, isRtl);
        onDownloadUrl(sheet.url, `${safeSlug}_creative_contact_sheet.png`);
        setTimeout(() => URL.revokeObjectURL(sheet.url), 1500);
        onNotify?.(
          isRtl ? 'تم تصدير لوحة اللقطات الإبداعية (PNG)!' : 'Exported creative contact sheet PNG!'
        );
      } catch (err) {
        onNotify?.(err instanceof Error ? err.message : 'Contact sheet export failed.', true);
      } finally {
        setIsExportingSheet(false);
      }
      return;
    }

    if (slides.length === 0) {
      onNotify?.(
        isRtl ? 'ابنِ شرائح المقرر أولاً لتصدير لوحة اللقطات.' : 'Build course slides first to export contact sheet.',
        true
      );
      return;
    }
    setIsExportingSheet(true);
    try {
      const sheet = await generateCineticContactSheet(
        slides,
        presentation,
        config,
        courseTitle,
        hasAudio,
        isRtl
      );
      onDownloadUrl(sheet.url, `${safeSlug}_cinetic_contact_sheet.png`);
      setTimeout(() => URL.revokeObjectURL(sheet.url), 1500);
      onNotify?.(
        isRtl ? 'تم تصدير لوحة اللقطات (Contact Sheet PNG) بنجاح!' : 'Exported Cinetic Contact Sheet PNG!'
      );
    } catch (err) {
      onNotify?.(err instanceof Error ? err.message : 'Contact sheet export failed.', true);
    } finally {
      setIsExportingSheet(false);
    }
  };

  const handleExportRemotion = () => {
    if (activeItems.length === 0) {
      onNotify?.(
        mode === 'creative_sources'
          ? isRtl
            ? 'ولّد الستوري بورد الإبداعي أولاً لتصدير كود Remotion.'
            : 'Generate a creative storyboard first to export Remotion code.'
          : isRtl
            ? 'ابنِ شرائح المقرر أولاً لتصدير كود Remotion.'
            : 'Build course slides first to export Remotion code.',
        true
      );
      return;
    }
    const code = generateCineticRemotionCode(activeTitle, activeItems, config, isRtl);
    downloadTextFile(
      code,
      `${safeSlug}_${mode === 'creative_sources' ? 'CreativeFilm' : 'CineticCourseFilm'}.tsx`,
      'text/typescript;charset=utf-8'
    );
    onNotify?.(
      isRtl
        ? 'تم تنزيل ملف Remotion (.tsx) القابل للتعديل!'
        : 'Downloaded editable Remotion (.tsx) composition!'
    );
  };

  const handleExportHtmlPlayer = () => {
    if (activeItems.length === 0) {
      onNotify?.(
        mode === 'creative_sources'
          ? isRtl
            ? 'ولّد الستوري بورد الإبداعي أولاً لتصدير مشغّل HTML.'
            : 'Generate a creative storyboard first to export HTML player.'
          : isRtl
            ? 'ابنِ شرائح المقرر أولاً لتصدير مشغل HTML التفاعلي.'
            : 'Build course slides first to export HTML player.',
        true
      );
      return;
    }
    const html = generateCineticHtmlPlayer(activeTitle, activeItems, config, isRtl);
    downloadTextFile(
      html,
      `${safeSlug}_${mode === 'creative_sources' ? 'creative' : 'cinetic'}_player.html`,
      'text/html;charset=utf-8'
    );
    onNotify?.(
      isRtl
        ? 'تم تنزيل مشغّل Cinetic التفاعلي (HTML)!'
        : 'Downloaded standalone interactive Cinetic HTML player!'
    );
  };

  const lintColorClass =
    lintReport.grade === 'A'
      ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
      : lintReport.grade === 'B'
        ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800'
        : 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800';

  return (
    <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Video className="w-4 h-4 text-purple-600" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {isRtl ? 'إنتاج فيديو Cinetic السينمائي (HD WebM)' : 'Cinetic Motion Video Studio (HD WebM)'}
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setShowLintDetails((v) => !v)}
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[11px] font-bold ${lintColorClass}`}
        >
          <Sparkles className="w-3 h-3" />
          <span>
            {isRtl
              ? `فحص الفيلم ${lintReport.score}/100 (${lintReport.grade})`
              : `Film Lint ${lintReport.score}/100 (${lintReport.grade})`}
          </span>
        </button>
      </div>

      {/* Mode Switcher: Produced Slides vs Creative From-Scratch from Sources */}
      <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
        <button
          type="button"
          onClick={() => setMode('slides')}
          className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-[11px] font-bold transition-colors ${
            mode === 'slides'
              ? 'bg-white dark:bg-slate-900 text-purple-700 dark:text-purple-300 shadow-sm border border-purple-200 dark:border-purple-800/60'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>{isRtl ? 'من الشرائح المنتجة' : 'From Slides'}</span>
        </button>
        <button
          type="button"
          onClick={() => setMode('creative_sources')}
          className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-[11px] font-bold transition-colors ${
            mode === 'creative_sources'
              ? 'bg-white dark:bg-slate-900 text-purple-700 dark:text-purple-300 shadow-sm border border-purple-200 dark:border-purple-800/60'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <Wand2 className="w-3.5 h-3.5" />
          <span>{isRtl ? 'توليد إبداعي من المصادر' : 'Creative from Sources'}</span>
        </button>
      </div>

      {/* Film Target Duration Selector (up to 5 minutes / 300s) */}
      <div className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-100">
            <Clock className="w-3.5 h-3.5 text-purple-600" />
            <span>
              {isRtl ? 'مدة الفيديو المستهدفة (حتى 5 دقائق)' : 'Target Video Duration (up to 5 min)'}
            </span>
          </div>
          <span className="font-mono font-bold text-purple-700 dark:text-purple-300">
            {config.targetDurationSec && config.targetDurationSec > 0
              ? `${Math.floor(config.targetDurationSec / 60)}:${String(config.targetDurationSec % 60).padStart(2, '0')} (${config.targetDurationSec}s)`
              : `${isRtl ? 'تلقائي' : 'Auto'} · ${timeline.totalSec.toFixed(0)}s`}
          </span>
        </div>
        <div className="flex flex-wrap gap-1">
          {COURSE_DURATION_PRESETS.map((preset) => {
            const active = (config.targetDurationSec ?? 0) === preset.seconds;
            return (
              <button
                key={preset.seconds}
                type="button"
                onClick={() => {
                  setConfig((c) => ({ ...c, targetDurationSec: preset.seconds }));
                  if (preset.seconds > 0 && mode === 'creative_sources') {
                    setSceneCount(preset.recommendedScenes);
                  }
                }}
                className={`px-2.5 py-1 rounded-full border text-[10px] font-bold transition-colors ${
                  active
                    ? 'bg-purple-600 text-white border-purple-600'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-purple-400'
                }`}
              >
                {isRtl ? preset.labelAr : preset.labelEn}
              </button>
            );
          })}
        </div>
        {(config.targetDurationSec ?? 0) > 0 && (
          <div className="flex items-center gap-2 text-[10px] text-slate-600 dark:text-slate-400">
            <span className="shrink-0">30s</span>
            <input
              type="range"
              min={30}
              max={MAX_VIDEO_DURATION_SEC}
              step={15}
              value={config.targetDurationSec ?? 60}
              onChange={(e) =>
                setConfig((c) => ({ ...c, targetDurationSec: Number(e.target.value) }))
              }
              className="w-full accent-purple-600"
            />
            <span className="shrink-0">5:00</span>
          </div>
        )}
      </div>

      {/* Creative From-Scratch Builder */}
      {mode === 'creative_sources' && (
        <div className="p-3 rounded-xl border border-purple-200/70 dark:border-purple-900/60 bg-purple-50/40 dark:bg-purple-950/20 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span className="font-bold text-purple-900 dark:text-purple-200">
              {usableSources.length > 0
                ? isRtl
                  ? `إخراج حر ومرن من الصفر مربوط بـ (${usableSources.length} مصدر)`
                  : `Free Creative Film Synthesis grounded in ${usableSources.length} source(s)`
                : isRtl
                  ? 'إخراج حر من موضوعك أو برومبتك مباشرة (حتى 24 مشهداً)'
                  : 'Free Creative Topic / Prompt Storyboard (up to 24 scenes)'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <input
              type="text"
              value={styleNote}
              onChange={(e) => setStyleNote(e.target.value)}
              placeholder={
                isRtl
                  ? 'موضوع الفيلم أو التوجيه الإبداعي الحر (مثال: وثائقي عن الثقوب السوداء بأسلوب Kurzgesagt)...'
                  : 'Topic or creative prompt (e.g. documentary on black holes, storytelling pace)...'
              }
              className="sm:col-span-2 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
            />
            <select
              value={sceneCount}
              onChange={(e) => setSceneCount(Number(e.target.value))}
              className="px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
            >
              {[4, 6, 8, 10, 12, 16, 20, 24].map((cnt) => (
                <option key={cnt} value={cnt}>
                  {isRtl ? `${cnt} مشاهد` : `${cnt} Scenes`}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-1.5 text-[11px] font-semibold text-purple-900 dark:text-purple-200">
              <span>{isRtl ? 'نموذج الذكاء المجاني:' : 'Free AI Model:'}</span>
              <select
                value={videoAiModel}
                onChange={(e) => setVideoAiModel(e.target.value)}
                className="px-2.5 py-1 rounded-xl border border-purple-200 dark:border-purple-800 bg-white dark:bg-slate-900 text-[11px] text-slate-900 dark:text-slate-100 max-w-[270px]"
              >
                {FREE_AI_MODEL_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {isRtl ? opt.labelAr : opt.labelEn}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void handleGenerateCreativeStoryboard()}
              disabled={isGeneratingStoryboard}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-purple-600 hover:bg-purple-700 disabled:opacity-60 text-white text-xs font-bold"
            >
              {isGeneratingStoryboard ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : storyboard ? (
                <RefreshCw className="w-3.5 h-3.5" />
              ) : (
                <Wand2 className="w-3.5 h-3.5" />
              )}
              <span>
                {isGeneratingStoryboard
                  ? isRtl
                    ? 'جارٍ الإخراج الإبداعي…'
                    : 'Directing scenes…'
                  : storyboard
                    ? isRtl
                      ? 'إعادة توليد الستوري بورد'
                      : 'Regenerate Storyboard'
                    : isRtl
                      ? 'توليد ستوري بورد إبداعي'
                      : 'Generate Creative Storyboard'}
              </span>
            </button>
            <button
              type="button"
              onClick={handleAddBlankScene}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-purple-300 dark:border-purple-700 bg-white dark:bg-slate-900 hover:bg-purple-100 dark:hover:bg-purple-950/40 text-purple-800 dark:text-purple-200 text-xs font-bold"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isRtl ? 'إضافة مشهد يدوي' : 'Add Scene'}</span>
            </button>
            {storyboard && onAudioGenerated && (
              <button
                type="button"
                onClick={() => void handleGenerateSyncedAudio()}
                disabled={isGeneratingSyncedAudio}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/30 hover:bg-emerald-100 dark:hover:bg-emerald-950/50 disabled:opacity-60 text-emerald-800 dark:text-emerald-200 text-xs font-bold"
              >
                {isGeneratingSyncedAudio ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Mic className="w-3.5 h-3.5" />
                )}
                <span>
                  {isGeneratingSyncedAudio
                    ? isRtl
                      ? 'جارٍ توليد الصوت الطويل…'
                      : 'Synthesizing extended voice…'
                    : isRtl
                      ? 'توليد صوت سرد متزامن'
                      : 'Generate Synced Voice'}
                </span>
              </button>
            )}
            {storyboard && storyboard.scenes.length > 0 && (
              <>
                <select
                  value={freeImageEngine}
                  onChange={(e) => setFreeImageEngine(e.target.value as FreeImageEngineId)}
                  aria-label={isRtl ? 'نموذج الصور المجاني' : 'Free image model'}
                  className="px-2 py-1.5 rounded-full border border-sky-200 dark:border-sky-800 bg-white dark:bg-slate-900 text-[11px] font-semibold max-w-[190px]"
                >
                  {FREE_IMAGE_ENGINE_OPTIONS.map((eng) => (
                    <option key={eng.id} value={eng.id}>
                      {isRtl ? eng.labelAr : eng.labelEn}
                    </option>
                  ))}
                </select>
                <select
                  value={freeVideoModel}
                  onChange={(e) => setFreeVideoModel(e.target.value as FreeVideoModelId)}
                  aria-label={isRtl ? 'نموذج الفيديو المجاني' : 'Free video model'}
                  className="px-2 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-800 bg-white dark:bg-slate-900 text-[11px] font-semibold max-w-[190px]"
                >
                  {FREE_VIDEO_MODEL_OPTIONS.map((vm) => (
                    <option key={vm.id} value={vm.id}>
                      {isRtl ? vm.labelAr : vm.labelEn}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => void handleBatchGenerateSceneImages()}
                  disabled={isBatchGeneratingImages}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-sky-300 dark:border-sky-700 bg-sky-50 dark:bg-sky-950/30 hover:bg-sky-100 dark:hover:bg-sky-950/50 disabled:opacity-60 text-sky-800 dark:text-sky-200 text-xs font-bold"
                >
                  {isBatchGeneratingImages ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {isBatchGeneratingImages
                      ? isRtl
                        ? `توليد صور المشاهد (${batchImageProgress})…`
                        : `Generating images (${batchImageProgress})…`
                      : isRtl
                        ? 'توليد صور كل المشاهد (AI)'
                        : 'Generate AI Scene Photos'}
                  </span>
                </button>
              </>
            )}
            {storyboard?.modelUsed && (
              <span className="text-[10px] font-mono text-purple-700 dark:text-purple-300">
                {storyboard.modelUsed}
              </span>
            )}
          </div>

          {storyboard && storyboard.scenes.length > 0 && (
            <div className="space-y-1.5 max-h-96 overflow-y-auto pr-1">
              {storyboard.scenes.map((sc, scIdx) => {
                const vSpec = resolveSceneVisualSpec(sc, config.explainerChannel);
                const vLabel = EXPLAINER_VISUAL_KIND_LABELS[vSpec.visualKind];
                const isBusy = renderingSceneId === sc.id;
                const isExpanded = expandedSceneId === sc.id;
                const activeCh: ExplainerChannelId =
                  config.explainerChannel && config.explainerChannel !== 'none'
                    ? config.explainerChannel
                    : 'kurzgesagt';
                return (
                  <div
                    key={sc.id}
                    className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px]">
                      <div className="flex flex-wrap items-center gap-1.5 font-mono text-purple-700 dark:text-purple-300">
                        <span className="font-bold">{sc.act}</span>
                        <span>·</span>
                        <span>
                          {isRtl
                            ? CREATIVE_LAYOUT_LABELS[sc.layout]?.ar || sc.layout
                            : CREATIVE_LAYOUT_LABELS[sc.layout]?.en || sc.layout}
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/50 text-indigo-800 dark:text-indigo-200 font-semibold font-sans">
                          {isRtl ? vLabel?.ar : vLabel?.en}
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-purple-100 dark:bg-purple-900/50 text-purple-800 dark:text-purple-200 font-bold">
                          [{sc.sourceRef}]
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setExpandedSceneId(isExpanded ? null : sc.id)}
                          className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md border font-bold ${
                            isExpanded
                              ? 'bg-purple-600 text-white border-purple-600'
                              : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                          title={isRtl ? 'تخصيص تخطيط ورسم وصوت المشهد' : 'Customize layout, diagram & narration'}
                        >
                          <Sliders className="w-2.5 h-2.5" />
                          <span>{isRtl ? 'تخصيص' : 'Edit'}</span>
                        </button>
                        <button
                          type="button"
                          disabled={scIdx === 0}
                          onClick={() => handleMoveScene(sc.id, -1)}
                          className="p-0.5 text-slate-400 hover:text-slate-700 disabled:opacity-30"
                          title={isRtl ? 'تحريك لأعلى' : 'Move up'}
                        >
                          <ArrowUp className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          disabled={scIdx === storyboard.scenes.length - 1}
                          onClick={() => handleMoveScene(sc.id, 1)}
                          className="p-0.5 text-slate-400 hover:text-slate-700 disabled:opacity-30"
                          title={isRtl ? 'تحريك لأسفل' : 'Move down'}
                        >
                          <ArrowDown className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDuplicateScene(sc.id)}
                          className="p-0.5 text-slate-400 hover:text-purple-600"
                          title={isRtl ? 'تكرار المشهد' : 'Duplicate scene'}
                        >
                          <Copy className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => {
                            setRenderingSceneId(sc.id);
                            void renderExplainerSceneImagePng(
                              sc,
                              activeCh,
                              config.explainerAspect ?? '16:9',
                              isRtl,
                              config.explainerAccentOverride
                            )
                              .then((res) => {
                                onDownloadUrl(res.url, `${safeSlug}_${sc.id}_${activeCh}.png`);
                                setTimeout(() => URL.revokeObjectURL(res.url), 1500);
                                onNotify?.(
                                  isRtl
                                    ? `تم توليد وتنزيل صورة المشهد ${sc.act}!`
                                    : `Generated & downloaded image for ${sc.act}!`
                                );
                              })
                              .catch((err) => {
                                onNotify?.(err instanceof Error ? err.message : 'Scene PNG failed.', true);
                              })
                              .finally(() => setRenderingSceneId(null));
                          }}
                          className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md border border-indigo-200 dark:border-indigo-700 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-200 hover:bg-indigo-100 font-bold disabled:opacity-50"
                          title={isRtl ? 'توليد صورة PNG لهذا المشهد' : 'Export scene image PNG'}
                        >
                          {isBusy ? <Loader2 className="w-2.5 h-2.5 animate-spin" /> : <Download className="w-2.5 h-2.5" />}
                          <span>PNG</span>
                        </button>
                        {onInsertDrawingSlide && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => {
                              setRenderingSceneId(sc.id);
                              void renderExplainerSceneImagePng(
                                sc,
                                activeCh,
                                '16:9',
                                isRtl,
                                config.explainerAccentOverride
                              )
                                .then((res) => {
                                  const slide = buildExplainerSlide(
                                    sc,
                                    res.dataUrl,
                                    activeCh,
                                    presentation.dimensions.width,
                                    presentation.dimensions.height
                                  );
                                  URL.revokeObjectURL(res.url);
                                  onInsertDrawingSlide(slide);
                                  onNotify?.(
                                    isRtl
                                      ? `تم إدراج شريحة "${sc.headline}" في عرضك!`
                                      : `Inserted explainer slide "${sc.headline}" into deck!`
                                  );
                                })
                                .catch((err) => {
                                  onNotify?.(err instanceof Error ? err.message : 'Slide insert failed.', true);
                                })
                                .finally(() => setRenderingSceneId(null));
                            }}
                            className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white font-bold disabled:opacity-50"
                            title={isRtl ? 'إدراج كشريحة في العرض التقديمي' : 'Insert scene as presentation slide'}
                          >
                            <ImagePlus className="w-2.5 h-2.5" />
                            <span>{isRtl ? 'شريحة' : 'Slide'}</span>
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={imageBusySceneId === sc.id}
                          onClick={() => void handleGenerateSceneAiImage(sc)}
                          className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md border border-sky-200 dark:border-sky-700 bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-200 hover:bg-sky-100 font-bold disabled:opacity-50"
                          title={isRtl ? 'توليد صورة AI مناسبة لموضوع المشهد' : 'Generate AI topic photo for scene'}
                        >
                          {imageBusySceneId === sc.id ? (
                            <Loader2 className="w-2.5 h-2.5 animate-spin" />
                          ) : (
                            <Sparkles className="w-2.5 h-2.5" />
                          )}
                          <span>{isRtl ? 'صورة AI' : 'AI Photo'}</span>
                        </button>
                        <button
                          type="button"
                          disabled={videoBusySceneId === sc.id}
                          onClick={() => void handleGenerateSceneFreeVideo(sc)}
                          className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md border border-teal-200 dark:border-teal-700 bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-200 hover:bg-teal-100 font-bold disabled:opacity-50"
                          title={isRtl ? 'توليد مقطع فيديو AI مجاني للمشهد' : 'Generate free AI video clip for scene'}
                        >
                          {videoBusySceneId === sc.id ? (
                            <Loader2 className="w-2.5 h-2.5 animate-spin" />
                          ) : (
                            <Film className="w-2.5 h-2.5" />
                          )}
                          <span>{isRtl ? 'فيديو AI' : 'AI Clip'}</span>
                        </button>
                        {sceneVideoClips[sc.id] && (
                          <a
                            href={sceneVideoClips[sc.id].dataUrl}
                            download={`scene-${scIdx + 1}-ai.${sceneVideoClips[sc.id].mimeType.includes('webm') ? 'webm' : 'mp4'}`}
                            className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-emerald-600 text-white font-bold"
                            title={isRtl ? 'تحميل مقطع الفيديو المولد' : 'Download generated AI clip'}
                          >
                            <Download className="w-2.5 h-2.5" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => handleOpenWebPickerForScene(sc)}
                          className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md border font-bold ${
                            webPickerSceneId === sc.id
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'border-emerald-200 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-200 hover:bg-emerald-100'
                          }`}
                          title={isRtl ? 'بحث وجلب صورة من الإنترنت أو رابط مباشر' : 'Search & fetch photo from Internet or URL'}
                        >
                          <Globe className="w-2.5 h-2.5" />
                          <span>{isRtl ? 'من النت' : 'Web'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteScene(sc.id)}
                          className="text-slate-400 hover:text-rose-500 p-0.5"
                          title={isRtl ? 'حذف المشهد' : 'Remove scene'}
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      {sc.backgroundImageDataUrl && (
                        <div className="relative shrink-0 w-16 h-10 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 group">
                          <img
                            src={sc.backgroundImageDataUrl}
                            alt={sc.headline}
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              handleUpdateScenePatch(sc.id, {
                                backgroundImageDataUrl: undefined,
                                imageAttribution: undefined,
                              })
                            }
                            className="absolute top-0.5 right-0.5 p-0.5 rounded-full bg-black/70 text-white opacity-85 hover:opacity-100"
                            title={isRtl ? 'إزالة صورة المشهد' : 'Clear scene image'}
                          >
                            <X className="w-2.5 h-2.5" />
                          </button>
                        </div>
                      )}
                      <div className="flex-1 min-w-0 space-y-0.5">
                        <input
                          type="text"
                          value={sc.headline}
                          onChange={(e) => handleUpdateSceneField(sc.id, 'headline', e.target.value)}
                          className="w-full px-2 py-1 rounded-lg border border-transparent hover:border-slate-200 focus:border-purple-400 dark:hover:border-slate-700 bg-transparent text-xs font-bold text-slate-900 dark:text-slate-100 focus:outline-none"
                        />
                        <input
                          type="text"
                          value={sc.subtitle}
                          onChange={(e) => handleUpdateSceneField(sc.id, 'subtitle', e.target.value)}
                          className="w-full px-2 py-0.5 rounded-lg border border-transparent hover:border-slate-200 focus:border-purple-400 dark:hover:border-slate-700 bg-transparent text-[11px] text-slate-600 dark:text-slate-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    {webPickerSceneId === sc.id && (
                      <div className="p-2 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/20 space-y-2 text-[11px]">
                        <div className="flex items-center gap-1.5">
                          <input
                            type="text"
                            value={webQuery}
                            onChange={(e) => setWebQuery(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                void runWebImageSearch(webQuery);
                              }
                            }}
                            placeholder={isRtl ? 'ابحث في الإنترنت عن صور للموضوع…' : 'Search Wikimedia / Openverse photos…'}
                            className="flex-1 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px]"
                          />
                          <button
                            type="button"
                            disabled={isSearchingWeb}
                            onClick={() => void runWebImageSearch(webQuery)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold disabled:opacity-60"
                          >
                            {isSearchingWeb ? <Loader2 className="w-3 h-3 animate-spin" /> : <Search className="w-3 h-3" />}
                            <span>{isRtl ? 'بحث' : 'Search'}</span>
                          </button>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Link2 className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                          <input
                            type="url"
                            value={webUrlInput}
                            onChange={(e) => setWebUrlInput(e.target.value)}
                            placeholder={isRtl ? 'أو الصق رابط صورة مباشر (https://...)' : 'Or paste direct image URL (https://...)'}
                            className="flex-1 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px]"
                          />
                          <button
                            type="button"
                            disabled={isFetchingUrlId === 'direct' || !webUrlInput.trim()}
                            onClick={() => void handleFetchDirectUrlForScene(sc.id)}
                            className="px-2.5 py-1 rounded-lg border border-emerald-400 bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-300 font-bold disabled:opacity-50"
                          >
                            {isFetchingUrlId === 'direct' ? '…' : isRtl ? 'جلب' : 'Fetch'}
                          </button>
                        </div>
                        {webResults.length > 0 && (
                          <div className="grid grid-cols-3 gap-1.5 max-h-44 overflow-y-auto">
                            {webResults.map((item) => (
                              <button
                                key={item.id}
                                type="button"
                                disabled={isFetchingUrlId === item.id}
                                onClick={() => void handlePickWebImageForScene(sc.id, item)}
                                className="relative rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 hover:border-emerald-500 bg-slate-100 dark:bg-slate-800 text-left group"
                                title={`${item.title} (${item.source})`}
                              >
                                <img
                                  src={item.thumbUrl}
                                  alt={item.title}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-16 object-cover"
                                />
                                <div className="px-1 py-0.5 text-[9px] truncate bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200">
                                  {item.source} · {item.title}
                                </div>
                                {isFetchingUrlId === item.id && (
                                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                    <Loader2 className="w-4 h-4 text-white animate-spin" />
                                  </div>
                                )}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {isExpanded && (
                      <div className="pt-2 mt-1 border-t border-slate-100 dark:border-slate-800 space-y-2 text-[11px]">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <label className="space-y-0.5">
                            <span className="block text-[10px] font-bold text-slate-500">
                              {isRtl ? 'التخطيط البصري للمشهد' : 'Scene Layout'}
                            </span>
                            <select
                              value={sc.layout}
                              onChange={(e) =>
                                handleUpdateScenePatch(sc.id, {
                                  layout: e.target.value as CineticCreativeLayout,
                                })
                              }
                              className="w-full px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[11px]"
                            >
                              {Object.entries(CREATIVE_LAYOUT_LABELS).map(([k, lbl]) => (
                                <option key={k} value={k}>
                                  {isRtl ? lbl.ar : lbl.en}
                                </option>
                              ))}
                            </select>
                          </label>
                          <label className="space-y-0.5">
                            <span className="block text-[10px] font-bold text-slate-500">
                              {isRtl ? 'نوع الرسم التوضيحي (Explainer Visual)' : 'Explainer Diagram Kind'}
                            </span>
                            <select
                              value={vSpec.visualKind}
                              onChange={(e) =>
                                handleUpdateSceneVisualKind(
                                  sc.id,
                                  e.target.value as ExplainerVisualKind
                                )
                              }
                              className="w-full px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[11px]"
                            >
                              {Object.entries(EXPLAINER_VISUAL_KIND_LABELS).map(([k, lbl]) => (
                                <option key={k} value={k}>
                                  {isRtl ? lbl.ar : lbl.en}
                                </option>
                              ))}
                            </select>
                          </label>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <label className="space-y-0.5">
                            <span className="block text-[10px] font-bold text-slate-500">
                              {isRtl ? 'المفهوم البارز في الرسم' : 'Highlight Term'}
                            </span>
                            <input
                              type="text"
                              value={vSpec.highlightTerm}
                              onChange={(e) =>
                                handleUpdateSceneHighlightAndCode(sc.id, {
                                  highlightTerm: e.target.value,
                                })
                              }
                              className="w-full px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[11px]"
                            />
                          </label>
                          <label className="space-y-0.5">
                            <span className="block text-[10px] font-bold text-slate-500">
                              {isRtl ? 'معادلة أو أمر برمجي (اختياري)' : 'Equation / Command (Optional)'}
                            </span>
                            <input
                              type="text"
                              value={vSpec.equationOrCode || ''}
                              onChange={(e) =>
                                handleUpdateSceneHighlightAndCode(sc.id, {
                                  equationOrCode: e.target.value,
                                })
                              }
                              placeholder="E = mc² / npm run build"
                              className="w-full px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[11px] font-mono"
                            />
                          </label>
                        </div>
                        <label className="block space-y-0.5">
                          <span className="block text-[10px] font-bold text-slate-500">
                            {isRtl ? 'نص السرد الصوتي للمشهد (Voiceover)' : 'Scene Voiceover Narration'}
                          </span>
                          <textarea
                            rows={2}
                            value={sc.narration}
                            onChange={(e) =>
                              handleUpdateSceneField(sc.id, 'narration', e.target.value)
                            }
                            className="w-full px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[11px]"
                          />
                        </label>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
        {isRtl
          ? mode === 'creative_sources'
            ? `فيلم إبداعي حركي بتخطيطات متعددة (عنوان حركي، رقم بارز، مقارنة مزدوجة، خطوات، مقولة) بإيقاع ${timeline.bpm} BPM (${timeline.totalSec.toFixed(1)} ث) وموسيقى متزامنة.`
            : `إخراج حركي بأسلوب Cinetic بإيقاع ${timeline.bpm} BPM (${timeline.totalSec.toFixed(1)} ث · ${timeline.segments.length} فصل)، انتقالات غير خطية، موسيقى خلفية متزامنة، لوحة لقطات PNG، وتصدير كود Remotion / HTML قابل للتعديل.`
          : mode === 'creative_sources'
            ? `Kinetic multi-layout source film (hero title, big stat, split contrast, process steps, quote) paced at ${timeline.bpm} BPM (${timeline.totalSec.toFixed(1)}s) with beat-synced audio.`
            : `Cinetic-inspired motion directing at ${timeline.bpm} BPM (${timeline.totalSec.toFixed(1)}s · ${timeline.segments.length} acts) with eased transitions, ambient beat score, Contact Sheet PNG, and editable Remotion / HTML exports.`}
      </p>

      {/* Cinetic Controls Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs">
        <label className="space-y-1">
          <span className="block text-[10px] font-bold text-slate-500 dark:text-slate-400">
            {isRtl ? 'الإيقاع (Pace / BPM)' : 'Pacing (BPM)'}
          </span>
          <select
            value={config.pace}
            onChange={(e) => setConfig((c) => ({ ...c, pace: e.target.value as CineticPaceId }))}
            className="w-full px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100"
          >
            {Object.values(CINETIC_PACE_PRESETS).map((p) => (
              <option key={p.id} value={p.id}>
                {isRtl ? p.labelAr : p.labelEn}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1">
          <span className="block text-[10px] font-bold text-slate-500 dark:text-slate-400">
            {isRtl ? 'المظهر السينمائي (Look)' : 'Visual Look'}
          </span>
          <select
            value={config.look}
            onChange={(e) => setConfig((c) => ({ ...c, look: e.target.value as CineticLookId }))}
            className="w-full px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100"
          >
            {Object.values(CINETIC_LOOK_PRESETS).map((l) => (
              <option key={l.id} value={l.id}>
                {isRtl ? l.labelAr : l.labelEn}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1">
          <span className="block text-[10px] font-bold text-slate-500 dark:text-slate-400">
            {isRtl ? 'نوع الانتقال' : 'Transition'}
          </span>
          <select
            value={config.transition}
            onChange={(e) =>
              setConfig((c) => ({ ...c, transition: e.target.value as CineticTransitionId }))
            }
            className="w-full px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100"
          >
            {CINETIC_TRANSITION_OPTIONS.map((t) => (
              <option key={t.id} value={t.id}>
                {isRtl ? t.labelAr : t.labelEn}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1">
          <span className="block text-[10px] font-bold text-slate-500 dark:text-slate-400">
            {isRtl ? 'صيغة التصدير (Format)' : 'Output Format'}
          </span>
          <select
            value={config.outputFormat ?? 'mp4'}
            onChange={(e) =>
              setConfig((c) => ({ ...c, outputFormat: e.target.value as VideoOutputFormat }))
            }
            className="w-full px-2.5 py-1.5 rounded-xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50/60 dark:bg-emerald-950/30 text-xs font-bold text-emerald-900 dark:text-emerald-200"
          >
            <option value="mp4">{isRtl ? 'MP4 (H.264 · موصى به)' : 'MP4 (H.264 · Universal)'}</option>
            <option value="webm">WebM (VP9)</option>
          </select>
        </label>
      </div>

      {/* Explainer Video Studio (doorlessai/explainer-video · Source-Grounded Images & Video) */}
      <div className="p-3 rounded-xl border border-indigo-200/80 dark:border-indigo-900/60 bg-indigo-50/40 dark:bg-indigo-950/20 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-indigo-900 dark:text-indigo-200">
            <Film className="w-3.5 h-3.5 text-indigo-600" />
            <span>
              {isRtl
                ? 'Explainer & Stickman Video Director (B1–B9 · مربوط بالمصدر)'
                : 'Explainer & Stickman Video Director (B1–B9 · Source-Grounded)'}
            </span>
          </div>
          {onApplyExplainerChannel &&
            config.explainerChannel &&
            config.explainerChannel !== 'none' && (
              <button
                type="button"
                onClick={() => onApplyExplainerChannel(config.explainerChannel!)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold"
              >
                <Palette className="w-3 h-3" />
                <span>{isRtl ? 'تطبيق قالب القناة على العرض' : 'Apply Theme'}</span>
              </button>
            )}
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold text-indigo-800 dark:text-indigo-300">
              {isRtl
                ? 'اختيار سريع · Stickman Video Director (يولّد الصور والفيديو حسب السورس)'
                : 'Quick Select · Stickman Video Director (Source-Grounded)'}
            </span>
            {isStickmanChannel(config.explainerChannel) && (
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-indigo-600 text-white">
                {config.explainerChannel.split('_')[1]?.toUpperCase()}
              </span>
            )}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5">
            {STICKMAN_DIRECTOR_STYLES.map((st) => {
              const active = config.explainerChannel === st.id;
              const shortEn = st.labelEn.replace(/^Stickman\s+/i, '').replace(/\s*\(.*\)$/, '');
              const shortAr = st.labelAr
                .replace(/^Stickman\s+/i, '')
                .replace(/\s*\(.*\)$/, '');
              return (
                <button
                  key={st.id}
                  type="button"
                  title={isRtl ? st.descAr : st.descEn}
                  onClick={() =>
                    setConfig((c) => ({
                      ...c,
                      explainerChannel: st.id as ExplainerChannelId,
                    }))
                  }
                  className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg border text-start transition-colors ${
                    active
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                  }`}
                >
                  <span
                    className={`shrink-0 text-[9px] font-black px-1 py-0.5 rounded ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-200'
                    }`}
                  >
                    {st.badge}
                  </span>
                  <span className="text-[10px] font-bold truncate">
                    {isRtl ? shortAr : shortEn}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <label className="sm:col-span-2 space-y-1">
            <span className="block text-[10px] font-bold text-slate-600 dark:text-slate-400">
              {isRtl ? 'أسلوب القناة (YouTube Explainer Style)' : 'Channel Visual Template'}
            </span>
            <select
              value={config.explainerChannel ?? 'none'}
              onChange={(e) =>
                setConfig((c) => ({
                  ...c,
                  explainerChannel: e.target.value as ExplainerChannelId,
                }))
              }
              className="w-full px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] text-slate-900 dark:text-slate-100"
            >
              {EXPLAINER_CHANNEL_STYLES.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  {isRtl ? ch.labelAr : ch.labelEn}
                </option>
              ))}
            </select>
          </label>

          <div className="space-y-1">
            <span className="block text-[10px] font-bold text-slate-600 dark:text-slate-400">
              {isRtl ? 'لون التمييز المخصص (حر)' : 'Custom Accent Color'}
            </span>
            <div className="flex items-center gap-1.5">
              <input
                type="color"
                value={config.explainerAccentOverride || '#00E5FF'}
                onChange={(e) =>
                  setConfig((c) => ({ ...c, explainerAccentOverride: e.target.value }))
                }
                className="w-8 h-7 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer bg-transparent"
              />
              {config.explainerAccentOverride ? (
                <button
                  type="button"
                  onClick={() => setConfig((c) => ({ ...c, explainerAccentOverride: '' }))}
                  className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-[10px] font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  {isRtl ? 'افتراضي' : 'Reset'}
                </button>
              ) : (
                <span className="text-[10px] text-slate-500 dark:text-slate-400">
                  {isRtl ? 'لون القالب' : 'Template'}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-1">
          <span className="block text-[10px] font-bold text-slate-600 dark:text-slate-400">
            {isRtl ? 'أبعاد الفيديو والصور' : 'Format Ratio'}
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {EXPLAINER_ASPECT_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setConfig((c) => ({ ...c, explainerAspect: opt.id }))}
                className={`py-1.5 px-2 rounded-lg border text-[10px] font-bold transition-colors ${
                  (config.explainerAspect ?? '16:9') === opt.id
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                {isRtl ? opt.labelAr : opt.labelEn}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={isRenderingDrawPng}
            onClick={() => {
              const activeCh: ExplainerChannelId =
                config.explainerChannel && config.explainerChannel !== 'none'
                  ? config.explainerChannel
                  : 'kurzgesagt';
              const srcSummary =
                usableSources[0]?.content?.slice(0, 320) ||
                slides[0]?.notes ||
                courseTitle;
              const topicInput =
                mode === 'creative_sources' && storyboard?.scenes[0]
                  ? storyboard.scenes[0]
                  : {
                      headline: activeTitle || slides[0]?.title || courseTitle,
                      subtitle:
                        slides[0]?.notes?.slice(0, 120) ||
                        usableSources[0]?.title ||
                        styleNote ||
                        '',
                      narration: srcSummary,
                      bullets: slides.slice(0, 4).map((s) => s.title).filter(Boolean),
                      sourceRef: usableSources[0] ? 'S1' : 'TOPIC',
                    };
              setIsRenderingDrawPng(true);
              void renderExplainerSceneImagePng(
                topicInput,
                activeCh,
                config.explainerAspect ?? '16:9',
                isRtl,
                config.explainerAccentOverride
              )
                .then((res) => {
                  const ratioTag = String(config.explainerAspect ?? '16:9').replace(':', 'x');
                  onDownloadUrl(
                    res.url,
                    `${safeSlug}_explainer_${activeCh}_${ratioTag}.png`
                  );
                  setTimeout(() => URL.revokeObjectURL(res.url), 1500);
                  onNotify?.(
                    isRtl
                      ? isStickmanChannel(activeCh)
                        ? 'تم توليد صورة ستيك مان مربوطة بالمصدر (PNG) بنجاح!'
                        : 'تم توليد صورة موضوعية (PNG) بأسلوب Explainer بنجاح!'
                      : isStickmanChannel(activeCh)
                        ? 'Exported source-grounded Stickman visual PNG!'
                        : 'Exported explainer visual PNG!'
                  );
                })
                .catch((err) => {
                  onNotify?.(err instanceof Error ? err.message : 'Explainer PNG failed.', true);
                })
                .finally(() => setIsRenderingDrawPng(false));
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-indigo-300 dark:border-indigo-700 bg-white dark:bg-slate-900 hover:bg-indigo-100 dark:hover:bg-indigo-950/40 text-[11px] font-bold text-indigo-800 dark:text-indigo-200 disabled:opacity-60"
          >
            {isRenderingDrawPng ? <Loader2 className="w-3 h-3 animate-spin" /> : <Download className="w-3 h-3" />}
            <span>
              {isRtl
                ? isStickmanChannel(config.explainerChannel)
                  ? 'توليد صورة ستيك مان (PNG)'
                  : 'توليد صورة الموضوع (PNG)'
                : isStickmanChannel(config.explainerChannel)
                  ? 'Stickman Visual PNG'
                  : 'Topic Visual PNG'}
            </span>
          </button>

          {storyboard && storyboard.scenes.length > 0 && onInsertDrawingSlide && (
            <button
              type="button"
              disabled={isExportingAllSlides}
              onClick={() => {
                const activeCh: ExplainerChannelId =
                  config.explainerChannel && config.explainerChannel !== 'none'
                    ? config.explainerChannel
                    : 'kurzgesagt';
                setIsExportingAllSlides(true);
                void (async () => {
                  let count = 0;
                  for (const sc of storyboard.scenes.slice(0, 24)) {
                    const res = await renderExplainerSceneImagePng(
                      sc,
                      activeCh,
                      '16:9',
                      isRtl,
                      config.explainerAccentOverride
                    );
                    const slide = buildExplainerSlide(
                      sc,
                      res.dataUrl,
                      activeCh,
                      presentation.dimensions.width,
                      presentation.dimensions.height
                    );
                    URL.revokeObjectURL(res.url);
                    onInsertDrawingSlide(slide);
                    count++;
                  }
                  onNotify?.(
                    isRtl
                      ? `تم إدراج ${count} شريحة مرسومة في العرض التقديمي!`
                      : `Inserted ${count} explainer slides into presentation!`
                  );
                })()
                  .catch((err) => {
                    onNotify?.(err instanceof Error ? err.message : 'Batch slide insert failed.', true);
                  })
                  .finally(() => setIsExportingAllSlides(false));
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold disabled:opacity-60"
            >
              {isExportingAllSlides ? <Loader2 className="w-3 h-3 animate-spin" /> : <ImagePlus className="w-3 h-3" />}
              <span>
                {isRtl
                  ? `تحويل كل المشاهد لشرائح (${storyboard.scenes.length})`
                  : `All Scenes to Slides (${storyboard.scenes.length})`}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Huashu Art Motion: Art Style Recipe + Explainer Grammar + Soundscape */}
      <div className="p-3 rounded-xl border border-amber-200/80 dark:border-amber-900/60 bg-amber-50/40 dark:bg-amber-950/20 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-900 dark:text-amber-200">
            <Palette className="w-3.5 h-3.5 text-amber-600" />
            <span>
              {isRtl ? 'Huashu Art Motion (الفن والشرح والصوت)' : 'Huashu Art Motion (Art · Grammar · Audio)'}
            </span>
          </div>
          {onApplyHuashuStyle && config.huashuArtStyle && config.huashuArtStyle !== 'none' && (
            <button
              type="button"
              onClick={() => onApplyHuashuStyle(config.huashuArtStyle!)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-600 hover:bg-amber-700 text-white text-[10px] font-bold"
            >
              <Palette className="w-3 h-3" />
              <span>{isRtl ? 'تطبيق الستايل على العرض' : 'Apply to Presentation'}</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <label className="space-y-1">
            <span className="block text-[10px] font-bold text-slate-600 dark:text-slate-400">
              {isRtl ? 'وصفة الفن البصري' : 'Art Style Recipe'}
            </span>
            <select
              value={config.huashuArtStyle ?? 'none'}
              onChange={(e) => {
                const styleId = e.target.value as HuashuArtStyleId;
                const spec = HUASHU_ART_STYLES.find((s) => s.id === styleId);
                setConfig((c) => ({
                  ...c,
                  huashuArtStyle: styleId,
                  ...(spec && styleId !== 'none'
                    ? {
                        huashuSoundscape: spec.defaultSoundscape,
                        huashuGrammar: spec.defaultGrammar,
                      }
                    : {}),
                }));
              }}
              className="w-full px-2 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] text-slate-900 dark:text-slate-100"
            >
              {HUASHU_ART_STYLES.map((st) => (
                <option key={st.id} value={st.id}>
                  {isRtl ? st.labelAr : st.labelEn}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1">
            <span className="block text-[10px] font-bold text-slate-600 dark:text-slate-400">
              {isRtl ? 'أسلوب الشرح (Grammar)' : 'Explainer Grammar'}
            </span>
            <select
              value={config.huashuGrammar ?? 'kinetic_type'}
              onChange={(e) =>
                setConfig((c) => ({ ...c, huashuGrammar: e.target.value as HuashuGrammarId }))
              }
              className="w-full px-2 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] text-slate-900 dark:text-slate-100"
            >
              {HUASHU_EXPLAINER_GRAMMARS.map((g) => (
                <option key={g.id} value={g.id}>
                  {isRtl ? g.labelAr : g.labelEn}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1">
            <span className="block text-[10px] font-bold text-slate-600 dark:text-slate-400">
              {isRtl ? 'الخلفية الصوتية الفنية' : 'Art Soundscape'}
            </span>
            <div className="flex items-center gap-1">
              <select
                value={config.huashuSoundscape ?? 'cinema_pad'}
                onChange={(e) =>
                  setConfig((c) => ({
                    ...c,
                    huashuSoundscape: e.target.value as HuashuSoundscapeId,
                  }))
                }
                className="flex-1 min-w-0 px-2 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] text-slate-900 dark:text-slate-100"
              >
                {Object.values(HUASHU_SOUNDSCAPE_PROFILES).map((sp) => (
                  <option key={sp.id} value={sp.id}>
                    {isRtl ? sp.labelAr : sp.labelEn}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() =>
                  void previewHuashuSoundscape(
                    config.huashuSoundscape ?? 'cinema_pad',
                    CINETIC_PACE_PRESETS[config.pace].bpm
                  )
                }
                className="p-1.5 rounded-xl border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-900 text-amber-700 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/40 shrink-0"
                title={isRtl ? 'معاينة النغم (4 ثوانٍ)' : 'Preview soundscape (4s)'}
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </label>
        </div>

        {hasAudio && audioDataUrl && (
          <button
            type="button"
            disabled={isMixingWav}
            onClick={() => {
              setIsMixingWav(true);
              void mixNarrationWithHuashuSoundscape(
                audioDataUrl,
                config.huashuSoundscape ?? 'cinema_pad',
                CINETIC_PACE_PRESETS[config.pace].bpm
              )
                .then((res) => {
                  onDownloadUrl(res.url, `${safeSlug}_huashu_mix.wav`);
                  setTimeout(() => URL.revokeObjectURL(res.url), 1500);
                  onNotify?.(
                    isRtl
                      ? 'تم تصدير الصوت الممزوج مع الخلفية الموسيقية الفنية (WAV)!'
                      : 'Exported mastered voiceover + Huashu soundscape (WAV)!'
                  );
                })
                .catch((err) => {
                  onNotify?.(
                    err instanceof Error ? err.message : 'Audio mix export failed.',
                    true
                  );
                })
                .finally(() => setIsMixingWav(false));
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-900 hover:bg-amber-100 dark:hover:bg-amber-950/40 text-[11px] font-bold text-amber-800 dark:text-amber-200 disabled:opacity-60"
          >
            {isMixingWav ? <Loader2 className="w-3 h-3 animate-spin" /> : <Music className="w-3 h-3" />}
            <span>
              {isRtl
                ? 'تصدير السرد + الموسيقى الفنية (WAV)'
                : 'Export Voice + Huashu Soundscape (WAV)'}
            </span>
          </button>
        )}
      </div>

      {/* Procedural Drawing Studio (cloveric/claude-drawing-skill) */}
      <div className="p-3 rounded-xl border border-teal-200/80 dark:border-teal-900/60 bg-teal-50/40 dark:bg-teal-950/20 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-teal-900 dark:text-teal-200">
            <Brush className="w-3.5 h-3.5 text-teal-600" />
            <span>
              {isRtl
                ? 'رسم إجرائي بالكود (Draw-On · فولي · شرائح)'
                : 'Procedural Drawing Studio (Draw-On · Foley · Slides)'}
            </span>
          </div>
          {onApplyDrawingStyle && config.drawingStyle && config.drawingStyle !== 'none' && (
            <button
              type="button"
              onClick={() => onApplyDrawingStyle(config.drawingStyle!)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-teal-600 hover:bg-teal-700 text-white text-[10px] font-bold"
            >
              <Palette className="w-3 h-3" />
              <span>{isRtl ? 'تطبيق على العرض' : 'Apply Theme'}</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <select
            value={config.drawingStyle ?? 'none'}
            onChange={(e) =>
              setConfig((c) => ({ ...c, drawingStyle: e.target.value as DrawingStyleId }))
            }
            className="flex-1 min-w-[180px] px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] text-slate-900 dark:text-slate-100"
          >
            {PROCEDURAL_DRAWING_STYLES.map((ds) => (
              <option key={ds.id} value={ds.id}>
                {isRtl ? ds.labelAr : ds.labelEn}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() =>
              void previewDrawingFoley(
                config.drawingStyle && config.drawingStyle !== 'none'
                  ? config.drawingStyle
                  : 'watercolor'
              )
            }
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-teal-300 dark:border-teal-700 bg-white dark:bg-slate-900 text-teal-800 dark:text-teal-200 text-[11px] font-bold hover:bg-teal-100 dark:hover:bg-teal-900/40"
            title={isRtl ? 'معاينة صوت الفرشاة/القلم/الورق (3 ثوانٍ)' : 'Preview drawing foley (3s)'}
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>{isRtl ? 'معاينة الصوت' : 'Foley'}</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-slate-700 dark:text-slate-300">
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={config.drawingDrawOn !== false}
              onChange={(e) => setConfig((c) => ({ ...c, drawingDrawOn: e.target.checked }))}
              className="rounded border-slate-300 text-teal-600 focus:ring-teal-500"
            />
            <span>{isRtl ? 'رسم تدريجي ضربة بضربة (Draw-On)' : 'Stroke-by-Stroke Draw-On'}</span>
          </label>
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(config.includeDrawingFoley)}
              onChange={(e) => setConfig((c) => ({ ...c, includeDrawingFoley: e.target.checked }))}
              className="rounded border-slate-300 text-teal-600 focus:ring-teal-500"
            />
            <span>{isRtl ? 'مؤثرات صوتية للرسم والورق' : 'Brush / Paper Audio Foley'}</span>
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={isRenderingDrawPng}
            onClick={() => {
              const target =
                config.drawingStyle && config.drawingStyle !== 'none'
                  ? config.drawingStyle
                  : 'watercolor';
              setIsRenderingDrawPng(true);
              void renderProceduralIllustrationPng(
                target,
                courseTitle,
                isRtl ? 'لوحة فنية مرسومة بالكود بدون API' : 'Zero-API procedural code illustration',
                isRtl
              )
                .then((res) => {
                  onDownloadUrl(res.url, `${safeSlug}_${target}_art.png`);
                  setTimeout(() => URL.revokeObjectURL(res.url), 1500);
                  onNotify?.(
                    isRtl ? 'تم تصدير اللوحة المرسومة بالكود (PNG)!' : 'Exported procedural illustration PNG!'
                  );
                })
                .catch((err) => {
                  onNotify?.(err instanceof Error ? err.message : 'Illustration export failed.', true);
                })
                .finally(() => setIsRenderingDrawPng(false));
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-teal-300 dark:border-teal-700 bg-white dark:bg-slate-900 hover:bg-teal-100 dark:hover:bg-teal-950/40 text-[11px] font-bold text-teal-800 dark:text-teal-200 disabled:opacity-60"
          >
            {isRenderingDrawPng ? <Loader2 className="w-3 h-3 animate-spin" /> : <Download className="w-3 h-3" />}
            <span>{isRtl ? 'لوحة PNG' : 'Art PNG'}</span>
          </button>

          {onInsertDrawingSlide && (
            <button
              type="button"
              disabled={isRenderingDrawPng}
              onClick={() => {
                const target =
                  config.drawingStyle && config.drawingStyle !== 'none'
                    ? config.drawingStyle
                    : 'watercolor';
                setIsRenderingDrawPng(true);
                void renderProceduralIllustrationPng(
                  target,
                  courseTitle,
                  isRtl ? 'شريحة فنية مولّدة إجرائياً بالكود' : 'Code-painted illustration slide',
                  isRtl,
                  presentation.dimensions.width,
                  presentation.dimensions.height
                )
                  .then((res) => {
                    const slide = buildProceduralDrawingSlide(
                      courseTitle,
                      isRtl ? 'لوحة إجرائية مضافة من استوديو الرسم' : 'Procedural drawing slide',
                      res.dataUrl,
                      target,
                      presentation.dimensions.width,
                      presentation.dimensions.height
                    );
                    URL.revokeObjectURL(res.url);
                    onInsertDrawingSlide(slide);
                    onNotify?.(
                      isRtl ? 'تمت إضافة شريحة مرسومة بالكود إلى عرضك التقديمي!' : 'Inserted procedural drawing slide into presentation!'
                    );
                  })
                  .catch((err) => {
                    onNotify?.(err instanceof Error ? err.message : 'Slide insert failed.', true);
                  })
                  .finally(() => setIsRenderingDrawPng(false));
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-teal-600 hover:bg-teal-700 text-white text-[11px] font-bold disabled:opacity-60"
            >
              <ImagePlus className="w-3 h-3" />
              <span>{isRtl ? 'إدراج شريحة مرسومة' : 'Insert Art Slide'}</span>
            </button>
          )}

          {hasAudio && audioDataUrl && (
            <button
              type="button"
              disabled={isMixingFoley}
              onClick={() => {
                const target =
                  config.drawingStyle && config.drawingStyle !== 'none'
                    ? config.drawingStyle
                    : 'watercolor';
                setIsMixingFoley(true);
                void mixNarrationWithDrawingFoley(audioDataUrl, target)
                  .then((res) => {
                    onDownloadUrl(res.url, `${safeSlug}_${target}_foley_mix.wav`);
                    setTimeout(() => URL.revokeObjectURL(res.url), 1500);
                    onNotify?.(
                      isRtl
                        ? 'تم تصدير السرد ممزوجاً مع مؤثرات الرسم والورق (WAV)!'
                        : 'Exported voiceover + drawing foley mix (WAV)!'
                    );
                  })
                  .catch((err) => {
                    onNotify?.(err instanceof Error ? err.message : 'Foley mix failed.', true);
                  })
                  .finally(() => setIsMixingFoley(false));
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-teal-300 dark:border-teal-700 bg-white dark:bg-slate-900 hover:bg-teal-100 dark:hover:bg-teal-950/40 text-[11px] font-bold text-teal-800 dark:text-teal-200 disabled:opacity-60"
            >
              {isMixingFoley ? <Loader2 className="w-3 h-3 animate-spin" /> : <Music className="w-3 h-3" />}
              <span>{isRtl ? 'السرد + صوت الرسم (WAV)' : 'Voice + Foley (WAV)'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Motion Finishing Toggles */}
      <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-slate-700 dark:text-slate-300">
        <label className="inline-flex items-center gap-1.5 cursor-pointer">
          <input
            type="checkbox"
            checked={config.includeIntroOutro}
            onChange={(e) => setConfig((c) => ({ ...c, includeIntroOutro: e.target.checked }))}
            className="rounded border-slate-300 text-purple-600 focus:ring-purple-500"
          />
          <span>{isRtl ? 'بطاقتا البداية والخاتمة' : 'Intro & Outro Cards'}</span>
        </label>
        <label className="inline-flex items-center gap-1.5 cursor-pointer">
          <input
            type="checkbox"
            checked={config.includeAmbientScore}
            onChange={(e) => setConfig((c) => ({ ...c, includeAmbientScore: e.target.checked }))}
            className="rounded border-slate-300 text-purple-600 focus:ring-purple-500"
          />
          <Music className="w-3 h-3 text-purple-500" />
          <span>{isRtl ? 'موسيقى إيقاعية هادئة' : 'Ambient Beat Score'}</span>
        </label>
        <label className="inline-flex items-center gap-1.5 cursor-pointer">
          <input
            type="checkbox"
            checked={config.includeFilmGrain}
            onChange={(e) => setConfig((c) => ({ ...c, includeFilmGrain: e.target.checked }))}
            className="rounded border-slate-300 text-purple-600 focus:ring-purple-500"
          />
          <span>{isRtl ? 'ملمس فيلم سينمائي' : 'Film Grain & Vignette'}</span>
        </label>
        <label className="inline-flex items-center gap-1.5 cursor-pointer">
          <input
            type="checkbox"
            checked={config.includeLetterbox}
            onChange={(e) => setConfig((c) => ({ ...c, includeLetterbox: e.target.checked }))}
            className="rounded border-slate-300 text-purple-600 focus:ring-purple-500"
          />
          <span>{isRtl ? 'إطار عريض (Letterbox)' : 'Cinema Letterbox'}</span>
        </label>
      </div>

      {/* Audio-Video Synchronization Bar */}
      <div className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex items-center gap-1.5 font-bold">
          <AudioWaveform
            className={`w-3.5 h-3.5 ${hasAudio ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}`}
          />
          <span className={hasAudio ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-500 dark:text-slate-400'}>
            {hasAudio
              ? isRtl
                ? 'مزامنة الصوت والفيديو نشطة ✓ (قفل على ساعة الصوت)'
                : 'Audio-Video Sync Active ✓ (Hardware Clock Locked)'
              : isRtl
                ? 'لا يوجد صوت سرد بعد (الموسيقى متزامنة مع النبض)'
                : 'No narration linked yet (ambient score beat-synced)'}
          </span>
        </div>
        <select
          value={config.audioSyncMode ?? 'pause_snap'}
          onChange={(e) =>
            setConfig((c) => ({ ...c, audioSyncMode: e.target.value as CineticAudioSyncMode }))
          }
          className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] font-semibold text-slate-800 dark:text-slate-100"
          title={isRtl ? 'طريقة مزامنة المشاهد مع الصوت' : 'Audio-to-scene sync method'}
        >
          <option value="pause_snap">
            {isRtl ? 'تلقائي مع وقفات الصوت (Pause Snap)' : 'Auto Pause Snap'}
          </option>
          <option value="weighted_text">
            {isRtl ? 'حسب طول النص والسرد (Weighted)' : 'Weighted by Narration'}
          </option>
          <option value="equal">
            {isRtl ? 'توزيع زمني متساوٍ (Equal)' : 'Equal Hold Per Shot'}
          </option>
        </select>
      </div>

      {/* Expandable Film Lint Report */}
      {showLintDetails && (
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5">
          {lintReport.checks.map((chk) => (
            <div key={chk.id} className="flex items-start gap-2 text-[11px]">
              {chk.level === 'pass' ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
              )}
              <div>
                <span className="font-bold text-slate-800 dark:text-slate-100">
                  {isRtl ? chk.titleAr : chk.titleEn}:
                </span>{' '}
                <span className="text-slate-600 dark:text-slate-300">
                  {isRtl ? chk.detailAr : chk.detailEn}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Action Buttons: Render + Contact Sheet + Remotion + HTML */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleRenderClick}
          disabled={isRecording}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-purple-600 hover:bg-purple-700 disabled:opacity-60 text-white text-xs font-bold"
        >
          {isRecording ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Film className="w-3.5 h-3.5" />}
          <span>
            {isRecording
              ? `${progress}%`
              : mode === 'creative_sources'
                ? isRtl
                  ? 'إنتاج الفيلم الإبداعي'
                  : 'Render Creative Film'
                : isRtl
                  ? 'إنتاج فيديو الشرائح'
                  : 'Render Slides Film'}
          </span>
        </button>

        {videoUrl && (() => {
          const currentExt = resolveVideoFileExtension(videoMimeType || undefined);
          const baseName = `${safeSlug}_${mode === 'creative_sources' ? 'creative' : 'cinetic'}`;
          const handleDownloadMp4 = async () => {
            if (currentExt === 'mp4') {
              onDownloadUrl(videoUrl, `${baseName}.mp4`);
              return;
            }
            setIsConvertingMp4(true);
            try {
              const resp = await fetch(videoUrl);
              const rawBlob = await resp.blob();
              const mp4 = await convertVideoBlobToMp4(rawBlob, {
                isRtl,
                onStatus: (msg) => onNotify?.(msg),
              });
              const mp4Url = URL.createObjectURL(mp4.blob);
              onDownloadUrl(mp4Url, `${baseName}.mp4`);
              setTimeout(() => URL.revokeObjectURL(mp4Url), 2500);
              onNotify?.(
                isRtl ? 'تم تصدير وتنزيل الفيديو بصيغة MP4 بنجاح!' : 'Exported and downloaded MP4 video!'
              );
            } catch (err) {
              onNotify?.(err instanceof Error ? err.message : 'MP4 export failed.', true);
            } finally {
              setIsConvertingMp4(false);
            }
          };
          return (
            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                disabled={isConvertingMp4}
                onClick={() => void handleDownloadMp4()}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-full border border-emerald-400 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 text-xs font-bold text-emerald-800 dark:text-emerald-200 disabled:opacity-60"
              >
                {isConvertingMp4 ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
                <span>{isConvertingMp4 ? (isRtl ? 'جارٍ التحويل…' : 'Encoding…') : 'MP4'}</span>
              </button>
              {currentExt === 'webm' && (
                <button
                  type="button"
                  onClick={() => onDownloadUrl(videoUrl, `${baseName}.webm`)}
                  className="inline-flex items-center gap-1 px-2.5 py-2 rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] font-semibold text-slate-600 dark:text-slate-300"
                >
                  <Download className="w-3 h-3" />
                  <span>WebM</span>
                </button>
              )}
            </div>
          );
        })()}

        <button
          type="button"
          onClick={() => void handleExportContactSheet()}
          disabled={isExportingSheet}
          className="inline-flex items-center gap-1 px-3 py-2 rounded-full border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
        >
          {isExportingSheet ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Grid2x2 className="w-3.5 h-3.5" />}
          <span>{isRtl ? 'لوحة اللقطات' : 'Contact Sheet'}</span>
        </button>

        <button
          type="button"
          onClick={handleExportRemotion}
          className="inline-flex items-center gap-1 px-3 py-2 rounded-full border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
        >
          <FileCode className="w-3.5 h-3.5" />
          <span>Remotion .tsx</span>
        </button>

        <button
          type="button"
          onClick={handleExportHtmlPlayer}
          className="inline-flex items-center gap-1 px-3 py-2 rounded-full border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
        >
          <Code2 className="w-3.5 h-3.5" />
          <span>HTML</span>
        </button>
      </div>

      {isRecording && (
        <div className="space-y-1">
          <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div className="h-full bg-purple-600 transition-all" style={{ width: `${progress}%` }} />
          </div>
          <div className="text-[10px] text-slate-500">{statusLabel}</div>
        </div>
      )}

      {videoUrl && (
        <video
          controls
          src={videoUrl}
          className="w-full rounded-xl border border-slate-200 dark:border-slate-800 max-h-56 bg-slate-950"
        />
      )}
    </div>
  );
};
