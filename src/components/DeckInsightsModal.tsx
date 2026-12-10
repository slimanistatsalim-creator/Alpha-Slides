import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Clock,
  History,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import {
  computeDeckAnalytics,
  DeckSnapshot,
  deleteDeckSnapshot,
  formatDurationCompact,
  loadDeckSnapshots,
  saveDeckSnapshot,
} from '../core/deckAnalyticsEngine';
import { Presentation } from '../core/types';

interface DeckInsightsModalProps {
  presentation: Presentation;
  onJumpToSlide: (slideId: string) => void;
  onRestoreSnapshot: (restored: Presentation, label: string) => void;
  onClose: () => void;
}

export const DeckInsightsModal: React.FC<DeckInsightsModalProps> = ({
  presentation,
  onJumpToSlide,
  onRestoreSnapshot,
  onClose,
}) => {
  const [tab, setTab] = useState<'analytics' | 'snapshots'>('analytics');
  const [wpm, setWpm] = useState<number>(130);
  const [snapshotLabel, setSnapshotLabel] = useState('');
  const [snapshots, setSnapshots] = useState<DeckSnapshot[]>(() =>
    loadDeckSnapshots(presentation.id)
  );

  const summary = useMemo(
    () => computeDeckAnalytics(presentation, wpm),
    [presentation, wpm]
  );

  const maxSlideWords = Math.max(
    1,
    ...summary.slideBreakdown.map((s) => s.slideWords + s.notesWords)
  );

  const handleSaveSnapshot = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = saveDeckSnapshot(
      presentation,
      snapshotLabel || `Checkpoint · ${presentation.slides.length} slides`
    );
    setSnapshots(updated);
    setSnapshotLabel('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-4xl max-h-[88vh] rounded-[24px] bg-[#faf9f9] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#0b57d0]/10 border border-[#0b57d0]/25 flex items-center justify-center">
              <BarChart3 className="w-4 h-4 text-[#0b57d0]" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white leading-tight">
                Deck Pacing Analytics &amp; Version Snapshots
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Inspect speaking duration, slide density, asset mix, and restore saved milestones
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
              <button
                onClick={() => setTab('analytics')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  tab === 'analytics'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Pacing &amp; Metrics
              </button>
              <button
                onClick={() => setTab('snapshots')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  tab === 'snapshots'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Snapshots ({snapshots.length})
              </button>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full inline-flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Close Insights"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {tab === 'analytics' ? (
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* WPM Pace Selector + Summary Metrics */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                <Clock className="w-3.5 h-3.5 text-[#0b57d0]" />
                <span>Speaking Pace:</span>
                <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
                  {[
                    { label: 'Measured (110 WPM)', val: 110 },
                    { label: 'Natural (130 WPM)', val: 130 },
                    { label: 'Keynote (155 WPM)', val: 155 },
                  ].map((opt) => (
                    <button
                      key={opt.val}
                      onClick={() => setWpm(opt.val)}
                      className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
                        wpm === opt.val
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                          : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {summary.visibleSlides} playable / {summary.totalSlides} total slides
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Est. Talk Time</div>
                <div className="text-xl font-bold text-slate-900 dark:text-white font-mono tabular-nums mt-1">
                  {formatDurationCompact(summary.estimatedTotalSec)}
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Slide / Notes Words</div>
                <div className="text-xl font-bold text-slate-900 dark:text-white font-mono tabular-nums mt-1">
                  {summary.totalSlideWords} / {summary.totalNotesWords}
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Elements &amp; Ink</div>
                <div className="text-xl font-bold text-slate-900 dark:text-white font-mono tabular-nums mt-1">
                  {summary.totalElements} · {summary.totalInkStrokes} ink
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Notes Coverage</div>
                <div className="text-xl font-bold text-slate-900 dark:text-white font-mono tabular-nums mt-1">
                  {summary.notesCoveragePct}% · {summary.animatedElements} anim
                </div>
              </div>
            </div>

            {/* Element Composition Strip */}
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5">
              <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                Object Composition Breakdown
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                {(
                  [
                    ['Text', summary.elementMix.text],
                    ['Shapes', summary.elementMix.shape],
                    ['Images', summary.elementMix.image],
                    ['Charts', summary.elementMix.chart],
                    ['Tables', summary.elementMix.table],
                    ['Equations', summary.elementMix.equation],
                    ['Media', summary.elementMix.media],
                  ] as [string, number][]
                ).map(([label, count]) => (
                  <div key={label} className="flex items-center gap-1.5">
                    <span className="text-slate-500 dark:text-slate-400">{label}:</span>
                    <span className="font-mono font-semibold text-slate-900 dark:text-white">{count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Per-Slide Pacing Table */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                  <tr>
                    <th className="px-4 py-2.5 font-medium">Slide</th>
                    <th className="px-4 py-2.5 font-medium text-right">Elements</th>
                    <th className="px-4 py-2.5 font-medium text-right">Slide Words</th>
                    <th className="px-4 py-2.5 font-medium text-right">Notes Words</th>
                    <th className="px-4 py-2.5 font-medium w-40">Density Bar</th>
                    <th className="px-4 py-2.5 font-medium text-right">Est. Pace</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {summary.slideBreakdown.map((row) => {
                    const barPct = Math.round(((row.slideWords + row.notesWords) / maxSlideWords) * 100);
                    return (
                      <tr
                        key={row.slideId}
                        onClick={() => {
                          onJumpToSlide(row.slideId);
                          onClose();
                        }}
                        className="hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer transition-colors"
                      >
                        <td className="px-4 py-2.5 font-medium text-slate-900 dark:text-slate-100">
                          <span className="font-mono tabular-nums text-slate-400 mr-2">
                            {String(row.slideIndex + 1).padStart(2, '0')}
                          </span>
                          <span className="truncate">{row.title}</span>
                          {row.hidden && (
                            <span className="ml-2 text-[10px] text-amber-600 dark:text-amber-400">
                              Hidden
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-600 dark:text-slate-300">
                          {row.elementsCount}
                        </td>
                        <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-600 dark:text-slate-300">
                          {row.slideWords}
                        </td>
                        <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-600 dark:text-slate-300">
                          {row.notesWords}
                        </td>
                        <td className="px-4 py-2.5">
                          <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-[#0b57d0]"
                              style={{ width: `${Math.max(4, barPct)}%` }}
                            />
                          </div>
                        </td>
                        <td className="px-4 py-2.5 text-right font-mono tabular-nums font-medium text-slate-900 dark:text-white">
                          {row.hidden ? '—' : `${row.estimatedSec}s`}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-6 space-y-5">
            <form onSubmit={handleSaveSnapshot} className="flex flex-wrap items-center gap-2">
              <input
                value={snapshotLabel}
                onChange={(e) => setSnapshotLabel(e.target.value)}
                placeholder="Snapshot milestone label (e.g. Before Executive Polish)..."
                className="flex-1 min-w-[240px] px-3.5 h-9 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 outline-none focus:border-[#0b57d0]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 h-9 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black font-medium text-xs transition-colors"
              >
                <Plus className="w-3.5 h-3.5" /> Save Snapshot
              </button>
            </form>

            {snapshots.length === 0 ? (
              <div className="py-14 text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                <History className="w-8 h-8 text-slate-400 mx-auto" />
                <div className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  No saved snapshots for this presentation yet
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Create version checkpoints before major edits so you can compare and restore anytime.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {snapshots.map((snap) => (
                  <div
                    key={snap.id}
                    className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                        {snap.label}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                        {snap.createdAt} · {snap.slideCount} slides · {snap.elementCount} elements
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => {
                          onRestoreSnapshot(snap.presentation, snap.label);
                          onClose();
                        }}
                        className="inline-flex items-center gap-1 px-3 h-8 rounded-full bg-[#f2f0f0] hover:bg-[#9dd2ff] text-slate-900 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-sky-400 dark:hover:text-slate-950 text-xs font-medium transition-colors"
                      >
                        <RotateCcw className="w-3 h-3" /> Restore
                      </button>
                      <button
                        onClick={() => setSnapshots(deleteDeckSnapshot(presentation.id, snap.id))}
                        className="w-8 h-8 rounded-full inline-flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                        title="Delete snapshot"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
