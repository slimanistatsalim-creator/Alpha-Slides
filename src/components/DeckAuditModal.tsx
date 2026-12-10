import React, { useMemo } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Info,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import {
  auditPresentation,
  DeckAuditIssue,
} from '../core/deckAuditEngine';
import { Presentation } from '../core/types';

interface DeckAuditModalProps {
  presentation: Presentation;
  onJumpToSlide: (slideId: string, elementId?: string) => void;
  onFixSingleIssue: (issue: DeckAuditIssue) => void;
  onFixAllIssues: () => void;
  onClose: () => void;
}

export const DeckAuditModal: React.FC<DeckAuditModalProps> = ({
  presentation,
  onJumpToSlide,
  onFixSingleIssue,
  onFixAllIssues,
  onClose,
}) => {
  const report = useMemo(() => auditPresentation(presentation), [presentation]);

  const scoreColor =
    report.score >= 85
      ? '#059669'
      : report.score >= 65
      ? '#D97706'
      : '#DC2626';

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-3xl max-h-[88vh] rounded-[28px] bg-[#faf9f9] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600/10 border border-emerald-600/25 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
                Deck Health &amp; Readiness Inspector
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Audits contrast, Arabic RTL alignment, bounds, readability, and speaker notes across all slides
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full inline-flex items-center justify-center text-slate-500 hover:text-black dark:hover:text-white hover:bg-[#f2f0f0] dark:hover:bg-slate-800"
            aria-label="Close Deck Inspector"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Summary Scorecard */}
        <div className="px-6 py-4 bg-white dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className="w-16 h-16 rounded-2xl flex flex-col items-center justify-center text-white font-bold shadow-sm"
              style={{ backgroundColor: scoreColor }}
            >
              <span className="text-xl leading-none">{report.score}</span>
              <span className="text-[10px] opacity-90 mt-0.5">GRADE {report.grade}</span>
            </div>
            <div className="grid grid-cols-3 gap-4 text-xs">
              <div>
                <div className="text-slate-400 text-[10px] font-semibold uppercase">Slides</div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {report.stats.totalSlides}
                </div>
              </div>
              <div>
                <div className="text-slate-400 text-[10px] font-semibold uppercase">Findings</div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {report.issues.length}
                </div>
              </div>
              <div>
                <div className="text-slate-400 text-[10px] font-semibold uppercase">Auto-Fixable</div>
                <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                  {report.stats.autoFixableCount}
                </div>
              </div>
            </div>
          </div>

          {report.stats.autoFixableCount > 0 && (
            <button
              onClick={onFixAllIssues}
              className="inline-flex items-center gap-1.5 px-4 h-9 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Auto-Fix {report.stats.autoFixableCount} Issues
            </button>
          )}
        </div>

        {/* Findings List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-2.5">
          {report.issues.length === 0 ? (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-2">
              <CheckCircle2 className="w-12 h-12 text-emerald-500" />
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                Presentation Ready — 100/100 Health Score
              </div>
              <p className="text-xs text-slate-500 max-w-md">
                Every slide passed contrast, Arabic RTL alignment, frame boundary, font readability, and speaker-notes checks.
              </p>
            </div>
          ) : (
            report.issues.map((issue) => (
              <div
                key={issue.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3 min-w-0 flex-1">
                  <div className="mt-0.5 shrink-0">
                    {issue.severity === 'error' ? (
                      <AlertTriangle className="w-4 h-4 text-rose-500" />
                    ) : issue.severity === 'warning' ? (
                      <AlertTriangle className="w-4 h-4 text-amber-500" />
                    ) : (
                      <Info className="w-4 h-4 text-sky-500" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {issue.title}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold text-slate-600 dark:text-slate-300">
                        Slide {issue.slideIndex + 1}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {issue.detail}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {issue.autoFixable && (
                    <button
                      onClick={() => onFixSingleIssue(issue)}
                      className="inline-flex items-center gap-1 px-3 h-7 rounded-full bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:hover:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold transition-colors"
                    >
                      <Wrench className="w-3 h-3" /> Fix
                    </button>
                  )}
                  <button
                    onClick={() => {
                      onJumpToSlide(issue.slideId, issue.elementId);
                      onClose();
                    }}
                    className="inline-flex items-center gap-1 px-3 h-7 rounded-full bg-[#f2f0f0] hover:bg-[#e5e2e2] dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-[11px] font-semibold transition-colors"
                  >
                    Inspect <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
