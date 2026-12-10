import React, { useMemo, useState } from 'react';
import { ArrowRight, Palette, Type, Wand2, X } from 'lucide-react';
import { ALL_FONT_FAMILIES } from '../core/canvaCatalog';
import {
  extractDeckStyleInventory,
  replaceColorAcrossDeck,
  unifyFontsAcrossDeck,
} from '../core/styleSyncEngine';
import { Presentation } from '../core/types';

interface StyleSyncModalProps {
  presentation: Presentation;
  onApplyPresentation: (next: Presentation, toastMsg: string) => void;
  onClose: () => void;
}

const BRAND_SWATCH_PRESETS = [
  '#0B57D0',
  '#0F766E',
  '#4F46E5',
  '#B45309',
  '#DC2626',
  '#0F172A',
  '#FFFFFF',
  '#F8FAFC',
];

export const StyleSyncModal: React.FC<StyleSyncModalProps> = ({
  presentation,
  onApplyPresentation,
  onClose,
}) => {
  const inventory = useMemo(
    () => extractDeckStyleInventory(presentation),
    [presentation]
  );

  const [sourceColor, setSourceColor] = useState<string>(
    () => inventory.colors[0]?.hex ?? '#0B57D0'
  );
  const [targetColor, setTargetColor] = useState<string>('#0F766E');
  const [headingFont, setHeadingFont] = useState<string>(
    presentation.theme.headingFont || 'Plus Jakarta Sans'
  );
  const [bodyFont, setBodyFont] = useState<string>(
    presentation.theme.bodyFont || 'DM Sans'
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-3xl max-h-[88vh] rounded-[24px] bg-[#faf9f9] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#0b57d0]/10 border border-[#0b57d0]/25 flex items-center justify-center">
              <Palette className="w-4 h-4 text-[#0b57d0]" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white leading-tight">
                Global Brand Color &amp; Typography Sync
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Inspect every color &amp; font used across all {presentation.slides.length} slides and swap them deck-wide in 1 click
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full inline-flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Close Brand Sync"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Extracted Palette */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-slate-900 dark:text-white">
                Extracted Deck Palette ({inventory.colors.length} active colors)
              </h3>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Click any color swatch to select as source
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {inventory.colors.slice(0, 12).map((c) => {
                const isSelected = sourceColor.toUpperCase() === c.hex;
                return (
                  <button
                    key={c.hex}
                    onClick={() => setSourceColor(c.hex)}
                    className={`flex items-center gap-2.5 p-2.5 rounded-xl text-left border transition-colors ${
                      isSelected
                        ? 'bg-[#e6f0ff] dark:bg-sky-900/40 border-[#0b57d0] dark:border-sky-400'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <span
                      className="w-7 h-7 rounded-lg border border-black/10 shrink-0"
                      style={{ backgroundColor: c.hex }}
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-mono font-semibold text-slate-900 dark:text-white truncate">
                        {c.hex}
                      </div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 tabular-nums truncate">
                        {c.count} uses · {c.sources[0]}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Global Color Swapper */}
          <section className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="text-xs font-semibold text-slate-900 dark:text-white">
              Replace Color Across Entire Deck
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                <span>From</span>
                <input
                  type="color"
                  value={sourceColor}
                  onChange={(e) => setSourceColor(e.target.value.toUpperCase())}
                  className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent"
                />
                <span className="font-mono text-xs font-semibold">{sourceColor}</span>
              </label>

              <ArrowRight className="w-4 h-4 text-slate-400" />

              <label className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                <span>To</span>
                <input
                  type="color"
                  value={targetColor}
                  onChange={(e) => setTargetColor(e.target.value.toUpperCase())}
                  className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent"
                />
                <span className="font-mono text-xs font-semibold">{targetColor}</span>
              </label>

              <div className="flex items-center gap-1 ml-auto">
                {BRAND_SWATCH_PRESETS.map((sw) => (
                  <button
                    key={sw}
                    onClick={() => setTargetColor(sw)}
                    className="w-5 h-5 rounded-full border border-slate-300 dark:border-slate-700 hover:scale-110 transition-transform"
                    style={{ backgroundColor: sw }}
                    title={`Pick ${sw}`}
                  />
                ))}
              </div>
            </div>

            <div className="pt-1 flex justify-end">
              <button
                onClick={() => {
                  const next = replaceColorAcrossDeck(
                    presentation,
                    sourceColor,
                    targetColor
                  );
                  onApplyPresentation(
                    next,
                    `Replaced ${sourceColor} with ${targetColor} across all slides.`
                  );
                }}
                className="inline-flex items-center gap-1.5 px-4 h-9 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black text-xs font-semibold transition-colors"
              >
                <Wand2 className="w-3.5 h-3.5" /> Replace Color Deck-Wide
              </button>
            </div>
          </section>

          {/* Typography Normalizer */}
          <section className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-white">
                <Type className="w-3.5 h-3.5 text-[#0b57d0]" />
                <span>Normalize Typography Across All Slides</span>
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Active fonts: {inventory.fonts.map((f) => `${f.family} (${f.count})`).join(', ') || 'Default'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label className="space-y-1">
                <span className="text-slate-500 dark:text-slate-400">Heading Font (≥ 22px or Bold)</span>
                <select
                  value={headingFont}
                  onChange={(e) => setHeadingFont(e.target.value)}
                  className="w-full h-9 px-3 rounded-xl bg-[#f2f0f0] dark:bg-slate-800 text-slate-900 dark:text-slate-100 outline-none"
                >
                  {ALL_FONT_FAMILIES.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1">
                <span className="text-slate-500 dark:text-slate-400">Body Copy Font</span>
                <select
                  value={bodyFont}
                  onChange={(e) => setBodyFont(e.target.value)}
                  className="w-full h-9 px-3 rounded-xl bg-[#f2f0f0] dark:bg-slate-800 text-slate-900 dark:text-slate-100 outline-none"
                >
                  {ALL_FONT_FAMILIES.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="pt-1 flex justify-end">
              <button
                onClick={() => {
                  const next = unifyFontsAcrossDeck(
                    presentation,
                    headingFont,
                    bodyFont
                  );
                  onApplyPresentation(
                    next,
                    `Unified fonts to ${headingFont} + ${bodyFont} across all slides.`
                  );
                }}
                className="inline-flex items-center gap-1.5 px-4 h-9 rounded-full bg-[#f2f0f0] hover:bg-[#9dd2ff] text-black dark:bg-slate-800 dark:text-white dark:hover:bg-sky-400 dark:hover:text-slate-950 text-xs font-semibold transition-colors"
              >
                Unify Fonts Deck-Wide
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
