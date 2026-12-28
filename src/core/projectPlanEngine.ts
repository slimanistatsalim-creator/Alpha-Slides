import { nextId } from './templates';
import {
  ShapeElement,
  SlideDimensions,
  SlideElement,
  TableElement,
  TextElement,
  ThemeSpec,
} from './types';

export type ProjectPlanViewStyle =
  | 'gantt_bars'
  | 'hybrid_gantt_kpis'
  | 'quarter_roadmap'
  | 'milestone_table';

export type ProjectPlanTimeUnit = 'Weeks' | 'Sprints' | 'Months' | 'Quarters' | 'Days';

export type ProjectPlanStatus =
  | 'Complete'
  | 'On Track'
  | 'In Review'
  | 'At Risk'
  | 'Delayed'
  | 'Scheduled';

export type ProjectPlanDensity = 'compact' | 'comfortable' | 'spacious';

export type ProjectPlanCategory =
  | 'All'
  | 'Software & Agile'
  | 'Product & GTM'
  | 'Executive & Ops'
  | 'Academic & Research'
  | 'Engineering & Construction'
  | 'Arabic RTL';

export interface ProjectPlanTask {
  id: string;
  title: string;
  phase: string;
  owner: string;
  startCol: number; // 1-indexed
  spanCols: number; // >= 1
  progress: number; // 0..100
  status: ProjectPlanStatus;
  isMilestone?: boolean;
  color?: string;
}

export interface ProjectPlanPalette {
  id: string;
  name: string;
  nameAr: string;
  primary: string;
  secondary: string;
  canvasBg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  headerBg: string;
  headerText: string;
  textMain: string;
  textMuted: string;
  isDark?: boolean;
  barPalette: string[];
}

export interface ProjectPlanConfig {
  templateId: string;
  title: string;
  subtitle: string;
  viewStyle: ProjectPlanViewStyle;
  timeUnit: ProjectPlanTimeUnit;
  periodCount: number;
  periodPrefix: string;
  isRtl: boolean;
  paletteId: string;
  customAccent?: string;
  barRadius: number;
  fontSize: number;
  density: ProjectPlanDensity;
  showHeaderBanner: boolean;
  showKpiSummary: boolean;
  showProgressPercent: boolean;
  showOwnerColumn: boolean;
  showStatusBadge: boolean;
  showTodayMarker: boolean;
  todayPosition: number;
  showGridLines: boolean;
  stripedRows: boolean;
  tasks: ProjectPlanTask[];
}

export interface ProjectPlanTemplate {
  id: string;
  name: string;
  nameAr: string;
  category: Exclude<ProjectPlanCategory, 'All'>;
  description: string;
  descriptionAr: string;
  badge: string;
  config: Omit<ProjectPlanConfig, 'templateId'>;
}

export const PROJECT_PLAN_PALETTES: ProjectPlanPalette[] = [
  {
    id: 'theme_auto',
    name: 'Slide Theme Auto',
    nameAr: 'ألوان العرض التلقائية',
    primary: '#0B57D0',
    secondary: '#0F766E',
    canvasBg: '#FFFFFF',
    surface: '#FFFFFF',
    surfaceAlt: '#F8FAFC',
    border: '#E2E8F0',
    headerBg: '#0B57D0',
    headerText: '#FFFFFF',
    textMain: '#0F172A',
    textMuted: '#64748B',
    barPalette: ['#0B57D0', '#0284C7', '#0F766E', '#6366F1', '#D97706', '#059669'],
  },
  {
    id: 'cobalt_exec',
    name: 'Corporate Cobalt',
    nameAr: 'أزرق تنفيذي',
    primary: '#0B57D0',
    secondary: '#1D4ED8',
    canvasBg: '#FFFFFF',
    surface: '#FFFFFF',
    surfaceAlt: '#F1F5F9',
    border: '#CBD5E1',
    headerBg: '#0F172A',
    headerText: '#FFFFFF',
    textMain: '#0F172A',
    textMuted: '#475569',
    barPalette: ['#0B57D0', '#2563EB', '#0284C7', '#4F46E5', '#0D9488', '#334155'],
  },
  {
    id: 'emerald_ops',
    name: 'Emerald Operations',
    nameAr: 'زمردي تشغيلي',
    primary: '#047857',
    secondary: '#0D9488',
    canvasBg: '#FFFFFF',
    surface: '#FFFFFF',
    surfaceAlt: '#ECFDF5',
    border: '#A7F3D0',
    headerBg: '#064E3B',
    headerText: '#FFFFFF',
    textMain: '#064E3B',
    textMuted: '#475569',
    barPalette: ['#047857', '#059669', '#0D9488', '#0284C7', '#15803D', '#0F766E'],
  },
  {
    id: 'indigo_modern',
    name: 'Royal Indigo',
    nameAr: 'نيلي عصري',
    primary: '#4F46E5',
    secondary: '#7C3AED',
    canvasBg: '#FFFFFF',
    surface: '#FFFFFF',
    surfaceAlt: '#EEF2FF',
    border: '#C7D2FE',
    headerBg: '#312E81',
    headerText: '#FFFFFF',
    textMain: '#1E1B4B',
    textMuted: '#64748B',
    barPalette: ['#4F46E5', '#7C3AED', '#2563EB', '#0891B2', '#DB2777', '#6366F1'],
  },
  {
    id: 'slate_noir',
    name: 'Boardroom Dark',
    nameAr: 'داكن تنفيذي',
    primary: '#38BDF8',
    secondary: '#34D399',
    canvasBg: '#0F172A',
    surface: '#0F172A',
    surfaceAlt: '#1E293B',
    border: '#334155',
    headerBg: '#1E293B',
    headerText: '#F8FAFC',
    textMain: '#F8FAFC',
    textMuted: '#94A3B8',
    isDark: true,
    barPalette: ['#38BDF8', '#34D399', '#818CF8', '#FBBF24', '#FB7185', '#2DD4BF'],
  },
  {
    id: 'terracotta_warm',
    name: 'Amber & Slate',
    nameAr: 'كهرماني دافئ',
    primary: '#C2410C',
    secondary: '#D97706',
    canvasBg: '#FFFFFF',
    surface: '#FFFFFF',
    surfaceAlt: '#FFF7ED',
    border: '#FED7AA',
    headerBg: '#7C2D12',
    headerText: '#FFFFFF',
    textMain: '#1C1917',
    textMuted: '#57534E',
    barPalette: ['#C2410C', '#D97706', '#EA580C', '#0F766E', '#B45309', '#9A3412'],
  },
];

export const PROJECT_PLAN_TEMPLATES: ProjectPlanTemplate[] = [
  {
    id: 'saas_launch_gantt',
    name: 'SaaS Product Launch Gantt',
    nameAr: 'مخطط جانت لإطلاق منتج رقمي',
    category: 'Product & GTM',
    description: '8-week visual Gantt roadmap with KPI strip, progress overlays, and go-live milestone.',
    descriptionAr: 'خارطة طريق مرئية لـ 8 أسابيع مع مؤشرات الأداء ونسبة الإنجاز ومعلم الإطلاق.',
    badge: 'Popular',
    config: {
      title: 'Q3 Product Launch & Delivery Roadmap',
      subtitle: 'Cross-functional workstreams, engineering handoffs & GA release window',
      viewStyle: 'hybrid_gantt_kpis',
      timeUnit: 'Weeks',
      periodCount: 8,
      periodPrefix: 'W',
      isRtl: false,
      paletteId: 'cobalt_exec',
      barRadius: 8,
      fontSize: 11,
      density: 'comfortable',
      showHeaderBanner: true,
      showKpiSummary: true,
      showProgressPercent: true,
      showOwnerColumn: true,
      showStatusBadge: true,
      showTodayMarker: true,
      todayPosition: 4.6,
      showGridLines: true,
      stripedRows: true,
      tasks: [
        { id: 't1', title: 'Discovery & PRD Sign-off', phase: 'Phase 1', owner: 'Product', startCol: 1, spanCols: 2, progress: 100, status: 'Complete' },
        { id: 't2', title: 'UX Architecture & Prototype', phase: 'Phase 1', owner: 'Design', startCol: 2, spanCols: 2, progress: 100, status: 'Complete' },
        { id: 't3', title: 'Core API & Data Pipeline', phase: 'Phase 2', owner: 'Platform', startCol: 3, spanCols: 3, progress: 78, status: 'On Track' },
        { id: 't4', title: 'Web Client & Dashboard UI', phase: 'Phase 2', owner: 'Frontend', startCol: 4, spanCols: 3, progress: 62, status: 'On Track' },
        { id: 't5', title: 'Security Audit & Load Testing', phase: 'Phase 3', owner: 'QA / Sec', startCol: 6, spanCols: 2, progress: 30, status: 'At Risk' },
        { id: 't6', title: 'General Availability Launch', phase: 'Phase 3', owner: 'All Teams', startCol: 8, spanCols: 1, progress: 0, status: 'Scheduled', isMilestone: true },
      ],
    },
  },
  {
    id: 'agile_scrum_sprints',
    name: 'Agile Multi-Sprint Delivery',
    nameAr: 'جدول سبرينت أجايل (Scrum)',
    category: 'Software & Agile',
    description: '6-sprint engineering Gantt tracking APIs, microservices, mobile, and QA sign-off.',
    descriptionAr: 'توزيع المهام البرمجية على 6 سبرينتات مع متابعة التقدم والمخاطر.',
    badge: 'Scrum',
    config: {
      title: 'Engineering Release Train — Sprints 1–6',
      subtitle: 'Backend stabilization, client feature parity & automated regression',
      viewStyle: 'gantt_bars',
      timeUnit: 'Sprints',
      periodCount: 6,
      periodPrefix: 'S',
      isRtl: false,
      paletteId: 'indigo_modern',
      barRadius: 10,
      fontSize: 11,
      density: 'comfortable',
      showHeaderBanner: true,
      showKpiSummary: false,
      showProgressPercent: true,
      showOwnerColumn: true,
      showStatusBadge: true,
      showTodayMarker: true,
      todayPosition: 3.4,
      showGridLines: true,
      stripedRows: true,
      tasks: [
        { id: 's1', title: 'Auth & Tenant Isolation', phase: 'Core', owner: 'Security', startCol: 1, spanCols: 2, progress: 100, status: 'Complete' },
        { id: 's2', title: 'Event Bus & Webhook Workers', phase: 'Core', owner: 'Backend', startCol: 1, spanCols: 3, progress: 90, status: 'On Track' },
        { id: 's3', title: 'Interactive Analytics Canvas', phase: 'UI', owner: 'Frontend', startCol: 2, spanCols: 3, progress: 70, status: 'On Track' },
        { id: 's4', title: 'Mobile Sync & Offline Cache', phase: 'Mobile', owner: 'iOS/Android', startCol: 3, spanCols: 2, progress: 45, status: 'In Review' },
        { id: 's5', title: 'E2E Regression & Telemetry', phase: 'Release', owner: 'QA Eng', startCol: 5, spanCols: 2, progress: 15, status: 'Scheduled' },
        { id: 's6', title: 'Production Cutover Freeze', phase: 'Release', owner: 'DevOps', startCol: 6, spanCols: 1, progress: 0, status: 'Scheduled', isMilestone: true },
      ],
    },
  },
  {
    id: 'executive_quarterly_roadmap',
    name: 'Quarterly OKR Swimlane Roadmap',
    nameAr: 'خارطة أهداف ربع سنوية (OKR)',
    category: 'Executive & Ops',
    description: '4-quarter strategic roadmap cards grouped neatly by Quarter (Q1–Q4).',
    descriptionAr: 'توزيع المبادرات الاستراتيجية عبر أرباع السنة الأربعة (Q1-Q4).',
    badge: 'Roadmap',
    config: {
      title: 'Annual Strategic Product & Growth Roadmap',
      subtitle: 'Key initiatives aligned to quarterly OKRs and revenue targets',
      viewStyle: 'quarter_roadmap',
      timeUnit: 'Quarters',
      periodCount: 4,
      periodPrefix: 'Q',
      isRtl: false,
      paletteId: 'cobalt_exec',
      barRadius: 10,
      fontSize: 11,
      density: 'comfortable',
      showHeaderBanner: true,
      showKpiSummary: false,
      showProgressPercent: true,
      showOwnerColumn: true,
      showStatusBadge: true,
      showTodayMarker: false,
      todayPosition: 2.2,
      showGridLines: true,
      stripedRows: true,
      tasks: [
        { id: 'q1a', title: 'Enterprise SSO & Audit Trail', phase: 'Q1 Foundation', owner: 'Security', startCol: 1, spanCols: 1, progress: 100, status: 'Complete' },
        { id: 'q1b', title: 'Self-Serve Billing Portal', phase: 'Q1 Foundation', owner: 'Growth', startCol: 1, spanCols: 1, progress: 100, status: 'Complete' },
        { id: 'q2a', title: 'AI Copilot Workflow Builder', phase: 'Q2 Expansion', owner: 'AI Platform', startCol: 2, spanCols: 1, progress: 80, status: 'On Track' },
        { id: 'q2b', title: 'EMEA Partner Channel Kit', phase: 'Q2 Expansion', owner: 'Partnerships', startCol: 2, spanCols: 1, progress: 65, status: 'In Review' },
        { id: 'q3a', title: 'Real-Time Collaboration Sync', phase: 'Q3 Scale', owner: 'Core Engine', startCol: 3, spanCols: 1, progress: 35, status: 'On Track' },
        { id: 'q3b', title: 'SOC2 Type II Certification', phase: 'Q3 Scale', owner: 'Compliance', startCol: 3, spanCols: 1, progress: 25, status: 'At Risk' },
        { id: 'q4a', title: 'Global Multi-Region Failover', phase: 'Q4 Enterprise', owner: 'Infra', startCol: 4, spanCols: 1, progress: 10, status: 'Scheduled' },
        { id: 'q4b', title: 'Annual Customer Summit', phase: 'Q4 Enterprise', owner: 'Marketing', startCol: 4, spanCols: 1, progress: 0, status: 'Scheduled', isMilestone: true },
      ],
    },
  },
  {
    id: 'gtm_marketing_campaign',
    name: 'GTM & Marketing Campaign Plan',
    nameAr: 'خطة إطلاق تسويقية متكاملة',
    category: 'Product & GTM',
    description: '8-week go-to-market Gantt covering messaging, creative, PR, paid ads, and launch.',
    descriptionAr: 'جدول زمني لحملة تسويقية عبر 8 أسابيع من الهوية حتى الإطلاق.',
    badge: 'GTM',
    config: {
      title: 'Go-To-Market & Demand Campaign Schedule',
      subtitle: 'Coordinated brand, demand generation, press & sales enablement rollout',
      viewStyle: 'hybrid_gantt_kpis',
      timeUnit: 'Weeks',
      periodCount: 8,
      periodPrefix: 'W',
      isRtl: false,
      paletteId: 'terracotta_warm',
      barRadius: 99,
      fontSize: 11,
      density: 'comfortable',
      showHeaderBanner: true,
      showKpiSummary: true,
      showProgressPercent: true,
      showOwnerColumn: true,
      showStatusBadge: true,
      showTodayMarker: true,
      todayPosition: 3.8,
      showGridLines: true,
      stripedRows: true,
      tasks: [
        { id: 'm1', title: 'ICP Messaging & Battlecards', phase: 'Prep', owner: 'PMM', startCol: 1, spanCols: 2, progress: 100, status: 'Complete' },
        { id: 'm2', title: 'Landing Page & Video Teaser', phase: 'Creative', owner: 'Brand Studio', startCol: 2, spanCols: 3, progress: 85, status: 'On Track' },
        { id: 'm3', title: 'Press Briefing & Analyst NDA', phase: 'PR', owner: 'Comms', startCol: 4, spanCols: 2, progress: 50, status: 'In Review' },
        { id: 'm4', title: 'Paid Search & LinkedIn Wave', phase: 'Demand', owner: 'Growth Ads', startCol: 5, spanCols: 3, progress: 20, status: 'On Track' },
        { id: 'm5', title: 'Sales Kickoff & Demo Scripts', phase: 'Enablement', owner: 'RevOps', startCol: 4, spanCols: 2, progress: 60, status: 'At Risk' },
        { id: 'm6', title: 'Live Keynote Webinar Event', phase: 'Launch', owner: 'Events', startCol: 7, spanCols: 2, progress: 10, status: 'Scheduled', isMilestone: true },
      ],
    },
  },
  {
    id: 'milestone_rag_executive',
    name: 'Executive RAG Milestone Table',
    nameAr: 'جدول معالم المشروع وحالة RAG',
    category: 'Executive & Ops',
    description: 'Clean executive milestone table with owners, windows, percentages, and RAG status.',
    descriptionAr: 'جدول تنفيذي منظم يعرض المهام والمسؤولين والفترة ونسبة الإنجاز.',
    badge: 'Table',
    config: {
      title: 'Project Plan & Delivery Milestones',
      subtitle: 'Executive RAG status tracker across active delivery workstreams',
      viewStyle: 'milestone_table',
      timeUnit: 'Weeks',
      periodCount: 8,
      periodPrefix: 'W',
      isRtl: false,
      paletteId: 'theme_auto',
      barRadius: 6,
      fontSize: 13,
      density: 'comfortable',
      showHeaderBanner: true,
      showKpiSummary: true,
      showProgressPercent: true,
      showOwnerColumn: true,
      showStatusBadge: true,
      showTodayMarker: false,
      todayPosition: 4.0,
      showGridLines: true,
      stripedRows: true,
      tasks: [
        { id: 'r1', title: '01 · Discovery & Spec Sign-off', phase: 'Phase 1', owner: 'Product & Arch', startCol: 1, spanCols: 2, progress: 100, status: 'Complete' },
        { id: 'r2', title: '02 · Core Engine & APIs', phase: 'Phase 2', owner: 'Platform Eng', startCol: 3, spanCols: 3, progress: 85, status: 'On Track' },
        { id: 'r3', title: '03 · UI Polish & Add-ins', phase: 'Phase 3', owner: 'Design Systems', startCol: 5, spanCols: 2, progress: 60, status: 'In Review' },
        { id: 'r4', title: '04 · Security & Compliance', phase: 'Phase 3', owner: 'InfoSec', startCol: 6, spanCols: 2, progress: 40, status: 'At Risk' },
        { id: 'r5', title: '05 · Launch & Readiness', phase: 'Phase 4', owner: 'GTM & Ops', startCol: 8, spanCols: 1, progress: 25, status: 'Scheduled', isMilestone: true },
      ],
    },
  },
  {
    id: 'dark_board_delivery',
    name: 'Boardroom Dark Portfolio Gantt',
    nameAr: 'لوحة مشاريع داكنة للعرض التنفيذي',
    category: 'Executive & Ops',
    description: 'High-contrast dark slate boardroom roadmap engineered for keynote & investor decks.',
    descriptionAr: 'تصميم داكن عالي التباين مناسب للعروض التنفيذية والاجتماعات الكبرى.',
    badge: 'Dark',
    config: {
      title: 'H2 Transformation Portfolio — Board Update',
      subtitle: 'Enterprise modernization workstreams, capital milestones & risk gates',
      viewStyle: 'hybrid_gantt_kpis',
      timeUnit: 'Months',
      periodCount: 6,
      periodPrefix: 'M',
      isRtl: false,
      paletteId: 'slate_noir',
      barRadius: 8,
      fontSize: 11,
      density: 'comfortable',
      showHeaderBanner: true,
      showKpiSummary: true,
      showProgressPercent: true,
      showOwnerColumn: true,
      showStatusBadge: true,
      showTodayMarker: true,
      todayPosition: 3.5,
      showGridLines: true,
      stripedRows: true,
      tasks: [
        { id: 'd1', title: 'Cloud Core & Region Migration', phase: 'Infra', owner: 'VP Infra', startCol: 1, spanCols: 3, progress: 95, status: 'Complete' },
        { id: 'd2', title: 'Unified Data Lakehouse', phase: 'Data', owner: 'CDO Office', startCol: 2, spanCols: 3, progress: 72, status: 'On Track' },
        { id: 'd3', title: 'Zero-Trust Identity Rollout', phase: 'Security', owner: 'CISO', startCol: 3, spanCols: 2, progress: 48, status: 'At Risk' },
        { id: 'd4', title: 'Automated Billing Engine', phase: 'Finance', owner: 'FinOps', startCol: 4, spanCols: 2, progress: 30, status: 'On Track' },
        { id: 'd5', title: 'Board Gate Review & Sign-off', phase: 'Governance', owner: 'CEO / CFO', startCol: 6, spanCols: 1, progress: 0, status: 'Scheduled', isMilestone: true },
      ],
    },
  },
  {
    id: 'academic_thesis_plan',
    name: 'Academic Research & Thesis Timeline',
    nameAr: 'جدول زمني للبحث العلمي والرسالة',
    category: 'Academic & Research',
    description: '10-month research plan spanning literature review, IRB, fieldwork, analysis & defense.',
    descriptionAr: 'خطة بحثية على مدى 10 أشهر من مراجعة الأدبيات حتى المناقشة.',
    badge: 'Academic',
    config: {
      title: 'Doctoral Research & Dissertation Timeline',
      subtitle: '10-month empirical study milestones, IRB compliance & manuscript defense',
      viewStyle: 'gantt_bars',
      timeUnit: 'Months',
      periodCount: 10,
      periodPrefix: 'M',
      isRtl: false,
      paletteId: 'emerald_ops',
      barRadius: 6,
      fontSize: 10,
      density: 'compact',
      showHeaderBanner: true,
      showKpiSummary: false,
      showProgressPercent: true,
      showOwnerColumn: true,
      showStatusBadge: true,
      showTodayMarker: true,
      todayPosition: 5.5,
      showGridLines: true,
      stripedRows: true,
      tasks: [
        { id: 'a1', title: 'Systematic Literature Review', phase: 'Ch 1–2', owner: 'Researcher', startCol: 1, spanCols: 3, progress: 100, status: 'Complete' },
        { id: 'a2', title: 'Methodology & IRB Approval', phase: 'Ethics', owner: 'Committee', startCol: 2, spanCols: 2, progress: 100, status: 'Complete' },
        { id: 'a3', title: 'Pilot Study & Instrument Tuning', phase: 'Field', owner: 'Lab Team', startCol: 4, spanCols: 2, progress: 90, status: 'On Track' },
        { id: 'a4', title: 'Primary Data Collection', phase: 'Field', owner: 'Researcher', startCol: 5, spanCols: 3, progress: 55, status: 'On Track' },
        { id: 'a5', title: 'Statistical Modeling & R/Python', phase: 'Analysis', owner: 'Quant Lab', startCol: 7, spanCols: 2, progress: 20, status: 'In Review' },
        { id: 'a6', title: 'Manuscript Writing & Peer Review', phase: 'Publish', owner: 'Advisor', startCol: 8, spanCols: 2, progress: 10, status: 'Scheduled' },
        { id: 'a7', title: 'Final Thesis Defense', phase: 'Defense', owner: 'Jury', startCol: 10, spanCols: 1, progress: 0, status: 'Scheduled', isMilestone: true },
      ],
    },
  },
  {
    id: 'construction_epc_wbs',
    name: 'Engineering & Construction WBS',
    nameAr: 'الجدول الهندسي ومراحل البناء (WBS)',
    category: 'Engineering & Construction',
    description: '8-month civil & MEP construction schedule from excavation through commissioning.',
    descriptionAr: 'مخطط زمني لأعمال التشييد والميكانيكا والكهرباء حتى التسليم النهائي.',
    badge: 'EPC',
    config: {
      title: 'Facility Buildout & Commissioning Schedule',
      subtitle: 'Civil works, structural steel, MEP systems & handover inspection',
      viewStyle: 'gantt_bars',
      timeUnit: 'Months',
      periodCount: 8,
      periodPrefix: 'M',
      isRtl: false,
      paletteId: 'terracotta_warm',
      barRadius: 4,
      fontSize: 11,
      density: 'comfortable',
      showHeaderBanner: true,
      showKpiSummary: false,
      showProgressPercent: true,
      showOwnerColumn: true,
      showStatusBadge: true,
      showTodayMarker: true,
      todayPosition: 4.3,
      showGridLines: true,
      stripedRows: true,
      tasks: [
        { id: 'c1', title: 'Permits, Survey & Site Prep', phase: 'WBS 1', owner: 'Civil Eng', startCol: 1, spanCols: 2, progress: 100, status: 'Complete' },
        { id: 'c2', title: 'Foundation & Concrete Core', phase: 'WBS 2', owner: 'Structural', startCol: 2, spanCols: 3, progress: 88, status: 'On Track' },
        { id: 'c3', title: 'HVAC, Electrical & Piping (MEP)', phase: 'WBS 3', owner: 'MEP Lead', startCol: 4, spanCols: 3, progress: 45, status: 'Delayed' },
        { id: 'c4', title: 'Interior Fit-out & Safety', phase: 'WBS 4', owner: 'Contractors', startCol: 6, spanCols: 2, progress: 15, status: 'Scheduled' },
        { id: 'c5', title: 'Final Commissioning Handover', phase: 'WBS 5', owner: 'Inspectors', startCol: 8, spanCols: 1, progress: 0, status: 'Scheduled', isMilestone: true },
      ],
    },
  },
  {
    id: 'conference_event_prod',
    name: 'Conference & Event Production',
    nameAr: 'خطة إنتاج مؤتمر أو فعالية',
    category: 'Product & GTM',
    description: '8-week event ops schedule covering venue, speakers, sponsors, AV & show day.',
    descriptionAr: 'متابعة تحضيرات الفعاليات من حجز القاعة والضيوف إلى يوم الحدث.',
    badge: 'Event',
    config: {
      title: 'Annual Tech Summit — Production Runbook',
      subtitle: 'Venue logistics, keynote curation, AV staging & attendee experience',
      viewStyle: 'hybrid_gantt_kpis',
      timeUnit: 'Weeks',
      periodCount: 8,
      periodPrefix: 'W',
      isRtl: false,
      paletteId: 'indigo_modern',
      barRadius: 99,
      fontSize: 11,
      density: 'comfortable',
      showHeaderBanner: true,
      showKpiSummary: true,
      showProgressPercent: true,
      showOwnerColumn: true,
      showStatusBadge: true,
      showTodayMarker: true,
      todayPosition: 5.2,
      showGridLines: true,
      stripedRows: true,
      tasks: [
        { id: 'e1', title: 'Venue Lock & Floorplan Approval', phase: 'Ops', owner: 'Events Dir', startCol: 1, spanCols: 2, progress: 100, status: 'Complete' },
        { id: 'e2', title: 'Keynote Speaker Contracts', phase: 'Program', owner: 'Content', startCol: 2, spanCols: 3, progress: 92, status: 'Complete' },
        { id: 'e3', title: 'Sponsor Booths & Registration', phase: 'Partners', owner: 'Sponsorship', startCol: 3, spanCols: 4, progress: 75, status: 'On Track' },
        { id: 'e4', title: 'Stage Lighting, Audio & Livestream', phase: 'AV Tech', owner: 'Production', startCol: 6, spanCols: 2, progress: 40, status: 'In Review' },
        { id: 'e5', title: 'Dry Run & Doors Open', phase: 'Show Day', owner: 'All Crew', startCol: 8, spanCols: 1, progress: 0, status: 'Scheduled', isMilestone: true },
      ],
    },
  },
  {
    id: 'enterprise_erp_migration',
    name: 'Cloud & ERP System Migration',
    nameAr: 'خطة الترحيل السحابي والأنظمة',
    category: 'Software & Agile',
    description: '6-sprint IT transformation Gantt tracking schema audit, cutover & hypercare.',
    descriptionAr: 'تخطيط مراحل ترحيل الأنظمة والبيانات السحابية مع خطة الاختبار.',
    badge: 'IT Ops',
    config: {
      title: 'Enterprise ERP & Cloud Cutover Plan',
      subtitle: 'Schema mapping, dual-write validation, user UAT & zero-downtime cutover',
      viewStyle: 'gantt_bars',
      timeUnit: 'Sprints',
      periodCount: 6,
      periodPrefix: 'S',
      isRtl: false,
      paletteId: 'emerald_ops',
      barRadius: 6,
      fontSize: 11,
      density: 'comfortable',
      showHeaderBanner: true,
      showKpiSummary: false,
      showProgressPercent: true,
      showOwnerColumn: true,
      showStatusBadge: true,
      showTodayMarker: true,
      todayPosition: 3.7,
      showGridLines: true,
      stripedRows: true,
      tasks: [
        { id: 'er1', title: 'Legacy Schema Audit & Mapping', phase: 'Phase 1', owner: 'Data Arch', startCol: 1, spanCols: 2, progress: 100, status: 'Complete' },
        { id: 'er2', title: 'ETL Pipelines & Staging Sync', phase: 'Phase 2', owner: 'Data Eng', startCol: 2, spanCols: 2, progress: 85, status: 'On Track' },
        { id: 'er3', title: 'Finance & Ops UAT Sign-off', phase: 'Phase 3', owner: 'Finance', startCol: 3, spanCols: 2, progress: 50, status: 'At Risk' },
        { id: 'er4', title: 'Staff Training & Runbooks', phase: 'Enable', owner: 'Ops Lead', startCol: 4, spanCols: 2, progress: 25, status: 'Scheduled' },
        { id: 'er5', title: 'Production Cutover & Hypercare', phase: 'Go-Live', owner: 'SRE Team', startCol: 6, spanCols: 1, progress: 0, status: 'Scheduled', isMilestone: true },
      ],
    },
  },
  {
    id: 'arabic_exec_roadmap',
    name: 'Arabic Executive Roadmap (RTL)',
    nameAr: 'خارطة طريق مشروع تنفيذي (عربي RTL)',
    category: 'Arabic RTL',
    description: 'Full Arabic RTL executive Gantt roadmap with KPI strip, owners & RAG tracking.',
    descriptionAr: 'نموذج عربي متكامل من اليمين إلى اليسار مع مؤشرات الإنجاز والملاك وحالات التقدم.',
    badge: 'عربي RTL',
    config: {
      title: 'خارطة طريق تنفيذ المشروع الاستراتيجي',
      subtitle: 'متابعة المسارات التشغيلية، نسب الإنجاز الأسبوعية ومعالم التسليم الرئيسية',
      viewStyle: 'hybrid_gantt_kpis',
      timeUnit: 'Weeks',
      periodCount: 8,
      periodPrefix: 'أ',
      isRtl: true,
      paletteId: 'cobalt_exec',
      barRadius: 8,
      fontSize: 11,
      density: 'comfortable',
      showHeaderBanner: true,
      showKpiSummary: true,
      showProgressPercent: true,
      showOwnerColumn: true,
      showStatusBadge: true,
      showTodayMarker: true,
      todayPosition: 4.5,
      showGridLines: true,
      stripedRows: true,
      tasks: [
        { id: 'ar1', title: 'الدراسة والتحليل واعتماد النطاق', phase: 'المرحلة 1', owner: 'فريق المنتج', startCol: 1, spanCols: 2, progress: 100, status: 'Complete' },
        { id: 'ar2', title: 'تصميم التجربة والنماذج الأولية', phase: 'المرحلة 1', owner: 'التصميم', startCol: 2, spanCols: 2, progress: 100, status: 'Complete' },
        { id: 'ar3', title: 'تطوير المحرك الأساسي والربط', phase: 'المرحلة 2', owner: 'الهندسة', startCol: 3, spanCols: 3, progress: 75, status: 'On Track' },
        { id: 'ar4', title: 'بناء الواجهات ولوحات المتابعة', phase: 'المرحلة 2', owner: 'الواجهات', startCol: 4, spanCols: 3, progress: 60, status: 'In Review' },
        { id: 'ar5', title: 'اختبارات الجودة والأمان والأداء', phase: 'المرحلة 3', owner: 'الجودة', startCol: 6, spanCols: 2, progress: 25, status: 'At Risk' },
        { id: 'ar6', title: 'الإطلاق الرسمي والتسليم النهائي', phase: 'الإطلاق', owner: 'الإدارة', startCol: 8, spanCols: 1, progress: 0, status: 'Scheduled', isMilestone: true },
      ],
    },
  },
  {
    id: 'arabic_research_timeline',
    name: 'Arabic Research & Academic Plan (RTL)',
    nameAr: 'خطة البحث العلمي والنشر الأكاديمي (RTL)',
    category: 'Arabic RTL',
    description: '6-month Arabic RTL academic schedule from proposal through defense milestone.',
    descriptionAr: 'مخطط جانت عربي للرسائل الجامعية والمشاريع البحثية عبر 6 أشهر.',
    badge: 'بحث عربي',
    config: {
      title: 'الجدول الزمني لإنجاز البحث العلمي',
      subtitle: 'توزيع مراحل الدراسة النظرية والميدانية والتحليل الإحصائي والمناقشة',
      viewStyle: 'gantt_bars',
      timeUnit: 'Months',
      periodCount: 6,
      periodPrefix: 'ش',
      isRtl: true,
      paletteId: 'emerald_ops',
      barRadius: 8,
      fontSize: 11,
      density: 'comfortable',
      showHeaderBanner: true,
      showKpiSummary: false,
      showProgressPercent: true,
      showOwnerColumn: true,
      showStatusBadge: true,
      showTodayMarker: true,
      todayPosition: 3.3,
      showGridLines: true,
      stripedRows: true,
      tasks: [
        { id: 'arr1', title: 'تحديد الإشكالية ومراجعة الأدبيات', phase: 'تمهيد', owner: 'الباحث', startCol: 1, spanCols: 2, progress: 100, status: 'Complete' },
        { id: 'arr2', title: 'بناء الأداة وتحكيم الاستبانة', phase: 'منهجية', owner: 'المشرف', startCol: 2, spanCols: 2, progress: 90, status: 'On Track' },
        { id: 'arr3', title: 'جمع البيانات الميدانية والعينة', phase: 'ميداني', owner: 'الباحث', startCol: 3, spanCols: 2, progress: 55, status: 'On Track' },
        { id: 'arr4', title: 'التحليل الإحصائي واستخراج النتائج', phase: 'تحليل', owner: 'مختبر البيانات', startCol: 4, spanCols: 2, progress: 20, status: 'In Review' },
        { id: 'arr5', title: 'الصياغة النهائية والمناقشة العلمية', phase: 'مناقشة', owner: 'اللجنة', startCol: 6, spanCols: 1, progress: 0, status: 'Scheduled', isMilestone: true },
      ],
    },
  },
];

export function createProjectPlanConfig(templateId = 'saas_launch_gantt'): ProjectPlanConfig {
  const tpl =
    PROJECT_PLAN_TEMPLATES.find((t) => t.id === templateId) ?? PROJECT_PLAN_TEMPLATES[0];
  return {
    templateId: tpl.id,
    ...tpl.config,
    tasks: tpl.config.tasks.map((t) => ({ ...t })),
  };
}

const STATUS_BADGE_MAP: Record<
  ProjectPlanStatus,
  { bg: string; fg: string; border: string; ar: string }
> = {
  Complete: { bg: '#DCFCE7', fg: '#166534', border: '#86EFAC', ar: 'مكتمل' },
  'On Track': { bg: '#DBEAFE', fg: '#1E40AF', border: '#93C5FD', ar: 'في المسار' },
  'In Review': { bg: '#FEF3C7', fg: '#92400E', border: '#FDE68A', ar: 'قيد المراجعة' },
  'At Risk': { bg: '#FFEDD5', fg: '#9A3412', border: '#FDBA74', ar: 'تحت الخطر' },
  Delayed: { bg: '#FEE2E2', fg: '#991B1B', border: '#FCA5A5', ar: 'متأخر' },
  Scheduled: { bg: '#F1F5F9', fg: '#334155', border: '#CBD5E1', ar: 'مجدول' },
};

export function localizeStatusLabel(status: ProjectPlanStatus, isRtl: boolean): string {
  return isRtl ? STATUS_BADGE_MAP[status]?.ar ?? status : status;
}

export function resolveProjectPlanColors(
  config: ProjectPlanConfig,
  theme: ThemeSpec
): ProjectPlanPalette {
  const base =
    PROJECT_PLAN_PALETTES.find((p) => p.id === config.paletteId) ?? PROJECT_PLAN_PALETTES[0];

  const resolved: ProjectPlanPalette = {
    ...base,
    barPalette: [...base.barPalette],
  };

  if (config.paletteId === 'theme_auto') {
    const accent = theme.accent || '#0B57D0';
    resolved.primary = accent;
    resolved.headerBg = accent;
    resolved.textMain = theme.primaryText || '#0F172A';
    resolved.textMuted = theme.secondaryText || '#64748B';
    resolved.barPalette = [
      accent,
      '#0F766E',
      '#0284C7',
      '#4F46E5',
      '#D97706',
      '#059669',
    ];
  }

  if (config.customAccent && /^#[0-9a-fA-F]{6}$/.test(config.customAccent)) {
    resolved.primary = config.customAccent;
    resolved.headerBg = config.customAccent;
    resolved.barPalette[0] = config.customAccent;
  }

  return resolved;
}

function makeShape(
  id: string,
  x: number,
  y: number,
  width: number,
  height: number,
  opts: Partial<ShapeElement>
): ShapeElement {
  return {
    id,
    type: 'shape',
    shapeKind: opts.shapeKind ?? 'rounded',
    x: Math.round(x),
    y: Math.round(y),
    width: Math.max(2, Math.round(width)),
    height: Math.max(2, Math.round(height)),
    rotation: opts.rotation ?? 0,
    opacity: opts.opacity ?? 1,
    zIndex: opts.zIndex ?? 1,
    fill: opts.fill ?? '#0B57D0',
    stroke: opts.stroke ?? 'transparent',
    strokeWidth: opts.strokeWidth ?? 0,
    cornerRadius: opts.cornerRadius ?? 8,
    label: opts.label,
    labelColor: opts.labelColor,
    labelSize: opts.labelSize,
    shadow: opts.shadow,
  };
}

function makeText(
  id: string,
  x: number,
  y: number,
  width: number,
  height: number,
  text: string,
  opts: Partial<TextElement>
): TextElement {
  return {
    id,
    type: 'text',
    x: Math.round(x),
    y: Math.round(y),
    width: Math.max(16, Math.round(width)),
    height: Math.max(14, Math.round(height)),
    rotation: opts.rotation ?? 0,
    opacity: opts.opacity ?? 1,
    zIndex: opts.zIndex ?? 2,
    text,
    fontFamily: opts.fontFamily ?? 'DM Sans',
    fontSize: opts.fontSize ?? 12,
    fontWeight: opts.fontWeight ?? '500',
    italic: opts.italic ?? false,
    underline: opts.underline ?? false,
    textDirection: opts.textDirection ?? 'auto',
    color: opts.color ?? '#0F172A',
    backgroundColor: opts.backgroundColor ?? 'transparent',
    align: opts.align ?? 'left',
    listStyle: 'none',
    lineHeight: opts.lineHeight ?? 1.25,
    borderRadius: opts.borderRadius ?? 0,
  };
}

function buildPeriodLabels(config: ProjectPlanConfig): string[] {
  const count = Math.max(4, Math.min(12, Math.round(config.periodCount || 8)));
  const prefix = (config.periodPrefix || '').trim();
  return Array.from({ length: count }, (_, idx) => {
    const n = idx + 1;
    if (prefix) return `${prefix}${n}`;
    if (config.isRtl) {
      const unitChar =
        config.timeUnit === 'Months'
          ? 'ش'
          : config.timeUnit === 'Quarters'
          ? 'ر'
          : config.timeUnit === 'Days'
          ? 'ي'
          : 'أ';
      return `${unitChar}${n}`;
    }
    const unitChar =
      config.timeUnit === 'Months'
        ? 'M'
        : config.timeUnit === 'Quarters'
        ? 'Q'
        : config.timeUnit === 'Sprints'
        ? 'S'
        : config.timeUnit === 'Days'
        ? 'D'
        : 'W';
    return `${unitChar}${n}`;
  });
}

function computeSummaryStats(tasks: ProjectPlanTask[]) {
  const total = tasks.length;
  if (total === 0) {
    return { total: 0, avgProgress: 0, healthyCount: 0, attentionCount: 0 };
  }
  const sum = tasks.reduce((acc, t) => acc + Math.max(0, Math.min(100, t.progress)), 0);
  const healthyCount = tasks.filter(
    (t) => t.status === 'Complete' || t.status === 'On Track'
  ).length;
  const attentionCount = tasks.filter(
    (t) => t.status === 'At Risk' || t.status === 'Delayed'
  ).length;
  return {
    total,
    avgProgress: Math.round(sum / total),
    healthyCount,
    attentionCount,
  };
}

export function buildProjectPlanFromConfig(
  config: ProjectPlanConfig,
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number,
  customNextId?: (prefix: string) => string
): SlideElement[] {
  const idGen = customNextId ?? nextId;
  const elements: SlideElement[] = [];
  let z = baseZ + 1;
  const nextZ = () => z++;

  const colors = resolveProjectPlanColors(config, theme);
  const w = Math.max(640, dims.width);
  const h = Math.max(400, dims.height);
  const padX = 40;
  const innerW = w - padX * 2;
  const rtl = config.isRtl;
  const textDir: 'rtl' | 'ltr' = rtl ? 'rtl' : 'ltr';
  const mainAlign: 'left' | 'right' = rtl ? 'right' : 'left';
  const oppAlign: 'left' | 'right' = rtl ? 'left' : 'right';

  // Full subtle canvas backdrop card if dark slate theme
  if (colors.isDark) {
    elements.push(
      makeShape(idGen('pp_bg'), 0, 0, w, h, {
        shapeKind: 'rect',
        fill: colors.canvasBg,
        stroke: 'transparent',
        cornerRadius: 0,
        zIndex: nextZ(),
      })
    );
  }

  let curY = 26;

  // 1. Header Banner
  if (config.showHeaderBanner) {
    const headerH = config.subtitle.trim() ? 66 : 48;
    elements.push(
      makeShape(idGen('pp_hdr'), padX, curY, innerW, headerH, {
        shapeKind: 'rounded',
        fill: colors.headerBg,
        stroke: colors.border,
        strokeWidth: colors.isDark ? 1 : 0,
        cornerRadius: 12,
        zIndex: nextZ(),
      })
    );

    const badgeText = rtl
      ? `${config.periodCount} ${config.timeUnit === 'Months' ? 'أشهر' : config.timeUnit === 'Quarters' ? 'أرباع' : config.timeUnit === 'Sprints' ? 'سبرينت' : 'أسابيع'}`
      : `${config.periodCount} ${config.timeUnit}`;

    const metaW = 128;
    const titleX = rtl ? padX + metaW + 24 : padX + 20;
    const titleW = innerW - metaW - 44;

    elements.push(
      makeText(idGen('pp_title'), titleX, curY + 10, titleW, 28, config.title || 'Project Plan', {
        fontFamily: theme.headingFont || 'DM Sans',
        fontSize: Math.min(24, Math.max(16, config.fontSize + 9)),
        fontWeight: '700',
        color: colors.headerText,
        align: mainAlign,
        textDirection: textDir,
        zIndex: nextZ(),
      })
    );

    if (config.subtitle.trim()) {
      elements.push(
        makeText(idGen('pp_sub'), titleX, curY + 38, titleW, 20, config.subtitle, {
          fontFamily: theme.bodyFont || 'DM Sans',
          fontSize: Math.max(10, config.fontSize),
          fontWeight: '400',
          color: colors.headerText,
          opacity: 0.85,
          align: mainAlign,
          textDirection: textDir,
          zIndex: nextZ(),
        })
      );
    }

    const chipX = rtl ? padX + 14 : padX + innerW - metaW - 14;
    elements.push(
      makeShape(idGen('pp_hdr_chip'), chipX, curY + (headerH - 28) / 2, metaW, 28, {
        shapeKind: 'pill',
        fill: colors.isDark ? colors.primary : 'rgba(255,255,255,0.18)',
        stroke: 'rgba(255,255,255,0.28)',
        strokeWidth: 1,
        cornerRadius: 14,
        label: badgeText,
        labelColor: colors.isDark ? '#0F172A' : '#FFFFFF',
        labelSize: 11,
        zIndex: nextZ(),
      })
    );

    curY += headerH + 14;
  } else {
    elements.push(
      makeText(idGen('pp_title_plain'), padX, curY, innerW, 32, config.title || 'Project Plan', {
        fontFamily: theme.headingFont || 'DM Sans',
        fontSize: 22,
        fontWeight: '700',
        color: colors.textMain,
        align: mainAlign,
        textDirection: textDir,
        zIndex: nextZ(),
      })
    );
    curY += 38;
  }

  // 2. KPI Summary Strip (if hybrid_gantt_kpis OR showKpiSummary)
  const showKpis = config.viewStyle === 'hybrid_gantt_kpis' || config.showKpiSummary;
  if (showKpis) {
    const stats = computeSummaryStats(config.tasks);
    const kpis = rtl
      ? [
          { label: 'إجمالي المسارات', val: String(stats.total), accent: colors.primary },
          { label: 'متوسط الإنجاز', val: `${stats.avgProgress}%`, accent: '#0284C7' },
          { label: 'مكتمل / في المسار', val: String(stats.healthyCount), accent: '#16A34A' },
          { label: 'تتطلب متابعة', val: String(stats.attentionCount), accent: '#D97706' },
        ]
      : [
          { label: 'Workstreams', val: String(stats.total), accent: colors.primary },
          { label: 'Overall Progress', val: `${stats.avgProgress}%`, accent: '#0284C7' },
          { label: 'On Track / Done', val: String(stats.healthyCount), accent: '#16A34A' },
          { label: 'Needs Attention', val: String(stats.attentionCount), accent: '#D97706' },
        ];

    const orderedKpis = rtl ? [...kpis].reverse() : kpis;
    const gap = 12;
    const cardW = (innerW - gap * 3) / 4;
    const cardH = 54;

    orderedKpis.forEach((k, idx) => {
      const kx = padX + idx * (cardW + gap);
      elements.push(
        makeShape(idGen('pp_kpi_bg'), kx, curY, cardW, cardH, {
          shapeKind: 'rounded',
          fill: colors.isDark ? colors.surfaceAlt : '#F8FAFC',
          stroke: colors.border,
          strokeWidth: 1,
          cornerRadius: 10,
          zIndex: nextZ(),
        })
      );
      elements.push(
        makeShape(idGen('pp_kpi_bar'), rtl ? kx + cardW - 5 : kx, curY + 8, 5, cardH - 16, {
          shapeKind: 'pill',
          fill: k.accent,
          stroke: 'transparent',
          cornerRadius: 3,
          zIndex: nextZ(),
        })
      );
      elements.push(
        makeText(
          idGen('pp_kpi_lbl'),
          kx + (rtl ? 10 : 14),
          curY + 8,
          cardW - 24,
          16,
          k.label,
          {
            fontFamily: theme.bodyFont || 'DM Sans',
            fontSize: 10,
            fontWeight: '600',
            color: colors.textMuted,
            align: mainAlign,
            textDirection: textDir,
            zIndex: nextZ(),
          }
        )
      );
      elements.push(
        makeText(
          idGen('pp_kpi_val'),
          kx + (rtl ? 10 : 14),
          curY + 25,
          cardW - 24,
          24,
          k.val,
          {
            fontFamily: theme.headingFont || 'DM Sans',
            fontSize: 18,
            fontWeight: '700',
            color: colors.textMain,
            align: mainAlign,
            textDirection: textDir,
            zIndex: nextZ(),
          }
        )
      );
    });
    curY += cardH + 14;
  }

  const availH = Math.max(160, h - curY - 26);

  // 3A. Milestone Table Mode
  if (config.viewStyle === 'milestone_table') {
    const pLabels = buildPeriodLabels(config);
    const colsHeader = rtl
      ? [
          ...(config.showStatusBadge ? ['الحالة'] : []),
          ...(config.showProgressPercent ? ['الإنجاز'] : []),
          'الإطار الزمني',
          ...(config.showOwnerColumn ? ['المسؤول'] : []),
          'المهمة / المعلم',
        ]
      : [
          'Workstream / Milestone',
          ...(config.showOwnerColumn ? ['Owner'] : []),
          'Target Window',
          ...(config.showProgressPercent ? ['Progress'] : []),
          ...(config.showStatusBadge ? ['Status'] : []),
        ];

    const dataRows = config.tasks.map((task) => {
      const sCol = Math.max(1, Math.min(pLabels.length, task.startCol));
      const eCol = Math.max(sCol, Math.min(pLabels.length, sCol + Math.max(1, task.spanCols) - 1));
      const winStr = sCol === eCol ? pLabels[sCol - 1] : `${pLabels[sCol - 1]} – ${pLabels[eCol - 1]}`;
      const titleStr = task.isMilestone ? `◆ ${task.title}` : task.title;
      const pctStr = `${Math.max(0, Math.min(100, Math.round(task.progress)))}%`;
      const stStr = localizeStatusLabel(task.status, rtl);

      if (rtl) {
        return [
          ...(config.showStatusBadge ? [stStr] : []),
          ...(config.showProgressPercent ? [pctStr] : []),
          winStr,
          ...(config.showOwnerColumn ? [task.owner] : []),
          titleStr,
        ];
      }
      return [
        titleStr,
        ...(config.showOwnerColumn ? [task.owner] : []),
        winStr,
        ...(config.showProgressPercent ? [pctStr] : []),
        ...(config.showStatusBadge ? [stStr] : []),
      ];
    });

    const tableEl: TableElement = {
      id: idGen('pp_tbl'),
      type: 'table',
      x: padX,
      y: curY,
      width: innerW,
      height: Math.min(availH, Math.max(180, (dataRows.length + 1) * 44)),
      rotation: 0,
      opacity: 1,
      zIndex: nextZ(),
      rows: [colsHeader, ...dataRows],
      headerRow: true,
      bandedRows: config.stripedRows,
      bandedBg: colors.surfaceAlt,
      headerBg: colors.primary,
      headerColor: colors.isDark ? '#0F172A' : '#FFFFFF',
      cellBg: colors.surface,
      cellColor: colors.textMain,
      borderColor: colors.border,
      fontSize: Math.max(11, Math.min(15, config.fontSize + 1)),
    };
    elements.push(tableEl);
    return elements;
  }

  // 3B. Quarter / Phase Swimlane Roadmap Mode
  if (config.viewStyle === 'quarter_roadmap') {
    const pLabels = buildPeriodLabels(config).slice(0, 6);
    const colCount = Math.max(2, pLabels.length);
    const colGap = 12;
    const colW = (innerW - colGap * (colCount - 1)) / colCount;
    const hdrH = 34;

    pLabels.forEach((lbl, rawIdx) => {
      const visualIdx = rtl ? colCount - 1 - rawIdx : rawIdx;
      const cx = padX + visualIdx * (colW + colGap);
      const colPeriodNum = rawIdx + 1;

      elements.push(
        makeShape(idGen('pp_rm_col'), cx, curY, colW, availH, {
          shapeKind: 'rounded',
          fill: colors.isDark ? colors.surfaceAlt : '#F8FAFC',
          stroke: colors.border,
          strokeWidth: 1,
          cornerRadius: 12,
          zIndex: nextZ(),
        })
      );

      elements.push(
        makeShape(idGen('pp_rm_hdr'), cx, curY, colW, hdrH, {
          shapeKind: 'rounded',
          fill: colors.barPalette[rawIdx % colors.barPalette.length],
          stroke: 'transparent',
          cornerRadius: 12,
          label: lbl,
          labelColor: colors.isDark ? '#0F172A' : '#FFFFFF',
          labelSize: 13,
          zIndex: nextZ(),
        })
      );

      // Bucket tasks starting in or mapped to this column
      const bucketTasks = config.tasks.filter((t) => {
        const mapped = Math.max(1, Math.min(colCount, Math.round(((t.startCol - 1) / Math.max(1, config.periodCount)) * colCount) + 1));
        return Math.min(colCount, Math.max(1, t.startCol)) === colPeriodNum || (config.periodCount > colCount && mapped === colPeriodNum);
      });

      let cardY = curY + hdrH + 10;
      const cardGap = 8;
      const maxCards = Math.max(1, Math.floor((availH - hdrH - 16) / 68));
      bucketTasks.slice(0, maxCards).forEach((t, tIdx) => {
        const cardH = Math.min(78, Math.max(54, (availH - hdrH - 20) / Math.max(2, bucketTasks.length) - cardGap));
        const barCol = t.color || colors.barPalette[(rawIdx + tIdx) % colors.barPalette.length];
        const stInfo = STATUS_BADGE_MAP[t.status];

        elements.push(
          makeShape(idGen('pp_rm_card'), cx + 8, cardY, colW - 16, cardH, {
            shapeKind: 'rounded',
            fill: colors.surface,
            stroke: colors.border,
            strokeWidth: 1,
            cornerRadius: Math.min(10, Math.max(4, config.barRadius)),
            zIndex: nextZ(),
          })
        );

        elements.push(
          makeText(
            idGen('pp_rm_t'),
            cx + 14,
            cardY + 6,
            colW - 28,
            28,
            t.isMilestone ? `◆ ${t.title}` : t.title,
            {
              fontFamily: theme.bodyFont || 'DM Sans',
              fontSize: Math.max(10, Math.min(12, config.fontSize)),
              fontWeight: '700',
              color: colors.textMain,
              align: mainAlign,
              textDirection: textDir,
              zIndex: nextZ(),
            }
          )
        );

        const subStr = [
          config.showOwnerColumn ? t.owner : '',
          config.showProgressPercent ? `${t.progress}%` : '',
          config.showStatusBadge ? localizeStatusLabel(t.status, rtl) : '',
        ]
          .filter(Boolean)
          .join(' · ');

        elements.push(
          makeText(idGen('pp_rm_m'), cx + 14, cardY + cardH - 22, colW - 28, 16, subStr, {
            fontFamily: theme.bodyFont || 'DM Sans',
            fontSize: 9,
            fontWeight: '600',
            color: colors.isDark ? colors.textMuted : stInfo.fg,
            align: mainAlign,
            textDirection: textDir,
            zIndex: nextZ(),
          })
        );

        // Mini progress strip along bottom of card
        const stripW = Math.max(8, ((colW - 28) * Math.max(4, t.progress)) / 100);
        elements.push(
          makeShape(
            idGen('pp_rm_p'),
            rtl ? cx + colW - 14 - stripW : cx + 14,
            cardY + cardH - 5,
            stripW,
            3,
            {
              shapeKind: 'pill',
              fill: barCol,
              stroke: 'transparent',
              cornerRadius: 2,
              zIndex: nextZ(),
            }
          )
        );

        cardY += cardH + cardGap;
      });
    });

    return elements;
  }

  // 3C. Classic & Hybrid Visual Gantt Chart (gantt_bars / hybrid_gantt_kpis)
  const pLabels = buildPeriodLabels(config);
  const periodCount = pLabels.length;

  // Frame card around Gantt area
  elements.push(
    makeShape(idGen('pp_frame'), padX, curY, innerW, availH, {
      shapeKind: 'rounded',
      fill: colors.surface,
      stroke: colors.border,
      strokeWidth: 1,
      cornerRadius: 12,
      zIndex: nextZ(),
    })
  );

  // Horizontal zone layout (LTR vs RTL mirrored cleanly)
  const labelZoneW = Math.round(innerW * (config.showOwnerColumn ? 0.30 : 0.25));
  const statusZoneW = config.showStatusBadge ? 84 : 0;
  const gridZoneW = innerW - labelZoneW - statusZoneW;

  const labelZoneX = rtl ? padX + gridZoneW + statusZoneW : padX;
  const statusZoneX = rtl ? padX + gridZoneW : padX + labelZoneW + gridZoneW;
  const gridZoneX = rtl ? padX : padX + labelZoneW;

  const rulerH = 34;
  const bodyY = curY + rulerH;
  const bodyH = Math.max(90, availH - rulerH);

  // Ruler Header Bar
  elements.push(
    makeShape(idGen('pp_ruler_bg'), padX, curY, innerW, rulerH, {
      shapeKind: 'rounded',
      fill: colors.isDark ? colors.surfaceAlt : '#F1F5F9',
      stroke: colors.border,
      strokeWidth: 1,
      cornerRadius: 12,
      zIndex: nextZ(),
    })
  );

  elements.push(
    makeText(
      idGen('pp_col_task'),
      labelZoneX + 12,
      curY + 8,
      labelZoneW - 24,
      20,
      rtl ? (config.showOwnerColumn ? 'المهمة · المسؤول' : 'المهمة / المسار') : config.showOwnerColumn ? 'Workstream · Owner' : 'Workstream / Task',
      {
        fontFamily: theme.headingFont || 'DM Sans',
        fontSize: Math.max(10, config.fontSize),
        fontWeight: '700',
        color: colors.textMain,
        align: mainAlign,
        textDirection: textDir,
        zIndex: nextZ(),
      }
    )
  );

  if (config.showStatusBadge) {
    elements.push(
      makeText(
        idGen('pp_col_st'),
        statusZoneX + 4,
        curY + 8,
        statusZoneW - 8,
        20,
        rtl ? 'الحالة' : 'Status',
        {
          fontFamily: theme.headingFont || 'DM Sans',
          fontSize: Math.max(10, config.fontSize),
          fontWeight: '700',
          color: colors.textMain,
          align: 'center',
          textDirection: textDir,
          zIndex: nextZ(),
        }
      )
    );
  }

  const colW = gridZoneW / periodCount;

  // Period column headers + vertical gridlines
  pLabels.forEach((lbl, idx) => {
    const colVisualIdx = rtl ? periodCount - 1 - idx : idx;
    const cx = gridZoneX + colVisualIdx * colW;

    elements.push(
      makeText(idGen('pp_p_lbl'), cx + 2, curY + 8, colW - 4, 20, lbl, {
        fontFamily: theme.bodyFont || 'DM Sans',
        fontSize: Math.max(9, config.fontSize - 1),
        fontWeight: '700',
        color: colors.textMuted,
        align: 'center',
        textDirection: 'ltr',
        zIndex: nextZ(),
      })
    );

    if (config.showGridLines && colVisualIdx > 0) {
      elements.push(
        makeShape(idGen('pp_vline'), cx, curY + 6, 1, availH - 12, {
          shapeKind: 'rect',
          fill: colors.border,
          stroke: 'transparent',
          cornerRadius: 0,
          opacity: 0.75,
          zIndex: nextZ(),
        })
      );
    }
  });

  // Render Task Rows
  const maxRowsByDensity =
    config.density === 'compact' ? 10 : config.density === 'spacious' ? 6 : 8;
  const visibleTasks = config.tasks.slice(0, maxRowsByDensity);
  const rowCount = Math.max(1, visibleTasks.length);
  const minRowH = config.density === 'compact' ? 28 : config.density === 'spacious' ? 46 : 36;
  const rowH = Math.max(24, Math.min(minRowH + 8, bodyH / rowCount));

  visibleTasks.forEach((task, rIdx) => {
    const ry = bodyY + rIdx * rowH;

    // Striped alternating row background
    if (config.stripedRows && rIdx % 2 === 1) {
      elements.push(
        makeShape(idGen('pp_row_bg'), padX + 2, ry + 1, innerW - 4, rowH - 2, {
          shapeKind: 'rect',
          fill: colors.surfaceAlt,
          stroke: 'transparent',
          cornerRadius: 0,
          opacity: 0.65,
          zIndex: nextZ(),
        })
      );
    }

    // Horizontal separator
    if (config.showGridLines && rIdx > 0) {
      elements.push(
        makeShape(idGen('pp_hline'), padX + 4, ry, innerW - 8, 1, {
          shapeKind: 'rect',
          fill: colors.border,
          stroke: 'transparent',
          cornerRadius: 0,
          opacity: 0.5,
          zIndex: nextZ(),
        })
      );
    }

    // Task Label + Optional Owner
    const ownerPad = config.showOwnerColumn ? 78 : 0;
    const titleInnerW = Math.max(60, labelZoneW - ownerPad - 18);
    const titleX = rtl ? labelZoneX + ownerPad + 10 : labelZoneX + 12;

    elements.push(
      makeText(
        idGen('pp_t_name'),
        titleX,
        ry + (rowH - 18) / 2,
        titleInnerW,
        18,
        task.title,
        {
          fontFamily: theme.bodyFont || 'DM Sans',
          fontSize: config.fontSize,
          fontWeight: task.isMilestone ? '700' : '600',
          color: colors.textMain,
          align: mainAlign,
          textDirection: textDir,
          zIndex: nextZ(),
        }
      )
    );

    if (config.showOwnerColumn && task.owner) {
      const owX = rtl ? labelZoneX + 8 : labelZoneX + labelZoneW - ownerPad - 4;
      elements.push(
        makeText(
          idGen('pp_t_own'),
          owX,
          ry + (rowH - 16) / 2,
          ownerPad - 4,
          16,
          task.owner,
          {
            fontFamily: theme.bodyFont || 'DM Sans',
            fontSize: Math.max(9, config.fontSize - 2),
            fontWeight: '500',
            color: colors.textMuted,
            align: oppAlign,
            textDirection: textDir,
            zIndex: nextZ(),
          }
        )
      );
    }

    // Bar / Milestone Geometry inside Grid
    const barColor = task.color || colors.barPalette[rIdx % colors.barPalette.length];
    const startCol = Math.max(1, Math.min(periodCount, task.startCol));
    const spanCols = Math.max(1, Math.min(periodCount - startCol + 1, task.spanCols));
    const endCol = startCol + spanCols - 1;

    const barH = Math.max(14, Math.min(26, rowH - 12));
    const barY = ry + (rowH - barH) / 2;

    if (task.isMilestone) {
      const colCenterOffset = (startCol - 0.5) * colW;
      const diamondSize = Math.min(20, barH);
      const dx = rtl
        ? gridZoneX + gridZoneW - colCenterOffset - diamondSize / 2
        : gridZoneX + colCenterOffset - diamondSize / 2;

      elements.push(
        makeShape(idGen('pp_ms'), dx, ry + (rowH - diamondSize) / 2, diamondSize, diamondSize, {
          shapeKind: 'diamond',
          fill: barColor,
          stroke: colors.surface,
          strokeWidth: 2,
          cornerRadius: 0,
          zIndex: nextZ(),
        })
      );

      const msLblW = 72;
      const roomForward = rtl
        ? dx - msLblW - 6 >= gridZoneX + 4
        : dx + diamondSize + 6 + msLblW <= gridZoneX + gridZoneW - 4;
      const msLblX = roomForward
        ? rtl
          ? dx - msLblW - 6
          : dx + diamondSize + 6
        : rtl
        ? Math.min(gridZoneX + gridZoneW - msLblW - 4, dx + diamondSize + 6)
        : Math.max(gridZoneX + 4, dx - msLblW - 6);
      const msAlign: 'left' | 'right' = roomForward
        ? rtl
          ? 'right'
          : 'left'
        : rtl
        ? 'left'
        : 'right';

      elements.push(
        makeText(
          idGen('pp_ms_txt'),
          msLblX,
          ry + (rowH - 16) / 2,
          msLblW,
          16,
          rtl ? 'معلم رئيسي' : 'Milestone',
          {
            fontFamily: theme.bodyFont || 'DM Sans',
            fontSize: Math.max(9, config.fontSize - 2),
            fontWeight: '700',
            color: barColor,
            align: msAlign,
            textDirection: textDir,
            zIndex: nextZ(),
          }
        )
      );
    } else {
      const barPad = 4;
      const barW = Math.max(16, spanCols * colW - barPad * 2);
      const barX = rtl
        ? gridZoneX + (periodCount - endCol) * colW + barPad
        : gridZoneX + (startCol - 1) * colW + barPad;

      // Soft track background
      elements.push(
        makeShape(idGen('pp_bar_track'), barX, barY, barW, barH, {
          shapeKind: config.barRadius >= 20 ? 'pill' : 'rounded',
          fill: barColor,
          opacity: 0.25,
          stroke: barColor,
          strokeWidth: 1,
          cornerRadius: Math.min(barH / 2, config.barRadius),
          zIndex: nextZ(),
        })
      );

      // Filled progress segment
      const pct = Math.max(0, Math.min(100, task.progress));
      const fillRatio = pct > 0 ? Math.max(0.12, pct / 100) : 1;
      const fillW = pct > 0 ? Math.max(10, barW * fillRatio) : barW;
      const fillX = rtl ? barX + (barW - fillW) : barX;

      elements.push(
        makeShape(idGen('pp_bar_fill'), fillX, barY, fillW, barH, {
          shapeKind: config.barRadius >= 20 ? 'pill' : 'rounded',
          fill: barColor,
          opacity: pct > 0 ? 0.96 : 0.45,
          stroke: 'transparent',
          cornerRadius: Math.min(barH / 2, config.barRadius),
          label: config.showProgressPercent && barW >= 46 ? `${Math.round(pct)}%` : undefined,
          labelColor: colors.isDark ? '#0F172A' : '#FFFFFF',
          labelSize: Math.max(9, config.fontSize - 2),
          zIndex: nextZ(),
        })
      );
    }

    // RAG Status Badge
    if (config.showStatusBadge) {
      const stInfo = STATUS_BADGE_MAP[task.status];
      const badgeW = statusZoneW - 14;
      const badgeH = Math.min(20, rowH - 10);
      elements.push(
        makeShape(
          idGen('pp_st_badge'),
          statusZoneX + 7,
          ry + (rowH - badgeH) / 2,
          badgeW,
          badgeH,
          {
            shapeKind: 'pill',
            fill: stInfo.bg,
            stroke: stInfo.border,
            strokeWidth: 1,
            cornerRadius: 10,
            label: localizeStatusLabel(task.status, rtl),
            labelColor: stInfo.fg,
            labelSize: 9,
            zIndex: nextZ(),
          }
        )
      );
    }
  });

  // Today Vertical Marker Line
  if (config.showTodayMarker) {
    const clampedPos = Math.max(0.5, Math.min(periodCount + 0.5, config.todayPosition));
    const ratio = (clampedPos - 0.5) / periodCount;
    const todayX = rtl
      ? gridZoneX + gridZoneW - ratio * gridZoneW
      : gridZoneX + ratio * gridZoneW;

    elements.push(
      makeShape(idGen('pp_today_ln'), todayX - 1, curY + rulerH - 4, 2, bodyH + 4, {
        shapeKind: 'rect',
        fill: '#EF4444',
        stroke: 'transparent',
        cornerRadius: 0,
        zIndex: nextZ(),
      })
    );
    elements.push(
      makeShape(idGen('pp_today_cap'), todayX - 24, curY + rulerH - 14, 48, 16, {
        shapeKind: 'pill',
        fill: '#EF4444',
        stroke: 'transparent',
        cornerRadius: 8,
        label: rtl ? 'اليوم' : 'TODAY',
        labelColor: '#FFFFFF',
        labelSize: 8,
        zIndex: nextZ(),
      })
    );
  }

  return elements;
}
