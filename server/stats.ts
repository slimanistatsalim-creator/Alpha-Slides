export interface DescriptiveStats {
  n: number;
  mean: number;
  median: number;
  stdDev: number;
  variance: number;
  min: number;
  q1: number;
  q3: number;
  iqr: number;
  max: number;
  ci95Low: number;
  ci95High: number;
  cvPct: number;
  skewness: number;
}

export interface RegressionStats {
  slope: number;
  intercept: number;
  pearsonR: number;
  rSquared: number;
  cagrPct: number | null;
  equationLabel: string;
}

export interface GroupComparisonStats {
  groupAName: string;
  groupBName: string;
  meanDiff: number;
  pctDelta: number | null;
  cohensD: number;
  tStat: number;
  approxPValue: number;
  significantAt05: boolean;
}

export interface ComputedSlideStatistics {
  descriptive: { name: string; stats: DescriptiveStats }[];
  regression?: RegressionStats;
  comparison?: GroupComparisonStats;
  kpiCards: { value: string; label: string; detail: string }[];
  summaryHeaders: string[];
  summaryRows: string[][];
}

function quantile(sorted: number[], p: number): number {
  if (sorted.length === 0) return 0;
  const idx = (sorted.length - 1) * p;
  const lo = Math.floor(idx);
  const hi = Math.ceil(idx);
  if (lo === hi) return sorted[lo];
  return sorted[lo] * (hi - idx) + sorted[hi] * (idx - lo);
}

function fmt(n: number, decimals = 2): string {
  if (!Number.isFinite(n)) return '0';
  if (Math.abs(n) >= 1000) return n.toLocaleString('en-US', { maximumFractionDigits: 1 });
  return n.toFixed(decimals);
}

/**
 * Standard normal CDF approximation (Abramowitz & Stegun 7.1.26)
 * used to approximate two-tailed p-values for Welch's t-statistic.
 */
function normalCdf(z: number): number {
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const poly =
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t +
      0.254829592) *
      t);
  const erf = 1 - poly * Math.exp(-x * x);
  return 0.5 * (1 + (z >= 0 ? erf : -erf));
}

export function computeDescriptiveStats(rawValues: number[]): DescriptiveStats {
  const values = rawValues.filter((v) => Number.isFinite(v));
  const n = values.length;
  if (n === 0) {
    return {
      n: 0,
      mean: 0,
      median: 0,
      stdDev: 0,
      variance: 0,
      min: 0,
      q1: 0,
      q3: 0,
      iqr: 0,
      max: 0,
      ci95Low: 0,
      ci95High: 0,
      cvPct: 0,
      skewness: 0,
    };
  }

  const sorted = [...values].sort((a, b) => a - b);
  const sum = values.reduce((acc, v) => acc + v, 0);
  const mean = sum / n;
  const sqDiff = values.reduce((acc, v) => acc + (v - mean) ** 2, 0);
  const variance = n > 1 ? sqDiff / (n - 1) : 0;
  const stdDev = Math.sqrt(variance);
  const se = n > 0 ? stdDev / Math.sqrt(n) : 0;
  const margin = 1.96 * se;

  const q1 = quantile(sorted, 0.25);
  const median = quantile(sorted, 0.5);
  const q3 = quantile(sorted, 0.75);
  const iqr = q3 - q1;

  const m3 = values.reduce((acc, v) => acc + (v - mean) ** 3, 0) / n;
  const skewness = stdDev > 1e-9 ? m3 / stdDev ** 3 : 0;

  return {
    n,
    mean,
    median,
    stdDev,
    variance,
    min: sorted[0],
    q1,
    q3,
    iqr,
    max: sorted[n - 1],
    ci95Low: mean - margin,
    ci95High: mean + margin,
    cvPct: Math.abs(mean) > 1e-9 ? (stdDev / Math.abs(mean)) * 100 : 0,
    skewness,
  };
}

export function computeLinearRegression(xValues: number[], yValues: number[]): RegressionStats {
  const n = Math.min(xValues.length, yValues.length);
  if (n < 2) {
    return {
      slope: 0,
      intercept: yValues[0] ?? 0,
      pearsonR: 0,
      rSquared: 0,
      cagrPct: null,
      equationLabel: `y = ${fmt(yValues[0] ?? 0)}`,
    };
  }

  const xs = xValues.slice(0, n);
  const ys = yValues.slice(0, n);
  const meanX = xs.reduce((a, b) => a + b, 0) / n;
  const meanY = ys.reduce((a, b) => a + b, 0) / n;

  let sxx = 0;
  let syy = 0;
  let sxy = 0;
  for (let i = 0; i < n; i++) {
    const dx = xs[i] - meanX;
    const dy = ys[i] - meanY;
    sxx += dx * dx;
    syy += dy * dy;
    sxy += dx * dy;
  }

  const slope = sxx > 1e-12 ? sxy / sxx : 0;
  const intercept = meanY - slope * meanX;
  const denom = Math.sqrt(sxx * syy);
  const pearsonR = denom > 1e-12 ? sxy / denom : 0;
  const rSquared = pearsonR * pearsonR;

  let cagrPct: number | null = null;
  if (ys[0] > 0 && ys[n - 1] > 0 && n > 1) {
    cagrPct = (Math.pow(ys[n - 1] / ys[0], 1 / (n - 1)) - 1) * 100;
  }

  const sign = intercept >= 0 ? '+' : '-';
  const equationLabel = `y = ${fmt(slope)}x ${sign} ${fmt(Math.abs(intercept))}`;

  return {
    slope,
    intercept,
    pearsonR,
    rSquared,
    cagrPct,
    equationLabel,
  };
}

export function computeWelchComparison(
  groupAName: string,
  groupA: number[],
  groupBName: string,
  groupB: number[]
): GroupComparisonStats | undefined {
  const a = computeDescriptiveStats(groupA);
  const b = computeDescriptiveStats(groupB);
  if (a.n < 2 || b.n < 2) return undefined;

  const meanDiff = a.mean - b.mean;
  const pctChange = Math.abs(b.mean) > 1e-9 ? ((a.mean - b.mean) / Math.abs(b.mean)) * 100 : null;
  const seDiff = Math.sqrt(a.variance / a.n + b.variance / b.n);
  const tStat = seDiff > 1e-12 ? meanDiff / seDiff : 0;

  const pooledSd = Math.sqrt(((a.n - 1) * a.variance + (b.n - 1) * b.variance) / Math.max(1, a.n + b.n - 2));
  const cohensD = pooledSd > 1e-12 ? meanDiff / pooledSd : 0;

  const approxPValue = Math.max(0.0001, Math.min(1, 2 * (1 - normalCdf(Math.abs(tStat)))));

  return {
    groupAName,
    groupBName,
    meanDiff,
    pctDelta: pctChange,
    cohensD,
    tStat,
    approxPValue,
    significantAt05: approxPValue < 0.05,
  };
}

export function analyzeStatisticalSeries(
  series: { name: string; values: number[] }[],
  isRtl: boolean,
  unit = ''
): ComputedSlideStatistics {
  const cleanSeries = series
    .filter((s) => Array.isArray(s.values) && s.values.length > 0)
    .slice(0, 4);

  const descriptive = cleanSeries.map((s) => ({
    name: s.name,
    stats: computeDescriptiveStats(s.values),
  }));

  const primary = descriptive[0]?.stats ?? computeDescriptiveStats([]);
  const secondary = descriptive[1]?.stats;

  // Regression on primary series index (time/sequence) OR between series 0 & series 1
  const primaryValues = cleanSeries[0]?.values ?? [];
  const xIdx = primaryValues.map((_, i) => i + 1);
  const regression =
    primaryValues.length >= 3
      ? computeLinearRegression(xIdx, primaryValues)
      : undefined;

  const comparison =
    cleanSeries.length >= 2 && cleanSeries[0].values.length >= 2 && cleanSeries[1].values.length >= 2
      ? computeWelchComparison(
          cleanSeries[0].name,
          cleanSeries[0].values,
          cleanSeries[1].name,
          cleanSeries[1].values
        )
      : undefined;

  const u = unit ? ` ${unit}` : '';
  const kpiCards: { value: string; label: string; detail: string }[] = [];

  if (isRtl) {
    kpiCards.push({
      value: `${fmt(primary.mean)}${u}`,
      label: `المتوسط الحسابي (${cleanSeries[0]?.name || 'العينة'})`,
      detail: `فترة الثقة 95%: [${fmt(primary.ci95Low)} – ${fmt(primary.ci95High)}]`,
    });
    kpiCards.push({
      value: `${fmt(primary.median)}${u}`,
      label: 'الوسيط والمدى الربيعي (IQR)',
      detail: `SD = ${fmt(primary.stdDev)} · IQR = ${fmt(primary.iqr)} · CV = ${fmt(primary.cvPct, 1)}%`,
    });
    if (comparison) {
      kpiCards.push({
        value: `p = ${comparison.approxPValue < 0.001 ? '<0.001' : fmt(comparison.approxPValue, 3)}`,
        label: `اختبار المقارنة (Welch t = ${fmt(comparison.tStat)})`,
        detail: `حجم الأثر Cohen d = ${fmt(comparison.cohensD)} · ${comparison.significantAt05 ? 'دلالة إحصائية' : 'غير دال إحصائياً'}`,
      });
    } else if (regression) {
      kpiCards.push({
        value: `R² = ${fmt(regression.rSquared, 3)}`,
        label: `معامل التحديد والاتجاه (r = ${fmt(regression.pearsonR, 2)})`,
        detail:
          regression.cagrPct !== null
            ? `معدل النمو المركب ${fmt(regression.cagrPct, 1)}% · ${regression.equationLabel}`
            : regression.equationLabel,
      });
    }
  } else {
    kpiCards.push({
      value: `${fmt(primary.mean)}${u}`,
      label: `Sample Mean (${cleanSeries[0]?.name || 'Primary'})`,
      detail: `95% CI: [${fmt(primary.ci95Low)}, ${fmt(primary.ci95High)}] (n=${primary.n})`,
    });
    kpiCards.push({
      value: `${fmt(primary.median)}${u}`,
      label: 'Median & Dispersion (IQR)',
      detail: `SD = ${fmt(primary.stdDev)} · IQR = ${fmt(primary.iqr)} · CV = ${fmt(primary.cvPct, 1)}%`,
    });
    if (comparison) {
      kpiCards.push({
        value: `p = ${comparison.approxPValue < 0.001 ? '<0.001' : fmt(comparison.approxPValue, 3)}`,
        label: `Welch t-Test (t = ${fmt(comparison.tStat)})`,
        detail: `Cohen d = ${fmt(comparison.cohensD)} · ${comparison.significantAt05 ? 'Statistically significant' : 'Not significant at α=0.05'}`,
      });
    } else if (regression) {
      kpiCards.push({
        value: `R² = ${fmt(regression.rSquared, 3)}`,
        label: `Trend Fit (Pearson r = ${fmt(regression.pearsonR, 2)})`,
        detail:
          regression.cagrPct !== null
            ? `CAGR ${fmt(regression.cagrPct, 1)}% · ${regression.equationLabel}`
            : regression.equationLabel,
      });
    }
  }

  const summaryHeaders = isRtl
    ? ['السلسلة', 'n', 'المتوسط', 'الوسيط', 'الانحراف SD', 'المدى IQR']
    : ['Series', 'n', 'Mean', 'Median', 'Std Dev', 'IQR'];

  const summaryRows = descriptive.map((d) => [
    d.name.slice(0, 18),
    String(d.stats.n),
    fmt(d.stats.mean),
    fmt(d.stats.median),
    fmt(d.stats.stdDev),
    fmt(d.stats.iqr),
  ]);

  if (secondary && comparison && summaryRows.length >= 2) {
    // Keep clean table rows
  }

  return {
    descriptive,
    regression,
    comparison,
    kpiCards,
    summaryHeaders,
    summaryRows,
  };
}
