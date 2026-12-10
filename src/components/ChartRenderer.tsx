import React, { useMemo, useState } from 'react';
import { BarChart3, FileSpreadsheet, Plus, Trash2, Upload, X } from 'lucide-react';
import {
  parseCsvToChartData,
  parseJsonToChartData,
  renderChartSvgContent,
} from '../core/chartEngine';
import { ChartElement, ChartKind } from '../core/types';

interface ChartRendererProps {
  element: ChartElement;
}

export const ChartRenderer: React.FC<ChartRendererProps> = ({ element }) => {
  const svgMarkup = useMemo(
    () => renderChartSvgContent(element, element.width, element.height),
    [element]
  );

  // Convert SVG string into a safe data URI rendered via <img> so no raw HTML injection is needed
  const svgSrc = useMemo(
    () => `data:image/svg+xml;utf8,${encodeURIComponent(svgMarkup)}`,
    [svgMarkup]
  );

  return (
    <img
      src={svgSrc}
      alt={element.title || `${element.chartType} chart`}
      draggable={false}
      className="w-full h-full object-fill select-none pointer-events-none"
    />
  );
};

interface ChartDataEditorModalProps {
  chart: ChartElement;
  onChange: (updated: ChartElement) => void;
  onClose: () => void;
}

const CHART_TYPES: { id: ChartKind; label: string }[] = [
  { id: 'bar', label: 'Bar' },
  { id: 'line', label: 'Line' },
  { id: 'area', label: 'Area' },
  { id: 'pie', label: 'Pie' },
  { id: 'scatter', label: 'Scatter' },
  { id: 'histogram', label: 'Histogram' },
  { id: 'boxplot', label: 'Box Plot' },
  { id: 'heatmap', label: 'Heatmap' },
];

export const ChartDataEditorModal: React.FC<ChartDataEditorModalProps> = ({
  chart,
  onChange,
  onClose,
}) => {
  const [importText, setImportText] = useState('');
  const [importError, setImportError] = useState<string | null>(null);
  const [showImportPanel, setShowImportPanel] = useState(false);

  const updateLabel = (idx: number, val: string) => {
    const labels = [...chart.labels];
    labels[idx] = val;
    onChange({ ...chart, labels });
  };

  const updateCell = (seriesIdx: number, rowIdx: number, raw: string) => {
    const num = Number(raw);
    const series = chart.series.map((s, sIdx) => {
      if (sIdx !== seriesIdx) return s;
      const values = [...s.values];
      values[rowIdx] = Number.isFinite(num) ? num : 0;
      return { ...s, values };
    });
    onChange({ ...chart, series });
  };

  const updateSeriesMeta = (seriesIdx: number, patch: { name?: string; color?: string }) => {
    const series = chart.series.map((s, idx) => (idx === seriesIdx ? { ...s, ...patch } : s));
    onChange({ ...chart, series });
  };

  const addRow = () => {
    const labels = [...chart.labels, `Item ${chart.labels.length + 1}`];
    const series = chart.series.map((s) => ({
      ...s,
      values: [...s.values, 10],
    }));
    onChange({ ...chart, labels, series });
  };

  const removeRow = (rowIdx: number) => {
    if (chart.labels.length <= 1) return;
    const labels = chart.labels.filter((_, i) => i !== rowIdx);
    const series = chart.series.map((s) => ({
      ...s,
      values: s.values.filter((_, i) => i !== rowIdx),
    }));
    onChange({ ...chart, labels, series });
  };

  const addSeries = () => {
    const palette = ['#2563EB', '#0D9488', '#D97706', '#6366F1', '#DC2626'];
    const color = palette[chart.series.length % palette.length];
    const series = [
      ...chart.series,
      {
        name: `Series ${chart.series.length + 1}`,
        color,
        values: chart.labels.map(() => 15),
      },
    ];
    onChange({ ...chart, series });
  };

  const removeSeries = (seriesIdx: number) => {
    if (chart.series.length <= 1) return;
    onChange({
      ...chart,
      series: chart.series.filter((_, i) => i !== seriesIdx),
    });
  };

  const handleImportData = () => {
    setImportError(null);
    const trimmed = importText.trim();
    if (!trimmed) {
      setImportError('Paste CSV or JSON data before importing.');
      return;
    }
    try {
      const parsed =
        trimmed.startsWith('{') || trimmed.startsWith('[')
          ? parseJsonToChartData(trimmed)
          : parseCsvToChartData(trimmed);
      onChange({
        ...chart,
        labels: parsed.labels,
        series: parsed.series,
      });
      setShowImportPanel(false);
      setImportText('');
    } catch (err) {
      setImportError(err instanceof Error ? err.message : 'Unable to parse dataset.');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result ?? '');
      setImportText(content);
      setShowImportPanel(true);
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-xs p-4">
      <div className="w-full max-w-4xl rounded-[28px] bg-[#faf9f9] dark:bg-slate-900 shadow-2xl border border-black/5 dark:border-slate-800 flex flex-col max-h-[88vh] overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-white dark:bg-slate-900/90">
          <div className="flex items-center gap-2.5">
            <FileSpreadsheet className="w-4 h-4 text-[#0b57d0] dark:text-[#9dd2ff]" />
            <h2 className="text-[18px] font-light text-[#1f1f1f] dark:text-slate-100">
              Chart Spreadsheet &amp; Data Engine
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full text-[#727676] hover:text-black dark:hover:text-slate-100 hover:bg-[#f2f0f0] dark:hover:bg-slate-800 transition-colors"
            aria-label="Close chart editor"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={chart.title}
                  onChange={(e) => onChange({ ...chart, title: e.target.value })}
                  placeholder="Chart Title"
                  className="flex-1 min-w-[200px] px-4 py-2 text-sm rounded-full bg-white dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-100 elevation-card focus:outline-none focus:ring-2 focus:ring-[#9dd2ff]"
                />
                <div className="flex items-center gap-1 p-1 bg-[#f2f0f0] dark:bg-slate-800 rounded-full overflow-x-auto">
                  {CHART_TYPES.map((ct) => (
                    <button
                      key={ct.id}
                      onClick={() => onChange({ ...chart, chartType: ct.id })}
                      className={`px-3 py-1 text-xs font-medium rounded-full whitespace-nowrap transition-colors ${
                        chart.chartType === ct.id
                          ? 'bg-[#9dd2ff] text-black'
                          : 'text-[#444746] dark:text-slate-400 hover:text-black dark:hover:text-slate-200'
                      }`}
                    >
                      {ct.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-[20px] bg-white dark:bg-slate-900 elevation-card overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#f2f0f0]/70 dark:bg-slate-800/80 border-b border-black/5 dark:border-slate-800">
                      <th className="px-3 py-2.5 text-left font-medium text-[#444746] dark:text-slate-300 w-36">
                        Category / Label
                      </th>
                      {chart.series.map((s, sIdx) => (
                        <th key={sIdx} className="px-2 py-2 text-left min-w-[130px]">
                          <div className="flex items-center gap-1.5">
                            <input
                              type="color"
                              value={s.color}
                              onChange={(e) => updateSeriesMeta(sIdx, { color: e.target.value })}
                              className="w-5 h-5 rounded-full cursor-pointer border-0 bg-transparent p-0"
                              title="Series Color"
                            />
                            <input
                              type="text"
                              value={s.name}
                              onChange={(e) => updateSeriesMeta(sIdx, { name: e.target.value })}
                              className="w-full px-2 py-1 rounded-full bg-[#faf9f9] dark:bg-slate-900 border border-black/10 dark:border-slate-700 text-[#1f1f1f] dark:text-slate-100 font-medium"
                            />
                            {chart.series.length > 1 && (
                              <button
                                onClick={() => removeSeries(sIdx)}
                                className="p-1 text-[#727676] hover:text-rose-600"
                                title="Remove series"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </th>
                      ))}
                      <th className="w-10 px-2" />
                    </tr>
                  </thead>
                  <tbody>
                    {chart.labels.map((lbl, rIdx) => (
                      <tr
                        key={rIdx}
                        className="border-b last:border-b-0 border-black/5 dark:border-slate-800/70"
                      >
                        <td className="px-2 py-1.5">
                          <input
                            type="text"
                            value={lbl}
                            onChange={(e) => updateLabel(rIdx, e.target.value)}
                            className="w-full px-2.5 py-1 rounded-full bg-[#faf9f9] dark:bg-slate-900 border border-black/10 dark:border-slate-700 text-[#1f1f1f] dark:text-slate-200"
                          />
                        </td>
                        {chart.series.map((s, sIdx) => (
                          <td key={sIdx} className="px-2 py-1.5">
                            <input
                              type="number"
                              step="any"
                              value={s.values[rIdx] ?? 0}
                              onChange={(e) => updateCell(sIdx, rIdx, e.target.value)}
                              className="w-full px-2.5 py-1 rounded-full bg-[#faf9f9] dark:bg-slate-900 border border-black/10 dark:border-slate-700 text-right font-mono tabular-nums text-[#1f1f1f] dark:text-slate-100"
                            />
                          </td>
                        ))}
                        <td className="px-2 py-1.5 text-center">
                          <button
                            onClick={() => removeRow(rIdx)}
                            className="p-1 text-[#727676] hover:text-rose-600"
                            title="Delete row"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={addRow}
                  className="inline-flex items-center gap-1.5 h-8 px-3.5 text-xs font-medium rounded-full bg-[#f2f0f0] dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 hover:bg-[#e7e4e4] dark:hover:bg-slate-700"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Row
                </button>
                <button
                  onClick={addSeries}
                  className="inline-flex items-center gap-1.5 h-8 px-3.5 text-xs font-medium rounded-full bg-[#f2f0f0] dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 hover:bg-[#e7e4e4] dark:hover:bg-slate-700"
                >
                  <BarChart3 className="w-3.5 h-3.5" /> Add Series
                </button>
                <button
                  onClick={() => setShowImportPanel((v) => !v)}
                  className="inline-flex items-center gap-1.5 h-8 px-3.5 text-xs font-medium rounded-full bg-[#f2f0f0] dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 hover:bg-[#e7e4e4] dark:hover:bg-slate-700"
                >
                  <Upload className="w-3.5 h-3.5" /> Import CSV / JSON
                </button>
                <label className="inline-flex items-center gap-1.5 h-8 px-3.5 text-xs font-medium rounded-full bg-[#f2f0f0] dark:bg-slate-800 text-[#1f1f1f] dark:text-slate-200 hover:bg-[#e7e4e4] dark:hover:bg-slate-700 cursor-pointer">
                  <span>Load File</span>
                  <input type="file" accept=".csv,.json,.txt" onChange={handleFileUpload} className="hidden" />
                </label>
              </div>

              {showImportPanel && (
                <div className="p-4 rounded-[20px] bg-white dark:bg-slate-800/50 elevation-card space-y-2.5">
                  <textarea
                    value={importText}
                    onChange={(e) => setImportText(e.target.value)}
                    rows={4}
                    placeholder={'Quarter,Revenue,Cost\nQ1,42,24\nQ2,49,26\nQ3,56,28'}
                    className="w-full p-3 text-xs font-mono rounded-[14px] border border-black/10 dark:border-slate-700 bg-[#faf9f9] dark:bg-slate-900 text-[#1f1f1f] dark:text-slate-100"
                  />
                  {importError && <p className="text-xs text-rose-600">{importError}</p>}
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => setShowImportPanel(false)}
                      className="px-3.5 py-1.5 text-xs rounded-full bg-[#f2f0f0] dark:bg-slate-700 text-[#444746] dark:text-slate-300"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleImportData}
                      className="px-4 py-1.5 text-xs font-medium rounded-full bg-[#9dd2ff] text-black hover:bg-[#89c7fc]"
                    >
                      Apply Dataset
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <div className="text-xs font-medium text-[#737373] dark:text-slate-400">Live Preview</div>
              <div className="w-full aspect-[4/3] rounded-[20px] elevation-card overflow-hidden bg-white dark:bg-slate-950 p-3">
                <ChartRenderer element={{ ...chart, width: 360, height: 270 }} />
              </div>
              <div className="flex items-center justify-between text-xs pt-1 px-1">
                <label className="flex items-center gap-2 text-[#444746] dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={chart.showLegend}
                    onChange={(e) => onChange({ ...chart, showLegend: e.target.checked })}
                  />
                  Show Legend
                </label>
                <label className="flex items-center gap-2 text-[#444746] dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={chart.showGrid}
                    onChange={(e) => onChange({ ...chart, showGrid: e.target.checked })}
                  />
                  Show Gridlines
                </label>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-3.5 bg-white dark:bg-slate-900/90 flex justify-end">
          <button
            onClick={onClose}
            className="h-9 px-5 text-xs font-medium rounded-full bg-[#9dd2ff] text-black hover:bg-[#89c7fc] transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
