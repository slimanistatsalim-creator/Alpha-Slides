import React, { useEffect, useMemo, useState } from 'react';
import {
  Briefcase,
  Globe,
  Image as ImageIcon,
  LayoutGrid,
  LayoutTemplate,
  Link2,
  Loader2,
  Maximize2,
  Minimize2,
  Palette,
  RefreshCw,
  Search,
  Sparkles,
  Sticker,
  Type,
  Upload,
  Wand2,
  X,
} from 'lucide-react';
import { fetchJson } from '../core/apiClient';
import {
  fetchImageUrlAsDataUrl,
  FREE_IMAGE_ENGINE_OPTIONS,
  FreeImageEngineId,
  generateTopicImageDataUrl,
  searchWebImages,
  WebImageSearchResult,
} from '../core/topicImageClient';
import {
  buildCanvaAiSlide,
  buildThemeFromCanvaPalette,
  CanvaMagicPalettePayload,
  CanvaMagicSlidePayload,
} from '../core/canvaAiBuilder';
import {
  CANVA_BG_GRADIENTS,
  CANVA_COLOR_PALETTES,
  CANVA_FONT_COMBOS,
  CANVA_SLIDE_TEMPLATES,
  CANVA_STICKERS,
  CANVA_STOCK_PHOTOS,
  CanvaBgGradient,
  CanvaColorPalette,
  CanvaSlideTemplate,
  CanvaSticker,
  FONT_FAMILY_GROUPS,
  FontComboSpec,
  MAGIC_RESIZE_PRESETS,
  MagicResizePreset,
  SHAPE_CATALOG_ITEMS,
} from '../core/canvaCatalog';
import { SLIDE_LAYOUTS } from '../core/layouts';
import { buildShapeSvgInner } from '../core/shapeGeometry';
import {
  BrandKit,
  ImageFrameShape,
  ShapeKind,
  Slide,
  SlideDimensions,
  SlideLayoutKind,
  ThemeSpec,
} from '../core/types';

export type CanvaDrawerTab = 'ai' | 'templates' | 'layouts' | 'elements' | 'text' | 'photos' | 'brand';

interface CanvaStudioDrawerProps {
  brandKit: BrandKit;
  activeSlide: Slide;
  dimensions: SlideDimensions;
  width?: number;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
  onUpdateBrandKit: (next: BrandKit) => void;
  onApplyBrandKitToSlide: () => void;
  onStampBrandLogo: () => void;
  onShufflePalette: (palette: CanvaColorPalette) => void;
  onApplyLayout: (layout: SlideLayoutKind) => void;
  onInsertCanvaSlideTemplate: (tpl: CanvaSlideTemplate) => void;
  onInsertGeneratedSlides: (slides: Slide[], title?: string, theme?: ThemeSpec) => void;
  onReplaceWithGeneratedDeck: (slides: Slide[], title: string, theme?: ThemeSpec) => void;
  onReplaceActiveSlide: (slide: Slide) => void;
  onAddShape: (kind: ShapeKind) => void;
  onInsertSticker: (sticker: CanvaSticker) => void;
  onInsertFramedPhoto: (frame: ImageFrameShape) => void;
  onInsertFontCombo: (combo: FontComboSpec) => void;
  onInsertFontSample: (fontFamily: string) => void;
  onInsertPhoto: (src: string, alt: string) => void;
  onSetBackgroundPhoto: (src: string) => void;
  onOpenDiagramStudio?: () => void;
  onApplyBgGradient?: (gradient: CanvaBgGradient) => void;
  onMagicResize?: (preset: MagicResizePreset) => void;
  requestedTab?: { tab: CanvaDrawerTab; nonce: number } | null;
  onClose: () => void;
}

const TABS: { id: CanvaDrawerTab; label: string; icon: React.ReactNode }[] = [
  { id: 'ai', label: 'AI Magic', icon: <Wand2 className="w-3.5 h-3.5" /> },
  { id: 'templates', label: 'Templates', icon: <LayoutTemplate className="w-3.5 h-3.5" /> },
  { id: 'layouts', label: 'Layouts', icon: <LayoutGrid className="w-3.5 h-3.5" /> },
  { id: 'elements', label: 'Elements', icon: <Sticker className="w-3.5 h-3.5" /> },
  { id: 'text', label: 'Text', icon: <Type className="w-3.5 h-3.5" /> },
  { id: 'photos', label: 'Photos', icon: <ImageIcon className="w-3.5 h-3.5" /> },
  { id: 'brand', label: 'Brand', icon: <Briefcase className="w-3.5 h-3.5" /> },
];

const CANVA_AI_PRESETS = [
  { id: 'gemini_modern', label: 'Gemini Sky Clean' },
  { id: 'bento_tech', label: 'Neon Midnight Bento' },
  { id: 'editorial_luxury', label: 'Travertine Editorial Luxury' },
  { id: 'arabic_royal', label: 'Royal Sandstone (Arabic RTL)' },
  { id: 'botanical_esg', label: 'Botanical Sage ESG' },
  { id: 'bold_pitch', label: 'Electric Indigo Pitch' },
];

const CANVA_AI_QUICK_PROMPTS = [
  {
    label: 'عرض متكامل (20 شريحة)',
    prompt: 'تصميم عرض تقديمي متكامل بأسلوب كانفا حول التحول الرقمي والنمو الاستراتيجي مع بطاقات Bento ورسوم إحصائية',
    style: 'arabic_royal',
    count: 20,
    lang: 'Arabic',
  },
  {
    label: 'Bento SaaS (10 Slides)',
    prompt: 'Visual SaaS product showcase with Bento KPI cards, adoption metrics chart, and timeline flow',
    style: 'gemini_modern',
    count: 10,
    lang: 'English',
  },
  {
    label: 'Editorial Cover (1 Slide)',
    prompt: 'Luxury architectural brand flagship lookbook cover with serene stone minimalism',
    style: 'editorial_luxury',
    count: 1,
    lang: 'Auto',
  },
  {
    label: 'تقرير إحصائي (35 شريحة)',
    prompt: 'تقرير استراتيجي وإحصائي شامل متعدد الفصول حول أداء الأسواق والذكاء الاصطناعي مع بيانات ومقارنات',
    style: 'gemini_modern',
    count: 35,
    lang: 'Arabic',
  },
];

const FRAME_ITEMS: { shape: ImageFrameShape; label: string }[] = [
  { shape: 'rounded', label: 'Rounded' },
  { shape: 'squircle', label: 'Squircle' },
  { shape: 'pill', label: 'Pill' },
  { shape: 'circle', label: 'Circle' },
  { shape: 'arch', label: 'Arch' },
  { shape: 'hexagon', label: 'Hexagon' },
  { shape: 'diamond', label: 'Diamond' },
  { shape: 'star', label: 'Star' },
];

export const CanvaStudioDrawer: React.FC<CanvaStudioDrawerProps> = ({
  brandKit,
  activeSlide,
  dimensions,
  width = 288,
  isExpanded = false,
  onToggleExpand,
  onUpdateBrandKit,
  onApplyBrandKitToSlide,
  onStampBrandLogo,
  onShufflePalette,
  onApplyLayout,
  onInsertCanvaSlideTemplate,
  onInsertGeneratedSlides,
  onReplaceWithGeneratedDeck,
  onReplaceActiveSlide,
  onAddShape,
  onInsertSticker,
  onInsertFramedPhoto,
  onInsertFontCombo,
  onInsertFontSample,
  onInsertPhoto,
  onSetBackgroundPhoto,
  onOpenDiagramStudio,
  onApplyBgGradient,
  onMagicResize,
  requestedTab,
  onClose,
}) => {
  const [tab, setTab] = useState<CanvaDrawerTab>('ai');
  const [query, setQuery] = useState('');
  const [templateCat, setTemplateCat] = useState<string>('All');
  const [stickerCat, setStickerCat] = useState<string>('All');
  const [photoCat, setPhotoCat] = useState<string>('All');

  // Topic AI Image + Web Search + Direct URL Fetch state (Photos tab)
  const [topicImgPrompt, setTopicImgPrompt] = useState('');
  const [topicImgAspect, setTopicImgAspect] = useState<'16:9' | '1:1' | '9:16'>('16:9');
  const [topicImgEngine, setTopicImgEngine] = useState<FreeImageEngineId>('auto');
  const [isGeneratingTopicImg, setIsGeneratingTopicImg] = useState(false);
  const [generatedTopicImg, setGeneratedTopicImg] = useState<{
    dataUrl: string;
    prompt: string;
    provider: string;
  } | null>(null);
  const [webImgQuery, setWebImgQuery] = useState('');
  const [webImgUrlInput, setWebImgUrlInput] = useState('');
  const [webImgResults, setWebImgResults] = useState<WebImageSearchResult[]>([]);
  const [isSearchingWebImgs, setIsSearchingWebImgs] = useState(false);
  const [busyWebImgId, setBusyWebImgId] = useState<string | null>(null);
  const [photoToolError, setPhotoToolError] = useState<string | null>(null);

  useEffect(() => {
    if (requestedTab?.tab) {
      setTab(requestedTab.tab);
    }
  }, [requestedTab]);

  useEffect(() => {
    if (tab === 'photos' && activeSlide?.title) {
      if (!topicImgPrompt.trim()) setTopicImgPrompt(activeSlide.title);
      if (!webImgQuery.trim()) setWebImgQuery(activeSlide.title);
    }
  }, [tab, activeSlide?.id]);

  // Canva AI Magic Design State
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiStyle, setAiStyle] = useState('gemini_modern');
  const [aiLanguage, setAiLanguage] = useState('Auto');
  const [aiSlideCount, setAiSlideCount] = useState(5);
  const [aiApplyMode, setAiApplyMode] = useState<'insert' | 'replace'>('insert');
  const [useBrandKitColors, setUseBrandKitColors] = useState(false);
  const [remixLayout, setRemixLayout] = useState('Auto');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiProgress, setAiProgress] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiStatusNote, setAiStatusNote] = useState<string | null>(null);

  const handleGenerateTopicPhoto = async () => {
    const prompt = topicImgPrompt.trim() || activeSlide?.title || '';
    if (!prompt) return;
    setPhotoToolError(null);
    setIsGeneratingTopicImg(true);
    try {
      const res = await generateTopicImageDataUrl({
        topic: prompt,
        aspectRatio: topicImgAspect,
        imageEngine: topicImgEngine,
      });
      setGeneratedTopicImg({
        dataUrl: res.dataUrl,
        prompt,
        provider: res.provider,
      });
    } catch (err) {
      setPhotoToolError(err instanceof Error ? err.message : 'Failed to generate topic image.');
    } finally {
      setIsGeneratingTopicImg(false);
    }
  };

  const handleSearchWebPhotos = async (overrideQuery?: string) => {
    const q = (overrideQuery ?? webImgQuery).trim() || activeSlide?.title || '';
    if (!q) return;
    setPhotoToolError(null);
    setIsSearchingWebImgs(true);
    try {
      const list = await searchWebImages({ query: q, limit: 10 });
      setWebImgResults(list);
      if (list.length === 0) {
        setPhotoToolError('No matching web photos found. Try broader keywords.');
      }
    } catch (err) {
      setPhotoToolError(err instanceof Error ? err.message : 'Internet image search failed.');
    } finally {
      setIsSearchingWebImgs(false);
    }
  };

  const handleUseWebPhoto = async (
    item: WebImageSearchResult,
    mode: 'insert' | 'bg'
  ) => {
    setPhotoToolError(null);
    setBusyWebImgId(item.id);
    try {
      let fetched;
      try {
        fetched = await fetchImageUrlAsDataUrl(item.fullUrl);
      } catch {
        fetched = await fetchImageUrlAsDataUrl(item.thumbUrl);
      }
      if (mode === 'bg') {
        onSetBackgroundPhoto(fetched.dataUrl);
      } else {
        onInsertPhoto(fetched.dataUrl, item.title);
      }
    } catch (err) {
      setPhotoToolError(err instanceof Error ? err.message : 'Failed to download selected web photo.');
    } finally {
      setBusyWebImgId(null);
    }
  };

  const handleFetchDirectPhotoUrl = async (mode: 'insert' | 'bg') => {
    const raw = webImgUrlInput.trim();
    if (!raw) return;
    setPhotoToolError(null);
    setBusyWebImgId('direct-url');
    try {
      const fetched = await fetchImageUrlAsDataUrl(raw);
      if (mode === 'bg') {
        onSetBackgroundPhoto(fetched.dataUrl);
      } else {
        onInsertPhoto(fetched.dataUrl, 'Web Image');
      }
      setWebImgUrlInput('');
    } catch (err) {
      setPhotoToolError(err instanceof Error ? err.message : 'Could not fetch image from URL.');
    } finally {
      setBusyWebImgId(null);
    }
  };

  const templateCategories = useMemo(
    () => ['All', ...Array.from(new Set(CANVA_SLIDE_TEMPLATES.map((t) => t.category)))],
    []
  );
  const photoCategories = useMemo(
    () => ['All', ...Array.from(new Set(CANVA_STOCK_PHOTOS.map((p) => p.category)))],
    []
  );

  const filteredTemplates = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CANVA_SLIDE_TEMPLATES.filter((t) => {
      const catOk = templateCat === 'All' || t.category === templateCat;
      if (!catOk) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
      );
    });
  }, [query, templateCat]);

  const filteredShapes = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SHAPE_CATALOG_ITEMS;
    return SHAPE_CATALOG_ITEMS.filter(
      (s) => s.label.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)
    );
  }, [query]);

  const stickerCategories = useMemo(
    () => ['All', ...Array.from(new Set(CANVA_STICKERS.map((s) => s.category)))],
    []
  );

  const filteredStickers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CANVA_STICKERS.filter((s) => {
      const catOk = stickerCat === 'All' || s.category === stickerCat;
      if (!catOk) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, stickerCat]);

  const filteredPhotos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CANVA_STOCK_PHOTOS.filter((p) => {
      const catOk = photoCat === 'All' || p.category === photoCat;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, photoCat]);

  const handleUploadBrandLogo = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      onUpdateBrandKit({
        ...brandKit,
        logoDataUrl: String(reader.result ?? ''),
      });
    };
    reader.readAsDataURL(file);
  };

  const handleCanvaMagicGenerate = async () => {
    if (!aiPrompt.trim()) return;
    setAiError(null);
    setAiStatusNote(null);
    setAiLoading(true);
    setAiProgress(
      aiSlideCount > 8
        ? `Planning ${aiSlideCount}-slide Canva blueprint...`
        : `Designing ${aiSlideCount} Canva slide${aiSlideCount > 1 ? 's' : ''}...`
    );
    try {
      let designTitle = aiPrompt.slice(0, 48);
      let designMood = aiStyle;
      let isRtl = false;
      let palette: CanvaMagicPalettePayload = {
        background: '#FAF9F9',
        surface: '#FFFFFF',
        primaryText: '#1F1F1F',
        secondaryText: '#444746',
        accent: '#0B57D0',
        chartPalette: ['#0B57D0', '#5FA8FF', '#0D9488'],
        headingFont: 'Google Sans Flex',
        bodyFont: 'DM Sans',
      };
      let rawSlides: CanvaMagicSlidePayload[] = [];

      if (aiSlideCount <= 8) {
        const data = await fetchJson<{
          designTitle?: string;
          designMood?: string;
          isRtl?: boolean;
          palette?: CanvaMagicPalettePayload;
          slides?: CanvaMagicSlidePayload[];
        }>('/api/ai/canva-magic-design', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: aiPrompt,
            stylePreset: aiStyle,
            language: aiLanguage,
            slideCount: aiSlideCount,
            brandKit: useBrandKitColors ? brandKit : undefined,
          }),
        });
        if (data.designTitle) designTitle = data.designTitle;
        if (data.designMood) designMood = data.designMood;
        isRtl = Boolean(data.isRtl);
        if (data.palette) palette = data.palette;
        rawSlides = data.slides || [];
      } else {
        type CanvaPlanItem = {
          slideNumber: number;
          chapter: string;
          title: string;
          layout: string;
          focus: string;
        };
        const plan = await fetchJson<{
          designTitle?: string;
          designMood?: string;
          isRtl?: boolean;
          palette?: CanvaMagicPalettePayload;
          outline: CanvaPlanItem[];
        }>('/api/ai/canva-magic-plan', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: aiPrompt,
            stylePreset: aiStyle,
            language: aiLanguage,
            slideCount: aiSlideCount,
            brandKit: useBrandKitColors ? brandKit : undefined,
          }),
        });

        if (plan.designTitle) designTitle = plan.designTitle;
        if (plan.designMood) designMood = plan.designMood;
        isRtl = Boolean(plan.isRtl);
        if (plan.palette) palette = plan.palette;

        const outline = Array.isArray(plan.outline) ? plan.outline : [];
        const chunks: CanvaPlanItem[][] = [];
        for (let i = 0; i < outline.length; i += 7) {
          chunks.push(outline.slice(i, i + 7));
        }

        const chunkResults = new Array<CanvaMagicSlidePayload[]>(chunks.length);
        let nextIdx = 0;
        let completedSlides = 0;
        setAiProgress(`Designing Canva slides (0/${outline.length})...`);

        const worker = async () => {
          while (nextIdx < chunks.length) {
            const idx = nextIdx++;
            const slice = chunks[idx];
            const batchData = await fetchJson<{ slides?: CanvaMagicSlidePayload[] }>(
              '/api/ai/canva-magic-batch',
              {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  designTitle,
                  prompt: aiPrompt,
                  stylePreset: aiStyle,
                  language: aiLanguage,
                  isRtl,
                  outlineSlice: slice,
                }),
              }
            );
            const got = batchData.slides || [];
            chunkResults[idx] = got;
            completedSlides += got.length || slice.length;
            setAiProgress(
              `Designing Canva slides (${Math.min(completedSlides, outline.length)}/${outline.length})...`
            );
          }
        };

        await Promise.all(Array.from({ length: Math.min(2, chunks.length) }, () => worker()));
        rawSlides = chunkResults.flat().slice(0, aiSlideCount);
      }

      const builtSlides = rawSlides.map((spec, idx) =>
        buildCanvaAiSlide(spec, palette, dimensions, isRtl, idx)
      );
      if (builtSlides.length === 0) throw new Error('Canva AI returned no slides.');

      const themeFromPalette = buildThemeFromCanvaPalette(palette, aiStyle);
      if (aiApplyMode === 'replace') {
        onReplaceWithGeneratedDeck(builtSlides, designTitle, themeFromPalette);
      } else {
        onInsertGeneratedSlides(builtSlides, designTitle, themeFromPalette);
      }
      setAiStatusNote(
        `Created ${builtSlides.length} Canva slide(s) in "${designMood}" style.`
      );
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Canva AI request failed');
    } finally {
      setAiLoading(false);
      setAiProgress(null);
    }
  };

  const handleCanvaRemixActive = async () => {
    setAiError(null);
    setAiStatusNote(null);
    setAiLoading(true);
    setAiProgress('Remixing active slide...');
    const slideText = activeSlide.elements
      .filter((e) => e.type === 'text')
      .map((e) => (e.type === 'text' ? e.text : ''))
      .join('\n');
    try {
      const data = await fetchJson<{
        isRtl?: boolean;
        palette?: CanvaMagicPalettePayload;
        slide?: CanvaMagicSlidePayload;
      }>('/api/ai/canva-remix-slide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: activeSlide.title,
          slideText,
          stylePreset: aiStyle,
          targetLayout: remixLayout,
        }),
      });
      if (!data.slide || !data.palette) throw new Error('Invalid remix payload');

      const remixed = buildCanvaAiSlide(
        data.slide,
        data.palette,
        dimensions,
        Boolean(data.isRtl),
        0
      );
      onReplaceActiveSlide({ ...remixed, id: activeSlide.id });
      setAiStatusNote(`Remixed "${activeSlide.title}" into ${data.slide.layout.replace('canva_', '')}.`);
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Remix failed');
    } finally {
      setAiLoading(false);
      setAiProgress(null);
    }
  };

  return (
    <aside
      style={{ width }}
      className="shrink-0 bg-white dark:bg-slate-900 flex flex-col h-full select-none"
    >
      {/* Header */}
      <div className="px-4 py-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1f1f1f] dark:text-white truncate">
          <Sparkles className="w-3.5 h-3.5 text-[#0b57d0] dark:text-sky-400 shrink-0" />
          Canva Design Studio
        </span>
        <div className="flex items-center gap-1 shrink-0">
          {onToggleExpand && (
            <button
              onClick={onToggleExpand}
              className="w-8 h-8 inline-flex items-center justify-center rounded-full text-[#737373] hover:text-black hover:bg-[#f2f0f0] dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
              title={isExpanded ? 'Shrink Design Studio' : 'Expand Design Studio'}
            >
              {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
          )}
          <button
            onClick={onClose}
            className="w-8 h-8 inline-flex items-center justify-center rounded-full text-[#737373] hover:text-black hover:bg-[#f2f0f0] dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
            title="Hide Design Studio"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Flexible Wrapping Pill Tab Bar */}
      <div className="flex flex-wrap gap-1 px-2.5 pb-2.5 bg-white dark:bg-slate-900">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex items-center justify-center gap-1 py-1.5 px-2.5 rounded-full text-[11px] font-medium transition-colors whitespace-nowrap ${
              tab === t.id
                ? 'bg-[#9dd2ff] text-black dark:bg-sky-400 dark:text-slate-950'
                : 'text-[#737373] bg-[#f2f0f0]/60 dark:bg-slate-800/40 hover:bg-[#f2f0f0] hover:text-black dark:hover:text-slate-200'
            }`}
          >
            {t.icon}
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* Search Bar for Templates, Elements & Photos */}
      {(tab === 'templates' || tab === 'elements' || tab === 'photos') && (
        <div className="px-3 pb-2.5 bg-white dark:bg-slate-900">
          <div className="flex items-center gap-2 px-3.5 h-9 rounded-full bg-[#f2f0f0] dark:bg-slate-800">
            <Search className="w-3.5 h-3.5 text-[#727676] shrink-0" />
            <input
              type="text"
              dir="auto"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                tab === 'templates'
                  ? 'Search Canva slide templates...'
                  : tab === 'elements'
                    ? 'Search shapes, frames, stickers...'
                    : 'Search stock photos...'
              }
              className="w-full bg-transparent text-xs outline-none text-[#1f1f1f] dark:text-slate-100"
            />
            {query && (
              <button onClick={() => setQuery('')} className="text-[#737373] hover:text-black">
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-4 text-xs bg-[#faf9f9] dark:bg-slate-950/60">
        {tab === 'ai' && (
          <div className="space-y-3.5">
            <div className="space-y-1.5">
              <div className="font-medium text-[#1f1f1f] dark:text-slate-200 flex items-center justify-between">
                <span>Canva AI Magic Design</span>
                <span className="text-[10px] text-[#737373]">1–35 Slides</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {CANVA_AI_QUICK_PROMPTS.map((q) => (
                  <button
                    key={q.label}
                    type="button"
                    onClick={() => {
                      setAiPrompt(q.prompt);
                      setAiStyle(q.style);
                      setAiSlideCount(q.count);
                      setAiLanguage(q.lang);
                    }}
                    className="px-2.5 h-7 rounded-full bg-white dark:bg-slate-800 elevation-card hover:bg-[#f2f0f0] dark:hover:bg-slate-700 text-[10px] font-medium text-[#1f1f1f] dark:text-slate-200 truncate text-left transition-colors"
                    title={q.prompt}
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="block space-y-1">
              <span className="font-medium text-[#444746] dark:text-slate-300">
                Describe Your Canva Design
              </span>
              <textarea
                rows={3}
                dir="auto"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="مثال: عرض احترافي بأسلوب كانفا مع بطاقات Bento وصور ورسوم إحصائية..."
                className="w-full p-3 rounded-[20px] bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-100 elevation-pill outline-none leading-relaxed resize-none"
              />
            </label>

            <div className="grid grid-cols-2 gap-1.5">
              <label className="space-y-1">
                <span className="text-[11px] font-medium text-[#444746] dark:text-slate-300">Style</span>
                <select
                  value={aiStyle}
                  onChange={(e) => setAiStyle(e.target.value)}
                  className="w-full px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-100 elevation-card outline-none text-[11px]"
                >
                  {CANVA_AI_PRESETS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-1">
                <span className="text-[11px] font-medium text-[#444746] dark:text-slate-300">Language</span>
                <select
                  value={aiLanguage}
                  onChange={(e) => setAiLanguage(e.target.value)}
                  className="w-full px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-100 elevation-card outline-none text-[11px]"
                >
                  <option value="Auto">Auto-Detect</option>
                  <option value="Arabic">Arabic (RTL)</option>
                  <option value="English">English</option>
                  <option value="French">French</option>
                </select>
              </label>
            </div>

            <label className="flex items-center gap-2 text-[11px] text-[#444746] dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={useBrandKitColors}
                onChange={(e) => setUseBrandKitColors(e.target.checked)}
                className="accent-[#0b57d0]"
              />
              Sync with Active Brand Kit ({brandKit.brandName})
            </label>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between font-medium text-[#1f1f1f] dark:text-slate-300 tabular-nums">
                <span>Slides to Generate</span>
                <span className="px-2 py-0.5 rounded-full bg-[#f2f0f0] dark:bg-slate-800 text-[11px]">
                  {aiSlideCount} {aiSlideCount === 1 ? 'slide' : 'slides'}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={35}
                value={aiSlideCount}
                onChange={(e) => setAiSlideCount(Number(e.target.value))}
                className="w-full accent-[#0b57d0]"
              />
              <div className="flex items-center justify-between gap-1">
                {[1, 5, 12, 24, 35].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setAiSlideCount(n)}
                    className={`flex-1 h-6 rounded-full text-[10px] font-medium tabular-nums transition-colors ${
                      aiSlideCount === n
                        ? 'bg-[#9dd2ff] text-black'
                        : 'bg-white dark:bg-slate-800 text-[#444746] dark:text-slate-300 elevation-card'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setAiApplyMode('insert')}
                className={`h-8 px-2.5 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors ${
                  aiApplyMode === 'insert'
                    ? 'bg-[#f2f0f0] text-black dark:bg-sky-500/20 dark:text-sky-300'
                    : 'bg-white dark:bg-slate-800 text-[#444746] dark:text-slate-300 elevation-card'
                }`}
              >
                Insert Slides
              </button>
              <button
                type="button"
                onClick={() => setAiApplyMode('replace')}
                className={`h-8 px-2.5 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors ${
                  aiApplyMode === 'replace'
                    ? 'bg-[#f2f0f0] text-black dark:bg-sky-500/20 dark:text-sky-300'
                    : 'bg-white dark:bg-slate-800 text-[#444746] dark:text-slate-300 elevation-card'
                }`}
              >
                Replace Deck
              </button>
            </div>

            <button
              disabled={aiLoading || !aiPrompt.trim()}
              onClick={handleCanvaMagicGenerate}
              className="w-full inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black dark:bg-sky-400 dark:text-slate-950 font-medium disabled:opacity-45 transition-colors"
            >
              {aiLoading ? <Loader2 className="w-4 h-4 animate-spin shrink-0" /> : <Wand2 className="w-4 h-4 shrink-0" />}
              <span className="truncate">
                {aiLoading
                  ? aiProgress || 'Designing Canva Slides...'
                  : `Generate ${aiSlideCount} Canva Slide${aiSlideCount > 1 ? 's' : ''}`}
              </span>
            </button>

            <div className="pt-2 space-y-2">
              <div className="font-medium text-[#1f1f1f] dark:text-slate-200 flex items-center justify-between">
                <span>Magic Remix Active Slide</span>
                <span className="text-[10px] text-[#737373] truncate max-w-[110px]">{activeSlide.title}</span>
              </div>
              <select
                value={remixLayout}
                onChange={(e) => setRemixLayout(e.target.value)}
                className="w-full px-3 h-8 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-100 elevation-card outline-none text-[11px]"
              >
                <option value="Auto">Auto-Pick Best Canva Layout</option>
                <option value="canva_bento_cards">Bento KPI Cards</option>
                <option value="canva_split_editorial">Framed Photo Split</option>
                <option value="canva_data_story">Data Chart + Stats Story</option>
                <option value="canva_timeline_flow">Timeline Process Steps</option>
                <option value="canva_quote_feature">Editorial Quote Spotlight</option>
                <option value="canva_comparison_matrix">Comparison Matrix</option>
                <option value="canva_hero_cover">Full-Bleed Hero Cover</option>
              </select>
              <button
                disabled={aiLoading}
                onClick={handleCanvaRemixActive}
                className="w-full inline-flex items-center justify-center gap-1.5 h-9 px-4 rounded-full bg-white dark:bg-slate-800 elevation-card hover:bg-[#f2f0f0] dark:hover:bg-slate-700 text-[#1f1f1f] dark:text-slate-100 font-medium disabled:opacity-45 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#0b57d0] dark:text-sky-400" />
                Magic Remix Current Slide
              </button>
            </div>

            {aiError && (
              <div className="p-3 rounded-[18px] bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 space-y-1.5">
                <p dir="auto">{aiError}</p>
                <button
                  type="button"
                  disabled={aiLoading}
                  onClick={handleCanvaMagicGenerate}
                  className="inline-flex items-center gap-1 px-3 h-7 rounded-full bg-rose-600 text-white text-[10px] font-medium"
                >
                  <RefreshCw className="w-3 h-3" /> Retry
                </button>
              </div>
            )}

            {aiStatusNote && !aiError && (
              <div className="p-3 rounded-[18px] bg-white dark:bg-slate-800 elevation-card text-[#0b57d0] dark:text-sky-300 text-[11px] font-medium">
                {aiStatusNote}
              </div>
            )}
          </div>
        )}

        {tab === 'templates' && (
          <div className="space-y-3">
            <div className="flex items-center gap-1 overflow-x-auto pb-1">
              {templateCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setTemplateCat(cat)}
                  className={`px-2.5 h-7 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors ${
                    templateCat === cat
                      ? 'bg-[#9dd2ff] text-black'
                      : 'bg-[#f2f0f0] dark:bg-slate-800 text-[#444746] dark:text-slate-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="text-[11px] text-[#737373] dark:text-slate-400">
              Click any Canva slide design ({filteredTemplates.length}) to insert it directly into your deck:
            </div>

            <div className="space-y-2.5">
              {filteredTemplates.map((tpl) => (
                <div
                  key={tpl.id}
                  dir={tpl.rtl ? 'rtl' : 'ltr'}
                  className="rounded-[20px] p-3 bg-white dark:bg-slate-900 elevation-card space-y-2.5"
                >
                  <div
                    className="h-20 rounded-[14px] p-3 flex flex-col justify-between relative overflow-hidden"
                    style={{ backgroundColor: tpl.previewBg, color: tpl.previewFg }}
                  >
                    <span
                      className="inline-block w-fit px-2 py-0.5 rounded-full text-[9px] font-semibold"
                      style={{ backgroundColor: tpl.accentColor, color: '#FFFFFF' }}
                    >
                      {tpl.category}
                    </span>
                    <div className="text-xs font-semibold truncate">{tpl.name}</div>
                  </div>
                  <p className="text-[11px] text-[#444746] dark:text-slate-400 leading-relaxed">
                    {tpl.description}
                  </p>
                  <button
                    onClick={() => onInsertCanvaSlideTemplate(tpl)}
                    className="w-full h-8 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black font-medium text-[11px] transition-colors"
                  >
                    {tpl.rtl ? 'إدراج القالب كشريحة' : 'Insert Slide Template'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'layouts' && (
          <>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between font-medium text-[#1f1f1f] dark:text-slate-200">
                <span className="inline-flex items-center gap-1.5">
                  <Palette className="w-3.5 h-3.5 text-[#0b57d0] dark:text-sky-400" />
                  Color Palettes ({CANVA_COLOR_PALETTES.length})
                </span>
                <button
                  onClick={() => {
                    const idx = Math.floor(Math.random() * CANVA_COLOR_PALETTES.length);
                    onShufflePalette(CANVA_COLOR_PALETTES[idx]);
                  }}
                  className="inline-flex items-center gap-1 text-[11px] text-[#0b57d0] dark:text-sky-400 hover:underline font-medium"
                >
                  <RefreshCw className="w-3 h-3" /> Random
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {CANVA_COLOR_PALETTES.map((pal) => (
                  <button
                    key={pal.id}
                    onClick={() => onShufflePalette(pal)}
                    className="p-2.5 rounded-[20px] bg-white dark:bg-slate-900 elevation-card hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-left transition-colors"
                  >
                    <div className="flex h-4 rounded-full overflow-hidden mb-1.5">
                      <span className="flex-1" style={{ backgroundColor: pal.background }} />
                      <span className="flex-1" style={{ backgroundColor: pal.primaryText }} />
                      <span className="flex-1" style={{ backgroundColor: pal.accent }} />
                      <span className="flex-1" style={{ backgroundColor: pal.chartPalette[1] }} />
                    </div>
                    <div className="text-[11px] font-medium text-[#1f1f1f] dark:text-slate-100 truncate">
                      {pal.name}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {onApplyBgGradient && (
              <div className="space-y-2 pt-2">
                <div className="font-medium text-[#1f1f1f] dark:text-slate-200">
                  Background Gradients ({CANVA_BG_GRADIENTS.length})
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {CANVA_BG_GRADIENTS.map((grad) => (
                    <button
                      key={grad.id}
                      onClick={() => onApplyBgGradient(grad)}
                      className="rounded-[14px] h-11 px-2.5 text-[11px] font-medium border border-black/10 flex items-end pb-1.5 transition-transform hover:scale-[1.02]"
                      style={{ backgroundImage: grad.css, color: grad.suggestedTextColor }}
                    >
                      <span className="truncate">{grad.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {onMagicResize && (
              <div className="space-y-2 pt-2">
                <div className="font-medium text-[#1f1f1f] dark:text-slate-200">
                  Magic Resize ({MAGIC_RESIZE_PRESETS.length})
                </div>
                <div className="space-y-1.5">
                  {MAGIC_RESIZE_PRESETS.map((preset) => {
                    const active =
                      dimensions.width === preset.width && dimensions.height === preset.height;
                    return (
                      <button
                        key={preset.id}
                        onClick={() => onMagicResize(preset)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-[14px] text-left transition-colors ${
                          active
                            ? 'bg-[#e8f0fe] text-[#0b57d0] dark:bg-sky-900/50 dark:text-sky-300 font-medium'
                            : 'bg-white dark:bg-slate-900 elevation-card hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-[#1f1f1f] dark:text-slate-200'
                        }`}
                      >
                        <span className="text-[11px] truncate">{preset.label}</span>
                        <span className="text-[10px] text-[#737373] shrink-0">{preset.category}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="space-y-2 pt-2">
              <div className="font-medium text-[#1f1f1f] dark:text-slate-200">
                Magic Slide Layouts ({SLIDE_LAYOUTS.length})
              </div>
              <div className="space-y-1.5">
                {SLIDE_LAYOUTS.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => onApplyLayout(l.id)}
                    className="w-full text-left px-3.5 py-2.5 rounded-[20px] bg-white dark:bg-slate-900 elevation-card hover:bg-[#f2f0f0] dark:hover:bg-slate-800 transition-colors"
                  >
                    <div className="font-medium text-[#1f1f1f] dark:text-slate-100">{l.label}</div>
                    <div className="text-[11px] text-[#737373] mt-0.5">{l.description}</div>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {tab === 'elements' && (
          <>
            <div className="space-y-2">
              <div className="font-medium text-[#1f1f1f] dark:text-slate-200">
                Photo Frames ({FRAME_ITEMS.length})
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {FRAME_ITEMS.map((item) => (
                  <button
                    key={item.shape}
                    onClick={() => onInsertFramedPhoto(item.shape)}
                    className="p-2 rounded-[20px] bg-white dark:bg-slate-900 elevation-card hover:bg-[#f2f0f0] dark:hover:bg-slate-800 flex flex-col items-center gap-1.5 transition-colors"
                    title={`Insert ${item.label} Photo Frame`}
                  >
                    <div
                      className="w-8 h-8 bg-gradient-to-br from-[#9dd2ff] to-[#0b57d0]"
                      style={{
                        borderRadius:
                          item.shape === 'circle' || item.shape === 'pill'
                            ? '9999px'
                            : item.shape === 'arch'
                              ? '9999px 9999px 4px 4px'
                              : item.shape === 'squircle'
                                ? '28%'
                                : item.shape === 'rounded'
                                  ? '6px'
                                  : '0px',
                        clipPath:
                          item.shape === 'hexagon'
                            ? 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)'
                            : item.shape === 'diamond'
                              ? 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)'
                              : item.shape === 'star'
                                ? 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)'
                                : undefined,
                      }}
                    />
                    <span className="text-[10px] font-medium text-[#444746] dark:text-slate-300 truncate max-w-full">
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {onOpenDiagramStudio && (
              <button
                onClick={onOpenDiagramStudio}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-[18px] bg-[#0b57d0] hover:bg-[#0842a0] text-white text-xs font-medium transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <LayoutGrid className="w-4 h-4" />
                  Open Diagram Studio (14)
                </span>
                <span className="text-[10px] opacity-85">EN / AR</span>
              </button>
            )}

            <div className="space-y-2 pt-2">
              <div className="font-medium text-[#1f1f1f] dark:text-slate-200">
                Vector Shapes ({filteredShapes.length})
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {filteredShapes.map((shp) => {
                  const previewSvg = buildShapeSvgInner({
                    id: 'pv',
                    type: 'shape',
                    shapeKind: shp.kind,
                    x: 0,
                    y: 0,
                    width: 40,
                    height: 30,
                    rotation: 0,
                    opacity: 1,
                    zIndex: 1,
                    fill: '#0B57D0',
                    stroke: '#0B57D0',
                    strokeWidth: 1,
                    cornerRadius: 6,
                  });
                  return (
                    <button
                      key={shp.kind}
                      onClick={() => onAddShape(shp.kind)}
                      className="px-1.5 py-2 rounded-[14px] bg-white dark:bg-slate-900 elevation-card hover:bg-[#f2f0f0] dark:hover:bg-slate-800 flex flex-col items-center gap-1 text-[10px] font-medium text-[#1f1f1f] dark:text-slate-200 transition-colors"
                      title={`${shp.category}: ${shp.label}`}
                    >
                      <svg
                        viewBox="0 0 40 30"
                        className="w-8 h-6 shrink-0"
                        dangerouslySetInnerHTML={{ __html: previewSvg }}
                      />
                      <span className="truncate max-w-full">{shp.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <div className="font-medium text-[#1f1f1f] dark:text-slate-200">
                Mockups, Diagrams &amp; Stickers ({filteredStickers.length})
              </div>
              <div className="flex items-center gap-1 overflow-x-auto pb-1">
                {stickerCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setStickerCat(cat)}
                    className={`px-2.5 h-6 rounded-full text-[10px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                      stickerCat === cat
                        ? 'bg-[#0b57d0] text-white'
                        : 'bg-[#f2f0f0] dark:bg-slate-800 text-[#444746] dark:text-slate-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {filteredStickers.map((stk) => (
                  <button
                    key={stk.id}
                    onClick={() => onInsertSticker(stk)}
                    className="p-2.5 rounded-[20px] bg-white dark:bg-slate-900 elevation-card hover:bg-[#f2f0f0] dark:hover:bg-slate-800 flex flex-col items-center gap-1.5 transition-colors"
                  >
                    <div className="h-14 w-full flex items-center justify-center bg-[#faf9f9] dark:bg-slate-950 rounded-[12px] p-1.5">
                      <img src={stk.src} alt={stk.title} className="max-h-full max-w-full object-contain" />
                    </div>
                    <span className="text-[11px] font-medium text-[#1f1f1f] dark:text-slate-200 text-center truncate w-full">
                      {stk.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {tab === 'text' && (
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="font-medium text-[#1f1f1f] dark:text-slate-200">
                Font Pairings &amp; Lockups ({CANVA_FONT_COMBOS.length})
              </div>
              <p className="text-[11px] text-[#737373] dark:text-slate-400">
                Click any curated pairing to drop pre-styled headline &amp; subtitle blocks onto your slide.
              </p>
              <div className="space-y-2">
                {CANVA_FONT_COMBOS.map((combo) => (
                  <button
                    key={combo.id}
                    onClick={() => onInsertFontCombo(combo)}
                    dir={combo.rtl ? 'rtl' : 'ltr'}
                    className="w-full p-3.5 rounded-[20px] bg-white dark:bg-slate-900 elevation-card hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-start transition-colors"
                  >
                    <div className="text-[11px] text-[#0b57d0] dark:text-sky-400 font-medium">
                      {combo.previewTop}
                    </div>
                    <div className="text-sm font-medium text-[#1f1f1f] dark:text-white mt-0.5 truncate">
                      {combo.previewBottom}
                    </div>
                    <div className="text-[10px] text-[#737373] mt-1">{combo.name}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              <div className="font-medium text-[#1f1f1f] dark:text-slate-200">
                All Font Families (20 Fonts)
              </div>
              {FONT_FAMILY_GROUPS.map((grp) => (
                <div key={grp.group} className="space-y-1.5">
                  <div className="text-[10px] font-medium text-[#737373] px-1">{grp.group}</div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {grp.fonts.map((font) => (
                      <button
                        key={font}
                        onClick={() => onInsertFontSample(font)}
                        style={{ fontFamily: font }}
                        className="px-2.5 py-2 rounded-[16px] bg-white dark:bg-slate-900 elevation-card hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-left text-xs text-[#1f1f1f] dark:text-slate-100 truncate transition-colors"
                        title={`Insert text box in ${font}`}
                      >
                        {font}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'photos' && (
          <div className="space-y-3">
            {/* 1. Topic AI Image Generator */}
            <div className="p-3 rounded-[20px] bg-white dark:bg-slate-900 elevation-card space-y-2 border border-sky-200/70 dark:border-sky-800/60">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-bold text-[11px] text-sky-900 dark:text-sky-200">
                  <Sparkles className="w-3.5 h-3.5 text-sky-500" />
                  توليد صورة مناسبة للموضوع (AI)
                </span>
                {activeSlide?.title && (
                  <button
                    type="button"
                    onClick={() => setTopicImgPrompt(activeSlide.title)}
                    className="text-[10px] font-semibold text-sky-600 dark:text-sky-400 hover:underline"
                  >
                    استخدام عنوان الشريحة
                  </button>
                )}
              </div>
              <input
                type="text"
                dir="auto"
                value={topicImgPrompt}
                onChange={(e) => setTopicImgPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    void handleGenerateTopicPhoto();
                  }
                }}
                placeholder="موضوع الصورة أو وصفها (عربي / إنجليزي)..."
                className="w-full px-3 h-8 rounded-full bg-[#f2f0f0] dark:bg-slate-800 text-[11px] outline-none"
              />
              <select
                value={topicImgEngine}
                onChange={(e) => setTopicImgEngine(e.target.value as FreeImageEngineId)}
                aria-label="Free image generation model"
                className="w-full px-2.5 h-7 rounded-full bg-[#f2f0f0] dark:bg-slate-800 text-[10px] font-semibold outline-none"
              >
                {FREE_IMAGE_ENGINE_OPTIONS.map((eng) => (
                  <option key={eng.id} value={eng.id}>
                    {eng.labelAr}
                  </option>
                ))}
              </select>
              <div className="flex items-center justify-between gap-1.5">
                <div className="flex items-center gap-1">
                  {(['16:9', '1:1', '9:16'] as const).map((ratio) => (
                    <button
                      key={ratio}
                      type="button"
                      onClick={() => setTopicImgAspect(ratio)}
                      className={`px-2 h-6 rounded-full text-[10px] font-bold ${
                        topicImgAspect === ratio
                          ? 'bg-sky-600 text-white'
                          : 'bg-[#f2f0f0] dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {ratio}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  disabled={isGeneratingTopicImg}
                  onClick={() => void handleGenerateTopicPhoto()}
                  className="inline-flex items-center gap-1 px-3 h-7 rounded-full bg-sky-600 hover:bg-sky-700 disabled:opacity-60 text-white text-[11px] font-bold"
                >
                  {isGeneratingTopicImg ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <Wand2 className="w-3 h-3" />
                  )}
                  <span>{isGeneratingTopicImg ? 'جارٍ التوليد…' : 'توليد AI'}</span>
                </button>
              </div>
              {generatedTopicImg && (
                <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800">
                  <img
                    src={generatedTopicImg.dataUrl}
                    alt={generatedTopicImg.prompt}
                    className="w-full h-32 object-cover"
                  />
                  <div className="p-2 flex items-center justify-between gap-1 bg-white dark:bg-slate-900">
                    <span className="text-[10px] text-slate-500 truncate">
                      {generatedTopicImg.provider}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => onInsertPhoto(generatedTopicImg.dataUrl, generatedTopicImg.prompt)}
                        className="px-2.5 h-6 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black font-semibold text-[10px]"
                      >
                        Insert
                      </button>
                      <button
                        type="button"
                        onClick={() => onSetBackgroundPhoto(generatedTopicImg.dataUrl)}
                        className="px-2.5 h-6 rounded-full bg-[#f2f0f0] dark:bg-slate-800 text-black dark:text-slate-200 font-semibold text-[10px]"
                      >
                        Set BG
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 2. Search Internet Images & Fetch URL */}
            <div className="p-3 rounded-[20px] bg-white dark:bg-slate-900 elevation-card space-y-2 border border-emerald-200/70 dark:border-emerald-800/60">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-bold text-[11px] text-emerald-900 dark:text-emerald-200">
                  <Globe className="w-3.5 h-3.5 text-emerald-600" />
                  جلب صور من النت (ويكيبيديا / رابط)
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  dir="auto"
                  value={webImgQuery}
                  onChange={(e) => setWebImgQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      void handleSearchWebPhotos();
                    }
                  }}
                  placeholder="ابحث عن صور حقيقية للموضوع..."
                  className="flex-1 px-3 h-8 rounded-full bg-[#f2f0f0] dark:bg-slate-800 text-[11px] outline-none"
                />
                <button
                  type="button"
                  disabled={isSearchingWebImgs}
                  onClick={() => void handleSearchWebPhotos()}
                  className="inline-flex items-center gap-1 px-3 h-8 rounded-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-[11px] font-bold"
                >
                  {isSearchingWebImgs ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <Search className="w-3 h-3" />
                  )}
                  <span>بحث</span>
                </button>
              </div>
              <div className="flex items-center gap-1">
                <Link2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <input
                  type="url"
                  value={webImgUrlInput}
                  onChange={(e) => setWebImgUrlInput(e.target.value)}
                  placeholder="رابط صورة مباشر (https://...)"
                  className="flex-1 px-2.5 h-7 rounded-full bg-[#f2f0f0] dark:bg-slate-800 text-[10px] outline-none"
                />
                <button
                  type="button"
                  disabled={busyWebImgId === 'direct-url' || !webImgUrlInput.trim()}
                  onClick={() => void handleFetchDirectPhotoUrl('insert')}
                  className="px-2 h-7 rounded-full bg-[#9dd2ff] text-black text-[10px] font-semibold disabled:opacity-50"
                >
                  Insert
                </button>
                <button
                  type="button"
                  disabled={busyWebImgId === 'direct-url' || !webImgUrlInput.trim()}
                  onClick={() => void handleFetchDirectPhotoUrl('bg')}
                  className="px-2 h-7 rounded-full bg-[#f2f0f0] dark:bg-slate-800 text-[10px] font-semibold disabled:opacity-50"
                >
                  BG
                </button>
              </div>

              {photoToolError && (
                <div className="text-[10px] text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 px-2.5 py-1.5 rounded-xl">
                  {photoToolError}
                </div>
              )}

              {webImgResults.length > 0 && (
                <div className="space-y-2 max-h-64 overflow-y-auto pr-0.5">
                  {webImgResults.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60"
                    >
                      <div className="h-24 w-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <img
                          src={item.thumbUrl}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-2 flex items-center justify-between gap-1.5">
                        <div className="min-w-0">
                          <div className="text-[11px] font-medium truncate text-[#1f1f1f] dark:text-slate-100">
                            {item.title}
                          </div>
                          <div className="text-[9px] text-slate-500 truncate">
                            {item.source} · {item.attribution}
                          </div>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            disabled={busyWebImgId === item.id}
                            onClick={() => void handleUseWebPhoto(item, 'insert')}
                            className="px-2.5 h-6 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black font-semibold text-[10px] disabled:opacity-50"
                          >
                            {busyWebImgId === item.id ? '…' : 'Insert'}
                          </button>
                          <button
                            type="button"
                            disabled={busyWebImgId === item.id}
                            onClick={() => void handleUseWebPhoto(item, 'bg')}
                            className="px-2 h-6 rounded-full bg-[#f2f0f0] dark:bg-slate-700 text-black dark:text-slate-200 font-semibold text-[10px] disabled:opacity-50"
                          >
                            BG
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center gap-1 overflow-x-auto pb-1">
              {photoCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setPhotoCat(cat)}
                  className={`px-2.5 h-7 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors ${
                    photoCat === cat
                      ? 'bg-[#9dd2ff] text-black'
                      : 'bg-[#f2f0f0] dark:bg-slate-800 text-[#444746] dark:text-slate-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="font-medium text-[#1f1f1f] dark:text-slate-200">
              Curated High-Res Photos ({filteredPhotos.length})
            </div>
            <div className="space-y-2.5">
              {filteredPhotos.map((photo) => (
                <div
                  key={photo.id}
                  className="rounded-[24px] overflow-hidden bg-white dark:bg-slate-900 elevation-card"
                >
                  <div className="h-28 w-full overflow-hidden bg-[#f2f0f0] dark:bg-slate-800">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-3 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-medium text-[#1f1f1f] dark:text-slate-100 truncate">
                        {photo.title}
                      </div>
                      <div className="text-[10px] text-[#737373]">{photo.category}</div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => onInsertPhoto(photo.src, photo.title)}
                        className="px-3 h-7 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black dark:bg-sky-400 dark:text-slate-950 font-medium text-[11px] transition-colors"
                      >
                        Insert
                      </button>
                      <button
                        onClick={() => onSetBackgroundPhoto(photo.src)}
                        className="px-3 h-7 rounded-full bg-[#f2f0f0] dark:bg-slate-800 text-black dark:text-slate-200 text-[11px] hover:bg-[#e7e4e4] dark:hover:bg-slate-700 font-medium transition-colors"
                        title="Use as Slide Background with Contrast Scrim"
                      >
                        Set BG
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'brand' && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="font-medium text-[#1f1f1f] dark:text-slate-200 block">Brand Name</label>
              <input
                type="text"
                dir="auto"
                value={brandKit.brandName}
                onChange={(e) => onUpdateBrandKit({ ...brandKit, brandName: e.target.value })}
                className="w-full px-3.5 h-9 rounded-full bg-white dark:bg-slate-800 elevation-card outline-none"
              />
            </div>

            <div className="space-y-2">
              <div className="font-medium text-[#1f1f1f] dark:text-slate-200">Brand Color Palette</div>
              <div className="grid grid-cols-4 gap-2">
                {brandKit.colors.map((hex, i) => (
                  <label
                    key={i}
                    className="flex flex-col items-center gap-1 p-2 rounded-[20px] bg-white dark:bg-slate-800 elevation-card cursor-pointer"
                  >
                    <input
                      type="color"
                      value={hex}
                      onChange={(e) => {
                        const nextColors = brandKit.colors.map((c, idx) => (idx === i ? e.target.value : c));
                        onUpdateBrandKit({ ...brandKit, colors: nextColors });
                      }}
                      className="w-7 h-7 rounded-full cursor-pointer bg-transparent border-0"
                    />
                    <span className="font-mono text-[9px] text-[#737373] uppercase">{hex}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <label className="space-y-1">
                <span className="font-medium text-[#444746] dark:text-slate-200 block">Heading Font</span>
                <select
                  value={brandKit.headingFont}
                  onChange={(e) => onUpdateBrandKit({ ...brandKit, headingFont: e.target.value })}
                  className="w-full px-3.5 h-9 rounded-full bg-white dark:bg-slate-800 elevation-card outline-none"
                >
                  {FONT_FAMILY_GROUPS.map((grp) => (
                    <optgroup key={grp.group} label={grp.group}>
                      {grp.fonts.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </label>
              <label className="space-y-1">
                <span className="font-medium text-[#444746] dark:text-slate-200 block">Body Font</span>
                <select
                  value={brandKit.bodyFont}
                  onChange={(e) => onUpdateBrandKit({ ...brandKit, bodyFont: e.target.value })}
                  className="w-full px-3.5 h-9 rounded-full bg-white dark:bg-slate-800 elevation-card outline-none"
                >
                  {FONT_FAMILY_GROUPS.map((grp) => (
                    <optgroup key={grp.group} label={grp.group}>
                      {grp.fonts.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </label>
            </div>

            <div className="space-y-2 pt-2">
              <div className="font-medium text-[#1f1f1f] dark:text-slate-200">Brand Logo</div>
              {brandKit.logoDataUrl ? (
                <div className="flex items-center justify-between p-2.5 rounded-[20px] bg-white dark:bg-slate-800 elevation-card">
                  <img
                    src={brandKit.logoDataUrl}
                    alt={brandKit.brandName}
                    className="h-9 max-w-[120px] object-contain"
                  />
                  <div className="flex items-center gap-1">
                    <button
                      onClick={onStampBrandLogo}
                      className="px-3 h-7 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black text-[11px] font-medium"
                    >
                      Stamp
                    </button>
                    <button
                      onClick={() => onUpdateBrandKit({ ...brandKit, logoDataUrl: '' })}
                      className="p-1.5 rounded-full text-[#737373] hover:text-rose-600"
                      title="Remove Logo"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <label className="w-full flex items-center justify-center gap-1.5 py-3 px-4 rounded-[20px] bg-white dark:bg-slate-800 elevation-card hover:bg-[#f2f0f0] dark:hover:bg-slate-700 cursor-pointer text-[#1f1f1f] dark:text-slate-300 font-medium transition-colors">
                  <Upload className="w-3.5 h-3.5" /> Upload Brand Logo
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleUploadBrandLogo(f);
                      e.target.value = '';
                    }}
                  />
                </label>
              )}
            </div>

            <button
              onClick={onApplyBrandKitToSlide}
              className="w-full h-10 px-4 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black dark:bg-sky-400 dark:text-slate-950 font-medium transition-colors"
            >
              Apply Brand Kit to Active Slide
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};
