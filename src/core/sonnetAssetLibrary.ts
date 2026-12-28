import type {
  CameraMotionKind,
  MotionGraphicKind,
  MotionGraphicLayer,
  SceneTransitionKind,
  StickmanBackgroundId,
  StickmanMotionScene,
} from './stickmanMotionEngine';
import type { SonnetStyleBackgroundId } from './studioArtEngines';
import { SONNET_STYLE_BACKGROUNDS } from './studioArtEngines';

export type SonnetLibraryStyleId = 'motion_collage' | 'doodle_sketch' | 'motion_comics';
export type SonnetAssetKind = 'object' | 'character' | 'icon';

export interface SonnetAssetItem {
  id: string;
  style: SonnetLibraryStyleId;
  kind: SonnetAssetKind;
  titleAr: string;
  titleEn: string;
  categoryAr: string;
  categoryEn: string;
  tags: string[];
  accentColor: string;
  bgColor: string;
  isPortrait: boolean;
  dataUrl: string;
}

export interface SonnetLibraryBackground {
  id: SonnetStyleBackgroundId;
  style: SonnetLibraryStyleId;
  titleAr: string;
  titleEn: string;
  swatch: string;
  isDark: boolean;
  defaultStroke: string;
  defaultAccent: string;
}

export interface SonnetScenarioPreset {
  id: string;
  style: SonnetLibraryStyleId;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  categoryAr: string;
  categoryEn: string;
  tags: string[];
  bgId: SonnetStyleBackgroundId;
  accentColor: string;
  sceneCount: number;
  buildScenes: (isRtl?: boolean) => StickmanMotionScene[];
}

export interface SonnetScenePreset {
  id: string;
  style: SonnetLibraryStyleId;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  tags: string[];
  bgId: SonnetStyleBackgroundId;
  accentColor: string;
  buildScene: (isRtl?: boolean) => StickmanMotionScene;
}

let seqCounter = 1;
function nextId(prefix: string): string {
  seqCounter += 1;
  return `${prefix}_${seqCounter}_${Math.random().toString(36).slice(2, 6)}`;
}

function encodeSvg(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

// =====================================================================
// DISTINCT VECTOR GLYPHS FOR OBJECTS (40 unique shapes) & ICONS (30 unique shapes)
// =====================================================================

function renderObjectGlyph(shapeKey: string, fg: string, accent: string, alt: string): string {
  switch (shapeKey) {
    case 'magnifying_glass':
      return `<circle cx="94" cy="92" r="34" fill="${alt}" fill-opacity="0.28" stroke="${fg}" stroke-width="6"/><line x1="119" y1="117" x2="150" y2="148" stroke="${fg}" stroke-width="9" stroke-linecap="round"/><path d="M78 78 A22 22 0 0 1 106 74" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
    case 'newspaper':
      return `<rect x="48" y="48" width="104" height="106" rx="6" fill="#fefce8" stroke="${fg}" stroke-width="5"/><rect x="60" y="60" width="80" height="18" rx="2" fill="${accent}"/><rect x="60" y="88" width="38" height="30" rx="2" fill="${alt}"/><line x1="106" y1="92" x2="140" y2="92" stroke="${fg}" stroke-width="4"/><line x1="106" y1="104" x2="140" y2="104" stroke="${fg}" stroke-width="4"/><line x1="60" y1="130" x2="140" y2="130" stroke="${fg}" stroke-width="4"/><line x1="60" y1="142" x2="124" y2="142" stroke="${fg}" stroke-width="4"/>`;
    case 'camera_vintage':
      return `<rect x="44" y="68" width="112" height="76" rx="10" fill="${alt}" stroke="${fg}" stroke-width="5"/><rect x="70" y="54" width="36" height="16" rx="4" fill="${fg}"/><circle cx="100" cy="106" r="24" fill="#fff" stroke="${fg}" stroke-width="5"/><circle cx="100" cy="106" r="13" fill="${accent}"/><circle cx="136" cy="84" r="6" fill="#fef08a"/>`;
    case 'globe':
      return `<circle cx="100" cy="100" r="46" fill="${alt}" fill-opacity="0.35" stroke="${fg}" stroke-width="5"/><ellipse cx="100" cy="100" rx="20" ry="46" fill="none" stroke="${fg}" stroke-width="4"/><line x1="54" y1="100" x2="146" y2="100" stroke="${fg}" stroke-width="4"/><path d="M62 76 Q100 88 138 76" fill="none" stroke="${accent}" stroke-width="4"/><path d="M62 124 Q100 112 138 124" fill="none" stroke="${accent}" stroke-width="4"/>`;
    case 'briefcase':
      return `<rect x="44" y="72" width="112" height="74" rx="10" fill="${alt}" stroke="${fg}" stroke-width="5"/><path d="M80 72 V58 A8 8 0 0 1 88 50 H112 A8 8 0 0 1 120 58 V72" fill="none" stroke="${fg}" stroke-width="6"/><line x1="44" y1="102" x2="156" y2="102" stroke="${fg}" stroke-width="4"/><rect x="92" y="96" width="16" height="14" rx="3" fill="${accent}" stroke="${fg}" stroke-width="3"/>`;
    case 'book_open':
      return `<path d="M40 62 Q70 50 100 66 Q130 50 160 62 V140 Q130 128 100 144 Q70 128 40 140 Z" fill="#fffdf5" stroke="${fg}" stroke-width="5"/><line x1="100" y1="66" x2="100" y2="144" stroke="${fg}" stroke-width="4"/><line x1="54" y1="84" x2="88" y2="88" stroke="${accent}" stroke-width="4"/><line x1="54" y1="100" x2="88" y2="104" stroke="${fg}" stroke-width="3"/><line x1="112" y1="88" x2="146" y2="84" stroke="${accent}" stroke-width="4"/><line x1="112" y1="104" x2="146" y2="100" stroke="${fg}" stroke-width="3"/>`;
    case 'compass':
      return `<circle cx="100" cy="100" r="46" fill="#fffbeb" stroke="${fg}" stroke-width="6"/><polygon points="100,60 114,100 100,140 86,100" fill="${alt}" stroke="${fg}" stroke-width="3"/><polygon points="100,60 114,100 86,100" fill="${accent}"/><circle cx="100" cy="100" r="6" fill="${fg}"/>`;
    case 'clock':
      return `<circle cx="100" cy="102" r="44" fill="#fff" stroke="${fg}" stroke-width="6"/><line x1="100" y1="102" x2="100" y2="72" stroke="${fg}" stroke-width="6" stroke-linecap="round"/><line x1="100" y1="102" x2="124" y2="112" stroke="${accent}" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="102" r="5" fill="${fg}"/>`;
    case 'hourglass':
      return `<path d="M68 50 H132 L100 100 L132 150 H68 L100 100 Z" fill="#fef3c7" stroke="${fg}" stroke-width="5" stroke-linejoin="round"/><polygon points="82,140 118,140 100,116" fill="${accent}"/><line x1="60" y1="50" x2="140" y2="50" stroke="${fg}" stroke-width="7" stroke-linecap="round"/><line x1="60" y1="150" x2="140" y2="150" stroke="${fg}" stroke-width="7" stroke-linecap="round"/>`;
    case 'telescope':
      return `<g transform="rotate(-26 100 100)"><rect x="44" y="88" width="96" height="22" rx="4" fill="${alt}" stroke="${fg}" stroke-width="5"/><rect x="134" y="82" width="18" height="34" rx="4" fill="${accent}" stroke="${fg}" stroke-width="4"/></g><line x1="94" y1="112" x2="72" y2="156" stroke="${fg}" stroke-width="6" stroke-linecap="round"/><line x1="104" y1="112" x2="126" y2="156" stroke="${fg}" stroke-width="6" stroke-linecap="round"/>`;
    case 'microscope':
      return `<rect x="64" y="140" width="76" height="14" rx="4" fill="${fg}"/><path d="M116 140 Q142 108 118 76" fill="none" stroke="${fg}" stroke-width="8"/><rect x="78" y="54" width="22" height="54" rx="4" transform="rotate(18 89 81)" fill="${alt}" stroke="${fg}" stroke-width="4"/><rect x="62" y="114" width="44" height="8" rx="2" fill="${accent}"/>`;
    case 'rocket':
      return `<path d="M100 40 C124 68 124 106 116 128 H84 C76 106 76 68 100 40 Z" fill="#fff" stroke="${fg}" stroke-width="5"/><path d="M84 114 L64 134 L82 132 Z" fill="${accent}" stroke="${fg}" stroke-width="4"/><path d="M116 114 L136 134 L118 132 Z" fill="${accent}" stroke="${fg}" stroke-width="4"/><circle cx="100" cy="84" r="11" fill="${alt}" stroke="${fg}" stroke-width="4"/><polygon points="88,130 100,158 112,130" fill="#f97316"/>`;
    case 'satellite':
      return `<rect x="86" y="84" width="28" height="32" rx="4" fill="${alt}" stroke="${fg}" stroke-width="4"/><rect x="38" y="86" width="38" height="28" rx="3" fill="${accent}" stroke="${fg}" stroke-width="4"/><rect x="124" y="86" width="38" height="28" rx="3" fill="${accent}" stroke="${fg}" stroke-width="4"/><line x1="76" y1="100" x2="86" y2="100" stroke="${fg}" stroke-width="4"/><line x1="114" y1="100" x2="124" y2="100" stroke="${fg}" stroke-width="4"/><path d="M90 124 Q100 144 110 124" fill="none" stroke="${fg}" stroke-width="4"/>`;
    case 'map_pin':
      return `<path d="M100 42 C72 42 56 64 56 88 C56 122 100 156 100 156 C100 156 144 122 144 88 C144 64 128 42 100 42 Z" fill="${accent}" stroke="${fg}" stroke-width="5"/><circle cx="100" cy="86" r="16" fill="#fff" stroke="${fg}" stroke-width="4"/>`;
    case 'key_vintage':
      return `<circle cx="72" cy="100" r="24" fill="${alt}" stroke="${fg}" stroke-width="6"/><circle cx="72" cy="100" r="9" fill="#fff" stroke="${fg}" stroke-width="4"/><line x1="96" y1="100" x2="152" y2="100" stroke="${fg}" stroke-width="8" stroke-linecap="round"/><line x1="132" y1="100" x2="132" y2="120" stroke="${accent}" stroke-width="7" stroke-linecap="round"/><line x1="146" y1="100" x2="146" y2="116" stroke="${accent}" stroke-width="7" stroke-linecap="round"/>`;
    case 'lock_pad':
      return `<path d="M76 92 V70 A24 24 0 0 1 124 70 V92" fill="none" stroke="${fg}" stroke-width="8" stroke-linecap="round"/><rect x="58" y="88" width="84" height="62" rx="10" fill="${alt}" stroke="${fg}" stroke-width="5"/><circle cx="100" cy="116" r="9" fill="${accent}" stroke="${fg}" stroke-width="3"/><line x1="100" y1="125" x2="100" y2="138" stroke="${fg}" stroke-width="5" stroke-linecap="round"/>`;
    case 'megaphone':
      return `<polygon points="48,96 134,58 134,136 48,112" fill="${accent}" stroke="${fg}" stroke-width="5" stroke-linejoin="round"/><rect x="56" y="114" width="16" height="32" rx="4" transform="rotate(14 64 130)" fill="${alt}" stroke="${fg}" stroke-width="4"/><path d="M144 82 Q158 98 144 114" fill="none" stroke="${fg}" stroke-width="5" stroke-linecap="round"/>`;
    case 'trophy':
      return `<path d="M68 54 H132 V86 C132 108 118 122 100 122 C82 122 68 108 68 86 Z" fill="${accent}" stroke="${fg}" stroke-width="5"/><path d="M68 64 H50 C50 86 58 96 68 96" fill="none" stroke="${fg}" stroke-width="5"/><path d="M132 64 H150 C150 86 142 96 132 96" fill="none" stroke="${fg}" stroke-width="5"/><rect x="92" y="122" width="16" height="20" fill="${alt}" stroke="${fg}" stroke-width="4"/><rect x="70" y="140" width="60" height="14" rx="4" fill="${fg}"/>`;
    case 'crown':
      return `<polygon points="48,136 44,68 78,94 100,52 122,94 156,68 152,136" fill="${accent}" stroke="${fg}" stroke-width="5" stroke-linejoin="round"/><circle cx="100" cy="112" r="8" fill="#fff"/><rect x="46" y="132" width="108" height="16" rx="4" fill="${alt}" stroke="${fg}" stroke-width="4"/>`;
    case 'shield':
      return `<path d="M100 44 L148 62 V102 C148 130 126 148 100 160 C74 148 52 130 52 102 V62 Z" fill="${alt}" stroke="${fg}" stroke-width="5"/><path d="M100 54 V148" stroke="${accent}" stroke-width="5"/><path d="M64 96 H136" stroke="${accent}" stroke-width="5"/>`;
    case 'sword':
      return `<g transform="rotate(38 100 100)"><polygon points="92,38 100,26 108,38 108,118 92,118" fill="#e2e8f0" stroke="${fg}" stroke-width="4"/><rect x="72" y="116" width="56" height="12" rx="4" fill="${accent}" stroke="${fg}" stroke-width="4"/><rect x="94" y="128" width="12" height="32" rx="4" fill="${alt}" stroke="${fg}" stroke-width="4"/></g>`;
    case 'lightbulb':
      return `<path d="M100 42 C72 42 54 62 54 88 C54 106 66 116 74 128 H126 C134 116 146 106 146 88 C146 62 128 42 100 42 Z" fill="${accent}" stroke="${fg}" stroke-width="5"/><rect x="78" y="128" width="44" height="12" rx="4" fill="#cbd5e1" stroke="${fg}" stroke-width="4"/><rect x="84" y="142" width="32" height="10" rx="4" fill="${fg}"/><path d="M88 92 Q100 72 112 92" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
    case 'brain':
      return `<path d="M98 56 C76 52 60 66 62 84 C48 92 48 114 64 122 C66 142 86 148 98 136 Z" fill="${alt}" stroke="${fg}" stroke-width="5"/><path d="M102 56 C124 52 140 66 138 84 C152 92 152 114 136 122 C134 142 114 148 102 136 Z" fill="${accent}" stroke="${fg}" stroke-width="5"/><line x1="100" y1="54" x2="100" y2="140" stroke="${fg}" stroke-width="4"/>`;
    case 'gear':
      return `<circle cx="100" cy="100" r="30" fill="${alt}" stroke="${fg}" stroke-width="5"/><circle cx="100" cy="100" r="13" fill="#fff" stroke="${fg}" stroke-width="4"/>${[0, 45, 90, 135, 180, 225, 270, 315]
        .map(
          (a) =>
            `<rect x="92" y="48" width="16" height="22" rx="4" fill="${accent}" stroke="${fg}" stroke-width="4" transform="rotate(${a} 100 100)"/>`
        )
        .join('')}`;
    case 'chart_up':
      return `<rect x="46" y="114" width="22" height="36" rx="3" fill="${alt}" stroke="${fg}" stroke-width="4"/><rect x="78" y="96" width="22" height="54" rx="3" fill="${alt}" stroke="${fg}" stroke-width="4"/><rect x="110" y="74" width="22" height="76" rx="3" fill="${accent}" stroke="${fg}" stroke-width="4"/><path d="M46 98 L82 72 L106 82 L144 48" fill="none" stroke="${fg}" stroke-width="6" stroke-linecap="round"/><polygon points="148,44 132,48 144,62" fill="${fg}"/>`;
    case 'coin_stack':
      return `<ellipse cx="100" cy="134" rx="42" ry="14" fill="${accent}" stroke="${fg}" stroke-width="4"/><ellipse cx="100" cy="116" rx="42" ry="14" fill="#fde047" stroke="${fg}" stroke-width="4"/><ellipse cx="100" cy="98" rx="42" ry="14" fill="${accent}" stroke="${fg}" stroke-width="4"/><ellipse cx="100" cy="80" rx="42" ry="14" fill="#fef08a" stroke="${fg}" stroke-width="4"/><text x="100" y="86" font-size="20" font-weight="900" text-anchor="middle" fill="${fg}">$</text>`;
    case 'wallet':
      return `<rect x="42" y="64" width="116" height="78" rx="12" fill="${alt}" stroke="${fg}" stroke-width="5"/><rect x="112" y="90" width="48" height="26" rx="6" fill="${accent}" stroke="${fg}" stroke-width="4"/><circle cx="126" cy="103" r="5" fill="#fff"/>`;
    case 'laptop':
      return `<rect x="48" y="56" width="104" height="68" rx="6" fill="${alt}" stroke="${fg}" stroke-width="5"/><rect x="58" y="66" width="84" height="48" rx="2" fill="#0f172a"/><polyline points="68,98 84,82 98,92 124,72" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round"/><polygon points="34,132 166,132 156,148 44,148" fill="#cbd5e1" stroke="${fg}" stroke-width="4"/>`;
    case 'smartphone':
      return `<rect x="66" y="40" width="68" height="120" rx="12" fill="${fg}"/><rect x="74" y="54" width="52" height="86" rx="4" fill="#fff"/><rect x="82" y="66" width="36" height="24" rx="4" fill="${accent}"/><line x1="82" y1="102" x2="118" y2="102" stroke="${alt}" stroke-width="5"/><line x1="82" y1="116" x2="108" y2="116" stroke="${fg}" stroke-width="4"/><circle cx="100" cy="150" r="4" fill="#fff"/>`;
    case 'microphone':
      return `<rect x="80" y="44" width="40" height="66" rx="20" fill="${alt}" stroke="${fg}" stroke-width="5"/><line x1="82" y1="68" x2="118" y2="68" stroke="${fg}" stroke-width="3"/><line x1="82" y1="84" x2="118" y2="84" stroke="${fg}" stroke-width="3"/><path d="M64 88 A36 36 0 0 0 136 88" fill="none" stroke="${accent}" stroke-width="6" stroke-linecap="round"/><line x1="100" y1="124" x2="100" y2="152" stroke="${fg}" stroke-width="6"/><line x1="76" y1="152" x2="124" y2="152" stroke="${fg}" stroke-width="6" stroke-linecap="round"/>`;
    case 'bomb_comic':
      return `<circle cx="96" cy="108" r="40" fill="#18181b" stroke="${fg}" stroke-width="5"/><rect x="86" y="58" width="20" height="16" rx="3" fill="${alt}" stroke="${fg}" stroke-width="4"/><path d="M96 58 Q112 40 132 48" fill="none" stroke="#92400e" stroke-width="5"/><polygon points="136,36 140,48 152,50 142,58 144,70 134,62 122,68 126,56 118,48 130,48" fill="${accent}" stroke="${fg}" stroke-width="2"/>`;
    case 'lightning_bolt':
      return `<polygon points="112,38 58,108 98,108 86,162 146,88 106,88" fill="${accent}" stroke="${fg}" stroke-width="6" stroke-linejoin="round"/>`;
    case 'car_retro':
      return `<path d="M40 118 L56 84 H128 L152 104 L164 118 Z" fill="${accent}" stroke="${fg}" stroke-width="5" stroke-linejoin="round"/><rect x="66" y="90" width="28" height="20" rx="2" fill="#e0f2fe" stroke="${fg}" stroke-width="3"/><rect x="102" y="90" width="26" height="20" rx="2" fill="#e0f2fe" stroke="${fg}" stroke-width="3"/><circle cx="68" cy="128" r="15" fill="#1e293b" stroke="#fff" stroke-width="4"/><circle cx="132" cy="128" r="15" fill="#1e293b" stroke="#fff" stroke-width="4"/>`;
    case 'ship_anchor':
      return `<circle cx="100" cy="54" r="12" fill="none" stroke="${fg}" stroke-width="6"/><line x1="100" y1="66" x2="100" y2="146" stroke="${fg}" stroke-width="8"/><line x1="72" y1="88" x2="128" y2="88" stroke="${accent}" stroke-width="7" stroke-linecap="round"/><path d="M56 114 C56 146 100 156 100 156 C100 156 144 146 144 114" fill="none" stroke="${fg}" stroke-width="8" stroke-linecap="round"/>`;
    case 'castle_tower':
      return `<rect x="64" y="66" width="72" height="88" fill="${alt}" stroke="${fg}" stroke-width="5"/><rect x="56" y="50" width="18" height="20" fill="${alt}" stroke="${fg}" stroke-width="4"/><rect x="91" y="50" width="18" height="20" fill="${alt}" stroke="${fg}" stroke-width="4"/><rect x="126" y="50" width="18" height="20" fill="${alt}" stroke="${fg}" stroke-width="4"/><path d="M84 154 V120 A16 16 0 0 1 116 120 V154 Z" fill="${accent}" stroke="${fg}" stroke-width="4"/>`;
    case 'train_loco':
      return `<rect x="44" y="76" width="106" height="54" rx="6" fill="${accent}" stroke="${fg}" stroke-width="5"/><rect x="44" y="56" width="44" height="32" rx="4" fill="${alt}" stroke="${fg}" stroke-width="4"/><rect x="122" y="52" width="16" height="26" fill="${fg}"/><circle cx="70" cy="138" r="13" fill="#1e293b" stroke="#fff" stroke-width="4"/><circle cx="104" cy="138" r="13" fill="#1e293b" stroke="#fff" stroke-width="4"/><circle cx="136" cy="138" r="11" fill="#1e293b" stroke="#fff" stroke-width="4"/>`;
    case 'airplane':
      return `<g transform="rotate(-14 100 100)"><path d="M40 100 L150 96 Q168 100 150 108 L40 106 Z" fill="#fff" stroke="${fg}" stroke-width="5"/><polygon points="88,98 68,54 88,54 114,98" fill="${accent}" stroke="${fg}" stroke-width="4"/><polygon points="88,106 70,148 90,148 114,106" fill="${alt}" stroke="${fg}" stroke-width="4"/></g>`;
    case 'coffee_cup':
      return `<path d="M56 76 H132 V124 C132 142 118 152 94 152 C70 152 56 142 56 124 Z" fill="#fff" stroke="${fg}" stroke-width="5"/><path d="M132 88 H148 C158 88 158 118 132 118" fill="none" stroke="${fg}" stroke-width="6"/><path d="M80 62 Q74 48 84 40" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round"/><path d="M104 62 Q98 48 108 40" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>`;
    case 'gem_diamond':
      return `<polygon points="64,62 136,62 156,92 100,154 44,92" fill="${alt}" stroke="${fg}" stroke-width="5" stroke-linejoin="round"/><polyline points="44,92 156,92" fill="none" stroke="${fg}" stroke-width="4"/><polyline points="78,62 100,92 122,62" fill="none" stroke="#fff" stroke-width="4"/><polyline points="72,92 100,154 128,92" fill="none" stroke="${accent}" stroke-width="4"/>`;
    case 'film_clapper':
      return `<rect x="44" y="80" width="112" height="70" rx="6" fill="#18181b" stroke="${fg}" stroke-width="5"/><g transform="rotate(-12 44 80)"><rect x="44" y="56" width="112" height="24" rx="4" fill="#fff" stroke="${fg}" stroke-width="4"/><polygon points="56,56 72,56 62,80 46,80" fill="${accent}"/><polygon points="92,56 108,56 98,80 82,80" fill="${accent}"/><polygon points="128,56 144,56 134,80 118,80" fill="${accent}"/></g>`;
    default:
      return `<circle cx="100" cy="100" r="42" fill="${accent}" stroke="${fg}" stroke-width="5"/>`;
  }
}

function renderIconGlyph(shapeKey: string, fg: string, accent: string): string {
  switch (shapeKey) {
    case 'star':
      return `<polygon points="100,46 115,82 154,84 124,108 134,146 100,126 66,146 76,108 46,84 85,82" fill="${accent}" stroke="${fg}" stroke-width="5" stroke-linejoin="round"/>`;
    case 'heart':
      return `<path d="M100 148 C62 122 44 96 44 74 C44 54 60 44 76 44 C88 44 96 52 100 62 C104 52 112 44 124 44 C140 44 156 54 156 74 C156 96 138 122 100 148 Z" fill="${accent}" stroke="${fg}" stroke-width="5"/>`;
    case 'fire':
      return `<path d="M100 40 C124 68 144 84 144 114 C144 140 124 158 100 158 C76 158 56 140 56 114 C56 92 70 76 80 68 C78 86 90 88 94 76 C98 62 92 50 100 40 Z" fill="${accent}" stroke="${fg}" stroke-width="5"/><path d="M100 104 C112 116 118 124 118 134 C118 146 110 152 100 152 C90 152 82 146 82 134 C82 124 88 116 100 104 Z" fill="#fef08a"/>`;
    case 'bolt':
      return `<polygon points="114,42 62,108 98,108 86,158 142,90 104,90" fill="${accent}" stroke="${fg}" stroke-width="5" stroke-linejoin="round"/>`;
    case 'check':
      return `<circle cx="100" cy="100" r="48" fill="${accent}" stroke="${fg}" stroke-width="5"/><polyline points="72,102 92,122 132,78" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`;
    case 'cross':
      return `<circle cx="100" cy="100" r="48" fill="${accent}" stroke="${fg}" stroke-width="5"/><line x1="76" y1="76" x2="124" y2="124" stroke="#fff" stroke-width="11" stroke-linecap="round"/><line x1="124" y1="76" x2="76" y2="124" stroke="#fff" stroke-width="11" stroke-linecap="round"/>`;
    case 'alert':
      return `<polygon points="100,44 156,148 44,148" fill="${accent}" stroke="${fg}" stroke-width="6" stroke-linejoin="round"/><line x1="100" y1="80" x2="100" y2="116" stroke="${fg}" stroke-width="9" stroke-linecap="round"/><circle cx="100" cy="134" r="6" fill="${fg}"/>`;
    case 'question':
      return `<circle cx="100" cy="100" r="48" fill="${accent}" stroke="${fg}" stroke-width="5"/><path d="M84 82 C84 64 118 64 118 82 C118 96 100 98 100 112" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><circle cx="100" cy="130" r="6" fill="#fff"/>`;
    case 'arrow_up':
      return `<polygon points="100,44 148,98 118,98 118,154 82,154 82,98 52,98" fill="${accent}" stroke="${fg}" stroke-width="5" stroke-linejoin="round"/>`;
    case 'arrow_right':
      return `<polygon points="154,100 100,52 100,82 46,82 46,118 100,118 100,148" fill="${accent}" stroke="${fg}" stroke-width="5" stroke-linejoin="round"/>`;
    case 'target':
      return `<circle cx="100" cy="100" r="48" fill="#fff" stroke="${fg}" stroke-width="5"/><circle cx="100" cy="100" r="32" fill="${accent}" stroke="${fg}" stroke-width="4"/><circle cx="100" cy="100" r="15" fill="#fff" stroke="${fg}" stroke-width="4"/><circle cx="100" cy="100" r="6" fill="${fg}"/>`;
    case 'eye':
      return `<path d="M40 100 C58 64 142 64 160 100 C142 136 58 136 40 100 Z" fill="#fff" stroke="${fg}" stroke-width="6"/><circle cx="100" cy="100" r="22" fill="${accent}" stroke="${fg}" stroke-width="4"/><circle cx="100" cy="100" r="9" fill="${fg}"/>`;
    case 'idea':
      return `<circle cx="100" cy="88" r="34" fill="${accent}" stroke="${fg}" stroke-width="5"/><rect x="84" y="122" width="32" height="22" rx="4" fill="#cbd5e1" stroke="${fg}" stroke-width="4"/><line x1="100" y1="34" x2="100" y2="46" stroke="${fg}" stroke-width="5"/><line x1="50" y1="88" x2="38" y2="88" stroke="${fg}" stroke-width="5"/><line x1="150" y1="88" x2="162" y2="88" stroke="${fg}" stroke-width="5"/>`;
    case 'search':
      return `<circle cx="92" cy="92" r="32" fill="none" stroke="${accent}" stroke-width="9"/><circle cx="92" cy="92" r="32" fill="none" stroke="${fg}" stroke-width="4"/><line x1="116" y1="116" x2="148" y2="148" stroke="${fg}" stroke-width="10" stroke-linecap="round"/>`;
    case 'bell':
      return `<path d="M100 46 C74 46 62 68 62 96 V120 L48 136 H152 L138 120 V96 C138 68 126 46 100 46 Z" fill="${accent}" stroke="${fg}" stroke-width="5"/><circle cx="100" cy="146" r="10" fill="${fg}"/>`;
    case 'chat':
      return `<path d="M46 54 H154 V124 H96 L64 150 V124 H46 Z" fill="${accent}" stroke="${fg}" stroke-width="5" stroke-linejoin="round"/><circle cx="76" cy="90" r="6" fill="#fff"/><circle cx="100" cy="90" r="6" fill="#fff"/><circle cx="124" cy="90" r="6" fill="#fff"/>`;
    case 'play':
      return `<circle cx="100" cy="100" r="48" fill="${accent}" stroke="${fg}" stroke-width="5"/><polygon points="84,74 134,100 84,126" fill="#fff" stroke="${fg}" stroke-width="4" stroke-linejoin="round"/>`;
    case 'volume':
      return `<polygon points="50,84 78,84 112,56 112,144 78,116 50,116" fill="${accent}" stroke="${fg}" stroke-width="5" stroke-linejoin="round"/><path d="M126 78 Q144 100 126 122" fill="none" stroke="${fg}" stroke-width="6" stroke-linecap="round"/><path d="M138 62 Q164 100 138 138" fill="none" stroke="${fg}" stroke-width="5" stroke-linecap="round"/>`;
    case 'wifi':
      return `<path d="M46 78 Q100 32 154 78" fill="none" stroke="${accent}" stroke-width="9" stroke-linecap="round"/><path d="M64 102 Q100 68 136 102" fill="none" stroke="${fg}" stroke-width="8" stroke-linecap="round"/><path d="M82 124 Q100 106 118 124" fill="none" stroke="${accent}" stroke-width="7" stroke-linecap="round"/><circle cx="100" cy="144" r="8" fill="${fg}"/>`;
    case 'money':
      return `<circle cx="100" cy="100" r="48" fill="${accent}" stroke="${fg}" stroke-width="5"/><text x="100" y="118" font-size="60" font-weight="900" text-anchor="middle" fill="#fff" stroke="${fg}" stroke-width="2">$</text>`;
    case 'percent':
      return `<line x1="60" y1="142" x2="140" y2="58" stroke="${fg}" stroke-width="10" stroke-linecap="round"/><circle cx="68" cy="70" r="18" fill="${accent}" stroke="${fg}" stroke-width="5"/><circle cx="132" cy="130" r="18" fill="${accent}" stroke="${fg}" stroke-width="5"/>`;
    case 'calendar':
      return `<rect x="48" y="58" width="104" height="92" rx="10" fill="#fff" stroke="${fg}" stroke-width="5"/><rect x="48" y="58" width="104" height="28" rx="6" fill="${accent}" stroke="${fg}" stroke-width="5"/><line x1="74" y1="46" x2="74" y2="70" stroke="${fg}" stroke-width="7" stroke-linecap="round"/><line x1="126" y1="46" x2="126" y2="70" stroke="${fg}" stroke-width="7" stroke-linecap="round"/>`;
    case 'clock':
      return `<circle cx="100" cy="100" r="46" fill="#fff" stroke="${fg}" stroke-width="6"/><polyline points="100,66 100,100 128,116" fill="none" stroke="${accent}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
    case 'globe':
      return `<circle cx="100" cy="100" r="46" fill="${accent}" fill-opacity="0.3" stroke="${fg}" stroke-width="5"/><ellipse cx="100" cy="100" rx="22" ry="46" fill="none" stroke="${fg}" stroke-width="4"/><line x1="54" y1="100" x2="146" y2="100" stroke="${fg}" stroke-width="4"/>`;
    case 'home':
      return `<polygon points="100,44 156,92 140,92 140,152 60,152 60,92 44,92" fill="${accent}" stroke="${fg}" stroke-width="5" stroke-linejoin="round"/><rect x="86" y="112" width="28" height="40" rx="3" fill="#fff" stroke="${fg}" stroke-width="4"/>`;
    case 'user':
      return `<circle cx="100" cy="76" r="24" fill="${accent}" stroke="${fg}" stroke-width="5"/><path d="M52 152 C52 122 72 108 100 108 C128 108 148 122 148 152 Z" fill="${accent}" stroke="${fg}" stroke-width="5"/>`;
    case 'music':
      return `<path d="M84 128 V62 L144 48 V116" fill="none" stroke="${fg}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="70" cy="130" r="16" fill="${accent}" stroke="${fg}" stroke-width="4"/><circle cx="130" cy="118" r="16" fill="${accent}" stroke="${fg}" stroke-width="4"/>`;
    case 'mail':
      return `<rect x="44" y="62" width="112" height="78" rx="8" fill="#fff" stroke="${fg}" stroke-width="5"/><polyline points="44,66 100,108 156,66" fill="none" stroke="${accent}" stroke-width="6" stroke-linejoin="round"/>`;
    case 'bookmark':
      return `<path d="M66 44 H134 V156 L100 128 L66 156 Z" fill="${accent}" stroke="${fg}" stroke-width="5" stroke-linejoin="round"/>`;
    case 'leaf':
      return `<path d="M50 148 C50 76 106 46 152 46 C152 102 122 150 50 148 Z" fill="${accent}" stroke="${fg}" stroke-width="5"/><path d="M54 146 Q104 102 140 62" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
    default:
      return `<circle cx="100" cy="100" r="42" fill="${accent}" stroke="${fg}" stroke-width="5"/>`;
  }
}

// =====================================================================
// CHARACTER PORTRAIT BUILDER (Style-Authentic)
// =====================================================================

interface CharSpec {
  id: string;
  ar: string;
  en: string;
  catAr: string;
  catEn: string;
  skin: string;
  hair: string;
  shirt: string;
  accent: string;
  hairKind: 'short' | 'long' | 'bun' | 'curly' | 'bald' | 'spiky';
  accessory: 'none' | 'glasses' | 'hat' | 'cap' | 'headset' | 'mask' | 'tie' | 'crown' | 'hijab' | 'beard';
  expr: 'happy' | 'serious' | 'shock' | 'wink' | 'think';
  tags: string[];
}

function renderCharacterSvg(spec: CharSpec, style: SonnetLibraryStyleId): string {
  const fg = style === 'motion_comics' ? '#09090b' : '#1e293b';
  const strokeW = style === 'motion_comics' ? 5 : style === 'doodle_sketch' ? 3.5 : 4;
  const bg =
    style === 'motion_collage'
      ? '#f5efe1'
      : style === 'doodle_sketch'
        ? '#fefdf8'
        : '#1e1b4b';

  const frameDecor =
    style === 'motion_collage'
      ? `<rect x="10" y="10" width="180" height="180" rx="8" fill="${bg}" stroke="#78716c" stroke-width="2" transform="rotate(-1.5 100 100)"/>
         <rect x="64" y="2" width="72" height="18" fill="#fef08a" fill-opacity="0.82" transform="rotate(2 100 11)"/>
         <circle cx="100" cy="20" r="6" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>`
      : style === 'doodle_sketch'
        ? `<rect x="10" y="10" width="180" height="180" rx="18" fill="${bg}" stroke="${fg}" stroke-width="3.5" stroke-dasharray="10 6"/>
           <rect x="16" y="16" width="168" height="168" rx="14" fill="none" stroke="${spec.accent}" stroke-width="2" stroke-opacity="0.5"/>`
        : `<rect x="8" y="8" width="184" height="184" rx="12" fill="${bg}" stroke="#09090b" stroke-width="7"/>
           <polygon points="100,10 116,44 152,18 138,54 184,48 152,82 188,100 152,118 184,152 138,146 152,182 116,156 100,190 84,156 48,182 62,146 16,152 48,118 12,100 48,82 16,48 62,54 48,18 84,44" fill="${spec.accent}" fill-opacity="0.28"/>`;

  const hairBack =
    spec.accessory === 'hijab'
      ? `<path d="M56 104 C54 56 76 42 100 42 C124 42 146 56 144 104 L152 162 H48 Z" fill="${spec.shirt}" stroke="${fg}" stroke-width="${strokeW}"/>`
      : spec.hairKind === 'long'
        ? `<path d="M60 88 C58 46 80 38 100 38 C120 38 142 46 140 88 L146 146 H54 Z" fill="${spec.hair}" stroke="${fg}" stroke-width="${strokeW}"/>`
        : spec.hairKind === 'bun'
          ? `<circle cx="100" cy="44" r="18" fill="${spec.hair}" stroke="${fg}" stroke-width="${strokeW}"/>`
          : '';

  const hairTop =
    spec.accessory === 'hijab' || spec.hairKind === 'bald'
      ? ''
      : spec.hairKind === 'spiky'
        ? `<polygon points="62,84 68,54 84,64 100,40 116,64 132,54 138,84 128,74 72,74" fill="${spec.hair}" stroke="${fg}" stroke-width="${strokeW}" stroke-linejoin="round"/>`
        : spec.hairKind === 'curly'
          ? `<circle cx="72" cy="64" r="16" fill="${spec.hair}" stroke="${fg}" stroke-width="3"/><circle cx="100" cy="52" r="18" fill="${spec.hair}" stroke="${fg}" stroke-width="3"/><circle cx="128" cy="64" r="16" fill="${spec.hair}" stroke="${fg}" stroke-width="3"/>`
          : `<path d="M64 82 C62 46 138 46 136 82 C122 68 78 68 64 82 Z" fill="${spec.hair}" stroke="${fg}" stroke-width="${strokeW}"/>`;

  const mouth =
    spec.expr === 'happy'
      ? `<path d="M88 112 Q100 124 112 112" fill="none" stroke="${fg}" stroke-width="4" stroke-linecap="round"/>`
      : spec.expr === 'shock'
        ? `<ellipse cx="100" cy="116" rx="8" ry="10" fill="${fg}"/>`
        : spec.expr === 'serious'
          ? `<line x1="88" y1="115" x2="112" y2="115" stroke="${fg}" stroke-width="4" stroke-linecap="round"/>`
          : `<path d="M88 116 Q102 110 114 115" fill="none" stroke="${fg}" stroke-width="4" stroke-linecap="round"/>`;

  const eyes =
    spec.expr === 'wink'
      ? `<circle cx="86" cy="94" r="4.5" fill="${fg}"/><path d="M108 94 Q114 88 120 94" fill="none" stroke="${fg}" stroke-width="4" stroke-linecap="round"/>`
      : spec.expr === 'shock'
        ? `<circle cx="86" cy="93" r="6" fill="#fff" stroke="${fg}" stroke-width="3"/><circle cx="86" cy="93" r="2.5" fill="${fg}"/><circle cx="114" cy="93" r="6" fill="#fff" stroke="${fg}" stroke-width="3"/><circle cx="114" cy="93" r="2.5" fill="${fg}"/>`
        : `<circle cx="86" cy="94" r="4.5" fill="${fg}"/><circle cx="114" cy="94" r="4.5" fill="${fg}"/>`;

  const accessorySvg =
    spec.accessory === 'glasses'
      ? `<rect x="74" y="84" width="22" height="18" rx="4" fill="#fff" fill-opacity="0.25" stroke="${fg}" stroke-width="3.5"/><rect x="104" y="84" width="22" height="18" rx="4" fill="#fff" fill-opacity="0.25" stroke="${fg}" stroke-width="3.5"/><line x1="96" y1="92" x2="104" y2="92" stroke="${fg}" stroke-width="3.5"/>`
      : spec.accessory === 'cap'
        ? `<path d="M60 72 C62 42 138 42 140 72 Z" fill="${spec.accent}" stroke="${fg}" stroke-width="${strokeW}"/><path d="M56 72 H152 L146 78 H56 Z" fill="${fg}"/>`
        : spec.accessory === 'hat'
          ? `<rect x="68" y="34" width="64" height="32" rx="4" fill="#292524" stroke="${fg}" stroke-width="3.5"/><rect x="48" y="64" width="104" height="10" rx="4" fill="#292524" stroke="${fg}" stroke-width="3.5"/><rect x="68" y="54" width="64" height="8" fill="${spec.accent}"/>`
          : spec.accessory === 'headset'
            ? `<path d="M62 94 A38 38 0 0 1 138 94" fill="none" stroke="${fg}" stroke-width="6"/><rect x="52" y="86" width="14" height="24" rx="4" fill="${spec.accent}" stroke="${fg}" stroke-width="3"/><rect x="134" y="86" width="14" height="24" rx="4" fill="${spec.accent}" stroke="${fg}" stroke-width="3"/>`
            : spec.accessory === 'mask'
              ? `<rect x="66" y="82" width="68" height="22" rx="8" fill="${spec.accent}" stroke="${fg}" stroke-width="3.5"/><circle cx="86" cy="93" r="6" fill="#fff"/><circle cx="114" cy="93" r="6" fill="#fff"/>`
              : spec.accessory === 'crown'
                ? `<polygon points="68,60 66,34 86,48 100,28 114,48 134,34 132,60" fill="#facc15" stroke="${fg}" stroke-width="3.5" stroke-linejoin="round"/>`
                : spec.accessory === 'tie'
                  ? `<polygon points="94,142 106,142 110,174 100,184 90,174" fill="${spec.accent}" stroke="${fg}" stroke-width="3"/>`
                  : spec.accessory === 'beard'
                    ? `<path d="M68 106 C68 132 82 142 100 142 C118 142 132 132 132 106 L124 114 C118 122 82 122 76 114 Z" fill="${spec.hair}" stroke="${fg}" stroke-width="3"/>`
                    : '';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
    ${frameDecor}
    ${hairBack}
    <path d="M46 184 C48 142 72 134 100 134 C128 134 152 142 154 184 Z" fill="${spec.shirt}" stroke="${fg}" stroke-width="${strokeW}"/>
    <rect x="88" y="122" width="24" height="20" rx="6" fill="${spec.skin}" stroke="${fg}" stroke-width="${Math.max(2, strokeW - 1)}"/>
    <ellipse cx="100" cy="94" rx="34" ry="38" fill="${spec.skin}" stroke="${fg}" stroke-width="${strokeW}"/>
    ${hairTop}
    ${eyes}
    ${mouth}
    ${accessorySvg}
  </svg>`;
  return encodeSvg(svg);
}

// =====================================================================
// STYLE-AUTHENTIC OBJECT & ICON SVG WRAPPERS
// =====================================================================

function wrapStyledGraphicSvg(
  inner: string,
  style: SonnetLibraryStyleId,
  accent: string,
  bgColor: string,
  seedKey: string
): string {
  const rot = ((hashSeed(seedKey) % 5) - 2) * 1.1;
  if (style === 'motion_collage') {
    return encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
      <g transform="rotate(${rot.toFixed(1)} 100 100)">
        <rect x="14" y="14" width="172" height="172" rx="6" fill="#000" fill-opacity="0.18" transform="translate(5 7)"/>
        <rect x="14" y="14" width="172" height="172" rx="6" fill="${bgColor}" stroke="#57534e" stroke-width="2.5"/>
        <rect x="64" y="4" width="72" height="18" fill="#fef08a" fill-opacity="0.85" transform="rotate(-2 100 13)"/>
        ${inner}
        <circle cx="100" cy="22" r="5" fill="${accent}" stroke="#7f1d1d" stroke-width="1.5"/>
      </g>
    </svg>`);
  }
  if (style === 'doodle_sketch') {
    return encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
      <rect x="12" y="12" width="176" height="176" rx="22" fill="${bgColor}" stroke="#0f172a" stroke-width="3.5" stroke-dasharray="11 6"/>
      <rect x="20" y="20" width="160" height="160" rx="16" fill="none" stroke="${accent}" stroke-width="2.2" stroke-opacity="0.4"/>
      ${inner}
    </svg>`);
  }
  // motion_comics
  return encodeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
    <rect x="8" y="8" width="184" height="184" rx="10" fill="${bgColor}" stroke="#09090b" stroke-width="7"/>
    <circle cx="34" cy="34" r="5" fill="${accent}" fill-opacity="0.4"/>
    <circle cx="166" cy="34" r="5" fill="${accent}" fill-opacity="0.4"/>
    <circle cx="34" cy="166" r="5" fill="${accent}" fill-opacity="0.4"/>
    <circle cx="166" cy="166" r="5" fill="${accent}" fill-opacity="0.4"/>
    <polygon points="100,18 112,42 142,26 132,54 172,52 148,78 182,100 148,122 172,148 132,146 142,174 112,158 100,182 88,158 58,174 68,146 28,148 52,122 18,100 52,78 28,52 68,54 58,26 88,42" fill="${accent}" fill-opacity="0.22"/>
    ${inner}
  </svg>`);
}

// =====================================================================
// 1. BACKGROUNDS (18 across Collage / Doodle / Comic)
// =====================================================================

export const SONNET_LIBRARY_BACKGROUNDS: SonnetLibraryBackground[] = SONNET_STYLE_BACKGROUNDS.filter(
  (b) =>
    b.id.startsWith('yt_collage_') || b.id.startsWith('yt_doodle_') || b.id.startsWith('yt_comic_')
).map((b) => ({
  id: b.id as SonnetStyleBackgroundId,
  style: b.id.startsWith('yt_collage_')
    ? 'motion_collage'
    : b.id.startsWith('yt_doodle_')
      ? 'doodle_sketch'
      : 'motion_comics',
  titleAr: b.labelAr,
  titleEn: b.labelEn,
  swatch: b.swatch,
  isDark: b.isDark,
  defaultStroke: b.defaultStroke,
  defaultAccent: b.defaultAccent,
}));

// =====================================================================
// 2. OBJECTS / PROPS LIBRARY (40 × 3 styles = 120 items)
// =====================================================================

interface ObjectDef {
  key: string;
  ar: string;
  en: string;
  catAr: string;
  catEn: string;
  tags: string[];
}

const OBJECT_DEFS: ObjectDef[] = [
  { key: 'magnifying_glass', ar: 'عدسة تحقيق', en: 'Magnifying Glass', catAr: 'تحقيق', catEn: 'Investigation', tags: ['clue', 'search', 'تحقيق', 'بحث'] },
  { key: 'newspaper', ar: 'صحيفة قديمة', en: 'Archival Newspaper', catAr: 'إعلام', catEn: 'Press', tags: ['news', 'press', 'صحافة', 'أخبار'] },
  { key: 'camera_vintage', ar: 'كاميرا كلاسيكية', en: 'Vintage Camera', catAr: 'إعلام', catEn: 'Media', tags: ['photo', 'camera', 'كاميرا', 'تصوير'] },
  { key: 'globe', ar: 'كرة أرضية', en: 'World Globe', catAr: 'جغرافيا', catEn: 'World', tags: ['world', 'earth', 'عالم', 'خريطة'] },
  { key: 'briefcase', ar: 'حقيبة أعمال', en: 'Briefcase', catAr: 'أعمال', catEn: 'Business', tags: ['work', 'deal', 'أعمال', 'صفقة'] },
  { key: 'book_open', ar: 'كتاب مفتوح', en: 'Open Book', catAr: 'معرفة', catEn: 'Knowledge', tags: ['book', 'study', 'كتاب', 'تعليم'] },
  { key: 'compass', ar: 'بوصلة ذهبية', en: 'Golden Compass', catAr: 'مغامرة', catEn: 'Adventure', tags: ['compass', 'map', 'بوصلة', 'اتجاه'] },
  { key: 'clock', ar: 'ساعة زمنية', en: 'Classic Clock', catAr: 'زمن', catEn: 'Time', tags: ['time', 'clock', 'وقت', 'ساعة'] },
  { key: 'hourglass', ar: 'ساعة رملية', en: 'Hourglass', catAr: 'زمن', catEn: 'Time', tags: ['sand', 'time', 'زمن', 'رمال'] },
  { key: 'telescope', ar: 'تلسكوب فلكي', en: 'Telescope', catAr: 'علوم', catEn: 'Science', tags: ['space', 'stars', 'فضاء', 'فلك'] },
  { key: 'microscope', ar: 'مجهر علمي', en: 'Microscope', catAr: 'علوم', catEn: 'Science', tags: ['lab', 'science', 'مختبر', 'علوم'] },
  { key: 'rocket', ar: 'صاروخ فضائي', en: 'Space Rocket', catAr: 'فضاء', catEn: 'Space', tags: ['rocket', 'launch', 'صاروخ', 'إطلاق'] },
  { key: 'satellite', ar: 'قمر صناعي', en: 'Satellite', catAr: 'فضاء', catEn: 'Space', tags: ['orbit', 'tech', 'قمر', 'تقنية'] },
  { key: 'map_pin', ar: 'دبوس موقع', en: 'Map Pin', catAr: 'جغرافيا', catEn: 'Maps', tags: ['location', 'pin', 'موقع', 'دبوس'] },
  { key: 'key_vintage', ar: 'مفتاح سري', en: 'Secret Key', catAr: 'غموض', catEn: 'Mystery', tags: ['key', 'secret', 'مفتاح', 'سر'] },
  { key: 'lock_pad', ar: 'قفل أمان', en: 'Padlock', catAr: 'أمن', catEn: 'Security', tags: ['lock', 'safe', 'قفل', 'حماية'] },
  { key: 'megaphone', ar: 'مكبر صوت', en: 'Megaphone', catAr: 'إعلام', catEn: 'Media', tags: ['announce', 'voice', 'إعلان', 'صوت'] },
  { key: 'trophy', ar: 'كأس البطولة', en: 'Trophy Cup', catAr: 'نجاح', catEn: 'Victory', tags: ['win', 'award', 'فوز', 'جائزة'] },
  { key: 'crown', ar: 'تاج ملكي', en: 'Royal Crown', catAr: 'قوة', catEn: 'Power', tags: ['king', 'empire', 'تاج', 'إمبراطورية'] },
  { key: 'shield', ar: 'درع حماية', en: 'Defense Shield', catAr: 'أكشن', catEn: 'Action', tags: ['shield', 'defense', 'درع', 'حماية'] },
  { key: 'sword', ar: 'سيف بطولي', en: 'Heroic Sword', catAr: 'أكشن', catEn: 'Action', tags: ['sword', 'battle', 'سيف', 'معركة'] },
  { key: 'lightbulb', ar: 'مصباح الفكرة', en: 'Idea Lightbulb', catAr: 'أفكار', catEn: 'Ideas', tags: ['idea', 'bright', 'فكرة', 'إبداع'] },
  { key: 'brain', ar: 'دماغ بشري', en: 'Human Brain', catAr: 'علوم', catEn: 'Science', tags: ['mind', 'brain', 'عقل', 'دماغ'] },
  { key: 'gear', ar: 'ترس ميكانيكي', en: 'Mechanical Gear', catAr: 'نظام', catEn: 'System', tags: ['gear', 'system', 'نظام', 'آلية'] },
  { key: 'chart_up', ar: 'مخطط نمو صاعد', en: 'Growth Chart', catAr: 'اقتصاد', catEn: 'Finance', tags: ['chart', 'growth', 'نمو', 'اقتصاد'] },
  { key: 'coin_stack', ar: 'أكوام عملات', en: 'Coin Stack', catAr: 'اقتصاد', catEn: 'Finance', tags: ['money', 'coins', 'مال', 'عملات'] },
  { key: 'wallet', ar: 'محفظة مالية', en: 'Wallet', catAr: 'اقتصاد', catEn: 'Finance', tags: ['budget', 'wallet', 'ميزانية', 'محفظة'] },
  { key: 'laptop', ar: 'حاسوب محمول', en: 'Laptop', catAr: 'تقنية', catEn: 'Tech', tags: ['code', 'laptop', 'حاسوب', 'تقنية'] },
  { key: 'smartphone', ar: 'هاتف ذكي', en: 'Smartphone', catAr: 'تقنية', catEn: 'Tech', tags: ['phone', 'app', 'هاتف', 'تطبيق'] },
  { key: 'microphone', ar: 'ميكروفون بث', en: 'Broadcast Mic', catAr: 'إعلام', catEn: 'Broadcast', tags: ['podcast', 'mic', 'بودكاست', 'صوت'] },
  { key: 'bomb_comic', ar: 'قنبلة مفاجأة', en: 'Action Bomb', catAr: 'أكشن', catEn: 'Action', tags: ['boom', 'twist', 'مفاجأة', 'انفجار'] },
  { key: 'lightning_bolt', ar: 'صاعقة طاقة', en: 'Power Bolt', catAr: 'طاقة', catEn: 'Energy', tags: ['energy', 'fast', 'طاقة', 'برق'] },
  { key: 'car_retro', ar: 'سيارة كلاسيكية', en: 'Retro Car', catAr: 'مركبات', catEn: 'Vehicles', tags: ['car', 'chase', 'سيارة', 'مطاردة'] },
  { key: 'ship_anchor', ar: 'مرساة بحرية', en: 'Ship Anchor', catAr: 'بحر', catEn: 'Sea', tags: ['sea', 'voyage', 'بحر', 'رحلة'] },
  { key: 'castle_tower', ar: 'برج قلعة', en: 'Castle Tower', catAr: 'تاريخ', catEn: 'History', tags: ['castle', 'empire', 'قلعة', 'تاريخ'] },
  { key: 'train_loco', ar: 'قاطرة بخارية', en: 'Steam Train', catAr: 'نقل', catEn: 'Transport', tags: ['train', 'journey', 'قطار', 'سفر'] },
  { key: 'airplane', ar: 'طائرة رحلات', en: 'Airplane', catAr: 'نقل', catEn: 'Transport', tags: ['flight', 'travel', 'طائرة', 'سفر'] },
  { key: 'coffee_cup', ar: 'كوب قهوة', en: 'Coffee Cup', catAr: 'يومي', catEn: 'Daily', tags: ['coffee', 'focus', 'قهوة', 'تركيز'] },
  { key: 'gem_diamond', ar: 'ماسة ثمينة', en: 'Diamond Gem', catAr: 'قيمة', catEn: 'Value', tags: ['gem', 'value', 'ماسة', 'قيمة'] },
  { key: 'film_clapper', ar: 'كلاكيت سينمائي', en: 'Film Clapper', catAr: 'سينما', catEn: 'Cinema', tags: ['film', 'movie', 'فيلم', 'سينما'] },
];

const STYLE_PALETTES: Record<SonnetLibraryStyleId, Array<{ fg: string; accent: string; alt: string; bg: string }>> = {
  motion_collage: [
    { fg: '#1c1917', accent: '#dc2626', alt: '#d97706', bg: '#f7f1e3' },
    { fg: '#1f2937', accent: '#b91c1c', alt: '#0369a1', bg: '#ede4d1' },
    { fg: '#292524', accent: '#ca8a04', alt: '#4d7c0f', bg: '#faf6ec' },
  ],
  doodle_sketch: [
    { fg: '#0f172a', accent: '#2563eb', alt: '#60a5fa', bg: '#fffdf7' },
    { fg: '#1e293b', accent: '#ea580c', alt: '#fbbf24', bg: '#fefce8' },
    { fg: '#0f172a', accent: '#059669', alt: '#34d399', bg: '#f8fafc' },
  ],
  motion_comics: [
    { fg: '#09090b', accent: '#facc15', alt: '#ef4444', bg: '#1e1b4b' },
    { fg: '#09090b', accent: '#22d3ee', alt: '#e879f9', bg: '#2e1065' },
    { fg: '#09090b', accent: '#fb923c', alt: '#dc2626', bg: '#fef3c7' },
  ],
};

const STYLE_PREFIX_AR: Record<SonnetLibraryStyleId, string> = {
  motion_collage: 'كولاج',
  doodle_sketch: 'دودل',
  motion_comics: 'كوميكس',
};

const STYLE_PREFIX_EN: Record<SonnetLibraryStyleId, string> = {
  motion_collage: 'Collage',
  doodle_sketch: 'Doodle',
  motion_comics: 'Comic',
};

function buildObjectsLibrary(): SonnetAssetItem[] {
  const out: SonnetAssetItem[] = [];
  const styles: SonnetLibraryStyleId[] = ['motion_collage', 'doodle_sketch', 'motion_comics'];
  for (const style of styles) {
    const pals = STYLE_PALETTES[style];
    OBJECT_DEFS.forEach((def, idx) => {
      const p = pals[idx % pals.length];
      const inner = renderObjectGlyph(def.key, p.fg, p.accent, p.alt);
      out.push({
        id: `obj_${style}_${def.key}`,
        style,
        kind: 'object',
        titleAr: `${def.ar} (${STYLE_PREFIX_AR[style]})`,
        titleEn: `${STYLE_PREFIX_EN[style]} ${def.en}`,
        categoryAr: def.catAr,
        categoryEn: def.catEn,
        tags: [...def.tags, style, STYLE_PREFIX_AR[style], STYLE_PREFIX_EN[style].toLowerCase()],
        accentColor: p.accent,
        bgColor: p.bg,
        isPortrait: false,
        dataUrl: wrapStyledGraphicSvg(inner, style, p.accent, p.bg, `${style}_${def.key}`),
      });
    });
  }
  return out;
}

export const SONNET_OBJECTS_LIBRARY: SonnetAssetItem[] = buildObjectsLibrary();

// =====================================================================
// 3. CHARACTERS LIBRARY (24 × 3 styles = 72 portrait cards)
// =====================================================================

const CHARACTER_SPECS: CharSpec[] = [
  { id: 'investigator', ar: 'المحقق', en: 'Investigator', catAr: 'تحقيق', catEn: 'Investigation', skin: '#f1c27d', hair: '#27272a', shirt: '#334155', accent: '#dc2626', hairKind: 'short', accessory: 'hat', expr: 'serious', tags: ['detective', 'investigator', 'محقق', 'غموض'] },
  { id: 'journalist_m', ar: 'المراسل الوثائقي', en: 'Field Journalist', catAr: 'إعلام', catEn: 'Press', skin: '#e0ac69', hair: '#1c1917', shirt: '#1e3a8a', accent: '#f59e0b', hairKind: 'short', accessory: 'tie', expr: 'serious', tags: ['news', 'reporter', 'مراسل', 'صحفي'] },
  { id: 'journalist_f', ar: 'المذيعة التحريرية', en: 'Editorial Host', catAr: 'إعلام', catEn: 'Press', skin: '#f1c27d', hair: '#451a03', shirt: '#7c2d12', accent: '#fbbf24', hairKind: 'short', accessory: 'hijab', expr: 'happy', tags: ['host', 'anchor', 'مذيعة', 'وثائقي'] },
  { id: 'scientist_m', ar: 'العالم الباحث', en: 'Scientist', catAr: 'علوم', catEn: 'Science', skin: '#ffdbac', hair: '#64748b', shirt: '#f8fafc', accent: '#0284c7', hairKind: 'curly', accessory: 'glasses', expr: 'think', tags: ['science', 'doctor', 'عالم', 'باحث'] },
  { id: 'scientist_f', ar: 'الباحثة العلمية', en: 'Researcher', catAr: 'علوم', catEn: 'Science', skin: '#e0ac69', hair: '#1f2937', shirt: '#0f766e', accent: '#2dd4bf', hairKind: 'bun', accessory: 'glasses', expr: 'happy', tags: ['lab', 'expert', 'باحثة', 'علوم'] },
  { id: 'historian', ar: 'المؤرخ', en: 'Historian', catAr: 'تاريخ', catEn: 'History', skin: '#c68642', hair: '#44403c', shirt: '#78350f', accent: '#d97706', hairKind: 'short', accessory: 'beard', expr: 'serious', tags: ['history', 'professor', 'مؤرخ', 'تاريخ'] },
  { id: 'founder_m', ar: 'رائد الأعمال', en: 'Startup Founder', catAr: 'أعمال', catEn: 'Business', skin: '#e0ac69', hair: '#09090b', shirt: '#18181b', accent: '#10b981', hairKind: 'short', accessory: 'glasses', expr: 'happy', tags: ['ceo', 'business', 'رائد', 'مؤسس'] },
  { id: 'founder_f', ar: 'المديرة التنفيذية', en: 'Executive Lead', catAr: 'أعمال', catEn: 'Business', skin: '#f1c27d', hair: '#7c2d12', shirt: '#312e81', accent: '#a855f7', hairKind: 'long', accessory: 'none', expr: 'happy', tags: ['leader', 'executive', 'مديرة', 'قيادة'] },
  { id: 'teacher_m', ar: 'المعلم الشارح', en: 'Explainer Teacher', catAr: 'تعليم', catEn: 'Education', skin: '#f1c27d', hair: '#3f3f46', shirt: '#1d4ed8', accent: '#fbbf24', hairKind: 'short', accessory: 'glasses', expr: 'happy', tags: ['teacher', 'tutor', 'معلم', 'شرح'] },
  { id: 'student_m', ar: 'الطالب الفضولي', en: 'Curious Student', catAr: 'تعليم', catEn: 'Education', skin: '#c68642', hair: '#18181b', shirt: '#ea580c', accent: '#fde047', hairKind: 'curly', accessory: 'cap', expr: 'shock', tags: ['student', 'learner', 'طالب', 'تعلم'] },
  { id: 'student_f', ar: 'الطالبة المبدعة', en: 'Creative Student', catAr: 'تعليم', catEn: 'Education', skin: '#ffdbac', hair: '#451a03', shirt: '#db2777', accent: '#38bdf8', hairKind: 'long', accessory: 'headset', expr: 'happy', tags: ['creator', 'student', 'طالبة', 'إبداع'] },
  { id: 'gamer', ar: 'صانع المحتوى', en: 'Creator Gamer', catAr: 'تقنية', catEn: 'Tech', skin: '#f1c27d', hair: '#312e81', shirt: '#6d28d9', accent: '#22d3ee', hairKind: 'spiky', accessory: 'headset', expr: 'wink', tags: ['gamer', 'youtube', 'يوتيوبر', 'ألعاب'] },
  { id: 'hacker', ar: 'المبرمج الغامض', en: 'Cyber Coder', catAr: 'تقنية', catEn: 'Tech', skin: '#e0ac69', hair: '#09090b', shirt: '#09090b', accent: '#22c55e', hairKind: 'short', accessory: 'glasses', expr: 'serious', tags: ['cyber', 'hacker', 'مبرمج', 'هاكر'] },
  { id: 'hero_masked', ar: 'البطل المقنع', en: 'Masked Hero', catAr: 'مغامرة', catEn: 'Adventure', skin: '#f1c27d', hair: '#18181b', shirt: '#b91c1c', accent: '#facc15', hairKind: 'spiky', accessory: 'mask', expr: 'serious', tags: ['hero', 'comic', 'بطل', 'قناع'] },
  { id: 'heroine', ar: 'البطلة الجريئة', en: 'Sky Heroine', catAr: 'مغامرة', catEn: 'Adventure', skin: '#e0ac69', hair: '#1e1b4b', shirt: '#0284c7', accent: '#f97316', hairKind: 'long', accessory: 'mask', expr: 'wink', tags: ['heroine', 'action', 'بطلة', 'أكشن'] },
  { id: 'royal_king', ar: 'الملك القائد', en: 'Monarch Ruler', catAr: 'تاريخ', catEn: 'History', skin: '#c68642', hair: '#292524', shirt: '#7f1d1d', accent: '#facc15', hairKind: 'short', accessory: 'crown', expr: 'serious', tags: ['king', 'empire', 'ملك', 'تاريخ'] },
  { id: 'explorer', ar: 'المستكشف', en: 'Explorer', catAr: 'مغامرة', catEn: 'Adventure', skin: '#e0ac69', hair: '#451a03', shirt: '#65a30d', accent: '#f59e0b', hairKind: 'short', accessory: 'hat', expr: 'happy', tags: ['explorer', 'map', 'مستكشف', 'مغامرة'] },
  { id: 'astronaut', ar: 'رائد الفضاء', en: 'Space Pilot', catAr: 'فضاء', catEn: 'Space', skin: '#ffdbac', hair: '#334155', shirt: '#e2e8f0', accent: '#f97316', hairKind: 'short', accessory: 'headset', expr: 'shock', tags: ['space', 'pilot', 'فضاء', 'رائد'] },
  { id: 'chef', ar: 'الشيف المبدع', en: 'Creative Chef', catAr: 'يومي', catEn: 'Daily', skin: '#c68642', hair: '#1c1917', shirt: '#ffffff', accent: '#ef4444', hairKind: 'curly', accessory: 'beard', expr: 'happy', tags: ['chef', 'food', 'طباخ', 'غذاء'] },
  { id: 'coach', ar: 'المدرب الرياضي', en: 'Sports Coach', catAr: 'رياضة', catEn: 'Sports', skin: '#8d5524', hair: '#09090b', shirt: '#16a34a', accent: '#facc15', hairKind: 'bald', accessory: 'cap', expr: 'serious', tags: ['coach', 'sport', 'مدرب', 'رياضة'] },
  { id: 'mentor', ar: 'الحكيم المرشد', en: 'Wise Mentor', catAr: 'حكمة', catEn: 'Wisdom', skin: '#e0ac69', hair: '#e2e8f0', shirt: '#475569', accent: '#38bdf8', hairKind: 'bald', accessory: 'beard', expr: 'happy', tags: ['mentor', 'wisdom', 'حكيم', 'مرشد'] },
  { id: 'economist', ar: 'المحلل الاقتصادي', en: 'Economist', catAr: 'اقتصاد', catEn: 'Finance', skin: '#ffdbac', hair: '#18181b', shirt: '#0f172a', accent: '#22c55e', hairKind: 'short', accessory: 'tie', expr: 'think', tags: ['finance', 'analyst', 'محلل', 'اقتصاد'] },
  { id: 'artist', ar: 'الفنان المصمم', en: 'Graphic Artist', catAr: 'فن', catEn: 'Art', skin: '#f1c27d', hair: '#9333ea', shirt: '#0ea5e9', accent: '#f43f5e', hairKind: 'bun', accessory: 'glasses', expr: 'wink', tags: ['art', 'design', 'فنان', 'مصمم'] },
  { id: 'villain', ar: 'الخصم الغامض', en: 'Shadow Rival', catAr: 'مغامرة', catEn: 'Adventure', skin: '#e0ac69', hair: '#111827', shirt: '#18181b', accent: '#e11d48', hairKind: 'spiky', accessory: 'mask', expr: 'serious', tags: ['rival', 'villain', 'شرير', 'غموض'] },
];

function buildCharactersLibrary(): SonnetAssetItem[] {
  const out: SonnetAssetItem[] = [];
  const styles: SonnetLibraryStyleId[] = ['motion_collage', 'doodle_sketch', 'motion_comics'];
  for (const style of styles) {
    for (const spec of CHARACTER_SPECS) {
      out.push({
        id: `char_${style}_${spec.id}`,
        style,
        kind: 'character',
        titleAr: `${spec.ar} (${STYLE_PREFIX_AR[style]})`,
        titleEn: `${STYLE_PREFIX_EN[style]} ${spec.en}`,
        categoryAr: spec.catAr,
        categoryEn: spec.catEn,
        tags: [...spec.tags, style, STYLE_PREFIX_AR[style], STYLE_PREFIX_EN[style].toLowerCase()],
        accentColor: spec.accent,
        bgColor: style === 'motion_comics' ? '#1e1b4b' : style === 'motion_collage' ? '#f5efe1' : '#fefdf8',
        isPortrait: true,
        dataUrl: renderCharacterSvg(spec, style),
      });
    }
  }
  return out;
}

export const SONNET_CHARACTERS_LIBRARY: SonnetAssetItem[] = buildCharactersLibrary();

// =====================================================================
// 4. ICONS LIBRARY (30 × 3 styles = 90 styled vector icons)
// =====================================================================

const ICON_DEFS: ObjectDef[] = [
  { key: 'star', ar: 'نجمة', en: 'Star', catAr: 'تقييم', catEn: 'Rating', tags: ['star', 'top', 'نجمة', 'مهم'] },
  { key: 'heart', ar: 'قلب', en: 'Heart', catAr: 'مشاعر', catEn: 'Emotion', tags: ['love', 'heart', 'قلب', 'حب'] },
  { key: 'fire', ar: 'لهب حماس', en: 'Fire Flame', catAr: 'طاقة', catEn: 'Energy', tags: ['hot', 'viral', 'نار', 'حماس'] },
  { key: 'bolt', ar: 'صاعقة سرعة', en: 'Fast Bolt', catAr: 'طاقة', catEn: 'Energy', tags: ['fast', 'power', 'سرعة', 'طاقة'] },
  { key: 'check', ar: 'علامة صح', en: 'Checkmark', catAr: 'حالة', catEn: 'Status', tags: ['yes', 'done', 'صح', 'تم'] },
  { key: 'cross', ar: 'علامة خطأ', en: 'Cross X', catAr: 'حالة', catEn: 'Status', tags: ['no', 'wrong', 'خطأ', 'تحذير'] },
  { key: 'alert', ar: 'تحذير عاجل', en: 'Alert Triangle', catAr: 'تنبيه', catEn: 'Alert', tags: ['warning', 'danger', 'تحذير', 'خطر'] },
  { key: 'question', ar: 'علامة سؤال', en: 'Question Mark', catAr: 'تساؤل', catEn: 'Query', tags: ['why', 'ask', 'سؤال', 'لماذا'] },
  { key: 'arrow_up', ar: 'سهم صعود', en: 'Arrow Up', catAr: 'اتجاه', catEn: 'Direction', tags: ['growth', 'up', 'صعود', 'نمو'] },
  { key: 'arrow_right', ar: 'سهم انتقال', en: 'Arrow Next', catAr: 'اتجاه', catEn: 'Direction', tags: ['next', 'flow', 'سهم', 'التالي'] },
  { key: 'target', ar: 'هدف دقيق', en: 'Target Goal', catAr: 'تركيز', catEn: 'Focus', tags: ['goal', 'focus', 'هدف', 'تركيز'] },
  { key: 'eye', ar: 'عين مراقبة', en: 'Watching Eye', catAr: 'غموض', catEn: 'Mystery', tags: ['eye', 'watch', 'عين', 'مراقبة'] },
  { key: 'idea', ar: 'فكرة مضيئة', en: 'Bright Idea', catAr: 'إبداع', catEn: 'Idea', tags: ['idea', 'tip', 'فكرة', 'نصيحة'] },
  { key: 'search', ar: 'بحث وتحليل', en: 'Search Icon', catAr: 'تحقيق', catEn: 'Search', tags: ['search', 'find', 'بحث', 'كشف'] },
  { key: 'bell', ar: 'جرس إشعار', en: 'Notification Bell', catAr: 'تنبيه', catEn: 'Alert', tags: ['bell', 'alert', 'جرس', 'تنبيه'] },
  { key: 'chat', ar: 'فقاعة حوار', en: 'Chat Bubble', catAr: 'تواصل', catEn: 'Social', tags: ['talk', 'chat', 'حوار', 'كلام'] },
  { key: 'play', ar: 'زر تشغيل', en: 'Play Button', catAr: 'إعلام', catEn: 'Media', tags: ['play', 'video', 'تشغيل', 'فيديو'] },
  { key: 'volume', ar: 'صوت عالٍ', en: 'Sound Wave', catAr: 'إعلام', catEn: 'Media', tags: ['audio', 'sound', 'صوت', 'سرد'] },
  { key: 'wifi', ar: 'إشارة اتصال', en: 'Signal Wave', catAr: 'تقنية', catEn: 'Tech', tags: ['wifi', 'network', 'شبكة', 'إنترنت'] },
  { key: 'money', ar: 'دولار ومال', en: 'Dollar Coin', catAr: 'اقتصاد', catEn: 'Finance', tags: ['money', 'cash', 'مال', 'ربح'] },
  { key: 'percent', ar: 'نسبة مئوية', en: 'Percent Sign', catAr: 'بيانات', catEn: 'Data', tags: ['percent', 'rate', 'نسبة', 'إحصاء'] },
  { key: 'calendar', ar: 'تقويم تاريخ', en: 'Calendar', catAr: 'زمن', catEn: 'Time', tags: ['date', 'plan', 'تاريخ', 'خطة'] },
  { key: 'clock', ar: 'مؤقت سريع', en: 'Timer Clock', catAr: 'زمن', catEn: 'Time', tags: ['time', 'timer', 'وقت', 'دقيقة'] },
  { key: 'globe', ar: 'نطاق عالمي', en: 'Global Icon', catAr: 'عالم', catEn: 'World', tags: ['global', 'world', 'عالمي', 'خريطة'] },
  { key: 'home', ar: 'منزل وقاعدة', en: 'Home Base', catAr: 'مكان', catEn: 'Place', tags: ['home', 'house', 'منزل', 'مكان'] },
  { key: 'user', ar: 'ملف شخصي', en: 'User Profile', catAr: 'ناس', catEn: 'People', tags: ['user', 'person', 'شخص', 'مستخدم'] },
  { key: 'music', ar: 'نوتة موسيقية', en: 'Music Note', catAr: 'إعلام', catEn: 'Media', tags: ['music', 'beat', 'موسيقى', 'إيقاع'] },
  { key: 'mail', ar: 'رسالة سرية', en: 'Mail Envelope', catAr: 'تواصل', catEn: 'Social', tags: ['mail', 'letter', 'رسالة', 'بريد'] },
  { key: 'bookmark', ar: 'حفظ مهم', en: 'Bookmark', catAr: 'تركيز', catEn: 'Focus', tags: ['save', 'bookmark', 'حفظ', 'مرجع'] },
  { key: 'leaf', ar: 'بيئة وطاقة', en: 'Eco Leaf', catAr: 'طبيعة', catEn: 'Nature', tags: ['eco', 'green', 'طبيعة', 'بيئة'] },
];

function buildIconsLibrary(): SonnetAssetItem[] {
  const out: SonnetAssetItem[] = [];
  const styles: SonnetLibraryStyleId[] = ['motion_collage', 'doodle_sketch', 'motion_comics'];
  for (const style of styles) {
    const pals = STYLE_PALETTES[style];
    ICON_DEFS.forEach((def, idx) => {
      const p = pals[(idx + 1) % pals.length];
      const inner = renderIconGlyph(def.key, p.fg, p.accent);
      out.push({
        id: `ico_${style}_${def.key}`,
        style,
        kind: 'icon',
        titleAr: `${def.ar} (${STYLE_PREFIX_AR[style]})`,
        titleEn: `${STYLE_PREFIX_EN[style]} ${def.en}`,
        categoryAr: def.catAr,
        categoryEn: def.catEn,
        tags: [...def.tags, style, STYLE_PREFIX_AR[style], STYLE_PREFIX_EN[style].toLowerCase()],
        accentColor: p.accent,
        bgColor: p.bg,
        isPortrait: false,
        dataUrl: wrapStyledGraphicSvg(inner, style, p.accent, p.bg, `ico_${style}_${def.key}`),
      });
    });
  }
  return out;
}

export const SONNET_ICONS_LIBRARY: SonnetAssetItem[] = buildIconsLibrary();

// Combined asset lookup
export const ALL_SONNET_ASSETS: SonnetAssetItem[] = [
  ...SONNET_OBJECTS_LIBRARY,
  ...SONNET_CHARACTERS_LIBRARY,
  ...SONNET_ICONS_LIBRARY,
];

function findAsset(id: string): SonnetAssetItem | undefined {
  return ALL_SONNET_ASSETS.find((a) => a.id === id);
}

// =====================================================================
// LAYER BUILDER HELPER (used by Studio modal & Scenarios)
// =====================================================================

export function buildLayerFromSonnetAsset(
  item: SonnetAssetItem,
  sceneDurationSec: number,
  opts?: {
    x?: number;
    y?: number;
    scale?: number;
    startTime?: number;
    zLayer?: number;
    rotation?: number;
    showCaption?: boolean;
  }
): MotionGraphicLayer {
  const dur = Math.max(1.5, sceneDurationSec || 4);
  const startTime = Math.min(opts?.startTime ?? 0.25, Math.max(0, dur - 0.8));
  return {
    id: nextId('sn_asset'),
    kind: 'visual_asset_card',
    title: opts?.showCaption === false ? '' : item.titleAr.replace(/\s*\([^)]*\)\s*$/, ''),
    subtitle: opts?.showCaption === false ? undefined : item.categoryAr,
    x: opts?.x ?? (item.kind === 'character' ? 0.22 : item.kind === 'icon' ? 0.82 : 0.78),
    y: opts?.y ?? (item.kind === 'character' ? 0.56 : item.kind === 'icon' ? 0.26 : 0.52),
    scale: opts?.scale ?? (item.kind === 'character' ? 1.08 : item.kind === 'icon' ? 0.68 : 0.92),
    color: '#0f172a',
    accentColor: item.accentColor,
    bgColor: item.bgColor,
    fontSize: 16,
    startTime,
    endTime: dur,
    enterAnim: item.style === 'motion_comics' ? 'bounce' : item.style === 'doodle_sketch' ? 'draw_on' : 'pop',
    enterDuration: 0.45,
    rotation: opts?.rotation ?? (item.style === 'motion_collage' ? ((hashSeed(item.id) % 7) - 3) : 0),
    opacity: 1,
    zLayer: opts?.zLayer ?? (item.kind === 'icon' ? 3 : 2),
    shadowDepth: item.style === 'motion_collage' ? 0.85 : 0.65,
    assetId: item.id,
    assetDomain: `sonnet_${item.style}_${item.kind}`,
    assetDataUrl: item.dataUrl,
    assetIsPortrait: item.isPortrait,
  };
}

// =====================================================================
// INTERNAL SCENE BUILDER FOR SCENARIOS & SINGLE SCENE PRESETS
// =====================================================================

interface SceneBlueprint {
  titleAr: string;
  titleEn: string;
  notesAr: string;
  notesEn: string;
  bgId: SonnetStyleBackgroundId;
  accent: string;
  isDark?: boolean;
  camera: CameraMotionKind;
  transition: SceneTransitionKind;
  durationSec?: number;
  cardTitleAr: string;
  cardTitleEn: string;
  cardSubAr: string;
  cardSubEn: string;
  assetIds?: string[];
  extraIconId?: string;
}

function makeSonnetScene(style: SonnetLibraryStyleId, bp: SceneBlueprint, isRtl = true): StickmanMotionScene {
  const dur = bp.durationSec ?? 5.5;
  const heroKind: MotionGraphicKind =
    style === 'doodle_sketch'
      ? 'doodle_sketch_note'
      : style === 'motion_comics'
        ? 'comic_action_burst'
        : 'collage_cutout_card';

  const bgMeta = SONNET_STYLE_BACKGROUNDS.find((b) => b.id === bp.bgId);
  const dark = bp.isDark ?? bgMeta?.isDark ?? false;
  const stroke = dark ? '#f8fafc' : '#0f172a';

  const layers: MotionGraphicLayer[] = [
    {
      id: nextId('sn_hero'),
      kind: heroKind,
      title: isRtl ? bp.cardTitleAr : bp.cardTitleEn,
      subtitle: isRtl ? bp.cardSubAr : bp.cardSubEn,
      x: 0.5,
      y: style === 'motion_comics' ? 0.42 : 0.44,
      width: 0.54,
      scale: style === 'motion_comics' ? 1.02 : 0.96,
      color: stroke,
      accentColor: bp.accent,
      bgColor: dark ? '#111827' : '#fffdf7',
      fontSize: style === 'motion_comics' ? 30 : 25,
      startTime: 0.15,
      endTime: dur,
      enterAnim: style === 'motion_comics' ? 'bounce' : style === 'doodle_sketch' ? 'draw_on' : 'slide_up',
      enterDuration: 0.5,
      rotation: style === 'motion_collage' ? -1.4 : style === 'motion_comics' ? -2.2 : 0,
      opacity: 1,
      zLayer: 1,
      shadowDepth: 0.88,
    },
    {
      id: nextId('sn_title'),
      kind: 'kinetic_title',
      title: isRtl ? bp.titleAr : bp.titleEn,
      x: 0.5,
      y: 0.13,
      scale: 0.95,
      color: stroke,
      accentColor: bp.accent,
      fontSize: 30,
      startTime: 0.05,
      endTime: dur,
      enterAnim: 'pop',
      enterDuration: 0.4,
      rotation: 0,
      opacity: 1,
      zLayer: 2,
      shadowDepth: 0.72,
    },
    {
      id: nextId('sn_sub'),
      kind: 'subtitle_bar',
      title: isRtl ? bp.notesAr : bp.notesEn,
      x: 0.5,
      y: 0.88,
      width: 0.88,
      scale: 1,
      color: '#ffffff',
      accentColor: bp.accent,
      bgColor: 'rgba(15,23,42,0.82)',
      fontSize: 20,
      startTime: 0.1,
      endTime: dur,
      enterAnim: 'fade',
      enterDuration: 0.35,
      rotation: 0,
      opacity: 1,
      zLayer: 3,
      shadowDepth: 0.5,
    },
  ];

  // Attach curated styled assets (characters, objects, icons) with clean non-overlapping slots
  const slotCoords: Array<{ x: number; y: number; scale: number }> = [
    { x: isRtl ? 0.83 : 0.17, y: 0.54, scale: 0.98 },
    { x: isRtl ? 0.17 : 0.83, y: 0.52, scale: 0.92 },
    { x: isRtl ? 0.24 : 0.76, y: 0.24, scale: 0.66 },
  ];
  (bp.assetIds || []).forEach((aid, idx) => {
    const asset = findAsset(aid);
    if (!asset) return;
    const slot = slotCoords[idx % slotCoords.length];
    layers.push(
      buildLayerFromSonnetAsset(asset, dur, {
        x: slot.x,
        y: slot.y,
        scale: asset.kind === 'icon' ? 0.68 : slot.scale,
        startTime: 0.3 + idx * 0.28,
        zLayer: asset.kind === 'icon' ? 3 : 2,
      })
    );
  });

  if (bp.extraIconId) {
    const ico = findAsset(bp.extraIconId);
    if (ico) {
      layers.push(
        buildLayerFromSonnetAsset(ico, dur, {
          x: isRtl ? 0.14 : 0.86,
          y: 0.22,
          scale: 0.64,
          startTime: 0.45,
          zLayer: 3,
          showCaption: false,
        })
      );
    }
  }

  return {
    id: nextId('sn_scene'),
    title: isRtl ? bp.titleAr : bp.titleEn,
    durationSec: dur,
    backgroundId: bp.bgId as StickmanBackgroundId,
    studioMode: 'sonnet_styles',
    customAccent: bp.accent,
    camera: bp.camera,
    cameraStrength: 0.48,
    transition: bp.transition,
    showGroundLine: false,
    groundY: 0.82,
    showVignette: style === 'motion_comics',
    whiteboardDrawDuration: style === 'doodle_sketch' ? 0.9 : 0.4,
    actors: [],
    layers,
    notes: isRtl ? bp.notesAr : bp.notesEn,
  };
}

// =====================================================================
// 5. SCENARIOS LIBRARY (8 × 3 styles = 24 multi-scene storyboards)
// =====================================================================

interface ScenarioDef {
  id: string;
  style: SonnetLibraryStyleId;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  catAr: string;
  catEn: string;
  tags: string[];
  bgId: SonnetStyleBackgroundId;
  accentColor: string;
  scenes: SceneBlueprint[];
}

const SCENARIO_DEFS: ScenarioDef[] = [
  // ---- MOTION COLLAGE (8 Scenarios) ----
  {
    id: 'scn_col_investigation',
    style: 'motion_collage',
    titleAr: 'لوح التحقيقات الوثائقي',
    titleEn: 'Investigation Board Documentary',
    descAr: '4 مشاهد مترابطة بخيوط حمراء وقصاصات صحف وكشف اللغز الأخير.',
    descEn: '4 linked scenes with red strings, press clippings, and final reveal.',
    catAr: 'تحقيق',
    catEn: 'Mystery',
    tags: ['investigation', 'mystery', 'تحقيق', 'وثائقي'],
    bgId: 'yt_collage_dark_news',
    accentColor: '#ef4444',
    scenes: [
      {
        titleAr: 'الملف السري المفتوح',
        titleEn: 'The Open Case File',
        notesAr: 'في منتصف الليل، اختفت الوثيقة الأهم من الأرشيف دون أي أثر.',
        notesEn: 'At midnight, the key file vanished from the archive without a trace.',
        bgId: 'yt_collage_dark_news',
        accent: '#ef4444',
        camera: 'dramatic_push',
        transition: 'fade',
        cardTitleAr: 'اختفاء مفاجئ',
        cardTitleEn: 'Sudden Disappearance',
        cardSubAr: 'ملف رقم 07',
        cardSubEn: 'Case File #07',
        assetIds: ['char_motion_collage_investigator', 'obj_motion_collage_lock_pad'],
        extraIconId: 'ico_motion_collage_alert',
      },
      {
        titleAr: 'خريطة المسارات الخفية',
        titleEn: 'Tracing the Hidden Route',
        notesAr: 'تُظهر الدلائل على الخريطة ثلاثة نقاط توقف غير متوقعة.',
        notesEn: 'Clues pinned across the atlas reveal three unexpected stops.',
        bgId: 'yt_collage_map_atlas',
        accent: '#b91c1c',
        camera: 'pan_ltr',
        transition: 'wipe_ltr',
        cardTitleAr: 'ثلاث محطات رئيسية',
        cardTitleEn: 'Three Key Stops',
        cardSubAr: 'تتبع الأثر الجغرافي',
        cardSubEn: 'Geo Trail Analysis',
        assetIds: ['obj_motion_collage_map_pin', 'obj_motion_collage_compass'],
        extraIconId: 'ico_motion_collage_search',
      },
      {
        titleAr: 'الدليل الذي غيّر القصة',
        titleEn: 'The Turning Evidence',
        notesAr: 'صورة قديمة من صحيفة الأرشيف كشفت العلاقة المخفية بين الشخصيات.',
        notesEn: 'An old archival photo exposed the hidden link between witnesses.',
        bgId: 'yt_collage_polaroid_wall',
        accent: '#2563eb',
        camera: 'zoom_in',
        transition: 'flash_white',
        cardTitleAr: 'القصاصة الحاسمة',
        cardTitleEn: 'Key Newspaper Clip',
        cardSubAr: 'دليل الأرشيف',
        cardSubEn: 'Archive Proof',
        assetIds: ['obj_motion_collage_newspaper', 'obj_motion_collage_magnifying_glass'],
        extraIconId: 'ico_motion_collage_eye',
      },
      {
        titleAr: 'إعلان الحقيقة الكاملة',
        titleEn: 'Revealing the Truth',
        notesAr: 'حين اجتمعت كل الخيوط الحمراء، اتضح السبب الحقيقي وراء كل شيء.',
        notesEn: 'Once every red thread connected, the real motive came into focus.',
        bgId: 'yt_collage_magazine_pop',
        accent: '#e11d48',
        camera: 'zoom_out',
        transition: 'zoom_blur',
        cardTitleAr: 'اكتمال الصورة',
        cardTitleEn: 'Case Closed',
        cardSubAr: 'الحقيقة الكاملة',
        cardSubEn: 'Full Disclosure',
        assetIds: ['char_motion_collage_journalist_f', 'obj_motion_collage_key_vintage'],
        extraIconId: 'ico_motion_collage_check',
      },
    ],
  },
  {
    id: 'scn_col_empires',
    style: 'motion_collage',
    titleAr: 'صعود وسقوط الإمبراطوريات',
    titleEn: 'Rise & Fall of Empires',
    descAr: '3 مشاهد تاريخية عبر الخرائط والقصاصات الأرشيفية بأسلوب Vox.',
    descEn: '3 historical scenes with maps and archival cutouts in Vox style.',
    catAr: 'تاريخ',
    catEn: 'History',
    tags: ['history', 'empire', 'تاريخ', 'إمبراطورية'],
    bgId: 'yt_collage_map_atlas',
    accentColor: '#b91c1c',
    scenes: [
      {
        titleAr: 'بداية التوسع العظيم',
        titleEn: 'Birth of an Empire',
        notesAr: 'من مدينة صغيرة على طريق التجارة بدأت قوة غيّرت خريطة العالم.',
        notesEn: 'From one small trade hub rose a power that redrew the world map.',
        bgId: 'yt_collage_map_atlas',
        accent: '#b91c1c',
        camera: 'zoom_in',
        transition: 'fade',
        cardTitleAr: 'طرق التجارة القديمة',
        cardTitleEn: 'Ancient Trade Routes',
        cardSubAr: 'بداية النفوذ',
        cardSubEn: 'Early Influence',
        assetIds: ['char_motion_collage_royal_king', 'obj_motion_collage_castle_tower'],
        extraIconId: 'ico_motion_collage_globe',
      },
      {
        titleAr: 'ذروة النفوذ والثروة',
        titleEn: 'Peak Wealth & Power',
        notesAr: 'تضاعفت الموارد وتوسعت المدن بفضل القوانين والعلوم.',
        notesEn: 'Resources doubled as cities grew through law and science.',
        bgId: 'yt_collage_cork',
        accent: '#d97706',
        camera: 'pan_rtl',
        transition: 'wipe_rtl',
        cardTitleAr: 'العصر الذهبي',
        cardTitleEn: 'The Golden Age',
        cardSubAr: 'ازدهار غير مسبوق',
        cardSubEn: 'Peak Prosperity',
        assetIds: ['obj_motion_collage_crown', 'obj_motion_collage_coin_stack'],
        extraIconId: 'ico_motion_collage_star',
      },
      {
        titleAr: 'دروس من الانهيار',
        titleEn: 'Lessons from the Fall',
        notesAr: 'لكن الإفراط في التوسع وضعف الإدارة صنعا نقطة التحول التاريخية.',
        notesEn: 'Yet overextension and weak governance triggered the turning point.',
        bgId: 'yt_collage_dark_news',
        accent: '#dc2626',
        camera: 'zoom_out',
        transition: 'slide_up',
        cardTitleAr: 'نهاية الحقبة',
        cardTitleEn: 'End of an Era',
        cardSubAr: 'ذاكرة التاريخ',
        cardSubEn: 'Historical Lesson',
        assetIds: ['char_motion_collage_historian', 'obj_motion_collage_hourglass'],
        extraIconId: 'ico_motion_collage_bookmark',
      },
    ],
  },
  {
    id: 'scn_col_economy',
    style: 'motion_collage',
    titleAr: 'تحولات الاقتصاد العالمي',
    titleEn: 'Global Economy Shift',
    descAr: '3 مشاهد صحفية تشرح الأزمات والنمو ومستقبل الأسواق.',
    descEn: '3 editorial scenes breaking down crises, growth, and market futures.',
    catAr: 'اقتصاد',
    catEn: 'Economy',
    tags: ['economy', 'market', 'اقتصاد', 'أسواق'],
    bgId: 'yt_collage_magazine_pop',
    accentColor: '#e11d48',
    scenes: [
      {
        titleAr: 'الصدمة التي هزّت الأسواق',
        titleEn: 'The Market Shockwave',
        notesAr: 'في أسابيع قليلة تغيّرت أسعار السلع وحركة التجارة العالمية.',
        notesEn: 'Within weeks, commodity prices and global trade reshaped sharply.',
        bgId: 'yt_collage_magazine_pop',
        accent: '#e11d48',
        camera: 'shake_impact',
        transition: 'flash_white',
        cardTitleAr: 'تذبذب الأسعار',
        cardTitleEn: 'Price Volatility',
        cardSubAr: 'تقرير عاجل',
        cardSubEn: 'Market Brief',
        assetIds: ['char_motion_collage_economist', 'obj_motion_collage_chart_up'],
        extraIconId: 'ico_motion_collage_percent',
      },
      {
        titleAr: 'سلاسل الإمداد الجديدة',
        titleEn: 'New Supply Chains',
        notesAr: 'أعادت الشركات رسم طرق الشحن نحو أسواق أكثر مرونة.',
        notesEn: 'Firms rerouted shipping lanes toward more resilient hubs.',
        bgId: 'yt_collage_map_atlas',
        accent: '#0369a1',
        camera: 'pan_ltr',
        transition: 'wipe_ltr',
        cardTitleAr: 'إعادة التوزيع',
        cardTitleEn: 'Global Rerouting',
        cardSubAr: 'حركة الشحن',
        cardSubEn: 'Shipping Shift',
        assetIds: ['obj_motion_collage_ship_anchor', 'obj_motion_collage_globe'],
        extraIconId: 'ico_motion_collage_arrow_right',
      },
      {
        titleAr: 'الفرص القادمة',
        titleEn: 'Emerging Opportunities',
        notesAr: 'مع كل تحول اقتصادي كبير تولد صناعات جديدة تقود المستقبل.',
        notesEn: 'Every major economic shift sparks new industries leading tomorrow.',
        bgId: 'yt_collage_blueprint_paper',
        accent: '#facc15',
        camera: 'zoom_in',
        transition: 'fade',
        cardTitleAr: 'موجة النمو القادمة',
        cardTitleEn: 'Next Growth Wave',
        cardSubAr: 'رؤية مستقبلية',
        cardSubEn: 'Future Outlook',
        assetIds: ['obj_motion_collage_coin_stack', 'obj_motion_collage_lightbulb'],
        extraIconId: 'ico_motion_collage_arrow_up',
      },
    ],
  },
  {
    id: 'scn_col_science',
    style: 'motion_collage',
    titleAr: 'اكتشاف علمي غيّر العالم',
    titleEn: 'Scientific Breakthrough',
    descAr: '3 مشاهد أرشيفية من الفكرة الأولى إلى المختبر فالتطبيق العالمي.',
    descEn: '3 archival scenes from spark of hypothesis to lab proof and global impact.',
    catAr: 'علوم',
    catEn: 'Science',
    tags: ['science', 'discovery', 'علوم', 'اكتشاف'],
    bgId: 'yt_collage_blueprint_paper',
    accentColor: '#facc15',
    scenes: [
      {
        titleAr: 'الملاحظة الغريبة',
        titleEn: 'The Odd Observation',
        notesAr: 'كل اختراق علمي عظيم بدأ بملاحظة صغيرة لم يتوقف عندها أحد.',
        notesEn: 'Every breakthrough begins with a tiny clue everyone else missed.',
        bgId: 'yt_collage_cork',
        accent: '#dc2626',
        camera: 'zoom_in',
        transition: 'fade',
        cardTitleAr: 'سؤال البداية',
        cardTitleEn: 'First Question',
        cardSubAr: 'دفتر الملاحظات',
        cardSubEn: 'Lab Notes',
        assetIds: ['char_motion_collage_scientist_m', 'obj_motion_collage_book_open'],
        extraIconId: 'ico_motion_collage_question',
      },
      {
        titleAr: 'تجارب المختبر الحاسمة',
        titleEn: 'Critical Lab Tests',
        notesAr: 'بعد عشرات المحاولات ظهرت النتيجة الدقيقة تحت عدسة المجهر.',
        notesEn: 'After dozens of trials, clear evidence appeared under the lens.',
        bgId: 'yt_collage_blueprint_paper',
        accent: '#38bdf8',
        camera: 'handheld_drift',
        transition: 'wipe_ltr',
        cardTitleAr: 'لحظة الإثبات',
        cardTitleEn: 'Proof Moment',
        cardSubAr: 'اختبار معملي',
        cardSubEn: 'Lab Verified',
        assetIds: ['char_motion_collage_scientist_f', 'obj_motion_collage_microscope'],
        extraIconId: 'ico_motion_collage_bolt',
      },
      {
        titleAr: 'أثر الاكتشاف على البشرية',
        titleEn: 'Global Human Impact',
        notesAr: 'في سنوات قليلة أصبح هذا الاكتشاف جزءاً من حياة الملايين.',
        notesEn: 'Within years, this discovery transformed daily life for millions.',
        bgId: 'yt_collage_magazine_pop',
        accent: '#059669',
        camera: 'zoom_out',
        transition: 'iris_circle',
        cardTitleAr: 'انتشار عالمي',
        cardTitleEn: 'Worldwide Impact',
        cardSubAr: 'تغيير جذري',
        cardSubEn: 'Lasting Change',
        assetIds: ['obj_motion_collage_globe', 'obj_motion_collage_trophy'],
        extraIconId: 'ico_motion_collage_star',
      },
    ],
  },
  {
    id: 'scn_col_space_race',
    style: 'motion_collage',
    titleAr: 'سباق الفضاء الوثائقي',
    titleEn: 'The Space Race',
    descAr: '3 مشاهد أرشيفية من التخطيط إلى إطلاق الصاروخ ثم المدار.',
    descEn: '3 archival scenes from blueprint planning to launch and orbit.',
    catAr: 'فضاء',
    catEn: 'Space',
    tags: ['space', 'rocket', 'فضاء', 'سباق'],
    bgId: 'yt_collage_blueprint_paper',
    accentColor: '#facc15',
    scenes: [
      {
        titleAr: 'مخططات المهمة المستحيلة',
        titleEn: 'Blueprints of the Impossible',
        notesAr: 'على طاولات الهندسة وُضعت حسابات رحلة لم يختبرها بشر من قبل.',
        notesEn: 'Drafting tables held calculations for a voyage never tried before.',
        bgId: 'yt_collage_blueprint_paper',
        accent: '#facc15',
        camera: 'pan_ltr',
        transition: 'fade',
        cardTitleAr: 'التصميم الهندسي',
        cardTitleEn: 'Engineering Draft',
        cardSubAr: 'المرحلة الأولى',
        cardSubEn: 'Phase One',
        assetIds: ['obj_motion_collage_telescope', 'obj_motion_collage_compass'],
        extraIconId: 'ico_motion_collage_clock',
      },
      {
        titleAr: 'العد التنازلي للإطلاق',
        titleEn: 'Countdown to Liftoff',
        notesAr: 'اهتزت الأرض وانطلق الصاروخ مخترقاً السحب نحو المجهول.',
        notesEn: 'The ground roared as the rocket tore upward through the clouds.',
        bgId: 'yt_collage_dark_news',
        accent: '#f97316',
        camera: 'dramatic_push',
        transition: 'flash_white',
        cardTitleAr: 'لحظة الإقلاع',
        cardTitleEn: 'Liftoff!',
        cardSubAr: 'بث مباشر',
        cardSubEn: 'Live Mission',
        assetIds: ['char_motion_collage_astronaut', 'obj_motion_collage_rocket'],
        extraIconId: 'ico_motion_collage_fire',
      },
      {
        titleAr: 'بث الإشارة من المدار',
        titleEn: 'Signal From Orbit',
        notesAr: 'حين التقطت الأرض أول إشارة، تغيّر مستقبل الاتصالات إلى الأبد.',
        notesEn: 'When Earth caught the first signal, communications changed forever.',
        bgId: 'yt_collage_polaroid_wall',
        accent: '#2563eb',
        camera: 'zoom_out',
        transition: 'zoom_blur',
        cardTitleAr: 'عصر الأقمار',
        cardTitleEn: 'Satellite Era',
        cardSubAr: 'نجاح المهمة',
        cardSubEn: 'Mission Success',
        assetIds: ['obj_motion_collage_satellite', 'obj_motion_collage_globe'],
        extraIconId: 'ico_motion_collage_wifi',
      },
    ],
  },
  {
    id: 'scn_col_mystery',
    style: 'motion_collage',
    titleAr: 'لغز الرحلة المفقودة',
    titleEn: 'The Unsolved Mystery',
    descAr: '3 مشاهد مشوقة بالصور المعلقة وقصاصات الأخبار الليلية.',
    descEn: '3 suspenseful scenes with polaroids and dark news clippings.',
    catAr: 'غموض',
    catEn: 'Mystery',
    tags: ['mystery', 'plane', 'لغز', 'غموض'],
    bgId: 'yt_collage_polaroid_wall',
    accentColor: '#2563eb',
    scenes: [
      {
        titleAr: 'آخر صورة قبل الاختفاء',
        titleEn: 'Last Known Photo',
        notesAr: 'التقطت هذه الصورة قبل دقائق فقط من انقطاع الاتصال النهائي.',
        notesEn: 'Captured moments before radio contact went completely silent.',
        bgId: 'yt_collage_polaroid_wall',
        accent: '#dc2626',
        camera: 'zoom_in',
        transition: 'fade',
        cardTitleAr: 'الساعة 11:42 مساءً',
        cardTitleEn: '11:42 PM',
        cardSubAr: 'آخر تسجيل',
        cardSubEn: 'Last Log',
        assetIds: ['obj_motion_collage_camera_vintage', 'obj_motion_collage_clock'],
        extraIconId: 'ico_motion_collage_question',
      },
      {
        titleAr: 'مسار الرحلة المقطوع',
        titleEn: 'Broken Flight Path',
        notesAr: 'فوق هذه المنطقة بالذات اختفى المسار من كل شاشات الرادار.',
        notesEn: 'Right over this stretch, the path vanished from every radar.',
        bgId: 'yt_collage_map_atlas',
        accent: '#b91c1c',
        camera: 'pan_rtl',
        transition: 'wipe_rtl',
        cardTitleAr: 'نقطة الصمت',
        cardTitleEn: 'Silence Point',
        cardSubAr: 'فقدان الإشارة',
        cardSubEn: 'Signal Lost',
        assetIds: ['obj_motion_collage_airplane', 'obj_motion_collage_map_pin'],
        extraIconId: 'ico_motion_collage_alert',
      },
      {
        titleAr: 'الفرضيات الثلاث',
        titleEn: 'Three Competing Theories',
        notesAr: 'حتى اليوم يبحث المؤرخون بين ثلاث روايات متناقضة دون حسم.',
        notesEn: 'Even today investigators debate three conflicting theories.',
        bgId: 'yt_collage_dark_news',
        accent: '#facc15',
        camera: 'zoom_out',
        transition: 'slide_up',
        cardTitleAr: 'السؤال المفتوح',
        cardTitleEn: 'Open Question',
        cardSubAr: 'ملف لم يُغلق',
        cardSubEn: 'Still Unsolved',
        assetIds: ['char_motion_collage_investigator', 'obj_motion_collage_magnifying_glass'],
        extraIconId: 'ico_motion_collage_eye',
      },
    ],
  },
  {
    id: 'scn_col_city',
    style: 'motion_collage',
    titleAr: 'تطور المدينة عبر الزمن',
    titleEn: 'Evolution of a City',
    descAr: '3 مشاهد مقارنة بين الأمس واليوم ومستقبل العمران.',
    descEn: '3 scenes tracing past streets, modern transit, and future skylines.',
    catAr: 'عمران',
    catEn: 'Cities',
    tags: ['city', 'architecture', 'مدينة', 'عمران'],
    bgId: 'yt_collage_cork',
    accentColor: '#d97706',
    scenes: [
      {
        titleAr: 'البداية على ضفاف النهر',
        titleEn: 'Humble Beginnings',
        notesAr: 'قبل مئة عام لم تكن هنا سوى محطة قطار وبضعة مبانٍ صغيرة.',
        notesEn: 'A century ago this was only a rail stop and a handful of homes.',
        bgId: 'yt_collage_cork',
        accent: '#d97706',
        camera: 'pan_ltr',
        transition: 'fade',
        cardTitleAr: 'أرشيف 1925',
        cardTitleEn: '1925 Archive',
        cardSubAr: 'الحي القديم',
        cardSubEn: 'Old District',
        assetIds: ['obj_motion_collage_train_loco', 'obj_motion_collage_camera_vintage'],
        extraIconId: 'ico_motion_collage_home',
      },
      {
        titleAr: 'ثورة البناء والتخطيط',
        titleEn: 'The Planning Boom',
        notesAr: 'مخططات حديثة وشبكات طرق حولت البلدة إلى مركز تجاري ضخم.',
        notesEn: 'Modern blueprints turned the quiet town into a thriving hub.',
        bgId: 'yt_collage_blueprint_paper',
        accent: '#facc15',
        camera: 'zoom_in',
        transition: 'wipe_ltr',
        cardTitleAr: 'مخطط التوسع',
        cardTitleEn: 'Master Plan',
        cardSubAr: 'تحوّل عمراني',
        cardSubEn: 'Urban Shift',
        assetIds: ['obj_motion_collage_gear', 'obj_motion_collage_briefcase'],
        extraIconId: 'ico_motion_collage_arrow_up',
      },
      {
        titleAr: 'مدينة المستقبل الخضراء',
        titleEn: 'Green Future City',
        notesAr: 'اليوم تتجه المدن الذكية نحو الطاقة النظيفة والمساحات الخضراء.',
        notesEn: 'Today smart cities race toward clean energy and green streets.',
        bgId: 'yt_collage_magazine_pop',
        accent: '#059669',
        camera: 'zoom_out',
        transition: 'zoom_blur',
        cardTitleAr: 'رؤية 2050',
        cardTitleEn: 'Vision 2050',
        cardSubAr: 'عمران مستدام',
        cardSubEn: 'Sustainable Design',
        assetIds: ['obj_motion_collage_globe', 'obj_motion_collage_lightbulb'],
        extraIconId: 'ico_motion_collage_leaf',
      },
    ],
  },
  {
    id: 'scn_col_startup',
    style: 'motion_collage',
    titleAr: 'قصة صعود شركة ناشئة',
    titleEn: 'Startup Rise Story',
    descAr: '3 مشاهد تحكي الرحلة من فكرة مرآب إلى علامة عالمية.',
    descEn: '3 scenes charting a garage idea turning into a global brand.',
    catAr: 'أعمال',
    catEn: 'Business',
    tags: ['startup', 'founder', 'شركة', 'نجاح'],
    bgId: 'yt_collage_cork',
    accentColor: '#2563eb',
    scenes: [
      {
        titleAr: 'فكرة على طاولة صغيرة',
        titleEn: 'Idea on a Small Desk',
        notesAr: 'بدأت القصة بفنجان قهوة وحاسوب واحد ومشكلة لم يحلها أحد.',
        notesEn: 'It began with one coffee, one laptop, and one unsolved problem.',
        bgId: 'yt_collage_cork',
        accent: '#d97706',
        camera: 'zoom_in',
        transition: 'fade',
        cardTitleAr: 'اليوم الأول',
        cardTitleEn: 'Day One',
        cardSubAr: 'نموذج أولي',
        cardSubEn: 'Prototype',
        assetIds: ['char_motion_collage_founder_m', 'obj_motion_collage_coffee_cup'],
        extraIconId: 'ico_motion_collage_idea',
      },
      {
        titleAr: 'أول مئة ألف مستخدم',
        titleEn: 'First 100K Users',
        notesAr: 'حين وصل المنتج ليد الجمهور، قفز النمو بشكل لم يتوقعه الفريق.',
        notesEn: 'When users tried it, growth jumped beyond anyone’s forecast.',
        bgId: 'yt_collage_magazine_pop',
        accent: '#e11d48',
        camera: 'dramatic_push',
        transition: 'wipe_ltr',
        cardTitleAr: 'لحظة الانتشار',
        cardTitleEn: 'Viral Moment',
        cardSubAr: 'نمو متسارع',
        cardSubEn: 'Hyper Growth',
        assetIds: ['obj_motion_collage_smartphone', 'obj_motion_collage_chart_up'],
        extraIconId: 'ico_motion_collage_fire',
      },
      {
        titleAr: 'الوصول إلى القمة',
        titleEn: 'Reaching the Peak',
        notesAr: 'بعد سنوات من الصبر تحولت الفكرة الصغيرة إلى علامة عالمية.',
        notesEn: 'Years of persistence turned a tiny bet into a global name.',
        bgId: 'yt_collage_polaroid_wall',
        accent: '#059669',
        camera: 'zoom_out',
        transition: 'flash_white',
        cardTitleAr: 'علامة عالمية',
        cardTitleEn: 'Global Brand',
        cardSubAr: 'قصة إلهام',
        cardSubEn: 'Inspiration',
        assetIds: ['char_motion_collage_founder_f', 'obj_motion_collage_trophy'],
        extraIconId: 'ico_motion_collage_star',
      },
    ],
  },

  // ---- DOODLE ANIMATION (8 Scenarios) ----
  {
    id: 'scn_doo_finance',
    style: 'doodle_sketch',
    titleAr: 'سر الفائدة المركبة',
    titleEn: 'Compound Interest Explained',
    descAr: '3 مشاهد دودل مبسطة تشرح كيف تنمو مدخراتك أُسياً مع الوقت.',
    descEn: '3 clear doodle scenes explaining exponential wealth growth.',
    catAr: 'مال',
    catEn: 'Finance',
    tags: ['finance', 'money', 'مال', 'ادخار'],
    bgId: 'yt_doodle_board',
    accentColor: '#2563eb',
    scenes: [
      {
        titleAr: 'لماذا لا يكفي الادخار وحده؟',
        titleEn: 'Why Saving Alone Lags',
        notesAr: 'المال الساكن يفقد قيمته، بينما المال المستثمر يعمل لأجلك.',
        notesEn: 'Idle cash slowly shrinks while invested money works for you.',
        bgId: 'yt_doodle_board',
        accent: '#2563eb',
        camera: 'zoom_in',
        transition: 'fade',
        cardTitleAr: 'الفرق البسيط',
        cardTitleEn: 'The Key Shift',
        cardSubAr: 'مال ساكن vs مستثمر',
        cardSubEn: 'Idle vs Growing',
        assetIds: ['char_doodle_sketch_teacher_m', 'obj_doodle_sketch_wallet'],
        extraIconId: 'ico_doodle_sketch_money',
      },
      {
        titleAr: 'قوة التراكم الزمني',
        titleEn: 'Power of Time',
        notesAr: 'في البداية يبدو النمو بطيئاً، ثم ينفجر المنحنى صعوداً فجأة.',
        notesEn: 'At first growth looks flat, then the curve shoots sharply up.',
        bgId: 'yt_doodle_dot_journal',
        accent: '#7c3AED',
        camera: 'pan_ltr',
        transition: 'wipe_ltr',
        cardTitleAr: 'المنحنى الأسي',
        cardTitleEn: 'Exponential Curve',
        cardSubAr: 'ربح على الربح',
        cardSubEn: 'Interest on Interest',
        assetIds: ['obj_doodle_sketch_chart_up', 'obj_doodle_sketch_hourglass'],
        extraIconId: 'ico_doodle_sketch_arrow_up',
      },
      {
        titleAr: 'ابدأ اليوم ولو بقليل',
        titleEn: 'Start Small Today',
        notesAr: 'السر ليس في ضخامة المبلغ الأول، بل في الاستمرارية والوقت.',
        notesEn: 'The secret is not starting big, but staying consistent.',
        bgId: 'yt_doodle_sticky_wall',
        accent: '#ea580c',
        camera: 'zoom_out',
        transition: 'slide_up',
        cardTitleAr: 'قاعدة الاستمرارية',
        cardTitleEn: 'Consistency Rule',
        cardSubAr: 'ابدأ الآن',
        cardSubEn: 'Start Now',
        assetIds: ['obj_doodle_sketch_coin_stack', 'obj_doodle_sketch_trophy'],
        extraIconId: 'ico_doodle_sketch_check',
      },
    ],
  },
  {
    id: 'scn_doo_brain',
    style: 'doodle_sketch',
    titleAr: 'كيف يتعلم الدماغ بسرعة؟',
    titleEn: 'How the Brain Learns Fast',
    descAr: '3 مشاهد تعليمية على سبورة الدودل والطباشير لترسيخ الذاكرة.',
    descEn: '3 chalkboard & sketch scenes showing memory & active recall.',
    catAr: 'علوم',
    catEn: 'Science',
    tags: ['brain', 'study', 'دماغ', 'تعلم'],
    bgId: 'yt_doodle_chalkboard',
    accentColor: '#fde047',
    scenes: [
      {
        titleAr: 'وهم القراءة السلبية',
        titleEn: 'The Passive Reading Trap',
        notesAr: 'تكرار القراءة يمنحك شعوراً زائفاً بالفهم لكنه لا يبني مساراً في الذاكرة.',
        notesEn: 'Re-reading feels familiar yet rarely builds lasting memory.',
        bgId: 'yt_doodle_chalkboard',
        accent: '#fde047',
        camera: 'zoom_in',
        transition: 'fade',
        cardTitleAr: 'اقرأ بنشاط',
        cardTitleEn: 'Active Mind',
        cardSubAr: 'توقف عن الحفظ الآلي',
        cardSubEn: 'Skip Passive Review',
        assetIds: ['char_doodle_sketch_student_m', 'obj_doodle_sketch_brain'],
        extraIconId: 'ico_doodle_sketch_cross',
      },
      {
        titleAr: 'الاستدعاء النشط والتكرار',
        titleEn: 'Active Recall Cycles',
        notesAr: 'كلما حاولت تذكر المعلومة بنفسك، قوّيت الوصلات العصبية داخل دماغك.',
        notesEn: 'Every time you pull a fact from memory, neural pathways strengthen.',
        bgId: 'yt_doodle_board',
        accent: '#2563eb',
        camera: 'pan_ltr',
        transition: 'wipe_ltr',
        cardTitleAr: 'تقنية الاسترجاع',
        cardTitleEn: 'Recall Loop',
        cardSubAr: 'اختبر نفسك يومياً',
        cardSubEn: 'Quiz Yourself Daily',
        assetIds: ['obj_doodle_sketch_book_open', 'obj_doodle_sketch_gear'],
        extraIconId: 'ico_doodle_sketch_idea',
      },
      {
        titleAr: 'اشرح المعلومة لغيرك',
        titleEn: 'Teach What You Learn',
        notesAr: 'إذا استطعت شرح الفكرة ببساطة لطفل، فأنت قد أتقنتها حقاً.',
        notesEn: 'If you can explain an idea simply, you truly master it.',
        bgId: 'yt_doodle_kraft_sketch',
        accent: '#059669',
        camera: 'zoom_out',
        transition: 'fade',
        cardTitleAr: 'أسلوب فاينمان',
        cardTitleEn: 'Feynman Technique',
        cardSubAr: 'إتقان كامل',
        cardSubEn: 'True Mastery',
        assetIds: ['char_doodle_sketch_student_f', 'obj_doodle_sketch_lightbulb'],
        extraIconId: 'ico_doodle_sketch_star',
      },
    ],
  },
  {
    id: 'scn_doo_productivity',
    style: 'doodle_sketch',
    titleAr: 'نظام الإنتاجية من 3 خطوات',
    titleEn: '3-Step Productivity System',
    descAr: '3 مشاهد عملية بالملاحظات اللاصقة لتنظيم يومك بدون توتر.',
    descEn: '3 sticky-note & dot-journal scenes to organize your day calmly.',
    catAr: 'إنتاجية',
    catEn: 'Productivity',
    tags: ['productivity', 'focus', 'إنتاجية', 'تركيز'],
    bgId: 'yt_doodle_sticky_wall',
    accentColor: '#ea580c',
    scenes: [
      {
        titleAr: 'الخطوة 1: التقط كل الأفكار',
        titleEn: 'Step 1: Capture Ideas',
        notesAr: 'فرّغ ذهنك تماماً على الورق حتى تتوقف الفوضى عن استنزاف تركيزك.',
        notesEn: 'Empty your head onto paper so mental clutter stops draining focus.',
        bgId: 'yt_doodle_sticky_wall',
        accent: '#ea580c',
        camera: 'zoom_in',
        transition: 'fade',
        cardTitleAr: 'تصفية الذهن',
        cardTitleEn: 'Brain Dump',
        cardSubAr: 'كل شيء على الورق',
        cardSubEn: 'All On Paper',
        assetIds: ['char_doodle_sketch_founder_m', 'obj_doodle_sketch_coffee_cup'],
        extraIconId: 'ico_doodle_sketch_bookmark',
      },
      {
        titleAr: 'الخطوة 2: أولوية واحدة فقط',
        titleEn: 'Step 2: Pick One Priority',
        notesAr: 'اختر المهمة الأهم في يومك وأنجزها قبل فتح أي إشعار أو رسالة.',
        notesEn: 'Pick your single highest-impact task before checking any message.',
        bgId: 'yt_doodle_dot_journal',
        accent: '#7c3aed',
        camera: 'pan_rtl',
        transition: 'wipe_rtl',
        cardTitleAr: 'قاعدة الهدف الواحد',
        cardTitleEn: 'The One Goal',
        cardSubAr: 'تركيز عميق 90 دقيقة',
        cardSubEn: '90 Min Deep Work',
        assetIds: ['obj_doodle_sketch_clock', 'obj_doodle_sketch_laptop'],
        extraIconId: 'ico_doodle_sketch_target',
      },
      {
        titleAr: 'الخطوة 3: راجع وكافئ نفسك',
        titleEn: 'Step 3: Review & Repeat',
        notesAr: 'خمس دقائق في نهاية اليوم تصنع فرقاً هائلاً في إنتاجية الغد.',
        notesEn: 'Five quiet minutes at dusk double your clarity tomorrow.',
        bgId: 'yt_doodle_board',
        accent: '#059669',
        camera: 'zoom_out',
        transition: 'slide_up',
        cardTitleAr: 'نهاية يوم ناجح',
        cardTitleEn: 'Daily Wrap-Up',
        cardSubAr: 'تقدم ملموس',
        cardSubEn: 'Steady Progress',
        assetIds: ['obj_doodle_sketch_trophy', 'obj_doodle_sketch_book_open'],
        extraIconId: 'ico_doodle_sketch_check',
      },
    ],
  },
  {
    id: 'scn_doo_energy',
    style: 'doodle_sketch',
    titleAr: 'الطاقة المتجددة ببساطة',
    titleEn: 'Renewable Energy Explained',
    descAr: '3 مشاهد هندسية بالرسم الأبيض على اللوح الكحلي لشرح الطاقة النظيفة.',
    descEn: '3 navy blueprint doodle scenes explaining clean energy.',
    catAr: 'بيئة',
    catEn: 'Energy',
    tags: ['energy', 'eco', 'طاقة', 'بيئة'],
    bgId: 'yt_doodle_blueprint_ink',
    accentColor: '#38bdf8',
    scenes: [
      {
        titleAr: 'مشكلة الوقود التقليدي',
        titleEn: 'The Old Fuel Problem',
        notesAr: 'اعتمادنا الكبير على مصادر محدودة يرفع التكلفة ويضر بالبيئة.',
        notesEn: 'Heavy reliance on finite fuels raises costs and emissions.',
        bgId: 'yt_doodle_blueprint_ink',
        accent: '#38bdf8',
        camera: 'zoom_in',
        transition: 'fade',
        cardTitleAr: 'موارد محدودة',
        cardTitleEn: 'Finite Resources',
        cardSubAr: 'تحدي الكوكب',
        cardSubEn: 'Global Challenge',
        assetIds: ['obj_doodle_sketch_globe', 'obj_doodle_sketch_gear'],
        extraIconId: 'ico_doodle_sketch_alert',
      },
      {
        titleAr: 'طاقة الشمس والرياح',
        titleEn: 'Sun & Wind Power',
        notesAr: 'تتحول أشعة الشمس وحركة الهواء مباشرة إلى كهرباء نظيفة ومتجددة.',
        notesEn: 'Sunlight and wind convert cleanly into endless electricity.',
        bgId: 'yt_doodle_chalkboard',
        accent: '#fde047',
        camera: 'pan_ltr',
        transition: 'wipe_ltr',
        cardTitleAr: 'مصدر لا ينضب',
        cardTitleEn: 'Endless Source',
        cardSubAr: 'كفاءة متزايدة',
        cardSubEn: 'Rising Efficiency',
        assetIds: ['obj_doodle_sketch_lightbulb', 'obj_doodle_sketch_lightning_bolt'],
        extraIconId: 'ico_doodle_sketch_leaf',
      },
      {
        titleAr: 'مستقبل أخضر ومستدام',
        titleEn: 'Clean Sustainable Future',
        notesAr: 'مع انخفاض تكلفة البطاريات تقترب مدن العالم من الطاقة النظيفة الكاملة.',
        notesEn: 'Cheaper storage brings full clean power closer to every city.',
        bgId: 'yt_doodle_board',
        accent: '#059669',
        camera: 'zoom_out',
        transition: 'iris_circle',
        cardTitleAr: 'كوكب أكثر نقاءً',
        cardTitleEn: 'Cleaner Planet',
        cardSubAr: 'استثمار للمستقبل',
        cardSubEn: 'Future Ready',
        assetIds: ['char_doodle_sketch_scientist_f', 'obj_doodle_sketch_globe'],
        extraIconId: 'ico_doodle_sketch_check',
      },
    ],
  },
  {
    id: 'scn_doo_habits',
    style: 'doodle_sketch',
    titleAr: 'حلقة العادات اليومية',
    titleEn: 'The Habit Loop Psychology',
    descAr: '3 مشاهد دودل تشرح الإشارة والروتين والمكافأة لتغيير أي عادة.',
    descEn: '3 doodle scenes explaining cue, routine, and reward.',
    catAr: 'نفس',
    catEn: 'Psychology',
    tags: ['habits', 'psychology', 'عادات', 'سلوك'],
    bgId: 'yt_doodle_kraft_sketch',
    accentColor: '#ea580c',
    scenes: [
      {
        titleAr: '1. الإشارة التي تشعل العادة',
        titleEn: '1. The Trigger Cue',
        notesAr: 'كل عادة تبدأ بمحفز صغير: وقت محدد، مكان، أو شعور بالملل.',
        notesEn: 'Every habit starts with a cue: a time, place, or sudden feeling.',
        bgId: 'yt_doodle_kraft_sketch',
        accent: '#ea580c',
        camera: 'zoom_in',
        transition: 'fade',
        cardTitleAr: 'اكتشف المحفز',
        cardTitleEn: 'Spot the Cue',
        cardSubAr: 'بداية الحلقة',
        cardSubEn: 'Loop Start',
        assetIds: ['char_doodle_sketch_mentor', 'obj_doodle_sketch_clock'],
        extraIconId: 'ico_doodle_sketch_bell',
      },
      {
        titleAr: '2. استبدل الروتين بذكاء',
        titleEn: '2. Swap the Routine',
        notesAr: 'لا تحتاج لإلغاء العادة بالكامل، فقط غيّر الفعل الذي يلي الإشارة.',
        notesEn: 'Keep the cue, simply replace the action that follows it.',
        bgId: 'yt_doodle_board',
        accent: '#2563eb',
        camera: 'pan_ltr',
        transition: 'wipe_ltr',
        cardTitleAr: 'تغيير المسار',
        cardTitleEn: 'Smart Swap',
        cardSubAr: 'فعل إيجابي بديل',
        cardSubEn: 'Better Action',
        assetIds: ['obj_doodle_sketch_gear', 'obj_doodle_sketch_book_open'],
        extraIconId: 'ico_doodle_sketch_arrow_right',
      },
      {
        titleAr: '3. ثبّت المكافأة',
        titleEn: '3. Lock the Reward',
        notesAr: 'عندما يشعر عقلك بإنجاز لطيف، يكرر العادة الجديدة تلقائياً.',
        notesEn: 'When your brain gets a small win, the new loop sticks.',
        bgId: 'yt_doodle_dot_journal',
        accent: '#059669',
        camera: 'zoom_out',
        transition: 'slide_up',
        cardTitleAr: 'عادة راسخة',
        cardTitleEn: 'Habit Locked',
        cardSubAr: '21 يوماً وأكثر',
        cardSubEn: 'Long-Term Stick',
        assetIds: ['obj_doodle_sketch_trophy', 'obj_doodle_sketch_brain'],
        extraIconId: 'ico_doodle_sketch_heart',
      },
    ],
  },
  {
    id: 'scn_doo_ai',
    style: 'doodle_sketch',
    titleAr: 'كيف تعمل الخوارزميات؟',
    titleEn: 'AI & Algorithms 101',
    descAr: '3 مشاهد مبسطة على سبورة هندسية تشرح البيانات والتنبؤ.',
    descEn: '3 blueprint doodle scenes covering data, patterns, and predictions.',
    catAr: 'تقنية',
    catEn: 'Tech',
    tags: ['ai', 'algorithms', 'ذكاء', 'خوارزميات'],
    bgId: 'yt_doodle_blueprint_ink',
    accentColor: '#38bdf8',
    scenes: [
      {
        titleAr: 'المدخلات: غذاء الأنظمة الذكية',
        titleEn: 'Data: Fuel for Systems',
        notesAr: 'تجمع الخوارزميات آلاف الأمثلة لتبدأ في فهم الأنماط المتكررة.',
        notesEn: 'Algorithms digest thousands of examples to spot hidden patterns.',
        bgId: 'yt_doodle_blueprint_ink',
        accent: '#38bdf8',
        camera: 'zoom_in',
        transition: 'fade',
        cardTitleAr: 'ملايين الأنماط',
        cardTitleEn: 'Pattern Input',
        cardSubAr: 'بيانات منظمة',
        cardSubEn: 'Clean Data',
        assetIds: ['char_doodle_sketch_hacker', 'obj_doodle_sketch_laptop'],
        extraIconId: 'ico_doodle_sketch_wifi',
      },
      {
        titleAr: 'التدريب والتصحيح الذاتي',
        titleEn: 'Training & Feedback',
        notesAr: 'مع كل خطأ تعدّل الخوارزمية أوزانها حتى تصبح توقعاتها أدق.',
        notesEn: 'After every error, weights adjust until predictions sharpen.',
        bgId: 'yt_doodle_board',
        accent: '#2563eb',
        camera: 'handheld_drift',
        transition: 'wipe_ltr',
        cardTitleAr: 'تعلّم مستمر',
        cardTitleEn: 'Feedback Loop',
        cardSubAr: 'دقة متصاعدة',
        cardSubEn: 'Rising Accuracy',
        assetIds: ['obj_doodle_sketch_gear', 'obj_doodle_sketch_brain'],
        extraIconId: 'ico_doodle_sketch_bolt',
      },
      {
        titleAr: 'التنبؤ واتخاذ القرار',
        titleEn: 'Smart Predictions',
        notesAr: 'في ثوانٍ معدودة تقترح الخوارزمية أفضل مسار أو محتوى يناسبك.',
        notesEn: 'Within seconds it recommends the smartest path or insight.',
        bgId: 'yt_doodle_dot_journal',
        accent: '#7c3aed',
        camera: 'zoom_out',
        transition: 'zoom_blur',
        cardTitleAr: 'مخرجات ذكية',
        cardTitleEn: 'Smart Output',
        cardSubAr: 'سرعة ودقة',
        cardSubEn: 'Fast & Clear',
        assetIds: ['obj_doodle_sketch_smartphone', 'obj_doodle_sketch_lightbulb'],
        extraIconId: 'ico_doodle_sketch_star',
      },
    ],
  },
  {
    id: 'scn_doo_health',
    style: 'doodle_sketch',
    titleAr: 'دليل النشاط والتغذية اليومي',
    titleEn: 'Daily Wellness Guide',
    descAr: '3 مشاهد دودل مشرقة لرفع الطاقة اليومية وجودة النوم.',
    descEn: '3 bright doodle scenes for daily energy, hydration, and rest.',
    catAr: 'صحة',
    catEn: 'Health',
    tags: ['health', 'wellness', 'صحة', 'طاقة'],
    bgId: 'yt_doodle_dot_journal',
    accentColor: '#059669',
    scenes: [
      {
        titleAr: 'ابدأ صباحك بطاقة نظيفة',
        titleEn: 'Morning Energy Reset',
        notesAr: 'الضوء الطبيعي والماء في أول ساعة يضبطان ساعتك البيولوجية فوراً.',
        notesEn: 'Morning light and water reset your internal clock right away.',
        bgId: 'yt_doodle_dot_journal',
        accent: '#059669',
        camera: 'zoom_in',
        transition: 'fade',
        cardTitleAr: 'بداية متوازنة',
        cardTitleEn: 'Fresh Morning',
        cardSubAr: 'روتين أول ساعة',
        cardSubEn: 'First Hour Routine',
        assetIds: ['char_doodle_sketch_coach', 'obj_doodle_sketch_coffee_cup'],
        extraIconId: 'ico_doodle_sketch_leaf',
      },
      {
        titleAr: 'الحركة تصنع الصفاء الذهني',
        titleEn: 'Move for Mental Clarity',
        notesAr: 'عشرون دقيقة من المشي اليومي تنشط الدورة الدموية وتحسّن المزاج.',
        notesEn: 'Twenty brisk minutes a day boost blood flow and clear your head.',
        bgId: 'yt_doodle_board',
        accent: '#2563eb',
        camera: 'pan_ltr',
        transition: 'wipe_ltr',
        cardTitleAr: 'نشاط مستمر',
        cardTitleEn: 'Daily Motion',
        cardSubAr: '20 دقيقة فقط',
        cardSubEn: 'Just 20 Minutes',
        assetIds: ['obj_doodle_sketch_clock', 'obj_doodle_sketch_brain'],
        extraIconId: 'ico_doodle_sketch_heart',
      },
      {
        titleAr: 'نوم عميق لتركيز أقوى',
        titleEn: 'Deep Sleep Recovery',
        notesAr: 'النوم الجيد هو المصنع الحقيقي لإصلاح الجسد وتقوية الذاكرة.',
        notesEn: 'Quality sleep is when your body repairs and memory locks in.',
        bgId: 'yt_doodle_chalkboard',
        accent: '#fde047',
        camera: 'zoom_out',
        transition: 'fade',
        cardTitleAr: 'شحن كامل',
        cardTitleEn: 'Full Recharge',
        cardSubAr: '7–8 ساعات',
        cardSubEn: '7–8 Hours',
        assetIds: ['obj_doodle_sketch_hourglass', 'obj_doodle_sketch_lightbulb'],
        extraIconId: 'ico_doodle_sketch_star',
      },
    ],
  },
  {
    id: 'scn_doo_funnel',
    style: 'doodle_sketch',
    titleAr: 'كيف ينجح مشروعك الرقمي؟',
    titleEn: 'Growth Funnel Explainer',
    descAr: '3 مشاهد تشرح جذب الجمهور وبناء الثقة وتحويل المتابعين إلى عملاء.',
    descEn: '3 scenes covering attention, trust building, and loyal customers.',
    catAr: 'تسويق',
    catEn: 'Marketing',
    tags: ['marketing', 'growth', 'تسويق', 'نمو'],
    bgId: 'yt_doodle_sticky_wall',
    accentColor: '#ea580c',
    scenes: [
      {
        titleAr: '1. اجذب الانتباه الحقيقي',
        titleEn: '1. Earn True Attention',
        notesAr: 'المحتوى المفيد والبسيط يفتح الباب أمام جمهورك الأول.',
        notesEn: 'Clear, helpful content opens the door to your first audience.',
        bgId: 'yt_doodle_sticky_wall',
        accent: '#ea580c',
        camera: 'zoom_in',
        transition: 'fade',
        cardTitleAr: 'رسالة واضحة',
        cardTitleEn: 'Clear Hook',
        cardSubAr: 'جذب الجمهور',
        cardSubEn: 'Attract Readers',
        assetIds: ['char_doodle_sketch_artist', 'obj_doodle_sketch_megaphone'],
        extraIconId: 'ico_doodle_sketch_fire',
      },
      {
        titleAr: '2. ابنِ علاقة ثقة',
        titleEn: '2. Build Real Trust',
        notesAr: 'شارك قيمة مجانية وتجارب واقعية تجعل المتابع يعود إليك دائماً.',
        notesEn: 'Share honest value so viewers keep coming back by choice.',
        bgId: 'yt_doodle_board',
        accent: '#2563eb',
        camera: 'pan_ltr',
        transition: 'wipe_ltr',
        cardTitleAr: 'قيمة مستمرة',
        cardTitleEn: 'Consistent Value',
        cardSubAr: 'ولاء حقيقي',
        cardSubEn: 'True Loyalty',
        assetIds: ['obj_doodle_sketch_microphone', 'obj_doodle_sketch_briefcase'],
        extraIconId: 'ico_doodle_sketch_chat',
      },
      {
        titleAr: '3. حوّل الثقة إلى نتائج',
        titleEn: '3. Turn Trust into Results',
        notesAr: 'عندما يثق بك العميل، يصبح القرار سهلاً ومربحاً للطرفين.',
        notesEn: 'Once trust is earned, saying yes feels natural for everyone.',
        bgId: 'yt_doodle_kraft_sketch',
        accent: '#059669',
        camera: 'zoom_out',
        transition: 'slide_up',
        cardTitleAr: 'نمو مستدام',
        cardTitleEn: 'Steady Sales',
        cardSubAr: 'علاقة طويلة الأمد',
        cardSubEn: 'Long-Term Win',
        assetIds: ['obj_doodle_sketch_chart_up', 'obj_doodle_sketch_gem_diamond'],
        extraIconId: 'ico_doodle_sketch_arrow_up',
      },
    ],
  },

  // ---- MOTION COMICS (8 Scenarios) ----
  {
    id: 'scn_com_hero',
    style: 'motion_comics',
    titleAr: 'صحوة البطل فوق السطوح',
    titleEn: 'Rooftop Hero Awakening',
    descAr: '4 مشاهد كوميكس مشوقة بين المطر والبرق والانفجار الذهبي.',
    descEn: '4 dramatic comic scenes with noir rain, lightning, and golden burst.',
    catAr: 'أكشن',
    catEn: 'Action',
    tags: ['hero', 'action', 'بطل', 'مغامرة'],
    bgId: 'yt_comic_halftone',
    accentColor: '#facc15',
    scenes: [
      {
        titleAr: 'المدينة في صمت مريب',
        titleEn: 'Silence Over the City',
        notesAr: 'وسط المطر الليلي، شعر البطل بأن هذه الليلة لن تمر بهدوء.',
        notesEn: 'Through pouring night rain, the hero knew tonight was different.',
        bgId: 'yt_comic_noir_rain',
        accent: '#dc2626',
        camera: 'dramatic_push',
        transition: 'fade',
        cardTitleAr: 'نداء خطر!',
        cardTitleEn: 'DANGER CALL!',
        cardSubAr: 'منتصف الليل',
        cardSubEn: 'Midnight',
        assetIds: ['char_motion_comics_hero_masked', 'obj_motion_comics_lightning_bolt'],
        extraIconId: 'ico_motion_comics_alert',
      },
      {
        titleAr: 'ظهور الخصم الغامض',
        titleEn: 'Enter the Rival',
        notesAr: 'من بين الظلال برزت إشارة التحذير وبدأ السباق مع الزمن.',
        notesEn: 'From the shadows flashed a warning sign and the chase began.',
        bgId: 'yt_comic_halftone',
        accent: '#facc15',
        camera: 'shake_impact',
        transition: 'flash_white',
        cardTitleAr: 'المواجهة تبدأ!',
        cardTitleEn: 'CLASH!',
        cardSubAr: 'وجهاً لوجه',
        cardSubEn: 'Face to Face',
        assetIds: ['char_motion_comics_villain', 'obj_motion_comics_bomb_comic'],
        extraIconId: 'ico_motion_comics_bolt',
      },
      {
        titleAr: 'انفجار القوة الكاملة',
        titleEn: 'Full Power Surge',
        notesAr: 'في اللحظة الحاسمة أطلق كامل طاقته ليحمي الجميع.',
        notesEn: 'At the critical second he unleashed full force to protect all.',
        bgId: 'yt_comic_action_gold',
        accent: '#dc2626',
        camera: 'zoom_in',
        transition: 'zoom_blur',
        cardTitleAr: 'بوووم!',
        cardTitleEn: 'BOOM!',
        cardSubAr: 'ضربة حاسمة',
        cardSubEn: 'Decisive Strike',
        assetIds: ['obj_motion_comics_shield', 'obj_motion_comics_sword'],
        extraIconId: 'ico_motion_comics_fire',
      },
      {
        titleAr: 'فجر جديد للمدينة',
        titleEn: 'A New Dawn',
        notesAr: 'عاد الهدوء للسماء، لكن الأسطورة قد بدأت للتو.',
        notesEn: 'Quiet returned to the skyline, yet the legend had just begun.',
        bgId: 'yt_comic_retro_pop',
        accent: '#ef4444',
        camera: 'zoom_out',
        transition: 'iris_circle',
        cardTitleAr: 'انتصار!',
        cardTitleEn: 'VICTORY!',
        cardSubAr: 'الفصل القادم قريباً',
        cardSubEn: 'To Be Continued',
        assetIds: ['char_motion_comics_heroine', 'obj_motion_comics_trophy'],
        extraIconId: 'ico_motion_comics_star',
      },
    ],
  },
  {
    id: 'scn_com_noir',
    style: 'motion_comics',
    titleAr: 'تحقيق النوار تحت المطر',
    titleEn: 'Noir Detective Clue',
    descAr: '3 مشاهد نوار بالأحمر والرمادي وأمطار الليل الحادة.',
    descEn: '3 moody noir comic scenes with rain streaks and bold red clues.',
    catAr: 'نوار',
    catEn: 'Noir',
    tags: ['noir', 'detective', 'نوار', 'محقق'],
    bgId: 'yt_comic_noir_rain',
    accentColor: '#dc2626',
    scenes: [
      {
        titleAr: 'زقاق الظلال',
        titleEn: 'Alley of Shadows',
        notesAr: 'المطر يغسل الشوارع لكنه لا يمحو سر الرسالة الممزقة.',
        notesEn: 'Rain washed the streets yet could not hide the torn note.',
        bgId: 'yt_comic_noir_rain',
        accent: '#dc2626',
        camera: 'pan_ltr',
        transition: 'fade',
        cardTitleAr: 'دليل وحيد!',
        cardTitleEn: 'ONE CLUE!',
        cardSubAr: 'الشارع السابع',
        cardSubEn: '7th Avenue',
        assetIds: ['char_motion_comics_investigator', 'obj_motion_comics_magnifying_glass'],
        extraIconId: 'ico_motion_comics_eye',
      },
      {
        titleAr: 'مطاردة الليل',
        titleEn: 'Midnight Chase',
        notesAr: 'انطلقت السيارة بسرعة جنونية عبر الضباب بحثاً عن المفتاح.',
        notesEn: 'Tires screeched through the fog racing toward the hidden key.',
        bgId: 'yt_comic_halftone',
        accent: '#facc15',
        camera: 'shake_impact',
        transition: 'wipe_ltr',
        cardTitleAr: 'انطلق!',
        cardTitleEn: 'ZOOM!',
        cardSubAr: 'سباق مع الوقت',
        cardSubEn: 'No Time Left',
        assetIds: ['obj_motion_comics_car_retro', 'obj_motion_comics_key_vintage'],
        extraIconId: 'ico_motion_comics_bolt',
      },
      {
        titleAr: 'كشف السر الأخير',
        titleEn: 'The Final Reveal',
        notesAr: 'فُتح الباب المغلق أخيراً واتضحت الحقيقة الكاملة.',
        notesEn: 'The locked door swung wide, exposing the whole story.',
        bgId: 'yt_comic_action_gold',
        accent: '#dc2626',
        camera: 'zoom_out',
        transition: 'flash_white',
        cardTitleAr: 'انكشف السر!',
        cardTitleEn: 'EXPOSED!',
        cardSubAr: 'إغلاق الملف',
        cardSubEn: 'Case Closed',
        assetIds: ['char_motion_comics_journalist_m', 'obj_motion_comics_lock_pad'],
        extraIconId: 'ico_motion_comics_check',
      },
    ],
  },
  {
    id: 'scn_com_cyber',
    style: 'motion_comics',
    titleAr: 'مطاردة السايبر بانك',
    titleEn: 'Cyber Hack Chase',
    descAr: '3 مشاهد نيون متوهجة بالأرجواني والسماوي وسرعة فائقة.',
    descEn: '3 neon cyber-comic scenes packed with electric grids and glitches.',
    catAr: 'سايبر',
    catEn: 'Cyber',
    tags: ['cyber', 'neon', 'سايبر', 'نيون'],
    bgId: 'yt_comic_cyber_neon',
    accentColor: '#22d3ee',
    scenes: [
      {
        titleAr: 'اختراق الشبكة الكبرى',
        titleEn: 'Firewall Breach',
        notesAr: 'ومضت الشاشات بالتحذير الأحمر: خمس ثوانٍ فقط لاختراق النظام!',
        notesEn: 'Screens flashed red alert: five seconds to crack the gate!',
        bgId: 'yt_comic_cyber_neon',
        accent: '#22d3ee',
        camera: 'dramatic_push',
        transition: 'flash_white',
        cardTitleAr: 'اختراق!',
        cardTitleEn: 'BREACH!',
        cardSubAr: 'الشبكة 99',
        cardSubEn: 'Grid 99',
        assetIds: ['char_motion_comics_hacker', 'obj_motion_comics_laptop'],
        extraIconId: 'ico_motion_comics_wifi',
      },
      {
        titleAr: 'هجوم الدرونز السريع',
        titleEn: 'Neon Pursuit',
        notesAr: 'بدأت المطاردة عبر خطوط الضوء السريعة بين أبراج المدينة.',
        notesEn: 'The chase roared across glowing speed lanes between towers.',
        bgId: 'yt_comic_halftone',
        accent: '#e879f9',
        camera: 'pan_rtl',
        transition: 'wipe_rtl',
        cardTitleAr: 'أسرع!',
        cardTitleEn: 'FASTER!',
        cardSubAr: 'سرعة قصوى',
        cardSubEn: 'Max Speed',
        assetIds: ['char_motion_comics_gamer', 'obj_motion_comics_lightning_bolt'],
        extraIconId: 'ico_motion_comics_bolt',
      },
      {
        titleAr: 'تحميل البيانات والهروب',
        titleEn: 'Data Extracted',
        notesAr: 'نجحت المهمة في الثانية الأخيرة وانقطعت الإشارة تماماً.',
        notesEn: 'Mission cleared at the last second as the signal went dark.',
        bgId: 'yt_comic_cyber_neon',
        accent: '#22c55e',
        camera: 'zoom_out',
        transition: 'zoom_blur',
        cardTitleAr: 'تمت المهمة!',
        cardTitleEn: 'UPLOADED!',
        cardSubAr: '100% مكتمل',
        cardSubEn: '100% Done',
        assetIds: ['obj_motion_comics_smartphone', 'obj_motion_comics_gem_diamond'],
        extraIconId: 'ico_motion_comics_check',
      },
    ],
  },
  {
    id: 'scn_com_desert',
    style: 'motion_comics',
    titleAr: 'مغامرة كنز الصحراء',
    titleEn: 'Desert Treasure Showdown',
    descAr: '3 مشاهد بغروب الصحراء وألوان المغامرات الدافئة.',
    descEn: '3 warm desert-dusk comic scenes chasing ancient treasure.',
    catAr: 'مغامرة',
    catEn: 'Adventure',
    tags: ['desert', 'treasure', 'صحراء', 'كنز'],
    bgId: 'yt_comic_desert_dusk',
    accentColor: '#facc15',
    scenes: [
      {
        titleAr: 'البوصلة نحو الغروب',
        titleEn: 'Compass to Dusk',
        notesAr: 'خلف الكثبان الذهبية يختبئ سرّ عمره ألف عام.',
        notesEn: 'Behind the amber dunes waits a secret older than a millennium.',
        bgId: 'yt_comic_desert_dusk',
        accent: '#facc15',
        camera: 'pan_ltr',
        transition: 'fade',
        cardTitleAr: 'المسار السري',
        cardTitleEn: 'HIDDEN TRAIL',
        cardSubAr: 'بداية الرحلة',
        cardSubEn: 'Journey Begins',
        assetIds: ['char_motion_comics_explorer', 'obj_motion_comics_compass'],
        extraIconId: 'ico_motion_comics_star',
      },
      {
        titleAr: 'بوابة القلعة الرملية',
        titleEn: 'The Sand Fortress',
        notesAr: 'انفتحت البوابة الثقيلة لتكشف عن الممر المفقود.',
        notesEn: 'The heavy gate groaned open revealing the lost corridor.',
        bgId: 'yt_comic_action_gold',
        accent: '#dc2626',
        camera: 'zoom_in',
        transition: 'wipe_ltr',
        cardTitleAr: 'انكشف الممر!',
        cardTitleEn: 'FOUND IT!',
        cardSubAr: 'كنز الأجداد',
        cardSubEn: 'Ancient Vault',
        assetIds: ['obj_motion_comics_castle_tower', 'obj_motion_comics_key_vintage'],
        extraIconId: 'ico_motion_comics_search',
      },
      {
        titleAr: 'الجوهرة الأسطورية',
        titleEn: 'The Legendary Gem',
        notesAr: 'وسط وهج الشمس لمعت الجوهرة التي حلم بها الجميع.',
        notesEn: 'In the sunset glow gleamed the gem legends promised.',
        bgId: 'yt_comic_desert_dusk',
        accent: '#facc15',
        camera: 'zoom_out',
        transition: 'flash_white',
        cardTitleAr: 'أسطورة!',
        cardTitleEn: 'LEGENDARY!',
        cardSubAr: 'نهاية الرحلة',
        cardSubEn: 'Treasure Won',
        assetIds: ['obj_motion_comics_gem_diamond', 'obj_motion_comics_crown'],
        extraIconId: 'ico_motion_comics_fire',
      },
    ],
  },
  {
    id: 'scn_com_time_portal',
    style: 'motion_comics',
    titleAr: 'مفارقة بوابة الزمن',
    titleEn: 'Time Portal Paradox',
    descAr: '3 مشاهد خيال علمي كوميكس عن السفر عبر الزمن.',
    descEn: '3 sci-fi comic scenes racing through a fractured time loop.',
    catAr: 'خيال',
    catEn: 'Sci-Fi',
    tags: ['time', 'portal', 'زمن', 'خيال'],
    bgId: 'yt_comic_cyber_neon',
    accentColor: '#e879f9',
    scenes: [
      {
        titleAr: 'تشقق في الساعة الكونية',
        titleEn: 'Fracture in Time',
        notesAr: 'فجأة توقفت كل الساعات وفتحت بوابة زرقاء وسط الغرفة.',
        notesEn: 'Every clock froze as a glowing portal ripped open midair.',
        bgId: 'yt_comic_cyber_neon',
        accent: '#e879f9',
        camera: 'zoom_in',
        transition: 'flash_white',
        cardTitleAr: 'توقف الزمن!',
        cardTitleEn: 'TIME FREEZE!',
        cardSubAr: 'انحراف زمني',
        cardSubEn: 'Time Anomaly',
        assetIds: ['char_motion_comics_scientist_m', 'obj_motion_comics_hourglass'],
        extraIconId: 'ico_motion_comics_clock',
      },
      {
        titleAr: 'القفز إلى المستقبل',
        titleEn: 'Jump to Tomorrow',
        notesAr: 'ثلاث ثوانٍ فقط كانت كافية للعبور إلى عام مختلف تماماً.',
        notesEn: 'Three seconds was all it took to land in another century.',
        bgId: 'yt_comic_retro_pop',
        accent: '#ef4444',
        camera: 'shake_impact',
        transition: 'zoom_blur',
        cardTitleAr: 'وومش!',
        cardTitleEn: 'WHOOSH!',
        cardSubAr: 'عبور البوابة',
        cardSubEn: 'Portal Jump',
        assetIds: ['char_motion_comics_astronaut', 'obj_motion_comics_rocket'],
        extraIconId: 'ico_motion_comics_bolt',
      },
      {
        titleAr: 'إصلاح الخط الزمني',
        titleEn: 'Fixing the Timeline',
        notesAr: 'بإغلاق الحلقة الزمنية عاد العالم إلى توازنه من جديد.',
        notesEn: 'Closing the loop snapped the whole timeline back into place.',
        bgId: 'yt_comic_halftone',
        accent: '#facc15',
        camera: 'zoom_out',
        transition: 'iris_circle',
        cardTitleAr: 'تم الإصلاح!',
        cardTitleEn: 'RESTORED!',
        cardSubAr: 'عودة آمنة',
        cardSubEn: 'Safe Return',
        assetIds: ['obj_motion_comics_clock', 'obj_motion_comics_shield'],
        extraIconId: 'ico_motion_comics_check',
      },
    ],
  },
  {
    id: 'scn_com_space_alert',
    style: 'motion_comics',
    titleAr: 'إنذار محطة الفضاء',
    titleEn: 'Space Station Alert',
    descAr: '3 مشاهد فضائية متوترة برسوم كوميكس وانفجارات طاقة.',
    descEn: '3 high-stakes orbital comic scenes with alert bursts.',
    catAr: 'فضاء',
    catEn: 'Space',
    tags: ['space', 'station', 'فضاء', 'إنذار'],
    bgId: 'yt_comic_halftone',
    accentColor: '#facc15',
    scenes: [
      {
        titleAr: 'اصطدام نيزكي وشيك',
        titleEn: 'Meteor Alert!',
        notesAr: 'انطلقت صافرات المحطة حين اقتربت العاصفة الكونية بسرعة هائلة.',
        notesEn: 'Sirens blared across the station as the storm closed in fast.',
        bgId: 'yt_comic_halftone',
        accent: '#ef4444',
        camera: 'shake_impact',
        transition: 'flash_white',
        cardTitleAr: 'إنذار أحمر!',
        cardTitleEn: 'RED ALERT!',
        cardSubAr: 'المدار العلوي',
        cardSubEn: 'High Orbit',
        assetIds: ['char_motion_comics_astronaut', 'obj_motion_comics_satellite'],
        extraIconId: 'ico_motion_comics_alert',
      },
      {
        titleAr: 'إعادة توجيه الصاروخ',
        titleEn: 'Rerouting Thrusters',
        notesAr: 'ثبت الطاقم الدرع الواقي وأطلقوا محركات الدفع الاحتياطية.',
        notesEn: 'Crew locked the shields and fired backup thrusters full blast.',
        bgId: 'yt_comic_cyber_neon',
        accent: '#22d3ee',
        camera: 'dramatic_push',
        transition: 'wipe_ltr',
        cardTitleAr: 'إطلاق الدفع!',
        cardTitleEn: 'IGNITION!',
        cardSubAr: 'طاقة كاملة',
        cardSubEn: 'Full Thrust',
        assetIds: ['obj_motion_comics_rocket', 'obj_motion_comics_gear'],
        extraIconId: 'ico_motion_comics_fire',
      },
      {
        titleAr: 'نجاة الطاقم بالكامل',
        titleEn: 'All Crew Safe',
        notesAr: 'هدأ الفضاء من جديد وعادت الإشارة واضحة نحو كوكب الأرض.',
        notesEn: 'Space calmed again and a crisp green signal reached Earth.',
        bgId: 'yt_comic_action_gold',
        accent: '#059669',
        camera: 'zoom_out',
        transition: 'fade',
        cardTitleAr: 'نجاة!',
        cardTitleEn: 'SAFE!',
        cardSubAr: 'مهمة ناجحة',
        cardSubEn: 'Mission Saved',
        assetIds: ['obj_motion_comics_globe', 'obj_motion_comics_trophy'],
        extraIconId: 'ico_motion_comics_star',
      },
    ],
  },
  {
    id: 'scn_com_tournament',
    style: 'motion_comics',
    titleAr: 'نهائي البطولة الكبرى',
    titleEn: 'Grand Tournament Final',
    descAr: '3 مشاهد بوب آرت ملوّنة مليئة بالحماس وخطوط السرعة.',
    descEn: '3 bold retro pop-art scenes full of crowd hype and speed lines.',
    catAr: 'رياضة',
    catEn: 'Sports',
    tags: ['tournament', 'sports', 'بطولة', 'رياضة'],
    bgId: 'yt_comic_retro_pop',
    accentColor: '#ef4444',
    scenes: [
      {
        titleAr: 'الجولة الأخيرة تبدأ',
        titleEn: 'Final Round Begins',
        notesAr: 'الحلبة مشتعلة والجماهير تترقب اللحظة التي تصنع البطل.',
        notesEn: 'The arena roared as everyone waited for one historic move.',
        bgId: 'yt_comic_retro_pop',
        accent: '#ef4444',
        camera: 'zoom_in',
        transition: 'flash_white',
        cardTitleAr: 'الجولة 3!',
        cardTitleEn: 'ROUND 3!',
        cardSubAr: 'بداية الحسم',
        cardSubEn: 'Showtime',
        assetIds: ['char_motion_comics_coach', 'obj_motion_comics_megaphone'],
        extraIconId: 'ico_motion_comics_bell',
      },
      {
        titleAr: 'الهجمة المرتدة الخارقة',
        titleEn: 'Miracle Comeback',
        notesAr: 'انقلاب كامل في النتيجة خلال خمس ثوانٍ لا تُنسى!',
        notesEn: 'A stunning comeback flipped the score in five wild seconds!',
        bgId: 'yt_comic_action_gold',
        accent: '#dc2626',
        camera: 'shake_impact',
        transition: 'zoom_blur',
        cardTitleAr: 'بااام!',
        cardTitleEn: 'POW!',
        cardSubAr: 'لحظة جنونية',
        cardSubEn: 'Unbelievable!',
        assetIds: ['obj_motion_comics_lightning_bolt', 'obj_motion_comics_film_clapper'],
        extraIconId: 'ico_motion_comics_fire',
      },
      {
        titleAr: 'رفع الكأس الذهبية',
        titleEn: 'Lifting the Gold Cup',
        notesAr: 'لحظة تتويج تستحقها سنوات من التدريب والصبر.',
        notesEn: 'A crowning moment earned through years of grit and heart.',
        bgId: 'yt_comic_retro_pop',
        accent: '#facc15',
        camera: 'zoom_out',
        transition: 'iris_circle',
        cardTitleAr: 'البطل!',
        cardTitleEn: 'CHAMPION!',
        cardSubAr: 'المركز الأول',
        cardSubEn: '#1 Winner',
        assetIds: ['char_motion_comics_heroine', 'obj_motion_comics_trophy'],
        extraIconId: 'ico_motion_comics_star',
      },
    ],
  },
  {
    id: 'scn_com_underdog',
    style: 'motion_comics',
    titleAr: 'قصة البطل غير المتوقع',
    titleEn: 'Underdog Victory Story',
    descAr: '3 مشاهد ملهمة من الشك إلى التحدي ثم التتويج الكبير.',
    descEn: '3 inspiring comic panels from doubt to grit to triumph.',
    catAr: 'إلهام',
    catEn: 'Inspiring',
    tags: ['underdog', 'inspire', 'إلهام', 'تحدي'],
    bgId: 'yt_comic_action_gold',
    accentColor: '#dc2626',
    scenes: [
      {
        titleAr: 'الجميع قالوا: مستحيل!',
        titleEn: 'Everyone Said Impossible',
        notesAr: 'وقف وحيداً أمام التحدي الكبير بينما تراجع الآخرون.',
        notesEn: 'Standing alone before the giant challenge when others walked away.',
        bgId: 'yt_comic_noir_rain',
        accent: '#dc2626',
        camera: 'zoom_in',
        transition: 'fade',
        cardTitleAr: 'بداية صعبة',
        cardTitleEn: 'TOUGH START',
        cardSubAr: 'تحت الضغط',
        cardSubEn: 'Against the Odds',
        assetIds: ['char_motion_comics_student_m', 'obj_motion_comics_shield'],
        extraIconId: 'ico_motion_comics_question',
      },
      {
        titleAr: 'العمل بصمت وإصرار',
        titleEn: 'Quiet Relentless Work',
        notesAr: 'يوماً بعد يوم طوّر مهارته حتى صار أقوى من التوقعات.',
        notesEn: 'Day by day he sharpened his craft past everyone’s forecast.',
        bgId: 'yt_comic_desert_dusk',
        accent: '#facc15',
        camera: 'pan_ltr',
        transition: 'wipe_ltr',
        cardTitleAr: 'تطوّر مستمر!',
        cardTitleEn: 'LEVEL UP!',
        cardSubAr: 'لا استسلام',
        cardSubEn: 'Never Quit',
        assetIds: ['obj_motion_comics_chart_up', 'obj_motion_comics_lightbulb'],
        extraIconId: 'ico_motion_comics_arrow_up',
      },
      {
        titleAr: 'تجاوز كل التوقعات',
        titleEn: 'Shattered Every Limit',
        notesAr: 'النجاح الحقيقي يصنعه من يواصل السير حين يتوقف الجميع.',
        notesEn: 'Real victory belongs to whoever keeps walking past the doubt.',
        bgId: 'yt_comic_action_gold',
        accent: '#dc2626',
        camera: 'zoom_out',
        transition: 'flash_white',
        cardTitleAr: 'مذهل!',
        cardTitleEn: 'AMAZING!',
        cardSubAr: 'فوز مستحق',
        cardSubEn: 'Earned Victory',
        assetIds: ['obj_motion_comics_crown', 'obj_motion_comics_trophy'],
        extraIconId: 'ico_motion_comics_star',
      },
    ],
  },
];

export const SONNET_SCENARIOS: SonnetScenarioPreset[] = SCENARIO_DEFS.map((def) => ({
  id: def.id,
  style: def.style,
  titleAr: def.titleAr,
  titleEn: def.titleEn,
  descAr: def.descAr,
  descEn: def.descEn,
  categoryAr: def.catAr,
  categoryEn: def.catEn,
  tags: [...def.tags, def.style],
  bgId: def.bgId,
  accentColor: def.accentColor,
  sceneCount: def.scenes.length,
  buildScenes: (isRtl = true) => def.scenes.map((bp) => makeSonnetScene(def.style, bp, isRtl)),
}));

// =====================================================================
// 6. READY SINGLE-SCENE PRESETS (20 × 3 styles = 60 single scenes)
// =====================================================================

function buildScenePresets(): SonnetScenePreset[] {
  const out: SonnetScenePreset[] = [];

  // Re-use rich curated blueprints from scenarios first, then pad to 20 per style
  const styles: SonnetLibraryStyleId[] = ['motion_collage', 'doodle_sketch', 'motion_comics'];
  const extraTopics: Record<SonnetLibraryStyleId, Array<{
    id: string;
    ar: string;
    en: string;
    noteAr: string;
    noteEn: string;
    subAr: string;
    subEn: string;
    bg: SonnetStyleBackgroundId;
    accent: string;
    obj: string;
    char: string;
    ico: string;
    cam: CameraMotionKind;
  }>> = {
    motion_collage: [
      { id: 'c_archive_intro', ar: 'افتتاحية وثائقية', en: 'Documentary Intro', noteAr: 'في هذه القصة نكشف ما وراء العناوين الكبرى.', noteEn: 'In this story we uncover what lies behind the headlines.', subAr: 'حلقة خاصة', subEn: 'Special Report', bg: 'yt_collage_cork', accent: '#dc2626', obj: 'newspaper', char: 'journalist_m', ico: 'star', cam: 'zoom_in' },
      { id: 'c_secret_dossier', ar: 'ملف سري مرفق', en: 'Classified Dossier', noteAr: 'الوثيقة تحمل ختماً لم يُكشف إلا بعد سنوات.', noteEn: 'The document bore a stamp kept hidden for decades.', subAr: 'سري للغاية', subEn: 'Top Secret', bg: 'yt_collage_dark_news', accent: '#ef4444', obj: 'lock_pad', char: 'investigator', ico: 'alert', cam: 'dramatic_push' },
      { id: 'c_world_route', ar: 'مسار عالمي', en: 'World Trade Map', noteAr: 'خطوط الشحن ربطت قارات العالم في شبكة واحدة.', noteEn: 'Shipping routes bound distant continents into one grid.', subAr: 'خريطة تفاعلية', subEn: 'Interactive Map', bg: 'yt_collage_map_atlas', accent: '#b91c1c', obj: 'globe', char: 'explorer', ico: 'globe', cam: 'pan_ltr' },
      { id: 'c_blueprint_spec', ar: 'تحليل هندسي', en: 'Blueprint Deep Dive', noteAr: 'تفكيك التصميم يكشف سر الصمود عبر العقود.', noteEn: 'Breaking down the blueprint reveals why it endured.', subAr: 'رسم تفصيلي', subEn: 'Detail View', bg: 'yt_collage_blueprint_paper', accent: '#facc15', obj: 'compass', char: 'scientist_m', ico: 'target', cam: 'handheld_drift' },
      { id: 'c_mag_cover', ar: 'غلاف مجلة بارز', en: 'Bold Magazine Cover', noteAr: 'لحظة تصدرت كل الصحف والمجلات في وقت واحد.', noteEn: 'A moment that captured every front page at once.', subAr: 'الحدث الأبرز', subEn: 'Cover Story', bg: 'yt_collage_magazine_pop', accent: '#e11d48', obj: 'megaphone', char: 'journalist_f', ico: 'fire', cam: 'zoom_in' },
      { id: 'c_polaroid_mem', ar: 'ذاكرة مصورة', en: 'Polaroid Memory', noteAr: 'ثلاث لقطات أرشيفية تحفظ روح تلك المرحلة.', noteEn: 'Three snapshots preserve the spirit of that era.', subAr: 'ألبوم الذكريات', subEn: 'Photo Wall', bg: 'yt_collage_polaroid_wall', accent: '#2563eb', obj: 'camera_vintage', char: 'artist', ico: 'heart', cam: 'pan_rtl' },
      { id: 'c_empire_crown', ar: 'حكاية حكم', en: 'Tale of Power', noteAr: 'كيف تحكم قرارات صغيرة مصير دول بأكملها.', noteEn: 'How small decisions steer the fate of whole nations.', subAr: 'فصل تاريخي', subEn: 'History Chapter', bg: 'yt_collage_map_atlas', accent: '#d97706', obj: 'crown', char: 'royal_king', ico: 'bookmark', cam: 'zoom_out' },
      { id: 'c_news_break', ar: 'مقارنة أرقام', en: 'Numbers Breakdown', noteAr: 'الأرقام وحدها تكشف الفارق الحقيقي في السوق.', noteEn: 'The raw numbers alone tell the real market story.', subAr: 'بيانات موثقة', subEn: 'Verified Data', bg: 'yt_collage_magazine_pop', accent: '#059669', obj: 'chart_up', char: 'economist', ico: 'percent', cam: 'pan_ltr' },
      { id: 'c_crime_lens', ar: 'فحص الدليل', en: 'Examining the Clue', noteAr: 'عدسة المحقق تلتقط التفصيلة التي تجاهلها الجميع.', noteEn: 'The lens catches the detail everyone else skipped.', subAr: 'تحليل جنائي', subEn: 'Clue Check', bg: 'yt_collage_dark_news', accent: '#f59e0b', obj: 'magnifying_glass', char: 'investigator', ico: 'search', cam: 'zoom_in' },
      { id: 'c_voyage_sea', ar: 'رحلة بحرية تاريخية', en: 'Historic Voyage', noteAr: 'أبحروا أسابيع وسط المجهول نحو أفق جديد.', noteEn: 'They sailed for weeks into the unknown horizon.', subAr: 'مغامرة كبرى', subEn: 'Epic Voyage', bg: 'yt_collage_map_atlas', accent: '#0284c7', obj: 'ship_anchor', char: 'explorer', ico: 'arrow_right', cam: 'pan_ltr' },
    ],
    doodle_sketch: [
      { id: 'd_big_idea', ar: 'شرح الفكرة الكبرى', en: 'Big Idea Board', noteAr: 'لنبسّط هذه الفكرة المعقدة في رسمة واحدة واضحة.', noteEn: 'Let’s simplify this complex idea into one clear sketch.', subAr: 'مفهوم أساسي', subEn: 'Core Concept', bg: 'yt_doodle_board', accent: '#2563eb', obj: 'lightbulb', char: 'teacher_m', ico: 'idea', cam: 'zoom_in' },
      { id: 'd_chalk_lesson', ar: 'درس السبورة', en: 'Chalkboard Lesson', noteAr: 'ثلاث قواعد بسيطة تغيّر طريقة فهمك للموضوع.', noteEn: 'Three simple rules transform how you see the topic.', subAr: 'الدرس الأول', subEn: 'Lesson 01', bg: 'yt_doodle_chalkboard', accent: '#fde047', obj: 'book_open', char: 'scientist_m', ico: 'check', cam: 'pan_ltr' },
      { id: 'd_kraft_story', ar: 'ملخص على ورق كرافت', en: 'Kraft Summary Note', noteAr: 'دوّن أهم نقطتين كي لا تضيع الفكرة مع الزحام.', noteEn: 'Jot the top two points so the insight stays sharp.', subAr: 'ملاحظة سريعة', subEn: 'Quick Note', bg: 'yt_doodle_kraft_sketch', accent: '#ea580c', obj: 'coffee_cup', char: 'mentor', ico: 'bookmark', cam: 'handheld_drift' },
      { id: 'd_dot_plan', ar: 'خطة أسبوعية مرتبة', en: 'Weekly Dot Plan', noteAr: 'تقسيم المهام الصغيرة يصنع إنجازاً ضخماً بلا ضغط.', noteEn: 'Small tasks stack into huge progress with zero stress.', subAr: 'خطة عملية', subEn: 'Action Plan', bg: 'yt_doodle_dot_journal', accent: '#7c3aed', obj: 'clock', char: 'student_f', ico: 'calendar', cam: 'zoom_in' },
      { id: 'd_blue_system', ar: 'نظام العمل الذكي', en: 'Smart System Flow', noteAr: 'الأنظمة الجيدة تعمل بهدوء وتختصر نصف الوقت.', noteEn: 'Good systems run quietly and cut wasted time in half.', subAr: 'مخطط آلي', subEn: 'System Flow', bg: 'yt_doodle_blueprint_ink', accent: '#38bdf8', obj: 'gear', char: 'hacker', ico: 'bolt', cam: 'pan_rtl' },
      { id: 'd_sticky_brainstorm', ar: 'عصف ذهني سريع', en: 'Sticky Brainstorm', noteAr: 'ارمِ كل الأفكار على اللوح ثم اختر الأفضل.', noteEn: 'Put every idea on the wall first, then pick the best.', subAr: 'ورشة أفكار', subEn: 'Brainstorm', bg: 'yt_doodle_sticky_wall', accent: '#ea580c', obj: 'megaphone', char: 'artist', ico: 'star', cam: 'zoom_out' },
      { id: 'd_money_grow', ar: 'نمو المال بمرور الوقت', en: 'Money Growth Sketch', noteAr: 'قرارات صغيرة اليوم تصنع ثروة هادئة غداً.', noteEn: 'Tiny habits today build quiet wealth tomorrow.', subAr: 'ثقافة مالية', subEn: 'Money 101', bg: 'yt_doodle_board', accent: '#059669', obj: 'coin_stack', char: 'economist', ico: 'money', cam: 'pan_ltr' },
      { id: 'd_mind_focus', ar: 'أسرار التركيز العميق', en: 'Deep Focus Guide', noteAr: 'أغلق المشتتات لعشرين دقيقة وراقب جودة إنتاجك.', noteEn: 'Mute distractions for twenty minutes and watch quality soar.', subAr: 'تركيز عالٍ', subEn: 'Deep Focus', bg: 'yt_doodle_dot_journal', accent: '#2563eb', obj: 'brain', char: 'student_m', ico: 'target', cam: 'zoom_in' },
      { id: 'd_science_lab', ar: 'تجربة سريعة', en: 'Quick Lab Sketch', noteAr: 'كيف نتحقق من الفرضية بخطوات علمية بسيطة؟', noteEn: 'How do we test a hypothesis with simple steps?', subAr: 'خطوات علمية', subEn: 'Lab Steps', bg: 'yt_doodle_chalkboard', accent: '#38bdf8', obj: 'microscope', char: 'scientist_f', ico: 'search', cam: 'handheld_drift' },
      { id: 'd_quiz_ask', ar: 'سؤال للتفكير', en: 'Think About It', noteAr: 'قبل أن نكمل، ما الخيار الذي كنت ستتخذه هنا؟', noteEn: 'Before we continue, which path would you choose here?', subAr: 'توقف وفكّر', subEn: 'Pause & Reflect', bg: 'yt_doodle_sticky_wall', accent: '#e11d48', obj: 'key_vintage', char: 'teacher_m', ico: 'question', cam: 'zoom_in' },
    ],
    motion_comics: [
      { id: 'm_action_boom', ar: 'مشهد انفجار درامي', en: 'Dramatic Boom Panel', noteAr: 'في لحظة خاطفة تغيّر مجرى القصة بالكامل!', noteEn: 'In one blistering flash the whole plot turned upside down!', subAr: 'بوووم!', subEn: 'BOOM!', bg: 'yt_comic_action_gold', accent: '#dc2626', obj: 'bomb_comic', char: 'hero_masked', ico: 'fire', cam: 'shake_impact' },
      { id: 'm_noir_street', ar: 'زقاق الليل والمطر', en: 'Rainy Noir Alley', noteAr: 'ظل وحيد يعبر الشارع المبلل في صمت.', noteEn: 'A lone shadow crossed the wet street in silence.', subAr: 'مشهد ليلي', subEn: 'Night Scene', bg: 'yt_comic_noir_rain', accent: '#dc2626', obj: 'magnifying_glass', char: 'investigator', ico: 'eye', cam: 'dramatic_push' },
      { id: 'm_cyber_hack', ar: 'اختراق نيون خاطف', en: 'Neon Cyber Hack', noteAr: 'دخلت الإشارة عبر البوابة قبل أن ينغلق الجدار!', noteEn: 'The signal slipped through before the firewall slammed shut!', subAr: 'سرعة الضوء', subEn: 'Light Speed', bg: 'yt_comic_cyber_neon', accent: '#22d3ee', obj: 'laptop', char: 'hacker', ico: 'wifi', cam: 'zoom_in' },
      { id: 'm_halftone_clash', ar: 'مواجهة الأبطال', en: 'Hero vs Rival Clash', noteAr: 'التقت القوتان وسط شرارات الكهرباء المتطايرة!', noteEn: 'Both forces collided amid flying sparks of energy!', subAr: 'اصطدام!', subEn: 'CLASH!', bg: 'yt_comic_halftone', accent: '#facc15', obj: 'sword', char: 'villain', ico: 'bolt', cam: 'shake_impact' },
      { id: 'm_desert_quest', ar: 'رحلة الصحراء', en: 'Desert Quest Panel', noteAr: 'الكنز خلف القلعة التي لا يظهرها أي دليل.', noteEn: 'The treasure sleeps behind the fortress no map shows.', subAr: 'مغامرة كبرى', subEn: 'Epic Quest', bg: 'yt_comic_desert_dusk', accent: '#facc15', obj: 'compass', char: 'explorer', ico: 'star', cam: 'pan_ltr' },
      { id: 'm_pop_intro', ar: 'افتتاحية بوب آرت', en: 'Retro Pop-Art Intro', noteAr: 'استعد لحلقة مليئة بالإثارة والألوان الجريئة!', noteEn: 'Get ready for a bold, punchy action episode!', subAr: 'يلا نبدأ!', subEn: 'LET’S GO!', bg: 'yt_comic_retro_pop', accent: '#ef4444', obj: 'megaphone', char: 'gamer', ico: 'play', cam: 'zoom_in' },
      { id: 'm_space_jump', ar: 'قفزة فضائية', en: 'Orbital Jump', noteAr: 'أطلق المحرك الخارق وانطلق خارج الغلاف الجوي!', noteEn: 'Fired the thrusters and blasted straight past orbit!', subAr: 'إلى المدار!', subEn: 'TO ORBIT!', bg: 'yt_comic_halftone', accent: '#38bdf8', obj: 'rocket', char: 'astronaut', ico: 'arrow_up', cam: 'dramatic_push' },
      { id: 'm_shield_block', ar: 'صدّ الهجمة الحاسمة', en: 'Ultimate Shield Block', noteAr: 'درع واحد وقف صامداً أمام العاصفة بأكملها!', noteEn: 'One shield held firm against the entire incoming storm!', subAr: 'دفاع حديدي!', subEn: 'BLOCKED!', bg: 'yt_comic_action_gold', accent: '#2563eb', obj: 'shield', char: 'heroine', ico: 'check', cam: 'zoom_in' },
      { id: 'm_car_chase', ar: 'مطاردة السيارات', en: 'High-Speed Chase', noteAr: 'الانحراف الأخير عند الزاوية أنقذ المهمة!', noteEn: 'A razor-sharp drift around the corner saved the mission!', subAr: 'فووووم!', subEn: 'VROOM!', bg: 'yt_comic_retro_pop', accent: '#f97316', obj: 'car_retro', char: 'hero_masked', ico: 'bolt', cam: 'pan_rtl' },
      { id: 'm_victory_cup', ar: 'مشهد التتويج النهائي', en: 'Victory Finale', noteAr: 'نهاية بطولية تستحقها رحلة مليئة بالتحديات.', noteEn: 'A heroic finish worthy of every hard-fought step.', subAr: 'البطل!', subEn: 'CHAMPION!', bg: 'yt_comic_action_gold', accent: '#dc2626', obj: 'trophy', char: 'coach', ico: 'star', cam: 'zoom_out' },
    ],
  };

  for (const style of styles) {
    // 10 from scenarios (first 10 unique scenario scenes for this style)
    const fromScenarios = SCENARIO_DEFS.filter((s) => s.style === style)
      .flatMap((s) => s.scenes)
      .slice(0, 10);

    fromScenarios.forEach((bp, idx) => {
      out.push({
        id: `scn_preset_${style}_s${idx + 1}`,
        style,
        titleAr: bp.titleAr,
        titleEn: bp.titleEn,
        descAr: bp.notesAr,
        descEn: bp.notesEn,
        tags: [style, bp.titleAr, bp.titleEn.toLowerCase()],
        bgId: bp.bgId,
        accentColor: bp.accent,
        buildScene: (isRtl = true) => makeSonnetScene(style, bp, isRtl),
      });
    });

    // 10 extra standalone scenes per style → 20 per style = 60 total
    extraTopics[style].forEach((t) => {
      const bp: SceneBlueprint = {
        titleAr: t.ar,
        titleEn: t.en,
        notesAr: t.noteAr,
        notesEn: t.noteEn,
        bgId: t.bg,
        accent: t.accent,
        camera: t.cam,
        transition: style === 'motion_comics' ? 'flash_white' : 'fade',
        cardTitleAr: t.subAr,
        cardTitleEn: t.subEn,
        cardSubAr: t.ar,
        cardSubEn: t.en,
        assetIds: [`char_${style}_${t.char}`, `obj_${style}_${t.obj}`],
        extraIconId: `ico_${style}_${t.ico}`,
      };
      out.push({
        id: `scn_preset_${style}_${t.id}`,
        style,
        titleAr: t.ar,
        titleEn: t.en,
        descAr: t.noteAr,
        descEn: t.noteEn,
        tags: [style, t.ar, t.en.toLowerCase(), t.obj, t.char],
        bgId: t.bg,
        accentColor: t.accent,
        buildScene: (isRtl = true) => makeSonnetScene(style, bp, isRtl),
      });
    });
  }

  return out;
}

export const SONNET_SCENE_PRESETS: SonnetScenePreset[] = buildScenePresets();

export const SONNET_LIBRARY_STATS = {
  scenarios: SONNET_SCENARIOS.length,
  scenes: SONNET_SCENE_PRESETS.length,
  backgrounds: SONNET_LIBRARY_BACKGROUNDS.length,
  objects: SONNET_OBJECTS_LIBRARY.length,
  characters: SONNET_CHARACTERS_LIBRARY.length,
  icons: SONNET_ICONS_LIBRARY.length,
  total:
    SONNET_SCENARIOS.length +
    SONNET_SCENE_PRESETS.length +
    SONNET_LIBRARY_BACKGROUNDS.length +
    SONNET_OBJECTS_LIBRARY.length +
    SONNET_CHARACTERS_LIBRARY.length +
    SONNET_ICONS_LIBRARY.length,
};
