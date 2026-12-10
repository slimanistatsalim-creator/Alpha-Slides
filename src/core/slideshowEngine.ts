import { Presentation, Slide, SlideshowSettings } from './types';

export const DEFAULT_SLIDESHOW_SETTINGS: SlideshowSettings = {
  loopUntilEsc: false,
  showWithoutNarration: false,
  showWithoutAnimation: false,
  playNarrations: true,
  useTimings: true,
  showMediaControls: true,
  usePresenterView: false,
  monitorMode: 'automatic',
  penColor: '#EF4444',
  rangeMode: 'all',
  rangeFrom: 1,
  rangeTo: 999,
};

export function mergeSlideshowSettings(
  partial?: Partial<SlideshowSettings>
): SlideshowSettings {
  return {
    ...DEFAULT_SLIDESHOW_SETTINGS,
    ...partial,
  };
}

export function resolvePlayableSlides(
  presentation: Presentation,
  explicitCustomShowId?: string
): Slide[] {
  const settings = mergeSlideshowSettings(presentation.slideshowSettings);
  const customId = explicitCustomShowId ?? (settings.rangeMode === 'custom' ? settings.activeCustomShowId : undefined);

  if (customId && presentation.customShows) {
    const show = presentation.customShows.find((c) => c.id === customId);
    if (show && show.slideIds.length > 0) {
      const selected = show.slideIds
        .map((id) => presentation.slides.find((s) => s.id === id))
        .filter((s): s is Slide => Boolean(s));
      if (selected.length > 0) return selected;
    }
  }

  if (settings.rangeMode === 'range') {
    const total = presentation.slides.length;
    const fromIdx = Math.max(0, Math.min(total - 1, (settings.rangeFrom || 1) - 1));
    const toIdx = Math.max(fromIdx, Math.min(total - 1, (settings.rangeTo || total) - 1));
    const sliced = presentation.slides.slice(fromIdx, toIdx + 1).filter((s) => !s.hidden);
    if (sliced.length > 0) return sliced;
  }

  const visible = presentation.slides.filter((s) => !s.hidden);
  return visible.length > 0 ? visible : presentation.slides;
}

export function formatRehearsalDuration(ms: number): string {
  const totalSec = Math.max(0, Math.round(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
