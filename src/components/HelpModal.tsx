import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Command,
  HelpCircle,
  Keyboard,
  Layers,
  PenTool,
  Presentation,
  Sparkles,
  Wand2,
  X,
} from 'lucide-react';
import { AlphaSlidesLogo } from './AlphaSlidesLogo';

export type HelpSection = 'guide' | 'shortcuts' | 'about';

interface HelpModalProps {
  initialSection?: HelpSection;
  onOpenAddinsLibrary: () => void;
  onOpenBrandModal: () => void;
  onClose: () => void;
}

const GUIDE_CARDS = [
  {
    icon: Wand2,
    color: '#7C3AED',
    title: 'Slide & Deck Generators (توليد الديابو)',
    desc: 'Open Add-ins → SlidesAI Topic-to-Deck Studio to generate 3–8 custom slides in English or Arabic RTL, or use Gamma Narrative Deck, Sequoia Pitch Deck Pro, StoryArc, and Thesis Defense in one click.',
  },
  {
    icon: Presentation,
    color: '#D83B01',
    title: 'Showmaster+++ Broadcast Suite',
    desc: 'Use the Showmaster+++ ribbon tab to insert Intro Countdown slides, Coffee Break Intermission slides, Outro Q&A slides, broadcast Lower Thirds, and Stage Timers.',
  },
  {
    icon: PenTool,
    color: '#0B57D0',
    title: 'Draw, Ruler & Ink-to-Math',
    desc: 'Switch to the Draw tab and pick any Pen, Pencil, Highlighter, Brush, or Fountain pen to sketch directly on slides, snap strokes with the Ruler, or convert ink into Shapes and LaTeX Equations.',
  },
  {
    icon: Layers,
    color: '#059669',
    title: 'Bilingual Arabic RTL & Exports',
    desc: 'Use View → Slide Direction or the RTL Polish add-in for crisp right-to-left Arabic typography (Cairo & Tajawal), and export cleanly to .pptx, PDF, PNG, JPEG, or SVG.',
  },
];

const SHORTCUTS: Array<{ keys: string; action: string }> = [
  { keys: 'Ctrl + Z / Cmd + Z', action: 'Undo last canvas or slide action' },
  { keys: 'Ctrl + Y / Cmd + Shift + Z', action: 'Redo action' },
  { keys: 'Ctrl + C / Ctrl + V', action: 'Copy and paste selected slide elements' },
  { keys: 'Ctrl + D', action: 'Duplicate selected element or active slide' },
  { keys: 'Delete / Backspace', action: 'Remove selected elements or ink strokes' },
  { keys: 'Arrow Keys', action: 'Nudge selected elements on the canvas' },
  { keys: 'Space / Right Arrow (Slideshow)', action: 'Advance to next click step or next slide' },
  { keys: 'Esc (Slideshow)', action: 'Exit full-screen presentation mode' },
];

export const HelpModal: React.FC<HelpModalProps> = ({
  initialSection = 'guide',
  onOpenAddinsLibrary,
  onOpenBrandModal,
  onClose,
}) => {
  const [section, setSection] = useState<HelpSection>(initialSection);

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-3xl max-h-[88vh] rounded-[28px] bg-[#faf9f9] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0b57d0]/10 border border-[#0b57d0]/25 flex items-center justify-center">
              <HelpCircle className="w-5 h-5 text-[#0b57d0]" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
                Alpha Slides Help Center
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Quick guide, keyboard shortcuts &amp; developer credits · developed by slimani salim
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full inline-flex items-center justify-center text-slate-500 hover:text-black dark:hover:text-white hover:bg-[#f2f0f0] dark:hover:bg-slate-800"
            aria-label="Close Help Center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 py-2.5 bg-white dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2">
          <button
            onClick={() => setSection('guide')}
            className={`inline-flex items-center gap-1.5 px-3.5 h-8 rounded-full text-xs font-semibold transition-colors ${
              section === 'guide'
                ? 'bg-[#0b57d0] text-white'
                : 'bg-[#f2f0f0] dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-[#e5e2e2]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" /> User Guide
          </button>
          <button
            onClick={() => setSection('shortcuts')}
            className={`inline-flex items-center gap-1.5 px-3.5 h-8 rounded-full text-xs font-semibold transition-colors ${
              section === 'shortcuts'
                ? 'bg-[#0b57d0] text-white'
                : 'bg-[#f2f0f0] dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-[#e5e2e2]'
            }`}
          >
            <Keyboard className="w-3.5 h-3.5" /> Shortcuts
          </button>
          <button
            onClick={() => setSection('about')}
            className={`inline-flex items-center gap-1.5 px-3.5 h-8 rounded-full text-xs font-semibold transition-colors ${
              section === 'about'
                ? 'bg-[#0b57d0] text-white'
                : 'bg-[#f2f0f0] dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-[#e5e2e2]'
            }`}
          >
            <Award className="w-3.5 h-3.5" /> About &amp; Developer
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {section === 'guide' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {GUIDE_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-2"
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-8 h-8 rounded-xl flex items-center justify-center text-white shrink-0"
                        style={{ backgroundColor: card.color }}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        {card.title}
                      </h3>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {card.desc}
                    </p>
                  </div>
                );
              })}

              <div className="md:col-span-2 rounded-2xl bg-gradient-to-r from-[#0F172A] to-[#1E3A8A] text-white p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-sky-300">
                    Quick Action
                  </div>
                  <div className="text-sm font-semibold">
                    Explore 28 PowerPoint Add-ins &amp; Slide Deck Generators
                  </div>
                </div>
                <button
                  onClick={() => {
                    onClose();
                    onOpenAddinsLibrary();
                  }}
                  className="inline-flex items-center gap-1.5 px-4 h-9 rounded-full bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-xs transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" /> Open Add-ins Store
                </button>
              </div>
            </div>
          )}

          {section === 'shortcuts' && (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
              {SHORTCUTS.map((sc) => (
                <div
                  key={sc.keys}
                  className="px-4 py-3 flex items-center justify-between gap-4 text-xs"
                >
                  <span className="text-slate-700 dark:text-slate-200 font-medium">
                    {sc.action}
                  </span>
                  <kbd className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-[11px] font-semibold text-slate-800 dark:text-slate-200 shrink-0">
                    <Command className="w-3 h-3 text-slate-400" />
                    {sc.keys}
                  </kbd>
                </div>
              ))}
            </div>
          )}

          {section === 'about' && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-[#172554] to-[#0f172a] text-white p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
                <div className="flex items-center gap-4">
                  <AlphaSlidesLogo size={54} />
                  <div>
                    <div className="text-lg font-bold tracking-tight">Alpha Slides</div>
                    <div className="text-xs text-sky-200">
                      Presentation, Data Visualization &amp; AI Deck Studio
                    </div>
                    <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-400/20 border border-sky-300/35 text-xs font-bold text-sky-200">
                      <Award className="w-3.5 h-3.5" />
                      developed by slimani salim
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    onClose();
                    onOpenBrandModal();
                  }}
                  className="px-4 h-9 rounded-full bg-white text-slate-900 hover:bg-sky-100 font-semibold text-xs shrink-0 transition-colors"
                >
                  Open Brand Banner
                </button>
              </div>

              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 text-xs leading-relaxed text-slate-600 dark:text-slate-300 space-y-2">
                <p>
                  <strong className="text-slate-900 dark:text-white">Alpha Slides</strong> is a full-featured presentation studio engineered for speed, visual craft, statistical storytelling, bilingual Arabic RTL / English workflows, and seamless PowerPoint (.pptx) interoperability.
                </p>
                <p className="font-semibold text-[#0b57d0] dark:text-sky-400">
                  Created &amp; maintained: developed by slimani salim
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            Alpha Slides · <span className="text-[#0b57d0] dark:text-sky-400">developed by slimani salim</span>
          </span>
          <button
            onClick={onClose}
            className="px-4 h-8 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black dark:bg-sky-400 dark:text-slate-950 font-semibold text-xs transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
