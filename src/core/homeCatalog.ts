import { ShapeElement, TextElement, ThemeSpec } from './types';

export const FONT_SIZE_PRESETS = [10, 12, 14, 16, 18, 20, 24, 28, 32, 36, 44, 54, 64, 72];

export const LINE_SPACING_OPTIONS: { label: string; value: number }[] = [
  { label: '1.0 Compact', value: 1.0 },
  { label: '1.15 Standard', value: 1.15 },
  { label: '1.35 Editorial', value: 1.35 },
  { label: '1.5 Relaxed', value: 1.5 },
  { label: '1.8 Wide', value: 1.8 },
  { label: '2.0 Double', value: 2.0 },
];

export const LETTER_SPACING_OPTIONS: { label: string; value: number }[] = [
  { label: 'Very Tight (-1px)', value: -1 },
  { label: 'Tight (-0.5px)', value: -0.5 },
  { label: 'Normal (0px)', value: 0 },
  { label: 'Loose (+1.5px)', value: 1.5 },
  { label: 'Very Loose (+3px)', value: 3 },
];

export const FONT_COLOR_SWATCHES = [
  '#0F172A',
  '#1F1F1F',
  '#475569',
  '#FFFFFF',
  '#0B57D0',
  '#2563EB',
  '#0D9488',
  '#16A34A',
  '#D97706',
  '#DC2626',
  '#7C3AED',
  '#DB2777',
];

export const HIGHLIGHT_COLOR_SWATCHES = [
  'transparent',
  '#FEF08A',
  '#BFDBFE',
  '#BBF7D0',
  '#FDE68A',
  '#FECACA',
  '#E9D5FF',
  '#F1F5F9',
  '#0F172A',
];

export interface QuickShapeStylePreset {
  id: string;
  label: string;
  buildPatch: (theme: ThemeSpec) => Partial<ShapeElement>;
}

export const QUICK_SHAPE_STYLES: QuickShapeStylePreset[] = [
  {
    id: 'qs-theme-accent',
    label: 'Theme Accent',
    buildPatch: (theme) => ({
      fill: theme.accent,
      stroke: 'transparent',
      strokeWidth: 0,
      labelColor: '#FFFFFF',
      shadow: true,
    }),
  },
  {
    id: 'qs-sky-pill',
    label: 'Sky Soft Fill',
    buildPatch: () => ({
      fill: '#9DD2FF',
      stroke: '#0B57D0',
      strokeWidth: 1.5,
      labelColor: '#000000',
      shadow: false,
    }),
  },
  {
    id: 'qs-outline',
    label: 'Crisp Outline',
    buildPatch: (theme) => ({
      fill: 'transparent',
      stroke: theme.accent,
      strokeWidth: 2.5,
      labelColor: theme.primaryText,
      shadow: false,
    }),
  },
  {
    id: 'qs-surface',
    label: 'Surface Card',
    buildPatch: (theme) => ({
      fill: theme.surface,
      stroke: theme.secondaryText,
      strokeWidth: 1,
      labelColor: theme.primaryText,
      shadow: true,
    }),
  },
  {
    id: 'qs-dark',
    label: 'Midnight Slate',
    buildPatch: () => ({
      fill: '#0F172A',
      stroke: '#334155',
      strokeWidth: 1.5,
      labelColor: '#FFFFFF',
      shadow: true,
    }),
  },
  {
    id: 'qs-emerald',
    label: 'Emerald KPI',
    buildPatch: () => ({
      fill: '#10B981',
      stroke: '#059669',
      strokeWidth: 1.5,
      labelColor: '#FFFFFF',
      shadow: true,
    }),
  },
  {
    id: 'qs-amber',
    label: 'Warm Amber',
    buildPatch: () => ({
      fill: '#F59E0B',
      stroke: '#D97706',
      strokeWidth: 1.5,
      labelColor: '#0F172A',
      shadow: false,
    }),
  },
  {
    id: 'qs-rose',
    label: 'Coral Highlight',
    buildPatch: () => ({
      fill: '#F43F5E',
      stroke: '#E11D48',
      strokeWidth: 1.5,
      labelColor: '#FFFFFF',
      shadow: true,
    }),
  },
];

export type TextCaseMode = 'sentence' | 'lower' | 'upper' | 'title';

export function applyTextCase(text: string, mode: TextCaseMode): string {
  if (mode === 'lower') return text.toLowerCase();
  if (mode === 'upper') return text.toUpperCase();
  if (mode === 'title') {
    return text.replace(/\b\w+/g, (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase());
  }
  // sentence case
  return text.toLowerCase().replace(/(^\s*|[.!?]\s+)(\S)/g, (_, prefix: string, ch: string) => `${prefix}${ch.toUpperCase()}`);
}

export function stepFontSize(currentSize: number, dir: 'up' | 'down'): number {
  const sorted = [...FONT_SIZE_PRESETS].sort((a, b) => a - b);
  if (dir === 'up') {
    const next = sorted.find((s) => s > currentSize);
    return next ?? Math.min(96, currentSize + 4);
  }
  const reversed = [...sorted].reverse();
  const prev = reversed.find((s) => s < currentSize);
  return prev ?? Math.max(8, currentSize - 2);
}

export function clearTextFormattingPatch(theme: ThemeSpec): Partial<TextElement> {
  return {
    fontWeight: '400',
    italic: false,
    underline: false,
    strikethrough: false,
    shadow: false,
    textEffect: 'none',
    uppercase: false,
    letterSpacing: 0,
    backgroundColor: 'transparent',
    color: theme.primaryText,
  };
}
