import React, { useEffect, useMemo, useState } from 'react';
import {
  Archive,
  Code2,
  Copy,
  Database,
  Download,
  FileDown,
  FileJson,
  FileSpreadsheet,
  FolderOpen,
  LayoutTemplate,
  Loader2,
  Maximize2,
  Minimize2,
  Save,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { fetchJson } from '../core/apiClient';
import { exportPresentationAsPdf, renderSlideToSvg } from '../core/exportEngine';
import { exportToPptx } from '../core/pptxEngine';
import {
  buildSafeProjectFilename,
  makeSafeProjectId,
  parseProjectImportFile,
  triggerJsonDownload,
} from '../core/projectArchive';
import { TEMPLATES } from '../core/templates';
import { ImageElement, Presentation, Slide, TemplateDefinition } from '../core/types';

export interface ProjectSummaryItem {
  id: string;
  title: string;
  aspectRatio: string;
  themeId: string;
  slideCount: number;
  updatedAt: string;
}

const TemplatePreviewThumb: React.FC<{ tpl: TemplateDefinition; slide: Slide }> = ({ tpl, slide }) => {
  const svgUrl = useMemo(() => {
    const previewPres: Presentation = {
      id: `preview_${tpl.id}`,
      title: tpl.name,
      author: 'Studio',
      dimensions: { aspectRatio: '16:9', width: 960, height: 540 },
      theme: tpl.theme,
      slides: [slide],
      updatedAt: '',
    };
    const svg = renderSlideToSvg(slide, previewPres);
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }, [tpl, slide]);

  const images = useMemo(
    () => slide.elements.filter((el): el is ImageElement => el.type === 'image'),
    [slide]
  );

  return (
    <div className="relative w-full aspect-video rounded-md overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800">
      <img
        src={svgUrl}
        alt={`${tpl.name} slide preview`}
        draggable={false}
        className="w-full h-full object-cover select-none"
      />
      {images.map((imgEl) => (
        <img
          key={imgEl.id}
          src={imgEl.src}
          alt={imgEl.alt}
          draggable={false}
          className="absolute pointer-events-none select-none"
          style={{
            left: `${(imgEl.x / 960) * 100}%`,
            top: `${(imgEl.y / 540) * 100}%`,
            width: `${(imgEl.width / 960) * 100}%`,
            height: `${(imgEl.height / 540) * 100}%`,
            objectFit: imgEl.objectFit,
            borderRadius: `${Math.max(2, Math.round(imgEl.borderRadius * 0.4))}px`,
          }}
        />
      ))}
    </div>
  );
};

export const TemplatesModal: React.FC<{
  onApplyTemplate: (tpl: TemplateDefinition) => void;
  onClose: () => void;
}> = ({ onApplyTemplate, onClose }) => {
  const [filter, setFilter] = useState('All');
  const [maximized, setMaximized] = useState(false);
  const categories = ['All', ...Array.from(new Set(TEMPLATES.map((t) => t.category)))];
  const visible = filter === 'All' ? TEMPLATES : TEMPLATES.filter((t) => t.category === filter);

  const builtById = useMemo(() => {
    const map = new Map<string, Slide[]>();
    for (const tpl of TEMPLATES) {
      map.set(tpl.id, tpl.buildSlides());
    }
    return map;
  }, []);

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs ${maximized ? 'p-2' : 'p-4'}`}>
      <div
        className={`w-full rounded-[28px] bg-[#faf9f9] dark:bg-slate-900 elevation-pill flex flex-col transition-all overflow-hidden ${
          maximized ? 'max-w-none h-[96vh]' : 'max-w-5xl max-h-[88vh]'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-4 bg-white dark:bg-slate-900">
          <div className="flex items-center gap-2.5">
            <LayoutTemplate className="w-4 h-4 text-[#0b57d0] dark:text-sky-400" />
            <h2 className="text-[18px] font-light text-[#1f1f1f] dark:text-white">
              Ready-Made Presentation Templates ({TEMPLATES.length})
            </h2>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setMaximized((m) => !m)}
              className="w-8 h-8 inline-flex items-center justify-center rounded-full text-[#737373] hover:text-black hover:bg-[#f2f0f0] dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
              title={maximized ? 'Restore window size' : 'Maximize window'}
            >
              {maximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 inline-flex items-center justify-center rounded-full text-[#737373] hover:text-black hover:bg-[#f2f0f0] dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="px-6 py-2.5 bg-white dark:bg-slate-900 flex items-center gap-1.5 overflow-x-auto shrink-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3.5 h-8 text-xs font-medium rounded-full whitespace-nowrap transition-colors ${
                filter === cat
                  ? 'bg-[#9dd2ff] text-black dark:bg-sky-400 dark:text-slate-950'
                  : 'bg-[#f2f0f0] dark:bg-slate-800 text-[#444746] dark:text-slate-300 hover:bg-[#e7e4e4] dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visible.map((tpl) => {
            const slides = builtById.get(tpl.id) ?? [];
            const firstSlide = slides[0];
            return (
              <div
                key={tpl.id}
                className="rounded-[24px] p-4 flex flex-col justify-between gap-3 bg-white dark:bg-slate-900/90 elevation-card hover:shadow-md transition-shadow"
              >
                <div className="space-y-2.5">
                  {firstSlide && <TemplatePreviewThumb tpl={tpl} slide={firstSlide} />}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="text-sm font-medium text-[#1f1f1f] dark:text-white truncate">{tpl.name}</h3>
                      <span className="text-[11px] text-[#737373] dark:text-slate-400 whitespace-nowrap tabular-nums">
                        {slides.length} {slides.length === 1 ? 'slide' : 'slides'}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#737373] dark:text-slate-400 mb-1">
                      {tpl.category} · {tpl.theme.name}
                    </div>
                    <p className="text-xs text-[#444746] dark:text-slate-400 leading-relaxed">{tpl.description}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-1.5">
                    {tpl.theme.chartPalette.slice(0, 4).map((clr, idx) => (
                      <span
                        key={idx}
                        className="w-3.5 h-3.5 rounded-full"
                        style={{ backgroundColor: clr }}
                      />
                    ))}
                  </div>
                  <button
                    onClick={() => {
                      onApplyTemplate(tpl);
                      onClose();
                    }}
                    className="px-4 h-8 text-xs font-medium rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black dark:bg-sky-400 dark:text-slate-950 whitespace-nowrap transition-colors"
                  >
                    Use Template
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const ProjectsModal: React.FC<{
  currentPresentation: Presentation;
  onSaveCurrent: () => Promise<void>;
  onLoadProject: (pres: Presentation) => void;
  onNotify?: (msg: string) => void;
  onClose: () => void;
}> = ({ currentPresentation, onSaveCurrent, onLoadProject, onNotify, onClose }) => {
  const [projects, setProjects] = useState<ProjectSummaryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [maximized, setMaximized] = useState(false);

  const loadList = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchJson<{ projects?: ProjectSummaryItem[] }>('/api/projects');
      setProjects(data.projects || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load saved projects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadList();
  }, []);

  const flashStatus = (msg: string) => {
    setStatusMsg(msg);
    onNotify?.(msg);
  };

  const fetchStoredPresentation = async (id: string): Promise<Presentation> => {
    const data = await fetchJson<{ project?: { dataJson?: string } }>(
      `/api/projects/${encodeURIComponent(id)}`
    );
    if (!data.project?.dataJson) {
      throw new Error('Project content is empty or unavailable.');
    }
    return JSON.parse(data.project.dataJson) as Presentation;
  };

  const saveProjectRecord = async (pres: Presentation) => {
    const safeId =
      typeof pres.id === 'string' && /^[a-zA-Z0-9_-]{1,80}$/.test(pres.id)
        ? pres.id
        : makeSafeProjectId('pres');
    const normalized: Presentation = { ...pres, id: safeId, updatedAt: new Date().toISOString() };
    await fetchJson('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: normalized.id,
        title: normalized.title || 'Untitled Presentation',
        aspectRatio: normalized.dimensions?.aspectRatio || '16:9',
        themeId: normalized.theme?.id || 'slate-executive',
        slideCount: normalized.slides?.length || 1,
        dataJson: JSON.stringify(normalized),
      }),
    });
    return normalized;
  };

  const handleSaveCurrentClick = async () => {
    setError(null);
    setBusyAction('save_current');
    try {
      await onSaveCurrent();
      await loadList();
      flashStatus(`تم حفظ المشروع الحالي: "${currentPresentation.title}"`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save current project');
    } finally {
      setBusyAction(null);
    }
  };

  const handleSaveCurrentAsCopy = async () => {
    setError(null);
    setBusyAction('save_copy');
    try {
      const copy: Presentation = {
        ...currentPresentation,
        id: makeSafeProjectId('copy'),
        title: `${currentPresentation.title || 'Presentation'} (نسخة)`,
        updatedAt: new Date().toISOString(),
      };
      await saveProjectRecord(copy);
      await loadList();
      flashStatus(`تم حفظ نسخة جديدة: "${copy.title}"`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save copy');
    } finally {
      setBusyAction(null);
    }
  };

  const handleExportAllProjects = async () => {
    setError(null);
    setBusyAction('export_all');
    try {
      const bundle = await fetchJson<{
        format: string;
        version: number;
        exportedAt: string;
        count: number;
        projects: unknown[];
      }>('/api/projects/export-all');
      if (!bundle.count) {
        flashStatus('لا توجد مشاريع محفوظة للتصدير بعد.');
        return;
      }
      const dateTag = new Date().toISOString().slice(0, 10);
      triggerJsonDownload(bundle, `alpha_slides_projects_backup_${dateTag}.json`);
      flashStatus(`تم تصدير جميع المشاريع المحفوظة (${bundle.count} مشروع) في ملف احتياطي واحد.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to export all projects');
    } finally {
      setBusyAction(null);
    }
  };

  const handleImportBackup = async (file: File) => {
    setError(null);
    setBusyAction('import_backup');
    try {
      const raw = await file.text();
      const importedList = parseProjectImportFile(raw);
      for (const pres of importedList) {
        await saveProjectRecord(pres);
      }
      await loadList();
      flashStatus(
        importedList.length === 1
          ? `تم استيراد وحفظ المشروع "${importedList[0].title}" بنجاح.`
          : `تم استيراد وحفظ ${importedList.length} مشاريع من النسخة الاحتياطية.`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to import project backup');
    } finally {
      setBusyAction(null);
    }
  };

  const openOne = async (id: string) => {
    setError(null);
    setBusyAction(`open_${id}`);
    try {
      const pres = await fetchStoredPresentation(id);
      onLoadProject(pres);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to open saved project');
    } finally {
      setBusyAction(null);
    }
  };

  const duplicateOne = async (id: string) => {
    setError(null);
    setBusyAction(`dup_${id}`);
    try {
      const pres = await fetchStoredPresentation(id);
      const copy: Presentation = {
        ...pres,
        id: makeSafeProjectId('copy'),
        title: `${pres.title || 'Presentation'} (نسخة)`,
        updatedAt: new Date().toISOString(),
      };
      await saveProjectRecord(copy);
      await loadList();
      flashStatus(`تم إنشاء نسخة من المشروع: "${copy.title}"`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to duplicate project');
    } finally {
      setBusyAction(null);
    }
  };

  const exportOneJson = async (id: string) => {
    setError(null);
    setBusyAction(`json_${id}`);
    try {
      const pres = await fetchStoredPresentation(id);
      triggerJsonDownload(pres, buildSafeProjectFilename(pres.title, 'rps.json'));
      flashStatus(`تم تصدير "${pres.title}" كملف نسخة احتياطية (.rps.json).`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to export JSON backup');
    } finally {
      setBusyAction(null);
    }
  };

  const exportOnePptx = async (id: string) => {
    setError(null);
    setBusyAction(`pptx_${id}`);
    try {
      const pres = await fetchStoredPresentation(id);
      const bytes = await exportToPptx(pres);
      const blob = new Blob([bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer], {
        type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = buildSafeProjectFilename(pres.title, 'pptx');
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      flashStatus(`تم تصدير "${pres.title}" بصيغة PowerPoint (.pptx).`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to export PPTX');
    } finally {
      setBusyAction(null);
    }
  };

  const exportOnePdf = async (id: string) => {
    setError(null);
    setBusyAction(`pdf_${id}`);
    try {
      const pres = await fetchStoredPresentation(id);
      await exportPresentationAsPdf(pres, {
        slides: pres.slides,
        includeNotes: true,
        filename: buildSafeProjectFilename(pres.title, 'pdf'),
      });
      flashStatus(`تم تصدير "${pres.title}" بصيغة PDF.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to export PDF');
    } finally {
      setBusyAction(null);
    }
  };

  const deleteOne = async (id: string) => {
    setError(null);
    setBusyAction(`del_${id}`);
    try {
      await fetchJson(`/api/projects/${encodeURIComponent(id)}`, { method: 'DELETE' });
      await loadList();
      flashStatus('تم حذف المشروع من القائمة المحفوظة.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete saved project');
    } finally {
      setBusyAction(null);
    }
  };

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.aspectRatio.toLowerCase().includes(q) ||
        p.themeId.toLowerCase().includes(q)
    );
  }, [projects, searchQuery]);

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs ${maximized ? 'p-2' : 'p-4'}`}>
      <div
        className={`w-full rounded-[28px] bg-[#faf9f9] dark:bg-slate-900 elevation-pill flex flex-col transition-all overflow-hidden ${
          maximized ? 'max-w-none h-[96vh]' : 'max-w-3xl max-h-[84vh]'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-4 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5 min-w-0">
            <Database className="w-4 h-4 text-[#0b57d0] dark:text-sky-400 shrink-0" />
            <div className="min-w-0">
              <h2 className="text-[17px] font-medium text-[#1f1f1f] dark:text-white truncate">
                المشاريع المحفوظة والتصدير · Saved Projects
              </h2>
              <p className="text-[11px] text-[#737373] dark:text-slate-400">
                حفظ، استرجاع، نسخ احتياطي وتصدير مباشر لأي مشروع سابق (.pptx / PDF / .json)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={() => setMaximized((m) => !m)}
              className="w-8 h-8 inline-flex items-center justify-center rounded-full text-[#737373] hover:text-black hover:bg-[#f2f0f0] dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
              title={maximized ? 'Restore window size' : 'Maximize window'}
            >
              {maximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 inline-flex items-center justify-center rounded-full text-[#737373] hover:text-black hover:bg-[#f2f0f0] dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Toolbar: Save Current, Save Copy, Export All, Import Backup & Search */}
        <div className="px-5 py-3 bg-white/80 dark:bg-slate-900/80 border-b border-slate-100 dark:border-slate-800 space-y-2.5 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void handleSaveCurrentClick()}
              disabled={busyAction !== null}
              className="inline-flex items-center gap-1.5 px-3.5 h-8 rounded-full bg-[#0b57d0] hover:bg-[#0947ad] disabled:opacity-60 text-white font-semibold transition-colors"
            >
              {busyAction === 'save_current' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
              <span>حفظ المشروع الحالي</span>
            </button>

            <button
              type="button"
              onClick={() => void handleSaveCurrentAsCopy()}
              disabled={busyAction !== null}
              className="inline-flex items-center gap-1.5 px-3 h-8 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-[#1f1f1f] dark:text-slate-100 font-medium disabled:opacity-60 transition-colors"
            >
              {busyAction === 'save_copy' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Copy className="w-3.5 h-3.5" />}
              <span>حفظ نسخة جديدة</span>
            </button>

            <button
              type="button"
              onClick={() => void handleExportAllProjects()}
              disabled={busyAction !== null || projects.length === 0}
              className="inline-flex items-center gap-1.5 px-3 h-8 rounded-full border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/30 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-emerald-800 dark:text-emerald-200 font-semibold disabled:opacity-50 transition-colors"
            >
              {busyAction === 'export_all' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Archive className="w-3.5 h-3.5" />}
              <span>تصدير الكل ({projects.length})</span>
            </button>

            <label className="inline-flex items-center gap-1.5 px-3 h-8 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-[#1f1f1f] dark:text-slate-100 font-medium cursor-pointer transition-colors">
              {busyAction === 'import_backup' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
              <span>استيراد نسخة (.json)</span>
              <input
                type="file"
                accept=".json,.rps.json"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void handleImportBackup(f);
                  e.target.value = '';
                }}
              />
            </label>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث باسم المشروع أو النسبة أو القالب... / Search saved projects..."
              className="w-full pl-9 pr-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-xs text-[#1f1f1f] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0b57d0]/30"
            />
          </div>
        </div>

        <div className="p-5 overflow-y-auto space-y-2.5 text-xs flex-1">
          {statusMsg && (
            <div className="px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200">
              {statusMsg}
            </div>
          )}
          {error && (
            <div className="px-3.5 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-200">
              {error}
            </div>
          )}
          {loading && <div className="text-[#737373] py-6 text-center">جارٍ تحميل المشاريع المحفوظة...</div>}
          {!loading && filteredProjects.length === 0 && (
            <div className="py-10 text-center text-[#737373] space-y-2">
              <div>
                {searchQuery
                  ? 'لا توجد مشاريع مطابقة للبحث.'
                  : 'لا توجد مشاريع محفوظة بعد. اضغط «حفظ المشروع الحالي» لحفظ عرضك أو استورد نسخة (.json).'}
              </div>
            </div>
          )}
          {filteredProjects.map((p) => {
            const isCurrent = p.id === currentPresentation.id;
            return (
              <div
                key={p.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-[20px] bg-white dark:bg-slate-800/70 elevation-card hover:bg-[#f2f0f0]/60 dark:hover:bg-slate-800 transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[#1f1f1f] dark:text-white truncate">{p.title}</span>
                    {isCurrent && (
                      <span className="px-2 py-0.5 rounded-full bg-sky-100 dark:bg-sky-900/50 text-[#0b57d0] dark:text-sky-300 text-[10px] font-bold shrink-0">
                        الحالي
                      </span>
                    )}
                  </div>
                  <div className="text-[#737373] dark:text-slate-400 mt-0.5 tabular-nums text-[11px]">
                    {p.slideCount} slides · {p.aspectRatio} · Updated {new Date(p.updatedAt).toLocaleString()}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => void openOne(p.id)}
                    disabled={busyAction !== null}
                    className="inline-flex items-center gap-1 px-3 h-7 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black font-semibold transition-colors disabled:opacity-60"
                    title="فتح المشروع"
                  >
                    {busyAction === `open_${p.id}` ? <Loader2 className="w-3 h-3 animate-spin" /> : <FolderOpen className="w-3 h-3" />}
                    <span>فتح</span>
                  </button>
                  <button
                    onClick={() => void exportOnePptx(p.id)}
                    disabled={busyAction !== null}
                    className="inline-flex items-center gap-1 px-2.5 h-7 rounded-full border border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-950/30 hover:bg-orange-100 text-orange-800 dark:text-orange-200 font-semibold transition-colors disabled:opacity-60"
                    title="تصدير بصيغة PowerPoint (.pptx)"
                  >
                    {busyAction === `pptx_${p.id}` ? <Loader2 className="w-3 h-3 animate-spin" /> : <FileSpreadsheet className="w-3 h-3" />}
                    <span>PPTX</span>
                  </button>
                  <button
                    onClick={() => void exportOnePdf(p.id)}
                    disabled={busyAction !== null}
                    className="inline-flex items-center gap-1 px-2.5 h-7 rounded-full border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 hover:bg-rose-100 text-rose-800 dark:text-rose-200 font-semibold transition-colors disabled:opacity-60"
                    title="تصدير بصيغة PDF"
                  >
                    {busyAction === `pdf_${p.id}` ? <Loader2 className="w-3 h-3 animate-spin" /> : <FileDown className="w-3 h-3" />}
                    <span>PDF</span>
                  </button>
                  <button
                    onClick={() => void exportOneJson(p.id)}
                    disabled={busyAction !== null}
                    className="inline-flex items-center gap-1 px-2.5 h-7 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 text-slate-700 dark:text-slate-200 font-semibold transition-colors disabled:opacity-60"
                    title="تصدير نسخة احتياطية (.rps.json)"
                  >
                    {busyAction === `json_${p.id}` ? <Loader2 className="w-3 h-3 animate-spin" /> : <FileJson className="w-3 h-3" />}
                    <span>JSON</span>
                  </button>
                  <button
                    onClick={() => void duplicateOne(p.id)}
                    disabled={busyAction !== null}
                    className="p-1.5 rounded-full text-[#737373] hover:text-[#0b57d0] hover:bg-[#f2f0f0] dark:hover:bg-slate-700 disabled:opacity-60"
                    title="إنشاء نسخة"
                  >
                    {busyAction === `dup_${p.id}` ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    onClick={() => void deleteOne(p.id)}
                    disabled={busyAction !== null}
                    className="p-1.5 rounded-full text-[#737373] hover:text-rose-600 hover:bg-[#f2f0f0] dark:hover:bg-slate-700 disabled:opacity-60"
                    title="حذف المشروع"
                  >
                    {busyAction === `del_${p.id}` ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const ExportModal: React.FC<{
  slideCount: number;
  selectedCount: number;
  onExportPdf: (scope: 'all' | 'current' | 'selected', includeNotes: boolean) => void;
  onExportImage: (format: 'png' | 'jpeg' | 'svg') => void;
  onExportPptx: () => void;
  onExportHtml?: (includeNotes: boolean) => void;
  onClose: () => void;
}> = ({ slideCount, selectedCount, onExportPdf, onExportImage, onExportPptx, onExportHtml, onClose }) => {
  const [scope, setScope] = useState<'all' | 'current' | 'selected'>('all');
  const [includeNotes, setIncludeNotes] = useState(true);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
      <div className="w-full max-w-lg rounded-[28px] bg-[#faf9f9] dark:bg-slate-900 elevation-pill overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-white dark:bg-slate-900">
          <div className="flex items-center gap-2.5">
            <Download className="w-4 h-4 text-[#0b57d0] dark:text-sky-400" />
            <h2 className="text-[18px] font-light text-[#1f1f1f] dark:text-white">
              Export Presentation
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 inline-flex items-center justify-center rounded-full text-[#737373] hover:text-black hover:bg-[#f2f0f0] dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 text-xs">
          <div className="space-y-3 p-4 rounded-[24px] bg-white dark:bg-slate-800/70 elevation-card">
            <div className="font-medium text-[#1f1f1f] dark:text-slate-200">PDF Document Export</div>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setScope('all')}
                className={`h-8 px-3 rounded-full font-medium transition-colors ${
                  scope === 'all'
                    ? 'bg-[#9dd2ff] text-black dark:bg-sky-400 dark:text-slate-950'
                    : 'bg-[#f2f0f0] dark:bg-slate-800 text-[#444746] dark:text-slate-200'
                }`}
              >
                All ({slideCount})
              </button>
              <button
                onClick={() => setScope('current')}
                className={`h-8 px-3 rounded-full font-medium transition-colors ${
                  scope === 'current'
                    ? 'bg-[#9dd2ff] text-black dark:bg-sky-400 dark:text-slate-950'
                    : 'bg-[#f2f0f0] dark:bg-slate-800 text-[#444746] dark:text-slate-200'
                }`}
              >
                Current Slide
              </button>
              <button
                disabled={selectedCount === 0}
                onClick={() => setScope('selected')}
                className={`h-8 px-3 rounded-full font-medium disabled:opacity-40 transition-colors ${
                  scope === 'selected'
                    ? 'bg-[#9dd2ff] text-black dark:bg-sky-400 dark:text-slate-950'
                    : 'bg-[#f2f0f0] dark:bg-slate-800 text-[#444746] dark:text-slate-200'
                }`}
              >
                Selected ({selectedCount})
              </button>
            </div>
            <label className="flex items-center gap-2 text-[#444746] dark:text-slate-300 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={includeNotes}
                onChange={(e) => setIncludeNotes(e.target.checked)}
                className="accent-[#0b57d0]"
              />
              Include speaker notes below each slide
            </label>
            <button
              onClick={() => {
                onExportPdf(scope, includeNotes);
                onClose();
              }}
              className="w-full h-10 px-4 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black font-medium transition-colors"
            >
              Download PDF
            </button>
          </div>

          <div className="p-4 rounded-[24px] bg-white dark:bg-slate-800/70 elevation-card space-y-2.5">
            <div className="font-medium text-[#1f1f1f] dark:text-slate-200">
              Current Slide Image &amp; Vector Export
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => {
                  onExportImage('png');
                  onClose();
                }}
                className="h-9 rounded-full bg-[#f2f0f0] dark:bg-slate-800 hover:bg-[#e7e4e4] dark:hover:bg-slate-700 text-black dark:text-white font-medium transition-colors"
              >
                PNG (2× HD)
              </button>
              <button
                onClick={() => {
                  onExportImage('jpeg');
                  onClose();
                }}
                className="h-9 rounded-full bg-[#f2f0f0] dark:bg-slate-800 hover:bg-[#e7e4e4] dark:hover:bg-slate-700 text-black dark:text-white font-medium transition-colors"
              >
                JPEG
              </button>
              <button
                onClick={() => {
                  onExportImage('svg');
                  onClose();
                }}
                className="h-9 rounded-full bg-[#f2f0f0] dark:bg-slate-800 hover:bg-[#e7e4e4] dark:hover:bg-slate-700 text-black dark:text-white font-medium transition-colors"
              >
                Vector SVG
              </button>
            </div>
          </div>

          <div className="p-4 rounded-[24px] bg-white dark:bg-slate-800/70 elevation-card flex items-center justify-between gap-3">
            <div>
              <div className="font-medium text-[#1f1f1f] dark:text-slate-200">PowerPoint (.pptx)</div>
              <div className="text-[#737373]">Open XML Presentation archive</div>
            </div>
            <button
              onClick={() => {
                onExportPptx();
                onClose();
              }}
              className="px-4 h-9 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black font-medium transition-colors whitespace-nowrap shrink-0"
            >
              Export .pptx
            </button>
          </div>

          {onExportHtml && (
            <div className="p-4 rounded-[24px] bg-white dark:bg-slate-800/70 elevation-card flex items-center justify-between gap-3">
              <div>
                <div className="font-medium text-[#1f1f1f] dark:text-slate-200">
                  Interactive Web Deck (.html)
                </div>
                <div className="text-[#737373]">
                  Standalone offline deck with notes, grid &amp; keyboard nav
                </div>
              </div>
              <button
                onClick={() => {
                  onExportHtml(includeNotes);
                  onClose();
                }}
                className="px-4 h-9 rounded-full bg-[#0b57d0] hover:bg-[#0842a0] text-white font-medium transition-colors whitespace-nowrap shrink-0"
              >
                Export .html
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const RUST_MODULES = [
  { name: 'Cargo.toml', desc: 'Workspace manifest (eframe/egui, serde, tokio, rusqlite, zip, quick-xml, printpdf, plotters)' },
  { name: 'src/main.rs & src/app.rs', desc: 'Native eframe desktop application loop, autosave tokio runtime, and state store' },
  { name: 'src/ui.rs', desc: 'PowerPoint-inspired egui ribbon toolbar, thumbnails panel, inspector, and dark/light themes' },
  { name: 'src/presentation.rs & src/slide.rs', desc: 'Strongly typed presentation deck, master themes, transitions, and undo/redo history' },
  { name: 'src/canvas.rs & src/elements.rs', desc: 'WYSIWYG canvas interaction, hit-testing, snap guides, and element primitives' },
  { name: 'src/text_engine.rs & src/image_engine.rs', desc: 'Rich text layout, equation typesetting, and high-res image caching' },
  { name: 'src/chart_engine.rs', desc: 'Statistical chart renderer (Bar, Line, Pie, Scatter, Histogram, Area, BoxPlot, Heatmap)' },
  { name: 'src/animation.rs & src/transitions.rs', desc: 'Keyframed object timeline and slide transition interpolators' },
  { name: 'src/pptx_import.rs & src/pptx_export.rs', desc: 'Open XML (.pptx) ZIP + quick-xml parser and generator' },
  { name: 'src/pdf_export.rs & src/templates.rs', desc: 'Multi-page printpdf vector/raster exporter and built-in domain templates' },
  { name: 'src/storage.rs & src/ai_assistant.rs', desc: 'rusqlite local project storage and async reqwest AI module' },
];

export const RustArchitectureModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [maximized, setMaximized] = useState(false);

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs ${maximized ? 'p-2' : 'p-4'}`}>
      <div
        className={`w-full rounded-[28px] bg-[#faf9f9] dark:bg-slate-900 elevation-pill flex flex-col transition-all overflow-hidden ${
          maximized ? 'max-w-none h-[96vh]' : 'max-w-3xl max-h-[85vh]'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-4 bg-white dark:bg-slate-900">
          <div className="flex items-center gap-2.5">
            <Code2 className="w-4 h-4 text-[#0b57d0] dark:text-sky-400" />
            <h2 className="text-[18px] font-light text-[#1f1f1f] dark:text-white">
              Native Rust Desktop Crate Architecture (rust-studio/)
            </h2>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setMaximized((m) => !m)}
              className="w-8 h-8 inline-flex items-center justify-center rounded-full text-[#737373] hover:text-black hover:bg-[#f2f0f0] dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
              title={maximized ? 'Restore window size' : 'Maximize window'}
            >
              {maximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 inline-flex items-center justify-center rounded-full text-[#737373] hover:text-black hover:bg-[#f2f0f0] dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

      <div className="p-6 overflow-y-auto space-y-4 text-xs">
        <div className="p-4 rounded-[20px] bg-white dark:bg-slate-800/70 elevation-card leading-relaxed text-[#444746] dark:text-slate-300">
          The native Rust desktop codebase lives in <span className="font-mono font-semibold text-[#1f1f1f] dark:text-white">rust-studio/</span> using{' '}
          <span className="font-mono">eframe/egui</span>, <span className="font-mono">rusqlite</span>,{' '}
          <span className="font-mono">tokio</span>, <span className="font-mono">serde</span>,{' '}
          <span className="font-mono">zip + quick-xml</span> for Open XML PPTX, and{' '}
          <span className="font-mono">printpdf</span>. Build locally on your workstation with{' '}
          <span className="font-mono font-semibold text-[#0b57d0] dark:text-sky-400">cargo test &amp;&amp; cargo run --release</span>.
        </div>

        <div className="rounded-[24px] bg-white dark:bg-slate-800/70 elevation-card divide-y divide-black/[0.04] dark:divide-slate-800 overflow-hidden">
          {RUST_MODULES.map((m) => (
            <div key={m.name} className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="font-mono font-medium text-[#1f1f1f] dark:text-slate-100">{m.name}</span>
              <span className="text-[#444746] dark:text-slate-400">{m.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
  );
};
