import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  Eye,
  EyeOff,
  FileText,
  Film,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { renderSlideToSvg } from '../core/exportEngine';
import { buildDeckMarkdownScript } from '../core/styleSyncEngine';
import { Presentation, Slide } from '../core/types';

interface StoryboardModalProps {
  presentation: Presentation;
  activeSlideId: string;
  onSelectSlide: (slideId: string) => void;
  onUpdateSlide: (slideId: string, patch: Partial<Slide>) => void;
  onAddSlide: () => void;
  onDuplicateSlide: (slideId: string) => void;
  onDeleteSlide: (slideId: string) => void;
  onReorderSlide: (fromIdx: number, toIdx: number) => void;
  onClose: () => void;
}

export const StoryboardModal: React.FC<StoryboardModalProps> = ({
  presentation,
  activeSlideId,
  onSelectSlide,
  onUpdateSlide,
  onAddSlide,
  onDuplicateSlide,
  onDeleteSlide,
  onReorderSlide,
  onClose,
}) => {
  const [copiedScript, setCopiedScript] = useState(false);

  const handleCopyMarkdownScript = async () => {
    const md = buildDeckMarkdownScript(presentation);
    try {
      await navigator.clipboard.writeText(md);
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 2000);
    } catch {
      // ignore clipboard errors in restricted frames
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-5xl max-h-[90vh] rounded-[24px] bg-[#faf9f9] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#0b57d0]/10 border border-[#0b57d0]/25 flex items-center justify-center">
              <Film className="w-4 h-4 text-[#0b57d0]" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white leading-tight">
                Visual Storyboard &amp; Speaker Script Studio
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Edit slide titles, speaker scripts, auto-advance pacing, and sequence across all {presentation.slides.length} slides
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyMarkdownScript}
              className="inline-flex items-center gap-1.5 px-3.5 h-8 rounded-full bg-[#f2f0f0] hover:bg-[#e5e3e3] dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-medium text-slate-900 dark:text-slate-100 transition-colors"
              title="Copy complete presentation outline & speaker script as Markdown"
            >
              {copiedScript ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" /> Copied Script
                </>
              ) : (
                <>
                  <FileText className="w-3.5 h-3.5 text-[#0b57d0]" /> Copy Script (.md)
                </>
              )}
            </button>
            <button
              onClick={onAddSlide}
              className="inline-flex items-center gap-1 px-3.5 h-8 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black text-xs font-semibold transition-colors"
            >
              <Plus className="w-3.5 h-3.5" /> Add Slide
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full inline-flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Close Storyboard"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Slide Storyboard Rows */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {presentation.slides.map((slide, idx) => {
            const svgUri = `data:image/svg+xml;utf8,${encodeURIComponent(
              renderSlideToSvg(slide, presentation)
            )}`;
            const isActive = slide.id === activeSlideId;
            const autoSec = Math.round((slide.transition.autoAdvanceAfterMs ?? 0) / 1000);

            return (
              <div
                key={slide.id}
                className={`p-3.5 rounded-2xl bg-white dark:bg-slate-900 border flex flex-col md:flex-row gap-4 transition-colors ${
                  isActive
                    ? 'border-[#0b57d0] dark:border-sky-400'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                {/* Thumbnail + Slide Index */}
                <button
                  onClick={() => {
                    onSelectSlide(slide.id);
                    onClose();
                  }}
                  className="w-full md:w-52 shrink-0 text-left group"
                  title="Open slide on canvas"
                >
                  <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white">
                    <img
                      src={svgUri}
                      alt={slide.title}
                      className={`w-full aspect-video object-contain ${slide.hidden ? 'opacity-45' : ''}`}
                    />
                    <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-slate-900/80 text-white text-[10px] font-mono tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                </button>

                {/* Title, Notes & Controls */}
                <div className="flex-1 min-w-0 flex flex-col gap-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <input
                      dir="auto"
                      value={slide.title}
                      onChange={(e) => onUpdateSlide(slide.id, { title: e.target.value })}
                      placeholder={`Slide ${idx + 1} Title`}
                      className="flex-1 min-w-[180px] px-3 h-8 rounded-lg bg-[#f2f0f0] dark:bg-slate-800 text-xs font-semibold text-slate-900 dark:text-white outline-none focus:ring-1 focus:ring-[#0b57d0]"
                    />

                    <div className="flex items-center gap-1 shrink-0">
                      <label
                        className="inline-flex items-center gap-1 px-2 h-8 rounded-lg bg-[#f2f0f0] dark:bg-slate-800 text-[11px] text-slate-600 dark:text-slate-300 tabular-nums"
                        title="Auto-advance timing in seconds (0 = manual click)"
                      >
                        <span>Auto:</span>
                        <input
                          type="number"
                          min={0}
                          max={300}
                          value={autoSec}
                          onChange={(e) =>
                            onUpdateSlide(slide.id, {
                              transition: {
                                ...slide.transition,
                                autoAdvanceAfterMs: Math.max(0, Number(e.target.value)) * 1000,
                              },
                            })
                          }
                          className="w-11 bg-transparent font-mono text-right outline-none text-slate-900 dark:text-white"
                        />
                        <span>s</span>
                      </label>

                      <button
                        disabled={idx === 0}
                        onClick={() => onReorderSlide(idx, idx - 1)}
                        className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30"
                        title="Move slide earlier"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        disabled={idx === presentation.slides.length - 1}
                        onClick={() => onReorderSlide(idx, idx + 1)}
                        className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30"
                        title="Move slide later"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onUpdateSlide(slide.id, { hidden: !slide.hidden })}
                        className={`w-8 h-8 rounded-lg inline-flex items-center justify-center transition-colors ${
                          slide.hidden
                            ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
                            : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                        title={slide.hidden ? 'Unhide slide' : 'Hide slide during presentation'}
                      >
                        {slide.hidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        onClick={() => onDuplicateSlide(slide.id)}
                        className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                        title="Duplicate slide"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        disabled={presentation.slides.length <= 1}
                        onClick={() => onDeleteSlide(slide.id)}
                        className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 disabled:opacity-30"
                        title="Delete slide"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <textarea
                    dir="auto"
                    rows={2}
                    value={slide.notes ?? ''}
                    onChange={(e) => onUpdateSlide(slide.id, { notes: e.target.value })}
                    placeholder="Write presenter speaker notes or talking points for this slide..."
                    className="w-full p-2.5 rounded-xl bg-[#faf9f9] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-[#0b57d0] resize-y"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
