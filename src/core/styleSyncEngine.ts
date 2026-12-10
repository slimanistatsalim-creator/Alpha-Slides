import { Presentation } from './types';

export interface ColorUsageEntry {
  hex: string;
  count: number;
  sources: ('background' | 'text' | 'shape' | 'table' | 'chart')[];
}

export interface FontUsageEntry {
  family: string;
  count: number;
}

export interface DeckStyleInventory {
  colors: ColorUsageEntry[];
  fonts: FontUsageEntry[];
}

function normalizeHex(color?: string): string | null {
  if (!color || color === 'transparent') return null;
  const trimmed = color.trim().toUpperCase();
  if (/^#[0-9A-F]{6}$/.test(trimmed)) return trimmed;
  if (/^#[0-9A-F]{3}$/.test(trimmed)) {
    return (
      '#' +
      trimmed[1] +
      trimmed[1] +
      trimmed[2] +
      trimmed[2] +
      trimmed[3] +
      trimmed[3]
    );
  }
  return null;
}

export function extractDeckStyleInventory(
  presentation: Presentation
): DeckStyleInventory {
  const colorMap = new Map<
    string,
    { count: number; sources: Set<ColorUsageEntry['sources'][number]> }
  >();
  const fontMap = new Map<string, number>();

  const trackColor = (
    raw: string | undefined,
    src: ColorUsageEntry['sources'][number]
  ) => {
    const hex = normalizeHex(raw);
    if (!hex) return;
    const entry = colorMap.get(hex) ?? { count: 0, sources: new Set() };
    entry.count += 1;
    entry.sources.add(src);
    colorMap.set(hex, entry);
  };

  for (const slide of presentation.slides) {
    trackColor(slide.backgroundColor, 'background');
    for (const el of slide.elements) {
      if (el.type === 'text') {
        trackColor(el.color, 'text');
        trackColor(el.backgroundColor, 'text');
        const fam = el.fontFamily.trim();
        if (fam) fontMap.set(fam, (fontMap.get(fam) ?? 0) + 1);
      } else if (el.type === 'shape') {
        trackColor(el.fill, 'shape');
        trackColor(el.stroke, 'shape');
        trackColor(el.labelColor, 'shape');
      } else if (el.type === 'table') {
        trackColor(el.headerBg, 'table');
        trackColor(el.headerColor, 'table');
        trackColor(el.cellBg, 'table');
        trackColor(el.cellColor, 'table');
        trackColor(el.borderColor, 'table');
      } else if (el.type === 'chart') {
        for (const s of el.series) {
          trackColor(s.color, 'chart');
        }
      } else if (el.type === 'equation') {
        trackColor(el.color, 'text');
      }
    }
  }

  const colors: ColorUsageEntry[] = Array.from(colorMap.entries())
    .map(([hex, data]) => ({
      hex,
      count: data.count,
      sources: Array.from(data.sources),
    }))
    .sort((a, b) => b.count - a.count);

  const fonts: FontUsageEntry[] = Array.from(fontMap.entries())
    .map(([family, count]) => ({ family, count }))
    .sort((a, b) => b.count - a.count);

  return { colors, fonts };
}

export function replaceColorAcrossDeck(
  presentation: Presentation,
  fromColor: string,
  toColor: string
): Presentation {
  const fromNorm = normalizeHex(fromColor);
  const toNorm = normalizeHex(toColor) ?? toColor.trim();
  if (!fromNorm || !toNorm || fromNorm === toNorm) return presentation;

  const swap = (val?: string): string | undefined => {
    const n = normalizeHex(val);
    return n === fromNorm ? toNorm : val;
  };

  return {
    ...presentation,
    theme: {
      ...presentation.theme,
      background: swap(presentation.theme.background) ?? presentation.theme.background,
      surface: swap(presentation.theme.surface) ?? presentation.theme.surface,
      primaryText: swap(presentation.theme.primaryText) ?? presentation.theme.primaryText,
      secondaryText: swap(presentation.theme.secondaryText) ?? presentation.theme.secondaryText,
      accent: swap(presentation.theme.accent) ?? presentation.theme.accent,
      chartPalette: presentation.theme.chartPalette.map((c) => swap(c) ?? c),
    },
    slides: presentation.slides.map((slide) => ({
      ...slide,
      backgroundColor: swap(slide.backgroundColor) ?? slide.backgroundColor,
      elements: slide.elements.map((el) => {
        if (el.type === 'text') {
          return {
            ...el,
            color: swap(el.color) ?? el.color,
            backgroundColor: swap(el.backgroundColor) ?? el.backgroundColor,
          };
        }
        if (el.type === 'shape') {
          return {
            ...el,
            fill: swap(el.fill) ?? el.fill,
            stroke: swap(el.stroke) ?? el.stroke,
            labelColor: swap(el.labelColor),
          };
        }
        if (el.type === 'table') {
          return {
            ...el,
            headerBg: swap(el.headerBg) ?? el.headerBg,
            headerColor: swap(el.headerColor) ?? el.headerColor,
            cellBg: swap(el.cellBg) ?? el.cellBg,
            cellColor: swap(el.cellColor) ?? el.cellColor,
            borderColor: swap(el.borderColor) ?? el.borderColor,
          };
        }
        if (el.type === 'chart') {
          return {
            ...el,
            series: el.series.map((s) => ({
              ...s,
              color: swap(s.color) ?? s.color,
            })),
          };
        }
        if (el.type === 'equation') {
          return {
            ...el,
            color: swap(el.color) ?? el.color,
          };
        }
        return el;
      }),
    })),
  };
}

export function unifyFontsAcrossDeck(
  presentation: Presentation,
  headingFont: string,
  bodyFont: string
): Presentation {
  return {
    ...presentation,
    theme: {
      ...presentation.theme,
      headingFont,
      bodyFont,
    },
    slides: presentation.slides.map((slide) => ({
      ...slide,
      elements: slide.elements.map((el) => {
        if (el.type !== 'text') return el;
        const isHeading = el.fontSize >= 22 || el.fontWeight === '700';
        return {
          ...el,
          fontFamily: isHeading ? headingFont : bodyFont,
        };
      }),
    })),
  };
}

export function buildDeckMarkdownScript(presentation: Presentation): string {
  const lines: string[] = [`# ${presentation.title}`, ''];
  presentation.slides.forEach((slide, idx) => {
    lines.push(`## Slide ${idx + 1}: ${slide.title || 'Untitled'}${slide.hidden ? ' (Hidden)' : ''}`);
    const texts = slide.elements
      .filter((e) => e.type === 'text' && e.text.trim())
      .map((e) => (e.type === 'text' ? e.text.trim() : ''));
    if (texts.length > 0) {
      lines.push(...texts.map((t) => `- ${t.replace(/\n+/g, ' ')}`));
    }
    if (slide.notes?.trim()) {
      lines.push('', `> **Speaker Notes:** ${slide.notes.trim()}`);
    }
    lines.push('');
  });
  return lines.join('\n');
}
