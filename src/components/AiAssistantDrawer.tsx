import React, { useState } from 'react';
import {
  BarChart3,
  ExternalLink,
  FileText,
  Languages,
  Loader2,
  Maximize2,
  Minimize2,
  RefreshCw,
  Sparkles,
  Wand2,
  X,
} from 'lucide-react';
import { AlphaSlidesLogo } from './AlphaSlidesLogo';
import { fetchJson } from '../core/apiClient';
import { nextId, THEMES } from '../core/templates';
import { ChartElement, ChartKind, ImageFrameShape, Slide, SlideElement, ThemeSpec } from '../core/types';

interface AiAssistantDrawerProps {
  activeSlide: Slide;
  theme: ThemeSpec;
  currentTitle: string;
  width?: number;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
  onClose: () => void;
  onInsertSlides: (slides: Slide[], newTitle?: string) => void;
  onReplaceDeck: (slides: Slide[], newTitle: string, recommendedTheme?: ThemeSpec) => void;
  onUpdateSlideNotes: (notes: string) => void;
  onApplyImprovedText: (newText: string) => void;
  onInsertChart: (chart: ChartElement) => void;
}

interface AgentKpi {
  value: string;
  label: string;
  detail?: string;
}

interface AgentRoadmapStep {
  phase: string;
  title: string;
  detail?: string;
}

interface ComputedStatsPayload {
  kpiCards?: { value: string; label: string; detail: string }[];
  summaryHeaders?: string[];
  summaryRows?: string[][];
  regression?: { equationLabel?: string; rSquared?: number; cagrPct?: number | null };
  comparison?: { tStat?: number; approxPValue?: number; cohensD?: number };
}

interface AgentSlideSpec {
  title: string;
  subtitle?: string;
  layout?: string;
  imageUrl?: string;
  frameShape?: ImageFrameShape;
  badgeText?: string;
  bullets?: string[];
  speakerNotes?: string;
  kpis?: AgentKpi[];
  tableHeaders?: string[];
  tableRows?: string[][];
  roadmapSteps?: AgentRoadmapStep[];
  equation?: string;
  chart?: {
    chartType?: string;
    title?: string;
    labels?: string[];
    values?: number[];
    series?: { name: string; values: number[] }[];
  };
  computedStats?: ComputedStatsPayload;
}

interface AgentSource {
  title: string;
  uri: string;
}

interface AgentDeckResponse {
  deckTitle: string;
  themeId?: string;
  isRtl?: boolean;
  agentSummary?: string;
  modelUsed?: string;
  sources?: AgentSource[];
  slides: AgentSlideSpec[];
}

interface AgentRunLog {
  id: string;
  brief: string;
  deckTitle: string;
  themeName: string;
  summary: string;
  slideOutline: { title: string; layout: string }[];
  sources: AgentSource[];
  mode: 'replace' | 'append';
  modelUsed?: string;
}

const VALID_CHART_TYPES: ChartKind[] = [
  'bar',
  'line',
  'pie',
  'scatter',
  'histogram',
  'area',
  'boxplot',
  'heatmap',
];

const QUICK_BRIEFS = [
  {
    label: 'تحليل إحصائي واقتصادي',
    brief:
      'تحليل إحصائي واقتصادي شامل للتحول الرقمي والنمو الإنتاجي مع مقارنة بين المناطق واختبار الدلالة الإحصائية والانحدار الخطي وخارطة طريق 2027',
    tone: 'Executive',
    domain: 'Financial & Economics',
    language: 'Arabic',
  },
  {
    label: 'AI & Rust Benchmarks',
    brief:
      'Deep technical and statistical analysis of low-latency Rust AI inference vs Python baselines including Welch t-test throughput, latency distribution boxplot, and attention equations',
    tone: 'Technical',
    domain: 'AI & Engineering',
    language: 'English',
  },
  {
    label: 'Clinical Biotech Study',
    brief:
      'Biotech Phase II clinical efficacy & biomarker statistical review comparing treatment vs control cohorts with 95% confidence intervals, box plots, and regulatory roadmap',
    tone: 'Academic',
    domain: 'Healthcare & Biotech',
    language: 'English',
  },
  {
    label: 'Series A SaaS Pitch',
    brief:
      'Investor-ready Series A pitch deck with ARR growth trajectory, net dollar retention cohort analysis, competitive matrix, and capital allocation plan',
    tone: 'Startup Pitch',
    domain: 'Business & Strategy',
    language: 'Auto',
  },
];

function sanitizeChartKind(raw?: string): ChartKind {
  return VALID_CHART_TYPES.includes(raw as ChartKind) ? (raw as ChartKind) : 'bar';
}

function buildChartElement(
  rawChart: NonNullable<AgentSlideSpec['chart']>,
  activeTheme: ThemeSpec,
  coords: { x: number; y: number; width: number; height: number; zIndex: number },
  fallbackTitle: string
): ChartElement {
  const palette = activeTheme.chartPalette;
  const series =
    Array.isArray(rawChart.series) && rawChart.series.length > 0
      ? rawChart.series.map((sr, idx) => ({
          name: sr.name || `Series ${idx + 1}`,
          color: palette[idx % palette.length],
          values: (sr.values ?? []).map((v) => (Number.isFinite(Number(v)) ? Number(v) : 0)),
        }))
      : [
          {
            name: 'Observed',
            color: palette[0],
            values: (rawChart.values ?? []).map((v) => (Number.isFinite(Number(v)) ? Number(v) : 0)),
          },
        ];

  return {
    id: nextId('cht'),
    type: 'chart',
    chartType: sanitizeChartKind(rawChart.chartType),
    x: coords.x,
    y: coords.y,
    width: coords.width,
    height: coords.height,
    rotation: 0,
    opacity: 1,
    zIndex: coords.zIndex,
    title: rawChart.title || fallbackTitle,
    labels: Array.isArray(rawChart.labels) && rawChart.labels.length > 0 ? rawChart.labels : ['A', 'B', 'C', 'D'],
    series,
    showLegend: true,
    showGrid: true,
    backgroundColor: activeTheme.surface,
    textColor: activeTheme.primaryText,
  };
}

export const AiAssistantDrawer: React.FC<AiAssistantDrawerProps> = ({
  activeSlide,
  theme,
  currentTitle,
  width = 320,
  isExpanded = false,
  onToggleExpand,
  onClose,
  onInsertSlides,
  onReplaceDeck,
  onUpdateSlideNotes,
  onApplyImprovedText,
  onInsertChart,
}) => {
  const [tab, setTab] = useState<'agent' | 'summarize' | 'refine' | 'chart'>('agent');

  // Specialized Agent controls
  const [brief, setBrief] = useState('');
  const [tone, setTone] = useState('Executive');
  const [domain, setDomain] = useState('Auto');
  const [language, setLanguage] = useState('Auto');
  const [depth, setDepth] = useState<'deep' | 'executive'>('deep');
  const [visualStyle, setVisualStyle] = useState<'canva_bento' | 'executive'>('canva_bento');
  const [includeWebResearch, setIncludeWebResearch] = useState(true);
  const [slideCount, setSlideCount] = useState(10);
  const [docSlideCount, setDocSlideCount] = useState(8);
  const [applyMode, setApplyMode] = useState<'replace' | 'append'>('replace');
  const [agentHistory, setAgentHistory] = useState<AgentRunLog[]>([]);

  // Secondary tools
  const [docText, setDocText] = useState('');
  const [chartPrompt, setChartPrompt] = useState('');
  const [targetLang, setTargetLang] = useState('French');
  const [lastRefineMode, setLastRefineMode] = useState<'improve' | 'notes' | 'translate' | 'layout' | 'outline'>('improve');
  const [loading, setLoading] = useState(false);
  const [agentProgress, setAgentProgress] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [outputText, setOutputText] = useState<string | null>(null);

  const buildSimpleSlides = (
    rawSlides: AgentSlideSpec[],
    activeTheme: ThemeSpec,
    isRtl = false
  ): Slide[] => {
    const align: 'left' | 'right' = isRtl ? 'right' : 'left';
    return rawSlides.map((s) => {
      const elements: SlideElement[] = [
        {
          id: nextId('txt'),
          type: 'text',
          x: 48,
          y: 34,
          width: 864,
          height: 50,
          rotation: 0,
          opacity: 1,
          zIndex: 1,
          text: s.title || 'Untitled Slide',
          fontFamily: activeTheme.headingFont,
          fontSize: 27,
          fontWeight: '700',
          italic: false,
          underline: false,
          color: activeTheme.primaryText,
          backgroundColor: 'transparent',
          align,
          listStyle: 'none',
          lineHeight: 1.2,
        },
      ];

      const hasChart =
        s.chart &&
        ((Array.isArray(s.chart.series) && s.chart.series.length > 0) ||
          (Array.isArray(s.chart.labels) && s.chart.labels.length > 0));
      const bullets = Array.isArray(s.bullets) ? [...s.bullets] : [];

      if (s.computedStats?.kpiCards && s.computedStats.kpiCards.length > 0 && bullets.length < 5) {
        const statSummary = s.computedStats.kpiCards
          .slice(0, 2)
          .map((k) => `${k.label}: ${k.value} (${k.detail})`)
          .join(' | ');
        if (statSummary) bullets.push(statSummary);
      }

      if (bullets.length > 0) {
        elements.push({
          id: nextId('txt'),
          type: 'text',
          x: hasChart && isRtl ? 492 : 48,
          y: 102,
          width: hasChart ? 420 : 864,
          height: 382,
          rotation: 0,
          opacity: 1,
          zIndex: 2,
          text: bullets.join('\n'),
          fontFamily: activeTheme.bodyFont,
          fontSize: 15,
          fontWeight: '400',
          italic: false,
          underline: false,
          color: activeTheme.primaryText,
          backgroundColor: activeTheme.surface,
          align,
          listStyle: 'bullet',
          lineHeight: 1.65,
        });
      }

      if (hasChart && s.chart) {
        elements.push(
          buildChartElement(
            s.chart,
            activeTheme,
            {
              x: isRtl ? 48 : 492,
              y: 102,
              width: 420,
              height: 382,
              zIndex: 3,
            },
            s.title
          )
        );
      }

      return {
        id: nextId('slide'),
        title: s.title || 'Generated Slide',
        backgroundColor: activeTheme.background,
        transition: { kind: 'fade', durationMs: 400 },
        notes: s.speakerNotes || '',
        elements,
      };
    });
  };

  const buildAgentDeckSlides = (data: AgentDeckResponse, activeTheme: ThemeSpec): Slide[] => {
    const isRtl = Boolean(data.isRtl);
    const align: 'left' | 'right' = isRtl ? 'right' : 'left';
    const sources = Array.isArray(data.sources) ? data.sources : [];

    return (data.slides || []).map((s, idx) => {
      const layout = s.layout || (idx === 0 ? 'hero_visual' : 'bullets_chart');
      const elements: SlideElement[] = [];

      if ((layout === 'hero_visual' || layout === 'hero') && s.imageUrl) {
        elements.push(
          {
            id: nextId('shp'),
            type: 'shape',
            shapeKind: 'rect',
            x: isRtl ? 946 : 0,
            y: 0,
            width: 14,
            height: 540,
            rotation: 0,
            opacity: 1,
            zIndex: 1,
            fill: activeTheme.accent,
            stroke: 'transparent',
            strokeWidth: 0,
            cornerRadius: 0,
          },
          {
            id: nextId('img'),
            type: 'image',
            x: isRtl ? 48 : 532,
            y: 44,
            width: 380,
            height: 452,
            rotation: 0,
            opacity: 1,
            zIndex: 2,
            src: s.imageUrl,
            alt: s.title || data.deckTitle,
            objectFit: 'cover',
            borderRadius: 20,
            frameShape: s.frameShape || 'squircle',
          },
          {
            id: nextId('txt'),
            type: 'text',
            x: isRtl ? 452 : 48,
            y: 96,
            width: 456,
            height: 170,
            rotation: 0,
            opacity: 1,
            zIndex: 3,
            text: s.title || data.deckTitle,
            fontFamily: activeTheme.headingFont,
            fontSize: 34,
            fontWeight: '700',
            italic: false,
            underline: false,
            color: activeTheme.primaryText,
            backgroundColor: 'transparent',
            align,
            listStyle: 'none',
            lineHeight: 1.18,
            animation: { kind: 'fly_in_up', durationMs: 480, delayMs: 0, order: 1 },
          },
          {
            id: nextId('txt'),
            type: 'text',
            x: isRtl ? 452 : 48,
            y: 280,
            width: 456,
            height: 108,
            rotation: 0,
            opacity: 1,
            zIndex: 4,
            text:
              s.subtitle ||
              (Array.isArray(s.bullets) && s.bullets.length > 0
                ? s.bullets.slice(0, 2).join(' · ')
                : data.agentSummary || ''),
            fontFamily: activeTheme.bodyFont,
            fontSize: 16,
            fontWeight: '400',
            italic: false,
            underline: false,
            color: activeTheme.secondaryText,
            backgroundColor: 'transparent',
            align,
            listStyle: 'none',
            lineHeight: 1.55,
          },
          {
            id: nextId('txt'),
            type: 'text',
            x: isRtl ? 452 : 48,
            y: 410,
            width: 456,
            height: 54,
            rotation: 0,
            opacity: 1,
            zIndex: 5,
            text: `${activeTheme.name} · ${domain === 'Auto' ? tone : domain} · ${data.slides.length} ${isRtl ? 'شرائح' : 'Slides'}`,
            fontFamily: activeTheme.bodyFont,
            fontSize: 13,
            fontWeight: '600',
            italic: false,
            underline: false,
            color: activeTheme.accent,
            backgroundColor: activeTheme.surface,
            align,
            listStyle: 'none',
            lineHeight: 1.5,
          }
        );
      } else if (layout === 'executive_visual' && s.imageUrl) {
        const bullets = Array.isArray(s.bullets) ? s.bullets : [];
        elements.push(
          {
            id: nextId('txt'),
            type: 'text',
            x: 48,
            y: 30,
            width: 864,
            height: 46,
            rotation: 0,
            opacity: 1,
            zIndex: 1,
            text: s.title || 'Executive Analysis',
            fontFamily: activeTheme.headingFont,
            fontSize: 26,
            fontWeight: '700',
            italic: false,
            underline: false,
            color: activeTheme.primaryText,
            backgroundColor: 'transparent',
            align,
            listStyle: 'none',
            lineHeight: 1.2,
          },
          {
            id: nextId('img'),
            type: 'image',
            x: isRtl ? 540 : 48,
            y: 96,
            width: 372,
            height: 396,
            rotation: 0,
            opacity: 1,
            zIndex: 2,
            src: s.imageUrl,
            alt: s.title || 'Visual insight',
            objectFit: 'cover',
            borderRadius: 18,
            frameShape: s.frameShape || 'rounded',
          },
          {
            id: nextId('txt'),
            type: 'text',
            x: isRtl ? 48 : 444,
            y: 96,
            width: 468,
            height: 396,
            rotation: 0,
            opacity: 1,
            zIndex: 3,
            text: bullets.join('\n\n') || s.subtitle || '',
            fontFamily: activeTheme.bodyFont,
            fontSize: 15,
            fontWeight: '400',
            italic: false,
            underline: false,
            color: activeTheme.primaryText,
            backgroundColor: activeTheme.surface,
            align,
            listStyle: 'bullet',
            lineHeight: 1.6,
          }
        );
      } else if (layout === 'stat_analysis') {
        elements.push({
          id: nextId('txt'),
          type: 'text',
          x: 48,
          y: 26,
          width: 864,
          height: 42,
          rotation: 0,
          opacity: 1,
          zIndex: 1,
          text: s.title || (isRtl ? 'التحليل الإحصائي الكمي' : 'Quantitative Statistical Analysis'),
          fontFamily: activeTheme.headingFont,
          fontSize: 24,
          fontWeight: '700',
          italic: false,
          underline: false,
          color: activeTheme.primaryText,
          backgroundColor: 'transparent',
          align,
          listStyle: 'none',
          lineHeight: 1.2,
        });

        const statCards = s.computedStats?.kpiCards?.slice(0, 3) ?? [];
        if (statCards.length > 0) {
          const gap = 18;
          const cardW = Math.floor((864 - gap * (statCards.length - 1)) / statCards.length);
          statCards.forEach((card, cIdx) => {
            const x = 48 + cIdx * (cardW + gap);
            elements.push(
              {
                id: nextId('shp'),
                type: 'shape',
                shapeKind: 'rounded',
                x,
                y: 78,
                width: cardW,
                height: 108,
                rotation: 0,
                opacity: 1,
                zIndex: 2 + cIdx * 4,
                fill: activeTheme.surface,
                stroke: activeTheme.accent,
                strokeWidth: 1,
                cornerRadius: 8,
              },
              {
                id: nextId('txt'),
                type: 'text',
                x: x + 12,
                y: 86,
                width: cardW - 24,
                height: 36,
                rotation: 0,
                opacity: 1,
                zIndex: 3 + cIdx * 4,
                text: card.value,
                fontFamily: activeTheme.headingFont,
                fontSize: 23,
                fontWeight: '700',
                italic: false,
                underline: false,
                color: activeTheme.accent,
                backgroundColor: 'transparent',
                align,
                listStyle: 'none',
                lineHeight: 1.1,
              },
              {
                id: nextId('txt'),
                type: 'text',
                x: x + 12,
                y: 124,
                width: cardW - 24,
                height: 22,
                rotation: 0,
                opacity: 1,
                zIndex: 4 + cIdx * 4,
                text: card.label,
                fontFamily: activeTheme.headingFont,
                fontSize: 12,
                fontWeight: '600',
                italic: false,
                underline: false,
                color: activeTheme.primaryText,
                backgroundColor: 'transparent',
                align,
                listStyle: 'none',
                lineHeight: 1.2,
              },
              {
                id: nextId('txt'),
                type: 'text',
                x: x + 12,
                y: 148,
                width: cardW - 24,
                height: 30,
                rotation: 0,
                opacity: 1,
                zIndex: 5 + cIdx * 4,
                text: card.detail,
                fontFamily: activeTheme.bodyFont,
                fontSize: 10.5,
                fontWeight: '400',
                italic: false,
                underline: false,
                color: activeTheme.secondaryText,
                backgroundColor: 'transparent',
                align,
                listStyle: 'none',
                lineHeight: 1.25,
              }
            );
          });
        }

        const chartX = isRtl ? 444 : 48;
        const sideX = isRtl ? 48 : 538;
        if (s.chart) {
          elements.push(
            buildChartElement(
              s.chart,
              activeTheme,
              { x: chartX, y: 202, width: 468, height: 294, zIndex: 20 },
              s.title
            )
          );
        }

        const headers = s.computedStats?.summaryHeaders;
        const rows = s.computedStats?.summaryRows;
        if (headers && rows && rows.length > 0) {
          elements.push({
            id: nextId('tbl'),
            type: 'table',
            x: sideX,
            y: 202,
            width: 374,
            height: 158,
            rotation: 0,
            opacity: 1,
            zIndex: 21,
            rows: [headers, ...rows],
            headerRow: true,
            headerBg: activeTheme.accent,
            headerColor: '#FFFFFF',
            cellBg: activeTheme.surface,
            cellColor: activeTheme.primaryText,
            borderColor: activeTheme.secondaryText,
            fontSize: 11,
          });
        }

        const bullets = Array.isArray(s.bullets) ? s.bullets : [];
        if (bullets.length > 0) {
          elements.push({
            id: nextId('txt'),
            type: 'text',
            x: sideX,
            y: headers && rows?.length ? 372 : 202,
            width: 374,
            height: headers && rows?.length ? 124 : 294,
            rotation: 0,
            opacity: 1,
            zIndex: 22,
            text: bullets.slice(0, 3).join('\n'),
            fontFamily: activeTheme.bodyFont,
            fontSize: 12.5,
            fontWeight: '400',
            italic: false,
            underline: false,
            color: activeTheme.primaryText,
            backgroundColor: activeTheme.surface,
            align,
            listStyle: 'bullet',
            lineHeight: 1.45,
          });
        }
      } else if (layout === 'conclusion_visual') {
        const bullets = Array.isArray(s.bullets) ? s.bullets : [];
        const hasImg = Boolean(s.imageUrl);
        elements.push({
          id: nextId('txt'),
          type: 'text',
          x: 48,
          y: 30,
          width: 864,
          height: 46,
          rotation: 0,
          opacity: 1,
          zIndex: 1,
          text: s.title || (isRtl ? 'التوصيات والخطوات القادمة' : 'Strategic Recommendations'),
          fontFamily: activeTheme.headingFont,
          fontSize: 26,
          fontWeight: '700',
          italic: false,
          underline: false,
          color: activeTheme.primaryText,
          backgroundColor: 'transparent',
          align,
          listStyle: 'none',
          lineHeight: 1.2,
        });

        if (hasImg && s.imageUrl) {
          elements.push({
            id: nextId('img'),
            type: 'image',
            x: isRtl ? 578 : 48,
            y: 96,
            width: 334,
            height: sources.length > 0 ? 326 : 392,
            rotation: 0,
            opacity: 1,
            zIndex: 2,
            src: s.imageUrl,
            alt: s.title || 'Conclusion visual',
            objectFit: 'cover',
            borderRadius: 10,
          });
        }

        elements.push({
          id: nextId('txt'),
          type: 'text',
          x: hasImg ? (isRtl ? 48 : 406) : 48,
          y: 96,
          width: hasImg ? 506 : 864,
          height: sources.length > 0 ? 326 : 392,
          rotation: 0,
          opacity: 1,
          zIndex: 3,
          text: bullets.join('\n\n') || s.subtitle || '',
          fontFamily: activeTheme.bodyFont,
          fontSize: 15,
          fontWeight: '400',
          italic: false,
          underline: false,
          color: activeTheme.primaryText,
          backgroundColor: activeTheme.surface,
          align,
          listStyle: 'bullet',
          lineHeight: 1.6,
        });

        if (sources.length > 0) {
          elements.push({
            id: nextId('txt'),
            type: 'text',
            x: 48,
            y: 438,
            width: 864,
            height: 54,
            rotation: 0,
            opacity: 1,
            zIndex: 4,
            text: `${isRtl ? 'المصادر المرجعية:' : 'Grounded Sources:'} ${sources.map((src) => src.title).slice(0, 3).join(' · ')}`,
            fontFamily: activeTheme.bodyFont,
            fontSize: 11.5,
            fontWeight: '500',
            italic: false,
            underline: false,
            color: activeTheme.secondaryText,
            backgroundColor: activeTheme.surface,
            align,
            listStyle: 'none',
            lineHeight: 1.4,
          });
        }
      } else if ((layout === 'kpi_grid' || layout === 'bento_grid') && Array.isArray(s.kpis) && s.kpis.length > 0) {
        elements.push({
          id: nextId('txt'),
          type: 'text',
          x: 48,
          y: 34,
          width: 864,
          height: 48,
          rotation: 0,
          opacity: 1,
          zIndex: 1,
          text: s.title || 'Key Metrics',
          fontFamily: activeTheme.headingFont,
          fontSize: 27,
          fontWeight: '700',
          italic: false,
          underline: false,
          color: activeTheme.primaryText,
          backgroundColor: 'transparent',
          align,
          listStyle: 'none',
          lineHeight: 1.2,
        });

        const cards = s.kpis.slice(0, 3);
        const gap = 24;
        const cardW = Math.floor((864 - gap * (cards.length - 1)) / cards.length);
        cards.forEach((kpi, cIdx) => {
          const x = 48 + cIdx * (cardW + gap);
          elements.push(
            {
              id: nextId('shp'),
              type: 'shape',
              shapeKind: 'rounded',
              x,
              y: 102,
              width: cardW,
              height: 164,
              rotation: 0,
              opacity: 1,
              zIndex: 2 + cIdx * 4,
              fill: activeTheme.surface,
              stroke: activeTheme.accent,
              strokeWidth: 1,
              cornerRadius: 10,
              animation: { kind: 'fly_in_up', durationMs: 400, delayMs: cIdx * 90, order: cIdx + 1 },
            },
            {
              id: nextId('txt'),
              type: 'text',
              x: x + 16,
              y: 118,
              width: cardW - 32,
              height: 48,
              rotation: 0,
              opacity: 1,
              zIndex: 3 + cIdx * 4,
              text: kpi.value,
              fontFamily: activeTheme.headingFont,
              fontSize: 30,
              fontWeight: '700',
              italic: false,
              underline: false,
              color: activeTheme.accent,
              backgroundColor: 'transparent',
              align,
              listStyle: 'none',
              lineHeight: 1.1,
            },
            {
              id: nextId('txt'),
              type: 'text',
              x: x + 16,
              y: 174,
              width: cardW - 32,
              height: 28,
              rotation: 0,
              opacity: 1,
              zIndex: 4 + cIdx * 4,
              text: kpi.label,
              fontFamily: activeTheme.headingFont,
              fontSize: 14,
              fontWeight: '600',
              italic: false,
              underline: false,
              color: activeTheme.primaryText,
              backgroundColor: 'transparent',
              align,
              listStyle: 'none',
              lineHeight: 1.2,
            },
            {
              id: nextId('txt'),
              type: 'text',
              x: x + 16,
              y: 208,
              width: cardW - 32,
              height: 46,
              rotation: 0,
              opacity: 1,
              zIndex: 5 + cIdx * 4,
              text: kpi.detail || '',
              fontFamily: activeTheme.bodyFont,
              fontSize: 12,
              fontWeight: '400',
              italic: false,
              underline: false,
              color: activeTheme.secondaryText,
              backgroundColor: 'transparent',
              align,
              listStyle: 'none',
              lineHeight: 1.35,
            }
          );
        });

        const bullets = Array.isArray(s.bullets) ? s.bullets : [];
        if (bullets.length > 0) {
          elements.push({
            id: nextId('txt'),
            type: 'text',
            x: 48,
            y: 292,
            width: 864,
            height: 196,
            rotation: 0,
            opacity: 1,
            zIndex: 20,
            text: bullets.join('\n'),
            fontFamily: activeTheme.bodyFont,
            fontSize: 15,
            fontWeight: '400',
            italic: false,
            underline: false,
            color: activeTheme.primaryText,
            backgroundColor: activeTheme.surface,
            align,
            listStyle: 'bullet',
            lineHeight: 1.65,
          });
        }
      } else if (layout === 'comparison_table' && Array.isArray(s.tableHeaders) && s.tableHeaders.length > 0) {
        elements.push({
          id: nextId('txt'),
          type: 'text',
          x: 48,
          y: 34,
          width: 864,
          height: 48,
          rotation: 0,
          opacity: 1,
          zIndex: 1,
          text: s.title || 'Comparison Matrix',
          fontFamily: activeTheme.headingFont,
          fontSize: 27,
          fontWeight: '700',
          italic: false,
          underline: false,
          color: activeTheme.primaryText,
          backgroundColor: 'transparent',
          align,
          listStyle: 'none',
          lineHeight: 1.2,
        });

        const rows: string[][] = [s.tableHeaders, ...(Array.isArray(s.tableRows) ? s.tableRows : [])];
        const hasBullets = Array.isArray(s.bullets) && s.bullets.length > 0;
        elements.push({
          id: nextId('tbl'),
          type: 'table',
          x: 48,
          y: 98,
          width: 864,
          height: hasBullets ? 248 : 388,
          rotation: 0,
          opacity: 1,
          zIndex: 2,
          rows,
          headerRow: true,
          headerBg: activeTheme.accent,
          headerColor: '#FFFFFF',
          cellBg: activeTheme.surface,
          cellColor: activeTheme.primaryText,
          borderColor: activeTheme.secondaryText,
          fontSize: 13,
        });

        if (hasBullets && s.bullets) {
          elements.push({
            id: nextId('txt'),
            type: 'text',
            x: 48,
            y: 364,
            width: 864,
            height: 132,
            rotation: 0,
            opacity: 1,
            zIndex: 3,
            text: s.bullets.join('\n'),
            fontFamily: activeTheme.bodyFont,
            fontSize: 14.5,
            fontWeight: '400',
            italic: false,
            underline: false,
            color: activeTheme.primaryText,
            backgroundColor: activeTheme.surface,
            align,
            listStyle: 'bullet',
            lineHeight: 1.55,
          });
        }
      } else if (layout === 'roadmap' && Array.isArray(s.roadmapSteps) && s.roadmapSteps.length > 0) {
        elements.push({
          id: nextId('txt'),
          type: 'text',
          x: 48,
          y: 34,
          width: 864,
          height: 48,
          rotation: 0,
          opacity: 1,
          zIndex: 1,
          text: s.title || 'Execution Roadmap',
          fontFamily: activeTheme.headingFont,
          fontSize: 27,
          fontWeight: '700',
          italic: false,
          underline: false,
          color: activeTheme.primaryText,
          backgroundColor: 'transparent',
          align,
          listStyle: 'none',
          lineHeight: 1.2,
        });

        const rawSteps = s.roadmapSteps.slice(0, 4);
        const steps = isRtl ? [...rawSteps].reverse() : rawSteps;
        const count = steps.length;
        const arrowGap = 36;
        const boxW = Math.floor((864 - arrowGap * (count - 1)) / count);

        steps.forEach((step, sIdx) => {
          const x = 48 + sIdx * (boxW + arrowGap);
          elements.push(
            {
              id: nextId('shp'),
              type: 'shape',
              shapeKind: 'rounded',
              x,
              y: 108,
              width: boxW,
              height: 204,
              rotation: 0,
              opacity: 1,
              zIndex: 2 + sIdx * 4,
              fill: activeTheme.surface,
              stroke: activeTheme.accent,
              strokeWidth: 1.5,
              cornerRadius: 10,
              animation: { kind: 'fade', durationMs: 400, delayMs: sIdx * 90, order: sIdx + 1 },
            },
            {
              id: nextId('txt'),
              type: 'text',
              x: x + 14,
              y: 122,
              width: boxW - 28,
              height: 28,
              rotation: 0,
              opacity: 1,
              zIndex: 3 + sIdx * 4,
              text: step.phase,
              fontFamily: activeTheme.headingFont,
              fontSize: 13,
              fontWeight: '700',
              italic: false,
              underline: false,
              color: activeTheme.accent,
              backgroundColor: 'transparent',
              align,
              listStyle: 'none',
              lineHeight: 1.2,
            },
            {
              id: nextId('txt'),
              type: 'text',
              x: x + 14,
              y: 156,
              width: boxW - 28,
              height: 46,
              rotation: 0,
              opacity: 1,
              zIndex: 4 + sIdx * 4,
              text: step.title,
              fontFamily: activeTheme.headingFont,
              fontSize: 15.5,
              fontWeight: '700',
              italic: false,
              underline: false,
              color: activeTheme.primaryText,
              backgroundColor: 'transparent',
              align,
              listStyle: 'none',
              lineHeight: 1.25,
            },
            {
              id: nextId('txt'),
              type: 'text',
              x: x + 14,
              y: 208,
              width: boxW - 28,
              height: 92,
              rotation: 0,
              opacity: 1,
              zIndex: 5 + sIdx * 4,
              text: step.detail || '',
              fontFamily: activeTheme.bodyFont,
              fontSize: 12,
              fontWeight: '400',
              italic: false,
              underline: false,
              color: activeTheme.secondaryText,
              backgroundColor: 'transparent',
              align,
              listStyle: 'none',
              lineHeight: 1.4,
            }
          );

          if (sIdx < count - 1) {
            elements.push({
              id: nextId('shp'),
              type: 'shape',
              shapeKind: 'arrow_right',
              x: x + boxW + 6,
              y: 196,
              width: 24,
              height: 22,
              rotation: isRtl ? 180 : 0,
              opacity: 1,
              zIndex: 30 + sIdx,
              fill: activeTheme.accent,
              stroke: 'transparent',
              strokeWidth: 0,
              cornerRadius: 0,
            });
          }
        });

        const bullets = Array.isArray(s.bullets) ? s.bullets : [];
        if (bullets.length > 0) {
          elements.push({
            id: nextId('txt'),
            type: 'text',
            x: 48,
            y: 332,
            width: 864,
            height: 158,
            rotation: 0,
            opacity: 1,
            zIndex: 40,
            text: bullets.join('\n'),
            fontFamily: activeTheme.bodyFont,
            fontSize: 14.5,
            fontWeight: '400',
            italic: false,
            underline: false,
            color: activeTheme.primaryText,
            backgroundColor: activeTheme.surface,
            align,
            listStyle: 'bullet',
            lineHeight: 1.6,
          });
        }
      } else if (layout === 'equation_insight' && s.equation) {
        elements.push(
          {
            id: nextId('txt'),
            type: 'text',
            x: 48,
            y: 34,
            width: 864,
            height: 48,
            rotation: 0,
            opacity: 1,
            zIndex: 1,
            text: s.title || 'Analytical Model',
            fontFamily: activeTheme.headingFont,
            fontSize: 27,
            fontWeight: '700',
            italic: false,
            underline: false,
            color: activeTheme.primaryText,
            backgroundColor: 'transparent',
            align,
            listStyle: 'none',
            lineHeight: 1.2,
          },
          {
            id: nextId('eq'),
            type: 'equation',
            x: 48,
            y: 106,
            width: 864,
            height: 86,
            rotation: 0,
            opacity: 1,
            zIndex: 2,
            latex: s.equation,
            fontSize: 22,
            color: activeTheme.accent,
            backgroundColor: activeTheme.surface,
          }
        );

        const bullets = Array.isArray(s.bullets) ? s.bullets : [];
        if (bullets.length > 0) {
          elements.push({
            id: nextId('txt'),
            type: 'text',
            x: 48,
            y: 218,
            width: 864,
            height: 266,
            rotation: 0,
            opacity: 1,
            zIndex: 3,
            text: bullets.join('\n'),
            fontFamily: activeTheme.bodyFont,
            fontSize: 16,
            fontWeight: '400',
            italic: false,
            underline: false,
            color: activeTheme.primaryText,
            backgroundColor: activeTheme.surface,
            align,
            listStyle: 'bullet',
            lineHeight: 1.7,
          });
        }
      } else {
        return buildSimpleSlides([s], activeTheme, isRtl)[0];
      }

      return {
        id: nextId('slide'),
        title: s.title || `Slide ${idx + 1}`,
        backgroundColor: activeTheme.background,
        transition: { kind: idx === 0 ? 'fade' : 'push', durationMs: 420 },
        notes: s.speakerNotes || '',
        elements,
      };
    });
  };

  const handleAgentRun = async () => {
    if (!brief.trim()) return;
    setError(null);
    setOutputText(null);
    setLoading(true);
    setAgentProgress(
      slideCount > 8
        ? `Planning ${slideCount}-slide executive blueprint...`
        : 'Researching & computing stats...'
    );
    try {
      let data: AgentDeckResponse;

      if (slideCount <= 8) {
        data = await fetchJson<AgentDeckResponse>('/api/ai/agent-deck', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            brief,
            tone,
            domain,
            language,
            depth,
            visualStyle,
            includeWebResearch,
            slideCount,
            currentTitle,
          }),
        });
      } else {
        type AgentPlanItem = {
          slideNumber: number;
          chapter: string;
          title: string;
          layout: string;
          focus: string;
        };
        const plan = await fetchJson<{
          deckTitle?: string;
          themeId?: string;
          isRtl?: boolean;
          agentSummary?: string;
          researchDossier?: string;
          sources?: AgentSource[];
          outline: AgentPlanItem[];
          modelUsed?: string;
        }>('/api/ai/agent-plan', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            brief,
            tone,
            domain,
            language,
            depth,
            includeWebResearch,
            slideCount,
            currentTitle,
          }),
        });

        const outline = Array.isArray(plan.outline) ? plan.outline : [];
        const chunks: AgentPlanItem[][] = [];
        for (let i = 0; i < outline.length; i += 7) {
          chunks.push(outline.slice(i, i + 7));
        }

        const chunkResults = new Array<AgentSlideSpec[]>(chunks.length);
        let nextIdx = 0;
        let completedSlides = 0;
        let lastModel = plan.modelUsed || '';
        setAgentProgress(`Generating slides (0/${outline.length})...`);

        const worker = async () => {
          while (nextIdx < chunks.length) {
            const idx = nextIdx++;
            const slice = chunks[idx];
            const batchResp = await fetchJson<{ slides?: AgentSlideSpec[]; modelUsed?: string }>(
              '/api/ai/agent-batch',
              {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  deckTitle: plan.deckTitle || brief.slice(0, 48),
                  brief,
                  domain,
                  language,
                  visualStyle,
                  isRtl: Boolean(plan.isRtl),
                  researchDossier: plan.researchDossier || '',
                  outlineSlice: slice,
                }),
              }
            );
            if (batchResp.modelUsed) lastModel = batchResp.modelUsed;
            const got = batchResp.slides || [];
            chunkResults[idx] = got;
            completedSlides += got.length || slice.length;
            setAgentProgress(
              `Generating slides (${Math.min(completedSlides, outline.length)}/${outline.length})...`
            );
          }
        };

        await Promise.all(Array.from({ length: Math.min(2, chunks.length) }, () => worker()));
        const mergedSlides = chunkResults.flat().slice(0, slideCount);
        data = {
          deckTitle: plan.deckTitle || brief.slice(0, 48),
          themeId: plan.themeId,
          isRtl: Boolean(plan.isRtl),
          agentSummary: plan.agentSummary || `Generated ${mergedSlides.length} statistical slides.`,
          sources: plan.sources || [],
          slides: mergedSlides,
          modelUsed: lastModel ? `${lastModel} (${mergedSlides.length}-Slide Engine)` : undefined,
        };
      }

      const matchedTheme = THEMES.find((t) => t.id === data.themeId) ?? theme;
      const slides = buildAgentDeckSlides(data, matchedTheme);
      if (slides.length === 0) throw new Error('Agent returned no slides');

      if (applyMode === 'replace') {
        onReplaceDeck(slides, data.deckTitle || brief.slice(0, 48), matchedTheme);
      } else {
        onInsertSlides(slides, data.deckTitle);
      }

      setAgentHistory((prev) => [
        {
          id: nextId('run'),
          brief,
          deckTitle: data.deckTitle || 'AI Generated Deck',
          themeName: matchedTheme.name,
          summary: data.agentSummary || `Built ${slides.length} slides.`,
          slideOutline: (data.slides || []).map((sl) => ({
            title: sl.title,
            layout: sl.layout || 'slide',
          })),
          sources: Array.isArray(data.sources) ? data.sources : [],
          mode: applyMode,
          modelUsed: data.modelUsed,
        },
        ...prev.slice(0, 4),
      ]);
      setOutputText(data.agentSummary || `Generated ${slides.length} slides.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Request failed');
    } finally {
      setLoading(false);
      setAgentProgress(null);
    }
  };

  const handleSummarizeDoc = async () => {
    setError(null);
    setOutputText(null);
    setLoading(true);
    setAgentProgress(`Summarizing into ${docSlideCount} slides...`);
    try {
      let rawSlides: AgentSlideSpec[] = [];
      if (docSlideCount <= 8) {
        const data = await fetchJson<{ slides?: AgentSlideSpec[] }>('/api/ai/summarize-document', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: docText, maxSlides: docSlideCount }),
        });
        rawSlides = data.slides || [];
      } else {
        const chunks: { start: number; end: number }[] = [];
        for (let s = 1; s <= docSlideCount; s += 7) {
          chunks.push({ start: s, end: Math.min(docSlideCount, s + 6) });
        }
        const chunkResults = new Array<AgentSlideSpec[]>(chunks.length);
        let nextIdx = 0;
        let done = 0;

        const worker = async () => {
          while (nextIdx < chunks.length) {
            const idx = nextIdx++;
            const { start, end } = chunks[idx];
            const part = await fetchJson<{ slides?: AgentSlideSpec[] }>('/api/ai/summarize-document', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                text: docText,
                maxSlides: end - start + 1,
                startSlide: start,
                endSlide: end,
                totalSlides: docSlideCount,
              }),
            });
            const got = part.slides || [];
            chunkResults[idx] = got;
            done += got.length || end - start + 1;
            setAgentProgress(`Summarizing slides (${Math.min(done, docSlideCount)}/${docSlideCount})...`);
          }
        };

        await Promise.all(Array.from({ length: Math.min(2, chunks.length) }, () => worker()));
        rawSlides = chunkResults.flat().slice(0, docSlideCount);
      }

      const isRtl = /[\u0600-\u06FF]/.test(docText);
      const slides = buildSimpleSlides(rawSlides, theme, isRtl);
      if (slides.length > 0) {
        onInsertSlides(slides);
        setOutputText(`Added ${slides.length} summary slides to your deck.`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Request failed');
    } finally {
      setLoading(false);
      setAgentProgress(null);
    }
  };

  const handleTransformSlide = async (mode: 'improve' | 'notes' | 'translate' | 'layout' | 'outline') => {
    setLastRefineMode(mode);
    setError(null);
    setOutputText(null);
    setLoading(true);
    const slideText = activeSlide.elements
      .filter((e) => e.type === 'text')
      .map((e) => (e.type === 'text' ? e.text : ''))
      .join('\n\n');
    try {
      const data = await fetchJson<{ resultText?: string; suggestions?: string[] }>(
        '/api/ai/transform-slide',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ mode, slideText, targetLanguage: targetLang }),
        }
      );
      if (mode === 'notes' && data.resultText) {
        onUpdateSlideNotes(data.resultText);
      } else if ((mode === 'improve' || mode === 'translate') && data.resultText) {
        onApplyImprovedText(data.resultText);
      }
      setOutputText(
        data.suggestions?.length
          ? `${data.resultText}\n\n• ${data.suggestions.join('\n• ')}`
          : data.resultText || null
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Request failed');
    } finally {
      setLoading(false);
    }
  };

  const handleChartFromText = async () => {
    setError(null);
    setOutputText(null);
    setLoading(true);
    try {
      const data = await fetchJson<
        NonNullable<AgentSlideSpec['chart']> & {
          computedStats?: ComputedStatsPayload;
        }
      >('/api/ai/chart-from-text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: chartPrompt }),
      });
      const chart = buildChartElement(
        data,
        theme,
        {
          x: 160,
          y: 110,
          width: 540,
          height: 340,
          zIndex: activeSlide.elements.length + 1,
        },
        'Generated Chart'
      );
      onInsertChart(chart);

      const statSummary = Array.isArray(data.computedStats?.kpiCards)
        ? data.computedStats.kpiCards.map((k: { label: string; value: string }) => `${k.label}: ${k.value}`).join('\n')
        : '';
      setOutputText(
        statSummary
          ? `Inserted "${chart.title}".\n\nComputed Statistics:\n${statSummary}`
          : `Inserted "${chart.title}" onto current slide.`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Request failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{ width }}
      className="shrink-0 bg-white dark:bg-slate-900 flex flex-col h-full"
    >
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-[13px] font-medium text-[#1f1f1f] dark:text-slate-100 whitespace-nowrap truncate">
          <AlphaSlidesLogo size={20} />
          Alpha Slides AI
        </div>
        <div className="flex items-center gap-1 shrink-0">
          {onToggleExpand && (
            <button
              onClick={onToggleExpand}
              className="w-8 h-8 inline-flex items-center justify-center rounded-full text-[#737373] hover:text-black hover:bg-[#f2f0f0] dark:hover:bg-slate-800 dark:hover:text-slate-100 transition-colors"
              title={isExpanded ? 'Shrink AI Panel' : 'Expand AI Panel'}
            >
              {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
          )}
          <button
            onClick={onClose}
            className="w-8 h-8 inline-flex items-center justify-center rounded-full text-[#737373] hover:text-black hover:bg-[#f2f0f0] dark:hover:bg-slate-800 dark:hover:text-slate-100 transition-colors"
            aria-label="Hide AI Agent"
            title="Hide AI Panel"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-1 px-3 pb-2.5 text-[12px]">
        {(
          [
            ['agent', 'Agent'],
            ['summarize', 'Docs'],
            ['refine', 'Refine'],
            ['chart', 'Chart'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`h-8 rounded-full font-medium transition-colors whitespace-nowrap ${
              tab === id
                ? 'bg-[#9dd2ff] text-black dark:bg-sky-400 dark:text-slate-950'
                : 'bg-[#f2f0f0] dark:bg-slate-800 text-[#444746] dark:text-slate-300 hover:bg-[#e7e4e4] dark:hover:bg-slate-700'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-5 space-y-4 text-xs bg-[#faf9f9] dark:bg-slate-950/60 pt-3">
        {tab === 'agent' && (
          <div className="space-y-3.5">
            <div className="space-y-2">
              <div className="font-medium text-[#1f1f1f] dark:text-slate-300 flex items-center justify-between">
                <span>Quick Briefs</span>
                <span className="text-[11px] text-[#737373]">Research · Stats · Visuals</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {QUICK_BRIEFS.map((q) => (
                  <button
                    key={q.label}
                    type="button"
                    onClick={() => {
                      setBrief(q.brief);
                      setTone(q.tone);
                      setDomain(q.domain);
                      setLanguage(q.language);
                    }}
                    className="px-3 h-8 rounded-full bg-white dark:bg-slate-800 elevation-card hover:bg-[#f2f0f0] dark:hover:bg-slate-700 text-[11px] font-medium text-[#1f1f1f] dark:text-slate-200 truncate text-left transition-colors"
                    title={q.brief}
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="block space-y-1.5">
              <span className="font-medium text-[#1f1f1f] dark:text-slate-300">
                Presentation Brief (Arabic, English, or French)
              </span>
              <textarea
                rows={4}
                dir="auto"
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="مثال: عرض تحليلي إحصائي عن أداء الاقتصاد الرقمي مع مقارنة إقليمية وصور..."
                className="w-full p-3.5 rounded-[24px] bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-100 elevation-pill outline-none leading-relaxed resize-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="font-medium text-[#444746] dark:text-slate-300">Domain Specialization</span>
              <select
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="w-full px-3.5 h-9 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-100 elevation-card outline-none"
              >
                <option value="Auto">Auto-Detect Domain</option>
                <option value="Statistical & Data Science">Statistical &amp; Data Science</option>
                <option value="Business & Strategy">Business &amp; Strategy</option>
                <option value="Financial & Economics">Financial &amp; Economics</option>
                <option value="AI & Engineering">AI &amp; Systems Engineering</option>
                <option value="Academic & Scientific">Academic &amp; Scientific</option>
                <option value="Healthcare & Biotech">Healthcare &amp; Biotech</option>
              </select>
            </label>

            <div className="grid grid-cols-2 gap-2">
              <label className="block space-y-1">
                <span className="font-medium text-[#444746] dark:text-slate-300">Tone</span>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  className="w-full px-3 h-9 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-100 elevation-card outline-none"
                >
                  <option value="Executive">Executive</option>
                  <option value="Startup Pitch">Startup Pitch</option>
                  <option value="Academic">Academic</option>
                  <option value="Technical">Technical</option>
                </select>
              </label>

              <label className="block space-y-1">
                <span className="font-medium text-[#444746] dark:text-slate-300">Language</span>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full px-3 h-9 rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-100 elevation-card outline-none"
                >
                  <option value="Auto">Auto-Detect</option>
                  <option value="Arabic">Arabic (RTL)</option>
                  <option value="English">English</option>
                  <option value="French">French</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setDepth('deep')}
                className={`h-8 px-3 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors ${
                  depth === 'deep'
                    ? 'bg-[#f2f0f0] text-black dark:bg-sky-500/20 dark:text-sky-300'
                    : 'bg-white dark:bg-slate-800 text-[#444746] dark:text-slate-300 elevation-card'
                }`}
              >
                Deep Research + Stats
              </button>
              <button
                type="button"
                onClick={() => setDepth('executive')}
                className={`h-8 px-3 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors ${
                  depth === 'executive'
                    ? 'bg-[#f2f0f0] text-black dark:bg-sky-500/20 dark:text-sky-300'
                    : 'bg-white dark:bg-slate-800 text-[#444746] dark:text-slate-300 elevation-card'
                }`}
              >
                Concise Brief
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setVisualStyle('canva_bento')}
                className={`h-8 px-3 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors ${
                  visualStyle === 'canva_bento'
                    ? 'bg-[#9dd2ff] text-black dark:bg-sky-400 dark:text-slate-950'
                    : 'bg-white dark:bg-slate-800 text-[#444746] dark:text-slate-300 elevation-card'
                }`}
              >
                Canva Bento Visuals
              </button>
              <button
                type="button"
                onClick={() => setVisualStyle('executive')}
                className={`h-8 px-3 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors ${
                  visualStyle === 'executive'
                    ? 'bg-[#9dd2ff] text-black dark:bg-sky-400 dark:text-slate-950'
                    : 'bg-white dark:bg-slate-800 text-[#444746] dark:text-slate-300 elevation-card'
                }`}
              >
                Classic Executive
              </button>
            </div>

            <label className="flex items-center gap-2 text-[11px] text-[#444746] dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={includeWebResearch}
                onChange={(e) => setIncludeWebResearch(e.target.checked)}
                className="accent-[#0b57d0]"
              />
              Enable Grounded Web Research &amp; Citations
            </label>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between font-medium text-[#1f1f1f] dark:text-slate-300 tabular-nums">
                <span>Slide Count (up to 35)</span>
                <span className="px-2 py-0.5 rounded-full bg-[#f2f0f0] dark:bg-slate-800 text-[11px]">
                  {slideCount} slides
                </span>
              </div>
              <input
                type="range"
                min={4}
                max={35}
                value={slideCount}
                onChange={(e) => setSlideCount(Number(e.target.value))}
                className="w-full accent-[#0b57d0]"
              />
              <div className="flex items-center justify-between gap-1">
                {[5, 10, 15, 25, 35].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setSlideCount(n)}
                    className={`flex-1 h-6 rounded-full text-[10px] font-medium tabular-nums transition-colors ${
                      slideCount === n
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
                onClick={() => setApplyMode('replace')}
                className={`h-8 px-3 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors ${
                  applyMode === 'replace'
                    ? 'bg-[#f2f0f0] text-black dark:bg-sky-500/20 dark:text-sky-300'
                    : 'bg-white dark:bg-slate-800 text-[#444746] dark:text-slate-300 elevation-card'
                }`}
              >
                Replace Deck
              </button>
              <button
                type="button"
                onClick={() => setApplyMode('append')}
                className={`h-8 px-3 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors ${
                  applyMode === 'append'
                    ? 'bg-[#f2f0f0] text-black dark:bg-sky-500/20 dark:text-sky-300'
                    : 'bg-white dark:bg-slate-800 text-[#444746] dark:text-slate-300 elevation-card'
                }`}
              >
                Append Slides
              </button>
            </div>

            <button
              disabled={loading || !brief.trim()}
              onClick={handleAgentRun}
              className="w-full inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black dark:bg-sky-400 dark:text-slate-950 font-medium disabled:opacity-45 transition-colors"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin shrink-0" /> : <Sparkles className="w-4 h-4 shrink-0" />}
              <span className="truncate">
                {loading ? agentProgress || 'Researching & Computing Stats...' : 'Build Rich Statistical Diapo'}
              </span>
            </button>

            {agentHistory.length > 0 && (
              <div className="pt-3 space-y-2.5">
                <div className="text-[11px] font-medium text-[#737373] dark:text-slate-400">
                  Recent Generations
                </div>
                {agentHistory.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-[24px] bg-white dark:bg-slate-900 elevation-card space-y-1.5"
                  >
                    <div className="font-medium text-[#1f1f1f] dark:text-slate-100 truncate">
                      {item.deckTitle}
                    </div>
                    <div className="text-[11px] text-[#737373] dark:text-slate-400">
                      {item.themeName} · {item.slideOutline.length} slides ·{' '}
                      {item.mode === 'replace' ? 'Replaced' : 'Appended'}
                      {item.modelUsed ? ` · ${item.modelUsed}` : ''}
                    </div>
                    <p className="text-[11px] text-[#444746] dark:text-slate-300 leading-relaxed">
                      {item.summary}
                    </p>
                    <ol className="text-[11px] text-[#444746] dark:text-slate-400 space-y-0.5 pl-4 list-decimal">
                      {item.slideOutline.map((sl, idx) => (
                        <li key={idx} className="truncate">
                          {sl.title}
                        </li>
                      ))}
                    </ol>
                    {item.sources.length > 0 && (
                      <div className="pt-1.5 space-y-1">
                        <div className="text-[10px] font-medium text-[#737373]">Sources:</div>
                        {item.sources.map((src, sIdx) => (
                          <a
                            key={sIdx}
                            href={src.uri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-[11px] text-[#0b57d0] dark:text-sky-400 hover:underline truncate"
                          >
                            <ExternalLink className="w-3 h-3 shrink-0" />
                            <span className="truncate">{src.title}</span>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'summarize' && (
          <div className="space-y-3">
            <label className="block space-y-1.5">
              <span className="font-medium text-[#1f1f1f] dark:text-slate-300">Source Document / Notes</span>
              <textarea
                rows={6}
                dir="auto"
                value={docText}
                onChange={(e) => setDocText(e.target.value)}
                placeholder="Paste research abstract, quarterly memo, or article text..."
                className="w-full p-3.5 rounded-[24px] bg-white dark:bg-slate-800 elevation-pill outline-none resize-none"
              />
            </label>
            <label className="block space-y-1">
              <div className="flex items-center justify-between font-medium text-[#1f1f1f] dark:text-slate-300 tabular-nums">
                <span>Target Slides</span>
                <span>{docSlideCount} slides</span>
              </div>
              <input
                type="range"
                min={2}
                max={35}
                value={docSlideCount}
                onChange={(e) => setDocSlideCount(Number(e.target.value))}
                className="w-full accent-[#0b57d0]"
              />
            </label>
            <button
              disabled={loading || !docText.trim()}
              onClick={handleSummarizeDoc}
              className="w-full inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black dark:bg-sky-400 dark:text-slate-950 font-medium disabled:opacity-45 transition-colors"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin shrink-0" /> : <FileText className="w-4 h-4 shrink-0" />}
              <span className="truncate">
                {loading ? agentProgress || `Summarizing into ${docSlideCount} Slides...` : `Summarize into ${docSlideCount} Slides`}
              </span>
            </button>
          </div>
        )}

        {tab === 'refine' && (
          <div className="space-y-2.5">
            <p className="text-[#737373] dark:text-slate-400">
              Actions apply to the active slide ({activeSlide.title}).
            </p>
            <button
              disabled={loading}
              onClick={() => handleTransformSlide('improve')}
              className="w-full h-10 px-4 rounded-full bg-white dark:bg-slate-800 elevation-card hover:bg-[#f2f0f0] dark:hover:bg-slate-700 font-medium text-left flex items-center gap-2 transition-colors"
            >
              <Wand2 className="w-3.5 h-3.5 text-[#0b57d0] dark:text-sky-400 shrink-0" />
              Improve Grammar &amp; Executive Clarity
            </button>
            <button
              disabled={loading}
              onClick={() => handleTransformSlide('notes')}
              className="w-full h-10 px-4 rounded-full bg-white dark:bg-slate-800 elevation-card hover:bg-[#f2f0f0] dark:hover:bg-slate-700 font-medium text-left transition-colors"
            >
              Generate Speaker Notes
            </button>
            <button
              disabled={loading}
              onClick={() => handleTransformSlide('layout')}
              className="w-full h-10 px-4 rounded-full bg-white dark:bg-slate-800 elevation-card hover:bg-[#f2f0f0] dark:hover:bg-slate-700 font-medium text-left transition-colors"
            >
              Suggest Slide Layout Improvements
            </button>
            <button
              disabled={loading}
              onClick={() => handleTransformSlide('outline')}
              className="w-full h-10 px-4 rounded-full bg-white dark:bg-slate-800 elevation-card hover:bg-[#f2f0f0] dark:hover:bg-slate-700 font-medium text-left transition-colors"
            >
              Generate 6-Part Outline
            </button>

            <div className="pt-2 flex gap-2">
              <input
                type="text"
                value={targetLang}
                onChange={(e) => setTargetLang(e.target.value)}
                className="flex-1 px-3.5 h-9 rounded-full bg-white dark:bg-slate-800 elevation-card outline-none"
              />
              <button
                disabled={loading}
                onClick={() => handleTransformSlide('translate')}
                className="inline-flex items-center gap-1 px-4 h-9 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black dark:bg-sky-400 dark:text-slate-950 font-medium transition-colors"
              >
                <Languages className="w-3.5 h-3.5" /> Translate
              </button>
            </div>
          </div>
        )}

        {tab === 'chart' && (
          <div className="space-y-3">
            <label className="block space-y-1.5">
              <span className="font-medium text-[#1f1f1f] dark:text-slate-300">Describe Data or Paste Numbers</span>
              <textarea
                rows={5}
                dir="auto"
                value={chartPrompt}
                onChange={(e) => setChartPrompt(e.target.value)}
                placeholder="e.g. Monthly cloud throughput in GB/s from Jan to Jun: 120, 145, 168, 190, 215, 248"
                className="w-full p-3.5 rounded-[24px] bg-white dark:bg-slate-800 elevation-pill outline-none resize-none"
              />
            </label>
            <button
              disabled={loading || !chartPrompt.trim()}
              onClick={handleChartFromText}
              className="w-full inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black dark:bg-sky-400 dark:text-slate-950 font-medium disabled:opacity-45 transition-colors"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <BarChart3 className="w-4 h-4" />}
              Create Statistical Chart
            </button>
          </div>
        )}

        {error && (
          <div className="p-3.5 rounded-[20px] bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 space-y-2">
            <p dir="auto" className="leading-relaxed">
              {error}
            </p>
            <button
              type="button"
              disabled={loading}
              onClick={() => {
                if (tab === 'agent') void handleAgentRun();
                else if (tab === 'summarize') void handleSummarizeDoc();
                else if (tab === 'chart') void handleChartFromText();
                else void handleTransformSlide(lastRefineMode);
              }}
              className="inline-flex items-center gap-1.5 px-3 h-8 rounded-full bg-rose-600 text-white text-[11px] font-medium hover:bg-rose-700 disabled:opacity-50"
            >
              <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
              إعادة المحاولة · Retry
            </button>
          </div>
        )}

        {outputText && tab !== 'agent' && (
          <div className="p-3.5 rounded-[20px] bg-white dark:bg-slate-800 elevation-card text-[#1f1f1f] dark:text-slate-200 whitespace-pre-wrap leading-relaxed">
            {outputText}
          </div>
        )}
      </div>
    </div>
  );
};
