import React from 'react';
import {
  ArrowDown,
  ArrowUp,
  BarChart3,
  Copy,
  Image as ImageIcon,
  Layers,
  Lock,
  Shapes,
  Sigma,
  Table2,
  Trash2,
  Type,
  Unlock,
  Video,
  X,
} from 'lucide-react';
import { SlideElement } from '../core/types';

interface LayerStackDrawerProps {
  elements: SlideElement[];
  selectedIds: string[];
  onSelectElement: (id: string, additive: boolean) => void;
  onMoveLayer: (id: string, dir: 'up' | 'down') => void;
  onToggleLock: (id: string) => void;
  onDuplicateElement: (id: string) => void;
  onDeleteElement: (id: string) => void;
  onClose: () => void;
}

function getElementLabel(el: SlideElement): string {
  switch (el.type) {
    case 'text': {
      const clean = el.text.replace(/\s+/g, ' ').trim();
      return clean ? clean.slice(0, 28) : 'Text Box';
    }
    case 'shape':
      return el.label?.trim() || `Shape · ${el.shapeKind}`;
    case 'image':
      return el.alt?.trim() || 'Image';
    case 'chart':
      return el.title?.trim() || `Chart · ${el.chartType}`;
    case 'table':
      return `Table (${el.rows.length}×${el.rows[0]?.length ?? 0})`;
    case 'equation':
      return `Equation · ${el.latex.slice(0, 18)}`;
    case 'media':
      return el.title?.trim() || `Media · ${el.mediaKind}`;
  }
}

function ElementIcon({ el }: { el: SlideElement }) {
  const cls = 'w-3.5 h-3.5 shrink-0';
  switch (el.type) {
    case 'text':
      return <Type className={`${cls} text-[#0b57d0]`} />;
    case 'shape':
      return <Shapes className={`${cls} text-orange-500`} />;
    case 'image':
      return <ImageIcon className={`${cls} text-emerald-600`} />;
    case 'chart':
      return <BarChart3 className={`${cls} text-violet-600`} />;
    case 'table':
      return <Table2 className={`${cls} text-sky-600`} />;
    case 'equation':
      return <Sigma className={`${cls} text-indigo-600`} />;
    case 'media':
      return <Video className={`${cls} text-rose-500`} />;
  }
}

export const LayerStackDrawer: React.FC<LayerStackDrawerProps> = ({
  elements,
  selectedIds,
  onSelectElement,
  onMoveLayer,
  onToggleLock,
  onDuplicateElement,
  onDeleteElement,
  onClose,
}) => {
  const sorted = [...elements].sort((a, b) => b.zIndex - a.zIndex);
  const selectedSet = new Set(selectedIds);

  return (
    <aside className="w-72 shrink-0 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#0b57d0]" />
          <span className="text-xs font-bold text-slate-900 dark:text-white">
            Selection &amp; Layers ({elements.length})
          </span>
        </div>
        <button
          onClick={onClose}
          className="w-7 h-7 rounded-full inline-flex items-center justify-center text-slate-400 hover:text-black dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Close Layers Pane"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {sorted.length === 0 ? (
          <div className="py-10 px-4 text-center text-xs text-slate-500">
            No elements on this slide yet. Insert text, shapes, charts, or run an Add-in.
          </div>
        ) : (
          sorted.map((el, idx) => {
            const isSelected = selectedSet.has(el.id);
            return (
              <div
                key={el.id}
                onClick={(e) => onSelectElement(el.id, e.shiftKey || e.metaKey || e.ctrlKey)}
                className={`group px-2.5 py-2 rounded-xl flex items-center justify-between gap-1.5 cursor-pointer border transition-colors ${
                  isSelected
                    ? 'bg-[#e6f0ff] dark:bg-sky-900/40 border-[#0b57d0]/40 text-slate-950 dark:text-white'
                    : 'bg-[#faf9f9] dark:bg-slate-950/50 border-transparent hover:border-slate-200 dark:hover:border-slate-800 text-slate-700 dark:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <ElementIcon el={el} />
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold truncate">
                      {getElementLabel(el)}
                    </div>
                    <div className="text-[9px] text-slate-400 font-mono">
                      z:{el.zIndex} · {Math.round(el.width)}×{Math.round(el.height)}
                    </div>
                  </div>
                </div>

                <div
                  className="flex items-center gap-0.5 shrink-0"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() => onMoveLayer(el.id, 'up')}
                    disabled={idx === 0}
                    className="w-6 h-6 rounded inline-flex items-center justify-center text-slate-500 hover:bg-white dark:hover:bg-slate-800 disabled:opacity-30"
                    title="Bring Forward"
                  >
                    <ArrowUp className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => onMoveLayer(el.id, 'down')}
                    disabled={idx === sorted.length - 1}
                    className="w-6 h-6 rounded inline-flex items-center justify-center text-slate-500 hover:bg-white dark:hover:bg-slate-800 disabled:opacity-30"
                    title="Send Backward"
                  >
                    <ArrowDown className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => onToggleLock(el.id)}
                    className={`w-6 h-6 rounded inline-flex items-center justify-center hover:bg-white dark:hover:bg-slate-800 ${
                      el.locked ? 'text-amber-600' : 'text-slate-400'
                    }`}
                    title={el.locked ? 'Unlock Element' : 'Lock Element'}
                  >
                    {el.locked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                  </button>
                  <button
                    onClick={() => onDuplicateElement(el.id)}
                    className="w-6 h-6 rounded inline-flex items-center justify-center text-slate-400 hover:text-[#0b57d0] hover:bg-white dark:hover:bg-slate-800"
                    title="Duplicate"
                  >
                    <Copy className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => onDeleteElement(el.id)}
                    className="w-6 h-6 rounded inline-flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-white dark:hover:bg-slate-800"
                    title="Delete"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
};
