import { Presentation, Slide, SlideDimensions, SlideElement } from './types';

export type AuditSeverity = 'error' | 'warning' | 'info';

export type AuditCategory =
  | 'contrast'
  | 'readability'
  | 'rtl_alignment'
  | 'overflow'
  | 'density'
  | 'empty_slide'
  | 'missing_notes';

export interface DeckAuditIssue {
  id: string;
  slideId: string;
  slideIndex: number;
  slideTitle: string;
  elementId?: string;
  category: AuditCategory;
  severity: AuditSeverity;
  title: string;
  detail: string;
  autoFixable: boolean;
}

export interface DeckAuditReport {
  score: number;
  grade: 'A+' | 'A' | 'B' | 'C' | 'D';
  issues: DeckAuditIssue[];
  stats: {
    totalSlides: number;
    totalElements: number;
    autoFixableCount: number;
    contrastIssues: number;
    rtlIssues: number;
  };
}

function parseHexColor(hex: string): [number, number, number] | null {
  const cleaned = hex.trim().replace('#', '');
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    return [
      parseInt(cleaned[0] + cleaned[0], 16),
      parseInt(cleaned[1] + cleaned[1], 16),
      parseInt(cleaned[2] + cleaned[2], 16),
    ];
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return [
      parseInt(cleaned.slice(0, 2), 16),
      parseInt(cleaned.slice(2, 4), 16),
      parseInt(cleaned.slice(4, 6), 16),
    ];
  }
  return null;
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const toLinear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function computeContrastRatio(fgHex: string, bgHex: string): number {
  const fg = parseHexColor(fgHex);
  const bg = parseHexColor(bgHex);
  if (!fg || !bg) return 7;
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function findUnderlyingSurfaceColor(slide: Slide, el: SlideElement): string {
  const cx = el.x + el.width / 2;
  const cy = el.y + el.height / 2;
  const behind = slide.elements
    .filter(
      (cand) =>
        cand.id !== el.id &&
        cand.zIndex <= el.zIndex &&
        cand.type === 'shape' &&
        cand.fill !== 'transparent' &&
        cx >= cand.x &&
        cx <= cand.x + cand.width &&
        cy >= cand.y &&
        cy <= cand.y + cand.height
    )
    .sort((a, b) => b.zIndex - a.zIndex);
  if (behind[0]?.type === 'shape' && behind[0].fill.startsWith('#')) {
    return behind[0].fill;
  }
  return slide.backgroundColor;
}

function pickBestTextColorForBg(bgHex: string): string {
  const lightRatio = computeContrastRatio('#FFFFFF', bgHex);
  const darkRatio = computeContrastRatio('#0F172A', bgHex);
  return lightRatio >= darkRatio ? '#FFFFFF' : '#0F172A';
}

export function auditPresentation(presentation: Presentation): DeckAuditReport {
  const issues: DeckAuditIssue[] = [];
  const dims: SlideDimensions = presentation.dimensions;
  let totalElements = 0;

  presentation.slides.forEach((slide, slideIndex) => {
    totalElements += slide.elements.length;

    if (slide.elements.length === 0 && (slide.inkStrokes?.length ?? 0) === 0) {
      issues.push({
        id: `empty_${slide.id}`,
        slideId: slide.id,
        slideIndex,
        slideTitle: slide.title,
        category: 'empty_slide',
        severity: 'warning',
        title: 'Blank Slide With No Content',
        detail: `Slide ${slideIndex + 1} ("${slide.title}") has no visual elements or ink strokes.`,
        autoFixable: false,
      });
    }

    if (!slide.notes || !slide.notes.trim()) {
      issues.push({
        id: `notes_${slide.id}`,
        slideId: slide.id,
        slideIndex,
        slideTitle: slide.title,
        category: 'missing_notes',
        severity: 'info',
        title: 'Missing Speaker Notes',
        detail: `Add brief presenter talking points for Slide ${slideIndex + 1} to strengthen delivery.`,
        autoFixable: false,
      });
    }

    slide.elements.forEach((el) => {
      // Off-canvas overflow check
      const overflow =
        el.x < -8 ||
        el.y < -8 ||
        el.x + el.width > dims.width + 8 ||
        el.y + el.height > dims.height + 8;
      if (overflow) {
        issues.push({
          id: `overflow_${slide.id}_${el.id}`,
          slideId: slide.id,
          slideIndex,
          slideTitle: slide.title,
          elementId: el.id,
          category: 'overflow',
          severity: 'warning',
          title: 'Element Extends Outside Slide Frame',
          detail: `An element on Slide ${slideIndex + 1} crosses the ${dims.width}×${dims.height} canvas edge.`,
          autoFixable: true,
        });
      }

      if (el.type === 'text') {
        const words = el.text.trim().split(/\s+/).filter(Boolean).length;
        if (words > 75) {
          issues.push({
            id: `dense_${slide.id}_${el.id}`,
            slideId: slide.id,
            slideIndex,
            slideTitle: slide.title,
            elementId: el.id,
            category: 'density',
            severity: 'warning',
            title: `High Text Density (${words} words)`,
            detail: `Slide ${slideIndex + 1} has a text block with ${words} words. Split into concise bullets for readability.`,
            autoFixable: false,
          });
        }

        if (el.fontSize < 12) {
          issues.push({
            id: `font_${slide.id}_${el.id}`,
            slideId: slide.id,
            slideIndex,
            slideTitle: slide.title,
            elementId: el.id,
            category: 'readability',
            severity: 'warning',
            title: `Small Font Size (${el.fontSize}px)`,
            detail: `Text below 12px on Slide ${slideIndex + 1} is hard to read from the back of a room.`,
            autoFixable: true,
          });
        }

        const effectiveBg =
          el.backgroundColor && el.backgroundColor !== 'transparent'
            ? el.backgroundColor
            : findUnderlyingSurfaceColor(slide, el);
        const ratio = computeContrastRatio(el.color, effectiveBg);
        if (ratio < 3.0) {
          issues.push({
            id: `contrast_${slide.id}_${el.id}`,
            slideId: slide.id,
            slideIndex,
            slideTitle: slide.title,
            elementId: el.id,
            category: 'contrast',
            severity: 'error',
            title: `Low Text Contrast (${ratio.toFixed(1)}:1)`,
            detail: `Text color ${el.color} against ${effectiveBg} on Slide ${slideIndex + 1} needs stronger contrast.`,
            autoFixable: true,
          });
        }

        if (/[\u0600-\u06FF]/.test(el.text) && (el.textDirection !== 'rtl' || el.align === 'left')) {
          issues.push({
            id: `rtl_${slide.id}_${el.id}`,
            slideId: slide.id,
            slideIndex,
            slideTitle: slide.title,
            elementId: el.id,
            category: 'rtl_alignment',
            severity: 'warning',
            title: 'Arabic Text Not Set to RTL',
            detail: `Arabic text on Slide ${slideIndex + 1} should use RTL direction and right alignment.`,
            autoFixable: true,
          });
        }
      }
    });
  });

  const penalty = issues.reduce((acc, item) => {
    if (item.severity === 'error') return acc + 10;
    if (item.severity === 'warning') return acc + 5;
    return acc + 1.5;
  }, 0);
  const score = Math.max(15, Math.min(100, Math.round(100 - penalty)));
  const grade: DeckAuditReport['grade'] =
    score >= 92 ? 'A+' : score >= 82 ? 'A' : score >= 70 ? 'B' : score >= 55 ? 'C' : 'D';

  return {
    score,
    grade,
    issues,
    stats: {
      totalSlides: presentation.slides.length,
      totalElements,
      autoFixableCount: issues.filter((i) => i.autoFixable).length,
      contrastIssues: issues.filter((i) => i.category === 'contrast').length,
      rtlIssues: issues.filter((i) => i.category === 'rtl_alignment').length,
    },
  };
}

function fixElementForIssue(
  slide: Slide,
  el: SlideElement,
  category: AuditCategory,
  dims: SlideDimensions
): SlideElement {
  if (category === 'overflow') {
    const w = Math.min(el.width, dims.width - 16);
    const h = Math.min(el.height, dims.height - 16);
    const x = Math.max(8, Math.min(el.x, dims.width - w - 8));
    const y = Math.max(8, Math.min(el.y, dims.height - h - 8));
    return { ...el, x, y, width: w, height: h };
  }
  if (el.type === 'text') {
    if (category === 'readability' && el.fontSize < 12) {
      return { ...el, fontSize: 12 };
    }
    if (category === 'contrast') {
      const effectiveBg =
        el.backgroundColor && el.backgroundColor !== 'transparent'
          ? el.backgroundColor
          : findUnderlyingSurfaceColor(slide, el);
      return { ...el, color: pickBestTextColorForBg(effectiveBg) };
    }
    if (category === 'rtl_alignment') {
      return {
        ...el,
        textDirection: 'rtl',
        align: el.align === 'left' ? 'right' : el.align,
      };
    }
  }
  return el;
}

export function autoFixAuditIssue(
  presentation: Presentation,
  issue: DeckAuditIssue
): Presentation {
  if (!issue.autoFixable || !issue.elementId) return presentation;
  return {
    ...presentation,
    slides: presentation.slides.map((s) =>
      s.id === issue.slideId
        ? {
            ...s,
            elements: s.elements.map((el) =>
              el.id === issue.elementId
                ? fixElementForIssue(s, el, issue.category, presentation.dimensions)
                : el
            ),
          }
        : s
    ),
  };
}

export function autoFixAllAuditIssues(presentation: Presentation): Presentation {
  const report = auditPresentation(presentation);
  let next = presentation;
  for (const issue of report.issues) {
    if (issue.autoFixable) {
      next = autoFixAuditIssue(next, issue);
    }
  }
  return next;
}
