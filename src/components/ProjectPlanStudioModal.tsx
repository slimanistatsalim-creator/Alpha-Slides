import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  Diamond,
  FolderKanban,
  Plus,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Trash2,
  X,
} from 'lucide-react';
import { renderSlideToSvg } from '../core/exportEngine';
import {
  buildProjectPlanFromConfig,
  createProjectPlanConfig,
  PROJECT_PLAN_PALETTES,
  PROJECT_PLAN_TEMPLATES,
  ProjectPlanCategory,
  ProjectPlanConfig,
  ProjectPlanDensity,
  ProjectPlanStatus,
  ProjectPlanTask,
  ProjectPlanTimeUnit,
  ProjectPlanViewStyle,
} from '../core/projectPlanEngine';
import { Presentation, Slide, SlideElement } from '../core/types';

interface ProjectPlanStudioModalProps {
  presentation: Presentation;
  activeSlide: Slide;
  onInsertElements: (elements: SlideElement[], summary: string) => void;
  onInsertAsNewSlide: (title: string, elements: SlideElement[]) => void;
  onClose: () => void;
}

const CATEGORIES: ProjectPlanCategory[] = [
  'All',
  'Product & GTM',
  'Software & Agile',
  'Executive & Ops',
  'Academic & Research',
  'Engineering & Construction',
  'Arabic RTL',
];

const VIEW_STYLES: { id: ProjectPlanViewStyle; label: string }[] = [
  { id: 'hybrid_gantt_kpis', label: 'Hybrid KPI + Gantt' },
  { id: 'gantt_bars', label: 'Gantt Bars' },
  { id: 'quarter_roadmap', label: 'Swimlane Roadmap' },
  { id: 'milestone_table', label: 'Milestone Table' },
];

const TIME_UNITS: ProjectPlanTimeUnit[] = ['Weeks', 'Sprints', 'Months', 'Quarters', 'Days'];

const STATUS_OPTIONS: ProjectPlanStatus[] = [
  'Complete',
  'On Track',
  'In Review',
  'At Risk',
  'Delayed',
  'Scheduled',
];

const DENSITY_OPTIONS: { id: ProjectPlanDensity; label: string }[] = [
  { id: 'compact', label: 'Compact' },
  { id: 'comfortable', label: 'Comfortable' },
  { id: 'spacious', label: 'Spacious' },
];

export const ProjectPlanStudioModal: React.FC<ProjectPlanStudioModalProps> = ({
  presentation,
  activeSlide,
  onInsertElements,
  onInsertAsNewSlide,
  onClose,
}) => {
  const [config, setConfig] = useState<ProjectPlanConfig>(() =>
    createProjectPlanConfig('saas_launch_gantt')
  );
  const [leftTab, setLeftTab] = useState<'templates' | 'properties'>('templates');
  const [category, setCategory] = useState<ProjectPlanCategory>('All');
  const [query, setQuery] = useState('');

  const filteredTemplates = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECT_PLAN_TEMPLATES.filter((tpl) => {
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
      PROJECT_PLAN_TEMPLATES.find((t) => t.id === config.templateId) ??
      PROJECT_PLAN_TEMPLATES[0],
    [config.templateId]
  );

  const applyTemplate = (templateId: string) => {
    setConfig(createProjectPlanConfig(templateId));
  };

  const updateConfig = <K extends keyof ProjectPlanConfig>(
    key: K,
    value: ProjectPlanConfig[K]
  ) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const handleTimeUnitChange = (unit: ProjectPlanTimeUnit) => {
    const defaultPrefix = config.isRtl
      ? unit === 'Months'
        ? 'ش'
        : unit === 'Quarters'
        ? 'ر'
        : unit === 'Days'
        ? 'ي'
        : unit === 'Sprints'
        ? 'س'
        : 'أ'
      : unit === 'Months'
      ? 'M'
      : unit === 'Quarters'
      ? 'Q'
      : unit === 'Days'
      ? 'D'
      : unit === 'Sprints'
      ? 'S'
      : 'W';

    setConfig((prev) => ({
      ...prev,
      timeUnit: unit,
      periodPrefix: defaultPrefix,
      periodCount: unit === 'Quarters' ? 4 : prev.periodCount,
    }));
  };

  const handleTaskUpdate = (
    taskId: string,
    patch: Partial<ProjectPlanTask>
  ) => {
    setConfig((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => {
        if (t.id !== taskId) return t;
        const merged = { ...t, ...patch };
        merged.startCol = Math.max(1, Math.min(prev.periodCount, merged.startCol));
        merged.spanCols = Math.max(
          1,
          Math.min(prev.periodCount - merged.startCol + 1, merged.spanCols)
        );
        merged.progress = Math.max(0, Math.min(100, Math.round(merged.progress)));
        return merged;
      }),
    }));
  };

  const handleAddTask = (asMilestone = false) => {
    const nextIdx = config.tasks.length + 1;
    const newTask: ProjectPlanTask = {
      id: `task_${Date.now()}_${nextIdx}`,
      title: asMilestone
        ? config.isRtl
          ? `معلم تسليم ${nextIdx}`
          : `Delivery Gate ${nextIdx}`
        : config.isRtl
        ? `مهمة عمل جديدة ${nextIdx}`
        : `New Workstream ${nextIdx}`,
      phase: config.isRtl ? 'مرحلة' : 'Phase',
      owner: config.isRtl ? 'الفريق' : 'Team',
      startCol: Math.max(1, Math.min(config.periodCount, nextIdx)),
      spanCols: asMilestone ? 1 : Math.min(2, config.periodCount),
      progress: asMilestone ? 0 : 40,
      status: 'Scheduled',
      isMilestone: asMilestone,
    };
    setConfig((prev) => ({ ...prev, tasks: [...prev.tasks, newTask] }));
  };

  const handleDuplicateTask = (taskId: string) => {
    setConfig((prev) => {
      const idx = prev.tasks.findIndex((t) => t.id === taskId);
      if (idx === -1) return prev;
      const src = prev.tasks[idx];
      const copy: ProjectPlanTask = {
        ...src,
        id: `task_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        title: `${src.title} (${prev.isRtl ? 'نسخة' : 'Copy'})`,
      };
      const next = [...prev.tasks];
      next.splice(idx + 1, 0, copy);
      return { ...prev, tasks: next };
    });
  };

  const handleDeleteTask = (taskId: string) => {
    setConfig((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== taskId),
    }));
  };

  const handleMoveTask = (index: number, delta: -1 | 1) => {
    setConfig((prev) => {
      const target = index + delta;
      if (target < 0 || target >= prev.tasks.length) return prev;
      const next = [...prev.tasks];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return { ...prev, tasks: next };
    });
  };

  const previewElements = useMemo(() => {
    let counter = 0;
    return buildProjectPlanFromConfig(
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

  const avgProgress = useMemo(() => {
    if (config.tasks.length === 0) return 0;
    const sum = config.tasks.reduce((acc, t) => acc + t.progress, 0);
    return Math.round(sum / config.tasks.length);
  }, [config.tasks]);

  const handleInsertOnSlide = () => {
    const maxZ = activeSlide.elements.reduce((acc, el) => Math.max(acc, el.zIndex), 10);
    const created = buildProjectPlanFromConfig(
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
    const created = buildProjectPlanFromConfig(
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
            <div className="w-9 h-9 rounded-xl bg-[#0B57D0] text-white flex items-center justify-center shrink-0">
              <FolderKanban className="w-4.5 h-4.5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white truncate">
                Project Plan &amp; Gantt Pro Studio
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate tabular-nums">
                {PROJECT_PLAN_TEMPLATES.length} templates · {VIEW_STYLES.length} layout modes · Full RTL &amp; property controls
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
              aria-label="Close Project Plan Studio"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Workspace Split */}
        <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
          {/* Left Panel: Templates Gallery + Properties Inspector */}
          <aside className="w-full lg:w-[370px] shrink-0 bg-white dark:bg-slate-900 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 flex flex-col min-h-0">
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
                  Templates ({PROJECT_PLAN_TEMPLATES.length})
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
                  Properties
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
                      placeholder="Search templates (Gantt, Agile, OKR, عربي)..."
                      className="w-full h-8 pl-8 pr-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-[#0B57D0]"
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
                              ? 'border-[#0B57D0] bg-blue-50/60 dark:bg-sky-950/30 dark:border-sky-400'
                              : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-xs font-semibold text-slate-900 dark:text-white leading-snug">
                              {tpl.name}
                            </span>
                            {active && (
                              <Check className="w-4 h-4 text-[#0B57D0] dark:text-sky-400 shrink-0" />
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
                            <span>
                              {tpl.config.periodCount} {tpl.config.timeUnit}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{tpl.config.tasks.length} tasks</span>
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
                    Headings &amp; Labels
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-500 mb-1">Plan Title</label>
                    <input
                      value={config.title}
                      onChange={(e) => updateConfig('title', e.target.value)}
                      dir={config.isRtl ? 'rtl' : 'ltr'}
                      className="w-full h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-500 mb-1">Subtitle</label>
                    <input
                      value={config.subtitle}
                      onChange={(e) => updateConfig('subtitle', e.target.value)}
                      dir={config.isRtl ? 'rtl' : 'ltr'}
                      className="w-full h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                {/* Timeline Axis */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                  <div className="font-semibold text-slate-900 dark:text-white">
                    Timeline Scale
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] text-slate-500 mb-1">Time Unit</label>
                      <select
                        value={config.timeUnit}
                        onChange={(e) =>
                          handleTimeUnitChange(e.target.value as ProjectPlanTimeUnit)
                        }
                        className="w-full h-8 px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                      >
                        {TIME_UNITS.map((u) => (
                          <option key={u} value={u}>
                            {u}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-500 mb-1">
                        Column Prefix
                      </label>
                      <input
                        value={config.periodPrefix}
                        onChange={(e) => updateConfig('periodPrefix', e.target.value)}
                        maxLength={4}
                        className="w-full h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs tabular-nums"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-300 mb-1 tabular-nums">
                      <span>Periods Count</span>
                      <span className="font-semibold">{config.periodCount}</span>
                    </div>
                    <input
                      type="range"
                      min={4}
                      max={12}
                      step={1}
                      value={config.periodCount}
                      onChange={(e) => updateConfig('periodCount', Number(e.target.value))}
                      className="w-full accent-[#0B57D0]"
                    />
                  </div>
                </div>

                {/* Palette & Geometry */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                  <div className="font-semibold text-slate-900 dark:text-white">
                    Color Palette &amp; Geometry
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {PROJECT_PLAN_PALETTES.map((pal) => {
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
                              ? 'border-[#0B57D0] bg-blue-50/70 dark:bg-sky-950/30 dark:border-sky-400'
                              : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-center gap-1 mb-1">
                            {pal.barPalette.slice(0, 4).map((c, idx) => (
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
                      Custom Accent Color
                    </label>
                    <div className="flex items-center gap-2">
                      {config.customAccent && (
                        <button
                          onClick={() => updateConfig('customAccent', undefined)}
                          className="text-[10px] text-slate-500 hover:text-slate-800 underline"
                        >
                          Clear
                        </button>
                      )}
                      <input
                        type="color"
                        value={config.customAccent || '#0B57D0'}
                        onChange={(e) => updateConfig('customAccent', e.target.value)}
                        className="w-7 h-6 rounded border border-slate-200 cursor-pointer"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-300 mb-1 tabular-nums">
                      <span>Bar Corner Radius</span>
                      <span className="font-semibold">{config.barRadius}px</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={20}
                      step={2}
                      value={config.barRadius}
                      onChange={(e) => updateConfig('barRadius', Number(e.target.value))}
                      className="w-full accent-[#0B57D0]"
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
                      max={15}
                      step={1}
                      value={config.fontSize}
                      onChange={(e) => updateConfig('fontSize', Number(e.target.value))}
                      className="w-full accent-[#0B57D0]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-500 mb-1">Row Density</label>
                    <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
                      {DENSITY_OPTIONS.map((d) => (
                        <button
                          key={d.id}
                          onClick={() => updateConfig('density', d.id)}
                          className={`py-1 px-2 rounded-md text-[11px] font-medium transition-colors ${
                            config.density === d.id
                              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                              : 'text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          {d.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Visibility Toggles */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                  <div className="font-semibold text-slate-900 dark:text-white">
                    Display Modules
                  </div>
                  {(
                    [
                      ['showHeaderBanner', 'Show Top Header Banner'],
                      ['showKpiSummary', 'Show KPI Summary Strip'],
                      ['showProgressPercent', 'Show Progress % Labels'],
                      ['showOwnerColumn', 'Show Owner Column'],
                      ['showStatusBadge', 'Show RAG Status Column'],
                      ['showGridLines', 'Show Timeline Gridlines'],
                      ['stripedRows', 'Alternating Row Shading'],
                      ['showTodayMarker', 'Show Today Reference Line'],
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
                        className="w-4 h-4 accent-[#0B57D0] rounded"
                      />
                    </label>
                  ))}

                  {config.showTodayMarker && (
                    <div className="pt-1">
                      <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-300 mb-1 tabular-nums">
                        <span>Today Marker Position</span>
                        <span className="font-semibold">{config.todayPosition.toFixed(1)}</span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={config.periodCount}
                        step={0.2}
                        value={config.todayPosition}
                        onChange={(e) =>
                          updateConfig('todayPosition', Number(e.target.value))
                        }
                        className="w-full accent-[#EF4444]"
                      />
                    </div>
                  )}
                </div>
              </div>
            )}
          </aside>

          {/* Right Pane: Layout Switcher, Live Preview & Task Rows Editor */}
          <main className="flex-1 min-w-0 flex flex-col overflow-hidden bg-[#f5f6f8] dark:bg-slate-950">
            {/* Quick View & Property Strip */}
            <div className="px-5 py-2.5 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 overflow-x-auto">
                {VIEW_STYLES.map((vs) => (
                  <button
                    key={vs.id}
                    onClick={() => updateConfig('viewStyle', vs.id)}
                    className={`px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      config.viewStyle === vs.id
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                    }`}
                  >
                    {vs.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                {PROJECT_PLAN_PALETTES.map((pal) => (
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

            {/* Interactive Tasks & Milestones Editor */}
            <div className="h-[235px] shrink-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
              <div className="px-5 py-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-white">
                  <span>Tasks &amp; Milestones</span>
                  <span className="text-slate-400 font-normal tabular-nums">
                    ({config.tasks.length} items)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleAddTask(false)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 transition-colors whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Task
                  </button>
                  <button
                    onClick={() => handleAddTask(true)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-sky-950/50 hover:bg-blue-100 dark:hover:bg-sky-900/60 text-xs font-medium text-[#0B57D0] dark:text-sky-300 transition-colors whitespace-nowrap"
                  >
                    <Diamond className="w-3 h-3" /> Add Milestone
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-2">
                {config.tasks.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center gap-2 text-xs text-slate-500">
                    <span>No workstreams yet. Add a task or milestone to build the Gantt chart.</span>
                    <button
                      onClick={() => handleAddTask(false)}
                      className="px-3 py-1.5 rounded-lg bg-[#0B57D0] text-white text-xs font-medium"
                    >
                      Add First Task
                    </button>
                  </div>
                ) : (
                  <table className="w-full text-xs border-collapse">
                    <thead>
                      <tr className="text-[11px] text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800">
                        <th className="py-1.5 px-1.5 text-left font-medium">Task / Milestone</th>
                        <th className="py-1.5 px-1.5 text-left font-medium w-28">Owner</th>
                        <th className="py-1.5 px-1.5 text-center font-medium w-16 tabular-nums">Start</th>
                        <th className="py-1.5 px-1.5 text-center font-medium w-16 tabular-nums">Span</th>
                        <th className="py-1.5 px-1.5 text-center font-medium w-24 tabular-nums">Progress</th>
                        <th className="py-1.5 px-1.5 text-left font-medium w-28">Status</th>
                        <th className="py-1.5 px-1.5 text-center font-medium w-12" title="Milestone Diamond">◆</th>
                        <th className="py-1.5 px-1.5 text-center font-medium w-10">Color</th>
                        <th className="py-1.5 px-1.5 text-right font-medium w-24">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {config.tasks.map((task, idx) => (
                        <tr key={task.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                          <td className="py-1.5 px-1.5">
                            <input
                              value={task.title}
                              onChange={(e) => handleTaskUpdate(task.id, { title: e.target.value })}
                              dir={config.isRtl ? 'rtl' : 'ltr'}
                              className="w-full h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                            />
                          </td>
                          <td className="py-1.5 px-1.5">
                            <input
                              value={task.owner}
                              onChange={(e) => handleTaskUpdate(task.id, { owner: e.target.value })}
                              dir={config.isRtl ? 'rtl' : 'ltr'}
                              className="w-full h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-200"
                            />
                          </td>
                          <td className="py-1.5 px-1.5">
                            <input
                              type="number"
                              min={1}
                              max={config.periodCount}
                              value={task.startCol}
                              onChange={(e) =>
                                handleTaskUpdate(task.id, { startCol: Number(e.target.value) || 1 })
                              }
                              className="w-full h-7 px-1.5 text-center rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs tabular-nums"
                            />
                          </td>
                          <td className="py-1.5 px-1.5">
                            <input
                              type="number"
                              min={1}
                              max={config.periodCount}
                              value={task.spanCols}
                              disabled={Boolean(task.isMilestone)}
                              onChange={(e) =>
                                handleTaskUpdate(task.id, { spanCols: Number(e.target.value) || 1 })
                              }
                              className="w-full h-7 px-1.5 text-center rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs tabular-nums disabled:opacity-40"
                            />
                          </td>
                          <td className="py-1.5 px-1.5">
                            <div className="flex items-center gap-1.5">
                              <input
                                type="range"
                                min={0}
                                max={100}
                                step={5}
                                value={task.progress}
                                onChange={(e) =>
                                  handleTaskUpdate(task.id, { progress: Number(e.target.value) })
                                }
                                className="w-14 accent-[#0B57D0]"
                              />
                              <span className="text-[11px] text-slate-600 dark:text-slate-300 tabular-nums w-8 text-right">
                                {task.progress}%
                              </span>
                            </div>
                          </td>
                          <td className="py-1.5 px-1.5">
                            <select
                              value={task.status}
                              onChange={(e) =>
                                handleTaskUpdate(task.id, {
                                  status: e.target.value as ProjectPlanStatus,
                                })
                              }
                              className="w-full h-7 px-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                            >
                              {STATUS_OPTIONS.map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="py-1.5 px-1.5 text-center">
                            <button
                              onClick={() =>
                                handleTaskUpdate(task.id, { isMilestone: !task.isMilestone })
                              }
                              className={`w-7 h-7 rounded inline-flex items-center justify-center border transition-colors ${
                                task.isMilestone
                                  ? 'border-[#0B57D0] bg-blue-50 text-[#0B57D0] dark:bg-sky-950 dark:text-sky-300'
                                  : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-700'
                              }`}
                              title="Toggle Milestone Diamond"
                            >
                              <Diamond className="w-3.5 h-3.5" />
                            </button>
                          </td>
                          <td className="py-1.5 px-1.5 text-center">
                            <input
                              type="color"
                              value={task.color || '#0B57D0'}
                              onChange={(e) => handleTaskUpdate(task.id, { color: e.target.value })}
                              className="w-6 h-6 rounded border border-slate-200 cursor-pointer"
                              title="Custom bar color"
                            />
                          </td>
                          <td className="py-1.5 px-1.5">
                            <div className="flex items-center justify-end gap-0.5">
                              <button
                                onClick={() => handleMoveTask(idx, -1)}
                                disabled={idx === 0}
                                className="w-6 h-6 rounded inline-flex items-center justify-center text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                                title="Move up"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleMoveTask(idx, 1)}
                                disabled={idx === config.tasks.length - 1}
                                className="w-6 h-6 rounded inline-flex items-center justify-center text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                                title="Move down"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDuplicateTask(task.id)}
                                className="w-6 h-6 rounded inline-flex items-center justify-center text-slate-500 hover:bg-slate-100"
                                title="Duplicate row"
                              >
                                <Copy className="w-3 h-3" />
                              </button>
                              <button
                                onClick={() => handleDeleteTask(task.id)}
                                className="w-6 h-6 rounded inline-flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                                title="Delete row"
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
            Active template: <span className="font-medium text-slate-800 dark:text-slate-200">{activeTemplate.name}</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>{avgProgress}% avg progress</span>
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
              className="px-4 py-2 rounded-xl border border-[#0B57D0] text-[#0B57D0] dark:border-sky-400 dark:text-sky-300 text-xs font-semibold hover:bg-blue-50 dark:hover:bg-sky-950/40 transition-colors whitespace-nowrap shrink-0"
            >
              Insert as New Slide
            </button>
            <button
              onClick={handleInsertOnSlide}
              className="px-5 py-2 rounded-xl bg-[#0B57D0] hover:bg-[#0846ad] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              Insert onto Slide
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
};
