import React, { useMemo, useState } from 'react';
import { Copy, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { renderSlideToSvg } from '../core/exportEngine';
import { Presentation, Slide } from '../core/types';

interface SlideSorterViewProps {
  presentation: Presentation;
  activeSlideId: string;
  onSelectSlide: (id: string) => void;
  onOpenSlideInNormal: (id: string) => void;
  onAddSlide: () => void;
  onDuplicateSlide: (id: string) => void;
  onDeleteSlide: (id: string) => void;
  onToggleHideSlide: (id: string) => void;
  onReorderSlides: (fromIndex: number, toIndex: number) => void;
}

const SorterThumb: React.FC<{ slide: Slide; presentation: Presentation }> = ({ slide, presentation }) => {
  const url = useMemo(
    () => `data:image/svg+xml;utf8,${encodeURIComponent(renderSlideToSvg(slide, presentation))}`,
    [slide, presentation]
  );
  return <img src={url} alt={slide.title} draggable={false} className="w-full h-full object-contain select-none" />;
};

export const SlideSorterView: React.FC<SlideSorterViewProps> = ({
  presentation,
  activeSlideId,
  onSelectSlide,
  onOpenSlideInNormal,
  onAddSlide,
  onDuplicateSlide,
  onDeleteSlide,
  onToggleHideSlide,
  onReorderSlides,
}) => {
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [dropIdx, setDropIdx] = useState<number | null>(null);

  return (
    <div className="flex-1 overflow-y-auto studio-canvas-glow p-6 select-none">
      <div className="max-w-6xl mx-auto space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-[22px] font-light tracking-[-0.01em] text-[#1f1f1f] dark:text-slate-100">
              Slide Sorter <span className="text-[#737373] dark:text-slate-400 text-sm font-normal">({presentation.slides.length} slides)</span>
            </h2>
            <p className="text-xs text-[#737373] dark:text-slate-400 mt-0.5">
              Drag slides to reorder, toggle visibility, or double-click any slide to edit.
            </p>
          </div>
          <button
            onClick={onAddSlide}
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[#9dd2ff] text-black text-xs font-medium hover:bg-[#89c7fc] whitespace-nowrap shrink-0 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" /> New Slide
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {presentation.slides.map((slide, idx) => {
            const isActive = slide.id === activeSlideId;
            const isDrop = dropIdx === idx && dragIdx !== null && dragIdx !== idx;

            return (
              <div
                key={slide.id}
                draggable
                onDragStart={() => setDragIdx(idx)}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDropIdx(idx);
                }}
                onDragLeave={() => setDropIdx(null)}
                onDrop={(e) => {
                  e.preventDefault();
                  if (dragIdx !== null && dragIdx !== idx) {
                    onReorderSlides(dragIdx, idx);
                  }
                  setDragIdx(null);
                  setDropIdx(null);
                }}
                onDragEnd={() => {
                  setDragIdx(null);
                  setDropIdx(null);
                }}
                onClick={() => onSelectSlide(slide.id)}
                onDoubleClick={() => onOpenSlideInNormal(slide.id)}
                className={`group rounded-[20px] p-3 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#f2f0f0] dark:bg-slate-800 ring-2 ring-[#0b57d0] dark:ring-[#9dd2ff] elevation-card'
                    : 'bg-white dark:bg-slate-900 elevation-card hover:bg-[#f2f0f0]/60 dark:hover:bg-slate-800/70'
                } ${isDrop ? 'border-l-4 border-[#0b57d0]' : ''} ${slide.hidden ? 'opacity-60' : ''}`}
              >
                <div className="flex items-center justify-between mb-2 text-[11px]">
                  <div className="flex items-center gap-1.5">
                    <span className={`font-mono tabular-nums font-medium px-2 py-0.5 rounded-full ${
                      isActive ? 'bg-[#9dd2ff] text-black' : 'bg-[#f2f0f0] dark:bg-slate-800 text-[#444746] dark:text-slate-300'
                    }`}>
                      {idx + 1}
                    </span>
                    {slide.transition.kind !== 'none' && (
                      <span className="text-[#737373] dark:text-slate-400">· {slide.transition.kind}</span>
                    )}
                    {slide.hidden && (
                      <span className="inline-flex items-center gap-0.5 text-amber-600 dark:text-amber-400 font-medium">
                        <EyeOff className="w-3 h-3" /> Hidden
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleHideSlide(slide.id);
                      }}
                      className="p-1.5 rounded-full hover:bg-white dark:hover:bg-slate-700 text-[#727676] hover:text-amber-600"
                      title={slide.hidden ? 'Unhide Slide' : 'Hide Slide'}
                    >
                      {slide.hidden ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDuplicateSlide(slide.id);
                      }}
                      className="p-1.5 rounded-full hover:bg-white dark:hover:bg-slate-700 text-[#727676] hover:text-black dark:hover:text-white"
                      title="Duplicate Slide"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    {presentation.slides.length > 1 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteSlide(slide.id);
                        }}
                        className="p-1.5 rounded-full hover:bg-white dark:hover:bg-slate-700 text-[#727676] hover:text-rose-600"
                        title="Delete Slide"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <div
                  className="w-full rounded-[12px] overflow-hidden bg-white shadow-xs"
                  style={{
                    aspectRatio: `${presentation.dimensions.width} / ${presentation.dimensions.height}`,
                  }}
                >
                  <SorterThumb slide={slide} presentation={presentation} />
                </div>

                <div className="mt-2 text-xs font-medium text-[#1f1f1f] dark:text-slate-200 truncate px-0.5">
                  {slide.title}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
