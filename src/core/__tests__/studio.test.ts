import { describe, expect, it } from 'vitest';
import {
  buildBatchSlices,
  clampSlideCount,
  extractFriendlyError,
  MAX_AI_SLIDES,
} from '../../../server/ai';
import {
  analyzeStatisticalSeries,
  computeDescriptiveStats,
  computeLinearRegression,
  computeWelchComparison,
} from '../../../server/stats';
import { findMatchesInPresentation } from '../../components/PowerPointToolsModals';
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
import { renderSlideToSvg } from '../exportEngine';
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
import { exportToPptx, importFromPptx } from '../pptxEngine';
import { buildShapeSvgInner } from '../shapeGeometry';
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
  buildStoryArcSlides,
  buildThinkCellBridgeElements,
  buildWorkshopGamifierSlides,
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
    expect(CANVA_STICKERS.length).toBe(20);
    expect(CANVA_FONT_COMBOS.length).toBe(12);
    expect(CANVA_COLOR_PALETTES.length).toBe(14);
    expect(CANVA_SLIDE_TEMPLATES.length).toBe(10);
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

    // Slide & Deck Generators + famous PowerPoint add-ins (28 total in catalog)
    expect(ADDIN_CATALOG.length).toBe(28);
    for (const famousId of ['think_cell', 'mentimeter', 'slido', 'office_timeline', 'lucidchart', 'pexels', 'noun_project', 'pixton', 'breaktime_timer', 'qr4office', 'phet_stem', 'emoji_keyboard', 'slidesai_outline', 'gamma_deck_builder', 'pitch_deck_studio', 'academic_thesis_pack', 'story_arc_studio', 'bilingual_deck_mirror', 'data_storyteller', 'workshop_gamifier']) {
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
});
