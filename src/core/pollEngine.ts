import { nextId } from './templates';
import {
  ChartElement,
  ShapeElement,
  SlideDimensions,
  SlideElement,
  TextElement,
  ThemeSpec,
} from './types';

export type PollViewMode =
  | 'area_curve'
  | 'line_curve'
  | 'horizontal_bars'
  | 'vertical_bars'
  | 'pie_share'
  | 'bell_curve'
  | 'qa_board';

export type PollCategory =
  | 'All'
  | 'Curves & Trends'
  | 'Live Polls'
  | 'Q&A & Engagement'
  | 'Feedback & NPS'
  | 'Arabic RTL';

export type PollCurvePresetId =
  | 'bell'
  | 's_curve'
  | 'wave'
  | 'u_curve'
  | 'exponential';

export interface PollOptionPoint {
  id: string;
  label: string;
  author?: string;
  value: number; // Primary series value
  compareValue?: number; // Secondary curve series value
  tertiaryValue?: number; // Optional third curve series value
  color?: string;
  badgeText?: string;
}

export interface PollPalette {
  id: string;
  name: string;
  nameAr: string;
  primary: string;
  secondary: string;
  tertiary: string;
  canvasBg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  textMain: string;
  textMuted: string;
  isDark?: boolean;
  seriesColors: string[];
}

export interface PollConfig {
  templateId: string;
  question: string;
  subtitle: string;
  badgeText: string;
  joinPrompt: string;
  viewMode: PollViewMode;
  isRtl: boolean;
  paletteId: string;
  customAccent?: string;
  smoothCurve: boolean;
  lineWidth: number;
  areaOpacity: number;
  showPoints: boolean;
  showValues: boolean;
  showGrid: boolean;
  showLegend: boolean;
  showHeaderBadge: boolean;
  showKpiStrip: boolean;
  showJoinFooter: boolean;
  valueUnit: '%' | 'votes' | 'pts';
  cornerRadius: number;
  fontSize: number;
  seriesCount: 1 | 2 | 3;
  seriesNames: [string, string, string];
  options: PollOptionPoint[];
}

export interface PollTemplate {
  id: string;
  name: string;
  nameAr: string;
  category: Exclude<PollCategory, 'All'>;
  description: string;
  descriptionAr: string;
  config: Omit<PollConfig, 'templateId'>;
}

export const POLL_CURVE_PRESETS: {
  id: PollCurvePresetId;
  label: string;
  labelAr: string;
  labels: string[];
  values: number[];
  compareValues: number[];
}[] = [
  {
    id: 'bell',
    label: 'Bell Curve',
    labelAr: 'منحنى الجرس الطبيعي',
    labels: ['1 ★', '2 ★', '3 ★', '4 ★', '5 ★', '6 ★', '7 ★'],
    values: [8, 20, 48, 86, 62, 28, 12],
    compareValues: [14, 30, 56, 72, 50, 22, 10],
  },
  {
    id: 's_curve',
    label: 'S-Curve Growth',
    labelAr: 'منحنى النمو التدريجي S',
    labels: ['Min 5', 'Min 10', 'Min 15', 'Min 20', 'Min 25', 'Min 30', 'Min 35'],
    values: [10, 16, 28, 52, 78, 91, 96],
    compareValues: [8, 12, 20, 38, 60, 76, 84],
  },
  {
    id: 'wave',
    label: 'Engagement Wave',
    labelAr: 'موجة التفاعل',
    labels: ['Intro', 'Demo', 'Case 1', 'Poll', 'Panel', 'Q&A', 'Wrap'],
    values: [44, 82, 56, 94, 68, 91, 76],
    compareValues: [38, 66, 52, 74, 58, 79, 64],
  },
  {
    id: 'u_curve',
    label: 'U-Shape Recovery',
    labelAr: 'منحنى التعافي U',
    labels: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6', 'Q7'],
    values: [86, 58, 34, 24, 36, 68, 92],
    compareValues: [74, 54, 42, 36, 44, 60, 80],
  },
  {
    id: 'exponential',
    label: 'Exponential Lift',
    labelAr: 'قفزة متسارعة',
    labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'],
    values: [6, 11, 18, 31, 52, 78, 98],
    compareValues: [6, 9, 13, 19, 27, 38, 52],
  },
];

export const POLL_PALETTES: PollPalette[] = [
  {
    id: 'theme_auto',
    name: 'Slide Theme Auto',
    nameAr: 'ألوان العرض التلقائية',
    primary: '#7C3AED',
    secondary: '#0EA5E9',
    tertiary: '#10B981',
    canvasBg: '#FFFFFF',
    surface: '#FFFFFF',
    surfaceAlt: '#F8FAFC',
    border: '#E2E8F0',
    textMain: '#0F172A',
    textMuted: '#64748B',
    seriesColors: ['#7C3AED', '#0EA5E9', '#10B981', '#F59E0B', '#EC4899', '#4F46E5'],
  },
  {
    id: 'pulse_violet',
    name: 'Pulse Violet',
    nameAr: 'بنفسجي حيوي',
    primary: '#7C3AED',
    secondary: '#06B6D4',
    tertiary: '#F59E0B',
    canvasBg: '#FFFFFF',
    surface: '#FFFFFF',
    surfaceAlt: '#F5F3FF',
    border: '#DDD6FE',
    textMain: '#1E1B4B',
    textMuted: '#64748B',
    seriesColors: ['#7C3AED', '#06B6D4', '#F59E0B', '#EC4899', '#4F46E5', '#10B981'],
  },
  {
    id: 'cobalt_stage',
    name: 'Cobalt Stage',
    nameAr: 'أزرق المنصة',
    primary: '#0B57D0',
    secondary: '#0D9488',
    tertiary: '#6366F1',
    canvasBg: '#FFFFFF',
    surface: '#FFFFFF',
    surfaceAlt: '#EFF6FF',
    border: '#BFDBFE',
    textMain: '#0F172A',
    textMuted: '#475569',
    seriesColors: ['#0B57D0', '#0D9488', '#6366F1', '#D97706', '#2563EB', '#059669'],
  },
  {
    id: 'emerald_live',
    name: 'Emerald Live',
    nameAr: 'زمردي مباشر',
    primary: '#059669',
    secondary: '#0284C7',
    tertiary: '#D97706',
    canvasBg: '#FFFFFF',
    surface: '#FFFFFF',
    surfaceAlt: '#ECFDF5',
    border: '#A7F3D0',
    textMain: '#064E3B',
    textMuted: '#475569',
    seriesColors: ['#059669', '#0284C7', '#D97706', '#0D9488', '#4F46E5', '#16A34A'],
  },
  {
    id: 'dark_stage',
    name: 'Keynote Dark',
    nameAr: 'داكن للمسرح',
    primary: '#A78BFA',
    secondary: '#38BDF8',
    tertiary: '#34D399',
    canvasBg: '#0F172A',
    surface: '#1E293B',
    surfaceAlt: '#0F172A',
    border: '#334155',
    textMain: '#F8FAFC',
    textMuted: '#94A3B8',
    isDark: true,
    seriesColors: ['#A78BFA', '#38BDF8', '#34D399', '#FBBF24', '#FB7185', '#818CF8'],
  },
  {
    id: 'coral_energy',
    name: 'Sunset Coral',
    nameAr: 'مرجاني مشرق',
    primary: '#EA580C',
    secondary: '#E11D48',
    tertiary: '#0284C7',
    canvasBg: '#FFFFFF',
    surface: '#FFFFFF',
    surfaceAlt: '#FFF7ED',
    border: '#FED7AA',
    textMain: '#1C1917',
    textMuted: '#57534E',
    seriesColors: ['#EA580C', '#E11D48', '#0284C7', '#D97706', '#7C3AED', '#059669'],
  },
];

export const POLL_TEMPLATES: PollTemplate[] = [
  {
    id: 'audience_pulse_curve',
    name: 'Live Engagement Wave Curve',
    nameAr: 'منحنى نبض وتفاعل الجمهور',
    category: 'Curves & Trends',
    description: 'Smooth area curve tracking real-time audience attention & reaction spikes across the talk.',
    descriptionAr: 'منحنى انسيابي مظلل يوضح ذروات تفاعل الجمهور خلال فقرات العرض.',
    config: {
      question: 'Audience Attention & Live Reaction Curve',
      subtitle: 'Measured engagement pulse across keynote segments (0–100 index)',
      badgeText: 'LIVE PULSE CURVE',
      joinPrompt: 'Join live voting · Poll Code #PULSE-24',
      viewMode: 'area_curve',
      isRtl: false,
      paletteId: 'pulse_violet',
      smoothCurve: true,
      lineWidth: 3.2,
      areaOpacity: 0.24,
      showPoints: true,
      showValues: true,
      showGrid: true,
      showLegend: false,
      showHeaderBadge: true,
      showKpiStrip: true,
      showJoinFooter: true,
      valueUnit: '%',
      cornerRadius: 12,
      fontSize: 12,
      seriesCount: 1,
      seriesNames: ['Engagement %', 'Baseline %', 'Target %'],
      options: [
        { id: 'p1', label: 'Opening', value: 46 },
        { id: 'p2', label: 'Problem', value: 78 },
        { id: 'p3', label: 'Live Demo', value: 94 },
        { id: 'p4', label: 'Poll #1', value: 88 },
        { id: 'p5', label: 'Metrics', value: 72 },
        { id: 'p6', label: 'Q&A Peak', value: 96 },
      ],
    },
  },
  {
    id: 'before_after_curves',
    name: 'Pre vs Post Session Dual Curve',
    nameAr: 'منحنيان للمقارنة: قبل وبعد الجلسة',
    category: 'Curves & Trends',
    description: 'Dual smooth spline curves comparing confidence or readiness scores before and after.',
    descriptionAr: 'مقارنة بمنحنيين ناعمين بين تقييم الجمهور قبل الجلسة وبعدها.',
    config: {
      question: 'Team Confidence Shift: Before vs. After Workshop',
      subtitle: 'Comparison of audience readiness scores across 6 core competencies',
      badgeText: 'DUAL CURVE POLL',
      joinPrompt: 'Vote post-session rating at Join Code #SHIFT-09',
      viewMode: 'line_curve',
      isRtl: false,
      paletteId: 'cobalt_stage',
      smoothCurve: true,
      lineWidth: 3,
      areaOpacity: 0.18,
      showPoints: true,
      showValues: true,
      showGrid: true,
      showLegend: true,
      showHeaderBadge: true,
      showKpiStrip: true,
      showJoinFooter: true,
      valueUnit: '%',
      cornerRadius: 10,
      fontSize: 12,
      seriesCount: 2,
      seriesNames: ['After Session', 'Before Session', 'Benchmark'],
      options: [
        { id: 'c1', label: 'Strategy', value: 88, compareValue: 42 },
        { id: 'c2', label: 'Tooling', value: 92, compareValue: 36 },
        { id: 'c3', label: 'Analytics', value: 79, compareValue: 48 },
        { id: 'c4', label: 'Delivery', value: 84, compareValue: 51 },
        { id: 'c5', label: 'Design', value: 90, compareValue: 58 },
        { id: 'c6', label: 'Scale', value: 76, compareValue: 33 },
      ],
    },
  },
  {
    id: 'workshop_vote_bars',
    name: 'Ranked Horizontal Voting Card',
    nameAr: 'بطاقة تصويت تفاعلية بالأشرطة',
    category: 'Live Polls',
    description: 'Clean horizontal voting progress bars with leading winner highlight and vote counts.',
    descriptionAr: 'تصميم أنيق لأشرطة التصويت الأفقية مع إبراز الخيار الأعلى ونسبة كل إجابة.',
    config: {
      question: 'Which capability delivers the highest team ROI this quarter?',
      subtitle: 'Single-choice live poll · Results update automatically',
      badgeText: 'LIVE AUDIENCE POLL',
      joinPrompt: 'Scan or enter #ROI-2026 to cast your vote',
      viewMode: 'horizontal_bars',
      isRtl: false,
      paletteId: 'pulse_violet',
      smoothCurve: true,
      lineWidth: 3,
      areaOpacity: 0.2,
      showPoints: true,
      showValues: true,
      showGrid: true,
      showLegend: false,
      showHeaderBadge: true,
      showKpiStrip: true,
      showJoinFooter: true,
      valueUnit: '%',
      cornerRadius: 12,
      fontSize: 12,
      seriesCount: 1,
      seriesNames: ['Votes %', 'Previous', 'Benchmark'],
      options: [
        { id: 'v1', label: 'Automated Workflow Builders', value: 44 },
        { id: 'v2', label: 'Real-Time Analytics & Curves', value: 29 },
        { id: 'v3', label: 'Executive Template Packs', value: 18 },
        { id: 'v4', label: 'One-Click Video & Exports', value: 9 },
      ],
    },
  },
  {
    id: 'bell_curve_feedback',
    name: 'Likert Bell Curve Distribution',
    nameAr: 'منحنى الجرس لتوزيع التقييمات',
    category: 'Feedback & NPS',
    description: 'Gaussian-style smooth distribution curve across rating scales 1 to 7.',
    descriptionAr: 'منحنى توزيع طبيعي (جرس) لتقييمات المشاركين عبر مقياس 1 إلى 7.',
    config: {
      question: 'Session Rating & Concept Clarity Distribution (1–7 Scale)',
      subtitle: 'Audience score distribution curve highlighting median & peak concentration',
      badgeText: 'BELL DISTRIBUTION',
      joinPrompt: 'Rate 1–7 in live feedback · Code #RATE-7',
      viewMode: 'bell_curve',
      isRtl: false,
      paletteId: 'emerald_live',
      smoothCurve: true,
      lineWidth: 3.4,
      areaOpacity: 0.28,
      showPoints: true,
      showValues: true,
      showGrid: true,
      showLegend: false,
      showHeaderBadge: true,
      showKpiStrip: true,
      showJoinFooter: true,
      valueUnit: 'votes',
      cornerRadius: 10,
      fontSize: 12,
      seriesCount: 1,
      seriesNames: ['Responses', 'Target', 'Baseline'],
      options: [
        { id: 'b1', label: '1 · Low', value: 6 },
        { id: 'b2', label: '2 · Fair', value: 18 },
        { id: 'b3', label: '3 · Good', value: 42 },
        { id: 'b4', label: '4 · Solid', value: 84 },
        { id: 'b5', label: '5 · Great', value: 66 },
        { id: 'b6', label: '6 · Super', value: 34 },
        { id: 'b7', label: '7 · Peak', value: 14 },
      ],
    },
  },
  {
    id: 'qa_townhall_board',
    name: 'Live Q&A & Upvote Leaderboard',
    nameAr: 'لوحة أسئلة الجمهور والتصويت عليها',
    category: 'Q&A & Engagement',
    description: 'Moderated audience questions ranked by live upvotes with status indicators.',
    descriptionAr: 'عرض أهم أسئلة الجمهور مرتبة حسب عدد التصويتات وحالة الإجابة.',
    config: {
      question: 'Live Audience Q&A · Most Upvoted Questions',
      subtitle: 'Submit your question or upvote existing topics from the floor',
      badgeText: 'LIVE Q&A QUEUE',
      joinPrompt: 'Submit questions at Join Code #QA-LIVE',
      viewMode: 'qa_board',
      isRtl: false,
      paletteId: 'cobalt_stage',
      smoothCurve: true,
      lineWidth: 3,
      areaOpacity: 0.2,
      showPoints: true,
      showValues: true,
      showGrid: true,
      showLegend: false,
      showHeaderBadge: true,
      showKpiStrip: true,
      showJoinFooter: true,
      valueUnit: 'votes',
      cornerRadius: 12,
      fontSize: 11,
      seriesCount: 1,
      seriesNames: ['Upvotes', 'Replies', 'Target'],
      options: [
        { id: 'q1', label: 'How do we integrate existing enterprise SSO with zero downtime?', author: 'Maya K.', value: 64, badgeText: 'NEXT UP' },
        { id: 'q2', label: 'What are the Q4 pricing tiers for multi-region rollout?', author: 'Tariq A.', value: 48, badgeText: 'QUEUED' },
        { id: 'q3', label: 'Will custom brand kits sync automatically across exported decks?', author: 'Elena R.', value: 37, badgeText: 'ANSWERED' },
        { id: 'q4', label: 'Can workshop participants vote asynchronously after the call?', author: 'Samir H.', value: 25, badgeText: 'QUEUED' },
      ],
    },
  },
  {
    id: 'multi_cohort_curves',
    name: '3-Cohort Multi-Curve Comparison',
    nameAr: 'مقارنة 3 منحنيات لفرق أو مراحل مختلفة',
    category: 'Curves & Trends',
    description: 'Compare 3 smooth curves simultaneously across weeks or audience cohorts.',
    descriptionAr: 'مقارنة متزامنة لثلاثة منحنيات عبر الزمن أو بين ثلاث مجموعات مشاركة.',
    config: {
      question: 'Adoption Curve Across 3 Participant Cohorts',
      subtitle: 'Weekly active usage index measured across Cohort A, Cohort B & Pilot Group',
      badgeText: 'MULTI-CURVE POLL',
      joinPrompt: 'Cohort telemetry · Live Poll Sync',
      viewMode: 'line_curve',
      isRtl: false,
      paletteId: 'pulse_violet',
      smoothCurve: true,
      lineWidth: 2.8,
      areaOpacity: 0.16,
      showPoints: true,
      showValues: false,
      showGrid: true,
      showLegend: true,
      showHeaderBadge: true,
      showKpiStrip: true,
      showJoinFooter: true,
      valueUnit: '%',
      cornerRadius: 10,
      fontSize: 11,
      seriesCount: 3,
      seriesNames: ['Cohort A (Pro)', 'Cohort B (Core)', 'Pilot Group'],
      options: [
        { id: 'm1', label: 'W1', value: 24, compareValue: 18, tertiaryValue: 32 },
        { id: 'm2', label: 'W2', value: 42, compareValue: 30, tertiaryValue: 48 },
        { id: 'm3', label: 'W3', value: 65, compareValue: 44, tertiaryValue: 59 },
        { id: 'm4', label: 'W4', value: 78, compareValue: 58, tertiaryValue: 71 },
        { id: 'm5', label: 'W5', value: 89, compareValue: 69, tertiaryValue: 82 },
        { id: 'm6', label: 'W6', value: 95, compareValue: 79, tertiaryValue: 90 },
      ],
    },
  },
  {
    id: 'nps_promoter_split',
    name: 'NPS & Satisfaction Pie Split',
    nameAr: 'توزيع الرضا وصافي الترويج (دائري)',
    category: 'Feedback & NPS',
    description: 'Pie share visualization paired with ranked option breakdown cards.',
    descriptionAr: 'رسم دائري واضح لتوزيع النسب مصحوب ببطاقات تفصيلية لكل فئة.',
    config: {
      question: 'How likely are you to recommend this product to colleagues?',
      subtitle: 'Net Promoter breakdown · Promoters vs. Passives vs. Detractors',
      badgeText: 'NPS BREAKDOWN',
      joinPrompt: 'Submit NPS feedback · Code #NPS-Q3',
      viewMode: 'pie_share',
      isRtl: false,
      paletteId: 'emerald_live',
      smoothCurve: true,
      lineWidth: 3,
      areaOpacity: 0.2,
      showPoints: true,
      showValues: true,
      showGrid: false,
      showLegend: false,
      showHeaderBadge: true,
      showKpiStrip: true,
      showJoinFooter: true,
      valueUnit: '%',
      cornerRadius: 12,
      fontSize: 12,
      seriesCount: 1,
      seriesNames: ['Share %', 'Prev Qtr', 'Target'],
      options: [
        { id: 'n1', label: 'Promoters (9–10)', value: 64, color: '#059669' },
        { id: 'n2', label: 'Passives (7–8)', value: 24, color: '#0284C7' },
        { id: 'n3', label: 'Detractors (0–6)', value: 12, color: '#EA580C' },
      ],
    },
  },
  {
    id: 'keynote_dark_curve',
    name: 'Keynote Dark S-Curve Trajectory',
    nameAr: 'منحنى نمو S للعرض المسرحي الداكن',
    category: 'Curves & Trends',
    description: 'High-contrast dark stage slide showcasing cumulative voting or adoption S-curve.',
    descriptionAr: 'تصميم داكن عالي التباين يعرض منحنى S لتصاعد التبني أو التصويت.',
    config: {
      question: 'Cumulative Audience Adoption S-Curve',
      subtitle: 'Real-time projection across keynote activation checkpoints',
      badgeText: 'KEYNOTE DARK',
      joinPrompt: 'Tap to vote · Live Stage #K26',
      viewMode: 'area_curve',
      isRtl: false,
      paletteId: 'dark_stage',
      smoothCurve: true,
      lineWidth: 3.5,
      areaOpacity: 0.28,
      showPoints: true,
      showValues: true,
      showGrid: true,
      showLegend: false,
      showHeaderBadge: true,
      showKpiStrip: true,
      showJoinFooter: true,
      valueUnit: '%',
      cornerRadius: 12,
      fontSize: 12,
      seriesCount: 1,
      seriesNames: ['Adoption %', 'Forecast', 'Target'],
      options: [
        { id: 'dk1', label: 'T+5m', value: 12 },
        { id: 'dk2', label: 'T+10m', value: 21 },
        { id: 'dk3', label: 'T+15m', value: 39 },
        { id: 'dk4', label: 'T+20m', value: 68 },
        { id: 'dk5', label: 'T+25m', value: 87 },
        { id: 'dk6', label: 'T+30m', value: 96 },
      ],
    },
  },
  {
    id: 'vertical_quiz_bars',
    name: 'Live Column Bar Quiz Results',
    nameAr: 'أعمدة نتائج المسابقة أو التصويت',
    category: 'Live Polls',
    description: 'Classic vertical bar chart poll ideal for rapid multiple-choice audience quizzes.',
    descriptionAr: 'مخطط أعمدة عمودية كلاسيكي سريع القراءة لاختبارات الجمهور المباشرة.',
    config: {
      question: 'Quick Check: Which metric best predicts 90-day retention?',
      subtitle: 'Live classroom & workshop quiz results across 4 choices',
      badgeText: 'QUIZ POLL',
      joinPrompt: 'Join quiz room #QUIZ-101',
      viewMode: 'vertical_bars',
      isRtl: false,
      paletteId: 'theme_auto',
      smoothCurve: false,
      lineWidth: 3,
      areaOpacity: 0.2,
      showPoints: true,
      showValues: true,
      showGrid: true,
      showLegend: false,
      showHeaderBadge: true,
      showKpiStrip: false,
      showJoinFooter: true,
      valueUnit: '%',
      cornerRadius: 10,
      fontSize: 12,
      seriesCount: 1,
      seriesNames: ['Votes (%)', 'Last Cohort', 'Target'],
      options: [
        { id: 'vb1', label: 'A · Day-7 Activation', value: 49 },
        { id: 'vb2', label: 'B · Page Views', value: 16 },
        { id: 'vb3', label: 'C · Email Opens', value: 11 },
        { id: 'vb4', label: 'D · Team Invites', value: 24 },
      ],
    },
  },
  {
    id: 'u_curve_retention',
    name: 'Sentiment U-Curve & Turning Point',
    nameAr: 'منحنى التحول U وتحليل نقطة الارتكاز',
    category: 'Curves & Trends',
    description: 'Shows dip-and-recovery audience sentiment or learning curve over time.',
    descriptionAr: 'يعرض مسار التحسن التدريجي من التحدي إلى التعافي والذروة.',
    config: {
      question: 'Change Management Morale U-Curve Over Rollout Phases',
      subtitle: 'Tracking team confidence dip & acceleration through enablement',
      badgeText: 'SENTIMENT CURVE',
      joinPrompt: 'Pulse survey #CHANGE-U',
      viewMode: 'area_curve',
      isRtl: false,
      paletteId: 'coral_energy',
      smoothCurve: true,
      lineWidth: 3.4,
      areaOpacity: 0.22,
      showPoints: true,
      showValues: true,
      showGrid: true,
      showLegend: false,
      showHeaderBadge: true,
      showKpiStrip: true,
      showJoinFooter: true,
      valueUnit: 'pts',
      cornerRadius: 12,
      fontSize: 12,
      seriesCount: 1,
      seriesNames: ['Sentiment Index', 'Target', 'Floor'],
      options: [
        { id: 'u1', label: 'Kickoff', value: 84 },
        { id: 'u2', label: 'Training', value: 56 },
        { id: 'u3', label: 'Cutover', value: 34 },
        { id: 'u4', label: 'Support', value: 46 },
        { id: 'u5', label: 'Mastery', value: 74 },
        { id: 'u6', label: 'Advocacy', value: 93 },
      ],
    },
  },
  {
    id: 'arabic_live_poll_rtl',
    name: 'Arabic Live Audience Poll (RTL)',
    nameAr: 'استطلاع رأي تفاعلي مباشر (عربي RTL)',
    category: 'Arabic RTL',
    description: 'Full Arabic RTL voting bar poll with participant totals and join badge.',
    descriptionAr: 'بطاقة تصويت تفاعلية كاملة باللغة العربية من اليمين إلى اليسار مع إحصائيات حية.',
    config: {
      question: 'ما الأولوية القصوى لتطوير منظومة العمل في الربع القادم؟',
      subtitle: 'تصويت مباشر للجمهور · النتائج تتحدث لحظياً',
      badgeText: 'تصويت مباشر',
      joinPrompt: 'انضم للتصويت عبر الرمز #POLL-AR',
      viewMode: 'horizontal_bars',
      isRtl: true,
      paletteId: 'pulse_violet',
      smoothCurve: true,
      lineWidth: 3,
      areaOpacity: 0.22,
      showPoints: true,
      showValues: true,
      showGrid: true,
      showLegend: false,
      showHeaderBadge: true,
      showKpiStrip: true,
      showJoinFooter: true,
      valueUnit: '%',
      cornerRadius: 12,
      fontSize: 12,
      seriesCount: 1,
      seriesNames: ['نسبة التصويت', 'الربع السابق', 'الهدف'],
      options: [
        { id: 'ap1', label: 'أتمتة التقارير واللوحات التفاعلية', value: 46 },
        { id: 'ap2', label: 'تحسين تجربة المستخدم باللغة العربية', value: 28 },
        { id: 'ap3', label: 'بناء نماذج التنبؤ والمنحنيات الذكية', value: 17 },
        { id: 'ap4', label: 'توسيع التكامل مع الفرق عن بعد', value: 9 },
      ],
    },
  },
  {
    id: 'arabic_engagement_curve_rtl',
    name: 'Arabic Smooth Engagement Curve (RTL)',
    nameAr: 'منحنى تفاعل الجمهور والرضا (عربي RTL)',
    category: 'Arabic RTL',
    description: 'Dual smooth spline curves in Arabic RTL comparing pre- and post-session pulse.',
    descriptionAr: 'منحنيان انسيابيان باللغة العربية للمقارنة بين تفاعل البداية والنهاية.',
    config: {
      question: 'منحنى تفاعل الجمهور ومؤشر الفهم خلال المحاور',
      subtitle: 'مقارنة بين التفاعل المباشر والمعدل المرجعي عبر فقرات اللقاء',
      badgeText: 'منحنى التفاعل',
      joinPrompt: 'شارك تقييمك اللحظي عبر #WAVE-AR',
      viewMode: 'area_curve',
      isRtl: true,
      paletteId: 'cobalt_stage',
      smoothCurve: true,
      lineWidth: 3.2,
      areaOpacity: 0.24,
      showPoints: true,
      showValues: true,
      showGrid: true,
      showLegend: true,
      showHeaderBadge: true,
      showKpiStrip: true,
      showJoinFooter: true,
      valueUnit: '%',
      cornerRadius: 12,
      fontSize: 12,
      seriesCount: 2,
      seriesNames: ['الجلسة الحالية', 'المعدل المرجعي', 'الهدف'],
      options: [
        { id: 'ac1', label: 'المقدمة', value: 52, compareValue: 40 },
        { id: 'ac2', label: 'المحور 1', value: 76, compareValue: 55 },
        { id: 'ac3', label: 'العرض العملي', value: 94, compareValue: 64 },
        { id: 'ac4', label: 'التصويت', value: 89, compareValue: 70 },
        { id: 'ac5', label: 'النقاش', value: 92, compareValue: 68 },
      ],
    },
  },
];

export function createPollConfig(templateId = 'audience_pulse_curve'): PollConfig {
  const tpl =
    POLL_TEMPLATES.find((t) => t.id === templateId) ?? POLL_TEMPLATES[0];
  return {
    templateId: tpl.id,
    ...tpl.config,
    seriesNames: [...tpl.config.seriesNames] as [string, string, string],
    options: tpl.config.options.map((o) => ({ ...o })),
  };
}

export function resolvePollColors(config: PollConfig, theme: ThemeSpec): PollPalette {
  const base = POLL_PALETTES.find((p) => p.id === config.paletteId) ?? POLL_PALETTES[0];
  const resolved: PollPalette = {
    ...base,
    seriesColors: [...base.seriesColors],
  };

  if (config.paletteId === 'theme_auto') {
    const accent = theme.accent || '#7C3AED';
    resolved.primary = accent;
    resolved.textMain = theme.primaryText || '#0F172A';
    resolved.textMuted = theme.secondaryText || '#64748B';
    resolved.seriesColors = [accent, '#0EA5E9', '#10B981', '#F59E0B', '#EC4899', '#4F46E5'];
  }

  if (config.customAccent && /^#[0-9a-fA-F]{6}$/.test(config.customAccent)) {
    resolved.primary = config.customAccent;
    resolved.seriesColors[0] = config.customAccent;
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
    fill: opts.fill ?? '#7C3AED',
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

function computePollStats(config: PollConfig) {
  const vals = config.options.map((o) => o.value);
  const total = vals.reduce((a, b) => a + Math.max(0, b), 0);
  const avg = vals.length > 0 ? Math.round(total / vals.length) : 0;
  let peakIdx = 0;
  vals.forEach((v, idx) => {
    if (v > (vals[peakIdx] ?? -Infinity)) peakIdx = idx;
  });
  const peakOption = config.options[peakIdx];
  return {
    count: config.options.length,
    total,
    avg,
    peakLabel: peakOption?.label ?? '—',
    peakValue: peakOption?.value ?? 0,
  };
}

export function buildPollFromConfig(
  config: PollConfig,
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number,
  customNextId?: (prefix: string) => string
): SlideElement[] {
  const idGen = customNextId ?? nextId;
  const elements: SlideElement[] = [];
  let z = baseZ + 1;
  const nextZ = () => z++;

  const colors = resolvePollColors(config, theme);
  const w = Math.max(640, dims.width);
  const h = Math.max(400, dims.height);
  const padX = 44;
  const innerW = w - padX * 2;
  const rtl = config.isRtl;
  const textDir: 'rtl' | 'ltr' = rtl ? 'rtl' : 'ltr';
  const mainAlign: 'left' | 'right' = rtl ? 'right' : 'left';
  const oppAlign: 'left' | 'right' = rtl ? 'left' : 'right';

  if (colors.isDark) {
    elements.push(
      makeShape(idGen('poll_bg'), 0, 0, w, h, {
        shapeKind: 'rect',
        fill: colors.canvasBg,
        stroke: 'transparent',
        cornerRadius: 0,
        zIndex: nextZ(),
      })
    );
  }

  let curY = 28;

  // 1. Top Badge + Headline + Subtitle
  if (config.showHeaderBadge) {
    const badgeW = Math.min(180, Math.max(120, (config.badgeText?.length || 12) * 8 + 26));
    const badgeX = rtl ? padX + innerW - badgeW : padX;
    elements.push(
      makeShape(idGen('poll_badge'), badgeX, curY, badgeW, 28, {
        shapeKind: 'pill',
        fill: colors.primary,
        stroke: 'transparent',
        cornerRadius: 14,
        label: config.badgeText || (rtl ? 'استطلاع مباشر' : 'LIVE POLL'),
        labelColor: colors.isDark ? '#0F172A' : '#FFFFFF',
        labelSize: 10,
        zIndex: nextZ(),
      })
    );
    const titleX = rtl ? padX : padX + badgeW + 14;
    const titleW = innerW - badgeW - 14;
    elements.push(
      makeText(idGen('poll_q'), titleX, curY - 2, titleW, 32, config.question || 'Audience Poll', {
        fontFamily: theme.headingFont || 'DM Sans',
        fontSize: Math.min(24, Math.max(16, config.fontSize + 8)),
        fontWeight: '700',
        color: colors.textMain,
        align: mainAlign,
        textDirection: textDir,
        zIndex: nextZ(),
      })
    );
    curY += 34;
  } else {
    elements.push(
      makeText(idGen('poll_q_plain'), padX, curY, innerW, 32, config.question || 'Audience Poll', {
        fontFamily: theme.headingFont || 'DM Sans',
        fontSize: Math.min(24, Math.max(16, config.fontSize + 8)),
        fontWeight: '700',
        color: colors.textMain,
        align: mainAlign,
        textDirection: textDir,
        zIndex: nextZ(),
      })
    );
    curY += 34;
  }

  if (config.subtitle.trim()) {
    elements.push(
      makeText(idGen('poll_sub'), padX, curY, innerW, 20, config.subtitle, {
        fontFamily: theme.bodyFont || 'DM Sans',
        fontSize: Math.max(10, config.fontSize - 1),
        fontWeight: '400',
        color: colors.textMuted,
        align: mainAlign,
        textDirection: textDir,
        zIndex: nextZ(),
      })
    );
    curY += 26;
  } else {
    curY += 8;
  }

  // 2. KPI Summary Strip (Optional)
  if (config.showKpiStrip) {
    const stats = computePollStats(config);
    const suffix = config.valueUnit === '%' ? '%' : config.valueUnit === 'pts' ? ' pts' : '';
    const kpis = rtl
      ? [
          { lbl: 'الأعلى نتيجة', val: `${stats.peakValue}${suffix}`, accent: colors.primary },
          { lbl: 'الخيار المتصدر', val: stats.peakLabel.slice(0, 18), accent: colors.secondary },
          { lbl: 'المتوسط', val: `${stats.avg}${suffix}`, accent: colors.tertiary },
          { lbl: 'عدد النقاط / الخيارات', val: String(stats.count), accent: '#64748B' },
        ]
      : [
          { lbl: 'Peak Score', val: `${stats.peakValue}${suffix}`, accent: colors.primary },
          { lbl: 'Leading Option', val: stats.peakLabel.slice(0, 20), accent: colors.secondary },
          { lbl: 'Average', val: `${stats.avg}${suffix}`, accent: colors.tertiary },
          { lbl: config.viewMode.includes('curve') ? 'Data Points' : 'Total Sum', val: config.viewMode.includes('curve') ? String(stats.count) : `${stats.total}${suffix}`, accent: '#64748B' },
        ];

    const ordered = rtl ? [...kpis].reverse() : kpis;
    const gap = 12;
    const cardW = (innerW - gap * 3) / 4;
    const cardH = 50;

    ordered.forEach((k, idx) => {
      const kx = padX + idx * (cardW + gap);
      elements.push(
        makeShape(idGen('poll_kpi_bg'), kx, curY, cardW, cardH, {
          shapeKind: 'rounded',
          fill: colors.isDark ? colors.surface : colors.surfaceAlt,
          stroke: colors.border,
          strokeWidth: 1,
          cornerRadius: Math.min(12, config.cornerRadius),
          zIndex: nextZ(),
        })
      );
      elements.push(
        makeShape(idGen('poll_kpi_bar'), rtl ? kx + cardW - 5 : kx, curY + 8, 5, cardH - 16, {
          shapeKind: 'pill',
          fill: k.accent,
          stroke: 'transparent',
          cornerRadius: 3,
          zIndex: nextZ(),
        })
      );
      elements.push(
        makeText(idGen('poll_kpi_l'), kx + (rtl ? 10 : 14), curY + 7, cardW - 24, 14, k.lbl, {
          fontFamily: theme.bodyFont || 'DM Sans',
          fontSize: 9,
          fontWeight: '600',
          color: colors.textMuted,
          align: mainAlign,
          textDirection: textDir,
          zIndex: nextZ(),
        })
      );
      elements.push(
        makeText(idGen('poll_kpi_v'), kx + (rtl ? 10 : 14), curY + 23, cardW - 24, 22, k.val, {
          fontFamily: theme.headingFont || 'DM Sans',
          fontSize: 15,
          fontWeight: '700',
          color: colors.textMain,
          align: mainAlign,
          textDirection: textDir,
          zIndex: nextZ(),
        })
      );
    });
    curY += cardH + 14;
  }

  const footerH = config.showJoinFooter ? 34 : 18;
  const bodyH = Math.max(170, h - curY - footerH - 8);
  const unitSuffix = config.valueUnit === '%' ? '%' : config.valueUnit === 'pts' ? '' : '';

  // 3A. Ranked Horizontal Voting Bars
  if (config.viewMode === 'horizontal_bars') {
    const opts = config.options.slice(0, 7);
    const maxVal = Math.max(...opts.map((o) => o.value), 1);
    const sumVal = opts.reduce((a, o) => a + Math.max(0, o.value), 0) || 1;
    const rowGap = 10;
    const rowH = Math.max(38, Math.min(62, (bodyH - rowGap * Math.max(0, opts.length - 1)) / Math.max(1, opts.length)));

    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    opts.forEach((opt, idx) => {
      const ry = curY + idx * (rowH + rowGap);
      const barCol = opt.color || colors.seriesColors[idx % colors.seriesColors.length];
      const pctOfSum = Math.round((opt.value / sumVal) * 100);
      const isLeader = opt.value === maxVal && opts.length > 1;

      // Outer option card
      elements.push(
        makeShape(idGen('poll_opt_card'), padX, ry, innerW, rowH, {
          shapeKind: 'rounded',
          fill: colors.surface,
          stroke: isLeader ? barCol : colors.border,
          strokeWidth: isLeader ? 2 : 1,
          cornerRadius: Math.min(14, config.cornerRadius),
          zIndex: nextZ(),
        })
      );

      // Option Badge (A, B, C...)
      const badgeSize = Math.min(28, rowH - 12);
      const ltrX = rtl ? padX + innerW - badgeSize - 12 : padX + 12;
      elements.push(
        makeShape(idGen('poll_opt_ltr'), ltrX, ry + (rowH - badgeSize) / 2, badgeSize, badgeSize, {
          shapeKind: 'rounded',
          fill: barCol,
          stroke: 'transparent',
          cornerRadius: 8,
          label: letters[idx % letters.length],
          labelColor: colors.isDark ? '#0F172A' : '#FFFFFF',
          labelSize: 11,
          zIndex: nextZ(),
        })
      );

      // Track bar + fill inside right/middle portion
      const valW = 86;
      const trackAreaW = innerW - badgeSize - valW - 44;
      const trackX = rtl ? padX + valW + 16 : padX + badgeSize + 24;

      elements.push(
        makeText(idGen('poll_opt_lbl'), trackX, ry + 6, trackAreaW, 18, opt.label, {
          fontFamily: theme.bodyFont || 'DM Sans',
          fontSize: config.fontSize,
          fontWeight: isLeader ? '700' : '600',
          color: colors.textMain,
          align: mainAlign,
          textDirection: textDir,
          zIndex: nextZ(),
        })
      );

      const barTrackY = ry + rowH - 16;
      elements.push(
        makeShape(idGen('poll_opt_trk'), trackX, barTrackY, trackAreaW, 9, {
          shapeKind: 'pill',
          fill: colors.isDark ? '#334155' : '#E2E8F0',
          stroke: 'transparent',
          cornerRadius: 5,
          zIndex: nextZ(),
        })
      );

      const fillW = Math.max(10, (trackAreaW * Math.max(3, opt.value)) / maxVal);
      const fillX = rtl ? trackX + trackAreaW - fillW : trackX;
      elements.push(
        makeShape(idGen('poll_opt_fill'), fillX, barTrackY, fillW, 9, {
          shapeKind: 'pill',
          fill: barCol,
          stroke: 'transparent',
          cornerRadius: 5,
          zIndex: nextZ(),
        })
      );

      // Value readout
      if (config.showValues) {
        const valText =
          config.valueUnit === '%'
            ? `${opt.value}%`
            : `${opt.value} (${pctOfSum}%)`;
        const valX = rtl ? padX + 12 : padX + innerW - valW - 12;
        elements.push(
          makeText(idGen('poll_opt_val'), valX, ry + (rowH - 22) / 2, valW, 22, valText, {
            fontFamily: theme.headingFont || 'DM Sans',
            fontSize: Math.max(12, config.fontSize + 2),
            fontWeight: '700',
            color: isLeader ? barCol : colors.textMain,
            align: oppAlign,
            textDirection: 'ltr',
            zIndex: nextZ(),
          })
        );
      }
    });
  } else if (config.viewMode === 'qa_board') {
    // 3B. Live Q&A Upvote Leaderboard
    const qs = config.options.slice(0, 5);
    const gap = 10;
    const cardH = Math.max(48, Math.min(72, (bodyH - gap * Math.max(0, qs.length - 1)) / Math.max(1, qs.length)));

    qs.forEach((q, idx) => {
      const qy = curY + idx * (cardH + gap);
      const accentCol = q.color || colors.seriesColors[idx % colors.seriesColors.length];
      elements.push(
        makeShape(idGen('qa_card'), padX, qy, innerW, cardH, {
          shapeKind: 'rounded',
          fill: colors.surface,
          stroke: idx === 0 ? colors.primary : colors.border,
          strokeWidth: idx === 0 ? 2 : 1,
          cornerRadius: Math.min(14, config.cornerRadius),
          zIndex: nextZ(),
        })
      );

      // Upvote box
      const upW = 68;
      const upX = rtl ? padX + innerW - upW - 12 : padX + 12;
      elements.push(
        makeShape(idGen('qa_up'), upX, qy + 8, upW, cardH - 16, {
          shapeKind: 'rounded',
          fill: idx === 0 ? colors.primary : colors.surfaceAlt,
          stroke: colors.border,
          strokeWidth: 1,
          cornerRadius: 10,
          label: `▲ ${q.value}`,
          labelColor: idx === 0 ? (colors.isDark ? '#0F172A' : '#FFFFFF') : colors.textMain,
          labelSize: 12,
          zIndex: nextZ(),
        })
      );

      // Question text + author
      const tagW = q.badgeText ? 92 : 0;
      const bodyX = rtl ? padX + tagW + 16 : padX + upW + 24;
      const bodyW = innerW - upW - tagW - 44;

      elements.push(
        makeText(idGen('qa_txt'), bodyX, qy + 8, bodyW, cardH - 28, q.label, {
          fontFamily: theme.bodyFont || 'DM Sans',
          fontSize: config.fontSize,
          fontWeight: '600',
          color: colors.textMain,
          align: mainAlign,
          textDirection: textDir,
          zIndex: nextZ(),
        })
      );

      if (q.author) {
        elements.push(
          makeText(
            idGen('qa_auth'),
            bodyX,
            qy + cardH - 20,
            bodyW,
            16,
            rtl ? `طرح السؤال: ${q.author}` : `Submitted by ${q.author}`,
            {
              fontFamily: theme.bodyFont || 'DM Sans',
              fontSize: 9.5,
              fontWeight: '500',
              color: colors.textMuted,
              align: mainAlign,
              textDirection: textDir,
              zIndex: nextZ(),
            }
          )
        );
      }

      if (q.badgeText) {
        const tagX = rtl ? padX + 12 : padX + innerW - tagW - 12;
        elements.push(
          makeShape(idGen('qa_tag'), tagX, qy + (cardH - 24) / 2, tagW, 24, {
            shapeKind: 'pill',
            fill: accentCol,
            opacity: 0.16,
            stroke: accentCol,
            strokeWidth: 1,
            cornerRadius: 12,
            label: q.badgeText,
            labelColor: colors.isDark ? '#F8FAFC' : accentCol,
            labelSize: 9,
            zIndex: nextZ(),
          })
        );
      }
    });
  } else if (config.viewMode === 'pie_share') {
    // 3C. Pie Share Chart + Breakdown Cards
    const chartW = Math.round(innerW * 0.48);
    const listW = innerW - chartW - 18;
    const chartX = rtl ? padX + listW + 18 : padX;
    const listX = rtl ? padX : padX + chartW + 18;

    const pieChart: ChartElement = {
      id: idGen('poll_pie'),
      type: 'chart',
      chartType: 'pie',
      x: chartX,
      y: curY,
      width: chartW,
      height: bodyH,
      rotation: 0,
      opacity: 1,
      zIndex: nextZ(),
      title: rtl ? 'توزيع الحصص' : 'Share Distribution',
      labels: config.options.map((o) => o.label),
      series: config.options.map((o, idx) => ({
        name: o.label,
        color: o.color || colors.seriesColors[idx % colors.seriesColors.length],
        values: idx === 0 ? config.options.map((x) => x.value) : [o.value],
      })),
      showLegend: false,
      showGrid: false,
      backgroundColor: colors.surface,
      textColor: colors.textMain,
    };
    elements.push(pieChart);

    const opts = config.options.slice(0, 6);
    const totalSum = opts.reduce((a, o) => a + Math.max(0, o.value), 0) || 1;
    const gap = 10;
    const cardH = Math.max(36, Math.min(62, (bodyH - gap * Math.max(0, opts.length - 1)) / Math.max(1, opts.length)));

    opts.forEach((opt, idx) => {
      const cy = curY + idx * (cardH + gap);
      const col = opt.color || colors.seriesColors[idx % colors.seriesColors.length];
      const pct = Math.round((opt.value / totalSum) * 100);
      elements.push(
        makeShape(idGen('pie_card'), listX, cy, listW, cardH, {
          shapeKind: 'rounded',
          fill: colors.surface,
          stroke: colors.border,
          strokeWidth: 1,
          cornerRadius: Math.min(12, config.cornerRadius),
          zIndex: nextZ(),
        })
      );
      elements.push(
        makeShape(
          idGen('pie_dot'),
          rtl ? listX + listW - 22 : listX + 12,
          cy + (cardH - 12) / 2,
          12,
          12,
          {
            shapeKind: 'ellipse',
            fill: col,
            stroke: 'transparent',
            cornerRadius: 6,
            zIndex: nextZ(),
          }
        )
      );
      elements.push(
        makeText(
          idGen('pie_lbl'),
          rtl ? listX + 76 : listX + 32,
          cy + (cardH - 18) / 2,
          listW - 112,
          18,
          opt.label,
          {
            fontFamily: theme.bodyFont || 'DM Sans',
            fontSize: config.fontSize,
            fontWeight: '600',
            color: colors.textMain,
            align: mainAlign,
            textDirection: textDir,
            zIndex: nextZ(),
          }
        )
      );
      if (config.showValues) {
        elements.push(
          makeText(
            idGen('pie_val'),
            rtl ? listX + 12 : listX + listW - 72,
            cy + (cardH - 18) / 2,
            60,
            18,
            config.valueUnit === '%' ? `${opt.value}%` : `${pct}%`,
            {
              fontFamily: theme.headingFont || 'DM Sans',
              fontSize: config.fontSize + 1,
              fontWeight: '700',
              color: col,
              align: oppAlign,
              textDirection: 'ltr',
              zIndex: nextZ(),
            }
          )
        );
      }
    });
  } else {
    // 3D. Smooth Curves (area_curve, line_curve, bell_curve) or Vertical Bars
    const chartKind =
      config.viewMode === 'vertical_bars'
        ? 'bar'
        : config.viewMode === 'line_curve'
        ? 'line'
        : 'area';

    const labels = config.options.map((o) => o.label);
    const seriesList = [
      {
        name: config.seriesNames[0] || 'Series 1',
        color: colors.seriesColors[0],
        values: config.options.map((o) => o.value),
      },
    ];
    if (config.seriesCount >= 2) {
      seriesList.push({
        name: config.seriesNames[1] || 'Series 2',
        color: colors.seriesColors[1],
        values: config.options.map((o) => o.compareValue ?? Math.round(o.value * 0.72)),
      });
    }
    if (config.seriesCount >= 3) {
      seriesList.push({
        name: config.seriesNames[2] || 'Series 3',
        color: colors.seriesColors[2],
        values: config.options.map((o) => o.tertiaryValue ?? Math.round(o.value * 0.85)),
      });
    }

    const chartEl: ChartElement = {
      id: idGen('poll_chart'),
      type: 'chart',
      chartType: chartKind,
      x: padX,
      y: curY,
      width: innerW,
      height: bodyH,
      rotation: 0,
      opacity: 1,
      zIndex: nextZ(),
      title:
        chartKind === 'bar'
          ? rtl
            ? 'نتائج التصويت المباشر'
            : 'Live Poll Distribution'
          : rtl
          ? 'المنحنى التفاعلي للنتائج'
          : 'Response Curve & Trend',
      labels,
      series: seriesList,
      showLegend: config.showLegend || config.seriesCount > 1,
      showGrid: config.showGrid,
      smoothCurve: config.smoothCurve,
      lineWidth: config.lineWidth,
      showPoints: config.showPoints,
      showValues: config.showValues,
      areaOpacity: config.areaOpacity,
      valueSuffix: unitSuffix,
      backgroundColor: colors.surface,
      textColor: colors.textMain,
    };
    elements.push(chartEl);
  }

  // 4. Optional Join Footer Callout
  if (config.showJoinFooter && config.joinPrompt.trim()) {
    const fy = h - footerH;
    elements.push(
      makeShape(idGen('poll_ftr'), padX, fy, innerW, 24, {
        shapeKind: 'pill',
        fill: colors.isDark ? colors.surface : colors.surfaceAlt,
        stroke: colors.border,
        strokeWidth: 1,
        cornerRadius: 12,
        label: config.joinPrompt,
        labelColor: colors.textMuted,
        labelSize: 10,
        zIndex: nextZ(),
      })
    );
  }

  return elements;
}
