import { nextId } from './templates';
import {
  Slide,
  SlideDimensions,
  SlideElement,
  TextElement,
  ThemeSpec,
} from './types';

export type SmartLayoutVariantId =
  | 'split_left'
  | 'split_right'
  | 'bento_cards'
  | 'top_ribbon'
  | 'focus_center'
  | 'rtl_arabic';

export interface SmartLayoutCandidate {
  id: SmartLayoutVariantId;
  name: string;
  subtitle: string;
  slide: Slide;
}

function classifyElements(slide: Slide) {
  const texts = slide.elements
    .filter((e): e is TextElement => e.type === 'text' && e.text.trim().length > 0)
    .sort((a, b) => b.fontSize - a.fontSize || a.y - b.y);

  const heading = texts[0] ?? null;
  const bodies = texts.slice(1);
  const visuals = slide.elements.filter(
    (e) => e.type === 'chart' || e.type === 'image' || e.type === 'table' || e.type === 'equation'
  );
  const media = slide.elements.filter((e) => e.type === 'media');
  return { heading, bodies, visuals: [...visuals, ...media] };
}

function cloneHeading(
  heading: TextElement | null,
  fallbackTitle: string,
  theme: ThemeSpec,
  patch: Partial<TextElement>,
  zIndex: number
): TextElement {
  if (heading) {
    return {
      ...JSON.parse(JSON.stringify(heading)),
      ...patch,
      zIndex,
    };
  }
  return {
    id: nextId('txt'),
    type: 'text',
    x: patch.x ?? 52,
    y: patch.y ?? 42,
    width: patch.width ?? 820,
    height: patch.height ?? 68,
    rotation: 0,
    opacity: 1,
    zIndex,
    text: fallbackTitle || 'Slide Headline',
    fontFamily: theme.headingFont,
    fontSize: patch.fontSize ?? 30,
    fontWeight: '700',
    italic: false,
    underline: false,
    color: patch.color ?? theme.primaryText,
    backgroundColor: 'transparent',
    align: patch.align ?? 'left',
    listStyle: 'none',
    lineHeight: 1.2,
    ...patch,
  };
}

function placeVisualsInBox(
  visuals: SlideElement[],
  bx: number,
  by: number,
  bw: number,
  bh: number,
  startZ: number
): SlideElement[] {
  if (visuals.length === 0) return [];
  if (visuals.length === 1) {
    return [
      {
        ...JSON.parse(JSON.stringify(visuals[0])),
        x: Math.round(bx),
        y: Math.round(by),
        width: Math.round(bw),
        height: Math.round(bh),
        zIndex: startZ,
      },
    ];
  }
  const gap = 14;
  const itemH = Math.max(90, Math.floor((bh - gap * (visuals.length - 1)) / visuals.length));
  return visuals.map((v, idx) => ({
    ...JSON.parse(JSON.stringify(v)),
    x: Math.round(bx),
    y: Math.round(by + idx * (itemH + gap)),
    width: Math.round(bw),
    height: Math.round(itemH),
    zIndex: startZ + idx,
  }));
}

export function buildSmartLayoutCandidates(
  slide: Slide,
  theme: ThemeSpec,
  dimensions: SlideDimensions
): SmartLayoutCandidate[] {
  const { width, height } = dimensions;
  const pad = 44;
  const { heading, bodies, visuals } = classifyElements(slide);
  const baseBg = slide.backgroundColor || theme.background;

  // 1. Editorial Split Left (Narrative Left, Visual Right)
  const splitLeftElements: SlideElement[] = (() => {
    const els: SlideElement[] = [];
    const hasVis = visuals.length > 0;
    const leftW = hasVis ? Math.round((width - pad * 2 - 24) * 0.48) : width - pad * 2;
    els.push(
      cloneHeading(
        heading,
        slide.title,
        theme,
        {
          x: pad,
          y: pad,
          width: leftW,
          height: 82,
          fontSize: Math.min(34, Math.max(24, heading?.fontSize ?? 30)),
          align: 'left',
          textDirection: 'auto',
          color: theme.primaryText,
          backgroundColor: 'transparent',
        },
        2
      )
    );
    const bodyStartY = pad + 96;
    const availH = height - bodyStartY - pad;
    const count = Math.max(1, bodies.length);
    const stepH = Math.max(64, Math.floor((availH - (count - 1) * 12) / count));
    bodies.forEach((b, i) => {
      els.push({
        ...JSON.parse(JSON.stringify(b)),
        x: pad,
        y: bodyStartY + i * (stepH + 12),
        width: leftW,
        height: stepH,
        align: 'left',
        zIndex: 3 + i,
      });
    });
    if (hasVis) {
      const rightX = pad + leftW + 24;
      const rightW = width - rightX - pad;
      els.push(...placeVisualsInBox(visuals, rightX, pad, rightW, height - pad * 2, 10));
    }
    return els;
  })();

  // 2. Spotlight Visual Left (Visual Left, Narrative Right)
  const splitRightElements: SlideElement[] = (() => {
    const els: SlideElement[] = [];
    const hasVis = visuals.length > 0;
    const visW = hasVis ? Math.round((width - pad * 2 - 24) * 0.5) : 0;
    if (hasVis) {
      els.push(...placeVisualsInBox(visuals, pad, pad, visW, height - pad * 2, 2));
    }
    const rightX = hasVis ? pad + visW + 24 : pad;
    const rightW = width - rightX - pad;
    els.push(
      cloneHeading(
        heading,
        slide.title,
        theme,
        {
          x: rightX,
          y: pad,
          width: rightW,
          height: 82,
          fontSize: Math.min(34, Math.max(24, heading?.fontSize ?? 30)),
          align: 'left',
          color: theme.primaryText,
          backgroundColor: 'transparent',
        },
        10
      )
    );
    const bodyStartY = pad + 96;
    const availH = height - bodyStartY - pad;
    const count = Math.max(1, bodies.length);
    const stepH = Math.max(64, Math.floor((availH - (count - 1) * 12) / count));
    bodies.forEach((b, i) => {
      els.push({
        ...JSON.parse(JSON.stringify(b)),
        x: rightX,
        y: bodyStartY + i * (stepH + 12),
        width: rightW,
        height: stepH,
        align: 'left',
        zIndex: 11 + i,
      });
    });
    return els;
  })();

  // 3. Bento Cards Grid
  const bentoElements: SlideElement[] = (() => {
    const els: SlideElement[] = [];
    els.push(
      cloneHeading(
        heading,
        slide.title,
        theme,
        {
          x: pad,
          y: 34,
          width: width - pad * 2,
          height: 62,
          fontSize: 28,
          align: 'left',
          color: theme.primaryText,
          backgroundColor: 'transparent',
        },
        2
      )
    );
    const items: SlideElement[] = [...bodies, ...visuals];
    const gridY = 112;
    const gridW = width - pad * 2;
    const gridH = height - gridY - pad;
    const cols = items.length <= 2 ? Math.max(1, items.length) : items.length === 4 ? 2 : 3;
    const rows = Math.max(1, Math.ceil(items.length / cols));
    const gap = 16;
    const cardW = Math.floor((gridW - gap * (cols - 1)) / cols);
    const cardH = Math.floor((gridH - gap * (rows - 1)) / rows);

    items.forEach((item, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const cx = pad + col * (cardW + gap);
      const cy = gridY + row * (cardH + gap);

      els.push({
        id: nextId('shp'),
        type: 'shape',
        shapeKind: 'rounded',
        x: cx,
        y: cy,
        width: cardW,
        height: cardH,
        rotation: 0,
        opacity: 1,
        zIndex: 3 + idx * 2,
        fill: theme.surface,
        stroke: theme.accent,
        strokeWidth: 1,
        cornerRadius: 16,
      });

      els.push({
        ...JSON.parse(JSON.stringify(item)),
        x: cx + 14,
        y: cy + 14,
        width: Math.max(80, cardW - 28),
        height: Math.max(50, cardH - 28),
        zIndex: 4 + idx * 2,
      });
    });
    return els;
  })();

  // 4. Executive Top Accent Banner
  const topRibbonElements: SlideElement[] = (() => {
    const els: SlideElement[] = [
      {
        id: nextId('shp'),
        type: 'shape',
        shapeKind: 'rect',
        x: 0,
        y: 0,
        width,
        height: 112,
        rotation: 0,
        opacity: 1,
        zIndex: 1,
        fill: theme.accent,
        stroke: 'transparent',
        strokeWidth: 0,
        cornerRadius: 0,
      },
      cloneHeading(
        heading,
        slide.title,
        theme,
        {
          x: pad,
          y: 26,
          width: width - pad * 2,
          height: 62,
          fontSize: 28,
          color: '#FFFFFF',
          backgroundColor: 'transparent',
          align: 'left',
        },
        2
      ),
    ];

    const items: SlideElement[] = [...bodies, ...visuals];
    const startY = 136;
    const availH = height - startY - pad;
    const cols = Math.min(3, Math.max(1, items.length));
    const gap = 18;
    const colW = Math.floor((width - pad * 2 - gap * (cols - 1)) / cols);
    const rows = Math.max(1, Math.ceil(items.length / cols));
    const rowH = Math.floor((availH - gap * (rows - 1)) / rows);

    items.forEach((item, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      els.push({
        ...JSON.parse(JSON.stringify(item)),
        x: pad + col * (colW + gap),
        y: startY + row * (rowH + gap),
        width: colW,
        height: rowH,
        zIndex: 3 + idx,
      });
    });
    return els;
  })();

  // 5. Focus Center Stage
  const focusCenterElements: SlideElement[] = (() => {
    const els: SlideElement[] = [];
    const innerW = Math.round(width * 0.78);
    const innerX = Math.round((width - innerW) / 2);
    els.push(
      cloneHeading(
        heading,
        slide.title,
        theme,
        {
          x: innerX,
          y: 48,
          width: innerW,
          height: 76,
          fontSize: 34,
          align: 'center',
          color: theme.primaryText,
          backgroundColor: 'transparent',
        },
        2
      )
    );
    const hasVis = visuals.length > 0;
    const itemsTop = 140;
    if (bodies.length > 0) {
      const bodyH = hasVis ? 110 : height - itemsTop - pad;
      const bStep = Math.max(48, Math.floor(bodyH / bodies.length));
      bodies.forEach((b, i) => {
        els.push({
          ...JSON.parse(JSON.stringify(b)),
          x: innerX,
          y: itemsTop + i * bStep,
          width: innerW,
          height: bStep - 6,
          align: 'center',
          zIndex: 3 + i,
        });
      });
    }
    if (hasVis) {
      const visTop = bodies.length > 0 ? 268 : itemsTop;
      els.push(...placeVisualsInBox(visuals, innerX, visTop, innerW, height - visTop - pad, 12));
    }
    return els;
  })();

  // 6. Arabic RTL Mirror
  const rtlElements: SlideElement[] = (() => {
    const els: SlideElement[] = [];
    const hasVis = visuals.length > 0;
    const textW = hasVis ? Math.round((width - pad * 2 - 24) * 0.48) : width - pad * 2;
    const textX = width - pad - textW;
    els.push(
      cloneHeading(
        heading,
        slide.title,
        theme,
        {
          x: textX,
          y: pad,
          width: textW,
          height: 82,
          fontSize: Math.min(34, Math.max(24, heading?.fontSize ?? 30)),
          align: 'right',
          textDirection: 'rtl',
          color: theme.primaryText,
          backgroundColor: 'transparent',
        },
        2
      )
    );
    const bodyStartY = pad + 96;
    const availH = height - bodyStartY - pad;
    const count = Math.max(1, bodies.length);
    const stepH = Math.max(64, Math.floor((availH - (count - 1) * 12) / count));
    bodies.forEach((b, i) => {
      els.push({
        ...JSON.parse(JSON.stringify(b)),
        x: textX,
        y: bodyStartY + i * (stepH + 12),
        width: textW,
        height: stepH,
        align: 'right',
        textDirection: 'rtl',
        zIndex: 3 + i,
      });
    });
    if (hasVis) {
      const visW = textX - pad - 24;
      els.push(...placeVisualsInBox(visuals, pad, pad, visW, height - pad * 2, 10));
    }
    return els;
  })();

  const wrap = (
    id: SmartLayoutVariantId,
    name: string,
    subtitle: string,
    elements: SlideElement[]
  ): SmartLayoutCandidate => ({
    id,
    name,
    subtitle,
    slide: {
      ...slide,
      backgroundColor: baseBg,
      elements,
    },
  });

  return [
    wrap('split_left', 'Editorial Split', 'Text left · Visuals framed right', splitLeftElements),
    wrap('split_right', 'Spotlight Visual', 'Visual stage left · Copy right', splitRightElements),
    wrap('bento_cards', 'Bento Card Grid', 'Structured cards on theme surfaces', bentoElements),
    wrap('top_ribbon', 'Executive Banner', 'Accent header strip + columns', topRibbonElements),
    wrap('focus_center', 'Center Stage', 'Symmetrical keynote hierarchy', focusCenterElements),
    wrap('rtl_arabic', 'Arabic RTL Mirror', 'Right-to-left typography & mirrored column', rtlElements),
  ];
}
