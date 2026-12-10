import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Hash, Maximize2, Replace, Search, X } from 'lucide-react';
import { MAGIC_RESIZE_PRESETS } from '../core/canvaCatalog';
import { HeaderFooterConfig, Presentation, SlideDimensions } from '../core/types';

export interface FindMatch {
  slideId: string;
  slideIndex: number;
  elementId?: string;
  source: 'text' | 'shape' | 'table' | 'notes';
  preview: string;
}

export function findMatchesInPresentation(
  presentation: Presentation,
  query: string,
  matchCase: boolean
): FindMatch[] {
  const q = query.trim();
  if (!q) return [];
  const needle = matchCase ? q : q.toLowerCase();
  const matches: FindMatch[] = [];

  presentation.slides.forEach((slide, slideIndex) => {
    for (const el of slide.elements) {
      if (el.type === 'text') {
        const hay = matchCase ? el.text : el.text.toLowerCase();
        if (hay.includes(needle)) {
          matches.push({ slideId: slide.id, slideIndex, elementId: el.id, source: 'text', preview: el.text });
        }
      } else if (el.type === 'shape' && el.label) {
        const hay = matchCase ? el.label : el.label.toLowerCase();
        if (hay.includes(needle)) {
          matches.push({ slideId: slide.id, slideIndex, elementId: el.id, source: 'shape', preview: el.label });
        }
      } else if (el.type === 'table') {
        const flat = el.rows.flat().join(' ');
        const hay = matchCase ? flat : flat.toLowerCase();
        if (hay.includes(needle)) {
          matches.push({ slideId: slide.id, slideIndex, elementId: el.id, source: 'table', preview: flat });
        }
      }
    }
    if (slide.notes) {
      const hay = matchCase ? slide.notes : slide.notes.toLowerCase();
      if (hay.includes(needle)) {
        matches.push({ slideId: slide.id, slideIndex, source: 'notes', preview: slide.notes });
      }
    }
  });

  return matches;
}

export const FindReplaceBar: React.FC<{
  presentation: Presentation;
  onJumpToMatch: (match: FindMatch) => void;
  onReplaceCurrent: (match: FindMatch, query: string, replacement: string, matchCase: boolean) => void;
  onReplaceAll: (query: string, replacement: string, matchCase: boolean) => number;
  onClose: () => void;
}> = ({ presentation, onJumpToMatch, onReplaceCurrent, onReplaceAll, onClose }) => {
  const [query, setQuery] = useState('');
  const [replacement, setReplacement] = useState('');
  const [matchCase, setMatchCase] = useState(false);
  const [cursor, setCursor] = useState(0);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const matches = useMemo(
    () => findMatchesInPresentation(presentation, query, matchCase),
    [presentation, query, matchCase]
  );

  const safeIdx = matches.length > 0 ? cursor % matches.length : 0;
  const activeMatch = matches[safeIdx];

  const step = (delta: number) => {
    if (matches.length === 0) return;
    const next = (safeIdx + delta + matches.length) % matches.length;
    setCursor(next);
    onJumpToMatch(matches[next]);
  };

  return (
    <div className="fixed top-28 right-6 z-40 w-80 rounded-[28px] bg-white dark:bg-slate-900 elevation-pill p-4 space-y-3 text-xs">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-medium text-[#1f1f1f] dark:text-white">
          <Search className="w-3.5 h-3.5 text-[#0b57d0] dark:text-sky-400" />
          Find &amp; Replace
        </span>
        <button
          onClick={onClose}
          className="w-7 h-7 inline-flex items-center justify-center rounded-full text-[#737373] hover:text-black hover:bg-[#f2f0f0] dark:hover:bg-slate-800 dark:hover:text-white"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex items-center gap-1.5">
        <input
          autoFocus
          dir="auto"
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setCursor(0);
            setStatusMsg(null);
          }}
          placeholder="Find text across all slides..."
          className="flex-1 px-3.5 h-9 rounded-full bg-[#f2f0f0] dark:bg-slate-800 outline-none"
        />
        <button
          onClick={() => step(-1)}
          disabled={matches.length === 0}
          className="w-8 h-8 inline-flex items-center justify-center rounded-full bg-[#f2f0f0] dark:bg-slate-800 hover:bg-[#e7e4e4] dark:hover:bg-slate-700 disabled:opacity-40"
          title="Previous match"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => step(1)}
          disabled={matches.length === 0}
          className="w-8 h-8 inline-flex items-center justify-center rounded-full bg-[#f2f0f0] dark:bg-slate-800 hover:bg-[#e7e4e4] dark:hover:bg-slate-700 disabled:opacity-40"
          title="Next match"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <input
        dir="auto"
        type="text"
        value={replacement}
        onChange={(e) => setReplacement(e.target.value)}
        placeholder="Replace with..."
        className="w-full px-3.5 h-9 rounded-full bg-[#f2f0f0] dark:bg-slate-800 outline-none"
      />

      <div className="flex items-center justify-between text-[11px] text-[#737373]">
        <label className="inline-flex items-center gap-1.5 cursor-pointer">
          <input
            type="checkbox"
            checked={matchCase}
            onChange={(e) => setMatchCase(e.target.checked)}
            className="accent-[#0b57d0]"
          />
          Match case
        </label>
        <span className="font-mono tabular-nums">
          {query.trim() ? `${matches.length > 0 ? safeIdx + 1 : 0} / ${matches.length}` : '0 / 0'}
        </span>
      </div>

      {activeMatch && (
        <button
          onClick={() => onJumpToMatch(activeMatch)}
          className="w-full text-left px-3 py-1.5 rounded-full bg-[#faf9f9] dark:bg-slate-800 text-[11px] truncate text-[#444746] dark:text-slate-300"
        >
          Slide {activeMatch.slideIndex + 1} ({activeMatch.source}): {activeMatch.preview}
        </button>
      )}

      <div className="grid grid-cols-2 gap-1.5">
        <button
          disabled={!activeMatch}
          onClick={() => {
            if (!activeMatch) return;
            onReplaceCurrent(activeMatch, query, replacement, matchCase);
            setStatusMsg('Replaced occurrence.');
          }}
          className="inline-flex items-center justify-center gap-1 h-8 rounded-full bg-[#f2f0f0] dark:bg-slate-800 hover:bg-[#e7e4e4] dark:hover:bg-slate-700 text-black dark:text-white font-medium disabled:opacity-40"
        >
          <Replace className="w-3.5 h-3.5" /> Replace
        </button>
        <button
          disabled={matches.length === 0}
          onClick={() => {
            const count = onReplaceAll(query, replacement, matchCase);
            setStatusMsg(`Replaced across ${count} block(s).`);
          }}
          className="h-8 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black font-medium disabled:opacity-40"
        >
          Replace All
        </button>
      </div>

      {statusMsg && <div className="text-[11px] text-emerald-700 dark:text-emerald-400">{statusMsg}</div>}
    </div>
  );
};

export const HeaderFooterModal: React.FC<{
  config: HeaderFooterConfig;
  onApply: (config: HeaderFooterConfig) => void;
  onClose: () => void;
}> = ({ config, onApply, onClose }) => {
  const [draft, setDraft] = useState<HeaderFooterConfig>(config);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
      <div className="w-full max-w-md rounded-[28px] bg-[#faf9f9] dark:bg-slate-900 elevation-pill overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-white dark:bg-slate-900">
          <div className="flex items-center gap-2.5">
            <Hash className="w-4 h-4 text-[#0b57d0] dark:text-sky-400" />
            <h2 className="text-[18px] font-light text-[#1f1f1f] dark:text-white">Header &amp; Footer</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 inline-flex items-center justify-center rounded-full text-[#737373] hover:text-black hover:bg-[#f2f0f0] dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-xs">
          <label className="flex items-center justify-between cursor-pointer">
            <span className="font-medium text-[#1f1f1f] dark:text-slate-200">Slide Number</span>
            <input
              type="checkbox"
              checked={draft.showSlideNumber}
              onChange={(e) => setDraft({ ...draft, showSlideNumber: e.target.checked })}
              className="accent-[#0b57d0]"
            />
          </label>

          <div className="space-y-1.5">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="font-medium text-[#1f1f1f] dark:text-slate-200">Date &amp; Time</span>
              <input
                type="checkbox"
                checked={draft.showDate}
                onChange={(e) => setDraft({ ...draft, showDate: e.target.checked })}
                className="accent-[#0b57d0]"
              />
            </label>
            {draft.showDate && (
              <input
                type="text"
                value={draft.dateText}
                onChange={(e) => setDraft({ ...draft, dateText: e.target.value })}
                className="w-full px-3.5 h-9 rounded-full bg-white dark:bg-slate-800 elevation-card outline-none"
              />
            )}
          </div>

          <div className="space-y-1.5">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="font-medium text-[#1f1f1f] dark:text-slate-200">Footer Text</span>
              <input
                type="checkbox"
                checked={draft.showFooter}
                onChange={(e) => setDraft({ ...draft, showFooter: e.target.checked })}
                className="accent-[#0b57d0]"
              />
            </label>
            {draft.showFooter && (
              <input
                dir="auto"
                type="text"
                value={draft.footerText}
                onChange={(e) => setDraft({ ...draft, footerText: e.target.value })}
                placeholder="e.g. Alpha Slides · Executive Review"
                className="w-full px-3.5 h-9 rounded-full bg-white dark:bg-slate-800 elevation-card outline-none"
              />
            )}
          </div>

          <label className="flex items-center justify-between pt-2 cursor-pointer">
            <span className="text-[#444746] dark:text-slate-300">Don&apos;t show on title slide</span>
            <input
              type="checkbox"
              checked={draft.skipTitleSlide}
              onChange={(e) => setDraft({ ...draft, skipTitleSlide: e.target.checked })}
              className="accent-[#0b57d0]"
            />
          </label>

          <div className="flex justify-end gap-2 pt-2">
            <button
              onClick={onClose}
              className="px-4 h-9 rounded-full bg-[#f2f0f0] dark:bg-slate-800 text-black dark:text-slate-200 font-medium"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                onApply(draft);
                onClose();
              }}
              className="px-5 h-9 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black font-medium transition-colors"
            >
              Apply to All Slides
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const CustomSlideSizeModal: React.FC<{
  dimensions: SlideDimensions;
  onApply: (dims: SlideDimensions, magicResize: boolean) => void;
  onClose: () => void;
}> = ({ dimensions, onApply, onClose }) => {
  const [width, setWidth] = useState(dimensions.width);
  const [height, setHeight] = useState(dimensions.height);
  const [magicResize, setMagicResize] = useState(true);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
      <div className="w-full max-w-md rounded-[28px] bg-[#faf9f9] dark:bg-slate-900 elevation-pill overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-white dark:bg-slate-900">
          <div className="flex items-center gap-2.5">
            <Maximize2 className="w-4 h-4 text-[#0b57d0] dark:text-sky-400" />
            <h2 className="text-[18px] font-light text-[#1f1f1f] dark:text-white">Magic Resize &amp; Canvas Dimensions</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 inline-flex items-center justify-center rounded-full text-[#737373] hover:text-black hover:bg-[#f2f0f0] dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-xs">
          <div className="space-y-1.5">
            <div className="font-medium text-[#1f1f1f] dark:text-slate-300">Presentation, Social &amp; Print Presets</div>
            <div className="grid grid-cols-1 gap-1.5">
              {MAGIC_RESIZE_PRESETS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setWidth(p.width);
                    setHeight(p.height);
                  }}
                  className={`flex items-center justify-between text-left px-4 h-9 rounded-full transition-colors ${
                    width === p.width && height === p.height
                      ? 'bg-[#9dd2ff] text-black dark:bg-sky-400 dark:text-slate-950 font-medium'
                      : 'bg-white dark:bg-slate-800 elevation-card hover:bg-[#f2f0f0] dark:hover:bg-slate-700 text-[#1f1f1f] dark:text-slate-200'
                  }`}
                >
                  <span>{p.label}</span>
                  <span className="text-[10px] opacity-70">{p.category}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="space-y-1">
              <span className="font-medium text-[#444746] dark:text-slate-300">Width (px)</span>
              <input
                type="number"
                min={480}
                max={2400}
                value={width}
                onChange={(e) => setWidth(Math.min(2400, Math.max(480, Number(e.target.value) || 960)))}
                className="w-full px-3.5 h-9 rounded-full bg-white dark:bg-slate-800 elevation-card font-mono tabular-nums outline-none"
              />
            </label>
            <label className="space-y-1">
              <span className="font-medium text-[#444746] dark:text-slate-300">Height (px)</span>
              <input
                type="number"
                min={360}
                max={1800}
                value={height}
                onChange={(e) => setHeight(Math.min(1800, Math.max(360, Number(e.target.value) || 540)))}
                className="w-full px-3.5 h-9 rounded-full bg-white dark:bg-slate-800 elevation-card font-mono tabular-nums outline-none"
              />
            </label>
          </div>

          <label className="flex items-center justify-between pt-2 cursor-pointer">
            <div>
              <div className="font-medium text-[#1f1f1f] dark:text-slate-200">Magic Resize Elements</div>
              <div className="text-[11px] text-[#737373]">Proportionally scale positions, boxes, and typography</div>
            </div>
            <input
              type="checkbox"
              checked={magicResize}
              onChange={(e) => setMagicResize(e.target.checked)}
              className="accent-[#0b57d0]"
            />
          </label>

          <div className="flex justify-end gap-2 pt-2">
            <button
              onClick={onClose}
              className="px-4 h-9 rounded-full bg-[#f2f0f0] dark:bg-slate-800 text-black dark:text-slate-200 font-medium"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                const ratio =
                  width === 960 && height === 540
                    ? '16:9'
                    : width === 960 && height === 720
                      ? '4:3'
                      : 'custom';
                onApply({ aspectRatio: ratio, width, height }, magicResize);
                onClose();
              }}
              className="px-5 h-9 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black font-medium transition-colors"
            >
              Resize Canvas
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
