import React, { useMemo, useState } from 'react';
import { Check, LayoutGrid, Plus, Search, X } from 'lucide-react';
import {
  buildInfographicElements,
  INFOGRAPHIC_CATALOG,
  INFOGRAPHIC_PALETTES,
  InfographicCategory,
  InfographicItem,
  InfographicKind,
} from '../core/infographicEngine';
import { renderSlideToSvg } from '../core/exportEngine';
import { Presentation, Slide, SlideElement } from '../core/types';

interface InfographicStudioModalProps {
  presentation: Presentation;
  activeSlide: Slide;
  onInsertElements: (elements: SlideElement[], replaceTitle?: boolean) => void;
  onClose: () => void;
}

const CATEGORIES: ('All' | InfographicCategory)[] = [
  'All',
  'Strategy',
  'Metrics',
  'Process',
  'Compare',
  'Team',
];

export const InfographicStudioModal: React.FC<InfographicStudioModalProps> = ({
  presentation,
  activeSlide,
  onInsertElements,
  onClose,
}) => {
  const [selectedKind, setSelectedKind] = useState<InfographicKind>('kpi_row');
  const [category, setCategory] = useState<'All' | InfographicCategory>('All');
  const [query, setQuery] = useState('');
  const [isRtl, setIsRtl] = useState(false);
  const [paletteId, setPaletteId] = useState<string>(INFOGRAPHIC_PALETTES[0].id);

  const spec = useMemo(
    () => INFOGRAPHIC_CATALOG.find((c) => c.id === selectedKind) ?? INFOGRAPHIC_CATALOG[0],
    [selectedKind]
  );

  const filteredCatalog = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INFOGRAPHIC_CATALOG.filter((entry) => {
      if (category !== 'All' && entry.category !== category) return false;
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.titleAr.toLowerCase().includes(q) ||
        entry.subtitle.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const [heading, setHeading] = useState<string>(spec.defaultHeadingEn);
  const [items, setItems] = useState<InfographicItem[]>(() => spec.itemsEn.map((it) => ({ ...it })));

  const selectSpec = (kind: InfographicKind, rtl = isRtl) => {
    const next = INFOGRAPHIC_CATALOG.find((c) => c.id === kind) ?? INFOGRAPHIC_CATALOG[0];
    setSelectedKind(kind);
    setHeading(rtl ? next.defaultHeadingAr : next.defaultHeadingEn);
    setItems((rtl ? next.itemsAr : next.itemsEn).map((it) => ({ ...it })));
  };

  const handleToggleLang = (rtl: boolean) => {
    setIsRtl(rtl);
    setHeading(rtl ? spec.defaultHeadingAr : spec.defaultHeadingEn);
    setItems((rtl ? spec.itemsAr : spec.itemsEn).map((it) => ({ ...it })));
  };

  const palette = useMemo(
    () => INFOGRAPHIC_PALETTES.find((p) => p.id === paletteId) ?? INFOGRAPHIC_PALETTES[0],
    [paletteId]
  );

  const { width, height } = presentation.dimensions;

  const previewSvg = useMemo(() => {
    const generated = buildInfographicElements(selectedKind, {
      canvasWidth: width,
      canvasHeight: height,
      heading,
      items,
      palette,
      isRtl,
      baseZIndex: 10,
      makeId: (() => {
        let i = 0;
        return (prefix: string) => `prev_${prefix}_${i++}`;
      })(),
    });
    const fakeSlide: Slide = {
      ...activeSlide,
      backgroundColor: '#FFFFFF',
      backgroundGradient: undefined,
      backgroundImageUrl: undefined,
      elements: generated,
      inkStrokes: [],
    };
    return renderSlideToSvg(fakeSlide, presentation);
  }, [selectedKind, width, height, heading, items, palette, isRtl, activeSlide, presentation]);

  const handleUpdateItem = (index: number, field: keyof InfographicItem, val: string) => {
    setItems((prev) => prev.map((it, idx) => (idx === index ? { ...it, [field]: val } : it)));
  };

  const handleInsert = () => {
    const maxZ = activeSlide.elements.reduce((acc, el) => Math.max(acc, el.zIndex), 10);
    const created = buildInfographicElements(selectedKind, {
      canvasWidth: width,
      canvasHeight: height,
      heading,
      items,
      palette,
      isRtl,
      baseZIndex: maxZ + 1,
    });
    onInsertElements(created);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs p-4">
      <div className="w-full max-w-6xl max-h-[92vh] rounded-3xl bg-[#faf9f9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <LayoutGrid className="w-5 h-5 text-[#0b57d0] dark:text-sky-400 shrink-0" />
            <div className="min-w-0">
              <h2 className="text-[17px] font-semibold text-slate-900 dark:text-white truncate">
                Diagram &amp; Infographic Studio
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {INFOGRAPHIC_CATALOG.length} editable vector objects · Strategy, Metrics, Process, Compare &amp; Team
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800">
              <button
                onClick={() => handleToggleLang(false)}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  !isRtl
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                English LTR
              </button>
              <button
                onClick={() => handleToggleLang(true)}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  isRtl
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                العربية RTL
              </button>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 inline-flex items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
              aria-label="Close Diagram Studio"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden min-h-0">
          {/* Left: Filterable Template Picker */}
          <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 flex flex-col min-h-0 bg-white/60 dark:bg-slate-900/40">
            <div className="p-3.5 space-y-2.5 border-b border-slate-200 dark:border-slate-800 shrink-0">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search diagrams (SWOT, OKR, Org...)"
                  className="w-full h-8 pl-8 pr-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-[#0b57d0]/30"
                />
              </div>
              <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                      category === cat
                        ? 'bg-[#0b57d0] text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-3.5 space-y-2">
              {filteredCatalog.length === 0 && (
                <div className="py-8 text-center text-xs text-slate-500">
                  No diagrams match &ldquo;{query}&rdquo;.
                </div>
              )}
              {filteredCatalog.map((entry) => {
                const active = entry.id === selectedKind;
                return (
                  <button
                    key={entry.id}
                    onClick={() => selectSpec(entry.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition-colors ${
                      active
                        ? 'bg-[#e8f0fe] dark:bg-sky-950/50 border-[#0b57d0] dark:border-sky-500 text-slate-900 dark:text-white'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold truncate">
                        {isRtl ? entry.titleAr : entry.title}
                      </span>
                      {active ? (
                        <Check className="w-3.5 h-3.5 text-[#0b57d0] dark:text-sky-400 shrink-0" />
                      ) : (
                        <span className="text-[10px] text-slate-400 shrink-0">{entry.category}</span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                      {entry.subtitle}
                    </p>
                  </button>
                );
              })}

              <div className="pt-3 mt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 px-1">
                  Color Palette
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {INFOGRAPHIC_PALETTES.map((pal) => {
                    const active = pal.id === paletteId;
                    return (
                      <button
                        key={pal.id}
                        onClick={() => setPaletteId(pal.id)}
                        className={`flex items-center gap-2 px-2.5 py-2 rounded-lg border text-xs transition-colors ${
                          active
                            ? 'border-[#0b57d0] dark:border-sky-400 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium'
                            : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full shrink-0 border border-black/10"
                          style={{ backgroundColor: pal.primary }}
                        />
                        <span className="truncate">{pal.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </aside>

          {/* Right: Live Preview + Inline Editor */}
          <div className="lg:col-span-8 flex flex-col overflow-y-auto p-5 gap-4">
            <div className="w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white shadow-sm aspect-video shrink-0">
              <div
                className="w-full h-full [&>svg]:w-full [&>svg]:h-full [&>svg]:block"
                dangerouslySetInnerHTML={{ __html: previewSvg }}
              />
            </div>

            <div className="space-y-3">
              <label className="block space-y-1">
                <span className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
                  Diagram Headline
                </span>
                <input
                  type="text"
                  dir={isRtl ? 'rtl' : 'ltr'}
                  value={heading}
                  onChange={(e) => setHeading(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none focus:border-[#0b57d0]"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {items.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-white dark:bg-slate-800/70 border border-slate-200 dark:border-slate-800 space-y-1.5"
                  >
                    <div className="flex items-center gap-1.5">
                      <input
                        type="text"
                        dir={isRtl ? 'rtl' : 'ltr'}
                        value={item.value}
                        onChange={(e) => handleUpdateItem(idx, 'value', e.target.value)}
                        placeholder="Value"
                        className="w-24 h-7 px-2 rounded-md bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold tabular-nums text-[#0b57d0] dark:text-sky-400 outline-none"
                      />
                      <input
                        type="text"
                        dir={isRtl ? 'rtl' : 'ltr'}
                        value={item.label}
                        onChange={(e) => handleUpdateItem(idx, 'label', e.target.value)}
                        placeholder="Label"
                        className="flex-1 min-w-0 h-7 px-2 rounded-md bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white outline-none"
                      />
                    </div>
                    <input
                      type="text"
                      dir={isRtl ? 'rtl' : 'ltr'}
                      value={item.detail}
                      onChange={(e) => handleUpdateItem(idx, 'detail', e.target.value)}
                      placeholder="Short supporting note"
                      className="w-full h-7 px-2 rounded-md bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px] text-slate-600 dark:text-slate-300 outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 px-6 py-3.5 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 shrink-0">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Inserts as fully editable shapes and text on the current slide.
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onClose}
              className="px-4 h-9 rounded-full text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              Cancel
            </button>
            <button
              onClick={handleInsert}
              className="inline-flex items-center gap-1.5 px-5 h-9 rounded-full bg-[#0b57d0] hover:bg-[#0842a0] text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              Insert Diagram
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
