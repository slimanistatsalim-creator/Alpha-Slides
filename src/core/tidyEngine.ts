import { SlideElement } from './types';

export type MultiAlignAction =
  | 'left'
  | 'center_h'
  | 'right'
  | 'top'
  | 'center_v'
  | 'bottom'
  | 'distribute_h'
  | 'distribute_v'
  | 'match_width'
  | 'match_height'
  | 'tidy_row'
  | 'tidy_grid';

export interface ElementPatchEntry {
  id: string;
  patch: Partial<Pick<SlideElement, 'x' | 'y' | 'width' | 'height'>>;
}

/**
 * Pure multi-object geometry calculator for alignment, even distribution,
 * dimension matching, and automatic row/grid tidying within slide boundaries.
 */
export function computeMultiArrangePatches(
  elements: SlideElement[],
  action: MultiAlignAction,
  canvasWidth: number,
  canvasHeight: number
): ElementPatchEntry[] {
  const unlocked = elements.filter((el) => !el.locked);
  if (unlocked.length < 2) return [];

  const minX = Math.min(...unlocked.map((e) => e.x));
  const maxX = Math.max(...unlocked.map((e) => e.x + e.width));
  const minY = Math.min(...unlocked.map((e) => e.y));
  const maxY = Math.max(...unlocked.map((e) => e.y + e.height));
  const midX = (minX + maxX) / 2;
  const midY = (minY + maxY) / 2;

  switch (action) {
    case 'left':
      return unlocked.map((e) => ({ id: e.id, patch: { x: Math.round(minX) } }));
    case 'right':
      return unlocked.map((e) => ({ id: e.id, patch: { x: Math.round(maxX - e.width) } }));
    case 'center_h':
      return unlocked.map((e) => ({ id: e.id, patch: { x: Math.round(midX - e.width / 2) } }));
    case 'top':
      return unlocked.map((e) => ({ id: e.id, patch: { y: Math.round(minY) } }));
    case 'bottom':
      return unlocked.map((e) => ({ id: e.id, patch: { y: Math.round(maxY - e.height) } }));
    case 'center_v':
      return unlocked.map((e) => ({ id: e.id, patch: { y: Math.round(midY - e.height / 2) } }));
    case 'match_width': {
      const targetW = Math.round(Math.max(...unlocked.map((e) => e.width)));
      return unlocked.map((e) => ({ id: e.id, patch: { width: targetW } }));
    }
    case 'match_height': {
      const targetH = Math.round(Math.max(...unlocked.map((e) => e.height)));
      return unlocked.map((e) => ({ id: e.id, patch: { height: targetH } }));
    }
    case 'distribute_h': {
      if (unlocked.length < 3) return [];
      const sorted = [...unlocked].sort((a, b) => a.x - b.x);
      const totalWidths = sorted.reduce((acc, e) => acc + e.width, 0);
      const span = maxX - minX;
      const gap = (span - totalWidths) / (sorted.length - 1);
      let cursor = minX;
      return sorted.map((e) => {
        const entry: ElementPatchEntry = { id: e.id, patch: { x: Math.round(cursor) } };
        cursor += e.width + gap;
        return entry;
      });
    }
    case 'distribute_v': {
      if (unlocked.length < 3) return [];
      const sorted = [...unlocked].sort((a, b) => a.y - b.y);
      const totalHeights = sorted.reduce((acc, e) => acc + e.height, 0);
      const span = maxY - minY;
      const gap = (span - totalHeights) / (sorted.length - 1);
      let cursor = minY;
      return sorted.map((e) => {
        const entry: ElementPatchEntry = { id: e.id, patch: { y: Math.round(cursor) } };
        cursor += e.height + gap;
        return entry;
      });
    }
    case 'tidy_row': {
      const safePad = 48;
      const gap = 16;
      const count = unlocked.length;
      const availW = Math.max(200, canvasWidth - safePad * 2 - gap * (count - 1));
      const cellW = Math.round(availW / count);
      const avgH = Math.round(
        Math.min(
          canvasHeight - safePad * 2,
          Math.max(72, unlocked.reduce((acc, e) => acc + e.height, 0) / count)
        )
      );
      const startY = Math.round(Math.max(safePad, Math.min(canvasHeight - avgH - safePad, midY - avgH / 2)));
      const sorted = [...unlocked].sort((a, b) => a.x - b.x);
      return sorted.map((e, i) => ({
        id: e.id,
        patch: {
          x: safePad + i * (cellW + gap),
          y: startY,
          width: cellW,
          height: avgH,
        },
      }));
    }
    case 'tidy_grid': {
      const safePadX = 56;
      const safePadY = 96;
      const gap = 18;
      const count = unlocked.length;
      const cols = count <= 2 ? count : count <= 4 ? 2 : count <= 6 ? 3 : Math.ceil(Math.sqrt(count));
      const rows = Math.ceil(count / cols);
      const availW = Math.max(240, canvasWidth - safePadX * 2 - gap * (cols - 1));
      const availH = Math.max(160, canvasHeight - safePadY - 56 - gap * (rows - 1));
      const cellW = Math.round(availW / cols);
      const cellH = Math.round(availH / rows);
      const sorted = [...unlocked].sort((a, b) => {
        const rowDiff = Math.round(a.y / 60) - Math.round(b.y / 60);
        return rowDiff !== 0 ? rowDiff : a.x - b.x;
      });
      return sorted.map((e, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        return {
          id: e.id,
          patch: {
            x: safePadX + c * (cellW + gap),
            y: safePadY + r * (cellH + gap),
            width: cellW,
            height: cellH,
          },
        };
      });
    }
  }
}
