import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  BookmarkPlus,
  Check,
  Copy,
  FilePlus2,
  Plus,
  RotateCcw,
  Search,
  Sigma,
  SlidersHorizontal,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { renderSlideToSvg } from '../core/exportEngine';
import { formatLatexToUnicode } from '../core/mathRenderer';
import {
  buildStatModelFromConfig,
  createBlankStatModelConfig,
  createStatModelConfig,
  LATEX_QUICK_SYMBOLS,
  loadCustomStatModels,
  removeCustomStatModel,
  STAT_MODEL_TEMPLATES,
  STAT_PALETTES,
  StatDerivationStep,
  StatMetric,
  StatModelCategory,
  StatModelConfig,
  StatModelLayoutMode,
  StatModelTemplate,
  StatParameter,
  upsertCustomStatModel,
} from '../core/statModelEngine';
import { Presentation, Slide, SlideElement } from '../core/types';

interface StatModelStudioModalProps {
  presentation: Presentation;
  activeSlide: Slide;
  onInsertElements: (elements: SlideElement[], summary: string) => void;
  onInsertAsNewSlide: (title: string, elements: SlideElement[]) => void;
  onClose: () => void;
}

const CATEGORIES: StatModelCategory[] = [
  'All',
  'Custom Saved',
  'Regression & Econometrics',
  'Tests & ANOVA',
  'Probability & AI',
  'Physics & Finance',
  'Arabic RTL',
];

const LAYOUT_MODES: { id: StatModelLayoutMode; label: string }[] = [
  { id: 'formula_kpi_card', label: 'Formula + KPIs' },
  { id: 'equation_parameter_table', label: 'Equation + Table' },
  { id: 'model_with_curve', label: 'Model + Curve' },
  { id: 'multi_equation_derivation', label: 'Multi-Equation' },
];

type FocusedEqTarget = { kind: 'primary' } | { kind: 'step'; id: string };

export const StatModelStudioModal: React.FC<StatModelStudioModalProps> = ({
  presentation,
  activeSlide,
  onInsertElements,
  onInsertAsNewSlide,
  onClose,
}) => {
  const [customTemplates, setCustomTemplates] = useState<StatModelTemplate[]>(() =>
    loadCustomStatModels()
  );
  const [config, setConfig] = useState<StatModelConfig>(() =>
    createStatModelConfig('ols_regression')
  );
  const [leftTab, setLeftTab] = useState<'models' | 'properties'>('models');
  const [bottomTab, setBottomTab] = useState<'equations' | 'parameters' | 'metrics' | 'curve'>(
    'equations'
  );
  const [category, setCategory] = useState<StatModelCategory>('All');
  const [query, setQuery] = useState('');
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const [saveName, setSaveName] = useState('');
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [focusedTarget, setFocusedTarget] = useState<FocusedEqTarget>({ kind: 'primary' });

  const eqInputRefs = useRef<Record<string, HTMLInputElement | HTMLTextAreaElement | null>>({});

  const allTemplates = useMemo(
    () => [...customTemplates, ...STAT_MODEL_TEMPLATES],
    [customTemplates]
  );

  const filteredTemplates = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allTemplates.filter((tpl) => {
      if (category !== 'All' && tpl.category !== category) return false;
      if (!q) return true;
      return (
        tpl.name.toLowerCase().includes(q) ||
        tpl.nameAr.toLowerCase().includes(q) ||
        tpl.description.toLowerCase().includes(q) ||
        tpl.descriptionAr.toLowerCase().includes(q) ||
        tpl.category.toLowerCase().includes(q) ||
        tpl.config.equation.toLowerCase().includes(q)
      );
    });
  }, [allTemplates, category, query]);

  const activeTemplate = useMemo(
    () => allTemplates.find((t) => t.id === config.templateId) ?? null,
    [allTemplates, config.templateId]
  );

  const flashNotice = (msg: string) => {
    setSaveNotice(msg);
    window.setTimeout(() => {
      setSaveNotice((cur) => (cur === msg ? null : cur));
    }, 2600);
  };

  const applyTemplate = (templateId: string) => {
    setConfig(createStatModelConfig(templateId, customTemplates));
    setFocusedTarget({ kind: 'primary' });
    setSaveDialogOpen(false);
  };

  const handleNewBlankEquation = () => {
    const blank = createBlankStatModelConfig(config.isRtl);
    setConfig(blank);
    setFocusedTarget({ kind: 'primary' });
    setBottomTab('equations');
    setSaveDialogOpen(false);
    flashNotice(config.isRtl ? 'تم إنشاء نموذج معادلة جديد فارغ' : 'Started new custom equation');
    requestAnimationFrame(() => {
      eqInputRefs.current.primary_main?.focus();
    });
  };

  const handleOpenSaveDialog = () => {
    setSaveName(activeTemplate?.isCustom ? activeTemplate.name : config.title);
    setSaveDialogOpen(true);
  };

  const handleConfirmSaveModel = (e: React.FormEvent) => {
    e.preventDefault();
    const { nextList, saved } = upsertCustomStatModel(customTemplates, saveName, config);
    setCustomTemplates(nextList);
    setConfig((prev) => ({ ...prev, templateId: saved.id }));
    setSaveDialogOpen(false);
    flashNotice(
      config.isRtl
        ? `تم حفظ المعادلة "${saved.name}" في مكتبتك`
        : `Saved "${saved.name}" to your library`
    );
  };

  const handleDeleteCustomTemplate = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const nextList = removeCustomStatModel(customTemplates, id);
    setCustomTemplates(nextList);
    if (config.templateId === id) {
      setConfig(createStatModelConfig('ols_regression', nextList));
    }
    flashNotice(config.isRtl ? 'تم حذف المعادلة المحفوظة' : 'Deleted saved model');
  };

  const updateConfig = <K extends keyof StatModelConfig>(
    key: K,
    value: StatModelConfig[K]
  ) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const insertLatexSnippet = (snippet: string) => {
    if (focusedTarget.kind === 'step') {
      const targetStep = config.derivations.find((d) => d.id === focusedTarget.id);
      if (targetStep) {
        const el = eqInputRefs.current[`step_${targetStep.id}`];
        const start = el?.selectionStart ?? targetStep.latex.length;
        const end = el?.selectionEnd ?? targetStep.latex.length;
        const nextLatex =
          targetStep.latex.slice(0, start) + snippet + targetStep.latex.slice(end);
        handleDerivationChange(targetStep.id, { latex: nextLatex });
        requestAnimationFrame(() => {
          if (el) {
            el.focus();
            const pos = start + snippet.length;
            el.setSelectionRange(pos, pos);
          }
        });
        return;
      }
    }

    const el =
      eqInputRefs.current.primary_bar ?? eqInputRefs.current.primary_main ?? null;
    const start = el?.selectionStart ?? config.equation.length;
    const end = el?.selectionEnd ?? config.equation.length;
    const nextEq =
      config.equation.slice(0, start) + snippet + config.equation.slice(end);
    updateConfig('equation', nextEq);
    requestAnimationFrame(() => {
      if (el) {
        el.focus();
        const cursor = start + snippet.length;
        el.setSelectionRange(cursor, cursor);
      }
    });
  };

  // Equations / Derivations full CRUD
  const handleAddEquation = () => {
    const num = config.derivations.length + 1;
    const newId = `d_${Date.now().toString(36)}_${num}`;
    const newStep: StatDerivationStep = {
      id: newId,
      stepTitle: config.isRtl ? `معادلة ${num}` : `Equation ${num}`,
      latex: 'y = a + b x',
      note: config.isRtl ? 'وصف أو تفسير المعادلة' : 'Equation note or condition',
    };
    setConfig((prev) => ({
      ...prev,
      layoutMode:
        prev.layoutMode !== 'multi_equation_derivation' && prev.derivations.length >= 1
          ? 'multi_equation_derivation'
          : prev.layoutMode,
      derivations: [...prev.derivations, newStep],
    }));
    setBottomTab('equations');
    setFocusedTarget({ kind: 'step', id: newId });
    requestAnimationFrame(() => {
      eqInputRefs.current[`step_${newId}`]?.focus();
    });
  };

  const handleDuplicateEquation = (id: string) => {
    setConfig((prev) => {
      const idx = prev.derivations.findIndex((d) => d.id === id);
      if (idx === -1) return prev;
      const src = prev.derivations[idx];
      const copy: StatDerivationStep = {
        ...src,
        id: `d_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
        stepTitle: `${src.stepTitle} (${prev.isRtl ? 'نسخة' : 'Copy'})`,
      };
      const next = [...prev.derivations];
      next.splice(idx + 1, 0, copy);
      return {
        ...prev,
        layoutMode: 'multi_equation_derivation',
        derivations: next,
      };
    });
  };

  const handleMoveEquation = (idx: number, delta: -1 | 1) => {
    setConfig((prev) => {
      const target = idx + delta;
      if (target < 0 || target >= prev.derivations.length) return prev;
      const next = [...prev.derivations];
      const [moved] = next.splice(idx, 1);
      next.splice(target, 0, moved);
      return { ...prev, derivations: next };
    });
  };

  const handleDeleteEquation = (id: string) => {
    setConfig((prev) => ({
      ...prev,
      derivations: prev.derivations.filter((d) => d.id !== id),
    }));
    if (focusedTarget.kind === 'step' && focusedTarget.id === id) {
      setFocusedTarget({ kind: 'primary' });
    }
  };

  const handleSetAsPrimary = (latex: string) => {
    updateConfig('equation', latex);
    setFocusedTarget({ kind: 'primary' });
    flashNotice(config.isRtl ? 'تم تعيينها كمعادلة رئيسية' : 'Set as primary equation');
  };

  const handleDerivationChange = (
    id: string,
    patch: Partial<StatDerivationStep>
  ) => {
    setConfig((prev) => ({
      ...prev,
      derivations: prev.derivations.map((d) =>
        d.id === id ? { ...d, ...patch } : d
      ),
    }));
  };

  // Parameters CRUD
  const handleParamChange = (id: string, patch: Partial<StatParameter>) => {
    setConfig((prev) => ({
      ...prev,
      parameters: prev.parameters.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  };

  const handleAddParam = () => {
    const idx = config.parameters.length + 1;
    setConfig((prev) => ({
      ...prev,
      parameters: [
        ...prev.parameters,
        {
          id: `p_${Date.now()}_${idx}`,
          symbol: `x_${idx}`,
          name: prev.isRtl ? `متغير ${idx}` : `Predictor ${idx}`,
          interpretation: prev.isRtl ? 'وصف الأثر الإحصائي' : 'Model covariate impact',
          estimate: '0.00',
        },
      ],
    }));
  };

  const handleDeleteParam = (id: string) => {
    setConfig((prev) => ({
      ...prev,
      parameters: prev.parameters.filter((p) => p.id !== id),
    }));
  };

  // Metrics CRUD
  const handleMetricChange = (id: string, patch: Partial<StatMetric>) => {
    setConfig((prev) => ({
      ...prev,
      metrics: prev.metrics.map((m) => (m.id === id ? { ...m, ...patch } : m)),
    }));
  };

  const handleAddMetric = () => {
    const idx = config.metrics.length + 1;
    setConfig((prev) => ({
      ...prev,
      metrics: [
        ...prev.metrics,
        {
          id: `m_${Date.now()}_${idx}`,
          label: prev.isRtl ? `مؤشر ${idx}` : `Metric ${idx}`,
          value: '0.00',
        },
      ],
    }));
  };

  const handleDeleteMetric = (id: string) => {
    setConfig((prev) => ({
      ...prev,
      metrics: prev.metrics.filter((m) => m.id !== id),
    }));
  };

  // Curve data CRUD
  const handleCurvePointChange = (
    idx: number,
    field: 'label' | 'value' | 'secondary',
    raw: string
  ) => {
    setConfig((prev) => {
      const nextLabels = [...prev.curveData.labels];
      const nextValues = [...prev.curveData.values];
      const nextSec = prev.curveData.secondaryValues
        ? [...prev.curveData.secondaryValues]
        : undefined;
      if (field === 'label') {
        nextLabels[idx] = raw;
      } else if (field === 'value') {
        nextValues[idx] = Number(raw) || 0;
      } else if (field === 'secondary' && nextSec) {
        nextSec[idx] = Number(raw) || 0;
      }
      return {
        ...prev,
        curveData: {
          ...prev.curveData,
          labels: nextLabels,
          values: nextValues,
          secondaryValues: nextSec,
        },
      };
    });
  };

  const handleAddCurvePoint = () => {
    setConfig((prev) => {
      const n = prev.curveData.labels.length + 1;
      const last = prev.curveData.values[prev.curveData.values.length - 1] ?? 50;
      return {
        ...prev,
        curveData: {
          ...prev.curveData,
          labels: [...prev.curveData.labels, `x${n}`],
          values: [...prev.curveData.values, last],
          secondaryValues: prev.curveData.secondaryValues
            ? [
                ...prev.curveData.secondaryValues,
                prev.curveData.secondaryValues[prev.curveData.secondaryValues.length - 1] ?? last,
              ]
            : undefined,
        },
      };
    });
  };

  const handleRemoveCurvePoint = (idx: number) => {
    setConfig((prev) => {
      if (prev.curveData.labels.length <= 2) return prev;
      return {
        ...prev,
        curveData: {
          ...prev.curveData,
          labels: prev.curveData.labels.filter((_, i) => i !== idx),
          values: prev.curveData.values.filter((_, i) => i !== idx),
          secondaryValues: prev.curveData.secondaryValues?.filter((_, i) => i !== idx),
        },
      };
    });
  };

  const previewElements = useMemo(() => {
    let counter = 0;
    return buildStatModelFromConfig(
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
    const maxZ = activeSlide.elements.reduce(
      (acc, el) => Math.max(acc, el.zIndex),
      10
    );
    const created = buildStatModelFromConfig(
      config,
      presentation.theme,
      presentation.dimensions,
      maxZ + 1
    );
    onInsertElements(
      created,
      `Inserted "${activeTemplate?.name || config.title}" (${created.length} editable elements).`
    );
    onClose();
  };

  const handleInsertNewSlide = () => {
    const created = buildStatModelFromConfig(
      config,
      presentation.theme,
      presentation.dimensions,
      10
    );
    onInsertAsNewSlide(config.title || activeTemplate?.name || 'LaTeX Equations', created);
    onClose();
  };

  const focusedLabel =
    focusedTarget.kind === 'step'
      ? config.derivations.find((d) => d.id === focusedTarget.id)?.stepTitle || 'Equation'
      : 'Primary Equation';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
      <div className="w-full max-w-[1380px] h-[93vh] rounded-3xl bg-[#faf9f9] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between gap-4 px-6 py-3 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#4F46E5] text-white flex items-center justify-center shrink-0">
              <Sigma className="w-4.5 h-4.5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white truncate">
                LaTeX &amp; Statistical Model Studio
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate tabular-nums">
                {allTemplates.length} models ({customTemplates.length} custom saved) · Write, edit, add &amp; save LaTeX equations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleNewBlankEquation}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-xs font-semibold text-[#4F46E5] dark:text-indigo-300 transition-colors whitespace-nowrap shrink-0"
              title="Start writing a brand new equation model"
            >
              <FilePlus2 className="w-3.5 h-3.5" />
              New Equation
            </button>

            <button
              onClick={handleOpenSaveDialog}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              title="Save current equation/model to your library"
            >
              <BookmarkPlus className="w-3.5 h-3.5" />
              Save Model
            </button>

            <div className="flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800">
              <button
                onClick={() => updateConfig('isRtl', false)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  !config.isRtl
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                LTR
              </button>
              <button
                onClick={() => updateConfig('isRtl', true)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  config.isRtl
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                عربي RTL
              </button>
            </div>

            {activeTemplate && (
              <button
                onClick={() => applyTemplate(config.templateId)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                title="Reset to template defaults"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Close LaTeX & Statistical Model Studio"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Inline Save Custom Model Form */}
        {saveDialogOpen && (
          <form
            onSubmit={handleConfirmSaveModel}
            className="px-6 py-2.5 bg-indigo-50 dark:bg-indigo-950/50 border-b border-indigo-200 dark:border-indigo-900 flex flex-wrap items-center gap-3 shrink-0"
          >
            <span className="text-xs font-semibold text-indigo-900 dark:text-indigo-200">
              {activeTemplate?.isCustom ? 'Update / Save Custom Model:' : 'Save as New Custom Model:'}
            </span>
            <input
              value={saveName}
              onChange={(e) => setSaveName(e.target.value)}
              placeholder="Model or equation name..."
              dir={config.isRtl ? 'rtl' : 'ltr'}
              autoFocus
              className="flex-1 min-w-[200px] h-8 px-3 rounded-lg border border-indigo-300 dark:border-indigo-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-[#4F46E5]"
            />
            <button
              type="submit"
              className="px-3.5 h-8 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-semibold whitespace-nowrap"
            >
              Save to Library
            </button>
            <button
              type="button"
              onClick={() => setSaveDialogOpen(false)}
              className="px-3 h-8 rounded-lg text-xs text-slate-600 dark:text-slate-300 hover:bg-white/70"
            >
              Cancel
            </button>
          </form>
        )}

        {/* Inline Save Confirmation Notice */}
        {saveNotice && !saveDialogOpen && (
          <div className="px-6 py-1.5 bg-emerald-50 dark:bg-emerald-950/50 border-b border-emerald-200 dark:border-emerald-900 text-xs font-medium text-emerald-800 dark:text-emerald-200 flex items-center gap-2 shrink-0">
            <Check className="w-3.5 h-3.5" />
            <span>{saveNotice}</span>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
          {/* Left Panel */}
          <aside className="w-full lg:w-[360px] shrink-0 bg-white dark:bg-slate-900 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 flex flex-col min-h-0">
            <div className="p-3 border-b border-slate-200 dark:border-slate-800 shrink-0">
              <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
                <button
                  onClick={() => setLeftTab('models')}
                  className={`py-1.5 px-3 rounded-md text-xs font-medium transition-colors whitespace-nowrap tabular-nums ${
                    leftTab === 'models'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  Models ({allTemplates.length})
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
                  Style &amp; Layout
                </button>
              </div>
            </div>

            {leftTab === 'models' ? (
              <div className="flex-1 min-h-0 flex flex-col">
                <div className="p-3 space-y-2 border-b border-slate-100 dark:border-slate-800 shrink-0">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search equations (OLS, ANOVA, Bayes, عربي)..."
                      className="w-full h-8 pl-8 pr-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-[#4F46E5]"
                    />
                  </div>
                  <div className="flex items-center gap-1 overflow-x-auto pb-1">
                    {CATEGORIES.map((cat) => {
                      const count =
                        cat === 'Custom Saved' ? customTemplates.length : undefined;
                      return (
                        <button
                          key={cat}
                          onClick={() => setCategory(cat)}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors tabular-nums ${
                            category === cat
                              ? 'bg-slate-900 text-white dark:bg-indigo-400 dark:text-slate-950'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                          }`}
                        >
                          {cat}
                          {count !== undefined ? ` (${count})` : ''}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-3 space-y-2">
                  {filteredTemplates.length === 0 ? (
                    <div className="py-10 px-4 text-center space-y-2">
                      <div className="text-xs text-slate-500">
                        {category === 'Custom Saved'
                          ? 'No saved custom equations yet. Write an equation and click "Save Model".'
                          : `No models match "${query}".`}
                      </div>
                      <button
                        onClick={handleNewBlankEquation}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#4F46E5] text-white text-xs font-medium"
                      >
                        <Plus className="w-3.5 h-3.5" /> Create New Equation
                      </button>
                    </div>
                  ) : (
                    filteredTemplates.map((tpl) => {
                      const active = tpl.id === config.templateId;
                      return (
                        <button
                          key={tpl.id}
                          onClick={() => applyTemplate(tpl.id)}
                          className={`w-full text-left p-2.5 rounded-xl border transition-colors ${
                            active
                              ? 'border-[#4F46E5] bg-indigo-50/70 dark:bg-indigo-950/30 dark:border-indigo-400'
                              : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-xs font-semibold text-slate-900 dark:text-white leading-snug">
                              {tpl.name}
                            </span>
                            <div className="flex items-center gap-1 shrink-0">
                              {tpl.isCustom && (
                                <span
                                  onClick={(e) => handleDeleteCustomTemplate(e, tpl.id)}
                                  className="w-5 h-5 rounded inline-flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                                  title="Delete saved model"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </span>
                              )}
                              {active && (
                                <Check className="w-4 h-4 text-[#4F46E5] dark:text-indigo-400 shrink-0" />
                              )}
                            </div>
                          </div>
                          <div
                            className="mt-1.5 px-2 py-1 rounded-md bg-slate-50 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700 text-xs font-serif italic text-slate-800 dark:text-slate-100 truncate"
                            title={tpl.config.equation}
                          >
                            {formatLatexToUnicode(tpl.config.equation)}
                          </div>
                          <div className="mt-1.5 flex items-center gap-1.5 text-[10px] text-slate-500 dark:text-slate-400 tabular-nums">
                            <span>{tpl.isCustom ? 'Saved Custom' : tpl.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>{tpl.config.derivations.length} eqs</span>
                            <span aria-hidden="true">·</span>
                            <span>{tpl.config.parameters.length} params</span>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
                {/* Titles & Interpretation */}
                <div className="space-y-2">
                  <div className="font-semibold text-slate-900 dark:text-white">
                    Headings &amp; Statistical Note
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-500 mb-1">Model Title</label>
                    <input
                      value={config.title}
                      onChange={(e) => updateConfig('title', e.target.value)}
                      dir={config.isRtl ? 'rtl' : 'ltr'}
                      className="w-full h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-500 mb-1">Hypothesis / Subtitle</label>
                    <input
                      value={config.subtitle}
                      onChange={(e) => updateConfig('subtitle', e.target.value)}
                      dir={config.isRtl ? 'rtl' : 'ltr'}
                      className="w-full h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-500 mb-1">Category Badge</label>
                    <input
                      value={config.badgeText}
                      onChange={(e) => updateConfig('badgeText', e.target.value)}
                      dir={config.isRtl ? 'rtl' : 'ltr'}
                      className="w-full h-7 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[11px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-500 mb-1">Interpretation Footnote</label>
                    <textarea
                      value={config.footnote}
                      onChange={(e) => updateConfig('footnote', e.target.value)}
                      dir={config.isRtl ? 'rtl' : 'ltr'}
                      rows={2}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[11px]"
                    />
                  </div>
                </div>

                {/* Palettes & Geometry */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900 dark:text-white">
                      Academic Theme &amp; Geometry
                    </span>
                    <input
                      type="color"
                      value={config.customAccent || '#4F46E5'}
                      onChange={(e) => updateConfig('customAccent', e.target.value)}
                      title="Custom Accent Color"
                      className="w-6 h-6 rounded border border-slate-200 cursor-pointer"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {STAT_PALETTES.map((pal) => {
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
                              ? 'border-[#4F46E5] bg-indigo-50/70 dark:bg-indigo-950/30 dark:border-indigo-400'
                              : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-center gap-1 mb-1">
                            <span
                              className="w-3 h-3 rounded-xs border border-slate-300"
                              style={{ backgroundColor: pal.cardBg }}
                            />
                            <span
                              className="w-3 h-3 rounded-xs"
                              style={{ backgroundColor: pal.accent }}
                            />
                            <span
                              className="w-3 h-3 rounded-xs"
                              style={{ backgroundColor: pal.metricAccent }}
                            />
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
                        <span>Formula Size</span>
                        <span className="font-semibold">{config.equationFontSize}pt</span>
                      </div>
                      <input
                        type="range"
                        min={16}
                        max={42}
                        step={1}
                        value={config.equationFontSize}
                        onChange={(e) => updateConfig('equationFontSize', Number(e.target.value))}
                        className="w-full accent-[#4F46E5]"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-300 mb-1 tabular-nums">
                        <span>Body Size</span>
                        <span className="font-semibold">{config.bodyFontSize}pt</span>
                      </div>
                      <input
                        type="range"
                        min={9}
                        max={15}
                        step={1}
                        value={config.bodyFontSize}
                        onChange={(e) => updateConfig('bodyFontSize', Number(e.target.value))}
                        className="w-full accent-[#4F46E5]"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-300 mb-1 tabular-nums">
                        <span>Corner Radius</span>
                        <span className="font-semibold">{config.cornerRadius}px</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={24}
                        step={2}
                        value={config.cornerRadius}
                        onChange={(e) => updateConfig('cornerRadius', Number(e.target.value))}
                        className="w-full accent-[#4F46E5]"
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
                        className="w-full accent-[#4F46E5]"
                      />
                    </div>
                  </div>
                </div>

                {/* Companion Plot Options */}
                {config.layoutMode === 'model_with_curve' && (
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                    <div className="font-semibold text-slate-900 dark:text-white">
                      Companion Curve / Chart
                    </div>
                    <input
                      value={config.curveData.title}
                      onChange={(e) =>
                        updateConfig('curveData', { ...config.curveData, title: e.target.value })
                      }
                      dir={config.isRtl ? 'rtl' : 'ltr'}
                      className="w-full h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[11px]"
                    />
                    <div className="grid grid-cols-3 gap-1">
                      {(['area', 'line', 'bar'] as const).map((ct) => (
                        <button
                          key={ct}
                          onClick={() =>
                            updateConfig('curveData', { ...config.curveData, chartType: ct })
                          }
                          className={`py-1 rounded text-[11px] font-medium capitalize ${
                            config.curveData.chartType === ct
                              ? 'bg-[#4F46E5] text-white'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {ct}
                        </button>
                      ))}
                    </div>
                    {config.curveData.chartType !== 'bar' && (
                      <label className="flex items-center justify-between py-1 cursor-pointer">
                        <span className="text-[11px] text-slate-700 dark:text-slate-300">
                          Smooth Bezier Curve
                        </span>
                        <input
                          type="checkbox"
                          checked={config.curveData.smoothCurve}
                          onChange={(e) =>
                            updateConfig('curveData', {
                              ...config.curveData,
                              smoothCurve: e.target.checked,
                            })
                          }
                          className="w-4 h-4 accent-[#4F46E5] rounded"
                        />
                      </label>
                    )}
                  </div>
                )}

                {/* Display Toggles */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                  <div className="font-semibold text-slate-900 dark:text-white">
                    Slide Block Visibility
                  </div>
                  {(
                    [
                      ['showBadge', 'Show Category Pill Badge'],
                      ['showKpiStrip', 'Show Summary Metrics Strip'],
                      ['showParameters', 'Show Parameter Definitions'],
                      ['showFootnote', 'Show Interpretation Footnote'],
                      ['showCompanionPlot', 'Show Companion Curve / Chart'],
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
                        className="w-4 h-4 accent-[#4F46E5] rounded"
                      />
                    </label>
                  ))}
                </div>
              </div>
            )}
          </aside>

          {/* Right Pane */}
          <main className="flex-1 min-w-0 flex flex-col overflow-hidden bg-[#f5f6f8] dark:bg-slate-950">
            {/* Top Layout Mode & Palette Bar */}
            <div className="px-4 py-2 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 overflow-x-auto">
                {LAYOUT_MODES.map((lm) => (
                  <button
                    key={lm.id}
                    onClick={() => updateConfig('layoutMode', lm.id)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      config.layoutMode === lm.id
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                    }`}
                  >
                    {lm.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                {STAT_PALETTES.map((pal) => (
                  <button
                    key={pal.id}
                    onClick={() => {
                      updateConfig('paletteId', pal.id);
                      updateConfig('customAccent', undefined);
                    }}
                    title={pal.name}
                    className={`w-5 h-5 rounded-full border-2 transition-transform ${
                      config.paletteId === pal.id
                        ? 'border-slate-900 dark:border-white scale-110'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                    style={{ backgroundColor: pal.accent }}
                  />
                ))}
              </div>
            </div>

            {/* Always-Visible Primary LaTeX Composer & Quick-Symbol Toolbar */}
            <div className="px-4 py-2.5 bg-white dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 space-y-2 shrink-0">
              <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2">
                <div className="flex-1 flex items-center gap-2 min-w-0">
                  <span className="text-[11px] font-semibold text-[#4F46E5] dark:text-indigo-300 whitespace-nowrap shrink-0">
                    LaTeX
                  </span>
                  <input
                    ref={(el) => {
                      eqInputRefs.current.primary_bar = el;
                      eqInputRefs.current.primary_main = el;
                    }}
                    value={config.equation}
                    onFocus={() => setFocusedTarget({ kind: 'primary' })}
                    onChange={(e) => updateConfig('equation', e.target.value)}
                    placeholder="Type LaTeX equation, e.g. \hat{y} = \beta_0 + \beta_1 x + \varepsilon"
                    spellCheck={false}
                    className="flex-1 min-w-0 h-8 px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-xs text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-[#4F46E5]"
                  />
                </div>
                <div
                  className="md:max-w-[280px] h-8 px-3 rounded-lg bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/70 dark:border-indigo-900 flex items-center font-serif italic text-xs text-indigo-950 dark:text-indigo-200 truncate"
                  title="Live formatted preview"
                >
                  {formatLatexToUnicode(config.equation) || '—'}
                </div>
              </div>

              <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
                <span className="text-[10px] text-slate-500 whitespace-nowrap mr-1 shrink-0">
                  Insert into <strong className="text-slate-700 dark:text-slate-200">{focusedLabel}</strong>:
                </span>
                {LATEX_QUICK_SYMBOLS.map((sym) => (
                  <button
                    key={sym.label}
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => insertLatexSnippet(sym.snippet)}
                    title={`${sym.title}: ${sym.snippet}`}
                    className="px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-indigo-50 hover:border-indigo-300 dark:hover:bg-indigo-950/50 text-[11px] font-serif text-slate-800 dark:text-slate-200 whitespace-nowrap shrink-0"
                  >
                    {sym.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Slide SVG Preview */}
            <div className="px-4 pt-3 pb-2 flex-1 min-h-[210px] flex flex-col items-center justify-center overflow-hidden">
              <div
                className="w-full max-w-[740px] aspect-video rounded-2xl border border-slate-200 dark:border-slate-800 bg-white shadow-sm overflow-hidden"
                dangerouslySetInnerHTML={{ __html: previewSvg }}
              />
            </div>

            {/* Bottom Interactive Editor: Equations (default), Parameters, KPIs, Curve Data */}
            <div className="h-[225px] shrink-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
              <div className="px-4 py-1.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 overflow-x-auto">
                  {(
                    [
                      ['equations', `Equations (${config.derivations.length})`],
                      ['parameters', `Parameters (${config.parameters.length})`],
                      ['metrics', `KPIs (${config.metrics.length})`],
                      ['curve', `Curve Data (${config.curveData.labels.length})`],
                    ] as const
                  ).map(([tId, label]) => (
                    <button
                      key={tId}
                      onClick={() => setBottomTab(tId)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors tabular-nums whitespace-nowrap ${
                        bottomTab === tId
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {bottomTab === 'equations' && (
                  <button
                    onClick={handleAddEquation}
                    disabled={config.derivations.length >= 8}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] disabled:opacity-40 text-xs font-medium text-white transition-colors whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Equation
                  </button>
                )}
                {bottomTab === 'parameters' && (
                  <button
                    onClick={handleAddParam}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 text-xs font-medium text-[#4F46E5] dark:text-indigo-300 transition-colors whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Parameter
                  </button>
                )}
                {bottomTab === 'metrics' && (
                  <button
                    onClick={handleAddMetric}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 text-xs font-medium text-[#4F46E5] dark:text-indigo-300 transition-colors whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add KPI
                  </button>
                )}
                {bottomTab === 'curve' && (
                  <button
                    onClick={handleAddCurvePoint}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 text-xs font-medium text-[#4F46E5] dark:text-indigo-300 transition-colors whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Point
                  </button>
                )}
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-2">
                {bottomTab === 'equations' && (
                  <div className="space-y-2">
                    {config.derivations.length === 0 ? (
                      <div className="py-6 text-center text-xs text-slate-500">
                        No extra equations yet. Click <strong>+ Add Equation</strong> to stack or build a 2-column equation sheet.
                      </div>
                    ) : (
                      config.derivations.map((d, idx) => (
                        <div
                          key={d.id}
                          className={`p-2 rounded-xl border space-y-1.5 transition-colors ${
                            focusedTarget.kind === 'step' && focusedTarget.id === d.id
                              ? 'border-[#4F46E5] bg-indigo-50/40 dark:bg-indigo-950/20'
                              : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40'
                          }`}
                        >
                          <div className="flex flex-wrap md:flex-nowrap items-center gap-1.5">
                            <input
                              value={d.stepTitle}
                              onChange={(e) =>
                                handleDerivationChange(d.id, { stepTitle: e.target.value })
                              }
                              dir={config.isRtl ? 'rtl' : 'ltr'}
                              placeholder="Step / Title"
                              className="w-36 h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold"
                            />
                            <input
                              ref={(el) => {
                                eqInputRefs.current[`step_${d.id}`] = el;
                              }}
                              value={d.latex}
                              onFocus={() => setFocusedTarget({ kind: 'step', id: d.id })}
                              onChange={(e) => handleDerivationChange(d.id, { latex: e.target.value })}
                              placeholder="Write LaTeX formula..."
                              spellCheck={false}
                              className="flex-1 min-w-[180px] h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-[11px]"
                            />
                            <input
                              value={d.note}
                              onChange={(e) => handleDerivationChange(d.id, { note: e.target.value })}
                              dir={config.isRtl ? 'rtl' : 'ltr'}
                              placeholder="Note"
                              className="w-44 h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px]"
                            />
                            <button
                              onClick={() => handleSetAsPrimary(d.latex)}
                              title="Use as primary equation"
                              className="w-6 h-6 rounded inline-flex items-center justify-center text-slate-500 hover:text-amber-600 hover:bg-amber-50"
                            >
                              <Star className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => handleMoveEquation(idx, -1)}
                              disabled={idx === 0}
                              title="Move up"
                              className="w-6 h-6 rounded inline-flex items-center justify-center text-slate-500 hover:bg-slate-200 disabled:opacity-30"
                            >
                              <ArrowUp className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => handleMoveEquation(idx, 1)}
                              disabled={idx === config.derivations.length - 1}
                              title="Move down"
                              className="w-6 h-6 rounded inline-flex items-center justify-center text-slate-500 hover:bg-slate-200 disabled:opacity-30"
                            >
                              <ArrowDown className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => handleDuplicateEquation(d.id)}
                              disabled={config.derivations.length >= 8}
                              title="Duplicate equation"
                              className="w-6 h-6 rounded inline-flex items-center justify-center text-slate-500 hover:bg-slate-200 disabled:opacity-30"
                            >
                              <Copy className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => handleDeleteEquation(d.id)}
                              title="Delete equation"
                              className="w-6 h-6 rounded inline-flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                          <div className="px-2 text-[11px] font-serif italic text-indigo-700 dark:text-indigo-300 truncate">
                            {formatLatexToUnicode(d.latex) || '—'}
                          </div>
                        </div>
                      ))
                    )}
                    {config.derivations.length > 4 && (
                      <div className="text-[10px] text-slate-500">
                        Multi-Equation layout automatically switches to a 2-column grid when showing 5–8 equations.
                      </div>
                    )}
                  </div>
                )}

                {bottomTab === 'parameters' && (
                  <div className="space-y-1.5">
                    {config.parameters.map((p) => (
                      <div key={p.id} className="grid grid-cols-12 gap-2 items-center">
                        <input
                          value={p.symbol}
                          onChange={(e) => handleParamChange(p.id, { symbol: e.target.value })}
                          placeholder="Symbol"
                          className="col-span-2 h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-center"
                        />
                        <input
                          value={p.name}
                          onChange={(e) => handleParamChange(p.id, { name: e.target.value })}
                          dir={config.isRtl ? 'rtl' : 'ltr'}
                          placeholder="Parameter Name"
                          className="col-span-3 h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                        />
                        <input
                          value={p.interpretation}
                          onChange={(e) =>
                            handleParamChange(p.id, { interpretation: e.target.value })
                          }
                          dir={config.isRtl ? 'rtl' : 'ltr'}
                          placeholder="Interpretation"
                          className="col-span-4 h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                        />
                        <input
                          value={p.estimate}
                          onChange={(e) => handleParamChange(p.id, { estimate: e.target.value })}
                          placeholder="Estimate"
                          className="col-span-2 h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs tabular-nums"
                        />
                        <button
                          onClick={() => handleDeleteParam(p.id)}
                          className="col-span-1 h-7 rounded inline-flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                          title="Delete parameter"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {bottomTab === 'metrics' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {config.metrics.map((m) => (
                      <div
                        key={m.id}
                        className="flex items-center gap-2 p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40"
                      >
                        <input
                          value={m.label}
                          onChange={(e) => handleMetricChange(m.id, { label: e.target.value })}
                          dir={config.isRtl ? 'rtl' : 'ltr'}
                          placeholder="Label"
                          className="flex-1 h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                        />
                        <input
                          value={m.value}
                          onChange={(e) => handleMetricChange(m.id, { value: e.target.value })}
                          placeholder="Value"
                          className="w-28 h-7 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold tabular-nums text-center"
                        />
                        <button
                          onClick={() => handleDeleteMetric(m.id)}
                          className="w-7 h-7 rounded inline-flex items-center justify-center text-slate-400 hover:text-rose-600"
                          title="Delete KPI"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {bottomTab === 'curve' && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {config.curveData.labels.map((lbl, idx) => (
                      <div
                        key={idx}
                        className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 space-y-1"
                      >
                        <div className="flex items-center gap-1">
                          <input
                            value={lbl}
                            onChange={(e) => handleCurvePointChange(idx, 'label', e.target.value)}
                            className="flex-1 min-w-0 h-6 px-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] font-medium"
                          />
                          {config.curveData.labels.length > 2 && (
                            <button
                              onClick={() => handleRemoveCurvePoint(idx)}
                              className="w-5 h-5 rounded inline-flex items-center justify-center text-slate-400 hover:text-rose-600"
                              title="Delete point"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                        <div className="flex items-center gap-1">
                          <input
                            type="number"
                            value={config.curveData.values[idx] ?? 0}
                            onChange={(e) => handleCurvePointChange(idx, 'value', e.target.value)}
                            className="w-full h-6 px-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] tabular-nums"
                          />
                          {config.curveData.secondaryValues && (
                            <input
                              type="number"
                              value={config.curveData.secondaryValues[idx] ?? 0}
                              onChange={(e) =>
                                handleCurvePointChange(idx, 'secondary', e.target.value)
                              }
                              className="w-full h-6 px-1.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] tabular-nums"
                            />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </main>
        </div>

        {/* Footer */}
        <footer className="px-6 py-2.5 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            <span className="font-medium text-slate-800 dark:text-slate-200">
              {activeTemplate?.name || config.title}
            </span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>{config.derivations.length} equations</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>{previewElements.length} slide elements</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              Cancel
            </button>
            <button
              onClick={handleInsertNewSlide}
              className="px-4 py-1.5 rounded-xl border border-[#4F46E5] text-[#4F46E5] dark:border-indigo-400 dark:text-indigo-300 text-xs font-semibold hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition-colors whitespace-nowrap shrink-0"
            >
              Insert as New Slide
            </button>
            <button
              onClick={handleInsertOnSlide}
              className="px-5 py-1.5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              Insert onto Slide
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
};
