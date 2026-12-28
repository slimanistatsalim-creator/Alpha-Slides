import { nextId } from './templates';
import {
  ShapeElement,
  SlideDimensions,
  SlideElement,
  TableElement,
  TextElement,
  ThemeSpec,
} from './types';

export type StrategyLayoutStyle =
  | 'quadrant_2x2'
  | 'hub_and_spokes'
  | 'grid_3x2'
  | 'columns_4'
  | 'matrix_table';

export type StrategyCategory =
  | 'All'
  | 'SWOT & Posture'
  | 'Growth & Product'
  | 'Market & Macro'
  | 'Decision & Priority'
  | 'Arabic RTL';

export interface StrategyCardBlock {
  id: string;
  code: string;
  title: string;
  priorityTag: string;
  body: string; // newline-separated bullets
  color?: string;
  fillTint?: string;
}

export interface StrategyPalette {
  id: string;
  name: string;
  nameAr: string;
  canvasBg: string;
  cardBg: string;
  textMain: string;
  textMuted: string;
  borderNeutral: string;
  isDark?: boolean;
  cardAccents: string[];
  cardTints: string[];
}

export interface StrategyConfig {
  templateId: string;
  title: string;
  subtitle: string;
  badgeText: string;
  hubTitle: string;
  hubSubtitle: string;
  layoutStyle: StrategyLayoutStyle;
  isRtl: boolean;
  paletteId: string;
  customAccent?: string;
  cornerRadius: number;
  cardGap: number;
  borderWidth: number;
  fontSize: number;
  showHeaderBanner: boolean;
  showAxisLabels: boolean;
  xAxisLeft: string;
  xAxisRight: string;
  yAxisTop: string;
  yAxisBottom: string;
  showCodeBadges: boolean;
  showPriorityTags: boolean;
  showAccentStrip: boolean;
  cards: StrategyCardBlock[];
}

export interface StrategyTemplate {
  id: string;
  name: string;
  nameAr: string;
  category: Exclude<StrategyCategory, 'All'>;
  description: string;
  descriptionAr: string;
  config: Omit<StrategyConfig, 'templateId'>;
}

export const STRATEGY_PALETTES: StrategyPalette[] = [
  {
    id: 'semantic_classic',
    name: 'Semantic Classic',
    nameAr: 'ألوان استراتيجية مميزة',
    canvasBg: '#FFFFFF',
    cardBg: '#FFFFFF',
    textMain: '#0F172A',
    textMuted: '#475569',
    borderNeutral: '#CBD5E1',
    cardAccents: ['#10B981', '#EF4444', '#3B82F6', '#F59E0B', '#8B5CF6', '#0D9488'],
    cardTints: ['#ECFDF5', '#FEF2F2', '#EFF6FF', '#FFFBEB', '#F5F3FF', '#F0FDFA'],
  },
  {
    id: 'theme_auto',
    name: 'Slide Theme Auto',
    nameAr: 'ألوان العرض التلقائية',
    canvasBg: '#FFFFFF',
    cardBg: '#FFFFFF',
    textMain: '#0F172A',
    textMuted: '#64748B',
    borderNeutral: '#CBD5E1',
    cardAccents: ['#0284C7', '#0F766E', '#4F46E5', '#D97706', '#059669', '#E11D48'],
    cardTints: ['#F0F9FF', '#F0FDFA', '#EEF2FF', '#FFFBEB', '#ECFDF5', '#FFF1F2'],
  },
  {
    id: 'cobalt_consulting',
    name: 'Consulting Cobalt',
    nameAr: 'أزرق استشاري',
    canvasBg: '#FFFFFF',
    cardBg: '#FFFFFF',
    textMain: '#0F172A',
    textMuted: '#475569',
    borderNeutral: '#BFDBFE',
    cardAccents: ['#0B57D0', '#1D4ED8', '#0284C7', '#334155', '#0F766E', '#4338CA'],
    cardTints: ['#EFF6FF', '#DBEAFE', '#F0F9FF', '#F1F5F9', '#CCFBF1', '#E0E7FF'],
  },
  {
    id: 'emerald_forest',
    name: 'Emerald Strategy',
    nameAr: 'زمردي استراتيجي',
    canvasBg: '#FFFFFF',
    cardBg: '#FFFFFF',
    textMain: '#064E3B',
    textMuted: '#475569',
    borderNeutral: '#A7F3D0',
    cardAccents: ['#047857', '#0D9488', '#0284C7', '#65A30D', '#0F766E', '#059669'],
    cardTints: ['#ECFDF5', '#F0FDFA', '#F0F9FF', '#F7FEE7', '#CCFBF1', '#D1FAE5'],
  },
  {
    id: 'dark_executive',
    name: 'Executive Dark',
    nameAr: 'لوح استراتيجي داكن',
    canvasBg: '#0F172A',
    cardBg: '#1E293B',
    textMain: '#F8FAFC',
    textMuted: '#94A3B8',
    borderNeutral: '#334155',
    isDark: true,
    cardAccents: ['#34D399', '#FB7185', '#38BDF8', '#FBBF24', '#A78BFA', '#2DD4BF'],
    cardTints: ['#064E3B', '#4C0519', '#0C4A6E', '#451A03', '#2E1065', '#134E4A'],
  },
  {
    id: 'warm_editorial',
    name: 'Warm Terracotta',
    nameAr: 'دافئ احترافي',
    canvasBg: '#FFFFFF',
    cardBg: '#FFFFFF',
    textMain: '#1C1917',
    textMuted: '#57534E',
    borderNeutral: '#FED7AA',
    cardAccents: ['#C2410C', '#0F766E', '#B45309', '#9F1239', '#4338CA', '#0369A1'],
    cardTints: ['#FFF7ED', '#F0FDFA', '#FFFBEB', '#FFF1F2', '#EEF2FF', '#F0F9FF'],
  },
];

export const STRATEGY_TEMPLATES: StrategyTemplate[] = [
  {
    id: 'swot_classic',
    name: 'Classic 2x2 SWOT Analysis',
    nameAr: 'تحليل SWOT الكلاسيكي (2×2)',
    category: 'SWOT & Posture',
    description: 'Four color-coded SWOT quadrants balancing internal strengths/weaknesses & external forces.',
    descriptionAr: 'مصفوفة SWOT الرباعية الكلاسيكية لنقاط القوة والضعف والفرص والتهديدات.',
    config: {
      title: 'Strategic SWOT Analysis Matrix',
      subtitle: 'Internal capabilities vs. external market forces & strategic posture',
      badgeText: 'SWOT FRAMEWORK',
      hubTitle: 'Strategic Core',
      hubSubtitle: '2026–2028',
      layoutStyle: 'quadrant_2x2',
      isRtl: false,
      paletteId: 'semantic_classic',
      cornerRadius: 14,
      cardGap: 14,
      borderWidth: 2,
      fontSize: 12,
      showHeaderBanner: true,
      showAxisLabels: true,
      xAxisLeft: 'HELPFUL · POSITIVE',
      xAxisRight: 'HARMFUL · CHALLENGE',
      yAxisTop: 'INTERNAL',
      yAxisBottom: 'EXTERNAL',
      showCodeBadges: true,
      showPriorityTags: true,
      showAccentStrip: true,
      cards: [
        {
          id: 'sw1',
          code: 'S',
          title: 'STRENGTHS',
          priorityTag: 'Core Advantage',
          body: '• Differentiated IP & engineering speed\n• Strong 94% net customer retention\n• Lean unit economics across segments',
          color: '#10B981',
          fillTint: '#ECFDF5',
        },
        {
          id: 'sw2',
          code: 'W',
          title: 'WEAKNESSES',
          priorityTag: 'Fix Priority',
          body: '• Longer enterprise onboarding cycle\n• Manual legacy data migration steps\n• Limited partner ecosystem coverage',
          color: '#EF4444',
          fillTint: '#FEF2F2',
        },
        {
          id: 'sw3',
          code: 'O',
          title: 'OPPORTUNITIES',
          priorityTag: 'High Upside',
          body: '• AI-assisted workflow automation demand\n• Regional RTL & multilingual expansion\n• Mid-market self-serve tier launch',
          color: '#3B82F6',
          fillTint: '#EFF6FF',
        },
        {
          id: 'sw4',
          code: 'T',
          title: 'THREATS',
          priorityTag: 'Monitor Risk',
          body: '• Commoditized low-cost competitors\n• Shifting data residency regulations\n• Macro IT budget consolidation',
          color: '#F59E0B',
          fillTint: '#FFFBEB',
        },
      ],
    },
  },
  {
    id: 'tows_action_matrix',
    name: 'TOWS Strategic Action Matrix',
    nameAr: 'مصفوفة TOWS لتحويل SWOT إلى قرارات',
    category: 'SWOT & Posture',
    description: 'Action-oriented SO, WO, ST, WT strategy pairs bridging analysis into execution.',
    descriptionAr: 'تحويل عناصر SWOT إلى استراتيجيات هجومية وعلاجية ودفاعية وتقليص مخاطر.',
    config: {
      title: 'TOWS Strategic Action Matrix',
      subtitle: 'Converting SWOT insights into concrete SO, WO, ST & WT strategic initiatives',
      badgeText: 'TOWS ACTIONS',
      hubTitle: 'Action Plan',
      hubSubtitle: 'Execution',
      layoutStyle: 'quadrant_2x2',
      isRtl: false,
      paletteId: 'cobalt_consulting',
      cornerRadius: 12,
      cardGap: 14,
      borderWidth: 2,
      fontSize: 12,
      showHeaderBanner: true,
      showAxisLabels: true,
      xAxisLeft: 'OPPORTUNITIES',
      xAxisRight: 'THREATS',
      yAxisTop: 'STRENGTHS',
      yAxisBottom: 'WEAKNESSES',
      showCodeBadges: true,
      showPriorityTags: true,
      showAccentStrip: true,
      cards: [
        {
          id: 'tw1',
          code: 'SO',
          title: 'SO · Maxi-Maxi Growth',
          priorityTag: 'Aggressive',
          body: '• Pair AI engine strength with MENA expansion\n• Bundle top-retained modules into enterprise suite',
        },
        {
          id: 'tw2',
          code: 'ST',
          title: 'ST · Maxi-Mini Defense',
          priorityTag: 'Defensive',
          body: '• Leverage security & speed vs. low-cost rivals\n• Lock multi-year contracts before renewal cycle',
        },
        {
          id: 'tw3',
          code: 'WO',
          title: 'WO · Mini-Maxi Turnaround',
          priorityTag: 'Transform',
          body: '• Automate self-serve onboarding to unlock SMBs\n• Build partner-certified migration playbooks',
        },
        {
          id: 'tw4',
          code: 'WT',
          title: 'WT · Mini-Mini Mitigation',
          priorityTag: 'Guardrail',
          body: '• Retire low-margin legacy connectors\n• Pre-certify regional SOC2 / GDPR compliance',
        },
      ],
    },
  },
  {
    id: 'swot_hub_strategy',
    name: 'SWOT Strategic Core Hub',
    nameAr: 'SWOT بنواة استراتيجية مركزية',
    category: 'SWOT & Posture',
    description: 'Central Strategic Vision hub anchored cleanly between the four SWOT dimensions.',
    descriptionAr: 'تصميم يربط أربعة أرباع SWOT بنواة الرؤية الاستراتيجية في المنتصف.',
    config: {
      title: 'Unified SWOT & Strategic Core Model',
      subtitle: 'Linking internal posture and external momentum directly to our 3-year north star',
      badgeText: 'HUB MATRIX',
      hubTitle: 'North Star',
      hubSubtitle: 'Market Lead',
      layoutStyle: 'hub_and_spokes',
      isRtl: false,
      paletteId: 'semantic_classic',
      cornerRadius: 14,
      cardGap: 14,
      borderWidth: 2,
      fontSize: 11,
      showHeaderBanner: true,
      showAxisLabels: false,
      xAxisLeft: '',
      xAxisRight: '',
      yAxisTop: '',
      yAxisBottom: '',
      showCodeBadges: true,
      showPriorityTags: true,
      showAccentStrip: true,
      cards: [
        {
          id: 'sh1',
          code: 'S',
          title: 'Strengths',
          priorityTag: '+94% NRR',
          body: '• Proprietary automation core\n• Deep vertical domain expertise',
        },
        {
          id: 'sh2',
          code: 'W',
          title: 'Weaknesses',
          priorityTag: 'Address Q3',
          body: '• Narrow channel partner coverage\n• Complex multi-tenant setup UX',
        },
        {
          id: 'sh3',
          code: 'O',
          title: 'Opportunities',
          priorityTag: '$40M TAM',
          body: '• Adjacent regulated industries\n• Cross-sell analytics add-on',
        },
        {
          id: 'sh4',
          code: 'T',
          title: 'Threats',
          priorityTag: 'Mitigate',
          body: '• Platform bundling by incumbents\n• Tightening procurement reviews',
        },
      ],
    },
  },
  {
    id: 'bcg_growth_share',
    name: 'BCG Growth-Share Matrix',
    nameAr: 'مصفوفة BCG للنمو والحصة السوقية',
    category: 'Growth & Product',
    description: 'Portfolio strategy grid classifying Stars, Question Marks, Cash Cows & Pets/Dogs.',
    descriptionAr: 'تقييم محفظة المنتجات والوحدات: النجوم، علامات الاستفهام، الأبقار الحلوب، والتصفية.',
    config: {
      title: 'BCG Portfolio Growth-Share Matrix',
      subtitle: 'Capital allocation framework across market growth rate and relative market share',
      badgeText: 'BCG MATRIX',
      hubTitle: 'Portfolio',
      hubSubtitle: 'Capital Mix',
      layoutStyle: 'quadrant_2x2',
      isRtl: false,
      paletteId: 'emerald_forest',
      cornerRadius: 14,
      cardGap: 14,
      borderWidth: 2,
      fontSize: 12,
      showHeaderBanner: true,
      showAxisLabels: true,
      xAxisLeft: 'HIGH RELATIVE SHARE',
      xAxisRight: 'LOW RELATIVE SHARE',
      yAxisTop: 'HIGH GROWTH',
      yAxisBottom: 'LOW GROWTH',
      showCodeBadges: true,
      showPriorityTags: true,
      showAccentStrip: true,
      cards: [
        {
          id: 'bcg1',
          code: '★',
          title: 'STARS · Invest & Scale',
          priorityTag: '42% Rev',
          body: '• AI Studio Cloud Suite\n• Real-Time Analytics Engine\n• Reinvest profits to defend share',
        },
        {
          id: 'bcg2',
          code: '?',
          title: 'QUESTION MARKS · Bet Selectively',
          priorityTag: '18% Rev',
          body: '• Interactive Video Generator\n• Mobile Field Companion\n• Validate PMF before heavy capex',
        },
        {
          id: 'bcg3',
          code: '$',
          title: 'CASH COWS · Harvest Margin',
          priorityTag: '35% Rev',
          body: '• Core Enterprise Licensing\n• Managed Support Contracts\n• Fund Stars and new R&D bets',
        },
        {
          id: 'bcg4',
          code: '○',
          title: 'PETS / SUNSET · Streamline',
          priorityTag: '5% Rev',
          body: '• Legacy On-Prem Exporter\n• Single-Seat Desktop Plugin\n• Automate maintenance or retire',
        },
      ],
    },
  },
  {
    id: 'ansoff_growth',
    name: 'Ansoff Product-Market Matrix',
    nameAr: 'مصفوفة أنسوف للنمو والتوسع',
    category: 'Growth & Product',
    description: 'Four expansion vectors across existing vs. new products and existing vs. new markets.',
    descriptionAr: 'استراتيجيات النمو الأربع: اختراق السوق، تطوير المنتج، فتح أسواق جديدة، والتنويع.',
    config: {
      title: 'Ansoff Product-Market Expansion Matrix',
      subtitle: 'Evaluating growth risk & investment across four expansion pathways',
      badgeText: 'ANSOFF GROWTH',
      hubTitle: 'Growth Mix',
      hubSubtitle: '4 Vectors',
      layoutStyle: 'quadrant_2x2',
      isRtl: false,
      paletteId: 'cobalt_consulting',
      cornerRadius: 12,
      cardGap: 14,
      borderWidth: 2,
      fontSize: 12,
      showHeaderBanner: true,
      showAxisLabels: true,
      xAxisLeft: 'EXISTING PRODUCTS',
      xAxisRight: 'NEW PRODUCTS',
      yAxisTop: 'EXISTING MARKETS',
      yAxisBottom: 'NEW MARKETS',
      showCodeBadges: true,
      showPriorityTags: true,
      showAccentStrip: true,
      cards: [
        {
          id: 'an1',
          code: '1',
          title: 'Market Penetration',
          priorityTag: 'Low Risk',
          body: '• Upsell higher seat tiers to active accounts\n• Reduce churn with lifecycle triggers',
        },
        {
          id: 'an2',
          code: '2',
          title: 'Product Development',
          priorityTag: 'Medium Risk',
          body: '• Ship native Gantt & Curve Studios\n• Launch automated compliance packs',
        },
        {
          id: 'an3',
          code: '3',
          title: 'Market Development',
          priorityTag: 'Medium Risk',
          body: '• Enter GCC & MENA Arabic enterprise accounts\n• Launch university & EdTech channel',
        },
        {
          id: 'an4',
          code: '4',
          title: 'Diversification',
          priorityTag: 'High Risk',
          body: '• Embedded white-label OEM SDK\n• Adjacent AI video production platform',
        },
      ],
    },
  },
  {
    id: 'eisenhower_priority',
    name: 'Eisenhower Urgency/Importance Matrix',
    nameAr: 'مصفوفة أيزنهاور للأولويات',
    category: 'Decision & Priority',
    description: 'Executive time & initiative triage into Do, Schedule, Delegate, and Eliminate.',
    descriptionAr: 'تصنيف المهام والمبادرات حسب الأهمية والاستعجال: نفذ فوراً، جدول، فوض، احذف.',
    config: {
      title: 'Eisenhower Strategic Priority Matrix',
      subtitle: 'Triage initiatives by strategic importance and execution urgency',
      badgeText: 'PRIORITY 2×2',
      hubTitle: 'Focus',
      hubSubtitle: 'Triage',
      layoutStyle: 'quadrant_2x2',
      isRtl: false,
      paletteId: 'warm_editorial',
      cornerRadius: 14,
      cardGap: 14,
      borderWidth: 2,
      fontSize: 12,
      showHeaderBanner: true,
      showAxisLabels: true,
      xAxisLeft: 'URGENT',
      xAxisRight: 'NOT URGENT',
      yAxisTop: 'IMPORTANT',
      yAxisBottom: 'LOW IMPORTANCE',
      showCodeBadges: true,
      showPriorityTags: true,
      showAccentStrip: true,
      cards: [
        {
          id: 'ei1',
          code: 'DO',
          title: 'Do First · Critical Now',
          priorityTag: 'P0 Focus',
          body: '• Close Q3 anchor enterprise renewals\n• Patch production latency bottleneck',
        },
        {
          id: 'ei2',
          code: 'PLAN',
          title: 'Schedule · Strategic Bets',
          priorityTag: 'High Value',
          body: '• Executive leadership offsites\n• Architecture refactoring for scale',
        },
        {
          id: 'ei3',
          code: 'DEL',
          title: 'Delegate · Operationalize',
          priorityTag: 'Automate',
          body: '• Weekly status rollup formatting\n• Routine Tier-1 onboarding tickets',
        },
        {
          id: 'ei4',
          code: 'DROP',
          title: 'Eliminate · Low Impact',
          priorityTag: 'Stop Doing',
          body: '• Unscoped custom one-off reports\n• Low-ROI vanity social campaigns',
        },
      ],
    },
  },
  {
    id: 'impact_effort_2x2',
    name: 'Impact vs. Effort Roadmap Grid',
    nameAr: 'مصفوفة الأثر مقابل الجهد',
    category: 'Decision & Priority',
    description: 'Product & transformation prioritization balancing business value against delivery cost.',
    descriptionAr: 'تحديد المكاسب السريعة والمشاريع الكبرى عبر مقارنة العائد الاستراتيجي بتكلفة التنفيذ.',
    config: {
      title: 'Impact vs. Effort Prioritization Matrix',
      subtitle: 'Sequencing quick wins before heavy capital initiatives',
      badgeText: 'VALUE / EFFORT',
      hubTitle: 'ROI Mix',
      hubSubtitle: 'Sequencing',
      layoutStyle: 'quadrant_2x2',
      isRtl: false,
      paletteId: 'semantic_classic',
      cornerRadius: 12,
      cardGap: 14,
      borderWidth: 2,
      fontSize: 12,
      showHeaderBanner: true,
      showAxisLabels: true,
      xAxisLeft: 'LOW EFFORT',
      xAxisRight: 'HIGH EFFORT',
      yAxisTop: 'HIGH IMPACT',
      yAxisBottom: 'LOW IMPACT',
      showCodeBadges: true,
      showPriorityTags: true,
      showAccentStrip: true,
      cards: [
        {
          id: 'ie1',
          code: 'QW',
          title: 'Quick Wins · Ship Immediately',
          priorityTag: 'High ROI',
          body: '• Template packs for existing add-ins\n• Interactive hover tooltips & shortcuts',
        },
        {
          id: 'ie2',
          code: 'MP',
          title: 'Major Projects · Plan Milestones',
          priorityTag: 'Strategic',
          body: '• Real-time multiplayer collaboration\n• Multi-region cloud failover',
        },
        {
          id: 'ie3',
          code: 'FI',
          title: 'Fill-Ins · Opportunistic',
          priorityTag: 'Backlog',
          body: '• Minor icon set refinements\n• Secondary theme color variants',
        },
        {
          id: 'ie4',
          code: 'AV',
          title: 'Avoid · Time Sinks',
          priorityTag: 'Defer',
          body: '• Bespoke single-customer legacy UI\n• High-cost low-adoption connectors',
        },
      ],
    },
  },
  {
    id: 'pestel_6_factors',
    name: 'PESTEL 6-Factor Macro Analysis',
    nameAr: 'تحليل PESTEL السداسي للبيئة الكلية',
    category: 'Market & Macro',
    description: 'Comprehensive 3x2 grid covering Political, Economic, Social, Tech, Environmental & Legal.',
    descriptionAr: 'تقييم شامل للعوامل السياسية والاقتصادية والاجتماعية والتقنية والبيئية والقانونية.',
    config: {
      title: 'PESTEL Macro-Environment Assessment',
      subtitle: 'Six external macro drivers shaping market entry and 5-year resilience',
      badgeText: 'PESTEL 6-GRID',
      hubTitle: 'Macro',
      hubSubtitle: 'External',
      layoutStyle: 'grid_3x2',
      isRtl: false,
      paletteId: 'semantic_classic',
      cornerRadius: 12,
      cardGap: 12,
      borderWidth: 2,
      fontSize: 11,
      showHeaderBanner: true,
      showAxisLabels: false,
      xAxisLeft: '',
      xAxisRight: '',
      yAxisTop: '',
      yAxisBottom: '',
      showCodeBadges: true,
      showPriorityTags: true,
      showAccentStrip: true,
      cards: [
        { id: 'pe1', code: 'P', title: 'Political', priorityTag: 'Medium', body: '• Public-sector digital mandates\n• Cross-border trade agreements' },
        { id: 'pe2', code: 'E', title: 'Economic', priorityTag: 'High', body: '• Enterprise SaaS budget scrutiny\n• FX rate stability in target regions' },
        { id: 'pe3', code: 'S', title: 'Social', priorityTag: 'High', body: '• Hybrid asynchronous presentation habits\n• Rising multilingual visual expectations' },
        { id: 'pe4', code: 'T', title: 'Technological', priorityTag: 'Critical', body: '• Multimodal AI media generation\n• Browser-native WebGPU & SVG speed' },
        { id: 'pe5', code: 'E', title: 'Environmental', priorityTag: 'Low', body: '• Green cloud carbon disclosures\n• Paperless event & summit workflows' },
        { id: 'pe6', code: 'L', title: 'Legal', priorityTag: 'High', body: '• AI copyright & attribution standards\n• GDPR / regional data residency' },
      ],
    },
  },
  {
    id: 'porters_five_forces',
    name: "Porter's Five Forces Industry Map",
    nameAr: 'قوى بورتر الخمس لتحليل المنافسة',
    category: 'Market & Macro',
    description: 'Central competitive rivalry hub surrounded by Supplier, Buyer, Substitutes & Entrant forces.',
    descriptionAr: 'تحليل حدة المنافسة وقوة الموردين والمشترين والبدائل والداخلين الجدد.',
    config: {
      title: "Porter's Five Forces Industry Structure",
      subtitle: 'Structural attractiveness & margin defense drivers across competitive forces',
      badgeText: '5 FORCES',
      hubTitle: 'Competitive Rivalry',
      hubSubtitle: 'High Intensity',
      layoutStyle: 'hub_and_spokes',
      isRtl: false,
      paletteId: 'cobalt_consulting',
      cornerRadius: 12,
      cardGap: 14,
      borderWidth: 2,
      fontSize: 11,
      showHeaderBanner: true,
      showAxisLabels: false,
      xAxisLeft: '',
      xAxisRight: '',
      yAxisTop: '',
      yAxisBottom: '',
      showCodeBadges: true,
      showPriorityTags: true,
      showAccentStrip: true,
      cards: [
        { id: 'pf1', code: 'F1', title: 'Threat of New Entrants', priorityTag: 'Moderate', body: '• Low AI wrapper barrier\n• Deep workflow lock-in protects core' },
        { id: 'pf2', code: 'F2', title: 'Bargaining Power of Buyers', priorityTag: 'High', body: '• Consolidated procurement teams\n• Multi-vendor RFP price sensitivity' },
        { id: 'pf3', code: 'F3', title: 'Bargaining Power of Suppliers', priorityTag: 'Moderate', body: '• Foundation model & cloud API costs\n• Mitigated via multi-model routing' },
        { id: 'pf4', code: 'F4', title: 'Threat of Substitutes', priorityTag: 'Medium', body: '• Legacy slide suites & static docs\n• Outpaced by interactive outputs' },
      ],
    },
  },
  {
    id: 'blue_ocean_errc',
    name: 'Blue Ocean ERRC 4-Action Grid',
    nameAr: 'مصفوفة المحيط الأزرق (ERRC)',
    category: 'Growth & Product',
    description: 'Four vertical strategy pillars: Eliminate, Reduce, Raise, and Create new buyer value.',
    descriptionAr: 'تحديد ما يجب حذفه أو تقليصه أو رفعه أو ابتكاره لخلق سوق جديد خالٍ من المنافسة.',
    config: {
      title: 'Blue Ocean Strategy — ERRC 4-Action Grid',
      subtitle: 'Breaking the value-cost trade-off to unlock uncontested market space',
      badgeText: 'BLUE OCEAN',
      hubTitle: 'Value Curve',
      hubSubtitle: 'Differentiation',
      layoutStyle: 'columns_4',
      isRtl: false,
      paletteId: 'emerald_forest',
      cornerRadius: 12,
      cardGap: 12,
      borderWidth: 2,
      fontSize: 11,
      showHeaderBanner: true,
      showAxisLabels: false,
      xAxisLeft: '',
      xAxisRight: '',
      yAxisTop: '',
      yAxisBottom: '',
      showCodeBadges: true,
      showPriorityTags: true,
      showAccentStrip: true,
      cards: [
        { id: 'bo1', code: 'EL', title: 'ELIMINATE', priorityTag: 'Cut Waste', body: '• Manual slide formatting\n• Complex desktop installers\n• Disconnected file versions' },
        { id: 'bo2', code: 'RD', title: 'REDUCE', priorityTag: 'Simplify', body: '• Template setup clicks\n• Time-to-first-chart\n• External agency dependency' },
        { id: 'bo3', code: 'RS', title: 'RAISE', priorityTag: 'Elevate', body: '• Interactive visual fidelity\n• Native RTL bilingual support\n• Real-time data accuracy' },
        { id: 'bo4', code: 'CR', title: 'CREATE', priorityTag: 'Innovate', body: '• One-click video narration\n• Live poll & curve studios\n• Instant boardroom packs' },
      ],
    },
  },
  {
    id: 'mckinsey_7s',
    name: 'McKinsey Organizational Matrix',
    nameAr: 'نموذج ماكينزي لتناغم المؤسسة',
    category: 'Market & Macro',
    description: 'Six organizational alignment levers: Strategy, Structure, Systems, Style, Staff & Skills.',
    descriptionAr: 'تقييم التناغم المؤسسي عبر الاستراتيجية والهيكل والأنظمة وأسلوب القيادة والكفاءات.',
    config: {
      title: 'Organizational Alignment Diagnostic Grid',
      subtitle: 'Hard S levers (Strategy, Structure, Systems) & Soft S capabilities',
      badgeText: 'ORG ALIGNMENT',
      hubTitle: 'Shared Values',
      hubSubtitle: 'Culture Core',
      layoutStyle: 'grid_3x2',
      isRtl: false,
      paletteId: 'cobalt_consulting',
      cornerRadius: 12,
      cardGap: 12,
      borderWidth: 2,
      fontSize: 11,
      showHeaderBanner: true,
      showAxisLabels: false,
      xAxisLeft: '',
      xAxisRight: '',
      yAxisTop: '',
      yAxisBottom: '',
      showCodeBadges: true,
      showPriorityTags: true,
      showAccentStrip: true,
      cards: [
        { id: 'mk1', code: 'S1', title: 'Strategy', priorityTag: 'Aligned', body: '• Clear 3-year product-led enterprise plan' },
        { id: 'mk2', code: 'S2', title: 'Structure', priorityTag: 'Evolving', body: '• Autonomous cross-functional pods' },
        { id: 'mk3', code: 'S3', title: 'Systems', priorityTag: 'Modern', body: '• Automated CI/CD & live telemetry' },
        { id: 'mk4', code: 'S4', title: 'Style & Leadership', priorityTag: 'Strong', body: '• Transparent OKRs & rapid experimentation' },
        { id: 'mk5', code: 'S5', title: 'Staff & Talent', priorityTag: 'Scaling', body: '• Senior AI & design systems hiring' },
        { id: 'mk6', code: 'S6', title: 'Skills & Craft', priorityTag: 'High', body: '• Full-stack engineering & UX rigor' },
      ],
    },
  },
  {
    id: 'swot_dark_boardroom',
    name: 'Dark Executive Boardroom SWOT',
    nameAr: 'تحليل SWOT داكن للعرض التنفيذي',
    category: 'SWOT & Posture',
    description: 'High-contrast dark slate boardroom SWOT grid built for investor & keynote decks.',
    descriptionAr: 'مصفوفة SWOT داكنة عالية التباين مخصصة للعروض القيادية والمستثمرين.',
    config: {
      title: 'Executive Boardroom SWOT Brief',
      subtitle: 'H2 strategic posture & competitive defense summary',
      badgeText: 'BOARD BRIEF',
      hubTitle: '2026 Mandate',
      hubSubtitle: 'Scale & Margin',
      layoutStyle: 'quadrant_2x2',
      isRtl: false,
      paletteId: 'dark_executive',
      cornerRadius: 14,
      cardGap: 14,
      borderWidth: 2,
      fontSize: 12,
      showHeaderBanner: true,
      showAxisLabels: true,
      xAxisLeft: 'VALUE DRIVERS',
      xAxisRight: 'RISK VECTORS',
      yAxisTop: 'INTERNAL',
      yAxisBottom: 'EXTERNAL',
      showCodeBadges: true,
      showPriorityTags: true,
      showAccentStrip: true,
      cards: [
        { id: 'dk1', code: 'S', title: 'STRENGTHS', priorityTag: 'Moat', body: '• 3x faster delivery cycle\n• High gross margin profile' },
        { id: 'dk2', code: 'W', title: 'WEAKNESSES', priorityTag: 'Focus', body: '• APAC regional presence\n• Long enterprise security review' },
        { id: 'dk3', code: 'O', title: 'OPPORTUNITIES', priorityTag: '2.4x Growth', body: '• Fortune 500 expansion wave\n• Strategic API partnerships' },
        { id: 'dk4', code: 'T', title: 'THREATS', priorityTag: 'Hedge', body: '• Price pressure at low end\n• Regulatory compliance shifts' },
      ],
    },
  },
  {
    id: 'arabic_swot_rtl',
    name: 'Arabic Executive SWOT Matrix (RTL)',
    nameAr: 'تحليل SWOT الاستراتيجي المتكامل (عربي RTL)',
    category: 'Arabic RTL',
    description: 'Full Arabic RTL SWOT matrix with semantic color cards and priority labels.',
    descriptionAr: 'مصفوفة SWOT عربية كاملة من اليمين إلى اليسار مع مؤشرات الأولوية وبطاقات ملونة.',
    config: {
      title: 'التحليل الاستراتيجي الشامل (مصفوفة SWOT)',
      subtitle: 'تقييم العوامل الداخلية والبيئة الخارجية لصياغة التوجهات المستقبلية',
      badgeText: 'تحليل SWOT',
      hubTitle: 'الهدف الاستراتيجي',
      hubSubtitle: 'التحول والنمو',
      layoutStyle: 'quadrant_2x2',
      isRtl: true,
      paletteId: 'semantic_classic',
      cornerRadius: 14,
      cardGap: 14,
      borderWidth: 2,
      fontSize: 12,
      showHeaderBanner: true,
      showAxisLabels: true,
      xAxisLeft: 'عوامل مساعدة',
      xAxisRight: 'عوامل ضاغطة',
      yAxisTop: 'البيئة الداخلية',
      yAxisBottom: 'البيئة الخارجية',
      showCodeBadges: true,
      showPriorityTags: true,
      showAccentStrip: true,
      cards: [
        {
          id: 'as1',
          code: 'ق',
          title: 'نقاط القوة',
          priorityTag: 'ميزة تنافسية',
          body: '• كفاءة تقنية عالية وسرعة في الإنجاز\n• ولاء العملاء واستقرار الإيرادات\n• فريق عمل متكامل الخبرات',
          color: '#10B981',
          fillTint: '#ECFDF5',
        },
        {
          id: 'as2',
          code: 'ض',
          title: 'نقاط الضعف',
          priorityTag: 'أولوية تحسين',
          body: '• طول دورة تأهيل العملاء الجدد\n• الحاجة لتوسيع شبكة الشركاء\n• محدودية الأتمتة في بعض التقارير',
          color: '#EF4444',
          fillTint: '#FEF2F2',
        },
        {
          id: 'as3',
          code: 'ف',
          title: 'الفرص المتاحة',
          priorityTag: 'نمو مرتفع',
          body: '• تسارع التحول الرقمي والذكاء الاصطناعي\n• التوسع في الأسواق الإقليمية\n• إطلاق باقات مؤسسية متخصصة',
          color: '#3B82F6',
          fillTint: '#EFF6FF',
        },
        {
          id: 'as4',
          code: 'ت',
          title: 'التحديات والمخاطر',
          priorityTag: 'مراقبة مستمرة',
          body: '• دخول منافسين بأسعار منخفضة\n• تغير اللوائح التنظيمية للبيانات\n• تباطؤ قرارات الشراء المؤسسي',
          color: '#F59E0B',
          fillTint: '#FFFBEB',
        },
      ],
    },
  },
  {
    id: 'arabic_pestel_rtl',
    name: 'Arabic PESTEL 6-Factor Grid (RTL)',
    nameAr: 'مصفوفة تحليل البيئة الكلية PESTEL (عربي RTL)',
    category: 'Arabic RTL',
    description: '6-card Arabic RTL PESTEL macro assessment grid cleanly aligned right-to-left.',
    descriptionAr: 'نموذج عربي سداسي لتحليل البيئة السياسية والاقتصادية والاجتماعية والتقنية والبيئية والقانونية.',
    config: {
      title: 'تحليل البيئة الكلية للمشروع (PESTEL)',
      subtitle: 'دراسة القوى الست المؤثرة في استدامة النمو والقدرة التنافسية',
      badgeText: 'تحليل PESTEL',
      hubTitle: 'البيئة الكلية',
      hubSubtitle: '6 أبعاد',
      layoutStyle: 'grid_3x2',
      isRtl: true,
      paletteId: 'cobalt_consulting',
      cornerRadius: 12,
      cardGap: 12,
      borderWidth: 2,
      fontSize: 11,
      showHeaderBanner: true,
      showAxisLabels: false,
      xAxisLeft: '',
      xAxisRight: '',
      yAxisTop: '',
      yAxisBottom: '',
      showCodeBadges: true,
      showPriorityTags: true,
      showAccentStrip: true,
      cards: [
        { id: 'ap1', code: 'P', title: 'العوامل السياسية', priorityTag: 'متوسط', body: '• برامج الدعم الحكومي للتحول الرقمي\n• الاستقرار التشريعي والتسهيلات' },
        { id: 'ap2', code: 'E', title: 'العوامل الاقتصادية', priorityTag: 'مرتفع', body: '• مستويات الإنفاق المؤسسي على التقنية\n• تقلبات التكلفة وسلاسل الإمداد' },
        { id: 'ap3', code: 'S', title: 'العوامل الاجتماعية', priorityTag: 'مرتفع', body: '• تحول ثقافة العمل المرن وعن بعد\n• طلب متزايد على المحتوى العربي' },
        { id: 'ap4', code: 'T', title: 'العوامل التقنية', priorityTag: 'حرج', body: '• انتشار حلول الذكاء التوليدي\n• تطور واجهات الويب التفاعلية' },
        { id: 'ap5', code: 'E', title: 'العوامل البيئية', priorityTag: 'منخفض', body: '• التوجه نحو العمل اللاورقي المستدام\n• كفاءة استهلاك الطاقة السحابية' },
        { id: 'ap6', code: 'L', title: 'العوامل القانونية', priorityTag: 'مرتفع', body: '• قوانين حماية البيانات الشخصية\n• حقوق الملكية الفكرية والتراخيص' },
      ],
    },
  },
];

export function createStrategyConfig(templateId = 'swot_classic'): StrategyConfig {
  const tpl =
    STRATEGY_TEMPLATES.find((t) => t.id === templateId) ?? STRATEGY_TEMPLATES[0];
  return {
    templateId: tpl.id,
    ...tpl.config,
    cards: tpl.config.cards.map((c) => ({ ...c })),
  };
}

export function resolveStrategyPalette(
  config: StrategyConfig,
  theme: ThemeSpec
): StrategyPalette {
  const base =
    STRATEGY_PALETTES.find((p) => p.id === config.paletteId) ?? STRATEGY_PALETTES[0];
  const resolved: StrategyPalette = {
    ...base,
    cardAccents: [...base.cardAccents],
    cardTints: [...base.cardTints],
  };

  if (config.paletteId === 'theme_auto') {
    const accent = theme.accent || '#0284C7';
    resolved.textMain = theme.primaryText || '#0F172A';
    resolved.textMuted = theme.secondaryText || '#64748B';
    resolved.cardAccents[0] = accent;
  }

  if (config.customAccent && /^#[0-9a-fA-F]{6}$/.test(config.customAccent)) {
    resolved.cardAccents[0] = config.customAccent;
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
    fill: opts.fill ?? '#EFF6FF',
    stroke: opts.stroke ?? '#3B82F6',
    strokeWidth: opts.strokeWidth ?? 1,
    cornerRadius: opts.cornerRadius ?? 12,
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
    lineHeight: opts.lineHeight ?? 1.38,
    borderRadius: opts.borderRadius ?? 0,
  };
}

export function buildStrategyMatrixFromConfig(
  config: StrategyConfig,
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number,
  customNextId?: (prefix: string) => string
): SlideElement[] {
  const idGen = customNextId ?? nextId;
  const elements: SlideElement[] = [];
  let z = baseZ + 1;
  const nextZ = () => z++;

  const palette = resolveStrategyPalette(config, theme);
  const w = Math.max(640, dims.width);
  const h = Math.max(400, dims.height);
  const padX = 44;
  const rtl = config.isRtl;
  const textDir: 'rtl' | 'ltr' = rtl ? 'rtl' : 'ltr';
  const mainAlign: 'left' | 'right' = rtl ? 'right' : 'left';
  const oppAlign: 'left' | 'right' = rtl ? 'left' : 'right';

  if (palette.isDark) {
    elements.push(
      makeShape(idGen('st_bg'), 0, 0, w, h, {
        shapeKind: 'rect',
        fill: palette.canvasBg,
        stroke: 'transparent',
        strokeWidth: 0,
        cornerRadius: 0,
        zIndex: nextZ(),
      })
    );
  }

  let curY = 28;
  const innerW = w - padX * 2;

  // Header Section
  if (config.showHeaderBanner) {
    const primaryCol = palette.cardAccents[0];
    const badgeW = Math.min(176, Math.max(118, (config.badgeText?.length || 10) * 8 + 24));
    const badgeX = rtl ? padX + innerW - badgeW : padX;
    elements.push(
      makeShape(idGen('st_badge'), badgeX, curY, badgeW, 28, {
        shapeKind: 'pill',
        fill: primaryCol,
        stroke: 'transparent',
        strokeWidth: 0,
        cornerRadius: 14,
        label: config.badgeText || 'STRATEGY MATRIX',
        labelColor: palette.isDark ? '#0F172A' : '#FFFFFF',
        labelSize: 10,
        zIndex: nextZ(),
      })
    );

    const titleX = rtl ? padX : padX + badgeW + 14;
    const titleW = innerW - badgeW - 14;
    elements.push(
      makeText(idGen('st_title'), titleX, curY - 2, titleW, 32, config.title || 'Strategy Matrix', {
        fontFamily: theme.headingFont || 'DM Sans',
        fontSize: Math.min(24, Math.max(16, config.fontSize + 9)),
        fontWeight: '700',
        color: palette.textMain,
        align: mainAlign,
        textDirection: textDir,
        zIndex: nextZ(),
      })
    );
    curY += 34;
  } else {
    elements.push(
      makeText(idGen('st_title_p'), padX, curY, innerW, 32, config.title || 'Strategy Matrix', {
        fontFamily: theme.headingFont || 'DM Sans',
        fontSize: Math.min(24, Math.max(16, config.fontSize + 9)),
        fontWeight: '700',
        color: palette.textMain,
        align: mainAlign,
        textDirection: textDir,
        zIndex: nextZ(),
      })
    );
    curY += 34;
  }

  if (config.subtitle.trim()) {
    elements.push(
      makeText(idGen('st_sub'), padX, curY, innerW, 20, config.subtitle, {
        fontFamily: theme.bodyFont || 'DM Sans',
        fontSize: Math.max(10, config.fontSize - 1),
        fontWeight: '400',
        color: palette.textMuted,
        align: mainAlign,
        textDirection: textDir,
        zIndex: nextZ(),
      })
    );
    curY += 26;
  } else {
    curY += 8;
  }

  // Axis Margin Reserves when enabled in quadrant_2x2
  const useAxis = config.showAxisLabels && config.layoutStyle === 'quadrant_2x2';
  const yAxisReserve = useAxis ? 34 : 0;
  const xAxisReserve = useAxis ? 26 : 0;
  const gridLeft = rtl ? padX : padX + yAxisReserve;
  const gridW = innerW - yAxisReserve;
  const gridTop = curY + xAxisReserve;
  const gridH = Math.max(190, h - gridTop - 28);

  if (useAxis) {
    const colMidW = Math.round((gridW - config.cardGap) / 2);
    const leftLabel = rtl ? config.xAxisRight : config.xAxisLeft;
    const rightLabel = rtl ? config.xAxisLeft : config.xAxisRight;

    if (leftLabel) {
      elements.push(
        makeText(idGen('st_ax_xl'), gridLeft, curY, colMidW, 20, leftLabel, {
          fontFamily: theme.headingFont || 'DM Sans',
          fontSize: 10,
          fontWeight: '700',
          color: palette.textMuted,
          align: 'center',
          textDirection: textDir,
          zIndex: nextZ(),
        })
      );
    }
    if (rightLabel) {
      elements.push(
        makeText(idGen('st_ax_xr'), gridLeft + colMidW + config.cardGap, curY, colMidW, 20, rightLabel, {
          fontFamily: theme.headingFont || 'DM Sans',
          fontSize: 10,
          fontWeight: '700',
          color: palette.textMuted,
          align: 'center',
          textDirection: textDir,
          zIndex: nextZ(),
        })
      );
    }

    const rowMidH = Math.round((gridH - config.cardGap) / 2);
    const yAxisX = rtl ? padX + gridW + 6 : padX;
    if (config.yAxisTop) {
      elements.push(
        makeShape(idGen('st_ax_yt'), yAxisX, gridTop + rowMidH / 2 - 36, 26, 72, {
          shapeKind: 'pill',
          fill: palette.isDark ? '#1E293B' : '#F1F5F9',
          stroke: palette.borderNeutral,
          strokeWidth: 1,
          cornerRadius: 12,
          label: config.yAxisTop.slice(0, 8),
          labelColor: palette.textMuted,
          labelSize: 8,
          rotation: rtl ? 90 : -90,
          zIndex: nextZ(),
        })
      );
    }
    if (config.yAxisBottom) {
      elements.push(
        makeShape(idGen('st_ax_yb'), yAxisX, gridTop + rowMidH + config.cardGap + rowMidH / 2 - 36, 26, 72, {
          shapeKind: 'pill',
          fill: palette.isDark ? '#1E293B' : '#F1F5F9',
          stroke: palette.borderNeutral,
          strokeWidth: 1,
          cornerRadius: 12,
          label: config.yAxisBottom.slice(0, 8),
          labelColor: palette.textMuted,
          labelSize: 8,
          rotation: rtl ? 90 : -90,
          zIndex: nextZ(),
        })
      );
    }
  }

  // Helper to render one structured Strategy Card cleanly
  const renderCard = (
    card: StrategyCardBlock,
    idx: number,
    cx: number,
    cy: number,
    cw: number,
    ch: number
  ) => {
    const accent =
      config.paletteId === 'semantic_classic' && card.color
        ? card.color
        : palette.cardAccents[idx % palette.cardAccents.length];
    const fill =
      palette.isDark
        ? palette.cardTints[idx % palette.cardTints.length]
        : config.paletteId === 'semantic_classic' && card.fillTint
        ? card.fillTint
        : palette.cardTints[idx % palette.cardTints.length];

    elements.push(
      makeShape(idGen('st_card'), cx, cy, cw, ch, {
        shapeKind: 'rounded',
        fill,
        stroke: accent,
        strokeWidth: config.borderWidth,
        cornerRadius: config.cornerRadius,
        zIndex: nextZ(),
      })
    );

    if (config.showAccentStrip) {
      const stripH = 5;
      elements.push(
        makeShape(idGen('st_strip'), cx + 10, cy + 4, cw - 20, stripH, {
          shapeKind: 'pill',
          fill: accent,
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 3,
          zIndex: nextZ(),
        })
      );
    }

    const headY = cy + (config.showAccentStrip ? 14 : 10);
    const badgeSize = config.showCodeBadges ? 26 : 0;
    const tagW = config.showPriorityTags && card.priorityTag ? Math.min(92, cw * 0.34) : 0;

    if (config.showCodeBadges && card.code) {
      const bx = rtl ? cx + cw - badgeSize - 12 : cx + 12;
      elements.push(
        makeShape(idGen('st_code'), bx, headY, badgeSize, badgeSize, {
          shapeKind: 'rounded',
          fill: accent,
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 7,
          label: card.code.slice(0, 4),
          labelColor: palette.isDark ? '#0F172A' : '#FFFFFF',
          labelSize: 10,
          zIndex: nextZ(),
        })
      );
    }

    const titleStartX = rtl
      ? cx + (tagW ? tagW + 14 : 12)
      : cx + 12 + (badgeSize ? badgeSize + 8 : 0);
    const titleWidth = Math.max(40, cw - 24 - (badgeSize ? badgeSize + 8 : 0) - (tagW ? tagW + 8 : 0));

    elements.push(
      makeText(idGen('st_ct'), titleStartX, headY + 2, titleWidth, 24, card.title, {
        fontFamily: theme.headingFont || 'DM Sans',
        fontSize: Math.min(16, config.fontSize + 2),
        fontWeight: '700',
        color: palette.isDark ? '#FFFFFF' : accent,
        align: mainAlign,
        textDirection: textDir,
        zIndex: nextZ(),
      })
    );

    if (config.showPriorityTags && card.priorityTag) {
      const tx = rtl ? cx + 12 : cx + cw - tagW - 12;
      elements.push(
        makeShape(idGen('st_ptag'), tx, headY + 2, tagW, 20, {
          shapeKind: 'pill',
          fill: palette.isDark ? '#0F172A' : '#FFFFFF',
          stroke: accent,
          strokeWidth: 1,
          cornerRadius: 10,
          label: card.priorityTag,
          labelColor: palette.isDark ? '#F8FAFC' : accent,
          labelSize: 8.5,
          zIndex: nextZ(),
        })
      );
    }

    const bodyY = headY + 30;
    elements.push(
      makeText(idGen('st_cb'), cx + 12, bodyY, cw - 24, Math.max(24, ch - (bodyY - cy) - 10), card.body, {
        fontFamily: theme.bodyFont || 'DM Sans',
        fontSize: config.fontSize,
        fontWeight: '400',
        color: palette.textMain,
        align: mainAlign,
        textDirection: textDir,
        lineHeight: 1.4,
        zIndex: nextZ(),
      })
    );
  };

  // Layout Implementations
  if (config.layoutStyle === 'matrix_table') {
    const headerRow = rtl
      ? ['الأولوية', 'النقاط الاستراتيجية', 'البُعد / المحور', 'الرمز']
      : ['Code', 'Strategic Dimension', 'Key Insights & Initiatives', 'Priority'];
    const dataRows = config.cards.map((c) => {
      const cleanBody = c.body.replace(/\n/g, ' · ');
      return rtl
        ? [c.priorityTag || '—', cleanBody, c.title, c.code]
        : [c.code, c.title, cleanBody, c.priorityTag || '—'];
    });
    const tbl: TableElement = {
      id: idGen('st_tbl'),
      type: 'table',
      x: padX,
      y: gridTop,
      width: innerW,
      height: Math.min(gridH, Math.max(180, (dataRows.length + 1) * 54)),
      rotation: 0,
      opacity: 1,
      zIndex: nextZ(),
      rows: [headerRow, ...dataRows],
      headerRow: true,
      bandedRows: true,
      bandedBg: palette.isDark ? '#1E293B' : '#F8FAFC',
      headerBg: palette.cardAccents[0],
      headerColor: palette.isDark ? '#0F172A' : '#FFFFFF',
      cellBg: palette.cardBg,
      cellColor: palette.textMain,
      borderColor: palette.borderNeutral,
      fontSize: Math.max(11, config.fontSize),
    };
    elements.push(tbl);
    return elements;
  }

  if (config.layoutStyle === 'columns_4') {
    const cols = config.cards.slice(0, 6);
    const colCount = Math.max(1, cols.length);
    const gap = config.cardGap;
    const colW = (innerW - gap * (colCount - 1)) / colCount;
    cols.forEach((c, rawIdx) => {
      const visualIdx = rtl ? colCount - 1 - rawIdx : rawIdx;
      renderCard(c, rawIdx, padX + visualIdx * (colW + gap), gridTop, colW, gridH);
    });
    return elements;
  }

  if (config.layoutStyle === 'grid_3x2') {
    const cards = config.cards.slice(0, 6);
    const cols = cards.length <= 4 ? 2 : 3;
    const rows = Math.ceil(cards.length / cols);
    const gap = config.cardGap;
    const boxW = (innerW - gap * (cols - 1)) / cols;
    const boxH = (gridH - gap * Math.max(0, rows - 1)) / Math.max(1, rows);

    cards.forEach((c, idx) => {
      const rawCol = idx % cols;
      const col = rtl ? cols - 1 - rawCol : rawCol;
      const row = Math.floor(idx / cols);
      renderCard(
        c,
        idx,
        padX + col * (boxW + gap),
        gridTop + row * (boxH + gap),
        boxW,
        boxH
      );
    });
    return elements;
  }

  if (config.layoutStyle === 'hub_and_spokes') {
    const cards = config.cards.slice(0, 4);
    const gap = config.cardGap;
    const boxW = (innerW - gap) / 2;
    const boxH = (gridH - gap) / 2;

    cards.forEach((c, idx) => {
      const rawCol = idx % 2;
      const col = rtl ? 1 - rawCol : rawCol;
      const row = Math.floor(idx / 2);
      renderCard(
        c,
        idx,
        padX + col * (boxW + gap),
        gridTop + row * (boxH + gap),
        boxW,
        boxH
      );
    });

    // Central Strategic Core Hub Badge overlapping quadrant intersection cleanly
    const hubW = 148;
    const hubH = 74;
    const hubX = padX + innerW / 2 - hubW / 2;
    const hubY = gridTop + gridH / 2 - hubH / 2;
    const hubFill = palette.isDark ? '#F8FAFC' : '#0F172A';
    const hubText = palette.isDark ? '#0F172A' : '#FFFFFF';

    elements.push(
      makeShape(idGen('st_hub'), hubX, hubY, hubW, hubH, {
        shapeKind: 'rounded',
        fill: hubFill,
        stroke: palette.cardAccents[0],
        strokeWidth: 3,
        cornerRadius: 18,
        shadow: true,
        zIndex: nextZ(),
      })
    );
    elements.push(
      makeText(idGen('st_hub_t'), hubX + 8, hubY + 14, hubW - 16, 24, config.hubTitle || 'Strategic Core', {
        fontFamily: theme.headingFont || 'DM Sans',
        fontSize: 13,
        fontWeight: '700',
        color: hubText,
        align: 'center',
        textDirection: textDir,
        zIndex: nextZ(),
      })
    );
    elements.push(
      makeText(idGen('st_hub_s'), hubX + 8, hubY + 40, hubW - 16, 20, config.hubSubtitle || 'Vision', {
        fontFamily: theme.bodyFont || 'DM Sans',
        fontSize: 10,
        fontWeight: '600',
        color: palette.cardAccents[0],
        align: 'center',
        textDirection: textDir,
        zIndex: nextZ(),
      })
    );
    return elements;
  }

  // Default: Classic 2x2 Quadrant Grid (supports >4 gracefully by wrapping rows)
  const cards = config.cards.slice(0, 6);
  const rows = Math.max(2, Math.ceil(cards.length / 2));
  const gap = config.cardGap;
  const boxW = (gridW - gap) / 2;
  const boxH = (gridH - gap * (rows - 1)) / rows;

  cards.forEach((c, idx) => {
    const rawCol = idx % 2;
    const col = rtl ? 1 - rawCol : rawCol;
    const row = Math.floor(idx / 2);
    renderCard(
      c,
      idx,
      gridLeft + col * (boxW + gap),
      gridTop + row * (boxH + gap),
      boxW,
      boxH
    );
  });

  return elements;
}
