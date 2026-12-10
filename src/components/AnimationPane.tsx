import React from 'react';
import {
  ArrowDown,
  ArrowUp,
  Clock,
  Layers,
  Maximize2,
  Minimize2,
  MousePointerClick,
  Play,
  Plus,
  Sparkles,
  Trash2,
  X,
  Zap,
} from 'lucide-react';
import {
  ANIMATION_CATALOG,
  appendChainedAnimation,
  computeSlideAnimationSchedule,
  EASING_OPTIONS,
  getAnimationCategory,
  getAnimationPreset,
  getElementReadableName,
  getNextAnimationOrder,
  TRIGGER_OPTIONS,
} from '../core/animationEngine';
import {
  AnimationDirection,
  AnimationEasing,
  AnimationKind,
  AnimationTrigger,
  Slide,
  SlideElement,
} from '../core/types';

interface AnimationPaneProps {
  slide: Slide;
  selectedIds: string[];
  width?: number;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
  onClose: () => void;
  onSelectElement: (id: string) => void;
  onUpdateElement: (id: string, patch: Partial<SlideElement>) => void;
  onReorderAnimation: (id: string, dir: 'earlier' | 'later') => void;
  onPreviewAll: () => void;
  onPreviewSingle: (id: string) => void;
}

const TRIGGER_ICONS: Record<AnimationTrigger, React.ReactNode> = {
  on_click: <MousePointerClick className="w-3 h-3 text-[#0b57d0] dark:text-sky-400" />,
  with_previous: <Layers className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />,
  after_previous: <Clock className="w-3 h-3 text-amber-600 dark:text-amber-400" />,
  on_element_click: <Zap className="w-3 h-3 text-violet-600 dark:text-violet-400" />,
};

const CATEGORY_COLORS = {
  none: { badge: 'bg-slate-200 text-slate-700', bar: '#94A3B8', label: 'None' },
  entrance: { badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300', bar: '#10B981', label: 'Entrance' },
  emphasis: { badge: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300', bar: '#F59E0B', label: 'Emphasis' },
  exit: { badge: 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300', bar: '#F43F5E', label: 'Exit' },
};

export const AnimationPane: React.FC<AnimationPaneProps> = ({
  slide,
  selectedIds,
  width = 308,
  isExpanded = false,
  onToggleExpand,
  onClose,
  onSelectElement,
  onUpdateElement,
  onReorderAnimation,
  onPreviewAll,
  onPreviewSingle,
}) => {
  const schedule = computeSlideAnimationSchedule(slide.elements);
  const animatedElements = schedule.ordered
    .map((cue) => ({
      cue,
      el: slide.elements.find((e) => e.id === cue.elementId)!,
    }))
    .filter((entry) => Boolean(entry.el));

  const maxTimelineMs = Math.max(
    1500,
    ...animatedElements.map((a) => a.cue.effectiveDelayMs + a.cue.durationMs)
  );

  const selectedEl =
    selectedIds.length === 1 ? slide.elements.find((e) => e.id === selectedIds[0]) ?? null : null;

  return (
    <aside
      style={{ width }}
      className="shrink-0 bg-white dark:bg-slate-900 flex flex-col h-full select-none border-l border-slate-200/70 dark:border-slate-800"
    >
      {/* Header */}
      <div className="px-4 py-3 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1f1f1f] dark:text-white truncate">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          Animation Pane
        </span>
        <div className="flex items-center gap-1 shrink-0">
          {onToggleExpand && (
            <button
              onClick={onToggleExpand}
              className="w-8 h-8 inline-flex items-center justify-center rounded-full text-[#737373] hover:text-black hover:bg-[#f2f0f0] dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
              title={isExpanded ? 'Shrink Animation Pane' : 'Expand Animation Pane'}
            >
              {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
          )}
          <button
            onClick={onClose}
            className="w-8 h-8 inline-flex items-center justify-center rounded-full text-[#737373] hover:text-black hover:bg-[#f2f0f0] dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
            title="Hide Animation Pane"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Play Actions */}
      <div className="px-3.5 pb-2.5 flex items-center gap-1.5">
        <button
          onClick={onPreviewAll}
          disabled={animatedElements.length === 0}
          className="flex-1 inline-flex items-center justify-center gap-1.5 h-8 px-3 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black dark:bg-sky-400 dark:text-slate-950 text-xs font-medium disabled:opacity-45 transition-colors"
        >
          <Play className="w-3.5 h-3.5" />
          Play Slide ({animatedElements.length})
        </button>
        {selectedEl && selectedEl.animation && selectedEl.animation.kind !== 'none' && (
          <button
            onClick={() => onPreviewSingle(selectedEl.id)}
            className="h-8 px-3 rounded-full bg-[#f2f0f0] dark:bg-slate-800 hover:bg-[#e5e2e2] text-[#1f1f1f] dark:text-slate-200 text-xs font-medium transition-colors"
            title="Preview Selected Element"
          >
            Play Selected
          </button>
        )}
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto px-3.5 pb-4 space-y-3 text-xs bg-[#faf9f9] dark:bg-slate-950/60 pt-3">
        {animatedElements.length === 0 ? (
          <div className="p-4 rounded-[20px] bg-white dark:bg-slate-900 elevation-card text-center space-y-2">
            <div className="text-[#444746] dark:text-slate-300 font-medium">
              No animations on this slide yet
            </div>
            <p className="text-[11px] text-[#737373] leading-relaxed">
              Select any element on the slide and pick an Entrance, Emphasis, or Exit effect from the Animations ribbon.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[10px] font-medium text-[#737373] px-1">
              <span>TIMELINE ORDER ({animatedElements.length})</span>
              <span className="font-mono tabular-nums">{(maxTimelineMs / 1000).toFixed(1)}s window</span>
            </div>

            {animatedElements.map(({ el, cue }, idx) => {
              const anim = el.animation!;
              const preset = getAnimationPreset(anim.kind);
              const cat = getAnimationCategory(anim.kind);
              const catStyle = CATEGORY_COLORS[cat];
              const isSelected = selectedIds.includes(el.id);

              const startPct = Math.min(92, (cue.effectiveDelayMs / maxTimelineMs) * 100);
              const widthPct = Math.max(8, Math.min(100 - startPct, (cue.durationMs / maxTimelineMs) * 100));

              return (
                <div
                  key={el.id}
                  onClick={() => onSelectElement(el.id)}
                  className={`p-3 rounded-[18px] bg-white dark:bg-slate-900 cursor-pointer transition-all space-y-2 ${
                    isSelected
                      ? 'ring-2 ring-[#0b57d0] dark:ring-sky-400'
                      : 'elevation-card hover:bg-[#f6f5f5] dark:hover:bg-slate-800/80'
                  }`}
                >
                  {/* Top Row */}
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="w-5 h-5 rounded-full bg-[#f2f0f0] dark:bg-slate-800 text-[10px] font-semibold tabular-nums flex items-center justify-center shrink-0">
                        {cue.isElementClickTrigger ? '⚡' : cue.clickStep > 0 ? cue.clickStep : idx + 1}
                      </span>
                      <span className="shrink-0" title={cue.trigger}>
                        {TRIGGER_ICONS[cue.trigger]}
                      </span>
                      <span className="font-medium text-[#1f1f1f] dark:text-slate-100 truncate">
                        {getElementReadableName(el)}
                      </span>
                    </div>

                    <div className="flex items-center gap-0.5 shrink-0" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => onPreviewSingle(el.id)}
                        className="p-1 rounded-full text-[#737373] hover:text-[#0b57d0] hover:bg-[#f2f0f0] dark:hover:bg-slate-800"
                        title="Play this animation"
                      >
                        <Play className="w-3 h-3" />
                      </button>
                      <button
                        disabled={idx === 0}
                        onClick={() => onReorderAnimation(el.id, 'earlier')}
                        className="p-1 rounded-full text-[#737373] hover:text-black dark:hover:text-white hover:bg-[#f2f0f0] dark:hover:bg-slate-800 disabled:opacity-30"
                        title="Move Earlier"
                      >
                        <ArrowUp className="w-3 h-3" />
                      </button>
                      <button
                        disabled={idx === animatedElements.length - 1}
                        onClick={() => onReorderAnimation(el.id, 'later')}
                        className="p-1 rounded-full text-[#737373] hover:text-black dark:hover:text-white hover:bg-[#f2f0f0] dark:hover:bg-slate-800 disabled:opacity-30"
                        title="Move Later"
                      >
                        <ArrowDown className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => onUpdateElement(el.id, { animation: undefined })}
                        className="p-1 rounded-full text-[#737373] hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                        title="Remove Animation"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Effect & Timing Summary */}
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${catStyle.badge}`}>
                      {preset.label}
                      {anim.direction ? ` · ${anim.direction}` : ''}
                      {anim.chained && anim.chained.length > 0 ? ` +${anim.chained.length}` : ''}
                    </span>
                    <span className="font-mono tabular-nums text-[10px] text-[#737373]">
                      {(cue.effectiveDelayMs / 1000).toFixed(2)}s → {((cue.effectiveDelayMs + cue.durationMs) / 1000).toFixed(2)}s
                    </span>
                  </div>

                  {/* Timeline Gantt Track */}
                  <div className="h-2.5 w-full rounded-full bg-[#f2f0f0] dark:bg-slate-800 overflow-hidden relative">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        marginLeft: `${startPct}%`,
                        width: `${widthPct}%`,
                        backgroundColor: catStyle.bar,
                      }}
                    />
                  </div>

                  {/* Inline Controls when selected */}
                  {isSelected && (
                    <div
                      className="pt-2 space-y-2 border-t border-slate-100 dark:border-slate-800"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="grid grid-cols-2 gap-1.5">
                        <label className="space-y-0.5">
                          <span className="text-[10px] text-[#737373]">Start Trigger</span>
                          <select
                            value={anim.trigger ?? 'with_previous'}
                            onChange={(e) =>
                              onUpdateElement(el.id, {
                                animation: { ...anim, trigger: e.target.value as AnimationTrigger },
                              })
                            }
                            className="w-full px-2 h-7 rounded-full bg-[#faf9f9] dark:bg-slate-800 text-[11px] outline-none"
                          >
                            {TRIGGER_OPTIONS.map((t) => (
                              <option key={t.id} value={t.id}>
                                {t.label}
                              </option>
                            ))}
                          </select>
                        </label>

                        <label className="space-y-0.5">
                          <span className="text-[10px] text-[#737373]">Easing</span>
                          <select
                            value={anim.easing ?? 'smooth'}
                            onChange={(e) =>
                              onUpdateElement(el.id, {
                                animation: { ...anim, easing: e.target.value as AnimationEasing },
                              })
                            }
                            className="w-full px-2 h-7 rounded-full bg-[#faf9f9] dark:bg-slate-800 text-[11px] outline-none"
                          >
                            {EASING_OPTIONS.map((opt) => (
                              <option key={opt.id} value={opt.id}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>

                      {preset.directions.length > 0 && (
                        <label className="block space-y-0.5">
                          <span className="text-[10px] text-[#737373]">Effect Options (Direction)</span>
                          <div className="flex flex-wrap gap-1">
                            {preset.directions.map((d) => (
                              <button
                                key={d.id}
                                type="button"
                                onClick={() =>
                                  onUpdateElement(el.id, {
                                    animation: { ...anim, direction: d.id as AnimationDirection },
                                  })
                                }
                                className={`px-2.5 h-6 rounded-full text-[10px] font-medium transition-colors ${
                                  (anim.direction ?? preset.defaultDirection) === d.id
                                    ? 'bg-[#9dd2ff] text-black'
                                    : 'bg-[#f2f0f0] dark:bg-slate-800 text-[#444746] dark:text-slate-300'
                                }`}
                              >
                                {d.label}
                              </button>
                            ))}
                          </div>
                        </label>
                      )}

                      <div className="grid grid-cols-3 gap-1.5">
                        <label className="space-y-0.5">
                          <span className="text-[10px] text-[#737373]">Dur (s)</span>
                          <input
                            type="number"
                            step={0.1}
                            min={0.1}
                            max={10}
                            value={Number((anim.durationMs / 1000).toFixed(2))}
                            onChange={(e) =>
                              onUpdateElement(el.id, {
                                animation: {
                                  ...anim,
                                  durationMs: Math.max(100, Math.round((Number(e.target.value) || 0.4) * 1000)),
                                },
                              })
                            }
                            className="w-full px-2 h-7 rounded-full bg-[#faf9f9] dark:bg-slate-800 font-mono tabular-nums text-[11px] outline-none text-center"
                          />
                        </label>
                        <label className="space-y-0.5">
                          <span className="text-[10px] text-[#737373]">Delay (s)</span>
                          <input
                            type="number"
                            step={0.1}
                            min={0}
                            max={15}
                            value={Number((anim.delayMs / 1000).toFixed(2))}
                            onChange={(e) =>
                              onUpdateElement(el.id, {
                                animation: {
                                  ...anim,
                                  delayMs: Math.max(0, Math.round((Number(e.target.value) || 0) * 1000)),
                                },
                              })
                            }
                            className="w-full px-2 h-7 rounded-full bg-[#faf9f9] dark:bg-slate-800 font-mono tabular-nums text-[11px] outline-none text-center"
                          />
                        </label>
                        <label className="space-y-0.5">
                          <span className="text-[10px] text-[#737373]">Repeat</span>
                          <select
                            value={anim.repeatCount ?? 1}
                            onChange={(e) =>
                              onUpdateElement(el.id, {
                                animation: { ...anim, repeatCount: Number(e.target.value) },
                              })
                            }
                            className="w-full px-1.5 h-7 rounded-full bg-[#faf9f9] dark:bg-slate-800 text-[11px] outline-none"
                          >
                            <option value={1}>1×</option>
                            <option value={2}>2×</option>
                            <option value={3}>3×</option>
                            <option value={0}>Loop</option>
                          </select>
                        </label>
                      </div>

                      {/* Chained Secondary Animations */}
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[10px] text-[#737373]">
                          <span>Chained Effects ({anim.chained?.length ?? 0})</span>
                          <select
                            value=""
                            onChange={(e) => {
                              const nextKind = e.target.value as Exclude<AnimationKind, 'none'>;
                              if (!nextKind) return;
                              onUpdateElement(el.id, {
                                animation: appendChainedAnimation(
                                  anim,
                                  nextKind,
                                  getNextAnimationOrder(slide.elements)
                                ),
                              });
                            }}
                            className="px-2 h-6 rounded-full bg-[#9dd2ff] text-black text-[10px] font-medium outline-none cursor-pointer"
                          >
                            <option value="">+ Add Effect</option>
                            {ANIMATION_CATALOG.filter((a) => a.kind !== 'none').map((a) => (
                              <option key={a.kind} value={a.kind}>
                                {a.label} ({a.category})
                              </option>
                            ))}
                          </select>
                        </div>
                        {anim.chained && anim.chained.length > 0 && (
                          <div className="space-y-1">
                            {anim.chained.map((ch, cIdx) => (
                              <div
                                key={cIdx}
                                className="flex items-center justify-between px-2.5 py-1 rounded-full bg-[#faf9f9] dark:bg-slate-800 text-[10px]"
                              >
                                <span className="font-medium truncate">
                                  +{cIdx + 1}. {getAnimationPreset(ch.kind).label} ({(ch.durationMs / 1000).toFixed(1)}s)
                                </span>
                                <button
                                  onClick={() =>
                                    onUpdateElement(el.id, {
                                      animation: {
                                        ...anim,
                                        chained: anim.chained!.filter((_, idx2) => idx2 !== cIdx),
                                      },
                                    })
                                  }
                                  className="text-[#737373] hover:text-rose-600"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Quick attach card if selected element has no animation */}
        {selectedEl && (!selectedEl.animation || selectedEl.animation.kind === 'none') && (
          <div className="p-3 rounded-[18px] bg-white dark:bg-slate-900 elevation-card space-y-2">
            <div className="font-medium text-[#1f1f1f] dark:text-slate-200 flex items-center gap-1.5">
              <Plus className="w-3.5 h-3.5 text-[#0b57d0]" />
              Animate Selected ({getElementReadableName(selectedEl)})
            </div>
            <div className="flex flex-wrap gap-1">
              {(['appear', 'fade', 'fly_in', 'float_in', 'zoom', 'pulse'] as Exclude<AnimationKind, 'none'>[]).map(
                (k) => (
                  <button
                    key={k}
                    onClick={() =>
                      onUpdateElement(selectedEl.id, {
                        animation: appendChainedAnimation(
                          undefined,
                          k,
                          getNextAnimationOrder(slide.elements)
                        ),
                      })
                    }
                    className="px-2.5 h-7 rounded-full bg-[#f2f0f0] dark:bg-slate-800 hover:bg-[#9dd2ff] hover:text-black text-[11px] font-medium transition-colors"
                  >
                    {getAnimationPreset(k).label}
                  </button>
                )
              )}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
