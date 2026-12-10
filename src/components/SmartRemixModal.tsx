import React, { useMemo } from 'react';
import { LayoutTemplate, Sparkles, X } from 'lucide-react';
import { renderSlideToSvg } from '../core/exportEngine';
import {
  buildSmartLayoutCandidates,
  SmartLayoutCandidate,
} from '../core/smartLayoutEngine';
import { Presentation, Slide } from '../core/types';

interface SmartRemixModalProps {
  presentation: Presentation;
  slide: Slide;
  onApplyCandidate: (remixedSlide: Slide, name: string) => void;
  onClose: () => void;
}

export const SmartRemixModal: React.FC<SmartRemixModalProps> = ({
  presentation,
  slide,
  onApplyCandidate,
  onClose,
}) => {
  const candidates = useMemo(
    () =>
      buildSmartLayoutCandidates(
        slide,
        presentation.theme,
        presentation.dimensions
      ),
    [slide, presentation.theme, presentation.dimensions]
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-4xl max-h-[88vh] rounded-[24px] bg-[#faf9f9] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col">
        <div className="px-6 py-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#0b57d0]/10 border border-[#0b57d0]/25 flex items-center justify-center">
              <LayoutTemplate className="w-4 h-4 text-[#0b57d0]" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white leading-tight">
                Smart Layout Remix
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Recompose Slide “{slide.title}” across 6 live architectural layouts without losing any content
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full inline-flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Close Smart Layout Remix"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {candidates.map((cand: SmartLayoutCandidate) => {
            const svgMarkup = renderSlideToSvg(cand.slide, presentation);
            const dataUri = `data:image/svg+xml;utf8,${encodeURIComponent(svgMarkup)}`;
            return (
              <button
                key={cand.id}
                onClick={() => {
                  onApplyCandidate(cand.slide, cand.name);
                  onClose();
                }}
                className="group text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#0b57d0] dark:hover:border-sky-400 overflow-hidden transition-all"
              >
                <div className="p-2.5 bg-slate-100/70 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
                  <img
                    src={dataUri}
                    alt={cand.name}
                    className="w-full aspect-video object-contain rounded-lg bg-white"
                  />
                </div>
                <div className="p-3 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                      {cand.name}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {cand.subtitle}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#f2f0f0] dark:bg-slate-800 text-slate-900 dark:text-slate-100 group-hover:bg-[#9dd2ff] group-hover:text-black shrink-0 transition-colors">
                    <Sparkles className="w-3 h-3" /> Apply
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
