import { CANVA_STOCK_PHOTOS } from './canvaCatalog';
import { nextId } from './templates';
import {
  ChartElement,
  EquationElement,
  ImageElement,
  ShapeElement,
  Slide,
  SlideDimensions,
  SlideElement,
  TableElement,
  TextElement,
  ThemeSpec,
} from './types';

export type AddinId =
  | 'showmaster_pro'
  | 'think_cell'
  | 'mentimeter'
  | 'slido'
  | 'office_timeline'
  | 'lucidchart'
  | 'pexels'
  | 'noun_project'
  | 'pixton'
  | 'breaktime_timer'
  | 'qr4office'
  | 'phet_stem'
  | 'emoji_keyboard'
  | 'project_plan'
  | 'qr_bridge'
  | 'live_poll'
  | 'vector_icons_plus'
  | 'math_data_pro'
  | 'brand_watermark'
  | 'rtl_polish'
  | 'gamma_deck_builder'
  | 'pitch_deck_studio'
  | 'slidesai_outline'
  | 'academic_thesis_pack'
  | 'story_arc_studio'
  | 'bilingual_deck_mirror'
  | 'data_storyteller'
  | 'workshop_gamifier'
  | 'pl_statement_pack'
  | 'unit_economics_calc'
  | 'budget_variance_grid'
  | 'sales_pipeline_funnel'
  | 'customer_persona_card'
  | 'campaign_roi_matrix'
  | 'org_raci_matrix'
  | 'hiring_scorecard_pack'
  | 'sop_checklist_flow'
  | 'clinical_soap_summary'
  | 'patient_pathway_flow'
  | 'risk_compliance_matrix'
  | 'contract_summary_card'
  | 'system_arch_diagram'
  | 'sprint_retro_board'
  | 'rubric_grading_grid'
  | 'esg_impact_dashboard'
  | 'arabic_exec_brief';

export type AddinCategory =
  | 'All'
  | 'Slide & Deck Generators'
  | 'Finance & Accounting'
  | 'Marketing & Sales'
  | 'HR & Operations'
  | 'Engineering & IT'
  | 'Healthcare & Medical'
  | 'Legal & Compliance'
  | 'Education & Training'
  | 'Broadcast & Live Show'
  | 'Productivity & Roadmaps'
  | 'Audience Engagement'
  | 'Visuals & Diagrams'
  | 'STEM & Analytics'
  | 'Governance & Branding'
  | 'Localization';

export interface AddinDefinition {
  id: AddinId;
  name: string;
  shortLabel: string;
  editionBadge: string;
  publisher: string;
  rating: string;
  category: Exclude<AddinCategory, 'All'>;
  description: string;
  highlights: string[];
  accentColor: string;
  hasRibbonTab?: boolean;
  defaultInstalled?: boolean;
}

export interface ShowmasterConfig {
  showTitle: string;
  hostName: string;
  hostRole: string;
  countdownMinutes: number;
  breakMinutes: number;
  accentColor: string;
  outroEmail: string;
}

export const DEFAULT_SHOWMASTER_CONFIG: ShowmasterConfig = {
  showTitle: 'Executive Keynote & Product Briefing',
  hostName: 'Slimani Salim',
  hostRole: 'Lead Presenter & Architect',
  countdownMinutes: 5,
  breakMinutes: 15,
  accentColor: '#D83B01',
  outroEmail: 'contact@alphaslides.studio',
};

export const DEFAULT_INSTALLED_ADDINS: AddinId[] = [
  'showmaster_pro',
  'project_plan',
  'slidesai_outline',
];

export const ADDIN_CATALOG: AddinDefinition[] = [
  {
    id: 'showmaster_pro',
    name: 'Slidemaster',
    shortLabel: 'Slidemaster',
    editionBadge: 'PRO+++',
    publisher: 'Slidemaster Broadcast Suite',
    rating: '4.9',
    category: 'Broadcast & Live Show',
    description:
      'Generate studio-grade Intro countdowns, Coffee Break intermediate slides, Outro Q&A slides, broadcast Lower Thirds, stage timers, and presenter cues directly from a dedicated ribbon tab.',
    highlights: [
      'Intro Countdown Slide',
      'Coffee Break Intermission',
      'Outro & Q&A Slide',
      'Lower Third & Stage Cues',
    ],
    accentColor: '#D83B01',
    hasRibbonTab: true,
    defaultInstalled: true,
  },
  {
    id: 'project_plan',
    name: 'Project Plan & Gantt Pro',
    shortLabel: 'Project Plan',
    editionBadge: 'PRO',
    publisher: 'Roadmap Labs',
    rating: '4.8',
    category: 'Productivity & Roadmaps',
    description:
      'Insert executive project milestone tables, delivery phases, owner assignments, and RAG status trackers calibrated cleanly to slide dimensions.',
    highlights: ['Milestone Roadmap', 'Owner & Status Grid', 'Instant Slide Fit'],
    accentColor: '#0B57D0',
    defaultInstalled: true,
  },
  {
    id: 'qr_bridge',
    name: 'QR & Audience Bridge',
    shortLabel: 'QR Bridge',
    editionBadge: 'LIVE',
    publisher: 'StageConnect Studio',
    rating: '4.8',
    category: 'Audience Engagement',
    description:
      'Generate vector QR scan cards with custom join links so live audiences can download slides, open resources, or join Q&A from mobile devices.',
    highlights: ['Vector QR Matrix', 'Custom Destination URL', 'Audience Callout'],
    accentColor: '#0F766E',
  },
  {
    id: 'live_poll',
    name: 'Poll & Live Q&A Pack',
    shortLabel: 'Live Poll',
    editionBadge: 'INTERACTIVE',
    publisher: 'PulseDeck Tools',
    rating: '4.7',
    category: 'Audience Engagement',
    description:
      'Drop ready-to-present live poll prompt cards paired with editable voting bar charts for workshops, town halls, and lectures.',
    highlights: ['Voting Prompt Card', 'Live Bar Results Chart', 'Q&A Callout'],
    accentColor: '#7C3AED',
  },
  {
    id: 'vector_icons_plus',
    name: 'Strategy Matrix & SWOT+',
    shortLabel: 'SWOT Matrix',
    editionBadge: 'STUDIO',
    publisher: 'Consulting Visuals Co.',
    rating: '4.9',
    category: 'Visuals & Diagrams',
    description:
      'Build instant 2x2 SWOT analysis quadrants and consulting framework layouts using crisp color-coded cards.',
    highlights: ['2x2 SWOT Quadrants', 'Theme-Aware Colors', 'Editable Labels'],
    accentColor: '#0284C7',
  },
  {
    id: 'math_data_pro',
    name: 'LaTeX & Stat Model Pro',
    shortLabel: 'Stat Models',
    editionBadge: 'STEM',
    publisher: 'QuantDeck Research',
    rating: '4.8',
    category: 'STEM & Analytics',
    description:
      'Insert publication-ready statistical model blocks combining LaTeX equations, parameter interpretation cards, and regression summaries.',
    highlights: ['OLS & ANOVA Formulas', 'Model Summary Card', 'Academic Ready'],
    accentColor: '#4F46E5',
  },
  {
    id: 'brand_watermark',
    name: 'Brand Watermark & Legal Stamp',
    shortLabel: 'Watermark',
    editionBadge: 'ENTERPRISE',
    publisher: 'Governance Kit',
    rating: '4.6',
    category: 'Governance & Branding',
    description:
      'Stamp CONFIDENTIAL, DRAFT, or INTERNAL REVIEW watermarks and compliance badges cleanly onto the active slide or entire presentation.',
    highlights: ['Confidential Stamp', 'Draft Banner', 'All-Slides Apply'],
    accentColor: '#BE123C',
  },
  {
    id: 'rtl_polish',
    name: 'Bilingual RTL / LTR Polish',
    shortLabel: 'RTL Polish',
    editionBadge: 'LOCALE',
    publisher: 'Polyglot Slides',
    rating: '4.9',
    category: 'Localization',
    description:
      'Automatically detect Arabic text blocks, enforce right-to-left typography alignment, and switch workspace direction cleanly.',
    highlights: ['Auto Arabic RTL Align', 'Mixed BiDi Support', '1-Click Cleanup'],
    accentColor: '#059669',
  },
  {
    id: 'think_cell',
    name: 'think-cell Charts',
    shortLabel: 'think-cell',
    editionBadge: 'CONSULTING',
    publisher: 'think-cell Software',
    rating: '4.9',
    category: 'STEM & Analytics',
    description:
      'Industry-standard management consulting waterfall, variance bridge, and CAGR growth charts built for McKinsey/BCG-style financial decks.',
    highlights: ['Waterfall Bridge', 'CAGR Callout', 'Variance Labels'],
    accentColor: '#1D4ED8',
  },
  {
    id: 'mentimeter',
    name: 'Mentimeter Live Polls',
    shortLabel: 'Mentimeter',
    editionBadge: 'POPULAR',
    publisher: 'Mentimeter AB',
    rating: '4.9',
    category: 'Audience Engagement',
    description:
      'Turn any slide into an interactive audience response session with live word clouds, join codes, and instant sentiment meters.',
    highlights: ['Live Word Cloud', 'Audience Join Code', 'Real-Time Meter'],
    accentColor: '#2563EB',
  },
  {
    id: 'slido',
    name: 'Slido Q&A & Quiz',
    shortLabel: 'Slido',
    editionBadge: 'LIVE Q&A',
    publisher: 'Cisco · Slido',
    rating: '4.8',
    category: 'Audience Engagement',
    description:
      'Engage conference and classroom audiences with live Q&A upvote cards, event join codes, and interactive trivia quiz leaderboards.',
    highlights: ['Live Q&A Prompt', 'Quiz Leaderboard', 'Event Code Badge'],
    accentColor: '#16A34A',
  },
  {
    id: 'office_timeline',
    name: 'Office Timeline',
    shortLabel: 'Office Timeline',
    editionBadge: 'GANTT',
    publisher: 'Office Timeline Pro',
    rating: '4.9',
    category: 'Productivity & Roadmaps',
    description:
      'Create executive horizontal timelines with diamond milestone markers, quarterly tracks, and clear launch dates in one click.',
    highlights: ['Q1–Q4 Milestones', 'Diamond Markers', 'Executive Layout'],
    accentColor: '#EA580C',
  },
  {
    id: 'lucidchart',
    name: 'Lucidchart Diagrams',
    shortLabel: 'Lucidchart',
    editionBadge: 'DIAGRAM',
    publisher: 'Lucid Software',
    rating: '4.8',
    category: 'Productivity & Roadmaps',
    description:
      'Insert clean connected process flowcharts, architecture blocks, and decision workflows directly onto your active slide.',
    highlights: ['4-Step Process Flow', 'Connector Arrows', 'Editable Nodes'],
    accentColor: '#F97316',
  },
  {
    id: 'pexels',
    name: 'Pexels Free Stock Photos',
    shortLabel: 'Pexels Photos',
    editionBadge: 'MEDIA',
    publisher: 'Pexels Studio',
    rating: '4.9',
    category: 'Visuals & Diagrams',
    description:
      'Drop high-craft editorial photography grids with rounded frames onto any slide for pitch decks, moodboards, and storytelling.',
    highlights: ['3-Photo Editorial Grid', 'Rounded Frames', 'Curated Studio Shots'],
    accentColor: '#05A081',
  },
  {
    id: 'noun_project',
    name: 'Icons by Noun Project',
    shortLabel: 'Noun Icons',
    editionBadge: 'SVG PACK',
    publisher: 'The Noun Project',
    rating: '4.8',
    category: 'Visuals & Diagrams',
    description:
      'Insert crisp vector executive icon pillars (Strategy, Velocity, Security, Scale) ready for feature comparisons and agendas.',
    highlights: ['Vector SVG Icons', '4-Pillar Layout', 'Crisp at Any Zoom'],
    accentColor: '#111827',
  },
  {
    id: 'pixton',
    name: 'Pixton Comic Characters',
    shortLabel: 'Pixton',
    editionBadge: 'STORY',
    publisher: 'Pixton Education',
    rating: '4.7',
    category: 'Visuals & Diagrams',
    description:
      'Add expressive illustrated presenter characters with customizable speech bubbles to humanize tutorials, onboarding, and storytelling.',
    highlights: ['Illustrated Character', 'Speech Callout', 'Courseware Ready'],
    accentColor: '#EC4899',
  },
  {
    id: 'breaktime_timer',
    name: 'Breaktime Countdown',
    shortLabel: 'Breaktime',
    editionBadge: 'TIMER',
    publisher: 'Office Timer Labs',
    rating: '4.8',
    category: 'Broadcast & Live Show',
    description:
      'Classic PowerPoint workshop countdown badge displaying a bold 10-minute session timer ring for pauses, group exercises, and Q&A.',
    highlights: ['10:00 Ring Clock', 'Workshop Focus', 'High Visibility'],
    accentColor: '#DC2626',
  },
  {
    id: 'qr4office',
    name: 'QR4Office',
    shortLabel: 'QR4Office',
    editionBadge: 'CLASSIC',
    publisher: 'Office Store Classics',
    rating: '4.8',
    category: 'Audience Engagement',
    description:
      'The classic PowerPoint QR generator—drop a high-contrast vector QR badge linked to handouts, forms, or landing pages.',
    highlights: ['Classic High-Contrast QR', 'Printable Vector', 'Direct URL Link'],
    accentColor: '#0F172A',
  },
  {
    id: 'phet_stem',
    name: 'PhET Interactive STEM',
    shortLabel: 'PhET STEM',
    editionBadge: 'SCIENCE',
    publisher: 'University of Colorado',
    rating: '4.9',
    category: 'STEM & Analytics',
    description:
      'Insert physics & mathematics visual lab cards combining harmonic wave plots with crisp LaTeX wave equations for lectures.',
    highlights: ['Harmonic Wave Plot', 'LaTeX Wave Formula', 'Lecture Visual'],
    accentColor: '#0284C7',
  },
  {
    id: 'emoji_keyboard',
    name: 'Emoji Keyboard',
    shortLabel: 'Emoji Pack',
    editionBadge: 'REACTIONS',
    publisher: 'EmojiOne Studio',
    rating: '4.7',
    category: 'Visuals & Diagrams',
    description:
      'Quickly add crisp reaction badges and sentiment callout strips to highlight wins, risks, ideas, and milestones.',
    highlights: ['Reaction Badges', 'Feedback Strip', 'Zero Clutter'],
    accentColor: '#D97706',
  },
  {
    id: 'slidesai_outline',
    name: 'SlidesAI Topic-to-Deck Studio',
    shortLabel: 'Topic-to-Deck',
    editionBadge: 'DECK GEN',
    publisher: 'Alpha Deck Engine',
    rating: '4.9',
    category: 'Slide & Deck Generators',
    description:
      'Generate a complete multi-slide presentation (3–8 slides) from any topic or outline in English or Arabic (RTL) with Bento KPIs, charts, timelines, and closing slides.',
    highlights: ['Custom Topic & Outline', 'Arabic RTL & English', '3–8 Full Slides'],
    accentColor: '#7C3AED',
    defaultInstalled: true,
  },
  {
    id: 'gamma_deck_builder',
    name: 'Gamma Instant Narrative Deck',
    shortLabel: 'Gamma Deck',
    editionBadge: '5 SLIDES',
    publisher: 'Gamma Flow Studio',
    rating: '4.9',
    category: 'Slide & Deck Generators',
    description:
      'Generate a 5-slide modern narrative presentation featuring a hero cover, 3-track agenda, market growth chart, Bento KPI cards, and action-plan outro.',
    highlights: ['5 Complete Slides', 'Bento KPIs + Chart', 'Theme-Matched'],
    accentColor: '#6366F1',
  },
  {
    id: 'pitch_deck_studio',
    name: 'Sequoia Pitch Deck Pro',
    shortLabel: 'Pitch Deck',
    editionBadge: '6 SLIDES',
    publisher: 'VentureDeck Lab',
    rating: '4.9',
    category: 'Slide & Deck Generators',
    description:
      'Create a classic 6-slide investor pitch deck covering Problem, Solution, Traction Chart, Business Model table, and The Ask roadmap.',
    highlights: ['Investor Ready (6 Slides)', 'Traction Curve', 'Pricing Matrix'],
    accentColor: '#0F172A',
  },
  {
    id: 'academic_thesis_pack',
    name: 'Academic Thesis & Defense Pack',
    shortLabel: 'Thesis Deck',
    editionBadge: '5 SLIDES',
    publisher: 'ScholarDeck Research',
    rating: '4.8',
    category: 'Slide & Deck Generators',
    description:
      'Build a structured 5-slide thesis or conference defense deck complete with Title Cover, Research Questions, LaTeX Model, Results Chart, and Conclusions.',
    highlights: ['5 Academic Slides', 'LaTeX Estimator Slide', 'Results Chart'],
    accentColor: '#0369A1',
  },
  {
    id: 'story_arc_studio',
    name: 'Cinematic StoryArc Builder',
    shortLabel: 'StoryArc 4x',
    editionBadge: 'CREATIVE',
    publisher: 'Alpha Originals',
    rating: '4.9',
    category: 'Slide & Deck Generators',
    description:
      'Original keynote storytelling pack: generates a 4-slide dramatic narrative arc (The Hook, The Tension, The Breakthrough, and The Resolution).',
    highlights: ['TED-Style 4-Slide Arc', 'Editorial Photography', 'Keynote Pacing'],
    accentColor: '#DB2777',
  },
  {
    id: 'bilingual_deck_mirror',
    name: 'Dual-Language AR / EN Deck Pack',
    shortLabel: 'AR · EN Deck',
    editionBadge: 'CREATIVE',
    publisher: 'Alpha Originals',
    rating: '4.9',
    category: 'Slide & Deck Generators',
    description:
      'Creative bilingual slide generator crafting a 3-slide Arabic RTL + English executive deck with Cairo typography, clean agenda, and closing action card.',
    highlights: ['Arabic RTL Ready', 'Cairo + Inter Pair', '3 Executive Slides'],
    accentColor: '#059669',
  },
  {
    id: 'data_storyteller',
    name: 'Executive KPI & Data Storyteller',
    shortLabel: 'Data Deck',
    editionBadge: 'CREATIVE',
    publisher: 'Alpha Originals',
    rating: '4.8',
    category: 'Slide & Deck Generators',
    description:
      'Automatically assemble a 4-slide boardroom analytics report: North-Star Scorecard, Trend Forecast Chart, Variance Matrix, and Strategic Decisions.',
    highlights: ['4 Analytics Slides', '4-KPI Scorecard', 'Boardroom Ready'],
    accentColor: '#0D9488',
  },
  {
    id: 'workshop_gamifier',
    name: 'Workshop & Icebreaker Pack',
    shortLabel: 'Workshop 3x',
    editionBadge: 'CREATIVE',
    publisher: 'Alpha Originals',
    rating: '4.8',
    category: 'Slide & Deck Generators',
    description:
      'Energize trainings and live sessions with 3 ready slides: Interactive Emoji Check-In, 10:00 Sprint Challenge Timer, and Group Debrief Poll.',
    highlights: ['3 Facilitation Slides', '10:00 Sprint Timer', 'Debrief Poll'],
    accentColor: '#F59E0B',
  },
  {
    id: 'pl_statement_pack',
    name: 'P&L Financial Snapshot',
    shortLabel: 'P&L Snapshot',
    editionBadge: 'FINANCE',
    publisher: 'CFO Desk Suite',
    rating: '4.9',
    category: 'Finance & Accounting',
    description:
      'Insert an executive Profit & Loss statement with Revenue, COGS, Gross Profit, OpEx, EBITDA, and YoY margin KPI cards.',
    highlights: ['Full P&L Table', '3 Margin KPI Cards', 'Boardroom Ready'],
    accentColor: '#0F766E',
  },
  {
    id: 'unit_economics_calc',
    name: 'SaaS Unit Economics & Runway',
    shortLabel: 'Unit Economics',
    editionBadge: 'SAAS CFO',
    publisher: 'CFO Desk Suite',
    rating: '4.9',
    category: 'Finance & Accounting',
    description:
      'Track LTV:CAC ratio, payback months, net dollar retention, cash runway, and a grouped MRR vs net burn comparison chart.',
    highlights: ['LTV:CAC & NDR', 'Runway Scorecard', 'MRR vs Burn Chart'],
    accentColor: '#059669',
  },
  {
    id: 'budget_variance_grid',
    name: 'Budget vs Actual Variance',
    shortLabel: 'Budget Audit',
    editionBadge: 'FP&A',
    publisher: 'FinOps Studio',
    rating: '4.8',
    category: 'Finance & Accounting',
    description:
      'Side-by-side departmental budget variance table paired with a clustered column chart highlighting favorable vs overrun spend.',
    highlights: ['Variance Table', 'Department Chart', 'Favorable Flags'],
    accentColor: '#1E3A8A',
  },
  {
    id: 'sales_pipeline_funnel',
    name: 'Sales Pipeline & Forecast',
    shortLabel: 'Sales Funnel',
    editionBadge: 'CRM',
    publisher: 'RevenueOps Kit',
    rating: '4.9',
    category: 'Marketing & Sales',
    description:
      'Visualize B2B deal flow from MQL through Closed Won alongside a quota attainment, win rate, ACV, and cycle-length forecast table.',
    highlights: ['5-Stage Funnel', 'Quota & ACV Table', 'Pipeline Coverage'],
    accentColor: '#2563EB',
  },
  {
    id: 'customer_persona_card',
    name: 'Buyer Persona & ICP Card',
    shortLabel: 'Buyer Persona',
    editionBadge: 'MARKETING',
    publisher: 'GrowthDeck Lab',
    rating: '4.8',
    category: 'Marketing & Sales',
    description:
      'Build a structured Ideal Customer Profile card with vector avatar, demographics, goals, pain points, triggers, and acquisition channels.',
    highlights: ['Avatar Profile Card', '4-Quadrant ICP', 'Buying Triggers'],
    accentColor: '#7C3AED',
  },
  {
    id: 'campaign_roi_matrix',
    name: 'Multi-Channel Campaign ROI',
    shortLabel: 'Campaign ROI',
    editionBadge: 'GROWTH',
    publisher: 'GrowthDeck Lab',
    rating: '4.8',
    category: 'Marketing & Sales',
    description:
      'Compare Paid Search, Social, Email, Events, and Content attribution with a spend-vs-revenue chart and ROAS/CPA scorecard.',
    highlights: ['Spend vs Revenue', 'ROAS & CPA Table', 'Lead Volume'],
    accentColor: '#DB2777',
  },
  {
    id: 'org_raci_matrix',
    name: 'RACI Accountability Matrix',
    shortLabel: 'RACI Matrix',
    editionBadge: 'OPS · HR',
    publisher: 'PeopleOps Studio',
    rating: '4.9',
    category: 'HR & Operations',
    description:
      'Clarify team ownership across critical deliverables using a clean Responsible, Accountable, Consulted, and Informed governance table.',
    highlights: ['Role Assignments', 'Executive Sign-Off', 'Clean Legend'],
    accentColor: '#334155',
  },
  {
    id: 'hiring_scorecard_pack',
    name: 'Talent & Hiring Scorecard',
    shortLabel: 'Hiring Card',
    editionBadge: 'HR',
    publisher: 'PeopleOps Studio',
    rating: '4.8',
    category: 'HR & Operations',
    description:
      'Standardize candidate debriefs with a weighted competency rubric paired with an editable 30-60-90 day onboarding ramp plan.',
    highlights: ['Weighted Rubric', '30-60-90 Plan', 'Calibration Ready'],
    accentColor: '#6D28D9',
  },
  {
    id: 'sop_checklist_flow',
    name: 'SOP & Incident Playbook',
    shortLabel: 'SOP Playbook',
    editionBadge: 'OPS',
    publisher: 'OpsRunbook Pro',
    rating: '4.8',
    category: 'HR & Operations',
    description:
      'Map 5-step standard operating procedures from Detection through Postmortem with explicit SLA windows and escalation paths.',
    highlights: ['5-Step Runbook', 'SLA Targets', 'Escalation Strip'],
    accentColor: '#EA580C',
  },
  {
    id: 'clinical_soap_summary',
    name: 'Clinical Case & SOAP Card',
    shortLabel: 'Clinical SOAP',
    editionBadge: 'MEDICAL',
    publisher: 'MedDeck Clinical',
    rating: '4.9',
    category: 'Healthcare & Medical',
    description:
      'Structured medical briefing slide combining a live vitals strip with Subjective, Objective, Assessment, and Plan cards for clinical rounds.',
    highlights: ['Vitals Strip', 'SOAP 4-Quadrant', 'Rounds Ready'],
    accentColor: '#0284C7',
  },
  {
    id: 'patient_pathway_flow',
    name: 'Patient Care Pathway',
    shortLabel: 'Care Pathway',
    editionBadge: 'HEALTH',
    publisher: 'MedDeck Clinical',
    rating: '4.8',
    category: 'Healthcare & Medical',
    description:
      'Present a 5-stage clinical care journey from Intake to Discharge with turnaround SLAs and quality outcome benchmarks.',
    highlights: ['5-Stage Journey', 'Target SLAs', 'Outcome Metrics'],
    accentColor: '#0F766E',
  },
  {
    id: 'risk_compliance_matrix',
    name: 'Risk & Compliance Register',
    shortLabel: 'Risk Register',
    editionBadge: 'LEGAL',
    publisher: 'CounselKit GRC',
    rating: '4.9',
    category: 'Legal & Compliance',
    description:
      'Board-ready enterprise risk register mapping domains, ratings, GDPR/ISO/SOC2 regulations, mitigation controls, owners, and status.',
    highlights: ['GDPR / ISO / SOC2', 'Control Owners', 'Audit Status'],
    accentColor: '#991B1B',
  },
  {
    id: 'contract_summary_card',
    name: 'Executive Contract Brief',
    shortLabel: 'Contract Brief',
    editionBadge: 'COUNSEL',
    publisher: 'CounselKit GRC',
    rating: '4.8',
    category: 'Legal & Compliance',
    description:
      'Summarize complex MSAs and vendor contracts on one slide: parties, value, renewal window, liability cap, data residency, and clauses.',
    highlights: ['6 Key Term Cards', 'Liability & SLA', 'Sign-Off Box'],
    accentColor: '#475569',
  },
  {
    id: 'system_arch_diagram',
    name: 'Cloud System Architecture',
    shortLabel: 'System Arch',
    editionBadge: 'DEVOPS',
    publisher: 'ArchDeck Systems',
    rating: '4.9',
    category: 'Engineering & IT',
    description:
      'Insert a crisp 3-tier microservices diagram covering Edge/CDN, API Gateway & Workers, Data/Cache/Observability, and target SLO metrics.',
    highlights: ['3-Tier Blueprint', 'Connector Arrows', 'SLO Targets'],
    accentColor: '#4F46E5',
  },
  {
    id: 'sprint_retro_board',
    name: 'Agile Sprint Retrospective',
    shortLabel: 'Sprint Retro',
    editionBadge: 'AGILE',
    publisher: 'ArchDeck Systems',
    rating: '4.8',
    category: 'Engineering & IT',
    description:
      'Run crisp engineering retrospectives with a 3-column board covering Went Well, Needs Improvement, and owned Action Items.',
    highlights: ['3-Column Board', 'Velocity Header', 'Action Owners'],
    accentColor: '#059669',
  },
  {
    id: 'rubric_grading_grid',
    name: 'Assessment Rubric & Matrix',
    shortLabel: 'Edu Rubric',
    editionBadge: 'EDU',
    publisher: 'ScholarDeck Research',
    rating: '4.9',
    category: 'Education & Training',
    description:
      'Drop an editable 4-level academic grading rubric covering Clarity, Evidence, Visual Design, and Delivery for courses and defenses.',
    highlights: ['4-Level Scale', '4 Core Criteria', 'Classroom Ready'],
    accentColor: '#0369A1',
  },
  {
    id: 'esg_impact_dashboard',
    name: 'ESG & Sustainability Report',
    shortLabel: 'ESG Report',
    editionBadge: 'IMPACT',
    publisher: 'Governance Kit',
    rating: '4.8',
    category: 'Governance & Branding',
    description:
      'Present Environmental, Social, and Governance scorecard pillars paired with a Scope 1 & 2 carbon reduction trajectory chart.',
    highlights: ['E · S · G Pillars', 'Carbon Trend Chart', 'Net-Zero 2030'],
    accentColor: '#059669',
  },
  {
    id: 'arabic_exec_brief',
    name: 'Arabic Executive Brief (RTL)',
    shortLabel: 'ملخص عربي',
    editionBadge: 'AR RTL',
    publisher: 'Polyglot Slides',
    rating: '4.9',
    category: 'Localization',
    description:
      'Ready-to-present right-to-left Arabic executive briefing slide with Cairo & Tajawal typography, 3 KPI highlight cards, and action bullets.',
    highlights: ['Native Arabic RTL', '3 KPI Cards', 'Cairo & Tajawal'],
    accentColor: '#059669',
  },
];

export * from './proAddinsBuilders';

function makeText(
  x: number,
  y: number,
  width: number,
  height: number,
  text: string,
  opts: Partial<TextElement> = {}
): TextElement {
  return {
    id: nextId('txt'),
    type: 'text',
    x,
    y,
    width,
    height,
    rotation: 0,
    opacity: 1,
    zIndex: opts.zIndex ?? 2,
    text,
    fontFamily: opts.fontFamily ?? 'Inter',
    fontSize: opts.fontSize ?? 20,
    fontWeight: opts.fontWeight ?? '600',
    italic: opts.italic ?? false,
    underline: opts.underline ?? false,
    color: opts.color ?? '#FFFFFF',
    backgroundColor: opts.backgroundColor ?? 'transparent',
    align: opts.align ?? 'left',
    listStyle: opts.listStyle ?? 'none',
    lineHeight: opts.lineHeight ?? 1.25,
    ...opts,
  };
}

function makeShape(
  x: number,
  y: number,
  width: number,
  height: number,
  opts: Partial<ShapeElement> = {}
): ShapeElement {
  return {
    id: nextId('shape'),
    type: 'shape',
    shapeKind: opts.shapeKind ?? 'rounded',
    x,
    y,
    width,
    height,
    rotation: opts.rotation ?? 0,
    opacity: opts.opacity ?? 1,
    zIndex: opts.zIndex ?? 1,
    fill: opts.fill ?? '#D83B01',
    stroke: opts.stroke ?? 'transparent',
    strokeWidth: opts.strokeWidth ?? 0,
    cornerRadius: opts.cornerRadius ?? 14,
    ...opts,
  };
}

export function buildShowmasterIntroSlide(
  theme: ThemeSpec,
  dims: SlideDimensions,
  config: ShowmasterConfig
): Slide {
  const w = dims.width;
  const h = dims.height;
  const accent = config.accentColor || '#D83B01';
  const mm = String(Math.max(1, Math.round(config.countdownMinutes))).padStart(2, '0');

  return {
    id: nextId('slide'),
    title: 'Slidemaster · Intro Countdown',
    layout: 'title',
    backgroundColor: '#0F172A',
    backgroundGradient: 'linear-gradient(135deg, #0F172A 0%, #1E293B 60%, #111827 100%)',
    transition: { kind: 'fade', durationMs: 650, advanceOnClick: true },
    notes: `[SLIDEMASTER INTRO CUE]\n• Start ambient intro music (${mm}:00 countdown)\n• Host on standby: ${config.hostName}\n• Transition directly to Slide 2 when timer reaches 00:00.`,
    elements: [
      makeShape(Math.round(w * 0.06), Math.round(h * 0.14), 170, 32, {
        shapeKind: 'pill',
        fill: accent,
        label: 'STARTING SOON',
        labelColor: '#FFFFFF',
        labelSize: 12,
        zIndex: 2,
      }),
      makeText(Math.round(w * 0.06), Math.round(h * 0.24), Math.round(w * 0.56), 130, config.showTitle, {
        fontFamily: theme.headingFont,
        fontSize: 40,
        fontWeight: '700',
        color: '#F8FAFC',
        lineHeight: 1.15,
        zIndex: 3,
      }),
      makeText(
        Math.round(w * 0.06),
        Math.round(h * 0.54),
        Math.round(w * 0.54),
        68,
        `Hosted by ${config.hostName}\n${config.hostRole}`,
        {
          fontFamily: theme.bodyFont,
          fontSize: 18,
          fontWeight: '400',
          color: '#CBD5E1',
          lineHeight: 1.4,
          zIndex: 3,
        }
      ),
      // Broadcast countdown ring card on the right
      makeShape(Math.round(w * 0.67), Math.round(h * 0.2), 230, 230, {
        shapeKind: 'ellipse',
        fill: '#1E293B',
        stroke: accent,
        strokeWidth: 6,
        zIndex: 2,
      }),
      makeText(Math.round(w * 0.67), Math.round(h * 0.34), 230, 68, `${mm}:00`, {
        fontFamily: theme.headingFont,
        fontSize: 54,
        fontWeight: '700',
        color: '#FFFFFF',
        align: 'center',
        zIndex: 4,
      }),
      makeText(Math.round(w * 0.67), Math.round(h * 0.49), 230, 32, 'LIVE COUNTDOWN', {
        fontFamily: theme.bodyFont,
        fontSize: 12,
        fontWeight: '600',
        color: '#94A3B8',
        align: 'center',
        letterSpacing: 1.6,
        zIndex: 4,
      }),
      makeShape(0, h - 10, w, 10, {
        shapeKind: 'rect',
        fill: accent,
        cornerRadius: 0,
        zIndex: 5,
      }),
    ],
  };
}

export function buildShowmasterIntermediateSlide(
  theme: ThemeSpec,
  dims: SlideDimensions,
  config: ShowmasterConfig
): Slide {
  const w = dims.width;
  const h = dims.height;
  const accent = config.accentColor || '#D83B01';
  const mins = Math.max(1, Math.round(config.breakMinutes));

  const coffeeBadgeSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
    <rect width="120" height="120" rx="24" fill="#1E293B"/>
    <circle cx="42" cy="40" r="18" fill="none" stroke="#94A3B8" stroke-width="4"/>
    <path d="M42 28 V40 L50 45" stroke="#F8FAFC" stroke-width="3.5" stroke-linecap="round" fill="none"/>
    <path d="M44 62 H86 V84 C86 96 76 104 65 104 C54 104 44 96 44 84 Z" fill="${accent}"/>
    <path d="M86 67 H95 C101 67 104 71 104 76 C104 81 101 85 95 85 H86" fill="none" stroke="${accent}" stroke-width="5"/>
    <path d="M56 46 Q59 52 56 57 M66 44 Q69 50 66 56 M76 46 Q79 52 76 57" stroke="#FDBA74" stroke-width="3" stroke-linecap="round" fill="none"/>
  </svg>`;
  const coffeeSrc = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(coffeeBadgeSvg)}`;

  const badgeImg: ImageElement = {
    id: nextId('img'),
    type: 'image',
    x: Math.round(w * 0.08),
    y: Math.round(h * 0.24),
    width: 112,
    height: 112,
    rotation: 0,
    opacity: 1,
    zIndex: 3,
    src: coffeeSrc,
    alt: 'Coffee Break Icon',
    objectFit: 'contain',
    borderRadius: 20,
  };

  return {
    id: nextId('slide'),
    title: 'Slidemaster · Coffee Break',
    layout: 'section',
    backgroundColor: '#18181B',
    backgroundGradient: 'linear-gradient(135deg, #18181B 0%, #27272A 100%)',
    transition: { kind: 'morph', durationMs: 700, advanceOnClick: true },
    notes: `[SLIDEMASTER INTERMEDIATE CUE]\n• ${mins}-minute intermission / coffee break\n• Keep slide displayed during break; cue next speaker 2 minutes before resuming.`,
    elements: [
      badgeImg,
      makeShape(Math.round(w * 0.23), Math.round(h * 0.24), 175, 30, {
        shapeKind: 'pill',
        fill: accent,
        label: 'INTERMISSION',
        labelColor: '#FFFFFF',
        labelSize: 12,
        zIndex: 2,
      }),
      makeText(
        Math.round(w * 0.23),
        Math.round(h * 0.32),
        Math.round(w * 0.68),
        76,
        'Coffee Break & Networking',
        {
          fontFamily: theme.headingFont,
          fontSize: 40,
          fontWeight: '700',
          color: '#FFFFFF',
          zIndex: 3,
        }
      ),
      makeText(
        Math.round(w * 0.23),
        Math.round(h * 0.47),
        Math.round(w * 0.65),
        52,
        `We will resume "${config.showTitle}" in ${mins} minutes.`,
        {
          fontFamily: theme.bodyFont,
          fontSize: 20,
          fontWeight: '400',
          color: '#D4D4D8',
          zIndex: 3,
        }
      ),
      makeShape(Math.round(w * 0.08), Math.round(h * 0.68), Math.round(w * 0.84), 84, {
        shapeKind: 'rounded',
        fill: '#27272A',
        stroke: '#3F3F46',
        strokeWidth: 1.5,
        cornerRadius: 16,
        zIndex: 2,
      }),
      makeText(
        Math.round(w * 0.11),
        Math.round(h * 0.72),
        Math.round(w * 0.78),
        44,
        `Up Next: Deep Dive Q&A & Live Demo with ${config.hostName}`,
        {
          fontFamily: theme.bodyFont,
          fontSize: 18,
          fontWeight: '600',
          color: '#F4F4F5',
          zIndex: 4,
        }
      ),
    ],
  };
}

export function buildShowmasterOutroSlide(
  theme: ThemeSpec,
  dims: SlideDimensions,
  config: ShowmasterConfig
): Slide {
  const w = dims.width;
  const h = dims.height;
  const accent = config.accentColor || '#D83B01';

  return {
    id: nextId('slide'),
    title: 'Slidemaster · The End / Outro',
    layout: 'title_only',
    backgroundColor: '#0B1120',
    backgroundGradient: 'linear-gradient(135deg, #0B1120 0%, #1E1B4B 100%)',
    transition: { kind: 'fade', durationMs: 750, advanceOnClick: true },
    notes: `[SLIDEMASTER OUTRO CUE]\n• Thank audience for attending "${config.showTitle}"\n• Open floor for Q&A (${config.outroEmail}).`,
    elements: [
      makeShape(Math.round(w / 2 - 90), Math.round(h * 0.18), 180, 34, {
        shapeKind: 'pill',
        fill: accent,
        label: 'THE END · Q&A',
        labelColor: '#FFFFFF',
        labelSize: 12,
        zIndex: 2,
      }),
      makeText(Math.round(w * 0.1), Math.round(h * 0.29), Math.round(w * 0.8), 90, 'Thank You for Watching', {
        fontFamily: theme.headingFont,
        fontSize: 48,
        fontWeight: '700',
        color: '#FFFFFF',
        align: 'center',
        zIndex: 3,
      }),
      makeText(
        Math.round(w * 0.15),
        Math.round(h * 0.48),
        Math.round(w * 0.7),
        60,
        `${config.showTitle}\nPresented by ${config.hostName} · ${config.outroEmail}`,
        {
          fontFamily: theme.bodyFont,
          fontSize: 18,
          fontWeight: '400',
          color: '#CBD5E1',
          align: 'center',
          lineHeight: 1.5,
          zIndex: 3,
        }
      ),
      makeShape(Math.round(w * 0.34), Math.round(h * 0.72), Math.round(w * 0.32), 48, {
        shapeKind: 'pill',
        fill: '#1E293B',
        stroke: accent,
        strokeWidth: 2,
        label: 'Questions & Discussion',
        labelColor: '#FFFFFF',
        labelSize: 15,
        zIndex: 3,
      }),
    ],
  };
}

export function buildShowmasterLowerThirdElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  config: ShowmasterConfig,
  baseZ: number
): SlideElement[] {
  const accent = config.accentColor || '#D83B01';
  const y = dims.height - 108;
  return [
    makeShape(36, y, 390, 72, {
      shapeKind: 'rounded',
      fill: '#0F172A',
      stroke: accent,
      strokeWidth: 2,
      cornerRadius: 12,
      opacity: 0.94,
      zIndex: baseZ + 1,
    }),
    makeShape(36, y, 10, 72, {
      shapeKind: 'rect',
      fill: accent,
      cornerRadius: 4,
      zIndex: baseZ + 2,
    }),
    makeText(58, y + 10, 355, 28, config.hostName, {
      fontFamily: theme.headingFont,
      fontSize: 18,
      fontWeight: '700',
      color: '#FFFFFF',
      zIndex: baseZ + 3,
    }),
    makeText(58, y + 38, 355, 24, config.hostRole, {
      fontFamily: theme.bodyFont,
      fontSize: 13,
      fontWeight: '500',
      color: '#CBD5E1',
      zIndex: baseZ + 3,
    }),
  ];
}

export function buildShowmasterCountdownElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  config: ShowmasterConfig,
  baseZ: number
): SlideElement[] {
  const accent = config.accentColor || '#D83B01';
  const mm = String(Math.max(1, Math.round(config.countdownMinutes))).padStart(2, '0');
  const x = dims.width - 210;
  return [
    makeShape(x, 28, 178, 72, {
      shapeKind: 'rounded',
      fill: '#0F172A',
      stroke: accent,
      strokeWidth: 2,
      cornerRadius: 14,
      zIndex: baseZ + 1,
    }),
    makeText(x + 12, 34, 154, 20, 'STAGE TIMER', {
      fontFamily: theme.bodyFont,
      fontSize: 10,
      fontWeight: '700',
      color: accent,
      align: 'center',
      zIndex: baseZ + 2,
    }),
    makeText(x + 12, 52, 154, 40, `${mm}:00`, {
      fontFamily: theme.headingFont,
      fontSize: 28,
      fontWeight: '700',
      color: '#FFFFFF',
      align: 'center',
      zIndex: baseZ + 2,
    }),
  ];
}

export function buildProjectPlanElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const w = dims.width;
  const tableEl: TableElement = {
    id: nextId('tbl'),
    type: 'table',
    x: 64,
    y: 120,
    width: w - 128,
    height: 300,
    rotation: 0,
    opacity: 1,
    zIndex: baseZ + 2,
    rows: [
      ['Workstream / Milestone', 'Owner', 'Target Window', 'Progress', 'Status'],
      ['01 · Discovery & Spec', 'Product & Architecture', 'Weeks 1 – 2', '100%', 'Complete'],
      ['02 · Core Engine & API', 'Platform Engineering', 'Weeks 3 – 5', '85%', 'On Track'],
      ['03 · UI Polish & Add-ins', 'Design Systems', 'Weeks 6 – 7', '60%', 'In Review'],
      ['04 · Launch & Readiness', 'GTM & Operations', 'Week 8', '25%', 'Scheduled'],
    ],
    headerRow: true,
    bandedRows: true,
    bandedBg: '#F1F5F9',
    headerBg: theme.accent,
    headerColor: '#FFFFFF',
    cellBg: '#FFFFFF',
    cellColor: '#0F172A',
    borderColor: '#CBD5E1',
    fontSize: 14,
  };

  return [
    makeText(64, 52, w - 128, 48, 'Project Plan & Delivery Milestones', {
      fontFamily: theme.headingFont,
      fontSize: 28,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: baseZ + 1,
    }),
    tableEl,
  ];
}

export function buildQrBridgeElements(
  url: string,
  caption: string,
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  // Deterministic 11x11 QR-style matrix SVG with finder patterns
  const cells: string[] = [];
  let hash = 0;
  for (let i = 0; i < url.length; i++) {
    hash = (hash * 31 + url.charCodeAt(i)) >>> 0;
  }
  const size = 11;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inTopLeft = r < 3 && c < 3;
      const inTopRight = r < 3 && c >= size - 3;
      const inBottomLeft = r >= size - 3 && c < 3;
      const isFinder = inTopLeft || inTopRight || inBottomLeft;
      const bit = isFinder
        ? true
        : ((hash >> ((r * size + c) % 24)) ^ (r * 7 + c * 13)) % 2 === 0;
      if (bit) {
        cells.push(`<rect x="${12 + c * 8}" y="${12 + r * 8}" width="7" height="7" rx="1" fill="#0F172A"/>`);
      }
    }
  }
  const qrSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 112 112"><rect width="112" height="112" rx="12" fill="#FFFFFF"/>${cells.join('')}</svg>`;
  const qrSrc = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(qrSvg)}`;

  const x = dims.width - 260;
  const y = dims.height - 230;

  const qrImg: ImageElement = {
    id: nextId('img'),
    type: 'image',
    x: x + 36,
    y: y + 18,
    width: 136,
    height: 136,
    rotation: 0,
    opacity: 1,
    zIndex: baseZ + 2,
    src: qrSrc,
    alt: `QR Code for ${url}`,
    objectFit: 'contain',
    borderRadius: 10,
  };

  return [
    makeShape(x, y, 208, 198, {
      shapeKind: 'rounded',
      fill: '#FFFFFF',
      stroke: theme.accent,
      strokeWidth: 2,
      cornerRadius: 16,
      shadow: true,
      zIndex: baseZ + 1,
    }),
    qrImg,
    makeText(x + 10, y + 160, 188, 28, caption || 'Scan to Open Link', {
      fontFamily: theme.bodyFont,
      fontSize: 12,
      fontWeight: '700',
      color: '#0F172A',
      align: 'center',
      linkUrl: url,
      zIndex: baseZ + 3,
    }),
  ];
}

export function buildLivePollElements(
  question: string,
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const chart: ChartElement = {
    id: nextId('chart'),
    type: 'chart',
    chartType: 'bar',
    x: 72,
    y: 130,
    width: dims.width - 144,
    height: 310,
    rotation: 0,
    opacity: 1,
    zIndex: baseZ + 2,
    title: question || 'Live Audience Poll Results (%)',
    labels: ['Option A · AI Speed', 'Option B · Visual Craft', 'Option C · Data Charts', 'Option D · Exports'],
    series: [{ name: 'Audience Votes (%)', color: theme.accent, values: [42, 28, 19, 11] }],
    showLegend: false,
    showGrid: true,
    backgroundColor: '#FFFFFF',
    textColor: '#0F172A',
  };

  return [
    makeShape(72, 54, 150, 30, {
      shapeKind: 'pill',
      fill: '#7C3AED',
      label: 'LIVE AUDIENCE POLL',
      labelColor: '#FFFFFF',
      labelSize: 11,
      zIndex: baseZ + 1,
    }),
    makeText(234, 48, dims.width - 306, 46, question || 'Which capability drives your workflow?', {
      fontFamily: theme.headingFont,
      fontSize: 22,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: baseZ + 1,
    }),
    chart,
  ];
}

export function buildSwotMatrixElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const gap = 16;
  const startX = 64;
  const startY = 104;
  const boxW = Math.round((dims.width - startX * 2 - gap) / 2);
  const boxH = Math.round((dims.height - startY - 54 - gap) / 2);

  const cards = [
    { title: 'STRENGTHS', body: '• Differentiated IP & speed\n• High customer retention', fill: '#ECFDF5', stroke: '#10B981', text: '#065F46' },
    { title: 'WEAKNESSES', body: '• Onboarding time for teams\n• Legacy data migration', fill: '#FEF2F2', stroke: '#EF4444', text: '#991B1B' },
    { title: 'OPPORTUNITIES', body: '• Enterprise AI workflows\n• Regional RTL expansion', fill: '#EFF6FF', stroke: '#3B82F6', text: '#1E40AF' },
    { title: 'THREATS', body: '• Commoditized templates\n• Shifting compliance rules', fill: '#FFFBEB', stroke: '#F59E0B', text: '#92400E' },
  ];

  const out: SlideElement[] = [
    makeText(startX, 42, dims.width - startX * 2, 44, 'Strategic SWOT Analysis Matrix', {
      fontFamily: theme.headingFont,
      fontSize: 26,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: baseZ + 1,
    }),
  ];

  cards.forEach((c, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = startX + col * (boxW + gap);
    const y = startY + row * (boxH + gap);
    out.push(
      makeShape(x, y, boxW, boxH, {
        shapeKind: 'rounded',
        fill: c.fill,
        stroke: c.stroke,
        strokeWidth: 2,
        cornerRadius: 14,
        zIndex: baseZ + 2,
      }),
      makeText(x + 16, y + 12, boxW - 32, 28, c.title, {
        fontFamily: theme.headingFont,
        fontSize: 15,
        fontWeight: '700',
        color: c.text,
        zIndex: baseZ + 3,
      }),
      makeText(x + 16, y + 46, boxW - 32, boxH - 58, c.body, {
        fontFamily: theme.bodyFont,
        fontSize: 14,
        fontWeight: '400',
        color: '#1E293B',
        lineHeight: 1.45,
        zIndex: baseZ + 3,
      })
    );
  });
  return out;
}

export function buildStatFormulaCardElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const eq: EquationElement = {
    id: nextId('eq'),
    type: 'equation',
    x: 110,
    y: 170,
    width: dims.width - 220,
    height: 92,
    rotation: 0,
    opacity: 1,
    zIndex: baseZ + 2,
    latex: '\\hat{\\beta} = (X^T X)^{-1} X^T y',
    fontSize: 30,
    color: '#0F172A',
    backgroundColor: '#F8FAFC',
  };
  return [
    makeShape(88, 120, dims.width - 176, 220, {
      shapeKind: 'rounded',
      fill: '#FFFFFF',
      stroke: '#4F46E5',
      strokeWidth: 2,
      cornerRadius: 18,
      shadow: true,
      zIndex: baseZ + 1,
    }),
    makeText(110, 134, dims.width - 220, 28, 'ORDINARY LEAST SQUARES ESTIMATOR (OLS)', {
      fontFamily: theme.bodyFont,
      fontSize: 12,
      fontWeight: '700',
      color: '#4F46E5',
      zIndex: baseZ + 2,
    }),
    eq,
    makeText(
      110,
      274,
      dims.width - 220,
      46,
      'Minimizes sum of squared residuals under Gauss-Markov assumptions (BLUE).',
      {
        fontFamily: theme.bodyFont,
        fontSize: 14,
        fontWeight: '400',
        color: '#475569',
        align: 'center',
        zIndex: baseZ + 2,
      }
    ),
  ];
}

export function buildWatermarkBadgeElement(
  label: string,
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): TextElement {
  return makeText(dims.width - 250, 18, 220, 32, label || 'CONFIDENTIAL · DRAFT', {
    fontFamily: theme.bodyFont,
    fontSize: 12,
    fontWeight: '700',
    color: '#BE123C',
    backgroundColor: '#FFE4E6',
    align: 'center',
    borderRadius: 999,
    opacity: 0.9,
    zIndex: baseZ + 10,
  });
}

export function buildThinkCellBridgeElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const chart: ChartElement = {
    id: nextId('chart'),
    type: 'chart',
    chartType: 'bar',
    x: 64,
    y: 120,
    width: dims.width - 128,
    height: 315,
    rotation: 0,
    opacity: 1,
    zIndex: baseZ + 2,
    title: 'think-cell · FY25 → FY26 ARR Variance Bridge ($M)',
    labels: ['FY25 Base', '+ New Logos', '+ Expansion', '- Churn', 'FY26 Target'],
    series: [{ name: 'ARR Bridge ($M)', color: '#1D4ED8', values: [42, 18, 12, -5, 67] }],
    showLegend: false,
    showGrid: true,
    backgroundColor: '#FFFFFF',
    textColor: '#0F172A',
  };

  return [
    makeShape(64, 48, 140, 30, {
      shapeKind: 'pill',
      fill: '#1D4ED8',
      label: 'CAGR +59.5%',
      labelColor: '#FFFFFF',
      labelSize: 12,
      zIndex: baseZ + 1,
    }),
    makeText(218, 42, dims.width - 282, 42, 'think-cell Revenue Bridge & Growth Drivers', {
      fontFamily: theme.headingFont,
      fontSize: 22,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: baseZ + 1,
    }),
    chart,
  ];
}

export function buildMentimeterElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const words = [
    { word: 'Innovation', x: 110, y: 185, size: 34, color: '#2563EB' },
    { word: 'Automation', x: 340, y: 175, size: 28, color: '#7C3AED' },
    { word: 'Clarity', x: 560, y: 190, size: 32, color: '#059669' },
    { word: 'Speed', x: 210, y: 265, size: 30, color: '#EA580C' },
    { word: 'Collaboration', x: 390, y: 255, size: 26, color: '#0284C7' },
    { word: 'AI Impact', x: 645, y: 268, size: 28, color: '#DB2777' },
  ];
  return [
    makeShape(64, 52, dims.width - 128, 390, {
      shapeKind: 'rounded',
      fill: '#F8FAFC',
      stroke: '#CBD5E1',
      strokeWidth: 1.5,
      cornerRadius: 20,
      zIndex: baseZ + 1,
    }),
    makeShape(88, 72, 220, 32, {
      shapeKind: 'pill',
      fill: '#2563EB',
      label: 'MENTI.COM · CODE 4829 10',
      labelColor: '#FFFFFF',
      labelSize: 11,
      zIndex: baseZ + 2,
    }),
    makeText(324, 68, dims.width - 410, 40, 'What describes our top priority for next year?', {
      fontFamily: theme.headingFont,
      fontSize: 20,
      fontWeight: '700',
      color: '#0F172A',
      zIndex: baseZ + 2,
    }),
    ...words.map((w) =>
      makeText(w.x, w.y, 220, 50, w.word, {
        fontFamily: theme.headingFont,
        fontSize: w.size,
        fontWeight: '700',
        color: w.color,
        align: 'center',
        zIndex: baseZ + 3,
      })
    ),
    makeText(88, 385, dims.width - 176, 32, '142 live responses · Mentimeter Audience Cloud', {
      fontFamily: theme.bodyFont,
      fontSize: 13,
      fontWeight: '500',
      color: '#64748B',
      align: 'center',
      zIndex: baseZ + 3,
    }),
  ];
}

export function buildSlidoQuizElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const tbl: TableElement = {
    id: nextId('tbl'),
    type: 'table',
    x: 64,
    y: 132,
    width: dims.width - 128,
    height: 270,
    rotation: 0,
    opacity: 1,
    zIndex: baseZ + 2,
    rows: [
      ['Rank', 'Participant / Team', 'Score', 'Avg Response'],
      ['#1', 'Alex Morgan · Strategy', '980 pts', '2.1 sec'],
      ['#2', 'Nadia Karim · Product', '920 pts', '2.6 sec'],
      ['#3', 'Samir Haddad · Engineering', '890 pts', '2.9 sec'],
    ],
    headerRow: true,
    bandedRows: true,
    bandedBg: '#F0FDF4',
    headerBg: '#16A34A',
    headerColor: '#FFFFFF',
    cellBg: '#FFFFFF',
    cellColor: '#0F172A',
    borderColor: '#BBF7D0',
    fontSize: 15,
  };
  return [
    makeShape(64, 56, 178, 32, {
      shapeKind: 'pill',
      fill: '#16A34A',
      label: 'SLIDO · #ALPHA26',
      labelColor: '#FFFFFF',
      labelSize: 12,
      zIndex: baseZ + 1,
    }),
    makeText(254, 50, dims.width - 318, 42, 'Slido Live Quiz Leaderboard & Q&A', {
      fontFamily: theme.headingFont,
      fontSize: 23,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: baseZ + 1,
    }),
    tbl,
  ];
}

export function buildOfficeTimelineElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const milestones = [
    { q: 'Q1 · Jan', title: 'Kickoff & Spec', color: '#0B57D0' },
    { q: 'Q2 · Apr', title: 'Beta Launch', color: '#0284C7' },
    { q: 'Q3 · Jul', title: 'Enterprise Rollout', color: '#EA580C' },
    { q: 'Q4 · Oct', title: 'Global Scale', color: '#16A34A' },
  ];
  const startX = 76;
  const lineY = 265;
  const usableW = dims.width - startX * 2;
  const stepX = usableW / milestones.length;

  const els: SlideElement[] = [
    makeText(64, 54, dims.width - 128, 44, 'Office Timeline · Annual Delivery Roadmap', {
      fontFamily: theme.headingFont,
      fontSize: 26,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: baseZ + 1,
    }),
    makeShape(startX, lineY, usableW, 6, {
      shapeKind: 'pill',
      fill: '#CBD5E1',
      zIndex: baseZ + 1,
    }),
  ];

  milestones.forEach((m, i) => {
    const cx = Math.round(startX + stepX * i + stepX / 2);
    els.push(
      makeShape(cx - 16, lineY - 13, 32, 32, {
        shapeKind: 'diamond',
        fill: m.color,
        stroke: '#FFFFFF',
        strokeWidth: 2,
        zIndex: baseZ + 3,
      }),
      makeText(cx - 85, lineY - 76, 170, 28, m.q, {
        fontFamily: theme.headingFont,
        fontSize: 15,
        fontWeight: '700',
        color: m.color,
        align: 'center',
        zIndex: baseZ + 3,
      }),
      makeText(cx - 85, lineY + 34, 170, 48, m.title, {
        fontFamily: theme.bodyFont,
        fontSize: 15,
        fontWeight: '600',
        color: theme.primaryText,
        align: 'center',
        zIndex: baseZ + 3,
      })
    );
  });
  return els;
}

export function buildLucidchartFlowElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const nodes = [
    { title: '1. Capture', sub: 'User Input', fill: '#EFF6FF', stroke: '#2563EB', text: '#1E3A8A' },
    { title: '2. Validate', sub: 'Rules & Auth', fill: '#F0FDF4', stroke: '#16A34A', text: '#14532D' },
    { title: '3. Process', sub: 'Engine Core', fill: '#FFF7ED', stroke: '#EA580C', text: '#7C2D12' },
    { title: '4. Deliver', sub: 'Deck Output', fill: '#FAF5FF', stroke: '#7C3AED', text: '#4C1D95' },
  ];
  const nodeW = 172;
  const nodeH = 128;
  const arrowW = 36;
  const totalW = nodes.length * nodeW + (nodes.length - 1) * arrowW;
  const startX = Math.round((dims.width - totalW) / 2);
  const y = 200;

  const els: SlideElement[] = [
    makeText(64, 64, dims.width - 128, 44, 'Lucidchart · Connected Process Flowchart', {
      fontFamily: theme.headingFont,
      fontSize: 26,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: baseZ + 1,
    }),
  ];

  nodes.forEach((n, idx) => {
    const x = startX + idx * (nodeW + arrowW);
    els.push(
      makeShape(x, y, nodeW, nodeH, {
        shapeKind: 'rounded',
        fill: n.fill,
        stroke: n.stroke,
        strokeWidth: 2,
        cornerRadius: 16,
        zIndex: baseZ + 2,
      }),
      makeText(x + 12, y + 30, nodeW - 24, 34, n.title, {
        fontFamily: theme.headingFont,
        fontSize: 17,
        fontWeight: '700',
        color: n.text,
        align: 'center',
        zIndex: baseZ + 3,
      }),
      makeText(x + 12, y + 68, nodeW - 24, 28, n.sub, {
        fontFamily: theme.bodyFont,
        fontSize: 13,
        fontWeight: '500',
        color: '#475569',
        align: 'center',
        zIndex: baseZ + 3,
      })
    );
    if (idx < nodes.length - 1) {
      els.push(
        makeShape(x + nodeW + 4, y + nodeH / 2 - 14, arrowW - 8, 28, {
          shapeKind: 'arrow_right',
          fill: '#94A3B8',
          zIndex: baseZ + 2,
        })
      );
    }
  });
  return els;
}

export function buildPexelsPhotoGridElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const picks = CANVA_STOCK_PHOTOS.slice(0, 3);
  const gap = 20;
  const startX = 64;
  const cardW = Math.round((dims.width - startX * 2 - gap * 2) / 3);
  const cardH = 260;

  const els: SlideElement[] = [
    makeText(startX, 54, dims.width - startX * 2, 42, 'Pexels Studio · Editorial Visual Showcase', {
      fontFamily: theme.headingFont,
      fontSize: 25,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: baseZ + 1,
    }),
  ];

  picks.forEach((photo, idx) => {
    const x = startX + idx * (cardW + gap);
    const img: ImageElement = {
      id: nextId('img'),
      type: 'image',
      x,
      y: 124,
      width: cardW,
      height: cardH,
      rotation: 0,
      opacity: 1,
      zIndex: baseZ + 2,
      src: photo.src,
      alt: photo.title,
      objectFit: 'cover',
      borderRadius: 16,
      frameShape: 'rounded',
    };
    els.push(
      img,
      makeText(x, 396, cardW, 30, photo.title, {
        fontFamily: theme.bodyFont,
        fontSize: 13,
        fontWeight: '600',
        color: theme.secondaryText,
        align: 'center',
        zIndex: baseZ + 3,
      })
    );
  });
  return els;
}

export function buildNounProjectIconRowElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const pillars = [
    {
      title: 'Strategy',
      desc: 'Focused product roadmap',
      color: '#0B57D0',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="none" stroke="#0B57D0" stroke-width="4"/><circle cx="32" cy="32" r="10" fill="#0B57D0"/></svg>`,
    },
    {
      title: 'Velocity',
      desc: 'Fast slide authoring',
      color: '#EA580C',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M36 8 L16 36 H30 L26 56 L48 28 H34 Z" fill="#EA580C"/></svg>`,
    },
    {
      title: 'Security',
      desc: 'Enterprise compliance',
      color: '#059669',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M32 8 L52 16 V32 C52 45 42 54 32 58 C22 54 12 45 12 32 V16 Z" fill="none" stroke="#059669" stroke-width="4"/><path d="M23 32 L30 39 L43 25" fill="none" stroke="#059669" stroke-width="4" stroke-linecap="round"/></svg>`,
    },
    {
      title: 'Scale',
      desc: 'Built for global teams',
      color: '#7C3AED',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="10" y="34" width="10" height="20" rx="2" fill="#7C3AED"/><rect x="27" y="22" width="10" height="32" rx="2" fill="#7C3AED"/><rect x="44" y="10" width="10" height="44" rx="2" fill="#7C3AED"/></svg>`,
    },
  ];
  const gap = 16;
  const startX = 64;
  const cardW = Math.round((dims.width - startX * 2 - gap * 3) / 4);
  const els: SlideElement[] = [
    makeText(startX, 58, dims.width - startX * 2, 42, 'Noun Project · Core Capability Pillars', {
      fontFamily: theme.headingFont,
      fontSize: 25,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: baseZ + 1,
    }),
  ];

  pillars.forEach((p, i) => {
    const x = startX + i * (cardW + gap);
    const iconImg: ImageElement = {
      id: nextId('img'),
      type: 'image',
      x: x + Math.round((cardW - 64) / 2),
      y: 162,
      width: 64,
      height: 64,
      rotation: 0,
      opacity: 1,
      zIndex: baseZ + 3,
      src: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(p.svg)}`,
      alt: `${p.title} Icon`,
      objectFit: 'contain',
      borderRadius: 0,
    };
    els.push(
      makeShape(x, 134, cardW, 240, {
        shapeKind: 'rounded',
        fill: '#FFFFFF',
        stroke: '#E2E8F0',
        strokeWidth: 1.5,
        cornerRadius: 16,
        shadow: true,
        zIndex: baseZ + 2,
      }),
      iconImg,
      makeText(x + 12, 248, cardW - 24, 34, p.title, {
        fontFamily: theme.headingFont,
        fontSize: 18,
        fontWeight: '700',
        color: '#0F172A',
        align: 'center',
        zIndex: baseZ + 3,
      }),
      makeText(x + 12, 286, cardW - 24, 54, p.desc, {
        fontFamily: theme.bodyFont,
        fontSize: 13,
        fontWeight: '400',
        color: '#475569',
        align: 'center',
        zIndex: baseZ + 3,
      })
    );
  });
  return els;
}

export function buildPixtonCharacterElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const charSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 220">
    <rect width="160" height="220" rx="20" fill="#FDF2F8"/>
    <circle cx="80" cy="64" r="34" fill="#FDBA74"/>
    <path d="M46 58 C46 28 114 28 114 58 C105 42 55 42 46 58 Z" fill="#1E293B"/>
    <circle cx="68" cy="64" r="4" fill="#0F172A"/>
    <circle cx="92" cy="64" r="4" fill="#0F172A"/>
    <path d="M68 80 Q80 90 92 80" fill="none" stroke="#9A3412" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M36 196 C36 132 124 132 124 196 Z" fill="#2563EB"/>
    <path d="M66 124 H94 L80 156 Z" fill="#FFFFFF"/>
  </svg>`;
  const charImg: ImageElement = {
    id: nextId('img'),
    type: 'image',
    x: 84,
    y: 168,
    width: 170,
    height: 234,
    rotation: 0,
    opacity: 1,
    zIndex: baseZ + 2,
    src: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(charSvg)}`,
    alt: 'Pixton Presenter Character',
    objectFit: 'contain',
    borderRadius: 18,
  };
  return [
    charImg,
    makeShape(286, 150, dims.width - 360, 150, {
      shapeKind: 'callout',
      fill: '#FFFFFF',
      stroke: '#EC4899',
      strokeWidth: 2.5,
      cornerRadius: 18,
      shadow: true,
      zIndex: baseZ + 2,
    }),
    makeText(
      314,
      174,
      dims.width - 416,
      86,
      '“Welcome everyone! Notice how clear visual storytelling improves audience retention by 3x.”',
      {
        fontFamily: theme.headingFont,
        fontSize: 20,
        fontWeight: '600',
        color: '#0F172A',
        lineHeight: 1.35,
        zIndex: baseZ + 3,
      }
    ),
  ];
}

export function buildBreaktimeTimerElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const x = Math.round(dims.width / 2 - 140);
  const y = Math.round(dims.height / 2 - 140);
  return [
    makeShape(x, y, 280, 280, {
      shapeKind: 'ellipse',
      fill: '#FFFFFF',
      stroke: '#DC2626',
      strokeWidth: 10,
      shadow: true,
      zIndex: baseZ + 1,
    }),
    makeText(x + 20, y + 66, 240, 26, 'BREAKTIME TIMER', {
      fontFamily: theme.bodyFont,
      fontSize: 12,
      fontWeight: '700',
      color: '#DC2626',
      align: 'center',
      zIndex: baseZ + 2,
    }),
    makeText(x + 20, y + 100, 240, 82, '10:00', {
      fontFamily: theme.headingFont,
      fontSize: 64,
      fontWeight: '700',
      color: '#0F172A',
      align: 'center',
      zIndex: baseZ + 2,
    }),
    makeText(x + 20, y + 190, 240, 32, 'Workshop Pause · Stretch & Coffee', {
      fontFamily: theme.bodyFont,
      fontSize: 13,
      fontWeight: '500',
      color: '#64748B',
      align: 'center',
      zIndex: baseZ + 2,
    }),
  ];
}

export function buildPhetStemElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const chart: ChartElement = {
    id: nextId('chart'),
    type: 'chart',
    chartType: 'line',
    x: 64,
    y: 122,
    width: dims.width - 128,
    height: 270,
    rotation: 0,
    opacity: 1,
    zIndex: baseZ + 2,
    title: 'PhET Wave Lab · Harmonic Oscillation y(x) = A sin(kx)',
    labels: ['0', 'π/4', 'π/2', '3π/4', 'π', '5π/4', '3π/2', '7π/4', '2π'],
    series: [
      { name: 'Amplitude A=1.0', color: '#0284C7', values: [0, 0.71, 1, 0.71, 0, -0.71, -1, -0.71, 0] },
      { name: 'Damped Mode', color: '#EA580C', values: [0, 0.6, 0.8, 0.52, 0, -0.45, -0.58, -0.35, 0] },
    ],
    showLegend: true,
    showGrid: true,
    backgroundColor: '#FFFFFF',
    textColor: '#0F172A',
  };
  const eq: EquationElement = {
    id: nextId('eq'),
    type: 'equation',
    x: 64,
    y: 410,
    width: dims.width - 128,
    height: 64,
    rotation: 0,
    opacity: 1,
    zIndex: baseZ + 2,
    latex: 'y(x,t) = A \\sin(kx - \\omega t + \\phi)',
    fontSize: 24,
    color: theme.primaryText,
    backgroundColor: '#F0F9FF',
  };
  return [
    makeText(64, 52, dims.width - 128, 44, 'PhET Interactive STEM · Wave Mechanics', {
      fontFamily: theme.headingFont,
      fontSize: 25,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: baseZ + 1,
    }),
    chart,
    eq,
  ];
}

export function buildEmojiReactionsElements(
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number
): SlideElement[] {
  const reactions = [
    { emoji: '🚀', label: 'Launch Ready', bg: '#EFF6FF', color: '#1D4ED8' },
    { emoji: '💡', label: 'Key Insight', bg: '#FEFCE8', color: '#A16207' },
    { emoji: '✅', label: 'Approved', bg: '#ECFDF5', color: '#047857' },
    { emoji: '🔥', label: 'High Impact', bg: '#FFF7ED', color: '#C2410C' },
  ];
  const gap = 16;
  const startX = 92;
  const cardW = Math.round((dims.width - startX * 2 - gap * 3) / 4);
  const y = 390;
  const els: SlideElement[] = [];

  reactions.forEach((r, i) => {
    const x = startX + i * (cardW + gap);
    els.push(
      makeShape(x, y, cardW, 74, {
        shapeKind: 'pill',
        fill: r.bg,
        stroke: r.color,
        strokeWidth: 1.5,
        zIndex: baseZ + 2,
      }),
      makeText(x + 8, y + 14, cardW - 16, 46, `${r.emoji}  ${r.label}`, {
        fontFamily: theme.bodyFont,
        fontSize: 15,
        fontWeight: '700',
        color: r.color,
        align: 'center',
        zIndex: baseZ + 3,
      })
    );
  });
  return els;
}

// ---------------------------------------------------------------------------
// Slide & Deck Generators (Multi-Slide Pack Builders + Topic-to-Deck Studio)
// ---------------------------------------------------------------------------

function makeDeckSlide(
  title: string,
  layout: Slide['layout'],
  theme: ThemeSpec,
  elements: SlideElement[],
  opts: Partial<Slide> = {}
): Slide {
  return {
    id: nextId('slide'),
    title,
    layout,
    backgroundColor: opts.backgroundColor ?? theme.background,
    backgroundGradient: opts.backgroundGradient,
    transition: opts.transition ?? { kind: 'morph', durationMs: 600, advanceOnClick: true },
    notes: opts.notes ?? '',
    elements,
    ...opts,
  };
}

export function buildGammaDeckSlides(
  theme: ThemeSpec,
  dims: SlideDimensions,
  topic = 'Next-Gen Product Strategy 2026'
): Slide[] {
  const w = dims.width;
  const h = dims.height;
  const accent = theme.accent || '#6366F1';
  const coverPhoto = CANVA_STOCK_PHOTOS[0]?.src ?? '';

  const slide1 = makeDeckSlide(
    `${topic} · Cover`,
    'title',
    theme,
    [
      makeShape(56, 62, 168, 30, {
        shapeKind: 'pill',
        fill: accent,
        label: 'EXECUTIVE BRIEF',
        labelColor: '#FFFFFF',
        labelSize: 11,
        zIndex: 2,
      }),
      makeText(56, 114, Math.round(w * 0.54), 140, topic, {
        fontFamily: theme.headingFont,
        fontSize: 40,
        fontWeight: '700',
        color: '#FFFFFF',
        lineHeight: 1.15,
        zIndex: 3,
      }),
      makeText(56, 272, Math.round(w * 0.5), 72, 'Generated with Gamma Narrative Deck Builder · Focused strategic narrative & measurable KPIs.', {
        fontFamily: theme.bodyFont,
        fontSize: 16,
        fontWeight: '400',
        color: '#CBD5E1',
        lineHeight: 1.45,
        zIndex: 3,
      }),
      ...(coverPhoto
        ? [
            {
              id: nextId('img'),
              type: 'image' as const,
              x: Math.round(w * 0.61),
              y: 56,
              width: Math.round(w * 0.33),
              height: h - 112,
              rotation: 0,
              opacity: 1,
              zIndex: 2,
              src: coverPhoto,
              alt: topic,
              objectFit: 'cover' as const,
              borderRadius: 20,
              frameShape: 'rounded' as const,
            },
          ]
        : []),
    ],
    {
      backgroundColor: '#0F172A',
      backgroundGradient: 'linear-gradient(135deg, #0F172A 0%, #1E1B4B 100%)',
      notes: `Introduce "${topic}" and set expectations for the 5-part briefing.`,
    }
  );

  const pillars = [
    { num: '01', title: 'Market Momentum', desc: 'Customer adoption trends and macro demand shifts.' },
    { num: '02', title: 'Core Differentiators', desc: 'Speed, quality, and frictionless execution.' },
    { num: '03', title: '90-Day Roadmap', desc: 'High-leverage milestones and ownership.' },
  ];
  const cardW = Math.round((w - 112 - 36) / 3);
  const slide2 = makeDeckSlide('Strategic Agenda', 'three_columns', theme, [
    makeText(56, 48, w - 112, 46, 'Three Strategic Pillars Guiding Execution', {
      fontFamily: theme.headingFont,
      fontSize: 28,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: 2,
    }),
    ...pillars.flatMap((p, idx) => {
      const x = 56 + idx * (cardW + 18);
      return [
        makeShape(x, 128, cardW, 300, {
          shapeKind: 'rounded',
          fill: theme.surface,
          stroke: '#CBD5E1',
          strokeWidth: 1.5,
          cornerRadius: 18,
          zIndex: 2,
        }),
        makeShape(x + 22, 154, 48, 30, {
          shapeKind: 'pill',
          fill: accent,
          label: p.num,
          labelColor: '#FFFFFF',
          labelSize: 12,
          zIndex: 3,
        }),
        makeText(x + 22, 204, cardW - 44, 44, p.title, {
          fontFamily: theme.headingFont,
          fontSize: 20,
          fontWeight: '700',
          color: theme.primaryText,
          zIndex: 3,
        }),
        makeText(x + 22, 258, cardW - 44, 130, p.desc, {
          fontFamily: theme.bodyFont,
          fontSize: 15,
          fontWeight: '400',
          color: theme.secondaryText,
          lineHeight: 1.5,
          zIndex: 3,
        }),
      ];
    }),
  ]);

  const growthChart: ChartElement = {
    id: nextId('chart'),
    type: 'chart',
    chartType: 'line',
    x: 56,
    y: 118,
    width: w - 112,
    height: 340,
    rotation: 0,
    opacity: 1,
    zIndex: 2,
    title: 'Quarterly Adoption & Impact Index',
    labels: ['Q1', 'Q2', 'Q3', 'Q4', 'Q1 Next'],
    series: [
      { name: 'Active Teams (k)', color: accent, values: [18, 34, 58, 89, 132] },
      { name: 'Target Baseline', color: '#94A3B8', values: [15, 28, 44, 65, 92] },
    ],
    showLegend: true,
    showGrid: true,
    backgroundColor: '#FFFFFF',
    textColor: '#0F172A',
  };
  const slide3 = makeDeckSlide('Growth Trajectory', 'title_content', theme, [
    makeText(56, 48, w - 112, 46, 'Accelerated Adoption Across Core Segments', {
      fontFamily: theme.headingFont,
      fontSize: 27,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: 2,
    }),
    growthChart,
  ]);

  const kpis = [
    { val: '+148%', lbl: 'YoY Growth', sub: 'Exceeded forecast by 24 pts' },
    { val: '96.4%', lbl: 'Net Retention', sub: 'Enterprise expansion driven' },
    { val: '3.4x', lbl: 'Delivery Speed', sub: 'Cycle time cut from weeks to days' },
  ];
  const slide4 = makeDeckSlide('Bento KPIs', 'big_stat', theme, [
    makeText(56, 48, w - 112, 46, 'Key Performance Snapshot', {
      fontFamily: theme.headingFont,
      fontSize: 28,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: 2,
    }),
    ...kpis.flatMap((k, idx) => {
      const x = 56 + idx * (cardW + 18);
      return [
        makeShape(x, 140, cardW, 250, {
          shapeKind: 'rounded',
          fill: idx === 0 ? accent : theme.surface,
          stroke: idx === 0 ? accent : '#CBD5E1',
          strokeWidth: 1.5,
          cornerRadius: 20,
          zIndex: 2,
        }),
        makeText(x + 20, 178, cardW - 40, 68, k.val, {
          fontFamily: theme.headingFont,
          fontSize: 44,
          fontWeight: '700',
          color: idx === 0 ? '#FFFFFF' : accent,
          align: 'center',
          zIndex: 3,
        }),
        makeText(x + 20, 260, cardW - 40, 34, k.lbl, {
          fontFamily: theme.headingFont,
          fontSize: 18,
          fontWeight: '700',
          color: idx === 0 ? '#FFFFFF' : theme.primaryText,
          align: 'center',
          zIndex: 3,
        }),
        makeText(x + 20, 304, cardW - 40, 56, k.sub, {
          fontFamily: theme.bodyFont,
          fontSize: 13,
          fontWeight: '400',
          color: idx === 0 ? '#E0E7FF' : theme.secondaryText,
          align: 'center',
          zIndex: 3,
        }),
      ];
    }),
  ]);

  const slide5 = makeDeckSlide(
    'Next Steps & Call to Action',
    'title_only',
    theme,
    [
      makeShape(Math.round(w / 2 - 90), 116, 180, 32, {
        shapeKind: 'pill',
        fill: accent,
        label: 'DECISION & ACTION',
        labelColor: '#FFFFFF',
        labelSize: 11,
        zIndex: 2,
      }),
      makeText(80, 170, w - 160, 100, 'Ready to Align & Launch This Quarter', {
        fontFamily: theme.headingFont,
        fontSize: 38,
        fontWeight: '700',
        color: '#FFFFFF',
        align: 'center',
        zIndex: 3,
      }),
      makeText(120, 286, w - 240, 90, '1. Approve resource allocation  ·  2. Kick off pilot sprint Monday  ·  3. Review KPI checkpoint Day 30', {
        fontFamily: theme.bodyFont,
        fontSize: 18,
        fontWeight: '400',
        color: '#CBD5E1',
        align: 'center',
        lineHeight: 1.5,
        zIndex: 3,
      }),
    ],
    {
      backgroundColor: '#0F172A',
      backgroundGradient: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)',
    }
  );

  return [slide1, slide2, slide3, slide4, slide5];
}

export function buildPitchDeckSlides(
  theme: ThemeSpec,
  dims: SlideDimensions,
  startupName = 'AlphaPulse AI'
): Slide[] {
  const w = dims.width;
  const accent = theme.accent || '#0B57D0';

  const s1 = makeDeckSlide(
    `${startupName} · Elevator Pitch`,
    'title',
    theme,
    [
      makeShape(64, 90, 150, 32, {
        shapeKind: 'pill',
        fill: accent,
        label: 'SEED · SERIES A',
        labelColor: '#FFFFFF',
        labelSize: 11,
        zIndex: 2,
      }),
      makeText(64, 146, w - 128, 86, startupName, {
        fontFamily: theme.headingFont,
        fontSize: 52,
        fontWeight: '700',
        color: '#FFFFFF',
        zIndex: 3,
      }),
      makeText(64, 246, w - 200, 96, 'Transforming enterprise presentation workflows into measurable revenue velocity in minutes.', {
        fontFamily: theme.bodyFont,
        fontSize: 22,
        fontWeight: '400',
        color: '#CBD5E1',
        lineHeight: 1.4,
        zIndex: 3,
      }),
      makeText(64, 420, w - 128, 36, 'Investor Pitch Deck  ·  Confidential Briefing', {
        fontFamily: theme.bodyFont,
        fontSize: 14,
        fontWeight: '600',
        color: '#94A3B8',
        zIndex: 3,
      }),
    ],
    {
      backgroundColor: '#090D16',
      backgroundGradient: 'linear-gradient(135deg, #090D16 0%, #172554 100%)',
    }
  );

  const s2 = makeDeckSlide('The Problem', 'two_content', theme, [
    makeText(64, 48, w - 128, 46, 'The Problem: Teams Waste 8+ Hours Formatting Decks', {
      fontFamily: theme.headingFont,
      fontSize: 27,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: 2,
    }),
    makeShape(64, 128, Math.round((w - 152) / 2), 310, {
      shapeKind: 'rounded',
      fill: '#FEF2F2',
      stroke: '#EF4444',
      strokeWidth: 1.5,
      cornerRadius: 18,
      zIndex: 2,
    }),
    makeText(88, 154, Math.round((w - 152) / 2) - 48, 250, 'Pain Points Today\n\n• Fragmented data across sheets & BI tools\n• Inconsistent branding & broken RTL layouts\n• Last-minute slide rework before board meetings', {
      fontFamily: theme.bodyFont,
      fontSize: 17,
      fontWeight: '500',
      color: '#7F1D1D',
      lineHeight: 1.55,
      zIndex: 3,
    }),
    makeShape(64 + Math.round((w - 152) / 2) + 24, 128, Math.round((w - 152) / 2), 310, {
      shapeKind: 'rounded',
      fill: theme.surface,
      stroke: '#CBD5E1',
      strokeWidth: 1.5,
      cornerRadius: 18,
      zIndex: 2,
    }),
    makeText(88 + Math.round((w - 152) / 2) + 24, 175, Math.round((w - 152) / 2) - 48, 90, '$14.2B', {
      fontFamily: theme.headingFont,
      fontSize: 48,
      fontWeight: '700',
      color: accent,
      align: 'center',
      zIndex: 3,
    }),
    makeText(88 + Math.round((w - 152) / 2) + 24, 275, Math.round((w - 152) / 2) - 48, 90, 'Annual productivity lost globally to manual slide creation & visual formatting.', {
      fontFamily: theme.bodyFont,
      fontSize: 16,
      fontWeight: '400',
      color: theme.secondaryText,
      align: 'center',
      lineHeight: 1.45,
      zIndex: 3,
    }),
  ]);

  const s3 = makeDeckSlide('Our Solution', 'title_content', theme, [
    makeText(64, 48, w - 128, 46, `Our Solution: ${startupName} Instant Studio`, {
      fontFamily: theme.headingFont,
      fontSize: 27,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: 2,
    }),
    ...buildLucidchartFlowElements(theme, dims, 2),
  ]);

  const tractionChart: ChartElement = {
    id: nextId('chart'),
    type: 'chart',
    chartType: 'bar',
    x: 64,
    y: 120,
    width: w - 128,
    height: 330,
    rotation: 0,
    opacity: 1,
    zIndex: 2,
    title: 'Monthly Recurring Revenue ($K ARR Run-Rate)',
    labels: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'],
    series: [{ name: 'MRR ($K)', color: accent, values: [28, 46, 74, 118, 175, 248] }],
    showLegend: false,
    showGrid: true,
    backgroundColor: '#FFFFFF',
    textColor: '#0F172A',
  };
  const s4 = makeDeckSlide('Traction & Revenue Growth', 'title_content', theme, [
    makeText(64, 48, w - 128, 46, 'Traction: 8.8x Revenue Expansion in 11 Months', {
      fontFamily: theme.headingFont,
      fontSize: 27,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: 2,
    }),
    tractionChart,
  ]);

  const modelTable: TableElement = {
    id: nextId('tbl'),
    type: 'table',
    x: 64,
    y: 132,
    width: w - 128,
    height: 290,
    rotation: 0,
    opacity: 1,
    zIndex: 2,
    rows: [
      ['Tier', 'Target Buyer', 'Pricing', 'Gross Margin', 'LTV : CAC'],
      ['Pro Creator', 'Founders & Educators', '$19 / seat / mo', '89%', '5.2x'],
      ['Team Studio', 'Consulting & Marketing', '$49 / seat / mo', '91%', '6.8x'],
      ['Enterprise', 'Global Orgs & Banks', 'Custom Annual', '93%', '9.4x'],
    ],
    headerRow: true,
    bandedRows: true,
    bandedBg: '#F8FAFC',
    headerBg: accent,
    headerColor: '#FFFFFF',
    cellBg: '#FFFFFF',
    cellColor: '#0F172A',
    borderColor: '#CBD5E1',
    fontSize: 15,
  };
  const s5 = makeDeckSlide('Business Model & Unit Economics', 'comparison', theme, [
    makeText(64, 48, w - 128, 46, 'SaaS Unit Economics & Pricing Tiers', {
      fontFamily: theme.headingFont,
      fontSize: 27,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: 2,
    }),
    modelTable,
  ]);

  const s6 = makeDeckSlide('The Ask & Roadmap', 'timeline_steps', theme, [
    makeText(64, 42, w - 128, 44, 'The Ask: Raising $4.5M Seed to Scale Enterprise Rollout', {
      fontFamily: theme.headingFont,
      fontSize: 25,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: 2,
    }),
    ...buildOfficeTimelineElements(theme, dims, 2).slice(1),
  ]);

  return [s1, s2, s3, s4, s5, s6];
}

export function buildAcademicThesisSlides(
  theme: ThemeSpec,
  dims: SlideDimensions,
  topic = 'Statistical Modeling of Dynamic Forecasting Systems'
): Slide[] {
  const w = dims.width;
  const accent = '#0369A1';

  const s1 = makeDeckSlide(
    'Thesis Title & Committee Cover',
    'title',
    theme,
    [
      makeShape(64, 82, 190, 32, {
        shapeKind: 'pill',
        fill: accent,
        label: 'RESEARCH DEFENSE',
        labelColor: '#FFFFFF',
        labelSize: 11,
        zIndex: 2,
      }),
      makeText(64, 138, w - 128, 128, topic, {
        fontFamily: theme.headingFont,
        fontSize: 38,
        fontWeight: '700',
        color: '#FFFFFF',
        lineHeight: 1.2,
        zIndex: 3,
      }),
      makeText(64, 300, w - 128, 90, 'Candidate: Slimani Salim  ·  Department of Applied Statistics & Data Science\nAcademic Committee Review · 2026', {
        fontFamily: theme.bodyFont,
        fontSize: 17,
        fontWeight: '400',
        color: '#BAE6FD',
        lineHeight: 1.5,
        zIndex: 3,
      }),
    ],
    {
      backgroundColor: '#0C4A6E',
      backgroundGradient: 'linear-gradient(135deg, #082F49 0%, #0369A1 100%)',
    }
  );

  const s2 = makeDeckSlide('Research Questions & Motivation', 'two_content', theme, [
    makeText(64, 48, w - 128, 46, 'Research Questions & Literature Gap', {
      fontFamily: theme.headingFont,
      fontSize: 27,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: 2,
    }),
    makeShape(64, 124, w - 128, 320, {
      shapeKind: 'rounded',
      fill: theme.surface,
      stroke: accent,
      strokeWidth: 1.5,
      cornerRadius: 16,
      zIndex: 2,
    }),
    makeText(92, 148, w - 184, 270, '• RQ1: How do regularized estimators stabilize multi-collinear panel series?\n• RQ2: Does adaptive cross-validation reduce out-of-sample RMSE under regime shifts?\n• RQ3: How can interpretable confidence intervals remain calibrated in non-stationary regimes?', {
      fontFamily: theme.bodyFont,
      fontSize: 19,
      fontWeight: '500',
      color: theme.primaryText,
      lineHeight: 1.65,
      zIndex: 3,
    }),
  ]);

  const s3 = makeDeckSlide('Methodology & Mathematical Model', 'title_content', theme, [
    makeText(64, 48, w - 128, 46, 'Theoretical Specification & Estimator', {
      fontFamily: theme.headingFont,
      fontSize: 27,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: 2,
    }),
    ...buildStatFormulaCardElements(theme, dims, 2),
  ]);

  const resChart: ChartElement = {
    id: nextId('chart'),
    type: 'chart',
    chartType: 'bar',
    x: 64,
    y: 120,
    width: w - 128,
    height: 325,
    rotation: 0,
    opacity: 1,
    zIndex: 2,
    title: 'Model Benchmark: Out-of-Sample Accuracy (% R²)',
    labels: ['Baseline OLS', 'Ridge L2', 'Time-Varying AR', 'Proposed Estimator'],
    series: [{ name: 'Validation R² (%)', color: accent, values: [72, 81, 86, 94] }],
    showLegend: false,
    showGrid: true,
    backgroundColor: '#FFFFFF',
    textColor: '#0F172A',
  };
  const s4 = makeDeckSlide('Empirical Results', 'title_content', theme, [
    makeText(64, 48, w - 128, 46, 'Empirical Results: +13 pts Gain Over Baseline', {
      fontFamily: theme.headingFont,
      fontSize: 27,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: 2,
    }),
    resChart,
  ]);

  const s5 = makeDeckSlide('Conclusions & Future Work', 'three_columns', theme, [
    makeText(64, 48, w - 128, 46, 'Key Contributions & Future Research', {
      fontFamily: theme.headingFont,
      fontSize: 27,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: 2,
    }),
    makeShape(64, 130, w - 128, 300, {
      shapeKind: 'rounded',
      fill: '#F0F9FF',
      stroke: accent,
      strokeWidth: 1.5,
      cornerRadius: 18,
      zIndex: 2,
    }),
    makeText(92, 158, w - 184, 240, '1. Proven asymptotic consistency under mild mixing assumptions.\n2. Validated across 4 longitudinal datasets with lower RMSE.\n3. Future scope: Bayesian hierarchical extension for real-time streaming telemetry.', {
      fontFamily: theme.bodyFont,
      fontSize: 19,
      fontWeight: '500',
      color: '#0C4A6E',
      lineHeight: 1.65,
      zIndex: 3,
    }),
  ]);

  return [s1, s2, s3, s4, s5];
}

export function buildStoryArcSlides(
  theme: ThemeSpec,
  dims: SlideDimensions,
  topic = 'Why Visual Clarity Changes Every Decision'
): Slide[] {
  const w = dims.width;
  const h = dims.height;
  const accent = '#DB2777';
  const photo = CANVA_STOCK_PHOTOS[1]?.src ?? CANVA_STOCK_PHOTOS[0]?.src ?? '';

  const s1 = makeDeckSlide(
    'Act 1 · The Hook',
    'big_stat',
    theme,
    [
      makeShape(64, 70, 140, 30, {
        shapeKind: 'pill',
        fill: accent,
        label: 'ACT 1 · THE HOOK',
        labelColor: '#FFFFFF',
        labelSize: 11,
        zIndex: 2,
      }),
      makeText(64, 136, w - 128, 120, '87%', {
        fontFamily: theme.headingFont,
        fontSize: 82,
        fontWeight: '700',
        color: '#F472B6',
        align: 'center',
        zIndex: 3,
      }),
      makeText(90, 272, w - 180, 120, `${topic}\nAudiences decide whether to trust your idea in the first 30 seconds.`, {
        fontFamily: theme.headingFont,
        fontSize: 24,
        fontWeight: '600',
        color: '#FFFFFF',
        align: 'center',
        lineHeight: 1.4,
        zIndex: 3,
      }),
    ],
    {
      backgroundColor: '#18181B',
      backgroundGradient: 'linear-gradient(135deg, #18181B 0%, #500724 100%)',
    }
  );

  const s2 = makeDeckSlide('Act 2 · The Tension', 'comparison', theme, [
    makeText(64, 48, w - 128, 44, 'Act 2 · The Tension: Information Overload vs. Signal', {
      fontFamily: theme.headingFont,
      fontSize: 26,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: 2,
    }),
    makeShape(64, 124, Math.round((w - 152) / 2), 310, {
      shapeKind: 'rounded',
      fill: '#FFF1F2',
      stroke: accent,
      strokeWidth: 1.5,
      cornerRadius: 18,
      zIndex: 2,
    }),
    makeText(88, 152, Math.round((w - 152) / 2) - 48, 250, 'Before: Wall of Text\n\n• 40+ bullet lines per slide\n• Hidden conclusions buried on slide 18\n• Disengaged stakeholders', {
      fontFamily: theme.bodyFont,
      fontSize: 17,
      fontWeight: '500',
      color: '#881337',
      lineHeight: 1.55,
      zIndex: 3,
    }),
    makeShape(64 + Math.round((w - 152) / 2) + 24, 124, Math.round((w - 152) / 2), 310, {
      shapeKind: 'rounded',
      fill: '#ECFDF5',
      stroke: '#10B981',
      strokeWidth: 1.5,
      cornerRadius: 18,
      zIndex: 2,
    }),
    makeText(88 + Math.round((w - 152) / 2) + 24, 152, Math.round((w - 152) / 2) - 48, 250, 'After: StoryArc Design\n\n• One clear headline per slide\n• Visual contrast & focal hierarchy\n• Fast executive alignment', {
      fontFamily: theme.bodyFont,
      fontSize: 17,
      fontWeight: '500',
      color: '#065F46',
      lineHeight: 1.55,
      zIndex: 3,
    }),
  ]);

  const s3 = makeDeckSlide('Act 3 · The Breakthrough', 'photo_overlay', theme, [
    makeText(64, 52, Math.round(w * 0.5), 44, 'Act 3 · The Breakthrough', {
      fontFamily: theme.headingFont,
      fontSize: 28,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: 2,
    }),
    makeText(64, 120, Math.round(w * 0.48), 260, 'When data meets human narrative, complex insights become effortless to remember and act upon.\n\n• Anchor each scene with one visual\n• Highlight the single shift that matters', {
      fontFamily: theme.bodyFont,
      fontSize: 18,
      fontWeight: '400',
      color: theme.secondaryText,
      lineHeight: 1.55,
      zIndex: 2,
    }),
    ...(photo
      ? [
          {
            id: nextId('img'),
            type: 'image' as const,
            x: Math.round(w * 0.57),
            y: 64,
            width: Math.round(w * 0.36),
            height: h - 128,
            rotation: 0,
            opacity: 1,
            zIndex: 2,
            src: photo,
            alt: 'StoryArc Breakthrough',
            objectFit: 'cover' as const,
            borderRadius: 24,
            frameShape: 'arch' as const,
          },
        ]
      : []),
  ]);

  const s4 = makeDeckSlide(
    'Act 4 · The Resolution',
    'quote_feature',
    theme,
    [
      makeText(90, 140, w - 180, 150, '“Great presentations do not just inform — they move people to decide.”', {
        fontFamily: theme.headingFont,
        fontSize: 34,
        fontWeight: '700',
        italic: true,
        color: '#FFFFFF',
        align: 'center',
        lineHeight: 1.35,
        zIndex: 3,
      }),
      makeText(90, 326, w - 180, 42, 'ACT 4 · THE RESOLUTION  —  YOUR ACTION PLEDGE STARTS TODAY', {
        fontFamily: theme.bodyFont,
        fontSize: 13,
        fontWeight: '700',
        color: '#F9A8D4',
        align: 'center',
        letterSpacing: 1.6,
        zIndex: 3,
      }),
    ],
    {
      backgroundColor: '#1E1B4B',
      backgroundGradient: 'linear-gradient(135deg, #312E81 0%, #831843 100%)',
    }
  );

  return [s1, s2, s3, s4];
}

export function buildBilingualMirrorSlides(
  theme: ThemeSpec,
  dims: SlideDimensions
): Slide[] {
  const w = dims.width;
  const accent = '#059669';

  const s1 = makeDeckSlide(
    'غلاف العرض الاحترافي · Dual Title',
    'title',
    theme,
    [
      makeShape(w - 244, 72, 180, 32, {
        shapeKind: 'pill',
        fill: accent,
        label: 'ARABIC · ENGLISH',
        labelColor: '#FFFFFF',
        labelSize: 11,
        zIndex: 2,
      }),
      makeText(64, 130, w - 128, 92, 'العرض الاستراتيجي للتحول الرقمي', {
        fontFamily: 'Cairo',
        fontSize: 42,
        fontWeight: '700',
        color: '#FFFFFF',
        align: 'right',
        textDirection: 'rtl',
        zIndex: 3,
      }),
      makeText(64, 240, w - 128, 56, 'Digital Transformation Strategy & Execution Briefing', {
        fontFamily: theme.headingFont,
        fontSize: 22,
        fontWeight: '600',
        color: '#A7F3D0',
        align: 'right',
        zIndex: 3,
      }),
      makeText(64, 340, w - 128, 50, 'إعداد وتقديم: فريق الابتكار وتطوير الأعمال  ·  2026', {
        fontFamily: 'Tajawal',
        fontSize: 18,
        fontWeight: '500',
        color: '#CBD5E1',
        align: 'right',
        textDirection: 'rtl',
        zIndex: 3,
      }),
    ],
    {
      backgroundColor: '#064E3B',
      backgroundGradient: 'linear-gradient(135deg, #022C22 0%, #065F46 100%)',
    }
  );

  const s2 = makeDeckSlide('محاور العمل · Bilingual Agenda', 'two_content', theme, [
    makeText(64, 48, w - 128, 48, 'المحاور الرئيسية للعرض  ·  Executive Agenda', {
      fontFamily: 'Cairo',
      fontSize: 26,
      fontWeight: '700',
      color: theme.primaryText,
      align: 'right',
      textDirection: 'rtl',
      zIndex: 2,
    }),
    makeShape(64, 124, Math.round((w - 152) / 2), 310, {
      shapeKind: 'rounded',
      fill: '#ECFDF5',
      stroke: accent,
      strokeWidth: 1.5,
      cornerRadius: 18,
      zIndex: 2,
    }),
    makeText(88, 150, Math.round((w - 152) / 2) - 48, 250, 'Key English Pillars\n\n• 01 Market Expansion Strategy\n• 02 AI & Automation Efficiency\n• 03 Quarterly Delivery Roadmap', {
      fontFamily: theme.bodyFont,
      fontSize: 17,
      fontWeight: '500',
      color: '#064E3B',
      lineHeight: 1.6,
      zIndex: 3,
    }),
    makeShape(64 + Math.round((w - 152) / 2) + 24, 124, Math.round((w - 152) / 2), 310, {
      shapeKind: 'rounded',
      fill: '#F8FAFC',
      stroke: '#CBD5E1',
      strokeWidth: 1.5,
      cornerRadius: 18,
      zIndex: 2,
    }),
    makeText(88 + Math.round((w - 152) / 2) + 24, 150, Math.round((w - 152) / 2) - 48, 250, 'الركائز باللغة العربية\n\n• 01 خطة التوسع في الأسواق\n• 02 أتمتة العمليات بالذكاء الاصطناعي\n• 03 خارطة الطريق والنتائج المستهدفة', {
      fontFamily: 'Cairo',
      fontSize: 17,
      fontWeight: '600',
      color: '#0F172A',
      align: 'right',
      textDirection: 'rtl',
      lineHeight: 1.65,
      zIndex: 3,
    }),
  ]);

  const s3 = makeDeckSlide(
    'الخلاصة والتوصيات · Action Summary',
    'title_only',
    theme,
    [
      makeText(80, 145, w - 160, 88, 'شكراً لحضوركم · جاهزون للأسئلة والنقاش', {
        fontFamily: 'Cairo',
        fontSize: 38,
        fontWeight: '700',
        color: '#FFFFFF',
        align: 'center',
        textDirection: 'rtl',
        zIndex: 3,
      }),
      makeText(100, 260, w - 200, 64, 'Thank You — Bilingual Executive Pack Generated Cleanly', {
        fontFamily: theme.bodyFont,
        fontSize: 18,
        fontWeight: '400',
        color: '#A7F3D0',
        align: 'center',
        zIndex: 3,
      }),
    ],
    {
      backgroundColor: '#0F172A',
      backgroundGradient: 'linear-gradient(135deg, #0F172A 0%, #064E3B 100%)',
    }
  );

  return [s1, s2, s3];
}

export function buildDataStorytellerSlides(
  theme: ThemeSpec,
  dims: SlideDimensions
): Slide[] {
  const w = dims.width;
  const accent = '#0D9488';

  const metrics = [
    { val: '$4.8M', title: 'Quarterly Revenue', note: '+22% QoQ' },
    { val: '41.2%', title: 'Operating Margin', note: '+310 bps' },
    { val: '18,400', title: 'Active Accounts', note: '+1,950 net new' },
    { val: '99.94%', title: 'Platform SLA', note: 'Zero Sev-1' },
  ];
  const cardW = Math.round((w - 128 - 48) / 4);
  const s1 = makeDeckSlide('Executive KPI Scorecard', 'big_stat', theme, [
    makeText(64, 48, w - 128, 46, 'North-Star KPI Scorecard', {
      fontFamily: theme.headingFont,
      fontSize: 28,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: 2,
    }),
    ...metrics.flatMap((m, i) => {
      const x = 64 + i * (cardW + 16);
      return [
        makeShape(x, 145, cardW, 235, {
          shapeKind: 'rounded',
          fill: '#FFFFFF',
          stroke: i === 0 ? accent : '#CBD5E1',
          strokeWidth: i === 0 ? 2.5 : 1.5,
          cornerRadius: 18,
          shadow: true,
          zIndex: 2,
        }),
        makeText(x + 14, 178, cardW - 28, 56, m.val, {
          fontFamily: theme.headingFont,
          fontSize: 32,
          fontWeight: '700',
          color: accent,
          align: 'center',
          zIndex: 3,
        }),
        makeText(x + 14, 248, cardW - 28, 34, m.title, {
          fontFamily: theme.headingFont,
          fontSize: 15,
          fontWeight: '700',
          color: '#0F172A',
          align: 'center',
          zIndex: 3,
        }),
        makeText(x + 14, 292, cardW - 28, 28, m.note, {
          fontFamily: theme.bodyFont,
          fontSize: 13,
          fontWeight: '600',
          color: '#059669',
          align: 'center',
          zIndex: 3,
        }),
      ];
    }),
  ]);

  const trendChart: ChartElement = {
    id: nextId('chart'),
    type: 'chart',
    chartType: 'line',
    x: 64,
    y: 120,
    width: w - 128,
    height: 330,
    rotation: 0,
    opacity: 1,
    zIndex: 2,
    title: 'Actual vs. Forecast Revenue ($M)',
    labels: ['Q1', 'Q2', 'Q3', 'Q4', 'Q1E', 'Q2E'],
    series: [
      { name: 'Actual ($M)', color: accent, values: [3.1, 3.6, 4.2, 4.8, 5.4, 6.1] },
      { name: 'Budget Plan ($M)', color: '#94A3B8', values: [3.0, 3.4, 3.8, 4.3, 4.8, 5.3] },
    ],
    showLegend: true,
    showGrid: true,
    backgroundColor: '#FFFFFF',
    textColor: '#0F172A',
  };
  const s2 = makeDeckSlide('Trend & Forecast', 'title_content', theme, [
    makeText(64, 48, w - 128, 46, 'Revenue Continues Outperforming Annual Plan', {
      fontFamily: theme.headingFont,
      fontSize: 27,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: 2,
    }),
    trendChart,
  ]);

  const varTable: TableElement = {
    id: nextId('tbl'),
    type: 'table',
    x: 64,
    y: 128,
    width: w - 128,
    height: 295,
    rotation: 0,
    opacity: 1,
    zIndex: 2,
    rows: [
      ['Segment', 'Actual', 'Plan', 'Variance', 'Driver'],
      ['Enterprise Cloud', '$2.4M', '$2.1M', '+14.3%', 'Multi-year renewals'],
      ['Mid-Market Pro', '$1.6M', '$1.5M', '+6.7%', 'Seat expansion'],
      ['Education & Gov', '$0.8M', '$0.7M', '+14.2%', 'Campus rollouts'],
    ],
    headerRow: true,
    bandedRows: true,
    bandedBg: '#F0FDFA',
    headerBg: accent,
    headerColor: '#FFFFFF',
    cellBg: '#FFFFFF',
    cellColor: '#0F172A',
    borderColor: '#99F6E4',
    fontSize: 15,
  };
  const s3 = makeDeckSlide('Segment Variance Matrix', 'comparison', theme, [
    makeText(64, 48, w - 128, 46, 'Segment Performance & Variance Breakdown', {
      fontFamily: theme.headingFont,
      fontSize: 27,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: 2,
    }),
    varTable,
  ]);

  const s4 = makeDeckSlide('Strategic Decisions', 'title_content', theme, [
    makeText(64, 48, w - 128, 46, 'Recommended Board Actions', {
      fontFamily: theme.headingFont,
      fontSize: 27,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: 2,
    }),
    makeShape(64, 128, w - 128, 300, {
      shapeKind: 'rounded',
      fill: '#F0FDFA',
      stroke: accent,
      strokeWidth: 1.5,
      cornerRadius: 18,
      zIndex: 2,
    }),
    makeText(92, 158, w - 184, 240, '1. Double down on Enterprise Cloud onboarding (+14.3% variance).\n2. Launch automated renewal incentives for Mid-Market Pro before Q2 close.\n3. Maintain 40%+ operating margin discipline while scaling R&D.', {
      fontFamily: theme.bodyFont,
      fontSize: 19,
      fontWeight: '500',
      color: '#134E4A',
      lineHeight: 1.65,
      zIndex: 3,
    }),
  ]);

  return [s1, s2, s3, s4];
}

export function buildWorkshopGamifierSlides(
  theme: ThemeSpec,
  dims: SlideDimensions
): Slide[] {
  const w = dims.width;

  const s1 = makeDeckSlide('Warm-Up Emoji Check-In', 'title_content', theme, [
    makeText(64, 48, w - 128, 46, 'Workshop Warm-Up: How Is Your Energy Today?', {
      fontFamily: theme.headingFont,
      fontSize: 27,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: 2,
    }),
    makeText(64, 118, w - 128, 72, 'Pick a reaction card below or drop your choice in the live session chat to kick off today’s sprint.', {
      fontFamily: theme.bodyFont,
      fontSize: 18,
      fontWeight: '400',
      color: theme.secondaryText,
      zIndex: 2,
    }),
    ...buildEmojiReactionsElements(theme, dims, 3),
  ]);

  const s2 = makeDeckSlide('10-Minute Group Sprint', 'title_content', theme, [
    makeText(64, 42, w - 128, 46, 'Group Sprint Challenge: Design 1 Bold Idea in 10 Minutes', {
      fontFamily: theme.headingFont,
      fontSize: 25,
      fontWeight: '700',
      color: theme.primaryText,
      zIndex: 2,
    }),
    ...buildBreaktimeTimerElements(theme, dims, 2),
  ]);

  const s3 = makeDeckSlide('Group Debrief & Live Vote', 'title_content', theme, [
    ...buildLivePollElements('Which team prototype solved the biggest user pain point?', theme, dims, 2),
  ]);

  return [s1, s2, s3];
}

export type CustomDeckBlueprint =
  | 'executive'
  | 'startup'
  | 'academic'
  | 'storytelling'
  | 'workshop';

export interface CustomDeckGeneratorOptions {
  topic: string;
  subtitle?: string;
  outlinePoints?: string[];
  slideCount: number;
  language: 'en' | 'ar';
  blueprint: CustomDeckBlueprint;
}

export function buildCustomTopicDeckSlides(
  opts: CustomDeckGeneratorOptions,
  theme: ThemeSpec,
  dims: SlideDimensions
): Slide[] {
  const isAr = opts.language === 'ar';
  const count = Math.max(3, Math.min(8, Math.round(opts.slideCount || 5)));
  const topic = opts.topic.trim() || (isAr ? 'استراتيجية العرض الذكي' : 'Strategic Presentation Overview');
  const subtitle =
    opts.subtitle?.trim() ||
    (isAr
      ? 'عرض تقديمي احترافي تم توليده تلقائياً عبر استوديو توليد الديابو'
      : 'Structured slide deck generated with Alpha Slides Studio');
  const cleanPoints = (opts.outlinePoints || [])
    .map((p) => p.trim())
    .filter(Boolean);

  const defaultPoints = isAr
    ? [
        'الوضع الراهن والتحديات الأساسية',
        'الرؤية والأهداف الاستراتيجية',
        'تحليل البيانات ومؤشرات الأداء',
        'خارطة طريق التنفيذ والمراحل',
        'المخاطر والحلول المقترحة',
        'الخطوات القادمة والتوصيات',
      ]
    : [
        'Current Context & Key Challenges',
        'Strategic Vision & Core Objectives',
        'Data Insights & Performance Metrics',
        'Execution Roadmap & Milestones',
        'Risk Mitigation & Governance',
        'Immediate Next Steps & Ownership',
      ];

  const points = cleanPoints.length > 0 ? cleanPoints : defaultPoints;
  const w = dims.width;
  const accent = theme.accent || '#7C3AED';
  const fontH = isAr ? 'Cairo' : theme.headingFont;
  const fontB = isAr ? 'Tajawal' : theme.bodyFont;
  const align: 'right' | 'left' = isAr ? 'right' : 'left';
  const dir: 'rtl' | 'ltr' = isAr ? 'rtl' : 'ltr';

  const slides: Slide[] = [];

  // Slide 1: Hero Cover
  slides.push(
    makeDeckSlide(
      topic,
      'title',
      theme,
      [
        makeShape(isAr ? w - 234 : 64, 72, 170, 32, {
          shapeKind: 'pill',
          fill: accent,
          label: isAr ? 'عرض احترافي' : opts.blueprint.toUpperCase(),
          labelColor: '#FFFFFF',
          labelSize: 11,
          zIndex: 2,
        }),
        makeText(64, 132, w - 128, 120, topic, {
          fontFamily: fontH,
          fontSize: 42,
          fontWeight: '700',
          color: '#FFFFFF',
          align,
          textDirection: dir,
          lineHeight: 1.2,
          zIndex: 3,
        }),
        makeText(64, 272, w - 128, 86, subtitle, {
          fontFamily: fontB,
          fontSize: 19,
          fontWeight: '400',
          color: '#CBD5E1',
          align,
          textDirection: dir,
          lineHeight: 1.45,
          zIndex: 3,
        }),
      ],
      {
        backgroundColor: '#0F172A',
        backgroundGradient: 'linear-gradient(135deg, #0F172A 0%, #312E81 100%)',
      }
    )
  );

  // Slide 2: Agenda Overview
  if (count >= 3) {
    const agendaLines = points
      .slice(0, 5)
      .map((pt, i) => `${i + 1}. ${pt}`)
      .join('\n');
    slides.push(
      makeDeckSlide(isAr ? 'جدول الأعمال والمحاور' : 'Deck Agenda & Focus Areas', 'title_content', theme, [
        makeText(64, 48, w - 128, 46, isAr ? 'جدول الأعمال والمحاور الرئيسية' : 'Agenda & Key Discussion Points', {
          fontFamily: fontH,
          fontSize: 28,
          fontWeight: '700',
          color: theme.primaryText,
          align,
          textDirection: dir,
          zIndex: 2,
        }),
        makeShape(64, 122, w - 128, 320, {
          shapeKind: 'rounded',
          fill: theme.surface,
          stroke: accent,
          strokeWidth: 1.5,
          cornerRadius: 18,
          zIndex: 2,
        }),
        makeText(96, 148, w - 192, 268, agendaLines, {
          fontFamily: fontB,
          fontSize: 19,
          fontWeight: '600',
          color: theme.primaryText,
          align,
          textDirection: dir,
          lineHeight: 1.7,
          zIndex: 3,
        }),
      ])
    );
  }

  // Middle content slides up to count - 1
  const middleSlots = Math.max(0, count - 3);
  for (let i = 0; i < middleSlots; i++) {
    const pt = points[i % points.length];
    if (i === 1) {
      // Include a rich data chart slide for variety
      const chart: ChartElement = {
        id: nextId('chart'),
        type: 'chart',
        chartType: opts.blueprint === 'startup' ? 'line' : 'bar',
        x: 64,
        y: 122,
        width: w - 128,
        height: 325,
        rotation: 0,
        opacity: 1,
        zIndex: 2,
        title: pt,
        labels: isAr ? ['الربع 1', 'الربع 2', 'الربع 3', 'الربع 4'] : ['Q1', 'Q2', 'Q3', 'Q4'],
        series: [{ name: topic, color: accent, values: [28, 46, 72, 95] }],
        showLegend: false,
        showGrid: true,
        backgroundColor: '#FFFFFF',
        textColor: '#0F172A',
      };
      slides.push(
        makeDeckSlide(pt, 'title_content', theme, [
          makeText(64, 48, w - 128, 46, pt, {
            fontFamily: fontH,
            fontSize: 27,
            fontWeight: '700',
            color: theme.primaryText,
            align,
            textDirection: dir,
            zIndex: 2,
          }),
          chart,
        ])
      );
    } else if (i === 2 && opts.blueprint === 'academic') {
      slides.push(
        makeDeckSlide(pt, 'title_content', theme, [
          makeText(64, 48, w - 128, 46, pt, {
            fontFamily: fontH,
            fontSize: 27,
            fontWeight: '700',
            color: theme.primaryText,
            align,
            textDirection: dir,
            zIndex: 2,
          }),
          ...buildStatFormulaCardElements(theme, dims, 2),
        ])
      );
    } else {
      // Two-column split insights card
      const halfW = Math.round((w - 152) / 2);
      slides.push(
        makeDeckSlide(pt, 'two_content', theme, [
          makeText(64, 48, w - 128, 46, pt, {
            fontFamily: fontH,
            fontSize: 27,
            fontWeight: '700',
            color: theme.primaryText,
            align,
            textDirection: dir,
            zIndex: 2,
          }),
          makeShape(64, 128, halfW, 305, {
            shapeKind: 'rounded',
            fill: theme.surface,
            stroke: '#CBD5E1',
            strokeWidth: 1.5,
            cornerRadius: 18,
            zIndex: 2,
          }),
          makeText(
            88,
            154,
            halfW - 48,
            245,
            isAr
              ? `• تحليل محوري حول: ${pt}\n• تحديد فرص التحسين المباشر\n• ربط المخرجات بأهداف الأداء`
              : `• Core insights driving ${pt}\n• Measurable operational improvements\n• Cross-functional alignment targets`,
            {
              fontFamily: fontB,
              fontSize: 17,
              fontWeight: '500',
              color: theme.primaryText,
              align,
              textDirection: dir,
              lineHeight: 1.65,
              zIndex: 3,
            }
          ),
          makeShape(64 + halfW + 24, 128, halfW, 305, {
            shapeKind: 'rounded',
            fill: accent,
            cornerRadius: 18,
            zIndex: 2,
          }),
          makeText(88 + halfW + 24, 180, halfW - 48, 76, `${(i + 1) * 32}%`, {
            fontFamily: fontH,
            fontSize: 48,
            fontWeight: '700',
            color: '#FFFFFF',
            align: 'center',
            zIndex: 3,
          }),
          makeText(
            88 + halfW + 24,
            268,
            halfW - 48,
            80,
            isAr ? 'مؤشر الأثر المتوقع بعد تطبيق هذه المرحلة' : 'Projected impact lift upon execution',
            {
              fontFamily: fontB,
              fontSize: 15,
              fontWeight: '500',
              color: '#F1F5F9',
              align: 'center',
              textDirection: dir,
              zIndex: 3,
            }
          ),
        ])
      );
    }
  }

  // Final Slide: Closing / Q&A
  slides.push(
    makeDeckSlide(
      isAr ? 'الخلاصة والخطوات القادمة' : 'Summary & Next Steps',
      'title_only',
      theme,
      [
        makeText(80, 145, w - 160, 88, isAr ? 'شكراً لحسن استماعكم' : 'Thank You & Next Steps', {
          fontFamily: fontH,
          fontSize: 42,
          fontWeight: '700',
          color: '#FFFFFF',
          align: 'center',
          textDirection: dir,
          zIndex: 3,
        }),
        makeText(
          110,
          255,
          w - 220,
          80,
          isAr
            ? `ملخص عرض "${topic}" — نفتح المجال الآن للأسئلة والمناقشة.`
            : `${topic} — Ready for Q&A, feedback, and next-step alignment.`,
          {
            fontFamily: fontB,
            fontSize: 18,
            fontWeight: '400',
            color: '#CBD5E1',
            align: 'center',
            textDirection: dir,
            lineHeight: 1.5,
            zIndex: 3,
          }
        ),
      ],
      {
        backgroundColor: '#0F172A',
        backgroundGradient: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)',
      }
    )
  );

  return slides;
}
