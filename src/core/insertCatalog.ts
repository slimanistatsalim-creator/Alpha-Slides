import { ShapeElement, Slide, SlideElement, TextElement, ThemeSpec } from './types';

export interface InsertIconItem {
  id: string;
  title: string;
  category: 'Business' | 'UI' | 'Data' | 'Status';
  src: string;
}

export interface WordArtStylePreset {
  id: string;
  label: string;
  previewText: string;
  color: string;
  backgroundColor: string;
  fontFamily: string;
  fontWeight: '400' | '500' | '600' | '700';
  textEffect: 'none' | 'lift' | 'shadow' | 'neon' | 'hollow';
  uppercase?: boolean;
  letterSpacing?: number;
  borderRadius?: number;
}

export interface ActionButtonPreset {
  id: 'next' | 'prev' | 'first' | 'last' | 'home';
  label: string;
  glyph: string;
  linkAction: 'next' | 'prev' | 'first' | 'last';
}

export interface SymbolGroup {
  category: string;
  symbols: string[];
}

function makeIconUri(paths: string, color = '#0B57D0'): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="${color}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const INSERT_ICONS: InsertIconItem[] = [
  {
    id: 'ico-check',
    title: 'Check Circle',
    category: 'Status',
    src: makeIconUri('<circle cx="32" cy="32" r="24"/><path d="M21 33 L29 41 L44 24"/>', '#16A34A'),
  },
  {
    id: 'ico-rocket',
    title: 'Launch Rocket',
    category: 'Business',
    src: makeIconUri('<path d="M32 10 C42 18 46 30 42 42 L22 42 C18 30 22 18 32 10 Z"/><circle cx="32" cy="26" r="4"/><path d="M22 36 L14 44 L22 44 M42 36 L50 44 L42 44 M27 42 L32 54 L37 42"/>', '#0B57D0'),
  },
  {
    id: 'ico-target',
    title: 'Target Goal',
    category: 'Business',
    src: makeIconUri('<circle cx="32" cy="32" r="24"/><circle cx="32" cy="32" r="15"/><circle cx="32" cy="32" r="5" fill="#DC2626"/>', '#DC2626'),
  },
  {
    id: 'ico-bulb',
    title: 'Insight Bulb',
    category: 'UI',
    src: makeIconUri('<path d="M22 38 C16 33 16 20 24 14 C32 9 43 13 46 23 C48 29 44 35 40 38 L40 44 L24 44 Z"/><line x1="25" y1="50" x2="39" y2="50"/><line x1="28" y1="55" x2="36" y2="55"/>', '#D97706'),
  },
  {
    id: 'ico-trend',
    title: 'Growth Chart',
    category: 'Data',
    src: makeIconUri('<polyline points="10,46 24,32 34,38 54,18"/><polyline points="42,18 54,18 54,30"/>', '#0D9488'),
  },
  {
    id: 'ico-shield',
    title: 'Security Shield',
    category: 'Status',
    src: makeIconUri('<path d="M32 10 L50 18 V32 C50 44 41 51 32 55 C23 51 14 44 14 32 V18 Z"/><path d="M24 33 L30 39 L41 27"/>', '#2563EB'),
  },
  {
    id: 'ico-globe',
    title: 'Global Network',
    category: 'Business',
    src: makeIconUri('<circle cx="32" cy="32" r="23"/><ellipse cx="32" cy="32" rx="10" ry="23"/><line x1="9" y1="32" x2="55" y2="32"/><line x1="13" y1="20" x2="51" y2="20"/><line x1="13" y1="44" x2="51" y2="44"/>', '#0284C7'),
  },
  {
    id: 'ico-trophy',
    title: 'Award Trophy',
    category: 'Status',
    src: makeIconUri('<path d="M20 14 H44 V26 C44 34 39 39 32 39 C25 39 20 34 20 26 Z"/><path d="M20 18 H12 C12 27 16 30 20 30 M44 18 H52 C52 27 48 30 44 30"/><line x1="32" y1="39" x2="32" y2="50"/><line x1="22" y1="50" x2="42" y2="50"/>', '#B45309'),
  },
  {
    id: 'ico-users',
    title: 'Team Users',
    category: 'Business',
    src: makeIconUri('<circle cx="26" cy="24" r="7"/><path d="M13 48 C13 39 19 35 26 35 C33 35 39 39 39 48"/><circle cx="43" cy="26" r="5"/><path d="M40 36 C46 37 51 41 51 48"/>', '#4F46E5'),
  },
  {
    id: 'ico-bolt',
    title: 'Fast Lightning',
    category: 'UI',
    src: makeIconUri('<polygon points="35,8 16,35 31,35 28,56 48,28 33,28" fill="#F59E0B" stroke="#D97706"/>', '#D97706'),
  },
  {
    id: 'ico-clock',
    title: 'Timeline Clock',
    category: 'Data',
    src: makeIconUri('<circle cx="32" cy="32" r="23"/><polyline points="32,18 32,32 42,38"/>', '#0F766E'),
  },
  {
    id: 'ico-mail',
    title: 'Message Envelope',
    category: 'UI',
    src: makeIconUri('<rect x="10" y="16" width="44" height="32" rx="4"/><polyline points="10,18 32,35 54,18"/>', '#0B57D0'),
  },
];

export const SYMBOL_GROUPS: SymbolGroup[] = [
  {
    category: 'Math & Statistics',
    symbols: ['±', '×', '÷', '≠', '≈', '≤', '≥', '∞', '√', '∑', '∏', '∫', '∂', '∇', '∈', '∉', '∀', '∃', '°', '‰'],
  },
  {
    category: 'Greek Letters',
    symbols: ['α', 'β', 'γ', 'δ', 'ε', 'θ', 'λ', 'μ', 'π', 'ρ', 'σ', 'τ', 'φ', 'ω', 'Δ', 'Σ', 'Φ', 'Ω'],
  },
  {
    category: 'Arrows & Flows',
    symbols: ['→', '←', '↑', '↓', '↔', '⇒', '⇐', '⇔', '↗', '↘', '↺', '↻'],
  },
  {
    category: 'Currency & Badges',
    symbols: ['$', '€', '£', '¥', '₿', '✓', '✗', '★', '✦', '•', '©', '®', '™', '§'],
  },
];

export const WORDART_STYLES: WordArtStylePreset[] = [
  {
    id: 'wa-lift',
    label: 'Modern Lift',
    previewText: 'Impact Title',
    color: '#0F172A',
    backgroundColor: 'transparent',
    fontFamily: 'Plus Jakarta Sans',
    fontWeight: '700',
    textEffect: 'lift',
    letterSpacing: 0.5,
  },
  {
    id: 'wa-neon',
    label: 'Sky Neon',
    previewText: 'Neon Glow',
    color: '#0B57D0',
    backgroundColor: 'transparent',
    fontFamily: 'Outfit',
    fontWeight: '700',
    textEffect: 'neon',
    letterSpacing: 1,
  },
  {
    id: 'wa-hollow',
    label: 'Hollow Stroke',
    previewText: 'OUTLINE',
    color: '#1E293B',
    backgroundColor: 'transparent',
    fontFamily: 'Montserrat',
    fontWeight: '700',
    textEffect: 'hollow',
    uppercase: true,
    letterSpacing: 2.5,
  },
  {
    id: 'wa-editorial',
    label: 'Editorial Shadow',
    previewText: 'Keynote Serif',
    color: '#B45309',
    backgroundColor: 'transparent',
    fontFamily: 'Playfair Display',
    fontWeight: '700',
    textEffect: 'shadow',
  },
  {
    id: 'wa-pill',
    label: 'Sky Pill Badge',
    previewText: 'HIGHLIGHT',
    color: '#000000',
    backgroundColor: '#9DD2FF',
    fontFamily: 'Google Sans Flex',
    fontWeight: '700',
    textEffect: 'none',
    uppercase: true,
    letterSpacing: 1.5,
    borderRadius: 999,
  },
  {
    id: 'wa-arabic',
    label: 'عنوان بارز (عربي)',
    previewText: 'عنوان إبداعي',
    color: '#FFFFFF',
    backgroundColor: '#0F172A',
    fontFamily: 'Cairo',
    fontWeight: '700',
    textEffect: 'lift',
    borderRadius: 16,
  },
];

export const ACTION_BUTTONS: ActionButtonPreset[] = [
  { id: 'home', label: 'Home (First Slide)', glyph: '⌂ Home', linkAction: 'first' },
  { id: 'prev', label: 'Back / Previous', glyph: '← Back', linkAction: 'prev' },
  { id: 'next', label: 'Forward / Next', glyph: 'Next →', linkAction: 'next' },
  { id: 'last', label: 'End (Last Slide)', glyph: 'Last ⇥', linkAction: 'last' },
];

export function buildTableRows(rows: number, cols: number): string[][] {
  const safeRows = Math.max(1, Math.min(10, rows));
  const safeCols = Math.max(1, Math.min(10, cols));
  return Array.from({ length: safeRows }, (_, r) =>
    Array.from({ length: safeCols }, (_, c) => (r === 0 ? `Col ${c + 1}` : `Row ${r} · ${c + 1}`))
  );
}

export function buildWordArtElement(
  preset: WordArtStylePreset,
  id: string,
  zIndex: number
): TextElement {
  return {
    id,
    type: 'text',
    x: 180,
    y: 190,
    width: 600,
    height: 92,
    rotation: 0,
    opacity: 1,
    zIndex,
    text: preset.previewText,
    fontFamily: preset.fontFamily,
    fontSize: 44,
    fontWeight: preset.fontWeight,
    italic: false,
    underline: false,
    color: preset.color,
    backgroundColor: preset.backgroundColor,
    align: 'center',
    listStyle: 'none',
    lineHeight: 1.15,
    textEffect: preset.textEffect,
    uppercase: preset.uppercase,
    letterSpacing: preset.letterSpacing,
    borderRadius: preset.borderRadius,
  };
}

export function buildActionButtonElement(
  preset: ActionButtonPreset,
  id: string,
  theme: ThemeSpec,
  zIndex: number,
  x = 760,
  y = 464
): ShapeElement {
  return {
    id,
    type: 'shape',
    shapeKind: 'pill',
    x,
    y,
    width: 148,
    height: 44,
    rotation: 0,
    opacity: 1,
    zIndex,
    fill: theme.accent,
    stroke: 'transparent',
    strokeWidth: 0,
    cornerRadius: 22,
    shadow: true,
    label: preset.glyph,
    labelColor: '#FFFFFF',
    labelSize: 13,
    linkAction: preset.linkAction,
  };
}

export function buildSlideZoomCard(
  targetSlide: Slide,
  targetSlideNumber: number,
  id: string,
  theme: ThemeSpec,
  zIndex: number,
  x = 120,
  y = 140
): SlideElement {
  return {
    id,
    type: 'shape',
    shapeKind: 'rounded',
    x,
    y,
    width: 220,
    height: 128,
    rotation: 0,
    opacity: 1,
    zIndex,
    fill: targetSlide.backgroundColor || theme.surface,
    stroke: theme.accent,
    strokeWidth: 2,
    cornerRadius: 16,
    shadow: true,
    label: `${targetSlideNumber}. ${targetSlide.title}`,
    labelColor: targetSlide.backgroundColor.toLowerCase().startsWith('#0') ||
      targetSlide.backgroundColor.toLowerCase().startsWith('#1')
      ? '#FFFFFF'
      : theme.primaryText,
    labelSize: 14,
    linkSlideId: targetSlide.id,
  };
}
