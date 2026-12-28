export type AspectRatio = '16:9' | '4:3' | 'custom';

export interface SlideDimensions {
  aspectRatio: AspectRatio;
  width: number;
  height: number;
}

export type TransitionKind =
  | 'none'
  | 'morph'
  | 'fade'
  | 'push'
  | 'wipe'
  | 'split'
  | 'reveal'
  | 'cut'
  | 'random_bars'
  | 'uncover'
  | 'cover'
  | 'flash'
  | 'dissolve'
  | 'clock'
  | 'shape'
  | 'zoom'
  | 'blinds'
  | 'checkerboard';

export type TransitionDirection =
  | 'left'
  | 'right'
  | 'top'
  | 'bottom'
  | 'horizontal_out'
  | 'vertical_out'
  | 'horizontal_in'
  | 'vertical_in'
  | 'horizontal'
  | 'vertical'
  | 'black'
  | 'in'
  | 'out';

export type TransitionSound =
  | 'none'
  | 'chime'
  | 'applause'
  | 'arrow'
  | 'click'
  | 'drumroll'
  | 'laser'
  | 'whoosh';

export interface SlideTransition {
  kind: TransitionKind;
  durationMs: number;
  direction?: TransitionDirection;
  sound?: TransitionSound;
  advanceOnClick?: boolean;
  autoAdvanceAfterMs?: number;
}

export type AnimationKind =
  | 'none'
  | 'appear'
  | 'fade'
  | 'fly_in'
  | 'fly_in_left'
  | 'fly_in_up'
  | 'float_in'
  | 'split'
  | 'wipe'
  | 'zoom'
  | 'bounce'
  | 'rotate'
  | 'swivel'
  | 'pulse'
  | 'spin'
  | 'grow_shrink'
  | 'teeter'
  | 'fade_out'
  | 'fly_out'
  | 'zoom_out';

export type AnimationDirection =
  | 'bottom'
  | 'left'
  | 'right'
  | 'top'
  | 'horizontal'
  | 'vertical'
  | 'center';

export type AnimationTrigger =
  | 'with_previous'
  | 'after_previous'
  | 'on_click'
  | 'on_element_click';

export type AnimationEasing = 'smooth' | 'linear' | 'ease_in' | 'ease_out' | 'bounce';

export interface ChainedAnimation {
  kind: Exclude<AnimationKind, 'none'>;
  durationMs: number;
  delayMs: number;
  direction?: AnimationDirection;
  trigger?: AnimationTrigger;
  easing?: AnimationEasing;
  repeatCount?: number;
}

export interface ElementAnimation {
  kind: AnimationKind;
  durationMs: number;
  delayMs: number;
  order: number;
  direction?: AnimationDirection;
  trigger?: AnimationTrigger;
  easing?: AnimationEasing;
  repeatCount?: number;
  chained?: ChainedAnimation[];
}

export interface BaseElement {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  opacity: number;
  zIndex: number;
  groupId?: string;
  locked?: boolean;
  flipX?: boolean;
  flipY?: boolean;
  shadow?: boolean;
  animation?: ElementAnimation;
  linkUrl?: string;
  linkSlideId?: string;
  linkAction?: 'next' | 'prev' | 'first' | 'last';
}

export interface TextElement extends BaseElement {
  type: 'text';
  text: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: '400' | '500' | '600' | '700';
  italic: boolean;
  underline: boolean;
  strikethrough?: boolean;
  textDirection?: 'auto' | 'ltr' | 'rtl';
  color: string;
  backgroundColor: string;
  align: 'left' | 'center' | 'right';
  listStyle: 'none' | 'bullet' | 'number';
  lineHeight: number;
  letterSpacing?: number;
  uppercase?: boolean;
  borderRadius?: number;
  textEffect?: 'none' | 'lift' | 'shadow' | 'neon' | 'hollow';
}

export type ShapeKind =
  | 'rect'
  | 'rounded'
  | 'pill'
  | 'ellipse'
  | 'triangle'
  | 'diamond'
  | 'star'
  | 'badge_star'
  | 'arrow_right'
  | 'arrow_up'
  | 'arrow_down'
  | 'double_arrow'
  | 'pentagon'
  | 'chevron_right'
  | 'hexagon'
  | 'octagon'
  | 'parallelogram'
  | 'trapezoid'
  | 'cylinder'
  | 'cross'
  | 'heart'
  | 'cloud'
  | 'line'
  | 'callout';

export interface ShapeElement extends BaseElement {
  type: 'shape';
  shapeKind: ShapeKind;
  fill: string;
  stroke: string;
  strokeWidth: number;
  cornerRadius: number;
  label?: string;
  labelColor?: string;
  labelSize?: number;
}

export type ImageFrameShape =
  | 'none'
  | 'rounded'
  | 'squircle'
  | 'pill'
  | 'circle'
  | 'arch'
  | 'hexagon'
  | 'diamond'
  | 'star';

export interface ImageElement extends BaseElement {
  type: 'image';
  src: string;
  alt: string;
  objectFit: 'cover' | 'contain';
  borderRadius: number;
  frameShape?: ImageFrameShape;
  brightness?: number;
  contrast?: number;
  saturate?: number;
  grayscale?: number;
  blur?: number;
  borderColor?: string;
  borderWidth?: number;
}

export interface TableElement extends BaseElement {
  type: 'table';
  rows: string[][];
  headerRow: boolean;
  bandedRows?: boolean;
  bandedBg?: string;
  headerBg: string;
  headerColor: string;
  cellBg: string;
  cellColor: string;
  borderColor: string;
  fontSize: number;
}

export type ChartKind =
  | 'bar'
  | 'line'
  | 'pie'
  | 'scatter'
  | 'histogram'
  | 'area'
  | 'boxplot'
  | 'heatmap';

export interface ChartSeries {
  name: string;
  color: string;
  values: number[];
}

export interface ChartElement extends BaseElement {
  type: 'chart';
  chartType: ChartKind;
  title: string;
  labels: string[];
  series: ChartSeries[];
  showLegend: boolean;
  showGrid: boolean;
  smoothCurve?: boolean;
  lineWidth?: number;
  showPoints?: boolean;
  showValues?: boolean;
  areaOpacity?: number;
  valueSuffix?: string;
  xAxisLabel?: string;
  yAxisLabel?: string;
  backgroundColor: string;
  textColor: string;
}

export interface EquationElement extends BaseElement {
  type: 'equation';
  latex: string;
  fontSize: number;
  color: string;
  backgroundColor: string;
}

export interface MediaElement extends BaseElement {
  type: 'media';
  mediaKind: 'audio' | 'video';
  src: string;
  title: string;
}

export type SlideElement =
  | TextElement
  | ShapeElement
  | ImageElement
  | TableElement
  | ChartElement
  | EquationElement
  | MediaElement;

export type SlideLayoutKind =
  | 'title'
  | 'title_content'
  | 'section'
  | 'two_content'
  | 'comparison'
  | 'title_only'
  | 'big_stat'
  | 'three_columns'
  | 'quote_feature'
  | 'timeline_steps'
  | 'photo_overlay'
  | 'blank';

export interface HeaderFooterConfig {
  showSlideNumber: boolean;
  showDate: boolean;
  dateText: string;
  showFooter: boolean;
  footerText: string;
  skipTitleSlide: boolean;
}

export interface BrandKit {
  brandName: string;
  colors: string[];
  headingFont: string;
  bodyFont: string;
  logoDataUrl?: string;
}

export interface SlideComment {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export type DrawToolMode =
  | 'select'
  | 'lasso'
  | 'eraser'
  | 'pen'
  | 'pencil'
  | 'highlighter'
  | 'fountain'
  | 'brush';

export interface DrawInkPoint {
  x: number;
  y: number;
}

export interface DrawInkStroke {
  id: string;
  tool: Exclude<DrawToolMode, 'select' | 'lasso' | 'eraser'>;
  color: string;
  width: number;
  opacity: number;
  points: DrawInkPoint[];
  rainbow?: boolean;
}

export interface Slide {
  id: string;
  title: string;
  layout?: SlideLayoutKind;
  hidden?: boolean;
  backgroundColor: string;
  backgroundGradient?: string;
  backgroundImageUrl?: string;
  backgroundOverlay?: number;
  transition: SlideTransition;
  notes: string;
  comments?: SlideComment[];
  inkStrokes?: DrawInkStroke[];
  elements: SlideElement[];
}

export interface ThemeSpec {
  id: string;
  name: string;
  category: string;
  background: string;
  surface: string;
  primaryText: string;
  secondaryText: string;
  accent: string;
  chartPalette: string[];
  headingFont: string;
  bodyFont: string;
}

export interface CustomSlideShow {
  id: string;
  name: string;
  slideIds: string[];
}

export interface SlideshowSettings {
  loopUntilEsc: boolean;
  showWithoutNarration: boolean;
  showWithoutAnimation: boolean;
  playNarrations: boolean;
  useTimings: boolean;
  showMediaControls: boolean;
  usePresenterView: boolean;
  monitorMode: 'automatic' | 'primary' | 'projector';
  penColor: string;
  rangeMode: 'all' | 'range' | 'custom';
  rangeFrom: number;
  rangeTo: number;
  activeCustomShowId?: string;
}

export interface Presentation {
  id: string;
  title: string;
  author: string;
  dimensions: SlideDimensions;
  theme: ThemeSpec;
  headerFooter?: HeaderFooterConfig;
  slideshowSettings?: SlideshowSettings;
  customShows?: CustomSlideShow[];
  slides: Slide[];
  updatedAt: string;
}

export interface TemplateDefinition {
  id: string;
  name: string;
  category: string;
  description: string;
  theme: ThemeSpec;
  buildSlides: () => Slide[];
}

export type WorkspaceViewMode =
  | 'normal'
  | 'outline'
  | 'sorter'
  | 'notes_page'
  | 'reading'
  | 'slide_master'
  | 'handout_master'
  | 'notes_master';

export type ColorDisplayMode =
  | 'color'
  | 'grayscale'
  | 'bw'
  | 'protanopia'
  | 'deuteranopia'
  | 'tritanopia'
  | 'achromatopsia';

export type ViewDirectionMode = 'ltr' | 'rtl';

export type HandoutSlidesPerPage = 1 | 2 | 3 | 4 | 6;

export type RibbonTab =
  | 'home'
  | 'insert'
  | 'draw'
  | 'design'
  | 'transitions'
  | 'animations'
  | 'slideshow'
  | 'view'
  | 'addins'
  | 'showmaster'
  | 'help'
  | 'export'
  | 'ai';
