import React, { useMemo, useState } from 'react';
import { Plus, Search, Sigma, X } from 'lucide-react';
import {
  EQUATION_CATEGORIES,
  EQUATION_PRESETS,
  EquationCategory,
  formatLatexToUnicode,
} from '../core/mathRenderer';

interface EquationLibraryModalProps {
  onInsertEquation: (latex: string, label?: string) => void;
  onClose: () => void;
}

export const EquationLibraryModal: React.FC<EquationLibraryModalProps> = ({
  onInsertEquation,
  onClose,
}) => {
  const [category, setCategory] = useState<EquationCategory>('All');
  const [query, setQuery] = useState('');
  const [customLatex, setCustomLatex] = useState('\\hat{\\beta} = (X^T X)^{-1} X^T y');

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: EQUATION_PRESETS.length };
    for (const eq of EQUATION_PRESETS) {
      map[eq.category] = (map[eq.category] || 0) + 1;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EQUATION_PRESETS.filter((eq) => {
      if (category !== 'All' && eq.category !== category) return false;
      if (!q) return true;
      return (
        eq.label.toLowerCase().includes(q) ||
        eq.category.toLowerCase().includes(q) ||
        (eq.description ?? '').toLowerCase().includes(q) ||
        eq.latex.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-5xl max-h-[88vh] rounded-[28px] bg-[#faf9f9] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0b57d0]/10 border border-[#0b57d0]/25 flex items-center justify-center">
              <Sigma className="w-5 h-5 text-[#0b57d0] dark:text-sky-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Equations &amp; Scientific Formulas Library
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {EQUATION_PRESETS.length} ready formulas across Math, Linear Algebra, Statistics, Physics, Chemistry, AI/ML, Finance &amp; Biology
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full inline-flex items-center justify-center text-slate-500 hover:text-black dark:hover:text-white hover:bg-[#f2f0f0] dark:hover:bg-slate-800"
            aria-label="Close Equations Library"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Custom LaTeX Builder */}
        <div className="px-6 py-3 bg-white dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-stretch md:items-center gap-3">
          <div className="flex-1 space-y-1">
            <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              Custom LaTeX Formula
            </div>
            <input
              value={customLatex}
              onChange={(e) => setCustomLatex(e.target.value)}
              placeholder="e.g. \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}"
              className="w-full h-9 px-3.5 rounded-xl bg-[#f2f0f0] dark:bg-slate-800 text-xs font-mono text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-[#0b57d0]"
            />
          </div>
          <div className="md:w-72 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex flex-col justify-center">
            <span className="text-[10px] text-slate-500 dark:text-slate-400">Live Preview</span>
            <span className="text-sm font-serif text-[#0b57d0] dark:text-sky-400 truncate">
              {formatLatexToUnicode(customLatex) || '—'}
            </span>
          </div>
          <button
            onClick={() => {
              if (!customLatex.trim()) return;
              onInsertEquation(customLatex.trim(), 'Custom Equation');
              onClose();
            }}
            className="px-4 h-10 rounded-full bg-[#0b57d0] hover:bg-[#0846ad] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            Insert Custom
          </button>
        </div>

        {/* Search & Field Filter Tabs */}
        <div className="px-6 py-3 bg-white dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 space-y-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search formulas (e.g., Bayes, Softmax, Schrödinger, NPV, Gibbs, BMI, Eigenvalue)..."
              className="w-full h-9 pl-10 pr-4 rounded-full bg-[#f2f0f0] dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-[#0b57d0]"
            />
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {EQUATION_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3 h-7 rounded-full text-[11px] font-medium whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-colors ${
                  category === cat
                    ? 'bg-slate-900 text-white dark:bg-sky-400 dark:text-slate-950'
                    : 'bg-[#f2f0f0] dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-[#e5e2e2] dark:hover:bg-slate-700'
                }`}
              >
                <span>{cat}</span>
                <span className="opacity-70 tabular-nums text-[10px]">{counts[cat] ?? 0}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Formula Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-xs text-slate-500">
              No equations match your filter. Try a different keyword or category.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filtered.map((eq) => (
                <button
                  key={`${eq.category}-${eq.label}`}
                  onClick={() => {
                    onInsertEquation(eq.latex, eq.label);
                    onClose();
                  }}
                  className="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-[#0b57d0] dark:hover:border-sky-400 transition-colors flex flex-col justify-between gap-2.5 group"
                >
                  <div className="space-y-1 w-full">
                    <div className="flex items-center justify-between gap-2 text-[10px] text-slate-500 dark:text-slate-400">
                      <span className="truncate">{eq.category}</span>
                      <span className="opacity-0 group-hover:opacity-100 text-[#0b57d0] dark:text-sky-400 font-semibold transition-opacity">
                        + Insert
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                      {eq.label}
                    </h3>
                  </div>
                  <div className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 text-center font-serif text-[15px] text-[#0b57d0] dark:text-sky-300 truncate">
                    {formatLatexToUnicode(eq.latex)}
                  </div>
                  {eq.description && (
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                      {eq.description}
                    </p>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
