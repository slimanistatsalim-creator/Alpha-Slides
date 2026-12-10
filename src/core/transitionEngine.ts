import type React from 'react';
import {
  SlideTransition,
  TransitionDirection,
  TransitionKind,
  TransitionSound,
} from './types';

export type TransitionCategory = 'none' | 'subtle' | 'exciting' | 'dynamic';

export interface TransitionDirectionOption {
  id: TransitionDirection;
  label: string;
}

export interface TransitionPresetMeta {
  kind: TransitionKind;
  label: string;
  category: TransitionCategory;
  defaultDurationMs: number;
  defaultDirection?: TransitionDirection;
  directions: TransitionDirectionOption[];
}

export const TRANSITION_CATALOG: TransitionPresetMeta[] = [
  {
    kind: 'none',
    label: 'None',
    category: 'none',
    defaultDurationMs: 300,
    directions: [],
  },
  {
    kind: 'cut',
    label: 'Cut',
    category: 'subtle',
    defaultDurationMs: 120,
    defaultDirection: 'right',
    directions: [
      { id: 'right', label: 'Instant Cut' },
      { id: 'black', label: 'Through Black' },
    ],
  },
  {
    kind: 'fade',
    label: 'Fade',
    category: 'subtle',
    defaultDurationMs: 700,
    defaultDirection: 'right',
    directions: [
      { id: 'right', label: 'Smoothly' },
      { id: 'black', label: 'Through Black' },
    ],
  },
  {
    kind: 'push',
    label: 'Push',
    category: 'subtle',
    defaultDurationMs: 600,
    defaultDirection: 'bottom',
    directions: [
      { id: 'bottom', label: 'From Bottom' },
      { id: 'left', label: 'From Left' },
      { id: 'right', label: 'From Right' },
      { id: 'top', label: 'From Top' },
    ],
  },
  {
    kind: 'wipe',
    label: 'Wipe',
    category: 'subtle',
    defaultDurationMs: 650,
    defaultDirection: 'right',
    directions: [
      { id: 'right', label: 'From Right' },
      { id: 'left', label: 'From Left' },
      { id: 'top', label: 'From Top' },
      { id: 'bottom', label: 'From Bottom' },
    ],
  },
  {
    kind: 'split',
    label: 'Split',
    category: 'subtle',
    defaultDurationMs: 650,
    defaultDirection: 'vertical_out',
    directions: [
      { id: 'vertical_out', label: 'Vertical Out' },
      { id: 'horizontal_out', label: 'Horizontal Out' },
      { id: 'vertical_in', label: 'Vertical In' },
      { id: 'horizontal_in', label: 'Horizontal In' },
    ],
  },
  {
    kind: 'reveal',
    label: 'Reveal',
    category: 'subtle',
    defaultDurationMs: 900,
    defaultDirection: 'right',
    directions: [
      { id: 'right', label: 'Smoothly from Right' },
      { id: 'left', label: 'Smoothly from Left' },
      { id: 'black', label: 'Through Black' },
    ],
  },
  {
    kind: 'random_bars',
    label: 'Random Bars',
    category: 'subtle',
    defaultDurationMs: 700,
    defaultDirection: 'vertical',
    directions: [
      { id: 'vertical', label: 'Vertical' },
      { id: 'horizontal', label: 'Horizontal' },
    ],
  },
  {
    kind: 'shape',
    label: 'Shape',
    category: 'subtle',
    defaultDurationMs: 750,
    defaultDirection: 'in',
    directions: [
      { id: 'in', label: 'Circle Reveal' },
      { id: 'out', label: 'Diamond Expand' },
    ],
  },
  {
    kind: 'uncover',
    label: 'Uncover',
    category: 'subtle',
    defaultDurationMs: 650,
    defaultDirection: 'left',
    directions: [
      { id: 'left', label: 'From Right' },
      { id: 'right', label: 'From Left' },
      { id: 'top', label: 'From Top' },
      { id: 'bottom', label: 'From Bottom' },
    ],
  },
  {
    kind: 'cover',
    label: 'Cover',
    category: 'subtle',
    defaultDurationMs: 650,
    defaultDirection: 'right',
    directions: [
      { id: 'right', label: 'From Right' },
      { id: 'left', label: 'From Left' },
      { id: 'top', label: 'From Top' },
      { id: 'bottom', label: 'From Bottom' },
    ],
  },
  {
    kind: 'flash',
    label: 'Flash',
    category: 'subtle',
    defaultDurationMs: 600,
    directions: [],
  },
  {
    kind: 'dissolve',
    label: 'Dissolve',
    category: 'exciting',
    defaultDurationMs: 750,
    directions: [],
  },
  {
    kind: 'checkerboard',
    label: 'Checkerboard',
    category: 'exciting',
    defaultDurationMs: 850,
    defaultDirection: 'left',
    directions: [
      { id: 'left', label: 'Across' },
      { id: 'top', label: 'Down' },
    ],
  },
  {
    kind: 'blinds',
    label: 'Blinds',
    category: 'exciting',
    defaultDurationMs: 750,
    defaultDirection: 'vertical',
    directions: [
      { id: 'vertical', label: 'Vertical' },
      { id: 'horizontal', label: 'Horizontal' },
    ],
  },
  {
    kind: 'clock',
    label: 'Clock',
    category: 'exciting',
    defaultDurationMs: 900,
    defaultDirection: 'right',
    directions: [
      { id: 'right', label: 'Clockwise' },
      { id: 'left', label: 'Counterclockwise' },
    ],
  },
  {
    kind: 'morph',
    label: 'Morph',
    category: 'dynamic',
    defaultDurationMs: 1100,
    defaultDirection: 'in',
    directions: [
      { id: 'in', label: 'Objects Smooth' },
      { id: 'out', label: 'Characters Flow' },
    ],
  },
  {
    kind: 'zoom',
    label: 'Zoom',
    category: 'dynamic',
    defaultDurationMs: 750,
    defaultDirection: 'in',
    directions: [
      { id: 'in', label: 'Zoom In' },
      { id: 'out', label: 'Zoom Out' },
    ],
  },
];

export const QUICK_RIBBON_TRANSITIONS: TransitionKind[] = [
  'none',
  'morph',
  'fade',
  'push',
  'wipe',
  'split',
  'reveal',
  'cut',
  'random_bars',
];

export const TRANSITION_SOUNDS: { id: TransitionSound; label: string }[] = [
  { id: 'none', label: '[No Sound]' },
  { id: 'chime', label: 'Chime' },
  { id: 'click', label: 'Click' },
  { id: 'whoosh', label: 'Whoosh' },
  { id: 'arrow', label: 'Arrow' },
  { id: 'laser', label: 'Laser' },
  { id: 'drumroll', label: 'Drum Roll' },
  { id: 'applause', label: 'Applause' },
];

export function getTransitionPreset(kind: TransitionKind): TransitionPresetMeta {
  return TRANSITION_CATALOG.find((t) => t.kind === kind) ?? TRANSITION_CATALOG[0];
}

export function normalizeTransitionDirection(
  kind: TransitionKind,
  rawDirection?: TransitionDirection
): TransitionDirection | undefined {
  const preset = getTransitionPreset(kind);
  if (preset.directions.length === 0) return undefined;
  if (rawDirection && preset.directions.some((d) => d.id === rawDirection)) {
    return rawDirection;
  }
  return preset.defaultDirection ?? preset.directions[0].id;
}

export function resolveTransitionCss(
  transition: SlideTransition | undefined,
  active = true
): React.CSSProperties {
  if (!active || !transition || transition.kind === 'none') {
    return {};
  }

  const dur = `${Math.max(80, transition.durationMs || 500)}ms`;
  const dir = normalizeTransitionDirection(transition.kind, transition.direction);

  switch (transition.kind) {
    case 'cut':
      return {
        animation: `${dir === 'black' ? 'rpsTransCutBlack' : 'rpsTransCut'} ${dur} steps(2, end) both`,
      };
    case 'fade':
      return {
        animation: `${dir === 'black' ? 'rpsTransFadeBlack' : 'rpsFadeIn'} ${dur} ease-out both`,
      };
    case 'push': {
      const kf =
        dir === 'left'
          ? 'rpsTransPushFromLeft'
          : dir === 'right'
            ? 'rpsTransPushFromRight'
            : dir === 'top'
              ? 'rpsTransPushFromTop'
              : 'rpsTransPushFromBottom';
      return { animation: `${kf} ${dur} cubic-bezier(0.22, 1, 0.36, 1) both` };
    }
    case 'wipe': {
      const kf =
        dir === 'left'
          ? 'rpsWipeRight'
          : dir === 'top'
            ? 'rpsWipeDown'
            : dir === 'bottom'
              ? 'rpsWipeUp'
              : 'rpsWipeLeft';
      return { animation: `${kf} ${dur} ease-out both` };
    }
    case 'split': {
      const kf =
        dir === 'horizontal_out'
          ? 'rpsSplitH'
          : dir === 'vertical_in'
            ? 'rpsTransSplitVIn'
            : dir === 'horizontal_in'
              ? 'rpsTransSplitHIn'
              : 'rpsSplitIn';
      return { animation: `${kf} ${dur} ease-out both` };
    }
    case 'reveal': {
      const kf =
        dir === 'left'
          ? 'rpsTransRevealLeft'
          : dir === 'black'
            ? 'rpsTransFadeBlack'
            : 'rpsTransRevealRight';
      return { animation: `${kf} ${dur} cubic-bezier(0.22, 1, 0.36, 1) both` };
    }
    case 'random_bars':
      return {
        animation: `${dir === 'horizontal' ? 'rpsTransBarsH' : 'rpsTransBarsV'} ${dur} ease-out both`,
      };
    case 'uncover': {
      const kf =
        dir === 'right'
          ? 'rpsTransUncoverRight'
          : dir === 'top'
            ? 'rpsTransUncoverTop'
            : dir === 'bottom'
              ? 'rpsTransUncoverBottom'
              : 'rpsTransUncoverLeft';
      return { animation: `${kf} ${dur} cubic-bezier(0.22, 1, 0.36, 1) both` };
    }
    case 'cover': {
      const kf =
        dir === 'left'
          ? 'rpsTransCoverFromLeft'
          : dir === 'top'
            ? 'rpsTransCoverFromTop'
            : dir === 'bottom'
              ? 'rpsTransCoverFromBottom'
              : 'rpsTransCoverFromRight';
      return { animation: `${kf} ${dur} cubic-bezier(0.22, 1, 0.36, 1) both` };
    }
    case 'flash':
      return { animation: `rpsTransFlash ${dur} ease-out both` };
    case 'dissolve':
      return { animation: `rpsTransDissolve ${dur} ease-out both` };
    case 'checkerboard':
      return {
        animation: `${dir === 'top' ? 'rpsTransCheckerDown' : 'rpsTransCheckerAcross'} ${dur} ease-out both`,
      };
    case 'blinds':
      return {
        animation: `${dir === 'horizontal' ? 'rpsTransBlindsH' : 'rpsTransBlindsV'} ${dur} ease-out both`,
      };
    case 'clock':
      return {
        animation: `${dir === 'left' ? 'rpsTransClockCCW' : 'rpsTransClockCW'} ${dur} linear both`,
      };
    case 'shape':
      return {
        animation: `${dir === 'out' ? 'rpsTransShapeDiamond' : 'rpsTransShapeCircle'} ${dur} ease-out both`,
      };
    case 'morph':
      return {
        animation: `${dir === 'out' ? 'rpsTransMorphFlow' : 'rpsTransMorph'} ${dur} cubic-bezier(0.16, 1, 0.3, 1) both`,
      };
    case 'zoom':
      return {
        animation: `${dir === 'out' ? 'rpsTransZoomOutEnter' : 'rpsTransZoomInEnter'} ${dur} cubic-bezier(0.16, 1, 0.3, 1) both`,
      };
    default:
      return {};
  }
}

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  try {
    if (!sharedAudioCtx) {
      sharedAudioCtx = new Ctor();
    }
    if (sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume().catch(() => {});
    }
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

export function playTransitionSound(sound?: TransitionSound): void {
  if (!sound || sound === 'none') return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const tone = (freq: number, start: number, dur: number, type: OscillatorType = 'sine', peak = 0.08) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + dur + 0.02);
  };

  try {
    switch (sound) {
      case 'chime':
        tone(784, now, 0.25, 'sine', 0.07);
        tone(1046.5, now + 0.09, 0.32, 'sine', 0.07);
        break;
      case 'click':
        tone(1200, now, 0.04, 'triangle', 0.09);
        break;
      case 'whoosh':
      case 'arrow': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(sound === 'arrow' ? 620 : 280, now);
        osc.frequency.exponentialRampToValueAtTime(sound === 'arrow' ? 220 : 720, now + 0.24);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.27);
        break;
      }
      case 'laser': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(1400, now);
        osc.frequency.exponentialRampToValueAtTime(260, now + 0.22);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.23);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.25);
        break;
      }
      case 'drumroll':
        for (let i = 0; i < 7; i++) {
          tone(130 + (i % 2) * 18, now + i * 0.055, 0.05, 'triangle', 0.06);
        }
        break;
      case 'applause': {
        for (let i = 0; i < 6; i++) {
          tone(420 + i * 95, now + i * 0.045, 0.14, 'triangle', 0.035);
        }
        break;
      }
    }
  } catch {
    // Audio playback can fail in headless environments; ignore cleanly.
  }
}
