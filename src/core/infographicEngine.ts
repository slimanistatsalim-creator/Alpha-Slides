import { ShapeElement, SlideElement, TextElement } from './types';

export type InfographicKind =
  | 'kpi_row'
  | 'roadmap_chevrons'
  | 'priority_matrix'
  | 'before_after'
  | 'conversion_funnel'
  | 'bento_summary'
  | 'swot_matrix'
  | 'pricing_tiers'
  | 'vertical_timeline'
  | 'cycle_hub'
  | 'comparison_scoreboard'
  | 'org_chart'
  | 'okr_tracker'
  | 'risk_heatmap'
  | 'fishbone_ishikawa'
  | 'value_chain'
  | 'customer_journey'
  | 'pdca_cycle'
  | 'pros_cons_balance'
  | 'milestone_gantt'
  | 'architecture_layers'
  | 'stakeholder_map';

export type InfographicCategory = 'Strategy' | 'Metrics' | 'Process' | 'Compare' | 'Team';

export interface InfographicPalette {
  id: string;
  label: string;
  primary: string;
  secondary: string;
  surface: string;
  ink: string;
  muted: string;
}

export interface InfographicItem {
  label: string;
  value: string;
  detail: string;
}

export interface InfographicSpec {
  id: InfographicKind;
  category: InfographicCategory;
  title: string;
  titleAr: string;
  subtitle: string;
  defaultHeadingEn: string;
  defaultHeadingAr: string;
  itemsEn: InfographicItem[];
  itemsAr: InfographicItem[];
}

export const INFOGRAPHIC_PALETTES: InfographicPalette[] = [
  {
    id: 'ocean',
    label: 'Cobalt',
    primary: '#0B57D0',
    secondary: '#0EA5E9',
    surface: '#F1F5F9',
    ink: '#0F172A',
    muted: '#475569',
  },
  {
    id: 'emerald',
    label: 'Emerald',
    primary: '#047857',
    secondary: '#10B981',
    surface: '#ECFDF5',
    ink: '#064E3B',
    muted: '#334155',
  },
  {
    id: 'slate',
    label: 'Executive Slate',
    primary: '#1E293B',
    secondary: '#475569',
    surface: '#F8FAFC',
    ink: '#0F172A',
    muted: '#64748B',
  },
  {
    id: 'amber',
    label: 'Copper',
    primary: '#B45309',
    secondary: '#F59E0B',
    surface: '#FFFBEB',
    ink: '#451A03',
    muted: '#57534E',
  },
  {
    id: 'coral',
    label: 'Sunset Coral',
    primary: '#BE123C',
    secondary: '#F97316',
    surface: '#FFF1F2',
    ink: '#4C0519',
    muted: '#57534E',
  },
  {
    id: 'indigo',
    label: 'Royal Indigo',
    primary: '#3730A3',
    secondary: '#6366F1',
    surface: '#EEF2FF',
    ink: '#1E1B4B',
    muted: '#475569',
  },
];

export const INFOGRAPHIC_CATALOG: InfographicSpec[] = [
  {
    id: 'kpi_row',
    category: 'Metrics',
    title: 'Executive KPI Row',
    titleAr: 'صف مؤشرات الأداء',
    subtitle: '4 high-contrast metric cards with growth deltas',
    defaultHeadingEn: 'Quarterly Performance Highlights',
    defaultHeadingAr: 'أبرز مؤشرات الأداء الربع سنوية',
    itemsEn: [
      { value: '+42%', label: 'Revenue Growth', detail: 'vs. prior quarter' },
      { value: '18.4K', label: 'Active Users', detail: '94% retention rate' },
      { value: '2.1×', label: 'Delivery Speed', detail: 'automated pipeline' },
      { value: '99.8%', label: 'Reliability', detail: 'uptime target met' },
    ],
    itemsAr: [
      { value: '+42%', label: 'نمو الإيرادات', detail: 'مقارنة بالربع السابق' },
      { value: '18.4K', label: 'مستخدم نشط', detail: 'نسبة احتفاظ 94%' },
      { value: '2.1×', label: 'سرعة الإنجاز', detail: 'تحسن في دورة العمل' },
      { value: '99.8%', label: 'الموثوقية', detail: 'تحقيق هدف الاستمرارية' },
    ],
  },
  {
    id: 'okr_tracker',
    category: 'Metrics',
    title: 'OKR Progress Tracker',
    titleAr: 'متتبع أهداف OKR',
    subtitle: '3 objective rows with visual completion meters',
    defaultHeadingEn: 'Q3 Objectives & Key Results',
    defaultHeadingAr: 'أهداف ومؤشرات الربع الثالث',
    itemsEn: [
      { value: '84%', label: 'Expand Enterprise Adoption', detail: '42 of 50 accounts onboarded' },
      { value: '62%', label: 'Cut Onboarding Cycle Time', detail: 'Down from 14 to 5.3 days' },
      { value: '91%', label: 'Raise NPS Customer Score', detail: 'Currently 72 vs. 65 baseline' },
    ],
    itemsAr: [
      { value: '84%', label: 'توسيع تبني قطاع الأعمال', detail: 'تفعيل 42 من أصل 50 مؤسسة' },
      { value: '62%', label: 'تقليص مدة التفعيل', detail: 'انخفاض من 14 إلى 5.3 أيام' },
      { value: '91%', label: 'رفع رضا العملاء NPS', detail: 'وصلنا إلى 72 مقارنة بـ 65' },
    ],
  },
  {
    id: 'roadmap_chevrons',
    category: 'Process',
    title: 'Milestone Roadmap',
    titleAr: 'خارطة طريق المراحل',
    subtitle: '4 connected horizontal chevron stages',
    defaultHeadingEn: 'Execution Roadmap · Q1–Q4',
    defaultHeadingAr: 'خارطة طريق التنفيذ · الأربع مراحل',
    itemsEn: [
      { value: '01', label: 'Discover', detail: 'Audit & alignment' },
      { value: '02', label: 'Design', detail: 'Prototype & review' },
      { value: '03', label: 'Build', detail: 'Launch core system' },
      { value: '04', label: 'Scale', detail: 'Expand & optimize' },
    ],
    itemsAr: [
      { value: '01', label: 'الاستكشاف', detail: 'تحليل المتطلبات' },
      { value: '02', label: 'التصميم', detail: 'النموذج الأولي' },
      { value: '03', label: 'البناء', detail: 'إطلاق النظام الأساسي' },
      { value: '04', label: 'التوسع', detail: 'التحسين والنمو' },
    ],
  },
  {
    id: 'vertical_timeline',
    category: 'Process',
    title: 'Vertical Timeline',
    titleAr: 'الخط الزمني العمودي',
    subtitle: 'Dated vertical spine with 4 milestone cards',
    defaultHeadingEn: 'Project Delivery Timeline',
    defaultHeadingAr: 'الجدول الزمني لتسليم المشروع',
    itemsEn: [
      { value: 'Jan', label: 'Kickoff & Scoping', detail: 'Align stakeholders and success metrics.' },
      { value: 'Mar', label: 'Core Beta Release', detail: 'Ship MVP to pilot customer cohort.' },
      { value: 'Jun', label: 'General Availability', detail: 'Roll out across all regional teams.' },
      { value: 'Oct', label: 'Global Optimization', detail: 'Scale automation and reporting.' },
    ],
    itemsAr: [
      { value: 'يناير', label: 'الانطلاق وتحديد النطاق', detail: 'مواءمة الأهداف ومؤشرات النجاح.' },
      { value: 'مارس', label: 'إطلاق النسخة التجريبية', detail: 'اختبار النسخة الأولية مع عينة مختارة.' },
      { value: 'يونيو', label: 'الإطلاق العام', detail: 'التوسع لجميع الفرق والمناطق.' },
      { value: 'أكتوبر', label: 'التحسين والتوسع', detail: 'رفع الكفاءة وأتمتة التقارير.' },
    ],
  },
  {
    id: 'cycle_hub',
    category: 'Process',
    title: 'Hub & Spoke Cycle',
    titleAr: 'مخطط المركز والمحاور',
    subtitle: 'Central core concept linked to 4 surrounding pillars',
    defaultHeadingEn: 'Integrated Operating Model',
    defaultHeadingAr: 'نموذج التشغيل المتكامل',
    itemsEn: [
      { value: 'CORE', label: 'Unified Platform', detail: 'Single source of truth' },
      { value: '01', label: 'Data Layer', detail: 'Clean automated sync' },
      { value: '02', label: 'Design System', detail: 'Consistent brand rules' },
      { value: '03', label: 'Analytics', detail: 'Live pacing metrics' },
      { value: '04', label: 'Distribution', detail: 'Web, PDF & PPTX export' },
    ],
    itemsAr: [
      { value: 'المحور', label: 'منصة موحدة', detail: 'مصدر واحد للبيانات' },
      { value: '01', label: 'طبقة البيانات', detail: 'مزامنة تلقائية ودقيقة' },
      { value: '02', label: 'نظام التصميم', detail: 'هوية بصرية متناسقة' },
      { value: '03', label: 'التحليلات', detail: 'متابعة المؤشرات فورياً' },
      { value: '04', label: 'التوزيع', detail: 'تصدير للويب وPDF وPPTX' },
    ],
  },
  {
    id: 'priority_matrix',
    category: 'Strategy',
    title: '2×2 Priority Matrix',
    titleAr: 'مصفوفة الأولويات 2×2',
    subtitle: 'Impact vs Effort strategic decision grid',
    defaultHeadingEn: 'Strategic Priority Matrix',
    defaultHeadingAr: 'مصفوفة الأولويات الاستراتيجية',
    itemsEn: [
      { value: 'High Impact · Low Effort', label: 'Quick Wins', detail: 'Execute immediately' },
      { value: 'High Impact · High Effort', label: 'Major Projects', detail: 'Plan quarterly milestones' },
      { value: 'Low Impact · Low Effort', label: 'Fill-Ins', detail: 'Batch during slack time' },
      { value: 'Low Impact · High Effort', label: 'Defer / Drop', detail: 'Protect team capacity' },
    ],
    itemsAr: [
      { value: 'أثر عالٍ · جهد منخفض', label: 'مكاسب سريعة', detail: 'تنفيذ فوري الآن' },
      { value: 'أثر عالٍ · جهد عالٍ', label: 'مشاريع كبرى', detail: 'تخطيط ضمن الأرباع' },
      { value: 'أثر منخفض · جهد منخفض', label: 'تحسينات مساندة', detail: 'تنفيذ في أوقات الفراغ' },
      { value: 'أثر منخفض · جهد عالٍ', label: 'تأجيل أو إلغاء', detail: 'حماية طاقة الفريق' },
    ],
  },
  {
    id: 'swot_matrix',
    category: 'Strategy',
    title: 'SWOT Analysis Grid',
    titleAr: 'تحليل SWOT الرباعي',
    subtitle: 'Strengths, Weaknesses, Opportunities & Threats',
    defaultHeadingEn: 'SWOT Strategic Assessment',
    defaultHeadingAr: 'التحليل الاستراتيجي الرباعي SWOT',
    itemsEn: [
      { value: 'S', label: 'Strengths', detail: 'Fast delivery cycle\nStrong brand loyalty\nUnified vector engine' },
      { value: 'W', label: 'Weaknesses', detail: 'Limited regional reach\nManual onboarding steps\nSmall sales team' },
      { value: 'O', label: 'Opportunities', detail: 'Arabic RTL market growth\nEnterprise suite bundles\nPartner integrations' },
      { value: 'T', label: 'Threats', detail: 'Incumbent price cuts\nRapid AI commoditization\nData compliance shifts' },
    ],
    itemsAr: [
      { value: 'قوة', label: 'نقاط القوة', detail: 'سرعة عالية في الإنجاز\nولاء قوي للعلامة\nمحرك تصميم متكامل' },
      { value: 'ضعف', label: 'نقاط الضعف', detail: 'محدودية الانتشار الإقليمي\nبعض خطوات الإعداد يدوية\nصغر حجم فريق المبيعات' },
      { value: 'فرص', label: 'الفرص المتاحة', detail: 'نمو سوق المحتوى العربي\nحزم المؤسسات الكبرى\nالشراكات والتكاملات' },
      { value: 'مخاطر', label: 'التهديدات', detail: 'منافسة الأسعار الحادة\nتغير تقنيات السوق السريع\nمتطلبات الامتثال الرقمي' },
    ],
  },
  {
    id: 'risk_heatmap',
    category: 'Strategy',
    title: 'Risk Mitigation Lanes',
    titleAr: 'مصفوفة المخاطر والمعالجة',
    subtitle: 'High, Moderate & Low risk bands with owners',
    defaultHeadingEn: 'Program Risk & Mitigation Plan',
    defaultHeadingAr: 'خطة إدارة المخاطر والتخفيف',
    itemsEn: [
      { value: 'High', label: 'Scope Creep', detail: 'Freeze core spec by week 4 · Owner: PM Lead' },
      { value: 'Moderate', label: 'Vendor Delay', detail: 'Keep backup supplier active · Owner: Ops Team' },
      { value: 'Low', label: 'Minor UI Polish', detail: 'Schedule buffer sprint · Owner: Design Lead' },
    ],
    itemsAr: [
      { value: 'مرتفع', label: 'توسع النطاق', detail: 'تثبيت المواصفات في الأسبوع 4 · مدير المشروع' },
      { value: 'متوسط', label: 'تأخر الموردين', detail: 'اعتماد بديل جاهز دائماً · فريق العمليات' },
      { value: 'منخفض', label: 'تحسينات شكلية', detail: 'تخصيص فترة مراجعة إضافية · قائد التصميم' },
    ],
  },
  {
    id: 'before_after',
    category: 'Compare',
    title: 'Before vs After Split',
    titleAr: 'مقارنة قبل وبعد',
    subtitle: 'Side-by-side transformation with arrow connector',
    defaultHeadingEn: 'Workflow Transformation',
    defaultHeadingAr: 'التحول في سير العمل',
    itemsEn: [
      { value: 'Before', label: 'Manual & Fragmented', detail: '3 hours per report\nInconsistent slide styles\nScattered review notes' },
      { value: 'After', label: 'Unified & Instant', detail: '15 minutes per deck\nSynced brand guidelines\nLive presenter script' },
    ],
    itemsAr: [
      { value: 'قبل', label: 'يدوي ومشتت', detail: '3 ساعات لإعداد التقرير\nتنسيقات غير موحدة\nملاحظات مراجعة متفرقة' },
      { value: 'بعد', label: 'موحد وفوري', detail: '15 دقيقة لإعداد العرض\nهوية بصرية متزامنة\nنص عرض مباشر ومنظم' },
    ],
  },
  {
    id: 'pricing_tiers',
    category: 'Compare',
    title: '3-Tier Pricing Plans',
    titleAr: 'باقات الأسعار الثلاثية',
    subtitle: 'Starter, highlighted Pro & Enterprise columns',
    defaultHeadingEn: 'Plans Built to Scale',
    defaultHeadingAr: 'باقات مصممة لنمو أعمالك',
    itemsEn: [
      { value: '$19', label: 'Starter', detail: 'Up to 10 decks\nPDF & PNG export\nStandard templates' },
      { value: '$49', label: 'Pro · Popular', detail: 'Unlimited decks\nHTML5 & PPTX export\nBrand sync & analytics' },
      { value: '$129', label: 'Enterprise', detail: 'Dedicated workspace\nCustom security SLA\nPriority onboarding' },
    ],
    itemsAr: [
      { value: '$19', label: 'الأساسية', detail: 'حتى 10 عروض شهرياً\nتصدير PDF و PNG\nقوالب تصميم جاهزة' },
      { value: '$49', label: 'الاحترافية · الأكثر طلباً', detail: 'عروض غير محدودة\nتصدير HTML5 و PPTX\nمزامنة الهوية والتحليلات' },
      { value: '$129', label: 'المؤسسات', detail: 'مساحة عمل مخصصة\nاتفاقية أمان ودعم\nتدريب ومرافقة خاصة' },
    ],
  },
  {
    id: 'comparison_scoreboard',
    category: 'Compare',
    title: 'Feature Comparison Grid',
    titleAr: 'جدول مقارنة المزايا',
    subtitle: 'Structured capability checklist: Studio vs Legacy',
    defaultHeadingEn: 'Platform Capability Comparison',
    defaultHeadingAr: 'مقارنة مزايا المنصة الجديدة',
    itemsEn: [
      { value: '✓   |   ✕', label: 'Offline HTML5 Web Deck', detail: 'Share one interactive file' },
      { value: '✓   |   Partial', label: 'Native Arabic RTL Layouts', detail: 'Bi-directional alignment' },
      { value: '✓   |   ✕', label: 'Live Colorblind Preview', detail: 'Real-time SVG vision check' },
      { value: '✓   |   ✕', label: 'One-Click Brand Sync', detail: 'Swap colors deck-wide' },
    ],
    itemsAr: [
      { value: '✓   |   ✕', label: 'عرض ويب تفاعلي مستقل', detail: 'ملف واحد يعمل دون إنترنت' },
      { value: '✓   |   جزئي', label: 'دعم كامل للغة العربية RTL', detail: 'محاذاة واتجاه تلقائي' },
      { value: '✓   |   ✕', label: 'محاكي عمى الألوان المباشر', detail: 'فحص التباين قبل العرض' },
      { value: '✓   |   ✕', label: 'مزامنة ألوان الهوية بنقرة', detail: 'تحديث جميع الشرائح فوراً' },
    ],
  },
  {
    id: 'conversion_funnel',
    category: 'Metrics',
    title: 'Conversion Funnel',
    titleAr: 'قمع التحويل والمراحل',
    subtitle: '4 stepped layers narrowing from reach to outcome',
    defaultHeadingEn: 'Growth Funnel Overview',
    defaultHeadingAr: 'نظرة عامة على قمع النمو',
    itemsEn: [
      { value: '100%', label: 'Awareness', detail: '12,400 reached' },
      { value: '58%', label: 'Engagement', detail: '7,190 engaged' },
      { value: '29%', label: 'Evaluation', detail: '3,600 demos' },
      { value: '12%', label: 'Conversion', detail: '1,490 closed' },
    ],
    itemsAr: [
      { value: '100%', label: 'الوعي', detail: '12,400 وصول' },
      { value: '58%', label: 'التفاعل', detail: '7,190 تفاعل' },
      { value: '29%', label: 'التقييم', detail: '3,600 تجربة' },
      { value: '12%', label: 'التحويل', detail: '1,490 اشتراك' },
    ],
  },
  {
    id: 'bento_summary',
    category: 'Strategy',
    title: 'Bento Executive Summary',
    titleAr: 'ملخص تنفيذي بنمط بنتو',
    subtitle: 'Hero spotlight panel paired with 3 key pillars',
    defaultHeadingEn: 'Executive Summary',
    defaultHeadingAr: 'الملخص التنفيذي',
    itemsEn: [
      { value: '3.4×', label: 'Key Takeaway', detail: 'Projected ROI across the 12-month rollout window.' },
      { value: '01', label: 'Focus on Core UX', detail: 'Remove friction at onboarding.' },
      { value: '02', label: 'Unify Design System', detail: 'One palette and font hierarchy.' },
      { value: '03', label: 'Ship Incrementally', detail: 'Measure adoption weekly.' },
    ],
    itemsAr: [
      { value: '3.4×', label: 'الخلاصة الرئيسية', detail: 'العائد المتوقع خلال فترة التنفيذ الممتدة لـ 12 شهراً.' },
      { value: '01', label: 'تبسيط التجربة', detail: 'إزالة العقبات في بداية الاستخدام.' },
      { value: '02', label: 'توحيد الهوية', detail: 'ألوان وخطوط متناسقة بالكامل.' },
      { value: '03', label: 'إطلاق تدريجي', detail: 'قياس التفاعل والأثر أسبوعياً.' },
    ],
  },
  {
    id: 'org_chart',
    category: 'Team',
    title: 'Leadership Org Chart',
    titleAr: 'الهيكل التنظيمي للفريق',
    subtitle: 'Executive root branching to 3 core departments',
    defaultHeadingEn: 'Leadership & Team Structure',
    defaultHeadingAr: 'الهيكل القيادي وتوزيع المهام',
    itemsEn: [
      { value: 'Director', label: 'Slimani Salim', detail: 'Strategy & Product Vision' },
      { value: 'Design', label: 'Visual Studio Lead', detail: 'Templates · Brand Systems' },
      { value: 'Engineering', label: 'Core Systems Lead', detail: 'Engine · Exports · Performance' },
      { value: 'Growth', label: 'Customer Success', detail: 'Onboarding · Partnerships' },
    ],
    itemsAr: [
      { value: 'المدير العام', label: 'سليماني سليم', detail: 'الاستراتيجية ورؤية المنتج' },
      { value: 'التصميم', label: 'قيادة الاستوديو البصري', detail: 'القوالب والهوية البصرية' },
      { value: 'الهندسة', label: 'قيادة النواة التقنية', detail: 'الأداء ومحركات التصدير' },
      { value: 'النمو', label: 'نجاح العملاء والشراكات', detail: 'الدعم وتوسيع السوق' },
    ],
  },
  {
    id: 'fishbone_ishikawa',
    category: 'Strategy',
    title: 'Ishikawa Fishbone',
    titleAr: 'مخطط عظمة السمكة (السبب والأثر)',
    subtitle: 'Root-cause spine with 4 angled diagnostic branches',
    defaultHeadingEn: 'Root-Cause Analysis (Ishikawa)',
    defaultHeadingAr: 'تحليل الأسباب الجذرية (إيشيكاوا)',
    itemsEn: [
      { value: 'Problem', label: 'Delivery Delay', detail: 'Missed sprint target by 4 days' },
      { value: 'People', label: 'Team Capacity', detail: '2 open engineering roles' },
      { value: 'Process', label: 'Review Bottleneck', detail: 'Manual QA handoffs' },
      { value: 'Tools', label: 'CI Build Latency', detail: '18 min pipeline queue' },
    ],
    itemsAr: [
      { value: 'المشكلة', label: 'تأخر التسليم', detail: 'تجاوز الموعد بـ 4 أيام' },
      { value: 'الفريق', label: 'السعة البشرية', detail: 'شاغران في الهندسة' },
      { value: 'العمليات', label: 'بطء المراجعة', detail: 'اختبارات يدوية مطوّلة' },
      { value: 'الأدوات', label: 'زمن البناء', detail: 'انتظار 18 دقيقة في الخادم' },
    ],
  },
  {
    id: 'value_chain',
    category: 'Strategy',
    title: 'Value Chain Model',
    titleAr: 'سلسلة القيمة المؤسسية',
    subtitle: 'Support bar over 4 primary value-creation arrows',
    defaultHeadingEn: 'Core Business Value Chain',
    defaultHeadingAr: 'سلسلة القيمة وتوليد الأثر',
    itemsEn: [
      { value: 'Support', label: 'Infrastructure · HR · Tech · Procurement', detail: 'Shared platform capabilities' },
      { value: 'Inbound', label: 'Source & Intake', detail: 'Vendor specs & research' },
      { value: 'Build', label: 'Core Operations', detail: 'Design, engineer & QA' },
      { value: 'Deliver', label: 'Sales & Support', detail: 'Onboarding & retention' },
    ],
    itemsAr: [
      { value: 'الدعم', label: 'البنية التقنية · الموارد · المشتريات', detail: 'الخدمات المساندة المشتركة' },
      { value: 'المدخلات', label: 'التوريد والتخطيط', detail: 'دراسة الاحتياج والمواصفات' },
      { value: 'التشغيل', label: 'التصنيع والتطوير', detail: 'التنفيذ وضمان الجودة' },
      { value: 'المخرجات', label: 'التوزيع وخدمة العميل', detail: 'الإطلاق والمتابعة' },
    ],
  },
  {
    id: 'customer_journey',
    category: 'Metrics',
    title: 'Customer Journey Map',
    titleAr: 'رحلة العميل ومستوى الرضا',
    subtitle: '4 lifecycle stages with sentiment bars & key actions',
    defaultHeadingEn: 'End-to-End Customer Journey',
    defaultHeadingAr: 'خريطة رحلة العميل الشاملة',
    itemsEn: [
      { value: '62%', label: '1. Awareness', detail: 'Search, social & referrals' },
      { value: '74%', label: '2. Evaluation', detail: 'Interactive trial & demo' },
      { value: '91%', label: '3. Onboarding', detail: 'Guided setup in 10 min' },
      { value: '95%', label: '4. Advocacy', detail: 'Renewals & team expansion' },
    ],
    itemsAr: [
      { value: '62%', label: '1. الوعي', detail: 'البحث والإحالات الرقمية' },
      { value: '74%', label: '2. التقييم', detail: 'التجربة التفاعلية والعرض' },
      { value: '91%', label: '3. التهيئة', detail: 'إعداد موجه خلال 10 دقائق' },
      { value: '95%', label: '4. الولاء', detail: 'التجديد والتوسيع' },
    ],
  },
  {
    id: 'pdca_cycle',
    category: 'Process',
    title: 'PDCA Quality Loop',
    titleAr: 'دورة التحسين المستمر PDCA',
    subtitle: '4-step continuous improvement matrix (Plan · Do · Check · Act)',
    defaultHeadingEn: 'Continuous Improvement (PDCA)',
    defaultHeadingAr: 'دورة التحسين المستمر (خطط · نفّذ · تحقق · صحّح)',
    itemsEn: [
      { value: 'PLAN', label: 'Define Hypothesis', detail: 'Set target KPI & baseline' },
      { value: 'DO', label: 'Run Pilot Test', detail: 'Execute small controlled rollout' },
      { value: 'CHECK', label: 'Measure Variance', detail: 'Compare outcomes vs target' },
      { value: 'ACT', label: 'Standardize Win', detail: 'Scale process across teams' },
    ],
    itemsAr: [
      { value: 'خطّط', label: 'تحديد الفرضية', detail: 'ضبط الهدف ومؤشر القياس' },
      { value: 'نفّذ', label: 'تجربة أولية', detail: 'إطلاق محدود ومضبوط' },
      { value: 'تحقّق', label: 'قياس النتائج', detail: 'مقارنة الأداء بالمستهدف' },
      { value: 'صحّح', label: 'اعتماد التحسين', detail: 'تعميم المعيار الجديد' },
    ],
  },
  {
    id: 'pros_cons_balance',
    category: 'Compare',
    title: 'Pros vs Cons Scale',
    titleAr: 'المزايا مقابل التحديات',
    subtitle: 'Balanced 2-column decision evaluation layout',
    defaultHeadingEn: 'Decision Trade-Off Analysis',
    defaultHeadingAr: 'تحليل المزايا والمخاطر للقرار',
    itemsEn: [
      { value: 'Pros', label: 'Faster Time to Market', detail: 'Launch 6 weeks earlier than custom build' },
      { value: 'Pros', label: 'Lower Upfront Cost', detail: 'Predictable operating expenditure' },
      { value: 'Cons', label: 'Vendor Dependency', detail: 'Requires clear exit & export clause' },
      { value: 'Cons', label: 'Custom UI Limits', detail: 'Minor branding tweaks needed' },
    ],
    itemsAr: [
      { value: 'مزايا', label: 'سرعة الوصول للسوق', detail: 'إطلاق أسرع بـ 6 أسابيع' },
      { value: 'مزايا', label: 'تكلفة مبدئية أقل', detail: 'مصروفات تشغيلية قابلة للتنبؤ' },
      { value: 'تحديات', label: 'الاعتماد على المورد', detail: 'يتطلب خطة خروج وتصدير واضحة' },
      { value: 'تحديات', label: 'قيود التخصيص', detail: 'بعض التعديلات البصرية المحدودة' },
    ],
  },
  {
    id: 'milestone_gantt',
    category: 'Process',
    title: '4-Track Gantt Schedule',
    titleAr: 'جدول جانت الزمني للمشروع',
    subtitle: 'Horizontal timeline bars across Q1–Q4 workstreams',
    defaultHeadingEn: 'Project Delivery Gantt Schedule',
    defaultHeadingAr: 'الجدول الزمني لتنفيذ المشروع',
    itemsEn: [
      { value: '0–35%', label: 'Discovery & Research', detail: 'Q1 · Wks 1–4' },
      { value: '20–65%', label: 'Architecture & Design', detail: 'Q1–Q2 · Wks 3–8' },
      { value: '45–88%', label: 'Core Engineering', detail: 'Q2–Q3 · Wks 6–11' },
      { value: '75–100%', label: 'QA, Docs & Launch', detail: 'Q4 · Wks 10–12' },
    ],
    itemsAr: [
      { value: '0–35%', label: 'البحث والتحليل', detail: 'الربع 1 · الأسابيع 1–4' },
      { value: '20–65%', label: 'التصميم والمعمارية', detail: 'الربع 1–2 · الأسابيع 3–8' },
      { value: '45–88%', label: 'التطوير الأساسي', detail: 'الربع 2–3 · الأسابيع 6–11' },
      { value: '75–100%', label: 'الاختبار والإطلاق', detail: 'الربع 4 · الأسابيع 10–12' },
    ],
  },
  {
    id: 'architecture_layers',
    category: 'Process',
    title: 'Stacked Architecture',
    titleAr: 'معمارية الطبقات المتكاملة',
    subtitle: '4 horizontal technology & capability strata',
    defaultHeadingEn: '4-Layer Platform Architecture',
    defaultHeadingAr: 'المعمارية الطبقية للمنصة',
    itemsEn: [
      { value: 'L4 · UX', label: 'Presentation & Channels', detail: 'Web SPA · Mobile · Embedded Deck Export' },
      { value: 'L3 · API', label: 'Services & Orchestration', detail: 'Auth · Templates · Export Engine' },
      { value: 'L2 · Core', label: 'Domain Engines', detail: 'Layout Solver · Vector SVG · Diagrams' },
      { value: 'L1 · Data', label: 'Storage & Infrastructure', detail: 'SQL Persistence · CDN · Security Audit' },
    ],
    itemsAr: [
      { value: 'ط4 · الواجهة', label: 'قنوات التفاعل والعرض', detail: 'الويب · الجوال · التصدير التفاعلي' },
      { value: 'ط3 · الخدمات', label: 'واجهات البرمجة والتكامل', detail: 'المصادقة · القوالب · التصدير' },
      { value: 'ط2 · النواة', label: 'محركات التصميم والمخططات', detail: 'المحاذاة · المتجهات · الرسوم' },
      { value: 'ط1 · البيانات', label: 'التخزين والبنية التحتية', detail: 'قاعدة البيانات · الأمان · النسخ' },
    ],
  },
  {
    id: 'stakeholder_map',
    category: 'Team',
    title: 'Stakeholder Map',
    titleAr: 'خريطة أصحاب المصلحة',
    subtitle: '2×2 Influence vs Interest engagement guide',
    defaultHeadingEn: 'Stakeholder Influence vs Interest',
    defaultHeadingAr: 'توزيع أصحاب المصلحة (التأثير مقابل الاهتمام)',
    itemsEn: [
      { value: 'Manage Closely', label: 'High Power · High Interest', detail: 'Executive Sponsors · Product Head' },
      { value: 'Keep Satisfied', label: 'High Power · Low Interest', detail: 'Board Committee · Legal Counsel' },
      { value: 'Keep Informed', label: 'Low Power · High Interest', detail: 'End Users · Design Champions' },
      { value: 'Monitor', label: 'Low Power · Low Interest', detail: 'External Vendors · Observers' },
    ],
    itemsAr: [
      { value: 'إدارة لصيقة', label: 'تأثير عالٍ · اهتمام عالٍ', detail: 'الإدارة التنفيذية · مدير المنتج' },
      { value: 'الحفاظ على الرضا', label: 'تأثير عالٍ · اهتمام متوسط', detail: 'مجلس الإدارة · الشؤون القانونية' },
      { value: 'إبقاء على اطلاع', label: 'تأثير متوسط · اهتمام عالٍ', detail: 'المستخدمون · فرق الدعم' },
      { value: 'متابعة دورية', label: 'تأثير منخفض · اهتمام منخفض', detail: 'الموردون · المراقبون' },
    ],
  },
];

let infoSeq = 1;
const defaultMakeId = (prefix: string) => `${prefix}_${Date.now()}_${infoSeq++}`;

export function buildInfographicElements(
  kind: InfographicKind,
  opts: {
    canvasWidth: number;
    canvasHeight: number;
    heading: string;
    items: InfographicItem[];
    palette: InfographicPalette;
    isRtl: boolean;
    baseZIndex?: number;
    makeId?: (prefix: string) => string;
  }
): SlideElement[] {
  const {
    canvasWidth: cw,
    canvasHeight: ch,
    heading,
    items,
    palette: pal,
    isRtl,
    baseZIndex = 20,
    makeId = defaultMakeId,
  } = opts;
  const dir = isRtl ? 'rtl' : 'ltr';
  const align = isRtl ? 'right' : 'left';
  const font = isRtl ? 'Cairo' : 'Plus Jakarta Sans';
  const bodyFont = isRtl ? 'Cairo' : 'DM Sans';
  let z = baseZIndex;

  const mkShape = (
    partial: Omit<ShapeElement, 'id' | 'type' | 'rotation' | 'opacity' | 'zIndex'>
  ): ShapeElement => ({
    id: makeId('ishp'),
    type: 'shape',
    rotation: 0,
    opacity: 1,
    zIndex: z++,
    ...partial,
  });

  const mkText = (
    partial: Omit<
      TextElement,
      'id' | 'type' | 'rotation' | 'opacity' | 'zIndex' | 'italic' | 'underline' | 'listStyle'
    >
  ): TextElement => ({
    id: makeId('itxt'),
    type: 'text',
    rotation: 0,
    opacity: 1,
    zIndex: z++,
    italic: false,
    underline: false,
    listStyle: 'none',
    textDirection: dir,
    ...partial,
  });

  const padX = 48;
  const innerW = cw - padX * 2;
  const els: SlideElement[] = [];

  els.push(
    mkText({
      x: padX,
      y: 34,
      width: innerW,
      height: 50,
      text: heading,
      fontFamily: font,
      fontSize: 28,
      fontWeight: '700',
      color: pal.ink,
      backgroundColor: 'transparent',
      align,
      lineHeight: 1.2,
    })
  );

  if (kind === 'kpi_row') {
    const count = 4;
    const gap = 18;
    const cardW = Math.round((innerW - gap * (count - 1)) / count);
    const cardH = Math.min(260, ch - 190);
    const y0 = 136;
    for (let i = 0; i < count; i++) {
      const item = items[i] ?? { value: '—', label: `Metric ${i + 1}`, detail: '' };
      const orderIdx = isRtl ? count - 1 - i : i;
      const x = padX + orderIdx * (cardW + gap);
      els.push(
        mkShape({
          x,
          y: y0,
          width: cardW,
          height: cardH,
          shapeKind: 'rounded',
          fill: pal.surface,
          stroke: '#E2E8F0',
          strokeWidth: 1,
          cornerRadius: 16,
        }),
        mkShape({
          x: isRtl ? x + cardW - 64 : x + 20,
          y: y0 + 22,
          width: 44,
          height: 5,
          shapeKind: 'pill',
          fill: i % 2 === 0 ? pal.primary : pal.secondary,
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 99,
        }),
        mkText({
          x: x + 16,
          y: y0 + 48,
          width: cardW - 32,
          height: 62,
          text: item.value,
          fontFamily: font,
          fontSize: 40,
          fontWeight: '700',
          color: pal.primary,
          backgroundColor: 'transparent',
          align,
          lineHeight: 1.1,
        }),
        mkText({
          x: x + 16,
          y: y0 + 122,
          width: cardW - 32,
          height: 36,
          text: item.label,
          fontFamily: font,
          fontSize: 16,
          fontWeight: '600',
          color: pal.ink,
          backgroundColor: 'transparent',
          align,
          lineHeight: 1.25,
        }),
        mkText({
          x: x + 16,
          y: y0 + 162,
          width: cardW - 32,
          height: 54,
          text: item.detail,
          fontFamily: bodyFont,
          fontSize: 13,
          fontWeight: '400',
          color: pal.muted,
          backgroundColor: 'transparent',
          align,
          lineHeight: 1.4,
        })
      );
    }
    return els;
  }

  if (kind === 'okr_tracker') {
    const count = 3;
    const gap = 20;
    const rowH = Math.min(96, Math.round((ch - 165 - gap * (count - 1)) / count));
    const y0 = 118;
    for (let i = 0; i < count; i++) {
      const item = items[i] ?? { value: '75%', label: `Objective ${i + 1}`, detail: '' };
      const y = y0 + i * (rowH + gap);
      const pctMatch = item.value.match(/(\d+)/);
      const pct = Math.max(8, Math.min(100, pctMatch ? Number(pctMatch[1]) : 70));
      const barW = innerW - 48;
      const fillW = Math.round((barW * pct) / 100);
      els.push(
        mkShape({
          x: padX,
          y,
          width: innerW,
          height: rowH,
          shapeKind: 'rounded',
          fill: pal.surface,
          stroke: '#E2E8F0',
          strokeWidth: 1,
          cornerRadius: 16,
        }),
        mkText({
          x: padX + 24,
          y: y + 14,
          width: innerW - 140,
          height: 30,
          text: item.label,
          fontFamily: font,
          fontSize: 18,
          fontWeight: '700',
          color: pal.ink,
          backgroundColor: 'transparent',
          align,
          lineHeight: 1.2,
        }),
        mkText({
          x: isRtl ? padX + 24 : padX + innerW - 110,
          y: y + 12,
          width: 86,
          height: 32,
          text: item.value,
          fontFamily: font,
          fontSize: 24,
          fontWeight: '700',
          color: pal.primary,
          backgroundColor: 'transparent',
          align: isRtl ? 'left' : 'right',
          lineHeight: 1.1,
        }),
        mkShape({
          x: padX + 24,
          y: y + rowH - 28,
          width: barW,
          height: 12,
          shapeKind: 'pill',
          fill: '#CBD5E1',
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 99,
        }),
        mkShape({
          x: isRtl ? padX + 24 + (barW - fillW) : padX + 24,
          y: y + rowH - 28,
          width: fillW,
          height: 12,
          shapeKind: 'pill',
          fill: i === 2 ? '#10B981' : i === 0 ? pal.primary : pal.secondary,
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 99,
        }),
        mkText({
          x: padX + 24,
          y: y + 44,
          width: innerW - 120,
          height: 22,
          text: item.detail,
          fontFamily: bodyFont,
          fontSize: 12,
          fontWeight: '400',
          color: pal.muted,
          backgroundColor: 'transparent',
          align,
          lineHeight: 1.2,
        })
      );
    }
    return els;
  }

  if (kind === 'roadmap_chevrons') {
    const count = 4;
    const gap = 10;
    const segW = Math.round((innerW - gap * (count - 1)) / count);
    const yBand = 165;
    for (let i = 0; i < count; i++) {
      const item = items[i] ?? { value: `0${i + 1}`, label: `Phase ${i + 1}`, detail: '' };
      const orderIdx = isRtl ? count - 1 - i : i;
      const x = padX + orderIdx * (segW + gap);
      const fill = i === 0 ? pal.primary : i === 1 ? pal.secondary : i === 2 ? '#334155' : pal.ink;
      els.push(
        mkShape({
          x,
          y: yBand,
          width: segW,
          height: 76,
          shapeKind: isRtl ? 'rounded' : 'chevron_right',
          fill,
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 12,
          label: `${item.value}  ${item.label}`,
          labelColor: '#FFFFFF',
          labelSize: 16,
        }),
        mkShape({
          x,
          y: yBand + 96,
          width: segW,
          height: 128,
          shapeKind: 'rounded',
          fill: pal.surface,
          stroke: '#E2E8F0',
          strokeWidth: 1,
          cornerRadius: 14,
        }),
        mkText({
          x: x + 16,
          y: yBand + 114,
          width: segW - 32,
          height: 30,
          text: item.label,
          fontFamily: font,
          fontSize: 16,
          fontWeight: '700',
          color: pal.ink,
          backgroundColor: 'transparent',
          align: 'center',
          lineHeight: 1.25,
        }),
        mkText({
          x: x + 16,
          y: yBand + 150,
          width: segW - 32,
          height: 58,
          text: item.detail,
          fontFamily: bodyFont,
          fontSize: 13,
          fontWeight: '400',
          color: pal.muted,
          backgroundColor: 'transparent',
          align: 'center',
          lineHeight: 1.4,
        })
      );
    }
    return els;
  }

  if (kind === 'vertical_timeline') {
    const count = 4;
    const gap = 14;
    const rowH = Math.round((Math.min(350, ch - 165) - gap * (count - 1)) / count);
    const y0 = 112;
    const spineX = isRtl ? cw - padX - 48 : padX + 48;

    els.push(
      mkShape({
        x: spineX - 2,
        y: y0 + 18,
        width: 4,
        height: rowH * count + gap * (count - 1) - 36,
        shapeKind: 'pill',
        fill: '#CBD5E1',
        stroke: 'transparent',
        strokeWidth: 0,
        cornerRadius: 4,
      })
    );

    for (let i = 0; i < count; i++) {
      const item = items[i] ?? { value: `Q${i + 1}`, label: `Step ${i + 1}`, detail: '' };
      const y = y0 + i * (rowH + gap);
      const cardX = isRtl ? padX : padX + 96;
      const cardW = innerW - 96;
      els.push(
        mkShape({
          x: spineX - 30,
          y: y + Math.round(rowH / 2) - 22,
          width: 60,
          height: 44,
          shapeKind: 'pill',
          fill: i % 2 === 0 ? pal.primary : pal.secondary,
          stroke: '#FFFFFF',
          strokeWidth: 3,
          cornerRadius: 22,
          label: item.value,
          labelColor: '#FFFFFF',
          labelSize: 13,
        }),
        mkShape({
          x: cardX,
          y,
          width: cardW,
          height: rowH,
          shapeKind: 'rounded',
          fill: pal.surface,
          stroke: '#E2E8F0',
          strokeWidth: 1,
          cornerRadius: 14,
        }),
        mkText({
          x: cardX + 20,
          y: y + 12,
          width: cardW - 40,
          height: 28,
          text: item.label,
          fontFamily: font,
          fontSize: 17,
          fontWeight: '700',
          color: pal.ink,
          backgroundColor: 'transparent',
          align,
          lineHeight: 1.2,
        }),
        mkText({
          x: cardX + 20,
          y: y + 40,
          width: cardW - 40,
          height: Math.max(24, rowH - 46),
          text: item.detail,
          fontFamily: bodyFont,
          fontSize: 13,
          fontWeight: '400',
          color: pal.muted,
          backgroundColor: 'transparent',
          align,
          lineHeight: 1.35,
        })
      );
    }
    return els;
  }

  if (kind === 'cycle_hub') {
    const cx = Math.round(cw / 2);
    const cy = Math.round(ch / 2) + 28;
    const hubW = 200;
    const hubH = 110;
    const spokeW = 240;
    const spokeH = 104;
    const positions = [
      { x: padX + 16, y: 120 },
      { x: cw - padX - spokeW - 16, y: 120 },
      { x: padX + 16, y: ch - spokeH - 58 },
      { x: cw - padX - spokeW - 16, y: ch - spokeH - 58 },
    ];
    const hub = items[0] ?? { value: 'CORE', label: 'Unified Hub', detail: '' };
    // Connector crossbars
    els.push(
      mkShape({
        x: padX + spokeW,
        y: cy - 3,
        width: cw - (padX + spokeW) * 2,
        height: 6,
        shapeKind: 'pill',
        fill: '#CBD5E1',
        stroke: 'transparent',
        strokeWidth: 0,
        cornerRadius: 4,
      }),
      mkShape({
        x: cx - hubW / 2,
        y: cy - hubH / 2,
        width: hubW,
        height: hubH,
        shapeKind: 'rounded',
        fill: pal.primary,
        stroke: '#FFFFFF',
        strokeWidth: 3,
        cornerRadius: 24,
        label: hub.label,
        labelColor: '#FFFFFF',
        labelSize: 18,
      })
    );
    for (let i = 0; i < 4; i++) {
      const item = items[i + 1] ?? { value: `0${i + 1}`, label: `Pillar ${i + 1}`, detail: '' };
      const pos = positions[i];
      els.push(
        mkShape({
          x: pos.x,
          y: pos.y,
          width: spokeW,
          height: spokeH,
          shapeKind: 'rounded',
          fill: pal.surface,
          stroke: pal.secondary,
          strokeWidth: 1.5,
          cornerRadius: 16,
        }),
        mkText({
          x: pos.x + 18,
          y: pos.y + 14,
          width: spokeW - 36,
          height: 30,
          text: `${item.value} · ${item.label}`,
          fontFamily: font,
          fontSize: 15,
          fontWeight: '700',
          color: pal.ink,
          backgroundColor: 'transparent',
          align,
          lineHeight: 1.2,
        }),
        mkText({
          x: pos.x + 18,
          y: pos.y + 48,
          width: spokeW - 36,
          height: 44,
          text: item.detail,
          fontFamily: bodyFont,
          fontSize: 13,
          fontWeight: '400',
          color: pal.muted,
          backgroundColor: 'transparent',
          align,
          lineHeight: 1.35,
        })
      );
    }
    return els;
  }

  if (kind === 'priority_matrix' || kind === 'swot_matrix') {
    const gap = 14;
    const gridW = innerW;
    const gridH = Math.min(352, ch - 158);
    const cellW = Math.round((gridW - gap) / 2);
    const cellH = Math.round((gridH - gap) / 2);
    const y0 = 112;
    const tones =
      kind === 'swot_matrix'
        ? [
            { bg: '#ECFDF5', fg: '#065F46', sub: '#047857', stroke: '#A7F3D0' },
            { bg: '#FFF7ED', fg: '#9A3412', sub: '#C2410C', stroke: '#FED7AA' },
            { bg: '#EFF6FF', fg: '#1E40AF', sub: '#2563EB', stroke: '#BFDBFE' },
            { bg: '#FFF1F2', fg: '#9F1239', sub: '#E11D48', stroke: '#FECDD3' },
          ]
        : [
            { bg: pal.primary, fg: '#FFFFFF', sub: '#E0F2FE', stroke: pal.primary },
            { bg: pal.surface, fg: pal.ink, sub: pal.muted, stroke: '#CBD5E1' },
            { bg: '#F8FAFC', fg: pal.ink, sub: pal.muted, stroke: '#CBD5E1' },
            { bg: '#E2E8F0', fg: pal.ink, sub: pal.muted, stroke: '#CBD5E1' },
          ];
    for (let i = 0; i < 4; i++) {
      const item = items[i] ?? { value: '', label: `Quadrant ${i + 1}`, detail: '' };
      const r = Math.floor(i / 2);
      const rawC = i % 2;
      const c = isRtl ? 1 - rawC : rawC;
      const x = padX + c * (cellW + gap);
      const y = y0 + r * (cellH + gap);
      const tone = tones[i];
      els.push(
        mkShape({
          x,
          y,
          width: cellW,
          height: cellH,
          shapeKind: 'rounded',
          fill: tone.bg,
          stroke: tone.stroke,
          strokeWidth: 1,
          cornerRadius: 16,
        }),
        mkText({
          x: x + 22,
          y: y + 18,
          width: cellW - 44,
          height: 24,
          text: item.value,
          fontFamily: bodyFont,
          fontSize: 12,
          fontWeight: '700',
          color: tone.sub,
          backgroundColor: 'transparent',
          align,
          lineHeight: 1.3,
        }),
        mkText({
          x: x + 22,
          y: y + 44,
          width: cellW - 44,
          height: 36,
          text: item.label,
          fontFamily: font,
          fontSize: 21,
          fontWeight: '700',
          color: tone.fg,
          backgroundColor: 'transparent',
          align,
          lineHeight: 1.2,
        }),
        mkText({
          x: x + 22,
          y: y + 86,
          width: cellW - 44,
          height: cellH - 98,
          text: item.detail,
          fontFamily: bodyFont,
          fontSize: 13,
          fontWeight: '400',
          color: tone.sub,
          backgroundColor: 'transparent',
          align,
          lineHeight: 1.5,
        })
      );
    }
    return els;
  }

  if (kind === 'risk_heatmap') {
    const count = 3;
    const gap = 16;
    const rowH = Math.round((Math.min(312, ch - 180) - gap * (count - 1)) / count);
    const y0 = 120;
    const badgeColors = ['#DC2626', '#D97706', '#059669'];
    const rowBgs = ['#FEF2F2', '#FFFBEB', '#ECFDF5'];
    for (let i = 0; i < count; i++) {
      const item = items[i] ?? { value: 'Medium', label: `Risk ${i + 1}`, detail: '' };
      const y = y0 + i * (rowH + gap);
      const badgeX = isRtl ? cw - padX - 118 : padX + 18;
      const bodyX = isRtl ? padX + 20 : padX + 148;
      els.push(
        mkShape({
          x: padX,
          y,
          width: innerW,
          height: rowH,
          shapeKind: 'rounded',
          fill: rowBgs[i],
          stroke: '#E2E8F0',
          strokeWidth: 1,
          cornerRadius: 16,
        }),
        mkShape({
          x: badgeX,
          y: y + Math.round(rowH / 2) - 18,
          width: 100,
          height: 36,
          shapeKind: 'pill',
          fill: badgeColors[i],
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 18,
          label: item.value,
          labelColor: '#FFFFFF',
          labelSize: 13,
        }),
        mkText({
          x: bodyX,
          y: y + 18,
          width: innerW - 170,
          height: 28,
          text: item.label,
          fontFamily: font,
          fontSize: 18,
          fontWeight: '700',
          color: '#0F172A',
          backgroundColor: 'transparent',
          align,
          lineHeight: 1.2,
        }),
        mkText({
          x: bodyX,
          y: y + 48,
          width: innerW - 170,
          height: 36,
          text: item.detail,
          fontFamily: bodyFont,
          fontSize: 13,
          fontWeight: '400',
          color: '#334155',
          backgroundColor: 'transparent',
          align,
          lineHeight: 1.35,
        })
      );
    }
    return els;
  }

  if (kind === 'pricing_tiers') {
    const count = 3;
    const gap = 20;
    const cardW = Math.round((innerW - gap * (count - 1)) / count);
    const cardH = Math.min(344, ch - 165);
    const y0 = 114;
    for (let i = 0; i < count; i++) {
      const item = items[i] ?? { value: '$29', label: `Plan ${i + 1}`, detail: '' };
      const orderIdx = isRtl ? count - 1 - i : i;
      const x = padX + orderIdx * (cardW + gap);
      const featured = i === 1;
      els.push(
        mkShape({
          x,
          y: featured ? y0 - 8 : y0,
          width: cardW,
          height: featured ? cardH + 16 : cardH,
          shapeKind: 'rounded',
          fill: featured ? pal.primary : pal.surface,
          stroke: featured ? pal.primary : '#CBD5E1',
          strokeWidth: featured ? 0 : 1,
          cornerRadius: 20,
        }),
        mkText({
          x: x + 22,
          y: y0 + 20,
          width: cardW - 44,
          height: 30,
          text: item.label,
          fontFamily: font,
          fontSize: 16,
          fontWeight: '700',
          color: featured ? '#BAE6FD' : pal.muted,
          backgroundColor: 'transparent',
          align,
          lineHeight: 1.2,
        }),
        mkText({
          x: x + 22,
          y: y0 + 58,
          width: cardW - 44,
          height: 60,
          text: item.value,
          fontFamily: font,
          fontSize: 44,
          fontWeight: '700',
          color: featured ? '#FFFFFF' : pal.ink,
          backgroundColor: 'transparent',
          align,
          lineHeight: 1.05,
        }),
        mkText({
          x: x + 22,
          y: y0 + 136,
          width: cardW - 44,
          height: cardH - 160,
          text: item.detail,
          fontFamily: bodyFont,
          fontSize: 14,
          fontWeight: '400',
          color: featured ? '#F1F5F9' : '#334155',
          backgroundColor: 'transparent',
          align,
          lineHeight: 1.85,
        })
      );
    }
    return els;
  }

  if (kind === 'comparison_scoreboard') {
    const rows = 4;
    const gap = 10;
    const rowH = 66;
    const y0 = 136;
    // Header strip
    els.push(
      mkShape({
        x: padX,
        y: 96,
        width: innerW,
        height: 32,
        shapeKind: 'rounded',
        fill: pal.ink,
        stroke: 'transparent',
        strokeWidth: 0,
        cornerRadius: 8,
      }),
      mkText({
        x: padX + 20,
        y: 102,
        width: innerW - 220,
        height: 22,
        text: isRtl ? 'المعيار والميزة' : 'Capability',
        fontFamily: font,
        fontSize: 12,
        fontWeight: '700',
        color: '#FFFFFF',
        backgroundColor: 'transparent',
        align,
        lineHeight: 1.2,
      }),
      mkText({
        x: isRtl ? padX + 20 : cw - padX - 200,
        y: 102,
        width: 180,
        height: 22,
        text: isRtl ? 'المنصة  |  التقليدي' : 'Studio   |   Legacy',
        fontFamily: font,
        fontSize: 12,
        fontWeight: '700',
        color: '#38BDF8',
        backgroundColor: 'transparent',
        align: 'center',
        lineHeight: 1.2,
      })
    );
    for (let i = 0; i < rows; i++) {
      const item = items[i] ?? { value: '✓ | ✕', label: `Feature ${i + 1}`, detail: '' };
      const y = y0 + i * (rowH + gap);
      els.push(
        mkShape({
          x: padX,
          y,
          width: innerW,
          height: rowH,
          shapeKind: 'rounded',
          fill: i % 2 === 0 ? pal.surface : '#FFFFFF',
          stroke: '#E2E8F0',
          strokeWidth: 1,
          cornerRadius: 12,
        }),
        mkText({
          x: padX + 20,
          y: y + 12,
          width: innerW - 220,
          height: 24,
          text: item.label,
          fontFamily: font,
          fontSize: 16,
          fontWeight: '700',
          color: pal.ink,
          backgroundColor: 'transparent',
          align,
          lineHeight: 1.2,
        }),
        mkText({
          x: padX + 20,
          y: y + 36,
          width: innerW - 220,
          height: 20,
          text: item.detail,
          fontFamily: bodyFont,
          fontSize: 12,
          fontWeight: '400',
          color: pal.muted,
          backgroundColor: 'transparent',
          align,
          lineHeight: 1.2,
        }),
        mkText({
          x: isRtl ? padX + 20 : cw - padX - 200,
          y: y + 20,
          width: 180,
          height: 28,
          text: item.value,
          fontFamily: font,
          fontSize: 15,
          fontWeight: '700',
          color: pal.primary,
          backgroundColor: 'transparent',
          align: 'center',
          lineHeight: 1.2,
        })
      );
    }
    return els;
  }

  if (kind === 'org_chart') {
    const rootW = 280;
    const rootH = 104;
    const rootX = Math.round((cw - rootW) / 2);
    const rootY = 114;
    const root = items[0] ?? { value: 'Lead', label: 'Director', detail: '' };
    const count = 3;
    const gap = 22;
    const childW = Math.round((innerW - gap * (count - 1)) / count);
    const childH = 138;
    const childY = 288;

    els.push(
      mkShape({
        x: Math.round(cw / 2) - 2,
        y: rootY + rootH,
        width: 4,
        height: 44,
        shapeKind: 'rect',
        fill: '#94A3B8',
        stroke: 'transparent',
        strokeWidth: 0,
        cornerRadius: 0,
      }),
      mkShape({
        x: padX + Math.round(childW / 2),
        y: rootY + rootH + 40,
        width: innerW - childW,
        height: 4,
        shapeKind: 'rect',
        fill: '#94A3B8',
        stroke: 'transparent',
        strokeWidth: 0,
        cornerRadius: 0,
      }),
      mkShape({
        x: rootX,
        y: rootY,
        width: rootW,
        height: rootH,
        shapeKind: 'rounded',
        fill: pal.primary,
        stroke: 'transparent',
        strokeWidth: 0,
        cornerRadius: 18,
      }),
      mkText({
        x: rootX + 18,
        y: rootY + 14,
        width: rootW - 36,
        height: 22,
        text: root.value,
        fontFamily: bodyFont,
        fontSize: 12,
        fontWeight: '600',
        color: '#BAE6FD',
        backgroundColor: 'transparent',
        align: 'center',
        lineHeight: 1.2,
      }),
      mkText({
        x: rootX + 18,
        y: rootY + 38,
        width: rootW - 36,
        height: 30,
        text: root.label,
        fontFamily: font,
        fontSize: 20,
        fontWeight: '700',
        color: '#FFFFFF',
        backgroundColor: 'transparent',
        align: 'center',
        lineHeight: 1.2,
      }),
      mkText({
        x: rootX + 18,
        y: rootY + 70,
        width: rootW - 36,
        height: 24,
        text: root.detail,
        fontFamily: bodyFont,
        fontSize: 12,
        fontWeight: '400',
        color: '#E2E8F0',
        backgroundColor: 'transparent',
        align: 'center',
        lineHeight: 1.2,
      })
    );

    for (let i = 0; i < count; i++) {
      const item = items[i + 1] ?? { value: 'Dept', label: `Lead ${i + 1}`, detail: '' };
      const orderIdx = isRtl ? count - 1 - i : i;
      const x = padX + orderIdx * (childW + gap);
      els.push(
        mkShape({
          x: x + Math.round(childW / 2) - 2,
          y: rootY + rootH + 44,
          width: 4,
          height: childY - (rootY + rootH + 44),
          shapeKind: 'rect',
          fill: '#94A3B8',
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 0,
        }),
        mkShape({
          x,
          y: childY,
          width: childW,
          height: childH,
          shapeKind: 'rounded',
          fill: pal.surface,
          stroke: '#CBD5E1',
          strokeWidth: 1,
          cornerRadius: 16,
        }),
        mkShape({
          x,
          y: childY,
          width: childW,
          height: 8,
          shapeKind: 'rect',
          fill: i === 1 ? pal.secondary : pal.ink,
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 4,
        }),
        mkText({
          x: x + 16,
          y: childY + 24,
          width: childW - 32,
          height: 22,
          text: item.value,
          fontFamily: bodyFont,
          fontSize: 12,
          fontWeight: '700',
          color: pal.primary,
          backgroundColor: 'transparent',
          align: 'center',
          lineHeight: 1.2,
        }),
        mkText({
          x: x + 16,
          y: childY + 50,
          width: childW - 32,
          height: 30,
          text: item.label,
          fontFamily: font,
          fontSize: 17,
          fontWeight: '700',
          color: pal.ink,
          backgroundColor: 'transparent',
          align: 'center',
          lineHeight: 1.2,
        }),
        mkText({
          x: x + 16,
          y: childY + 86,
          width: childW - 32,
          height: 36,
          text: item.detail,
          fontFamily: bodyFont,
          fontSize: 12,
          fontWeight: '400',
          color: pal.muted,
          backgroundColor: 'transparent',
          align: 'center',
          lineHeight: 1.35,
        })
      );
    }
    return els;
  }

  if (kind === 'before_after') {
    const midGap = 64;
    const panelW = Math.round((innerW - midGap) / 2);
    const panelH = Math.min(316, ch - 170);
    const y0 = 122;
    const leftItem = items[0] ?? { value: 'Before', label: 'Current State', detail: '' };
    const rightItem = items[1] ?? { value: 'After', label: 'Future State', detail: '' };
    const xLeft = isRtl ? padX + panelW + midGap : padX;
    const xRight = isRtl ? padX : padX + panelW + midGap;

    els.push(
      mkShape({
        x: xLeft,
        y: y0,
        width: panelW,
        height: panelH,
        shapeKind: 'rounded',
        fill: '#F1F5F9',
        stroke: '#CBD5E1',
        strokeWidth: 1,
        cornerRadius: 18,
      }),
      mkText({
        x: xLeft + 24,
        y: y0 + 24,
        width: panelW - 48,
        height: 28,
        text: leftItem.value,
        fontFamily: font,
        fontSize: 14,
        fontWeight: '700',
        color: '#64748B',
        backgroundColor: 'transparent',
        align,
        lineHeight: 1.2,
      }),
      mkText({
        x: xLeft + 24,
        y: y0 + 58,
        width: panelW - 48,
        height: 44,
        text: leftItem.label,
        fontFamily: font,
        fontSize: 23,
        fontWeight: '700',
        color: '#0F172A',
        backgroundColor: 'transparent',
        align,
        lineHeight: 1.2,
      }),
      mkText({
        x: xLeft + 24,
        y: y0 + 116,
        width: panelW - 48,
        height: panelH - 134,
        text: leftItem.detail,
        fontFamily: bodyFont,
        fontSize: 16,
        fontWeight: '400',
        color: '#334155',
        backgroundColor: 'transparent',
        align,
        lineHeight: 1.75,
      }),
      mkShape({
        x: padX + panelW + 14,
        y: y0 + panelH / 2 - 22,
        width: 36,
        height: 44,
        shapeKind: 'arrow_right',
        fill: pal.primary,
        stroke: 'transparent',
        strokeWidth: 0,
        cornerRadius: 4,
        flipX: isRtl,
      }),
      mkShape({
        x: xRight,
        y: y0,
        width: panelW,
        height: panelH,
        shapeKind: 'rounded',
        fill: pal.primary,
        stroke: 'transparent',
        strokeWidth: 0,
        cornerRadius: 18,
      }),
      mkText({
        x: xRight + 24,
        y: y0 + 24,
        width: panelW - 48,
        height: 28,
        text: rightItem.value,
        fontFamily: font,
        fontSize: 14,
        fontWeight: '700',
        color: '#BAE6FD',
        backgroundColor: 'transparent',
        align,
        lineHeight: 1.2,
      }),
      mkText({
        x: xRight + 24,
        y: y0 + 58,
        width: panelW - 48,
        height: 44,
        text: rightItem.label,
        fontFamily: font,
        fontSize: 23,
        fontWeight: '700',
        color: '#FFFFFF',
        backgroundColor: 'transparent',
        align,
        lineHeight: 1.2,
      }),
      mkText({
        x: xRight + 24,
        y: y0 + 116,
        width: panelW - 48,
        height: panelH - 134,
        text: rightItem.detail,
        fontFamily: bodyFont,
        fontSize: 16,
        fontWeight: '400',
        color: '#F1F5F9',
        backgroundColor: 'transparent',
        align,
        lineHeight: 1.75,
      })
    );
    return els;
  }

  if (kind === 'conversion_funnel') {
    const layers = 4;
    const layerH = 66;
    const gap = 14;
    const y0 = 122;
    const colors = [pal.ink, pal.primary, pal.secondary, '#0D9488'];
    for (let i = 0; i < layers; i++) {
      const item = items[i] ?? { value: '—', label: `Stage ${i + 1}`, detail: '' };
      const ratio = 1 - i * 0.16;
      const w = Math.round(innerW * 0.72 * ratio);
      const x = Math.round((cw - w) / 2);
      const y = y0 + i * (layerH + gap);
      els.push(
        mkShape({
          x,
          y,
          width: w,
          height: layerH,
          shapeKind: 'rounded',
          fill: colors[i] ?? pal.primary,
          stroke: 'transparent',
          strokeWidth: 0,
          cornerRadius: 12,
          label: `${item.label}  ·  ${item.value}`,
          labelColor: '#FFFFFF',
          labelSize: 16,
        }),
        mkText({
          x: x + 10,
          y: y + layerH - 22,
          width: w - 20,
          height: 20,
          text: item.detail,
          fontFamily: bodyFont,
          fontSize: 11,
          fontWeight: '400',
          color: '#E2E8F0',
          backgroundColor: 'transparent',
          align: 'center',
          lineHeight: 1.2,
        })
      );
    }
    return els;
  }

  if (kind === 'fishbone_ishikawa') {
    const spineY = 278;
    const problem = items[0] ?? { value: 'Problem', label: 'Root Effect', detail: '' };
    els.push(
      mkShape({ x: padX, y: spineY - 3, width: innerW - 196, height: 6, shapeKind: 'rect', fill: pal.primary, stroke: 'transparent', strokeWidth: 0, cornerRadius: 3 }),
      mkShape({ x: padX + innerW - 190, y: spineY - 54, width: 190, height: 108, shapeKind: 'rounded', fill: pal.primary, stroke: 'transparent', strokeWidth: 0, cornerRadius: 16 }),
      mkText({ x: padX + innerW - 178, y: spineY - 38, width: 166, height: 28, text: problem.label, fontFamily: font, fontSize: 16, fontWeight: '700', color: '#FFFFFF', backgroundColor: 'transparent', align: 'center', lineHeight: 1.2 }),
      mkText({ x: padX + innerW - 178, y: spineY + 2, width: 166, height: 40, text: problem.detail, fontFamily: bodyFont, fontSize: 11.5, fontWeight: '400', color: '#E2E8F0', backgroundColor: 'transparent', align: 'center', lineHeight: 1.3 })
    );
    const causes = [items[1], items[2], items[3], items[1]].slice(0, 3);
    causes.forEach((c, i) => {
      const item = c ?? { value: `Cause ${i + 1}`, label: 'Factor', detail: '' };
      const topSide = i % 2 === 0;
      const cx = padX + 95 + i * 195;
      const boxY = topSide ? 116 : 332;
      els.push(
        mkShape({ x: cx + 70, y: topSide ? 206 : spineY + 3, width: 4, height: 68, shapeKind: 'rect', fill: pal.secondary, stroke: 'transparent', strokeWidth: 0, cornerRadius: 2 }),
        mkShape({ x: cx, y: boxY, width: 176, height: 92, shapeKind: 'rounded', fill: pal.surface, stroke: pal.secondary, strokeWidth: 1.5, cornerRadius: 14 }),
        mkText({ x: cx + 12, y: boxY + 10, width: 152, height: 20, text: item.value.toUpperCase(), fontFamily: bodyFont, fontSize: 10.5, fontWeight: '700', color: pal.primary, backgroundColor: 'transparent', align, lineHeight: 1.2 }),
        mkText({ x: cx + 12, y: boxY + 30, width: 152, height: 24, text: item.label, fontFamily: font, fontSize: 14, fontWeight: '700', color: pal.ink, backgroundColor: 'transparent', align, lineHeight: 1.2 }),
        mkText({ x: cx + 12, y: boxY + 56, width: 152, height: 28, text: item.detail, fontFamily: bodyFont, fontSize: 11, fontWeight: '400', color: pal.muted, backgroundColor: 'transparent', align, lineHeight: 1.25 })
      );
    });
    return els;
  }

  if (kind === 'value_chain') {
    const sup = items[0] ?? { value: 'Support', label: 'Infrastructure & Tech', detail: '' };
    els.push(
      mkShape({ x: padX, y: 114, width: innerW, height: 92, shapeKind: 'rounded', fill: pal.surface, stroke: pal.primary, strokeWidth: 1.5, cornerRadius: 14 }),
      mkText({ x: padX + 20, y: 128, width: innerW - 40, height: 24, text: sup.value, fontFamily: bodyFont, fontSize: 12, fontWeight: '700', color: pal.primary, backgroundColor: 'transparent', align, lineHeight: 1.2 }),
      mkText({ x: padX + 20, y: 154, width: innerW - 40, height: 28, text: sup.label, fontFamily: font, fontSize: 17, fontWeight: '700', color: pal.ink, backgroundColor: 'transparent', align, lineHeight: 1.2 })
    );
    const primGap = 14;
    const primW = Math.round((innerW - primGap * 2) / 3);
    for (let i = 0; i < 3; i++) {
      const it = items[i + 1] ?? { value: `Stage ${i + 1}`, label: 'Primary Step', detail: '' };
      const orderIdx = isRtl ? 2 - i : i;
      const x = padX + orderIdx * (primW + primGap);
      els.push(
        mkShape({ x, y: 230, width: primW, height: 196, shapeKind: 'chevron_right', fill: i === 2 ? pal.primary : i === 1 ? pal.secondary : '#1E293B', stroke: 'transparent', strokeWidth: 0, cornerRadius: 0 }),
        mkText({ x: x + 28, y: 262, width: primW - 56, height: 24, text: it.value, fontFamily: bodyFont, fontSize: 12, fontWeight: '700', color: '#E2E8F0', backgroundColor: 'transparent', align: 'center', lineHeight: 1.2 }),
        mkText({ x: x + 28, y: 294, width: primW - 56, height: 34, text: it.label, fontFamily: font, fontSize: 17, fontWeight: '700', color: '#FFFFFF', backgroundColor: 'transparent', align: 'center', lineHeight: 1.2 }),
        mkText({ x: x + 28, y: 336, width: primW - 56, height: 54, text: it.detail, fontFamily: bodyFont, fontSize: 12.5, fontWeight: '400', color: '#F1F5F9', backgroundColor: 'transparent', align: 'center', lineHeight: 1.35 })
      );
    }
    return els;
  }

  if (kind === 'customer_journey') {
    const gap = 16;
    const cardW = Math.round((innerW - gap * 3) / 4);
    for (let i = 0; i < 4; i++) {
      const it = items[i] ?? { value: '75%', label: `Stage ${i + 1}`, detail: '' };
      const orderIdx = isRtl ? 3 - i : i;
      const x = padX + orderIdx * (cardW + gap);
      const pct = Math.max(20, Math.min(100, parseInt(it.value.replace(/[^0-9]/g, ''), 10) || 65));
      const barH = Math.round((pct / 100) * 110);
      els.push(
        mkShape({ x, y: 122, width: cardW, height: 156, shapeKind: 'rounded', fill: pal.surface, stroke: '#CBD5E1', strokeWidth: 1, cornerRadius: 16 }),
        mkText({ x: x + 14, y: 140, width: cardW - 28, height: 28, text: it.label, fontFamily: font, fontSize: 15, fontWeight: '700', color: pal.ink, backgroundColor: 'transparent', align, lineHeight: 1.2 }),
        mkText({ x: x + 14, y: 176, width: cardW - 28, height: 60, text: it.detail, fontFamily: bodyFont, fontSize: 12.5, fontWeight: '400', color: pal.muted, backgroundColor: 'transparent', align, lineHeight: 1.4 }),
        mkShape({ x, y: 298, width: cardW, height: 122, shapeKind: 'rounded', fill: '#F1F5F9', stroke: 'transparent', strokeWidth: 0, cornerRadius: 14 }),
        mkShape({ x: x + 18, y: 406 - barH, width: cardW - 36, height: barH, shapeKind: 'rounded', fill: i % 2 === 0 ? pal.primary : pal.secondary, stroke: 'transparent', strokeWidth: 0, cornerRadius: 10 }),
        mkText({ x: x + 14, y: 310, width: cardW - 28, height: 24, text: it.value, fontFamily: font, fontSize: 14, fontWeight: '700', color: pal.ink, backgroundColor: 'transparent', align: 'center', lineHeight: 1.2 })
      );
    }
    return els;
  }

  if (kind === 'pdca_cycle') {
    const gap = 18;
    const cw = Math.round((innerW - gap) / 2);
    const chBox = 148;
    const colors = [pal.primary, pal.secondary, '#0F766E', '#4F46E5'];
    for (let i = 0; i < 4; i++) {
      const it = items[i] ?? { value: 'STEP', label: 'Phase', detail: '' };
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = padX + (isRtl ? 1 - col : col) * (cw + gap);
      const y = 122 + row * (chBox + gap);
      els.push(
        mkShape({ x, y, width: cw, height: chBox, shapeKind: 'rounded', fill: pal.surface, stroke: colors[i], strokeWidth: 1.8, cornerRadius: 16 }),
        mkShape({ x: isRtl ? x + cw - 92 : x + 16, y: y + 16, width: 76, height: 28, shapeKind: 'pill', fill: colors[i], stroke: 'transparent', strokeWidth: 0, cornerRadius: 999, label: it.value, labelColor: '#FFFFFF', labelSize: 11 }),
        mkText({ x: x + 18, y: y + 54, width: cw - 36, height: 30, text: it.label, fontFamily: font, fontSize: 19, fontWeight: '700', color: pal.ink, backgroundColor: 'transparent', align, lineHeight: 1.2 }),
        mkText({ x: x + 18, y: y + 88, width: cw - 36, height: 42, text: it.detail, fontFamily: bodyFont, fontSize: 13.5, fontWeight: '400', color: pal.muted, backgroundColor: 'transparent', align, lineHeight: 1.35 })
      );
    }
    return els;
  }

  if (kind === 'pros_cons_balance') {
    const gap = 22;
    const colW = Math.round((innerW - gap) / 2);
    const pros = items.slice(0, 2);
    const cons = items.slice(2, 4);
    const renderSide = (list: InfographicItem[], x: number, head: string, accent: string, bg: string) => {
      els.push(
        mkShape({ x, y: 118, width: colW, height: 320, shapeKind: 'rounded', fill: bg, stroke: accent, strokeWidth: 1.5, cornerRadius: 18 }),
        mkText({ x: x + 20, y: 136, width: colW - 40, height: 30, text: head, fontFamily: font, fontSize: 19, fontWeight: '700', color: accent, backgroundColor: 'transparent', align, lineHeight: 1.2 })
      );
      list.forEach((it, idx) => {
        const y = 186 + idx * 116;
        els.push(
          mkShape({ x: x + 18, y, width: colW - 36, height: 96, shapeKind: 'rounded', fill: '#FFFFFF', stroke: '#E2E8F0', strokeWidth: 1, cornerRadius: 14 }),
          mkText({ x: x + 32, y: y + 16, width: colW - 64, height: 28, text: it.label, fontFamily: font, fontSize: 16, fontWeight: '700', color: pal.ink, backgroundColor: 'transparent', align, lineHeight: 1.2 }),
          mkText({ x: x + 32, y: y + 48, width: colW - 64, height: 34, text: it.detail, fontFamily: bodyFont, fontSize: 13, fontWeight: '400', color: pal.muted, backgroundColor: 'transparent', align, lineHeight: 1.35 })
        );
      });
    };
    renderSide(pros, isRtl ? padX + colW + gap : padX, isRtl ? '✓ المزايا ونقاط القوة' : '✓ Advantages / Pros', '#047857', '#ECFDF5');
    renderSide(cons, isRtl ? padX : padX + colW + gap, isRtl ? '✗ التحديات والمخاطر' : '✗ Risks / Cons', '#BE123C', '#FFF1F2');
    return els;
  }

  if (kind === 'milestone_gantt') {
    const labelW = 240;
    const trackX = padX + labelW + 18;
    const trackW = innerW - labelW - 18;
    const quarters = isRtl ? ['الربع 4', 'الربع 3', 'الربع 2', 'الربع 1'] : ['Q1', 'Q2', 'Q3', 'Q4'];
    quarters.forEach((q, qi) => {
      const qx = trackX + Math.round((trackW / 4) * qi);
      els.push(
        mkText({ x: qx, y: 108, width: Math.round(trackW / 4), height: 24, text: q, fontFamily: bodyFont, fontSize: 12, fontWeight: '700', color: pal.muted, backgroundColor: 'transparent', align: 'center', lineHeight: 1.2 })
      );
    });
    const ranges = [[0, 0.35], [0.2, 0.65], [0.45, 0.88], [0.75, 1]];
    for (let i = 0; i < 4; i++) {
      const it = items[i] ?? { value: '0–50%', label: `Track ${i + 1}`, detail: '' };
      const y = 148 + i * 74;
      const [s, e] = ranges[i];
      const barX = trackX + Math.round(trackW * (isRtl ? 1 - e : s));
      const barW = Math.max(48, Math.round(trackW * (e - s)));
      els.push(
        mkText({ x: padX, y: y + 6, width: labelW, height: 24, text: it.label, fontFamily: font, fontSize: 14, fontWeight: '700', color: pal.ink, backgroundColor: 'transparent', align, lineHeight: 1.2 }),
        mkText({ x: padX, y: y + 30, width: labelW, height: 20, text: it.detail, fontFamily: bodyFont, fontSize: 11.5, fontWeight: '400', color: pal.muted, backgroundColor: 'transparent', align, lineHeight: 1.2 }),
        mkShape({ x: trackX, y: y + 12, width: trackW, height: 34, shapeKind: 'pill', fill: pal.surface, stroke: '#E2E8F0', strokeWidth: 1, cornerRadius: 999 }),
        mkShape({ x: barX, y: y + 12, width: barW, height: 34, shapeKind: 'pill', fill: i % 2 === 0 ? pal.primary : pal.secondary, stroke: 'transparent', strokeWidth: 0, cornerRadius: 999, label: it.value, labelColor: '#FFFFFF', labelSize: 11 })
      );
    }
    return els;
  }

  if (kind === 'architecture_layers') {
    const fills = [pal.primary, pal.secondary, '#0F766E', '#1E293B'];
    for (let i = 0; i < 4; i++) {
      const it = items[i] ?? { value: `L${4 - i}`, label: 'Layer', detail: '' };
      const y = 114 + i * 82;
      const badgeW = 136;
      const badgeX = isRtl ? padX + innerW - badgeW : padX;
      const cardX = isRtl ? padX : padX + badgeW + 14;
      els.push(
        mkShape({ x: badgeX, y, width: badgeW, height: 64, shapeKind: 'rounded', fill: fills[i], stroke: 'transparent', strokeWidth: 0, cornerRadius: 14, label: it.value, labelColor: '#FFFFFF', labelSize: 13 }),
        mkShape({ x: cardX, y, width: innerW - badgeW - 14, height: 64, shapeKind: 'rounded', fill: pal.surface, stroke: '#CBD5E1', strokeWidth: 1, cornerRadius: 14 }),
        mkText({ x: cardX + 20, y: y + 10, width: innerW - badgeW - 54, height: 24, text: it.label, fontFamily: font, fontSize: 15.5, fontWeight: '700', color: pal.ink, backgroundColor: 'transparent', align, lineHeight: 1.2 }),
        mkText({ x: cardX + 20, y: y + 34, width: innerW - badgeW - 54, height: 22, text: it.detail, fontFamily: bodyFont, fontSize: 12.5, fontWeight: '400', color: pal.muted, backgroundColor: 'transparent', align, lineHeight: 1.2 })
      );
    }
    return els;
  }

  if (kind === 'stakeholder_map') {
    const gap = 16;
    const cw = Math.round((innerW - gap) / 2);
    const chBox = 152;
    const fills = ['#EFF6FF', '#F8FAFC', '#ECFDF5', '#FFFBEB'];
    const borders = [pal.primary, '#64748B', '#059669', '#D97706'];
    for (let i = 0; i < 4; i++) {
      const it = items[i] ?? { value: 'Segment', label: 'Quadrant', detail: '' };
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = padX + (isRtl ? 1 - col : col) * (cw + gap);
      const y = 118 + row * (chBox + gap);
      els.push(
        mkShape({ x, y, width: cw, height: chBox, shapeKind: 'rounded', fill: fills[i], stroke: borders[i], strokeWidth: 1.5, cornerRadius: 16 }),
        mkText({ x: x + 18, y: y + 16, width: cw - 36, height: 24, text: it.value, fontFamily: bodyFont, fontSize: 12, fontWeight: '700', color: borders[i], backgroundColor: 'transparent', align, lineHeight: 1.2 }),
        mkText({ x: x + 18, y: y + 46, width: cw - 36, height: 28, text: it.label, fontFamily: font, fontSize: 17, fontWeight: '700', color: pal.ink, backgroundColor: 'transparent', align, lineHeight: 1.2 }),
        mkText({ x: x + 18, y: y + 82, width: cw - 36, height: 48, text: it.detail, fontFamily: bodyFont, fontSize: 13, fontWeight: '400', color: pal.muted, backgroundColor: 'transparent', align, lineHeight: 1.4 })
      );
    }
    return els;
  }

  // Default: bento_summary
  const gap = 18;
  const heroW = Math.round(innerW * 0.44);
  const sideW = innerW - heroW - gap;
  const totalH = Math.min(340, ch - 160);
  const y0 = 118;
  const heroX = isRtl ? padX + sideW + gap : padX;
  const sideX = isRtl ? padX : padX + heroW + gap;
  const hero = items[0] ?? { value: '3.4×', label: 'Headline Impact', detail: '' };

  els.push(
    mkShape({
      x: heroX,
      y: y0,
      width: heroW,
      height: totalH,
      shapeKind: 'rounded',
      fill: pal.primary,
      stroke: 'transparent',
      strokeWidth: 0,
      cornerRadius: 20,
    }),
    mkText({
      x: heroX + 28,
      y: y0 + 48,
      width: heroW - 56,
      height: 82,
      text: hero.value,
      fontFamily: font,
      fontSize: 60,
      fontWeight: '700',
      color: '#FFFFFF',
      backgroundColor: 'transparent',
      align,
      lineHeight: 1.05,
    }),
    mkText({
      x: heroX + 28,
      y: y0 + 148,
      width: heroW - 56,
      height: 40,
      text: hero.label,
      fontFamily: font,
      fontSize: 22,
      fontWeight: '600',
      color: '#E0F2FE',
      backgroundColor: 'transparent',
      align,
      lineHeight: 1.2,
    }),
    mkText({
      x: heroX + 28,
      y: y0 + 196,
      width: heroW - 56,
      height: 110,
      text: hero.detail,
      fontFamily: bodyFont,
      fontSize: 15,
      fontWeight: '400',
      color: '#F1F5F9',
      backgroundColor: 'transparent',
      align,
      lineHeight: 1.55,
    })
  );

  const rowH = Math.round((totalH - gap * 2) / 3);
  for (let i = 0; i < 3; i++) {
    const item = items[i + 1] ?? { value: `0${i + 1}`, label: `Pillar ${i + 1}`, detail: '' };
    const y = y0 + i * (rowH + gap);
    els.push(
      mkShape({
        x: sideX,
        y,
        width: sideW,
        height: rowH,
        shapeKind: 'rounded',
        fill: pal.surface,
        stroke: '#E2E8F0',
        strokeWidth: 1,
        cornerRadius: 16,
      }),
      mkText({
        x: sideX + 22,
        y: y + 18,
        width: sideW - 44,
        height: 30,
        text: `${item.value}  ·  ${item.label}`,
        fontFamily: font,
        fontSize: 17,
        fontWeight: '700',
        color: pal.ink,
        backgroundColor: 'transparent',
        align,
        lineHeight: 1.2,
      }),
      mkText({
        x: sideX + 22,
        y: y + 52,
        width: sideW - 44,
        height: Math.max(30, rowH - 64),
        text: item.detail,
        fontFamily: bodyFont,
        fontSize: 13,
        fontWeight: '400',
        color: pal.muted,
        backgroundColor: 'transparent',
        align,
        lineHeight: 1.4,
      })
    );
  }
  return els;
}
