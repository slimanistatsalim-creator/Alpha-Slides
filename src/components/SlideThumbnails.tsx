import React, { useMemo, useState } from 'react';
import { Copy, Eye, EyeOff, Maximize2, Minimize2, Plus, Sparkles, Trash2, X } from 'lucide-react';
import { renderSlideToSvg } from '../core/exportEngine';
import { Presentation, Slide } from '../core/types';

interface SlideThumbnailsProps {
  presentation: Presentation;
  activeSlideId: string;
  selectedForExport: Set<string>;
  width?: number;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
  onClose?: () => void;
  onSelectSlide: (id: string) => void;
  onAddSlide: () => void;
  onDuplicateSlide: (id: string) => void;
  onDeleteSlide: (id: string) => void;
  onToggleHideSlide: (id: string) => void;
  onReorderSlides: (fromIndex: number, toIndex: number) => void;
  onToggleExportSelect: (id: string) => void;
}

const ThumbnailPreview: React.FC<{ slide: Slide; presentation: Presentation }> = ({
  slide,
  presentation,
}) => {
  const svgUrl = useMemo(() => {
    const svg = renderSlideToSvg(slide, presentation);
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }, [slide, presentation]);

  return (
    <img
      src={svgUrl}
      alt={slide.title}
      draggable={false}
      className="w-full h-full object-contain pointer-events-none select-none"
    />
  );
};

export const SlideThumbnails: React.FC<SlideThumbnailsProps> = ({
  presentation,
  activeSlideId,
  selectedForExport,
  width = 216,
  isExpanded = false,
  onToggleExpand,
  onClose,
  onSelectSlide,
  onAddSlide,
  onDuplicateSlide,
  onDeleteSlide,
  onToggleHideSlide,
  onReorderSlides,
  onToggleExportSelect,
}) => {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dropTarget, setDropTarget] = useState<number | null>(null);

  return (
    <aside
      style={{ width }}
      className="shrink-0 bg-white dark:bg-slate-900 flex flex-col h-full select-none"
    >
      <div className="px-3.5 py-3 flex items-center justify-between gap-1">
        <span className="text-[13px] font-medium text-[#1f1f1f] dark:text-slate-200 truncate">
          Slides ({presentation.slides.length})
        </span>
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={onAddSlide}
            className="inline-flex items-center gap-1 px-3 h-8 text-[13px] font-medium rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black dark:bg-sky-400 dark:text-slate-950 transition-colors whitespace-nowrap shrink-0"
            title="Add New Slide"
          >
            <Plus className="w-3.5 h-3.5" /> New
          </button>
          {onToggleExpand && (
            <button
              onClick={onToggleExpand}
              className="w-8 h-8 inline-flex items-center justify-center rounded-full text-[#737373] hover:text-black hover:bg-[#f2f0f0] dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
              title={isExpanded ? 'Shrink Slides Panel' : 'Expand Slides Panel'}
            >
              {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
          )}
          {onClose && (
            <button
              onClick={onClose}
              className="w-8 h-8 inline-flex items-center justify-center rounded-full text-[#737373] hover:text-black hover:bg-[#f2f0f0] dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
              title="Hide Slides Panel"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-2.5 pb-3 space-y-2">
        {presentation.slides.map((slide, index) => {
          const isActive = slide.id === activeSlideId;
          const isDropHere = dropTarget === index && dragIndex !== null && dragIndex !== index;

          return (
            <div
              key={slide.id}
              draggable
              onDragStart={() => setDragIndex(index)}
              onDragOver={(e) => {
                e.preventDefault();
                setDropTarget(index);
              }}
              onDragLeave={() => setDropTarget(null)}
              onDrop={(e) => {
                e.preventDefault();
                if (dragIndex !== null && dragIndex !== index) {
                  onReorderSlides(dragIndex, index);
                }
                setDragIndex(null);
                setDropTarget(null);
              }}
              onDragEnd={() => {
                setDragIndex(null);
                setDropTarget(null);
              }}
              onClick={() => onSelectSlide(slide.id)}
              className={`group relative rounded-[20px] p-2 cursor-pointer transition-all ${
                isActive
                  ? 'bg-[#f2f0f0] dark:bg-slate-800'
                  : 'hover:bg-[#f2f0f0]/60 dark:hover:bg-slate-800/60'
              } ${isDropHere ? 'border-t-2 border-[#0b57d0]' : ''} ${slide.hidden ? 'opacity-60' : ''}`}
            >
              <div className="flex items-center justify-between mb-1.5 px-1">
                <div className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={selectedForExport.has(slide.id)}
                    onClick={(e) => e.stopPropagation()}
                    onChange={() => onToggleExportSelect(slide.id)}
                    title="Include in selected-slide PDF export"
                    className="w-3.5 h-3.5 rounded accent-[#0b57d0] cursor-pointer"
                  />
                  <span
                    className={`text-[12px] font-mono tabular-nums ${
                      isActive ? 'font-semibold text-black dark:text-white' : 'font-medium text-[#737373] dark:text-slate-400'
                    }`}
                  >
                    {index + 1}
                  </span>
                  {slide.transition.kind !== 'none' && (
                    <span
                      className="inline-flex items-center gap-0.5 text-[10px] text-[#0b57d0] dark:text-sky-400 font-medium"
                      title={`Transition: ${slide.transition.kind}`}
                    >
                      <Sparkles className="w-2.5 h-2.5" />
                    </span>
                  )}
                  {slide.hidden && (
                    <span className="inline-flex items-center gap-0.5 text-[10px] text-amber-700 dark:text-amber-400 font-medium">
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
                    className="p-1 rounded-full text-[#737373] hover:text-amber-700 hover:bg-white dark:hover:bg-slate-700"
                    title={slide.hidden ? 'Show slide in slideshow' : 'Hide slide in slideshow'}
                  >
                    {slide.hidden ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDuplicateSlide(slide.id);
                    }}
                    className="p-1 rounded-full text-[#737373] hover:text-black dark:hover:text-slate-100 hover:bg-white dark:hover:bg-slate-700"
                    title="Duplicate slide"
                  >
                    <Copy className="w-3 h-3" />
                  </button>
                  {presentation.slides.length > 1 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteSlide(slide.id);
                      }}
                      className="p-1 rounded-full text-[#737373] hover:text-rose-600 hover:bg-white dark:hover:bg-slate-700"
                      title="Delete slide"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>

              <div
                className="w-full rounded-[12px] overflow-hidden bg-white elevation-card"
                style={{
                  aspectRatio: `${presentation.dimensions.width} / ${presentation.dimensions.height}`,
                }}
              >
                <ThumbnailPreview slide={slide} presentation={presentation} />
              </div>
              <div
                className={`mt-1.5 px-1 text-[12px] truncate ${
                  isActive ? 'font-medium text-black dark:text-white' : 'text-[#444746] dark:text-slate-400'
                }`}
              >
                {slide.title}
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
};
