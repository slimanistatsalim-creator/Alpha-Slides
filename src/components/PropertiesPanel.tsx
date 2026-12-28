import React from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowDown,
  ArrowUp,
  Copy,
  EyeOff,
  FileSpreadsheet,
  FlipHorizontal2,
  FlipVertical2,
  Group,
  Layers,
  Link2,
  Lock,
  Maximize2,
  Minimize2,
  Trash2,
  Ungroup,
  Unlock,
  X,
} from 'lucide-react';
import {
  ANIMATION_CATALOG,
  EASING_OPTIONS,
  getAnimationPreset,
  getNextAnimationOrder,
  normalizeDirection,
  TRIGGER_OPTIONS,
} from '../core/animationEngine';
import { FONT_FAMILY_GROUPS, IMAGE_FILTER_PRESETS } from '../core/canvaCatalog';
import { SLIDE_GRADIENTS, SLIDE_LAYOUTS, TABLE_STYLE_PRESETS } from '../core/layouts';
import { EQUATION_PRESETS, formatLatexToUnicode } from '../core/mathRenderer';
import { LATEX_QUICK_SYMBOLS } from '../core/statModelEngine';
import {
  getTransitionPreset,
  normalizeTransitionDirection,
  playTransitionSound,
  TRANSITION_CATALOG,
  TRANSITION_SOUNDS,
} from '../core/transitionEngine';
import {
  AnimationDirection,
  AnimationEasing,
  AnimationKind,
  AnimationTrigger,
  ChartKind,
  ImageFrameShape,
  Presentation,
  Slide,
  SlideElement,
  SlideLayoutKind,
  TransitionDirection,
  TransitionKind,
  TransitionSound,
} from '../core/types';

interface PropertiesPanelProps {
  presentation: Presentation;
  slide: Slide;
  selectedElements: SlideElement[];
  onUpdateSlide: (patch: Partial<Slide>) => void;
  onApplyBackgroundAll: () => void;
  onApplyLayout: (layout: SlideLayoutKind) => void;
  onUpdateElement: (id: string, patch: Partial<SlideElement>) => void;
  onDeleteSelected: () => void;
  onDuplicateSelected: () => void;
  onLayerAction: (action: 'front' | 'forward' | 'backward' | 'back') => void;
  onAlignAction: (align: 'left' | 'center' | 'right' | 'top' | 'middle' | 'bottom') => void;
  onDistributeAction: (axis: 'horizontal' | 'vertical') => void;
  onGroupSelected: () => void;
  onUngroupSelected: () => void;
  onOpenChartEditor: (id: string) => void;
  onPreviewAnimations: () => void;
  onPreviewTransition?: () => void;
  onApplyTransitionAll?: () => void;
  onOpenAnimationPane?: () => void;
  onSetImageAsBackground?: (id: string) => void;
  width?: number;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
  onClose?: () => void;
}

// Fonts are sourced centrally from FONT_FAMILY_GROUPS in canvaCatalog.ts

export const PropertiesPanel: React.FC<PropertiesPanelProps> = ({
  presentation,
  slide,
  selectedElements,
  onUpdateSlide,
  onApplyBackgroundAll,
  onApplyLayout,
  onUpdateElement,
  onDeleteSelected,
  onDuplicateSelected,
  onLayerAction,
  onAlignAction,
  onDistributeAction,
  onGroupSelected,
  onUngroupSelected,
  onOpenChartEditor,
  onPreviewAnimations,
  onPreviewTransition,
  onApplyTransitionAll,
  onOpenAnimationPane,
  onSetImageAsBackground,
  width = 288,
  isExpanded = false,
  onToggleExpand,
  onClose,
}) => {
  const el = selectedElements.length === 1 ? selectedElements[0] : null;
  const animatedList = [...slide.elements]
    .filter((item) => item.animation && item.animation.kind !== 'none')
    .sort((a, b) => (a.animation?.order ?? 0) - (b.animation?.order ?? 0));

  return (
    <aside
      style={{ width }}
      className="shrink-0 bg-white dark:bg-slate-900 flex flex-col h-full overflow-y-auto"
    >
      <div className="px-4 py-3 flex items-center justify-between gap-2">
        <span className="text-[13px] font-medium text-[#1f1f1f] dark:text-slate-200 truncate">
          {el
            ? `Properties · ${el.type.charAt(0).toUpperCase() + el.type.slice(1)}`
            : selectedElements.length > 1
              ? `${selectedElements.length} Elements Selected`
              : 'Slide Properties'}
        </span>
        <div className="flex items-center gap-0.5 shrink-0">
          {selectedElements.length > 0 && (
            <>
              {el && (
                <button
                  onClick={() => onUpdateElement(el.id, { locked: !el.locked })}
                  className={`w-7 h-7 inline-flex items-center justify-center rounded-full hover:bg-[#f2f0f0] dark:hover:bg-slate-800 transition-colors ${
                    el.locked
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-[#737373] hover:text-black dark:hover:text-slate-100'
                  }`}
                  title={el.locked ? 'Unlock Element' : 'Lock Position & Size'}
                >
                  {el.locked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                </button>
              )}
              <button
                onClick={onDuplicateSelected}
                className="w-7 h-7 inline-flex items-center justify-center rounded-full text-[#737373] hover:text-black dark:hover:text-slate-100 hover:bg-[#f2f0f0] dark:hover:bg-slate-800 transition-colors"
                title="Duplicate (Ctrl+D)"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={onDeleteSelected}
                className="w-7 h-7 inline-flex items-center justify-center rounded-full text-[#737373] hover:text-rose-600 hover:bg-[#f2f0f0] dark:hover:bg-slate-800 transition-colors"
                title="Delete"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </>
          )}
          {onToggleExpand && (
            <button
              onClick={onToggleExpand}
              className="w-7 h-7 inline-flex items-center justify-center rounded-full text-[#737373] hover:text-black hover:bg-[#f2f0f0] dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
              title={isExpanded ? 'Shrink Properties Panel' : 'Expand Properties Panel'}
            >
              {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
          )}
          {onClose && (
            <button
              onClick={onClose}
              className="w-7 h-7 inline-flex items-center justify-center rounded-full text-[#737373] hover:text-black hover:bg-[#f2f0f0] dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
              title="Hide Properties Panel"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="p-4 space-y-5 text-xs bg-[#faf9f9] dark:bg-slate-950/60 flex-1 overflow-y-auto">
        {selectedElements.length > 1 && (
          <div className="space-y-3">
            <div className="font-medium text-slate-700 dark:text-slate-300">Group &amp; Align</div>
            <div className="flex gap-2">
              <button
                onClick={onGroupSelected}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-md border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200"
              >
                <Group className="w-3.5 h-3.5" /> Group
              </button>
              <button
                onClick={onUngroupSelected}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-md border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200"
              >
                <Ungroup className="w-3.5 h-3.5" /> Ungroup
              </button>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {(['left', 'center', 'right', 'top', 'middle', 'bottom'] as const).map((a) => (
                <button
                  key={a}
                  onClick={() => onAlignAction(a)}
                  className="py-1 px-2 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 capitalize text-slate-700 dark:text-slate-300"
                >
                  {a}
                </button>
              ))}
            </div>
            {selectedElements.length >= 3 && (
              <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="font-medium text-slate-700 dark:text-slate-300">Distribute Evenly</div>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    onClick={() => onDistributeAction('horizontal')}
                    className="py-1.5 px-2 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                  >
                    Horizontally
                  </button>
                  <button
                    onClick={() => onDistributeAction('vertical')}
                    className="py-1.5 px-2 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                  >
                    Vertically
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {!el && selectedElements.length === 0 && (
          <>
            <div className="space-y-2.5">
              <div className="font-medium text-slate-700 dark:text-slate-300">Slide Title</div>
              <input
                type="text"
                value={slide.title}
                onChange={(e) => onUpdateSlide({ title: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
              />
              <label className="flex items-center justify-between pt-1 cursor-pointer">
                <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                  <EyeOff className="w-3.5 h-3.5 text-slate-400" /> Hide in Slideshow
                </span>
                <input
                  type="checkbox"
                  checked={Boolean(slide.hidden)}
                  onChange={(e) => onUpdateSlide({ hidden: e.target.checked })}
                  className="accent-blue-600"
                />
              </label>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="font-medium text-slate-700 dark:text-slate-300">Apply Slide Layout</div>
              <select
                value={slide.layout ?? ''}
                onChange={(e) => {
                  if (e.target.value) onApplyLayout(e.target.value as SlideLayoutKind);
                }}
                className="w-full px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
              >
                <option value="">Choose layout to apply...</option>
                {SLIDE_LAYOUTS.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="font-medium text-slate-700 dark:text-slate-300">Background Fill &amp; Gradient</div>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={slide.backgroundColor}
                  onChange={(e) => onUpdateSlide({ backgroundColor: e.target.value, backgroundGradient: undefined })}
                  className="w-7 h-7 rounded cursor-pointer border border-slate-200 dark:border-slate-700 bg-transparent"
                />
                <input
                  type="text"
                  value={slide.backgroundColor}
                  onChange={(e) => onUpdateSlide({ backgroundColor: e.target.value })}
                  className="flex-1 px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-slate-800 dark:text-slate-200"
                />
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {SLIDE_GRADIENTS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => onUpdateSlide({ backgroundColor: g.bg, backgroundGradient: g.gradient })}
                    className={`h-7 rounded border text-[10px] font-medium truncate px-1 ${
                      slide.backgroundGradient === g.gradient
                        ? 'border-blue-600 ring-1 ring-blue-600'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                    style={{
                      backgroundColor: g.bg,
                      backgroundImage: g.gradient,
                      color: g.bg.startsWith('#0') || g.bg.startsWith('#1') ? '#F8FAFC' : '#0F172A',
                    }}
                    title={g.name}
                  >
                    {g.name.split(' ')[0]}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={onApplyBackgroundAll}
                className="w-full py-1.5 px-2.5 rounded-md border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-medium"
              >
                Apply Background to All Slides
              </button>
              {slide.backgroundImageUrl && (
                <div className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-slate-700 dark:text-slate-200">Background Photo Scrim</span>
                    <button
                      onClick={() => onUpdateSlide({ backgroundImageUrl: undefined, backgroundOverlay: 0 })}
                      className="text-[11px] text-rose-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>Dark Overlay</span>
                    <span className="font-mono tabular-nums">
                      {Math.round((slide.backgroundOverlay ?? 0) * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={85}
                    step={5}
                    value={Math.round((slide.backgroundOverlay ?? 0) * 100)}
                    onChange={(e) => onUpdateSlide({ backgroundOverlay: Number(e.target.value) / 100 })}
                    className="w-full accent-violet-600"
                  />
                </div>
              )}
            </div>

            <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-slate-700 dark:text-slate-300">Slide Transition</span>
                <div className="flex items-center gap-2">
                  {onPreviewTransition && slide.transition.kind !== 'none' && (
                    <button
                      onClick={onPreviewTransition}
                      className="text-blue-600 dark:text-sky-400 hover:underline font-medium"
                    >
                      Preview
                    </button>
                  )}
                  {onApplyTransitionAll && (
                    <button
                      onClick={onApplyTransitionAll}
                      className="text-slate-600 dark:text-slate-300 hover:underline font-medium"
                    >
                      Apply All
                    </button>
                  )}
                </div>
              </div>
              <select
                value={slide.transition.kind}
                onChange={(e) => {
                  const kind = e.target.value as TransitionKind;
                  const preset = getTransitionPreset(kind);
                  onUpdateSlide({
                    transition: {
                      ...slide.transition,
                      kind,
                      direction: normalizeTransitionDirection(kind, slide.transition.direction),
                      durationMs: preset.defaultDurationMs,
                    },
                  });
                }}
                className="w-full px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
              >
                <option value="none">None</option>
                <optgroup label="Subtle">
                  {TRANSITION_CATALOG.filter((t) => t.category === 'subtle').map((t) => (
                    <option key={t.kind} value={t.kind}>
                      {t.label}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Exciting">
                  {TRANSITION_CATALOG.filter((t) => t.category === 'exciting').map((t) => (
                    <option key={t.kind} value={t.kind}>
                      {t.label}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Dynamic Content">
                  {TRANSITION_CATALOG.filter((t) => t.category === 'dynamic').map((t) => (
                    <option key={t.kind} value={t.kind}>
                      {t.label}
                    </option>
                  ))}
                </optgroup>
              </select>

              {(() => {
                const transPreset = getTransitionPreset(slide.transition.kind);
                if (transPreset.directions.length === 0) return null;
                const currentDir = normalizeTransitionDirection(
                  slide.transition.kind,
                  slide.transition.direction
                );
                return (
                  <div className="space-y-1">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Effect Options</div>
                    <div className="flex flex-wrap gap-1">
                      {transPreset.directions.map((d) => (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() =>
                            onUpdateSlide({
                              transition: {
                                ...slide.transition,
                                direction: d.id as TransitionDirection,
                              },
                            })
                          }
                          className={`px-2 py-1 rounded-full text-[11px] font-medium transition-colors ${
                            currentDir === d.id
                              ? 'bg-[#9dd2ff] text-black'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {d.label}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })()}

              <div className="grid grid-cols-2 gap-2">
                <label className="space-y-1">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">Sound</span>
                  <select
                    value={slide.transition.sound ?? 'none'}
                    onChange={(e) => {
                      const sound = e.target.value as TransitionSound;
                      onUpdateSlide({
                        transition: { ...slide.transition, sound },
                      });
                      playTransitionSound(sound);
                    }}
                    className="w-full px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[11px]"
                  >
                    {TRANSITION_SOUNDS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">Duration (s)</span>
                  <input
                    type="number"
                    min={0.1}
                    max={10}
                    step={0.25}
                    value={Number(((slide.transition.durationMs || 500) / 1000).toFixed(2))}
                    onChange={(e) =>
                      onUpdateSlide({
                        transition: {
                          ...slide.transition,
                          durationMs: Math.max(100, Math.round((Number(e.target.value) || 0.5) * 1000)),
                        },
                      })
                    }
                    className="w-full px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono tabular-nums text-[11px]"
                  />
                </label>
              </div>

              <input
                type="range"
                min={100}
                max={3000}
                step={50}
                value={slide.transition.durationMs}
                onChange={(e) =>
                  onUpdateSlide({
                    transition: { ...slide.transition, durationMs: Number(e.target.value) },
                  })
                }
                className="w-full accent-blue-600"
              />

              <div className="pt-1 space-y-1.5">
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Advance Slide</div>
                <div className="flex items-center justify-between gap-2">
                  <label className="inline-flex items-center gap-1.5 cursor-pointer text-slate-700 dark:text-slate-300">
                    <input
                      type="checkbox"
                      checked={slide.transition.advanceOnClick !== false}
                      onChange={(e) =>
                        onUpdateSlide({
                          transition: { ...slide.transition, advanceOnClick: e.target.checked },
                        })
                      }
                      className="accent-blue-600"
                    />
                    <span>On Mouse Click</span>
                  </label>
                  <div className="inline-flex items-center gap-1">
                    <label className="inline-flex items-center gap-1 cursor-pointer text-slate-700 dark:text-slate-300">
                      <input
                        type="checkbox"
                        checked={Boolean(
                          slide.transition.autoAdvanceAfterMs && slide.transition.autoAdvanceAfterMs > 0
                        )}
                        onChange={(e) =>
                          onUpdateSlide({
                            transition: {
                              ...slide.transition,
                              autoAdvanceAfterMs: e.target.checked ? 3000 : 0,
                            },
                          })
                        }
                        className="accent-blue-600"
                      />
                      <span>After</span>
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={120}
                      step={0.5}
                      value={Number(((slide.transition.autoAdvanceAfterMs || 0) / 1000).toFixed(1))}
                      onChange={(e) =>
                        onUpdateSlide({
                          transition: {
                            ...slide.transition,
                            autoAdvanceAfterMs: Math.max(
                              0,
                              Math.round((Number(e.target.value) || 0) * 1000)
                            ),
                          },
                        })
                      }
                      className="w-12 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono tabular-nums text-[11px] text-right"
                    />
                    <span className="text-[10px] text-slate-400">s</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Animation Timeline
                </span>
                <div className="flex items-center gap-2">
                  {onOpenAnimationPane && (
                    <button
                      onClick={onOpenAnimationPane}
                      className="text-emerald-600 dark:text-emerald-400 hover:underline font-medium"
                    >
                      Pane
                    </button>
                  )}
                  <button
                    onClick={onPreviewAnimations}
                    className="text-blue-600 dark:text-sky-400 hover:underline font-medium"
                  >
                    Play
                  </button>
                </div>
              </div>
              {animatedList.length === 0 ? (
                <p className="text-slate-400 dark:text-slate-500">
                  Select any element on the canvas to attach entrance animations.
                </p>
              ) : (
                <div className="space-y-1.5">
                  {animatedList.map((item, idx) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between px-2.5 py-1.5 rounded bg-slate-50 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700/70"
                    >
                      <span className="truncate font-medium text-slate-700 dark:text-slate-200">
                        {idx + 1}. {item.type} · {item.animation?.kind}
                      </span>
                      <span className="font-mono tabular-nums text-slate-500">
                        {item.animation?.delayMs}ms
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {el && (
          <>
            {/* Geometry */}
            <div className="space-y-2">
              <div className="font-medium text-slate-700 dark:text-slate-300">Geometry &amp; Effects</div>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    ['X', 'x'],
                    ['Y', 'y'],
                    ['W', 'width'],
                    ['H', 'height'],
                    ['Rot °', 'rotation'],
                  ] as const
                ).map(([label, key]) => (
                  <label key={key} className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded px-2 py-1">
                    <span className="text-slate-400 w-7">{label}</span>
                    <input
                      type="number"
                      disabled={Boolean(el.locked)}
                      value={Math.round(el[key] as number)}
                      onChange={(e) => onUpdateElement(el.id, { [key]: Number(e.target.value) || 0 })}
                      className="w-full bg-transparent text-right font-mono tabular-nums text-slate-900 dark:text-slate-100 outline-none disabled:opacity-50"
                    />
                  </label>
                ))}
                <label className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded px-2 py-1">
                  <span className="text-slate-400 w-7">Op</span>
                  <input
                    type="number"
                    min={0.1}
                    max={1}
                    step={0.1}
                    value={el.opacity}
                    onChange={(e) =>
                      onUpdateElement(el.id, { opacity: Math.min(1, Math.max(0.1, Number(e.target.value) || 1)) })
                    }
                    className="w-full bg-transparent text-right font-mono tabular-nums text-slate-900 dark:text-slate-100 outline-none"
                  />
                </label>
              </div>
              <div className="grid grid-cols-3 gap-1.5 pt-1">
                <button
                  type="button"
                  onClick={() => onUpdateElement(el.id, { flipX: !el.flipX })}
                  className={`inline-flex items-center justify-center gap-1 py-1 rounded border text-[11px] ${
                    el.flipX
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                  title="Flip Horizontal"
                >
                  <FlipHorizontal2 className="w-3.5 h-3.5" /> Flip X
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateElement(el.id, { flipY: !el.flipY })}
                  className={`inline-flex items-center justify-center gap-1 py-1 rounded border text-[11px] ${
                    el.flipY
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                  title="Flip Vertical"
                >
                  <FlipVertical2 className="w-3.5 h-3.5" /> Flip Y
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateElement(el.id, { shadow: !el.shadow })}
                  className={`py-1 rounded border text-[11px] ${
                    el.shadow
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                  title="Drop Shadow"
                >
                  Shadow
                </button>
              </div>
            </div>

            {/* Alignment & Layers */}
            <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between text-slate-700 dark:text-slate-300 font-medium">
                <span className="inline-flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5" /> Layers &amp; Align
                </span>
                {el.groupId && (
                  <button
                    onClick={onUngroupSelected}
                    className="text-blue-600 dark:text-sky-400 hover:underline"
                  >
                    Ungroup
                  </button>
                )}
              </div>
              <div className="grid grid-cols-4 gap-1">
                <button
                  onClick={() => onLayerAction('front')}
                  className="py-1 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                  title="Bring to Front"
                >
                  Front
                </button>
                <button
                  onClick={() => onLayerAction('forward')}
                  className="py-1 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 flex justify-center"
                  title="Bring Forward"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onLayerAction('backward')}
                  className="py-1 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 flex justify-center"
                  title="Send Backward"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onLayerAction('back')}
                  className="py-1 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                  title="Send to Back"
                >
                  Back
                </button>
              </div>
              <div className="grid grid-cols-3 gap-1">
                <button
                  onClick={() => onAlignAction('left')}
                  className="py-1 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 flex justify-center"
                  title="Align Left"
                >
                  <AlignLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onAlignAction('center')}
                  className="py-1 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 flex justify-center"
                  title="Align Center"
                >
                  <AlignCenter className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onAlignAction('right')}
                  className="py-1 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 flex justify-center"
                  title="Align Right"
                >
                  <AlignRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Interactive Link & Action */}
            <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between text-slate-700 dark:text-slate-300 font-medium">
                <span className="inline-flex items-center gap-1">
                  <Link2 className="w-3.5 h-3.5 text-[#0b57d0]" /> Link &amp; Action
                </span>
                {(el.linkUrl || el.linkSlideId || el.linkAction) && (
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateElement(el.id, {
                        linkUrl: undefined,
                        linkSlideId: undefined,
                        linkAction: undefined,
                      })
                    }
                    className="text-[11px] text-rose-500 hover:underline"
                  >
                    Clear
                  </button>
                )}
              </div>
              <select
                value={el.linkAction ?? ''}
                onChange={(e) =>
                  onUpdateElement(el.id, {
                    linkAction: (e.target.value || undefined) as 'next' | 'prev' | 'first' | 'last' | undefined,
                    linkSlideId: undefined,
                    linkUrl: undefined,
                  })
                }
                className="w-full px-2 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
              >
                <option value="">Navigation Action: None</option>
                <option value="next">Action: Next Slide</option>
                <option value="prev">Action: Previous Slide</option>
                <option value="first">Action: First Slide (Home)</option>
                <option value="last">Action: Last Slide (End)</option>
              </select>
              <select
                value={el.linkSlideId ?? ''}
                onChange={(e) =>
                  onUpdateElement(el.id, {
                    linkSlideId: e.target.value || undefined,
                    linkAction: undefined,
                    linkUrl: undefined,
                  })
                }
                className="w-full px-2 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
              >
                <option value="">Jump to Slide: None</option>
                {presentation.slides.map((s, idx) => (
                  <option key={s.id} value={s.id}>
                    Slide {idx + 1}: {s.title}
                  </option>
                ))}
              </select>
              <input
                type="url"
                value={el.linkUrl ?? ''}
                onChange={(e) =>
                  onUpdateElement(el.id, {
                    linkUrl: e.target.value || undefined,
                    linkAction: undefined,
                    linkSlideId: undefined,
                  })
                }
                placeholder="Web URL (https://...)"
                className="w-full px-2 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
              />
            </div>

            {/* Text Specific */}
            {el.type === 'text' && (
              <div className="space-y-2.5 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="font-medium text-slate-700 dark:text-slate-300">Typography</div>
                <select
                  value={el.fontFamily}
                  onChange={(e) => onUpdateElement(el.id, { fontFamily: e.target.value })}
                  className="w-full px-2 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                >
                  {FONT_FAMILY_GROUPS.map((grp) => (
                    <optgroup key={grp.group} label={grp.group}>
                      {grp.fonts.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                <div className="grid grid-cols-2 gap-2">
                  <label className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded px-2 py-1">
                    <span className="text-slate-400">Size</span>
                    <input
                      type="number"
                      min={10}
                      max={96}
                      value={el.fontSize}
                      onChange={(e) => onUpdateElement(el.id, { fontSize: Number(e.target.value) || 14 })}
                      className="w-full bg-transparent text-right font-mono tabular-nums outline-none"
                    />
                  </label>
                  <select
                    value={el.listStyle}
                    onChange={(e) =>
                      onUpdateElement(el.id, { listStyle: e.target.value as 'none' | 'bullet' | 'number' })
                    }
                    className="px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    <option value="none">Plain</option>
                    <option value="bullet">Bullets</option>
                    <option value="number">Numbered</option>
                  </select>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() =>
                      onUpdateElement(el.id, { fontWeight: el.fontWeight === '700' ? '400' : '700' })
                    }
                    className={`flex-1 py-1 rounded border font-bold ${
                      el.fontWeight === '700'
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    B
                  </button>
                  <button
                    onClick={() => onUpdateElement(el.id, { italic: !el.italic })}
                    className={`flex-1 py-1 rounded border italic ${
                      el.italic
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    I
                  </button>
                  <button
                    onClick={() => onUpdateElement(el.id, { underline: !el.underline })}
                    className={`flex-1 py-1 rounded border underline ${
                      el.underline
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    U
                  </button>
                  <button
                    onClick={() => onUpdateElement(el.id, { align: 'left' })}
                    className={`flex-1 py-1 rounded border flex justify-center ${
                      el.align === 'left' ? 'bg-slate-200 dark:bg-slate-700' : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <AlignLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onUpdateElement(el.id, { align: 'center' })}
                    className={`flex-1 py-1 rounded border flex justify-center ${
                      el.align === 'center' ? 'bg-slate-200 dark:bg-slate-700' : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <AlignCenter className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onUpdateElement(el.id, { align: 'right' })}
                    className={`flex-1 py-1 rounded border flex justify-center ${
                      el.align === 'right' ? 'bg-slate-200 dark:bg-slate-700' : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <AlignRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <label className="flex items-center justify-between px-2 py-1 rounded border border-slate-200 dark:border-slate-700">
                    <span>Text</span>
                    <input
                      type="color"
                      value={el.color}
                      onChange={(e) => onUpdateElement(el.id, { color: e.target.value })}
                      className="w-5 h-5 cursor-pointer"
                    />
                  </label>
                  <label className="flex items-center justify-between px-2 py-1 rounded border border-slate-200 dark:border-slate-700">
                    <span>Fill</span>
                    <div className="flex items-center gap-1">
                      {el.backgroundColor !== 'transparent' && (
                        <button
                          type="button"
                          onClick={() => onUpdateElement(el.id, { backgroundColor: 'transparent' })}
                          className="text-[10px] text-slate-400 hover:text-rose-500"
                          title="Clear fill"
                        >
                          Clear
                        </button>
                      )}
                      <input
                        type="color"
                        value={el.backgroundColor === 'transparent' ? '#ffffff' : el.backgroundColor}
                        onChange={(e) => onUpdateElement(el.id, { backgroundColor: e.target.value })}
                        className="w-5 h-5 cursor-pointer"
                      />
                    </div>
                  </label>
                </div>

                {/* Canva Text Effects & Spacing */}
                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-slate-700 dark:text-slate-300">Effects &amp; Spacing</span>
                    <button
                      type="button"
                      onClick={() => onUpdateElement(el.id, { uppercase: !el.uppercase })}
                      className={`px-2 py-0.5 rounded border text-[10px] font-semibold ${
                        el.uppercase
                          ? 'bg-violet-600 text-white border-violet-600'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                      title="Toggle UPPERCASE"
                    >
                      AA
                    </button>
                  </div>
                  <div className="grid grid-cols-5 gap-1">
                    {(['none', 'lift', 'shadow', 'neon', 'hollow'] as const).map((eff) => (
                      <button
                        key={eff}
                        type="button"
                        onClick={() => onUpdateElement(el.id, { textEffect: eff })}
                        className={`py-1 rounded border text-[10px] capitalize ${
                          (el.textEffect ?? 'none') === eff
                            ? 'bg-violet-600 text-white border-violet-600'
                            : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {eff}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded px-2 py-1">
                      <span className="text-slate-400">Track</span>
                      <input
                        type="number"
                        min={-2}
                        max={20}
                        step={0.5}
                        value={el.letterSpacing ?? 0}
                        onChange={(e) => onUpdateElement(el.id, { letterSpacing: Number(e.target.value) || 0 })}
                        className="w-full bg-transparent text-right font-mono tabular-nums outline-none"
                      />
                    </label>
                    <label className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded px-2 py-1">
                      <span className="text-slate-400">Radius</span>
                      <input
                        type="number"
                        min={0}
                        max={48}
                        value={el.borderRadius ?? 6}
                        onChange={(e) => onUpdateElement(el.id, { borderRadius: Number(e.target.value) || 0 })}
                        className="w-full bg-transparent text-right font-mono tabular-nums outline-none"
                      />
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* Image Filters & Frames (Canva) */}
            {el.type === 'image' && (
              <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-slate-700 dark:text-slate-300">Photo Filters &amp; Frame</span>
                  {onSetImageAsBackground && (
                    <button
                      type="button"
                      onClick={() => onSetImageAsBackground(el.id)}
                      className="text-[11px] font-medium text-violet-600 dark:text-sky-400 hover:underline"
                    >
                      Set as BG
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-1">
                  {(
                    [
                      ['none', 'Plain'],
                      ['rounded', 'Round'],
                      ['squircle', 'Squircle'],
                      ['pill', 'Pill'],
                      ['circle', 'Circle'],
                      ['arch', 'Arch'],
                      ['hexagon', 'Hex'],
                      ['diamond', 'Diamond'],
                      ['star', 'Star'],
                    ] as [ImageFrameShape, string][]
                  ).map(([shape, lbl]) => (
                    <button
                      key={shape}
                      type="button"
                      onClick={() => onUpdateElement(el.id, { frameShape: shape })}
                      className={`py-1 rounded border text-[10px] ${
                        (el.frameShape ?? 'none') === shape
                          ? 'bg-[#9dd2ff] text-black border-[#0b57d0] font-medium'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-4 gap-1">
                  {IMAGE_FILTER_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() =>
                        onUpdateElement(el.id, {
                          brightness: preset.brightness,
                          contrast: preset.contrast,
                          saturate: preset.saturate,
                          grayscale: preset.grayscale,
                          blur: preset.blur,
                        })
                      }
                      className="py-1 px-1 rounded border border-slate-200 dark:border-slate-700 hover:border-[#0b57d0] text-[10px] truncate text-slate-700 dark:text-slate-200"
                    >
                      {preset.label.split(' ')[0]}
                    </button>
                  ))}
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] text-slate-500">
                    <span>Brightness</span>
                    <span className="font-mono tabular-nums">{el.brightness ?? 100}%</span>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={150}
                    value={el.brightness ?? 100}
                    onChange={(e) => onUpdateElement(el.id, { brightness: Number(e.target.value) })}
                    className="w-full accent-violet-600"
                  />
                  <div className="flex justify-between text-[11px] text-slate-500">
                    <span>Contrast</span>
                    <span className="font-mono tabular-nums">{el.contrast ?? 100}%</span>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={160}
                    value={el.contrast ?? 100}
                    onChange={(e) => onUpdateElement(el.id, { contrast: Number(e.target.value) })}
                    className="w-full accent-violet-600"
                  />
                  <div className="flex justify-between text-[11px] text-slate-500">
                    <span>Saturation</span>
                    <span className="font-mono tabular-nums">{el.saturate ?? 100}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={180}
                    value={el.saturate ?? 100}
                    onChange={(e) => onUpdateElement(el.id, { saturate: Number(e.target.value) })}
                    className="w-full accent-violet-600"
                  />
                  <div className="flex justify-between text-[11px] text-slate-500">
                    <span>Blur</span>
                    <span className="font-mono tabular-nums">{el.blur ?? 0}px</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={8}
                    step={0.5}
                    value={el.blur ?? 0}
                    onChange={(e) => onUpdateElement(el.id, { blur: Number(e.target.value) })}
                    className="w-full accent-violet-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <label className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded px-2 py-1">
                    <span className="text-slate-400">Border</span>
                    <input
                      type="number"
                      min={0}
                      max={16}
                      value={el.borderWidth ?? 0}
                      onChange={(e) => onUpdateElement(el.id, { borderWidth: Number(e.target.value) || 0 })}
                      className="w-full bg-transparent text-right font-mono tabular-nums outline-none"
                    />
                  </label>
                  <label className="flex items-center justify-between px-2 py-1 rounded border border-slate-200 dark:border-slate-700">
                    <span>Color</span>
                    <input
                      type="color"
                      value={el.borderColor || '#FFFFFF'}
                      onChange={(e) => onUpdateElement(el.id, { borderColor: e.target.value })}
                      className="w-5 h-5 cursor-pointer"
                    />
                  </label>
                </div>
              </div>
            )}

            {/* Shape Specific */}
            {el.type === 'shape' && (
              <div className="space-y-2.5 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="font-medium text-slate-700 dark:text-slate-300">Shape Style</div>
                <div className="grid grid-cols-2 gap-2">
                  <label className="flex items-center justify-between px-2 py-1 rounded border border-slate-200 dark:border-slate-700">
                    <span>Fill</span>
                    <input
                      type="color"
                      value={el.fill === 'transparent' ? '#2563EB' : el.fill}
                      onChange={(e) => onUpdateElement(el.id, { fill: e.target.value })}
                      className="w-5 h-5 cursor-pointer"
                    />
                  </label>
                  <label className="flex items-center justify-between px-2 py-1 rounded border border-slate-200 dark:border-slate-700">
                    <span>Stroke</span>
                    <input
                      type="color"
                      value={el.stroke === 'transparent' ? '#0F172A' : el.stroke}
                      onChange={(e) => onUpdateElement(el.id, { stroke: e.target.value, strokeWidth: Math.max(1, el.strokeWidth) })}
                      className="w-5 h-5 cursor-pointer"
                    />
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <label className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded px-2 py-1">
                    <span className="text-slate-400">Border</span>
                    <input
                      type="number"
                      min={0}
                      max={16}
                      value={el.strokeWidth}
                      onChange={(e) => onUpdateElement(el.id, { strokeWidth: Number(e.target.value) || 0 })}
                      className="w-full bg-transparent text-right font-mono tabular-nums outline-none"
                    />
                  </label>
                  <label className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded px-2 py-1">
                    <span className="text-slate-400">Radius</span>
                    <input
                      type="number"
                      min={0}
                      max={48}
                      value={el.cornerRadius}
                      onChange={(e) => onUpdateElement(el.id, { cornerRadius: Number(e.target.value) || 0 })}
                      className="w-full bg-transparent text-right font-mono tabular-nums outline-none"
                    />
                  </label>
                </div>
                <input
                  type="text"
                  value={el.label ?? ''}
                  onChange={(e) => onUpdateElement(el.id, { label: e.target.value })}
                  placeholder="Inner shape label (or double-click)"
                  className="w-full px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
                {el.label && (
                  <div className="grid grid-cols-2 gap-2">
                    <label className="flex items-center justify-between px-2 py-1 rounded border border-slate-200 dark:border-slate-700">
                      <span>Label</span>
                      <input
                        type="color"
                        value={el.labelColor ?? '#ffffff'}
                        onChange={(e) => onUpdateElement(el.id, { labelColor: e.target.value })}
                        className="w-5 h-5 cursor-pointer"
                      />
                    </label>
                    <label className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded px-2 py-1">
                      <span className="text-slate-400">Size</span>
                      <input
                        type="number"
                        min={10}
                        max={48}
                        value={el.labelSize ?? 14}
                        onChange={(e) => onUpdateElement(el.id, { labelSize: Number(e.target.value) || 14 })}
                        className="w-full bg-transparent text-right font-mono tabular-nums outline-none"
                      />
                    </label>
                  </div>
                )}
              </div>
            )}

            {/* Chart Specific */}
            {el.type === 'chart' && (
              <div className="space-y-2.5 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="font-medium text-slate-700 dark:text-slate-300">Chart Configuration</div>
                <select
                  value={el.chartType}
                  onChange={(e) => onUpdateElement(el.id, { chartType: e.target.value as ChartKind })}
                  className="w-full px-2 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option value="bar">Bar Chart</option>
                  <option value="line">Line Chart</option>
                  <option value="area">Area Chart</option>
                  <option value="pie">Pie Chart</option>
                  <option value="scatter">Scatter Plot</option>
                  <option value="histogram">Histogram</option>
                  <option value="boxplot">Box Plot</option>
                  <option value="heatmap">Heatmap</option>
                </select>
                <button
                  onClick={() => onOpenChartEditor(el.id)}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" /> Open Data Spreadsheet
                </button>
              </div>
            )}

            {/* Table Specific */}
            {el.type === 'table' && (
              <div className="space-y-2.5 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="font-medium text-slate-700 dark:text-slate-300">Table Design &amp; Structure</div>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    onClick={() => {
                      const cols = el.rows[0]?.length ?? 3;
                      onUpdateElement(el.id, {
                        rows: [...el.rows, Array.from({ length: cols }, () => '—')],
                      });
                    }}
                    className="py-1.5 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    + Row
                  </button>
                  <button
                    disabled={el.rows.length <= 1}
                    onClick={() => {
                      if (el.rows.length > 1) {
                        onUpdateElement(el.id, { rows: el.rows.slice(0, -1) });
                      }
                    }}
                    className="py-1.5 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40"
                  >
                    - Row
                  </button>
                  <button
                    onClick={() => {
                      onUpdateElement(el.id, {
                        rows: el.rows.map((r, i) => [...r, i === 0 ? `Col ${r.length + 1}` : '0']),
                      });
                    }}
                    className="py-1.5 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    + Column
                  </button>
                  <button
                    disabled={(el.rows[0]?.length ?? 1) <= 1}
                    onClick={() => {
                      if ((el.rows[0]?.length ?? 1) > 1) {
                        onUpdateElement(el.id, { rows: el.rows.map((r) => r.slice(0, -1)) });
                      }
                    }}
                    className="py-1.5 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40"
                  >
                    - Column
                  </button>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={el.headerRow}
                      onChange={(e) => onUpdateElement(el.id, { headerRow: e.target.checked })}
                      className="accent-blue-600"
                    />
                    Header Row
                  </label>
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(el.bandedRows)}
                      onChange={(e) => onUpdateElement(el.id, { bandedRows: e.target.checked })}
                      className="accent-blue-600"
                    />
                    Banded Rows
                  </label>
                </div>

                <div className="grid grid-cols-5 gap-1.5 pt-1">
                  {TABLE_STYLE_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() =>
                        onUpdateElement(el.id, {
                          headerBg: preset.headerBg,
                          headerColor: preset.headerColor,
                          cellBg: preset.cellBg,
                          bandedBg: preset.bandedBg,
                          cellColor: preset.cellColor,
                          borderColor: preset.borderColor,
                          bandedRows: true,
                        })
                      }
                      className="h-6 rounded border border-slate-300 dark:border-slate-700 overflow-hidden flex flex-col"
                      title={preset.name}
                    >
                      <span className="h-2.5 w-full" style={{ backgroundColor: preset.headerBg }} />
                      <span className="flex-1 w-full" style={{ backgroundColor: preset.bandedBg }} />
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-slate-500">Double-click any cell on the canvas to edit values.</p>
              </div>
            )}

            {/* Equation Specific */}
            {el.type === 'equation' && (
              <div className="space-y-2.5 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-slate-700 dark:text-slate-300">Formula (LaTeX)</span>
                </div>
                <textarea
                  rows={3}
                  value={el.latex}
                  spellCheck={false}
                  onChange={(e) => onUpdateElement(el.id, { latex: e.target.value })}
                  className="w-full p-2 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-xs"
                />
                <div className="px-2.5 py-1.5 rounded border border-indigo-200/70 dark:border-indigo-900 bg-indigo-50/60 dark:bg-indigo-950/40 font-serif italic text-xs text-indigo-950 dark:text-indigo-200 break-words">
                  {formatLatexToUnicode(el.latex) || '—'}
                </div>
                <div className="flex flex-wrap gap-1">
                  {LATEX_QUICK_SYMBOLS.slice(0, 18).map((sym) => (
                    <button
                      key={sym.label}
                      type="button"
                      title={`${sym.title}: ${sym.snippet}`}
                      onClick={() =>
                        onUpdateElement(el.id, {
                          latex: `${el.latex}${el.latex.endsWith(' ') || !el.latex ? '' : ' '}${sym.snippet}`,
                        })
                      }
                      className="px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-indigo-50 text-[11px] font-serif text-slate-800 dark:text-slate-200"
                    >
                      {sym.label}
                    </button>
                  ))}
                </div>
                <select
                  value=""
                  onChange={(e) => {
                    if (e.target.value) onUpdateElement(el.id, { latex: e.target.value });
                  }}
                  className="w-full px-2 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option value="">Load equation preset...</option>
                  {EQUATION_PRESETS.map((p) => (
                    <option key={p.label} value={p.latex}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Animation Settings */}
            <div className="space-y-2.5 pt-3 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <span className="font-medium text-slate-700 dark:text-slate-300">Object Animation</span>
                <div className="flex items-center gap-2">
                  {onOpenAnimationPane && (
                    <button
                      onClick={onOpenAnimationPane}
                      className="text-emerald-600 dark:text-emerald-400 hover:underline font-medium"
                    >
                      Pane
                    </button>
                  )}
                  <button
                    onClick={onPreviewAnimations}
                    className="text-blue-600 dark:text-sky-400 hover:underline font-medium"
                  >
                    Preview
                  </button>
                </div>
              </div>

              <select
                value={el.animation?.kind ?? 'none'}
                onChange={(e) => {
                  const nextKind = e.target.value as AnimationKind;
                  const preset = getAnimationPreset(nextKind);
                  onUpdateElement(el.id, {
                    animation:
                      nextKind === 'none'
                        ? undefined
                        : {
                            kind: nextKind,
                            durationMs: preset.defaultDurationMs,
                            delayMs: el.animation?.delayMs ?? 0,
                            order: el.animation?.order ?? getNextAnimationOrder(slide.elements),
                            direction: normalizeDirection(nextKind, el.animation?.direction),
                            trigger: el.animation?.trigger ?? 'on_click',
                            easing: el.animation?.easing ?? 'smooth',
                            repeatCount: el.animation?.repeatCount ?? 1,
                            chained: el.animation?.chained,
                          },
                  });
                }}
                className="w-full px-2 py-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              >
                <option value="none">None</option>
                {(['entrance', 'emphasis', 'exit'] as const).map((cat) => (
                  <optgroup key={cat} label={cat.toUpperCase()}>
                    {ANIMATION_CATALOG.filter((a) => a.category === cat).map((a) => (
                      <option key={a.kind} value={a.kind}>
                        {a.label}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>

              {el.animation && el.animation.kind !== 'none' && (() => {
                const preset = getAnimationPreset(el.animation.kind);
                return (
                  <div className="space-y-2">
                    {preset.directions.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {preset.directions.map((d) => (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() =>
                              onUpdateElement(el.id, {
                                animation: { ...el.animation!, direction: d.id as AnimationDirection },
                              })
                            }
                            className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                              (el.animation!.direction ?? preset.defaultDirection) === d.id
                                ? 'bg-[#9dd2ff] text-black'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            {d.label}
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-2">
                      <select
                        value={el.animation.trigger ?? 'with_previous'}
                        onChange={(e) =>
                          onUpdateElement(el.id, {
                            animation: { ...el.animation!, trigger: e.target.value as AnimationTrigger },
                          })
                        }
                        className="px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[11px]"
                      >
                        {TRIGGER_OPTIONS.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.label}
                          </option>
                        ))}
                      </select>

                      <select
                        value={el.animation.easing ?? 'smooth'}
                        onChange={(e) =>
                          onUpdateElement(el.id, {
                            animation: { ...el.animation!, easing: e.target.value as AnimationEasing },
                          })
                        }
                        className="px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[11px]"
                      >
                        {EASING_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-3 gap-1.5">
                      <label className="flex items-center gap-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded px-2 py-1">
                        <span className="text-slate-400">Dur</span>
                        <input
                          type="number"
                          step={50}
                          min={100}
                          value={el.animation.durationMs}
                          onChange={(e) =>
                            onUpdateElement(el.id, {
                              animation: { ...el.animation!, durationMs: Number(e.target.value) || 400 },
                            })
                          }
                          className="w-full bg-transparent text-right font-mono tabular-nums outline-none"
                        />
                      </label>
                      <label className="flex items-center gap-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded px-2 py-1">
                        <span className="text-slate-400">Delay</span>
                        <input
                          type="number"
                          step={50}
                          min={0}
                          value={el.animation.delayMs}
                          onChange={(e) =>
                            onUpdateElement(el.id, {
                              animation: { ...el.animation!, delayMs: Number(e.target.value) || 0 },
                            })
                          }
                          className="w-full bg-transparent text-right font-mono tabular-nums outline-none"
                        />
                      </label>
                      <select
                        value={el.animation.repeatCount ?? 1}
                        onChange={(e) =>
                          onUpdateElement(el.id, {
                            animation: { ...el.animation!, repeatCount: Number(e.target.value) },
                          })
                        }
                        className="px-1.5 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[11px]"
                      >
                        <option value={1}>1×</option>
                        <option value={2}>2×</option>
                        <option value={3}>3×</option>
                        <option value={0}>Loop</option>
                      </select>
                    </div>
                  </div>
                );
              })()}
            </div>
          </>
        )}
      </div>
    </aside>
  );
};
