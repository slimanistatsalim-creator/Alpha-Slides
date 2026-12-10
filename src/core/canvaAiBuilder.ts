import { nextId } from './templates';
import {
  ChartElement,
  ChartKind,
  ImageFrameShape,
  Slide,
  SlideDimensions,
  SlideElement,
  ThemeSpec,
} from './types';

export interface CanvaMagicPalettePayload {
  label?: string;
  background: string;
  surface: string;
  primaryText: string;
  secondaryText: string;
  accent: string;
  chartPalette: string[];
  headingFont: string;
  bodyFont: string;
}

export interface CanvaMagicSlidePayload {
  title: string;
  subtitle?: string;
  badgeText?: string;
  layout:
    | 'canva_hero_cover'
    | 'canva_bento_cards'
    | 'canva_split_editorial'
    | 'canva_data_story'
    | 'canva_timeline_flow'
    | 'canva_quote_feature'
    | 'canva_comparison_matrix';
  imageUrl?: string;
  frameShape?: ImageFrameShape;
  textEffect?: 'none' | 'lift' | 'shadow';
  quote?: string;
  quoteAuthor?: string;
  bullets?: string[];
  kpis?: { value: string; label: string; detail?: string }[];
  steps?: { stepNumber: string; title: string; detail?: string }[];
  tableHeaders?: string[];
  tableRows?: string[][];
  chart?: {
    chartType?: string;
    title?: string;
    labels?: string[];
    values?: number[];
    series?: { name: string; values: number[] }[];
  };
  computedStats?: {
    kpiCards?: { value: string; label: string; detail: string }[];
  };
  speakerNotes?: string;
}

const VALID_CHARTS: ChartKind[] = [
  'bar',
  'line',
  'pie',
  'scatter',
  'histogram',
  'area',
  'boxplot',
  'heatmap',
];

const VALID_FRAMES: ImageFrameShape[] = [
  'rounded',
  'squircle',
  'pill',
  'circle',
  'arch',
  'hexagon',
  'diamond',
];

function safeChartKind(raw?: string): ChartKind {
  return VALID_CHARTS.includes(raw as ChartKind) ? (raw as ChartKind) : 'bar';
}

function safeFrameShape(raw?: string, fallback: ImageFrameShape = 'squircle'): ImageFrameShape {
  return VALID_FRAMES.includes(raw as ImageFrameShape) ? (raw as ImageFrameShape) : fallback;
}

function makeBadge(
  text: string,
  x: number,
  y: number,
  accent: string,
  zIndex: number
): SlideElement {
  return {
    id: nextId('shp'),
    type: 'shape',
    shapeKind: 'pill',
    x,
    y,
    width: Math.min(320, Math.max(150, text.length * 8 + 44)),
    height: 30,
    rotation: 0,
    opacity: 1,
    zIndex,
    fill: accent,
    stroke: 'transparent',
    strokeWidth: 0,
    cornerRadius: 15,
    label: text,
    labelColor: '#FFFFFF',
    labelSize: 11,
  };
}

function makeChart(
  chart: NonNullable<CanvaMagicSlidePayload['chart']>,
  palette: CanvaMagicPalettePayload,
  coords: { x: number; y: number; width: number; height: number; zIndex: number },
  fallbackTitle: string
): ChartElement {
  const colors = palette.chartPalette.length > 0 ? palette.chartPalette : [palette.accent, '#0D9488'];
  const series =
    Array.isArray(chart.series) && chart.series.length > 0
      ? chart.series.map((s, idx) => ({
          name: s.name || `Series ${idx + 1}`,
          color: colors[idx % colors.length],
          values: (s.values ?? []).map((v) => (Number.isFinite(Number(v)) ? Number(v) : 0)),
        }))
      : [
          {
            name: 'Metric',
            color: colors[0],
            values: (chart.values ?? [24, 38, 52, 69]).map((v) => (Number.isFinite(Number(v)) ? Number(v) : 0)),
          },
        ];

  return {
    id: nextId('cht'),
    type: 'chart',
    chartType: safeChartKind(chart.chartType),
    x: coords.x,
    y: coords.y,
    width: coords.width,
    height: coords.height,
    rotation: 0,
    opacity: 1,
    zIndex: coords.zIndex,
    title: chart.title || fallbackTitle,
    labels: Array.isArray(chart.labels) && chart.labels.length > 0 ? chart.labels : ['Q1', 'Q2', 'Q3', 'Q4'],
    series,
    showLegend: true,
    showGrid: true,
    backgroundColor: palette.surface,
    textColor: palette.primaryText,
  };
}

export function buildThemeFromCanvaPalette(
  palette: CanvaMagicPalettePayload,
  stylePreset: string
): ThemeSpec {
  return {
    id: `canva-${stylePreset}`,
    name: palette.label || 'Canva AI Studio',
    category: 'Canva AI',
    background: palette.background,
    surface: palette.surface,
    primaryText: palette.primaryText,
    secondaryText: palette.secondaryText,
    accent: palette.accent,
    chartPalette: palette.chartPalette,
    headingFont: palette.headingFont,
    bodyFont: palette.bodyFont,
  };
}

export function buildCanvaAiSlide(
  spec: CanvaMagicSlidePayload,
  palette: CanvaMagicPalettePayload,
  dims: SlideDimensions,
  isRtl: boolean,
  idx: number
): Slide {
  const align: 'left' | 'right' = isRtl ? 'right' : 'left';
  const w = dims.width || 960;
  const h = dims.height || 540;
  const elements: SlideElement[] = [];
  const effect = spec.textEffect === 'lift' || spec.textEffect === 'shadow' ? spec.textEffect : 'none';

  if (spec.layout === 'canva_hero_cover') {
    const heroLightText = '#FFFFFF';
    const hasBgPhoto = Boolean(spec.imageUrl);
    const badgeX = isRtl ? w - 260 : 56;

    if (spec.badgeText) {
      elements.push(makeBadge(spec.badgeText, badgeX, Math.round(h * 0.2), palette.accent, 2));
    }

    elements.push({
      id: nextId('txt'),
      type: 'text',
      x: 56,
      y: Math.round(h * 0.29),
      width: w - 112,
      height: 156,
      rotation: 0,
      opacity: 1,
      zIndex: 3,
      text: spec.title,
      fontFamily: palette.headingFont,
      fontSize: 42,
      fontWeight: '700',
      italic: false,
      underline: false,
      color: hasBgPhoto ? heroLightText : palette.primaryText,
      backgroundColor: 'transparent',
      align: isRtl ? 'right' : 'left',
      listStyle: 'none',
      lineHeight: 1.15,
      textEffect: effect === 'none' ? 'shadow' : effect,
      animation: { kind: 'fly_in_up', durationMs: 480, delayMs: 0, order: 1 },
    });

    if (spec.subtitle || (spec.bullets && spec.bullets.length > 0)) {
      elements.push({
        id: nextId('txt'),
        type: 'text',
        x: 56,
        y: Math.round(h * 0.62),
        width: w - 160,
        height: 104,
        rotation: 0,
        opacity: 0.94,
        zIndex: 4,
        text: spec.subtitle || spec.bullets?.slice(0, 2).join(' · ') || '',
        fontFamily: palette.bodyFont,
        fontSize: 18,
        fontWeight: '400',
        italic: false,
        underline: false,
        color: hasBgPhoto ? '#F1F5F9' : palette.secondaryText,
        backgroundColor: 'transparent',
        align: isRtl ? 'right' : 'left',
        listStyle: 'none',
        lineHeight: 1.5,
      });
    }

    return {
      id: nextId('slide'),
      title: spec.title || `Slide ${idx + 1}`,
      backgroundColor: hasBgPhoto ? '#0F172A' : palette.background,
      backgroundImageUrl: spec.imageUrl,
      backgroundOverlay: hasBgPhoto ? 0.56 : undefined,
      transition: { kind: 'morph', durationMs: 500 },
      notes: spec.speakerNotes || '',
      elements,
    };
  }

  // Standard Canva Header
  const headerBadgeX = isRtl ? w - 250 : 48;
  if (spec.badgeText) {
    elements.push(makeBadge(spec.badgeText, headerBadgeX, 26, palette.accent, 1));
  }
  elements.push({
    id: nextId('txt'),
    type: 'text',
    x: 48,
    y: spec.badgeText ? 64 : 32,
    width: w - 96,
    height: 46,
    rotation: 0,
    opacity: 1,
    zIndex: 2,
    text: spec.title,
    fontFamily: palette.headingFont,
    fontSize: 27,
    fontWeight: '700',
    italic: false,
    underline: false,
    color: palette.primaryText,
    backgroundColor: 'transparent',
    align,
    listStyle: 'none',
    lineHeight: 1.2,
    textEffect: effect,
  });

  const bodyTop = spec.badgeText ? 124 : 94;

  if (spec.layout === 'canva_bento_cards') {
    const cards = (spec.kpis && spec.kpis.length > 0
      ? spec.kpis
      : (spec.bullets || []).slice(0, 3).map((b, i) => ({
          value: `0${i + 1}`,
          label: b.split(':')[0]?.slice(0, 32) || `Key Insight ${i + 1}`,
          detail: b,
        }))
    ).slice(0, 3);

    const gap = 20;
    const cardW = Math.floor((w - 96 - gap * (Math.max(1, cards.length) - 1)) / Math.max(1, cards.length));
    cards.forEach((card, cIdx) => {
      const cx = 48 + cIdx * (cardW + gap);
      elements.push(
        {
          id: nextId('shp'),
          type: 'shape',
          shapeKind: 'rounded',
          x: cx,
          y: bodyTop,
          width: cardW,
          height: 174,
          rotation: 0,
          opacity: 1,
          zIndex: 3 + cIdx * 4,
          fill: palette.surface,
          stroke: palette.accent,
          strokeWidth: 1,
          cornerRadius: 20,
          animation: { kind: 'fly_in_up', durationMs: 420, delayMs: cIdx * 80, order: cIdx + 1 },
        },
        {
          id: nextId('txt'),
          type: 'text',
          x: cx + 18,
          y: bodyTop + 18,
          width: cardW - 36,
          height: 46,
          rotation: 0,
          opacity: 1,
          zIndex: 4 + cIdx * 4,
          text: card.value,
          fontFamily: palette.headingFont,
          fontSize: 30,
          fontWeight: '700',
          italic: false,
          underline: false,
          color: palette.accent,
          backgroundColor: 'transparent',
          align,
          listStyle: 'none',
          lineHeight: 1.1,
        },
        {
          id: nextId('txt'),
          type: 'text',
          x: cx + 18,
          y: bodyTop + 72,
          width: cardW - 36,
          height: 28,
          rotation: 0,
          opacity: 1,
          zIndex: 5 + cIdx * 4,
          text: card.label,
          fontFamily: palette.headingFont,
          fontSize: 14,
          fontWeight: '600',
          italic: false,
          underline: false,
          color: palette.primaryText,
          backgroundColor: 'transparent',
          align,
          listStyle: 'none',
          lineHeight: 1.25,
        },
        {
          id: nextId('txt'),
          type: 'text',
          x: cx + 18,
          y: bodyTop + 106,
          width: cardW - 36,
          height: 54,
          rotation: 0,
          opacity: 1,
          zIndex: 6 + cIdx * 4,
          text: card.detail || '',
          fontFamily: palette.bodyFont,
          fontSize: 12,
          fontWeight: '400',
          italic: false,
          underline: false,
          color: palette.secondaryText,
          backgroundColor: 'transparent',
          align,
          listStyle: 'none',
          lineHeight: 1.35,
        }
      );
    });

    if (spec.bullets && spec.bullets.length > 0) {
      elements.push({
        id: nextId('txt'),
        type: 'text',
        x: 48,
        y: bodyTop + 194,
        width: w - 96,
        height: h - (bodyTop + 216),
        rotation: 0,
        opacity: 1,
        zIndex: 30,
        text: spec.bullets.slice(0, 3).join('\n'),
        fontFamily: palette.bodyFont,
        fontSize: 14.5,
        fontWeight: '400',
        italic: false,
        underline: false,
        color: palette.primaryText,
        backgroundColor: palette.surface,
        align,
        listStyle: 'bullet',
        lineHeight: 1.55,
        borderRadius: 18,
      });
    }
  } else if (spec.layout === 'canva_data_story') {
    const kpiStrip = spec.computedStats?.kpiCards?.slice(0, 3) ?? spec.kpis?.slice(0, 3) ?? [];
    let chartTop = bodyTop;

    if (kpiStrip.length > 0) {
      const gap = 16;
      const cw = Math.floor((w - 96 - gap * (kpiStrip.length - 1)) / kpiStrip.length);
      kpiStrip.forEach((k, kIdx) => {
        const kx = 48 + kIdx * (cw + gap);
        elements.push(
          {
            id: nextId('shp'),
            type: 'shape',
            shapeKind: 'rounded',
            x: kx,
            y: bodyTop,
            width: cw,
            height: 76,
            rotation: 0,
            opacity: 1,
            zIndex: 3 + kIdx * 2,
            fill: palette.surface,
            stroke: palette.accent,
            strokeWidth: 1,
            cornerRadius: 16,
          },
          {
            id: nextId('txt'),
            type: 'text',
            x: kx + 14,
            y: bodyTop + 10,
            width: cw - 28,
            height: 58,
            rotation: 0,
            opacity: 1,
            zIndex: 4 + kIdx * 2,
            text: `${k.value}  ·  ${k.label}\n${k.detail || ''}`,
            fontFamily: palette.bodyFont,
            fontSize: 12,
            fontWeight: '600',
            italic: false,
            underline: false,
            color: palette.primaryText,
            backgroundColor: 'transparent',
            align,
            listStyle: 'none',
            lineHeight: 1.35,
          }
        );
      });
      chartTop = bodyTop + 92;
    }

    const hasBullets = Array.isArray(spec.bullets) && spec.bullets.length > 0;
    const chartW = hasBullets ? Math.round((w - 116) * 0.58) : w - 96;
    const chartX = hasBullets && isRtl ? 48 + (w - 116 - chartW) + 20 : 48;
    const textX = isRtl ? 48 : 48 + chartW + 20;

    if (spec.chart) {
      elements.push(
        makeChart(
          spec.chart,
          palette,
          { x: chartX, y: chartTop, width: chartW, height: h - chartTop - 24, zIndex: 20 },
          spec.title
        )
      );
    }

    if (hasBullets && spec.bullets) {
      elements.push({
        id: nextId('txt'),
        type: 'text',
        x: textX,
        y: chartTop,
        width: w - 116 - chartW,
        height: h - chartTop - 24,
        rotation: 0,
        opacity: 1,
        zIndex: 21,
        text: spec.bullets.slice(0, 4).join('\n\n'),
        fontFamily: palette.bodyFont,
        fontSize: 13.5,
        fontWeight: '400',
        italic: false,
        underline: false,
        color: palette.primaryText,
        backgroundColor: palette.surface,
        align,
        listStyle: 'bullet',
        lineHeight: 1.55,
        borderRadius: 18,
      });
    }
  } else if (spec.layout === 'canva_timeline_flow') {
    const rawSteps = (
      spec.steps && spec.steps.length > 0
        ? spec.steps
        : (spec.bullets || []).slice(0, 4).map((b, i) => ({
            stepNumber: `0${i + 1}`,
            title: b.slice(0, 42),
            detail: b,
          }))
    ).slice(0, 4);
    const steps = isRtl ? [...rawSteps].reverse() : rawSteps;
    const count = Math.max(1, steps.length);
    const gap = 28;
    const stepW = Math.floor((w - 96 - gap * (count - 1)) / count);

    steps.forEach((step, sIdx) => {
      const sx = 48 + sIdx * (stepW + gap);
      elements.push(
        {
          id: nextId('shp'),
          type: 'shape',
          shapeKind: 'rounded',
          x: sx,
          y: bodyTop + 12,
          width: stepW,
          height: h - bodyTop - 48,
          rotation: 0,
          opacity: 1,
          zIndex: 3 + sIdx * 4,
          fill: palette.surface,
          stroke: palette.accent,
          strokeWidth: 1.5,
          cornerRadius: 22,
        },
        makeBadge(step.stepNumber || `0${sIdx + 1}`, sx + 16, bodyTop + 28, palette.accent, 4 + sIdx * 4),
        {
          id: nextId('txt'),
          type: 'text',
          x: sx + 16,
          y: bodyTop + 72,
          width: stepW - 32,
          height: 54,
          rotation: 0,
          opacity: 1,
          zIndex: 5 + sIdx * 4,
          text: step.title,
          fontFamily: palette.headingFont,
          fontSize: 16,
          fontWeight: '700',
          italic: false,
          underline: false,
          color: palette.primaryText,
          backgroundColor: 'transparent',
          align,
          listStyle: 'none',
          lineHeight: 1.25,
        },
        {
          id: nextId('txt'),
          type: 'text',
          x: sx + 16,
          y: bodyTop + 132,
          width: stepW - 32,
          height: h - bodyTop - 184,
          rotation: 0,
          opacity: 1,
          zIndex: 6 + sIdx * 4,
          text: step.detail || '',
          fontFamily: palette.bodyFont,
          fontSize: 13,
          fontWeight: '400',
          italic: false,
          underline: false,
          color: palette.secondaryText,
          backgroundColor: 'transparent',
          align,
          listStyle: 'none',
          lineHeight: 1.45,
        }
      );

      if (sIdx < count - 1) {
        elements.push({
          id: nextId('shp'),
          type: 'shape',
          shapeKind: 'chevron_right',
          x: sx + stepW + 5,
          y: bodyTop + 140,
          width: 18,
          height: 22,
          rotation: isRtl ? 180 : 0,
          opacity: 0.9,
          zIndex: 35 + sIdx,
          fill: palette.accent,
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 0,
        });
      }
    });
  } else if (spec.layout === 'canva_quote_feature') {
    const hasImg = Boolean(spec.imageUrl);
    const imgSize = 220;
    const imgX = isRtl ? 56 : w - imgSize - 56;
    const quoteX = hasImg ? (isRtl ? 56 + imgSize + 36 : 56) : 64;
    const quoteW = hasImg ? w - imgSize - 148 : w - 128;

    if (hasImg && spec.imageUrl) {
      elements.push({
        id: nextId('img'),
        type: 'image',
        x: imgX,
        y: bodyTop + 26,
        width: imgSize,
        height: imgSize,
        rotation: 0,
        opacity: 1,
        zIndex: 3,
        src: spec.imageUrl,
        alt: spec.title,
        objectFit: 'cover',
        borderRadius: 110,
        frameShape: safeFrameShape(spec.frameShape, 'circle'),
      });
    }

    elements.push(
      {
        id: nextId('txt'),
        type: 'text',
        x: quoteX,
        y: bodyTop + 18,
        width: quoteW,
        height: 196,
        rotation: 0,
        opacity: 1,
        zIndex: 4,
        text: `“${spec.quote || spec.subtitle || spec.bullets?.[0] || spec.title}”`,
        fontFamily: palette.headingFont,
        fontSize: 25,
        fontWeight: '600',
        italic: true,
        underline: false,
        color: palette.primaryText,
        backgroundColor: palette.surface,
        align,
        listStyle: 'none',
        lineHeight: 1.45,
        borderRadius: 24,
      },
      {
        id: nextId('txt'),
        type: 'text',
        x: quoteX,
        y: bodyTop + 232,
        width: quoteW,
        height: 44,
        rotation: 0,
        opacity: 1,
        zIndex: 5,
        text: spec.quoteAuthor ? `— ${spec.quoteAuthor}` : spec.subtitle || '',
        fontFamily: palette.bodyFont,
        fontSize: 15,
        fontWeight: '600',
        italic: false,
        underline: false,
        color: palette.accent,
        backgroundColor: 'transparent',
        align,
        listStyle: 'none',
        lineHeight: 1.3,
      }
    );
  } else if (spec.layout === 'canva_comparison_matrix' && spec.tableHeaders?.length) {
    const rows = [spec.tableHeaders, ...(spec.tableRows || [])];
    const hasBullets = Boolean(spec.bullets && spec.bullets.length > 0);
    elements.push({
      id: nextId('tbl'),
      type: 'table',
      x: 48,
      y: bodyTop,
      width: w - 96,
      height: hasBullets ? 250 : h - bodyTop - 28,
      rotation: 0,
      opacity: 1,
      zIndex: 3,
      rows,
      headerRow: true,
      bandedRows: true,
      bandedBg: palette.background,
      headerBg: palette.accent,
      headerColor: '#FFFFFF',
      cellBg: palette.surface,
      cellColor: palette.primaryText,
      borderColor: palette.secondaryText,
      fontSize: 13,
    });
    if (hasBullets && spec.bullets) {
      elements.push({
        id: nextId('txt'),
        type: 'text',
        x: 48,
        y: bodyTop + 266,
        width: w - 96,
        height: h - (bodyTop + 286),
        rotation: 0,
        opacity: 1,
        zIndex: 4,
        text: spec.bullets.slice(0, 3).join('\n'),
        fontFamily: palette.bodyFont,
        fontSize: 14,
        fontWeight: '400',
        italic: false,
        underline: false,
        color: palette.primaryText,
        backgroundColor: palette.surface,
        align,
        listStyle: 'bullet',
        lineHeight: 1.5,
        borderRadius: 16,
      });
    }
  } else {
    // Default Canva Split Editorial with framed photo
    const hasImg = Boolean(spec.imageUrl);
    const imgW = 368;
    const imgX = isRtl ? w - imgW - 48 : 48;
    const txtX = hasImg ? (isRtl ? 48 : 48 + imgW + 24) : 48;
    const txtW = hasImg ? w - imgW - 120 : w - 96;

    if (hasImg && spec.imageUrl) {
      elements.push({
        id: nextId('img'),
        type: 'image',
        x: imgX,
        y: bodyTop,
        width: imgW,
        height: h - bodyTop - 28,
        rotation: 0,
        opacity: 1,
        zIndex: 3,
        src: spec.imageUrl,
        alt: spec.title,
        objectFit: 'cover',
        borderRadius: 24,
        frameShape: safeFrameShape(spec.frameShape, 'arch'),
      });
    }

    const textLines =
      spec.bullets && spec.bullets.length > 0
        ? spec.bullets.join('\n\n')
        : spec.subtitle || '';

    elements.push({
      id: nextId('txt'),
      type: 'text',
      x: txtX,
      y: bodyTop,
      width: txtW,
      height: h - bodyTop - 28,
      rotation: 0,
      opacity: 1,
      zIndex: 4,
      text: textLines,
      fontFamily: palette.bodyFont,
      fontSize: 15,
      fontWeight: '400',
      italic: false,
      underline: false,
      color: palette.primaryText,
      backgroundColor: palette.surface,
      align,
      listStyle: spec.bullets && spec.bullets.length > 0 ? 'bullet' : 'none',
      lineHeight: 1.6,
      borderRadius: 22,
    });
  }

  return {
    id: nextId('slide'),
    title: spec.title || `Slide ${idx + 1}`,
    backgroundColor: palette.background,
    transition: { kind: idx === 0 ? 'morph' : 'fade', durationMs: 420 },
    notes: spec.speakerNotes || '',
    elements,
  };
}
