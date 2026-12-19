import { ColorDisplayMode, Presentation, SlideElement, TextElement } from './types';

export const ZOOM_PRESETS: number[] = [33, 50, 66, 75, 85, 100, 125, 150, 175];

export function computeFitToWindowZoom(
  viewportWidth: number,
  viewportHeight: number,
  slideWidth: number,
  slideHeight: number,
  paddingPx = 96
): number {
  const availW = Math.max(240, viewportWidth - paddingPx);
  const availH = Math.max(180, viewportHeight - paddingPx);
  const ratio = Math.min(availW / Math.max(1, slideWidth), availH / Math.max(1, slideHeight));
  return Math.max(35, Math.min(175, Math.round((ratio * 100) / 5) * 5));
}

export interface VisionModeOption {
  id: ColorDisplayMode;
  label: string;
  description: string;
}

export const VISION_SIMULATION_OPTIONS: VisionModeOption[] = [
  { id: 'color', label: 'Normal Vision', description: 'Original deck colors' },
  { id: 'protanopia', label: 'Protanopia', description: 'Red-blind simulation' },
  { id: 'deuteranopia', label: 'Deuteranopia', description: 'Green-blind simulation' },
  { id: 'tritanopia', label: 'Tritanopia', description: 'Blue-blind simulation' },
  { id: 'achromatopsia', label: 'Achromatopsia', description: 'Total colorblindness' },
  { id: 'grayscale', label: 'Grayscale', description: 'Print contrast check' },
  { id: 'bw', label: 'Pure B&W', description: 'High-contrast mono' },
];

export function getColorModeFilterCss(mode: ColorDisplayMode): string | undefined {
  if (mode === 'grayscale') return 'grayscale(100%)';
  if (mode === 'bw') return 'grayscale(100%) contrast(210%) brightness(108%)';
  if (mode === 'protanopia') return 'url(#alpha-vision-protanopia)';
  if (mode === 'deuteranopia') return 'url(#alpha-vision-deuteranopia)';
  if (mode === 'tritanopia') return 'url(#alpha-vision-tritanopia)';
  if (mode === 'achromatopsia') return 'grayscale(100%) contrast(112%)';
  return undefined;
}

export type DeckMacroId =
  | 'auto_number_footer'
  | 'standardize_theme_fonts'
  | 'unhide_all_slides'
  | 'reset_transitions_fade'
  | 'strip_empty_text';

export interface DeckMacroSpec {
  id: DeckMacroId;
  name: string;
  description: string;
}

export const DECK_MACROS: DeckMacroSpec[] = [
  {
    id: 'auto_number_footer',
    name: 'Auto-Number All Slides',
    description: 'Enable slide number badges across the presentation footer.',
  },
  {
    id: 'standardize_theme_fonts',
    name: 'Standardize Theme Fonts',
    description: 'Apply theme heading and body fonts uniformly to all text elements.',
  },
  {
    id: 'unhide_all_slides',
    name: 'Unhide All Slides',
    description: 'Make every hidden slide visible in slide shows and exports.',
  },
  {
    id: 'reset_transitions_fade',
    name: 'Uniform Fade Transition',
    description: 'Set a clean 500ms Fade transition across every slide.',
  },
  {
    id: 'strip_empty_text',
    name: 'Clean Empty Text Boxes',
    description: 'Remove blank or whitespace-only text elements from all slides.',
  },
];

export function runDeckMacro(
  presentation: Presentation,
  macroId: DeckMacroId
): { presentation: Presentation; summary: string } {
  switch (macroId) {
    case 'auto_number_footer': {
      const hf = presentation.headerFooter ?? {
        showSlideNumber: true,
        showDate: false,
        dateText: new Date().toLocaleDateString(),
        showFooter: false,
        footerText: presentation.title,
        skipTitleSlide: false,
      };
      return {
        presentation: {
          ...presentation,
          headerFooter: { ...hf, showSlideNumber: true },
        },
        summary: 'Macro enabled slide numbering across all slides.',
      };
    }
    case 'standardize_theme_fonts': {
      let updated = 0;
      const slides = presentation.slides.map((slide) => ({
        ...slide,
        elements: slide.elements.map((el): SlideElement => {
          if (el.type !== 'text') return el;
          updated += 1;
          const nextFont =
            el.fontSize >= 22 ? presentation.theme.headingFont : presentation.theme.bodyFont;
          return { ...(el as TextElement), fontFamily: nextFont };
        }),
      }));
      return {
        presentation: { ...presentation, slides },
        summary: `Macro standardized fonts on ${updated} text box(es).`,
      };
    }
    case 'unhide_all_slides': {
      const hiddenCount = presentation.slides.filter((s) => s.hidden).length;
      return {
        presentation: {
          ...presentation,
          slides: presentation.slides.map((s) => ({ ...s, hidden: false })),
        },
        summary:
          hiddenCount > 0
            ? `Macro unhid ${hiddenCount} hidden slide(s).`
            : 'All slides are already visible.',
      };
    }
    case 'reset_transitions_fade': {
      return {
        presentation: {
          ...presentation,
          slides: presentation.slides.map((s) => ({
            ...s,
            transition: { ...s.transition, kind: 'fade', durationMs: 500 },
          })),
        },
        summary: `Macro applied uniform 0.5s Fade transition to ${presentation.slides.length} slide(s).`,
      };
    }
    case 'strip_empty_text': {
      let removed = 0;
      const slides = presentation.slides.map((slide) => ({
        ...slide,
        elements: slide.elements.filter((el) => {
          if (el.type === 'text' && el.text.trim().length === 0) {
            removed += 1;
            return false;
          }
          return true;
        }),
      }));
      return {
        presentation: { ...presentation, slides },
        summary: `Macro removed ${removed} empty text box(es).`,
      };
    }
  }
}
