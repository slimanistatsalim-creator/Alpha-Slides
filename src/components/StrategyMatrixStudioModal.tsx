import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  LayoutGrid,
  Plus,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Trash2,
  X,
} from 'lucide-react';
import { renderSlideToSvg } from '../core/exportEngine';
import {
  buildStrategyMatrixFromConfig,
  createStrategyConfig,
  STRATEGY_PALETTES,
  STRATEGY_TEMPLATES,
  StrategyCardBlock,
  StrategyCategory,
  StrategyConfig,
  StrategyLayoutStyle,
} from '../core/strategyMatrixEngine';
import { Presentation, Slide, SlideElement } from '../core/types';

interface StrategyMatrixStudioModalProps {
  presentation: Presentation;
  activeSlide: Slide;
  onInsertElements: (elements: SlideElement[], summary: string) => void;
  onInsertAsNewSlide: (title: string, elements: SlideElement[]) => void;
  onClose: () => void;
}

const CATEGORIES: StrategyCategory[] = [
  'All',
  'SWOT & Posture',
  'Growth & Product',
  'Market & Macro',
  'Decision & Priority',
  'Arabic RTL',
];

const LAYOUT_STYLES: { id: StrategyLayoutStyle; label: string }[] = [
  { id: 'quadrant_2x2', label: '2×2 Quadrants' },
  { id: 'hub_and_spokes', label: 'Hub & Cards' },
  { id: 'grid_3x2', label: '6-Card Grid' },
  { id: 'columns_4', label: 'Columns' },
  { id: 'matrix_table', label: 'Strategy Table' },
];

export const StrategyMatrixStudioModal: React.FC<StrategyMatrixStudioModalProps> = ({
  presentation,
  activeSlide,
  onInsertElements,
  onInsertAsNewSlide,
  onClose,
}) => {
  const [config, setConfig] = useState<StrategyConfig>(() =>
    createStrategyConfig('swot_classic')
  );
  const [leftTab, setLeftTab] = useState<'templates' | 'properties'>('templates');
  const [category, setCategory] = useState<StrategyCategory>('All');
  const [query, setQuery] = useState('');

  const filteredTemplates = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STRATEGY_TEMPLATES.filter((tpl) => {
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
    () =>
      STRATEGY_TEMPLATES.find((t) => t.id === config.templateId) ??
      STRATEGY_TEMPLATES[0],
    [config.templateId]
  );

  const applyTemplate = (templateId: string) => {
    setConfig(createStrategyConfig(templateId));
  };

  const updateConfig = <K extends keyof StrategyConfig>(
    key: K,
    value: StrategyConfig[K]
  ) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const handleCardUpdate = (
    id: string,
    patch: Partial<StrategyCardBlock>
  ) => {
    setConfig((prev) => ({
      ...prev,
      cards: prev.cards.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }));
  };

  const handleAddCard = () => {
    const idx = config.cards.length + 1;
    const newCard: StrategyCardBlock = {
      id: `sc_${Date.now()}_${idx}`,
      code: `F${idx}`,
      title: config.isRtl ? `محور استراتيجي ${idx}` : `Dimension ${idx}`,
      priorityTag: config.isRtl ? 'أولوية' : 'Priority',
      body: config.isRtl
        ? '• نقطة تحليل استراتيجية\n• إجراء مقترح للتنفيذ'
        : '• Key strategic factor\n• Recommended initiative',
    };
    setConfig((prev) => ({ ...prev, cards: [...prev.cards, newCard] }));
  };

  const handleDuplicateCard = (id: string) => {
    setConfig((prev) => {
      const idx = prev.cards.findIndex((c) => c.id === id);
      if (idx === -1) return prev;
      const src = prev.cards[idx];
      const copy: StrategyCardBlock = {
        ...src,
        id: `sc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        title: `${src.title} (${prev.isRtl ? 'نسخة' : 'Copy'})`,
      };
      const next = [...prev.cards];
      next.splice(idx + 1, 0, copy);
      return { ...prev, cards: next };
    });
  };

  const handleMoveCard = (index: number, delta: -1 | 1) => {
    setConfig((prev) => {
      const target = index + delta;
      if (target < 0 || target >= prev.cards.length) return prev;
      const next = [...prev.cards];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return { ...prev, cards: next };
    });
  };

  const handleDeleteCard = (id: string) => {
    setConfig((prev) => ({
      ...prev,
      cards: prev.cards.filter((c) => c.id !== id),
    }));
  };

  const previewElements = useMemo(() => {
    let counter = 0;
    return buildStrategyMatrixFromConfig(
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
    const created = buildStrategyMatrixFromConfig(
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
    const created = buildStrategyMatrixFromConfig(
      config,
      presentation.theme,
      presentation.dimensions,
      10
    );
    onInsertAsNewSlide(config.title || activeTemplate.name, created);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
      <div className="w-full max-w-[1340px] h-[92vh] rounded-3xl bg-[#faf9f9] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between gap-6 px-6 py-3.5 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#0284C7] text-white flex items-center justify-center shrink-0">
              <LayoutGrid className="w-4.5 h-4.5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white truncate">
                Strategy Matrix &amp; SWOT+ Studio
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate tabular-nums">
                {STRATEGY_TEMPLATES.length} consulting models · SWOT, TOWS, BCG, Ansoff, PESTEL, Porter 5 Forces &amp; Blue Ocean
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
              aria-label="Close Strategy Matrix Studio"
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
                  Strategies ({STRATEGY_TEMPLATES.length})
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
                  Properties &amp; Axes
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
                      placeholder="Search frameworks (SWOT, BCG, TOWS, PESTEL, عربي)..."
                      className="w-full h-8 pl-8 pr-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-[#0284C7]"
                    />
                  </div>
                  <div className="flex items-center gap-1 overflow-x-auto pb-1">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setCategory(cat)}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                          category === cat
                            ? 'bg-slate-900 text-white dark:bg-sky-400 dark:text-slate-950'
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
                      No strategy templates match "{query}".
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
                              ? 'border-[#0284C7] bg-sky-50/70 dark:bg-sky-950/30 dark:border-sky-400'
                              : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-xs font-semibold text-slate-900 dark:text-white leading-snug">
                              {tpl.name}
                            </span>
                            {active && (
                              <Check className="w-4 h-4 text-[#0284C7] dark:text-sky-400 shrink-0" />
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
                            <span>{tpl.config.cards.length} quadrants</span>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
                {/* Titles */}
                <div className="space-y-2">
                  <div className="font-semibold text-slate-900 dark:text-white">
                    Headings &amp; Core Identity
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-500 mb-1">Matrix Title</label>
                    <input
                      value={config.title}
                      onChange={(e) => updateConfig('title', e.target.value)}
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
                  <div>
                    <label className="block text-[11px] text-slate-500 mb-1">Framework Badge</label>
                    <input
                      value={config.badgeText}
                      onChange={(e) => updateConfig('badgeText', e.target.value)}
                      dir={config.isRtl ? 'rtl' : 'ltr'}
                      className="w-full h-7 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[11px]"
                    />
                  </div>

                  {config.layoutStyle === 'hub_and_spokes' && (
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <div>
                        <label className="block text-[10px] text-slate-500 mb-0.5">Hub Title</label>
                        <input
                          value={config.hubTitle}
                          onChange={(e) => updateConfig('hubTitle', e.target.value)}
                          dir={config.isRtl ? 'rtl' : 'ltr'}
                          className="w-full h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[11px]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-500 mb-0.5">Hub Subtitle</label>
                        <input
                          value={config.hubSubtitle}
                          onChange={(e) => updateConfig('hubSubtitle', e.target.value)}
                          dir={config.isRtl ? 'rtl' : 'ltr'}
                          className="w-full h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[11px]"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* 2x2 Axis Controls */}
                {config.layoutStyle === 'quadrant_2x2' && (
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-900 dark:text-white">
                        Matrix Axes (X / Y)
                      </span>
                      <input
                        type="checkbox"
                        checked={config.showAxisLabels}
                        onChange={(e) => updateConfig('showAxisLabels', e.target.checked)}
                        className="w-4 h-4 accent-[#0284C7] rounded"
                      />
                    </div>
                    {config.showAxisLabels && (
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] text-slate-500 mb-0.5">Top Left Axis</label>
                          <input
                            value={config.xAxisLeft}
                            onChange={(e) => updateConfig('xAxisLeft', e.target.value)}
                            className="w-full h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[11px]"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-slate-500 mb-0.5">Top Right Axis</label>
                          <input
                            value={config.xAxisRight}
                            onChange={(e) => updateConfig('xAxisRight', e.target.value)}
                            className="w-full h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[11px]"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-slate-500 mb-0.5">Top Row Axis</label>
                          <input
                            value={config.yAxisTop}
                            onChange={(e) => updateConfig('yAxisTop', e.target.value)}
                            className="w-full h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[11px]"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-slate-500 mb-0.5">Bottom Row Axis</label>
                          <input
                            value={config.yAxisBottom}
                            onChange={(e) => updateConfig('yAxisBottom', e.target.value)}
                            className="w-full h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[11px]"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Palette & Visual Geometry */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                  <div className="font-semibold text-slate-900 dark:text-white">
                    Color Palette &amp; Card Geometry
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {STRATEGY_PALETTES.map((pal) => {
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
                              ? 'border-[#0284C7] bg-sky-50/70 dark:bg-sky-950/30 dark:border-sky-400'
                              : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-center gap-1 mb-1">
                            {pal.cardAccents.slice(0, 4).map((c, idx) => (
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

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-300 mb-1 tabular-nums">
                        <span>Corner Radius</span>
                        <span className="font-semibold">{config.cornerRadius}px</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={22}
                        step={2}
                        value={config.cornerRadius}
                        onChange={(e) => updateConfig('cornerRadius', Number(e.target.value))}
                        className="w-full accent-[#0284C7]"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-300 mb-1 tabular-nums">
                        <span>Card Gap</span>
                        <span className="font-semibold">{config.cardGap}px</span>
                      </div>
                      <input
                        type="range"
                        min={6}
                        max={28}
                        step={2}
                        value={config.cardGap}
                        onChange={(e) => updateConfig('cardGap', Number(e.target.value))}
                        className="w-full accent-[#0284C7]"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-300 mb-1 tabular-nums">
                        <span>Border Width</span>
                        <span className="font-semibold">{config.borderWidth}px</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={4}
                        step={1}
                        value={config.borderWidth}
                        onChange={(e) => updateConfig('borderWidth', Number(e.target.value))}
                        className="w-full accent-[#0284C7]"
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
                        className="w-full accent-[#0284C7]"
                      />
                    </div>
                  </div>
                </div>

                {/* Display Toggles */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                  <div className="font-semibold text-slate-900 dark:text-white">
                    Card Elements
                  </div>
                  {(
                    [
                      ['showHeaderBanner', 'Show Framework Pill Badge'],
                      ['showCodeBadges', 'Show Quadrant Code (S / W / O / T)'],
                      ['showPriorityTags', 'Show Priority / Metric Tag'],
                      ['showAccentStrip', 'Show Top Color Accent Strip'],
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
                        className="w-4 h-4 accent-[#0284C7] rounded"
                      />
                    </label>
                  ))}
                </div>
              </div>
            )}
          </aside>

          {/* Right Pane */}
          <main className="flex-1 min-w-0 flex flex-col overflow-hidden bg-[#f5f6f8] dark:bg-slate-950">
            {/* Quick Layout & Palette Switcher */}
            <div className="px-5 py-2.5 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 overflow-x-auto">
                {LAYOUT_STYLES.map((ls) => (
                  <button
                    key={ls.id}
                    onClick={() => updateConfig('layoutStyle', ls.id)}
                    className={`px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      config.layoutStyle === ls.id
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                    }`}
                  >
                    {ls.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                {STRATEGY_PALETTES.map((pal) => (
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
                    style={{ backgroundColor: pal.cardAccents[0] }}
                  />
                ))}
                <button
                  onClick={() => setLeftTab('properties')}
                  className="ml-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  More Properties
                </button>
              </div>
            </div>

            {/* Live Slide SVG Preview */}
            <div className="px-5 pt-4 pb-3 flex-1 min-h-[250px] flex flex-col items-center justify-center overflow-hidden">
              <div
                className="w-full max-w-[780px] aspect-video rounded-2xl border border-slate-200 dark:border-slate-800 bg-white shadow-sm overflow-hidden"
                dangerouslySetInnerHTML={{ __html: previewSvg }}
              />
            </div>

            {/* Interactive Quadrants / Cards Editor */}
            <div className="h-[240px] shrink-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
              <div className="px-5 py-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-white">
                  <span>Strategy Quadrants &amp; Content</span>
                  <span className="text-slate-400 font-normal tabular-nums">
                    ({config.cards.length} blocks)
                  </span>
                </div>
                <button
                  onClick={handleAddCard}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-sky-950/50 hover:bg-sky-100 dark:hover:bg-sky-900/60 text-xs font-medium text-[#0284C7] dark:text-sky-300 transition-colors whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Dimension
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-2.5 grid grid-cols-1 md:grid-cols-2 gap-3">
                {config.cards.map((card, idx) => (
                  <div
                    key={card.id}
                    className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 space-y-2"
                  >
                    <div className="flex items-center gap-1.5">
                      <input
                        value={card.code}
                        onChange={(e) => handleCardUpdate(card.id, { code: e.target.value })}
                        maxLength={4}
                        placeholder="S"
                        className="w-11 h-7 px-1 text-center font-bold rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                      />
                      <input
                        value={card.title}
                        onChange={(e) => handleCardUpdate(card.id, { title: e.target.value })}
                        dir={config.isRtl ? 'rtl' : 'ltr'}
                        placeholder="Title"
                        className="flex-1 h-7 px-2 font-semibold rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                      />
                      <input
                        value={card.priorityTag}
                        onChange={(e) =>
                          handleCardUpdate(card.id, { priorityTag: e.target.value })
                        }
                        dir={config.isRtl ? 'rtl' : 'ltr'}
                        placeholder="Tag"
                        className="w-24 h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px]"
                      />
                      <input
                        type="color"
                        value={card.color || '#0284C7'}
                        onChange={(e) => handleCardUpdate(card.id, { color: e.target.value })}
                        className="w-6 h-7 rounded border border-slate-200 cursor-pointer"
                        title="Card accent color"
                      />
                      <button
                        onClick={() => handleMoveCard(idx, -1)}
                        disabled={idx === 0}
                        className="w-6 h-6 rounded inline-flex items-center justify-center text-slate-500 hover:bg-slate-200 disabled:opacity-30"
                        title="Move up"
                      >
                        <ArrowUp className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => handleMoveCard(idx, 1)}
                        disabled={idx === config.cards.length - 1}
                        className="w-6 h-6 rounded inline-flex items-center justify-center text-slate-500 hover:bg-slate-200 disabled:opacity-30"
                        title="Move down"
                      >
                        <ArrowDown className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => handleDuplicateCard(card.id)}
                        className="w-6 h-6 rounded inline-flex items-center justify-center text-slate-500 hover:bg-slate-200"
                        title="Duplicate card"
                      >
                        <Copy className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => handleDeleteCard(card.id)}
                        className="w-6 h-6 rounded inline-flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                        title="Delete card"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                    <textarea
                      value={card.body}
                      onChange={(e) => handleCardUpdate(card.id, { body: e.target.value })}
                      dir={config.isRtl ? 'rtl' : 'ltr'}
                      rows={2}
                      className="w-full px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] leading-snug resize-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          </main>
        </div>

        {/* Footer */}
        <footer className="px-6 py-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Model: <span className="font-medium text-slate-800 dark:text-slate-200">{activeTemplate.name}</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>{config.cards.length} cards</span>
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
              className="px-4 py-2 rounded-xl border border-[#0284C7] text-[#0284C7] dark:border-sky-400 dark:text-sky-300 text-xs font-semibold hover:bg-sky-50 dark:hover:bg-sky-950/40 transition-colors whitespace-nowrap shrink-0"
            >
              Insert as New Slide
            </button>
            <button
              onClick={handleInsertOnSlide}
              className="px-5 py-2 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              Insert onto Slide
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
};
