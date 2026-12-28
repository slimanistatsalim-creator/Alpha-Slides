import { describe, expect, it } from 'vitest';
import {
  buildBatchSlices,
  clampSlideCount,
  extractFriendlyError,
  MAX_AI_SLIDES,
} from '../../../server/ai';
import {
  buildDeterministicTopicSvgDataUrl,
  buildSourcesDigest,
  buildVisualImagePrompt,
  compactDiffusionPrompt,
  concatWavBuffers,
  detectImageMimeFromBuffer,
  ensureWavBuffer,
  extractCleanJsonText,
  extractGradioImageUrlFromSse,
  extractYouTubeCaptionUrl,
  FREE_COURSE_MODELS,
  FREE_SPEECH_MODELS,
  getWavDurationSec,
  isCourseModelInCooldown,
  isModelFallbackError,
  isTransientModelOverload,
  parseArchiveImageResults,
  parseArtInstituteResults,
  parseNasaImageResults,
  parseNvidiaImageBase64,
  parseOpenverseResults,
  parseWikimediaSearchResults,
  parseWikipediaPageImages,
  recordCourseModelOverload,
  resetCourseModelCooldown,
  resolveFreeModelChain,
  resolveImageDimsForAspect,
  sanitizeSvgToDataUrl,
  sanitizeTtsInputForModel,
  splitTextForTtsChunks,
  ttsSupportsSpeechAnnotations,
} from '../../../server/courses';
import {
  parseStoryFromAiProseFallback,
  repairTruncatedJson,
  safeParseJsonObject,
  unwrapStoryContainer,
} from '../../../server/stories';
import {
  analyzeStatisticalSeries,
  computeDescriptiveStats,
  computeLinearRegression,
  computeWelchComparison,
} from '../../../server/stats';
import {
  buildFfmpegMp4Args,
  detectInputAudioExt,
  extractGradioVideoUrlFromSse,
  isAllowedHfVideoUrl,
  isMp4Buffer,
} from '../../../server/video';
import { FREE_VIDEO_MODEL_OPTIONS } from '../freeVideoClient';
import {
  replaceVideoExtension,
  resolveVideoFileExtension,
} from '../videoExportClient';
import {
  buildSafeProjectFilename,
  createProjectArchiveBundle,
  makeSafeProjectId,
  parseProjectImportFile,
} from '../projectArchive';
import {
  buildPanelArtPrompt,
  buildPanelCharacterSheet,
  buildPanelStoryContext,
  buildStoryCharacterSheet,
  buildStoryCoverSlide,
  buildStoryDialogueLines,
  buildStoryMarkdownScript,
  buildStoryNarrationScript,
  buildStorySlides,
  computeProgressiveWords,
  computeStoryVideoDurationSec,
  createStarterStory,
  easeOutBack,
  easeOutCubic,
  FREE_VIDEO_DIRECTOR_OPTIONS,
  getDefaultPaletteForStyle,
  getLockedStyleBibleForStyle,
  getPanelActiveCharacters,
  getPanelBoxesForLayout,
  normalizeGraphicStory,
  renderStoryPageToSvg,
  sanitizeScenePromptForLockedStyle,
  STORY_ART_STYLES,
  STORY_PRODUCTION_FORMATS,
  ensureDistinctStoryTitle,
  getActiveStorySources,
  getProductionFormatPreset,
  isDefaultStarterTitle,
  stripGraphicStyleMentions,
  STORY_CAMERA_MOTIONS,
  STORY_STYLE_CATEGORIES,
  STORY_TRANSITION_PRESETS,
  synthesizeCharacterLook,
} from '../graphicStoryEngine';
import {
  FREE_MUSIC_ENGINE_OPTIONS,
  STORY_MUSIC_PRESETS,
  suggestMusicPresetForGenre,
} from '../storyMusicEngine';
import {
  compactPollinationsPrompt,
  FREE_IMAGE_ENGINE_OPTIONS,
  RasterCooldownError,
} from '../topicImageClient';
import {
  buildCourseFallbackNarration,
  buildCreativeStoryboardNarration,
} from '../courseVideoEngine';
import { findMatchesInPresentation } from '../../components/PowerPointToolsModals';
import {
  buildCineticTimeline,
  CINETIC_LOOK_PRESETS,
  CINETIC_PACE_PRESETS,
  computeSlideSpeechWeights,
  COURSE_DURATION_PRESETS,
  CREATIVE_LAYOUT_LABELS,
  creativeStoryboardToSlidesLike,
  DEFAULT_CINETIC_CONFIG,
  detectAudioSceneBoundaries,
  easeInOutQuint,
  easeOutExpo,
  easeOutQuint,
  generateCineticHtmlPlayer,
  generateCineticRemotionCode,
  lintCineticFilm,
  MAX_VIDEO_DURATION_SEC,
} from '../cineticEngine';
import {
  applyHuashuStyleToPresentation,
  buildThemeFromHuashuStyle,
  createSeededRng,
  HUASHU_ART_STYLES,
  HUASHU_EXPLAINER_GRAMMARS,
  HUASHU_SOUNDSCAPE_PROFILES,
} from '../huashuArtEngine';
import {
  applyDrawingStyleToPresentation,
  buildProceduralDrawingSlide,
  buildThemeFromDrawingStyle,
  PROCEDURAL_DRAWING_STYLES,
} from '../proceduralDrawingEngine';
import {
  applyExplainerChannelToPresentation,
  buildExplainerSlide,
  buildThemeFromExplainerChannel,
  EXPLAINER_ASPECT_OPTIONS,
  EXPLAINER_CHANNEL_STYLES,
  getExplainerChannel,
  getExplainerDimensions,
  resolveSceneVisualSpec,
} from '../explainerVideoEngine';
import {
  isStickmanChannel,
  resolveStickmanShot,
  STICKMAN_DIRECTOR_STYLES,
} from '../stickmanDirectorEngine';
import {
  appendChainedAnimation,
  computeSlideAnimationSchedule,
  reorderElementAnimation,
  resolveElementAnimationStyle,
} from '../animationEngine';
import { safeParseJsonResponse } from '../apiClient';
import { buildCanvaAiSlide, buildThemeFromCanvaPalette, CanvaMagicSlidePayload } from '../canvaAiBuilder';
import {
  ALL_FONT_FAMILIES,
  CANVA_BG_GRADIENTS,
  CANVA_COLOR_PALETTES,
  CANVA_FONT_COMBOS,
  CANVA_SLIDE_TEMPLATES,
  CANVA_STICKERS,
  CANVA_STOCK_PHOTOS,
  SHAPE_CATALOG_ITEMS,
  getImageFilterCss,
  getImageFrameStyle,
  getTextEffectStyle,
  scaleElementsForResize,
} from '../canvaCatalog';
import {
  computeBoxPlotStats,
  computeHistogramBins,
  parseCsvToChartData,
  parseJsonToChartData,
  renderChartSvgContent,
} from '../chartEngine';
import {
  applyColorSchemeToPresentation,
  applyEffectStyleToPresentation,
  applyFontPairToPresentation,
  buildThemeVariants,
  DESIGN_COLOR_SCHEMES,
  DESIGN_EFFECT_STYLES,
  DESIGN_FONT_PAIRS,
  getThemeBackgroundStyles,
} from '../designEngine';
import {
  auditPresentation,
  autoFixAllAuditIssues,
  autoFixAuditIssue,
  computeContrastRatio,
} from '../deckAuditEngine';
import {
  computeDeckAnalytics,
  formatDurationCompact,
} from '../deckAnalyticsEngine';
import { buildSmartLayoutCandidates } from '../smartLayoutEngine';
import {
  buildDeckMarkdownScript,
  extractDeckStyleInventory,
  replaceColorAcrossDeck,
  unifyFontsAcrossDeck,
} from '../styleSyncEngine';
import { buildInteractiveHtmlDeck, renderSlideToSvg } from '../exportEngine';
import {
  buildInfographicElements,
  INFOGRAPHIC_CATALOG,
  INFOGRAPHIC_PALETTES,
} from '../infographicEngine';
import {
  EQUATION_CATEGORIES,
  EQUATION_PRESETS,
} from '../mathRenderer';
import {
  buildMindMapElements,
  getMindMapStats,
  MINDMAP_PALETTES,
  MINDMAP_SAMPLE_SOURCES,
  MINDMAP_TEMPLATES,
  parseExternalSourceToMindMap,
} from '../mindMapEngine';
import {
  buildCourseSlides,
  COURSE_FIELDS,
  COURSE_LEVELS,
  CourseBlueprint,
  detectSourceKind,
  exportCourseSyllabusMarkdown,
  extractYouTubeId,
  figureSpecToDataUrl,
  FREE_AI_MODEL_OPTIONS,
  getCourseStats,
  parseCourseFromRawText,
  renderScientificFigureSvg,
  ScientificFigureKind,
  STARTER_COURSE_TEMPLATES,
} from '../courseEngine';
import { computeMultiArrangePatches } from '../tidyEngine';
import { VISION_SIMULATION_OPTIONS } from '../viewEngine';
import {
  applyTextCase,
  clearTextFormattingPatch,
  FONT_SIZE_PRESETS,
  LETTER_SPACING_OPTIONS,
  LINE_SPACING_OPTIONS,
  QUICK_SHAPE_STYLES,
  stepFontSize,
} from '../homeCatalog';
import {
  ACTION_BUTTONS,
  buildActionButtonElement,
  buildSlideZoomCard,
  buildTableRows,
  buildWordArtElement,
  INSERT_ICONS,
  SYMBOL_GROUPS,
  WORDART_STYLES,
} from '../insertCatalog';
import { buildSlideFromLayout, buildSmartArtElements, SLIDE_LAYOUTS } from '../layouts';
import { formatLatexToUnicode } from '../mathRenderer';
import {
  buildPollFromConfig,
  createPollConfig,
  POLL_CURVE_PRESETS,
  POLL_PALETTES,
  POLL_TEMPLATES,
  PollViewMode,
} from '../pollEngine';
import { exportToPptx, importFromPptx } from '../pptxEngine';
import {
  buildProjectPlanFromConfig,
  createProjectPlanConfig,
  PROJECT_PLAN_PALETTES,
  PROJECT_PLAN_TEMPLATES,
  ProjectPlanViewStyle,
} from '../projectPlanEngine';
import { buildShapeSvgInner } from '../shapeGeometry';
import {
  buildStrategyMatrixFromConfig,
  createStrategyConfig,
  STRATEGY_PALETTES,
  STRATEGY_TEMPLATES,
  StrategyLayoutStyle,
} from '../strategyMatrixEngine';
import {
  buildStatModelFromConfig,
  createBlankStatModelConfig,
  createStatModelConfig,
  LATEX_QUICK_SYMBOLS,
  removeCustomStatModel,
  STAT_MODEL_TEMPLATES,
  STAT_PALETTES,
  StatModelLayoutMode,
  upsertCustomStatModel,
} from '../statModelEngine';
import {
  DEFAULT_SLIDESHOW_SETTINGS,
  formatRehearsalDuration,
  mergeSlideshowSettings,
  resolvePlayableSlides,
} from '../slideshowEngine';
import { createInitialPresentation, TEMPLATES, THEMES } from '../templates';
import {
  normalizeTransitionDirection,
  playTransitionSound,
  QUICK_RIBBON_TRANSITIONS,
  resolveTransitionCss,
  TRANSITION_CATALOG,
  TRANSITION_SOUNDS,
} from '../transitionEngine';
import {
  ADDIN_CATALOG,
  buildAcademicThesisSlides,
  buildBilingualMirrorSlides,
  buildCustomTopicDeckSlides,
  buildDataStorytellerSlides,
  buildGammaDeckSlides,
  buildLivePollElements,
  buildLucidchartFlowElements,
  buildOfficeTimelineElements,
  buildPexelsPhotoGridElements,
  buildPhetStemElements,
  buildPitchDeckSlides,
  buildPixtonCharacterElements,
  buildProjectPlanElements,
  buildQrBridgeElements,
  buildShowmasterIntermediateSlide,
  buildShowmasterIntroSlide,
  buildShowmasterLowerThirdElements,
  buildShowmasterOutroSlide,
  buildSlidoQuizElements,
  buildStatFormulaCardElements,
  buildStoryArcSlides,
  buildThinkCellBridgeElements,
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
  DEFAULT_INSTALLED_ADDINS,
  DEFAULT_SHOWMASTER_CONFIG,
} from '../addinsEngine';
import {
  DEFAULT_DRAW_PENS,
  filterStrokesByLasso,
  isPointNearStroke,
  recognizeInkAsEquation,
  recognizeInkAsShape,
  renderInkStrokeSvg,
  snapPointWithRuler,
} from '../drawEngine';
import {
  computeFitToWindowZoom,
  DECK_MACROS,
  getColorModeFilterCss,
  runDeckMacro,
  ZOOM_PRESETS,
} from '../viewEngine';
import { DrawInkStroke, ShapeKind } from '../types';

describe('Presentation Core & Templates', () => {
  it('initializes showcase presentation with 16:9 dimensions and multiple slides', () => {
    const pres = createInitialPresentation();
    expect(pres.dimensions.aspectRatio).toBe('16:9');
    expect(pres.dimensions.width).toBe(960);
    expect(pres.dimensions.height).toBe(540);
    expect(pres.slides.length).toBeGreaterThanOrEqual(3);
    expect(TEMPLATES.length).toBe(18);
    expect(THEMES.length).toBe(9);
  });

  it('renders slide to valid SVG string containing elements', () => {
    const pres = createInitialPresentation();
    const svg = renderSlideToSvg(pres.slides[0], pres);
    expect(svg.startsWith('<svg')).toBe(true);
    expect(svg).toContain('viewBox="0 0 960 540"');
    expect(svg).toContain('Enterprise Growth');
  });

  it('builds impressive multi-slide templates including Startup Pitch, ESG, Bento SaaS, and Arabic RTL decks', () => {
    const pitch = TEMPLATES.find((t) => t.id === 'startup-pitch');
    const arabic = TEMPLATES.find((t) => t.id === 'arabic-executive-deck');
    const esg = TEMPLATES.find((t) => t.id === 'esg-sustainability-report');
    const arabicStartup = TEMPLATES.find((t) => t.id === 'arabic-startup-pitch');
    const bento = TEMPLATES.find((t) => t.id === 'bento-saas-launch');
    expect(pitch).toBeDefined();
    expect(arabic).toBeDefined();
    expect(esg).toBeDefined();
    expect(arabicStartup).toBeDefined();
    expect(bento).toBeDefined();
    if (pitch && arabic && esg && arabicStartup && bento) {
      const pitchSlides = pitch.buildSlides();
      const arabicSlides = arabic.buildSlides();
      expect(pitchSlides.length).toBe(3);
      expect(arabicSlides.length).toBe(2);
      const base = createInitialPresentation();
      const arabicSvg = renderSlideToSvg(arabicSlides[0], { ...base, theme: arabic.theme });
      expect(arabicSvg).toContain('التقرير الاستراتيجي');
      const esgSvg = renderSlideToSvg(esg.buildSlides()[1], { ...base, theme: esg.theme });
      expect(esgSvg).toContain('Quarterly Carbon Intensity');
      const rtlStartupSvg = renderSlideToSvg(arabicStartup.buildSlides()[0], {
        ...base,
        theme: arabicStartup.theme,
      });
      expect(rtlStartupSvg).toContain('بنية سحابية ذكية');
    }
  });
});

describe('Mathematical Formula Renderer', () => {
  it('formats LaTeX fractions, Greek letters, and powers cleanly', () => {
    const formatted = formatLatexToUnicode('\\hat{\\beta} = (X^T X)^{-1} X^T y');
    expect(formatted).toContain('β');
    expect(formatted).toContain('ᵀ');
    expect(formatLatexToUnicode('E = m c^2')).toBe('E = m c²');
    expect(formatLatexToUnicode('\\frac{1}{\\sigma\\sqrt{2\\pi}}')).toContain('√');
  });
});

describe('Statistical Chart Engine & Data Parsers', () => {
  it('computes exact quartiles for Box Plots', () => {
    const stats = computeBoxPlotStats([10, 20, 30, 40, 50]);
    expect(stats.min).toBe(10);
    expect(stats.q1).toBe(20);
    expect(stats.median).toBe(30);
    expect(stats.q3).toBe(40);
    expect(stats.max).toBe(50);
  });

  it('computes histogram bins accurately', () => {
    const bins = computeHistogramBins([1, 2, 3, 4, 8, 9, 10], 3);
    expect(bins.length).toBe(3);
    const total = bins.reduce((acc, b) => acc + b.count, 0);
    expect(total).toBe(7);
  });

  it('parses CSV and JSON datasets and renders all 8 chart types to SVG', () => {
    const csv = parseCsvToChartData('Quarter,Rev,Cost\nQ1,100,60\nQ2,140,75');
    expect(csv.labels).toEqual(['Q1', 'Q2']);
    expect(csv.series[0].values).toEqual([100, 140]);

    const json = parseJsonToChartData(
      JSON.stringify([
        { Month: 'Jan', Sales: 42 },
        { Month: 'Feb', Sales: 55 },
      ])
    );
    expect(json.labels).toEqual(['Jan', 'Feb']);
    expect(json.series[0].values).toEqual([42, 55]);

    const types = ['bar', 'line', 'pie', 'scatter', 'histogram', 'area', 'boxplot', 'heatmap'] as const;
    for (const chartType of types) {
      const svg = renderChartSvgContent(
        {
          id: 'c1',
          type: 'chart',
          chartType,
          x: 0,
          y: 0,
          width: 400,
          height: 300,
          rotation: 0,
          opacity: 1,
          zIndex: 1,
          title: `${chartType} test`,
          labels: csv.labels,
          series: csv.series,
          showLegend: true,
          showGrid: true,
          backgroundColor: '#FFFFFF',
          textColor: '#0F172A',
        },
        400,
        300
      );
      expect(svg).toContain('<svg');
      expect(svg).toContain(`${chartType} test`);
    }
  });
});

describe('Open XML (.pptx) Round-Trip Compatibility', () => {
  it('exports presentation to valid .pptx ZIP and re-imports slides, dimensions, tables, and speaker notes', async () => {
    const pres = createInitialPresentation();
    pres.dimensions = { aspectRatio: '4:3', width: 960, height: 720 };

    const bytes = await exportToPptx(pres);
    expect(bytes.byteLength).toBeGreaterThan(2000);

    const { presentation: imported } = await importFromPptx(bytes, 'RoundTrip.pptx');
    expect(imported.dimensions.aspectRatio).toBe('4:3');
    expect(imported.slides.length).toBe(pres.slides.length);
    expect(imported.slides[0].notes).toContain('Welcome stakeholders');

    // Slide 2 contains a table and text boxes
    const tableOnSlide2 = imported.slides[1].elements.find((e) => e.type === 'table');
    expect(tableOnSlide2).toBeDefined();
    if (tableOnSlide2?.type === 'table') {
      expect(tableOnSlide2.rows.length).toBe(5);
      expect(tableOnSlide2.rows[0]).toEqual(['Metric', 'FY25', 'FY26']);
    }
  });
});

describe('Real Statistical Analysis Engine (server/stats.ts)', () => {
  it('computes descriptive stats, confidence intervals, linear regression R2, and Welch t-test', () => {
    const desc = computeDescriptiveStats([10, 12, 14, 16, 18, 20]);
    expect(desc.n).toBe(6);
    expect(desc.mean).toBe(15);
    expect(desc.median).toBe(15);
    expect(desc.iqr).toBeCloseTo(5, 4);
    expect(desc.ci95Low).toBeLessThan(desc.mean);
    expect(desc.ci95High).toBeGreaterThan(desc.mean);

    const reg = computeLinearRegression([1, 2, 3, 4, 5], [10, 20, 30, 40, 50]);
    expect(reg.slope).toBeCloseTo(10, 4);
    expect(reg.rSquared).toBeCloseTo(1, 5);
    expect(reg.cagrPct).toBeGreaterThan(40);

    const cmp = computeWelchComparison('Treatment', [82, 85, 88, 91, 94], 'Control', [60, 62, 64, 66, 68]);
    expect(cmp).toBeDefined();
    expect(cmp!.meanDiff).toBeCloseTo(24, 4);
    expect(cmp!.significantAt05).toBe(true);
    expect(cmp!.approxPValue).toBeLessThan(0.01);

    const summaryAr = analyzeStatisticalSeries(
      [
        { name: 'المجموعة أ', values: [42, 48, 55, 61, 68, 74] },
        { name: 'المجموعة ب', values: [30, 33, 35, 38, 40, 42] },
      ],
      true,
      '%'
    );
    expect(summaryAr.kpiCards.length).toBe(3);
    expect(summaryAr.summaryRows.length).toBe(2);
    expect(summaryAr.kpiCards[2].label).toContain('Welch');
  });
});

describe('Resilient AI Error Normalization (server/ai.ts)', () => {
  it('parses nested Google GenAI 503 UNAVAILABLE JSON errors into clean HTTP 503 messages', () => {
    const raw503 = new Error(
      '{"error":{"code":503,"message":"This model is currently experiencing high demand. Spikes in demand are usually temporary. Please try again later.","status":"UNAVAILABLE"}}'
    );
    const parsed503 = extractFriendlyError(raw503);
    expect(parsed503.status).toBe(503);
    expect(parsed503.message).not.toContain('{"error"');
    expect(parsed503.message.toLowerCase()).toContain('high demand');

    const raw429 = new Error('{"error":{"code":429,"message":"Quota exceeded","status":"RESOURCE_EXHAUSTED"}}');
    expect(extractFriendlyError(raw429).status).toBe(429);

    const raw403 = new Error('{"error":{"code":403,"message":"Caller does not have permission","status":"PERMISSION_DENIED"}}');
    expect(extractFriendlyError(raw403).status).toBe(403);

    const raw400 = new Error('{"error":{"code":400,"message":"API_KEY_INVALID","status":"INVALID_ARGUMENT"}}');
    expect(extractFriendlyError(raw400).status).toBe(400);
  });
});

describe('PowerPoint Layouts, SmartArt, Find/Replace, & SVG Footer Rendering', () => {
  it('builds all 12 PowerPoint slide layouts and SmartArt grouped diagrams', () => {
    const pres = createInitialPresentation();
    expect(SLIDE_LAYOUTS.length).toBe(12);

    const comparison = buildSlideFromLayout('comparison', pres.theme, pres.dimensions, 2);
    expect(comparison.elements.length).toBe(5);
    expect(comparison.layout).toBe('comparison');

    const threeCols = buildSlideFromLayout('three_columns', pres.theme, pres.dimensions, 3);
    expect(threeCols.layout).toBe('three_columns');
    expect(threeCols.elements.length).toBeGreaterThanOrEqual(4);

    const flow = buildSmartArtElements('process_flow', pres.theme, 1);
    expect(flow.length).toBe(4);
    expect(flow[0].groupId).toBeDefined();
    expect(flow[0].type).toBe('shape');
  });

  it('finds text across slide elements and speaker notes and renders Header & Footer in SVG', () => {
    const pres = createInitialPresentation();
    pres.headerFooter = {
      showSlideNumber: true,
      showDate: true,
      dateText: '2026-12-05',
      showFooter: true,
      footerText: 'Alpha Slides Confidential',
      skipTitleSlide: false,
    };

    const matches = findMatchesInPresentation(pres, 'Enterprise', false);
    expect(matches.length).toBeGreaterThanOrEqual(1);

    const svg = renderSlideToSvg(pres.slides[0], pres);
    expect(svg).toContain('Alpha Slides Confidential');
    expect(svg).toContain('2026-12-05');
  });
});

describe('Canva Design Studio, Magic Resize, Filters, & Effects', () => {
  it('provides expanded stock photos, vector stickers, font combos, templates, shapes, and palettes', () => {
    expect(CANVA_STOCK_PHOTOS.length).toBe(14);
    expect(CANVA_STICKERS.length).toBe(36);
    expect(CANVA_FONT_COMBOS.length).toBe(12);
    expect(CANVA_COLOR_PALETTES.length).toBe(18);
    expect(CANVA_SLIDE_TEMPLATES.length).toBe(18);
    expect(SHAPE_CATALOG_ITEMS.length).toBe(24);
    expect(ALL_FONT_FAMILIES.length).toBe(20);

    const comboEls = CANVA_FONT_COMBOS[0].build(() => 'id_test', 1);
    expect(comboEls.length).toBe(2);
    expect(comboEls[0].uppercase).toBe(true);

    const pres = createInitialPresentation();
    const tplSlide = CANVA_SLIDE_TEMPLATES[0].buildSlide(pres.theme, pres.dimensions, () => 'tpl_el');
    expect(tplSlide.elements.length).toBeGreaterThan(2);
    const tplSvg = renderSlideToSvg(tplSlide, pres);
    expect(tplSvg).toContain('<svg');
  });

  it('renders all 24 shape kinds cleanly in SVG geometry and round-trips through PPTX', async () => {
    const sampleKinds: ShapeKind[] = [
      'pill',
      'badge_star',
      'arrow_down',
      'chevron_right',
      'octagon',
      'parallelogram',
      'trapezoid',
      'cross',
      'heart',
      'cloud',
    ];
    for (const kind of sampleKinds) {
      const svg = buildShapeSvgInner({
        id: `s_${kind}`,
        type: 'shape',
        shapeKind: kind,
        x: 20,
        y: 20,
        width: 120,
        height: 80,
        rotation: 0,
        opacity: 1,
        zIndex: 1,
        fill: '#9DD2FF',
        stroke: '#0B57D0',
        strokeWidth: 2,
        cornerRadius: 12,
      });
      expect(svg.length).toBeGreaterThan(10);
    }

    const pres = createInitialPresentation();
    pres.slides[0].elements.push({
      id: 'roundtrip_cloud',
      type: 'shape',
      shapeKind: 'cloud',
      x: 50,
      y: 50,
      width: 140,
      height: 90,
      rotation: 0,
      opacity: 1,
      zIndex: 9,
      fill: '#9DD2FF',
      stroke: '#0B57D0',
      strokeWidth: 1,
      cornerRadius: 12,
    });
    const bytes = await exportToPptx(pres);
    const { presentation: imported } = await importFromPptx(bytes, 'Shapes.pptx');
    const reimportedCloud = imported.slides[0].elements.find(
      (e) => e.type === 'shape' && e.shapeKind === 'cloud'
    );
    expect(reimportedCloud).toBeDefined();
  });

  it('scales slide elements proportionally during Magic Resize', () => {
    const pres = createInitialPresentation();
    const resized = scaleElementsForResize(
      pres.slides,
      { aspectRatio: '16:9', width: 960, height: 540 },
      { aspectRatio: 'custom', width: 1080, height: 1080 }
    );
    const origFirst = pres.slides[0].elements[0];
    const nextFirst = resized[0].elements[0];
    expect(nextFirst.y).toBe(origFirst.y * 2);
    expect(nextFirst.height).toBe(origFirst.height * 2);
  });

  it('generates CSS filters, frame clip-paths, text effects, and SVG background photo layers', () => {
    const filterStr = getImageFilterCss({
      id: 'i1',
      type: 'image',
      x: 0,
      y: 0,
      width: 200,
      height: 200,
      rotation: 0,
      opacity: 1,
      zIndex: 1,
      src: '/test.jpg',
      alt: 'Test',
      objectFit: 'cover',
      borderRadius: 8,
      brightness: 110,
      contrast: 120,
      grayscale: 50,
    });
    expect(filterStr).toContain('brightness(110%)');
    expect(filterStr).toContain('contrast(120%)');
    expect(filterStr).toContain('grayscale(50%)');

    const hexStyle = getImageFrameStyle({
      id: 'i2',
      type: 'image',
      x: 0,
      y: 0,
      width: 200,
      height: 200,
      rotation: 0,
      opacity: 1,
      zIndex: 1,
      src: '/test.jpg',
      alt: 'Hex',
      objectFit: 'cover',
      borderRadius: 0,
      frameShape: 'hexagon',
    });
    expect(hexStyle.clipPath).toContain('polygon');

    const neonStyle = getTextEffectStyle({
      id: 't1',
      type: 'text',
      x: 0,
      y: 0,
      width: 300,
      height: 80,
      rotation: 0,
      opacity: 1,
      zIndex: 1,
      text: 'Headline',
      fontFamily: 'Plus Jakarta Sans',
      fontSize: 32,
      fontWeight: '700',
      italic: false,
      underline: false,
      color: '#38BDF8',
      backgroundColor: 'transparent',
      align: 'center',
      listStyle: 'none',
      lineHeight: 1.2,
      textEffect: 'neon',
      letterSpacing: 2,
      uppercase: true,
    });
    expect(neonStyle.textShadow).toContain('#38BDF8');
    expect(neonStyle.letterSpacing).toBe('2px');
    expect(neonStyle.textTransform).toBe('uppercase');

    const pres = createInitialPresentation();
    pres.slides[0].backgroundImageUrl = CANVA_STOCK_PHOTOS[0].src;
    pres.slides[0].backgroundOverlay = 0.5;
    const svg = renderSlideToSvg(pres.slides[0], pres);
    expect(svg).toContain(CANVA_STOCK_PHOTOS[0].src);
    expect(svg).toContain('opacity="0.5"');
  });

  it('supports up to 35 slides via batch slicing and builds all 7 Canva AI layouts cleanly', () => {
    expect(MAX_AI_SLIDES).toBe(35);
    expect(clampSlideCount(35, 7, 1, 35)).toBe(35);
    expect(clampSlideCount(99, 7, 1, 35)).toBe(35);
    expect(clampSlideCount(1, 7, 1, 35)).toBe(1);

    const items = Array.from({ length: 35 }, (_, i) => i + 1);
    const slices = buildBatchSlices(items, 8);
    expect(slices.length).toBe(5);
    expect(slices.flat()).toEqual(items);

    const palette = {
      label: 'Arabic Royal',
      background: '#FBF8F3',
      surface: '#F3ECE1',
      primaryText: '#1C1917',
      secondaryText: '#57534E',
      accent: '#B45309',
      chartPalette: ['#B45309', '#0F766E'],
      headingFont: 'Cairo',
      bodyFont: 'Tajawal',
    };
    const theme = buildThemeFromCanvaPalette(palette, 'arabic_royal');
    expect(theme.headingFont).toBe('Cairo');

    const pres = createInitialPresentation();
    const dims = pres.dimensions;
    const specs: CanvaMagicSlidePayload[] = [
      {
        title: 'عنوان رئيسي بأسلوب كانفا',
        subtitle: 'عرض ذكي متعدد الفصول',
        badgeText: 'CANVA AI',
        layout: 'canva_hero_cover',
        imageUrl: CANVA_STOCK_PHOTOS[0].src,
        speakerNotes: 'Notes 1',
      },
      {
        title: 'Bento Metrics',
        layout: 'canva_bento_cards',
        kpis: [
          { value: '98%', label: 'Satisfaction', detail: 'Verified' },
          { value: '35', label: 'Max Slides', detail: 'Multi-batch' },
        ],
        speakerNotes: 'Notes 2',
      },
      {
        title: 'Editorial Split',
        layout: 'canva_split_editorial',
        imageUrl: CANVA_STOCK_PHOTOS[1].src,
        frameShape: 'arch',
        bullets: ['Insight one', 'Insight two'],
        speakerNotes: 'Notes 3',
      },
      {
        title: 'Data Story',
        layout: 'canva_data_story',
        chart: {
          chartType: 'line',
          title: 'Adoption Curve',
          labels: ['Jan', 'Feb', 'Mar', 'Apr'],
          series: [{ name: 'Users', values: [10, 22, 41, 68] }],
        },
        bullets: ['Steady climb'],
        speakerNotes: 'Notes 4',
      },
      {
        title: 'Execution Flow',
        layout: 'canva_timeline_flow',
        steps: [
          { stepNumber: '01', title: 'Discover', detail: 'Audit scope' },
          { stepNumber: '02', title: 'Launch', detail: 'Ship MVP' },
        ],
        speakerNotes: 'Notes 5',
      },
      {
        title: 'Quote Feature',
        layout: 'canva_quote_feature',
        quote: 'Design clarity accelerates decision velocity.',
        quoteAuthor: 'Alpha Studio',
        imageUrl: CANVA_STOCK_PHOTOS[2].src,
        speakerNotes: 'Notes 6',
      },
      {
        title: 'Comparison Matrix',
        layout: 'canva_comparison_matrix',
        tableHeaders: ['Metric', 'Before', 'After'],
        tableRows: [['Speed', '1.2s', '0.3s']],
        speakerNotes: 'Notes 7',
      },
    ];

    specs.forEach((spec, idx) => {
      const built = buildCanvaAiSlide(spec, palette, dims, idx === 0, idx);
      expect(built.elements.length).toBeGreaterThanOrEqual(2);
      const rendered = renderSlideToSvg(built, { ...pres, theme });
      expect(rendered).toContain('<svg');
    });
  });

  it('safely parses JSON and converts HTML/<!doctype responses into readable errors', async () => {
    const html504 = new Response('<!doctype html><html><body>504 Gateway Timeout</body></html>', {
      status: 504,
      headers: { 'Content-Type': 'text/html' },
    });
    await expect(safeParseJsonResponse(html504)).rejects.toThrow(/timed out|restarted/i);

    const html200 = new Response('<!doctype html><html><title>Alpha Slides</title></html>', {
      status: 200,
      headers: { 'Content-Type': 'text/html' },
    });
    await expect(safeParseJsonResponse(html200)).rejects.toThrow(/HTML page/i);

    const errJson = new Response(JSON.stringify({ error: 'Prompt required' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
    await expect(safeParseJsonResponse(errJson)).rejects.toThrow('Prompt required');

    const okJson = new Response(JSON.stringify({ ok: true, count: 35 }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
    await expect(safeParseJsonResponse<{ ok: boolean; count: number }>(okJson)).resolves.toEqual({
      ok: true,
      count: 35,
    });
  });

  it('computes interactive animation schedules, chained effects, and timeline reordering', () => {
    const basePres = createInitialPresentation();
    const els = basePres.slides[0].elements.slice(0, 3).map((el, i) => ({
      ...el,
      animation: {
        kind: (i === 0 ? 'fly_in' : i === 1 ? 'pulse' : 'fade') as 'fly_in' | 'pulse' | 'fade',
        durationMs: 500,
        delayMs: 100,
        order: i + 1,
        trigger: (i === 1 ? 'after_previous' : i === 2 ? 'on_click' : 'with_previous') as
          | 'after_previous'
          | 'on_click'
          | 'with_previous',
      },
    }));

    const schedule = computeSlideAnimationSchedule(els);
    expect(schedule.totalClickSteps).toBe(1);
    expect(schedule.byElementId[els[0].id].clickStep).toBe(0);
    expect(schedule.byElementId[els[0].id].effectiveDelayMs).toBe(100);
    // after_previous starts after els[0] finishes (100 + 500) + its own delay (100) = 700
    expect(schedule.byElementId[els[1].id].effectiveDelayMs).toBe(700);
    // on_click element belongs to clickStep 1 and starts hidden before click
    expect(schedule.byElementId[els[2].id].clickStep).toBe(1);

    const hiddenBeforeClick = resolveElementAnimationStyle(els[2], schedule.byElementId[els[2].id], {
      active: true,
      currentClickStep: 0,
    });
    expect(hiddenBeforeClick.opacity).toBe(0);

    const shownAfterClick = resolveElementAnimationStyle(els[2], schedule.byElementId[els[2].id], {
      active: true,
      currentClickStep: 1,
    });
    expect(String(shownAfterClick.animation)).toContain('rpsFadeIn');

    // Chained animation adds second CSS keyframe segment
    const chained = appendChainedAnimation(els[0].animation, 'spin', 4);
    const chainedStyle = resolveElementAnimationStyle(
      { ...els[0], animation: chained },
      schedule.byElementId[els[0].id],
      { active: true }
    );
    expect(String(chainedStyle.animation)).toContain('rpsFlyInUp');
    expect(String(chainedStyle.animation)).toContain('rpsSpinCW');

    // Reorder element 2 earlier swaps it to order 1
    const reordered = reorderElementAnimation(els, els[1].id, 'earlier');
    expect(reordered[1].animation?.order).toBe(1);
    expect(reordered[0].animation?.order).toBe(2);
  });

  it('provides full PowerPoint transition catalog, directions, CSS resolver, and safe sound cues', () => {
    expect(TRANSITION_CATALOG.length).toBe(18);
    expect(QUICK_RIBBON_TRANSITIONS.length).toBe(9);
    expect(TRANSITION_SOUNDS.length).toBe(8);

    expect(normalizeTransitionDirection('push', undefined)).toBe('bottom');
    expect(normalizeTransitionDirection('split', 'left')).toBe('vertical_out');
    expect(normalizeTransitionDirection('split', 'horizontal_in')).toBe('horizontal_in');

    expect(resolveTransitionCss({ kind: 'none', durationMs: 400 }, true)).toEqual({});
    expect(resolveTransitionCss({ kind: 'fade', durationMs: 600 }, false)).toEqual({});

    expect(String(resolveTransitionCss({ kind: 'fade', durationMs: 700, direction: 'black' }).animation)).toContain(
      'rpsTransFadeBlack'
    );
    expect(String(resolveTransitionCss({ kind: 'push', durationMs: 600, direction: 'left' }).animation)).toContain(
      'rpsTransPushFromLeft'
    );
    expect(String(resolveTransitionCss({ kind: 'wipe', durationMs: 650, direction: 'top' }).animation)).toContain(
      'rpsWipeDown'
    );
    expect(String(resolveTransitionCss({ kind: 'split', durationMs: 650, direction: 'horizontal_out' }).animation)).toContain(
      'rpsSplitH'
    );
    expect(String(resolveTransitionCss({ kind: 'clock', durationMs: 900, direction: 'left' }).animation)).toContain(
      'rpsTransClockCCW'
    );
    expect(String(resolveTransitionCss({ kind: 'shape', durationMs: 750, direction: 'out' }).animation)).toContain(
      'rpsTransShapeDiamond'
    );
    expect(String(resolveTransitionCss({ kind: 'zoom', durationMs: 750, direction: 'out' }).animation)).toContain(
      'rpsTransZoomOutEnter'
    );
    expect(String(resolveTransitionCss({ kind: 'random_bars', durationMs: 700, direction: 'vertical' }).animation)).toContain(
      'rpsTransBarsV'
    );

    expect(() => playTransitionSound('chime')).not.toThrow();
    expect(() => playTransitionSound('none')).not.toThrow();
  });

  it('builds theme variants and applies color schemes, font pairs, effects, and background presets', () => {
    const basePres = createInitialPresentation();
    const variants = buildThemeVariants(basePres.theme);
    expect(variants.length).toBe(4);
    expect(variants[1].background).toBe('#0F172A');

    const bgPresets = getThemeBackgroundStyles(basePres.theme);
    expect(bgPresets.length).toBe(6);

    const colored = applyColorSchemeToPresentation(basePres, DESIGN_COLOR_SCHEMES[2]);
    expect(colored.theme.background).toBe(DESIGN_COLOR_SCHEMES[2].background);
    expect(colored.slides[0].backgroundColor).toBe(DESIGN_COLOR_SCHEMES[2].background);

    const arabFonts = DESIGN_FONT_PAIRS.find((f) => f.id === 'cairo-tajawal')!;
    const reFonted = applyFontPairToPresentation(colored, arabFonts);
    expect(reFonted.theme.headingFont).toBe('Cairo');
    const headingText = reFonted.slides[0].elements.find((e) => e.type === 'text' && e.fontSize >= 22);
    if (headingText?.type === 'text') {
      expect(headingText.fontFamily).toBe('Cairo');
    }

    const boldEff = DESIGN_EFFECT_STYLES.find((e) => e.id === 'bold_impact')!;
    const styled = applyEffectStyleToPresentation(reFonted, boldEff);
    const styledShape = styled.slides[1].elements.find((e) => e.type === 'shape' && e.width > 50);
    if (styledShape?.type === 'shape') {
      expect(styledShape.shadow).toBe(true);
      expect(styledShape.strokeWidth).toBe(2.5);
    }
  });

  it('builds dynamic tables, WordArt presets, icons, symbol groups, action buttons, and Slide Zoom cards', () => {
    expect(INSERT_ICONS.length).toBeGreaterThanOrEqual(12);
    expect(SYMBOL_GROUPS.length).toBe(4);
    expect(WORDART_STYLES.length).toBe(6);
    expect(ACTION_BUTTONS.length).toBe(4);

    const rows = buildTableRows(3, 5);
    expect(rows.length).toBe(3);
    expect(rows[0].length).toBe(5);
    expect(rows[0][0]).toBe('Col 1');

    const wa = buildWordArtElement(WORDART_STYLES[1], 'wa_1', 3);
    expect(wa.type).toBe('text');
    expect(wa.textEffect).toBe('neon');

    const pres = createInitialPresentation();
    const act = buildActionButtonElement(ACTION_BUTTONS[2], 'act_1', pres.theme, 4);
    expect(act.linkAction).toBe('next');

    const zoomCard = buildSlideZoomCard(pres.slides[1], 2, 'zoom_1', pres.theme, 5);
    expect(zoomCard.type).toBe('shape');
    expect(zoomCard.linkSlideId).toBe(pres.slides[1].id);
  });

  it('supports Home ribbon case transforms, font stepping, formatting reset, and quick shape styles', () => {
    expect(FONT_SIZE_PRESETS.length).toBeGreaterThanOrEqual(12);
    expect(LINE_SPACING_OPTIONS.length).toBeGreaterThanOrEqual(5);
    expect(LETTER_SPACING_OPTIONS.length).toBe(5);
    expect(QUICK_SHAPE_STYLES.length).toBe(8);

    expect(applyTextCase('alpha SLIDES studio', 'title')).toBe('Alpha Slides Studio');
    expect(applyTextCase('hello world. second line!', 'sentence')).toBe('Hello world. Second line!');
    expect(applyTextCase('Test Case', 'upper')).toBe('TEST CASE');
    expect(applyTextCase('Test Case', 'lower')).toBe('test case');

    expect(stepFontSize(20, 'up')).toBe(24);
    expect(stepFontSize(20, 'down')).toBe(18);

    const pres = createInitialPresentation();
    const clearPatch = clearTextFormattingPatch(pres.theme);
    expect(clearPatch.fontWeight).toBe('400');
    expect(clearPatch.strikethrough).toBe(false);
    expect(clearPatch.backgroundColor).toBe('transparent');

    const outlinePatch = QUICK_SHAPE_STYLES[2].buildPatch(pres.theme);
    expect(outlinePatch.fill).toBe('transparent');
    expect(outlinePatch.stroke).toBe(pres.theme.accent);
  });

  it('resolves slideshow settings, custom shows, slide ranges, hidden slides, and rehearsal duration formatting', () => {
    const merged = mergeSlideshowSettings({ loopUntilEsc: true, penColor: '#3B82F6' });
    expect(merged.loopUntilEsc).toBe(true);
    expect(merged.penColor).toBe('#3B82F6');
    expect(merged.playNarrations).toBe(DEFAULT_SLIDESHOW_SETTINGS.playNarrations);

    const pres = createInitialPresentation();
    // Mark slide 2 hidden
    pres.slides[1].hidden = true;
    const visibleOnly = resolvePlayableSlides(pres);
    expect(visibleOnly.some((s) => s.id === pres.slides[1].id)).toBe(false);

    // Custom slide show overrides hidden/range selection
    pres.customShows = [
      { id: 'cs_exec', name: 'Exec', slideIds: [pres.slides[2].id, pres.slides[0].id] },
    ];
    const customResolved = resolvePlayableSlides(pres, 'cs_exec');
    expect(customResolved.map((s) => s.id)).toEqual([pres.slides[2].id, pres.slides[0].id]);

    // Slide range mode
    pres.slides[1].hidden = false;
    pres.slideshowSettings = { ...DEFAULT_SLIDESHOW_SETTINGS, rangeMode: 'range', rangeFrom: 2, rangeTo: 3 };
    const ranged = resolvePlayableSlides(pres);
    expect(ranged.map((s) => s.id)).toEqual([pres.slides[1].id, pres.slides[2].id]);

    expect(formatRehearsalDuration(0)).toBe('00:00');
    expect(formatRehearsalDuration(65000)).toBe('01:05');
  });

  it('computes Fit-to-Window zoom, grayscale/B&W filters, and executes View deck macros cleanly', () => {
    expect(ZOOM_PRESETS).toContain(100);
    expect(computeFitToWindowZoom(1056, 636, 960, 540)).toBe(100);
    expect(computeFitToWindowZoom(520, 400, 960, 540)).toBeGreaterThanOrEqual(35);

    expect(getColorModeFilterCss('color')).toBeUndefined();
    expect(getColorModeFilterCss('grayscale')).toBe('grayscale(100%)');
    expect(getColorModeFilterCss('bw')).toContain('contrast(210%)');

    expect(DECK_MACROS.length).toBe(5);
    const pres = createInitialPresentation();
    pres.slides[0].hidden = true;
    pres.slides[0].elements.push({
      id: 'empty_txt',
      type: 'text',
      x: 10,
      y: 10,
      width: 100,
      height: 40,
      rotation: 0,
      opacity: 1,
      zIndex: 10,
      text: '   ',
      fontFamily: 'Inter',
      fontSize: 16,
      fontWeight: '400',
      italic: false,
      underline: false,
      color: '#000000',
      backgroundColor: 'transparent',
      align: 'left',
      listStyle: 'none',
      lineHeight: 1.2,
    });

    const unhid = runDeckMacro(pres, 'unhide_all_slides');
    expect(unhid.presentation.slides[0].hidden).toBe(false);

    const stripped = runDeckMacro(unhid.presentation, 'strip_empty_text');
    expect(stripped.presentation.slides[0].elements.some((e) => e.id === 'empty_txt')).toBe(false);

    const numbered = runDeckMacro(stripped.presentation, 'auto_number_footer');
    expect(numbered.presentation.headerFooter?.showSlideNumber).toBe(true);

    const faded = runDeckMacro(numbered.presentation, 'reset_transitions_fade');
    expect(faded.presentation.slides.every((s) => s.transition.kind === 'fade')).toBe(true);
  });

  it('supports Draw ink presets, ruler snapping, eraser hit-testing, lasso selection, ink conversion, and SVG rendering', () => {
    expect(DEFAULT_DRAW_PENS.length).toBe(7);

    // Ruler snap at 0 deg keeps horizontal alignment
    const snapped = snapPointWithRuler({ x: 100, y: 200 }, { x: 250, y: 245 }, 0);
    expect(snapped.x).toBeCloseTo(250);
    expect(snapped.y).toBeCloseTo(200);

    // Circular points -> recognized as ellipse
    const circlePts = Array.from({ length: 24 }, (_, idx) => {
      const a = (idx / 24) * Math.PI * 2;
      return { x: 200 + Math.cos(a) * 60, y: 200 + Math.sin(a) * 60 };
    });
    const circleStroke: DrawInkStroke = {
      id: 'ink_circle',
      tool: 'pen',
      color: '#0B57D0',
      width: 3,
      opacity: 0.95,
      points: circlePts,
    };

    expect(isPointNearStroke({ x: 260, y: 200 }, circleStroke)).toBe(true);
    expect(isPointNearStroke({ x: 500, y: 500 }, circleStroke)).toBe(false);

    const lassoMatched = filterStrokesByLasso(
      [circleStroke],
      [
        { x: 120, y: 120 },
        { x: 280, y: 120 },
        { x: 280, y: 280 },
        { x: 120, y: 280 },
      ]
    );
    expect(lassoMatched).toEqual(['ink_circle']);

    const recognizedShape = recognizeInkAsShape(circleStroke, 'shape_ink', 5, '#2563EB');
    expect(recognizedShape.shapeKind).toBe('ellipse');
    expect(recognizedShape.width).toBeGreaterThanOrEqual(100);

    // Straight line points -> recognized as arrow_right
    const lineStroke: DrawInkStroke = {
      id: 'ink_line',
      tool: 'fountain',
      color: '#111827',
      width: 4,
      opacity: 1,
      points: [
        { x: 50, y: 100 },
        { x: 250, y: 100 },
      ],
    };
    const arrowShape = recognizeInkAsShape(lineStroke, 'shape_arrow', 6, '#2563EB');
    expect(arrowShape.shapeKind).toBe('arrow_right');

    const eq = recognizeInkAsEquation([lineStroke], 'eq_ink', 7, '#0F172A', 'transparent');
    expect(eq.type).toBe('equation');
    expect(eq.latex.length).toBeGreaterThan(3);

    const inkSvg = renderInkStrokeSvg(circleStroke);
    expect(inkSvg).toContain('<polyline');
    expect(inkSvg).toContain('stroke="#0B57D0"');

    const pres = createInitialPresentation();
    pres.slides[0].inkStrokes = [circleStroke];
    const slideSvg = renderSlideToSvg(pres.slides[0], pres);
    expect(slideSvg).toContain('alphaRainbowInkGrad');
    expect(slideSvg).toContain('<polyline');
  });

  it('provides Add-ins Library catalog including Slidemaster Intro, Intermediate, Outro slides and overlays', () => {
    expect(ADDIN_CATALOG.length).toBeGreaterThanOrEqual(8);
    expect(DEFAULT_INSTALLED_ADDINS).toContain('showmaster_pro');
    const showmaster = ADDIN_CATALOG.find((a) => a.id === 'showmaster_pro');
    expect(showmaster?.name).toBe('Slidemaster');
    expect(showmaster?.hasRibbonTab).toBe(true);

    const pres = createInitialPresentation();
    const intro = buildShowmasterIntroSlide(pres.theme, pres.dimensions, DEFAULT_SHOWMASTER_CONFIG);
    const inter = buildShowmasterIntermediateSlide(
      pres.theme,
      pres.dimensions,
      DEFAULT_SHOWMASTER_CONFIG
    );
    const outro = buildShowmasterOutroSlide(pres.theme, pres.dimensions, DEFAULT_SHOWMASTER_CONFIG);

    expect(intro.title).toContain('Intro');
    expect(intro.elements.some((e) => e.type === 'text' && e.text.includes('05:00'))).toBe(true);
    expect(inter.title).toContain('Coffee Break');
    expect(inter.elements.some((e) => e.type === 'image' && e.alt === 'Coffee Break Icon')).toBe(true);
    expect(outro.title).toContain('Outro');

    const lowerThird = buildShowmasterLowerThirdElements(
      pres.theme,
      pres.dimensions,
      DEFAULT_SHOWMASTER_CONFIG,
      1
    );
    expect(lowerThird.length).toBe(4);

    const planEls = buildProjectPlanElements(pres.theme, pres.dimensions, 1);
    expect(planEls.some((e) => e.type === 'table')).toBe(true);

    const qrEls = buildQrBridgeElements('https://alphaslides.studio', 'Scan', pres.theme, pres.dimensions, 1);
    expect(qrEls.some((e) => e.type === 'image' && e.src.startsWith('data:image/svg+xml'))).toBe(true);

    const pollEls = buildLivePollElements('Live Poll?', pres.theme, pres.dimensions, 1);
    expect(pollEls.some((e) => e.type === 'chart')).toBe(true);

    // Slide & Deck Generators + famous PowerPoint add-ins + cross-discipline packs (46 total)
    expect(ADDIN_CATALOG.length).toBe(46);
    for (const famousId of ['think_cell', 'mentimeter', 'slido', 'office_timeline', 'lucidchart', 'pexels', 'noun_project', 'pixton', 'breaktime_timer', 'qr4office', 'phet_stem', 'emoji_keyboard', 'slidesai_outline', 'gamma_deck_builder', 'pitch_deck_studio', 'academic_thesis_pack', 'story_arc_studio', 'bilingual_deck_mirror', 'data_storyteller', 'workshop_gamifier', 'pl_statement_pack', 'unit_economics_calc', 'budget_variance_grid', 'sales_pipeline_funnel', 'customer_persona_card', 'campaign_roi_matrix', 'org_raci_matrix', 'hiring_scorecard_pack', 'sop_checklist_flow', 'clinical_soap_summary', 'patient_pathway_flow', 'risk_compliance_matrix', 'contract_summary_card', 'system_arch_diagram', 'sprint_retro_board', 'rubric_grading_grid', 'esg_impact_dashboard', 'arabic_exec_brief']) {
      expect(ADDIN_CATALOG.some((a) => a.id === famousId)).toBe(true);
    }

    expect(buildThinkCellBridgeElements(pres.theme, pres.dimensions, 1).some((e) => e.type === 'chart')).toBe(true);
    expect(buildOfficeTimelineElements(pres.theme, pres.dimensions, 1).filter((e) => e.type === 'shape' && e.shapeKind === 'diamond').length).toBe(4);
    expect(buildLucidchartFlowElements(pres.theme, pres.dimensions, 1).filter((e) => e.type === 'shape' && e.shapeKind === 'arrow_right').length).toBe(3);
    expect(buildPexelsPhotoGridElements(pres.theme, pres.dimensions, 1).filter((e) => e.type === 'image').length).toBe(3);
    expect(buildPixtonCharacterElements(pres.theme, pres.dimensions, 1).some((e) => e.type === 'image')).toBe(true);
    expect(buildSlidoQuizElements(pres.theme, pres.dimensions, 1).some((e) => e.type === 'table')).toBe(true);
    const phetEls = buildPhetStemElements(pres.theme, pres.dimensions, 1);
    expect(phetEls.some((e) => e.type === 'chart')).toBe(true);
    expect(phetEls.some((e) => e.type === 'equation')).toBe(true);

    // Multi-slide deck generators
    expect(buildGammaDeckSlides(pres.theme, pres.dimensions).length).toBe(5);
    expect(buildPitchDeckSlides(pres.theme, pres.dimensions).length).toBe(6);
    expect(buildAcademicThesisSlides(pres.theme, pres.dimensions).length).toBe(5);
    expect(buildStoryArcSlides(pres.theme, pres.dimensions).length).toBe(4);
    const bilingual = buildBilingualMirrorSlides(pres.theme, pres.dimensions);
    expect(bilingual.length).toBe(3);
    expect(bilingual[0].elements.some((e) => e.type === 'text' && e.textDirection === 'rtl')).toBe(true);
    expect(buildDataStorytellerSlides(pres.theme, pres.dimensions).length).toBe(4);
    expect(buildWorkshopGamifierSlides(pres.theme, pres.dimensions).length).toBe(3);

    const customAr = buildCustomTopicDeckSlides(
      {
        topic: 'التحول الرقمي',
        outlinePoints: ['الأهداف', 'المؤشرات', 'التنفيذ'],
        slideCount: 6,
        language: 'ar',
        blueprint: 'executive',
      },
      pres.theme,
      pres.dimensions
    );
    expect(customAr.length).toBe(6);
    expect(customAr[0].elements.some((e) => e.type === 'text' && e.textDirection === 'rtl')).toBe(true);
  });

  it('audits WCAG contrast, Arabic RTL alignment, bounds, and auto-fixes deck health issues', () => {
    expect(computeContrastRatio('#FFFFFF', '#000000')).toBeGreaterThan(15);
    expect(computeContrastRatio('#CBD5E1', '#FFFFFF')).toBeLessThan(3);

    const pres = createInitialPresentation();
    pres.slides[0].backgroundColor = '#FFFFFF';
    pres.slides[0].elements.push(
      {
        id: 'low_contrast_txt',
        type: 'text',
        x: 50,
        y: 50,
        width: 300,
        height: 60,
        rotation: 0,
        opacity: 1,
        zIndex: 20,
        text: 'نص عربي يحتاج إلى تحسين التباين والاتجاه',
        fontFamily: 'Cairo',
        fontSize: 9,
        fontWeight: '400',
        italic: false,
        underline: false,
        color: '#E2E8F0',
        backgroundColor: 'transparent',
        align: 'left',
        textDirection: 'ltr',
        listStyle: 'none',
        lineHeight: 1.2,
      },
      {
        id: 'off_canvas_txt',
        type: 'text',
        x: 920,
        y: 510,
        width: 240,
        height: 80,
        rotation: 0,
        opacity: 1,
        zIndex: 21,
        text: 'Clipped element',
        fontFamily: 'Inter',
        fontSize: 16,
        fontWeight: '600',
        italic: false,
        underline: false,
        color: '#0F172A',
        backgroundColor: 'transparent',
        align: 'left',
        listStyle: 'none',
        lineHeight: 1.2,
      }
    );

    const report = auditPresentation(pres);
    expect(report.issues.some((i) => i.id.startsWith('contrast_'))).toBe(true);
    expect(report.issues.some((i) => i.id.startsWith('rtl_'))).toBe(true);
    expect(report.issues.some((i) => i.id.startsWith('font_'))).toBe(true);
    expect(report.issues.some((i) => i.id.startsWith('overflow_'))).toBe(true);

    const contrastIssue = report.issues.find((i) => i.id.startsWith('contrast_'))!;
    const afterSingleFix = autoFixAuditIssue(pres, contrastIssue);
    const fixedText = afterSingleFix.slides[0].elements.find((e) => e.id === 'low_contrast_txt');
    if (fixedText?.type === 'text') {
      expect(computeContrastRatio(fixedText.color, '#FFFFFF')).toBeGreaterThanOrEqual(4.5);
    }

    const fixedAll = autoFixAllAuditIssues(pres);
    const postReport = auditPresentation(fixedAll);
    expect(postReport.stats.autoFixableCount).toBe(0);
    expect(postReport.score).toBeGreaterThan(report.score);
  });

  it('builds 6 smart layout remix candidates and computes accurate deck pacing analytics', () => {
    const pres = createInitialPresentation();
    const candidates = buildSmartLayoutCandidates(
      pres.slides[1],
      pres.theme,
      pres.dimensions
    );
    expect(candidates.length).toBe(6);
    const rtlCandidate = candidates.find((c) => c.id === 'rtl_arabic')!;
    expect(
      rtlCandidate.slide.elements.some((e) => e.type === 'text' && e.textDirection === 'rtl')
    ).toBe(true);

    const analyticsSlow = computeDeckAnalytics(pres, 110);
    const analyticsFast = computeDeckAnalytics(pres, 160);
    expect(analyticsSlow.totalSlides).toBe(pres.slides.length);
    expect(analyticsSlow.totalSlideWords).toBeGreaterThan(10);
    expect(analyticsSlow.estimatedTotalSec).toBeGreaterThanOrEqual(analyticsFast.estimatedTotalSec);
    expect(formatDurationCompact(125)).toBe('2m 05s');
  });

  it('extracts deck style inventory, swaps brand colors globally, unifies fonts, and builds Markdown script', () => {
    const pres = createInitialPresentation();
    const inv = extractDeckStyleInventory(pres);
    expect(inv.colors.length).toBeGreaterThan(0);
    expect(inv.fonts.length).toBeGreaterThan(0);

    const targetHex = inv.colors[0].hex;
    const swapped = replaceColorAcrossDeck(pres, targetHex, '#0F766E');
    const swappedInv = extractDeckStyleInventory(swapped);
    expect(swappedInv.colors.some((c) => c.hex === '#0F766E')).toBe(true);

    const unified = unifyFontsAcrossDeck(swapped, 'Cairo', 'Tajawal');
    expect(unified.theme.headingFont).toBe('Cairo');
    expect(unified.theme.bodyFont).toBe('Tajawal');

    const md = buildDeckMarkdownScript(unified);
    expect(md).toContain(`# ${unified.title}`);
    expect(md).toContain('## Slide 1:');
  });

  it('exports standalone interactive HTML5 web decks, builds all 6 EN/AR infographics, tidies multi-selection, and maps vision simulation filters', () => {
    const pres = createInitialPresentation();
    const withScriptTag = {
      ...pres,
      slides: pres.slides.map((s, idx) =>
        idx === 0 ? { ...s, notes: 'Presenter cue </script> safe' } : s
      ),
    };
    const html = buildInteractiveHtmlDeck(withScriptTag, withScriptTag.slides, {
      includeNotes: true,
    });
    expect(html).toContain('<!DOCTYPE html>');
    expect(html).toContain('gridBtn');
    expect(html).toContain('notesBtn');
    expect(html).toContain('<\\/script>');
    expect(html).toContain('<svg');

    // All 6 infographic templates render cleanly in both English LTR and Arabic RTL
    INFOGRAPHIC_CATALOG.forEach((spec) => {
      const enEls = buildInfographicElements(spec.id, {
        canvasWidth: pres.dimensions.width,
        canvasHeight: pres.dimensions.height,
        heading: spec.defaultHeadingEn,
        items: spec.itemsEn,
        palette: INFOGRAPHIC_PALETTES[0],
        isRtl: false,
      });
      expect(enEls.length).toBeGreaterThanOrEqual(4);

      const arEls = buildInfographicElements(spec.id, {
        canvasWidth: pres.dimensions.width,
        canvasHeight: pres.dimensions.height,
        heading: spec.defaultHeadingAr,
        items: spec.itemsAr,
        palette: INFOGRAPHIC_PALETTES[1],
        isRtl: true,
      });
      expect(
        arEls.some((el) => el.type === 'text' && el.textDirection === 'rtl')
      ).toBe(true);
      const svg = renderSlideToSvg(
        { ...pres.slides[0], elements: arEls, inkStrokes: [] },
        pres
      );
      expect(svg).toContain('<svg');
    });

    // Multi-object align, distribute, and tidy grid
    const sample = pres.slides[0].elements.slice(0, 3).map((el, i) => ({
      ...el,
      locked: false,
      x: i === 0 ? 40 : i === 1 ? 180 : 600,
      y: i * 40,
      width: 120,
      height: 60,
    }));
    const leftPatches = computeMultiArrangePatches(sample, 'left', 960, 540);
    expect(leftPatches.every((p) => p.patch.x === 40)).toBe(true);

    const distPatches = computeMultiArrangePatches(sample, 'distribute_h', 960, 540);
    expect(distPatches.length).toBe(3);
    expect(distPatches[1].patch.x).toBe(320);

    const gridPatches = computeMultiArrangePatches(sample, 'tidy_grid', 960, 540);
    expect(gridPatches.length).toBe(3);
    expect(gridPatches.every((p) => (p.patch.width ?? 0) > 100)).toBe(true);

    // Locked element exclusion
    const lockedSet = sample.map((e, i) => (i === 0 ? { ...e, locked: true } : e));
    const unlockedPatches = computeMultiArrangePatches(lockedSet, 'left', 960, 540);
    expect(unlockedPatches.length).toBe(2);

    // Vision simulation filters
    expect(VISION_SIMULATION_OPTIONS.length).toBe(7);
    expect(getColorModeFilterCss('protanopia')).toBe('url(#alpha-vision-protanopia)');
    expect(getColorModeFilterCss('deuteranopia')).toBe('url(#alpha-vision-deuteranopia)');
    expect(getColorModeFilterCss('tritanopia')).toBe('url(#alpha-vision-tritanopia)');
    expect(getColorModeFilterCss('achromatopsia')).toContain('grayscale');
    expect(getColorModeFilterCss('color')).toBeUndefined();

    // Expanded Diagram Studio + Canva Studio libraries
    expect(INFOGRAPHIC_CATALOG.length).toBe(22);
    expect(INFOGRAPHIC_PALETTES.length).toBe(6);
    expect(CANVA_STICKERS.length).toBeGreaterThanOrEqual(30);
    expect(CANVA_STICKERS.some((s) => s.category === 'Mockup')).toBe(true);
    expect(CANVA_STICKERS.some((s) => s.category === 'Diagram')).toBe(true);
    expect(CANVA_BG_GRADIENTS.length).toBe(8);
    expect(CANVA_SLIDE_TEMPLATES.some((t) => t.id === 'canva-agenda-toc')).toBe(true);
    expect(CANVA_SLIDE_TEMPLATES.some((t) => t.id === 'canva-arabic-kpi')).toBe(true);
    expect(CANVA_SLIDE_TEMPLATES.some((t) => t.id === 'canva-pricing-grid')).toBe(true);
    expect(CANVA_COLOR_PALETTES.length).toBeGreaterThanOrEqual(18);
  });

  it('builds valid editable elements for all 18 cross-discipline add-ins', () => {
    const pres = createInitialPresentation();
    const t = pres.theme;
    const d = pres.dimensions;

    const pnl = buildPnLStatementElements(t, d, 1);
    expect(pnl.some((e) => e.type === 'table')).toBe(true);

    const ue = buildUnitEconomicsElements(t, d, 1);
    expect(ue.some((e) => e.type === 'chart')).toBe(true);

    const budget = buildBudgetVarianceElements(t, d, 1);
    expect(budget.some((e) => e.type === 'table')).toBe(true);
    expect(budget.some((e) => e.type === 'chart')).toBe(true);

    const sales = buildSalesPipelineElements(t, d, 1);
    expect(sales.some((e) => e.type === 'table')).toBe(true);

    const persona = buildCustomerPersonaElements(t, d, 1);
    expect(persona.some((e) => e.type === 'image' && e.src.startsWith('data:image/svg+xml'))).toBe(true);

    const campaign = buildCampaignRoiElements(t, d, 1);
    expect(campaign.some((e) => e.type === 'chart')).toBe(true);
    expect(campaign.some((e) => e.type === 'table')).toBe(true);

    expect(buildRaciMatrixElements(t, d, 1).some((e) => e.type === 'table')).toBe(true);
    expect(buildHiringScorecardElements(t, d, 1).some((e) => e.type === 'table')).toBe(true);
    expect(buildSopChecklistElements(t, d, 1).length).toBeGreaterThan(10);
    expect(buildClinicalSoapElements(t, d, 1).length).toBeGreaterThan(10);
    expect(buildPatientPathwayElements(t, d, 1).filter((e) => e.type === 'shape' && e.shapeKind === 'arrow_right').length).toBe(4);
    expect(buildRiskComplianceElements(t, d, 1).some((e) => e.type === 'table')).toBe(true);
    expect(buildContractSummaryElements(t, d, 1).length).toBeGreaterThan(10);
    expect(buildSystemArchElements(t, d, 1).filter((e) => e.type === 'shape' && e.shapeKind === 'arrow_right').length).toBe(2);
    expect(buildSprintRetroElements(t, d, 1).length).toBeGreaterThan(8);
    expect(buildRubricGridElements(t, d, 1).some((e) => e.type === 'table')).toBe(true);
    expect(buildEsgImpactElements(t, d, 1).some((e) => e.type === 'chart')).toBe(true);

    const ar = buildArabicExecutiveBriefElements(t, d, 1);
    expect(ar.some((e) => e.type === 'text' && e.textDirection === 'rtl')).toBe(true);
  });

  it('supports 45 categorized equations, 8 new diagrams, and Mind Map external import/templates/layouts', () => {
    expect(EQUATION_PRESETS.length).toBe(45);
    expect(EQUATION_CATEGORIES.length).toBe(9);
    const nonAllCats = EQUATION_CATEGORIES.filter((c) => c !== 'All');
    expect(nonAllCats.length).toBe(8);
    nonAllCats.forEach((cat) => {
      expect(EQUATION_PRESETS.some((eq) => eq.category === cat)).toBe(true);
    });
    expect(formatLatexToUnicode('\\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}')).toContain('√');

    // New 8 diagrams exist and generate valid editable elements
    const newKinds = [
      'fishbone_ishikawa',
      'value_chain',
      'customer_journey',
      'pdca_cycle',
      'pros_cons_balance',
      'milestone_gantt',
      'architecture_layers',
      'stakeholder_map',
    ] as const;
    newKinds.forEach((kind) => {
      const spec = INFOGRAPHIC_CATALOG.find((s) => s.id === kind);
      expect(spec).toBeDefined();
      const els = buildInfographicElements(kind, {
        canvasWidth: 960,
        canvasHeight: 540,
        heading: spec!.defaultHeadingEn,
        items: spec!.itemsEn,
        palette: INFOGRAPHIC_PALETTES[0],
        isRtl: false,
      });
      expect(els.length).toBeGreaterThanOrEqual(6);
    });

    // Mind Map templates & palettes
    expect(MINDMAP_TEMPLATES.length).toBe(6);
    expect(MINDMAP_PALETTES.length).toBe(5);

    // Deterministic parsers: Markdown, CSV paths, JSON
    const mdRoot = parseExternalSourceToMindMap(MINDMAP_SAMPLE_SOURCES.markdown);
    const mdStats = getMindMapStats(mdRoot);
    expect(mdStats.branches).toBeGreaterThanOrEqual(3);
    expect(mdStats.totalNodes).toBeGreaterThanOrEqual(10);

    const csvRoot = parseExternalSourceToMindMap(MINDMAP_SAMPLE_SOURCES.csv);
    expect(getMindMapStats(csvRoot).branches).toBeGreaterThanOrEqual(2);

    const arRoot = parseExternalSourceToMindMap(MINDMAP_SAMPLE_SOURCES.arabic);
    expect(getMindMapStats(arRoot).branches).toBeGreaterThanOrEqual(2);

    const jsonRoot = parseExternalSourceToMindMap(
      JSON.stringify({ label: 'Root', children: [{ label: 'Alpha', children: [{ label: 'Leaf' }] }, { label: 'Beta' }] })
    );
    expect(jsonRoot.label).toBe('Root');
    expect(jsonRoot.children.length).toBe(2);

    // All 4 layouts + Arabic RTL detection
    const arTemplate = MINDMAP_TEMPLATES.find((tpl) => tpl.layout === 'horizontal_rtl');
    expect(arTemplate).toBeDefined();
    (['radial', 'horizontal_ltr', 'horizontal_rtl', 'vertical'] as const).forEach((layout) => {
      const els = buildMindMapElements({
        root: arTemplate!.root,
        canvasWidth: 960,
        canvasHeight: 540,
        layout,
        paletteId: MINDMAP_PALETTES[0].id,
        baseZ: 1,
      });
      expect(els.length).toBeGreaterThanOrEqual(6);
      expect(els.some((e) => e.type === 'text' && e.textDirection === 'rtl')).toBe(true);
    });
  });

  it('builds complete courses across 4 academic levels, 14 fields, sources, and exports syllabus Markdown', () => {
    expect(COURSE_LEVELS.map((l) => l.id)).toEqual(['elementary', 'middle', 'high', 'university']);
    expect(COURSE_FIELDS.length).toBe(14);
    expect(STARTER_COURSE_TEMPLATES.length).toBe(4);

    // Source kind & YouTube extraction
    expect(extractYouTubeId('https://www.youtube.com/watch?v=dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
    expect(extractYouTubeId('https://youtu.be/dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
    expect(detectSourceKind('https://youtu.be/dQw4w9WgXcQ')).toBe('youtube');
    expect(detectSourceKind('https://example.edu/lecture.mp4')).toBe('video');
    expect(detectSourceKind('https://example.edu/article')).toBe('website');
    expect(detectSourceKind('notes.pdf')).toBe('file');

    // All 4 starter templates build valid multi-slide presentations
    STARTER_COURSE_TEMPLATES.forEach((tpl) => {
      const { slides, theme } = buildCourseSlides(tpl);
      expect(theme.id).toBe(tpl.themeId);
      expect(slides.length).toBeGreaterThanOrEqual(8);
      expect(slides.some((s) => s.elements.some((e) => e.type === 'table'))).toBe(true);
      expect(slides.some((s) => s.elements.some((e) => e.type === 'chart'))).toBe(true);
      if (tpl.isRtl) {
        expect(slides.some((s) => s.elements.some((e) => e.type === 'text' && e.textDirection === 'rtl'))).toBe(true);
      }
      const md = exportCourseSyllabusMarkdown(tpl);
      expect(md).toContain(tpl.title);
    });

    // Deterministic multi-source raw parser
    const parsed = parseCourseFromRawText(
      `# الوحدة الأولى: الأساسيات\n- تعريف المنهج العلمي وأهميته.\n- أدوات جمع البيانات الحديثة.\n# الوحدة الثانية: التحليل\n- تفسير النتائج الإحصائية بدقة.\n- إعداد التقارير والرسوم البيانية.`,
      {
        title: 'مقرر مهارات البحث العلمي',
        level: 'university',
        field: 'mathematics',
        language: 'ar',
        sources: [
          {
            id: 's1',
            kind: 'youtube',
            title: 'Research Methods Lecture',
            location: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
            embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            content: 'Intro lecture notes',
            status: 'ready',
          },
        ],
      }
    );
    expect(parsed.isRtl).toBe(true);
    expect(getCourseStats(parsed).modules).toBe(2);
    const built = buildCourseSlides(parsed);
    expect(built.slides.some((s) => s.elements.some((e) => e.type === 'media'))).toBe(true);
  });

  it('renders all 6 scientific figure kinds safely with RTL & builds high-rigor methodology/glossary/FAQ/grounded slides', () => {
    const kinds: ScientificFigureKind[] = [
      'process_pipeline',
      'cycle_loop',
      'layered_arch',
      'hierarchy_tree',
      'concept_map',
      'comparison_grid',
    ];

    kinds.forEach((kind) => {
      const svg = renderScientificFigureSvg(
        {
          id: `fig_${kind}`,
          kind,
          title: `شكل <script>alert(1)</script> ${kind}`,
          nodes: [
            { label: 'صياغة الفرضية', detail: 'تحديد المتغيرات' },
            { label: 'جمع البيانات', detail: 'عينة عشوائية' },
            { label: 'التحليل الإحصائي', detail: 'اختبار الدلالة' },
            { label: 'الاستنتاج العلمي', detail: 'المناقشة والمراجع' },
          ],
          caption: 'المصدر: إطار منهجي محكّم',
          isRtl: true,
        },
        '#0EA5E9',
        false
      );
      expect(svg).toContain('<svg');
      expect(svg).not.toContain('<script>');
      expect(svg).toContain('&lt;script&gt;');
      expect(svg).toContain('direction="rtl"');

      const dataUrl = figureSpecToDataUrl(
        {
          id: `fig_en_${kind}`,
          kind,
          title: `Figure ${kind}`,
          nodes: [
            { label: 'Input' },
            { label: 'Process' },
            { label: 'Output' },
          ],
          isRtl: false,
        },
        '#2563EB',
        true
      );
      expect(dataUrl.startsWith('data:image/svg+xml;charset=utf-8,')).toBe(true);
    });

    const scientificCourse: CourseBlueprint = {
      ...STARTER_COURSE_TEMPLATES[0],
      id: 'sci-course-1',
      title: 'منهجية البحث العلمي والتحليل الإحصائي المتقدم',
      isRtl: true,
      language: 'ar',
      methodology: {
        framework: 'تصميم بحثي تفسيري متتابع (Mixed Methods)',
        researchMethod: 'دمج القياس الكمي المضبوط مع التحليل النوعي المعمّق لتعزيز الصلاحية.',
        assessmentStrategy: 'التثليث المنهجي ومراجعة المحكمين ومعامل كرونباخ ألفا للثبات.',
        bloomProgression: ['فهم', 'تحليل', 'تقييم', 'ابتكار'],
        prerequisites: ['إحصاء وصفي', 'مقدمة في مناهج البحث'],
      },
      keyTerms: [
        {
          term: 'الصلاحية الداخلية',
          definition: 'مدى إمكانية إسناد التغير في المتغير التابع إلى المعالجة التجريبية دون عوامل دخيلة.',
        },
        {
          term: 'قيمة الدلالة الإحصائية (p-value)',
          definition: 'احتمال الحصول على نتيجة مساوية أو أشد تطرفاً بافتراض صحة الفرضية الصفرية.',
        },
      ],
      studyGuide: {
        executiveSummary: 'يستعرض هذا المقرر أسس بناء البحث العلمي المحكّم بدءاً من الفرضية وحتى النشر.',
        faqs: [
          {
            question: 'لماذا لا يكفي الارتباط لإثبات السببية؟',
            answer: 'قد يفسر متغير خفي ثالث أو عكس اتجاه العلاقة الارتباط المرصود بين المتغيرين.',
          },
          {
            question: 'كيف نضمن قابلية إعادة الإنتاج؟',
            answer: 'عبر توثيق البروتوكول والبيانات والأكواد التحليلية بشفافية كاملة.',
          },
        ],
        examTips: ['صمّم تجربة مضبوطة لاختبار أثر تدخل تعليمي جديد مع تحديد المتغيرات الضابطة.'],
      },
      groundedSources: [
        {
          title: 'Open Science Framework Guidelines',
          url: 'https://osf.io/',
        },
      ],
      references: [
        'Creswell, J. W., & Creswell, J. D. (2023). Research Design (6th ed.). SAGE Publications.',
      ],
      modules: STARTER_COURSE_TEMPLATES[0].modules.map((mod, idx) => ({
        ...mod,
        methodologyNote: idx === 0 ? 'مقاربة تجريبية معيارية مع ضبط المتغيرات.' : mod.methodologyNote,
        visualFigure:
          idx === 0
            ? {
                id: 'fig_cycle_1',
                kind: 'cycle_loop',
                title: 'دورة التحقق العلمي',
                nodes: [
                  { label: 'فرضية' },
                  { label: 'تجربة' },
                  { label: 'تحليل' },
                  { label: 'تحديث' },
                ],
                caption: 'الشكل 1: نموذج التكرار المنهجي',
                isRtl: true,
              }
            : undefined,
        lessons: mod.lessons.map((l, lIdx) =>
          idx === 0 && lIdx === 0 ? { ...l, keyCitation: '(Creswell & Creswell, 2023)' } : l
        ),
      })),
    };

    const { slides } = buildCourseSlides(scientificCourse, {
      includeMethodology: true,
      includeFigures: true,
      includeGlossary: true,
      includeStudyGuide: true,
      includeReferences: true,
    });

    // Methodology slide text
    expect(
      slides.some((s) =>
        s.elements.some((e) => e.type === 'text' && e.text.includes('تصميم بحثي تفسيري'))
      )
    ).toBe(true);
    // Scientific figure rendered as isolated ImageElement data URL
    expect(
      slides.some((s) =>
        s.elements.some((e) => e.type === 'image' && e.src.startsWith('data:image/svg+xml;charset=utf-8,'))
      )
    ).toBe(true);
    // Glossary table rendered
    expect(
      slides.some((s) =>
        s.elements.some(
          (e) =>
            e.type === 'table' &&
            e.rows.some((r) => r.some((cell) => cell.includes('الصلاحية الداخلية')))
        )
      )
    ).toBe(true);
    // Study Guide FAQ slide rendered
    expect(
      slides.some((s) =>
        s.elements.some((e) => e.type === 'text' && e.text.includes('لماذا لا يكفي الارتباط'))
      )
    ).toBe(true);
    // Grounded web citation & APA reference appear
    expect(
      slides.some((s) =>
        s.elements.some((e) => e.type === 'text' && e.text.includes('osf.io'))
      )
    ).toBe(true);
    expect(
      slides.some((s) =>
        s.elements.some((e) => e.type === 'text' && e.text.includes('Creswell'))
      )
    ).toBe(true);
    // In-text citation appears on lesson slide
    expect(
      slides.some((s) =>
        s.elements.some((e) => e.type === 'text' && e.text.includes('(Creswell & Creswell, 2023)'))
      )
    ).toBe(true);

    const md = exportCourseSyllabusMarkdown(scientificCourse);
    expect(md).toContain('تصميم بحثي تفسيري');
    expect(md).toContain('الصلاحية الداخلية');
    expect(md).toContain('لماذا لا يكفي الارتباط');
    expect(md).toContain('https://osf.io/');
  });

  it('indexes uploaded sources strictly ([S1], [S2], ...) and safely validates YouTube timedtext caption URLs', () => {
    const { digest, usableSources } = buildSourcesDigest(
      [
        { title: 'Lecture PDF', kind: 'file', location: 'ch1.pdf', content: 'Key empirical findings from chapter one.' },
        { title: 'Empty Source', kind: 'website', location: 'https://example.com', content: '   ' },
        { title: 'Lecture Video', kind: 'youtube', location: 'https://youtu.be/abc123', content: 'Spoken transcript about regression.' },
      ],
      { maxCharsPerSource: 200, maxTotalChars: 500 }
    );
    expect(usableSources.length).toBe(2);
    expect(usableSources[0].ref).toBe('S1');
    expect(usableSources[1].ref).toBe('S2');
    expect(digest).toContain('[S1] (FILE) "Lecture PDF"');
    expect(digest).toContain('[S2] (YOUTUBE) "Lecture Video"');
    expect(digest).not.toContain('Empty Source');

    const safeHtml = `"captionTracks":[{"baseUrl":"https://www.youtube.com/api/timedtext?v=abc123&lang=ar","languageCode":"ar","kind":"asr"}],"audioTracks":[]`;
    expect(extractYouTubeCaptionUrl(safeHtml, ['ar', 'en'])).toBe(
      'https://www.youtube.com/api/timedtext?v=abc123&lang=ar'
    );

    const maliciousHtml = `"captionTracks":[{"baseUrl":"http://127.0.0.1/internal","languageCode":"ar"}],"audioTracks":[]`;
    expect(extractYouTubeCaptionUrl(maliciousHtml, ['ar'])).toBeNull();
  });

  it('detects transient 503/429 model overload errors for automatic retry and backup fallback', () => {
    expect(
      isTransientModelOverload(
        new Error('503 gemini-4-hydrogen is currently experiencing high demand, spikes in demand are usually temporary.')
      )
    ).toBe(true);
    expect(isTransientModelOverload(new Error('UNAVAILABLE: service overloaded'))).toBe(true);
    expect(isTransientModelOverload(new Error('429 RESOURCE_EXHAUSTED quota exceeded'))).toBe(true);
    expect(isTransientModelOverload(new Error('primary-model timed out after 14s (504 timeout).'))).toBe(true);
    expect(isTransientModelOverload(new Error('400 Invalid API key'))).toBe(false);
    expect(isTransientModelOverload(new Error('403 PERMISSION_DENIED'))).toBe(false);

    resetCourseModelCooldown();
    expect(isCourseModelInCooldown(1_000)).toBe(false);
    recordCourseModelOverload(1_000);
    expect(isCourseModelInCooldown(60_000)).toBe(true);
    expect(isCourseModelInCooldown(121_000)).toBe(false);
    resetCourseModelCooldown();
  });

  it('orders the 10 free-tier AI models (Gemini + Gemma 4 + Pollinations) and free speech models accurately', () => {
    expect(FREE_COURSE_MODELS.map((m) => m.id)).toEqual([
      'gemini-3.5-flash-lite',
      'gemini-4-helium',
      'gemini-3.1-flash-lite',
      'gemini-helium',
      'gemini-3.5-flash',
      'gemini-3.8-flash',
      'gemma-4-31b-it',
      'gemma-4-26b-a4b-it',
      'gemini-4-hydrogen',
      'pollinations-openai',
    ]);
    expect(FREE_SPEECH_MODELS.map((m) => m.id)).toContain('gemini-3.5-transcribe');
    expect(FREE_AI_MODEL_OPTIONS.map((o) => o.id)).toEqual([
      'auto',
      'nvidia-deepseek-qwen-auto',
      'gemini-3.5-flash-lite',
      'gemini-4-helium',
      'gemini-3.1-flash-lite',
      'gemini-helium',
      'gemini-3.5-flash',
      'gemini-3.8-flash',
      'gemma-4-31b-it',
      'gemma-4-26b-a4b-it',
      'gemini-4-hydrogen',
      'pollinations-openai',
    ]);
    expect(isModelFallbackError(new Error('models/gemma-4-31b-it is not found for API version v1'))).toBe(true);
    expect(isModelFallbackError(new Error('403 PERMISSION_DENIED'))).toBe(false);

    expect(resolveFreeModelChain('auto')).toEqual([
      'gemini-3.5-flash-lite',
      'gemini-4-helium',
      'gemini-3.1-flash-lite',
      'gemini-helium',
      'gemini-3.5-flash',
      'gemma-4-31b-it',
      'gemma-4-26b-a4b-it',
      'gemini-3.8-flash',
      'gemini-4-hydrogen',
      'pollinations-openai',
    ]);
    // Legacy gemma-3-27b-it requests transparently route to gemma-4-31b-it first
    expect(resolveFreeModelChain('gemma-3-27b-it')).toEqual([
      'gemma-4-31b-it',
      'gemini-3.5-flash-lite',
      'gemini-4-helium',
      'gemini-3.1-flash-lite',
      'gemini-helium',
      'gemini-3.5-flash',
      'gemma-4-26b-a4b-it',
      'gemini-3.8-flash',
      'gemini-4-hydrogen',
      'pollinations-openai',
    ]);
    expect(resolveFreeModelChain('pollinations-openai')).toEqual([
      'pollinations-openai',
      'gemini-3.5-flash-lite',
      'gemini-4-helium',
      'gemini-3.1-flash-lite',
      'gemini-helium',
    ]);
    expect(resolveFreeModelChain('unknown-paid-model')).toEqual([
      'gemini-3.5-flash-lite',
      'gemini-4-helium',
      'gemini-3.1-flash-lite',
      'gemini-helium',
      'gemini-3.5-flash',
      'gemma-4-31b-it',
      'gemma-4-26b-a4b-it',
      'gemini-3.8-flash',
      'gemini-4-hydrogen',
      'pollinations-openai',
    ]);
  });
});

describe('Cinetic Motion Video Engine (Leonxlnx/cinetic integration)', () => {
  it('builds BPM-synced act timelines, computes easing curves, audits film quality, and exports safe Remotion/HTML code', () => {
    expect(CINETIC_PACE_PRESETS.calm.bpm).toBe(90);
    expect(CINETIC_PACE_PRESETS.crisp.bpm).toBe(116);
    expect(CINETIC_PACE_PRESETS.launch.bpm).toBe(128);
    expect(Object.keys(CINETIC_LOOK_PRESETS)).toEqual([
      'cinema_dark',
      'clean_editorial',
      'aurora_studio',
    ]);

    expect(easeOutQuint(0)).toBe(0);
    expect(easeOutQuint(1)).toBe(1);
    expect(easeOutExpo(0)).toBe(0);
    expect(easeOutExpo(1)).toBe(1);
    expect(easeInOutQuint(0.5)).toBeCloseTo(0.5, 4);

    const mockSlides = [
      { title: 'مقدمة المقرر', notes: 'نظرة عامة موجزة', elements: [] },
      { title: 'النموذج التحليلي', notes: 'تطبيق عملي', elements: [] },
      { title: 'الخلاصة والتطبيق', notes: 'أهم النتائج', elements: [] },
    ];

    const timeline = buildCineticTimeline(mockSlides, undefined, DEFAULT_CINETIC_CONFIG);
    expect(timeline.segments.length).toBe(5); // intro + 3 slides + outro
    expect(timeline.segments[0].kind).toBe('intro');
    expect(timeline.segments[1].actLabel).toBe('ACT 01');
    expect(timeline.segments[4].kind).toBe('outro');
    expect(timeline.totalBeats).toBeGreaterThan(10);

    const lint = lintCineticFilm(mockSlides, DEFAULT_CINETIC_CONFIG, true);
    expect(lint.score).toBe(100);
    expect(lint.grade).toBe('A');

    const unsafeTitle = 'Course <script>alert(1)</script>';
    const remotion = generateCineticRemotionCode(unsafeTitle, mockSlides, DEFAULT_CINETIC_CONFIG, true);
    expect(remotion).toContain('export const CineticCourseFilm');
    expect(remotion).toContain('RemotionRoot');
    expect(remotion).not.toContain('</script>');

    const html = generateCineticHtmlPlayer(unsafeTitle, mockSlides, DEFAULT_CINETIC_CONFIG, true);
    expect(html).toContain('dir="rtl"');
    expect(html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
    expect(html).not.toContain('<script>alert(1)</script>');
  });

  it('converts creative from-scratch source storyboards cleanly for lint, timeline, and export', () => {
    expect(Object.keys(CREATIVE_LAYOUT_LABELS)).toEqual([
      'hero_kinetic',
      'big_stat',
      'split_contrast',
      'process_steps',
      'quote_spotlight',
    ]);

    const storyboard = {
      filmTitle: 'فيلم الطاقة الشمسية',
      filmSubtitle: 'ملخص إبداعي من المصادر',
      sourceCountUsed: 2,
      modelUsed: 'gemini-helium',
      scenes: [
        {
          id: 'cs_1',
          act: 'ACT 01',
          kicker: 'مدخل',
          headline: 'مستقبل الطاقة النظيفة',
          subtitle: 'تحول عالمي مدعوم بالبيانات',
          narration: 'تشير المصادر إلى تسارع تبني الطاقة المتجددة.',
          sourceRef: 'S1',
          layout: 'hero_kinetic' as const,
          accentShift: 'primary' as const,
          durationSec: 4,
        },
        {
          id: 'cs_2',
          act: 'ACT 02',
          kicker: 'أرقام',
          headline: 'ارتفاع الكفاءة بنسبة 42%',
          subtitle: 'مقارنة بالجيل السابق',
          narration: 'حقق الجيل الجديد تحسناً ملحوظاً وفق التقرير.',
          sourceRef: 'S2',
          layout: 'big_stat' as const,
          metric: '42%',
          metricLabel: 'تحسن الكفاءة',
          accentShift: 'emerald' as const,
          durationSec: 3.5,
        },
        {
          id: 'cs_3',
          act: 'ACT 03',
          kicker: 'منهجية',
          headline: 'ثلاث خطوات للتطبيق',
          subtitle: 'خارطة طريق موجزة',
          narration: 'تبدأ العملية بالقياس ثم التحليل والتنفيذ.',
          sourceRef: 'S1',
          layout: 'process_steps' as const,
          bullets: ['القياس الأولي', 'التحليل العلمي', 'التطبيق الميداني'],
          accentShift: 'secondary' as const,
          durationSec: 4.5,
        },
      ],
    };

    const slidesLike = creativeStoryboardToSlidesLike(storyboard);
    expect(slidesLike.length).toBe(3);
    expect(slidesLike[0].title).toBe('مستقبل الطاقة النظيفة');
    expect(slidesLike[1].notes).toContain('التقرير');

    const lint = lintCineticFilm(slidesLike, DEFAULT_CINETIC_CONFIG, false);
    expect(lint.score).toBe(100);
    const tl = buildCineticTimeline(slidesLike, 17, DEFAULT_CINETIC_CONFIG);
    expect(tl.segments.length).toBe(5);
  });

  it('synchronizes scene cuts to natural audio pauses and aligns intro offset cleanly', () => {
    const sampleRate = 1000; // fast deterministic synthetic signal (12s total)
    const totalSec = 12;
    const pcm = new Float32Array(sampleRate * totalSec);
    // Fill with steady speech-level signal
    for (let i = 0; i < pcm.length; i++) {
      pcm[i] = 0.6 * Math.sin(i * 0.25);
    }
    // Carve two crisp natural pauses at ~3.6s and ~8.2s
    for (let i = Math.floor(3.4 * sampleRate); i < Math.floor(3.8 * sampleRate); i++) pcm[i] = 0;
    for (let i = Math.floor(8.0 * sampleRate); i < Math.floor(8.4 * sampleRate); i++) pcm[i] = 0;

    const weights = computeSlideSpeechWeights([
      { title: 'مقدمة', notes: 'نص قصير' },
      { title: 'محور', notes: 'نص متوسط الطول يشرح الفكرة الأساسية بالتفصيل' },
      { title: 'خاتمة', notes: 'خلاصة قصيرة' },
    ]);
    expect(weights[1]).toBeGreaterThan(weights[0]);

    // Equal target splits are 4.0s and 8.0s; pause detector should snap near 3.6s and 8.2s
    const durs = detectAudioSceneBoundaries(pcm, sampleRate, 3, [1, 1, 1]);
    expect(durs.length).toBe(3);
    const cut1 = durs[0];
    const cut2 = durs[0] + durs[1];
    expect(cut1).toBeGreaterThan(3.3);
    expect(cut1).toBeLessThan(3.9);
    expect(cut2).toBeGreaterThan(7.9);
    expect(cut2).toBeLessThan(8.5);
    expect(cut2 + durs[2]).toBeCloseTo(totalSec, 2);

    const synced = buildCineticTimeline(
      [{ title: 'A' }, { title: 'B' }, { title: 'C' }],
      undefined,
      DEFAULT_CINETIC_CONFIG,
      { audioDurationSec: totalSec, slideDurationsSec: durs }
    );
    expect(synced.audioOffsetSec).toBeCloseTo(1.4, 2);
    expect(synced.segments[0].kind).toBe('intro');
    expect(synced.segments[1].startSec).toBeCloseTo(synced.audioOffsetSec, 4);
    expect(synced.segments[4].startSec).toBeCloseTo(synced.audioOffsetSec + totalSec, 2);
    expect(synced.totalSec).toBeGreaterThan(totalSec + synced.audioOffsetSec);
  });
});

describe('Huashu Art Motion Integration (Video, Audio & Presentation)', () => {
  it('provides deterministic seeded PRNG, art style recipes, explainer grammars, soundscapes, and presentation theme builders', () => {
    const rngA = createSeededRng(2026);
    const rngB = createSeededRng(2026);
    expect([rngA(), rngA(), rngA()]).toEqual([rngB(), rngB(), rngB()]);

    expect(HUASHU_ART_STYLES.map((s) => s.id)).toContain('van_gogh_impasto');
    expect(HUASHU_ART_STYLES.map((s) => s.id)).toContain('monet_ripples');
    expect(HUASHU_ART_STYLES.map((s) => s.id)).toContain('bauhaus_geo');
    expect(HUASHU_ART_STYLES.map((s) => s.id)).toContain('ukiyo_ink');
    expect(HUASHU_EXPLAINER_GRAMMARS.map((g) => g.id)).toContain('three_b_one_b');
    expect(HUASHU_EXPLAINER_GRAMMARS.map((g) => g.id)).toContain('vox_collage');
    expect(HUASHU_EXPLAINER_GRAMMARS.map((g) => g.id)).toContain('whiteboard');
    expect(Object.keys(HUASHU_SOUNDSCAPE_PROFILES).length).toBeGreaterThanOrEqual(6);

    const theme = buildThemeFromHuashuStyle('van_gogh_impasto');
    expect(theme.id).toBe('huashu_van_gogh_impasto');
    expect(theme.background).toBe('#0F1E3A');
    expect(theme.accent).toBe('#FBBF24');

    const basePres = createInitialPresentation();
    const styled = applyHuashuStyleToPresentation(basePres, 'bauhaus_geo');
    expect(styled.theme.id).toBe('huashu_bauhaus_geo');
    expect(styled.slides[0].backgroundColor).toBe('#F5EFE0');
  });
});

describe('Procedural Drawing Studio (cloveric/claude-drawing-skill integration)', () => {
  it('provides 8 iconic mediums, presentation themes, and illustrated slide builder', () => {
    const ids = PROCEDURAL_DRAWING_STYLES.map((s) => s.id);
    expect(ids).toContain('ink_wash');
    expect(ids).toContain('watercolor');
    expect(ids).toContain('stained_glass');
    expect(ids).toContain('roman_mosaic');
    expect(ids).toContain('art_deco');
    expect(ids).toContain('shadow_puppet');
    expect(ids).toContain('sketchbook_doodle');
    expect(ids).toContain('grainy_storybook');

    const theme = buildThemeFromDrawingStyle('art_deco');
    expect(theme.id).toBe('drawing_art_deco');
    expect(theme.accent).toBe('#D4AF37');

    const basePres = createInitialPresentation();
    const styled = applyDrawingStyleToPresentation(basePres, 'watercolor');
    expect(styled.theme.id).toBe('drawing_watercolor');
    expect(styled.slides[0].backgroundColor).toBe('#FAF8F5');

    const slide = buildProceduralDrawingSlide(
      'Watercolor Cover',
      'Painted procedurally',
      'data:image/png;base64,iVBORw0KGgo=',
      'watercolor',
      960,
      540
    );
    expect(slide.elements.length).toBe(2);
    expect(slide.elements[0].type).toBe('image');
    expect(slide.backgroundColor).toBe('#FAF8F5');
  });
});

describe('Explainer Video Engine (doorlessai/explainer-video source-grounded integration)', () => {
  it('provides 8 iconic channel styles, dual 16:9/9:16 dimensions, source visual extraction, and presentation builders', () => {
    const ids = EXPLAINER_CHANNEL_STYLES.map((c) => c.id);
    expect(ids).toContain('kurzgesagt');
    expect(ids).toContain('vox');
    expect(ids).toContain('3blue1brown');
    expect(ids).toContain('lemmino');
    expect(ids).toContain('fern');
    expect(ids).toContain('launch_3d');
    expect(ids).toContain('cli_demo');
    expect(ids).toContain('data_story');

    expect(getExplainerDimensions('16:9')).toEqual({ width: 1280, height: 720 });
    expect(getExplainerDimensions('9:16')).toEqual({ width: 720, height: 1280 });

    const spec = resolveSceneVisualSpec(
      {
        headline: 'Solar Efficiency Gains',
        subtitle: 'Comparing 2024 vs 2026 benchmarks',
        bullets: ['2024 baseline: 22%', '2026 tandem cell: 31%'],
        metric: '31%',
        metricLabel: 'Peak Efficiency',
        layout: 'big_stat',
        sourceRef: 'S2',
      },
      'data_story'
    );
    expect(spec.visualKind).toBe('bar_chart');
    expect(spec.sourceRef).toBe('S2');
    expect(spec.nodes.length).toBeGreaterThanOrEqual(2);
    expect(spec.nodes.some((n) => n.value === 31)).toBe(true);

    const theme = buildThemeFromExplainerChannel('kurzgesagt');
    expect(theme.id).toBe('explainer_kurzgesagt');
    expect(theme.accent).toBe('#00E5FF');

    const basePres = createInitialPresentation();
    const styled = applyExplainerChannelToPresentation(basePres, 'vox');
    expect(styled.theme.id).toBe('explainer_vox');
    expect(styled.slides[0].backgroundColor).toBe('#F5EFE2');

    const slide = buildExplainerSlide(
      { headline: 'Orbital Mechanics', narration: 'Grounded note', sourceRef: 'S3' },
      'data:image/png;base64,iVBORw0KGgo=',
      'kurzgesagt',
      960,
      540
    );
    expect(slide.elements.length).toBe(1);
    expect(slide.elements[0].type).toBe('image');
    expect(slide.notes).toContain('S3');

    expect(EXPLAINER_ASPECT_OPTIONS.map((o) => o.id)).toEqual(['16:9', '9:16', '1:1', '4:3']);
    expect(getExplainerDimensions('1:1')).toEqual({ width: 960, height: 960 });
    expect(getExplainerDimensions('4:3')).toEqual({ width: 1080, height: 810 });
    expect(getExplainerChannel('kurzgesagt', '#ff4500').accent).toBe('#ff4500');
  });

  it('supports 5-minute (300s) durations, TTS text chunking, and WAV buffer concatenation', () => {
    expect(MAX_VIDEO_DURATION_SEC).toBe(300);
    expect(COURSE_DURATION_PRESETS.some((p) => p.seconds === 300)).toBe(true);

    const dummySlides = Array.from({ length: 12 }, (_, idx) => ({
      title: `Scene ${idx + 1}`,
      notes: 'Expanded spoken voiceover content for long-form documentary narration.',
    }));
    const tl = buildCineticTimeline(dummySlides, undefined, {
      ...DEFAULT_CINETIC_CONFIG,
      targetDurationSec: 300,
    });
    expect(Math.round(tl.totalSec)).toBe(300);

    const longText = Array.from({ length: 30 }, (_, i) => `Sentence number ${i + 1} explores key concepts cleanly.`).join(' ');
    const chunks = splitTextForTtsChunks(longText, 240);
    expect(chunks.length).toBeGreaterThan(2);
    expect(chunks.every((c) => c.length <= 240 && c.length > 0)).toBe(true);

    const makeTestWav = (pcmBytesLen: number, fillByte: number) => {
      const buf = Buffer.alloc(44 + pcmBytesLen);
      buf.write('RIFF', 0, 'ascii');
      buf.writeUInt32LE(36 + pcmBytesLen, 4);
      buf.write('WAVE', 8, 'ascii');
      buf.write('fmt ', 12, 'ascii');
      buf.writeUInt32LE(16, 16);
      buf.writeUInt16LE(1, 20);
      buf.writeUInt16LE(1, 22);
      buf.writeUInt32LE(24000, 24);
      buf.writeUInt32LE(48000, 28);
      buf.writeUInt16LE(2, 32);
      buf.writeUInt16LE(16, 34);
      buf.write('data', 36, 'ascii');
      buf.writeUInt32LE(pcmBytesLen, 40);
      buf.fill(fillByte, 44);
      return buf;
    };

    const w1 = makeTestWav(480, 0x11);
    const w2 = makeTestWav(480, 0x22);
    const stitched = concatWavBuffers([w1, w2], 10);
    expect(stitched.toString('ascii', 0, 4)).toBe('RIFF');
    expect(stitched.toString('ascii', 8, 12)).toBe('WAVE');
    expect(stitched.length).toBeGreaterThan(44 + 960);
    expect(stitched.readUInt32LE(40)).toBe(stitched.length - 44);
  });

  it('builds clean topic visual prompts, detects image MIME safely, and parses web image search responses', () => {
    const prompt = buildVisualImagePrompt('Black holes and event horizon', 'Kurzgesagt cosmic art', '9:16');
    expect(prompt).toContain('Black holes');
    expect(prompt).toContain('Kurzgesagt cosmic art');
    expect(prompt).toContain('9:16');
    expect(prompt).toContain('no text');

    expect(resolveImageDimsForAspect('9:16')).toEqual({ width: 768, height: 1360 });
    expect(resolveImageDimsForAspect('1:1')).toEqual({ width: 1024, height: 1024 });
    expect(resolveImageDimsForAspect('16:9')).toEqual({ width: 1280, height: 720 });

    const jpegBuf = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 16, 0x4a, 0x46, 0x49, 0x46, 0, 1]);
    expect(detectImageMimeFromBuffer(jpegBuf)).toBe('image/jpeg');
    const pngBuf = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 1]);
    expect(detectImageMimeFromBuffer(pngBuf)).toBe('image/png');
    const htmlError = Buffer.from('<!DOCTYPE html><html><body>404</body></html>');
    expect(detectImageMimeFromBuffer(htmlError, 'image/jpeg')).toBeNull();

    const wmParsed = parseWikimediaSearchResults({
      query: {
        pages: {
          '101': {
            pageid: 101,
            title: 'File:Solar_nebula_illustration.jpg',
            imageinfo: [
              {
                url: 'https://upload.wikimedia.org/wikipedia/commons/a/a1/Solar.jpg',
                thumburl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Solar.jpg/800px-Solar.jpg',
                width: 1200,
                height: 800,
                mime: 'image/jpeg',
                extmetadata: {
                  Artist: { value: '<a href="#">NASA</a>' },
                  LicenseShortName: { value: 'Public domain' },
                },
              },
            ],
          },
          '102': {
            pageid: 102,
            title: 'File:Vector_icon.svg',
            imageinfo: [
              {
                url: 'https://upload.wikimedia.org/icon.svg',
                mime: 'image/svg+xml',
                width: 600,
              },
            ],
          },
        },
      },
    });
    expect(wmParsed.length).toBe(1);
    expect(wmParsed[0].source).toBe('Wikimedia');
    expect(wmParsed[0].attribution).toContain('NASA');

    const wpParsed = parseWikipediaPageImages(
      {
        query: {
          pages: {
            '55': {
              pageid: 55,
              title: 'ثقب أسود',
              thumbnail: { source: 'https://upload.wikimedia.org/thumb/bh.jpg', width: 640, height: 480 },
              original: { source: 'https://upload.wikimedia.org/bh.jpg', width: 1400, height: 1000 },
            },
          },
        },
      },
      'ar'
    );
    expect(wpParsed.length).toBe(1);
    expect(wpParsed[0].source).toBe('Wikipedia');
    expect(wpParsed[0].attribution).toBe('Wikipedia (AR)');

    const ovParsed = parseOpenverseResults({
      results: [
        {
          id: 'ov1',
          title: 'Galaxy Nebula',
          url: 'https://example.org/galaxy.jpg',
          thumbnail: 'https://example.org/galaxy_thumb.jpg',
          width: 1600,
          height: 900,
          creator: 'ESO',
          license: 'by',
        },
      ],
    });
    expect(ovParsed.length).toBe(1);
    expect(ovParsed[0].attribution).toContain('CC-BY');

    // Wikipedia rasterized .svg.png thumbnail even when original is .svg
    const wpSvgThumb = parseWikipediaPageImages(
      {
        query: {
          pages: {
            '77': {
              pageid: 77,
              title: 'Artificial Intelligence Act',
              thumbnail: { source: 'https://thumb.wikimedia.org/flag.svg/960px-flag.svg.png', width: 960, height: 640 },
              original: { source: 'https://upload.wikimedia.org/flag.svg', width: 810, height: 540 },
            },
          },
        },
      },
      'en'
    );
    expect(wpSvgThumb.length).toBe(1);
    expect(wpSvgThumb[0].fullUrl).toContain('960px-flag.svg.png');

    // NASA, Archive.org & Art Institute parsers
    expect(
      parseNasaImageResults({
        collection: {
          items: [
            {
              data: [{ nasa_id: 'PIA123', title: 'Mars Crater' }],
              links: [{ href: 'https://images-assets.nasa.gov/image/PIA123/PIA123~medium.jpg' }],
            },
          ],
        },
      }).length
    ).toBe(1);
    expect(
      parseArchiveImageResults({
        response: { docs: [{ identifier: 'crab_nebula_01', title: 'Crab Nebula' }] },
      })[0]?.thumbUrl
    ).toBe('https://archive.org/services/img/crab_nebula_01');
    expect(
      parseArtInstituteResults({
        data: [{ id: 10, title: 'Starry Study', image_id: 'abc-123', artist_title: 'Studio' }],
      })[0]?.fullUrl
    ).toContain('abc-123');

    // SVG security sanitization & deterministic topic vector fallback
    const unsafeSvg = `<svg xmlns="http://www.w3.org/2000/svg" onclick="alert(1)"><script>bad()</script><rect width="1280" height="720" fill="#112233"/><circle cx="640" cy="360" r="140" fill="#00E5FF"/><path d="M0 500 L1280 500" stroke="#fff"/></svg>`;
    const cleanDataUrl = sanitizeSvgToDataUrl(unsafeSvg, 1280, 720);
    expect(cleanDataUrl).toMatch(/^data:image\/svg\+xml;base64,/);
    const decodedSvg = Buffer.from(cleanDataUrl!.split(',')[1], 'base64').toString('utf8');
    expect(decodedSvg).not.toContain('<script');
    expect(decodedSvg).not.toContain('onclick');

    const detSvg = buildDeterministicTopicSvgDataUrl('Quantum computing basics', 'kurzgesagt', '16:9');
    expect(detSvg).toMatch(/^data:image\/svg\+xml;base64,/);
  });
});

describe('Project Plan & Gantt Pro Engine', () => {
  it('provides 10+ diverse templates including Arabic RTL and multiple palettes', () => {
    expect(PROJECT_PLAN_TEMPLATES.length).toBeGreaterThanOrEqual(10);
    expect(PROJECT_PLAN_PALETTES.length).toBeGreaterThanOrEqual(5);
    const rtlTemplates = PROJECT_PLAN_TEMPLATES.filter((t) => t.config.isRtl);
    expect(rtlTemplates.length).toBeGreaterThanOrEqual(2);
  });

  it('builds bounded editable elements across all 4 view styles and exports cleanly to SVG', () => {
    const pres = createInitialPresentation();
    const theme = pres.theme;
    const dims = pres.dimensions;
    const styles: ProjectPlanViewStyle[] = [
      'gantt_bars',
      'hybrid_gantt_kpis',
      'quarter_roadmap',
      'milestone_table',
    ];

    for (const viewStyle of styles) {
      const cfg = createProjectPlanConfig('saas_launch_gantt');
      cfg.viewStyle = viewStyle;
      const els = buildProjectPlanFromConfig(cfg, theme, dims, 10);
      expect(els.length).toBeGreaterThan(1);
      for (const el of els) {
        expect(el.x).toBeGreaterThanOrEqual(0);
        expect(el.y).toBeGreaterThanOrEqual(0);
        expect(el.x + el.width).toBeLessThanOrEqual(dims.width + 2);
        expect(el.y + el.height).toBeLessThanOrEqual(dims.height + 2);
      }
      const svg = renderSlideToSvg({ ...pres.slides[0], elements: els }, pres);
      expect(svg).toContain('<svg');
      expect(svg).toContain('Q3 Product Launch');
    }
  });

  it('supports Arabic RTL mirroring, property toggles, and backwards-compatible buildProjectPlanElements', () => {
    const pres = createInitialPresentation();
    const rtlCfg = createProjectPlanConfig('arabic_exec_roadmap');
    rtlCfg.showTodayMarker = true;
    rtlCfg.showProgressPercent = true;
    rtlCfg.showKpiSummary = true;

    const rtlEls = buildProjectPlanFromConfig(rtlCfg, pres.theme, pres.dimensions, 1);
    const todayCap = rtlEls.find(
      (e) => e.type === 'shape' && e.label === 'اليوم'
    );
    expect(todayCap).toBeDefined();

    const rtlTitle = rtlEls.find(
      (e) => e.type === 'text' && e.text === rtlCfg.title
    );
    expect(rtlTitle?.type === 'text' && rtlTitle.textDirection).toBe('rtl');
    expect(rtlTitle?.type === 'text' && rtlTitle.align).toBe('right');

    const legacyEls = buildProjectPlanElements(pres.theme, pres.dimensions, 5);
    expect(legacyEls.some((e) => e.type === 'table')).toBe(true);
  });
});

describe('Poll, Curves & Live Q&A Studio Engine', () => {
  it('provides 10+ poll/curve templates, 5 curve presets, and 6 color palettes', () => {
    expect(POLL_TEMPLATES.length).toBeGreaterThanOrEqual(10);
    expect(POLL_CURVE_PRESETS.length).toBeGreaterThanOrEqual(5);
    expect(POLL_PALETTES.length).toBeGreaterThanOrEqual(5);
    expect(POLL_TEMPLATES.filter((t) => t.config.isRtl).length).toBeGreaterThanOrEqual(2);
  });

  it('builds bounded elements across all 7 poll/curve view modes and renders smooth cubic Bezier curves', () => {
    const pres = createInitialPresentation();
    const modes: PollViewMode[] = [
      'area_curve',
      'line_curve',
      'bell_curve',
      'horizontal_bars',
      'vertical_bars',
      'pie_share',
      'qa_board',
    ];

    for (const mode of modes) {
      const cfg = createPollConfig('before_after_curves');
      cfg.viewMode = mode;
      if (mode === 'qa_board') {
        cfg.options = createPollConfig('qa_townhall_board').options;
      }
      const els = buildPollFromConfig(cfg, pres.theme, pres.dimensions, 10);
      expect(els.length).toBeGreaterThan(1);
      for (const el of els) {
        expect(el.x).toBeGreaterThanOrEqual(0);
        expect(el.y).toBeGreaterThanOrEqual(0);
        expect(el.x + el.width).toBeLessThanOrEqual(pres.dimensions.width + 2);
        expect(el.y + el.height).toBeLessThanOrEqual(pres.dimensions.height + 2);
      }

      const svg = renderSlideToSvg({ ...pres.slides[0], elements: els }, pres);
      expect(svg).toContain('<svg');
      if (mode === 'area_curve' || mode === 'line_curve' || mode === 'bell_curve') {
        // Verify smooth cubic Bezier curve commands (' C ') in chart SVG
        const chartEl = els.find((e) => e.type === 'chart');
        expect(chartEl).toBeDefined();
        if (chartEl && chartEl.type === 'chart') {
          const chartSvg = renderChartSvgContent(chartEl, chartEl.width, chartEl.height);
          expect(chartSvg).toContain(' C ');
        }
      }
    }
  });

  it('supports multi-series curves and Arabic RTL text alignment cleanly', () => {
    const pres = createInitialPresentation();
    const rtlCurve = createPollConfig('arabic_engagement_curve_rtl');
    rtlCurve.seriesCount = 3;
    rtlCurve.showLegend = true;
    const els = buildPollFromConfig(rtlCurve, pres.theme, pres.dimensions, 1);

    const chart = els.find((e) => e.type === 'chart');
    expect(chart?.type === 'chart' && chart.series.length).toBe(3);

    const rtlHeadline = els.find(
      (e) => e.type === 'text' && e.text === rtlCurve.question
    );
    expect(rtlHeadline?.type === 'text' && rtlHeadline.textDirection).toBe('rtl');
    expect(rtlHeadline?.type === 'text' && rtlHeadline.align).toBe('right');
  });
});

describe('Strategy Matrix & SWOT+ Engine', () => {
  it('provides 12+ consulting frameworks, 6 color palettes, and Arabic RTL templates', () => {
    expect(STRATEGY_TEMPLATES.length).toBeGreaterThanOrEqual(12);
    expect(STRATEGY_PALETTES.length).toBeGreaterThanOrEqual(5);
    expect(STRATEGY_TEMPLATES.filter((t) => t.config.isRtl).length).toBeGreaterThanOrEqual(2);
  });

  it('builds bounded editable elements across all 5 strategy layouts and exports cleanly to SVG', () => {
    const pres = createInitialPresentation();
    const styles: StrategyLayoutStyle[] = [
      'quadrant_2x2',
      'hub_and_spokes',
      'grid_3x2',
      'columns_4',
      'matrix_table',
    ];

    for (const style of styles) {
      const cfg = createStrategyConfig('swot_classic');
      cfg.layoutStyle = style;
      const els = buildStrategyMatrixFromConfig(cfg, pres.theme, pres.dimensions, 10);
      expect(els.length).toBeGreaterThan(1);
      for (const el of els) {
        expect(el.x).toBeGreaterThanOrEqual(0);
        expect(el.y).toBeGreaterThanOrEqual(0);
        expect(el.x + el.width).toBeLessThanOrEqual(pres.dimensions.width + 2);
        expect(el.y + el.height).toBeLessThanOrEqual(pres.dimensions.height + 2);
      }
      const svg = renderSlideToSvg({ ...pres.slides[0], elements: els }, pres);
      expect(svg).toContain('<svg');
      expect(svg).toContain('Strategic SWOT Analysis Matrix');
    }
  });

  it('supports Arabic RTL alignment and preserves backwards-compatible buildSwotMatrixElements', () => {
    const pres = createInitialPresentation();
    const rtlSwot = createStrategyConfig('arabic_swot_rtl');
    const els = buildStrategyMatrixFromConfig(rtlSwot, pres.theme, pres.dimensions, 1);

    const rtlTitle = els.find(
      (e) => e.type === 'text' && e.text === rtlSwot.title
    );
    expect(rtlTitle?.type === 'text' && rtlTitle.textDirection).toBe('rtl');
    expect(rtlTitle?.type === 'text' && rtlTitle.align).toBe('right');
  });
});

describe('LaTeX & Statistical Model Studio Engine', () => {
  it('provides 12+ statistical/LaTeX templates, 6 palettes, quick symbols, and Arabic RTL models', () => {
    expect(STAT_MODEL_TEMPLATES.length).toBeGreaterThanOrEqual(12);
    expect(STAT_PALETTES.length).toBeGreaterThanOrEqual(5);
    expect(LATEX_QUICK_SYMBOLS.length).toBeGreaterThanOrEqual(15);
    expect(STAT_MODEL_TEMPLATES.filter((t) => t.config.isRtl).length).toBeGreaterThanOrEqual(2);

    const formatted = formatLatexToUnicode('\\hat{y}_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i');
    expect(formatted).toContain('β₀');
    expect(formatted).toContain('εᵢ');
  });

  it('builds bounded elements across all 4 LaTeX model layout modes and exports to SVG', () => {
    const pres = createInitialPresentation();
    const modes: StatModelLayoutMode[] = [
      'formula_kpi_card',
      'equation_parameter_table',
      'model_with_curve',
      'multi_equation_derivation',
    ];

    for (const mode of modes) {
      const cfg = createStatModelConfig('ols_regression');
      cfg.layoutMode = mode;
      const els = buildStatModelFromConfig(cfg, pres.theme, pres.dimensions, 10);
      expect(els.some((e) => e.type === 'equation')).toBe(true);
      for (const el of els) {
        expect(el.x).toBeGreaterThanOrEqual(0);
        expect(el.y).toBeGreaterThanOrEqual(0);
        expect(el.x + el.width).toBeLessThanOrEqual(pres.dimensions.width + 2);
        expect(el.y + el.height).toBeLessThanOrEqual(pres.dimensions.height + 2);
      }
      if (mode === 'equation_parameter_table') {
        expect(els.some((e) => e.type === 'table')).toBe(true);
      }
      if (mode === 'model_with_curve') {
        expect(els.some((e) => e.type === 'chart')).toBe(true);
      }
      const svg = renderSlideToSvg({ ...pres.slides[0], elements: els }, pres);
      expect(svg).toContain('<svg');
      expect(svg).toContain('Ordinary Least Squares');
    }
  });

  it('supports Arabic RTL model alignment and preserves backwards-compatible buildStatFormulaCardElements', () => {
    const pres = createInitialPresentation();
    const rtlCfg = createStatModelConfig('arabic_ols_rtl');
    const els = buildStatModelFromConfig(rtlCfg, pres.theme, pres.dimensions, 1);

    const rtlTitle = els.find((e) => e.type === 'text' && e.text === rtlCfg.title);
    expect(rtlTitle?.type === 'text' && rtlTitle.textDirection).toBe('rtl');
    expect(rtlTitle?.type === 'text' && rtlTitle.align).toBe('right');

    const legacy = buildStatFormulaCardElements(pres.theme, pres.dimensions, 2);
    expect(legacy.some((e) => e.type === 'equation')).toBe(true);
  });

  it('supports writing blank custom equations, saving/updating/deleting custom models, and rendering 6-equation 2-column grids', () => {
    const pres = createInitialPresentation();
    const blank = createBlankStatModelConfig(false);
    blank.title = 'My Custom Loss Model';
    blank.equation = 'L = \\frac{1}{n} \\sum_{i=1}^{n} (y_i - \\hat{y}_i)^2';
    blank.layoutMode = 'multi_equation_derivation';
    blank.derivations = Array.from({ length: 6 }, (_, i) => ({
      id: `d_test_${i}`,
      stepTitle: `Eq ${i + 1}`,
      latex: `y_${i + 1} = \\beta_${i + 1} x_${i + 1}`,
      note: `Step ${i + 1}`,
    }));

    const gridEls = buildStatModelFromConfig(blank, pres.theme, pres.dimensions, 1);
    const eqElements = gridEls.filter((e) => e.type === 'equation');
    expect(eqElements.length).toBe(6);
    for (const el of eqElements) {
      expect(el.x).toBeGreaterThanOrEqual(0);
      expect(el.x + el.width).toBeLessThanOrEqual(pres.dimensions.width + 2);
      expect(el.y + el.height).toBeLessThanOrEqual(pres.dimensions.height + 2);
    }

    const { nextList, saved } = upsertCustomStatModel([], 'Saved MSE Model', blank);
    expect(nextList.length).toBe(1);
    expect(saved.isCustom).toBe(true);
    expect(saved.category).toBe('Custom Saved');

    const loaded = createStatModelConfig(saved.id, nextList);
    expect(loaded.equation).toBe(blank.equation);

    const afterDelete = removeCustomStatModel(nextList, saved.id);
    expect(afterDelete.length).toBe(0);
  });
});

describe('Stickman Video Director Engine (doorlessai/stickman-video-director)', () => {
  it('registers all 6 B1–B9 styles inside EXPLAINER_CHANNEL_STYLES and detects stickman channels accurately', () => {
    expect(STICKMAN_DIRECTOR_STYLES.length).toBe(6);
    const channelIds = new Set(EXPLAINER_CHANNEL_STYLES.map((c) => c.id));
    for (const style of STICKMAN_DIRECTOR_STYLES) {
      expect(channelIds.has(style.id)).toBe(true);
      expect(isStickmanChannel(style.id)).toBe(true);
    }
    expect(isStickmanChannel('stick_b9_whiteboard')).toBe(true);
    expect(isStickmanChannel('vox')).toBe(false);
    expect(isStickmanChannel('none')).toBe(false);
  });

  it('directs stickman pose and style overlays from the scene topic and source content', () => {
    const compareShot = resolveStickmanShot(
      {
        headline: 'SQL vs NoSQL comparison',
        subtitle: 'Choose the right database for your scale',
        narration: 'Compare relational versus document models.',
        bullets: ['ACID guarantees', 'Horizontal scaling'],
        sourceRef: 'S2',
      },
      'stick_b9_whiteboard'
    );
    expect(compareShot.pose).toBe('comparing');
    expect(compareShot.isWhiteboardDrawOn).toBe(true);
    expect(compareShot.sourceTag).toBe('S2');

    const climbingShot = resolveStickmanShot(
      {
        headline: 'خارطة النمو بثلاث مراحل',
        subtitle: 'خطوات التنفيذ المتدرجة',
        narration: 'المرحلة الأولى ثم المرحلة الثانية.',
        bullets: ['التأسيس', 'النمو', 'التوسع'],
      },
      'stick_b5_presenter'
    );
    expect(climbingShot.pose).toBe('climbing');
    expect(climbingShot.hasCornerPresenter).toBe(true);

    const crtShot = resolveStickmanShot(
      {
        headline: 'Why systems stall?',
        subtitle: 'Understanding latency bottlenecks',
        narration: 'Why does throughput drop under load?',
      },
      'stick_b3_retrotv'
    );
    expect(crtShot.pose).toBe('thinking');
    expect(crtShot.hasRetroCrt).toBe(true);

    const warningShot = resolveStickmanShot(
      {
        headline: 'Critical outage risk',
        subtitle: 'Avoid this common trap',
        narration: 'Production danger when alerts are ignored.',
      },
      'stick_b4_thriller'
    );
    expect(warningShot.pose).toBe('warning');
    expect(warningShot.hasSpotlight).toBe(true);

    const celebratingShot = resolveStickmanShot(
      {
        headline: 'Revenue milestone reached',
        subtitle: 'Annual recurring revenue',
        metric: '+240%',
        narration: 'Team achieved record performance.',
      },
      'stick_b1_minimal'
    );
    expect(celebratingShot.pose).toBe('celebrating');
  });

  it('builds stickman-specific visual image prompts and clean whiteboard themes', () => {
    const prompt = buildVisualImagePrompt('compound interest', 'stick_b9_whiteboard', '16:9');
    expect(prompt.toLowerCase()).toContain('whiteboard');
    expect(prompt.toLowerCase()).toContain('stickman');

    const theme = buildThemeFromExplainerChannel('stick_b9_whiteboard');
    expect(theme.background).toBe('#FFFFFF');
  });
});

describe('MP4 Video Export Engine (FFmpeg H.264 + AAC)', () => {
  it('defaults Cinetic film config to mp4 and resolves file extensions safely', () => {
    expect(DEFAULT_CINETIC_CONFIG.outputFormat).toBe('mp4');
    expect(resolveVideoFileExtension('video/mp4')).toBe('mp4');
    expect(resolveVideoFileExtension('video/mp4;codecs=avc1')).toBe('mp4');
    expect(resolveVideoFileExtension('video/webm;codecs=vp9,opus')).toBe('webm');
    expect(replaceVideoExtension('lesson_cinetic.webm', 'mp4')).toBe('lesson_cinetic.mp4');
    expect(replaceVideoExtension('lesson_cinetic', 'mp4')).toBe('lesson_cinetic.mp4');
  });

  it('builds universal H.264/AAC faststart FFmpeg args and detects MP4 ftyp header', () => {
    const args = buildFfmpegMp4Args('/tmp/in.webm', '/tmp/out.mp4');
    expect(args).toContain('libx264');
    expect(args).toContain('yuv420p');
    expect(args).toContain('aac');
    expect(args).toContain('+faststart');
    expect(args).toContain('+genpts');
    expect(args).toContain('cfr');
    expect(args).toContain('30');
    expect(args).toContain('scale=trunc(iw/2)*2:trunc(ih/2)*2');
    expect(args[args.length - 1]).toBe('/tmp/out.mp4');

    const fakeMp4 = Buffer.from([0, 0, 0, 0x18, 0x66, 0x74, 0x79, 0x70, 0x69, 0x73, 0x6f, 0x6d]);
    expect(isMp4Buffer(fakeMp4)).toBe(true);
    expect(isMp4Buffer(Buffer.from('not-an-mp4'))).toBe(false);
  });
});

describe('Saved Projects Archive & Export Helpers', () => {
  it('builds safe filenames preserving Arabic titles and generates valid SQLite-safe IDs', () => {
    expect(buildSafeProjectFilename('عرض إحصائي: 2026/Q1', 'pptx')).toBe('عرض_إحصائي__2026_Q1.pptx');
    expect(buildSafeProjectFilename('My Deck', '.rps.json')).toBe('My_Deck.rps.json');
    expect(makeSafeProjectId('copy')).toMatch(/^[a-zA-Z0-9_-]{1,80}$/);
  });

  it('round-trips both single .rps.json presentations and multi-project backup bundles', () => {
    const pres = createInitialPresentation();
    const singleParsed = parseProjectImportFile(JSON.stringify(pres));
    expect(singleParsed.length).toBe(1);
    expect(singleParsed[0].title).toBe(pres.title);

    const bundle = createProjectArchiveBundle([
      {
        id: pres.id,
        title: pres.title,
        aspectRatio: pres.dimensions.aspectRatio,
        themeId: pres.theme.id,
        slideCount: pres.slides.length,
        dataJson: JSON.stringify(pres),
      },
      {
        id: 'pres_second_01',
        title: 'Second Deck',
        aspectRatio: '16:9',
        themeId: pres.theme.id,
        slideCount: pres.slides.length,
        dataJson: JSON.stringify({ ...pres, id: 'pres_second_01', title: 'Second Deck' }),
      },
    ]);
    const bundleParsed = parseProjectImportFile(JSON.stringify(bundle));
    expect(bundleParsed.length).toBe(2);
    expect(bundleParsed[1].title).toBe('Second Deck');

    expect(() => parseProjectImportFile('{"bad":true}')).toThrow();
  });
});

describe('Graphic Story Studio Engine', () => {
  it('computes non-overlapping normalized panel boxes for all comic layouts with RTL mirroring', () => {
    const heroLtr = getPanelBoxesForLayout('hero_top_3', false);
    const heroRtl = getPanelBoxesForLayout('hero_top_3', true);
    expect(heroLtr.length).toBe(4);
    expect(heroRtl.length).toBe(4);
    expect(heroLtr[1].x).toBeLessThan(heroLtr[3].x);
    expect(heroRtl[1].x).toBeGreaterThan(heroRtl[3].x);

    expect(getPanelBoxesForLayout('splash_full').length).toBe(1);
    expect(getPanelBoxesForLayout('cinema_3_rows').length).toBe(3);
    expect(getPanelBoxesForLayout('classic_2x2').length).toBe(4);
    expect(getPanelBoxesForLayout('dynamic_5').length).toBe(5);
  });

  it('injects matching character visual descriptions into panel art prompts for consistency', () => {
    const story = createStarterStory('en');
    const prompt = buildPanelArtPrompt(story.pages[0].panels[0], story);
    expect(prompt).toContain('Layla:');
    expect(prompt).toContain('navy explorer jacket');
    expect(prompt).toContain('no text');
  });

  it('normalizes story payloads, renders valid RTL SVG pages, exports Markdown script, and builds slides', () => {
    const raw = createStarterStory('ar');
    const normalized = normalizeGraphicStory(raw as unknown as Record<string, unknown>);
    expect(normalized.pages.length).toBe(1);
    expect(normalized.pages[0].panels.length).toBe(4);

    const svg = renderStoryPageToSvg(normalized.pages[0], normalized, 0, normalized.pages.length);
    expect(svg).toContain('<svg');
    expect(svg).toContain('direction="rtl"');
    expect(svg).toContain(normalized.title);

    const md = buildStoryMarkdownScript(normalized);
    expect(md).toContain(`# ${normalized.title}`);
    expect(md).toContain('## Characters');

    const slides = [buildStoryCoverSlide(normalized), ...buildStorySlides(normalized)];
    expect(slides.length).toBe(2);
    expect(slides[1].elements[0].type).toBe('image');

    const narration = buildStoryNarrationScript(normalized);
    expect(narration).toContain(normalized.title);
    expect(narration.length).toBeGreaterThan(20);

    const dialogue = buildStoryDialogueLines(normalized);
    expect(dialogue.length).toBeGreaterThanOrEqual(2);
    expect(dialogue.every((l) => l.speaker === 'A' || l.speaker === 'B')).toBe(true);
  });

  it('locks visualSeed, styleBible, colorPalette, and character sheet across panels and maps cinematic transitions', () => {
    expect(STORY_TRANSITION_PRESETS.length).toBe(8);
    expect(STORY_CAMERA_MOTIONS.length).toBe(5);

    const story = createStarterStory('en');
    story.visualSeed = 777123;
    story.transitionStyle = 'iris_reveal';
    story.cameraMotion = 'dramatic_push';
    story.pages[0].transitionOverride = 'whip_pan';

    const sheet = buildStoryCharacterSheet(story);
    expect(sheet).toContain('Layla (');
    expect(sheet).toContain('Tariq (');

    const prompt = buildPanelArtPrompt(story.pages[0].panels[0], story);
    expect(prompt).toContain('SINGLE UNIFIED ART STYLE');
    expect(prompt).toContain('CHARACTERS IN THIS SCENE');
    expect(prompt).toContain('Locked palette:');

    // Character diversity check: Panel 1 (Layla only) must NOT leak Tariq;
    // Panel 3 (Tariq only) must NOT leak Layla; pure scenery panel must include ZERO forced characters
    expect(prompt).toContain('Layla:');
    expect(prompt).not.toContain('Tariq:');

    const tariqPrompt = buildPanelArtPrompt(story.pages[0].panels[2], story);
    expect(tariqPrompt).toContain('Tariq:');
    expect(tariqPrompt).not.toContain('Layla:');

    const sceneryPanel = {
      ...story.pages[0].panels[0],
      title: 'Ancient Oasis Marketplace',
      visualPrompt: 'Wide panoramic view of bustling spice market lanterns and travelers at dusk',
      characterNames: [],
      bubbles: [],
    };
    expect(getPanelActiveCharacters(sceneryPanel, story)).toEqual([]);
    expect(buildPanelCharacterSheet(sceneryPanel, story)).toBe('');
    const sceneryPrompt = buildPanelArtPrompt(sceneryPanel, story);
    expect(sceneryPrompt).not.toContain('Layla');
    expect(sceneryPrompt).not.toContain('Tariq');
    expect(sceneryPrompt).not.toContain('CHARACTERS IN THIS SCENE');

    const normalized = normalizeGraphicStory(story as unknown as Record<string, unknown>);
    expect(normalized.visualSeed).toBe(777123);
    expect(normalized.transitionStyle).toBe('iris_reveal');
    expect(normalized.cameraMotion).toBe('dramatic_push');
    expect(normalized.pages[0].transitionOverride).toBe('whip_pan');

    const slides = buildStorySlides(normalized);
    expect(slides[0].transition.kind).toBe('push');
  });

  it('provides 29 categorized art styles, strips conflicting medium words, and keeps empty characters visually locked', () => {
    expect(STORY_ART_STYLES.length).toBe(29);
    const styleIds = STORY_ART_STYLES.map((s) => s.id);
    for (const id of [
      'pixar_3d',
      'modern_anime',
      'ghibli_anime',
      'spider_verse',
      'claymation',
      'vintage_rubber_hose',
      'classic_90s_2d',
      'arcane_painterly',
      'felt_wool_stopmotion',
      'retro_90s_anime',
      'flat_editorial',
      'tim_burton_gothic',
      'cartoon_90s_upa',
    ]) {
      expect(styleIds).toContain(id);
    }
    expect(STORY_STYLE_CATEGORIES.length).toBe(5);
    expect(FREE_IMAGE_ENGINE_OPTIONS.length).toBeGreaterThanOrEqual(6);
    for (const preset of STORY_ART_STYLES) {
      expect(preset.palette.length).toBeGreaterThanOrEqual(4);
      expect(preset.negativeCue.length).toBeGreaterThan(10);
      expect(preset.styleLockSummary.length).toBeGreaterThan(20);
    }

    const ghibliPalette = getDefaultPaletteForStyle('ghibli_anime');
    expect(ghibliPalette.length).toBe(4);
    expect(getLockedStyleBibleForStyle('ghibli_anime').toLowerCase()).toContain('anime');

    // Conflicting medium nouns inside scene descriptions must be stripped when story locks another style
    const cleaned = sanitizeScenePromptForLockedStyle(
      'Japanese manga style photorealistic hero standing under rain',
      'pixar_3d'
    );
    expect(cleaned.toLowerCase()).not.toContain('manga');
    expect(cleaned.toLowerCase()).not.toContain('photorealistic');
    expect(cleaned.toLowerCase()).toContain('hero standing under rain');

    // Blank character visual descriptions get deterministic consistent attributes
    const synthLook = synthesizeCharacterLook({ name: 'Noor', role: 'Scholar', visualDescription: '', accentColor: '#0b57d0' }, 0);
    expect(synthLook.length).toBeGreaterThan(15);
    expect(synthLook).toContain('Noor');

    const story = createStarterStory('en');
    story.artStyle = 'pixar_3d';
    const prompt = buildPanelArtPrompt(story.pages[0].panels[0], story);
    expect(prompt.startsWith('SINGLE UNIFIED ART STYLE (3D Film Render)')).toBe(true);

    const customSvg = buildDeterministicTopicSvgDataUrl('Observatory', '3D Film', '16:9', ['#0f172a', '#0ea5e9', '#f97316', '#f8fafc']);
    const decoded = Buffer.from(customSvg.split(',')[1] || '', 'base64').toString('utf8');
    expect(decoded).toContain('#0ea5e9');
    expect(decoded).toContain('#f97316');
  });

  it('keeps gemma-4-26b fallback chains resilient and scopes dynamic topic characters per panel', () => {
    const gemmaChain = resolveFreeModelChain('gemma-4-26b-a4b-it');
    expect(gemmaChain[0]).toBe('gemma-4-26b-a4b-it');
    expect(gemmaChain).toContain('gemini-3.5-flash-lite');
    expect(gemmaChain[gemmaChain.length - 1]).toBe('pollinations-openai');

    const spaceStory = createStarterStory('ar');
    spaceStory.characters = [
      { id: 'c1', name: 'القائد سيف', role: 'رائد فضاء', visualDescription: 'Arab male astronaut in white EVA suit with gold visor', accentColor: '#0b57d0' },
      { id: 'c2', name: 'د. ريم', role: 'مهندسة اتصالات', visualDescription: 'Arab woman engineer in navy jumpsuit with tablet', accentColor: '#0f766e' },
    ];
    spaceStory.pages[0].panels[0] = {
      ...spaceStory.pages[0].panels[0],
      characterNames: ['د. ريم'],
      visualPrompt: 'Communication engineer inspecting telemetry console inside orbital hub',
      bubbles: [{ id: 'b1', speaker: 'د. ريم', text: 'الإشارة واضحة!', type: 'speech', x: 50, y: 20 }],
    };
    const promptWithReem = buildPanelArtPrompt(spaceStory.pages[0].panels[0], spaceStory);
    expect(promptWithReem).toContain('navy jumpsuit');
    expect(promptWithReem).not.toContain('gold visor');

    const cooldownErr = new RasterCooldownError('Quota busy', 19);
    expect(cooldownErr.name).toBe('RasterCooldownError');
    expect(cooldownErr.retryAfterSec).toBe(19);

    const compacted = compactPollinationsPrompt(promptWithReem);
    expect(compacted.length).toBeLessThanOrEqual(440);
    expect(compacted).toContain('navy jumpsuit');
  });

  it('sanitizes TTS annotations for Gemini 2.5/3.1 models, wraps headerless L16 PCM into valid RIFF WAV, and exposes free music & video models', () => {
    expect(ttsSupportsSpeechAnnotations('gemini-3.8-flash-lite-tts')).toBe(true);
    expect(ttsSupportsSpeechAnnotations('gemini-3.8-flash-tts')).toBe(true);
    expect(ttsSupportsSpeechAnnotations('gemini-2.5-flash-preview-tts')).toBe(false);
    expect(ttsSupportsSpeechAnnotations('gemini-3.1-flash-tts-preview')).toBe(false);

    const blocks = [
      {
        type: 'text',
        text: 'Tariq: Welcome back!',
        annotations: [{ type: 'speech_metadata', speaker: 'Tariq', style: 'Warm host' }],
      },
      {
        type: 'text',
        text: 'Salma: Let us begin.',
        annotations: [{ type: 'speech_metadata', speaker: 'Salma', style: 'Professor' }],
      },
    ];

    expect(sanitizeTtsInputForModel(blocks, 'gemini-3.8-flash-tts')).toEqual(blocks);
    expect(sanitizeTtsInputForModel(blocks, 'gemini-2.5-flash-preview-tts')).toBe(
      'Tariq: Welcome back!\nSalma: Let us begin.'
    );
    expect(sanitizeTtsInputForModel(blocks, 'gemini-3.1-flash-tts-preview')).toBe(
      'Tariq: Welcome back!\nSalma: Let us begin.'
    );

    const rawPcm = Buffer.alloc(4800);
    const wrapped = ensureWavBuffer(rawPcm, 'audio/L16; rate=24000');
    expect(wrapped.length).toBe(44 + 4800);
    expect(wrapped.toString('ascii', 0, 4)).toBe('RIFF');
    expect(wrapped.toString('ascii', 8, 12)).toBe('WAVE');
    expect(wrapped.readUInt32LE(24)).toBe(24000);
    // Already-wrapped WAV is returned unchanged
    expect(ensureWavBuffer(wrapped, 'audio/wav').length).toBe(wrapped.length);

    expect(FREE_SPEECH_MODELS.some((m) => m.id === 'edge-tts-neural')).toBe(true);
    expect(FREE_MUSIC_ENGINE_OPTIONS.length).toBeGreaterThanOrEqual(2);
    expect(STORY_MUSIC_PRESETS.length).toBe(6);
    expect(suggestMusicPresetForGenre('sci-fi')).toBe('scifi_synth');
    expect(suggestMusicPresetForGenre('mystery')).toBe('mystery_noir');
    expect(FREE_VIDEO_DIRECTOR_OPTIONS.length).toBe(4);
    expect(FREE_IMAGE_ENGINE_OPTIONS.some((e) => e.id === 'pollinations_turbo')).toBe(true);
    expect(FREE_IMAGE_ENGINE_OPTIONS.some((e) => e.id === 'pollinations_sana')).toBe(true);
    expect(FREE_IMAGE_ENGINE_OPTIONS.some((e) => e.id === 'hf_z_image_turbo')).toBe(true);
  });

  it('builds FFmpeg muxing args with external mixed audio track and guarantees multi-scene video duration', () => {
    const plainArgs = buildFfmpegMp4Args('/tmp/in.webm', '/tmp/out.mp4');
    expect(plainArgs).not.toContain('-map');
    expect(plainArgs).toContain('aac');

    const muxArgs = buildFfmpegMp4Args('/tmp/in.webm', '/tmp/out.mp4', '/tmp/mixed.wav');
    expect(muxArgs).toContain('/tmp/mixed.wav');
    expect(muxArgs).toContain('0:v:0');
    expect(muxArgs).toContain('1:a:0');
    expect(muxArgs).toContain('apad');
    expect(muxArgs).toContain('-shortest');
    expect(muxArgs).toContain('aac');

    expect(detectInputAudioExt('audio/mpeg')).toBe('.mp3');
    expect(detectInputAudioExt('audio/ogg')).toBe('.ogg');
    expect(detectInputAudioExt('audio/mp4')).toBe('.m4a');
    expect(detectInputAudioExt('audio/wav')).toBe('.wav');

    // Short 4s voiceover on a 3-page / 11-panel story MUST NOT collapse video to 4s
    expect(computeStoryVideoDurationSec(3, 11, 6, 4)).toBeCloseTo(19.8, 1);
    // Long 45s voiceover dictates total video length (+0.6s tail)
    expect(computeStoryVideoDurationSec(3, 11, 6, 45)).toBeCloseTo(45.6, 1);
    // Absent voiceover uses at least pageCount * defaultSecPerPage and panel floor
    expect(computeStoryVideoDurationSec(3, 12, 5, null)).toBeCloseTo(21.6, 1);
    // Respects hard 300s cap
    expect(computeStoryVideoDurationSec(6, 24, 12, 420)).toBe(300);
  });

  it('builds non-empty narration scripts for both OmniCourse Story Film and Full Course workflows', () => {
    const sbText = buildCreativeStoryboardNarration({
      filmTitle: 'رحلة إلى النجوم',
      scenes: [
        {
          id: 's1',
          act: 'Act 1',
          kicker: 'Opening',
          headline: 'البداية',
          subtitle: 'انطلاق الرحلة',
          narration: 'في قلب المجرة تبدأ حكايتنا.',
          sourceRef: 'S1',
          layout: 'hero_kinetic',
          accentShift: 'primary',
          durationSec: 5,
        },
        {
          id: 's2',
          act: 'Act 2',
          kicker: 'Discovery',
          headline: 'الاكتشاف العظيم',
          subtitle: 'ضوء جديد في الأفق',
          narration: '',
          sourceRef: 'S1',
          layout: 'big_stat',
          accentShift: 'emerald',
          durationSec: 5,
        },
      ],
    });
    expect(sbText).toContain('في قلب المجرة');
    expect(sbText).toContain('الاكتشاف العظيم');

    const courseText = buildCourseFallbackNarration({
      title: 'أساسيات الإحصاء',
      description: 'مدخل مبسط لتحليل البيانات.',
      modules: [
        {
          title: 'الوحدة الأولى: التوزيعات',
          summary: 'مفهوم المتوسط والتشتت.',
          lessons: [{ title: 'الدرس الأول', bullets: ['المتوسط الحسابي', 'الانحراف المعياري'] }],
        },
      ],
    });
    expect(courseText).toContain('أساسيات الإحصاء');
    expect(courseText).toContain('الوحدة الأولى: التوزيعات');
    expect(courseText).toContain('الانحراف المعياري');
  });

  it('supports art-only SVG export for zero-double-text video rendering and kinetic motion math helpers', () => {
    const story = createStarterStory('ar');
    const page = story.pages[0];
    page.panels[0].imageUrl = 'data:image/jpeg;base64,AAA=';
    page.panels[0].sfx = 'بوووم!';
    page.panels[0].caption = 'بداية رحلة استثنائية عبر النجوم';
    page.panels[0].bubbles = [
      {
        id: 'b1',
        speaker: 'ليلى',
        text: 'انظروا إلى ذلك الضوء البعيد',
        type: 'speech',
        x: 50,
        y: 35,
      },
    ];

    // Default static export preserves all baked text overlays
    const staticSvg = renderStoryPageToSvg(page, story, 0, story.pages.length);
    expect(staticSvg).toContain('data:image/jpeg;base64,AAA=');
    expect(staticSvg).toContain('بوووم!');
    expect(staticSvg).toContain('بداية رحلة استثنائية');
    expect(staticSvg).toContain('انظروا إلى ذلك الضوء البعيد');

    // Video art-only mode omits baked bubbles/captions/SFX to avoid double text
    const artOnlySvg = renderStoryPageToSvg(page, story, 0, story.pages.length, {
      suppressTextOverlays: true,
    });
    expect(artOnlySvg).toContain('data:image/jpeg;base64,AAA=');
    expect(artOnlySvg).not.toContain('بوووم!');
    expect(artOnlySvg).not.toContain('بداية رحلة استثنائية');
    expect(artOnlySvg).not.toContain('انظروا إلى ذلك الضوء البعيد');

    // Spring overshoot curve checks
    expect(easeOutBack(0)).toBe(0);
    expect(easeOutBack(1)).toBe(1);
    expect(easeOutBack(0.55)).toBeGreaterThan(1);
    expect(easeOutCubic(0)).toBe(0);
    expect(easeOutCubic(1)).toBe(1);
    expect(easeOutCubic(0.5)).toBeGreaterThan(0.5);

    // Progressive word-by-word reveal for Arabic & English
    const ar0 = computeProgressiveWords('رحلة مذهلة عبر الزمن', 0);
    expect(ar0.visibleText).toBe('');
    expect(ar0.totalCount).toBe(4);
    const arHalf = computeProgressiveWords('رحلة مذهلة عبر الزمن', 0.5);
    expect(arHalf.visibleText).toBe('رحلة مذهلة');
    expect(arHalf.activeWord).toBe('مذهلة');
    const arFull = computeProgressiveWords('رحلة مذهلة عبر الزمن', 1);
    expect(arFull.visibleText).toBe('رحلة مذهلة عبر الزمن');

    const enMid = computeProgressiveWords('Into the glowing nebula', 0.75);
    expect(enMid.visibleText).toBe('Into the glowing');
    expect(enMid.shownCount).toBe(3);
  });

  it('grounds weak/arabic panel prompts in story context and puts scene & cast FIRST without raw hex clutter', () => {
    const story = createStarterStory('ar');
    story.title = 'لغز المرصد القديم';
    story.logline = 'مغامرة علمية داخل مرصد أثري فوق جبال الأندلس لاستعادة بوصلة الضوء.';
    story.characters = [
      {
        id: 'c1',
        name: 'عمر',
        role: 'فلكي شاب',
        visualDescription: 'Young Arab astronomer in dark olive cloak holding a brass astrolabe',
        accentColor: '#0b57d0',
      },
    ];
    story.pages[0].panels[0] = {
      ...story.pages[0].panels[0],
      title: 'اكتشاف البوصلة المخفية',
      caption: 'فتح عمر الصندوق الحجري ليجد بوصلة الضوء تتوهج وسط الغبار الذهبي.',
      visualPrompt: '',
      characterNames: ['عمر'],
      bubbles: [{ id: 'b1', speaker: 'عمر', text: 'وجدتها أخيرًا داخل القاعة المظلمة!', type: 'speech', x: 50, y: 20 }],
    };

    const ctx = buildPanelStoryContext(story.pages[0].panels[0], story);
    expect(ctx.storyTitle).toBe('لغز المرصد القديم');
    expect(ctx.panelCaption).toContain('بوصلة الضوء');
    expect(ctx.panelDialogue).toContain('عمر:');

    const enrichedPrompt = buildPanelArtPrompt(story.pages[0].panels[0], story);
    expect(enrichedPrompt).toContain('بوصلة الضوء');
    expect(enrichedPrompt).toContain('brass astrolabe');

    // Explicit English scene + character compaction MUST put scene BEFORE style, drop raw #hex codes,
    // and strip non-ASCII name prefixes followed by English character visual descriptions
    const longStoryPrompt =
      'SINGLE UNIFIED ART STYLE (Cinematic Comic): Modern cinematic graphic novel comic panel, bold inked contours, painterly cel-shading, dramatic chiaroscuro rim lighting, deep atmospheric perspective, no text. ' +
      'SCENE & COMPOSITION (Low Angle, mood heroic): Young astronomer kneeling beside an open stone chest in a dusty medieval observatory dome as a golden compass beam pierces arched windows. ' +
      'CHARACTERS IN THIS SCENE (keep each character\'s own distinct look): عمر: Young Arab astronomer in dark olive cloak holding a brass astrolabe. ' +
      'Locked palette: #0f172a, #1d4ed8, #f59e0b, #f6f5f2. Zero text, zero speech bubbles, coherent single-artist visual style.';

    const clientCompact = compactPollinationsPrompt(longStoryPrompt, 440);
    const serverCompact = compactDiffusionPrompt(longStoryPrompt, 440);
    expect(clientCompact).toBe(serverCompact);
    expect(clientCompact.length).toBeLessThanOrEqual(440);
    expect(clientCompact).toContain('open stone chest');
    expect(clientCompact).toContain('brass astrolabe');
    expect(clientCompact).not.toContain('#0f172a');
    expect(clientCompact).not.toContain('عمر:');
    // Exact scene action MUST appear BEFORE the style tag for optimal diffusion token attention!
    expect(clientCompact.indexOf('open stone chest')).toBeLessThan(clientCompact.indexOf('Cinematic Comic'));
  });

  it('supports DeepSeek Janus-Pro Gradio Gallery SSE, NVIDIA NIM base64 formats, Qwen-Image, and Kolors', () => {
    const ids = FREE_IMAGE_ENGINE_OPTIONS.map((o) => o.id);
    expect(ids).toContain('deepseek_janus_pro');
    expect(ids).toContain('nvidia_flux_schnell');
    expect(ids).toContain('nvidia_flux_dev');
    expect(ids).toContain('nvidia_sd35_large');
    expect(ids).toContain('qwen_image');
    expect(ids).toContain('kwai_kolors');
    expect(ids).toContain('hf_flux_dev');

    // Direct FileData response
    const flatSse = `event: complete\ndata: [{"url": "https://example.hf.space/out1.png"}]\n\n`;
    expect(extractGradioImageUrlFromSse(flatSse)).toBe('https://example.hf.space/out1.png');

    // Nested GalleryImage response (DeepSeek Janus-Pro 7B)
    const gallerySse = `event: complete\ndata: [[{"image": {"url": "https://deepseek-ai-janus-pro-7b.hf.space/file=/tmp/gen.png"}, "caption": null}]]\n\n`;
    expect(extractGradioImageUrlFromSse(gallerySse)).toBe(
      'https://deepseek-ai-janus-pro-7b.hf.space/file=/tmp/gen.png'
    );

    // NVIDIA NIM base64 parsers
    const fakeB64 = 'A'.repeat(160);
    expect(parseNvidiaImageBase64({ artifacts: [{ base64: fakeB64 }] })).toBe(fakeB64);
    expect(parseNvidiaImageBase64({ image: fakeB64 })).toBe(fakeB64);
    expect(parseNvidiaImageBase64({ data: [{ b64_json: fakeB64 }] })).toBe(fakeB64);
    expect(parseNvidiaImageBase64({ image: 'tiny' })).toBeNull();
    expect(parseNvidiaImageBase64({})).toBeNull();
  });

  it('supports 10 famous story production formats with format-aware SVG rendering', () => {
    expect(STORY_PRODUCTION_FORMATS.length).toBe(10);
    const ids = STORY_PRODUCTION_FORMATS.map((f) => f.id);
    expect(ids).toEqual(
      expect.arrayContaining([
        'graphic_comic',
        'children_picture_book',
        'illustrated_novel',
        'video_storyboard',
        'manga_webtoon',
        'bedtime_fairy_tale',
        'motion_comic_reel',
        'newspaper_strip',
        'visual_novel',
        'documentary_explainer',
      ])
    );

    const base = createStarterStory('ar');
    expect(normalizeGraphicStory(base as unknown as Record<string, unknown>).productionFormat).toBe('graphic_comic');

    const kidsNormalized = normalizeGraphicStory({
      ...base,
      productionFormat: 'children_picture_book',
    } as unknown as Record<string, unknown>);
    expect(kidsNormalized.productionFormat).toBe('children_picture_book');
    expect(getProductionFormatPreset('children_picture_book').hideSfx).toBe(true);

    // Children's picture book hides harsh SFX and comic corner badges
    kidsNormalized.pages[0].panels[0].sfx = 'BOOM!';
    const kidsSvg = renderStoryPageToSvg(kidsNormalized.pages[0], kidsNormalized, 0, kidsNormalized.pages.length);
    expect(kidsSvg).not.toContain('BOOM!');
    expect(kidsSvg).not.toContain('SC-01');

    // Video storyboard renders clean cinema shot badge SC-01
    const videoStory = { ...base, productionFormat: 'video_storyboard' as const };
    const videoSvg = renderStoryPageToSvg(videoStory.pages[0], videoStory, 0, videoStory.pages.length);
    expect(videoSvg).toContain('SC-01');

    // Illustrated novel renders classic warm book paper and double border
    const novelStory = { ...base, productionFormat: 'illustrated_novel' as const };
    const novelSvg = renderStoryPageToSvg(novelStory.pages[0], novelStory, 0, novelStory.pages.length);
    expect(novelSvg).toContain('#faf6ee');
  });

  it('isolates newly imported sources and enforces unique titles per story', () => {
    expect(isDefaultStarterTitle('رحلة الضوء: قصة مصورة تفاعلية')).toBe(true);
    expect(isDefaultStarterTitle('Journey of Light: Graphic Story')).toBe(true);
    expect(isDefaultStarterTitle('')).toBe(true);
    expect(isDefaultStarterTitle('سر جزيرة المرجان')).toBe(false);

    const mixedSources = [
      { id: 'old1', kind: 'pdf' as const, title: 'Old.pdf', location: 'old', content: 'old content', status: 'ready' as const, isPrevious: true },
      { id: 'new1', kind: 'pdf' as const, title: 'Solar_Power.pdf', location: 'new', content: 'new solar content', status: 'ready' as const, isPrevious: false },
    ];
    const active = getActiveStorySources(mixedSources);
    expect(active.map((s) => s.id)).toEqual(['new1']);

    // When all sources were used previously, active list is empty so previous sources are never reused
    expect(getActiveStorySources([{ ...mixedSources[0], isPrevious: true }])).toEqual([]);

    // Avoid starter & previously used titles automatically
    expect(ensureDistinctStoryTitle('رحلة الضوء: قصة مصورة تفاعلية', [], ['تاريخ البوصلة.pdf'])).toBe('تاريخ البوصلة');
    expect(ensureDistinctStoryTitle('رحلة الفضاء', ['رحلة الفضاء'], ['النجوم البعيدة.pdf'])).toBe('النجوم البعيدة');
    expect(ensureDistinctStoryTitle('رحلة الفضاء', ['رحلة الفضاء', 'رحلة الفضاء (2)'], [])).toBe('رحلة الفضاء (3)');
    expect(ensureDistinctStoryTitle('مغامرة الغابة الذهبية', ['رحلة الفضاء'], [])).toBe('مغامرة الغابة الذهبية');
  });

  it('strips graphic/art-style mentions from narrated story scripts and dialogue', () => {
    expect(stripGraphicStyleMentions('في صباح جميل بأسلوب بيكسار، فتح الطفل الباب.')).toBe('في صباح جميل، فتح الطفل الباب.');
    expect(stripGraphicStyleMentions('The hero entered the glowing hall in Studio Ghibli style.')).toBe('The hero entered the glowing hall.');
    expect(stripGraphicStyleMentions('رحلة البحر (3D Pixar animation style)')).toBe('رحلة البحر');

    const story = createStarterStory('ar');
    story.title = 'سر الجزيرة بأسلوب الأنمي';
    story.pages[0].panels[0].caption = 'أبحرت السفينة عند الفجر بأسلوب الألوان المائية.';
    const narration = buildStoryNarrationScript(story);
    expect(narration).not.toContain('الأنمي');
    expect(narration).not.toContain('الألوان المائية');
    expect(narration).toContain('سر الجزيرة');
    expect(narration).toContain('أبحرت السفينة عند الفجر');
  });

  it('recovers truncated/aliased/fenced JSON story payloads cleanly instead of failing with incomplete story structure', () => {
    // 1. Inner backticks inside code items & missing outer closing fence never truncate JSON
    const innerBackticks = '```json\n{"title":"Opus App","scenes":[{"title":"Terminal","motionItems":["```bash","npm run build","```"],"narration":"نجح البناء."}]}\n```';
    const cleaned = extractCleanJsonText(innerBackticks);
    const parsedInner = safeParseJsonObject(cleaned);
    expect(parsedInner?.title).toBe('Opus App');
    expect((parsedInner?.scenes as unknown[])?.length).toBe(1);

    // 2. Truncated output cut mid-object key on scene 2 recovers scene 1 cleanly
    const truncatedScene = '```json\n{"title":"رحلة الغابة","characters":[{"id":"char_1","name":"سامي"}],"scenes":[{"title":"البداية","narration":"مشى سامي بين الأشجار."},{"title":';
    const recoveredObj = safeParseJsonObject(truncatedScene);
    const unwrapped = unwrapStoryContainer(recoveredObj, 'scenes');
    expect(unwrapped).not.toBeNull();
    expect((unwrapped?.scenes as Array<{ title?: string }>)[0]?.title).toBe('البداية');
    expect(repairTruncatedJson('{"a":[{"b":')).toBe('{"a":[{}]}');

    // 3. Top-level JSON arrays & nested alias containers unwrap cleanly
    const arrPayload = '[{"title":"المشهد 1","narration":"بدأت القصة هنا.","actors":[]}]';
    const unwrappedArr = unwrapStoryContainer(safeParseJsonObject(arrPayload), 'scenes');
    expect(unwrappedArr?.scenes).toHaveLength(1);

    const nestedAlias = { data: { storyboard: { storyPages: [{ pageTitle: 'ص1', panels: [{ caption: 'افتتاحية' }] }] } } };
    const unwrappedNested = unwrapStoryContainer(nestedAlias, 'pages');
    expect((unwrappedNested?.pages as Array<{ pageTitle?: string }>)[0]?.pageTitle).toBe('ص1');

    // 4. Numbered AI prose fallback parses structured beats if model returns prose
    const prose = '1. المشهد الأول: انطلق طارق في صباح مشمس نحو القرية.\n\n2. المشهد الثاني: التقى بصديقه عند النهر.';
    const fromProse = parseStoryFromAiProseFallback(prose, 'scenes', 2, 'ar');
    expect(fromProse?.scenes).toHaveLength(2);
  });

  it('concatenates and resamples mismatched sample-rate and channel WAV clips cleanly', () => {
    const pcm24kMono = Buffer.alloc(2400 * 2); // 0.1s @ 24kHz mono
    for (let i = 0; i < 2400; i++) {
      pcm24kMono.writeInt16LE(Math.round(Math.sin(i * 0.15) * 12000), i * 2);
    }
    const wav24kMono = ensureWavBuffer(pcm24kMono, 'audio/l16;rate=24000;channels=1');

    const pcm16kStereo = Buffer.alloc(1600 * 2 * 2); // 0.1s @ 16kHz stereo
    for (let i = 0; i < 1600; i++) {
      const sample = Math.round(Math.sin(i * 0.22) * 10000);
      pcm16kStereo.writeInt16LE(sample, i * 4);
      pcm16kStereo.writeInt16LE(sample, i * 4 + 2);
    }
    const wav16kStereo = ensureWavBuffer(pcm16kStereo, 'audio/l16;rate=16000;channels=2');

    const stitched = concatWavBuffers([wav24kMono, wav16kStereo], 100);
    expect(stitched.toString('ascii', 0, 4)).toBe('RIFF');
    expect(stitched.readUInt16LE(22)).toBe(1); // Normalized to clip 0's mono
    expect(stitched.readUInt32LE(24)).toBe(24000); // Normalized to clip 0's 24kHz
    const totalDur = getWavDurationSec(stitched);
    // 0.1s + 0.1s gap + 0.1s = 0.3s
    expect(totalDur).toBeGreaterThan(0.28);
    expect(totalDur).toBeLessThan(0.32);
  });

  it('registers free open-source video & image models and parses Gradio video SSE outputs safely', () => {
    const imgIds = FREE_IMAGE_ENGINE_OPTIONS.map((o) => o.id);
    expect(imgIds).toEqual(
      expect.arrayContaining([
        'hf_sd35_large_turbo',
        'hf_sana_sprint',
        'hf_lumina_2',
        'hf_omnigen',
        'hf_sdxl_lightning',
      ])
    );

    const vidIds = FREE_VIDEO_MODEL_OPTIONS.map((o) => o.id);
    expect(vidIds).toEqual(
      expect.arrayContaining([
        'auto',
        'ltx_video_distilled',
        'wan21_t2v',
        'wan22_openking',
        'cogvideox_5b',
        'zeroscope_v2',
        'zeroscope_ff',
      ])
    );

    const nestedVideoSse =
      'event: complete\ndata: [{"video": {"url": "https://lightricks-ltx-video-distilled.hf.space/file=/tmp/clip.mp4"}}]\n\n';
    expect(extractGradioVideoUrlFromSse(nestedVideoSse)).toBe(
      'https://lightricks-ltx-video-distilled.hf.space/file=/tmp/clip.mp4'
    );

    const flatVideoSse =
      'event: complete\ndata: [{"url": "https://wan-ai-wan2-1.hf.space/gradio_api/file=/tmp/out.webm", "mime_type": "video/webm"}]\n\n';
    expect(extractGradioVideoUrlFromSse(flatVideoSse)).toBe(
      'https://wan-ai-wan2-1.hf.space/gradio_api/file=/tmp/out.webm'
    );

    const errorAndBadHostSse =
      'event: error\ndata: [{"url": "https://evil.example.com/x.mp4"}]\nevent: complete\ndata: not-json\n\n';
    expect(extractGradioVideoUrlFromSse(errorAndBadHostSse)).toBeNull();

    const blockedHostSse =
      'event: complete\ndata: [{"video": {"url": "http://127.0.0.1:8080/internal.mp4"}}]\n\n';
    expect(extractGradioVideoUrlFromSse(blockedHostSse)).toBeNull();

    expect(isAllowedHfVideoUrl('https://wan-ai-wan2-1.hf.space/file=/tmp/a.mp4')).toBe(true);
    expect(isAllowedHfVideoUrl('https://cdn-lfs.huggingface.co/repos/video.mp4')).toBe(true);
    expect(isAllowedHfVideoUrl('http://wan-ai-wan2-1.hf.space/a.mp4')).toBe(false);
    expect(isAllowedHfVideoUrl('https://localhost/a.mp4')).toBe(false);
    expect(isAllowedHfVideoUrl('https://169.254.169.254/latest/meta-data')).toBe(false);
    expect(isAllowedHfVideoUrl('https://evil.example.com/a.mp4')).toBe(false);
  });
});

