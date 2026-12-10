import type React from 'react';
import {
  AnimationDirection,
  AnimationEasing,
  AnimationKind,
  AnimationTrigger,
  ChainedAnimation,
  ElementAnimation,
  SlideElement,
} from './types';

export type AnimationCategory = 'none' | 'entrance' | 'emphasis' | 'exit';

export interface AnimationPresetMeta {
  kind: AnimationKind;
  label: string;
  category: AnimationCategory;
  defaultDurationMs: number;
  defaultDirection?: AnimationDirection;
  directions: { id: AnimationDirection; label: string }[];
}

const DIRECTION_ENTRANCE_4: { id: AnimationDirection; label: string }[] = [
  { id: 'bottom', label: 'From Bottom' },
  { id: 'left', label: 'From Left' },
  { id: 'right', label: 'From Right' },
  { id: 'top', label: 'From Top' },
];

const DIRECTION_FLOAT_2: { id: AnimationDirection; label: string }[] = [
  { id: 'bottom', label: 'Float Up' },
  { id: 'top', label: 'Float Down' },
];

const DIRECTION_SPLIT_2: { id: AnimationDirection; label: string }[] = [
  { id: 'vertical', label: 'Vertical Out' },
  { id: 'horizontal', label: 'Horizontal Out' },
];

const DIRECTION_SPIN_2: { id: AnimationDirection; label: string }[] = [
  { id: 'right', label: 'Clockwise' },
  { id: 'left', label: 'Counterclockwise' },
];

export const ANIMATION_CATALOG: AnimationPresetMeta[] = [
  {
    kind: 'none',
    label: 'None',
    category: 'none',
    defaultDurationMs: 450,
    directions: [],
  },
  // Entrance
  {
    kind: 'appear',
    label: 'Appear',
    category: 'entrance',
    defaultDurationMs: 120,
    directions: [],
  },
  {
    kind: 'fade',
    label: 'Fade',
    category: 'entrance',
    defaultDurationMs: 500,
    directions: [],
  },
  {
    kind: 'fly_in',
    label: 'Fly In',
    category: 'entrance',
    defaultDurationMs: 500,
    defaultDirection: 'bottom',
    directions: DIRECTION_ENTRANCE_4,
  },
  {
    kind: 'float_in',
    label: 'Float In',
    category: 'entrance',
    defaultDurationMs: 800,
    defaultDirection: 'bottom',
    directions: DIRECTION_FLOAT_2,
  },
  {
    kind: 'split',
    label: 'Split',
    category: 'entrance',
    defaultDurationMs: 550,
    defaultDirection: 'vertical',
    directions: DIRECTION_SPLIT_2,
  },
  {
    kind: 'wipe',
    label: 'Wipe',
    category: 'entrance',
    defaultDurationMs: 550,
    defaultDirection: 'left',
    directions: DIRECTION_ENTRANCE_4,
  },
  {
    kind: 'zoom',
    label: 'Zoom',
    category: 'entrance',
    defaultDurationMs: 480,
    defaultDirection: 'center',
    directions: [{ id: 'center', label: 'Object Center' }],
  },
  {
    kind: 'bounce',
    label: 'Bounce',
    category: 'entrance',
    defaultDurationMs: 850,
    directions: [],
  },
  {
    kind: 'rotate',
    label: 'Rotate In',
    category: 'entrance',
    defaultDurationMs: 550,
    directions: [],
  },
  {
    kind: 'swivel',
    label: 'Swivel',
    category: 'entrance',
    defaultDurationMs: 700,
    directions: [],
  },
  // Emphasis
  {
    kind: 'pulse',
    label: 'Pulse',
    category: 'emphasis',
    defaultDurationMs: 650,
    directions: [],
  },
  {
    kind: 'spin',
    label: 'Spin',
    category: 'emphasis',
    defaultDurationMs: 900,
    defaultDirection: 'right',
    directions: DIRECTION_SPIN_2,
  },
  {
    kind: 'grow_shrink',
    label: 'Grow / Shrink',
    category: 'emphasis',
    defaultDurationMs: 750,
    directions: [],
  },
  {
    kind: 'teeter',
    label: 'Teeter',
    category: 'emphasis',
    defaultDurationMs: 650,
    directions: [],
  },
  // Exit
  {
    kind: 'fade_out',
    label: 'Fade Out',
    category: 'exit',
    defaultDurationMs: 500,
    directions: [],
  },
  {
    kind: 'fly_out',
    label: 'Fly Out',
    category: 'exit',
    defaultDurationMs: 500,
    defaultDirection: 'bottom',
    directions: DIRECTION_ENTRANCE_4,
  },
  {
    kind: 'zoom_out',
    label: 'Zoom Out',
    category: 'exit',
    defaultDurationMs: 480,
    directions: [],
  },
];

// Quick gallery matching top PowerPoint ribbon strip
export const QUICK_RIBBON_ANIMATIONS: AnimationKind[] = [
  'none',
  'appear',
  'fade',
  'fly_in',
  'float_in',
  'split',
];

export const EASING_OPTIONS: { id: AnimationEasing; label: string }[] = [
  { id: 'smooth', label: 'Smooth End' },
  { id: 'ease_out', label: 'Decelerate' },
  { id: 'ease_in', label: 'Accelerate' },
  { id: 'bounce', label: 'Overshoot' },
  { id: 'linear', label: 'Linear' },
];

export const TRIGGER_OPTIONS: { id: AnimationTrigger; label: string }[] = [
  { id: 'with_previous', label: 'With Previous' },
  { id: 'after_previous', label: 'After Previous' },
  { id: 'on_click', label: 'On Click' },
  { id: 'on_element_click', label: 'On Self Click' },
];

export function getAnimationPreset(kind: AnimationKind | undefined): AnimationPresetMeta {
  if (kind === 'fly_in_left') {
    return {
      kind: 'fly_in_left',
      label: 'Fly In (Left)',
      category: 'entrance',
      defaultDurationMs: 500,
      defaultDirection: 'left',
      directions: DIRECTION_ENTRANCE_4,
    };
  }
  if (kind === 'fly_in_up') {
    return {
      kind: 'fly_in_up',
      label: 'Fly In (Up)',
      category: 'entrance',
      defaultDurationMs: 500,
      defaultDirection: 'bottom',
      directions: DIRECTION_ENTRANCE_4,
    };
  }
  return ANIMATION_CATALOG.find((item) => item.kind === kind) ?? ANIMATION_CATALOG[0];
}

export function getAnimationCategory(kind: AnimationKind | undefined): AnimationCategory {
  return getAnimationPreset(kind).category;
}

export function normalizeDirection(kind: AnimationKind, rawDir?: AnimationDirection): AnimationDirection | undefined {
  if (kind === 'fly_in_left') return rawDir ?? 'left';
  if (kind === 'fly_in_up') return rawDir ?? 'bottom';
  const preset = getAnimationPreset(kind);
  if (preset.directions.length === 0) return undefined;
  if (rawDir && preset.directions.some((d) => d.id === rawDir)) return rawDir;
  return preset.defaultDirection ?? preset.directions[0].id;
}

export function resolveKeyframeName(kind: AnimationKind, direction?: AnimationDirection): string | null {
  if (kind === 'none') return null;
  const dir = normalizeDirection(kind, direction);

  switch (kind) {
    case 'appear':
      return 'rpsAppear';
    case 'fade':
      return 'rpsFadeIn';
    case 'fly_in_left':
      return dir === 'right'
        ? 'rpsFlyInRight'
        : dir === 'top'
          ? 'rpsFlyInDown'
          : dir === 'bottom'
            ? 'rpsFlyInUp'
            : 'rpsFlyInLeft';
    case 'fly_in_up':
    case 'fly_in':
      return dir === 'left'
        ? 'rpsFlyInLeft'
        : dir === 'right'
          ? 'rpsFlyInRight'
          : dir === 'top'
            ? 'rpsFlyInDown'
            : 'rpsFlyInUp';
    case 'float_in':
      return dir === 'top' ? 'rpsFloatInDown' : 'rpsFloatInUp';
    case 'split':
      return dir === 'horizontal' ? 'rpsSplitH' : 'rpsSplitIn';
    case 'wipe':
      return dir === 'right'
        ? 'rpsWipeLeft'
        : dir === 'top'
          ? 'rpsWipeDown'
          : dir === 'bottom'
            ? 'rpsWipeUp'
            : 'rpsWipeRight';
    case 'zoom':
      return 'rpsZoomIn';
    case 'bounce':
      return 'rpsBounceIn';
    case 'rotate':
      return 'rpsRotateIn';
    case 'swivel':
      return 'rpsSwivelIn';
    case 'pulse':
      return 'rpsPulse';
    case 'spin':
      return dir === 'left' ? 'rpsSpinCCW' : 'rpsSpinCW';
    case 'grow_shrink':
      return 'rpsGrowShrink';
    case 'teeter':
      return 'rpsTeeter';
    case 'fade_out':
      return 'rpsFadeOut';
    case 'fly_out':
      return dir === 'left'
        ? 'rpsFlyOutLeft'
        : dir === 'right'
          ? 'rpsFlyOutRight'
          : dir === 'top'
            ? 'rpsFlyOutUp'
            : 'rpsFlyOutDown';
    case 'zoom_out':
      return 'rpsZoomOut';
    default:
      return null;
  }
}

export function resolveTimingFunction(easing?: AnimationEasing): string {
  switch (easing) {
    case 'linear':
      return 'linear';
    case 'ease_in':
      return 'cubic-bezier(0.4, 0, 1, 1)';
    case 'ease_out':
      return 'cubic-bezier(0, 0, 0.2, 1)';
    case 'bounce':
      return 'cubic-bezier(0.34, 1.56, 0.64, 1)';
    case 'smooth':
    default:
      return 'cubic-bezier(0.16, 1, 0.3, 1)';
  }
}

export interface ScheduledAnimationCue {
  elementId: string;
  orderIndex: number;
  clickStep: number;
  effectiveDelayMs: number;
  durationMs: number;
  trigger: AnimationTrigger;
  isElementClickTrigger: boolean;
}

export function computeSlideAnimationSchedule(elements: SlideElement[]): {
  byElementId: Record<string, ScheduledAnimationCue>;
  ordered: ScheduledAnimationCue[];
  totalClickSteps: number;
} {
  const animated = [...elements]
    .filter((el) => el.animation && el.animation.kind !== 'none')
    .sort((a, b) => (a.animation?.order ?? 1) - (b.animation?.order ?? 1) || a.zIndex - b.zIndex);

  const byElementId: Record<string, ScheduledAnimationCue> = {};
  const ordered: ScheduledAnimationCue[] = [];
  let currentClickStep = 0;
  let lastFinishInStepMs = 0;

  animated.forEach((el, idx) => {
    const anim = el.animation!;
    const trigger: AnimationTrigger = anim.trigger ?? 'with_previous';
    const isElementClickTrigger = trigger === 'on_element_click';

    if (trigger === 'on_click') {
      currentClickStep += 1;
      lastFinishInStepMs = 0;
    }

    const baseDelay = Math.max(0, anim.delayMs || 0);
    const effectiveDelayMs =
      trigger === 'after_previous' ? lastFinishInStepMs + baseDelay : baseDelay;
    const durationMs = Math.max(80, anim.durationMs || 450);

    if (!isElementClickTrigger) {
      lastFinishInStepMs = Math.max(lastFinishInStepMs, effectiveDelayMs + durationMs);
    }

    const cue: ScheduledAnimationCue = {
      elementId: el.id,
      orderIndex: idx + 1,
      clickStep: isElementClickTrigger ? 0 : currentClickStep,
      effectiveDelayMs: isElementClickTrigger ? baseDelay : effectiveDelayMs,
      durationMs,
      trigger,
      isElementClickTrigger,
    };
    byElementId[el.id] = cue;
    ordered.push(cue);
  });

  return {
    byElementId,
    ordered,
    totalClickSteps: currentClickStep,
  };
}

function buildSingleCssAnimSegment(
  spec: Pick<ElementAnimation, 'kind' | 'durationMs' | 'delayMs' | 'direction' | 'easing' | 'repeatCount'>,
  delayOverrideMs?: number
): string | null {
  const keyframe = resolveKeyframeName(spec.kind, spec.direction);
  if (!keyframe) return null;
  const dur = Math.max(80, spec.durationMs || 450);
  const del = Math.max(0, delayOverrideMs ?? spec.delayMs ?? 0);
  const easing = resolveTimingFunction(spec.easing);
  const repeat =
    spec.repeatCount === 0
      ? 'infinite'
      : spec.repeatCount && spec.repeatCount > 1
        ? String(spec.repeatCount)
        : '1';
  return `${keyframe} ${dur}ms ${easing} ${del}ms ${repeat} both`;
}

export function resolveElementAnimationStyle(
  el: SlideElement,
  cue: ScheduledAnimationCue | undefined,
  options: {
    active: boolean;
    currentClickStep?: number;
    clickedElementIds?: Set<string>;
  }
): React.CSSProperties {
  if (!el.animation || el.animation.kind === 'none' || !options.active) {
    return {};
  }

  const category = getAnimationCategory(el.animation.kind);
  const trigger = cue?.trigger ?? el.animation.trigger ?? 'with_previous';

  // Wait for interactive triggers in Slideshow mode
  if (trigger === 'on_click' && typeof options.currentClickStep === 'number') {
    const neededStep = cue?.clickStep ?? 1;
    if (options.currentClickStep < neededStep) {
      if (category === 'entrance') {
        return { opacity: 0, pointerEvents: 'none' };
      }
      return {};
    }
  }

  if (trigger === 'on_element_click' && options.clickedElementIds) {
    if (!options.clickedElementIds.has(el.id)) {
      return category === 'entrance' ? { opacity: 0, cursor: 'pointer' } : { cursor: 'pointer' };
    }
  }

  // When a step just clicked open, compute relative delay from step start (0 for on_click root, else after_previous chain)
  const delayToUse =
    trigger === 'on_click' ? Math.max(0, el.animation.delayMs || 0) : cue?.effectiveDelayMs ?? el.animation.delayMs ?? 0;

  const segments: string[] = [];
  const primary = buildSingleCssAnimSegment(el.animation, delayToUse);
  if (primary) segments.push(primary);

  if (Array.isArray(el.animation.chained) && el.animation.chained.length > 0) {
    let cursorEndMs = delayToUse + Math.max(80, el.animation.durationMs || 450);
    for (const extra of el.animation.chained) {
      const extraTrigger = extra.trigger ?? 'after_previous';
      const extraDelay =
        extraTrigger === 'with_previous'
          ? delayToUse + Math.max(0, extra.delayMs || 0)
          : cursorEndMs + Math.max(0, extra.delayMs || 0);
      const seg = buildSingleCssAnimSegment(extra, extraDelay);
      if (seg) {
        segments.push(seg);
        cursorEndMs = extraDelay + Math.max(80, extra.durationMs || 450);
      }
    }
  }

  if (segments.length === 0) return {};
  return {
    animation: segments.join(', '),
  };
}

export function getNextAnimationOrder(elements: SlideElement[]): number {
  const maxOrder = elements.reduce(
    (max, item) => (item.animation && item.animation.kind !== 'none' ? Math.max(max, item.animation.order || 0) : max),
    0
  );
  return maxOrder + 1;
}

export function reorderElementAnimation(
  elements: SlideElement[],
  targetId: string,
  direction: 'earlier' | 'later'
): SlideElement[] {
  const ordered = [...elements]
    .filter((e) => e.animation && e.animation.kind !== 'none')
    .sort((a, b) => (a.animation?.order ?? 1) - (b.animation?.order ?? 1) || a.zIndex - b.zIndex);

  const idx = ordered.findIndex((e) => e.id === targetId);
  if (idx === -1) return elements;
  const swapIdx = direction === 'earlier' ? idx - 1 : idx + 1;
  if (swapIdx < 0 || swapIdx >= ordered.length) return elements;

  const swapped = [...ordered];
  [swapped[idx], swapped[swapIdx]] = [swapped[swapIdx], swapped[idx]];

  const orderById = new Map<string, number>();
  swapped.forEach((item, i) => orderById.set(item.id, i + 1));

  return elements.map((el) => {
    const nextOrder = orderById.get(el.id);
    if (!nextOrder || !el.animation) return el;
    return {
      ...el,
      animation: {
        ...el.animation,
        order: nextOrder,
      },
    };
  });
}

export function getElementReadableName(el: SlideElement): string {
  if (el.type === 'text') {
    const clean = el.text.replace(/\s+/g, ' ').trim();
    return clean ? clean.slice(0, 26) : 'Text Box';
  }
  if (el.type === 'shape') {
    return el.label?.trim() ? el.label.trim().slice(0, 24) : `Shape (${el.shapeKind})`;
  }
  if (el.type === 'image') {
    return el.alt?.trim() ? el.alt.trim().slice(0, 24) : 'Image';
  }
  if (el.type === 'chart') {
    return el.title?.trim() ? el.title.trim().slice(0, 24) : `Chart (${el.chartType})`;
  }
  if (el.type === 'table') return 'Table';
  if (el.type === 'equation') return 'Equation';
  if (el.type === 'media') return el.title?.trim() || `${el.mediaKind} clip`;
  return 'Object';
}

export function appendChainedAnimation(
  existing: ElementAnimation | undefined,
  nextKind: Exclude<AnimationKind, 'none'>,
  nextOrder: number
): ElementAnimation {
  const preset = getAnimationPreset(nextKind);
  if (!existing || existing.kind === 'none') {
    return {
      kind: nextKind,
      durationMs: preset.defaultDurationMs,
      delayMs: 0,
      order: nextOrder,
      direction: preset.defaultDirection,
      trigger: 'on_click',
      easing: 'smooth',
    };
  }
  const extra: ChainedAnimation = {
    kind: nextKind,
    durationMs: preset.defaultDurationMs,
    delayMs: 0,
    direction: preset.defaultDirection,
    trigger: 'after_previous',
    easing: 'smooth',
  };
  return {
    ...existing,
    chained: [...(existing.chained ?? []), extra],
  };
}
