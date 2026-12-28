import {
  ChartElement,
  EquationElement,
  ShapeElement,
  SlideDimensions,
  SlideElement,
  TableElement,
  TextElement,
  ThemeSpec,
} from './types';

export type StatModelLayoutMode =
  | 'formula_kpi_card'
  | 'equation_parameter_table'
  | 'model_with_curve'
  | 'multi_equation_derivation';

export type StatModelCategory =
  | 'All'
  | 'Custom Saved'
  | 'Regression & Econometrics'
  | 'Tests & ANOVA'
  | 'Probability & AI'
  | 'Physics & Finance'
  | 'Arabic RTL';

export interface StatParameter {
  id: string;
  symbol: string;
  name: string;
  interpretation: string;
  estimate: string;
}

export interface StatMetric {
  id: string;
  label: string;
  value: string;
}

export interface StatDerivationStep {
  id: string;
  stepTitle: string;
  latex: string;
  note: string;
}

export interface StatCurveData {
  title: string;
  chartType: 'area' | 'line' | 'bar';
  smoothCurve: boolean;
  labels: string[];
  values: number[];
  secondaryValues?: number[];
  seriesName: string;
  secondarySeriesName?: string;
}

export interface StatModelConfig {
  templateId: string;
  badgeText: string;
  title: string;
  subtitle: string;
  equation: string;
  footnote: string;
  layoutMode: StatModelLayoutMode;
  isRtl: boolean;
  paletteId: string;
  customAccent?: string;
  equationFontSize: number;
  bodyFontSize: number;
  cornerRadius: number;
  borderWidth: number;
  showBadge: boolean;
  showKpiStrip: boolean;
  showParameters: boolean;
  showFootnote: boolean;
  showCompanionPlot: boolean;
  metrics: StatMetric[];
  parameters: StatParameter[];
  derivations: StatDerivationStep[];
  curveData: StatCurveData;
}

export interface StatModelPalette {
  id: string;
  name: string;
  accent: string;
  accentSoft: string;
  cardBg: string;
  eqBoxBg: string;
  textPrimary: string;
  textSecondary: string;
  border: string;
  metricAccent: string;
  secondaryCurve: string;
}

export const STAT_PALETTES: StatModelPalette[] = [
  {
    id: 'indigo_quant',
    name: 'Indigo Quant',
    accent: '#4F46E5',
    accentSoft: '#EEF2FF',
    cardBg: '#FFFFFF',
    eqBoxBg: '#F8FAFC',
    textPrimary: '#0F172A',
    textSecondary: '#475569',
    border: '#CBD5E1',
    metricAccent: '#0EA5E9',
    secondaryCurve: '#F59E0B',
  },
  {
    id: 'theme_auto',
    name: 'Slide Theme Auto',
    accent: '#0B57D0',
    accentSoft: '#EFF6FF',
    cardBg: '#FFFFFF',
    eqBoxBg: '#F8FAFC',
    textPrimary: '#0F172A',
    textSecondary: '#475569',
    border: '#CBD5E1',
    metricAccent: '#059669',
    secondaryCurve: '#E11D48',
  },
  {
    id: 'oxford_navy',
    name: 'Oxford Navy',
    accent: '#1E3A8A',
    accentSoft: '#DBEAFE',
    cardBg: '#FFFFFF',
    eqBoxBg: '#F1F5F9',
    textPrimary: '#0F172A',
    textSecondary: '#334155',
    border: '#94A3B8',
    metricAccent: '#0284C7',
    secondaryCurve: '#D97706',
  },
  {
    id: 'emerald_biostat',
    name: 'Emerald BioStat',
    accent: '#059669',
    accentSoft: '#ECFDF5',
    cardBg: '#FFFFFF',
    eqBoxBg: '#F0FDF4',
    textPrimary: '#064E3B',
    textSecondary: '#475569',
    border: '#A7F3D0',
    metricAccent: '#0D9488',
    secondaryCurve: '#6366F1',
  },
  {
    id: 'dark_chalkboard',
    name: 'Dark Keynote LaTeX',
    accent: '#38BDF8',
    accentSoft: '#0F172A',
    cardBg: '#111827',
    eqBoxBg: '#1E293B',
    textPrimary: '#F8FAFC',
    textSecondary: '#CBD5E1',
    border: '#334155',
    metricAccent: '#34D399',
    secondaryCurve: '#F472B6',
  },
  {
    id: 'burgundy_journal',
    name: 'Burgundy Academic',
    accent: '#9F1239',
    accentSoft: '#FFF1F2',
    cardBg: '#FFFFFF',
    eqBoxBg: '#FFF5F6',
    textPrimary: '#1E1B24',
    textSecondary: '#57534E',
    border: '#FECDD3',
    metricAccent: '#BE123C',
    secondaryCurve: '#0284C7',
  },
];

export const LATEX_QUICK_SYMBOLS: { label: string; snippet: string; title: string }[] = [
  { label: 'a/b', snippet: '\\frac{a}{b}', title: 'Fraction' },
  { label: '√x', snippet: '\\sqrt{x}', title: 'Square root' },
  { label: '∑', snippet: '\\sum_{i=1}^{n}', title: 'Summation' },
  { label: '∫', snippet: '\\int_{-\\infty}^{\\infty}', title: 'Integral' },
  { label: 'ŷ', snippet: '\\hat{y}', title: 'Hat estimator' },
  { label: 'x̄', snippet: '\\bar{x}', title: 'Sample mean' },
  { label: 'β', snippet: '\\beta', title: 'Beta coefficient' },
  { label: 'α', snippet: '\\alpha', title: 'Alpha / Significance' },
  { label: 'μ', snippet: '\\mu', title: 'Population mean mu' },
  { label: 'σ²', snippet: '\\sigma^2', title: 'Variance sigma squared' },
  { label: 'ε', snippet: '\\varepsilon', title: 'Error term epsilon' },
  { label: 'χ²', snippet: '\\chi^2', title: 'Chi-square' },
  { label: 'λ', snippet: '\\lambda', title: 'Lambda' },
  { label: 'θ', snippet: '\\theta', title: 'Theta' },
  { label: '±', snippet: '\\pm', title: 'Plus-minus' },
  { label: '≤', snippet: '\\leq', title: 'Less than or equal' },
  { label: '≥', snippet: '\\geq', title: 'Greater than or equal' },
  { label: '≈', snippet: '\\approx', title: 'Approximately equal' },
  { label: '→', snippet: '\\rightarrow', title: 'Maps to / converges' },
  { label: '∇', snippet: '\\nabla', title: 'Gradient nabla' },
  { label: '∂', snippet: '\\partial', title: 'Partial derivative' },
  { label: '∏', snippet: '\\prod_{i=1}^{n}', title: 'Product operator' },
  { label: '∞', snippet: '\\infty', title: 'Infinity' },
  { label: '≠', snippet: '\\neq', title: 'Not equal' },
  { label: '·', snippet: '\\cdot', title: 'Dot product / multiply' },
  { label: '×', snippet: '\\times', title: 'Cross / multiply' },
  { label: '∈', snippet: '\\in', title: 'Element of' },
  { label: 'xᵢ', snippet: 'x_i', title: 'Subscript x_i' },
  { label: 'x²', snippet: 'x^2', title: 'Superscript squared' },
];

export interface StatModelTemplate {
  id: string;
  name: string;
  nameAr: string;
  category: Exclude<StatModelCategory, 'All'>;
  description: string;
  descriptionAr: string;
  isCustom?: boolean;
  config: Omit<StatModelConfig, 'templateId'>;
}

export const STAT_MODEL_TEMPLATES: StatModelTemplate[] = [
  {
    id: 'ols_regression',
    name: 'OLS Regression Estimator',
    nameAr: 'مُقدّر المربعات الصغرى العادية OLS',
    category: 'Regression & Econometrics',
    description: 'Matrix estimator for linear regression with Gauss-Markov BLUE diagnostics and residual fit.',
    descriptionAr: 'نموذج الانحدار الخطي بالمصفوفات مع مؤشرات جودة التوفيق R² والأخطاء المعيارية.',
    config: {
      badgeText: 'ECONOMETRICS · OLS MODEL',
      title: 'Ordinary Least Squares Regression (OLS)',
      subtitle: 'H0: β₁ = β₂ = 0 · Linear conditional expectation under Gauss-Markov assumptions',
      equation: '\\hat{\\beta} = (X^T X)^{-1} X^T y',
      footnote: 'Minimizes ∑(yᵢ − ŷᵢ)² yielding Best Linear Unbiased Estimators (BLUE) when E[ε|X] = 0 and Var(ε|X) = σ²I.',
      layoutMode: 'formula_kpi_card',
      isRtl: false,
      paletteId: 'indigo_quant',
      equationFontSize: 30,
      bodyFontSize: 12,
      cornerRadius: 16,
      borderWidth: 1,
      showBadge: true,
      showKpiStrip: true,
      showParameters: true,
      showFootnote: true,
      showCompanionPlot: true,
      metrics: [
        { id: 'm1', label: 'R² Explained Var', value: '0.892' },
        { id: 'm2', label: 'Adjusted R²', value: '0.884' },
        { id: 'm3', label: 'RMSE', value: '1.42' },
        { id: 'm4', label: 'F-Statistic (p)', value: '112.4 (<0.001)' },
      ],
      parameters: [
        { id: 'p1', symbol: 'β̂', name: 'Coefficient Vector', interpretation: 'Estimated marginal slopes', estimate: '[2.41, 0.78, -0.32]' },
        { id: 'p2', symbol: 'X', name: 'Design Matrix', interpretation: 'n × k predictor observations', estimate: 'n = 420, k = 3' },
        { id: 'p3', symbol: 'y', name: 'Response Vector', interpretation: 'Observed continuous outcome', estimate: 'Mean 64.8' },
        { id: 'p4', symbol: 'εᵢ', name: 'Residual Error', interpretation: 'Zero-mean i.i.d. disturbance', estimate: 'σ̂ = 1.42' },
      ],
      derivations: [
        { id: 'd1', stepTitle: '1. Objective Loss Function', latex: 'S(\\beta) = (y - X\\beta)^T (y - X\\beta)', note: 'Sum of squared regression residuals' },
        { id: 'd2', stepTitle: '2. First-Order Normal Equations', latex: 'X^T X \\hat{\\beta} = X^T y', note: 'Set gradient ∂S/∂β = 0' },
        { id: 'd3', stepTitle: '3. Closed-Form OLS Solution', latex: '\\hat{\\beta} = (X^T X)^{-1} X^T y', note: 'Unique when rank(X) = k' },
      ],
      curveData: {
        title: 'Fitted Regression Trend vs Observed Cohort',
        chartType: 'line',
        smoothCurve: true,
        labels: ['10', '20', '30', '40', '50', '60', '70'],
        values: [18, 29, 38, 51, 63, 74, 88],
        secondaryValues: [20, 27, 42, 48, 66, 71, 90],
        seriesName: 'Fitted ŷ',
        secondarySeriesName: 'Observed y',
      },
    },
  },
  {
    id: 'multiple_regression',
    name: 'Multiple Linear Regression',
    nameAr: 'نموذج الانحدار الخطي المتعدد',
    category: 'Regression & Econometrics',
    description: 'Full multi-predictor linear equation with slope coefficients, partial effects, and VIF check.',
    descriptionAr: 'معادلة الانحدار الخطي متعدد المتغيرات مع معاملات الميل والتقديرات المعيارية.',
    config: {
      badgeText: 'MULTIVARIATE · LINEAR MODEL',
      title: 'Multiple Linear Regression Specification',
      subtitle: 'Decomposing outcome variance across k orthogonal explanatory predictors',
      equation: 'y_i = \\beta_0 + \\beta_1 x_{1i} + \\beta_2 x_{2i} + \\dots + \\beta_k x_{ki} + \\varepsilon_i',
      footnote: 'Each βⱼ represents the partial derivative ∂E[y|X]/∂xⱼ holding all other covariates constant.',
      layoutMode: 'equation_parameter_table',
      isRtl: false,
      paletteId: 'oxford_navy',
      equationFontSize: 24,
      bodyFontSize: 12,
      cornerRadius: 14,
      borderWidth: 1,
      showBadge: true,
      showKpiStrip: true,
      showParameters: true,
      showFootnote: true,
      showCompanionPlot: true,
      metrics: [
        { id: 'm1', label: 'Model R²', value: '0.846' },
        { id: 'm2', label: 'AIC Score', value: '1,204.6' },
        { id: 'm3', label: 'Max VIF', value: '1.84' },
        { id: 'm4', label: 'Durbin-Watson', value: '1.98' },
      ],
      parameters: [
        { id: 'p1', symbol: 'β₀', name: 'Intercept', interpretation: 'Baseline response when all xⱼ = 0', estimate: '14.20*** (SE 1.12)' },
        { id: 'p2', symbol: 'β₁', name: 'Spend Elasticity', interpretation: 'Primary growth driver weight', estimate: '+0.64*** (p < 0.001)' },
        { id: 'p3', symbol: 'β₂', name: 'Retention Lift', interpretation: 'Cohort stickiness coefficient', estimate: '+1.85** (p = 0.004)' },
        { id: 'p4', symbol: 'εᵢ', name: 'Idiosyncratic Error', interpretation: 'Unexplained stochastic noise', estimate: 'N(0, 2.31²)' },
      ],
      derivations: [
        { id: 'd1', stepTitle: '1. Structural Form', latex: 'y_i = \\beta_0 + \\sum_{j=1}^{k} \\beta_j x_{ji} + \\varepsilon_i', note: 'Additive conditional mean model' },
        { id: 'd2', stepTitle: '2. Covariance Matrix', latex: 'Var(\\hat{\\beta}) = \\sigma^2 (X^T X)^{-1}', note: 'Standard errors scale with σ̂' },
        { id: 'd3', stepTitle: '3. Partial t-Test', latex: 't_j = \\frac{\\hat{\\beta}_j}{SE(\\hat{\\beta}_j)}', note: 'Tests H0: βⱼ = 0 with df = n − k − 1' },
      ],
      curveData: {
        title: 'Standardized Predictor Contribution (β weights)',
        chartType: 'bar',
        smoothCurve: false,
        labels: ['Spend x₁', 'Retention x₂', 'Speed x₃', 'Price x₄', 'Brand x₅'],
        values: [64, 48, 35, 22, 19],
        seriesName: 'Impact %',
      },
    },
  },
  {
    id: 'one_way_anova',
    name: 'One-Way ANOVA F-Test',
    nameAr: 'تحليل التباين الأحادي ANOVA',
    category: 'Tests & ANOVA',
    description: 'Between-group vs within-group mean square variance decomposition with F-ratio and η² effect size.',
    descriptionAr: 'مقارنة تباين المجموعات البيني والداخلي عبر إحصائي F وحجم الأثر.',
    config: {
      badgeText: 'HYPOTHESIS TEST · ONE-WAY ANOVA',
      title: 'One-Way Analysis of Variance (ANOVA)',
      subtitle: 'H0: μ₁ = μ₂ = … = μₖ vs H1: at least one group mean differs significantly',
      equation: 'F = \\frac{MS_{between}}{MS_{within}} = \\frac{SS_B / (k - 1)}{SS_W / (N - k)}',
      footnote: 'Reject H0 when observed F > F_crit(α; k−1, N−k). Follow up with Tukey HSD post-hoc comparisons.',
      layoutMode: 'model_with_curve',
      isRtl: false,
      paletteId: 'emerald_biostat',
      equationFontSize: 24,
      bodyFontSize: 12,
      cornerRadius: 16,
      borderWidth: 1,
      showBadge: true,
      showKpiStrip: true,
      showParameters: true,
      showFootnote: true,
      showCompanionPlot: true,
      metrics: [
        { id: 'm1', label: 'F-Ratio', value: '18.74' },
        { id: 'm2', label: 'p-Value', value: '0.0002' },
        { id: 'm3', label: 'Eta² (η²)', value: '0.342' },
        { id: 'm4', label: 'df (B, W)', value: '(3, 116)' },
      ],
      parameters: [
        { id: 'p1', symbol: 'SS_B', name: 'Between-Group SS', interpretation: '∑ nⱼ(x̄ⱼ − x̄)² variance across arms', estimate: '412.8' },
        { id: 'p2', symbol: 'SS_W', name: 'Within-Group SS', interpretation: 'Pooled residual variance inside arms', estimate: '851.6' },
        { id: 'p3', symbol: 'k − 1', name: 'Numerator df', interpretation: 'Number of groups minus one', estimate: '3' },
        { id: 'p4', symbol: 'N − k', name: 'Denominator df', interpretation: 'Total sample minus number of groups', estimate: '116' },
      ],
      derivations: [
        { id: 'd1', stepTitle: '1. Total Sum of Squares', latex: 'SS_T = SS_B + SS_W', note: 'Orthogonal variance partition identity' },
        { id: 'd2', stepTitle: '2. Mean Square Ratio', latex: 'F = \\frac{SS_B / (k-1)}{SS_W / (N-k)}', note: 'Follows F(k−1, N−k) distribution under H0' },
        { id: 'd3', stepTitle: '3. Effect Size (Eta Squared)', latex: '\\eta^2 = \\frac{SS_B}{SS_T}', note: 'Proportion of total variance explained' },
      ],
      curveData: {
        title: 'Group Means Across Treatment Cohorts',
        chartType: 'bar',
        smoothCurve: false,
        labels: ['Control', 'Dose A', 'Dose B', 'Combo C'],
        values: [52, 61, 74, 83],
        seriesName: 'Group Mean',
      },
    },
  },
  {
    id: 'logistic_regression',
    name: 'Logistic Regression (Sigmoid)',
    nameAr: 'الانحدار اللوجستي ودالة السيجمويد',
    category: 'Regression & Econometrics',
    description: 'Binary classification log-odds link function paired with a smooth S-curve probability response.',
    descriptionAr: 'نموذج التصنيف الثنائي وتقدير الاحتمالات عبر دالة السيجمويد ولوغاريتم الأرجحية.',
    config: {
      badgeText: 'GLM · BINARY CLASSIFICATION',
      title: 'Logistic Regression & Log-Odds Model',
      subtitle: 'Mapping linear predictors to bounded event probabilities P(Y = 1 | X) ∈ (0, 1)',
      equation: 'P(Y=1|X) = \\frac{1}{1 + e^{-(\\beta_0 + \\beta_1 x_1 + \\beta_2 x_2)}}',
      footnote: 'Odds ratio exp(βⱼ) captures multiplicative lift per unit increase in xⱼ; fitted by Maximum Likelihood.',
      layoutMode: 'model_with_curve',
      isRtl: false,
      paletteId: 'indigo_quant',
      equationFontSize: 24,
      bodyFontSize: 12,
      cornerRadius: 16,
      borderWidth: 1,
      showBadge: true,
      showKpiStrip: true,
      showParameters: true,
      showFootnote: true,
      showCompanionPlot: true,
      metrics: [
        { id: 'm1', label: 'ROC AUC', value: '0.914' },
        { id: 'm2', label: 'Log-Loss', value: '0.284' },
        { id: 'm3', label: 'Odds Ratio e^β', value: '2.68×' },
        { id: 'm4', label: 'McFadden R²', value: '0.412' },
      ],
      parameters: [
        { id: 'p1', symbol: 'σ(z)', name: 'Sigmoid Link', interpretation: 'Compresses logit z ∈ ℝ into [0,1]', estimate: 'Threshold 0.50' },
        { id: 'p2', symbol: 'log(p/1-p)', name: 'Log-Odds', interpretation: 'Linear in predictor matrix Xβ', estimate: '-1.42 + 0.98x' },
        { id: 'p3', symbol: 'e^β₁', name: 'Odds Ratio', interpretation: 'Relative odds shift per +1 unit', estimate: '2.68 [2.1–3.4]' },
      ],
      derivations: [
        { id: 'd1', stepTitle: '1. Logit Link Function', latex: '\\ln\\left(\\frac{p}{1-p}\\right) = X\\beta', note: 'Canonical binomial link' },
        { id: 'd2', stepTitle: '2. Inverse Sigmoid Probability', latex: 'p(x) = \\frac{1}{1 + e^{-X\\beta}}', note: 'Smooth monotone S-curve' },
        { id: 'd3', stepTitle: '3. Log-Likelihood Objective', latex: '\\ell(\\beta) = \\sum [y_i \\ln p_i + (1-y_i)\\ln(1-p_i)]', note: 'Maximized via Newton-Raphson / IRLS' },
      ],
      curveData: {
        title: 'Logistic Sigmoid Probability Curve P(Y=1|z)',
        chartType: 'area',
        smoothCurve: true,
        labels: ['-4', '-2.5', '-1', '0', '+1', '+2.5', '+4'],
        values: [2, 8, 27, 50, 73, 92, 98],
        seriesName: 'P(Y=1) %',
      },
    },
  },
  {
    id: 'welch_t_test',
    name: "Welch's Two-Sample t-Test",
    nameAr: 'اختبار t لعينتين مستقلتين',
    category: 'Tests & ANOVA',
    description: 'Unequal-variance hypothesis test comparing control and treatment group means with Cohen d.',
    descriptionAr: 'اختبار الفرضيات لمقارنة متوسط مجموعتين مستقلتين مع تباين غير متساوٍ.',
    config: {
      badgeText: 'INFERENCE · A/B HYPOTHESIS TEST',
      title: "Welch's Two-Sample t-Test & Effect Size",
      subtitle: 'H0: μ₁ = μ₂ (no difference) vs H1: μ₁ ≠ μ₂ under unequal sample variances',
      equation: 't = \\frac{\\bar{x}_1 - \\bar{x}_2}{\\sqrt{\\frac{s_1^2}{n_1} + \\frac{s_2^2}{n_2}}}',
      footnote: 'Welch-Satterthwaite degrees of freedom adjust automatically when s₁² ≠ s₂², preventing Type I inflation.',
      layoutMode: 'equation_parameter_table',
      isRtl: false,
      paletteId: 'burgundy_journal',
      equationFontSize: 26,
      bodyFontSize: 12,
      cornerRadius: 14,
      borderWidth: 1,
      showBadge: true,
      showKpiStrip: true,
      showParameters: true,
      showFootnote: true,
      showCompanionPlot: true,
      metrics: [
        { id: 'm1', label: 't-Statistic', value: '3.84' },
        { id: 'm2', label: 'Two-Tailed p', value: '0.0002' },
        { id: 'm3', label: "Cohen's d", value: '0.54 (Med)' },
        { id: 'm4', label: '95% Diff CI', value: '[+2.8, +8.6]' },
      ],
      parameters: [
        { id: 'p1', symbol: 'x̄₁ − x̄₂', name: 'Mean Difference', interpretation: 'Observed treatment uplift', estimate: '+5.70 units' },
        { id: 'p2', symbol: 's₁², s₂²', name: 'Sample Variances', interpretation: 'Within-cohort dispersion estimates', estimate: '18.4 / 24.1' },
        { id: 'p3', symbol: 'n₁, n₂', name: 'Sample Sizes', interpretation: 'Observations per experiment cell', estimate: '104 / 98' },
        { id: 'p4', symbol: 'df', name: 'Welch DF', interpretation: 'Effective Satterthwaite df', estimate: '196.2' },
      ],
      derivations: [
        { id: 'd1', stepTitle: '1. Welch Test Statistic', latex: 't = \\frac{\\bar{x}_1 - \\bar{x}_2}{SE_{\\Delta}}', note: 'Standardized mean separation' },
        { id: 'd2', stepTitle: '2. Pooled Effect Size (Cohen d)', latex: 'd = \\frac{\\bar{x}_1 - \\bar{x}_2}{s_{pooled}}', note: 'Scale-free practical significance' },
        { id: 'd3', stepTitle: '3. Confidence Interval', latex: 'CI = (\\bar{x}_1 - \\bar{x}_2) \\pm t_{\\alpha/2, df} SE_{\\Delta}', note: '95% uncertainty bounds' },
      ],
      curveData: {
        title: 'Control vs Variant Mean Comparison',
        chartType: 'bar',
        smoothCurve: false,
        labels: ['Control A', 'Treatment B'],
        values: [41.2, 46.9],
        seriesName: 'Mean Score',
      },
    },
  },
  {
    id: 'gaussian_pdf',
    name: 'Normal (Gaussian) Distribution',
    nameAr: 'التوزيع الطبيعي (جاوس)',
    category: 'Probability & AI',
    description: 'Continuous Gaussian probability density curve with μ center, σ spread, and 68-95-99.7 rule.',
    descriptionAr: 'دالة الكثافة الاحتمالية للتوزيع الطبيعي مع منحنى الجرس والانحراف المعياري.',
    config: {
      badgeText: 'PROBABILITY · CONTINUOUS PDF',
      title: 'Gaussian Normal Distribution N(μ, σ²)',
      subtitle: 'Central Limit Theorem limiting density of independent finite-variance sums',
      equation: 'f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{1}{2}\\left(\\frac{x-\\mu}{\\sigma}\\right)^2}',
      footnote: '68.27% of probability mass lies within μ ± 1σ, 95.45% within μ ± 2σ, and 99.73% within μ ± 3σ.',
      layoutMode: 'model_with_curve',
      isRtl: false,
      paletteId: 'indigo_quant',
      equationFontSize: 25,
      bodyFontSize: 12,
      cornerRadius: 16,
      borderWidth: 1,
      showBadge: true,
      showKpiStrip: true,
      showParameters: true,
      showFootnote: true,
      showCompanionPlot: true,
      metrics: [
        { id: 'm1', label: 'Mean (μ)', value: '100.0' },
        { id: 'm2', label: 'Std Dev (σ)', value: '15.0' },
        { id: 'm3', label: 'Skewness', value: '0.00' },
        { id: 'm4', label: 'Excess Kurtosis', value: '0.00' },
      ],
      parameters: [
        { id: 'p1', symbol: 'μ', name: 'Location Mean', interpretation: 'Symmetry axis, median, and mode', estimate: '100.0' },
        { id: 'p2', symbol: 'σ', name: 'Scale Std Dev', interpretation: 'Inflection points at μ ± σ', estimate: '15.0' },
        { id: 'p3', symbol: 'z', name: 'Standardized Z', interpretation: 'Distance from mean in σ units', estimate: '(x − μ)/σ' },
      ],
      derivations: [
        { id: 'd1', stepTitle: '1. Density Definition', latex: 'f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-z^2/2}', note: 'Symmetric bell-shaped density' },
        { id: 'd2', stepTitle: '2. Standardization Transform', latex: 'Z = \\frac{X - \\mu}{\\sigma} \\sim N(0, 1)', note: 'Unit normal mapping' },
        { id: 'd3', stepTitle: '3. Differential Entropy', latex: 'H(X) = \\frac{1}{2}\\ln(2\\pi e \\sigma^2)', note: 'Maximum entropy for fixed variance' },
      ],
      curveData: {
        title: 'Gaussian Bell Density Curve f(x)',
        chartType: 'area',
        smoothCurve: true,
        labels: ['-3σ', '-2σ', '-1σ', 'μ', '+1σ', '+2σ', '+3σ'],
        values: [2, 14, 61, 100, 61, 14, 2],
        seriesName: 'Relative Density',
      },
    },
  },
  {
    id: 'bayes_theorem',
    name: "Bayes' Theorem & Posterior Update",
    nameAr: 'نظرية بايز والتحديث البعدي',
    category: 'Probability & AI',
    description: 'Sequential belief updating combining prior probability, likelihood ratio, and marginal evidence.',
    descriptionAr: 'حساب الاحتمال البعدي بدمج الاحتمال القبلي مع الإمكانية والشواهد التجريبية.',
    config: {
      badgeText: 'BAYESIAN INFERENCE · POSTERIOR',
      title: "Bayes' Theorem & Conditional Belief Updating",
      subtitle: 'Updating hypothesis plausibility P(H|E) sequentially as new empirical evidence arrives',
      equation: 'P(H|E) = \\frac{P(E|H) \\cdot P(H)}{P(E)}',
      footnote: 'Posterior ∝ Likelihood × Prior. Marginal evidence P(E) normalizes across mutually exclusive hypotheses.',
      layoutMode: 'multi_equation_derivation',
      isRtl: false,
      paletteId: 'theme_auto',
      equationFontSize: 28,
      bodyFontSize: 12,
      cornerRadius: 16,
      borderWidth: 1,
      showBadge: true,
      showKpiStrip: true,
      showParameters: true,
      showFootnote: true,
      showCompanionPlot: true,
      metrics: [
        { id: 'm1', label: 'Prior P(H)', value: '12.0%' },
        { id: 'm2', label: 'Likelihood P(E|H)', value: '94.0%' },
        { id: 'm3', label: 'Bayes Factor BF₁₀', value: '14.6' },
        { id: 'm4', label: 'Posterior P(H|E)', value: '66.6%' },
      ],
      parameters: [
        { id: 'p1', symbol: 'P(H|E)', name: 'Posterior', interpretation: 'Updated probability given evidence E', estimate: '0.666' },
        { id: 'p2', symbol: 'P(E|H)', name: 'Likelihood', interpretation: 'Sensitivity of signal given H true', estimate: '0.940' },
        { id: 'p3', symbol: 'P(H)', name: 'Prior', interpretation: 'Base rate prevalence before test', estimate: '0.120' },
        { id: 'p4', symbol: 'P(E)', name: 'Evidence', interpretation: 'Total probability across H and ¬H', estimate: '0.169' },
      ],
      derivations: [
        { id: 'd1', stepTitle: '1. Joint Probability Symmetry', latex: 'P(H \\cap E) = P(H|E)P(E) = P(E|H)P(H)', note: 'Product rule of conditional probability' },
        { id: 'd2', stepTitle: '2. Law of Total Probability', latex: 'P(E) = P(E|H)P(H) + P(E|\\neg H)P(\\neg H)', note: 'Denominator marginalizes over partition' },
        { id: 'd3', stepTitle: '3. Posterior Odds Form', latex: '\\frac{P(H|E)}{P(\\neg H|E)} = \\frac{P(E|H)}{P(E|\\neg H)} \\cdot \\frac{P(H)}{P(\\neg H)}', note: 'Posterior Odds = Bayes Factor × Prior Odds' },
      ],
      curveData: {
        title: 'Belief Shift: Prior vs Posterior Updating',
        chartType: 'bar',
        smoothCurve: false,
        labels: ['Prior', 'Update 1', 'Update 2', 'Final Post.'],
        values: [12, 34, 53, 67],
        seriesName: 'P(H|E) %',
      },
    },
  },
  {
    id: 'chi_square_gof',
    name: 'Chi-Square (χ²) Goodness-of-Fit',
    nameAr: 'اختبار مربع كاي χ² لجودة المطابقة',
    category: 'Tests & ANOVA',
    description: 'Categorical frequency divergence test comparing observed counts Oᵢ against expected null counts Eᵢ.',
    descriptionAr: 'اختبار الفروق بين التكرارات المشاهدة والمتوقعة للبيانات الفئوية.',
    config: {
      badgeText: 'NON-PARAMETRIC · CATEGORICAL',
      title: 'Pearson Chi-Square (χ²) Test Statistic',
      subtitle: 'Evaluating independence or distributional fit across k discrete contingency cells',
      equation: '\\chi^2 = \\sum_{i=1}^{k} \\frac{(O_i - E_i)^2}{E_i}',
      footnote: 'Assumes expected count Eᵢ ≥ 5 in at least 80% of cells; degrees of freedom df = (r−1)(c−1).',
      layoutMode: 'formula_kpi_card',
      isRtl: false,
      paletteId: 'emerald_biostat',
      equationFontSize: 30,
      bodyFontSize: 12,
      cornerRadius: 16,
      borderWidth: 1,
      showBadge: true,
      showKpiStrip: true,
      showParameters: true,
      showFootnote: true,
      showCompanionPlot: true,
      metrics: [
        { id: 'm1', label: 'χ² Statistic', value: '24.62' },
        { id: 'm2', label: 'Degrees of Freedom', value: 'df = 4' },
        { id: 'm3', label: 'p-Value', value: '< 0.0001' },
        { id: 'm4', label: "Cramér's V", value: '0.318' },
      ],
      parameters: [
        { id: 'p1', symbol: 'Oᵢ', name: 'Observed Count', interpretation: 'Actual empirical cell frequency', estimate: '∑Oᵢ = 480' },
        { id: 'p2', symbol: 'Eᵢ', name: 'Expected Count', interpretation: 'Null-hypothesis cell expectation', estimate: '(Row·Col)/N' },
        { id: 'p3', symbol: 'V', name: "Cramér's V", interpretation: 'Normalized association strength [0,1]', estimate: '0.318' },
      ],
      derivations: [
        { id: 'd1', stepTitle: '1. Standardized Cell Residual', latex: 'z_i = \\frac{O_i - E_i}{\\sqrt{E_i}}', note: 'Highlights cells driving significance' },
        { id: 'd2', stepTitle: '2. Chi-Square Sum', latex: '\\chi^2 = \\sum z_i^2', note: 'Sum of squared Pearson residuals' },
        { id: 'd3', stepTitle: '3. Cramér Effect Size', latex: 'V = \\sqrt{\\frac{\\chi^2}{N \\cdot \\min(r-1, c-1)}}', note: 'Controls for sample size inflation' },
      ],
      curveData: {
        title: 'Observed vs Expected Cell Counts',
        chartType: 'bar',
        smoothCurve: false,
        labels: ['Seg A', 'Seg B', 'Seg C', 'Seg D', 'Seg E'],
        values: [118, 92, 105, 88, 77],
        secondaryValues: [96, 96, 96, 96, 96],
        seriesName: 'Observed',
        secondarySeriesName: 'Expected',
      },
    },
  },
  {
    id: 'gradient_descent_loss',
    name: 'Neural Cross-Entropy & SGD',
    nameAr: 'دالة خسارة الإنتروبيا المتقاطعة والتدرج',
    category: 'Probability & AI',
    description: 'Deep learning optimization objective pairing multi-class cross-entropy loss with gradient descent convergence.',
    descriptionAr: 'نموذج تدريب الشبكات العصبية وتقليل الخسارة عبر خوارزمية الانحدار المتدرج.',
    config: {
      badgeText: 'DEEP LEARNING · OPTIMIZATION',
      title: 'Cross-Entropy Objective & Gradient Descent',
      subtitle: 'Iterative first-order weight optimization minimizing KL divergence from ground-truth labels',
      equation: '\\theta_{t+1} = \\theta_t - \\eta \\nabla_\\theta \\left( -\\sum_{c=1}^{C} y_{i,c} \\log(\\hat{y}_{i,c}) \\right)',
      footnote: 'Learning rate η schedules (cosine decay + warmup) stabilize early curvature and prevent saddle oscillation.',
      layoutMode: 'model_with_curve',
      isRtl: false,
      paletteId: 'dark_chalkboard',
      equationFontSize: 23,
      bodyFontSize: 12,
      cornerRadius: 16,
      borderWidth: 1,
      showBadge: true,
      showKpiStrip: true,
      showParameters: true,
      showFootnote: true,
      showCompanionPlot: true,
      metrics: [
        { id: 'm1', label: 'Final Val Loss', value: '0.142' },
        { id: 'm2', label: 'Learning Rate η', value: '3e-4' },
        { id: 'm3', label: 'Top-1 Accuracy', value: '95.8%' },
        { id: 'm4', label: 'Epochs Converged', value: '48' },
      ],
      parameters: [
        { id: 'p1', symbol: 'θₜ', name: 'Model Weights', interpretation: 'Trainable parameter tensor at step t', estimate: '124M params' },
        { id: 'p2', symbol: 'η', name: 'Learning Rate', interpretation: 'Step size scaling gradient update', estimate: '0.0003' },
        { id: 'p3', symbol: '∇L', name: 'Loss Gradient', interpretation: 'Backpropagated partial derivative vector', estimate: '||∇|| = 0.04' },
      ],
      derivations: [
        { id: 'd1', stepTitle: '1. Softmax Logits', latex: '\\hat{y}_c = \\frac{e^{z_c}}{\\sum_j e^{z_j}}', note: 'Normalizes raw logits into simplex' },
        { id: 'd2', stepTitle: '2. Cross-Entropy Loss', latex: 'L = -\\sum_{c=1}^{C} y_c \\log(\\hat{y}_c)', note: 'Strictly convex in logits z' },
        { id: 'd3', stepTitle: '3. Parameter Step', latex: '\\theta_{t+1} = \\theta_t - \\eta \\nabla L(\\theta_t)', note: 'Updates weights opposite gradient' },
      ],
      curveData: {
        title: 'Training vs Validation Loss Decay Curve',
        chartType: 'line',
        smoothCurve: true,
        labels: ['Ep 5', 'Ep 10', 'Ep 20', 'Ep 30', 'Ep 40', 'Ep 50'],
        values: [142, 86, 48, 28, 18, 14],
        secondaryValues: [150, 94, 56, 35, 24, 19],
        seriesName: 'Train Loss ×100',
        secondarySeriesName: 'Val Loss ×100',
      },
    },
  },
  {
    id: 'transformer_attention',
    name: 'Transformer Scaled Dot-Product Attention',
    nameAr: 'آلية الانتباه القياسية في المحولات',
    category: 'Probability & AI',
    description: 'Core Transformer attention equation scaling QKᵀ by √d_k for gradient stability across context windows.',
    descriptionAr: 'معادلة الانتباه الجوهرية في نماذج اللغة الكبيرة مع موازنة البعد d_k.',
    config: {
      badgeText: 'FOUNDATION MODELS · ATTENTION',
      title: 'Scaled Dot-Product Transformer Attention',
      subtitle: 'Dynamic token-to-token routing weighted by normalized query-key compatibility',
      equation: 'Attn(Q, K, V) = softmax\\left(\\frac{Q K^T}{\\sqrt{d_k}}\\right) V',
      footnote: 'Dividing by √d_k keeps pre-softmax dot products at unit variance so softmax avoids vanishing gradients.',
      layoutMode: 'multi_equation_derivation',
      isRtl: false,
      paletteId: 'dark_chalkboard',
      equationFontSize: 28,
      bodyFontSize: 12,
      cornerRadius: 16,
      borderWidth: 1,
      showBadge: true,
      showKpiStrip: true,
      showParameters: true,
      showFootnote: true,
      showCompanionPlot: true,
      metrics: [
        { id: 'm1', label: 'Head Dim d_k', value: '128' },
        { id: 'm2', label: 'Scale √d_k', value: '11.31' },
        { id: 'm3', label: 'Attention Heads', value: '32' },
        { id: 'm4', label: 'Complexity', value: 'O(N²·d)' },
      ],
      parameters: [
        { id: 'p1', symbol: 'Q, K, V', name: 'Projections', interpretation: 'Learned linear token subspaces', estimate: 'N × d_k' },
        { id: 'p2', symbol: '√d_k', name: 'Variance Normalizer', interpretation: 'Counteracts dot-product variance growth', estimate: '11.31' },
        { id: 'p3', symbol: 'W_O', name: 'Output Projection', interpretation: 'Concatenates multi-head features', estimate: 'd_model × d_model' },
      ],
      derivations: [
        { id: 'd1', stepTitle: '1. Pairwise Token Affinity', latex: 'S = \\frac{Q K^T}{\\sqrt{d_k}}', note: 'Scales similarity scores cleanly' },
        { id: 'd2', stepTitle: '2. Attention Weight Matrix', latex: 'A_{ij} = softmax(S_{ij} + M_{ij})', note: 'Applies causal mask M where needed' },
        { id: 'd3', stepTitle: '3. Multi-Head Aggregation', latex: 'MultiHead = Concat(head_1, \\dots, head_h) W_O', note: 'Captures parallel syntactic & semantic subspaces' },
      ],
      curveData: {
        title: 'Attention Context Weight Decay Across Distance',
        chartType: 'area',
        smoothCurve: true,
        labels: ['t-5', 't-4', 't-3', 't-2', 't-1', 'Current'],
        values: [8, 12, 19, 28, 52, 85],
        seriesName: 'Attention Weight %',
      },
    },
  },
  {
    id: 'capm_sharpe',
    name: 'CAPM Expected Return & Sharpe',
    nameAr: 'نموذج تسعير الأصول CAPM ونسبة شارب',
    category: 'Physics & Finance',
    description: 'Asset pricing risk-return model separating systematic market beta from idiosyncratic portfolio volatility.',
    descriptionAr: 'تقييم العائد المتوقع للأصول مقارنة بالمخاطر المنتظمة ومعدل العائد الخالي من المخاطر.',
    config: {
      badgeText: 'QUANT FINANCE · ASSET PRICING',
      title: 'CAPM Equilibrium & Risk-Adjusted Return',
      subtitle: 'Pricing expected portfolio return relative to systematic market covariance (βᵢ)',
      equation: 'E(R_i) = R_f + \\beta_i \\left(E(R_m) - R_f\\right)',
      footnote: 'Alpha (α = Rₚ − E[Rₚ]) isolates manager outperformance above systematic market exposure.',
      layoutMode: 'equation_parameter_table',
      isRtl: false,
      paletteId: 'oxford_navy',
      equationFontSize: 28,
      bodyFontSize: 12,
      cornerRadius: 16,
      borderWidth: 1,
      showBadge: true,
      showKpiStrip: true,
      showParameters: true,
      showFootnote: true,
      showCompanionPlot: true,
      metrics: [
        { id: 'm1', label: 'Expected E(Rᵢ)', value: '11.4%' },
        { id: 'm2', label: 'Market Beta β', value: '1.22' },
        { id: 'm3', label: 'Sharpe Ratio', value: '1.68' },
        { id: 'm4', label: 'Jensen Alpha α', value: '+2.1%' },
      ],
      parameters: [
        { id: 'p1', symbol: 'R_f', name: 'Risk-Free Rate', interpretation: 'Sovereign treasury benchmark yield', estimate: '4.2%' },
        { id: 'p2', symbol: 'βᵢ', name: 'Systematic Beta', interpretation: 'Cov(Rᵢ, Rₘ) / Var(Rₘ)', estimate: '1.22' },
        { id: 'p3', symbol: 'E(Rₘ)−R_f', name: 'Equity Risk Prem.', interpretation: 'Excess market compensation', estimate: '5.9%' },
        { id: 'p4', symbol: 'σₚ', name: 'Volatility', interpretation: 'Annualized return std deviation', estimate: '4.28%' },
      ],
      derivations: [
        { id: 'd1', stepTitle: '1. Systematic Beta Definition', latex: '\\beta_i = \\frac{Cov(R_i, R_m)}{Var(R_m)}', note: 'Sensitivity to broad market shocks' },
        { id: 'd2', stepTitle: '2. Security Market Line', latex: 'E(R_i) = R_f + \\beta_i (E(R_m) - R_f)', note: 'Equilibrium risk premium pricing' },
        { id: 'd3', stepTitle: '3. Sharpe Ratio', latex: 'S = \\frac{R_p - R_f}{\\sigma_p}', note: 'Excess return per unit total risk' },
      ],
      curveData: {
        title: 'Security Market Line (Expected Return vs Beta)',
        chartType: 'line',
        smoothCurve: true,
        labels: ['β=0', 'β=0.5', 'β=1.0', 'β=1.5', 'β=2.0'],
        values: [4.2, 7.2, 10.1, 13.1, 16.0],
        seriesName: 'Return %',
      },
    },
  },
  {
    id: 'eigen_pca_svd',
    name: 'PCA & Singular Value Decomposition',
    nameAr: 'تحليل المكونات الرئيسية وتفكيك القيم المفردة',
    category: 'Physics & Finance',
    description: 'Low-rank matrix factorization and orthogonal variance projection for dimensionality reduction.',
    descriptionAr: 'ضغط البيانات وتقليل الأبعاد عبر المصفوفات المتعامدة والقيم المفردة.',
    config: {
      badgeText: 'LINEAR ALGEBRA · SPECTRAL MODEL',
      title: 'Principal Component & SVD Factorization',
      subtitle: 'Decomposing high-dimensional covariance matrices into orthogonal variance directions',
      equation: 'X = U \\Sigma V^T',
      footnote: 'Top r singular values capture ∑σᵢ² / ∑σⱼ² cumulative variance for optimal low-rank approximation Xᵣ.',
      layoutMode: 'multi_equation_derivation',
      isRtl: false,
      paletteId: 'burgundy_journal',
      equationFontSize: 32,
      bodyFontSize: 12,
      cornerRadius: 16,
      borderWidth: 1,
      showBadge: true,
      showKpiStrip: true,
      showParameters: true,
      showFootnote: true,
      showCompanionPlot: true,
      metrics: [
        { id: 'm1', label: 'PC1+PC2 Var', value: '86.4%' },
        { id: 'm2', label: 'Rank Reduction', value: '48 → 4' },
        { id: 'm3', label: 'Cond. Number κ', value: '14.2' },
        { id: 'm4', label: 'Recon. Error', value: '2.1%' },
      ],
      parameters: [
        { id: 'p1', symbol: 'U', name: 'Left Singular', interpretation: 'Orthonormal sample score vectors', estimate: 'n × r' },
        { id: 'p2', symbol: 'Σ', name: 'Singular Values', interpretation: 'Diagonal descending scale weights', estimate: 'σ₁ = 18.4' },
        { id: 'p3', symbol: 'Vᵀ', name: 'Right Singular', interpretation: 'Principal feature loading axes', estimate: 'r × p' },
      ],
      derivations: [
        { id: 'd1', stepTitle: '1. Centered Covariance Matrix', latex: 'C = \\frac{1}{n-1} X^T X', note: 'Symmetric positive semi-definite matrix' },
        { id: 'd2', stepTitle: '2. Spectral Eigen-Equation', latex: 'C v_i = \\lambda_i v_i', note: 'Eigenvalues equal σᵢ² / (n−1)' },
        { id: 'd3', stepTitle: '3. Truncated Rank-r Reconstruction', latex: 'X_r = \\sum_{i=1}^{r} \\sigma_i u_i v_i^T', note: 'Eckart-Young best Frobenius norm fit' },
      ],
      curveData: {
        title: 'Scree Plot: Variance Explained per Component',
        chartType: 'bar',
        smoothCurve: false,
        labels: ['PC1', 'PC2', 'PC3', 'PC4', 'PC5'],
        values: [58, 28, 8, 4, 2],
        seriesName: 'Variance %',
      },
    },
  },
  {
    id: 'arabic_ols_rtl',
    name: 'نموذج الانحدار الخطي OLS (عربي RTL)',
    nameAr: 'نموذج الانحدار الخطي والمربعات الصغرى',
    category: 'Arabic RTL',
    description: 'نموذج إحصائي عربي متكامل من اليمين لليسار يجمع معادلة الانحدار ومؤشرات R² وتفسير المعاملات.',
    descriptionAr: 'عرض احترافي للانحدار الخطي مع جدول المعاملات ومؤشرات الجودة باللغة العربية.',
    config: {
      badgeText: 'الإحصاء التطبيقي · نموذج الانحدار',
      title: 'نموذج الانحدار الخطي المقدر بالمربعات الصغرى (OLS)',
      subtitle: 'قياس الأثر الهامشي للمتغيرات المستقلة على المتغير التابع مع تقليل مجموع مربعات البواقي',
      equation: '\\hat{y}_i = \\beta_0 + \\beta_1 x_{1i} + \\beta_2 x_{2i} + \\varepsilon_i',
      footnote: 'يُظهر النموذج قدرة تفسيرية مرتفعة (R² = 0.89) ودلالة إحصائية قوية عند مستوى معنوية α = 0.01.',
      layoutMode: 'formula_kpi_card',
      isRtl: true,
      paletteId: 'indigo_quant',
      equationFontSize: 29,
      bodyFontSize: 12,
      cornerRadius: 16,
      borderWidth: 1,
      showBadge: true,
      showKpiStrip: true,
      showParameters: true,
      showFootnote: true,
      showCompanionPlot: true,
      metrics: [
        { id: 'm1', label: 'معامل التحديد R²', value: '89.4%' },
        { id: 'm2', label: 'جذر الخطأ RMSE', value: '1.38' },
        { id: 'm3', label: 'إحصائي F', value: '94.2' },
        { id: 'm4', label: 'القيمة الاحتمالية p', value: '< 0.001' },
      ],
      parameters: [
        { id: 'p1', symbol: 'β₀', name: 'الحد الثابت (القاطع)', interpretation: 'القيمة المتوقعة عند انعدام المتغيرات', estimate: '12.45***' },
        { id: 'p2', symbol: 'β₁', name: 'معامل الإنفاق التسويقي', interpretation: 'أثر زيادة وحدة واحدة من الإنفاق', estimate: '+0.76***' },
        { id: 'p3', symbol: 'β₂', name: 'معامل جودة الخدمة', interpretation: 'تأثير رضا العملاء على العائد', estimate: '+1.42**' },
        { id: 'p4', symbol: 'εᵢ', name: 'حد الخطأ العشوائي', interpretation: 'التباين غير المفسر بمتوسط صفري', estimate: 'σ̂ = 1.38' },
      ],
      derivations: [
        { id: 'd1', stepTitle: '١. دالة الهدف (مجموع مربعات البواقي)', latex: 'SSR = \\sum_{i=1}^{n} (y_i - \\hat{y}_i)^2', note: 'تقليل الفارق التربيعي بين الفعلي والمقدر' },
        { id: 'd2', stepTitle: '٢. صيغة المصفوفات لمقدر OLS', latex: '\\hat{\\beta} = (X^T X)^{-1} X^T y', note: 'أفضل مقدر خطي غير متحيز (BLUE)' },
        { id: 'd3', stepTitle: '٣. اختبار معنوية النموذج الكلي', latex: 'F = \\frac{R^2 / k}{(1 - R^2)/(n - k - 1)}', note: 'اختبار الفرضية الصفرية المشتركة' },
      ],
      curveData: {
        title: 'منحنى التنبؤ المقدر مقابل القيم الفعلية',
        chartType: 'area',
        smoothCurve: true,
        labels: ['ف١', 'ف٢', 'ف٣', 'ف٤', 'ف٥', 'ف٦'],
        values: [24, 38, 49, 64, 78, 92],
        secondaryValues: [22, 41, 46, 67, 75, 95],
        seriesName: 'القيم المقدرة ŷ',
        secondarySeriesName: 'المشاهدات y',
      },
    },
  },
  {
    id: 'arabic_anova_rtl',
    name: 'تحليل التباين واختبار الفرضيات (عربي RTL)',
    nameAr: 'تحليل التباين الأحادي ANOVA',
    category: 'Arabic RTL',
    description: 'قالب عربي لاختبار الفروق بين متوسطات المجموعات عبر إحصائي F وحجم الأثر مع رسم مقارن.',
    descriptionAr: 'نموذج اختبار الفرضيات الإحصائي وتوزيع التباين البيني والداخلي باللغة العربية.',
    config: {
      badgeText: 'اختبار الفرضيات · تحليل التباين',
      title: 'تحليل التباين الأحادي (One-Way ANOVA)',
      subtitle: 'اختبار الفرضية الصفرية لتساوي المتوسطات عبر المجموعات التجريبية والضابطة',
      equation: 'F = \\frac{MS_{between}}{MS_{within}} = \\frac{SS_B / (k - 1)}{SS_W / (N - k)}',
      footnote: 'نرفض الفرضية الصفرية H₀ عند p < 0.05 مما يؤكد وجود فروق ذات دلالة إحصائية بين المجموعات.',
      layoutMode: 'model_with_curve',
      isRtl: true,
      paletteId: 'emerald_biostat',
      equationFontSize: 25,
      bodyFontSize: 12,
      cornerRadius: 16,
      borderWidth: 1,
      showBadge: true,
      showKpiStrip: true,
      showParameters: true,
      showFootnote: true,
      showCompanionPlot: true,
      metrics: [
        { id: 'm1', label: 'قيمة F المحسوبة', value: '21.35' },
        { id: 'm2', label: 'مستوى الدلالة p', value: '0.0001' },
        { id: 'm3', label: 'حجم الأثر η²', value: '0.38' },
        { id: 'm4', label: 'درجات الحرية', value: '(3, 124)' },
      ],
      parameters: [
        { id: 'p1', symbol: 'SS_B', name: 'مجموع المربعات البيني', interpretation: 'الاختلاف الناتج عن المعالجة التجريبية', estimate: '518.4' },
        { id: 'p2', symbol: 'SS_W', name: 'مجموع المربعات الداخلي', interpretation: 'التباين العشوائي داخل كل مجموعة', estimate: '842.0' },
        { id: 'p3', symbol: 'η²', name: 'مربع إيتا (حجم الأثر)', interpretation: 'نسبة التباين الكلي المفسر بالمعالجة', estimate: '38.1%' },
      ],
      derivations: [
        { id: 'd1', stepTitle: '١. تجزئة التباين الكلي', latex: 'SS_T = SS_B + SS_W', note: 'مجموع التباين البيني والداخلي' },
        { id: 'd2', stepTitle: '٢. حساب متوسط المربعات', latex: 'MS_B = \\frac{SS_B}{k-1}, \\quad MS_W = \\frac{SS_W}{N-k}', note: 'قسمة المربعات على درجات الحرية' },
        { id: 'd3', stepTitle: '٣. إحصائي الاختبار وحجم الأثر', latex: 'F = \\frac{MS_B}{MS_W}, \\quad \\eta^2 = \\frac{SS_B}{SS_T}', note: 'مؤشر القوة العملية والاحتمالية' },
      ],
      curveData: {
        title: 'مقارنة متوسط الأداء عبر المجموعات الأربع',
        chartType: 'bar',
        smoothCurve: false,
        labels: ['الضابطة', 'المجموعة أ', 'المجموعة ب', 'المجموعة ج'],
        values: [54, 65, 77, 89],
        seriesName: 'متوسط المجموعة',
      },
    },
  },
];

function cloneStatConfig(base: Omit<StatModelConfig, 'templateId'>, templateId: string): StatModelConfig {
  return {
    templateId,
    ...base,
    metrics: base.metrics.map((m) => ({ ...m })),
    parameters: base.parameters.map((p) => ({ ...p })),
    derivations: base.derivations.map((d) => ({ ...d })),
    curveData: {
      ...base.curveData,
      labels: [...base.curveData.labels],
      values: [...base.curveData.values],
      secondaryValues: base.curveData.secondaryValues
        ? [...base.curveData.secondaryValues]
        : undefined,
    },
  };
}

export function createStatModelConfig(
  templateId: string = 'ols_regression',
  customTemplates: StatModelTemplate[] = []
): StatModelConfig {
  const all = [...customTemplates, ...STAT_MODEL_TEMPLATES];
  const tpl = all.find((t) => t.id === templateId) ?? STAT_MODEL_TEMPLATES[0];
  return cloneStatConfig(tpl.config, tpl.id);
}

export function createBlankStatModelConfig(isRtl: boolean = false): StatModelConfig {
  const uid = Date.now().toString(36);
  return {
    templateId: `custom_${uid}`,
    badgeText: isRtl ? 'معادلة مخصصة · نموذج جديد' : 'CUSTOM EQUATION · NEW MODEL',
    title: isRtl ? 'معادلة إحصائية جديدة' : 'Custom Mathematical Equation',
    subtitle: isRtl
      ? 'اكتب معادلتك بصيغة LaTeX وأضف خطوات أو معادلات إضافية أدناه'
      : 'Write your LaTeX formula below and add extra derivation equations as needed',
    equation: isRtl
      ? 'y = \\beta_0 + \\beta_1 x + \\varepsilon'
      : 'f(x) = \\frac{1}{n} \\sum_{i=1}^{n} (x_i - \\mu)^2',
    footnote: isRtl
      ? 'يمكنك تعديل المعادلة أو حفظها في مكتبتك الخاصة للرجوع إليها لاحقاً.'
      : 'Edit the equation above, add parameters or extra equations, or save it to your custom library.',
    layoutMode: 'formula_kpi_card',
    isRtl,
    paletteId: 'indigo_quant',
    equationFontSize: 28,
    bodyFontSize: 12,
    cornerRadius: 16,
    borderWidth: 1,
    showBadge: true,
    showKpiStrip: true,
    showParameters: true,
    showFootnote: true,
    showCompanionPlot: true,
    metrics: isRtl
      ? [
          { id: `m_${uid}_1`, label: 'المؤشر الأول', value: '—' },
          { id: `m_${uid}_2`, label: 'المؤشر الثاني', value: '—' },
        ]
      : [
          { id: `m_${uid}_1`, label: 'Sample Size n', value: '100' },
          { id: `m_${uid}_2`, label: 'Confidence α', value: '0.05' },
        ],
    parameters: isRtl
      ? [
          { id: `p_${uid}_1`, symbol: 'x', name: 'متغير الإدخال', interpretation: 'المتغير المستقل', estimate: '—' },
          { id: `p_${uid}_2`, symbol: 'y', name: 'النتيجة', interpretation: 'المتغير التابع', estimate: '—' },
        ]
      : [
          { id: `p_${uid}_1`, symbol: 'xᵢ', name: 'Observation', interpretation: 'Individual data value', estimate: '—' },
          { id: `p_${uid}_2`, symbol: 'μ', name: 'Mean', interpretation: 'Central average value', estimate: '—' },
        ],
    derivations: [
      {
        id: `d_${uid}_1`,
        stepTitle: isRtl ? '١. المعادلة الأساسية' : '1. Primary Equation',
        latex: isRtl
          ? 'y = \\beta_0 + \\beta_1 x + \\varepsilon'
          : 'f(x) = \\frac{1}{n} \\sum_{i=1}^{n} (x_i - \\mu)^2',
        note: isRtl ? 'الصيغة الرياضية الأولى' : 'Initial formulation',
      },
    ],
    curveData: {
      title: isRtl ? 'تمثيل بياني للمعادلة' : 'Equation Function Curve',
      chartType: 'line',
      smoothCurve: true,
      labels: ['1', '2', '3', '4', '5', '6'],
      values: [10, 22, 37, 55, 76, 98],
      seriesName: 'f(x)',
    },
  };
}

const CUSTOM_STAT_STORAGE_KEY = 'alpha_slides_custom_stat_models_v1';

export function loadCustomStatModels(): StatModelTemplate[] {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return [];
    const raw = window.localStorage.getItem(CUSTOM_STAT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is StatModelTemplate =>
        Boolean(item && typeof item.id === 'string' && typeof item.name === 'string' && item.config?.equation)
    );
  } catch {
    return [];
  }
}

export function saveCustomStatModels(list: StatModelTemplate[]): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(CUSTOM_STAT_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // ignore storage quota errors
  }
}

export function upsertCustomStatModel(
  existing: StatModelTemplate[],
  name: string,
  config: StatModelConfig
): { nextList: StatModelTemplate[]; saved: StatModelTemplate } {
  const cleanName = name.trim() || config.title.trim() || 'Custom Equation';
  const matchCustom = existing.find((t) => t.id === config.templateId);
  const id = matchCustom ? matchCustom.id : `custom_${Date.now().toString(36)}`;
  const { templateId: _omit, ...restConfig } = config;
  const saved: StatModelTemplate = {
    id,
    name: cleanName,
    nameAr: config.isRtl ? cleanName : matchCustom?.nameAr || cleanName,
    category: 'Custom Saved',
    description: config.subtitle || config.footnote || 'Custom saved LaTeX equation model.',
    descriptionAr: config.isRtl ? config.subtitle || config.footnote || 'معادلة مخصصة محفوظة.' : cleanName,
    isCustom: true,
    config: cloneStatConfig(restConfig, id),
  };
  const nextList = matchCustom
    ? existing.map((t) => (t.id === id ? saved : t))
    : [saved, ...existing];
  saveCustomStatModels(nextList);
  return { nextList, saved };
}

export function removeCustomStatModel(
  existing: StatModelTemplate[],
  templateId: string
): StatModelTemplate[] {
  const nextList = existing.filter((t) => t.id !== templateId);
  saveCustomStatModels(nextList);
  return nextList;
}

let statElCounter = 0;
function defaultId(prefix: string): string {
  statElCounter += 1;
  return `${prefix}_stat_${Date.now().toString(36)}_${statElCounter}`;
}

export function resolveStatPalette(config: StatModelConfig, theme: ThemeSpec): StatModelPalette {
  if (config.paletteId === 'theme_auto') {
    return {
      id: 'theme_auto',
      name: 'Slide Theme Auto',
      accent: config.customAccent || theme.accent,
      accentSoft: theme.surface,
      cardBg: theme.background === '#0B1120' || theme.background === '#090D16' ? theme.surface : '#FFFFFF',
      eqBoxBg: theme.surface,
      textPrimary: theme.primaryText,
      textSecondary: theme.secondaryText,
      border: '#CBD5E1',
      metricAccent: theme.chartPalette[1] || theme.accent,
      secondaryCurve: theme.chartPalette[2] || '#F59E0B',
    };
  }
  const found = STAT_PALETTES.find((p) => p.id === config.paletteId) ?? STAT_PALETTES[0];
  if (!config.customAccent) return found;
  return {
    ...found,
    accent: config.customAccent,
  };
}

export function buildStatModelFromConfig(
  config: StatModelConfig,
  theme: ThemeSpec,
  dims: SlideDimensions,
  baseZ: number,
  nextIdFn: (prefix: string) => string = defaultId
): SlideElement[] {
  const pal = resolveStatPalette(config, theme);
  const padX = Math.round(dims.width * 0.055);
  const contentW = dims.width - padX * 2;
  const align: 'left' | 'right' = config.isRtl ? 'right' : 'left';
  const textDirection: 'rtl' | 'ltr' = config.isRtl ? 'rtl' : 'ltr';
  const elements: SlideElement[] = [];
  let z = baseZ + 1;

  const mkShape = (
    x: number,
    y: number,
    width: number,
    height: number,
    opts: Partial<ShapeElement> = {}
  ): ShapeElement => ({
    id: nextIdFn('shp'),
    type: 'shape',
    shapeKind: 'rounded',
    x: Math.round(x),
    y: Math.round(y),
    width: Math.max(8, Math.round(width)),
    height: Math.max(8, Math.round(height)),
    rotation: 0,
    opacity: 1,
    zIndex: z++,
    fill: pal.cardBg,
    stroke: pal.border,
    strokeWidth: config.borderWidth,
    cornerRadius: config.cornerRadius,
    ...opts,
  });

  const mkText = (
    x: number,
    y: number,
    width: number,
    height: number,
    text: string,
    opts: Partial<TextElement> = {}
  ): TextElement => ({
    id: nextIdFn('txt'),
    type: 'text',
    x: Math.round(x),
    y: Math.round(y),
    width: Math.max(20, Math.round(width)),
    height: Math.max(18, Math.round(height)),
    rotation: 0,
    opacity: 1,
    zIndex: z++,
    text,
    fontFamily: theme.bodyFont,
    fontSize: config.bodyFontSize,
    fontWeight: '400',
    italic: false,
    underline: false,
    color: pal.textPrimary,
    backgroundColor: 'transparent',
    align,
    textDirection,
    listStyle: 'none',
    lineHeight: 1.25,
    ...opts,
  });

  const mkEq = (
    x: number,
    y: number,
    width: number,
    height: number,
    latex: string,
    fontSize: number
  ): EquationElement => ({
    id: nextIdFn('eq'),
    type: 'equation',
    x: Math.round(x),
    y: Math.round(y),
    width: Math.max(80, Math.round(width)),
    height: Math.max(44, Math.round(height)),
    rotation: 0,
    opacity: 1,
    zIndex: z++,
    latex: latex || 'y = mx + b',
    fontSize,
    color: pal.textPrimary,
    backgroundColor: pal.eqBoxBg,
  });

  // Header strip: Pill Badge + Title + Subtitle
  let curY = 26;
  if (config.showBadge && config.badgeText.trim()) {
    const badgeW = Math.min(310, Math.max(160, config.badgeText.length * 7.8 + 26));
    const badgeX = config.isRtl ? padX + contentW - badgeW : padX;
    elements.push(
      mkText(badgeX, curY, badgeW, 24, config.badgeText, {
        fontSize: 10,
        fontWeight: '700',
        color: pal.accent,
        backgroundColor: pal.accentSoft,
        align: 'center',
        borderRadius: 999,
      })
    );
    curY += 28;
  }

  elements.push(
    mkText(padX, curY, contentW, 34, config.title, {
      fontFamily: theme.headingFont,
      fontSize: 22,
      fontWeight: '700',
      color: pal.textPrimary,
    })
  );
  curY += 32;

  if (config.subtitle.trim()) {
    elements.push(
      mkText(padX, curY, contentW, 22, config.subtitle, {
        fontSize: 12,
        color: pal.textSecondary,
      })
    );
    curY += 26;
  } else {
    curY += 8;
  }

  const footerH = config.showFootnote && config.footnote.trim() ? 38 : 0;
  const kpiH = config.showKpiStrip && config.metrics.length > 0 ? 64 : 0;
  const bodyBottom = dims.height - 22 - footerH;
  const bodyAvailH = Math.max(180, bodyBottom - curY);

  const renderKpiRow = (yTop: number, width: number, xStart: number) => {
    const visibleMetrics = config.metrics.slice(0, 4);
    if (visibleMetrics.length === 0) return;
    const gap = 10;
    const cardW = (width - gap * (visibleMetrics.length - 1)) / visibleMetrics.length;
    const ordered = config.isRtl ? [...visibleMetrics].reverse() : visibleMetrics;
    ordered.forEach((m, idx) => {
      const mx = xStart + idx * (cardW + gap);
      elements.push(
        mkShape(mx, yTop, cardW, 56, {
          fill: pal.cardBg,
          stroke: pal.border,
          strokeWidth: Math.max(1, config.borderWidth),
          cornerRadius: Math.max(6, config.cornerRadius - 4),
        })
      );
      elements.push(
        mkText(mx + 10, yTop + 7, cardW - 20, 18, m.label, {
          fontSize: 10,
          fontWeight: '600',
          color: pal.textSecondary,
          align: 'center',
        })
      );
      elements.push(
        mkText(mx + 10, yTop + 26, cardW - 20, 24, m.value, {
          fontFamily: theme.headingFont,
          fontSize: 15,
          fontWeight: '700',
          color: idx === 0 ? pal.accent : pal.metricAccent,
          align: 'center',
        })
      );
    });
  };

  if (config.layoutMode === 'formula_kpi_card') {
    const mainCardH = bodyAvailH - kpiH - (kpiH > 0 ? 12 : 0);
    const hasParams = config.showParameters && config.parameters.length > 0;
    const eqBlockH = hasParams ? Math.min(108, Math.round(mainCardH * 0.48)) : mainCardH - 28;

    // Outer container card
    elements.push(
      mkShape(padX, curY, contentW, mainCardH, {
        fill: pal.cardBg,
        stroke: pal.accent,
        strokeWidth: Math.max(1, config.borderWidth),
        shadow: true,
      })
    );
    // Accent bar
    elements.push(
      mkShape(padX, curY, contentW, 5, {
        fill: pal.accent,
        stroke: 'transparent',
        strokeWidth: 0,
        cornerRadius: 0,
      })
    );

    // Equation box inside
    elements.push(
      mkEq(
        padX + 20,
        curY + 18,
        contentW - 40,
        eqBlockH,
        config.equation,
        config.equationFontSize
      )
    );

    // Parameters mini-cards under the formula
    if (hasParams) {
      const visibleParams = config.parameters.slice(0, 4);
      const paramY = curY + 26 + eqBlockH;
      const paramH = Math.max(54, mainCardH - eqBlockH - 38);
      const pGap = 10;
      const pCardW = (contentW - 40 - pGap * (visibleParams.length - 1)) / visibleParams.length;
      const orderedParams = config.isRtl ? [...visibleParams].reverse() : visibleParams;
      orderedParams.forEach((p, idx) => {
        const px = padX + 20 + idx * (pCardW + pGap);
        elements.push(
          mkShape(px, paramY, pCardW, paramH, {
            fill: pal.eqBoxBg,
            stroke: pal.border,
            strokeWidth: 1,
            cornerRadius: Math.max(6, config.cornerRadius - 6),
          })
        );
        elements.push(
          mkText(px + 10, paramY + 8, pCardW - 20, 20, `${p.symbol} · ${p.name}`, {
            fontSize: Math.max(10, config.bodyFontSize - 1),
            fontWeight: '700',
            color: pal.accent,
          })
        );
        elements.push(
          mkText(
            px + 10,
            paramY + 29,
            pCardW - 20,
            Math.max(20, paramH - 35),
            `${p.interpretation}${p.estimate ? `\n${p.estimate}` : ''}`,
            {
              fontSize: Math.max(9.5, config.bodyFontSize - 1.5),
              color: pal.textSecondary,
              lineHeight: 1.25,
            }
          )
        );
      });
    }

    if (kpiH > 0) {
      renderKpiRow(curY + mainCardH + 12, contentW, padX);
    }
  } else if (config.layoutMode === 'equation_parameter_table') {
    const eqCardH = 106;
    elements.push(
      mkShape(padX, curY, contentW, eqCardH, {
        fill: pal.cardBg,
        stroke: pal.accent,
        strokeWidth: Math.max(1, config.borderWidth),
      })
    );
    elements.push(
      mkEq(padX + 16, curY + 12, contentW - 32, eqCardH - 24, config.equation, config.equationFontSize - 2)
    );

    const tableY = curY + eqCardH + 10;
    const tableH = Math.max(120, bodyAvailH - eqCardH - 10 - kpiH - (kpiH > 0 ? 10 : 0));

    const headerRow: string[] = config.isRtl
      ? ['التقدير / القيمة', 'التفسير الإحصائي', 'المتغير', 'الرمز']
      : ['Symbol', 'Parameter', 'Statistical Interpretation', 'Estimate / Value'];

    const paramRows: string[][] = (config.parameters.length > 0
      ? config.parameters.slice(0, 6)
      : [{ id: 'p_empty', symbol: 'β', name: 'Parameter', interpretation: 'Model weight', estimate: '1.00' }]
    ).map((p) =>
      config.isRtl
        ? [p.estimate || '—', p.interpretation, p.name, p.symbol]
        : [p.symbol, p.name, p.interpretation, p.estimate || '—']
    );

    const tableEl: TableElement = {
      id: nextIdFn('tbl'),
      type: 'table',
      x: Math.round(padX),
      y: Math.round(tableY),
      width: Math.round(contentW),
      height: Math.round(tableH),
      rotation: 0,
      opacity: 1,
      zIndex: z++,
      rows: [headerRow, ...paramRows],
      headerRow: true,
      bandedRows: true,
      bandedBg: pal.eqBoxBg,
      headerBg: pal.accent,
      headerColor: '#FFFFFF',
      cellBg: pal.cardBg,
      cellColor: pal.textPrimary,
      borderColor: pal.border,
      fontSize: Math.max(10, config.bodyFontSize - 1),
    };
    elements.push(tableEl);

    if (kpiH > 0) {
      renderKpiRow(tableY + tableH + 10, contentW, padX);
    }
  } else if (config.layoutMode === 'model_with_curve') {
    const mainH = bodyAvailH - kpiH - (kpiH > 0 ? 10 : 0);
    const gap = 16;
    const leftW = config.showCompanionPlot ? Math.round(contentW * 0.48) : contentW;
    const rightW = contentW - leftW - gap;
    const leftX = config.isRtl && config.showCompanionPlot ? padX + rightW + gap : padX;
    const rightX = config.isRtl ? padX : padX + leftW + gap;

    // Left: Equation + Parameter List Card
    elements.push(
      mkShape(leftX, curY, leftW, mainH, {
        fill: pal.cardBg,
        stroke: pal.accent,
        strokeWidth: Math.max(1, config.borderWidth),
      })
    );
    const eqBoxH = Math.min(100, Math.round(mainH * 0.42));
    elements.push(
      mkEq(leftX + 14, curY + 14, leftW - 28, eqBoxH, config.equation, Math.max(18, config.equationFontSize - 4))
    );

    if (config.showParameters && config.parameters.length > 0) {
      const listY = curY + eqBoxH + 24;
      const listText = config.parameters
        .slice(0, 4)
        .map((p) => `${p.symbol}  ${p.name}: ${p.interpretation}${p.estimate ? ` (${p.estimate})` : ''}`)
        .join('\n');
      elements.push(
        mkText(leftX + 16, listY, leftW - 32, Math.max(40, mainH - eqBoxH - 34), listText, {
          fontSize: Math.max(10, config.bodyFontSize - 1),
          color: pal.textSecondary,
          lineHeight: 1.45,
        })
      );
    }

    // Right: Statistical Curve / Plot Card
    if (config.showCompanionPlot) {
      elements.push(
        mkShape(rightX, curY, rightW, mainH, {
          fill: pal.cardBg,
          stroke: pal.border,
          strokeWidth: Math.max(1, config.borderWidth),
        })
      );

      const safeLabels =
        config.curveData.labels.length > 0 ? config.curveData.labels : ['X1', 'X2', 'X3', 'X4'];
      const safeValues =
        config.curveData.values.length === safeLabels.length
          ? config.curveData.values
          : safeLabels.map((_, idx) => config.curveData.values[idx] ?? 50);

      const series: ChartElement['series'] = [
        {
          name: config.curveData.seriesName || 'Model',
          values: safeValues,
          color: pal.accent,
        },
      ];
      if (
        config.curveData.secondaryValues &&
        config.curveData.secondaryValues.length === safeLabels.length
      ) {
        series.push({
          name: config.curveData.secondarySeriesName || 'Baseline',
          values: config.curveData.secondaryValues,
          color: pal.secondaryCurve,
        });
      }

      const chartEl: ChartElement = {
        id: nextIdFn('chr'),
        type: 'chart',
        chartType: config.curveData.chartType,
        x: Math.round(rightX + 12),
        y: Math.round(curY + 12),
        width: Math.max(120, Math.round(rightW - 24)),
        height: Math.max(120, Math.round(mainH - 24)),
        rotation: 0,
        opacity: 1,
        zIndex: z++,
        title: config.curveData.title,
        labels: safeLabels,
        series,
        showLegend: series.length > 1,
        showGrid: true,
        smoothCurve: config.curveData.smoothCurve,
        lineWidth: 3,
        showPoints: true,
        showValues: config.curveData.chartType === 'bar',
        areaOpacity: config.curveData.chartType === 'area' ? 0.22 : 0,
        backgroundColor: pal.cardBg,
        textColor: pal.textPrimary,
      };
      elements.push(chartEl);
    }

    if (kpiH > 0) {
      renderKpiRow(curY + mainH + 10, contentW, padX);
    }
  } else {
    // multi_equation_derivation (supports 1–8 equations: stack for <=4, 2-column grid for 5–8)
    const steps =
      config.derivations.length > 0
        ? config.derivations.slice(0, 8)
        : [
            { id: 'd1', stepTitle: '1. Model Formula', latex: config.equation, note: config.footnote },
          ];
    const mainH = bodyAvailH - kpiH - (kpiH > 0 ? 10 : 0);
    const gap = steps.length > 4 ? 8 : 10;

    if (steps.length <= 4) {
      const stepH = Math.max(52, Math.floor((mainH - gap * (steps.length - 1)) / steps.length));
      const eqFont =
        steps.length <= 2
          ? Math.max(18, Math.min(28, config.equationFontSize - 2))
          : steps.length === 3
          ? Math.max(16, Math.min(24, config.equationFontSize - 4))
          : Math.max(14, Math.min(20, config.equationFontSize - 6));

      steps.forEach((step, idx) => {
        const sy = curY + idx * (stepH + gap);
        elements.push(
          mkShape(padX, sy, contentW, stepH, {
            fill: pal.cardBg,
            stroke: idx === steps.length - 1 ? pal.accent : pal.border,
            strokeWidth:
              idx === steps.length - 1
                ? Math.max(1.5, config.borderWidth)
                : Math.max(1, config.borderWidth),
          })
        );

        const textColW = Math.round(contentW * 0.36);
        const eqColW = contentW - textColW - 36;
        const textX = config.isRtl ? padX + eqColW + 24 : padX + 14;
        const eqX = config.isRtl ? padX + 12 : padX + textColW + 22;

        elements.push(
          mkText(textX, sy + 8, textColW, 18, step.stepTitle, {
            fontSize: Math.max(10, config.bodyFontSize - (steps.length === 4 ? 1 : 0)),
            fontWeight: '700',
            color: pal.accent,
          })
        );
        elements.push(
          mkText(textX, sy + 26, textColW, Math.max(20, stepH - 30), step.note, {
            fontSize: Math.max(9.5, config.bodyFontSize - 2),
            color: pal.textSecondary,
          })
        );

        elements.push(
          mkEq(
            eqX,
            sy + 6,
            eqColW,
            Math.max(40, stepH - 12),
            step.latex,
            eqFont
          )
        );
      });
    } else {
      // 5–8 equations: crisp 2-column grid
      const cols = 2;
      const rows = Math.ceil(steps.length / cols);
      const cellW = Math.floor((contentW - gap) / cols);
      const cellH = Math.max(54, Math.floor((mainH - gap * (rows - 1)) / rows));
      const eqFont = Math.max(13, Math.min(18, config.equationFontSize - 8));

      steps.forEach((step, idx) => {
        const row = Math.floor(idx / cols);
        const rawCol = idx % cols;
        const col = config.isRtl ? cols - 1 - rawCol : rawCol;
        const sx = padX + col * (cellW + gap);
        const sy = curY + row * (cellH + gap);

        elements.push(
          mkShape(sx, sy, cellW, cellH, {
            fill: pal.cardBg,
            stroke: idx === steps.length - 1 ? pal.accent : pal.border,
            strokeWidth: Math.max(1, config.borderWidth),
          })
        );
        elements.push(
          mkText(sx + 10, sy + 5, cellW - 20, 17, step.stepTitle, {
            fontSize: Math.max(9.5, config.bodyFontSize - 2),
            fontWeight: '700',
            color: pal.accent,
          })
        );
        elements.push(
          mkEq(
            sx + 10,
            sy + 23,
            cellW - 20,
            Math.max(26, cellH - 28),
            step.latex,
            eqFont
          )
        );
      });
    }

    if (kpiH > 0) {
      renderKpiRow(curY + mainH + 10, contentW, padX);
    }
  }

  // Footnote interpretation bar
  if (config.showFootnote && config.footnote.trim()) {
    const footY = dims.height - 46;
    elements.push(
      mkShape(padX, footY, contentW, 28, {
        fill: pal.eqBoxBg,
        stroke: pal.border,
        strokeWidth: 0.75,
        cornerRadius: 8,
      })
    );
    elements.push(
      mkText(padX + 12, footY + 5, contentW - 24, 18, config.footnote, {
        fontSize: 10.5,
        color: pal.textSecondary,
      })
    );
  }

  return elements;
}
