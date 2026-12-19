import JSZip from 'jszip';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  FileText,
  Film,
  Globe,
  GraduationCap,
  Layers,
  Link2,
  Loader2,
  Music,
  Plus,
  Sparkles,
  Trash2,
  Upload,
  X,
  Youtube,
} from 'lucide-react';
import React, { useMemo, useRef, useState } from 'react';
import { fetchJson } from '../core/apiClient';
import {
  AcademicLevel,
  buildCourseSlides,
  COURSE_FIELDS,
  COURSE_LEVELS,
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
  getCourseStats,
  getFieldLabel,
  getLevelSpec,
  isValidSafeExternalUrl,
  parseCourseFromRawText,
  STARTER_COURSE_TEMPLATES,
} from '../core/courseEngine';
import { renderSlideToSvg } from '../core/exportEngine';
import { THEMES } from '../core/templates';
import { Presentation, Slide, ThemeSpec } from '../core/types';

interface CourseStudioModalProps {
  presentation: Presentation;
  onReplaceDeck: (slides: Slide[], title: string, theme: ThemeSpec) => void;
  onAppendSlides: (slides: Slide[]) => void;
  onClose: () => void;
}

type CourseTab = 'setup' | 'sources' | 'builder' | 'preview';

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

export const CourseStudioModal: React.FC<CourseStudioModalProps> = ({
  presentation,
  onReplaceDeck,
  onAppendSlides,
  onClose,
}) => {
  const [tab, setTab] = useState<CourseTab>('setup');
  const [blueprint, setBlueprint] = useState<CourseBlueprint>(() =>
    JSON.parse(JSON.stringify(STARTER_COURSE_TEMPLATES[1])) as CourseBlueprint
  );
  const [customField, setCustomField] = useState('');
  const [aiTopic, setAiTopic] = useState('');
  const [moduleCount, setModuleCount] = useState(4);
  const [lessonsPerModule, setLessonsPerModule] = useState(2);

  // Build options
  const [includeOverview, setIncludeOverview] = useState(true);
  const [includeSyllabusTable, setIncludeSyllabusTable] = useState(true);
  const [includeGradingChart, setIncludeGradingChart] = useState(true);
  const [includeActivities, setIncludeActivities] = useState(true);
  const [includeQuizzes, setIncludeQuizzes] = useState(true);
  const [includeEquations, setIncludeEquations] = useState(true);
  const [includeEmbeddedMedia, setIncludeEmbeddedMedia] = useState(true);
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
  const [expandedModuleId, setExpandedModuleId] = useState<string | null>(
    STARTER_COURSE_TEMPLATES[1].modules[0]?.id ?? null
  );
  const [previewIdx, setPreviewIdx] = useState(0);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const isAr = blueprint.language === 'ar';

  const stats = useMemo(() => getCourseStats(blueprint), [blueprint]);

  const builtDeck = useMemo(
    () =>
      buildCourseSlides(blueprint, {
        includeOverview,
        includeSyllabusTable,
        includeGradingChart,
        includeActivities,
        includeQuizzes,
        includeEquations,
        includeEmbeddedMedia,
        includeReferences,
        canvasWidth: presentation.dimensions.width,
        canvasHeight: presentation.dimensions.height,
      }),
    [
      blueprint,
      includeOverview,
      includeSyllabusTable,
      includeGradingChart,
      includeActivities,
      includeQuizzes,
      includeEquations,
      includeEmbeddedMedia,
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

  const updateField = (nextField: string) => {
    setBlueprint((prev) => ({ ...prev, field: nextField }));
  };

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
      setBlueprint((prev) => ({
        ...prev,
        sources: [...prev.sources, newSource],
      }));
      setUrlInput('');
      setStatusInfo(isAr ? `تم استخراج محتوى "${newSource.title}".` : `Extracted "${newSource.title}".`);
    } catch (err) {
      // If server fetch fails on a YouTube/video link, still attach the link cleanly for embedding
      if (ytId) {
        const fallbackSource: CourseSourceItem = {
          id: createId('src'),
          kind: 'youtube',
          title: `YouTube Video (${ytId})`,
          location: raw,
          embedUrl: `https://www.youtube.com/embed/${ytId}`,
          content: `YouTube Video Source: ${raw}. Add transcript or key notes to enrich lesson slides.`,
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

        // 1. Plain text / subtitle / markup / code files -> read locally
        if (
          file.type.startsWith('text/') ||
          /\.(txt|md|markdown|csv|json|xml|html|htm|srt|vtt|tex|py|js|ts|sql|rtf)$/i.test(lower)
        ) {
          const text = (await file.text()).slice(0, 14000);
          setBlueprint((prev) => ({
            ...prev,
            sources: [
              ...prev.sources,
              {
                id: createId('src'),
                kind: 'file',
                title: file.name,
                location: file.name,
                durationOrSize: sizeLabel,
                content: text,
                status: 'ready',
              },
            ],
          }));
          continue;
        }

        // 2. Office XML packages (.pptx, .docx, .xlsx) -> extract locally via JSZip
        if (/\.(pptx|docx|xlsx)$/i.test(lower)) {
          try {
            const text = await extractTextFromOfficeZip(file);
            setBlueprint((prev) => ({
              ...prev,
              sources: [
                ...prev.sources,
                {
                  id: createId('src'),
                  kind: 'file',
                  title: file.name,
                  location: file.name,
                  durationOrSize: sizeLabel,
                  content: text || `Uploaded document: ${file.name}`,
                  status: 'ready',
                },
              ],
            }));
          } catch {
            setStatusError(`Could not unpack Office file: ${file.name}`);
          }
          continue;
        }

        // 3. Binary media (PDF, images, audio, video) -> server multimodal AI extraction
        if (file.size <= 15 * 1024 * 1024 && (file.type === 'application/pdf' || file.type.startsWith('image/') || file.type.startsWith('audio/') || file.type.startsWith('video/'))) {
          try {
            const b64 = await fileToBase64(file);
            const data = await fetchJson<{ title: string; kind: CourseSourceItem['kind']; content: string }>(
              '/api/courses/extract-file',
              {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  fileName: file.name,
                  mimeType: file.type,
                  dataBase64: b64,
                  language: blueprint.language,
                }),
              }
            );
            setBlueprint((prev) => ({
              ...prev,
              sources: [
                ...prev.sources,
                {
                  id: createId('src'),
                  kind: data.kind || detectSourceKind(file.name),
                  title: data.title || file.name,
                  location: file.name,
                  durationOrSize: sizeLabel,
                  content: data.content,
                  status: 'ready',
                },
              ],
            }));
          } catch (err) {
            setStatusError(
              err instanceof Error
                ? `${file.name}: ${err.message}`
                : `Failed to analyze ${file.name}`
            );
          }
          continue;
        }

        // Fallback metadata entry for very large or uncommon files
        setBlueprint((prev) => ({
          ...prev,
          sources: [
            ...prev.sources,
            {
              id: createId('src'),
              kind: detectSourceKind(file.name),
              title: file.name,
              location: file.name,
              durationOrSize: sizeLabel,
              content: `Attached source "${file.name}" (${sizeLabel}). Add transcript or summary notes below for detailed slide generation.`,
              status: 'ready',
            },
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
        {
          id: createId('src'),
          kind: 'text',
          title,
          location: 'Pasted Notes / Transcript',
          content: body.slice(0, 14000),
          status: 'ready',
        },
      ],
    }));
    setNoteTitle('');
    setNoteContent('');
    setStatusInfo(isAr ? `تمت إضافة "${title}".` : `Added "${title}".`);
  };

  const handleRemoveSource = (id: string) => {
    setBlueprint((prev) => ({
      ...prev,
      sources: prev.sources.filter((s) => s.id !== id),
    }));
  };

  // ==================== GENERATION HANDLERS ====================

  const handleBuildFromSourcesOffline = () => {
    const combined = blueprint.sources
      .map((s) => `# ${s.title}\n${s.content}`)
      .join('\n\n')
      .trim();
    const raw = combined || aiTopic.trim();
    if (!raw) {
      setStatusError(isAr ? 'أضف مصدراً أو اكتب موضوع المقرر أولاً.' : 'Add at least one source or enter a topic first.');
      return;
    }
    const parsed = parseCourseFromRawText(raw, {
      title: aiTopic.trim() || blueprint.title,
      level: blueprint.level,
      field: customField.trim() || blueprint.field,
      language: blueprint.language,
      instructor: blueprint.instructor,
      durationWeeks: blueprint.durationWeeks,
      sources: blueprint.sources,
    });
    setBlueprint(parsed);
    setExpandedModuleId(parsed.modules[0]?.id ?? null);
    setPreviewIdx(0);
    setTab('builder');
    setStatusError(null);
    setStatusInfo(
      isAr
        ? `تم تحويل المصادر مباشرة إلى ${parsed.modules.length} وحدات دراسية قابلة للتعديل.`
        : `Converted sources into ${parsed.modules.length} editable modules.`
    );
  };

  const handleGenerateWithAi = async () => {
    const topicText = aiTopic.trim() || blueprint.title.trim();
    if (!topicText && blueprint.sources.length === 0) {
      setStatusError(isAr ? 'اكتب عنوان المقرر أو أضف مصادر أولاً.' : 'Enter a course topic or attach sources first.');
      return;
    }

    setStatusError(null);
    setStatusInfo(null);
    setIsGeneratingAi(true);

    try {
      const effectiveField = customField.trim() || getFieldLabel(blueprint.field, blueprint.language === 'ar');
      const data = await fetchJson<{ course: Partial<CourseBlueprint> }>('/api/courses/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: topicText,
          level: blueprint.level,
          field: effectiveField,
          language: blueprint.language,
          instructor: blueprint.instructor,
          moduleCount,
          lessonsPerModule,
          includeEquations,
          includeQuizzes,
          includeActivities,
          sources: blueprint.sources.map((s) => ({
            title: s.title,
            kind: s.kind,
            location: s.location,
            content: s.content,
            embedUrl: s.embedUrl,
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
            objectives: Array.isArray(m.objectives) ? m.objectives : [],
            keyConcepts: Array.isArray(m.keyConcepts) ? m.keyConcepts : [],
            activity: m.activity || '',
            lessons: Array.isArray(m.lessons)
              ? m.lessons.map((l, lIdx) => ({
                  id: createId('lsn'),
                  title: l.title || `${isAr ? 'درس' : 'Lesson'} ${lIdx + 1}`,
                  bullets: Array.isArray(l.bullets) ? l.bullets : [],
                  example: l.example || '',
                  equation: l.equation || '',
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
        grading: Array.isArray(c.grading) && c.grading.length > 0 ? c.grading : blueprint.grading,
        references: Array.isArray(c.references) && c.references.length > 0 ? c.references : blueprint.references,
        modules,
        isRtl: blueprint.language === 'ar',
      };

      setBlueprint(nextBp);
      setExpandedModuleId(nextBp.modules[0]?.id ?? null);
      setPreviewIdx(0);
      setTab('preview');
      setStatusInfo(
        isAr
          ? `تم توليد مقرر "${nextBp.title}" بالكامل (${nextBp.modules.length} وحدات) جاهز للمراجعة والتصدير!`
          : `Generated complete course "${nextBp.title}" (${nextBp.modules.length} modules)!`
      );
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : 'AI course generation failed.');
    } finally {
      setIsGeneratingAi(false);
    }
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
        {
          id: createId('lsn'),
          title: isAr ? 'درس جديد' : 'New Lesson',
          bullets: [isAr ? 'نقطة شرح رئيسية.' : 'Key teaching point.'],
          speakerNotes: '',
        },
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
      modules: prev.modules.map((m) =>
        m.id === modId ? { ...m, lessons: [...m.lessons, newLesson] } : m
      ),
    }));
  };

  const updateLesson = (modId: string, lessonId: string, patch: Partial<CourseLesson>) => {
    setBlueprint((prev) => ({
      ...prev,
      modules: prev.modules.map((m) =>
        m.id === modId
          ? { ...m, lessons: m.lessons.map((l) => (l.id === lessonId ? { ...l, ...patch } : l)) }
          : m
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
      options: isAr
        ? ['الإجابة الصحيحة', 'خيار 2', 'خيار 3', 'خيار 4']
        : ['Correct answer', 'Option B', 'Option C', 'Option D'],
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
        m.id === modId
          ? { ...m, quiz: m.quiz.map((q) => (q.id === qId ? { ...q, ...patch } : q)) }
          : m
      ),
    }));
  };

  const deleteQuizQuestion = (modId: string, qId: string) => {
    setBlueprint((prev) => ({
      ...prev,
      modules: prev.modules.map((m) =>
        m.id === modId ? { ...m, quiz: m.quiz.filter((q) => q.id !== qId) } : m
      ),
    }));
  };

  const safeFileSlug = (blueprint.code || blueprint.title || 'course').replace(/[^a-zA-Z0-9\u0600-\u06FF_-]+/g, '_');

  return (
    <div className="fixed inset-0 z-[120] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5">
      <div
        className="w-full max-w-[1200px] h-[90vh] max-h-[820px] rounded-[28px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 shadow-2xl flex flex-col overflow-hidden"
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
                {isAr ? 'استوديو المقررات الدراسية الشامل' : 'Full Course & Curriculum Studio'}
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate tabular-nums">
                {isAr
                  ? `${stats.modules} وحدات · ${stats.lessons} دروس · ${stats.quizzes} أسئلة · ${stats.sources} مصادر · ${builtDeck.slides.length} شريحة جاهزة`
                  : `${stats.modules} modules · ${stats.lessons} lessons · ${stats.quizzes} quiz items · ${stats.sources} sources · ${builtDeck.slides.length} slides`}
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
              ['setup', isAr ? '١. الإعداد والنماذج' : '1. Setup & Templates', GraduationCap],
              ['sources', isAr ? `٢. المصادر (${stats.sources})` : `2. Sources (${stats.sources})`, Layers],
              ['builder', isAr ? '٣. الذكاء والمحرّر' : '3. AI & Builder', Sparkles],
              ['preview', isAr ? `٤. المعاينة (${builtDeck.slides.length})` : `4. Preview (${builtDeck.slides.length})`, BookOpen],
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
          {/* TAB 1: SETUP & TEMPLATES */}
          {tab === 'setup' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7 space-y-5">
                {/* Academic Level */}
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
                          <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                            {isAr ? lv.labelAr : lv.labelEn}
                          </div>
                          <div className="text-[10px] font-medium text-[#0b57d0] dark:text-sky-400 mt-0.5">
                            {isAr ? lv.gradesAr : lv.gradesEn}
                          </div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                            {isAr ? lv.descriptionAr : lv.descriptionEn}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Metadata Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/80 dark:border-slate-800">
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      {isAr ? 'عنوان المقرر' : 'Course Title'}
                    </label>
                    <input
                      value={blueprint.title}
                      onChange={(e) => setBlueprint((p) => ({ ...p, title: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium text-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      {isAr ? 'المجال / التخصص' : 'Field / Discipline'}
                    </label>
                    <select
                      value={blueprint.field}
                      onChange={(e) => updateField(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
                    >
                      {COURSE_FIELDS.map((f) => (
                        <option key={f.id} value={f.id}>
                          {isAr ? f.labelAr : f.labelEn}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      {isAr ? 'أو تخصص مخصص' : 'Or Custom Field'}
                    </label>
                    <input
                      value={customField}
                      onChange={(e) => setCustomField(e.target.value)}
                      placeholder={isAr ? 'مثال: الذكاء الاصطناعي الطبي' : 'e.g. Biomedical AI'}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      {isAr ? 'لغة المقرر' : 'Language'}
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {([
                        ['ar', 'العربية'],
                        ['en', 'English'],
                        ['fr', 'Français'],
                      ] as [CourseLanguage, string][]).map(([lang, lbl]) => (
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
                    <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      {isAr ? 'رمز المقرر' : 'Course Code'}
                    </label>
                    <input
                      value={blueprint.code}
                      onChange={(e) => setBlueprint((p) => ({ ...p, code: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono text-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      {isAr ? 'الأستاذ / القسم' : 'Instructor / Dept.'}
                    </label>
                    <input
                      value={blueprint.instructor}
                      onChange={(e) => setBlueprint((p) => ({ ...p, instructor: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      {isAr ? 'تصميم الشرائح' : 'Visual Theme'}
                    </label>
                    <select
                      value={blueprint.themeId}
                      onChange={(e) => setBlueprint((p) => ({ ...p, themeId: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
                    >
                      {THEMES.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Slide Structure Toggles */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/80 dark:border-slate-800">
                  <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200 mb-2.5">
                    {isAr ? 'مكونات المقرر المولّد' : 'Included Course Sections'}
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                    {[
                      [includeOverview, setIncludeOverview, isAr ? 'نظرة وأهداف' : 'Overview'],
                      [includeSyllabusTable, setIncludeSyllabusTable, isAr ? 'جدول الخطة' : 'Syllabus Table'],
                      [includeGradingChart, setIncludeGradingChart, isAr ? 'توزيع الدرجات' : 'Grading Chart'],
                      [includeActivities, setIncludeActivities, isAr ? 'الأنشطة العملية' : 'Activities'],
                      [includeQuizzes, setIncludeQuizzes, isAr ? 'الاختبارات' : 'Quizzes'],
                      [includeEquations, setIncludeEquations, isAr ? 'المعادلات' : 'Equations'],
                      [includeEmbeddedMedia, setIncludeEmbeddedMedia, isAr ? 'الفيديو والوسائط' : 'Video Embeds'],
                      [includeReferences, setIncludeReferences, isAr ? 'المراجع' : 'References'],
                    ].map(([val, setter, label], idx) => (
                      <label
                        key={idx}
                        className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 cursor-pointer"
                      >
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
                        <div className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-1.5">
                          {tpl.title}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                          {tpl.description}
                        </div>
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
                {/* Upload any file */}
                <div className="p-4 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-950/40 text-center space-y-2">
                  <Upload className="w-7 h-7 text-[#0b57d0] mx-auto" />
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {isAr ? 'رفع ملفات من جميع الأنواع' : 'Upload Files of Any Type'}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                    {isAr
                      ? 'PDF، عروض PPTX، مستندات DOCX، جداول XLSX/CSV، صور، صوتيات (MP3/WAV)، فيديو (MP4/WebM)، ملفات ترجمة (SRT/VTT)، Markdown ونصوص.'
                      : 'PDF, PPTX, DOCX, XLSX/CSV, images, audio (MP3/WAV), video (MP4/WebM), captions (SRT/VTT), Markdown, LaTeX & plain text.'}
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    className="hidden"
                    onChange={(e) => handleUploadFiles(e.target.files)}
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploadingFile}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0b57d0] hover:bg-[#0842a0] disabled:opacity-60 text-white text-xs font-semibold"
                  >
                    {isUploadingFile ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                    <span>{isUploadingFile ? (isAr ? 'جارٍ التحليل…' : 'Analyzing…') : isAr ? 'اختيار الملفات' : 'Choose Files'}</span>
                  </button>
                </div>

                {/* YouTube / Video / Website URL */}
                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-100">
                    <Link2 className="w-4 h-4 text-[#0b57d0]" />
                    <span>{isAr ? 'رابط يوتيوب أو فيديو أو موقع إلكتروني' : 'YouTube, Video or Website URL'}</span>
                  </div>
                  <div className="flex gap-2">
                    <input
                      value={urlInput}
                      onChange={(e) => setUrlInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') void handleAddUrlSource();
                      }}
                      placeholder="https://www.youtube.com/watch?v=...  |  https://example.edu/article"
                      dir="ltr"
                      className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
                    />
                    <button
                      onClick={() => void handleAddUrlSource()}
                      disabled={isAddingUrl || !urlInput.trim()}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 dark:bg-sky-600 hover:bg-slate-800 dark:hover:bg-sky-500 disabled:opacity-50 text-white text-xs font-semibold whitespace-nowrap shrink-0"
                    >
                      {isAddingUrl ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
                      <span>{isAr ? 'استخراج' : 'Extract'}</span>
                    </button>
                  </div>
                </div>

                {/* Paste notes / transcript */}
                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-100">
                    <FileText className="w-4 h-4 text-emerald-600" />
                    <span>{isAr ? 'لصق نصوص / تفريغ فيديو / منهج' : 'Paste Text, Transcript or Syllabus'}</span>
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
                    placeholder={isAr ? 'الصق هنا نص محاضرة، كتاب، تفريغ يوتيوب أو خطة مقرر…' : 'Paste lecture notes, book excerpts, video transcript or outline…'}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100 resize-none"
                  />
                  <button
                    onClick={handleAddNoteSource}
                    disabled={!noteContent.trim()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-semibold"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{isAr ? 'إضافة النص كمصدر' : 'Add Text Source'}</span>
                  </button>
                </div>
              </div>

              {/* Attached sources list */}
              <div className="lg:col-span-6 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {isAr ? `المصادر المرفقة (${blueprint.sources.length})` : `Attached Sources (${blueprint.sources.length})`}
                  </h3>
                  {blueprint.sources.length > 0 && (
                    <button
                      onClick={() => setTab('builder')}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0b57d0] dark:text-sky-400 hover:underline"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{isAr ? 'الانتقال لتوليد المقرر ←' : 'Go to Generator →'}</span>
                    </button>
                  )}
                </div>

                {blueprint.sources.length === 0 ? (
                  <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/30 text-center text-xs text-slate-500 dark:text-slate-400">
                    {isAr
                      ? 'لا توجد مصادر مرفقة بعد. يمكنك إضافة ملفات أو روابط يوتيوب/مواقع، أو المتابعة مباشرة لتوليد المقرر بالذكاء الاصطناعي.'
                      : 'No sources attached yet. Upload files, add YouTube/web links, paste notes, or jump straight to AI generation.'}
                  </div>
                ) : (
                  <div className="space-y-2.5 max-h-[470px] overflow-y-auto pe-1">
                    {blueprint.sources.map((src) => (
                      <div
                        key={src.id}
                        className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-1.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            {sourceIcon(src.kind)}
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                                {src.title}
                              </div>
                              <div className="text-[10px] text-slate-400 flex items-center gap-2 truncate">
                                <span className="uppercase">{src.kind}</span>
                                {src.durationOrSize && <span>· {src.durationOrSize}</span>}
                                {isValidSafeExternalUrl(src.location) && (
                                  <span className="inline-flex items-center gap-0.5 text-sky-600 dark:text-sky-400">
                                    <ExternalLink className="w-2.5 h-2.5" />
                                    <span>URL</span>
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          <button
                            onClick={() => handleRemoveSource(src.id)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 shrink-0"
                            title="Remove"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                          {src.content}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: AI GENERATOR & SCRATCH BUILDER */}
          {tab === 'builder' && (
            <div className="space-y-5">
              {/* AI & Offline Conversion Bar */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                    <Sparkles className="w-4 h-4 text-[#0b57d0]" />
                    <span>{isAr ? 'توليد مقرر متكامل بالذكاء الاصطناعي أو من مصادرك' : 'AI Course Architect & Source Converter'}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-300">
                    <label className="flex items-center gap-1.5">
                      <span>{isAr ? 'الوحدات:' : 'Modules:'}</span>
                      <select
                        value={moduleCount}
                        onChange={(e) => setModuleCount(Number(e.target.value))}
                        className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                      >
                        {[2, 3, 4, 5, 6, 8].map((n) => (
                          <option key={n} value={n}>{n}</option>
                        ))}
                      </select>
                    </label>
                    <label className="flex items-center gap-1.5">
                      <span>{isAr ? 'دروس/وحدة:' : 'Lessons/mod:'}</span>
                      <select
                        value={lessonsPerModule}
                        onChange={(e) => setLessonsPerModule(Number(e.target.value))}
                        className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                      >
                        {[1, 2, 3].map((n) => (
                          <option key={n} value={n}>{n}</option>
                        ))}
                      </select>
                    </label>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    value={aiTopic}
                    onChange={(e) => setAiTopic(e.target.value)}
                    placeholder={
                      isAr
                        ? 'اكتب موضوع المقرر أو اتركه فارغاً للاعتماد على المصادر المرفقة…'
                        : 'Describe the course topic (or leave blank to synthesize attached sources)…'
                    }
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
                  />
                  <button
                    onClick={() => void handleGenerateWithAi()}
                    disabled={isGeneratingAi}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0b57d0] hover:bg-[#0842a0] disabled:opacity-60 text-white text-xs font-bold whitespace-nowrap shrink-0"
                  >
                    {isGeneratingAi ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                    <span>{isGeneratingAi ? (isAr ? 'جارٍ التوليد…' : 'Generating…') : isAr ? 'توليد بالذكاء الاصطناعي' : 'Generate with AI'}</span>
                  </button>
                  <button
                    onClick={handleBuildFromSourcesOffline}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-semibold whitespace-nowrap shrink-0"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>{isAr ? 'تحويل فوري من المصادر' : 'Quick Parse Sources'}</span>
                  </button>
                </div>
              </div>

              {/* Objectives Editor */}
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    {isAr ? 'مخرجات التعلم والأهداف العامة (سطر لكل هدف)' : 'Course Learning Objectives (one per line)'}
                  </h4>
                </div>
                <textarea
                  value={blueprint.objectives.join('\n')}
                  onChange={(e) =>
                    setBlueprint((p) => ({
                      ...p,
                      objectives: e.target.value.split('\n').map((s) => s.trimStart()),
                    }))
                  }
                  rows={3}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
                />
              </div>

              {/* Modules Accordion Editor */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {isAr ? `الوحدات والدروس (${blueprint.modules.length})` : `Modules & Lessons (${blueprint.modules.length})`}
                  </h4>
                  <button
                    onClick={addModule}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{isAr ? 'إضافة وحدة' : 'Add Module'}</span>
                  </button>
                </div>

                {blueprint.modules.map((mod, mIdx) => {
                  const open = expandedModuleId === mod.id;
                  return (
                    <div
                      key={mod.id}
                      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
                    >
                      <div
                        className="flex items-center justify-between gap-2 px-4 py-3 bg-slate-50/70 dark:bg-slate-950/40 cursor-pointer"
                        onClick={() => setExpandedModuleId(open ? null : mod.id)}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-50 dark:bg-sky-950/60 text-[#0b57d0] dark:text-sky-300 shrink-0">
                            {mIdx + 1}
                          </span>
                          <span className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                            {mod.title}
                          </span>
                          <span className="text-[10px] text-slate-400 shrink-0">({mod.weekLabel})</span>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteModule(mod.id);
                            }}
                            disabled={blueprint.modules.length <= 1}
                            className="p-1 rounded-lg text-slate-400 hover:text-rose-600 disabled:opacity-30"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                          {open ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                        </div>
                      </div>

                      {open && (
                        <div className="p-4 space-y-4 border-t border-slate-200/80 dark:border-slate-800">
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            <input
                              value={mod.title}
                              onChange={(e) => updateModule(mod.id, { title: e.target.value })}
                              className="sm:col-span-2 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-semibold text-slate-900 dark:text-slate-100"
                              placeholder={isAr ? 'عنوان الوحدة' : 'Module Title'}
                            />
                            <input
                              value={mod.weekLabel}
                              onChange={(e) => updateModule(mod.id, { weekLabel: e.target.value })}
                              className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
                              placeholder={isAr ? 'الأسبوع' : 'Weeks'}
                            />
                            <input
                              value={mod.summary}
                              onChange={(e) => updateModule(mod.id, { summary: e.target.value })}
                              className="sm:col-span-3 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
                              placeholder={isAr ? 'ملخص الوحدة' : 'Module Summary'}
                            />
                          </div>

                          {/* Lessons */}
                          <div className="space-y-2.5">
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                                {isAr ? 'الدروس' : 'Lessons'}
                              </span>
                              <button
                                onClick={() => addLesson(mod.id)}
                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0b57d0] dark:text-sky-400 hover:underline"
                              >
                                <Plus className="w-3 h-3" />
                                <span>{isAr ? 'إضافة درس' : 'Add Lesson'}</span>
                              </button>
                            </div>
                            {mod.lessons.map((lesson) => (
                              <div
                                key={lesson.id}
                                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/80 dark:border-slate-800 space-y-2"
                              >
                                <div className="flex gap-2">
                                  <input
                                    value={lesson.title}
                                    onChange={(e) => updateLesson(mod.id, lesson.id, { title: e.target.value })}
                                    className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-900 dark:text-slate-100"
                                  />
                                  <button
                                    onClick={() => deleteLesson(mod.id, lesson.id)}
                                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                                <textarea
                                  value={lesson.bullets.join('\n')}
                                  onChange={(e) =>
                                    updateLesson(mod.id, lesson.id, {
                                      bullets: e.target.value.split('\n'),
                                    })
                                  }
                                  rows={3}
                                  placeholder={isAr ? 'نقاط الدرس (سطر لكل نقطة)' : 'Lesson bullets (one per line)'}
                                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
                                />
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                  <input
                                    value={lesson.example || ''}
                                    onChange={(e) => updateLesson(mod.id, lesson.id, { example: e.target.value })}
                                    placeholder={isAr ? 'مثال تطبيقي' : 'Worked example'}
                                    className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
                                  />
                                  <input
                                    value={lesson.equation || ''}
                                    onChange={(e) => updateLesson(mod.id, lesson.id, { equation: e.target.value })}
                                    dir="ltr"
                                    placeholder="LaTeX equation (optional)"
                                    className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono text-slate-900 dark:text-slate-100"
                                  />
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Activity */}
                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                              {isAr ? 'النشاط التطبيقي / ورشة العمل' : 'Hands-on Activity'}
                            </label>
                            <input
                              value={mod.activity}
                              onChange={(e) => updateModule(mod.id, { activity: e.target.value })}
                              className="w-full px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
                            />
                          </div>

                          {/* Quiz */}
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                                {isAr ? `أسئلة التقييم (${mod.quiz.length})` : `Quiz Questions (${mod.quiz.length})`}
                              </span>
                              <button
                                onClick={() => addQuizQuestion(mod.id)}
                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0b57d0] dark:text-sky-400 hover:underline"
                              >
                                <Plus className="w-3 h-3" />
                                <span>{isAr ? 'إضافة سؤال' : 'Add Question'}</span>
                              </button>
                            </div>
                            {mod.quiz.map((q) => (
                              <div
                                key={q.id}
                                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/80 dark:border-slate-800 space-y-2"
                              >
                                <div className="flex gap-2">
                                  <input
                                    value={q.question}
                                    onChange={(e) => updateQuizQuestion(mod.id, q.id, { question: e.target.value })}
                                    className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-900 dark:text-slate-100"
                                  />
                                  <button
                                    onClick={() => deleteQuizQuestion(mod.id, q.id)}
                                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                                  {q.options.map((opt, oi) => (
                                    <div key={oi} className="flex items-center gap-1.5">
                                      <input
                                        type="radio"
                                        name={`correct_${q.id}`}
                                        checked={q.correctIndex === oi}
                                        onChange={() => updateQuizQuestion(mod.id, q.id, { correctIndex: oi })}
                                        className="accent-emerald-600"
                                      />
                                      <input
                                        value={opt}
                                        onChange={(e) => {
                                          const nextOpts = [...q.options];
                                          nextOpts[oi] = e.target.value;
                                          updateQuizQuestion(mod.id, q.id, { options: nextOpts });
                                        }}
                                        className="flex-1 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] text-slate-900 dark:text-slate-100"
                                      />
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

          {/* TAB 4: LIVE PREVIEW & EXPORT */}
          {tab === 'preview' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 h-full">
              {/* Slide list */}
              <div className="lg:col-span-4 space-y-1.5 max-h-[500px] overflow-y-auto pe-1">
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
                    <span className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-slate-800 text-[10px] font-bold flex items-center justify-center shrink-0 tabular-nums">
                      {idx + 1}
                    </span>
                    <span className="truncate">{s.title}</span>
                  </button>
                ))}
              </div>

              {/* Main slide preview */}
              <div className="lg:col-span-8 flex flex-col gap-3">
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 p-3 flex items-center justify-center min-h-[290px]">
                  {activePreviewDataUrl && (
                    <img
                      src={activePreviewDataUrl}
                      alt={builtDeck.slides[safePreviewIdx]?.title || 'Slide preview'}
                      className="w-full max-h-[380px] object-contain rounded-xl shadow-md bg-white"
                    />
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
                    onClick={() =>
                      triggerTextDownload(
                        exportCourseSyllabusMarkdown(blueprint),
                        `${safeFileSlug}_syllabus.md`,
                        'text/markdown;charset=utf-8'
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{isAr ? 'تحميل الخطة (.md)' : 'Export Syllabus (.md)'}</span>
                  </button>
                  <button
                    onClick={() =>
                      triggerTextDownload(
                        JSON.stringify(blueprint, null, 2),
                        `${safeFileSlug}_course.json`,
                        'application/json;charset=utf-8'
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{isAr ? 'حفظ المقرر (.json)' : 'Export JSON'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 shrink-0">
          <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
            {isAr
              ? `إجمالي الشرائح القابلة للتعديل: ${builtDeck.slides.length} شريحة`
              : `Total editable slides ready: ${builtDeck.slides.length}`}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onAppendSlides(builtDeck.slides);
                onClose();
              }}
              className="px-4 py-2 rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap shrink-0"
            >
              {isAr ? 'إضافة للعرض الحالي' : 'Append to Deck'}
            </button>
            <button
              onClick={() => {
                onReplaceDeck(builtDeck.slides, blueprint.title, builtDeck.theme);
                onClose();
              }}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#0b57d0] hover:bg-[#0842a0] text-xs font-bold text-white whitespace-nowrap shrink-0"
            >
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>{isAr ? `إنشاء المقرر الكامل (${builtDeck.slides.length} شريحة)` : `Build Full Course (${builtDeck.slides.length} Slides)`}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
