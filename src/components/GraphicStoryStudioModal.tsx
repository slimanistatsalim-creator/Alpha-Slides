import React, { useEffect, useMemo, useRef, useState } from 'react';
import { jsPDF } from 'jspdf';
import {
  BookOpen,
  Check,
  Clapperboard,
  Copy,
  Download,
  Feather,
  FileArchive,
  FilePlus2,
  FileText,
  Film,
  Globe,
  Image as ImageIcon,
  Layers,
  Link2,
  Loader2,
  Lock,
  MessageSquare,
  Mic,
  Moon,
  Music,
  Newspaper,
  Play,
  Plus,
  RefreshCw,
  Search,
  Smartphone,
  Sparkles,
  Square,
  Trash2,
  Tv,
  Upload,
  Users,
  Video,
  Volume2,
  X,
} from 'lucide-react';
import { createId, FREE_AI_MODEL_OPTIONS } from '../core/courseEngine';
import {
  buildPanelArtPrompt,
  buildPanelCharacterSheet,
  buildPanelStoryContext,
  buildStoryCoverSlide,
  buildStoryDialogueLines,
  buildStoryMarkdownScript,
  buildStoryNarrationScript,
  buildStorySlides,
  compressPanelImageDataUrl,
  computeProgressiveWords,
  createStarterStory,
  easeOutBack,
  easeOutCubic,
  ensureDistinctStoryTitle,
  exportAllPagesAsZip,
  extractStoryFileSource,
  FREE_VIDEO_DIRECTOR_OPTIONS,
  getActiveStorySources,
  getArtStylePreset,
  getDefaultPaletteForStyle,
  getLockedStyleBibleForStyle,
  getMoodPalette,
  getPanelActiveCharacters,
  getPanelBoxesForLayout,
  getProductionFormatPreset,
  GraphicStoryProject,
  isDefaultStarterTitle,
  normalizeGraphicStory,
  randomVisualSeed,
  renderStoryPageToPngDataUrl,
  renderStoryToVideo,
  STORY_ART_STYLES,
  STORY_CAMERA_MOTIONS,
  STORY_GENRES,
  STORY_LAYOUT_PRESETS,
  STORY_PRODUCTION_FORMATS,
  STORY_STYLE_CATEGORIES,
  STORY_TRANSITION_PRESETS,
  StoryArtStyle,
  StoryBubble,
  StoryBubbleType,
  StoryCameraMotion,
  StoryCharacter,
  StoryMood,
  StoryOrientation,
  StoryPage,
  StoryPageLayout,
  StoryPanel,
  StoryProductionFormat,
  StorySourceItem,
  StoryStyleCategory,
  StoryTransitionStyle,
  StoryVideoMode,
  synthesizeCharacterLook,
} from '../core/graphicStoryEngine';
import {
  composeProceduralMusicWav,
  FREE_MUSIC_ENGINE_OPTIONS,
  FreeMusicEngineId,
  generateStoryMusicTrack,
  STORY_MUSIC_PRESETS,
  StoryMusicPresetId,
  suggestMusicPresetForGenre,
} from '../core/storyMusicEngine';
import {
  fetchImageUrlAsDataUrl,
  FREE_IMAGE_ENGINE_OPTIONS,
  FreeImageEngineId,
  generateTopicImageDataUrl,
  RasterCooldownError,
  searchWebImages,
  WebImageSearchResult,
} from '../core/topicImageClient';
import {
  FREE_VIDEO_MODEL_OPTIONS,
  FreeVideoModelId,
  generateFreeAiVideoClip,
  GeneratedFreeVideoClip,
} from '../core/freeVideoClient';
import { Presentation, Slide } from '../core/types';

interface GraphicStoryStudioModalProps {
  presentation: Presentation;
  onReplaceDeck: (slides: Slide[], title: string) => void;
  onAppendSlides: (slides: Slide[]) => void;
  onClose: () => void;
}

const DRAFT_STORAGE_KEY = 'alpha_graphic_story_draft_v1';
const RECENT_TITLES_STORAGE_KEY = 'alpha_graphic_story_recent_titles_v1';

type StudioTab = 'sources' | 'studio' | 'export';
type SourceInputMode = 'scratch' | 'external' | 'ai';

const MOOD_OPTIONS: Array<{ id: StoryMood; ar: string; en: string }> = [
  { id: 'heroic', ar: 'بطولي', en: 'Heroic' },
  { id: 'mysterious', ar: 'غامض', en: 'Mysterious' },
  { id: 'warm', ar: 'دافئ', en: 'Warm' },
  { id: 'tense', ar: 'مشوّق', en: 'Tense' },
  { id: 'joyful', ar: 'مبهج', en: 'Joyful' },
  { id: 'melancholic', ar: 'هادئ / حزين', en: 'Melancholic' },
  { id: 'dramatic', ar: 'درامي', en: 'Dramatic' },
  { id: 'scientific', ar: 'علمي', en: 'Scientific' },
];

const BUBBLE_TYPES: Array<{ id: StoryBubbleType; ar: string; en: string }> = [
  { id: 'speech', ar: 'حوار', en: 'Speech' },
  { id: 'thought', ar: 'تفكير', en: 'Thought' },
  { id: 'shout', ar: 'صرخة', en: 'Shout' },
  { id: 'whisper', ar: 'همس', en: 'Whisper' },
  { id: 'narration', ar: 'سرد', en: 'Narration' },
];

const FREE_VOICE_MODEL_OPTIONS: Array<{ id: string; ar: string; en: string }> = [
  { id: 'auto', ar: 'تلقائي ذكي (Gemini + Edge احتياطي لا محدود)', en: 'Auto Smart (Gemini + Unlimited Edge Neural)' },
  { id: 'edge-tts-neural', ar: 'Edge Neural AI (مجاني لا محدود · عربي/عالمي)', en: 'Edge Neural AI (Free Unlimited · Multilingual)' },
  { id: 'gemini-3.8-flash-lite-tts', ar: 'Gemini 3.8 Flash-Lite TTS (سرد فائق الوضوح)', en: 'Gemini 3.8 Flash-Lite TTS (Narration)' },
  { id: 'gemini-3.8-flash-tts', ar: 'Gemini 3.8 Flash TTS (دبلجة ثنائية)', en: 'Gemini 3.8 Flash TTS (Dual-Speaker)' },
  { id: 'gemini-3.1-flash-tts-preview', ar: 'Gemini 3.1 Flash TTS (دافئ ومرن)', en: 'Gemini 3.1 Flash TTS (Preview)' },
  { id: 'gemini-2.5-flash-preview-tts', ar: 'Gemini 2.5 Flash TTS (بدون وسوم · ثابت)', en: 'Gemini 2.5 Flash TTS (Safe Plain)' },
];

interface WorkflowStepState {
  label: string;
  status: 'pending' | 'active' | 'done' | 'error';
  detail?: string;
}

function downloadBlobFile(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function downloadDataUrlFile(dataUrl: string, filename: string) {
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function safeSlug(title: string): string {
  return (
    String(title || 'story')
      .trim()
      .replace(/[\\/:*?"<>|\n\r\t]+/g, '_')
      .replace(/\s+/g, '_')
      .slice(0, 60) || 'story'
  );
}

export const GraphicStoryStudioModal: React.FC<GraphicStoryStudioModalProps> = ({
  presentation,
  onReplaceDeck,
  onAppendSlides,
  onClose,
}) => {
  const [story, setStory] = useState<GraphicStoryProject>(() => {
    try {
      const saved = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Record<string, unknown>;
        if (parsed && Array.isArray(parsed.pages) && parsed.pages.length > 0) {
          return normalizeGraphicStory(parsed);
        }
      }
    } catch {
      // ignore corrupted draft
    }
    return createStarterStory('ar');
  });

  const isAr = story.language === 'ar';
  const [activeTab, setActiveTab] = useState<StudioTab>('sources');
  const [sourceMode, setSourceMode] = useState<SourceInputMode>('scratch');

  // Setup fields
  const [premise, setPremise] = useState('');
  const [pageCount, setPageCount] = useState(3);
  const [preferredLayout, setPreferredLayout] = useState<'mixed' | StoryPageLayout>('mixed');
  const [selectedModel, setSelectedModel] = useState<string>('auto');
  const [userEditedTitle, setUserEditedTitle] = useState(false);
  const [recentTitles, setRecentTitles] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(RECENT_TITLES_STORAGE_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) return arr.map((x) => String(x)).filter(Boolean).slice(0, 12);
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  // External & AI sources
  const [urlInput, setUrlInput] = useState('');
  const [pasteTitle, setPasteTitle] = useState('');
  const [pasteContent, setPasteContent] = useState('');
  const [aiSourceTopic, setAiSourceTopic] = useState('');
  const [isBusySource, setIsBusySource] = useState(false);
  const [isGeneratingStory, setIsGeneratingStory] = useState(false);
  const [autoGenerateCharacters, setAutoGenerateCharacters] = useState(true);
  const [isGeneratingCharacters, setIsGeneratingCharacters] = useState(false);
  const [expandedSourceId, setExpandedSourceId] = useState<string | null>(null);

  // Studio editor state
  const [activePageIdx, setActivePageIdx] = useState(0);
  const [selectedPanelIdx, setSelectedPanelIdx] = useState(0);
  const [showCharactersSheet, setShowCharactersSheet] = useState(false);
  const [isGeneratingArt, setIsGeneratingArt] = useState(false);
  const [artProgressLabel, setArtProgressLabel] = useState<string | null>(null);
  const [rewriteInstruction, setRewriteInstruction] = useState('');
  const [isRewritingPanel, setIsRewritingPanel] = useState(false);

  // Web image search
  const [showWebSearch, setShowWebSearch] = useState(false);
  const [webQuery, setWebQuery] = useState('');
  const [webResults, setWebResults] = useState<WebImageSearchResult[]>([]);
  const [isSearchingWeb, setIsSearchingWeb] = useState(false);

  // Export state
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [isExportingZip, setIsExportingZip] = useState(false);
  const [isRenderingVideo, setIsRenderingVideo] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [videoStatus, setVideoStatus] = useState('');
  const [videoResult, setVideoResult] = useState<{
    url: string;
    mimeType: string;
    extension: 'mp4' | 'webm';
  } | null>(null);
  const [videoFormat, setVideoFormat] = useState<'mp4' | 'webm'>('mp4');
  const [videoMode, setVideoMode] = useState<StoryVideoMode>('panel_cinema');
  const [freeVideoModel, setFreeVideoModel] = useState<FreeVideoModelId>('auto');
  const [isGeneratingFreeClip, setIsGeneratingFreeClip] = useState(false);
  const [freeClipResult, setFreeClipResult] = useState<GeneratedFreeVideoClip | null>(null);
  const [videoResolution, setVideoResolution] = useState<'720p' | '1080p'>('720p');
  const [cinemaPolish, setCinemaPolish] = useState(true);
  const [kineticTextMotion, setKineticTextMotion] = useState(true);
  const [sceneAtmosphere, setSceneAtmosphere] = useState(true);
  const [isPreviewingMotion, setIsPreviewingMotion] = useState(false);
  const [motionPanelIdx, setMotionPanelIdx] = useState(0);
  const [motionProgress, setMotionProgress] = useState(0);
  const [secPerPage, setSecPerPage] = useState(6);
  const [styleCategory, setStyleCategory] = useState<StoryStyleCategory>('all');
  const [artQuality, setArtQuality] = useState<'balanced' | 'high'>('high');
  const [imageEngine, setImageEngine] = useState<FreeImageEngineId>('auto');
  const [lockCharacterRef, setLockCharacterRef] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);

  // Audio, Voiceover & AI Music Composer state
  const [audioMode, setAudioMode] = useState<'narration' | 'podcast'>('narration');
  const [voiceModel, setVoiceModel] = useState<string>('auto');
  const [narratorVoice, setNarratorVoice] = useState<'Kore' | 'Puck' | 'Aoede' | 'Charon' | 'Fenrir'>('Kore');
  const [includeAmbientScore, setIncludeAmbientScore] = useState(true);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [storyAudio, setStoryAudio] = useState<{
    url: string;
    mimeType: string;
    label: string;
    ext: string;
  } | null>(null);

  const [musicEngine, setMusicEngine] = useState<FreeMusicEngineId>('studio_symphony');
  const [musicPreset, setMusicPreset] = useState<StoryMusicPresetId>(() =>
    suggestMusicPresetForGenre(story.genre)
  );
  const [isGeneratingMusic, setIsGeneratingMusic] = useState(false);
  const [storyMusic, setStoryMusic] = useState<{
    url: string;
    mimeType: string;
    label: string;
    ext: string;
  } | null>(null);

  // End-to-End Story -> Video Workflow state
  const [isRunningWorkflow, setIsRunningWorkflow] = useState(false);

  // Stop live preview when switching pages or leaving the Studio tab
  useEffect(() => {
    setIsPreviewingMotion(false);
    setMotionPanelIdx(0);
    setMotionProgress(0);
  }, [activePageIdx, activeTab]);

  // Lightweight live scene motion timer (zero offscreen canvases / zero memory bloat)
  useEffect(() => {
    if (!isPreviewingMotion) return;
    const panelTotal = Math.max(1, story.pages[activePageIdx]?.panels.length ?? 1);
    const msPerPanel = 3200;
    const tickMs = 50;
    const startTs = performance.now();
    const timer = window.setInterval(() => {
      const elapsedMs = performance.now() - startTs;
      const totalCycleMs = panelTotal * msPerPanel;
      const cycleMs = elapsedMs % totalCycleMs;
      const idx = Math.min(panelTotal - 1, Math.floor(cycleMs / msPerPanel));
      const p = Math.max(0, Math.min(1, (cycleMs - idx * msPerPanel) / msPerPanel));
      setMotionPanelIdx(idx);
      setMotionProgress(p);
    }, tickMs);
    return () => window.clearInterval(timer);
  }, [isPreviewingMotion, activePageIdx, story.pages]);
  const [workflowSteps, setWorkflowSteps] = useState<WorkflowStepState[]>([]);

  // Status feedback
  const [notice, setNotice] = useState<{ text: string; isError?: boolean } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const panelImageInputRef = useRef<HTMLInputElement | null>(null);
  const importJsonInputRef = useRef<HTMLInputElement | null>(null);
  const audioFileInputRef = useRef<HTMLInputElement | null>(null);
  const musicFileInputRef = useRef<HTMLInputElement | null>(null);
  const cancelArtRef = useRef(false);
  const cancelWorkflowRef = useRef(false);

  const showMsg = (text: string, isError = false) => setNotice({ text, isError });

  const recordStoryTitle = (nextTitle: string) => {
    const clean = String(nextTitle || '').trim();
    if (!clean || isDefaultStarterTitle(clean)) return;
    setRecentTitles((prev) => {
      const norm = (t: string) => t.trim().toLowerCase();
      const updated = [clean, ...prev.filter((t) => norm(t) !== norm(clean))].slice(0, 12);
      try {
        localStorage.setItem(RECENT_TITLES_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore storage limits
      }
      return updated;
    });
  };

  /**
   * Appends newly imported sources for the CURRENT story. If existing sources
   * were already consumed in a previous story (`isPrevious: true`), they are
   * automatically cleared so new stories ONLY reflect the newly imported sources.
   */
  const appendFreshSources = (items: StorySourceItem[]) => {
    if (items.length === 0) return;
    const freshBatch = items.map((s) => ({ ...s, isPrevious: false }));
    let replacedPrevious = false;
    setStory((prev) => {
      const hadPrevious = prev.sources.some((s) => s.isPrevious);
      replacedPrevious = hadPrevious;
      return {
        ...prev,
        title: hadPrevious ? '' : prev.title,
        characters: hadPrevious ? [] : prev.characters,
        sources: hadPrevious ? freshBatch : [...prev.sources, ...freshBatch],
        updatedAt: new Date().toISOString(),
      };
    });
    if (replacedPrevious) {
      setUserEditedTitle(false);
      setPremise('');
      setAutoGenerateCharacters(true);
    }
  };

  const handleStartNewStory = () => {
    if (videoResult?.url) URL.revokeObjectURL(videoResult.url);
    if (storyAudio?.url) URL.revokeObjectURL(storyAudio.url);
    if (storyMusic?.url) URL.revokeObjectURL(storyMusic.url);
    setVideoResult(null);
    setStoryAudio(null);
    setStoryMusic(null);
    setPremise('');
    setUserEditedTitle(false);
    setAutoGenerateCharacters(true);
    setActivePageIdx(0);
    setSelectedPanelIdx(0);
    setStory((prev) => ({
      ...prev,
      id: createId('story'),
      title: '',
      logline: '',
      characters: [],
      sources: [],
      pages: createStarterStory(prev.language).pages,
      visualSeed: randomVisualSeed(),
      updatedAt: new Date().toISOString(),
    }));
    showMsg(
      isAr
        ? 'تم بدء قصة جديدة — استورد مصادرها الآن وستُستوحى منها فقط وبعنوان مختلف.'
        : 'Started a fresh story — import new sources and a unique title will be generated solely from them.'
    );
  };

  // Debounced lean draft persistence (avoids synchronous RAM/JSON spikes that can crash Chrome)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const lean: GraphicStoryProject = {
        ...story,
        pages: story.pages.map((pg) => ({
          ...pg,
          panels: pg.panels.map((p) => ({
            ...p,
            imageUrl:
              p.imageUrl?.startsWith('data:image/') &&
              !p.imageUrl.startsWith('data:image/svg+xml') &&
              p.imageUrl.length > 60_000
                ? undefined
                : p.imageUrl,
          })),
        })),
      };
      try {
        localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(lean));
      } catch {
        try {
          const ultraLean: GraphicStoryProject = {
            ...story,
            pages: story.pages.map((pg) => ({
              ...pg,
              panels: pg.panels.map((p) => ({
                ...p,
                imageUrl: p.imageUrl?.startsWith('data:') ? undefined : p.imageUrl,
              })),
            })),
          };
          localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(ultraLean));
        } catch {
          // ignore storage limits
        }
      }
    }, 650);
    return () => window.clearTimeout(timer);
  }, [story]);

  useEffect(() => {
    return () => {
      if (videoResult?.url) URL.revokeObjectURL(videoResult.url);
    };
  }, [videoResult?.url]);

  useEffect(() => {
    return () => {
      if (storyAudio?.url) URL.revokeObjectURL(storyAudio.url);
    };
  }, [storyAudio?.url]);

  useEffect(() => {
    return () => {
      if (storyMusic?.url) URL.revokeObjectURL(storyMusic.url);
    };
  }, [storyMusic?.url]);

  useEffect(() => {
    return () => {
      cancelArtRef.current = true;
      cancelWorkflowRef.current = true;
    };
  }, []);

  const activePage: StoryPage | undefined = story.pages[activePageIdx] ?? story.pages[0];
  const activePanel: StoryPanel | undefined =
    activePage?.panels[selectedPanelIdx] ?? activePage?.panels[0];

  const stylePreset = getArtStylePreset(story.artStyle);
  const totalPanels = story.pages.reduce((sum, pg) => sum + pg.panels.length, 0);
  const illustratedPanels = story.pages.reduce(
    (sum, pg) => sum + pg.panels.filter((pn) => Boolean(pn.imageUrl)).length,
    0
  );

  // ── Source ingestion handlers ──────────────────────────────────────────────
  const handleAddUrlSource = async () => {
    const raw = urlInput.trim();
    if (!raw) return;
    setIsBusySource(true);
    setNotice(null);
    try {
      const resp = await fetch('/api/courses/extract-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: raw }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) throw new Error(data.error || `HTTP ${resp.status}`);
      const item: StorySourceItem = {
        id: createId('src'),
        kind: (data.kind as StorySourceItem['kind']) || 'website',
        title: String(data.title || raw).slice(0, 140),
        location: String(data.location || raw),
        embedUrl: typeof data.embedUrl === 'string' ? data.embedUrl : undefined,
        content: String(data.content || ''),
        status: 'ready',
        isPrevious: false,
      };
      appendFreshSources([item]);
      setUrlInput('');
      showMsg(
        isAr
          ? `تم استخراج المصدر بنجاح: ${item.title}`
          : `Added source: ${item.title}`
      );
    } catch (err) {
      const ytMatch = raw.match(/(?:v=|youtu\.be\/|shorts\/)([a-zA-Z0-9_-]{11})/);
      if (ytMatch) {
        const ytId = ytMatch[1];
        appendFreshSources([
          {
            id: createId('src'),
            kind: 'youtube',
            title: `YouTube Video (${ytId})`,
            location: raw,
            embedUrl: `https://www.youtube.com/embed/${ytId}`,
            content: `YouTube video source: ${raw}`,
            status: 'ready',
            isPrevious: false,
          },
        ]);
        setUrlInput('');
        showMsg(
          isAr
            ? 'تم إرفاق رابط يوتيوب — يمكنك لصق النص أو الوصف لنتائج أدق.'
            : 'Attached YouTube link — paste transcript notes for deeper fidelity.'
        );
      } else {
        showMsg(err instanceof Error ? err.message : 'Failed to extract URL.', true);
      }
    } finally {
      setIsBusySource(false);
    }
  };

  const handleUploadFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setIsBusySource(true);
    setNotice(null);
    const added: StorySourceItem[] = [];
    const failed: string[] = [];
    for (const file of Array.from(files)) {
      try {
        const item = await extractStoryFileSource(file, story.language);
        added.push(item);
      } catch (err) {
        failed.push(`${file.name}: ${err instanceof Error ? err.message : 'failed'}`);
      }
    }
    if (added.length > 0) {
      appendFreshSources(added);
      showMsg(
        isAr
          ? `تم تحليل وإضافة ${added.length} ملف بنجاح.`
          : `Extracted and added ${added.length} file(s).`
      );
    }
    if (failed.length > 0) {
      showMsg(failed.join(' · '), true);
    }
    setIsBusySource(false);
  };

  const handleAddPastedSource = () => {
    const content = pasteContent.trim();
    if (!content) return;
    const item: StorySourceItem = {
      id: createId('src'),
      kind: 'text',
      title: pasteTitle.trim() || (isAr ? 'ملاحظات ونص مضاف' : 'Pasted Notes'),
      location: 'manual-input',
      content: content.slice(0, 14000),
      sizeOrMeta: `${content.length} chars`,
      status: 'ready',
      isPrevious: false,
    };
    appendFreshSources([item]);
    setPasteTitle('');
    setPasteContent('');
    showMsg(isAr ? 'تمت إضافة النص إلى المصادر.' : 'Added notes to sources.');
  };

  const handleGenerateAiSources = async () => {
    const fallbackTitle = isDefaultStarterTitle(story.title) ? '' : story.title.trim();
    const topic = aiSourceTopic.trim() || premise.trim() || fallbackTitle;
    if (!topic) {
      showMsg(
        isAr ? 'اكتب موضوعًا لتوليد مصادر ذكية حوله.' : 'Enter a topic to generate AI sources.',
        true
      );
      return;
    }
    setIsBusySource(true);
    setNotice(null);
    try {
      const resp = await fetch('/api/courses/generate-ai-sources', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          language: story.language,
          count: 3,
          model: selectedModel === 'auto' ? undefined : selectedModel,
        }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) throw new Error(data.error || `HTTP ${resp.status}`);
      const list = Array.isArray(data.sources) ? data.sources : [];
      const mapped: StorySourceItem[] = list.map((s: Record<string, unknown>, idx: number) => ({
        id: createId('aisrc'),
        kind: 'ai',
        title: String(s.title || `${topic} — #${idx + 1}`).slice(0, 140),
        location: String(s.location || 'AI Research Brief'),
        content: String(s.content || ''),
        sizeOrMeta: String(data.modelUsed || 'AI'),
        status: 'ready',
        isPrevious: false,
      }));
      if (mapped.length === 0) throw new Error('No AI sources returned.');
      appendFreshSources(mapped);
      setAiSourceTopic('');
      showMsg(
        isAr
          ? `تم توليد وإضافة ${mapped.length} مصادر بحثية ذكية.`
          : `Generated and attached ${mapped.length} AI source briefs.`
      );
    } catch (err) {
      showMsg(err instanceof Error ? err.message : 'AI source generation failed.', true);
    } finally {
      setIsBusySource(false);
    }
  };

  // ── Generate complete graphic story ────────────────────────────────────────
  const handleGenerateStory = async () => {
    const activeSources = getActiveStorySources(story.sources);
    const hasCustomTitle =
      userEditedTitle &&
      !isDefaultStarterTitle(story.title) &&
      !recentTitles.some((t) => t.trim().toLowerCase() === story.title.trim().toLowerCase());
    if (!hasCustomTitle && !premise.trim() && activeSources.length === 0) {
      showMsg(
        isAr
          ? story.sources.length > 0
            ? 'المصادر الحالية استُخدمت في قصة سابقة — استورد مصادر جديدة أو اكتب فكرة/عنواناً مختلفاً.'
            : 'اكتب عنوانًا أو فكرة للقصة أو أضف مصدرًا واحدًا على الأقل.'
          : story.sources.length > 0
            ? 'These sources were already used in a previous story — import new sources or enter a fresh idea.'
            : 'Enter a title, premise, or attach at least one source first.',
        true
      );
      return;
    }
    const strictSourceOnly = activeSources.length > 0;
    const avoidTitles = Array.from(
      new Set([
        ...recentTitles,
        ...(hasCustomTitle ? [] : [story.title]),
      ].filter(Boolean))
    );
    setIsGeneratingStory(true);
    setNotice(null);
    try {
      const resp = await fetch('/api/stories/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: hasCustomTitle ? story.title.trim() : '',
          avoidTitles,
          strictSourceOnly,
          premise: strictSourceOnly && !premise.trim() ? '' : premise,
          genre: story.genre,
          artStyle: story.artStyle,
          productionFormat: story.productionFormat || 'graphic_comic',
          language: story.language,
          orientation: story.orientation,
          pageCount,
          preferredLayout,
          model: selectedModel === 'auto' ? undefined : selectedModel,
          autoGenerateCharacters: autoGenerateCharacters || strictSourceOnly,
          characters:
            autoGenerateCharacters || strictSourceOnly
              ? []
              : story.characters.map((c) => ({
                  name: c.name,
                  role: c.role,
                  look: c.visualDescription,
                })),
          sources: activeSources.map((s) => ({
            id: s.id,
            title: s.title,
            kind: s.kind,
            content: s.content,
            location: s.location,
          })),
        }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) throw new Error(data.error || `HTTP ${resp.status}`);
      const markedSources = activeSources.map((s) => ({ ...s, isPrevious: true }));
      const rawNext = normalizeGraphicStory(data, {
        ...story,
        sources: markedSources,
      });
      const distinctTitle = ensureDistinctStoryTitle(
        rawNext.title,
        avoidTitles,
        activeSources.map((s) => s.title)
      );
      // Always lock the user's exact selected visual style, palette, and styleBible onto the generated story
      const next: GraphicStoryProject = {
        ...rawNext,
        title: distinctTitle,
        sources: markedSources,
        artStyle: story.artStyle,
        productionFormat: story.productionFormat || 'graphic_comic',
        colorPalette: [...story.colorPalette],
        styleBible: getLockedStyleBibleForStyle(story.artStyle),
      };
      setStory(next);
      recordStoryTitle(distinctTitle);
      setUserEditedTitle(false);
      setActivePageIdx(0);
      setSelectedPanelIdx(0);
      setActiveTab('studio');
      showMsg(
        isAr
          ? `تم إنشاء قصة جديدة بعنوان «${distinctTitle}» من ${next.pages.length} صفحات (${next.pages.reduce((s, p) => s + p.panels.length, 0)} مشهدًا).`
          : `Created "${distinctTitle}" (${next.pages.length} pages). Generate panel art or edit dialogue anytime.`
      );
    } catch (err) {
      showMsg(err instanceof Error ? err.message : 'Story generation failed.', true);
    } finally {
      setIsGeneratingStory(false);
    }
  };

  // ── Panel mutation helpers ─────────────────────────────────────────────────
  const updateActivePage = (updater: (pg: StoryPage) => StoryPage) => {
    setStory((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      pages: prev.pages.map((pg, idx) => (idx === activePageIdx ? updater(pg) : pg)),
    }));
  };

  const updateActivePanel = (patch: Partial<StoryPanel>) => {
    updateActivePage((pg) => ({
      ...pg,
      panels: pg.panels.map((pn, idx) => (idx === selectedPanelIdx ? { ...pn, ...patch } : pn)),
    }));
  };

  const updatePanelByIndices = (pIdx: number, panelIdx: number, patch: Partial<StoryPanel>) => {
    setStory((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      pages: prev.pages.map((pg, i) =>
        i === pIdx
          ? {
              ...pg,
              panels: pg.panels.map((pn, j) => (j === panelIdx ? { ...pn, ...patch } : pn)),
            }
          : pg
      ),
    }));
  };

  const handleChangePageLayout = (nextLayout: StoryPageLayout) => {
    const preset = STORY_LAYOUT_PRESETS.find((l) => l.id === nextLayout);
    if (!preset) return;
    updateActivePage((pg) => {
      const nextPanels = [...pg.panels];
      while (nextPanels.length < preset.panelCount) {
        nextPanels.push({
          id: createId('panel'),
          title: `${isAr ? 'مشهد' : 'Panel'} ${nextPanels.length + 1}`,
          caption: '',
          sfx: '',
          cameraAngle: 'Medium Shot',
          mood: 'heroic',
          visualPrompt: '',
          sourceRef: 'ORIGINAL',
          characterNames: [],
          bubbles: [],
        });
      }
      return {
        ...pg,
        layoutTemplate: nextLayout,
        panels: nextPanels.slice(0, preset.panelCount),
      };
    });
    setSelectedPanelIdx((i) => Math.min(i, preset.panelCount - 1));
  };

  const handleAddPage = () => {
    const newPage: StoryPage = {
      id: createId('page'),
      pageTitle: isAr ? `صفحة ${story.pages.length + 1}` : `Page ${story.pages.length + 1}`,
      layoutTemplate: 'classic_2x2',
      panels: Array.from({ length: 4 }, (_, i) => ({
        id: createId('panel'),
        title: `${isAr ? 'مشهد' : 'Panel'} ${i + 1}`,
        caption: '',
        sfx: '',
        cameraAngle: 'Medium Shot',
        mood: 'heroic',
        visualPrompt: '',
        sourceRef: 'ORIGINAL',
        characterNames: [],
        bubbles: [],
      })),
    };
    setStory((prev) => ({ ...prev, pages: [...prev.pages, newPage] }));
    setActivePageIdx(story.pages.length);
    setSelectedPanelIdx(0);
  };

  const handleDuplicatePage = () => {
    if (!activePage) return;
    const copy: StoryPage = {
      ...activePage,
      id: createId('page'),
      pageTitle: `${activePage.pageTitle} (${isAr ? 'نسخة' : 'Copy'})`,
      panels: activePage.panels.map((pn) => ({
        ...pn,
        id: createId('panel'),
        bubbles: pn.bubbles.map((b) => ({ ...b, id: createId('bub') })),
      })),
    };
    setStory((prev) => {
      const next = [...prev.pages];
      next.splice(activePageIdx + 1, 0, copy);
      return { ...prev, pages: next };
    });
    setActivePageIdx(activePageIdx + 1);
  };

  const handleDeletePage = () => {
    if (story.pages.length <= 1) return;
    setStory((prev) => ({
      ...prev,
      pages: prev.pages.filter((_, i) => i !== activePageIdx),
    }));
    setActivePageIdx((i) => Math.max(0, i - 1));
    setSelectedPanelIdx(0);
  };

  // ── Single-style lock helper & panel art generation ────────────────────────
  const applySingleLockedStyle = (nextStyle: StoryArtStyle) => {
    const preset = getArtStylePreset(nextStyle);
    setStory((prev) => ({
      ...prev,
      artStyle: nextStyle,
      colorPalette: getDefaultPaletteForStyle(nextStyle),
      styleBible: getLockedStyleBibleForStyle(nextStyle),
      updatedAt: new Date().toISOString(),
    }));
    const hasExistingArt = story.pages.some((pg) => pg.panels.some((pn) => Boolean(pn.imageUrl)));
    if (hasExistingArt) {
      showMsg(
        isAr
          ? `تم قفل القصة على ستايل "${preset.labelAr}" — اضغط «رسم كل الصفحات» لتحديث المشاهد المرسومة بنفس الستايل.`
          : `Story locked to "${preset.labelEn}" — click "Illustrate All" to repaint existing panels in one style.`
      );
    }
  };

  const applyProductionFormat = (formatId: StoryProductionFormat) => {
    const fmt = getProductionFormatPreset(formatId);
    setStory((prev) => ({
      ...prev,
      productionFormat: fmt.id,
      orientation: fmt.defaultOrientation,
      genre: fmt.defaultGenre,
      transitionStyle: fmt.defaultTransition,
      cameraMotion: fmt.defaultCameraMotion,
      updatedAt: new Date().toISOString(),
    }));
    setPreferredLayout(fmt.defaultLayout);
    setPageCount(fmt.defaultPageCount);
    setVideoMode(fmt.defaultVideoMode);
    setMusicPreset(suggestMusicPresetForGenre(fmt.defaultGenre));
  };

  const renderFormatIcon = (formatId: StoryProductionFormat) => {
    switch (formatId) {
      case 'children_picture_book':
        return BookOpen;
      case 'illustrated_novel':
        return Feather;
      case 'video_storyboard':
        return Clapperboard;
      case 'manga_webtoon':
        return Smartphone;
      case 'bedtime_fairy_tale':
        return Moon;
      case 'motion_comic_reel':
        return Film;
      case 'newspaper_strip':
        return Newspaper;
      case 'visual_novel':
        return MessageSquare;
      case 'documentary_explainer':
        return Tv;
      case 'graphic_comic':
      default:
        return Layers;
    }
  };

  const findSameCharacterRasterAnchor = (
    targetPanel: StoryPanel,
    snap: Pick<GraphicStoryProject, 'characters'>,
    excludePageIdx?: number,
    excludePanelIdx?: number
  ): string | undefined => {
    const useRef = lockCharacterRef || imageEngine === 'hf_flux_kontext';
    if (!useRef) return undefined;
    const targetActive = getPanelActiveCharacters(targetPanel, snap).map((a) =>
      a.char.name.trim().toLowerCase()
    );
    // Only apply an image reference when this panel focuses on ONE specific named character
    // so unrelated characters, multi-person scenes, and landscapes stay completely fresh!
    if (targetActive.length !== 1) return undefined;
    const targetChar = targetActive[0];

    for (let pi = 0; pi < story.pages.length; pi++) {
      for (let pj = 0; pj < story.pages[pi].panels.length; pj++) {
        if (pi === excludePageIdx && pj === excludePanelIdx) continue;
        const candPanel = story.pages[pi].panels[pj];
        const u = candPanel.imageUrl;
        if (!u || !u.startsWith('data:image/') || u.startsWith('data:image/svg+xml')) continue;
        const candActive = getPanelActiveCharacters(candPanel, snap).map((a) =>
          a.char.name.trim().toLowerCase()
        );
        if (candActive.length === 1 && candActive[0] === targetChar) {
          return u;
        }
      }
    }
    return undefined;
  };

  const generateArtForPanel = async (
    pIdx: number,
    panelIdx: number,
    panel: StoryPanel,
    lockedSnapshot?: Pick<
      GraphicStoryProject,
      'title' | 'artStyle' | 'characters' | 'styleBible' | 'colorPalette' | 'visualSeed' | 'orientation'
    > & Partial<Pick<GraphicStoryProject, 'logline' | 'genre'>>,
    referenceImageDataUrl?: string,
    engineOverride?: FreeImageEngineId
  ): Promise<{ dataUrl: string; provider: string }> => {
    const snap = lockedSnapshot ?? story;
    const preset = getArtStylePreset(snap.artStyle);
    const prompt = buildPanelArtPrompt(panel, snap);
    const storyContext = buildPanelStoryContext(panel, snap);
    const aspectRatio: '16:9' | '4:3' | '1:1' | '9:16' =
      snap.orientation === 'portrait' ? '9:16' : '16:9';
    // Offset seed per panel so scenes, poses, and characters vary cleanly while style tokens remain identical
    const panelSeed = ((snap.visualSeed + pIdx * 131 + panelIdx * 37) % 999_999) || 1;
    const effectiveEngine = engineOverride ?? imageEngine;
    const useRef =
      effectiveEngine !== 'vector_unified' &&
      (lockCharacterRef || effectiveEngine === 'hf_flux_kontext');
    const result = await generateTopicImageDataUrl({
      topic: prompt,
      subtitle: panel.title,
      styleNote: [preset.promptCue, snap.styleBible].filter(Boolean).join('. '),
      negativeCue: preset.negativeCue,
      quality: artQuality,
      aspectRatio,
      seed: panelSeed,
      strictPrompt: true,
      palette: snap.colorPalette,
      characterSheet: buildPanelCharacterSheet(panel, snap),
      imageEngine: effectiveEngine,
      referenceImageDataUrl: useRef ? referenceImageDataUrl : undefined,
      requireRaster: effectiveEngine !== 'vector_unified',
      storyContext,
    });
    const compactDataUrl = await compressPanelImageDataUrl(result.dataUrl, 768, 0.8);
    updatePanelByIndices(pIdx, panelIdx, {
      imageUrl: compactDataUrl,
      imageProvider: result.provider,
    });
    return { dataUrl: compactDataUrl, provider: result.provider };
  };

  const handleGenerateActivePanelArt = async () => {
    if (!activePanel) return;
    setIsGeneratingArt(true);
    setArtProgressLabel(isAr ? 'جارٍ رسم المشهد…' : 'Generating panel art…');
    try {
      const refUrl = findSameCharacterRasterAnchor(activePanel, story, activePageIdx, selectedPanelIdx);
      const res = await generateArtForPanel(activePageIdx, selectedPanelIdx, activePanel, undefined, refUrl);
      showMsg(
        isAr
          ? `تم توليد صورة المشهد بنفس الستايل (${res.provider}).`
          : `Panel art generated with locked style (${res.provider}).`
      );
    } catch (err) {
      if (err instanceof RasterCooldownError) {
        showMsg(
          isAr
            ? `الحصة المجانية المؤقتة لـ FLUX ممتلئة (${err.retryAfterSec}ث). انتظر ثوانٍ ثم أعد الضغط — سيبقى نفس الستايل «${stylePreset.labelAr}» مقفولًا دون تغيير.`
            : `Free FLUX quota cooldown (${err.retryAfterSec}s). Retry in a few seconds — "${stylePreset.labelEn}" remains locked.`,
          true
        );
      } else {
        showMsg(err instanceof Error ? err.message : 'Art generation failed.', true);
      }
    } finally {
      setIsGeneratingArt(false);
      setArtProgressLabel(null);
    }
  };

  const illustrateStoryJobs = async (
    targetStory: GraphicStoryProject,
    scope: 'page' | 'all',
    stopRef: React.MutableRefObject<boolean>,
    onStepLabel?: (label: string) => void,
    onStoryUpdate?: (snapshot: GraphicStoryProject) => void
  ): Promise<{ updatedStory: GraphicStoryProject; total: number; errors: number; cancelled: boolean }> => {
    const jobs: Array<{ pIdx: number; panelIdx: number; panel: StoryPanel }> = [];
    targetStory.pages.forEach((pg, pIdx) => {
      if (scope === 'page' && pIdx !== activePageIdx) return;
      pg.panels.forEach((panel, panelIdx) => {
        jobs.push({ pIdx, panelIdx, panel });
      });
    });
    if (jobs.length === 0) {
      return { updatedStory: targetStory, total: 0, errors: 0, cancelled: false };
    }

    const activePreset = getArtStylePreset(targetStory.artStyle);
    const lockedSnapshot = {
      title: targetStory.title,
      logline: targetStory.logline,
      genre: targetStory.genre,
      artStyle: targetStory.artStyle,
      characters: targetStory.characters.map((c, idx) => ({
        ...c,
        visualDescription: synthesizeCharacterLook(c, idx),
      })),
      styleBible: getLockedStyleBibleForStyle(targetStory.artStyle),
      colorPalette: [...targetStory.colorPalette],
      visualSeed: targetStory.visualSeed,
      orientation: targetStory.orientation,
    };

    const workingStory: GraphicStoryProject = {
      ...targetStory,
      pages: targetStory.pages.map((pg) => ({
        ...pg,
        panels: pg.panels.map((pn) => ({ ...pn })),
      })),
    };

    stopRef.current = false;
    setIsGeneratingArt(true);
    let done = 0;
    let errors = 0;
    const refByCharacter = new Map<string, string>();
    const useRef =
      imageEngine !== 'vector_unified' &&
      (lockCharacterRef || imageEngine === 'hf_flux_kontext');

    try {
      for (let j = 0; j < jobs.length; j++) {
        if (stopRef.current) break;
        const job = jobs[j];
        const progressMsg = isAr
          ? `رسم المشهد ${done + 1}/${jobs.length} (${activePreset.labelAr})…`
          : `Generating ${done + 1}/${jobs.length} (${activePreset.labelEn})…`;
        setArtProgressLabel(progressMsg);
        onStepLabel?.(progressMsg);

        const activeNames = getPanelActiveCharacters(job.panel, lockedSnapshot).map((a) =>
          a.char.name.trim().toLowerCase()
        );
        const sameCharRef =
          useRef && activeNames.length === 1
            ? refByCharacter.get(activeNames[0]) ||
              findSameCharacterRasterAnchor(job.panel, lockedSnapshot, job.pIdx, job.panelIdx)
            : undefined;

        let panelSuccess = false;
        const maxAttempts = imageEngine === 'vector_unified' ? 2 : 3;
        for (let attempt = 0; attempt < maxAttempts && !panelSuccess && !stopRef.current; attempt++) {
          try {
            const res = await generateArtForPanel(
              job.pIdx,
              job.panelIdx,
              job.panel,
              lockedSnapshot,
              sameCharRef,
              imageEngine
            );
            workingStory.pages[job.pIdx].panels[job.panelIdx].imageUrl = res.dataUrl;
            workingStory.pages[job.pIdx].panels[job.panelIdx].imageProvider = res.provider;
            panelSuccess = true;
            onStoryUpdate?.({
              ...workingStory,
              pages: workingStory.pages.map((pg) => ({
                ...pg,
                panels: pg.panels.map((pn) => ({ ...pn })),
              })),
            });
            if (
              useRef &&
              activeNames.length === 1 &&
              !refByCharacter.has(activeNames[0]) &&
              res.dataUrl.startsWith('data:image/') &&
              !res.dataUrl.startsWith('data:image/svg+xml')
            ) {
              refByCharacter.set(activeNames[0], res.dataUrl);
            }
          } catch (err) {
            if (
              attempt < maxAttempts - 1 &&
              err instanceof RasterCooldownError &&
              imageEngine !== 'vector_unified'
            ) {
              const waitTotal = Math.min(60, Math.max(5, err.retryAfterSec + 2));
              for (let sec = waitTotal; sec > 0 && !stopRef.current; sec--) {
                const waitMsg = isAr
                  ? `نفس الستايل (${activePreset.labelAr}) · مشهد ${done + 1}/${jobs.length}: انتظار الحصة المجانية ${sec}ث…`
                  : `Keeping ${activePreset.labelEn} · panel ${done + 1}/${jobs.length}: waiting ${sec}s…`;
                setArtProgressLabel(waitMsg);
                onStepLabel?.(waitMsg);
                await new Promise((r) => setTimeout(r, 1_000));
              }
            } else {
              break;
            }
          }
        }
        if (!panelSuccess && !stopRef.current) {
          errors++;
        }
        done++;
        if (j < jobs.length - 1 && !stopRef.current) {
          await new Promise((r) => setTimeout(r, imageEngine === 'vector_unified' ? 350 : 950));
        }
      }
    } finally {
      refByCharacter.clear();
      setIsGeneratingArt(false);
      setArtProgressLabel(null);
    }

    return {
      updatedStory: workingStory,
      total: jobs.length,
      errors,
      cancelled: stopRef.current,
    };
  };

  const handleGeneratePageArt = async (scope: 'page' | 'all') => {
    const res = await illustrateStoryJobs(story, scope, cancelArtRef, undefined, (snap) => setStory(snap));
    setStory(res.updatedStory);
    if (res.total === 0) return;
    if (res.cancelled) {
      showMsg(
        isAr
          ? `تم إيقاف الرسم مؤقتًا بعد إتمام ${res.total - res.errors} مشهد بنفس ستايل «${stylePreset.labelAr}».`
          : `Stopped after ${res.total - res.errors} panel(s) in "${stylePreset.labelEn}".`
      );
      return;
    }
    showMsg(
      res.errors === 0
        ? isAr
          ? `تم توليد جميع الصور (${res.total}) بستايل «${stylePreset.labelAr}» الموحّد مع تنوّع الشخصيات والمشاهد.`
          : `Generated all ${res.total} panels strictly in "${stylePreset.labelEn}" with varied cast & scenes.`
        : isAr
          ? `تم توليد ${res.total - res.errors} من ${res.total} صور بنفس الستايل (أعد المحاولة للبقية بعد انتهاء الحصة المجانية).`
          : `Generated ${res.total - res.errors} of ${res.total} panels in "${stylePreset.labelEn}".`,
      res.errors === res.total
    );
  };

  const handleUploadPanelImage = async (file: File) => {
    if (!activePanel) return;
    const rawDataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Failed to load image file.'));
      reader.readAsDataURL(file);
    });
    const compactDataUrl = await compressPanelImageDataUrl(rawDataUrl, 960, 0.84);
    updateActivePanel({ imageUrl: compactDataUrl, imageProvider: 'local-upload' });
    showMsg(isAr ? 'تم إدراج الصورة داخل المشهد.' : 'Applied uploaded image to panel.');
  };

  const handleWebImageSearch = async () => {
    const q = webQuery.trim() || activePanel?.title || story.title;
    if (!q) return;
    setIsSearchingWeb(true);
    try {
      const results = await searchWebImages({
        query: q,
        language: story.language,
        limit: 9,
      });
      setWebResults(results);
      if (results.length === 0) {
        showMsg(isAr ? 'لم يتم العثور على صور مطابقة.' : 'No matching images found.', true);
      }
    } catch (err) {
      showMsg(err instanceof Error ? err.message : 'Image search failed.', true);
    } finally {
      setIsSearchingWeb(false);
    }
  };

  const handlePickWebImage = async (resItem: WebImageSearchResult) => {
    setIsGeneratingArt(true);
    setArtProgressLabel(isAr ? 'جارٍ تحميل الصورة…' : 'Downloading image…');
    try {
      const fetched = await fetchImageUrlAsDataUrl(resItem.fullUrl);
      const compactDataUrl = await compressPanelImageDataUrl(fetched.dataUrl, 960, 0.84);
      updateActivePanel({ imageUrl: compactDataUrl, imageProvider: resItem.source });
      setShowWebSearch(false);
      showMsg(isAr ? 'تم إدراج الصورة من الويب بنجاح.' : 'Applied web image to panel.');
    } catch (err) {
      showMsg(err instanceof Error ? err.message : 'Could not fetch selected image.', true);
    } finally {
      setIsGeneratingArt(false);
      setArtProgressLabel(null);
    }
  };

  const handleRewriteActivePanel = async () => {
    if (!activePanel) return;
    setIsRewritingPanel(true);
    try {
      const resp = await fetch('/api/stories/rewrite-panel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          storyTitle: story.title,
          artStyle: story.artStyle,
          productionFormat: story.productionFormat || 'graphic_comic',
          language: story.language,
          model: selectedModel === 'auto' ? undefined : selectedModel,
          instruction: rewriteInstruction,
          panel: activePanel,
        }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data.panel) throw new Error(data.error || `HTTP ${resp.status}`);
      updateActivePanel({
        title: data.panel.title || activePanel.title,
        caption: data.panel.caption ?? activePanel.caption,
        sfx: data.panel.sfx ?? activePanel.sfx,
        cameraAngle: data.panel.cameraAngle || activePanel.cameraAngle,
        mood: data.panel.mood || activePanel.mood,
        visualPrompt: data.panel.visualPrompt || activePanel.visualPrompt,
        bubbles: Array.isArray(data.panel.bubbles) ? data.panel.bubbles : activePanel.bubbles,
      });
      setRewriteInstruction('');
      showMsg(isAr ? 'تم تحسين المشهد بالذكاء الاصطناعي.' : 'Panel rewritten with AI.');
    } catch (err) {
      showMsg(err instanceof Error ? err.message : 'Panel rewrite failed.', true);
    } finally {
      setIsRewritingPanel(false);
    }
  };

  // ── Bubble & character editors ─────────────────────────────────────────────
  const handleAddBubble = () => {
    if (!activePanel) return;
    const b: StoryBubble = {
      id: createId('bub'),
      speaker: story.characters[0]?.name || (isAr ? 'الراوي' : 'Speaker'),
      text: isAr ? 'أضف الحوار هنا…' : 'Enter dialogue…',
      type: 'speech',
      x: isAr ? 68 : 32,
      y: 26,
    };
    updateActivePanel({ bubbles: [...activePanel.bubbles, b] });
  };

  const handleUpdateBubble = (id: string, patch: Partial<StoryBubble>) => {
    if (!activePanel) return;
    updateActivePanel({
      bubbles: activePanel.bubbles.map((b) => (b.id === id ? { ...b, ...patch } : b)),
    });
  };

  const handleDeleteBubble = (id: string) => {
    if (!activePanel) return;
    updateActivePanel({ bubbles: activePanel.bubbles.filter((b) => b.id !== id) });
  };

  const handleAddCharacter = () => {
    setAutoGenerateCharacters(false);
    const idx = story.characters.length;
    const name = isAr ? `شخصية ${idx + 1}` : `Character ${idx + 1}`;
    const role = isAr ? 'بطل رئيسي' : 'Lead Role';
    const accentColor = ['#0b57d0', '#0f766e', '#b45309', '#be123c', '#4338ca'][idx % 5];
    const ch: StoryCharacter = {
      id: createId('char'),
      name,
      role,
      visualDescription: synthesizeCharacterLook({ name, role, visualDescription: '', accentColor }, idx),
      accentColor,
    };
    setStory((prev) => ({ ...prev, characters: [...prev.characters, ch] }));
  };

  const handleGenerateCastForTopic = async () => {
    if (!story.title.trim() && !premise.trim() && story.sources.length === 0) {
      showMsg(
        isAr
          ? 'اكتب عنوان القصة أو فكرتها أو أضف مصدراً أولاً لتوليد الشخصيات المناسبة.'
          : 'Enter a story title, premise, or attach a source first.',
        true
      );
      return;
    }
    setIsGeneratingCharacters(true);
    setNotice(null);
    try {
      const resp = await fetch('/api/stories/generate-characters', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: story.title,
          premise,
          genre: story.genre,
          artStyle: story.artStyle,
          language: story.language,
          count: 4,
          model: selectedModel === 'auto' ? undefined : selectedModel,
          sources: story.sources.map((s) => ({
            id: s.id,
            title: s.title,
            kind: s.kind,
            content: s.content,
            location: s.location,
          })),
        }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) throw new Error(data.error || `HTTP ${resp.status}`);
      const list = Array.isArray(data.characters) ? (data.characters as StoryCharacter[]) : [];
      if (list.length === 0) throw new Error('No characters generated.');
      setStory((prev) => ({ ...prev, characters: list }));
      setAutoGenerateCharacters(false);
      showMsg(
        isAr
          ? `تم توليد ${list.length} شخصيات متوافقة مع الموضوع: ${list.map((c) => c.name).join('، ')}`
          : `Generated ${list.length} topic-matched characters: ${list.map((c) => c.name).join(', ')}`
      );
    } catch (err) {
      showMsg(err instanceof Error ? err.message : 'Character generation failed.', true);
    } finally {
      setIsGeneratingCharacters(false);
    }
  };

  // ── Export handlers ────────────────────────────────────────────────────────
  const handleExportCurrentPng = async () => {
    if (!activePage) return;
    try {
      const png = await renderStoryPageToPngDataUrl(activePage, story, activePageIdx, story.pages.length);
      downloadDataUrlFile(png, `${safeSlug(story.title)}_p${activePageIdx + 1}.png`);
      showMsg(isAr ? 'تم تنزيل الصفحة بصيغة PNG عالية الدقة.' : 'Downloaded high-res PNG page.');
    } catch (err) {
      showMsg(err instanceof Error ? err.message : 'PNG export failed.', true);
    }
  };

  const handleExportZip = async () => {
    setIsExportingZip(true);
    try {
      const zip = await exportAllPagesAsZip(story);
      downloadBlobFile(zip, `${safeSlug(story.title)}_comic_pack.zip`);
      showMsg(isAr ? 'تم تصدير حزمة القصة كاملة (ZIP).' : 'Exported complete comic ZIP bundle.');
    } catch (err) {
      showMsg(err instanceof Error ? err.message : 'ZIP export failed.', true);
    } finally {
      setIsExportingZip(false);
    }
  };

  const handleExportPdf = async () => {
    setIsExportingPdf(true);
    try {
      const isPortrait = story.orientation === 'portrait';
      const pdf = new jsPDF({
        orientation: isPortrait ? 'portrait' : 'landscape',
        unit: 'px',
        format: isPortrait ? [600, 800] : [800, 500],
      });
      const pw = pdf.internal.pageSize.getWidth();
      const ph = pdf.internal.pageSize.getHeight();
      for (let i = 0; i < story.pages.length; i++) {
        if (i > 0) pdf.addPage();
        const dataUrl = await renderStoryPageToPngDataUrl(story.pages[i], story, i, story.pages.length);
        pdf.addImage(dataUrl, 'PNG', 0, 0, pw, ph, undefined, 'FAST');
      }
      pdf.save(`${safeSlug(story.title)}.pdf`);
      showMsg(isAr ? 'تم تصدير كتاب القصة بصيغة PDF.' : 'Exported print-ready PDF comic book.');
    } catch (err) {
      showMsg(err instanceof Error ? err.message : 'PDF export failed.', true);
    } finally {
      setIsExportingPdf(false);
    }
  };

  const synthesizeStoryAudioFromStory = async (targetStory: GraphicStoryProject) => {
    const dialogueLines = buildStoryDialogueLines(targetStory);
    const narrationText = buildStoryNarrationScript(targetStory);
    const effectiveMode =
      audioMode === 'podcast' && dialogueLines.length > 0 ? 'podcast' : 'narration';

    const payload =
      effectiveMode === 'podcast'
        ? {
            mode: 'podcast',
            language: targetStory.language,
            voiceModel: voiceModel === 'auto' ? undefined : voiceModel,
            script: dialogueLines,
          }
        : {
            mode: 'narration',
            language: targetStory.language,
            voice: narratorVoice,
            voiceModel: voiceModel === 'auto' ? undefined : voiceModel,
            text: narrationText,
          };

    if (
      (effectiveMode === 'podcast' && (!payload.script || payload.script.length === 0)) ||
      (effectiveMode === 'narration' && !payload.text)
    ) {
      throw new Error(
        isAr ? 'أضف نصًا أو حوارًا في المشاهد أولًا لتوليد الصوت.' : 'Add story captions or dialogue first.'
      );
    }

    const resp = await fetch('/api/courses/generate-audio', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok || !data.audioBase64) {
      throw new Error(data.error || `HTTP ${resp.status}`);
    }
    const binStr = atob(String(data.audioBase64));
    const bytes = new Uint8Array(binStr.length);
    for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
    const mimeType = String(data.mimeType || 'audio/wav');
    const ext = mimeType.includes('mpeg') || mimeType.includes('mp3') ? 'mp3' : 'wav';
    const blob = new Blob([bytes], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const modelTag = String(data.modelUsed || (voiceModel === 'auto' ? 'AI' : voiceModel));
    if (storyAudio?.url) URL.revokeObjectURL(storyAudio.url);
    const track = {
      url,
      mimeType,
      ext,
      label:
        effectiveMode === 'podcast'
          ? isAr ? `حوار الشخصيات (${modelTag})` : `AI Dialogue (${modelTag})`
          : isAr ? `تعليق صوتي · ${narratorVoice} (${modelTag})` : `AI Narration (${modelTag})`,
    };
    setStoryAudio(track);
    return track;
  };

  const handleGenerateStoryAudio = async () => {
    setIsGeneratingAudio(true);
    setNotice(null);
    try {
      await synthesizeStoryAudioFromStory(story);
      showMsg(
        isAr
          ? 'تم توليد الصوت بنجاح! يمكنك الاستماع إليه الآن وسيُدمج تلقائيًا في فيديو MP4.'
          : 'Audio voiceover ready! Preview below — it will mix automatically into your MP4.'
      );
    } catch (err) {
      showMsg(err instanceof Error ? err.message : 'Audio generation failed.', true);
    } finally {
      setIsGeneratingAudio(false);
    }
  };

  const handleUploadStoryAudio = (file: File) => {
    const url = URL.createObjectURL(file);
    const ext = file.name.split('.').pop()?.toLowerCase() || 'mp3';
    if (storyAudio?.url) URL.revokeObjectURL(storyAudio.url);
    setStoryAudio({
      url,
      mimeType: file.type || 'audio/mpeg',
      ext,
      label: file.name,
    });
    showMsg(
      isAr
        ? `تم إرفاق الملف الصوتي: ${file.name}`
        : `Attached audio track: ${file.name}`
    );
  };

  const handleClearStoryAudio = () => {
    if (storyAudio?.url) URL.revokeObjectURL(storyAudio.url);
    setStoryAudio(null);
  };

  const composeStoryMusicFor = async (targetStory: GraphicStoryProject) => {
    const presetObj = STORY_MUSIC_PRESETS.find((p) => p.id === musicPreset) ?? STORY_MUSIC_PRESETS[0];
    const estDuration = Math.min(60, Math.max(18, targetStory.pages.length * secPerPage));
    const musicRes = await generateStoryMusicTrack({
      engine: musicEngine,
      presetId: musicPreset,
      storyTitle: targetStory.title || 'Story',
      durationSec: estDuration,
    });
    if (storyMusic?.url) URL.revokeObjectURL(storyMusic.url);
    const track = {
      url: musicRes.url,
      mimeType: musicRes.mimeType,
      ext: musicRes.ext,
      label: `${isAr ? presetObj.labelAr : presetObj.labelEn} (${musicRes.provider})`,
    };
    setStoryMusic(track);
    return track;
  };

  const handleGenerateStoryMusic = async () => {
    setIsGeneratingMusic(true);
    setNotice(null);
    try {
      const track = await composeStoryMusicFor(story);
      showMsg(
        isAr
          ? `تم تأليف الموسيقى التصويرية (${track.label}) بنجاح وستُدمج تلقائيًا في الفيديو!`
          : `Soundtrack ready (${track.label}) — will mix automatically into your MP4!`
      );
    } catch (err) {
      showMsg(err instanceof Error ? err.message : 'Music generation failed.', true);
    } finally {
      setIsGeneratingMusic(false);
    }
  };

  const handleUploadStoryMusic = (file: File) => {
    const url = URL.createObjectURL(file);
    const ext = file.name.split('.').pop()?.toLowerCase() || 'mp3';
    if (storyMusic?.url) URL.revokeObjectURL(storyMusic.url);
    setStoryMusic({
      url,
      mimeType: file.type || 'audio/mpeg',
      ext,
      label: file.name,
    });
    showMsg(isAr ? `تم إرفاق الموسيقى: ${file.name}` : `Attached music: ${file.name}`);
  };

  const handleClearStoryMusic = () => {
    if (storyMusic?.url) URL.revokeObjectURL(storyMusic.url);
    setStoryMusic(null);
  };

  const handleGeneratePanelFreeClip = async () => {
    const activePage = story.pages[activePageIdx] || story.pages[0];
    const targetPanel = activePage?.panels[selectedPanelIdx] || activePage?.panels[0];
    const prompt = [
      targetPanel?.visualPrompt,
      targetPanel?.caption,
      targetPanel?.title,
      story.title,
    ]
      .filter(Boolean)
      .join('. ')
      .trim()
      .slice(0, 460);
    if (!prompt) {
      showMsg(isAr ? 'أضف وصفاً أو نصاً للمشهد أولاً.' : 'Add a scene prompt or caption first.', true);
      return;
    }
    setIsGeneratingFreeClip(true);
    setNotice(null);
    try {
      const clip = await generateFreeAiVideoClip({
        prompt,
        model: freeVideoModel,
        aspectRatio: story.orientation === 'portrait' ? '9:16' : '16:9',
        durationSec: 3,
      });
      setFreeClipResult(clip);
      showMsg(
        isAr
          ? `تم توليد مقطع فيديو AI مجاني عبر ${clip.provider}!`
          : `Generated free AI video clip via ${clip.provider}!`
      );
    } catch (err) {
      showMsg(
        err instanceof Error
          ? err.message
          : isAr
            ? 'مساحات ZeroGPU المجانية مزدحمة مؤقتاً — أعد المحاولة بعد قليل.'
            : 'Free AI video Spaces are temporarily busy.',
        true
      );
    } finally {
      setIsGeneratingFreeClip(false);
    }
  };

  const handleRenderVideo = async () => {
    setIsRenderingVideo(true);
    setVideoProgress(0);
    setVideoStatus(isAr ? 'بدء إنتاج الفيديو…' : 'Starting video render…');
    try {
      const res = await renderStoryToVideo(story, {
        secPerPage,
        videoMode,
        videoResolution,
        cinemaPolish,
        kineticTextMotion,
        sceneAtmosphere,
        transitionStyle: story.transitionStyle,
        cameraMotion: story.cameraMotion,
        outputFormat: videoFormat,
        audioUrl: storyAudio?.url ?? null,
        musicUrl: storyMusic?.url ?? null,
        includeAmbientScore,
        onProgress: (pct, msg) => {
          setVideoProgress(pct);
          setVideoStatus(msg);
        },
      });
      if (videoResult?.url) URL.revokeObjectURL(videoResult.url);
      setVideoResult({ url: res.url, mimeType: res.mimeType, extension: res.extension });
      const audioSummaryAr =
        res.hasVoice && res.hasMusic
          ? ' · صوت + موسيقى'
          : res.hasVoice
            ? ' · صوت'
            : res.hasMusic
              ? ' · موسيقى'
              : '';
      const audioSummaryEn =
        res.hasVoice && res.hasMusic
          ? ' · voice + music'
          : res.hasVoice
            ? ' · voice'
            : res.hasMusic
              ? ' · music'
              : '';
      showMsg(
        isAr
          ? `الفيديو المصوّر جاهز للتنزيل بصيغة ${res.extension.toUpperCase()} (${Math.round(res.durationSec)} ث${audioSummaryAr}).`
          : `Story video ready (${res.extension.toUpperCase()} · ${Math.round(res.durationSec)}s${audioSummaryEn}).`
      );
    } catch (err) {
      showMsg(err instanceof Error ? err.message : 'Video rendering failed.', true);
    } finally {
      setIsRenderingVideo(false);
    }
  };

  // ── End-to-End 1-Click Story → Art → Music → Voice → MP4 Video Workflow ──
  const handleRunFullWorkflow = async () => {
    const activeSources = getActiveStorySources(story.sources);
    const hasCustomTitle =
      userEditedTitle &&
      !isDefaultStarterTitle(story.title) &&
      !recentTitles.some((t) => t.trim().toLowerCase() === story.title.trim().toLowerCase());
    if (!hasCustomTitle && !premise.trim() && activeSources.length === 0) {
      showMsg(
        isAr
          ? story.sources.length > 0
            ? 'المصادر الحالية استُخدمت في قصة سابقة — استورد مصادر جديدة أو اكتب فكرة/عنواناً مختلفاً.'
            : 'اكتب عنوانًا أو فكرة للقصة أو أضف مصدرًا واحدًا لتشغيل الوورك فلو الكامل.'
          : story.sources.length > 0
            ? 'These sources were already used in a previous story — import new sources or enter a fresh idea.'
            : 'Enter a story title, premise, or source first to run the full video workflow.',
        true
      );
      return;
    }
    const strictSourceOnly = activeSources.length > 0;
    const avoidTitles = Array.from(
      new Set([
        ...recentTitles,
        ...(hasCustomTitle ? [] : [story.title]),
      ].filter(Boolean))
    );

    const stepLabels = isAr
      ? [
          '1. كتابة السيناريو وتوليد شخصيات القصة',
          '2. رسم كل المشاهد بالستايل المقفول',
          '3. تأليف الموسيقى التصويرية المجانية',
          '4. توليد التعليق / الحوار الصوتي',
          '5. مونتاج وإنتاج الفيديو النهائي MP4',
        ]
      : [
          '1. Write story script & generate cast',
          '2. Illustrate all panels in locked style',
          '3. Compose free AI soundtrack',
          '4. Synthesize AI voiceover / dialogue',
          '5. Render final MP4 video',
        ];

    const setStep = (idx: number, patch: Partial<WorkflowStepState>) => {
      setWorkflowSteps((prev) =>
        prev.map((st, i) => (i === idx ? { ...st, ...patch } : st))
      );
    };

    cancelWorkflowRef.current = false;
    setIsRunningWorkflow(true);
    setNotice(null);
    setWorkflowSteps(stepLabels.map((label, i) => ({ label, status: i === 0 ? 'active' : 'pending' })));

    try {
      // Stage 1: Script & topic characters
      setIsGeneratingStory(true);
      let builtStory: GraphicStoryProject;
      try {
        const resp = await fetch('/api/stories/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: hasCustomTitle ? story.title.trim() : '',
            avoidTitles,
            strictSourceOnly,
            premise: strictSourceOnly && !premise.trim() ? '' : premise,
            genre: story.genre,
            artStyle: story.artStyle,
            productionFormat: story.productionFormat || 'graphic_comic',
            language: story.language,
            orientation: story.orientation,
            pageCount,
            preferredLayout,
            model: selectedModel === 'auto' ? undefined : selectedModel,
            autoGenerateCharacters: autoGenerateCharacters || strictSourceOnly,
            characters:
              autoGenerateCharacters || strictSourceOnly
                ? []
                : story.characters.map((c) => ({
                    name: c.name,
                    role: c.role,
                    look: c.visualDescription,
                  })),
            sources: activeSources.map((s) => ({
              id: s.id,
              title: s.title,
              kind: s.kind,
              content: s.content,
              location: s.location,
            })),
          }),
        });
        const data = await resp.json().catch(() => ({}));
        if (!resp.ok) throw new Error(data.error || `HTTP ${resp.status}`);
        const markedSources = activeSources.map((s) => ({ ...s, isPrevious: true }));
        const rawNext = normalizeGraphicStory(data, {
          ...story,
          sources: markedSources,
        });
        const distinctTitle = ensureDistinctStoryTitle(
          rawNext.title,
          avoidTitles,
          activeSources.map((s) => s.title)
        );
        builtStory = {
          ...rawNext,
          title: distinctTitle,
          sources: markedSources,
          artStyle: story.artStyle,
          productionFormat: story.productionFormat || 'graphic_comic',
          colorPalette: [...story.colorPalette],
          styleBible: getLockedStyleBibleForStyle(story.artStyle),
        };
        setStory(builtStory);
        recordStoryTitle(distinctTitle);
        setUserEditedTitle(false);
        setActivePageIdx(0);
        setSelectedPanelIdx(0);
        setStep(0, {
          status: 'done',
          detail: isAr ? `${builtStory.pages.length} صفحات` : `${builtStory.pages.length} pages`,
        });
      } catch (err) {
        setStep(0, { status: 'error', detail: err instanceof Error ? err.message : 'Failed' });
        throw err;
      } finally {
        setIsGeneratingStory(false);
      }

      if (cancelWorkflowRef.current) return;

      // Stage 2: Illustrate every panel strictly in locked style & update Studio live
      setStep(1, { status: 'active' });
      const artRes = await illustrateStoryJobs(
        builtStory,
        'all',
        cancelWorkflowRef,
        (detail) => setStep(1, { detail }),
        (snap) => setStory(snap)
      );
      const illustratedStory = artRes.updatedStory;
      setStory(illustratedStory);
      if (artRes.cancelled) {
        setStep(1, { status: 'error', detail: isAr ? 'تم الإيقاف' : 'Cancelled' });
        showMsg(isAr ? 'تم إيقاف الوورك فلو مع حفظ ما تم توليده.' : 'Workflow stopped; progress kept.');
        return;
      }
      const okPanels = artRes.total - artRes.errors;
      setStep(1, {
        status: okPanels === 0 && artRes.total > 0 ? 'error' : 'done',
        detail: isAr ? `${okPanels}/${artRes.total} مشهد` : `${okPanels}/${artRes.total} panels`,
      });

      if (cancelWorkflowRef.current) return;

      // Stage 3: Compose Free Music Track (always guarantee a real playable WAV track)
      setStep(2, { status: 'active' });
      let musicUrl: string | null = storyMusic?.url ?? null;
      setIsGeneratingMusic(true);
      try {
        const track = await composeStoryMusicFor(illustratedStory);
        musicUrl = track.url;
        setStep(2, { status: 'done', detail: track.ext.toUpperCase() });
      } catch {
        try {
          const presetObj = STORY_MUSIC_PRESETS.find((p) => p.id === musicPreset) ?? STORY_MUSIC_PRESETS[0];
          const fallbackMusic = await composeProceduralMusicWav({
            presetId: musicPreset,
            durationSec: Math.min(60, Math.max(18, illustratedStory.pages.length * secPerPage)),
            seedText: illustratedStory.title || 'Story',
          });
          if (storyMusic?.url) URL.revokeObjectURL(storyMusic.url);
          setStoryMusic({
            url: fallbackMusic.url,
            mimeType: fallbackMusic.mimeType,
            ext: fallbackMusic.ext,
            label: `${isAr ? presetObj.labelAr : presetObj.labelEn} (${fallbackMusic.provider})`,
          });
          musicUrl = fallbackMusic.url;
          setStep(2, { status: 'done', detail: 'WAV' });
        } catch (musicErr) {
          setStep(2, {
            status: 'error',
            detail: musicErr instanceof Error ? musicErr.message.slice(0, 48) : isAr ? 'تعذر توليد الموسيقى' : 'Music failed',
          });
        }
      } finally {
        setIsGeneratingMusic(false);
      }

      if (cancelWorkflowRef.current) return;

      // Stage 4: Synthesize Free Voiceover / Dubbing
      setStep(3, { status: 'active' });
      let audioUrl: string | null = storyAudio?.url ?? null;
      setIsGeneratingAudio(true);
      try {
        const vTrack = await synthesizeStoryAudioFromStory(illustratedStory);
        audioUrl = vTrack.url;
        setStep(3, { status: 'done', detail: vTrack.ext.toUpperCase() });
      } catch (voiceErr) {
        const vMsg = voiceErr instanceof Error ? voiceErr.message : 'TTS failed';
        setStep(3, { status: 'error', detail: vMsg.slice(0, 56) });
      } finally {
        setIsGeneratingAudio(false);
      }

      if (cancelWorkflowRef.current) return;

      // Stage 5: Render final MP4 video with deterministically muxed voiceover + music
      setStep(4, { status: 'active' });
      setIsRenderingVideo(true);
      setVideoProgress(0);
      try {
        const res = await renderStoryToVideo(illustratedStory, {
          secPerPage,
          videoMode,
          videoResolution,
          cinemaPolish,
          kineticTextMotion,
          sceneAtmosphere,
          transitionStyle: illustratedStory.transitionStyle,
          cameraMotion: illustratedStory.cameraMotion,
          outputFormat: videoFormat,
          audioUrl,
          musicUrl,
          includeAmbientScore,
          onProgress: (pct, msg) => {
            setVideoProgress(pct);
            setVideoStatus(msg);
            setStep(4, { detail: `${pct}%` });
          },
        });
        if (videoResult?.url) URL.revokeObjectURL(videoResult.url);
        setVideoResult({ url: res.url, mimeType: res.mimeType, extension: res.extension });
        const trackTagAr =
          res.hasVoice && res.hasMusic
            ? 'صوت + موسيقى'
            : res.hasVoice
              ? 'صوت فقط'
              : res.hasMusic
                ? 'موسيقى فقط'
                : 'بدون صوت';
        const trackTagEn =
          res.hasVoice && res.hasMusic
            ? 'voice + music'
            : res.hasVoice
              ? 'voice only'
              : res.hasMusic
                ? 'music only'
                : 'silent';
        setStep(4, {
          status: 'done',
          detail: `${Math.round(res.durationSec)}s ${res.extension.toUpperCase()} (${isAr ? trackTagAr : trackTagEn})`,
        });
        setActiveTab('export');
        showMsg(
          isAr
            ? `اكتمل الوورك فلو! ${illustratedStory.pages.length} صفحات (${okPanels}/${artRes.total} مشهد مصوّر) · ${trackTagAr} · فيديو ${res.extension.toUpperCase()} (${Math.round(res.durationSec)} ث).`
            : `Workflow complete! ${illustratedStory.pages.length} pages (${okPanels}/${artRes.total} illustrated) · ${trackTagEn} · ${res.extension.toUpperCase()} (${Math.round(res.durationSec)}s).`
        );
      } finally {
        setIsRenderingVideo(false);
      }
    } catch (err) {
      showMsg(err instanceof Error ? err.message : 'Workflow failed.', true);
    } finally {
      setIsRunningWorkflow(false);
    }
  };

  const handleCopyScript = async () => {
    try {
      await navigator.clipboard.writeText(buildStoryMarkdownScript(story));
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 1800);
    } catch {
      showMsg(isAr ? 'تعذر النسخ التلقائي — نزّل ملف JSON أو ZIP.' : 'Clipboard blocked — use ZIP export.', true);
    }
  };

  const handleImportJson = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Record<string, unknown>;
      const next = normalizeGraphicStory(parsed);
      setStory(next);
      setActivePageIdx(0);
      setSelectedPanelIdx(0);
      setActiveTab('studio');
      showMsg(isAr ? `تم استيراد القصة: ${next.title}` : `Imported story: ${next.title}`);
    } catch (err) {
      showMsg(err instanceof Error ? err.message : 'Invalid story JSON file.', true);
    }
  };

  const pageBoxes = activePage ? getPanelBoxesForLayout(activePage.layoutTemplate, isAr) : [];

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4"
    >
      <div className="w-full max-w-[1420px] h-[94vh] rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden text-slate-900 dark:text-slate-100">
        {/* Top Bar Contract: 3 clean zones */}
        <header className="px-5 py-3 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between gap-6 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0 shrink-0">
            <BookOpen className="w-5 h-5 text-[#0b57d0] dark:text-sky-400 shrink-0" />
            <h2 className="text-base font-bold tracking-tight whitespace-nowrap">
              {isAr ? 'ستوديو القصص المصورة' : 'Graphic Story Studio'}
            </h2>
          </div>

          <nav className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg shrink-0">
            {(
              [
                { id: 'sources', ar: 'المصادر والإعداد', en: 'Sources & Brief' },
                { id: 'studio', ar: 'الصفحات والمشاهد', en: 'Pages & Panels' },
                { id: 'export', ar: 'التصدير والإخراج', en: 'Export & Publish' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === tab.id
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {isAr ? tab.ar : tab.en}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        {/* Quiet inline notice bar */}
        {notice && (
          <div
            className={`px-5 py-2 text-xs font-medium border-b flex items-center justify-between gap-3 shrink-0 ${
              notice.isError
                ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200 border-rose-200 dark:border-rose-900'
                : 'bg-sky-50 dark:bg-sky-950/40 text-sky-900 dark:text-sky-200 border-sky-200 dark:border-sky-900'
            }`}
          >
            <span className="truncate">{notice.text}</span>
            <button type="button" onClick={() => setNotice(null)} className="shrink-0 opacity-70 hover:opacity-100">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* ── TAB 1: SOURCES & SETUP ─────────────────────────────────────────── */}
        {activeTab === 'sources' && (
          <div className="flex-1 min-h-0 overflow-y-auto">
            <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Primary column: story brief + sources */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {isAr ? '01. اختر مصدر القصة' : '01. Choose Your Story Source'}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {isAr
                        ? 'كل قصة تُبنى بعناوين مختلفة ومستوحاة من المصادر المستوردة حالياً فقط (يتم استبدال المصادر السابقة تلقائياً).'
                        : 'Each story gets a unique title grounded exclusively in the currently imported sources.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleStartNewStory}
                    className="h-8 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 shrink-0"
                  >
                    <FilePlus2 className="w-3.5 h-3.5 text-[#0b57d0]" />
                    <span>{isAr ? 'قصة جديدة' : 'New Story'}</span>
                  </button>
                </div>

                {/* Story Production Format Gallery */}
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {isAr
                        ? `طريقة إنتاج القصة (${STORY_PRODUCTION_FORMATS.length} طرق مشهورة)`
                        : `Story Production Format (${STORY_PRODUCTION_FORMATS.length} Formats)`}
                    </span>
                    {(() => {
                      const activeFmt = getProductionFormatPreset(story.productionFormat);
                      const suggestedPreset = getArtStylePreset(activeFmt.suggestedArtStyle);
                      if (story.artStyle === activeFmt.suggestedArtStyle) return null;
                      return (
                        <button
                          type="button"
                          onClick={() => applySingleLockedStyle(activeFmt.suggestedArtStyle)}
                          className="text-[11px] font-semibold text-[#0b57d0] dark:text-sky-400 hover:underline inline-flex items-center gap-1"
                        >
                          <Sparkles className="w-3 h-3" />
                          <span>
                            {isAr
                              ? `تطبيق الستايل المقترح: ${suggestedPreset.labelAr}`
                              : `Use suggested: ${suggestedPreset.labelEn}`}
                          </span>
                        </button>
                      );
                    })()}
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-1.5">
                    {STORY_PRODUCTION_FORMATS.map((fmt) => {
                      const FmtIcon = renderFormatIcon(fmt.id);
                      const active = (story.productionFormat || 'graphic_comic') === fmt.id;
                      return (
                        <button
                          key={fmt.id}
                          type="button"
                          onClick={() => applyProductionFormat(fmt.id)}
                          title={isAr ? fmt.summaryAr : fmt.summaryEn}
                          className={`flex flex-col items-start gap-1 px-2.5 py-2 rounded-lg border text-start transition-colors ${
                            active
                              ? 'border-[#0b57d0] bg-[#0b57d0]/8 dark:bg-sky-950/40 text-slate-900 dark:text-white'
                              : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          <div className="flex items-center justify-between w-full gap-1">
                            <FmtIcon className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-[#0b57d0] dark:text-sky-400' : 'text-slate-500'}`} />
                            {active && <Check className="w-3 h-3 text-[#0b57d0] shrink-0" />}
                          </div>
                          <span className="text-[11px] font-semibold leading-tight line-clamp-1">
                            {isAr ? fmt.labelAr : fmt.labelEn}
                          </span>
                          <span className="text-[10px] leading-snug text-slate-500 dark:text-slate-400 line-clamp-2">
                            {isAr ? fmt.summaryAr : fmt.summaryEn}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Source mode selector */}
                <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-lg w-fit border border-slate-200 dark:border-slate-800">
                  {(
                    [
                      { id: 'scratch', ar: 'من الصفر', en: 'From Scratch', Icon: FilePlus2 },
                      { id: 'external', ar: 'مصادر خارجية وملفات', en: 'External Files & URLs', Icon: Link2 },
                      { id: 'ai', ar: 'مصادر بالذكاء الاصطناعي', en: 'AI Sources', Icon: Sparkles },
                    ] as const
                  ).map(({ id, ar, en, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSourceMode(id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap transition-colors ${
                        sourceMode === id
                          ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{isAr ? ar : en}</span>
                    </button>
                  ))}
                </div>

                {/* Story Title & Premise */}
                <div className="space-y-4">
                  <label className="block space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        {isAr ? 'عنوان القصة المصورة (اختياري)' : 'Story Title (optional)'}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        {isAr ? 'يُولّد عنوان فريد تلقائياً إن تُرك فارغاً' : 'Auto-generates a unique title'}
                      </span>
                    </div>
                    <input
                      dir="auto"
                      value={story.title}
                      onChange={(e) => {
                        setUserEditedTitle(true);
                        setStory((p) => ({ ...p, title: e.target.value }));
                      }}
                      placeholder={
                        isAr
                          ? 'اتركه فارغاً ليبتكر عنواناً مختلفاً من المصادر المستوردة…'
                          : 'Leave blank to generate a unique title from current sources…'
                      }
                      className="w-full h-10 px-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm outline-none focus:ring-2 focus:ring-[#0b57d0]/30 focus:border-[#0b57d0]"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {isAr ? 'الفكرة الأساسية / التوجيه الدرامي' : 'Premise & Creative Direction'}
                    </span>
                    <textarea
                      dir="auto"
                      rows={3}
                      value={premise}
                      onChange={(e) => setPremise(e.target.value)}
                      placeholder={
                        isAr
                          ? 'صف الحبكة أو الرسالة أو الأجواء أو كيف تريد تحويل المصادر إلى قصة مشوقة…'
                          : 'Describe the plot arc, tone, target audience, or how to adapt attached sources…'
                      }
                      className="w-full p-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm outline-none focus:ring-2 focus:ring-[#0b57d0]/30 focus:border-[#0b57d0] resize-none"
                    />
                  </label>
                </div>

                {/* External sources input panel */}
                {sourceMode === 'external' && (
                  <div className="space-y-5 pt-4 border-t border-slate-200 dark:border-slate-800">
                    {/* URL Extractor (YouTube, Vimeo, Video, Websites) */}
                    <div className="space-y-2">
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                        {isAr
                          ? 'رابط يوتيوب أو فيديو أو موقع ويب'
                          : 'YouTube, Vimeo, Video URL, or Website'}
                      </span>
                      <div className="flex gap-2">
                        <input
                          dir="ltr"
                          value={urlInput}
                          onChange={(e) => setUrlInput(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && void handleAddUrlSource()}
                          placeholder="https://youtube.com/watch?v=... or https://example.com/article"
                          className="flex-1 h-10 px-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs outline-none focus:border-[#0b57d0]"
                        />
                        <button
                          type="button"
                          disabled={isBusySource || !urlInput.trim()}
                          onClick={() => void handleAddUrlSource()}
                          className="px-4 h-10 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold disabled:opacity-50 whitespace-nowrap inline-flex items-center gap-1.5"
                        >
                          {isBusySource ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Globe className="w-3.5 h-3.5" />}
                          <span>{isAr ? 'استخراج' : 'Fetch'}</span>
                        </button>
                      </div>
                    </div>

                    {/* Universal File Uploader */}
                    <div
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        void handleUploadFiles(e.dataTransfer.files);
                      }}
                      className="p-6 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/50 text-center space-y-2"
                    >
                      <Upload className="w-6 h-6 mx-auto text-slate-400" />
                      <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                        {isAr ? 'اسحب الملفات هنا أو اختر من جهازك' : 'Drop any file here or browse'}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {isAr
                          ? 'فيديو (MP4, WebM, MOV) · صوت (MP3, WAV, M4A) · مستندات (PDF, DOCX, PPTX, XLSX, TXT, MD, SRT, CSV, JSON) · صور'
                          : 'Video (MP4, WebM, MOV) · Audio (MP3, WAV, M4A) · Docs (PDF, DOCX, PPTX, XLSX, TXT, MD, SRT, CSV, JSON) · Images'}
                      </p>
                      <button
                        type="button"
                        disabled={isBusySource}
                        onClick={() => fileInputRef.current?.click()}
                        className="mt-1 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50"
                      >
                        {isBusySource
                          ? isAr ? 'جارٍ التحليل…' : 'Processing…'
                          : isAr ? 'اختيار ملفات' : 'Select Files'}
                      </button>
                      <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        accept=".pdf,.docx,.pptx,.xlsx,.odt,.odp,.txt,.md,.csv,.json,.xml,.html,.htm,.srt,.vtt,.tex,.rtf,.mp4,.webm,.mov,.mkv,.avi,.mp3,.wav,.m4a,.ogg,.flac,.png,.jpg,.jpeg,.webp,.gif"
                        className="hidden"
                        onChange={(e) => {
                          void handleUploadFiles(e.target.files);
                          e.target.value = '';
                        }}
                      />
                    </div>

                    {/* Paste text / transcript */}
                    <div className="space-y-2">
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                        {isAr ? 'أو الصق نصًا / تفريغ فيديو / مقالًا' : 'Or paste transcript / article / notes'}
                      </span>
                      <input
                        dir="auto"
                        value={pasteTitle}
                        onChange={(e) => setPasteTitle(e.target.value)}
                        placeholder={isAr ? 'عنوان المصدر (اختياري)' : 'Source title (optional)'}
                        className="w-full h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs outline-none"
                      />
                      <textarea
                        dir="auto"
                        rows={3}
                        value={pasteContent}
                        onChange={(e) => setPasteContent(e.target.value)}
                        placeholder={isAr ? 'الصق النص المرجعي هنا…' : 'Paste reference text here…'}
                        className="w-full p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs outline-none resize-none"
                      />
                      <button
                        type="button"
                        disabled={!pasteContent.trim()}
                        onClick={handleAddPastedSource}
                        className="px-3.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40"
                      >
                        {isAr ? 'إضافة النص إلى المصادر' : 'Attach Text Source'}
                      </button>
                    </div>
                  </div>
                )}

                {/* AI Sources Generator */}
                {sourceMode === 'ai' && (
                  <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                      {isAr
                        ? 'توليد مصادر مرجعية غنية بالذكاء الاصطناعي حول أي موضوع'
                        : 'Generate grounded AI research dossiers on any topic'}
                    </span>
                    <div className="flex gap-2">
                      <input
                        dir="auto"
                        value={aiSourceTopic}
                        onChange={(e) => setAiSourceTopic(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && void handleGenerateAiSources()}
                        placeholder={
                          isAr
                            ? 'مثال: تاريخ علم البصريات وابن الهيثم'
                            : 'e.g. History of Optics and Ibn al-Haytham'
                        }
                        className="flex-1 h-10 px-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm outline-none focus:border-[#0b57d0]"
                      />
                      <button
                        type="button"
                        disabled={isBusySource}
                        onClick={() => void handleGenerateAiSources()}
                        className="px-4 h-10 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold disabled:opacity-50 whitespace-nowrap inline-flex items-center gap-1.5"
                      >
                        {isBusySource ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                        <span>{isAr ? 'توليد مصادر' : 'Generate Briefs'}</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Attached Sources List (clean unboxed hairline rows) */}
                {story.sources.length > 0 && (
                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300 tabular-nums">
                        {story.sources.every((s) => s.isPrevious)
                          ? isAr
                            ? `مصادر القصة السابقة (${story.sources.length}) — استورد جديداً لقصة مختلفة`
                            : `Previous Story Sources (${story.sources.length}) — import fresh sources`
                          : isAr
                            ? `المصادر المستوردة الحالية فقط (${getActiveStorySources(story.sources).length})`
                            : `Active Imported Sources Only (${getActiveStorySources(story.sources).length})`}
                      </span>
                      <button
                        type="button"
                        onClick={() => setStory((p) => ({ ...p, sources: [] }))}
                        className="text-xs text-slate-500 hover:text-rose-600"
                      >
                        {isAr ? 'مسح الكل' : 'Clear all'}
                      </button>
                    </div>
                    <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
                      {story.sources.map((src) => {
                        const expanded = expandedSourceId === src.id;
                        return (
                          <div key={src.id} className={`py-2.5 ${src.isPrevious ? 'opacity-60' : ''}`}>
                            <div className="flex items-center justify-between gap-3">
                              <button
                                type="button"
                                onClick={() => setExpandedSourceId(expanded ? null : src.id)}
                                className="min-w-0 flex-1 text-start"
                              >
                                <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                                  {src.title}
                                  {src.isPrevious && (
                                    <span className="ms-1.5 text-[10px] font-medium text-amber-700 dark:text-amber-400">
                                      ({isAr ? 'سابق' : 'prev'})
                                    </span>
                                  )}
                                </div>
                                <div className="text-[11px] text-slate-500 flex items-center gap-1.5 mt-0.5">
                                  <span>{src.kind}</span>
                                  {src.sizeOrMeta && (
                                    <>
                                      <span aria-hidden="true">·</span>
                                      <span className="tabular-nums">{src.sizeOrMeta}</span>
                                    </>
                                  )}
                                  <span aria-hidden="true">·</span>
                                  <span className="tabular-nums">
                                    {src.content.length} {isAr ? 'حرف' : 'chars'}
                                  </span>
                                </div>
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setStory((p) => ({
                                    ...p,
                                    sources: p.sources.filter((x) => x.id !== src.id),
                                  }))
                                }
                                className="w-7 h-7 rounded-md inline-flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 shrink-0"
                                aria-label="Remove source"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            {expanded && (
                              <p
                                dir="auto"
                                className="mt-2 text-xs text-slate-600 dark:text-slate-400 whitespace-pre-wrap max-h-36 overflow-y-auto bg-slate-50 dark:bg-slate-900 p-2.5 rounded-lg"
                              >
                                {src.content.slice(0, 1400)}
                                {src.content.length > 1400 ? '…' : ''}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Secondary column: visual style, format, characters, CTA */}
              <div className="lg:col-span-5 space-y-6 lg:border-s lg:border-slate-200 dark:lg:border-slate-800 lg:ps-8">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {isAr ? '02. الهوية البصرية والإخراج' : '02. Visual Direction'}
                  </h3>
                </div>

                {/* Expanded 20-Style Gallery with Category Filter & Single-Style Lock */}
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {isAr
                        ? `أسلوب رسم موحّد للقصة بالكامل (${STORY_ART_STYLES.length} ستايل)`
                        : `Unified Story Art Style (${STORY_ART_STYLES.length} Styles)`}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <select
                        value={imageEngine}
                        onChange={(e) => setImageEngine(e.target.value as FreeImageEngineId)}
                        aria-label={isAr ? 'مولد الصور المجاني' : 'Free image generator'}
                        className="h-6 px-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] outline-none max-w-[165px]"
                      >
                        {FREE_IMAGE_ENGINE_OPTIONS.map((eng) => (
                          <option key={eng.id} value={eng.id}>
                            {isAr ? eng.labelAr : eng.labelEn}
                          </option>
                        ))}
                      </select>
                      <select
                        value={artQuality}
                        onChange={(e) => setArtQuality(e.target.value as 'balanced' | 'high')}
                        aria-label={isAr ? 'جودة توليد الصور' : 'Image quality'}
                        className="h-6 px-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] outline-none"
                      >
                        <option value="high">{isAr ? 'جودة عالية' : 'High'}</option>
                        <option value="balanced">{isAr ? 'سريعة' : 'Fast'}</option>
                      </select>
                    </div>
                  </div>

                  {/* Category Filter Tabs */}
                  <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
                    {STORY_STYLE_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setStyleCategory(cat.id)}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap transition-colors ${
                          styleCategory === cat.id
                            ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        {isAr ? cat.labelAr : cat.labelEn}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 max-h-60 overflow-y-auto pe-1">
                    {STORY_ART_STYLES.filter(
                      (st) => styleCategory === 'all' || st.category === styleCategory
                    ).map((st) => {
                      const active = story.artStyle === st.id;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => applySingleLockedStyle(st.id as StoryArtStyle)}
                          className={`flex items-center gap-2 px-2.5 py-2 rounded-lg border text-start transition-colors ${
                            active
                              ? 'border-[#0b57d0] bg-[#0b57d0]/8 dark:bg-sky-950/40 text-slate-900 dark:text-white'
                              : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          <span
                            className="w-5 h-5 rounded shrink-0 border border-black/15"
                            style={{
                              background: `linear-gradient(135deg, ${st.palette[0]} 33%, ${st.palette[1]} 33%, ${st.palette[1]} 66%, ${st.palette[2]} 66%)`,
                            }}
                          />
                          <span className="text-[11px] font-medium truncate flex-1">
                            {isAr ? st.labelAr : st.labelEn}
                          </span>
                          {active && <Check className="w-3.5 h-3.5 text-[#0b57d0] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Locked Visual Continuity (Seed + Palette + Style Bible) */}
                <div className="space-y-2.5 pt-3 border-t border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 inline-flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-[#0b57d0]" />
                      {isAr ? 'مقفول على ستايل واحد من البداية للنهاية' : 'Locked Single Style (Panel 1 → End)'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setStory((p) => ({ ...p, visualSeed: randomVisualSeed() }))}
                      className="text-[11px] font-semibold text-[#0b57d0] dark:text-sky-400 hover:underline inline-flex items-center gap-1 tabular-nums"
                      title={isAr ? 'تغيير بصمة النسق (Seed)' : 'Regenerate visual seed'}
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>#{story.visualSeed}</span>
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-slate-500 shrink-0">
                      {isAr ? 'الألوان:' : 'Palette:'}
                    </span>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {story.colorPalette.map((hex, cIdx) => (
                        <label
                          key={`${cIdx}-${hex}`}
                          className="w-6 h-6 rounded-md border border-slate-300 dark:border-slate-600 overflow-hidden cursor-pointer relative"
                          style={{ backgroundColor: hex }}
                          title={hex}
                        >
                          <input
                            type="color"
                            value={hex}
                            onChange={(e) =>
                              setStory((p) => ({
                                ...p,
                                colorPalette: p.colorPalette.map((col, idx) =>
                                  idx === cIdx ? e.target.value : col
                                ),
                              }))
                            }
                            className="opacity-0 w-full h-full cursor-pointer"
                          />
                        </label>
                      ))}
                    </div>
                  </div>
                  <textarea
                    dir="ltr"
                    rows={2}
                    value={story.styleBible}
                    onChange={(e) => setStory((p) => ({ ...p, styleBible: e.target.value }))}
                    placeholder="Unified lighting, ink weight, character consistency note…"
                    className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] outline-none focus:border-[#0b57d0] resize-none"
                  />
                </div>

                {/* Compact config grid */}
                <div className="grid grid-cols-2 gap-3">
                  <label className="space-y-1 col-span-2">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {isAr ? 'شكل وطريقة كتابة القصة' : 'Story Format & Layout'}
                    </span>
                    <select
                      value={story.productionFormat || 'graphic_comic'}
                      onChange={(e) => applyProductionFormat(e.target.value as StoryProductionFormat)}
                      className="w-full h-9 px-2.5 rounded-lg border border-[#0b57d0]/40 bg-[#0b57d0]/5 dark:bg-sky-950/30 text-xs font-semibold text-slate-900 dark:text-slate-100 outline-none"
                    >
                      {STORY_PRODUCTION_FORMATS.map((f) => (
                        <option key={f.id} value={f.id}>
                          {isAr ? `${f.labelAr} — ${f.summaryAr}` : `${f.labelEn} — ${f.summaryEn}`}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="space-y-1">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {isAr ? 'التصنيف' : 'Genre'}
                    </span>
                    <select
                      value={story.genre}
                      onChange={(e) => setStory((p) => ({ ...p, genre: e.target.value }))}
                      className="w-full h-9 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs outline-none"
                    >
                      {STORY_GENRES.map((g) => (
                        <option key={g.id} value={g.id}>
                          {isAr ? g.labelAr : g.labelEn}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="space-y-1">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {isAr ? 'اللغة' : 'Language'}
                    </span>
                    <select
                      value={story.language}
                      onChange={(e) =>
                        setStory((p) => ({ ...p, language: e.target.value as 'ar' | 'en' | 'fr' }))
                      }
                      className="w-full h-9 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs outline-none"
                    >
                      <option value="ar">العربية</option>
                      <option value="en">English</option>
                      <option value="fr">Français</option>
                    </select>
                  </label>

                  <label className="space-y-1">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {isAr ? 'اتجاه الصفحة' : 'Orientation'}
                    </span>
                    <select
                      value={story.orientation}
                      onChange={(e) =>
                        setStory((p) => ({ ...p, orientation: e.target.value as StoryOrientation }))
                      }
                      className="w-full h-9 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs outline-none"
                    >
                      <option value="landscape">{isAr ? 'أفقي (16:10)' : 'Landscape (16:10)'}</option>
                      <option value="portrait">{isAr ? 'عمودي كتاب (3:4)' : 'Portrait Book (3:4)'}</option>
                    </select>
                  </label>

                  <label className="space-y-1">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {isAr ? 'عدد الصفحات' : 'Pages'}
                    </span>
                    <select
                      value={pageCount}
                      onChange={(e) => setPageCount(Number(e.target.value))}
                      className="w-full h-9 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs tabular-nums outline-none"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {isAr ? `${n} صفحات` : `${n} page${n > 1 ? 's' : ''}`}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="space-y-1">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {isAr ? 'توزيع المشاهد' : 'Page Layout'}
                    </span>
                    <select
                      value={preferredLayout}
                      onChange={(e) => setPreferredLayout(e.target.value as 'mixed' | StoryPageLayout)}
                      className="w-full h-9 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs outline-none"
                    >
                      <option value="mixed">{isAr ? 'متنوع تلقائيًا' : 'Dynamic Mix'}</option>
                      {STORY_LAYOUT_PRESETS.map((l) => (
                        <option key={l.id} value={l.id}>
                          {isAr ? l.labelAr : l.labelEn}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="space-y-1">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {isAr ? 'نموذج الذكاء المجاني' : 'Free AI Model'}
                    </span>
                    <select
                      value={selectedModel}
                      onChange={(e) => setSelectedModel(e.target.value)}
                      className="w-full h-9 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs outline-none"
                    >
                      {FREE_AI_MODEL_OPTIONS.map((m) => (
                        <option key={m.id} value={m.id}>
                          {isAr ? m.labelAr : m.labelEn}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                {/* Characters mini roster + Topic-driven generation & visual continuity */}
                <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-slate-800">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 inline-flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" />
                      {isAr ? `الشخصيات (${story.characters.length})` : `Story Cast (${story.characters.length})`}
                    </span>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        disabled={isGeneratingCharacters}
                        onClick={() => void handleGenerateCastForTopic()}
                        className="px-2.5 h-6 rounded-md bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 inline-flex items-center gap-1 disabled:opacity-50"
                      >
                        {isGeneratingCharacters ? (
                          <Loader2 className="w-3 h-3 animate-spin" />
                        ) : (
                          <Sparkles className="w-3 h-3" />
                        )}
                        <span>{isAr ? 'توليد للموضوع' : 'Generate for Story'}</span>
                      </button>
                      <label className="inline-flex items-center gap-1 text-[11px] text-slate-600 dark:text-slate-400 cursor-pointer select-none" title={isAr ? 'توليد شخصيات جديدة تلقائياً تناسب موضوع القصة عند الإنشاء' : 'Automatically invent topic-tailored characters on story generation'}>
                        <input
                          type="checkbox"
                          checked={autoGenerateCharacters}
                          onChange={(e) => setAutoGenerateCharacters(e.target.checked)}
                          className="rounded border-slate-300"
                        />
                        <span>{isAr ? 'تلقائي حسب القصة' : 'Auto from topic'}</span>
                      </label>
                      <label className="inline-flex items-center gap-1 text-[11px] text-slate-600 dark:text-slate-400 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={lockCharacterRef}
                          onChange={(e) => setLockCharacterRef(e.target.checked)}
                          className="rounded border-slate-300"
                        />
                        <span>{isAr ? 'قفل بمرجع' : 'Ref lock'}</span>
                      </label>
                      <button
                        type="button"
                        onClick={handleAddCharacter}
                        className="text-xs font-semibold text-[#0b57d0] dark:text-sky-400 hover:underline"
                      >
                        + {isAr ? 'إضافة شخصية' : 'Add'}
                      </button>
                    </div>
                  </div>
                  {autoGenerateCharacters && (
                    <p className="text-[11px] text-indigo-600 dark:text-indigo-400">
                      {isAr
                        ? 'سيتم توليد شخصيات جديدة تلقائيًا متوافقة مع موضوع القصة ومصادرها، أو اضغط «توليد للموضوع» لمعاينتها وتعديلها مسبقًا.'
                        : 'Fresh characters matched to your story topic & sources will be created automatically, or click "Generate for Story" to preview/edit them first.'}
                    </p>
                  )}
                  <div className="space-y-2 max-h-44 overflow-y-auto pe-0.5">
                    {story.characters.map((ch) => (
                      <div key={ch.id} className="space-y-1 p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40">
                        <div className="flex items-center gap-2 text-xs">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: ch.accentColor }}
                          />
                          <input
                            dir="auto"
                            value={ch.name}
                            onChange={(e) => {
                              setAutoGenerateCharacters(false);
                              setStory((p) => ({
                                ...p,
                                characters: p.characters.map((c) =>
                                  c.id === ch.id ? { ...c, name: e.target.value } : c
                                ),
                              }));
                            }}
                            className="w-24 h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none"
                          />
                          <input
                            dir="auto"
                            value={ch.role}
                            onChange={(e) => {
                              setAutoGenerateCharacters(false);
                              setStory((p) => ({
                                ...p,
                                characters: p.characters.map((c) =>
                                  c.id === ch.id ? { ...c, role: e.target.value } : c
                                ),
                              }));
                            }}
                            placeholder={isAr ? 'الدور' : 'Role'}
                            className="flex-1 h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              setAutoGenerateCharacters(false);
                              setStory((p) => ({
                                ...p,
                                characters: p.characters.filter((c) => c.id !== ch.id),
                              }));
                            }}
                            className="text-slate-400 hover:text-rose-600 p-1"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                        <input
                          dir="ltr"
                          value={ch.visualDescription}
                          onChange={(e) => {
                            setAutoGenerateCharacters(false);
                            setStory((p) => ({
                              ...p,
                              characters: p.characters.map((c) =>
                                c.id === ch.id ? { ...c, visualDescription: e.target.value } : c
                              ),
                            }));
                          }}
                          placeholder="Fixed appearance (hair, face, outfit colors, glasses…)"
                          className="w-full h-6 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-[10.5px] text-slate-600 dark:text-slate-300 outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Free Production Suite: Voice + Music + Video Director */}
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                  <label className="space-y-1">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {isAr ? 'نموذج الصوت المجاني' : 'Free Voice Engine'}
                    </span>
                    <select
                      value={voiceModel}
                      onChange={(e) => setVoiceModel(e.target.value)}
                      className="w-full h-9 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs outline-none"
                    >
                      {FREE_VOICE_MODEL_OPTIONS.map((vm) => (
                        <option key={vm.id} value={vm.id}>
                          {isAr ? vm.ar : vm.en}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="space-y-1">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {isAr ? 'نموذج الموسيقى المجاني' : 'Free Music Model'}
                    </span>
                    <select
                      value={musicEngine}
                      onChange={(e) => setMusicEngine(e.target.value as FreeMusicEngineId)}
                      className="w-full h-9 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs outline-none"
                    >
                      {FREE_MUSIC_ENGINE_OPTIONS.map((me) => (
                        <option key={me.id} value={me.id}>
                          {isAr ? me.labelAr : me.labelEn}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="space-y-1">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {isAr ? 'مزاج الموسيقى' : 'Music Style'}
                    </span>
                    <select
                      value={musicPreset}
                      onChange={(e) => setMusicPreset(e.target.value as StoryMusicPresetId)}
                      className="w-full h-9 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs outline-none"
                    >
                      {STORY_MUSIC_PRESETS.map((mp) => (
                        <option key={mp.id} value={mp.id}>
                          {isAr ? mp.labelAr : mp.labelEn}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="space-y-1">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {isAr ? 'مخرج الفيديو المجاني' : 'Video Director Engine'}
                    </span>
                    <select
                      value={videoMode}
                      onChange={(e) => setVideoMode(e.target.value as StoryVideoMode)}
                      className="w-full h-9 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs outline-none"
                    >
                      {FREE_VIDEO_DIRECTOR_OPTIONS.map((vd) => (
                        <option key={vd.id} value={vd.id}>
                          {isAr ? vd.labelAr : vd.labelEn}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                {/* Primary Actions: End-to-End 1-Click Workflow + Story Only */}
                <div className="pt-2 space-y-2.5">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={isRunningWorkflow || isGeneratingStory}
                      onClick={() => void handleRunFullWorkflow()}
                      className="flex-1 h-11 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition-colors disabled:opacity-60 inline-flex items-center justify-center gap-2"
                    >
                      {isRunningWorkflow ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>{isAr ? 'جارٍ تشغيل الوورك فلو الكامل للفيديو…' : 'Running Full Story → Video…'}</span>
                        </>
                      ) : (
                        <>
                          <Film className="w-4 h-4" />
                          <span>{isAr ? 'وورك فلو كامل: من الفكرة إلى الفيديو MP4' : '1-Click Full Workflow → MP4 Video'}</span>
                        </>
                      )}
                    </button>
                    {isRunningWorkflow && (
                      <button
                        type="button"
                        onClick={() => {
                          cancelWorkflowRef.current = true;
                        }}
                        className="h-11 px-3 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs font-bold text-rose-700 dark:text-rose-300"
                      >
                        {isAr ? 'إيقاف' : 'Stop'}
                      </button>
                    )}
                  </div>

                  {workflowSteps.length > 0 && (
                    <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 space-y-1.5">
                      {workflowSteps.map((ws, idx) => (
                        <div key={idx} className="flex items-center justify-between gap-2 text-[11px]">
                          <div className="flex items-center gap-2 min-w-0">
                            {ws.status === 'active' ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0b57d0] shrink-0" />
                            ) : ws.status === 'done' ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            ) : ws.status === 'error' ? (
                              <X className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                            ) : (
                              <span className="w-3.5 h-3.5 rounded-full border border-slate-300 dark:border-slate-600 shrink-0 inline-block" />
                            )}
                            <span
                              className={`truncate ${
                                ws.status === 'active'
                                  ? 'font-bold text-slate-900 dark:text-white'
                                  : ws.status === 'done'
                                    ? 'text-emerald-700 dark:text-emerald-300 font-medium'
                                    : 'text-slate-500'
                              }`}
                            >
                              {ws.label}
                            </span>
                          </div>
                          {ws.detail && (
                            <span className="text-[10px] font-semibold text-slate-500 shrink-0 tabular-nums">
                              {ws.detail}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={isGeneratingStory || isRunningWorkflow}
                    onClick={() => void handleGenerateStory()}
                    className="w-full h-10 rounded-lg bg-[#0b57d0] hover:bg-[#094ab5] text-white text-xs font-bold transition-colors disabled:opacity-60 inline-flex items-center justify-center gap-2"
                  >
                    {isGeneratingStory && !isRunningWorkflow ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>{isAr ? 'جارٍ كتابة وبناء القصة المصورة…' : 'Crafting Graphic Story…'}</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>{isAr ? 'إنشاء نص القصة والمشاهد فقط' : 'Generate Story Script First'}</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('studio')}
                    className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    {isAr
                      ? `فتح المحرر الحالي (${story.pages.length} صفحة · ${totalPanels} مشهد)`
                      : `Open Current Draft (${story.pages.length} pages · ${totalPanels} panels)`}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 2: PAGES & PANEL STUDIO ────────────────────────────────────── */}
        {activeTab === 'studio' && activePage && (
          <div className="flex-1 min-h-0 flex flex-col">
            {/* Compact Studio Toolbar */}
            <div className="px-5 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2 flex-wrap">
                <div className="flex items-center gap-1 overflow-x-auto max-w-[360px]">
                  {story.pages.map((pg, idx) => (
                    <button
                      key={pg.id}
                      type="button"
                      onClick={() => {
                        setActivePageIdx(idx);
                        setSelectedPanelIdx(0);
                      }}
                      className={`px-2.5 py-1 text-xs font-semibold rounded-md tabular-nums whitespace-nowrap transition-colors ${
                        idx === activePageIdx
                          ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                      }`}
                    >
                      {isAr ? `ص${idx + 1}` : `P${idx + 1}`}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleAddPage}
                  className="px-2 py-1 rounded-md text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 inline-flex items-center gap-1"
                  title={isAr ? 'إضافة صفحة' : 'Add Page'}
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{isAr ? 'صفحة' : 'Page'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDuplicatePage}
                  className="px-2 py-1 rounded-md text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-800"
                  title={isAr ? 'تكرار الصفحة' : 'Duplicate Page'}
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={story.pages.length <= 1}
                  onClick={handleDeletePage}
                  className="px-2 py-1 rounded-md text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 disabled:opacity-30"
                  title={isAr ? 'حذف الصفحة' : 'Delete Page'}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <select
                  value={story.productionFormat || 'graphic_comic'}
                  onChange={(e) => applyProductionFormat(e.target.value as StoryProductionFormat)}
                  title={isAr ? 'طريقة إنتاج القصة' : 'Story production format'}
                  className="h-7 px-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs outline-none"
                >
                  {STORY_PRODUCTION_FORMATS.map((f) => (
                    <option key={f.id} value={f.id}>
                      {isAr ? `قالب: ${f.labelAr}` : `Format: ${f.labelEn}`}
                    </option>
                  ))}
                </select>
                <select
                  value={activePage.layoutTemplate}
                  onChange={(e) => handleChangePageLayout(e.target.value as StoryPageLayout)}
                  className="h-7 px-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs outline-none"
                >
                  {STORY_LAYOUT_PRESETS.map((l) => (
                    <option key={l.id} value={l.id}>
                      {isAr ? l.labelAr : l.labelEn}
                    </option>
                  ))}
                </select>
                <select
                  value={story.artStyle}
                  onChange={(e) => applySingleLockedStyle(e.target.value as StoryArtStyle)}
                  title={isAr ? 'توحيد أسلوب الرسم لكل القصة' : 'Locked single art style for entire story'}
                  className="h-7 px-2 rounded-md border border-[#0b57d0]/40 bg-[#0b57d0]/5 dark:bg-sky-950/30 text-xs font-semibold text-slate-800 dark:text-slate-100 outline-none"
                >
                  {STORY_ART_STYLES.map((st) => (
                    <option key={st.id} value={st.id}>
                      {isAr ? `ستايل: ${st.labelAr}` : `Style: ${st.labelEn}`}
                    </option>
                  ))}
                </select>
                <select
                  value={imageEngine}
                  onChange={(e) => setImageEngine(e.target.value as FreeImageEngineId)}
                  title={isAr ? 'اختيار مولد الصور المجاني' : 'Free image generator engine'}
                  className="h-7 px-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs outline-none max-w-[175px]"
                >
                  {FREE_IMAGE_ENGINE_OPTIONS.map((eng) => (
                    <option key={eng.id} value={eng.id}>
                      {isAr ? eng.labelAr : eng.labelEn}
                    </option>
                  ))}
                </select>
                <select
                  value={activePage.transitionOverride || ''}
                  onChange={(e) =>
                    updateActivePage((pg) => ({
                      ...pg,
                      transitionOverride: (e.target.value || undefined) as StoryTransitionStyle | undefined,
                    }))
                  }
                  title={isAr ? 'الانتقال السينمائي لهذه الصفحة' : 'Cinematic transition for this page'}
                  className="h-7 px-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs outline-none"
                >
                  <option value="">{isAr ? 'انتقال: الافتراضي للقصة' : 'Transition: Story default'}</option>
                  {STORY_TRANSITION_PRESETS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {isAr ? t.labelAr : t.labelEn}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('export')}
                  className="px-3 h-8 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 inline-flex items-center gap-1.5 whitespace-nowrap hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <Volume2 className="w-3.5 h-3.5 text-[#0b57d0]" />
                  <span>{isAr ? 'الصوت والفيديو' : 'Audio & Video'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowCharactersSheet((v) => !v)}
                  className={`px-3 h-8 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap ${
                    showCharactersSheet
                      ? 'border-[#0b57d0] text-[#0b57d0] bg-[#0b57d0]/5'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>{isAr ? 'الشخصيات' : 'Cast'}</span>
                </button>
                <button
                  type="button"
                  disabled={isGeneratingArt}
                  onClick={() => void handleGeneratePageArt('page')}
                  className="px-3 h-8 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 disabled:opacity-50 whitespace-nowrap"
                >
                  {isGeneratingArt ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ImageIcon className="w-3.5 h-3.5" />}
                  <span>{isAr ? 'رسم الصفحة' : 'Illustrate Page'}</span>
                </button>
                <button
                  type="button"
                  disabled={isGeneratingArt}
                  onClick={() => void handleGeneratePageArt('all')}
                  className="px-3.5 h-8 rounded-lg bg-[#0b57d0] hover:bg-[#094ab5] text-white text-xs font-semibold inline-flex items-center gap-1.5 disabled:opacity-50 whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>
                    {artProgressLabel || (isAr ? 'رسم كل الصفحات' : 'Illustrate All')}
                  </span>
                </button>
                {isGeneratingArt && (
                  <button
                    type="button"
                    onClick={() => {
                      cancelArtRef.current = true;
                    }}
                    className="px-2.5 h-8 rounded-lg border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-semibold whitespace-nowrap hover:bg-rose-50 dark:hover:bg-rose-950/30"
                  >
                    {isAr ? 'إيقاف' : 'Stop'}
                  </button>
                )}
              </div>
            </div>

            {/* Optional Cast Drawer Row */}
            {showCharactersSheet && (
              <div className="px-5 py-3 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-wrap gap-4 items-start shrink-0">
                {story.characters.map((ch) => (
                  <div key={ch.id} className="w-64 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-white inline-flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: ch.accentColor }} />
                        {ch.name}
                      </span>
                      <span className="text-[11px] text-slate-500">{ch.role}</span>
                    </div>
                    <input
                      dir="ltr"
                      value={ch.visualDescription}
                      onChange={(e) =>
                        setStory((p) => ({
                          ...p,
                          characters: p.characters.map((c) =>
                            c.id === ch.id ? { ...c, visualDescription: e.target.value } : c
                          ),
                        }))
                      }
                      placeholder="English visual description for art consistency…"
                      className="w-full h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[11px] outline-none"
                    />
                  </div>
                ))}
                <button
                  type="button"
                  disabled={isGeneratingCharacters}
                  onClick={() => void handleGenerateCastForTopic()}
                  className="h-7 px-2.5 rounded border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/50 text-xs font-semibold text-indigo-700 dark:text-indigo-300 self-end inline-flex items-center gap-1 disabled:opacity-50"
                >
                  {isGeneratingCharacters ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                  <span>{isAr ? 'توليد للموضوع' : 'Generate Cast'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleAddCharacter}
                  className="h-7 px-2.5 rounded border border-dashed border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 self-end"
                >
                  + {isAr ? 'شخصية' : 'Add'}
                </button>
              </div>
            )}

            {/* Main 2-Zone Workspace: Live Page Canvas + Panel Inspector */}
            <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
              {/* Comic Page Viewport */}
              <div className="flex-1 min-w-0 min-h-0 p-4 lg:p-6 overflow-auto bg-slate-100 dark:bg-slate-950 flex flex-col items-center justify-start gap-3">
                <div className="w-full max-w-[920px] flex items-center justify-between gap-3">
                  <input
                    dir="auto"
                    value={activePage.pageTitle}
                    onChange={(e) => updateActivePage((pg) => ({ ...pg, pageTitle: e.target.value }))}
                    className="flex-1 bg-transparent text-sm font-bold text-slate-800 dark:text-slate-200 outline-none border-b border-transparent focus:border-[#0b57d0]"
                  />
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setIsPreviewingMotion((v) => !v);
                        setMotionPanelIdx(0);
                        setMotionProgress(0);
                      }}
                      className={`h-7 px-2.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1.5 transition-colors ${
                        isPreviewingMotion
                          ? 'bg-rose-600 hover:bg-rose-700 text-white'
                          : 'bg-[#0b57d0] hover:bg-[#094ab5] text-white'
                      }`}
                    >
                      {isPreviewingMotion ? (
                        <>
                          <Square className="w-3 h-3 fill-current" />
                          <span>{isAr ? 'إيقاف الحركة' : 'Stop Motion'}</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3 h-3 fill-current" />
                          <span>{isAr ? 'تشغيل حركة المشهد' : 'Play Scene Motion'}</span>
                        </>
                      )}
                    </button>
                    <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap hidden sm:inline">
                      {illustratedPanels}/{totalPanels} {isAr ? 'مشهد مرسوم' : 'illustrated'} ·{' '}
                      {isAr ? stylePreset.labelAr : stylePreset.labelEn}
                    </span>
                  </div>
                </div>

                {/* Live Interactive Format-Aware Page Frame */}
                {(() => {
                  const fmt = getProductionFormatPreset(story.productionFormat);
                  const capMode = fmt.captionMode;
                  const isStorybook = capMode === 'storybook_plate';
                  const isNovel = capMode === 'novel_prose';
                  const isCinemaSub = capMode === 'cinematic_sub';
                  const isVisualNovel = capMode === 'visual_novel_box';
                  const isStrip = capMode === 'strip_classic';
                  const framePaper = isNovel
                    ? '#faf6ee'
                    : isStrip
                      ? '#f7f3e8'
                      : isCinemaSub
                        ? '#09090b'
                        : stylePreset.paperBg;
                  const frameInk = isCinemaSub ? '#f8fafc' : stylePreset.inkColor;

                  return (
                    <div
                      className={`relative w-full max-w-[920px] overflow-hidden flex flex-col select-none transition-all duration-300 ${
                        isStorybook
                          ? 'rounded-2xl shadow-xl border-2 border-amber-200/80 dark:border-amber-800/50'
                          : isNovel
                            ? 'rounded-[4px] shadow-xl border border-stone-400/70'
                            : isCinemaSub
                              ? 'rounded-lg shadow-2xl border border-slate-700'
                              : isStrip
                                ? 'rounded-none shadow-lg border-[3px] border-slate-900'
                                : 'rounded-md shadow-lg border border-slate-300 dark:border-slate-700'
                      }`}
                      style={{
                        aspectRatio: story.orientation === 'portrait' ? '3 / 4' : '16 / 10',
                        maxHeight: 'calc(94vh - 210px)',
                        backgroundColor: framePaper,
                        color: frameInk,
                      }}
                    >
                      {/* Subtle classic inner border for Illustrated Novel */}
                      {isNovel && (
                        <div
                          className="absolute inset-1.5 border pointer-events-none z-20"
                          style={{ borderColor: `${stylePreset.accentColor}40` }}
                        />
                      )}

                      {/* Subtle open-book center spine shadow for landscape Children's Book */}
                      {isStorybook && story.orientation === 'landscape' && (
                        <div
                          className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-5 pointer-events-none z-20"
                          style={{
                            background:
                              'linear-gradient(90deg, rgba(15,23,42,0) 0%, rgba(15,23,42,0.08) 50%, rgba(15,23,42,0) 100%)',
                          }}
                        />
                      )}

                      {/* Format-aware page header strip */}
                      <div
                        className={`px-4 py-2 border-b flex items-center justify-between gap-2 shrink-0 ${
                          isNovel
                            ? 'font-serif justify-center text-center flex-col gap-0.5 py-2.5'
                            : isStorybook
                              ? 'py-2.5'
                              : ''
                        }`}
                        style={{
                          borderColor: isCinemaSub
                            ? 'rgba(255,255,255,0.14)'
                            : isStorybook
                              ? `${stylePreset.accentColor}45`
                              : `${frameInk}2e`,
                        }}
                      >
                        <span
                          className={`font-extrabold truncate ${
                            isNovel
                              ? 'text-sm sm:text-base tracking-wide'
                              : isStorybook
                                ? 'text-sm sm:text-lg'
                                : 'text-sm sm:text-base'
                          }`}
                        >
                          {story.title || (isAr ? 'عنوان القصة' : 'Untitled Story')}
                        </span>
                        <span
                          className={`text-[10.5px] sm:text-xs font-semibold truncate ${
                            isCinemaSub ? 'text-sky-400 font-mono' : 'opacity-70'
                          }`}
                        >
                          {isCinemaSub ? `${fmt.labelEn.toUpperCase()} · ` : ''}
                          {activePage.pageTitle}
                        </span>
                      </div>

                      {/* Proportional Panel Grid */}
                      <div className={`relative flex-1 min-h-0 ${isStorybook || isNovel ? 'm-3 sm:m-4' : 'm-2.5 sm:m-3.5'}`}>
                        {pageBoxes.map((b, idx) => {
                          const pn = activePage.panels[idx];
                          if (!pn) return null;
                          const isMotionFocus = isPreviewingMotion && idx === motionPanelIdx;
                          const isMotionDimmed = isPreviewingMotion && idx !== motionPanelIdx;
                          const active = isPreviewingMotion ? isMotionFocus : idx === selectedPanelIdx;
                          const pal = getMoodPalette(pn.mood);
                          const segT = isMotionFocus ? motionProgress : 1;
                          const kenScale = isMotionFocus ? 1.0 + easeOutCubic(segT) * 0.1 : 1;
                          const kenPanX = isMotionFocus ? (idx % 2 === 0 ? 1 : -1) * segT * 10 : 0;
                          const sfxPop = isMotionFocus
                            ? segT >= 0.05 && segT <= 0.78
                              ? Math.max(0.6, 1.85 - 0.85 * easeOutBack(Math.min(1, (segT - 0.05) / 0.16)))
                              : 0
                            : 1;
                          const sfxOpacity = isMotionFocus
                            ? segT >= 0.05 && segT <= 0.78
                              ? segT > 0.62
                                ? Math.max(0, 1 - (segT - 0.62) / 0.16)
                                : 1
                              : 0
                            : 1;
                          const capRevealed =
                            isMotionFocus && kineticTextMotion
                              ? computeProgressiveWords(pn.caption || '', Math.min(1, Math.max(0, (segT - 0.04) / 0.62))).visibleText
                              : pn.caption;
                          const capEnter =
                            isMotionFocus && kineticTextMotion ? easeOutCubic(Math.min(1, Math.max(0, (segT - 0.04) / 0.12))) : 1;
                          const maxBubbles = isStorybook || isNovel ? 1 : isVisualNovel ? 2 : 3;
                          const vnSpeaker = isVisualNovel ? pn.bubbles[0]?.speaker || '' : '';

                          return (
                            <button
                              key={pn.id ?? idx}
                              type="button"
                              onClick={() => {
                                if (isPreviewingMotion) setIsPreviewingMotion(false);
                                setSelectedPanelIdx(idx);
                              }}
                              style={{
                                left: `${b.x * 100}%`,
                                top: `${b.y * 100}%`,
                                width: `${b.w * 100}%`,
                                height: `${b.h * 100}%`,
                                borderColor: isStorybook
                                  ? `${stylePreset.accentColor}70`
                                  : isCinemaSub
                                    ? 'rgba(255,255,255,0.22)'
                                    : stylePreset.inkColor,
                                background: pn.imageUrl
                                  ? '#0f172a'
                                  : `linear-gradient(135deg, ${pal.bg1}, ${pal.bg2})`,
                                opacity: isMotionDimmed ? 0.42 : 1,
                                transform: isMotionFocus ? 'scale(1.015)' : isMotionDimmed ? 'scale(0.985)' : 'scale(1)',
                              }}
                              aria-label={`Select panel ${idx + 1}`}
                              className={`absolute overflow-hidden text-start transition-all duration-300 focus:outline-none ${
                                isStorybook
                                  ? 'rounded-xl border-2'
                                  : isNovel
                                    ? 'rounded-[3px] border'
                                    : isStrip
                                      ? 'rounded-none border-[3.5px]'
                                      : isCinemaSub
                                        ? 'rounded-md border'
                                        : 'rounded-[4px] border-[2.5px]'
                              } ${
                                active
                                  ? 'ring-3 ring-[#0b57d0] ring-offset-1 z-10 shadow-xl'
                                  : 'hover:ring-2 hover:ring-sky-400/80'
                              }`}
                            >
                              {pn.imageUrl ? (
                                <img
                                  src={pn.imageUrl}
                                  alt={pn.title}
                                  decoding="async"
                                  draggable={false}
                                  style={{
                                    transform: isMotionFocus
                                      ? `scale(${kenScale.toFixed(3)}) translate3d(${kenPanX.toFixed(1)}px, ${(-segT * 4).toFixed(1)}px, 0)`
                                      : 'scale(1)',
                                  }}
                                  className="w-full h-full object-cover pointer-events-none transition-transform duration-150 ease-out"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center p-3 text-center">
                                  <span
                                    className="font-bold text-xs sm:text-sm leading-snug line-clamp-2"
                                    style={{ color: pal.ink }}
                                  >
                                    {pn.title}
                                  </span>
                                </div>
                              )}

                              {/* Subtle gliding light sweep during motion preview */}
                              {isMotionFocus && sceneAtmosphere && (
                                <div
                                  style={{
                                    background:
                                      'linear-gradient(115deg, rgba(255,255,255,0) 20%, rgba(255,255,255,0.22) 50%, rgba(255,255,255,0) 80%)',
                                    transform: `translateX(${((segT * 180) - 90).toFixed(1)}%)`,
                                  }}
                                  className="absolute inset-0 pointer-events-none"
                                />
                              )}

                              {/* Format-aware Panel Index / Cinema Timecode Badge */}
                              {!fmt.hidePanelBadges &&
                                (isCinemaSub ? (
                                  <span
                                    className={`absolute top-1.5 ${isAr ? 'right-1.5' : 'left-1.5'} px-1.5 h-5 rounded-[4px] bg-black/70 text-[9.5px] font-mono font-bold text-sky-300 flex items-center justify-center pointer-events-none`}
                                  >
                                    SC-{String(idx + 1).padStart(2, '0')}
                                  </span>
                                ) : (
                                  <span
                                    className={`absolute top-1.5 ${isAr ? 'right-1.5' : 'left-1.5'} w-5 h-5 rounded-[3px] text-[10px] font-mono font-bold text-white flex items-center justify-center pointer-events-none`}
                                    style={{ backgroundColor: stylePreset.inkColor }}
                                  >
                                    {idx + 1}
                                  </span>
                                ))}

                              {/* SFX (hidden on children's books, novels, bedtime tales, visual novels, documentaries, video storyboards) */}
                              {pn.sfx && !fmt.hideSfx && (
                                <span
                                  style={
                                    isMotionFocus && kineticTextMotion
                                      ? {
                                          transform: `rotate(${isAr ? -7 : 7}deg) scale(${sfxPop.toFixed(3)})`,
                                          opacity: sfxOpacity,
                                        }
                                      : undefined
                                  }
                                  className={`absolute top-1.5 ${isAr ? 'left-2' : 'right-2'} font-black text-xs sm:text-sm text-yellow-300 drop-shadow-[0_1.5px_1.5px_rgba(0,0,0,0.95)] pointer-events-none`}
                                >
                                  {pn.sfx}
                                </span>
                              )}

                              {/* Speech / Thought / Shout Bubbles */}
                              {pn.bubbles.slice(0, maxBubbles).map((bub, bi) => {
                                const startT = 0.08 + bi * 0.16;
                                const popT = isMotionFocus && kineticTextMotion
                                  ? Math.min(1, Math.max(0, (segT - startT) / 0.14))
                                  : 1;
                                const bubScale = isMotionFocus && kineticTextMotion ? Math.max(0.01, easeOutBack(popT)) : 1;
                                const bubVisible = !(isMotionFocus && kineticTextMotion) || segT >= startT;
                                const bubText =
                                  isMotionFocus && kineticTextMotion
                                    ? computeProgressiveWords(
                                        bub.text,
                                        Math.min(1, Math.max(0, (segT - startT) / Math.max(0.18, 0.56 - bi * 0.06)))
                                      ).visibleText
                                    : bub.text;
                                return (
                                  <div
                                    key={bub.id}
                                    dir="auto"
                                    style={{
                                      left: `${Math.min(78, Math.max(22, bub.x))}%`,
                                      top: `${Math.min(isVisualNovel ? 58 : 68, Math.max(16, bub.y))}%`,
                                      transform: `translate(-50%, -50%) scale(${bubScale.toFixed(3)})`,
                                      opacity: bubVisible ? Math.min(1, popT * 1.8) : 0,
                                      borderColor: isStorybook ? `${stylePreset.accentColor}80` : stylePreset.inkColor,
                                      backgroundColor:
                                        bub.type === 'shout'
                                          ? '#fef08a'
                                          : bub.type === 'narration'
                                            ? '#fefce8'
                                            : '#ffffff',
                                    }}
                                    className={`absolute max-w-[58%] px-2 py-1 shadow-sm text-[9px] sm:text-[10.5px] leading-tight text-slate-900 pointer-events-none ${
                                      isStorybook || isNovel ? 'border' : 'border-[1.5px]'
                                    } ${
                                      bub.type === 'thought'
                                        ? 'rounded-full'
                                        : bub.type === 'narration'
                                          ? 'rounded-[3px]'
                                          : isStorybook
                                            ? 'rounded-2xl'
                                            : 'rounded-xl'
                                    } ${bub.type === 'whisper' ? 'border-dashed' : ''}`}
                                  >
                                    {bub.speaker && (
                                      <div
                                        className="text-[8px] sm:text-[9px] font-extrabold truncate"
                                        style={{ color: stylePreset.accentColor }}
                                      >
                                        {bub.speaker}
                                      </div>
                                    )}
                                    <div className={bub.type === 'shout' ? 'font-extrabold' : 'font-semibold'}>
                                      {isMotionFocus && kineticTextMotion ? bubText : bub.text}
                                    </div>
                                  </div>
                                );
                              })}

                              {/* Format-Aware Bottom Caption / Storybook Plate / Novel Prose / Lower-Third Subtitle / Visual Novel Box */}
                              {pn.caption && isStorybook && (
                                <div
                                  dir="auto"
                                  style={{
                                    borderColor: `${stylePreset.accentColor}65`,
                                    transform: isMotionFocus && kineticTextMotion ? `translateY(${((1 - capEnter) * 14).toFixed(1)}px)` : 'none',
                                    opacity: isMotionFocus && kineticTextMotion ? capEnter : 1,
                                  }}
                                  className="absolute inset-x-3 bottom-2.5 px-3 py-2 rounded-xl border bg-[#fffdf7]/95 text-slate-800 text-center text-[10px] sm:text-xs font-serif font-semibold leading-relaxed line-clamp-3 pointer-events-none shadow-sm"
                                >
                                  <span
                                    className="block w-10 h-[2px] rounded-full mx-auto mb-1"
                                    style={{ backgroundColor: stylePreset.accentColor }}
                                  />
                                  {capRevealed || (isMotionFocus ? '' : pn.caption)}
                                </div>
                              )}

                              {pn.caption && isNovel && (
                                <div
                                  dir="auto"
                                  style={{
                                    borderColor: `${stylePreset.inkColor}40`,
                                    borderInlineStartColor: stylePreset.accentColor,
                                    transform: isMotionFocus && kineticTextMotion ? `translateY(${((1 - capEnter) * 14).toFixed(1)}px)` : 'none',
                                    opacity: isMotionFocus && kineticTextMotion ? capEnter : 1,
                                  }}
                                  className="absolute inset-x-2.5 bottom-2 px-3 py-2 rounded-[2px] border border-s-[3.5px] bg-[#fcfaf2]/96 text-slate-900 text-[10px] sm:text-[11.5px] font-serif leading-relaxed line-clamp-3 pointer-events-none"
                                >
                                  {capRevealed || (isMotionFocus ? '' : pn.caption)}
                                </div>
                              )}

                              {pn.caption && isCinemaSub && (
                                <div
                                  dir="auto"
                                  style={{
                                    borderInlineStartColor: stylePreset.accentColor,
                                    transform: isMotionFocus && kineticTextMotion ? `translateY(${((1 - capEnter) * 14).toFixed(1)}px)` : 'none',
                                    opacity: isMotionFocus && kineticTextMotion ? capEnter : 1,
                                  }}
                                  className="absolute inset-x-2.5 bottom-2 px-3 py-1.5 rounded-md border-s-[3.5px] bg-black/80 text-white text-center text-[9.5px] sm:text-[11px] font-bold leading-snug line-clamp-2 pointer-events-none backdrop-blur-[2px]"
                                >
                                  {capRevealed || (isMotionFocus ? '' : pn.caption)}
                                  {isMotionFocus && kineticTextMotion && (
                                    <span
                                      style={{ width: `${Math.round(Math.min(1, segT / 0.88) * 100)}%` }}
                                      className="absolute bottom-0 start-0 h-[2px] bg-sky-400"
                                    />
                                  )}
                                </div>
                              )}

                              {pn.caption && isVisualNovel && (
                                <div
                                  dir="auto"
                                  style={{
                                    transform: isMotionFocus && kineticTextMotion ? `translateY(${((1 - capEnter) * 14).toFixed(1)}px)` : 'none',
                                    opacity: isMotionFocus && kineticTextMotion ? capEnter : 1,
                                  }}
                                  className="absolute inset-x-2.5 bottom-2 pointer-events-none"
                                >
                                  {vnSpeaker && (
                                    <span
                                      className="inline-block px-2.5 py-0.5 rounded-t-md text-[9.5px] font-extrabold text-white mb-0"
                                      style={{ backgroundColor: stylePreset.accentColor }}
                                    >
                                      {vnSpeaker}
                                    </span>
                                  )}
                                  <div className="px-3 py-2 rounded-lg rounded-ss-none border border-white/30 bg-slate-950/85 text-slate-50 text-[10px] sm:text-[11.5px] font-semibold leading-snug line-clamp-3 backdrop-blur-[2px]">
                                    {capRevealed || (isMotionFocus ? '' : pn.caption)}
                                  </div>
                                </div>
                              )}

                              {pn.caption && !isStorybook && !isNovel && !isCinemaSub && !isVisualNovel && (
                                <div
                                  dir="auto"
                                  style={{
                                    borderColor: isMotionFocus ? stylePreset.accentColor : stylePreset.inkColor,
                                    transform: isMotionFocus && kineticTextMotion ? `translateY(${((1 - capEnter) * 14).toFixed(1)}px)` : 'none',
                                    opacity: isMotionFocus && kineticTextMotion ? capEnter : 1,
                                  }}
                                  className={`absolute inset-x-1.5 bottom-1.5 px-2 py-1 border text-[9px] sm:text-[10.5px] font-semibold leading-tight line-clamp-2 pointer-events-none overflow-hidden ${
                                    isStrip ? 'rounded-none' : 'rounded-[3px]'
                                  } ${
                                    isMotionFocus
                                      ? 'bg-slate-950/88 text-white'
                                      : 'bg-[#fffdf7]/95 text-slate-900'
                                  }`}
                                >
                                  {capRevealed || (isMotionFocus ? '' : pn.caption)}
                                  {isMotionFocus && kineticTextMotion && (
                                    <span
                                      style={{ width: `${Math.round(Math.min(1, segT / 0.88) * 100)}%` }}
                                      className="absolute bottom-0 start-0 h-[2px] bg-sky-400"
                                    />
                                  )}
                                </div>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Page footer */}
                      <div className="pb-1.5 text-center text-[10px] font-mono opacity-60 shrink-0">
                        {isNovel ? `— ${activePageIdx + 1} / ${story.pages.length} —` : `${activePageIdx + 1} / ${story.pages.length}`}
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* Panel Inspector Sidebar */}
              <aside className="w-full lg:w-[370px] shrink-0 border-t lg:border-t-0 lg:border-s border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-y-auto p-4 space-y-5">
                {activePanel ? (
                  <>
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
                      <span className="text-sm font-bold tabular-nums">
                        {isAr ? `تعديل المشهد #${selectedPanelIdx + 1}` : `Panel #${selectedPanelIdx + 1}`}
                      </span>
                      <span className="text-[11px] text-slate-500">{activePanel.sourceRef || 'ORIGINAL'}</span>
                    </div>

                    {/* Panel Artwork Controls */}
                    <div className="space-y-2">
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                        {isAr ? 'لوحة الرسم / الصورة' : 'Panel Artwork'}
                      </span>
                      <div className="grid grid-cols-3 gap-1.5">
                        <button
                          type="button"
                          disabled={isGeneratingArt}
                          onClick={() => void handleGenerateActivePanelArt()}
                          className="h-8 px-2 rounded-lg bg-[#0b57d0] hover:bg-[#094ab5] text-white text-[11px] font-semibold inline-flex items-center justify-center gap-1 disabled:opacity-50"
                        >
                          {isGeneratingArt ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                          <span>{isAr ? 'توليد' : 'AI Art'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setShowWebSearch((v) => !v);
                            if (!webQuery) setWebQuery(activePanel.title);
                          }}
                          className="h-8 px-2 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-semibold inline-flex items-center justify-center gap-1 hover:bg-slate-50 dark:hover:bg-slate-800"
                        >
                          <Search className="w-3 h-3" />
                          <span>{isAr ? 'بحث ويب' : 'Web'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => panelImageInputRef.current?.click()}
                          className="h-8 px-2 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-semibold inline-flex items-center justify-center gap-1 hover:bg-slate-50 dark:hover:bg-slate-800"
                        >
                          <Upload className="w-3 h-3" />
                          <span>{isAr ? 'رفع' : 'Upload'}</span>
                        </button>
                        <input
                          ref={panelImageInputRef}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) void handleUploadPanelImage(f);
                            e.target.value = '';
                          }}
                        />
                      </div>

                      {showWebSearch && (
                        <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                          <div className="flex gap-1.5">
                            <input
                              dir="auto"
                              value={webQuery}
                              onChange={(e) => setWebQuery(e.target.value)}
                              onKeyDown={(e) => e.key === 'Enter' && void handleWebImageSearch()}
                              placeholder={isAr ? 'ابحث عن صورة…' : 'Search photos…'}
                              className="flex-1 h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs outline-none"
                            />
                            <button
                              type="button"
                              disabled={isSearchingWeb}
                              onClick={() => void handleWebImageSearch()}
                              className="px-2.5 h-7 rounded bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[11px] font-semibold"
                            >
                              {isSearchingWeb ? '…' : isAr ? 'بحث' : 'Go'}
                            </button>
                          </div>
                          {webResults.length > 0 && (
                            <div className="grid grid-cols-3 gap-1.5 max-h-40 overflow-y-auto">
                              {webResults.map((img) => (
                                <button
                                  key={img.id}
                                  type="button"
                                  onClick={() => void handlePickWebImage(img)}
                                  className="aspect-video rounded overflow-hidden border border-slate-200 dark:border-slate-700 hover:border-[#0b57d0]"
                                  title={img.title}
                                >
                                  <img
                                    src={img.thumbUrl}
                                    alt={img.title}
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover"
                                  />
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {activePanel.imageUrl && (
                        <div className="flex items-center justify-between text-[11px] text-slate-500">
                          <span>{activePanel.imageProvider || 'image'}</span>
                          <button
                            type="button"
                            onClick={() => updateActivePanel({ imageUrl: undefined, imageProvider: undefined })}
                            className="text-rose-600 hover:underline"
                          >
                            {isAr ? 'إزالة الصورة' : 'Clear image'}
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Text & Visual Prompt */}
                    <div className="space-y-2.5 pt-3 border-t border-slate-200 dark:border-slate-800">
                      <label className="block space-y-1">
                        <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                          {isAr ? 'عنوان المشهد' : 'Panel Title'}
                        </span>
                        <input
                          dir="auto"
                          value={activePanel.title}
                          onChange={(e) => updateActivePanel({ title: e.target.value })}
                          className="w-full h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent text-xs outline-none focus:border-[#0b57d0]"
                        />
                      </label>

                      <label className="block space-y-1">
                        <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                          {isAr ? 'شريط السرد (Caption)' : 'Narration Caption'}
                        </span>
                        <textarea
                          dir="auto"
                          rows={2}
                          value={activePanel.caption}
                          onChange={(e) => updateActivePanel({ caption: e.target.value })}
                          className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent text-xs outline-none focus:border-[#0b57d0] resize-none"
                        />
                      </label>

                      <div className="grid grid-cols-2 gap-2">
                        <label className="space-y-1">
                          <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                            {isAr ? 'الأجواء' : 'Mood'}
                          </span>
                          <select
                            value={activePanel.mood}
                            onChange={(e) => updateActivePanel({ mood: e.target.value as StoryMood })}
                            className="w-full h-8 px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs outline-none"
                          >
                            {MOOD_OPTIONS.map((m) => (
                              <option key={m.id} value={m.id}>
                                {isAr ? m.ar : m.en}
                              </option>
                            ))}
                          </select>
                        </label>
                        <label className="space-y-1">
                          <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                            {isAr ? 'مؤثر صوتي (SFX)' : 'SFX'}
                          </span>
                          <input
                            dir="auto"
                            value={activePanel.sfx}
                            onChange={(e) => updateActivePanel({ sfx: e.target.value })}
                            placeholder={isAr ? 'بوووم!' : 'BOOM!'}
                            className="w-full h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent text-xs outline-none"
                          />
                        </label>
                      </div>

                      {story.characters.length > 0 && (
                        <div className="space-y-1">
                          <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 block">
                            {isAr ? 'الشخصيات في هذا المشهد (اختر أو اتركه فارغًا لمشهد طبيعي)' : 'Characters in This Panel'}
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {story.characters.map((ch) => {
                              const included = activePanel.characterNames.some(
                                (n) => n.trim().toLowerCase() === ch.name.trim().toLowerCase()
                              );
                              return (
                                <button
                                  key={ch.id}
                                  type="button"
                                  onClick={() => {
                                    const nextNames = included
                                      ? activePanel.characterNames.filter(
                                          (n) => n.trim().toLowerCase() !== ch.name.trim().toLowerCase()
                                        )
                                      : [...activePanel.characterNames, ch.name];
                                    updateActivePanel({ characterNames: nextNames });
                                  }}
                                  className={`px-2 py-0.5 rounded-md border text-[11px] font-medium inline-flex items-center gap-1 transition-colors ${
                                    included
                                      ? 'border-[#0b57d0] bg-[#0b57d0]/10 text-[#0b57d0] dark:text-sky-300'
                                      : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                                  }`}
                                >
                                  <span
                                    className="w-2 h-2 rounded-full shrink-0"
                                    style={{ backgroundColor: ch.accentColor }}
                                  />
                                  <span>{ch.name}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      <label className="block space-y-1">
                        <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                          {isAr ? 'وصف الرسم (Prompt)' : 'Visual Prompt (English)'}
                        </span>
                        <textarea
                          dir="ltr"
                          rows={3}
                          value={activePanel.visualPrompt}
                          onChange={(e) => updateActivePanel({ visualPrompt: e.target.value })}
                          className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent text-[11px] outline-none focus:border-[#0b57d0] resize-none"
                        />
                      </label>
                    </div>

                    {/* Speech Bubbles */}
                    <div className="space-y-2.5 pt-3 border-t border-slate-200 dark:border-slate-800">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 inline-flex items-center gap-1.5">
                          <MessageSquare className="w-3.5 h-3.5" />
                          {isAr ? `فقاعات الحوار (${activePanel.bubbles.length})` : `Bubbles (${activePanel.bubbles.length})`}
                        </span>
                        <button
                          type="button"
                          onClick={handleAddBubble}
                          className="text-xs font-semibold text-[#0b57d0] dark:text-sky-400 hover:underline"
                        >
                          + {isAr ? 'إضافة' : 'Add'}
                        </button>
                      </div>
                      {activePanel.bubbles.map((b) => (
                        <div
                          key={b.id}
                          className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5"
                        >
                          <div className="flex items-center gap-1.5">
                            <input
                              dir="auto"
                              value={b.speaker}
                              onChange={(e) => handleUpdateBubble(b.id, { speaker: e.target.value })}
                              placeholder={isAr ? 'المتحدث' : 'Speaker'}
                              className="flex-1 h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] outline-none"
                            />
                            <select
                              value={b.type}
                              onChange={(e) =>
                                handleUpdateBubble(b.id, { type: e.target.value as StoryBubbleType })
                              }
                              className="h-7 px-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] outline-none"
                            >
                              {BUBBLE_TYPES.map((bt) => (
                                <option key={bt.id} value={bt.id}>
                                  {isAr ? bt.ar : bt.en}
                                </option>
                              ))}
                            </select>
                            <button
                              type="button"
                              onClick={() => handleDeleteBubble(b.id)}
                              className="p-1 text-slate-400 hover:text-rose-600"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                          <textarea
                            dir="auto"
                            rows={2}
                            value={b.text}
                            onChange={(e) => handleUpdateBubble(b.id, { text: e.target.value })}
                            className="w-full p-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs outline-none resize-none"
                          />
                          <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-500">
                            <label className="flex items-center gap-1">
                              <span>X</span>
                              <input
                                type="range"
                                min={15}
                                max={85}
                                value={b.x}
                                onChange={(e) => handleUpdateBubble(b.id, { x: Number(e.target.value) })}
                                className="flex-1"
                              />
                            </label>
                            <label className="flex items-center gap-1">
                              <span>Y</span>
                              <input
                                type="range"
                                min={15}
                                max={80}
                                value={b.y}
                                onChange={(e) => handleUpdateBubble(b.id, { y: Number(e.target.value) })}
                                className="flex-1"
                              />
                            </label>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* AI Rewrite Panel */}
                    <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-slate-800">
                      <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 block">
                        {isAr ? 'إعادة صياغة المشهد بالذكاء الاصطناعي' : 'AI Rewrite Panel'}
                      </span>
                      <input
                        dir="auto"
                        value={rewriteInstruction}
                        onChange={(e) => setRewriteInstruction(e.target.value)}
                        placeholder={isAr ? 'مثال: اجعل الحوار أكثر تشويقًا…' : 'e.g. Make dialogue sharper…'}
                        className="w-full h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent text-xs outline-none"
                      />
                      <button
                        type="button"
                        disabled={isRewritingPanel}
                        onClick={() => void handleRewriteActivePanel()}
                        className="w-full h-8 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold inline-flex items-center justify-center gap-1.5 disabled:opacity-50"
                      >
                        {isRewritingPanel ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <RefreshCw className="w-3.5 h-3.5" />
                        )}
                        <span>{isAr ? 'تحسين المشهد' : 'Polish Panel'}</span>
                      </button>
                    </div>
                  </>
                ) : (
                  <p className="text-xs text-slate-500">
                    {isAr ? 'اختر مشهدًا لتعديله.' : 'Select a panel to edit.'}
                  </p>
                )}
              </aside>
            </div>
          </div>
        )}

        {/* ── TAB 3: EXPORT & PUBLISH ────────────────────────────────────────── */}
        {activeTab === 'export' && (
          <div className="flex-1 min-h-0 overflow-y-auto p-6">
            <div className="max-w-5xl mx-auto space-y-8">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{story.title}</h3>
                <p className="text-xs text-slate-500 mt-1 tabular-nums">
                  {story.pages.length} {isAr ? 'صفحات' : 'pages'} · {totalPanels}{' '}
                  {isAr ? 'مشهدًا' : 'panels'} · {illustratedPanels} {isAr ? 'مرسوم' : 'illustrated'} ·{' '}
                  {isAr ? stylePreset.labelAr : stylePreset.labelEn}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Insert into Slides Deck */}
                <section className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#0b57d0]" />
                    <h4 className="text-sm font-bold">
                      {isAr ? 'إدراج في العرض التقديمي' : 'Send to Alpha Slides'}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-500">
                    {isAr
                      ? 'أدرج كل صفحات القصة كشرائح عالية الدقة مع ملاحظات المتحدث والحوارات.'
                      : 'Insert every comic page as crisp high-resolution slides with dialogue notes.'}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        onAppendSlides([buildStoryCoverSlide(story), ...buildStorySlides(story, presentation)]);
                        onClose();
                      }}
                      className="px-4 h-9 rounded-lg bg-[#0b57d0] hover:bg-[#094ab5] text-white text-xs font-semibold"
                    >
                      {isAr ? 'إضافة إلى العرض الحالي' : 'Append to Deck'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onReplaceDeck(
                          [buildStoryCoverSlide(story), ...buildStorySlides(story, presentation)],
                          story.title
                        );
                        onClose();
                      }}
                      className="px-4 h-9 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      {isAr ? 'استبدال العرض بالكامل' : 'Replace Deck'}
                    </button>
                  </div>
                </section>

                {/* Print Book / Images */}
                <section className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
                  <div className="flex items-center gap-2">
                    <FileArchive className="w-4 h-4 text-emerald-600" />
                    <h4 className="text-sm font-bold">
                      {isAr ? 'كتاب PDF وصور عالية الدقة' : 'PDF Book & High-Res Images'}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-500">
                    {isAr
                      ? 'صدّر القصة ككتاب PDF جاهز للطباعة، أو حزمة ZIP تحتوي كل الصفحات والسيناريو.'
                      : 'Export a print-ready PDF book, single high-res PNG, or full ZIP bundle.'}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      type="button"
                      disabled={isExportingPdf}
                      onClick={() => void handleExportPdf()}
                      className="px-3.5 h-9 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold inline-flex items-center gap-1.5 disabled:opacity-50"
                    >
                      {isExportingPdf ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
                      <span>PDF</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleExportCurrentPng()}
                      className="px-3.5 h-9 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      {isAr ? 'الصفحة الحالية PNG' : 'Current PNG'}
                    </button>
                    <button
                      type="button"
                      disabled={isExportingZip}
                      onClick={() => void handleExportZip()}
                      className="px-3.5 h-9 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 disabled:opacity-50"
                    >
                      {isExportingZip ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <FileArchive className="w-3.5 h-3.5" />}
                      <span>ZIP</span>
                    </button>
                  </div>
                </section>

                {/* Audio & Voiceover Studio */}
                <section className="md:col-span-2 p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Volume2 className="w-4 h-4 text-[#0b57d0]" />
                      <div>
                        <h4 className="text-sm font-bold">
                          {isAr ? 'استوديو الصوت والدبلجة المجاني' : 'Free AI Voiceover & Dubbing Studio'}
                        </h4>
                        <p className="text-[11px] text-slate-500">
                          {isAr
                            ? 'اختر نموذج صوت مجاني (Edge Neural غير محدود أو Gemini TTS)، وسيُدمج تلقائيًا في الفيديو.'
                            : 'Pick a free voice model (unlimited Edge Neural or Gemini TTS) — automatically synced into your MP4.'}
                        </p>
                      </div>
                    </div>
                    <select
                      value={voiceModel}
                      onChange={(e) => setVoiceModel(e.target.value)}
                      aria-label={isAr ? 'نموذج الصوت المجاني' : 'Voice model'}
                      className="h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs outline-none max-w-[260px]"
                    >
                      {FREE_VOICE_MODEL_OPTIONS.map((vm) => (
                        <option key={vm.id} value={vm.id}>
                          {isAr ? vm.ar : vm.en}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
                      <button
                        type="button"
                        onClick={() => setAudioMode('narration')}
                        className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                          audioMode === 'narration'
                            ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-xs'
                            : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {isAr ? 'راوي القصة' : 'Narrator'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setAudioMode('podcast')}
                        className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                          audioMode === 'podcast'
                            ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-xs'
                            : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {isAr ? 'حوار الشخصيات' : 'Dialogue'}
                      </button>
                    </div>

                    {audioMode === 'narration' && (
                      <select
                        value={narratorVoice}
                        onChange={(e) =>
                          setNarratorVoice(e.target.value as 'Kore' | 'Puck' | 'Aoede' | 'Charon' | 'Fenrir')
                        }
                        className="h-9 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs outline-none"
                      >
                        <option value="Kore">Kore ({isAr ? 'دافئ وواضح' : 'Warm'})</option>
                        <option value="Puck">Puck ({isAr ? 'حيوي ومشوّق' : 'Lively'})</option>
                        <option value="Aoede">Aoede ({isAr ? 'سرد قصصي' : 'Storyteller'})</option>
                        <option value="Charon">Charon ({isAr ? 'عميق ووثائقي' : 'Deep'})</option>
                        <option value="Fenrir">Fenrir ({isAr ? 'درامي قوي' : 'Dramatic'})</option>
                      </select>
                    )}

                    <button
                      type="button"
                      disabled={isGeneratingAudio}
                      onClick={() => void handleGenerateStoryAudio()}
                      className="px-4 h-9 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold inline-flex items-center gap-1.5 disabled:opacity-50"
                    >
                      {isGeneratingAudio ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Mic className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {isGeneratingAudio
                          ? isAr ? 'جارٍ توليد الصوت…' : 'Synthesizing…'
                          : isAr ? 'توليد الصوت المجاني' : 'Generate Free Voice'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => audioFileInputRef.current?.click()}
                      className="px-3.5 h-9 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>{isAr ? 'رفع ملف صوتي' : 'Upload Audio'}</span>
                    </button>
                    <input
                      ref={audioFileInputRef}
                      type="file"
                      accept="audio/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleUploadStoryAudio(f);
                        e.target.value = '';
                      }}
                    />
                  </div>

                  {storyAudio && (
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-3">
                      <audio src={storyAudio.url} controls className="h-9 flex-1 min-w-[220px]" />
                      <span className="text-xs text-slate-500 truncate max-w-[200px]">{storyAudio.label}</span>
                      <a
                        href={storyAudio.url}
                        download={`${safeSlug(story.title)}_audio.${storyAudio.ext}`}
                        className="px-3 h-8 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1 hover:bg-slate-50 dark:hover:bg-slate-800"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{storyAudio.ext.toUpperCase()}</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleClearStoryAudio}
                        className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                        aria-label="Remove audio"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </section>

                {/* AI Music & Soundtrack Studio */}
                <section className="md:col-span-2 p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Music className="w-4 h-4 text-emerald-600" />
                      <div>
                        <h4 className="text-sm font-bold">
                          {isAr ? 'استوديو الموسيقى التصويرية المجاني' : 'Free AI Music & Soundtrack Studio'}
                        </h4>
                        <p className="text-[11px] text-slate-500">
                          {isAr
                            ? 'ألّف مقطوعة موسيقية مجانية متوافقة مع مزاج القصة، وستُدمج بتوازن تلقائي أسفل الصوت في الفيديو.'
                            : 'Compose a free custom score matched to your story mood — auto-ducked beneath voiceover in MP4.'}
                        </p>
                      </div>
                    </div>
                    <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={includeAmbientScore}
                        onChange={(e) => setIncludeAmbientScore(e.target.checked)}
                        className="rounded border-slate-300"
                      />
                      <span>{isAr ? 'خلفية موسيقية احتياطية' : 'Ambient fallback'}</span>
                    </label>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={musicEngine}
                      onChange={(e) => setMusicEngine(e.target.value as FreeMusicEngineId)}
                      aria-label={isAr ? 'نموذج الموسيقى المجاني' : 'Free music model'}
                      className="h-9 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs outline-none"
                    >
                      {FREE_MUSIC_ENGINE_OPTIONS.map((me) => (
                        <option key={me.id} value={me.id}>
                          {isAr ? me.labelAr : me.labelEn}
                        </option>
                      ))}
                    </select>

                    <select
                      value={musicPreset}
                      onChange={(e) => setMusicPreset(e.target.value as StoryMusicPresetId)}
                      aria-label={isAr ? 'أسلوب الموسيقى' : 'Music preset'}
                      className="h-9 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs outline-none"
                    >
                      {STORY_MUSIC_PRESETS.map((mp) => (
                        <option key={mp.id} value={mp.id}>
                          {isAr ? mp.labelAr : mp.labelEn}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      disabled={isGeneratingMusic}
                      onClick={() => void handleGenerateStoryMusic()}
                      className="px-4 h-9 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 disabled:opacity-50"
                    >
                      {isGeneratingMusic ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Music className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {isGeneratingMusic
                          ? isAr ? 'جارٍ تأليف الموسيقى…' : 'Composing…'
                          : isAr ? 'تأليف موسيقى مجانية' : 'Compose Free Music'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => musicFileInputRef.current?.click()}
                      className="px-3.5 h-9 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>{isAr ? 'رفع موسيقى' : 'Upload Music'}</span>
                    </button>
                    <input
                      ref={musicFileInputRef}
                      type="file"
                      accept="audio/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleUploadStoryMusic(f);
                        e.target.value = '';
                      }}
                    />
                  </div>

                  {storyMusic && (
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-3">
                      <audio src={storyMusic.url} controls className="h-9 flex-1 min-w-[220px]" />
                      <span className="text-xs text-slate-500 truncate max-w-[200px]">{storyMusic.label}</span>
                      <a
                        href={storyMusic.url}
                        download={`${safeSlug(story.title)}_score.${storyMusic.ext}`}
                        className="px-3 h-8 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1 hover:bg-slate-50 dark:hover:bg-slate-800"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{storyMusic.ext.toUpperCase()}</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleClearStoryMusic}
                        className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                        aria-label="Remove music"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </section>

                {/* Animated Story Video (MP4 / WebM) */}
                <section className="md:col-span-2 p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Video className="w-4 h-4 text-[#0b57d0]" />
                      <h4 className="text-sm font-bold">
                        {isAr ? 'إنتاج فيديو متحرك للقصة (MP4 · H.264 + AAC)' : 'Animated Story Video (MP4 · H.264 + AAC)'}
                      </h4>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={videoMode}
                        onChange={(e) => setVideoMode(e.target.value as StoryVideoMode)}
                        aria-label={isAr ? 'مخرج الفيديو المجاني' : 'Free video director'}
                        className="h-8 px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-semibold"
                      >
                        {FREE_VIDEO_DIRECTOR_OPTIONS.map((vd) => (
                          <option key={vd.id} value={vd.id}>
                            {isAr ? vd.labelAr : vd.labelEn}
                          </option>
                        ))}
                      </select>
                      <select
                        value={videoResolution}
                        onChange={(e) => setVideoResolution(e.target.value as '720p' | '1080p')}
                        aria-label={isAr ? 'دقة الفيديو' : 'Video resolution'}
                        className="h-8 px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                      >
                        <option value="720p">720p HD</option>
                        <option value="1080p">1080p Full HD</option>
                      </select>
                      <select
                        value={story.transitionStyle}
                        onChange={(e) =>
                          setStory((p) => ({
                            ...p,
                            transitionStyle: e.target.value as StoryTransitionStyle,
                          }))
                        }
                        aria-label={isAr ? 'نوع الانتقال السينمائي' : 'Cinematic transition'}
                        className="h-8 px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                      >
                        {STORY_TRANSITION_PRESETS.map((t) => (
                          <option key={t.id} value={t.id}>
                            {isAr ? t.labelAr : t.labelEn}
                          </option>
                        ))}
                      </select>
                      {videoMode === 'page_overview' && (
                        <select
                          value={story.cameraMotion}
                          onChange={(e) =>
                            setStory((p) => ({
                              ...p,
                              cameraMotion: e.target.value as StoryCameraMotion,
                            }))
                          }
                          aria-label={isAr ? 'حركة الكاميرا' : 'Camera motion'}
                          className="h-8 px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                        >
                          {STORY_CAMERA_MOTIONS.map((m) => (
                            <option key={m.id} value={m.id}>
                              {isAr ? m.labelAr : m.labelEn}
                            </option>
                          ))}
                        </select>
                      )}
                      <select
                        value={secPerPage}
                        onChange={(e) => setSecPerPage(Number(e.target.value))}
                        className="h-8 px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs tabular-nums"
                      >
                        {[3, 4, 6, 8, 10, 12].map((s) => (
                          <option key={s} value={s}>
                            {isAr ? `${s} ثوانٍ / صفحة` : `${s}s / page`}
                          </option>
                        ))}
                      </select>
                      <label className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-300 px-2 select-none cursor-pointer">
                        <input
                          type="checkbox"
                          checked={cinemaPolish}
                          onChange={(e) => setCinemaPolish(e.target.checked)}
                          className="rounded border-slate-300"
                        />
                        <span>{isAr ? 'لمسة سينمائية' : 'Cinema polish'}</span>
                      </label>
                      <label className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-300 px-2 select-none cursor-pointer">
                        <input
                          type="checkbox"
                          checked={kineticTextMotion}
                          onChange={(e) => setKineticTextMotion(e.target.checked)}
                          className="rounded border-slate-300"
                        />
                        <span>{isAr ? 'حركة الكتابة والفقاعات' : 'Kinetic text'}</span>
                      </label>
                      <label className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-300 px-2 select-none cursor-pointer">
                        <input
                          type="checkbox"
                          checked={sceneAtmosphere}
                          onChange={(e) => setSceneAtmosphere(e.target.checked)}
                          className="rounded border-slate-300"
                        />
                        <span>{isAr ? 'أجواء وجزيئات المشاهد' : 'Scene atmosphere'}</span>
                      </label>
                      <select
                        value={videoFormat}
                        onChange={(e) => setVideoFormat(e.target.value as 'mp4' | 'webm')}
                        className="h-8 px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                      >
                        <option value="mp4">MP4 (H.264)</option>
                        <option value="webm">WebM</option>
                      </select>
                      <button
                        type="button"
                        disabled={isRenderingVideo || isRunningWorkflow}
                        onClick={() => void handleRenderVideo()}
                        className="px-4 h-8 rounded-lg bg-[#0b57d0] hover:bg-[#094ab5] text-white text-xs font-semibold inline-flex items-center gap-1.5 disabled:opacity-50"
                      >
                        {isRenderingVideo ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Film className="w-3.5 h-3.5" />}
                        <span>
                          {isRenderingVideo
                            ? `${videoProgress}%`
                            : isAr ? 'إنتاج الفيديو' : 'Render Video'}
                        </span>
                      </button>
                    </div>
                  </div>
                  {isRenderingVideo && (
                    <div className="space-y-1.5">
                      <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full bg-[#0b57d0] transition-all"
                          style={{ width: `${videoProgress}%` }}
                        />
                      </div>
                      <p className="text-xs text-slate-500">{videoStatus}</p>
                    </div>
                  )}
                  {videoResult && (
                    <div className="space-y-3">
                      <video
                        src={videoResult.url}
                        controls
                        className="w-full max-h-[340px] rounded-lg border border-slate-200 dark:border-slate-800 bg-black"
                      />
                      <a
                        href={videoResult.url}
                        download={`${safeSlug(story.title)}.${videoResult.extension}`}
                        className="inline-flex items-center gap-1.5 px-4 h-9 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>
                          {isAr
                            ? `تنزيل الفيديو (${videoResult.extension.toUpperCase()})`
                            : `Download ${videoResult.extension.toUpperCase()}`}
                        </span>
                      </a>
                    </div>
                  )}

                  {/* Inline Free Open-Source AI Video Clip Generator for Active Story Panel */}
                  <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>
                          {isAr
                            ? 'توليد مقطع فيديو AI مجاني من مشهد القصة (LTX-Video · Wan 2.1/2.2 · CogVideoX · Zeroscope)'
                            : 'Generate Free AI Video Clip from Story Scene'}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          value={freeVideoModel}
                          onChange={(e) => setFreeVideoModel(e.target.value as FreeVideoModelId)}
                          aria-label={isAr ? 'نموذج الفيديو المجاني' : 'Free AI video model'}
                          className="h-8 px-2 rounded-lg border border-emerald-200 dark:border-emerald-800 bg-white dark:bg-slate-950 text-xs font-semibold max-w-[260px]"
                        >
                          {FREE_VIDEO_MODEL_OPTIONS.map((vm) => (
                            <option key={vm.id} value={vm.id}>
                              {isAr ? vm.labelAr : vm.labelEn}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          disabled={isGeneratingFreeClip}
                          onClick={() => void handleGeneratePanelFreeClip()}
                          className="px-3.5 h-8 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1.5"
                        >
                          {isGeneratingFreeClip ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Film className="w-3.5 h-3.5" />
                          )}
                          <span>
                            {isGeneratingFreeClip
                              ? isAr
                                ? 'جارٍ التوليد…'
                                : 'Generating…'
                              : isAr
                                ? 'توليد مقطع المشهد مجاناً'
                                : 'Generate Free Clip'}
                          </span>
                        </button>
                      </div>
                    </div>
                    {freeClipResult && (
                      <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center gap-3">
                        <video
                          src={freeClipResult.dataUrl}
                          controls
                          loop
                          playsInline
                          className="w-full sm:w-64 max-h-40 rounded-lg bg-black object-contain"
                        />
                        <div className="flex-1 min-w-0 space-y-2 text-xs">
                          <div className="font-semibold text-slate-700 dark:text-slate-200">
                            {freeClipResult.provider} · {freeClipResult.aspectRatio}
                          </div>
                          <a
                            href={freeClipResult.dataUrl}
                            download={`${safeSlug(story.title)}-ai-clip.${freeClipResult.mimeType.includes('webm') ? 'webm' : 'mp4'}`}
                            className="inline-flex items-center gap-1.5 px-3 h-8 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>{isAr ? 'تحميل مقطع AI' : 'Download AI Clip'}</span>
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </section>

                {/* Script & JSON Backup */}
                <section className="md:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => void handleCopyScript()}
                      className="px-3.5 h-9 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      {copiedScript ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <FileText className="w-3.5 h-3.5" />}
                      <span>{copiedScript ? (isAr ? 'تم النسخ' : 'Copied') : isAr ? 'نسخ السيناريو (.md)' : 'Copy Script (.md)'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const blob = new Blob([JSON.stringify(story, null, 2)], { type: 'application/json' });
                        downloadBlobFile(blob, `${safeSlug(story.title)}.story.json`);
                      }}
                      className="px-3.5 h-9 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      {isAr ? 'حفظ نسخة احتياطية JSON' : 'Export JSON Backup'}
                    </button>
                    <button
                      type="button"
                      onClick={() => importJsonInputRef.current?.click()}
                      className="px-3.5 h-9 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      {isAr ? 'استيراد قصة JSON' : 'Import Story JSON'}
                    </button>
                    <input
                      ref={importJsonInputRef}
                      type="file"
                      accept=".json"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) void handleImportJson(f);
                        e.target.value = '';
                      }}
                    />
                  </div>
                </section>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
