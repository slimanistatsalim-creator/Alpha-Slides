import React, { useMemo, useState } from 'react';
import {
  FileUp,
  GitFork,
  Plus,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { renderSlideToSvg } from '../core/exportEngine';
import {
  buildMindMapElements,
  getMindMapStats,
  MINDMAP_PALETTES,
  MINDMAP_SAMPLE_SOURCES,
  MINDMAP_TEMPLATES,
  MindMapLayout,
  MindMapNode,
  nextMindMapId,
  parseExternalSourceToMindMap,
} from '../core/mindMapEngine';
import { Presentation, Slide, SlideElement } from '../core/types';

interface MindMapStudioModalProps {
  presentation: Presentation;
  activeSlide: Slide;
  onInsertElements: (elements: SlideElement[], label: string) => void;
  onClose: () => void;
}

type MindMapTab = 'templates' | 'import' | 'scratch';

const LAYOUT_OPTIONS: { id: MindMapLayout; label: string }[] = [
  { id: 'radial', label: 'Radial' },
  { id: 'horizontal_ltr', label: 'Left → Right' },
  { id: 'horizontal_rtl', label: 'Right → Left (AR)' },
  { id: 'vertical', label: 'Top → Down' },
];

function cloneNode(n: MindMapNode): MindMapNode {
  return {
    id: nextMindMapId('n'),
    label: n.label,
    children: n.children.map(cloneNode),
  };
}

export const MindMapStudioModal: React.FC<MindMapStudioModalProps> = ({
  presentation,
  activeSlide,
  onInsertElements,
  onClose,
}) => {
  const [tab, setTab] = useState<MindMapTab>('templates');
  const [layout, setLayout] = useState<MindMapLayout>('radial');
  const [paletteId, setPaletteId] = useState<string>(MINDMAP_PALETTES[0].id);
  const [root, setRoot] = useState<MindMapNode>(() => cloneNode(MINDMAP_TEMPLATES[0].root));
  const [importText, setImportText] = useState<string>(MINDMAP_SAMPLE_SOURCES.markdown);
  const [newBranchLabel, setNewBranchLabel] = useState('');

  const stats = useMemo(() => getMindMapStats(root), [root]);

  const previewElements = useMemo(
    () =>
      buildMindMapElements({
        root,
        layout,
        paletteId,
        canvasWidth: presentation.dimensions.width,
        canvasHeight: presentation.dimensions.height,
        baseZ: activeSlide.elements.length + 1,
      }),
    [root, layout, paletteId, presentation.dimensions.width, presentation.dimensions.height, activeSlide.elements.length]
  );

  const previewSvg = useMemo(() => {
    const tempSlide: Slide = {
      ...activeSlide,
      backgroundColor: '#FFFFFF',
      backgroundGradient: undefined,
      backgroundImageUrl: undefined,
      elements: previewElements,
    };
    return renderSlideToSvg(tempSlide, presentation);
  }, [activeSlide, previewElements, presentation]);

  const handleApplyExternalText = (text = importText) => {
    const parsed = parseExternalSourceToMindMap(text, 'Mind Map');
    setRoot(parsed);
    if (/[\u0600-\u06FF]/.test(parsed.label)) {
      setLayout('horizontal_rtl');
    }
  };

  const handleFileUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result ?? '');
      setImportText(content);
      handleApplyExternalText(content);
    };
    reader.readAsText(file);
  };

  const addBranch = () => {
    const label = newBranchLabel.trim() || `Branch ${root.children.length + 1}`;
    setRoot((prev) => ({
      ...prev,
      children: [...prev.children, { id: nextMindMapId('n'), label, children: [] }],
    }));
    setNewBranchLabel('');
  };

  const updateBranchLabel = (branchId: string, label: string) => {
    setRoot((prev) => ({
      ...prev,
      children: prev.children.map((b) => (b.id === branchId ? { ...b, label } : b)),
    }));
  };

  const deleteBranch = (branchId: string) => {
    setRoot((prev) => ({
      ...prev,
      children: prev.children.filter((b) => b.id !== branchId),
    }));
  };

  const addChild = (branchId: string) => {
    setRoot((prev) => ({
      ...prev,
      children: prev.children.map((b) =>
        b.id === branchId
          ? {
              ...b,
              children: [
                ...b.children,
                { id: nextMindMapId('n'), label: `Sub-idea ${b.children.length + 1}`, children: [] },
              ],
            }
          : b
      ),
    }));
  };

  const updateChildLabel = (branchId: string, childId: string, label: string) => {
    setRoot((prev) => ({
      ...prev,
      children: prev.children.map((b) =>
        b.id === branchId
          ? { ...b, children: b.children.map((c) => (c.id === childId ? { ...c, label } : c)) }
          : b
      ),
    }));
  };

  const deleteChild = (branchId: string, childId: string) => {
    setRoot((prev) => ({
      ...prev,
      children: prev.children.map((b) =>
        b.id === branchId ? { ...b, children: b.children.filter((c) => c.id !== childId) } : b
      ),
    }));
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-6xl max-h-[90vh] rounded-[28px] bg-[#faf9f9] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600/10 border border-emerald-600/25 flex items-center justify-center">
              <GitFork className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Mind Map Studio
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                Import Markdown, CSV, JSON or OPML · Ready Templates · Build from Scratch · {stats.branches} branches · {stats.totalNodes} nodes
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full inline-flex items-center justify-center text-slate-500 hover:text-black dark:hover:text-white hover:bg-[#f2f0f0] dark:hover:bg-slate-800"
            aria-label="Close Mind Map Studio"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
          {/* Left Panel: Mode Switcher + Controls */}
          <div className="w-full lg:w-[440px] border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col min-h-0">
            <div className="p-3 border-b border-slate-200 dark:border-slate-800 flex items-center gap-1 bg-slate-50 dark:bg-slate-950/60">
              {(
                [
                  ['templates', 'Templates'],
                  ['import', 'From Source'],
                  ['scratch', 'Build / Edit'],
                ] as [MindMapTab, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => setTab(id)}
                  className={`flex-1 h-8 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    tab === id
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {tab === 'templates' && (
                <div className="space-y-2.5">
                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Choose a starter Mind Map template
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {MINDMAP_TEMPLATES.map((tpl) => (
                      <button
                        key={tpl.id}
                        onClick={() => {
                          setRoot(cloneNode(tpl.root));
                          setLayout(tpl.layout);
                        }}
                        className="text-left p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-[#0b57d0] dark:hover:border-sky-400 bg-slate-50/70 dark:bg-slate-800/60 transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-slate-900 dark:text-white">{tpl.title}</span>
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 tabular-nums">
                            {tpl.root.children.length} branches
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{tpl.titleAr}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'import' && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                      Paste Markdown, Outline, CSV/Paths, JSON, or OPML
                    </span>
                    <label className="inline-flex items-center gap-1.5 px-3 h-7 rounded-full bg-[#f2f0f0] dark:bg-slate-800 hover:bg-[#e5e2e2] dark:hover:bg-slate-700 text-[11px] font-semibold text-slate-800 dark:text-slate-100 cursor-pointer">
                      <FileUp className="w-3.5 h-3.5" />
                      Upload File
                      <input
                        type="file"
                        accept=".md,.txt,.csv,.json,.opml,.xml"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) handleFileUpload(f);
                          e.target.value = '';
                        }}
                      />
                    </label>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    <button
                      onClick={() => {
                        setImportText(MINDMAP_SAMPLE_SOURCES.markdown);
                        handleApplyExternalText(MINDMAP_SAMPLE_SOURCES.markdown);
                      }}
                      className="px-2.5 h-7 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-200"
                    >
                      Markdown Sample
                    </button>
                    <button
                      onClick={() => {
                        setImportText(MINDMAP_SAMPLE_SOURCES.csv);
                        handleApplyExternalText(MINDMAP_SAMPLE_SOURCES.csv);
                      }}
                      className="px-2.5 h-7 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-200"
                    >
                      CSV / Paths Sample
                    </button>
                    <button
                      onClick={() => {
                        setImportText(MINDMAP_SAMPLE_SOURCES.arabic);
                        handleApplyExternalText(MINDMAP_SAMPLE_SOURCES.arabic);
                      }}
                      className="px-2.5 h-7 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-200"
                    >
                      نموذج عربي
                    </button>
                  </div>

                  <textarea
                    value={importText}
                    onChange={(e) => setImportText(e.target.value)}
                    rows={10}
                    className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-mono text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-[#0b57d0]"
                    placeholder="# Central Topic&#10;## Branch 1&#10;- Sub-node A&#10;- Sub-node B"
                  />

                  <button
                    onClick={() => handleApplyExternalText()}
                    className="w-full h-9 rounded-full bg-[#0b57d0] hover:bg-[#0846ad] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Convert to Mind Map
                  </button>
                </div>
              )}

              {tab === 'scratch' && (
                <div className="space-y-3">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                        Central Topic
                      </label>
                      <button
                        onClick={() =>
                          setRoot({
                            id: nextMindMapId('n'),
                            label: 'New Idea',
                            children: [
                              { id: nextMindMapId('n'), label: 'Branch 1', children: [] },
                              { id: nextMindMapId('n'), label: 'Branch 2', children: [] },
                            ],
                          })
                        }
                        className="text-[11px] font-medium text-[#0b57d0] dark:text-sky-400 hover:underline"
                      >
                        Reset Blank
                      </button>
                    </div>
                    <input
                      value={root.label}
                      onChange={(e) => setRoot((prev) => ({ ...prev, label: e.target.value }))}
                      className="w-full h-9 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-[#0b57d0]"
                    />
                  </div>

                  <div className="flex gap-1.5">
                    <input
                      value={newBranchLabel}
                      onChange={(e) => setNewBranchLabel(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') addBranch();
                      }}
                      placeholder="Add main branch..."
                      className="flex-1 h-8 px-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none"
                    />
                    <button
                      onClick={addBranch}
                      className="px-3 h-8 rounded-lg bg-[#0b57d0] text-white text-xs font-semibold inline-flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {root.children.map((branch) => (
                      <div
                        key={branch.id}
                        className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 space-y-2"
                      >
                        <div className="flex items-center gap-1.5">
                          <input
                            value={branch.label}
                            onChange={(e) => updateBranchLabel(branch.id, e.target.value)}
                            className="flex-1 h-7 px-2 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white outline-none"
                          />
                          <button
                            onClick={() => addChild(branch.id)}
                            className="w-7 h-7 rounded-md bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 inline-flex items-center justify-center hover:bg-emerald-600/20"
                            title="Add sub-node"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => deleteBranch(branch.id)}
                            className="w-7 h-7 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 inline-flex items-center justify-center"
                            title="Delete branch"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {branch.children.length > 0 && (
                          <div className="pl-3 space-y-1">
                            {branch.children.map((child) => (
                              <div key={child.id} className="flex items-center gap-1.5">
                                <input
                                  value={child.label}
                                  onChange={(e) => updateChildLabel(branch.id, child.id, e.target.value)}
                                  className="flex-1 h-6 px-2 rounded bg-white dark:bg-slate-900 text-[11px] text-slate-700 dark:text-slate-200 outline-none border border-slate-200/70 dark:border-slate-700/70"
                                />
                                <button
                                  onClick={() => deleteChild(branch.id, child.id)}
                                  className="w-6 h-6 rounded text-slate-400 hover:text-rose-600 inline-flex items-center justify-center"
                                  title="Delete sub-node"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel: Live Preview + Layout & Palette */}
          <div className="flex-1 min-w-0 flex flex-col bg-[#f1f5f9] dark:bg-slate-950 p-5 gap-4 overflow-y-auto">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 flex-wrap">
                {LAYOUT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setLayout(opt.id)}
                    className={`px-3 h-7 rounded-full text-[11px] font-semibold whitespace-nowrap transition-colors ${
                      layout === opt.id
                        ? 'bg-slate-900 text-white dark:bg-sky-400 dark:text-slate-950'
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                {MINDMAP_PALETTES.map((pal) => (
                  <button
                    key={pal.id}
                    onClick={() => setPaletteId(pal.id)}
                    title={pal.label}
                    className={`w-6 h-6 rounded-full border-2 transition-transform ${
                      paletteId === pal.id ? 'border-slate-900 dark:border-white scale-110' : 'border-white dark:border-slate-800'
                    }`}
                    style={{ background: `linear-gradient(135deg, ${pal.centerBg} 50%, ${pal.branchColors[0]} 50%)` }}
                  />
                ))}
              </div>
            </div>

            <div className="flex-1 min-h-[280px] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white overflow-hidden flex items-center justify-center shadow-sm">
              <div
                className="w-full h-full flex items-center justify-center [&>svg]:w-full [&>svg]:h-full [&>svg]:max-h-[430px]"
                dangerouslySetInnerHTML={{ __html: previewSvg }}
              />
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Inserts {previewElements.length} editable shapes, connectors &amp; text elements
              </span>
              <button
                onClick={() => {
                  onInsertElements(previewElements, root.label);
                  onClose();
                }}
                className="px-5 h-10 rounded-full bg-[#0b57d0] hover:bg-[#0846ad] text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <Plus className="w-4 h-4" />
                Insert Mind Map onto Slide
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
