import React, { useMemo, useState } from 'react';
import {
  Atom,
  BarChart3,
  BookOpen,
  CalendarRange,
  Camera,
  Check,
  Clapperboard,
  ClipboardCheck,
  Clock,
  Coffee,
  Cpu,
  DollarSign,
  FileSpreadsheet,
  FileText,
  Filter,
  FolderKanban,
  Globe,
  GraduationCap,
  HeartPulse,
  HelpCircle,
  Kanban,
  Languages,
  LayoutGrid,
  Leaf,
  MessageCircle,
  Play,
  Plus,
  Presentation,
  QrCode,
  Rocket,
  Scale,
  Search,
  Shapes,
  ShieldAlert,
  ShieldCheck,
  Sigma,
  Smile,
  Sparkles,
  Star,
  Stethoscope,
  Timer,
  Trash2,
  TrendingUp,
  UserCheck,
  Users,
  Wand2,
  Workflow,
  X,
} from 'lucide-react';
import {
  ADDIN_CATALOG,
  AddinCategory,
  AddinDefinition,
  AddinId,
} from '../core/addinsEngine';

interface AddinsLibraryModalProps {
  installedIds: AddinId[];
  onToggleInstall: (id: AddinId) => void;
  onLaunchAddin: (id: AddinId) => void;
  onOpenShowmasterTab: () => void;
  onClose: () => void;
}

const CATEGORIES: AddinCategory[] = [
  'All',
  'Slide & Deck Generators',
  'Finance & Accounting',
  'Marketing & Sales',
  'HR & Operations',
  'Engineering & IT',
  'Healthcare & Medical',
  'Legal & Compliance',
  'Education & Training',
  'Broadcast & Live Show',
  'Productivity & Roadmaps',
  'Audience Engagement',
  'Visuals & Diagrams',
  'STEM & Analytics',
  'Governance & Branding',
  'Localization',
];

function AddinIcon({ id, color }: { id: AddinId; color: string }) {
  const cls = 'w-5 h-5 text-white';
  const renderIcon = () => {
    switch (id) {
      case 'showmaster_pro':
        return <Clock className={cls} />;
      case 'think_cell':
        return <TrendingUp className={cls} />;
      case 'mentimeter':
        return <MessageCircle className={cls} />;
      case 'slido':
        return <HelpCircle className={cls} />;
      case 'office_timeline':
        return <CalendarRange className={cls} />;
      case 'lucidchart':
        return <Workflow className={cls} />;
      case 'pexels':
        return <Camera className={cls} />;
      case 'noun_project':
        return <Shapes className={cls} />;
      case 'pixton':
        return <Smile className={cls} />;
      case 'breaktime_timer':
        return <Timer className={cls} />;
      case 'qr4office':
        return <QrCode className={cls} />;
      case 'phet_stem':
        return <Atom className={cls} />;
      case 'emoji_keyboard':
        return <Smile className={cls} />;
      case 'project_plan':
        return <FolderKanban className={cls} />;
      case 'qr_bridge':
        return <QrCode className={cls} />;
      case 'live_poll':
        return <BarChart3 className={cls} />;
      case 'vector_icons_plus':
        return <LayoutGrid className={cls} />;
      case 'math_data_pro':
        return <Sigma className={cls} />;
      case 'brand_watermark':
        return <ShieldCheck className={cls} />;
      case 'rtl_polish':
        return <Globe className={cls} />;
      case 'slidesai_outline':
        return <Wand2 className={cls} />;
      case 'gamma_deck_builder':
        return <Presentation className={cls} />;
      case 'pitch_deck_studio':
        return <Rocket className={cls} />;
      case 'academic_thesis_pack':
        return <GraduationCap className={cls} />;
      case 'story_arc_studio':
        return <Clapperboard className={cls} />;
      case 'bilingual_deck_mirror':
        return <Languages className={cls} />;
      case 'data_storyteller':
        return <FileSpreadsheet className={cls} />;
      case 'workshop_gamifier':
        return <Users className={cls} />;
      case 'pl_statement_pack':
        return <DollarSign className={cls} />;
      case 'unit_economics_calc':
        return <TrendingUp className={cls} />;
      case 'budget_variance_grid':
        return <FileSpreadsheet className={cls} />;
      case 'sales_pipeline_funnel':
        return <Filter className={cls} />;
      case 'customer_persona_card':
        return <UserCheck className={cls} />;
      case 'campaign_roi_matrix':
        return <BarChart3 className={cls} />;
      case 'org_raci_matrix':
        return <LayoutGrid className={cls} />;
      case 'hiring_scorecard_pack':
        return <Users className={cls} />;
      case 'sop_checklist_flow':
        return <ClipboardCheck className={cls} />;
      case 'clinical_soap_summary':
        return <Stethoscope className={cls} />;
      case 'patient_pathway_flow':
        return <HeartPulse className={cls} />;
      case 'risk_compliance_matrix':
        return <ShieldAlert className={cls} />;
      case 'contract_summary_card':
        return <Scale className={cls} />;
      case 'system_arch_diagram':
        return <Cpu className={cls} />;
      case 'sprint_retro_board':
        return <Kanban className={cls} />;
      case 'rubric_grading_grid':
        return <BookOpen className={cls} />;
      case 'esg_impact_dashboard':
        return <Leaf className={cls} />;
      case 'arabic_exec_brief':
        return <FileText className={cls} />;
    }
  };
  return (
    <div
      className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-sm"
      style={{ backgroundColor: color }}
    >
      {renderIcon()}
    </div>
  );
}

export const AddinsLibraryModal: React.FC<AddinsLibraryModalProps> = ({
  installedIds,
  onToggleInstall,
  onLaunchAddin,
  onOpenShowmasterTab,
  onClose,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<AddinCategory>('All');
  const [onlyInstalled, setOnlyInstalled] = useState(false);

  const installedSet = useMemo(() => new Set(installedIds), [installedIds]);
  const showmasterInstalled = installedSet.has('showmaster_pro');

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: ADDIN_CATALOG.length };
    for (const item of ADDIN_CATALOG) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ADDIN_CATALOG.filter((item) => {
      if (onlyInstalled && !installedSet.has(item.id)) return false;
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.highlights.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [query, category, onlyInstalled, installedSet]);

  const renderCard = (item: AddinDefinition) => {
    const isInstalled = installedSet.has(item.id);
    return (
      <div
        key={item.id}
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 flex flex-col justify-between gap-3 hover:border-[#0b57d0]/50 transition-colors"
      >
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <AddinIcon id={item.id} color={item.accentColor} />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                    {item.name}
                  </h3>
                  <span
                    className="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider text-white"
                    style={{ backgroundColor: item.accentColor }}
                  >
                    {item.editionBadge}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mt-0.5">
                  <span className="truncate">{item.publisher}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-0.5 text-amber-500 font-semibold">
                    <Star className="w-3 h-3 fill-current" /> {item.rating}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {item.description}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {item.highlights.map((h) => (
              <span
                key={h}
                className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-medium text-slate-700 dark:text-slate-300"
              >
                {h}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={() => onToggleInstall(item.id)}
            className={`inline-flex items-center gap-1.5 px-3 h-8 rounded-full text-xs font-semibold transition-colors ${
              isInstalled
                ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/50'
                : 'bg-[#0b57d0] hover:bg-[#0846ad] text-white'
            }`}
            title={isInstalled ? 'Remove from My Add-ins' : 'Install Add-in'}
          >
            {isInstalled ? (
              <>
                <Check className="w-3.5 h-3.5" /> Installed
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" /> Add
              </>
            )}
          </button>

          <div className="flex items-center gap-1.5">
            {isInstalled && (
              <button
                onClick={() => onToggleInstall(item.id)}
                className="w-8 h-8 rounded-full inline-flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                title="Uninstall Add-in"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              onClick={() => {
                if (!isInstalled) onToggleInstall(item.id);
                if (item.hasRibbonTab) {
                  onOpenShowmasterTab();
                } else {
                  onLaunchAddin(item.id);
                }
                onClose();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 h-8 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black dark:bg-sky-400 dark:text-slate-950 text-xs font-semibold transition-colors"
            >
              <Play className="w-3 h-3 fill-current" />
              {item.hasRibbonTab
                ? 'Open Ribbon Tab'
                : item.id === 'slidesai_outline'
                ? 'Open Generator'
                : item.id === 'project_plan' ||
                  item.id === 'live_poll' ||
                  item.id === 'vector_icons_plus' ||
                  item.id === 'math_data_pro'
                ? 'Open Studio'
                : item.category === 'Slide & Deck Generators'
                ? 'Generate Slides'
                : 'Run on Slide'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-5xl max-h-[88vh] rounded-[28px] bg-[#faf9f9] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#D83B01]/10 border border-[#D83B01]/30 flex items-center justify-center">
              <LayoutGrid className="w-5 h-5 text-[#D83B01]" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
                Office &amp; Studio Add-ins Library
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {ADDIN_CATALOG.length} add-ins · Finance, Sales, HR, Ops, Engineering, Healthcare, Legal, Education &amp; Arabic RTL
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setOnlyInstalled((v) => !v)}
              className={`px-3.5 h-8 rounded-full text-xs font-semibold transition-colors ${
                onlyInstalled
                  ? 'bg-[#0b57d0] text-white'
                  : 'bg-[#f2f0f0] dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-[#e5e2e2]'
              }`}
            >
              My Add-ins ({installedIds.length})
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full inline-flex items-center justify-center text-slate-500 hover:text-black dark:hover:text-white hover:bg-[#f2f0f0] dark:hover:bg-slate-800"
              aria-label="Close Add-ins Library"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Search + Categories */}
        <div className="px-6 py-3 bg-white dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800 flex flex-col gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 46 add-ins (e.g., P&L, Sales Funnel, RACI, SOAP, Risk Register, System Arch, Rubric, ESG, عربي)..."
              className="w-full h-9 pl-10 pr-4 rounded-full bg-[#f2f0f0] dark:bg-slate-800 text-xs outline-none focus:ring-2 focus:ring-[#0b57d0]"
            />
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => {
              const count = categoryCounts[cat] ?? 0;
              return (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-3 h-7 rounded-full text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors inline-flex items-center gap-1.5 ${
                    category === cat
                      ? 'bg-slate-900 text-white dark:bg-sky-400 dark:text-slate-950'
                      : 'bg-[#f2f0f0] dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-[#e5e2e2] dark:hover:bg-slate-700'
                  }`}
                >
                  <span>{cat}</span>
                  <span className="opacity-70 tabular-nums text-[10px]">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Slidemaster Spotlight Banner */}
          {!query && (category === 'All' || category === 'Broadcast & Live Show') && (
            <div className="rounded-2xl bg-gradient-to-r from-[#1E1B18] via-[#2D1F18] to-[#4A1C0A] text-white p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
              <div className="space-y-1.5 max-w-2xl">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#D83B01] text-[10px] font-bold uppercase tracking-wider">
                  <Sparkles className="w-3 h-3" /> Featured Extension · Slidemaster
                </div>
                <h3 className="text-lg font-bold tracking-tight">
                  Slidemaster Broadcast &amp; Event Slide Generator
                </h3>
                <p className="text-xs text-orange-100/85 leading-relaxed">
                  Instantly insert Countdown Intro slides, Coffee Break Intermediate slides, The End / Q&amp;A Outro slides, broadcast Lower Thirds, and stage timers from your dedicated Slidemaster tab.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] text-orange-200">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> Intro Countdown
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Coffee className="w-3.5 h-3.5" /> Coffee Break Slide
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Full PRO+++ Unlocked
                  </span>
                </div>
              </div>
              <button
                onClick={() => {
                  if (!showmasterInstalled) onToggleInstall('showmaster_pro');
                  onOpenShowmasterTab();
                  onClose();
                }}
                className="px-4 h-10 rounded-full bg-[#D83B01] hover:bg-[#EA4300] text-white font-semibold text-xs whitespace-nowrap shrink-0 shadow-sm transition-colors"
              >
                {showmasterInstalled ? 'Open Slidemaster Tab' : 'Install & Open Slidemaster'}
              </button>
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="py-12 text-center text-xs text-slate-500">
              No add-ins match your filter. Try clearing the search query or switching category.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map(renderCard)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
