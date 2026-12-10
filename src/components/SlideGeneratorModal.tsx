import React, { useState } from 'react';
import { Layers, Sparkles, Wand2, X } from 'lucide-react';
import {
  CustomDeckBlueprint,
  CustomDeckGeneratorOptions,
} from '../core/addinsEngine';

interface SlideGeneratorModalProps {
  defaultTopic?: string;
  onGenerate: (options: CustomDeckGeneratorOptions, mode: 'append' | 'replace') => void;
  onClose: () => void;
}

const BLUEPRINTS: Array<{ id: CustomDeckBlueprint; label: string; desc: string }> = [
  { id: 'executive', label: 'Executive Brief', desc: 'KPI & strategic roadmap' },
  { id: 'startup', label: 'Startup Pitch', desc: 'Traction line & growth focus' },
  { id: 'academic', label: 'Academic Defense', desc: 'Methodology & LaTeX model' },
  { id: 'storytelling', label: 'Storytelling Arc', desc: 'Narrative tension & takeaway' },
  { id: 'workshop', label: 'Workshop Sprint', desc: 'Training & group alignment' },
];

export const SlideGeneratorModal: React.FC<SlideGeneratorModalProps> = ({
  defaultTopic = '',
  onGenerate,
  onClose,
}) => {
  const [topic, setTopic] = useState(defaultTopic || 'Digital Strategy & Product Growth 2026');
  const [subtitle, setSubtitle] = useState('');
  const [outlineText, setOutlineText] = useState(
    'Market Landscape & Opportunity\nCore Product Architecture\nQuarterly KPI Growth Trajectory\nExecution Roadmap & Next Steps'
  );
  const [language, setLanguage] = useState<'en' | 'ar'>('en');
  const [blueprint, setBlueprint] = useState<CustomDeckBlueprint>('executive');
  const [slideCount, setSlideCount] = useState<number>(5);

  const handleLanguageSwitch = (lang: 'en' | 'ar') => {
    setLanguage(lang);
    if (lang === 'ar' && topic === 'Digital Strategy & Product Growth 2026') {
      setTopic('استراتيجية التحول الرقمي والنمو 2026');
      setOutlineText(
        'الوضع الراهن وفرص السوق\nالركائز الأساسية للحل المقترح\nمؤشرات الأداء والنمو الربعي\nخارطة الطريق والخطوات القادمة'
      );
    } else if (lang === 'en' && topic === 'استراتيجية التحول الرقمي والنمو 2026') {
      setTopic('Digital Strategy & Product Growth 2026');
      setOutlineText(
        'Market Landscape & Opportunity\nCore Product Architecture\nQuarterly KPI Growth Trajectory\nExecution Roadmap & Next Steps'
      );
    }
  };

  const buildOpts = (): CustomDeckGeneratorOptions => ({
    topic: topic.trim() || (language === 'ar' ? 'عرض احترافي جديد' : 'Executive Strategy Deck'),
    subtitle: subtitle.trim() || undefined,
    outlinePoints: outlineText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean),
    slideCount,
    language,
    blueprint,
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-2xl rounded-[28px] bg-[#faf9f9] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-violet-600 text-white flex items-center justify-center shadow-sm">
              <Wand2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
                SlidesAI Topic-to-Deck Studio
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Turn any topic or bullet outline into a full multi-slide presentation
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full inline-flex items-center justify-center text-slate-500 hover:text-black dark:hover:text-white hover:bg-[#f2f0f0] dark:hover:bg-slate-800"
            aria-label="Close Topic-to-Deck Studio"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Language & Direction
              </label>
              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#f2f0f0] dark:bg-slate-900">
                <button
                  type="button"
                  onClick={() => handleLanguageSwitch('en')}
                  className={`h-8 rounded-lg text-xs font-semibold transition-colors ${
                    language === 'en'
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  English (LTR)
                </button>
                <button
                  type="button"
                  onClick={() => handleLanguageSwitch('ar')}
                  className={`h-8 rounded-lg text-xs font-semibold transition-colors ${
                    language === 'ar'
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  العربية (RTL)
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Slide Count ({slideCount} Slides)
              </label>
              <div className="flex items-center gap-1.5">
                {[3, 4, 5, 6, 7, 8].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setSlideCount(n)}
                    className={`flex-1 h-10 rounded-xl text-xs font-bold border transition-colors ${
                      slideCount === n
                        ? 'bg-violet-600 border-violet-600 text-white'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-violet-400'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Presentation Topic / Title
            </label>
            <input
              dir={language === 'ar' ? 'rtl' : 'ltr'}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder={
                language === 'ar'
                  ? 'مثال: خطة إطلاق المشروع الجديد 2026'
                  : 'e.g., Q3 Growth Strategy & Product Launch'
              }
              className="w-full h-10 px-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Subtitle / Presenter Line (Optional)
            </label>
            <input
              dir={language === 'ar' ? 'rtl' : 'ltr'}
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder={
                language === 'ar'
                  ? 'مثال: إعداد فريق التطوير · عرض تنفيذي'
                  : 'e.g., Prepared for Leadership Review · 2026'
              }
              className="w-full h-9 px-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Slide Blueprint Style
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {BLUEPRINTS.map((bp) => (
                <button
                  key={bp.id}
                  type="button"
                  onClick={() => setBlueprint(bp.id)}
                  className={`p-2.5 rounded-xl border text-left transition-colors ${
                    blueprint === bp.id
                      ? 'bg-violet-50 dark:bg-violet-950/40 border-violet-600 text-violet-900 dark:text-violet-100'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-violet-400'
                  }`}
                >
                  <div className="text-xs font-bold">{bp.label}</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {bp.desc}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Outline Sections (One Section Per Line)
            </label>
            <textarea
              dir={language === 'ar' ? 'rtl' : 'ltr'}
              rows={4}
              value={outlineText}
              onChange={(e) => setOutlineText(e.target.value)}
              className="w-full p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs leading-relaxed outline-none focus:ring-2 focus:ring-violet-500 resize-none"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] text-slate-500 inline-flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-violet-600" />
            Builds Cover, Agenda, Data Chart, Insight Cards &amp; Closing Slide
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onGenerate(buildOpts(), 'replace');
                onClose();
              }}
              className="px-3.5 h-9 rounded-full bg-[#f2f0f0] hover:bg-[#e5e2e2] dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors"
            >
              Replace Deck
            </button>
            <button
              type="button"
              onClick={() => {
                onGenerate(buildOpts(), 'append');
                onClose();
              }}
              className="inline-flex items-center gap-1.5 px-4 h-9 rounded-full bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-sm transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Generate &amp; Insert {slideCount} Slides
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
