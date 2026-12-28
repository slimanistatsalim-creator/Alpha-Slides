import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Layers,
  LayoutGrid,
  Maximize2,
  MessageSquare,
  Minimize2,
  Minus,
  Palette,
  PanelLeft,
  PanelRight,
  Plus,
  Send,
  Sparkles,
  StickyNote,
  Trash2,
  X,
} from 'lucide-react';
import { AddinsLibraryModal } from './components/AddinsLibraryModal';
import { AiAssistantDrawer } from './components/AiAssistantDrawer';
import { AlphaSlidesLogo } from './components/AlphaSlidesLogo';
import { AnimationPane } from './components/AnimationPane';
import { CanvaStudioDrawer } from './components/CanvaStudioDrawer';
import { ChartDataEditorModal } from './components/ChartRenderer';
import { CommandPaletteModal, PaletteCommand } from './components/CommandPaletteModal';
import { CourseStudioModal } from './components/CourseStudioModal';
import { OmniCourseStudioModal } from './components/OmniCourseStudioModal';
import { GraphicStoryStudioModal } from './components/GraphicStoryStudioModal';
import { StickmanMotionStudioModal } from './components/StickmanMotionStudioModal';
import type { StudioRenderMode } from './core/stickmanMotionEngine';
import { DeckAuditModal } from './components/DeckAuditModal';
import { DeckInsightsModal } from './components/DeckInsightsModal';
import { EquationLibraryModal } from './components/EquationLibraryModal';
import { HelpModal, HelpSection } from './components/HelpModal';
import { InfographicStudioModal } from './components/InfographicStudioModal';
import { LayerStackDrawer } from './components/LayerStackDrawer';
import { MindMapStudioModal } from './components/MindMapStudioModal';
import { PollStudioModal } from './components/PollStudioModal';
import { ProjectPlanStudioModal } from './components/ProjectPlanStudioModal';
import { SmartRemixModal } from './components/SmartRemixModal';
import { StoryboardModal } from './components/StoryboardModal';
import { StrategyMatrixStudioModal } from './components/StrategyMatrixStudioModal';
import { StatModelStudioModal } from './components/StatModelStudioModal';
import { StyleSyncModal } from './components/StyleSyncModal';
import {
  ExportModal,
  ProjectsModal,
  RustArchitectureModal,
  TemplatesModal,
} from './components/Modals';
import {
  CustomSlideSizeModal,
  FindMatch,
  FindReplaceBar,
  HeaderFooterModal,
} from './components/PowerPointToolsModals';
import { PropertiesPanel } from './components/PropertiesPanel';
import { ResizeHandle } from './components/ResizeHandle';
import { SlideCanvas } from './components/SlideCanvas';
import { SlideGeneratorModal } from './components/SlideGeneratorModal';
import { SlideSorterView } from './components/SlideSorterView';
import { SlideshowModal } from './components/SlideshowModal';
import { SlideThumbnails } from './components/SlideThumbnails';
import { TopMenuAndRibbon } from './components/TopMenuAndRibbon';
import {
  HandoutMasterView,
  NotesMasterView,
  NotesPageView,
  OutlinePanel,
  ReadingView,
  SlideMasterView,
  SplitSlidePane,
} from './components/ViewWorkspaceModes';
import {
  CANVA_STOCK_PHOTOS,
  CanvaColorPalette,
  CanvaSlideTemplate,
  CanvaSticker,
  DEFAULT_BRAND_KIT,
  FontComboSpec,
  scaleElementsForResize,
} from './core/canvaCatalog';
import { fetchJson } from './core/apiClient';
import {
  appendChainedAnimation,
  computeSlideAnimationSchedule,
  getAnimationPreset,
  getNextAnimationOrder,
  normalizeDirection,
  reorderElementAnimation,
} from './core/animationEngine';
import {
  ADDIN_CATALOG,
  AddinId,
  buildAcademicThesisSlides,
  buildBilingualMirrorSlides,
  buildBreaktimeTimerElements,
  buildCustomTopicDeckSlides,
  buildDataStorytellerSlides,
  buildEmojiReactionsElements,
  buildGammaDeckSlides,
  buildLucidchartFlowElements,
  buildMentimeterElements,
  buildNounProjectIconRowElements,
  buildOfficeTimelineElements,
  buildPexelsPhotoGridElements,
  buildPhetStemElements,
  buildPitchDeckSlides,
  buildPixtonCharacterElements,
  buildQrBridgeElements,
  buildShowmasterCountdownElements,
  buildShowmasterIntermediateSlide,
  buildShowmasterIntroSlide,
  buildShowmasterLowerThirdElements,
  buildShowmasterOutroSlide,
  buildSlidoQuizElements,
  buildStoryArcSlides,
  buildThinkCellBridgeElements,
  buildWatermarkBadgeElement,
  buildWorkshopGamifierSlides,
  buildPnLStatementElements,
  buildUnitEconomicsElements,
  buildBudgetVarianceElements,
  buildSalesPipelineElements,
  buildCustomerPersonaElements,
  buildCampaignRoiElements,
  buildRaciMatrixElements,
  buildHiringScorecardElements,
  buildSopChecklistElements,
  buildClinicalSoapElements,
  buildPatientPathwayElements,
  buildRiskComplianceElements,
  buildContractSummaryElements,
  buildSystemArchElements,
  buildSprintRetroElements,
  buildRubricGridElements,
  buildEsgImpactElements,
  buildArabicExecutiveBriefElements,
  CustomDeckGeneratorOptions,
  DEFAULT_INSTALLED_ADDINS,
  DEFAULT_SHOWMASTER_CONFIG,
  ShowmasterConfig,
} from './core/addinsEngine';
import {
  autoFixAllAuditIssues,
  autoFixAuditIssue,
  DeckAuditIssue,
} from './core/deckAuditEngine';
import {
  DEFAULT_DRAW_PENS,
  DrawPenPreset,
  recognizeInkAsEquation,
  recognizeInkAsShape,
} from './core/drawEngine';
import {
  downloadBinaryFile,
  exportPresentationAsHtml,
  exportPresentationAsPdf,
  exportSlideAsImage,
  exportSlideAsSvg,
  renderSlideToSvg,
} from './core/exportEngine';
import { ElementPatchEntry } from './core/tidyEngine';
import {
  applyColorSchemeToPresentation,
  applyEffectStyleToPresentation,
  applyFontPairToPresentation,
  DesignBackgroundStyle,
  DesignColorScheme,
  DesignEffectStyle,
  DesignFontPair,
} from './core/designEngine';
import {
  ActionButtonPreset,
  buildActionButtonElement,
  buildSlideZoomCard,
  buildTableRows,
  buildWordArtElement,
  InsertIconItem,
  WordArtStylePreset,
} from './core/insertCatalog';
import { clearTextFormattingPatch } from './core/homeCatalog';
import { buildSlideFromLayout, buildSmartArtElements, SmartArtKind } from './core/layouts';
import { exportToPptx, importFromPptx } from './core/pptxEngine';
import { mergeSlideshowSettings } from './core/slideshowEngine';
import { createInitialPresentation, nextId } from './core/templates';
import { playTransitionSound } from './core/transitionEngine';
import { computeFitToWindowZoom, DeckMacroId, runDeckMacro } from './core/viewEngine';
import {
  AnimationKind,
  AspectRatio,
  BrandKit,
  ChartElement,
  ChartKind,
  ColorDisplayMode,
  DrawInkStroke,
  DrawToolMode,
  ElementAnimation,
  HandoutSlidesPerPage,
  HeaderFooterConfig,
  ImageFrameShape,
  Presentation,
  RibbonTab,
  ShapeElement,
  ShapeKind,
  Slide,
  SlideElement,
  SlideLayoutKind,
  SlideshowSettings,
  SlideTransition,
  TemplateDefinition,
  TextElement,
  ThemeSpec,
  ViewDirectionMode,
  WorkspaceViewMode,
} from './core/types';

function replaceSubstring(haystack: string, query: string, replacement: string, matchCase: boolean): string {
  if (!query) return haystack;
  if (matchCase) {
    return haystack.split(query).join(replacement);
  }
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return haystack.replace(new RegExp(escaped, 'gi'), replacement);
}

export default function App() {
  const [presentation, setPresentation] = useState<Presentation>(() => createInitialPresentation());
  const [activeSlideId, setActiveSlideId] = useState<string>(() => presentation.slides[0].id);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [selectedForExport, setSelectedForExport] = useState<Set<string>>(() => new Set());
  const [clipboard, setClipboard] = useState<SlideElement[]>([]);

  const [past, setPast] = useState<Presentation[]>([]);
  const [future, setFuture] = useState<Presentation[]>([]);

  const [activeTab, setActiveTab] = useState<RibbonTab>('home');
  const [viewMode, setViewMode] = useState<WorkspaceViewMode>('normal');
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [zoom, setZoom] = useState<number>(85);
  const [showGrid, setShowGrid] = useState<boolean>(false);
  const [showRulers, setShowRulers] = useState<boolean>(false);
  const [showGuides, setShowGuides] = useState<boolean>(false);
  const [colorDisplayMode, setColorDisplayMode] = useState<ColorDisplayMode>('color');
  const [viewDirection, setViewDirection] = useState<ViewDirectionMode>('ltr');
  const [handoutSlidesPerPage, setHandoutSlidesPerPage] = useState<HandoutSlidesPerPage>(4);
  const [splitSlideId, setSplitSlideId] = useState<string | null>(null);
  const [splitPaneWidth, setSplitPaneWidth] = useState<number>(320);
  const [showThumbnails, setShowThumbnails] = useState<boolean>(true);
  const [showProperties, setShowProperties] = useState<boolean>(false);
  const [showAnimationPane, setShowAnimationPane] = useState<boolean>(false);
  const [showNotes, setShowNotes] = useState<boolean>(false);
  const [ribbonCollapsed, setRibbonCollapsed] = useState<boolean>(false);
  const [thumbsWidth, setThumbsWidth] = useState<number>(212);
  const [canvaWidth, setCanvaWidth] = useState<number>(288);
  const [propsWidth, setPropsWidth] = useState<number>(288);
  const [animPaneWidth, setAnimPaneWidth] = useState<number>(308);
  const [aiWidth, setAiWidth] = useState<number>(320);
  const [notesHeight, setNotesHeight] = useState<number>(110);
  const [animPreviewTick, setAnimPreviewTick] = useState<number>(0);
  const [animPreviewTargetId, setAnimPreviewTargetId] = useState<string | null>(null);
  const [transitionPreviewTick, setTransitionPreviewTick] = useState<number>(0);
  const mainStageContainerRef = useRef<HTMLDivElement | null>(null);

  const [formatPainterStyle, setFormatPainterStyle] = useState<{
    sourceType: 'text' | 'shape';
    patch: Partial<TextElement> | Partial<ShapeElement>;
  } | null>(null);
  const [animationPainterSpec, setAnimationPainterSpec] = useState<ElementAnimation | null>(null);

  const [editingChartId, setEditingChartId] = useState<string | null>(null);
  const [showAiDrawer, setShowAiDrawer] = useState<boolean>(false);
  const [showCanvaDrawer, setShowCanvaDrawer] = useState<boolean>(false);
  const [canvaRequestedTab, setCanvaRequestedTab] = useState<{
    tab: 'ai' | 'templates' | 'layouts' | 'elements' | 'text' | 'photos' | 'brand';
    nonce: number;
  } | null>(null);
  const [brandKit, setBrandKit] = useState<BrandKit>(DEFAULT_BRAND_KIT);
  const [showTemplatesModal, setShowTemplatesModal] = useState<boolean>(false);
  const [showProjectsModal, setShowProjectsModal] = useState<boolean>(false);
  const [showExportModal, setShowExportModal] = useState<boolean>(false);
  const [showRustModal, setShowRustModal] = useState<boolean>(false);
  const [showBrandModal, setShowBrandModal] = useState<boolean>(false);
  const [showFindReplace, setShowFindReplace] = useState<boolean>(false);
  const [showHeaderFooter, setShowHeaderFooter] = useState<boolean>(false);
  const [showCustomSize, setShowCustomSize] = useState<boolean>(false);
  const [showCommentsDrawer, setShowCommentsDrawer] = useState<boolean>(false);
  const [commentDraft, setCommentDraft] = useState<string>('');
  const [drawInputActive, setDrawInputActive] = useState<boolean>(false);
  const [drawToolMode, setDrawToolMode] = useState<DrawToolMode>('select');
  const [drawPens, setDrawPens] = useState<DrawPenPreset[]>(DEFAULT_DRAW_PENS);
  const [activeDrawPenId, setActiveDrawPenId] = useState<string>('pen_black');
  const [drawRulerOpen, setDrawRulerOpen] = useState<boolean>(false);
  const [drawRulerAngle, setDrawRulerAngle] = useState<number>(0);
  const [inkReplayTick, setInkReplayTick] = useState<number>(0);
  const [selectedInkIds, setSelectedInkIds] = useState<string[]>([]);
  const [showAddinsModal, setShowAddinsModal] = useState<boolean>(false);
  const [showProjectPlanModal, setShowProjectPlanModal] = useState<boolean>(false);
  const [showPollStudioModal, setShowPollStudioModal] = useState<boolean>(false);
  const [showStrategyMatrixModal, setShowStrategyMatrixModal] = useState<boolean>(false);
  const [showStatModelModal, setShowStatModelModal] = useState<boolean>(false);
  const [showDeckGeneratorModal, setShowDeckGeneratorModal] = useState<boolean>(false);
  const [showCommandPalette, setShowCommandPalette] = useState<boolean>(false);
  const [showDeckAudit, setShowDeckAudit] = useState<boolean>(false);
  const [showLayersPane, setShowLayersPane] = useState<boolean>(false);
  const [showSmartRemix, setShowSmartRemix] = useState<boolean>(false);
  const [showDeckInsights, setShowDeckInsights] = useState<boolean>(false);
  const [showStyleSync, setShowStyleSync] = useState<boolean>(false);
  const [showStoryboard, setShowStoryboard] = useState<boolean>(false);
  const [showInfographicStudio, setShowInfographicStudio] = useState<boolean>(false);
  const [showMindMapStudio, setShowMindMapStudio] = useState<boolean>(false);
  const [showEquationLibrary, setShowEquationLibrary] = useState<boolean>(false);
  const [showCourseStudio, setShowCourseStudio] = useState<boolean>(false);
  const [showOmniCourseStudio, setShowOmniCourseStudio] = useState<boolean>(false);
  const [showGraphicStoryStudio, setShowGraphicStoryStudio] = useState<boolean>(false);
  const [studioModalMode, setStudioModalMode] = useState<StudioRenderMode | null>(null);
  const [helpModalSection, setHelpModalSection] = useState<HelpSection | null>(null);
  const [installedAddinIds, setInstalledAddinIds] = useState<AddinId[]>(() => {
    try {
      const saved = localStorage.getItem('alpha_slides_installed_addins');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed as AddinId[];
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_INSTALLED_ADDINS;
  });
  const [showmasterConfig, setShowmasterConfig] = useState<ShowmasterConfig>(DEFAULT_SHOWMASTER_CONFIG);
  const [isRecordingMedia, setIsRecordingMedia] = useState<boolean>(false);
  const activeRecorderRef = useRef<{
    recorder: MediaRecorder;
    stream: MediaStream;
    kind: 'audio' | 'video';
    title: string;
  } | null>(null);
  const [slideshowState, setSlideshowState] = useState<{
    open: boolean;
    startIndex: number;
    presenter: boolean;
    mode?: 'present' | 'rehearse' | 'record';
    customShowId?: string;
  }>({
    open: false,
    startIndex: 0,
    presenter: false,
    mode: 'present',
  });

  const [isSaving, setIsSaving] = useState(false);
  const [lastSavedText, setLastSavedText] = useState('Local draft');
  const [toast, setToast] = useState<string | null>(null);
  const dirtyRef = useRef(false);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 4200);
  }, []);

  useEffect(() => {
    fetchJson<{ preferences?: { theme?: string; brand_kit?: string } }>('/api/preferences')
      .then((data) => {
        if (data?.preferences?.theme === 'dark') {
          setDarkMode(true);
        }
        if (data?.preferences?.brand_kit) {
          try {
            const parsed = JSON.parse(data.preferences.brand_kit) as BrandKit;
            if (Array.isArray(parsed.colors) && parsed.colors.length >= 3) {
              setBrandKit(parsed);
            }
          } catch {
            // ignore malformed JSON
          }
        }
      })
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    fetchJson('/api/preferences', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key: 'theme', value: darkMode ? 'dark' : 'light' }),
    }).catch(() => undefined);
  }, [darkMode]);

  const activeSlide = useMemo(
    () => presentation.slides.find((s) => s.id === activeSlideId) ?? presentation.slides[0],
    [presentation.slides, activeSlideId]
  );

  const activeSlideIndex = useMemo(
    () => Math.max(0, presentation.slides.findIndex((s) => s.id === activeSlide.id)),
    [presentation.slides, activeSlide.id]
  );

  const selectedElements = useMemo(
    () => activeSlide.elements.filter((e) => selectedIds.includes(e.id)),
    [activeSlide.elements, selectedIds]
  );

  const editingChart = useMemo(() => {
    if (!editingChartId) return null;
    const found = activeSlide.elements.find((e) => e.id === editingChartId);
    return found?.type === 'chart' ? found : null;
  }, [activeSlide.elements, editingChartId]);

  const commitPresentation = useCallback(
    (updater: (prev: Presentation) => Presentation, recordHistory = true) => {
      dirtyRef.current = true;
      setPresentation((prev) => {
        const next = { ...updater(prev), updatedAt: new Date().toISOString() };
        if (recordHistory) {
          setPast((p) => [...p.slice(-29), prev]);
          setFuture([]);
        }
        return next;
      });
    },
    []
  );

  const handleUndo = useCallback(() => {
    setPast((p) => {
      if (p.length === 0) return p;
      const previous = p[p.length - 1];
      setPresentation((curr) => {
        setFuture((f) => [curr, ...f]);
        return previous;
      });
      setSelectedIds([]);
      return p.slice(0, -1);
    });
  }, []);

  const handleRedo = useCallback(() => {
    setFuture((f) => {
      if (f.length === 0) return f;
      const next = f[0];
      setPresentation((curr) => {
        setPast((p) => [...p, curr]);
        return next;
      });
      setSelectedIds([]);
      return f.slice(1);
    });
  }, []);

  const saveToSqlite = useCallback(
    async (silent = false) => {
      setIsSaving(true);
      try {
        await fetchJson('/api/projects', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: presentation.id,
            title: presentation.title,
            aspectRatio: presentation.dimensions.aspectRatio,
            themeId: presentation.theme.id,
            slideCount: presentation.slides.length,
            dataJson: JSON.stringify(presentation),
          }),
        });
        dirtyRef.current = false;
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setLastSavedText(`Saved ${time}`);
        if (!silent) notify('Presentation saved to local SQLite database.');
      } catch (err) {
        if (!silent) notify(err instanceof Error ? err.message : 'Unable to save project to backend SQLite.');
      } finally {
        setIsSaving(false);
      }
    },
    [presentation, notify]
  );

  useEffect(() => {
    const id = setInterval(() => {
      if (dirtyRef.current) {
        saveToSqlite(true);
      }
    }, 12000);
    return () => clearInterval(id);
  }, [saveToSqlite]);

  const updateActiveSlide = useCallback(
    (patch: Partial<Slide>) => {
      commitPresentation((prev) => ({
        ...prev,
        slides: prev.slides.map((s) => (s.id === activeSlide.id ? { ...s, ...patch } : s)),
      }));
    },
    [activeSlide.id, commitPresentation]
  );

  const updateElement = useCallback(
    (id: string, patch: Partial<SlideElement>, recordHistory = true) => {
      commitPresentation(
        (prev) => ({
          ...prev,
          slides: prev.slides.map((s) =>
            s.id === activeSlide.id
              ? {
                  ...s,
                  elements: s.elements.map((el) =>
                    el.id === id ? ({ ...el, ...patch } as SlideElement) : el
                  ),
                }
              : s
          ),
        }),
        recordHistory
      );
    },
    [activeSlide.id, commitPresentation]
  );

  const addElementToSlide = useCallback(
    (el: SlideElement) => {
      commitPresentation((prev) => ({
        ...prev,
        slides: prev.slides.map((s) =>
          s.id === activeSlide.id ? { ...s, elements: [...s.elements, el] } : s
        ),
      }));
      setSelectedIds([el.id]);
    },
    [activeSlide.id, commitPresentation]
  );

  const handleAddSlideWithLayout = useCallback(
    (layout: SlideLayoutKind) => {
      const newSlide = buildSlideFromLayout(
        layout,
        presentation.theme,
        presentation.dimensions,
        presentation.slides.length + 1
      );
      commitPresentation((prev) => ({
        ...prev,
        slides: [...prev.slides, newSlide],
      }));
      setActiveSlideId(newSlide.id);
      setSelectedIds([]);
      setViewMode('normal');
    },
    [presentation.theme, presentation.dimensions, presentation.slides.length, commitPresentation]
  );

  const handleAddSlide = useCallback(() => {
    handleAddSlideWithLayout('title_content');
  }, [handleAddSlideWithLayout]);

  const handleApplyLayoutToActive = useCallback(
    (layout: SlideLayoutKind) => {
      const built = buildSlideFromLayout(layout, presentation.theme, presentation.dimensions, activeSlideIndex + 1);
      updateActiveSlide({ layout, elements: built.elements });
      setSelectedIds([]);
      notify(`Applied "${built.title}" layout.`);
    },
    [presentation.theme, presentation.dimensions, activeSlideIndex, updateActiveSlide, notify]
  );

  const handleDuplicateSlide = useCallback(
    (targetId = activeSlide.id) => {
      const source = presentation.slides.find((s) => s.id === targetId);
      if (!source) return;
      const cloned: Slide = {
        ...JSON.parse(JSON.stringify(source)),
        id: nextId('slide'),
        title: `${source.title} (Copy)`,
      };
      cloned.elements = cloned.elements.map((e) => ({ ...e, id: nextId(e.type.slice(0, 3)) }));
      const idx = presentation.slides.findIndex((s) => s.id === targetId);
      commitPresentation((prev) => {
        const nextSlides = [...prev.slides];
        nextSlides.splice(idx + 1, 0, cloned);
        return { ...prev, slides: nextSlides };
      });
      setActiveSlideId(cloned.id);
    },
    [activeSlide.id, presentation.slides, commitPresentation]
  );

  const handleDeleteSlide = useCallback(
    (targetId = activeSlide.id) => {
      if (presentation.slides.length <= 1) return;
      const idx = presentation.slides.findIndex((s) => s.id === targetId);
      const remaining = presentation.slides.filter((s) => s.id !== targetId);
      commitPresentation((prev) => ({ ...prev, slides: remaining }));
      if (targetId === activeSlideId) {
        const nextSlide = remaining[Math.min(idx, remaining.length - 1)];
        setActiveSlideId(nextSlide.id);
      }
      setSelectedIds([]);
    },
    [activeSlide.id, activeSlideId, presentation.slides, commitPresentation]
  );

  const handleToggleHideSlide = useCallback(
    (targetId = activeSlide.id) => {
      commitPresentation((prev) => ({
        ...prev,
        slides: prev.slides.map((s) => (s.id === targetId ? { ...s, hidden: !s.hidden } : s)),
      }));
    },
    [activeSlide.id, commitPresentation]
  );

  const handleUpdateSlideshowSettings = useCallback(
    (patch: Partial<SlideshowSettings>) => {
      commitPresentation((prev) => ({
        ...prev,
        slideshowSettings: {
          ...mergeSlideshowSettings(prev.slideshowSettings),
          ...patch,
        },
      }));
    },
    [commitPresentation]
  );

  const handleSaveCustomShow = useCallback(
    (name: string, slideIds: string[]): string => {
      const id = nextId('cshow');
      commitPresentation((prev) => ({
        ...prev,
        customShows: [...(prev.customShows ?? []), { id, name, slideIds }],
      }));
      notify(`Saved custom show "${name}".`);
      return id;
    },
    [commitPresentation, notify]
  );

  const handleDeleteCustomShow = useCallback(
    (id: string) => {
      commitPresentation((prev) => {
        const nextShows = (prev.customShows ?? []).filter((c) => c.id !== id);
        const cur = mergeSlideshowSettings(prev.slideshowSettings);
        return {
          ...prev,
          customShows: nextShows,
          slideshowSettings:
            cur.activeCustomShowId === id
              ? { ...cur, rangeMode: 'all', activeCustomShowId: undefined }
              : cur,
        };
      });
    },
    [commitPresentation]
  );

  const handleSaveRehearsedTimings = useCallback(
    (timingsBySlideId: Record<string, number>) => {
      const updatedCount = Object.keys(timingsBySlideId).length;
      if (updatedCount === 0) return;
      commitPresentation((prev) => ({
        ...prev,
        slideshowSettings: {
          ...mergeSlideshowSettings(prev.slideshowSettings),
          useTimings: true,
        },
        slides: prev.slides.map((s) =>
          timingsBySlideId[s.id] !== undefined
            ? {
                ...s,
                transition: {
                  ...s.transition,
                  autoAdvanceAfterMs: timingsBySlideId[s.id],
                },
              }
            : s
        ),
      }));
      notify(`Saved rehearsed timings for ${updatedCount} slide(s).`);
    },
    [commitPresentation, notify]
  );

  const handleAttachRecordedAudio = useCallback(
    (slideId: string, dataUrl: string, title: string) => {
      commitPresentation((prev) => ({
        ...prev,
        slides: prev.slides.map((s) =>
          s.id === slideId
            ? {
                ...s,
                elements: [
                  ...s.elements,
                  {
                    id: nextId('aud'),
                    type: 'media',
                    mediaKind: 'audio',
                    x: 240,
                    y: 380,
                    width: 360,
                    height: 96,
                    rotation: 0,
                    opacity: 1,
                    zIndex: s.elements.length + 1,
                    src: dataUrl,
                    title,
                  },
                ],
              }
            : s
        ),
      }));
      notify(`Attached narration audio "${title}".`);
    },
    [commitPresentation, notify]
  );

  const handleReorderSlides = useCallback(
    (fromIdx: number, toIdx: number) => {
      commitPresentation((prev) => {
        const slides = [...prev.slides];
        const [moved] = slides.splice(fromIdx, 1);
        slides.splice(toIdx, 0, moved);
        return { ...prev, slides };
      });
    },
    [commitPresentation]
  );

  const handleDeleteSelected = useCallback(() => {
    if (selectedIds.length === 0) return;
    commitPresentation((prev) => ({
      ...prev,
      slides: prev.slides.map((s) =>
        s.id === activeSlide.id
          ? { ...s, elements: s.elements.filter((el) => !selectedIds.includes(el.id) || el.locked) }
          : s
      ),
    }));
    setSelectedIds([]);
  }, [activeSlide.id, selectedIds, commitPresentation]);

  const handleCopyElements = useCallback(() => {
    if (selectedElements.length === 0) return;
    setClipboard(JSON.parse(JSON.stringify(selectedElements)));
    notify(`Copied ${selectedElements.length} element(s).`);
  }, [selectedElements, notify]);

  const handleCutElements = useCallback(() => {
    if (selectedElements.length === 0) return;
    setClipboard(JSON.parse(JSON.stringify(selectedElements)));
    commitPresentation((prev) => ({
      ...prev,
      slides: prev.slides.map((s) =>
        s.id === activeSlide.id
          ? { ...s, elements: s.elements.filter((el) => !selectedIds.includes(el.id) || el.locked) }
          : s
      ),
    }));
    setSelectedIds([]);
    notify(`Cut ${selectedElements.length} element(s) to clipboard.`);
  }, [selectedElements, selectedIds, activeSlide.id, commitPresentation, notify]);

  const handlePasteElements = useCallback(() => {
    if (clipboard.length === 0) return;
    const pasted: SlideElement[] = clipboard.map((item, idx) => ({
      ...JSON.parse(JSON.stringify(item)),
      id: nextId(item.type.slice(0, 3)),
      locked: false,
      x: item.x + 24,
      y: item.y + 24,
      zIndex: activeSlide.elements.length + idx + 1,
    }));
    commitPresentation((prev) => ({
      ...prev,
      slides: prev.slides.map((s) =>
        s.id === activeSlide.id ? { ...s, elements: [...s.elements, ...pasted] } : s
      ),
    }));
    setSelectedIds(pasted.map((p) => p.id));
  }, [clipboard, activeSlide.id, activeSlide.elements.length, commitPresentation]);

  const handleDuplicateSelected = useCallback(() => {
    if (selectedElements.length === 0) return;
    const clones: SlideElement[] = selectedElements.map((item, idx) => ({
      ...JSON.parse(JSON.stringify(item)),
      id: nextId(item.type.slice(0, 3)),
      locked: false,
      x: item.x + 20,
      y: item.y + 20,
      zIndex: activeSlide.elements.length + idx + 1,
    }));
    commitPresentation((prev) => ({
      ...prev,
      slides: prev.slides.map((s) =>
        s.id === activeSlide.id ? { ...s, elements: [...s.elements, ...clones] } : s
      ),
    }));
    setSelectedIds(clones.map((c) => c.id));
  }, [selectedElements, activeSlide.id, activeSlide.elements.length, commitPresentation]);

  const handleUpdateSelectedElements = useCallback(
    (patch: Partial<SlideElement> | ((el: SlideElement) => Partial<SlideElement>)) => {
      if (selectedIds.length === 0) return;
      commitPresentation((prev) => ({
        ...prev,
        slides: prev.slides.map((s) =>
          s.id === activeSlide.id
            ? {
                ...s,
                elements: s.elements.map((el) => {
                  if (!selectedIds.includes(el.id) || el.locked) return el;
                  const resolved = typeof patch === 'function' ? patch(el) : patch;
                  return { ...el, ...resolved } as SlideElement;
                }),
              }
            : s
        ),
      }));
    },
    [selectedIds, activeSlide.id, commitPresentation]
  );

  const handleClearSelectedFormatting = useCallback(() => {
    if (selectedIds.length === 0) return;
    const clearPatch = clearTextFormattingPatch(presentation.theme);
    commitPresentation((prev) => ({
      ...prev,
      slides: prev.slides.map((s) =>
        s.id === activeSlide.id
          ? {
              ...s,
              elements: s.elements.map((el) => {
                if (!selectedIds.includes(el.id) || el.locked) return el;
                if (el.type === 'text') {
                  return { ...el, ...clearPatch };
                }
                if (el.type === 'shape') {
                  return {
                    ...el,
                    fill: presentation.theme.accent,
                    stroke: 'transparent',
                    strokeWidth: 0,
                    shadow: false,
                    opacity: 1,
                  };
                }
                return el;
              }),
            }
          : s
      ),
    }));
    notify('Cleared formatting on selection.');
  }, [selectedIds, activeSlide.id, presentation.theme, commitPresentation, notify]);

  const handleSelectByFilter = useCallback(
    (mode: 'all' | 'text' | 'shape' | 'clear') => {
      if (mode === 'clear') {
        setSelectedIds([]);
        return;
      }
      if (mode === 'all') {
        setSelectedIds(activeSlide.elements.map((e) => e.id));
        return;
      }
      setSelectedIds(activeSlide.elements.filter((e) => e.type === mode).map((e) => e.id));
    },
    [activeSlide.elements]
  );

  const handleToggleFormatPainter = useCallback(() => {
    if (formatPainterStyle) {
      setFormatPainterStyle(null);
      return;
    }
    const src = selectedElements[0];
    if (!src) return;
    if (src.type === 'text') {
      setFormatPainterStyle({
        sourceType: 'text',
        patch: {
          fontFamily: src.fontFamily,
          fontSize: src.fontSize,
          fontWeight: src.fontWeight,
          italic: src.italic,
          underline: src.underline,
          color: src.color,
          backgroundColor: src.backgroundColor,
          align: src.align,
          listStyle: src.listStyle,
          lineHeight: src.lineHeight,
          shadow: src.shadow,
        },
      });
      notify('Format Painter captured text style — click any text box to apply.');
    } else if (src.type === 'shape') {
      setFormatPainterStyle({
        sourceType: 'shape',
        patch: {
          fill: src.fill,
          stroke: src.stroke,
          strokeWidth: src.strokeWidth,
          cornerRadius: src.cornerRadius,
          shadow: src.shadow,
          labelColor: src.labelColor,
          labelSize: src.labelSize,
        },
      });
      notify('Format Painter captured shape style — click any shape to apply.');
    } else {
      notify('Select a text box or shape to copy formatting.');
    }
  }, [formatPainterStyle, selectedElements, notify]);

  const handleApplyFormatPainter = useCallback(
    (targetId: string) => {
      if (!formatPainterStyle) return;
      const target = activeSlide.elements.find((e) => e.id === targetId);
      if (!target || target.type !== formatPainterStyle.sourceType) {
        notify(`Format Painter requires a ${formatPainterStyle.sourceType} target.`);
        setFormatPainterStyle(null);
        return;
      }
      updateElement(targetId, formatPainterStyle.patch as Partial<SlideElement>, true);
      setSelectedIds([targetId]);
      setFormatPainterStyle(null);
      notify('Applied formatting.');
    },
    [formatPainterStyle, activeSlide.elements, updateElement, notify]
  );

  const selectedSingleElement = selectedElements.length === 1 ? selectedElements[0] : null;
  const activeAnimSchedule = useMemo(
    () => computeSlideAnimationSchedule(activeSlide.elements),
    [activeSlide.elements]
  );
  const selectedAnimIdx = selectedSingleElement
    ? activeAnimSchedule.ordered.findIndex((c) => c.elementId === selectedSingleElement.id)
    : -1;

  const triggerPreviewAnimations = useCallback((targetId: string | null = null) => {
    setAnimPreviewTargetId(targetId);
    setAnimPreviewTick((t) => t + 1);
  }, []);

  const triggerPreviewTransition = useCallback(() => {
    setTransitionPreviewTick((t) => t + 1);
    playTransitionSound(activeSlide.transition.sound);
  }, [activeSlide.transition.sound]);

  useEffect(() => {
    setTransitionPreviewTick(0);
  }, [activeSlideId]);

  const handleSetElementAnimationKind = useCallback(
    (kind: AnimationKind) => {
      if (!selectedSingleElement) return;
      const preset = getAnimationPreset(kind);
      if (kind === 'none') {
        updateElement(selectedSingleElement.id, { animation: undefined }, true);
        return;
      }
      const prev = selectedSingleElement.animation;
      updateElement(
        selectedSingleElement.id,
        {
          animation: {
            kind,
            durationMs: preset.defaultDurationMs,
            delayMs: prev?.delayMs ?? 0,
            order: prev?.order ?? getNextAnimationOrder(activeSlide.elements),
            direction: normalizeDirection(kind, prev?.direction),
            trigger: prev?.trigger ?? 'on_click',
            easing: prev?.easing ?? 'smooth',
            repeatCount: prev?.repeatCount ?? 1,
            chained: prev?.chained,
          },
        },
        true
      );
      triggerPreviewAnimations(selectedSingleElement.id);
    },
    [selectedSingleElement, activeSlide.elements, updateElement, triggerPreviewAnimations]
  );

  const handleAddElementAnimation = useCallback(
    (kind: Exclude<AnimationKind, 'none'>) => {
      if (!selectedSingleElement) return;
      const nextAnim = appendChainedAnimation(
        selectedSingleElement.animation,
        kind,
        getNextAnimationOrder(activeSlide.elements)
      );
      updateElement(selectedSingleElement.id, { animation: nextAnim }, true);
      triggerPreviewAnimations(selectedSingleElement.id);
      notify(`Added ${getAnimationPreset(kind).label} animation.`);
    },
    [selectedSingleElement, activeSlide.elements, updateElement, triggerPreviewAnimations, notify]
  );

  const handleUpdateElementAnimation = useCallback(
    (patch: Partial<ElementAnimation>) => {
      if (!selectedSingleElement?.animation) return;
      updateElement(
        selectedSingleElement.id,
        { animation: { ...selectedSingleElement.animation, ...patch } },
        true
      );
    },
    [selectedSingleElement, updateElement]
  );

  const handleReorderAnimation = useCallback(
    (targetId: string, dir: 'earlier' | 'later') => {
      commitPresentation((prev) => ({
        ...prev,
        slides: prev.slides.map((s) =>
          s.id === activeSlide.id
            ? { ...s, elements: reorderElementAnimation(s.elements, targetId, dir) }
            : s
        ),
      }));
    },
    [activeSlide.id, commitPresentation]
  );

  const handleToggleAnimationPainter = useCallback(() => {
    if (animationPainterSpec) {
      setAnimationPainterSpec(null);
      return;
    }
    if (!selectedSingleElement?.animation || selectedSingleElement.animation.kind === 'none') return;
    setAnimationPainterSpec({
      ...selectedSingleElement.animation,
      chained: selectedSingleElement.animation.chained
        ? [...selectedSingleElement.animation.chained]
        : undefined,
    });
    notify('Animation Painter active — click any element on the slide to apply animation.');
  }, [animationPainterSpec, selectedSingleElement, notify]);

  const handleApplyAnimationPainter = useCallback(
    (targetId: string) => {
      if (!animationPainterSpec) return;
      updateElement(
        targetId,
        {
          animation: {
            ...animationPainterSpec,
            order: getNextAnimationOrder(activeSlide.elements),
          },
        },
        true
      );
      setSelectedIds([targetId]);
      setAnimationPainterSpec(null);
      triggerPreviewAnimations(targetId);
      notify('Applied copied animation & timing.');
    },
    [animationPainterSpec, activeSlide.elements, updateElement, triggerPreviewAnimations, notify]
  );

  // Global keyboard shortcuts (Undo, Redo, Copy, Paste, Duplicate, Select All, Find & Replace, Arrow Nudge)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (slideshowState.open) return;
      const tag = (e.target as HTMLElement)?.tagName;
      const isEditingInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShowCommandPalette((v) => !v);
        return;
      }

      if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === 'f' || e.key.toLowerCase() === 'h')) {
        e.preventDefault();
        setShowFindReplace(true);
        return;
      }

      if (isEditingInput) return;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        handleUndo();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        handleRedo();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c' && selectedIds.length > 0) {
        e.preventDefault();
        handleCopyElements();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'x' && selectedIds.length > 0) {
        e.preventDefault();
        handleCutElements();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'v' && clipboard.length > 0) {
        e.preventDefault();
        handlePasteElements();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd' && selectedIds.length > 0) {
        e.preventDefault();
        handleDuplicateSelected();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setSelectedIds(activeSlide.elements.map((el) => el.id));
      } else if ((e.key === 'Delete' || e.key === 'Backspace') && selectedIds.length > 0) {
        e.preventDefault();
        handleDeleteSelected();
      } else if (
        ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key) &&
        selectedIds.length > 0
      ) {
        e.preventDefault();
        const step = e.shiftKey ? 10 : 1;
        const dx = e.key === 'ArrowLeft' ? -step : e.key === 'ArrowRight' ? step : 0;
        const dy = e.key === 'ArrowUp' ? -step : e.key === 'ArrowDown' ? step : 0;
        commitPresentation((prev) => ({
          ...prev,
          slides: prev.slides.map((s) =>
            s.id === activeSlide.id
              ? {
                  ...s,
                  elements: s.elements.map((el) =>
                    selectedIds.includes(el.id) && !el.locked
                      ? { ...el, x: el.x + dx, y: el.y + dy }
                      : el
                  ),
                }
              : s
          ),
        }));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    slideshowState.open,
    selectedIds,
    clipboard.length,
    activeSlide.id,
    activeSlide.elements,
    handleUndo,
    handleRedo,
    handleCopyElements,
    handleCutElements,
    handlePasteElements,
    handleDuplicateSelected,
    handleDeleteSelected,
    commitPresentation,
  ]);

  const handleLayerAction = (action: 'front' | 'forward' | 'backward' | 'back') => {
    if (selectedIds.length === 0) return;
    const maxZ = Math.max(...activeSlide.elements.map((e) => e.zIndex), 1);
    const minZ = Math.min(...activeSlide.elements.map((e) => e.zIndex), 1);
    commitPresentation((prev) => ({
      ...prev,
      slides: prev.slides.map((s) => {
        if (s.id !== activeSlide.id) return s;
        return {
          ...s,
          elements: s.elements.map((el) => {
            if (!selectedIds.includes(el.id)) return el;
            const zIndex =
              action === 'front'
                ? maxZ + 1
                : action === 'back'
                  ? Math.max(0, minZ - 1)
                  : action === 'forward'
                    ? el.zIndex + 1
                    : Math.max(0, el.zIndex - 1);
            return { ...el, zIndex };
          }),
        };
      }),
    }));
  };

  const handleAlignAction = (align: 'left' | 'center' | 'right' | 'top' | 'middle' | 'bottom') => {
    const { width, height } = presentation.dimensions;
    commitPresentation((prev) => ({
      ...prev,
      slides: prev.slides.map((s) => {
        if (s.id !== activeSlide.id) return s;
        return {
          ...s,
          elements: s.elements.map((el) => {
            if (!selectedIds.includes(el.id) || el.locked) return el;
            if (align === 'left') return { ...el, x: 40 };
            if (align === 'center') return { ...el, x: Math.round((width - el.width) / 2) };
            if (align === 'right') return { ...el, x: width - el.width - 40 };
            if (align === 'top') return { ...el, y: 40 };
            if (align === 'middle') return { ...el, y: Math.round((height - el.height) / 2) };
            return { ...el, y: height - el.height - 40 };
          }),
        };
      }),
    }));
  };

  const handleDistributeAction = (axis: 'horizontal' | 'vertical') => {
    const targets = activeSlide.elements.filter((e) => selectedIds.includes(e.id) && !e.locked);
    if (targets.length < 3) return;
    const sorted = [...targets].sort((a, b) => (axis === 'horizontal' ? a.x - b.x : a.y - b.y));
    const first = sorted[0];
    const last = sorted[sorted.length - 1];
    const positions = new Map<string, number>();

    if (axis === 'horizontal') {
      const span = last.x - first.x;
      const step = span / (sorted.length - 1);
      sorted.forEach((el, i) => positions.set(el.id, Math.round(first.x + i * step)));
    } else {
      const span = last.y - first.y;
      const step = span / (sorted.length - 1);
      sorted.forEach((el, i) => positions.set(el.id, Math.round(first.y + i * step)));
    }

    commitPresentation((prev) => ({
      ...prev,
      slides: prev.slides.map((s) =>
        s.id === activeSlide.id
          ? {
              ...s,
              elements: s.elements.map((el) => {
                const pos = positions.get(el.id);
                if (pos === undefined) return el;
                return axis === 'horizontal' ? { ...el, x: pos } : { ...el, y: pos };
              }),
            }
          : s
      ),
    }));
  };

  const handleGroupSelected = () => {
    if (selectedIds.length < 2) return;
    const gid = nextId('grp');
    commitPresentation((prev) => ({
      ...prev,
      slides: prev.slides.map((s) =>
        s.id === activeSlide.id
          ? {
              ...s,
              elements: s.elements.map((el) =>
                selectedIds.includes(el.id) ? { ...el, groupId: gid } : el
              ),
            }
          : s
      ),
    }));
    notify('Grouped selected elements.');
  };

  const handleUngroupSelected = () => {
    commitPresentation((prev) => ({
      ...prev,
      slides: prev.slides.map((s) =>
        s.id === activeSlide.id
          ? {
              ...s,
              elements: s.elements.map((el) =>
                selectedIds.includes(el.id) ? { ...el, groupId: undefined } : el
              ),
            }
          : s
      ),
    }));
  };

  const handleAddText = () => {
    addElementToSlide({
      id: nextId('txt'),
      type: 'text',
      x: 120,
      y: 150,
      width: 420,
      height: 110,
      rotation: 0,
      opacity: 1,
      zIndex: activeSlide.elements.length + 1,
      text: 'Double-click to edit text',
      fontFamily: presentation.theme.bodyFont,
      fontSize: 20,
      fontWeight: '500',
      italic: false,
      underline: false,
      color: presentation.theme.primaryText,
      backgroundColor: 'transparent',
      align: 'left',
      listStyle: 'none',
      lineHeight: 1.35,
    });
  };

  const handleAddShape = (kind: ShapeKind) => {
    addElementToSlide({
      id: nextId('shp'),
      type: 'shape',
      shapeKind: kind,
      x: 240,
      y: 180,
      width: kind === 'line' ? 260 : kind === 'pentagon' ? 210 : 180,
      height: kind === 'line' ? 24 : 130,
      rotation: 0,
      opacity: 1,
      zIndex: activeSlide.elements.length + 1,
      fill: presentation.theme.accent,
      stroke: 'transparent',
      strokeWidth: kind === 'line' ? 3 : 0,
      cornerRadius: kind === 'rounded' || kind === 'callout' ? 12 : 0,
      label: kind === 'callout' ? 'Key Insight' : undefined,
      labelColor: '#FFFFFF',
    });
  };

  const handleInsertSmartArt = (kind: SmartArtKind) => {
    const created = buildSmartArtElements(kind, presentation.theme, activeSlide.elements.length + 1);
    commitPresentation((prev) => ({
      ...prev,
      slides: prev.slides.map((s) =>
        s.id === activeSlide.id ? { ...s, elements: [...s.elements, ...created] } : s
      ),
    }));
    setSelectedIds(created.map((c) => c.id));
    notify('Inserted SmartArt grouped diagram.');
  };

  const handleAddChart = (chartType: ChartKind) => {
    const newChart: ChartElement = {
      id: nextId('cht'),
      type: 'chart',
      chartType,
      x: 180,
      y: 110,
      width: 520,
      height: 330,
      rotation: 0,
      opacity: 1,
      zIndex: activeSlide.elements.length + 1,
      title: `${chartType.charAt(0).toUpperCase() + chartType.slice(1)} Analysis`,
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      series: [
        { name: 'Series A', color: presentation.theme.chartPalette[0], values: [24, 38, 45, 62] },
        { name: 'Series B', color: presentation.theme.chartPalette[1], values: [18, 29, 36, 48] },
      ],
      showLegend: true,
      showGrid: true,
      backgroundColor: presentation.theme.surface,
      textColor: presentation.theme.primaryText,
    };
    addElementToSlide(newChart);
  };

  const handleAddTable = (rows = 4, cols = 4) => {
    const safeRows = Math.max(1, Math.min(8, rows));
    const safeCols = Math.max(1, Math.min(8, cols));
    const tableRows =
      safeRows === 4 && safeCols === 4
        ? [
            ['Segment', 'FY25', 'FY26', 'YoY'],
            ['Enterprise', '84.2', '108.6', '+29%'],
            ['Mid-Market', '51.0', '64.4', '+26%'],
            ['Research', '43.0', '52.1', '+21%'],
          ]
        : buildTableRows(safeRows, safeCols);
    addElementToSlide({
      id: nextId('tbl'),
      type: 'table',
      x: 160,
      y: 130,
      width: Math.min(720, Math.max(300, safeCols * 120)),
      height: Math.min(390, Math.max(120, safeRows * 44)),
      rotation: 0,
      opacity: 1,
      zIndex: activeSlide.elements.length + 1,
      rows: tableRows,
      headerRow: true,
      bandedRows: true,
      bandedBg: '#F1F5F9',
      headerBg: presentation.theme.accent || '#0F172A',
      headerColor: '#FFFFFF',
      cellBg: '#FFFFFF',
      cellColor: '#0F172A',
      borderColor: '#CBD5E1',
      fontSize: 13,
    });
  };

  const handleAddEquation = (latex = '\\hat{\\beta} = (X^T X)^{-1} X^T y') => {
    addElementToSlide({
      id: nextId('eq'),
      type: 'equation',
      x: 180,
      y: 200,
      width: 480,
      height: 76,
      rotation: 0,
      opacity: 1,
      zIndex: activeSlide.elements.length + 1,
      latex,
      fontSize: 22,
      color: presentation.theme.primaryText,
      backgroundColor: presentation.theme.surface,
    });
  };

  const handleInsertWordArt = (preset: WordArtStylePreset) => {
    addElementToSlide(buildWordArtElement(preset, nextId('wa'), activeSlide.elements.length + 1));
    notify(`Inserted WordArt "${preset.label}".`);
  };

  const handleInsertSymbol = (symbol: string) => {
    if (selectedSingleElement?.type === 'text') {
      updateElement(selectedSingleElement.id, { text: `${selectedSingleElement.text}${symbol}` }, true);
      notify(`Appended "${symbol}" to selected text box.`);
      return;
    }
    addElementToSlide({
      id: nextId('sym'),
      type: 'text',
      x: Math.round((presentation.dimensions.width - 96) / 2),
      y: Math.round((presentation.dimensions.height - 72) / 2),
      width: 96,
      height: 72,
      rotation: 0,
      opacity: 1,
      zIndex: activeSlide.elements.length + 1,
      text: symbol,
      fontFamily: presentation.theme.headingFont,
      fontSize: 40,
      fontWeight: '700',
      italic: false,
      underline: false,
      color: presentation.theme.primaryText,
      backgroundColor: 'transparent',
      align: 'center',
      listStyle: 'none',
      lineHeight: 1.1,
    });
  };

  const handleInsertDateStamp = () => {
    const today = new Date().toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
    const bgHex = (activeSlide.backgroundColor || presentation.theme.background || '#FFFFFF').replace('#', '');
    let isDarkBg = false;
    if (/^[0-9a-fA-F]{6}$/.test(bgHex)) {
      const r = parseInt(bgHex.slice(0, 2), 16);
      const g = parseInt(bgHex.slice(2, 4), 16);
      const b = parseInt(bgHex.slice(4, 6), 16);
      isDarkBg = (0.299 * r + 0.587 * g + 0.114 * b) < 135;
    }
    addElementToSlide({
      id: nextId('date'),
      type: 'text',
      x: 44,
      y: presentation.dimensions.height - 62,
      width: 200,
      height: 36,
      rotation: 0,
      opacity: 1,
      zIndex: activeSlide.elements.length + 1,
      text: today,
      fontFamily: presentation.theme.bodyFont,
      fontSize: 15,
      fontWeight: '600',
      italic: false,
      underline: false,
      color: isDarkBg ? '#F8FAFC' : '#0F172A',
      backgroundColor: isDarkBg ? 'rgba(15,23,42,0.55)' : 'rgba(241,245,249,0.9)',
      align: 'center',
      listStyle: 'none',
      lineHeight: 1.2,
      borderRadius: 999,
    });
    notify(`Inserted Date stamp (${today}) on slide.`);
  };

  const handleToggleSlideNumberFooter = () => {
    const baseHf: HeaderFooterConfig = presentation.headerFooter ?? {
      showSlideNumber: false,
      showDate: false,
      dateText: new Date().toLocaleDateString(),
      showFooter: false,
      footerText: 'Alpha Slides',
      skipTitleSlide: false,
    };
    const nextShow = !baseHf.showSlideNumber;
    commitPresentation((prev) => ({
      ...prev,
      headerFooter: {
        ...baseHf,
        showSlideNumber: nextShow,
        skipTitleSlide: false,
      },
    }));
    notify(nextShow ? 'Slide numbers enabled on slides.' : 'Slide numbers hidden.');
  };

  const handleInsertIcon = (icon: InsertIconItem) => {
    addElementToSlide({
      id: nextId('ico'),
      type: 'image',
      x: Math.round((presentation.dimensions.width - 96) / 2),
      y: Math.round((presentation.dimensions.height - 96) / 2),
      width: 96,
      height: 96,
      rotation: 0,
      opacity: 1,
      zIndex: activeSlide.elements.length + 1,
      src: icon.src,
      alt: icon.title,
      objectFit: 'contain',
      borderRadius: 0,
    });
  };

  const handleInsertStockPhotoUrl = (src: string, title: string) => {
    addElementToSlide({
      id: nextId('img'),
      type: 'image',
      x: Math.round((presentation.dimensions.width - 360) / 2),
      y: Math.round((presentation.dimensions.height - 220) / 2),
      width: 360,
      height: 220,
      rotation: 0,
      opacity: 1,
      zIndex: activeSlide.elements.length + 1,
      src,
      alt: title,
      objectFit: 'cover',
      borderRadius: 12,
    });
  };

  const handleInsertPhotoAlbum = (files: FileList) => {
    const fileArr = Array.from(files).slice(0, 12);
    if (fileArr.length === 0) return;
    Promise.all(
      fileArr.map(
        (f) =>
          new Promise<{ name: string; src: string }>((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve({ name: f.name.replace(/\.[^.]+$/, ''), src: String(reader.result ?? '') });
            reader.onerror = () => resolve({ name: f.name, src: '' });
            reader.readAsDataURL(f);
          })
      )
    ).then((loaded) => {
      const valid = loaded.filter((item) => item.src);
      if (valid.length === 0) return;
      const newSlides: Slide[] = valid.map((item, idx) => ({
        id: nextId('slide'),
        title: item.name || `Photo ${idx + 1}`,
        layout: 'title_content',
        backgroundColor: presentation.theme.background,
        notes: '',
        transition: { kind: 'fade', durationMs: 450, advanceOnClick: true },
        elements: [
          {
            id: nextId('txt'),
            type: 'text',
            x: 64,
            y: 28,
            width: presentation.dimensions.width - 128,
            height: 44,
            rotation: 0,
            opacity: 1,
            zIndex: 1,
            text: item.name || `Photo ${idx + 1}`,
            fontFamily: presentation.theme.headingFont,
            fontSize: 26,
            fontWeight: '700',
            italic: false,
            underline: false,
            color: presentation.theme.primaryText,
            backgroundColor: 'transparent',
            align: 'center',
            listStyle: 'none',
            lineHeight: 1.2,
          },
          {
            id: nextId('img'),
            type: 'image',
            x: 110,
            y: 84,
            width: presentation.dimensions.width - 220,
            height: presentation.dimensions.height - 120,
            rotation: 0,
            opacity: 1,
            zIndex: 2,
            src: item.src,
            alt: item.name,
            objectFit: 'contain',
            borderRadius: 12,
          },
        ],
      }));
      commitPresentation((prev) => ({
        ...prev,
        slides: [...prev.slides, ...newSlides],
      }));
      setActiveSlideId(newSlides[0].id);
      setSelectedIds([]);
      notify(`Created Photo Album (${newSlides.length} slide${newSlides.length > 1 ? 's' : ''}).`);
    });
  };

  const handleInsertSlideScreenshot = () => {
    const svg = renderSlideToSvg(activeSlide, presentation);
    const dataUri = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
    addElementToSlide({
      id: nextId('snap'),
      type: 'image',
      x: 560,
      y: 290,
      width: 320,
      height: 180,
      rotation: 0,
      opacity: 1,
      zIndex: activeSlide.elements.length + 1,
      src: dataUri,
      alt: `${activeSlide.title} Snapshot`,
      objectFit: 'contain',
      borderRadius: 10,
      shadow: true,
    });
    notify('Inserted framed slide snapshot card.');
  };

  const handleInsertSlideZoom = (targetSlideId: string) => {
    const idx = presentation.slides.findIndex((s) => s.id === targetSlideId);
    if (idx < 0) return;
    const target = presentation.slides[idx];
    addElementToSlide(
      buildSlideZoomCard(target, idx + 1, nextId('zoom'), presentation.theme, activeSlide.elements.length + 1)
    );
    notify(`Inserted Zoom card linking to Slide ${idx + 1}.`);
  };

  const handleInsertSummaryZoom = () => {
    const subset = presentation.slides.slice(0, 6);
    const baseZ = activeSlide.elements.length + 1;
    const cards = subset.map((s, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      return buildSlideZoomCard(
        s,
        idx + 1,
        nextId('zoom'),
        presentation.theme,
        baseZ + idx,
        96 + col * 260,
        128 + row * 160
      );
    });
    commitPresentation((prev) => ({
      ...prev,
      slides: prev.slides.map((s) =>
        s.id === activeSlide.id ? { ...s, elements: [...s.elements, ...cards] } : s
      ),
    }));
    setSelectedIds(cards.map((c) => c.id));
    notify(`Inserted Summary Zoom grid (${cards.length} slide links).`);
  };

  const handleAttachHyperlink = (link: { linkUrl?: string; linkSlideId?: string }) => {
    if (selectedSingleElement) {
      updateElement(
        selectedSingleElement.id,
        {
          linkUrl: link.linkUrl,
          linkSlideId: link.linkSlideId,
        },
        true
      );
      notify(link.linkSlideId ? 'Linked selected element to slide.' : 'Attached web hyperlink to element.');
      return;
    }
    const targetSlideIdx = link.linkSlideId
      ? presentation.slides.findIndex((s) => s.id === link.linkSlideId)
      : -1;
    const label =
      targetSlideIdx >= 0
        ? `Go to Slide ${targetSlideIdx + 1}`
        : (link.linkUrl ?? 'Open Link').replace(/^https?:\/\//i, '').slice(0, 28);
    addElementToSlide({
      id: nextId('lnk'),
      type: 'shape',
      shapeKind: 'pill',
      x: 360,
      y: 430,
      width: 240,
      height: 44,
      rotation: 0,
      opacity: 1,
      zIndex: activeSlide.elements.length + 1,
      fill: presentation.theme.accent,
      stroke: 'transparent',
      strokeWidth: 0,
      cornerRadius: 22,
      shadow: true,
      label,
      labelColor: '#FFFFFF',
      labelSize: 13,
      linkUrl: link.linkUrl,
      linkSlideId: link.linkSlideId,
    });
    notify('Inserted clickable hyperlink pill.');
  };

  const handleInsertActionButton = (preset: ActionButtonPreset) => {
    addElementToSlide(
      buildActionButtonElement(preset, nextId('act'), presentation.theme, activeSlide.elements.length + 1)
    );
    notify(`Inserted "${preset.label}" action button.`);
  };

  const handleInsertMediaUrl = (url: string, mediaKind: 'audio' | 'video', title?: string) => {
    let normalized = url.trim();
    if (!normalized) return;
    if (!/^https?:\/\//i.test(normalized) && !normalized.startsWith('data:') && !normalized.startsWith('blob:')) {
      normalized = `https://${normalized}`;
    }
    let resolvedTitle = title || (mediaKind === 'audio' ? 'Online Audio' : 'Online Video');
    if (mediaKind === 'video') {
      const ytMatch = normalized.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{6,})/);
      const vimeoMatch = normalized.match(/vimeo\.com\/(?:video\/)?(\d+)/);
      if (ytMatch) {
        normalized = `https://www.youtube.com/embed/${ytMatch[1]}`;
        resolvedTitle = 'YouTube Video';
      } else if (vimeoMatch) {
        normalized = `https://player.vimeo.com/video/${vimeoMatch[1]}`;
        resolvedTitle = 'Vimeo Video';
      }
    }
    addElementToSlide({
      id: nextId('med'),
      type: 'media',
      mediaKind,
      x: 200,
      y: 140,
      width: 420,
      height: mediaKind === 'audio' ? 96 : 240,
      rotation: 0,
      opacity: 1,
      zIndex: activeSlide.elements.length + 1,
      src: normalized,
      title: resolvedTitle,
    });
    notify(`Embedded ${resolvedTitle} on slide.`);
  };

  const stopActiveRecorder = useCallback(() => {
    const active = activeRecorderRef.current;
    if (!active) return false;
    try {
      if (active.recorder.state !== 'inactive') {
        active.recorder.stop();
      }
      active.stream.getTracks().forEach((t) => t.stop());
    } catch {
      // ignore stop errors
    }
    return true;
  }, []);

  const handleCaptureScreenRecording = async () => {
    if (activeRecorderRef.current) {
      stopActiveRecorder();
      return;
    }
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getDisplayMedia !== 'function') {
      notify('Screen recording is unavailable in this browser/iframe context — use Video Upload or URL.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
      const chunks: Blob[] = [];
      const recorder = new MediaRecorder(stream);
      activeRecorderRef.current = { recorder, stream, kind: 'video', title: 'Screen Recording' };
      setIsRecordingMedia(true);
      notify('Screen recording started — click Video → Screen Recording again to stop & insert.');
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };
      recorder.onstop = () => {
        const current = activeRecorderRef.current;
        activeRecorderRef.current = null;
        setIsRecordingMedia(false);
        stream.getTracks().forEach((t) => t.stop());
        if (chunks.length === 0) return;
        const blob = new Blob(chunks, { type: recorder.mimeType || 'video/webm' });
        const reader = new FileReader();
        reader.onload = () => {
          addElementToSlide({
            id: nextId('rec'),
            type: 'media',
            mediaKind: 'video',
            x: 200,
            y: 130,
            width: 420,
            height: 240,
            rotation: 0,
            opacity: 1,
            zIndex: activeSlide.elements.length + 1,
            src: String(reader.result ?? ''),
            title: current?.title ?? 'Screen Recording',
          });
          notify('Inserted screen recording onto slide.');
        };
        reader.readAsDataURL(blob);
      };
      recorder.start();
    } catch {
      setIsRecordingMedia(false);
      activeRecorderRef.current = null;
      notify('Screen capture permission denied or blocked by iframe.');
    }
  };

  const handleRecordMicAudio = async () => {
    if (activeRecorderRef.current) {
      stopActiveRecorder();
      return;
    }
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
      notify('Microphone recording is unavailable here — upload an audio file instead.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks: Blob[] = [];
      const recorder = new MediaRecorder(stream);
      activeRecorderRef.current = { recorder, stream, kind: 'audio', title: 'Voiceover Narration' };
      setIsRecordingMedia(true);
      notify('Recording microphone audio — click Audio → Record Audio again to finish.');
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };
      recorder.onstop = () => {
        const current = activeRecorderRef.current;
        activeRecorderRef.current = null;
        setIsRecordingMedia(false);
        stream.getTracks().forEach((t) => t.stop());
        if (chunks.length === 0) return;
        const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
        const reader = new FileReader();
        reader.onload = () => {
          addElementToSlide({
            id: nextId('aud'),
            type: 'media',
            mediaKind: 'audio',
            x: 240,
            y: 380,
            width: 360,
            height: 96,
            rotation: 0,
            opacity: 1,
            zIndex: activeSlide.elements.length + 1,
            src: String(reader.result ?? ''),
            title: current?.title ?? 'Voiceover Narration',
          });
          notify('Inserted voiceover audio clip onto slide.');
        };
        reader.readAsDataURL(blob);
      };
      recorder.start();
    } catch {
      setIsRecordingMedia(false);
      activeRecorderRef.current = null;
      notify('Microphone access denied or blocked in preview.');
    }
  };

  const handleAddSlideComment = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const existing = activeSlide.comments ?? [];
    updateActiveSlide({
      comments: [
        ...existing,
        {
          id: nextId('cmt'),
          author: presentation.author || 'Presenter',
          text: trimmed,
          createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ],
    });
    setCommentDraft('');
  };

  const handleDeleteSlideComment = (commentId: string) => {
    const existing = activeSlide.comments ?? [];
    updateActiveSlide({
      comments: existing.filter((c) => c.id !== commentId),
    });
  };

  const handleUploadImage = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      addElementToSlide({
        id: nextId('img'),
        type: 'image',
        x: 180,
        y: 120,
        width: 360,
        height: 240,
        rotation: 0,
        opacity: 1,
        zIndex: activeSlide.elements.length + 1,
        src: String(reader.result ?? ''),
        alt: file.name,
        objectFit: 'contain',
        borderRadius: 6,
      });
    };
    reader.readAsDataURL(file);
  };

  const handleUploadMedia = (file: File, mediaKind: 'audio' | 'video') => {
    const insertWithSrc = (src: string) => {
      addElementToSlide({
        id: nextId('med'),
        type: 'media',
        mediaKind,
        x: 200,
        y: 150,
        width: mediaKind === 'audio' ? 380 : 420,
        height: mediaKind === 'audio' ? 96 : 240,
        rotation: 0,
        opacity: 1,
        zIndex: activeSlide.elements.length + 1,
        src,
        title: file.name,
      });
      notify(`Inserted ${mediaKind} "${file.name}".`);
    };

    if (file.size > 6 * 1024 * 1024) {
      insertWithSrc(URL.createObjectURL(file));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => insertWithSrc(String(reader.result ?? ''));
    reader.onerror = () => insertWithSrc(URL.createObjectURL(file));
    reader.readAsDataURL(file);
  };

  const handleApplyTheme = (theme: ThemeSpec) => {
    commitPresentation((prev) => ({
      ...prev,
      theme,
      slides: prev.slides.map((s) => ({
        ...s,
        backgroundColor: theme.background,
        backgroundGradient: undefined,
        elements: s.elements.map((el) => {
          if (el.type === 'text') {
            return {
              ...el,
              color: theme.primaryText,
              fontFamily: el.fontSize >= 22 ? theme.headingFont : theme.bodyFont,
              backgroundColor: el.backgroundColor !== 'transparent' ? theme.surface : 'transparent',
            };
          }
          if (el.type === 'shape') {
            const isAccentBar = el.width < 32 || el.height < 16;
            return {
              ...el,
              fill: el.fill !== 'transparent' ? (isAccentBar ? theme.accent : theme.surface) : 'transparent',
              stroke: el.shapeKind === 'line' || el.strokeWidth > 0 ? theme.accent : el.stroke,
              labelColor: theme.primaryText,
            };
          }
          if (el.type === 'table') {
            return {
              ...el,
              headerBg: theme.accent,
              headerColor: '#FFFFFF',
              cellBg: theme.background,
              bandedBg: theme.surface,
              cellColor: theme.primaryText,
            };
          }
          if (el.type === 'chart') {
            return {
              ...el,
              backgroundColor: theme.surface,
              textColor: theme.primaryText,
              series: el.series.map((sr, i) => ({
                ...sr,
                color: theme.chartPalette[i % theme.chartPalette.length],
              })),
            };
          }
          return el;
        }),
      })),
    }));
    notify(`Applied "${theme.name}" master theme.`);
  };

  const handleApplyDesignColorScheme = (scheme: DesignColorScheme) => {
    commitPresentation((prev) => applyColorSchemeToPresentation(prev, scheme));
    notify(`Applied "${scheme.name}" color palette.`);
  };

  const handleApplyDesignFontPair = (pair: DesignFontPair) => {
    commitPresentation((prev) => applyFontPairToPresentation(prev, pair));
    notify(`Applied "${pair.name}" font pair (${pair.headingFont} / ${pair.bodyFont}).`);
  };

  const handleApplyDesignEffectStyle = (effect: DesignEffectStyle) => {
    commitPresentation((prev) => applyEffectStyleToPresentation(prev, effect));
    notify(`Applied "${effect.name}" surface effect style.`);
  };

  const handleApplyDesignBackgroundStyle = (style: DesignBackgroundStyle, applyAll: boolean) => {
    if (applyAll) {
      commitPresentation((prev) => ({
        ...prev,
        slides: prev.slides.map((s) => ({
          ...s,
          backgroundColor: style.backgroundColor,
          backgroundGradient: style.backgroundGradient,
        })),
      }));
      notify(`Applied "${style.name}" background to all slides.`);
    } else {
      updateActiveSlide({
        backgroundColor: style.backgroundColor,
        backgroundGradient: style.backgroundGradient,
      });
      notify(`Applied "${style.name}" background to current slide.`);
    }
  };

  const handleApplyTemplate = (tpl: TemplateDefinition) => {
    const slides = tpl.buildSlides();
    const newPres: Presentation = {
      id: nextId('pres'),
      title: tpl.name,
      author: 'Alpha Slides Studio',
      dimensions: { aspectRatio: '16:9', width: 960, height: 540 },
      theme: tpl.theme,
      slides,
      updatedAt: new Date().toISOString(),
    };
    setPast((p) => [...p.slice(-19), presentation]);
    setPresentation(newPres);
    setActiveSlideId(slides[0].id);
    setSelectedIds([]);
    notify(`Loaded "${tpl.name}" template.`);
  };

  const handleExportPptx = async () => {
    try {
      const bytes = await exportToPptx(presentation);
      const safeName = (presentation.title || 'presentation').replace(/[^a-zA-Z0-9_-]+/g, '_');
      downloadBinaryFile(
        bytes,
        'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        `${safeName}.pptx`
      );
      notify('Exported PowerPoint (.pptx) archive.');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'PPTX export failed');
    }
  };

  const handleImportPptx = async (file: File) => {
    try {
      const buf = await file.arrayBuffer();
      const { presentation: imported, warnings } = await importFromPptx(buf, file.name);
      setPast((p) => [...p.slice(-19), presentation]);
      setPresentation(imported);
      setActiveSlideId(imported.slides[0].id);
      setSelectedIds([]);
      notify(
        warnings.length > 0
          ? `Imported ${imported.slides.length} slides (${warnings.length} unsupported Open XML objects skipped).`
          : `Imported "${imported.title}" (${imported.slides.length} slides).`
      );
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Failed to import PPTX file.');
    }
  };

  const handleReplaceSingleMatch = (match: FindMatch, query: string, replacement: string, matchCase: boolean) => {
    commitPresentation((prev) => ({
      ...prev,
      slides: prev.slides.map((s) => {
        if (s.id !== match.slideId) return s;
        if (match.source === 'notes') {
          return { ...s, notes: replaceSubstring(s.notes, query, replacement, matchCase) };
        }
        return {
          ...s,
          elements: s.elements.map((el) => {
            if (el.id !== match.elementId) return el;
            if (el.type === 'text') return { ...el, text: replaceSubstring(el.text, query, replacement, matchCase) };
            if (el.type === 'shape' && el.label)
              return { ...el, label: replaceSubstring(el.label, query, replacement, matchCase) };
            if (el.type === 'table') {
              return {
                ...el,
                rows: el.rows.map((r) => r.map((c) => replaceSubstring(c, query, replacement, matchCase))),
              };
            }
            return el;
          }),
        };
      }),
    }));
  };

  const handleReplaceAllMatches = (query: string, replacement: string, matchCase: boolean): number => {
    let count = 0;
    commitPresentation((prev) => ({
      ...prev,
      slides: prev.slides.map((s) => {
        const nextNotes = replaceSubstring(s.notes, query, replacement, matchCase);
        if (nextNotes !== s.notes) count++;
        return {
          ...s,
          notes: nextNotes,
          elements: s.elements.map((el) => {
            if (el.type === 'text') {
              const nextText = replaceSubstring(el.text, query, replacement, matchCase);
              if (nextText !== el.text) count++;
              return { ...el, text: nextText };
            }
            if (el.type === 'shape' && el.label) {
              const nextLabel = replaceSubstring(el.label, query, replacement, matchCase);
              if (nextLabel !== el.label) count++;
              return { ...el, label: nextLabel };
            }
            if (el.type === 'table') {
              const nextRows = el.rows.map((r) => r.map((c) => replaceSubstring(c, query, replacement, matchCase)));
              if (JSON.stringify(nextRows) !== JSON.stringify(el.rows)) count++;
              return { ...el, rows: nextRows };
            }
            return el;
          }),
        };
      }),
    }));
    return count;
  };

  const handleUpdateBrandKit = useCallback((next: BrandKit) => {
    setBrandKit(next);
    fetchJson('/api/preferences', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key: 'brand_kit', value: JSON.stringify(next) }),
    }).catch(() => undefined);
  }, []);

  const handleShuffleSlidePalette = (pal: CanvaColorPalette) => {
    commitPresentation((prev) => ({
      ...prev,
      slides: prev.slides.map((s) => {
        if (s.id !== activeSlide.id) return s;
        return {
          ...s,
          backgroundColor: pal.background,
          backgroundGradient: undefined,
          elements: s.elements.map((el, idx) => {
            if (el.type === 'text') {
              return {
                ...el,
                color: pal.primaryText,
                backgroundColor: el.backgroundColor !== 'transparent' ? pal.surface : 'transparent',
              };
            }
            if (el.type === 'shape') {
              return {
                ...el,
                fill: idx % 2 === 0 ? pal.accent : pal.chartPalette[idx % pal.chartPalette.length],
              };
            }
            if (el.type === 'chart') {
              return {
                ...el,
                backgroundColor: pal.surface,
                textColor: pal.primaryText,
                series: el.series.map((sr, i) => ({
                  ...sr,
                  color: pal.chartPalette[i % pal.chartPalette.length],
                })),
              };
            }
            return el;
          }),
        };
      }),
    }));
    notify(`Applied "${pal.name}" palette to active slide.`);
  };

  const handleApplyBrandKitToSlide = () => {
    const primary = brandKit.colors[0] || '#0F172A';
    const accent = brandKit.colors[1] || '#2563EB';
    const secondary = brandKit.colors[2] || '#0EA5E9';
    const tertiary = brandKit.colors[3] || '#10B981';

    commitPresentation((prev) => ({
      ...prev,
      slides: prev.slides.map((s) => {
        if (s.id !== activeSlide.id) return s;
        return {
          ...s,
          elements: s.elements.map((el, idx) => {
            if (el.type === 'text') {
              return {
                ...el,
                fontFamily: el.fontSize >= 24 ? brandKit.headingFont : brandKit.bodyFont,
                color: s.backgroundColor.startsWith('#0') || s.backgroundColor.startsWith('#1') ? '#F8FAFC' : primary,
              };
            }
            if (el.type === 'shape') {
              const palette = [accent, secondary, tertiary, primary];
              return { ...el, fill: palette[idx % palette.length] };
            }
            if (el.type === 'chart') {
              return {
                ...el,
                series: el.series.map((sr, i) => ({
                  ...sr,
                  color: brandKit.colors[i % brandKit.colors.length],
                })),
              };
            }
            return el;
          }),
        };
      }),
    }));
    notify(`Applied "${brandKit.brandName}" Brand Kit.`);
  };

  const handleStampBrandLogo = () => {
    if (!brandKit.logoDataUrl) return;
    addElementToSlide({
      id: nextId('img'),
      type: 'image',
      x: presentation.dimensions.width - 170,
      y: 28,
      width: 130,
      height: 54,
      rotation: 0,
      opacity: 1,
      zIndex: activeSlide.elements.length + 1,
      src: brandKit.logoDataUrl,
      alt: brandKit.brandName || 'Brand Logo',
      objectFit: 'contain',
      borderRadius: 6,
    });
  };

  const handleInsertSticker = (stk: CanvaSticker) => {
    addElementToSlide({
      id: nextId('img'),
      type: 'image',
      x: Math.round((presentation.dimensions.width - stk.width) / 2),
      y: Math.round((presentation.dimensions.height - stk.height) / 2),
      width: stk.width,
      height: stk.height,
      rotation: 0,
      opacity: 1,
      zIndex: activeSlide.elements.length + 1,
      src: stk.src,
      alt: stk.title,
      objectFit: 'contain',
      borderRadius: 0,
    });
  };

  const handleInsertFramedPhoto = (frameShape: ImageFrameShape) => {
    const selectedImg = selectedElements.find((e) => e.type === 'image');
    if (selectedImg) {
      updateElement(selectedImg.id, { frameShape }, true);
      notify(`Updated photo frame to ${frameShape}.`);
      return;
    }
    const sample = CANVA_STOCK_PHOTOS[0];
    const size = frameShape === 'circle' || frameShape === 'hexagon' ? 240 : 280;
    addElementToSlide({
      id: nextId('img'),
      type: 'image',
      x: Math.round((presentation.dimensions.width - size) / 2),
      y: Math.round((presentation.dimensions.height - size) / 2),
      width: size,
      height: size,
      rotation: 0,
      opacity: 1,
      zIndex: activeSlide.elements.length + 1,
      src: sample.src,
      alt: `${sample.title} (${frameShape})`,
      objectFit: 'cover',
      borderRadius: frameShape === 'rounded' ? 18 : 6,
      frameShape,
    });
  };

  const handleInsertFontCombo = (combo: FontComboSpec) => {
    const baseZ = activeSlide.elements.length + 1;
    const created = combo.build(() => nextId('txt'), baseZ);
    commitPresentation((prev) => ({
      ...prev,
      slides: prev.slides.map((s) =>
        s.id === activeSlide.id ? { ...s, elements: [...s.elements, ...created] } : s
      ),
    }));
    setSelectedIds(created.map((c) => c.id));
    notify(`Inserted "${combo.name}" typography pairing.`);
  };

  const handleInsertFontSample = (fontFamily: string) => {
    const isArabic = ['Cairo', 'Tajawal', 'Amiri', 'IBM Plex Sans Arabic'].includes(fontFamily);
    addElementToSlide({
      id: nextId('txt'),
      type: 'text',
      x: 160,
      y: 160,
      width: 560,
      height: 86,
      rotation: 0,
      opacity: 1,
      zIndex: activeSlide.elements.length + 1,
      text: isArabic ? `نموذج نص بخط ${fontFamily}` : `${fontFamily} — Headline Sample`,
      fontFamily,
      fontSize: 32,
      fontWeight: '700',
      italic: false,
      underline: false,
      color: presentation.theme.primaryText,
      backgroundColor: 'transparent',
      align: isArabic ? 'right' : 'left',
      listStyle: 'none',
      lineHeight: 1.25,
    });
    notify(`Inserted text box with ${fontFamily}.`);
  };

  const handleInsertCanvaSlideTemplate = (tpl: CanvaSlideTemplate) => {
    const built = tpl.buildSlide(presentation.theme, presentation.dimensions, nextId);
    commitPresentation((prev) => {
      const idx = prev.slides.findIndex((s) => s.id === activeSlide.id);
      const nextSlides = [...prev.slides];
      nextSlides.splice(idx + 1, 0, built);
      return { ...prev, slides: nextSlides };
    });
    setActiveSlideId(built.id);
    setSelectedIds([]);
    notify(`Inserted Canva slide template "${tpl.name}".`);
  };

  const handleInsertStockPhoto = (src: string, alt: string) => {
    addElementToSlide({
      id: nextId('img'),
      type: 'image',
      x: 160,
      y: 110,
      width: 420,
      height: 260,
      rotation: 0,
      opacity: 1,
      zIndex: activeSlide.elements.length + 1,
      src,
      alt,
      objectFit: 'cover',
      borderRadius: 12,
      frameShape: 'rounded',
    });
  };

  const handleSetBackgroundPhoto = (src: string) => {
    updateActiveSlide({
      backgroundImageUrl: src,
      backgroundOverlay: activeSlide.backgroundOverlay ?? 0.45,
    });
    notify('Set slide background photo with contrast scrim.');
  };

  const handleSetImageAsBackground = (elementId: string) => {
    const target = activeSlide.elements.find((e) => e.id === elementId);
    if (!target || target.type !== 'image') return;
    commitPresentation((prev) => ({
      ...prev,
      slides: prev.slides.map((s) =>
        s.id === activeSlide.id
          ? {
              ...s,
              backgroundImageUrl: target.src,
              backgroundOverlay: s.backgroundOverlay ?? 0.45,
              elements: s.elements.filter((el) => el.id !== elementId),
            }
          : s
      ),
    }));
    setSelectedIds([]);
    notify('Converted image into slide background.');
  };

  const activeDrawPen = useMemo(
    () => drawPens.find((p) => p.id === activeDrawPenId) ?? drawPens[0],
    [drawPens, activeDrawPenId]
  );

  const handleCommitInkStroke = useCallback(
    (stroke: DrawInkStroke) => {
      commitPresentation((prev) => ({
        ...prev,
        slides: prev.slides.map((s) =>
          s.id === activeSlide.id
            ? { ...s, inkStrokes: [...(s.inkStrokes ?? []), stroke] }
            : s
        ),
      }));
    },
    [activeSlide.id, commitPresentation]
  );

  const handleEraseInkStroke = useCallback(
    (strokeId: string) => {
      commitPresentation((prev) => ({
        ...prev,
        slides: prev.slides.map((s) =>
          s.id === activeSlide.id
            ? { ...s, inkStrokes: (s.inkStrokes ?? []).filter((st) => st.id !== strokeId) }
            : s
        ),
      }));
      setSelectedInkIds((prev) => prev.filter((id) => id !== strokeId));
    },
    [activeSlide.id, commitPresentation]
  );

  const handleConvertInkToShape = () => {
    const strokes = activeSlide.inkStrokes ?? [];
    if (strokes.length === 0) {
      notify('Draw a stroke on the slide first to convert ink to a shape.');
      return;
    }
    const selectedSet = new Set(selectedInkIds);
    const chosen = strokes.filter((s) => selectedSet.has(s.id));
    const targetStroke = chosen.length > 0 ? chosen[chosen.length - 1] : strokes[strokes.length - 1];
    const removeIds = new Set(chosen.length > 0 ? chosen.map((s) => s.id) : [targetStroke.id]);
    const shapeEl = recognizeInkAsShape(
      targetStroke,
      nextId('shape'),
      activeSlide.elements.length + 1,
      presentation.theme.accent
    );
    commitPresentation((prev) => ({
      ...prev,
      slides: prev.slides.map((s) =>
        s.id === activeSlide.id
          ? {
              ...s,
              inkStrokes: (s.inkStrokes ?? []).filter((st) => !removeIds.has(st.id)),
              elements: [...s.elements, shapeEl],
            }
          : s
      ),
    }));
    setSelectedInkIds([]);
    setSelectedIds([shapeEl.id]);
    setDrawToolMode('select');
    setDrawInputActive(false);
    notify(`Converted ink stroke into editable ${shapeEl.shapeKind.replace('_', ' ')} shape.`);
  };

  const handleConvertInkToMath = () => {
    const strokes = activeSlide.inkStrokes ?? [];
    if (strokes.length === 0) {
      notify('Write on the slide first to convert ink to an equation.');
      return;
    }
    const selectedSet = new Set(selectedInkIds);
    const chosen = strokes.filter((s) => selectedSet.has(s.id));
    const targetStrokes = chosen.length > 0 ? chosen : strokes;
    const removeIds = new Set(targetStrokes.map((s) => s.id));
    const eqEl = recognizeInkAsEquation(
      targetStrokes,
      nextId('eq'),
      activeSlide.elements.length + 1,
      presentation.theme.primaryText,
      'transparent'
    );
    commitPresentation((prev) => ({
      ...prev,
      slides: prev.slides.map((s) =>
        s.id === activeSlide.id
          ? {
              ...s,
              inkStrokes: (s.inkStrokes ?? []).filter((st) => !removeIds.has(st.id)),
              elements: [...s.elements, eqEl],
            }
          : s
      ),
    }));
    setSelectedInkIds([]);
    setSelectedIds([eqEl.id]);
    setDrawToolMode('select');
    setDrawInputActive(false);
    notify('Converted handwritten ink into an editable math equation.');
  };

  const handleClearAllInk = () => {
    const count = activeSlide.inkStrokes?.length ?? 0;
    if (count === 0) {
      notify('No ink strokes on the current slide.');
      return;
    }
    commitPresentation((prev) => ({
      ...prev,
      slides: prev.slides.map((s) => (s.id === activeSlide.id ? { ...s, inkStrokes: [] } : s)),
    }));
    setSelectedInkIds([]);
    notify(`Cleared ${count} ink stroke(s) from Slide ${activeSlideIndex + 1}.`);
  };

  const handleToggleInstallAddin = useCallback(
    (id: AddinId) => {
      setInstalledAddinIds((prev) => {
        const exists = prev.includes(id);
        const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
        try {
          localStorage.setItem('alpha_slides_installed_addins', JSON.stringify(next));
        } catch {
          // ignore
        }
        if (exists && id === 'showmaster_pro' && activeTab === 'showmaster') {
          setActiveTab('addins');
        }
        notify(exists ? 'Removed add-in from your ribbon.' : 'Installed add-in successfully.');
        return next;
      });
    },
    [activeTab, notify]
  );

  const handleShowmasterCreateSlide = (kind: 'intro' | 'intermediate' | 'outro' | 'pack') => {
    const cfg = {
      ...showmasterConfig,
      showTitle: showmasterConfig.showTitle || presentation.title,
    };
    if (kind === 'intro') {
      const s = buildShowmasterIntroSlide(presentation.theme, presentation.dimensions, cfg);
      commitPresentation((prev) => ({ ...prev, slides: [s, ...prev.slides] }));
      setActiveSlideId(s.id);
      setSelectedIds([]);
      notify('Slidemaster created Intro Countdown Slide at the start of the deck.');
      return;
    }
    if (kind === 'intermediate') {
      const s = buildShowmasterIntermediateSlide(presentation.theme, presentation.dimensions, cfg);
      commitPresentation((prev) => {
        const idx = prev.slides.findIndex((item) => item.id === activeSlide.id);
        const nextSlides = [...prev.slides];
        nextSlides.splice(idx + 1, 0, s);
        return { ...prev, slides: nextSlides };
      });
      setActiveSlideId(s.id);
      setSelectedIds([]);
      notify('Slidemaster inserted Coffee Break Intermediate Slide.');
      return;
    }
    if (kind === 'outro') {
      const s = buildShowmasterOutroSlide(presentation.theme, presentation.dimensions, cfg);
      commitPresentation((prev) => ({ ...prev, slides: [...prev.slides, s] }));
      setActiveSlideId(s.id);
      setSelectedIds([]);
      notify('Slidemaster appended Outro / Q&A Slide.');
      return;
    }
    const intro = buildShowmasterIntroSlide(presentation.theme, presentation.dimensions, cfg);
    const inter = buildShowmasterIntermediateSlide(presentation.theme, presentation.dimensions, cfg);
    const outro = buildShowmasterOutroSlide(presentation.theme, presentation.dimensions, cfg);
    commitPresentation((prev) => {
      const mid = Math.max(1, Math.ceil(prev.slides.length / 2));
      const nextSlides = [intro, ...prev.slides.slice(0, mid), inter, ...prev.slides.slice(mid), outro];
      return { ...prev, slides: nextSlides };
    });
    setActiveSlideId(intro.id);
    setSelectedIds([]);
    notify('Slidemaster generated Intro, Coffee Break & Outro slides.');
  };

  const handleShowmasterInsertOverlay = (kind: 'lower_third' | 'countdown' | 'stage_cues') => {
    if (kind === 'stage_cues') {
      const cueBlock = `[SLIDEMASTER STAGE CUE · ${showmasterConfig.hostName}]\n• Intro Timer: ${showmasterConfig.countdownMinutes}:00\n• Intermission: ${showmasterConfig.breakMinutes} min\n• Mic & Q&A Check Ready`;
      updateActiveSlide({
        notes: activeSlide.notes ? `${activeSlide.notes}\n\n${cueBlock}` : cueBlock,
      });
      setShowNotes(true);
      notify('Added Slidemaster Stage Cues to Speaker Notes.');
      return;
    }
    const baseZ = activeSlide.elements.length + 1;
    const els =
      kind === 'lower_third'
        ? buildShowmasterLowerThirdElements(
            presentation.theme,
            presentation.dimensions,
            showmasterConfig,
            baseZ
          )
        : buildShowmasterCountdownElements(
            presentation.theme,
            presentation.dimensions,
            showmasterConfig,
            baseZ
          );
    commitPresentation((prev) => ({
      ...prev,
      slides: prev.slides.map((s) =>
        s.id === activeSlide.id ? { ...s, elements: [...s.elements, ...els] } : s
      ),
    }));
    setSelectedIds(els.map((e) => e.id));
    notify(
      kind === 'lower_third'
        ? 'Inserted Slidemaster Lower Third banner.'
        : 'Inserted Slidemaster Stage Timer badge.'
    );
  };

  const handleLaunchAddin = (id: AddinId) => {
    if (id === 'showmaster_pro') {
      setActiveTab('showmaster');
      return;
    }
    const baseZ = activeSlide.elements.length + 1;
    const insertMany = (els: SlideElement[], msg: string) => {
      commitPresentation((prev) => ({
        ...prev,
        slides: prev.slides.map((s) =>
          s.id === activeSlide.id ? { ...s, elements: [...s.elements, ...els] } : s
        ),
      }));
      setSelectedIds(els.map((e) => e.id));
      notify(msg);
    };

    switch (id) {
      case 'think_cell':
        return insertMany(
          buildThinkCellBridgeElements(presentation.theme, presentation.dimensions, baseZ),
          'think-cell inserted ARR Variance Bridge & CAGR badge.'
        );
      case 'mentimeter':
        return insertMany(
          buildMentimeterElements(presentation.theme, presentation.dimensions, baseZ),
          'Mentimeter inserted Live Audience Word Cloud.'
        );
      case 'slido':
        return insertMany(
          buildSlidoQuizElements(presentation.theme, presentation.dimensions, baseZ),
          'Slido inserted Live Q&A & Quiz Leaderboard.'
        );
      case 'office_timeline':
        return insertMany(
          buildOfficeTimelineElements(presentation.theme, presentation.dimensions, baseZ),
          'Office Timeline inserted Q1–Q4 Milestone Roadmap.'
        );
      case 'lucidchart':
        return insertMany(
          buildLucidchartFlowElements(presentation.theme, presentation.dimensions, baseZ),
          'Lucidchart inserted 4-step connected flowchart.'
        );
      case 'pexels':
        return insertMany(
          buildPexelsPhotoGridElements(presentation.theme, presentation.dimensions, baseZ),
          'Pexels inserted 3-photo editorial gallery.'
        );
      case 'noun_project':
        return insertMany(
          buildNounProjectIconRowElements(presentation.theme, presentation.dimensions, baseZ),
          'Noun Project inserted 4 vector pillar cards.'
        );
      case 'pixton':
        return insertMany(
          buildPixtonCharacterElements(presentation.theme, presentation.dimensions, baseZ),
          'Pixton inserted illustrated presenter & speech callout.'
        );
      case 'breaktime_timer':
        return insertMany(
          buildBreaktimeTimerElements(presentation.theme, presentation.dimensions, baseZ),
          'Breaktime inserted 10:00 countdown ring timer.'
        );
      case 'qr4office':
        return insertMany(
          buildQrBridgeElements(
            'https://alphaslides.studio/handout',
            'QR4Office · Scan Handout',
            presentation.theme,
            presentation.dimensions,
            baseZ
          ),
          'QR4Office inserted classic scannable QR badge.'
        );
      case 'phet_stem':
        return insertMany(
          buildPhetStemElements(presentation.theme, presentation.dimensions, baseZ),
          'PhET STEM inserted Harmonic Wave Plot & LaTeX formula.'
        );
      case 'emoji_keyboard':
        return insertMany(
          buildEmojiReactionsElements(presentation.theme, presentation.dimensions, baseZ),
          'Emoji Keyboard inserted audience reaction pills.'
        );
      case 'project_plan':
        setShowProjectPlanModal(true);
        return;
      case 'qr_bridge':
        return insertMany(
          buildQrBridgeElements(
            'https://alphaslides.studio/live',
            'Scan for Live Deck & Q&A',
            presentation.theme,
            presentation.dimensions,
            baseZ
          ),
          'QR & Audience Bridge added scannable QR card.'
        );
      case 'live_poll':
        setShowPollStudioModal(true);
        return;
      case 'vector_icons_plus':
        setShowStrategyMatrixModal(true);
        return;
      case 'math_data_pro':
        setShowStatModelModal(true);
        return;
      case 'brand_watermark': {
        const stamp = buildWatermarkBadgeElement(
          'CONFIDENTIAL · ALPHA SLIDES',
          presentation.theme,
          presentation.dimensions,
          baseZ
        );
        addElementToSlide(stamp);
        notify('Brand Watermark stamped CONFIDENTIAL badge onto slide.');
        return;
      }
      case 'rtl_polish': {
        setViewDirection((prev) => (prev === 'rtl' ? 'ltr' : 'rtl'));
        commitPresentation((prev) => ({
          ...prev,
          slides: prev.slides.map((s) =>
            s.id === activeSlide.id
              ? {
                  ...s,
                  elements: s.elements.map((el) =>
                    el.type === 'text' && /[\u0600-\u06FF]/.test(el.text)
                      ? { ...el, align: 'right', textDirection: 'rtl' }
                      : el
                  ),
                }
              : s
          ),
        }));
        notify('Bilingual RTL / LTR Polish aligned Arabic text blocks cleanly.');
        return;
      }
      case 'slidesai_outline':
        setShowDeckGeneratorModal(true);
        return;
      case 'gamma_deck_builder': {
        const slides = buildGammaDeckSlides(
          presentation.theme,
          presentation.dimensions,
          presentation.title
        );
        commitPresentation((prev) => {
          const idx = prev.slides.findIndex((s) => s.id === activeSlide.id);
          const next = [...prev.slides];
          next.splice(idx + 1, 0, ...slides);
          return { ...prev, slides: next };
        });
        setActiveSlideId(slides[0].id);
        setSelectedIds([]);
        notify(`Gamma Narrative Deck generated ${slides.length} complete slides.`);
        return;
      }
      case 'pitch_deck_studio': {
        const slides = buildPitchDeckSlides(
          presentation.theme,
          presentation.dimensions,
          presentation.title
        );
        commitPresentation((prev) => {
          const idx = prev.slides.findIndex((s) => s.id === activeSlide.id);
          const next = [...prev.slides];
          next.splice(idx + 1, 0, ...slides);
          return { ...prev, slides: next };
        });
        setActiveSlideId(slides[0].id);
        setSelectedIds([]);
        notify(`Sequoia Pitch Deck Pro generated ${slides.length} investor slides.`);
        return;
      }
      case 'academic_thesis_pack': {
        const slides = buildAcademicThesisSlides(
          presentation.theme,
          presentation.dimensions,
          presentation.title
        );
        commitPresentation((prev) => {
          const idx = prev.slides.findIndex((s) => s.id === activeSlide.id);
          const next = [...prev.slides];
          next.splice(idx + 1, 0, ...slides);
          return { ...prev, slides: next };
        });
        setActiveSlideId(slides[0].id);
        setSelectedIds([]);
        notify(`Academic Thesis Pack generated ${slides.length} defense slides.`);
        return;
      }
      case 'story_arc_studio': {
        const slides = buildStoryArcSlides(
          presentation.theme,
          presentation.dimensions,
          presentation.title
        );
        commitPresentation((prev) => {
          const idx = prev.slides.findIndex((s) => s.id === activeSlide.id);
          const next = [...prev.slides];
          next.splice(idx + 1, 0, ...slides);
          return { ...prev, slides: next };
        });
        setActiveSlideId(slides[0].id);
        setSelectedIds([]);
        notify(`Cinematic StoryArc Builder generated ${slides.length} narrative slides.`);
        return;
      }
      case 'bilingual_deck_mirror': {
        const slides = buildBilingualMirrorSlides(presentation.theme, presentation.dimensions);
        commitPresentation((prev) => {
          const idx = prev.slides.findIndex((s) => s.id === activeSlide.id);
          const next = [...prev.slides];
          next.splice(idx + 1, 0, ...slides);
          return { ...prev, slides: next };
        });
        setActiveSlideId(slides[0].id);
        setSelectedIds([]);
        notify(`Dual-Language AR/EN Pack generated ${slides.length} bilingual slides.`);
        return;
      }
      case 'data_storyteller': {
        const slides = buildDataStorytellerSlides(presentation.theme, presentation.dimensions);
        commitPresentation((prev) => {
          const idx = prev.slides.findIndex((s) => s.id === activeSlide.id);
          const next = [...prev.slides];
          next.splice(idx + 1, 0, ...slides);
          return { ...prev, slides: next };
        });
        setActiveSlideId(slides[0].id);
        setSelectedIds([]);
        notify(`Executive KPI & Data Storyteller generated ${slides.length} analytics slides.`);
        return;
      }
      case 'workshop_gamifier': {
        const slides = buildWorkshopGamifierSlides(presentation.theme, presentation.dimensions);
        commitPresentation((prev) => {
          const idx = prev.slides.findIndex((s) => s.id === activeSlide.id);
          const next = [...prev.slides];
          next.splice(idx + 1, 0, ...slides);
          return { ...prev, slides: next };
        });
        setActiveSlideId(slides[0].id);
        setSelectedIds([]);
        notify(`Workshop & Icebreaker Pack generated ${slides.length} facilitation slides.`);
        return;
      }
      case 'pl_statement_pack':
        return insertMany(
          buildPnLStatementElements(presentation.theme, presentation.dimensions, baseZ),
          'P&L Financial Snapshot inserted statement table & KPI cards.'
        );
      case 'unit_economics_calc':
        return insertMany(
          buildUnitEconomicsElements(presentation.theme, presentation.dimensions, baseZ),
          'SaaS Unit Economics inserted scorecard & MRR vs Burn chart.'
        );
      case 'budget_variance_grid':
        return insertMany(
          buildBudgetVarianceElements(presentation.theme, presentation.dimensions, baseZ),
          'Budget vs Actual Variance inserted audit table & chart.'
        );
      case 'sales_pipeline_funnel':
        return insertMany(
          buildSalesPipelineElements(presentation.theme, presentation.dimensions, baseZ),
          'Sales Pipeline & Forecast inserted 5-stage funnel & CRM table.'
        );
      case 'customer_persona_card':
        return insertMany(
          buildCustomerPersonaElements(presentation.theme, presentation.dimensions, baseZ),
          'Buyer Persona & ICP Card inserted profile & 4 quadrants.'
        );
      case 'campaign_roi_matrix':
        return insertMany(
          buildCampaignRoiElements(presentation.theme, presentation.dimensions, baseZ),
          'Multi-Channel Campaign ROI inserted attribution chart & ROAS table.'
        );
      case 'org_raci_matrix':
        return insertMany(
          buildRaciMatrixElements(presentation.theme, presentation.dimensions, baseZ),
          'RACI Accountability Matrix inserted governance table.'
        );
      case 'hiring_scorecard_pack':
        return insertMany(
          buildHiringScorecardElements(presentation.theme, presentation.dimensions, baseZ),
          'Talent & Hiring Scorecard inserted rubric & 30-60-90 plan.'
        );
      case 'sop_checklist_flow':
        return insertMany(
          buildSopChecklistElements(presentation.theme, presentation.dimensions, baseZ),
          'SOP & Incident Playbook inserted 5-step runbook.'
        );
      case 'clinical_soap_summary':
        return insertMany(
          buildClinicalSoapElements(presentation.theme, presentation.dimensions, baseZ),
          'Clinical Case & SOAP Card inserted vitals & SOAP grid.'
        );
      case 'patient_pathway_flow':
        return insertMany(
          buildPatientPathwayElements(presentation.theme, presentation.dimensions, baseZ),
          'Patient Care Pathway inserted 5-stage clinical flow.'
        );
      case 'risk_compliance_matrix':
        return insertMany(
          buildRiskComplianceElements(presentation.theme, presentation.dimensions, baseZ),
          'Risk & Compliance Register inserted GDPR/ISO/SOC2 matrix.'
        );
      case 'contract_summary_card':
        return insertMany(
          buildContractSummaryElements(presentation.theme, presentation.dimensions, baseZ),
          'Executive Contract Brief inserted key MSA terms & clauses.'
        );
      case 'system_arch_diagram':
        return insertMany(
          buildSystemArchElements(presentation.theme, presentation.dimensions, baseZ),
          'Cloud System Architecture inserted 3-tier blueprint.'
        );
      case 'sprint_retro_board':
        return insertMany(
          buildSprintRetroElements(presentation.theme, presentation.dimensions, baseZ),
          'Agile Sprint Retrospective inserted 3-column Scrum board.'
        );
      case 'rubric_grading_grid':
        return insertMany(
          buildRubricGridElements(presentation.theme, presentation.dimensions, baseZ),
          'Assessment Rubric & Matrix inserted 4-level grading grid.'
        );
      case 'esg_impact_dashboard':
        return insertMany(
          buildEsgImpactElements(presentation.theme, presentation.dimensions, baseZ),
          'ESG & Sustainability Report inserted scorecard & emissions chart.'
        );
      case 'arabic_exec_brief':
        setViewDirection('rtl');
        return insertMany(
          buildArabicExecutiveBriefElements(presentation.theme, presentation.dimensions, baseZ),
          'Arabic Executive Brief (RTL) inserted KPI cards & recommendations.'
        );
    }
  };

  const handleGenerateCustomDeck = (
    options: CustomDeckGeneratorOptions,
    mode: 'append' | 'replace'
  ) => {
    const generated = buildCustomTopicDeckSlides(
      options,
      presentation.theme,
      presentation.dimensions
    );
    commitPresentation((prev) => {
      if (mode === 'replace') {
        return {
          ...prev,
          title: options.topic,
          slides: generated,
        };
      }
      const idx = prev.slides.findIndex((s) => s.id === activeSlide.id);
      const next = [...prev.slides];
      next.splice(idx + 1, 0, ...generated);
      return { ...prev, slides: next };
    });
    if (options.language === 'ar') {
      setViewDirection('rtl');
    }
    setActiveSlideId(generated[0].id);
    setSelectedIds([]);
    notify(`SlidesAI Topic-to-Deck generated ${generated.length} slides for "${options.topic}".`);
  };

  const defaultHeaderFooter: HeaderFooterConfig = presentation.headerFooter ?? {
    showSlideNumber: true,
    showDate: false,
    dateText: new Date().toLocaleDateString(),
    showFooter: false,
    footerText: 'Alpha Slides',
    skipTitleSlide: true,
  };

  const handleMoveElementLayer = useCallback(
    (id: string, dir: 'up' | 'down') => {
      commitPresentation((prev) => ({
        ...prev,
        slides: prev.slides.map((s) => {
          if (s.id !== activeSlide.id) return s;
          const ordered = [...s.elements].sort((a, b) => a.zIndex - b.zIndex);
          const idx = ordered.findIndex((el) => el.id === id);
          if (idx === -1) return s;
          const swapIdx = dir === 'up' ? idx + 1 : idx - 1;
          if (swapIdx < 0 || swapIdx >= ordered.length) return s;
          const next = [...ordered];
          const [item] = next.splice(idx, 1);
          next.splice(swapIdx, 0, item);
          const zMap = new Map(next.map((el, i) => [el.id, i + 1]));
          return {
            ...s,
            elements: s.elements.map((el) => ({ ...el, zIndex: zMap.get(el.id) ?? el.zIndex })),
          };
        }),
      }));
    },
    [activeSlide.id, commitPresentation]
  );

  const handleToggleElementLock = useCallback(
    (id: string) => {
      const target = activeSlide.elements.find((e) => e.id === id);
      if (!target) return;
      updateElement(id, { locked: !target.locked }, true);
    },
    [activeSlide.elements, updateElement]
  );

  const handleDuplicateSingleElement = useCallback(
    (id: string) => {
      const item = activeSlide.elements.find((e) => e.id === id);
      if (!item) return;
      const clone: SlideElement = {
        ...JSON.parse(JSON.stringify(item)),
        id: nextId(item.type.slice(0, 3)),
        locked: false,
        x: item.x + 20,
        y: item.y + 20,
        zIndex: activeSlide.elements.length + 1,
      };
      commitPresentation((prev) => ({
        ...prev,
        slides: prev.slides.map((s) =>
          s.id === activeSlide.id ? { ...s, elements: [...s.elements, clone] } : s
        ),
      }));
      setSelectedIds([clone.id]);
    },
    [activeSlide.elements, activeSlide.id, commitPresentation]
  );

  const handleDeleteSingleElement = useCallback(
    (id: string) => {
      const item = activeSlide.elements.find((e) => e.id === id);
      if (!item || item.locked) {
        if (item?.locked) notify('Unlock this layer before deleting it.');
        return;
      }
      commitPresentation((prev) => ({
        ...prev,
        slides: prev.slides.map((s) =>
          s.id === activeSlide.id
            ? { ...s, elements: s.elements.filter((el) => el.id !== id) }
            : s
        ),
      }));
      setSelectedIds((prev) => prev.filter((sid) => sid !== id));
    },
    [activeSlide.elements, activeSlide.id, commitPresentation, notify]
  );

  const paletteCommands: PaletteCommand[] = useMemo(() => {
    const ribbonCommands: PaletteCommand[] = (
      [
        ['home', 'Home Ribbon', 'Fonts, slides, shapes & alignment'],
        ['insert', 'Insert Ribbon', 'Charts, tables, icons, WordArt & media'],
        ['draw', 'Draw Ribbon', 'Freehand pens, highlighter, ruler & Ink-to-Math'],
        ['design', 'Design Ribbon', 'Themes, color palettes, fonts & slide size'],
        ['transitions', 'Transitions Ribbon', '18 slide transition effects & timing'],
        ['animations', 'Animations Ribbon', 'Chained element animations & timeline'],
        ['slideshow', 'Slideshow Ribbon', 'Fullscreen, Presenter View, Rehearsal & Record'],
        ['view', 'View Ribbon', 'Outline, Sorter, Masters, RTL & Deck Macros'],
        ['addins', 'Add-ins Ribbon', 'Installed add-ins & Deck Generators'],
        ['help', 'Help Ribbon', 'Guides, shortcuts & credits'],
        ['export', 'File & Export Ribbon', 'PPTX, PDF, PNG, JPEG, SVG & SQLite saves'],
        ['ai', 'AI Studio Ribbon', 'Generate 1–35 slides & polish text'],
      ] as [RibbonTab, string, string][]
    ).map(([tabId, label, subtitle]) => ({
      id: `ribbon_${tabId}`,
      label,
      subtitle,
      category: 'Ribbon',
      run: () => {
        setActiveTab(tabId);
        setRibbonCollapsed(false);
        if (tabId === 'ai') setShowAiDrawer(true);
      },
    }));

    const actionCommands: PaletteCommand[] = [
      {
        id: 'act_smart_remix',
        label: 'Smart Layout Remix (Active Slide)',
        subtitle: 'Preview and apply 6 instant architectural layouts keeping all content',
        category: 'Action',
        keywords: 'remix layout redesign split bento rtl auto',
        run: () => setShowSmartRemix(true),
      },
      {
        id: 'act_style_sync',
        label: 'Brand Color & Typography Sync',
        subtitle: 'Scan active deck colors & swap any color or font across all slides',
        category: 'Action',
        keywords: 'color replace swap brand font normalize theme sync',
        run: () => setShowStyleSync(true),
      },
      {
        id: 'act_storyboard',
        label: 'Visual Storyboard & Speaker Script Studio',
        subtitle: 'Edit titles, speaker notes, auto-timings & copy Markdown script',
        category: 'Action',
        keywords: 'storyboard notes script markdown sequence reorder',
        run: () => setShowStoryboard(true),
      },
      {
        id: 'act_infographic_studio',
        label: 'Infographic & Executive Diagram Studio (22 Diagrams)',
        subtitle: 'Insert editable KPI rows, fishbones, value chains, roadmaps, funnels & matrices (EN/AR)',
        category: 'Action',
        keywords: 'infographic diagram kpi funnel matrix roadmap bento chart fishbone gantt pdca',
        run: () => setShowInfographicStudio(true),
      },
      {
        id: 'act_mindmap_studio',
        label: 'Mind Map Studio (Import / Templates / Build)',
        subtitle: 'Convert Markdown, outlines, CSV, JSON or OPML into editable mind maps (EN/AR)',
        category: 'Action',
        keywords: 'mind map mindmap outline import markdown json opml arabic rtl',
        run: () => setShowMindMapStudio(true),
      },
      {
        id: 'act_equation_library',
        label: 'Equations & Scientific Formulas Library (45)',
        subtitle: 'Search formulas across 8 fields or enter custom LaTeX with live preview',
        category: 'Action',
        keywords: 'equation math latex formula physics chemistry biology statistics finance',
        run: () => setShowEquationLibrary(true),
      },
      {
        id: 'act_course_studio',
        label: 'Full Course & Curriculum Studio (Sources Only)',
        subtitle: 'Build complete courses strictly from uploaded files, videos, YouTube, websites or notes',
        category: 'Action',
        keywords: 'course curriculum syllabus university school elementary middle high youtube pdf quiz',
        run: () => setShowCourseStudio(true),
      },
      {
        id: 'act_omni_course_studio',
        label: 'OmniCourse Studio (External + AI Sources + Scratch)',
        subtitle: 'New 3-mode studio: external files/video/YouTube, AI-generated sources, or from scratch',
        category: 'Action',
        keywords: 'omni course studio new ai sources scratch external youtube pdf video',
        run: () => setShowOmniCourseStudio(true),
      },
      {
        id: 'act_graphic_story_studio',
        label: 'Graphic Story Studio (ستوديو القصص المصورة)',
        subtitle: 'Create high-craft comics & illustrated stories from files, video, YouTube, web, AI, or scratch',
        category: 'Action',
        keywords: 'comic graphic story manga storyboard قصص مصورة كوميكس ai youtube video pdf',
        run: () => setShowGraphicStoryStudio(true),
      },
      {
        id: 'act_stickman_motion_studio',
        label: 'Stickman Motion Studio (ستوديو ستيك مان والموشن غرافيك)',
        subtitle: 'Direct articulated stickman scenes, capture HD/transparent PNG shots, and export MP4 videos',
        category: 'Action',
        keywords: 'stickman motion graphics video snapshot chroma png ستيك مان موشن غرافيك لقطات فيديو',
        run: () => setStudioModalMode('stickman'),
      },
      {
        id: 'act_pixar_2d_studio',
        label: 'Pixar 2D Studio (ستوديو بيكسار 2D الكامل - بدون 3D)',
        subtitle: 'Strictly 2D gouache Pixar storybook characters, backdrops, AI stories & MP4 export',
        category: 'Action',
        keywords: 'pixar 2d storybook animation flat gouache بيكسار ثنائي الأبعاد بدون 3d قصص فيديو',
        run: () => setStudioModalMode('pixar_2d'),
      },
      {
        id: 'act_ghibli_2d_studio',
        label: 'Studio Ghibli 2D (ستوديو جيبلي الكامل)',
        subtitle: 'Hand-painted Ghibli watercolor worlds, wind-swept anime characters, AI stories & MP4 export',
        category: 'Action',
        keywords: 'ghibli anime watercolor hand painted miyazaki جيبلي أنمي مرسوم يدويا قصص فيديو',
        run: () => setStudioModalMode('ghibli_2d'),
      },
      {
        id: 'act_opus_motion_studio',
        label: 'Claude Opus Motion Video Studio (ستوديو كلود أوبوس)',
        subtitle: 'Algorithmic Remotion-style explainer videos with animated code, node graphs, Bento grids & math curves',
        category: 'Action',
        keywords: 'claude opus motion graphics remotion code diagram math terminal كلود أوبوس فيديو موشن',
        run: () => setStudioModalMode('opus_motion'),
      },
      {
        id: 'act_stickman_3d_studio',
        label: 'Stickman 3D FX Studio (ستوديو ستيك مان 3D بالمؤثرات)',
        subtitle: 'Glossy 3D capsule stickmen with metallic joints, glowing aura trails, volumetric arenas & Three.js physics',
        category: 'Action',
        keywords: 'stickman 3d glossy neon aura effects arena threejs ستيك مان ثلاثي الابعاد مؤثرات',
        run: () => setStudioModalMode('stickman_3d'),
      },
      {
        id: 'act_lego_3d_studio',
        label: 'LEGO Brick World Studio (ستوديو ليغو ومكعبات البناء)',
        subtitle: 'Studded ABS plastic brick worlds, classic minifigures, bouncing Three.js bricks & AI stories',
        category: 'Action',
        keywords: 'lego brick minifigure abs plastic 3d blocks ليغو مكعبات ميني فيغر فيديو',
        run: () => setStudioModalMode('lego_3d'),
      },
      {
        id: 'act_journalist_studio',
        label: 'Journalist News Studio (ستوديو الصحفي والأخبار)',
        subtitle: 'News anchor bulletin, outdoor field reporter, 1-on-1 interview, VIP press conference & breaking news',
        category: 'Action',
        keywords: 'journalist news anchor field reporter interview press conference breaking ستوديو الصحفي أخبار مراسل حوار مؤتمر',
        run: () => setStudioModalMode('journalist'),
      },
      {
        id: 'act_youtube_styles_studio',
        label: 'YouTube 5 Styles Studio (ستوديو ستايلات يوتيوب الخمسة)',
        subtitle: 'Motion Collage, Doodle Sketch, Motion Comics, Kinetic Typography & 3D Roblox Action Hook',
        category: 'Action',
        keywords: 'youtube styles motion collage doodle comics kinetic typography 3d roblox ستايلات يوتيوب موشن كولاج دودل كوميكس',
        run: () => setStudioModalMode('sonnet_styles'),
      },
      {
        id: 'act_export_html',
        label: 'Export Interactive Web Deck (.html)',
        subtitle: 'Zero-dependency standalone HTML5 presentation with notes & overview grid',
        category: 'Action',
        keywords: 'html web deck export offline share interactive',
        run: () => {
          const safeName = (presentation.title || 'presentation').replace(/[^a-zA-Z0-9_-]+/g, '_');
          exportPresentationAsHtml(presentation, presentation.slides, `${safeName}.html`, {
            includeNotes: true,
          });
          notify(`Exported interactive web deck (${presentation.slides.length} slides).`);
        },
      },
      {
        id: 'act_vision_protanopia',
        label: 'Preview Protanopia (Red-Blind Vision)',
        category: 'Action',
        keywords: 'colorblind accessibility vision protanopia simulate',
        run: () => setColorDisplayMode('protanopia'),
      },
      {
        id: 'act_vision_deuteranopia',
        label: 'Preview Deuteranopia (Green-Blind Vision)',
        category: 'Action',
        keywords: 'colorblind accessibility vision deuteranopia simulate',
        run: () => setColorDisplayMode('deuteranopia'),
      },
      {
        id: 'act_vision_normal',
        label: 'Reset Vision Filter to Normal Color',
        category: 'Action',
        keywords: 'color normal reset vision accessibility',
        run: () => setColorDisplayMode('color'),
      },
      {
        id: 'act_deck_insights',
        label: 'Deck Pacing Analytics & Snapshots',
        subtitle: 'Speaking pace WPM timer, word budget & version snapshot time machine',
        category: 'Action',
        keywords: 'analytics pacing duration wpm snapshots history version',
        run: () => setShowDeckInsights(true),
      },
      {
        id: 'act_deck_audit',
        label: 'Inspect Deck Health & Readiness',
        subtitle: 'Audit contrast, Arabic RTL alignment, bounds, and speaker notes',
        category: 'Action',
        keywords: 'health audit accessibility contrast rtl score check',
        run: () => setShowDeckAudit(true),
      },
      {
        id: 'act_layers_pane',
        label: showLayersPane ? 'Hide Selection & Layers Pane' : 'Show Selection & Layers Pane',
        subtitle: 'Reorder z-index stack, lock layers, duplicate or delete objects',
        category: 'Action',
        keywords: 'layers zindex order lock select selection pane',
        run: () => setShowLayersPane((v) => !v),
      },
      {
        id: 'act_new_slide',
        label: 'Insert New Slide',
        subtitle: 'Add a fresh slide after current slide',
        category: 'Action',
        keywords: 'add slide new page',
        run: handleAddSlide,
      },
      {
        id: 'act_present_current',
        label: 'Present Slideshow (Current Slide)',
        subtitle: 'Supports Spotlight (S), Laser (L), Pen (P), Whiteout (W), Blackout (B)',
        category: 'Action',
        shortcut: 'F5',
        keywords: 'present slideshow fullscreen spotlight',
        run: () =>
          setSlideshowState({
            open: true,
            startIndex: activeSlideIndex,
            presenter: false,
            mode: 'present',
          }),
      },
      {
        id: 'act_presenter_view',
        label: 'Open Presenter View',
        subtitle: 'Dual-pane speaker timer, next slide preview & notes',
        category: 'Action',
        keywords: 'presenter timer speaker notes',
        run: () =>
          setSlideshowState({
            open: true,
            startIndex: 0,
            presenter: true,
            mode: 'present',
          }),
      },
      {
        id: 'act_topic_generator',
        label: 'Open SlidesAI Topic-to-Deck Builder',
        subtitle: 'Generate 3–14 Arabic/English slides with blueprints',
        category: 'Action',
        keywords: 'generator topic slidesai arabic deck',
        run: () => setShowDeckGeneratorModal(true),
      },
      {
        id: 'act_addins_library',
        label: 'Open Add-ins Library (28 Integrations)',
        subtitle: 'Slidemaster, think-cell, Mentimeter, Office Timeline, Gamma & more',
        category: 'Action',
        keywords: 'addins store plugins slidemaster',
        run: () => setShowAddinsModal(true),
      },
      {
        id: 'act_find_replace',
        label: 'Find & Replace Across Deck',
        subtitle: 'Search and replace text in slides and speaker notes',
        category: 'Action',
        shortcut: 'Ctrl+F',
        keywords: 'find replace search text',
        run: () => setShowFindReplace(true),
      },
      {
        id: 'act_dark_mode',
        label: darkMode ? 'Switch to Light Studio Theme' : 'Switch to Dark Studio Theme',
        category: 'Action',
        keywords: 'dark light theme appearance',
        run: () => setDarkMode((d) => !d),
      },
      {
        id: 'act_rtl_toggle',
        label: `Switch Studio Direction to ${viewDirection === 'rtl' ? 'LTR' : 'RTL'}`,
        subtitle: 'Flip workspace chrome for Arabic or English editing',
        category: 'Action',
        keywords: 'rtl ltr arabic direction mirror',
        run: () => setViewDirection((v) => (v === 'rtl' ? 'ltr' : 'rtl')),
      },
      {
        id: 'act_export_modal',
        label: 'Export PDF, PNG, JPEG, SVG or PPTX',
        category: 'Action',
        keywords: 'export download pptx pdf png svg',
        run: () => setShowExportModal(true),
      },
      {
        id: 'act_help_center',
        label: 'Open Help Center & Credits',
        subtitle: 'Documentation, shortcuts & developer info (Slimani Salim)',
        category: 'Action',
        keywords: 'help about credits slimani',
        run: () => setHelpModalSection('guide'),
      },
    ];

    const addinCommands: PaletteCommand[] = ADDIN_CATALOG.map((addin) => ({
      id: `addin_${addin.id}`,
      label: addin.name,
      subtitle: `${addin.category} · ${addin.editionBadge}`,
      category: 'Add-in',
      keywords: `${addin.id} ${addin.category} ${addin.description}`,
      run: () => handleLaunchAddin(addin.id),
    }));

    const slideCommands: PaletteCommand[] = presentation.slides.map((s, idx) => ({
      id: `slide_${s.id}`,
      label: `Slide ${idx + 1}: ${s.title || 'Untitled Slide'}`,
      subtitle: `${s.elements.length} elements${s.hidden ? ' · Hidden' : ''}`,
      category: 'Slide',
      keywords: `slide ${idx + 1} ${s.title} ${s.notes ?? ''}`,
      run: () => {
        setViewMode('normal');
        setActiveSlideId(s.id);
        setSelectedIds([]);
      },
    }));

    return [...actionCommands, ...ribbonCommands, ...addinCommands, ...slideCommands];
  }, [
    showLayersPane,
    handleAddSlide,
    activeSlideIndex,
    darkMode,
    viewDirection,
    presentation.slides,
    handleLaunchAddin,
  ]);

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#faf9f9] dark:bg-slate-950 text-[#1f1f1f] dark:text-slate-100">
      {/* Shared SVG Color-Matrix Filters for Accessibility Vision Simulation */}
      <svg className="sr-only" aria-hidden="true" width="0" height="0">
        <defs>
          <filter id="alpha-vision-protanopia">
            <feColorMatrix
              type="matrix"
              values="0.567 0.433 0 0 0  0.558 0.442 0 0 0  0 0.242 0.758 0 0  0 0 0 1 0"
            />
          </filter>
          <filter id="alpha-vision-deuteranopia">
            <feColorMatrix
              type="matrix"
              values="0.625 0.375 0 0 0  0.700 0.300 0 0 0  0 0.300 0.700 0 0  0 0 0 1 0"
            />
          </filter>
          <filter id="alpha-vision-tritanopia">
            <feColorMatrix
              type="matrix"
              values="0.950 0.050 0 0 0  0 0.433 0.567 0 0  0 0.475 0.525 0 0  0 0 0 1 0"
            />
          </filter>
        </defs>
      </svg>
      <TopMenuAndRibbon
        presentation={presentation}
        activeSlide={activeSlide}
        activeTab={activeTab}
        darkMode={darkMode}
        canUndo={past.length > 0}
        canRedo={future.length > 0}
        showGrid={showGrid}
        showRulers={showRulers}
        showCanvaDrawer={showCanvaDrawer}
        showProperties={showProperties}
        showAnimationPane={showAnimationPane}
        showLayersPane={showLayersPane}
        ribbonCollapsed={ribbonCollapsed}
        hasSelection={selectedIds.length > 0}
        selectedElement={selectedSingleElement}
        canPaste={clipboard.length > 0}
        formatPainterActive={Boolean(formatPainterStyle)}
        animationPainterActive={Boolean(animationPainterSpec)}
        canReorderAnimationEarlier={selectedAnimIdx > 0}
        canReorderAnimationLater={selectedAnimIdx >= 0 && selectedAnimIdx < activeAnimSchedule.ordered.length - 1}
        isSaving={isSaving}
        lastSavedText={lastSavedText}
        onChangeTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'draw') {
            setDrawInputActive(true);
            setDrawToolMode((prevMode) =>
              prevMode === 'select' ? activeDrawPen?.tool ?? 'pen' : prevMode
            );
            setSelectedIds([]);
          } else {
            setDrawInputActive(false);
          }
        }}
        onUpdateTitle={(title) => commitPresentation((p) => ({ ...p, title }))}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onSaveProject={() => saveToSqlite(false)}
        onNewPresentation={() => {
          const fresh = createInitialPresentation();
          fresh.id = nextId('pres');
          fresh.title = 'Untitled Presentation';
          fresh.slides = [buildSlideFromLayout('title', fresh.theme, fresh.dimensions, 1)];
          setPresentation(fresh);
          setActiveSlideId(fresh.slides[0].id);
          setSelectedIds([]);
        }}
        onNewBlankCanvas={() => {
          const fresh = createInitialPresentation();
          fresh.id = nextId('pres');
          fresh.title = 'Untitled Canvas';
          const blankSlide = buildSlideFromLayout('blank', fresh.theme, fresh.dimensions, 1);
          blankSlide.title = 'Canvas 1';
          blankSlide.backgroundColor = '#FFFFFF';
          blankSlide.backgroundGradient = undefined;
          blankSlide.elements = [];
          fresh.slides = [blankSlide];
          setPresentation(fresh);
          setActiveSlideId(blankSlide.id);
          setSelectedIds([]);
          notify('Created a new blank canvas.');
        }}
        onOpenProjectsModal={() => setShowProjectsModal(true)}
        onOpenTemplatesModal={() => setShowTemplatesModal(true)}
        onOpenExportModal={() => setShowExportModal(true)}
        onOpenRustModal={() => setShowRustModal(true)}
        onOpenAiDrawer={() => setShowAiDrawer(true)}
        onToggleAiDrawer={() => setShowAiDrawer((v) => !v)}
        onToggleCanvaDrawer={() => setShowCanvaDrawer((v) => !v)}
        onToggleProperties={() => setShowProperties((v) => !v)}
        onToggleAnimationPane={() => setShowAnimationPane((v) => !v)}
        onToggleLayersPane={() => setShowLayersPane((v) => !v)}
        onOpenCommandPalette={() => setShowCommandPalette(true)}
        onOpenDeckAudit={() => setShowDeckAudit(true)}
        onOpenSmartRemix={() => setShowSmartRemix(true)}
        onOpenDeckInsights={() => setShowDeckInsights(true)}
        onOpenStyleSync={() => setShowStyleSync(true)}
        onOpenStoryboard={() => setShowStoryboard(true)}
        onOpenInfographicStudio={() => setShowInfographicStudio(true)}
        onOpenMindMapStudio={() => setShowMindMapStudio(true)}
        onOpenEquationLibrary={() => setShowEquationLibrary(true)}
        onOpenCourseStudio={() => setShowCourseStudio(true)}
        onOpenOmniCourseStudio={() => setShowOmniCourseStudio(true)}
        onOpenGraphicStoryStudio={() => setShowGraphicStoryStudio(true)}
        onOpenStickmanMotionStudio={() => setStudioModalMode('stickman')}
        onOpenStickman3DStudio={() => setStudioModalMode('stickman_3d')}
        onOpenPixar2DStudio={() => setStudioModalMode('pixar_2d')}
        onOpenGhibliStudio={() => setStudioModalMode('ghibli_2d')}
        onOpenLegoStudio={() => setStudioModalMode('lego_3d')}
        onOpenOpusStudio={() => setStudioModalMode('opus_motion')}
        onOpenJournalistStudio={() => setStudioModalMode('journalist')}
        onOpenYoutubeStylesStudio={() => setStudioModalMode('sonnet_styles')}
        onExportHtmlDeck={() => {
          const safeName = (presentation.title || 'presentation').replace(/[^a-zA-Z0-9_-]+/g, '_');
          exportPresentationAsHtml(presentation, presentation.slides, `${safeName}.html`, {
            includeNotes: true,
          });
          notify(`Exported interactive web deck (${presentation.slides.length} slides).`);
        }}
        onToggleRibbon={() => setRibbonCollapsed((v) => !v)}
        onToggleGrid={() => setShowGrid((g) => !g)}
        onToggleRulers={() => setShowRulers((r) => !r)}
        onToggleFormatPainter={handleToggleFormatPainter}
        onToggleAnimationPainter={handleToggleAnimationPainter}
        onOpenFindReplace={() => setShowFindReplace((v) => !v)}
        onOpenHeaderFooter={() => setShowHeaderFooter(true)}
        onOpenCustomSizeModal={() => setShowCustomSize(true)}
        onAddSlide={handleAddSlide}
        onAddSlideWithLayout={handleAddSlideWithLayout}
        onDuplicateSlide={() => handleDuplicateSlide(activeSlide.id)}
        onDeleteSlide={() => handleDeleteSlide(activeSlide.id)}
        onToggleHideSlide={() => handleToggleHideSlide(activeSlide.id)}
        onAddText={handleAddText}
        onInsertWordArt={handleInsertWordArt}
        onInsertSymbol={handleInsertSymbol}
        onInsertDateStamp={handleInsertDateStamp}
        onToggleSlideNumberFooter={handleToggleSlideNumberFooter}
        onAddShape={handleAddShape}
        onAddChart={handleAddChart}
        onAddTable={handleAddTable}
        onAddEquation={handleAddEquation}
        onInsertSmartArt={handleInsertSmartArt}
        onInsertIcon={handleInsertIcon}
        onInsertSticker={handleInsertSticker}
        onInsertStockPhotoUrl={handleInsertStockPhotoUrl}
        onInsertPhotoAlbum={handleInsertPhotoAlbum}
        onOpenCanvaPhotos={() => {
          setShowCanvaDrawer(true);
          setCanvaRequestedTab({ tab: 'photos', nonce: Date.now() });
        }}
        onInsertSlideScreenshot={handleInsertSlideScreenshot}
        onInsertSlideZoom={handleInsertSlideZoom}
        onInsertSummaryZoom={handleInsertSummaryZoom}
        onAttachHyperlink={handleAttachHyperlink}
        onInsertActionButton={handleInsertActionButton}
        showCommentsDrawer={showCommentsDrawer}
        onToggleCommentsDrawer={() => setShowCommentsDrawer((v) => !v)}
        onUploadImage={handleUploadImage}
        onUploadMedia={handleUploadMedia}
        onInsertMediaUrl={handleInsertMediaUrl}
        onCaptureScreenRecording={handleCaptureScreenRecording}
        onRecordMicAudio={handleRecordMicAudio}
        isRecordingMedia={isRecordingMedia}
        selectedCount={selectedIds.length}
        onCopyElements={handleCopyElements}
        onCutElements={handleCutElements}
        onPasteElements={handlePasteElements}
        onDuplicateSelected={handleDuplicateSelected}
        onUpdateSelectedElements={handleUpdateSelectedElements}
        onClearSelectedFormatting={handleClearSelectedFormatting}
        onSelectByFilter={handleSelectByFilter}
        onLayerAction={handleLayerAction}
        onAlignAction={handleAlignAction}
        onDistributeAction={handleDistributeAction}
        onGroupSelected={handleGroupSelected}
        onUngroupSelected={handleUngroupSelected}
        onChangeAspectRatio={(aspectRatio: AspectRatio, customW?: number, customH?: number) => {
          const dims =
            aspectRatio === '4:3'
              ? { aspectRatio, width: 960, height: 720 }
              : aspectRatio === 'custom'
                ? { aspectRatio, width: customW ?? 1000, height: customH ?? 625 }
                : { aspectRatio: '16:9' as const, width: 960, height: 540 };
          commitPresentation((p) => ({ ...p, dimensions: dims }));
        }}
        onApplyTheme={handleApplyTheme}
        onApplyLayoutToActive={handleApplyLayoutToActive}
        onApplyDesignColorScheme={handleApplyDesignColorScheme}
        onApplyDesignFontPair={handleApplyDesignFontPair}
        onApplyDesignEffectStyle={handleApplyDesignEffectStyle}
        onApplyDesignBackgroundStyle={handleApplyDesignBackgroundStyle}
        onOpenFormatBackground={() => {
          setSelectedIds([]);
          setShowProperties(true);
        }}
        onUpdateSlideTransition={(patch: Partial<SlideTransition>) =>
          updateActiveSlide({ transition: { ...activeSlide.transition, ...patch } })
        }
        onPreviewTransition={triggerPreviewTransition}
        onApplyTransitionAll={() => {
          commitPresentation((prev) => ({
            ...prev,
            slides: prev.slides.map((s) => ({ ...s, transition: { ...activeSlide.transition } })),
          }));
          notify('Applied transition to all slides.');
        }}
        onPreviewAnimations={() => triggerPreviewAnimations(null)}
        onSetElementAnimationKind={handleSetElementAnimationKind}
        onAddElementAnimation={handleAddElementAnimation}
        onUpdateElementAnimation={handleUpdateElementAnimation}
        onReorderSelectedAnimation={(dir) => {
          if (selectedSingleElement) handleReorderAnimation(selectedSingleElement.id, dir);
        }}
        onStartSlideshow={(fromBeginning, presenter, options) => {
          const curSettings = mergeSlideshowSettings(presentation.slideshowSettings);
          setSlideshowState({
            open: true,
            startIndex: fromBeginning ? 0 : activeSlideIndex,
            presenter: presenter || curSettings.usePresenterView,
            mode: options?.mode ?? 'present',
            customShowId: options?.customShowId,
          });
        }}
        onUpdateSlideshowSettings={handleUpdateSlideshowSettings}
        onSaveCustomShow={handleSaveCustomShow}
        onDeleteCustomShow={handleDeleteCustomShow}
        viewMode={viewMode}
        showGuides={showGuides}
        showNotes={showNotes}
        zoom={zoom}
        colorDisplayMode={colorDisplayMode}
        viewDirection={viewDirection}
        hasSplitWindow={Boolean(splitSlideId)}
        onChangeViewMode={(mode) => {
          setViewMode(mode);
          if (mode === 'outline') setShowThumbnails(true);
        }}
        onToggleGuides={() => setShowGuides((g) => !g)}
        onToggleNotes={() => setShowNotes((v) => !v)}
        onChangeZoom={setZoom}
        onFitToWindow={() => {
          const rect = mainStageContainerRef.current?.getBoundingClientRect();
          const fit = computeFitToWindowZoom(
            rect?.width ?? window.innerWidth - 320,
            rect?.height ?? window.innerHeight - 240,
            presentation.dimensions.width,
            presentation.dimensions.height
          );
          setZoom(fit);
        }}
        onChangeColorDisplayMode={setColorDisplayMode}
        onChangeViewDirection={setViewDirection}
        onOpenNewSplitWindow={() => {
          if (splitSlideId) {
            setSplitSlideId(null);
          } else {
            const alt = presentation.slides.find((s) => s.id !== activeSlide.id) ?? activeSlide;
            setSplitSlideId(alt.id);
            setViewMode('normal');
          }
        }}
        onArrangeAllWindows={() => {
          setViewMode('normal');
          setShowThumbnails(true);
          setShowNotes(true);
          setThumbsWidth(212);
          setSplitPaneWidth(320);
          if (!splitSlideId) {
            const alt = presentation.slides.find((s) => s.id !== activeSlide.id) ?? activeSlide;
            setSplitSlideId(alt.id);
          }
          notify('Arranged all workspace windows.');
        }}
        onCascadeWindows={() => {
          setViewMode('normal');
          setShowProperties(false);
          setShowCanvaDrawer(false);
          setShowAnimationPane(false);
          const alt = presentation.slides.find((s) => s.id !== activeSlide.id) ?? activeSlide;
          setSplitSlideId(alt.id);
          setZoom(75);
          notify('Cascaded slide windows.');
        }}
        onToggleMoveSplit={() => {
          if (!splitSlideId) {
            const alt = presentation.slides.find((s) => s.id !== activeSlide.id) ?? activeSlide;
            setSplitSlideId(alt.id);
            setViewMode('normal');
          } else {
            setSplitPaneWidth((w) => (w > 360 ? 300 : 420));
          }
        }}
        onSwitchWindowFocus={(target) => {
          if (target === 'normal') {
            setViewMode('normal');
          } else if (target === 'split') {
            setViewMode('normal');
            if (!splitSlideId) {
              const alt = presentation.slides.find((s) => s.id !== activeSlide.id) ?? activeSlide;
              setSplitSlideId(alt.id);
            }
          } else if (target === 'outline') {
            setViewMode('outline');
            setShowThumbnails(true);
          } else if (target === 'notes') {
            setViewMode('normal');
            setShowNotes(true);
          }
        }}
        onRunMacro={(macroId: DeckMacroId) => {
          let summary = '';
          commitPresentation((prev) => {
            const result = runDeckMacro(prev, macroId);
            summary = result.summary;
            return result.presentation;
          });
          if (summary) notify(summary);
        }}
        drawInputActive={drawInputActive}
        drawToolMode={drawToolMode}
        drawPens={drawPens}
        activeDrawPenId={activeDrawPenId}
        drawRulerOpen={drawRulerOpen}
        onToggleDrawInput={() => {
          setDrawInputActive((prev) => {
            const next = !prev;
            if (next && drawToolMode === 'select') {
              setDrawToolMode(activeDrawPen?.tool ?? 'pen');
            } else if (!next) {
              setDrawToolMode('select');
            }
            return next;
          });
        }}
        onSelectDrawTool={(mode, penId) => {
          setDrawToolMode(mode);
          if (penId) setActiveDrawPenId(penId);
          setDrawInputActive(mode !== 'select');
          if (mode !== 'select') setSelectedIds([]);
        }}
        onAddCustomDrawPen={(penSpec) => {
          const newPen: DrawPenPreset = { id: nextId('pen'), ...penSpec };
          setDrawPens((prev) => [...prev, newPen]);
          setActiveDrawPenId(newPen.id);
          setDrawToolMode(newPen.tool);
          setDrawInputActive(true);
          notify(`Added "${newPen.label}" to Draw toolbox.`);
        }}
        onToggleDrawRuler={() => setDrawRulerOpen((v) => !v)}
        onConvertInkToShape={handleConvertInkToShape}
        onConvertInkToMath={handleConvertInkToMath}
        onReplayInk={() => {
          if ((activeSlide.inkStrokes?.length ?? 0) === 0) {
            notify('Draw one or more strokes first to replay ink.');
            return;
          }
          setInkReplayTick((t) => t + 1);
          notify('Replaying slide ink strokes...');
        }}
        onClearAllInk={handleClearAllInk}
        onOpenBrandModal={() => setShowBrandModal(true)}
        onOpenHelpModal={(section = 'guide') => setHelpModalSection(section)}
        installedAddinIds={installedAddinIds}
        showmasterConfig={showmasterConfig}
        onOpenAddinsLibrary={() => setShowAddinsModal(true)}
        onLaunchAddin={handleLaunchAddin}
        onUpdateShowmasterConfig={(patch) =>
          setShowmasterConfig((prev) => ({ ...prev, ...patch }))
        }
        onShowmasterCreateSlide={handleShowmasterCreateSlide}
        onShowmasterInsertOverlay={handleShowmasterInsertOverlay}
        onImportPptx={handleImportPptx}
        onExportPptx={handleExportPptx}
        onSaveJsonFile={() => {
          const blob = new Blob([JSON.stringify(presentation, null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `${(presentation.title || 'deck').replace(/[^a-zA-Z0-9_-]+/g, '_')}.rps.json`;
          a.click();
          URL.revokeObjectURL(url);
        }}
        onOpenJsonFile={(file) => {
          const reader = new FileReader();
          reader.onload = () => {
            try {
              const loaded = JSON.parse(String(reader.result ?? '')) as Presentation;
              if (!Array.isArray(loaded.slides) || loaded.slides.length === 0) {
                throw new Error('Invalid .rps presentation file');
              }
              setPresentation(loaded);
              setActiveSlideId(loaded.slides[0].id);
              setSelectedIds([]);
              notify(`Opened "${loaded.title}".`);
            } catch (err) {
              notify(err instanceof Error ? err.message : 'Unable to parse file');
            }
          };
          reader.readAsText(file);
        }}
      />

      {/* Main Studio Workspace across View Modes */}
      <div
        className={`flex-1 flex min-h-0 overflow-hidden ${
          viewDirection === 'rtl' ? 'flex-row-reverse' : 'flex-row'
        }`}
      >
        {viewMode === 'sorter' ? (
          <SlideSorterView
            presentation={presentation}
            activeSlideId={activeSlide.id}
            onSelectSlide={(id) => {
              setActiveSlideId(id);
              setSelectedIds([]);
            }}
            onOpenSlideInNormal={(id) => {
              setActiveSlideId(id);
              setSelectedIds([]);
              setViewMode('normal');
            }}
            onAddSlide={handleAddSlide}
            onDuplicateSlide={handleDuplicateSlide}
            onDeleteSlide={handleDeleteSlide}
            onToggleHideSlide={handleToggleHideSlide}
            onReorderSlides={handleReorderSlides}
          />
        ) : viewMode === 'notes_page' ? (
          <NotesPageView
            presentation={presentation}
            slide={activeSlide}
            slideIndex={activeSlideIndex}
            colorDisplayMode={colorDisplayMode}
            onChangeSlide={(idx) => {
              const target = presentation.slides[idx];
              if (target) {
                setActiveSlideId(target.id);
                setSelectedIds([]);
              }
            }}
            onUpdateNotes={(notes) => updateActiveSlide({ notes })}
            onBackToNormal={() => setViewMode('normal')}
          />
        ) : viewMode === 'reading' ? (
          <ReadingView
            presentation={presentation}
            slideIndex={activeSlideIndex}
            colorDisplayMode={colorDisplayMode}
            onChangeSlide={(idx) => {
              const target = presentation.slides[idx];
              if (target) {
                setActiveSlideId(target.id);
                setSelectedIds([]);
              }
            }}
            onLaunchFullscreenShow={() =>
              setSlideshowState({
                open: true,
                startIndex: activeSlideIndex,
                presenter: false,
                mode: 'present',
              })
            }
            onBackToNormal={() => setViewMode('normal')}
          />
        ) : viewMode === 'slide_master' ? (
          <SlideMasterView
            presentation={presentation}
            activeSlide={activeSlide}
            headerFooter={defaultHeaderFooter}
            onUpdateTheme={(themePatch, applyToSlides) => {
              commitPresentation((prev) => ({
                ...prev,
                theme: { ...prev.theme, ...themePatch },
                slides: applyToSlides
                  ? prev.slides.map((s) => ({
                      ...s,
                      backgroundColor: themePatch.background ?? s.backgroundColor,
                      elements: s.elements.map((el) =>
                        el.type === 'text'
                          ? {
                              ...el,
                              fontFamily:
                                el.fontSize >= 22
                                  ? themePatch.headingFont ?? el.fontFamily
                                  : themePatch.bodyFont ?? el.fontFamily,
                              color: themePatch.primaryText ?? el.color,
                            }
                          : el
                      ),
                    }))
                  : prev.slides,
              }));
            }}
            onUpdateHeaderFooter={(headerFooter) =>
              commitPresentation((prev) => ({ ...prev, headerFooter }))
            }
            onCloseMaster={() => setViewMode('normal')}
          />
        ) : viewMode === 'handout_master' ? (
          <HandoutMasterView
            presentation={presentation}
            slidesPerPage={handoutSlidesPerPage}
            headerFooter={defaultHeaderFooter}
            colorDisplayMode={colorDisplayMode}
            onChangeSlidesPerPage={setHandoutSlidesPerPage}
            onUpdateHeaderFooter={(headerFooter) =>
              commitPresentation((prev) => ({ ...prev, headerFooter }))
            }
            onExportHandoutPdf={async () => {
              const safeName = (presentation.title || 'presentation').replace(/[^a-zA-Z0-9_-]+/g, '_');
              await exportPresentationAsPdf(presentation, {
                slides: presentation.slides,
                includeNotes: false,
                filename: `${safeName}_handout.pdf`,
              });
              notify('Exported Handout PDF.');
            }}
            onCloseMaster={() => setViewMode('normal')}
          />
        ) : viewMode === 'notes_master' ? (
          <NotesMasterView
            presentation={presentation}
            slide={activeSlide}
            headerFooter={defaultHeaderFooter}
            onUpdateHeaderFooter={(headerFooter) =>
              commitPresentation((prev) => ({ ...prev, headerFooter }))
            }
            onCloseMaster={() => setViewMode('normal')}
          />
        ) : (
          <>
            {viewMode === 'outline' ? (
              <>
                <OutlinePanel
                  presentation={presentation}
                  activeSlideId={activeSlide.id}
                  width={Math.max(240, thumbsWidth)}
                  onSelectSlide={(id) => {
                    setActiveSlideId(id);
                    setSelectedIds([]);
                  }}
                  onUpdateSlideTitle={(slideId, title) => {
                    commitPresentation((prev) => ({
                      ...prev,
                      slides: prev.slides.map((s) => (s.id === slideId ? { ...s, title } : s)),
                    }));
                  }}
                  onUpdateTextElement={(slideId, elementId, text) => {
                    commitPresentation((prev) => ({
                      ...prev,
                      slides: prev.slides.map((s) =>
                        s.id === slideId
                          ? {
                              ...s,
                              elements: s.elements.map((el) =>
                                el.id === elementId && el.type === 'text' ? { ...el, text } : el
                              ),
                            }
                          : s
                      ),
                    }));
                  }}
                  onAddSlide={handleAddSlide}
                  onCloseOutline={() => setViewMode('normal')}
                />
                <ResizeHandle
                  direction="vertical"
                  edge="right"
                  size={Math.max(240, thumbsWidth)}
                  min={220}
                  max={420}
                  onResize={setThumbsWidth}
                />
              </>
            ) : (
              showThumbnails && (
                <>
                  <SlideThumbnails
                    presentation={presentation}
                    activeSlideId={activeSlide.id}
                    selectedForExport={selectedForExport}
                    width={thumbsWidth}
                    isExpanded={thumbsWidth > 260}
                    onToggleExpand={() => setThumbsWidth((w) => (w > 260 ? 212 : 330))}
                    onClose={() => setShowThumbnails(false)}
                    onSelectSlide={(id) => {
                      setActiveSlideId(id);
                      setSelectedIds([]);
                    }}
                    onAddSlide={handleAddSlide}
                    onDuplicateSlide={handleDuplicateSlide}
                    onDeleteSlide={handleDeleteSlide}
                    onToggleHideSlide={handleToggleHideSlide}
                    onReorderSlides={handleReorderSlides}
                    onToggleExportSelect={(id) => {
                      setSelectedForExport((prev) => {
                        const next = new Set(prev);
                        if (next.has(id)) next.delete(id);
                        else next.add(id);
                        return next;
                      });
                    }}
                  />
                  <ResizeHandle
                    direction="vertical"
                    edge="right"
                    size={thumbsWidth}
                    min={160}
                    max={380}
                    onResize={setThumbsWidth}
                  />
                </>
              )
            )}

            {showCanvaDrawer && (
              <>
                <CanvaStudioDrawer
                  brandKit={brandKit}
                  activeSlide={activeSlide}
                  dimensions={presentation.dimensions}
                  width={canvaWidth}
                  isExpanded={canvaWidth > 340}
                  onToggleExpand={() => setCanvaWidth((w) => (w > 340 ? 288 : 420))}
                  onUpdateBrandKit={handleUpdateBrandKit}
                  onApplyBrandKitToSlide={handleApplyBrandKitToSlide}
                  onStampBrandLogo={handleStampBrandLogo}
                  onShufflePalette={handleShuffleSlidePalette}
                  onApplyLayout={handleApplyLayoutToActive}
                  onInsertCanvaSlideTemplate={handleInsertCanvaSlideTemplate}
                  onInsertGeneratedSlides={(newSlides, newTitle, recommendedTheme) => {
                    commitPresentation((prev) => ({
                      ...prev,
                      title: newTitle || prev.title,
                      theme: recommendedTheme ?? prev.theme,
                      slides: [...prev.slides, ...newSlides],
                    }));
                    setActiveSlideId(newSlides[0].id);
                    setSelectedIds([]);
                    notify(`Canva AI inserted ${newSlides.length} slide(s).`);
                  }}
                  onReplaceWithGeneratedDeck={(newSlides, newTitle, recommendedTheme) => {
                    commitPresentation((prev) => ({
                      ...prev,
                      title: newTitle || prev.title,
                      theme: recommendedTheme ?? prev.theme,
                      slides: newSlides,
                    }));
                    setActiveSlideId(newSlides[0].id);
                    setSelectedIds([]);
                    notify(`Canva AI generated "${newTitle}" (${newSlides.length} slides).`);
                  }}
                  onReplaceActiveSlide={(remixedSlide) => {
                    commitPresentation((prev) => ({
                      ...prev,
                      slides: prev.slides.map((s) => (s.id === activeSlide.id ? remixedSlide : s)),
                    }));
                    setSelectedIds([]);
                    notify('Remixed active slide with Canva AI.');
                  }}
                  onAddShape={handleAddShape}
                  onInsertSticker={handleInsertSticker}
                  onInsertFramedPhoto={handleInsertFramedPhoto}
                  onInsertFontCombo={handleInsertFontCombo}
                  onInsertFontSample={handleInsertFontSample}
                  onInsertPhoto={handleInsertStockPhoto}
                  onSetBackgroundPhoto={handleSetBackgroundPhoto}
                  onOpenDiagramStudio={() => setShowInfographicStudio(true)}
                  onApplyBgGradient={(grad) => {
                    commitPresentation((prev) => ({
                      ...prev,
                      slides: prev.slides.map((s) =>
                        s.id === activeSlide.id
                          ? { ...s, backgroundGradient: grad.css, backgroundImageUrl: undefined }
                          : s
                      ),
                    }));
                    notify(`Applied "${grad.label}" gradient background.`);
                  }}
                  requestedTab={canvaRequestedTab}
                  onMagicResize={(preset) => {
                    commitPresentation((prev) => {
                      const nextDims = {
                        aspectRatio: preset.aspectRatio,
                        width: preset.width,
                        height: preset.height,
                      };
                      return {
                        ...prev,
                        dimensions: nextDims,
                        slides: scaleElementsForResize(prev.slides, prev.dimensions, nextDims),
                      };
                    });
                    notify(`Resized deck to ${preset.label}.`);
                  }}
                  onClose={() => setShowCanvaDrawer(false)}
                />
                <ResizeHandle
                  direction="vertical"
                  edge="right"
                  size={canvaWidth}
                  min={240}
                  max={480}
                  onResize={setCanvaWidth}
                />
              </>
            )}

            <div ref={mainStageContainerRef} className="flex-1 flex flex-col min-w-0 min-h-0">
              {colorDisplayMode !== 'color' && (
                <div className="flex items-center justify-between gap-3 px-4 py-1.5 bg-amber-50 dark:bg-amber-950/50 border-b border-amber-200 dark:border-amber-900/70 text-xs text-amber-900 dark:text-amber-200 shrink-0">
                  <span>
                    Vision preview active: <strong className="capitalize">{colorDisplayMode}</strong> (slide colors are unchanged)
                  </span>
                  <button
                    onClick={() => setColorDisplayMode('color')}
                    className="px-2.5 py-0.5 rounded-full bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-800 text-[11px] font-medium hover:bg-amber-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    Return to Normal
                  </button>
                </div>
              )}
              <SlideCanvas
                slide={activeSlide}
                slideIndex={activeSlideIndex}
                presentation={presentation}
                zoom={zoom}
                showGrid={showGrid}
                showRulers={showRulers}
                showGuides={showGuides}
                colorDisplayMode={colorDisplayMode}
                drawInputActive={drawInputActive}
                drawToolMode={drawToolMode}
                activeDrawPen={activeDrawPen}
                drawRulerOpen={drawRulerOpen}
                drawRulerAngle={drawRulerAngle}
                onChangeDrawRulerAngle={setDrawRulerAngle}
                inkReplayTick={inkReplayTick}
                selectedInkIds={selectedInkIds}
                onSelectInkIds={setSelectedInkIds}
                onCommitInkStroke={handleCommitInkStroke}
                onEraseInkStroke={handleEraseInkStroke}
                selectedIds={selectedIds}
                animPreviewTick={animPreviewTick}
                animPreviewTargetId={animPreviewTargetId}
                transitionPreviewTick={transitionPreviewTick}
                showAnimationBadges={activeTab === 'animations' || showAnimationPane}
                formatPainterActive={Boolean(formatPainterStyle)}
                animationPainterActive={Boolean(animationPainterSpec)}
                onSelectElements={setSelectedIds}
                onApplyFormatPainter={handleApplyFormatPainter}
                onApplyAnimationPainter={handleApplyAnimationPainter}
                onUpdateElement={updateElement}
                onBatchUpdateElements={(entries: ElementPatchEntry[]) => {
                  const patchMap = new Map(entries.map((e) => [e.id, e.patch]));
                  commitPresentation((prev) => ({
                    ...prev,
                    slides: prev.slides.map((s) =>
                      s.id !== activeSlide.id
                        ? s
                        : {
                            ...s,
                            elements: s.elements.map((el) => {
                              const p = patchMap.get(el.id);
                              return p ? ({ ...el, ...p } as SlideElement) : el;
                            }),
                          }
                    ),
                  }));
                }}
                onOpenChartEditor={setEditingChartId}
                onDuplicateSelected={handleDuplicateSelected}
                onDeleteSelected={handleDeleteSelected}
                onLayerAction={handleLayerAction}
                onSetImageAsBackground={handleSetImageAsBackground}
                onOpenProperties={() => setShowProperties(true)}
              />

              {/* Resizable & Hideable Speaker Notes Pane (hidden by default so canvas stays unobstructed) */}
              {showNotes && (
                <>
                  <ResizeHandle
                    direction="horizontal"
                    edge="top"
                    size={notesHeight}
                    min={72}
                    max={300}
                    onResize={setNotesHeight}
                  />
                  <div className="bg-white dark:bg-slate-900 shrink-0 flex flex-col">
                    <div className="px-4 py-1.5 flex items-center justify-between text-xs font-medium text-[#444746] dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <StickyNote className="w-3.5 h-3.5" /> Speaker Notes
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setNotesHeight((h) => (h > 160 ? 110 : 220))}
                          className="w-7 h-7 inline-flex items-center justify-center rounded-full text-[#737373] hover:text-black dark:hover:text-white hover:bg-[#f2f0f0] dark:hover:bg-slate-800 transition-colors"
                          title={notesHeight > 160 ? 'Shrink Notes' : 'Expand Notes'}
                        >
                          {notesHeight > 160 ? (
                            <Minimize2 className="w-3.5 h-3.5" />
                          ) : (
                            <Maximize2 className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <button
                          onClick={() => setShowNotes(false)}
                          className="w-7 h-7 inline-flex items-center justify-center rounded-full text-[#737373] hover:text-black dark:hover:text-white hover:bg-[#f2f0f0] dark:hover:bg-slate-800 transition-colors"
                          title="Hide Speaker Notes"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <textarea
                      dir="auto"
                      style={{ height: notesHeight }}
                      value={activeSlide.notes}
                      onChange={(e) => updateActiveSlide({ notes: e.target.value })}
                      placeholder="Write speaker notes for Presenter View and PDF handouts..."
                      className="w-full px-4 py-2 text-xs bg-[#faf9f9] dark:bg-slate-950/40 text-[#1f1f1f] dark:text-slate-200 outline-none resize-none"
                    />
                  </div>
                </>
              )}
            </div>

            {splitSlideId && (
              <>
                <ResizeHandle
                  direction="vertical"
                  edge="left"
                  size={splitPaneWidth}
                  min={240}
                  max={480}
                  onResize={setSplitPaneWidth}
                />
                <SplitSlidePane
                  presentation={presentation}
                  splitSlideId={splitSlideId}
                  width={splitPaneWidth}
                  colorDisplayMode={colorDisplayMode}
                  onChangeSplitSlide={setSplitSlideId}
                  onFocusInMainEditor={(id) => {
                    setActiveSlideId(id);
                    setSelectedIds([]);
                  }}
                  onCloseSplit={() => setSplitSlideId(null)}
                />
              </>
            )}

            {showProperties && (
              <>
                <ResizeHandle
                  direction="vertical"
                  edge="left"
                  size={propsWidth}
                  min={240}
                  max={460}
                  onResize={setPropsWidth}
                />
                <PropertiesPanel
                  presentation={presentation}
                  slide={activeSlide}
                  selectedElements={selectedElements}
                  width={propsWidth}
                  isExpanded={propsWidth > 340}
                  onToggleExpand={() => setPropsWidth((w) => (w > 340 ? 288 : 410))}
                  onClose={() => setShowProperties(false)}
                  onUpdateSlide={updateActiveSlide}
                  onApplyBackgroundAll={() => {
                    commitPresentation((prev) => ({
                      ...prev,
                      slides: prev.slides.map((s) => ({
                        ...s,
                        backgroundColor: activeSlide.backgroundColor,
                        backgroundGradient: activeSlide.backgroundGradient,
                        backgroundImageUrl: activeSlide.backgroundImageUrl,
                        backgroundOverlay: activeSlide.backgroundOverlay,
                      })),
                    }));
                    notify('Applied background to all slides.');
                  }}
                  onApplyLayout={handleApplyLayoutToActive}
                  onUpdateElement={(id, patch) => updateElement(id, patch, true)}
                  onDeleteSelected={handleDeleteSelected}
                  onDuplicateSelected={handleDuplicateSelected}
                  onLayerAction={handleLayerAction}
                  onAlignAction={handleAlignAction}
                  onDistributeAction={handleDistributeAction}
                  onGroupSelected={handleGroupSelected}
                  onUngroupSelected={handleUngroupSelected}
                  onOpenChartEditor={setEditingChartId}
                  onPreviewAnimations={() => triggerPreviewAnimations(null)}
                  onPreviewTransition={triggerPreviewTransition}
                  onApplyTransitionAll={() => {
                    commitPresentation((prev) => ({
                      ...prev,
                      slides: prev.slides.map((s) => ({ ...s, transition: { ...activeSlide.transition } })),
                    }));
                    notify('Applied transition to all slides.');
                  }}
                  onOpenAnimationPane={() => setShowAnimationPane(true)}
                  onSetImageAsBackground={handleSetImageAsBackground}
                />
              </>
            )}

            {showAnimationPane && (
              <>
                <ResizeHandle
                  direction="vertical"
                  edge="left"
                  size={animPaneWidth}
                  min={250}
                  max={480}
                  onResize={setAnimPaneWidth}
                />
                <AnimationPane
                  slide={activeSlide}
                  selectedIds={selectedIds}
                  width={animPaneWidth}
                  isExpanded={animPaneWidth > 360}
                  onToggleExpand={() => setAnimPaneWidth((w) => (w > 360 ? 308 : 440))}
                  onClose={() => setShowAnimationPane(false)}
                  onSelectElement={(id) => setSelectedIds([id])}
                  onUpdateElement={(id, patch) => updateElement(id, patch, true)}
                  onReorderAnimation={handleReorderAnimation}
                  onPreviewAll={() => triggerPreviewAnimations(null)}
                  onPreviewSingle={(id) => triggerPreviewAnimations(id)}
                />
              </>
            )}

            {showLayersPane && (
              <LayerStackDrawer
                elements={activeSlide.elements}
                selectedIds={selectedIds}
                onSelectElement={(id, additive) => {
                  if (additive) {
                    setSelectedIds((prev) =>
                      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
                    );
                  } else {
                    setSelectedIds([id]);
                  }
                }}
                onMoveLayer={handleMoveElementLayer}
                onToggleLock={handleToggleElementLock}
                onDuplicateElement={handleDuplicateSingleElement}
                onDeleteElement={handleDeleteSingleElement}
                onClose={() => setShowLayersPane(false)}
              />
            )}

            {showCommentsDrawer && (
              <aside className="w-72 shrink-0 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 flex flex-col">
                <div className="h-11 px-3.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-amber-600" />
                    Slide Comments ({activeSlide.comments?.length ?? 0})
                  </span>
                  <button
                    onClick={() => setShowCommentsDrawer(false)}
                    className="w-7 h-7 inline-flex items-center justify-center rounded-full text-[#737373] hover:text-black dark:hover:text-white hover:bg-[#f2f0f0] dark:hover:bg-slate-800"
                    title="Close Comments"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto p-3 space-y-2">
                  {(!activeSlide.comments || activeSlide.comments.length === 0) ? (
                    <p className="text-[11px] text-[#737373] py-6 text-center">
                      No comments on Slide {activeSlideIndex + 1} yet. Add review feedback below.
                    </p>
                  ) : (
                    activeSlide.comments.map((cmt) => (
                      <div
                        key={cmt.id}
                        className="p-2.5 rounded-[16px] bg-[#faf9f9] dark:bg-slate-800/70 space-y-1 text-xs"
                      >
                        <div className="flex items-center justify-between text-[10px] text-[#737373]">
                          <span className="font-semibold text-[#1f1f1f] dark:text-slate-200">{cmt.author}</span>
                          <div className="flex items-center gap-1.5">
                            <span>{cmt.createdAt}</span>
                            <button
                              onClick={() => handleDeleteSlideComment(cmt.id)}
                              className="text-rose-500 hover:text-rose-600"
                              title="Delete comment"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                        <p dir="auto" className="text-[11px] text-[#1f1f1f] dark:text-slate-100 whitespace-pre-wrap">
                          {cmt.text}
                        </p>
                      </div>
                    ))
                  )}
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleAddSlideComment(commentDraft);
                  }}
                  className="p-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center gap-1.5"
                >
                  <input
                    dir="auto"
                    value={commentDraft}
                    onChange={(e) => setCommentDraft(e.target.value)}
                    placeholder="Add review comment..."
                    className="flex-1 px-3 py-1.5 rounded-full bg-[#f2f0f0] dark:bg-slate-800 text-xs outline-none"
                  />
                  <button
                    type="submit"
                    className="w-8 h-8 rounded-full bg-[#9dd2ff] text-black inline-flex items-center justify-center shrink-0 hover:bg-[#8bc8fc]"
                    title="Post Comment"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </aside>
            )}
          </>
        )}

        {showAiDrawer && (
          <>
            <ResizeHandle
              direction="vertical"
              edge="left"
              size={aiWidth}
              min={260}
              max={520}
              onResize={setAiWidth}
            />
            <AiAssistantDrawer
              activeSlide={activeSlide}
              theme={presentation.theme}
              currentTitle={presentation.title}
              width={aiWidth}
              isExpanded={aiWidth > 380}
              onToggleExpand={() => setAiWidth((w) => (w > 380 ? 320 : 460))}
              onClose={() => setShowAiDrawer(false)}
              onInsertSlides={(newSlides, newTitle) => {
                commitPresentation((prev) => ({
                  ...prev,
                  title: newTitle || prev.title,
                  slides: [...prev.slides, ...newSlides],
                }));
                setActiveSlideId(newSlides[0].id);
              }}
              onReplaceDeck={(newSlides, newTitle, recommendedTheme) => {
                commitPresentation((prev) => ({
                  ...prev,
                  title: newTitle || prev.title,
                  theme: recommendedTheme ?? prev.theme,
                  slides: newSlides,
                }));
                setActiveSlideId(newSlides[0].id);
                setSelectedIds([]);
                notify(`AI Agent generated "${newTitle}" (${newSlides.length} slides).`);
              }}
              onUpdateSlideNotes={(notes) => updateActiveSlide({ notes })}
              onApplyImprovedText={(newText) => {
                const target =
                  selectedElements.find((e) => e.type === 'text') ??
                  activeSlide.elements.find((e) => e.type === 'text');
                if (target) {
                  updateElement(target.id, { text: newText });
                }
              }}
              onInsertChart={(chart) => addElementToSlide(chart)}
            />
          </>
        )}
      </div>

      {/* Bottom Status Bar with Window Dock, View Switcher & Zoom Controls */}
      <footer className="h-10 px-4 bg-white dark:bg-slate-900 flex items-center justify-between gap-2 text-[12px] text-[#444746] dark:text-slate-400 shrink-0 select-none overflow-x-auto">
        <div className="flex items-center gap-2.5 tabular-nums whitespace-nowrap shrink-0">
          <span>
            Slide {activeSlideIndex + 1} of {presentation.slides.length}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {presentation.dimensions.width} × {presentation.dimensions.height} ({presentation.dimensions.aspectRatio})
          </span>
          <span aria-hidden="true" className="hidden md:inline">·</span>
          <span className="hidden md:inline">{presentation.theme.name}</span>
          <span aria-hidden="true" className="hidden lg:inline">·</span>
          <button
            onClick={() => setShowBrandModal(true)}
            className="hidden lg:inline-flex items-center gap-1 text-[#0b57d0] dark:text-sky-400 hover:underline font-medium"
            title="About Alpha Slides & Developer Credit"
          >
            Developed by Slimani Salim
          </button>
        </div>

        {/* Workspace Window Visibility Dock */}
        <div className="flex items-center gap-1 p-1 rounded-full bg-[#f2f0f0] dark:bg-slate-800 shrink-0">
          <button
            onClick={() => setShowThumbnails((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 h-6 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors ${
              showThumbnails
                ? 'bg-white dark:bg-slate-900 text-black dark:text-white elevation-card'
                : 'text-[#444746] hover:text-black dark:hover:text-white'
            }`}
            title="Show/Hide Slides Sidebar"
          >
            <Layers className="w-3 h-3" /> Slides
          </button>
          <button
            onClick={() => setShowCanvaDrawer((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 h-6 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors ${
              showCanvaDrawer
                ? 'bg-[#9dd2ff] text-black dark:bg-sky-400 dark:text-slate-950'
                : 'text-[#444746] hover:text-black dark:hover:text-white'
            }`}
            title="Show/Hide Design Studio"
          >
            <Palette className="w-3 h-3" /> Design
          </button>
          <button
            onClick={() => setShowLayersPane((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 h-6 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors ${
              showLayersPane
                ? 'bg-[#9dd2ff] text-black dark:bg-sky-400 dark:text-slate-950'
                : 'text-[#444746] hover:text-black dark:hover:text-white'
            }`}
            title="Show/Hide Selection & Layers Pane"
          >
            <Layers className="w-3 h-3" /> Layers
          </button>
          <button
            onClick={() => setShowProperties((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 h-6 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors ${
              showProperties
                ? 'bg-[#9dd2ff] text-black dark:bg-sky-400 dark:text-slate-950'
                : 'text-[#444746] hover:text-black dark:hover:text-white'
            }`}
            title="Show/Hide Properties Panel"
          >
            <PanelRight className="w-3 h-3" /> Properties
          </button>
          <button
            onClick={() => setShowAiDrawer((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 h-6 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors ${
              showAiDrawer
                ? 'bg-[#9dd2ff] text-black dark:bg-sky-400 dark:text-slate-950'
                : 'text-[#444746] hover:text-black dark:hover:text-white'
            }`}
            title="Show/Hide AI Agent"
          >
            <Sparkles className="w-3 h-3" /> AI
          </button>
          <button
            onClick={() => setShowNotes((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 h-6 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors ${
              showNotes
                ? 'bg-white dark:bg-slate-900 text-black dark:text-white elevation-card'
                : 'text-[#444746] hover:text-black dark:hover:text-white'
            }`}
            title="Show/Hide Speaker Notes"
          >
            <StickyNote className="w-3 h-3" /> Notes
          </button>
          <button
            onClick={() => {
              const anyOpen = showThumbnails || showCanvaDrawer || showProperties || showAiDrawer || showNotes;
              if (anyOpen) {
                setShowThumbnails(false);
                setShowCanvaDrawer(false);
                setShowProperties(false);
                setShowAiDrawer(false);
                setShowNotes(false);
              } else {
                setShowThumbnails(true);
              }
            }}
            className="inline-flex items-center gap-1 px-2.5 h-6 rounded-full text-[11px] font-medium whitespace-nowrap text-[#0b57d0] dark:text-sky-400 hover:bg-white/70 dark:hover:bg-slate-700 transition-colors"
            title="Hide All Panels (Focus Canvas) / Restore Slides"
          >
            {showThumbnails || showCanvaDrawer || showProperties || showAiDrawer || showNotes ? (
              <Maximize2 className="w-3 h-3" />
            ) : (
              <Minimize2 className="w-3 h-3" />
            )}{' '}
            Focus
          </button>
        </div>

        {toast && (
          <div className="px-3.5 py-1 rounded-full bg-[#9dd2ff] text-black dark:bg-sky-400 dark:text-slate-950 font-medium truncate max-w-xs shrink-0">
            {toast}
          </div>
        )}

        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-0.5 p-1 rounded-full bg-[#f2f0f0] dark:bg-slate-800">
            <button
              onClick={() => setViewMode('normal')}
              className={`inline-flex items-center gap-1 px-2.5 h-6 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors ${
                viewMode === 'normal'
                  ? 'bg-white dark:bg-slate-900 text-black dark:text-white elevation-card'
                  : 'text-[#444746] hover:text-black dark:hover:text-white'
              }`}
              title="Normal Editor View"
            >
              <PanelLeft className="w-3 h-3" /> Normal
            </button>
            <button
              onClick={() => {
                setViewMode('outline');
                setShowThumbnails(true);
              }}
              className={`inline-flex items-center gap-1 px-2.5 h-6 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors ${
                viewMode === 'outline'
                  ? 'bg-white dark:bg-slate-900 text-black dark:text-white elevation-card'
                  : 'text-[#444746] hover:text-black dark:hover:text-white'
              }`}
              title="Outline Text View"
            >
              Outline
            </button>
            <button
              onClick={() => setViewMode('sorter')}
              className={`inline-flex items-center gap-1 px-2.5 h-6 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors ${
                viewMode === 'sorter'
                  ? 'bg-white dark:bg-slate-900 text-black dark:text-white elevation-card'
                  : 'text-[#444746] hover:text-black dark:hover:text-white'
              }`}
              title="Slide Sorter Grid View"
            >
              <LayoutGrid className="w-3 h-3" /> Sorter
            </button>
            <button
              onClick={() => setViewMode('reading')}
              className={`inline-flex items-center gap-1 px-2.5 h-6 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors ${
                viewMode === 'reading'
                  ? 'bg-white dark:bg-slate-900 text-black dark:text-white elevation-card'
                  : 'text-[#444746] hover:text-black dark:hover:text-white'
              }`}
              title="Reading View"
            >
              Reading
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setZoom((z) => Math.max(35, z - 10))}
              className="w-7 h-7 inline-flex items-center justify-center rounded-full hover:bg-[#f2f0f0] dark:hover:bg-slate-800 hover:text-black dark:hover:text-white transition-colors"
              aria-label="Zoom out"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <input
              type="range"
              min={35}
              max={175}
              step={5}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="w-20 accent-[#0b57d0]"
              aria-label="Canvas Zoom"
            />
            <button
              onClick={() => setZoom((z) => Math.min(175, z + 10))}
              className="w-7 h-7 inline-flex items-center justify-center rounded-full hover:bg-[#f2f0f0] dark:hover:bg-slate-800 hover:text-black dark:hover:text-white transition-colors"
              aria-label="Zoom in"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setZoom(85)}
              className="font-mono tabular-nums w-10 text-right hover:text-black dark:hover:text-white"
              title="Reset Zoom"
            >
              {zoom}%
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {showFindReplace && (
        <FindReplaceBar
          presentation={presentation}
          onJumpToMatch={(m) => {
            setViewMode('normal');
            setActiveSlideId(m.slideId);
            setSelectedIds(m.elementId ? [m.elementId] : []);
          }}
          onReplaceCurrent={handleReplaceSingleMatch}
          onReplaceAll={handleReplaceAllMatches}
          onClose={() => setShowFindReplace(false)}
        />
      )}

      {showHeaderFooter && (
        <HeaderFooterModal
          config={defaultHeaderFooter}
          onApply={(headerFooter) => {
            commitPresentation((prev) => ({ ...prev, headerFooter }));
            notify('Updated slide Header & Footer.');
          }}
          onClose={() => setShowHeaderFooter(false)}
        />
      )}

      {showCustomSize && (
        <CustomSlideSizeModal
          dimensions={presentation.dimensions}
          onApply={(dimensions, magicResize) => {
            commitPresentation((prev) => ({
              ...prev,
              dimensions,
              slides: magicResize
                ? scaleElementsForResize(prev.slides, prev.dimensions, dimensions)
                : prev.slides,
            }));
            notify(
              magicResize
                ? `Magic Resized deck to ${dimensions.width} × ${dimensions.height}.`
                : `Updated slide size to ${dimensions.width} × ${dimensions.height}.`
            );
          }}
          onClose={() => setShowCustomSize(false)}
        />
      )}

      {editingChart && (
        <ChartDataEditorModal
          chart={editingChart}
          onChange={(updated) => updateElement(editingChart.id, updated, true)}
          onClose={() => setEditingChartId(null)}
        />
      )}

      {showTemplatesModal && (
        <TemplatesModal
          onApplyTemplate={handleApplyTemplate}
          onClose={() => setShowTemplatesModal(false)}
        />
      )}

      {showProjectsModal && (
        <ProjectsModal
          currentPresentation={presentation}
          onSaveCurrent={() => saveToSqlite(false)}
          onLoadProject={(loaded) => {
            setPresentation(loaded);
            setActiveSlideId(loaded.slides[0]?.id ?? '');
            setSelectedIds([]);
          }}
          onNotify={notify}
          onClose={() => setShowProjectsModal(false)}
        />
      )}

      {showExportModal && (
        <ExportModal
          slideCount={presentation.slides.length}
          selectedCount={selectedForExport.size}
          onExportPdf={async (scope, includeNotes) => {
            const targetSlides =
              scope === 'current'
                ? [activeSlide]
                : scope === 'selected'
                  ? presentation.slides.filter((s) => selectedForExport.has(s.id))
                  : presentation.slides;
            const safeName = (presentation.title || 'presentation').replace(/[^a-zA-Z0-9_-]+/g, '_');
            await exportPresentationAsPdf(presentation, {
              slides: targetSlides.length > 0 ? targetSlides : [activeSlide],
              includeNotes,
              filename: `${safeName}.pdf`,
            });
            notify(`Exported ${targetSlides.length} slide(s) to PDF.`);
          }}
          onExportImage={async (format) => {
            const base = `slide_${activeSlideIndex + 1}`;
            if (format === 'svg') {
              exportSlideAsSvg(activeSlide, presentation, `${base}.svg`);
            } else {
              await exportSlideAsImage(activeSlide, presentation, format, `${base}.${format}`);
            }
            notify(`Exported current slide as ${format.toUpperCase()}.`);
          }}
          onExportPptx={handleExportPptx}
          onExportHtml={(includeNotes) => {
            const safeName = (presentation.title || 'presentation').replace(/[^a-zA-Z0-9_-]+/g, '_');
            exportPresentationAsHtml(presentation, presentation.slides, `${safeName}.html`, {
              includeNotes,
            });
            notify(`Exported interactive web deck (${presentation.slides.length} slides).`);
          }}
          onClose={() => setShowExportModal(false)}
        />
      )}

      {showRustModal && <RustArchitectureModal onClose={() => setShowRustModal(false)} />}

      {showBrandModal && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-2xl rounded-[28px] bg-white dark:bg-slate-900 shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
            <div className="relative">
              <img
                src="/src/assets/images/alpha_slides_banner_1796906729762.jpg"
                alt="Alpha Slides Banner"
                referrerPolicy="no-referrer"
                className="w-full h-56 object-cover"
              />
              <button
                onClick={() => setShowBrandModal(false)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 text-white inline-flex items-center justify-center transition-colors"
                aria-label="Close Brand Showcase"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
              <div className="absolute bottom-3 left-5 flex items-center gap-3">
                <AlphaSlidesLogo size={46} />
                <div className="text-white">
                  <h2 className="text-lg font-bold tracking-tight leading-tight">Alpha Slides</h2>
                  <p className="text-xs text-sky-200 font-medium">
                    Design at Speed. Present with Precision.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                    Creator & Architect
                  </div>
                  <div className="text-base font-bold text-slate-900 dark:text-white">
                    Developed by Slimani Salim
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#e6f0ff] dark:bg-sky-900/40 text-[#0b57d0] dark:text-sky-300 text-xs font-semibold">
                  Presentation & Data Visualization Studio
                </span>
              </div>

              <p className="text-xs leading-relaxed text-[#444746] dark:text-slate-300">
                Alpha Slides unifies PowerPoint-grade slide engineering, Canva-inspired visual craft,
                freehand ink &amp; math conversion, live statistical charting, and AI deck generation
                in a single responsive studio with full Open XML (.pptx), PDF, SVG, and PNG exports.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px]">
                {[
                  'AI Deck Studio (1–35 Slides)',
                  'Draw, Ruler & Ink-to-Math',
                  'Statistical Charts & Stats Engine',
                  'Animations & Morph Transitions',
                  'Presenter View & Rehearsal',
                  'Open XML .pptx & SQLite Sync',
                ].map((feat) => (
                  <div
                    key={feat}
                    className="px-3 py-2 rounded-xl bg-[#faf9f9] dark:bg-slate-800/70 text-[#1f1f1f] dark:text-slate-200 font-medium"
                  >
                    {feat}
                  </div>
                ))}
              </div>

              <div className="flex justify-end pt-1">
                <button
                  onClick={() => setShowBrandModal(false)}
                  className="px-5 h-9 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black dark:bg-sky-400 dark:text-slate-950 font-semibold text-xs transition-colors"
                >
                  Back to Studio
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showAddinsModal && (
        <AddinsLibraryModal
          installedIds={installedAddinIds}
          onToggleInstall={handleToggleInstallAddin}
          onLaunchAddin={handleLaunchAddin}
          onOpenShowmasterTab={() => {
            setActiveTab('showmaster');
            setRibbonCollapsed(false);
          }}
          onClose={() => setShowAddinsModal(false)}
        />
      )}

      {showDeckGeneratorModal && (
        <SlideGeneratorModal
          defaultTopic={presentation.title}
          onGenerate={handleGenerateCustomDeck}
          onClose={() => setShowDeckGeneratorModal(false)}
        />
      )}

      {showProjectPlanModal && (
        <ProjectPlanStudioModal
          presentation={presentation}
          activeSlide={activeSlide}
          onInsertElements={(elements, summary) => {
            commitPresentation((prev) => ({
              ...prev,
              slides: prev.slides.map((s) =>
                s.id === activeSlide.id
                  ? { ...s, elements: [...s.elements, ...elements] }
                  : s
              ),
            }));
            setSelectedIds(elements.map((e) => e.id));
            notify(summary);
          }}
          onInsertAsNewSlide={(title, elements) => {
            const blank = buildSlideFromLayout(
              'blank',
              presentation.theme,
              presentation.dimensions,
              presentation.slides.length + 1
            );
            const newSlide: Slide = {
              ...blank,
              title: title || 'Project Plan & Gantt',
              elements,
            };
            commitPresentation((prev) => {
              const idx = prev.slides.findIndex((s) => s.id === activeSlide.id);
              const next = [...prev.slides];
              next.splice(idx + 1, 0, newSlide);
              return { ...prev, slides: next };
            });
            setActiveSlideId(newSlide.id);
            setSelectedIds(elements.map((e) => e.id));
            setViewMode('normal');
            notify(`Inserted "${newSlide.title}" as a new slide.`);
          }}
          onClose={() => setShowProjectPlanModal(false)}
        />
      )}

      {showPollStudioModal && (
        <PollStudioModal
          presentation={presentation}
          activeSlide={activeSlide}
          onInsertElements={(elements, summary) => {
            commitPresentation((prev) => ({
              ...prev,
              slides: prev.slides.map((s) =>
                s.id === activeSlide.id
                  ? { ...s, elements: [...s.elements, ...elements] }
                  : s
              ),
            }));
            setSelectedIds(elements.map((e) => e.id));
            notify(summary);
          }}
          onInsertAsNewSlide={(title, elements) => {
            const blank = buildSlideFromLayout(
              'blank',
              presentation.theme,
              presentation.dimensions,
              presentation.slides.length + 1
            );
            const newSlide: Slide = {
              ...blank,
              title: title || 'Poll & Curve Analysis',
              elements,
            };
            commitPresentation((prev) => {
              const idx = prev.slides.findIndex((s) => s.id === activeSlide.id);
              const next = [...prev.slides];
              next.splice(idx + 1, 0, newSlide);
              return { ...prev, slides: next };
            });
            setActiveSlideId(newSlide.id);
            setSelectedIds(elements.map((e) => e.id));
            setViewMode('normal');
            notify(`Inserted "${newSlide.title}" as a new slide.`);
          }}
          onClose={() => setShowPollStudioModal(false)}
        />
      )}

      {showStrategyMatrixModal && (
        <StrategyMatrixStudioModal
          presentation={presentation}
          activeSlide={activeSlide}
          onInsertElements={(elements, summary) => {
            commitPresentation((prev) => ({
              ...prev,
              slides: prev.slides.map((s) =>
                s.id === activeSlide.id
                  ? { ...s, elements: [...s.elements, ...elements] }
                  : s
              ),
            }));
            setSelectedIds(elements.map((e) => e.id));
            notify(summary);
          }}
          onInsertAsNewSlide={(title, elements) => {
            const blank = buildSlideFromLayout(
              'blank',
              presentation.theme,
              presentation.dimensions,
              presentation.slides.length + 1
            );
            const newSlide: Slide = {
              ...blank,
              title: title || 'Strategy Matrix & SWOT+',
              elements,
            };
            commitPresentation((prev) => {
              const idx = prev.slides.findIndex((s) => s.id === activeSlide.id);
              const next = [...prev.slides];
              next.splice(idx + 1, 0, newSlide);
              return { ...prev, slides: next };
            });
            setActiveSlideId(newSlide.id);
            setSelectedIds(elements.map((e) => e.id));
            setViewMode('normal');
            notify(`Inserted "${newSlide.title}" as a new slide.`);
          }}
          onClose={() => setShowStrategyMatrixModal(false)}
        />
      )}

      {showStatModelModal && (
        <StatModelStudioModal
          presentation={presentation}
          activeSlide={activeSlide}
          onInsertElements={(elements, summary) => {
            commitPresentation((prev) => ({
              ...prev,
              slides: prev.slides.map((s) =>
                s.id === activeSlide.id
                  ? { ...s, elements: [...s.elements, ...elements] }
                  : s
              ),
            }));
            setSelectedIds(elements.map((e) => e.id));
            notify(summary);
          }}
          onInsertAsNewSlide={(title, elements) => {
            const blank = buildSlideFromLayout(
              'blank',
              presentation.theme,
              presentation.dimensions,
              presentation.slides.length + 1
            );
            const newSlide: Slide = {
              ...blank,
              title: title || 'LaTeX & Statistical Model',
              elements,
            };
            commitPresentation((prev) => {
              const idx = prev.slides.findIndex((s) => s.id === activeSlide.id);
              const next = [...prev.slides];
              next.splice(idx + 1, 0, newSlide);
              return { ...prev, slides: next };
            });
            setActiveSlideId(newSlide.id);
            setSelectedIds(elements.map((e) => e.id));
            setViewMode('normal');
            notify(`Inserted "${newSlide.title}" as a new slide.`);
          }}
          onClose={() => setShowStatModelModal(false)}
        />
      )}

      {showSmartRemix && (
        <SmartRemixModal
          presentation={presentation}
          slide={activeSlide}
          onApplyCandidate={(remixedSlide, name) => {
            commitPresentation((prev) => ({
              ...prev,
              slides: prev.slides.map((s) => (s.id === activeSlide.id ? remixedSlide : s)),
            }));
            setSelectedIds([]);
            notify(`Remixed Slide ${activeSlideIndex + 1} with "${name}" layout.`);
          }}
          onClose={() => setShowSmartRemix(false)}
        />
      )}

      {showDeckInsights && (
        <DeckInsightsModal
          presentation={presentation}
          onJumpToSlide={(slideId) => {
            setViewMode('normal');
            setActiveSlideId(slideId);
            setSelectedIds([]);
          }}
          onRestoreSnapshot={(restored, label) => {
            commitPresentation(() => restored);
            setActiveSlideId(restored.slides[0]?.id ?? '');
            setSelectedIds([]);
            notify(`Restored snapshot "${label}".`);
          }}
          onClose={() => setShowDeckInsights(false)}
        />
      )}

      {showStyleSync && (
        <StyleSyncModal
          presentation={presentation}
          onApplyPresentation={(nextPres, msg) => {
            commitPresentation(() => nextPres);
            notify(msg);
          }}
          onClose={() => setShowStyleSync(false)}
        />
      )}

      {showStoryboard && (
        <StoryboardModal
          presentation={presentation}
          activeSlideId={activeSlide.id}
          onSelectSlide={(id) => {
            setViewMode('normal');
            setActiveSlideId(id);
            setSelectedIds([]);
          }}
          onUpdateSlide={(slideId, patch) => {
            commitPresentation((prev) => ({
              ...prev,
              slides: prev.slides.map((s) => (s.id === slideId ? { ...s, ...patch } : s)),
            }));
          }}
          onAddSlide={handleAddSlide}
          onDuplicateSlide={handleDuplicateSlide}
          onDeleteSlide={handleDeleteSlide}
          onReorderSlide={handleReorderSlides}
          onClose={() => setShowStoryboard(false)}
        />
      )}

      {showInfographicStudio && (
        <InfographicStudioModal
          presentation={presentation}
          activeSlide={activeSlide}
          onInsertElements={(elements) => {
            commitPresentation((prev) => ({
              ...prev,
              slides: prev.slides.map((s) =>
                s.id === activeSlide.id
                  ? { ...s, elements: [...s.elements, ...elements] }
                  : s
              ),
            }));
            setSelectedIds(elements.map((e) => e.id));
            notify(`Inserted infographic (${elements.length} editable elements).`);
          }}
          onClose={() => setShowInfographicStudio(false)}
        />
      )}

      {showMindMapStudio && (
        <MindMapStudioModal
          presentation={presentation}
          activeSlide={activeSlide}
          onInsertElements={(elements) => {
            commitPresentation((prev) => ({
              ...prev,
              slides: prev.slides.map((s) =>
                s.id === activeSlide.id
                  ? { ...s, elements: [...s.elements, ...elements] }
                  : s
              ),
            }));
            setSelectedIds(elements.map((e) => e.id));
            notify(`Inserted mind map (${elements.length} editable elements).`);
          }}
          onClose={() => setShowMindMapStudio(false)}
        />
      )}

      {showEquationLibrary && (
        <EquationLibraryModal
          onInsertEquation={(latex) => {
            handleAddEquation(latex);
            notify('Inserted equation onto active slide.');
          }}
          onClose={() => setShowEquationLibrary(false)}
        />
      )}

      {showCourseStudio && (
        <CourseStudioModal
          presentation={presentation}
          onReplaceDeck={(newSlides, newTitle, courseTheme) => {
            commitPresentation((prev) => ({
              ...prev,
              title: newTitle || prev.title,
              theme: courseTheme,
              slides: newSlides,
            }));
            if (newSlides[0]) setActiveSlideId(newSlides[0].id);
            setSelectedIds([]);
            setViewMode('normal');
            notify(`Built full course "${newTitle}" (${newSlides.length} editable slides).`);
          }}
          onAppendSlides={(newSlides) => {
            commitPresentation((prev) => ({
              ...prev,
              slides: [...prev.slides, ...newSlides],
            }));
            if (newSlides[0]) setActiveSlideId(newSlides[0].id);
            notify(`Appended ${newSlides.length} course slides to deck.`);
          }}
          onClose={() => setShowCourseStudio(false)}
        />
      )}

      {showOmniCourseStudio && (
        <OmniCourseStudioModal
          presentation={presentation}
          onReplaceDeck={(newSlides, newTitle, courseTheme) => {
            commitPresentation((prev) => ({
              ...prev,
              title: newTitle || prev.title,
              theme: courseTheme,
              slides: newSlides,
            }));
            if (newSlides[0]) setActiveSlideId(newSlides[0].id);
            setSelectedIds([]);
            setViewMode('normal');
            notify(`Built full course "${newTitle}" (${newSlides.length} editable slides).`);
          }}
          onAppendSlides={(newSlides) => {
            commitPresentation((prev) => ({
              ...prev,
              slides: [...prev.slides, ...newSlides],
            }));
            if (newSlides[0]) setActiveSlideId(newSlides[0].id);
            notify(`Appended ${newSlides.length} course slides to deck.`);
          }}
          onClose={() => setShowOmniCourseStudio(false)}
        />
      )}

      {showGraphicStoryStudio && (
        <GraphicStoryStudioModal
          presentation={presentation}
          onReplaceDeck={(newSlides, newTitle) => {
            commitPresentation((prev) => ({
              ...prev,
              title: newTitle || prev.title,
              slides: newSlides,
            }));
            if (newSlides[0]) setActiveSlideId(newSlides[0].id);
            setSelectedIds([]);
            setViewMode('normal');
            notify(`Built graphic story "${newTitle}" (${newSlides.length} slides).`);
          }}
          onAppendSlides={(newSlides) => {
            commitPresentation((prev) => ({
              ...prev,
              slides: [...prev.slides, ...newSlides],
            }));
            if (newSlides[0]) setActiveSlideId(newSlides[0].id);
            notify(`Appended ${newSlides.length} graphic story slides to deck.`);
          }}
          onClose={() => setShowGraphicStoryStudio(false)}
        />
      )}

      {studioModalMode && (
        <StickmanMotionStudioModal
          key={studioModalMode}
          presentation={presentation}
          initialStudioMode={studioModalMode}
          onReplaceDeck={(newSlides, newTitle) => {
            commitPresentation((prev) => ({
              ...prev,
              title: newTitle || prev.title,
              slides: newSlides,
            }));
            if (newSlides[0]) setActiveSlideId(newSlides[0].id);
            setSelectedIds([]);
            setViewMode('normal');
            notify(`Built studio project "${newTitle}" (${newSlides.length} slides).`);
          }}
          onAppendSlides={(newSlides) => {
            commitPresentation((prev) => ({
              ...prev,
              slides: [...prev.slides, ...newSlides],
            }));
            if (newSlides[0]) setActiveSlideId(newSlides[0].id);
            notify(`Appended ${newSlides.length} studio shot slides to deck.`);
          }}
          onClose={() => setStudioModalMode(null)}
        />
      )}

      {showCommandPalette && (
        <CommandPaletteModal
          commands={paletteCommands}
          onClose={() => setShowCommandPalette(false)}
        />
      )}

      {showDeckAudit && (
        <DeckAuditModal
          presentation={presentation}
          onJumpToSlide={(slideId, elementId) => {
            setViewMode('normal');
            setActiveSlideId(slideId);
            setSelectedIds(elementId ? [elementId] : []);
            setShowDeckAudit(false);
          }}
          onFixSingleIssue={(issue: DeckAuditIssue) => {
            commitPresentation((prev) => autoFixAuditIssue(prev, issue));
            notify(`Fixed: ${issue.title}`);
          }}
          onFixAllIssues={() => {
            commitPresentation((prev) => autoFixAllAuditIssues(prev));
            notify('Applied automatic fixes for contrast, RTL direction, bounds, and typography.');
          }}
          onClose={() => setShowDeckAudit(false)}
        />
      )}

      {helpModalSection && (
        <HelpModal
          initialSection={helpModalSection}
          onOpenAddinsLibrary={() => setShowAddinsModal(true)}
          onOpenBrandModal={() => setShowBrandModal(true)}
          onClose={() => setHelpModalSection(null)}
        />
      )}

      {slideshowState.open && (
        <SlideshowModal
          presentation={presentation}
          initialSlideIndex={slideshowState.startIndex}
          presenterMode={slideshowState.presenter}
          mode={slideshowState.mode}
          customShowId={slideshowState.customShowId}
          onSaveRehearsedTimings={handleSaveRehearsedTimings}
          onAttachRecordedAudio={handleAttachRecordedAudio}
          onClose={() => setSlideshowState((s) => ({ ...s, open: false }))}
        />
      )}
    </div>
  );
}
