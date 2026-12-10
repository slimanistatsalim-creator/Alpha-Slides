import React, { useRef } from 'react';

interface ResizeHandleProps {
  direction: 'vertical' | 'horizontal';
  edge: 'left' | 'right' | 'top';
  size: number;
  min: number;
  max: number;
  onResize: (nextSize: number) => void;
}

export const ResizeHandle: React.FC<ResizeHandleProps> = ({
  direction,
  edge,
  size,
  min,
  max,
  onResize,
}) => {
  const dragRef = useRef<{ startPos: number; startSize: number } | null>(null);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const target = e.currentTarget;
    target.setPointerCapture(e.pointerId);
    dragRef.current = {
      startPos: direction === 'vertical' ? e.clientX : e.clientY,
      startSize: size,
    };

    const onMove = (ev: PointerEvent) => {
      if (!dragRef.current) return;
      const currentPos = direction === 'vertical' ? ev.clientX : ev.clientY;
      const delta = currentPos - dragRef.current.startPos;
      // If panel is on the left (right edge splitter), dragging right increases width.
      // If panel is on the right (left edge splitter) or bottom (top edge splitter), dragging left/up increases size.
      const signedDelta = edge === 'right' ? delta : -delta;
      const next = Math.min(max, Math.max(min, Math.round(dragRef.current.startSize + signedDelta)));
      onResize(next);
    };

    const onUp = () => {
      dragRef.current = null;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  if (direction === 'vertical') {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        title="Drag to resize panel"
        onPointerDown={onPointerDown}
        className="w-1.5 shrink-0 cursor-col-resize bg-transparent hover:bg-[#9dd2ff]/50 active:bg-[#9dd2ff] transition-colors flex items-center justify-center group z-20"
      >
        <div className="w-0.5 h-8 bg-black/[0.06] dark:bg-slate-700 group-hover:bg-[#0b57d0] rounded-full transition-colors" />
      </div>
    );
  }

  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      title="Drag to resize height"
      onPointerDown={onPointerDown}
      className="h-1.5 w-full shrink-0 cursor-row-resize bg-transparent hover:bg-[#9dd2ff]/50 active:bg-[#9dd2ff] transition-colors flex items-center justify-center group z-20"
    >
      <div className="h-0.5 w-10 bg-black/[0.06] dark:bg-slate-700 group-hover:bg-[#0b57d0] rounded-full transition-colors" />
    </div>
  );
};
