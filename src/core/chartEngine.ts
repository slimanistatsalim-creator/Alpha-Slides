import { ChartElement, ChartSeries } from './types';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export interface BoxPlotStats {
  min: number;
  q1: number;
  median: number;
  q3: number;
  max: number;
}

export function computeBoxPlotStats(values: number[]): BoxPlotStats {
  if (values.length === 0) {
    return { min: 0, q1: 0, median: 0, q3: 0, max: 0 };
  }
  const sorted = [...values].sort((a, b) => a - b);
  const at = (p: number) => {
    const idx = (sorted.length - 1) * p;
    const lo = Math.floor(idx);
    const hi = Math.ceil(idx);
    if (lo === hi) return sorted[lo];
    return sorted[lo] * (hi - idx) + sorted[hi] * (idx - lo);
  };
  return {
    min: sorted[0],
    q1: at(0.25),
    median: at(0.5),
    q3: at(0.75),
    max: sorted[sorted.length - 1],
  };
}

export function computeHistogramBins(values: number[], binCount = 6): { label: string; count: number }[] {
  if (values.length === 0) return [];
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const step = range / binCount;
  const bins = Array.from({ length: binCount }, (_, idx) => ({
    label: `${(min + idx * step).toFixed(1)}`,
    count: 0,
  }));
  for (const v of values) {
    const rawIdx = Math.floor((v - min) / step);
    const idx = Math.min(Math.max(rawIdx, 0), binCount - 1);
    bins[idx].count += 1;
  }
  return bins;
}

export function parseCsvToChartData(csvText: string): {
  labels: string[];
  series: ChartSeries[];
} {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) {
    throw new Error('CSV must include a header row and at least one data row.');
  }

  const palette = ['#2563EB', '#D97706', '#0D9488', '#6366F1', '#DC2626'];
  const headers = lines[0].split(',').map((h) => h.trim());
  if (headers.length < 2) {
    throw new Error('CSV must have at least two columns (Label, Series1).');
  }

  const labels: string[] = [];
  const seriesValues: number[][] = headers.slice(1).map(() => []);

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',').map((c) => c.trim());
    labels.push(cols[0] ?? `Row ${i}`);
    for (let s = 1; s < headers.length; s++) {
      const val = Number(cols[s]);
      seriesValues[s - 1].push(Number.isFinite(val) ? val : 0);
    }
  }

  return {
    labels,
    series: headers.slice(1).map((name, idx) => ({
      name: name || `Series ${idx + 1}`,
      color: palette[idx % palette.length],
      values: seriesValues[idx],
    })),
  };
}

export function parseJsonToChartData(jsonText: string): {
  labels: string[];
  series: ChartSeries[];
} {
  const parsed = JSON.parse(jsonText) as unknown;
  const palette = ['#2563EB', '#D97706', '#0D9488', '#6366F1', '#DC2626'];

  if (
    parsed &&
    typeof parsed === 'object' &&
    !Array.isArray(parsed) &&
    Array.isArray((parsed as { labels?: unknown }).labels) &&
    Array.isArray((parsed as { series?: unknown }).series)
  ) {
    const obj = parsed as {
      labels: unknown[];
      series: { name?: unknown; color?: unknown; values?: unknown[] }[];
    };
    return {
      labels: obj.labels.map(String),
      series: obj.series.map((s, idx) => ({
        name: String(s.name ?? `Series ${idx + 1}`),
        color: typeof s.color === 'string' ? s.color : palette[idx % palette.length],
        values: Array.isArray(s.values) ? s.values.map((v) => Number(v) || 0) : [],
      })),
    };
  }

  if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0] === 'object' && parsed[0] !== null) {
    const rows = parsed as Record<string, unknown>[];
    const keys = Object.keys(rows[0]);
    const labelKey = keys[0];
    const numericKeys = keys.slice(1);
    return {
      labels: rows.map((r) => String(r[labelKey] ?? '')),
      series: numericKeys.map((k, idx) => ({
        name: k,
        color: palette[idx % palette.length],
        values: rows.map((r) => Number(r[k]) || 0),
      })),
    };
  }

  throw new Error('JSON must be { labels, series } or an array of objects.');
}

/**
 * Generates crisp, scalable standalone SVG markup for all 8 chart types.
 */
export function renderChartSvgContent(chart: ChartElement, width: number, height: number): string {
  const padTop = chart.title ? 38 : 18;
  const padBottom = chart.showLegend ? 44 : 28;
  const padLeft = 46;
  const padRight = 20;
  const plotW = Math.max(40, width - padLeft - padRight);
  const plotH = Math.max(40, height - padTop - padBottom);
  const labels = chart.labels.length > 0 ? chart.labels : ['A', 'B', 'C', 'D'];
  const series = chart.series.length > 0 ? chart.series : [{ name: 'Series 1', color: '#2563EB', values: [12, 19, 15, 24] }];

  const parts: string[] = [];
  parts.push(
    `<rect x="0" y="0" width="${width}" height="${height}" rx="6" fill="${escapeXml(chart.backgroundColor || '#ffffff')}" stroke="rgba(148,163,184,0.28)" stroke-width="1"/>`
  );

  if (chart.title) {
    parts.push(
      `<text x="${padLeft}" y="24" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="600" fill="${escapeXml(chart.textColor)}">${escapeXml(chart.title)}</text>`
    );
  }

  const allValues = series.flatMap((s) => s.values);
  const rawMax = Math.max(...allValues, 1);
  const rawMin = Math.min(...allValues, 0);
  const yMin = chart.chartType === 'scatter' || chart.chartType === 'boxplot' ? Math.min(rawMin, 0) : 0;
  const yMax = rawMax <= yMin ? yMin + 10 : rawMax * 1.12;
  const ySpan = yMax - yMin;

  const yToPx = (v: number) => padTop + plotH - ((v - yMin) / ySpan) * plotH;

  // Grid & axes for Cartesian charts
  if (chart.chartType !== 'pie' && chart.chartType !== 'heatmap') {
    const ticks = 4;
    for (let t = 0; t <= ticks; t++) {
      const val = yMin + (ySpan * t) / ticks;
      const py = yToPx(val);
      if (chart.showGrid) {
        parts.push(
          `<line x1="${padLeft}" y1="${py.toFixed(1)}" x2="${padLeft + plotW}" y2="${py.toFixed(1)}" stroke="rgba(148,163,184,0.22)" stroke-dasharray="3,3" stroke-width="1"/>`
        );
      }
      parts.push(
        `<text x="${padLeft - 6}" y="${(py + 3).toFixed(1)}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9.5" fill="${escapeXml(chart.textColor)}" opacity="0.65">${val.toFixed(val >= 100 || Number.isInteger(val) ? 0 : 1)}</text>`
      );
    }
    parts.push(
      `<line x1="${padLeft}" y1="${padTop + plotH}" x2="${padLeft + plotW}" y2="${padTop + plotH}" stroke="rgba(148,163,184,0.5)" stroke-width="1"/>`
    );
  }

  const suffix = chart.valueSuffix ?? '';

  if (chart.chartType === 'bar') {
    const groupW = plotW / labels.length;
    const barW = Math.max(6, (groupW * 0.72) / series.length);
    labels.forEach((lbl, i) => {
      const gx = padLeft + i * groupW + groupW * 0.14;
      series.forEach((s, sIdx) => {
        const val = s.values[i] ?? 0;
        const py = yToPx(val);
        const h = Math.max(1, padTop + plotH - py);
        const bx = gx + sIdx * barW;
        const bw = Math.max(3, barW - 2);
        parts.push(
          `<rect x="${bx.toFixed(1)}" y="${py.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${escapeXml(s.color)}"/>`
        );
        if (chart.showValues) {
          parts.push(
            `<text x="${(bx + bw / 2).toFixed(1)}" y="${Math.max(padTop + 10, py - 5).toFixed(1)}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600" fill="${escapeXml(chart.textColor)}">${val.toFixed(Number.isInteger(val) ? 0 : 1)}${escapeXml(suffix)}</text>`
          );
        }
      });
      parts.push(
        `<text x="${(padLeft + i * groupW + groupW / 2).toFixed(1)}" y="${padTop + plotH + 14}" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="${escapeXml(chart.textColor)}" opacity="0.8">${escapeXml(lbl.slice(0, 12))}</text>`
      );
    });
  } else if (chart.chartType === 'histogram') {
    const bins = computeHistogramBins(series[0]?.values ?? [], Math.min(7, Math.max(4, labels.length)));
    const maxCount = Math.max(...bins.map((b) => b.count), 1);
    const bw = plotW / Math.max(bins.length, 1);
    bins.forEach((bin, i) => {
      const h = (bin.count / maxCount) * plotH;
      const py = padTop + plotH - h;
      parts.push(
        `<rect x="${(padLeft + i * bw + 2).toFixed(1)}" y="${py.toFixed(1)}" width="${Math.max(4, bw - 4).toFixed(1)}" height="${h.toFixed(1)}" rx="1.5" fill="${escapeXml(series[0]?.color ?? '#2563EB')}" opacity="0.88"/>`
      );
      parts.push(
        `<text x="${(padLeft + i * bw + bw / 2).toFixed(1)}" y="${padTop + plotH + 14}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="${escapeXml(chart.textColor)}" opacity="0.75">${escapeXml(bin.label)}</text>`
      );
    });
  } else if (chart.chartType === 'line' || chart.chartType === 'area') {
    const stepX = labels.length > 1 ? plotW / (labels.length - 1) : plotW;
    const strokeW = Math.max(1, Math.min(8, chart.lineWidth ?? 2.6));
    const fillAlpha = Math.max(0.04, Math.min(0.75, chart.areaOpacity ?? 0.2));
    const drawPoints = chart.showPoints !== false;

    const buildSmoothSplinePath = (coords: { x: number; y: number }[]) => {
      if (coords.length === 0) return '';
      if (coords.length === 1) return `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
      if (coords.length === 2 || !chart.smoothCurve) {
        return coords
          .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
          .join(' ');
      }
      let d = `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
      for (let i = 0; i < coords.length - 1; i++) {
        const p0 = coords[i - 1] ?? coords[i];
        const p1 = coords[i];
        const p2 = coords[i + 1];
        const p3 = coords[i + 2] ?? coords[i + 1];
        const cp1x = p1.x + (p2.x - p0.x) / 6;
        const cp1y = p1.y + (p2.y - p0.y) / 6;
        const cp2x = p2.x - (p3.x - p1.x) / 6;
        const cp2y = p2.y - (p3.y - p1.y) / 6;
        d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
      }
      return d;
    };

    series.forEach((s) => {
      const coords = labels.map((_, i) => ({
        x: padLeft + (labels.length > 1 ? i * stepX : plotW / 2),
        y: yToPx(s.values[i] ?? 0),
        val: s.values[i] ?? 0,
      }));
      const pathD = buildSmoothSplinePath(coords);

      if (chart.chartType === 'area' && coords.length > 0 && pathD) {
        const firstX = coords[0].x;
        const lastX = coords[coords.length - 1].x;
        const baseY = padTop + plotH;
        const areaD = `${pathD} L ${lastX.toFixed(1)} ${baseY.toFixed(1)} L ${firstX.toFixed(1)} ${baseY.toFixed(1)} Z`;
        parts.push(`<path d="${areaD}" fill="${escapeXml(s.color)}" opacity="${fillAlpha}"/>`);
      }

      if (pathD) {
        parts.push(
          `<path d="${pathD}" fill="none" stroke="${escapeXml(s.color)}" stroke-width="${strokeW}" stroke-linejoin="round" stroke-linecap="round"/>`
        );
      }

      coords.forEach((c) => {
        if (drawPoints) {
          parts.push(
            `<circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${(strokeW + 1.1).toFixed(1)}" fill="${escapeXml(chart.backgroundColor || '#ffffff')}" stroke="${escapeXml(s.color)}" stroke-width="2.2"/>`
          );
        }
        if (chart.showValues) {
          parts.push(
            `<text x="${c.x.toFixed(1)}" y="${Math.max(padTop + 10, c.y - 8).toFixed(1)}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600" fill="${escapeXml(chart.textColor)}">${c.val.toFixed(Number.isInteger(c.val) ? 0 : 1)}${escapeXml(suffix)}</text>`
          );
        }
      });
    });

    labels.forEach((lbl, i) => {
      const x = padLeft + (labels.length > 1 ? i * stepX : plotW / 2);
      parts.push(
        `<text x="${x.toFixed(1)}" y="${padTop + plotH + 14}" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="${escapeXml(chart.textColor)}" opacity="0.8">${escapeXml(lbl.slice(0, 11))}</text>`
      );
    });
  } else if (chart.chartType === 'scatter') {
    const stepX = labels.length > 1 ? plotW / (labels.length - 1) : plotW;
    series.forEach((s, sIdx) => {
      s.values.forEach((val, i) => {
        const jitter = (sIdx - (series.length - 1) / 2) * 8;
        const x = padLeft + (labels.length > 1 ? i * stepX : plotW / 2) + jitter;
        const y = yToPx(val);
        parts.push(
          `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.8" fill="${escapeXml(s.color)}" opacity="0.85" stroke="#ffffff" stroke-width="1"/>`
        );
      });
    });
    labels.forEach((lbl, i) => {
      const x = padLeft + (labels.length > 1 ? i * stepX : plotW / 2);
      parts.push(
        `<text x="${x.toFixed(1)}" y="${padTop + plotH + 14}" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="${escapeXml(chart.textColor)}" opacity="0.8">${escapeXml(lbl.slice(0, 9))}</text>`
      );
    });
  } else if (chart.chartType === 'boxplot') {
    const colW = plotW / Math.max(series.length, 1);
    series.forEach((s, i) => {
      const stats = computeBoxPlotStats(s.values);
      const cx = padLeft + i * colW + colW / 2;
      const boxW = Math.min(34, colW * 0.45);
      const yMinPx = yToPx(stats.min);
      const yQ1Px = yToPx(stats.q1);
      const yMedPx = yToPx(stats.median);
      const yQ3Px = yToPx(stats.q3);
      const yMaxPx = yToPx(stats.max);
      parts.push(`<line x1="${cx}" y1="${yMaxPx}" x2="${cx}" y2="${yMinPx}" stroke="${escapeXml(s.color)}" stroke-width="1.6"/>`);
      parts.push(`<line x1="${cx - boxW * 0.35}" y1="${yMaxPx}" x2="${cx + boxW * 0.35}" y2="${yMaxPx}" stroke="${escapeXml(s.color)}" stroke-width="1.6"/>`);
      parts.push(`<line x1="${cx - boxW * 0.35}" y1="${yMinPx}" x2="${cx + boxW * 0.35}" y2="${yMinPx}" stroke="${escapeXml(s.color)}" stroke-width="1.6"/>`);
      parts.push(
        `<rect x="${cx - boxW / 2}" y="${yQ3Px}" width="${boxW}" height="${Math.max(2, yQ1Px - yQ3Px)}" fill="${escapeXml(s.color)}" fill-opacity="0.25" stroke="${escapeXml(s.color)}" stroke-width="1.8" rx="2"/>`
      );
      parts.push(`<line x1="${cx - boxW / 2}" y1="${yMedPx}" x2="${cx + boxW / 2}" y2="${yMedPx}" stroke="${escapeXml(s.color)}" stroke-width="2.4"/>`);
      parts.push(
        `<text x="${cx}" y="${padTop + plotH + 14}" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="${escapeXml(chart.textColor)}" opacity="0.8">${escapeXml(s.name.slice(0, 12))}</text>`
      );
    });
  } else if (chart.chartType === 'heatmap') {
    const rows = series.length;
    const cols = labels.length;
    const cellW = plotW / Math.max(cols, 1);
    const cellH = plotH / Math.max(rows, 1);
    const maxV = Math.max(...allValues, 1);
    const minV = Math.min(...allValues, 0);
    const span = maxV - minV || 1;

    series.forEach((s, r) => {
      labels.forEach((lbl, c) => {
        const val = s.values[c] ?? 0;
        const norm = (val - minV) / span;
        const alpha = (0.15 + norm * 0.85).toFixed(2);
        const x = padLeft + c * cellW;
        const y = padTop + r * cellH;
        parts.push(
          `<rect x="${(x + 1.5).toFixed(1)}" y="${(y + 1.5).toFixed(1)}" width="${Math.max(4, cellW - 3).toFixed(1)}" height="${Math.max(4, cellH - 3).toFixed(1)}" rx="3" fill="${escapeXml(series[0]?.color ?? '#2563EB')}" fill-opacity="${alpha}"/>`
        );
        parts.push(
          `<text x="${(x + cellW / 2).toFixed(1)}" y="${(y + cellH / 2 + 3).toFixed(1)}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="${norm > 0.55 ? '#ffffff' : escapeXml(chart.textColor)}">${val.toFixed(0)}</text>`
        );
        if (r === rows - 1) {
          parts.push(
            `<text x="${(x + cellW / 2).toFixed(1)}" y="${padTop + plotH + 14}" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9.5" fill="${escapeXml(chart.textColor)}" opacity="0.75">${escapeXml(lbl.slice(0, 8))}</text>`
          );
        }
      });
    });
  } else if (chart.chartType === 'pie') {
    const vals = series[0]?.values ?? [];
    const total = vals.reduce((acc, v) => acc + Math.max(0, v), 0) || 1;
    const cx = padLeft + plotW / 2;
    const cy = padTop + plotH / 2;
    const r = Math.min(plotW, plotH) * 0.42;
    const sliceColors = ['#2563EB', '#0D9488', '#D97706', '#6366F1', '#DC2626', '#059669'];
    let angle = -Math.PI / 2;
    vals.forEach((v, i) => {
      const slice = (Math.max(0, v) / total) * Math.PI * 2;
      const x1 = cx + r * Math.cos(angle);
      const y1 = cy + r * Math.sin(angle);
      const x2 = cx + r * Math.cos(angle + slice);
      const y2 = cy + r * Math.sin(angle + slice);
      const largeArc = slice > Math.PI ? 1 : 0;
      const color = series[i]?.color ?? sliceColors[i % sliceColors.length];
      parts.push(
        `<path d="M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z" fill="${escapeXml(color)}" stroke="${escapeXml(chart.backgroundColor || '#ffffff')}" stroke-width="1.5"/>`
      );
      angle += slice;
    });
  }

  if (chart.showLegend) {
    const legendItems = chart.chartType === 'pie' ? labels : series.map((s) => s.name);
    const sliceColors = ['#2563EB', '#0D9488', '#D97706', '#6366F1', '#DC2626', '#059669'];
    let lx = padLeft;
    const ly = height - 12;
    legendItems.slice(0, 5).forEach((name, idx) => {
      const color =
        chart.chartType === 'pie'
          ? series[idx]?.color ?? sliceColors[idx % sliceColors.length]
          : series[idx]?.color ?? '#2563EB';
      parts.push(`<rect x="${lx}" y="${ly - 8}" width="8" height="8" rx="2" fill="${escapeXml(color)}"/>`);
      parts.push(
        `<text x="${lx + 12}" y="${ly}" font-family="DM Sans, sans-serif" font-size="9.5" fill="${escapeXml(chart.textColor)}" opacity="0.8">${escapeXml(name.slice(0, 14))}</text>`
      );
      lx += Math.min(110, 24 + name.length * 5.8);
    });
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">${parts.join('')}</svg>`;
}
