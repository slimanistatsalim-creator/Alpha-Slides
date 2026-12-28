import type { StickmanMood } from './stickmanEmotionEngine';
import type { StickmanProp } from './stickmanMotionEngine';
import type { StickmanOutfitId } from './stickmanSceneryEngine';

export type StudioRenderMode =
  | 'stickman'
  | 'stickman_3d'
  | 'pixar_2d'
  | 'ghibli_2d'
  | 'lego_3d'
  | 'opus_motion'
  | 'journalist'
  | 'sonnet_styles';

export type SonnetStyleFormatId =
  | 'motion_collage'
  | 'doodle_sketch'
  | 'motion_comics'
  | 'kinetic_typography'
  | 'action_3d_intro';

export interface SonnetStyleFormatMeta {
  id: SonnetStyleFormatId;
  labelAr: string;
  labelEn: string;
  descAr: string;
  descEn: string;
  defaultBgId: SonnetStyleBackgroundId;
  defaultThreePreset: 'editorial_depth' | 'glass_cards_3d' | 'gravity_bounce' | 'spring_lattice' | 'lego_brick_world';
}

export type JournalistFormatId =
  | 'news_bulletin'
  | 'field_report'
  | 'interview'
  | 'press_conference'
  | 'breaking_news';

export interface JournalistFormatMeta {
  id: JournalistFormatId;
  labelAr: string;
  labelEn: string;
  defaultBgId: JournalistBackgroundId;
  defaultSetting: 'news_desk_studio' | 'field_broadcast' | 'interview_set' | 'press_podium_hall' | 'breaking_newsroom';
  defaultSpeakerMode: 'single' | 'dual' | 'multi';
  defaultEmotion: 'news_anchor' | 'field_reporter' | 'interview_host' | 'press_conference' | 'breaking_urgent';
}

export type CharacterHairStyle =
  | 'short_neat'
  | 'curly_puff'
  | 'bob_cut'
  | 'long_flowing'
  | 'twin_braids'
  | 'spiky_youth'
  | 'ponytail'
  | 'bald';

export type Pixar2DBackgroundId =
  | 'pixar_piazza_2d'
  | 'pixar_meadow_2d'
  | 'pixar_atelier_2d'
  | 'pixar_harbor_2d'
  | 'pixar_city_2d'
  | 'pixar_midnight_2d';

export type GhibliBackgroundId =
  | 'ghibli_summer_hill'
  | 'ghibli_lantern_town'
  | 'ghibli_forest_shrine'
  | 'ghibli_rain_train'
  | 'ghibli_coastal_wind'
  | 'ghibli_starlight_lake';

export type OpusBackgroundId =
  | 'opus_parchment'
  | 'opus_terminal'
  | 'opus_math_dark'
  | 'opus_editorial_grid'
  | 'opus_glass_ui'
  | 'opus_keynote_warm';

export type Stickman3DBackgroundId =
  | 'stick3d_neon_arena'
  | 'stick3d_void_aurora'
  | 'stick3d_cyber_grid'
  | 'stick3d_golden_stage'
  | 'stick3d_crystal_lab'
  | 'stick3d_sunset_rooftop';

export type LegoBackgroundId =
  | 'lego_sunny_city'
  | 'lego_castle_kingdom'
  | 'lego_space_station'
  | 'lego_pirate_cove'
  | 'lego_workshop_table'
  | 'lego_night_neon_bricks';

export type JournalistBackgroundId =
  | 'news_anchor_desk'
  | 'news_field_outdoor'
  | 'news_interview_set'
  | 'news_press_podium'
  | 'news_breaking_room';

export type SonnetStyleBackgroundId =
  | 'yt_collage_cork'
  | 'yt_collage_dark_news'
  | 'yt_collage_map_atlas'
  | 'yt_collage_blueprint_paper'
  | 'yt_collage_magazine_pop'
  | 'yt_collage_polaroid_wall'
  | 'yt_doodle_board'
  | 'yt_doodle_chalkboard'
  | 'yt_doodle_kraft_sketch'
  | 'yt_doodle_dot_journal'
  | 'yt_doodle_blueprint_ink'
  | 'yt_doodle_sticky_wall'
  | 'yt_comic_halftone'
  | 'yt_comic_noir_rain'
  | 'yt_comic_cyber_neon'
  | 'yt_comic_action_gold'
  | 'yt_comic_desert_dusk'
  | 'yt_comic_retro_pop'
  | 'yt_kinetic_stage'
  | 'yt_action_3d_grid';

export type StudioExtraBackgroundId =
  | Pixar2DBackgroundId
  | GhibliBackgroundId
  | OpusBackgroundId
  | Stickman3DBackgroundId
  | LegoBackgroundId
  | JournalistBackgroundId
  | SonnetStyleBackgroundId;

export interface StudioModeMeta {
  id: StudioRenderMode;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  storageKey: string;
  badgeColor: string;
}

export const JOURNALIST_FORMAT_OPTIONS: JournalistFormatMeta[] = [
  {
    id: 'news_bulletin',
    labelAr: 'نشرة أخبار (مذيع الاستوديو)',
    labelEn: 'News Bulletin (Anchor Desk)',
    defaultBgId: 'news_anchor_desk',
    defaultSetting: 'news_desk_studio',
    defaultSpeakerMode: 'single',
    defaultEmotion: 'news_anchor',
  },
  {
    id: 'field_report',
    labelAr: 'مراسل ميداني (نقل خبر من الخارج)',
    labelEn: 'Field Reporter (Outdoor Live)',
    defaultBgId: 'news_field_outdoor',
    defaultSetting: 'field_broadcast',
    defaultSpeakerMode: 'dual',
    defaultEmotion: 'field_reporter',
  },
  {
    id: 'interview',
    labelAr: 'حوار صحفي (مذيع + ضيف)',
    labelEn: 'Journalist Interview (1-on-1)',
    defaultBgId: 'news_interview_set',
    defaultSetting: 'interview_set',
    defaultSpeakerMode: 'dual',
    defaultEmotion: 'interview_host',
  },
  {
    id: 'press_conference',
    labelAr: 'مؤتمر صحفي (شخصية + أسئلة الصحفيين)',
    labelEn: 'Press Conference (VIP + Reporters)',
    defaultBgId: 'news_press_podium',
    defaultSetting: 'press_podium_hall',
    defaultSpeakerMode: 'multi',
    defaultEmotion: 'press_conference',
  },
  {
    id: 'breaking_news',
    labelAr: 'خبر عاجل ونقل أخبار مهمة',
    labelEn: 'Breaking News Coverage',
    defaultBgId: 'news_breaking_room',
    defaultSetting: 'breaking_newsroom',
    defaultSpeakerMode: 'dual',
    defaultEmotion: 'breaking_urgent',
  },
];

export const STUDIO_MODES: Record<StudioRenderMode, StudioModeMeta> = {
  stickman: {
    id: 'stickman',
    titleAr: 'ستوديو ستيك مان والموشن غرافيك',
    titleEn: 'Stickman & Motion Studio',
    subtitleAr: 'رسوم ستيك مان تعبيرية · موشن غرافيك · كروما وتصدير فيديو',
    subtitleEn: 'Articulated stickman animation, motion graphics, chroma key & MP4 export',
    storageKey: 'alpha_stickman_motion_studio_v1',
    badgeColor: '#2563EB',
  },
  journalist: {
    id: 'journalist',
    titleAr: 'ستوديو الصحفي والأخبار التلفزيونية',
    titleEn: 'Journalist & Broadcast News Studio',
    subtitleAr: 'نشرات الأخبار، مراسل ميداني من الخارج، مقابلات صحفية، مؤتمرات صحفية وأخبار عاجلة',
    subtitleEn: 'TV anchor desk, outdoor live reporter, 1-on-1 interviews, VIP press conference & breaking news',
    storageKey: 'alpha_journalist_news_studio_v1',
    badgeColor: '#DC2626',
  },
  pixar_2d: {
    id: 'pixar_2d',
    titleAr: 'ستوديو بيكسار السينمائي (Pixar 3D Style)',
    titleEn: 'Pixar Animated Cinema Studio',
    subtitleAr: 'ستايل بيكسار السينمائي المضيء · شخصيات بملامح وعيون لامعة وخلفيات عميقة وحية',
    subtitleEn: 'Volumetric Pixar animated look · sculpted curls, glossy eyes, golden bokeh & 3D worlds',
    storageKey: 'alpha_pixar_2d_studio_v1',
    badgeColor: '#EA580C',
  },
  ghibli_2d: {
    id: 'ghibli_2d',
    titleAr: 'ستوديو جيبلي الكامل (أنمي مرسوم يدوياً)',
    titleEn: 'Studio Ghibli 2D Anime Studio',
    subtitleAr: 'خلفيات مائية وغواش مرسومة يدوياً · شخصيات أنمي بظلال سيل وحركة الرياح',
    subtitleEn: 'Hand-painted watercolor gouache worlds & cel-shaded 2D anime characters',
    storageKey: 'alpha_ghibli_2d_studio_v1',
    badgeColor: '#059669',
  },
  opus_motion: {
    id: 'opus_motion',
    titleAr: 'ستوديو كلود أوبوس للفيديو (Claude Opus Motion)',
    titleEn: 'Claude Opus Motion Video Studio',
    subtitleAr: 'فيديوهات موشن غرافيك هندسية بأسلوب Claude Opus وRemotion · كود حي، عقد معمارية، رسوم بيانية ومعادلات',
    subtitleEn: 'Editorial & algorithmic Remotion-style explainer videos · live terminals, node graphs, Bento cards & math curves',
    storageKey: 'alpha_opus_motion_studio_v1',
    badgeColor: '#D97757',
  },
  stickman_3d: {
    id: 'stickman_3d',
    titleAr: 'ستوديو ستيك مان 3D بالمؤثرات',
    titleEn: 'Stickman 3D FX Studio',
    subtitleAr: 'شخصيات ستيك مان ثلاثية الأبعاد لامعة · مفاصل معدنية · هالات ضوئية وحلبة مؤثرات وفيزياء Three.js',
    subtitleEn: 'Glossy 3D capsule stickmen, metallic ball joints, glowing aura trails & Three.js arena FX',
    storageKey: 'alpha_stickman_3d_studio_v1',
    badgeColor: '#7C3AED',
  },
  lego_3d: {
    id: 'lego_3d',
    titleAr: 'ستوديو ليغو ومكعبات البناء',
    titleEn: 'LEGO Brick World Studio',
    subtitleAr: 'عالم مكعبات ABS لامع · شخصيات ميني فيغر بمفاصل وأيدي ليغو · خلفيات وفيزياء مكعبات Three.js',
    subtitleEn: 'Glossy ABS brick world, stud baseplates, classic minifigures & bouncing Three.js bricks',
    storageKey: 'alpha_lego_3d_studio_v1',
    badgeColor: '#E11D48',
  },
  sonnet_styles: {
    id: 'sonnet_styles',
    titleAr: 'ستوديو ستايلات يوتيوب (5 أنماط)',
    titleEn: 'YouTube Styles Studio (5 Formats)',
    subtitleAr: 'موشن كولاج وثائقي (Vox) · رسوم الدودل العلمية · كوميكس متحركة · تايبوجرافي حركي · افتتاحية 3D حركية',
    subtitleEn: 'Motion Collage · Doodle Sketch · Motion Comics · Kinetic Typography · 3D Roblox Action Hook',
    storageKey: 'alpha_youtube_styles_studio_v1',
    badgeColor: '#0EA5E9',
  },
};

export const SONNET_STYLE_FORMAT_OPTIONS: SonnetStyleFormatMeta[] = [
  {
    id: 'motion_collage',
    labelAr: 'موشن كولاج (وثائقي / قصص)',
    labelEn: 'Motion Collage (Documentary)',
    descAr: 'قصاصات ورق ولاصق ومشابك وخرائط أرشيفية بأسلوب Vox لقنوات التاريخ والقصص الحقيقية.',
    descEn: 'Archival paper cutouts, tape textures, and Vox-style documentary visual storytelling.',
    defaultBgId: 'yt_collage_cork',
    defaultThreePreset: 'editorial_depth',
  },
  {
    id: 'doodle_sketch',
    labelAr: 'رسوم الدودل (شروحات وعلوم)',
    labelEn: 'Doodle Animation (Explainer)',
    descAr: 'سبورة تخطيطية برسوم يدوية حبرية لشرح العلوم والاقتصاد واللغات بوضوح وتشويق.',
    descEn: 'Hand-drawn whiteboard ink sketches and marker diagrams for science, finance & learning.',
    defaultBgId: 'yt_doodle_board',
    defaultThreePreset: 'spring_lattice',
  },
  {
    id: 'motion_comics',
    labelAr: 'موشن كوميكس (مغامرات ورعب)',
    labelEn: 'Motion Comics (Story Panels)',
    descAr: 'إطارات قصص مصورة بنقاط هالفتون وانفجارات درامية وخطوط سرعة لقنوات المغامرة والغموض.',
    descEn: 'Dramatic Ben-Day halftone comic panels, ink gutters & action SFX bursts.',
    defaultBgId: 'yt_comic_halftone',
    defaultThreePreset: 'glass_cards_3d',
  },
  {
    id: 'kinetic_typography',
    labelAr: 'تايبوجرافي حركي (إيقاعي سريع)',
    labelEn: 'Kinetic Typography (Beat-Synced)',
    descAr: 'نصوص حركية ضخمة متزامنة كلمة بكلمة مع الإيقاع والصوت لعرض الحقائق والاقتباسات.',
    descEn: 'Punchy word-by-word beat-synced typography slams and bold geometric color blocking.',
    defaultBgId: 'yt_kinetic_stage',
    defaultThreePreset: 'editorial_depth',
  },
  {
    id: 'action_3d_intro',
    labelAr: 'افتتاحية 3D (روبلوكس وأكشن)',
    labelEn: '3D Action Hook (Roblox Style)',
    descAr: 'مشهد 3D حركي بأسلوب الألعاب وروبلوكس لجذب الانتباه في أول 5 ثوانٍ من الفيديو.',
    descEn: 'High-retention blocky 3D Roblox-inspired action intro for opening hooks.',
    defaultBgId: 'yt_action_3d_grid',
    defaultThreePreset: 'lego_brick_world',
  },
];

export interface ExtraBackgroundMeta {
  id: StudioExtraBackgroundId;
  studioMode: 'pixar_2d' | 'ghibli_2d' | 'opus_motion' | 'stickman_3d' | 'lego_3d' | 'journalist' | 'sonnet_styles';
  labelAr: string;
  labelEn: string;
  isDark: boolean;
  swatch: string;
  defaultStroke: string;
  defaultAccent: string;
}

export const PIXAR_2D_BACKGROUNDS: ExtraBackgroundMeta[] = [
  {
    id: 'pixar_piazza_2d',
    studioMode: 'pixar_2d',
    labelAr: 'بيكسار · الحي والمنزل المشمس',
    labelEn: 'Pixar · Sunlit Neighborhood & Home',
    isDark: false,
    swatch: '#FDE6C4',
    defaultStroke: '#2B2118',
    defaultAccent: '#2563EB',
  },
  {
    id: 'pixar_meadow_2d',
    studioMode: 'pixar_2d',
    labelAr: 'بيكسار · المرج الأخضر والبحيرة',
    labelEn: 'Pixar · Lush Green Meadow & Lake',
    isDark: false,
    swatch: '#7DD3FC',
    defaultStroke: '#1E293B',
    defaultAccent: '#10B981',
  },
  {
    id: 'pixar_atelier_2d',
    studioMode: 'pixar_2d',
    labelAr: 'بيكسار · الغرفة الدافئة والمكتبة',
    labelEn: 'Pixar · Cozy Golden Room & Study',
    isDark: false,
    swatch: '#F6E7D7',
    defaultStroke: '#292524',
    defaultAccent: '#EA580C',
  },
  {
    id: 'pixar_harbor_2d',
    studioMode: 'pixar_2d',
    labelAr: 'بيكسار · الميناء الذهبي والشاطئ',
    labelEn: 'Pixar · Sunset Harbor & Coast',
    isDark: true,
    swatch: '#1F3A5F',
    defaultStroke: '#F8FAFC',
    defaultAccent: '#FB923C',
  },
  {
    id: 'pixar_city_2d',
    studioMode: 'pixar_2d',
    labelAr: 'بيكسار · المدينة الحيوية والأبراج',
    labelEn: 'Pixar · Vibrant Pixar City Skyline',
    isDark: false,
    swatch: '#93C5FD',
    defaultStroke: '#1E293B',
    defaultAccent: '#0EA5E9',
  },
  {
    id: 'pixar_midnight_2d',
    studioMode: 'pixar_2d',
    labelAr: 'بيكسار · ليلة النجوم والقمر الساحرة',
    labelEn: 'Pixar · Starlight Cosmic Night',
    isDark: true,
    swatch: '#171C3A',
    defaultStroke: '#F8FAFC',
    defaultAccent: '#FBBF24',
  },
];

export const GHIBLI_2D_BACKGROUNDS: ExtraBackgroundMeta[] = [
  {
    id: 'ghibli_summer_hill',
    studioMode: 'ghibli_2d',
    labelAr: 'جيبلي · تل الصيف وغيوم ميازاكي',
    labelEn: 'Ghibli · Summer Clouds & Hill',
    isDark: false,
    swatch: '#7CC6FE',
    defaultStroke: '#2C221E',
    defaultAccent: '#16A34A',
  },
  {
    id: 'ghibli_lantern_town',
    studioMode: 'ghibli_2d',
    labelAr: 'جيبلي · بلدة الفوانيس عند الغروب',
    labelEn: 'Ghibli · Twilight Lantern Town',
    isDark: true,
    swatch: '#35284A',
    defaultStroke: '#2B1E1A',
    defaultAccent: '#F97316',
  },
  {
    id: 'ghibli_forest_shrine',
    studioMode: 'ghibli_2d',
    labelAr: 'جيبلي · غابة الأشجار والضوء الذهبي',
    labelEn: 'Ghibli · Sunlit Spirit Forest',
    isDark: false,
    swatch: '#CBE3C0',
    defaultStroke: '#26201B',
    defaultAccent: '#15803D',
  },
  {
    id: 'ghibli_rain_train',
    studioMode: 'ghibli_2d',
    labelAr: 'جيبلي · محطة القطار والمطر الهادئ',
    labelEn: 'Ghibli · Rainy Coastal Track',
    isDark: false,
    swatch: '#9FB3C8',
    defaultStroke: '#242933',
    defaultAccent: '#0284C7',
  },
  {
    id: 'ghibli_coastal_wind',
    studioMode: 'ghibli_2d',
    labelAr: 'جيبلي · جرف البحر وطاحونة الرياح',
    labelEn: 'Ghibli · Coastal Windmill Cliff',
    isDark: false,
    swatch: '#93D5EE',
    defaultStroke: '#2B221D',
    defaultAccent: '#E11D48',
  },
  {
    id: 'ghibli_starlight_lake',
    studioMode: 'ghibli_2d',
    labelAr: 'جيبلي · بحيرة النجوم واليراعات',
    labelEn: 'Ghibli · Firefly Starlight Lake',
    isDark: true,
    swatch: '#0F2537',
    defaultStroke: '#231D1A',
    defaultAccent: '#FACC15',
  },
];

export const OPUS_BACKGROUNDS: ExtraBackgroundMeta[] = [
  {
    id: 'opus_parchment',
    studioMode: 'opus_motion',
    labelAr: 'أوبوس · ورق أنثروبيك التحريري',
    labelEn: 'Opus · Editorial Parchment',
    isDark: false,
    swatch: '#FAF9F5',
    defaultStroke: '#191918',
    defaultAccent: '#D97757',
  },
  {
    id: 'opus_terminal',
    studioMode: 'opus_motion',
    labelAr: 'أوبوس · مسرح الكود الداكن',
    labelEn: 'Opus · Obsidian Code Theater',
    isDark: true,
    swatch: '#0D1117',
    defaultStroke: '#F1F5F9',
    defaultAccent: '#F97316',
  },
  {
    id: 'opus_math_dark',
    studioMode: 'opus_motion',
    labelAr: 'أوبوس · مستوى الرياضيات الكحلي',
    labelEn: 'Opus · 3B1B Coordinate Navy',
    isDark: true,
    swatch: '#0C1222',
    defaultStroke: '#F8FAFC',
    defaultAccent: '#38BDF8',
  },
  {
    id: 'opus_editorial_grid',
    studioMode: 'opus_motion',
    labelAr: 'أوبوس · شبكة التصميم السويسري',
    labelEn: 'Opus · Swiss Architectural Grid',
    isDark: false,
    swatch: '#F8FAFC',
    defaultStroke: '#0F172A',
    defaultAccent: '#2563EB',
  },
  {
    id: 'opus_glass_ui',
    studioMode: 'opus_motion',
    labelAr: 'أوبوس · واجهة الزجاج الليلية',
    labelEn: 'Opus · Midnight Glass UI',
    isDark: true,
    swatch: '#0F172A',
    defaultStroke: '#F8FAFC',
    defaultAccent: '#A855F7',
  },
  {
    id: 'opus_keynote_warm',
    studioMode: 'opus_motion',
    labelAr: 'أوبوس · كينوت الفحم الدافئ',
    labelEn: 'Opus · Warm Charcoal Keynote',
    isDark: true,
    swatch: '#141413',
    defaultStroke: '#FAF9F5',
    defaultAccent: '#D97757',
  },
];

export const STICKMAN_3D_BACKGROUNDS: ExtraBackgroundMeta[] = [
  {
    id: 'stick3d_neon_arena',
    studioMode: 'stickman_3d',
    labelAr: 'ستيك مان 3D · حلبة النيون المضيئة',
    labelEn: 'Stickman 3D · Neon Ring Arena',
    isDark: true,
    swatch: '#1E1B4B',
    defaultStroke: '#F8FAFC',
    defaultAccent: '#38BDF8',
  },
  {
    id: 'stick3d_void_aurora',
    studioMode: 'stickman_3d',
    labelAr: 'ستيك مان 3D · فراغ الشفق الكوني',
    labelEn: 'Stickman 3D · Cosmic Aurora Void',
    isDark: true,
    swatch: '#0F172A',
    defaultStroke: '#F8FAFC',
    defaultAccent: '#A855F7',
  },
  {
    id: 'stick3d_cyber_grid',
    studioMode: 'stickman_3d',
    labelAr: 'ستيك مان 3D · الشبكة السيبرانية',
    labelEn: 'Stickman 3D · Cyber Laser Grid',
    isDark: true,
    swatch: '#0B1120',
    defaultStroke: '#E2E8F0',
    defaultAccent: '#EC4899',
  },
  {
    id: 'stick3d_golden_stage',
    studioMode: 'stickman_3d',
    labelAr: 'ستيك مان 3D · المسرح الذهبي الفاخر',
    labelEn: 'Stickman 3D · Golden Spotlight Stage',
    isDark: true,
    swatch: '#1C1917',
    defaultStroke: '#FEF3C7',
    defaultAccent: '#F59E0B',
  },
  {
    id: 'stick3d_crystal_lab',
    studioMode: 'stickman_3d',
    labelAr: 'ستيك مان 3D · مختبر الكريستال المضيء',
    labelEn: 'Stickman 3D · Crystal Prism Lab',
    isDark: false,
    swatch: '#DBEAFE',
    defaultStroke: '#0F172A',
    defaultAccent: '#0284C7',
  },
  {
    id: 'stick3d_sunset_rooftop',
    studioMode: 'stickman_3d',
    labelAr: 'ستيك مان 3D · سطح المدينة عند الغروب',
    labelEn: 'Stickman 3D · Sunset Skyline Rooftop',
    isDark: true,
    swatch: '#3B1D4E',
    defaultStroke: '#FFF7ED',
    defaultAccent: '#FB7185',
  },
];

export const LEGO_BACKGROUNDS: ExtraBackgroundMeta[] = [
  {
    id: 'lego_sunny_city',
    studioMode: 'lego_3d',
    labelAr: 'ليغو · مدينة المكعبات المشمسة',
    labelEn: 'LEGO · Sunny Brick City',
    isDark: false,
    swatch: '#38BDF8',
    defaultStroke: '#0F172A',
    defaultAccent: '#E11D48',
  },
  {
    id: 'lego_castle_kingdom',
    studioMode: 'lego_3d',
    labelAr: 'ليغو · قلعة الفرسان والمملكة',
    labelEn: 'LEGO · Medieval Brick Castle',
    isDark: false,
    swatch: '#93C5FD',
    defaultStroke: '#1E293B',
    defaultAccent: '#D97706',
  },
  {
    id: 'lego_space_station',
    studioMode: 'lego_3d',
    labelAr: 'ليغو · محطة الفضاء والمكعبات',
    labelEn: 'LEGO · Orbit Brick Station',
    isDark: true,
    swatch: '#0F172A',
    defaultStroke: '#F8FAFC',
    defaultAccent: '#FACC15',
  },
  {
    id: 'lego_pirate_cove',
    studioMode: 'lego_3d',
    labelAr: 'ليغو · جزيرة القراصنة والكنز',
    labelEn: 'LEGO · Brick Pirate Cove',
    isDark: false,
    swatch: '#2DD4BF',
    defaultStroke: '#1E293B',
    defaultAccent: '#F97316',
  },
  {
    id: 'lego_workshop_table',
    studioMode: 'lego_3d',
    labelAr: 'ليغو · طاولة البناء والأدوات',
    labelEn: 'LEGO · Builder Workshop Table',
    isDark: false,
    swatch: '#FEF3C7',
    defaultStroke: '#1C1917',
    defaultAccent: '#2563EB',
  },
  {
    id: 'lego_night_neon_bricks',
    studioMode: 'lego_3d',
    labelAr: 'ليغو · مدينة الليل النيونية',
    labelEn: 'LEGO · Neon Night Bricks',
    isDark: true,
    swatch: '#1E1B4B',
    defaultStroke: '#F8FAFC',
    defaultAccent: '#F43F5E',
  },
];

export const JOURNALIST_BACKGROUNDS: ExtraBackgroundMeta[] = [
  {
    id: 'news_anchor_desk',
    studioMode: 'journalist',
    labelAr: 'أخبار · استوديو نشرة الأخبار الرئيسي',
    labelEn: 'News · Main Anchor Desk Studio',
    isDark: true,
    swatch: '#0F2557',
    defaultStroke: '#F8FAFC',
    defaultAccent: '#DC2626',
  },
  {
    id: 'news_field_outdoor',
    studioMode: 'journalist',
    labelAr: 'أخبار · نقل ميداني مباشر من الخارج',
    labelEn: 'News · Outdoor Live Field Report',
    isDark: false,
    swatch: '#60A5FA',
    defaultStroke: '#0F172A',
    defaultAccent: '#DC2626',
  },
  {
    id: 'news_interview_set',
    studioMode: 'journalist',
    labelAr: 'أخبار · استوديو الحوار والمقابلة الصحفية',
    labelEn: 'News · Talk Show Interview Set',
    isDark: true,
    swatch: '#1E293B',
    defaultStroke: '#F8FAFC',
    defaultAccent: '#F59E0B',
  },
  {
    id: 'news_press_podium',
    studioMode: 'journalist',
    labelAr: 'أخبار · قاعة المؤتمر الصحفي ومنصة التصريح',
    labelEn: 'News · VIP Press Conference Hall',
    isDark: true,
    swatch: '#172554',
    defaultStroke: '#F8FAFC',
    defaultAccent: '#EAB308',
  },
  {
    id: 'news_breaking_room',
    studioMode: 'journalist',
    labelAr: 'أخبار · غرفة الأخبار العاجلة (Breaking News)',
    labelEn: 'News · Breaking Urgent Newsroom',
    isDark: true,
    swatch: '#450A0A',
    defaultStroke: '#FFFFFF',
    defaultAccent: '#EF4444',
  },
];

export const SONNET_STYLE_BACKGROUNDS: ExtraBackgroundMeta[] = [
  // ---- MOTION COLLAGE (6) ----
  {
    id: 'yt_collage_cork',
    studioMode: 'sonnet_styles',
    labelAr: 'كولاج · لوح وثائقي وقصاصات ورقية',
    labelEn: 'Collage · Archival Paper & News Cutouts',
    isDark: false,
    swatch: '#E7DEC8',
    defaultStroke: '#1C1917',
    defaultAccent: '#DC2626',
  },
  {
    id: 'yt_collage_dark_news',
    studioMode: 'sonnet_styles',
    labelAr: 'كولاج · لوح تحقيقات ليلي وخيوط حمراء',
    labelEn: 'Collage · Dark Investigation Board',
    isDark: true,
    swatch: '#1F2937',
    defaultStroke: '#F8FAFC',
    defaultAccent: '#EF4444',
  },
  {
    id: 'yt_collage_map_atlas',
    studioMode: 'sonnet_styles',
    labelAr: 'كولاج · أطلس وخرائط جغرافية تاريخية',
    labelEn: 'Collage · Vintage Atlas & Routes',
    isDark: false,
    swatch: '#D8CCB0',
    defaultStroke: '#292524',
    defaultAccent: '#B91C1C',
  },
  {
    id: 'yt_collage_blueprint_paper',
    studioMode: 'sonnet_styles',
    labelAr: 'كولاج · مخطط معماري وأوراق مقصوصة',
    labelEn: 'Collage · Cyan Blueprint & Cutouts',
    isDark: true,
    swatch: '#0C4A6E',
    defaultStroke: '#F0F9FF',
    defaultAccent: '#FACC15',
  },
  {
    id: 'yt_collage_magazine_pop',
    studioMode: 'sonnet_styles',
    labelAr: 'كولاج · مجلة تحريرية جريئة (فوكس)',
    labelEn: 'Collage · Bold Editorial Magazine',
    isDark: false,
    swatch: '#FDE68A',
    defaultStroke: '#111827',
    defaultAccent: '#E11D48',
  },
  {
    id: 'yt_collage_polaroid_wall',
    studioMode: 'sonnet_styles',
    labelAr: 'كولاج · جدار صور بولارويد وأشرطة لاصقة',
    labelEn: 'Collage · Polaroid Memory Wall',
    isDark: false,
    swatch: '#D6B894',
    defaultStroke: '#1C1917',
    defaultAccent: '#2563EB',
  },
  // ---- DOODLE ANIMATION (6) ----
  {
    id: 'yt_doodle_board',
    studioMode: 'sonnet_styles',
    labelAr: 'دودل · دفتر التخطيط والرسم اليدوي',
    labelEn: 'Doodle · Notebook Sketch & Whiteboard',
    isDark: false,
    swatch: '#FCFBF7',
    defaultStroke: '#0F172A',
    defaultAccent: '#2563EB',
  },
  {
    id: 'yt_doodle_chalkboard',
    studioMode: 'sonnet_styles',
    labelAr: 'دودل · سبورة خضراء وطباشير تعليمية',
    labelEn: 'Doodle · Classic Green Chalkboard',
    isDark: true,
    swatch: '#14532D',
    defaultStroke: '#F8FAFC',
    defaultAccent: '#FDE047',
  },
  {
    id: 'yt_doodle_kraft_sketch',
    studioMode: 'sonnet_styles',
    labelAr: 'دودل · ورق كرافت دافئ وأقلام حبر',
    labelEn: 'Doodle · Warm Kraft Paper Sketch',
    isDark: false,
    swatch: '#C8A981',
    defaultStroke: '#292524',
    defaultAccent: '#FFFFFF',
  },
  {
    id: 'yt_doodle_dot_journal',
    studioMode: 'sonnet_styles',
    labelAr: 'دودل · دفتر نقاط bullet وألوان باستيل',
    labelEn: 'Doodle · Pastel Dot-Grid Journal',
    isDark: false,
    swatch: '#F8FAFC',
    defaultStroke: '#1E293B',
    defaultAccent: '#7C3AED',
  },
  {
    id: 'yt_doodle_blueprint_ink',
    studioMode: 'sonnet_styles',
    labelAr: 'دودل · لوح هندسي كحلي وخطوط بيضاء',
    labelEn: 'Doodle · Navy Blueprint Ink',
    isDark: true,
    swatch: '#172554',
    defaultStroke: '#E0F2FE',
    defaultAccent: '#38BDF8',
  },
  {
    id: 'yt_doodle_sticky_wall',
    studioMode: 'sonnet_styles',
    labelAr: 'دودل · حائط ملاحظات لاصقة وأفكار',
    labelEn: 'Doodle · Sticky-Note Brainstorm Wall',
    isDark: false,
    swatch: '#F1F5F9',
    defaultStroke: '#0F172A',
    defaultAccent: '#EA580C',
  },
  // ---- MOTION COMICS (6) ----
  {
    id: 'yt_comic_halftone',
    studioMode: 'sonnet_styles',
    labelAr: 'كوميكس · صفحة هالفتون وإطارات الحبر',
    labelEn: 'Comic · Ben-Day Halftone & Ink Panels',
    isDark: true,
    swatch: '#1E1B4B',
    defaultStroke: '#F8FAFC',
    defaultAccent: '#FACC15',
  },
  {
    id: 'yt_comic_noir_rain',
    studioMode: 'sonnet_styles',
    labelAr: 'كوميكس · نوار تحقيقي ومطر ليلي',
    labelEn: 'Comic · Noir Rain Alley',
    isDark: true,
    swatch: '#111827',
    defaultStroke: '#F3F4F6',
    defaultAccent: '#DC2626',
  },
  {
    id: 'yt_comic_cyber_neon',
    studioMode: 'sonnet_styles',
    labelAr: 'كوميكس · سايبر بانك نيون وخطوط سرعة',
    labelEn: 'Comic · Cyber Neon Speed Grid',
    isDark: true,
    swatch: '#2E1065',
    defaultStroke: '#FFFFFF',
    defaultAccent: '#22D3EE',
  },
  {
    id: 'yt_comic_action_gold',
    studioMode: 'sonnet_styles',
    labelAr: 'كوميكس · انفجار ذهبي وأشعة أكشن',
    labelEn: 'Comic · Golden Action Burst',
    isDark: false,
    swatch: '#FBBF24',
    defaultStroke: '#18181B',
    defaultAccent: '#DC2626',
  },
  {
    id: 'yt_comic_desert_dusk',
    studioMode: 'sonnet_styles',
    labelAr: 'كوميكس · غروب صحراوي ومغامرات جريئة',
    labelEn: 'Comic · Desert Dusk Adventure',
    isDark: true,
    swatch: '#9A3412',
    defaultStroke: '#FEF3C7',
    defaultAccent: '#FACC15',
  },
  {
    id: 'yt_comic_retro_pop',
    studioMode: 'sonnet_styles',
    labelAr: 'كوميكس · بوب آرت كلاسيكي بستينيات ملوّنة',
    labelEn: 'Comic · Retro 60s Pop-Art Panels',
    isDark: false,
    swatch: '#38BDF8',
    defaultStroke: '#09090B',
    defaultAccent: '#EF4444',
  },
  // ---- KINETIC & 3D ACTION (2) ----
  {
    id: 'yt_kinetic_stage',
    studioMode: 'sonnet_styles',
    labelAr: 'تايبوجرافي · مسرح النصوص الإيقاعية',
    labelEn: 'Kinetic · Editorial Typography Stage',
    isDark: true,
    swatch: '#09090B',
    defaultStroke: '#FAFAFA',
    defaultAccent: '#0EA5E9',
  },
  {
    id: 'yt_action_3d_grid',
    studioMode: 'sonnet_styles',
    labelAr: 'أكشن 3D · ساحة روبلوكس الحركية',
    labelEn: '3D Action · Blocky Voxel Hook Arena',
    isDark: true,
    swatch: '#0284C7',
    defaultStroke: '#FFFFFF',
    defaultAccent: '#F97316',
  },
];

export const EXTRA_STUDIO_BACKGROUNDS: ExtraBackgroundMeta[] = [
  ...PIXAR_2D_BACKGROUNDS,
  ...GHIBLI_2D_BACKGROUNDS,
  ...OPUS_BACKGROUNDS,
  ...STICKMAN_3D_BACKGROUNDS,
  ...LEGO_BACKGROUNDS,
  ...JOURNALIST_BACKGROUNDS,
  ...SONNET_STYLE_BACKGROUNDS,
];

export const PIXAR_2D_BG_IDS = new Set<string>(PIXAR_2D_BACKGROUNDS.map((b) => b.id));
export const GHIBLI_2D_BG_IDS = new Set<string>(GHIBLI_2D_BACKGROUNDS.map((b) => b.id));
export const OPUS_BG_IDS = new Set<string>(OPUS_BACKGROUNDS.map((b) => b.id));
export const STICKMAN_3D_BG_IDS = new Set<string>(STICKMAN_3D_BACKGROUNDS.map((b) => b.id));
export const LEGO_BG_IDS = new Set<string>(LEGO_BACKGROUNDS.map((b) => b.id));
export const JOURNALIST_BG_IDS = new Set<string>(JOURNALIST_BACKGROUNDS.map((b) => b.id));
export const SONNET_STYLE_BG_IDS = new Set<string>(SONNET_STYLE_BACKGROUNDS.map((b) => b.id));
export const EXTRA_STUDIO_BG_IDS = new Set<string>(EXTRA_STUDIO_BACKGROUNDS.map((b) => b.id));

export function isPixar2DBackground(id?: string): id is Pixar2DBackgroundId {
  return Boolean(id && PIXAR_2D_BG_IDS.has(id));
}

export function isGhibliBackground(id?: string): id is GhibliBackgroundId {
  return Boolean(id && GHIBLI_2D_BG_IDS.has(id));
}

export function isOpusBackground(id?: string): id is OpusBackgroundId {
  return Boolean(id && OPUS_BG_IDS.has(id));
}

export function isStickman3DBackground(id?: string): id is Stickman3DBackgroundId {
  return Boolean(id && STICKMAN_3D_BG_IDS.has(id));
}

export function isLegoBackground(id?: string): id is LegoBackgroundId {
  return Boolean(id && LEGO_BG_IDS.has(id));
}

export function isJournalistBackground(id?: string): id is JournalistBackgroundId {
  return Boolean(id && JOURNALIST_BG_IDS.has(id));
}

export function isSonnetStyleBackground(id?: string): id is SonnetStyleBackgroundId {
  return Boolean(id && SONNET_STYLE_BG_IDS.has(id));
}

export const HAIR_STYLE_OPTIONS: Array<{ id: CharacterHairStyle; labelAr: string; labelEn: string }> = [
  { id: 'short_neat', labelAr: 'شعر قصير أنيق', labelEn: 'Short Neat' },
  { id: 'curly_puff', labelAr: 'مجعد كثيف', labelEn: 'Curly Puff' },
  { id: 'bob_cut', labelAr: 'قصة بوب ناعمة', labelEn: 'Soft Bob' },
  { id: 'long_flowing', labelAr: 'طويل منسدل', labelEn: 'Long Flowing' },
  { id: 'twin_braids', labelAr: 'ضفيرتان', labelEn: 'Twin Braids' },
  { id: 'spiky_youth', labelAr: 'شبابي حيوي', labelEn: 'Tousled Spiky' },
  { id: 'ponytail', labelAr: 'ذيل حصان', labelEn: 'Ponytail' },
  { id: 'bald', labelAr: 'بدون شعر', labelEn: 'Bald' },
];

export const SKIN_TONE_SWATCHES = ['#FDE2C8', '#F4C59F', '#E2A679', '#B9784E', '#844D2B', '#5A321C'];
export const HAIR_COLOR_SWATCHES = ['#1E1B18', '#4A2C1D', '#854D27', '#D97706', '#EAB308', '#991B1B', '#334155', '#E2E8F0'];
export const EYE_COLOR_SWATCHES = ['#2B2118', '#1D4ED8', '#047857', '#B45309', '#6D28D9', '#334155'];

export interface CharacterLookSpec {
  hairStyle: CharacterHairStyle;
  hairColor: string;
  skinTone: string;
  eyeColor: string;
  topColor: string;
  bottomColor: string;
  shoeColor: string;
}

export interface StudioPoseLike {
  hip: { x: number; y: number };
  shoulder: { x: number; y: number };
  neck: { x: number; y: number };
  lShoulderPos: { x: number; y: number };
  rShoulderPos: { x: number; y: number };
  lElbow: { x: number; y: number };
  rElbow: { x: number; y: number };
  lHand: { x: number; y: number };
  rHand: { x: number; y: number };
  lKnee: { x: number; y: number };
  rKnee: { x: number; y: number };
  lFoot: { x: number; y: number };
  rFoot: { x: number; y: number };
  head: { x: number; y: number; r: number; tilt: number };
  dir: number;
}

export interface StyledActorRenderInput {
  id: string;
  name: string;
  accentColor: string;
  strokeColor: string;
  mood: StickmanMood;
  action: string;
  speaking: boolean;
  blinkEnabled: boolean;
  prop: StickmanProp;
  outfit?: StickmanOutfitId;
  hairStyle?: CharacterHairStyle;
  hairColor?: string;
  skinTone?: string;
  eyeColor?: string;
  topColor?: string;
  bottomColor?: string;
  shoeColor?: string;
  showShadow?: boolean;
  showLabel?: boolean;
}

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function resolveCharacterLook(actor: Partial<StyledActorRenderInput>, mode: StudioRenderMode): CharacterLookSpec {
  const seed = hashString(actor.name || actor.id || 'hero');
  const hairPool: CharacterHairStyle[] = ['short_neat', 'spiky_youth', 'bob_cut', 'curly_puff', 'long_flowing', 'ponytail'];
  const ghibliTops = ['#3B6E8C', '#D97757', '#5E8C61', '#C89B3C', '#7A5C8E', '#8B4A39'];
  const pixarTops = ['#FF6B57', '#2EC4B6', '#FF9F1C', '#3A86FF', '#8338EC', '#10B981'];
  const ghibliBottoms = ['#3B4252', '#4E3B31', '#2F4858', '#5C4D3C'];
  const pixarBottoms = ['#1E3A5F', '#334155', '#2B4C7E', '#475569'];
  const legoTops = ['#D92626', '#0055BF', '#00852B', '#FE8A18', '#9B51E0', '#E11D48'];
  const legoBottoms = ['#0055BF', '#1E293B', '#B91C1C', '#15803D', '#334155'];
  const stick3dTops = ['#38BDF8', '#A855F7', '#F43F5E', '#10B981', '#F59E0B', '#6366F1'];

  const isFemaleHint = /(سلمى|نورة|فاطمة|مريم|ليلى|عائشة|هند|أمينة|سارة|شيزوكو|صوفي|تشيهيرو|maya|salma|chihiro|sophie|satsuki|kiki|mei|girl|woman|أميرة)/i.test(
    actor.name || ''
  );

  const defaultHair: CharacterHairStyle = isFemaleHint
    ? (['bob_cut', 'long_flowing', 'twin_braids', 'ponytail'] as CharacterHairStyle[])[seed % 4]
    : hairPool[seed % 4];

  const defaultHairColors =
    mode === 'ghibli_2d'
      ? ['#241C18', '#4E3122', '#3B2820', '#734B30', '#1E242B']
      : mode === 'lego_3d'
        ? ['#231F20', '#7C3F1C', '#D97706', '#92400E', '#1E293B']
        : ['#2B1D14', '#6D3B1A', '#1E293B', '#D97706', '#881337'];

  const defaultSkins =
    mode === 'lego_3d'
      ? ['#FFD500', '#FFD11A', '#FACC15', '#FFE033']
      : ['#FDE2C8', '#F4C59F', '#E8B186', '#F8D4BA'];
  const defaultEyes =
    mode === 'ghibli_2d'
      ? ['#2D211B', '#3E2723', '#1F4E5F', '#4A3728']
      : mode === 'lego_3d'
        ? ['#111827', '#111827', '#1E293B']
        : ['#1E293B', '#1D4ED8', '#047857', '#78350F'];

  return {
    hairStyle: actor.hairStyle || defaultHair,
    hairColor: actor.hairColor || defaultHairColors[seed % defaultHairColors.length],
    skinTone: actor.skinTone || defaultSkins[seed % defaultSkins.length],
    eyeColor: actor.eyeColor || defaultEyes[seed % defaultEyes.length],
    topColor:
      actor.topColor ||
      actor.accentColor ||
      (mode === 'ghibli_2d'
        ? ghibliTops[seed % ghibliTops.length]
        : mode === 'lego_3d'
          ? legoTops[seed % legoTops.length]
          : mode === 'stickman_3d'
            ? stick3dTops[seed % stick3dTops.length]
            : pixarTops[seed % pixarTops.length]),
    bottomColor:
      actor.bottomColor ||
      (mode === 'ghibli_2d'
        ? ghibliBottoms[seed % ghibliBottoms.length]
        : mode === 'lego_3d'
          ? legoBottoms[seed % legoBottoms.length]
          : pixarBottoms[seed % pixarBottoms.length]),
    shoeColor:
      actor.shoeColor ||
      (mode === 'ghibli_2d' ? '#4A3224' : mode === 'lego_3d' ? '#1E293B' : '#DC2626'),
  };
}

function deg2rad(d: number): number {
  return (d * Math.PI) / 180;
}

function parseHexColor(hex: string): [number, number, number] | null {
  const clean = String(hex || '').trim().replace('#', '');
  if (/^[0-9a-f]{3}$/i.test(clean)) {
    return [
      parseInt(clean[0] + clean[0], 16),
      parseInt(clean[1] + clean[1], 16),
      parseInt(clean[2] + clean[2], 16),
    ];
  }
  if (/^[0-9a-f]{6}$/i.test(clean)) {
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16),
    ];
  }
  return null;
}

function shadeHex(hex: string, delta: number): string {
  const rgb = parseHexColor(hex);
  if (!rgb) return hex;
  const clampByte = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  const mix = (ch: number) =>
    delta >= 0 ? clampByte(ch + (255 - ch) * delta) : clampByte(ch * (1 + delta));
  return `rgb(${mix(rgb[0])}, ${mix(rgb[1])}, ${mix(rgb[2])})`;
}

function drawTaperedLimb(
  ctx: CanvasRenderingContext2D,
  a: { x: number; y: number },
  b: { x: number; y: number },
  wStart: number,
  wEnd: number,
  fill: string,
  outline?: string,
  outlineW = 1.4
) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  ctx.save();
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(a.x + nx * wStart * 0.5, a.y + ny * wStart * 0.5);
  ctx.lineTo(b.x + nx * wEnd * 0.5, b.y + ny * wEnd * 0.5);
  ctx.arc(b.x, b.y, wEnd * 0.5, Math.atan2(ny, nx), Math.atan2(-ny, -nx));
  ctx.lineTo(a.x - nx * wStart * 0.5, a.y - ny * wStart * 0.5);
  ctx.arc(a.x, a.y, wStart * 0.5, Math.atan2(-ny, -nx), Math.atan2(ny, nx));
  ctx.closePath();
  ctx.fill();
  if (outline) {
    ctx.strokeStyle = outline;
    ctx.lineWidth = outlineW;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Draws a continuous seamlessly-bent articulated limb (shoulder -> elbow -> hand OR hip -> knee -> foot)
 * with zero joint pinholes or geometric cutout notches, plus soft gouache shading & optional rim highlight.
 */
function drawContinuousBentLimb(
  ctx: CanvasRenderingContext2D,
  p0: { x: number; y: number },
  p1: { x: number; y: number },
  p2: { x: number; y: number },
  w0: number,
  w1: number,
  w2: number,
  fill: string,
  opts?: {
    outline?: string;
    outlineW?: number;
    rimColor?: string;
    flaredCuff?: boolean;
  }
) {
  const drawSeg = (a: { x: number; y: number }, b: { x: number; y: number }, wa: number, wb: number) => {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    ctx.beginPath();
    ctx.moveTo(a.x + nx * wa * 0.5, a.y + ny * wa * 0.5);
    ctx.lineTo(b.x + nx * wb * 0.5, b.y + ny * wb * 0.5);
    ctx.arc(b.x, b.y, wb * 0.5, Math.atan2(ny, nx), Math.atan2(-ny, -nx));
    ctx.lineTo(a.x - nx * wa * 0.5, a.y - ny * wa * 0.5);
    ctx.arc(a.x, a.y, wa * 0.5, Math.atan2(-ny, -nx), Math.atan2(ny, nx));
    ctx.closePath();
    ctx.fill();
  };

  ctx.save();
  if (opts?.outline) {
    // Draw outer silhouette first via thick stroke on centerline so elbow junction merges invisibly!
    ctx.strokeStyle = opts.outline;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = (w0 + w1) * 0.5 + (opts.outlineW || 1.2) * 2;
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.lineTo(p1.x, p1.y);
    ctx.stroke();

    ctx.lineWidth = (w1 + w2) * 0.5 + (opts.outlineW || 1.2) * 2;
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
  }

  // Cylindrical 3D shading when filling non-ghost limb (Pixar volumetric bounce vs crisp Ghibli cel)
  const midX = (p0.x + p2.x) * 0.5;
  const midY = (p0.y + p2.y) * 0.5;
  const limbGrad = ctx.createLinearGradient(
    midX - w0 * 0.65,
    midY - w0 * 0.5,
    midX + w0 * 0.75,
    midY + w0 * 0.65
  );
  limbGrad.addColorStop(0, shadeHex(fill, 0.22));
  limbGrad.addColorStop(0.45, fill);
  limbGrad.addColorStop(1, shadeHex(fill, -0.24));

  ctx.fillStyle = limbGrad;
  drawSeg(p0, p1, w0, w1);
  // Smooth filled joint cap at p1 eliminates elbow/knee gaps completely
  ctx.beginPath();
  ctx.arc(p1.x, p1.y, w1 * 0.52, 0, Math.PI * 2);
  ctx.fill();
  drawSeg(p1, p2, w1, opts?.flaredCuff ? w2 * 1.38 : w2);

  // Warm sunlit rim highlight along upper/outer arm edge
  if (opts?.rimColor) {
    ctx.strokeStyle = opts.rimColor;
    ctx.lineWidth = Math.max(1.2, w1 * 0.19);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y - w0 * 0.24);
    ctx.quadraticCurveTo(p1.x, p1.y - w1 * 0.24, p2.x, p2.y - w2 * 0.2);
    ctx.stroke();
  }
  ctx.restore();
}

function drawFootShoe(
  ctx: CanvasRenderingContext2D,
  foot: { x: number; y: number },
  dir: number,
  s: number,
  shoeColor: string,
  outlineColor: string,
  style: 'pixar_2d' | 'ghibli_2d'
) {
  ctx.save();
  ctx.translate(foot.x, foot.y);
  const soleY = 2.8 * s;
  const rx = (style === 'pixar_2d' ? 11.4 : 8.6) * s;
  const ry = (style === 'pixar_2d' ? 5.4 : 4.2) * s;
  const shoeGrad = ctx.createRadialGradient(
    dir * 2.5 * s,
    -2.2 * s,
    1.2 * s,
    dir * 4.5 * s,
    0.2 * s,
    rx * 1.15
  );
  shoeGrad.addColorStop(0, shadeHex(shoeColor, 0.3));
  shoeGrad.addColorStop(0.58, shoeColor);
  shoeGrad.addColorStop(1, shadeHex(shoeColor, -0.34));

  ctx.fillStyle = style === 'pixar_2d' ? shoeGrad : shoeColor;
  ctx.beginPath();
  ctx.ellipse(dir * 4.5 * s, 0.2 * s, rx, ry, 0, Math.PI, Math.PI * 2);
  ctx.quadraticCurveTo(dir * 4.5 * s + rx, soleY + 1.8 * s, dir * 4.5 * s, soleY + 1.4 * s);
  ctx.quadraticCurveTo(dir * 4.5 * s - rx, soleY + 1.8 * s, dir * 4.5 * s - rx, 0.2 * s);
  ctx.closePath();
  ctx.fill();
  if (style === 'ghibli_2d') {
    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = Math.max(1.1, 1.5 * s);
    ctx.stroke();
  } else {
    // Pixar chunky 3D sneaker specular + toe cap + clean cushioned rubber sole
    ctx.fillStyle = 'rgba(255, 255, 255, 0.36)';
    ctx.beginPath();
    ctx.ellipse(dir * 4.8 * s, -2.1 * s, rx * 0.48, ry * 0.32, 0, 0, Math.PI * 2);
    ctx.fill();
    // Laces accents
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = Math.max(1.0, 1.2 * s);
    for (let i = 0; i < 2; i++) {
      const lx = dir * (1.5 + i * 3.0) * s;
      ctx.beginPath();
      ctx.moveTo(lx, -3.2 * s + i * 0.8 * s);
      ctx.lineTo(lx + dir * 2.1 * s, -1.6 * s + i * 0.8 * s);
      ctx.stroke();
    }
    const soleGrad = ctx.createLinearGradient(0, soleY - 1 * s, 0, soleY + 2.4 * s);
    soleGrad.addColorStop(0, '#FFFFFF');
    soleGrad.addColorStop(1, '#CBD5E1');
    ctx.fillStyle = soleGrad;
    ctx.beginPath();
    ctx.roundRect(dir * 4.5 * s - rx * 0.96, soleY - 0.7 * s, rx * 1.92, 2.7 * s, 1.3 * s);
    ctx.fill();
  }
  ctx.restore();
}

// ============================================================================
// VOLUMETRIC PIXAR ANIMATED CINEMA BACKDROPS (MATCHING REFERENCE COLLAGES)
// ============================================================================
export function drawPixar2DBackdrop(
  ctx: CanvasRenderingContext2D,
  bgId: Pixar2DBackgroundId,
  W: number,
  H: number,
  elapsedSec: number
) {
  ctx.save();

  const drawPixar3DCloud = (cx: number, cy: number, sc: number, tintTop = '#FFFFFF', tintBot = '#CBD5E1') => {
    ctx.save();
    const lobes = [
      [-46, 6, 26],
      [-16, -12, 34],
      [20, -18, 38],
      [54, -2, 28],
      [78, 10, 20],
    ];
    for (const [ox, oy, rad] of lobes) {
      const gx = cx + ox * sc;
      const gy = cy + oy * sc;
      const r = rad * sc;
      const cg = ctx.createRadialGradient(gx - r * 0.25, gy - r * 0.35, r * 0.1, gx, gy, r);
      cg.addColorStop(0, tintTop);
      cg.addColorStop(0.7, tintTop);
      cg.addColorStop(1, tintBot);
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(gx, gy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  const drawBokehLights = (count: number, hueRgba: string, baseOpacity = 0.22) => {
    ctx.save();
    for (let i = 0; i < count; i++) {
      const bx = (((i * 193 + elapsedSec * (6 + (i % 3) * 3)) % (W + 120)) - 60);
      const by = H * (0.14 + ((i * 37) % 62) / 100) + Math.sin(elapsedSec * 0.8 + i) * 8;
      const br = (12 + (i % 4) * 10) * (W / 1280);
      const bg = ctx.createRadialGradient(bx, by, 1, bx, by, br);
      bg.addColorStop(0, `rgba(${hueRgba}, ${baseOpacity})`);
      bg.addColorStop(0.7, `rgba(${hueRgba}, ${baseOpacity * 0.35})`);
      bg.addColorStop(1, `rgba(${hueRgba}, 0)`);
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  switch (bgId) {
    case 'pixar_piazza_2d': {
      // Sunlit vibrant Pixar sky + warm cottage houses + picket fence + sunlit cobblestone/meadow (Collage 1 & 2)
      const sky = ctx.createLinearGradient(0, 0, 0, H * 0.76);
      sky.addColorStop(0, '#2589E6');
      sky.addColorStop(0.55, '#6CC4F8');
      sky.addColorStop(1, '#FCE7B2');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Warm golden sun flare glow
      const sunGlow = ctx.createRadialGradient(W * 0.78, H * 0.2, 8, W * 0.78, H * 0.2, W * 0.35);
      sunGlow.addColorStop(0, 'rgba(255, 250, 220, 0.85)');
      sunGlow.addColorStop(0.3, 'rgba(253, 224, 71, 0.35)');
      sunGlow.addColorStop(1, 'rgba(253, 224, 71, 0)');
      ctx.fillStyle = sunGlow;
      ctx.fillRect(0, 0, W, H);

      for (let i = 0; i < 3; i++) {
        const cx = ((i * W * 0.4 + elapsedSec * 11) % (W + 280)) - 140;
        drawPixar3DCloud(cx, H * (0.14 + (i % 2) * 0.08), (W / 1280) * (1.0 - i * 0.1), '#FFFFFF', '#D9ECFF');
      }

      // Soft sunlit hills
      const hill1 = ctx.createLinearGradient(0, H * 0.5, 0, H * 0.78);
      hill1.addColorStop(0, '#5EC271');
      hill1.addColorStop(1, '#2D8A4E');
      ctx.fillStyle = hill1;
      ctx.beginPath();
      ctx.moveTo(0, H * 0.68);
      ctx.quadraticCurveTo(W * 0.28, H * 0.52, W * 0.62, H * 0.65);
      ctx.quadraticCurveTo(W * 0.86, H * 0.54, W, H * 0.63);
      ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
      ctx.fill();

      // Side Pixar Houses with pitched red/terracotta roofs & shaded eaves (Bokeh distance feel)
      const houses = [
        { x: 0.015, w: 0.15, h: 0.31, wall: '#FFF7ED', roof: '#EA4335' },
        { x: 0.835, w: 0.15, h: 0.34, wall: '#FEF3C7', roof: '#D97706' },
      ];
      for (const hb of houses) {
        const hx = hb.x * W;
        const hw = hb.w * W;
        const hh = hb.h * H;
        const hy = H * 0.78 - hh;
        const wg = ctx.createLinearGradient(hx, hy, hx + hw, hy);
        wg.addColorStop(0, hb.wall);
        wg.addColorStop(0.7, hb.wall);
        wg.addColorStop(1, '#CBD5E1');
        ctx.fillStyle = wg;
        ctx.beginPath();
        ctx.roundRect(hx, hy, hw, hh, 6);
        ctx.fill();

        const rg = ctx.createLinearGradient(hx, hy - hh * 0.3, hx + hw, hy);
        rg.addColorStop(0, shadeHex(hb.roof, 0.18));
        rg.addColorStop(1, shadeHex(hb.roof, -0.22));
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.moveTo(hx - hw * 0.08, hy + 4);
        ctx.lineTo(hx + hw * 0.5, hy - hh * 0.28);
        ctx.lineTo(hx + hw * 1.08, hy + 4);
        ctx.closePath();
        ctx.fill();

        // Warm lit Pixar windows with inner golden glow
        const winG = ctx.createRadialGradient(hx + hw * 0.5, hy + hh * 0.34, 2, hx + hw * 0.5, hy + hh * 0.34, hw * 0.3);
        winG.addColorStop(0, '#FEF08A');
        winG.addColorStop(1, '#F59E0B');
        ctx.fillStyle = winG;
        ctx.beginPath();
        ctx.roundRect(hx + hw * 0.28, hy + hh * 0.22, hw * 0.44, hh * 0.24, 8);
        ctx.fill();
        ctx.fillStyle = '#78350F';
        ctx.beginPath();
        ctx.roundRect(hx + hw * 0.33, hy + hh * 0.62, hw * 0.34, hh * 0.38, [12, 12, 0, 0]);
        ctx.fill();
      }

      // Sunny Pixar walkway & lush flower border
      const floorGrad = ctx.createLinearGradient(0, H * 0.78, 0, H);
      floorGrad.addColorStop(0, '#F5D6AA');
      floorGrad.addColorStop(0.45, '#E4B782');
      floorGrad.addColorStop(1, '#C99660');
      ctx.fillStyle = floorGrad;
      ctx.fillRect(0, H * 0.78, W, H * 0.22);

      // Sunlit dappled bounce glow on floor
      const floorSpot = ctx.createRadialGradient(W * 0.5, H * 0.85, 10, W * 0.5, H * 0.85, W * 0.38);
      floorSpot.addColorStop(0, 'rgba(255, 251, 235, 0.45)');
      floorSpot.addColorStop(1, 'rgba(255, 251, 235, 0)');
      ctx.fillStyle = floorSpot;
      ctx.fillRect(0, H * 0.76, W, H * 0.24);

      drawBokehLights(10, '255, 245, 200', 0.25);
      break;
    }

    case 'pixar_meadow_2d': {
      // Alpine lake + lush emerald forest grass + bright cerulean Pixar sky (Collage 1 middle-left)
      const sky = ctx.createLinearGradient(0, 0, 0, H * 0.72);
      sky.addColorStop(0, '#1D7ED6');
      sky.addColorStop(0.6, '#6AC6F8');
      sky.addColorStop(1, '#DFF6FF');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      for (let i = 0; i < 4; i++) {
        const cx = ((i * W * 0.34 + elapsedSec * 10) % (W + 260)) - 130;
        drawPixar3DCloud(cx, H * (0.14 + (i % 2) * 0.08), (W / 1280) * 0.95, '#FFFFFF', '#DCEEFF');
      }

      // Snow-capped Pixar mountain peaks
      const peaks = [
        [0.02, 0.44, 0.24],
        [0.24, 0.38, 0.52],
        [0.48, 0.46, 0.78],
        [0.72, 0.36, 1.02],
      ];
      for (const [x1, topY, x2] of peaks) {
        const mid = (x1 + x2) * 0.5;
        const mg = ctx.createLinearGradient(mid * W, topY * H, x2 * W, H * 0.68);
        mg.addColorStop(0, '#6488B8');
        mg.addColorStop(1, '#3B5C87');
        ctx.fillStyle = mg;
        ctx.beginPath();
        ctx.moveTo(x1 * W, H * 0.68);
        ctx.lineTo(mid * W, topY * H);
        ctx.lineTo(x2 * W, H * 0.68);
        ctx.closePath();
        ctx.fill();
        // Snow cap highlight
        ctx.fillStyle = '#F8FAFC';
        ctx.beginPath();
        ctx.moveTo(mid * W, topY * H);
        ctx.lineTo((mid - (mid - x1) * 0.36) * W, (topY + (0.68 - topY) * 0.35) * H);
        ctx.lineTo(mid * W, (topY + (0.68 - topY) * 0.28) * H);
        ctx.lineTo((mid + (x2 - mid) * 0.32) * W, (topY + (0.68 - topY) * 0.35) * H);
        ctx.closePath();
        ctx.fill();
      }

      // Vibrant sunlit Pixar rolling green lawns
      const meadowG = ctx.createLinearGradient(0, H * 0.62, 0, H);
      meadowG.addColorStop(0, '#84E157');
      meadowG.addColorStop(0.5, '#3BB84C');
      meadowG.addColorStop(1, '#1E7E34');
      ctx.fillStyle = meadowG;
      ctx.beginPath();
      ctx.moveTo(0, H * 0.68);
      ctx.quadraticCurveTo(W * 0.32, H * 0.59, W * 0.68, H * 0.67);
      ctx.quadraticCurveTo(W * 0.88, H * 0.61, W, H * 0.66);
      ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
      ctx.fill();

      // Volumetric 3D Pixar rounded trees on flanks
      for (const txNorm of [0.08, 0.92]) {
        const tx = txNorm * W;
        const gy = H * 0.76;
        ctx.fillStyle = '#78350F';
        ctx.beginPath();
        ctx.roundRect(tx - W * 0.011, gy - H * 0.16, W * 0.022, H * 0.16, 4);
        ctx.fill();
        const crowns = [
          [0, -0.22, 0.052, '#22C55E', '#15803D'],
          [-0.024, -0.19, 0.036, '#4ADE80', '#16A34A'],
          [0.024, -0.19, 0.034, '#86EFAC', '#16A34A'],
        ] as const;
        for (const [ox, oy, rad, c1, c2] of crowns) {
          const rPx = rad * W;
          const tg = ctx.createRadialGradient(tx + ox * W - rPx * 0.3, gy + oy * H - rPx * 0.3, rPx * 0.1, tx + ox * W, gy + oy * H, rPx);
          tg.addColorStop(0, c1);
          tg.addColorStop(1, c2);
          ctx.fillStyle = tg;
          ctx.beginPath();
          ctx.arc(tx + ox * W, gy + oy * H, rPx, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      drawBokehLights(12, '255, 255, 220', 0.22);
      break;
    }

    case 'pixar_atelier_2d': {
      // Cozy golden-hour Pixar bedroom / study (Collage 3: warm lamp glow, blurred bookshelf, golden daylight window)
      const wallGrad = ctx.createLinearGradient(0, 0, W, H * 0.78);
      wallGrad.addColorStop(0, '#E8CEB0');
      wallGrad.addColorStop(0.5, '#F5E4CE');
      wallGrad.addColorStop(1, '#D8B692');
      ctx.fillStyle = wallGrad;
      ctx.fillRect(0, 0, W, H);

      // Cozy wooden floor with warm lamp reflection
      const floorGrad = ctx.createLinearGradient(0, H * 0.78, 0, H);
      floorGrad.addColorStop(0, '#A97142');
      floorGrad.addColorStop(1, '#6D4322');
      ctx.fillStyle = floorGrad;
      ctx.fillRect(0, H * 0.78, W, H * 0.22);

      // Large sunlit arched window with soft golden sky & warm bokeh sunbeam
      const wx = W * 0.72;
      const wy = H * 0.14;
      const ww = W * 0.2;
      const wh = H * 0.4;
      const winSky = ctx.createLinearGradient(wx, wy, wx, wy + wh);
      winSky.addColorStop(0, '#60A5FA');
      winSky.addColorStop(0.7, '#BAE6FD');
      winSky.addColorStop(1, '#FEF08A');
      ctx.fillStyle = winSky;
      ctx.beginPath();
      ctx.roundRect(wx, wy, ww, wh, [ww * 0.48, ww * 0.48, 8, 8]);
      ctx.fill();

      // Volumetric golden sunbeam into room
      const beam = ctx.createLinearGradient(wx, wy + wh, wx - W * 0.35, H * 0.94);
      beam.addColorStop(0, 'rgba(253, 224, 71, 0.34)');
      beam.addColorStop(1, 'rgba(253, 224, 71, 0)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(wx, wy + wh);
      ctx.lineTo(wx + ww, wy + wh);
      ctx.lineTo(wx - W * 0.24, H * 0.95);
      ctx.lineTo(wx - W * 0.48, H * 0.95);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#784E2C';
      ctx.lineWidth = Math.max(4, W * 0.006);
      ctx.strokeRect(wx, wy + wh * 0.35, ww, wh * 0.65);

      // Warm glowing desk lamp accent on right/left
      const lampG = ctx.createRadialGradient(W * 0.16, H * 0.48, 8, W * 0.16, H * 0.48, W * 0.22);
      lampG.addColorStop(0, 'rgba(251, 191, 36, 0.48)');
      lampG.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = lampG;
      ctx.fillRect(0, 0, W, H);

      drawBokehLights(10, '253, 230, 138', 0.24);
      break;
    }

    case 'pixar_harbor_2d': {
      // Tropical sunset ocean beach & golden horizon (Collage 1 sailboat / tropical beach)
      const sky = ctx.createLinearGradient(0, 0, 0, H * 0.7);
      sky.addColorStop(0, '#1E3A8A');
      sky.addColorStop(0.5, '#7C3AED');
      sky.addColorStop(0.8, '#F97316');
      sky.addColorStop(1, '#FDE047');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      const sunG = ctx.createRadialGradient(W * 0.5, H * 0.58, 6, W * 0.5, H * 0.58, Math.min(W, H) * 0.24);
      sunG.addColorStop(0, '#FFFBEB');
      sunG.addColorStop(0.4, '#FACC15');
      sunG.addColorStop(1, 'rgba(249, 115, 22, 0)');
      ctx.fillStyle = sunG;
      ctx.beginPath();
      ctx.arc(W * 0.5, H * 0.58, Math.min(W, H) * 0.24, 0, Math.PI * 2);
      ctx.fill();

      const seaG = ctx.createLinearGradient(0, H * 0.64, 0, H * 0.8);
      seaG.addColorStop(0, '#0E7490');
      seaG.addColorStop(1, '#164E63');
      ctx.fillStyle = seaG;
      ctx.fillRect(0, H * 0.64, W, H * 0.16);

      // Shimmering water highlights
      ctx.fillStyle = 'rgba(253, 224, 71, 0.56)';
      for (let i = 0; i < 6; i++) {
        const wStrip = (0.15 - i * 0.017) * W;
        const drift = Math.sin(elapsedSec * 2 + i) * 7;
        ctx.beginPath();
        ctx.roundRect(W * 0.5 - wStrip * 0.5 + drift, H * (0.66 + i * 0.022), wStrip, H * 0.011, 5);
        ctx.fill();
      }

      const quayG = ctx.createLinearGradient(0, H * 0.78, 0, H);
      quayG.addColorStop(0, '#334155');
      quayG.addColorStop(1, '#0F172A');
      ctx.fillStyle = quayG;
      ctx.fillRect(0, H * 0.78, W, H * 0.22);
      drawBokehLights(10, '253, 186, 116', 0.22);
      break;
    }

    case 'pixar_city_2d': {
      // Vibrant sunlit Pixar modern city skyline (Collage 1 top second card)
      const sky = ctx.createLinearGradient(0, 0, 0, H * 0.78);
      sky.addColorStop(0, '#2563EB');
      sky.addColorStop(0.55, '#60A5FA');
      sky.addColorStop(1, '#E0F2FE');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      for (let i = 0; i < 3; i++) {
        const cx = ((i * W * 0.36 + elapsedSec * 12) % (W + 260)) - 130;
        drawPixar3DCloud(cx, H * (0.14 + (i % 2) * 0.08), (W / 1280) * 0.9, '#FFFFFF', '#DCEEFF');
      }

      const blocks = [
        [0.01, 0.12, 0.44, '#3B82F6'],
        [0.12, 0.11, 0.56, '#0EA5E9'],
        [0.22, 0.13, 0.38, '#6366F1'],
        [0.64, 0.11, 0.48, '#0284C7'],
        [0.74, 0.14, 0.6, '#2563EB'],
        [0.87, 0.13, 0.41, '#38BDF8'],
      ] as const;
      for (const [bx, bw, bh, col] of blocks) {
        const x = bx * W;
        const w = bw * W;
        const h = bh * H;
        const y = H * 0.78 - h;
        const bg = ctx.createLinearGradient(x, y, x + w, y);
        bg.addColorStop(0, shadeHex(col, 0.2));
        bg.addColorStop(0.7, col);
        bg.addColorStop(1, shadeHex(col, -0.3));
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, [6, 6, 0, 0]);
        ctx.fill();

        // Glass window specular bars
        ctx.fillStyle = 'rgba(224, 242, 254, 0.55)';
        for (let r = 0; r < 5; r++) {
          ctx.fillRect(x + w * 0.18, y + H * (0.04 + r * 0.065), w * 0.24, H * 0.028);
          ctx.fillRect(x + w * 0.56, y + H * (0.04 + r * 0.065), w * 0.24, H * 0.028);
        }
      }
      const streetG = ctx.createLinearGradient(0, H * 0.78, 0, H);
      streetG.addColorStop(0, '#94A3B8');
      streetG.addColorStop(1, '#475569');
      ctx.fillStyle = streetG;
      ctx.fillRect(0, H * 0.78, W, H * 0.22);
      drawBokehLights(8, '255, 255, 255', 0.2);
      break;
    }

    case 'pixar_midnight_2d': {
      // Magical Pixar cosmic / starlight indigo night (Collage 2 astronaut & sleeping boy)
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#0F172A');
      sky.addColorStop(0.6, '#1E1B4B');
      sky.addColorStop(1, '#312E81');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      const moonHalo = ctx.createRadialGradient(W * 0.18, H * 0.2, 10, W * 0.18, H * 0.2, Math.min(W, H) * 0.22);
      moonHalo.addColorStop(0, 'rgba(254, 240, 138, 0.95)');
      moonHalo.addColorStop(0.35, 'rgba(253, 224, 71, 0.3)');
      moonHalo.addColorStop(1, 'rgba(253, 224, 71, 0)');
      ctx.fillStyle = moonHalo;
      ctx.beginPath();
      ctx.arc(W * 0.18, H * 0.2, Math.min(W, H) * 0.22, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FEF9C3';
      ctx.beginPath();
      ctx.arc(W * 0.18, H * 0.2, Math.min(W, H) * 0.068, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FEF08A';
      for (let i = 0; i < 20; i++) {
        const sx = ((i * 197) % 100) / 100 * W;
        const sy = ((i * 113) % 58) / 100 * H;
        const sr = (2 + (i % 3) * 1.4) * (0.65 + 0.35 * Math.sin(elapsedSec * 3 + i));
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }
      const nightFloor = ctx.createLinearGradient(0, H * 0.78, 0, H);
      nightFloor.addColorStop(0, '#1E293B');
      nightFloor.addColorStop(1, '#0F172A');
      ctx.fillStyle = nightFloor;
      ctx.fillRect(0, H * 0.78, W, H * 0.22);
      drawBokehLights(10, '165, 180, 252', 0.22);
      break;
    }
  }
  ctx.restore();
}

// ============================================================================
// GHIBLI HAND-PAINTED 2D ANIME BACKDROPS
// ============================================================================
export function drawGhibli2DBackdrop(
  ctx: CanvasRenderingContext2D,
  bgId: GhibliBackgroundId,
  W: number,
  H: number,
  elapsedSec: number
) {
  ctx.save();

  const drawMiyazakiClouds = (baseY: number, mainCol: string, shadeCol: string, count = 4) => {
    for (let i = 0; i < count; i++) {
      const cx = ((i * W * 0.32 + elapsedSec * 9) % (W + 320)) - 160;
      const cy = baseY + (i % 2) * H * 0.05;
      // Soft cloud underside shadow
      ctx.fillStyle = shadeCol;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 16, 95, 36, 0, 0, Math.PI * 2);
      ctx.ellipse(cx + 58, cy + 14, 72, 28, 0, 0, Math.PI * 2);
      ctx.ellipse(cx - 56, cy + 18, 66, 26, 0, 0, Math.PI * 2);
      ctx.fill();
      // Cream billowing cumulus tops
      ctx.fillStyle = mainCol;
      ctx.beginPath();
      ctx.arc(cx - 50, cy, 42, 0, Math.PI * 2);
      ctx.arc(cx - 8, cy - 26, 56, 0, Math.PI * 2);
      ctx.arc(cx + 46, cy - 10, 48, 0, Math.PI * 2);
      ctx.arc(cx + 82, cy + 6, 34, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  switch (bgId) {
    case 'ghibli_summer_hill': {
      const sky = ctx.createLinearGradient(0, 0, 0, H * 0.72);
      sky.addColorStop(0, '#2F80ED');
      sky.addColorStop(0.55, '#6DD5FA');
      sky.addColorStop(1, '#D7F3FA');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      drawMiyazakiClouds(H * 0.25, '#FFFDF7', 'rgba(167, 199, 231, 0.85)', 4);

      // Aerial perspective distant hazy blue mountain range
      ctx.fillStyle = '#7FB3C8';
      ctx.beginPath();
      ctx.moveTo(0, H * 0.65);
      ctx.lineTo(W * 0.18, H * 0.52);
      ctx.lineTo(W * 0.42, H * 0.61);
      ctx.lineTo(W * 0.7, H * 0.49);
      ctx.lineTo(W, H * 0.6);
      ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
      ctx.fill();

      // Rich painterly emerald hillside + sunlit meadow
      const hill = ctx.createLinearGradient(0, H * 0.62, 0, H);
      hill.addColorStop(0, '#5FA85C');
      hill.addColorStop(0.45, '#3E8E41');
      hill.addColorStop(1, '#2B6B33');
      ctx.fillStyle = hill;
      ctx.beginPath();
      ctx.moveTo(0, H * 0.72);
      ctx.quadraticCurveTo(W * 0.28, H * 0.63, W * 0.62, H * 0.74);
      ctx.quadraticCurveTo(W * 0.85, H * 0.79, W, H * 0.7);
      ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
      ctx.fill();

      // Swaying Ghibli summer grass tufts along the wind
      ctx.strokeStyle = '#84CC6B';
      ctx.lineWidth = Math.max(1.6, W * 0.0022);
      for (let i = 0; i < 36; i++) {
        const gx = ((i + 0.5) / 36) * W;
        const gy = H * (0.78 + ((i * 37) % 18) / 100);
        const sway = Math.sin(elapsedSec * 2.6 + i * 0.5) * 9;
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.quadraticCurveTo(gx + sway * 0.5, gy - 14, gx + sway, gy - 26);
        ctx.stroke();
      }
      break;
    }

    case 'ghibli_lantern_town': {
      const sky = ctx.createLinearGradient(0, 0, 0, H * 0.78);
      sky.addColorStop(0, '#271D42');
      sky.addColorStop(0.45, '#72466B');
      sky.addColorStop(0.82, '#E07A5F');
      sky.addColorStop(1, '#F2CC8F');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      drawMiyazakiClouds(H * 0.22, 'rgba(249, 200, 155, 0.72)', 'rgba(114, 70, 107, 0.65)', 3);

      // Town tiled rooftops & bathhouse eaves silhouettes
      ctx.fillStyle = '#2A1E2E';
      ctx.fillRect(0, H * 0.6, W * 0.19, H * 0.18);
      ctx.fillRect(W * 0.79, H * 0.56, W * 0.21, H * 0.22);
      // Warm amber glowing shoji windows
      ctx.fillStyle = '#FDBA74';
      ctx.fillRect(W * 0.04, H * 0.64, W * 0.08, H * 0.08);
      ctx.fillRect(W * 0.85, H * 0.62, W * 0.09, H * 0.09);

      // Hanging glowing red paper lanterns
      for (const lx of [W * 0.14, W * 0.82]) {
        const sway = Math.sin(elapsedSec * 2.1 + lx) * 3;
        const glow = ctx.createRadialGradient(lx + sway, H * 0.54, 4, lx + sway, H * 0.54, 46);
        glow.addColorStop(0, 'rgba(251, 146, 60, 0.55)');
        glow.addColorStop(1, 'rgba(251, 146, 60, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath(); ctx.arc(lx + sway, H * 0.54, 46, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.ellipse(lx + sway, H * 0.54, 11, 15, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Warm twilight stone street
      ctx.fillStyle = '#3B2C38';
      ctx.fillRect(0, H * 0.78, W, H * 0.22);
      break;
    }

    case 'ghibli_forest_shrine': {
      const canopy = ctx.createLinearGradient(0, 0, 0, H);
      canopy.addColorStop(0, '#1B4332');
      canopy.addColorStop(0.55, '#40916C');
      canopy.addColorStop(1, '#2D6A4F');
      ctx.fillStyle = canopy;
      ctx.fillRect(0, 0, W, H);

      // Diagonal sunbeams filtering through ancient canopy (Komorebi)
      ctx.fillStyle = 'rgba(254, 240, 138, 0.14)';
      for (let i = 0; i < 4; i++) {
        const bx = W * (0.12 + i * 0.24);
        ctx.beginPath();
        ctx.moveTo(bx, 0);
        ctx.lineTo(bx + W * 0.11, 0);
        ctx.lineTo(bx + W * 0.25, H * 0.85);
        ctx.lineTo(bx + W * 0.08, H * 0.85);
        ctx.closePath();
        ctx.fill();
      }

      // Soft mossy forest trunks framing edges
      ctx.fillStyle = '#3E2F26';
      ctx.fillRect(W * 0.02, 0, W * 0.06, H * 0.8);
      ctx.fillRect(W * 0.91, 0, W * 0.07, H * 0.8);

      // Gentle forest pollen floating
      ctx.fillStyle = 'rgba(254, 249, 195, 0.72)';
      for (let i = 0; i < 16; i++) {
        const px = ((i * 157 + elapsedSec * 14) % W);
        const py = ((i * 97 - elapsedSec * 10 + H) % H);
        ctx.beginPath();
        ctx.arc(px, py, 2 + (i % 2), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#4A7C59';
      ctx.fillRect(0, H * 0.78, W, H * 0.22);
      break;
    }

    case 'ghibli_rain_train': {
      const sky = ctx.createLinearGradient(0, 0, 0, H * 0.78);
      sky.addColorStop(0, '#627D98');
      sky.addColorStop(0.6, '#9FB3C8');
      sky.addColorStop(1, '#DCE5EE');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Quiet misty sea water horizon
      ctx.fillStyle = '#7B9AB5';
      ctx.fillRect(0, H * 0.62, W, H * 0.16);
      // Shimmer tracks under shallow water (Spirited Away train vibes)
      ctx.fillStyle = '#334E68';
      ctx.fillRect(0, H * 0.77, W, H * 0.23);
      ctx.strokeStyle = '#9FB3C8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, H * 0.83);
      ctx.lineTo(W, H * 0.83);
      ctx.stroke();

      // Delicate diagonal Ghibli rain streaks
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.38)';
      ctx.lineWidth = 1.4;
      for (let i = 0; i < 28; i++) {
        const rx = ((i * 97 + elapsedSec * 80) % W);
        const ry = ((i * 73 + elapsedSec * 360) % H);
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 8, ry + 26);
        ctx.stroke();
      }
      break;
    }

    case 'ghibli_coastal_wind': {
      const sky = ctx.createLinearGradient(0, 0, 0, H * 0.68);
      sky.addColorStop(0, '#1D74C0');
      sky.addColorStop(0.75, '#89CFF0');
      sky.addColorStop(1, '#E0F7FA');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      drawMiyazakiClouds(H * 0.2, '#FFFFFF', 'rgba(186, 220, 240, 0.85)', 3);

      // Deep ocean water band
      ctx.fillStyle = '#2A7B9B';
      ctx.fillRect(0, H * 0.58, W, H * 0.22);

      // Distant turning wooden windmill on left cliff
      const wx = W * 0.14;
      const wy = H * 0.5;
      ctx.fillStyle = '#F5EFE6';
      ctx.beginPath();
      ctx.moveTo(wx - 16, H * 0.74);
      ctx.lineTo(wx - 10, wy);
      ctx.lineTo(wx + 10, wy);
      ctx.lineTo(wx + 16, H * 0.74);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#C85A32';
      ctx.beginPath();
      ctx.moveTo(wx - 14, wy);
      ctx.lineTo(wx, wy - 20);
      ctx.lineTo(wx + 14, wy);
      ctx.closePath();
      ctx.fill();
      // Spinning blades
      ctx.save();
      ctx.translate(wx, wy + 2);
      ctx.rotate(elapsedSec * 0.9);
      ctx.strokeStyle = '#6B4226';
      ctx.lineWidth = 3;
      for (let b = 0; b < 4; b++) {
        ctx.rotate(Math.PI / 2);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -34);
        ctx.stroke();
      }
      ctx.restore();

      // Sunlit grassy cliff foreground
      ctx.fillStyle = '#5CA45A';
      ctx.fillRect(0, H * 0.74, W, H * 0.26);
      break;
    }

    case 'ghibli_starlight_lake': {
      const sky = ctx.createLinearGradient(0, 0, 0, H * 0.68);
      sky.addColorStop(0, '#091526');
      sky.addColorStop(0.6, '#13314A');
      sky.addColorStop(1, '#265470');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Soft starlight & Milky Way watercolor wash
      ctx.fillStyle = 'rgba(254, 249, 195, 0.82)';
      for (let i = 0; i < 24; i++) {
        const sx = ((i * 179) % 100) / 100 * W;
        const sy = ((i * 89) % 52) / 100 * H;
        ctx.beginPath();
        ctx.arc(sx, sy, (i % 3) * 0.8 + 1, 0, Math.PI * 2);
        ctx.fill();
      }

      // Still mountain silhouettes & reflective lake shore
      ctx.fillStyle = '#0D2235';
      ctx.beginPath();
      ctx.moveTo(0, H * 0.62);
      ctx.lineTo(W * 0.3, H * 0.48);
      ctx.lineTo(W * 0.58, H * 0.6);
      ctx.lineTo(W * 0.84, H * 0.49);
      ctx.lineTo(W, H * 0.59);
      ctx.lineTo(W, H * 0.76);
      ctx.lineTo(0, H * 0.76);
      ctx.closePath();
      ctx.fill();

      // Golden warm fireflies drifting above meadow shore
      for (let i = 0; i < 12; i++) {
        const fx = ((i * 0.085 + 0.05) * W) + Math.sin(elapsedSec * 1.4 + i) * 18;
        const fy = H * (0.48 + (i % 4) * 0.08) + Math.cos(elapsedSec * 1.9 + i) * 12;
        const alpha = 0.45 + 0.45 * Math.sin(elapsedSec * 3.5 + i * 1.3);
        ctx.fillStyle = `rgba(250, 204, 21, ${alpha})`;
        ctx.beginPath();
        ctx.arc(fx, fy, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#14332C';
      ctx.fillRect(0, H * 0.76, W, H * 0.24);
      break;
    }
  }
  ctx.restore();
}

export function drawOpusMotionBackdrop(
  ctx: CanvasRenderingContext2D,
  bgId: OpusBackgroundId,
  W: number,
  H: number,
  elapsedSec: number
): void {
  ctx.save();
  const pulse = Math.sin(elapsedSec * 1.1);

  switch (bgId) {
    case 'opus_parchment': {
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, '#FAF9F5');
      grad.addColorStop(0.55, '#F5F2EB');
      grad.addColorStop(1, '#EFEAE0');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Subtle warm terracotta radial ambient spotlight
      const glow = ctx.createRadialGradient(W * 0.82, H * 0.16, 10, W * 0.82, H * 0.16, W * 0.45);
      glow.addColorStop(0, 'rgba(217, 119, 87, 0.14)');
      glow.addColorStop(1, 'rgba(217, 119, 87, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // Precision drafting dot matrix
      const step = Math.max(28, Math.round(W / 38));
      ctx.fillStyle = 'rgba(25, 25, 24, 0.11)';
      for (let x = step; x < W; x += step) {
        for (let y = step; y < H; y += step) {
          ctx.beginPath();
          ctx.arc(x, y, 1.15, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Subtle editorial framing rule + animated corner crosshair
      ctx.strokeStyle = 'rgba(217, 119, 87, 0.28)';
      ctx.lineWidth = 1.25;
      ctx.strokeRect(W * 0.025, H * 0.04, W * 0.95, H * 0.92);
      break;
    }

    case 'opus_terminal': {
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#0D1117');
      bg.addColorStop(1, '#090D13');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Ambient orange/indigo developer glow
      const orb1 = ctx.createRadialGradient(W * 0.22, H * 0.24, 10, W * 0.22, H * 0.24, W * 0.42);
      orb1.addColorStop(0, 'rgba(249, 115, 22, 0.13)');
      orb1.addColorStop(1, 'rgba(249, 115, 22, 0)');
      ctx.fillStyle = orb1;
      ctx.fillRect(0, 0, W, H);

      const orb2 = ctx.createRadialGradient(W * 0.8, H * 0.78, 10, W * 0.8, H * 0.78, W * 0.45);
      orb2.addColorStop(0, 'rgba(56, 189, 248, 0.11)');
      orb2.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = orb2;
      ctx.fillRect(0, 0, W, H);

      // Faint animated terminal grid lines
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.07)';
      ctx.lineWidth = 1;
      const gStep = Math.max(40, Math.round(W / 24));
      for (let x = 0; x <= W; x += gStep) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = 0; y <= H; y += gStep) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      // Moving subtle scan beam
      const beamY = ((elapsedSec * 48) % (H + 120)) - 60;
      const beam = ctx.createLinearGradient(0, beamY - 40, 0, beamY + 40);
      beam.addColorStop(0, 'rgba(56, 189, 248, 0)');
      beam.addColorStop(0.5, 'rgba(56, 189, 248, 0.05)');
      beam.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = beam;
      ctx.fillRect(0, beamY - 40, W, 80);
      break;
    }

    case 'opus_math_dark': {
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#070B14');
      sky.addColorStop(1, '#0D1528');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // 3Blue1Brown-style fine coordinate grid & major axes
      const cell = Math.max(36, Math.round(Math.min(W, H) / 14));
      const cx = W * 0.5;
      const cy = H * 0.5;
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.09)';
      ctx.lineWidth = 1;
      for (let x = cx % cell; x < W; x += cell) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = cy % cell; y < H; y += cell) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.16)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(W, cy);
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, H);
      ctx.stroke();

      // Faint animated orbital vector rings
      ctx.strokeStyle = `rgba(250, 204, 21, ${0.09 + 0.03 * pulse})`;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.min(W, H) * 0.34, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }

    case 'opus_editorial_grid': {
      ctx.fillStyle = '#F8FAFC';
      ctx.fillRect(0, 0, W, H);

      // Clean Swiss architectural hairline grid
      const cell = Math.max(44, Math.round(W / 22));
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.055)';
      ctx.lineWidth = 1;
      for (let x = cell; x < W; x += cell) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = cell; y < H; y += cell) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      // Crisp Swiss top/bottom accent bar
      ctx.fillStyle = '#2563EB';
      ctx.fillRect(W * 0.04, H * 0.045, W * 0.08, 3);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.12)';
      ctx.fillRect(W * 0.13, H * 0.046, W * 0.83, 1);
      break;
    }

    case 'opus_glass_ui': {
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, '#0B1020');
      bg.addColorStop(0.5, '#13172E');
      bg.addColorStop(1, '#0A0F1D');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Drifting ambient SaaS product gradient orbs
      const ox1 = W * (0.24 + Math.sin(elapsedSec * 0.45) * 0.04);
      const oy1 = H * (0.28 + Math.cos(elapsedSec * 0.35) * 0.04);
      const g1 = ctx.createRadialGradient(ox1, oy1, 12, ox1, oy1, W * 0.42);
      g1.addColorStop(0, 'rgba(168, 85, 247, 0.22)');
      g1.addColorStop(1, 'rgba(168, 85, 247, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, W, H);

      const ox2 = W * (0.78 + Math.cos(elapsedSec * 0.4) * 0.04);
      const oy2 = H * (0.72 + Math.sin(elapsedSec * 0.5) * 0.04);
      const g2 = ctx.createRadialGradient(ox2, oy2, 12, ox2, oy2, W * 0.42);
      g2.addColorStop(0, 'rgba(56, 189, 248, 0.18)');
      g2.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, W, H);

      // Subtle floating glass grid dots
      const step = Math.max(36, Math.round(W / 32));
      ctx.fillStyle = 'rgba(248, 250, 252, 0.08)';
      for (let x = step; x < W; x += step) {
        for (let y = step; y < H; y += step) {
          ctx.beginPath();
          ctx.arc(x, y, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      break;
    }

    case 'opus_keynote_warm': {
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, '#141413');
      bg.addColorStop(0.6, '#1C1B19');
      bg.addColorStop(1, '#121211');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Warm Anthropic coral/amber radial keynote glow
      const glow = ctx.createRadialGradient(W * 0.5, H * 0.35, 20, W * 0.5, H * 0.35, W * 0.56);
      glow.addColorStop(0, `rgba(217, 119, 87, ${0.16 + 0.03 * pulse})`);
      glow.addColorStop(0.55, 'rgba(217, 119, 87, 0.05)');
      glow.addColorStop(1, 'rgba(217, 119, 87, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = 'rgba(250, 249, 245, 0.08)';
      ctx.lineWidth = 1.25;
      ctx.strokeRect(W * 0.03, H * 0.045, W * 0.94, H * 0.91);
      break;
    }
  }
  ctx.restore();
}

function drawPerspectiveFloorGrid(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  horizonY: number,
  strokeColor: string,
  scrollPhase: number,
  divisions = 14
) {
  ctx.save();
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1.25;
  const cx = W * 0.5;
  for (let i = -divisions; i <= divisions; i++) {
    ctx.beginPath();
    ctx.moveTo(cx + i * (W / (divisions * 2.2)), horizonY);
    ctx.lineTo(cx + i * (W / (divisions * 0.45)), H);
    ctx.stroke();
  }
  const rows = 9;
  for (let r = 0; r < rows; r++) {
    const t = ((r + (scrollPhase % 1)) / rows);
    const eased = t * t;
    const y = horizonY + eased * (H - horizonY);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  ctx.restore();
}

function drawStickman3DBackdrop(
  ctx: CanvasRenderingContext2D,
  bgId: Stickman3DBackgroundId,
  W: number,
  H: number,
  elapsedSec: number
) {
  const pulse = 0.5 + 0.5 * Math.sin(elapsedSec * 1.9);
  const horizonY = H * 0.64;
  ctx.save();

  switch (bgId) {
    case 'stick3d_neon_arena': {
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#070B1E');
      sky.addColorStop(0.55, '#19133F');
      sky.addColorStop(0.65, '#312E81');
      sky.addColorStop(1, '#050814');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Volumetric spotlights sweeping from top corners
      for (let i = 0; i < 3; i++) {
        const sx = W * (0.2 + i * 0.3);
        const sway = Math.sin(elapsedSec * (0.7 + i * 0.25) + i) * W * 0.08;
        const cone = ctx.createLinearGradient(sx, 0, sx + sway, horizonY + H * 0.15);
        const col = i === 1 ? 'rgba(56, 189, 248,' : i === 0 ? 'rgba(168, 85, 247,' : 'rgba(236, 72, 153,';
        cone.addColorStop(0, `${col} ${0.24 + 0.06 * pulse})`);
        cone.addColorStop(1, `${col} 0)`);
        ctx.fillStyle = cone;
        ctx.beginPath();
        ctx.moveTo(sx - 18, 0);
        ctx.lineTo(sx + 18, 0);
        ctx.lineTo(sx + sway + W * 0.14, H);
        ctx.lineTo(sx + sway - W * 0.14, H);
        ctx.closePath();
        ctx.fill();
      }

      // Glowing concentric arena rings on floor
      const floorG = ctx.createLinearGradient(0, horizonY, 0, H);
      floorG.addColorStop(0, '#1E1B4B');
      floorG.addColorStop(1, '#050711');
      ctx.fillStyle = floorG;
      ctx.fillRect(0, horizonY, W, H - horizonY);

      drawPerspectiveFloorGrid(ctx, W, H, horizonY, 'rgba(56, 189, 248, 0.22)', elapsedSec * 0.45);

      for (let r = 0; r < 3; r++) {
        const rx = W * (0.22 + r * 0.11 + pulse * 0.015);
        const ry = H * (0.048 + r * 0.028);
        ctx.strokeStyle = r === 0 ? 'rgba(56, 189, 248, 0.72)' : r === 1 ? 'rgba(168, 85, 247, 0.48)' : 'rgba(236, 72, 153, 0.32)';
        ctx.lineWidth = r === 0 ? 3.5 : 2;
        ctx.beginPath();
        ctx.ellipse(W * 0.5, H * 0.78, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Horizon energy band
      const hg = ctx.createRadialGradient(W * 0.5, horizonY, 12, W * 0.5, horizonY, W * 0.48);
      hg.addColorStop(0, `rgba(56, 189, 248, ${0.42 + 0.12 * pulse})`);
      hg.addColorStop(0.5, 'rgba(168, 85, 247, 0.16)');
      hg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = hg;
      ctx.fillRect(0, horizonY - H * 0.2, W, H * 0.45);
      break;
    }

    case 'stick3d_void_aurora': {
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#020617');
      bg.addColorStop(0.52, '#0F172A');
      bg.addColorStop(1, '#09090B');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Flowing aurora curtains
      for (let b = 0; b < 3; b++) {
        ctx.save();
        const grad = ctx.createLinearGradient(0, H * 0.08, 0, horizonY + 20);
        if (b === 0) {
          grad.addColorStop(0, 'rgba(168, 85, 247, 0)');
          grad.addColorStop(0.5, 'rgba(168, 85, 247, 0.34)');
          grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        } else if (b === 1) {
          grad.addColorStop(0, 'rgba(45, 212, 191, 0)');
          grad.addColorStop(0.5, 'rgba(45, 212, 191, 0.28)');
          grad.addColorStop(1, 'rgba(59, 130, 246, 0)');
        } else {
          grad.addColorStop(0, 'rgba(236, 72, 153, 0)');
          grad.addColorStop(0.5, 'rgba(236, 72, 153, 0.22)');
          grad.addColorStop(1, 'rgba(99, 102, 241, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, horizonY);
        for (let x = 0; x <= W; x += W / 18) {
          const wave = Math.sin(x * 0.006 + elapsedSec * (0.65 + b * 0.2) + b * 2.1) * H * 0.09;
          ctx.lineTo(x, H * (0.24 + b * 0.07) + wave);
        }
        ctx.lineTo(W, horizonY);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Glossy mirror void floor
      const floor = ctx.createLinearGradient(0, horizonY, 0, H);
      floor.addColorStop(0, 'rgba(30, 41, 59, 0.85)');
      floor.addColorStop(1, 'rgba(2, 6, 23, 0.98)');
      ctx.fillStyle = floor;
      ctx.fillRect(0, horizonY, W, H - horizonY);

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, horizonY);
      ctx.lineTo(W, horizonY);
      ctx.stroke();

      // Twinkling depth stars
      for (let i = 0; i < 48; i++) {
        const sx = ((i * 197.3) % 100) * 0.01 * W;
        const sy = ((i * 83.7) % 58) * 0.01 * H;
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(elapsedSec * 1.4 + i));
        ctx.fillStyle = `rgba(226, 232, 240, ${tw * 0.8})`;
        ctx.beginPath();
        ctx.arc(sx, sy, (i % 3 === 0 ? 2.2 : 1.2), 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'stick3d_cyber_grid': {
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#09001A');
      bg.addColorStop(0.42, '#2B0A4E');
      bg.addColorStop(0.64, '#86198F');
      bg.addColorStop(1, '#090014');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Synthwave sun disc with sliced horizontal lines
      const sunR = Math.min(W, H) * 0.19;
      const sunY = horizonY - sunR * 0.38;
      const sunG = ctx.createLinearGradient(W * 0.5, sunY - sunR, W * 0.5, sunY + sunR);
      sunG.addColorStop(0, '#FEF08A');
      sunG.addColorStop(0.45, '#FB923C');
      sunG.addColorStop(1, '#EC4899');
      ctx.save();
      ctx.beginPath();
      ctx.arc(W * 0.5, sunY, sunR, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = sunG;
      ctx.fillRect(W * 0.5 - sunR, sunY - sunR, sunR * 2, sunR * 2);
      ctx.fillStyle = '#2B0A4E';
      for (let i = 0; i < 6; i++) {
        const y = sunY + i * (sunR * 0.16);
        ctx.fillRect(W * 0.5 - sunR, y, sunR * 2, 2 + i * 2.2);
      }
      ctx.restore();

      // Floor + neon perspective grid
      ctx.fillStyle = '#0D0221';
      ctx.fillRect(0, horizonY, W, H - horizonY);
      drawPerspectiveFloorGrid(ctx, W, H, horizonY, 'rgba(236, 72, 153, 0.55)', elapsedSec * 1.15);

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, horizonY);
      ctx.lineTo(W, horizonY);
      ctx.stroke();
      break;
    }

    case 'stick3d_golden_stage': {
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#0C0A09');
      bg.addColorStop(0.62, '#1C1917');
      bg.addColorStop(1, '#09090B');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Dramatic golden overhead spotlight
      const spot = ctx.createLinearGradient(W * 0.5, 0, W * 0.5, H);
      spot.addColorStop(0, 'rgba(251, 191, 36, 0.34)');
      spot.addColorStop(0.6, 'rgba(245, 158, 11, 0.12)');
      spot.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = spot;
      ctx.beginPath();
      ctx.moveTo(W * 0.44, 0);
      ctx.lineTo(W * 0.56, 0);
      ctx.lineTo(W * 0.88, H);
      ctx.lineTo(W * 0.12, H);
      ctx.closePath();
      ctx.fill();

      // Podium disc
      const podY = H * 0.8;
      const podG = ctx.createRadialGradient(W * 0.5, podY, 20, W * 0.5, podY, W * 0.36);
      podG.addColorStop(0, 'rgba(251, 191, 36, 0.28)');
      podG.addColorStop(0.65, 'rgba(120, 53, 15, 0.22)');
      podG.addColorStop(1, 'rgba(12, 10, 9, 0)');
      ctx.fillStyle = podG;
      ctx.fillRect(0, horizonY, W, H - horizonY);

      ctx.strokeStyle = `rgba(251, 191, 36, ${0.58 + 0.18 * pulse})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(W * 0.5, podY, W * 0.32, H * 0.068, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Soft golden bokeh
      for (let i = 0; i < 18; i++) {
        const bx = ((i * 151 + elapsedSec * 12) % W);
        const by = H * 0.14 + ((i * 97) % Math.max(10, Math.floor(H * 0.55)));
        const br = 6 + (i % 4) * 5;
        ctx.fillStyle = `rgba(253, 224, 71, ${0.08 + 0.05 * Math.sin(elapsedSec + i)})`;
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'stick3d_crystal_lab': {
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, '#F0F9FF');
      bg.addColorStop(0.58, '#DBEAFE');
      bg.addColorStop(1, '#BFDBFE');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Subtle architectural crystal facets
      const facets = [
        [0.12, 0.58, 0.07, 0.3, 0.18, 0.34, 'rgba(56, 189, 248, 0.22)'],
        [0.86, 0.62, 0.94, 0.28, 0.78, 0.36, 'rgba(129, 140, 248, 0.2)'],
        [0.24, 0.66, 0.29, 0.44, 0.34, 0.66, 'rgba(14, 165, 233, 0.18)'],
        [0.72, 0.66, 0.77, 0.42, 0.83, 0.66, 'rgba(99, 102, 241, 0.16)'],
      ] as const;
      for (const [x1, y1, x2, y2, x3, y3, col] of facets) {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.moveTo(W * x1, H * y1);
        ctx.lineTo(W * x2, H * y2);
        ctx.lineTo(W * x3, H * y3);
        ctx.closePath();
        ctx.fill();
      }

      // Glossy studio white-blue floor
      const floorG = ctx.createLinearGradient(0, horizonY, 0, H);
      floorG.addColorStop(0, '#EFF6FF');
      floorG.addColorStop(1, '#CBD5E1');
      ctx.fillStyle = floorG;
      ctx.fillRect(0, horizonY, W, H - horizonY);
      drawPerspectiveFloorGrid(ctx, W, H, horizonY, 'rgba(14, 165, 233, 0.18)', elapsedSec * 0.2);

      // Floating glowing prisms
      for (let i = 0; i < 4; i++) {
        const px = W * (0.16 + i * 0.22);
        const py = H * (0.28 + Math.sin(elapsedSec * 1.3 + i * 1.7) * 0.04);
        const sz = 16 + (i % 2) * 8;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(elapsedSec * 0.4 + i);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.68)';
        ctx.strokeStyle = 'rgba(2, 132, 199, 0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -sz);
        ctx.lineTo(sz * 0.72, 0);
        ctx.lineTo(0, sz);
        ctx.lineTo(-sz * 0.72, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      break;
    }

    case 'stick3d_sunset_rooftop': {
      const sky = ctx.createLinearGradient(0, 0, 0, horizonY + 20);
      sky.addColorStop(0, '#1E1B4B');
      sky.addColorStop(0.42, '#6D28D9');
      sky.addColorStop(0.75, '#DB2777');
      sky.addColorStop(1, '#FB923C');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // City skyline silhouettes
      const buildings = [0.08, 0.14, 0.1, 0.2, 0.12, 0.24, 0.15, 0.18, 0.1, 0.22, 0.14, 0.16];
      const bw = W / buildings.length;
      ctx.fillStyle = '#1E1036';
      buildings.forEach((bh, i) => {
        const yTop = horizonY - H * bh;
        ctx.fillRect(i * bw, yTop, bw + 2, horizonY - yTop + 12);
        // Warm tiny lit windows
        ctx.fillStyle = 'rgba(253, 224, 71, 0.55)';
        for (let wy = yTop + 14; wy < horizonY - 18; wy += 20) {
          if ((i + Math.floor(wy)) % 2 === 0) {
            ctx.fillRect(i * bw + bw * 0.24, wy, bw * 0.16, 8);
            ctx.fillRect(i * bw + bw * 0.58, wy, bw * 0.16, 8);
          }
        }
        ctx.fillStyle = '#1E1036';
      });

      // Rooftop deck with glossy edge highlight
      const deck = ctx.createLinearGradient(0, horizonY, 0, H);
      deck.addColorStop(0, '#312E81');
      deck.addColorStop(1, '#0F172A');
      ctx.fillStyle = deck;
      ctx.fillRect(0, horizonY, W, H - horizonY);
      ctx.strokeStyle = 'rgba(251, 146, 60, 0.72)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, horizonY);
      ctx.lineTo(W, horizonY);
      ctx.stroke();
      drawPerspectiveFloorGrid(ctx, W, H, horizonY, 'rgba(251, 113, 133, 0.2)', elapsedSec * 0.25);
      break;
    }
  }
  ctx.restore();
}

function drawStudBaseplate(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  topY: number,
  baseColor: string,
  highlightColor: string,
  shadowColor: string
) {
  const plateG = ctx.createLinearGradient(0, topY, 0, H);
  plateG.addColorStop(0, shadeHex(baseColor, 0.12));
  plateG.addColorStop(0.55, baseColor);
  plateG.addColorStop(1, shadeHex(baseColor, -0.22));
  ctx.fillStyle = plateG;
  ctx.fillRect(0, topY, W, H - topY);

  // Beveled top rim lip
  ctx.fillStyle = highlightColor;
  ctx.fillRect(0, topY, W, 4);
  ctx.fillStyle = shadowColor;
  ctx.fillRect(0, topY + 4, W, 3);

  // Perspective rows of embossed ABS plastic studs
  const rows = 5;
  for (let r = 0; r < rows; r++) {
    const t = (r + 0.45) / rows;
    const y = topY + 14 + t * (H - topY - 22);
    const cols = 14;
    const radX = (14 + t * 14) * (W / 1280);
    const radY = radX * 0.38;
    const rowSpread = 0.88 + t * 0.24;
    for (let c = 0; c < cols; c++) {
      const cx = W * 0.5 + ((c - (cols - 1) * 0.5) / cols) * W * rowSpread;
      // Stud shadow side
      ctx.fillStyle = shadowColor;
      ctx.beginPath();
      ctx.ellipse(cx, y + radY * 0.75, radX, radY, 0, 0, Math.PI * 2);
      ctx.fill();
      // Stud cylinder wall
      ctx.fillStyle = shadeHex(baseColor, -0.05);
      ctx.fillRect(cx - radX, y - radY * 0.15, radX * 2, radY * 0.9);
      // Stud top face
      ctx.fillStyle = highlightColor;
      ctx.beginPath();
      ctx.ellipse(cx, y - radY * 0.15, radX, radY, 0, 0, Math.PI * 2);
      ctx.fill();
      // Tiny plastic specular dot
      ctx.fillStyle = 'rgba(255,255,255,0.42)';
      ctx.beginPath();
      ctx.ellipse(cx - radX * 0.28, y - radY * 0.32, radX * 0.28, radY * 0.28, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawLegoBrickBlock(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
  studs = 2
) {
  ctx.save();
  // Top studs
  const studW = (w / studs) * 0.56;
  const studH = Math.min(12, Math.max(5, h * 0.22));
  for (let i = 0; i < studs; i++) {
    const sx = x + (i + 0.5) * (w / studs) - studW * 0.5;
    ctx.fillStyle = shadeHex(color, 0.18);
    ctx.fillRect(sx, y - studH, studW, studH + 2);
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fillRect(sx, y - studH, studW * 0.35, studH);
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.18)';
    ctx.lineWidth = 1;
    ctx.strokeRect(sx, y - studH, studW, studH);
  }
  // Brick body
  const bg = ctx.createLinearGradient(x, y, x, y + h);
  bg.addColorStop(0, shadeHex(color, 0.16));
  bg.addColorStop(0.55, color);
  bg.addColorStop(1, shadeHex(color, -0.18));
  ctx.fillStyle = bg;
  ctx.fillRect(x, y, w, h);
  // Crisp plastic specular rim
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.fillRect(x + 2, y + 2, w - 4, Math.max(2, h * 0.12));
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.22)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(x, y, w, h);
  ctx.restore();
}

function drawLegoBackdrop(
  ctx: CanvasRenderingContext2D,
  bgId: LegoBackgroundId,
  W: number,
  H: number,
  elapsedSec: number
) {
  const groundY = H * 0.68;
  ctx.save();

  switch (bgId) {
    case 'lego_sunny_city': {
      const sky = ctx.createLinearGradient(0, 0, 0, groundY);
      sky.addColorStop(0, '#0284C7');
      sky.addColorStop(0.55, '#38BDF8');
      sky.addColorStop(1, '#BAE6FD');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Blocky LEGO sun + drifting brick clouds
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(W * 0.84, H * 0.16, Math.min(W, H) * 0.08, 0, Math.PI * 2);
      ctx.fill();
      for (let c = 0; c < 4; c++) {
        const cx = ((c * W * 0.3 + elapsedSec * (14 + c * 4)) % (W + 160)) - 80;
        const cy = H * (0.12 + (c % 2) * 0.11);
        drawLegoBrickBlock(ctx, cx, cy, 84, 24, '#F8FAFC', 4);
        drawLegoBrickBlock(ctx, cx + 18, cy - 22, 48, 22, '#FFFFFF', 2);
      }

      // Colorful stacked LEGO city buildings
      const towers = [
        { x: 0.04, w: 0.11, rows: 5, col: '#E11D48' },
        { x: 0.16, w: 0.12, rows: 4, col: '#2563EB' },
        { x: 0.3, w: 0.09, rows: 3, col: '#FACC15' },
        { x: 0.66, w: 0.11, rows: 4, col: '#16A34A' },
        { x: 0.78, w: 0.13, rows: 6, col: '#F97316' },
      ];
      for (const tw of towers) {
        const bx = W * tw.x;
        const bw = W * tw.w;
        const bh = H * 0.072;
        for (let r = 0; r < tw.rows; r++) {
          const by = groundY - (r + 1) * bh;
          drawLegoBrickBlock(ctx, bx, by, bw, bh, r % 2 === 0 ? tw.col : shadeHex(tw.col, 0.1), 4);
          // Brick windows
          if (r < tw.rows - 1) {
            ctx.fillStyle = '#E0F2FE';
            ctx.fillRect(bx + bw * 0.18, by + bh * 0.25, bw * 0.22, bh * 0.45);
            ctx.fillRect(bx + bw * 0.6, by + bh * 0.25, bw * 0.22, bh * 0.45);
          }
        }
      }

      drawStudBaseplate(ctx, W, H, groundY, '#16A34A', '#4ADE80', '#14532D');
      // Road stripe strip across center
      ctx.fillStyle = '#475569';
      ctx.fillRect(0, groundY + H * 0.11, W, H * 0.12);
      ctx.fillStyle = '#FACC15';
      for (let x = 20; x < W; x += 90) {
        ctx.fillRect(x, groundY + H * 0.165, 44, 6);
      }
      break;
    }

    case 'lego_castle_kingdom': {
      const sky = ctx.createLinearGradient(0, 0, 0, groundY);
      sky.addColorStop(0, '#3B82F6');
      sky.addColorStop(0.6, '#93C5FD');
      sky.addColorStop(1, '#FEF3C7');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Castle walls built from grey ABS bricks
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 6; c++) {
          drawLegoBrickBlock(ctx, W * 0.18 + c * W * 0.105, groundY - (r + 1) * H * 0.068, W * 0.105, H * 0.068, r % 2 === 0 ? '#94A3B8' : '#CBD5E1', 2);
        }
      }
      // Left and right castle turrets with royal flags
      for (const tx of [W * 0.14, W * 0.78]) {
        for (let r = 0; r < 7; r++) {
          drawLegoBrickBlock(ctx, tx, groundY - (r + 1) * H * 0.068, W * 0.08, H * 0.068, '#64748B', 2);
        }
        drawLegoBrickBlock(ctx, tx - 6, groundY - 7.5 * H * 0.068, W * 0.08 + 12, H * 0.045, '#DC2626', 3);
        const flagWave = Math.sin(elapsedSec * 4) * 5;
        ctx.fillStyle = '#FACC15';
        ctx.beginPath();
        ctx.moveTo(tx + W * 0.04, groundY - 8.2 * H * 0.068);
        ctx.lineTo(tx + W * 0.09, groundY - 7.9 * H * 0.068 + flagWave);
        ctx.lineTo(tx + W * 0.04, groundY - 7.6 * H * 0.068);
        ctx.closePath();
        ctx.fill();
      }
      // Arch gate
      ctx.fillStyle = '#78350F';
      ctx.beginPath();
      ctx.arc(W * 0.5, groundY - H * 0.09, W * 0.06, Math.PI, 0);
      ctx.lineTo(W * 0.56, groundY);
      ctx.lineTo(W * 0.44, groundY);
      ctx.closePath();
      ctx.fill();

      drawStudBaseplate(ctx, W, H, groundY, '#15803D', '#4ADE80', '#052E16');
      break;
    }

    case 'lego_space_station': {
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#020617');
      sky.addColorStop(0.55, '#0F172A');
      sky.addColorStop(1, '#1E293B');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Stars & bright blocky planet
      for (let i = 0; i < 42; i++) {
        const sx = ((i * 173) % 100) * 0.01 * W;
        const sy = ((i * 61) % 60) * 0.01 * H;
        ctx.fillStyle = `rgba(255,255,255,${0.4 + 0.6 * Math.abs(Math.sin(elapsedSec * 1.5 + i))})`;
        ctx.fillRect(sx, sy, i % 3 === 0 ? 4 : 2, i % 3 === 0 ? 4 : 2);
      }
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(W * 0.78, H * 0.24, Math.min(W, H) * 0.11, 0, Math.PI * 2);
      ctx.fill();
      drawLegoBrickBlock(ctx, W * 0.64, H * 0.23, W * 0.28, 16, '#38BDF8', 6);

      // Lunar command modules
      drawLegoBrickBlock(ctx, W * 0.08, groundY - H * 0.22, W * 0.2, H * 0.22, '#E2E8F0', 5);
      drawLegoBrickBlock(ctx, W * 0.12, groundY - H * 0.28, W * 0.12, H * 0.06, '#2563EB', 3);
      drawLegoBrickBlock(ctx, W * 0.74, groundY - H * 0.18, W * 0.16, H * 0.18, '#CBD5E1', 4);
      drawLegoBrickBlock(ctx, W * 0.76, groundY - H * 0.25, W * 0.12, H * 0.07, '#F97316', 3);

      drawStudBaseplate(ctx, W, H, groundY, '#64748B', '#CBD5E1', '#1E293B');
      break;
    }

    case 'lego_pirate_cove': {
      const sky = ctx.createLinearGradient(0, 0, 0, groundY);
      sky.addColorStop(0, '#0EA5E9');
      sky.addColorStop(0.58, '#38BDF8');
      sky.addColorStop(1, '#FEF08A');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Blue brick ocean band
      ctx.fillStyle = '#0284C7';
      ctx.fillRect(0, groundY - H * 0.09, W, H * 0.1);

      // Brick palm tree on left
      for (let i = 0; i < 6; i++) {
        drawLegoBrickBlock(ctx, W * 0.12 + i * 6, groundY - (i + 1) * 32, 28, 32, '#92400E', 1);
      }
      drawLegoBrickBlock(ctx, W * 0.11, groundY - 216, 120, 22, '#16A34A', 4);
      drawLegoBrickBlock(ctx, W * 0.13, groundY - 234, 80, 18, '#22C55E', 3);

      // Brick treasure chest on right
      drawLegoBrickBlock(ctx, W * 0.76, groundY - 56, 86, 56, '#78350F', 3);
      drawLegoBrickBlock(ctx, W * 0.76, groundY - 76, 86, 20, '#FACC15', 3);

      drawStudBaseplate(ctx, W, H, groundY, '#F59E0B', '#FDE68A', '#92400E');
      break;
    }

    case 'lego_workshop_table': {
      const bg = ctx.createLinearGradient(0, 0, 0, groundY);
      bg.addColorStop(0, '#FEF3C7');
      bg.addColorStop(1, '#FDE68A');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Neat stacked display shelves of colorful loose bricks
      const shelfColors = ['#EF4444', '#3B82F6', '#FACC15', '#10B981', '#A855F7', '#F97316'];
      for (let s = 0; s < 2; s++) {
        const sy = H * (0.28 + s * 0.2);
        ctx.fillStyle = '#92400E';
        ctx.fillRect(W * 0.08, sy, W * 0.84, 14);
        for (let i = 0; i < 6; i++) {
          drawLegoBrickBlock(ctx, W * 0.12 + i * W * 0.13, sy - 42, W * 0.095, 42, shelfColors[(i + s * 2) % shelfColors.length], 3);
        }
      }

      drawStudBaseplate(ctx, W, H, groundY, '#2563EB', '#93C5FD', '#1E3A8A');
      break;
    }

    case 'lego_night_neon_bricks': {
      const bg = ctx.createLinearGradient(0, 0, 0, groundY);
      bg.addColorStop(0, '#090920');
      bg.addColorStop(0.55, '#1E1B4B');
      bg.addColorStop(1, '#312E81');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      const neonTowers = [
        { x: 0.05, w: 0.12, rows: 5, col: '#EC4899' },
        { x: 0.2, w: 0.11, rows: 4, col: '#38BDF8' },
        { x: 0.68, w: 0.12, rows: 5, col: '#A855F7' },
        { x: 0.82, w: 0.13, rows: 6, col: '#F59E0B' },
      ];
      for (const tw of neonTowers) {
        for (let r = 0; r < tw.rows; r++) {
          const by = groundY - (r + 1) * H * 0.072;
          drawLegoBrickBlock(ctx, W * tw.x, by, W * tw.w, H * 0.072, r % 2 === 0 ? '#1E293B' : '#0F172A', 3);
          ctx.fillStyle = tw.col;
          ctx.fillRect(W * tw.x + 12, by + 10, W * tw.w - 24, 6);
        }
      }

      drawStudBaseplate(ctx, W, H, groundY, '#312E81', '#818CF8', '#0F172A');
      break;
    }
  }
  ctx.restore();
}

export function drawJournalistBackdrop(
  ctx: CanvasRenderingContext2D,
  bgId: JournalistBackgroundId,
  W: number,
  H: number,
  elapsedSec: number
) {
  ctx.save();
  const groundY = H * 0.78;

  switch (bgId) {
    case 'news_anchor_desk': {
      // Sleek flagship TV broadcast studio: deep navy/cobalt backdrop with LED world-grid screen & ceiling rig
      const wall = ctx.createLinearGradient(0, 0, 0, groundY);
      wall.addColorStop(0, '#071330');
      wall.addColorStop(0.55, '#0F2557');
      wall.addColorStop(1, '#1E3A8A');
      ctx.fillStyle = wall;
      ctx.fillRect(0, 0, W, groundY);

      // Subtle animated broadcast radar / globe meridian lines on studio video wall
      ctx.save();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
      ctx.lineWidth = Math.max(1, W * 0.0014);
      const gx = W * 0.5;
      const gy = H * 0.36;
      const gr = Math.min(W, H) * 0.24;
      ctx.beginPath();
      ctx.arc(gx, gy, gr, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.ellipse(gx, gy, gr * Math.max(0.22, Math.abs(Math.cos((elapsedSec * 0.3 + i * 0.4)))), gr, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      // Studio light truss bars along top & red-blue broadcast wing strips
      ctx.fillStyle = 'rgba(220, 38, 38, 0.85)';
      ctx.fillRect(W * 0.04, H * 0.08, W * 0.18, 6);
      ctx.fillRect(W * 0.78, H * 0.08, W * 0.18, 6);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.26)';
      ctx.fillRect(W * 0.04, H * 0.1, W * 0.92, 2);

      // Vertical architectural studio pillars with warm edge glow
      for (const px of [0.06, 0.24, 0.76, 0.94]) {
        const pg = ctx.createLinearGradient(W * px - 12, 0, W * px + 12, 0);
        pg.addColorStop(0, 'rgba(15, 23, 42, 0.85)');
        pg.addColorStop(0.5, 'rgba(56, 189, 248, 0.32)');
        pg.addColorStop(1, 'rgba(15, 23, 42, 0.85)');
        ctx.fillStyle = pg;
        ctx.fillRect(W * px - 12, H * 0.11, 24, groundY - H * 0.11);
      }

      // Glossy broadcast studio floor
      const floorG = ctx.createLinearGradient(0, groundY, 0, H);
      floorG.addColorStop(0, '#0B132B');
      floorG.addColorStop(0.4, '#111827');
      floorG.addColorStop(1, '#020617');
      ctx.fillStyle = floorG;
      ctx.fillRect(0, groundY, W, H - groundY);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.24)';
      ctx.fillRect(0, groundY, W, 3);
      break;
    }

    case 'news_field_outdoor': {
      // Vivid crisp daylight live outdoor news location: open blue sky, modern city skyline & boulevard
      const sky = ctx.createLinearGradient(0, 0, 0, groundY);
      sky.addColorStop(0, '#1D74D4');
      sky.addColorStop(0.55, '#60A5FA');
      sky.addColorStop(1, '#E0F2FE');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, groundY);

      // Soft drifting daylight clouds
      ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
      for (let i = 0; i < 3; i++) {
        const cx = ((i * W * 0.38 + elapsedSec * 9) % (W + 240)) - 120;
        const cy = H * (0.14 + (i % 2) * 0.08);
        ctx.beginPath();
        ctx.ellipse(cx, cy, 58, 22, 0, 0, Math.PI * 2);
        ctx.ellipse(cx + 34, cy - 10, 40, 18, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Distant crisp urban skyline silhouette
      const blds = [
        [0.0, 0.09, 0.32], [0.09, 0.07, 0.44], [0.16, 0.1, 0.36],
        [0.72, 0.09, 0.42], [0.81, 0.08, 0.5], [0.89, 0.11, 0.35],
      ];
      for (const [bx, bw, bh] of blds) {
        ctx.fillStyle = 'rgba(30, 58, 138, 0.24)';
        ctx.fillRect(bx * W, groundY - bh * H, bw * W, bh * H);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
        for (let wy = groundY - bh * H + 12; wy < groundY - 24; wy += 16) {
          ctx.fillRect(bx * W + 8, wy, bw * W - 16, 5);
        }
      }

      // Sidewalk & urban avenue ground
      const roadG = ctx.createLinearGradient(0, groundY, 0, H);
      roadG.addColorStop(0, '#94A3B8');
      roadG.addColorStop(0.28, '#64748B');
      roadG.addColorStop(1, '#334155');
      ctx.fillStyle = roadG;
      ctx.fillRect(0, groundY, W, H - groundY);
      ctx.fillStyle = '#CBD5E1';
      ctx.fillRect(0, groundY, W, 6);
      break;
    }

    case 'news_interview_set': {
      // Warm acoustic talk-show & investigative interview studio
      const bg = ctx.createLinearGradient(0, 0, 0, groundY);
      bg.addColorStop(0, '#0F172A');
      bg.addColorStop(0.55, '#1E293B');
      bg.addColorStop(1, '#334155');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, groundY);

      // Warm wooden vertical acoustic slats on left & right wings
      const slatCount = 10;
      for (let i = 0; i < slatCount; i++) {
        const lx = W * 0.04 + i * (W * 0.016);
        const rx = W * 0.96 - i * (W * 0.016);
        ctx.fillStyle = i % 2 === 0 ? 'rgba(180, 83, 9, 0.55)' : 'rgba(146, 64, 14, 0.45)';
        ctx.fillRect(lx, H * 0.1, W * 0.009, groundY - H * 0.12);
        ctx.fillRect(rx - W * 0.009, H * 0.1, W * 0.009, groundY - H * 0.12);
      }

      // Center warm golden interview spotlight halo
      const halo = ctx.createRadialGradient(W * 0.5, H * 0.4, 20, W * 0.5, H * 0.4, W * 0.42);
      halo.addColorStop(0, 'rgba(251, 191, 36, 0.22)');
      halo.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, W, groundY);

      // Warm dark walnut floor
      const f = ctx.createLinearGradient(0, groundY, 0, H);
      f.addColorStop(0, '#1E1B18');
      f.addColorStop(1, '#09090B');
      ctx.fillStyle = f;
      ctx.fillRect(0, groundY, W, H - groundY);
      ctx.fillStyle = 'rgba(245, 158, 11, 0.35)';
      ctx.fillRect(0, groundY, W, 3);
      break;
    }

    case 'news_press_podium': {
      // Formal VIP Press Conference Auditorium: pleated navy drapes, emblem wall & subtle camera flash gleams
      const bg = ctx.createLinearGradient(0, 0, 0, groundY);
      bg.addColorStop(0, '#0F172A');
      bg.addColorStop(0.5, '#172554');
      bg.addColorStop(1, '#1E3A8A');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, groundY);

      // Vertical pleated drapery stripes
      for (let x = 0; x < W; x += Math.max(24, W / 24)) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
        ctx.fillRect(x, 0, Math.max(8, W / 48), groundY);
      }

      // Official circular seal emblem center behind podium
      ctx.strokeStyle = 'rgba(234, 179, 8, 0.42)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(W * 0.5, H * 0.28, Math.min(W, H) * 0.11, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(234, 179, 8, 0.25)';
      ctx.beginPath();
      ctx.arc(W * 0.5, H * 0.28, Math.min(W, H) * 0.085, 0, Math.PI * 2);
      ctx.stroke();

      // Subtle press camera flash glints from audience rows
      const flashPulse = Math.max(0, Math.sin(elapsedSec * 7.2) - 0.85) * 4.5;
      if (flashPulse > 0.05) {
        const fx = W * (0.2 + ((Math.floor(elapsedSec * 2) * 37) % 60) / 100);
        const fg = ctx.createRadialGradient(fx, H * 0.86, 2, fx, H * 0.86, 95);
        fg.addColorStop(0, `rgba(255, 255, 255, ${Math.min(0.45, flashPulse * 0.4)})`);
        fg.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = fg;
        ctx.fillRect(0, groundY - 40, W, H - groundY + 40);
      }

      // Carpeted podium stage deck
      const floorG = ctx.createLinearGradient(0, groundY, 0, H);
      floorG.addColorStop(0, '#312E81');
      floorG.addColorStop(1, '#0F172A');
      ctx.fillStyle = floorG;
      ctx.fillRect(0, groundY, W, H - groundY);
      ctx.fillStyle = '#EAB308';
      ctx.fillRect(0, groundY, W, 3);
      break;
    }

    case 'news_breaking_room': {
      // High-urgency crimson + obsidian Breaking News Room
      const bg = ctx.createLinearGradient(0, 0, 0, groundY);
      bg.addColorStop(0, '#1A0505');
      bg.addColorStop(0.55, '#450A0A');
      bg.addColorStop(1, '#7F1D1D');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, groundY);

      // Animated alert diagonal light beams
      const sweep = (Math.sin(elapsedSec * 2.2) * 0.5 + 0.5) * W * 0.2;
      ctx.fillStyle = 'rgba(239, 68, 68, 0.14)';
      ctx.beginPath();
      ctx.moveTo(W * 0.15 + sweep, 0);
      ctx.lineTo(W * 0.3 + sweep, 0);
      ctx.lineTo(W * 0.48 + sweep, groundY);
      ctx.lineTo(W * 0.24 + sweep, groundY);
      ctx.closePath();
      ctx.fill();

      // Urgent grid lines behind desk
      ctx.strokeStyle = 'rgba(252, 165, 165, 0.14)';
      ctx.lineWidth = 1.2;
      for (let gx = W * 0.1; gx < W * 0.92; gx += W * 0.12) {
        ctx.beginPath(); ctx.moveTo(gx, H * 0.12); ctx.lineTo(gx, groundY); ctx.stroke();
      }

      const floorG = ctx.createLinearGradient(0, groundY, 0, H);
      floorG.addColorStop(0, '#18181B');
      floorG.addColorStop(1, '#09090B');
      ctx.fillStyle = floorG;
      ctx.fillRect(0, groundY, W, H - groundY);
      ctx.fillStyle = '#EF4444';
      ctx.fillRect(0, groundY, W, 3.5);
      break;
    }
  }
  ctx.restore();
}

export function drawSonnetStyleBackdrop(
  ctx: CanvasRenderingContext2D,
  bgId: SonnetStyleBackgroundId,
  W: number,
  H: number,
  elapsedSec: number
) {
  ctx.save();
  const groundY = H * 0.8;

  switch (bgId) {
    case 'yt_collage_cork': {
      // Vox / Documentary Motion Collage: Warm textured archival parchment + layered torn paper strips + tape & pin lines
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, '#EFE6D5');
      bg.addColorStop(0.55, '#E4D7BE');
      bg.addColorStop(1, '#D5C3A3');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Subtle halftone newsprint dot grid
      ctx.fillStyle = 'rgba(28, 25, 23, 0.08)';
      const step = Math.max(22, Math.round(W / 44));
      for (let gx = step / 2; gx < W; gx += step) {
        for (let gy = step / 2; gy < H; gy += step) {
          ctx.beginPath();
          ctx.arc(gx, gy, 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Animated subtle stop-motion wobble cutout newspaper strips
      const jitter = Math.floor(elapsedSec * 4) % 2 === 0 ? 1.5 : -1.5;
      ctx.save();
      ctx.translate(W * 0.14, H * 0.22);
      ctx.rotate(-0.07 + jitter * 0.002);
      ctx.fillStyle = '#FAF8F5';
      ctx.shadowColor = 'rgba(0,0,0,0.16)';
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 6;
      ctx.fillRect(-W * 0.1, -H * 0.12, W * 0.2, H * 0.24);
      ctx.shadowColor = 'transparent';
      ctx.fillStyle = 'rgba(28,25,23,0.18)';
      for (let row = 0; row < 5; row++) {
        ctx.fillRect(-W * 0.08, -H * 0.07 + row * 16, W * (0.14 - (row % 2) * 0.04), 6);
      }
      // Yellow masking tape strip on top
      ctx.fillStyle = 'rgba(250, 204, 21, 0.72)';
      ctx.fillRect(-34, -H * 0.12 - 8, 68, 16);
      ctx.restore();

      // Right map / archival clipping silhouette + dashed documentary route arc
      ctx.save();
      ctx.translate(W * 0.86, H * 0.28);
      ctx.rotate(0.06 - jitter * 0.002);
      ctx.fillStyle = '#D6E4DA';
      ctx.strokeStyle = '#78716C';
      ctx.lineWidth = 2;
      ctx.fillRect(-W * 0.1, -H * 0.11, W * 0.2, H * 0.22);
      ctx.strokeRect(-W * 0.1, -H * 0.11, W * 0.2, H * 0.22);
      ctx.fillStyle = 'rgba(220, 38, 38, 0.85)';
      ctx.beginPath();
      ctx.arc(-W * 0.03, -H * 0.02, 6, 0, Math.PI * 2);
      ctx.arc(W * 0.04, H * 0.04, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 2.4;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.moveTo(-W * 0.03, -H * 0.02);
      ctx.quadraticCurveTo(0, -H * 0.06, W * 0.04, H * 0.04);
      ctx.stroke();
      ctx.restore();

      // Kraft paper collage ground strip
      ctx.fillStyle = '#C7B293';
      ctx.fillRect(0, groundY, W, H - groundY);
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(0, groundY, W, 3);
      break;
    }

    case 'yt_doodle_board': {
      // Whiteboard / Hand-Drawn Sketch Notebook for Science, Finance & Languages
      ctx.fillStyle = '#FCFBF7';
      ctx.fillRect(0, 0, W, H);

      // Subtle engineering millimeter notebook grid
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.11)';
      ctx.lineWidth = 1;
      const cell = Math.max(26, Math.round(W / 36));
      for (let gx = 0; gx < W; gx += cell) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
      }
      for (let gy = 0; gy < H; gy += cell) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
      }

      // Red double margin notebook line
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.35)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(W * 0.065, 0);
      ctx.lineTo(W * 0.065, H);
      ctx.stroke();

      // Animated corner doodle flourishes (stars, curly arrow, sketchy ground line)
      const wobble = Math.sin(elapsedSec * 2.4) * 2.5;
      ctx.strokeStyle = 'rgba(37, 99, 235, 0.32)';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      // Left top doodle spiral
      ctx.beginPath();
      for (let a = 0; a < Math.PI * 5; a += 0.25) {
        const rr = a * 2.2;
        const sx = W * 0.11 + Math.cos(a) * rr;
        const sy = H * 0.15 + Math.sin(a) * rr + wobble * 0.4;
        if (a === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.stroke();

      // Right doodle star + wavy underline
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.55)';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? 18 : 7;
        const ang = (i * Math.PI) / 5 + elapsedSec * 0.4;
        const sx = W * 0.9 + Math.cos(ang) * rad;
        const sy = H * 0.16 + Math.sin(ang) * rad;
        if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.closePath();
      ctx.stroke();

      // Sketchy double-drawn horizon line
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.38)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(W * 0.05, groundY);
      ctx.quadraticCurveTo(W * 0.5, groundY + 4, W * 0.95, groundY - 2);
      ctx.stroke();
      break;
    }

    case 'yt_comic_halftone': {
      // Motion Comics: Deep Midnight Crimson/Indigo Comic Page with Ben-Day Halftone & Panel Borders
      const sky = ctx.createRadialGradient(W * 0.5, H * 0.42, 20, W * 0.5, H * 0.48, Math.max(W, H) * 0.72);
      sky.addColorStop(0, '#312E81');
      sky.addColorStop(0.55, '#1E1B4B');
      sky.addColorStop(1, '#09090B');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Bold comic radial burst rays
      ctx.save();
      ctx.translate(W * 0.5, H * 0.46);
      const rayCount = 18;
      for (let i = 0; i < rayCount; i++) {
        const a0 = (i * Math.PI * 2) / rayCount + elapsedSec * 0.08;
        const a1 = a0 + Math.PI / (rayCount * 1.4);
        ctx.fillStyle = i % 2 === 0 ? 'rgba(250, 204, 21, 0.07)' : 'rgba(239, 68, 68, 0.05)';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a0) * W, Math.sin(a0) * W);
        ctx.lineTo(Math.cos(a1) * W, Math.sin(a1) * W);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Comic halftone corner dots
      ctx.fillStyle = 'rgba(250, 204, 21, 0.2)';
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 10; c++) {
          const rad = Math.max(1.2, 4.8 - r * 0.65);
          ctx.beginPath();
          ctx.arc(W * 0.04 + c * 16, H * 0.06 + r * 14, rad, 0, Math.PI * 2);
          ctx.arc(W * 0.96 - c * 16, H * 0.06 + r * 14, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Comic panel outer ink gutter & frame
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = 4;
      ctx.strokeRect(14, 14, W - 28, H - 28);
      ctx.strokeStyle = '#09090B';
      ctx.lineWidth = 8;
      ctx.strokeRect(8, 8, W - 16, H - 16);

      // Dramatic dark ink ground
      ctx.fillStyle = '#09090B';
      ctx.fillRect(0, groundY, W, H - groundY);
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(0, groundY, W, 4);
      break;
    }

    case 'yt_collage_dark_news': {
      ctx.fillStyle = '#111827';
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(255,255,255,0.04)';
      const st = Math.max(26, Math.round(W / 32));
      for (let gx = 0; gx < W; gx += st) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
      for (let gy = 0; gy < H; gy += st) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }
      const cards = [
        { x: 0.13, y: 0.24, w: 0.17, h: 0.22, rot: -0.07 },
        { x: 0.87, y: 0.22, w: 0.18, h: 0.24, rot: 0.06 },
        { x: 0.24, y: 0.62, w: 0.12, h: 0.16, rot: 0.05 },
      ];
      cards.forEach((c) => {
        ctx.save();
        ctx.translate(W * c.x, H * c.y);
        ctx.rotate(c.rot);
        ctx.fillStyle = '#E5E7EB';
        ctx.fillRect((-W * c.w) / 2, (-H * c.h) / 2, W * c.w, H * c.h);
        ctx.fillStyle = '#374151';
        ctx.fillRect((-W * c.w) / 2 + 10, (-H * c.h) / 2 + 10, W * c.w - 20, H * c.h * 0.52);
        ctx.fillStyle = '#EF4444';
        ctx.beginPath();
        ctx.arc(0, (-H * c.h) / 2 + 6, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      ctx.strokeStyle = '#EF4444';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(W * 0.13, H * 0.15);
      ctx.quadraticCurveTo(W * 0.5, H * 0.06 + Math.sin(elapsedSec * 1.4) * 5, W * 0.87, H * 0.14);
      ctx.stroke();
      ctx.fillStyle = '#0B1120';
      ctx.fillRect(0, groundY, W, H - groundY);
      ctx.fillStyle = '#EF4444';
      ctx.fillRect(0, groundY, W, 3);
      break;
    }

    case 'yt_collage_map_atlas': {
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, '#E3D7B9');
      g.addColorStop(1, '#C5B187');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(87,83,78,0.22)';
      ctx.lineWidth = 1;
      for (let i = 1; i < 10; i++) {
        ctx.beginPath(); ctx.moveTo((W / 10) * i, 0); ctx.lineTo((W / 10) * i, H); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, (H / 6) * i); ctx.lineTo(W, (H / 6) * i); ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(120,53,15,0.28)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(W * 0.84, H * 0.25, Math.min(W, H) * 0.14, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#B91C1C';
      ctx.setLineDash([8, 6]);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(W * 0.1, H * 0.65);
      ctx.bezierCurveTo(W * 0.35, H * 0.18, W * 0.62, H * 0.56, W * 0.88, H * 0.22);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#A8946D';
      ctx.fillRect(0, groundY, W, H - groundY);
      break;
    }

    case 'yt_collage_blueprint_paper': {
      ctx.fillStyle = '#075985';
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(186,230,253,0.16)';
      const gs = Math.max(22, Math.round(W / 38));
      for (let gx = 0; gx < W; gx += gs) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
      for (let gy = 0; gy < H; gy += gs) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }
      ctx.save();
      ctx.translate(W * 0.16, H * 0.26);
      ctx.rotate(-0.08);
      ctx.fillStyle = '#FEF9C3';
      ctx.fillRect(-W * 0.1, -H * 0.12, W * 0.2, H * 0.24);
      ctx.fillStyle = 'rgba(250,204,21,0.7)';
      ctx.fillRect(-30, -H * 0.12 - 7, 60, 14);
      ctx.restore();
      ctx.fillStyle = '#082F49';
      ctx.fillRect(0, groundY, W, H - groundY);
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(0, groundY, W, 3);
      break;
    }

    case 'yt_collage_magazine_pop': {
      ctx.fillStyle = '#FEF3C7';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#E11D48';
      ctx.fillRect(0, 0, W * 0.24, H * 0.56);
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(W * 0.78, H * 0.08, W * 0.22, H * 0.44);
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(W * 0.18, H * 0.58, Math.min(W, H) * 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#111827';
      ctx.fillRect(0, groundY, W, H - groundY);
      ctx.fillStyle = '#E11D48';
      ctx.fillRect(0, groundY, W, 5);
      break;
    }

    case 'yt_collage_polaroid_wall': {
      ctx.fillStyle = '#D6B894';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(120,53,15,0.08)';
      for (let i = 0; i < 60; i++) {
        ctx.fillRect((i * 97) % W, (i * 53) % H, 3, 3);
      }
      [{ x: 0.14, y: 0.25, r: -0.09 }, { x: 0.85, y: 0.26, r: 0.08 }, { x: 0.5, y: 0.18, r: -0.02 }].forEach((p, idx) => {
        ctx.save();
        ctx.translate(W * p.x, H * p.y);
        ctx.rotate(p.r);
        ctx.fillStyle = '#FFFFFF';
        ctx.shadowColor = 'rgba(0,0,0,0.18)';
        ctx.shadowBlur = 10;
        ctx.fillRect(-56, -66, 112, 132);
        ctx.shadowColor = 'transparent';
        ctx.fillStyle = idx === 0 ? '#60A5FA' : idx === 1 ? '#34D399' : '#F472B6';
        ctx.fillRect(-46, -54, 92, 86);
        ctx.fillStyle = 'rgba(250,204,21,0.75)';
        ctx.fillRect(-26, -72, 52, 14);
        ctx.restore();
      });
      ctx.fillStyle = '#92400E';
      ctx.fillRect(0, groundY, W, H - groundY);
      break;
    }

    case 'yt_doodle_chalkboard': {
      const ch = ctx.createLinearGradient(0, 0, W, H);
      ch.addColorStop(0, '#14532D');
      ch.addColorStop(0.5, '#166534');
      ch.addColorStop(1, '#0F3D21');
      ctx.fillStyle = ch;
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.arc(W * (0.15 + i * 0.14), H * (0.2 + (i % 2) * 0.18), 60, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(253,224,71,0.5)';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(18, 18, W - 36, H - 36);
      ctx.fillStyle = '#78350F';
      ctx.fillRect(0, groundY + 18, W, H - groundY);
      ctx.strokeStyle = 'rgba(255,255,255,0.55)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(W * 0.05, groundY);
      ctx.lineTo(W * 0.95, groundY);
      ctx.stroke();
      break;
    }

    case 'yt_doodle_kraft_sketch': {
      ctx.fillStyle = '#C8A981';
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(41,37,36,0.12)';
      ctx.lineWidth = 1.2;
      for (let gy = 30; gy < H; gy += 36) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(255,255,255,0.6)';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(W * 0.14, H * 0.2, 26, 0, Math.PI * 2);
      ctx.arc(W * 0.86, H * 0.22, 18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#292524';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(W * 0.05, groundY);
      ctx.lineTo(W * 0.95, groundY);
      ctx.stroke();
      break;
    }

    case 'yt_doodle_dot_journal': {
      ctx.fillStyle = '#F8FAFC';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(100,116,139,0.28)';
      const sp = 28;
      for (let gx = sp; gx < W; gx += sp) {
        for (let gy = sp; gy < H; gy += sp) {
          ctx.beginPath(); ctx.arc(gx, gy, 1.6, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.fillStyle = 'rgba(167,139,250,0.24)';
      ctx.fillRect(W * 0.06, H * 0.08, W * 0.22, 24);
      ctx.fillStyle = 'rgba(253,224,71,0.34)';
      ctx.fillRect(W * 0.72, H * 0.12, W * 0.22, 22);
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(W * 0.05, groundY);
      ctx.lineTo(W * 0.95, groundY);
      ctx.stroke();
      break;
    }

    case 'yt_doodle_blueprint_ink': {
      ctx.fillStyle = '#172554';
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(147,197,253,0.16)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < W; gx += 30) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
      for (let gy = 0; gy < H; gy += 30) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }
      ctx.strokeStyle = 'rgba(224,242,254,0.42)';
      ctx.lineWidth = 2;
      ctx.strokeRect(20, 20, W - 40, H - 40);
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(W * 0.05, groundY);
      ctx.lineTo(W * 0.95, groundY);
      ctx.stroke();
      break;
    }

    case 'yt_doodle_sticky_wall': {
      ctx.fillStyle = '#F1F5F9';
      ctx.fillRect(0, 0, W, H);
      const notes = [
        { x: 0.12, y: 0.18, c: '#FEF08A', r: -0.06 },
        { x: 0.25, y: 0.24, c: '#BBF7D0', r: 0.05 },
        { x: 0.82, y: 0.18, c: '#FBCFE8', r: 0.07 },
        { x: 0.89, y: 0.34, c: '#BAE6FD', r: -0.05 },
      ];
      notes.forEach((n) => {
        ctx.save();
        ctx.translate(W * n.x, H * n.y);
        ctx.rotate(n.r);
        ctx.fillStyle = n.c;
        ctx.shadowColor = 'rgba(15,23,42,0.14)';
        ctx.shadowBlur = 8;
        ctx.fillRect(-38, -38, 76, 76);
        ctx.restore();
      });
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(W * 0.04, groundY);
      ctx.lineTo(W * 0.96, groundY);
      ctx.stroke();
      break;
    }

    case 'yt_comic_noir_rain': {
      const ng = ctx.createLinearGradient(0, 0, 0, H);
      ng.addColorStop(0, '#09090B');
      ng.addColorStop(0.65, '#1F2937');
      ng.addColorStop(1, '#09090B');
      ctx.fillStyle = ng;
      ctx.fillRect(0, 0, W, H);
      // Spotlight cone
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.beginPath();
      ctx.moveTo(W * 0.5, 0);
      ctx.lineTo(W * 0.22, H);
      ctx.lineTo(W * 0.78, H);
      ctx.closePath();
      ctx.fill();
      // Rain streaks
      ctx.strokeStyle = 'rgba(226,232,240,0.28)';
      ctx.lineWidth = 1.5;
      const offset = (elapsedSec * 220) % H;
      for (let i = 0; i < 48; i++) {
        const rx = ((i * 73) % W);
        const ry = ((i * 59 + offset) % H);
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 10, ry + 26);
        ctx.stroke();
      }
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 5;
      ctx.strokeRect(10, 10, W - 20, H - 20);
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, groundY, W, H - groundY);
      break;
    }

    case 'yt_comic_cyber_neon': {
      const cg = ctx.createLinearGradient(0, 0, W, H);
      cg.addColorStop(0, '#1E1B4B');
      cg.addColorStop(0.55, '#4C1D95');
      cg.addColorStop(1, '#0F172A');
      ctx.fillStyle = cg;
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(34,211,238,0.25)';
      ctx.lineWidth = 1.6;
      for (let i = 0; i < 10; i++) {
        ctx.beginPath();
        ctx.moveTo((W / 10) * i, groundY);
        ctx.lineTo(W * 0.5 + ((i - 5) * W * 0.19), H);
        ctx.stroke();
      }
      ctx.strokeStyle = '#22D3EE';
      ctx.lineWidth = 4;
      ctx.strokeRect(12, 12, W - 24, H - 24);
      ctx.fillStyle = '#EC4899';
      ctx.fillRect(0, groundY, W, 4);
      break;
    }

    case 'yt_comic_action_gold': {
      const gg = ctx.createRadialGradient(W * 0.5, H * 0.44, 10, W * 0.5, H * 0.44, W * 0.65);
      gg.addColorStop(0, '#FEF08A');
      gg.addColorStop(0.55, '#F59E0B');
      gg.addColorStop(1, '#EA580C');
      ctx.fillStyle = gg;
      ctx.fillRect(0, 0, W, H);
      ctx.save();
      ctx.translate(W * 0.5, H * 0.45);
      for (let i = 0; i < 20; i++) {
        const a0 = (i * Math.PI * 2) / 20 + elapsedSec * 0.12;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.24)' : 'rgba(220,38,38,0.16)';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a0) * W, Math.sin(a0) * W);
        ctx.lineTo(Math.cos(a0 + 0.11) * W, Math.sin(a0 + 0.11) * W);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
      ctx.strokeStyle = '#09090B';
      ctx.lineWidth = 8;
      ctx.strokeRect(8, 8, W - 16, H - 16);
      ctx.fillStyle = '#18181B';
      ctx.fillRect(0, groundY, W, H - groundY);
      break;
    }

    case 'yt_comic_desert_dusk': {
      const dg = ctx.createLinearGradient(0, 0, 0, groundY);
      dg.addColorStop(0, '#7C2D12');
      dg.addColorStop(0.55, '#EA580C');
      dg.addColorStop(1, '#FDBA74');
      ctx.fillStyle = dg;
      ctx.fillRect(0, 0, W, groundY);
      ctx.fillStyle = '#FEF3C7';
      ctx.beginPath();
      ctx.arc(W * 0.5, groundY - H * 0.16, Math.min(W, H) * 0.13, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#431407';
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(W * 0.16, groundY - H * 0.16);
      ctx.lineTo(W * 0.3, groundY - H * 0.08);
      ctx.lineTo(W * 0.72, groundY - H * 0.1);
      ctx.lineTo(W * 0.86, groundY - H * 0.2);
      ctx.lineTo(W, groundY);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#1C1917';
      ctx.fillRect(0, groundY, W, H - groundY);
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = 4;
      ctx.strokeRect(12, 12, W - 24, H - 24);
      break;
    }

    case 'yt_comic_retro_pop': {
      ctx.fillStyle = '#38BDF8';
      ctx.fillRect(0, 0, W * 0.5, H);
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(W * 0.5, 0, W * 0.5, H);
      ctx.fillStyle = 'rgba(239,68,68,0.22)';
      for (let gx = 18; gx < W; gx += 26) {
        for (let gy = 18; gy < groundY; gy += 26) {
          ctx.beginPath(); ctx.arc(gx, gy, 3.2, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.strokeStyle = '#09090B';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(W * 0.5, 0);
      ctx.lineTo(W * 0.5, groundY);
      ctx.stroke();
      ctx.strokeRect(8, 8, W - 16, H - 16);
      ctx.fillStyle = '#EF4444';
      ctx.fillRect(0, groundY, W, H - groundY);
      ctx.fillStyle = '#09090B';
      ctx.fillRect(0, groundY, W, 5);
      break;
    }

    case 'yt_kinetic_stage': {
      // Kinetic Typography: High-Contrast Editorial Color Blocking + Beat Rhythm Grid
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, '#09090B');
      bg.addColorStop(0.55, '#18181B');
      bg.addColorStop(1, '#0F172A');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Animated rhythmic equalizer / beat bars subtly along top & bottom wings
      const barCount = 24;
      const bw = W / barCount;
      for (let i = 0; i < barCount; i++) {
        const amp = 0.25 + 0.75 * Math.abs(Math.sin(elapsedSec * 4.2 + i * 0.55));
        const bh = H * 0.08 * amp;
        ctx.fillStyle = i % 3 === 0 ? 'rgba(14, 165, 233, 0.22)' : 'rgba(255, 255, 255, 0.05)';
        ctx.fillRect(i * bw + 4, H - bh, bw - 8, bh);
      }

      // Bold Bauhaus framing accent arcs
      ctx.strokeStyle = 'rgba(14, 165, 233, 0.35)';
      ctx.lineWidth = 2;
      ctx.strokeRect(W * 0.035, H * 0.05, W * 0.93, H * 0.9);
      ctx.fillStyle = '#0EA5E9';
      ctx.fillRect(W * 0.035, H * 0.05, 42, 6);
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(W * 0.965 - 42, H * 0.95 - 6, 42, 6);
      break;
    }

    case 'yt_action_3d_grid': {
      // 3D Action / Roblox Style Hook: Bright Vibrant Sky to Perspective Voxel Neon Grid Floor
      const sky = ctx.createLinearGradient(0, 0, 0, groundY);
      sky.addColorStop(0, '#0369A1');
      sky.addColorStop(0.55, '#0EA5E9');
      sky.addColorStop(1, '#BAE6FD');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, groundY);

      // Stylized blocky voxel clouds & distant Roblox towers
      const scroll = (elapsedSec * 24) % (W + 200);
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      for (let c = 0; c < 3; c++) {
        const cx = ((c * W * 0.38 + scroll) % (W + 200)) - 100;
        const cy = H * (0.14 + (c % 2) * 0.08);
        ctx.fillRect(cx - 42, cy, 84, 22);
        ctx.fillRect(cx - 24, cy - 14, 48, 16);
      }

      // Flanking 3D colorful voxel arena towers on far left/right
      const pillars = [
        { x: 0.04, w: 0.07, h: 0.34, col: '#F97316' },
        { x: 0.12, w: 0.05, h: 0.24, col: '#2563EB' },
        { x: 0.83, w: 0.05, h: 0.26, col: '#10B981' },
        { x: 0.89, w: 0.07, h: 0.36, col: '#E11D48' },
      ];
      for (const p of pillars) {
        const px = p.x * W;
        const pw = p.w * W;
        const ph = p.h * H;
        ctx.fillStyle = p.col;
        ctx.fillRect(px, groundY - ph, pw, ph);
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.fillRect(px + 4, groundY - ph + 4, pw * 0.35, ph - 8);
        ctx.fillStyle = 'rgba(15,23,42,0.24)';
        ctx.fillRect(px + pw * 0.72, groundY - ph, pw * 0.28, ph);
      }

      // Perspective 3D checkered voxel floor deck
      const floorG = ctx.createLinearGradient(0, groundY, 0, H);
      floorG.addColorStop(0, '#1E293B');
      floorG.addColorStop(1, '#09090B');
      ctx.fillStyle = floorG;
      ctx.fillRect(0, groundY, W, H - groundY);

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
      ctx.lineWidth = 1.6;
      const vx = W * 0.5;
      for (let i = -8; i <= 8; i++) {
        ctx.beginPath();
        ctx.moveTo(vx + i * (W * 0.04), groundY);
        ctx.lineTo(vx + i * (W * 0.16), H);
        ctx.stroke();
      }
      ctx.fillStyle = '#F97316';
      ctx.fillRect(0, groundY, W, 4);
      break;
    }
  }
  ctx.restore();
}

export function drawExtraStudioBackdrop(
  ctx: CanvasRenderingContext2D,
  bgId: string,
  W: number,
  H: number,
  elapsedSec: number
): boolean {
  if (isPixar2DBackground(bgId)) {
    drawPixar2DBackdrop(ctx, bgId, W, H, elapsedSec);
    return true;
  }
  if (isGhibliBackground(bgId)) {
    drawGhibli2DBackdrop(ctx, bgId, W, H, elapsedSec);
    return true;
  }
  if (isOpusBackground(bgId)) {
    drawOpusMotionBackdrop(ctx, bgId, W, H, elapsedSec);
    return true;
  }
  if (isStickman3DBackground(bgId)) {
    drawStickman3DBackdrop(ctx, bgId, W, H, elapsedSec);
    return true;
  }
  if (isLegoBackground(bgId)) {
    drawLegoBackdrop(ctx, bgId, W, H, elapsedSec);
    return true;
  }
  if (isJournalistBackground(bgId)) {
    drawJournalistBackdrop(ctx, bgId, W, H, elapsedSec);
    return true;
  }
  if (isSonnetStyleBackground(bgId)) {
    drawSonnetStyleBackdrop(ctx, bgId, W, H, elapsedSec);
    return true;
  }
  return false;
}

// ============================================================================
// SHARED CULTURAL OUTFIT + HAIR + PROP HELPERS FOR PIXAR 2D & GHIBLI 2D
// ============================================================================
function drawHairBackLayer(
  ctx: CanvasRenderingContext2D,
  style: CharacterHairStyle,
  color: string,
  outline: string,
  r: number,
  dir: number,
  s: number,
  timeSec: number,
  isGhibli: boolean
) {
  if (style === 'bald') return;
  const wind = isGhibli ? Math.sin(timeSec * 3.2) * 3.8 * s : Math.sin(timeSec * 2.1) * 1.4 * s;
  ctx.save();
  const baseGrad = ctx.createRadialGradient(-r * 0.2, -r * 0.4, r * 0.1, 0, r * 0.3, r * 1.9);
  baseGrad.addColorStop(0, shadeHex(color, 0.18));
  baseGrad.addColorStop(0.55, color);
  baseGrad.addColorStop(1, shadeHex(color, -0.32));
  ctx.fillStyle = isGhibli ? color : baseGrad;
  ctx.strokeStyle = outline;
  ctx.lineWidth = Math.max(1.2, 1.8 * s);
  ctx.lineJoin = 'round';

  if (style === 'long_flowing') {
    ctx.beginPath();
    ctx.moveTo(-r * 1.08, -r * 0.2);
    ctx.quadraticCurveTo(-r * 1.28 - wind * 0.5, r * 0.85, -r * 0.96 + wind, r * 1.88);
    ctx.quadraticCurveTo(0, r * 2.06, r * 0.96 + wind, r * 1.88);
    ctx.quadraticCurveTo(r * 1.28 + wind * 0.5, r * 0.85, r * 1.08, -r * 0.2);
    ctx.closePath();
    ctx.fill();
    if (isGhibli) ctx.stroke();
  } else if (style === 'twin_braids') {
    for (const side of [-1, 1]) {
      for (let b = 0; b < 3; b++) {
        const bx = side * r * (0.98 - b * 0.04) + wind * (b * 0.25);
        const by = r * (0.55 + b * 0.42);
        if (!isGhibli) {
          const cg = ctx.createRadialGradient(bx - 1.5 * s, by - 2 * s, 1 * s, bx, by, 6.5 * s);
          cg.addColorStop(0, shadeHex(color, 0.28));
          cg.addColorStop(0.6, color);
          cg.addColorStop(1, shadeHex(color, -0.3));
          ctx.fillStyle = cg;
        }
        ctx.beginPath();
        ctx.ellipse(bx, by, 5.5 * s, 6.4 * s, 0, 0, Math.PI * 2);
        ctx.fill();
        if (isGhibli) ctx.stroke();
      }
    }
  } else if (style === 'ponytail') {
    ctx.beginPath();
    ctx.ellipse(-dir * r * 1.15 - wind * 0.5, r * 0.12, 8.8 * s, 16.5 * s, dir * 0.45, 0, Math.PI * 2);
    ctx.fill();
    if (isGhibli) ctx.stroke();
  } else if (!isGhibli && style === 'curly_puff') {
    // Rich back depth curls framing neck/ears (Pixar tousled curly hair like Collages 2 & 3!)
    const backCurls = [
      [-0.95, -0.1, 0.36],
      [0.95, -0.1, 0.36],
      [-0.82, 0.25, 0.32],
      [0.82, 0.25, 0.32],
    ];
    for (const [px, py, pr] of backCurls) {
      const cx = px * r;
      const cy = py * r;
      const cr = pr * r;
      const cg = ctx.createRadialGradient(cx, cy - cr * 0.2, cr * 0.1, cx, cy, cr);
      cg.addColorStop(0, shadeHex(color, 0.12));
      cg.addColorStop(1, shadeHex(color, -0.38));
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(cx, cy, cr, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawHairFrontLayer(
  ctx: CanvasRenderingContext2D,
  style: CharacterHairStyle,
  color: string,
  outline: string,
  r: number,
  dir: number,
  s: number,
  timeSec: number,
  isGhibli: boolean
) {
  if (style === 'bald') return;
  const wind = isGhibli ? Math.sin(timeSec * 3.4) * 2.6 * s : 0;
  ctx.save();
  ctx.strokeStyle = outline;
  ctx.lineWidth = Math.max(1.2, 1.8 * s);
  ctx.lineJoin = 'round';

  const drawVolumetricCurl = (cx: number, cy: number, rad: number, highlightBoost = 0.26) => {
    if (isGhibli) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      return;
    }
    const cg = ctx.createRadialGradient(cx - rad * 0.28, cy - rad * 0.32, rad * 0.08, cx, cy, rad);
    cg.addColorStop(0, shadeHex(color, highlightBoost));
    cg.addColorStop(0.55, color);
    cg.addColorStop(1, shadeHex(color, -0.34));
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.fill();
    // Silky Pixar hair strand highlight arc
    ctx.strokeStyle = `rgba(255, 248, 225, 0.26)`;
    ctx.lineWidth = Math.max(1.0, 1.5 * s);
    ctx.beginPath();
    ctx.arc(cx, cy, rad * 0.68, Math.PI * 1.15, Math.PI * 1.75);
    ctx.stroke();
  };

  if (style === 'curly_puff') {
    // Signature Pixar tousled multi-curl crown matching the animated boy in Collage 2 & 3!
    const puffs = [
      [-0.86, -0.44, 0.44, 0.18],
      [-0.56, -0.82, 0.5, 0.24],
      [-0.1, -0.98, 0.55, 0.3],
      [0.42, -0.9, 0.5, 0.28],
      [0.82, -0.52, 0.44, 0.22],
      // Soft forehead curls tumbling onto brow
      [-0.42 + dir * 0.06, -0.54, 0.32, 0.25],
      [0.06 + dir * 0.08, -0.58, 0.34, 0.32],
      [0.46 + dir * 0.06, -0.5, 0.3, 0.24],
    ];
    for (const [px, py, pr, boost] of puffs) {
      drawVolumetricCurl(px * r, py * r, pr * r, boost);
    }
  } else if (style === 'spiky_youth') {
    if (!isGhibli) {
      // Sculpted Pixar tousled wavy locks with soft volume & silky specular highlights
      const crownGrad = ctx.createRadialGradient(-r * 0.2, -r * 0.9, r * 0.1, 0, -r * 0.4, r * 1.3);
      crownGrad.addColorStop(0, shadeHex(color, 0.3));
      crownGrad.addColorStop(0.55, color);
      crownGrad.addColorStop(1, shadeHex(color, -0.3));
      ctx.fillStyle = crownGrad;
    } else {
      ctx.fillStyle = color;
    }
    ctx.beginPath();
    ctx.moveTo(-r * 1.06, -r * 0.18);
    ctx.quadraticCurveTo(-r * 1.12, -r * 1.12, -r * 0.25, -r * 1.2);
    ctx.quadraticCurveTo(-r * 0.08 + wind, -r * 1.44, r * 0.18, -r * 1.18);
    ctx.quadraticCurveTo(r * 0.52 + wind, -r * 1.36, r * 0.72, -r * 1.02);
    ctx.quadraticCurveTo(r * 1.15, -r * 0.72, r * 1.04, -r * 0.16);
    ctx.quadraticCurveTo(r * 0.45, -r * 0.54, 0, -r * 0.38);
    ctx.quadraticCurveTo(-r * 0.55, -r * 0.56, -r * 1.06, -r * 0.18);
    ctx.closePath();
    ctx.fill();
    if (isGhibli) ctx.stroke();
  } else if (style === 'bob_cut') {
    const cg = ctx.createRadialGradient(-r * 0.25, -r * 0.65, r * 0.15, 0, -r * 0.2, r * 1.3);
    cg.addColorStop(0, shadeHex(color, 0.28));
    cg.addColorStop(0.55, color);
    cg.addColorStop(1, shadeHex(color, -0.28));
    ctx.fillStyle = isGhibli ? color : cg;
    ctx.beginPath();
    ctx.arc(0, -r * 0.16, r * 1.12, Math.PI * 0.88, Math.PI * 2.12);
    ctx.lineTo(r * 1.14, r * 0.5);
    ctx.quadraticCurveTo(r * 0.82, r * 0.2, r * 0.68, -r * 0.38);
    ctx.quadraticCurveTo(0, -r * 0.52, -r * 0.68, -r * 0.38);
    ctx.quadraticCurveTo(-r * 0.82, r * 0.2, -r * 1.14, r * 0.5);
    ctx.closePath();
    ctx.fill();
    if (isGhibli) ctx.stroke();
  } else {
    const cg = ctx.createRadialGradient(-r * 0.2, -r * 0.7, r * 0.15, 0, -r * 0.25, r * 1.2);
    cg.addColorStop(0, shadeHex(color, 0.26));
    cg.addColorStop(0.58, color);
    cg.addColorStop(1, shadeHex(color, -0.3));
    ctx.fillStyle = isGhibli ? color : cg;
    ctx.beginPath();
    ctx.arc(0, -r * 0.14, r * 1.07, Math.PI * 0.94, Math.PI * 2.06);
    ctx.quadraticCurveTo(r * 0.58, -r * 0.55, dir * r * 0.18 + wind * 0.5, -r * 0.36);
    ctx.quadraticCurveTo(-r * 0.52, -r * 0.58, -r * 1.03, -r * 0.18);
    ctx.closePath();
    ctx.fill();
    if (isGhibli) ctx.stroke();
  }

  // Silky specular hair halo ribbon
  ctx.fillStyle = isGhibli ? 'rgba(255, 250, 235, 0.2)' : 'rgba(255, 250, 235, 0.28)';
  ctx.beginPath();
  ctx.ellipse(-r * 0.16, -r * 0.78, r * 0.45, r * 0.13, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawStyledExpressiveFace(
  ctx: CanvasRenderingContext2D,
  mode: 'pixar_2d' | 'ghibli_2d',
  mood: StickmanMood,
  look: CharacterLookSpec,
  outline: string,
  params: { s: number; dir: number; speaking: boolean; blinking: boolean; timeSec: number; headR: number }
) {
  const { s, dir, speaking, blinking, timeSec, headR } = params;
  const isGhibli = mode === 'ghibli_2d';
  const ox = dir * 3.8 * s;
  const eyeY = -1.4 * s;
  const eyeSpread = isGhibli ? 7.4 * s : 8.1 * s;
  const lx = ox - eyeSpread;
  const rx = ox + eyeSpread;
  const featureLine = isGhibli ? outline : shadeHex(look.skinTone, -0.62);

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Subsurface cheek warmth + subtle Pixar blush gradient
  const blushAlpha = mood === 'loving' || mood === 'happy' || mood === 'excited' ? 0.38 : 0.24;
  for (const cx of [lx - 2.6 * s, rx + 2.6 * s]) {
    if (isGhibli) {
      ctx.fillStyle = `rgba(244, 114, 132, ${blushAlpha})`;
      ctx.beginPath();
      ctx.ellipse(cx, eyeY + 7.2 * s, 4.8 * s, 2.5 * s, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const bg = ctx.createRadialGradient(cx, eyeY + 7.2 * s, 0.5 * s, cx, eyeY + 7.2 * s, 5.6 * s);
      bg.addColorStop(0, `rgba(244, 98, 114, ${blushAlpha})`);
      bg.addColorStop(1, 'rgba(244, 98, 114, 0)');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(cx, eyeY + 7.2 * s, 5.6 * s, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Soft Pixar freckles across nose & cheeks (like Collages 2 & 3!)
  if (!isGhibli) {
    ctx.fillStyle = 'rgba(146, 64, 14, 0.26)';
    const freckles = [
      [-6.8, 5.4], [-9.2, 6.2], [-7.8, 7.2],
      [6.8, 5.4], [9.2, 6.2], [7.8, 7.2],
    ];
    for (const [fx, fy] of freckles) {
      ctx.beginPath();
      ctx.arc(ox + fx * s, eyeY + fy * s, 0.62 * s, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Volumetric 3D Pixar sculpted button nose vs Ghibli delicate anime line
  if (isGhibli) {
    ctx.strokeStyle = 'rgba(62, 39, 35, 0.58)';
    ctx.lineWidth = Math.max(1.2, 1.6 * s);
    ctx.beginPath();
    ctx.moveTo(ox + dir * 0.4 * s, eyeY + 2.6 * s);
    ctx.quadraticCurveTo(ox + dir * 2.4 * s, eyeY + 5.0 * s, ox + dir * 0.3 * s, eyeY + 5.8 * s);
    ctx.stroke();
  } else {
    const nx = ox + dir * 1.1 * s;
    const ny = eyeY + 4.9 * s;
    const noseGrad = ctx.createRadialGradient(nx - 0.7 * s, ny - 0.9 * s, 0.3 * s, nx, ny, 3.4 * s);
    noseGrad.addColorStop(0, shadeHex(look.skinTone, 0.24));
    noseGrad.addColorStop(0.55, shadeHex(look.skinTone, -0.08));
    noseGrad.addColorStop(1, shadeHex(look.skinTone, -0.26));
    ctx.fillStyle = noseGrad;
    ctx.beginPath();
    ctx.ellipse(nx, ny, 3.2 * s, 2.2 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 252, 244, 0.48)';
    ctx.beginPath();
    ctx.ellipse(nx - 0.3 * s, ny - 0.9 * s, 1.3 * s, 0.75 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // ---- GLOSSY VOLUMETRIC PIXAR / GHIBLI EYES ----
  const drawSingleEye = (cx: number) => {
    if (blinking || mood === 'sleepy') {
      ctx.strokeStyle = featureLine;
      ctx.lineWidth = Math.max(1.7, 2.5 * s);
      ctx.beginPath();
      ctx.arc(cx, eyeY + 1 * s, 4.7 * s, 0.25, Math.PI - 0.25);
      ctx.stroke();
      return;
    }
    if (mood === 'grateful' || mood === 'loving') {
      ctx.strokeStyle = featureLine;
      ctx.lineWidth = Math.max(1.7, 2.6 * s);
      ctx.beginPath();
      ctx.arc(cx, eyeY + 2 * s, 4.7 * s, Math.PI + 0.3, Math.PI * 2 - 0.3);
      ctx.stroke();
      return;
    }
    if (mood === 'crying') {
      ctx.strokeStyle = featureLine;
      ctx.lineWidth = Math.max(1.7, 2.5 * s);
      ctx.beginPath();
      ctx.arc(cx, eyeY + 2.5 * s, 4.4 * s, Math.PI + 0.35, Math.PI * 2 - 0.35);
      ctx.stroke();
      ctx.fillStyle = '#38BDF8';
      const drop = ((timeSec * 1.7) % 1) * 11 * s;
      ctx.beginPath();
      ctx.ellipse(cx, eyeY + 4.5 * s + drop, 2.0 * s, 3.2 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      return;
    }

    const eyeRx = (isGhibli ? 4.4 : 5.5) * s;
    const eyeRy = (mood === 'shocked' || mood === 'scared' ? 6.4 : mood === 'suspicious' ? 3.2 : isGhibli ? 4.9 : 5.9) * s;

    if (!isGhibli) {
      // Soft orbital eye-socket crease above eyelid
      ctx.strokeStyle = shadeHex(look.skinTone, -0.2);
      ctx.lineWidth = Math.max(1.0, 1.3 * s);
      ctx.beginPath();
      ctx.ellipse(cx, eyeY - 1.2 * s, eyeRx * 0.95, eyeRy * 1.05, 0, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    }

    // Spherical shaded Sclera
    if (isGhibli) {
      ctx.fillStyle = '#FFFDF9';
    } else {
      const scleraGrad = ctx.createRadialGradient(cx, eyeY - 0.6 * s, eyeRx * 0.25, cx, eyeY, eyeRx * 1.15);
      scleraGrad.addColorStop(0, '#FFFFFF');
      scleraGrad.addColorStop(0.75, '#F8FAFC');
      scleraGrad.addColorStop(1, '#CBD5E1');
      ctx.fillStyle = scleraGrad;
    }
    ctx.beginPath();
    ctx.ellipse(cx, eyeY, eyeRx, eyeRy, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cx, eyeY, eyeRx, eyeRy, 0, 0, Math.PI * 2);
    ctx.clip();

    // Rich glossy multi-stop Pixar Iris
    const irisR = (mood === 'shocked' || mood === 'scared' ? 2.9 : isGhibli ? 3.4 : 3.95) * s;
    const ix = cx + dir * 0.7 * s;
    const iy = eyeY + 0.3 * s;
    if (isGhibli) {
      ctx.fillStyle = look.eyeColor;
      ctx.beginPath();
      ctx.arc(ix, iy, irisR, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = shadeHex(look.eyeColor, 0.25);
      ctx.beginPath();
      ctx.arc(ix, iy + irisR * 0.22, irisR * 0.72, 0.15, Math.PI - 0.15);
      ctx.fill();
    } else {
      // Deep outer limbal ring
      ctx.fillStyle = shadeHex(look.eyeColor, -0.45);
      ctx.beginPath();
      ctx.arc(ix, iy, irisR, 0, Math.PI * 2);
      ctx.fill();
      // Multi-stop radiant iris interior
      const irisGrad = ctx.createRadialGradient(ix, iy + irisR * 0.28, irisR * 0.1, ix, iy, irisR * 0.92);
      irisGrad.addColorStop(0, shadeHex(look.eyeColor, 0.42));
      irisGrad.addColorStop(0.55, look.eyeColor);
      irisGrad.addColorStop(1, shadeHex(look.eyeColor, -0.35));
      ctx.fillStyle = irisGrad;
      ctx.beginPath();
      ctx.arc(ix, iy, irisR * 0.88, 0, Math.PI * 2);
      ctx.fill();
    }

    // Crisp dark pupil
    ctx.fillStyle = '#09090B';
    ctx.beginPath();
    ctx.arc(ix + dir * 0.1 * s, iy, irisR * (isGhibli ? 0.5 : 0.48), 0, Math.PI * 2);
    ctx.fill();

    // Soft curved upper eyelid cast shadow
    ctx.fillStyle = isGhibli ? 'rgba(71, 85, 105, 0.18)' : 'rgba(15, 23, 42, 0.24)';
    ctx.fillRect(cx - eyeRx - 1, eyeY - eyeRy, eyeRx * 2 + 2, eyeRy * (isGhibli ? 0.42 : 0.36));
    ctx.restore();

    // Luminous Pixar dual catchlights (crisp curved highlight + warm bounce dot)
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(cx + dir * 0.7 * s - 1.3 * s, eyeY - 1.45 * s, 1.45 * s, 1.15 * s, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx + dir * 0.7 * s + 1.35 * s, eyeY + 1.35 * s, 0.65 * s, 0, Math.PI * 2);
    ctx.fill();

    // Sculpted upper lash rim
    ctx.strokeStyle = isGhibli ? featureLine : '#1E1B18';
    ctx.lineWidth = Math.max(1.6, (isGhibli ? 2.2 : 2.35) * s);
    ctx.beginPath();
    ctx.ellipse(cx, eyeY, eyeRx, eyeRy, 0, Math.PI * 1.04, Math.PI * 1.96);
    ctx.stroke();

    if (mood === 'sad') {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.85)';
      ctx.beginPath();
      ctx.ellipse(cx + 2 * s, eyeY + 4.4 * s, 1.4 * s, 2.2 * s, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  drawSingleEye(lx);
  drawSingleEye(rx);

  // ---- EXPRESSIVE EYEBROWS ----
  ctx.strokeStyle = look.hairStyle === 'bald' ? featureLine : shadeHex(look.hairColor, -0.15);
  ctx.lineWidth = Math.max(1.8, (isGhibli ? 1.9 : 2.9) * s);
  const browBaseY = eyeY - 8.2 * s;
  if (mood === 'angry' || mood === 'determined' || mood === 'urgent') {
    const tilt = mood === 'angry' || mood === 'urgent' ? 2.8 * s : 1.8 * s;
    ctx.beginPath();
    ctx.moveTo(lx - 4.2 * s, browBaseY - tilt);
    ctx.lineTo(lx + 3.6 * s, browBaseY + tilt * 0.7);
    ctx.moveTo(rx + 4.2 * s, browBaseY - tilt);
    ctx.lineTo(rx - 3.6 * s, browBaseY + tilt * 0.7);
    ctx.stroke();
  } else if (mood === 'sad' || mood === 'crying' || mood === 'worried') {
    ctx.beginPath();
    ctx.moveTo(lx - 4.2 * s, browBaseY + 1.5 * s);
    ctx.lineTo(lx + 3.6 * s, browBaseY - 2.2 * s);
    ctx.moveTo(rx + 4.2 * s, browBaseY + 1.5 * s);
    ctx.lineTo(rx - 3.6 * s, browBaseY - 2.2 * s);
    ctx.stroke();
  } else {
    const lift = mood === 'shocked' || mood === 'scared' ? -2.4 * s : 0;
    ctx.beginPath();
    ctx.arc(lx, browBaseY + 2.2 * s + lift, 4.7 * s, Math.PI + 0.42, Math.PI * 2 - 0.42);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(rx, browBaseY + 2.2 * s + lift, 4.7 * s, Math.PI + 0.42, Math.PI * 2 - 0.42);
    ctx.stroke();
  }

  // ---- MOUTH (Warm Pixar 2D / Ghibli sculpted mouth) ----
  const mY = Math.min(headR * 0.56, 10.6 * s);
  const talkOpen = speaking ? Math.abs(Math.sin(timeSec * 10.5)) * 4.1 * s : 0;
  ctx.strokeStyle = isGhibli ? featureLine : shadeHex(look.skinTone, -0.52);
  ctx.lineWidth = Math.max(1.4, 1.9 * s);

  if (speaking && talkOpen > 1.2 * s) {
    // Painted open D-mouth with soft upper teeth gleam & warm tongue
    ctx.save();
    ctx.fillStyle = '#7F1D1D';
    ctx.beginPath();
    ctx.ellipse(ox, mY, 4.8 * s, talkOpen * 0.85, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.clip();
    ctx.fillStyle = '#FFFDF7';
    ctx.fillRect(ox - 4.5 * s, mY - talkOpen * 0.9, 9 * s, talkOpen * 0.42);
    ctx.fillStyle = '#FB7185';
    ctx.beginPath();
    ctx.ellipse(ox, mY + talkOpen * 0.55, 3.2 * s, 1.6 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = shadeHex(look.skinTone, -0.45);
    ctx.lineWidth = Math.max(1.1, 1.4 * s);
    ctx.beginPath();
    ctx.ellipse(ox, mY, 4.8 * s, talkOpen * 0.85, 0, 0, Math.PI * 2);
    ctx.stroke();
  } else if (mood === 'happy' || mood === 'excited' || mood === 'loving') {
    ctx.fillStyle = '#FFFDF7';
    ctx.beginPath();
    ctx.moveTo(ox - 5.2 * s, mY - 1.2 * s);
    ctx.quadraticCurveTo(ox, mY - 0.6 * s, ox + 5.2 * s, mY - 1.2 * s);
    ctx.quadraticCurveTo(ox, mY + 5.4 * s, ox - 5.2 * s, mY - 1.2 * s);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (mood === 'calm' || mood === 'grateful' || mood === 'proud') {
    ctx.beginPath();
    ctx.arc(ox, mY - 4.2 * s, 5.2 * s, 0.55, Math.PI - 0.55);
    ctx.stroke();
  } else if (mood === 'sad' || mood === 'crying' || mood === 'angry' || mood === 'urgent') {
    ctx.beginPath();
    ctx.arc(ox, mY + 5.6 * s, 5.2 * s, Math.PI + 0.35, Math.PI * 2 - 0.35);
    ctx.stroke();
  } else if (mood === 'shocked') {
    ctx.fillStyle = '#7F1D1D';
    ctx.beginPath();
    ctx.ellipse(ox, mY + 0.5 * s, 3.2 * s, 4.2 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (mood === 'worried' || mood === 'scared') {
    ctx.beginPath();
    ctx.moveTo(ox - 4.8 * s, mY + 0.6 * s);
    ctx.quadraticCurveTo(ox, mY - 1.8 * s, ox + 4.8 * s, mY + 0.8 * s);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(ox - 4.2 * s, mY);
    ctx.quadraticCurveTo(ox, mY + 1.0 * s, ox + 4.2 * s, mY);
    ctx.stroke();
  }

  ctx.restore();
}

interface OutfitVisualPalette {
  torsoColor: string;
  sleeveColor: string;
  cuffColor?: string;
  pantsColor: string;
  flaredSleeve: boolean;
  shortSleeve?: boolean;
  longRobe?: boolean;
  trimColor: string;
}

function resolveOutfitVisualPalette(
  outfit: StickmanOutfitId | undefined,
  look: CharacterLookSpec,
  accentColor: string
): OutfitVisualPalette {
  switch (outfit) {
    case 'gulf':
      return {
        torsoColor: '#FAF7F0',
        sleeveColor: '#FAF7F0',
        cuffColor: '#E8DEC8',
        pantsColor: '#1E293B',
        flaredSleeve: false,
        longRobe: true,
        trimColor: '#D97706',
      };
    case 'gulf_abaya':
      return {
        torsoColor: '#252336',
        sleeveColor: '#252336',
        cuffColor: accentColor || '#F59E0B',
        pantsColor: '#1C1B29',
        flaredSleeve: true,
        longRobe: true,
        trimColor: accentColor || '#F59E0B',
      };
    case 'european_suit':
      return {
        torsoColor: '#233147',
        sleeveColor: '#233147',
        cuffColor: '#FFFDF7',
        pantsColor: '#1D293B',
        flaredSleeve: false,
        longRobe: false,
        trimColor: accentColor || '#DC2626',
      };
    case 'european_historic': {
      const coat = accentColor || '#4C1D95';
      return {
        torsoColor: coat,
        sleeveColor: coat,
        cuffColor: '#FAF5EC',
        pantsColor: '#2B2118',
        flaredSleeve: true,
        longRobe: true,
        trimColor: '#FACC15',
      };
    }
    case 'chinese_hanfu': {
      const silk = accentColor || '#C83E37';
      return {
        torsoColor: silk,
        sleeveColor: silk,
        cuffColor: '#FEF7DF',
        pantsColor: '#7C2D12',
        flaredSleeve: true,
        longRobe: true,
        trimColor: '#FACC15',
      };
    }
    case 'chinese_qipao': {
      const silk = accentColor || '#BE123C';
      return {
        torsoColor: silk,
        sleeveColor: silk,
        cuffColor: '#FACC15',
        pantsColor: '#1E293B',
        flaredSleeve: false,
        shortSleeve: true,
        longRobe: true,
        trimColor: '#FACC15',
      };
    }
    case 'african_dashiki': {
      const fabric = accentColor || '#D95D24';
      return {
        torsoColor: fabric,
        sleeveColor: fabric,
        cuffColor: '#FACC15',
        pantsColor: '#292524',
        flaredSleeve: true,
        shortSleeve: true,
        longRobe: false,
        trimColor: '#FACC15',
      };
    }
    case 'african_robe': {
      const robe = accentColor || '#0D7A5F';
      return {
        torsoColor: robe,
        sleeveColor: robe,
        cuffColor: '#FACC15',
        pantsColor: '#1E293B',
        flaredSleeve: true,
        longRobe: true,
        trimColor: '#FACC15',
      };
    }
    default:
      return {
        torsoColor: look.topColor,
        sleeveColor: look.topColor,
        cuffColor: shadeHex(look.topColor, 0.22),
        pantsColor: look.bottomColor,
        flaredSleeve: false,
        longRobe: false,
        trimColor: '#FFFDF7',
      };
  }
}

function drawStyledOutfitTorso(
  ctx: CanvasRenderingContext2D,
  mode: 'pixar_2d' | 'ghibli_2d',
  outfit: StickmanOutfitId | undefined,
  palette: OutfitVisualPalette,
  pose: StudioPoseLike,
  s: number,
  inkOutline: string | undefined,
  outlineW: number
) {
  const isGhibli = mode === 'ghibli_2d';
  const sh = pose.shoulder;
  const hp = pose.hip;
  const midY = (pose.lKnee.y + pose.rKnee.y) * 0.5;
  const hemY = palette.longRobe ? Math.max(hp.y + 40 * s, midY + 12 * s) : hp.y + 9 * s;
  const shHalf = (isGhibli ? 13.5 : 15.2) * s;
  const hemHalf = palette.longRobe ? (isGhibli ? 17.5 : 19.5) * s : (isGhibli ? 12.2 : 13.6) * s;
  const d = pose.dir;

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Main tailored garment body (curved shoulders, natural waist/drape!)
  const torsoGrad = ctx.createRadialGradient(
    sh.x + d * shHalf * 0.35,
    sh.y + 8 * s,
    3 * s,
    hp.x,
    (sh.y + hemY) * 0.55,
    Math.max(shHalf, (hemY - sh.y) * 0.85)
  );
  torsoGrad.addColorStop(0, shadeHex(palette.torsoColor, 0.24));
  torsoGrad.addColorStop(0.55, palette.torsoColor);
  torsoGrad.addColorStop(1, shadeHex(palette.torsoColor, -0.24));
  ctx.fillStyle = isGhibli ? palette.torsoColor : torsoGrad;
  ctx.beginPath();
  ctx.moveTo(sh.x - shHalf, sh.y + 3 * s);
  ctx.quadraticCurveTo(sh.x, sh.y - 4 * s, sh.x + shHalf, sh.y + 3 * s);
  ctx.quadraticCurveTo(
    (sh.x + hp.x) * 0.5 + hemHalf * 0.92,
    (sh.y + hemY) * 0.52,
    hp.x + hemHalf,
    hemY
  );
  ctx.quadraticCurveTo(hp.x, hemY + 5 * s, hp.x - hemHalf, hemY);
  ctx.quadraticCurveTo(
    (sh.x + hp.x) * 0.5 - hemHalf * 0.92,
    (sh.y + hemY) * 0.52,
    sh.x - shHalf,
    sh.y + 3 * s
  );
  ctx.closePath();
  ctx.fill();

  // Warm/cool cel shading & fabric drape fold inside torso clip
  ctx.save();
  ctx.clip();
  ctx.fillStyle = isGhibli ? 'rgba(30, 20, 18, 0.14)' : 'rgba(30, 27, 75, 0.14)';
  const backSide = d > 0 ? -1 : 1;
  ctx.beginPath();
  ctx.moveTo(sh.x + backSide * shHalf * 0.25, sh.y - 4 * s);
  ctx.lineTo(sh.x + backSide * shHalf * 1.2, sh.y - 4 * s);
  ctx.lineTo(hp.x + backSide * hemHalf * 1.2, hemY + 6 * s);
  ctx.lineTo(hp.x + backSide * hemHalf * 0.15, hemY + 6 * s);
  ctx.closePath();
  ctx.fill();

  // Sunlit front shoulder & chest rim highlight
  ctx.fillStyle = 'rgba(255, 250, 232, 0.28)';
  ctx.beginPath();
  ctx.ellipse(sh.x + d * shHalf * 0.55, sh.y + 8 * s, 5.5 * s, 12.5 * s, d * 0.2, 0, Math.PI * 2);
  ctx.fill();

  // Soft vertical fold strokes on long robes
  if (palette.longRobe) {
    ctx.strokeStyle = shadeHex(palette.torsoColor, -0.2);
    ctx.lineWidth = Math.max(1.0, 1.4 * s);
    ctx.beginPath();
    ctx.moveTo(hp.x - 4 * s, hp.y + 6 * s);
    ctx.lineTo(hp.x - 6 * s, hemY - 2 * s);
    ctx.moveTo(hp.x + 5 * s, hp.y + 7 * s);
    ctx.lineTo(hp.x + 7 * s, hemY - 2 * s);
    ctx.stroke();
  }
  ctx.restore();

  if (inkOutline) {
    ctx.strokeStyle = inkOutline;
    ctx.lineWidth = outlineW;
    ctx.stroke();
  } else {
    ctx.strokeStyle = shadeHex(palette.torsoColor, -0.24);
    ctx.lineWidth = Math.max(0.8, 1.0 * s);
    ctx.stroke();
  }

  // ---- OUTFIT-SPECIFIC COLLARS, HOODIES, BELTS & EMBROIDERY ----
  switch (outfit) {
    case 'gulf': {
      // Crisp Saudi/Gulf collar stand + subtle gold chest placket + tassel
      ctx.fillStyle = '#EFE9DC';
      ctx.fillRect(sh.x - 5.2 * s, sh.y - 3 * s, 10.4 * s, 5 * s);
      ctx.strokeStyle = '#C7922E';
      ctx.lineWidth = Math.max(1.5, 2.2 * s);
      ctx.beginPath();
      ctx.moveTo(sh.x, sh.y + 2 * s);
      ctx.lineTo(sh.x + (hp.x - sh.x) * 0.55, sh.y + 24 * s);
      ctx.stroke();
      ctx.fillStyle = '#C7922E';
      ctx.beginPath();
      ctx.arc(sh.x, sh.y + 2 * s, 1.8 * s, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'gulf_abaya': {
      // Ornate golden embroidery placket & hem trim
      ctx.strokeStyle = palette.trimColor;
      ctx.lineWidth = Math.max(1.4, 2.0 * s);
      ctx.beginPath();
      ctx.moveTo(sh.x, sh.y + 1 * s);
      ctx.lineTo(hp.x, hemY + 2 * s);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(hp.x - hemHalf * 0.88, hemY - 2 * s);
      ctx.quadraticCurveTo(hp.x, hemY + 3 * s, hp.x + hemHalf * 0.88, hemY - 2 * s);
      ctx.stroke();
      break;
    }
    case 'european_suit': {
      ctx.fillStyle = '#FFFDF9';
      ctx.beginPath();
      ctx.moveTo(sh.x - 6 * s, sh.y + 1 * s);
      ctx.lineTo(sh.x + 6 * s, sh.y + 1 * s);
      ctx.lineTo(sh.x + (hp.x - sh.x) * 0.45, sh.y + 26 * s);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = palette.trimColor;
      ctx.beginPath();
      ctx.moveTo(sh.x - 2.3 * s, sh.y + 4 * s);
      ctx.lineTo(sh.x + 2.3 * s, sh.y + 4 * s);
      ctx.lineTo(sh.x + (hp.x - sh.x) * 0.4, sh.y + 25 * s);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = shadeHex(palette.torsoColor, -0.3);
      ctx.lineWidth = Math.max(1.2, 1.8 * s);
      ctx.beginPath();
      ctx.moveTo(sh.x - 8 * s, sh.y + 2 * s);
      ctx.lineTo(sh.x - 2 * s, sh.y + 24 * s);
      ctx.moveTo(sh.x + 8 * s, sh.y + 2 * s);
      ctx.lineTo(sh.x + 2 * s, sh.y + 24 * s);
      ctx.stroke();
      break;
    }
    case 'european_historic': {
      ctx.fillStyle = '#FAF5EC';
      ctx.beginPath();
      ctx.ellipse(sh.x, sh.y + 3 * s, 9.5 * s, 4.5 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(hp.x - hemHalf * 0.65, hp.y - 4 * s, hemHalf * 1.3, 5.5 * s);
      for (let b = 0; b < 3; b++) {
        ctx.beginPath();
        ctx.arc(sh.x + d * 2.5 * s, sh.y + (11 + b * 7) * s, 1.6 * s, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'chinese_hanfu': {
      ctx.strokeStyle = '#FEF08A';
      ctx.lineWidth = Math.max(2, 3.0 * s);
      ctx.beginPath();
      ctx.moveTo(sh.x - 8 * s, sh.y + 1 * s);
      ctx.lineTo(sh.x + 7 * d * s, sh.y + 23 * s);
      ctx.moveTo(sh.x + 8 * s, sh.y + 1 * s);
      ctx.lineTo(sh.x - 5 * d * s, sh.y + 18 * s);
      ctx.stroke();
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(hp.x - hemHalf * 0.66, hp.y - 8 * s, hemHalf * 1.32, 8 * s);
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(hp.x + d * 2 * s, hp.y, 4 * s, 20 * s);
      break;
    }
    case 'chinese_qipao': {
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(sh.x - 6.2 * s, sh.y - 2.5 * s, 12.4 * s, 5 * s);
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = Math.max(1.4, 2.0 * s);
      ctx.beginPath();
      ctx.moveTo(sh.x, sh.y + 3 * s);
      ctx.quadraticCurveTo(sh.x + 9 * d * s, sh.y + 10 * s, sh.x + 8 * d * s, sh.y + 22 * s);
      ctx.stroke();
      break;
    }
    case 'african_dashiki': {
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = Math.max(2, 2.8 * s);
      ctx.beginPath();
      ctx.moveTo(sh.x - 9 * s, sh.y + 2 * s);
      ctx.lineTo(sh.x, sh.y + 24 * s);
      ctx.lineTo(sh.x + 9 * s, sh.y + 2 * s);
      ctx.stroke();
      ctx.fillStyle = '#FEF08A';
      for (const ox of [-9, 0, 9]) {
        ctx.beginPath();
        ctx.arc(hp.x + ox * s, hp.y + 4 * s, 2.2 * s, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'african_robe': {
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(sh.x - 3.8 * s, sh.y + 2 * s, 7.6 * s, hemY - sh.y - 3 * s);
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(sh.x - 3.8 * s, hp.y - 6 * s, 7.6 * s, 7 * s);
      ctx.fillStyle = '#15803D';
      ctx.fillRect(sh.x - 3.8 * s, hp.y + 6 * s, 7.6 * s, 6 * s);
      break;
    }
    default: {
      if (isGhibli) {
        ctx.fillStyle = '#FFFDF7';
        ctx.beginPath();
        ctx.moveTo(sh.x - 5.5 * s, sh.y);
        ctx.lineTo(sh.x, sh.y + 7.5 * s);
        ctx.lineTo(sh.x + 5.5 * s, sh.y);
        ctx.closePath();
        ctx.fill();
      } else {
        // Pixar plush hoodie collar cowl + drawstrings + kangaroo pocket seam (matching Collage 2 & 3!)
        ctx.fillStyle = shadeHex(palette.torsoColor, -0.18);
        ctx.beginPath();
        ctx.ellipse(sh.x, sh.y + 2.5 * s, 9.5 * s, 4.4 * s, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFDF9';
        ctx.beginPath();
        ctx.ellipse(sh.x, sh.y + 1.2 * s, 5.2 * s, 2.6 * s, 0, 0, Math.PI);
        ctx.fill();
        // Hoodie drawstrings
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.88)';
        ctx.lineWidth = Math.max(1.2, 1.5 * s);
        ctx.beginPath();
        ctx.moveTo(sh.x - 2.6 * s, sh.y + 4 * s);
        ctx.lineTo(sh.x - 3.1 * s, sh.y + 16 * s);
        ctx.moveTo(sh.x + 2.6 * s, sh.y + 4 * s);
        ctx.lineTo(sh.x + 3.1 * s, sh.y + 16 * s);
        ctx.stroke();
        // Kangaroo pocket stitching + ribbed hem
        ctx.fillStyle = shadeHex(palette.torsoColor, -0.15);
        ctx.beginPath();
        ctx.roundRect(hp.x - 8.5 * s, hp.y - 6 * s, 17 * s, 10 * s, 3 * s);
        ctx.fill();
        ctx.fillRect(hp.x - hemHalf * 0.96, hemY - 3.5 * s, hemHalf * 1.92, 4 * s);
      }
      break;
    }
  }
  ctx.restore();
}

function drawStyledOutfitHeadgear(
  ctx: CanvasRenderingContext2D,
  mode: 'pixar_2d' | 'ghibli_2d',
  outfit: StickmanOutfitId | undefined,
  r: number,
  s: number,
  accentColor: string,
  skinTone: string,
  inkOutline: string | undefined,
  layer: 'back' | 'front'
) {
  if (!outfit || outfit === 'none') return;
  const isGhibli = mode === 'ghibli_2d';
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  switch (outfit) {
    case 'gulf': {
      if (layer === 'back') {
        ctx.fillStyle = '#ECE8DE';
        ctx.beginPath();
        ctx.moveTo(-r * 1.14, -r * 0.1);
        ctx.quadraticCurveTo(-r * 1.35, r * 0.72, -r * 1.24, r * 1.38);
        ctx.quadraticCurveTo(0, r * 1.22, r * 1.24, r * 1.38);
        ctx.quadraticCurveTo(r * 1.35, r * 0.72, r * 1.14, -r * 0.1);
        ctx.closePath();
        ctx.fill();
      } else {
        const ghGrad = ctx.createRadialGradient(-r * 0.25, -r * 0.7, r * 0.1, 0, -r * 0.3, r * 1.3);
        ghGrad.addColorStop(0, '#FFFFFF');
        ghGrad.addColorStop(0.65, '#FAF8F3');
        ghGrad.addColorStop(1, '#DDD6C7');
        ctx.fillStyle = isGhibli ? '#FAF8F3' : ghGrad;
        ctx.beginPath();
        ctx.moveTo(-r * 1.16, -r * 0.14);
        ctx.quadraticCurveTo(-r * 1.1, -r * 1.16, 0, -r * 1.16);
        ctx.quadraticCurveTo(r * 1.1, -r * 1.16, r * 1.16, -r * 0.14);
        ctx.lineTo(r * 1.24, r * 0.96);
        ctx.lineTo(r * 0.9, r * 0.84);
        ctx.quadraticCurveTo(r * 0.95, -r * 0.16, r * 0.85, -r * 0.42);
        ctx.quadraticCurveTo(0, -r * 0.78, -r * 0.85, -r * 0.42);
        ctx.quadraticCurveTo(-r * 0.95, -r * 0.16, -r * 0.9, r * 0.84);
        ctx.lineTo(-r * 1.24, r * 0.96);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = isGhibli && inkOutline ? inkOutline : '#D8D1C4';
        ctx.lineWidth = Math.max(1.0, 1.4 * s);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
        ctx.lineWidth = Math.max(1.0, 1.6 * s);
        ctx.beginPath();
        ctx.arc(0, -r * 0.2, r * 0.92, Math.PI * 1.18, Math.PI * 1.82);
        ctx.stroke();

        ctx.strokeStyle = '#18181B';
        ctx.lineWidth = Math.max(2.6, 4.4 * s);
        ctx.beginPath();
        ctx.moveTo(-r * 0.96, -r * 0.68);
        ctx.quadraticCurveTo(0, -r * 0.92, r * 0.96, -r * 0.68);
        ctx.stroke();
        ctx.strokeStyle = '#3F3F46';
        ctx.lineWidth = Math.max(1.0, 1.3 * s);
        ctx.beginPath();
        ctx.moveTo(-r * 0.88, -r * 0.72);
        ctx.quadraticCurveTo(0, -r * 0.94, r * 0.88, -r * 0.72);
        ctx.stroke();
      }
      break;
    }
    case 'gulf_abaya': {
      // Sculpted volumetric purple/royal hijab & abaya drape (matching the hijabi girl in Collage 2!)
      const hijabMain = accentColor && accentColor !== '#F59E0B' && accentColor !== '#B45309' ? accentColor : '#6D4C91';
      if (layer === 'back') {
        ctx.fillStyle = shadeHex(hijabMain, -0.22);
        ctx.beginPath();
        ctx.arc(0, -r * 0.05, r * 1.18, Math.PI * 0.8, Math.PI * 2.2);
        ctx.lineTo(r * 1.24, r * 1.26);
        ctx.lineTo(-r * 1.24, r * 1.26);
        ctx.closePath();
        ctx.fill();
      } else {
        const hjGrad = ctx.createRadialGradient(-r * 0.25, -r * 0.65, r * 0.1, 0, 0, r * 1.3);
        hjGrad.addColorStop(0, shadeHex(hijabMain, 0.25));
        hjGrad.addColorStop(0.6, hijabMain);
        hjGrad.addColorStop(1, shadeHex(hijabMain, -0.32));
        ctx.fillStyle = isGhibli ? '#2D2A42' : hjGrad;
        ctx.beginPath();
        ctx.arc(0, -r * 0.05, r * 1.16, Math.PI * 0.88, Math.PI * 2.12);
        ctx.quadraticCurveTo(r * 1.16, r * 0.9, r * 0.85, r * 1.02);
        ctx.quadraticCurveTo(0, r * 1.12, -r * 0.85, r * 1.02);
        ctx.quadraticCurveTo(-r * 1.16, r * 0.9, -r * 1.16, -r * 0.05);
        ctx.moveTo(r * 0.84, r * 0.06);
        ctx.ellipse(0, r * 0.06, r * 0.84, r * 0.86, 0, 0, Math.PI * 2, true);
        ctx.fill('evenodd');

        ctx.strokeStyle = isGhibli ? accentColor || '#F59E0B' : shadeHex(hijabMain, 0.35);
        ctx.lineWidth = Math.max(1.2, 1.8 * s);
        ctx.beginPath();
        ctx.ellipse(0, r * 0.06, r * 0.84, r * 0.86, 0, Math.PI * 0.95, Math.PI * 2.05);
        ctx.stroke();
        void skinTone;
      }
      break;
    }
    case 'european_historic': {
      if (layer === 'front') {
        ctx.fillStyle = '#1E293B';
        ctx.beginPath();
        ctx.moveTo(-r * 1.32, -r * 0.56);
        ctx.quadraticCurveTo(0, -r * 1.48, r * 1.32, -r * 0.56);
        ctx.quadraticCurveTo(0, -r * 0.72, -r * 1.32, -r * 0.56);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FACC15';
        ctx.lineWidth = Math.max(1.4, 2.0 * s);
        ctx.stroke();
      }
      break;
    }
    case 'chinese_hanfu': {
      if (layer === 'front') {
        ctx.fillStyle = '#18181B';
        ctx.beginPath();
        ctx.arc(0, -r * 1.02, r * 0.42, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FACC15';
        ctx.lineWidth = Math.max(2, 2.6 * s);
        ctx.beginPath();
        ctx.moveTo(-r * 0.76, -r * 1.08);
        ctx.lineTo(r * 0.76, -r * 0.98);
        ctx.stroke();
      }
      break;
    }
    case 'chinese_qipao': {
      if (layer === 'front') {
        ctx.fillStyle = '#18181B';
        ctx.beginPath();
        ctx.arc(-r * 0.88, -r * 0.72, r * 0.34, 0, Math.PI * 2);
        ctx.arc(r * 0.88, -r * 0.72, r * 0.34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FACC15';
        ctx.beginPath();
        ctx.arc(-r * 0.88, -r * 0.72, r * 0.14, 0, Math.PI * 2);
        ctx.arc(r * 0.88, -r * 0.72, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'african_dashiki': {
      if (layer === 'front') {
        ctx.fillStyle = accentColor || '#EA580C';
        ctx.beginPath();
        ctx.roundRect(-r * 0.92, -r * 1.18, r * 1.84, r * 0.58, 7 * s);
        ctx.fill();
        ctx.strokeStyle = '#FACC15';
        ctx.lineWidth = Math.max(1.4, 2.0 * s);
        ctx.stroke();
      }
      break;
    }
    case 'african_robe': {
      if (layer === 'front') {
        ctx.fillStyle = '#FACC15';
        ctx.beginPath();
        ctx.ellipse(0, -r * 0.84, r * 1.24, r * 0.54, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = accentColor || '#0D7A5F';
        ctx.lineWidth = Math.max(1.6, 2.2 * s);
        ctx.stroke();
      }
      break;
    }
  }
  ctx.restore();
}

// ============================================================================
// PIXAR 2D & GHIBLI 2D ARTICULATED CHARACTER RENDERERS
// ============================================================================
export function drawStyled2DCharacter(
  ctx: CanvasRenderingContext2D,
  mode: 'pixar_2d' | 'ghibli_2d',
  actor: StyledActorRenderInput,
  pose: StudioPoseLike,
  s: number,
  timeSec: number,
  options?: {
    isGhost?: boolean;
    ghostColor?: string;
    isSelected?: boolean;
    drawOutfitBody?: () => void;
    drawOutfitHeadgear?: () => void;
    drawPropBehind?: () => void;
    drawPropFront?: () => void;
  }
) {
  const isGhibli = mode === 'ghibli_2d';
  const look = resolveCharacterLook(actor, mode);
  const inkOutline = options?.isGhost
    ? options.ghostColor || '#06B6D4'
    : isGhibli
      ? '#2C221E'
      : undefined; // Pixar 2D uses authentic lineless gouache shapes instead of comic black borders!

  const outlineW = Math.max(1.1, (isGhibli ? 1.65 : 0.9) * s);
  const palette = resolveOutfitVisualPalette(actor.outfit, look, actor.accentColor);
  const hasOutfit = Boolean(actor.outfit && actor.outfit !== 'none');

  if (options?.isGhost) {
    // Clean onion-skin silhouette
    const ghostCol = options.ghostColor || '#06B6D4';
    drawTaperedLimb(ctx, pose.hip, pose.lKnee, 10 * s, 8 * s, ghostCol);
    drawTaperedLimb(ctx, pose.lKnee, pose.lFoot, 8 * s, 6 * s, ghostCol);
    drawTaperedLimb(ctx, pose.hip, pose.rKnee, 10 * s, 8 * s, ghostCol);
    drawTaperedLimb(ctx, pose.rKnee, pose.rFoot, 8 * s, 6 * s, ghostCol);
    drawTaperedLimb(ctx, pose.shoulder, pose.hip, 28 * s, 22 * s, ghostCol);
    ctx.fillStyle = ghostCol;
    ctx.beginPath();
    ctx.arc(pose.head.x, pose.head.y, pose.head.r, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  // Props behind body (cape/backpack)
  options?.drawPropBehind?.();

  // Continuous Legs (with subtle hip socket offset so stance feels balanced & anatomical)
  const legW = (isGhibli ? 9.6 : 11.2) * s;
  const ankleW = (isGhibli ? 6.8 : 7.6) * s;
  const lHip = { x: pose.hip.x - pose.dir * 5.2 * s, y: pose.hip.y };
  const rHip = { x: pose.hip.x + pose.dir * 5.2 * s, y: pose.hip.y };
  drawContinuousBentLimb(ctx, lHip, pose.lKnee, pose.lFoot, legW, legW * 0.85, ankleW, shadeHex(palette.pantsColor, -0.08), {
    outline: inkOutline,
    outlineW,
  });
  drawContinuousBentLimb(ctx, rHip, pose.rKnee, pose.rFoot, legW, legW * 0.85, ankleW, palette.pantsColor, {
    outline: inkOutline,
    outlineW,
    rimColor: isGhibli ? undefined : 'rgba(255, 248, 235, 0.16)',
  });

  // Shoes
  drawFootShoe(ctx, pose.lFoot, pose.dir, s, look.shoeColor, inkOutline || '#2B2118', mode);
  drawFootShoe(ctx, pose.rFoot, pose.dir, s, look.shoeColor, inkOutline || '#2B2118', mode);

  // Back Hair OR Back Cultural Headgear Layer (behind shoulders & head)
  ctx.save();
  ctx.translate(pose.head.x, pose.head.y);
  ctx.rotate(deg2rad(pose.head.tilt));
  if (hasOutfit) {
    drawStyledOutfitHeadgear(ctx, mode, actor.outfit, pose.head.r, s, actor.accentColor, look.skinTone, inkOutline, 'back');
  } else {
    drawHairBackLayer(ctx, look.hairStyle, look.hairColor, inkOutline || shadeHex(look.hairColor, -0.25), pose.head.r, pose.dir, s, timeSec, isGhibli);
  }
  ctx.restore();

  // Back Arm — continuous sleeve + cuff + hand with zero elbow gap!
  const sleeveUpperW = (isGhibli ? 9.2 : 10.6) * s;
  const sleeveForearmW = palette.flaredSleeve ? (isGhibli ? 11.4 : 12.6) * s : (isGhibli ? 7.8 : 8.6) * s;
  const drawArticulatedGarmentArm = (
    shPos: { x: number; y: number },
    elPos: { x: number; y: number },
    hdPos: { x: number; y: number },
    isBackArm: boolean
  ) => {
    const armSleeveCol = isBackArm ? shadeHex(palette.sleeveColor, -0.1) : palette.sleeveColor;
    const armSkinCol = isBackArm ? shadeHex(look.skinTone, -0.09) : look.skinTone;
    if (palette.shortSleeve) {
      // Sleeve stops right above/at elbow, forearm is natural skin
      drawContinuousBentLimb(ctx, shPos, elPos, hdPos, 6.4 * s, 5.6 * s, 4.8 * s, armSkinCol, {
        outline: inkOutline,
        outlineW: outlineW * 0.9,
      });
      drawTaperedLimb(
        ctx,
        shPos,
        elPos,
        sleeveUpperW,
        palette.flaredSleeve ? sleeveUpperW * 1.15 : sleeveUpperW * 0.9,
        armSleeveCol,
        inkOutline,
        outlineW * 0.9
      );
    } else {
      // Full garment-matched sleeve covering shoulder -> elbow -> wrist seamlessly!
      drawContinuousBentLimb(ctx, shPos, elPos, hdPos, sleeveUpperW, sleeveUpperW * 0.92, sleeveForearmW, armSleeveCol, {
        outline: inkOutline,
        outlineW,
        flaredCuff: palette.flaredSleeve,
        rimColor: isBackArm || isGhibli ? undefined : 'rgba(255, 248, 225, 0.34)',
      });
      // Crisp shirt/garment wrist cuff accent
      if (palette.cuffColor) {
        ctx.save();
        ctx.fillStyle = palette.cuffColor;
        ctx.beginPath();
        ctx.arc(hdPos.x, hdPos.y, sleeveForearmW * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
    // Soft hand + thumb hint
    ctx.save();
    ctx.fillStyle = armSkinCol;
    if (inkOutline) {
      ctx.strokeStyle = inkOutline;
      ctx.lineWidth = outlineW * 0.8;
    }
    ctx.beginPath();
    ctx.arc(hdPos.x + pose.dir * 2.2 * s, hdPos.y + 0.6 * s, 4.8 * s, 0, Math.PI * 2);
    ctx.fill();
    if (inkOutline) ctx.stroke();
    ctx.restore();
  };

  drawArticulatedGarmentArm(pose.lShoulderPos, pose.lElbow, pose.lHand, true);

  // Tailored 2D Garment Torso (native Pixar 2D / Ghibli 2D — never a plain stickman trapezoid!)
  drawStyledOutfitTorso(ctx, mode, actor.outfit, palette, pose, s, inkOutline, outlineW);

  // Warm neck connector + chin ambient shadow
  drawTaperedLimb(ctx, pose.neck, pose.shoulder, 9.5 * s, 10.5 * s, look.skinTone, inkOutline, outlineW * 0.85);
  ctx.save();
  ctx.fillStyle = shadeHex(look.skinTone, -0.2);
  ctx.beginPath();
  ctx.ellipse(pose.neck.x, pose.neck.y + 2 * s, 5.2 * s, 3.2 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Head Shape (Pixar 2D fuller storybook cheeks & gentle jawline — no flat stickman oval!)
  ctx.save();
  ctx.translate(pose.head.x, pose.head.y);
  ctx.rotate(deg2rad(pose.head.tilt));
  const r = pose.head.r * (isGhibli ? 1.0 : 1.07);

  // Ear + inner warm ear fold
  ctx.fillStyle = look.skinTone;
  ctx.beginPath();
  ctx.ellipse(-pose.dir * (r * 0.94), 2.5 * s, 4.4 * s, 5.8 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  if (inkOutline) {
    ctx.strokeStyle = inkOutline;
    ctx.lineWidth = outlineW * 0.8;
    ctx.stroke();
  }
  ctx.fillStyle = shadeHex(look.skinTone, -0.18);
  ctx.beginPath();
  ctx.ellipse(-pose.dir * (r * 0.92), 2.7 * s, 2.2 * s, 3.2 * s, 0, 0, Math.PI * 2);
  ctx.fill();

  // Head Contour
  ctx.fillStyle = look.skinTone;
  ctx.beginPath();
  if (isGhibli) {
    ctx.moveTo(-r * 0.96, -r * 0.1);
    ctx.arc(0, -r * 0.1, r * 0.96, Math.PI, Math.PI * 2);
    ctx.quadraticCurveTo(r * 0.98, r * 0.65, 0, r * 1.02);
    ctx.quadraticCurveTo(-r * 0.98, r * 0.65, -r * 0.96, -r * 0.1);
  } else {
    // Charming Pixar 2D rounded temple + plush cheeks + soft jaw curve
    ctx.moveTo(-r * 1.0, -r * 0.15);
    ctx.arc(0, -r * 0.15, r * 1.0, Math.PI, Math.PI * 2);
    ctx.bezierCurveTo(r * 1.08, r * 0.45, r * 0.86, r * 0.96, 0, r * 0.98);
    ctx.bezierCurveTo(-r * 0.86, r * 0.96, -r * 1.08, r * 0.45, -r * 1.0, -r * 0.15);
  }
  ctx.closePath();
  ctx.fill();

  if (inkOutline) {
    ctx.strokeStyle = inkOutline;
    ctx.lineWidth = outlineW;
    ctx.stroke();
  } else {
    // Pixar volumetric spherical skin shading + subsurface peach/rose bounce inside head clip
    ctx.save();
    ctx.clip();
    const specG = ctx.createRadialGradient(
      pose.dir * r * 0.3,
      -r * 0.36,
      r * 0.08,
      pose.dir * r * 0.1,
      -r * 0.1,
      r * 0.95
    );
    specG.addColorStop(0, 'rgba(255, 250, 240, 0.34)');
    specG.addColorStop(0.55, 'rgba(255, 250, 240, 0.05)');
    specG.addColorStop(1, 'rgba(120, 53, 15, 0.16)');
    ctx.fillStyle = specG;
    ctx.fillRect(-r * 1.2, -r * 1.2, r * 2.4, r * 2.4);

    // Subtle lower jawline ambient occlusion + warm ear rim
    ctx.fillStyle = shadeHex(look.skinTone, -0.14);
    ctx.beginPath();
    ctx.arc(-pose.dir * r * 0.9, r * 0.18, r * 0.65, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Cultural Headgear OR Sculpted Hair Front Layer (drawn directly inside THIS head frame — NEVER double-translated!)
  if (hasOutfit) {
    drawStyledOutfitHeadgear(ctx, mode, actor.outfit, r, s, actor.accentColor, look.skinTone, inkOutline, 'front');
  } else {
    drawHairFrontLayer(ctx, look.hairStyle, look.hairColor, inkOutline || shadeHex(look.hairColor, -0.25), r, pose.dir, s, timeSec, isGhibli);
  }

  // Expressive Pixar 2D / Ghibli 2D Face
  const blinking = actor.blinkEnabled && (timeSec % 3.6) > 3.45;
  drawStyledExpressiveFace(ctx, mode, actor.mood, look, inkOutline || '#3B2820', {
    s,
    dir: pose.dir,
    speaking: actor.speaking,
    blinking,
    timeSec,
    headR: r,
  });
  ctx.restore();

  // Front Arm (seamless continuous garment sleeve + hand in foreground)
  drawArticulatedGarmentArm(pose.rShoulderPos, pose.rElbow, pose.rHand, false);

  // Foreground props
  options?.drawPropFront?.();

  // Name badge
  if (actor.showLabel && actor.name) {
    ctx.save();
    ctx.font = `700 ${Math.round(13 * s)}px Cairo, system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillStyle = actor.strokeColor || '#1E293B';
    ctx.fillText(actor.name, pose.head.x, pose.head.y - pose.head.r - 22 * s);
    ctx.restore();
  }

  // Clean subtle corner brackets when actor is selected in editor (never during playback/export)
  if (options?.isSelected) {
    ctx.save();
    ctx.strokeStyle = isGhibli ? '#059669' : '#EA580C';
    ctx.lineWidth = 2;
    const x0 = -52 * s;
    const y0 = -176 * s;
    const w = 104 * s;
    const h = 188 * s;
    const br = 12 * s;
    ctx.beginPath();
    ctx.moveTo(x0, y0 + br); ctx.lineTo(x0, y0); ctx.lineTo(x0 + br, y0);
    ctx.moveTo(x0 + w - br, y0); ctx.lineTo(x0 + w, y0); ctx.lineTo(x0 + w, y0 + br);
    ctx.moveTo(x0, y0 + h - br); ctx.lineTo(x0, y0 + h); ctx.lineTo(x0 + br, y0 + h);
    ctx.moveTo(x0 + w - br, y0 + h); ctx.lineTo(x0 + w, y0 + h); ctx.lineTo(x0 + w, y0 + h - br);
    ctx.stroke();
    ctx.restore();
  }
}

// ============================================================================
// STICKMAN 3D GLOSSY FX CHARACTER RENDERER
// ============================================================================
function draw3DCapsuleSegment(
  ctx: CanvasRenderingContext2D,
  a: { x: number; y: number },
  b: { x: number; y: number },
  radius: number,
  baseColor: string,
  rimColor: string
) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  if (len < 0.5) return;
  const nx = -dy / len;
  const ny = dx / len;

  ctx.save();
  const grad = ctx.createLinearGradient(
    (a.x + b.x) * 0.5 - nx * radius,
    (a.y + b.y) * 0.5 - ny * radius,
    (a.x + b.x) * 0.5 + nx * radius,
    (a.y + b.y) * 0.5 + ny * radius
  );
  grad.addColorStop(0, shadeHex(baseColor, -0.38));
  grad.addColorStop(0.28, baseColor);
  grad.addColorStop(0.55, shadeHex(baseColor, 0.34));
  grad.addColorStop(0.75, '#FFFFFF');
  grad.addColorStop(0.88, rimColor);
  grad.addColorStop(1, shadeHex(baseColor, -0.28));

  ctx.strokeStyle = grad;
  ctx.lineWidth = radius * 2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);
  ctx.stroke();

  // Crisp glossy specular streak along cylinder
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.48)';
  ctx.lineWidth = Math.max(1.2, radius * 0.34);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(a.x + nx * radius * 0.32, a.y + ny * radius * 0.32);
  ctx.lineTo(b.x + nx * radius * 0.32, b.y + ny * radius * 0.32);
  ctx.stroke();
  ctx.restore();
}

function drawMetallicJointSphere(
  ctx: CanvasRenderingContext2D,
  p: { x: number; y: number },
  radius: number,
  glowColor: string
) {
  ctx.save();
  const g = ctx.createRadialGradient(p.x - radius * 0.35, p.y - radius * 0.35, radius * 0.1, p.x, p.y, radius);
  g.addColorStop(0, '#FFFFFF');
  g.addColorStop(0.32, shadeHex(glowColor, 0.42));
  g.addColorStop(0.75, glowColor);
  g.addColorStop(1, shadeHex(glowColor, -0.45));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawStickman3DCharacter(
  ctx: CanvasRenderingContext2D,
  actor: StyledActorRenderInput,
  pose: StudioPoseLike,
  s: number,
  timeSec: number,
  options?: {
    isGhost?: boolean;
    ghostColor?: string;
    isSelected?: boolean;
    drawPropBehind?: () => void;
    drawPropFront?: () => void;
  }
) {
  const accent = actor.accentColor || '#38BDF8';
  const bodyCore = actor.topColor || accent;
  const jointColor = shadeHex(accent, 0.25);

  if (options?.isGhost) {
    const gc = options.ghostColor || '#38BDF8';
    draw3DCapsuleSegment(ctx, pose.hip, pose.lKnee, 6 * s, gc, gc);
    draw3DCapsuleSegment(ctx, pose.lKnee, pose.lFoot, 5.5 * s, gc, gc);
    draw3DCapsuleSegment(ctx, pose.hip, pose.rKnee, 6 * s, gc, gc);
    draw3DCapsuleSegment(ctx, pose.rKnee, pose.rFoot, 5.5 * s, gc, gc);
    draw3DCapsuleSegment(ctx, pose.shoulder, pose.hip, 8 * s, gc, gc);
    ctx.fillStyle = gc;
    ctx.beginPath();
    ctx.arc(pose.head.x, pose.head.y, pose.head.r * 1.05, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  // Luminous floor reflection pool + soft contact shadow
  ctx.save();
  const refG = ctx.createRadialGradient(0, 4 * s, 4 * s, 0, 4 * s, 48 * s);
  refG.addColorStop(0, `${accent}66`);
  refG.addColorStop(0.55, `${accent}1E`);
  refG.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = refG;
  ctx.beginPath();
  ctx.ellipse(0, 4 * s, 50 * s, 12 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Animated energy halo ring behind character
  const pulse = 0.5 + 0.5 * Math.sin(timeSec * 3.4);
  ctx.save();
  ctx.strokeStyle = `${accent}66`;
  ctx.lineWidth = 2.2 * s;
  ctx.beginPath();
  ctx.ellipse(pose.shoulder.x, pose.shoulder.y + 8 * s, (46 + pulse * 6) * s, (13 + pulse * 2) * s, -0.22 * pose.dir, 0, Math.PI * 2);
  ctx.stroke();

  // Orbiting glowing micro-sparks
  for (let i = 0; i < 4; i++) {
    const ang = timeSec * (2.2 + i * 0.35) + i * (Math.PI * 0.5);
    const sx = pose.shoulder.x + Math.cos(ang) * (44 + pulse * 6) * s;
    const sy = pose.shoulder.y + Math.sin(ang) * 18 * s + Math.cos(ang) * 8 * s;
    ctx.fillStyle = i % 2 === 0 ? '#FFFFFF' : accent;
    ctx.beginPath();
    ctx.arc(sx, sy, (2.2 + (i % 2) * 1.1) * s, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  options?.drawPropBehind?.();

  // Back leg & back arm with subtle energy shadow depth
  const backCol = shadeHex(bodyCore, -0.28);
  draw3DCapsuleSegment(ctx, pose.hip, pose.lKnee, 6.2 * s, backCol, accent);
  draw3DCapsuleSegment(ctx, pose.lKnee, pose.lFoot, 5.4 * s, backCol, accent);
  draw3DCapsuleSegment(ctx, pose.lShoulderPos, pose.lElbow, 5.2 * s, backCol, accent);
  draw3DCapsuleSegment(ctx, pose.lElbow, pose.lHand, 4.6 * s, backCol, accent);

  // Subtle motion energy arc trail behind active hands
  ctx.save();
  ctx.strokeStyle = `${accent}55`;
  ctx.lineWidth = 3 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(
    pose.rElbow.x,
    pose.rElbow.y,
    Math.hypot(pose.rHand.x - pose.rElbow.x, pose.rHand.y - pose.rElbow.y),
    Math.atan2(pose.rHand.y - pose.rElbow.y, pose.rHand.x - pose.rElbow.x) - 0.55 * pose.dir,
    Math.atan2(pose.rHand.y - pose.rElbow.y, pose.rHand.x - pose.rElbow.x)
  );
  ctx.stroke();
  ctx.restore();

  // Glossy central spine & chest core capsule
  draw3DCapsuleSegment(ctx, pose.shoulder, pose.hip, 8.8 * s, bodyCore, '#FFFFFF');
  // Neon chest reactor badge
  drawMetallicJointSphere(
    ctx,
    { x: (pose.shoulder.x * 0.72 + pose.hip.x * 0.28), y: (pose.shoulder.y * 0.72 + pose.hip.y * 0.28) },
    5.4 * s,
    '#FFFFFF'
  );

  // Front leg & front arm
  draw3DCapsuleSegment(ctx, pose.hip, pose.rKnee, 6.8 * s, bodyCore, '#FFFFFF');
  draw3DCapsuleSegment(ctx, pose.rKnee, pose.rFoot, 5.8 * s, bodyCore, '#FFFFFF');
  draw3DCapsuleSegment(ctx, pose.rShoulderPos, pose.rElbow, 5.6 * s, bodyCore, '#FFFFFF');
  draw3DCapsuleSegment(ctx, pose.rElbow, pose.rHand, 5.0 * s, bodyCore, '#FFFFFF');

  // Metallic/glossy ball joints at shoulders, elbows, hips, knees, hands, feet
  drawMetallicJointSphere(ctx, pose.lShoulderPos, 5.6 * s, jointColor);
  drawMetallicJointSphere(ctx, pose.rShoulderPos, 6.0 * s, jointColor);
  drawMetallicJointSphere(ctx, pose.lElbow, 4.6 * s, jointColor);
  drawMetallicJointSphere(ctx, pose.rElbow, 5.0 * s, jointColor);
  drawMetallicJointSphere(ctx, pose.hip, 6.8 * s, jointColor);
  drawMetallicJointSphere(ctx, pose.lKnee, 5.0 * s, jointColor);
  drawMetallicJointSphere(ctx, pose.rKnee, 5.4 * s, jointColor);
  drawMetallicJointSphere(ctx, pose.lHand, 4.9 * s, accent);
  drawMetallicJointSphere(ctx, pose.rHand, 5.3 * s, accent);
  drawMetallicJointSphere(ctx, pose.lFoot, 5.2 * s, accent);
  drawMetallicJointSphere(ctx, pose.rFoot, 5.6 * s, accent);

  // Volumetric 3D glowing sphere head
  ctx.save();
  ctx.translate(pose.head.x, pose.head.y);
  ctx.rotate(deg2rad(pose.head.tilt));
  const r = pose.head.r * 1.08;

  // Soft outer aura bloom
  const aura = ctx.createRadialGradient(0, 0, r * 0.7, 0, 0, r * 1.65);
  aura.addColorStop(0, `${accent}70`);
  aura.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.65, 0, Math.PI * 2);
  ctx.fill();

  // 3D sphere shading
  const headG = ctx.createRadialGradient(pose.dir * r * 0.25, -r * 0.32, r * 0.08, 0, 0, r);
  headG.addColorStop(0, '#FFFFFF');
  headG.addColorStop(0.28, shadeHex(bodyCore, 0.48));
  headG.addColorStop(0.7, bodyCore);
  headG.addColorStop(1, shadeHex(bodyCore, -0.45));
  ctx.fillStyle = headG;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();

  // Expressive glowing visor eyes & mouth
  const eyeOffX = pose.dir * r * 0.24;
  const eyeY = -r * 0.06;
  const blinking = actor.blinkEnabled && (timeSec % 3.4) > 3.26;
  ctx.fillStyle = '#0F172A';
  ctx.beginPath();
  ctx.ellipse(eyeOffX, eyeY, r * 0.56, r * 0.34, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = actor.mood === 'angry' ? '#FB7185' : actor.mood === 'sad' ? '#60A5FA' : '#67E8F9';
  for (const ex of [-r * 0.22, r * 0.22]) {
    if (blinking) {
      ctx.fillRect(eyeOffX + ex - r * 0.1, eyeY, r * 0.2, 2.2 * s);
    } else {
      ctx.beginPath();
      ctx.ellipse(eyeOffX + ex, eyeY, r * 0.11, actor.mood === 'shocked' ? r * 0.15 : r * 0.12, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  if (actor.speaking) {
    const mh = (3 + 4 * Math.abs(Math.sin(timeSec * 15))) * s;
    ctx.fillStyle = '#E0F2FE';
    ctx.beginPath();
    ctx.ellipse(eyeOffX, r * 0.32, r * 0.18, mh * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  options?.drawPropFront?.();

  if (actor.showLabel && actor.name) {
    ctx.save();
    ctx.font = `700 ${Math.round(13 * s)}px Cairo, system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillStyle = actor.strokeColor || '#F8FAFC';
    ctx.fillText(actor.name, pose.head.x, pose.head.y - pose.head.r - 24 * s);
    ctx.restore();
  }

  if (options?.isSelected) {
    ctx.save();
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 2;
    ctx.strokeRect(-52 * s, -176 * s, 104 * s, 188 * s);
    ctx.restore();
  }
}

// ============================================================================
// LEGO ABS PLASTIC MINIFIGURE RENDERER
// ============================================================================
export function drawLegoMinifigCharacter(
  ctx: CanvasRenderingContext2D,
  actor: StyledActorRenderInput,
  pose: StudioPoseLike,
  s: number,
  timeSec: number,
  options?: {
    isGhost?: boolean;
    ghostColor?: string;
    isSelected?: boolean;
    drawPropBehind?: () => void;
    drawPropFront?: () => void;
  }
) {
  const look = resolveCharacterLook(actor, 'lego_3d');
  const plasticYellow = actor.skinTone || '#FFD500';
  const torsoCol = actor.topColor || actor.accentColor || '#E11D48';
  const legCol = actor.bottomColor || '#0055BF';
  const hairCol = actor.hairColor || '#4A2C1D';
  const ink = 'rgba(15, 23, 42, 0.42)';

  if (options?.isGhost) {
    const gc = options.ghostColor || '#E11D48';
    ctx.fillStyle = gc;
    ctx.fillRect(pose.hip.x - 18 * s, pose.hip.y, 36 * s, 54 * s);
    ctx.fillRect(pose.shoulder.x - 20 * s, pose.shoulder.y, 40 * s, 44 * s);
    ctx.fillRect(pose.head.x - 15 * s, pose.head.y - 17 * s, 30 * s, 34 * s);
    return;
  }

  // Soft grounded stud-plate shadow
  ctx.save();
  ctx.fillStyle = 'rgba(15, 23, 42, 0.24)';
  ctx.beginPath();
  ctx.ellipse(0, 3 * s, 34 * s, 9 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  options?.drawPropBehind?.();

  // Hinged blocky brick legs (authentic flat ABS rectangles with glossy vertical sheen)
  const drawLegoLeg = (hipX: number, foot: { x: number; y: number }, col: string) => {
    const legW = 16.5 * s;
    const legH = Math.max(36 * s, foot.y - pose.hip.y + 2 * s);
    const angle = Math.atan2(foot.x - hipX, Math.max(24 * s, foot.y - pose.hip.y)) * -0.45;
    ctx.save();
    ctx.translate(hipX, pose.hip.y);
    ctx.rotate(angle);
    const lg = ctx.createLinearGradient(-legW * 0.5, 0, legW * 0.5, 0);
    lg.addColorStop(0, shadeHex(col, -0.22));
    lg.addColorStop(0.32, shadeHex(col, 0.14));
    lg.addColorStop(0.6, col);
    lg.addColorStop(1, shadeHex(col, -0.25));
    ctx.fillStyle = lg;
    ctx.fillRect(-legW * 0.5, 0, legW, legH);
    // Specular plastic strip
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fillRect(-legW * 0.24, 3 * s, legW * 0.18, legH - 12 * s);
    // Blocky forward foot toe lip
    ctx.fillStyle = shadeHex(col, 0.08);
    ctx.fillRect(-legW * 0.5, legH - 9 * s, legW + pose.dir * 5 * s, 9 * s);
    ctx.strokeStyle = ink;
    ctx.lineWidth = Math.max(1.1, 1.4 * s);
    ctx.strokeRect(-legW * 0.5, 0, legW, legH);
    ctx.restore();
  };
  drawLegoLeg(pose.hip.x - pose.dir * 9.5 * s, pose.lFoot, shadeHex(legCol, -0.06));
  drawLegoLeg(pose.hip.x + pose.dir * 9.5 * s, pose.rFoot, legCol);

  // Hip pelvis block
  ctx.save();
  ctx.fillStyle = shadeHex(legCol, -0.1);
  ctx.fillRect(pose.hip.x - 19 * s, pose.hip.y - 6 * s, 38 * s, 11 * s);
  ctx.strokeStyle = ink;
  ctx.lineWidth = Math.max(1.1, 1.4 * s);
  ctx.strokeRect(pose.hip.x - 19 * s, pose.hip.y - 6 * s, 38 * s, 11 * s);
  ctx.restore();

  // Tubular arm + iconic C-shaped snap hand
  const drawLegoArm = (sh: { x: number; y: number }, hd: { x: number; y: number }, col: string) => {
    const dx = hd.x - sh.x;
    const dy = hd.y - sh.y;
    const len = Math.max(16 * s, Math.hypot(dx, dy));
    const ang = Math.atan2(dy, dx);
    ctx.save();
    ctx.translate(sh.x, sh.y);
    ctx.rotate(ang);
    const ag = ctx.createLinearGradient(0, -6.5 * s, 0, 6.5 * s);
    ag.addColorStop(0, shadeHex(col, 0.22));
    ag.addColorStop(0.5, col);
    ag.addColorStop(1, shadeHex(col, -0.26));
    ctx.fillStyle = ag;
    ctx.beginPath();
    ctx.roundRect(-4 * s, -6.2 * s, len + 2 * s, 12.4 * s, 5 * s);
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = Math.max(1.0, 1.3 * s);
    ctx.stroke();

    // C-shaped snap hand at end
    ctx.translate(len + 3 * s, 0);
    ctx.strokeStyle = plasticYellow;
    ctx.lineWidth = 4.6 * s;
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.arc(0, 0, 5.8 * s, 0.62, Math.PI * 2 - 0.62);
    ctx.stroke();
    ctx.restore();
  };

  // Back arm
  drawLegoArm(pose.lShoulderPos, pose.lHand, shadeHex(torsoCol, -0.08));

  // Trapezoidal glossy ABS torso
  const torsoTopY = pose.shoulder.y - 4 * s;
  const torsoBotY = pose.hip.y - 5 * s;
  const twTop = 18 * s;
  const twBot = 22.5 * s;
  ctx.save();
  const tg = ctx.createLinearGradient(-twBot, torsoTopY, twBot, torsoTopY);
  tg.addColorStop(0, shadeHex(torsoCol, -0.22));
  tg.addColorStop(0.28, shadeHex(torsoCol, 0.16));
  tg.addColorStop(0.65, torsoCol);
  tg.addColorStop(1, shadeHex(torsoCol, -0.28));
  ctx.fillStyle = tg;
  ctx.beginPath();
  ctx.moveTo(pose.shoulder.x - twTop, torsoTopY);
  ctx.lineTo(pose.shoulder.x + twTop, torsoTopY);
  ctx.lineTo(pose.hip.x + twBot, torsoBotY);
  ctx.lineTo(pose.hip.x - twBot, torsoBotY);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = Math.max(1.2, 1.5 * s);
  ctx.stroke();

  // Printed graphic detail on torso (jacket zipper / badge / collar)
  const midX = (pose.shoulder.x + pose.hip.x) * 0.5;
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.fillRect(midX - twTop * 0.65, torsoTopY + 3 * s, 6 * s, torsoBotY - torsoTopY - 8 * s);
  ctx.fillStyle = shadeHex(actor.accentColor || '#FACC15', 0.25);
  ctx.fillRect(midX - 2 * s, torsoTopY + 12 * s, 4 * s, torsoBotY - torsoTopY - 18 * s);
  // Collar neckline V
  ctx.fillStyle = plasticYellow;
  ctx.beginPath();
  ctx.moveTo(pose.shoulder.x - 8 * s, torsoTopY);
  ctx.lineTo(pose.shoulder.x + 8 * s, torsoTopY);
  ctx.lineTo(pose.shoulder.x, torsoTopY + 8 * s);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Cylindrical neck peg
  ctx.fillStyle = shadeHex(plasticYellow, -0.15);
  ctx.fillRect(pose.head.x - 7 * s, torsoTopY - 8 * s, 14 * s, 9 * s);

  // Iconic glossy cylindrical LEGO head + top stud
  ctx.save();
  ctx.translate(pose.head.x, pose.head.y);
  ctx.rotate(deg2rad(pose.head.tilt));
  const hw = 17.5 * s;
  const hh = 15.8 * s;

  // Top cylindrical stud
  ctx.fillStyle = shadeHex(plasticYellow, 0.08);
  ctx.fillRect(-7.5 * s, -hh - 6.8 * s, 15 * s, 7.5 * s);
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.fillRect(-4.5 * s, -hh - 6.2 * s, 3.5 * s, 6.2 * s);
  ctx.strokeStyle = ink;
  ctx.lineWidth = Math.max(1.0, 1.2 * s);
  ctx.strokeRect(-7.5 * s, -hh - 6.8 * s, 15 * s, 7.5 * s);

  // Main cylindrical head shape
  const hg = ctx.createLinearGradient(-hw, 0, hw, 0);
  hg.addColorStop(0, shadeHex(plasticYellow, -0.18));
  hg.addColorStop(0.28, '#FFF59D');
  hg.addColorStop(0.58, plasticYellow);
  hg.addColorStop(1, shadeHex(plasticYellow, -0.22));
  ctx.fillStyle = hg;
  ctx.beginPath();
  ctx.roundRect(-hw, -hh, hw * 2, hh * 2, 7.5 * s);
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = Math.max(1.2, 1.5 * s);
  ctx.stroke();

  // Molded ABS plastic hair cap (or cultural headgear)
  const hasOutfit = Boolean(actor.outfit && actor.outfit !== 'none');
  if (hasOutfit) {
    drawStyledOutfitHeadgear(ctx, 'pixar_2d', actor.outfit, hh * 1.12, s * 0.94, actor.accentColor, plasticYellow, 'rgba(15,23,42,0.3)', 'front');
  } else if (look.hairStyle !== 'bald') {
    const hairG = ctx.createLinearGradient(-hw, -hh, hw, -hh);
    hairG.addColorStop(0, shadeHex(hairCol, -0.2));
    hairG.addColorStop(0.32, shadeHex(hairCol, 0.25));
    hairG.addColorStop(1, shadeHex(hairCol, -0.3));
    ctx.fillStyle = hairG;
    ctx.beginPath();
    ctx.roundRect(-hw - 1.5 * s, -hh - 5.5 * s, (hw + 1.5 * s) * 2, hh * 0.95, 7 * s);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fillRect(-hw * 0.52, -hh - 3.5 * s, hw * 0.34, 4.5 * s);
    ctx.strokeStyle = ink;
    ctx.lineWidth = Math.max(1.0, 1.2 * s);
    ctx.stroke();
  }

  // Printed classic LEGO face (crisp dot eyes + eyebrow arcs + expressive mouth)
  const fx = pose.dir * 2.5 * s;
  const blinking = actor.blinkEnabled && (timeSec % 3.8) > 3.66;
  ctx.fillStyle = '#111827';
  ctx.strokeStyle = '#111827';
  ctx.lineCap = 'round';
  for (const ex of [-6 * s, 6 * s]) {
    if (blinking) {
      ctx.lineWidth = 2 * s;
      ctx.beginPath();
      ctx.moveTo(fx + ex - 2.2 * s, -1 * s);
      ctx.lineTo(fx + ex + 2.2 * s, -1 * s);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(fx + ex, -1.5 * s, 2.5 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(fx + ex + 0.8 * s, -2.3 * s, 0.9 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#111827';
    }
    // Brows
    ctx.lineWidth = 1.8 * s;
    const tilt = actor.mood === 'angry' ? (ex < 0 ? 2 : -2) * s : actor.mood === 'sad' ? (ex < 0 ? -1.8 : 1.8) * s : 0;
    ctx.beginPath();
    ctx.moveTo(fx + ex - 3.2 * s, -6.5 * s - tilt);
    ctx.lineTo(fx + ex + 3.2 * s, -6.5 * s + tilt);
    ctx.stroke();
  }

  if (actor.speaking) {
    const open = (2.5 + 3.5 * Math.abs(Math.sin(timeSec * 14))) * s;
    ctx.fillStyle = '#111827';
    ctx.beginPath();
    ctx.ellipse(fx, 7 * s, 5.2 * s, open * 0.65, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(fx - 3.5 * s, 4.8 * s, 7 * s, 2.2 * s);
  } else if (actor.mood === 'sad' || actor.mood === 'angry') {
    ctx.lineWidth = 2.2 * s;
    ctx.beginPath();
    ctx.arc(fx, 10.5 * s, 5 * s, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else if (actor.mood === 'shocked') {
    ctx.fillStyle = '#111827';
    ctx.beginPath();
    ctx.arc(fx, 7.5 * s, 3.6 * s, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.lineWidth = 2.2 * s;
    ctx.beginPath();
    ctx.arc(fx, 4 * s, 6.2 * s, Math.PI * 0.16, Math.PI * 0.84);
    ctx.stroke();
  }
  ctx.restore();

  // Front arm
  drawLegoArm(pose.rShoulderPos, pose.rHand, torsoCol);

  options?.drawPropFront?.();

  if (actor.showLabel && actor.name) {
    ctx.save();
    ctx.font = `700 ${Math.round(13 * s)}px Cairo, system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillStyle = actor.strokeColor || '#0F172A';
    ctx.fillText(actor.name, pose.head.x, pose.head.y - pose.head.r - 24 * s);
    ctx.restore();
  }

  if (options?.isSelected) {
    ctx.save();
    ctx.strokeStyle = '#E11D48';
    ctx.lineWidth = 2;
    ctx.strokeRect(-48 * s, -172 * s, 96 * s, 184 * s);
    ctx.restore();
  }
}
