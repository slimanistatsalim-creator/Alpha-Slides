import React, { useEffect, useRef, useState } from 'react';
import {
  AlignCenterHorizontal,
  AlignCenterVertical,
  AlignEndHorizontal,
  AlignEndVertical,
  AlignHorizontalDistributeCenter,
  AlignStartHorizontal,
  AlignStartVertical,
  AlignVerticalDistributeCenter,
  ArrowDown,
  ArrowUp,
  Copy,
  Film,
  Image as ImageIcon,
  ImageOff,
  LayoutGrid,
  Link2,
  Lock,
  Music,
  PanelRight,
  Rows3,
  SlidersHorizontal,
  Trash2,
  Unlock,
} from 'lucide-react';
import {
  computeMultiArrangePatches,
  ElementPatchEntry,
  MultiAlignAction,
} from '../core/tidyEngine';
import {
  computeSlideAnimationSchedule,
  getAnimationCategory,
  resolveElementAnimationStyle,
} from '../core/animationEngine';
import { getImageFilterCss, getImageFrameStyle, getTextEffectStyle } from '../core/canvaCatalog';
import { formatLatexToUnicode } from '../core/mathRenderer';
import {
  DrawPenPreset,
  filterStrokesByLasso,
  isPointNearStroke,
  snapPointWithRuler,
} from '../core/drawEngine';
import { resolveTransitionCss } from '../core/transitionEngine';
import {
  ColorDisplayMode,
  DrawInkPoint,
  DrawInkStroke,
  DrawToolMode,
  ImageElement,
  Presentation,
  ShapeElement,
  Slide,
  SlideElement,
  TextElement,
} from '../core/types';
import { getColorModeFilterCss } from '../core/viewEngine';
import { ChartRenderer } from './ChartRenderer';

interface SlideCanvasProps {
  slide: Slide;
  slideIndex: number;
  presentation: Presentation;
  zoom: number;
  showGrid: boolean;
  showRulers?: boolean;
  showGuides?: boolean;
  colorDisplayMode?: ColorDisplayMode;
  drawInputActive?: boolean;
  drawToolMode?: DrawToolMode;
  activeDrawPen?: DrawPenPreset;
  drawRulerOpen?: boolean;
  drawRulerAngle?: number;
  onChangeDrawRulerAngle?: (angleDeg: number) => void;
  inkReplayTick?: number;
  selectedInkIds?: string[];
  onSelectInkIds?: (ids: string[]) => void;
  onCommitInkStroke?: (stroke: DrawInkStroke) => void;
  onEraseInkStroke?: (strokeId: string) => void;
  selectedIds: string[];
  animPreviewTick: number;
  animPreviewTargetId?: string | null;
  transitionPreviewTick?: number;
  showAnimationBadges?: boolean;
  formatPainterActive?: boolean;
  animationPainterActive?: boolean;
  onSelectElements: (ids: string[]) => void;
  onApplyFormatPainter?: (targetId: string) => void;
  onApplyAnimationPainter?: (targetId: string) => void;
  onUpdateElement: (id: string, patch: Partial<SlideElement>, commitHistory?: boolean) => void;
  onBatchUpdateElements?: (entries: ElementPatchEntry[]) => void;
  onOpenChartEditor: (id: string) => void;
  onDuplicateSelected?: () => void;
  onDeleteSelected?: () => void;
  onLayerAction?: (action: 'forward' | 'backward') => void;
  onSetImageAsBackground?: (id: string) => void;
  onOpenProperties?: () => void;
}

type HandleDir = 'nw' | 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w';

const HANDLES: { dir: HandleDir; cursor: string; style: React.CSSProperties }[] = [
  { dir: 'nw', cursor: 'nwse-resize', style: { top: -5, left: -5 } },
  { dir: 'n', cursor: 'ns-resize', style: { top: -5, left: '50%', transform: 'translateX(-50%)' } },
  { dir: 'ne', cursor: 'nesw-resize', style: { top: -5, right: -5 } },
  { dir: 'e', cursor: 'ew-resize', style: { top: '50%', right: -5, transform: 'translateY(-50%)' } },
  { dir: 'se', cursor: 'nwse-resize', style: { bottom: -5, right: -5 } },
  { dir: 's', cursor: 'ns-resize', style: { bottom: -5, left: '50%', transform: 'translateX(-50%)' } },
  { dir: 'sw', cursor: 'nesw-resize', style: { bottom: -5, left: -5 } },
  { dir: 'w', cursor: 'ew-resize', style: { top: '50%', left: -5, transform: 'translateY(-50%)' } },
];

export const RenderShapeSvgNode: React.FC<{ el: ShapeElement }> = ({ el }) => {
  const { width: w, height: h, fill, stroke, strokeWidth, cornerRadius, shapeKind } = el;
  const sw = strokeWidth ?? 0;

  const renderShapeGeometry = () => {
    switch (shapeKind) {
      case 'pill':
        return <rect x={0} y={0} width={w} height={h} rx={Math.min(w, h) / 2} fill={fill} stroke={stroke} strokeWidth={sw} />;
      case 'ellipse':
        return <ellipse cx={w / 2} cy={h / 2} rx={w / 2} ry={h / 2} fill={fill} stroke={stroke} strokeWidth={sw} />;
      case 'triangle':
        return <polygon points={`${w / 2},0 ${w},${h} 0,${h}`} fill={fill} stroke={stroke} strokeWidth={sw} />;
      case 'diamond':
        return <polygon points={`${w / 2},0 ${w},${h / 2} ${w / 2},${h} 0,${h / 2}`} fill={fill} stroke={stroke} strokeWidth={sw} />;
      case 'line':
        return (
          <line
            x1={0}
            y1={h / 2}
            x2={w}
            y2={h / 2}
            stroke={stroke !== 'transparent' ? stroke : fill}
            strokeWidth={Math.max(2, sw)}
          />
        );
      case 'arrow_right':
        return (
          <polygon
            points={`0,${h * 0.28} ${w * 0.65},${h * 0.28} ${w * 0.65},0 ${w},${h / 2} ${w * 0.65},${h} ${w * 0.65},${h * 0.72} 0,${h * 0.72}`}
            fill={fill}
            stroke={stroke}
            strokeWidth={sw}
          />
        );
      case 'arrow_up':
        return (
          <polygon
            points={`${w / 2},0 ${w},${h * 0.35} ${w * 0.72},${h * 0.35} ${w * 0.72},${h} ${w * 0.28},${h} ${w * 0.28},${h * 0.35} 0,${h * 0.35}`}
            fill={fill}
            stroke={stroke}
            strokeWidth={sw}
          />
        );
      case 'arrow_down':
        return (
          <polygon
            points={`${w * 0.28},0 ${w * 0.72},0 ${w * 0.72},${h * 0.65} ${w},${h * 0.65} ${w / 2},${h} 0,${h * 0.65} ${w * 0.28},${h * 0.65}`}
            fill={fill}
            stroke={stroke}
            strokeWidth={sw}
          />
        );
      case 'double_arrow':
        return (
          <polygon
            points={`0,${h / 2} ${w * 0.25},0 ${w * 0.25},${h * 0.28} ${w * 0.75},${h * 0.28} ${w * 0.75},0 ${w},${h / 2} ${w * 0.75},${h} ${w * 0.75},${h * 0.72} ${w * 0.25},${h * 0.72} ${w * 0.25},${h}`}
            fill={fill}
            stroke={stroke}
            strokeWidth={sw}
          />
        );
      case 'pentagon':
      case 'chevron_right': {
        const tip = Math.min(w * 0.22, 34);
        return (
          <polygon
            points={`0,0 ${w - tip},0 ${w},${h / 2} ${w - tip},${h} 0,${h} ${tip * 0.72},${h / 2}`}
            fill={fill}
            stroke={stroke}
            strokeWidth={sw}
          />
        );
      }
      case 'hexagon': {
        const dx = Math.min(w * 0.2, 36);
        return (
          <polygon
            points={`${dx},0 ${w - dx},0 ${w},${h / 2} ${w - dx},${h} ${dx},${h} 0,${h / 2}`}
            fill={fill}
            stroke={stroke}
            strokeWidth={sw}
          />
        );
      }
      case 'octagon': {
        const dx = w * 0.28;
        const dy = h * 0.28;
        return (
          <polygon
            points={`${dx},0 ${w - dx},0 ${w},${dy} ${w},${h - dy} ${w - dx},${h} ${dx},${h} 0,${h - dy} 0,${dy}`}
            fill={fill}
            stroke={stroke}
            strokeWidth={sw}
          />
        );
      }
      case 'parallelogram': {
        const slant = w * 0.18;
        return (
          <polygon
            points={`${slant},0 ${w},0 ${w - slant},${h} 0,${h}`}
            fill={fill}
            stroke={stroke}
            strokeWidth={sw}
          />
        );
      }
      case 'trapezoid': {
        const inset = w * 0.18;
        return (
          <polygon
            points={`${inset},0 ${w - inset},0 ${w},${h} 0,${h}`}
            fill={fill}
            stroke={stroke}
            strokeWidth={sw}
          />
        );
      }
      case 'cross': {
        const x1 = w * 0.34;
        const x2 = w * 0.66;
        const y1 = h * 0.34;
        const y2 = h * 0.66;
        return (
          <polygon
            points={`${x1},0 ${x2},0 ${x2},${y1} ${w},${y1} ${w},${y2} ${x2},${y2} ${x2},${h} ${x1},${h} ${x1},${y2} 0,${y2} 0,${y1} ${x1},${y1}`}
            fill={fill}
            stroke={stroke}
            strokeWidth={sw}
          />
        );
      }
      case 'heart': {
        const d = `M ${w / 2} ${h * 0.92} C ${w * 0.12} ${h * 0.68} 0 ${h * 0.42} 0 ${h * 0.26} C 0 ${h * 0.08} ${w * 0.16} 0 ${w * 0.31} 0 C ${w * 0.42} 0 ${w * 0.48} ${h * 0.08} ${w / 2} ${h * 0.18} C ${w * 0.52} ${h * 0.08} ${w * 0.58} 0 ${w * 0.69} 0 C ${w * 0.84} 0 ${w} ${h * 0.08} ${w} ${h * 0.26} C ${w} ${h * 0.42} ${w * 0.88} ${h * 0.68} ${w / 2} ${h * 0.92} Z`;
        return <path d={d} fill={fill} stroke={stroke} strokeWidth={sw} />;
      }
      case 'cloud': {
        const d = `M ${w * 0.24} ${h * 0.84} H ${w * 0.78} C ${w * 0.92} ${h * 0.84} ${w} ${h * 0.72} ${w} ${h * 0.58} C ${w} ${h * 0.45} ${w * 0.9} ${h * 0.35} ${w * 0.78} ${h * 0.34} C ${w * 0.74} ${h * 0.14} ${w * 0.58} 0 ${w * 0.42} ${h * 0.04} C ${w * 0.29} ${h * 0.07} ${w * 0.2} ${h * 0.19} ${w * 0.19} ${h * 0.33} C ${w * 0.08} ${h * 0.36} 0 ${h * 0.47} 0 ${h * 0.6} C 0 ${h * 0.74} ${w * 0.1} ${h * 0.84} ${w * 0.24} ${h * 0.84} Z`;
        return <path d={d} fill={fill} stroke={stroke} strokeWidth={sw} />;
      }
      case 'cylinder': {
        const ry = Math.min(18, h * 0.16);
        return (
          <>
            <path
              d={`M 0 ${ry} A ${w / 2} ${ry} 0 0 1 ${w} ${ry} L ${w} ${h - ry} A ${w / 2} ${ry} 0 0 1 0 ${h - ry} Z`}
              fill={fill}
              stroke={stroke}
              strokeWidth={sw}
            />
            <ellipse cx={w / 2} cy={ry} rx={w / 2} ry={ry} fill={fill} stroke={stroke} strokeWidth={sw} opacity={0.88} />
          </>
        );
      }
      case 'callout': {
        const r = Math.max(8, Math.min(cornerRadius || 10, 20));
        const tailH = Math.min(20, h * 0.24);
        const bodyH = h - tailH;
        const d = `M ${r} 0 H ${w - r} Q ${w} 0 ${w} ${r} V ${bodyH - r} Q ${w} ${bodyH} ${w - r} ${bodyH} H ${w * 0.42} L ${w * 0.24} ${h} L ${w * 0.27} ${bodyH} H ${r} Q 0 ${bodyH} 0 ${bodyH - r} V ${r} Q 0 0 ${r} 0 Z`;
        return <path d={d} fill={fill} stroke={stroke} strokeWidth={sw} />;
      }
      case 'star':
      case 'badge_star': {
        const pts: string[] = [];
        const cx = w / 2;
        const cy = h / 2;
        const outerR = Math.min(w, h) / 2;
        const count = shapeKind === 'badge_star' ? 8 : 5;
        const innerR = outerR * (shapeKind === 'badge_star' ? 0.68 : 0.42);
        for (let i = 0; i < count * 2; i++) {
          const r = i % 2 === 0 ? outerR : innerR;
          const a = -Math.PI / 2 + (i * Math.PI) / count;
          pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
        }
        return <polygon points={pts.join(' ')} fill={fill} stroke={stroke} strokeWidth={sw} />;
      }
      default:
        return (
          <rect
            x={0}
            y={0}
            width={w}
            height={h}
            rx={shapeKind === 'rounded' ? Math.max(8, cornerRadius) : cornerRadius}
            fill={fill}
            stroke={stroke}
            strokeWidth={sw}
          />
        );
    }
  };

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full overflow-visible">
      {renderShapeGeometry()}
      {el.label && (
        <text
          x={w / 2}
          y={shapeKind === 'callout' ? (h * 0.76) / 2 + 5 : h / 2 + 5}
          textAnchor="middle"
          fontSize={el.labelSize ?? 14}
          fontWeight={600}
          fill={el.labelColor ?? '#ffffff'}
        >
          {el.label}
        </text>
      )}
    </svg>
  );
};

const ResilientImage: React.FC<{ el: ImageElement }> = ({ el }) => {
  const [failed, setFailed] = useState(false);
  const frameStyle = getImageFrameStyle(el);
  const filterCss = getImageFilterCss(el);

  if (failed || !el.src) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 p-3 text-center"
        style={{ borderRadius: frameStyle.borderRadius }}
      >
        <ImageOff className="w-6 h-6 mb-1.5" />
        <span className="text-xs font-medium truncate max-w-full">{el.alt || 'Image'}</span>
      </div>
    );
  }

  return (
    <img
      src={el.src}
      alt={el.alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      draggable={false}
      className="w-full h-full select-none pointer-events-none"
      style={{
        ...frameStyle,
        filter: filterCss,
      }}
    />
  );
};

export const SlideCanvas: React.FC<SlideCanvasProps> = ({
  slide,
  slideIndex,
  presentation,
  zoom,
  showGrid,
  showRulers = false,
  showGuides = false,
  colorDisplayMode = 'color',
  drawInputActive = false,
  drawToolMode = 'select',
  activeDrawPen,
  drawRulerOpen = false,
  drawRulerAngle = 0,
  onChangeDrawRulerAngle,
  inkReplayTick = 0,
  selectedInkIds = [],
  onSelectInkIds,
  onCommitInkStroke,
  onEraseInkStroke,
  selectedIds,
  animPreviewTick,
  animPreviewTargetId = null,
  transitionPreviewTick = 0,
  showAnimationBadges = false,
  formatPainterActive = false,
  animationPainterActive = false,
  onSelectElements,
  onApplyFormatPainter,
  onApplyAnimationPainter,
  onUpdateElement,
  onBatchUpdateElements,
  onOpenChartEditor,
  onDuplicateSelected,
  onDeleteSelected,
  onLayerAction,
  onSetImageAsBackground,
  onOpenProperties,
}) => {
  const [editingTextId, setEditingTextId] = useState<string | null>(null);
  const [editingShapeId, setEditingShapeId] = useState<string | null>(null);
  const [editingTableCell, setEditingTableCell] = useState<{ elId: string; r: number; c: number } | null>(null);
  const [showOpacityPopover, setShowOpacityPopover] = useState(false);
  const [snapGuide, setSnapGuide] = useState<{
    x?: number;
    y?: number;
    xKind?: 'center' | 'object';
    yKind?: 'center' | 'object';
  }>({});
  const [dragHud, setDragHud] = useState<{ label: string; x: number; y: number } | null>(null);
  const [marqueeBox, setMarqueeBox] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const marqueeRef = useRef<{ startX: number; startY: number } | null>(null);
  const stageWrapperRef = useRef<HTMLDivElement | null>(null);
  const [liveInkStroke, setLiveInkStroke] = useState<DrawInkStroke | null>(null);
  const [liveLassoPts, setLiveLassoPts] = useState<DrawInkPoint[] | null>(null);
  const [replayVisibleCount, setReplayVisibleCount] = useState<number | null>(null);
  const liveStrokeRef = useRef<DrawInkStroke | null>(null);
  const liveLassoRef = useRef<DrawInkPoint[] | null>(null);
  const eraserActiveRef = useRef<boolean>(false);
  const erasedInGestureRef = useRef<Set<string>>(new Set());
  const inkStrokeCountRef = useRef<number>((slide.inkStrokes ?? []).length);
  inkStrokeCountRef.current = (slide.inkStrokes ?? []).length;

  const dragRef = useRef<{
    mode: 'move' | 'resize';
    dir?: HandleDir;
    elId: string;
    startClientX: number;
    startClientY: number;
    origX: number;
    origY: number;
    origW: number;
    origH: number;
    groupSiblings: { id: string; origX: number; origY: number }[];
  } | null>(null);

  const scale = zoom / 100;
  const { width, height } = presentation.dimensions;

  useEffect(() => {
    setEditingTextId(null);
    setEditingShapeId(null);
    setEditingTableCell(null);
    setShowOpacityPopover(false);
    liveStrokeRef.current = null;
    liveLassoRef.current = null;
    eraserActiveRef.current = false;
    setLiveInkStroke(null);
    setLiveLassoPts(null);
  }, [slide.id]);

  useEffect(() => {
    if (!drawInputActive || drawToolMode === 'select') {
      liveStrokeRef.current = null;
      liveLassoRef.current = null;
      eraserActiveRef.current = false;
      setLiveInkStroke(null);
      setLiveLassoPts(null);
    }
  }, [drawInputActive, drawToolMode]);

  useEffect(() => {
    if (!inkReplayTick) {
      setReplayVisibleCount(null);
      return;
    }
    const total = inkStrokeCountRef.current;
    if (total === 0) {
      setReplayVisibleCount(null);
      return;
    }
    setReplayVisibleCount(0);
    let current = 0;
    const timer = setInterval(() => {
      current += 1;
      if (current >= total) {
        setReplayVisibleCount(null);
        clearInterval(timer);
      } else {
        setReplayVisibleCount(current);
      }
    }, 360);
    return () => clearInterval(timer);
  }, [inkReplayTick, slide.id]);

  const toCanvasCoords = (e: React.PointerEvent<SVGSVGElement>): DrawInkPoint => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(width, ((e.clientX - rect.left) / Math.max(1, rect.width)) * width)),
      y: Math.max(0, Math.min(height, ((e.clientY - rect.top) / Math.max(1, rect.height)) * height)),
    };
  };

  const handleDrawPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!drawInputActive || drawToolMode === 'select') return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();
    e.stopPropagation();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore if pointer capture is unsupported
    }
    const pt = toCanvasCoords(e);
    if (drawToolMode === 'eraser') {
      eraserActiveRef.current = true;
      erasedInGestureRef.current.clear();
      const hit = (slide.inkStrokes ?? []).find((st) => isPointNearStroke(pt, st));
      if (hit) {
        erasedInGestureRef.current.add(hit.id);
        onEraseInkStroke?.(hit.id);
      }
      return;
    }
    if (drawToolMode === 'lasso') {
      const pts = [pt];
      liveLassoRef.current = pts;
      setLiveLassoPts(pts);
      return;
    }
    const pen = activeDrawPen;
    const toolKind =
      drawToolMode === 'pen' ||
      drawToolMode === 'pencil' ||
      drawToolMode === 'highlighter' ||
      drawToolMode === 'fountain' ||
      drawToolMode === 'brush'
        ? drawToolMode
        : 'pen';
    const nextStroke: DrawInkStroke = {
      id: `ink_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      tool: toolKind,
      color: pen?.color ?? '#111827',
      width: pen?.width ?? 3.2,
      opacity: pen?.opacity ?? 0.96,
      rainbow: pen?.rainbow,
      points: [pt],
    };
    liveStrokeRef.current = nextStroke;
    setLiveInkStroke(nextStroke);
  };

  const handleDrawPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!drawInputActive || drawToolMode === 'select') return;
    const pt = toCanvasCoords(e);
    if (drawToolMode === 'eraser' && eraserActiveRef.current) {
      const hit = (slide.inkStrokes ?? []).find(
        (st) => !erasedInGestureRef.current.has(st.id) && isPointNearStroke(pt, st)
      );
      if (hit) {
        erasedInGestureRef.current.add(hit.id);
        onEraseInkStroke?.(hit.id);
      }
      return;
    }
    if (drawToolMode === 'lasso' && liveLassoRef.current) {
      const nextPts = [...liveLassoRef.current, pt];
      liveLassoRef.current = nextPts;
      setLiveLassoPts(nextPts);
      return;
    }
    if (liveStrokeRef.current) {
      const cur = liveStrokeRef.current;
      const origin = cur.points[0] ?? pt;
      const nextPt = drawRulerOpen ? snapPointWithRuler(origin, pt, drawRulerAngle) : pt;
      const updated: DrawInkStroke = {
        ...cur,
        points: [...cur.points, nextPt],
      };
      liveStrokeRef.current = updated;
      setLiveInkStroke(updated);
    }
  };

  const handleDrawPointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
    }
    eraserActiveRef.current = false;
    erasedInGestureRef.current.clear();

    if (liveLassoRef.current) {
      const matched = filterStrokesByLasso(slide.inkStrokes ?? [], liveLassoRef.current);
      onSelectInkIds?.(matched);
      liveLassoRef.current = null;
      setLiveLassoPts(null);
      return;
    }
    if (liveStrokeRef.current) {
      const finalStroke = liveStrokeRef.current;
      liveStrokeRef.current = null;
      setLiveInkStroke(null);
      if (finalStroke.points.length >= 1) {
        onCommitInkStroke?.(finalStroke);
      }
    }
  };

  useEffect(() => {
    setShowOpacityPopover(false);
  }, [selectedIds]);

  useEffect(() => {
    const otherElements = slide.elements;
    const onPointerMove = (e: PointerEvent) => {
      const mStart = marqueeRef.current;
      if (mStart && stageWrapperRef.current) {
        const rect = stageWrapperRef.current.getBoundingClientRect();
        const curX = Math.max(0, Math.min(width, (e.clientX - rect.left) / Math.max(0.1, scale)));
        const curY = Math.max(0, Math.min(height, (e.clientY - rect.top) / Math.max(0.1, scale)));
        const bx = Math.min(mStart.startX, curX);
        const by = Math.min(mStart.startY, curY);
        const bw = Math.abs(curX - mStart.startX);
        const bh = Math.abs(curY - mStart.startY);
        setMarqueeBox({ x: bx, y: by, w: bw, h: bh });
        if (bw > 4 || bh > 4) {
          const hits = otherElements
            .filter(
              (el) =>
                el.x + el.width >= bx &&
                el.x <= bx + bw &&
                el.y + el.height >= by &&
                el.y <= by + bh
            )
            .map((el) => el.id);
          onSelectElements(hits);
        }
        return;
      }

      const drag = dragRef.current;
      if (!drag) return;
      const dx = (e.clientX - drag.startClientX) / scale;
      const dy = (e.clientY - drag.startClientY) / scale;

      if (drag.mode === 'move') {
        let nx = Math.round(drag.origX + dx);
        let ny = Math.round(drag.origY + dy);

        const movingSet = new Set([drag.elId, ...drag.groupSiblings.map((s) => s.id)]);
        const xTargets: { val: number; kind: 'center' | 'object' }[] = [{ val: width / 2, kind: 'center' }];
        const yTargets: { val: number; kind: 'center' | 'object' }[] = [{ val: height / 2, kind: 'center' }];
        for (const cand of otherElements) {
          if (movingSet.has(cand.id)) continue;
          xTargets.push(
            { val: cand.x, kind: 'object' },
            { val: cand.x + cand.width / 2, kind: 'object' },
            { val: cand.x + cand.width, kind: 'object' }
          );
          yTargets.push(
            { val: cand.y, kind: 'object' },
            { val: cand.y + cand.height / 2, kind: 'object' },
            { val: cand.y + cand.height, kind: 'object' }
          );
        }

        const guides: {
          x?: number;
          y?: number;
          xKind?: 'center' | 'object';
          yKind?: 'center' | 'object';
        } = {};
        let bestDx = 6;
        for (const anchorX of [
          { offset: 0 },
          { offset: drag.origW / 2 },
          { offset: drag.origW },
        ]) {
          for (const tgt of xTargets) {
            const delta = Math.abs(nx + anchorX.offset - tgt.val);
            if (delta < bestDx) {
              bestDx = delta;
              nx = Math.round(tgt.val - anchorX.offset);
              guides.x = tgt.val;
              guides.xKind = tgt.kind;
            }
          }
        }
        let bestDy = 6;
        for (const anchorY of [
          { offset: 0 },
          { offset: drag.origH / 2 },
          { offset: drag.origH },
        ]) {
          for (const tgt of yTargets) {
            const delta = Math.abs(ny + anchorY.offset - tgt.val);
            if (delta < bestDy) {
              bestDy = delta;
              ny = Math.round(tgt.val - anchorY.offset);
              guides.y = tgt.val;
              guides.yKind = tgt.kind;
            }
          }
        }
        setSnapGuide(guides);
        setDragHud({
          label: `${nx}, ${ny}`,
          x: Math.min(width - 96, Math.max(8, nx)),
          y: Math.max(8, ny - 26),
        });

        const actualDx = nx - drag.origX;
        const actualDy = ny - drag.origY;
        onUpdateElement(drag.elId, { x: nx, y: ny }, false);
        for (const sib of drag.groupSiblings) {
          onUpdateElement(sib.id, { x: sib.origX + actualDx, y: sib.origY + actualDy }, false);
        }
      } else if (drag.mode === 'resize' && drag.dir) {
        let nx = drag.origX;
        let ny = drag.origY;
        let nw = drag.origW;
        let nh = drag.origH;

        if (drag.dir.includes('e')) nw = Math.max(24, Math.round(drag.origW + dx));
        if (drag.dir.includes('s')) nh = Math.max(18, Math.round(drag.origH + dy));
        if (drag.dir.includes('w')) {
          const wNext = Math.max(24, Math.round(drag.origW - dx));
          nx = Math.round(drag.origX + (drag.origW - wNext));
          nw = wNext;
        }
        if (drag.dir.includes('n')) {
          const hNext = Math.max(18, Math.round(drag.origH - dy));
          ny = Math.round(drag.origY + (drag.origH - hNext));
          nh = hNext;
        }

        setDragHud({
          label: `${nw} × ${nh}`,
          x: Math.min(width - 110, Math.max(8, nx)),
          y: Math.max(8, ny - 26),
        });
        onUpdateElement(drag.elId, { x: nx, y: ny, width: nw, height: nh }, false);
      }
    };

    const onPointerUp = () => {
      if (marqueeRef.current) {
        marqueeRef.current = null;
        setMarqueeBox(null);
      }
      if (dragRef.current) {
        setSnapGuide({});
        setDragHud(null);
        dragRef.current = null;
      }
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [scale, width, height, slide.elements, onUpdateElement, onSelectElements]);

  const sortedElements = [...slide.elements].sort((a, b) => a.zIndex - b.zIndex);

  const startMove = (e: React.PointerEvent, el: SlideElement) => {
    if (editingTextId === el.id || editingShapeId === el.id) return;
    e.stopPropagation();

    if (animationPainterActive && onApplyAnimationPainter) {
      onApplyAnimationPainter(el.id);
      return;
    }

    if (formatPainterActive && onApplyFormatPainter) {
      onApplyFormatPainter(el.id);
      return;
    }

    const isShift = e.shiftKey;
    let nextSelected: string[];
    if (isShift) {
      nextSelected = selectedIds.includes(el.id)
        ? selectedIds.filter((id) => id !== el.id)
        : [...selectedIds, el.id];
    } else if (el.groupId) {
      nextSelected = slide.elements.filter((item) => item.groupId === el.groupId).map((i) => i.id);
    } else {
      nextSelected = selectedIds.includes(el.id) ? selectedIds : [el.id];
    }
    onSelectElements(nextSelected);

    if (el.locked) return;
    const siblings = slide.elements
      .filter((item) => item.id !== el.id && nextSelected.includes(item.id) && !item.locked)
      .map((item) => ({ id: item.id, origX: item.x, origY: item.y }));

    dragRef.current = {
      mode: 'move',
      elId: el.id,
      startClientX: e.clientX,
      startClientY: e.clientY,
      origX: el.x,
      origY: el.y,
      origW: el.width,
      origH: el.height,
      groupSiblings: siblings,
    };
  };

  const startResize = (e: React.PointerEvent, el: SlideElement, dir: HandleDir) => {
    e.stopPropagation();
    if (el.locked) return;
    dragRef.current = {
      mode: 'resize',
      dir,
      elId: el.id,
      startClientX: e.clientX,
      startClientY: e.clientY,
      origX: el.x,
      origY: el.y,
      origW: el.width,
      origH: el.height,
      groupSiblings: [],
    };
  };

  const animSchedule = computeSlideAnimationSchedule(slide.elements);

  const getAnimationStyle = (el: SlideElement): React.CSSProperties => {
    if (animPreviewTick === 0 || !el.animation || el.animation.kind === 'none') return {};
    if (animPreviewTargetId && el.id !== animPreviewTargetId) return {};
    return resolveElementAnimationStyle(el, animSchedule.byElementId[el.id], { active: true });
  };

  const renderTextLines = (el: TextElement) => {
    const lines = el.text.split(/\r?\n/);
    return lines.map((line, i) => {
      const prefix =
        el.listStyle === 'bullet' && line.trim()
          ? '• '
          : el.listStyle === 'number' && line.trim()
            ? `${i + 1}. `
            : '';
      return (
        <div key={i} className="min-h-[1em]">
          {prefix}
          {line || '\u00A0'}
        </div>
      );
    });
  };

  const hf = presentation.headerFooter;
  const showHf = hf && !(hf.skipTitleSlide && slideIndex === 0);

  return (
    <div
      className={`flex-1 overflow-auto studio-canvas-glow flex items-center justify-center p-8 relative ${
        formatPainterActive || animationPainterActive ? 'cursor-crosshair' : ''
      }`}
      onPointerDown={() => {
        setEditingTextId(null);
        setEditingShapeId(null);
        setEditingTableCell(null);
        onSelectElements([]);
      }}
    >
      <div className="relative">
        {showRulers && (
          <>
            <div
              className="absolute -top-5 left-0 h-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-end justify-between px-1 text-[9px] font-mono tabular-nums text-slate-400 select-none"
              style={{ width: width * scale }}
            >
              {[0, 200, 400, 600, 800, width].filter((v) => v <= width).map((tick) => (
                <span key={tick}>{tick}</span>
              ))}
            </div>
            <div
              className="absolute top-0 -left-6 w-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex flex-col justify-between items-center py-1 text-[8px] font-mono tabular-nums text-slate-400 select-none"
              style={{ height: height * scale }}
            >
              {[0, 180, 360, height].filter((v) => v <= height).map((tick) => (
                <span key={tick}>{tick}</span>
              ))}
            </div>
          </>
        )}

        <div
          ref={stageWrapperRef}
          className="relative shadow-xl ring-1 ring-slate-300/80 dark:ring-slate-700/80 transition-transform duration-150 origin-center"
          style={{
            width: width * scale,
            height: height * scale,
          }}
          onPointerDown={(e) => {
            if (drawInputActive && drawToolMode !== 'select') return;
            if (e.button !== 0 && e.pointerType === 'mouse') return;
            e.stopPropagation();
            setEditingTextId(null);
            setEditingShapeId(null);
            setEditingTableCell(null);
            onSelectElements([]);
            const rect = e.currentTarget.getBoundingClientRect();
            const startX = Math.max(0, Math.min(width, (e.clientX - rect.left) / Math.max(0.1, scale)));
            const startY = Math.max(0, Math.min(height, (e.clientY - rect.top) / Math.max(0.1, scale)));
            marqueeRef.current = { startX, startY };
            setMarqueeBox({ x: startX, y: startY, w: 0, h: 0 });
          }}
        >
          <div
            key={`${slide.id}-a${animPreviewTick}-t${transitionPreviewTick ?? 0}`}
            className="relative overflow-hidden"
            style={{
              width,
              height,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
              backgroundColor: slide.backgroundColor || '#FFFFFF',
              backgroundImage: slide.backgroundGradient || undefined,
              filter: getColorModeFilterCss(colorDisplayMode),
              ...resolveTransitionCss(slide.transition, (transitionPreviewTick ?? 0) > 0),
            }}
          >
            {slide.backgroundImageUrl && (
              <>
                <img
                  src={slide.backgroundImageUrl}
                  alt="Slide Background"
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
                />
                {(slide.backgroundOverlay ?? 0) > 0 && (
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      backgroundColor: '#0F172A',
                      opacity: Math.min(0.85, slide.backgroundOverlay ?? 0),
                    }}
                  />
                )}
              </>
            )}
            {showGrid && (
              <div
                className="absolute inset-0 pointer-events-none opacity-30"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(100,116,139,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(100,116,139,0.22) 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                }}
              />
            )}
            {showGuides && (
              <>
                <div
                  className="absolute top-0 bottom-0 pointer-events-none z-40 border-l border-dashed border-rose-500/75"
                  style={{ left: width / 2 }}
                />
                <div
                  className="absolute left-0 right-0 pointer-events-none z-40 border-t border-dashed border-rose-500/75"
                  style={{ top: height / 2 }}
                />
              </>
            )}

            {snapGuide.x !== undefined && (
              <div
                className={`absolute top-0 bottom-0 w-px pointer-events-none z-50 ${
                  snapGuide.xKind === 'object' ? 'bg-pink-500/85' : 'bg-blue-500/85'
                }`}
                style={{ left: snapGuide.x }}
              />
            )}
            {snapGuide.y !== undefined && (
              <div
                className={`absolute left-0 right-0 h-px pointer-events-none z-50 ${
                  snapGuide.yKind === 'object' ? 'bg-pink-500/85' : 'bg-blue-500/85'
                }`}
                style={{ top: snapGuide.y }}
              />
            )}
            {dragHud && (
              <div
                className="absolute px-2 py-0.5 rounded bg-slate-900/90 text-white text-[10px] font-mono tabular-nums pointer-events-none z-[75] shadow"
                style={{ left: dragHud.x, top: dragHud.y }}
              >
                {dragHud.label}
              </div>
            )}
            {marqueeBox && (marqueeBox.w > 4 || marqueeBox.h > 4) && (
              <div
                className="absolute border border-[#0b57d0] bg-[#9dd2ff]/20 pointer-events-none z-[72]"
                style={{
                  left: marqueeBox.x,
                  top: marqueeBox.y,
                  width: marqueeBox.w,
                  height: marqueeBox.h,
                }}
              />
            )}

            {sortedElements.map((el) => {
              const isSelected = selectedIds.includes(el.id);
              const isEditingText = editingTextId === el.id;
              const isEditingShape = editingShapeId === el.id;

              const transformParts = [`rotate(${el.rotation || 0}deg)`];
              if (el.flipX) transformParts.push('scaleX(-1)');
              if (el.flipY) transformParts.push('scaleY(-1)');

              const shouldAnimateReplay =
                animPreviewTick > 0 &&
                Boolean(el.animation && el.animation.kind !== 'none') &&
                (!animPreviewTargetId || animPreviewTargetId === el.id);
              const animCue = animSchedule.byElementId[el.id];
              const animCat = el.animation ? getAnimationCategory(el.animation.kind) : 'none';

              return (
                <div
                  key={shouldAnimateReplay ? `${el.id}-anim-${animPreviewTick}` : el.id}
                  onPointerDown={(e) => startMove(e, el)}
                  onDoubleClick={(e) => {
                    e.stopPropagation();
                    if (el.locked) return;
                    if (el.type === 'text') setEditingTextId(el.id);
                    if (el.type === 'shape') setEditingShapeId(el.id);
                    if (el.type === 'chart') onOpenChartEditor(el.id);
                  }}
                  style={{
                    position: 'absolute',
                    left: el.x,
                    top: el.y,
                    width: el.width,
                    height: el.height,
                    transform: transformParts.join(' '),
                    opacity: el.opacity ?? 1,
                    zIndex: el.zIndex,
                    filter: el.shadow ? 'drop-shadow(0 6px 12px rgba(15,23,42,0.18))' : undefined,
                    ...getAnimationStyle(el),
                  }}
                  className={`group ${
                    isSelected
                      ? el.locked
                        ? 'ring-2 ring-amber-500'
                        : 'ring-2 ring-blue-600 dark:ring-sky-400'
                      : 'hover:ring-1 hover:ring-blue-400/60'
                  }`}
                >
                  {showAnimationBadges && animCue && (
                    <span
                      className={`absolute -top-2.5 -left-2.5 z-50 px-1.5 h-5 min-w-[20px] rounded-full text-[10px] font-bold tabular-nums inline-flex items-center justify-center shadow pointer-events-none ${
                        animCat === 'emphasis'
                          ? 'bg-amber-500 text-white'
                          : animCat === 'exit'
                            ? 'bg-rose-600 text-white'
                            : 'bg-emerald-600 text-white'
                      }`}
                      title={`Animation #${animCue.orderIndex}`}
                    >
                      {animCue.isElementClickTrigger
                        ? '⚡'
                        : animCue.clickStep > 0
                          ? animCue.clickStep
                          : animCue.orderIndex}
                    </span>
                  )}
                  {el.type === 'text' && (
                    <div
                      dir={el.textDirection ?? (el.align === 'right' ? 'rtl' : 'auto')}
                      className="w-full h-full px-2 py-1.5 rounded-md overflow-hidden"
                      style={{
                        backgroundColor: el.backgroundColor,
                        fontFamily: el.fontFamily,
                        fontSize: el.fontSize,
                        fontWeight: el.fontWeight,
                        fontStyle: el.italic ? 'italic' : 'normal',
                        textDecoration:
                          [el.underline ? 'underline' : '', el.strikethrough ? 'line-through' : '']
                            .filter(Boolean)
                            .join(' ') || 'none',
                        color: el.color,
                        textAlign: el.align,
                        lineHeight: el.lineHeight,
                        ...getTextEffectStyle(el),
                      }}
                    >
                      {isEditingText ? (
                        <textarea
                          autoFocus
                          dir={el.textDirection ?? (el.align === 'right' ? 'rtl' : 'auto')}
                          value={el.text}
                          onPointerDown={(e) => e.stopPropagation()}
                          onChange={(e) => onUpdateElement(el.id, { text: e.target.value })}
                          onBlur={() => setEditingTextId(null)}
                          className="w-full h-full bg-transparent outline-none resize-none"
                          style={{
                            font: 'inherit',
                            color: el.textEffect === 'hollow' ? el.color : 'inherit',
                            textAlign: 'inherit',
                            lineHeight: 'inherit',
                            letterSpacing: 'inherit',
                          }}
                        />
                      ) : (
                        <div className="w-full h-full whitespace-pre-wrap break-words cursor-move">
                          {renderTextLines(el)}
                        </div>
                      )}
                    </div>
                  )}

                  {el.type === 'shape' && (
                    <div className="w-full h-full relative">
                      <RenderShapeSvgNode el={el} />
                      {isEditingShape && (
                        <input
                          autoFocus
                          value={el.label ?? ''}
                          onPointerDown={(e) => e.stopPropagation()}
                          onChange={(e) => onUpdateElement(el.id, { label: e.target.value })}
                          onBlur={() => setEditingShapeId(null)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === 'Escape') setEditingShapeId(null);
                          }}
                          className="absolute inset-x-2 top-1/2 -translate-y-1/2 bg-slate-950/75 text-white text-center text-sm font-semibold rounded px-2 py-1 outline-none"
                        />
                      )}
                    </div>
                  )}

                  {el.type === 'image' && <ResilientImage el={el} />}

                  {el.type === 'chart' && (
                    <div className="w-full h-full relative">
                      <ChartRenderer element={el} />
                      {isSelected && (
                        <button
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={() => onOpenChartEditor(el.id)}
                          className="absolute top-2 right-2 px-2 py-1 text-[11px] font-medium rounded bg-slate-900/85 text-white hover:bg-slate-900 shadow-sm"
                        >
                          Edit Data
                        </button>
                      )}
                    </div>
                  )}

                  {el.type === 'equation' && (
                    <div
                      className="w-full h-full flex items-center justify-center px-4 rounded-lg select-none"
                      style={{
                        backgroundColor: el.backgroundColor,
                        color: el.color,
                        fontSize: el.fontSize,
                        fontFamily: 'Georgia, Cambria, serif',
                        fontStyle: 'italic',
                      }}
                    >
                      {formatLatexToUnicode(el.latex)}
                    </div>
                  )}

                  {el.type === 'table' && (
                    <div className="w-full h-full overflow-hidden rounded border" style={{ borderColor: el.borderColor }}>
                      <table className="w-full h-full border-collapse table-fixed" style={{ fontSize: el.fontSize }}>
                        <tbody>
                          {el.rows.map((row, rIdx) => {
                            const isHeader = el.headerRow && rIdx === 0;
                            const isOddBand = el.bandedRows && !isHeader && rIdx % 2 === 1;
                            const cellBg = isHeader
                              ? el.headerBg
                              : isOddBand
                                ? el.bandedBg || '#F1F5F9'
                                : el.cellBg;
                            return (
                              <tr key={rIdx}>
                                {row.map((cell, cIdx) => {
                                  const isCellEdit =
                                    editingTableCell?.elId === el.id &&
                                    editingTableCell.r === rIdx &&
                                    editingTableCell.c === cIdx;
                                  return (
                                    <td
                                      key={cIdx}
                                      onDoubleClick={(e) => {
                                        e.stopPropagation();
                                        if (!el.locked) {
                                          setEditingTableCell({ elId: el.id, r: rIdx, c: cIdx });
                                        }
                                      }}
                                      className="px-2 py-1 border truncate tabular-nums"
                                      style={{
                                        backgroundColor: cellBg,
                                        color: isHeader ? el.headerColor : el.cellColor,
                                        borderColor: el.borderColor,
                                        fontWeight: isHeader ? 600 : 400,
                                      }}
                                    >
                                      {isCellEdit ? (
                                        <input
                                          autoFocus
                                          value={cell}
                                          onPointerDown={(e) => e.stopPropagation()}
                                          onChange={(e) => {
                                            const nextRows = el.rows.map((r, ri) =>
                                              ri === rIdx
                                                ? r.map((cv, ci) => (ci === cIdx ? e.target.value : cv))
                                                : r
                                            );
                                            onUpdateElement(el.id, { rows: nextRows });
                                          }}
                                          onBlur={() => setEditingTableCell(null)}
                                          className="w-full bg-transparent outline-none"
                                        />
                                      ) : (
                                        cell
                                      )}
                                    </td>
                                  );
                                })}
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {el.type === 'media' && (
                    <div className="w-full h-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-900 text-slate-100 flex flex-col justify-between p-3">
                      <div className="flex items-center gap-2 text-xs font-medium">
                        {el.mediaKind === 'audio' ? (
                          <Music className="w-4 h-4 text-sky-400" />
                        ) : (
                          <Film className="w-4 h-4 text-sky-400" />
                        )}
                        <span className="truncate">{el.title}</span>
                      </div>
                      {el.mediaKind === 'audio' ? (
                        <audio controls src={el.src} className="w-full h-8" onPointerDown={(e) => e.stopPropagation()} />
                      ) : /^https:\/\/(www\.youtube\.com\/embed\/|player\.vimeo\.com\/video\/)/.test(el.src) ? (
                        <iframe
                          src={el.src}
                          title={el.title}
                          className="w-full flex-1 min-h-0 rounded bg-black border-0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      ) : (
                        <video
                          controls
                          src={el.src}
                          className="w-full flex-1 min-h-0 rounded object-contain bg-black"
                          onPointerDown={(e) => e.stopPropagation()}
                        />
                      )}
                    </div>
                  )}

                  {(el.linkUrl || el.linkSlideId || el.linkAction) && (
                    <span
                      className="absolute -top-2.5 -right-2.5 z-40 inline-flex items-center gap-0.5 px-1.5 h-5 rounded-full bg-[#9dd2ff] text-black text-[10px] font-semibold shadow pointer-events-none"
                      title={
                        el.linkAction
                          ? `Action: ${el.linkAction}`
                          : el.linkSlideId
                            ? 'Links to slide'
                            : el.linkUrl
                      }
                    >
                      <Link2 className="w-2.5 h-2.5" />
                      {el.linkAction ? el.linkAction : el.linkSlideId ? 'Jump' : 'Link'}
                    </span>
                  )}

                  {isSelected && el.locked && (
                    <span className="absolute -top-5 left-0 inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-500 text-white text-[10px] font-medium">
                      <Lock className="w-2.5 h-2.5" /> Locked
                    </span>
                  )}

                  {isSelected && !el.locked && !isEditingText && !isEditingShape && selectedIds.length === 1 && (
                    <>
                      {HANDLES.map((h) => (
                        <div
                          key={h.dir}
                          onPointerDown={(e) => startResize(e, el, h.dir)}
                          style={{ ...h.style, cursor: h.cursor }}
                          className="absolute w-2.5 h-2.5 rounded-xs bg-white border-2 border-blue-600 dark:border-sky-400 shadow-xs z-50"
                        />
                      ))}
                    </>
                  )}
                </div>
              );
            })}

            {showHf && (
              <div
                className="absolute inset-x-9 bottom-3 flex items-center justify-between text-[11px] pointer-events-none select-none opacity-80"
                style={{ color: presentation.theme.secondaryText }}
              >
                <span>{hf.showDate ? hf.dateText : ''}</span>
                <span>{hf.showFooter ? hf.footerText : ''}</span>
                <span className="font-mono tabular-nums">{hf.showSlideNumber ? slideIndex + 1 : ''}</span>
              </div>
            )}

            {/* Persistent Draw Ink Strokes & Interactive Draw Overlay */}
            <svg
              viewBox={`0 0 ${width} ${height}`}
              onPointerDown={handleDrawPointerDown}
              onPointerMove={handleDrawPointerMove}
              onPointerUp={handleDrawPointerUp}
              onPointerCancel={handleDrawPointerUp}
              style={{
                pointerEvents: drawInputActive && drawToolMode !== 'select' ? 'auto' : 'none',
                touchAction: 'none',
              }}
              className={`absolute inset-0 w-full h-full ${
                drawInputActive && drawToolMode !== 'select'
                  ? drawToolMode === 'eraser'
                    ? 'z-[60] cursor-cell'
                    : 'z-[60] cursor-crosshair'
                  : 'z-40'
              }`}
            >
              <defs>
                <linearGradient id="alphaCanvasRainbowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6366F1" />
                  <stop offset="35%" stopColor="#EC4899" />
                  <stop offset="70%" stopColor="#06B6D4" />
                  <stop offset="100%" stopColor="#10B981" />
                </linearGradient>
              </defs>
              {(replayVisibleCount === null
                ? slide.inkStrokes ?? []
                : (slide.inkStrokes ?? []).slice(0, replayVisibleCount)
              ).map((st) => {
                if (st.points.length === 0) return null;
                const isSelectedInk = selectedInkIds.includes(st.id);
                const paint = st.rainbow ? 'url(#alphaCanvasRainbowGrad)' : st.color;
                if (st.points.length === 1) {
                  const p = st.points[0];
                  return (
                    <g key={st.id}>
                      {isSelectedInk && (
                        <circle
                          cx={p.x}
                          cy={p.y}
                          r={(st.width + 8) / 2}
                          fill="#0B57D0"
                          fillOpacity={0.35}
                        />
                      )}
                      <circle cx={p.x} cy={p.y} r={Math.max(1.5, st.width / 2)} fill={paint} fillOpacity={st.opacity} />
                    </g>
                  );
                }
                const ptsStr = st.points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
                return (
                  <g key={st.id}>
                    {isSelectedInk && (
                      <polyline
                        fill="none"
                        stroke="#0B57D0"
                        strokeWidth={st.width + 8}
                        strokeOpacity={0.35}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points={ptsStr}
                      />
                    )}
                    <polyline
                      fill="none"
                      stroke={paint}
                      strokeWidth={st.width}
                      strokeOpacity={st.opacity}
                      strokeDasharray={st.tool === 'pencil' ? '1.5 1.2' : undefined}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={ptsStr}
                    />
                  </g>
                );
              })}

              {liveInkStroke && liveInkStroke.points.length > 0 && (
                liveInkStroke.points.length === 1 ? (
                  <circle
                    cx={liveInkStroke.points[0].x}
                    cy={liveInkStroke.points[0].y}
                    r={Math.max(1.5, liveInkStroke.width / 2)}
                    fill={liveInkStroke.rainbow ? 'url(#alphaCanvasRainbowGrad)' : liveInkStroke.color}
                    fillOpacity={liveInkStroke.opacity}
                  />
                ) : (
                  <polyline
                    fill="none"
                    stroke={liveInkStroke.rainbow ? 'url(#alphaCanvasRainbowGrad)' : liveInkStroke.color}
                    strokeWidth={liveInkStroke.width}
                    strokeOpacity={liveInkStroke.opacity}
                    strokeDasharray={liveInkStroke.tool === 'pencil' ? '1.5 1.2' : undefined}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={liveInkStroke.points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
                  />
                )
              )}

              {liveLassoPts && liveLassoPts.length > 1 && (
                <polygon
                  fill="#9dd2ff"
                  fillOpacity={0.18}
                  stroke="#0B57D0"
                  strokeWidth={2}
                  strokeDasharray="6 4"
                  points={liveLassoPts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
                />
              )}
            </svg>

            {/* Stencil Straightedge Ruler Overlay */}
            {drawRulerOpen && (
              <div
                style={{
                  transform: `translate(-50%, -50%) rotate(${drawRulerAngle}deg)`,
                }}
                className="pointer-events-none absolute left-1/2 top-1/2 w-[520px] h-11 rounded-md bg-slate-100/85 dark:bg-slate-800/85 border border-slate-400/80 shadow-md z-[70] flex items-center justify-between px-3 backdrop-blur-xs select-none"
              >
                <div className="pointer-events-auto flex items-center gap-1.5 text-[10px] font-mono text-slate-700 dark:text-slate-200">
                  <button
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => onChangeDrawRulerAngle?.((drawRulerAngle - 15 + 360) % 360)}
                    className="px-1.5 py-0.5 rounded bg-white/80 dark:bg-slate-700 hover:bg-[#9dd2ff] text-black dark:text-white"
                  >
                    -15°
                  </button>
                  <span className="font-semibold">{drawRulerAngle}°</span>
                  <button
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => onChangeDrawRulerAngle?.((drawRulerAngle + 15) % 360)}
                    className="px-1.5 py-0.5 rounded bg-white/80 dark:bg-slate-700 hover:bg-[#9dd2ff] text-black dark:text-white"
                  >
                    +15°
                  </button>
                </div>
                <div className="flex-1 mx-3 h-3 border-t border-slate-500/60 flex justify-between">
                  {Array.from({ length: 13 }).map((_, idx) => (
                    <span
                      key={idx}
                      className={`w-px bg-slate-600/70 ${idx % 4 === 0 ? 'h-3' : 'h-1.5'}`}
                    />
                  ))}
                </div>
                <button
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => onChangeDrawRulerAngle?.(0)}
                  className="pointer-events-auto px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/80 dark:bg-slate-700 hover:bg-[#9dd2ff] text-black dark:text-white"
                >
                  0°
                </button>
              </div>
            )}
          </div>

          {/* Canva Floating Quick Action Bar */}
          {(() => {
            if (selectedIds.length !== 1 || editingTextId || editingShapeId || editingTableCell) return null;
            const single = slide.elements.find((item) => item.id === selectedIds[0]);
            if (!single) return null;
            const barTop =
              single.y * scale > 44
                ? single.y * scale - 42
                : Math.min(height * scale - 38, (single.y + single.height) * scale + 10);
            const barLeft = Math.max(4, Math.min(width * scale - 240, single.x * scale));
            return (
              <div
                onPointerDown={(e) => e.stopPropagation()}
                style={{ top: barTop, left: barLeft }}
                className="absolute z-50 flex items-center gap-0.5 px-2.5 py-1.5 rounded-full bg-white dark:bg-slate-900 elevation-pill text-[#1f1f1f] dark:text-slate-200 text-[11px]"
              >
                {onDuplicateSelected && (
                  <button
                    onClick={onDuplicateSelected}
                    className="p-1.5 rounded-full hover:bg-[#f2f0f0] dark:hover:bg-slate-800 transition-colors"
                    title="Duplicate (Ctrl+D)"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                )}
                {onLayerAction && (
                  <>
                    <button
                      onClick={() => onLayerAction('forward')}
                      className="p-1.5 rounded-full hover:bg-[#f2f0f0] dark:hover:bg-slate-800 transition-colors"
                      title="Bring Forward"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onLayerAction('backward')}
                      className="p-1.5 rounded-full hover:bg-[#f2f0f0] dark:hover:bg-slate-800 transition-colors"
                      title="Send Backward"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}
                <div className="relative">
                  <button
                    onClick={() => setShowOpacityPopover((v) => !v)}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-full hover:bg-[#f2f0f0] dark:hover:bg-slate-800 font-mono tabular-nums transition-colors"
                    title="Transparency"
                  >
                    <SlidersHorizontal className="w-3 h-3" />
                    {Math.round((single.opacity ?? 1) * 100)}%
                  </button>
                  {showOpacityPopover && (
                    <div className="absolute top-full left-0 mt-2 p-3 w-48 rounded-[24px] bg-white dark:bg-slate-900 elevation-pill z-50">
                      <div className="flex justify-between text-[11px] text-[#737373] mb-1.5">
                        <span>Transparency</span>
                        <span className="font-mono tabular-nums">{Math.round((single.opacity ?? 1) * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min={10}
                        max={100}
                        step={5}
                        value={Math.round((single.opacity ?? 1) * 100)}
                        onChange={(e) =>
                          onUpdateElement(single.id, { opacity: Number(e.target.value) / 100 }, false)
                        }
                        className="w-full accent-[#0b57d0]"
                      />
                    </div>
                  )}
                </div>
                <button
                  onClick={() => onUpdateElement(single.id, { locked: !single.locked }, true)}
                  className={`p-1.5 rounded-full hover:bg-[#f2f0f0] dark:hover:bg-slate-800 transition-colors ${
                    single.locked ? 'text-amber-600 dark:text-amber-400' : ''
                  }`}
                  title={single.locked ? 'Unlock' : 'Lock'}
                >
                  {single.locked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                </button>
                {single.type === 'image' && onSetImageAsBackground && (
                  <button
                    onClick={() => onSetImageAsBackground(single.id)}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-full hover:bg-[#f2f0f0] dark:hover:bg-slate-800 text-[#0b57d0] dark:text-sky-400 font-medium whitespace-nowrap transition-colors"
                    title="Set as Slide Background"
                  >
                    <ImageIcon className="w-3 h-3" /> Set BG
                  </button>
                )}
                {onOpenProperties && (
                  <button
                    onClick={onOpenProperties}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#9dd2ff] hover:bg-[#8bc8fc] text-black dark:bg-sky-400 dark:text-slate-950 font-medium whitespace-nowrap transition-colors"
                    title="Open Properties Inspector"
                  >
                    <PanelRight className="w-3 h-3" /> Props
                  </button>
                )}
                {onDeleteSelected && !single.locked && (
                  <button
                    onClick={onDeleteSelected}
                    className="p-1.5 rounded-full hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-600 transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          })()}

          {selectedIds.length >= 2 && onBatchUpdateElements && (() => {
            const selectedEls = slide.elements.filter((el) => selectedIds.includes(el.id));
            if (selectedEls.length < 2) return null;
            const runArrange = (action: MultiAlignAction) => {
              const patches = computeMultiArrangePatches(selectedEls, action, width, height);
              if (patches.length > 0) onBatchUpdateElements(patches);
            };
            const canDistribute = selectedEls.filter((e) => !e.locked).length >= 3;
            return (
              <div
                onPointerDown={(e) => e.stopPropagation()}
                className="absolute -top-12 left-1/2 -translate-x-1/2 z-[76] flex items-center gap-0.5 px-2 h-9 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-lg text-slate-700 dark:text-slate-200 whitespace-nowrap"
              >
                <span className="text-[11px] font-medium text-[#0b57d0] dark:text-sky-400 px-1.5 tabular-nums">
                  {selectedEls.length} selected
                </span>
                <span className="w-px h-4 bg-slate-200 dark:bg-slate-700 mx-0.5" />
                <button
                  onClick={() => runArrange('left')}
                  className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
                  title="Align Left"
                >
                  <AlignStartVertical className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => runArrange('center_h')}
                  className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
                  title="Align Center Horizontally"
                >
                  <AlignCenterVertical className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => runArrange('right')}
                  className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
                  title="Align Right"
                >
                  <AlignEndVertical className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => runArrange('top')}
                  className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
                  title="Align Top"
                >
                  <AlignStartHorizontal className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => runArrange('center_v')}
                  className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
                  title="Align Middle Vertically"
                >
                  <AlignCenterHorizontal className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => runArrange('bottom')}
                  className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
                  title="Align Bottom"
                >
                  <AlignEndHorizontal className="w-3.5 h-3.5" />
                </button>
                {canDistribute && (
                  <>
                    <span className="w-px h-4 bg-slate-200 dark:bg-slate-700 mx-0.5" />
                    <button
                      onClick={() => runArrange('distribute_h')}
                      className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
                      title="Distribute Horizontally"
                    >
                      <AlignHorizontalDistributeCenter className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => runArrange('distribute_v')}
                      className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
                      title="Distribute Vertically"
                    >
                      <AlignVerticalDistributeCenter className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}
                <span className="w-px h-4 bg-slate-200 dark:bg-slate-700 mx-0.5" />
                <button
                  onClick={() => runArrange('tidy_row')}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-[11px] font-medium"
                  title="Tidy into Balanced Row"
                >
                  <Rows3 className="w-3.5 h-3.5" /> Row
                </button>
                <button
                  onClick={() => runArrange('tidy_grid')}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#e8f0fe] hover:bg-[#d2e3fc] text-[#0b57d0] dark:bg-sky-900/50 dark:text-sky-300 text-[11px] font-medium"
                  title="Auto-Tidy into Grid"
                >
                  <LayoutGrid className="w-3.5 h-3.5" /> Tidy Grid
                </button>
                {onDuplicateSelected && (
                  <button
                    onClick={onDuplicateSelected}
                    className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
                    title="Duplicate Selected"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                )}
                {onDeleteSelected && (
                  <button
                    onClick={onDeleteSelected}
                    className="p-1.5 rounded-full hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-600"
                    title="Delete Selected"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
};
