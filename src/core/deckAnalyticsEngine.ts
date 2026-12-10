import { Presentation, SlideElement } from './types';

export interface SlidePacingMetric {
  slideId: string;
  slideIndex: number;
  title: string;
  slideWords: number;
  notesWords: number;
  elementsCount: number;
  estimatedSec: number;
  hidden: boolean;
}

export interface DeckAnalyticsSummary {
  totalSlides: number;
  visibleSlides: number;
  totalElements: number;
  totalSlideWords: number;
  totalNotesWords: number;
  totalInkStrokes: number;
  animatedElements: number;
  notesCoveragePct: number;
  estimatedTotalSec: number;
  wpm: number;
  elementMix: Record<SlideElement['type'], number>;
  slideBreakdown: SlidePacingMetric[];
}

export interface DeckSnapshot {
  id: string;
  label: string;
  createdAt: string;
  slideCount: number;
  elementCount: number;
  presentation: Presentation;
}

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function computeDeckAnalytics(
  presentation: Presentation,
  wpm = 130
): DeckAnalyticsSummary {
  const safeWpm = Math.max(60, Math.min(240, wpm));
  const elementMix: Record<SlideElement['type'], number> = {
    text: 0,
    shape: 0,
    image: 0,
    table: 0,
    chart: 0,
    equation: 0,
    media: 0,
  };

  let totalElements = 0;
  let totalSlideWords = 0;
  let totalNotesWords = 0;
  let totalInkStrokes = 0;
  let animatedElements = 0;
  let slidesWithNotes = 0;
  let visibleSlides = 0;

  const slideBreakdown: SlidePacingMetric[] = presentation.slides.map((slide, idx) => {
    if (!slide.hidden) visibleSlides += 1;
    let slideWords = 0;
    for (const el of slide.elements) {
      totalElements += 1;
      elementMix[el.type] += 1;
      if (el.animation && el.animation.kind !== 'none') animatedElements += 1;
      if (el.type === 'text') slideWords += countWords(el.text);
      else if (el.type === 'shape' && el.label) slideWords += countWords(el.label);
      else if (el.type === 'table') {
        for (const r of el.rows) slideWords += countWords(r.join(' '));
      }
    }
    const notesWords = countWords(slide.notes ?? '');
    if (notesWords > 0) slidesWithNotes += 1;
    totalSlideWords += slideWords;
    totalNotesWords += notesWords;
    totalInkStrokes += slide.inkStrokes?.length ?? 0;

    // Spoken pace favors speaker notes when present, otherwise slide copy, plus 8s minimum visual anchor
    const spokenWords = notesWords > 0 ? notesWords : slideWords;
    const rawSec = Math.round((spokenWords / safeWpm) * 60) + 8;
    const estimatedSec = slide.hidden ? 0 : Math.max(10, rawSec);

    return {
      slideId: slide.id,
      slideIndex: idx,
      title: slide.title || `Slide ${idx + 1}`,
      slideWords,
      notesWords,
      elementsCount: slide.elements.length,
      estimatedSec,
      hidden: Boolean(slide.hidden),
    };
  });

  const estimatedTotalSec = slideBreakdown.reduce((sum, s) => sum + s.estimatedSec, 0);
  const notesCoveragePct =
    presentation.slides.length > 0
      ? Math.round((slidesWithNotes / presentation.slides.length) * 100)
      : 0;

  return {
    totalSlides: presentation.slides.length,
    visibleSlides,
    totalElements,
    totalSlideWords,
    totalNotesWords,
    totalInkStrokes,
    animatedElements,
    notesCoveragePct,
    estimatedTotalSec,
    wpm: safeWpm,
    elementMix,
    slideBreakdown,
  };
}

export function formatDurationCompact(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}m ${String(s).padStart(2, '0')}s`;
}

const SNAPSHOT_STORAGE_PREFIX = 'alpha_slides_snapshots_v1_';

export function loadDeckSnapshots(deckId: string): DeckSnapshot[] {
  try {
    if (typeof localStorage === 'undefined') return [];
    const raw = localStorage.getItem(`${SNAPSHOT_STORAGE_PREFIX}${deckId}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as DeckSnapshot[]) : [];
  } catch {
    return [];
  }
}

export function saveDeckSnapshot(
  presentation: Presentation,
  label: string
): DeckSnapshot[] {
  const cleanLabel = label.trim() || `Snapshot ${new Date().toLocaleTimeString()}`;
  const existing = loadDeckSnapshots(presentation.id);
  const totalEl = presentation.slides.reduce((acc, s) => acc + s.elements.length, 0);
  const snapshot: DeckSnapshot = {
    id: `snap_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    label: cleanLabel,
    createdAt: new Date().toLocaleString(),
    slideCount: presentation.slides.length,
    elementCount: totalEl,
    presentation: JSON.parse(JSON.stringify(presentation)),
  };
  const next = [snapshot, ...existing].slice(0, 15);
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(`${SNAPSHOT_STORAGE_PREFIX}${presentation.id}`, JSON.stringify(next));
    }
  } catch {
    // ignore quota limits
  }
  return next;
}

export function deleteDeckSnapshot(deckId: string, snapshotId: string): DeckSnapshot[] {
  const next = loadDeckSnapshots(deckId).filter((s) => s.id !== snapshotId);
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(`${SNAPSHOT_STORAGE_PREFIX}${deckId}`, JSON.stringify(next));
    }
  } catch {
    // ignore storage limits
  }
  return next;
}
