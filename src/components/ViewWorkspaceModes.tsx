import React, { useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Layers,
  Maximize2,
  Palette,
  Plus,
  StickyNote,
  X,
} from 'lucide-react';
import { ALL_FONT_FAMILIES } from '../core/canvaCatalog';
import { renderSlideToSvg } from '../core/exportEngine';
import { getColorModeFilterCss } from '../core/viewEngine';
import {
  ColorDisplayMode,
  HandoutSlidesPerPage,
  HeaderFooterConfig,
  Presentation,
  Slide,
  ThemeSpec,
} from '../core/types';

export const OutlinePanel: React.FC<{
  presentation: Presentation;
  activeSlideId: string;
  width: number;
  onSelectSlide: (id: string) => void;
  onUpdateSlideTitle: (slideId: string, title: string) => void;
  onUpdateTextElement: (slideId: string, elementId: string, text: string) => void;
  onAddSlide: () => void;
  onCloseOutline: () => void;
}> = ({
  presentation,
  activeSlideId,
  width,
  onSelectSlide,
  onUpdateSlideTitle,
  onUpdateTextElement,
  onAddSlide,
  onCloseOutline,
}) => {
  return (
    <aside
      style={{ width }}
      className="bg-white dark:bg-slate-900 flex flex-col shrink-0 border-r border-slate-200 dark:border-slate-800"
    >
      <div className="px-3.5 py-2.5 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
        <span className="text-xs font-semibold text-[#1f1f1f] dark:text-slate-200 flex items-center gap-1.5">
          <FileText className="w-3.5 h-3.5 text-[#0b57d0]" />
          Outline ({presentation.slides.length})
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={onAddSlide}
            className="w-7 h-7 inline-flex items-center justify-center rounded-full bg-[#f2f0f0] dark:bg-slate-800 hover:bg-[#9dd2ff] text-[#1f1f1f] dark:text-slate-200 hover:text-black transition-colors"
            title="New Slide"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onCloseOutline}
            className="w-7 h-7 inline-flex items-center justify-center rounded-full hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-[#737373]"
            title="Switch to Normal Thumbnails"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {presentation.slides.map((slide, idx) => {
          const isActive = slide.id === activeSlideId;
          const textEls = slide.elements.filter((el) => el.type === 'text');
          return (
            <div
              key={slide.id}
              onClick={() => onSelectSlide(slide.id)}
              className={`rounded-xl p-2.5 border transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#f2f0f0]/70 dark:bg-slate-800 border-[#0b57d0]'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-[#faf9f9] dark:hover:bg-slate-800/50'
              }`}
            >
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[11px] font-mono tabular-nums text-[#737373] w-5 shrink-0">
                  {idx + 1}
                </span>
                <input
                  type="text"
                  dir="auto"
                  value={slide.title}
                  onChange={(e) => onUpdateSlideTitle(slide.id, e.target.value)}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectSlide(slide.id);
                  }}
                  className="flex-1 text-xs font-semibold bg-transparent outline-none border-b border-transparent focus:border-[#0b57d0] text-[#1f1f1f] dark:text-slate-100"
                />
              </div>
              <div className="pl-7 space-y-1.5">
                {textEls.length === 0 ? (
                  <div className="text-[11px] text-[#737373]">No text blocks on slide</div>
                ) : (
                  textEls.map((el) =>
                    el.type === 'text' ? (
                      <textarea
                        key={el.id}
                        dir="auto"
                        rows={Math.min(4, Math.max(1, el.text.split(/\r?\n/).length))}
                        value={el.text}
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectSlide(slide.id);
                        }}
                        onChange={(e) => onUpdateTextElement(slide.id, el.id, e.target.value)}
                        className="w-full text-[11px] leading-relaxed bg-white/80 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 outline-none focus:border-[#0b57d0] resize-none text-[#444746] dark:text-slate-300"
                      />
                    ) : null
                  )
                )}
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
};

export const NotesPageView: React.FC<{
  presentation: Presentation;
  slide: Slide;
  slideIndex: number;
  colorDisplayMode: ColorDisplayMode;
  onChangeSlide: (index: number) => void;
  onUpdateNotes: (notes: string) => void;
  onBackToNormal: () => void;
}> = ({
  presentation,
  slide,
  slideIndex,
  colorDisplayMode,
  onChangeSlide,
  onUpdateNotes,
  onBackToNormal,
}) => {
  const slideSvg = useMemo(
    () => `data:image/svg+xml;utf8,${encodeURIComponent(renderSlideToSvg(slide, presentation))}`,
    [slide, presentation]
  );

  return (
    <div className="flex-1 overflow-y-auto bg-[#faf9f9] dark:bg-slate-950 p-6">
      <div className="max-w-3xl mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-[#444746] dark:text-slate-300">
            <StickyNote className="w-4 h-4 text-[#0b57d0]" />
            <span className="font-semibold text-[#1f1f1f] dark:text-white">
              Notes Page — Slide {slideIndex + 1} of {presentation.slides.length}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              disabled={slideIndex === 0}
              onClick={() => onChangeSlide(Math.max(0, slideIndex - 1))}
              className="px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs disabled:opacity-40 inline-flex items-center gap-1"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> Prev
            </button>
            <button
              disabled={slideIndex >= presentation.slides.length - 1}
              onClick={() => onChangeSlide(Math.min(presentation.slides.length - 1, slideIndex + 1))}
              className="px-2.5 h-8 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs disabled:opacity-40 inline-flex items-center gap-1"
            >
              Next <ChevronRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onBackToNormal}
              className="px-3 h-8 rounded-full bg-[#9dd2ff] text-black text-xs font-medium hover:bg-[#8bc8fc]"
            >
              Normal View
            </button>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg p-8 space-y-6">
          <div
            className="w-full max-w-xl mx-auto rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm"
            style={{
              aspectRatio: `${presentation.dimensions.width} / ${presentation.dimensions.height}`,
              filter: getColorModeFilterCss(colorDisplayMode),
            }}
          >
            <img src={slideSvg} alt={slide.title} className="w-full h-full object-contain bg-white" />
          </div>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-5 space-y-2">
            <div className="flex items-center justify-between text-xs text-[#737373]">
              <span>Speaker Notes</span>
              <span className="font-mono tabular-nums">Slide {slideIndex + 1}</span>
            </div>
            <textarea
              dir="auto"
              rows={9}
              value={slide.notes}
              onChange={(e) => onUpdateNotes(e.target.value)}
              placeholder="Write detailed speaker notes for this slide..."
              className="w-full p-4 rounded-xl bg-[#faf9f9] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm leading-relaxed text-[#1f1f1f] dark:text-slate-100 outline-none focus:border-[#0b57d0]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export const ReadingView: React.FC<{
  presentation: Presentation;
  slideIndex: number;
  colorDisplayMode: ColorDisplayMode;
  onChangeSlide: (index: number) => void;
  onLaunchFullscreenShow: () => void;
  onBackToNormal: () => void;
}> = ({
  presentation,
  slideIndex,
  colorDisplayMode,
  onChangeSlide,
  onLaunchFullscreenShow,
  onBackToNormal,
}) => {
  const slide = presentation.slides[slideIndex] ?? presentation.slides[0];
  const slideSvg = useMemo(
    () => `data:image/svg+xml;utf8,${encodeURIComponent(renderSlideToSvg(slide, presentation))}`,
    [slide, presentation]
  );

  return (
    <div className="flex-1 flex flex-col bg-slate-950 text-slate-100 overflow-hidden">
      <div className="flex-1 flex items-center justify-center p-6 overflow-hidden">
        <div
          className="w-full max-w-5xl max-h-full rounded-xl overflow-hidden shadow-2xl ring-1 ring-slate-800 bg-white"
          style={{
            aspectRatio: `${presentation.dimensions.width} / ${presentation.dimensions.height}`,
            filter: getColorModeFilterCss(colorDisplayMode),
          }}
        >
          <img src={slideSvg} alt={slide.title} className="w-full h-full object-contain" />
        </div>
      </div>

      <div className="px-5 py-2.5 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-xs">
        <span className="text-slate-400">
          Reading View · Slide {slideIndex + 1} of {presentation.slides.length}
        </span>
        <div className="flex items-center gap-2">
          <button
            disabled={slideIndex === 0}
            onClick={() => onChangeSlide(Math.max(0, slideIndex - 1))}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40"
          >
            <ChevronLeft className="w-4 h-4" /> Previous
          </button>
          <button
            disabled={slideIndex >= presentation.slides.length - 1}
            onClick={() => onChangeSlide(Math.min(presentation.slides.length - 1, slideIndex + 1))}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onLaunchFullscreenShow}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#9dd2ff] text-black font-medium hover:bg-[#8bc8fc]"
          >
            <Maximize2 className="w-3.5 h-3.5" /> Slide Show
          </button>
          <button
            onClick={onBackToNormal}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
          >
            Normal View
          </button>
        </div>
      </div>
    </div>
  );
};

export const SlideMasterView: React.FC<{
  presentation: Presentation;
  activeSlide: Slide;
  headerFooter: HeaderFooterConfig;
  onUpdateTheme: (patch: Partial<ThemeSpec>, applyToSlides: boolean) => void;
  onUpdateHeaderFooter: (hf: HeaderFooterConfig) => void;
  onCloseMaster: () => void;
}> = ({
  presentation,
  activeSlide,
  headerFooter,
  onUpdateTheme,
  onUpdateHeaderFooter,
  onCloseMaster,
}) => {
  const previewSvg = useMemo(
    () => `data:image/svg+xml;utf8,${encodeURIComponent(renderSlideToSvg(activeSlide, presentation))}`,
    [activeSlide, presentation]
  );

  return (
    <div className="flex-1 overflow-y-auto bg-[#faf9f9] dark:bg-slate-950 p-6">
      <div className="max-w-5xl mx-auto space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#0b57d0]" />
            <h2 className="text-sm font-semibold text-[#1f1f1f] dark:text-white">
              Slide Master — {presentation.theme.name}
            </h2>
          </div>
          <button
            onClick={onCloseMaster}
            className="px-4 h-8 rounded-full bg-[#9dd2ff] text-black text-xs font-medium hover:bg-[#8bc8fc]"
          >
            Close Master View
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
            <div
              className="w-full rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700"
              style={{
                aspectRatio: `${presentation.dimensions.width} / ${presentation.dimensions.height}`,
              }}
            >
              <img src={previewSvg} alt="Master Preview" className="w-full h-full object-contain" />
            </div>
            <p className="mt-3 text-xs text-[#737373]">
              Changes to Master colors, fonts, or footer placeholders update the presentation theme across all {presentation.slides.length} slide(s).
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-4 text-xs">
            <div className="font-semibold text-[#1f1f1f] dark:text-white flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-[#0b57d0]" /> Master Styles
            </div>

            <div className="space-y-2">
              <label className="flex items-center justify-between">
                <span>Master Background</span>
                <input
                  type="color"
                  value={presentation.theme.background}
                  onChange={(e) => onUpdateTheme({ background: e.target.value }, true)}
                  className="w-8 h-6 rounded cursor-pointer"
                />
              </label>
              <label className="flex items-center justify-between">
                <span>Accent Color</span>
                <input
                  type="color"
                  value={presentation.theme.accent}
                  onChange={(e) => onUpdateTheme({ accent: e.target.value }, true)}
                  className="w-8 h-6 rounded cursor-pointer"
                />
              </label>
              <label className="flex items-center justify-between">
                <span>Primary Ink</span>
                <input
                  type="color"
                  value={presentation.theme.primaryText}
                  onChange={(e) => onUpdateTheme({ primaryText: e.target.value }, true)}
                  className="w-8 h-6 rounded cursor-pointer"
                />
              </label>
            </div>

            <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-3">
              <label className="block space-y-1">
                <span className="text-[#737373]">Master Heading Font</span>
                <select
                  value={presentation.theme.headingFont}
                  onChange={(e) => onUpdateTheme({ headingFont: e.target.value }, true)}
                  className="w-full h-8 px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
                >
                  {ALL_FONT_FAMILIES.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1">
                <span className="text-[#737373]">Master Body Font</span>
                <select
                  value={presentation.theme.bodyFont}
                  onChange={(e) => onUpdateTheme({ bodyFont: e.target.value }, true)}
                  className="w-full h-8 px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
                >
                  {ALL_FONT_FAMILIES.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="space-y-1.5 border-t border-slate-100 dark:border-slate-800 pt-3">
              <div className="text-[#737373] font-medium">Master Placeholders</div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={headerFooter.showSlideNumber}
                  onChange={(e) =>
                    onUpdateHeaderFooter({ ...headerFooter, showSlideNumber: e.target.checked })
                  }
                />
                <span>Slide Number</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={headerFooter.showDate}
                  onChange={(e) =>
                    onUpdateHeaderFooter({ ...headerFooter, showDate: e.target.checked })
                  }
                />
                <span>Date</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={headerFooter.showFooter}
                  onChange={(e) =>
                    onUpdateHeaderFooter({ ...headerFooter, showFooter: e.target.checked })
                  }
                />
                <span>Footer Text</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const HandoutMasterView: React.FC<{
  presentation: Presentation;
  slidesPerPage: HandoutSlidesPerPage;
  headerFooter: HeaderFooterConfig;
  colorDisplayMode: ColorDisplayMode;
  onChangeSlidesPerPage: (count: HandoutSlidesPerPage) => void;
  onUpdateHeaderFooter: (hf: HeaderFooterConfig) => void;
  onExportHandoutPdf: () => void;
  onCloseMaster: () => void;
}> = ({
  presentation,
  slidesPerPage,
  headerFooter,
  colorDisplayMode,
  onChangeSlidesPerPage,
  onUpdateHeaderFooter,
  onExportHandoutPdf,
  onCloseMaster,
}) => {
  const colsClass =
    slidesPerPage === 1
      ? 'grid-cols-1 max-w-md mx-auto'
      : slidesPerPage === 2
        ? 'grid-cols-1 max-w-lg mx-auto'
        : slidesPerPage === 3
          ? 'grid-cols-1'
          : slidesPerPage === 4
            ? 'grid-cols-2'
            : 'grid-cols-3';

  return (
    <div className="flex-1 overflow-y-auto bg-[#faf9f9] dark:bg-slate-950 p-6">
      <div className="max-w-5xl mx-auto space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-xs">
            <span className="font-semibold text-sm text-[#1f1f1f] dark:text-white">
              Handout Master
            </span>
            <label className="inline-flex items-center gap-1.5">
              <span className="text-[#737373]">Slides per page:</span>
              <select
                value={slidesPerPage}
                onChange={(e) => onChangeSlidesPerPage(Number(e.target.value) as HandoutSlidesPerPage)}
                className="h-7 px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
              >
                <option value={1}>1 Slide</option>
                <option value={2}>2 Slides</option>
                <option value={3}>3 Slides (with note lines)</option>
                <option value={4}>4 Slides</option>
                <option value={6}>6 Slides</option>
              </select>
            </label>
            <label className="inline-flex items-center gap-1 cursor-pointer">
              <input
                type="checkbox"
                checked={headerFooter.showFooter}
                onChange={(e) => onUpdateHeaderFooter({ ...headerFooter, showFooter: e.target.checked })}
              />
              <span>Header/Footer</span>
            </label>
            <label className="inline-flex items-center gap-1 cursor-pointer">
              <input
                type="checkbox"
                checked={headerFooter.showDate}
                onChange={(e) => onUpdateHeaderFooter({ ...headerFooter, showDate: e.target.checked })}
              />
              <span>Date</span>
            </label>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onExportHandoutPdf}
              className="inline-flex items-center gap-1.5 px-3.5 h-8 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-[#f2f0f0]"
            >
              <Download className="w-3.5 h-3.5" /> Export Handout PDF
            </button>
            <button
              onClick={onCloseMaster}
              className="px-4 h-8 rounded-full bg-[#9dd2ff] text-black text-xs font-medium hover:bg-[#8bc8fc]"
            >
              Close Master View
            </button>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg p-8 space-y-5">
          <div className="flex items-center justify-between text-[11px] text-[#737373] border-b border-slate-100 dark:border-slate-800 pb-2">
            <span>{headerFooter.showFooter ? headerFooter.footerText || presentation.title : ''}</span>
            <span>{headerFooter.showDate ? headerFooter.dateText : ''}</span>
          </div>

          <div
            className={`grid gap-4 ${colsClass}`}
            style={{ filter: getColorModeFilterCss(colorDisplayMode) }}
          >
            {presentation.slides.slice(0, slidesPerPage).map((s, idx) => {
              const svgUrl = `data:image/svg+xml;utf8,${encodeURIComponent(
                renderSlideToSvg(s, presentation)
              )}`;
              return (
                <div
                  key={s.id}
                  className={`${
                    slidesPerPage === 3 ? 'grid grid-cols-2 gap-4 items-center' : 'space-y-1.5'
                  }`}
                >
                  <div
                    className="rounded border border-slate-300 dark:border-slate-700 overflow-hidden bg-white shadow-xs"
                    style={{
                      aspectRatio: `${presentation.dimensions.width} / ${presentation.dimensions.height}`,
                    }}
                  >
                    <img src={svgUrl} alt={s.title} className="w-full h-full object-contain" />
                  </div>
                  {slidesPerPage === 3 ? (
                    <div className="space-y-2.5 py-2">
                      <div className="border-b border-slate-300 dark:border-slate-700" />
                      <div className="border-b border-slate-300 dark:border-slate-700" />
                      <div className="border-b border-slate-300 dark:border-slate-700" />
                      <div className="border-b border-slate-300 dark:border-slate-700" />
                    </div>
                  ) : (
                    <div className="text-[11px] text-[#737373] font-mono tabular-nums">
                      {idx + 1}. {s.title}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export const NotesMasterView: React.FC<{
  presentation: Presentation;
  slide: Slide;
  headerFooter: HeaderFooterConfig;
  onUpdateHeaderFooter: (hf: HeaderFooterConfig) => void;
  onCloseMaster: () => void;
}> = ({ presentation, slide, headerFooter, onUpdateHeaderFooter, onCloseMaster }) => {
  const slideSvg = useMemo(
    () => `data:image/svg+xml;utf8,${encodeURIComponent(renderSlideToSvg(slide, presentation))}`,
    [slide, presentation]
  );

  return (
    <div className="flex-1 overflow-y-auto bg-[#faf9f9] dark:bg-slate-950 p-6">
      <div className="max-w-3xl mx-auto space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 text-xs">
            <span className="font-semibold text-sm text-[#1f1f1f] dark:text-white">
              Notes Master
            </span>
            <label className="inline-flex items-center gap-1 cursor-pointer">
              <input
                type="checkbox"
                checked={headerFooter.showDate}
                onChange={(e) => onUpdateHeaderFooter({ ...headerFooter, showDate: e.target.checked })}
              />
              <span>Date</span>
            </label>
            <label className="inline-flex items-center gap-1 cursor-pointer">
              <input
                type="checkbox"
                checked={headerFooter.showSlideNumber}
                onChange={(e) =>
                  onUpdateHeaderFooter({ ...headerFooter, showSlideNumber: e.target.checked })
                }
              />
              <span>Page Number</span>
            </label>
            <label className="inline-flex items-center gap-1 cursor-pointer">
              <input
                type="checkbox"
                checked={headerFooter.showFooter}
                onChange={(e) => onUpdateHeaderFooter({ ...headerFooter, showFooter: e.target.checked })}
              />
              <span>Footer</span>
            </label>
          </div>
          <button
            onClick={onCloseMaster}
            className="px-4 h-8 rounded-full bg-[#9dd2ff] text-black text-xs font-medium hover:bg-[#8bc8fc]"
          >
            Close Master View
          </button>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg p-8 space-y-6">
          <div className="flex items-center justify-between text-xs text-[#737373]">
            <span>{headerFooter.showFooter ? headerFooter.footerText || presentation.title : ''}</span>
            <span>{headerFooter.showDate ? headerFooter.dateText : ''}</span>
          </div>
          <div
            className="w-full max-w-md mx-auto rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700"
            style={{
              aspectRatio: `${presentation.dimensions.width} / ${presentation.dimensions.height}`,
            }}
          >
            <img src={slideSvg} alt={slide.title} className="w-full h-full object-contain" />
          </div>
          <div className="border border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-5 space-y-2 text-xs text-[#444746] dark:text-slate-300">
            <div className="font-semibold">Notes Body Placeholder</div>
            <p className="text-[#737373]">
              Speaker notes on every printed notes page follow this master layout below the slide preview.
            </p>
          </div>
          {headerFooter.showSlideNumber && (
            <div className="text-right text-xs font-mono tabular-nums text-[#737373]">1</div>
          )}
        </div>
      </div>
    </div>
  );
};

export const SplitSlidePane: React.FC<{
  presentation: Presentation;
  splitSlideId: string;
  width: number;
  colorDisplayMode: ColorDisplayMode;
  onChangeSplitSlide: (slideId: string) => void;
  onFocusInMainEditor: (slideId: string) => void;
  onCloseSplit: () => void;
}> = ({
  presentation,
  splitSlideId,
  width,
  colorDisplayMode,
  onChangeSplitSlide,
  onFocusInMainEditor,
  onCloseSplit,
}) => {
  const slide =
    presentation.slides.find((s) => s.id === splitSlideId) ?? presentation.slides[0];
  const slideSvg = useMemo(
    () => `data:image/svg+xml;utf8,${encodeURIComponent(renderSlideToSvg(slide, presentation))}`,
    [slide, presentation]
  );

  return (
    <aside
      style={{ width }}
      className="bg-white dark:bg-slate-900 flex flex-col shrink-0 border-l border-slate-200 dark:border-slate-800 p-3.5 space-y-3"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#1f1f1f] dark:text-slate-100 truncate">
          Window 2 — Reference Slide
        </span>
        <button
          onClick={onCloseSplit}
          className="w-7 h-7 inline-flex items-center justify-center rounded-full hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-[#737373]"
          title="Close Split Window"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <select
        value={slide.id}
        onChange={(e) => onChangeSplitSlide(e.target.value)}
        className="w-full h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
      >
        {presentation.slides.map((s, idx) => (
          <option key={s.id} value={s.id}>
            {idx + 1}. {s.title}
          </option>
        ))}
      </select>

      <div
        className="w-full rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 bg-white shadow-sm"
        style={{
          aspectRatio: `${presentation.dimensions.width} / ${presentation.dimensions.height}`,
          filter: getColorModeFilterCss(colorDisplayMode),
        }}
      >
        <img src={slideSvg} alt={slide.title} className="w-full h-full object-contain" />
      </div>

      <div className="flex-1 overflow-y-auto rounded-xl bg-[#faf9f9] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 space-y-1.5">
        <div className="text-[11px] font-semibold text-[#737373]">Notes</div>
        <p dir="auto" className="text-xs leading-relaxed text-[#444746] dark:text-slate-300 whitespace-pre-wrap">
          {slide.notes || 'No speaker notes on this reference slide.'}
        </p>
      </div>

      <button
        onClick={() => onFocusInMainEditor(slide.id)}
        className="w-full h-8 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black text-xs font-medium"
      >
        Edit This Slide in Main Window
      </button>
    </aside>
  );
};
