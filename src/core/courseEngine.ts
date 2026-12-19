let __courseIdCounter = 1;
export function createId(prefix = 'id'): string {
  __courseIdCounter += 1;
  return `${prefix}_${Date.now().toString(36)}_${__courseIdCounter.toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

import { THEMES } from './templates';
import {
  ChartElement,
  EquationElement,
  MediaElement,
  ShapeElement,
  Slide,
  SlideElement,
  TableElement,
  TextElement,
  ThemeSpec,
} from './types';

export type AcademicLevel = 'elementary' | 'middle' | 'high' | 'university';

export type CourseSourceKind =
  | 'file'
  | 'video'
  | 'youtube'
  | 'website'
  | 'audio'
  | 'text'
  | 'ai_generated';

export type CourseLanguage = 'ar' | 'en' | 'fr';

export interface CourseLevelSpec {
  id: AcademicLevel;
  labelEn: string;
  labelAr: string;
  gradesEn: string;
  gradesAr: string;
  descriptionEn: string;
  descriptionAr: string;
  defaultModules: number;
  defaultLessonsPerModule: number;
  defaultThemeId: string;
  defaultWeeks: number;
  pedagogyNoteEn: string;
  pedagogyNoteAr: string;
}

export const COURSE_LEVELS: CourseLevelSpec[] = [
  {
    id: 'elementary',
    labelEn: 'Elementary School',
    labelAr: 'الابتدائي',
    gradesEn: 'Grades 1–6',
    gradesAr: 'الصفوف ١–٦',
    descriptionEn: 'Simple language, fun analogies, hands-on activities & short quizzes.',
    descriptionAr: 'لغة مبسطة، أمثلة ممتعة من الحياة اليومية، أنشطة تفاعلية واختبارات قصيرة.',
    defaultModules: 3,
    defaultLessonsPerModule: 2,
    defaultThemeId: 'gemini-sky-studio',
    defaultWeeks: 6,
    pedagogyNoteEn: 'Use friendly, concrete language (ages 6–12), visual examples, storytelling, and playful discovery activities.',
    pedagogyNoteAr: 'استخدم لغة ودودة ومبسطة تناسب أعمار ٦–١٢ سنة مع أمثلة حسية وقصصية وأنشطة استكشاف ممتعة.',
  },
  {
    id: 'middle',
    labelEn: 'Middle School',
    labelAr: 'المتوسط / الإعدادي',
    gradesEn: 'Grades 7–9',
    gradesAr: 'الصفوف ٧–٩',
    descriptionEn: 'Structured concepts, guided reasoning, experiments & skill checks.',
    descriptionAr: 'مفاهيم منظمة، تفكير منطقي موجه، تجارب تطبيقية وتقييمات مرحلية.',
    defaultModules: 4,
    defaultLessonsPerModule: 2,
    defaultThemeId: 'nordic-emerald',
    defaultWeeks: 8,
    pedagogyNoteEn: 'Bridge concrete facts to structured scientific/critical thinking (ages 12–15) with clear step-by-step examples.',
    pedagogyNoteAr: 'اربط الحقائق اليومية بالتفكير العلمي والمنهجي المنظم لأعمار ١٢–١٥ سنة مع أمثلة خطوة بخطوة.',
  },
  {
    id: 'high',
    labelEn: 'High School',
    labelAr: 'الثانوي',
    gradesEn: 'Grades 10–12',
    gradesAr: 'الصفوف ١٠–١٢',
    descriptionEn: 'Exam-ready depth, formulas, analytical tables & applied problem-solving.',
    descriptionAr: 'عمق تأهيلي للاختبارات، معادلات وقوانين، جداول تحليلية وحل مسائل تطبيقية.',
    defaultModules: 4,
    defaultLessonsPerModule: 2,
    defaultThemeId: 'slate-executive',
    defaultWeeks: 10,
    pedagogyNoteEn: 'Provide rigorous exam-ready mastery (ages 15–18) with formal definitions, formulas, worked problems, and critical analysis.',
    pedagogyNoteAr: 'قدّم محتوى دقيقاً ومؤهلاً للاختبارات النهائية والجامعية مع تعريفات رسمية وقوانين ومسائل محلولة.',
  },
  {
    id: 'university',
    labelEn: 'University & Postgraduate',
    labelAr: 'الجامعي والدراسات العليا',
    gradesEn: 'BSc / MSc / PhD',
    gradesAr: 'بكالوريوس / ماجستير / دكتوراه',
    descriptionEn: 'Academic rigor, formal proofs/models, research citations & seminars.',
    descriptionAr: 'صرامة أكاديمية، نماذج ومعادلات متقدمة، مراجع بحثية ومشاريع تطبيقية.',
    defaultModules: 5,
    defaultLessonsPerModule: 2,
    defaultThemeId: 'oxford-ivory',
    defaultWeeks: 12,
    pedagogyNoteEn: 'Deliver university-grade academic depth: formal definitions, mathematical/theoretical frameworks, empirical case studies, and citations.',
    pedagogyNoteAr: 'قدّم عمقاً جامعياً أكاديمياً يشمل الأطر النظرية، المعادلات الرسمية، دراسات الحالة التطبيقية، والمراجع العلمية.',
  },
];

export interface CourseFieldSpec {
  id: string;
  labelEn: string;
  labelAr: string;
}

export const COURSE_FIELDS: CourseFieldSpec[] = [
  { id: 'mathematics', labelEn: 'Mathematics & Statistics', labelAr: 'الرياضيات والإحصاء' },
  { id: 'physics', labelEn: 'Physics & Astronomy', labelAr: 'الفيزياء والفلك' },
  { id: 'chemistry', labelEn: 'Chemistry & Materials', labelAr: 'الكيمياء والمواد' },
  { id: 'biology', labelEn: 'Biology & Life Sciences', labelAr: 'الأحياء وعلوم الحياة' },
  { id: 'computer_science', labelEn: 'Computer Science & AI', labelAr: 'علوم الحاسوب والذكاء الاصطناعي' },
  { id: 'engineering', labelEn: 'Engineering & Architecture', labelAr: 'الهندسة والعمارة' },
  { id: 'medicine', labelEn: 'Medicine & Health Sciences', labelAr: 'الطب والعلوم الصحية' },
  { id: 'economics', labelEn: 'Economics & Finance', labelAr: 'الاقتصاد والمالية' },
  { id: 'business', labelEn: 'Business & Management', labelAr: 'إدارة الأعمال والتسويق' },
  { id: 'law', labelEn: 'Law & Political Science', labelAr: 'القانون والعلوم السياسية' },
  { id: 'languages', labelEn: 'Languages & Literature', labelAr: 'اللغات والآداب' },
  { id: 'history', labelEn: 'History & Social Studies', labelAr: 'التاريخ والعلوم الاجتماعية' },
  { id: 'geography', labelEn: 'Geography & Earth Sciences', labelAr: 'الجغرافيا وعلوم الأرض' },
  { id: 'arts', labelEn: 'Arts, Media & Design', labelAr: 'الفنون والإعلام والتصميم' },
];

export interface CourseSourceItem {
  id: string;
  kind: CourseSourceKind;
  title: string;
  location: string; // URL, filename, or note tag
  content: string; // Extracted or pasted educational text
  durationOrSize?: string;
  status: 'ready' | 'loading' | 'error';
  error?: string;
  embedUrl?: string; // For playable YouTube/Vimeo/video sources
}

export interface CourseQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CourseLesson {
  id: string;
  title: string;
  bullets: string[];
  example?: string;
  equation?: string;
  speakerNotes: string;
  mediaUrl?: string;
  mediaTitle?: string;
}

export interface CourseModule {
  id: string;
  weekLabel: string;
  title: string;
  summary: string;
  objectives: string[];
  keyConcepts: string[];
  lessons: CourseLesson[];
  activity: string;
  quiz: CourseQuizQuestion[];
}

export interface CourseGradingItem {
  label: string;
  weight: number;
}

export interface CourseBlueprint {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  level: AcademicLevel;
  field: string;
  language: CourseLanguage;
  isRtl: boolean;
  instructor: string;
  durationWeeks: number;
  description: string;
  themeId: string;
  objectives: string[];
  modules: CourseModule[];
  grading: CourseGradingItem[];
  references: string[];
  sources: CourseSourceItem[];
}

export interface BuildCourseSlidesOptions {
  includeOverview?: boolean;
  includeSyllabusTable?: boolean;
  includeGradingChart?: boolean;
  includeActivities?: boolean;
  includeQuizzes?: boolean;
  includeEquations?: boolean;
  includeEmbeddedMedia?: boolean;
  includeReferences?: boolean;
  canvasWidth?: number;
  canvasHeight?: number;
}

export function getLevelSpec(level: AcademicLevel): CourseLevelSpec {
  return COURSE_LEVELS.find((l) => l.id === level) ?? COURSE_LEVELS[3];
}

export function getFieldLabel(fieldId: string, isAr: boolean): string {
  const match = COURSE_FIELDS.find((f) => f.id === fieldId);
  if (!match) return fieldId;
  return isAr ? match.labelAr : match.labelEn;
}

export function extractYouTubeId(rawUrl: string): string | null {
  try {
    const u = new URL(rawUrl.trim());
    const host = u.hostname.toLowerCase();
    if (host.includes('youtu.be')) {
      const id = u.pathname.replace(/^\/+/, '').split('/')[0];
      return /^[a-zA-Z0-9_-]{6,15}$/.test(id) ? id : null;
    }
    if (host.includes('youtube.com') || host.includes('youtube-nocookie.com')) {
      const v = u.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{6,15}$/.test(v)) return v;
      const parts = u.pathname.split('/').filter(Boolean);
      const markerIdx = parts.findIndex((p) => p === 'embed' || p === 'shorts' || p === 'live' || p === 'v');
      if (markerIdx >= 0 && parts[markerIdx + 1] && /^[a-zA-Z0-9_-]{6,15}$/.test(parts[markerIdx + 1])) {
        return parts[markerIdx + 1];
      }
    }
  } catch {
    return null;
  }
  return null;
}

export function detectSourceKind(value: string): CourseSourceKind {
  const trimmed = value.trim().toLowerCase();
  if (extractYouTubeId(value)) return 'youtube';
  if (/^https?:\/\//.test(trimmed)) {
    if (/(vimeo\.com|dailymotion\.com|loom\.com|\.(mp4|webm|mov|m3u8)(\?|#|$))/.test(trimmed)) {
      return 'video';
    }
    if (/\.(mp3|wav|m4a|ogg|flac)(\?|#|$)/.test(trimmed)) {
      return 'audio';
    }
    return 'website';
  }
  if (/\.(mp4|webm|mov|mkv|avi)$/i.test(trimmed)) return 'video';
  if (/\.(mp3|wav|m4a|ogg|flac|aac)$/i.test(trimmed)) return 'audio';
  return 'file';
}

export function isValidSafeExternalUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function getCourseStats(bp: CourseBlueprint): {
  modules: number;
  lessons: number;
  quizzes: number;
  sources: number;
  estimatedSlides: number;
} {
  const modules = bp.modules.length;
  const lessons = bp.modules.reduce((sum, m) => sum + m.lessons.length, 0);
  const quizzes = bp.modules.reduce((sum, m) => sum + m.quiz.length, 0);
  const sources = bp.sources.length;
  const estimatedSlides =
    1 + // Cover
    1 + // Overview & Objectives
    1 + // Syllabus table
    (bp.grading.length > 0 ? 1 : 0) + // Grading chart
    modules + // Module divider slides
    lessons + // Lesson slides
    bp.modules.filter((m) => m.activity.trim().length > 0).length + // Activities
    bp.modules.filter((m) => m.quiz.length > 0).length + // Quiz slides
    1 + // References
    1; // Summary / Closing
  return { modules, lessons, quizzes, sources, estimatedSlides };
}

export function createEmptyCourseBlueprint(
  level: AcademicLevel = 'university',
  language: CourseLanguage = 'ar',
  field = 'computer_science'
): CourseBlueprint {
  const spec = getLevelSpec(level);
  const isAr = language === 'ar';
  return {
    id: createId('course'),
    code: isAr ? 'CRS-101' : 'CRS-101',
    title: isAr ? 'مقرر جديد من الصفر' : language === 'fr' ? 'Nouveau Cours' : 'New Custom Course',
    subtitle: isAr ? `${spec.labelAr} · ${getFieldLabel(field, true)}` : `${spec.labelEn} · ${getFieldLabel(field, false)}`,
    level,
    field,
    language,
    isRtl: isAr,
    instructor: isAr ? 'الأستاذ / المحاضر' : language === 'fr' ? 'Enseignant' : 'Instructor',
    durationWeeks: spec.defaultWeeks,
    description: isAr
      ? 'وصف مختصر لأهداف المقرر ومحاوره الأساسية ومخرجات التعلم المتوقعة.'
      : 'Concise overview of course scope, structure, and expected learner outcomes.',
    themeId: spec.defaultThemeId,
    objectives: isAr
      ? [
          'فهم المفاهيم والمبادئ الأساسية للوحدة الأولى وتطبيقها.',
          'تحليل المشكلات العملية باستخدام الأدوات المنهجية المناسبة.',
          'تقديم حلول ومشاريع تطبيقية مبنية على الأدلة والبيانات.',
        ]
      : [
          'Understand and apply core foundational principles of the subject.',
          'Analyze practical problems using structured methods and tools.',
          'Design evidence-based solutions and demonstrate mastery in assessments.',
        ],
    modules: [
      {
        id: createId('mod'),
        weekLabel: isAr ? 'الأسبوع ١–٢' : 'Weeks 1–2',
        title: isAr ? 'الوحدة الأولى: المدخل والمفاهيم الأساسية' : 'Module 1: Foundations & Core Concepts',
        summary: isAr ? 'تعريف شامل بالمجال وأهميته وتطبيقاته الواقعية.' : 'Core definitions, scope, and real-world applications.',
        objectives: [isAr ? 'استيعاب المصطلحات الرئيسية' : 'Master key terminology'],
        keyConcepts: isAr ? ['المفهوم الأساسي', 'المنهجية', 'التطبيق'] : ['Core Concept', 'Methodology', 'Application'],
        lessons: [
          {
            id: createId('lsn'),
            title: isAr ? 'مقدمة إلى المفاهيم الرئيسية' : 'Introduction to Key Concepts',
            bullets: isAr
              ? [
                  'تعريف المجال وحدوده المعرفية وأهميته المعاصرة.',
                  'استعراض المكونات الأساسية والعلاقة بينها.',
                  'أمثلة تطبيقية واضحة من الحياة العملية والعلمية.',
                ]
              : [
                  'Define the scope, history, and modern significance of the topic.',
                  'Break down foundational components and how they interact.',
                  'Explore concrete real-world examples and case highlights.',
                ],
            example: isAr ? 'مثال تطبيقي بسيط يوضح الفكرة الأساسية للطلبة.' : 'Worked example demonstrating the foundational concept.',
            speakerNotes: isAr ? 'اشرح المفاهيم الأساسية واربطها بتجارب الطلبة اليومية.' : 'Introduce the core ideas and connect them to learner experience.',
          },
        ],
        activity: isAr
          ? 'نشاط تفاعلي: مناقشة جماعية قصيرة أو تطبيق عملي لربط الدرس بالواقع.'
          : 'Hands-on activity: Short group discussion or practical application exercise.',
        quiz: [
          {
            id: createId('qz'),
            question: isAr ? 'ما الهدف الأساسي من دراسة هذه الوحدة؟' : 'What is the primary goal of this module?',
            options: isAr
              ? ['بناء قاعدة معرفية متينة وتطبيقها', 'حفظ النصوص دون فهم', 'تجاهل الأمثلة الواقعية', 'الاعتماد على التخمين']
              : ['Build and apply foundational mastery', 'Memorize without context', 'Skip practical examples', 'Rely on guesswork'],
            correctIndex: 0,
            explanation: isAr
              ? 'يركز التعلم الفعال على فهم الأسس وتطبيقها في مواقف حقيقية.'
              : 'Effective learning prioritizes conceptual clarity and practical application.',
          },
        ],
      },
    ],
    grading: isAr
      ? [
          { label: 'المشاركة والأنشطة', weight: 15 },
          { label: 'الواجبات والمشاريع', weight: 25 },
          { label: 'الاختبار النصفي', weight: 25 },
          { label: 'الاختبار النهائي', weight: 35 },
        ]
      : [
          { label: 'Participation & Activities', weight: 15 },
          { label: 'Assignments & Labs', weight: 25 },
          { label: 'Midterm Assessment', weight: 25 },
          { label: 'Final Exam / Project', weight: 35 },
        ],
    references: isAr
      ? ['المرجع الأساسي للمقرر — إصدار محدث.', 'مصادر تعليمية ومقاطع فيديو داعمة.']
      : ['Primary Course Textbook — Latest Edition.', 'Supplemental open educational resources and video lectures.'],
    sources: [],
  };
}

export const STARTER_COURSE_TEMPLATES: CourseBlueprint[] = [
  {
    id: 'tpl_univ_stats',
    code: 'STAT-301',
    title: 'Probability, Statistics & Data Science',
    subtitle: 'University · BSc Quantitative Track',
    level: 'university',
    field: 'mathematics',
    language: 'en',
    isRtl: false,
    instructor: 'Faculty of Mathematical Sciences',
    durationWeeks: 12,
    description: 'Comprehensive undergraduate course covering probability axioms, statistical inference, regression modeling, and applied computational labs.',
    themeId: 'oxford-ivory',
    objectives: [
      'Formulate probability models using discrete and continuous distributions.',
      'Conduct hypothesis testing, confidence intervals, and power analyses.',
      'Build and diagnose multiple linear regression models with real datasets.',
      'Communicate empirical conclusions rigorously with visual diagnostics.',
    ],
    modules: [
      {
        id: 'u_m1',
        weekLabel: 'Weeks 1–3',
        title: 'Probability Theory & Random Variables',
        summary: 'Foundations of uncertainty, Bayes theorem, expectation, and key parametric distributions.',
        objectives: ['Apply conditional probability and Bayes rule', 'Compute moments of common distributions'],
        keyConcepts: ['Bayes Theorem', 'PMF / PDF', 'Expectation & Variance', 'Normal Distribution'],
        lessons: [
          {
            id: 'u_l1',
            title: 'Conditional Probability & Bayes Theorem',
            bullets: [
              'Axiomatic probability space (Ω, F, P) and law of total probability.',
              'Updating prior beliefs with observed evidence via likelihood ratios.',
              'Diagnostic testing example: base-rate fallacy in clinical screening.',
            ],
            example: 'If disease prevalence is 1%, sensitivity 99%, specificity 95%, then P(D|+) ≈ 16.7%.',
            equation: 'P(A \\mid B) = \\frac{P(B \\mid A) P(A)}{P(B)}',
            speakerNotes: 'Walk students step by step through the medical screening tree diagram before generalizing Bayes theorem.',
          },
          {
            id: 'u_l2',
            title: 'Expectation, Variance & CLT',
            bullets: [
              'Linearity of expectation and variance properties for independent variables.',
              'Gaussian, Poisson, Binomial, and Exponential model families.',
              'Central Limit Theorem: asymptotic normality of standardized sample means.',
            ],
            example: 'Averaging n=36 skewed service times produces an approximately normal sampling distribution.',
            equation: '\\bar{X}_n \\xrightarrow{d} \\mathcal{N}\\!\\left(\\mu, \\frac{\\sigma^2}{n}\\right)',
            speakerNotes: 'Demonstrate with a live simulation comparing sample sizes n=5, n=15, and n=50.',
          },
        ],
        activity: 'Lab 1: Simulate 10,000 samples from an Exponential(λ) distribution and inspect the empirical distribution of sample means.',
        quiz: [
          {
            id: 'u_q1',
            question: 'According to the Central Limit Theorem, as sample size n grows, the standard error of the mean:',
            options: ['Decreases proportionally to 1/√n', 'Remains constant', 'Increases linearly with n', 'Becomes zero at n = 30'],
            correctIndex: 0,
            explanation: 'The standard error is σ/√n, so quadrupling n halves the standard error.',
          },
          {
            id: 'u_q2',
            question: 'When base rate P(D) is very low, a positive result from a moderately specific test often yields:',
            options: ['A surprisingly low posterior probability P(D|+)', '100% certainty of disease', 'Zero false positives', 'Independent events'],
            correctIndex: 0,
            explanation: 'False positives from the large healthy majority can outnumber true positives.',
          },
        ],
      },
      {
        id: 'u_m2',
        weekLabel: 'Weeks 4–7',
        title: 'Statistical Inference & Hypothesis Testing',
        summary: 'Point estimation, confidence intervals, p-values, t-tests, and ANOVA.',
        objectives: ['Construct valid confidence intervals', 'Interpret Type I/II errors and effect sizes'],
        keyConcepts: ['MLE', 'Confidence Interval', 'p-value', 'ANOVA F-test'],
        lessons: [
          {
            id: 'u_l3',
            title: 'Confidence Intervals & Welch t-Test',
            bullets: [
              'Constructing 95% intervals for unknown means using Student-t quantiles.',
              'Comparing two independent groups without assuming equal population variance.',
              'Reporting effect size (Cohen’s d) alongside statistical significance.',
            ],
            example: 'Two teaching cohorts yield diff = +6.4 pts, 95% CI [2.1, 10.7], p = 0.004.',
            equation: 't = \\frac{\\bar{x}_1 - \\bar{x}_2}{\\sqrt{s_1^2/n_1 + s_2^2/n_2}}',
            speakerNotes: 'Emphasize why statistical significance alone never establishes practical magnitude.',
          },
        ],
        activity: 'Workshop: Critique a published empirical abstract for p-hacking, sample bias, and missing confidence intervals.',
        quiz: [
          {
            id: 'u_q3',
            question: 'Which statement correctly describes a 95% confidence interval?',
            options: [
              '95% of identically constructed intervals capture the true parameter in repeated sampling',
              'The parameter moves randomly inside the interval 95% of the time',
              '95% of sample data points lie inside the interval',
              'The null hypothesis has 95% chance of being false',
            ],
            correctIndex: 0,
            explanation: 'Confidence refers to the long-run coverage frequency of the estimation procedure.',
          },
        ],
      },
      {
        id: 'u_m3',
        weekLabel: 'Weeks 8–12',
        title: 'Regression Modeling & Diagnostics',
        summary: 'Ordinary least squares, multicollinearity, residual analysis, and predictive validation.',
        objectives: ['Fit and interpret multivariate OLS coefficients', 'Validate assumptions via residuals and cross-validation'],
        keyConcepts: ['OLS', 'R² & Adjusted R²', 'Residuals', 'Cross-Validation'],
        lessons: [
          {
            id: 'u_l4',
            title: 'Multiple Linear Regression & Model Fit',
            bullets: [
              'Minimizing sum of squared residuals to obtain closed-form β estimates.',
              'Holding covariates constant (ceteris paribus) when interpreting partial slopes.',
              'Comparing Adjusted R², AIC/BIC, and out-of-sample RMSE.',
            ],
            example: 'Housing price increases $125/sq ft holding location tier and age constant.',
            equation: '\\hat{\\beta} = (X^T X)^{-1} X^T y',
            speakerNotes: 'Highlight residual vs fitted plots to catch heteroscedasticity and nonlinearity.',
          },
        ],
        activity: 'Capstone Project: Build a reproducible regression report on a real open dataset with residual diagnostics and executive summary.',
        quiz: [
          {
            id: 'u_q4',
            question: 'Adding an irrelevant predictor to an OLS model will always cause R² to:',
            options: ['Stay the same or increase slightly', 'Decrease significantly', 'Become negative', 'Equal zero'],
            correctIndex: 0,
            explanation: 'Raw R² is non-decreasing in model dimension; use Adjusted R² or CV error instead.',
          },
        ],
      },
    ],
    grading: [
      { label: 'Weekly Labs', weight: 20 },
      { label: 'Problem Sets', weight: 15 },
      { label: 'Midterm Exam', weight: 25 },
      { label: 'Capstone Project', weight: 40 },
    ],
    references: [
      'Casella, G. & Berger, R. — Statistical Inference (2nd ed.).',
      'James, G. et al. — An Introduction to Statistical Learning.',
      'Wasserman, L. — All of Statistics.',
    ],
    sources: [],
  },
  {
    id: 'tpl_high_physics_ar',
    code: 'PHY-12',
    title: 'الفيزياء الحديثة والطاقة المتجددة',
    subtitle: 'المرحلة الثانوية · المسار العلمي',
    level: 'high',
    field: 'physics',
    language: 'ar',
    isRtl: true,
    instructor: 'قسم الفيزياء والعلوم',
    durationWeeks: 10,
    description: 'مقرر تطبيقي شامل يشرح الطاقة والكهرباء والألواح الشمسية ومبادئ الفيزياء الحديثة بأمثلة محلولة ومسائل اختبارية.',
    themeId: 'slate-executive',
    objectives: [
      'تحليل تحولات الطاقة وحساب الكفاءة الفيزيائية للأنظمة الحرارية والكهربائية.',
      'تفسير التأثير الكهروضوئي ومبدأ عمل الخلايا الشمسية الحديثة.',
      'حل مسائل كمية حول القدرة والطاقة والجهد والتيار بثقة عالية.',
    ],
    modules: [
      {
        id: 'h_m1',
        weekLabel: 'الأسبوع ١–٤',
        title: 'الشغل والطاقة والكفاءة',
        summary: 'قانون حفظ الطاقة وحساب القدرة الكهربائية وكفاءة التحويل.',
        objectives: ['حساب الشغل والطاقة الحركية', 'تحديد كفاءة الأنظمة الطاقية'],
        keyConcepts: ['حفظ الطاقة', 'القدرة', 'الكفاءة'],
        lessons: [
          {
            id: 'h_l1',
            title: 'قوانين الطاقة الحركية والوضع',
            bullets: [
              'الطاقة لا تفنى ولا تستحدث بل تتحول من صورة إلى أخرى في النظام المعزول.',
              'العلاقة التربيعية بين الطاقة الحركية وسرعة الجسم المتحرك.',
              'حساب الفاقد الحراري وتفسير سبب بقاء الكفاءة أقل من ١٠٠٪.',
            ],
            example: 'سيارة كتلتها 1000 كجم تتحرك بسرعة 20 م/ث تمتلك طاقة حركية قدرها 200 كيلوجول.',
            equation: 'K = \\frac{1}{2} m v^2',
            speakerNotes: 'اطلب من الطلبة مقارنة الطاقة الحركية عند مضاعفة السرعة مقابل مضاعفة الكتلة.',
          },
        ],
        activity: 'تجربة عملية: قياس كفاءة محول كهربائي أو شاحن هاتفي وحساب القدرة الداخلة والخارجة.',
        quiz: [
          {
            id: 'h_q1',
            question: 'إذا تضاعفت سرعة جسم متحرك فإن طاقته الحركية:',
            options: ['تتضاعف أربع مرات', 'تتضاعف مرتين', 'تبقى ثابتة', 'تنخفض إلى النصف'],
            correctIndex: 0,
            explanation: 'لأن الطاقة الحركية تتناسب طردياً مع مربع السرعة.',
          },
        ],
      },
      {
        id: 'h_m2',
        weekLabel: 'الأسبوع ٥–١٠',
        title: 'الخلايا الشمسية والتأثير الكهروضوئي',
        summary: 'فهم الفوتونات وطاقة العتبة وتطبيقات الطاقة المتجددة النظيفة.',
        objectives: ['شرح مبدأ انبعاث الإلكترونات بالضوء', 'حساب طاقة الفوتون'],
        keyConcepts: ['الفوتون', 'دالة الشغل', 'الطاقة الشمسية'],
        lessons: [
          {
            id: 'h_l2',
            title: 'الفوتونات والطاقة الشمسية',
            bullets: [
              'ينتقل الضوء في حزم طاقة مكمّاة تسمى الفوتونات تتناسب طاقتها مع التردد.',
              'دور أشباه الموصلات (السيليكون) في تحويل الضوء مباشرة إلى تيار مستمر.',
              'مقارنة كفاءة وتكلفة الطاقة الشمسية وطاقة الرياح في المنطقة العربية.',
            ],
            example: 'فوتون ضوء أزرق بتردد أعلى يحمل طاقة أكبر من فوتون الضوء الأحمر.',
            equation: 'E = h f = \\frac{h c}{\\lambda}',
            speakerNotes: 'اربط الدرس بمشاريع الطاقة الشمسية العملاقة الحديثة في المنطقة.',
          },
        ],
        activity: 'مشروع مصغّر: تصميم منظومة شمسية منزلية مبسطة وحساب عدد الألواح المطلوبة.',
        quiz: [
          {
            id: 'h_q2',
            question: 'تعتمد طاقة الفوتون الواحد بشكل مباشر على:',
            options: ['تردده', 'شدة الإضاءة فقط', 'كتلة اللوح', 'مساحة الغرفة'],
            correctIndex: 0,
            explanation: 'طاقة الفوتون تساوي ثابت بلانك مضروباً في التردد (E = hf).',
          },
        ],
      },
    ],
    grading: [
      { label: 'التجارب والأنشطة', weight: 20 },
      { label: 'الاختبارات القصيرة', weight: 20 },
      { label: 'الاختبار النصفي', weight: 25 },
      { label: 'الاختبار النهائي', weight: 35 },
    ],
    references: ['كتاب الفيزياء للمرحلة الثانوية.', 'بوابة الطاقة المتجددة — تقارير وكالة الطاقة الدولية.'],
    sources: [],
  },
  {
    id: 'tpl_middle_coding_ar',
    code: 'CS-08',
    title: 'أساسيات البرمجة والتفكير الخوارزمي',
    subtitle: 'المرحلة المتوسطة · مهارات المستقبل',
    level: 'middle',
    field: 'computer_science',
    language: 'ar',
    isRtl: true,
    instructor: 'قسم الحاسوب والتقنية',
    durationWeeks: 8,
    description: 'مدخل ممتع وعملي لبناء الخوارزميات والمخططات الانسيابية والمنطق البرمجي وتصميم مشروع تفاعلي بسيط.',
    themeId: 'nordic-emerald',
    objectives: [
      'تقسيم المشكلات الكبيرة إلى خطوات صغيرة منطقية (التحليل الخوارزمي).',
      'استخدام الشروط والحلقات التكرارية لحل تحديات برمجية بسيطة.',
      'بناء وتجربة برنامج أو لعبة تعليمية قصيرة ضمن فريق.',
    ],
    modules: [
      {
        id: 'm_m1',
        weekLabel: 'الأسبوع ١–٤',
        title: 'الخوارزميات والمخططات الانسيابية',
        summary: 'كيف نفكر مثل الحاسوب ونكتب خطوات واضحة بدون غموض.',
        objectives: ['كتابة خوارزمية مرتبة', 'رسم مخطط انسيابي صحيح'],
        keyConcepts: ['الخوارزمية', 'الشرط', 'التكرار'],
        lessons: [
          {
            id: 'm_l1',
            title: 'ما هي الخوارزمية في حياتنا اليومية؟',
            bullets: [
              'الخوارزمية هي مجموعة خطوات متسلسلة ومحددة لحل مشكلة ما.',
              'نستخدم الخوارزميات يومياً مثل وصفة الطعام أو إرشادات الوصول لمكان.',
              'تحويل الخطوات النصية إلى رموز مخطط انسيابي (بداية، قرار، إجراء).',
            ],
            example: 'خوارزمية التحقق من نجاح الطالب: إذا كانت الدرجة ≥ ٥٠ اطبع "ناجح" وإلا اطبع "أعد المحاولة".',
            speakerNotes: 'اجعل الطلبة يكتبون خطوات تحضير الشاي بدقة شديدة ثم ناقش الأخطاء المنطقية.',
          },
        ],
        activity: 'تحدي الصف: ارسم مخططاً انسيابياً للعبة تخمين الرقم السري من ١ إلى ١٠٠.',
        quiz: [
          {
            id: 'm_q1',
            question: 'أي شكل يُستخدم عادةً لتمثيل القرار (نعم/لا) في المخطط الانسيابي؟',
            options: ['المعيّن', 'الدائرة', 'المستقيم', 'النجمة'],
            correctIndex: 0,
            explanation: 'شكل المعيّن مخصص للعمليات الشرطية واتخاذ القرار.',
          },
        ],
      },
      {
        id: 'm_m2',
        weekLabel: 'الأسبوع ٥–٨',
        title: 'المتغيرات والحلقات والمشروع الختامي',
        summary: 'تخزين البيانات وتكرار الأوامر بذكاء لإنتاج برنامج حقيقي.',
        objectives: ['استخدام المتغيرات لحفظ النتيجة', 'تقليل التكرار باستخدام الحلقات'],
        keyConcepts: ['المتغير', 'الحلقة التكرارية', 'تصحيح الأخطاء'],
        lessons: [
          {
            id: 'm_l2',
            title: 'قوة التكرار الذكي وتصحيح الأخطاء',
            bullets: [
              'المتغيرات تشبه الصناديق المسماة التي نضع بداخلها الأرقام أو النصوص.',
              'الحلقات التكرارية توفر الوقت وتجعل الكود أقصر وأسهل للقراءة.',
              'الأخطاء البرمجية أمر طبيعي ونعالجها بالتجربة والفحص الهادئ.',
            ],
            example: 'بدلاً من كتابة "أضف نقطة" عشر مرات، نستخدم حلقة تكرارية تنفّذ ذلك مرة واحدة.',
            speakerNotes: 'شجع الطلبة على اعتبار تصحيح الأخطاء (Debugging) كلغز ممتع.',
          },
        ],
        activity: 'مشروع جماعي: صمّم اختباراً تفاعلياً قصيراً من ٥ أسئلة يحسب النتيجة النهائية.',
        quiz: [
          {
            id: 'm_q2',
            question: 'لماذا نستخدم الحلقات التكرارية في البرمجة؟',
            options: ['لتنفيذ أمر معين عدة مرات دون إعادة كتابته', 'لإبطاء البرنامج', 'لمسح الشاشة فقط', 'لإلغاء المتغيرات'],
            correctIndex: 0,
            explanation: 'الحلقات التكرارية تختصر الكود وتزيد دقته وسهولة صيانته.',
          },
        ],
      },
    ],
    grading: [
      { label: 'التحديات الصفية', weight: 25 },
      { label: 'الواجبات التطبيقية', weight: 25 },
      { label: 'المشروع الختامي', weight: 50 },
    ],
    references: ['دليل مهارات البرمجة للمرحلة المتوسطة.', 'منصة Scratch & Python التفاعلية للتعليم.'],
    sources: [],
  },
  {
    id: 'tpl_elem_water_ar',
    code: 'SCI-04',
    title: 'رحلة الماء والطبيعة حولنا',
    subtitle: 'المرحلة الابتدائية · العلوم الممتعة',
    level: 'elementary',
    field: 'geography',
    language: 'ar',
    isRtl: true,
    instructor: 'معمل العلوم الصغير',
    durationWeeks: 6,
    description: 'مقرر مصور وممتع يستكشف فيه التلاميذ سر دورة الماء وحالات المادة وكيفية حماية بيئتنا بأسلوب قصصي وتجارب آمنة.',
    themeId: 'gemini-sky-studio',
    objectives: [
      'التعرف على حالات الماء الثلاث: الصلبة والسائلة والغازية.',
      'شرح رحلة قطرة الماء في الطبيعة (تبخر، تكاثف، هطول).',
      'اقتراح طرق بسيطة لترشيد استهلاك الماء في المنزل والمدرسة.',
    ],
    modules: [
      {
        id: 'e_m1',
        weekLabel: 'الأسبوع ١–٣',
        title: 'حالات الماء العجيبة',
        summary: 'كيف يتحول الماء بين الثلج والماء السائل والبخار؟',
        objectives: ['تمييز حالات الماء الثلاث باللمس والمشاهدة'],
        keyConcepts: ['الثلج', 'السائل', 'البخار'],
        lessons: [
          {
            id: 'e_l1',
            title: 'مغامرة قطرة الماء مع الحرارة والبرودة',
            bullets: [
              'عندما يبرد الماء كثيراً يتجمد ويصبح ثلجاً صلباً!',
              'في الكوب نرى الماء السائل الذي يأخذ شكل الإناء.',
              'عندما يسخن الماء يطير في الهواء على شكل بخار لطيف.',
            ],
            example: 'مكعب الثلج في يدك يذوب ويتحول إلى ماء لأن يدك دافئة.',
            speakerNotes: 'اعرض كوباً فيه مكعب ثلج ودع التلاميذ يلاحظون التغير بأنفسهم.',
          },
        ],
        activity: 'نشاط ممتع: ارسم ٣ وجوه مضحكة تعبر عن الثلج والماء والبخار واكتب اسم كل حالة.',
        quiz: [
          {
            id: 'e_q1',
            question: 'ماذا يحدث للماء عندما نضعه في مجمد الثلاجة؟',
            options: ['يتجمد ويصبح ثلجاً', 'يختفي للأبد', 'يصبح رملاً', 'يتحول إلى حجر'],
            correctIndex: 0,
            explanation: 'البرودة الشديدة تحوّل الماء السائل إلى ثلج صلب.',
          },
        ],
      },
      {
        id: 'e_m2',
        weekLabel: 'الأسبوع ٤–٦',
        title: 'دورة الماء وحماية كوكبنا',
        summary: 'من البحر إلى السحاب ثم المطر الجميل وإلى بيوتنا.',
        objectives: ['ترتيب مراحل دورة الماء', 'الحفاظ على كل قطرة ماء'],
        keyConcepts: ['التبخر', 'التكاثف', 'المطر'],
        lessons: [
          {
            id: 'e_l2',
            title: 'كيف تتكون السحب وينزل المطر؟',
            bullets: [
              'تدفئ الشمس مياه البحار فيصعد البخار نحو السماء (التبخر).',
              'يبرد البخار في الأعلى ويكوّن سحباً بيضاء جميلة (التكاثف).',
              'عندما تثقل السحب ينزل المطر ليروي الأشجار والأزهار!',
            ],
            example: 'القطرات الصغيرة على زجاج السيارة في الصباح الباكر تشبه السحب المصغرة.',
            speakerNotes: 'استخدم حركات اليد لتقليد صعود البخار وتجمع السحاب ونزول المطر.',
          },
        ],
        activity: 'مهمة الأبطال الصغار: أغلق الصنبور أثناء تنظيف أسنانك وسجّل كم يوماً التزمت!',
        quiz: [
          {
            id: 'e_q2',
            question: 'ما الذي يساعد مياه البحار على التبخر نحو السماء؟',
            options: ['حرارة الشمس', 'الظلام التام', 'صوت الريح فقط', 'القمر'],
            correctIndex: 0,
            explanation: 'أشعة الشمس الدافئة تسخّن سطح الماء فيتحول إلى بخار.',
          },
        ],
      },
    ],
    grading: [
      { label: 'الأنشطة والرسوم', weight: 40 },
      { label: 'المشاركة والتفاعل', weight: 30 },
      { label: 'المسابقات القصيرة', weight: 30 },
    ],
    references: ['موسوعة العلوم المصورة للأطفال.', 'بطاقات أبطال ترشيد الماء في المدرسة.'],
    sources: [],
  },
];

/**
 * Deterministic zero-API parser that converts raw outlines, notes, Markdown,
 * or extracted website/YouTube/file transcripts into a structured CourseBlueprint.
 */
export function parseCourseFromRawText(
  rawText: string,
  meta: {
    title?: string;
    level: AcademicLevel;
    field: string;
    language: CourseLanguage;
    instructor?: string;
    durationWeeks?: number;
    sources?: CourseSourceItem[];
  }
): CourseBlueprint {
  const isAr = meta.language === 'ar' || /[\u0600-\u06FF]/.test(`${meta.title ?? ''} ${rawText.slice(0, 300)}`);
  const spec = getLevelSpec(meta.level);
  const lines = rawText
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  const headings: { title: string; bullets: string[] }[] = [];
  let current: { title: string; bullets: string[] } | null = null;

  for (const line of lines) {
    const isHeading =
      /^#{1,3}\s+/.test(line) ||
      /^(module|unit|chapter|week|lesson|section|الوحدة|المحور|الدرس|الأسبوع|الفصل)\b/i.test(line);

    const cleaned = line
      .replace(/^#{1,4}\s+/, '')
      .replace(/^[-*•–—]\s+/, '')
      .replace(/^\d+[.)]\s+/, '')
      .trim();
    if (!cleaned) continue;

    if (isHeading) {
      if (current && (current.bullets.length > 0 || headings.length < 10)) {
        headings.push(current);
      }
      current = { title: cleaned.slice(0, 90), bullets: [] };
    } else {
      if (!current) {
        current = {
          title: isAr ? 'الوحدة الأولى: المفاهيم الرئيسية' : 'Module 1: Core Concepts',
          bullets: [],
        };
      }
      if (cleaned.length >= 6) {
        current.bullets.push(cleaned.slice(0, 220));
      }
    }
  }
  if (current) headings.push(current);

  const effectiveGroups =
    headings.length > 0
      ? headings.slice(0, 8)
      : [
          {
            title: isAr ? 'الوحدة الأولى: نظرة عامة' : 'Module 1: Overview',
            bullets: lines.slice(0, 5).map((l) => l.slice(0, 200)),
          },
        ];

  const weeksPerMod = Math.max(1, Math.round((meta.durationWeeks ?? spec.defaultWeeks) / effectiveGroups.length));
  const modules: CourseModule[] = effectiveGroups.map((g, idx) => {
    const startW = idx * weeksPerMod + 1;
    const endW = startW + weeksPerMod - 1;
    const safeBullets = g.bullets.length > 0 ? g.bullets : [isAr ? 'شرح وتطبيق مفاهيم هذه الوحدة.' : 'Detailed walkthrough of core ideas and examples.'];

    // Split into up to 2 lessons if many bullets exist
    const chunkSize = safeBullets.length >= 6 ? Math.ceil(safeBullets.length / 2) : safeBullets.length;
    const lessonChunks: string[][] = [];
    for (let i = 0; i < safeBullets.length; i += chunkSize) {
      lessonChunks.push(safeBullets.slice(i, i + chunkSize).slice(0, 5));
    }

    const matchingSource = meta.sources?.find((s) => s.embedUrl);

    return {
      id: createId('mod'),
      weekLabel: isAr ? `الأسبوع ${startW}–${endW}` : `Weeks ${startW}–${endW}`,
      title: g.title,
      summary: safeBullets[0].slice(0, 140),
      objectives: [isAr ? `فهم وتطبيق محاور ${g.title}` : `Understand and apply ${g.title}`],
      keyConcepts: safeBullets.slice(0, 3).map((b) => b.split(/[:،,—–-]/)[0].trim().slice(0, 32)),
      lessons: lessonChunks.map((bList, lIdx) => ({
        id: createId('lsn'),
        title: lessonChunks.length > 1 ? `${g.title} (${lIdx + 1})` : g.title,
        bullets: bList,
        speakerNotes: bList.join(' '),
        mediaUrl: idx === 0 && lIdx === 0 && matchingSource?.embedUrl ? matchingSource.embedUrl : undefined,
        mediaTitle: idx === 0 && lIdx === 0 && matchingSource ? matchingSource.title : undefined,
      })),
      activity: isAr
        ? `نشاط تطبيقي: لخّص أهم أفكار "${g.title}" في مثال عملي قصير.`
        : `Activity: Summarize "${g.title}" through a short practical case example.`,
      quiz: [
        {
          id: createId('qz'),
          question: isAr
            ? `ما الفكرة المحورية التي تناولتها وحدة "${g.title}"؟`
            : `Which core focus best reflects "${g.title}"?`,
          options: [
            safeBullets[0].slice(0, 80),
            isAr ? 'موضوع غير مرتبط بالمقرر' : 'An unrelated topic outside syllabus scope',
            isAr ? 'حفظ بدون فهم أو تطبيق' : 'Memorization without conceptual understanding',
            isAr ? 'تجاهل المصادر والأدلة' : 'Ignoring supporting evidence and sources',
          ],
          correctIndex: 0,
          explanation: safeBullets[0],
        },
      ],
    };
  });

  const base = createEmptyCourseBlueprint(meta.level, isAr ? 'ar' : meta.language, meta.field);
  return {
    ...base,
    title: meta.title?.trim() || (effectiveGroups[0]?.title ?? base.title),
    instructor: meta.instructor?.trim() || base.instructor,
    durationWeeks: meta.durationWeeks ?? spec.defaultWeeks,
    isRtl: isAr,
    language: isAr ? 'ar' : meta.language,
    description: isAr
      ? `مقرر متكامل تم إنشاؤه من ${meta.sources?.length ?? 0} مصادر خارجية ونصوص مرفقة.`
      : `Structured course compiled from ${meta.sources?.length ?? 0} attached sources and notes.`,
    modules,
    sources: meta.sources ?? [],
    references: [
      ...(meta.sources ?? []).map((s) => (s.location ? `${s.title} — ${s.location}` : s.title)),
      ...base.references.slice(0, 1),
    ].slice(0, 10),
  };
}

/**
 * Generates a formatted Markdown syllabus document from a CourseBlueprint.
 */
export function exportCourseSyllabusMarkdown(bp: CourseBlueprint): string {
  const isAr = bp.isRtl;
  const spec = getLevelSpec(bp.level);
  const lines: string[] = [];
  lines.push(`# ${bp.code ? `[${bp.code}] ` : ''}${bp.title}`);
  lines.push(`**${bp.subtitle || (isAr ? spec.labelAr : spec.labelEn)}**`);
  lines.push(`- ${isAr ? 'المدرس / المحاضر' : 'Instructor'}: ${bp.instructor}`);
  lines.push(`- ${isAr ? 'المدة' : 'Duration'}: ${bp.durationWeeks} ${isAr ? 'أسابيع' : 'weeks'}`);
  lines.push('');
  lines.push(bp.description);
  lines.push('');
  lines.push(`## ${isAr ? 'مخرجات التعلم المستهدفة' : 'Learning Objectives'}`);
  bp.objectives.forEach((o, i) => lines.push(`${i + 1}. ${o}`));
  lines.push('');
  bp.modules.forEach((m, idx) => {
    lines.push(`## ${isAr ? `الوحدة ${idx + 1}` : `Module ${idx + 1}`}: ${m.title} (${m.weekLabel})`);
    lines.push(m.summary);
    lines.push('');
    m.lessons.forEach((l) => {
      lines.push(`### ${l.title}`);
      l.bullets.forEach((b) => lines.push(`- ${b}`));
      if (l.equation) lines.push(`\n> Formula: \`${l.equation}\``);
      if (l.example) lines.push(`\n*${isAr ? 'مثال' : 'Example'}:* ${l.example}`);
      lines.push('');
    });
    if (m.activity) lines.push(`**${isAr ? 'نشاط تطبيقي' : 'Activity'}:** ${m.activity}\n`);
    if (m.quiz.length > 0) {
      lines.push(`**${isAr ? 'تقييم سريع' : 'Quick Quiz'}:**`);
      m.quiz.forEach((q, qi) => {
        lines.push(`${qi + 1}. ${q.question}`);
        q.options.forEach((opt, oi) => {
          lines.push(`   - [${oi === q.correctIndex ? 'x' : ' '}] ${opt}`);
        });
      });
      lines.push('');
    }
  });
  if (bp.grading.length > 0) {
    lines.push(`## ${isAr ? 'توزيع الدرجات والتقييم' : 'Grading Breakdown'}`);
    bp.grading.forEach((g) => lines.push(`- ${g.label}: ${g.weight}%`));
    lines.push('');
  }
  if (bp.references.length > 0) {
    lines.push(`## ${isAr ? 'المصادر والمراجع' : 'References & Sources'}`);
    bp.references.forEach((r) => lines.push(`- ${r}`));
  }
  return lines.join('\n');
}

function makeTextEl(
  partial: Partial<TextElement> & Pick<TextElement, 'x' | 'y' | 'width' | 'height' | 'text' | 'zIndex'>,
  theme: ThemeSpec,
  isRtl: boolean
): TextElement {
  return {
    id: createId('txt'),
    type: 'text',
    rotation: 0,
    opacity: 1,
    fontFamily: isRtl ? 'Cairo, Tajawal, sans-serif' : theme.bodyFont,
    fontSize: 16,
    fontWeight: '400',
    italic: false,
    underline: false,
    textDirection: isRtl ? 'rtl' : 'ltr',
    color: theme.primaryText,
    backgroundColor: 'transparent',
    align: isRtl ? 'right' : 'left',
    listStyle: 'none',
    lineHeight: 1.35,
    ...partial,
  };
}

function makeShapeEl(
  partial: Partial<ShapeElement> & Pick<ShapeElement, 'x' | 'y' | 'width' | 'height' | 'shapeKind' | 'fill' | 'zIndex'>
): ShapeElement {
  return {
    id: createId('shp'),
    type: 'shape',
    rotation: 0,
    opacity: 1,
    stroke: 'transparent',
    strokeWidth: 0,
    cornerRadius: 12,
    ...partial,
  };
}

function baseSlide(title: string, theme: ThemeSpec, notes = '', layout: Slide['layout'] = 'title_content'): Slide {
  return {
    id: createId('sld'),
    title,
    layout,
    backgroundColor: theme.background,
    transition: { kind: 'fade', durationMs: 360 },
    notes,
    elements: [],
    inkStrokes: [],
  };
}

function isDarkHex(hex: string): boolean {
  const h = hex.replace('#', '');
  if (h.length !== 6) return false;
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return 0.299 * r + 0.587 * g + 0.114 * b < 130;
}

/**
 * Converts a complete CourseBlueprint into an editable Alpha Slides presentation deck.
 */
export function buildCourseSlides(
  blueprint: CourseBlueprint,
  options: BuildCourseSlidesOptions = {}
): { slides: Slide[]; theme: ThemeSpec } {
  const W = options.canvasWidth ?? 960;
  const H = options.canvasHeight ?? 540;
  const theme = THEMES.find((t) => t.id === blueprint.themeId) ?? THEMES[0];
  const isRtl = blueprint.isRtl;
  const isAr = blueprint.language === 'ar' || isRtl;
  const spec = getLevelSpec(blueprint.level);
  const dark = isDarkHex(theme.background);
  const headingFont = isRtl ? 'Cairo, Tajawal, sans-serif' : theme.headingFont;
  const bodyFont = isRtl ? 'Tajawal, Cairo, sans-serif' : theme.bodyFont;
  const cardBg = theme.surface && theme.surface !== theme.background ? theme.surface : dark ? '#1E293B' : '#FFFFFF';
  const cardBorder = dark ? 'rgba(148,163,184,0.28)' : 'rgba(15,23,42,0.10)';
  const softAccent = dark ? 'rgba(56,189,248,0.18)' : `${theme.accent}18`;

  const includeOverview = options.includeOverview !== false;
  const includeSyllabusTable = options.includeSyllabusTable !== false;
  const includeGradingChart = options.includeGradingChart !== false;
  const includeActivities = options.includeActivities !== false;
  const includeQuizzes = options.includeQuizzes !== false;
  const includeEquations = options.includeEquations !== false;
  const includeEmbeddedMedia = options.includeEmbeddedMedia !== false;
  const includeReferences = options.includeReferences !== false;

  const slides: Slide[] = [];
  const mx = 48; // horizontal margin

  // 1. COVER SLIDE
  {
    const s = baseSlide(blueprint.title, theme, blueprint.description, 'title');
    s.backgroundColor = theme.accent;
    s.backgroundGradient = `linear-gradient(135deg, ${theme.accent} 0%, ${dark ? '#0F172A' : '#0B2447'} 100%)`;
    const els: SlideElement[] = [
      makeShapeEl({
        x: isRtl ? 48 : W - 260,
        y: 60,
        width: 210,
        height: 210,
        shapeKind: 'ellipse',
        fill: '#FFFFFF',
        opacity: 0.08,
        zIndex: 1,
      }),
      makeShapeEl({
        x: isRtl ? W - 280 : 48,
        y: 92,
        width: 232,
        height: 36,
        shapeKind: 'pill',
        fill: '#FFFFFF',
        opacity: 0.18,
        zIndex: 2,
      }),
      makeTextEl(
        {
          x: isRtl ? W - 280 : 48,
          y: 96,
          width: 232,
          height: 28,
          text: `${blueprint.code ? `${blueprint.code} · ` : ''}${isAr ? spec.labelAr : spec.labelEn}`,
          fontFamily: bodyFont,
          fontSize: 12,
          fontWeight: '700',
          color: '#FFFFFF',
          align: 'center',
          zIndex: 3,
        },
        theme,
        isRtl
      ),
      makeTextEl(
        {
          x: mx,
          y: 150,
          width: W - mx * 2,
          height: 140,
          text: blueprint.title,
          fontFamily: headingFont,
          fontSize: 42,
          fontWeight: '700',
          color: '#FFFFFF',
          lineHeight: 1.18,
          zIndex: 4,
        },
        theme,
        isRtl
      ),
      makeTextEl(
        {
          x: mx,
          y: 300,
          width: W - mx * 2 - 120,
          height: 70,
          text: blueprint.subtitle || blueprint.description.slice(0, 140),
          fontFamily: bodyFont,
          fontSize: 20,
          color: 'rgba(255,255,255,0.88)',
          zIndex: 5,
        },
        theme,
        isRtl
      ),
      makeShapeEl({
        x: mx,
        y: H - 96,
        width: W - mx * 2,
        height: 2,
        shapeKind: 'rect',
        fill: 'rgba(255,255,255,0.28)',
        zIndex: 6,
      }),
      makeTextEl(
        {
          x: mx,
          y: H - 80,
          width: W - mx * 2,
          height: 36,
          text: `${blueprint.instructor}   |   ${blueprint.durationWeeks} ${isAr ? 'أسابيع' : 'Weeks'}   |   ${blueprint.modules.length} ${isAr ? 'وحدات دراسية' : 'Modules'}`,
          fontFamily: bodyFont,
          fontSize: 14,
          fontWeight: '500',
          color: 'rgba(255,255,255,0.9)',
          zIndex: 7,
        },
        theme,
        isRtl
      ),
    ];
    s.elements = els;
    slides.push(s);
  }

  // 2. COURSE OVERVIEW & OBJECTIVES
  if (includeOverview) {
    const s = baseSlide(
      isAr ? 'نظرة عامة ومخرجات التعلم' : 'Course Overview & Learning Objectives',
      theme,
      blueprint.description,
      'two_content'
    );
    const colW = (W - mx * 2 - 24) / 2;
    const leftX = isRtl ? mx + colW + 24 : mx;
    const rightX = isRtl ? mx : mx + colW + 24;

    const els: SlideElement[] = [
      makeTextEl(
        {
          x: mx,
          y: 34,
          width: W - mx * 2,
          height: 46,
          text: isAr ? 'نظرة عامة ومخرجات التعلم' : 'Course Overview & Learning Objectives',
          fontFamily: headingFont,
          fontSize: 28,
          fontWeight: '700',
          zIndex: 2,
        },
        theme,
        isRtl
      ),
      makeShapeEl({
        x: leftX,
        y: 102,
        width: colW,
        height: 350,
        shapeKind: 'rounded',
        fill: cardBg,
        stroke: cardBorder,
        strokeWidth: 1,
        cornerRadius: 18,
        shadow: true,
        zIndex: 1,
      }),
      makeTextEl(
        {
          x: leftX + 24,
          y: 124,
          width: colW - 48,
          height: 32,
          text: isAr ? 'وصف المقرر والمستوى' : 'Course Summary',
          fontFamily: headingFont,
          fontSize: 17,
          fontWeight: '700',
          color: theme.accent,
          zIndex: 3,
        },
        theme,
        isRtl
      ),
      makeTextEl(
        {
          x: leftX + 24,
          y: 164,
          width: colW - 48,
          height: 150,
          text: blueprint.description,
          fontFamily: bodyFont,
          fontSize: 15,
          color: theme.primaryText,
          lineHeight: 1.55,
          zIndex: 4,
        },
        theme,
        isRtl
      ),
      makeShapeEl({
        x: leftX + 24,
        y: 332,
        width: colW - 48,
        height: 92,
        shapeKind: 'rounded',
        fill: softAccent,
        cornerRadius: 14,
        zIndex: 2,
      }),
      makeTextEl(
        {
          x: leftX + 40,
          y: 348,
          width: colW - 80,
          height: 60,
          text: isAr
            ? `المستوى: ${spec.labelAr} (${spec.gradesAr})\nالمجال: ${getFieldLabel(blueprint.field, true)} · المدة: ${blueprint.durationWeeks} أسابيع`
            : `Level: ${spec.labelEn} (${spec.gradesEn})\nField: ${getFieldLabel(blueprint.field, false)} · Duration: ${blueprint.durationWeeks} weeks`,
          fontFamily: bodyFont,
          fontSize: 13,
          fontWeight: '600',
          color: theme.primaryText,
          lineHeight: 1.6,
          zIndex: 4,
        },
        theme,
        isRtl
      ),
      makeShapeEl({
        x: rightX,
        y: 102,
        width: colW,
        height: 350,
        shapeKind: 'rounded',
        fill: cardBg,
        stroke: cardBorder,
        strokeWidth: 1,
        cornerRadius: 18,
        shadow: true,
        zIndex: 1,
      }),
      makeTextEl(
        {
          x: rightX + 24,
          y: 124,
          width: colW - 48,
          height: 32,
          text: isAr ? 'مخرجات التعلم المستهدفة' : 'Learning Outcomes',
          fontFamily: headingFont,
          fontSize: 17,
          fontWeight: '700',
          color: theme.accent,
          zIndex: 3,
        },
        theme,
        isRtl
      ),
      makeTextEl(
        {
          x: rightX + 24,
          y: 168,
          width: colW - 48,
          height: 260,
          text: blueprint.objectives.slice(0, 6).join('\n'),
          fontFamily: bodyFont,
          fontSize: 14,
          listStyle: 'bullet',
          lineHeight: 1.55,
          color: theme.primaryText,
          zIndex: 4,
        },
        theme,
        isRtl
      ),
    ];
    s.elements = els;
    slides.push(s);
  }

  // 3. SYLLABUS / CURRICULUM ROADMAP TABLE
  if (includeSyllabusTable && blueprint.modules.length > 0) {
    const s = baseSlide(
      isAr ? 'خطة المقرر والوحدات الدراسية' : 'Course Syllabus & Weekly Schedule',
      theme,
      '',
      'title_content'
    );
    const headers = isAr
      ? ['الأسبوع', 'الوحدة الدراسية', 'أهم المفاهيم', 'عدد الدروس']
      : ['Timeline', 'Module Title', 'Key Concepts', 'Lessons'];
    const rows = blueprint.modules.slice(0, 8).map((m) => [
      m.weekLabel,
      m.title,
      m.keyConcepts.slice(0, 3).join(' · '),
      `${m.lessons.length}`,
    ]);
    const tableEl: TableElement = {
      id: createId('tbl'),
      type: 'table',
      x: mx,
      y: 108,
      width: W - mx * 2,
      height: Math.min(365, 56 + rows.length * 46),
      rotation: 0,
      opacity: 1,
      zIndex: 3,
      rows: [headers, ...rows],
      headerRow: true,
      bandedRows: true,
      bandedBg: softAccent,
      headerBg: theme.accent,
      headerColor: '#FFFFFF',
      cellBg: cardBg,
      cellColor: theme.primaryText,
      borderColor: cardBorder,
      fontSize: 13,
    };
    s.elements = [
      makeTextEl(
        {
          x: mx,
          y: 34,
          width: W - mx * 2,
          height: 46,
          text: isAr ? 'خطة المقرر والوحدات الدراسية' : 'Course Syllabus & Weekly Schedule',
          fontFamily: headingFont,
          fontSize: 28,
          fontWeight: '700',
          zIndex: 2,
        },
        theme,
        isRtl
      ),
      tableEl,
    ];
    slides.push(s);
  }

  // 4. GRADING BREAKDOWN CHART
  if (includeGradingChart && blueprint.grading.length > 0) {
    const s = baseSlide(
      isAr ? 'نظام التقييم وتوزيع الدرجات' : 'Assessment & Grading Breakdown',
      theme,
      '',
      'two_content'
    );
    const chartEl: ChartElement = {
      id: createId('cht'),
      type: 'chart',
      x: isRtl ? 48 : 370,
      y: 108,
      width: 540,
      height: 360,
      rotation: 0,
      opacity: 1,
      zIndex: 3,
      chartType: 'bar',
      title: isAr ? 'توزيع الدرجات (%)' : 'Weighting (%)',
      labels: blueprint.grading.map((g) => g.label),
      series: [
        {
          name: isAr ? 'الوزن النسبي' : 'Weight %',
          color: theme.accent,
          values: blueprint.grading.map((g) => g.weight),
        },
      ],
      showLegend: false,
      showGrid: true,
      backgroundColor: cardBg,
      textColor: theme.primaryText,
    };
    const totalWeight = blueprint.grading.reduce((a, b) => a + b.weight, 0);
    const summaryText = blueprint.grading.map((g) => `${g.label}: ${g.weight}%`).join('\n');
    const panelX = isRtl ? 620 : 48;
    s.elements = [
      makeTextEl(
        {
          x: mx,
          y: 34,
          width: W - mx * 2,
          height: 46,
          text: isAr ? 'نظام التقييم وتوزيع الدرجات' : 'Assessment & Grading Breakdown',
          fontFamily: headingFont,
          fontSize: 28,
          fontWeight: '700',
          zIndex: 2,
        },
        theme,
        isRtl
      ),
      makeShapeEl({
        x: panelX,
        y: 108,
        width: 292,
        height: 360,
        shapeKind: 'rounded',
        fill: cardBg,
        stroke: cardBorder,
        strokeWidth: 1,
        cornerRadius: 18,
        shadow: true,
        zIndex: 1,
      }),
      makeTextEl(
        {
          x: panelX + 20,
          y: 132,
          width: 252,
          height: 36,
          text: isAr ? `إجمالي التقييم: ${totalWeight}%` : `Total Weight: ${totalWeight}%`,
          fontFamily: headingFont,
          fontSize: 18,
          fontWeight: '700',
          color: theme.accent,
          zIndex: 3,
        },
        theme,
        isRtl
      ),
      makeTextEl(
        {
          x: panelX + 20,
          y: 180,
          width: 252,
          height: 240,
          text: summaryText,
          fontFamily: bodyFont,
          fontSize: 15,
          listStyle: 'bullet',
          lineHeight: 1.7,
          color: theme.primaryText,
          zIndex: 4,
        },
        theme,
        isRtl
      ),
      chartEl,
    ];
    slides.push(s);
  }

  // 5. MODULES -> DIVIDER + LESSONS + ACTIVITY + QUIZ
  blueprint.modules.forEach((mod, mIdx) => {
    // Module Divider
    {
      const s = baseSlide(mod.title, theme, mod.summary, 'section');
      s.backgroundColor = dark ? '#0F172A' : '#0F172A';
      s.backgroundGradient = `linear-gradient(125deg, #0F172A 0%, ${theme.accent} 125%)`;
      s.elements = [
        makeShapeEl({
          x: isRtl ? W - 260 : mx,
          y: 132,
          width: 210,
          height: 36,
          shapeKind: 'pill',
          fill: '#FFFFFF',
          opacity: 0.16,
          zIndex: 2,
        }),
        makeTextEl(
          {
            x: isRtl ? W - 260 : mx,
            y: 136,
            width: 210,
            height: 28,
            text: `${isAr ? `الوحدة ${mIdx + 1}` : `Module ${mIdx + 1}`} · ${mod.weekLabel}`,
            fontFamily: bodyFont,
            fontSize: 12,
            fontWeight: '700',
            color: '#FFFFFF',
            align: 'center',
            zIndex: 3,
          },
          theme,
          isRtl
        ),
        makeTextEl(
          {
            x: mx,
            y: 188,
            width: W - mx * 2,
            height: 120,
            text: mod.title,
            fontFamily: headingFont,
            fontSize: 38,
            fontWeight: '700',
            color: '#FFFFFF',
            lineHeight: 1.2,
            zIndex: 4,
          },
          theme,
          isRtl
        ),
        makeTextEl(
          {
            x: mx,
            y: 316,
            width: W - mx * 2 - 140,
            height: 90,
            text: mod.summary,
            fontFamily: bodyFont,
            fontSize: 18,
            color: 'rgba(255,255,255,0.85)',
            lineHeight: 1.5,
            zIndex: 5,
          },
          theme,
          isRtl
        ),
      ];
      slides.push(s);
    }

    // Lessons
    mod.lessons.forEach((lesson) => {
      const s = baseSlide(lesson.title, theme, lesson.speakerNotes || '', 'title_content');
      const hasEq = includeEquations && Boolean(lesson.equation?.trim());
      const hasMedia = includeEmbeddedMedia && Boolean(lesson.mediaUrl?.trim());
      const hasExample = Boolean(lesson.example?.trim());

      const mainW = hasMedia ? 485 : W - mx * 2;
      const mainX = hasMedia && isRtl ? W - mx - mainW : mx;
      const sideX = hasMedia ? (isRtl ? mx : mainX + mainW + 24) : mx;
      const sideW = hasMedia ? W - mx * 2 - mainW - 24 : W - mx * 2;

      const els: SlideElement[] = [
        makeTextEl(
          {
            x: mx,
            y: 26,
            width: W - mx * 2,
            height: 22,
            text: `${isAr ? `الوحدة ${mIdx + 1}` : `Module ${mIdx + 1}`} — ${mod.title}`,
            fontFamily: bodyFont,
            fontSize: 12,
            fontWeight: '700',
            color: theme.accent,
            zIndex: 2,
          },
          theme,
          isRtl
        ),
        makeTextEl(
          {
            x: mx,
            y: 50,
            width: W - mx * 2,
            height: 46,
            text: lesson.title,
            fontFamily: headingFont,
            fontSize: 26,
            fontWeight: '700',
            zIndex: 2,
          },
          theme,
          isRtl
        ),
        makeShapeEl({
          x: mainX,
          y: 110,
          width: mainW,
          height: hasEq && !hasMedia ? 210 : hasExample && !hasMedia ? 270 : 350,
          shapeKind: 'rounded',
          fill: cardBg,
          stroke: cardBorder,
          strokeWidth: 1,
          cornerRadius: 18,
          shadow: true,
          zIndex: 1,
        }),
        makeTextEl(
          {
            x: mainX + 24,
            y: 132,
            width: mainW - 48,
            height: hasEq && !hasMedia ? 170 : hasExample && !hasMedia ? 230 : 306,
            text: lesson.bullets.slice(0, 6).join('\n'),
            fontFamily: bodyFont,
            fontSize: hasMedia ? 14 : 15,
            listStyle: 'bullet',
            lineHeight: 1.55,
            color: theme.primaryText,
            zIndex: 3,
          },
          theme,
          isRtl
        ),
      ];

      if (hasEq && lesson.equation) {
        const eqEl: EquationElement = {
          id: createId('eq'),
          type: 'equation',
          x: mainX,
          y: hasMedia ? 404 : 336,
          width: mainW,
          height: 68,
          rotation: 0,
          opacity: 1,
          zIndex: 4,
          latex: lesson.equation.trim(),
          fontSize: 22,
          color: theme.accent,
          backgroundColor: softAccent,
        };
        els.push(eqEl);
        if (hasMedia) {
          // Shrink bullet card slightly so equation fits cleanly
          els[2].height = 282;
          els[3].height = 240;
        }
      }

      if (hasExample && lesson.example && !hasMedia) {
        const exY = hasEq ? 416 : 396;
        els.push(
          makeShapeEl({
            x: mx,
            y: exY,
            width: W - mx * 2,
            height: 76,
            shapeKind: 'rounded',
            fill: softAccent,
            cornerRadius: 14,
            zIndex: 2,
          }),
          makeTextEl(
            {
              x: mx + 20,
              y: exY + 12,
              width: W - mx * 2 - 40,
              height: 52,
              text: `${isAr ? 'مثال تطبيقي: ' : 'Example: '}${lesson.example}`,
              fontFamily: bodyFont,
              fontSize: 13.5,
              fontWeight: '500',
              color: theme.primaryText,
              lineHeight: 1.4,
              zIndex: 4,
            },
            theme,
            isRtl
          )
        );
      }

      if (hasMedia && lesson.mediaUrl) {
        const mediaEl: MediaElement = {
          id: createId('med'),
          type: 'media',
          mediaKind: 'video',
          x: sideX,
          y: 110,
          width: sideW,
          height: 250,
          rotation: 0,
          opacity: 1,
          zIndex: 4,
          src: lesson.mediaUrl,
          title: lesson.mediaTitle || lesson.title,
        };
        els.push(mediaEl);
        if (hasExample && lesson.example) {
          els.push(
            makeShapeEl({
              x: sideX,
              y: 376,
              width: sideW,
              height: 96,
              shapeKind: 'rounded',
              fill: softAccent,
              cornerRadius: 14,
              zIndex: 2,
            }),
            makeTextEl(
              {
                x: sideX + 16,
                y: 390,
                width: sideW - 32,
                height: 68,
                text: `${isAr ? 'مثال: ' : 'Example: '}${lesson.example}`,
                fontFamily: bodyFont,
                fontSize: 12.5,
                color: theme.primaryText,
                lineHeight: 1.4,
                zIndex: 4,
              },
              theme,
              isRtl
            )
          );
        }
      }

      s.elements = els;
      slides.push(s);
    });

    // Classroom Activity Slide
    if (includeActivities && mod.activity.trim()) {
      const s = baseSlide(
        isAr ? `نشاط تطبيقي — ${mod.title}` : `Hands-on Activity — ${mod.title}`,
        theme,
        mod.activity,
        'title_content'
      );
      s.elements = [
        makeTextEl(
          {
            x: mx,
            y: 34,
            width: W - mx * 2,
            height: 46,
            text: isAr ? `نشاط تطبيقي / ورشة عمل` : 'Applied Activity / Lab Workshop',
            fontFamily: headingFont,
            fontSize: 28,
            fontWeight: '700',
            zIndex: 2,
          },
          theme,
          isRtl
        ),
        makeShapeEl({
          x: mx,
          y: 112,
          width: W - mx * 2,
          height: 220,
          shapeKind: 'rounded',
          fill: cardBg,
          stroke: theme.accent,
          strokeWidth: 2,
          cornerRadius: 22,
          shadow: true,
          zIndex: 1,
        }),
        makeTextEl(
          {
            x: mx + 36,
            y: 140,
            width: W - mx * 2 - 72,
            height: 30,
            text: mod.title,
            fontFamily: headingFont,
            fontSize: 16,
            fontWeight: '700',
            color: theme.accent,
            zIndex: 3,
          },
          theme,
          isRtl
        ),
        makeTextEl(
          {
            x: mx + 36,
            y: 182,
            width: W - mx * 2 - 72,
            height: 130,
            text: mod.activity,
            fontFamily: bodyFont,
            fontSize: 18,
            color: theme.primaryText,
            lineHeight: 1.55,
            zIndex: 3,
          },
          theme,
          isRtl
        ),
        makeShapeEl({
          x: mx,
          y: 356,
          width: W - mx * 2,
          height: 92,
          shapeKind: 'rounded',
          fill: softAccent,
          cornerRadius: 16,
          zIndex: 2,
        }),
        makeTextEl(
          {
            x: mx + 28,
            y: 374,
            width: W - mx * 2 - 56,
            height: 56,
            text: isAr
              ? `المفاهيم المستهدفة في النشاط: ${mod.keyConcepts.join(' · ')}`
              : `Key concepts practiced: ${mod.keyConcepts.join(' · ')}`,
            fontFamily: bodyFont,
            fontSize: 14,
            fontWeight: '600',
            color: theme.primaryText,
            zIndex: 3,
          },
          theme,
          isRtl
        ),
      ];
      slides.push(s);
    }

    // Quiz Slide (up to 2 questions cleanly laid out; answer key in speaker notes)
    if (includeQuizzes && mod.quiz.length > 0) {
      const qBatch = mod.quiz.slice(0, 2);
      const notes = qBatch
        .map(
          (q, idx) =>
            `${isAr ? `إجابة السؤال ${idx + 1}` : `Answer Q${idx + 1}`}: ${q.options[q.correctIndex] ?? ''} — ${q.explanation}`
        )
        .join('\n\n');
      const s = baseSlide(
        isAr ? `اختبار قصير — الوحدة ${mIdx + 1}` : `Quick Quiz — Module ${mIdx + 1}`,
        theme,
        notes,
        'title_content'
      );
      const els: SlideElement[] = [
        makeTextEl(
          {
            x: mx,
            y: 32,
            width: W - mx * 2,
            height: 44,
            text: isAr ? `تقويم الفهم السريع — الوحدة ${mIdx + 1}` : `Quick Knowledge Check — Module ${mIdx + 1}`,
            fontFamily: headingFont,
            fontSize: 26,
            fontWeight: '700',
            zIndex: 2,
          },
          theme,
          isRtl
        ),
      ];
      const cardH = qBatch.length === 1 ? 300 : 172;
      qBatch.forEach((q, qi) => {
        const cy = 98 + qi * (cardH + 20);
        els.push(
          makeShapeEl({
            x: mx,
            y: cy,
            width: W - mx * 2,
            height: cardH,
            shapeKind: 'rounded',
            fill: cardBg,
            stroke: cardBorder,
            strokeWidth: 1,
            cornerRadius: 18,
            shadow: true,
            zIndex: 1,
          }),
          makeTextEl(
            {
              x: mx + 24,
              y: cy + 16,
              width: W - mx * 2 - 48,
              height: 48,
              text: `${qi + 1}. ${q.question}`,
              fontFamily: headingFont,
              fontSize: qBatch.length === 1 ? 18 : 15,
              fontWeight: '700',
              color: theme.accent,
              zIndex: 3,
            },
            theme,
            isRtl
          ),
          makeTextEl(
            {
              x: mx + 24,
              y: cy + 68,
              width: W - mx * 2 - 48,
              height: cardH - 82,
              text: q.options
                .map((opt, oi) => `${['A', 'B', 'C', 'D'][oi] ?? oi + 1}) ${opt}`)
                .join('\n'),
              fontFamily: bodyFont,
              fontSize: qBatch.length === 1 ? 16 : 13.5,
              lineHeight: 1.5,
              color: theme.primaryText,
              zIndex: 3,
            },
            theme,
            isRtl
          )
        );
      });
      els.push(
        makeTextEl(
          {
            x: mx,
            y: H - 50,
            width: W - mx * 2,
            height: 24,
            text: isAr
              ? 'ملاحظة: الإجابات النموذجية والشرح متاحة في ملاحظات المحاضر.'
              : 'Answer key and explanations are stored in Speaker Notes.',
            fontFamily: bodyFont,
            fontSize: 11,
            italic: true,
            color: theme.secondaryText,
            zIndex: 3,
          },
          theme,
          isRtl
        )
      );
      s.elements = els;
      slides.push(s);
    }
  });

  // 6. REFERENCES & SOURCES
  if (includeReferences && (blueprint.references.length > 0 || blueprint.sources.length > 0)) {
    const s = baseSlide(
      isAr ? 'المصادر والمراجع المعتمدة' : 'References & Attached Sources',
      theme,
      '',
      'title_content'
    );
    const refItems = Array.from(
      new Set([
        ...blueprint.sources.map((src) => `${src.title}${src.location ? ` (${src.location})` : ''}`),
        ...blueprint.references,
      ])
    ).slice(0, 10);

    s.elements = [
      makeTextEl(
        {
          x: mx,
          y: 34,
          width: W - mx * 2,
          height: 46,
          text: isAr ? 'المصادر والمراجع المعتمدة' : 'References & Attached Sources',
          fontFamily: headingFont,
          fontSize: 28,
          fontWeight: '700',
          zIndex: 2,
        },
        theme,
        isRtl
      ),
      makeShapeEl({
        x: mx,
        y: 106,
        width: W - mx * 2,
        height: 368,
        shapeKind: 'rounded',
        fill: cardBg,
        stroke: cardBorder,
        strokeWidth: 1,
        cornerRadius: 18,
        shadow: true,
        zIndex: 1,
      }),
      makeTextEl(
        {
          x: mx + 28,
          y: 132,
          width: W - mx * 2 - 56,
          height: 320,
          text: refItems.join('\n'),
          fontFamily: bodyFont,
          fontSize: 13.5,
          listStyle: 'bullet',
          lineHeight: 1.65,
          color: theme.primaryText,
          zIndex: 3,
        },
        theme,
        isRtl
      ),
    ];
    slides.push(s);
  }

  // 7. CLOSING / SUMMARY SLIDE
  {
    const s = baseSlide(
      isAr ? 'خاتمة المقرر والأسئلة' : 'Course Summary & Q&A',
      theme,
      '',
      'title'
    );
    s.backgroundColor = theme.accent;
    s.backgroundGradient = `linear-gradient(135deg, ${dark ? '#0F172A' : '#0B2447'} 0%, ${theme.accent} 100%)`;
    s.elements = [
      makeTextEl(
        {
          x: mx,
          y: 165,
          width: W - mx * 2,
          height: 90,
          text: isAr ? 'شكراً لكم — باب النقاش والأسئلة مفتوح' : 'Thank You — Questions & Discussion',
          fontFamily: headingFont,
          fontSize: 38,
          fontWeight: '700',
          color: '#FFFFFF',
          align: 'center',
          zIndex: 3,
        },
        theme,
        isRtl
      ),
      makeTextEl(
        {
          x: mx + 60,
          y: 268,
          width: W - mx * 2 - 120,
          height: 60,
          text: `${blueprint.title}  ·  ${blueprint.instructor}`,
          fontFamily: bodyFont,
          fontSize: 18,
          color: 'rgba(255,255,255,0.86)',
          align: 'center',
          zIndex: 3,
        },
        theme,
        isRtl
      ),
    ];
    slides.push(s);
  }

  return { slides, theme };
}
