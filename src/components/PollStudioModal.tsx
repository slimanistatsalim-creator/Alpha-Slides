import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  BarChart3,
  Check,
  Percent,
  Plus,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Trash2,
  TrendingUp,
  X,
} from 'lucide-react';
import { renderSlideToSvg } from '../core/exportEngine';
import {
  buildPollFromConfig,
  createPollConfig,
  POLL_CURVE_PRESETS,
  POLL_PALETTES,
  POLL_TEMPLATES,
  PollCategory,
  PollConfig,
  PollCurvePresetId,
  PollOptionPoint,
  PollViewMode,
} from '../core/pollEngine';
import { Presentation, Slide, SlideElement } from '../core/types';

interface PollStudioModalProps {
  presentation: Presentation;
  activeSlide: Slide;
  onInsertElements: (elements: SlideElement[], summary: string) => void;
  onInsertAsNewSlide: (title: string, elements: SlideElement[]) => void;
  onClose: () => void;
}

const CATEGORIES: PollCategory[] = [
  'All',
  'Curves & Trends',
  'Live Polls',
  'Q&A & Engagement',
  'Feedback & NPS',
  'Arabic RTL',
];

const VIEW_MODES: { id: PollViewMode; label: string }[] = [
  { id: 'area_curve', label: 'Area Curve' },
  { id: 'line_curve', label: 'Multi-Curve' },
  { id: 'bell_curve', label: 'Bell Curve' },
  { id: 'horizontal_bars', label: 'Voting Bars' },
  { id: 'vertical_bars', label: 'Column Bars' },
  { id: 'pie_share', label: 'Pie Share' },
  { id: 'qa_board', label: 'Live Q&A' },
];

export const PollStudioModal: React.FC<PollStudioModalProps> = ({
  presentation,
  activeSlide,
  onInsertElements,
  onInsertAsNewSlide,
  onClose,
}) => {
  const [config, setConfig] = useState<PollConfig>(() =>
    createPollConfig('audience_pulse_curve')
  );
  const [leftTab, setLeftTab] = useState<'templates' | 'properties'>('templates');
  const [category, setCategory] = useState<PollCategory>('All');
  const [query, setQuery] = useState('');

  const filteredTemplates = useMemo(() => {
    const q = query.trim().toLowerCase();
    return POLL_TEMPLATES.filter((tpl) => {
      if (category !== 'All' && tpl.category !== category) return false;
      if (!q) return true;
      return (
        tpl.name.toLowerCase().includes(q) ||
        tpl.nameAr.toLowerCase().includes(q) ||
        tpl.description.toLowerCase().includes(q) ||
        tpl.descriptionAr.toLowerCase().includes(q) ||
        tpl.category.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const activeTemplate = useMemo(
    () => POLL_TEMPLATES.find((t) => t.id === config.templateId) ?? POLL_TEMPLATES[0],
    [config.templateId]
  );

  const applyTemplate = (templateId: string) => {
    setConfig(createPollConfig(templateId));
  };

  const updateConfig = <K extends keyof PollConfig>(key: K, value: PollConfig[K]) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const applyCurvePreset = (presetId: PollCurvePresetId) => {
    const preset = POLL_CURVE_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setConfig((prev) => ({
      ...prev,
      viewMode:
        presetId === 'bell'
          ? 'bell_curve'
          : prev.viewMode === 'horizontal_bars' ||
            prev.viewMode === 'vertical_bars' ||
            prev.viewMode === 'pie_share' ||
            prev.viewMode === 'qa_board'
          ? 'area_curve'
          : prev.viewMode,
      smoothCurve: true,
      options: preset.labels.map((lbl, i) => ({
        id: `cp_${presetId}_${i}`,
        label: lbl,
        value: preset.values[i] ?? 50,
        compareValue: preset.compareValues[i] ?? 35,
        tertiaryValue: Math.round(((preset.values[i] ?? 50) + (preset.compareValues[i] ?? 35)) / 2),
      })),
    }));
  };

  const handleOptionUpdate = (id: string, patch: Partial<PollOptionPoint>) => {
    setConfig((prev) => ({
      ...prev,
      options: prev.options.map((opt) => (opt.id === id ? { ...opt, ...patch } : opt)),
    }));
  };

  const handleAddOption = () => {
    const idx = config.options.length + 1;
    const isQa = config.viewMode === 'qa_board';
    const nextOpt: PollOptionPoint = {
      id: `opt_${Date.now()}_${idx}`,
      label: isQa
        ? config.isRtl
          ? `سؤال جديد من الجمهور رقم ${idx}`
          : `New audience question #${idx}`
        : config.viewMode.includes('curve')
        ? `P${idx}`
        : config.isRtl
        ? `خيار ${idx}`
        : `Option ${idx}`,
      author: isQa ? (config.isRtl ? 'مشارك' : 'Attendee') : undefined,
      badgeText: isQa ? 'QUEUED' : undefined,
      value: 45,
      compareValue: 30,
      tertiaryValue: 38,
    };
    setConfig((prev) => ({ ...prev, options: [...prev.options, nextOpt] }));
  };

  const handleMoveOption = (index: number, delta: -1 | 1) => {
    setConfig((prev) => {
      const target = index + delta;
      if (target < 0 || target >= prev.options.length) return prev;
      const next = [...prev.options];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return { ...prev, options: next };
    });
  };

  const handleDeleteOption = (id: string) => {
    setConfig((prev) => ({
      ...prev,
      options: prev.options.filter((o) => o.id !== id),
    }));
  };

  const handleNormalizeTo100 = () => {
    setConfig((prev) => {
      const sum = prev.options.reduce((a, o) => a + Math.max(1, o.value), 0) || 1;
      const raw = prev.options.map((o) => (Math.max(1, o.value) / sum) * 100);
      const floored = raw.map((v) => Math.floor(v));
      let rem = 100 - floored.reduce((a, b) => a + b, 0);
      const order = raw
        .map((v, i) => ({ i, frac: v - Math.floor(v) }))
        .sort((a, b) => b.frac - a.frac);
      for (let k = 0; k < order.length && rem > 0; k++, rem--) {
        floored[order[k].i] += 1;
      }
      return {
        ...prev,
        valueUnit: '%',
        options: prev.options.map((o, i) => ({ ...o, value: floored[i] ?? o.value })),
      };
    });
  };

  const previewElements = useMemo(() => {
    let counter = 0;
    return buildPollFromConfig(
      config,
      presentation.theme,
      presentation.dimensions,
      10,
      (prefix) => `prev_${prefix}_${counter++}`
    );
  }, [config, presentation.theme, presentation.dimensions]);

  const previewSvg = useMemo(() => {
    const fakeSlide: Slide = {
      ...activeSlide,
      backgroundColor: '#FFFFFF',
      backgroundGradient: undefined,
      backgroundImageUrl: undefined,
      elements: previewElements,
      inkStrokes: [],
    };
    return renderSlideToSvg(fakeSlide, presentation);
  }, [activeSlide, previewElements, presentation]);

  const handleInsertOnSlide = () => {
    const maxZ = activeSlide.elements.reduce((acc, el) => Math.max(acc, el.zIndex), 10);
    const created = buildPollFromConfig(
      config,
      presentation.theme,
      presentation.dimensions,
      maxZ + 1
    );
    onInsertElements(
      created,
      `Inserted "${activeTemplate.name}" (${created.length} editable elements).`
    );
    onClose();
  };

  const handleInsertNewSlide = () => {
    const created = buildPollFromConfig(
      config,
      presentation.theme,
      presentation.dimensions,
      10
    );
    onInsertAsNewSlide(config.question || activeTemplate.name, created);
    onClose();
  };

  const isCurveMode =
    config.viewMode === 'area_curve' ||
    config.viewMode === 'line_curve' ||
    config.viewMode === 'bell_curve';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
      <div className="w-full max-w-[1340px] h-[92vh] rounded-3xl bg-[#faf9f9] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between gap-6 px-6 py-3.5 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#7C3AED] text-white flex items-center justify-center shrink-0">
              <BarChart3 className="w-4.5 h-4.5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white truncate">
                Poll, Curves &amp; Live Q&amp;A Studio
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate tabular-nums">
                {POLL_TEMPLATES.length} templates · Smooth curves, multi-series, voting bars &amp; Q&amp;A controls
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
              <button
                onClick={() => updateConfig('isRtl', false)}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  !config.isRtl
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                LTR English
              </button>
              <button
                onClick={() => updateConfig('isRtl', true)}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  config.isRtl
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                عربي RTL
              </button>
            </div>

            <button
              onClick={() => applyTemplate(config.templateId)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              title="Reset to template defaults"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Close Poll Studio"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Body */}
        <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
          {/* Left Panel */}
          <aside className="w-full lg:w-[375px] shrink-0 bg-white dark:bg-slate-900 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 flex flex-col min-h-0">
            <div className="p-3 border-b border-slate-200 dark:border-slate-800 shrink-0">
              <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
                <button
                  onClick={() => setLeftTab('templates')}
                  className={`py-1.5 px-3 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                    leftTab === 'templates'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  Templates ({POLL_TEMPLATES.length})
                </button>
                <button
                  onClick={() => setLeftTab('properties')}
                  className={`py-1.5 px-3 rounded-md text-xs font-medium transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap ${
                    leftTab === 'properties'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Curves &amp; Properties
                </button>
              </div>
            </div>

            {leftTab === 'templates' ? (
              <div className="flex-1 min-h-0 flex flex-col">
                <div className="p-3 space-y-2.5 border-b border-slate-100 dark:border-slate-800 shrink-0">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search polls & curves (Bell, S-Curve, NPS, عربي)..."
                      className="w-full h-8 pl-8 pr-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-[#7C3AED]"
                    />
                  </div>
                  <div className="flex items-center gap-1 overflow-x-auto pb-1">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setCategory(cat)}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                          category === cat
                            ? 'bg-slate-900 text-white dark:bg-violet-400 dark:text-slate-950'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-3 space-y-2">
                  {filteredTemplates.length === 0 ? (
                    <div className="py-10 text-center text-xs text-slate-500">
                      No templates match "{query}".
                    </div>
                  ) : (
                    filteredTemplates.map((tpl) => {
                      const active = tpl.id === config.templateId;
                      return (
                        <button
                          key={tpl.id}
                          onClick={() => applyTemplate(tpl.id)}
                          className={`w-full text-left p-3 rounded-xl border transition-colors ${
                            active
                              ? 'border-[#7C3AED] bg-violet-50/70 dark:bg-violet-950/30 dark:border-violet-400'
                              : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-xs font-semibold text-slate-900 dark:text-white leading-snug">
                              {tpl.name}
                            </span>
                            {active && (
                              <Check className="w-4 h-4 text-[#7C3AED] dark:text-violet-400 shrink-0" />
                            )}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                            {tpl.nameAr}
                          </div>
                          <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                            {tpl.description}
                          </p>
                          <div className="mt-2 flex items-center gap-1.5 text-[10px] text-slate-500 dark:text-slate-400 tabular-nums">
                            <span>{tpl.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>{tpl.config.seriesCount} series</span>
                            <span aria-hidden="true">·</span>
                            <span>{tpl.config.options.length} items</span>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
                {/* Mathematical Curve Presets */}
                <div className="space-y-2">
                  <div className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5 text-[#7C3AED]" />
                    Curve Mathematical Shapes
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {POLL_CURVE_PRESETS.map((cp) => (
                      <button
                        key={cp.id}
                        onClick={() => applyCurvePreset(cp.id)}
                        className="px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-[#7C3AED] hover:bg-violet-50/50 dark:hover:bg-violet-950/30 text-left transition-colors"
                      >
                        <div className="text-[11px] font-semibold text-slate-800 dark:text-slate-100 truncate">
                          {cp.label}
                        </div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                          {cp.labelAr}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Curve & Chart Geometry */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                  <div className="font-semibold text-slate-900 dark:text-white">
                    Curve &amp; Chart Controls
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-500 mb-1">
                      Number of Curves (Series)
                    </label>
                    <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
                      {([1, 2, 3] as const).map((cnt) => (
                        <button
                          key={cnt}
                          onClick={() => updateConfig('seriesCount', cnt)}
                          className={`py-1 rounded-md text-[11px] font-medium transition-colors ${
                            config.seriesCount === cnt
                              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                              : 'text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          {cnt} {cnt === 1 ? 'Curve' : 'Curves'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {config.seriesCount >= 1 && (
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] text-slate-500 mb-0.5">
                          Series 1 Name
                        </label>
                        <input
                          value={config.seriesNames[0]}
                          onChange={(e) =>
                            updateConfig('seriesNames', [
                              e.target.value,
                              config.seriesNames[1],
                              config.seriesNames[2],
                            ])
                          }
                          className="w-full h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[11px]"
                        />
                      </div>
                      {config.seriesCount >= 2 && (
                        <div>
                          <label className="block text-[10px] text-slate-500 mb-0.5">
                            Series 2 Name
                          </label>
                          <input
                            value={config.seriesNames[1]}
                            onChange={(e) =>
                              updateConfig('seriesNames', [
                                config.seriesNames[0],
                                e.target.value,
                                config.seriesNames[2],
                              ])
                            }
                            className="w-full h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[11px]"
                          />
                        </div>
                      )}
                    </div>
                  )}

                  {isCurveMode && (
                    <>
                      <label className="flex items-center justify-between py-1 cursor-pointer select-none">
                        <span className="text-[11px] text-slate-700 dark:text-slate-300">
                          Smooth Bezier Spline Curves
                        </span>
                        <input
                          type="checkbox"
                          checked={config.smoothCurve}
                          onChange={(e) => updateConfig('smoothCurve', e.target.checked)}
                          className="w-4 h-4 accent-[#7C3AED] rounded"
                        />
                      </label>

                      <div>
                        <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-300 mb-1 tabular-nums">
                          <span>Curve Line Width</span>
                          <span className="font-semibold">{config.lineWidth.toFixed(1)}px</span>
                        </div>
                        <input
                          type="range"
                          min={1.2}
                          max={6}
                          step={0.4}
                          value={config.lineWidth}
                          onChange={(e) => updateConfig('lineWidth', Number(e.target.value))}
                          className="w-full accent-[#7C3AED]"
                        />
                      </div>

                      <div>
                        <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-300 mb-1 tabular-nums">
                          <span>Area Shading Opacity</span>
                          <span className="font-semibold">{Math.round(config.areaOpacity * 100)}%</span>
                        </div>
                        <input
                          type="range"
                          min={0.05}
                          max={0.65}
                          step={0.05}
                          value={config.areaOpacity}
                          onChange={(e) => updateConfig('areaOpacity', Number(e.target.value))}
                          className="w-full accent-[#7C3AED]"
                        />
                      </div>
                    </>
                  )}

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-300 mb-1 tabular-nums">
                        <span>Corner Radius</span>
                        <span className="font-semibold">{config.cornerRadius}px</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={20}
                        step={2}
                        value={config.cornerRadius}
                        onChange={(e) => updateConfig('cornerRadius', Number(e.target.value))}
                        className="w-full accent-[#7C3AED]"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-300 mb-1 tabular-nums">
                        <span>Font Size</span>
                        <span className="font-semibold">{config.fontSize}pt</span>
                      </div>
                      <input
                        type="range"
                        min={9}
                        max={16}
                        step={1}
                        value={config.fontSize}
                        onChange={(e) => updateConfig('fontSize', Number(e.target.value))}
                        className="w-full accent-[#7C3AED]"
                      />
                    </div>
                  </div>
                </div>

                {/* Question & Prompts */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                  <div className="font-semibold text-slate-900 dark:text-white">
                    Poll Prompt &amp; Badges
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-500 mb-1">Question / Title</label>
                    <input
                      value={config.question}
                      onChange={(e) => updateConfig('question', e.target.value)}
                      dir={config.isRtl ? 'rtl' : 'ltr'}
                      className="w-full h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-500 mb-1">Subtitle</label>
                    <input
                      value={config.subtitle}
                      onChange={(e) => updateConfig('subtitle', e.target.value)}
                      dir={config.isRtl ? 'rtl' : 'ltr'}
                      className="w-full h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] text-slate-500 mb-1">Top Badge</label>
                      <input
                        value={config.badgeText}
                        onChange={(e) => updateConfig('badgeText', e.target.value)}
                        dir={config.isRtl ? 'rtl' : 'ltr'}
                        className="w-full h-7 px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[11px]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-500 mb-1">Unit</label>
                      <select
                        value={config.valueUnit}
                        onChange={(e) =>
                          updateConfig('valueUnit', e.target.value as '%' | 'votes' | 'pts')
                        }
                        className="w-full h-7 px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[11px]"
                      >
                        <option value="%">Percentage (%)</option>
                        <option value="votes">Vote Counts</option>
                        <option value="pts">Index Points</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-500 mb-1">Footer Join Prompt</label>
                    <input
                      value={config.joinPrompt}
                      onChange={(e) => updateConfig('joinPrompt', e.target.value)}
                      dir={config.isRtl ? 'rtl' : 'ltr'}
                      className="w-full h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                    />
                  </div>
                </div>

                {/* Palettes & Toggles */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                  <div className="font-semibold text-slate-900 dark:text-white">
                    Color Palette &amp; Visibility
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {POLL_PALETTES.map((pal) => {
                      const selected = config.paletteId === pal.id;
                      return (
                        <button
                          key={pal.id}
                          onClick={() => {
                            updateConfig('paletteId', pal.id);
                            updateConfig('customAccent', undefined);
                          }}
                          className={`p-2 rounded-lg border text-left transition-colors ${
                            selected
                              ? 'border-[#7C3AED] bg-violet-50/70 dark:bg-violet-950/30 dark:border-violet-400'
                              : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-center gap-1 mb-1">
                            {pal.seriesColors.slice(0, 4).map((c, idx) => (
                              <span
                                key={idx}
                                className="w-3 h-3 rounded-xs"
                                style={{ backgroundColor: c }}
                              />
                            ))}
                          </div>
                          <div className="text-[11px] font-medium text-slate-800 dark:text-slate-200 truncate">
                            {pal.name}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="text-[11px] text-slate-600 dark:text-slate-300">
                      Custom Primary Color
                    </label>
                    <input
                      type="color"
                      value={config.customAccent || '#7C3AED'}
                      onChange={(e) => updateConfig('customAccent', e.target.value)}
                      className="w-7 h-6 rounded border border-slate-200 cursor-pointer"
                    />
                  </div>

                  {(
                    [
                      ['showPoints', 'Show Curve Data Points'],
                      ['showValues', 'Show Value Labels'],
                      ['showGrid', 'Show Chart Gridlines'],
                      ['showLegend', 'Show Curve Legend'],
                      ['showHeaderBadge', 'Show Top Live Badge'],
                      ['showKpiStrip', 'Show Summary Metrics Strip'],
                      ['showJoinFooter', 'Show Audience Join Footer'],
                    ] as const
                  ).map(([key, label]) => (
                    <label
                      key={key}
                      className="flex items-center justify-between py-1 cursor-pointer select-none"
                    >
                      <span className="text-[11px] text-slate-700 dark:text-slate-300">
                        {label}
                      </span>
                      <input
                        type="checkbox"
                        checked={Boolean(config[key])}
                        onChange={(e) => updateConfig(key, e.target.checked)}
                        className="w-4 h-4 accent-[#7C3AED] rounded"
                      />
                    </label>
                  ))}
                </div>
              </div>
            )}
          </aside>

          {/* Right Pane */}
          <main className="flex-1 min-w-0 flex flex-col overflow-hidden bg-[#f5f6f8] dark:bg-slate-950">
            {/* Quick Mode Strip */}
            <div className="px-5 py-2.5 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 overflow-x-auto">
                {VIEW_MODES.map((vm) => (
                  <button
                    key={vm.id}
                    onClick={() => updateConfig('viewMode', vm.id)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      config.viewMode === vm.id
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                    }`}
                  >
                    {vm.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                {POLL_PALETTES.map((pal) => (
                  <button
                    key={pal.id}
                    onClick={() => {
                      updateConfig('paletteId', pal.id);
                      updateConfig('customAccent', undefined);
                    }}
                    title={pal.name}
                    className={`w-6 h-6 rounded-full border-2 transition-transform ${
                      config.paletteId === pal.id
                        ? 'border-slate-900 dark:border-white scale-110'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                    style={{ backgroundColor: pal.primary }}
                  />
                ))}
                <button
                  onClick={() => setLeftTab('properties')}
                  className="ml-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  Curve Properties
                </button>
              </div>
            </div>

            {/* Live SVG Preview */}
            <div className="px-5 pt-4 pb-3 flex-1 min-h-[250px] flex flex-col items-center justify-center overflow-hidden">
              <div
                className="w-full max-w-[780px] aspect-video rounded-2xl border border-slate-200 dark:border-slate-800 bg-white shadow-sm overflow-hidden"
                dangerouslySetInnerHTML={{ __html: previewSvg }}
              />
            </div>

            {/* Options / Curve Points Editor */}
            <div className="h-[235px] shrink-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
              <div className="px-5 py-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-white">
                  <span>
                    {isCurveMode
                      ? 'Curve Data Points & Series'
                      : config.viewMode === 'qa_board'
                      ? 'Audience Questions & Upvotes'
                      : 'Poll Options & Vote Values'}
                  </span>
                  <span className="text-slate-400 font-normal tabular-nums">
                    ({config.options.length} items)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {config.viewMode !== 'qa_board' && (
                    <button
                      onClick={handleNormalizeTo100}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap"
                      title="Balance values to sum cleanly to 100%"
                    >
                      <Percent className="w-3 h-3" /> Normalize 100%
                    </button>
                  )}
                  <button
                    onClick={handleAddOption}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-violet-50 dark:bg-violet-950/50 hover:bg-violet-100 dark:hover:bg-violet-900/60 text-xs font-medium text-[#7C3AED] dark:text-violet-300 transition-colors whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Point / Option
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-2">
                {config.options.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center gap-2 text-xs text-slate-500">
                    <span>No options or data points yet.</span>
                    <button
                      onClick={handleAddOption}
                      className="px-3 py-1.5 rounded-lg bg-[#7C3AED] text-white text-xs font-medium"
                    >
                      Add First Point
                    </button>
                  </div>
                ) : (
                  <table className="w-full text-xs border-collapse">
                    <thead>
                      <tr className="text-[11px] text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800">
                        <th className="py-1.5 px-1.5 text-left font-medium">
                          {isCurveMode ? 'X-Axis Label' : config.viewMode === 'qa_board' ? 'Question Text' : 'Option Label'}
                        </th>
                        <th className="py-1.5 px-1.5 text-left font-medium w-40 tabular-nums">
                          {config.seriesNames[0] || 'Value'}
                        </th>
                        {isCurveMode && config.seriesCount >= 2 && (
                          <th className="py-1.5 px-1.5 text-center font-medium w-24 tabular-nums">
                            {config.seriesNames[1] || 'Series 2'}
                          </th>
                        )}
                        {isCurveMode && config.seriesCount >= 3 && (
                          <th className="py-1.5 px-1.5 text-center font-medium w-24 tabular-nums">
                            {config.seriesNames[2] || 'Series 3'}
                          </th>
                        )}
                        {config.viewMode === 'qa_board' && (
                          <>
                            <th className="py-1.5 px-1.5 text-left font-medium w-28">Author</th>
                            <th className="py-1.5 px-1.5 text-left font-medium w-24">Tag</th>
                          </>
                        )}
                        <th className="py-1.5 px-1.5 text-center font-medium w-10">Color</th>
                        <th className="py-1.5 px-1.5 text-right font-medium w-24">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {config.options.map((opt, idx) => (
                        <tr key={opt.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                          <td className="py-1.5 px-1.5">
                            <input
                              value={opt.label}
                              onChange={(e) => handleOptionUpdate(opt.id, { label: e.target.value })}
                              dir={config.isRtl ? 'rtl' : 'ltr'}
                              className="w-full h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                            />
                          </td>
                          <td className="py-1.5 px-1.5">
                            <div className="flex items-center gap-1.5">
                              <input
                                type="range"
                                min={0}
                                max={100}
                                step={1}
                                value={Math.min(100, opt.value)}
                                onChange={(e) =>
                                  handleOptionUpdate(opt.id, { value: Number(e.target.value) })
                                }
                                className="w-20 accent-[#7C3AED]"
                              />
                              <input
                                type="number"
                                min={0}
                                max={999}
                                value={opt.value}
                                onChange={(e) =>
                                  handleOptionUpdate(opt.id, { value: Math.max(0, Number(e.target.value) || 0) })
                                }
                                className="w-14 h-7 px-1 text-center rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs tabular-nums"
                              />
                            </div>
                          </td>
                          {isCurveMode && config.seriesCount >= 2 && (
                            <td className="py-1.5 px-1.5">
                              <input
                                type="number"
                                min={0}
                                max={999}
                                value={opt.compareValue ?? 0}
                                onChange={(e) =>
                                  handleOptionUpdate(opt.id, {
                                    compareValue: Math.max(0, Number(e.target.value) || 0),
                                  })
                                }
                                className="w-full h-7 px-1.5 text-center rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs tabular-nums"
                              />
                            </td>
                          )}
                          {isCurveMode && config.seriesCount >= 3 && (
                            <td className="py-1.5 px-1.5">
                              <input
                                type="number"
                                min={0}
                                max={999}
                                value={opt.tertiaryValue ?? 0}
                                onChange={(e) =>
                                  handleOptionUpdate(opt.id, {
                                    tertiaryValue: Math.max(0, Number(e.target.value) || 0),
                                  })
                                }
                                className="w-full h-7 px-1.5 text-center rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs tabular-nums"
                              />
                            </td>
                          )}
                          {config.viewMode === 'qa_board' && (
                            <>
                              <td className="py-1.5 px-1.5">
                                <input
                                  value={opt.author ?? ''}
                                  onChange={(e) => handleOptionUpdate(opt.id, { author: e.target.value })}
                                  className="w-full h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                                />
                              </td>
                              <td className="py-1.5 px-1.5">
                                <input
                                  value={opt.badgeText ?? ''}
                                  onChange={(e) => handleOptionUpdate(opt.id, { badgeText: e.target.value })}
                                  className="w-full h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                                />
                              </td>
                            </>
                          )}
                          <td className="py-1.5 px-1.5 text-center">
                            <input
                              type="color"
                              value={opt.color || '#7C3AED'}
                              onChange={(e) => handleOptionUpdate(opt.id, { color: e.target.value })}
                              className="w-6 h-6 rounded border border-slate-200 cursor-pointer"
                              title="Option color"
                            />
                          </td>
                          <td className="py-1.5 px-1.5">
                            <div className="flex items-center justify-end gap-0.5">
                              <button
                                onClick={() => handleMoveOption(idx, -1)}
                                disabled={idx === 0}
                                className="w-6 h-6 rounded inline-flex items-center justify-center text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                                title="Move up"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleMoveOption(idx, 1)}
                                disabled={idx === config.options.length - 1}
                                className="w-6 h-6 rounded inline-flex items-center justify-center text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                                title="Move down"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteOption(opt.id)}
                                className="w-6 h-6 rounded inline-flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                                title="Delete item"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </main>
        </div>

        {/* Footer */}
        <footer className="px-6 py-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Template: <span className="font-medium text-slate-800 dark:text-slate-200">{activeTemplate.name}</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>{config.options.length} points</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>{previewElements.length} editable elements</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              Cancel
            </button>
            <button
              onClick={handleInsertNewSlide}
              className="px-4 py-2 rounded-xl border border-[#7C3AED] text-[#7C3AED] dark:border-violet-400 dark:text-violet-300 text-xs font-semibold hover:bg-violet-50 dark:hover:bg-violet-950/40 transition-colors whitespace-nowrap shrink-0"
            >
              Insert as New Slide
            </button>
            <button
              onClick={handleInsertOnSlide}
              className="px-5 py-2 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              Insert onto Slide
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
};
