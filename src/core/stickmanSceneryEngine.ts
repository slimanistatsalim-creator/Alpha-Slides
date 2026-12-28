/**
 * Thematic Story Scenery, Vector Stage Objects & Cinematic FX Engine
 * Renders story-matched environments, 38+ animated illustrated objects,
 * and 12 atmospheric visual effects directly onto any Canvas 2D context.
 */

export type SceneSettingId =
  | 'none'
  | 'city'
  | 'forest'
  | 'desert'
  | 'ocean'
  | 'space'
  | 'office'
  | 'lab'
  | 'classroom'
  | 'home'
  | 'home_interior'
  | 'home_exterior'
  | 'home_kitchen'
  | 'mosque_courtyard'
  | 'church_square'
  | 'temple_garden'
  | 'mountain'
  | 'castle'
  | 'market'
  | 'tech_grid'
  | 'news_desk_studio'
  | 'field_broadcast'
  | 'interview_set'
  | 'press_podium_hall'
  | 'breaking_newsroom';

export type StickmanOutfitId =
  | 'none'
  | 'gulf'
  | 'gulf_abaya'
  | 'european_suit'
  | 'european_historic'
  | 'chinese_hanfu'
  | 'chinese_qipao'
  | 'african_dashiki'
  | 'african_robe';

export interface OutfitOptionMeta {
  id: StickmanOutfitId;
  labelAr: string;
  labelEn: string;
  region: 'default' | 'gulf' | 'european' | 'chinese' | 'african';
  defaultAccent: string;
  keywords: string[];
}

export const OUTFIT_OPTIONS: OutfitOptionMeta[] = [
  { id: 'none', labelAr: 'عادي (بدون زي)', labelEn: 'Standard (None)', region: 'default', defaultAccent: '#2563EB', keywords: [] },
  {
    id: 'gulf',
    labelAr: 'خليجي (ثوب وغترة وعقال)',
    labelEn: 'Gulf / Khaleeji (Thobe & Ghutra)',
    region: 'gulf',
    defaultAccent: '#D97706',
    keywords: ['gulf', 'khaleeji', 'arab', 'saudi', 'uae', 'dubai', 'riyadh', 'qatar', 'kuwait', 'oman', 'bahrain', 'thobe', 'ghutra', 'shemagh', 'bedouin', 'oasis', 'mosque', 'ramadan', 'eid', 'خليج', 'خليجي', 'سعودي', 'سعودية', 'إماراتي', 'إمارات', 'دبي', 'الرياض', 'قطر', 'الكويت', 'عمان', 'البحرين', 'ثوب', 'غترة', 'شماغ', 'عقال', 'عربي', 'بشت', 'بادية', 'بدوي', 'مسجد', 'جامع', 'رمضان', 'عيد', 'golfe', 'arabe', 'mosquée'],
  },
  {
    id: 'gulf_abaya',
    labelAr: 'خليجي نسائي (عباءة وشيلة)',
    labelEn: 'Gulf Traditional (Abaya & Shayla)',
    region: 'gulf',
    defaultAccent: '#B45309',
    keywords: ['abaya', 'hijab', 'shayla', 'arab woman', 'gulf woman', 'عباءة', 'عباية', 'حجاب', 'شيلة', 'امرأة عربية', 'أميرة عربية', 'فاطمة', 'نورة', 'مريم', 'سارة', 'هند', 'عائشة'],
  },
  {
    id: 'european_suit',
    labelAr: 'أوروبي رسمي (بدلة ومعطف)',
    labelEn: 'European Formal (Suit & Coat)',
    region: 'european',
    defaultAccent: '#1D4ED8',
    keywords: ['europe', 'european', 'london', 'paris', 'berlin', 'rome', 'madrid', 'vienna', 'suit', 'gentleman', 'detective', 'office', 'startup', 'ceo', 'bank', 'church', 'cathedral', 'أوروبا', 'أوروبي', 'أوروبية', 'لندن', 'باريس', 'برلين', 'روما', 'مدريد', 'بدلة', 'معطف', 'رسمي', 'شركة', 'مكتب', 'محقق', 'كنيسة', 'كاتدرائية', 'europe', 'européen', 'costume', 'église'],
  },
  {
    id: 'european_historic',
    labelAr: 'أوروبي كلاسيكي / تاريخي',
    labelEn: 'European Classic / Historic',
    region: 'european',
    defaultAccent: '#7C3AED',
    keywords: ['victorian', 'medieval', 'renaissance', 'castle', 'duke', 'knight', 'ball', 'princess', 'classic europe', 'كلاسيكي', 'تاريخي', 'قرون وسطى', 'قلعة', 'فارس', 'نبيل', 'أمير', 'فيكتوري', 'فستان'],
  },
  {
    id: 'chinese_hanfu',
    labelAr: 'صيني تقليدي (هانفو)',
    labelEn: 'Chinese Traditional (Hanfu)',
    region: 'chinese',
    defaultAccent: '#DC2626',
    keywords: ['china', 'chinese', 'beijing', 'shanghai', 'hanfu', 'dynasty', 'kung fu', 'martial', 'bamboo', 'pagoda', 'dragon', 'emperor', 'lantern', 'tea', 'silk', 'temple', 'صين', 'صيني', 'صينية', 'بكين', 'شنغهاي', 'هانفو', 'تنين', 'معبد', 'باجودا', 'خيزران', 'كونغ فو', 'حرير', 'إمبراطور', 'شاي', 'فانوس', 'chine', 'chinois'],
  },
  {
    id: 'chinese_qipao',
    labelAr: 'صيني أنيق (تشيونغسام)',
    labelEn: 'Chinese Classic (Qipao)',
    region: 'chinese',
    defaultAccent: '#E11D48',
    keywords: ['qipao', 'cheongsam', 'chinese woman', 'lotus', 'تشيونغسام', 'فتاة صينية', 'سيدة صينية', 'زهرة اللوتس'],
  },
  {
    id: 'african_dashiki',
    labelAr: 'أفريقي تقليدي (داشيكي وطاقية)',
    labelEn: 'African Traditional (Dashiki & Kufi)',
    region: 'african',
    defaultAccent: '#EA580C',
    keywords: ['africa', 'african', 'dashiki', 'kufi', 'savanna', 'safari', 'kenya', 'nigeria', 'ghana', 'mali', 'senegal', 'ethiopia', 'morocco', 'algeria', 'tunisia', 'tribal', 'village', 'drum', 'أفريقيا', 'أفريقي', 'أفريقية', 'داشيكي', 'سافانا', 'سفاري', 'كينيا', 'نيجيريا', 'غانا', 'مالي', 'السنغال', 'إثيوبيا', 'قبيلة', 'طبل', 'afrique', 'africain'],
  },
  {
    id: 'african_robe',
    labelAr: 'أفريقي ملكي (بوبو وعمامة)',
    labelEn: 'African Royal (Boubou & Wrap)',
    region: 'african',
    defaultAccent: '#059669',
    keywords: ['boubou', 'kente', 'ankara', 'african queen', 'african king', 'headwrap', 'turban', 'مملكة أفريقية', 'بوبو', 'كينتي', 'عمامة', 'ملكي', 'ملكة أفريقية'],
  },
];

export const VALID_OUTFITS = new Set<StickmanOutfitId>(OUTFIT_OPTIONS.map((o) => o.id));

export function inferOutfitFromText(text: string): StickmanOutfitId {
  const lower = (text || '').toLowerCase();
  let best: StickmanOutfitId = 'none';
  let bestScore = 0;
  for (const opt of OUTFIT_OPTIONS) {
    if (opt.id === 'none') continue;
    let score = 0;
    for (const kw of opt.keywords) {
      if (lower.includes(kw)) score += kw.length > 4 ? 2 : 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = opt.id;
    }
  }
  return best;
}

export type CinematicFxKind =
  | 'none'
  | 'sunbeams'
  | 'rain'
  | 'fireflies'
  | 'stars_twinkle'
  | 'embers'
  | 'smoke_mist'
  | 'floating_clouds'
  | 'shockwave'
  | 'spotlight_sweep'
  | 'lens_flare'
  | 'matrix_tech'
  | 'aurora'
  | 'golden_bokeh'
  | 'floating_petals'
  | 'snowfall'
  | 'cyber_pulse';

export type StageObjectAnim = 'none' | 'sway' | 'float' | 'pulse' | 'bob' | 'spin' | 'drive';

export type StageObjectKind =
  // Nature
  | 'tree'
  | 'pine_tree'
  | 'palm_tree'
  | 'cactus'
  | 'mountain_peak'
  | 'sun'
  | 'moon'
  | 'cloud'
  | 'flower'
  | 'campfire'
  | 'wave_water'
  | 'bird_flock'
  // Architecture, Worship & Places
  | 'house'
  | 'villa_modern'
  | 'mud_house'
  | 'mosque'
  | 'church'
  | 'temple'
  | 'ancient_temple'
  | 'pagoda'
  | 'pyramid'
  | 'school_building'
  | 'hospital'
  | 'building_tower'
  | 'castle_tower'
  | 'lighthouse'
  | 'tent'
  | 'bridge'
  | 'bookshelf'
  | 'desk'
  | 'window_frame'
  | 'plant_pot'
  | 'signpost'
  | 'lantern'
  // Vehicles & Action
  | 'car'
  | 'suv_car'
  | 'sports_car'
  | 'taxi'
  | 'police_car'
  | 'ambulance'
  | 'bus'
  | 'train'
  | 'truck'
  | 'motorcycle'
  | 'bicycle'
  | 'camel_caravan'
  | 'rickshaw'
  | 'rocket'
  | 'airplane'
  | 'ship'
  | 'boat_small'
  | 'sailboat'
  | 'fire_truck'
  | 'hot_air_balloon'
  // Cute Pixar Animals
  | 'cat_orange'
  | 'dog_golden'
  | 'cow'
  | 'horse'
  | 'sheep'
  // Story Symbols & Props
  | 'trophy'
  | 'treasure_chest'
  | 'clock'
  | 'globe'
  | 'beaker'
  | 'telescope'
  | 'book_open'
  | 'music_notes'
  | 'idea_bulb'
  | 'heart'
  | 'coin_stack'
  | 'gear'
  | 'flag'
  | 'fruit_basket'
  | 'robot_helper'
  // Broadcast & Journalism
  | 'news_desk'
  | 'press_podium'
  | 'broadcast_camera'
  | 'press_mic_stand'
  | 'satellite_van';

export interface SceneStageObject {
  id: string;
  kind: StageObjectKind;
  x: number; // 0..1
  y: number; // 0..1 (base anchor)
  scale: number; // 0.3..3
  flipX?: boolean;
  rotation?: number; // deg
  opacity?: number; // 0..1
  color?: string;
  accentColor?: string;
  anim?: StageObjectAnim;
  layerOrder?: 'back' | 'front';
}

export interface SettingOptionMeta {
  id: SceneSettingId;
  labelAr: string;
  labelEn: string;
  defaultFx: CinematicFxKind;
  keywords: string[];
}

export const SCENE_SETTING_OPTIONS: SettingOptionMeta[] = [
  { id: 'none', labelAr: 'خلفية ستوديو صافية', labelEn: 'Pure Studio', defaultFx: 'none', keywords: [] },
  { id: 'city', labelAr: 'مدينة حديثة', labelEn: 'Modern City', defaultFx: 'floating_clouds', keywords: ['city', 'street', 'town', 'urban', 'traffic', 'skyscraper', 'مدينة', 'شارع', 'حي', 'مباني', 'عمارة', 'ville', 'rue'] },
  { id: 'forest', labelAr: 'غابة وطبيعة', labelEn: 'Forest & Nature', defaultFx: 'sunbeams', keywords: ['forest', 'tree', 'wood', 'jungle', 'park', 'nature', 'garden', 'غابة', 'أشجار', 'شجرة', 'حديقة', 'طبيعة', 'forêt', 'arbre'] },
  { id: 'desert', labelAr: 'صحراء ورمال', labelEn: 'Desert Dunes', defaultFx: 'sunbeams', keywords: ['desert', 'sand', 'dune', 'oasis', 'pyramid', 'camel', 'sahara', 'صحراء', 'رمال', 'كثبان', 'واحة', 'هرم', 'قرية', 'بئر', 'ماء', 'جفاف', 'désert', 'sable'] },
  { id: 'ocean', labelAr: 'بحر وشاطئ', labelEn: 'Ocean & Coast', defaultFx: 'floating_clouds', keywords: ['ocean', 'sea', 'beach', 'island', 'boat', 'ship', 'wave', 'water', 'fish', 'بحر', 'محيط', 'شاطئ', 'جزيرة', 'سفينة', 'قارب', 'أمواج', 'سمك', 'mer', 'océan', 'plage'] },
  { id: 'space', labelAr: 'فضاء وكواكب', labelEn: 'Outer Space', defaultFx: 'stars_twinkle', keywords: ['space', 'planet', 'star', 'galaxy', 'moon', 'rocket', 'astronaut', 'orbit', 'mars', 'universe', 'فضاء', 'كوكب', 'نجوم', 'قمر', 'صاروخ', 'مجرة', 'مريخ', 'كون', 'espace', 'étoile', 'fusée'] },
  { id: 'office', labelAr: 'مكتب وشركة', labelEn: 'Modern Office', defaultFx: 'sunbeams', keywords: ['office', 'work', 'company', 'business', 'meeting', 'startup', 'team', 'money', 'finance', 'مكتب', 'عمل', 'شركة', 'مشروع', 'فريق', 'اجتماع', 'مال', 'تجارة', 'أعمال', 'bureau', 'entreprise'] },
  { id: 'lab', labelAr: 'مختبر علمي', labelEn: 'Science Lab', defaultFx: 'matrix_tech', keywords: ['lab', 'science', 'experiment', 'chemistry', 'physics', 'robot', 'ai', 'invention', 'discover', 'energy', 'solar', 'filter', 'مختبر', 'علم', 'تجربة', 'اختراع', 'روبوت', 'طاقة', 'شمسية', 'تكنولوجيا', 'ذكاء', 'ابتكار', 'محرك', 'laboratoire', 'science'] },
  { id: 'classroom', labelAr: 'فصل ومكتبة', labelEn: 'Classroom / Library', defaultFx: 'sunbeams', keywords: ['school', 'class', 'student', 'teacher', 'study', 'book', 'university', 'learn', 'library', 'مدرسة', 'فصل', 'طالب', 'معلم', 'دراسة', 'جامعة', 'كتاب', 'تعلم', 'مكتبة', 'درس', 'école', 'livre'] },
  { id: 'home', labelAr: 'منزل دافئ', labelEn: 'Cozy Home', defaultFx: 'fireflies', keywords: ['family', 'morning', 'sleep', 'child', 'kid', 'father', 'mother', 'عائلة', 'أسرة', 'طفل', 'صباح', 'أم', 'أب', 'famille'] },
  { id: 'home_interior', labelAr: 'داخلي: داخل البيت (غرفة معيشة)', labelEn: 'Indoor: Home Living Room', defaultFx: 'sunbeams', keywords: ['indoor', 'inside house', 'inside home', 'living room', 'sofa', 'couch', 'room', 'bedroom', 'apartment', 'home', 'house', 'داخلي', 'داخل البيت', 'داخل المنزل', 'في البيت', 'في المنزل', 'غرفة', 'صالة', 'مجلس', 'غرفة معيشة', 'شقة', 'أريكة', 'intér', 'salon', 'chambre', 'maison'] },
  { id: 'home_exterior', labelAr: 'خارجي: أمام البيت والحديقة', labelEn: 'Outdoor: House Front & Yard', defaultFx: 'floating_clouds', keywords: ['outdoor', 'outside', 'front yard', 'backyard', 'porch', 'garden', 'driveway', 'street home', 'خارجي', 'خارج البيت', 'أمام البيت', 'أمام المنزل', 'حديقة البيت', 'فناء', 'حوش', 'مدخل البيت', 'الشارع أمام', 'extérieur', 'jardin'] },
  { id: 'home_kitchen', labelAr: 'داخلي: مطبخ دافئ', labelEn: 'Indoor: Warm Kitchen', defaultFx: 'sunbeams', keywords: ['kitchen', 'cook', 'cooking', 'chef', 'dinner', 'breakfast', 'coffee', 'tea', 'meal', 'مطبخ', 'طبخ', 'طعام', 'عشاء', 'فطور', 'قهوة', 'شاي', 'وجبة', 'cuisine'] },
  { id: 'mosque_courtyard', labelAr: 'ساحة مسجد ومئذنة', labelEn: 'Mosque Courtyard', defaultFx: 'sunbeams', keywords: ['mosque', 'masjid', 'prayer', 'ramadan', 'eid', 'dome', 'minaret', 'imam', 'quran', 'مسجد', 'جامع', 'صلاة', 'رمضان', 'عيد', 'مئذنة', 'قبة', 'أذان', 'قرآن', 'مسلم', 'mosquée'] },
  { id: 'church_square', labelAr: 'ساحة كنيسة وبرج جرس', labelEn: 'Church Square', defaultFx: 'sunbeams', keywords: ['church', 'cathedral', 'chapel', 'bell', 'choir', 'christmas', 'sunday', 'كنيسة', 'كاتدرائية', 'جرس', 'ترتيل', 'عيد الميلاد', 'église', 'cathédrale'] },
  { id: 'temple_garden', labelAr: 'حديقة معبد وتأمل', labelEn: 'Temple Garden', defaultFx: 'fireflies', keywords: ['temple', 'shrine', 'pagoda', 'monastery', 'zen', 'meditation', 'ancient temple', 'sacred', 'معبد', 'ضريح', 'تأمل', 'رهبان', 'باجودا', 'مقدس', 'أثري'] },
  { id: 'mountain', labelAr: 'جبال وقمم', labelEn: 'Epic Mountains', defaultFx: 'smoke_mist', keywords: ['mountain', 'peak', 'climb', 'summit', 'valley', 'snow', 'adventure', 'journey', 'hike', 'جبل', 'جبال', 'قمة', 'تسلق', 'وادي', 'ثلج', 'رحلة', 'مغامرة', 'montagne', 'sommet'] },
  { id: 'castle', labelAr: 'قلعة وتاريخ', labelEn: 'Castle & History', defaultFx: 'embers', keywords: ['castle', 'king', 'queen', 'kingdom', 'sword', 'history', 'knight', 'palace', 'ancient', 'قلعة', 'ملك', 'ملكة', 'مملكة', 'تاريخ', 'قصر', 'فارس', 'سيف', 'قديم', 'أسطورة', 'château', 'roi'] },
  { id: 'market', labelAr: 'سوق وحارات', labelEn: 'Old Market / Village', defaultFx: 'fireflies', keywords: ['market', 'shop', 'bazaar', 'village', 'merchant', 'trade', 'lantern', 'سوق', 'متجر', 'دكان', 'قرية', 'تاجر', 'حارة', 'فانوس', 'marché', 'village'] },
  { id: 'tech_grid', labelAr: 'مستقبل ورقمنة', labelEn: 'Cyber / Digital Stage', defaultFx: 'matrix_tech', keywords: ['digital', 'cyber', 'internet', 'code', 'software', 'app', 'data', 'future', 'crypto', 'phone', 'رقمي', 'إنترنت', 'برمجة', 'تطبيق', 'بيانات', 'مستقبل', 'تقنية', 'هاتف', 'حاسوب', 'numérique', 'futur'] },
  { id: 'news_desk_studio', labelAr: 'استوديو نشرة الأخبار', labelEn: 'TV News Anchor Desk', defaultFx: 'spotlight_sweep', keywords: ['نشرة', 'أخبار', 'مذيع', 'استوديو', 'أخبار', 'news', 'anchor', 'bulletin', 'broadcast'] },
  { id: 'field_broadcast', labelAr: 'تغطية ميدانية خارجية', labelEn: 'Outdoor Field Broadcast', defaultFx: 'floating_clouds', keywords: ['مراسل', 'ميداني', 'من الخارج', 'تغطية', 'reporter', 'field', 'outdoor', 'correspondent', 'live'] },
  { id: 'interview_set', labelAr: 'استوديو حوار ومقابلة صحفية', labelEn: 'Journalist Interview Set', defaultFx: 'golden_bokeh', keywords: ['حوار', 'مقابلة', 'ضيف', 'محاور', 'لقاء', 'interview', 'talk show', 'guest', 'host'] },
  { id: 'press_podium_hall', labelAr: 'قاعة مؤتمر صحفي', labelEn: 'Press Conference Podium Hall', defaultFx: 'lens_flare', keywords: ['مؤتمر صحفي', 'مؤتمر', 'تصريح', 'بيان', 'شخصية', 'منصة', 'press conference', 'briefing', 'podium', 'spokesperson'] },
  { id: 'breaking_newsroom', labelAr: 'غرفة الأخبار العاجلة', labelEn: 'Breaking Urgent Newsroom', defaultFx: 'shockwave', keywords: ['خبر عاجل', 'عاجل', 'هام', 'أخبار مهمة', 'تنبيه', 'breaking news', 'urgent', 'alert', 'breaking'] },
];

export const CINEMATIC_FX_OPTIONS: Array<{ id: CinematicFxKind; labelAr: string; labelEn: string }> = [
  { id: 'none', labelAr: 'بدون مؤثر', labelEn: 'None' },
  { id: 'sunbeams', labelAr: 'أشعة شمس ذهبية', labelEn: 'Golden Sunbeams' },
  { id: 'floating_clouds', labelAr: 'سحب متحركة', labelEn: 'Drifting Clouds' },
  { id: 'rain', labelAr: 'مطر سينمائي', labelEn: 'Cinematic Rain' },
  { id: 'fireflies', labelAr: 'أضواء سحرية عائمة', labelEn: 'Glowing Fireflies' },
  { id: 'stars_twinkle', labelAr: 'نجوم متلألئة', labelEn: 'Twinkling Stars' },
  { id: 'embers', labelAr: 'شرارات دافئة متصاعدة', labelEn: 'Rising Embers' },
  { id: 'smoke_mist', labelAr: 'ضباب خفيف متحرك', labelEn: 'Atmospheric Mist' },
  { id: 'shockwave', labelAr: 'موجات طاقة متسعة', labelEn: 'Shockwave Rings' },
  { id: 'spotlight_sweep', labelAr: 'كشاف إضاءة مسرحي', labelEn: 'Spotlight Sweep' },
  { id: 'lens_flare', labelAr: 'توهج عدسة سينمائي', labelEn: 'Lens Flare Sweep' },
  { id: 'matrix_tech', labelAr: 'نبض رقمي متدفق', labelEn: 'Digital Stream' },
  { id: 'aurora', labelAr: 'شفق قطبي سينمائي', labelEn: 'Aurora Borealis' },
  { id: 'golden_bokeh', labelAr: 'بوكيه ذهبي دافئ', labelEn: 'Golden Bokeh' },
  { id: 'floating_petals', labelAr: 'بتلات زهور متطايرة', labelEn: 'Floating Petals' },
  { id: 'snowfall', labelAr: 'تساقط ثلوج ناعم', labelEn: 'Soft Snowfall' },
  { id: 'cyber_pulse', labelAr: 'أفق نيون وطاقة', labelEn: 'Cyber Pulse Grid' },
];

export type StageObjectCategory = 'nature' | 'animals' | 'places' | 'vehicles' | 'symbols';

export interface StageObjectMeta {
  kind: StageObjectKind;
  category: StageObjectCategory;
  labelAr: string;
  labelEn: string;
  defaultScale: number;
  defaultY: number;
  defaultAnim: StageObjectAnim;
  defaultLayer: 'back' | 'front';
}

export const STAGE_OBJECT_CATALOG: StageObjectMeta[] = [
  // Nature
  { kind: 'tree', category: 'nature', labelAr: 'شجرة', labelEn: 'Tree', defaultScale: 1.1, defaultY: 0.78, defaultAnim: 'sway', defaultLayer: 'back' },
  { kind: 'pine_tree', category: 'nature', labelAr: 'صنوبر', labelEn: 'Pine Tree', defaultScale: 1.15, defaultY: 0.78, defaultAnim: 'sway', defaultLayer: 'back' },
  { kind: 'palm_tree', category: 'nature', labelAr: 'نخلة', labelEn: 'Palm Tree', defaultScale: 1.2, defaultY: 0.78, defaultAnim: 'sway', defaultLayer: 'back' },
  { kind: 'cactus', category: 'nature', labelAr: 'صبّار', labelEn: 'Cactus', defaultScale: 0.9, defaultY: 0.78, defaultAnim: 'none', defaultLayer: 'back' },
  { kind: 'mountain_peak', category: 'nature', labelAr: 'جبل', labelEn: 'Mountain', defaultScale: 1.4, defaultY: 0.78, defaultAnim: 'none', defaultLayer: 'back' },
  { kind: 'sun', category: 'nature', labelAr: 'شمس', labelEn: 'Sun', defaultScale: 0.95, defaultY: 0.2, defaultAnim: 'pulse', defaultLayer: 'back' },
  { kind: 'moon', category: 'nature', labelAr: 'قمر وهلال', labelEn: 'Moon', defaultScale: 0.9, defaultY: 0.2, defaultAnim: 'float', defaultLayer: 'back' },
  { kind: 'cloud', category: 'nature', labelAr: 'سحابة', labelEn: 'Cloud', defaultScale: 1.0, defaultY: 0.22, defaultAnim: 'bob', defaultLayer: 'back' },
  { kind: 'flower', category: 'nature', labelAr: 'زهرة', labelEn: 'Flower', defaultScale: 0.65, defaultY: 0.78, defaultAnim: 'sway', defaultLayer: 'front' },
  { kind: 'campfire', category: 'nature', labelAr: 'نار مخيم', labelEn: 'Campfire', defaultScale: 0.85, defaultY: 0.78, defaultAnim: 'pulse', defaultLayer: 'front' },
  { kind: 'wave_water', category: 'nature', labelAr: 'موج ماء', labelEn: 'Water Wave', defaultScale: 1.2, defaultY: 0.78, defaultAnim: 'bob', defaultLayer: 'front' },
  { kind: 'bird_flock', category: 'nature', labelAr: 'سرب طيور', labelEn: 'Birds', defaultScale: 0.9, defaultY: 0.25, defaultAnim: 'float', defaultLayer: 'back' },

  // Places, Buildings & Worship
  { kind: 'house', category: 'places', labelAr: 'منزل', labelEn: 'House', defaultScale: 1.15, defaultY: 0.78, defaultAnim: 'none', defaultLayer: 'back' },
  { kind: 'villa_modern', category: 'places', labelAr: 'فيلا عصرية', labelEn: 'Modern Villa', defaultScale: 1.25, defaultY: 0.78, defaultAnim: 'none', defaultLayer: 'back' },
  { kind: 'mud_house', category: 'places', labelAr: 'بيت تراثي / طيني', labelEn: 'Heritage Mud House', defaultScale: 1.15, defaultY: 0.78, defaultAnim: 'none', defaultLayer: 'back' },
  { kind: 'mosque', category: 'places', labelAr: 'مسجد', labelEn: 'Mosque', defaultScale: 1.32, defaultY: 0.78, defaultAnim: 'none', defaultLayer: 'back' },
  { kind: 'church', category: 'places', labelAr: 'كنيسة', labelEn: 'Church', defaultScale: 1.3, defaultY: 0.78, defaultAnim: 'none', defaultLayer: 'back' },
  { kind: 'temple', category: 'places', labelAr: 'معبد آسيوي', labelEn: 'Asian Temple', defaultScale: 1.28, defaultY: 0.78, defaultAnim: 'none', defaultLayer: 'back' },
  { kind: 'ancient_temple', category: 'places', labelAr: 'معبد أثري', labelEn: 'Ancient Temple', defaultScale: 1.25, defaultY: 0.78, defaultAnim: 'none', defaultLayer: 'back' },
  { kind: 'pagoda', category: 'places', labelAr: 'باجودا صينية', labelEn: 'Chinese Pagoda', defaultScale: 1.28, defaultY: 0.78, defaultAnim: 'none', defaultLayer: 'back' },
  { kind: 'pyramid', category: 'places', labelAr: 'هرم تاريخي', labelEn: 'Pyramid', defaultScale: 1.35, defaultY: 0.78, defaultAnim: 'none', defaultLayer: 'back' },
  { kind: 'school_building', category: 'places', labelAr: 'مدرسة', labelEn: 'School', defaultScale: 1.25, defaultY: 0.78, defaultAnim: 'none', defaultLayer: 'back' },
  { kind: 'hospital', category: 'places', labelAr: 'مستشفى', labelEn: 'Hospital', defaultScale: 1.25, defaultY: 0.78, defaultAnim: 'none', defaultLayer: 'back' },
  { kind: 'building_tower', category: 'places', labelAr: 'برج مدينة', labelEn: 'Tower', defaultScale: 1.3, defaultY: 0.78, defaultAnim: 'none', defaultLayer: 'back' },
  { kind: 'castle_tower', category: 'places', labelAr: 'برج قلعة', labelEn: 'Castle', defaultScale: 1.35, defaultY: 0.78, defaultAnim: 'none', defaultLayer: 'back' },
  { kind: 'lighthouse', category: 'places', labelAr: 'منارة', labelEn: 'Lighthouse', defaultScale: 1.25, defaultY: 0.78, defaultAnim: 'none', defaultLayer: 'back' },
  { kind: 'tent', category: 'places', labelAr: 'خيمة', labelEn: 'Tent', defaultScale: 1.0, defaultY: 0.78, defaultAnim: 'none', defaultLayer: 'back' },
  { kind: 'bridge', category: 'places', labelAr: 'جسر', labelEn: 'Bridge', defaultScale: 1.4, defaultY: 0.78, defaultAnim: 'none', defaultLayer: 'back' },
  { kind: 'bookshelf', category: 'places', labelAr: 'مكتبة كتب', labelEn: 'Bookshelf', defaultScale: 1.1, defaultY: 0.78, defaultAnim: 'none', defaultLayer: 'back' },
  { kind: 'desk', category: 'places', labelAr: 'مكتب عمل', labelEn: 'Desk', defaultScale: 1.0, defaultY: 0.78, defaultAnim: 'none', defaultLayer: 'back' },
  { kind: 'window_frame', category: 'places', labelAr: 'نافذة', labelEn: 'Window', defaultScale: 1.05, defaultY: 0.44, defaultAnim: 'none', defaultLayer: 'back' },
  { kind: 'plant_pot', category: 'places', labelAr: 'نبتة زينة', labelEn: 'Potted Plant', defaultScale: 0.85, defaultY: 0.78, defaultAnim: 'sway', defaultLayer: 'front' },
  { kind: 'signpost', category: 'places', labelAr: 'لوحة إرشاد', labelEn: 'Signpost', defaultScale: 0.95, defaultY: 0.78, defaultAnim: 'none', defaultLayer: 'back' },
  { kind: 'lantern', category: 'places', labelAr: 'فانوس', labelEn: 'Lantern', defaultScale: 0.75, defaultY: 0.32, defaultAnim: 'sway', defaultLayer: 'front' },

  // Vehicles
  { kind: 'car', category: 'vehicles', labelAr: 'سيارة سيدان', labelEn: 'Sedan Car', defaultScale: 1.05, defaultY: 0.78, defaultAnim: 'bob', defaultLayer: 'back' },
  { kind: 'suv_car', category: 'vehicles', labelAr: 'سيارة جيب / SUV', labelEn: 'SUV Car', defaultScale: 1.1, defaultY: 0.78, defaultAnim: 'bob', defaultLayer: 'back' },
  { kind: 'sports_car', category: 'vehicles', labelAr: 'سيارة رياضية', labelEn: 'Sports Car', defaultScale: 1.05, defaultY: 0.78, defaultAnim: 'bob', defaultLayer: 'back' },
  { kind: 'taxi', category: 'vehicles', labelAr: 'سيارة تاكسي', labelEn: 'Taxi Cab', defaultScale: 1.05, defaultY: 0.78, defaultAnim: 'bob', defaultLayer: 'back' },
  { kind: 'police_car', category: 'vehicles', labelAr: 'سيارة شرطة', labelEn: 'Police Car', defaultScale: 1.08, defaultY: 0.78, defaultAnim: 'bob', defaultLayer: 'back' },
  { kind: 'ambulance', category: 'vehicles', labelAr: 'سيارة إسعاف', labelEn: 'Ambulance', defaultScale: 1.1, defaultY: 0.78, defaultAnim: 'bob', defaultLayer: 'back' },
  { kind: 'bus', category: 'vehicles', labelAr: 'حافلة / باص', labelEn: 'Bus', defaultScale: 1.15, defaultY: 0.78, defaultAnim: 'bob', defaultLayer: 'back' },
  { kind: 'train', category: 'vehicles', labelAr: 'قطار سريع', labelEn: 'Fast Train', defaultScale: 1.2, defaultY: 0.78, defaultAnim: 'bob', defaultLayer: 'back' },
  { kind: 'truck', category: 'vehicles', labelAr: 'شاحنة نقل', labelEn: 'Delivery Truck', defaultScale: 1.12, defaultY: 0.78, defaultAnim: 'bob', defaultLayer: 'back' },
  { kind: 'motorcycle', category: 'vehicles', labelAr: 'دراجة نارية', labelEn: 'Motorcycle', defaultScale: 0.98, defaultY: 0.78, defaultAnim: 'bob', defaultLayer: 'back' },
  { kind: 'bicycle', category: 'vehicles', labelAr: 'دراجة هوائية', labelEn: 'Bicycle', defaultScale: 0.95, defaultY: 0.78, defaultAnim: 'bob', defaultLayer: 'back' },
  { kind: 'camel_caravan', category: 'vehicles', labelAr: 'جمل / قافلة', labelEn: 'Desert Camel', defaultScale: 1.08, defaultY: 0.78, defaultAnim: 'bob', defaultLayer: 'back' },
  { kind: 'rickshaw', category: 'vehicles', labelAr: 'عربة / توك توك', labelEn: 'Rickshaw', defaultScale: 1.0, defaultY: 0.78, defaultAnim: 'bob', defaultLayer: 'back' },
  { kind: 'rocket', category: 'vehicles', labelAr: 'صاروخ', labelEn: 'Rocket', defaultScale: 1.1, defaultY: 0.52, defaultAnim: 'float', defaultLayer: 'back' },
  { kind: 'airplane', category: 'vehicles', labelAr: 'طائرة', labelEn: 'Airplane', defaultScale: 0.95, defaultY: 0.28, defaultAnim: 'bob', defaultLayer: 'back' },
  { kind: 'ship', category: 'vehicles', labelAr: 'سفينة', labelEn: 'Ship', defaultScale: 1.15, defaultY: 0.74, defaultAnim: 'bob', defaultLayer: 'back' },
  { kind: 'boat_small', category: 'vehicles', labelAr: 'قارب صغير', labelEn: 'Boat', defaultScale: 1.0, defaultY: 0.74, defaultAnim: 'bob', defaultLayer: 'back' },
  { kind: 'sailboat', category: 'vehicles', labelAr: 'قارب شراعي', labelEn: 'Sailboat', defaultScale: 1.08, defaultY: 0.74, defaultAnim: 'bob', defaultLayer: 'back' },
  { kind: 'fire_truck', category: 'vehicles', labelAr: 'سيارة إطفاء', labelEn: 'Fire Truck', defaultScale: 1.12, defaultY: 0.78, defaultAnim: 'bob', defaultLayer: 'back' },
  { kind: 'hot_air_balloon', category: 'vehicles', labelAr: 'منطاد', labelEn: 'Balloon', defaultScale: 1.05, defaultY: 0.32, defaultAnim: 'float', defaultLayer: 'back' },

  // Cute Pixar Animals
  { kind: 'cat_orange', category: 'animals', labelAr: 'قطة برتقالية لطيفة', labelEn: 'Orange Tabby Cat', defaultScale: 0.85, defaultY: 0.78, defaultAnim: 'bob', defaultLayer: 'front' },
  { kind: 'dog_golden', category: 'animals', labelAr: 'كلب ذهبي أليف', labelEn: 'Golden Retriever', defaultScale: 0.92, defaultY: 0.78, defaultAnim: 'bob', defaultLayer: 'front' },
  { kind: 'cow', category: 'animals', labelAr: 'بقرة مزرعة', labelEn: 'Farm Cow', defaultScale: 1.05, defaultY: 0.78, defaultAnim: 'sway', defaultLayer: 'back' },
  { kind: 'horse', category: 'animals', labelAr: 'حصان بني أصيل', labelEn: 'Chestnut Horse', defaultScale: 1.12, defaultY: 0.78, defaultAnim: 'bob', defaultLayer: 'back' },
  { kind: 'sheep', category: 'animals', labelAr: 'خروف أبيض ناعم', labelEn: 'Fluffy Sheep', defaultScale: 0.92, defaultY: 0.78, defaultAnim: 'bob', defaultLayer: 'front' },

  // Symbols & Story Props
  { kind: 'trophy', category: 'symbols', labelAr: 'كأس نجاح', labelEn: 'Trophy', defaultScale: 0.9, defaultY: 0.65, defaultAnim: 'pulse', defaultLayer: 'front' },
  { kind: 'treasure_chest', category: 'symbols', labelAr: 'صندوق كنز', labelEn: 'Treasure', defaultScale: 0.9, defaultY: 0.78, defaultAnim: 'pulse', defaultLayer: 'front' },
  { kind: 'clock', category: 'symbols', labelAr: 'ساعة زمن', labelEn: 'Clock', defaultScale: 0.85, defaultY: 0.38, defaultAnim: 'pulse', defaultLayer: 'back' },
  { kind: 'globe', category: 'symbols', labelAr: 'كرة أرضية', labelEn: 'Globe', defaultScale: 0.9, defaultY: 0.48, defaultAnim: 'spin', defaultLayer: 'back' },
  { kind: 'beaker', category: 'symbols', labelAr: 'دورق علمي', labelEn: 'Lab Beaker', defaultScale: 0.85, defaultY: 0.72, defaultAnim: 'pulse', defaultLayer: 'front' },
  { kind: 'telescope', category: 'symbols', labelAr: 'تلسكوب', labelEn: 'Telescope', defaultScale: 0.95, defaultY: 0.78, defaultAnim: 'none', defaultLayer: 'back' },
  { kind: 'book_open', category: 'symbols', labelAr: 'كتاب مفتوح', labelEn: 'Open Book', defaultScale: 0.85, defaultY: 0.64, defaultAnim: 'float', defaultLayer: 'front' },
  { kind: 'music_notes', category: 'symbols', labelAr: 'نوتات موسيقية', labelEn: 'Music Notes', defaultScale: 0.85, defaultY: 0.34, defaultAnim: 'float', defaultLayer: 'front' },
  { kind: 'idea_bulb', category: 'symbols', labelAr: 'فكرة / مصباح', labelEn: 'Idea Bulb', defaultScale: 0.85, defaultY: 0.34, defaultAnim: 'pulse', defaultLayer: 'front' },
  { kind: 'heart', category: 'symbols', labelAr: 'قلب مضيء', labelEn: 'Heart', defaultScale: 0.8, defaultY: 0.38, defaultAnim: 'pulse', defaultLayer: 'front' },
  { kind: 'coin_stack', category: 'symbols', labelAr: 'عملات ذهبية', labelEn: 'Coins', defaultScale: 0.8, defaultY: 0.78, defaultAnim: 'bob', defaultLayer: 'front' },
  { kind: 'gear', category: 'symbols', labelAr: 'ترس ميكانيكي', labelEn: 'Gear', defaultScale: 0.85, defaultY: 0.42, defaultAnim: 'spin', defaultLayer: 'back' },
  { kind: 'flag', category: 'symbols', labelAr: 'راية / علم', labelEn: 'Flag', defaultScale: 1.0, defaultY: 0.78, defaultAnim: 'sway', defaultLayer: 'back' },
  { kind: 'fruit_basket', category: 'symbols', labelAr: 'سلة فواكه طازجة', labelEn: 'Fruit Basket', defaultScale: 0.85, defaultY: 0.78, defaultAnim: 'none', defaultLayer: 'front' },
  { kind: 'robot_helper', category: 'symbols', labelAr: 'روبوت مساعد', labelEn: 'Mini Robot', defaultScale: 0.88, defaultY: 0.78, defaultAnim: 'bob', defaultLayer: 'front' },
  // Broadcast & Journalism
  { kind: 'news_desk', category: 'places', labelAr: 'طاولة نشرة الأخبار', labelEn: 'TV Anchor Desk', defaultScale: 1.28, defaultY: 0.79, defaultAnim: 'none', defaultLayer: 'front' },
  { kind: 'press_podium', category: 'places', labelAr: 'منصة المؤتمر الصحفي', labelEn: 'Press Podium', defaultScale: 1.15, defaultY: 0.79, defaultAnim: 'none', defaultLayer: 'front' },
  { kind: 'broadcast_camera', category: 'symbols', labelAr: 'كاميرا البث التلفزيوني', labelEn: 'Broadcast TV Camera', defaultScale: 1.05, defaultY: 0.78, defaultAnim: 'none', defaultLayer: 'front' },
  { kind: 'press_mic_stand', category: 'symbols', labelAr: 'حامل ميكروفونات الصحافة', labelEn: 'Press Mic Cluster', defaultScale: 0.95, defaultY: 0.78, defaultAnim: 'none', defaultLayer: 'front' },
  { kind: 'satellite_van', category: 'vehicles', labelAr: 'سيارة البث المباشر SNG', labelEn: 'Live Satellite OB Van', defaultScale: 1.14, defaultY: 0.78, defaultAnim: 'none', defaultLayer: 'back' },
];

export const STAGE_OBJECT_CATEGORIES: Array<{ id: StageObjectCategory; labelAr: string; labelEn: string }> = [
  { id: 'nature', labelAr: 'طبيعة', labelEn: 'Nature' },
  { id: 'animals', labelAr: 'حيوانات', labelEn: 'Animals' },
  { id: 'places', labelAr: 'أماكن', labelEn: 'Places' },
  { id: 'vehicles', labelAr: 'مركبات', labelEn: 'Vehicles' },
  { id: 'symbols', labelAr: 'رموز وقصص', labelEn: 'Symbols' },
];

export const VALID_SCENE_SETTINGS = new Set<SceneSettingId>(SCENE_SETTING_OPTIONS.map((o) => o.id));
export const VALID_CINEMATIC_FX = new Set<CinematicFxKind>(CINEMATIC_FX_OPTIONS.map((o) => o.id));
export const VALID_STAGE_OBJECTS = new Set<StageObjectKind>(STAGE_OBJECT_CATALOG.map((o) => o.kind));

export function inferSettingFromText(text: string): SceneSettingId {
  const lower = (text || '').toLowerCase();
  let best: SceneSettingId = 'none';
  let bestScore = 0;
  for (const opt of SCENE_SETTING_OPTIONS) {
    if (opt.id === 'none') continue;
    let score = 0;
    for (const kw of opt.keywords) {
      if (lower.includes(kw)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = opt.id;
    }
  }
  return best === 'none' ? 'city' : best;
}

export const VEHICLE_OBJECT_KINDS: StageObjectKind[] = STAGE_OBJECT_CATALOG
  .filter((o) => o.category === 'vehicles')
  .map((o) => o.kind);

export const BUILDING_OBJECT_KINDS: StageObjectKind[] = [
  'mosque', 'church', 'temple', 'ancient_temple', 'pagoda', 'pyramid',
  'house', 'villa_modern', 'mud_house', 'school_building', 'hospital',
  'building_tower', 'castle_tower', 'lighthouse',
];

export function inferVehicleFromText(text: string, setting: SceneSettingId = 'none'): StageObjectKind | null {
  const lower = (text || '').toLowerCase();
  const rules: Array<[StageObjectKind, string[]]> = [
    ['fire_truck', ['fire truck', 'fire engine', 'firefighter', 'إطفاء', 'حريق', 'مطافئ']],
    ['police_car', ['police', 'cop', 'siren', 'crime', 'شرطة', 'أمن', 'دورية']],
    ['ambulance', ['ambulance', 'hospital', 'doctor', 'emergency', 'patient', 'إسعاف', 'مستشفى', 'طبيب', 'طوارئ', 'مريض']],
    ['sports_car', ['race', 'racing', 'ferrari', 'supercar', 'fast car', 'سباق', 'سيارة رياضية', 'سرعة']],
    ['taxi', ['taxi', 'cab', 'uber', 'تاكسي', 'أجرة']],
    ['suv_car', ['suv', 'jeep', '4x4', 'offroad', 'safari', 'جيب', 'دفع رباعي', 'سفاري']],
    ['bus', ['bus', 'school bus', 'coach', 'حافلة', 'باص', 'أتوبيس']],
    ['train', ['train', 'metro', 'rail', 'station', 'قطار', 'مترو', 'سكة', 'محطة']],
    ['truck', ['truck', 'cargo', 'delivery', 'shipping', 'شاحنة', 'نقل', 'بضائع']],
    ['motorcycle', ['motorcycle', 'motorbike', 'scooter', 'دراجة نارية', 'موتوسيكل', 'سكوتر']],
    ['bicycle', ['bicycle', 'bike', 'cycling', 'دراجة', 'عجلة']],
    ['camel_caravan', ['camel', 'caravan', 'bedouin', 'جمل', 'ناقة', 'قافلة', 'إبل']],
    ['rickshaw', ['rickshaw', 'tuk', 'توك توك', 'عربة']],
    ['rocket', ['rocket', 'spaceship', 'mars', 'launch', 'صاروخ', 'مركبة فضائية', 'فضاء']],
    ['airplane', ['airplane', 'plane', 'flight', 'airport', 'pilot', 'طائرة', 'مطار', 'رحلة جوية', 'طيار']],
    ['sailboat', ['sailboat', 'yacht', 'شراعي', 'مركب شراعي']],
    ['ship', ['ship', 'sail', 'pirate', 'vessel', 'سفينة', 'باخرة', 'بحار']],
    ['boat_small', ['boat', 'canoe', 'fishing', 'قارب', 'مركب', 'صياد']],
    ['hot_air_balloon', ['balloon', 'منطاد']],
    ['car', ['car', 'drive', 'driving', 'road', 'highway', 'traffic', 'سيارة', 'قيادة', 'طريق', 'شارع', 'سفر', 'voiture']],
  ];
  for (const [kind, kws] of rules) {
    if (kws.some((kw) => lower.includes(kw))) return kind;
  }
  switch (setting) {
    case 'city': return 'car';
    case 'home_exterior': return 'car';
    case 'desert': return 'camel_caravan';
    case 'ocean': return 'ship';
    case 'space': return 'rocket';
    case 'mosque_courtyard': return null;
    case 'home_interior':
    case 'home_kitchen':
    case 'office':
    case 'lab':
    case 'classroom':
      return null;
    default: return null;
  }
}

export function inferAnimalFromText(text: string): StageObjectKind | null {
  const lower = (text || '').toLowerCase();
  const animalRules: Array<[StageObjectKind, string[]]> = [
    ['cat_orange', ['cat', 'kitten', 'kitty', 'tabby', 'meow', 'قطة', 'قط ', 'هرة', 'مياو', 'chat', 'chaton']],
    ['dog_golden', ['dog', 'puppy', 'golden retriever', 'bark', 'pet', 'كلب', 'جرو', 'صديق وفي', 'chien', 'chiot']],
    ['horse', ['horse', 'pony', 'stallion', 'steed', 'gallop', 'حصان', 'مهر', 'فرس', 'خيل', 'cheval']],
    ['sheep', ['sheep', 'lamb', 'flock', 'wool', 'خروف', 'نعجة', 'حمل', 'غنم', 'mouton']],
    ['cow', ['cow', 'cattle', 'calf', 'dairy', 'milk', 'بقرة', 'عجل', 'أبقار', 'مزرعة', 'vache']],
  ];
  for (const [kind, kws] of animalRules) {
    if (kws.some((kw) => lower.includes(kw))) return kind;
  }
  return null;
}

export function getDefaultObjectsForSetting(setting: SceneSettingId, isLastScene = false): Array<Omit<SceneStageObject, 'id'>> {
  const pick = (
    kind: StageObjectKind,
    x: number,
    y: number,
    scale = 1,
    anim: StageObjectAnim = 'none',
    layerOrder: 'back' | 'front' = 'back'
  ): Omit<SceneStageObject, 'id'> => ({ kind, x, y, scale, anim, layerOrder });

  if (isLastScene) {
    switch (setting) {
      case 'space':
        return [pick('moon', 0.8, 0.25, 0.95, 'float'), pick('rocket', 0.14, 0.42, 0.95, 'float'), pick('flag', 0.84, 0.78, 1.0, 'sway')];
      case 'mosque_courtyard':
        return [pick('mosque', 0.16, 0.78, 1.25), pick('palm_tree', 0.87, 0.78, 1.15, 'sway'), pick('moon', 0.8, 0.2, 0.88, 'float'), pick('lantern', 0.26, 0.28, 0.72, 'sway', 'front')];
      case 'church_square':
        return [pick('church', 0.16, 0.78, 1.25), pick('tree', 0.87, 0.78, 1.1, 'sway'), pick('sun', 0.8, 0.2, 0.88, 'pulse')];
      case 'temple_garden':
        return [pick('temple', 0.16, 0.78, 1.22), pick('lantern', 0.82, 0.28, 0.75, 'sway', 'front'), pick('flower', 0.86, 0.78, 0.8, 'sway', 'front')];
      default:
        return [pick('trophy', 0.85, 0.72, 0.9, 'pulse', 'front'), pick('flag', 0.11, 0.78, 1.0, 'sway'), pick('sun', 0.82, 0.2, 0.9, 'pulse')];
    }
  }

  switch (setting) {
    case 'city':
      return [pick('building_tower', 0.12, 0.78, 1.15), pick('cloud', 0.26, 0.18, 0.95, 'bob'), pick('car', 0.84, 0.78, 0.9, 'bob')];
    case 'forest':
      return [pick('pine_tree', 0.11, 0.78, 1.2, 'sway'), pick('tree', 0.88, 0.78, 1.15, 'sway'), pick('sun', 0.82, 0.19, 0.85, 'pulse'), pick('bird_flock', 0.28, 0.22, 0.9, 'float')];
    case 'desert':
      return [pick('palm_tree', 0.12, 0.78, 1.2, 'sway'), pick('camel_caravan', 0.85, 0.78, 0.96, 'bob'), pick('sun', 0.8, 0.19, 0.95, 'pulse'), pick('tent', 0.22, 0.78, 0.85)];
    case 'ocean':
      return [pick('ship', 0.82, 0.72, 1.05, 'bob'), pick('lighthouse', 0.11, 0.78, 1.1), pick('cloud', 0.32, 0.18, 0.95, 'bob'), pick('bird_flock', 0.74, 0.24, 0.9, 'float')];
    case 'space':
      return [pick('moon', 0.82, 0.2, 0.95, 'float'), pick('rocket', 0.14, 0.45, 1.05, 'float'), pick('globe', 0.84, 0.56, 0.95, 'spin')];
    case 'office':
      return [pick('window_frame', 0.16, 0.42, 1.0), pick('plant_pot', 0.88, 0.78, 0.85, 'sway', 'front'), pick('clock', 0.82, 0.22, 0.75, 'pulse')];
    case 'lab':
      return [pick('beaker', 0.12, 0.78, 0.95, 'pulse', 'front'), pick('gear', 0.84, 0.3, 0.9, 'spin'), pick('robot_helper', 0.88, 0.78, 0.85, 'bob', 'front'), pick('idea_bulb', 0.16, 0.28, 0.8, 'pulse', 'front')];
    case 'classroom':
      return [pick('bookshelf', 0.12, 0.78, 1.1), pick('globe', 0.87, 0.62, 0.85, 'spin'), pick('book_open', 0.82, 0.28, 0.8, 'float')];
    case 'home':
    case 'home_interior':
      return [pick('window_frame', 0.15, 0.4, 1.02), pick('bookshelf', 0.88, 0.78, 0.98), pick('plant_pot', 0.14, 0.78, 0.85, 'sway', 'front'), pick('clock', 0.82, 0.24, 0.7, 'pulse')];
    case 'home_exterior':
      return [pick('villa_modern', 0.16, 0.78, 1.18), pick('tree', 0.88, 0.78, 1.12, 'sway'), pick('car', 0.78, 0.78, 0.88, 'bob'), pick('sun', 0.8, 0.19, 0.88, 'pulse')];
    case 'home_kitchen':
      return [pick('window_frame', 0.16, 0.4, 1.0), pick('plant_pot', 0.87, 0.78, 0.8, 'sway', 'front'), pick('lantern', 0.82, 0.24, 0.7, 'sway', 'front')];
    case 'mosque_courtyard':
      return [pick('mosque', 0.15, 0.78, 1.24), pick('palm_tree', 0.88, 0.78, 1.18, 'sway'), pick('moon', 0.82, 0.2, 0.85, 'float'), pick('lantern', 0.24, 0.28, 0.72, 'sway', 'front')];
    case 'church_square':
      return [pick('church', 0.15, 0.78, 1.24), pick('tree', 0.88, 0.78, 1.12, 'sway'), pick('bird_flock', 0.72, 0.22, 0.9, 'float'), pick('sun', 0.82, 0.2, 0.82, 'pulse')];
    case 'temple_garden':
      return [pick('temple', 0.15, 0.78, 1.22), pick('tree', 0.88, 0.78, 1.05, 'sway'), pick('lantern', 0.82, 0.26, 0.76, 'sway', 'front'), pick('flower', 0.24, 0.78, 0.78, 'sway', 'front')];
    case 'mountain':
      return [pick('mountain_peak', 0.15, 0.78, 1.35), pick('mountain_peak', 0.85, 0.78, 1.2), pick('bird_flock', 0.28, 0.22, 0.95, 'float'), pick('sun', 0.78, 0.2, 0.85, 'pulse')];
    case 'castle':
      return [pick('castle_tower', 0.13, 0.78, 1.3), pick('flag', 0.86, 0.78, 1.0, 'sway'), pick('campfire', 0.82, 0.78, 0.8, 'pulse', 'front')];
    case 'market':
      return [pick('mud_house', 0.12, 0.78, 1.1), pick('lantern', 0.2, 0.26, 0.75, 'sway', 'front'), pick('lantern', 0.82, 0.26, 0.75, 'sway', 'front'), pick('signpost', 0.87, 0.78, 0.95)];
    case 'tech_grid':
      return [pick('gear', 0.13, 0.34, 0.95, 'spin'), pick('globe', 0.86, 0.34, 0.9, 'spin'), pick('robot_helper', 0.86, 0.78, 0.88, 'bob', 'front')];
    case 'news_desk_studio':
      return [
        pick('news_desk', 0.5, 0.79, 1.32, 'none', 'front'),
        pick('broadcast_camera', 0.13, 0.78, 1.0, 'none', 'front'),
        pick('globe', 0.84, 0.34, 0.92, 'spin', 'back'),
      ];
    case 'field_broadcast':
      return [
        pick('satellite_van', 0.14, 0.78, 1.1, 'none', 'back'),
        pick('broadcast_camera', 0.86, 0.78, 1.05, 'none', 'front'),
        pick('building_tower', 0.84, 0.78, 1.0, 'none', 'back'),
      ];
    case 'interview_set':
      return [
        pick('plant_pot', 0.1, 0.78, 0.9, 'sway', 'back'),
        pick('press_mic_stand', 0.5, 0.78, 0.82, 'none', 'front'),
        pick('broadcast_camera', 0.89, 0.78, 0.95, 'none', 'front'),
      ];
    case 'press_podium_hall':
      return [
        pick('press_podium', 0.32, 0.79, 1.12, 'none', 'front'),
        pick('press_mic_stand', 0.56, 0.78, 0.95, 'none', 'front'),
        pick('broadcast_camera', 0.88, 0.78, 1.05, 'none', 'front'),
      ];
    case 'breaking_newsroom':
      return [
        pick('news_desk', 0.5, 0.79, 1.34, 'none', 'front'),
        pick('globe', 0.16, 0.36, 0.95, 'spin', 'back'),
        pick('broadcast_camera', 0.87, 0.78, 1.02, 'none', 'front'),
      ];
    default:
      return [];
  }
}

export function createDefaultStageObject(
  kind: StageObjectKind,
  overrides: Partial<SceneStageObject> = {}
): SceneStageObject {
  const meta = STAGE_OBJECT_CATALOG.find((m) => m.kind === kind) || STAGE_OBJECT_CATALOG[0];
  return {
    id: `obj_${Math.random().toString(36).slice(2, 9)}_${Date.now().toString(36)}`,
    kind: meta.kind,
    x: overrides.x ?? 0.82,
    y: overrides.y ?? meta.defaultY,
    scale: overrides.scale ?? meta.defaultScale,
    flipX: overrides.flipX ?? false,
    rotation: overrides.rotation ?? 0,
    opacity: overrides.opacity ?? 0.95,
    color: overrides.color,
    accentColor: overrides.accentColor,
    anim: overrides.anim ?? meta.defaultAnim,
    layerOrder: overrides.layerOrder ?? meta.defaultLayer,
  };
}

// ============================================================================
// 1) THEMATIC ENVIRONMENT LAYER (blends with locked studio style!)
// ============================================================================
export function drawSceneSettingLayer(
  ctx: CanvasRenderingContext2D,
  setting: SceneSettingId | undefined,
  W: number,
  H: number,
  groundYNorm: number,
  timeSec: number,
  isDark: boolean,
  accent: string
) {
  if (!setting || setting === 'none') return;
  const gy = H * groundYNorm;
  const sil = isDark ? 'rgba(226, 232, 240, 0.08)' : 'rgba(15, 23, 42, 0.08)';
  const silStrong = isDark ? 'rgba(226, 232, 240, 0.14)' : 'rgba(15, 23, 42, 0.13)';
  const glow = accent || '#3B82F6';

  ctx.save();

  switch (setting) {
    case 'city': {
      // Layered skyline silhouette
      const buildings = [
        [0.02, 0.11, 0.34], [0.11, 0.09, 0.45], [0.19, 0.12, 0.28], [0.3, 0.08, 0.52],
        [0.37, 0.11, 0.31], [0.56, 0.1, 0.42], [0.66, 0.13, 0.56], [0.78, 0.1, 0.35],
        [0.87, 0.12, 0.48],
      ];
      buildings.forEach(([bx, bw, bh], i) => {
        const x = bx * W;
        const w = bw * W;
        const h = bh * H;
        ctx.fillStyle = i % 2 === 0 ? sil : silStrong;
        ctx.fillRect(x, gy - h, w, h);
        // Subtle lit windows
        ctx.fillStyle = isDark ? 'rgba(250, 204, 21, 0.22)' : 'rgba(255, 255, 255, 0.42)';
        const cols = 3;
        const rows = Math.max(2, Math.floor(h / (H * 0.075)));
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            if ((r + c + i) % 3 === 0) continue;
            ctx.fillRect(x + w * (0.16 + c * 0.26), gy - h + H * 0.03 + r * H * 0.06, w * 0.14, H * 0.028);
          }
        }
      });
      // Subtle road stripe
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.42)' : 'rgba(15, 23, 42, 0.09)';
      ctx.fillRect(0, gy, W, H - gy);
      break;
    }

    case 'forest': {
      // Rolling hills
      ctx.fillStyle = sil;
      ctx.beginPath();
      ctx.moveTo(0, gy);
      for (let x = 0; x <= W; x += 24) {
        ctx.lineTo(x, gy - H * 0.14 - Math.sin(x / W * Math.PI * 3) * H * 0.07);
      }
      ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
      ctx.fill();

      // Background pine silhouettes
      ctx.fillStyle = silStrong;
      for (let i = 0; i < 11; i++) {
        const tx = ((i + 0.4) / 11) * W;
        const th = H * (0.19 + (i % 3) * 0.06);
        const tw = W * 0.055;
        ctx.beginPath();
        ctx.moveTo(tx, gy - th);
        ctx.lineTo(tx - tw, gy);
        ctx.lineTo(tx + tw, gy);
        ctx.closePath();
        ctx.fill();
      }
      // Mossy ground band
      ctx.fillStyle = isDark ? 'rgba(16, 185, 129, 0.14)' : 'rgba(16, 185, 129, 0.14)';
      ctx.fillRect(0, gy, W, H - gy);
      break;
    }

    case 'desert': {
      // Warm distant sun halo
      const halo = ctx.createRadialGradient(W * 0.78, H * 0.22, 10, W * 0.78, H * 0.22, W * 0.36);
      halo.addColorStop(0, isDark ? 'rgba(251, 191, 36, 0.28)' : 'rgba(251, 191, 36, 0.26)');
      halo.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, W, H);

      // Far dune
      ctx.fillStyle = isDark ? 'rgba(217, 119, 6, 0.16)' : 'rgba(217, 119, 6, 0.16)';
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.bezierCurveTo(W * 0.25, gy - H * 0.2, W * 0.52, gy + H * 0.02, W * 0.75, gy - H * 0.15);
      ctx.bezierCurveTo(W * 0.88, gy - H * 0.22, W * 0.96, gy - H * 0.08, W, gy - H * 0.06);
      ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
      ctx.fill();

      // Distant pyramids silhouette
      ctx.fillStyle = silStrong;
      ctx.beginPath();
      ctx.moveTo(W * 0.34, gy); ctx.lineTo(W * 0.45, gy - H * 0.21); ctx.lineTo(W * 0.56, gy); ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(W * 0.5, gy); ctx.lineTo(W * 0.58, gy - H * 0.14); ctx.lineTo(W * 0.66, gy); ctx.closePath();
      ctx.fill();

      // Sand floor
      ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.14)' : 'rgba(245, 158, 11, 0.2)';
      ctx.fillRect(0, gy, W, H - gy);
      break;
    }

    case 'ocean': {
      // Distant island
      ctx.fillStyle = silStrong;
      ctx.beginPath();
      ctx.moveTo(W * 0.14, gy - H * 0.02);
      ctx.quadraticCurveTo(W * 0.28, gy - H * 0.17, W * 0.42, gy - H * 0.02);
      ctx.closePath();
      ctx.fill();

      // Animated shimmering wave bands
      for (let row = 0; row < 4; row++) {
        const wy = gy - H * 0.03 + row * H * 0.062;
        ctx.fillStyle = row % 2 === 0
          ? isDark ? 'rgba(56, 189, 248, 0.16)' : 'rgba(14, 165, 233, 0.16)'
          : isDark ? 'rgba(14, 116, 144, 0.24)' : 'rgba(2, 132, 199, 0.12)';
        ctx.beginPath();
        ctx.moveTo(0, H);
        for (let x = 0; x <= W; x += 28) {
          ctx.lineTo(x, wy + Math.sin(x * 0.015 + timeSec * (1.8 + row * 0.4) + row) * H * 0.012);
        }
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fill();
      }
      break;
    }

    case 'space': {
      // Nebula soft clouds
      const neb1 = ctx.createRadialGradient(W * 0.25, H * 0.28, 10, W * 0.25, H * 0.28, W * 0.4);
      neb1.addColorStop(0, isDark ? 'rgba(139, 92, 246, 0.24)' : 'rgba(99, 102, 241, 0.14)');
      neb1.addColorStop(1, 'rgba(139, 92, 246, 0)');
      ctx.fillStyle = neb1; ctx.fillRect(0, 0, W, H);

      const neb2 = ctx.createRadialGradient(W * 0.78, H * 0.35, 10, W * 0.78, H * 0.35, W * 0.34);
      neb2.addColorStop(0, isDark ? 'rgba(6, 182, 212, 0.2)' : 'rgba(14, 165, 233, 0.12)');
      neb2.addColorStop(1, 'rgba(6, 182, 212, 0)');
      ctx.fillStyle = neb2; ctx.fillRect(0, 0, W, H);

      // Ringed planet silhouette
      const px = W * 0.76, py = H * 0.28, pr = Math.min(W, H) * 0.095;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(-0.26);
      ctx.strokeStyle = isDark ? 'rgba(226, 232, 240, 0.22)' : 'rgba(15, 23, 42, 0.14)';
      ctx.lineWidth = pr * 0.14;
      ctx.beginPath(); ctx.ellipse(0, 0, pr * 1.9, pr * 0.42, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = silStrong;
      ctx.beginPath(); ctx.arc(0, 0, pr, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // Curved planet surface floor
      ctx.fillStyle = isDark ? 'rgba(148, 163, 184, 0.18)' : 'rgba(15, 23, 42, 0.1)';
      ctx.beginPath();
      ctx.ellipse(W * 0.5, gy + H * 0.52, W * 0.72, H * 0.55, 0, Math.PI, Math.PI * 2);
      ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
      ctx.fill();
      break;
    }

    case 'office': {
      // Tall glass window panes
      const paneCount = 4;
      const startX = W * 0.12;
      const paneW = W * 0.16;
      const gap = W * 0.04;
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.07)' : 'rgba(59, 130, 246, 0.07)';
      ctx.strokeStyle = silStrong;
      ctx.lineWidth = Math.max(2, W * 0.003);
      for (let i = 0; i < paneCount; i++) {
        const x = startX + i * (paneW + gap);
        ctx.fillRect(x, H * 0.12, paneW, gy - H * 0.18);
        ctx.strokeRect(x, H * 0.12, paneW, gy - H * 0.18);
        ctx.beginPath(); ctx.moveTo(x, H * 0.42); ctx.lineTo(x + paneW, H * 0.42); ctx.stroke();
      }
      // Subtle floor tint
      ctx.fillStyle = sil;
      ctx.fillRect(0, gy, W, H - gy);
      break;
    }

    case 'lab': {
      // Hexagonal molecular background accents
      ctx.strokeStyle = isDark ? 'rgba(34, 211, 238, 0.14)' : 'rgba(37, 99, 235, 0.11)';
      ctx.lineWidth = 2;
      const r = Math.min(W, H) * 0.07;
      const centers = [[0.14, 0.25], [0.23, 0.32], [0.82, 0.24], [0.74, 0.34], [0.86, 0.54]];
      for (const [cxn, cyn] of centers) {
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const ang = (Math.PI / 3) * k + timeSec * 0.12;
          const x = cxn * W + Math.cos(ang) * r;
          const y = cyn * H + Math.sin(ang) * r;
          if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      }
      // Lab bench floor stripe
      ctx.fillStyle = sil;
      ctx.fillRect(0, gy, W, H - gy);
      ctx.strokeStyle = glow;
      ctx.globalAlpha = 0.28;
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
      break;
    }

    case 'classroom': {
      // Large subtle chalkboard panel in center-back
      ctx.fillStyle = isDark ? 'rgba(16, 185, 129, 0.1)' : 'rgba(15, 118, 110, 0.09)';
      ctx.strokeStyle = silStrong;
      ctx.lineWidth = Math.max(3, W * 0.005);
      ctx.fillRect(W * 0.16, H * 0.15, W * 0.68, gy - H * 0.26);
      ctx.strokeRect(W * 0.16, H * 0.15, W * 0.68, gy - H * 0.26);
      // Warm pendant lamps
      for (const lx of [0.28, 0.5, 0.72]) {
        ctx.strokeStyle = silStrong;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(W * lx, 0); ctx.lineTo(W * lx, H * 0.1); ctx.stroke();
        ctx.fillStyle = isDark ? 'rgba(250, 204, 21, 0.35)' : 'rgba(245, 158, 11, 0.25)';
        ctx.beginPath(); ctx.arc(W * lx, H * 0.11, H * 0.022, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = sil;
      ctx.fillRect(0, gy, W, H - gy);
      break;
    }

    case 'home': {
      // Cozy wallpaper stripes + wainscot baseboard
      ctx.fillStyle = isDark ? 'rgba(255,255,255,0.025)' : 'rgba(15,23,42,0.025)';
      for (let x = 0; x < W; x += W * 0.06) {
        ctx.fillRect(x, 0, W * 0.025, gy);
      }
      ctx.fillStyle = sil;
      ctx.fillRect(0, gy - H * 0.14, W, H * 0.14);
      ctx.fillStyle = silStrong;
      ctx.fillRect(0, gy, W, H - gy);
      break;
    }

    case 'home_interior': {
      // Warm indoor living room: wall paneling, sofa silhouette, framed art, floor lamp, rug
      ctx.fillStyle = isDark ? 'rgba(255,255,255,0.03)' : 'rgba(217, 119, 6, 0.05)';
      ctx.fillRect(0, 0, W, gy);
      // Wainscoting lower wall
      ctx.fillStyle = sil;
      ctx.fillRect(0, gy - H * 0.16, W, H * 0.16);
      ctx.strokeStyle = silStrong;
      ctx.lineWidth = Math.max(2, W * 0.0025);
      ctx.beginPath(); ctx.moveTo(0, gy - H * 0.16); ctx.lineTo(W, gy - H * 0.16); ctx.stroke();
      // Framed picture center wall
      ctx.fillStyle = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.55)';
      ctx.strokeStyle = silStrong;
      ctx.fillRect(W * 0.42, H * 0.2, W * 0.16, H * 0.14);
      ctx.strokeRect(W * 0.42, H * 0.2, W * 0.16, H * 0.14);
      // Subtle landscape inside frame
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.2)' : 'rgba(59, 130, 246, 0.18)';
      ctx.beginPath(); ctx.moveTo(W * 0.43, H * 0.33); ctx.lineTo(W * 0.49, H * 0.25); ctx.lineTo(W * 0.57, H * 0.33); ctx.closePath(); ctx.fill();
      // Living room sofa silhouette in back-center
      ctx.fillStyle = silStrong;
      ctx.beginPath(); ctx.roundRect(W * 0.34, gy - H * 0.16, W * 0.32, H * 0.11, 14); ctx.fill();
      ctx.beginPath(); ctx.roundRect(W * 0.32, gy - H * 0.09, W * 0.36, H * 0.09, 10); ctx.fill();
      // Hardwood floor & cozy rug
      ctx.fillStyle = isDark ? 'rgba(120, 53, 15, 0.22)' : 'rgba(180, 83, 9, 0.14)';
      ctx.fillRect(0, gy, W, H - gy);
      ctx.fillStyle = glow;
      ctx.globalAlpha = isDark ? 0.18 : 0.14;
      ctx.beginPath(); ctx.ellipse(W * 0.5, gy + H * 0.06, W * 0.3, H * 0.045, 0, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
      break;
    }

    case 'home_exterior': {
      // Sunny front yard: rolling hills, picket fence, lawn, stone walkway
      ctx.fillStyle = isDark ? 'rgba(16, 185, 129, 0.12)' : 'rgba(134, 239, 172, 0.26)';
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.quadraticCurveTo(W * 0.3, gy - H * 0.12, W * 0.65, gy - H * 0.05);
      ctx.quadraticCurveTo(W * 0.85, gy - H * 0.12, W, gy - H * 0.03);
      ctx.lineTo(W, gy); ctx.closePath();
      ctx.fill();
      // White picket fence
      const fenceY = gy - H * 0.085;
      ctx.fillStyle = isDark ? 'rgba(241, 245, 249, 0.22)' : 'rgba(255, 255, 255, 0.72)';
      ctx.fillRect(0, fenceY + H * 0.02, W, H * 0.01);
      ctx.fillRect(0, fenceY + H * 0.055, W, H * 0.01);
      for (let x = W * 0.02; x < W; x += W * 0.04) {
        ctx.fillRect(x, fenceY, W * 0.012, H * 0.085);
      }
      // Front lawn ground band + stone walkway
      ctx.fillStyle = isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(34, 197, 94, 0.22)';
      ctx.fillRect(0, gy, W, H - gy);
      ctx.fillStyle = silStrong;
      ctx.beginPath();
      ctx.moveTo(W * 0.44, gy); ctx.lineTo(W * 0.56, gy);
      ctx.lineTo(W * 0.64, H); ctx.lineTo(W * 0.36, H); ctx.closePath();
      ctx.fill();
      break;
    }

    case 'home_kitchen': {
      // Upper cabinets + tile backsplash + counter + pendant lamps
      ctx.fillStyle = silStrong;
      ctx.fillRect(W * 0.06, H * 0.14, W * 0.88, H * 0.18);
      ctx.strokeStyle = isDark ? 'rgba(15,23,42,0.4)' : 'rgba(255,255,255,0.5)';
      ctx.lineWidth = 2;
      for (let i = 1; i < 6; i++) {
        const x = W * (0.06 + i * (0.88 / 6));
        ctx.beginPath(); ctx.moveTo(x, H * 0.14); ctx.lineTo(x, H * 0.32); ctx.stroke();
      }
      // Counter
      ctx.fillStyle = sil;
      ctx.fillRect(0, gy - H * 0.17, W, H * 0.17);
      ctx.fillStyle = silStrong;
      ctx.fillRect(0, gy - H * 0.18, W, H * 0.025);
      // Tile floor
      ctx.fillStyle = isDark ? 'rgba(148,163,184,0.1)' : 'rgba(15,23,42,0.06)';
      ctx.fillRect(0, gy, W, H - gy);
      break;
    }

    case 'mosque_courtyard': {
      // Distant dome & minarets silhouette + grand Islamic arches
      ctx.fillStyle = sil;
      ctx.beginPath();
      ctx.arc(W * 0.5, gy - H * 0.18, W * 0.13, Math.PI, 0);
      ctx.lineTo(W * 0.63, gy); ctx.lineTo(W * 0.37, gy); ctx.closePath(); ctx.fill();
      // Twin distant minarets
      ctx.fillRect(W * 0.28, gy - H * 0.42, W * 0.028, H * 0.42);
      ctx.fillRect(W * 0.692, gy - H * 0.42, W * 0.028, H * 0.42);
      // Arched colonnade border
      ctx.strokeStyle = silStrong;
      ctx.lineWidth = Math.max(2, W * 0.003);
      for (let i = 0; i < 5; i++) {
        const ax = (i + 0.5) * (W / 5);
        ctx.beginPath(); ctx.arc(ax, gy - H * 0.12, W * 0.075, Math.PI, 0); ctx.stroke();
      }
      // Geometric courtyard floor
      ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.1)' : 'rgba(217, 119, 6, 0.1)';
      ctx.fillRect(0, gy, W, H - gy);
      break;
    }

    case 'church_square': {
      // Subtle stained-glass rose window glow + cathedral arches
      const rg = ctx.createRadialGradient(W * 0.5, H * 0.32, 6, W * 0.5, H * 0.32, W * 0.15);
      rg.addColorStop(0, isDark ? 'rgba(250, 204, 21, 0.24)' : 'rgba(59, 130, 246, 0.18)');
      rg.addColorStop(0.6, isDark ? 'rgba(139, 92, 246, 0.16)' : 'rgba(244, 114, 182, 0.12)');
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = silStrong;
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(W * 0.5, H * 0.32, Math.min(W, H) * 0.09, 0, Math.PI * 2); ctx.stroke();
      for (let k = 0; k < 8; k++) {
        const a = (k * Math.PI) / 4;
        ctx.beginPath(); ctx.moveTo(W * 0.5, H * 0.32);
        ctx.lineTo(W * 0.5 + Math.cos(a) * Math.min(W, H) * 0.09, H * 0.32 + Math.sin(a) * Math.min(W, H) * 0.09); ctx.stroke();
      }
      // Distant spire & stone square
      ctx.fillStyle = sil;
      ctx.beginPath(); ctx.moveTo(W * 0.44, gy); ctx.lineTo(W * 0.5, gy - H * 0.44); ctx.lineTo(W * 0.56, gy); ctx.closePath(); ctx.fill();
      ctx.fillStyle = silStrong;
      ctx.fillRect(0, gy, W, H - gy);
      break;
    }

    case 'temple_garden': {
      // Serene mountain mist + torii/temple gate silhouette + bamboo stalks
      ctx.fillStyle = sil;
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.quadraticCurveTo(W * 0.5, gy - H * 0.28, W, gy); ctx.closePath(); ctx.fill();
      // Subtle bamboo stalks at far edges
      ctx.strokeStyle = isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(21, 128, 61, 0.16)';
      ctx.lineWidth = 8;
      for (const bx of [0.05, 0.08, 0.92, 0.95]) {
        ctx.beginPath(); ctx.moveTo(W * bx, gy); ctx.lineTo(W * (bx + 0.01), 0); ctx.stroke();
      }
      // Central traditional gate outline
      ctx.fillStyle = isDark ? 'rgba(239, 68, 68, 0.18)' : 'rgba(220, 38, 38, 0.12)';
      ctx.fillRect(W * 0.36, gy - H * 0.24, W * 0.025, H * 0.24);
      ctx.fillRect(W * 0.615, gy - H * 0.24, W * 0.025, H * 0.24);
      ctx.fillRect(W * 0.3, gy - H * 0.26, W * 0.4, H * 0.028);
      ctx.fillStyle = silStrong;
      ctx.fillRect(0, gy, W, H - gy);
      break;
    }

    case 'mountain': {
      // Far peaks
      const peaks = [
        [0.0, 0.22, 0.42], [0.22, 0.34, 0.62], [0.46, 0.28, 0.88], [0.68, 0.38, 1.05],
      ];
      ctx.fillStyle = sil;
      peaks.forEach(([x1, peakH, x2]) => {
        ctx.beginPath();
        ctx.moveTo(x1 * W, gy);
        ctx.lineTo(((x1 + x2) / 2) * W, gy - peakH * H);
        ctx.lineTo(x2 * W, gy);
        ctx.closePath();
        ctx.fill();
      });
      // Snow caps
      ctx.fillStyle = isDark ? 'rgba(248, 250, 252, 0.12)' : 'rgba(255, 255, 255, 0.42)';
      peaks.forEach(([x1, peakH, x2]) => {
        const px = ((x1 + x2) / 2) * W;
        const py = gy - peakH * H;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px - W * 0.048, py + H * 0.09);
        ctx.lineTo(px + W * 0.048, py + H * 0.09);
        ctx.closePath();
        ctx.fill();
      });
      ctx.fillStyle = silStrong;
      ctx.fillRect(0, gy, W, H - gy);
      break;
    }

    case 'castle': {
      // Distant arched fortress wall + battlements
      ctx.fillStyle = sil;
      ctx.fillRect(W * 0.05, gy - H * 0.28, W * 0.9, H * 0.28);
      ctx.fillStyle = silStrong;
      for (let x = W * 0.05; x < W * 0.95; x += W * 0.065) {
        ctx.fillRect(x, gy - H * 0.325, W * 0.036, H * 0.048);
      }
      // Central arch gate silhouette
      ctx.fillStyle = isDark ? 'rgba(0,0,0,0.28)' : 'rgba(15,23,42,0.1)';
      ctx.beginPath();
      ctx.arc(W * 0.5, gy - H * 0.12, W * 0.075, Math.PI, 0);
      ctx.lineTo(W * 0.575, gy); ctx.lineTo(W * 0.425, gy); ctx.closePath();
      ctx.fill();
      ctx.fillStyle = silStrong;
      ctx.fillRect(0, gy, W, H - gy);
      break;
    }

    case 'market': {
      // Arched stalls & hanging bunting line
      ctx.strokeStyle = silStrong;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, H * 0.16);
      ctx.quadraticCurveTo(W * 0.5, H * 0.26, W, H * 0.16);
      ctx.stroke();
      for (let i = 1; i <= 9; i++) {
        const t = i / 10;
        const bx = t * W;
        const by = (1 - t) * (1 - t) * H * 0.16 + 2 * (1 - t) * t * H * 0.26 + t * t * H * 0.16;
        ctx.fillStyle = i % 2 === 0 ? glow : '#F59E0B';
        ctx.globalAlpha = 0.24;
        ctx.beginPath();
        ctx.moveTo(bx - 12, by); ctx.lineTo(bx + 12, by); ctx.lineTo(bx, by + 22); ctx.closePath();
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = sil;
      ctx.fillRect(0, gy, W, H - gy);
      break;
    }

    case 'tech_grid': {
      // Concentric glowing rings + horizon cyber grid
      ctx.strokeStyle = glow;
      ctx.globalAlpha = 0.18;
      ctx.lineWidth = 2;
      for (let i = 1; i <= 4; i++) {
        ctx.beginPath();
        ctx.arc(W * 0.5, gy - H * 0.24, Math.min(W, H) * (0.12 * i) + Math.sin(timeSec * 1.4 + i) * 6, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 0.22;
      for (let i = -8; i <= 8; i++) {
        ctx.beginPath();
        ctx.moveTo(W * 0.5 + i * W * 0.03, gy);
        ctx.lineTo(W * 0.5 + i * W * 0.16, H);
        ctx.stroke();
      }
      for (let r = 1; r <= 5; r++) {
        const yy = gy + (r / 5) * (r / 5) * (H - gy);
        ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke();
      }
      break;
    }

    case 'news_desk_studio':
    case 'breaking_newsroom': {
      // Subtle studio glass wing frames & radar rings behind anchor
      ctx.strokeStyle = setting === 'breaking_newsroom' ? 'rgba(239, 68, 68, 0.25)' : 'rgba(56, 189, 248, 0.22)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(W * 0.5, gy - H * 0.34, Math.min(W, H) * 0.22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = silStrong;
      ctx.fillRect(W * 0.16, H * 0.16, W * 0.68, 3);
      break;
    }

    case 'press_podium_hall':
    case 'interview_set': {
      ctx.fillStyle = silStrong;
      ctx.fillRect(W * 0.1, gy - H * 0.36, W * 0.8, 3);
      break;
    }

    case 'field_broadcast': {
      // Street curb & distant horizon
      ctx.fillStyle = silStrong;
      ctx.fillRect(0, gy - 4, W, 6);
      break;
    }
  }

  ctx.restore();
}

// ============================================================================
// 2) CINEMATIC ATMOSPHERIC VISUAL FX LAYER
// ============================================================================
export function drawCinematicFxLayer(
  ctx: CanvasRenderingContext2D,
  fx: CinematicFxKind | undefined,
  W: number,
  H: number,
  timeSec: number,
  accent: string,
  isDark: boolean
) {
  if (!fx || fx === 'none') return;
  const u = Math.min(W, H) / 720;

  ctx.save();
  switch (fx) {
    case 'sunbeams': {
      const originX = W * 0.12;
      const originY = -H * 0.1;
      for (let i = 0; i < 5; i++) {
        const sway = Math.sin(timeSec * 0.55 + i * 1.3) * 0.04;
        const ang1 = 0.25 + i * 0.18 + sway;
        const ang2 = ang1 + 0.095;
        const len = Math.hypot(W, H) * 1.25;
        const grad = ctx.createLinearGradient(originX, originY, originX + Math.cos(ang1) * len, originY + Math.sin(ang1) * len);
        grad.addColorStop(0, isDark ? 'rgba(253, 224, 71, 0.22)' : 'rgba(251, 191, 36, 0.18)');
        grad.addColorStop(1, 'rgba(251, 191, 36, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(originX, originY);
        ctx.lineTo(originX + Math.cos(ang1) * len, originY + Math.sin(ang1) * len);
        ctx.lineTo(originX + Math.cos(ang2) * len, originY + Math.sin(ang2) * len);
        ctx.closePath();
        ctx.fill();
      }
      break;
    }

    case 'rain': {
      ctx.strokeStyle = isDark ? 'rgba(186, 230, 253, 0.42)' : 'rgba(59, 130, 246, 0.34)';
      ctx.lineWidth = Math.max(1.2, 1.8 * u);
      ctx.lineCap = 'round';
      for (let i = 0; i < 72; i++) {
        const seed = i * 53.7;
        const speed = 520 + (i % 7) * 90;
        const rx = ((seed * 19 + timeSec * 140) % (W + 120)) - 60;
        const ry = ((seed * 31 + timeSec * speed) % (H + 90)) - 45;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 10 * u, ry + 32 * u);
        ctx.stroke();
      }
      break;
    }

    case 'fireflies': {
      for (let i = 0; i < 24; i++) {
        const seed = i * 41.3;
        const x = ((Math.sin(seed) * 0.5 + 0.5) * W + Math.sin(timeSec * (0.6 + (i % 4) * 0.2) + seed) * 55 * u + W) % W;
        const y = ((Math.cos(seed * 1.4) * 0.5 + 0.5) * H * 0.85 + Math.cos(timeSec * (0.5 + (i % 3) * 0.22) + seed) * 38 * u + H) % (H * 0.9);
        const pulse = 0.45 + 0.55 * Math.sin(timeSec * 3.1 + seed);
        const r = (10 + (i % 4) * 6) * u;
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, `rgba(253, 224, 71, ${0.75 * pulse})`);
        g.addColorStop(0.35, `rgba(250, 204, 21, ${0.3 * pulse})`);
        g.addColorStop(1, 'rgba(250, 204, 21, 0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      }
      break;
    }

    case 'stars_twinkle': {
      for (let i = 0; i < 54; i++) {
        const seed = i * 87.17;
        const sx = (Math.sin(seed) * 0.5 + 0.5) * W;
        const sy = (Math.cos(seed * 1.7) * 0.5 + 0.5) * H * 0.68;
        const tw = 0.25 + 0.75 * Math.abs(Math.sin(timeSec * (1.2 + (i % 5) * 0.55) + seed));
        const r = (1.5 + (i % 4) * 1.1) * u;
        ctx.fillStyle = isDark ? `rgba(248, 250, 252, ${0.85 * tw})` : `rgba(59, 130, 246, ${0.42 * tw})`;
        ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill();
        if (i % 6 === 0) {
          ctx.strokeStyle = isDark ? `rgba(255,255,255,${0.55 * tw})` : `rgba(59,130,246,${0.25 * tw})`;
          ctx.lineWidth = 1.2 * u;
          ctx.beginPath();
          ctx.moveTo(sx - r * 3.2, sy); ctx.lineTo(sx + r * 3.2, sy);
          ctx.moveTo(sx, sy - r * 3.2); ctx.lineTo(sx, sy + r * 3.2);
          ctx.stroke();
        }
      }
      break;
    }

    case 'embers': {
      for (let i = 0; i < 36; i++) {
        const seed = i * 63.1;
        const spd = 70 + (i % 6) * 28;
        const ey = H - ((seed * 19 + timeSec * spd) % (H * 0.95));
        const ex = ((Math.sin(seed) * 0.5 + 0.5) * W + Math.sin(timeSec * 2.2 + seed) * 32 * u + W) % W;
        const fade = Math.max(0, Math.min(1, ey / (H * 0.5)));
        ctx.fillStyle = i % 2 === 0 ? `rgba(249, 115, 22, ${0.85 * fade})` : `rgba(250, 204, 21, ${0.8 * fade})`;
        ctx.beginPath();
        ctx.arc(ex, ey, (2.2 + (i % 3) * 1.4) * u, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'smoke_mist': {
      for (let i = 0; i < 6; i++) {
        const cx = ((i * W * 0.24 + timeSec * (16 + i * 4)) % (W * 1.4)) - W * 0.2;
        const cy = H * (0.72 + (i % 2) * 0.08);
        const rx = W * (0.24 + (i % 3) * 0.06);
        const ry = H * 0.11;
        const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, rx);
        g.addColorStop(0, isDark ? 'rgba(226, 232, 240, 0.11)' : 'rgba(255, 255, 255, 0.34)');
        g.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = g;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(1, ry / rx);
        ctx.beginPath(); ctx.arc(0, 0, rx, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      break;
    }

    case 'floating_clouds': {
      ctx.fillStyle = isDark ? 'rgba(226, 232, 240, 0.09)' : 'rgba(255, 255, 255, 0.56)';
      for (let i = 0; i < 4; i++) {
        const cx = ((i * W * 0.34 + timeSec * (14 + i * 5)) % (W * 1.3)) - W * 0.15;
        const cy = H * (0.14 + (i % 3) * 0.085);
        const s = (0.7 + (i % 3) * 0.22) * u * 36;
        ctx.beginPath();
        ctx.arc(cx, cy, s, 0, Math.PI * 2);
        ctx.arc(cx + s * 0.9, cy + s * 0.15, s * 0.78, 0, Math.PI * 2);
        ctx.arc(cx - s * 0.85, cy + s * 0.2, s * 0.72, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'shockwave': {
      ctx.strokeStyle = accent || '#3B82F6';
      ctx.lineWidth = 3 * u;
      for (let i = 0; i < 3; i++) {
        const p = ((timeSec * 0.48 + i / 3) % 1);
        const r = p * Math.min(W, H) * 0.65;
        ctx.globalAlpha = (1 - p) * 0.34;
        ctx.beginPath();
        ctx.arc(W * 0.5, H * 0.55, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      break;
    }

    case 'spotlight_sweep': {
      const targetX = W * (0.5 + Math.sin(timeSec * 0.85) * 0.32);
      const grad = ctx.createLinearGradient(W * 0.5, -H * 0.1, targetX, H * 0.95);
      grad.addColorStop(0, isDark ? 'rgba(255, 255, 255, 0.22)' : 'rgba(59, 130, 246, 0.14)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(W * 0.46, -H * 0.05);
      ctx.lineTo(W * 0.54, -H * 0.05);
      ctx.lineTo(targetX + W * 0.2, H);
      ctx.lineTo(targetX - W * 0.2, H);
      ctx.closePath();
      ctx.fill();
      break;
    }

    case 'lens_flare': {
      const fxX = W * (0.2 + ((timeSec * 0.12) % 0.7));
      const fxY = H * 0.2;
      const g = ctx.createRadialGradient(fxX, fxY, 0, fxX, fxY, W * 0.28);
      g.addColorStop(0, 'rgba(255, 255, 255, 0.42)');
      g.addColorStop(0.25, 'rgba(250, 204, 21, 0.16)');
      g.addColorStop(1, 'rgba(250, 204, 21, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      // Secondary flare rings
      for (let i = 1; i <= 3; i++) {
        const dx = W * 0.5 - fxX;
        const dy = H * 0.5 - fxY;
        const rx = fxX + dx * (0.55 * i);
        const ry = fxY + dy * (0.55 * i);
        ctx.fillStyle = i % 2 === 0 ? 'rgba(56, 189, 248, 0.12)' : 'rgba(244, 114, 182, 0.12)';
        ctx.beginPath(); ctx.arc(rx, ry, (18 + i * 16) * u, 0, Math.PI * 2); ctx.fill();
      }
      break;
    }

    case 'matrix_tech': {
      ctx.font = `700 ${Math.round(13 * u)}px monospace`;
      ctx.fillStyle = accent || '#22D3EE';
      const cols = 18;
      for (let c = 0; c < cols; c++) {
        const x = (c + 0.5) * (W / cols);
        const spd = 85 + (c % 5) * 32;
        const headY = ((c * 137 + timeSec * spd) % (H * 1.15)) - H * 0.1;
        for (let t = 0; t < 6; t++) {
          ctx.globalAlpha = Math.max(0, 0.28 - t * 0.045);
          const ch = (c + t + Math.floor(timeSec * 4)) % 2 === 0 ? '1' : '0';
          ctx.fillText(ch, x, headY - t * 16 * u);
        }
      }
      break;
    }

    case 'aurora': {
      const ribbons = [
        { c0: 'rgba(16, 185, 129, 0.0)', c1: isDark ? 'rgba(52, 211, 153, 0.28)' : 'rgba(16, 185, 129, 0.16)', yOff: 0.18, amp: 0.055, freq: 1.8, speed: 0.55 },
        { c0: 'rgba(56, 189, 248, 0.0)', c1: isDark ? 'rgba(56, 189, 248, 0.24)' : 'rgba(14, 165, 233, 0.14)', yOff: 0.28, amp: 0.065, freq: 1.4, speed: -0.42 },
        { c0: 'rgba(168, 85, 247, 0.0)', c1: isDark ? 'rgba(192, 132, 252, 0.2)' : 'rgba(168, 85, 247, 0.12)', yOff: 0.12, amp: 0.045, freq: 2.1, speed: 0.35 },
      ];
      for (let r = 0; r < ribbons.length; r++) {
        const rb = ribbons[r];
        const grad = ctx.createLinearGradient(0, H * (rb.yOff - 0.12), 0, H * (rb.yOff + 0.26));
        grad.addColorStop(0, rb.c0);
        grad.addColorStop(0.5, rb.c1);
        grad.addColorStop(1, rb.c0);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, H * (rb.yOff + 0.26));
        for (let i = 0; i <= 16; i++) {
          const px = (i / 16) * W;
          const wave = Math.sin(i * 0.42 * rb.freq + timeSec * rb.speed + r * 1.4) * H * rb.amp;
          ctx.lineTo(px, H * rb.yOff + wave);
        }
        ctx.lineTo(W, H * (rb.yOff + 0.26));
        ctx.closePath();
        ctx.fill();
      }
      break;
    }

    case 'golden_bokeh': {
      for (let i = 0; i < 20; i++) {
        const seed = i * 57.3;
        const x = ((Math.sin(seed) * 0.5 + 0.5) * W + Math.sin(timeSec * 0.3 + seed) * 28 * u + W) % W;
        const y = ((Math.cos(seed * 1.3) * 0.5 + 0.5) * H + Math.cos(timeSec * 0.26 + seed) * 24 * u + H) % H;
        const rad = (24 + (i % 5) * 18) * u;
        const pulse = 0.55 + 0.45 * Math.sin(timeSec * 1.2 + seed);
        const g = ctx.createRadialGradient(x, y, rad * 0.1, x, y, rad);
        g.addColorStop(0, isDark ? `rgba(254, 240, 138, ${0.14 * pulse})` : `rgba(251, 191, 36, ${0.16 * pulse})`);
        g.addColorStop(0.75, isDark ? `rgba(251, 191, 36, ${0.08 * pulse})` : `rgba(249, 115, 22, ${0.08 * pulse})`);
        g.addColorStop(1, 'rgba(251, 191, 36, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'floating_petals': {
      const colors = isDark
        ? ['rgba(244,114,182,0.58)', 'rgba(251,191,36,0.48)', 'rgba(253,164,175,0.6)']
        : ['rgba(244,114,182,0.72)', 'rgba(251,113,133,0.66)', 'rgba(254,205,211,0.82)'];
      for (let i = 0; i < 28; i++) {
        const seed = i * 47.9;
        const spdY = 48 + (i % 5) * 18;
        const px = ((seed * 23 + timeSec * (28 + (i % 4) * 9) + Math.sin(timeSec * 1.6 + seed) * 26 * u) % (W + 80)) - 40;
        const py = ((seed * 31 + timeSec * spdY) % (H + 60)) - 30;
        const rot = timeSec * (1.2 + (i % 3) * 0.45) + seed;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(rot);
        ctx.fillStyle = colors[i % colors.length];
        ctx.beginPath();
        ctx.ellipse(0, 0, (7.5 + (i % 3) * 2.5) * u, (3.8 + (i % 2) * 1.4) * u, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      break;
    }

    case 'snowfall': {
      for (let i = 0; i < 64; i++) {
        const seed = i * 71.13;
        const spdY = 38 + (i % 6) * 18;
        const sx = ((seed * 19 + Math.sin(timeSec * 0.9 + seed) * 32 * u + W) % W);
        const sy = ((seed * 29 + timeSec * spdY) % (H + 40)) - 20;
        const r = (1.8 + (i % 4) * 1.35) * u;
        ctx.fillStyle = isDark ? 'rgba(248, 250, 252, 0.72)' : 'rgba(226, 232, 240, 0.85)';
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'cyber_pulse': {
      const horizonY = H * 0.66;
      const glow = ctx.createLinearGradient(0, horizonY - H * 0.16, 0, H);
      glow.addColorStop(0, 'rgba(56, 189, 248, 0)');
      glow.addColorStop(0.45, isDark ? 'rgba(56, 189, 248, 0.18)' : 'rgba(14, 165, 233, 0.1)');
      glow.addColorStop(1, 'rgba(168, 85, 247, 0.14)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, horizonY - H * 0.16, W, H);

      ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.34)' : 'rgba(14, 165, 233, 0.24)';
      ctx.lineWidth = Math.max(1, 1.4 * u);
      const scroll = (timeSec * 0.65) % 1;
      for (let i = 0; i < 8; i++) {
        const p = (i + scroll) / 8;
        const y = horizonY + Math.pow(p, 2.1) * (H - horizonY);
        ctx.globalAlpha = 0.2 + p * 0.5;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }
      const centerX = W * 0.5;
      for (let c = -6; c <= 6; c++) {
        ctx.globalAlpha = 0.28;
        ctx.beginPath();
        ctx.moveTo(centerX + c * W * 0.035, horizonY);
        ctx.lineTo(centerX + c * W * 0.24, H);
        ctx.stroke();
      }
      break;
    }
  }
  ctx.restore();
}

// ============================================================================
// 3) VECTOR-ILLUSTRATED STAGE OBJECT RENDERER (44 crisp animated objects!)
// ============================================================================
export function drawStageObject(
  ctx: CanvasRenderingContext2D,
  obj: SceneStageObject,
  W: number,
  H: number,
  timeSec: number,
  defaultStroke: string,
  defaultAccent: string,
  isSelected = false
) {
  const u = (Math.min(W, H) / 720) * Math.max(0.25, obj.scale || 1);
  const cx = obj.x * W;
  const cy = obj.y * H;
  const stroke = obj.color || defaultStroke || '#0F172A';
  const accent = obj.accentColor || defaultAccent || '#2563EB';
  const anim = obj.anim || 'none';

  let dx = 0;
  let dy = 0;
  let rot = ((obj.rotation || 0) * Math.PI) / 180;
  let sAnim = 1;
  if (anim === 'float') dy = Math.sin(timeSec * 2.2 + obj.x * 10) * 10 * u;
  if (anim === 'bob') dy = Math.abs(Math.sin(timeSec * 3.1 + obj.x * 7)) * -8 * u;
  if (anim === 'sway') rot += Math.sin(timeSec * 2.0 + obj.x * 9) * 0.06;
  if (anim === 'pulse') sAnim = 1 + Math.sin(timeSec * 3.2 + obj.x * 5) * 0.06;
  if (anim === 'spin') rot += timeSec * 1.15;
  if (anim === 'drive') {
    const dir = obj.flipX ? -1 : 1;
    dx = Math.sin(timeSec * 0.75 + obj.x * 6) * W * 0.1 * dir;
    dy = Math.abs(Math.sin(timeSec * 11)) * -2.2 * u;
  }

  ctx.save();
  ctx.globalAlpha = Math.max(0.05, Math.min(1, obj.opacity ?? 0.95));
  ctx.translate(cx + dx, cy + dy);
  if (obj.flipX) ctx.scale(-1, 1);
  ctx.rotate(rot);
  ctx.scale(u * sAnim, u * sAnim);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const drawGroundShadow = (rx = 34) => {
    ctx.save();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.14)';
    ctx.beginPath(); ctx.ellipse(0, 4, rx, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };

  switch (obj.kind) {
    case 'tree': {
      drawGroundShadow(32);
      const trunkGrad = ctx.createLinearGradient(-10, 0, 10, 0);
      trunkGrad.addColorStop(0, '#5C290B'); trunkGrad.addColorStop(0.5, '#92400E'); trunkGrad.addColorStop(1, '#5C290B');
      ctx.fillStyle = trunkGrad; ctx.strokeStyle = stroke; ctx.lineWidth = 2.2;
      ctx.fillRect(-10, -72, 20, 72); ctx.strokeRect(-10, -72, 20, 72);
      const leafGrad = ctx.createRadialGradient(-14, -118, 6, 0, -100, 48);
      leafGrad.addColorStop(0, '#86EFAC'); leafGrad.addColorStop(0.45, '#10B981'); leafGrad.addColorStop(1, '#047857');
      ctx.fillStyle = leafGrad;
      ctx.beginPath(); ctx.arc(0, -104, 42, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(52, 211, 153, 0.85)';
      ctx.beginPath(); ctx.arc(-20, -86, 26, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(20, -88, 24, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'pine_tree': {
      drawGroundShadow(28);
      ctx.fillStyle = '#78350F'; ctx.fillRect(-8, -32, 16, 32);
      ctx.strokeStyle = stroke; ctx.lineWidth = 2.5;
      const tiers = [[-46, -24, -108], [-38, -56, -138], [-28, -88, -162]];
      tiers.forEach(([hw, yb, yt], i) => {
        ctx.fillStyle = i === 0 ? '#047857' : i === 1 ? '#059669' : '#10B981';
        ctx.beginPath(); ctx.moveTo(0, yt); ctx.lineTo(-hw, yb); ctx.lineTo(hw, yb); ctx.closePath(); ctx.fill(); ctx.stroke();
      });
      break;
    }
    case 'palm_tree': {
      drawGroundShadow(28);
      ctx.strokeStyle = '#92400E'; ctx.lineWidth = 14;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-18, -68, -6, -124); ctx.stroke();
      ctx.strokeStyle = '#16A34A'; ctx.lineWidth = 8;
      for (const ang of [-2.5, -1.9, -1.2, -0.5, 0.25]) {
        ctx.beginPath(); ctx.moveTo(-6, -124);
        ctx.quadraticCurveTo(-6 + Math.cos(ang) * 32, -142, -6 + Math.cos(ang) * 56, -124 + Math.sin(ang) * 28 + 20);
        ctx.stroke();
      }
      break;
    }
    case 'cactus': {
      drawGroundShadow(22);
      ctx.strokeStyle = '#15803D'; ctx.lineWidth = 18;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -86); ctx.stroke();
      ctx.lineWidth = 12;
      ctx.beginPath(); ctx.moveTo(0, -44); ctx.lineTo(-24, -44); ctx.lineTo(-24, -72); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -56); ctx.lineTo(24, -56); ctx.lineTo(24, -82); ctx.stroke();
      break;
    }
    case 'mountain_peak': {
      ctx.fillStyle = '#475569'; ctx.strokeStyle = stroke; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(0, -145); ctx.lineTo(90, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath(); ctx.moveTo(0, -145); ctx.lineTo(-29, -98); ctx.lineTo(-10, -108); ctx.lineTo(8, -96); ctx.lineTo(29, -98); ctx.closePath(); ctx.fill();
      break;
    }
    case 'sun': {
      const g = ctx.createRadialGradient(0, 0, 8, 0, 0, 62);
      g.addColorStop(0, 'rgba(253, 224, 71, 0.95)');
      g.addColorStop(0.55, 'rgba(251, 191, 36, 0.42)');
      g.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 62, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FACC15'; ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, 0, 28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      break;
    }
    case 'moon': {
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath(); ctx.arc(0, 0, 32, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(15, 23, 42, 0.86)';
      ctx.beginPath(); ctx.arc(13, -7, 26, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'cloud': {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.92)'; ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)'; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(-26, 4, 22, 0, Math.PI * 2);
      ctx.arc(0, -10, 30, 0, Math.PI * 2);
      ctx.arc(28, 4, 22, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'flower': {
      ctx.strokeStyle = '#16A34A'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -40); ctx.stroke();
      ctx.fillStyle = '#F472B6';
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI * 2 * i) / 6;
        ctx.beginPath(); ctx.arc(Math.cos(a) * 11, -46 + Math.sin(a) * 11, 8, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#FACC15'; ctx.beginPath(); ctx.arc(0, -46, 8, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'campfire': {
      drawGroundShadow(26);
      ctx.strokeStyle = '#78350F'; ctx.lineWidth = 9;
      ctx.beginPath(); ctx.moveTo(-24, -4); ctx.lineTo(24, -14); ctx.moveTo(-22, -14); ctx.lineTo(22, -4); ctx.stroke();
      const flick = Math.sin(timeSec * 14) * 5;
      ctx.fillStyle = '#EA580C';
      ctx.beginPath(); ctx.moveTo(-18, -12); ctx.quadraticCurveTo(0, -68 + flick, 18, -12); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#FACC15';
      ctx.beginPath(); ctx.moveTo(-10, -12); ctx.quadraticCurveTo(0, -48 - flick, 10, -12); ctx.closePath(); ctx.fill();
      break;
    }
    case 'wave_water': {
      ctx.fillStyle = '#0EA5E9';
      ctx.beginPath(); ctx.moveTo(-70, 0);
      ctx.quadraticCurveTo(-40, -34, -10, -16);
      ctx.quadraticCurveTo(20, -42, 50, -10);
      ctx.quadraticCurveTo(70, -4, 70, 0);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#E0F2FE'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-40, -18); ctx.quadraticCurveTo(-18, -30, 0, -16); ctx.stroke();
      break;
    }
    case 'bird_flock': {
      ctx.strokeStyle = stroke; ctx.lineWidth = 3;
      const pts = [[-28, 0], [0, -18], [28, -4]];
      pts.forEach(([bx, by], i) => {
        const wing = Math.sin(timeSec * 8 + i * 1.4) * 7;
        ctx.beginPath();
        ctx.moveTo(bx - 12, by + wing); ctx.quadraticCurveTo(bx - 5, by - 8, bx, by);
        ctx.quadraticCurveTo(bx + 5, by - 8, bx + 12, by + wing);
        ctx.stroke();
      });
      break;
    }
    case 'house': {
      drawGroundShadow(52);
      const wallGrad = ctx.createLinearGradient(-44, -76, 44, 0);
      wallGrad.addColorStop(0, '#FFFFFF'); wallGrad.addColorStop(1, '#E2E8F0');
      ctx.fillStyle = wallGrad; ctx.strokeStyle = stroke; ctx.lineWidth = 2.6;
      ctx.fillRect(-44, -76, 88, 76); ctx.strokeRect(-44, -76, 88, 76);
      const roofGrad = ctx.createLinearGradient(-54, -122, 54, -76);
      roofGrad.addColorStop(0, '#FB7185'); roofGrad.addColorStop(0.5, accent || '#EF4444'); roofGrad.addColorStop(1, '#991B1B');
      ctx.fillStyle = roofGrad;
      ctx.beginPath(); ctx.moveTo(-54, -76); ctx.lineTo(0, -122); ctx.lineTo(54, -76); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#92400E'; ctx.fillRect(-14, -40, 28, 40); ctx.strokeRect(-14, -40, 28, 40);
      ctx.fillStyle = '#FDE68A'; ctx.fillRect(-34, -60, 16, 16); ctx.fillRect(18, -60, 16, 16);
      break;
    }
    case 'villa_modern': {
      drawGroundShadow(62);
      ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = stroke; ctx.lineWidth = 2.8;
      ctx.fillRect(-58, -58, 116, 58); ctx.strokeRect(-58, -58, 116, 58);
      ctx.fillStyle = '#E2E8F0';
      ctx.fillRect(-46, -104, 72, 46); ctx.strokeRect(-46, -104, 72, 46);
      ctx.fillStyle = accent;
      ctx.fillRect(-62, -62, 124, 7); ctx.fillRect(-50, -108, 80, 7);
      // Wide panoramic glass windows
      ctx.fillStyle = '#7DD3FC';
      ctx.fillRect(-38, -94, 54, 26); ctx.strokeRect(-38, -94, 54, 26);
      ctx.fillRect(-46, -44, 40, 32); ctx.strokeRect(-46, -44, 40, 32);
      ctx.fillStyle = '#78350F'; ctx.fillRect(14, -42, 26, 42); ctx.strokeRect(14, -42, 26, 42);
      break;
    }
    case 'mud_house': {
      drawGroundShadow(50);
      ctx.fillStyle = '#D97706'; ctx.strokeStyle = stroke; ctx.lineWidth = 2.8;
      ctx.fillRect(-44, -68, 88, 68); ctx.strokeRect(-44, -68, 88, 68);
      // Decorative heritage parapet
      ctx.fillStyle = '#B45309';
      for (let i = -38; i <= 38; i += 19) ctx.fillRect(i - 6, -78, 12, 10);
      // Conical thatched accent top option line
      ctx.fillStyle = '#78350F';
      ctx.beginPath(); ctx.arc(0, -24, 14, Math.PI, 0); ctx.lineTo(14, 0); ctx.lineTo(-14, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FEF3C7';
      ctx.fillRect(-32, -52, 14, 14); ctx.fillRect(18, -52, 14, 14);
      break;
    }
    case 'mosque': {
      drawGroundShadow(68);
      ctx.strokeStyle = stroke; ctx.lineWidth = 2.8;
      // Twin minarets
      ctx.fillStyle = '#FEF9C3';
      ctx.fillRect(-62, -138, 16, 138); ctx.strokeRect(-62, -138, 16, 138);
      ctx.fillRect(46, -138, 16, 138); ctx.strokeRect(46, -138, 16, 138);
      // Minaret balconies & spires
      ctx.fillStyle = '#D97706';
      ctx.fillRect(-66, -108, 24, 6); ctx.fillRect(42, -108, 24, 6);
      ctx.beginPath(); ctx.moveTo(-62, -138); ctx.lineTo(-54, -162); ctx.lineTo(-46, -138); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(46, -138); ctx.lineTo(54, -162); ctx.lineTo(62, -138); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Main sanctuary wall
      ctx.fillStyle = '#FFFBEB';
      ctx.fillRect(-46, -74, 92, 74); ctx.strokeRect(-46, -74, 92, 74);
      // Grand Dome
      ctx.fillStyle = accent === '#2563EB' ? '#0D9488' : accent;
      ctx.beginPath(); ctx.arc(0, -74, 34, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Golden Crescent finial
      ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, -108); ctx.lineTo(0, -124); ctx.stroke();
      ctx.fillStyle = '#FACC15';
      ctx.beginPath(); ctx.arc(0, -130, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFFBEB';
      ctx.beginPath(); ctx.arc(3, -132, 6, 0, Math.PI * 2); ctx.fill();
      // Arched entrance & windows
      ctx.fillStyle = '#0F172A'; ctx.strokeStyle = stroke; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(0, -28, 16, Math.PI, 0); ctx.lineTo(16, 0); ctx.lineTo(-16, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#BAE6FD';
      ctx.beginPath(); ctx.arc(-28, -42, 7, Math.PI, 0); ctx.lineTo(-21, -24); ctx.lineTo(-35, -24); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.arc(28, -42, 7, Math.PI, 0); ctx.lineTo(35, -24); ctx.lineTo(21, -24); ctx.closePath(); ctx.fill();
      break;
    }
    case 'church': {
      drawGroundShadow(62);
      ctx.strokeStyle = stroke; ctx.lineWidth = 2.8;
      // Main nave
      ctx.fillStyle = '#F1F5F9';
      ctx.fillRect(-52, -72, 104, 72); ctx.strokeRect(-52, -72, 104, 72);
      ctx.fillStyle = '#475569';
      ctx.beginPath(); ctx.moveTo(-58, -72); ctx.lineTo(0, -104); ctx.lineTo(58, -72); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Central bell tower
      ctx.fillStyle = '#E2E8F0';
      ctx.fillRect(-20, -142, 40, 72); ctx.strokeRect(-20, -142, 40, 72);
      ctx.fillStyle = accent;
      ctx.beginPath(); ctx.moveTo(-24, -142); ctx.lineTo(0, -182); ctx.lineTo(24, -142); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Cross on spire
      ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, -182); ctx.lineTo(0, -202); ctx.moveTo(-7, -195); ctx.lineTo(7, -195); ctx.stroke();
      // Rose stained glass window
      ctx.fillStyle = '#38BDF8'; ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(0, -98, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Arched door
      ctx.fillStyle = '#78350F'; ctx.strokeStyle = stroke;
      ctx.beginPath(); ctx.arc(0, -28, 14, Math.PI, 0); ctx.lineTo(14, 0); ctx.lineTo(-14, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      break;
    }
    case 'temple': {
      drawGroundShadow(64);
      ctx.strokeStyle = stroke; ctx.lineWidth = 2.8;
      // Stone base
      ctx.fillStyle = '#CBD5E1';
      ctx.fillRect(-56, -12, 112, 12); ctx.strokeRect(-56, -12, 112, 12);
      // Red pillars
      ctx.fillStyle = '#DC2626';
      for (const px of [-42, -16, 16, 42]) {
        ctx.fillRect(px - 5, -72, 10, 60); ctx.strokeRect(px - 5, -72, 10, 60);
      }
      // Tiered curved roofs
      ctx.fillStyle = '#B91C1C';
      ctx.beginPath(); ctx.moveTo(-66, -70); ctx.quadraticCurveTo(0, -104, 66, -70); ctx.lineTo(52, -58); ctx.lineTo(-52, -58); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(-30, -108, 60, 22); ctx.strokeRect(-30, -108, 60, 22);
      ctx.fillStyle = '#991B1B';
      ctx.beginPath(); ctx.moveTo(-46, -106); ctx.quadraticCurveTo(0, -138, 46, -106); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Hanging temple lantern
      ctx.fillStyle = '#FACC15';
      ctx.beginPath(); ctx.arc(0, -48, 7, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'ancient_temple': {
      drawGroundShadow(64);
      ctx.fillStyle = '#E2E8F0'; ctx.strokeStyle = stroke; ctx.lineWidth = 2.5;
      // Steps
      ctx.fillRect(-60, -10, 120, 10); ctx.strokeRect(-60, -10, 120, 10);
      ctx.fillRect(-54, -18, 108, 8); ctx.strokeRect(-54, -18, 108, 8);
      // Marble columns
      for (const px of [-40, -14, 14, 40]) {
        ctx.fillRect(px - 6, -86, 12, 68); ctx.strokeRect(px - 6, -86, 12, 68);
      }
      // Classical triangular pediment
      ctx.fillRect(-56, -96, 112, 10); ctx.strokeRect(-56, -96, 112, 10);
      ctx.beginPath(); ctx.moveTo(-60, -96); ctx.lineTo(0, -130); ctx.lineTo(60, -96); ctx.closePath(); ctx.fill(); ctx.stroke();
      break;
    }
    case 'pagoda': {
      drawGroundShadow(54);
      ctx.strokeStyle = stroke; ctx.lineWidth = 2.5;
      const tiers = [
        { y: -42, w: 68, roofW: 96, h: 42 },
        { y: -88, w: 52, roofW: 78, h: 36 },
        { y: -130, w: 36, roofW: 58, h: 32 },
      ];
      tiers.forEach((tr) => {
        ctx.fillStyle = '#FEF2F2';
        ctx.fillRect(-tr.w / 2, tr.y, tr.w, tr.h); ctx.strokeRect(-tr.w / 2, tr.y, tr.w, tr.h);
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.moveTo(-tr.roofW / 2, tr.y - 4);
        ctx.quadraticCurveTo(-tr.roofW * 0.25, tr.y - 22, 0, tr.y - 18);
        ctx.quadraticCurveTo(tr.roofW * 0.25, tr.y - 22, tr.roofW / 2, tr.y - 4);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      });
      ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(0, -146); ctx.lineTo(0, -172); ctx.stroke();
      break;
    }
    case 'pyramid': {
      ctx.fillStyle = '#F59E0B'; ctx.strokeStyle = stroke; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(-76, 0); ctx.lineTo(0, -124); ctx.lineTo(76, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#B45309';
      ctx.beginPath(); ctx.moveTo(0, -124); ctx.lineTo(76, 0); ctx.lineTo(14, 0); ctx.closePath(); ctx.fill();
      break;
    }
    case 'school_building': {
      drawGroundShadow(62);
      ctx.fillStyle = '#FEF3C7'; ctx.strokeStyle = stroke; ctx.lineWidth = 2.8;
      ctx.fillRect(-56, -78, 112, 78); ctx.strokeRect(-56, -78, 112, 78);
      ctx.fillStyle = '#DC2626';
      ctx.beginPath(); ctx.moveTo(-62, -78); ctx.lineTo(0, -108); ctx.lineTo(62, -78); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Clock
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(0, -88, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Windows & doors
      ctx.fillStyle = '#7DD3FC';
      for (const wx of [-42, -24, 14, 32]) { ctx.fillRect(wx, -62, 12, 18); ctx.strokeRect(wx, -62, 12, 18); }
      ctx.fillStyle = '#78350F'; ctx.fillRect(-10, -34, 20, 34); ctx.strokeRect(-10, -34, 20, 34);
      break;
    }
    case 'hospital': {
      drawGroundShadow(62);
      ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = stroke; ctx.lineWidth = 2.8;
      ctx.fillRect(-52, -108, 104, 108); ctx.strokeRect(-52, -108, 104, 108);
      // Red medical cross emblem
      ctx.fillStyle = '#EF4444';
      ctx.fillRect(-6, -98, 12, 32);
      ctx.fillRect(-16, -88, 32, 12);
      ctx.fillStyle = '#BAE6FD';
      for (const wx of [-38, -14, 10, 28]) ctx.fillRect(wx, -52, 12, 16);
      ctx.fillStyle = '#334155'; ctx.fillRect(-14, -28, 28, 28);
      break;
    }
    case 'building_tower': {
      drawGroundShadow(42);
      ctx.fillStyle = '#334155'; ctx.strokeStyle = stroke; ctx.lineWidth = 2.5;
      ctx.fillRect(-36, -168, 72, 168); ctx.strokeRect(-36, -168, 72, 168);
      ctx.fillStyle = '#FACC15';
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 3; c++) {
          ctx.fillRect(-24 + c * 18, -152 + r * 24, 10, 14);
        }
      }
      break;
    }
    case 'castle_tower': {
      drawGroundShadow(48);
      ctx.fillStyle = '#CBD5E1'; ctx.strokeStyle = stroke; ctx.lineWidth = 3;
      ctx.fillRect(-38, -140, 76, 140); ctx.strokeRect(-38, -140, 76, 140);
      for (let i = 0; i < 3; i++) ctx.fillRect(-38 + i * 28, -158, 20, 18);
      ctx.fillStyle = accent;
      ctx.beginPath(); ctx.moveTo(-42, -158); ctx.lineTo(0, -206); ctx.lineTo(42, -158); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#475569';
      ctx.beginPath(); ctx.arc(0, -26, 16, Math.PI, 0); ctx.lineTo(16, 0); ctx.lineTo(-16, 0); ctx.closePath(); ctx.fill();
      break;
    }
    case 'lighthouse': {
      drawGroundShadow(36);
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = stroke; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(-14, -144); ctx.lineTo(14, -144); ctx.lineTo(26, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#EF4444'; ctx.fillRect(-20, -48, 40, 24); ctx.fillRect(-17, -104, 34, 24);
      ctx.fillStyle = '#FACC15'; ctx.fillRect(-16, -162, 32, 18); ctx.strokeRect(-16, -162, 32, 18);
      // Light beam
      ctx.fillStyle = 'rgba(253, 224, 71, 0.24)';
      ctx.beginPath(); ctx.moveTo(16, -153); ctx.lineTo(140, -190); ctx.lineTo(140, -118); ctx.closePath(); ctx.fill();
      break;
    }
    case 'tent': {
      drawGroundShadow(46);
      ctx.fillStyle = accent; ctx.strokeStyle = stroke; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-48, 0); ctx.lineTo(0, -78); ctx.lineTo(48, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0F172A';
      ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(0, -34); ctx.lineTo(14, 0); ctx.closePath(); ctx.fill();
      break;
    }
    case 'bridge': {
      ctx.strokeStyle = stroke; ctx.lineWidth = 4; ctx.fillStyle = '#94A3B8';
      ctx.fillRect(-90, -36, 180, 14); ctx.strokeRect(-90, -36, 180, 14);
      ctx.beginPath(); ctx.arc(-40, 0, 32, Math.PI, 0); ctx.arc(40, 0, 32, Math.PI, 0); ctx.stroke();
      break;
    }
    case 'bookshelf': {
      drawGroundShadow(42);
      ctx.fillStyle = '#92400E'; ctx.strokeStyle = stroke; ctx.lineWidth = 3;
      ctx.fillRect(-38, -124, 76, 124); ctx.strokeRect(-38, -124, 76, 124);
      const bookColors = ['#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6'];
      for (let r = 0; r < 3; r++) {
        ctx.fillStyle = '#451A03'; ctx.fillRect(-34, -90 + r * 36, 68, 6);
        for (let b = 0; b < 5; b++) {
          ctx.fillStyle = bookColors[(r + b) % bookColors.length];
          ctx.fillRect(-30 + b * 12, -118 + r * 36, 9, 28);
        }
      }
      break;
    }
    case 'desk': {
      drawGroundShadow(48);
      ctx.fillStyle = '#A16207'; ctx.strokeStyle = stroke; ctx.lineWidth = 3;
      ctx.fillRect(-52, -52, 104, 14); ctx.strokeRect(-52, -52, 104, 14);
      ctx.fillRect(-44, -38, 12, 38); ctx.fillRect(32, -38, 12, 38);
      ctx.fillStyle = '#334155'; ctx.fillRect(-20, -82, 40, 26);
      ctx.fillStyle = '#38BDF8'; ctx.fillRect(-16, -78, 32, 18);
      break;
    }
    case 'window_frame': {
      ctx.fillStyle = '#BAE6FD'; ctx.strokeStyle = stroke; ctx.lineWidth = 4;
      ctx.fillRect(-46, -54, 92, 108); ctx.strokeRect(-46, -54, 92, 108);
      ctx.beginPath(); ctx.moveTo(0, -54); ctx.lineTo(0, 54); ctx.moveTo(-46, 0); ctx.lineTo(46, 0); ctx.stroke();
      break;
    }
    case 'plant_pot': {
      drawGroundShadow(22);
      ctx.fillStyle = '#EA580C'; ctx.strokeStyle = stroke; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(-22, -28); ctx.lineTo(22, -28); ctx.lineTo(18, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#10B981';
      ctx.beginPath(); ctx.ellipse(-12, -46, 12, 22, -0.45, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(12, -46, 12, 22, 0.45, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, -54, 10, 24, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      break;
    }
    case 'signpost': {
      drawGroundShadow(18);
      ctx.fillStyle = '#78350F'; ctx.fillRect(-5, -96, 10, 96);
      ctx.fillStyle = '#F59E0B'; ctx.strokeStyle = stroke; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-34, -84); ctx.lineTo(28, -84); ctx.lineTo(42, -72); ctx.lineTo(28, -60); ctx.lineTo(-34, -60); ctx.closePath(); ctx.fill(); ctx.stroke();
      break;
    }
    case 'lantern': {
      ctx.strokeStyle = stroke; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, -56); ctx.lineTo(0, -24); ctx.stroke();
      const lg = ctx.createRadialGradient(0, 0, 2, 0, 0, 42);
      lg.addColorStop(0, 'rgba(253, 224, 71, 0.72)'); lg.addColorStop(1, 'rgba(253, 224, 71, 0)');
      ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(0, 0, 42, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FACC15'; ctx.strokeStyle = '#B45309';
      ctx.beginPath(); ctx.roundRect(-14, -22, 28, 36, 10); ctx.fill(); ctx.stroke();
      break;
    }
    case 'rocket': {
      // Flame
      const fl = 14 + Math.sin(timeSec * 22) * 8;
      ctx.fillStyle = '#F97316';
      ctx.beginPath(); ctx.moveTo(-12, 36); ctx.lineTo(0, 36 + fl + 16); ctx.lineTo(12, 36); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#FACC15';
      ctx.beginPath(); ctx.moveTo(-6, 36); ctx.lineTo(0, 36 + fl); ctx.lineTo(6, 36); ctx.closePath(); ctx.fill();
      // Body & fins
      ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = stroke; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, -56); ctx.quadraticCurveTo(24, -18, 20, 36); ctx.lineTo(-20, 36); ctx.quadraticCurveTo(-24, -18, 0, -56); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#EF4444';
      ctx.beginPath(); ctx.moveTo(-20, 12); ctx.lineTo(-34, 42); ctx.lineTo(-14, 34); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(20, 12); ctx.lineTo(34, 42); ctx.lineTo(14, 34); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#38BDF8'; ctx.beginPath(); ctx.arc(0, -6, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      break;
    }
    case 'airplane': {
      ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = stroke; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(0, 0, 52, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = accent;
      ctx.beginPath(); ctx.moveTo(-6, -2); ctx.lineTo(-26, -32); ctx.lineTo(14, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-40, -6); ctx.lineTo(-56, -26); ctx.lineTo(-32, -10); ctx.closePath(); ctx.fill(); ctx.stroke();
      break;
    }
    case 'car': {
      drawGroundShadow(50);
      const carGrad = ctx.createLinearGradient(-50, -58, 50, -8);
      carGrad.addColorStop(0, '#FFFFFF55'); carGrad.addColorStop(0.25, accent); carGrad.addColorStop(1, '#0F172A44');
      ctx.fillStyle = accent; ctx.strokeStyle = stroke; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.roundRect(-50, -34, 100, 26, 9); ctx.fill();
      ctx.fillStyle = carGrad; ctx.fill(); ctx.stroke();
      ctx.fillStyle = accent;
      ctx.beginPath(); ctx.moveTo(-30, -34); ctx.lineTo(-16, -58); ctx.lineTo(22, -58); ctx.lineTo(36, -34); ctx.closePath(); ctx.fill(); ctx.stroke();
      const glassGrad = ctx.createLinearGradient(-22, -52, 28, -36);
      glassGrad.addColorStop(0, '#E0F2FE'); glassGrad.addColorStop(1, '#38BDF8');
      ctx.fillStyle = glassGrad;
      ctx.beginPath(); ctx.moveTo(-22, -36); ctx.lineTo(-12, -52); ctx.lineTo(18, -52); ctx.lineTo(28, -36); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.beginPath(); ctx.arc(-28, -6, 12, 0, Math.PI * 2); ctx.arc(28, -6, 12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#E2E8F0';
      ctx.beginPath(); ctx.arc(-28, -6, 5.5, 0, Math.PI * 2); ctx.arc(28, -6, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FACC15'; ctx.fillRect(44, -26, 6, 8);
      break;
    }
    case 'suv_car': {
      drawGroundShadow(54);
      ctx.fillStyle = accent; ctx.strokeStyle = stroke; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.roundRect(-54, -42, 108, 32, 8); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(-48, -68, 78, 30, 9); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#7DD3FC';
      ctx.fillRect(-40, -62, 26, 18); ctx.fillRect(-8, -62, 30, 18);
      ctx.fillStyle = '#0F172A';
      ctx.beginPath(); ctx.arc(-30, -8, 14, 0, Math.PI * 2); ctx.arc(30, -8, 14, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#E2E8F0';
      ctx.beginPath(); ctx.arc(-30, -8, 6.5, 0, Math.PI * 2); ctx.arc(30, -8, 6.5, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'sports_car': {
      drawGroundShadow(58);
      const spGrad = ctx.createLinearGradient(-58, -48, 58, -12);
      spGrad.addColorStop(0, '#FCA5A5'); spGrad.addColorStop(0.35, '#EF4444'); spGrad.addColorStop(1, '#991B1B');
      ctx.fillStyle = spGrad; ctx.strokeStyle = stroke; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-58, -12); ctx.lineTo(-56, -30); ctx.lineTo(-28, -46); ctx.lineTo(14, -46); ctx.lineTo(42, -30); ctx.lineTo(58, -22); ctx.lineTo(56, -12); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#B91C1C';
      ctx.fillRect(-58, -42, 10, 4); ctx.fillRect(-52, -40, 4, 12);
      const spGlass = ctx.createLinearGradient(-22, -42, 28, -32);
      spGlass.addColorStop(0, '#38BDF8'); spGlass.addColorStop(1, '#0F172A');
      ctx.fillStyle = spGlass;
      ctx.beginPath(); ctx.moveTo(-22, -32); ctx.lineTo(-10, -42); ctx.lineTo(12, -42); ctx.lineTo(28, -32); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.beginPath(); ctx.arc(-32, -8, 12, 0, Math.PI * 2); ctx.arc(32, -8, 12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#E2E8F0';
      ctx.beginPath(); ctx.arc(-32, -8, 5.5, 0, Math.PI * 2); ctx.arc(32, -8, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FEF08A'; ctx.fillRect(50, -21, 7, 5);
      break;
    }
    case 'taxi': {
      drawGroundShadow(50);
      ctx.fillStyle = '#FACC15'; ctx.strokeStyle = stroke; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.roundRect(-50, -34, 100, 26, 8); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-30, -34); ctx.lineTo(-16, -58); ctx.lineTo(22, -58); ctx.lineTo(36, -34); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0F172A'; ctx.fillRect(-8, -66, 20, 8);
      ctx.fillStyle = '#BAE6FD';
      ctx.beginPath(); ctx.moveTo(-22, -36); ctx.lineTo(-12, -52); ctx.lineTo(18, -52); ctx.lineTo(28, -36); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#0F172A';
      for (let i = -30; i <= 24; i += 12) ctx.fillRect(i, -24, 6, 5);
      ctx.beginPath(); ctx.arc(-28, -6, 12, 0, Math.PI * 2); ctx.arc(28, -6, 12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#E2E8F0';
      ctx.beginPath(); ctx.arc(-28, -6, 5, 0, Math.PI * 2); ctx.arc(28, -6, 5, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'police_car': {
      drawGroundShadow(52);
      ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = stroke; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.roundRect(-52, -34, 104, 26, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1E293B';
      ctx.beginPath(); ctx.moveTo(-32, -34); ctx.lineTo(-18, -58); ctx.lineTo(22, -58); ctx.lineTo(36, -34); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#2563EB'; ctx.fillRect(-50, -24, 100, 7);
      const redOn = Math.floor(timeSec * 8) % 2 === 0;
      ctx.fillStyle = redOn ? '#EF4444' : '#3B82F6';
      ctx.fillRect(-8, -67, 10, 9);
      ctx.fillStyle = redOn ? '#3B82F6' : '#EF4444';
      ctx.fillRect(2, -67, 10, 9);
      ctx.fillStyle = '#BAE6FD';
      ctx.beginPath(); ctx.moveTo(-22, -36); ctx.lineTo(-12, -52); ctx.lineTo(18, -52); ctx.lineTo(28, -36); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.beginPath(); ctx.arc(-28, -6, 12, 0, Math.PI * 2); ctx.arc(28, -6, 12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#E2E8F0';
      ctx.beginPath(); ctx.arc(-28, -6, 5.5, 0, Math.PI * 2); ctx.arc(28, -6, 5.5, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'ambulance': {
      drawGroundShadow(56);
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = stroke; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.roundRect(-56, -62, 112, 54, 9); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#EF4444';
      ctx.fillRect(-26, -50, 10, 26); ctx.fillRect(-34, -42, 26, 10);
      ctx.fillRect(-56, -24, 112, 6);
      ctx.fillStyle = Math.floor(timeSec * 7) % 2 === 0 ? '#EF4444' : '#FACC15';
      ctx.fillRect(8, -70, 16, 8);
      ctx.fillStyle = '#7DD3FC'; ctx.fillRect(26, -52, 22, 20);
      ctx.fillStyle = '#0F172A';
      ctx.beginPath(); ctx.arc(-32, -8, 12, 0, Math.PI * 2); ctx.arc(32, -8, 12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#E2E8F0';
      ctx.beginPath(); ctx.arc(-32, -8, 5.5, 0, Math.PI * 2); ctx.arc(32, -8, 5.5, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'bus': {
      drawGroundShadow(64);
      const busGrad = ctx.createLinearGradient(-64, -64, 64, -8);
      busGrad.addColorStop(0, '#FDE047'); busGrad.addColorStop(0.5, '#F59E0B'); busGrad.addColorStop(1, '#D97706');
      ctx.fillStyle = busGrad; ctx.strokeStyle = stroke; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.roundRect(-64, -64, 128, 56, 11); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#7DD3FC';
      for (let i = -54; i <= 34; i += 24) ctx.fillRect(i, -52, 18, 22);
      ctx.fillStyle = '#0F172A'; ctx.fillRect(-62, -22, 124, 4);
      ctx.beginPath(); ctx.arc(-36, -8, 12, 0, Math.PI * 2); ctx.arc(36, -8, 12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#E2E8F0';
      ctx.beginPath(); ctx.arc(-36, -8, 5.5, 0, Math.PI * 2); ctx.arc(36, -8, 5.5, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'train': {
      drawGroundShadow(68);
      ctx.fillStyle = accent; ctx.strokeStyle = stroke; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(-68, -56, 136, 48, 14); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#F8FAFC'; ctx.fillRect(-66, -28, 132, 8);
      ctx.fillStyle = '#BAE6FD';
      for (let i = -52; i <= 26; i += 26) ctx.fillRect(i, -48, 18, 16);
      ctx.fillStyle = '#0F172A';
      for (const wx of [-46, -22, 22, 46]) { ctx.beginPath(); ctx.arc(wx, -6, 8, 0, Math.PI * 2); ctx.fill(); }
      break;
    }
    case 'truck': {
      drawGroundShadow(62);
      ctx.fillStyle = '#E2E8F0'; ctx.strokeStyle = stroke; ctx.lineWidth = 3;
      ctx.fillRect(-62, -64, 80, 54); ctx.strokeRect(-62, -64, 80, 54);
      ctx.fillStyle = accent;
      ctx.beginPath(); ctx.roundRect(18, -46, 42, 36, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#BAE6FD'; ctx.fillRect(32, -40, 22, 16);
      ctx.fillStyle = '#0F172A';
      ctx.beginPath(); ctx.arc(-38, -8, 12, 0, Math.PI * 2); ctx.arc(38, -8, 12, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'motorcycle': {
      drawGroundShadow(42);
      ctx.strokeStyle = stroke; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(-28, -16, 15, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(28, -16, 15, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = accent;
      ctx.beginPath(); ctx.roundRect(-24, -40, 48, 18, 8); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(16, -40); ctx.lineTo(26, -54); ctx.lineTo(14, -56); ctx.stroke();
      break;
    }
    case 'camel_caravan': {
      drawGroundShadow(48);
      ctx.fillStyle = '#D97706'; ctx.strokeStyle = stroke; ctx.lineWidth = 2.6;
      // Legs
      ctx.lineWidth = 5; ctx.strokeStyle = '#B45309';
      const step = Math.sin(timeSec * 5) * 6;
      ctx.beginPath(); ctx.moveTo(-22, -32); ctx.lineTo(-22 + step, 0); ctx.moveTo(-10, -32); ctx.lineTo(-10 - step, 0);
      ctx.moveTo(16, -32); ctx.lineTo(16 + step, 0); ctx.moveTo(26, -32); ctx.lineTo(26 - step, 0); ctx.stroke();
      // Body + hump + neck + head
      ctx.strokeStyle = stroke; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(2, -40, 34, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(-2, -52, 16, Math.PI, 0); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(28, -42); ctx.quadraticCurveTo(44, -64, 42, -78); ctx.lineTo(58, -76); ctx.lineTo(56, -66); ctx.lineTo(44, -64); ctx.lineTo(36, -34); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Saddle cloth accent
      ctx.fillStyle = accent;
      ctx.beginPath(); ctx.roundRect(-14, -66, 24, 16, 4); ctx.fill(); ctx.stroke();
      break;
    }
    case 'rickshaw': {
      drawGroundShadow(42);
      ctx.fillStyle = '#10B981'; ctx.strokeStyle = stroke; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.roundRect(-34, -56, 56, 44, 10); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FACC15'; ctx.fillRect(-34, -28, 56, 16);
      ctx.fillStyle = '#0F172A';
      ctx.beginPath(); ctx.arc(-20, -8, 10, 0, Math.PI * 2); ctx.arc(24, -8, 10, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'boat_small': {
      ctx.fillStyle = '#92400E'; ctx.strokeStyle = stroke; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(-42, -16); ctx.lineTo(42, -16); ctx.lineTo(28, 4); ctx.lineTo(-28, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = accent;
      ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(0, -56); ctx.lineTo(26, -24); ctx.closePath(); ctx.fill(); ctx.stroke();
      break;
    }
    case 'ship': {
      ctx.fillStyle = '#92400E'; ctx.strokeStyle = stroke; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-54, -24); ctx.lineTo(54, -24); ctx.lineTo(36, 4); ctx.lineTo(-38, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = stroke; ctx.fillRect(-3, -98, 6, 74);
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.moveTo(3, -92); ctx.quadraticCurveTo(44, -64, 3, -34); ctx.closePath(); ctx.fill(); ctx.stroke();
      break;
    }
    case 'bicycle': {
      drawGroundShadow(42);
      ctx.strokeStyle = stroke; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(-28, -18, 18, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(28, -18, 18, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = accent;
      ctx.beginPath(); ctx.moveTo(-28, -18); ctx.lineTo(-4, -42); ctx.lineTo(24, -42); ctx.lineTo(28, -18); ctx.moveTo(-4, -42); ctx.lineTo(2, -18); ctx.lineTo(-28, -18); ctx.stroke();
      break;
    }
    case 'hot_air_balloon': {
      ctx.fillStyle = '#92400E'; ctx.fillRect(-12, 34, 24, 18);
      ctx.strokeStyle = stroke; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-10, 34); ctx.lineTo(-22, 6); ctx.moveTo(10, 34); ctx.lineTo(22, 6); ctx.stroke();
      ctx.fillStyle = accent;
      ctx.beginPath(); ctx.arc(0, -18, 36, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FACC15';
      ctx.beginPath(); ctx.ellipse(0, -18, 14, 36, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      break;
    }
    case 'trophy': {
      drawGroundShadow(24);
      ctx.fillStyle = '#78350F'; ctx.fillRect(-20, -10, 40, 10);
      ctx.fillStyle = '#FACC15'; ctx.strokeStyle = '#B45309'; ctx.lineWidth = 3;
      ctx.fillRect(-6, -30, 12, 20);
      ctx.beginPath(); ctx.moveTo(-26, -78); ctx.lineTo(26, -78); ctx.quadraticCurveTo(24, -26, 0, -26); ctx.quadraticCurveTo(-24, -26, -26, -78); ctx.closePath(); ctx.fill(); ctx.stroke();
      break;
    }
    case 'treasure_chest': {
      drawGroundShadow(36);
      ctx.fillStyle = '#92400E'; ctx.strokeStyle = stroke; ctx.lineWidth = 3;
      ctx.fillRect(-34, -36, 68, 36); ctx.strokeRect(-34, -36, 68, 36);
      ctx.beginPath(); ctx.arc(0, -36, 34, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FACC15'; ctx.fillRect(-8, -42, 16, 16); ctx.strokeRect(-8, -42, 16, 16);
      break;
    }
    case 'clock': {
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = stroke; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(Math.sin(timeSec * 2) * 22, -Math.cos(timeSec * 2) * 22);
      ctx.moveTo(0, 0); ctx.lineTo(Math.sin(timeSec * 0.25) * 14, -Math.cos(timeSec * 0.25) * 14);
      ctx.stroke();
      break;
    }
    case 'globe': {
      ctx.fillStyle = '#0EA5E9'; ctx.strokeStyle = stroke; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#22C55E';
      ctx.beginPath(); ctx.arc(-10, -8, 12, 0, Math.PI * 2); ctx.arc(14, 10, 10, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(0, 0, 14, 34, 0, 0, Math.PI * 2); ctx.stroke();
      break;
    }
    case 'beaker': {
      drawGroundShadow(26);
      ctx.fillStyle = 'rgba(226, 232, 240, 0.5)'; ctx.strokeStyle = stroke; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-10, -68); ctx.lineTo(-10, -40); ctx.lineTo(-30, 0); ctx.lineTo(30, 0); ctx.lineTo(10, -40); ctx.lineTo(10, -68); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = accent;
      ctx.beginPath(); ctx.moveTo(-21, -20); ctx.lineTo(21, -20); ctx.lineTo(28, -2); ctx.lineTo(-28, -2); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.arc(-6, -12, 4, 0, Math.PI * 2); ctx.arc(8, -28 + Math.sin(timeSec * 5) * 4, 3.5, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'telescope': {
      drawGroundShadow(28);
      ctx.strokeStyle = stroke; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, -46); ctx.lineTo(-24, 0); ctx.moveTo(0, -46); ctx.lineTo(24, 0); ctx.stroke();
      ctx.save(); ctx.translate(0, -50); ctx.rotate(-0.5);
      ctx.fillStyle = accent; ctx.fillRect(-34, -9, 68, 18); ctx.strokeRect(-34, -9, 68, 18);
      ctx.restore();
      break;
    }
    case 'book_open': {
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = stroke; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, -24); ctx.quadraticCurveTo(-24, -36, -44, -22); ctx.lineTo(-44, 18); ctx.quadraticCurveTo(-24, 8, 0, 22); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -24); ctx.quadraticCurveTo(24, -36, 44, -22); ctx.lineTo(44, 18); ctx.quadraticCurveTo(24, 8, 0, 22); ctx.closePath(); ctx.fill(); ctx.stroke();
      break;
    }
    case 'music_notes': {
      ctx.fillStyle = accent; ctx.strokeStyle = accent; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.ellipse(-14, 12, 10, 7, -0.35, 0, Math.PI * 2); ctx.ellipse(16, 4, 10, 7, -0.35, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-6, 10); ctx.lineTo(-6, -28); ctx.lineTo(24, -36); ctx.lineTo(24, 2); ctx.stroke();
      break;
    }
    case 'idea_bulb': {
      const ig = ctx.createRadialGradient(0, -10, 2, 0, -10, 48);
      ig.addColorStop(0, 'rgba(253, 224, 71, 0.72)'); ig.addColorStop(1, 'rgba(253, 224, 71, 0)');
      ctx.fillStyle = ig; ctx.beginPath(); ctx.arc(0, -10, 48, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FACC15'; ctx.strokeStyle = stroke; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, -12, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#64748B'; ctx.fillRect(-10, 8, 20, 14); ctx.strokeRect(-10, 8, 20, 14);
      break;
    }
    case 'heart': {
      ctx.fillStyle = '#EF4444'; ctx.strokeStyle = '#991B1B'; ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, 22);
      ctx.bezierCurveTo(-36, -6, -34, -34, 0, -14);
      ctx.bezierCurveTo(34, -34, 36, -6, 0, 22);
      ctx.fill(); ctx.stroke();
      break;
    }
    case 'coin_stack': {
      drawGroundShadow(26);
      ctx.fillStyle = '#FACC15'; ctx.strokeStyle = '#B45309'; ctx.lineWidth = 2.5;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath(); ctx.ellipse(0, -6 - i * 11, 22, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      break;
    }
    case 'gear': {
      ctx.fillStyle = '#64748B'; ctx.strokeStyle = stroke; ctx.lineWidth = 2.5;
      const teeth = 8;
      ctx.beginPath();
      for (let i = 0; i < teeth * 2; i++) {
        const a = (i / (teeth * 2)) * Math.PI * 2;
        const r = i % 2 === 0 ? 32 : 23;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      break;
    }
    case 'flag': {
      drawGroundShadow(16);
      ctx.strokeStyle = stroke; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -104); ctx.stroke();
      ctx.fillStyle = accent;
      ctx.beginPath(); ctx.moveTo(0, -102); ctx.quadraticCurveTo(26, -96 + Math.sin(timeSec * 6) * 5, 50, -88);
      ctx.lineTo(0, -68); ctx.closePath(); ctx.fill(); ctx.stroke();
      break;
    }
    case 'fire_truck': {
      drawGroundShadow(62);
      const ftGrad = ctx.createLinearGradient(-62, -62, 62, -8);
      ftGrad.addColorStop(0, '#FCA5A5'); ftGrad.addColorStop(0.28, '#DC2626'); ftGrad.addColorStop(1, '#7F1D1D');
      ctx.fillStyle = ftGrad; ctx.strokeStyle = stroke; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.roundRect(-60, -56, 84, 48, 8); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(22, -50, 38, 42, 7); ctx.fill(); ctx.stroke();
      // White stripe + silver equipment door
      ctx.fillStyle = '#F8FAFC'; ctx.fillRect(-58, -32, 80, 7);
      ctx.fillStyle = '#CBD5E1'; ctx.fillRect(-46, -48, 28, 14);
      // Roof ladder
      ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(-54, -62); ctx.lineTo(18, -62); ctx.moveTo(-54, -68); ctx.lineTo(18, -68); ctx.stroke();
      for (let lx = -48; lx <= 12; lx += 12) { ctx.beginPath(); ctx.moveTo(lx, -68); ctx.lineTo(lx, -62); ctx.stroke(); }
      // Beacon
      ctx.fillStyle = Math.floor(timeSec * 8) % 2 === 0 ? '#EF4444' : '#FACC15';
      ctx.beginPath(); ctx.roundRect(30, -58, 12, 8, 3); ctx.fill();
      ctx.fillStyle = '#7DD3FC'; ctx.fillRect(32, -44, 22, 18);
      ctx.fillStyle = '#0F172A';
      ctx.beginPath(); ctx.arc(-36, -8, 12, 0, Math.PI * 2); ctx.arc(38, -8, 12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#E2E8F0';
      ctx.beginPath(); ctx.arc(-36, -8, 5.5, 0, Math.PI * 2); ctx.arc(38, -8, 5.5, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'sailboat': {
      const hullGrad = ctx.createLinearGradient(-46, -18, 46, 4);
      hullGrad.addColorStop(0, '#B45309'); hullGrad.addColorStop(1, '#78350F');
      ctx.fillStyle = hullGrad; ctx.strokeStyle = stroke; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(-46, -14); ctx.lineTo(48, -14); ctx.lineTo(32, 4); ctx.lineTo(-32, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#451A03'; ctx.fillRect(-2, -96, 4, 82);
      const sail1 = ctx.createLinearGradient(0, -92, 36, -18);
      sail1.addColorStop(0, '#FFFFFF'); sail1.addColorStop(1, '#FED7AA');
      ctx.fillStyle = sail1;
      ctx.beginPath(); ctx.moveTo(2, -92); ctx.quadraticCurveTo(38, -56, 36, -18); ctx.lineTo(2, -18); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = accent || '#FB7185';
      ctx.beginPath(); ctx.moveTo(-2, -84); ctx.quadraticCurveTo(-28, -46, -32, -18); ctx.lineTo(-2, -18); ctx.closePath(); ctx.fill(); ctx.stroke();
      break;
    }
    case 'fruit_basket': {
      drawGroundShadow(36);
      const bGrad = ctx.createLinearGradient(-34, -22, 34, 0);
      bGrad.addColorStop(0, '#D97706'); bGrad.addColorStop(1, '#92400E');
      ctx.fillStyle = bGrad; ctx.strokeStyle = stroke; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-36, -24); ctx.lineTo(36, -24); ctx.lineTo(26, 0); ctx.lineTo(-26, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Apples, orange, grapes
      const drawFruit = (fx: number, fy: number, r: number, c1: string, c2: string) => {
        const fg = ctx.createRadialGradient(fx - r * 0.3, fy - r * 0.35, 1, fx, fy, r);
        fg.addColorStop(0, c1); fg.addColorStop(1, c2);
        ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(fx, fy, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      };
      drawFruit(-18, -32, 13, '#FCA5A5', '#DC2626');
      drawFruit(14, -34, 13, '#FEF08A', '#EAB308');
      drawFruit(0, -30, 14, '#FDBA74', '#EA580C');
      ctx.fillStyle = '#7E22CE';
      for (const [gx, gy] of [[18, -22], [24, -24], [21, -17], [15, -18]]) {
        ctx.beginPath(); ctx.arc(gx, gy, 5, 0, Math.PI * 2); ctx.fill();
      }
      break;
    }
    case 'cat_orange': {
      // Adorable Pixar Ginger Tabby Cat (matches user Collage 2!)
      drawGroundShadow(28);
      // Swishing tail
      ctx.strokeStyle = '#EA580C'; ctx.lineWidth = 9;
      ctx.beginPath();
      const tailWag = Math.sin(timeSec * 3.5) * 6;
      ctx.moveTo(16, -12); ctx.quadraticCurveTo(38 + tailWag, -18, 34 + tailWag, -42);
      ctx.stroke();
      // Fluffy body + cream chest
      const bodyG = ctx.createRadialGradient(-6, -28, 3, 0, -24, 28);
      bodyG.addColorStop(0, '#FDBA74'); bodyG.addColorStop(0.55, '#F97316'); bodyG.addColorStop(1, '#C2410C');
      ctx.fillStyle = bodyG; ctx.strokeStyle = '#7C2D12'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(0, -22, 19, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FFF7ED';
      ctx.beginPath(); ctx.ellipse(0, -18, 10, 14, 0, 0, Math.PI * 2); ctx.fill();
      // Red collar + gold bell
      ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(0, -40, 14, 0.25, Math.PI - 0.25); ctx.stroke();
      ctx.fillStyle = '#FACC15'; ctx.beginPath(); ctx.arc(0, -34, 4.5, 0, Math.PI * 2); ctx.fill();
      // Cute paws
      ctx.fillStyle = '#FFF7ED';
      ctx.beginPath(); ctx.ellipse(-10, -3, 6.5, 4.5, 0, 0, Math.PI * 2); ctx.ellipse(10, -3, 6.5, 4.5, 0, 0, Math.PI * 2); ctx.fill();
      // Pointy ears
      ctx.fillStyle = '#F97316';
      ctx.beginPath(); ctx.moveTo(-18, -62); ctx.lineTo(-24, -84); ctx.lineTo(-6, -72); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(18, -62); ctx.lineTo(24, -84); ctx.lineTo(6, -72); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FDBA74';
      ctx.beginPath(); ctx.moveTo(-16, -65); ctx.lineTo(-21, -78); ctx.lineTo(-9, -71); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(16, -65); ctx.lineTo(21, -78); ctx.lineTo(9, -71); ctx.closePath(); ctx.fill();
      // Volumetric cat head
      const headG = ctx.createRadialGradient(-6, -62, 4, 0, -56, 26);
      headG.addColorStop(0, '#FED7AA'); headG.addColorStop(0.55, '#FB923C'); headG.addColorStop(1, '#C2410C');
      ctx.fillStyle = headG;
      ctx.beginPath(); ctx.ellipse(0, -56, 23, 20, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Forehead tabby stripes
      ctx.strokeStyle = '#9A3412'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(0, -75); ctx.lineTo(0, -68); ctx.moveTo(-5, -74); ctx.lineTo(-4, -69); ctx.moveTo(5, -74); ctx.lineTo(4, -69); ctx.stroke();
      // Cream cheeks
      ctx.fillStyle = '#FFF7ED';
      ctx.beginPath(); ctx.ellipse(-7, -46, 8, 6, 0, 0, Math.PI * 2); ctx.ellipse(7, -46, 8, 6, 0, 0, Math.PI * 2); ctx.fill();
      // Large glossy emerald Pixar eyes
      for (const ex of [-9, 9]) {
        ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.ellipse(ex, -57, 6.8, 7.2, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#16A34A'; ctx.beginPath(); ctx.arc(ex, -56.5, 5.1, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(ex, -56.5, 2.8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(ex - 2, -59, 1.9, 0, Math.PI * 2); ctx.fill();
      }
      // Pink button nose & smile
      ctx.fillStyle = '#FB7185'; ctx.beginPath(); ctx.arc(0, -49, 2.6, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#7C2D12'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(-3, -46, 3, 0.1, Math.PI - 0.1); ctx.stroke();
      ctx.beginPath(); ctx.arc(3, -46, 3, 0.1, Math.PI - 0.1); ctx.stroke();
      break;
    }
    case 'dog_golden': {
      // Friendly Pixar Golden Retriever (matches user Collages 1 & 3!)
      drawGroundShadow(36);
      const dogTail = Math.sin(timeSec * 5.2) * 8;
      ctx.strokeStyle = '#D97706'; ctx.lineWidth = 9;
      ctx.beginPath(); ctx.moveTo(-22, -16); ctx.quadraticCurveTo(-40, -24 + dogTail * 0.4, -36, -40 + dogTail); ctx.stroke();
      const dBody = ctx.createRadialGradient(-4, -28, 4, 0, -22, 34);
      dBody.addColorStop(0, '#FDE68A'); dBody.addColorStop(0.6, '#F59E0B'); dBody.addColorStop(1, '#B45309');
      ctx.fillStyle = dBody; ctx.strokeStyle = '#78350F'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(-2, -22, 26, 19, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Front paws
      ctx.fillStyle = '#FCD34D';
      ctx.beginPath(); ctx.ellipse(2, -3, 7, 4.5, 0, 0, Math.PI * 2); ctx.ellipse(18, -3, 7, 4.5, 0, 0, Math.PI * 2); ctx.fill();
      // Red/blue collar + gold tag
      ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(10, -40, 14, 0.3, Math.PI - 0.2); ctx.stroke();
      ctx.fillStyle = '#FACC15'; ctx.beginPath(); ctx.arc(12, -34, 4.2, 0, Math.PI * 2); ctx.fill();
      // Floppy ears + head
      const dHead = ctx.createRadialGradient(6, -62, 4, 10, -56, 26);
      dHead.addColorStop(0, '#FEF3C7'); dHead.addColorStop(0.55, '#F59E0B'); dHead.addColorStop(1, '#B45309');
      ctx.fillStyle = '#B45309';
      ctx.beginPath(); ctx.ellipse(-10, -52, 8, 16, 0.25, 0, Math.PI * 2); ctx.ellipse(30, -52, 8, 16, -0.25, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = dHead;
      ctx.beginPath(); ctx.ellipse(10, -58, 22, 20, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Muzzle & tongue
      ctx.fillStyle = '#FEF3C7'; ctx.beginPath(); ctx.ellipse(10, -48, 12, 8.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FB7185'; ctx.beginPath(); ctx.ellipse(10, -41, 4.5, 6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.ellipse(10, -51, 4.5, 3.2, 0, 0, Math.PI * 2); ctx.fill();
      // Glossy warm brown eyes
      for (const ex of [2, 18]) {
        ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(ex, -61, 5.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#451A03'; ctx.beginPath(); ctx.arc(ex, -61, 3.7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(ex - 1.4, -62.5, 1.5, 0, Math.PI * 2); ctx.fill();
      }
      break;
    }
    case 'cow': {
      drawGroundShadow(42);
      ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(-24, -20); ctx.lineTo(-24, 0); ctx.moveTo(-10, -20); ctx.lineTo(-10, 0);
      ctx.moveTo(14, -20); ctx.lineTo(14, 0); ctx.moveTo(26, -20); ctx.lineTo(26, 0); ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = stroke; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.ellipse(0, -34, 34, 20, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0F172A';
      ctx.beginPath(); ctx.ellipse(-12, -38, 11, 8, 0.3, 0, Math.PI * 2); ctx.ellipse(12, -30, 9, 7, -0.2, 0, Math.PI * 2); ctx.fill();
      // Head + pink snout + brass bell
      ctx.fillStyle = '#FACC15'; ctx.beginPath(); ctx.arc(28, -28, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.ellipse(32, -52, 16, 15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FBCFE8'; ctx.beginPath(); ctx.ellipse(34, -44, 12, 7.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(27, -56, 3, 0, Math.PI * 2); ctx.arc(39, -56, 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#D97706';
      ctx.beginPath(); ctx.moveTo(22, -65); ctx.lineTo(18, -74); ctx.lineTo(26, -67); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(42, -65); ctx.lineTo(46, -74); ctx.lineTo(38, -67); ctx.closePath(); ctx.fill();
      break;
    }
    case 'horse': {
      drawGroundShadow(44);
      const hGrad = ctx.createRadialGradient(0, -44, 6, 0, -36, 40);
      hGrad.addColorStop(0, '#D97706'); hGrad.addColorStop(0.6, '#92400E'); hGrad.addColorStop(1, '#451A03');
      ctx.strokeStyle = '#78350F'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(-24, -24); ctx.lineTo(-26, 0); ctx.moveTo(-12, -24); ctx.lineTo(-10, 0);
      ctx.moveTo(16, -24); ctx.lineTo(14, 0); ctx.moveTo(26, -24); ctx.lineTo(28, 0); ctx.stroke();
      // Flowing dark tail & mane
      ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.moveTo(-32, -40); ctx.quadraticCurveTo(-48, -32, -44, -10); ctx.stroke();
      ctx.fillStyle = hGrad; ctx.strokeStyle = stroke; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.ellipse(0, -38, 34, 17, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Neck & head
      ctx.beginPath(); ctx.moveTo(20, -42); ctx.lineTo(30, -76); ctx.lineTo(46, -64); ctx.lineTo(40, -52); ctx.lineTo(28, -34); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(20, -48); ctx.lineTo(28, -76); ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(36, -66, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(36, -66, 1.9, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'sheep': {
      drawGroundShadow(32);
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(-16, -16); ctx.lineTo(-16, 0); ctx.moveTo(-6, -16); ctx.lineTo(-6, 0);
      ctx.moveTo(8, -16); ctx.lineTo(8, 0); ctx.moveTo(18, -16); ctx.lineTo(18, 0); ctx.stroke();
      // Fluffy overlapping wool puffs
      ctx.fillStyle = '#FFFBEB'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 2;
      for (const [wx, wy, r] of [[-18, -32, 16], [0, -38, 19], [16, -32, 16], [-8, -22, 15], [10, -22, 15]]) {
        ctx.beginPath(); ctx.arc(wx, wy, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      // Sweet peach face + floppy ears
      ctx.fillStyle = '#FDBA74'; ctx.strokeStyle = '#9A3412'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(-28, -40, 10, 5, -0.35, 0, Math.PI * 2); ctx.ellipse(2, -40, 10, 5, 0.35, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FED7AA';
      ctx.beginPath(); ctx.ellipse(-13, -36, 14, 15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(-18, -38, 2.8, 0, Math.PI * 2); ctx.arc(-8, -38, 2.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FB7185'; ctx.beginPath(); ctx.arc(-13, -30, 2.5, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'robot_helper': {
      drawGroundShadow(22);
      ctx.fillStyle = '#CBD5E1'; ctx.strokeStyle = stroke; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(-22, -62, 44, 42, 8); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(-18, -94, 36, 28, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#22D3EE';
      ctx.beginPath(); ctx.arc(-7, -80, 4.5, 0, Math.PI * 2); ctx.arc(7, -80, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = stroke; ctx.beginPath(); ctx.moveTo(0, -94); ctx.lineTo(0, -108); ctx.stroke();
      ctx.fillStyle = accent; ctx.beginPath(); ctx.arc(0, -110, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(-10, -20, 7, 20); ctx.fillRect(3, -20, 7, 20);
      break;
    }
    case 'news_desk': {
      drawGroundShadow(115);
      // Curved modern TV news anchor desk
      const deskG = ctx.createLinearGradient(-115, -58, 115, 0);
      deskG.addColorStop(0, '#0F172A');
      deskG.addColorStop(0.5, '#1E293B');
      deskG.addColorStop(1, '#0F172A');
      ctx.fillStyle = deskG;
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.roundRect(-115, -52, 230, 52, [14, 14, 4, 4]);
      ctx.fill();
      ctx.stroke();
      // Frosted glass top rim
      const topG = ctx.createLinearGradient(-122, -60, 122, -52);
      topG.addColorStop(0, '#93C5FD');
      topG.addColorStop(0.5, '#E0F2FE');
      topG.addColorStop(1, '#60A5FA');
      ctx.fillStyle = topG;
      ctx.beginPath();
      ctx.roundRect(-122, -60, 244, 11, 5);
      ctx.fill();
      // Illuminated red/accent center broadcast crest + LED stripe
      ctx.fillStyle = accent || '#DC2626';
      ctx.fillRect(-98, -32, 196, 5);
      ctx.fillStyle = '#0F172A';
      ctx.strokeStyle = '#F8FAFC';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(-36, -42, 72, 24, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = accent || '#DC2626';
      ctx.font = '900 11px Cairo, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('NEWS', 0, -30);
      // Anchor laptop prop on desk
      ctx.fillStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.moveTo(-72, -60); ctx.lineTo(-42, -60); ctx.lineTo(-36, -78); ctx.lineTo(-66, -78); ctx.closePath();
      ctx.fill();
      break;
    }
    case 'press_podium': {
      drawGroundShadow(44);
      const podG = ctx.createLinearGradient(-34, -84, 34, 0);
      podG.addColorStop(0, '#78350F');
      podG.addColorStop(0.5, '#92400E');
      podG.addColorStop(1, '#451A03');
      ctx.fillStyle = podG;
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(-30, -82, 60, 82, [4, 4, 2, 2]);
      ctx.fill();
      ctx.stroke();
      // Angled top lectern ledge
      ctx.fillStyle = '#B45309';
      ctx.beginPath();
      ctx.roundRect(-38, -88, 76, 10, 4);
      ctx.fill();
      // Official seal circle + twin gooseneck microphones
      ctx.fillStyle = '#1E3A8A';
      ctx.beginPath();
      ctx.arc(0, -50, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-14, -88); ctx.quadraticCurveTo(-18, -104, -8, -106);
      ctx.moveTo(14, -88); ctx.quadraticCurveTo(18, -104, 8, -106);
      ctx.stroke();
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.arc(-8, -106, 4.5, 0, Math.PI * 2);
      ctx.arc(8, -106, 4.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'broadcast_camera': {
      drawGroundShadow(36);
      // Heavy-duty studio/ENG tripod legs
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, -76); ctx.lineTo(-26, 0);
      ctx.moveTo(0, -76); ctx.lineTo(0, 0);
      ctx.moveTo(0, -76); ctx.lineTo(26, 0);
      ctx.stroke();
      // Camera body + matte box lens hood facing center
      ctx.fillStyle = '#0F172A';
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-24, -104, 46, 28, 6);
      ctx.fill();
      ctx.stroke();
      // Matte box lens on left/right
      ctx.fillStyle = '#334155';
      ctx.fillRect(-38, -98, 16, 16);
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.arc(-38, -90, 6, 0, Math.PI * 2);
      ctx.fill();
      // Live red tally LED
      ctx.fillStyle = Math.floor(timeSec * 3) % 2 === 0 ? '#EF4444' : '#991B1B';
      ctx.beginPath();
      ctx.arc(-10, -108, 4.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'press_mic_stand': {
      drawGroundShadow(22);
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-18, 0); ctx.lineTo(18, 0);
      ctx.moveTo(0, 0); ctx.lineTo(0, -78);
      ctx.stroke();
      // Multi-channel press mic cube cluster at top
      const mics: Array<[number, number, string]> = [[-10, -84, '#DC2626'], [0, -88, '#2563EB'], [10, -84, '#F59E0B']];
      for (const [mx, my, col] of mics) {
        ctx.fillStyle = col;
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(mx - 6, my - 6, 12, 12, 3);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#1E293B';
        ctx.beginPath();
        ctx.arc(mx, my - 10, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'satellite_van': {
      drawGroundShadow(64);
      // OB Broadcast Van body
      const vanG = ctx.createLinearGradient(-64, -64, 64, -8);
      vanG.addColorStop(0, '#FFFFFF');
      vanG.addColorStop(0.65, '#E2E8F0');
      vanG.addColorStop(1, '#94A3B8');
      ctx.fillStyle = vanG;
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.roundRect(-62, -58, 92, 50, 8);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.roundRect(26, -48, 36, 40, 7);
      ctx.fill();
      ctx.stroke();
      // Blue/red LIVE SNG livery stripe
      ctx.fillStyle = accent || '#DC2626';
      ctx.fillRect(-58, -32, 82, 8);
      ctx.fillStyle = '#38BDF8';
      ctx.fillRect(32, -42, 24, 16);
      // Roof satellite dish + mast
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(-22, -58); ctx.lineTo(-22, -78);
      ctx.stroke();
      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath();
      ctx.arc(-22, -84, 18, Math.PI * 0.15, Math.PI * 0.95);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Wheels
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(-36, -8, 11, 0, Math.PI * 2);
      ctx.arc(38, -8, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#E2E8F0';
      ctx.beginPath();
      ctx.arc(-36, -8, 5, 0, Math.PI * 2);
      ctx.arc(38, -8, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
  }

  if (isSelected) {
    ctx.strokeStyle = '#2563EB';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([6, 4]);
    ctx.strokeRect(-48, -96, 96, 108);
    ctx.setLineDash([]);
  }

  ctx.restore();
}
