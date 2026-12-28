import React, { useEffect, useRef, useState } from 'react';
import {
  MiniActionIcon,
  MiniChartIcon,
  MiniShapeIcon,
  MiniSmartArtIcon,
} from './RibbonPreviewIcons';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowLeftRight,
  Award,
  BarChart3,
  Blocks,
  Bold,
  BookOpen,
  Box,
  Calendar,
  Camera,
  ChevronDown,
  ChevronUp,
  Clipboard,
  Clock,
  Code2,
  Coffee,
  Columns2,
  Command,
  Contrast,
  Copy,
  Cpu,
  Disc,
  Download,
  Eraser,
  Eye,
  EyeOff,
  FileCode2,
  FilePlus2,
  FileSpreadsheet,
  FileText,
  Film,
  FlipHorizontal2,
  FolderOpen,
  Globe,
  GraduationCap,
  Grid,
  Group,
  Hash,
  HelpCircle,
  Highlighter,
  Image as ImageIcon,
  Info,
  Italic,
  Keyboard,
  Layers,
  LayoutGrid,
  LayoutTemplate,
  Link2,
  List,
  ListOrdered,
  Maximize2,
  MessageSquare,
  Mic,
  Monitor,
  MonitorPlay,
  Moon,
  MousePointer2,
  MoveVertical,
  Music,
  Network,
  Newspaper,
  PaintBucket,
  Paintbrush,
  Palette,
  Pen,
  PenTool,
  Pencil,
  Play,
  PlayCircle,
  Plus,
  PlusCircle,
  Pointer,
  Presentation as PresentationIcon,
  Redo2,
  RemoveFormatting,
  RotateCcw,
  RotateCw,
  Ruler,
  Save,
  Scissors,
  Search,
  Shapes,
  ShieldCheck,
  Sigma,
  SlidersHorizontal,
  Smile,
  Sparkles,
  Square,
  Star,
  StickyNote,
  Strikethrough,
  Sun,
  Table2,
  Target,
  Terminal,
  Trash2,
  Type,
  Underline,
  Undo2,
  Ungroup,
  Upload,
  Video,
  Volume2,
  Youtube,
  Zap,
  ZoomIn,
} from 'lucide-react';
import {
  ANIMATION_CATALOG,
  EASING_OPTIONS,
  getAnimationCategory,
  getAnimationPreset,
  QUICK_RIBBON_ANIMATIONS,
  TRIGGER_OPTIONS,
} from '../core/animationEngine';
import {
  CANVA_STICKERS,
  CANVA_STOCK_PHOTOS,
  CanvaSticker,
  FONT_FAMILY_GROUPS,
  SHAPE_CATALOG_ITEMS,
} from '../core/canvaCatalog';
import {
  applyTextCase,
  FONT_COLOR_SWATCHES,
  FONT_SIZE_PRESETS,
  HIGHLIGHT_COLOR_SWATCHES,
  LETTER_SPACING_OPTIONS,
  LINE_SPACING_OPTIONS,
  QUICK_SHAPE_STYLES,
  stepFontSize,
  TextCaseMode,
} from '../core/homeCatalog';
import {
  buildThemeVariants,
  DESIGN_COLOR_SCHEMES,
  DESIGN_EFFECT_STYLES,
  DESIGN_FONT_PAIRS,
  DesignBackgroundStyle,
  DesignColorScheme,
  DesignEffectStyle,
  DesignFontPair,
  getThemeBackgroundStyles,
} from '../core/designEngine';
import {
  ACTION_BUTTONS,
  ActionButtonPreset,
  INSERT_ICONS,
  InsertIconItem,
  SYMBOL_GROUPS,
  WORDART_STYLES,
  WordArtStylePreset,
} from '../core/insertCatalog';
import { SLIDE_LAYOUTS, SmartArtKind } from '../core/layouts';
import { EQUATION_PRESETS, formatLatexToUnicode } from '../core/mathRenderer';
import { DEFAULT_DRAW_PENS, DrawPenPreset } from '../core/drawEngine';
import { ADDIN_CATALOG, AddinId, ShowmasterConfig } from '../core/addinsEngine';
import { mergeSlideshowSettings } from '../core/slideshowEngine';
import {
  buildThemeFromHuashuStyle,
  HUASHU_ART_STYLES,
} from '../core/huashuArtEngine';
import {
  buildThemeFromDrawingStyle,
  PROCEDURAL_DRAWING_STYLES,
} from '../core/proceduralDrawingEngine';
import {
  buildThemeFromExplainerChannel,
  EXPLAINER_CHANNEL_STYLES,
} from '../core/explainerVideoEngine';
import { THEMES } from '../core/templates';
import {
  DECK_MACROS,
  DeckMacroId,
  VISION_SIMULATION_OPTIONS,
  ZOOM_PRESETS,
} from '../core/viewEngine';
import {
  getTransitionPreset,
  normalizeTransitionDirection,
  playTransitionSound,
  QUICK_RIBBON_TRANSITIONS,
  TRANSITION_CATALOG,
  TRANSITION_SOUNDS,
} from '../core/transitionEngine';
import {
  AnimationDirection,
  AnimationEasing,
  AnimationKind,
  AnimationTrigger,
  AspectRatio,
  ChartKind,
  ColorDisplayMode,
  DrawToolMode,
  ElementAnimation,
  Presentation,
  RibbonTab,
  ShapeKind,
  Slide,
  SlideElement,
  SlideLayoutKind,
  SlideshowSettings,
  SlideTransition,
  ThemeSpec,
  TransitionDirection,
  TransitionKind,
  TransitionSound,
  ViewDirectionMode,
  WorkspaceViewMode,
} from '../core/types';
import { AlphaSlidesLogo } from './AlphaSlidesLogo';

interface TopMenuAndRibbonProps {
  presentation: Presentation;
  activeSlide: Slide;
  activeTab: RibbonTab;
  darkMode: boolean;
  canUndo: boolean;
  canRedo: boolean;
  showGrid: boolean;
  showRulers: boolean;
  showCanvaDrawer: boolean;
  showProperties: boolean;
  showAnimationPane: boolean;
  showLayersPane: boolean;
  ribbonCollapsed: boolean;
  hasSelection: boolean;
  selectedElement: SlideElement | null;
  canPaste: boolean;
  formatPainterActive: boolean;
  animationPainterActive: boolean;
  canReorderAnimationEarlier: boolean;
  canReorderAnimationLater: boolean;
  isSaving: boolean;
  lastSavedText: string;
  onChangeTab: (tab: RibbonTab) => void;
  onUpdateTitle: (title: string) => void;
  onToggleDarkMode: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onSaveProject: () => void;
  onNewPresentation: () => void;
  onNewBlankCanvas: () => void;
  onOpenProjectsModal: () => void;
  onOpenTemplatesModal: () => void;
  onOpenExportModal: () => void;
  onOpenRustModal: () => void;
  onOpenAiDrawer: () => void;
  onToggleAiDrawer: () => void;
  onToggleCanvaDrawer: () => void;
  onToggleProperties: () => void;
  onToggleAnimationPane: () => void;
  onToggleLayersPane: () => void;
  onOpenCommandPalette: () => void;
  onOpenDeckAudit: () => void;
  onOpenSmartRemix: () => void;
  onOpenDeckInsights: () => void;
  onOpenStyleSync: () => void;
  onOpenStoryboard: () => void;
  onOpenInfographicStudio: () => void;
  onOpenMindMapStudio: () => void;
  onOpenEquationLibrary: () => void;
  onOpenCourseStudio: () => void;
  onOpenOmniCourseStudio: () => void;
  onOpenGraphicStoryStudio: () => void;
  onOpenStickmanMotionStudio: () => void;
  onOpenStickman3DStudio: () => void;
  onOpenPixar2DStudio: () => void;
  onOpenGhibliStudio: () => void;
  onOpenLegoStudio: () => void;
  onOpenOpusStudio: () => void;
  onOpenJournalistStudio: () => void;
  onOpenYoutubeStylesStudio: () => void;
  onExportHtmlDeck: () => void;
  onToggleRibbon: () => void;
  onToggleGrid: () => void;
  onToggleRulers: () => void;
  onToggleFormatPainter: () => void;
  onToggleAnimationPainter: () => void;
  onOpenFindReplace: () => void;
  onOpenHeaderFooter: () => void;
  onOpenCustomSizeModal: () => void;
  onAddSlide: () => void;
  onAddSlideWithLayout: (layout: SlideLayoutKind) => void;
  onDuplicateSlide: () => void;
  onDeleteSlide: () => void;
  onToggleHideSlide: () => void;
  onAddText: () => void;
  onInsertWordArt: (preset: WordArtStylePreset) => void;
  onInsertSymbol: (symbol: string) => void;
  onInsertDateStamp: () => void;
  onToggleSlideNumberFooter: () => void;
  onAddShape: (kind: ShapeKind) => void;
  onAddChart: (kind: ChartKind) => void;
  onAddTable: (rows?: number, cols?: number) => void;
  onAddEquation: (latex?: string) => void;
  onInsertSmartArt: (kind: SmartArtKind) => void;
  onInsertIcon: (icon: InsertIconItem) => void;
  onInsertSticker: (sticker: CanvaSticker) => void;
  onInsertStockPhotoUrl: (src: string, title: string) => void;
  onInsertPhotoAlbum: (files: FileList) => void;
  onOpenCanvaPhotos?: () => void;
  onInsertSlideScreenshot: () => void;
  onInsertSlideZoom: (targetSlideId: string) => void;
  onInsertSummaryZoom: () => void;
  onAttachHyperlink: (link: { linkUrl?: string; linkSlideId?: string }) => void;
  onInsertActionButton: (preset: ActionButtonPreset) => void;
  showCommentsDrawer: boolean;
  onToggleCommentsDrawer: () => void;
  onUploadImage: (file: File) => void;
  onUploadMedia: (file: File, kind: 'audio' | 'video') => void;
  onInsertMediaUrl: (url: string, kind: 'audio' | 'video', title?: string) => void;
  onCaptureScreenRecording: () => void;
  onRecordMicAudio: () => void;
  isRecordingMedia?: boolean;
  selectedCount: number;
  onCopyElements: () => void;
  onCutElements: () => void;
  onPasteElements: () => void;
  onDuplicateSelected: () => void;
  onUpdateSelectedElements: (patch: Partial<SlideElement> | ((el: SlideElement) => Partial<SlideElement>)) => void;
  onClearSelectedFormatting: () => void;
  onSelectByFilter: (mode: 'all' | 'text' | 'shape' | 'clear') => void;
  onLayerAction: (action: 'front' | 'forward' | 'backward' | 'back') => void;
  onAlignAction: (align: 'left' | 'center' | 'right' | 'top' | 'middle' | 'bottom') => void;
  onDistributeAction: (axis: 'horizontal' | 'vertical') => void;
  onGroupSelected: () => void;
  onUngroupSelected: () => void;
  onChangeAspectRatio: (ratio: AspectRatio, customW?: number, customH?: number) => void;
  onApplyTheme: (theme: ThemeSpec) => void;
  onApplyLayoutToActive: (layout: SlideLayoutKind) => void;
  onApplyDesignColorScheme: (scheme: DesignColorScheme) => void;
  onApplyDesignFontPair: (pair: DesignFontPair) => void;
  onApplyDesignEffectStyle: (effect: DesignEffectStyle) => void;
  onApplyDesignBackgroundStyle: (style: DesignBackgroundStyle, applyAll: boolean) => void;
  onOpenFormatBackground: () => void;
  onUpdateSlideTransition: (patch: Partial<SlideTransition>) => void;
  onPreviewTransition: () => void;
  onApplyTransitionAll: () => void;
  onPreviewAnimations: () => void;
  onSetElementAnimationKind: (kind: AnimationKind) => void;
  onAddElementAnimation: (kind: Exclude<AnimationKind, 'none'>) => void;
  onUpdateElementAnimation: (patch: Partial<ElementAnimation>) => void;
  onReorderSelectedAnimation: (dir: 'earlier' | 'later') => void;
  onStartSlideshow: (
    fromBeginning: boolean,
    presenter: boolean,
    options?: { mode?: 'present' | 'rehearse' | 'record'; customShowId?: string }
  ) => void;
  onUpdateSlideshowSettings: (patch: Partial<SlideshowSettings>) => void;
  onSaveCustomShow: (name: string, slideIds: string[]) => string;
  onDeleteCustomShow: (id: string) => void;
  viewMode: WorkspaceViewMode;
  showGuides: boolean;
  showNotes: boolean;
  zoom: number;
  colorDisplayMode: ColorDisplayMode;
  viewDirection: ViewDirectionMode;
  hasSplitWindow: boolean;
  onChangeViewMode: (mode: WorkspaceViewMode) => void;
  onToggleGuides: () => void;
  onToggleNotes: () => void;
  onChangeZoom: (zoom: number) => void;
  onFitToWindow: () => void;
  onChangeColorDisplayMode: (mode: ColorDisplayMode) => void;
  onChangeViewDirection: (dir: ViewDirectionMode) => void;
  onOpenNewSplitWindow: () => void;
  onArrangeAllWindows: () => void;
  onCascadeWindows: () => void;
  onToggleMoveSplit: () => void;
  onSwitchWindowFocus: (target: 'normal' | 'split' | 'outline' | 'notes') => void;
  onRunMacro: (macroId: DeckMacroId) => void;
  drawInputActive: boolean;
  drawToolMode: DrawToolMode;
  drawPens: DrawPenPreset[];
  activeDrawPenId: string;
  drawRulerOpen: boolean;
  onToggleDrawInput: () => void;
  onSelectDrawTool: (mode: DrawToolMode, penId?: string) => void;
  onAddCustomDrawPen: (pen: Omit<DrawPenPreset, 'id'>) => void;
  onToggleDrawRuler: () => void;
  onConvertInkToShape: () => void;
  onConvertInkToMath: () => void;
  onReplayInk: () => void;
  onClearAllInk: () => void;
  onOpenBrandModal: () => void;
  onOpenHelpModal: (section?: 'guide' | 'shortcuts' | 'about') => void;
  installedAddinIds: AddinId[];
  showmasterConfig: ShowmasterConfig;
  onOpenAddinsLibrary: () => void;
  onLaunchAddin: (id: AddinId) => void;
  onUpdateShowmasterConfig: (patch: Partial<ShowmasterConfig>) => void;
  onShowmasterCreateSlide: (kind: 'intro' | 'intermediate' | 'outro' | 'pack') => void;
  onShowmasterInsertOverlay: (kind: 'lower_third' | 'countdown' | 'stage_cues') => void;
  onImportPptx: (file: File) => void;
  onExportPptx: () => void;
  onOpenJsonFile: (file: File) => void;
  onSaveJsonFile: () => void;
}

const RIBBON_TABS: { id: RibbonTab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'insert', label: 'Insert' },
  { id: 'draw', label: 'Draw' },
  { id: 'design', label: 'Design' },
  { id: 'transitions', label: 'Transitions' },
  { id: 'animations', label: 'Animations' },
  { id: 'slideshow', label: 'Slideshow' },
  { id: 'view', label: 'View' },
  { id: 'addins', label: 'Add-ins' },
  { id: 'help', label: 'Help' },
  { id: 'export', label: 'File & Export' },
  { id: 'ai', label: 'AI Studio' },
];

export const TopMenuAndRibbon: React.FC<TopMenuAndRibbonProps> = (props) => {
  const {
    presentation,
    activeSlide,
    activeTab,
    darkMode,
    canUndo,
    canRedo,
    showGrid,
    showRulers,
    showCanvaDrawer,
    showProperties,
    showAnimationPane,
    ribbonCollapsed,
    hasSelection,
    selectedElement,
    canPaste,
    formatPainterActive,
    animationPainterActive,
    canReorderAnimationEarlier,
    canReorderAnimationLater,
    isSaving,
    lastSavedText,
  } = props;

  const [openMenu, setOpenMenu] = useState<
    | 'layouts'
    | 'home_active_layout'
    | 'home_paste'
    | 'home_case'
    | 'home_char_spacing'
    | 'home_font_color'
    | 'home_highlight'
    | 'home_line_spacing'
    | 'home_shapes'
    | 'home_arrange'
    | 'home_quick_styles'
    | 'home_shape_fill'
    | 'home_shape_stroke'
    | 'home_select'
    | 'insert_new_slide'
    | 'insert_table'
    | 'insert_pictures'
    | 'smartart'
    | 'shapes'
    | 'insert_icons'
    | 'insert_charts'
    | 'insert_zoom'
    | 'insert_link'
    | 'insert_action'
    | 'insert_wordart'
    | 'insert_equation'
    | 'insert_symbol'
    | 'insert_video'
    | 'insert_audio'
    | 'design_themes'
    | 'design_variants'
    | 'design_colors'
    | 'design_huashu'
    | 'design_drawing'
    | 'design_explainer'
    | 'design_fonts'
    | 'design_effects'
    | 'design_bg'
    | 'design_layout'
    | 'design_size'
    | 'trans_gallery'
    | 'trans_options'
    | 'anim_gallery'
    | 'effect_options'
    | 'add_animation'
    | 'ss_custom_show'
    | 'ss_setup'
    | 'ss_record'
    | 'view_direction'
    | 'view_zoom'
    | 'view_switch_win'
    | 'view_macros'
    | 'draw_add_pen'
    | 'draw_help'
    | 'showmaster_config'
    | 'studio_tools'
    | null
  >(null);
  const [applyBgAllFlag, setApplyBgAllFlag] = useState(false);
  const [tableHover, setTableHover] = useState<{ r: number; c: number }>({ r: 4, c: 4 });
  const [linkDraftUrl, setLinkDraftUrl] = useState('https://');
  const [mediaUrlDraft, setMediaUrlDraft] = useState('');
  const [audioUrlDraft, setAudioUrlDraft] = useState('');
  const headerRef = useRef<HTMLElement | null>(null);
  const [customShowName, setCustomShowName] = useState('Executive Highlights');
  const [customShowSlideIds, setCustomShowSlideIds] = useState<string[]>([]);
  const [newPenTool, setNewPenTool] = useState<'pen' | 'pencil' | 'highlighter' | 'fountain' | 'brush'>('pen');
  const [newPenColor, setNewPenColor] = useState('#7C3AED');
  const [newPenWidth, setNewPenWidth] = useState(4);

  useEffect(() => {
    if (!openMenu) return;
    const positionOpenPopovers = () => {
      const root = headerRef.current;
      if (!root) return;
      const pops = root.querySelectorAll<HTMLElement>('div.fixed');
      pops.forEach((pop) => {
        const parent = pop.parentElement;
        if (!parent) return;
        const trigger = parent.querySelector<HTMLElement>('button');
        const anchorRect = (trigger ?? parent).getBoundingClientRect();
        const popRect = pop.getBoundingClientRect();
        const popW = popRect.width || pop.offsetWidth || 240;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const clampedLeft = Math.max(8, Math.min(anchorRect.left, vw - popW - 8));
        const top = Math.min(anchorRect.bottom + 6, Math.max(8, vh - 120));
        const maxH = Math.max(160, vh - top - 16);
        pop.style.position = 'fixed';
        pop.style.right = 'auto';
        pop.style.top = `${Math.round(top)}px`;
        pop.style.left = `${Math.round(clampedLeft)}px`;
        pop.style.marginTop = '0px';
        pop.style.maxHeight = `${Math.round(maxH)}px`;
        if (!pop.style.overflowY) {
          pop.style.overflowY = 'auto';
        }
      });
    };

    positionOpenPopovers();
    const rafId = window.requestAnimationFrame(positionOpenPopovers);

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (target && headerRef.current && !headerRef.current.contains(target)) {
        setOpenMenu(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    const handleScrollOrResize = () => positionOpenPopovers();

    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleScrollOrResize);
    window.addEventListener('scroll', handleScrollOrResize, true);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleScrollOrResize);
      window.removeEventListener('scroll', handleScrollOrResize, true);
    };
  }, [openMenu]);

  const slideshowSettings = mergeSlideshowSettings(presentation.slideshowSettings);
  const customShows = presentation.customShows ?? [];

  const selectedAnim = selectedElement?.animation;
  const activeAnimKind: AnimationKind = selectedAnim?.kind ?? 'none';
  const activeAnimPreset = getAnimationPreset(activeAnimKind);
  const hasActiveAnim = Boolean(selectedElement && selectedAnim && selectedAnim.kind !== 'none');
  const activeTransPreset = getTransitionPreset(activeSlide.transition.kind);
  const selectTransitionKind = (kind: TransitionKind) => {
    const preset = getTransitionPreset(kind);
    props.onUpdateSlideTransition({
      kind,
      direction: normalizeTransitionDirection(kind, activeSlide.transition.direction),
      durationMs: preset.defaultDurationMs,
    });
    setOpenMenu(null);
    if (kind !== 'none') {
      props.onPreviewTransition();
    }
  };

  return (
    <header ref={headerRef} className="bg-white dark:bg-slate-900 select-none shrink-0 relative z-30">
      {/* Row 1: Brand, Document Title & Global Actions */}
      <div className="flex items-center justify-between gap-3 px-4 py-2">
        <div className="flex items-center gap-2 min-w-0 flex-1 overflow-hidden">
          <button
            onClick={props.onOpenBrandModal}
            className="inline-flex items-center rounded-xl px-1.5 py-0.5 hover:bg-[#f2f0f0] dark:hover:bg-slate-800 transition-colors text-left shrink-0"
            title="About Alpha Slides — Developed by Slimani Salim"
          >
            <AlphaSlidesLogo size={28} showWordmark showDeveloperCredit />
          </button>
          <span className="hidden sm:inline text-[#737373]/40 dark:text-slate-700 shrink-0">/</span>
          <input
            type="text"
            value={presentation.title}
            onChange={(e) => props.onUpdateTitle(e.target.value)}
            aria-label="Presentation Title"
            className="text-[13px] font-medium text-[#1f1f1f] dark:text-slate-200 bg-transparent hover:bg-[#f2f0f0] dark:hover:bg-slate-800 focus:bg-[#f2f0f0] dark:focus:bg-slate-800 px-2.5 py-1.5 rounded-full outline-none w-full max-w-[200px] min-w-[60px] truncate transition-colors"
          />
          <span className="hidden 2xl:inline text-[12px] text-[#737373] dark:text-slate-500 whitespace-nowrap shrink-0">
            {isSaving ? 'Saving...' : lastSavedText}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={props.onUndo}
            disabled={!canUndo}
            className="w-8 h-8 inline-flex items-center justify-center rounded-full text-[#444746] dark:text-slate-300 hover:bg-[#f2f0f0] dark:hover:bg-slate-800 disabled:opacity-35 transition-colors"
            title="Undo (Ctrl+Z)"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            onClick={props.onRedo}
            disabled={!canRedo}
            className="w-8 h-8 inline-flex items-center justify-center rounded-full text-[#444746] dark:text-slate-300 hover:bg-[#f2f0f0] dark:hover:bg-slate-800 disabled:opacity-35 transition-colors"
            title="Redo (Ctrl+Y)"
          >
            <Redo2 className="w-4 h-4" />
          </button>
          <button
            onClick={props.onSaveProject}
            className="w-8 h-8 inline-flex items-center justify-center rounded-full text-[#444746] dark:text-slate-300 hover:bg-[#f2f0f0] dark:hover:bg-slate-800 transition-colors"
            title="Save to Local SQLite"
          >
            <Save className="w-4 h-4" />
          </button>
          <button
            onClick={props.onOpenCommandPalette}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 h-9 text-[13px] font-medium rounded-full bg-[#f2f0f0] text-black dark:bg-slate-800 dark:text-slate-200 hover:bg-[#e7e4e4] dark:hover:bg-slate-700 whitespace-nowrap shrink-0 transition-colors"
            title="Command Palette (Ctrl+K / Cmd+K)"
          >
            <Command className="w-3.5 h-3.5 text-[#0b57d0]" />
            <span>Search</span>
            <kbd className="px-1.5 py-0.5 rounded bg-white/80 dark:bg-slate-900 text-[10px] font-mono text-slate-500 border border-slate-200 dark:border-slate-700">
              ⌘K
            </kbd>
          </button>

          {/* Consolidated Studio Pro Tools Dropdown */}
          <div className="relative">
            <button
              onClick={() =>
                setOpenMenu((m) => (m === 'studio_tools' ? null : 'studio_tools'))
              }
              className={`inline-flex items-center gap-1.5 px-3 h-9 text-[13px] font-medium rounded-full whitespace-nowrap shrink-0 transition-colors ${
                openMenu === 'studio_tools'
                  ? 'bg-[#9dd2ff] text-black dark:bg-sky-400 dark:text-slate-950'
                  : 'bg-[#f2f0f0] text-black dark:bg-slate-800 dark:text-slate-200 hover:bg-[#e7e4e4] dark:hover:bg-slate-700'
              }`}
              title="Pro Tools: Remix, Brand Sync, Storyboard, Pacing Insights, Deck Audit, Layers"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#0b57d0]" />
              <span className="hidden md:inline">Pro Tools</span>
              <ChevronDown className="w-3 h-3" />
            </button>

            {openMenu === 'studio_tools' && (
              <div className="absolute right-0 top-10 w-72 max-h-[calc(100vh-80px)] overflow-y-auto overscroll-contain rounded-2xl bg-white dark:bg-slate-900 elevation-float border border-slate-200 dark:border-slate-800 p-1.5 z-50 text-xs space-y-0.5">
                <button
                  onClick={() => {
                    setOpenMenu(null);
                    props.onOpenSmartRemix();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-left text-slate-900 dark:text-slate-100"
                >
                  <LayoutTemplate className="w-4 h-4 text-[#0b57d0] shrink-0" />
                  <div>
                    <div className="font-medium">Smart Layout Remix</div>
                    <div className="text-[10px] text-slate-500">6 live slide recompositions</div>
                  </div>
                </button>
                <button
                  onClick={() => {
                    setOpenMenu(null);
                    props.onOpenStyleSync();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-left text-slate-900 dark:text-slate-100"
                >
                  <Palette className="w-4 h-4 text-[#0b57d0] shrink-0" />
                  <div>
                    <div className="font-medium">Brand Color &amp; Font Sync</div>
                    <div className="text-[10px] text-slate-500">Swap palette &amp; fonts deck-wide</div>
                  </div>
                </button>
                <button
                  onClick={() => {
                    setOpenMenu(null);
                    props.onOpenStoryboard();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-left text-slate-900 dark:text-slate-100"
                >
                  <Film className="w-4 h-4 text-[#0b57d0] shrink-0" />
                  <div>
                    <div className="font-medium">Visual Storyboard &amp; Script</div>
                    <div className="text-[10px] text-slate-500">Notes, timing &amp; Markdown export</div>
                  </div>
                </button>
                <button
                  onClick={() => {
                    setOpenMenu(null);
                    props.onOpenDeckInsights();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-left text-slate-900 dark:text-slate-100"
                >
                  <BarChart3 className="w-4 h-4 text-[#0b57d0] shrink-0" />
                  <div>
                    <div className="font-medium">Pacing Analytics &amp; Snapshots</div>
                    <div className="text-[10px] text-slate-500">Speaking WPM &amp; version history</div>
                  </div>
                </button>
                <button
                  onClick={() => {
                    setOpenMenu(null);
                    props.onOpenInfographicStudio();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-left text-slate-900 dark:text-slate-100"
                >
                  <LayoutGrid className="w-4 h-4 text-[#0b57d0] shrink-0" />
                  <div>
                    <div className="font-medium">Infographic &amp; Diagram Studio</div>
                    <div className="text-[10px] text-slate-500">22 editable diagrams &amp; matrices (EN/AR)</div>
                  </div>
                </button>
                <button
                  onClick={() => {
                    setOpenMenu(null);
                    props.onOpenMindMapStudio();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-left text-slate-900 dark:text-slate-100"
                >
                  <Network className="w-4 h-4 text-[#0b57d0] shrink-0" />
                  <div>
                    <div className="font-medium">Mind Map Studio</div>
                    <div className="text-[10px] text-slate-500">From text/files, templates or scratch</div>
                  </div>
                </button>
                <button
                  onClick={() => {
                    setOpenMenu(null);
                    props.onOpenEquationLibrary();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-left text-slate-900 dark:text-slate-100"
                >
                  <Sigma className="w-4 h-4 text-[#0b57d0] shrink-0" />
                  <div>
                    <div className="font-medium">Equations Library ({EQUATION_PRESETS.length})</div>
                    <div className="text-[10px] text-slate-500">8 scientific fields &amp; custom LaTeX</div>
                  </div>
                </button>
                <button
                  onClick={() => {
                    setOpenMenu(null);
                    props.onOpenCourseStudio();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-left text-slate-900 dark:text-slate-100"
                >
                  <GraduationCap className="w-4 h-4 text-[#0b57d0] shrink-0" />
                  <div>
                    <div className="font-medium">Course &amp; Curriculum Studio</div>
                    <div className="text-[10px] text-slate-500">Build from uploaded/external sources only</div>
                  </div>
                </button>
                <button
                  onClick={() => {
                    setOpenMenu(null);
                    props.onOpenOmniCourseStudio();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-left text-slate-900 dark:text-slate-100"
                >
                  <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
                  <div>
                    <div className="font-medium">OmniCourse Studio (New)</div>
                    <div className="text-[10px] text-slate-500">External sources, AI sources, or scratch</div>
                  </div>
                </button>
                <button
                  onClick={() => {
                    setOpenMenu(null);
                    props.onOpenGraphicStoryStudio();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-left text-slate-900 dark:text-slate-100"
                >
                  <BookOpen className="w-4 h-4 text-[#0b57d0] shrink-0" />
                  <div>
                    <div className="font-medium whitespace-nowrap">Graphic Story Studio</div>
                    <div className="text-[10px] text-slate-500">ستوديو القصص المصورة · files, video, YouTube, AI, scratch</div>
                  </div>
                </button>
                <button
                  onClick={() => {
                    setOpenMenu(null);
                    props.onOpenStickmanMotionStudio();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-left text-slate-900 dark:text-slate-100"
                >
                  <Film className="w-4 h-4 text-rose-600 shrink-0" />
                  <div>
                    <div className="font-medium whitespace-nowrap">Stickman Motion Studio</div>
                    <div className="text-[10px] text-slate-500">ستوديو ستيك مان والموشن غرافيك · shots, chroma &amp; MP4 video</div>
                  </div>
                </button>
                <button
                  onClick={() => {
                    setOpenMenu(null);
                    props.onOpenPixar2DStudio();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-left text-slate-900 dark:text-slate-100"
                >
                  <Palette className="w-4 h-4 text-orange-600 shrink-0" />
                  <div>
                    <div className="font-medium whitespace-nowrap">Pixar 2D Studio (ستوديو بيكسار 2D)</div>
                    <div className="text-[10px] text-slate-500">ستوديو بيكسار 2D الكامل · بدون 3D · شخصيات وخلفيات غواش وفيديو</div>
                  </div>
                </button>
                <button
                  onClick={() => {
                    setOpenMenu(null);
                    props.onOpenGhibliStudio();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-left text-slate-900 dark:text-slate-100"
                >
                  <Paintbrush className="w-4 h-4 text-emerald-600 shrink-0" />
                  <div>
                    <div className="font-medium whitespace-nowrap">Studio Ghibli 2D (ستوديو جيبلي)</div>
                    <div className="text-[10px] text-slate-500">ستوديو جيبلي الكامل · أنمي مرسوم يدوياً وخلفيات مائية</div>
                  </div>
                </button>
                <button
                  onClick={() => {
                    setOpenMenu(null);
                    props.onOpenOpusStudio();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-left text-slate-900 dark:text-slate-100"
                >
                  <Cpu className="w-4 h-4 text-[#D97757] shrink-0" />
                  <div>
                    <div className="font-medium whitespace-nowrap">Claude Opus Studio (ستوديو كلود أوبوس)</div>
                    <div className="text-[10px] text-slate-500">فيديوهات موشن غرافيك بأسلوب Claude Opus · كود، معماريات ومعادلات</div>
                  </div>
                </button>
                <button
                  onClick={() => {
                    setOpenMenu(null);
                    props.onOpenStickman3DStudio();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-left text-slate-900 dark:text-slate-100"
                >
                  <Box className="w-4 h-4 text-violet-600 shrink-0" />
                  <div>
                    <div className="font-medium whitespace-nowrap">Stickman 3D Studio (ستيك مان 3D)</div>
                    <div className="text-[10px] text-slate-500">ستيك مان ثلاثي الأبعاد لامع بمفاصل معدنية وهالات ومؤثرات</div>
                  </div>
                </button>
                <button
                  onClick={() => {
                    setOpenMenu(null);
                    props.onOpenLegoStudio();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-left text-slate-900 dark:text-slate-100"
                >
                  <Blocks className="w-4 h-4 text-rose-600 shrink-0" />
                  <div>
                    <div className="font-medium whitespace-nowrap">LEGO Studio (ستوديو ليغو)</div>
                    <div className="text-[10px] text-slate-500">عالم مكعبات ABS لامع وشخصيات ميني فيغر وفيزياء مكعبات</div>
                  </div>
                </button>
                <button
                  onClick={() => {
                    setOpenMenu(null);
                    props.onOpenJournalistStudio();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-left text-slate-900 dark:text-slate-100"
                >
                  <Newspaper className="w-4 h-4 text-red-600 shrink-0" />
                  <div>
                    <div className="font-medium whitespace-nowrap">Journalist News Studio (ستوديو الصحفي)</div>
                    <div className="text-[10px] text-slate-500">نشرة أخبار · مراسل ميداني · حوار صحفي · مؤتمر صحفي · خبر عاجل</div>
                  </div>
                </button>
                <button
                  onClick={() => {
                    setOpenMenu(null);
                    props.onOpenYoutubeStylesStudio();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-left text-slate-900 dark:text-slate-100"
                >
                  <Youtube className="w-4 h-4 text-sky-600 shrink-0" />
                  <div>
                    <div className="font-medium whitespace-nowrap">YouTube 5 Styles Studio (ستوديو ستايلات يوتيوب)</div>
                    <div className="text-[10px] text-slate-500">موشن كولاج · دودل · كوميكس متحركة · تايبوجرافي حركي · افتتاحية 3D</div>
                  </div>
                </button>
                <button
                  onClick={() => {
                    setOpenMenu(null);
                    props.onOpenDeckAudit();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-left text-slate-900 dark:text-slate-100"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <div>
                    <div className="font-medium">Deck Health Inspector</div>
                    <div className="text-[10px] text-slate-500">Contrast, RTL &amp; auto-fix audit</div>
                  </div>
                </button>
                <button
                  onClick={() => {
                    setOpenMenu(null);
                    props.onExportHtmlDeck();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-left text-slate-900 dark:text-slate-100"
                >
                  <Globe className="w-4 h-4 text-[#0b57d0] shrink-0" />
                  <div>
                    <div className="font-medium">Export Interactive Web Deck</div>
                    <div className="text-[10px] text-slate-500">Single-file offline HTML5 deck</div>
                  </div>
                </button>
                <div className="h-px bg-slate-100 dark:bg-slate-800 my-1" />
                <div className="px-3 py-1.5 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-medium text-slate-600 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5" />
                      Vision Simulator
                    </span>
                    {props.colorDisplayMode !== 'color' && (
                      <button
                        onClick={() => props.onChangeColorDisplayMode('color')}
                        className="text-[10px] text-[#0b57d0] hover:underline"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    {VISION_SIMULATION_OPTIONS.slice(0, 4).map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => props.onChangeColorDisplayMode(opt.id)}
                        className={`px-2 py-1 rounded-lg text-[10px] font-medium text-left truncate transition-colors ${
                          props.colorDisplayMode === opt.id
                            ? 'bg-[#e8f0fe] text-[#0b57d0] dark:bg-sky-900/60 dark:text-sky-300'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                        }`}
                        title={opt.description}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="h-px bg-slate-100 dark:bg-slate-800 my-1" />
                <button
                  onClick={() => {
                    setOpenMenu(null);
                    props.onToggleLayersPane();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-left text-slate-900 dark:text-slate-100"
                >
                  <span className="inline-flex items-center gap-2">
                    <Layers className="w-4 h-4 text-slate-500" />
                    <span className="font-medium">Layers Stack Pane</span>
                  </span>
                  {props.showLayersPane && (
                    <span className="text-[10px] font-semibold text-[#0b57d0]">Open</span>
                  )}
                </button>
                <button
                  onClick={() => {
                    setOpenMenu(null);
                    props.onOpenRustModal();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-left text-slate-700 dark:text-slate-300"
                >
                  <Code2 className="w-4 h-4 text-[#0b57d0]" />
                  <span className="font-medium">Rust Core Architecture</span>
                </button>
              </div>
            )}
          </div>

          <button
            onClick={props.onToggleCanvaDrawer}
            className={`hidden xl:inline-flex items-center gap-1.5 px-3.5 h-9 text-[13px] font-medium rounded-full whitespace-nowrap shrink-0 transition-colors ${
              showCanvaDrawer
                ? 'bg-[#9dd2ff] text-black dark:bg-sky-400 dark:text-slate-950'
                : 'bg-[#f2f0f0] text-black dark:bg-slate-800 dark:text-slate-200 hover:bg-[#e7e4e4] dark:hover:bg-slate-700'
            }`}
            title="Show/Hide Canva Design Studio"
          >
            <Layers className="w-3.5 h-3.5" /> Design Studio
          </button>
          <button
            onClick={props.onToggleProperties}
            className={`hidden lg:inline-flex items-center gap-1.5 px-3.5 h-9 text-[13px] font-medium rounded-full whitespace-nowrap shrink-0 transition-colors ${
              showProperties
                ? 'bg-[#9dd2ff] text-black dark:bg-sky-400 dark:text-slate-950'
                : 'bg-[#f2f0f0] text-black dark:bg-slate-800 dark:text-slate-200 hover:bg-[#e7e4e4] dark:hover:bg-slate-700'
            }`}
            title="Show/Hide Properties Inspector"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" /> Properties
          </button>
          <button
            onClick={() => props.onOpenHelpModal('guide')}
            className="w-9 h-9 inline-flex items-center justify-center rounded-full text-[#444746] dark:text-slate-300 hover:bg-[#f2f0f0] dark:hover:bg-slate-800 transition-colors shrink-0"
            title="Help & About (developed by slimani salim)"
            aria-label="Open Help Center"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
          <button
            onClick={props.onToggleDarkMode}
            className="w-9 h-9 inline-flex items-center justify-center rounded-full text-[#444746] dark:text-slate-300 hover:bg-[#f2f0f0] dark:hover:bg-slate-800 transition-colors shrink-0"
            title="Toggle Light / Dark Mode"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => props.onStartSlideshow(false, false)}
            className="inline-flex items-center gap-1.5 px-4 h-9 text-[14px] font-medium rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black dark:bg-sky-400 dark:text-slate-950 transition-colors whitespace-nowrap shrink-0"
          >
            <Play className="w-3.5 h-3.5 fill-current" /> Present
          </button>
        </div>
      </div>

      {/* Row 2: Dedicated Ribbon Navigation Tabs + Collapse Control */}
      <div className="flex items-center justify-between gap-2 px-4 py-1.5 bg-white dark:bg-slate-900">
        <nav className="flex items-center gap-1 overflow-x-auto min-w-0 flex-1">
          {RIBBON_TABS.flatMap((t) =>
            t.id === 'addins' && props.installedAddinIds.includes('showmaster_pro')
              ? [t, { id: 'showmaster' as RibbonTab, label: 'Slidemaster' }]
              : [t]
          ).map((t) => {
            const isShowmaster = t.id === 'showmaster';
            const isActive = activeTab === t.id && !ribbonCollapsed;
            return (
              <button
                key={t.id}
                onClick={() => {
                  setOpenMenu(null);
                  props.onChangeTab(t.id);
                  if (ribbonCollapsed) props.onToggleRibbon();
                  if (t.id === 'ai') props.onOpenAiDrawer();
                }}
                className={`px-3.5 h-8 text-[13px] rounded-full transition-colors whitespace-nowrap shrink-0 ${
                  isShowmaster
                    ? isActive
                      ? 'bg-[#D83B01]/12 text-[#D83B01] font-semibold border-b-2 border-[#D83B01]'
                      : 'text-[#D83B01] font-medium hover:bg-[#D83B01]/10'
                    : isActive
                      ? 'bg-[#f2f0f0] text-black font-medium dark:bg-slate-800 dark:text-white'
                      : 'text-[#444746] dark:text-slate-300 hover:text-black dark:hover:text-white hover:bg-[#f2f0f0]/60 dark:hover:bg-slate-800/70'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </nav>

        <button
          onClick={props.onToggleRibbon}
          className="inline-flex items-center gap-1 px-3 h-8 rounded-full text-[12px] font-medium text-[#737373] dark:text-slate-400 hover:text-black dark:hover:text-white hover:bg-[#f2f0f0] dark:hover:bg-slate-800 shrink-0 whitespace-nowrap transition-colors"
          title={ribbonCollapsed ? 'Expand Ribbon Toolbar' : 'Collapse Ribbon Toolbar'}
        >
          {ribbonCollapsed ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
          <span className="hidden md:inline">{ribbonCollapsed ? 'Show Ribbon' : 'Hide Ribbon'}</span>
        </button>
      </div>

      {/* Contextual Ribbon Bar */}
      {!ribbonCollapsed && (
      <div className="px-4 py-2 flex items-center gap-2 overflow-x-auto bg-[#faf9f9] dark:bg-slate-900/90 text-xs">
        {activeTab === 'home' && (() => {
          const textSel = selectedElement?.type === 'text' ? selectedElement : null;
          const shapeSel = selectedElement?.type === 'shape' ? selectedElement : null;
          const hasTextSelection = Boolean(textSel);
          const currentFontSize = textSel ? textSel.fontSize : shapeSel?.labelSize ?? 20;
          const currentFontFamily = textSel?.fontFamily ?? presentation.theme.bodyFont;

          return (
            <>
              {/* Clipboard Group */}
              <div className="relative">
                <button
                  onClick={() => setOpenMenu(openMenu === 'home_paste' ? null : 'home_paste')}
                  className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card whitespace-nowrap shrink-0 font-medium transition-colors"
                  title="Paste or Duplicate Selection"
                >
                  <Clipboard className="w-3.5 h-3.5 text-amber-600" />
                  <span>Paste</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
                {openMenu === 'home_paste' && (
                  <div className="fixed mt-1.5 w-48 rounded-[20px] bg-white dark:bg-slate-900 elevation-pill p-1.5 z-50 space-y-1">
                    <button
                      disabled={!canPaste}
                      onClick={() => {
                        props.onPasteElements();
                        setOpenMenu(null);
                      }}
                      className="w-full text-left px-3 py-1.5 rounded-full hover:bg-[#f2f0f0] dark:hover:bg-slate-800 disabled:opacity-40 text-[11px] font-medium"
                    >
                      Paste (Ctrl+V)
                    </button>
                    <button
                      disabled={!hasSelection}
                      onClick={() => {
                        props.onDuplicateSelected();
                        setOpenMenu(null);
                      }}
                      className="w-full text-left px-3 py-1.5 rounded-full hover:bg-[#f2f0f0] dark:hover:bg-slate-800 disabled:opacity-40 text-[11px] font-medium"
                    >
                      Duplicate Selected (Ctrl+D)
                    </button>
                  </div>
                )}
              </div>

              <button
                onClick={props.onCutElements}
                disabled={!hasSelection}
                className="w-8 h-8 inline-flex items-center justify-center rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card disabled:opacity-35 shrink-0"
                title="Cut (Ctrl+X)"
              >
                <Scissors className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={props.onCopyElements}
                disabled={!hasSelection}
                className="w-8 h-8 inline-flex items-center justify-center rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card disabled:opacity-35 shrink-0"
                title="Copy (Ctrl+C)"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={props.onToggleFormatPainter}
                disabled={!hasSelection && !formatPainterActive}
                className={`w-8 h-8 inline-flex items-center justify-center rounded-full transition-colors shrink-0 ${
                  formatPainterActive
                    ? 'bg-[#9dd2ff] text-black'
                    : 'bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card'
                } disabled:opacity-35`}
                title={formatPainterActive ? 'Format Painter Active' : 'Format Painter'}
              >
                <Paintbrush className="w-3.5 h-3.5" />
              </button>

              <Divider />

              {/* Slides Group */}
              <div className="relative">
                <button
                  onClick={() => setOpenMenu(openMenu === 'layouts' ? null : 'layouts')}
                  className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card whitespace-nowrap shrink-0 font-medium transition-colors"
                  title="Insert New Slide"
                >
                  <FilePlus2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>New Slide</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
                {openMenu === 'layouts' && (
                  <div className="fixed mt-1.5 w-64 max-h-80 overflow-y-auto rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-2 z-50 space-y-0.5">
                    <button
                      onClick={() => {
                        props.onAddSlideWithLayout('blank');
                        setOpenMenu(null);
                      }}
                      className="w-full text-left px-3 py-1.5 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-800 dark:text-emerald-300 font-semibold text-[11px] mb-1 inline-flex items-center gap-1.5"
                    >
                      <FilePlus2 className="w-3.5 h-3.5 shrink-0" />
                      <span>New Blank Slide</span>
                    </button>
                    <button
                      onClick={() => {
                        props.onDuplicateSlide();
                        setOpenMenu(null);
                      }}
                      className="w-full text-left px-3 py-1.5 rounded-full bg-[#9dd2ff]/50 hover:bg-[#9dd2ff] text-black font-medium text-[11px] mb-1"
                    >
                      Duplicate Current Slide
                    </button>
                    <div className="px-2.5 py-1 text-[10px] font-semibold uppercase text-[#737373]">
                      Add Slide with Layout
                    </div>
                    {SLIDE_LAYOUTS.map((l) => (
                      <button
                        key={l.id}
                        onClick={() => {
                          props.onAddSlideWithLayout(l.id);
                          setOpenMenu(null);
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded-[12px] hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        <div className="font-medium text-slate-800 dark:text-slate-100 text-[11px]">{l.label}</div>
                        <div className="text-[10px] text-slate-500 truncate">{l.description}</div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={() => props.onAddSlideWithLayout('blank')}
                className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 elevation-card whitespace-nowrap shrink-0 font-medium transition-colors"
                title="Add a new blank slide (New Diapo)"
              >
                <FilePlus2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Blank Slide</span>
              </button>

              <button
                onClick={props.onNewBlankCanvas}
                className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 elevation-card whitespace-nowrap shrink-0 font-medium transition-colors"
                title="Start a new blank canvas"
              >
                <Square className="w-3.5 h-3.5 text-indigo-600" />
                <span>New Canvas</span>
              </button>

              <div className="relative">
                <button
                  onClick={() => setOpenMenu(openMenu === 'home_active_layout' ? null : 'home_active_layout')}
                  className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card whitespace-nowrap shrink-0 font-medium transition-colors"
                  title="Change Current Slide Layout"
                >
                  <LayoutGrid className="w-3.5 h-3.5 text-[#0b57d0]" />
                  <span>Layout</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
                {openMenu === 'home_active_layout' && (
                  <div className="fixed mt-1.5 w-60 max-h-80 overflow-y-auto rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-2 z-50 space-y-0.5">
                    <div className="px-2.5 py-1 text-[10px] font-semibold uppercase text-[#737373]">
                      Apply Layout to Active Slide
                    </div>
                    {SLIDE_LAYOUTS.map((l) => (
                      <button
                        key={l.id}
                        onClick={() => {
                          props.onApplyLayoutToActive(l.id);
                          setOpenMenu(null);
                        }}
                        className={`w-full text-left px-2.5 py-1.5 rounded-[12px] text-[11px] font-medium ${
                          activeSlide.layout === l.id
                            ? 'bg-[#9dd2ff] text-black'
                            : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={() => props.onApplyLayoutToActive(activeSlide.layout ?? 'title_content')}
                className="w-8 h-8 inline-flex items-center justify-center rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card shrink-0"
                title="Reset Slide Layout"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={props.onToggleHideSlide}
                className={`w-8 h-8 inline-flex items-center justify-center rounded-full transition-colors shrink-0 ${
                  activeSlide.hidden
                    ? 'bg-amber-200 text-amber-900'
                    : 'bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card'
                }`}
                title={activeSlide.hidden ? 'Unhide Slide' : 'Hide Slide'}
              >
                <EyeOff className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={props.onDeleteSlide}
                disabled={presentation.slides.length <= 1}
                className="w-8 h-8 inline-flex items-center justify-center rounded-full bg-white dark:bg-slate-800 hover:bg-rose-50 text-rose-600 elevation-card disabled:opacity-35 shrink-0"
                title="Delete Current Slide"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>

              <Divider />

              {/* Font Group */}
              <select
                disabled={!hasTextSelection}
                value={currentFontFamily}
                onChange={(e) => props.onUpdateSelectedElements({ fontFamily: e.target.value })}
                aria-label="Font Family"
                className="h-8 px-2.5 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-100 elevation-card text-[11px] font-medium outline-none disabled:opacity-45 max-w-[132px] shrink-0"
                title="Font Family"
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

              <select
                disabled={!hasTextSelection && !shapeSel}
                value={currentFontSize}
                onChange={(e) => {
                  const sz = Number(e.target.value);
                  props.onUpdateSelectedElements((el) =>
                    el.type === 'text' ? { fontSize: sz } : el.type === 'shape' ? { labelSize: sz } : {}
                  );
                }}
                aria-label="Font Size"
                className="h-8 px-2 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-100 elevation-card text-[11px] font-mono outline-none disabled:opacity-45 shrink-0"
                title="Font Size"
              >
                {!FONT_SIZE_PRESETS.includes(currentFontSize) && (
                  <option value={currentFontSize}>{currentFontSize}</option>
                )}
                {FONT_SIZE_PRESETS.map((sz) => (
                  <option key={sz} value={sz}>
                    {sz}
                  </option>
                ))}
              </select>

              <button
                disabled={!hasTextSelection && !shapeSel}
                onClick={() =>
                  props.onUpdateSelectedElements((el) =>
                    el.type === 'text'
                      ? { fontSize: stepFontSize(el.fontSize, 'up') }
                      : el.type === 'shape'
                        ? { labelSize: stepFontSize(el.labelSize ?? 14, 'up') }
                        : {}
                  )
                }
                className="px-2 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] elevation-card text-[11px] font-semibold disabled:opacity-40 shrink-0"
                title="Increase Font Size"
              >
                A^
              </button>
              <button
                disabled={!hasTextSelection && !shapeSel}
                onClick={() =>
                  props.onUpdateSelectedElements((el) =>
                    el.type === 'text'
                      ? { fontSize: stepFontSize(el.fontSize, 'down') }
                      : el.type === 'shape'
                        ? { labelSize: stepFontSize(el.labelSize ?? 14, 'down') }
                        : {}
                  )
                }
                className="px-2 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] elevation-card text-[11px] font-semibold disabled:opacity-40 shrink-0"
                title="Decrease Font Size"
              >
                Av
              </button>

              <div className="flex items-center gap-0.5 p-0.5 rounded-full bg-white dark:bg-slate-800 elevation-card shrink-0">
                <button
                  disabled={!hasTextSelection}
                  onClick={() =>
                    props.onUpdateSelectedElements((el) =>
                      el.type === 'text' ? { fontWeight: el.fontWeight === '700' ? '400' : '700' } : {}
                    )
                  }
                  className={`w-7 h-7 rounded-full inline-flex items-center justify-center disabled:opacity-40 ${
                    textSel?.fontWeight === '700' ? 'bg-[#9dd2ff] text-black' : 'hover:bg-[#f2f0f0] dark:hover:bg-slate-700'
                  }`}
                  title="Bold"
                >
                  <Bold className="w-3.5 h-3.5" />
                </button>
                <button
                  disabled={!hasTextSelection}
                  onClick={() =>
                    props.onUpdateSelectedElements((el) =>
                      el.type === 'text' ? { italic: !el.italic } : {}
                    )
                  }
                  className={`w-7 h-7 rounded-full inline-flex items-center justify-center disabled:opacity-40 ${
                    textSel?.italic ? 'bg-[#9dd2ff] text-black' : 'hover:bg-[#f2f0f0] dark:hover:bg-slate-700'
                  }`}
                  title="Italic"
                >
                  <Italic className="w-3.5 h-3.5" />
                </button>
                <button
                  disabled={!hasTextSelection}
                  onClick={() =>
                    props.onUpdateSelectedElements((el) =>
                      el.type === 'text' ? { underline: !el.underline } : {}
                    )
                  }
                  className={`w-7 h-7 rounded-full inline-flex items-center justify-center disabled:opacity-40 ${
                    textSel?.underline ? 'bg-[#9dd2ff] text-black' : 'hover:bg-[#f2f0f0] dark:hover:bg-slate-700'
                  }`}
                  title="Underline"
                >
                  <Underline className="w-3.5 h-3.5" />
                </button>
                <button
                  disabled={!hasTextSelection}
                  onClick={() =>
                    props.onUpdateSelectedElements((el) =>
                      el.type === 'text' ? { strikethrough: !el.strikethrough } : {}
                    )
                  }
                  className={`w-7 h-7 rounded-full inline-flex items-center justify-center disabled:opacity-40 ${
                    textSel?.strikethrough ? 'bg-[#9dd2ff] text-black' : 'hover:bg-[#f2f0f0] dark:hover:bg-slate-700'
                  }`}
                  title="Strikethrough"
                >
                  <Strikethrough className="w-3.5 h-3.5" />
                </button>
                <button
                  disabled={!hasSelection}
                  onClick={() =>
                    props.onUpdateSelectedElements((el) => ({ shadow: !el.shadow }))
                  }
                  className={`w-7 h-7 rounded-full text-[11px] font-bold inline-flex items-center justify-center disabled:opacity-40 ${
                    selectedElement?.shadow ? 'bg-[#9dd2ff] text-black' : 'hover:bg-[#f2f0f0] dark:hover:bg-slate-700'
                  }`}
                  title="Text / Element Shadow"
                >
                  S
                </button>
              </div>

              {/* Character Spacing & Case */}
              <div className="relative">
                <button
                  disabled={!hasTextSelection}
                  onClick={() => setOpenMenu(openMenu === 'home_char_spacing' ? null : 'home_char_spacing')}
                  className="inline-flex items-center gap-0.5 px-2 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] elevation-card text-[11px] font-semibold disabled:opacity-40 shrink-0"
                  title="Character Spacing"
                >
                  <span>AV</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
                {openMenu === 'home_char_spacing' && (
                  <div className="fixed mt-1.5 w-44 rounded-[20px] bg-white dark:bg-slate-900 elevation-pill p-1.5 z-50 space-y-1">
                    {LETTER_SPACING_OPTIONS.map((opt) => (
                      <button
                        key={opt.label}
                        onClick={() => {
                          props.onUpdateSelectedElements({ letterSpacing: opt.value });
                          setOpenMenu(null);
                        }}
                        className="w-full text-left px-3 py-1.5 rounded-full hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-[11px] font-medium"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="relative">
                <button
                  disabled={!hasTextSelection}
                  onClick={() => setOpenMenu(openMenu === 'home_case' ? null : 'home_case')}
                  className="inline-flex items-center gap-0.5 px-2 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] elevation-card text-[11px] font-semibold disabled:opacity-40 shrink-0"
                  title="Change Case"
                >
                  <span>Aa</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
                {openMenu === 'home_case' && (
                  <div className="fixed mt-1.5 w-44 rounded-[20px] bg-white dark:bg-slate-900 elevation-pill p-1.5 z-50 space-y-1">
                    {(
                      [
                        ['sentence', 'Sentence case'],
                        ['lower', 'lowercase'],
                        ['upper', 'UPPERCASE'],
                        ['title', 'Capitalize Each Word'],
                      ] as [TextCaseMode, string][]
                    ).map(([mode, lbl]) => (
                      <button
                        key={mode}
                        onClick={() => {
                          props.onUpdateSelectedElements((el) =>
                            el.type === 'text'
                              ? { text: applyTextCase(el.text, mode), uppercase: mode === 'upper' }
                              : {}
                          );
                          setOpenMenu(null);
                        }}
                        className="w-full text-left px-3 py-1.5 rounded-full hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-[11px] font-medium"
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Font Color & Highlight */}
              <div className="relative">
                <button
                  disabled={!hasTextSelection && !shapeSel}
                  onClick={() => setOpenMenu(openMenu === 'home_font_color' ? null : 'home_font_color')}
                  className="inline-flex items-center gap-1 px-2 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] elevation-card text-[11px] font-bold disabled:opacity-40 shrink-0"
                  title="Font Color"
                >
                  <span
                    className="px-1 border-b-2 leading-tight"
                    style={{ borderColor: textSel?.color ?? shapeSel?.labelColor ?? presentation.theme.primaryText }}
                  >
                    A
                  </span>
                  <ChevronDown className="w-3 h-3" />
                </button>
                {openMenu === 'home_font_color' && (
                  <div className="fixed mt-1.5 w-48 rounded-[20px] bg-white dark:bg-slate-900 elevation-pill p-2.5 z-50 space-y-2">
                    <div className="text-[10px] font-semibold uppercase text-[#737373]">Font Color</div>
                    <div className="grid grid-cols-6 gap-1.5">
                      {FONT_COLOR_SWATCHES.map((c) => (
                        <button
                          key={c}
                          onClick={() => {
                            props.onUpdateSelectedElements((el) =>
                              el.type === 'text' ? { color: c } : el.type === 'shape' ? { labelColor: c } : {}
                            );
                            setOpenMenu(null);
                          }}
                          className="w-6 h-6 rounded-full ring-1 ring-black/15"
                          style={{ backgroundColor: c }}
                          title={c}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="relative">
                <button
                  disabled={!hasTextSelection}
                  onClick={() => setOpenMenu(openMenu === 'home_highlight' ? null : 'home_highlight')}
                  className="inline-flex items-center gap-1 px-2 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] elevation-card disabled:opacity-40 shrink-0"
                  title="Text Highlight Color"
                >
                  <Highlighter className="w-3.5 h-3.5 text-amber-500" />
                  <ChevronDown className="w-3 h-3" />
                </button>
                {openMenu === 'home_highlight' && (
                  <div className="fixed mt-1.5 w-48 rounded-[20px] bg-white dark:bg-slate-900 elevation-pill p-2.5 z-50 space-y-2">
                    <div className="text-[10px] font-semibold uppercase text-[#737373]">Text Highlight</div>
                    <div className="grid grid-cols-5 gap-1.5">
                      {HIGHLIGHT_COLOR_SWATCHES.map((c) => (
                        <button
                          key={c}
                          onClick={() => {
                            props.onUpdateSelectedElements({ backgroundColor: c });
                            setOpenMenu(null);
                          }}
                          className="w-7 h-6 rounded-[6px] ring-1 ring-black/15 text-[9px] font-bold flex items-center justify-center"
                          style={{ backgroundColor: c === 'transparent' ? '#ffffff' : c }}
                          title={c === 'transparent' ? 'No Highlight' : c}
                        >
                          {c === 'transparent' ? '✕' : ''}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <button
                disabled={!hasSelection}
                onClick={props.onClearSelectedFormatting}
                className="w-8 h-8 inline-flex items-center justify-center rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] elevation-card disabled:opacity-40 shrink-0"
                title="Clear All Formatting"
              >
                <RemoveFormatting className="w-3.5 h-3.5" />
              </button>

              <Divider />

              {/* Paragraph Group */}
              <div className="flex items-center gap-0.5 p-0.5 rounded-full bg-white dark:bg-slate-800 elevation-card shrink-0">
                <button
                  disabled={!hasTextSelection}
                  onClick={() =>
                    props.onUpdateSelectedElements((el) =>
                      el.type === 'text'
                        ? { listStyle: el.listStyle === 'bullet' ? 'none' : 'bullet' }
                        : {}
                    )
                  }
                  className={`w-7 h-7 rounded-full inline-flex items-center justify-center disabled:opacity-40 ${
                    textSel?.listStyle === 'bullet' ? 'bg-[#9dd2ff] text-black' : 'hover:bg-[#f2f0f0] dark:hover:bg-slate-700'
                  }`}
                  title="Bullets"
                >
                  <List className="w-3.5 h-3.5" />
                </button>
                <button
                  disabled={!hasTextSelection}
                  onClick={() =>
                    props.onUpdateSelectedElements((el) =>
                      el.type === 'text'
                        ? { listStyle: el.listStyle === 'number' ? 'none' : 'number' }
                        : {}
                    )
                  }
                  className={`w-7 h-7 rounded-full inline-flex items-center justify-center disabled:opacity-40 ${
                    textSel?.listStyle === 'number' ? 'bg-[#9dd2ff] text-black' : 'hover:bg-[#f2f0f0] dark:hover:bg-slate-700'
                  }`}
                  title="Numbering"
                >
                  <ListOrdered className="w-3.5 h-3.5" />
                </button>
                <button
                  disabled={!hasTextSelection}
                  onClick={() => props.onUpdateSelectedElements({ align: 'left' })}
                  className={`w-7 h-7 rounded-full inline-flex items-center justify-center disabled:opacity-40 ${
                    textSel?.align === 'left' ? 'bg-[#9dd2ff] text-black' : 'hover:bg-[#f2f0f0] dark:hover:bg-slate-700'
                  }`}
                  title="Align Left"
                >
                  <AlignLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  disabled={!hasTextSelection}
                  onClick={() => props.onUpdateSelectedElements({ align: 'center' })}
                  className={`w-7 h-7 rounded-full inline-flex items-center justify-center disabled:opacity-40 ${
                    textSel?.align === 'center' ? 'bg-[#9dd2ff] text-black' : 'hover:bg-[#f2f0f0] dark:hover:bg-slate-700'
                  }`}
                  title="Align Center"
                >
                  <AlignCenter className="w-3.5 h-3.5" />
                </button>
                <button
                  disabled={!hasTextSelection}
                  onClick={() => props.onUpdateSelectedElements({ align: 'right' })}
                  className={`w-7 h-7 rounded-full inline-flex items-center justify-center disabled:opacity-40 ${
                    textSel?.align === 'right' ? 'bg-[#9dd2ff] text-black' : 'hover:bg-[#f2f0f0] dark:hover:bg-slate-700'
                  }`}
                  title="Align Right"
                >
                  <AlignRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="relative">
                <button
                  disabled={!hasTextSelection}
                  onClick={() => setOpenMenu(openMenu === 'home_line_spacing' ? null : 'home_line_spacing')}
                  className="inline-flex items-center gap-0.5 px-2 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] elevation-card disabled:opacity-40 shrink-0"
                  title="Line Spacing"
                >
                  <MoveVertical className="w-3.5 h-3.5" />
                  <ChevronDown className="w-3 h-3" />
                </button>
                {openMenu === 'home_line_spacing' && (
                  <div className="fixed mt-1.5 w-40 rounded-[20px] bg-white dark:bg-slate-900 elevation-pill p-1.5 z-50 space-y-1">
                    {LINE_SPACING_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => {
                          props.onUpdateSelectedElements({ lineHeight: opt.value });
                          setOpenMenu(null);
                        }}
                        className={`w-full text-left px-3 py-1.5 rounded-full text-[11px] font-medium ${
                          textSel?.lineHeight === opt.value
                            ? 'bg-[#9dd2ff] text-black'
                            : 'hover:bg-[#f2f0f0] dark:hover:bg-slate-800'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                disabled={!hasTextSelection}
                onClick={() =>
                  props.onUpdateSelectedElements((el) => {
                    if (el.type !== 'text') return {};
                    const nextDir = el.textDirection === 'rtl' ? 'ltr' : 'rtl';
                    return {
                      textDirection: nextDir,
                      align: nextDir === 'rtl' ? 'right' : 'left',
                    };
                  })
                }
                className={`inline-flex items-center gap-1 px-2.5 h-8 rounded-full text-[11px] font-medium disabled:opacity-40 shrink-0 ${
                  textSel?.textDirection === 'rtl'
                    ? 'bg-[#9dd2ff] text-black'
                    : 'bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] elevation-card'
                }`}
                title="Toggle LTR / RTL Text Direction"
              >
                <ArrowLeftRight className="w-3.5 h-3.5" />
                <span>{textSel?.textDirection === 'rtl' ? 'RTL' : 'LTR'}</span>
              </button>

              <Divider />

              {/* Drawing & Quick Elements Group */}
              <RibbonBtn icon={<Type className="w-3.5 h-3.5" />} label="Text Box" onClick={props.onAddText} />

              <div className="relative">
                <button
                  onClick={() => setOpenMenu(openMenu === 'home_shapes' ? null : 'home_shapes')}
                  className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] elevation-card whitespace-nowrap shrink-0 font-medium"
                  title="Insert Shapes"
                >
                  <Shapes className="w-3.5 h-3.5 text-[#0b57d0]" />
                  <span>Shapes</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
                {openMenu === 'home_shapes' && (
                  <div className="fixed mt-1.5 w-80 max-h-80 overflow-y-auto rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-2.5 z-50 grid grid-cols-2 gap-1 border border-slate-200/80 dark:border-slate-700/80">
                    {SHAPE_CATALOG_ITEMS.map((item) => (
                      <button
                        key={item.kind}
                        onClick={() => {
                          props.onAddShape(item.kind);
                          setOpenMenu(null);
                        }}
                        className="inline-flex items-center gap-2 text-left px-2.5 py-1.5 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-[11px] font-medium text-[#1f1f1f] dark:text-slate-200 transition-colors"
                      >
                        <MiniShapeIcon kind={item.kind} />
                        <span className="truncate">{item.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="relative">
                <button
                  onClick={() => setOpenMenu(openMenu === 'home_arrange' ? null : 'home_arrange')}
                  className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] elevation-card whitespace-nowrap shrink-0 font-medium"
                  title="Order, Align, Group & Rotate Elements"
                >
                  <Layers className="w-3.5 h-3.5 text-amber-600" />
                  <span>Arrange</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
                {openMenu === 'home_arrange' && (
                  <div className="fixed mt-1.5 w-60 rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-2.5 z-50 space-y-2 text-[11px]">
                    <div className="text-[10px] font-semibold uppercase text-[#737373] px-1">Order</div>
                    <div className="grid grid-cols-2 gap-1">
                      <button
                        disabled={!hasSelection}
                        onClick={() => { props.onLayerAction('front'); setOpenMenu(null); }}
                        className="px-2.5 py-1 rounded-full bg-[#f2f0f0]/70 hover:bg-[#9dd2ff] disabled:opacity-40 font-medium"
                      >
                        Bring to Front
                      </button>
                      <button
                        disabled={!hasSelection}
                        onClick={() => { props.onLayerAction('back'); setOpenMenu(null); }}
                        className="px-2.5 py-1 rounded-full bg-[#f2f0f0]/70 hover:bg-[#9dd2ff] disabled:opacity-40 font-medium"
                      >
                        Send to Back
                      </button>
                      <button
                        disabled={!hasSelection}
                        onClick={() => { props.onLayerAction('forward'); setOpenMenu(null); }}
                        className="px-2.5 py-1 rounded-full bg-[#f2f0f0]/70 hover:bg-[#9dd2ff] disabled:opacity-40 font-medium"
                      >
                        Bring Forward
                      </button>
                      <button
                        disabled={!hasSelection}
                        onClick={() => { props.onLayerAction('backward'); setOpenMenu(null); }}
                        className="px-2.5 py-1 rounded-full bg-[#f2f0f0]/70 hover:bg-[#9dd2ff] disabled:opacity-40 font-medium"
                      >
                        Send Backward
                      </button>
                    </div>
                    <div className="text-[10px] font-semibold uppercase text-[#737373] px-1">Align &amp; Distribute</div>
                    <div className="grid grid-cols-3 gap-1">
                      {(
                        [
                          ['left', 'Left'],
                          ['center', 'Center'],
                          ['right', 'Right'],
                          ['top', 'Top'],
                          ['middle', 'Middle'],
                          ['bottom', 'Bottom'],
                        ] as ['left' | 'center' | 'right' | 'top' | 'middle' | 'bottom', string][]
                      ).map(([al, lbl]) => (
                        <button
                          key={al}
                          disabled={!hasSelection}
                          onClick={() => { props.onAlignAction(al); setOpenMenu(null); }}
                          className="px-2 py-1 rounded-full bg-[#f2f0f0]/70 hover:bg-[#9dd2ff] disabled:opacity-40 font-medium"
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      <button
                        disabled={props.selectedCount < 3}
                        onClick={() => { props.onDistributeAction('horizontal'); setOpenMenu(null); }}
                        className="px-2 py-1 rounded-full bg-[#f2f0f0]/70 hover:bg-[#9dd2ff] disabled:opacity-40 font-medium"
                      >
                        Distribute H
                      </button>
                      <button
                        disabled={props.selectedCount < 3}
                        onClick={() => { props.onDistributeAction('vertical'); setOpenMenu(null); }}
                        className="px-2 py-1 rounded-full bg-[#f2f0f0]/70 hover:bg-[#9dd2ff] disabled:opacity-40 font-medium"
                      >
                        Distribute V
                      </button>
                    </div>
                    <div className="text-[10px] font-semibold uppercase text-[#737373] px-1">Group &amp; Transform</div>
                    <div className="grid grid-cols-2 gap-1">
                      <button
                        disabled={props.selectedCount < 2}
                        onClick={() => { props.onGroupSelected(); setOpenMenu(null); }}
                        className="inline-flex items-center justify-center gap-1 px-2 py-1 rounded-full bg-[#f2f0f0]/70 hover:bg-[#9dd2ff] disabled:opacity-40 font-medium"
                      >
                        <Group className="w-3 h-3" /> Group
                      </button>
                      <button
                        disabled={!selectedElement?.groupId}
                        onClick={() => { props.onUngroupSelected(); setOpenMenu(null); }}
                        className="inline-flex items-center justify-center gap-1 px-2 py-1 rounded-full bg-[#f2f0f0]/70 hover:bg-[#9dd2ff] disabled:opacity-40 font-medium"
                      >
                        <Ungroup className="w-3 h-3" /> Ungroup
                      </button>
                      <button
                        disabled={!hasSelection}
                        onClick={() => {
                          props.onUpdateSelectedElements((el) => ({ rotation: (el.rotation + 90) % 360 }));
                          setOpenMenu(null);
                        }}
                        className="inline-flex items-center justify-center gap-1 px-2 py-1 rounded-full bg-[#f2f0f0]/70 hover:bg-[#9dd2ff] disabled:opacity-40 font-medium"
                      >
                        <RotateCw className="w-3 h-3" /> Rotate 90°
                      </button>
                      <button
                        disabled={!hasSelection}
                        onClick={() => {
                          props.onUpdateSelectedElements((el) => ({ flipX: !el.flipX }));
                          setOpenMenu(null);
                        }}
                        className="inline-flex items-center justify-center gap-1 px-2 py-1 rounded-full bg-[#f2f0f0]/70 hover:bg-[#9dd2ff] disabled:opacity-40 font-medium"
                      >
                        <FlipHorizontal2 className="w-3 h-3" /> Flip H
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="relative">
                <button
                  disabled={!shapeSel}
                  onClick={() => setOpenMenu(openMenu === 'home_quick_styles' ? null : 'home_quick_styles')}
                  className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] elevation-card disabled:opacity-40 whitespace-nowrap shrink-0 font-medium"
                  title="Quick Shape Styles"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#0b57d0]" />
                  <span>Quick Styles</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
                {openMenu === 'home_quick_styles' && (
                  <div className="fixed mt-1.5 w-60 rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-2.5 z-50 grid grid-cols-2 gap-1.5">
                    {QUICK_SHAPE_STYLES.map((st) => {
                      const preview = st.buildPatch(presentation.theme);
                      return (
                        <button
                          key={st.id}
                          onClick={() => {
                            props.onUpdateSelectedElements((el) =>
                              el.type === 'shape' ? st.buildPatch(presentation.theme) : {}
                            );
                            setOpenMenu(null);
                          }}
                          className="p-2 rounded-[12px] text-[10px] font-semibold text-center ring-1 ring-black/10 hover:ring-2 hover:ring-[#0b57d0]"
                          style={{
                            backgroundColor: preview.fill === 'transparent' ? '#FFFFFF' : preview.fill,
                            color: preview.labelColor,
                            border: `1.5px solid ${preview.stroke === 'transparent' ? 'transparent' : preview.stroke}`,
                          }}
                        >
                          {st.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="relative">
                <button
                  disabled={!shapeSel}
                  onClick={() => setOpenMenu(openMenu === 'home_shape_fill' ? null : 'home_shape_fill')}
                  className="inline-flex items-center gap-1 px-2 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] elevation-card disabled:opacity-40 shrink-0"
                  title="Shape Fill Color"
                >
                  <PaintBucket className="w-3.5 h-3.5 text-[#0b57d0]" />
                  <ChevronDown className="w-3 h-3" />
                </button>
                {openMenu === 'home_shape_fill' && (
                  <div className="fixed mt-1.5 w-48 rounded-[20px] bg-white dark:bg-slate-900 elevation-pill p-2.5 z-50 space-y-2">
                    <div className="text-[10px] font-semibold uppercase text-[#737373]">Shape Fill</div>
                    <div className="grid grid-cols-5 gap-1.5">
                      {HIGHLIGHT_COLOR_SWATCHES.concat([presentation.theme.accent, '#2563EB']).map((c, idx) => (
                        <button
                          key={`${c}-${idx}`}
                          onClick={() => {
                            props.onUpdateSelectedElements({ fill: c });
                            setOpenMenu(null);
                          }}
                          className="w-7 h-6 rounded-[6px] ring-1 ring-black/15 text-[9px] font-bold"
                          style={{ backgroundColor: c === 'transparent' ? '#ffffff' : c }}
                          title={c}
                        >
                          {c === 'transparent' ? '✕' : ''}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="relative">
                <button
                  disabled={!shapeSel}
                  onClick={() => setOpenMenu(openMenu === 'home_shape_stroke' ? null : 'home_shape_stroke')}
                  className="inline-flex items-center gap-1 px-2 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] elevation-card disabled:opacity-40 shrink-0"
                  title="Shape Outline Color & Width"
                >
                  <span
                    className="w-3.5 h-3.5 rounded-[4px] border-2"
                    style={{
                      borderColor:
                        shapeSel?.stroke && shapeSel.stroke !== 'transparent'
                          ? shapeSel.stroke
                          : presentation.theme.accent,
                    }}
                  />
                  <ChevronDown className="w-3 h-3" />
                </button>
                {openMenu === 'home_shape_stroke' && (
                  <div className="fixed mt-1.5 w-48 rounded-[20px] bg-white dark:bg-slate-900 elevation-pill p-2.5 z-50 space-y-2">
                    <div className="text-[10px] font-semibold uppercase text-[#737373]">Shape Outline</div>
                    <div className="grid grid-cols-6 gap-1.5">
                      {['transparent', '#0F172A', '#FFFFFF', '#0B57D0', '#10B981', '#DC2626'].map((c) => (
                        <button
                          key={c}
                          onClick={() => {
                            props.onUpdateSelectedElements((el) =>
                              el.type === 'shape'
                                ? {
                                    stroke: c,
                                    strokeWidth: c === 'transparent' ? 0 : Math.max(2, el.strokeWidth),
                                  }
                                : {}
                            );
                            setOpenMenu(null);
                          }}
                          className="w-6 h-6 rounded-full ring-1 ring-black/15 text-[9px] font-bold flex items-center justify-center"
                          style={{ backgroundColor: c === 'transparent' ? '#ffffff' : c }}
                          title={c === 'transparent' ? 'No Outline' : c}
                        >
                          {c === 'transparent' ? '✕' : ''}
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-1 pt-1">
                      {[1, 2, 4].map((w) => (
                        <button
                          key={w}
                          onClick={() => {
                            props.onUpdateSelectedElements((el) =>
                              el.type === 'shape'
                                ? {
                                    strokeWidth: w,
                                    stroke:
                                      el.stroke === 'transparent' ? presentation.theme.accent : el.stroke,
                                  }
                                : {}
                            );
                            setOpenMenu(null);
                          }}
                          className="flex-1 py-1 rounded-full bg-[#f2f0f0] hover:bg-[#9dd2ff] text-[10px] font-semibold"
                        >
                          {w}px
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <RibbonBtn icon={<BarChart3 className="w-3.5 h-3.5" />} label="Chart" onClick={() => props.onAddChart('bar')} />
              <RibbonBtn icon={<Table2 className="w-3.5 h-3.5" />} label="Table" onClick={() => props.onAddTable(4, 4)} />

              <Divider />

              {/* Editing & Studio Group */}
              <RibbonBtn icon={<Search className="w-3.5 h-3.5" />} label="Find" onClick={props.onOpenFindReplace} />

              <div className="relative">
                <button
                  onClick={() => setOpenMenu(openMenu === 'home_select' ? null : 'home_select')}
                  className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] elevation-card whitespace-nowrap shrink-0 font-medium"
                  title="Select Objects on Slide"
                >
                  <MousePointer2 className="w-3.5 h-3.5" />
                  <span>Select</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
                {openMenu === 'home_select' && (
                  <div className="fixed mt-1.5 w-44 rounded-[20px] bg-white dark:bg-slate-900 elevation-pill p-1.5 z-50 space-y-1 text-[11px]">
                    <button
                      onClick={() => { props.onSelectByFilter('all'); setOpenMenu(null); }}
                      className="w-full text-left px-3 py-1.5 rounded-full hover:bg-[#f2f0f0] font-medium"
                    >
                      Select All (Ctrl+A)
                    </button>
                    <button
                      onClick={() => { props.onSelectByFilter('text'); setOpenMenu(null); }}
                      className="w-full text-left px-3 py-1.5 rounded-full hover:bg-[#f2f0f0] font-medium"
                    >
                      Select Text Boxes
                    </button>
                    <button
                      onClick={() => { props.onSelectByFilter('shape'); setOpenMenu(null); }}
                      className="w-full text-left px-3 py-1.5 rounded-full hover:bg-[#f2f0f0] font-medium"
                    >
                      Select Shapes
                    </button>
                    <button
                      onClick={() => { props.onSelectByFilter('clear'); setOpenMenu(null); }}
                      className="w-full text-left px-3 py-1.5 rounded-full hover:bg-[#f2f0f0] font-medium text-[#737373]"
                    >
                      Clear Selection
                    </button>
                  </div>
                )}
              </div>

              <RibbonBtn
                icon={<Grid className="w-3.5 h-3.5" />}
                label={showGrid ? 'Grid On' : 'Grid'}
                onClick={props.onToggleGrid}
                active={showGrid}
              />
              <RibbonBtn icon={<LayoutTemplate className="w-3.5 h-3.5" />} label="Templates" onClick={props.onOpenTemplatesModal} />
              <RibbonBtn
                icon={<Layers className="w-3.5 h-3.5" />}
                label="Canva Elements"
                active={showCanvaDrawer}
                onClick={props.onToggleCanvaDrawer}
              />
              <RibbonBtn icon={<Sparkles className="w-3.5 h-3.5" />} label="AI Agent" onClick={props.onOpenAiDrawer} />
              <Divider />
              <RibbonBtn
                icon={<LayoutGrid className="w-3.5 h-3.5 text-[#D83B01]" />}
                label="Add-ins"
                onClick={props.onOpenAddinsLibrary}
              />
            </>
          );
        })()}

        {activeTab === 'insert' && (
          <>
            {/* Slides Group */}
            <div className="relative">
              <button
                onClick={() => setOpenMenu(openMenu === 'insert_new_slide' ? null : 'insert_new_slide')}
                className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card whitespace-nowrap shrink-0 font-medium transition-colors"
              >
                <FilePlus2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>New Slide</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'insert_new_slide' && (
                <div className="fixed mt-1.5 w-64 max-h-80 overflow-y-auto rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-2.5 z-50 space-y-1">
                  <div className="px-2 py-1 text-[10px] font-semibold uppercase text-[#737373]">
                    Insert Slide by Layout
                  </div>
                  {SLIDE_LAYOUTS.map((l) => (
                    <button
                      key={l.id}
                      onClick={() => {
                        props.onAddSlideWithLayout(l.id);
                        setOpenMenu(null);
                      }}
                      className="w-full text-left px-3 py-1.5 rounded-[12px] hover:bg-[#f2f0f0] dark:hover:bg-slate-800"
                    >
                      <div className="text-[11px] font-medium text-[#1f1f1f] dark:text-slate-100">{l.label}</div>
                      <div className="text-[10px] text-[#737373] truncate">{l.description}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Tables Group: Interactive R x C Hover Grid */}
            <div className="relative">
              <button
                onClick={() => setOpenMenu(openMenu === 'insert_table' ? null : 'insert_table')}
                className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card whitespace-nowrap shrink-0 font-medium transition-colors"
              >
                <Table2 className="w-3.5 h-3.5 text-[#0b57d0]" />
                <span>Table</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'insert_table' && (
                <div className="fixed mt-1.5 w-56 rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-3 z-50 space-y-2">
                  <div className="text-[11px] font-medium text-[#1f1f1f] dark:text-slate-200 flex items-center justify-between">
                    <span>Insert Table</span>
                    <span className="font-mono text-[#0b57d0]">{tableHover.r} × {tableHover.c}</span>
                  </div>
                  <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: 6 }).map((_, rIdx) =>
                      Array.from({ length: 7 }).map((__, cIdx) => {
                        const r = rIdx + 1;
                        const c = cIdx + 1;
                        const activeCell = r <= tableHover.r && c <= tableHover.c;
                        return (
                          <button
                            key={`${r}-${c}`}
                            type="button"
                            onMouseEnter={() => setTableHover({ r, c })}
                            onClick={() => {
                              props.onAddTable(r, c);
                              setOpenMenu(null);
                            }}
                            className={`w-5 h-4 rounded-[3px] border transition-colors ${
                              activeCell
                                ? 'bg-[#9dd2ff] border-[#0b57d0]'
                                : 'bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700'
                            }`}
                            title={`${r} rows × ${c} columns`}
                          />
                        );
                      })
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Images Group: Pictures, Stock, Photo Album, Screenshot */}
            <div className="relative">
              <button
                onClick={() => setOpenMenu(openMenu === 'insert_pictures' ? null : 'insert_pictures')}
                className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card whitespace-nowrap shrink-0 font-medium transition-colors"
              >
                <ImageIcon className="w-3.5 h-3.5 text-[#0b57d0]" />
                <span>Pictures</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'insert_pictures' && (
                <div className="fixed mt-1.5 w-80 max-h-96 overflow-y-auto rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-3 z-50 space-y-2.5">
                  <div className="grid grid-cols-2 gap-1.5">
                    <label className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black text-[11px] font-medium cursor-pointer">
                      <Upload className="w-3.5 h-3.5" /> This Device
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) props.onUploadImage(f);
                          e.target.value = '';
                          setOpenMenu(null);
                        }}
                      />
                    </label>
                    <label className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-full bg-[#f2f0f0] dark:bg-slate-800 hover:bg-[#e5e2e2] text-[11px] font-medium cursor-pointer">
                      <Layers className="w-3.5 h-3.5" /> Photo Album
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={(e) => {
                          if (e.target.files && e.target.files.length > 0) {
                            props.onInsertPhotoAlbum(e.target.files);
                          }
                          e.target.value = '';
                          setOpenMenu(null);
                        }}
                      />
                    </label>
                  </div>
                  <button
                    onClick={() => {
                      props.onInsertSlideScreenshot();
                      setOpenMenu(null);
                    }}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f2f0f0] dark:bg-slate-800 hover:bg-[#e5e2e2] text-[11px] font-medium"
                  >
                    <Camera className="w-3.5 h-3.5" /> Insert Slide Snapshot Card
                  </button>
                  {props.onOpenCanvaPhotos && (
                    <button
                      onClick={() => {
                        props.onOpenCanvaPhotos?.();
                        setOpenMenu(null);
                      }}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-sky-600 to-emerald-600 hover:opacity-95 text-white text-[11px] font-bold"
                    >
                      <Sparkles className="w-3.5 h-3.5" /> توليد بالذكاء أو جلب من النت (AI & Web)
                    </button>
                  )}
                  <div className="text-[10px] font-semibold uppercase text-[#737373] pt-1">
                    Stock Images
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {CANVA_STOCK_PHOTOS.slice(0, 9).map((ph) => (
                      <button
                        key={ph.id}
                        onClick={() => {
                          props.onInsertStockPhotoUrl(ph.src, ph.title);
                          setOpenMenu(null);
                        }}
                        className="group rounded-[10px] overflow-hidden ring-1 ring-black/10 hover:ring-2 hover:ring-[#0b57d0]"
                        title={ph.title}
                      >
                        <img src={ph.src} alt={ph.title} className="w-full h-14 object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Divider />

            {/* Illustrations Group: Shapes, Icons, SmartArt, Charts */}
            <div className="relative">
              <button
                onClick={() => setOpenMenu(openMenu === 'shapes' ? null : 'shapes')}
                className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card whitespace-nowrap shrink-0 font-medium transition-colors"
              >
                <Shapes className="w-3.5 h-3.5 text-[#0b57d0]" />
                <span>Shapes ({SHAPE_CATALOG_ITEMS.length})</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'shapes' && (
                <div className="fixed mt-1.5 w-[340px] max-h-80 overflow-y-auto rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-2.5 z-50 grid grid-cols-2 gap-1 border border-slate-200/80 dark:border-slate-700/80">
                  {SHAPE_CATALOG_ITEMS.map((item) => (
                    <button
                      key={item.kind}
                      onClick={() => {
                        props.onAddShape(item.kind);
                        setOpenMenu(null);
                      }}
                      className="inline-flex items-center gap-2 text-left px-2.5 py-1.5 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 font-medium text-xs transition-colors"
                    >
                      <MiniShapeIcon kind={item.kind} />
                      <span className="truncate">{item.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => setOpenMenu(openMenu === 'insert_icons' ? null : 'insert_icons')}
                className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card whitespace-nowrap shrink-0 font-medium transition-colors"
              >
                <Smile className="w-3.5 h-3.5 text-sky-600" />
                <span>Icons</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'insert_icons' && (
                <div className="fixed mt-1.5 w-80 max-h-80 overflow-y-auto rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-3 z-50 space-y-2.5">
                  <div className="text-[10px] font-semibold uppercase text-[#737373]">Vector Icons</div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {INSERT_ICONS.map((ic) => (
                      <button
                        key={ic.id}
                        onClick={() => {
                          props.onInsertIcon(ic);
                          setOpenMenu(null);
                        }}
                        className="p-2 rounded-[12px] bg-[#f2f0f0]/70 dark:bg-slate-800 hover:bg-[#9dd2ff] flex flex-col items-center gap-1"
                        title={ic.title}
                      >
                        <img src={ic.src} alt={ic.title} className="w-7 h-7 object-contain" />
                        <span className="text-[9px] truncate w-full text-center">{ic.title.split(' ')[0]}</span>
                      </button>
                    ))}
                  </div>
                  <div className="text-[10px] font-semibold uppercase text-[#737373]">Badges &amp; Stickers</div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {CANVA_STICKERS.slice(0, 8).map((stk) => (
                      <button
                        key={stk.id}
                        onClick={() => {
                          props.onInsertSticker(stk);
                          setOpenMenu(null);
                        }}
                        className="p-2 rounded-[12px] bg-[#f2f0f0]/70 dark:bg-slate-800 hover:bg-[#9dd2ff] flex items-center justify-center"
                        title={stk.title}
                      >
                        <img src={stk.src} alt={stk.title} className="w-8 h-8 object-contain" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => setOpenMenu(openMenu === 'smartart' ? null : 'smartart')}
                className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card whitespace-nowrap shrink-0 font-medium transition-colors"
              >
                <Network className="w-3.5 h-3.5 text-emerald-600" />
                <span>SmartArt</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'smartart' && (
                <div className="fixed mt-1.5 w-72 rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-2.5 z-50 border border-slate-200/80 dark:border-slate-700/80 space-y-1">
                  <div className="px-2.5 py-1 text-[11px] font-medium text-[#737373] dark:text-slate-400">Insert Grouped Diagram</div>
                  {(
                    [
                      ['process_flow', 'Process Chevron Flow (4 Steps)'],
                      ['hierarchy', 'Hierarchy / Org Structure'],
                      ['matrix_2x2', '2×2 Strategic Matrix'],
                      ['kpi_trio', 'Executive KPI Trio Cards'],
                    ] as [SmartArtKind, string][]
                  ).map(([kind, title]) => (
                    <button
                      key={kind}
                      onClick={() => {
                        props.onInsertSmartArt(kind);
                        setOpenMenu(null);
                      }}
                      className="w-full inline-flex items-center gap-2.5 text-left px-2.5 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 font-medium text-xs text-[#1f1f1f] dark:text-slate-100 transition-colors"
                    >
                      <MiniSmartArtIcon kind={kind} />
                      <span className="truncate">{title}</span>
                    </button>
                  ))}
                  <div className="pt-1.5 mt-1 border-t border-slate-200/80 dark:border-slate-700/80 space-y-1">
                    <button
                      onClick={() => {
                        props.onOpenInfographicStudio();
                        setOpenMenu(null);
                      }}
                      className="w-full inline-flex items-center gap-2 text-left px-2.5 py-2 rounded-xl bg-blue-50/70 dark:bg-sky-950/50 hover:bg-blue-100/80 dark:hover:bg-sky-900/60 font-semibold text-xs text-[#0b57d0] dark:text-sky-300 transition-colors"
                    >
                      <LayoutGrid className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">All 22 Diagrams Studio…</span>
                    </button>
                    <button
                      onClick={() => {
                        props.onOpenMindMapStudio();
                        setOpenMenu(null);
                      }}
                      className="w-full inline-flex items-center gap-2 text-left px-2.5 py-2 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/50 hover:bg-emerald-100/80 dark:hover:bg-emerald-900/60 font-semibold text-xs text-emerald-700 dark:text-emerald-300 transition-colors"
                    >
                      <Network className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">Mind Map Studio (Import / Templates)…</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => setOpenMenu(openMenu === 'insert_charts' ? null : 'insert_charts')}
                className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card whitespace-nowrap shrink-0 font-medium transition-colors"
              >
                <BarChart3 className="w-3.5 h-3.5 text-indigo-600" />
                <span>Chart</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'insert_charts' && (
                <div className="fixed mt-1.5 w-72 rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-2.5 z-50 grid grid-cols-2 gap-1 border border-slate-200/80 dark:border-slate-700/80">
                  {(
                    [
                      ['bar', 'Bar Chart'],
                      ['line', 'Line Chart'],
                      ['pie', 'Pie / Donut'],
                      ['area', 'Area Chart'],
                      ['scatter', 'Scatter Plot'],
                      ['histogram', 'Histogram'],
                      ['boxplot', 'Box Plot'],
                      ['heatmap', 'Heatmap'],
                    ] as [ChartKind, string][]
                  ).map(([k, lbl]) => (
                    <button
                      key={k}
                      onClick={() => {
                        props.onAddChart(k);
                        setOpenMenu(null);
                      }}
                      className="inline-flex items-center gap-2 text-left px-2.5 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-[11px] font-medium text-[#1f1f1f] dark:text-slate-100 transition-colors"
                    >
                      <MiniChartIcon kind={k} />
                      <span className="truncate">{lbl}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Divider />

            {/* Links & Actions Group: Zoom, Link, Action, Comments */}
            <div className="relative">
              <button
                onClick={() => setOpenMenu(openMenu === 'insert_zoom' ? null : 'insert_zoom')}
                className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card whitespace-nowrap shrink-0 font-medium transition-colors"
                title="Insert Slide Zoom or Summary Agenda Card"
              >
                <ZoomIn className="w-3.5 h-3.5 text-[#0b57d0]" />
                <span>Zoom</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'insert_zoom' && (
                <div className="fixed mt-1.5 w-64 max-h-80 overflow-y-auto rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-2.5 z-50 space-y-1.5">
                  <button
                    onClick={() => {
                      props.onInsertSummaryZoom();
                      setOpenMenu(null);
                    }}
                    className="w-full text-left px-3 py-1.5 rounded-full bg-[#9dd2ff] text-black text-[11px] font-semibold"
                  >
                    + Insert Summary Zoom Grid
                  </button>
                  <div className="px-2 pt-1 text-[10px] font-semibold uppercase text-[#737373]">
                    Jump Card to Slide
                  </div>
                  {presentation.slides.map((s, idx) => (
                    <button
                      key={s.id}
                      onClick={() => {
                        props.onInsertSlideZoom(s.id);
                        setOpenMenu(null);
                      }}
                      className="w-full text-left px-3 py-1.5 rounded-full hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-[11px] truncate"
                    >
                      {idx + 1}. {s.title}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => {
                  setLinkDraftUrl(selectedElement?.linkUrl || 'https://');
                  setOpenMenu(openMenu === 'insert_link' ? null : 'insert_link');
                }}
                className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card whitespace-nowrap shrink-0 font-medium transition-colors"
                title="Attach Hyperlink or Slide Jump"
              >
                <Link2 className="w-3.5 h-3.5 text-[#0b57d0]" />
                <span>Link</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'insert_link' && (
                <div className="fixed mt-1.5 w-72 rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-3 z-50 space-y-2.5">
                  <div className="text-[11px] font-semibold text-[#1f1f1f] dark:text-slate-100">
                    {selectedElement ? 'Attach Link to Selected Element' : 'Insert Clickable Hyperlink Pill'}
                  </div>
                  <div className="flex gap-1.5">
                    <input
                      type="url"
                      value={linkDraftUrl}
                      onChange={(e) => setLinkDraftUrl(e.target.value)}
                      placeholder="https://example.com"
                      className="flex-1 px-2.5 py-1 rounded-full bg-[#f2f0f0] dark:bg-slate-800 text-[11px] outline-none"
                    />
                    <button
                      onClick={() => {
                        props.onAttachHyperlink({ linkUrl: linkDraftUrl.trim() || undefined });
                        setOpenMenu(null);
                      }}
                      className="px-3 py-1 rounded-full bg-[#9dd2ff] text-black text-[11px] font-medium"
                    >
                      Apply
                    </button>
                  </div>
                  <div className="text-[10px] font-semibold uppercase text-[#737373]">Or Link to Slide</div>
                  <div className="max-h-36 overflow-y-auto space-y-1">
                    {presentation.slides.map((s, idx) => (
                      <button
                        key={s.id}
                        onClick={() => {
                          props.onAttachHyperlink({ linkSlideId: s.id });
                          setOpenMenu(null);
                        }}
                        className="w-full text-left px-2.5 py-1 rounded-full hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-[11px] truncate"
                      >
                        Slide {idx + 1}: {s.title}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => setOpenMenu(openMenu === 'insert_action' ? null : 'insert_action')}
                className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card whitespace-nowrap shrink-0 font-medium transition-colors"
                title="Insert Interactive Navigation Action Button"
              >
                <Pointer className="w-3.5 h-3.5 text-amber-600" />
                <span>Action</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'insert_action' && (
                <div className="fixed mt-1.5 w-56 rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-2 z-50 space-y-1 border border-slate-200/80 dark:border-slate-700/80">
                  <div className="px-2 py-1 text-[10px] font-semibold uppercase text-[#737373] dark:text-slate-400">
                    Action Buttons
                  </div>
                  {ACTION_BUTTONS.map((btn) => (
                    <button
                      key={btn.id}
                      onClick={() => {
                        props.onInsertActionButton(btn);
                        setOpenMenu(null);
                      }}
                      className="w-full inline-flex items-center gap-2 text-left px-3 py-1.5 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-[11px] font-medium text-[#1f1f1f] dark:text-slate-100 transition-colors"
                    >
                      <MiniActionIcon id={btn.id} />
                      <span>{btn.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <RibbonBtn
              icon={<MessageSquare className="w-3.5 h-3.5 text-amber-600" />}
              label={`Comment${(activeSlide.comments?.length ?? 0) > 0 ? ` (${activeSlide.comments?.length})` : ''}`}
              active={props.showCommentsDrawer}
              onClick={props.onToggleCommentsDrawer}
            />

            <Divider />

            {/* Text & WordArt Group */}
            <RibbonBtn icon={<Type className="w-3.5 h-3.5" />} label="Text Box" onClick={props.onAddText} />

            <div className="relative">
              <button
                onClick={() => setOpenMenu(openMenu === 'insert_wordart' ? null : 'insert_wordart')}
                className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card whitespace-nowrap shrink-0 font-medium transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#0b57d0]" />
                <span>WordArt</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'insert_wordart' && (
                <div className="fixed mt-1.5 w-72 rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-3 z-50 space-y-2">
                  <div className="px-1 text-[10px] font-semibold uppercase text-[#737373]">
                    Styled WordArt Titles
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {WORDART_STYLES.map((wa) => (
                      <button
                        key={wa.id}
                        onClick={() => {
                          props.onInsertWordArt(wa);
                          setOpenMenu(null);
                        }}
                        className="p-2 rounded-[14px] ring-1 ring-black/10 hover:ring-2 hover:ring-[#0b57d0] text-center truncate"
                        style={{
                          backgroundColor: wa.backgroundColor === 'transparent' ? '#F8FAFC' : wa.backgroundColor,
                          color: wa.color,
                          fontFamily: wa.fontFamily,
                          fontWeight: wa.fontWeight,
                        }}
                      >
                        <div className="text-xs truncate">{wa.previewText}</div>
                        <div className="text-[9px] opacity-65 font-sans">{wa.label}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <RibbonBtn icon={<Hash className="w-3.5 h-3.5" />} label="Header & Footer" onClick={props.onOpenHeaderFooter} />
            <RibbonBtn icon={<Calendar className="w-3.5 h-3.5" />} label="Date" onClick={props.onInsertDateStamp} />
            <RibbonBtn icon={<Hash className="w-3.5 h-3.5" />} label="Slide #" onClick={props.onToggleSlideNumberFooter} />

            <Divider />

            {/* Symbols Group: Equation & Symbol */}
            <div className="relative">
              <button
                onClick={() => setOpenMenu(openMenu === 'insert_equation' ? null : 'insert_equation')}
                className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card whitespace-nowrap shrink-0 font-medium transition-colors"
              >
                <Sigma className="w-3.5 h-3.5" />
                <span>Equation</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'insert_equation' && (
                <div className="fixed mt-1.5 w-80 rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-2.5 z-50 space-y-1 border border-slate-200/80 dark:border-slate-700/80">
                  <div className="px-2 py-1 text-[10px] font-semibold uppercase text-[#737373] dark:text-slate-400">
                    Quick Equation Presets
                  </div>
                  <div className="max-h-72 overflow-y-auto space-y-1 pr-0.5">
                    {EQUATION_PRESETS.slice(0, 8).map((eq) => (
                      <button
                        key={eq.label}
                        onClick={() => {
                          props.onAddEquation(eq.latex);
                          setOpenMenu(null);
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 transition-colors flex flex-col gap-0.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold text-[#1f1f1f] dark:text-slate-100 truncate">{eq.label}</span>
                          <span className="text-[9px] text-slate-400 shrink-0">{eq.category}</span>
                        </div>
                        <span className="text-xs font-serif text-[#0b57d0] dark:text-sky-400 truncate">
                          {formatLatexToUnicode(eq.latex)}
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="pt-1.5 mt-1 border-t border-slate-200/80 dark:border-slate-700/80">
                    <button
                      onClick={() => {
                        props.onOpenEquationLibrary();
                        setOpenMenu(null);
                      }}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#0b57d0] hover:bg-[#0842a0] text-white text-xs font-semibold transition-colors"
                    >
                      <Sigma className="w-3.5 h-3.5 shrink-0" />
                      <span>Browse All {EQUATION_PRESETS.length} Equations &amp; Custom LaTeX…</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => setOpenMenu(openMenu === 'insert_symbol' ? null : 'insert_symbol')}
                className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card whitespace-nowrap shrink-0 font-medium transition-colors"
                title="Insert Math, Greek, Arrows & Currency Symbols"
              >
                <span className="font-serif font-bold text-sm leading-none">Ω</span>
                <span>Symbol</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'insert_symbol' && (
                <div className="fixed mt-1.5 w-72 max-h-80 overflow-y-auto rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-3 z-50 space-y-2.5">
                  {SYMBOL_GROUPS.map((grp) => (
                    <div key={grp.category} className="space-y-1">
                      <div className="text-[10px] font-semibold uppercase text-[#737373]">{grp.category}</div>
                      <div className="grid grid-cols-8 gap-1">
                        {grp.symbols.map((sym) => (
                          <button
                            key={sym}
                            onClick={() => {
                              props.onInsertSymbol(sym);
                              setOpenMenu(null);
                            }}
                            className="h-7 rounded-[8px] bg-[#f2f0f0]/80 dark:bg-slate-800 hover:bg-[#9dd2ff] hover:text-black font-medium text-sm flex items-center justify-center"
                          >
                            {sym}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Divider />

            {/* Media Group: Video, Audio, Screen Recording */}
            <div className="relative">
              <button
                onClick={() => setOpenMenu(openMenu === 'insert_video' ? null : 'insert_video')}
                className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card whitespace-nowrap shrink-0 font-medium transition-colors"
              >
                <Film className="w-3.5 h-3.5 text-rose-600" />
                <span>Video</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'insert_video' && (
                <div className="fixed mt-1.5 w-80 rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-3 z-50 space-y-2 border border-slate-200/80 dark:border-slate-700/80">
                  <div className="text-[10px] font-semibold uppercase text-[#737373] dark:text-slate-400 px-1">
                    Insert Video
                  </div>
                  <label className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black text-[11px] font-semibold cursor-pointer transition-colors">
                    <Video className="w-3.5 h-3.5" /> Video from This Device...
                    <input
                      type="file"
                      accept="video/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) props.onUploadMedia(f, 'video');
                        e.target.value = '';
                        setOpenMenu(null);
                      }}
                    />
                  </label>
                  <button
                    onClick={() => {
                      setOpenMenu(null);
                      props.onCaptureScreenRecording();
                    }}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f2f0f0] dark:bg-slate-800 hover:bg-[#e5e2e2] dark:hover:bg-slate-700 text-[#1f1f1f] dark:text-slate-100 text-[11px] font-medium transition-colors"
                  >
                    <MonitorPlay className="w-3.5 h-3.5" /> {props.isRecordingMedia ? 'Recording Screen...' : 'Screen Recording'}
                  </button>
                  <div className="flex gap-1.5 pt-1">
                    <input
                      type="url"
                      value={mediaUrlDraft}
                      onChange={(e) => setMediaUrlDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && mediaUrlDraft.trim()) {
                          props.onInsertMediaUrl(mediaUrlDraft.trim(), 'video', 'Online Video');
                          setMediaUrlDraft('');
                          setOpenMenu(null);
                        }
                      }}
                      placeholder="YouTube, Vimeo or MP4 URL..."
                      className="flex-1 px-2.5 py-1.5 rounded-full bg-[#f2f0f0] dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-100 text-[11px] outline-none"
                    />
                    <button
                      onClick={() => {
                        if (mediaUrlDraft.trim()) {
                          props.onInsertMediaUrl(mediaUrlDraft.trim(), 'video', 'Online Video');
                          setMediaUrlDraft('');
                          setOpenMenu(null);
                        }
                      }}
                      className="px-3 py-1.5 rounded-full bg-slate-900 dark:bg-sky-400 text-white dark:text-slate-950 text-[11px] font-semibold"
                    >
                      Embed
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => setOpenMenu(openMenu === 'insert_audio' ? null : 'insert_audio')}
                className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card whitespace-nowrap shrink-0 font-medium transition-colors"
              >
                <Music className="w-3.5 h-3.5 text-sky-600" />
                <span>Audio</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'insert_audio' && (
                <div className="fixed mt-1.5 w-72 rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-3 z-50 space-y-2 border border-slate-200/80 dark:border-slate-700/80">
                  <div className="text-[10px] font-semibold uppercase text-[#737373] dark:text-slate-400 px-1">
                    Insert Audio
                  </div>
                  <label className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black text-[11px] font-semibold cursor-pointer transition-colors">
                    <Volume2 className="w-3.5 h-3.5" /> Audio on My Device...
                    <input
                      type="file"
                      accept="audio/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) props.onUploadMedia(f, 'audio');
                        e.target.value = '';
                        setOpenMenu(null);
                      }}
                    />
                  </label>
                  <button
                    onClick={() => {
                      setOpenMenu(null);
                      props.onRecordMicAudio();
                    }}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f2f0f0] dark:bg-slate-800 hover:bg-[#e5e2e2] dark:hover:bg-slate-700 text-[#1f1f1f] dark:text-slate-100 text-[11px] font-medium transition-colors"
                  >
                    <Mic className="w-3.5 h-3.5 text-rose-600" /> {props.isRecordingMedia ? 'Recording...' : 'Record Audio...'}
                  </button>
                  <div className="flex gap-1.5 pt-1">
                    <input
                      type="url"
                      value={audioUrlDraft}
                      onChange={(e) => setAudioUrlDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && audioUrlDraft.trim()) {
                          props.onInsertMediaUrl(audioUrlDraft.trim(), 'audio', 'Online Audio');
                          setAudioUrlDraft('');
                          setOpenMenu(null);
                        }
                      }}
                      placeholder="Direct MP3 / WAV / OGG URL..."
                      className="flex-1 px-2.5 py-1.5 rounded-full bg-[#f2f0f0] dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-100 text-[11px] outline-none"
                    />
                    <button
                      onClick={() => {
                        if (audioUrlDraft.trim()) {
                          props.onInsertMediaUrl(audioUrlDraft.trim(), 'audio', 'Online Audio');
                          setAudioUrlDraft('');
                          setOpenMenu(null);
                        }
                      }}
                      className="px-3 py-1.5 rounded-full bg-slate-900 dark:bg-sky-400 text-white dark:text-slate-950 text-[11px] font-semibold"
                    >
                      Embed
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {activeTab === 'draw' && (
          <>
            {/* Group 1: Input Mode */}
            <RibbonBtn
              icon={<PenTool className="w-3.5 h-3.5 text-rose-600" />}
              label={props.drawInputActive ? 'Draw Active' : 'Draw'}
              active={props.drawInputActive}
              onClick={props.onToggleDrawInput}
            />

            <Divider />

            {/* Group 2: Undo / Clear Ink */}
            <RibbonBtn
              icon={<Undo2 className="w-3.5 h-3.5" />}
              label="Undo"
              disabled={!canUndo}
              onClick={props.onUndo}
            />
            <RibbonBtn
              icon={<Redo2 className="w-3.5 h-3.5" />}
              label="Redo"
              disabled={!canRedo}
              onClick={props.onRedo}
            />

            <Divider />

            {/* Group 3: Drawing Tools */}
            <RibbonBtn
              icon={<MousePointer2 className="w-3.5 h-3.5" />}
              label="Select"
              active={!props.drawInputActive || props.drawToolMode === 'select'}
              onClick={() => props.onSelectDrawTool('select')}
            />
            <RibbonBtn
              icon={<Sparkles className="w-3.5 h-3.5 text-[#0b57d0]" />}
              label="Lasso Select"
              active={props.drawInputActive && props.drawToolMode === 'lasso'}
              onClick={() => props.onSelectDrawTool('lasso')}
            />
            <RibbonBtn
              icon={<Eraser className="w-3.5 h-3.5 text-rose-500" />}
              label="Eraser"
              active={props.drawInputActive && props.drawToolMode === 'eraser'}
              onClick={() => props.onSelectDrawTool('eraser')}
            />

            <div className="flex items-center gap-1 px-1.5 h-8 rounded-full bg-white dark:bg-slate-800 elevation-card shrink-0">
              {(props.drawPens.length > 0 ? props.drawPens : DEFAULT_DRAW_PENS).map((pen) => {
                const isSelected =
                  props.drawInputActive &&
                  props.drawToolMode === pen.tool &&
                  props.activeDrawPenId === pen.id;
                const IconComp =
                  pen.tool === 'highlighter'
                    ? Highlighter
                    : pen.tool === 'pencil'
                      ? Pencil
                      : pen.tool === 'fountain'
                        ? PenTool
                        : pen.tool === 'brush'
                          ? Paintbrush
                          : Pen;
                return (
                  <button
                    key={pen.id}
                    onClick={() => props.onSelectDrawTool(pen.tool, pen.id)}
                    title={`${pen.label} (${pen.width}px)`}
                    className={`w-7 h-7 rounded-full inline-flex items-center justify-center transition-all ${
                      isSelected
                        ? 'ring-2 ring-[#0b57d0] bg-[#9dd2ff]/40 scale-105'
                        : 'hover:bg-[#f2f0f0] dark:hover:bg-slate-700'
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-full inline-flex items-center justify-center text-white shadow-xs"
                      style={{
                        background: pen.rainbow
                          ? 'linear-gradient(135deg, #6366F1, #EC4899, #06B6D4)'
                          : pen.color,
                        color: pen.color === '#FACC15' ? '#0F172A' : '#FFFFFF',
                      }}
                    >
                      <IconComp className="w-3 h-3" />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative">
              <button
                onClick={() => setOpenMenu(openMenu === 'draw_add_pen' ? null : 'draw_add_pen')}
                className={`inline-flex items-center gap-1 px-2.5 h-8 rounded-full font-medium transition-colors whitespace-nowrap shrink-0 ${
                  openMenu === 'draw_add_pen'
                    ? 'bg-[#9dd2ff] text-black'
                    : 'bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 text-[#1f1f1f] dark:text-slate-200 elevation-card'
                }`}
              >
                <Plus className="w-3.5 h-3.5 text-emerald-600" /> Add <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'draw_add_pen' && (
                <div className="fixed mt-1.5 w-64 bg-white dark:bg-slate-900 rounded-2xl elevation-float p-3 z-50 border border-slate-200 dark:border-slate-800 space-y-2.5 text-xs">
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-[#737373]">
                    Add Custom Drawing Tool
                  </div>
                  <select
                    value={newPenTool}
                    onChange={(e) =>
                      setNewPenTool(
                        e.target.value as 'pen' | 'pencil' | 'highlighter' | 'fountain' | 'brush'
                      )
                    }
                    className="w-full h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
                  >
                    <option value="pen">Fine Pen</option>
                    <option value="pencil">Graphite Pencil</option>
                    <option value="highlighter">Highlighter</option>
                    <option value="fountain">Fountain Pen</option>
                    <option value="brush">Brush Pen</option>
                  </select>
                  <div className="flex items-center justify-between">
                    <span>Color</span>
                    <input
                      type="color"
                      value={newPenColor}
                      onChange={(e) => setNewPenColor(e.target.value)}
                      className="w-8 h-6 rounded cursor-pointer"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] text-[#737373] mb-1">
                      <span>Thickness</span>
                      <span className="font-mono">{newPenWidth}px</span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={22}
                      value={newPenWidth}
                      onChange={(e) => setNewPenWidth(Number(e.target.value))}
                      className="w-full accent-[#0b57d0]"
                    />
                  </div>
                  <button
                    onClick={() => {
                      props.onAddCustomDrawPen({
                        label: `Custom ${newPenTool}`,
                        tool: newPenTool,
                        color: newPenColor,
                        width: newPenWidth,
                        opacity: newPenTool === 'highlighter' ? 0.42 : 0.95,
                      });
                      setOpenMenu(null);
                    }}
                    className="w-full h-8 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black font-medium"
                  >
                    Add to Pen Tray
                  </button>
                </div>
              )}
            </div>

            <Divider />

            {/* Group 4: Stencils */}
            <RibbonBtn
              icon={<Ruler className="w-3.5 h-3.5 text-[#0b57d0]" />}
              label="Ruler"
              active={props.drawRulerOpen}
              onClick={props.onToggleDrawRuler}
            />

            <Divider />

            {/* Group 5: Convert */}
            <RibbonBtn
              icon={<Shapes className="w-3.5 h-3.5 text-[#0b57d0]" />}
              label="Ink to Shape"
              disabled={(activeSlide.inkStrokes?.length ?? 0) === 0}
              onClick={props.onConvertInkToShape}
            />
            <RibbonBtn
              icon={<Sigma className="w-3.5 h-3.5 text-[#0b57d0]" />}
              label="Ink to Math"
              disabled={(activeSlide.inkStrokes?.length ?? 0) === 0}
              onClick={props.onConvertInkToMath}
            />

            <Divider />

            {/* Group 6: Replay */}
            <RibbonBtn
              icon={<PlayCircle className="w-3.5 h-3.5 text-emerald-600" />}
              label="Ink Replay"
              disabled={(activeSlide.inkStrokes?.length ?? 0) === 0}
              onClick={props.onReplayInk}
            />

            {(activeSlide.inkStrokes?.length ?? 0) > 0 && (
              <RibbonBtn
                icon={<Trash2 className="w-3.5 h-3.5 text-rose-600" />}
                label="Clear Ink"
                onClick={props.onClearAllInk}
              />
            )}

            <Divider />

            {/* Group 7: Help */}
            <div className="relative">
              <button
                onClick={() => setOpenMenu(openMenu === 'draw_help' ? null : 'draw_help')}
                className={`inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full font-medium transition-colors whitespace-nowrap shrink-0 ${
                  openMenu === 'draw_help'
                    ? 'bg-[#9dd2ff] text-black'
                    : 'bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 text-[#1f1f1f] dark:text-slate-200 elevation-card'
                }`}
              >
                <HelpCircle className="w-3.5 h-3.5 text-[#0b57d0]" /> Ink Help
              </button>
              {openMenu === 'draw_help' && (
                <div className="fixed right-6 mt-1.5 w-72 bg-white dark:bg-slate-900 rounded-2xl elevation-float p-3.5 z-50 border border-slate-200 dark:border-slate-800 space-y-2 text-xs leading-relaxed">
                  <div className="font-semibold text-[#1f1f1f] dark:text-white flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5 text-[#0b57d0]" /> Draw & Ink Tips
                  </div>
                  <p className="text-[#444746] dark:text-slate-300">
                    Pick any Pen, Pencil, Highlighter, Fountain Pen, or Brush from the tray to sketch directly on the slide.
                  </p>
                  <ul className="list-disc pl-4 space-y-1 text-[#737373] dark:text-slate-400">
                    <li>Use <strong>Ruler</strong> to lock strokes cleanly to any degree angle.</li>
                    <li>Circle ink with <strong>Lasso Select</strong> before clicking <strong>Ink to Shape</strong> or <strong>Ink to Math</strong>.</li>
                    <li>Click <strong>Ink Replay</strong> to animate strokes in sequence.</li>
                  </ul>
                </div>
              )}
            </div>
          </>
        )}

        {activeTab === 'design' && (
          <>
            {/* Themes Aa Cards Strip */}
            <div className="flex items-center gap-1.5 shrink-0">
              {THEMES.slice(0, 6).map((th) => {
                const isSelected = presentation.theme.id === th.id || presentation.theme.id.startsWith(`${th.id}-`);
                const dots = [th.accent, ...th.chartPalette.slice(0, 4)];
                return (
                  <button
                    key={th.id}
                    onClick={() => {
                      props.onApplyTheme(th);
                      setOpenMenu(null);
                    }}
                    title={`${th.name} (${th.category})`}
                    className={`w-14 h-9 rounded-[12px] px-1.5 py-1 flex flex-col justify-between transition-all shrink-0 ${
                      isSelected
                        ? 'ring-2 ring-[#0b57d0] shadow-sm'
                        : 'ring-1 ring-black/10 dark:ring-slate-700 hover:ring-[#0b57d0]/60'
                    }`}
                    style={{ backgroundColor: th.background }}
                  >
                    <span
                      className="text-[12px] font-semibold leading-none text-left truncate"
                      style={{ color: th.primaryText, fontFamily: th.headingFont }}
                    >
                      Aa
                    </span>
                    <div className="flex items-center gap-0.5">
                      {dots.map((c, idx) => (
                        <span
                          key={idx}
                          className="w-1.5 h-1.5 rounded-[2px]"
                          style={{ backgroundColor: c }}
                        />
                      ))}
                    </div>
                  </button>
                );
              })}

              {/* More Themes Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setOpenMenu((m) => (m === 'design_themes' ? null : 'design_themes'))}
                  className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card font-medium whitespace-nowrap transition-colors"
                  title="Browse All Themes"
                >
                  <span>Themes</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
                {openMenu === 'design_themes' && (
                  <div className="fixed mt-1.5 w-80 max-h-96 overflow-y-auto rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-3 z-50 space-y-2.5">
                    <div className="flex items-center justify-between px-1">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#737373]">
                        All Office &amp; Studio Themes ({THEMES.length})
                      </span>
                      <button
                        onClick={() => {
                          setOpenMenu(null);
                          props.onOpenTemplatesModal();
                        }}
                        className="text-[11px] font-medium text-[#0b57d0] hover:underline"
                      >
                        Template Gallery
                      </button>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {THEMES.map((th) => {
                        const isSelected = presentation.theme.id === th.id;
                        const dots = [th.accent, ...th.chartPalette.slice(0, 4)];
                        return (
                          <button
                            key={th.id}
                            onClick={() => {
                              props.onApplyTheme(th);
                              setOpenMenu(null);
                            }}
                            className={`rounded-[14px] p-2 text-left transition-all ${
                              isSelected
                                ? 'ring-2 ring-[#0b57d0]'
                                : 'ring-1 ring-black/10 dark:ring-slate-700 hover:ring-[#0b57d0]/60'
                            }`}
                            style={{ backgroundColor: th.background }}
                          >
                            <div
                              className="text-base font-bold leading-tight"
                              style={{ color: th.primaryText, fontFamily: th.headingFont }}
                            >
                              Aa
                            </div>
                            <div
                              className="text-[10px] truncate mt-0.5 mb-1.5"
                              style={{ color: th.secondaryText }}
                            >
                              {th.name}
                            </div>
                            <div className="flex items-center gap-0.5">
                              {dots.map((c, i) => (
                                <span key={i} className="h-1.5 flex-1 rounded-[2px]" style={{ backgroundColor: c }} />
                              ))}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <Divider />

            {/* Customize Group: Variants, Colors, Fonts, Effects, Background Styles */}
            <div className="relative">
              <button
                onClick={() => setOpenMenu((m) => (m === 'design_variants' ? null : 'design_variants'))}
                className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card font-medium whitespace-nowrap transition-colors"
                title="Theme Color & Contrast Variants"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#0b57d0]" />
                <span>Variants</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'design_variants' && (
                <div className="fixed mt-1.5 w-72 rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-3 z-50 space-y-2">
                  <div className="px-1 text-[10px] font-semibold uppercase tracking-wider text-[#737373]">
                    Theme Variants
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {buildThemeVariants(presentation.theme).map((v) => (
                      <button
                        key={v.id}
                        onClick={() => {
                          props.onApplyTheme(v);
                          setOpenMenu(null);
                        }}
                        className="rounded-[14px] p-2 text-left ring-1 ring-black/10 dark:ring-slate-700 hover:ring-[#0b57d0] transition-all"
                        style={{ backgroundColor: v.background }}
                      >
                        <div className="text-sm font-bold" style={{ color: v.primaryText }}>
                          Aa
                        </div>
                        <div className="text-[10px] truncate mb-1.5" style={{ color: v.secondaryText }}>
                          {v.name.split(' · ').pop()}
                        </div>
                        <div className="flex gap-0.5">
                          {[v.accent, ...v.chartPalette.slice(0, 3)].map((c, idx) => (
                            <span key={idx} className="h-1.5 flex-1 rounded-[2px]" style={{ backgroundColor: c }} />
                          ))}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => setOpenMenu((m) => (m === 'design_colors' ? null : 'design_colors'))}
                className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card font-medium whitespace-nowrap transition-colors"
                title="Theme Colors Palette"
              >
                <Palette className="w-3.5 h-3.5 text-[#0b57d0]" />
                <span>Colors</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'design_colors' && (
                <div className="fixed mt-1.5 w-64 max-h-80 overflow-y-auto rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-2.5 z-50 space-y-1">
                  <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#737373]">
                    Color Schemes
                  </div>
                  {DESIGN_COLOR_SCHEMES.map((scheme) => (
                    <button
                      key={scheme.id}
                      onClick={() => {
                        props.onApplyDesignColorScheme(scheme);
                        setOpenMenu(null);
                      }}
                      className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-full hover:bg-[#f2f0f0] dark:hover:bg-slate-800 transition-colors"
                    >
                      <span className="text-[11px] font-medium text-[#1f1f1f] dark:text-slate-100 truncate">
                        {scheme.name}
                      </span>
                      <span className="flex items-center gap-0.5 shrink-0">
                        {[scheme.background, scheme.surface, scheme.accent, scheme.chartPalette[1]].map((c, i) => (
                          <span
                            key={i}
                            className="w-3 h-3 rounded-sm ring-1 ring-black/10"
                            style={{ backgroundColor: c }}
                          />
                        ))}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => setOpenMenu((m) => (m === 'design_huashu' ? null : 'design_huashu'))}
                className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-900/50 border border-amber-200 dark:border-amber-800/60 font-medium whitespace-nowrap transition-colors"
                title="Huashu Art Motion Themes"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Huashu Art</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'design_huashu' && (
                <div className="fixed mt-1.5 w-72 max-h-80 overflow-y-auto rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-2.5 z-50 space-y-1">
                  <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                    Huashu Art Motion Themes
                  </div>
                  {HUASHU_ART_STYLES.filter((st) => st.id !== 'none').map((st) => (
                    <button
                      key={st.id}
                      onClick={() => {
                        props.onApplyTheme(buildThemeFromHuashuStyle(st.id));
                        setOpenMenu(null);
                      }}
                      className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-full hover:bg-[#f2f0f0] dark:hover:bg-slate-800 transition-colors"
                    >
                      <span className="text-[11px] font-medium text-[#1f1f1f] dark:text-slate-100 truncate">
                        {st.labelEn}
                      </span>
                      <span className="flex items-center gap-0.5 shrink-0">
                        {[
                          st.palette.background,
                          st.palette.surface,
                          st.palette.accent,
                          st.palette.secondaryAccent,
                        ].map((c, i) => (
                          <span
                            key={i}
                            className="w-3 h-3 rounded-sm ring-1 ring-black/10"
                            style={{ backgroundColor: c }}
                          />
                        ))}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => setOpenMenu((m) => (m === 'design_drawing' ? null : 'design_drawing'))}
                className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-teal-50 dark:bg-teal-950/40 hover:bg-teal-100 dark:hover:bg-teal-900/50 border border-teal-200 dark:border-teal-800/60 font-medium whitespace-nowrap transition-colors"
                title="Procedural Drawing Art Themes"
              >
                <Paintbrush className="w-3.5 h-3.5 text-teal-600" />
                <span>Draw Art</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'design_drawing' && (
                <div className="fixed mt-1.5 w-72 max-h-80 overflow-y-auto rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-2.5 z-50 space-y-1">
                  <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-300">
                    Procedural Drawing Themes
                  </div>
                  {PROCEDURAL_DRAWING_STYLES.filter((ds) => ds.id !== 'none').map((ds) => (
                    <button
                      key={ds.id}
                      onClick={() => {
                        props.onApplyTheme(buildThemeFromDrawingStyle(ds.id));
                        setOpenMenu(null);
                      }}
                      className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-full hover:bg-[#f2f0f0] dark:hover:bg-slate-800 transition-colors"
                    >
                      <span className="text-[11px] font-medium text-[#1f1f1f] dark:text-slate-100 truncate">
                        {ds.labelEn}
                      </span>
                      <span className="flex items-center gap-0.5 shrink-0">
                        {[ds.bg, ds.surface, ds.accent, ds.secondaryAccent].map((c, i) => (
                          <span
                            key={i}
                            className="w-3 h-3 rounded-sm ring-1 ring-black/10"
                            style={{ backgroundColor: c }}
                          />
                        ))}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => setOpenMenu((m) => (m === 'design_explainer' ? null : 'design_explainer'))}
                className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 border border-indigo-200 dark:border-indigo-800/60 font-medium whitespace-nowrap transition-colors"
                title="Explainer Video Channel Themes"
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                <span>Explainer</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'design_explainer' && (
                <div className="fixed mt-1.5 w-72 max-h-80 overflow-y-auto rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-2.5 z-50 space-y-1">
                  <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                    Explainer Channel Themes
                  </div>
                  {EXPLAINER_CHANNEL_STYLES.filter((ch) => ch.id !== 'none').map((ch) => (
                    <button
                      key={ch.id}
                      onClick={() => {
                        props.onApplyTheme(buildThemeFromExplainerChannel(ch.id));
                        setOpenMenu(null);
                      }}
                      className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-full hover:bg-[#f2f0f0] dark:hover:bg-slate-800 transition-colors"
                    >
                      <span className="text-[11px] font-medium text-[#1f1f1f] dark:text-slate-100 truncate">
                        {ch.labelEn}
                      </span>
                      <span className="flex items-center gap-0.5 shrink-0">
                        {[ch.bgStart, ch.surface, ch.accent, ch.secondaryAccent].map((c, i) => (
                          <span
                            key={i}
                            className="w-3 h-3 rounded-sm ring-1 ring-black/10"
                            style={{ backgroundColor: c }}
                          />
                        ))}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => setOpenMenu((m) => (m === 'design_fonts' ? null : 'design_fonts'))}
                className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card font-medium whitespace-nowrap transition-colors"
                title="Theme Font Pairings"
              >
                <Type className="w-3.5 h-3.5" />
                <span>Fonts</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'design_fonts' && (
                <div className="fixed mt-1.5 w-72 max-h-80 overflow-y-auto rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-2.5 z-50 space-y-1">
                  <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#737373]">
                    Heading + Body Font Pairs
                  </div>
                  {DESIGN_FONT_PAIRS.map((pair) => {
                    const isActive =
                      presentation.theme.headingFont === pair.headingFont &&
                      presentation.theme.bodyFont === pair.bodyFont;
                    return (
                      <button
                        key={pair.id}
                        onClick={() => {
                          props.onApplyDesignFontPair(pair);
                          setOpenMenu(null);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-[14px] flex items-center justify-between gap-2 transition-colors ${
                          isActive
                            ? 'bg-[#9dd2ff] text-black'
                            : 'hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-[#1f1f1f] dark:text-slate-100'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-[12px] font-semibold truncate" style={{ fontFamily: pair.headingFont }}>
                            {pair.name}
                          </div>
                          <div className="text-[10px] opacity-75 truncate" style={{ fontFamily: pair.bodyFont }}>
                            {pair.headingFont} / {pair.bodyFont}
                          </div>
                        </div>
                        {pair.tag && (
                          <span className="px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/10 text-[10px] font-medium shrink-0">
                            {pair.tag}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => setOpenMenu((m) => (m === 'design_effects' ? null : 'design_effects'))}
                className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card font-medium whitespace-nowrap transition-colors"
                title="Global Card & Shape Effects"
              >
                <Box className="w-3.5 h-3.5" />
                <span>Effects</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'design_effects' && (
                <div className="fixed mt-1.5 w-64 rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-2.5 z-50 space-y-1">
                  <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#737373]">
                    Shape &amp; Surface Effects
                  </div>
                  {DESIGN_EFFECT_STYLES.map((eff) => (
                    <button
                      key={eff.id}
                      onClick={() => {
                        props.onApplyDesignEffectStyle(eff);
                        setOpenMenu(null);
                      }}
                      className="w-full text-left px-3 py-2 rounded-[14px] hover:bg-[#f2f0f0] dark:hover:bg-slate-800 transition-colors"
                    >
                      <div className="text-[12px] font-medium text-[#1f1f1f] dark:text-slate-100">{eff.name}</div>
                      <div className="text-[10px] text-[#737373]">{eff.description}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => setOpenMenu((m) => (m === 'design_bg' ? null : 'design_bg'))}
                className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card font-medium whitespace-nowrap transition-colors"
                title="Background Styles & Format Background"
              >
                <PaintBucket className="w-3.5 h-3.5 text-[#0b57d0]" />
                <span>Background Styles</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'design_bg' && (
                <div className="fixed mt-1.5 w-72 rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-3 z-50 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#737373]">
                      Background Presets
                    </span>
                    <label className="inline-flex items-center gap-1 text-[11px] font-medium cursor-pointer text-[#1f1f1f] dark:text-slate-200">
                      <input
                        type="checkbox"
                        checked={applyBgAllFlag}
                        onChange={(e) => setApplyBgAllFlag(e.target.checked)}
                        className="accent-[#0b57d0]"
                      />
                      <span>Apply All</span>
                    </label>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {getThemeBackgroundStyles(presentation.theme).map((bg) => (
                      <button
                        key={bg.id}
                        onClick={() => {
                          props.onApplyDesignBackgroundStyle(bg, applyBgAllFlag);
                          setOpenMenu(null);
                        }}
                        className="h-14 rounded-[12px] p-1.5 flex items-end ring-1 ring-black/15 dark:ring-slate-700 hover:ring-2 hover:ring-[#0b57d0] transition-all"
                        style={{
                          backgroundColor: bg.backgroundColor,
                          backgroundImage: bg.backgroundGradient,
                        }}
                      >
                        <span
                          className={`text-[10px] font-medium truncate ${
                            bg.isDark ? 'text-white' : 'text-slate-800'
                          }`}
                        >
                          {bg.name}
                        </span>
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => {
                      setOpenMenu(null);
                      props.onOpenFormatBackground();
                    }}
                    className="w-full py-1.5 px-3 rounded-full bg-[#f2f0f0] dark:bg-slate-800 hover:bg-[#9dd2ff] hover:text-black text-[11px] font-medium transition-colors"
                  >
                    Format Background Panel...
                  </button>
                </div>
              )}
            </div>

            <Divider />

            {/* Slides Group: Layout & Slide Size */}
            <div className="relative">
              <button
                onClick={() => setOpenMenu((m) => (m === 'design_layout' ? null : 'design_layout'))}
                className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card font-medium whitespace-nowrap transition-colors"
                title="Change Current Slide Layout"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Layout</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'design_layout' && (
                <div className="fixed mt-1.5 w-64 max-h-80 overflow-y-auto rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-2.5 z-50 space-y-1">
                  <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#737373]">
                    Apply Layout to Current Slide
                  </div>
                  {SLIDE_LAYOUTS.map((l) => (
                    <button
                      key={l.id}
                      onClick={() => {
                        props.onApplyLayoutToActive(l.id);
                        setOpenMenu(null);
                      }}
                      className={`w-full text-left px-3 py-1.5 rounded-[12px] transition-colors ${
                        activeSlide.layout === l.id
                          ? 'bg-[#9dd2ff] text-black'
                          : 'hover:bg-[#f2f0f0] dark:hover:bg-slate-800'
                      }`}
                    >
                      <div className="text-[11px] font-medium">{l.label}</div>
                      <div className="text-[10px] opacity-70 truncate">{l.description}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => setOpenMenu((m) => (m === 'design_size' ? null : 'design_size'))}
                className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card font-medium whitespace-nowrap transition-colors"
                title="Slide Size & Magic Resize"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>
                  Slide Size ({presentation.dimensions.aspectRatio === 'custom' ? `${presentation.dimensions.width}×${presentation.dimensions.height}` : presentation.dimensions.aspectRatio})
                </span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'design_size' && (
                <div className="fixed mt-1.5 w-60 rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-2 z-50 space-y-1">
                  <button
                    onClick={() => {
                      props.onChangeAspectRatio('16:9');
                      setOpenMenu(null);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-full text-[11px] font-medium ${
                      presentation.dimensions.aspectRatio === '16:9'
                        ? 'bg-[#9dd2ff] text-black'
                        : 'hover:bg-[#f2f0f0] dark:hover:bg-slate-800'
                    }`}
                  >
                    Widescreen (16:9 · 960×540)
                  </button>
                  <button
                    onClick={() => {
                      props.onChangeAspectRatio('4:3');
                      setOpenMenu(null);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-full text-[11px] font-medium ${
                      presentation.dimensions.aspectRatio === '4:3'
                        ? 'bg-[#9dd2ff] text-black'
                        : 'hover:bg-[#f2f0f0] dark:hover:bg-slate-800'
                    }`}
                  >
                    Standard (4:3 · 960×720)
                  </button>
                  <button
                    onClick={() => {
                      setOpenMenu(null);
                      props.onOpenCustomSizeModal();
                    }}
                    className="w-full text-left px-3 py-2 rounded-full text-[11px] font-medium text-[#0b57d0] hover:bg-[#f2f0f0] dark:hover:bg-slate-800"
                  >
                    Custom Slide Size / Magic Resize...
                  </button>
                </div>
              )}
            </div>

            <Divider />

            <RibbonBtn icon={<LayoutTemplate className="w-3.5 h-3.5" />} label="Templates" onClick={props.onOpenTemplatesModal} />
            <RibbonBtn icon={<Sparkles className="w-3.5 h-3.5 text-[#0b57d0]" />} label="Smart Remix" onClick={props.onOpenSmartRemix} />
            <RibbonBtn icon={<Palette className="w-3.5 h-3.5 text-[#0b57d0]" />} label="Brand Color Sync" onClick={props.onOpenStyleSync} />
            <RibbonBtn
              icon={<Ruler className="w-3.5 h-3.5" />}
              label={showRulers ? 'Rulers On' : 'Rulers'}
              active={showRulers}
              onClick={props.onToggleRulers}
            />
            <RibbonBtn icon={<Hash className="w-3.5 h-3.5" />} label="Header & Footer" onClick={props.onOpenHeaderFooter} />
          </>
        )}

        {activeTab === 'transitions' && (
          <>
            {/* Preview */}
            <RibbonBtn
              icon={<Play className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />}
              label="Preview"
              disabled={activeSlide.transition.kind === 'none'}
              onClick={props.onPreviewTransition}
            />
            <Divider />

            {/* Transition to This Slide Gallery */}
            {QUICK_RIBBON_TRANSITIONS.map((kind) => {
              const preset = getTransitionPreset(kind);
              const isSelected = activeSlide.transition.kind === kind;
              return (
                <button
                  key={kind}
                  onClick={() => selectTransitionKind(kind)}
                  className={`inline-flex items-center gap-1 px-2.5 h-8 rounded-full text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-[#9dd2ff] text-black dark:bg-sky-400 dark:text-slate-950'
                      : 'bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card'
                  }`}
                >
                  <span>{preset.label}</span>
                </button>
              );
            })}

            {/* More Transitions Dropdown (Subtle / Exciting / Dynamic Content) */}
            <div className="relative">
              <button
                onClick={() => setOpenMenu((m) => (m === 'trans_gallery' ? null : 'trans_gallery'))}
                className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card font-medium whitespace-nowrap transition-colors"
                title="All Subtle, Exciting & Dynamic Transitions"
              >
                <span>More</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'trans_gallery' && (
                <div className="fixed mt-1.5 w-80 max-h-96 overflow-y-auto rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-3 z-50 space-y-3">
                  {(['subtle', 'exciting', 'dynamic'] as const).map((cat) => (
                    <div key={cat} className="space-y-1.5">
                      <div className="px-2 text-[10px] font-bold uppercase tracking-wider text-[#0b57d0] dark:text-sky-400">
                        {cat === 'dynamic' ? 'Dynamic Content' : `${cat} Transitions`}
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {TRANSITION_CATALOG.filter((t) => t.category === cat).map((preset) => (
                          <button
                            key={preset.kind}
                            onClick={() => selectTransitionKind(preset.kind)}
                            className={`px-2.5 py-1.5 rounded-full text-[11px] font-medium truncate transition-colors ${
                              activeSlide.transition.kind === preset.kind
                                ? 'bg-[#9dd2ff] text-black'
                                : 'bg-[#f2f0f0] dark:bg-slate-800 hover:bg-[#e5e2e2] text-[#1f1f1f] dark:text-slate-200'
                            }`}
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Effect Options (Direction / Variant) */}
            <div className="relative">
              <button
                disabled={activeTransPreset.directions.length === 0}
                onClick={() => setOpenMenu((m) => (m === 'trans_options' ? null : 'trans_options'))}
                className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card font-medium whitespace-nowrap disabled:opacity-35 transition-colors"
                title="Transition Direction & Effect Options"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#0b57d0]" />
                <span>Effect Options</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'trans_options' && activeTransPreset.directions.length > 0 && (
                <div className="fixed mt-1.5 w-52 rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-2.5 z-50 space-y-1">
                  <div className="px-2 text-[10px] font-semibold uppercase text-[#737373]">
                    {activeTransPreset.label} Options
                  </div>
                  {activeTransPreset.directions.map((d) => {
                    const currentDir = normalizeTransitionDirection(
                      activeSlide.transition.kind,
                      activeSlide.transition.direction
                    );
                    return (
                      <button
                        key={d.id}
                        onClick={() => {
                          props.onUpdateSlideTransition({ direction: d.id as TransitionDirection });
                          setOpenMenu(null);
                          props.onPreviewTransition();
                        }}
                        className={`w-full text-left px-3 py-1.5 rounded-full text-[11px] font-medium transition-colors ${
                          currentDir === d.id
                            ? 'bg-[#9dd2ff] text-black'
                            : 'hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-[#1f1f1f] dark:text-slate-200'
                        }`}
                      >
                        {d.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <Divider />

            {/* Timing Group: Sound, Duration, Apply To All, Advance Slide */}
            <div className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 elevation-card shrink-0">
              <Volume2 className="w-3 h-3 text-[#737373]" />
              <span className="text-[11px] text-[#737373]">Sound:</span>
              <select
                value={activeSlide.transition.sound ?? 'none'}
                onChange={(e) => {
                  const sound = e.target.value as TransitionSound;
                  props.onUpdateSlideTransition({ sound });
                  playTransitionSound(sound);
                }}
                className="bg-transparent text-[11px] font-medium outline-none cursor-pointer"
              >
                {TRANSITION_SOUNDS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            <label className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 elevation-card shrink-0">
              <Clock className="w-3 h-3 text-[#737373]" />
              <span className="text-[11px] text-[#737373]">Duration:</span>
              <input
                type="number"
                step={0.25}
                min={0.1}
                max={10}
                value={Number(((activeSlide.transition.durationMs || 500) / 1000).toFixed(2))}
                onChange={(e) =>
                  props.onUpdateSlideTransition({
                    durationMs: Math.max(100, Math.round((Number(e.target.value) || 0.5) * 1000)),
                  })
                }
                className="w-12 bg-transparent font-mono tabular-nums text-[11px] text-right outline-none"
              />
              <span className="text-[10px] text-[#737373]">s</span>
            </label>

            <RibbonBtn
              icon={<Palette className="w-3.5 h-3.5" />}
              label="Apply To All"
              onClick={props.onApplyTransitionAll}
            />

            <Divider />

            <div className="inline-flex items-center gap-2.5 px-3 h-8 rounded-full bg-white dark:bg-slate-800 elevation-card shrink-0">
              <label className="inline-flex items-center gap-1 cursor-pointer text-[11px] font-medium whitespace-nowrap">
                <input
                  type="checkbox"
                  checked={activeSlide.transition.advanceOnClick !== false}
                  onChange={(e) => props.onUpdateSlideTransition({ advanceOnClick: e.target.checked })}
                  className="accent-[#0b57d0] rounded cursor-pointer"
                />
                <span>On Mouse Click</span>
              </label>

              <span className="h-3.5 w-px bg-black/10 dark:bg-slate-700" />

              <label className="inline-flex items-center gap-1 cursor-pointer text-[11px] font-medium whitespace-nowrap">
                <input
                  type="checkbox"
                  checked={Boolean(activeSlide.transition.autoAdvanceAfterMs && activeSlide.transition.autoAdvanceAfterMs > 0)}
                  onChange={(e) =>
                    props.onUpdateSlideTransition({
                      autoAdvanceAfterMs: e.target.checked
                        ? activeSlide.transition.autoAdvanceAfterMs && activeSlide.transition.autoAdvanceAfterMs > 0
                          ? activeSlide.transition.autoAdvanceAfterMs
                          : 3000
                        : 0,
                    })
                  }
                  className="accent-[#0b57d0] rounded cursor-pointer"
                />
                <span>After:</span>
              </label>
              <input
                type="number"
                step={0.5}
                min={0}
                max={120}
                value={Number(((activeSlide.transition.autoAdvanceAfterMs || 0) / 1000).toFixed(1))}
                onChange={(e) =>
                  props.onUpdateSlideTransition({
                    autoAdvanceAfterMs: Math.max(0, Math.round((Number(e.target.value) || 0) * 1000)),
                  })
                }
                className="w-11 bg-[#f2f0f0] dark:bg-slate-700 rounded-full px-1.5 py-0.5 font-mono tabular-nums text-[11px] text-right outline-none"
                title="Auto-advance slide after seconds"
              />
              <span className="text-[10px] text-[#737373]">s</span>
            </div>
          </>
        )}

        {activeTab === 'animations' && (
          <>
            {/* Preview */}
            <RibbonBtn
              icon={<Play className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />}
              label="Preview"
              onClick={props.onPreviewAnimations}
            />
            <Divider />

            {/* Quick Animation Gallery */}
            {QUICK_RIBBON_ANIMATIONS.map((kind) => {
              const preset = getAnimationPreset(kind);
              const isMatch =
                activeAnimKind === kind ||
                (kind === 'fly_in' && (activeAnimKind === 'fly_in_left' || activeAnimKind === 'fly_in_up'));
              return (
                <button
                  key={kind}
                  disabled={!selectedElement}
                  onClick={() => {
                    props.onSetElementAnimationKind(kind);
                    setOpenMenu(null);
                  }}
                  className={`inline-flex items-center gap-1 px-2.5 h-8 rounded-full text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors disabled:opacity-35 ${
                    isMatch
                      ? 'bg-[#9dd2ff] text-black dark:bg-sky-400 dark:text-slate-950'
                      : 'bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card'
                  }`}
                >
                  <Star
                    className={`w-3 h-3 ${
                      kind === 'none' ? 'text-slate-400' : 'text-emerald-600 dark:text-emerald-400'
                    }`}
                  />
                  <span>{preset.label}</span>
                </button>
              );
            })}

            {/* More Effects (Entrance / Emphasis / Exit) */}
            <div className="relative">
              <button
                disabled={!selectedElement}
                onClick={() => setOpenMenu((m) => (m === 'anim_gallery' ? null : 'anim_gallery'))}
                className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card font-medium whitespace-nowrap disabled:opacity-35 transition-colors"
                title="More Entrance, Emphasis & Exit Animations"
              >
                <span>Effects</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'anim_gallery' && (
                <div className="fixed mt-1.5 w-80 max-h-96 overflow-y-auto rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-3 z-50 space-y-3">
                  {(['entrance', 'emphasis', 'exit'] as const).map((cat) => (
                    <div key={cat} className="space-y-1.5">
                      <div
                        className={`px-2 text-[10px] font-bold uppercase tracking-wider ${
                          cat === 'entrance'
                            ? 'text-emerald-600'
                            : cat === 'emphasis'
                              ? 'text-amber-600'
                              : 'text-rose-600'
                        }`}
                      >
                        {cat} Effects
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {ANIMATION_CATALOG.filter((a) => a.category === cat).map((preset) => (
                          <button
                            key={preset.kind}
                            onClick={() => {
                              props.onSetElementAnimationKind(preset.kind);
                              setOpenMenu(null);
                            }}
                            className={`px-2.5 py-1.5 rounded-full text-[11px] font-medium truncate transition-colors ${
                              activeAnimKind === preset.kind
                                ? 'bg-[#9dd2ff] text-black'
                                : 'bg-[#f2f0f0] dark:bg-slate-800 hover:bg-[#e5e2e2] text-[#1f1f1f] dark:text-slate-200'
                            }`}
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Effect Options (Direction, Easing, Repeat) */}
            <div className="relative">
              <button
                disabled={!hasActiveAnim}
                onClick={() => setOpenMenu((m) => (m === 'effect_options' ? null : 'effect_options'))}
                className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card font-medium whitespace-nowrap disabled:opacity-35 transition-colors"
                title="Direction, Easing & Repeat Options"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#0b57d0]" />
                <span>Effect Options</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'effect_options' && selectedAnim && (
                <div className="fixed mt-1.5 w-64 rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-3 z-50 space-y-3">
                  {activeAnimPreset.directions.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-semibold uppercase text-[#737373]">Direction</div>
                      <div className="grid grid-cols-2 gap-1">
                        {activeAnimPreset.directions.map((d) => (
                          <button
                            key={d.id}
                            onClick={() => {
                              props.onUpdateElementAnimation({ direction: d.id as AnimationDirection });
                              setOpenMenu(null);
                            }}
                            className={`px-2.5 py-1.5 rounded-full text-[11px] font-medium truncate ${
                              (selectedAnim.direction ?? activeAnimPreset.defaultDirection) === d.id
                                ? 'bg-[#9dd2ff] text-black'
                                : 'bg-[#f2f0f0] dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200'
                            }`}
                          >
                            {d.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <div className="text-[10px] font-semibold uppercase text-[#737373]">Easing Curve</div>
                    <div className="grid grid-cols-2 gap-1">
                      {EASING_OPTIONS.map((ease) => (
                        <button
                          key={ease.id}
                          onClick={() => {
                            props.onUpdateElementAnimation({ easing: ease.id as AnimationEasing });
                            setOpenMenu(null);
                          }}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-medium ${
                            (selectedAnim.easing ?? 'smooth') === ease.id
                              ? 'bg-[#9dd2ff] text-black'
                              : 'bg-[#f2f0f0] dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200'
                          }`}
                        >
                          {ease.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-[10px] font-semibold uppercase text-[#737373]">Repeat</div>
                    <div className="grid grid-cols-4 gap-1">
                      {[
                        { v: 1, l: '1×' },
                        { v: 2, l: '2×' },
                        { v: 3, l: '3×' },
                        { v: 0, l: 'Loop' },
                      ].map((r) => (
                        <button
                          key={r.v}
                          onClick={() => {
                            props.onUpdateElementAnimation({ repeatCount: r.v });
                            setOpenMenu(null);
                          }}
                          className={`py-1 rounded-full text-[11px] font-medium ${
                            (selectedAnim.repeatCount ?? 1) === r.v
                              ? 'bg-[#9dd2ff] text-black'
                              : 'bg-[#f2f0f0] dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200'
                          }`}
                        >
                          {r.l}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Divider />

            {/* Advanced Animation: Add Animation, Animation Pane, Trigger, Animation Painter */}
            <div className="relative">
              <button
                disabled={!selectedElement}
                onClick={() => setOpenMenu((m) => (m === 'add_animation' ? null : 'add_animation'))}
                className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card font-medium whitespace-nowrap disabled:opacity-35 transition-colors"
                title="Stack an additional animation (Emphasis/Exit) onto this object"
              >
                <PlusCircle className="w-3.5 h-3.5 text-emerald-600" />
                <span>Add Animation</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'add_animation' && (
                <div className="fixed mt-1.5 w-72 max-h-80 overflow-y-auto rounded-[24px] bg-white dark:bg-slate-900 elevation-pill p-3 z-50 space-y-2">
                  <div className="px-2 text-[11px] font-medium text-[#737373]">
                    Stack Extra Animation on Object
                  </div>
                  {(['emphasis', 'exit', 'entrance'] as const).map((cat) => (
                    <div key={cat} className="space-y-1">
                      <div className="px-2 text-[10px] font-bold uppercase text-[#737373]">{cat}</div>
                      <div className="grid grid-cols-2 gap-1">
                        {ANIMATION_CATALOG.filter((a) => a.category === cat).map((preset) => (
                          <button
                            key={preset.kind}
                            onClick={() => {
                              if (preset.kind !== 'none') {
                                props.onAddElementAnimation(preset.kind);
                              }
                              setOpenMenu(null);
                            }}
                            className="px-2.5 py-1.5 rounded-full bg-[#f2f0f0] dark:bg-slate-800 hover:bg-[#9dd2ff] hover:text-black text-[11px] font-medium truncate text-left"
                          >
                            + {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <RibbonBtn
              icon={<Layers className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />}
              label="Animation Pane"
              active={showAnimationPane}
              onClick={props.onToggleAnimationPane}
            />

            <RibbonBtn
              icon={<Paintbrush className="w-3.5 h-3.5" />}
              label={animationPainterActive ? 'Painting...' : 'Anim Painter'}
              active={animationPainterActive}
              disabled={(!hasActiveAnim) && !animationPainterActive}
              onClick={props.onToggleAnimationPainter}
            />

            <Divider />

            {/* Timing Group: Start / Trigger, Duration (s), Delay (s), Reorder */}
            <div className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 elevation-card shrink-0">
              <Zap className="w-3 h-3 text-amber-500" />
              <span className="text-[11px] text-[#737373]">Start:</span>
              <select
                disabled={!hasActiveAnim}
                value={selectedAnim?.trigger ?? 'with_previous'}
                onChange={(e) =>
                  props.onUpdateElementAnimation({ trigger: e.target.value as AnimationTrigger })
                }
                className="bg-transparent text-[11px] font-medium outline-none disabled:opacity-40 cursor-pointer"
              >
                {TRIGGER_OPTIONS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            <label className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 elevation-card shrink-0">
              <Clock className="w-3 h-3 text-[#737373]" />
              <span className="text-[11px] text-[#737373]">Dur:</span>
              <input
                type="number"
                step={0.1}
                min={0.1}
                max={10}
                disabled={!hasActiveAnim}
                value={selectedAnim ? Number((selectedAnim.durationMs / 1000).toFixed(2)) : 0.5}
                onChange={(e) =>
                  props.onUpdateElementAnimation({
                    durationMs: Math.max(100, Math.round((Number(e.target.value) || 0.4) * 1000)),
                  })
                }
                className="w-12 bg-transparent font-mono tabular-nums text-[11px] text-right outline-none disabled:opacity-40"
              />
              <span className="text-[10px] text-[#737373]">s</span>
            </label>

            <label className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 elevation-card shrink-0">
              <span className="text-[11px] text-[#737373]">Delay:</span>
              <input
                type="number"
                step={0.1}
                min={0}
                max={15}
                disabled={!hasActiveAnim}
                value={selectedAnim ? Number((selectedAnim.delayMs / 1000).toFixed(2)) : 0}
                onChange={(e) =>
                  props.onUpdateElementAnimation({
                    delayMs: Math.max(0, Math.round((Number(e.target.value) || 0) * 1000)),
                  })
                }
                className="w-12 bg-transparent font-mono tabular-nums text-[11px] text-right outline-none disabled:opacity-40"
              />
              <span className="text-[10px] text-[#737373]">s</span>
            </label>

            <RibbonBtn
              icon={<ChevronUp className="w-3.5 h-3.5" />}
              label="Move Earlier"
              disabled={!hasActiveAnim || !canReorderAnimationEarlier}
              onClick={() => props.onReorderSelectedAnimation('earlier')}
            />
            <RibbonBtn
              icon={<ChevronDown className="w-3.5 h-3.5" />}
              label="Move Later"
              disabled={!hasActiveAnim || !canReorderAnimationLater}
              onClick={() => props.onReorderSelectedAnimation('later')}
            />
          </>
        )}

        {activeTab === 'slideshow' && (
          <>
            {/* Group 1: Start Slide Show */}
            <RibbonBtn
              icon={<Play className="w-3.5 h-3.5 text-emerald-600" />}
              label="From Beginning"
              onClick={() => props.onStartSlideshow(true, slideshowSettings.usePresenterView)}
            />
            <RibbonBtn
              icon={<PresentationIcon className="w-3.5 h-3.5 text-[#0b57d0]" />}
              label="From Current Slide"
              onClick={() => props.onStartSlideshow(false, slideshowSettings.usePresenterView)}
            />

            <div className="relative">
              <button
                onClick={() => {
                  if (openMenu !== 'ss_custom_show') {
                    setCustomShowSlideIds(
                      customShowSlideIds.length > 0
                        ? customShowSlideIds
                        : presentation.slides.map((s) => s.id)
                    );
                  }
                  setOpenMenu(openMenu === 'ss_custom_show' ? null : 'ss_custom_show');
                }}
                className={`inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full font-medium transition-colors whitespace-nowrap shrink-0 ${
                  openMenu === 'ss_custom_show' || slideshowSettings.rangeMode === 'custom'
                    ? 'bg-[#9dd2ff] text-black'
                    : 'bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 text-[#1f1f1f] dark:text-slate-200 elevation-card'
                }`}
              >
                <Layers className="w-3.5 h-3.5 text-[#0b57d0]" /> Custom Slide Show <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'ss_custom_show' && (
                <div className="absolute left-0 top-9 w-80 bg-white dark:bg-slate-900 rounded-2xl elevation-float p-3 z-50 border border-slate-200 dark:border-slate-800 space-y-2.5">
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-[#737373]">
                    Saved Custom Shows
                  </div>
                  {customShows.length === 0 ? (
                    <div className="text-xs text-[#737373] py-1">
                      No custom slide shows yet. Pick slides below to create one.
                    </div>
                  ) : (
                    <div className="space-y-1 max-h-32 overflow-y-auto">
                      {customShows.map((cs) => (
                        <div
                          key={cs.id}
                          className="flex items-center justify-between gap-1 px-2.5 py-1.5 rounded-xl bg-[#f2f0f0]/70 dark:bg-slate-800"
                        >
                          <button
                            onClick={() => {
                              props.onUpdateSlideshowSettings({
                                rangeMode: 'custom',
                                activeCustomShowId: cs.id,
                              });
                              setOpenMenu(null);
                              props.onStartSlideshow(true, slideshowSettings.usePresenterView, {
                                customShowId: cs.id,
                              });
                            }}
                            className="flex-1 text-left text-xs font-medium text-[#1f1f1f] dark:text-slate-100 hover:text-[#0b57d0] truncate"
                          >
                            {cs.name} ({cs.slideIds.length} slides)
                          </button>
                          <button
                            onClick={() => props.onDeleteCustomShow(cs.id)}
                            className="p-1 rounded-full hover:bg-rose-100 dark:hover:bg-rose-900/40 text-rose-600"
                            title="Delete Custom Show"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="border-t border-slate-200 dark:border-slate-800 pt-2 space-y-2">
                    <div className="text-[11px] font-semibold uppercase tracking-wide text-[#737373]">
                      Create Custom Show
                    </div>
                    <input
                      type="text"
                      value={customShowName}
                      onChange={(e) => setCustomShowName(e.target.value)}
                      placeholder="Custom show name"
                      className="w-full h-7 px-2.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 outline-none"
                    />
                    <div className="max-h-32 overflow-y-auto space-y-1 pr-1">
                      {presentation.slides.map((s, sIdx) => {
                        const checked = customShowSlideIds.includes(s.id);
                        return (
                          <label
                            key={s.id}
                            className="flex items-center gap-2 text-xs px-1.5 py-1 rounded hover:bg-[#f2f0f0] dark:hover:bg-slate-800 cursor-pointer"
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                setCustomShowSlideIds((prev) =>
                                  prev.includes(s.id)
                                    ? prev.filter((id) => id !== s.id)
                                    : [...prev, s.id]
                                )
                              }
                            />
                            <span className="truncate">
                              {sIdx + 1}. {s.title}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        disabled={customShowSlideIds.length === 0}
                        onClick={() => {
                          const newId = props.onSaveCustomShow(
                            customShowName.trim() || 'Custom Show',
                            customShowSlideIds
                          );
                          props.onUpdateSlideshowSettings({
                            rangeMode: 'custom',
                            activeCustomShowId: newId,
                          });
                          setOpenMenu(null);
                          props.onStartSlideshow(true, slideshowSettings.usePresenterView, {
                            customShowId: newId,
                          });
                        }}
                        className="flex-1 h-7 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black font-medium text-xs disabled:opacity-40"
                      >
                        Create & Start
                      </button>
                      <button
                        disabled={customShowSlideIds.length === 0}
                        onClick={() => {
                          props.onSaveCustomShow(
                            customShowName.trim() || 'Custom Show',
                            customShowSlideIds
                          );
                          setOpenMenu(null);
                        }}
                        className="px-3 h-7 rounded-full bg-[#f2f0f0] dark:bg-slate-800 text-xs font-medium disabled:opacity-40"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Divider />

            {/* Group 2: Set Up */}
            <div className="relative">
              <button
                onClick={() => setOpenMenu(openMenu === 'ss_setup' ? null : 'ss_setup')}
                className={`inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full font-medium transition-colors whitespace-nowrap shrink-0 ${
                  openMenu === 'ss_setup' || slideshowSettings.loopUntilEsc || slideshowSettings.rangeMode !== 'all'
                    ? 'bg-[#9dd2ff] text-black'
                    : 'bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 text-[#1f1f1f] dark:text-slate-200 elevation-card'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#0b57d0]" /> Set Up Slide Show <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'ss_setup' && (
                <div className="absolute left-0 top-9 w-80 bg-white dark:bg-slate-900 rounded-2xl elevation-float p-3.5 z-50 border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-[#737373]">
                    Show Slides
                  </div>
                  <div className="space-y-1.5">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="ss-range"
                        checked={slideshowSettings.rangeMode === 'all'}
                        onChange={() => props.onUpdateSlideshowSettings({ rangeMode: 'all' })}
                      />
                      <span>All slides ({presentation.slides.length})</span>
                    </label>
                    <div className="flex items-center gap-2">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="ss-range"
                          checked={slideshowSettings.rangeMode === 'range'}
                          onChange={() =>
                            props.onUpdateSlideshowSettings({
                              rangeMode: 'range',
                              rangeFrom: Math.max(1, slideshowSettings.rangeFrom || 1),
                              rangeTo: Math.min(
                                presentation.slides.length,
                                Math.max(slideshowSettings.rangeFrom || 1, slideshowSettings.rangeTo || presentation.slides.length)
                              ),
                            })
                          }
                        />
                        <span>From:</span>
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={presentation.slides.length}
                        value={slideshowSettings.rangeFrom}
                        onChange={(e) =>
                          props.onUpdateSlideshowSettings({
                            rangeMode: 'range',
                            rangeFrom: Math.max(1, Math.min(presentation.slides.length, Number(e.target.value) || 1)),
                          })
                        }
                        className="w-14 h-6 px-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-center"
                      />
                      <span>To:</span>
                      <input
                        type="number"
                        min={1}
                        max={presentation.slides.length}
                        value={Math.min(presentation.slides.length, slideshowSettings.rangeTo)}
                        onChange={(e) =>
                          props.onUpdateSlideshowSettings({
                            rangeMode: 'range',
                            rangeTo: Math.max(1, Math.min(presentation.slides.length, Number(e.target.value) || 1)),
                          })
                        }
                        className="w-14 h-6 px-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-center"
                      />
                    </div>
                    {customShows.length > 0 && (
                      <div className="flex items-center gap-2">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="ss-range"
                            checked={slideshowSettings.rangeMode === 'custom'}
                            onChange={() =>
                              props.onUpdateSlideshowSettings({
                                rangeMode: 'custom',
                                activeCustomShowId: slideshowSettings.activeCustomShowId ?? customShows[0].id,
                              })
                            }
                          />
                          <span>Custom:</span>
                        </label>
                        <select
                          value={slideshowSettings.activeCustomShowId ?? customShows[0].id}
                          onChange={(e) =>
                            props.onUpdateSlideshowSettings({
                              rangeMode: 'custom',
                              activeCustomShowId: e.target.value,
                            })
                          }
                          className="flex-1 h-6 px-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                        >
                          {customShows.map((cs) => (
                            <option key={cs.id} value={cs.id}>
                              {cs.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>

                  <div className="border-t border-slate-200 dark:border-slate-800 pt-2.5 space-y-1.5">
                    <div className="text-[11px] font-semibold uppercase tracking-wide text-[#737373]">
                      Show Options
                    </div>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={slideshowSettings.loopUntilEsc}
                        onChange={(e) => props.onUpdateSlideshowSettings({ loopUntilEsc: e.target.checked })}
                      />
                      <span>Loop continuously until 'Esc'</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={slideshowSettings.showWithoutNarration}
                        onChange={(e) =>
                          props.onUpdateSlideshowSettings({ showWithoutNarration: e.target.checked })
                        }
                      />
                      <span>Show without narration</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={slideshowSettings.showWithoutAnimation}
                        onChange={(e) =>
                          props.onUpdateSlideshowSettings({ showWithoutAnimation: e.target.checked })
                        }
                      />
                      <span>Show without animation</span>
                    </label>
                  </div>

                  <div className="border-t border-slate-200 dark:border-slate-800 pt-2.5 flex items-center justify-between">
                    <span className="text-[#444746] dark:text-slate-300 font-medium">Pen Color:</span>
                    <div className="flex items-center gap-1.5">
                      {['#EF4444', '#3B82F6', '#10B981', '#FACC15', '#0F172A'].map((c) => (
                        <button
                          key={c}
                          onClick={() => props.onUpdateSlideshowSettings({ penColor: c })}
                          className={`w-5 h-5 rounded-full border-2 ${
                            slideshowSettings.penColor === c
                              ? 'border-[#0b57d0] scale-110'
                              : 'border-slate-300 dark:border-slate-700'
                          }`}
                          style={{ backgroundColor: c }}
                          title={`Default Pen ${c}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <RibbonBtn
              icon={<EyeOff className="w-3.5 h-3.5" />}
              label={activeSlide.hidden ? 'Unhide Slide' : 'Hide Slide'}
              active={Boolean(activeSlide.hidden)}
              onClick={props.onToggleHideSlide}
            />

            <RibbonBtn
              icon={<Clock className="w-3.5 h-3.5 text-[#0b57d0]" />}
              label="Rehearse Timings"
              onClick={() => props.onStartSlideshow(true, false, { mode: 'rehearse' })}
            />

            <div className="relative">
              <button
                onClick={() => setOpenMenu(openMenu === 'ss_record' ? null : 'ss_record')}
                className={`inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full font-medium transition-colors whitespace-nowrap shrink-0 ${
                  openMenu === 'ss_record'
                    ? 'bg-[#9dd2ff] text-black'
                    : 'bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 text-[#1f1f1f] dark:text-slate-200 elevation-card'
                }`}
              >
                <Disc className="w-3.5 h-3.5 text-rose-600" /> Record <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'ss_record' && (
                <div className="absolute left-0 top-9 w-56 bg-white dark:bg-slate-900 rounded-2xl elevation-float p-1.5 z-50 border border-slate-200 dark:border-slate-800 space-y-1 text-xs">
                  <button
                    onClick={() => {
                      setOpenMenu(null);
                      props.onStartSlideshow(false, false, { mode: 'record' });
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-left font-medium"
                  >
                    <Mic className="w-3.5 h-3.5 text-rose-600" /> Record from Current Slide
                  </button>
                  <button
                    onClick={() => {
                      setOpenMenu(null);
                      props.onStartSlideshow(true, false, { mode: 'record' });
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-left font-medium"
                  >
                    <Play className="w-3.5 h-3.5 text-rose-600" /> Record from Beginning
                  </button>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2.5 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 elevation-card text-[11px] whitespace-nowrap shrink-0">
              <label className="inline-flex items-center gap-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={slideshowSettings.playNarrations}
                  onChange={(e) => props.onUpdateSlideshowSettings({ playNarrations: e.target.checked })}
                />
                <span>Play Narrations</span>
              </label>
              <label className="inline-flex items-center gap-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={slideshowSettings.useTimings}
                  onChange={(e) => props.onUpdateSlideshowSettings({ useTimings: e.target.checked })}
                />
                <span>Use Timings</span>
              </label>
              <label className="inline-flex items-center gap-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={slideshowSettings.showMediaControls}
                  onChange={(e) => props.onUpdateSlideshowSettings({ showMediaControls: e.target.checked })}
                />
                <span>Show Media Controls</span>
              </label>
            </div>

            <Divider />

            {/* Group 3: Monitors */}
            <label className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 elevation-card text-xs whitespace-nowrap shrink-0">
              <Monitor className="w-3.5 h-3.5 text-[#0b57d0]" />
              <span className="text-[#444746] dark:text-slate-300">Monitor:</span>
              <select
                value={slideshowSettings.monitorMode}
                onChange={(e) =>
                  props.onUpdateSlideshowSettings({
                    monitorMode: e.target.value as SlideshowSettings['monitorMode'],
                  })
                }
                className="bg-transparent outline-none font-medium text-[#1f1f1f] dark:text-slate-100"
              >
                <option value="automatic">Automatic</option>
                <option value="primary">Primary Monitor</option>
                <option value="projector">Projector (16:9)</option>
              </select>
            </label>

            <label className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 elevation-card text-xs cursor-pointer whitespace-nowrap shrink-0">
              <input
                type="checkbox"
                checked={slideshowSettings.usePresenterView}
                onChange={(e) => props.onUpdateSlideshowSettings({ usePresenterView: e.target.checked })}
              />
              <span>Use Presenter View</span>
            </label>

            <RibbonBtn
              icon={<MonitorPlay className="w-3.5 h-3.5" />}
              label="Launch Presenter View"
              active={slideshowSettings.usePresenterView}
              onClick={() => props.onStartSlideshow(false, true)}
            />
          </>
        )}

        {activeTab === 'view' && (
          <>
            {/* Group 1: Presentation Views */}
            <RibbonBtn
              icon={<LayoutTemplate className="w-3.5 h-3.5 text-[#0b57d0]" />}
              label="Normal"
              active={props.viewMode === 'normal'}
              onClick={() => props.onChangeViewMode('normal')}
            />
            <RibbonBtn
              icon={<FileText className="w-3.5 h-3.5" />}
              label="Outline View"
              active={props.viewMode === 'outline'}
              onClick={() => props.onChangeViewMode('outline')}
            />
            <RibbonBtn
              icon={<LayoutGrid className="w-3.5 h-3.5" />}
              label="Slide Sorter"
              active={props.viewMode === 'sorter'}
              onClick={() => props.onChangeViewMode('sorter')}
            />
            <RibbonBtn
              icon={<StickyNote className="w-3.5 h-3.5" />}
              label="Notes Page"
              active={props.viewMode === 'notes_page'}
              onClick={() => props.onChangeViewMode('notes_page')}
            />
            <RibbonBtn
              icon={<BookOpen className="w-3.5 h-3.5" />}
              label="Reading View"
              active={props.viewMode === 'reading'}
              onClick={() => props.onChangeViewMode('reading')}
            />

            <Divider />

            {/* Group 2: Master Views */}
            <RibbonBtn
              icon={<Layers className="w-3.5 h-3.5 text-[#0b57d0]" />}
              label="Slide Master"
              active={props.viewMode === 'slide_master'}
              onClick={() => props.onChangeViewMode('slide_master')}
            />
            <RibbonBtn
              icon={<Grid className="w-3.5 h-3.5 text-[#0b57d0]" />}
              label="Handout Master"
              active={props.viewMode === 'handout_master'}
              onClick={() => props.onChangeViewMode('handout_master')}
            />
            <RibbonBtn
              icon={<FileText className="w-3.5 h-3.5 text-[#0b57d0]" />}
              label="Notes Master"
              active={props.viewMode === 'notes_master'}
              onClick={() => props.onChangeViewMode('notes_master')}
            />

            <Divider />

            {/* Group 3: Show */}
            <div className="flex items-center gap-2 px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 elevation-card text-[11px] whitespace-nowrap shrink-0">
              <label className="inline-flex items-center gap-1 cursor-pointer">
                <input type="checkbox" checked={showRulers} onChange={props.onToggleRulers} />
                <Ruler className="w-3 h-3 text-[#737373]" />
                <span>Ruler</span>
              </label>
              <label className="inline-flex items-center gap-1 cursor-pointer">
                <input type="checkbox" checked={showGrid} onChange={props.onToggleGrid} />
                <span>Gridlines</span>
              </label>
              <label className="inline-flex items-center gap-1 cursor-pointer">
                <input type="checkbox" checked={props.showGuides} onChange={props.onToggleGuides} />
                <span>Guides</span>
              </label>
            </div>
            <RibbonBtn
              icon={<StickyNote className="w-3.5 h-3.5" />}
              label="Notes"
              active={props.showNotes}
              onClick={props.onToggleNotes}
            />
            <RibbonBtn
              icon={<Layers className="w-3.5 h-3.5 text-[#0b57d0]" />}
              label="Layers Pane"
              active={props.showLayersPane}
              onClick={props.onToggleLayersPane}
            />
            <RibbonBtn
              icon={<ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />}
              label="Deck Health"
              onClick={props.onOpenDeckAudit}
            />
            <RibbonBtn
              icon={<BarChart3 className="w-3.5 h-3.5 text-[#0b57d0]" />}
              label="Insights & Snapshots"
              onClick={props.onOpenDeckInsights}
            />
            <RibbonBtn
              icon={<Film className="w-3.5 h-3.5 text-[#0b57d0]" />}
              label="Storyboard & Script"
              onClick={props.onOpenStoryboard}
            />

            <Divider />

            {/* Group 4: Direction */}
            <div className="relative">
              <button
                onClick={() => setOpenMenu(openMenu === 'view_direction' ? null : 'view_direction')}
                className={`inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full font-medium transition-colors whitespace-nowrap shrink-0 ${
                  openMenu === 'view_direction' || props.viewDirection === 'rtl'
                    ? 'bg-[#9dd2ff] text-black'
                    : 'bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 text-[#1f1f1f] dark:text-slate-200 elevation-card'
                }`}
              >
                <ArrowLeftRight className="w-3.5 h-3.5 text-[#0b57d0]" />
                View Direction ({props.viewDirection.toUpperCase()}) <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'view_direction' && (
                <div className="absolute left-0 top-9 w-48 bg-white dark:bg-slate-900 rounded-2xl elevation-float p-1.5 z-50 border border-slate-200 dark:border-slate-800 space-y-1 text-xs">
                  <button
                    onClick={() => {
                      props.onChangeViewDirection('ltr');
                      setOpenMenu(null);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 ${
                      props.viewDirection === 'ltr' ? 'bg-[#9dd2ff] text-black font-medium' : ''
                    }`}
                  >
                    Left-to-Right (LTR)
                  </button>
                  <button
                    onClick={() => {
                      props.onChangeViewDirection('rtl');
                      setOpenMenu(null);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 ${
                      props.viewDirection === 'rtl' ? 'bg-[#9dd2ff] text-black font-medium' : ''
                    }`}
                  >
                    Right-to-Left (RTL)
                  </button>
                </div>
              )}
            </div>

            <Divider />

            {/* Group 5: Zoom */}
            <div className="relative">
              <button
                onClick={() => setOpenMenu(openMenu === 'view_zoom' ? null : 'view_zoom')}
                className={`inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full font-medium transition-colors whitespace-nowrap shrink-0 ${
                  openMenu === 'view_zoom'
                    ? 'bg-[#9dd2ff] text-black'
                    : 'bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 text-[#1f1f1f] dark:text-slate-200 elevation-card'
                }`}
              >
                <ZoomIn className="w-3.5 h-3.5" /> Zoom ({props.zoom}%) <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'view_zoom' && (
                <div className="absolute left-0 top-9 w-36 bg-white dark:bg-slate-900 rounded-2xl elevation-float p-1.5 z-50 border border-slate-200 dark:border-slate-800 space-y-0.5 text-xs">
                  {ZOOM_PRESETS.map((z) => (
                    <button
                      key={z}
                      onClick={() => {
                        props.onChangeZoom(z);
                        setOpenMenu(null);
                      }}
                      className={`w-full text-left px-3 py-1.5 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 font-mono tabular-nums ${
                        props.zoom === z ? 'bg-[#9dd2ff] text-black font-semibold' : ''
                      }`}
                    >
                      {z}%
                    </button>
                  ))}
                  <button
                    onClick={() => {
                      props.onFitToWindow();
                      setOpenMenu(null);
                    }}
                    className="w-full text-left px-3 py-1.5 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-[#0b57d0] font-medium border-t border-slate-100 dark:border-slate-800 mt-1 pt-1.5"
                  >
                    Fit to Window
                  </button>
                </div>
              )}
            </div>

            <RibbonBtn
              icon={<Maximize2 className="w-3.5 h-3.5 text-[#0b57d0]" />}
              label="Fit to Window"
              onClick={props.onFitToWindow}
            />

            <Divider />

            {/* Group 6: Color/Grayscale */}
            <RibbonBtn
              icon={<Palette className="w-3.5 h-3.5 text-emerald-600" />}
              label="Color"
              active={props.colorDisplayMode === 'color'}
              onClick={() => props.onChangeColorDisplayMode('color')}
            />
            <RibbonBtn
              icon={<Contrast className="w-3.5 h-3.5 text-slate-500" />}
              label="Grayscale"
              active={props.colorDisplayMode === 'grayscale'}
              onClick={() => props.onChangeColorDisplayMode('grayscale')}
            />
            <RibbonBtn
              icon={<Contrast className="w-3.5 h-3.5 text-black dark:text-white" />}
              label="Black and White"
              active={props.colorDisplayMode === 'bw'}
              onClick={() => props.onChangeColorDisplayMode('bw')}
            />
            <label className="inline-flex items-center gap-1.5 px-2 h-8 rounded-lg bg-[#f2f0f0] dark:bg-slate-800 text-[11px] font-medium text-slate-700 dark:text-slate-200 shrink-0">
              <Eye className="w-3.5 h-3.5 text-[#0b57d0]" />
              <select
                aria-label="Colorblind Vision Simulation"
                value={props.colorDisplayMode}
                onChange={(e) => props.onChangeColorDisplayMode(e.target.value as ColorDisplayMode)}
                className="bg-transparent outline-none text-[11px] font-medium cursor-pointer"
              >
                {VISION_SIMULATION_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id} className="text-slate-900 bg-white">
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>

            <Divider />

            {/* Group 7: Window */}
            <RibbonBtn
              icon={<Columns2 className="w-3.5 h-3.5 text-emerald-600" />}
              label={props.hasSplitWindow ? 'Close Split' : 'New Window'}
              active={props.hasSplitWindow}
              onClick={props.onOpenNewSplitWindow}
            />
            <RibbonBtn
              icon={<LayoutGrid className="w-3.5 h-3.5" />}
              label="Arrange All"
              onClick={props.onArrangeAllWindows}
            />
            <RibbonBtn
              icon={<Layers className="w-3.5 h-3.5" />}
              label="Cascade"
              onClick={props.onCascadeWindows}
            />
            <RibbonBtn
              icon={<ArrowLeftRight className="w-3.5 h-3.5" />}
              label="Move Split"
              onClick={props.onToggleMoveSplit}
            />
            <div className="relative">
              <button
                onClick={() => setOpenMenu(openMenu === 'view_switch_win' ? null : 'view_switch_win')}
                className={`inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full font-medium transition-colors whitespace-nowrap shrink-0 ${
                  openMenu === 'view_switch_win'
                    ? 'bg-[#9dd2ff] text-black'
                    : 'bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 text-[#1f1f1f] dark:text-slate-200 elevation-card'
                }`}
              >
                Switch Windows <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'view_switch_win' && (
                <div className="absolute right-0 top-9 w-48 bg-white dark:bg-slate-900 rounded-2xl elevation-float p-1.5 z-50 border border-slate-200 dark:border-slate-800 space-y-1 text-xs">
                  <button
                    onClick={() => {
                      props.onSwitchWindowFocus('normal');
                      setOpenMenu(null);
                    }}
                    className="w-full text-left px-3 py-1.5 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800"
                  >
                    1. Main Slide Window
                  </button>
                  <button
                    onClick={() => {
                      props.onSwitchWindowFocus('split');
                      setOpenMenu(null);
                    }}
                    className="w-full text-left px-3 py-1.5 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800"
                  >
                    2. Split Reference Slide
                  </button>
                  <button
                    onClick={() => {
                      props.onSwitchWindowFocus('outline');
                      setOpenMenu(null);
                    }}
                    className="w-full text-left px-3 py-1.5 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800"
                  >
                    3. Outline Pane
                  </button>
                  <button
                    onClick={() => {
                      props.onSwitchWindowFocus('notes');
                      setOpenMenu(null);
                    }}
                    className="w-full text-left px-3 py-1.5 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800"
                  >
                    4. Speaker Notes Pane
                  </button>
                </div>
              )}
            </div>

            <Divider />

            {/* Group 8: Macros */}
            <div className="relative">
              <button
                onClick={() => setOpenMenu(openMenu === 'view_macros' ? null : 'view_macros')}
                className={`inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full font-medium transition-colors whitespace-nowrap shrink-0 ${
                  openMenu === 'view_macros'
                    ? 'bg-[#9dd2ff] text-black'
                    : 'bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 text-[#1f1f1f] dark:text-slate-200 elevation-card'
                }`}
              >
                <Terminal className="w-3.5 h-3.5 text-rose-600" /> Macros <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'view_macros' && (
                <div className="absolute right-0 top-9 w-72 bg-white dark:bg-slate-900 rounded-2xl elevation-float p-2 z-50 border border-slate-200 dark:border-slate-800 space-y-1 text-xs">
                  <div className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#737373]">
                    Deck Automation Macros
                  </div>
                  {DECK_MACROS.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => {
                        props.onRunMacro(m.id);
                        setOpenMenu(null);
                      }}
                      className="w-full text-left px-2.5 py-2 rounded-xl hover:bg-[#f2f0f0] dark:hover:bg-slate-800 transition-colors"
                    >
                      <div className="font-medium text-[#1f1f1f] dark:text-slate-100">{m.name}</div>
                      <div className="text-[11px] text-[#737373] leading-snug">{m.description}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {activeTab === 'addins' && (
          <>
            <RibbonBtn
              icon={<LayoutGrid className="w-3.5 h-3.5 text-[#D83B01]" />}
              label="Add-ins Store"
              onClick={props.onOpenAddinsLibrary}
            />
            <Divider />
            <span className="text-[11px] font-semibold uppercase tracking-wide text-[#737373] px-1 whitespace-nowrap">
              My Add-ins:
            </span>
            {ADDIN_CATALOG.filter((a) => props.installedAddinIds.includes(a.id)).map((addin) => (
              <RibbonBtn
                key={addin.id}
                icon={
                  <span
                    className="w-3.5 h-3.5 rounded-[4px] inline-flex items-center justify-center text-[8px] font-bold text-white"
                    style={{ backgroundColor: addin.accentColor }}
                  >
                    +
                  </span>
                }
                label={addin.shortLabel}
                onClick={() => {
                  if (addin.hasRibbonTab) {
                    props.onChangeTab('showmaster');
                  } else {
                    props.onLaunchAddin(addin.id);
                  }
                }}
              />
            ))}
            {props.installedAddinIds.length === 0 && (
              <span className="text-xs text-[#737373] whitespace-nowrap">
                No add-ins installed yet — click Add-ins Store to browse extensions.
              </span>
            )}
          </>
        )}

        {activeTab === 'showmaster' && (
          <>
            {/* Group 1: Generate Show (Intro, Intermediate, Outro, Full Pack) */}
            <RibbonBtn
              icon={<Target className="w-3.5 h-3.5 text-[#D83B01]" />}
              label="Create Intro Slide"
              onClick={() => props.onShowmasterCreateSlide('intro')}
            />
            <RibbonBtn
              icon={<Coffee className="w-3.5 h-3.5 text-[#D83B01]" />}
              label="Create Intermediate Slide"
              onClick={() => props.onShowmasterCreateSlide('intermediate')}
            />
            <RibbonBtn
              icon={<Clock className="w-3.5 h-3.5 text-[#D83B01]" />}
              label="Create Outro Slide"
              onClick={() => props.onShowmasterCreateSlide('outro')}
            />
            <RibbonBtn
              icon={<Sparkles className="w-3.5 h-3.5 text-[#D83B01]" />}
              label="Full Show Pack"
              onClick={() => props.onShowmasterCreateSlide('pack')}
            />

            <Divider />

            {/* Group 2: Broadcast Overlays */}
            <RibbonBtn
              icon={<Type className="w-3.5 h-3.5 text-[#0b57d0]" />}
              label="Lower Third"
              onClick={() => props.onShowmasterInsertOverlay('lower_third')}
            />
            <RibbonBtn
              icon={<Clock className="w-3.5 h-3.5 text-emerald-600" />}
              label="Stage Timer"
              onClick={() => props.onShowmasterInsertOverlay('countdown')}
            />
            <RibbonBtn
              icon={<StickyNote className="w-3.5 h-3.5 text-amber-600" />}
              label="Stage Cues"
              onClick={() => props.onShowmasterInsertOverlay('stage_cues')}
            />

            <Divider />

            {/* Group 3: Slidemaster Setup & PRO+++ Status */}
            <div className="relative">
              <button
                onClick={() =>
                  setOpenMenu(openMenu === 'showmaster_config' ? null : 'showmaster_config')
                }
                className={`inline-flex items-center gap-1.5 px-3 h-8 rounded-full font-medium transition-colors whitespace-nowrap shrink-0 ${
                  openMenu === 'showmaster_config'
                    ? 'bg-[#D83B01] text-white'
                    : 'bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 text-[#1f1f1f] dark:text-slate-200 elevation-card'
                }`}
              >
                <span className="px-1.5 py-0.5 rounded bg-[#D83B01] text-white text-[9px] font-bold">
                  PRO+++
                </span>
                <span>Slidemaster Setup</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openMenu === 'showmaster_config' && (
                <div className="fixed right-6 mt-1.5 w-80 bg-white dark:bg-slate-900 rounded-2xl elevation-float p-3.5 z-50 border border-slate-200 dark:border-slate-800 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 dark:text-white">
                      Slidemaster Broadcast Config
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold">
                      Unlocked
                    </span>
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-[#737373] mb-0.5">
                      Event / Show Title
                    </label>
                    <input
                      value={props.showmasterConfig.showTitle}
                      onChange={(e) => props.onUpdateShowmasterConfig({ showTitle: e.target.value })}
                      className="w-full h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-semibold text-[#737373] mb-0.5">
                        Host Name
                      </label>
                      <input
                        value={props.showmasterConfig.hostName}
                        onChange={(e) => props.onUpdateShowmasterConfig({ hostName: e.target.value })}
                        className="w-full h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-[#737373] mb-0.5">
                        Host Role
                      </label>
                      <input
                        value={props.showmasterConfig.hostRole}
                        onChange={(e) => props.onUpdateShowmasterConfig({ hostRole: e.target.value })}
                        className="w-full h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[10px] font-semibold text-[#737373] mb-0.5">
                        Intro (min)
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={60}
                        value={props.showmasterConfig.countdownMinutes}
                        onChange={(e) =>
                          props.onUpdateShowmasterConfig({
                            countdownMinutes: Math.max(1, Number(e.target.value) || 5),
                          })
                        }
                        className="w-full h-8 px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-[#737373] mb-0.5">
                        Break (min)
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={60}
                        value={props.showmasterConfig.breakMinutes}
                        onChange={(e) =>
                          props.onUpdateShowmasterConfig({
                            breakMinutes: Math.max(1, Number(e.target.value) || 15),
                          })
                        }
                        className="w-full h-8 px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-[#737373] mb-0.5">
                        Accent
                      </label>
                      <input
                        type="color"
                        value={props.showmasterConfig.accentColor}
                        onChange={(e) =>
                          props.onUpdateShowmasterConfig({ accentColor: e.target.value })
                        }
                        className="w-full h-8 rounded-lg cursor-pointer"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-[#737373] mb-0.5">
                      Outro Contact / Email
                    </label>
                    <input
                      value={props.showmasterConfig.outroEmail}
                      onChange={(e) => props.onUpdateShowmasterConfig({ outroEmail: e.target.value })}
                      className="w-full h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
                    />
                  </div>
                </div>
              )}
            </div>

            <RibbonBtn
              icon={<LayoutGrid className="w-3.5 h-3.5 text-[#D83B01]" />}
              label="More Add-ins"
              onClick={props.onOpenAddinsLibrary}
            />
          </>
        )}

        {activeTab === 'help' && (
          <>
            <RibbonBtn
              icon={<HelpCircle className="w-3.5 h-3.5 text-[#0b57d0]" />}
              label="Help Center"
              onClick={() => props.onOpenHelpModal('guide')}
            />
            <RibbonBtn
              icon={<Keyboard className="w-3.5 h-3.5 text-[#0b57d0]" />}
              label="Keyboard Shortcuts"
              onClick={() => props.onOpenHelpModal('shortcuts')}
            />
            <RibbonBtn
              icon={<Command className="w-3.5 h-3.5 text-[#0b57d0]" />}
              label="Command Palette (⌘K)"
              onClick={props.onOpenCommandPalette}
            />
            <RibbonBtn
              icon={<ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />}
              label="Deck Health Audit"
              onClick={props.onOpenDeckAudit}
            />
            <RibbonBtn
              icon={<Sparkles className="w-3.5 h-3.5 text-violet-600" />}
              label="Slide Generators & Add-ins"
              onClick={props.onOpenAddinsLibrary}
            />
            <Divider />
            <RibbonBtn
              icon={<Info className="w-3.5 h-3.5 text-[#0b57d0]" />}
              label="About Alpha Slides"
              onClick={() => props.onOpenHelpModal('about')}
            />
            <RibbonBtn
              icon={<Award className="w-3.5 h-3.5 text-amber-600" />}
              label="Brand Showcase"
              onClick={props.onOpenBrandModal}
            />
            <Divider />
            <button
              onClick={() => props.onOpenHelpModal('about')}
              className="inline-flex items-center gap-1.5 px-3.5 h-8 rounded-full bg-[#e6f0ff] hover:bg-[#d7e8ff] dark:bg-sky-900/50 dark:hover:bg-sky-900/70 text-[#0b57d0] dark:text-sky-300 font-semibold whitespace-nowrap shrink-0 transition-colors"
              title="Developer & Creator Credit"
            >
              <Award className="w-3.5 h-3.5" />
              <span>developed by slimani salim</span>
            </button>
          </>
        )}

        {activeTab === 'export' && (
          <>
            <RibbonBtn icon={<FilePlus2 className="w-3.5 h-3.5" />} label="New Blank" onClick={props.onNewPresentation} />
            <RibbonBtn icon={<FolderOpen className="w-3.5 h-3.5" />} label="Saved Projects" onClick={props.onOpenProjectsModal} />
            <Divider />
            <label className="inline-flex items-center gap-1.5 px-3 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card cursor-pointer whitespace-nowrap shrink-0 font-medium text-[#1f1f1f] dark:text-slate-200 transition-colors">
              <Upload className="w-3.5 h-3.5" /> Import PPTX
              <input
                type="file"
                accept=".pptx"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) props.onImportPptx(f);
                  e.target.value = '';
                }}
              />
            </label>
            <RibbonBtn icon={<FileSpreadsheet className="w-3.5 h-3.5" />} label="Export PPTX" onClick={props.onExportPptx} />
            <RibbonBtn icon={<Download className="w-3.5 h-3.5" />} label="Export PDF / PNG / JPEG / SVG" onClick={props.onOpenExportModal} />
            <Divider />
            <RibbonBtn icon={<FileCode2 className="w-3.5 h-3.5" />} label="Save .rps JSON" onClick={props.onSaveJsonFile} />
            <label className="inline-flex items-center gap-1.5 px-3 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card cursor-pointer whitespace-nowrap shrink-0 font-medium text-[#1f1f1f] dark:text-slate-200 transition-colors">
              <FolderOpen className="w-3.5 h-3.5" /> Open .rps
              <input
                type="file"
                accept=".rps,.json"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) props.onOpenJsonFile(f);
                  e.target.value = '';
                }}
              />
            </label>
          </>
        )}

        {activeTab === 'ai' && (
          <>
            <RibbonBtn icon={<Sparkles className="w-3.5 h-3.5" />} label="Toggle AI Studio Drawer" onClick={props.onToggleAiDrawer} />
            <RibbonBtn icon={<GraduationCap className="w-3.5 h-3.5 text-[#0b57d0]" />} label="Course Studio" onClick={props.onOpenCourseStudio} />
            <RibbonBtn icon={<Sparkles className="w-3.5 h-3.5 text-emerald-600" />} label="OmniCourse Studio" onClick={props.onOpenOmniCourseStudio} />
            <RibbonBtn icon={<BookOpen className="w-3.5 h-3.5 text-[#0b57d0]" />} label="Graphic Story Studio" onClick={props.onOpenGraphicStoryStudio} />
            <RibbonBtn icon={<Film className="w-3.5 h-3.5 text-rose-600" />} label="Stickman Motion Studio" onClick={props.onOpenStickmanMotionStudio} />
            <RibbonBtn icon={<Box className="w-3.5 h-3.5 text-violet-600" />} label="Stickman 3D Studio" onClick={props.onOpenStickman3DStudio} />
            <RibbonBtn icon={<Palette className="w-3.5 h-3.5 text-orange-600" />} label="Pixar 2D Studio" onClick={props.onOpenPixar2DStudio} />
            <RibbonBtn icon={<Paintbrush className="w-3.5 h-3.5 text-emerald-600" />} label="Ghibli 2D Studio" onClick={props.onOpenGhibliStudio} />
            <RibbonBtn icon={<Blocks className="w-3.5 h-3.5 text-rose-600" />} label="LEGO Studio" onClick={props.onOpenLegoStudio} />
            <RibbonBtn icon={<Cpu className="w-3.5 h-3.5 text-[#D97757]" />} label="Claude Opus Video" onClick={props.onOpenOpusStudio} />
            <RibbonBtn icon={<Newspaper className="w-3.5 h-3.5 text-red-600" />} label="ستوديو الصحفي · News" onClick={props.onOpenJournalistStudio} />
            <RibbonBtn icon={<Youtube className="w-3.5 h-3.5 text-sky-600" />} label="ستوديو ستايلات يوتيوب · 5 Styles" onClick={props.onOpenYoutubeStylesStudio} />
            <span className="text-[#444746] dark:text-slate-400 whitespace-nowrap">
              Build YouTube 5-style faceless videos, newsrooms, courses, graphic stories, Claude Opus, Stickman 3D, LEGO, Pixar 2D, Ghibli 2D &amp; stickman videos.
            </span>
          </>
        )}
      </div>
      )}
    </header>
  );
};

const Divider = () => <div className="h-4 w-px bg-black/10 dark:bg-slate-700 shrink-0 mx-0.5" />;

const RibbonBtn: React.FC<{
  icon?: React.ReactNode;
  label: string;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
}> = ({ icon, label, onClick, active, disabled }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`inline-flex items-center gap-1.5 px-3 h-8 rounded-full transition-colors whitespace-nowrap shrink-0 font-medium disabled:opacity-35 ${
      active
        ? 'bg-[#9dd2ff] text-black dark:bg-sky-400 dark:text-slate-950'
        : 'bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 elevation-card'
    }`}
  >
    {icon}
    <span>{label}</span>
  </button>
);
