import * as THREE from 'three';

export const THREE_GROUND_Y = -1.42;
export const THREE_WATER_Y = -1.24;

export type ThreeObjectCategoryId =
  | 'space'
  | 'nature'
  | 'city'
  | 'science'
  | 'heritage'
  | 'lifestyle'
  | 'fx';

export type ThreeObjectPlacement = 'ground' | 'road' | 'water' | 'sky' | 'space' | 'float_fx';

export type ThreeObjectAnimationKind =
  | 'still'
  | 'sway'
  | 'drive'
  | 'sail'
  | 'fly'
  | 'hover'
  | 'spin'
  | 'bounce'
  | 'orbit';

export type ThreeObjectKind =
  // Space & Sci-Fi (10)
  | 'rocket'
  | 'planet_ring'
  | 'satellite'
  | 'ufo'
  | 'asteroid'
  | 'space_station'
  | 'moon_crescent'
  | 'comet_star'
  | 'black_hole'
  | 'astronaut_helmet'
  // Nature & Outdoors (15)
  | 'pine_tree'
  | 'oak_tree'
  | 'palm_tree'
  | 'cherry_tree'
  | 'cactus'
  | 'bamboo'
  | 'mountain_peak'
  | 'rock_cluster'
  | 'cloud_puff'
  | 'sun_orb'
  | 'rainbow_arc'
  | 'campfire'
  | 'flower_bloom'
  | 'mushroom_3d'
  | 'snowman'
  // City, Buildings & Transport (20)
  | 'skyscraper'
  | 'house_3d'
  | 'car_3d'
  | 'bus_3d'
  | 'train_3d'
  | 'airplane'
  | 'helicopter'
  | 'hot_air_balloon'
  | 'sailboat'
  | 'submarine'
  | 'streetlamp'
  | 'traffic_light'
  | 'bridge_arch'
  | 'lighthouse'
  | 'windmill'
  | 'tent_camp'
  | 'bench_park'
  | 'fountain_3d'
  | 'solar_panel'
  | 'wind_turbine'
  // Science & Education (12)
  | 'dna_helix'
  | 'atom_model'
  | 'flask_beaker'
  | 'globe_3d'
  | 'book_stack'
  | 'graduation_cap'
  | 'lightbulb_3d'
  | 'gear_wheel'
  | 'telescope'
  | 'microscope'
  | 'server_rack'
  | 'pencil_3d'
  // Fantasy & Heritage (12)
  | 'castle_tower'
  | 'pyramid'
  | 'mosque_dome'
  | 'arch_gate'
  | 'lantern_ramadan'
  | 'pillar_marble'
  | 'crown_3d'
  | 'treasure_chest'
  | 'crystal_cluster'
  | 'potion_bottle'
  | 'shield_3d'
  | 'sword_3d'
  // Sports, Home & Lifestyle (11)
  | 'soccer_ball'
  | 'trophy_cup'
  | 'coffee_mug'
  | 'clock_3d'
  | 'heart_3d'
  | 'laptop_3d'
  | 'microphone_3d'
  | 'camera_3d'
  | 'gift_box'
  | 'bell_gold'
  | 'music_note'
  // Tech, Motion & LEGO Bricks (11)
  | 'glass_card'
  | 'gyro_ring'
  | 'neon_pillar'
  | 'energy_core'
  | 'portal_ring'
  | 'drone_3d'
  | 'coin_star'
  | 'brick_2x4'
  | 'brick_tower'
  | 'brick_tree'
  | 'brick_house';

export interface SceneThreeObject {
  id: string;
  kind: ThreeObjectKind;
  x: number; // world X (-3.8 .. 3.8)
  y: number; // world Y (auto-grounded for 'ground'/'road'/'water' objects)
  z: number; // world Z (-4.5 .. -0.8)
  scale: number; // 0.35 .. 1.8
  color?: string;
  animation: ThreeObjectAnimationKind;
  placement?: ThreeObjectPlacement;
  phase?: number;
}

export interface ThreeObjectCategoryMeta {
  id: ThreeObjectCategoryId;
  labelAr: string;
  labelEn: string;
}

export interface ThreeObjectCatalogItem {
  kind: ThreeObjectKind;
  category: ThreeObjectCategoryId;
  labelAr: string;
  labelEn: string;
  keywords: string[];
  placement: ThreeObjectPlacement;
  defaultAnimation: ThreeObjectAnimationKind;
  defaultScale: number;
  defaultColor: string;
}

export type ThreeThemeId =
  | 'space'
  | 'ocean'
  | 'nature'
  | 'desert'
  | 'city'
  | 'science'
  | 'school'
  | 'mosque'
  | 'heritage'
  | 'sports'
  | 'business'
  | 'home'
  | 'stick3d'
  | 'lego'
  | 'news'
  | 'general';

export const THREE_OBJECT_CATEGORIES: ThreeObjectCategoryMeta[] = [
  { id: 'space', labelAr: 'الفضاء', labelEn: 'Space' },
  { id: 'nature', labelAr: 'الطبيعة', labelEn: 'Nature' },
  { id: 'city', labelAr: 'المدينة والنقل', labelEn: 'City & Transport' },
  { id: 'science', labelAr: 'العلوم والتعليم', labelEn: 'Science & Study' },
  { id: 'heritage', labelAr: 'التراث والخيال', labelEn: 'Heritage & Fantasy' },
  { id: 'lifestyle', labelAr: 'الرياضة والحياة', labelEn: 'Sports & Life' },
  { id: 'fx', labelAr: 'تقنية وليغو 3D', labelEn: 'Tech & LEGO' },
];

export const THREE_OBJECT_PLACEMENT_LABELS: Record<ThreeObjectPlacement, { ar: string; en: string }> = {
  ground: { ar: 'مثبّت على الأرض', en: 'Grounded' },
  road: { ar: 'يسير على الأرض', en: 'On Road' },
  water: { ar: 'على سطح الماء', en: 'On Water' },
  sky: { ar: 'في السماء', en: 'In Sky' },
  space: { ar: 'في الفضاء', en: 'In Space' },
  float_fx: { ar: 'مؤثر بصري عائم', en: 'Floating FX' },
};

export const THREE_OBJECT_ANIMATION_OPTIONS: Array<{
  id: ThreeObjectAnimationKind;
  labelAr: string;
  labelEn: string;
}> = [
  { id: 'still', labelAr: 'ثابت على الأرض', labelEn: 'Anchored Still' },
  { id: 'sway', labelAr: 'تمايل ريح خفيف', labelEn: 'Gentle Sway' },
  { id: 'drive', labelAr: 'حركة على الطريق', labelEn: 'Drive on Ground' },
  { id: 'sail', labelAr: 'تمايل على الماء', labelEn: 'Sail on Water' },
  { id: 'fly', labelAr: 'تحليق في السماء', labelEn: 'Fly Across Sky' },
  { id: 'hover', labelAr: 'طفو ناعم', labelEn: 'Hover' },
  { id: 'spin', labelAr: 'دوران', labelEn: 'Spin' },
  { id: 'bounce', labelAr: 'ارتداد فيزيائي', labelEn: 'Bounce' },
  { id: 'orbit', labelAr: 'مدار', labelEn: 'Orbit' },
];

export const THREE_OBJECT_CATALOG: ThreeObjectCatalogItem[] = [
  // Space & Sci-Fi
  { kind: 'rocket', category: 'space', labelAr: 'صاروخ فضائي', labelEn: 'Space Rocket', keywords: ['صاروخ', 'فضاء', 'قمر', 'مريخ', 'rocket', 'space', 'launch', 'mars', 'moon', 'fusée'], placement: 'space', defaultAnimation: 'hover', defaultScale: 0.92, defaultColor: '#ef4444' },
  { kind: 'planet_ring', category: 'space', labelAr: 'كوكب بحلقات', labelEn: 'Ringed Planet', keywords: ['كوكب', 'زحل', 'نجوم', 'مجرة', 'planet', 'saturn', 'orbit', 'galaxy', 'planète'], placement: 'space', defaultAnimation: 'spin', defaultScale: 0.88, defaultColor: '#f59e0b' },
  { kind: 'satellite', category: 'space', labelAr: 'قمر صناعي', labelEn: 'Satellite', keywords: ['قمر صناعي', 'اتصال', 'فضاء', 'satellite', 'signal', 'orbit'], placement: 'space', defaultAnimation: 'orbit', defaultScale: 0.8, defaultColor: '#38bdf8' },
  { kind: 'ufo', category: 'space', labelAr: 'صحن طائر', labelEn: 'UFO Ship', keywords: ['فضائي', 'صحن', 'خيال', 'ufo', 'alien', 'sci-fi'], placement: 'sky', defaultAnimation: 'fly', defaultScale: 0.82, defaultColor: '#22d3ee' },
  { kind: 'asteroid', category: 'space', labelAr: 'كويكب صخري', labelEn: 'Asteroid', keywords: ['كويكب', 'نيزك', 'مذنب', 'asteroid', 'meteor', 'rock'], placement: 'space', defaultAnimation: 'spin', defaultScale: 0.68, defaultColor: '#78716c' },
  { kind: 'space_station', category: 'space', labelAr: 'محطة فضاء', labelEn: 'Space Station', keywords: ['محطة', 'فضاء', 'station', 'iss', 'space'], placement: 'space', defaultAnimation: 'spin', defaultScale: 0.84, defaultColor: '#cbd5e1' },
  { kind: 'moon_crescent', category: 'space', labelAr: 'هلال مضيء', labelEn: 'Crescent Moon', keywords: ['هلال', 'قمر', 'ليل', 'رمضان', 'عيد', 'moon', 'night', 'ramadan', 'crescent'], placement: 'sky', defaultAnimation: 'still', defaultScale: 0.88, defaultColor: '#fde68a' },
  { kind: 'comet_star', category: 'space', labelAr: 'مذنب متوهج', labelEn: 'Glowing Comet', keywords: ['مذنب', 'شهاب', 'سماء', 'comet', 'meteor', 'shooting star'], placement: 'sky', defaultAnimation: 'fly', defaultScale: 0.72, defaultColor: '#7dd3fc' },
  { kind: 'black_hole', category: 'space', labelAr: 'ثقب أسود', labelEn: 'Black Hole', keywords: ['ثقب', 'فضاء', 'كون', 'فيزياء', 'black hole', 'cosmos', 'gravity'], placement: 'space', defaultAnimation: 'spin', defaultScale: 0.88, defaultColor: '#f97316' },
  { kind: 'astronaut_helmet', category: 'space', labelAr: 'خوذة رائد فضاء', labelEn: 'Astronaut Helmet', keywords: ['رائد', 'خوذة', 'فضاء', 'astronaut', 'helmet', 'nasa'], placement: 'space', defaultAnimation: 'hover', defaultScale: 0.78, defaultColor: '#e2e8f0' },

  // Nature & Outdoors
  { kind: 'pine_tree', category: 'nature', labelAr: 'شجرة صنوبر', labelEn: 'Pine Tree', keywords: ['غابة', 'شجرة', 'صنوبر', 'ثلج', 'جبل', 'pine', 'forest', 'tree', 'snow', 'winter', 'forêt'], placement: 'ground', defaultAnimation: 'sway', defaultScale: 1.0, defaultColor: '#15803d' },
  { kind: 'oak_tree', category: 'nature', labelAr: 'شجرة خضراء', labelEn: 'Oak Tree', keywords: ['حديقة', 'طبيعة', 'شجرة', 'قرية', 'park', 'nature', 'tree', 'garden', 'oak'], placement: 'ground', defaultAnimation: 'sway', defaultScale: 1.0, defaultColor: '#22c55e' },
  { kind: 'palm_tree', category: 'nature', labelAr: 'نخلة', labelEn: 'Palm Tree', keywords: ['نخلة', 'صحراء', 'شاطئ', 'واحة', 'بحر', 'palm', 'beach', 'desert', 'oasis'], placement: 'ground', defaultAnimation: 'sway', defaultScale: 1.04, defaultColor: '#16a34a' },
  { kind: 'cherry_tree', category: 'nature', labelAr: 'شجرة ساكورا وردية', labelEn: 'Cherry Blossom Tree', keywords: ['ساكورا', 'ربيع', 'يابان', 'جيبلي', 'ورد', 'cherry', 'sakura', 'spring', 'blossom'], placement: 'ground', defaultAnimation: 'sway', defaultScale: 1.0, defaultColor: '#f472b6' },
  { kind: 'cactus', category: 'nature', labelAr: 'صبار صحراوي', labelEn: 'Desert Cactus', keywords: ['صبار', 'صحراء', 'cactus', 'desert', 'sand'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.88, defaultColor: '#15803d' },
  { kind: 'bamboo', category: 'nature', labelAr: 'أغصان خيزران', labelEn: 'Bamboo Grove', keywords: ['خيزران', 'غابة', 'آسيا', 'جيبلي', 'bamboo', 'zen', 'forest'], placement: 'ground', defaultAnimation: 'sway', defaultScale: 1.0, defaultColor: '#4d7c0f' },
  { kind: 'mountain_peak', category: 'nature', labelAr: 'قمة جبل', labelEn: 'Mountain Peak', keywords: ['جبل', 'قمم', 'طبيعة', 'mountain', 'peak', 'hill', 'montagne'], placement: 'ground', defaultAnimation: 'still', defaultScale: 1.18, defaultColor: '#64748b' },
  { kind: 'rock_cluster', category: 'nature', labelAr: 'صخور طبيعية', labelEn: 'Rock Cluster', keywords: ['صخر', 'حجر', 'وادي', 'rock', 'stone', 'cliff'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.85, defaultColor: '#78716c' },
  { kind: 'cloud_puff', category: 'nature', labelAr: 'سحابة 3D', labelEn: '3D Cloud', keywords: ['سحابة', 'سماء', 'مطر', 'غيوم', 'cloud', 'sky', 'weather', 'nuage'], placement: 'sky', defaultAnimation: 'fly', defaultScale: 0.88, defaultColor: '#f8fafc' },
  { kind: 'sun_orb', category: 'nature', labelAr: 'شمس مشرقة', labelEn: 'Radiant Sun', keywords: ['شمس', 'صباح', 'فجر', 'نور', 'صيف', 'sun', 'solar', 'morning', 'soleil'], placement: 'sky', defaultAnimation: 'spin', defaultScale: 0.82, defaultColor: '#facc15' },
  { kind: 'rainbow_arc', category: 'nature', labelAr: 'قوس قزح', labelEn: 'Rainbow Arc', keywords: ['قوس قزح', 'سماء', 'أمل', 'ألوان', 'مطر', 'rainbow', 'hope', 'sky', 'color'], placement: 'sky', defaultAnimation: 'still', defaultScale: 1.18, defaultColor: '#38bdf8' },
  { kind: 'campfire', category: 'nature', labelAr: 'نار مخيم', labelEn: 'Campfire', keywords: ['مخيم', 'نار', 'تخييم', 'ليل', 'camp', 'fire', 'tent'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.85, defaultColor: '#f97316' },
  { kind: 'flower_bloom', category: 'nature', labelAr: 'زهرة ثلاثية', labelEn: '3D Flower', keywords: ['زهرة', 'وردة', 'ربيع', 'حديقة', 'flower', 'spring', 'bloom', 'fleur'], placement: 'ground', defaultAnimation: 'sway', defaultScale: 0.72, defaultColor: '#f43f5e' },
  { kind: 'mushroom_3d', category: 'nature', labelAr: 'فطر غابة', labelEn: 'Forest Mushroom', keywords: ['فطر', 'غابة', 'جيبلي', 'خيال', 'mushroom', 'forest', 'toadstool'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.76, defaultColor: '#dc2626' },
  { kind: 'snowman', category: 'nature', labelAr: 'رجل ثلج', labelEn: 'Snowman', keywords: ['ثلج', 'شتاء', 'برد', 'snowman', 'snow', 'winter'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.9, defaultColor: '#f8fafc' },

  // City, Buildings & Transport
  { kind: 'skyscraper', category: 'city', labelAr: 'ناطحة سحاب', labelEn: 'Skyscraper', keywords: ['مدينة', 'برج', 'بناية', 'اقتصاد', 'city', 'tower', 'skyscraper', 'building', 'ville'], placement: 'ground', defaultAnimation: 'still', defaultScale: 1.05, defaultColor: '#3b82f6' },
  { kind: 'house_3d', category: 'city', labelAr: 'منزل دافئ', labelEn: 'Cozy House', keywords: ['بيت', 'منزل', 'أسرة', 'قرية', 'house', 'home', 'family', 'maison'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.96, defaultColor: '#ea580c' },
  { kind: 'car_3d', category: 'city', labelAr: 'سيارة 3D', labelEn: '3D Car', keywords: ['سيارة', 'شارع', 'سفر', 'طريق', 'car', 'drive', 'road', 'traffic', 'voiture'], placement: 'road', defaultAnimation: 'drive', defaultScale: 0.85, defaultColor: '#e11d48' },
  { kind: 'bus_3d', category: 'city', labelAr: 'حافلة مدرسية', labelEn: 'School Bus', keywords: ['حافلة', 'باص', 'مدرسة', 'طريق', 'bus', 'school', 'transport'], placement: 'road', defaultAnimation: 'drive', defaultScale: 0.88, defaultColor: '#facc15' },
  { kind: 'train_3d', category: 'city', labelAr: 'قطار سريع', labelEn: 'Express Train', keywords: ['قطار', 'سفر', 'محطة', 'train', 'rail', 'express'], placement: 'road', defaultAnimation: 'drive', defaultScale: 0.88, defaultColor: '#0284c7' },
  { kind: 'airplane', category: 'city', labelAr: 'طائرة', labelEn: 'Airplane', keywords: ['طائرة', 'سفر', 'مطار', 'رحلة', 'طيران', 'plane', 'flight', 'travel', 'avion'], placement: 'sky', defaultAnimation: 'fly', defaultScale: 0.82, defaultColor: '#e2e8f0' },
  { kind: 'helicopter', category: 'city', labelAr: 'مروحية', labelEn: 'Helicopter', keywords: ['مروحية', 'هليكوبتر', 'إنقاذ', 'helicopter', 'chopper', 'sky'], placement: 'sky', defaultAnimation: 'fly', defaultScale: 0.82, defaultColor: '#ef4444' },
  { kind: 'hot_air_balloon', category: 'city', labelAr: 'منطاد ملون', labelEn: 'Hot Air Balloon', keywords: ['منطاد', 'سفر', 'مغامرة', 'سماء', 'balloon', 'adventure', 'sky'], placement: 'sky', defaultAnimation: 'hover', defaultScale: 0.86, defaultColor: '#f97316' },
  { kind: 'sailboat', category: 'city', labelAr: 'قارب شراعي', labelEn: 'Sailboat', keywords: ['بحر', 'سفينة', 'قارب', 'محيط', 'شاطئ', 'boat', 'ship', 'ocean', 'sea', 'sail', 'mer'], placement: 'water', defaultAnimation: 'sail', defaultScale: 0.94, defaultColor: '#0284c7' },
  { kind: 'submarine', category: 'city', labelAr: 'غواصة بحرية', labelEn: 'Submarine', keywords: ['غواصة', 'محيط', 'أعماق', 'بحر', 'submarine', 'deep', 'ocean'], placement: 'water', defaultAnimation: 'sail', defaultScale: 0.88, defaultColor: '#f59e0b' },
  { kind: 'streetlamp', category: 'city', labelAr: 'مصباح شارع', labelEn: 'Street Lamp', keywords: ['شارع', 'ليل', 'مصباح', 'إضاءة', 'street', 'lamp', 'night', 'light'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.92, defaultColor: '#fbbf24' },
  { kind: 'traffic_light', category: 'city', labelAr: 'إشارة مرور', labelEn: 'Traffic Light', keywords: ['مرور', 'شارع', 'إشارة', 'أمان', 'traffic', 'signal', 'road'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.92, defaultColor: '#334155' },
  { kind: 'bridge_arch', category: 'city', labelAr: 'جسر معماري', labelEn: 'Arch Bridge', keywords: ['جسر', 'عبور', 'نهر', 'مدينة', 'bridge', 'river', 'arch'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.98, defaultColor: '#94a3b8' },
  { kind: 'lighthouse', category: 'city', labelAr: 'منارة بحرية', labelEn: 'Lighthouse', keywords: ['منارة', 'شاطئ', 'بحر', 'سفينة', 'lighthouse', 'coast', 'ocean'], placement: 'ground', defaultAnimation: 'still', defaultScale: 1.0, defaultColor: '#e11d48' },
  { kind: 'windmill', category: 'city', labelAr: 'طاحونة هوائية', labelEn: 'Country Windmill', keywords: ['طاحونة', 'قرية', 'مزرعة', 'ريح', 'windmill', 'farm', 'village'], placement: 'ground', defaultAnimation: 'still', defaultScale: 1.0, defaultColor: '#b45309' },
  { kind: 'tent_camp', category: 'city', labelAr: 'خيمة تخييم', labelEn: 'Camping Tent', keywords: ['خيمة', 'تخييم', 'رحلة', 'غابة', 'tent', 'camp', 'outdoor'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.92, defaultColor: '#f97316' },
  { kind: 'bench_park', category: 'city', labelAr: 'مقعد حديقة', labelEn: 'Park Bench', keywords: ['مقعد', 'حديقة', 'استراحة', 'bench', 'park', 'seat'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.88, defaultColor: '#92400e' },
  { kind: 'fountain_3d', category: 'city', labelAr: 'نافورة ماء', labelEn: 'Water Fountain', keywords: ['نافورة', 'ساحة', 'حديقة', 'ماء', 'fountain', 'plaza', 'water'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.92, defaultColor: '#38bdf8' },
  { kind: 'solar_panel', category: 'city', labelAr: 'لوح طاقة شمسية', labelEn: 'Solar Panel', keywords: ['طاقة شمسية', 'بيئة', 'كهرباء', 'solar', 'energy', 'green'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.92, defaultColor: '#0284c7' },
  { kind: 'wind_turbine', category: 'city', labelAr: 'توربين رياح', labelEn: 'Wind Turbine', keywords: ['رياح', 'طاقة', 'مستقبل', 'بيئة', 'turbine', 'wind', 'clean energy'], placement: 'ground', defaultAnimation: 'still', defaultScale: 1.05, defaultColor: '#e2e8f0' },

  // Science & Education
  { kind: 'dna_helix', category: 'science', labelAr: 'حلزون DNA', labelEn: 'DNA Helix', keywords: ['طب', 'جينات', 'علوم', 'أحياء', 'مختبر', 'dna', 'health', 'bio', 'science', 'medical'], placement: 'float_fx', defaultAnimation: 'spin', defaultScale: 0.88, defaultColor: '#06b6d4' },
  { kind: 'atom_model', category: 'science', labelAr: 'نموذج ذرة', labelEn: 'Atom Model', keywords: ['ذرة', 'فيزياء', 'كيمياء', 'طاقة', 'علم', 'atom', 'physics', 'energy', 'quantum', 'science'], placement: 'float_fx', defaultAnimation: 'spin', defaultScale: 0.84, defaultColor: '#38bdf8' },
  { kind: 'flask_beaker', category: 'science', labelAr: 'دورق مختبر', labelEn: 'Lab Flask', keywords: ['مختبر', 'كيمياء', 'تجربة', 'دواء', 'lab', 'flask', 'chemistry', 'experiment'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.86, defaultColor: '#10b981' },
  { kind: 'globe_3d', category: 'science', labelAr: 'كرة أرضية', labelEn: '3D Globe', keywords: ['عالم', 'جغرافيا', 'أرض', 'دول', 'خريطة', 'globe', 'world', 'earth', 'map', 'monde'], placement: 'ground', defaultAnimation: 'spin', defaultScale: 0.9, defaultColor: '#2563eb' },
  { kind: 'book_stack', category: 'science', labelAr: 'مجموعة كتب', labelEn: 'Book Stack', keywords: ['كتاب', 'دراسة', 'مدرسة', 'قراءة', 'تعليم', 'book', 'school', 'study', 'read', 'livre'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.9, defaultColor: '#8b5cf6' },
  { kind: 'graduation_cap', category: 'science', labelAr: 'قبعة تخرج', labelEn: 'Graduation Cap', keywords: ['تخرج', 'جامعة', 'نجاح', 'شهادة', 'مدرسة', 'graduation', 'university', 'success', 'degree'], placement: 'float_fx', defaultAnimation: 'hover', defaultScale: 0.82, defaultColor: '#1e293b' },
  { kind: 'lightbulb_3d', category: 'science', labelAr: 'مصباح فكرة', labelEn: 'Idea Lightbulb', keywords: ['فكرة', 'إبداع', 'اختراع', 'ذكاء', 'idea', 'lightbulb', 'innovation', 'smart'], placement: 'float_fx', defaultAnimation: 'hover', defaultScale: 0.78, defaultColor: '#facc15' },
  { kind: 'gear_wheel', category: 'science', labelAr: 'ترس ميكانيكي', labelEn: 'Gear Wheel', keywords: ['مصنع', 'آلة', 'تطوير', 'هندسة', 'نظام', 'gear', 'engine', 'system', 'machine', 'tech'], placement: 'float_fx', defaultAnimation: 'spin', defaultScale: 0.82, defaultColor: '#f59e0b' },
  { kind: 'telescope', category: 'science', labelAr: 'تلسكوب فلكي', labelEn: 'Telescope', keywords: ['تلسكوب', 'نجوم', 'فلك', 'مرصد', 'telescope', 'astronomy', 'stars'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.94, defaultColor: '#334155' },
  { kind: 'microscope', category: 'science', labelAr: 'مجهر مختبر', labelEn: 'Microscope', keywords: ['مجهر', 'مختبر', 'طب', 'أحياء', 'microscope', 'lab', 'biology'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.92, defaultColor: '#e2e8f0' },
  { kind: 'server_rack', category: 'science', labelAr: 'خادم ذكاء اصطناعي', labelEn: 'AI Server Rack', keywords: ['خادم', 'ذكاء', 'بيانات', 'برمجة', 'سحابة', 'server', 'ai', 'data', 'cloud', 'opus'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.95, defaultColor: '#0f172a' },
  { kind: 'pencil_3d', category: 'science', labelAr: 'قلم رسم وتعليم', labelEn: 'Giant Pencil', keywords: ['قلم', 'رسم', 'مدرسة', 'كتابة', 'pencil', 'draw', 'write', 'school'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.88, defaultColor: '#facc15' },

  // Fantasy & Heritage
  { kind: 'castle_tower', category: 'heritage', labelAr: 'برج قلعة', labelEn: 'Castle Tower', keywords: ['قلعة', 'تاريخ', 'ملك', 'مملكة', 'خيال', 'castle', 'kingdom', 'history', 'tower', 'château'], placement: 'ground', defaultAnimation: 'still', defaultScale: 1.0, defaultColor: '#94a3b8' },
  { kind: 'pyramid', category: 'heritage', labelAr: 'هرم ذهبي', labelEn: 'Pyramid', keywords: ['هرم', 'مصر', 'صحراء', 'حضارة', 'تاريخ', 'pyramid', 'egypt', 'desert', 'ancient'], placement: 'ground', defaultAnimation: 'still', defaultScale: 1.08, defaultColor: '#eab308' },
  { kind: 'mosque_dome', category: 'heritage', labelAr: 'قبة مسجد', labelEn: 'Mosque Dome', keywords: ['مسجد', 'جامع', 'رمضان', 'عيد', 'إسلام', 'صلاة', 'mosque', 'dome', 'ramadan', 'islam'], placement: 'ground', defaultAnimation: 'still', defaultScale: 1.06, defaultColor: '#059669' },
  { kind: 'arch_gate', category: 'heritage', labelAr: 'بوابة أثرية', labelEn: 'Heritage Arch Gate', keywords: ['بوابة', 'قوس', 'تاريخ', 'أندلس', 'arch', 'gate', 'heritage'], placement: 'ground', defaultAnimation: 'still', defaultScale: 1.0, defaultColor: '#d97706' },
  { kind: 'lantern_ramadan', category: 'heritage', labelAr: 'فانوس مضيء', labelEn: 'Heritage Lantern', keywords: ['فانوس', 'رمضان', 'نور', 'عيد', 'lantern', 'ramadan', 'lamp'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.86, defaultColor: '#f59e0b' },
  { kind: 'pillar_marble', category: 'heritage', labelAr: 'عمود رخامي', labelEn: 'Marble Pillar', keywords: ['عمود', 'معبد', 'حضارة', 'قصر', 'pillar', 'temple', 'marble'], placement: 'ground', defaultAnimation: 'still', defaultScale: 1.0, defaultColor: '#e2e8f0' },
  { kind: 'crown_3d', category: 'heritage', labelAr: 'تاج ملكي', labelEn: 'Royal Crown', keywords: ['تاج', 'ملك', 'أفضل', 'قمة', 'نصر', 'crown', 'king', 'royal', 'winner'], placement: 'float_fx', defaultAnimation: 'spin', defaultScale: 0.78, defaultColor: '#eab308' },
  { kind: 'treasure_chest', category: 'heritage', labelAr: 'صندوق كنز', labelEn: 'Treasure Chest', keywords: ['كنز', 'ذهب', 'مغامرة', 'ثروة', 'treasure', 'gold', 'chest', 'adventure'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.88, defaultColor: '#b45309' },
  { kind: 'crystal_cluster', category: 'heritage', labelAr: 'بلورات كريستال', labelEn: 'Crystal Cluster', keywords: ['كريستال', 'سحر', 'كهف', 'طاقة', 'جوهرة', 'crystal', 'magic', 'gem'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.92, defaultColor: '#a855f7' },
  { kind: 'potion_bottle', category: 'heritage', labelAr: 'قارورة سحرية', labelEn: 'Magic Potion', keywords: ['سحر', 'قارورة', 'إكسير', 'خيال', 'potion', 'magic', 'elixir'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.82, defaultColor: '#ec4899' },
  { kind: 'shield_3d', category: 'heritage', labelAr: 'درع حماية', labelEn: 'Shield', keywords: ['درع', 'أمان', 'حماية', 'بطل', 'شجاعة', 'shield', 'security', 'protect', 'hero'], placement: 'float_fx', defaultAnimation: 'sway', defaultScale: 0.82, defaultColor: '#2563eb' },
  { kind: 'sword_3d', category: 'heritage', labelAr: 'سيف فارس', labelEn: 'Knight Sword', keywords: ['سيف', 'فارس', 'معركة', 'تاريخ', 'sword', 'knight', 'battle'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.9, defaultColor: '#cbd5e1' },

  // Sports, Home & Lifestyle
  { kind: 'soccer_ball', category: 'lifestyle', labelAr: 'كرة قدم', labelEn: 'Soccer Ball', keywords: ['كرة', 'ملعب', 'رياضة', 'مباراة', 'هدف', 'soccer', 'football', 'sport', 'goal'], placement: 'ground', defaultAnimation: 'bounce', defaultScale: 0.76, defaultColor: '#ffffff' },
  { kind: 'trophy_cup', category: 'lifestyle', labelAr: 'كأس بطولة', labelEn: 'Trophy Cup', keywords: ['كأس', 'بطولة', 'فوز', 'نجاح', 'جائزة', 'trophy', 'win', 'champion', 'award'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.92, defaultColor: '#f59e0b' },
  { kind: 'coffee_mug', category: 'lifestyle', labelAr: 'كوب قهوة', labelEn: 'Coffee Mug', keywords: ['قهوة', 'مقهى', 'صباح', 'عمل', 'استراحة', 'coffee', 'cafe', 'tea', 'mug'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.8, defaultColor: '#d97706' },
  { kind: 'clock_3d', category: 'lifestyle', labelAr: 'ساعة وقت', labelEn: '3D Clock', keywords: ['وقت', 'ساعة', 'تنظيم', 'موعد', 'تاريخ', 'clock', 'time', 'schedule', 'hour'], placement: 'float_fx', defaultAnimation: 'sway', defaultScale: 0.8, defaultColor: '#0ea5e9' },
  { kind: 'heart_3d', category: 'lifestyle', labelAr: 'قلب نابض', labelEn: '3D Heart', keywords: ['حب', 'قلب', 'صحة', 'أسرة', 'عطاء', 'heart', 'love', 'care', 'health'], placement: 'float_fx', defaultAnimation: 'hover', defaultScale: 0.76, defaultColor: '#e11d48' },
  { kind: 'laptop_3d', category: 'lifestyle', labelAr: 'حاسوب محمول', labelEn: 'Laptop', keywords: ['حاسوب', 'برمجة', 'ذكاء', 'شغل', 'تقنية', 'laptop', 'code', 'ai', 'computer', 'work'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.9, defaultColor: '#475569' },
  { kind: 'microphone_3d', category: 'lifestyle', labelAr: 'ميكروفون بودكاست', labelEn: 'Microphone', keywords: ['صوت', 'بودكاست', 'موسيقى', 'راديو', 'مقابلة', 'mic', 'podcast', 'audio', 'voice', 'music'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.88, defaultColor: '#6366f1' },
  { kind: 'camera_3d', category: 'lifestyle', labelAr: 'كاميرا تصوير', labelEn: 'Cinema Camera', keywords: ['كاميرا', 'تصوير', 'فيديو', 'سينما', 'camera', 'film', 'video'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.84, defaultColor: '#1e293b' },
  { kind: 'gift_box', category: 'lifestyle', labelAr: 'صندوق هدية', labelEn: 'Gift Box', keywords: ['هدية', 'مفاجأة', 'حفلة', 'عيد', 'gift', 'present', 'party'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.84, defaultColor: '#e11d48' },
  { kind: 'bell_gold', category: 'lifestyle', labelAr: 'جرس ذهبي', labelEn: 'Golden Bell', keywords: ['جرس', 'تنبيه', 'مدرسة', 'اشترك', 'bell', 'alert', 'subscribe'], placement: 'float_fx', defaultAnimation: 'sway', defaultScale: 0.78, defaultColor: '#eab308' },
  { kind: 'music_note', category: 'lifestyle', labelAr: 'نوتة موسيقية', labelEn: 'Music Note', keywords: ['موسيقى', 'أغنية', 'لحن', 'نغمة', 'music', 'note', 'song', 'melody'], placement: 'float_fx', defaultAnimation: 'hover', defaultScale: 0.78, defaultColor: '#a855f7' },

  // Tech, Motion & LEGO Bricks
  { kind: 'glass_card', category: 'fx', labelAr: 'بطاقة زجاجية', labelEn: 'Glass Card', keywords: ['بيانات', 'بطاقة', 'أوبوس', 'تقرير', 'عرض', 'card', 'data', 'opus', 'dashboard'], placement: 'float_fx', defaultAnimation: 'hover', defaultScale: 0.92, defaultColor: '#d97757' },
  { kind: 'gyro_ring', category: 'fx', labelAr: 'حلقة جيروسكوب', labelEn: 'Gyro Ring', keywords: ['مدار', 'حلقة', 'طاقة', 'موشن', 'ring', 'gyro', 'motion', 'tech'], placement: 'float_fx', defaultAnimation: 'spin', defaultScale: 0.9, defaultColor: '#38bdf8' },
  { kind: 'neon_pillar', category: 'fx', labelAr: 'عمود نيون', labelEn: 'Neon Pillar', keywords: ['نيون', 'حلبة', 'ستيك مان', 'مسرح', 'neon', 'arena', 'pillar', 'stage'], placement: 'ground', defaultAnimation: 'still', defaultScale: 1.0, defaultColor: '#22d3ee' },
  { kind: 'energy_core', category: 'fx', labelAr: 'نواة طاقة', labelEn: 'Energy Core', keywords: ['طاقة', 'كهرباء', 'قوة', 'مستقبل', 'energy', 'core', 'power', 'future'], placement: 'float_fx', defaultAnimation: 'spin', defaultScale: 0.78, defaultColor: '#818cf8' },
  { kind: 'portal_ring', category: 'fx', labelAr: 'بوابة زمنية 3D', labelEn: 'Portal Gate', keywords: ['بوابة', 'زمن', 'مستقبل', 'بعد آخر', 'portal', 'gate', 'sci-fi'], placement: 'ground', defaultAnimation: 'still', defaultScale: 1.05, defaultColor: '#8b5cf6' },
  { kind: 'drone_3d', category: 'fx', labelAr: 'درون طائر', labelEn: '3D Drone', keywords: ['درون', 'تصوير', 'تقنية', 'طائر', 'drone', 'robot', 'tech'], placement: 'sky', defaultAnimation: 'fly', defaultScale: 0.82, defaultColor: '#334155' },
  { kind: 'coin_star', category: 'fx', labelAr: 'عملة ونجمة', labelEn: 'Gold Coin Star', keywords: ['مال', 'اقتصاد', 'ربح', 'عملة', 'نجمة', 'money', 'finance', 'coin', 'star', 'profit'], placement: 'float_fx', defaultAnimation: 'spin', defaultScale: 0.76, defaultColor: '#facc15' },
  { kind: 'brick_2x4', category: 'fx', labelAr: 'مكعب ليغو 2×4', labelEn: 'LEGO Brick 2×4', keywords: ['ليغو', 'مكعب', 'بناء', 'لعب', 'lego', 'brick', 'block', 'toy'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.86, defaultColor: '#e11d48' },
  { kind: 'brick_tower', category: 'fx', labelAr: 'برج ليغو ملون', labelEn: 'LEGO Tower', keywords: ['ليغو', 'برج', 'بناء', 'lego', 'tower', 'bricks'], placement: 'ground', defaultAnimation: 'still', defaultScale: 1.0, defaultColor: '#2563eb' },
  { kind: 'brick_tree', category: 'fx', labelAr: 'شجرة ليغو', labelEn: 'LEGO Tree', keywords: ['ليغو', 'شجرة', 'حديقة', 'lego', 'tree', 'park'], placement: 'ground', defaultAnimation: 'sway', defaultScale: 0.96, defaultColor: '#16a34a' },
  { kind: 'brick_house', category: 'fx', labelAr: 'بيت ليغو ملون', labelEn: 'LEGO House', keywords: ['ليغو', 'بيت', 'منزل', 'lego', 'house', 'home'], placement: 'ground', defaultAnimation: 'still', defaultScale: 0.98, defaultColor: '#f59e0b' },
];

export function getThreeObjectMeta(kind: ThreeObjectKind): ThreeObjectCatalogItem {
  return THREE_OBJECT_CATALOG.find((item) => item.kind === kind) || THREE_OBJECT_CATALOG[0];
}

export function getPhysicalDefaultCoords(
  kind: ThreeObjectKind,
  index = 0
): { x: number; y: number; z: number; placement: ThreeObjectPlacement; animation: ThreeObjectAnimationKind } {
  const meta = getThreeObjectMeta(kind);
  const side = index % 2 === 0 ? -1 : 1;
  const spread = 2.45 + (index % 3) * 0.42;

  if (meta.placement === 'ground' || meta.placement === 'road') {
    return {
      x: side * spread,
      y: THREE_GROUND_Y,
      z: -2.2 - (index % 3) * 0.52,
      placement: meta.placement,
      animation: meta.defaultAnimation,
    };
  }
  if (meta.placement === 'water') {
    return {
      x: side * (2.35 + (index % 2) * 0.45),
      y: THREE_WATER_Y,
      z: -2.2 - (index % 2) * 0.45,
      placement: 'water',
      animation: meta.defaultAnimation,
    };
  }
  if (meta.placement === 'sky') {
    return {
      x: side * (1.85 + (index % 3) * 0.48),
      y: 1.42 + (index % 2) * 0.16,
      z: -3.2 - (index % 2) * 0.4,
      placement: 'sky',
      animation: meta.defaultAnimation,
    };
  }
  if (meta.placement === 'space') {
    return {
      x: side * (2.35 + (index % 3) * 0.38),
      y: 0.25 + (index % 3) * 0.45,
      z: -2.75 - (index % 2) * 0.5,
      placement: 'space',
      animation: meta.defaultAnimation,
    };
  }
  return {
    x: side * (2.55 + (index % 2) * 0.32),
    y: 0.22 + (index % 3) * 0.36,
    z: -2.35 - (index % 2) * 0.4,
    placement: 'float_fx',
    animation: meta.defaultAnimation,
  };
}

export function createSceneThreeObject(
  kind: ThreeObjectKind,
  overrides: Partial<SceneThreeObject> = {}
): SceneThreeObject {
  const meta = getThreeObjectMeta(kind);
  const phys = getPhysicalDefaultCoords(kind, Math.round(overrides.phase ?? 0));
  return {
    id: overrides.id || `t3d_${kind}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    kind,
    x: overrides.x ?? phys.x,
    y: overrides.y ?? phys.y,
    z: overrides.z ?? phys.z,
    scale: overrides.scale ?? meta.defaultScale,
    color: overrides.color || meta.defaultColor,
    placement: overrides.placement || meta.placement,
    animation: overrides.animation || meta.defaultAnimation,
    phase: overrides.phase ?? 0,
  };
}

/**
 * Infers the strongest story/topic theme from scene copy, setting, background, and studio mode
 * so Three.js generates grounded, story-logical 3D objects instead of random floating shapes.
 */
export function inferThreeThemeFromText(
  text: string,
  setting?: string,
  studioMode?: string,
  backgroundId?: string
): ThreeThemeId {
  const low = `${text || ''} ${setting || ''} ${backgroundId || ''}`.toLowerCase();

  if (studioMode === 'lego_3d' || (backgroundId || '').startsWith('lego_')) return 'lego';

  if (
    studioMode === 'journalist' ||
    (backgroundId || '').startsWith('news_') ||
    /(أخبار|نشرة|صحفي|مراسل|مؤتمر صحفي|مقابلة صحفية|خبر عاجل|مذيع|بث مباشر|news|journalist|reporter|anchor|press conference|breaking news|interview|broadcast)/.test(low)
  ) {
    return 'news';
  }

  if (/(صاروخ|فضاء|كوكب|قمر|مريخ|نجوم|مجرة|نيزك|ثقب أسود|رائد فضاء|rocket|space|planet|mars|moon|galaxy|orbit|astronaut|ufo|fusée|espace)/.test(low)) {
    return 'space';
  }
  if (/(بحر|محيط|سفينة|قارب|سمك|غواصة|شاطئ|جزيرة|أمواج|منارة|ocean|sea|ship|boat|beach|island|sail|wave|submarine|mer)/.test(low)) {
    return 'ocean';
  }
  if (
    /(مسجد|رمضان|صلاة|إسلام|قرآن|فانوس|mosque|ramadan|eid|islam|prayer)/.test(low) ||
    /(?:^|\s|ال)جامع(?:\s|$|[،.])/.test(low) ||
    /(?:^|\s|ال)عيد(?:\s|$|[،.])/.test(low)
  ) {
    return 'mosque';
  }
  if (/(صحراء|واحة|هرم|مصر|كثبان|نخلة|صبار|جمال|desert|oasis|pyramid|egypt|dune|sand|cactus)/.test(low)) {
    return 'desert';
  }
  if (/(كرة|ملعب|هدف|مباراة|بطولة|كأس|رياضة|soccer|football|stadium|goal|match|sport|trophy|champion)/.test(low)) {
    return 'sports';
  }
  if (/(مختبر|كيمياء|ذرة|فيزياء|جينات|dna|طب|دواء|تجربة|مجهر|تلسكوب|طاقة شمسية|علم|lab|science|atom|physics|chemistry|experiment|medical|health|solar|microscope)/.test(low)) {
    return 'science';
  }
  if (/(مدرسة|جامعة|تخرج|كتاب|دراسة|امتحان|تعلم|معلم|قلم|school|study|book|university|graduation|learn|teacher|école)/.test(low)) {
    return 'school';
  }
  if (/(قلعة|ملك|فارس|تاج|كنز|تاريخ|سيف|مملكة|سحر|قارورة|بوابة|castle|king|knight|crown|treasure|history|sword|kingdom|magic|potion)/.test(low)) {
    return 'heritage';
  }
  if (/(مال|اقتصاد|سوق|شركة|أرباح|استثمار|تجارة|بيانات|تقرير|إحصاء|خادم|برمجة|ذكاء اصطناعي|finance|market|business|profit|money|revenue|economy|data|growth|chart|startup|server|opus)/.test(low)) {
    return 'business';
  }
  if (/(غابة|شجرة|جبل|حديقة|زهرة|مخيم|تخييم|ربيع|طبيعة|نهر|مطر|ثلج|ساكورا|فطر|خيزران|forest|tree|mountain|garden|flower|camp|nature|spring|river|snow|winter|sakura|forêt)/.test(low)) {
    return 'nature';
  }
  if (/(مدينة|شارع|بناية|ناطحة|سيارة|حافلة|قطار|مطار|طائرة|سفر|جسر|مرور|city|street|tower|car|bus|train|airport|flight|travel|bridge|ville)/.test(low)) {
    return 'city';
  }
  if (/(بيت|منزل|مطبخ|قهوة|أسرة|صباح|عائلة|نوم|home|house|kitchen|coffee|family|morning|cozy)/.test(low)) {
    return 'home';
  }
  if (studioMode === 'stickman_3d' || (backgroundId || '').startsWith('stick3d_')) return 'stick3d';

  return 'general';
}

export function recommendThreePresetForTheme(
  theme: ThreeThemeId
): 'editorial_depth' | 'glass_cards_3d' | 'gravity_bounce' | 'spring_lattice' | 'quantum_orbit' | 'stick3d_arena' | 'lego_brick_world' {
  switch (theme) {
    case 'space':
      return 'quantum_orbit';
    case 'lego':
      return 'lego_brick_world';
    case 'stick3d':
      return 'stick3d_arena';
    case 'sports':
      return 'gravity_bounce';
    case 'business':
    case 'news':
      return 'editorial_depth';
    case 'science':
      return 'quantum_orbit';
    case 'nature':
    case 'ocean':
      return 'spring_lattice';
    default:
      return 'glass_cards_3d';
  }
}

export const THREE_ROAD_Z = -1.68;
export const THREE_TREE_Z = -2.42;
export const THREE_BUILDING_Z = -2.98;

const TREE_KINDS = new Set<ThreeObjectKind>([
  'pine_tree',
  'oak_tree',
  'palm_tree',
  'cherry_tree',
  'bamboo',
  'flower_bloom',
  'brick_tree',
]);

const VEHICLE_KINDS = new Set<ThreeObjectKind>(['car_3d', 'bus_3d', 'train_3d']);
const WATER_KINDS = new Set<ThreeObjectKind>(['sailboat', 'submarine']);
const SKY_KINDS = new Set<ThreeObjectKind>([
  'cloud_puff',
  'airplane',
  'helicopter',
  'hot_air_balloon',
  'sun_orb',
  'rainbow_arc',
  'moon_crescent',
  'comet_star',
  'ufo',
  'drone_3d',
]);

const STATIC_GROUND_KINDS = new Set<ThreeObjectKind>([
  'skyscraper',
  'house_3d',
  'mosque_dome',
  'castle_tower',
  'pyramid',
  'arch_gate',
  'lighthouse',
  'windmill',
  'tent_camp',
  'bench_park',
  'fountain_3d',
  'streetlamp',
  'traffic_light',
  'bridge_arch',
  'solar_panel',
  'wind_turbine',
  'server_rack',
  'brick_house',
  'brick_tower',
  'brick_2x4',
  'mountain_peak',
  'rock_cluster',
  'cactus',
  'mushroom_3d',
  'snowman',
  'lantern_ramadan',
  'pillar_marble',
  'treasure_chest',
  'crystal_cluster',
  'book_stack',
  'laptop_3d',
  'flask_beaker',
  'microscope',
  'telescope',
  'pencil_3d',
  'coffee_mug',
  'trophy_cup',
  'microphone_3d',
  'camera_3d',
  'gift_box',
  'campfire',
  'neon_pillar',
  'portal_ring',
]);

/**
 * Returns ONLY the physically valid animation modes for a given 3D object kind.
 * - Cars/buses/trains => drive smoothly on road or stay parked (NEVER bounce/jump/fly!)
 * - Houses/buildings/landmarks => anchored still on ground (NEVER sway/bounce/float!)
 * - Trees/plants => gentle wind sway with pinned roots or still (NEVER fly/bounce/hover!)
 * - Boats/submarines => sail on water or still
 */
export function getAllowedAnimationsForKind(kind: ThreeObjectKind): ThreeObjectAnimationKind[] {
  if (VEHICLE_KINDS.has(kind)) return ['drive', 'still'];
  if (TREE_KINDS.has(kind)) return ['sway', 'still'];
  if (WATER_KINDS.has(kind)) return ['sail', 'still'];
  if (kind === 'soccer_ball') return ['bounce', 'still', 'spin'];
  if (kind === 'globe_3d') return ['spin', 'still'];
  if (STATIC_GROUND_KINDS.has(kind)) return ['still'];
  if (SKY_KINDS.has(kind)) {
    if (kind === 'sun_orb') return ['spin', 'still'];
    if (kind === 'moon_crescent' || kind === 'rainbow_arc') return ['still'];
    if (kind === 'hot_air_balloon') return ['hover', 'still'];
    return ['fly', 'hover', 'still'];
  }
  return ['hover', 'spin', 'orbit', 'still'];
}

export interface ThreePlacementFix {
  id: string;
  kind: ThreeObjectKind;
  reasonAr: string;
  reasonEn: string;
}

export interface ThreeScenarioValidationResult {
  objects: SceneThreeObject[];
  fixes: ThreePlacementFix[];
  isClean: boolean;
  summaryAr: string;
  summaryEn: string;
}

/**
 * Approximate horizontal visual radius (world units) at scale=1 so placement validation
 * and Scenario Director guarantee zero clipping or silhouette crowding across models.
 */
export function getThreeObjectFootprintRadius(kind: ThreeObjectKind, scale = 1): number {
  const s = Math.max(0.35, Math.min(2.0, scale || 1));
  if (
    kind === 'mountain_peak' ||
    kind === 'mosque_dome' ||
    kind === 'arch_gate' ||
    kind === 'bridge_arch' ||
    kind === 'rainbow_arc' ||
    kind === 'portal_ring'
  ) {
    return 0.78 * s;
  }
  if (
    kind === 'house_3d' ||
    kind === 'skyscraper' ||
    kind === 'castle_tower' ||
    kind === 'pyramid' ||
    kind === 'lighthouse' ||
    kind === 'windmill' ||
    kind === 'brick_house' ||
    kind === 'brick_tower' ||
    kind === 'fountain_3d' ||
    kind === 'tent_camp' ||
    kind === 'car_3d' ||
    kind === 'bus_3d' ||
    kind === 'train_3d' ||
    kind === 'sailboat' ||
    kind === 'submarine'
  ) {
    return 0.64 * s;
  }
  if (TREE_KINDS.has(kind)) {
    return 0.56 * s;
  }
  return 0.44 * s;
}

const CENTER_CLEAR_HALF_WIDTH = 1.44;
const WORLD_X_MIN = -3.32;
const WORLD_X_MAX = 3.32;

function clampWingX(x: number, preferSide?: -1 | 1): number {
  const clamped = Math.max(WORLD_X_MIN, Math.min(WORLD_X_MAX, x));
  if (Math.abs(clamped) < CENTER_CLEAR_HALF_WIDTH) {
    const sign = preferSide ?? (clamped < 0 ? -1 : 1);
    return sign * (CENTER_CLEAR_HALF_WIDTH + 0.16);
  }
  return clamped;
}

/**
 * Validates and auto-repairs any array of SceneThreeObject items so:
 * - Houses, skyscrapers, mosques, castles, and props ALWAYS sit flush on THREE_GROUND_Y with 'still'
 * - Trees ALWAYS stay rooted at THREE_GROUND_Y with 'sway' or 'still' (never flying/jumping)
 * - Cars, buses, and trains ALWAYS drive smoothly on the foreground road lane (never jumping/bouncing/flying)
 * - Boats/submarines ALWAYS sit on THREE_WATER_Y
 * - Sky objects stay aloft well above tall roofs (y >= 1.32)
 * - Center character/title stage stays unobstructed and NO objects clip or overlap each other
 */
export function validateThreeScenePlacement(inputObjects: SceneThreeObject[]): ThreeScenarioValidationResult {
  const fixes: ThreePlacementFix[] = [];
  const fixed: SceneThreeObject[] = inputObjects.map((raw, idx) => {
    const meta = getThreeObjectMeta(raw.kind);
    const placement = meta.placement;
    const allowedAnims = getAllowedAnimationsForKind(raw.kind);
    let y = Number.isFinite(raw.y) ? raw.y : meta.placement === 'water' ? THREE_WATER_Y : THREE_GROUND_Y;
    let z = Number.isFinite(raw.z) ? raw.z : THREE_TREE_Z;
    let x = Number.isFinite(raw.x) ? Math.max(WORLD_X_MIN, Math.min(WORLD_X_MAX, raw.x)) : (idx % 2 === 0 ? -2.6 : 2.6);
    let animation: ThreeObjectAnimationKind = raw.animation;

    if (placement === 'ground' || placement === 'road') {
      if (Math.abs(y - THREE_GROUND_Y) > 0.005) {
        y = THREE_GROUND_Y;
        fixes.push({
          id: raw.id,
          kind: raw.kind,
          reasonAr: `تم تثبيت ${meta.labelAr} على الأرض لمنع الطفو`,
          reasonEn: `Anchored ${meta.labelEn} flush to ground`,
        });
      }

      if (placement === 'road' && (z < -2.05 || z > -1.35)) {
        z = THREE_ROAD_Z;
        fixes.push({
          id: raw.id,
          kind: raw.kind,
          reasonAr: `تم نقل ${meta.labelAr} إلى مسار الطريق الأمامي`,
          reasonEn: `Moved ${meta.labelEn} onto the foreground road lane`,
        });
      } else if (TREE_KINDS.has(raw.kind) && (z > -2.1 || z < -2.95)) {
        z = THREE_TREE_Z;
        fixes.push({
          id: raw.id,
          kind: raw.kind,
          reasonAr: `تم وضع ${meta.labelAr} في صف الأشجار خلف الطريق`,
          reasonEn: `Placed ${meta.labelEn} in the midground tree lane behind the road`,
        });
      } else if (
        STATIC_GROUND_KINDS.has(raw.kind) &&
        z > -2.0 &&
        !['streetlamp', 'traffic_light', 'flower_bloom', 'coffee_mug', 'laptop_3d', 'book_stack', 'pencil_3d', 'flask_beaker', 'microscope', 'soccer_ball', 'trophy_cup', 'brick_2x4', 'lantern_ramadan', 'treasure_chest', 'rock_cluster', 'cactus', 'camera_3d', 'microphone_3d'].includes(raw.kind)
      ) {
        z = THREE_BUILDING_Z;
        fixes.push({
          id: raw.id,
          kind: raw.kind,
          reasonAr: `تم وضع ${meta.labelAr} في صف المباني الخلفي`,
          reasonEn: `Placed ${meta.labelEn} in the background building lane`,
        });
      }

      // Keep ground props & buildings out of the center character zone
      if (placement === 'ground' && Math.abs(x) < CENTER_CLEAR_HALF_WIDTH && raw.kind !== 'portal_ring') {
        x = clampWingX(x, idx % 2 === 0 ? -1 : 1);
      }
    } else if (placement === 'water') {
      if (Math.abs(y - THREE_WATER_Y) > 0.005) {
        y = THREE_WATER_Y;
        fixes.push({
          id: raw.id,
          kind: raw.kind,
          reasonAr: `تم ضبط ${meta.labelAr} على سطح الماء`,
          reasonEn: `Levelled ${meta.labelEn} on the water surface`,
        });
      }
      if (Math.abs(x) < CENTER_CLEAR_HALF_WIDTH) {
        x = clampWingX(x, idx % 2 === 0 ? -1 : 1);
      }
    } else if (placement === 'sky') {
      if (y < 1.32) {
        y = 1.42;
        fixes.push({
          id: raw.id,
          kind: raw.kind,
          reasonAr: `تم رفع ${meta.labelAr} إلى نطاق السماء`,
          reasonEn: `Raised ${meta.labelEn} cleanly into the upper sky layer`,
        });
      }
      if (z > -3.1) z = -3.45;
    } else {
      // float_fx & space: frame outer wings cleanly around character & captions
      if (Math.abs(x) < CENTER_CLEAR_HALF_WIDTH && raw.kind !== 'comet_star') {
        x = clampWingX(x, idx % 2 === 0 ? -1 : 1);
      }
    }

    if (!allowedAnims.includes(animation)) {
      const nextAnim = allowedAnims[0];
      fixes.push({
        id: raw.id,
        kind: raw.kind,
        reasonAr: VEHICLE_KINDS.has(raw.kind)
          ? `تم ضبط ${meta.labelAr} للسير بسلاسة دون قفز`
          : `تم تصحيح حركة ${meta.labelAr} لتناسب الواقع`,
        reasonEn: VEHICLE_KINDS.has(raw.kind)
          ? `Locked ${meta.labelEn} to smooth road driving (no jumping)`
          : `Corrected ${meta.labelEn} motion to realistic behavior`,
      });
      animation = nextAnim;
    }

    return {
      ...raw,
      x,
      y,
      z,
      placement,
      animation,
      scale: Math.max(0.4, Math.min(1.5, Number.isFinite(raw.scale) ? raw.scale : meta.defaultScale)),
      phase: Number.isFinite(raw.phase) ? raw.phase : idx * 1.15,
    };
  });

  // Multi-pass footprint-aware anti-overlap solver (surface props + perspective silhouette separation)
  for (let pass = 0; pass < 6; pass++) {
    for (let i = 0; i < fixed.length; i++) {
      for (let j = i + 1; j < fixed.length; j++) {
        const a = fixed[i];
        const b = fixed[j];
        const rA = getThreeObjectFootprintRadius(a.kind, a.scale);
        const rB = getThreeObjectFootprintRadius(b.kind, b.scale);

        // 1) Surface items (ground / water): resolve both world XZ intersections & same-wing silhouette blocking
        if ((a.placement === 'ground' || a.placement === 'water') && (b.placement === 'ground' || b.placement === 'water')) {
          const dx = Math.abs(a.x - b.x);
          const dz = Math.abs(a.z - b.z);
          const minX = (rA + rB) * 0.92 + 0.16;
          const tooClose3D = dx < rA + rB + 0.22 && dz < 0.85;
          // Perspective convergence guard: prevent front prop from sitting straight in front of a tall background building
          const projScaleA = 5.4 / Math.max(1.2, 5.4 - a.z);
          const projScaleB = 5.4 / Math.max(1.2, 5.4 - b.z);
          const screenDx = Math.abs(a.x * projScaleA - b.x * projScaleB);
          const blocksSilhouette = Math.sign(a.x || 1) === Math.sign(b.x || 1) && screenDx < (rA + rB) * 0.78;

          if (tooClose3D || blocksSilhouette) {
            const need = Math.max(minX - dx, 0.28);
            if (b.x >= a.x) {
              b.x = clampWingX(b.x + need * 0.6, 1);
              a.x = clampWingX(a.x - need * 0.4, -1);
            } else {
              b.x = clampWingX(b.x - need * 0.6, -1);
              a.x = clampWingX(a.x + need * 0.4, 1);
            }
            // If both jammed at the same wing edge, flip one object to the opposite open wing!
            if (Math.abs(a.x - b.x) < minX * 0.72) {
              b.x = clampWingX(-b.x, b.x > 0 ? -1 : 1);
            }
          }
          continue;
        }

        // 2) Road vehicles: stagger vehicles horizontally along the foreground lane
        if (a.placement === 'road' && b.placement === 'road') {
          const dx = Math.abs(a.x - b.x);
          if (dx < 1.65) {
            b.x = b.x >= 0 ? -2.25 : 2.25;
          }
          continue;
        }

        // 3) Sky elements: keep clouds, sun, moon, planes clearly apart in X & staggered in Y
        if (a.placement === 'sky' && b.placement === 'sky') {
          const dx = Math.abs(a.x - b.x);
          const dy = Math.abs(a.y - b.y);
          if (dx < rA + rB + 0.55 && dy < 0.48) {
            b.x = Math.max(-3.1, Math.min(3.1, b.x >= 0 ? -Math.abs(a.x || 1.9) : Math.abs(a.x || 1.9)));
            if (Math.abs(a.x - b.x) < 1.1) {
              b.y = Math.min(1.78, Math.max(1.36, a.y + 0.34));
            }
          }
          continue;
        }

        // 4) Float FX / Space objects: ensure clear 2D radial separation on screen
        if (
          (a.placement === 'float_fx' || a.placement === 'space') &&
          (b.placement === 'float_fx' || b.placement === 'space')
        ) {
          const distXY = Math.hypot(a.x - b.x, a.y - b.y);
          const minDist = rA + rB + 0.42;
          if (distXY < minDist) {
            if (Math.abs(a.x - b.x) < 0.85) {
              b.x = clampWingX(-a.x, a.x > 0 ? -1 : 1);
            } else {
              b.y = Math.max(-0.55, Math.min(1.45, b.y >= a.y ? a.y + 0.72 : a.y - 0.72));
            }
          }
        }
      }
    }
  }

  const isClean = fixes.length === 0;
  return {
    objects: fixed,
    fixes,
    isClean,
    summaryAr: isClean
      ? '✓ كل العناصر في أماكنها الصحيحة وتتحرك بواقعية دون تداخل'
      : `✓ تم التحقق وتصحيح ${fixes.length} عنصر لمنع الطفو والتداخل`,
    summaryEn: isClean
      ? '✓ All 3D objects are properly grounded and cleanly spaced'
      : `✓ Validated and fixed ${fixes.length} placement/motion issue(s)`,
  };
}

/**
 * Extracts explicit story entities mentioned in Arabic/English scene copy so the Scenario Director
 * guarantees mentioned objects (e.g., car + house + tree + sun) actually appear together.
 */
function extractMentionedKinds(text: string): ThreeObjectKind[] {
  const low = (text || '').toLowerCase();
  const pairs: Array<[RegExp, ThreeObjectKind]> = [
    [/(سيارة|مركبة|شارع|طريق|car|auto|drive|road|voiture)/, 'car_3d'],
    [/(حافلة|باص|bus)/, 'bus_3d'],
    [/(قطار|train|rail)/, 'train_3d'],
    [/(بيت|منزل|دار|house|home|maison)/, 'house_3d'],
    [/(ناطحة|عمارة|بناية|برج|skyscraper|tower|building)/, 'skyscraper'],
    [/(مسجد|جامع|mosque|masjid)/, 'mosque_dome'],
    [/(قلعة|قصر|castle|palace)/, 'castle_tower'],
    [/(هرم|pyramid|egypt)/, 'pyramid'],
    [/(شجرة|غابة|أشجار|حديقة|oak|tree|forest|park|arbre)/, 'oak_tree'],
    [/(صنوبر|جبل|pine|mountain)/, 'pine_tree'],
    [/(نخلة|واحة|صحراء|palm|oasis|desert)/, 'palm_tree'],
    [/(ساكورا|ربيع|cherry|sakura|blossom)/, 'cherry_tree'],
    [/(قارب|سفينة|بحر|محيط|sailboat|boat|ship|ocean)/, 'sailboat'],
    [/(غواصة|submarine)/, 'submarine'],
    [/(طائرة|مطار|رحلة|سفر|airplane|plane|flight)/, 'airplane'],
    [/(مروحية|هليكوبتر|helicopter)/, 'helicopter'],
    [/(منطاد|balloon)/, 'hot_air_balloon'],
    [/(صاروخ|rocket)/, 'rocket'],
    [/(كوكب|زحل|planet|saturn)/, 'planet_ring'],
    [/(شمس|صباح|sun|morning)/, 'sun_orb'],
    [/(هلال|قمر|ليل|رمضان|moon|crescent|night)/, 'moon_crescent'],
    [/(سحابة|غيوم|سماء|cloud|sky)/, 'cloud_puff'],
    [/(قوس قزح|rainbow)/, 'rainbow_arc'],
    [/(كرة|ملعب|هدف|مباراة|soccer|football|ball)/, 'soccer_ball'],
    [/(كأس|بطولة|فوز|trophy|award)/, 'trophy_cup'],
    [/(كتاب|دراسة|قراءة|مدرسة|book|study|school)/, 'book_stack'],
    [/(حاسوب|لابتوب|برمجة|laptop|code|computer)/, 'laptop_3d'],
    [/(ذرة|فيزياء|atom|quantum)/, 'atom_model'],
    [/(مختبر|كيمياء|flask|lab|chemistry)/, 'flask_beaker'],
    [/(مجهر|microscope)/, 'microscope'],
    [/(زهرة|وردة|flower|bloom)/, 'flower_bloom'],
    [/(مصباح شارع|streetlamp|street light)/, 'streetlamp'],
    [/(كاميرا|بث|تغطية|نشرة|مراسل|camera|broadcast|news)/, 'camera_3d'],
    [/(ميكروفون|تصريح|صحفي|مقابلة|مؤتمر|microphone|mic|press)/, 'microphone_3d'],
  ];

  const found: ThreeObjectKind[] = [];
  for (const [re, kind] of pairs) {
    if (re.test(low) && !found.includes(kind)) {
      found.push(kind);
    }
    if (found.length >= 6) break;
  }
  return found;
}

export interface ThreeScenarioResult {
  theme: ThreeThemeId;
  scenarioId: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  recommendedPreset: ReturnType<typeof recommendThreePresetForTheme>;
  objects: SceneThreeObject[];
  validation: ThreeScenarioValidationResult;
}

const SCENARIO_META_BY_THEME: Record<
  ThreeThemeId,
  { titleAr: string; titleEn: string; summaryAr: string; summaryEn: string }
> = {
  space: {
    titleAr: 'سيناريو الفضاء والمدارات',
    titleEn: 'Space & Orbit Scenario',
    summaryAr: 'صاروخ وكواكب وقمر صناعي في طبقات الفضاء العليا.',
    summaryEn: 'Rocket, ringed planet, and satellite orbiting in upper space layers.',
  },
  ocean: {
    titleAr: 'سيناريو البحر والشاطئ',
    titleEn: 'Ocean & Coast Scenario',
    summaryAr: 'قارب يطفو على سطح الماء، منارة ونخلة مثبّتتان على اليابسة.',
    summaryEn: 'Sailboat gliding on water with anchored lighthouse and palm tree.',
  },
  nature: {
    titleAr: 'سيناريو الغابة والطبيعة',
    titleEn: 'Forest & Nature Scenario',
    summaryAr: 'أشجار بجذور مثبّتة تتمايل بنعومة، جبال ثابتة وسحب في السماء.',
    summaryEn: 'Root-locked swaying trees, static mountains, and drifting sky clouds.',
  },
  desert: {
    titleAr: 'سيناريو الصحراء والأهرامات',
    titleEn: 'Desert & Pyramids Scenario',
    summaryAr: 'أهرامات وصخور ثابتة على الرمال ونخيل متمايل تحت الشمس.',
    summaryEn: 'Anchored pyramids and rocks with swaying palms under the sun.',
  },
  city: {
    titleAr: 'سيناريو المدينة والشارع',
    titleEn: 'City Street & Traffic Scenario',
    summaryAr: 'مبانٍ ثابتة في الخلفية وسيارات تسير بسلاسة على الطريق الأمامي دون قفز.',
    summaryEn: 'Static skyline buildings behind vehicles driving smoothly on the road lane.',
  },
  science: {
    titleAr: 'سيناريو المختبر والعلوم',
    titleEn: 'Science Lab Scenario',
    summaryAr: 'أدوات مختبر مثبّتة على السطح مع نماذج ذرة وDNA تدور في الأعلى.',
    summaryEn: 'Grounded lab equipment paired with hovering atom and DNA models.',
  },
  school: {
    titleAr: 'سيناريو المدرسة والتعلم',
    titleEn: 'School & Study Scenario',
    summaryAr: 'كتب وقلم وكرة أرضية ثابتة على السطح ورموز نجاح في الأعلى.',
    summaryEn: 'Grounded books, pencil, and globe with floating study emblems.',
  },
  mosque: {
    titleAr: 'سيناريو ساحة المسجد',
    titleEn: 'Mosque Courtyard Scenario',
    summaryAr: 'قبة مسجد وفانوس مثبّتان على الأرض ونخلة متمايلة تحت الهلال.',
    summaryEn: 'Anchored mosque dome and lantern with swaying palm under the crescent.',
  },
  heritage: {
    titleAr: 'سيناريو التراث والقلعة',
    titleEn: 'Heritage & Castle Scenario',
    summaryAr: 'برج قلعة وبوابة وصندوق كنز ثابتة على الأرض.',
    summaryEn: 'Static castle tower, arch gate, and treasure chest grounded flush.',
  },
  sports: {
    titleAr: 'سيناريو الملعب والبطولة',
    titleEn: 'Stadium & Sports Scenario',
    summaryAr: 'كأس ثابت على الأرض وكرة قدم ترتد بواقعية من السطح.',
    summaryEn: 'Anchored trophy with soccer ball bouncing strictly from the ground.',
  },
  business: {
    titleAr: 'سيناريو الأعمال والتقنية',
    titleEn: 'Business & Tech Scenario',
    summaryAr: 'خادم وحاسوب مثبّتان مع بطاقات أوبوس الزجاجية في العمق.',
    summaryEn: 'Grounded server rack and laptop framed by floating Opus glass cards.',
  },
  home: {
    titleAr: 'سيناريو البيت والشارع الهادئ',
    titleEn: 'Cozy Home & Street Scenario',
    summaryAr: 'بيت ثابت على الأرض، شجرة مثبّتة، وسيارة تسير بهدوء إن ذُكرت في القصة.',
    summaryEn: 'Anchored house and swaying tree, plus smooth street traffic when mentioned.',
  },
  stick3d: {
    titleAr: 'سيناريو حلبة النيون 3D',
    titleEn: 'Stickman 3D Arena Scenario',
    summaryAr: 'أعمدة نيون وبوابة ثابتة على أرضية الحلبة.',
    summaryEn: 'Grounded neon pillars and portal gate framing the arena stage.',
  },
  lego: {
    titleAr: 'سيناريو عالم الليغو',
    titleEn: 'LEGO Town Scenario',
    summaryAr: 'منازل وأبراج ومكعبات ليغو مثبّتة على السطح وشجرة ليغو متمايلة.',
    summaryEn: 'Grounded LEGO house, tower, and bricks with a swaying LEGO tree.',
  },
  news: {
    titleAr: 'سيناريو استوديو الصحفي والأخبار',
    titleEn: 'Journalist Broadcast Scenario',
    summaryAr: 'كاميرا بث وميكروفون وحاسوب أخبار وكرة أرضية تدور في عمق الاستوديو.',
    summaryEn: 'Broadcast camera, microphone, news laptop, and spinning globe in studio depth.',
  },
  general: {
    titleAr: 'سيناريو المشهد المتوازن',
    titleEn: 'Balanced Editorial Scenario',
    summaryAr: 'عناصر موضوعية موزّعة بعمق واضح وأماكن فيزيائية متحقّقة.',
    summaryEn: 'Depth-layered editorial props validated for realistic grounding.',
  },
};

type RecipeEntry = {
  kind: ThreeObjectKind;
  x: number;
  y: number;
  z: number;
  scale: number;
  animation: ThreeObjectAnimationKind;
  color?: string;
};

/**
 * Every recipe strictly obeys real-world physics and depth layering:
 * - Buildings/landmarks => z: -2.98..-3.15, THREE_GROUND_Y, 'still'
 * - Trees/plants => z: -2.35..-2.65, THREE_GROUND_Y, 'sway' (roots pinned at origin!)
 * - Cars/buses/trains => z: -1.68 (foreground road lane), THREE_GROUND_Y, 'drive' (zero jumping!)
 * - Boats/submarines => z: -2.25, THREE_WATER_Y, 'sail'
 * - Clouds/sun/moon/planes => z: -3.3..-3.65, y >= 1.24 (sky layer)
 */
const THEME_OBJECT_RECIPES: Record<ThreeThemeId, RecipeEntry[]> = {
  space: [
    { kind: 'rocket', x: -2.85, y: 0.15, z: -2.4, scale: 0.96, animation: 'hover', color: '#ef4444' },
    { kind: 'planet_ring', x: 2.85, y: 0.95, z: -3.35, scale: 0.94, animation: 'spin', color: '#f59e0b' },
    { kind: 'satellite', x: 2.55, y: -0.45, z: -2.15, scale: 0.72, animation: 'orbit', color: '#38bdf8' },
    { kind: 'asteroid', x: -1.95, y: 1.32, z: -3.3, scale: 0.58, animation: 'spin', color: '#94a3b8' },
    { kind: 'comet_star', x: 0.15, y: 1.56, z: -3.75, scale: 0.66, animation: 'fly', color: '#7dd3fc' },
  ],
  ocean: [
    { kind: 'sailboat', x: -2.35, y: THREE_WATER_Y, z: -2.25, scale: 0.98, animation: 'sail', color: '#0ea5e9' },
    { kind: 'lighthouse', x: 3.12, y: THREE_GROUND_Y, z: -3.02, scale: 0.96, animation: 'still', color: '#e11d48' },
    { kind: 'palm_tree', x: 1.98, y: THREE_GROUND_Y, z: -2.38, scale: 0.92, animation: 'sway', color: '#16a34a' },
    { kind: 'sun_orb', x: 2.45, y: 1.48, z: -3.7, scale: 0.78, animation: 'spin', color: '#facc15' },
    { kind: 'cloud_puff', x: -2.05, y: 1.46, z: -3.45, scale: 0.8, animation: 'fly', color: '#f8fafc' },
  ],
  nature: [
    { kind: 'mountain_peak', x: -3.02, y: THREE_GROUND_Y, z: -3.55, scale: 1.08, animation: 'still', color: '#64748b' },
    { kind: 'pine_tree', x: -1.85, y: THREE_GROUND_Y, z: -2.42, scale: 0.96, animation: 'sway', color: '#15803d' },
    { kind: 'oak_tree', x: 2.98, y: THREE_GROUND_Y, z: -2.48, scale: 0.96, animation: 'sway', color: '#22c55e' },
    { kind: 'flower_bloom', x: 1.85, y: THREE_GROUND_Y, z: -1.92, scale: 0.68, animation: 'sway', color: '#f43f5e' },
    { kind: 'cloud_puff', x: 2.15, y: 1.46, z: -3.45, scale: 0.78, animation: 'fly', color: '#f8fafc' },
  ],
  desert: [
    { kind: 'pyramid', x: -2.92, y: THREE_GROUND_Y, z: -3.08, scale: 1.08, animation: 'still', color: '#eab308' },
    { kind: 'palm_tree', x: 2.95, y: THREE_GROUND_Y, z: -2.42, scale: 1.0, animation: 'sway', color: '#16a34a' },
    { kind: 'cactus', x: -1.78, y: THREE_GROUND_Y, z: -2.02, scale: 0.8, animation: 'still', color: '#15803d' },
    { kind: 'rock_cluster', x: 1.88, y: THREE_GROUND_Y, z: -1.92, scale: 0.74, animation: 'still', color: '#b45309' },
    { kind: 'sun_orb', x: 2.35, y: 1.46, z: -3.7, scale: 0.82, animation: 'spin', color: '#facc15' },
  ],
  city: [
    { kind: 'skyscraper', x: -3.08, y: THREE_GROUND_Y, z: -3.06, scale: 1.0, animation: 'still', color: '#3b82f6' },
    { kind: 'skyscraper', x: 3.1, y: THREE_GROUND_Y, z: -3.12, scale: 0.94, animation: 'still', color: '#6366f1' },
    { kind: 'streetlamp', x: 1.88, y: THREE_GROUND_Y, z: -2.14, scale: 0.86, animation: 'still', color: '#fbbf24' },
    { kind: 'car_3d', x: -2.05, y: THREE_GROUND_Y, z: THREE_ROAD_Z, scale: 0.84, animation: 'drive', color: '#e11d48' },
    { kind: 'airplane', x: -1.85, y: 1.48, z: -3.45, scale: 0.74, animation: 'fly', color: '#e2e8f0' },
  ],
  science: [
    { kind: 'flask_beaker', x: -2.75, y: THREE_GROUND_Y, z: -1.98, scale: 0.86, animation: 'still', color: '#10b981' },
    { kind: 'microscope', x: 2.65, y: THREE_GROUND_Y, z: -2.02, scale: 0.88, animation: 'still', color: '#e2e8f0' },
    { kind: 'atom_model', x: -2.65, y: 0.48, z: -2.68, scale: 0.82, animation: 'spin', color: '#38bdf8' },
    { kind: 'dna_helix', x: 2.75, y: 0.42, z: -2.68, scale: 0.84, animation: 'spin', color: '#06b6d4' },
    { kind: 'lightbulb_3d', x: 1.88, y: 1.24, z: -2.35, scale: 0.66, animation: 'hover', color: '#facc15' },
  ],
  school: [
    { kind: 'book_stack', x: -2.92, y: THREE_GROUND_Y, z: -2.05, scale: 0.9, animation: 'still', color: '#8b5cf6' },
    { kind: 'globe_3d', x: 2.75, y: THREE_GROUND_Y, z: -2.22, scale: 0.92, animation: 'spin', color: '#2563eb' },
    { kind: 'pencil_3d', x: -1.85, y: THREE_GROUND_Y, z: -1.86, scale: 0.82, animation: 'still', color: '#facc15' },
    { kind: 'graduation_cap', x: -2.35, y: 0.92, z: -2.45, scale: 0.78, animation: 'hover', color: '#1e293b' },
    { kind: 'lightbulb_3d', x: 2.15, y: 1.15, z: -2.35, scale: 0.66, animation: 'hover', color: '#facc15' },
  ],
  mosque: [
    { kind: 'mosque_dome', x: -2.75, y: THREE_GROUND_Y, z: -3.02, scale: 1.0, animation: 'still', color: '#059669' },
    { kind: 'palm_tree', x: 3.0, y: THREE_GROUND_Y, z: -2.42, scale: 0.96, animation: 'sway', color: '#16a34a' },
    { kind: 'lantern_ramadan', x: 1.82, y: THREE_GROUND_Y, z: -1.92, scale: 0.82, animation: 'still', color: '#f59e0b' },
    { kind: 'moon_crescent', x: 2.18, y: 1.48, z: -3.55, scale: 0.82, animation: 'still', color: '#fde68a' },
  ],
  heritage: [
    { kind: 'castle_tower', x: -2.92, y: THREE_GROUND_Y, z: -3.02, scale: 0.98, animation: 'still', color: '#64748b' },
    { kind: 'treasure_chest', x: 1.85, y: THREE_GROUND_Y, z: -1.94, scale: 0.82, animation: 'still', color: '#b45309' },
    { kind: 'arch_gate', x: 2.98, y: THREE_GROUND_Y, z: -3.05, scale: 0.92, animation: 'still', color: '#d97706' },
    { kind: 'crown_3d', x: -2.1, y: 1.02, z: -2.4, scale: 0.74, animation: 'spin', color: '#eab308' },
  ],
  sports: [
    { kind: 'trophy_cup', x: 2.75, y: THREE_GROUND_Y, z: -2.2, scale: 0.94, animation: 'still', color: '#f59e0b' },
    { kind: 'soccer_ball', x: -2.45, y: THREE_GROUND_Y, z: -1.92, scale: 0.8, animation: 'bounce', color: '#ffffff' },
    { kind: 'coin_star', x: -2.1, y: 1.02, z: -2.45, scale: 0.68, animation: 'spin', color: '#facc15' },
    { kind: 'cloud_puff', x: 2.25, y: 1.46, z: -3.45, scale: 0.78, animation: 'fly', color: '#f8fafc' },
  ],
  business: [
    { kind: 'server_rack', x: -2.92, y: THREE_GROUND_Y, z: -2.72, scale: 0.92, animation: 'still', color: '#0f172a' },
    { kind: 'laptop_3d', x: 2.65, y: THREE_GROUND_Y, z: -1.98, scale: 0.88, animation: 'still', color: '#475569' },
    { kind: 'glass_card', x: -2.45, y: 0.64, z: -2.45, scale: 0.88, animation: 'hover', color: '#d97757' },
    { kind: 'coin_star', x: 2.65, y: 0.88, z: -2.35, scale: 0.74, animation: 'spin', color: '#facc15' },
  ],
  home: [
    { kind: 'house_3d', x: -2.85, y: THREE_GROUND_Y, z: -2.98, scale: 0.98, animation: 'still', color: '#ea580c' },
    { kind: 'oak_tree', x: 2.95, y: THREE_GROUND_Y, z: -2.46, scale: 0.94, animation: 'sway', color: '#22c55e' },
    { kind: 'car_3d', x: 2.0, y: THREE_GROUND_Y, z: THREE_ROAD_Z, scale: 0.8, animation: 'drive', color: '#0ea5e9' },
    { kind: 'cloud_puff', x: -1.95, y: 1.48, z: -3.45, scale: 0.78, animation: 'fly', color: '#f8fafc' },
    { kind: 'sun_orb', x: 2.4, y: 1.46, z: -3.68, scale: 0.76, animation: 'spin', color: '#facc15' },
  ],
  stick3d: [
    { kind: 'neon_pillar', x: -3.02, y: THREE_GROUND_Y, z: -2.55, scale: 0.98, animation: 'still', color: '#22d3ee' },
    { kind: 'neon_pillar', x: 3.02, y: THREE_GROUND_Y, z: -2.55, scale: 0.98, animation: 'still', color: '#a855f7' },
    { kind: 'portal_ring', x: 2.05, y: THREE_GROUND_Y, z: -3.35, scale: 0.94, animation: 'still', color: '#38bdf8' },
    { kind: 'energy_core', x: -2.15, y: 0.98, z: -2.2, scale: 0.68, animation: 'spin', color: '#818cf8' },
  ],
  lego: [
    { kind: 'brick_house', x: -2.92, y: THREE_GROUND_Y, z: -2.95, scale: 0.96, animation: 'still', color: '#f59e0b' },
    { kind: 'brick_tree', x: 3.02, y: THREE_GROUND_Y, z: -2.42, scale: 0.94, animation: 'sway', color: '#16a34a' },
    { kind: 'brick_tower', x: 1.98, y: THREE_GROUND_Y, z: -3.02, scale: 0.86, animation: 'still', color: '#2563eb' },
    { kind: 'brick_2x4', x: -1.92, y: THREE_GROUND_Y, z: -1.86, scale: 0.74, animation: 'still', color: '#e11d48' },
  ],
  news: [
    { kind: 'camera_3d', x: -3.15, y: THREE_GROUND_Y, z: -2.05, scale: 0.9, animation: 'still', color: '#1e293b' },
    { kind: 'microphone_3d', x: 2.35, y: THREE_GROUND_Y, z: -1.96, scale: 0.92, animation: 'still', color: '#dc2626' },
    { kind: 'laptop_3d', x: -1.95, y: THREE_GROUND_Y, z: -1.96, scale: 0.82, animation: 'still', color: '#334155' },
    { kind: 'globe_3d', x: 3.18, y: THREE_GROUND_Y, z: -2.55, scale: 0.94, animation: 'spin', color: '#2563eb' },
    { kind: 'skyscraper', x: -2.85, y: THREE_GROUND_Y, z: -3.15, scale: 0.88, animation: 'still', color: '#1e40af' },
  ],
  general: [
    { kind: 'oak_tree', x: -2.95, y: THREE_GROUND_Y, z: -2.48, scale: 0.92, animation: 'sway', color: '#22c55e' },
    { kind: 'glass_card', x: -2.4, y: 0.74, z: -2.45, scale: 0.84, animation: 'hover', color: '#38bdf8' },
    { kind: 'gyro_ring', x: 2.75, y: 0.64, z: -2.65, scale: 0.82, animation: 'spin', color: '#d97757' },
    { kind: 'lightbulb_3d', x: 2.25, y: -0.58, z: -2.1, scale: 0.7, animation: 'hover', color: '#facc15' },
  ],
};

/**
 * Full Three.js Scenario Director:
 * - Infers the best theme AND extracts explicitly mentioned story entities (cars, houses, trees, boats, sun…)
 * - Places every element in its real-world depth layer (sky, far buildings, midground trees, foreground road, water)
 * - Runs validateThreeScenePlacement() to guarantee zero floating houses/trees, zero jumping cars, and zero overlaps.
 */
export function buildThreeScenarioForScene(opts: {
  text?: string;
  setting?: string;
  backgroundId?: string;
  studioMode?: string;
  seed?: string;
  maxCount?: number;
}): ThreeScenarioResult {
  const combinedText = `${opts.text || ''} ${opts.setting || ''}`;
  const theme = inferThreeThemeFromText(opts.text || '', opts.setting, opts.studioMode, opts.backgroundId);
  const recommendedPreset = recommendThreePresetForTheme(theme);
  const baseRecipe = THEME_OBJECT_RECIPES[theme] || THEME_OBJECT_RECIPES.general;
  const maxCount = Math.max(3, Math.min(6, opts.maxCount ?? 5));

  // Guarantee explicitly mentioned entities appear in the scenario first
  const mentioned = extractMentionedKinds(combinedText);
  const chosenKinds = new Set<ThreeObjectKind>();
  const built: SceneThreeObject[] = [];
  let leftSlotsUsed = 0;
  let rightSlotsUsed = 0;

  const placeInLayer = (kind: ThreeObjectKind, idx: number, overrideColor?: string): SceneThreeObject => {
    const meta = getThreeObjectMeta(kind);
    const goLeft = leftSlotsUsed <= rightSlotsUsed;
    const wing = goLeft ? -1 : 1;
    const wingSlot = goLeft ? leftSlotsUsed++ : rightSlotsUsed++;
    const baseWingX = wing * (wingSlot === 0 ? 2.85 : wingSlot === 1 ? 1.88 : 3.22);

    let x = baseWingX;
    let y = THREE_GROUND_Y;
    let z = THREE_TREE_Z;

    if (VEHICLE_KINDS.has(kind)) {
      x = -2.05 + (idx % 2) * 4.1;
      y = THREE_GROUND_Y;
      z = THREE_ROAD_Z;
    } else if (WATER_KINDS.has(kind)) {
      x = wing * 2.35;
      y = THREE_WATER_Y;
      z = -2.25;
    } else if (SKY_KINDS.has(kind)) {
      x = wing * (1.85 + (wingSlot % 2) * 0.6);
      y = 1.44 + (wingSlot % 2) * 0.14;
      z = -3.5;
    } else if (meta.placement === 'space') {
      x = wing * (2.35 + (wingSlot % 2) * 0.48);
      y = 0.45 + (wingSlot % 2) * 0.52;
      z = -2.85;
    } else if (meta.placement === 'float_fx') {
      x = wing * (2.35 + (wingSlot % 2) * 0.3);
      y = 0.58 + (wingSlot % 2) * 0.42;
      z = -2.5;
    } else if (STATIC_GROUND_KINDS.has(kind)) {
      x = baseWingX;
      y = THREE_GROUND_Y;
      z = [
        'streetlamp',
        'traffic_light',
        'flower_bloom',
        'coffee_mug',
        'laptop_3d',
        'book_stack',
        'pencil_3d',
        'flask_beaker',
        'microscope',
        'soccer_ball',
        'trophy_cup',
        'brick_2x4',
        'lantern_ramadan',
        'treasure_chest',
        'rock_cluster',
        'cactus',
        'camera_3d',
        'microphone_3d',
      ].includes(kind)
        ? -1.96
        : THREE_BUILDING_Z;
    } else if (TREE_KINDS.has(kind)) {
      x = baseWingX;
      y = THREE_GROUND_Y;
      z = THREE_TREE_Z;
    }

    const allowed = getAllowedAnimationsForKind(kind);
    return {
      id: `scn_${theme}_${idx}_${kind}`,
      kind,
      x,
      y,
      z,
      scale: meta.defaultScale,
      color: overrideColor || meta.defaultColor,
      placement: meta.placement,
      animation: allowed[0],
      phase: idx * 1.15,
    };
  };

  for (const kind of mentioned) {
    if (built.length >= maxCount) break;
    const recipeMatch = baseRecipe.find((r) => r.kind === kind && !chosenKinds.has(r.kind));
    if (recipeMatch) {
      const meta = getThreeObjectMeta(recipeMatch.kind);
      if (recipeMatch.x < 0) leftSlotsUsed++;
      else rightSlotsUsed++;
      built.push({
        id: `scn_${theme}_${built.length}_${recipeMatch.kind}`,
        kind: recipeMatch.kind,
        x: recipeMatch.x,
        y: recipeMatch.y,
        z: recipeMatch.z,
        scale: recipeMatch.scale,
        color: recipeMatch.color || meta.defaultColor,
        placement: meta.placement,
        animation: recipeMatch.animation,
        phase: built.length * 1.15,
      });
    } else {
      built.push(placeInLayer(kind, built.length));
    }
    chosenKinds.add(kind);
  }

  for (const entry of baseRecipe) {
    if (built.length >= maxCount) break;
    if (chosenKinds.has(entry.kind) && entry.kind !== 'skyscraper' && entry.kind !== 'neon_pillar') continue;
    const meta = getThreeObjectMeta(entry.kind);
    built.push({
      id: `scn_${theme}_${built.length}_${entry.kind}`,
      kind: entry.kind,
      x: entry.x,
      y: entry.y,
      z: entry.z,
      scale: entry.scale,
      color: entry.color || meta.defaultColor,
      placement: meta.placement,
      animation: entry.animation,
      phase: built.length * 1.15,
    });
    chosenKinds.add(entry.kind);
  }

  const validation = validateThreeScenePlacement(built);
  const meta = SCENARIO_META_BY_THEME[theme] || SCENARIO_META_BY_THEME.general;

  return {
    theme,
    scenarioId: `scenario_${theme}`,
    titleAr: meta.titleAr,
    titleEn: meta.titleEn,
    summaryAr: meta.summaryAr,
    summaryEn: meta.summaryEn,
    recommendedPreset,
    objects: validation.objects,
    validation,
  };
}

/**
 * Generates deterministic, physically grounded, story-matched 3D objects positioned cleanly
 * around the frame perimeter so central actors and typography remain unobstructed.
 */
export function suggestThreeObjectsForScene(opts: {
  text?: string;
  setting?: string;
  backgroundId?: string;
  studioMode?: string;
  seed?: string;
  maxCount?: number;
}): { theme: ThreeThemeId; recommendedPreset: ReturnType<typeof recommendThreePresetForTheme>; objects: SceneThreeObject[] } {
  const scn = buildThreeScenarioForScene(opts);
  return {
    theme: scn.theme,
    recommendedPreset: scn.recommendedPreset,
    objects: scn.objects,
  };
}

// ============================================================================
// COMPOSITE PROCEDURAL 3D MODEL BUILDER (82 MODELS, PBR MATERIALS, EXACT GROUNDING)
// ============================================================================

function makeMat(
  color: string | number,
  roughness: number,
  metalness: number,
  opts: {
    emissive?: string | number;
    emissiveIntensity?: number;
    transparent?: boolean;
    opacity?: number;
    clearcoat?: number;
    wireframe?: boolean;
  } = {}
) {
  if (opts.clearcoat && opts.clearcoat > 0) {
    return new THREE.MeshPhysicalMaterial({
      color,
      roughness,
      metalness,
      clearcoat: opts.clearcoat,
      clearcoatRoughness: Math.max(0.06, roughness * 0.6),
      transparent: opts.transparent ?? false,
      opacity: opts.opacity ?? 1,
      emissive: opts.emissive ?? 0x000000,
      emissiveIntensity: opts.emissiveIntensity ?? 0,
      wireframe: opts.wireframe ?? false,
    });
  }
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    transparent: opts.transparent ?? false,
    opacity: opts.opacity ?? 1,
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.emissiveIntensity ?? 0,
    wireframe: opts.wireframe ?? false,
  });
}

function shadowify(mesh: THREE.Mesh, castShadows: boolean): THREE.Mesh {
  mesh.castShadow = castShadows;
  mesh.receiveShadow = castShadows;
  return mesh;
}

export function buildThreeLibraryObject(
  kind: ThreeObjectKind,
  colorHex: string | undefined,
  isDark: boolean,
  castShadows: boolean
): THREE.Group {
  const g = new THREE.Group();
  const meta = getThreeObjectMeta(kind);
  const mainColor = colorHex || meta.defaultColor;
  const mainMat = makeMat(mainColor, 0.28, 0.24, { clearcoat: 0.45 });
  const matteDark = makeMat(isDark ? 0x1e293b : 0x334155, 0.72, 0.18);
  const metalTrim = makeMat(0xe2e8f0, 0.18, 0.88);
  const goldMat = makeMat(0xfacc15, 0.22, 0.82, { emissive: 0xd97706, emissiveIntensity: 0.18 });
  const glowMat = makeMat(mainColor, 0.18, 0.2, { emissive: mainColor, emissiveIntensity: isDark ? 0.68 : 0.32 });
  const whiteMat = makeMat(0xf8fafc, 0.42, 0.05);

  switch (kind) {
    // -------- SPACE --------
    case 'rocket': {
      g.add(shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.29, 0.96, 18), whiteMat), castShadows));
      const nose = shadowify(new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.44, 18), mainMat), castShadows);
      nose.position.y = 0.7;
      g.add(nose);
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.295, 0.295, 0.1, 18), mainMat);
      band.position.y = -0.35;
      g.add(band);
      const win = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 16), makeMat(0x38bdf8, 0.1, 0.6, { emissive: 0x0ea5e9, emissiveIntensity: 0.4 }));
      win.rotation.x = Math.PI / 2;
      win.position.set(0, 0.16, 0.24);
      g.add(win);
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        const fin = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 0.28), mainMat), castShadows);
        fin.position.set(Math.sin(a) * 0.31, -0.36, Math.cos(a) * 0.31);
        fin.rotation.y = a;
        g.add(fin);
      }
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.42, 12), makeMat(0xf97316, 0.3, 0, { emissive: 0xf97316, emissiveIntensity: 1.1 }));
      flame.rotation.x = Math.PI;
      flame.position.y = -0.68;
      g.add(flame);
      break;
    }
    case 'planet_ring': {
      g.add(shadowify(new THREE.Mesh(new THREE.SphereGeometry(0.46, 26, 26), makeMat(mainColor, 0.56, 0.08)), castShadows));
      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.08, 8, 42), makeMat(0xfde68a, 0.45, 0.2, { transparent: true, opacity: 0.85 }));
      ring1.rotation.x = Math.PI * 0.38;
      ring1.scale.z = 0.22;
      g.add(ring1);
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.035, 8, 42), metalTrim);
      ring2.rotation.x = Math.PI * 0.38;
      g.add(ring2);
      const moon = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), whiteMat);
      moon.position.set(0.86, 0.32, 0.2);
      g.add(moon);
      break;
    }
    case 'satellite': {
      g.add(shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.34, 0.34), goldMat), castShadows));
      const panelMat = makeMat(0x0284c7, 0.16, 0.72, { emissive: 0x0369a1, emissiveIntensity: 0.22 });
      const lp = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.3, 0.04), panelMat), castShadows);
      lp.position.x = -0.58;
      const rp = lp.clone();
      rp.position.x = 0.58;
      g.add(lp, rp);
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.0, 8), metalTrim);
      strut.rotation.z = Math.PI / 2;
      g.add(strut);
      const dish = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.12, 16), whiteMat);
      dish.position.y = 0.26;
      dish.rotation.x = Math.PI;
      g.add(dish);
      break;
    }
    case 'ufo': {
      g.add(shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.68, 0.18, 28), metalTrim), castShadows));
      const bottom = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.22, 0.14, 28), matteDark), castShadows);
      bottom.position.y = -0.15;
      g.add(bottom);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.32, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), makeMat(mainColor, 0.12, 0.2, { transparent: true, opacity: 0.78, emissive: mainColor, emissiveIntensity: 0.35 }));
      dome.position.y = 0.07;
      g.add(dome);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const light = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), glowMat);
        light.position.set(Math.cos(a) * 0.52, -0.08, Math.sin(a) * 0.52);
        g.add(light);
      }
      break;
    }
    case 'asteroid': {
      const rock = shadowify(new THREE.Mesh(new THREE.DodecahedronGeometry(0.46, 0), makeMat(mainColor, 0.88, 0.06)), castShadows);
      rock.scale.set(1.12, 0.86, 0.94);
      g.add(rock);
      for (let i = 0; i < 3; i++) {
        const c = shadowify(new THREE.Mesh(new THREE.DodecahedronGeometry(0.18 - i * 0.02, 0), matteDark), castShadows);
        c.position.set((i - 1) * 0.26, 0.22 - i * 0.12, 0.26);
        g.add(c);
      }
      break;
    }
    case 'space_station': {
      g.add(shadowify(new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.09, 12, 32), whiteMat), castShadows));
      g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.15, 12), metalTrim));
      g.add(shadowify(new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 16), goldMat), castShadows));
      for (let i = 0; i < 4; i++) {
        const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.12, 0.05), metalTrim);
        spoke.rotation.z = (i / 4) * Math.PI * 2;
        g.add(spoke);
      }
      break;
    }
    case 'moon_crescent': {
      const moonShape = new THREE.Shape();
      moonShape.absarc(0, 0, 0.48, 0.45, Math.PI * 2 - 0.45, false);
      moonShape.absarc(0.18, 0, 0.38, Math.PI * 2 - 0.55, 0.55, true);
      const geo = new THREE.ExtrudeGeometry(moonShape, { depth: 0.16, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 });
      geo.center();
      g.add(new THREE.Mesh(geo, makeMat(mainColor, 0.22, 0.2, { emissive: mainColor, emissiveIntensity: 0.58 })));
      const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), goldMat);
      star.position.set(0.32, 0.14, 0.04);
      g.add(star);
      break;
    }
    case 'comet_star': {
      g.add(new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 1), makeMat(mainColor, 0.14, 0.2, { emissive: mainColor, emissiveIntensity: 0.9 })));
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.92, 12), makeMat(0xbae6fd, 0.3, 0, { transparent: true, opacity: 0.52, emissive: mainColor, emissiveIntensity: 0.4 }));
      tail.rotation.z = Math.PI / 2;
      tail.position.x = -0.52;
      g.add(tail);
      break;
    }
    case 'black_hole': {
      g.add(new THREE.Mesh(new THREE.SphereGeometry(0.32, 24, 24), makeMat(0x020617, 0.05, 0.95)));
      const disk = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.11, 10, 40), makeMat(mainColor, 0.2, 0.1, { emissive: mainColor, emissiveIntensity: 1.0 }));
      disk.rotation.x = Math.PI * 0.42;
      disk.scale.z = 0.25;
      g.add(disk);
      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.035, 10, 36), makeMat(0xfde68a, 0.2, 0, { emissive: 0xfde68a, emissiveIntensity: 0.9 }));
      g.add(halo);
      break;
    }
    case 'astronaut_helmet': {
      g.add(shadowify(new THREE.Mesh(new THREE.SphereGeometry(0.42, 22, 22), whiteMat), castShadows));
      const visor = new THREE.Mesh(new THREE.SphereGeometry(0.34, 18, 18), makeMat(0xf59e0b, 0.08, 0.95));
      visor.position.set(0, 0.02, 0.14);
      g.add(visor);
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.07, 10, 24), matteDark);
      collar.rotation.x = Math.PI / 2;
      collar.position.y = -0.34;
      g.add(collar);
      break;
    }

    // -------- NATURE --------
    case 'pine_tree': {
      // Ground root mound collar + tapered bark trunk + 4 layered multi-shade conifer tiers
      const mound = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 0.09, 12), makeMat(0x57534e, 0.94, 0.02)), castShadows);
      mound.position.y = -0.58;
      const trunk = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 0.56, 12), makeMat(0x6d3b17, 0.9, 0.02)), castShadows);
      trunk.position.y = -0.32;
      g.add(mound, trunk);
      const leafDeep = makeMat(0x14532d, 0.84, 0.02);
      const leafMid = makeMat(mainColor, 0.78, 0.02);
      const leafTip = makeMat(0x4ade80, 0.74, 0.02);
      [
        { r: 0.52, h: 0.44, y: -0.02, m: leafDeep },
        { r: 0.44, h: 0.42, y: 0.24, m: leafMid },
        { r: 0.34, h: 0.38, y: 0.5, m: leafMid },
        { r: 0.22, h: 0.34, y: 0.74, m: leafTip },
      ].forEach((tier, ti) => {
        const c = shadowify(new THREE.Mesh(new THREE.ConeGeometry(tier.r, tier.h, 9), tier.m), castShadows);
        c.position.y = tier.y;
        c.rotation.y = ti * 0.4;
        g.add(c);
      });
      break;
    }
    case 'oak_tree': {
      // Flared trunk + grass collar + secondary branch + multi-tone volumetric canopy clusters
      const soil = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, 0.08, 12), makeMat(0x166534, 0.9, 0.02)), castShadows);
      soil.position.y = -0.58;
      const trunk = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.16, 0.68, 12), makeMat(0x6d3b17, 0.9, 0.02)), castShadows);
      trunk.position.y = -0.26;
      const branch = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.065, 0.34, 8), makeMat(0x713f12, 0.9, 0.02)), castShadows);
      branch.position.set(0.14, 0.02, 0.02);
      branch.rotation.z = -0.68;
      g.add(soil, trunk, branch);
      const canopyA = makeMat(mainColor, 0.74, 0.02);
      const canopyB = makeMat(0x15803d, 0.78, 0.02);
      const canopyC = makeMat(0x4ade80, 0.7, 0.02);
      [
        [0, 0.32, 0, 0.44, canopyA],
        [-0.3, 0.18, 0.12, 0.32, canopyB],
        [0.3, 0.22, -0.06, 0.34, canopyA],
        [0.06, 0.56, 0.08, 0.28, canopyC],
        [-0.14, 0.44, -0.18, 0.26, canopyB],
      ].forEach(([x, y, z, r, m]) => {
        const s = shadowify(new THREE.Mesh(new THREE.SphereGeometry(r as number, 16, 14), m as THREE.Material), castShadows);
        s.position.set(x as number, y as number, z as number);
        g.add(s);
      });
      break;
    }
    case 'cherry_tree': {
      const grassBase = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.29, 0.08, 12), makeMat(0x15803d, 0.88, 0.02)), castShadows);
      grassBase.position.y = -0.58;
      const trunk = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.15, 0.7, 12), makeMat(0x451a03, 0.88, 0.02)), castShadows);
      trunk.position.y = -0.26;
      const branch = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.06, 0.34, 8), makeMat(0x451a03, 0.88, 0.02)), castShadows);
      branch.position.set(-0.15, 0.06, 0.04);
      branch.rotation.z = 0.62;
      g.add(grassBase, trunk, branch);
      const pink1 = makeMat(mainColor, 0.68, 0.02);
      const pink2 = makeMat(0xfbcfe8, 0.62, 0.02);
      const pink3 = makeMat(0xec4899, 0.7, 0.02);
      [
        [0, 0.34, 0, 0.42, pink1],
        [-0.32, 0.22, 0.1, 0.31, pink2],
        [0.32, 0.24, -0.08, 0.32, pink2],
        [0, 0.56, 0.06, 0.27, pink1],
        [0.14, 0.14, 0.18, 0.2, pink3],
      ].forEach(([x, y, z, r, m]) => {
        const s = shadowify(new THREE.Mesh(new THREE.SphereGeometry(r as number, 16, 14), m as THREE.Material), castShadows);
        s.position.set(x as number, y as number, z as number);
        g.add(s);
      });
      break;
    }
    case 'palm_tree': {
      const sand = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.34, 0.09, 12), makeMat(0xd97706, 0.92, 0.02)), castShadows);
      sand.position.y = -0.59;
      g.add(sand);
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, -0.58, 0),
        new THREE.Vector3(0.08, -0.05, 0),
        new THREE.Vector3(-0.04, 0.48, 0.04),
      ]);
      g.add(shadowify(new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.085, 9, false), makeMat(0x92400e, 0.88, 0.02)), castShadows));
      // Bark rings along trunk
      for (let k = 0; k < 4; k++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.015, 6, 12), makeMat(0x78350f, 0.9, 0.02));
        ring.rotation.x = Math.PI / 2;
        ring.position.set(k === 1 || k === 2 ? 0.04 : 0.01, -0.38 + k * 0.24, 0.01);
        g.add(ring);
      }
      // Coconuts cluster
      const cocoMat = makeMat(0x451a03, 0.85, 0.02);
      [[0.04, 0.4, 0.1], [-0.1, 0.38, 0.08], [-0.02, 0.38, -0.06]].forEach(([cx, cy, cz]) => {
        const coco = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 10), cocoMat);
        coco.position.set(cx, cy, cz);
        g.add(coco);
      });
      const leafMat = makeMat(mainColor, 0.65, 0.04);
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2;
        const frond = shadowify(new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.72, 5), leafMat), castShadows);
        frond.position.set(-0.04 + Math.cos(a) * 0.3, 0.46, 0.04 + Math.sin(a) * 0.3);
        frond.rotation.z = -Math.cos(a) * 1.18;
        frond.rotation.x = Math.sin(a) * 1.18;
        g.add(frond);
      }
      break;
    }
    case 'cactus': {
      const cm = makeMat(mainColor, 0.78, 0.02);
      g.add(shadowify(new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.72, 6, 12), cm), castShadows));
      const armL = shadowify(new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.3, 6, 10), cm), castShadows);
      armL.position.set(-0.22, 0.08, 0);
      armL.rotation.z = Math.PI / 5;
      const armR = shadowify(new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.28, 6, 10), cm), castShadows);
      armR.position.set(0.22, -0.02, 0);
      armR.rotation.z = -Math.PI / 5;
      g.add(armL, armR);
      break;
    }
    case 'bamboo': {
      const bm = makeMat(mainColor, 0.6, 0.04);
      [-0.18, 0, 0.18].forEach((bx, idx) => {
        const h = 1.0 + idx * 0.18;
        const stalk = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, h, 10), bm), castShadows);
        stalk.position.set(bx, h / 2 - 0.5, (idx - 1) * 0.08);
        g.add(stalk);
        const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.34, 4), makeMat(0x22c55e, 0.65, 0.02));
        leaf.position.set(bx + 0.12, h - 0.65, 0);
        leaf.rotation.z = -1.1;
        g.add(leaf);
      });
      break;
    }
    case 'mountain_peak': {
      const m1 = shadowify(new THREE.Mesh(new THREE.ConeGeometry(0.76, 1.12, 7), makeMat(mainColor, 0.88, 0.04)), castShadows);
      m1.position.y = 0.05;
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.29, 0.42, 7), whiteMat);
      cap.position.y = 0.41;
      const m2 = shadowify(new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.72, 6), matteDark), castShadows);
      m2.position.set(0.45, -0.15, -0.15);
      g.add(m1, cap, m2);
      break;
    }
    case 'rock_cluster': {
      [
        [0, -0.12, 0, 0.36],
        [0.32, -0.22, 0.14, 0.24],
        [-0.28, -0.24, -0.1, 0.22],
      ].forEach(([x, y, z, r], i) => {
        const stone = shadowify(new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), makeMat(i === 0 ? mainColor : 0x57534e, 0.9, 0.04)), castShadows);
        stone.position.set(x, y, z);
        stone.scale.set(1.18, 0.75, 0.95);
        g.add(stone);
      });
      break;
    }
    case 'cloud_puff': {
      const cloudMat = makeMat(0xf8fafc, 0.76, 0.0);
      [
        [0, 0.05, 0, 0.34],
        [-0.3, -0.04, 0.06, 0.26],
        [0.32, -0.02, -0.04, 0.28],
        [-0.12, 0.2, -0.05, 0.24],
        [0.18, 0.18, 0.08, 0.22],
      ].forEach(([x, y, z, r]) => {
        const s = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 14), cloudMat);
        s.position.set(x, y, z);
        g.add(s);
      });
      break;
    }
    case 'sun_orb': {
      g.add(new THREE.Mesh(new THREE.SphereGeometry(0.4, 22, 22), makeMat(mainColor, 0.22, 0.1, { emissive: 0xf59e0b, emissiveIntensity: 0.75 })));
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const ray = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.32, 6), goldMat);
        ray.position.set(Math.cos(a) * 0.62, Math.sin(a) * 0.62, 0);
        ray.rotation.z = a - Math.PI / 2;
        g.add(ray);
      }
      break;
    }
    case 'rainbow_arc': {
      [0xef4444, 0xf97316, 0xfacc15, 0x22c55e, 0x3b82f6, 0x9333ea].forEach((c, i) => {
        const arc = new THREE.Mesh(new THREE.TorusGeometry(0.95 - i * 0.08, 0.042, 8, 32, Math.PI), makeMat(c, 0.35, 0.05, { emissive: c, emissiveIntensity: 0.25 }));
        g.add(arc);
      });
      break;
    }
    case 'campfire': {
      const logMat = makeMat(0x78350f, 0.9, 0.02);
      for (let i = 0; i < 3; i++) {
        const log = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.68, 8), logMat), castShadows);
        log.position.y = -0.26;
        log.rotation.z = Math.PI / 2;
        log.rotation.y = (i / 3) * Math.PI;
        g.add(log);
      }
      const f1 = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.56, 8), makeMat(0xf97316, 0.3, 0, { emissive: 0xea580c, emissiveIntensity: 1.0 }));
      f1.position.y = 0.06;
      const f2 = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.38, 8), makeMat(0xfacc15, 0.2, 0, { emissive: 0xfacc15, emissiveIntensity: 1.2 }));
      f2.position.y = 0.02;
      g.add(f1, f2);
      break;
    }
    case 'flower_bloom': {
      const stem = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.72, 8), makeMat(0x16a34a, 0.7, 0.02)), castShadows);
      stem.position.y = -0.2;
      g.add(stem);
      const center = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), goldMat);
      center.position.y = 0.22;
      g.add(center);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const petal = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), makeMat(mainColor, 0.45, 0.04));
        petal.position.set(Math.cos(a) * 0.22, 0.22 + Math.sin(a) * 0.22, 0);
        petal.scale.set(1.2, 0.8, 0.45);
        petal.rotation.z = a;
        g.add(petal);
      }
      break;
    }
    case 'mushroom_3d': {
      const stem = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.42, 12), whiteMat), castShadows);
      stem.position.y = -0.18;
      const cap = shadowify(new THREE.Mesh(new THREE.SphereGeometry(0.36, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.56), makeMat(mainColor, 0.42, 0.04)), castShadows);
      cap.position.y = 0.04;
      g.add(stem, cap);
      [
        [0.16, 0.26, 0.18],
        [-0.18, 0.24, 0.12],
        [0, 0.34, -0.05],
      ].forEach(([sx, sy, sz]) => {
        const spot = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), whiteMat);
        spot.position.set(sx, sy, sz);
        g.add(spot);
      });
      break;
    }
    case 'snowman': {
      const b1 = shadowify(new THREE.Mesh(new THREE.SphereGeometry(0.32, 18, 18), whiteMat), castShadows);
      b1.position.y = -0.26;
      const b2 = shadowify(new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 18), whiteMat), castShadows);
      b2.position.y = 0.18;
      const head = shadowify(new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), whiteMat), castShadows);
      head.position.y = 0.5;
      const nose = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.18, 8), makeMat(0xf97316, 0.5, 0.05));
      nose.rotation.x = Math.PI / 2;
      nose.position.set(0, 0.5, 0.22);
      const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.22, 12), matteDark);
      hat.position.y = 0.72;
      g.add(b1, b2, head, nose, hat);
      break;
    }

    // -------- CITY, BUILDINGS & TRANSPORT --------
    case 'skyscraper': {
      // Architectural podium base + curtain-wall tower + vertical mullions + upper setback + glowing spire
      const podium = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.2, 0.72), matteDark), castShadows);
      podium.position.y = -0.62;
      const body = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.56, 1.18, 0.56), makeMat(mainColor, 0.24, 0.62, { clearcoat: 0.7 })), castShadows);
      body.position.y = 0.06;
      const upper = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.34, 0.42), makeMat(mainColor, 0.22, 0.68)), castShadows);
      upper.position.y = 0.78;
      g.add(podium, body, upper);
      const winMat = makeMat(0xbae6fd, 0.1, 0.85, { emissive: 0x38bdf8, emissiveIntensity: isDark ? 0.72 : 0.22 });
      for (let r = -2; r <= 2; r++) {
        const strip = new THREE.Mesh(new THREE.BoxGeometry(0.59, 0.085, 0.59), winMat);
        strip.position.y = 0.04 + r * 0.21;
        g.add(strip);
      }
      [-0.18, 0.18].forEach((mx) => {
        const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.18, 0.6), metalTrim);
        mullion.position.set(mx, 0.06, 0);
        g.add(mullion);
      });
      const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.05, 0.42, 10), metalTrim);
      spire.position.y = 1.14;
      const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 10), makeMat(0xef4444, 0.1, 0, { emissive: 0xef4444, emissiveIntensity: 1.4 }));
      beacon.position.y = 1.36;
      g.add(spire, beacon);
      break;
    }
    case 'house_3d': {
      // Stone foundation + warm stucco walls + overhanging pitched roof + chimney + porch step + framed glowing windows
      const foundation = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.11, 0.8), makeMat(0x64748b, 0.9, 0.04)), castShadows);
      foundation.position.y = -0.42;
      const body = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.58, 0.7), makeMat(0xfef3c7, 0.78, 0.02)), castShadows);
      body.position.y = -0.08;
      const roof = shadowify(new THREE.Mesh(new THREE.ConeGeometry(0.72, 0.48, 4), makeMat(mainColor, 0.55, 0.08)), castShadows);
      roof.position.y = 0.44;
      roof.rotation.y = Math.PI / 4;
      const chimney = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 0.14), makeMat(0x9a3412, 0.85, 0.04)), castShadows);
      chimney.position.set(0.24, 0.46, -0.14);
      const step = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.07, 0.16), makeMat(0x94a3b8, 0.86, 0.04));
      step.position.set(-0.1, -0.36, 0.4);
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.36, 0.06), makeMat(0x78350f, 0.72, 0.06));
      door.position.set(-0.1, -0.19, 0.35);
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), goldMat);
      knob.position.set(-0.04, -0.2, 0.39);
      const winGlassMat = makeMat(0xfde68a, 0.18, 0.35, { emissive: 0xf59e0b, emissiveIntensity: isDark ? 0.85 : 0.42 });
      const winFrame = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.05), makeMat(0x475569, 0.65, 0.15));
      winFrame.position.set(0.22, -0.02, 0.35);
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.17, 0.06), winGlassMat);
      win.position.set(0.22, -0.02, 0.355);
      const bush = shadowify(new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 10), makeMat(0x16a34a, 0.8, 0.02)), castShadows);
      bush.position.set(0.38, -0.31, 0.34);
      g.add(foundation, body, roof, chimney, step, door, knob, winFrame, win, bush);
      break;
    }
    case 'car_3d': {
      // Sculpted beveled body + sloped cabin glass + spinning wheels with metallic rims + twin headlights/taillights + bumper
      const bodyShape = new THREE.Shape();
      bodyShape.moveTo(-0.56, -0.08);
      bodyShape.lineTo(0.56, -0.08);
      bodyShape.lineTo(0.54, 0.08);
      bodyShape.lineTo(0.32, 0.12);
      bodyShape.lineTo(0.18, 0.3);
      bodyShape.lineTo(-0.28, 0.3);
      bodyShape.lineTo(-0.42, 0.12);
      bodyShape.lineTo(-0.56, 0.08);
      bodyShape.closePath();
      const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, { depth: 0.48, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 });
      bodyGeo.translate(0, 0, -0.24);
      const chassis = shadowify(new THREE.Mesh(bodyGeo, makeMat(mainColor, 0.16, 0.32, { clearcoat: 1.0 })), castShadows);
      chassis.position.y = -0.1;
      g.add(chassis);

      const glassMat = makeMat(0x0f172a, 0.08, 0.88, { clearcoat: 1.0 });
      const winSide = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.56), glassMat);
      winSide.position.set(-0.04, 0.1, 0);
      const roofTrim = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.04, 0.52), metalTrim);
      roofTrim.position.set(-0.05, 0.21, 0);
      g.add(winSide, roofTrim);

      // Rubber tires + shiny metallic rims tagged 'wheel' for velocity-synced spin!
      const tireGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.11, 18);
      tireGeo.rotateX(Math.PI / 2);
      const rimGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.12, 12);
      rimGeo.rotateX(Math.PI / 2);
      const wheelMat = makeMat(0x0f172a, 0.88, 0.08);
      const wheelCoords: Array<[number, number, number]> = [
        [-0.33, -0.21, 0.26],
        [0.33, -0.21, 0.26],
        [-0.33, -0.21, -0.26],
        [0.33, -0.21, -0.26],
      ];
      wheelCoords.forEach(([wx, wy, wz]) => {
        const wGrp = new THREE.Group();
        wGrp.name = 'wheel';
        wGrp.position.set(wx, wy, wz);
        const tire = shadowify(new THREE.Mesh(tireGeo, wheelMat), castShadows);
        const rim = new THREE.Mesh(rimGeo, metalTrim);
        wGrp.add(tire, rim);
        g.add(wGrp);
      });

      const headL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 0.13), makeMat(0xfef08a, 0.1, 0, { emissive: 0xfacc15, emissiveIntensity: 1.1 }));
      headL.position.set(0.57, -0.09, 0.14);
      const headR = headL.clone();
      headR.position.z = -0.14;
      const tailL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.07, 0.13), makeMat(0xef4444, 0.1, 0, { emissive: 0xdc2626, emissiveIntensity: 0.9 }));
      tailL.position.set(-0.57, -0.09, 0.14);
      const tailR = tailL.clone();
      tailR.position.z = -0.14;
      g.add(headL, headR, tailL, tailR);
      break;
    }
    case 'bus_3d': {
      const body = shadowify(new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.5, 0.56), makeMat(mainColor, 0.2, 0.22, { clearcoat: 0.9 })), castShadows);
      body.position.y = 0.04;
      const winBand = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.19, 0.58), makeMat(0x0f172a, 0.1, 0.85));
      winBand.position.set(0.02, 0.12, 0);
      const acPod = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.36), whiteMat);
      acPod.position.set(0, 0.33, 0);
      const bumper = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.07, 0.58), matteDark);
      bumper.position.y = -0.18;
      const headLamp = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 0.42), makeMat(0xfef08a, 0.1, 0, { emissive: 0xfacc15, emissiveIntensity: 1.0 }));
      headLamp.position.set(0.67, -0.1, 0);
      g.add(body, winBand, acPod, bumper, headLamp);
      const wg = new THREE.CylinderGeometry(0.14, 0.14, 0.11, 16);
      wg.rotateX(Math.PI / 2);
      const rg = new THREE.CylinderGeometry(0.075, 0.075, 0.12, 10);
      rg.rotateX(Math.PI / 2);
      [-0.42, 0.42].forEach((wx) => {
        [-0.27, 0.27].forEach((wz) => {
          const wGrp = new THREE.Group();
          wGrp.name = 'wheel';
          wGrp.position.set(wx, -0.22, wz);
          wGrp.add(shadowify(new THREE.Mesh(wg, makeMat(0x0f172a, 0.88, 0.08)), castShadows), new THREE.Mesh(rg, metalTrim));
          g.add(wGrp);
        });
      });
      break;
    }
    case 'train_3d': {
      const body = shadowify(new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.44, 0.52), makeMat(0xf8fafc, 0.22, 0.2, { clearcoat: 0.9 })), castShadows);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.1, 0.54), mainMat);
      stripe.position.y = -0.05;
      const windows = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.14, 0.54), makeMat(0x0f172a, 0.1, 0.86));
      windows.position.set(-0.04, 0.1, 0);
      const nose = shadowify(new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.42, 10), mainMat), castShadows);
      nose.rotation.z = -Math.PI / 2;
      nose.position.x = 0.88;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10), makeMat(0xfef08a, 0.1, 0, { emissive: 0xfacc15, emissiveIntensity: 1.2 }));
      head.position.set(1.06, -0.04, 0);
      const panto = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.14, 0.08), metalTrim);
      panto.position.set(-0.32, 0.29, 0);
      g.add(body, stripe, windows, nose, head, panto);
      [-0.44, 0, 0.44].forEach((wx) => {
        const wGrp = new THREE.Group();
        wGrp.name = 'wheel';
        wGrp.position.set(wx, -0.24, 0);
        const w = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.56, 14), matteDark);
        w.rotation.x = Math.PI / 2;
        wGrp.add(w);
        g.add(wGrp);
      });
      break;
    }
    case 'airplane': {
      const fuselage = shadowify(new THREE.Mesh(new THREE.CapsuleGeometry(0.135, 0.88, 10, 18), makeMat(0xf8fafc, 0.2, 0.2, { clearcoat: 0.9 })), castShadows);
      fuselage.rotation.z = Math.PI / 2;
      const cockpit = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 0.18), makeMat(0x0f172a, 0.08, 0.9));
      cockpit.position.set(0.42, 0.06, 0);
      const wing = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.045, 1.28), mainMat), castShadows);
      wing.position.x = 0.04;
      const engL = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.055, 0.26, 12), metalTrim);
      engL.rotation.z = Math.PI / 2;
      engL.position.set(0.06, -0.07, 0.34);
      const engR = engL.clone();
      engR.position.z = -0.34;
      const tailWing = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.46), mainMat);
      tailWing.position.set(-0.44, 0.04, 0);
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.3, 0.04), mainMat);
      fin.position.set(-0.44, 0.19, 0);
      g.add(fuselage, cockpit, wing, engL, engR, tailWing, fin);
      break;
    }
    case 'helicopter': {
      const cabin = shadowify(new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.36, 8, 14), mainMat), castShadows);
      cabin.rotation.z = Math.PI / 2;
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.08, 0.08), mainMat);
      tail.position.set(-0.5, 0.04, 0);
      const rotor = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.03, 0.09), matteDark);
      rotor.position.y = 0.28;
      const skidL = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.04, 0.04), metalTrim);
      skidL.position.set(0, -0.26, 0.18);
      const skidR = skidL.clone();
      skidR.position.z = -0.18;
      g.add(cabin, tail, rotor, skidL, skidR);
      break;
    }
    case 'hot_air_balloon': {
      const env = shadowify(new THREE.Mesh(new THREE.SphereGeometry(0.46, 20, 18), mainMat), castShadows);
      env.position.y = 0.28;
      env.scale.y = 1.15;
      const stripe = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.05, 8, 28), goldMat);
      stripe.position.y = 0.28;
      stripe.rotation.x = Math.PI / 2;
      const basket = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.2, 0.24), makeMat(0x92400e, 0.85, 0.02)), castShadows);
      basket.position.y = -0.42;
      g.add(env, stripe, basket);
      break;
    }
    case 'sailboat': {
      const hullShape = new THREE.Shape();
      hullShape.moveTo(-0.52, -0.06);
      hullShape.lineTo(0.56, -0.06);
      hullShape.lineTo(0.42, -0.26);
      hullShape.lineTo(-0.42, -0.26);
      hullShape.closePath();
      const hullGeo = new THREE.ExtrudeGeometry(hullShape, { depth: 0.34, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 2 });
      hullGeo.translate(0, 0, -0.17);
      const hull = shadowify(new THREE.Mesh(hullGeo, makeMat(0x78350f, 0.72, 0.05)), castShadows);
      const deckTrim = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.045, 0.36), makeMat(0xd97706, 0.65, 0.06));
      deckTrim.position.set(0.02, -0.04, 0);
      const cabin = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.24), whiteMat), castShadows);
      cabin.position.set(-0.18, 0.04, 0);
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.032, 1.04, 10), matteDark);
      mast.position.set(0.04, 0.42, 0);
      const mainSail = shadowify(new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.82, 3), whiteMat), castShadows);
      mainSail.position.set(0.22, 0.34, 0);
      mainSail.scale.z = 0.12;
      const jib = shadowify(new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.62, 3), makeMat(0xfef3c7, 0.55, 0.02)), castShadows);
      jib.position.set(-0.22, 0.28, 0);
      jib.scale.z = 0.12;
      jib.rotation.y = Math.PI;
      const flag = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.09, 0.02), mainMat);
      flag.position.set(0.14, 0.88, 0);
      g.add(hull, deckTrim, cabin, mast, mainSail, jib, flag);
      break;
    }
    case 'submarine': {
      const hull = shadowify(new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.72, 8, 16), mainMat), castShadows);
      hull.rotation.z = Math.PI / 2;
      const tower = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 0.2), mainMat), castShadows);
      tower.position.set(0.05, 0.24, 0);
      const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.2, 8), matteDark);
      scope.position.set(0.08, 0.42, 0);
      g.add(hull, tower, scope);
      break;
    }
    case 'streetlamp': {
      const pole = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 1.24, 10), matteDark), castShadows);
      pole.position.y = -0.05;
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.05, 0.05), matteDark);
      arm.position.set(0.14, 0.56, 0);
      const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 14), makeMat(mainColor, 0.15, 0, { emissive: mainColor, emissiveIntensity: 1.0 }));
      lantern.position.set(0.26, 0.45, 0);
      const base = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.1, 12), metalTrim), castShadows);
      base.position.y = -0.66;
      g.add(pole, arm, lantern, base);
      break;
    }
    case 'traffic_light': {
      const pole = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.85, 10), metalTrim), castShadows);
      pole.position.y = -0.25;
      const head = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.58, 0.2), matteDark), castShadows);
      head.position.y = 0.38;
      [0xef4444, 0xfacc15, 0x22c55e].forEach((c, idx) => {
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 10), makeMat(c, 0.15, 0, { emissive: c, emissiveIntensity: 0.9 }));
        bulb.position.set(0, 0.54 - idx * 0.16, 0.11);
        g.add(bulb);
      });
      g.add(pole, head);
      break;
    }
    case 'bridge_arch': {
      const deck = shadowify(new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.12, 0.36), metalTrim), castShadows);
      deck.position.y = -0.08;
      const arch = shadowify(new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.06, 10, 28, Math.PI), mainMat), castShadows);
      arch.position.y = -0.08;
      g.add(deck, arch);
      [-0.58, 0.58].forEach((px) => {
        const pier = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.54, 0.34), matteDark), castShadows);
        pier.position.set(px, -0.35, 0);
        g.add(pier);
      });
      break;
    }
    case 'lighthouse': {
      const tower = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.32, 1.15, 16), whiteMat), castShadows);
      const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.27, 0.28, 16), mainMat);
      stripe.position.y = -0.1;
      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.18, 16), makeMat(0xfef08a, 0.1, 0, { emissive: 0xfacc15, emissiveIntensity: 1.0 }));
      lamp.position.y = 0.64;
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.26, 16), mainMat);
      cap.position.y = 0.84;
      g.add(tower, stripe, lamp, cap);
      break;
    }
    case 'windmill': {
      const tower = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.36, 1.06, 8), makeMat(mainColor, 0.78, 0.04)), castShadows);
      const roof = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.28, 8), matteDark);
      roof.position.y = 0.66;
      g.add(tower, roof);
      for (let i = 0; i < 4; i++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.66, 0.03), whiteMat);
        const a = (i / 4) * Math.PI * 2;
        blade.position.set(Math.sin(a) * 0.3, 0.38 + Math.cos(a) * 0.3, 0.26);
        blade.rotation.z = -a;
        g.add(blade);
      }
      break;
    }
    case 'tent_camp': {
      const tent = shadowify(new THREE.Mesh(new THREE.ConeGeometry(0.56, 0.72, 4), mainMat), castShadows);
      tent.rotation.y = Math.PI / 4;
      const door = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.42, 3), matteDark);
      door.position.set(0, -0.14, 0.32);
      g.add(tent, door);
      break;
    }
    case 'bench_park': {
      const seat = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.08, 0.34), makeMat(mainColor, 0.78, 0.04)), castShadows);
      seat.position.y = -0.05;
      const back = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.32, 0.07), makeMat(mainColor, 0.78, 0.04)), castShadows);
      back.position.set(0, 0.16, -0.14);
      [-0.36, 0.36].forEach((lx) => {
        const leg = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.32, 0.3), matteDark), castShadows);
        leg.position.set(lx, -0.2, 0);
        g.add(leg);
      });
      g.add(seat, back);
      break;
    }
    case 'fountain_3d': {
      const basin = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.46, 0.26, 20), whiteMat), castShadows);
      basin.position.y = -0.24;
      const water = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.06, 20), makeMat(mainColor, 0.1, 0.3, { emissive: mainColor, emissiveIntensity: 0.35 }));
      water.position.y = -0.1;
      const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.14, 0.56, 14), whiteMat);
      spout.position.y = 0.06;
      const jet = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 14), makeMat(0xbae6fd, 0.1, 0.2, { emissive: 0x38bdf8, emissiveIntensity: 0.55 }));
      jet.position.y = 0.42;
      g.add(basin, water, spout, jet);
      break;
    }
    case 'solar_panel': {
      const stand = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.52, 10), metalTrim), castShadows);
      stand.position.y = -0.22;
      const panel = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.06, 0.62), makeMat(mainColor, 0.14, 0.78, { emissive: 0x0369a1, emissiveIntensity: 0.22 })), castShadows);
      panel.position.y = 0.12;
      panel.rotation.x = 0.48;
      g.add(stand, panel);
      break;
    }
    case 'wind_turbine': {
      const pole = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.09, 1.38, 12), whiteMat), castShadows);
      const hub = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), metalTrim);
      hub.position.set(0, 0.68, 0.08);
      g.add(pole, hub);
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        const b = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.58, 0.02), whiteMat);
        b.position.set(Math.sin(a) * 0.28, 0.68 + Math.cos(a) * 0.28, 0.1);
        b.rotation.z = -a;
        g.add(b);
      }
      break;
    }

    // -------- SCIENCE & EDUCATION --------
    case 'dna_helix': {
      const altMat = makeMat(0xec4899, 0.24, 0.35, { emissive: 0xbe185d, emissiveIntensity: 0.22 });
      const nodeGeo = new THREE.SphereGeometry(0.085, 12, 12);
      for (let i = 0; i < 8; i++) {
        const y = -0.58 + i * 0.165;
        const a = i * 0.65;
        const x = Math.cos(a) * 0.3;
        const z = Math.sin(a) * 0.3;
        const n1 = new THREE.Mesh(nodeGeo, mainMat);
        n1.position.set(x, y, z);
        const n2 = new THREE.Mesh(nodeGeo, altMat);
        n2.position.set(-x, y, -z);
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.6, 8), whiteMat);
        bar.position.set(0, y, 0);
        bar.rotation.z = Math.PI / 2;
        bar.rotation.y = -a;
        g.add(n1, n2, bar);
      }
      break;
    }
    case 'atom_model': {
      g.add(new THREE.Mesh(new THREE.SphereGeometry(0.2, 18, 18), makeMat(mainColor, 0.2, 0.3, { emissive: mainColor, emissiveIntensity: 0.6 })));
      [
        [0, 0, 0],
        [Math.PI / 3, Math.PI / 4, 0],
        [-Math.PI / 3, -Math.PI / 4, 0],
      ].forEach(([rx, ry, rz]) => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.025, 8, 36), metalTrim);
        ring.rotation.set(rx, ry, rz);
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 10), goldMat);
        e.position.set(0.62, 0, 0);
        ring.add(e);
        g.add(ring);
      });
      break;
    }
    case 'flask_beaker': {
      const glass = makeMat(0xe0f2fe, 0.1, 0.25, { transparent: true, opacity: 0.58, clearcoat: 1.0 });
      const body = shadowify(new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.62, 20), glass), castShadows);
      body.position.y = -0.18;
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.38, 16), glass);
      neck.position.y = 0.28;
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.026, 8, 20), whiteMat);
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.46;
      const liquid = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.38, 18), makeMat(mainColor, 0.2, 0.1, { emissive: mainColor, emissiveIntensity: 0.55 }));
      liquid.position.y = -0.28;
      g.add(body, neck, rim, liquid);
      break;
    }
    case 'globe_3d': {
      g.add(shadowify(new THREE.Mesh(new THREE.SphereGeometry(0.44, 24, 24), makeMat(mainColor, 0.36, 0.22)), castShadows));
      g.add(new THREE.Mesh(new THREE.SphereGeometry(0.452, 12, 12), makeMat(0x22c55e, 0.72, 0.04, { transparent: true, opacity: 0.42, wireframe: true })));
      const cradle = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.032, 8, 28, Math.PI * 1.25), goldMat);
      cradle.rotation.z = -Math.PI * 0.62;
      const base = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.32, 0.12, 18), matteDark), castShadows);
      base.position.y = -0.62;
      g.add(cradle, base);
      break;
    }
    case 'book_stack': {
      [
        { y: -0.22, rot: 0.08, c: mainColor },
        { y: -0.02, rot: -0.14, c: 0x0ea5e9 },
        { y: 0.18, rot: 0.18, c: 0xf59e0b },
      ].forEach((b) => {
        const cover = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.18, 0.56), makeMat(b.c, 0.65, 0.08)), castShadows);
        cover.position.y = b.y;
        cover.rotation.y = b.rot;
        cover.add(new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.13, 0.5), whiteMat));
        g.add(cover);
      });
      break;
    }
    case 'graduation_cap': {
      const cap = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.07, 0.84), matteDark), castShadows);
      cap.position.y = 0.18;
      cap.rotation.x = 0.12;
      cap.rotation.y = Math.PI / 4;
      const skull = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.32, 0.28, 16), matteDark), castShadows);
      skull.position.y = -0.02;
      const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, 0.42, 8), goldMat);
      tassel.position.set(0.32, 0.0, 0.28);
      tassel.rotation.z = -0.35;
      g.add(cap, skull, tassel);
      break;
    }
    case 'lightbulb_3d': {
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.34, 22, 22), makeMat(mainColor, 0.16, 0.1, { emissive: mainColor, emissiveIntensity: 0.85 }));
      bulb.position.y = 0.16;
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.14, 0.2, 16), metalTrim);
      neck.position.y = -0.18;
      const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.11, 0.16, 12), matteDark);
      screw.position.y = -0.36;
      g.add(bulb, neck, screw);
      break;
    }
    case 'gear_wheel': {
      g.add(shadowify(new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.11, 10, 24), mainMat), castShadows));
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const tooth = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.22, 0.16), mainMat), castShadows);
        tooth.position.set(Math.cos(a) * 0.5, Math.sin(a) * 0.5, 0);
        tooth.rotation.z = a;
        g.add(tooth);
      }
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.22, 16), metalTrim);
      hub.rotation.x = Math.PI / 2;
      g.add(hub);
      break;
    }
    case 'telescope': {
      const tube = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.09, 0.92, 16), whiteMat), castShadows);
      tube.rotation.z = -0.68;
      tube.position.y = 0.24;
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.08, 16), makeMat(0x38bdf8, 0.1, 0.8));
      lens.rotation.z = -0.68;
      lens.position.set(0.28, 0.52, 0);
      const stand = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.68, 10), matteDark), castShadows);
      stand.position.y = -0.18;
      g.add(tube, lens, stand);
      break;
    }
    case 'microscope': {
      const base = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.12, 0.42), matteDark), castShadows);
      base.position.y = -0.34;
      const arm = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.62, 0.12), whiteMat), castShadows);
      arm.position.set(-0.18, 0.02, 0);
      const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.07, 0.48, 14), metalTrim);
      scope.position.set(0.04, 0.24, 0);
      scope.rotation.z = -0.35;
      g.add(base, arm, scope);
      break;
    }
    case 'server_rack': {
      g.add(shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.66, 1.18, 0.52), matteDark), castShadows));
      for (let i = -2; i <= 2; i++) {
        const led = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.06, 0.05), makeMat(i % 2 === 0 ? 0x22d3ee : 0x22c55e, 0.2, 0, { emissive: i % 2 === 0 ? 0x22d3ee : 0x22c55e, emissiveIntensity: 0.9 }));
        led.position.set(0, i * 0.2, 0.26);
        g.add(led);
      }
      break;
    }
    case 'pencil_3d': {
      const body = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.92, 6), mainMat), castShadows);
      body.rotation.z = -0.35;
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.26, 6), makeMat(0xfde68a, 0.65, 0.02));
      tip.rotation.z = -0.35;
      tip.position.set(0.2, 0.54, 0);
      const eraser = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.16, 12), makeMat(0xf472b6, 0.72, 0.02));
      eraser.rotation.z = -0.35;
      eraser.position.set(-0.18, -0.5, 0);
      g.add(body, tip, eraser);
      break;
    }

    // -------- HERITAGE & FANTASY --------
    case 'castle_tower': {
      const base = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.2, 16), makeMat(0x475569, 0.9, 0.06)), castShadows);
      base.position.y = -0.44;
      const shaft = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.42, 0.96, 16), makeMat(mainColor, 0.84, 0.08)), castShadows);
      shaft.position.y = 0.08;
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.34, 0.12), makeMat(0x78350f, 0.82, 0.05));
      door.position.set(0, -0.26, 0.4);
      const windowSlit = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.2, 0.08), makeMat(0xfde68a, 0.2, 0, { emissive: 0xf59e0b, emissiveIntensity: 0.6 }));
      windowSlit.position.set(0, 0.24, 0.36);
      const roof = shadowify(new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.54, 16), makeMat(0x1d4ed8, 0.52, 0.14)), castShadows);
      roof.position.y = 0.8;
      const flagPole = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.28, 6), metalTrim);
      flagPole.position.y = 1.18;
      const flag = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.02), makeMat(0xe11d48, 0.6, 0.04));
      flag.position.set(0.12, 1.24, 0);
      g.add(base, shaft, door, windowSlit, roof, flagPole, flag);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const merlon = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.15, 0.14), whiteMat);
        merlon.position.set(Math.cos(a) * 0.34, 0.56, Math.sin(a) * 0.34);
        g.add(merlon);
      }
      break;
    }
    case 'pyramid': {
      const p1 = shadowify(new THREE.Mesh(new THREE.ConeGeometry(0.66, 0.92, 4), makeMat(mainColor, 0.72, 0.12)), castShadows);
      p1.rotation.y = Math.PI / 4;
      const p2 = shadowify(new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.56, 4), makeMat(0xb45309, 0.82, 0.06)), castShadows);
      p2.position.set(0.55, -0.18, -0.12);
      p2.rotation.y = Math.PI / 4;
      g.add(p1, p2);
      break;
    }
    case 'mosque_dome': {
      const plinth = shadowify(new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.12, 0.82), makeMat(0xcbd5e1, 0.84, 0.04)), castShadows);
      plinth.position.y = -0.5;
      const base = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.44, 0.68), whiteMat), castShadows);
      base.position.y = -0.22;
      const portal = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.32, 0.06), makeMat(0x047857, 0.65, 0.1));
      portal.position.set(0, -0.28, 0.34);
      const drum = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.12, 20), whiteMat), castShadows);
      drum.position.y = 0.03;
      const dome = shadowify(new THREE.Mesh(new THREE.SphereGeometry(0.36, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.58), makeMat(mainColor, 0.24, 0.4, { clearcoat: 0.7 })), castShadows);
      dome.position.y = 0.06;
      const spire = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 12), goldMat);
      spire.position.y = 0.46;
      [-0.54, 0.54].forEach((mx) => {
        const min = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.095, 1.0, 12), whiteMat), castShadows);
        min.position.set(mx, 0.06, 0);
        const balcony = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.1, 0.07, 12), goldMat);
        balcony.position.set(mx, 0.36, 0);
        const minCap = new THREE.Mesh(new THREE.ConeGeometry(0.095, 0.22, 12), goldMat);
        minCap.position.set(mx, 0.66, 0);
        g.add(min, balcony, minCap);
      });
      g.add(plinth, base, portal, drum, dome, spire);
      break;
    }
    case 'arch_gate': {
      const l = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.86, 0.28), makeMat(mainColor, 0.72, 0.1)), castShadows);
      l.position.set(-0.42, -0.1, 0);
      const r = l.clone();
      r.position.x = 0.42;
      const arch = shadowify(new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.12, 10, 24, Math.PI), makeMat(mainColor, 0.68, 0.12)), castShadows);
      arch.position.y = 0.32;
      g.add(l, r, arch);
      break;
    }
    case 'lantern_ramadan': {
      const base = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.32, 0.12, 8), goldMat), castShadows);
      base.position.y = -0.34;
      const core = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.48, 6), makeMat(mainColor, 0.18, 0.1, { emissive: 0xfacc15, emissiveIntensity: 0.95 }));
      core.position.y = -0.02;
      const cap = shadowify(new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.28, 6), goldMat), castShadows);
      cap.position.y = 0.34;
      g.add(base, core, cap);
      break;
    }
    case 'pillar_marble': {
      const shaft = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.21, 1.12, 16), whiteMat), castShadows);
      const b1 = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.12, 0.56), whiteMat), castShadows);
      b1.position.y = -0.58;
      const b2 = b1.clone();
      b2.position.y = 0.58;
      g.add(shaft, b1, b2);
      break;
    }
    case 'crown_3d': {
      g.add(shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.36, 0.28, 16, 1, true), goldMat), castShadows));
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const point = shadowify(new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.32, 6), goldMat), castShadows);
        point.position.set(Math.cos(a) * 0.38, 0.24, Math.sin(a) * 0.38);
        const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.06, 0), makeMat(i % 2 === 0 ? 0xe11d48 : 0x38bdf8, 0.1, 0.6, { emissive: i % 2 === 0 ? 0xe11d48 : 0x0ea5e9, emissiveIntensity: 0.4 }));
        gem.position.set(Math.cos(a) * 0.42, 0.0, Math.sin(a) * 0.42);
        g.add(point, gem);
      }
      break;
    }
    case 'treasure_chest': {
      const box = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.38, 0.48), makeMat(mainColor, 0.72, 0.12)), castShadows);
      box.position.y = -0.14;
      const lid = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.76, 14, 1, false, 0, Math.PI), makeMat(mainColor, 0.68, 0.15)), castShadows);
      lid.rotation.z = Math.PI / 2;
      lid.position.y = 0.05;
      g.add(box, lid);
      [-0.26, 0.26].forEach((bx) => {
        const strap = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 0.52), goldMat);
        strap.position.set(bx, -0.14, 0);
        g.add(strap);
      });
      const lock = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.08), goldMat);
      lock.position.set(0, -0.02, 0.26);
      g.add(lock);
      break;
    }
    case 'crystal_cluster': {
      const crysMat = makeMat(mainColor, 0.12, 0.3, { emissive: mainColor, emissiveIntensity: 0.45, transparent: true, opacity: 0.88 });
      [
        [0, 0.15, 0, 0.18, 0.92, 0.1],
        [-0.24, -0.04, 0.08, 0.14, 0.64, -0.35],
        [0.24, -0.08, -0.08, 0.13, 0.58, 0.4],
      ].forEach(([x, y, z, r, h, rz]) => {
        const c = shadowify(new THREE.Mesh(new THREE.OctahedronGeometry(r, 0), crysMat), castShadows);
        c.position.set(x, y, z);
        c.scale.y = h / (r * 2);
        c.rotation.z = rz;
        g.add(c);
      });
      break;
    }
    case 'potion_bottle': {
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 20, 20), makeMat(mainColor, 0.12, 0.2, { emissive: mainColor, emissiveIntensity: 0.55, transparent: true, opacity: 0.86 }));
      bulb.position.y = -0.12;
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.28, 14), makeMat(0xe0f2fe, 0.1, 0.25, { transparent: true, opacity: 0.65 }));
      neck.position.y = 0.24;
      const cork = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.08, 0.14, 12), makeMat(0xb45309, 0.85, 0.02));
      cork.position.y = 0.42;
      g.add(bulb, neck, cork);
      break;
    }
    case 'shield_3d': {
      const plate = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.32, 0.1, 6), mainMat), castShadows);
      plate.rotation.x = Math.PI / 2;
      const boss = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), goldMat);
      boss.position.z = 0.06;
      g.add(plate, boss, new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.04, 8, 6), metalTrim));
      break;
    }
    case 'sword_3d': {
      const blade = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.96, 0.04), metalTrim), castShadows);
      blade.position.y = 0.24;
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.2, 4), metalTrim);
      tip.position.y = 0.8;
      tip.rotation.y = Math.PI / 4;
      const guard = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.09, 0.1), goldMat), castShadows);
      guard.position.y = -0.24;
      const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.32, 10), matteDark);
      hilt.position.y = -0.44;
      g.add(blade, tip, guard, hilt);
      break;
    }

    // -------- LIFESTYLE & SPORTS --------
    case 'soccer_ball': {
      g.add(shadowify(new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 1), whiteMat), castShadows));
      g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.425, 1), makeMat(0x0f172a, 0.55, 0.1, { wireframe: true })));
      break;
    }
    case 'trophy_cup': {
      const cup = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.14, 0.48, 20), goldMat), castShadows);
      cup.position.y = 0.2;
      g.add(cup);
      [-0.3, 0.3].forEach((hx) => {
        const handle = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.035, 8, 18, Math.PI), goldMat);
        handle.position.set(hx, 0.22, 0);
        handle.rotation.z = hx > 0 ? -Math.PI / 2 : Math.PI / 2;
        g.add(handle);
      });
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.28, 12), goldMat);
      stem.position.y = -0.18;
      const base = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.42), matteDark), castShadows);
      base.position.y = -0.4;
      g.add(stem, base);
      break;
    }
    case 'coffee_mug': {
      g.add(shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.25, 0.56, 20), mainMat), castShadows));
      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.045, 8, 18, Math.PI), mainMat);
      handle.position.set(0.27, 0.0, 0);
      handle.rotation.z = -Math.PI / 2;
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.04, 18), makeMat(0x451a03, 0.2, 0.05));
      rim.position.y = 0.27;
      g.add(handle, rim);
      break;
    }
    case 'clock_3d': {
      const frame = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.12, 24), mainMat), castShadows);
      frame.rotation.x = Math.PI / 2;
      const face = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.135, 24), whiteMat);
      face.rotation.x = Math.PI / 2;
      const h1 = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.22, 0.04), matteDark);
      h1.position.set(0, 0.08, 0.08);
      const h2 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.035, 0.04), mainMat);
      h2.position.set(0.08, 0, 0.08);
      g.add(frame, face, h1, h2);
      break;
    }
    case 'heart_3d': {
      const shape = new THREE.Shape();
      shape.moveTo(0, -0.35);
      shape.bezierCurveTo(0.42, -0.02, 0.52, 0.38, 0.22, 0.48);
      shape.bezierCurveTo(0.06, 0.52, 0, 0.38, 0, 0.3);
      shape.bezierCurveTo(0, 0.38, -0.06, 0.52, -0.22, 0.48);
      shape.bezierCurveTo(-0.52, 0.38, -0.42, -0.02, 0, -0.35);
      const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.24, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3 });
      geo.center();
      g.add(shadowify(new THREE.Mesh(geo, makeMat(mainColor, 0.2, 0.15, { clearcoat: 0.9 })), castShadows));
      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.028, 10, 32), goldMat);
      halo.rotation.x = Math.PI * 0.35;
      g.add(halo);
      break;
    }
    case 'laptop_3d': {
      const base = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.06, 0.56), metalTrim), castShadows);
      base.position.y = -0.22;
      const lid = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.54, 0.05), matteDark), castShadows);
      lid.position.set(0, 0.04, -0.26);
      lid.rotation.x = -0.18;
      lid.add(new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.44, 0.06), makeMat(0x38bdf8, 0.12, 0.3, { emissive: 0x0ea5e9, emissiveIntensity: 0.55 })));
      g.add(base, lid);
      break;
    }
    case 'microphone_3d': {
      const head = shadowify(new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.26, 8, 16), metalTrim), castShadows);
      head.position.y = 0.24;
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.03, 8, 22), mainMat);
      band.position.y = 0.18;
      band.rotation.x = Math.PI / 2;
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.48, 8), matteDark);
      stand.position.y = -0.24;
      const foot = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, 0.07, 18), matteDark), castShadows);
      foot.position.y = -0.48;
      g.add(head, band, stand, foot);
      break;
    }
    case 'camera_3d': {
      g.add(shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.48, 0.38), matteDark), castShadows));
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.24, 18), metalTrim);
      lens.rotation.x = Math.PI / 2;
      lens.position.z = 0.24;
      const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.26, 16), makeMat(0x38bdf8, 0.08, 0.85));
      glass.rotation.x = Math.PI / 2;
      glass.position.z = 0.25;
      g.add(lens, glass);
      break;
    }
    case 'gift_box': {
      g.add(shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.56, 0.62), mainMat), castShadows));
      g.add(new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.58, 0.14), goldMat));
      g.add(new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.58, 0.66), goldMat));
      const bow = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.04, 8, 18), goldMat);
      bow.position.y = 0.34;
      g.add(bow);
      break;
    }
    case 'bell_gold': {
      const dome = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.38, 0.52, 20), goldMat), castShadows);
      const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 12), goldMat);
      clapper.position.y = -0.32;
      g.add(dome, clapper);
      break;
    }
    case 'music_note': {
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.72, 10), mainMat);
      stem.position.set(0.14, 0.12, 0);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 14), mainMat);
      head.scale.set(1.25, 0.9, 0.75);
      head.position.set(0, -0.22, 0);
      const flag = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.06), goldMat);
      flag.position.set(0.28, 0.42, 0);
      flag.rotation.z = -0.25;
      g.add(stem, head, flag);
      break;
    }

    // -------- TECH, MOTION & LEGO --------
    case 'glass_card': {
      g.add(shadowify(new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.72, 0.06), makeMat(isDark ? 0x1e293b : 0xfaf9f5, 0.18, 0.1, { clearcoat: 0.9, transparent: true, opacity: 0.8 })), castShadows));
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.09, 0.09), glowMat);
      bar.position.y = 0.22;
      const bar2 = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.12, 0.08), matteDark);
      bar2.position.set(-0.1, -0.05, 0);
      g.add(bar, bar2);
      break;
    }
    case 'gyro_ring': {
      g.add(new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.04, 12, 36), glowMat));
      const inner = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.028, 10, 28), metalTrim);
      inner.rotation.x = Math.PI / 3;
      g.add(inner, new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), goldMat));
      break;
    }
    case 'neon_pillar': {
      g.add(shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.34, 1.56, 0.34), matteDark), castShadows));
      [-0.45, 0, 0.45].forEach((py) => {
        const rib = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.08, 0.38), glowMat);
        rib.position.y = py;
        g.add(rib);
      });
      const crown = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), glowMat);
      crown.position.y = 1.02;
      g.add(crown);
      break;
    }
    case 'energy_core': {
      g.add(new THREE.Mesh(new THREE.OctahedronGeometry(0.34, 0), glowMat));
      g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.5, 0), makeMat(0xffffff, 0.2, 0.85, { wireframe: true })));
      break;
    }
    case 'portal_ring': {
      const arch = shadowify(new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.09, 12, 36), glowMat), castShadows);
      arch.position.y = 0.08;
      const base = shadowify(new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.16, 0.42), matteDark), castShadows);
      base.position.y = -0.68;
      const field = new THREE.Mesh(new THREE.CircleGeometry(0.68, 28), makeMat(mainColor, 0.15, 0.1, { transparent: true, opacity: 0.28, emissive: mainColor, emissiveIntensity: 0.55 }));
      field.position.y = 0.08;
      g.add(arch, base, field);
      break;
    }
    case 'drone_3d': {
      g.add(shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.14, 0.38), matteDark), castShadows));
      const lens = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 12), glowMat);
      lens.position.set(0, -0.02, 0.2);
      g.add(lens);
      [
        [-0.36, 0.06, -0.36],
        [0.36, 0.06, -0.36],
        [-0.36, 0.06, 0.36],
        [0.36, 0.06, 0.36],
      ].forEach(([rx, ry, rz]) => {
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.04, 0.04), metalTrim);
        arm.position.set(rx * 0.5, 0.02, rz * 0.5);
        arm.rotation.y = rx * rz > 0 ? -Math.PI / 4 : Math.PI / 4;
        const rotor = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.02, 6, 16), glowMat);
        rotor.position.set(rx, ry, rz);
        rotor.rotation.x = Math.PI / 2;
        g.add(arm, rotor);
      });
      break;
    }
    case 'coin_star': {
      const coin = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.1, 24), goldMat), castShadows);
      coin.rotation.x = Math.PI / 2;
      const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), makeMat(0xfef08a, 0.18, 0.9, { emissive: 0xf59e0b, emissiveIntensity: 0.4 }));
      star.position.z = 0.05;
      g.add(coin, star);
      break;
    }
    case 'brick_2x4': {
      const absMat = makeMat(mainColor, 0.14, 0.04, { clearcoat: 1.0 });
      g.add(shadowify(new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.42, 0.56), absMat), castShadows));
      const studGeo = new THREE.CylinderGeometry(0.095, 0.095, 0.12, 12);
      for (let gx = 0; gx < 4; gx++) {
        for (let gz = 0; gz < 2; gz++) {
          const stud = shadowify(new THREE.Mesh(studGeo, absMat), castShadows);
          stud.position.set(-0.375 + gx * 0.25, 0.26, -0.13 + gz * 0.26);
          g.add(stud);
        }
      }
      break;
    }
    case 'brick_tower': {
      const palette = [0xe11d48, 0xfacc15, 0x2563eb, 0x16a34a];
      for (let i = 0; i < 4; i++) {
        const m = makeMat(palette[i], 0.14, 0.04, { clearcoat: 1.0 });
        const b = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.68 - i * 0.06, 0.26, 0.48 - i * 0.04), m), castShadows);
        b.position.y = -0.34 + i * 0.28;
        g.add(b);
      }
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.12, 12), goldMat);
      cap.position.y = 0.68;
      g.add(cap);
      break;
    }
    case 'brick_tree': {
      const trunk = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.52, 0.24), makeMat(0x92400e, 0.2, 0.04, { clearcoat: 0.9 })), castShadows);
      trunk.position.y = -0.28;
      g.add(trunk);
      const green = makeMat(mainColor, 0.15, 0.04, { clearcoat: 1.0 });
      [
        [0, 0.08, 0, 0.64, 0.24, 0.64],
        [0, 0.34, 0, 0.46, 0.24, 0.46],
        [0, 0.58, 0, 0.26, 0.2, 0.26],
      ].forEach(([x, y, z, w, h, d]) => {
        const tier = shadowify(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), green), castShadows);
        tier.position.set(x, y, z);
        g.add(tier);
      });
      break;
    }
    case 'brick_house': {
      const plinth = shadowify(new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.1, 0.8), makeMat(0x16a34a, 0.24, 0.04, { clearcoat: 0.7 })), castShadows);
      plinth.position.y = -0.45;
      const wall = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.56, 0.68), makeMat(mainColor, 0.14, 0.04, { clearcoat: 1.0 })), castShadows);
      wall.position.y = -0.14;
      const roof = shadowify(new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.26, 0.78), makeMat(0xe11d48, 0.14, 0.04, { clearcoat: 1.0 })), castShadows);
      roof.position.y = 0.26;
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.36, 0.06), makeMat(0x2563eb, 0.14, 0.04, { clearcoat: 1.0 }));
      door.position.set(-0.14, -0.24, 0.34);
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.2, 0.06), makeMat(0xbae6fd, 0.12, 0.3, { emissive: 0xfef08a, emissiveIntensity: isDark ? 0.55 : 0.15 }));
      win.position.set(0.2, -0.06, 0.34);
      g.add(plinth, wall, roof, door, win);
      for (let sx = -0.3; sx <= 0.3; sx += 0.3) {
        const stud = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.1, 10), makeMat(0xe11d48, 0.14, 0.04, { clearcoat: 1.0 }));
        stud.position.set(sx, 0.44, 0);
        g.add(stud);
      }
      break;
    }
    default: {
      g.add(shadowify(new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), mainMat), castShadows));
      break;
    }
  }

  // Shift ground/road/water geometry so its local origin sits EXACTLY at bottom-center (min.y === 0).
  // That guarantees zero root/foundation lift when trees sway or vehicles drive!
  g.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(g);
  const rawOffset = Number.isFinite(box.min.y) ? -box.min.y : 0.4;
  if (meta.placement === 'ground' || meta.placement === 'road' || meta.placement === 'water') {
    for (const child of g.children) {
      child.position.y += rawOffset;
    }
    g.userData.bottomOffset = 0;
  } else {
    g.userData.bottomOffset = rawOffset;
  }
  g.userData.placement = meta.placement;

  return g;
}

export function disposeThreeObjectGroup(group: THREE.Group): void {
  group.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    if (mesh.material) {
      if (Array.isArray(mesh.material)) {
        mesh.material.forEach((m) => m.dispose());
      } else {
        mesh.material.dispose();
      }
    }
  });
}
