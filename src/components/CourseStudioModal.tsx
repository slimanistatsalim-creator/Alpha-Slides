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
  getCourseStats,
  getFieldLabel,
  getLevelSpec,
  GroundedSourceCitation,
  isValidSafeExternalUrl,
  parseCourseFromRawText,
  PodcastDialogueLine,
  renderScientificFigureSvg,
  ScientificFigureKind,
  ScientificFigureSpec,
  STARTER_COURSE_TEMPLATES,
} from '../core/courseEngine';
import {
  CineticCreativeStoryboard,
  CineticFilmConfig,
  CineticVideoMode,
  COURSE_DURATION_PRESETS,
} from '../core/cineticEngine';
import {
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
  ExplainerChannelId,
  getExplainerChannel,
} from '../core/explainerVideoEngine';
import { CineticVideoPanel } from './CineticVideoPanel';

interface CourseStudioModalProps {
  presentation: Presentation;
  onReplaceDeck: (slides: Slide[], title: string, theme: ThemeSpec) => void;
  onAppendSlides: (slides: Slide[]) => void;
  onClose: () => void;
}

type CourseTab = 'setup' | 'sources' | 'builder' | 'media' | 'preview';

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result ?? '');
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(new Error('Failed to read file.'));
    reader.readAsDataURL(file);
  });
}

function stripXmlText(xml: string): string {
  return xml
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

async function extractTextFromOfficeZip(file: File): Promise<string> {
  const buf = await file.arrayBuffer();
  const zip = await JSZip.loadAsync(buf);
  const paths = Object.keys(zip.files).filter((name) => {
    const lower = name.toLowerCase();
    return (
      (lower.startsWith('ppt/slides/slide') && lower.endsWith('.xml')) ||
      lower === 'word/document.xml' ||
      (lower.startsWith('xl/worksheets/sheet') && lower.endsWith('.xml')) ||
      lower === 'xl/sharedstrings.xml'
    );
  });
  paths.sort();
  const chunks: string[] = [];
  for (const p of paths.slice(0, 40)) {
    const content = await zip.files[p].async('string');
    const clean = stripXmlText(content);
    if (clean) chunks.push(clean);
  }
  return chunks.join('\n\n').slice(0, 14000);
}

function triggerTextDownload(content: string, filename: string, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function triggerBlobUrlDownload(url: string, filename: string) {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function sourceIcon(kind: CourseSourceItem['kind']) {
  switch (kind) {
    case 'youtube':
      return <Youtube className="w-4 h-4 text-rose-600 shrink-0" />;
    case 'video':
      return <Film className="w-4 h-4 text-purple-600 shrink-0" />;
    case 'website':
      return <Globe className="w-4 h-4 text-sky-600 shrink-0" />;
    case 'audio':
      return <Music className="w-4 h-4 text-amber-600 shrink-0" />;
    case 'ai_generated':
      return <Sparkles className="w-4 h-4 text-indigo-600 shrink-0" />;
    default:
      return <FileText className="w-4 h-4 text-emerald-600 shrink-0" />;
  }
}

const METHODOLOGY_OPTIONS = [
  { id: 'constructive_alignment', ar: 'المواءمة البنّاءة وتصنيف بلوم', en: 'Constructive Alignment & Bloom’s' },
  { id: 'inquiry_based', ar: 'المنهج الاستقصائي العلمي', en: 'Inquiry-Based Scientific Method' },
  { id: 'problem_based', ar: 'التعلّم القائم على المشكلات (PBL)', en: 'Problem-Based Learning (PBL)' },
  { id: 'evidence_based', ar: 'حلقة بحث مبنية على الأدلة', en: 'Evidence-Based Research Seminar' },
];

const FIGURE_STYLE_OPTIONS: { id: ScientificFigureKind; ar: string; en: string }[] = [
  { id: 'process_pipeline', ar: 'مخطط مراحل تسلسلي', en: 'Process Pipeline' },
  { id: 'cycle_loop', ar: 'دورة علمية مستمرة', en: 'Scientific Cycle' },
  { id: 'layered_arch', ar: 'طبقات معمارية/معرفية', en: 'Layered Architecture' },
  { id: 'hierarchy_tree', ar: 'شجرة مفاهيم هرمية', en: 'Hierarchy Tree' },
  { id: 'concept_map', ar: 'خريطة مفاهيم مترابطة', en: 'Concept Grid' },
  { id: 'comparison_grid', ar: 'مقارنة علمية', en: 'Comparison Grid' },
];

export const CourseStudioModal: React.FC<CourseStudioModalProps> = ({
  presentation,
  onReplaceDeck,
  onAppendSlides,
  onClose,
}) => {
  const [tab, setTab] = useState<CourseTab>('sources');
  const [blueprint, setBlueprint] = useState<CourseBlueprint>(() => {
    const empty = createEmptyCourseBlueprint('university', 'ar', 'mathematics');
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
  });
  const [customField, setCustomField] = useState('');
  const [aiTopic, setAiTopic] = useState('');
  const [methodologyStyle, setMethodologyStyle] = useState('constructive_alignment');
  const [selectedAiModel, setSelectedAiModel] = useState<CourseAiModelId>('auto');
  const [moduleCount, setModuleCount] = useState(4);
  const [lessonsPerModule, setLessonsPerModule] = useState(2);

  // Build options
  const [includeOverview, setIncludeOverview] = useState(true);
  const [includeMethodology, setIncludeMethodology] = useState(true);
  const [includeSyllabusTable, setIncludeSyllabusTable] = useState(true);
  const [includeGradingChart, setIncludeGradingChart] = useState(true);
  const [includeGlossary, setIncludeGlossary] = useState(true);
  const [includeFigures, setIncludeFigures] = useState(true);
  const [includeActivities, setIncludeActivities] = useState(true);
  const [includeQuizzes, setIncludeQuizzes] = useState(true);
  const [includeEquations, setIncludeEquations] = useState(true);
  const [includeEmbeddedMedia, setIncludeEmbeddedMedia] = useState(true);
  const [includeStudyGuide, setIncludeStudyGuide] = useState(true);
  const [includeReferences, setIncludeReferences] = useState(true);

  // Source inputs
  const [urlInput, setUrlInput] = useState('');
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [isAddingUrl, setIsAddingUrl] = useState(false);
  const [isUploadingFile, setIsUploadingFile] = useState(false);
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [statusInfo, setStatusInfo] = useState<string | null>(null);

  // Builder UI state
  const [expandedModuleId, setExpandedModuleId] = useState<string | null>(null);
  const [previewIdx, setPreviewIdx] = useState(0);

  // NotebookLM Media Lab state
  const [audioMode, setAudioMode] = useState<'podcast' | 'narration'>('podcast');
  const [audioDurationSec, setAudioDurationSec] = useState<number>(90);
  const [podcastScript, setPodcastScript] = useState<PodcastDialogueLine[]>(() => [
    { speaker: 'A', name: 'طارق', text: 'أهلاً بكم! اليوم نستعرض خلاصة هذا المقرر وأهم أفكاره العلمية.', style: 'Enthusiastic, warm host' },
    { speaker: 'B', name: 'سلمى', text: 'يسعدني ذلك، يركز هذا المقرر على ربط النظرية بالتطبيق العملي والمراجع الموثقة.', style: 'Articulate specialist' },
  ]);
  const [narrationText, setNarrationText] = useState('');
  const [audioBlobUrl, setAudioBlobUrl] = useState<string | null>(null);
  const [audioDataUrl, setAudioDataUrl] = useState<string | null>(null);
  const [isGeneratingScript, setIsGeneratingScript] = useState(false);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [generatingFigureModId, setGeneratingFigureModId] = useState<string | null>(null);
  const [figureKindChoice, setFigureKindChoice] = useState<ScientificFigureKind>('process_pipeline');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoMimeType, setVideoMimeType] = useState<string | null>(null);
  const [isRecordingVideo, setIsRecordingVideo] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [videoStatus, setVideoStatus] = useState('');

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const isAr = blueprint.language === 'ar';

  useEffect(() => {
    return () => {
      if (audioBlobUrl) URL.revokeObjectURL(audioBlobUrl);
      if (videoUrl) URL.revokeObjectURL(videoUrl);
    };
  }, [audioBlobUrl, videoUrl]);

  const stats = useMemo(() => getCourseStats(blueprint), [blueprint]);
  const readySources = useMemo(
    () => blueprint.sources.filter((s) => s.content.trim().length > 0),
    [blueprint.sources]
  );

  const builtDeck = useMemo(
    () =>
      buildCourseSlides(blueprint, {
        includeOverview,
        includeMethodology,
        includeSyllabusTable,
        includeGradingChart,
        includeGlossary,
        includeFigures,
        includeActivities,
        includeQuizzes,
        includeEquations,
        includeEmbeddedMedia,
        includeStudyGuide,
        includeReferences,
        canvasWidth: presentation.dimensions.width,
        canvasHeight: presentation.dimensions.height,
      }),
    [
      blueprint,
      includeOverview,
      includeMethodology,
      includeSyllabusTable,
      includeGradingChart,
      includeGlossary,
      includeFigures,
      includeActivities,
      includeQuizzes,
      includeEquations,
      includeEmbeddedMedia,
      includeStudyGuide,
      includeReferences,
      presentation.dimensions.width,
      presentation.dimensions.height,
    ]
  );

  const safePreviewIdx = Math.min(previewIdx, Math.max(0, builtDeck.slides.length - 1));
  const previewPresentation = useMemo(
    () => ({
      ...presentation,
      theme: builtDeck.theme,
      slides: builtDeck.slides,
    }),
    [presentation, builtDeck]
  );

  const activePreviewDataUrl = useMemo(() => {
    const slide = builtDeck.slides[safePreviewIdx];
    if (!slide) return '';
    const svg = renderSlideToSvg(slide, previewPresentation);
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }, [builtDeck.slides, previewPresentation, safePreviewIdx]);

  const handleSelectLevel = (level: AcademicLevel) => {
    const spec = getLevelSpec(level);
    setModuleCount(spec.defaultModules);
    setLessonsPerModule(spec.defaultLessonsPerModule);
    setBlueprint((prev) => ({
      ...prev,
      level,
      durationWeeks: spec.defaultWeeks,
      themeId: spec.defaultThemeId,
      subtitle:
        prev.language === 'ar'
          ? `${spec.labelAr} · ${getFieldLabel(prev.field, true)}`
          : `${spec.labelEn} · ${getFieldLabel(prev.field, false)}`,
    }));
  };

  const handleSelectLanguage = (language: CourseLanguage) => {
    setBlueprint((prev) => {
      const spec = getLevelSpec(prev.level);
      return {
        ...prev,
        language,
        isRtl: language === 'ar',
        subtitle:
          language === 'ar'
            ? `${spec.labelAr} · ${getFieldLabel(prev.field, true)}`
            : `${spec.labelEn} · ${getFieldLabel(prev.field, false)}`,
      };
    });
  };

  const handleLoadTemplate = (tpl: CourseBlueprint) => {
    const clone = JSON.parse(JSON.stringify(tpl)) as CourseBlueprint;
    clone.id = createId('course');
    setBlueprint(clone);
    setExpandedModuleId(clone.modules[0]?.id ?? null);
    setModuleCount(clone.modules.length);
    setNarrationText(clone.description);
    setPreviewIdx(0);
    setStatusError(null);
    setStatusInfo(
      clone.isRtl
        ? `تم تحميل نموذج "${clone.title}" بنجاح.`
        : `Loaded starter course "${clone.title}".`
    );
  };

  const handleCreateBlank = () => {
    const fresh = createEmptyCourseBlueprint(blueprint.level, blueprint.language, blueprint.field);
    setBlueprint(fresh);
    setExpandedModuleId(fresh.modules[0]?.id ?? null);
    setPreviewIdx(0);
    setTab('builder');
    setStatusInfo(fresh.isRtl ? 'تم إنشاء مقرر فارغ جديد جاهز للتخصيص.' : 'Created a new blank course ready to edit.');
  };

  // ==================== SOURCES HANDLERS ====================

  const handleAddUrlSource = async () => {
    const raw = urlInput.trim();
    if (!raw) return;
    if (!isValidSafeExternalUrl(raw)) {
      setStatusError(isAr ? 'يرجى إدخال رابط يبدأ بـ http:// أو https://' : 'Please enter a valid http:// or https:// URL.');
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

      const newSource: CourseSourceItem = {
        id: createId('src'),
        kind: data.kind || localKind,
        title: data.title || raw,
        location: data.location || raw,
        content: data.content || '',
        embedUrl: data.embedUrl || (ytId ? `https://www.youtube.com/embed/${ytId}` : undefined),
        status: 'ready',
      };
      setBlueprint((prev) => ({ ...prev, sources: [...prev.sources, newSource] }));
      setUrlInput('');
      setStatusInfo(
        data.kind === 'youtube'
          ? data.transcriptFound
            ? isAr
              ? `تم استخراج النص الكامل (الترجمة) لفيديو "${newSource.title}" بنجاح!`
              : `Extracted full captions transcript from "${newSource.title}"!`
            : isAr
              ? `تمت إضافة فيديو "${newSource.title}" (لا توجد ترجمة تلقائية — يمكنك لصق النص أو تعديله أدناه).`
              : `Added "${newSource.title}" (no auto-captions found — paste or edit transcript below).`
          : isAr
            ? `تم استخراج محتوى "${newSource.title}".`
            : `Extracted "${newSource.title}".`
      );
    } catch (err) {
      if (ytId) {
        const fallbackSource: CourseSourceItem = {
          id: createId('src'),
          kind: 'youtube',
          title: `YouTube Video (${ytId})`,
          location: raw,
          embedUrl: `https://www.youtube.com/embed/${ytId}`,
          content: `YouTube Video Source: ${raw}.`,
          status: 'ready',
        };
        setBlueprint((prev) => ({ ...prev, sources: [...prev.sources, fallbackSource] }));
        setUrlInput('');
        setStatusInfo(isAr ? 'تم إرفاق رابط يوتيوب لتضمينه في الشرائح.' : 'Attached YouTube video for embedding.');
      } else {
        setStatusError(err instanceof Error ? err.message : 'Could not fetch URL.');
      }
    } finally {
      setIsAddingUrl(false);
    }
  };

  const handleUploadFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setStatusError(null);
    setStatusInfo(null);
    setIsUploadingFile(true);

    try {
      for (const file of Array.from(files)) {
        const lower = file.name.toLowerCase();
        const sizeLabel =
          file.size > 1024 * 1024
            ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
            : `${Math.max(1, Math.round(file.size / 1024))} KB`;

        if (
          file.type.startsWith('text/') ||
          /\.(txt|md|markdown|csv|json|xml|html|htm|srt|vtt|tex|py|js|ts|sql|rtf)$/i.test(lower)
        ) {
          const text = (await file.text()).slice(0, 14000);
          setBlueprint((prev) => ({
            ...prev,
            sources: [
              ...prev.sources,
              { id: createId('src'), kind: 'file', title: file.name, location: file.name, durationOrSize: sizeLabel, content: text, status: 'ready' },
            ],
          }));
          continue;
        }

        if (/\.(pptx|docx|xlsx)$/i.test(lower)) {
          try {
            const text = await extractTextFromOfficeZip(file);
            setBlueprint((prev) => ({
              ...prev,
              sources: [
                ...prev.sources,
                { id: createId('src'), kind: 'file', title: file.name, location: file.name, durationOrSize: sizeLabel, content: text || file.name, status: 'ready' },
              ],
            }));
          } catch {
            setStatusError(`Could not unpack Office file: ${file.name}`);
          }
          continue;
        }

        if (file.size <= 15 * 1024 * 1024 && (file.type === 'application/pdf' || file.type.startsWith('image/') || file.type.startsWith('audio/') || file.type.startsWith('video/'))) {
          try {
            const b64 = await fileToBase64(file);
            const data = await fetchJson<{ title: string; kind: CourseSourceItem['kind']; content: string }>(
              '/api/courses/extract-file',
              {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fileName: file.name, mimeType: file.type, dataBase64: b64, language: blueprint.language }),
              }
            );
            setBlueprint((prev) => ({
              ...prev,
              sources: [
                ...prev.sources,
                { id: createId('src'), kind: data.kind || detectSourceKind(file.name), title: data.title || file.name, location: file.name, durationOrSize: sizeLabel, content: data.content, status: 'ready' },
              ],
            }));
          } catch (err) {
            setStatusError(err instanceof Error ? `${file.name}: ${err.message}` : `Failed to analyze ${file.name}`);
          }
          continue;
        }

        setBlueprint((prev) => ({
          ...prev,
          sources: [
            ...prev.sources,
            { id: createId('src'), kind: detectSourceKind(file.name), title: file.name, location: file.name, durationOrSize: sizeLabel, content: `Attached source "${file.name}" (${sizeLabel}).`, status: 'ready' },
          ],
        }));
      }
      setStatusInfo(isAr ? 'تمت إضافة الملفات ومعالجتها بنجاح.' : 'Files added and processed.');
    } finally {
      setIsUploadingFile(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleAddNoteSource = () => {
    const body = noteContent.trim();
    if (!body) return;
    const title = noteTitle.trim() || (isAr ? `ملاحظات مصدر ${blueprint.sources.length + 1}` : `Source Notes ${blueprint.sources.length + 1}`);
    setBlueprint((prev) => ({
      ...prev,
      sources: [
        ...prev.sources,
        { id: createId('src'), kind: 'text', title, location: 'Pasted Notes / Transcript', content: body.slice(0, 14000), status: 'ready' },
      ],
    }));
    setNoteTitle('');
    setNoteContent('');
    setStatusInfo(isAr ? `تمت إضافة "${title}".` : `Added "${title}".`);
  };

  // ==================== GENERATION HANDLERS ====================

  const handleBuildFromSourcesOffline = () => {
    if (readySources.length === 0) {
      setStatusError(
        isAr
          ? 'التوليد متاح من المصادر فقط: يرجى رفع ملف أو إضافة رابط أو لصق نص في تبويب "المصادر" أولاً.'
          : 'Sources-only mode: please upload a file, add a link, or paste text in the Sources tab first.'
      );
      setTab('sources');
      return;
    }
    const combined = readySources.map((s) => `# ${s.title}\n${s.content}`).join('\n\n').trim();
    const parsed = parseCourseFromRawText(combined, {
      title: aiTopic.trim() || readySources[0].title || blueprint.title,
      level: blueprint.level,
      field: customField.trim() || blueprint.field,
      language: blueprint.language,
      instructor: blueprint.instructor,
      durationWeeks: blueprint.durationWeeks,
      sources: readySources,
    });
    setBlueprint(parsed);
    setExpandedModuleId(parsed.modules[0]?.id ?? null);
    setPreviewIdx(0);
    setTab('builder');
    setStatusError(null);
    setStatusInfo(
      isAr
        ? `تم تحويل ${readySources.length} مصدر مباشرة إلى ${parsed.modules.length} وحدات.`
        : `Converted ${readySources.length} source(s) into ${parsed.modules.length} modules.`
    );
  };

  const handleGenerateWithAi = async () => {
    if (readySources.length === 0) {
      setStatusError(
        isAr
          ? 'التوليد متاح من المصادر فقط: يرجى رفع ملف (PDF، مستند، صورة، صوت، فيديو) أو إضافة رابط/نص في تبويب "المصادر" أولاً.'
          : 'Sources-only mode: please upload a file (PDF, Office, image, audio, video) or add a URL/text in the Sources tab first.'
      );
      setTab('sources');
      return;
    }
    const topicText = aiTopic.trim();

    setStatusError(null);
    setStatusInfo(null);
    setIsGeneratingAi(true);

    try {
      const effectiveField = customField.trim() || getFieldLabel(blueprint.field, blueprint.language === 'ar');
      const data = await fetchJson<{
        course: Partial<CourseBlueprint>;
        sourceCountUsed?: number;
        groundedSources?: GroundedSourceCitation[];
      }>('/api/courses/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: topicText,
          level: blueprint.level,
          field: effectiveField,
          language: blueprint.language,
          instructor: blueprint.instructor,
          methodologyStyle,
          model: selectedAiModel,
          moduleCount,
          lessonsPerModule,
          includeEquations,
          includeQuizzes,
          includeActivities,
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
              ? {
                  ...m.visualFigure,
                  id: createId('fig'),
                  isRtl: blueprint.language === 'ar',
                }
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
        : blueprint.modules;

      const nextBp: CourseBlueprint = {
        ...blueprint,
        id: createId('course'),
        code: c.code || blueprint.code,
        title: c.title || topicText || blueprint.title,
        subtitle: c.subtitle || blueprint.subtitle,
        description: c.description || blueprint.description,
        durationWeeks: Number(c.durationWeeks) || blueprint.durationWeeks,
        objectives: Array.isArray(c.objectives) && c.objectives.length > 0 ? c.objectives : blueprint.objectives,
        methodology: c.methodology || blueprint.methodology,
        keyTerms: Array.isArray(c.keyTerms) ? c.keyTerms : blueprint.keyTerms,
        studyGuide: c.studyGuide || blueprint.studyGuide,
        groundedSources: Array.isArray(data.groundedSources) ? data.groundedSources : blueprint.groundedSources,
        podcastScript: Array.isArray(c.podcastScript) ? c.podcastScript : blueprint.podcastScript,
        grading: Array.isArray(c.grading) && c.grading.length > 0 ? c.grading : blueprint.grading,
        references: Array.isArray(c.references) && c.references.length > 0 ? c.references : blueprint.references,
        modules,
        isRtl: blueprint.language === 'ar',
      };

      setBlueprint(nextBp);
      if (nextBp.podcastScript && nextBp.podcastScript.length > 0) {
        setPodcastScript(nextBp.podcastScript);
      }
      setNarrationText(nextBp.studyGuide?.executiveSummary || nextBp.description);
      setExpandedModuleId(nextBp.modules[0]?.id ?? null);
      setPreviewIdx(0);
      setTab('media');
      setStatusInfo(
        isAr
          ? `تم توليد المقرر والدروس والأشكال وسيناريو الصوت حصراً من ${readySources.length} مصدر مرفوع/معطى.`
          : `Generated course, lessons, figures & audio script exclusively from ${readySources.length} source(s).`
      );
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : 'AI course generation failed.');
    } finally {
      setIsGeneratingAi(false);
    }
  };

  // ==================== NOTEBOOKLM MEDIA LAB HANDLERS ====================

  const handleGenerateFigureForModule = async (mod: CourseModule) => {
    if (readySources.length === 0) {
      setStatusError(
        isAr
          ? 'أضف مصدراً واحداً على الأقل في تبويب "المصادر" لتوليد شكل علمي من مصادرك فقط.'
          : 'Add at least one readable source in the Sources tab to generate a figure from your sources.'
      );
      setTab('sources');
      return;
    }
    setStatusError(null);
    setGeneratingFigureModId(mod.id);
    try {
      const lessonContext = mod.lessons
        .map((l) => `${l.title}: ${l.bullets.join('; ')}${l.example ? ` (${l.example})` : ''}`)
        .join('\n');
      const data = await fetchJson<{ figure: Omit<ScientificFigureSpec, 'id'> }>('/api/courses/generate-visual', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: mod.title,
          summary: `${mod.summary} ${mod.keyConcepts.join(', ')}`,
          lessonContext,
          kind: figureKindChoice,
          language: blueprint.language,
          model: selectedAiModel,
          sources: readySources.map((s) => ({
            title: s.title,
            kind: s.kind,
            location: s.location,
            content: s.content,
          })),
        }),
      });
      const fig: ScientificFigureSpec = {
        ...data.figure,
        id: createId('fig'),
        isRtl: blueprint.language === 'ar',
      };
      setBlueprint((prev) => ({
        ...prev,
        modules: prev.modules.map((m) => (m.id === mod.id ? { ...m, visualFigure: fig } : m)),
      }));
      setStatusInfo(
        isAr
          ? `تم توليد الشكل العلمي لوحدة "${mod.title}" حصراً من مصادرك (${readySources.length}).`
          : `Generated scientific figure for "${mod.title}" strictly from ${readySources.length} source(s).`
      );
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : 'Failed to generate visual figure.');
    } finally {
      setGeneratingFigureModId(null);
    }
  };

  const handleGeneratePodcastScript = async (targetMode: 'podcast' | 'narration' = audioMode) => {
    const fallbackTitle = blueprint.title.trim() || aiTopic.trim();
    if (readySources.length === 0 && !fallbackTitle) {
      setStatusError(
        isAr
          ? 'أضف مصدراً في تبويب "المصادر" أو اكتب عنوان المقرر/الموضوع لتوليد الصوت.'
          : 'Add a source in Sources or enter a course topic/title to draft audio.'
      );
      setTab('sources');
      return;
    }
    setStatusError(null);
    setIsGeneratingScript(true);
    try {
      const summary = [
        blueprint.description,
        blueprint.methodology?.framework ?? '',
        ...blueprint.modules.map(
          (m) => `${m.title}: ${m.summary} — ${m.lessons.map((l) => l.title).join(', ')}`
        ),
      ].join('\n');
      const data = await fetchJson<{
        script?: PodcastDialogueLine[];
        narration?: string;
        sourceCountUsed?: number;
      }>('/api/courses/generate-podcast-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: fallbackTitle,
          summary,
          language: blueprint.language,
          mode: targetMode,
          targetDurationSec: audioDurationSec,
          model: selectedAiModel,
          sources: readySources.map((s) => ({
            title: s.title,
            kind: s.kind,
            location: s.location,
            content: s.content,
          })),
        }),
      });
      if (targetMode === 'narration' && typeof data.narration === 'string' && data.narration.trim()) {
        setNarrationText(data.narration.trim());
        setStatusInfo(
          isAr
            ? `تم إعداد نص الإلقاء الصوتي (${Math.round(audioDurationSec / 60 * 10) / 10} د)!`
            : `Drafted lecture narration (~${audioDurationSec}s)!`
        );
      } else if (Array.isArray(data.script) && data.script.length > 0) {
        setPodcastScript(data.script);
        setStatusInfo(
          isAr
            ? `تم إعداد سيناريو البودكاست (${data.script.length} مداخلة · ~${audioDurationSec} ث)!`
            : `Drafted podcast script (${data.script.length} turns · ~${audioDurationSec}s)!`
        );
      }
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : 'Failed to generate audio script.');
    } finally {
      setIsGeneratingScript(false);
    }
  };

  const handleSynthesizeAudio = async () => {
    if (audioMode === 'podcast' && podcastScript.length === 0) {
      setStatusError(isAr ? 'أضف أسطر الحوار أو ولّد السيناريو أولاً.' : 'Add or draft podcast lines first.');
      return;
    }
    if (audioMode === 'narration' && !narrationText.trim()) {
      setStatusError(
        isAr
          ? 'اضغط "توليد النص" أولاً أو اكتب نص الإلقاء.'
          : 'Click "Draft" first or paste narration text.'
      );
      return;
    }
    setStatusError(null);
    setStatusInfo(null);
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

      const byteChars = atob(data.audioBase64);
      const byteNums = new Uint8Array(byteChars.length);
      for (let i = 0; i < byteChars.length; i++) byteNums[i] = byteChars.charCodeAt(i);
      const mime = data.mimeType || 'audio/wav';
      const blob = new Blob([byteNums], { type: mime });
      const blobUrl = URL.createObjectURL(blob);

      if (audioBlobUrl) URL.revokeObjectURL(audioBlobUrl);
      setAudioBlobUrl(blobUrl);
      setAudioDataUrl(`data:${mime};base64,${data.audioBase64}`);
      setStatusInfo(
        isAr
          ? `تم توليد الملف الصوتي بنجاح (${data.modelUsed})! يمكنك الاستماع أو التحميل أو إدراجه في شريحة.`
          : `Synthesized WAV audio (${data.modelUsed})! Listen, download, or embed in slides.`
      );
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : 'Audio synthesis failed.');
    } finally {
      setIsGeneratingAudio(false);
    }
  };

  const handleGenerateVideoOverview = async (
    cineticConfig?: CineticFilmConfig,
    videoMode: CineticVideoMode = 'slides',
    creativeStoryboard: CineticCreativeStoryboard | null = null
  ) => {
    if (videoMode === 'slides' && readySources.length === 0 && builtDeck.slides.length === 0) {
      setStatusError(
        isAr
          ? 'أضف مصدراً واحداً على الأقل أو أنشئ شرائح المقرر قبل إنتاج فيديو الشرائح.'
          : 'Add a readable source or build slides before rendering slides video.'
      );
      setTab('sources');
      return;
    }
    setStatusError(null);
    setStatusInfo(null);
    setIsRecordingVideo(true);
    setVideoProgress(0);
    try {
      const result =
        videoMode === 'creative_sources' && creativeStoryboard
          ? await generateCreativeSourceVideo({
              storyboard: creativeStoryboard,
              audioDataUrl,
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
              courseTitle: blueprint.title || aiTopic.trim(),
              courseSubtitle: blueprint.subtitle,
              cinetic: cineticConfig,
              isRtl: isAr,
              onProgress: (pct, msg) => {
                setVideoProgress(pct);
                setVideoStatus(msg);
              },
            });
      if (videoUrl) URL.revokeObjectURL(videoUrl);
      setVideoUrl(result.url);
      setVideoMimeType(result.mimeType);
      const fmtLabel = result.extension.toUpperCase();
      setStatusInfo(
        isAr
          ? videoMode === 'creative_sources'
            ? `تم إنتاج الفيلم الإبداعي من المصادر (${Math.round(result.durationSec)} ثانية · ${result.bpm} BPM، ${fmtLabel})!`
            : `تم إنتاج فيلم Cinetic (${Math.round(result.durationSec)} ثانية · ${result.bpm} BPM، صيغة ${fmtLabel})!`
          : videoMode === 'creative_sources'
            ? `Generated Creative Source Film (${Math.round(result.durationSec)}s · ${result.bpm} BPM ${fmtLabel})!`
            : `Generated Cinetic Film (${Math.round(result.durationSec)}s · ${result.bpm} BPM ${fmtLabel})!`
      );
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : 'Video generation failed.');
    } finally {
      setIsRecordingVideo(false);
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
      title: isAr ? `بودكاست: ${blueprint.title}` : `Audio Overview: ${blueprint.title}`,
    };
    const slide: Slide = {
      id: createId('sld'),
      title: isAr ? `الملخص الصوتي — ${blueprint.title}` : `Audio Overview — ${blueprint.title}`,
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
          text: isAr ? `الملخص الصوتي التفاعلي — ${blueprint.title}` : `Interactive Audio Overview — ${blueprint.title}`,
          fontFamily: isAr ? 'Cairo, Tajawal, sans-serif' : theme.headingFont,
          fontSize: 28,
          fontWeight: '700',
          italic: false,
          underline: false,
          textDirection: isAr ? 'rtl' : 'ltr',
          color: theme.primaryText,
          backgroundColor: 'transparent',
          align: 'center',
          listStyle: 'none',
          lineHeight: 1.3,
        },
        audioEl,
      ],
    };
    onAppendSlides([slide]);
    setStatusInfo(isAr ? 'تمت إضافة شريحة الملخص الصوتي إلى العرض!' : 'Appended Audio Overview slide to deck!');
  };

  // ==================== BUILDER MUTATORS ====================

  const updateModule = (modId: string, patch: Partial<CourseModule>) => {
    setBlueprint((prev) => ({
      ...prev,
      modules: prev.modules.map((m) => (m.id === modId ? { ...m, ...patch } : m)),
    }));
  };

  const addModule = () => {
    const idx = blueprint.modules.length + 1;
    const newMod: CourseModule = {
      id: createId('mod'),
      weekLabel: isAr ? `الأسبوع ${idx}` : `Week ${idx}`,
      title: isAr ? `الوحدة ${idx}: عنوان جديد` : `Module ${idx}: New Unit`,
      summary: isAr ? 'ملخص موجز للوحدة.' : 'Concise summary of this unit.',
      objectives: [isAr ? 'هدف تعليمي جديد' : 'New learning objective'],
      keyConcepts: [isAr ? 'مفهوم أساسي' : 'Key concept'],
      lessons: [
        { id: createId('lsn'), title: isAr ? 'درس جديد' : 'New Lesson', bullets: [isAr ? 'نقطة شرح رئيسية.' : 'Key teaching point.'], speakerNotes: '' },
      ],
      activity: '',
      quiz: [],
    };
    setBlueprint((prev) => ({ ...prev, modules: [...prev.modules, newMod] }));
    setExpandedModuleId(newMod.id);
  };

  const deleteModule = (modId: string) => {
    if (blueprint.modules.length <= 1) return;
    setBlueprint((prev) => ({ ...prev, modules: prev.modules.filter((m) => m.id !== modId) }));
  };

  const addLesson = (modId: string) => {
    const newLesson: CourseLesson = {
      id: createId('lsn'),
      title: isAr ? 'درس جديد' : 'New Lesson',
      bullets: [isAr ? 'مفهوم أساسي للدرس.' : 'Core concept for this lesson.'],
      speakerNotes: '',
    };
    setBlueprint((prev) => ({
      ...prev,
      modules: prev.modules.map((m) => (m.id === modId ? { ...m, lessons: [...m.lessons, newLesson] } : m)),
    }));
  };

  const updateLesson = (modId: string, lessonId: string, patch: Partial<CourseLesson>) => {
    setBlueprint((prev) => ({
      ...prev,
      modules: prev.modules.map((m) =>
        m.id === modId ? { ...m, lessons: m.lessons.map((l) => (l.id === lessonId ? { ...l, ...patch } : l)) } : m
      ),
    }));
  };

  const deleteLesson = (modId: string, lessonId: string) => {
    setBlueprint((prev) => ({
      ...prev,
      modules: prev.modules.map((m) =>
        m.id === modId ? { ...m, lessons: m.lessons.filter((l) => l.id !== lessonId) } : m
      ),
    }));
  };

  const addQuizQuestion = (modId: string) => {
    const q: CourseQuizQuestion = {
      id: createId('qz'),
      question: isAr ? 'سؤال تقييم جديد؟' : 'New assessment question?',
      options: isAr ? ['الإجابة الصحيحة', 'خيار 2', 'خيار 3', 'خيار 4'] : ['Correct answer', 'Option B', 'Option C', 'Option D'],
      correctIndex: 0,
      explanation: isAr ? 'شرح الإجابة الصحيحة.' : 'Explanation for the correct choice.',
    };
    setBlueprint((prev) => ({
      ...prev,
      modules: prev.modules.map((m) => (m.id === modId ? { ...m, quiz: [...m.quiz, q] } : m)),
    }));
  };

  const updateQuizQuestion = (modId: string, qId: string, patch: Partial<CourseQuizQuestion>) => {
    setBlueprint((prev) => ({
      ...prev,
      modules: prev.modules.map((m) =>
        m.id === modId ? { ...m, quiz: m.quiz.map((q) => (q.id === qId ? { ...q, ...patch } : q)) } : m
      ),
    }));
  };

  const deleteQuizQuestion = (modId: string, qId: string) => {
    setBlueprint((prev) => ({
      ...prev,
      modules: prev.modules.map((m) => (m.id === modId ? { ...m, quiz: m.quiz.filter((q) => q.id !== qId) } : m)),
    }));
  };

  const safeFileSlug = (blueprint.code || blueprint.title || 'course').replace(/[^a-zA-Z0-9\u0600-\u06FF_-]+/g, '_');

  return (
    <div className="fixed inset-0 z-[120] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5">
      <div
        className="w-full max-w-[1220px] h-[91vh] max-h-[840px] rounded-[28px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 shadow-2xl flex flex-col overflow-hidden"
        dir={isAr ? 'rtl' : 'ltr'}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 shrink-0 bg-slate-50/70 dark:bg-slate-950/40">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-[#0b57d0] text-white flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 truncate">
                {isAr ? 'استوديو المقررات العلمية الشامل' : 'Scientific Course & Notebook Media Studio'}
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate tabular-nums">
                {isAr
                  ? `${stats.modules} وحدات · ${stats.lessons} دروس · ${blueprint.references.length} مرجع · ${builtDeck.slides.length} شريحة`
                  : `${stats.modules} modules · ${stats.lessons} lessons · ${blueprint.references.length} references · ${builtDeck.slides.length} slides`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleCreateBlank}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isAr ? 'من الصفر' : 'From Scratch'}</span>
            </button>
            <button
              onClick={onClose}
              aria-label="Close"
              className="w-9 h-9 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-200/70 dark:hover:bg-slate-800 dark:text-slate-300"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1.5 px-5 py-2 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-x-auto shrink-0">
          {(
            [
              ['setup', isAr ? '١. الإعداد والمنهجية' : '1. Setup & Method', GraduationCap],
              ['sources', isAr ? `٢. المصادر (${stats.sources})` : `2. Sources (${stats.sources})`, Layers],
              ['builder', isAr ? '٣. الذكاء والمحرّر' : '3. AI & Builder', Sparkles],
              ['media', isAr ? '٤. وسائط نوت بوك (صور/صوت/فيديو)' : '4. Media Lab (Visuals/Audio/Video)', Headphones],
              ['preview', isAr ? `٥. المعاينة (${builtDeck.slides.length})` : `5. Preview (${builtDeck.slides.length})`, BookOpen],
            ] as [CourseTab, string, React.FC<{ className?: string }>][]
          ).map(([id, label, Icon]) => {
            const active = tab === id;
            return (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[#0b57d0] text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Feedback Banner */}
        {(statusError || statusInfo) && (
          <div className="px-5 pt-3 shrink-0">
            {statusError && (
              <div className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800/60 text-xs text-rose-700 dark:text-rose-200">
                <div className="flex items-center gap-2 min-w-0">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span className="truncate">{statusError}</span>
                </div>
                <button onClick={() => setStatusError(null)} className="shrink-0 opacity-70 hover:opacity-100">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
            {statusInfo && !statusError && (
              <div className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/60 text-xs text-emerald-700 dark:text-emerald-200">
                <div className="flex items-center gap-2 min-w-0">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span className="truncate">{statusInfo}</span>
                </div>
                <button onClick={() => setStatusInfo(null)} className="shrink-0 opacity-70 hover:opacity-100">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {/* TAB 1: SETUP & METHODOLOGY */}
          {tab === 'setup' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2.5">
                    {isAr ? 'اختر المستوى التعليمي' : 'Academic Level'}
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {COURSE_LEVELS.map((lv) => {
                      const active = blueprint.level === lv.id;
                      return (
                        <button
                          key={lv.id}
                          onClick={() => handleSelectLevel(lv.id)}
                          className={`p-3 rounded-2xl border text-start transition-all ${
                            active
                              ? 'border-[#0b57d0] bg-blue-50/70 dark:bg-sky-950/40 ring-1 ring-[#0b57d0]'
                              : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
                          }`}
                        >
                          <div className="text-xs font-bold text-slate-900 dark:text-slate-100">{isAr ? lv.labelAr : lv.labelEn}</div>
                          <div className="text-[10px] font-medium text-[#0b57d0] dark:text-sky-400 mt-0.5">{isAr ? lv.gradesAr : lv.gradesEn}</div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{isAr ? lv.descriptionAr : lv.descriptionEn}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Metadata & Methodology */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/80 dark:border-slate-800">
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">{isAr ? 'عنوان المقرر' : 'Course Title'}</label>
                    <input
                      value={blueprint.title}
                      onChange={(e) => setBlueprint((p) => ({ ...p, title: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium text-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">{isAr ? 'المنهجية العلمية' : 'Scientific Methodology'}</label>
                    <select
                      value={methodologyStyle}
                      onChange={(e) => setMethodologyStyle(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
                    >
                      {METHODOLOGY_OPTIONS.map((m) => (
                        <option key={m.id} value={m.id}>{isAr ? m.ar : m.en}</option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>
                        {isAr
                          ? `وضع المصادر فقط (إلزامي): كل المقررات والدروس والأشكال والصوت والفيديو تُولَّد حصراً من مصادرك المرفوعة أو المعطاة (${readySources.length} مصدر جاهز).`
                          : `Sources-Only Mode (Locked): all courses, lessons, figures, audio & video are generated exclusively from your uploaded/provided sources (${readySources.length} ready).`}
                      </span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">{isAr ? 'المجال / التخصص' : 'Field / Discipline'}</label>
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
                    <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">{isAr ? 'أو تخصص مخصص' : 'Or Custom Field'}</label>
                    <input
                      value={customField}
                      onChange={(e) => setCustomField(e.target.value)}
                      placeholder={isAr ? 'مثال: الذكاء الاصطناعي الطبي' : 'e.g. Biomedical AI'}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">{isAr ? 'لغة المقرر' : 'Language'}</label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {([['ar', 'العربية'], ['en', 'English'], ['fr', 'Français']] as [CourseLanguage, string][]).map(([lang, lbl]) => (
                        <button
                          key={lang}
                          onClick={() => handleSelectLanguage(lang)}
                          className={`py-2 rounded-xl text-xs font-semibold border transition-colors ${
                            blueprint.language === lang
                              ? 'bg-[#0b57d0] text-white border-[#0b57d0]'
                              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>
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
                </div>

                {/* Slide Sections */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/80 dark:border-slate-800">
                  <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200 mb-2.5">{isAr ? 'مكونات المقرر العلمي' : 'Included Academic Sections'}</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                    {[
                      [includeOverview, setIncludeOverview, isAr ? 'نظرة وأهداف' : 'Overview'],
                      [includeMethodology, setIncludeMethodology, isAr ? 'المنهجية العلمية' : 'Methodology'],
                      [includeSyllabusTable, setIncludeSyllabusTable, isAr ? 'جدول الخطة' : 'Syllabus'],
                      [includeGradingChart, setIncludeGradingChart, isAr ? 'توزيع الدرجات' : 'Grading'],
                      [includeGlossary, setIncludeGlossary, isAr ? 'مسرد المصطلحات' : 'Glossary'],
                      [includeFigures, setIncludeFigures, isAr ? 'الأشكال العلمية' : 'Visual Figures'],
                      [includeActivities, setIncludeActivities, isAr ? 'الأنشطة' : 'Activities'],
                      [includeQuizzes, setIncludeQuizzes, isAr ? 'الاختبارات' : 'Quizzes'],
                      [includeEquations, setIncludeEquations, isAr ? 'المعادلات' : 'Equations'],
                      [includeEmbeddedMedia, setIncludeEmbeddedMedia, isAr ? 'الفيديو والوسائط' : 'Media Embeds'],
                      [includeStudyGuide, setIncludeStudyGuide, isAr ? 'دليل المراجعة وFAQ' : 'Study Guide/FAQ'],
                      [includeReferences, setIncludeReferences, isAr ? 'المراجع APA' : 'APA References'],
                    ].map(([val, setter, label], idx) => (
                      <label key={idx} className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(val)}
                          onChange={(e) => (setter as React.Dispatch<React.SetStateAction<boolean>>)(e.target.checked)}
                          className="accent-[#0b57d0]"
                        />
                        <span className="truncate text-slate-700 dark:text-slate-200">{label as string}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Starter Templates */}
              <div className="lg:col-span-5 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {isAr ? 'نماذج مقررات جاهزة لكل المراحل' : 'Starter Courses (All 4 Levels)'}
                </h3>
                <div className="space-y-2.5">
                  {STARTER_COURSE_TEMPLATES.map((tpl) => {
                    const lv = getLevelSpec(tpl.level);
                    const s = getCourseStats(tpl);
                    return (
                      <button
                        key={tpl.id}
                        onClick={() => handleLoadTemplate(tpl)}
                        className="w-full p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-[#0b57d0] hover:bg-blue-50/40 dark:hover:bg-sky-950/30 text-start transition-all"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-50 dark:bg-sky-950/60 text-[#0b57d0] dark:text-sky-300">
                            {tpl.isRtl ? lv.labelAr : lv.labelEn}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400">{tpl.code}</span>
                        </div>
                        <div className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-1.5">{tpl.title}</div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{tpl.description}</div>
                        <div className="text-[10px] font-medium text-slate-400 mt-2 tabular-nums">
                          {s.modules} modules · {s.lessons} lessons · {s.quizzes} quiz items
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SOURCES HUB */}
          {tab === 'sources' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-6 space-y-4">
                <div className="p-4 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-950/40 text-center space-y-2">
                  <Upload className="w-7 h-7 text-[#0b57d0] mx-auto" />
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100">{isAr ? 'رفع ملفات من جميع الأنواع' : 'Upload Files of Any Type'}</div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                    {isAr
                      ? 'PDF، عروض PPTX، مستندات DOCX، جداول XLSX/CSV، صور، صوتيات، فيديو، ترجمات، Markdown ونصوص.'
                      : 'PDF, PPTX, DOCX, XLSX/CSV, images, audio, video, captions, Markdown & text.'}
                  </p>
                  <input ref={fileInputRef} type="file" multiple className="hidden" onChange={(e) => handleUploadFiles(e.target.files)} />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploadingFile}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0b57d0] hover:bg-[#0842a0] disabled:opacity-60 text-white text-xs font-semibold"
                  >
                    {isUploadingFile ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                    <span>{isUploadingFile ? (isAr ? 'جارٍ التحليل…' : 'Analyzing…') : isAr ? 'اختيار الملفات' : 'Choose Files'}</span>
                  </button>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-100">
                    <Link2 className="w-4 h-4 text-[#0b57d0]" />
                    <span>{isAr ? 'رابط يوتيوب أو فيديو أو موقع إلكتروني' : 'YouTube, Video or Website URL'}</span>
                  </div>
                  <div className="flex gap-2">
                    <input
                      value={urlInput}
                      onChange={(e) => setUrlInput(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Enter') void handleAddUrlSource(); }}
                      placeholder="https://www.youtube.com/watch?v=... | https://example.edu/paper"
                      dir="ltr"
                      className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
                    />
                    <button
                      onClick={() => void handleAddUrlSource()}
                      disabled={isAddingUrl || !urlInput.trim()}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 dark:bg-sky-600 text-white text-xs font-semibold whitespace-nowrap shrink-0 disabled:opacity-50"
                    >
                      {isAddingUrl ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
                      <span>{isAr ? 'استخراج' : 'Extract'}</span>
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-100">
                    <FileText className="w-4 h-4 text-emerald-600" />
                    <span>{isAr ? 'لصق نصوص / تفريغ فيديو / مقالة' : 'Paste Text, Transcript or Paper'}</span>
                  </div>
                  <input
                    value={noteTitle}
                    onChange={(e) => setNoteTitle(e.target.value)}
                    placeholder={isAr ? 'عنوان المصدر (اختياري)' : 'Source title (optional)'}
                    className="w-full px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
                  />
                  <textarea
                    value={noteContent}
                    onChange={(e) => setNoteContent(e.target.value)}
                    rows={4}
                    placeholder={isAr ? 'الصق النص هنا…' : 'Paste source text here…'}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100 resize-none"
                  />
                  <button
                    onClick={handleAddNoteSource}
                    disabled={!noteContent.trim()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-semibold"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{isAr ? 'إضافة كمصدر' : 'Add Text Source'}</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {isAr ? `المصادر المرفقة (${blueprint.sources.length})` : `Attached Sources (${blueprint.sources.length})`}
                </h3>
                {blueprint.sources.length === 0 ? (
                  <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/30 text-center text-xs text-slate-500 dark:text-slate-400">
                    {isAr ? 'لا توجد مصادر مرفقة بعد.' : 'No sources attached yet.'}
                  </div>
                ) : (
                  <div className="space-y-2.5 max-h-[470px] overflow-y-auto pe-1">
                    {blueprint.sources.map((src) => (
                      <div key={src.id} className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-1.5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            {sourceIcon(src.kind)}
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">{src.title}</div>
                              <div className="text-[10px] text-slate-400 uppercase">{src.kind} {src.durationOrSize ? `· ${src.durationOrSize}` : ''}</div>
                            </div>
                          </div>
                          <button onClick={() => setBlueprint((p) => ({ ...p, sources: p.sources.filter((x) => x.id !== src.id) }))} className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <textarea
                          value={src.content}
                          onChange={(e) =>
                            setBlueprint((p) => ({
                              ...p,
                              sources: p.sources.map((x) =>
                                x.id === src.id ? { ...x, content: e.target.value } : x
                              ),
                            }))
                          }
                          rows={3}
                          placeholder={isAr ? 'يمكنك لصق أو تعديل نص المصدر / تفريغ الفيديو هنا…' : 'Paste or refine extracted source text / video transcript here…'}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[11px] text-slate-700 dark:text-slate-200 resize-y"
                        />
                        <div className="text-[10px] text-slate-400 tabular-nums">
                          {isAr ? `${src.content.length} حرف جاهز لتوليد الدروس والصوت والفيديو` : `${src.content.length} chars ready for lessons, audio & video`}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: AI GENERATOR & BUILDER */}
          {tab === 'builder' && (
            <div className="space-y-5">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                    <Sparkles className="w-4 h-4 text-[#0b57d0]" />
                    <span>{isAr ? 'توليد مقرر علمي من المصادر فقط (بدون بحث خارجي)' : 'Generate Scientific Course (Sources Only)'}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-300">
                    <label className="flex items-center gap-1.5">
                      <span>{isAr ? 'النموذج:' : 'Model:'}</span>
                      <select
                        value={selectedAiModel}
                        onChange={(e) => setSelectedAiModel(e.target.value as CourseAiModelId)}
                        className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs max-w-[230px]"
                      >
                        {FREE_AI_MODEL_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {isAr ? opt.labelAr : opt.labelEn}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="flex items-center gap-1.5">
                      <span>{isAr ? 'الوحدات:' : 'Modules:'}</span>
                      <select value={moduleCount} onChange={(e) => setModuleCount(Number(e.target.value))} className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs">
                        {[2, 3, 4, 5, 6, 8].map((n) => <option key={n} value={n}>{n}</option>)}
                      </select>
                    </label>
                    <label className="flex items-center gap-1.5">
                      <span>{isAr ? 'دروس/وحدة:' : 'Lessons/mod:'}</span>
                      <select value={lessonsPerModule} onChange={(e) => setLessonsPerModule(Number(e.target.value))} className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs">
                        {[1, 2, 3].map((n) => <option key={n} value={n}>{n}</option>)}
                      </select>
                    </label>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    value={aiTopic}
                    onChange={(e) => setAiTopic(e.target.value)}
                    placeholder={isAr ? 'عنوان اختياري للمقرر (يُستنتج تلقائياً من مصادرك المرفوعة)…' : 'Optional course title (derived directly from your attached sources)…'}
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
                  />
                  <button
                    onClick={() => void handleGenerateWithAi()}
                    disabled={isGeneratingAi}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0b57d0] hover:bg-[#0842a0] disabled:opacity-60 text-white text-xs font-bold whitespace-nowrap shrink-0"
                  >
                    {isGeneratingAi ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                    <span>{isGeneratingAi ? (isAr ? 'جارٍ التوليد من المصادر…' : 'Synthesizing Sources…') : isAr ? `توليد من المصادر (${readySources.length})` : `Generate from Sources (${readySources.length})`}</span>
                  </button>
                  <button
                    onClick={handleBuildFromSourcesOffline}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-xs font-semibold whitespace-nowrap shrink-0"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>{isAr ? 'تحويل فوري' : 'Quick Parse'}</span>
                  </button>
                </div>

                {blueprint.groundedSources && blueprint.groundedSources.length > 0 && (
                  <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800">
                    <div className="text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                      {isAr ? `المصادر الموثقة من البحث العلمي (${blueprint.groundedSources.length}):` : `Verified Web Sources (${blueprint.groundedSources.length}):`}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {blueprint.groundedSources.map((gs, idx) => (
                        <a
                          key={idx}
                          href={gs.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[10px] font-medium text-[#0b57d0] dark:text-sky-400 hover:underline max-w-[260px]"
                        >
                          <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                          <span className="truncate">{gs.title}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* APA References editor */}
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">{isAr ? 'المراجع العلمية بصيغة APA 7 (مرجع في كل سطر)' : 'Academic References (APA 7th, one per line)'}</h4>
                <textarea
                  value={blueprint.references.join('\n')}
                  onChange={(e) => setBlueprint((p) => ({ ...p, references: e.target.value.split('\n').filter((s) => s.trim().length > 0) }))}
                  rows={3}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
                />
              </div>

              {/* Modules */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">{isAr ? `الوحدات والدروس (${blueprint.modules.length})` : `Modules & Lessons (${blueprint.modules.length})`}</h4>
                  <button onClick={addModule} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold">
                    <Plus className="w-3.5 h-3.5" />
                    <span>{isAr ? 'إضافة وحدة' : 'Add Module'}</span>
                  </button>
                </div>

                {blueprint.modules.map((mod, mIdx) => {
                  const open = expandedModuleId === mod.id;
                  return (
                    <div key={mod.id} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
                      <div className="flex items-center justify-between gap-2 px-4 py-3 bg-slate-50/70 dark:bg-slate-950/40 cursor-pointer" onClick={() => setExpandedModuleId(open ? null : mod.id)}>
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-50 dark:bg-sky-950/60 text-[#0b57d0] dark:text-sky-300">{mIdx + 1}</span>
                          <span className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">{mod.title}</span>
                          <span className="text-[10px] text-slate-400 shrink-0">({mod.weekLabel})</span>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button onClick={(e) => { e.stopPropagation(); deleteModule(mod.id); }} disabled={blueprint.modules.length <= 1} className="p-1 text-slate-400 hover:text-rose-600 disabled:opacity-30">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                          {open ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                        </div>
                      </div>

                      {open && (
                        <div className="p-4 space-y-3 border-t border-slate-200/80 dark:border-slate-800">
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            <input value={mod.title} onChange={(e) => updateModule(mod.id, { title: e.target.value })} className="sm:col-span-2 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-semibold" />
                            <input value={mod.weekLabel} onChange={(e) => updateModule(mod.id, { weekLabel: e.target.value })} className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs" />
                            <input value={mod.summary} onChange={(e) => updateModule(mod.id, { summary: e.target.value })} className="sm:col-span-3 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs" />
                          </div>

                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">{isAr ? 'الدروس' : 'Lessons'}</span>
                              <button onClick={() => addLesson(mod.id)} className="text-[11px] font-semibold text-[#0b57d0] dark:text-sky-400 hover:underline">+ {isAr ? 'إضافة درس' : 'Add Lesson'}</button>
                            </div>
                            {mod.lessons.map((lesson) => (
                              <div key={lesson.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/80 dark:border-slate-800 space-y-2">
                                <div className="flex gap-2">
                                  <input value={lesson.title} onChange={(e) => updateLesson(mod.id, lesson.id, { title: e.target.value })} className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold" />
                                  <button onClick={() => deleteLesson(mod.id, lesson.id)} className="p-1.5 text-slate-400 hover:text-rose-600"><Trash2 className="w-3.5 h-3.5" /></button>
                                </div>
                                <textarea value={lesson.bullets.join('\n')} onChange={(e) => updateLesson(mod.id, lesson.id, { bullets: e.target.value.split('\n') })} rows={3} className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs" />
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                  <input value={lesson.example || ''} onChange={(e) => updateLesson(mod.id, lesson.id, { example: e.target.value })} placeholder={isAr ? 'مثال تطبيقي' : 'Example'} className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs" />
                                  <input value={lesson.keyCitation || ''} onChange={(e) => updateLesson(mod.id, lesson.id, { keyCitation: e.target.value })} placeholder={isAr ? 'توثيق مثل (Author, 2023)' : 'Citation (Author, 2023)'} className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs" />
                                  <input value={lesson.equation || ''} onChange={(e) => updateLesson(mod.id, lesson.id, { equation: e.target.value })} dir="ltr" placeholder="LaTeX equation" className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono" />
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">{isAr ? `الاختبار (${mod.quiz.length})` : `Quiz (${mod.quiz.length})`}</span>
                              <button onClick={() => addQuizQuestion(mod.id)} className="text-[11px] font-semibold text-[#0b57d0] dark:text-sky-400 hover:underline">+ {isAr ? 'سؤال' : 'Question'}</button>
                            </div>
                            {mod.quiz.map((q) => (
                              <div key={q.id} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/80 dark:border-slate-800 space-y-1.5">
                                <div className="flex gap-2">
                                  <input value={q.question} onChange={(e) => updateQuizQuestion(mod.id, q.id, { question: e.target.value })} className="flex-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs" />
                                  <button onClick={() => deleteQuizQuestion(mod.id, q.id)} className="p-1 text-slate-400 hover:text-rose-600"><Trash2 className="w-3.5 h-3.5" /></button>
                                </div>
                                <div className="grid grid-cols-2 gap-1.5">
                                  {q.options.map((opt, oi) => (
                                    <div key={oi} className="flex items-center gap-1">
                                      <input type="radio" name={`c_${q.id}`} checked={q.correctIndex === oi} onChange={() => updateQuizQuestion(mod.id, q.id, { correctIndex: oi })} />
                                      <input value={opt} onChange={(e) => { const next = [...q.options]; next[oi] = e.target.value; updateQuizQuestion(mod.id, q.id, { options: next }); }} className="flex-1 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px]" />
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: NOTEBOOKLM MEDIA LAB (VISUAL FIGURES + AUDIO PODCAST + VIDEO OVERVIEW) */}
          {tab === 'media' && (
            <div className="space-y-4">
              <div
                className={`flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-xl border text-xs ${
                  readySources.length > 0
                    ? 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                    : 'bg-amber-50/80 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200'
                }`}
              >
                <div className="flex items-center gap-2 font-semibold">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    {readySources.length > 0
                      ? isAr
                        ? `مرتبط مباشرة بـ ${readySources.length} مصدر مرفوع/معطى — تُولَّد الدروس والأشكال والصوت والفيديو انطلاقاً منها`
                        : `Grounded in ${readySources.length} provided source(s) — lessons, figures, audio & video derive from them`
                      : isAr
                        ? 'لم تُرفق مصادر بعد — أضف ملفات أو فيديو أو روابط في تبويب "المصادر" لضمان التوليد من مصادرك حصراً'
                        : 'No sources attached yet — add files, videos or links in the Sources tab for strict source-grounded output'}
                  </span>
                </div>
                {readySources.length === 0 && (
                  <button
                    onClick={() => setTab('sources')}
                    className="px-3 py-1 rounded-full bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-bold"
                  >
                    {isAr ? 'الانتقال للمصادر' : 'Go to Sources'}
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Left: Audio Overview (Podcast & Narration) + Video Overview */}
              <div className="lg:col-span-6 space-y-4">
                {/* Audio Overview Card */}
                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Headphones className="w-4 h-4 text-[#0b57d0]" />
                      <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {isAr ? 'الملخص الصوتي / البودكاست (NotebookLM)' : 'Audio Overview & Lecture Voiceover'}
                      </h3>
                    </div>
                    <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-full text-[10px] font-bold">
                      <button
                        onClick={() => setAudioMode('podcast')}
                        className={`px-2.5 py-1 rounded-full ${audioMode === 'podcast' ? 'bg-white dark:bg-slate-900 text-[#0b57d0] shadow-sm' : 'text-slate-500'}`}
                      >
                        {isAr ? 'حوار ثنائي' : 'Podcast'}
                      </button>
                      <button
                        onClick={() => setAudioMode('narration')}
                        className={`px-2.5 py-1 rounded-full ${audioMode === 'narration' ? 'bg-white dark:bg-slate-900 text-[#0b57d0] shadow-sm' : 'text-slate-500'}`}
                      >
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
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          {isAr ? 'سيناريو الحوار الثنائي (قابل للتعديل)' : 'Dual-Host Dialogue Script (Editable)'}
                        </span>
                        <button
                          onClick={() => void handleGeneratePodcastScript()}
                          disabled={isGeneratingScript}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0b57d0] dark:text-sky-400 hover:underline disabled:opacity-50"
                        >
                          {isGeneratingScript ? <Loader2 className="w-3 h-3 animate-spin" /> : <RefreshCw className="w-3 h-3" />}
                          <span>{isAr ? 'توليد الحوار من المصادر' : 'Draft from Sources'}</span>
                        </button>
                      </div>
                      <div className="space-y-1.5 max-h-48 overflow-y-auto pe-1">
                        {podcastScript.map((line, i) => (
                          <div key={i} className="flex gap-2 items-start">
                            <span className={`px-2 py-1 rounded-lg text-[10px] font-bold shrink-0 mt-0.5 ${line.speaker === 'A' ? 'bg-blue-50 text-[#0b57d0] dark:bg-sky-950/60 dark:text-sky-300' : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'}`}>
                              {line.name || line.speaker}
                            </span>
                            <input
                              value={line.text}
                              onChange={(e) => {
                                const next = [...podcastScript];
                                next[i] = { ...next[i], text: e.target.value };
                                setPodcastScript(next);
                              }}
                              className="flex-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[11px] text-slate-900 dark:text-slate-100"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          {isAr ? 'نص الإلقاء الصوتي (قابل للتعديل)' : 'Single-Speaker Narration Script'}
                        </span>
                        <button
                          onClick={() => void handleGeneratePodcastScript('narration')}
                          disabled={isGeneratingScript}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0b57d0] dark:text-sky-400 hover:underline disabled:opacity-50"
                        >
                          {isGeneratingScript ? <Loader2 className="w-3 h-3 animate-spin" /> : <RefreshCw className="w-3 h-3" />}
                          <span>{isAr ? 'توليد النص من المصادر' : 'Draft from Sources'}</span>
                        </button>
                      </div>
                      <textarea
                        value={narrationText}
                        onChange={(e) => setNarrationText(e.target.value)}
                        rows={4}
                        placeholder={isAr ? 'اكتب نص المحاضرة أو اضغط "توليد النص من المصادر"…' : 'Enter lecture narration or click "Draft from Sources"…'}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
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
                      <span>{isGeneratingAudio ? (isAr ? 'جارٍ التوليد الصوتي…' : 'Synthesizing WAV…') : isAr ? 'توليد الصوت (WAV)' : 'Generate Audio (WAV)'}</span>
                    </button>
                    {audioBlobUrl && (
                      <>
                        <button
                          onClick={() => triggerBlobUrlDownload(audioBlobUrl, `${safeFileSlug}_audio.wav`)}
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-full border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>WAV</span>
                        </button>
                        <button
                          onClick={handleInsertAudioSlide}
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>{isAr ? 'إدراج كشريحة' : 'Add Audio Slide'}</span>
                        </button>
                      </>
                    )}
                  </div>

                  {audioBlobUrl && (
                    <audio controls src={audioBlobUrl} className="w-full h-9 rounded-lg" />
                  )}
                </div>

                {/* Cinetic Video Overview Studio */}
                <CineticVideoPanel
                  slides={builtDeck.slides.slice(0, 24)}
                  presentation={previewPresentation}
                  courseTitle={blueprint.title || aiTopic.trim() || (isAr ? 'مقرر تعليمي' : 'Course Film')}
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
                  safeSlug={safeFileSlug}
                  onRender={(cfg, mode, sb) => void handleGenerateVideoOverview(cfg, mode, sb)}
                  onDownloadUrl={triggerBlobUrlDownload}
                  onAudioGenerated={(dataUrl, blobUrl) => {
                    if (audioBlobUrl) URL.revokeObjectURL(audioBlobUrl);
                    setAudioDataUrl(dataUrl);
                    setAudioBlobUrl(blobUrl);
                  }}
                  onApplyHuashuStyle={(styleId: HuashuArtStyleId) => {
                    const styled = applyHuashuStyleToPresentation(previewPresentation, styleId);
                    onReplaceDeck(
                      styled.slides,
                      blueprint.title || aiTopic.trim() || (isAr ? 'مقرر جديد' : 'Custom Course'),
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
                      blueprint.title || aiTopic.trim() || (isAr ? 'مقرر جديد' : 'Custom Course'),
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
                      blueprint.title || aiTopic.trim() || (isAr ? 'مقرر جديد' : 'Custom Course'),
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

              {/* Right: Scientific Visual Figures Generator */}
              <div className="lg:col-span-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <ImageIcon className="w-4 h-4 text-emerald-600" />
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {isAr ? 'الصور والأشكال العلمية المتجهة' : 'Scientific Visual Figures'}
                    </h3>
                  </div>
                  <select
                    value={figureKindChoice}
                    onChange={(e) => setFigureKindChoice(e.target.value as ScientificFigureKind)}
                    className="px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                  >
                    {FIGURE_STYLE_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>{isAr ? opt.ar : opt.en}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-3 max-h-[540px] overflow-y-auto pe-1">
                  {blueprint.modules.map((mod, idx) => {
                    const busy = generatingFigureModId === mod.id;
                    const figUrl = mod.visualFigure
                      ? figureSpecToDataUrl({ ...mod.visualFigure, isRtl: isAr }, builtDeck.theme.accent, false)
                      : null;
                    return (
                      <div key={mod.id} className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                            {idx + 1}. {mod.title}
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {mod.visualFigure && (
                              <button
                                onClick={() =>
                                  triggerTextDownload(
                                    renderScientificFigureSvg({ ...mod.visualFigure!, isRtl: isAr }, builtDeck.theme.accent, false),
                                    `${safeFileSlug}_fig_${idx + 1}.svg`,
                                    'image/svg+xml;charset=utf-8'
                                  )
                                }
                                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                                title="Download SVG"
                              >
                                <Download className="w-3.5 h-3.5" />
                              </button>
                            )}
                            <button
                              onClick={() => void handleGenerateFigureForModule(mod)}
                              disabled={busy}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-[11px] font-semibold"
                            >
                              {busy ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                              <span>{mod.visualFigure ? (isAr ? 'إعادة توليد' : 'Regenerate') : isAr ? 'توليد شكل' : 'Generate Figure'}</span>
                            </button>
                          </div>
                        </div>
                        {figUrl ? (
                          <img src={figUrl} alt={mod.visualFigure!.title} className="w-full rounded-xl border border-slate-200/80 dark:border-slate-700 bg-white" />
                        ) : (
                          <div className="py-6 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-dashed border-slate-200 dark:border-slate-800 text-center text-[11px] text-slate-400">
                            {isAr ? 'اضغط "توليد شكل" لإنشاء مخطط علمي دقيق لهذه الوحدة يُدرج تلقائياً في الشرائح.' : 'Click "Generate Figure" to create a vector scientific diagram for this module.'}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            </div>
          )}

          {/* TAB 5: LIVE PREVIEW & EXPORT */}
          {tab === 'preview' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 h-full">
              <div className="lg:col-span-4 space-y-1.5 max-h-[520px] overflow-y-auto pe-1">
                {builtDeck.slides.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => setPreviewIdx(idx)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-start text-xs transition-colors border ${
                      idx === safePreviewIdx
                        ? 'bg-blue-50 dark:bg-sky-950/50 border-[#0b57d0] text-[#0b57d0] dark:text-sky-300 font-bold'
                        : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-slate-800 text-[10px] font-bold flex items-center justify-center shrink-0 tabular-nums">{idx + 1}</span>
                    <span className="truncate">{s.title}</span>
                  </button>
                ))}
              </div>

              <div className="lg:col-span-8 flex flex-col gap-3">
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 p-3 flex items-center justify-center min-h-[290px]">
                  {activePreviewDataUrl && (
                    <img src={activePreviewDataUrl} alt={builtDeck.slides[safePreviewIdx]?.title || 'Preview'} className="w-full max-h-[380px] object-contain rounded-xl shadow-md bg-white" />
                  )}
                </div>

                {builtDeck.slides[safePreviewIdx]?.notes && (
                  <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-800/40 text-xs text-slate-700 dark:text-amber-100">
                    <span className="font-bold">{isAr ? 'ملاحظات المحاضر / الإجابات: ' : 'Speaker Notes / Key: '}</span>
                    <span>{builtDeck.slides[safePreviewIdx].notes}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => triggerTextDownload(exportCourseSyllabusMarkdown(blueprint), `${safeFileSlug}_syllabus.md`, 'text/markdown;charset=utf-8')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-100"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{isAr ? 'خطة المقرر والمراجع (.md)' : 'Export Syllabus (.md)'}</span>
                  </button>
                  <button
                    onClick={() => triggerTextDownload(JSON.stringify(blueprint, null, 2), `${safeFileSlug}_course.json`, 'application/json;charset=utf-8')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-100"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{isAr ? 'حفظ المقرر (.json)' : 'Export JSON'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 shrink-0">
          <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
            {blueprint.modules.length > 0
              ? isAr
                ? `إجمالي الشرائح الجاهزة: ${builtDeck.slides.length} شريحة`
                : `Total editable slides ready: ${builtDeck.slides.length}`
              : isAr
                ? `أضف مصادرك ثم اضغط "توليد من المصادر" (${readySources.length} مصدر جاهز)`
                : `Attach sources then generate (${readySources.length} ready)`}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                if (blueprint.modules.length === 0) {
                  setStatusError(
                    isAr
                      ? 'لا توجد شرائح مولّدة بعد — أضف مصادرك وولّد المقرر أولاً (أو اختر نموذجاً جاهزاً).'
                      : 'No generated slides yet — attach your sources and generate first (or pick a template).'
                  );
                  setTab('sources');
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
              onClick={() => {
                if (blueprint.modules.length === 0) {
                  if (readySources.length > 0) {
                    void handleGenerateWithAi();
                  } else {
                    setStatusError(
                      isAr
                        ? 'أضف مصادرك في تبويب "المصادر" أو اختر نموذجاً يدوياً قبل إنشاء المقرر.'
                        : 'Add your sources in the Sources tab or load a template explicitly before building.'
                    );
                    setTab('sources');
                  }
                  return;
                }
                onReplaceDeck(builtDeck.slides, blueprint.title || aiTopic.trim() || (isAr ? 'مقرر جديد' : 'Custom Course'), builtDeck.theme);
                onClose();
              }}
              disabled={isGeneratingAi}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#0b57d0] hover:bg-[#0842a0] disabled:opacity-60 text-xs font-bold text-white whitespace-nowrap shrink-0"
            >
              {isGeneratingAi ? <Loader2 className="w-4 h-4 animate-spin shrink-0" /> : <GraduationCap className="w-4 h-4 shrink-0" />}
              <span>
                {blueprint.modules.length > 0
                  ? isAr
                    ? `إدراج المقرر الكامل (${builtDeck.slides.length} شريحة)`
                    : `Insert Full Course (${builtDeck.slides.length} Slides)`
                  : isAr
                    ? `توليد المقرر من مصادرك (${readySources.length})`
                    : `Generate from Sources (${readySources.length})`}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
