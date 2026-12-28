import JSZip from 'jszip';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  ExternalLink,
  FilePlus2,
  FileText,
  Film,
  Globe,
  GraduationCap,
  Headphones,
  Image as ImageIcon,
  Layers,
  Link2,
  Loader2,
  Mic,
  Music,
  Plus,
  RefreshCw,
  Sparkles,
  Trash2,
  Upload,
  Video,
  Wand2,
  X,
  Youtube,
} from 'lucide-react';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { fetchJson } from '../core/apiClient';
import {
  AcademicLevel,
  buildCourseSlides,
  COURSE_FIELDS,
  COURSE_LEVELS,
  CourseAiModelId,
  CourseBlueprint,
  CourseLanguage,
  CourseLesson,
  CourseModule,
  CourseQuizQuestion,
  CourseSourceItem,
  createEmptyCourseBlueprint,
  createId,
  detectSourceKind,
  exportCourseSyllabusMarkdown,
  extractYouTubeId,
  figureSpecToDataUrl,
  FREE_AI_MODEL_OPTIONS,
  getFieldLabel,
  getLevelSpec,
  GroundedSourceCitation,
  isValidSafeExternalUrl,
  parseCourseFromRawText,
  PodcastDialogueLine,
  renderScientificFigureSvg,
  ScientificFigureKind,
  ScientificFigureSpec,
} from '../core/courseEngine';
import {
  CineticCreativeScene,
  CineticCreativeStoryboard,
  CineticFilmConfig,
  CineticVideoMode,
  COURSE_DURATION_PRESETS,
  DEFAULT_CINETIC_CONFIG,
} from '../core/cineticEngine';
import {
  buildCourseFallbackNarration,
  buildCreativeStoryboardNarration,
  generateCourseVideoOverview,
  generateCreativeSourceVideo,
} from '../core/courseVideoEngine';
import {
  applyHuashuStyleToPresentation,
  getHuashuArtStyle,
  HuashuArtStyleId,
} from '../core/huashuArtEngine';
import {
  applyDrawingStyleToPresentation,
  DrawingStyleId,
  getDrawingStyle,
} from '../core/proceduralDrawingEngine';
import { renderSlideToSvg } from '../core/exportEngine';
import { THEMES } from '../core/templates';
import { MediaElement, Presentation, Slide, ThemeSpec } from '../core/types';
import {
  applyExplainerChannelToPresentation,
  EXPLAINER_ASPECT_OPTIONS,
  EXPLAINER_CHANNEL_STYLES,
  ExplainerAspectRatio,
  ExplainerChannelId,
  getExplainerChannel,
} from '../core/explainerVideoEngine';
import {
  composeProceduralMusicWav,
  STORY_MUSIC_PRESETS,
  StoryMusicPresetId,
} from '../core/storyMusicEngine';
import { CineticVideoPanel } from './CineticVideoPanel';

export interface OmniCourseStudioModalProps {
  presentation: Presentation;
  onReplaceDeck: (slides: Slide[], title: string, theme: ThemeSpec) => void;
  onAppendSlides: (slides: Slide[]) => void;
  onClose: () => void;
}

type StudioMode = 'external' | 'ai_sources' | 'scratch';
type StudioStep = 'workspace' | 'builder' | 'media' | 'preview';
type OmniWorkflowOutputMode = 'creative_film' | 'course_slides';

interface OmniWorkflowStepState {
  label: string;
  status: 'pending' | 'active' | 'done' | 'error';
  detail?: string;
}

const OMNI_VOICE_MODEL_OPTIONS: Array<{ id: string; ar: string; en: string }> = [
  { id: 'auto', ar: 'تلقائي ذكي (Gemini + Edge لا محدود)', en: 'Auto Smart (Gemini + Edge Neural)' },
  { id: 'edge-tts-neural', ar: 'Edge Neural AI (مجاني لا محدود)', en: 'Edge Neural AI (Free Unlimited)' },
  { id: 'gemini-3.8-flash-lite-tts', ar: 'Gemini 3.8 Flash-Lite TTS', en: 'Gemini 3.8 Flash-Lite TTS' },
  { id: 'gemini-3.8-flash-tts', ar: 'Gemini 3.8 Flash TTS (حوار)', en: 'Gemini 3.8 Flash TTS (Dialogue)' },
  { id: 'gemini-2.5-flash-preview-tts', ar: 'Gemini 2.5 Flash TTS', en: 'Gemini 2.5 Flash TTS' },
];

const METHODOLOGY_LIST = [
  { id: 'constructive_alignment', ar: 'المواءمة البنّاءة وتصنيف بلوم', en: 'Constructive Alignment & Bloom’s' },
  { id: 'inquiry_based', ar: 'المنهج الاستقصائي العلمي', en: 'Inquiry-Based Scientific Method' },
  { id: 'problem_based', ar: 'التعلّم القائم على المشكلات (PBL)', en: 'Problem-Based Learning (PBL)' },
  { id: 'evidence_based', ar: 'حلقة بحث مبنية على الأدلة', en: 'Evidence-Based Research Seminar' },
];

const FIGURE_STYLES: { id: ScientificFigureKind; ar: string; en: string }[] = [
  { id: 'process_pipeline', ar: 'مخطط مراحل تسلسلي', en: 'Process Pipeline' },
  { id: 'cycle_loop', ar: 'دورة علمية مستمرة', en: 'Scientific Cycle' },
  { id: 'layered_arch', ar: 'طبقات معمارية/معرفية', en: 'Layered Architecture' },
  { id: 'hierarchy_tree', ar: 'شجرة مفاهيم هرمية', en: 'Hierarchy Tree' },
  { id: 'concept_map', ar: 'خريطة مفاهيم مترابطة', en: 'Concept Grid' },
  { id: 'comparison_grid', ar: 'مقارنة علمية', en: 'Comparison Grid' },
];

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const res = String(reader.result || '');
      resolve(res.includes(',') ? res.split(',')[1] : res);
    };
    reader.onerror = () => reject(new Error('Failed to read file.'));
    reader.readAsDataURL(file);
  });
}

async function extractOfficeXmlText(file: File): Promise<string> {
  const buf = await file.arrayBuffer();
  const zip = await JSZip.loadAsync(buf);
  const paths = Object.keys(zip.files).filter((p) => {
    if (p.endsWith('.xml')) {
      return (
        p.startsWith('word/document') ||
        p.startsWith('ppt/slides/slide') ||
        p.startsWith('xl/sharedStrings') ||
        p.startsWith('xl/worksheets/sheet')
      );
    }
    return false;
  });
  paths.sort();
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
  return chunks.join('\n\n').slice(0, 14000);
}

function downloadTextFile(content: string, filename: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function downloadBlobUrl(url: string, filename: string) {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function createCleanBlankCourse(language: CourseLanguage = 'ar', level: AcademicLevel = 'university', field = 'mathematics'): CourseBlueprint {
  const empty = createEmptyCourseBlueprint(level, language, field);
  return {
    ...empty,
    title: '',
    subtitle: '',
    description: '',
    objectives: [],
    modules: [],
    references: [],
    sources: [],
  };
}

function getSourceIcon(kind: CourseSourceItem['kind']) {
  if (kind === 'youtube') return <Youtube className="w-4 h-4 text-rose-600 shrink-0" />;
  if (kind === 'video') return <Video className="w-4 h-4 text-purple-600 shrink-0" />;
  if (kind === 'audio') return <Music className="w-4 h-4 text-amber-600 shrink-0" />;
  if (kind === 'website') return <Globe className="w-4 h-4 text-sky-600 shrink-0" />;
  if (kind === 'ai_generated') return <Wand2 className="w-4 h-4 text-emerald-600 shrink-0" />;
  return <FileText className="w-4 h-4 text-slate-600 dark:text-slate-300 shrink-0" />;
}

export const OmniCourseStudioModal: React.FC<OmniCourseStudioModalProps> = ({
  presentation,
  onReplaceDeck,
  onAppendSlides,
  onClose,
}) => {
  const [mode, setMode] = useState<StudioMode>('external');
  const [step, setStep] = useState<StudioStep>('workspace');
  const [blueprint, setBlueprint] = useState<CourseBlueprint>(() => createCleanBlankCourse('ar', 'university', 'mathematics'));
  const [customField, setCustomField] = useState('');
  const [topicInput, setTopicInput] = useState('');
  const [methodologyStyle, setMethodologyStyle] = useState('constructive_alignment');
  const [selectedAiModel, setSelectedAiModel] = useState<CourseAiModelId>('auto');
  const [moduleCount, setModuleCount] = useState(4);
  const [lessonsPerModule, setLessonsPerModule] = useState(2);
  const [aiPacketCount, setAiPacketCount] = useState(4);

  // External source inputs
  const [urlInput, setUrlInput] = useState('');
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [isAddingUrl, setIsAddingUrl] = useState(false);
  const [isUploadingFile, setIsUploadingFile] = useState(false);
  const [isGeneratingSources, setIsGeneratingSources] = useState(false);
  const [isGeneratingCourse, setIsGeneratingCourse] = useState(false);

  // Status alerts
  const [statusError, setStatusError] = useState<string | null>(null);
  const [statusInfo, setStatusInfo] = useState<string | null>(null);

  // Builder UI
  const [expandedModId, setExpandedModId] = useState<string | null>(null);
  const [previewIdx, setPreviewIdx] = useState(0);

  // Media lab state
  const [audioMode, setAudioMode] = useState<'podcast' | 'narration'>('podcast');
  const [audioDurationSec, setAudioDurationSec] = useState<number>(90);
  const [podcastScript, setPodcastScript] = useState<PodcastDialogueLine[]>([]);
  const [narrationText, setNarrationText] = useState('');
  const [audioBlobUrl, setAudioBlobUrl] = useState<string | null>(null);
  const [audioDataUrl, setAudioDataUrl] = useState<string | null>(null);
  const [isGeneratingScript, setIsGeneratingScript] = useState(false);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [generatingFigureModId, setGeneratingFigureModId] = useState<string | null>(null);
  const [figureStyle, setFigureStyle] = useState<ScientificFigureKind>('process_pipeline');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoMimeType, setVideoMimeType] = useState<string | null>(null);
  const [isRecordingVideo, setIsRecordingVideo] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [videoStatus, setVideoStatus] = useState('');

  // Full 1-click Story/Course -> Video Workflow state
  const [wfOutputMode, setWfOutputMode] = useState<OmniWorkflowOutputMode>('creative_film');
  const [wfChannel, setWfChannel] = useState<ExplainerChannelId>('kurzgesagt');
  const [wfAspect, setWfAspect] = useState<ExplainerAspectRatio>('16:9');
  const [wfSceneCount, setWfSceneCount] = useState<number>(8);
  const [wfMusicPreset, setWfMusicPreset] = useState<StoryMusicPresetId>('epic_orchestral');
  const [wfVoiceModel, setWfVoiceModel] = useState<string>('auto');
  const [isRunningWorkflow, setIsRunningWorkflow] = useState(false);
  const [workflowSteps, setWorkflowSteps] = useState<OmniWorkflowStepState[]>([]);
  const [musicBlobUrl, setMusicBlobUrl] = useState<string | null>(null);
  const [musicLabel, setMusicLabel] = useState<string | null>(null);
  const [isGeneratingMusic, setIsGeneratingMusic] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cancelWorkflowRef = useRef(false);
  const isAr = blueprint.language === 'ar';

  useEffect(() => {
    return () => {
      if (audioBlobUrl) URL.revokeObjectURL(audioBlobUrl);
      if (musicBlobUrl) URL.revokeObjectURL(musicBlobUrl);
      if (videoUrl) URL.revokeObjectURL(videoUrl);
    };
  }, [audioBlobUrl, musicBlobUrl, videoUrl]);

  const readySources = useMemo(
    () => blueprint.sources.filter((s) => s.content.trim().length > 0),
    [blueprint.sources]
  );

  const builtDeck = useMemo(
    () =>
      buildCourseSlides(
        {
          ...blueprint,
          title:
            blueprint.title.trim() ||
            topicInput.trim() ||
            readySources[0]?.title ||
            (isAr ? 'مقرر جديد' : 'Custom Course'),
        },
        {
          includeOverview: true,
          includeMethodology: true,
          includeSyllabusTable: true,
          includeGradingChart: true,
          includeGlossary: true,
          includeFigures: true,
          includeActivities: true,
          includeQuizzes: true,
          includeEquations: true,
          includeEmbeddedMedia: true,
          includeStudyGuide: true,
          includeReferences: true,
          canvasWidth: presentation.dimensions.width || 960,
          canvasHeight: presentation.dimensions.height || 540,
        }
      ),
    [blueprint, topicInput, readySources, isAr, presentation.dimensions.width, presentation.dimensions.height]
  );

  const previewPresentation = useMemo<Presentation>(
    () => ({
      ...presentation,
      title: blueprint.title || topicInput || (isAr ? 'مقرر جديد' : 'Custom Course'),
      theme: builtDeck.theme,
      slides: builtDeck.slides,
    }),
    [presentation, blueprint.title, topicInput, isAr, builtDeck]
  );

  const activeSlide = builtDeck.slides[Math.min(previewIdx, Math.max(0, builtDeck.slides.length - 1))];
  const activeSlideSvgUrl = useMemo(() => {
    if (!activeSlide) return '';
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(renderSlideToSvg(activeSlide, previewPresentation))}`;
  }, [activeSlide, previewPresentation]);

  const safeSlug = useMemo(
    () =>
      (blueprint.title || topicInput || 'course')
        .toLowerCase()
        .replace(/[^a-z0-9\u0600-\u06FF]+/g, '_')
        .slice(0, 48) || 'course',
    [blueprint.title, topicInput]
  );

  // ==================== LEVEL / LANGUAGE / MODE HELPERS ====================

  const handleSelectLevel = (level: AcademicLevel) => {
    const spec = getLevelSpec(level);
    setBlueprint((prev) => ({
      ...prev,
      level,
      themeId: spec.defaultThemeId,
      durationWeeks: spec.defaultWeeks,
    }));
    setModuleCount(spec.defaultModules);
  };

  const handleSelectLanguage = (lang: CourseLanguage) => {
    setBlueprint((prev) => ({
      ...prev,
      language: lang,
      isRtl: lang === 'ar',
    }));
  };

  const handleSwitchMode = (nextMode: StudioMode) => {
    setMode(nextMode);
    setStatusError(null);
    setStatusInfo(null);
    if (nextMode === 'scratch' && blueprint.modules.length === 0) {
      setStep('workspace');
    }
  };

  // ==================== EXTERNAL SOURCES HANDLERS ====================

  const handleAddUrlSource = async () => {
    const raw = urlInput.trim();
    if (!raw) return;
    if (!isValidSafeExternalUrl(raw)) {
      setStatusError(isAr ? 'يرجى إدخال رابط صحيح يبدأ بـ http:// أو https://' : 'Please enter a valid http:// or https:// URL.');
      return;
    }
    setStatusError(null);
    setStatusInfo(null);
    setIsAddingUrl(true);
    const localKind = detectSourceKind(raw);
    const ytId = extractYouTubeId(raw);

    try {
      const data = await fetchJson<{
        kind: CourseSourceItem['kind'];
        title: string;
        location: string;
        embedUrl?: string;
        transcriptFound?: boolean;
        content: string;
      }>('/api/courses/extract-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: raw }),
      });

      const newSrc: CourseSourceItem = {
        id: createId('src'),
        kind: data.kind || localKind,
        title: data.title || raw,
        location: data.location || raw,
        content: data.content || '',
        embedUrl: data.embedUrl || (ytId ? `https://www.youtube.com/embed/${ytId}` : undefined),
        status: 'ready',
      };
      setBlueprint((prev) => ({ ...prev, sources: [...prev.sources, newSrc] }));
      setUrlInput('');
      setStatusInfo(
        data.kind === 'youtube'
          ? data.transcriptFound
            ? isAr
              ? `تم استخراج النص الكامل (الترجمة) لفيديو "${newSrc.title}" بنجاح!`
              : `Extracted full captions transcript from "${newSrc.title}"!`
            : isAr
              ? `تمت إضافة فيديو "${newSrc.title}" (لا توجد ترجمة تلقائية — يمكنك لصق النص داخل بطاقته).`
              : `Added "${newSrc.title}" (no auto-captions — paste transcript inline).`
          : isAr
            ? `تم استخراج محتوى "${newSrc.title}".`
            : `Extracted "${newSrc.title}".`
      );
    } catch (err) {
      if (ytId) {
        setBlueprint((prev) => ({
          ...prev,
          sources: [
            ...prev.sources,
            {
              id: createId('src'),
              kind: 'youtube',
              title: `YouTube Video (${ytId})`,
              location: raw,
              embedUrl: `https://www.youtube.com/embed/${ytId}`,
              content: `YouTube Video: ${raw}`,
              status: 'ready',
            },
          ],
        }));
        setUrlInput('');
        setStatusInfo(isAr ? 'تم إرفاق رابط يوتيوب — يمكنك لصق النص أو الشرح لتوليد أعمق.' : 'Attached YouTube link — paste transcript for deeper coverage.');
      } else {
        setStatusError(err instanceof Error ? err.message : 'Could not fetch URL.');
      }
    } finally {
      setIsAddingUrl(false);
    }
  };

  const handleUploadFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setStatusError(null);
    setStatusInfo(null);
    setIsUploadingFile(true);
    const added: CourseSourceItem[] = [];
    const errors: string[] = [];

    for (const file of Array.from(fileList)) {
      const lower = file.name.toLowerCase();
      try {
        if (/\.(txt|md|csv|json|xml|html|htm|rtf|tex|srt|vtt)$/.test(lower)) {
          const text = (await file.text()).slice(0, 14000);
          added.push({
            id: createId('src'),
            kind: 'file',
            title: file.name,
            location: file.name,
            durationOrSize: `${Math.max(1, Math.round(file.size / 1024))} KB`,
            content: text,
            status: 'ready',
          });
        } else if (/\.(docx|pptx|xlsx|odt|odp)$/.test(lower)) {
          const text = await extractOfficeXmlText(file);
          added.push({
            id: createId('src'),
            kind: 'file',
            title: file.name,
            location: file.name,
            durationOrSize: `${Math.max(1, Math.round(file.size / 1024))} KB`,
            content: text || `Uploaded document: ${file.name}`,
            status: 'ready',
          });
        } else if (
          file.type === 'application/pdf' ||
          file.type.startsWith('image/') ||
          file.type.startsWith('audio/') ||
          file.type.startsWith('video/') ||
          /\.(pdf|png|jpg|jpeg|webp|gif|mp3|wav|m4a|ogg|flac|mp4|webm|mov|mkv)$/.test(lower)
        ) {
          const mimeType =
            file.type ||
            (lower.endsWith('.pdf')
              ? 'application/pdf'
              : /\.(mp4|webm|mov|mkv)$/.test(lower)
                ? 'video/mp4'
                : /\.(mp3|wav|m4a|ogg|flac)$/.test(lower)
                  ? 'audio/mpeg'
                  : 'image/png');
          const dataBase64 = await fileToBase64(file);
          const extracted = await fetchJson<{ title: string; kind: CourseSourceItem['kind']; content: string }>(
            '/api/courses/extract-file',
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                fileName: file.name,
                mimeType,
                dataBase64,
                language: blueprint.language,
              }),
            }
          );
          added.push({
            id: createId('src'),
            kind: extracted.kind || detectSourceKind(file.name),
            title: extracted.title || file.name,
            location: file.name,
            durationOrSize: `${Math.max(1, Math.round(file.size / 1024))} KB`,
            content: extracted.content,
            status: 'ready',
          });
        } else {
          const text = (await file.text()).slice(0, 10000);
          added.push({
            id: createId('src'),
            kind: 'file',
            title: file.name,
            location: file.name,
            durationOrSize: `${Math.max(1, Math.round(file.size / 1024))} KB`,
            content: text,
            status: 'ready',
          });
        }
      } catch (err) {
        errors.push(`${file.name}: ${err instanceof Error ? err.message : 'failed'}`);
      }
    }

    if (added.length > 0) {
      setBlueprint((prev) => ({ ...prev, sources: [...prev.sources, ...added] }));
      setStatusInfo(
        isAr
          ? `تم استخراج وإضافة ${added.length} ملف بنجاح.`
          : `Successfully extracted and added ${added.length} file(s).`
      );
    }
    if (errors.length > 0) {
      setStatusError(errors.join(' | '));
    }
    setIsUploadingFile(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleAddTextNote = () => {
    const body = noteContent.trim();
    if (!body) return;
    const title = noteTitle.trim() || (isAr ? `ملاحظات / نص (${blueprint.sources.length + 1})` : `Notes (${blueprint.sources.length + 1})`);
    setBlueprint((prev) => ({
      ...prev,
      sources: [
        ...prev.sources,
        {
          id: createId('src'),
          kind: 'text',
          title,
          location: isAr ? 'نص مُضاف يدوياً' : 'Pasted Text / Transcript',
          content: body.slice(0, 14000),
          status: 'ready',
        },
      ],
    }));
    setNoteTitle('');
    setNoteContent('');
    setStatusInfo(isAr ? `تمت إضافة "${title}".` : `Added "${title}".`);
  };

  // ==================== AI-GENERATED SOURCES HANDLER ====================

  const handleGenerateAiSources = async () => {
    const topicText = topicInput.trim();
    const fieldLabel = customField.trim() || getFieldLabel(blueprint.field, isAr);
    if (!topicText && !customField.trim()) {
      setStatusError(
        isAr
          ? 'اكتب موضوع المقرر المطلوب أو التخصص المخصص أولاً لتوليد مصادر دقيقة عنه.'
          : 'Please enter the exact course topic or custom discipline first.'
      );
      return;
    }

    setStatusError(null);
    setStatusInfo(null);
    setIsGeneratingSources(true);

    try {
      const data = await fetchJson<{
        sources: { title: string; category: string; content: string }[];
      }>('/api/courses/generate-ai-sources', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: topicText,
          level: blueprint.level,
          field: fieldLabel,
          language: blueprint.language,
          methodologyStyle,
          model: selectedAiModel,
          packetCount: aiPacketCount,
        }),
      });

      const newItems: CourseSourceItem[] = (data.sources || []).map((s) => ({
        id: createId('src'),
        kind: 'ai_generated',
        title: s.title,
        location: s.category || (isAr ? 'مصدر مولّد بالذكاء الاصطناعي' : 'AI-Generated Source'),
        content: s.content,
        status: 'ready',
      }));

      if (newItems.length === 0) {
        setStatusError(isAr ? 'لم يتم توليد أي مصادر، حاول مرة أخرى.' : 'No AI sources returned. Please retry.');
        return;
      }

      setBlueprint((prev) => ({
        ...prev,
        title: prev.title.trim() || topicText || fieldLabel,
        sources: [...prev.sources, ...newItems],
      }));
      setStatusInfo(
        isAr
          ? `تم توليد ${newItems.length} مصادر علمية حول "${topicText || fieldLabel}"! يمكنك مراجعتها وتعديلها ثم توليد المقرر الكامل منها.`
          : `Generated ${newItems.length} academic source packets for "${topicText || fieldLabel}"! Edit them or build the course now.`
      );
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : 'Failed to generate AI sources.');
    } finally {
      setIsGeneratingSources(false);
    }
  };

  // ==================== BUILD COURSE FROM SOURCES OR SCRATCH ====================

  const handleBuildCourseFromSources = async () => {
    if (readySources.length === 0) {
      setStatusError(
        mode === 'ai_sources'
          ? isAr
            ? 'ولّد المصادر بالذكاء الاصطناعي أولاً (أو أضف مصادر خارجية) ثم ابنِ المقرر.'
            : 'Generate AI sources first (or upload external sources) before building the course.'
          : isAr
            ? 'أضف مصدراً واحداً على الأقل (ملف، فيديو، يوتيوب، موقع، أو نص) قبل بناء المقرر.'
            : 'Attach at least one readable source before building the course.'
      );
      setStep('workspace');
      return;
    }

    setStatusError(null);
    setStatusInfo(null);
    setIsGeneratingCourse(true);

    try {
      const effectiveField = customField.trim() || getFieldLabel(blueprint.field, isAr);
      const data = await fetchJson<{
        course: Partial<CourseBlueprint>;
        groundedSources?: GroundedSourceCitation[];
      }>('/api/courses/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: topicInput.trim() || blueprint.title.trim(),
          level: blueprint.level,
          field: effectiveField,
          language: blueprint.language,
          instructor: blueprint.instructor,
          methodologyStyle,
          model: selectedAiModel,
          moduleCount,
          lessonsPerModule,
          includeEquations: true,
          includeQuizzes: true,
          includeActivities: true,
          sources: readySources.map((s) => ({
            title: s.title,
            kind: s.kind,
            location: s.location,
            content: s.content,
          })),
        }),
      });

      const c = data.course || {};
      const videoEmbed = blueprint.sources.find((s) => s.embedUrl);
      const modules: CourseModule[] = Array.isArray(c.modules)
        ? c.modules.map((m, mIdx) => ({
            id: createId('mod'),
            weekLabel: m.weekLabel || (isAr ? `الأسبوع ${mIdx + 1}` : `Week ${mIdx + 1}`),
            title: m.title || `${isAr ? 'وحدة' : 'Module'} ${mIdx + 1}`,
            summary: m.summary || '',
            methodologyNote: m.methodologyNote || '',
            caseStudy: m.caseStudy || '',
            objectives: Array.isArray(m.objectives) ? m.objectives : [],
            keyConcepts: Array.isArray(m.keyConcepts) ? m.keyConcepts : [],
            activity: m.activity || '',
            visualFigure: m.visualFigure
              ? { ...m.visualFigure, id: createId('fig'), isRtl: isAr }
              : undefined,
            lessons: Array.isArray(m.lessons)
              ? m.lessons.map((l, lIdx) => ({
                  id: createId('lsn'),
                  title: l.title || `${isAr ? 'درس' : 'Lesson'} ${lIdx + 1}`,
                  bullets: Array.isArray(l.bullets) ? l.bullets : [],
                  example: l.example || '',
                  equation: l.equation || '',
                  keyCitation: l.keyCitation || '',
                  speakerNotes: l.speakerNotes || '',
                  mediaUrl: mIdx === 0 && lIdx === 0 && videoEmbed?.embedUrl ? videoEmbed.embedUrl : undefined,
                  mediaTitle: mIdx === 0 && lIdx === 0 && videoEmbed ? videoEmbed.title : undefined,
                }))
              : [],
            quiz: Array.isArray(m.quiz)
              ? m.quiz.map((q) => ({
                  id: createId('qz'),
                  question: q.question || '',
                  options: Array.isArray(q.options) && q.options.length >= 2 ? q.options.slice(0, 4) : ['A', 'B', 'C', 'D'],
                  correctIndex: Math.min(Math.max(Number(q.correctIndex) || 0, 0), 3),
                  explanation: q.explanation || '',
                }))
              : [],
          }))
        : [];

      const nextBp: CourseBlueprint = {
        ...blueprint,
        id: createId('course'),
        code: c.code || blueprint.code,
        title: c.title || topicInput.trim() || readySources[0]?.title || blueprint.title,
        subtitle: c.subtitle || blueprint.subtitle,
        description: c.description || blueprint.description,
        durationWeeks: Number(c.durationWeeks) || blueprint.durationWeeks,
        objectives: Array.isArray(c.objectives) ? c.objectives : blueprint.objectives,
        methodology: c.methodology || blueprint.methodology,
        keyTerms: Array.isArray(c.keyTerms) ? c.keyTerms : blueprint.keyTerms,
        studyGuide: c.studyGuide || blueprint.studyGuide,
        groundedSources: Array.isArray(data.groundedSources) ? data.groundedSources : blueprint.groundedSources,
        podcastScript: Array.isArray(c.podcastScript) ? c.podcastScript : blueprint.podcastScript,
        grading: Array.isArray(c.grading) && c.grading.length > 0 ? c.grading : blueprint.grading,
        references: Array.isArray(c.references) ? c.references : blueprint.references,
        modules,
        isRtl: isAr,
      };

      setBlueprint(nextBp);
      if (nextBp.podcastScript?.length) setPodcastScript(nextBp.podcastScript);
      if (nextBp.studyGuide?.executiveSummary) setNarrationText(nextBp.studyGuide.executiveSummary);
      setExpandedModId(nextBp.modules[0]?.id ?? null);
      setPreviewIdx(0);
      setStep('builder');
      setStatusInfo(
        isAr
          ? `تم بناء مقرر "${nextBp.title}" بالكامل (${nextBp.modules.length} وحدات) من ${readySources.length} مصدر!`
          : `Built complete course "${nextBp.title}" (${nextBp.modules.length} modules) from ${readySources.length} source(s)!`
      );
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : 'Course generation failed.');
    } finally {
      setIsGeneratingCourse(false);
    }
  };

  const handleQuickParseOffline = () => {
    if (readySources.length === 0) {
      setStatusError(isAr ? 'أضف مصدراً واحداً على الأقل أولاً.' : 'Add at least one readable source first.');
      return;
    }
    const combined = readySources.map((s) => `# ${s.title}\n${s.content}`).join('\n\n').trim();
    const parsed = parseCourseFromRawText(combined, {
      title: topicInput.trim() || blueprint.title.trim() || readySources[0].title,
      level: blueprint.level,
      field: customField.trim() || blueprint.field,
      language: blueprint.language,
      instructor: blueprint.instructor,
      durationWeeks: blueprint.durationWeeks,
      sources: readySources,
    });
    setBlueprint(parsed);
    setExpandedModId(parsed.modules[0]?.id ?? null);
    setPreviewIdx(0);
    setStep('builder');
    setStatusError(null);
    setStatusInfo(isAr ? `تم التحويل الفوري إلى ${parsed.modules.length} وحدات.` : `Parsed into ${parsed.modules.length} modules.`);
  };

  // ==================== SCRATCH BUILDER MUTATORS ====================

  const addModule = () => {
    const num = blueprint.modules.length + 1;
    const mod: CourseModule = {
      id: createId('mod'),
      weekLabel: isAr ? `الأسبوع ${num}` : `Week ${num}`,
      title: isAr ? `الوحدة ${num}: عنوان جديد` : `Module ${num}: New Unit`,
      summary: '',
      objectives: [],
      keyConcepts: [],
      lessons: [
        {
          id: createId('lsn'),
          title: isAr ? 'الدرس الأول' : 'Lesson 1',
          bullets: [isAr ? 'نقطة رئيسية أولى' : 'Key takeaway 1'],
          example: '',
          equation: '',
          keyCitation: '',
          speakerNotes: '',
        },
      ],
      activity: '',
      quiz: [],
    };
    setBlueprint((prev) => ({ ...prev, modules: [...prev.modules, mod] }));
    setExpandedModId(mod.id);
    setStep('builder');
  };

  const updateMod = (modId: string, patch: Partial<CourseModule>) => {
    setBlueprint((prev) => ({
      ...prev,
      modules: prev.modules.map((m) => (m.id === modId ? { ...m, ...patch } : m)),
    }));
  };

  const deleteMod = (modId: string) => {
    setBlueprint((prev) => ({
      ...prev,
      modules: prev.modules.filter((m) => m.id !== modId),
    }));
  };

  const addLesson = (modId: string) => {
    const lesson: CourseLesson = {
      id: createId('lsn'),
      title: isAr ? 'درس جديد' : 'New Lesson',
      bullets: [isAr ? 'فكرة أساسية' : 'Core point'],
      example: '',
      equation: '',
      keyCitation: '',
      speakerNotes: '',
    };
    setBlueprint((prev) => ({
      ...prev,
      modules: prev.modules.map((m) => (m.id === modId ? { ...m, lessons: [...m.lessons, lesson] } : m)),
    }));
  };

  const updateLesson = (modId: string, lsnId: string, patch: Partial<CourseLesson>) => {
    setBlueprint((prev) => ({
      ...prev,
      modules: prev.modules.map((m) =>
        m.id === modId
          ? { ...m, lessons: m.lessons.map((l) => (l.id === lsnId ? { ...l, ...patch } : l)) }
          : m
      ),
    }));
  };

  const addQuiz = (modId: string) => {
    const q: CourseQuizQuestion = {
      id: createId('qz'),
      question: isAr ? 'سؤال تقييمي جديد؟' : 'New assessment question?',
      options: [isAr ? 'خيار 1' : 'Option A', isAr ? 'خيار 2' : 'Option B', isAr ? 'خيار 3' : 'Option C', isAr ? 'خيار 4' : 'Option D'],
      correctIndex: 0,
      explanation: '',
    };
    setBlueprint((prev) => ({
      ...prev,
      modules: prev.modules.map((m) => (m.id === modId ? { ...m, quiz: [...m.quiz, q] } : m)),
    }));
  };

  // ==================== MEDIA LAB HANDLERS ====================

  const handleGenerateFigure = async (mod: CourseModule) => {
    const contextSources =
      readySources.length > 0
        ? readySources.map((s) => ({ title: s.title, kind: s.kind, location: s.location, content: s.content }))
        : [
            {
              title: mod.title,
              kind: 'text',
              location: 'Manual Course Unit',
              content: `${mod.summary}\n${mod.lessons.map((l) => `${l.title}: ${l.bullets.join('; ')}`).join('\n')}`,
            },
          ];

    if (!contextSources[0]?.content?.trim()) {
      setStatusError(isAr ? 'أضف محتوى للوحدة أو مصدراً قبل توليد الشكل.' : 'Add module content or a source first.');
      return;
    }

    setStatusError(null);
    setGeneratingFigureModId(mod.id);
    try {
      const lessonContext = mod.lessons
        .map((l) => `${l.title}: ${l.bullets.join('; ')}`)
        .join('\n');
      const data = await fetchJson<{ figure: Omit<ScientificFigureSpec, 'id'> }>('/api/courses/generate-visual', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: mod.title,
          summary: mod.summary || mod.title,
          lessonContext,
          kind: figureStyle,
          language: blueprint.language,
          model: selectedAiModel,
          sources: contextSources,
        }),
      });
      updateMod(mod.id, {
        visualFigure: { ...data.figure, id: createId('fig'), isRtl: isAr },
      });
      setStatusInfo(isAr ? `تم توليد الشكل العلمي لوحدة "${mod.title}".` : `Generated figure for "${mod.title}".`);
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : 'Figure generation failed.');
    } finally {
      setGeneratingFigureModId(null);
    }
  };

  const handleDraftAudioScript = async (targetMode: 'podcast' | 'narration') => {
    const sourcePayload =
      readySources.length > 0
        ? readySources.map((s) => ({ title: s.title, kind: s.kind, location: s.location, content: s.content }))
        : blueprint.modules.length > 0
          ? blueprint.modules.map((m) => ({
              title: m.title,
              kind: 'text',
              location: 'Manual Course Content',
              content: `${m.summary}\n${m.lessons.map((l) => `${l.title}: ${l.bullets.join('. ')}`).join('\n')}`,
            }))
          : [];

    if (sourcePayload.length === 0) {
      setStatusError(isAr ? 'أضف مصادر أو أنشئ وحدات المقرر أولاً.' : 'Add sources or create course modules first.');
      return;
    }

    setStatusError(null);
    setIsGeneratingScript(true);
    try {
      const summary = blueprint.modules.map((m) => `${m.title}: ${m.summary}`).join('\n');
      const data = await fetchJson<{ script?: PodcastDialogueLine[]; narration?: string }>(
        '/api/courses/generate-podcast-script',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: blueprint.title || topicInput || sourcePayload[0].title,
            summary,
            language: blueprint.language,
            mode: targetMode,
            targetDurationSec: audioDurationSec,
            model: selectedAiModel,
            sources: sourcePayload,
          }),
        }
      );
      if (targetMode === 'narration' && data.narration) {
        setNarrationText(data.narration);
        setStatusInfo(isAr ? 'تم إعداد نص الإلقاء الصوتي بنجاح.' : 'Drafted lecture narration.');
      } else if (Array.isArray(data.script) && data.script.length > 0) {
        setPodcastScript(data.script);
        setStatusInfo(isAr ? 'تم إعداد حوار البودكاست الثنائي بنجاح.' : 'Drafted dual-speaker podcast script.');
      }
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : 'Failed to draft script.');
    } finally {
      setIsGeneratingScript(false);
    }
  };

  const handleSynthesizeAudio = async () => {
    if (audioMode === 'podcast' && podcastScript.length === 0) {
      setStatusError(isAr ? 'اضغط "توليد الحوار" أولاً أو أضف أسطر الحوار.' : 'Draft the podcast script first.');
      return;
    }
    if (audioMode === 'narration' && !narrationText.trim()) {
      setStatusError(isAr ? 'اضغط "توليد النص" أولاً أو اكتب نص الإلقاء.' : 'Draft or enter narration text first.');
      return;
    }
    setStatusError(null);
    setIsGeneratingAudio(true);
    try {
      const payload =
        audioMode === 'podcast'
          ? { mode: 'podcast', language: blueprint.language, script: podcastScript }
          : { mode: 'narration', language: blueprint.language, text: narrationText.trim() };

      const data = await fetchJson<{ audioBase64: string; mimeType: string; modelUsed: string }>(
        '/api/courses/generate-audio',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      );
      const bin = atob(data.audioBase64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const mime = data.mimeType || 'audio/wav';
      const url = URL.createObjectURL(new Blob([bytes], { type: mime }));
      if (audioBlobUrl) URL.revokeObjectURL(audioBlobUrl);
      setAudioBlobUrl(url);
      setAudioDataUrl(`data:${mime};base64,${data.audioBase64}`);
      setStatusInfo(isAr ? 'تم توليد الملف الصوتي (WAV) بنجاح!' : 'Generated WAV audio!');
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : 'Audio synthesis failed.');
    } finally {
      setIsGeneratingAudio(false);
    }
  };

  const handleInsertAudioSlide = () => {
    if (!audioDataUrl) return;
    const theme = builtDeck.theme;
    const audioEl: MediaElement = {
      id: createId('aud'),
      type: 'media',
      mediaKind: 'audio',
      x: 160,
      y: 220,
      width: 640,
      height: 110,
      rotation: 0,
      opacity: 1,
      zIndex: 3,
      src: audioDataUrl,
      title: blueprint.title || (isAr ? 'ملخص صوتي' : 'Audio Overview'),
    };
    const slide: Slide = {
      id: createId('sld'),
      title: isAr ? 'الملخص الصوتي للمقرر' : 'Course Audio Overview',
      layout: 'title_only',
      backgroundColor: theme.background,
      transition: { kind: 'fade', durationMs: 360 },
      notes: podcastScript.map((l) => `${l.name}: ${l.text}`).join('\n'),
      inkStrokes: [],
      elements: [
        {
          id: createId('txt'),
          type: 'text',
          x: 80,
          y: 90,
          width: 800,
          height: 80,
          rotation: 0,
          opacity: 1,
          zIndex: 2,
          text: isAr ? `الملخص الصوتي — ${blueprint.title}` : `Audio Overview — ${blueprint.title}`,
          fontFamily: isAr ? 'Cairo, Tajawal, sans-serif' : theme.headingFont,
          fontSize: 28,
          fontWeight: '700',
          italic: false,
          underline: false,
          color: theme.primaryText,
          backgroundColor: 'transparent',
          align: isAr ? 'right' : 'left',
          textDirection: isAr ? 'rtl' : 'ltr',
          listStyle: 'none',
          lineHeight: 1.2,
        },
        audioEl,
      ],
    };
    onAppendSlides([slide]);
    setStatusInfo(isAr ? 'تمت إضافة شريحة الصوت إلى العرض الحالي.' : 'Inserted audio slide into deck.');
  };

  const handleGenerateMusicTrack = async (targetDurationSec = 45, seedText?: string) => {
    setIsGeneratingMusic(true);
    try {
      const presetObj = STORY_MUSIC_PRESETS.find((p) => p.id === wfMusicPreset) ?? STORY_MUSIC_PRESETS[0];
      const track = await composeProceduralMusicWav({
        presetId: wfMusicPreset,
        durationSec: Math.min(60, Math.max(18, targetDurationSec)),
        seedText: seedText || blueprint.title || topicInput || 'OmniCourse',
      });
      if (musicBlobUrl) URL.revokeObjectURL(musicBlobUrl);
      const label = `${isAr ? presetObj.labelAr : presetObj.labelEn} (WAV)`;
      setMusicBlobUrl(track.url);
      setMusicLabel(label);
      return { url: track.url, label };
    } finally {
      setIsGeneratingMusic(false);
    }
  };

  const handleRenderVideo = async (
    cineticConfig?: CineticFilmConfig,
    videoMode: CineticVideoMode = 'slides',
    creativeStoryboard: CineticCreativeStoryboard | null = null
  ) => {
    if (videoMode === 'slides' && blueprint.modules.length === 0) {
      setStatusError(isAr ? 'ابنِ وحدات المقرر أولاً قبل إنتاج فيديو الشرائح.' : 'Build course modules before rendering slides video.');
      return;
    }
    if (videoMode === 'creative_sources' && !creativeStoryboard) {
      setStatusError(isAr ? 'ولّد الستوري بورد الإبداعي من المصادر أولاً.' : 'Generate a creative storyboard from your sources first.');
      return;
    }
    setStatusError(null);
    setIsRecordingVideo(true);
    setVideoProgress(0);
    try {
      const res =
        videoMode === 'creative_sources' && creativeStoryboard
          ? await generateCreativeSourceVideo({
              storyboard: creativeStoryboard,
              audioDataUrl,
              musicUrl: musicBlobUrl,
              cinetic: cineticConfig,
              isRtl: isAr,
              onProgress: (pct, msg) => {
                setVideoProgress(pct);
                setVideoStatus(msg);
              },
            })
          : await generateCourseVideoOverview({
              slides: builtDeck.slides.slice(0, 24),
              presentation: previewPresentation,
              audioDataUrl,
              musicUrl: musicBlobUrl,
              courseTitle: blueprint.title || topicInput.trim(),
              courseSubtitle: blueprint.subtitle,
              cinetic: cineticConfig,
              isRtl: isAr,
              onProgress: (pct, msg) => {
                setVideoProgress(pct);
                setVideoStatus(msg);
              },
            });
      if (videoUrl) URL.revokeObjectURL(videoUrl);
      setVideoUrl(res.url);
      setVideoMimeType(res.mimeType);
      const fmtLabel = res.extension.toUpperCase();
      const tracksAr =
        res.hasVoice && res.hasMusic ? ' · صوت + موسيقى' : res.hasVoice ? ' · صوت' : res.hasMusic ? ' · موسيقى' : '';
      const tracksEn =
        res.hasVoice && res.hasMusic ? ' · voice + music' : res.hasVoice ? ' · voice' : res.hasMusic ? ' · music' : '';
      setStatusInfo(
        isAr
          ? videoMode === 'creative_sources'
            ? `تم إنتاج الفيلم الإبداعي (${Math.round(res.durationSec)} ثانية${tracksAr}، ${fmtLabel})!`
            : `تم إنتاج فيلم Cinetic (${Math.round(res.durationSec)} ثانية${tracksAr}، ${fmtLabel})!`
          : videoMode === 'creative_sources'
            ? `Rendered Creative Source Film (${Math.round(res.durationSec)}s${tracksEn} ${fmtLabel})!`
            : `Rendered Cinetic Film (${Math.round(res.durationSec)}s${tracksEn} ${fmtLabel})!`
      );
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : 'Video rendering failed.');
    } finally {
      setIsRecordingVideo(false);
    }
  };

  // ==================== 1-CLICK FULL WORKFLOW: TOPIC/SOURCES -> MP4 VIDEO ====================

  const handleRunFullOmniWorkflow = async () => {
    const cleanTopic = topicInput.trim() || blueprint.title.trim();
    const effectiveField = customField.trim() || getFieldLabel(blueprint.field, isAr);

    if (!cleanTopic && readySources.length === 0) {
      setStatusError(
        isAr
          ? 'اكتب موضوع القصة / المقرر أولاً أو أضف مصدراً واحداً لتشغيل الوورك فلو الكامل.'
          : 'Enter a topic/title or attach at least one source first to run the full video workflow.'
      );
      return;
    }

    const labels =
      wfOutputMode === 'creative_film'
        ? isAr
          ? [
              '1. تجهيز المصادر المعرفية',
              '2. كتابة سيناريو القصة والمشاهد',
              '3. تأليف الموسيقى التصويرية المجانية',
              '4. توليد التعليق الصوتي',
              '5. مونتاج وإنتاج الفيديو النهائي MP4',
            ]
          : [
              '1. Prepare knowledge sources',
              '2. Write story storyboard & scenes',
              '3. Compose free WAV soundtrack',
              '4. Synthesize AI voiceover',
              '5. Render final MP4 video',
            ]
        : isAr
          ? [
              '1. تجهيز المصادر المعرفية',
              '2. بناء المقرر والشرائح والوحدات',
              '3. تأليف الموسيقى التصويرية المجانية',
              '4. توليد التعليق / الحوار الصوتي',
              '5. مونتاج وإنتاج فيديو الشرائح MP4',
            ]
          : [
              '1. Prepare knowledge sources',
              '2. Build full course & slides',
              '3. Compose free WAV soundtrack',
              '4. Synthesize audio overview',
              '5. Render course MP4 video',
            ];

    const setWfStep = (idx: number, patch: Partial<OmniWorkflowStepState>) => {
      setWorkflowSteps((prev) => prev.map((st, i) => (i === idx ? { ...st, ...patch } : st)));
    };

    cancelWorkflowRef.current = false;
    setStatusError(null);
    setStatusInfo(null);
    setIsRunningWorkflow(true);
    setWorkflowSteps(labels.map((label, i) => ({ label, status: i === 0 ? 'active' : 'pending' })));

    try {
      // Stage 1: Ensure rich sources (auto-generate via AI if none uploaded yet)
      let activeSources = [...readySources];
      if (activeSources.length === 0 && cleanTopic) {
        setIsGeneratingSources(true);
        try {
          const data = await fetchJson<{
            sources: { title: string; category: string; content: string }[];
          }>('/api/courses/generate-ai-sources', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              topic: cleanTopic,
              level: blueprint.level,
              field: effectiveField,
              language: blueprint.language,
              methodologyStyle,
              model: selectedAiModel,
              packetCount: Math.max(2, Math.min(4, aiPacketCount)),
            }),
          });
          const generated: CourseSourceItem[] = (data.sources || []).map((s) => ({
            id: createId('src'),
            kind: 'ai_generated',
            title: s.title,
            location: s.category || (isAr ? 'مصدر مولّد بالذكاء الاصطناعي' : 'AI-Generated Source'),
            content: s.content,
            status: 'ready',
          }));
          if (generated.length > 0) {
            activeSources = generated;
            setBlueprint((prev) => ({
              ...prev,
              title: prev.title.trim() || cleanTopic,
              sources: [...prev.sources, ...generated],
            }));
          }
          setWfStep(0, {
            status: 'done',
            detail: isAr ? `${activeSources.length} مصادر` : `${activeSources.length} sources`,
          });
        } catch {
          // Continue gracefully with topic-only brief if source generation is busy
          setWfStep(0, {
            status: 'done',
            detail: isAr ? 'الموضوع المباشر' : 'Topic brief',
          });
        } finally {
          setIsGeneratingSources(false);
        }
      } else {
        setWfStep(0, {
          status: 'done',
          detail: isAr ? `${activeSources.length} مصدر جاهز` : `${activeSources.length} ready`,
        });
      }

      if (cancelWorkflowRef.current) return;

      const sourcePayload = activeSources.map((s) => ({
        title: s.title,
        kind: s.kind,
        location: s.location,
        content: s.content,
      }));
      const effectiveTitle = cleanTopic || activeSources[0]?.title || (isAr ? 'قصة تعليمية' : 'OmniCourse Story');

      // Stage 2: Build either Creative Storyboard OR Full Curriculum Blueprint
      setWfStep(1, { status: 'active' });
      let builtStoryboard: CineticCreativeStoryboard | null = null;
      let builtCourseBp: CourseBlueprint | null = null;
      let builtSlidesForVideo: Slide[] = builtDeck.slides;
      let builtThemeForVideo: ThemeSpec = builtDeck.theme;
      let scriptForVoice = '';

      if (wfOutputMode === 'creative_film') {
        const sbResp = await fetch('/api/courses/generate-creative-video-script', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: effectiveTitle,
            language: blueprint.language,
            pace: 'crisp',
            sceneCount: wfSceneCount,
            targetDurationSec: 0,
            styleNote: '',
            explainerChannel: wfChannel,
            aspectRatio: wfAspect,
            model: selectedAiModel === 'auto' ? undefined : selectedAiModel,
            sources: sourcePayload,
          }),
        });
        const sbData = await sbResp.json().catch(() => ({}));
        if (!sbResp.ok || !Array.isArray(sbData.scenes) || sbData.scenes.length === 0) {
          throw new Error(sbData.error || `Storyboard generation failed (HTTP ${sbResp.status})`);
        }
        builtStoryboard = {
          filmTitle: String(sbData.filmTitle || effectiveTitle),
          filmSubtitle: String(sbData.filmSubtitle || ''),
          scenes: sbData.scenes as CineticCreativeScene[],
          sourceCountUsed: Number(sbData.sourceCountUsed) || sourcePayload.length,
          modelUsed: typeof sbData.modelUsed === 'string' ? sbData.modelUsed : undefined,
        };
        setBlueprint((prev) => ({
          ...prev,
          title: prev.title.trim() || builtStoryboard!.filmTitle,
          subtitle: prev.subtitle.trim() || builtStoryboard!.filmSubtitle,
        }));
        scriptForVoice = buildCreativeStoryboardNarration(builtStoryboard);
        setNarrationText(scriptForVoice);
        setWfStep(1, {
          status: 'done',
          detail: isAr ? `${builtStoryboard.scenes.length} مشاهد` : `${builtStoryboard.scenes.length} scenes`,
        });
      } else {
        setIsGeneratingCourse(true);
        try {
          const data = await fetchJson<{
            course: Partial<CourseBlueprint>;
            groundedSources?: GroundedSourceCitation[];
          }>('/api/courses/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              topic: effectiveTitle,
              level: blueprint.level,
              field: effectiveField,
              language: blueprint.language,
              instructor: blueprint.instructor,
              methodologyStyle,
              model: selectedAiModel,
              moduleCount,
              lessonsPerModule,
              includeEquations: true,
              includeQuizzes: true,
              includeActivities: true,
              sources: sourcePayload.length > 0
                ? sourcePayload
                : [{ title: effectiveTitle, kind: 'text', location: 'Topic Brief', content: effectiveTitle }],
            }),
          });
          const c = data.course || {};
          const modules: CourseModule[] = Array.isArray(c.modules)
            ? c.modules.map((m, mIdx) => ({
                id: createId('mod'),
                weekLabel: m.weekLabel || (isAr ? `الأسبوع ${mIdx + 1}` : `Week ${mIdx + 1}`),
                title: m.title || `${isAr ? 'وحدة' : 'Module'} ${mIdx + 1}`,
                summary: m.summary || '',
                methodologyNote: m.methodologyNote || '',
                caseStudy: m.caseStudy || '',
                objectives: Array.isArray(m.objectives) ? m.objectives : [],
                keyConcepts: Array.isArray(m.keyConcepts) ? m.keyConcepts : [],
                activity: m.activity || '',
                visualFigure: m.visualFigure
                  ? { ...m.visualFigure, id: createId('fig'), isRtl: isAr }
                  : undefined,
                lessons: Array.isArray(m.lessons)
                  ? m.lessons.map((l, lIdx) => ({
                      id: createId('lsn'),
                      title: l.title || `${isAr ? 'درس' : 'Lesson'} ${lIdx + 1}`,
                      bullets: Array.isArray(l.bullets) ? l.bullets : [],
                      example: l.example || '',
                      equation: l.equation || '',
                      keyCitation: l.keyCitation || '',
                      speakerNotes: l.speakerNotes || '',
                    }))
                  : [],
                quiz: Array.isArray(m.quiz)
                  ? m.quiz.map((q) => ({
                      id: createId('qz'),
                      question: q.question || '',
                      options: Array.isArray(q.options) && q.options.length >= 2 ? q.options.slice(0, 4) : ['A', 'B', 'C', 'D'],
                      correctIndex: Math.min(Math.max(Number(q.correctIndex) || 0, 0), 3),
                      explanation: q.explanation || '',
                    }))
                  : [],
              }))
            : [];

          builtCourseBp = {
            ...blueprint,
            id: createId('course'),
            code: c.code || blueprint.code,
            title: c.title || effectiveTitle,
            subtitle: c.subtitle || blueprint.subtitle,
            description: c.description || blueprint.description,
            durationWeeks: Number(c.durationWeeks) || blueprint.durationWeeks,
            objectives: Array.isArray(c.objectives) ? c.objectives : blueprint.objectives,
            methodology: c.methodology || blueprint.methodology,
            keyTerms: Array.isArray(c.keyTerms) ? c.keyTerms : blueprint.keyTerms,
            studyGuide: c.studyGuide || blueprint.studyGuide,
            groundedSources: Array.isArray(data.groundedSources) ? data.groundedSources : blueprint.groundedSources,
            podcastScript: Array.isArray(c.podcastScript) ? c.podcastScript : blueprint.podcastScript,
            grading: Array.isArray(c.grading) && c.grading.length > 0 ? c.grading : blueprint.grading,
            references: Array.isArray(c.references) ? c.references : blueprint.references,
            sources: activeSources,
            modules,
            isRtl: isAr,
          };
          setBlueprint(builtCourseBp);
          if (builtCourseBp.podcastScript?.length) setPodcastScript(builtCourseBp.podcastScript);
          setExpandedModId(builtCourseBp.modules[0]?.id ?? null);
          const built = buildCourseSlides(builtCourseBp, {
            includeOverview: true,
            includeMethodology: true,
            includeSyllabusTable: true,
            includeGradingChart: true,
            includeGlossary: true,
            includeFigures: true,
            includeActivities: true,
            includeQuizzes: true,
            includeEquations: true,
            includeEmbeddedMedia: true,
            includeStudyGuide: true,
            includeReferences: true,
            canvasWidth: presentation.dimensions.width || 960,
            canvasHeight: presentation.dimensions.height || 540,
          });
          builtSlidesForVideo = built.slides.slice(0, 24);
          builtThemeForVideo = built.theme;
          scriptForVoice = buildCourseFallbackNarration(builtCourseBp);
          setNarrationText(scriptForVoice);
          setWfStep(1, {
            status: 'done',
            detail: isAr
              ? `${builtCourseBp.modules.length} وحدات · ${builtSlidesForVideo.length} شريحة`
              : `${builtCourseBp.modules.length} mods · ${builtSlidesForVideo.length} slides`,
          });
        } finally {
          setIsGeneratingCourse(false);
        }
      }

      if (cancelWorkflowRef.current) return;

      // Stage 3: Compose Free WAV Soundtrack
      setWfStep(2, { status: 'active' });
      let freshMusicUrl: string | null = musicBlobUrl;
      try {
        const music = await handleGenerateMusicTrack(
          wfOutputMode === 'creative_film' ? Math.max(24, wfSceneCount * 6) : Math.max(30, builtSlidesForVideo.length * 4),
          effectiveTitle
        );
        freshMusicUrl = music.url;
        setWfStep(2, { status: 'done', detail: 'WAV' });
      } catch (mErr) {
        setWfStep(2, {
          status: 'error',
          detail: mErr instanceof Error ? mErr.message.slice(0, 42) : 'Music failed',
        });
      }

      if (cancelWorkflowRef.current) return;

      // Stage 4: Synthesize Free Voiceover / Dialogue (with automatic Edge Neural fallback on server)
      setWfStep(3, { status: 'active' });
      let freshAudioDataUrl: string | null = audioDataUrl;
      setIsGeneratingAudio(true);
      try {
        const usePodcast =
          wfOutputMode === 'course_slides' &&
          audioMode === 'podcast' &&
          Boolean(builtCourseBp?.podcastScript && builtCourseBp.podcastScript.length > 0);
        const payload = usePodcast
          ? {
              mode: 'podcast',
              language: blueprint.language,
              voiceModel: wfVoiceModel === 'auto' ? undefined : wfVoiceModel,
              script: builtCourseBp!.podcastScript,
            }
          : {
              mode: 'narration',
              language: blueprint.language,
              voiceModel: wfVoiceModel === 'auto' ? undefined : wfVoiceModel,
              text: scriptForVoice || effectiveTitle,
            };

        const aData = await fetchJson<{ audioBase64: string; mimeType: string; modelUsed?: string }>(
          '/api/courses/generate-audio',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          }
        );
        if (!aData?.audioBase64) throw new Error('Empty audio response');
        const bin = atob(aData.audioBase64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        const mime = aData.mimeType || 'audio/wav';
        const url = URL.createObjectURL(new Blob([bytes], { type: mime }));
        if (audioBlobUrl) URL.revokeObjectURL(audioBlobUrl);
        setAudioBlobUrl(url);
        freshAudioDataUrl = `data:${mime};base64,${aData.audioBase64}`;
        setAudioDataUrl(freshAudioDataUrl);
        setWfStep(3, {
          status: 'done',
          detail: mime.includes('mpeg') ? 'MP3' : 'WAV',
        });
      } catch (vErr) {
        setWfStep(3, {
          status: 'error',
          detail: vErr instanceof Error ? vErr.message.slice(0, 48) : 'TTS failed',
        });
      } finally {
        setIsGeneratingAudio(false);
      }

      if (cancelWorkflowRef.current) return;

      // Stage 5: Render Final MP4 Video with deterministically muxed Voice + Music
      setWfStep(4, { status: 'active' });
      setIsRecordingVideo(true);
      setVideoProgress(0);
      try {
        const cfg: CineticFilmConfig = {
          ...DEFAULT_CINETIC_CONFIG,
          explainerChannel: wfChannel,
          explainerAspect: wfAspect,
          includeAmbientScore: true,
          outputFormat: 'mp4',
        };
        const res =
          wfOutputMode === 'creative_film' && builtStoryboard
            ? await generateCreativeSourceVideo({
                storyboard: builtStoryboard,
                audioDataUrl: freshAudioDataUrl,
                musicUrl: freshMusicUrl,
                cinetic: cfg,
                isRtl: isAr,
                onProgress: (pct, msg) => {
                  setVideoProgress(pct);
                  setVideoStatus(msg);
                  setWfStep(4, { detail: `${pct}%` });
                },
              })
            : await generateCourseVideoOverview({
                slides: builtSlidesForVideo,
                presentation: {
                  ...presentation,
                  title: builtCourseBp?.title || effectiveTitle,
                  theme: builtThemeForVideo,
                  slides: builtSlidesForVideo,
                },
                audioDataUrl: freshAudioDataUrl,
                musicUrl: freshMusicUrl,
                courseTitle: builtCourseBp?.title || effectiveTitle,
                courseSubtitle: builtCourseBp?.subtitle || blueprint.subtitle,
                cinetic: cfg,
                isRtl: isAr,
                onProgress: (pct, msg) => {
                  setVideoProgress(pct);
                  setVideoStatus(msg);
                  setWfStep(4, { detail: `${pct}%` });
                },
              });

        if (videoUrl) URL.revokeObjectURL(videoUrl);
        setVideoUrl(res.url);
        setVideoMimeType(res.mimeType);
        const tracksAr =
          res.hasVoice && res.hasMusic
            ? 'صوت + موسيقى'
            : res.hasVoice
              ? 'صوت فقط'
              : res.hasMusic
                ? 'موسيقى فقط'
                : 'بدون صوت';
        const tracksEn =
          res.hasVoice && res.hasMusic
            ? 'voice + music'
            : res.hasVoice
              ? 'voice only'
              : res.hasMusic
                ? 'music only'
                : 'silent';
        setWfStep(4, {
          status: 'done',
          detail: `${Math.round(res.durationSec)}s ${res.extension.toUpperCase()} (${isAr ? tracksAr : tracksEn})`,
        });
        setStep('media');
        setStatusInfo(
          isAr
            ? `اكتمل الوورك فلو بنجاح! الفيديو ${res.extension.toUpperCase()} (${Math.round(res.durationSec)} ث · ${tracksAr}) جاهز للمعاينة والتنزيل بالأسفل.`
            : `OmniCourse workflow complete! ${res.extension.toUpperCase()} (${Math.round(res.durationSec)}s · ${tracksEn}) ready below.`
        );
      } finally {
        setIsRecordingVideo(false);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Workflow failed.';
      setWorkflowSteps((prev) => {
        const activeIdx = prev.findIndex((s) => s.status === 'active');
        if (activeIdx < 0) return prev;
        return prev.map((s, i) => (i === activeIdx ? { ...s, status: 'error', detail: msg.slice(0, 48) } : s));
      });
      setStatusError(msg);
    } finally {
      setIsRunningWorkflow(false);
    }
  };

  // ==================== PRIMARY CTA ====================

  const handlePrimaryInsert = () => {
    if (blueprint.modules.length === 0) {
      if (readySources.length > 0) {
        void handleBuildCourseFromSources();
      } else {
        setStatusError(
          isAr
            ? 'لا توجد شرائح بعد — أضف مصادر خارجية، أو ولّد مصادر بالذكاء الاصطناعي، أو أنشئ وحدة من الصفر.'
            : 'No modules yet — add external sources, generate AI sources, or create a module from scratch.'
        );
        setStep('workspace');
      }
      return;
    }
    onReplaceDeck(builtDeck.slides, blueprint.title || topicInput.trim() || (isAr ? 'مقرر جديد' : 'Custom Course'), builtDeck.theme);
    onClose();
  };

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-3 sm:p-5"
    >
      <div className="w-full max-w-6xl h-[92vh] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-[#0b57d0] text-white flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 truncate">
                {isAr ? 'استوديو المقررات الشامل الجديد' : 'OmniCourse Studio'}
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                {isAr
                  ? 'مصادر خارجية (ملفات، فيديو، يوتيوب، مواقع) · مصادر بالذكاء الاصطناعي · أو من الصفر'
                  : 'External sources (files, video, YouTube, web) · AI-generated sources · or from scratch'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-full text-[11px] font-bold">
              {([['ar', 'العربية'], ['en', 'EN'], ['fr', 'FR']] as [CourseLanguage, string][]).map(([lang, label]) => (
                <button
                  key={lang}
                  onClick={() => handleSelectLanguage(lang)}
                  className={`px-2.5 py-1 rounded-full transition-colors ${
                    blueprint.language === lang
                      ? 'bg-white dark:bg-slate-900 text-[#0b57d0] shadow-sm'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-slate-200/70 dark:hover:bg-slate-800 text-slate-500"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 4-Step Nav */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-2.5 border-b border-slate-200 dark:border-slate-800 shrink-0 bg-white dark:bg-slate-900">
          <div className="flex flex-wrap gap-1.5">
            {([
              ['workspace', isAr ? '1. المسار والمصادر' : '1. Mode & Sources', BookOpen],
              ['builder', isAr ? `2. الوحدات والدروس (${blueprint.modules.length})` : `2. Curriculum (${blueprint.modules.length})`, Layers],
              ['media', isAr ? '3. صور • صوت • فيديو' : '3. Visuals, Audio & Video', Film],
              ['preview', isAr ? `4. المعاينة (${blueprint.modules.length > 0 ? builtDeck.slides.length : 0})` : `4. Preview (${blueprint.modules.length > 0 ? builtDeck.slides.length : 0})`, ImageIcon],
            ] as const).map(([id, label, Icon]) => {
              const active = step === id;
              return (
                <button
                  key={id}
                  onClick={() => setStep(id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[#0b57d0] text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
          <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
            {isAr ? `${readySources.length} مصدر جاهز` : `${readySources.length} source(s) ready`}
          </div>
        </div>

        {/* Status Messages */}
        {(statusError || statusInfo) && (
          <div className="px-5 pt-3 shrink-0 space-y-2">
            {statusError && (
              <div className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-xs text-rose-700 dark:text-rose-300">
                <div className="flex items-center gap-2 min-w-0">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{statusError}</span>
                </div>
                <button onClick={() => setStatusError(null)} className="shrink-0 opacity-70 hover:opacity-100"><X className="w-3.5 h-3.5" /></button>
              </div>
            )}
            {statusInfo && (
              <div className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-xs text-emerald-700 dark:text-emerald-300">
                <div className="flex items-center gap-2 min-w-0">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{statusInfo}</span>
                </div>
                <button onClick={() => setStatusInfo(null)} className="shrink-0 opacity-70 hover:opacity-100"><X className="w-3.5 h-3.5" /></button>
              </div>
            )}
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {/* STEP 1: MODE & SOURCES WORKSPACE */}
          {step === 'workspace' && (
            <div className="space-y-5">
              {/* 3 Explicit Creation Modes */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {([
                  {
                    id: 'external' as StudioMode,
                    icon: Upload,
                    title: isAr ? 'من مصادر خارجية' : 'From External Sources',
                    desc: isAr
                      ? 'ملفات كل الأنواع (PDF، Office، صور، صوت، فيديو)، روابط يوتيوب/فيديو، مواقع، أو نصوص.'
                      : 'Upload PDFs, Office docs, images, audio, video, YouTube, websites, or pasted notes.',
                  },
                  {
                    id: 'ai_sources' as StudioMode,
                    icon: Wand2,
                    title: isAr ? 'مصادر مولّدة بالذكاء الاصطناعي' : 'From AI-Generated Sources',
                    desc: isAr
                      ? 'اكتب موضوعك واختر المستوى والتخصص ليولّد لك مصادر علمية قابلة للتعديل ثم يبني المقرر.'
                      : 'Enter your topic & level to synthesize editable AI source packets, then build your course.',
                  },
                  {
                    id: 'scratch' as StudioMode,
                    icon: FilePlus2,
                    title: isAr ? 'من الصفر يدوياً' : 'Start from Scratch',
                    desc: isAr
                      ? 'صفحة بيضاء نظيفة بدون أي موضوع جاهز: ابنِ العنوان والوحدات والدروس والاختبارات بنفسك.'
                      : 'Pure blank canvas with zero preset topic — author modules, lessons & quizzes directly.',
                  },
                ]).map((card) => {
                  const active = mode === card.id;
                  const CardIcon = card.icon;
                  return (
                    <button
                      key={card.id}
                      onClick={() => handleSwitchMode(card.id)}
                      className={`p-4 rounded-2xl border text-start transition-all ${
                        active
                          ? 'border-[#0b57d0] bg-blue-50/70 dark:bg-sky-950/35 ring-1 ring-[#0b57d0]'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2.5 ${active ? 'bg-[#0b57d0] text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}`}>
                        <CardIcon className="w-4 h-4" />
                      </div>
                      <div className="text-sm font-bold text-slate-900 dark:text-slate-100">{card.title}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">{card.desc}</div>
                    </button>
                  );
                })}
              </div>

              {/* Shared Academic Settings Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800">
                <div className="lg:col-span-2">
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    {isAr ? 'موضوع / عنوان المقرر (اختياري مع المصادر الخارجية، مطلوب لتوليد مصادر AI)' : 'Course Topic / Title'}
                  </label>
                  <input
                    value={topicInput}
                    onChange={(e) => {
                      setTopicInput(e.target.value);
                      if (mode === 'scratch') {
                        setBlueprint((p) => ({ ...p, title: e.target.value }));
                      }
                    }}
                    placeholder={isAr ? 'اكتب موضوع مقررك هنا (لا يوجد موضوع افتراضي)…' : 'Enter your exact course topic here…'}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">{isAr ? 'المستوى' : 'Academic Level'}</label>
                  <select
                    value={blueprint.level}
                    onChange={(e) => handleSelectLevel(e.target.value as AcademicLevel)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
                  >
                    {COURSE_LEVELS.map((lv) => (
                      <option key={lv.id} value={lv.id}>{isAr ? lv.labelAr : lv.labelEn}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">{isAr ? 'التخصص' : 'Discipline'}</label>
                  <select
                    value={blueprint.field}
                    onChange={(e) => setBlueprint((p) => ({ ...p, field: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
                  >
                    {COURSE_FIELDS.map((f) => (
                      <option key={f.id} value={f.id}>{isAr ? f.labelAr : f.labelEn}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">{isAr ? 'تخصص مخصص (اختياري)' : 'Custom Field'}</label>
                  <input
                    value={customField}
                    onChange={(e) => setCustomField(e.target.value)}
                    placeholder={isAr ? 'مثال: المحاسبة الإدارية' : 'e.g. Biomedical AI'}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">{isAr ? 'المنهجية العلمية' : 'Methodology'}</label>
                  <select
                    value={methodologyStyle}
                    onChange={(e) => setMethodologyStyle(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
                  >
                    {METHODOLOGY_LIST.map((m) => (
                      <option key={m.id} value={m.id}>{isAr ? m.ar : m.en}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">{isAr ? 'نموذج الذكاء المجاني' : 'Free AI Model'}</label>
                  <select
                    value={selectedAiModel}
                    onChange={(e) => setSelectedAiModel(e.target.value as CourseAiModelId)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
                  >
                    {FREE_AI_MODEL_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {isAr ? opt.labelAr : opt.labelEn}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">{isAr ? 'تصميم الشرائح' : 'Visual Theme'}</label>
                  <select
                    value={blueprint.themeId}
                    onChange={(e) => setBlueprint((p) => ({ ...p, themeId: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
                  >
                    {THEMES.map((t) => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>
                <div className="flex gap-2">
                  <div className="flex-1">
                    <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">{isAr ? 'الوحدات' : 'Modules'}</label>
                    <select value={moduleCount} onChange={(e) => setModuleCount(Number(e.target.value))} className="w-full px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs">
                      {[2, 3, 4, 5, 6, 8].map((n) => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </div>
                  <div className="flex-1">
                    <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">{isAr ? 'دروس/وحدة' : 'Lessons'}</label>
                    <select value={lessonsPerModule} onChange={(e) => setLessonsPerModule(Number(e.target.value))} className="w-full px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs">
                      {[1, 2, 3].map((n) => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              {/* 1-Click End-to-End Story/Course -> MP4 Video Workflow */}
              <div className="p-4 rounded-2xl border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/50 dark:bg-emerald-950/20 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-emerald-900 dark:text-emerald-200">
                    <Film className="w-4 h-4 shrink-0" />
                    <span>{isAr ? 'وورك فلو كامل: من البداية إلى الفيديو MP4' : '1-Click Workflow: Idea / Sources → MP4 Video'}</span>
                  </div>
                  <div className="flex gap-1 bg-white dark:bg-slate-900 p-1 rounded-full border border-emerald-200/80 dark:border-emerald-900 text-[11px] font-bold">
                    <button
                      type="button"
                      onClick={() => setWfOutputMode('creative_film')}
                      className={`px-3 py-1 rounded-full transition-colors ${
                        wfOutputMode === 'creative_film'
                          ? 'bg-emerald-600 text-white'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {isAr ? 'قصة / فيلم إبداعي' : 'Story Film'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setWfOutputMode('course_slides')}
                      className={`px-3 py-1 rounded-full transition-colors ${
                        wfOutputMode === 'course_slides'
                          ? 'bg-emerald-600 text-white'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {isAr ? 'مقرر كامل + فيديو' : 'Full Course + Video'}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                  <div>
                    <label className="block text-[10.5px] font-semibold text-emerald-900/80 dark:text-emerald-200/80 mb-1">
                      {isAr ? 'ستايل الإخراج البصري' : 'Visual Style'}
                    </label>
                    <select
                      value={wfChannel}
                      onChange={(e) => setWfChannel(e.target.value as ExplainerChannelId)}
                      className="w-full px-2.5 py-2 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-white dark:bg-slate-900 text-xs"
                    >
                      {EXPLAINER_CHANNEL_STYLES.map((ch) => (
                        <option key={ch.id} value={ch.id}>
                          {isAr ? ch.labelAr : ch.labelEn}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10.5px] font-semibold text-emerald-900/80 dark:text-emerald-200/80 mb-1">
                      {isAr ? 'الأبعاد' : 'Aspect Ratio'}
                    </label>
                    <select
                      value={wfAspect}
                      onChange={(e) => setWfAspect(e.target.value as ExplainerAspectRatio)}
                      className="w-full px-2.5 py-2 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-white dark:bg-slate-900 text-xs"
                    >
                      {EXPLAINER_ASPECT_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {isAr ? opt.labelAr : opt.labelEn}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10.5px] font-semibold text-emerald-900/80 dark:text-emerald-200/80 mb-1">
                      {isAr ? 'عدد المشاهد' : 'Scenes'}
                    </label>
                    <select
                      value={wfSceneCount}
                      onChange={(e) => setWfSceneCount(Number(e.target.value))}
                      className="w-full px-2.5 py-2 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-white dark:bg-slate-900 text-xs"
                    >
                      {[6, 8, 10, 12].map((n) => (
                        <option key={n} value={n}>
                          {isAr ? `${n} مشاهد` : `${n} scenes`}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10.5px] font-semibold text-emerald-900/80 dark:text-emerald-200/80 mb-1">
                      {isAr ? 'الموسيقى المجانية' : 'Free Soundtrack'}
                    </label>
                    <select
                      value={wfMusicPreset}
                      onChange={(e) => setWfMusicPreset(e.target.value as StoryMusicPresetId)}
                      className="w-full px-2.5 py-2 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-white dark:bg-slate-900 text-xs"
                    >
                      {STORY_MUSIC_PRESETS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {isAr ? p.labelAr : p.labelEn}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10.5px] font-semibold text-emerald-900/80 dark:text-emerald-200/80 mb-1">
                      {isAr ? 'نموذج الصوت المجاني' : 'Free Voice Model'}
                    </label>
                    <select
                      value={wfVoiceModel}
                      onChange={(e) => setWfVoiceModel(e.target.value)}
                      className="w-full px-2.5 py-2 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-white dark:bg-slate-900 text-xs"
                    >
                      {OMNI_VOICE_MODEL_OPTIONS.map((vm) => (
                        <option key={vm.id} value={vm.id}>
                          {isAr ? vm.ar : vm.en}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={isRunningWorkflow || isGeneratingCourse || isRecordingVideo}
                    onClick={() => void handleRunFullOmniWorkflow()}
                    className="flex-1 h-10 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    {isRunningWorkflow ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                        <span>{isAr ? 'جارٍ تشغيل الوورك فلو الكامل وإنتاج الفيديو…' : 'Running full workflow to MP4…'}</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 shrink-0" />
                        <span>
                          {isAr
                            ? 'تشغيل الوورك فلو الكامل: المصادر → السيناريو → الصوت والموسيقى → الفيديو MP4'
                            : 'Run Full Workflow: Sources → Script → Voice & Music → MP4 Video'}
                        </span>
                      </>
                    )}
                  </button>
                  {isRunningWorkflow && (
                    <button
                      type="button"
                      onClick={() => {
                        cancelWorkflowRef.current = true;
                      }}
                      className="h-10 px-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs font-bold text-rose-700 dark:text-rose-300 shrink-0"
                    >
                      {isAr ? 'إيقاف' : 'Stop'}
                    </button>
                  )}
                </div>

                {workflowSteps.length > 0 && (
                  <div className="p-3 rounded-xl border border-emerald-200/80 dark:border-emerald-900 bg-white/90 dark:bg-slate-900/70 space-y-1.5">
                    {workflowSteps.map((ws, idx) => (
                      <div key={idx} className="flex items-center justify-between gap-2 text-[11px]">
                        <div className="flex items-center gap-2 min-w-0">
                          {ws.status === 'active' ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0b57d0] shrink-0" />
                          ) : ws.status === 'done' ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          ) : ws.status === 'error' ? (
                            <AlertCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                          ) : (
                            <span className="w-3.5 h-3.5 rounded-full border border-slate-300 dark:border-slate-600 shrink-0 inline-block" />
                          )}
                          <span
                            className={`truncate ${
                              ws.status === 'active'
                                ? 'font-bold text-slate-900 dark:text-white'
                                : ws.status === 'done'
                                  ? 'text-emerald-700 dark:text-emerald-300 font-medium'
                                  : ws.status === 'error'
                                    ? 'text-rose-600 dark:text-rose-400 font-medium'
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
              </div>

              {/* Mode-Specific Panel + Sources List */}
              {mode === 'scratch' ? (
                <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">{isAr ? 'عنوان المقرر' : 'Course Title'}</label>
                      <input
                        value={blueprint.title}
                        onChange={(e) => setBlueprint((p) => ({ ...p, title: e.target.value }))}
                        placeholder={isAr ? 'أدخل عنوان مقررك' : 'Enter course title'}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">{isAr ? 'رمز المقرر' : 'Course Code'}</label>
                      <input
                        value={blueprint.code}
                        onChange={(e) => setBlueprint((p) => ({ ...p, code: e.target.value }))}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">{isAr ? 'المحاضر / الجهة' : 'Instructor'}</label>
                      <input
                        value={blueprint.instructor}
                        onChange={(e) => setBlueprint((p) => ({ ...p, instructor: e.target.value }))}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                      />
                    </div>
                  </div>
                  <textarea
                    value={blueprint.description}
                    onChange={(e) => setBlueprint((p) => ({ ...p, description: e.target.value }))}
                    rows={3}
                    placeholder={isAr ? 'وصف موجز للمقرر ومخرجات التعلم المتوقعة…' : 'Short course overview and expected outcomes…'}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                  />
                  <button
                    onClick={addModule}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0b57d0] hover:bg-[#0842a0] text-white text-xs font-bold"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{isAr ? 'إضافة أول وحدة والبدء بالبناء اليدوي' : 'Add Module & Open Manual Builder'}</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  {/* Left: Add External or AI Sources */}
                  <div className="lg:col-span-6 space-y-4">
                    {mode === 'ai_sources' && (
                      <div className="p-4 rounded-2xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50/50 dark:bg-emerald-950/25 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 text-sm font-bold text-emerald-900 dark:text-emerald-200">
                            <Wand2 className="w-4 h-4" />
                            <span>{isAr ? 'توليد مصادر علمية بالذكاء الاصطناعي' : 'Generate AI Academic Source Packets'}</span>
                          </div>
                          <select
                            value={aiPacketCount}
                            onChange={(e) => setAiPacketCount(Number(e.target.value))}
                            className="px-2 py-1 rounded-lg border border-emerald-200 dark:border-emerald-800 bg-white dark:bg-slate-900 text-xs"
                          >
                            {[2, 3, 4, 5, 6].map((n) => (
                              <option key={n} value={n}>{isAr ? `${n} مصادر` : `${n} packets`}</option>
                            ))}
                          </select>
                        </div>
                        <p className="text-[11px] text-emerald-800/80 dark:text-emerald-300/80">
                          {isAr
                            ? 'يولّد حِزماً معرفية متخصصة حول الموضوع والتخصص الذي اخترته أعلاه فقط لتعديلها ودمجها قبل بناء المقرر.'
                            : 'Generates structured, editable source documents focused strictly on your topic and discipline above.'}
                        </p>
                        <button
                          onClick={() => void handleGenerateAiSources()}
                          disabled={isGeneratingSources}
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-bold"
                        >
                          {isGeneratingSources ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                          <span>
                            {isGeneratingSources
                              ? isAr ? 'جارٍ توليد المصادر…' : 'Generating Sources…'
                              : isAr ? 'توليد المصادر الآن بالذكاء الاصطناعي' : 'Generate AI Source Packets'}
                          </span>
                        </button>
                      </div>
                    )}

                    {/* Upload ANY file */}
                    <div className="p-4 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/30 text-center space-y-2">
                      <Upload className="w-6 h-6 mx-auto text-[#0b57d0]" />
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                        {isAr ? 'رفع ملفات من كل الأنواع' : 'Upload Files of All Types'}
                      </div>
                      <p className="text-[10.5px] text-slate-500 dark:text-slate-400">
                        PDF · DOCX · PPTX · XLSX · TXT · MD · CSV · JSON · HTML · Images · Audio · Video
                      </p>
                      <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        className="hidden"
                        accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,.md,.csv,.json,.xml,.html,.htm,.rtf,.tex,.srt,.vtt,image/*,audio/*,video/*"
                        onChange={(e) => void handleUploadFiles(e.target.files)}
                      />
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        disabled={isUploadingFile}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-[#0b57d0]"
                      >
                        {isUploadingFile ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                        <span>{isUploadingFile ? (isAr ? 'جارٍ الاستخراج…' : 'Extracting…') : isAr ? 'اختيار الملفات' : 'Choose Files'}</span>
                      </button>
                    </div>

                    {/* YouTube / Vimeo / Video / Audio / Website URL */}
                    <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2.5">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-100">
                        <Link2 className="w-4 h-4 text-[#0b57d0]" />
                        <span>{isAr ? 'إضافة يوتيوب / فيديو / صوت / موقع إلكتروني' : 'Add YouTube / Video / Audio / Website URL'}</span>
                      </div>
                      <div className="flex gap-2">
                        <input
                          value={urlInput}
                          onChange={(e) => setUrlInput(e.target.value)}
                          onKeyDown={(e) => { if (e.key === 'Enter') void handleAddUrlSource(); }}
                          placeholder="https://youtube.com/watch?v=... | https://..."
                          className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                        />
                        <button
                          onClick={() => void handleAddUrlSource()}
                          disabled={isAddingUrl}
                          className="px-4 py-2 rounded-xl bg-[#0b57d0] hover:bg-[#0842a0] disabled:opacity-60 text-white text-xs font-bold shrink-0"
                        >
                          {isAddingUrl ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : isAr ? 'استخراج' : 'Extract'}
                        </button>
                      </div>
                    </div>

                    {/* Paste text / transcript */}
                    <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
                      <input
                        value={noteTitle}
                        onChange={(e) => setNoteTitle(e.target.value)}
                        placeholder={isAr ? 'عنوان النص أو تفريغ المحاضرة…' : 'Note / transcript title…'}
                        className="w-full px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                      />
                      <textarea
                        value={noteContent}
                        onChange={(e) => setNoteContent(e.target.value)}
                        rows={3}
                        placeholder={isAr ? 'الصق نص مقالة أو فصل كتاب أو تفريغ فيديو هنا…' : 'Paste article text, syllabus notes, or video transcript here…'}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                      />
                      <button
                        onClick={handleAddTextNote}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{isAr ? 'إضافة النص كمصدر' : 'Add Text Source'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Right: Editable Sources List + Generate Course Action */}
                  <div className="lg:col-span-6 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xs font-bold text-slate-700 dark:text-slate-200">
                        {isAr ? `المصادر المجمّعة (${blueprint.sources.length})` : `Collected Sources (${blueprint.sources.length})`}
                      </h3>
                      <div className="flex gap-1.5">
                        <button
                          onClick={handleQuickParseOffline}
                          disabled={readySources.length === 0}
                          className="px-3 py-1.5 rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 disabled:opacity-50 text-[11px] font-semibold text-slate-700 dark:text-slate-200"
                        >
                          {isAr ? 'تحويل فوري' : 'Quick Parse'}
                        </button>
                        <button
                          onClick={() => void handleBuildCourseFromSources()}
                          disabled={isGeneratingCourse || readySources.length === 0}
                          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0b57d0] hover:bg-[#0842a0] disabled:opacity-50 text-white text-[11px] font-bold"
                        >
                          {isGeneratingCourse ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                          <span>{isGeneratingCourse ? (isAr ? 'جارٍ البناء…' : 'Building…') : isAr ? 'بناء المقرر من المصادر' : 'Build Course from Sources'}</span>
                        </button>
                      </div>
                    </div>

                    {blueprint.sources.length === 0 ? (
                      <div className="flex-1 min-h-[260px] rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/30 flex flex-col items-center justify-center p-6 text-center text-xs text-slate-400">
                        <BookOpen className="w-8 h-8 mb-2 opacity-40" />
                        <span>
                          {mode === 'ai_sources'
                            ? isAr
                              ? 'اكتب موضوع المقرر واضغط "توليد المصادر الآن بالذكاء الاصطناعي" لإضافة حزم مصادر قابلة للتعديل.'
                              : 'Enter your topic and click "Generate AI Source Packets" to populate editable sources.'
                            : isAr
                              ? 'لا توجد مصادر بعد — ارفع ملفات أو أضف رابط يوتيوب/فيديو/موقع أو الصق نصاً.'
                              : 'No sources yet — upload files, add YouTube/video/web links, or paste notes.'}
                        </span>
                      </div>
                    ) : (
                      <div className="space-y-2.5 max-h-[460px] overflow-y-auto pe-1">
                        {blueprint.sources.map((src) => (
                          <div key={src.id} className="p-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-center gap-2 min-w-0">
                                {getSourceIcon(src.kind)}
                                <div className="min-w-0">
                                  <div className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">{src.title}</div>
                                  <div className="text-[10px] text-slate-400 uppercase truncate">{src.kind} · {src.location}</div>
                                </div>
                              </div>
                              <button
                                onClick={() => setBlueprint((p) => ({ ...p, sources: p.sources.filter((x) => x.id !== src.id) }))}
                                className="p-1 rounded-lg text-slate-400 hover:text-rose-600"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <textarea
                              value={src.content}
                              onChange={(e) =>
                                setBlueprint((p) => ({
                                  ...p,
                                  sources: p.sources.map((x) => (x.id === src.id ? { ...x, content: e.target.value } : x)),
                                }))
                              }
                              rows={3}
                              className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[11px] text-slate-700 dark:text-slate-200 resize-y"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 2: CURRICULUM BUILDER */}
          {step === 'builder' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex-1 min-w-[200px]">
                  <input
                    value={blueprint.title}
                    onChange={(e) => setBlueprint((p) => ({ ...p, title: e.target.value }))}
                    placeholder={isAr ? 'عنوان المقرر…' : 'Course title…'}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-bold text-slate-900 dark:text-slate-100"
                  />
                </div>
                <button
                  onClick={addModule}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0b57d0] hover:bg-[#0842a0] text-white text-xs font-bold"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{isAr ? 'إضافة وحدة' : 'Add Module'}</span>
                </button>
              </div>

              {blueprint.groundedSources && blueprint.groundedSources.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {blueprint.groundedSources.map((gs, i) => (
                    <a
                      key={i}
                      href={gs.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[10px] font-medium text-[#0b57d0] dark:text-sky-400 hover:underline max-w-[260px]"
                    >
                      <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                      <span className="truncate">{gs.title}</span>
                    </a>
                  ))}
                </div>
              )}

              {blueprint.modules.length === 0 ? (
                <div className="p-10 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 text-center space-y-3">
                  <div className="text-sm font-semibold text-slate-500">
                    {isAr ? 'لا توجد وحدات بعد — ارجع للخطوة 1 لتوليد المقرر من مصادرك أو اضغط "إضافة وحدة".' : 'No modules yet — return to Step 1 to generate from sources or click "Add Module".'}
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {blueprint.modules.map((mod, mIdx) => {
                    const expanded = expandedModId === mod.id;
                    return (
                      <div key={mod.id} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
                        <div className="flex items-center justify-between gap-2 px-4 py-3 bg-slate-50/70 dark:bg-slate-950/30">
                          <button
                            onClick={() => setExpandedModId(expanded ? null : mod.id)}
                            className="flex-1 flex items-center gap-2 text-start min-w-0"
                          >
                            {expanded ? <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />}
                            <span className="text-xs font-bold text-[#0b57d0] dark:text-sky-400 shrink-0">{mod.weekLabel || `#${mIdx + 1}`}</span>
                            <span className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">{mod.title}</span>
                          </button>
                          <button onClick={() => deleteMod(mod.id)} className="p-1 text-slate-400 hover:text-rose-600"><Trash2 className="w-3.5 h-3.5" /></button>
                        </div>
                        {expanded && (
                          <div className="p-4 space-y-3 border-t border-slate-200 dark:border-slate-800">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                              <input
                                value={mod.weekLabel}
                                onChange={(e) => updateMod(mod.id, { weekLabel: e.target.value })}
                                placeholder={isAr ? 'الأسبوع' : 'Week label'}
                                className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                              />
                              <input
                                value={mod.title}
                                onChange={(e) => updateMod(mod.id, { title: e.target.value })}
                                placeholder={isAr ? 'عنوان الوحدة' : 'Module title'}
                                className="sm:col-span-2 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-bold"
                              />
                            </div>
                            <textarea
                              value={mod.summary}
                              onChange={(e) => updateMod(mod.id, { summary: e.target.value })}
                              rows={2}
                              placeholder={isAr ? 'ملخص الوحدة…' : 'Module summary…'}
                              className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                            />
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">{isAr ? 'الدروس' : 'Lessons'}</span>
                                <button onClick={() => addLesson(mod.id)} className="text-[11px] font-semibold text-[#0b57d0] hover:underline">+ {isAr ? 'إضافة درس' : 'Add Lesson'}</button>
                              </div>
                              {mod.lessons.map((l) => (
                                <div key={l.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/50 border border-slate-200/80 dark:border-slate-800 space-y-2">
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    <input
                                      value={l.title}
                                      onChange={(e) => updateLesson(mod.id, l.id, { title: e.target.value })}
                                      className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold"
                                    />
                                    <input
                                      value={l.keyCitation || ''}
                                      onChange={(e) => updateLesson(mod.id, l.id, { keyCitation: e.target.value })}
                                      placeholder={isAr ? 'توثيق مثل [S1]' : 'Citation e.g. [S1]'}
                                      className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                                    />
                                  </div>
                                  <textarea
                                    value={l.bullets.join('\n')}
                                    onChange={(e) => updateLesson(mod.id, l.id, { bullets: e.target.value.split('\n').filter(Boolean) })}
                                    rows={3}
                                    placeholder={isAr ? 'نقطة في كل سطر…' : 'One bullet per line…'}
                                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                                  />
                                </div>
                              ))}
                            </div>
                            <div className="flex items-center justify-between pt-1">
                              <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">{isAr ? `الاختبارات (${mod.quiz.length})` : `Quizzes (${mod.quiz.length})`}</span>
                              <button onClick={() => addQuiz(mod.id)} className="text-[11px] font-semibold text-[#0b57d0] hover:underline">+ {isAr ? 'إضافة سؤال' : 'Add Quiz'}</button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* STEP 3: MULTIMEDIA LAB */}
          {step === 'media' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Left: Audio & Video */}
              <div className="lg:col-span-6 space-y-4">
                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                      <Headphones className="w-4 h-4 text-[#0b57d0]" />
                      <span>{isAr ? 'الصوت (بودكاست ثنائي / إلقاء فردي)' : 'Audio Overview & Narration'}</span>
                    </div>
                    <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-full text-[10px] font-bold">
                      <button onClick={() => setAudioMode('podcast')} className={`px-2.5 py-1 rounded-full ${audioMode === 'podcast' ? 'bg-white dark:bg-slate-900 text-[#0b57d0]' : 'text-slate-500'}`}>
                        {isAr ? 'حوار ثنائي' : 'Podcast'}
                      </button>
                      <button onClick={() => setAudioMode('narration')} className={`px-2.5 py-1 rounded-full ${audioMode === 'narration' ? 'bg-white dark:bg-slate-900 text-[#0b57d0]' : 'text-slate-500'}`}>
                        {isAr ? 'إلقاء فردي' : 'Narration'}
                      </button>
                    </div>
                  </div>

                  {/* Audio Duration Selector (up to 5 minutes / 300s) */}
                  <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700 text-[10px]">
                    <span className="inline-flex items-center gap-1 font-bold text-slate-600 dark:text-slate-300">
                      <Clock className="w-3 h-3 text-[#0b57d0]" />
                      {isAr ? 'مدة الصوت المستهدفة:' : 'Audio Duration:'}
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {COURSE_DURATION_PRESETS.filter((p) => p.seconds > 0).map((preset) => (
                        <button
                          key={preset.seconds}
                          type="button"
                          onClick={() => setAudioDurationSec(preset.seconds)}
                          className={`px-2 py-0.5 rounded-full border font-bold transition-colors ${
                            audioDurationSec === preset.seconds
                              ? 'bg-[#0b57d0] text-white border-[#0b57d0]'
                              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          {isAr ? preset.labelAr : preset.labelEn}
                        </button>
                      ))}
                    </div>
                  </div>

                  {audioMode === 'podcast' ? (
                    <div className="space-y-2">
                      <button
                        onClick={() => void handleDraftAudioScript('podcast')}
                        disabled={isGeneratingScript}
                        className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0b57d0] hover:underline"
                      >
                        {isGeneratingScript ? <Loader2 className="w-3 h-3 animate-spin" /> : <RefreshCw className="w-3 h-3" />}
                        <span>{isAr ? 'توليد حوار البودكاست من المصادر/المقرر' : 'Draft Podcast Script'}</span>
                      </button>
                      <div className="space-y-1.5 max-h-44 overflow-y-auto">
                        {podcastScript.map((line, i) => (
                          <div key={i} className="flex gap-2 items-center">
                            <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-bold shrink-0">{line.name || line.speaker}</span>
                            <input
                              value={line.text}
                              onChange={(e) => {
                                const next = [...podcastScript];
                                next[i] = { ...next[i], text: e.target.value };
                                setPodcastScript(next);
                              }}
                              className="flex-1 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[11px]"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <button
                        onClick={() => void handleDraftAudioScript('narration')}
                        disabled={isGeneratingScript}
                        className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0b57d0] hover:underline"
                      >
                        {isGeneratingScript ? <Loader2 className="w-3 h-3 animate-spin" /> : <RefreshCw className="w-3 h-3" />}
                        <span>{isAr ? 'توليد نص الإلقاء من المصادر/المقرر' : 'Draft Narration Script'}</span>
                      </button>
                      <textarea
                        value={narrationText}
                        onChange={(e) => setNarrationText(e.target.value)}
                        rows={4}
                        placeholder={isAr ? 'نص الإلقاء الصوتي…' : 'Lecture narration text…'}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                      />
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => void handleSynthesizeAudio()}
                      disabled={isGeneratingAudio}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0b57d0] hover:bg-[#0842a0] disabled:opacity-60 text-white text-xs font-bold"
                    >
                      {isGeneratingAudio ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Mic className="w-3.5 h-3.5" />}
                      <span>{isGeneratingAudio ? (isAr ? 'جارٍ التوليد…' : 'Synthesizing…') : isAr ? 'توليد الصوت (WAV)' : 'Generate WAV'}</span>
                    </button>
                    {audioBlobUrl && (
                      <>
                        <button onClick={() => downloadBlobUrl(audioBlobUrl, `${safeSlug}_audio.wav`)} className="px-3 py-2 rounded-full border border-slate-200 dark:border-slate-700 text-xs font-semibold">WAV</button>
                        <button onClick={handleInsertAudioSlide} className="px-3 py-2 rounded-full bg-emerald-600 text-white text-xs font-semibold">{isAr ? 'إدراج كشريحة' : 'Add Slide'}</button>
                      </>
                    )}
                  </div>
                  {audioBlobUrl && <audio controls src={audioBlobUrl} className="w-full h-9" />}

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-700 dark:text-slate-200">
                        <Music className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{isAr ? 'الموسيقى التصويرية (WAV مجاني)' : 'Soundtrack Music (Free WAV)'}</span>
                      </span>
                      <button
                        type="button"
                        disabled={isGeneratingMusic}
                        onClick={() => void handleGenerateMusicTrack(45)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/30 text-[10.5px] font-bold text-emerald-700 dark:text-emerald-300"
                      >
                        {isGeneratingMusic ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                        <span>{musicBlobUrl ? (isAr ? 'تجديد الموسيقى' : 'Regenerate') : isAr ? 'توليد موسيقى' : 'Compose WAV'}</span>
                      </button>
                    </div>
                    {musicBlobUrl && (
                      <div className="space-y-1">
                        {musicLabel && <div className="text-[10px] text-slate-500">{musicLabel}</div>}
                        <div className="flex items-center gap-2">
                          <audio controls src={musicBlobUrl} className="flex-1 h-8" />
                          <button
                            type="button"
                            onClick={() => downloadBlobUrl(musicBlobUrl, `${safeSlug}_music.wav`)}
                            className="px-2.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 text-[10px] font-semibold"
                          >
                            WAV
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <CineticVideoPanel
                  slides={builtDeck.slides.slice(0, 24)}
                  presentation={previewPresentation}
                  courseTitle={blueprint.title || topicInput.trim() || (isAr ? 'مقرر تعليمي' : 'Course Film')}
                  hasAudio={Boolean(audioDataUrl)}
                  audioDataUrl={audioDataUrl}
                  isRtl={isAr}
                  language={blueprint.language}
                  sources={readySources.map((s) => ({
                    title: s.title,
                    kind: s.kind,
                    location: s.location,
                    content: s.content,
                  }))}
                  selectedAiModel={selectedAiModel}
                  isRecording={isRecordingVideo}
                  progress={videoProgress}
                  statusLabel={videoStatus}
                  videoUrl={videoUrl}
                  videoMimeType={videoMimeType}
                  safeSlug={safeSlug}
                  onRender={(cfg, mode, sb) => void handleRenderVideo(cfg, mode, sb)}
                  onDownloadUrl={downloadBlobUrl}
                  onAudioGenerated={(dataUrl, blobUrl) => {
                    if (audioBlobUrl) URL.revokeObjectURL(audioBlobUrl);
                    setAudioDataUrl(dataUrl);
                    setAudioBlobUrl(blobUrl);
                  }}
                  onApplyHuashuStyle={(styleId: HuashuArtStyleId) => {
                    const styled = applyHuashuStyleToPresentation(previewPresentation, styleId);
                    onReplaceDeck(
                      styled.slides,
                      blueprint.title || topicInput.trim() || (isAr ? 'مقرر جديد' : 'Custom Course'),
                      styled.theme
                    );
                    const spec = getHuashuArtStyle(styleId);
                    setStatusInfo(
                      isAr
                        ? `تم تطبيق ستايل Huashu "${spec.labelAr}" على شرائح العرض التقديمي!`
                        : `Applied Huashu "${spec.labelEn}" theme to presentation slides!`
                    );
                  }}
                  onApplyDrawingStyle={(styleId: DrawingStyleId) => {
                    const styled = applyDrawingStyleToPresentation(previewPresentation, styleId);
                    onReplaceDeck(
                      styled.slides,
                      blueprint.title || topicInput.trim() || (isAr ? 'مقرر جديد' : 'Custom Course'),
                      styled.theme
                    );
                    const spec = getDrawingStyle(styleId);
                    setStatusInfo(
                      isAr
                        ? `تم تطبيق أسلوب الرسم "${spec.labelAr}" على العرض التقديمي!`
                        : `Applied "${spec.labelEn}" drawing theme to presentation slides!`
                    );
                  }}
                  onApplyExplainerChannel={(channelId: ExplainerChannelId) => {
                    const styled = applyExplainerChannelToPresentation(previewPresentation, channelId);
                    onReplaceDeck(
                      styled.slides,
                      blueprint.title || topicInput.trim() || (isAr ? 'مقرر جديد' : 'Custom Course'),
                      styled.theme
                    );
                    const ch = getExplainerChannel(channelId);
                    setStatusInfo(
                      isAr
                        ? `تم تطبيق قالب "${ch.labelAr}" على شرائح العرض التقديمي!`
                        : `Applied "${ch.labelEn}" explainer theme to presentation slides!`
                    );
                  }}
                  onInsertDrawingSlide={(slide: Slide) => {
                    onAppendSlides([slide]);
                  }}
                  onNotify={(msg, isErr) => {
                    if (isErr) setStatusError(msg);
                    else setStatusInfo(msg);
                  }}
                />
              </div>

              {/* Right: Scientific Figures per Module */}
              <div className="lg:col-span-6 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                    <ImageIcon className="w-4 h-4 text-emerald-600" />
                    <span>{isAr ? 'الأشكال العلمية للوحدات' : 'Scientific Visual Figures'}</span>
                  </div>
                  <select
                    value={figureStyle}
                    onChange={(e) => setFigureStyle(e.target.value as ScientificFigureKind)}
                    className="px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                  >
                    {FIGURE_STYLES.map((opt) => (
                      <option key={opt.id} value={opt.id}>{isAr ? opt.ar : opt.en}</option>
                    ))}
                  </select>
                </div>

                {blueprint.modules.length === 0 ? (
                  <div className="p-8 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400">
                    {isAr ? 'ابنِ وحدات المقرر أولاً لتوليد أشكال علمية لكل وحدة.' : 'Build course modules first to generate visual figures.'}
                  </div>
                ) : (
                  <div className="space-y-3 max-h-[520px] overflow-y-auto pe-1">
                    {blueprint.modules.map((mod, idx) => {
                      const busy = generatingFigureModId === mod.id;
                      const url = mod.visualFigure
                        ? figureSpecToDataUrl({ ...mod.visualFigure, isRtl: isAr }, builtDeck.theme.accent, false)
                        : null;
                      return (
                        <div key={mod.id} className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold truncate">{idx + 1}. {mod.title}</span>
                            <div className="flex items-center gap-1.5 shrink-0">
                              {mod.visualFigure && (
                                <button
                                  onClick={() => downloadTextFile(renderScientificFigureSvg({ ...mod.visualFigure!, isRtl: isAr }, builtDeck.theme.accent, false), `${safeSlug}_fig_${idx + 1}.svg`, 'image/svg+xml;charset=utf-8')}
                                  className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700"
                                >
                                  <Download className="w-3.5 h-3.5" />
                                </button>
                              )}
                              <button
                                onClick={() => void handleGenerateFigure(mod)}
                                disabled={busy}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-emerald-600 text-white text-[11px] font-semibold"
                              >
                                {busy ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                                <span>{mod.visualFigure ? (isAr ? 'إعادة' : 'Regenerate') : isAr ? 'توليد شكل' : 'Generate'}</span>
                              </button>
                            </div>
                          </div>
                          {url && <img src={url} alt={mod.visualFigure!.title} className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white" />}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 4: PREVIEW & EXPORT */}
          {step === 'preview' && (
            blueprint.modules.length === 0 ? (
              <div className="p-10 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500">
                {isAr ? 'لا توجد شرائح للمعاينة بعد — أكمل بناء المقرر أولاً.' : 'No slides to preview yet — build your course first.'}
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-4 space-y-1.5 max-h-[500px] overflow-y-auto pe-1">
                  {builtDeck.slides.map((s, idx) => (
                    <button
                      key={s.id}
                      onClick={() => setPreviewIdx(idx)}
                      className={`w-full px-3 py-2 rounded-xl text-start text-xs border transition-colors ${
                        previewIdx === idx
                          ? 'border-[#0b57d0] bg-blue-50 dark:bg-sky-950/40 text-[#0b57d0] dark:text-sky-300 font-bold'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {idx + 1}. {s.title}
                    </button>
                  ))}
                </div>
                <div className="lg:col-span-8 space-y-3">
                  {activeSlideSvgUrl && (
                    <img
                      src={activeSlideSvgUrl}
                      alt={activeSlide?.title || 'Slide'}
                      className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm bg-white"
                    />
                  )}
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => downloadTextFile(exportCourseSyllabusMarkdown(blueprint), `${safeSlug}_syllabus.md`, 'text/markdown;charset=utf-8')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{isAr ? 'خطة المقرر (.md)' : 'Syllabus (.md)'}</span>
                    </button>
                    <button
                      onClick={() => downloadTextFile(JSON.stringify(blueprint, null, 2), `${safeSlug}_course.json`, 'application/json;charset=utf-8')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{isAr ? 'حفظ المقرر (.json)' : 'Export JSON'}</span>
                    </button>
                  </div>
                </div>
              </div>
            )
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 shrink-0">
          <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
            {blueprint.modules.length > 0
              ? isAr
                ? `إجمالي الشرائح الجاهزة: ${builtDeck.slides.length} شريحة`
                : `${builtDeck.slides.length} editable slides ready`
              : isAr
                ? `${readySources.length} مصدر جاهز · لم يُنشأ أي مقرر بعد`
                : `${readySources.length} source(s) ready · no course built yet`}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                if (blueprint.modules.length === 0) {
                  setStatusError(isAr ? 'لا توجد شرائح بعد لإضافتها.' : 'No slides generated yet to append.');
                  return;
                }
                onAppendSlides(builtDeck.slides);
                onClose();
              }}
              className="px-4 py-2 rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap shrink-0"
            >
              {isAr ? 'إضافة للعرض الحالي' : 'Append to Deck'}
            </button>
            <button
              onClick={handlePrimaryInsert}
              disabled={isGeneratingCourse}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#0b57d0] hover:bg-[#0842a0] disabled:opacity-60 text-xs font-bold text-white whitespace-nowrap shrink-0"
            >
              {isGeneratingCourse ? <Loader2 className="w-4 h-4 animate-spin shrink-0" /> : <GraduationCap className="w-4 h-4 shrink-0" />}
              <span>
                {blueprint.modules.length > 0
                  ? isAr
                    ? `إدراج المقرر الكامل (${builtDeck.slides.length} شريحة)`
                    : `Insert Full Course (${builtDeck.slides.length} Slides)`
                  : isAr
                    ? 'بناء المقرر من المصادر'
                    : 'Build Course from Sources'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
