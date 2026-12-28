import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  THREE_GROUND_Y,
  THREE_ROAD_Z,
  THREE_WATER_Y,
  buildThreeLibraryObject,
  disposeThreeObjectGroup,
  getAllowedAnimationsForKind,
  getThreeObjectMeta,
  suggestThreeObjectsForScene,
  validateThreeScenePlacement,
  type SceneThreeObject,
  type ThreeObjectAnimationKind,
  type ThreeObjectPlacement,
} from './threeObjectLibrary';

export {
  THREE_BUILDING_Z,
  THREE_GROUND_Y,
  THREE_OBJECT_ANIMATION_OPTIONS,
  THREE_OBJECT_CATALOG,
  THREE_OBJECT_CATEGORIES,
  THREE_OBJECT_PLACEMENT_LABELS,
  THREE_ROAD_Z,
  THREE_TREE_Z,
  THREE_WATER_Y,
  buildThreeLibraryObject,
  buildThreeScenarioForScene,
  createSceneThreeObject,
  disposeThreeObjectGroup,
  getAllowedAnimationsForKind,
  getPhysicalDefaultCoords,
  getThreeObjectMeta,
  inferThreeThemeFromText,
  recommendThreePresetForTheme,
  suggestThreeObjectsForScene,
  validateThreeScenePlacement,
  type SceneThreeObject,
  type ThreeObjectAnimationKind,
  type ThreeObjectCatalogItem,
  type ThreeObjectCategoryId,
  type ThreeObjectCategoryMeta,
  type ThreeObjectKind,
  type ThreeObjectPlacement,
  type ThreePlacementFix,
  type ThreeScenarioResult,
  type ThreeScenarioValidationResult,
  type ThreeThemeId,
} from './threeObjectLibrary';

export type ThreePhysicsPresetId =
  | 'auto'
  | 'none'
  | 'editorial_depth'
  | 'glass_cards_3d'
  | 'gravity_bounce'
  | 'spring_lattice'
  | 'quantum_orbit'
  | 'stick3d_arena'
  | 'lego_brick_world';

export interface ThreePhysicsPresetMeta {
  id: ThreePhysicsPresetId;
  labelAr: string;
  labelEn: string;
  descAr: string;
  descEn: string;
}

export const THREE_PHYSICS_PRESETS: ThreePhysicsPresetMeta[] = [
  {
    id: 'auto',
    labelAr: 'تلقائي ذكي حسب الاستوديو',
    labelEn: 'Auto (Match Studio)',
    descAr: 'يختار محرك Three.js والفيزياء الأنسب لنمط الفيديو.',
    descEn: 'Automatically picks the best Three.js 3D & physics rig for your studio.',
  },
  {
    id: 'editorial_depth',
    labelAr: 'أوبوس 3D · طبقات وظلال عميقة',
    labelEn: 'Opus 3D · Layered Depth & Shadows',
    descAr: 'ألواح زجاجية ثلاثية الأبعاد، حلقات جيروسكوب، وظلال ناعمة تبرز اختلاف الطبقات.',
    descEn: '3D floating glass planes, anodized rings & soft shadows separating depth tiers.',
  },
  {
    id: 'glass_cards_3d',
    labelAr: 'بطاقات 3D عائمة متعددة المستويات',
    labelEn: '3D Floating Glass Cards',
    descAr: 'بطاقات مائلة في الفراغ تتحرك بنوابض فيزيائية مع ظلال واقعية بين الطبقات.',
    descEn: 'Spring-suspended bevel glass cards at staggered Z-depths.',
  },
  {
    id: 'gravity_bounce',
    labelAr: 'فيزياء الجاذبية والارتداد (Rigid Body)',
    labelEn: 'Gravity Bounce Physics',
    descAr: 'أجسام ثلاثية الأبعاد تتساقط وترتد عن الأرضية باحتكاك ومرونة وانضغاط فيزيائي.',
    descEn: 'Rigid-body spheres and blocks with gravity, restitution bounce & squash.',
  },
  {
    id: 'spring_lattice',
    labelAr: 'نوابض وبندولات مترابطة',
    labelEn: 'Coupled Spring Lattice',
    descAr: 'شبكة أجسام معلقة بنوابض مخمّدة تتأرجح بتناغم فيزيائي ناعم.',
    descEn: 'Damped spring-mass crystal nodes with fluid coupled oscillation.',
  },
  {
    id: 'quantum_orbit',
    labelAr: 'مدارات وجيروسكوب 3D',
    labelEn: 'Quantum Orbit Gyroscope',
    descAr: 'حلقات مدارية معدنية وأجسام تدور بزخم زاوي في الفضاء الثلاثي الأبعاد.',
    descEn: 'Concentric metallic gimbal rings with orbital angular momentum.',
  },
  {
    id: 'stick3d_arena',
    labelAr: 'ستيك مان 3D · حلبة النيون والمؤثرات',
    labelEn: 'Stickman 3D · Neon Arena FX',
    descAr: 'حلقات طاقة دوارة وأعمدة ضوئية وشظايا مضيئة حول الشخصية الثلاثية الأبعاد.',
    descEn: 'Glowing energy rings, stage light pillars & hovering prisms around 3D actors.',
  },
  {
    id: 'lego_brick_world',
    labelAr: 'ليغو 3D · مكعبات ABS ترتد وتلتصق',
    labelEn: 'LEGO 3D · Snapping ABS Bricks',
    descAr: 'مكعبات ليغو لامعة بنقاط بارزة ترتد بفيزياء الجاذبية في استوديو مشرق.',
    descEn: 'Glossy stud-topped LEGO plastic bricks bouncing and tumbling with physics.',
  },
  {
    id: 'none',
    labelAr: 'بدون خلفية 3D (إيقاف)',
    labelEn: 'Off (2D Only)',
    descAr: 'إبقاء المشهد ثنائي الأبعاد فقط.',
    descEn: 'Disable Three.js 3D depth rig for this scene.',
  },
];

export type PhysicsBodyRole = 'card' | 'orb' | 'ring' | 'monolith' | 'crystal' | 'brick' | 'pillar';

export interface PhysicsBodyState {
  id: string;
  role: PhysicsBodyRole;
  pos: [number, number, number];
  vel: [number, number, number];
  rot: [number, number, number];
  scale: [number, number, number];
  squashY: number;
  energy: number;
  springExtension: number;
}

export interface PhysicsWorldSnapshot {
  preset: Exclude<ThreePhysicsPresetId, 'auto' | 'none'>;
  timeSec: number;
  camOffset: [number, number, number];
  camLookAt: [number, number, number];
  bodies: PhysicsBodyState[];
}

export interface ElevationShadowMetrics {
  zLayer: number;
  scaleMult: number;
  floatX: number;
  floatY: number;
  keyShadowDx: number;
  keyShadowDy: number;
  keyShadowBlur: number;
  keyShadowAlpha: number;
  ambientBlur: number;
  ambientAlpha: number;
  plateOffsetDx: number;
  plateOffsetDy: number;
  plateAlpha: number;
  rimAlpha: number;
}

export type StudioKindForThree =
  | 'stickman'
  | 'stickman_3d'
  | 'pixar_2d'
  | 'ghibli_2d'
  | 'lego_3d'
  | 'opus_motion'
  | 'journalist'
  | 'sonnet_styles';

export function resolveEffectiveThreePreset(
  preset: ThreePhysicsPresetId | undefined,
  studioMode: StudioKindForThree | undefined
): Exclude<ThreePhysicsPresetId, 'auto'> {
  if (preset === 'none') return 'none';
  if (preset && preset !== 'auto') return preset;
  if (studioMode === 'opus_motion' || studioMode === 'journalist' || studioMode === 'sonnet_styles') return 'editorial_depth';
  if (studioMode === 'stickman_3d') return 'stick3d_arena';
  if (studioMode === 'lego_3d') return 'lego_brick_world';
  if (studioMode === 'pixar_2d') return 'gravity_bounce';
  if (studioMode === 'ghibli_2d') return 'spring_lattice';
  return 'quantum_orbit';
}

function hashSeed(seedInput: string | number): number {
  if (typeof seedInput === 'number') return (Math.abs(Math.floor(seedInput)) || 17) >>> 0;
  let h = 2166136261;
  for (let i = 0; i < seedInput.length; i++) {
    h ^= seedInput.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededRand(seed: number, index: number): number {
  let x = (seed ^ Math.imul(index + 1, 0x9e3779b1)) >>> 0;
  x ^= x >>> 16;
  x = Math.imul(x, 0x85ebca6b) >>> 0;
  x ^= x >>> 13;
  x = Math.imul(x, 0xc2b2ae35) >>> 0;
  x ^= x >>> 16;
  return (x >>> 0) / 4294967295;
}

interface InternalSimBody {
  id: string;
  role: PhysicsBodyRole;
  anchor: [number, number, number];
  pos: [number, number, number];
  vel: [number, number, number];
  rot: [number, number, number];
  angVel: [number, number, number];
  baseScale: [number, number, number];
  radius: number;
  stiffness: number;
  damping: number;
  restitution: number;
  phase: number;
  squashY: number;
  energy: number;
}

/**
 * Deterministic semi-implicit Euler 60Hz rigid-body & spring-damper solver.
 * Evaluates identically for any `timeSec >= 0` so timeline scrubbing, PNG snapshots,
 * live preview, and MP4 video exports stay frame-exact.
 */
export function simulatePhysicsBodies(
  seedInput: string | number,
  timeSec: number,
  preset: Exclude<ThreePhysicsPresetId, 'auto' | 'none'>,
  intensity = 1
): PhysicsWorldSnapshot {
  const seed = hashSeed(seedInput);
  const t = Math.max(0, Math.min(36, Number.isFinite(timeSec) ? timeSec : 0));
  const clampedIntensity = Math.max(0.15, Math.min(1.5, intensity));

  const count = preset === 'editorial_depth' || preset === 'glass_cards_3d' ? 6 : 7;
  const bodies: InternalSimBody[] = [];

  for (let i = 0; i < count; i++) {
    const r0 = seededRand(seed, i * 11 + 1);
    const r1 = seededRand(seed, i * 11 + 2);
    const r2 = seededRand(seed, i * 11 + 3);
    const angle = (i / count) * Math.PI * 2 + r0 * 0.6;

    if (preset === 'gravity_bounce' || preset === 'lego_brick_world') {
      const isLego = preset === 'lego_brick_world';
      const spreadX = (i - (count - 1) / 2) * (isLego ? 1.25 : 1.15) + (r0 - 0.5) * 0.32;
      const depthZ = -1.6 - (i % 3) * 0.85;
      const dropH = 1.65 + (i % 3) * 0.72 + r1 * 0.4;
      bodies.push({
        id: `body_${i}`,
        role: isLego ? 'brick' : i % 2 === 0 ? 'orb' : 'monolith',
        anchor: [spreadX, -1.25, depthZ],
        pos: [spreadX, dropH, depthZ],
        vel: [(r0 - 0.5) * (isLego ? 0.38 : 0.55), -0.4 - r2 * 0.6, (r1 - 0.5) * 0.2],
        rot: [r0 * 1.1, r1 * 2.1, r2 * (isLego ? 0.5 : 0.8)],
        angVel: [(r1 - 0.5) * (isLego ? 1.2 : 1.8), (r2 - 0.5) * 1.9, (r0 - 0.5) * (isLego ? 0.9 : 1.4)],
        baseScale: isLego ? [0.76, 0.76, 0.76] : i % 2 === 0 ? [0.42, 0.42, 0.42] : [0.48, 0.48, 0.48],
        radius: isLego ? 0.36 : 0.38,
        stiffness: 0,
        damping: isLego ? 0.18 : 0.12,
        restitution: isLego ? 0.58 + (i % 3) * 0.05 : 0.74 + (i % 3) * 0.04,
        phase: i * 0.65,
        squashY: 1,
        energy: 0.4,
      });
    } else if (preset === 'stick3d_arena') {
      const isRing = i < 2;
      const isPillar = i >= 2 && i < 4;
      const side = i % 2 === 0 ? -1 : 1;
      const ax = isRing ? 0 : isPillar ? side * 3.15 : Math.cos(angle) * 2.4;
      const ay = isRing ? -0.35 + i * 1.15 : isPillar ? -0.1 : 0.55 + Math.sin(angle * 1.3) * 0.75;
      const az = isRing ? -2.4 - i * 0.6 : isPillar ? -2.6 : -1.7 + Math.sin(angle) * 0.8;
      bodies.push({
        id: `body_${i}`,
        role: isRing ? 'ring' : isPillar ? 'pillar' : 'crystal',
        anchor: [ax, ay, az],
        pos: [ax, ay + 0.6, az],
        vel: [0, 0, 0],
        rot: [isRing ? Math.PI * 0.38 : 0.15, i * 0.7, 0],
        angVel: isRing ? [0.18, 0.42 * (i === 0 ? 1 : -1), 0.1] : isPillar ? [0, 0.35 * side, 0] : [0.55, 0.8, 0.35],
        baseScale: isRing ? [1.75 + i * 0.55, 1.75 + i * 0.55, 1.75 + i * 0.55] : isPillar ? [0.85, 1.3, 0.85] : [0.42, 0.58, 0.42],
        radius: 0.35,
        stiffness: 16,
        damping: 3.4,
        restitution: 0.65,
        phase: i * 0.95,
        squashY: 1,
        energy: 0.6,
      });
    } else if (preset === 'editorial_depth' || preset === 'glass_cards_3d') {
      const zTier = i % 3;
      const xPos = (i % 2 === 0 ? -1 : 1) * (1.85 + zTier * 0.65) + (r0 - 0.5) * 0.45;
      const yPos = -0.85 + (i % 3) * 0.92 + (r1 - 0.5) * 0.3;
      const zPos = -2.8 + zTier * 1.05;
      bodies.push({
        id: `body_${i}`,
        role: i < 4 ? 'card' : i === 4 ? 'ring' : 'orb',
        anchor: [xPos, yPos, zPos],
        pos: [xPos, yPos + 1.4 + i * 0.25, zPos - 0.6],
        vel: [0, 0, 0],
        rot: [0.08 * (zTier - 1), (xPos > 0 ? -0.22 : 0.22), 0],
        angVel: [0.08, 0.14 * (i % 2 === 0 ? 1 : -1), 0.05],
        baseScale:
          i < 4
            ? [1.05 + zTier * 0.12, 0.72 + zTier * 0.08, 0.08]
            : i === 4
              ? [1.25, 1.25, 1.25]
              : [0.32, 0.32, 0.32],
        radius: 0.4,
        stiffness: 18 + zTier * 4.5,
        damping: 4.8 + zTier * 0.6,
        restitution: 0.6,
        phase: i * 1.05,
        squashY: 1,
        energy: 0.2,
      });
    } else if (preset === 'spring_lattice') {
      const ax = (i - (count - 1) / 2) * 0.98;
      const ay = 0.2 + Math.sin(i * 1.1) * 0.45;
      const az = -1.65 - (i % 2) * 0.9;
      bodies.push({
        id: `body_${i}`,
        role: 'crystal',
        anchor: [ax, ay, az],
        pos: [ax + (r0 - 0.5) * 0.3, ay + 1.35 * (i % 2 === 0 ? 1 : -0.6), az],
        vel: [0, (r1 - 0.5) * 1.4, 0],
        rot: [0.2, i * 0.5, 0],
        angVel: [0.22, 0.48, 0.18],
        baseScale: [0.38, 0.56, 0.38],
        radius: 0.35,
        stiffness: 14.5 + i * 1.8,
        damping: 1.45,
        restitution: 0.7,
        phase: i * 0.85,
        squashY: 1,
        energy: 0.35,
      });
    } else {
      // quantum_orbit
      const orbitR = 1.65 + (i % 3) * 0.75;
      const ax = Math.cos(angle) * orbitR;
      const ay = Math.sin(angle * 0.8) * 0.65;
      const az = -1.6 + Math.sin(angle) * 0.9;
      bodies.push({
        id: `body_${i}`,
        role: i < 2 ? 'ring' : 'orb',
        anchor: [ax, ay, az],
        pos: [ax, ay, az],
        vel: [0, 0, 0],
        rot: [r0 * 1.4, r1 * 1.4, r2 * 0.7],
        angVel: [0.35 + i * 0.08, 0.55 - i * 0.06, 0.25],
        baseScale: i < 2 ? [1.2 + i * 0.55, 1.2 + i * 0.55, 1.2 + i * 0.55] : [0.28, 0.28, 0.28],
        radius: 0.3,
        stiffness: 22,
        damping: 3.2,
        restitution: 0.7,
        phase: angle,
        squashY: 1,
        energy: 0.45,
      });
    }
  }

  const dt = 1 / 60;
  // Loop modulo 7.5s for gravity_bounce / lego_brick_world so continuous video loops keep fresh bounces
  const simTime = preset === 'gravity_bounce' || preset === 'lego_brick_world' ? t % 7.5 : Math.min(t, 16);
  const steps = Math.max(0, Math.round(simTime / dt));
  const floorY = -1.42;

  for (let s = 0; s < steps; s++) {
    const stepT = s * dt;
    for (let i = 0; i < bodies.length; i++) {
      const b = bodies[i];
      if (preset === 'gravity_bounce' || preset === 'lego_brick_world') {
        // Gravity + air drag + floor bounce with energy preservation pulse every cycle
        const gravity = -9.6 * clampedIntensity;
        b.vel[1] += gravity * dt;
        b.vel[0] *= 1 - 0.14 * dt;
        b.vel[2] *= 1 - 0.14 * dt;

        b.pos[0] += b.vel[0] * dt;
        b.pos[1] += b.vel[1] * dt;
        b.pos[2] += b.vel[2] * dt;

        // Horizontal containment bounds
        if (b.pos[0] > 3.6 || b.pos[0] < -3.6) {
          b.pos[0] = Math.max(-3.6, Math.min(3.6, b.pos[0]));
          b.vel[0] *= -0.82;
        }

        const minY = floorY + b.radius;
        if (b.pos[1] <= minY) {
          const impactSpeed = Math.abs(b.vel[1]);
          b.pos[1] = minY;
          b.vel[1] = Math.max(impactSpeed * b.restitution, impactSpeed < 0.6 ? 2.8 * clampedIntensity : 0);
          b.vel[0] += Math.sin(stepT * 2.1 + b.phase) * 0.25;
          b.squashY = Math.max(0.68, 1 - Math.min(0.32, impactSpeed * 0.045));
          b.energy = Math.min(1, 0.35 + impactSpeed * 0.12);
        } else {
          b.squashY += (1 - b.squashY) * Math.min(1, dt * 11);
          b.energy *= 1 - 1.8 * dt;
        }
      } else if (preset === 'quantum_orbit') {
        const orbitFreq = (0.48 + (i % 3) * 0.14) * clampedIntensity;
        const r = 1.65 + (i % 3) * 0.72;
        const theta = b.phase + stepT * orbitFreq;
        const targetX = i < 2 ? Math.sin(stepT * 0.35 + i) * 0.35 : Math.cos(theta) * r;
        const targetY = i < 2 ? Math.cos(stepT * 0.28 + i) * 0.22 : Math.sin(theta * 1.4) * 0.68;
        const targetZ = i < 2 ? -2.2 - i * 0.55 : -1.75 + Math.sin(theta) * 0.95;

        const ax = (targetX - b.pos[0]) * b.stiffness - b.vel[0] * b.damping;
        const ay = (targetY - b.pos[1]) * b.stiffness - b.vel[1] * b.damping;
        const az = (targetZ - b.pos[2]) * b.stiffness - b.vel[2] * b.damping;
        b.vel[0] += ax * dt;
        b.vel[1] += ay * dt;
        b.vel[2] += az * dt;
        b.pos[0] += b.vel[0] * dt;
        b.pos[1] += b.vel[1] * dt;
        b.pos[2] += b.vel[2] * dt;
        b.energy = Math.min(1, 0.25 + Math.hypot(b.vel[0], b.vel[1]) * 0.22);
      } else {
        // Spring-damper attraction to animated equilibrium anchor
        const waveX = Math.sin(stepT * 1.15 + b.phase) * 0.16 * clampedIntensity;
        const waveY = Math.cos(stepT * 1.55 + b.phase * 1.2) * (preset === 'spring_lattice' ? 0.34 : 0.18) * clampedIntensity;
        const waveZ = Math.sin(stepT * 0.9 + b.phase) * 0.14 * clampedIntensity;

        const tx = b.anchor[0] + waveX;
        const ty = b.anchor[1] + waveY;
        const tz = b.anchor[2] + waveZ;

        const fx = (tx - b.pos[0]) * b.stiffness - b.vel[0] * b.damping;
        const fy = (ty - b.pos[1]) * b.stiffness - b.vel[1] * b.damping;
        const fz = (tz - b.pos[2]) * b.stiffness - b.vel[2] * b.damping;

        b.vel[0] += fx * dt;
        b.vel[1] += fy * dt;
        b.vel[2] += fz * dt;
        b.pos[0] += b.vel[0] * dt;
        b.pos[1] += b.vel[1] * dt;
        b.pos[2] += b.vel[2] * dt;
        b.energy = Math.min(1, Math.hypot(b.vel[0], b.vel[1], b.vel[2]) * 0.3);
      }

      b.rot[0] += b.angVel[0] * dt * clampedIntensity;
      b.rot[1] += b.angVel[1] * dt * clampedIntensity;
      b.rot[2] += b.angVel[2] * dt * clampedIntensity;
    }
  }

  // Subtle physics-coupled camera drift calibrated so THREE_GROUND_Y (-1.42) sits right on the horizon ground band (zero floating!)
  const camOffset: [number, number, number] = [
    Math.sin(t * 0.45) * 0.16 * clampedIntensity,
    0.24 + Math.cos(t * 0.36) * 0.05 * clampedIntensity,
    5.45 - Math.sin(t * 0.22) * 0.12 * clampedIntensity,
  ];
  const camLookAt: [number, number, number] = [
    Math.sin(t * 0.3) * 0.06 * clampedIntensity,
    0.26,
    -1.2,
  ];

  return {
    preset,
    timeSec: t,
    camOffset,
    camLookAt,
    bodies: bodies.map((b) => ({
      id: b.id,
      role: b.role,
      pos: [b.pos[0], b.pos[1], b.pos[2]],
      vel: [b.vel[0], b.vel[1], b.vel[2]],
      rot: [b.rot[0], b.rot[1], b.rot[2]],
      scale: [
        b.baseScale[0] * (2 - b.squashY),
        b.baseScale[1] * b.squashY,
        b.baseScale[2] * (2 - b.squashY),
      ],
      squashY: b.squashY,
      energy: b.energy,
      springExtension: Math.hypot(
        b.pos[0] - b.anchor[0],
        b.pos[1] - b.anchor[1],
        b.pos[2] - b.anchor[2]
      ),
    })),
  };
}

/**
 * Computes multi-tier Z-layer depth, physics float, directional umbra drop shadow,
 * ambient shadow, and offset backdrop shadow plate so overlapping Claude Opus &
 * motion graphic layers look physically elevated at distinct planes.
 */
export function computePhysicsElevationShadow(opts: {
  zLayer?: number;
  timeSec: number;
  enterP: number;
  shadowDepth?: number;
  baseUnit: number;
  isDarkBackdrop?: boolean;
  seed?: number;
}): ElevationShadowMetrics {
  const zLayer = Math.max(0, Math.min(3, Math.round(opts.zLayer ?? 1)));
  const shadowStrength = Math.max(0, Math.min(1, opts.shadowDepth ?? 0.72));
  const enter = Math.max(0, Math.min(1, opts.enterP));
  const bu = opts.baseUnit;
  const phase = (opts.seed ?? 0) * 0.618 + zLayer * 1.37;

  // Higher zLayer gets crisper micro-float parallax & distinct scale lift
  const floatAmp = (0.8 + zLayer * 1.35) * enter;
  const floatX = Math.sin(opts.timeSec * 0.95 + phase) * floatAmp * bu;
  const floatY = Math.cos(opts.timeSec * 1.25 + phase) * floatAmp * 1.25 * bu;

  // Scale hierarchy: Tier 0 recessed (0.985), Tier 1 base (1.0), Tier 2 lifted (1.022), Tier 3 foreground HUD (1.045)
  const scaleMult = 0.985 + zLayer * 0.02;

  // Key directional shadow grows diagonally & softens with elevation tier
  const tierFactor = 0.45 + zLayer * 0.48;
  const keyShadowDx = (4 + zLayer * 7.5) * bu * shadowStrength;
  const keyShadowDy = (7 + zLayer * 11.5) * bu * shadowStrength;
  const keyShadowBlur = (12 + zLayer * 14) * bu * shadowStrength;
  const keyShadowAlpha = Math.min(0.62, (opts.isDarkBackdrop ? 0.34 : 0.16) * tierFactor * shadowStrength);

  const ambientBlur = (22 + zLayer * 18) * bu * shadowStrength;
  const ambientAlpha = Math.min(0.45, (opts.isDarkBackdrop ? 0.28 : 0.12) * tierFactor * shadowStrength);

  // Subtle solid offset backdrop plate makes stacked Opus cards clearly separable even at rest
  const plateOffsetDx = (3 + zLayer * 4.5) * bu * shadowStrength;
  const plateOffsetDy = (5 + zLayer * 6) * bu * shadowStrength;
  const plateAlpha = Math.min(0.48, (opts.isDarkBackdrop ? 0.32 : 0.13) * tierFactor * shadowStrength);
  const rimAlpha = Math.min(0.42, 0.12 + zLayer * 0.08);

  return {
    zLayer,
    scaleMult,
    floatX,
    floatY,
    keyShadowDx,
    keyShadowDy,
    keyShadowBlur,
    keyShadowAlpha,
    ambientBlur,
    ambientAlpha,
    plateOffsetDx,
    plateOffsetDy,
    plateAlpha,
    rimAlpha,
  };
}

// ============================================================================
// SINGLETON THREE.JS OFFSCREEN WEBGL VIDEO COMPOSITOR
// ============================================================================

interface ThreeCompositorState {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  pmremTarget: THREE.WebGLRenderTarget;
  keyLight: THREE.DirectionalLight;
  fillLight: THREE.HemisphereLight;
  rimLight: THREE.PointLight;
  floorMesh: THREE.Mesh;
  floorGlowMesh: THREE.Mesh;
  floorGlowTexture: THREE.CanvasTexture;
  terrainApronMesh: THREE.Mesh;
  terrainApronTexture: THREE.CanvasTexture;
  roadLaneMesh: THREE.Mesh;
  roadLaneTexture: THREE.CanvasTexture;
  waterSurfaceMesh: THREE.Mesh;
  waterSurfaceTexture: THREE.CanvasTexture;
  gridHelper: THREE.GridHelper;
  dustPoints: THREE.Points;
  dustTexture: THREE.CanvasTexture;
  contactShadowTexture: THREE.CanvasTexture;
  shadowGroup: THREE.Group;
  fog: THREE.FogExp2;
  heroGroup: THREE.Group;
  themedGroup: THREE.Group;
  themedVisuals: Array<{
    group: THREE.Group;
    shadowMesh: THREE.Mesh | null;
    wheels: THREE.Object3D[];
    spec: SceneThreeObject;
    animation: ThreeObjectAnimationKind;
    placement: ThreeObjectPlacement;
    bottomOffset: number;
  }>;
  bodyVisuals: Array<{
    group: THREE.Group;
    role: PhysicsBodyRole;
    coreMat: THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial;
    trimMat: THREE.MeshStandardMaterial;
  }>;
  springLines: THREE.Line[];
  activePreset: string;
  activeAccentHex: string;
  activeIsDark: boolean;
  activeThemedKey: string;
  isSoftwareGl: boolean;
  width: number;
  height: number;
}

let compositor: ThreeCompositorState | null = null;
let compositorFailed = false;

// Reusable module-scope scratch objects to avoid per-frame GC churn
const scratchColorA = new THREE.Color();
const scratchColorB = new THREE.Color();
const scratchColorDark = new THREE.Color('#0f172a');
const scratchColorLight = new THREE.Color('#faf8f5');
const scratchVecLook = new THREE.Vector3();

function detectSoftwareGl(gl: WebGLRenderingContext | WebGL2RenderingContext): boolean {
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (!ext) return false;
    const renderer = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '');
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(renderer);
  } catch {
    return false;
  }
}

function createRoundedCardGeometry(w: number, h: number, depth: number, radius: number): THREE.ExtrudeGeometry {
  const hw = w / 2;
  const hh = h / 2;
  const r = Math.min(radius, hw * 0.4, hh * 0.4);
  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.025,
    bevelSegments: 2,
    curveSegments: 8,
  });
  geo.center();
  return geo;
}

function buildCompositeBodyAssembly(
  role: PhysicsBodyRole,
  index: number,
  accentHex: string,
  isDark: boolean,
  castShadows: boolean
): {
  group: THREE.Group;
  coreMat: THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial;
  trimMat: THREE.MeshStandardMaterial;
} {
  const group = new THREE.Group();
  scratchColorA.set(accentHex || '#D97757');
  scratchColorB.copy(scratchColorA).lerp(isDark ? scratchColorLight : scratchColorDark, 0.25);

  const coreMat =
    role === 'card'
      ? new THREE.MeshPhysicalMaterial({
          color: isDark ? 0x1e293b : 0xfaf9f5,
          roughness: 0.22,
          metalness: 0.08,
          clearcoat: 0.85,
          clearcoatRoughness: 0.14,
          transparent: true,
          opacity: isDark ? 0.72 : 0.78,
        })
      : new THREE.MeshStandardMaterial({
          color: role === 'orb' ? scratchColorA.clone() : scratchColorB.clone(),
          roughness: role === 'orb' ? 0.2 : 0.42,
          metalness: role === 'ring' ? 0.86 : 0.34,
        });

  const trimMat = new THREE.MeshStandardMaterial({
    color: scratchColorA.clone(),
    roughness: 0.18,
    metalness: 0.82,
    emissive: scratchColorA.clone(),
    emissiveIntensity: isDark ? 0.24 : 0.08,
  });

  const darkAccentMat = new THREE.MeshStandardMaterial({
    color: isDark ? 0x0f172a : 0x334155,
    roughness: 0.68,
    metalness: 0.2,
  });

  if (role === 'card') {
    // 1) Main beveled glass/slate panel
    const panel = new THREE.Mesh(createRoundedCardGeometry(1.45, 1.0, 0.06, 0.14), coreMat);
    panel.castShadow = castShadows;
    panel.receiveShadow = castShadows;
    group.add(panel);

    // 2) Metallic accent header strip
    const header = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.08, 0.11), trimMat);
    header.position.set(0, 0.34, 0.02);
    header.castShadow = castShadows;
    group.add(header);

    // 3-4) Precision corner alignment pins
    const pinGeo = new THREE.CylinderGeometry(0.035, 0.035, 0.14, 12);
    pinGeo.rotateX(Math.PI / 2);
    const pinOffsets: Array<[number, number]> = [
      [-0.56, -0.34],
      [0.56, -0.34],
    ];
    for (const [px, py] of pinOffsets) {
      const pin = new THREE.Mesh(pinGeo, trimMat);
      pin.position.set(px, py, 0.02);
      group.add(pin);
    }

    // 5) Recessed miniature data bar inset
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.14, 0.09), darkAccentMat);
    bar.position.set(-0.08, 0.04, 0.02);
    group.add(bar);
  } else if (role === 'ring') {
    // Composite gyroscope ring with equatorial satellites
    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.045, 16, 48), trimMat);
    outerRing.castShadow = castShadows;
    group.add(outerRing);

    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.028, 12, 40), darkAccentMat);
    innerRing.rotation.x = Math.PI / 3;
    innerRing.castShadow = castShadows;
    group.add(innerRing);

    const hub = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), coreMat);
    hub.castShadow = castShadows;
    group.add(hub);

    const nodeGeo = new THREE.SphereGeometry(0.075, 16, 16);
    for (let n = 0; n < 3; n++) {
      const a = (n / 3) * Math.PI * 2;
      const sat = new THREE.Mesh(nodeGeo, trimMat);
      sat.position.set(Math.cos(a) * 0.92, Math.sin(a) * 0.92, 0);
      group.add(sat);
    }
  } else if (role === 'crystal') {
    // Multi-part suspended crystal lantern
    const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), coreMat);
    crystal.scale.set(0.85, 1.35, 0.85);
    crystal.castShadow = castShadows;
    group.add(crystal);

    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.04, 12, 28), trimMat);
    collar.rotation.x = Math.PI / 2;
    group.add(collar);

    const capTop = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.25, 6), darkAccentMat);
    capTop.position.y = 0.62;
    group.add(capTop);
  } else if (role === 'monolith') {
    // Chamfered block with embedded metallic collar & top dome
    const cube = new THREE.Mesh(createRoundedCardGeometry(0.74, 0.74, 0.74, 0.14), coreMat);
    cube.castShadow = castShadows;
    cube.receiveShadow = castShadows;
    group.add(cube);

    const band = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.12, 0.82), trimMat);
    band.castShadow = castShadows;
    group.add(band);

    const stud = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.16, 16), darkAccentMat);
    stud.position.y = 0.44;
    group.add(stud);
  } else if (role === 'brick') {
    // Classic glossy ABS 2x4 LEGO brick with 8 raised cylindrical studs & bevel rim
    const legoColors = [0xe11d48, 0xfacc15, 0x2563eb, 0x16a34a, 0xf97316, 0x06b6d4, 0x9333ea];
    const brickColor = legoColors[index % legoColors.length];
    const absMat = new THREE.MeshPhysicalMaterial({
      color: brickColor,
      roughness: 0.14,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });
    const base = new THREE.Mesh(createRoundedCardGeometry(1.18, 0.52, 0.64, 0.04), absMat);
    base.castShadow = castShadows;
    base.receiveShadow = castShadows;
    group.add(base);

    const studGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.14, 14);
    for (let gx = 0; gx < 4; gx++) {
      for (let gz = 0; gz < 2; gz++) {
        const stud = new THREE.Mesh(studGeo, absMat);
        stud.position.set(-0.42 + gx * 0.28, 0.31, -0.15 + gz * 0.3);
        stud.castShadow = castShadows;
        group.add(stud);
      }
    }
    // Crisp dark seam band along bottom edge for unmistakable brick read
    const seam = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.06, 0.6), darkAccentMat);
    seam.position.y = -0.25;
    group.add(seam);
  } else if (role === 'pillar') {
    // Glowing Stickman 3D Arena stage monolith with neon ribs & base ring
    const colBody = new THREE.Mesh(new THREE.BoxGeometry(0.46, 2.2, 0.46), darkAccentMat);
    colBody.castShadow = castShadows;
    colBody.receiveShadow = castShadows;
    group.add(colBody);

    for (let r = -1; r <= 1; r++) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.08, 0.5), trimMat);
      strip.position.y = r * 0.68;
      group.add(strip);
    }
    const crown = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), trimMat);
    crown.position.y = 1.4;
    group.add(crown);
  } else {
    // 'orb': Glossy physics sphere with equatorial metallic gyro ring & pole pins
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.44, 24, 24), coreMat);
    sphere.castShadow = castShadows;
    sphere.receiveShadow = castShadows;
    group.add(sphere);

    const eqRing = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.032, 12, 32), trimMat);
    eqRing.rotation.x = Math.PI * (0.35 + (index % 2) * 0.2);
    eqRing.castShadow = castShadows;
    group.add(eqRing);

    const coreCap = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 12), darkAccentMat);
    coreCap.position.y = 0.45;
    group.add(coreCap);
  }

  return { group, coreMat, trimMat };
}

function rebuildHeroRig(
  comp: ThreeCompositorState,
  preset: Exclude<ThreePhysicsPresetId, 'auto' | 'none'>,
  accentHex: string,
  isDark: boolean
) {
  while (comp.heroGroup.children.length > 0) {
    const ch = comp.heroGroup.children[0];
    comp.heroGroup.remove(ch);
  }
  comp.bodyVisuals = [];
  comp.springLines = [];

  const snapshot = simulatePhysicsBodies(17, 0, preset, 1);
  const castShadows = !comp.isSoftwareGl;

  snapshot.bodies.forEach((b, i) => {
    const built = buildCompositeBodyAssembly(b.role, i, accentHex, isDark, castShadows);
    comp.heroGroup.add(built.group);
    comp.bodyVisuals.push({ ...built, role: b.role });

    if (preset === 'spring_lattice' || preset === 'editorial_depth') {
      const pts = [new THREE.Vector3(b.pos[0], 3.2, b.pos[2]), new THREE.Vector3(b.pos[0], b.pos[1], b.pos[2])];
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const lineMat = new THREE.LineBasicMaterial({
        color: new THREE.Color(accentHex || '#D97757'),
        transparent: true,
        opacity: isDark ? 0.34 : 0.24,
      });
      const line = new THREE.Line(lineGeo, lineMat);
      comp.heroGroup.add(line);
      comp.springLines.push(line);
    }
  });

  // Update lighting, atmospheric fog, depth particles & floor contact glow for preset & dark/light mood
  comp.rimLight.color.set(accentHex || '#D97757');
  comp.rimLight.intensity = isDark ? 3.2 : 1.9;
  comp.keyLight.intensity = isDark ? 2.1 : 2.55;
  comp.fillLight.intensity = isDark ? 0.72 : 1.05;
  comp.fog.color.setHex(isDark ? 0x0b1120 : 0xf4f1eb);
  comp.fog.density = isDark ? 0.048 : 0.032;
  const glowMat = comp.floorGlowMesh.material as THREE.MeshBasicMaterial;
  glowMat.color.set(accentHex || (isDark ? '#38bdf8' : '#d97757'));
  glowMat.opacity = isDark ? 0.22 : 0.14;
  const dustMat = comp.dustPoints.material as THREE.PointsMaterial;
  dustMat.color.set(accentHex || (isDark ? '#e0f2fe' : '#f59e0b'));
  dustMat.opacity = isDark ? 0.56 : 0.34;
  comp.gridHelper.visible =
    preset === 'editorial_depth' || preset === 'quantum_orbit' || preset === 'stick3d_arena';
  (comp.floorMesh.material as THREE.ShadowMaterial).opacity =
    preset === 'lego_brick_world' ? 0.36 : isDark ? 0.42 : 0.28;
  const apronMat = comp.terrainApronMesh.material as THREE.MeshStandardMaterial;
  apronMat.color.setHex(
    preset === 'lego_brick_world' ? (isDark ? 0x1e293b : 0xdbeafe) : isDark ? 0x1e293b : 0xcbd5e1
  );
  apronMat.opacity = isDark ? 0.52 : 0.42;

  comp.activePreset = preset;
  comp.activeAccentHex = accentHex;
  comp.activeIsDark = isDark;
}

function getOrCreateCompositor(width: number, height: number): ThreeCompositorState | null {
  if (compositorFailed) return null;
  if (typeof document === 'undefined') return null;

  if (compositor) {
    if (compositor.width !== width || compositor.height !== height) {
      compositor.renderer.setSize(width, height, false);
      compositor.camera.aspect = width / Math.max(1, height);
      compositor.camera.updateProjectionMatrix();
      compositor.width = width;
      compositor.height = height;
    }
    return compositor;
  }

  try {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;

    const testGl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!testGl) {
      compositorFailed = true;
      return null;
    }
    const isSoftwareGl = detectSoftwareGl(testGl);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: !isSoftwareGl,
      preserveDrawingBuffer: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(1);
    renderer.setSize(width, height, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const pmremTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = pmremTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / Math.max(1, height), 0.1, 60);
    camera.position.set(0, 0.24, 5.45);

    // 4-point cinema studio lighting rig (key + hemisphere fill + accent point rim + cool back-rim separator)
    const keyLight = new THREE.DirectionalLight(0xfff6e5, 2.95);
    keyLight.position.set(3.8, 5.6, 4.4);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = isSoftwareGl ? 1024 : 2048;
    keyLight.shadow.mapSize.height = isSoftwareGl ? 1024 : 2048;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -5;
    keyLight.shadow.camera.right = 5;
    keyLight.shadow.camera.top = 5;
    keyLight.shadow.camera.bottom = -5;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const fillLight = new THREE.HemisphereLight(0xe0f2fe, 0x334155, 1.0);
    scene.add(fillLight);

    const backRim = new THREE.DirectionalLight(0xbae6fd, 1.2);
    backRim.position.set(-4.5, 4.0, -4.2);
    scene.add(backRim);

    const rimLight = new THREE.PointLight(0xd97757, 2.8, 20, 1.35);
    rimLight.position.set(-3.4, 2.4, -2.5);
    scene.add(rimLight);

    const fog = new THREE.FogExp2(0x0b1120, 0.036);
    scene.fog = fog;

    // Shadow-catching floor plane + visible faded stage ground terrace (keeps buildings visibly grounded!)
    const floorGeo = new THREE.PlaneGeometry(18, 14);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.ShadowMaterial({ opacity: 0.28 });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.position.set(0, THREE_GROUND_Y, -1.5);
    floorMesh.receiveShadow = !isSoftwareGl;
    scene.add(floorMesh);

    const apronCanvas = document.createElement('canvas');
    apronCanvas.width = 512;
    apronCanvas.height = 512;
    const apCtx = apronCanvas.getContext('2d');
    if (apCtx) {
      apCtx.clearRect(0, 0, 512, 512);
      const rad = apCtx.createRadialGradient(256, 256, 70, 256, 256, 250);
      rad.addColorStop(0, 'rgba(255,255,255,0.92)');
      rad.addColorStop(0.68, 'rgba(255,255,255,0.55)');
      rad.addColorStop(1, 'rgba(255,255,255,0)');
      apCtx.fillStyle = rad;
      apCtx.fillRect(0, 0, 512, 512);
      // Subtle architectural tile seams
      apCtx.strokeStyle = 'rgba(15, 23, 42, 0.14)';
      apCtx.lineWidth = 2;
      for (let g = 64; g < 512; g += 64) {
        apCtx.beginPath();
        apCtx.moveTo(0, g);
        apCtx.lineTo(512, g);
        apCtx.stroke();
      }
    }
    const terrainApronTexture = new THREE.CanvasTexture(apronCanvas);
    terrainApronTexture.colorSpace = THREE.SRGBColorSpace;
    const terrainApronGeo = new THREE.PlaneGeometry(13.5, 5.6);
    terrainApronGeo.rotateX(-Math.PI / 2);
    const terrainApronMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      alphaMap: terrainApronTexture,
      map: terrainApronTexture,
      transparent: true,
      opacity: 0.44,
      roughness: 0.88,
      metalness: 0.05,
      depthWrite: false,
    });
    const terrainApronMesh = new THREE.Mesh(terrainApronGeo, terrainApronMat);
    terrainApronMesh.position.set(0, THREE_GROUND_Y - 0.012, -2.55);
    terrainApronMesh.receiveShadow = !isSoftwareGl;
    scene.add(terrainApronMesh);

    // Procedural Asphalt Road Strip (auto-shown whenever vehicles appear in scene)
    const roadCanvas = document.createElement('canvas');
    roadCanvas.width = 512;
    roadCanvas.height = 128;
    const rdCtx = roadCanvas.getContext('2d');
    if (rdCtx) {
      rdCtx.fillStyle = '#1e293b';
      rdCtx.fillRect(0, 12, 512, 104);
      // Stone curbs top & bottom
      rdCtx.fillStyle = '#94a3b8';
      rdCtx.fillRect(0, 6, 512, 8);
      rdCtx.fillRect(0, 114, 512, 8);
      // White lane border lines
      rdCtx.fillStyle = 'rgba(248, 250, 252, 0.72)';
      rdCtx.fillRect(0, 20, 512, 3);
      rdCtx.fillRect(0, 105, 512, 3);
      // Dashed yellow/white road center line
      rdCtx.fillStyle = '#fde047';
      for (let rx = 14; rx < 512; rx += 56) {
        rdCtx.fillRect(rx, 61, 30, 6);
      }
    }
    const roadLaneTexture = new THREE.CanvasTexture(roadCanvas);
    roadLaneTexture.colorSpace = THREE.SRGBColorSpace;
    roadLaneTexture.wrapS = THREE.RepeatWrapping;
    roadLaneTexture.repeat.set(3, 1);
    const roadGeo = new THREE.PlaneGeometry(11.6, 0.96);
    roadGeo.rotateX(-Math.PI / 2);
    const roadMat = new THREE.MeshStandardMaterial({
      map: roadLaneTexture,
      roughness: 0.78,
      metalness: 0.08,
      transparent: true,
      opacity: 0.92,
    });
    const roadLaneMesh = new THREE.Mesh(roadGeo, roadMat);
    roadLaneMesh.position.set(0, THREE_GROUND_Y + 0.004, THREE_ROAD_Z);
    roadLaneMesh.visible = false;
    roadLaneMesh.receiveShadow = !isSoftwareGl;
    scene.add(roadLaneMesh);

    // Procedural Water Shimmer Surface (auto-shown whenever boats/submarines appear in scene)
    const waterCanvas = document.createElement('canvas');
    waterCanvas.width = 512;
    waterCanvas.height = 256;
    const wtCtx = waterCanvas.getContext('2d');
    if (wtCtx) {
      const wg = wtCtx.createLinearGradient(0, 0, 0, 256);
      wg.addColorStop(0, 'rgba(14, 116, 144, 0.45)');
      wg.addColorStop(0.5, 'rgba(2, 132, 199, 0.78)');
      wg.addColorStop(1, 'rgba(56, 189, 248, 0.42)');
      wtCtx.fillStyle = wg;
      wtCtx.fillRect(0, 0, 512, 256);
      wtCtx.strokeStyle = 'rgba(224, 242, 254, 0.42)';
      wtCtx.lineWidth = 2;
      for (let yw = 24; yw < 240; yw += 28) {
        wtCtx.beginPath();
        for (let xw = 0; xw <= 512; xw += 24) {
          const wy = yw + Math.sin(xw * 0.05 + yw) * 4;
          if (xw === 0) wtCtx.moveTo(xw, wy);
          else wtCtx.lineTo(xw, wy);
        }
        wtCtx.stroke();
      }
    }
    const waterSurfaceTexture = new THREE.CanvasTexture(waterCanvas);
    waterSurfaceTexture.colorSpace = THREE.SRGBColorSpace;
    const waterGeo = new THREE.PlaneGeometry(11.6, 1.85);
    waterGeo.rotateX(-Math.PI / 2);
    const waterMat = new THREE.MeshPhysicalMaterial({
      map: waterSurfaceTexture,
      roughness: 0.14,
      metalness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      transparent: true,
      opacity: 0.76,
    });
    const waterSurfaceMesh = new THREE.Mesh(waterGeo, waterMat);
    waterSurfaceMesh.position.set(0, THREE_WATER_Y - 0.015, -2.25);
    waterSurfaceMesh.visible = false;
    scene.add(waterSurfaceMesh);

    // Procedural radial glow texture for grounded contact ambience (zero external assets)
    const glowCanvas = document.createElement('canvas');
    glowCanvas.width = 256;
    glowCanvas.height = 256;
    const gCtx = glowCanvas.getContext('2d');
    if (gCtx) {
      const grad = gCtx.createRadialGradient(128, 128, 6, 128, 128, 126);
      grad.addColorStop(0, 'rgba(255,255,255,0.85)');
      grad.addColorStop(0.45, 'rgba(255,255,255,0.28)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      gCtx.fillStyle = grad;
      gCtx.fillRect(0, 0, 256, 256);
    }
    const floorGlowTexture = new THREE.CanvasTexture(glowCanvas);
    floorGlowTexture.colorSpace = THREE.SRGBColorSpace;
    const floorGlowGeo = new THREE.PlaneGeometry(11.5, 6.8);
    floorGlowGeo.rotateX(-Math.PI / 2);
    const floorGlowMat = new THREE.MeshBasicMaterial({
      map: floorGlowTexture,
      color: 0xd97757,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const floorGlowMesh = new THREE.Mesh(floorGlowGeo, floorGlowMat);
    floorGlowMesh.position.set(0, THREE_GROUND_Y - 0.018, -2.1);
    scene.add(floorGlowMesh);

    const gridHelper = new THREE.GridHelper(16, 18, 0x64748b, 0x475569);
    gridHelper.position.set(0, THREE_GROUND_Y - 0.024, -1.5);
    (gridHelper.material as THREE.Material).transparent = true;
    (gridHelper.material as THREE.Material).opacity = 0.15;
    scene.add(gridHelper);

    // Subtle 3D ambient depth dust/bokeh particles (deterministic Fibonacci-like distribution)
    const dustCanvas = document.createElement('canvas');
    dustCanvas.width = 64;
    dustCanvas.height = 64;
    const dCtx = dustCanvas.getContext('2d');
    if (dCtx) {
      const dg = dCtx.createRadialGradient(32, 32, 2, 32, 32, 30);
      dg.addColorStop(0, 'rgba(255,255,255,1)');
      dg.addColorStop(0.45, 'rgba(255,255,255,0.45)');
      dg.addColorStop(1, 'rgba(255,255,255,0)');
      dCtx.fillStyle = dg;
      dCtx.fillRect(0, 0, 64, 64);
    }
    const dustTexture = new THREE.CanvasTexture(dustCanvas);
    dustTexture.colorSpace = THREE.SRGBColorSpace;
    const dustCount = 72;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const r0 = seededRand(907, i * 3 + 1);
      const r1 = seededRand(907, i * 3 + 2);
      const r2 = seededRand(907, i * 3 + 3);
      dustPos[i * 3] = (r0 - 0.5) * 9.5;
      dustPos[i * 3 + 1] = -1.1 + r1 * 3.8;
      dustPos[i * 3 + 2] = -5.2 + r2 * 4.4;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 0.14,
      map: dustTexture,
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    const heroGroup = new THREE.Group();
    scene.add(heroGroup);

    const themedGroup = new THREE.Group();
    scene.add(themedGroup);

    compositor = {
      renderer,
      scene,
      camera,
      pmremTarget,
      keyLight,
      fillLight,
      rimLight,
      floorMesh,
      floorGlowMesh,
      floorGlowTexture,
      terrainApronMesh,
      terrainApronTexture,
      roadLaneMesh,
      roadLaneTexture,
      waterSurfaceMesh,
      waterSurfaceTexture,
      gridHelper,
      dustPoints,
      dustTexture,
      contactShadowTexture: (() => {
        const sc = document.createElement('canvas');
        sc.width = 128;
        sc.height = 128;
        const sctx = sc.getContext('2d');
        if (sctx) {
          const sg = sctx.createRadialGradient(64, 64, 6, 64, 64, 62);
          sg.addColorStop(0, 'rgba(2, 6, 23, 0.62)');
          sg.addColorStop(0.5, 'rgba(2, 6, 23, 0.24)');
          sg.addColorStop(1, 'rgba(2, 6, 23, 0)');
          sctx.fillStyle = sg;
          sctx.fillRect(0, 0, 128, 128);
        }
        const tex = new THREE.CanvasTexture(sc);
        tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      })(),
      shadowGroup: (() => {
        const sg = new THREE.Group();
        scene.add(sg);
        return sg;
      })(),
      fog,
      heroGroup,
      themedGroup,
      themedVisuals: [],
      bodyVisuals: [],
      springLines: [],
      activePreset: '',
      activeAccentHex: '',
      activeIsDark: false,
      activeThemedKey: '',
      isSoftwareGl,
      width,
      height,
    };

    return compositor;
  } catch {
    compositorFailed = true;
    return null;
  }
}

function rebuildThemedObjects(
  comp: ThreeCompositorState,
  objects: SceneThreeObject[],
  isDark: boolean,
  themedKey: string
) {
  while (comp.themedGroup.children.length > 0) {
    const ch = comp.themedGroup.children[0] as THREE.Group;
    comp.themedGroup.remove(ch);
    disposeThreeObjectGroup(ch);
  }
  while (comp.shadowGroup.children.length > 0) {
    const sh = comp.shadowGroup.children[0] as THREE.Mesh;
    comp.shadowGroup.remove(sh);
    if (sh.geometry) sh.geometry.dispose();
    if (sh.material) {
      if (Array.isArray(sh.material)) sh.material.forEach((m) => m.dispose());
      else sh.material.dispose();
    }
  }
  comp.themedVisuals = [];

  // Always run the Scenario Placement Validator before placing objects so nothing ever floats or jumps
  const validated = validateThreeScenePlacement(objects).objects;
  const castShadows = !comp.isSoftwareGl;

  validated.forEach((spec, idx) => {
    const meta = getThreeObjectMeta(spec.kind);
    const group = buildThreeLibraryObject(spec.kind, spec.color, isDark, castShadows);
    const scale = Math.max(0.25, Math.min(2.2, spec.scale || meta.defaultScale || 0.85));
    const placement: ThreeObjectPlacement = spec.placement || meta.placement;
    const allowedAnims = getAllowedAnimationsForKind(spec.kind);
    const animation: ThreeObjectAnimationKind = allowedAnims.includes(spec.animation)
      ? spec.animation
      : allowedAnims[0];
    const bottomOffset =
      typeof group.userData.bottomOffset === 'number' && Number.isFinite(group.userData.bottomOffset)
        ? group.userData.bottomOffset
        : 0;
    const initialY =
      placement === 'ground' || placement === 'road'
        ? THREE_GROUND_Y + bottomOffset * scale
        : placement === 'water'
          ? THREE_WATER_Y + bottomOffset * scale
          : placement === 'sky'
            ? Math.max(1.02, spec.y)
            : spec.y;

    group.position.set(spec.x, initialY, spec.z);
    group.scale.setScalar(scale);
    comp.themedGroup.add(group);

    // Collect wheel sub-groups for real velocity-synced wheel spin on vehicles
    const wheels: THREE.Object3D[] = [];
    group.traverse((child) => {
      if (child.name === 'wheel') wheels.push(child);
    });

    // Soft radial contact shadow disc grounded flush under every ground/road/water object
    let shadowMesh: THREE.Mesh | null = null;
    if (placement === 'ground' || placement === 'road' || placement === 'water') {
      const shGeo = new THREE.PlaneGeometry(placement === 'road' ? 1.55 : 1.32, placement === 'road' ? 0.78 : 0.96);
      shGeo.rotateX(-Math.PI / 2);
      const shMat = new THREE.MeshBasicMaterial({
        map: comp.contactShadowTexture,
        transparent: true,
        opacity: isDark ? 0.68 : 0.48,
        depthWrite: false,
      });
      shadowMesh = new THREE.Mesh(shGeo, shMat);
      shadowMesh.position.set(spec.x, (placement === 'water' ? THREE_WATER_Y : THREE_GROUND_Y) + 0.012, spec.z);
      shadowMesh.scale.setScalar(scale);
      comp.shadowGroup.add(shadowMesh);
    }

    comp.themedVisuals.push({
      group,
      shadowMesh,
      wheels,
      spec: { ...spec, y: initialY, phase: spec.phase ?? idx * 1.15 },
      animation,
      placement,
      bottomOffset,
    });
  });

  // Automatically reveal road asphalt strip when vehicles are in the scene, or shimmering water when boats are present
  const hasRoadObj = validated.some((o) => (o.placement || getThreeObjectMeta(o.kind).placement) === 'road');
  const hasWaterObj = validated.some((o) => (o.placement || getThreeObjectMeta(o.kind).placement) === 'water');
  const hasGroundObj = validated.some((o) => (o.placement || getThreeObjectMeta(o.kind).placement) === 'ground');
  comp.roadLaneMesh.visible = hasRoadObj;
  comp.waterSurfaceMesh.visible = hasWaterObj;
  comp.terrainApronMesh.visible = hasGroundObj || hasRoadObj;

  comp.activeThemedKey = themedKey;
}

/**
 * Renders the real Three.js WebGL 3D & Physics backdrop overlay onto a target 2D canvas.
 * Automatically displays story-matched or user-selected 3D library objects (no random shapes).
 * Gracefully returns `false` on headless/Node runtimes where WebGL is unavailable.
 */
export function renderThreeVideoBackdropOverlay(
  targetCtx: CanvasRenderingContext2D,
  opts: {
    width: number;
    height: number;
    timeSec: number;
    seed: string | number;
    preset: Exclude<ThreePhysicsPresetId, 'auto' | 'none'>;
    accentColor?: string;
    isDark?: boolean;
    intensity?: number;
    opacity?: number;
    threeObjects?: SceneThreeObject[];
    sceneText?: string;
    setting?: string;
    backgroundId?: string;
    studioMode?: StudioKindForThree;
  }
): boolean {
  const { width, height, timeSec, seed, preset } = opts;
  const accentHex = opts.accentColor || '#D97757';
  const isDark = Boolean(opts.isDark);
  const intensity = opts.intensity ?? 1;
  const opacity = opts.opacity ?? 0.88;

  // Match crisp HD resolution up to 1920px so fullscreen & 1080p MP4 stay razor-sharp
  const renderW = Math.max(320, Math.min(1920, Math.round(width)));
  const renderH = Math.max(240, Math.min(1920, Math.round(height)));
  const comp = getOrCreateCompositor(renderW, renderH);
  if (!comp) return false;

  if (
    comp.activePreset !== preset ||
    comp.activeAccentHex !== accentHex ||
    comp.activeIsDark !== isDark
  ) {
    rebuildHeroRig(comp, preset, accentHex, isDark);
  }

  // Resolve topic-matched or user-placed 3D objects (replaces random generic clutter)
  const resolvedObjects: SceneThreeObject[] =
    Array.isArray(opts.threeObjects) && opts.threeObjects.length > 0
      ? opts.threeObjects
      : suggestThreeObjectsForScene({
          text: opts.sceneText,
          setting: opts.setting,
          backgroundId: opts.backgroundId,
          studioMode: opts.studioMode,
          seed: String(seed),
        }).objects;

  const themedKey = `${isDark ? 1 : 0}|${resolvedObjects
    .map((o) => `${o.id}:${o.kind}:${o.color || ''}:${o.x.toFixed(2)}:${o.y.toFixed(2)}:${o.z.toFixed(2)}:${(o.scale || 1).toFixed(2)}:${o.animation}`)
    .join('|')}`;

  if (comp.activeThemedKey !== themedKey) {
    rebuildThemedObjects(comp, resolvedObjects, isDark, themedKey);
  }

  // Keep subtle physics ambient bodies hidden when themed 3D objects are present so the scene stays clean & relevant
  comp.heroGroup.visible = resolvedObjects.length === 0;
  if (comp.heroGroup.visible) {
    comp.roadLaneMesh.visible = false;
    comp.waterSurfaceMesh.visible = false;
    comp.terrainApronMesh.visible = true;
  }

  const snapshot = simulatePhysicsBodies(seed, timeSec, preset, intensity);
  comp.camera.position.set(snapshot.camOffset[0] * 0.72, snapshot.camOffset[1], snapshot.camOffset[2]);
  scratchVecLook.set(snapshot.camLookAt[0], snapshot.camLookAt[1], snapshot.camLookAt[2]);
  comp.camera.lookAt(scratchVecLook);

  // Subtle living cinema light drift & ambient depth dust rotation
  comp.rimLight.position.x = -3.2 + Math.sin(timeSec * 0.7) * 1.1;
  comp.rimLight.position.y = 2.3 + Math.cos(timeSec * 0.55) * 0.5;
  comp.dustPoints.rotation.y = timeSec * 0.032;
  comp.dustPoints.position.y = Math.sin(timeSec * 0.42) * 0.14;

  if (comp.heroGroup.visible) {
    for (let i = 0; i < snapshot.bodies.length && i < comp.bodyVisuals.length; i++) {
      const b = snapshot.bodies[i];
      const v = comp.bodyVisuals[i];
      v.group.position.set(b.pos[0], b.pos[1], b.pos[2]);
      v.group.rotation.set(b.rot[0], b.rot[1], b.rot[2]);
      v.group.scale.set(b.scale[0], b.scale[1], b.scale[2]);
      v.trimMat.emissiveIntensity = (isDark ? 0.28 : 0.12) + b.energy * 0.52;

      if (comp.springLines[i]) {
        const posAttr = comp.springLines[i].geometry.getAttribute('position') as THREE.BufferAttribute;
        posAttr.setXYZ(0, b.pos[0] * 0.85, 2.9, b.pos[2]);
        posAttr.setXYZ(1, b.pos[0], b.pos[1], b.pos[2]);
        posAttr.needsUpdate = true;
      }
    }
  }

  // Physically grounded, story-faithful animation for every themed/custom 3D object
  const clampedInt = Math.max(0.2, Math.min(1.5, intensity));
  for (let i = 0; i < comp.themedVisuals.length; i++) {
    const item = comp.themedVisuals[i];
    const s = item.spec;
    const ph = s.phase ?? i * 1.15;
    const baseScale = Math.max(0.25, Math.min(2.2, s.scale || 0.85));
    const isGroundOrRoad = item.placement === 'ground' || item.placement === 'road';
    const isWater = item.placement === 'water';
    const isSky = item.placement === 'sky';
    const groundedY = isGroundOrRoad
      ? THREE_GROUND_Y + item.bottomOffset * baseScale
      : isWater
        ? THREE_WATER_Y + item.bottomOffset * baseScale
        : isSky
          ? Math.max(0.85, s.y)
          : s.y;

    // Double-lock valid animation rules at render time (zero floating houses/trees, zero jumping cars!)
    const allowedAnims = getAllowedAnimationsForKind(s.kind);
    const anim: ThreeObjectAnimationKind = allowedAnims.includes(item.animation)
      ? item.animation
      : allowedAnims[0];

    if (anim === 'still') {
      item.group.position.set(s.x, groundedY, s.z);
      item.group.rotation.set(0, 0, 0);
      item.group.scale.setScalar(baseScale);
      if (item.shadowMesh) {
        item.shadowMesh.position.set(s.x, (isWater ? THREE_WATER_Y : THREE_GROUND_Y) + 0.015, s.z);
        item.shadowMesh.scale.setScalar(baseScale);
      }
    } else if (anim === 'sway') {
      // Bottom-center pivot sits strictly at min.y === 0 so roots NEVER lift while canopy sways gently!
      const tilt = Math.sin(timeSec * 1.1 * clampedInt + ph) * 0.048;
      item.group.position.set(s.x, groundedY, s.z);
      item.group.rotation.set(0, Math.sin(timeSec * 0.42 + ph) * 0.06, tilt);
      item.group.scale.setScalar(baseScale);
      if (item.shadowMesh) {
        item.shadowMesh.position.set(s.x, THREE_GROUND_Y + 0.015, s.z);
        item.shadowMesh.scale.setScalar(baseScale);
      }
    } else if (anim === 'drive') {
      // Silky-smooth road travel with ZERO vertical bouncing/jumping + real wheel spin synced to velocity!
      const span = 1.05 * clampedInt;
      const dx = Math.sin(timeSec * 0.68 * clampedInt + ph) * span;
      const vx = Math.cos(timeSec * 0.68 * clampedInt + ph);
      const clampedX = Math.max(-3.35, Math.min(3.35, s.x + dx));
      item.group.position.set(clampedX, groundedY, s.z);
      item.group.rotation.set(0, vx >= 0 ? 0.03 : Math.PI - 0.03, 0);
      item.group.scale.setScalar(baseScale);
      const wheelAngle = -Math.abs(dx) * 6.5 - timeSec * 4.2 * clampedInt;
      for (let wi = 0; wi < item.wheels.length; wi++) {
        item.wheels[wi].rotation.z = wheelAngle;
      }
      if (item.shadowMesh) {
        item.shadowMesh.position.set(clampedX, THREE_GROUND_Y + 0.015, s.z);
        item.shadowMesh.scale.setScalar(baseScale);
      }
    } else if (anim === 'sail') {
      // Boats/submarines gently rock and glide across the water surface
      const span = 0.52 * clampedInt;
      const dx = Math.sin(timeSec * 0.52 * clampedInt + ph) * span;
      const bob = Math.sin(timeSec * 1.4 + ph) * 0.036;
      const roll = Math.cos(timeSec * 1.4 + ph) * 0.048;
      const pitch = Math.sin(timeSec * 1.05 + ph) * 0.028;
      const nx = Math.max(-3.35, Math.min(3.35, s.x + dx));
      item.group.position.set(nx, groundedY + bob, s.z);
      item.group.rotation.set(pitch, Math.sin(timeSec * 0.4 + ph) * 0.12, roll);
      item.group.scale.setScalar(baseScale);
      if (item.shadowMesh) {
        item.shadowMesh.position.set(nx, THREE_WATER_Y + 0.015, s.z);
        item.shadowMesh.scale.setScalar(baseScale);
      }
    } else if (anim === 'fly') {
      // Clouds, airplanes, helicopters, drones & comets smoothly cross the upper sky
      const dx = Math.sin(timeSec * 0.45 * clampedInt + ph) * 1.05 * clampedInt;
      const dy = Math.sin(timeSec * 1.1 + ph) * 0.1;
      item.group.position.set(Math.max(-3.5, Math.min(3.5, s.x + dx)), Math.max(1.02, groundedY + dy), s.z);
      item.group.rotation.set(Math.sin(timeSec * 0.8 + ph) * 0.04, Math.cos(timeSec * 0.45 + ph) >= 0 ? 0.08 : -0.08, -Math.cos(timeSec * 0.45 + ph) * 0.05);
      item.group.scale.setScalar(baseScale);
    } else if (anim === 'spin') {
      const floatAmt = isGroundOrRoad ? 0 : Math.sin(timeSec * 1.2 + ph) * 0.08 * clampedInt;
      item.group.position.set(s.x, groundedY + floatAmt, s.z);
      item.group.rotation.set(isGroundOrRoad ? 0 : Math.sin(timeSec * 0.7 + ph) * 0.1, timeSec * 0.95 * clampedInt + ph, 0);
      item.group.scale.setScalar(baseScale);
      if (item.shadowMesh) {
        item.shadowMesh.position.set(s.x, (isWater ? THREE_WATER_Y : THREE_GROUND_Y) + 0.015, s.z);
        item.shadowMesh.scale.setScalar(baseScale);
      }
    } else if (anim === 'bounce') {
      // Realistic upward bounce strictly FROM the surface (only allowed on soccer_ball!)
      const bounce = Math.abs(Math.sin(timeSec * 2.35 * clampedInt + ph));
      const squash = bounce < 0.12 ? 0.9 + bounce * 0.8 : 1;
      item.group.position.set(s.x, groundedY + bounce * 0.42 * clampedInt, s.z);
      item.group.rotation.set(0, Math.sin(timeSec * 0.7 + ph) * 0.25, 0);
      item.group.scale.set(baseScale * (2 - squash), baseScale * squash, baseScale * (2 - squash));
      if (item.shadowMesh) {
        item.shadowMesh.position.set(s.x, THREE_GROUND_Y + 0.015, s.z);
        item.shadowMesh.scale.setScalar(baseScale * Math.max(0.55, 1 - bounce * 0.35));
      }
    } else if (anim === 'orbit') {
      const r = isGroundOrRoad ? 0.0 : 0.28 * clampedInt;
      item.group.position.set(
        s.x + Math.cos(timeSec * 1.15 + ph) * r,
        groundedY + (isGroundOrRoad ? 0 : Math.sin(timeSec * 1.65 + ph) * (r * 0.52)),
        s.z + Math.sin(timeSec * 1.15 + ph) * r
      );
      item.group.rotation.set(isGroundOrRoad ? 0 : 0.12, -timeSec * 0.85 + ph, isGroundOrRoad ? 0 : Math.sin(timeSec * 1.15 + ph) * 0.12);
      item.group.scale.setScalar(baseScale);
    } else {
      // 'hover' (reserved for space / float_fx / balloons)
      item.group.position.set(
        s.x + Math.sin(timeSec * 0.72 + ph) * 0.08 * clampedInt,
        groundedY + Math.sin(timeSec * 1.4 + ph) * 0.16 * clampedInt,
        s.z
      );
      item.group.rotation.set(
        Math.sin(timeSec * 0.65 + ph) * 0.06,
        Math.sin(timeSec * 0.5 + ph) * 0.26,
        Math.cos(timeSec * 0.55 + ph) * 0.04
      );
      item.group.scale.setScalar(baseScale);
    }
  }

  comp.renderer.render(comp.scene, comp.camera);

  try {
    targetCtx.save();
    targetCtx.imageSmoothingEnabled = true;
    targetCtx.imageSmoothingQuality = 'high';
    targetCtx.globalAlpha = Math.max(0.05, Math.min(1, opacity));
    targetCtx.drawImage(comp.renderer.domElement, 0, 0, width, height);
    targetCtx.restore();
    return true;
  } catch {
    return false;
  }
}

export function disposeThreeVideoCompositor(): void {
  if (!compositor) return;
  try {
    compositor.scene.traverse((obj) => {
      if ((obj as THREE.Mesh).geometry) {
        (obj as THREE.Mesh).geometry.dispose();
      }
      const mat = (obj as THREE.Mesh).material;
      if (Array.isArray(mat)) {
        mat.forEach((m) => m.dispose());
      } else if (mat) {
        mat.dispose();
      }
    });
    compositor.floorGlowTexture.dispose();
    compositor.terrainApronTexture.dispose();
    compositor.roadLaneTexture.dispose();
    compositor.waterSurfaceTexture.dispose();
    compositor.dustTexture.dispose();
    compositor.contactShadowTexture.dispose();
    compositor.pmremTarget.dispose();
    compositor.renderer.dispose();
  } catch {
    // ignore disposal edge cases
  }
  compositor = null;
}
