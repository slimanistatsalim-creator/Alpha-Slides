import { renderDomainIllustrationSvg } from './domainSvgRenderer';
import { normalizeArabicSearch } from './famousFiguresCatalog';
import {
  WORLD_COUNTRIES_AND_CAPITALS,
  getCountryFlagDataUrl,
  type WorldCountryMeta,
} from './worldFlagsAndCapitals';

export type VisualAssetDomainId =
  | 'vegetables'
  | 'fruits'
  | 'food'
  | 'anatomy'
  | 'professions'
  | 'tools'
  | 'places'
  | 'realestate'
  | 'vehicles'
  | 'flags_capitals'
  | 'science_tech'
  | 'nature_animals'
  | 'business_finance'
  | 'education_books'
  | 'sports_health'
  | 'islamic_heritage';

export interface VisualDomainMeta {
  id: VisualAssetDomainId;
  labelAr: string;
  labelEn: string;
  bgStart: string;
  bgEnd: string;
  accent: string;
}

export const VISUAL_DOMAIN_META: Record<VisualAssetDomainId, VisualDomainMeta> = {
  vegetables: { id: 'vegetables', labelAr: 'الخضر', labelEn: 'Vegetables', bgStart: '#064e3b', bgEnd: '#14532d', accent: '#4ade80' },
  fruits: { id: 'fruits', labelAr: 'الفواكه', labelEn: 'Fruits', bgStart: '#7f1d1d', bgEnd: '#9a3412', accent: '#fb923c' },
  food: { id: 'food', labelAr: 'المأكولات والمشروبات', labelEn: 'Food & Drinks', bgStart: '#78350f', bgEnd: '#451a03', accent: '#fbbf24' },
  anatomy: { id: 'anatomy', labelAr: 'جسم الإنسان والتشريح', labelEn: 'Human Body & Anatomy', bgStart: '#831843', bgEnd: '#4c0519', accent: '#f472b6' },
  professions: { id: 'professions', labelAr: 'الحرف والمهن', labelEn: 'Professions & Crafts', bgStart: '#1e3a8a', bgEnd: '#172554', accent: '#60a5fa' },
  tools: { id: 'tools', labelAr: 'أدوات الحرف والمهن', labelEn: 'Tools & Instruments', bgStart: '#334155', bgEnd: '#0f172a', accent: '#38bdf8' },
  places: { id: 'places', labelAr: 'الأماكن والمعالم والمدن', labelEn: 'Places & Landmarks', bgStart: '#0c4a6e', bgEnd: '#1e293b', accent: '#22d3ee' },
  realestate: { id: 'realestate', labelAr: 'العقارات والمباني', labelEn: 'Real Estate & Buildings', bgStart: '#312e81', bgEnd: '#1e1b4b', accent: '#818cf8' },
  vehicles: { id: 'vehicles', labelAr: 'السيارات والمركبات', labelEn: 'Vehicles & Transport', bgStart: '#1e293b', bgEnd: '#020617', accent: '#38bdf8' },
  flags_capitals: { id: 'flags_capitals', labelAr: 'الأعلام الوطنية والعواصم', labelEn: 'Flags & Capitals', bgStart: '#0f172a', bgEnd: '#1e293b', accent: '#34d399' },
  science_tech: { id: 'science_tech', labelAr: 'العلوم والتقنية والفضاء', labelEn: 'Science & Tech', bgStart: '#0f172a', bgEnd: '#3b0764', accent: '#a855f7' },
  nature_animals: { id: 'nature_animals', labelAr: 'الطبيعة والحيوانات', labelEn: 'Nature & Animals', bgStart: '#14532d', bgEnd: '#052e16', accent: '#86efac' },
  business_finance: { id: 'business_finance', labelAr: 'الأعمال والمال والاقتصاد', labelEn: 'Business & Finance', bgStart: '#713f12', bgEnd: '#422006', accent: '#facc15' },
  education_books: { id: 'education_books', labelAr: 'التعليم والثقافة والكتب', labelEn: 'Education & Books', bgStart: '#1e3a8a', bgEnd: '#312e81', accent: '#93c5fd' },
  sports_health: { id: 'sports_health', labelAr: 'الرياضة والصحة', labelEn: 'Sports & Health', bgStart: '#14532d', bgEnd: '#065f46', accent: '#4ade80' },
  islamic_heritage: { id: 'islamic_heritage', labelAr: 'التراث والحضارة', labelEn: 'Heritage & History', bgStart: '#78350f', bgEnd: '#1e293b', accent: '#fcd34d' },
};

export interface VisualAssetItem {
  id: string;
  domain: VisualAssetDomainId;
  labelAr: string;
  labelEn: string;
  subLabelAr?: string;
  keywords: string[];
  shapeKey?: string;
  glyph?: string;
  accentColor: string;
  countryRef?: WorldCountryMeta;
  searchBlob: string;
}

type RawAssetSpec = [
  id: string,
  domain: VisualAssetDomainId,
  labelAr: string,
  labelEn: string,
  keywordsCsv: string,
  shapeOrGlyph: string,
  subLabelAr?: string
];

const RAW_DOMAIN_ASSETS: RawAssetSpec[] = [
  // 1. VEGETABLES (الخضر)
  ['veg_tomato', 'vegetables', 'طماطم', 'Tomato', 'بندورة,خضار,سلطة', 'shape:tomato'],
  ['veg_carrot', 'vegetables', 'جزر', 'Carrot', 'جزر,خضار,فيتامين', 'shape:carrot'],
  ['veg_cucumber', 'vegetables', 'خيار', 'Cucumber', 'خيار,سلطة,خضار', 'shape:cucumber'],
  ['veg_potato', 'vegetables', 'بطاطس', 'Potato', 'بطاطا,خضار,نشويات', 'shape:potato'],
  ['veg_onion', 'vegetables', 'بصل', 'Onion', 'بصل,طبخ,خضار', 'shape:onion'],
  ['veg_garlic', 'vegetables', 'ثوم', 'Garlic', 'ثوم,مناعة,طبخ', 'shape:garlic'],
  ['veg_eggplant', 'vegetables', 'باذنجان', 'Eggplant', 'باذنجان,خضار', 'shape:eggplant'],
  ['veg_pepper', 'vegetables', 'فلفل حلو', 'Bell Pepper', 'فلفل,فليفلة,خضار', 'shape:pepper'],
  ['veg_chili', 'vegetables', 'فلفل حار', 'Chili Pepper', 'شطة,فلفل حار', '🌶'],
  ['veg_broccoli', 'vegetables', 'بروكلي', 'Broccoli', 'بروكلي,قرنبيط أخضر', 'shape:broccoli'],
  ['veg_corn', 'vegetables', 'ذرة', 'Corn', 'ذرة,حبوب,زراعة', 'shape:corn'],
  ['veg_pumpkin', 'vegetables', 'يقطين', 'Pumpkin', 'قرع,يقطين,خضار', 'shape:pumpkin'],
  ['veg_olive', 'vegetables', 'زيتون', 'Olive', 'زيتون,شجرة زيتون,زيت', 'shape:olive'],
  ['veg_mushroom', 'vegetables', 'فطر', 'Mushroom', 'مشروم,فطر,غابات', 'shape:mushroom'],
  ['veg_lettuce', 'vegetables', 'خس', 'Lettuce', 'خس,سلطة,ورقيات', '🥬'],
  ['veg_cabbage', 'vegetables', 'ملفوف', 'Cabbage', 'كرنب,ملفوف', '🥬'],
  ['veg_pea', 'vegetables', 'بازلاء', 'Peas', 'بقوليات,جلبانة,بازلاء', '🫛'],
  ['veg_beans', 'vegetables', 'فاصولياء', 'Beans', 'لوبيا,فاصولياء,فول', '🫘'],
  ['veg_avocado', 'vegetables', 'أفوكادو', 'Avocado', 'أفوكادو,دهون صحية', '🥑'],
  ['veg_ginger', 'vegetables', 'زنجبيل', 'Ginger', 'زنجبيل,أعشاب,جذور', '🫚'],
  ['veg_radish', 'vegetables', 'فجل', 'Radish', 'فجل,لفت,جذور', '🌱'],
  ['veg_spinach', 'vegetables', 'سبانخ', 'Spinach', 'سبانخ,حديد,ورقيات', '🌿'],
  ['veg_zucchini', 'vegetables', 'كوسا', 'Zucchini', 'كوسة,قرع أخضر', '🥒'],
  ['veg_beetroot', 'vegetables', 'شمندر', 'Beetroot', 'بنجر,شمندر', '🟣'],

  // 2. FRUITS (الفواكه)
  ['fruit_apple', 'fruits', 'تفاح', 'Apple', 'تفاحة,فاكهة,صحة', 'shape:apple'],
  ['fruit_banana', 'fruits', 'موز', 'Banana', 'موز,فاكهة,بوتاسيوم', 'shape:banana'],
  ['fruit_orange', 'fruits', 'برتقال', 'Orange', 'برتقال,حمضيات,فيتامين سي', 'shape:orange'],
  ['fruit_strawberry', 'fruits', 'فراولة', 'Strawberry', 'فريز,توت أرضي,فاكهة', 'shape:strawberry'],
  ['fruit_grape', 'fruits', 'عنب', 'Grapes', 'عنب,كرم,فاكهة', 'shape:grape'],
  ['fruit_watermelon', 'fruits', 'بطيخ', 'Watermelon', 'دلاح,حبحب,رقي,فاكهة', 'shape:watermelon'],
  ['fruit_lemon', 'fruits', 'ليمون', 'Lemon', 'حامض,قارص,ليمون', 'shape:lemon'],
  ['fruit_pineapple', 'fruits', 'أناناس', 'Pineapple', 'أناناس,استوائية', 'shape:pineapple'],
  ['fruit_dates', 'fruits', 'تمر', 'Dates', 'نخيل,بلح,رطب,تمر', 'shape:dates'],
  ['fruit_mango', 'fruits', 'مانجو', 'Mango', 'منجا,مانجو,فاكهة', '🥭'],
  ['fruit_peach', 'fruits', 'خوخ', 'Peach', 'دراق,خوخ', '🍑'],
  ['fruit_pear', 'fruits', 'كمثرى', 'Pear', 'إجاص,كمثرى', '🍐'],
  ['fruit_cherry', 'fruits', 'كرز', 'Cherry', 'حب الملوك,كرز', '🍒'],
  ['fruit_kiwi', 'fruits', 'كيوي', 'Kiwi', 'كيوي,فاكهة', '🥝'],
  ['fruit_coconut', 'fruits', 'جوز الهند', 'Coconut', 'نارجيل,جوز الهند', '🥥'],
  ['fruit_blueberry', 'fruits', 'توت أزرق', 'Blueberry', 'توت,مضادات أكسدة', '🫐'],
  ['fruit_melon', 'fruits', 'شمام', 'Melon', 'بطيخ أصفر,شمام', '🍈'],
  ['fruit_pomegranate', 'fruits', 'رمان', 'Pomegranate', 'رمان,فاكهة', '🍎'],
  ['fruit_fig', 'fruits', 'تين', 'Fig', 'تين,كرموس,فاكهة', '🟣'],
  ['fruit_apricot', 'fruits', 'مشمش', 'Apricot', 'مشمش,فاكهة صيفية', '🟠'],

  // 3. FOOD & BEVERAGES (المأكولات والمشروبات)
  ['food_bread', 'food', 'خبز', 'Bread', 'خبز,مخبز,رغيف,قمح', 'shape:bread'],
  ['food_coffee', 'food', 'قهوة', 'Coffee', 'بن,إسبريسو,فنجان,كافيه', 'shape:coffee'],
  ['food_pizza', 'food', 'بيتزا', 'Pizza', 'معجنات,وجبة,بيتزا', 'shape:pizza'],
  ['food_burger', 'food', 'برغر', 'Burger', 'ساندويتش,مطعم', 'shape:burger'],
  ['food_honey', 'food', 'عسل', 'Honey', 'نحل,شفاء,عسل طبيعي', 'shape:honey'],
  ['food_fish', 'food', 'سمك', 'Fish', 'مأكولات بحرية,صيد,سردين', 'shape:fish'],
  ['food_cheese', 'food', 'جبن', 'Cheese', 'ألبان,كالسيوم,جبنة', '🧀'],
  ['food_milk', 'food', 'حليب', 'Milk', 'لبن,كالسيوم,كوب', '🥛'],
  ['food_egg', 'food', 'بيض', 'Egg', 'بروتين,فطور', '🥚'],
  ['food_meat', 'food', 'لحم', 'Meat', 'شواء,بروتين,لحوم', '🥩'],
  ['food_chicken', 'food', 'دجاج', 'Chicken', 'دواجن,مشوي', '🍗'],
  ['food_rice', 'food', 'أرز', 'Rice', 'رز,كبسة,وجبة', '🍚'],
  ['food_soup', 'food', 'حساء', 'Soup', 'شوربة,مرق', '🍲'],
  ['food_salad', 'food', 'سلطة', 'Salad', 'غذاء صحي,خضار', '🥗'],
  ['food_tea', 'food', 'شاي', 'Tea', 'أتاي,نعناع,مشروب ساخن', '🍵'],
  ['food_juice', 'food', 'عصير', 'Juice', 'عصير طبيعي,مشروب', '🧃'],
  ['food_cake', 'food', 'كعكة', 'Cake', 'حلوى,تورتة,حفل', '🍰'],
  ['food_croissant', 'food', 'كرواسون', 'Croissant', 'مخبوزات,فطور', '🥐'],
  ['food_falafel', 'food', 'فلافل', 'Falafel', 'طعمية,فطور عربي', '🧆'],
  ['food_shrimp', 'food', 'روبيان', 'Shrimp', 'جمبري,بحري', '🍤'],
  ['food_water', 'food', 'ماء نقي', 'Water', 'مياه,ترطيب,حياة', '💧'],
  ['food_wheat', 'food', 'قمح وحبوب', 'Wheat', 'سنابل,دقيق,زراعة', '🌾'],

  // 4. HUMAN BODY & ANATOMY (جسم الإنسان والتشريح)
  ['anat_brain', 'anatomy', 'الدماغ', 'Brain', 'مخ,عقل,تفكير,عصب,ذكاء', 'shape:brain'],
  ['anat_heart', 'anatomy', 'القلب', 'Heart', 'شريان,نبض,دورة دموية,قلب', 'shape:heart'],
  ['anat_lungs', 'anatomy', 'الرئتان', 'Lungs', 'تنفس,أكسجين,صدر,رئة', 'shape:lungs'],
  ['anat_dna', 'anatomy', 'الحمض النووي DNA', 'DNA Helix', 'جينات,وراثة,كروموسوم,خلية', 'shape:dna'],
  ['anat_eye', 'anatomy', 'العين', 'Human Eye', 'بصر,رؤية,شبكية,نظر', 'shape:eye'],
  ['anat_tooth', 'anatomy', 'الأسنان', 'Tooth', 'سن,ضرس,طب الأسنان', 'shape:tooth'],
  ['anat_skull', 'anatomy', 'الجمجمة', 'Skull', 'عظام,هيكل عظمي,رأس', 'shape:skull'],
  ['anat_kidney', 'anatomy', 'الكليتان', 'Kidneys', 'كلية,مسالك,تصفية', 'shape:kidney'],
  ['anat_stomach', 'anatomy', 'المعدة والجهاز الهضمي', 'Stomach', 'هضم,بطن,غذاء', '🩺'],
  ['anat_liver', 'anatomy', 'الكبد', 'Liver', 'كبد,أعضاء داخلية,سموم', '🫀'],
  ['anat_ear', 'anatomy', 'الأذن والسمع', 'Ear', 'سمع,توازن,أذن', '👂'],
  ['anat_bone', 'anatomy', 'العظام والمفاصل', 'Bones', 'عظم,هيكل عظمي,كالسيوم', '🦴'],
  ['anat_muscle', 'anatomy', 'العضلات', 'Muscles', 'قوة,عضلة,لياقة', '💪'],
  ['anat_blood', 'anatomy', 'خلايا الدم', 'Blood Cell', 'دم,شرايين,هيموغلوبين', '🩸'],
  ['anat_hand', 'anatomy', 'اليد والبصمة', 'Hand', 'أصابع,لمس,عمل', '✋'],
  ['anat_neuron', 'anatomy', 'الخلية العصبية', 'Neuron', 'أعصاب,إشارة عصبية,مشبك', '⚡'],
  ['anat_spine', 'anatomy', 'العمود الفقري', 'Spine', 'فقرات,ظهر,أعصاب', '🦴'],
  ['anat_immune', 'anatomy', 'الجهاز المناعي', 'Immune System', 'مناعة,أجسام مضادة,وقاية', '🛡'],

  // 5. PROFESSIONS & CRAFTS (الحرف والمهن)
  ['prof_doctor', 'professions', 'طبيب', 'Doctor', 'دكتور,علاج,مستشفى,طب', 'shape:doctor'],
  ['prof_engineer', 'professions', 'مهندس', 'Engineer', 'هندسة,إنشاءات,مصنع,بناء', 'shape:engineer'],
  ['prof_astronaut', 'professions', 'رائد فضاء', 'Astronaut', 'فضاء,كوكب,صاروخ', 'shape:astronaut'],
  ['prof_chef', 'professions', 'طاهٍ', 'Chef', 'شيف,مطبخ,طعام,مطعم', 'shape:chef'],
  ['prof_teacher', 'professions', 'معلم وأستاذ', 'Teacher', 'مدرس,تعليم,فصل,سبورة', 'shape:teacher'],
  ['prof_journalist', 'professions', 'صحفي وإعلامي', 'Journalist', 'مذيع,مراسل,أخبار,تلفاز', 'shape:journalist'],
  ['prof_pilot', 'professions', 'طيار', 'Pilot', 'كابتن,طيران,مطار', '✈'],
  ['prof_scientist', 'professions', 'عالم وباحث', 'Scientist', 'مختبر,كيمياء,بحث علمي', '🔬'],
  ['prof_programmer', 'professions', 'مبرمج ومطور', 'Programmer', 'كود,حاسوب,تطبيقات,برمجة', '💻'],
  ['prof_farmer', 'professions', 'فلاح ومزارع', 'Farmer', 'زراعة,حقل,حصاد', '🌾'],
  ['prof_carpenter', 'professions', 'نجار', 'Carpenter', 'خشب,منشار,أثاث', '🪚'],
  ['prof_blacksmith', 'professions', 'حداد', 'Blacksmith', 'معدن,حديد,صياغة', '⚒'],
  ['prof_tailor', 'professions', 'خياط ومصمم', 'Tailor', 'ملابس,نسيج,إبرة', '🪡'],
  ['prof_painter', 'professions', 'فنان ورسام', 'Painter', 'لوحة,فرشاة,ألوان,فن', '🎨'],
  ['prof_photographer', 'professions', 'مصور فوتوغرافي', 'Photographer', 'تصوير,عدسة,فيلم', '📷'],
  ['prof_judge', 'professions', 'قاضٍ ومحامٍ', 'Judge & Lawyer', 'عدالة,محكمة,قانون', '⚖'],
  ['prof_firefighter', 'professions', 'رجل إطفاء', 'Firefighter', 'إنقاذ,حريق,طوارئ', '🚒'],
  ['prof_police', 'professions', 'شرطي', 'Police Officer', 'أمن,حماية,مرور', '🛡'],
  ['prof_architect', 'professions', 'مهندس معماري', 'Architect', 'معمار,تصميم,خرائط', '📐'],
  ['prof_nurse', 'professions', 'ممرض وممرضة', 'Nurse', 'رعاية,إسعاف,عيادة', '⚕'],
  ['prof_mechanic', 'professions', 'ميكانيكي', 'Mechanic', 'صيانة,محرك,سيارات', '🔧'],
  ['prof_electrician', 'professions', 'كهربائي', 'Electrician', 'أسلاك,طاقة,إنارة', '🔌'],
  ['prof_baker', 'professions', 'خباز', 'Baker', 'فرن,معجنات,خبز', '🥖'],
  ['prof_fisherman', 'professions', 'صياد بحري', 'Fisherman', 'قارب,شبكة,بحر', '🎣'],

  // 6. TOOLS & INSTRUMENTS (أدوات الحرف والمهن)
  ['tool_hammer', 'tools', 'مطرقة', 'Hammer', 'شاكوش,بناء,نجارة', 'shape:hammer'],
  ['tool_wrench', 'tools', 'مفتاح ربط', 'Wrench', 'صيانة,ميكانيك,سباكة', 'shape:wrench'],
  ['tool_microscope', 'tools', 'مجهر', 'Microscope', 'ميكروسكوب,مختبر,خلايا', 'shape:microscope'],
  ['tool_stethoscope', 'tools', 'سماعة طبية', 'Stethoscope', 'طبيب,فحص,نبض', 'shape:stethoscope'],
  ['tool_telescope', 'tools', 'تلسكوب', 'Telescope', 'مرصد,فلك,نجوم', 'shape:telescope'],
  ['tool_camera', 'tools', 'كاميرا', 'Camera', 'تصوير,إعلام,سينما', 'shape:camera'],
  ['tool_laptop', 'tools', 'حاسوب محمول', 'Laptop', 'لابتوب,برمجة,عمل', 'shape:laptop'],
  ['tool_screwdriver', 'tools', 'مفك براغي', 'Screwdriver', 'تركيب,تصليح', '🪛'],
  ['tool_saw', 'tools', 'منشار', 'Hand Saw', 'نجارة,تقطيع خشب', '🪚'],
  ['tool_ladder', 'tools', 'سلم عمل', 'Ladder', 'تسلق,بناء,طلاء', '🪜'],
  ['tool_brush', 'tools', 'فرشاة دهان ورسم', 'Paintbrush', 'رسم,ديكور,ألوان', '🖌'],
  ['tool_palette', 'tools', 'لوحة ألوان', 'Color Palette', 'تصميم,فن تشكيلي', '🎨'],
  ['tool_scissors', 'tools', 'مقص', 'Scissors', 'خياطة,قص,حلاقة', '✂'],
  ['tool_compass', 'tools', 'بوصلة الملاحة', 'Compass', 'اتجاهات,بحر,خريطة', '🧭'],
  ['tool_syringe', 'tools', 'حقنة طبية', 'Syringe', 'تطعيم,لقاح,دواء', '💉'],
  ['tool_flask', 'tools', 'قارورة كيميائية', 'Lab Flask', 'مختبر,تجارب,تفاعل', '🧪'],
  ['tool_magnet', 'tools', 'مغناطيس', 'Magnet', 'فيزياء,جاذبية,كهرباء', '🧲'],
  ['tool_ruler', 'tools', 'مسطرة وفرجار', 'Ruler & Caliper', 'هندسة,قياس,رسم هندسي', '📏'],
  ['tool_axe', 'tools', 'فأس', 'Axe', 'حطب,غابات,نجارة', '🪓'],
  ['tool_flashlight', 'tools', 'مصباح يدوي', 'Flashlight', 'إضاءة,كشاف,استكشاف', '🔦'],
  ['tool_megaphone', 'tools', 'مكبر صوت', 'Megaphone', 'إعلام,خطاب,توجيه', '📢'],
  ['tool_radio', 'tools', 'جهاز إرسال وميكروفون', 'Microphone', 'بث,استوديو,صوت', '🎙'],

  // 7. PLACES, LANDMARKS & CITIES (الأماكن والمعالم والمدن)
  ['place_pyramids', 'places', 'الأهرامات', 'Pyramids', 'مصر,الجيزة,فرعون,آثار', 'shape:pyramids', 'الجيزة · مصر'],
  ['place_eiffel', 'places', 'برج إيفل', 'Eiffel Tower', 'باريس,فرنسا,معلم', 'shape:eiffel', 'باريس · فرنسا'],
  ['place_kaaba', 'places', 'الكعبة المشرفة', 'Kaaba Mecca', 'مكة,السعودية,الحرم', 'shape:kaaba', 'مكة المكرمة · السعودية'],
  ['place_mosque', 'places', 'المسجد الأقصى وقبة الصخرة', 'Al-Aqsa', 'القدس,فلسطين,مسجد', 'shape:mosque', 'القدس · فلسطين'],
  ['place_burj', 'places', 'برج خليفة', 'Burj Khalifa', 'دبي,الإمارات,ناطحة سحاب', 'shape:skyscraper', 'دبي · الإمارات'],
  ['place_taj_mahal', 'places', 'تاج محل', 'Taj Mahal', 'الهند,آغرا,معلم', '🕌', 'آغرا · الهند'],
  ['place_petra', 'places', 'البتراء', 'Petra', 'الأردن,المدينة الوردية', '🏛', 'معان · الأردن'],
  ['place_alhambra', 'places', 'قصر الحمراء', 'Alhambra', 'غرناطة,الأندلس,إسبانيا', '🏰', 'غرناطة · الأندلس'],
  ['place_colosseum', 'places', 'الكولوسيوم', 'Colosseum', 'روما,إيطاليا,مدرج', '🏟', 'روما · إيطاليا'],
  ['place_liberty', 'places', 'تمثال الحرية', 'Statue of Liberty', 'نيويورك,أمريكا', '🗽', 'نيويورك · أمريكا'],
  ['place_hospital', 'places', 'مستشفى', 'Hospital', 'طب,طوارئ,رعاية صحية', '🏥'],
  ['place_university', 'places', 'جامعة ومكتبة', 'University', 'كلية,تعليم,بحث علمي', '🏛'],
  ['place_airport', 'places', 'مطار دولي', 'Airport', 'سفر,طيران,رحلات', '🛫'],
  ['place_stadium', 'places', 'ملعب دولي', 'Stadium', 'رياضة,مباراة,كرة قدم', '🏟'],
  ['place_port', 'places', 'ميناء بحري', 'Seaport', 'تجارة,سفن,شحن', '⚓'],
  ['place_oasis', 'places', 'واحة صحراوية', 'Desert Oasis', 'صحراء,نخيل,ماء', '🏝'],
  ['place_mountain', 'places', 'جبل وقمة', 'Mountain', 'طبيعة,تسلق,قمة', '🏔'],
  ['place_space_station', 'places', 'محطة الفضاء', 'Space Station', 'مدار,ناسا,فضاء', '🛰'],

  // 8. REAL ESTATE & BUILDINGS (العقارات والمباني)
  ['re_house', 'realestate', 'منزل عائلي', 'Family House', 'بيت,بيوت,منازل,دار,سكن,عقار,عقارات', 'shape:house'],
  ['re_villa', 'realestate', 'فيلا حديثة', 'Modern Villa', 'قصر,فلل,حديقة,عقار فاخر', '🏡'],
  ['re_skyscraper', 'realestate', 'برج تجاري وناطحة سحاب', 'Skyscraper', 'شركات,مكاتب,برج,ابراج,استثمار,مدينة', 'shape:skyscraper'],
  ['re_key', 'realestate', 'مفتاح عقار وملكية', 'Real Estate Key', 'بيع,شراء,إيجار,سكن,ملكية', 'shape:key'],
  ['re_apartment', 'realestate', 'مجمع شقق سكنية', 'Apartment Building', 'عمارة,شقة,شقق,إسكان,مباني', '🏢'],
  ['re_hotel', 'realestate', 'فندق ومنتجع', 'Hotel Resort', 'سياحة,ضيافة,إقامة,فنادق', '🏨'],
  ['re_factory', 'realestate', 'مصنع ومنشأة صناعية', 'Factory', 'صناعة,إنتاج,طاقة,مصانع', '🏭'],
  ['re_mall', 'realestate', 'مركز تجاري ومول', 'Shopping Mall', 'متاجر,تسوق,تجارة,اسواق', '🏬'],
  ['re_solar_home', 'realestate', 'منزل ذكي بالطاقة الشمسية', 'Solar Smart Home', 'بيئة,طاقة متجددة,ذكاء منزلي', '🔆'],
  ['re_bridge', 'realestate', 'جسر معلق وبنية تحتية', 'Bridge', 'طرق,جسور,هندسة مدنية,نقل', '🌉'],
  ['re_bank', 'realestate', 'مبنى مصرفي', 'Bank Building', 'تمويل,رهن عقاري,استثمار,بنوك,مصرف', '🏦'],
  ['re_blueprint', 'realestate', 'مخطط هندسي ومعماري', 'Blueprint', 'رسم هندسي,تصميم,مشروع,هندسة', '📐'],

  // 9. VEHICLES & TRANSPORT (السيارات والمركبات)
  ['veh_car', 'vehicles', 'سيارة حديثة', 'Modern Car', 'سيارات,مركبة,مركبات,قيادة,طريق,سيدان', 'shape:car'],
  ['veh_ev_car', 'vehicles', 'سيارة كهربائية', 'Electric Car', 'شحن كهربائي,طاقة نظيفة,تيسلا,كهربائية', '🔋'],
  ['veh_airplane', 'vehicles', 'طائرة ركاب', 'Airplane', 'طائرات,طيران,سفر,جوي,مطار,رحلة', 'shape:airplane'],
  ['veh_rocket', 'vehicles', 'صاروخ فضائي', 'Space Rocket', 'صواريخ,إطلاق,قمر صناعي,فضاء', 'shape:rocket'],
  ['veh_ship', 'vehicles', 'سفينة وبحرية', 'Cargo Ship', 'سفن,شحن,بحر,ملاحة,محيط', 'shape:ship'],
  ['veh_train', 'vehicles', 'قطار فائق السرعة', 'High-Speed Train', 'قطارات,سكة حديد,مترو,نقل', 'shape:train'],
  ['veh_bus', 'vehicles', 'حافلة ركاب', 'Bus', 'حافلات,باص,نقل جماعي,مدينة', '🚌'],
  ['veh_ambulance', 'vehicles', 'سيارة إسعاف', 'Ambulance', 'طوارئ,مستشفى,إنقاذ,اسعاف', '🚑'],
  ['veh_firetruck', 'vehicles', 'شاحنة إطفاء', 'Fire Truck', 'دفاع مدني,إنقاذ,حريق', '🚒'],
  ['veh_police', 'vehicles', 'سيارة شرطة', 'Police Car', 'دورية,أمن,مرور,شرطة', '🚓'],
  ['veh_truck', 'vehicles', 'شاحنة نقل وبضائع', 'Cargo Truck', 'شاحنات,لوجستيات,توصيل,طرق', '🚛'],
  ['veh_tractor', 'vehicles', 'جرار زراعي', 'Tractor', 'مزرعة,حرث,زراعة,محاصيل', '🚜'],
  ['veh_motorcycle', 'vehicles', 'دراجة نارية', 'Motorcycle', 'موتور,سرعة,توصيل,دراجات', '🏍'],
  ['veh_bicycle', 'vehicles', 'دراجة هوائية', 'Bicycle', 'بيئة,رياضة,تنقل,دراجة', '🚲'],
  ['veh_helicopter', 'vehicles', 'مروحية هليكوبتر', 'Helicopter', 'طيران عمودي,إنقاذ,مروحية', '🚁'],
  ['veh_submarine', 'vehicles', 'غواصة أعماق', 'Submarine', 'غواصات,أعماق,محيطات,استكشاف', '🚤'],
  ['veh_taxi', 'vehicles', 'سيارة أجرة تاكسي', 'Taxi', 'أجرة,نقل حضري,تاكسي', '🚕'],
  ['veh_drone', 'vehicles', 'طائرة مسيرة درون', 'Drone', 'تصوير جوي,توصيل,روبوت,درون', '🛸'],

  // 10. SCIENCE & TECH (العلوم والتقنية والفضاء)
  ['sci_atom', 'science_tech', 'الذرة والفيزياء النووية', 'Atom', 'ذرات,بروتون,إلكترون,نواة,طاقة,فيزياء,كيمياء', 'shape:atom'],
  ['sci_planet', 'science_tech', 'الكواكب والنظام الشمسي', 'Planet Saturn', 'كواكب,زحل,فلك,فضاء,مجرة,شمس', 'shape:planet'],
  ['sci_robot', 'science_tech', 'روبوت وذكاء اصطناعي', 'AI Robot', 'روبوتات,آلي,ذكاء اصطناعي,أتمتة,تكنولوجيا,تقنية', 'shape:robot'],
  ['sci_chip', 'science_tech', 'معالج ورقاقة إلكترونية', 'Microchip CPU', 'رقائق,سيليكون,ترانزستور,حاسوب,تكنولوجيا,بيانات', 'shape:microchip'],
  ['sci_solar', 'science_tech', 'طاقة شمسية متجددة', 'Solar Energy', 'ألواح شمسية,كهرباء نظيفة,طاقة متجددة', '☀'],
  ['sci_wind', 'science_tech', 'توربين رياح', 'Wind Turbine', 'طاقة متجددة,رياح,توربينات', '🌬'],
  ['sci_satellite', 'science_tech', 'قمر صناعي', 'Satellite', 'أقمار صناعية,اتصالات,مدار,تلسكوب', '🛰'],
  ['sci_earth', 'science_tech', 'الكرة الأرضية', 'Planet Earth', 'كوكب الأرض,أرض,بيئة,مناخ,عالم', '🌍'],
  ['sci_cloud', 'science_tech', 'الحوسبة السحابية والشبكات', 'Cloud Server', 'إنترنت,بيانات,خوادم,شبكات,سحابة', '☁'],
  ['sci_battery', 'science_tech', 'بطارية وتخزين طاقة', 'Lithium Battery', 'بطاريات,ليثيوم,طاقة,شحن,كهرباء', '🔋'],
  ['sci_galaxy', 'science_tech', 'مجرة وثقب أسود', 'Galaxy', 'مجرات,كون,نجوم,انفجار عظيم,فلك', '🌌'],
  ['sci_neural', 'science_tech', 'شبكة عصبية للذكاء الاصطناعي', 'Neural Network', 'تعلم عميق,خوارزمية,خوارزميات,ذكاء', '🧠'],

  // 11. NATURE & ANIMALS (الطبيعة والحيوانات)
  ['nat_lion', 'nature_animals', 'أسد', 'Lion', 'أسود,غابة,شجاعة,ملك الغابة', 'shape:lion'],
  ['nat_palm', 'nature_animals', 'شجرة نخيل', 'Palm Tree', 'نخلة,نخيل,صحراء,واحة', 'shape:palm'],
  ['nat_eagle', 'nature_animals', 'نسر وصقر', 'Eagle Falcon', 'نسور,صقور,طير,طيور,سماء,حرية', '🦅'],
  ['nat_horse', 'nature_animals', 'حصان عربي', 'Arabian Horse', 'خيول,خيل,فروسية,سرعة', '🐎'],
  ['nat_camel', 'nature_animals', 'جمل الصحراء', 'Camel', 'جمال,إبل,سفينة الصحراء,قافلة', '🐪'],
  ['nat_dolphin', 'nature_animals', 'دلفين وبحار', 'Dolphin', 'دلافين,محيط,ذكاء,ماء', '🐬'],
  ['nat_bee', 'nature_animals', 'نحلة التلقيح', 'Honey Bee', 'نحل,عسل,زهور,نظام بيئي', '🐝'],
  ['nat_butterfly', 'nature_animals', 'فراشة', 'Butterfly', 'فراشات,طبيعة,ربيع,تحول', '🦋'],
  ['nat_tree', 'nature_animals', 'غابة وأشجار', 'Forest Tree', 'شجرة,أشجار,غابات,بيئة,أكسجين,تشجير,طبيعة', '🌳'],
  ['nat_flower', 'nature_animals', 'وردة وزهرة', 'Rose Flower', 'ورود,زهور,حديقة,نبات,جمال', '🌹'],
  ['nat_sun', 'nature_animals', 'شمس مشرقة', 'Sun', 'ضوء,نهار,حرارة,نور,إشراق', '☀'],
  ['nat_moon', 'nature_animals', 'قمر وهلال', 'Moon', 'ليل,فلك,مد والجزر,أقمار', '🌙'],
  ['nat_wave', 'nature_animals', 'أمواج البحر', 'Ocean Wave', 'بحر,بحار,محيط,محيطات,ماء,أنهار', '🌊'],
  ['nat_volcano', 'nature_animals', 'بركان وجيولوجيا', 'Volcano', 'براكين,حمم,أرض,جبل', '🌋'],

  // 12. BUSINESS & FINANCE (الأعمال والمال والاقتصاد)
  ['biz_chart', 'business_finance', 'نمو الأرباح والمؤشرات', 'Growth Chart', 'نمو,أرباح,إحصائيات,نسبة,تحليل مالي,إيرادات,أسهم,نجاح,مؤشرات', 'shape:chart'],
  ['biz_coin', 'business_finance', 'عملة ذهبية ورأس مال', 'Gold Coin', 'مال,أموال,نقود,فائدة,استثمار,ثروة,ادخار,اقتصاد,ذهب', 'shape:gold_coin'],
  ['biz_trophy', 'business_finance', 'كأس التفوق والإنجاز', 'Trophy', 'جائزة,فوز,إنجاز,ريادة,نجاح,تفوق', 'shape:trophy'],
  ['biz_briefcase', 'business_finance', 'حقيبة أعمال وإدارة', 'Briefcase', 'أعمال,مشروع,مشاريع,شركة,شركات,إدارة', '💼'],
  ['biz_handshake', 'business_finance', 'شراكة واتفاقية', 'Handshake', 'صفقة,تعاون,عقد,اتفاق,شراكة', '🤝'],
  ['biz_lightbulb', 'business_finance', 'فكرة وابتكار', 'Innovation Idea', 'فكرة,أفكار,ابتكار,إبداع,اختراع,حل,ريادة أعمال', '💡'],
  ['biz_target', 'business_finance', 'هدف استراتيجي', 'Target Goal', 'هدف,أهداف,خطة,رؤية,استراتيجية,تخطيط', '🎯'],
  ['biz_justice', 'business_finance', 'ميزان العدالة والحوكمة', 'Justice Scale', 'عدالة,قانون,أخلاق,شفافية,حق', '⚖'],
  ['biz_diamond', 'business_finance', 'قيمة وجودة', 'Diamond Value', 'ألماس,جودة,نفيس,ثروة,قيمة', '💎'],
  ['biz_card', 'business_finance', 'دفع إلكتروني وبطاقة', 'Digital Payment', 'تجارة إلكترونية,بنك,دفع,مبيعات', '💳'],

  // 13. EDUCATION & BOOKS (التعليم والثقافة والكتب)
  ['edu_book', 'education_books', 'كتاب وموسوعة', 'Open Book', 'كتب,قراءة,معرفة,تعلم,تعليم,مكتبة,ثقافة', 'shape:book'],
  ['edu_grad', 'education_books', 'قبعة التخرج والنجاح', 'Graduation Cap', 'تخرج,جامعة,جامعات,شهادة,تفوق,دراسة', '🎓'],
  ['edu_globe', 'education_books', 'الكرة الأرضية الجغرافية', 'World Globe', 'جغرافيا,لغات,عالم,عالمي,دولي', '🌐'],
  ['edu_pen', 'education_books', 'قلم وكتابة', 'Fountain Pen', 'أقلام,تأليف,أدب,بحث,كتابة,قصة', '✒'],
  ['edu_scroll', 'education_books', 'وثيقة ومخطوطة', 'Manuscript Scroll', 'وثائق,تاريخ,حضارة,شهادة,تراث,أرشيف', '📜'],
  ['edu_medal', 'education_books', 'ميدالية التميز', 'Gold Medal', 'ميداليات,أوائل,منافسة,إنجاز', '🏅'],
  ['edu_music', 'education_books', 'نوتة وموسيقى', 'Music Note', 'ألحان,لحن,فن,صوت,موسيقى,إيقاع', '🎵'],

  // 14. SPORTS & HEALTH (الرياضة والصحة)
  ['spr_soccer', 'sports_health', 'كرة القدم', 'Football Soccer', 'مباراة,ملعب,كأس العالم,بطولة,رياضة,هدف', 'shape:soccer'],
  ['spr_basketball', 'sports_health', 'كرة السلة', 'Basketball', 'دوري,رياضة,قفز,سلة', '🏀'],
  ['spr_tennis', 'sports_health', 'التنس والمضرب', 'Tennis', 'مباراة,بطولة,تنس', '🎾'],
  ['spr_dumbbell', 'sports_health', 'لياقة بدنية وأثقال', 'Fitness Weight', 'صحة,تدريب,عضلات,رياضة,تمارين', '🏋'],
  ['spr_runner', 'sports_health', 'الجري وألعاب القوى', 'Running Track', 'جري,سباق,أولمبياد,صحة,سرعة', '🏃'],
  ['spr_chess', 'sports_health', 'الشطرنج والذكاء الذهني', 'Chess Strategy', 'شطرنج,تفكير,تخطيط,منافسة,ذكاء', '♟'],

  // 15. ISLAMIC & WORLD HERITAGE (التراث والحضارة)
  ['her_astrolabe', 'islamic_heritage', 'الإسطرلاب الفلكي', 'Astrolabe', 'فلك,علماء العرب,ملاحة,تراث,حضارة', 'shape:astrolabe'],
  ['her_lantern', 'islamic_heritage', 'فانوس ومشكاة تراثية', 'Heritage Lantern', 'إضاءة,تراث,عراقة,فانوس,رمضان', '🏮'],
  ['her_quill', 'islamic_heritage', 'قلم الخط العربي والمخطوطات', 'Arabic Calligraphy', 'خط عربي,مخطوط,بلاغة,أدب', '✒'],
  ['her_sundial', 'islamic_heritage', 'ساعة شمسية أثرية', 'Sundial', 'وقت,زمن,ساعة,ميقات,تاريخ,مستقبل', '⏳'],
  ['her_oasis_caravan', 'islamic_heritage', 'طريق القوافل والتجارة', 'Silk Road Caravan', 'تجارة قديمة,تاريخ,سفر,قوافل', '🐪'],
];

const cachedAssetUrls = new Map<string, string>();

export function buildVisualAssetsCatalog(): VisualAssetItem[] {
  const out: VisualAssetItem[] = [];

  for (const [id, domain, labelAr, labelEn, keywordsCsv, shapeOrGlyph, subLabelAr] of RAW_DOMAIN_ASSETS) {
    const meta = VISUAL_DOMAIN_META[domain];
    const keywords = keywordsCsv.split(',').map((k) => k.trim()).filter(Boolean);
    const isShape = shapeOrGlyph.startsWith('shape:');
    const shapeKey = isShape ? shapeOrGlyph.slice(6) : undefined;
    const glyph = isShape ? undefined : shapeOrGlyph;

    out.push({
      id,
      domain,
      labelAr,
      labelEn,
      subLabelAr,
      keywords,
      shapeKey,
      glyph,
      accentColor: meta.accent,
      searchBlob: normalizeArabicSearch([labelAr, labelEn, subLabelAr || '', meta.labelAr, meta.labelEn, ...keywords].join(' ')),
    });
  }

  // Bridge all 150+ World Countries, Flags & Capitals into `flags_capitals`
  for (const c of WORLD_COUNTRIES_AND_CAPITALS) {
    const meta = VISUAL_DOMAIN_META.flags_capitals;
    out.push({
      id: `flag_${c.code.toLowerCase()}`,
      domain: 'flags_capitals',
      labelAr: `علم ${c.nameAr}`,
      labelEn: `${c.nameEn} Flag`,
      subLabelAr: `العاصمة: ${c.capitalAr}`,
      keywords: [c.nameAr, c.nameEn, c.capitalAr, c.capitalEn, c.code, 'علم', 'عاصمة', 'دولة'],
      accentColor: c.colors[0] || meta.accent,
      countryRef: c,
      searchBlob: normalizeArabicSearch(
        `${c.nameAr} ${c.nameEn} ${c.capitalAr} ${c.capitalEn} ${c.code} علم عاصمة دولة`
      ),
    });
  }

  return out;
}

export const VISUAL_ASSETS_CATALOG: VisualAssetItem[] = buildVisualAssetsCatalog();

const ASSETS_BY_ID = new Map<string, VisualAssetItem>(
  VISUAL_ASSETS_CATALOG.map((item) => [item.id, item])
);

export function getVisualAssetById(id: string): VisualAssetItem | undefined {
  return ASSETS_BY_ID.get(id);
}

/**
 * Returns a 100% CORS-safe SVG Data URL for any domain asset or world country flag.
 */
export function renderVisualAssetDataUrl(asset: VisualAssetItem): string {
  const existing = cachedAssetUrls.get(asset.id);
  if (existing) return existing;

  if (asset.countryRef) {
    const flagUrl = getCountryFlagDataUrl(asset.countryRef);
    cachedAssetUrls.set(asset.id, flagUrl);
    return flagUrl;
  }

  const meta = VISUAL_DOMAIN_META[asset.domain];
  const svg = renderDomainIllustrationSvg({
    id: asset.id,
    shapeKey: asset.shapeKey,
    glyph: asset.glyph,
    labelAr: asset.labelAr,
    bgStart: meta.bgStart,
    bgEnd: meta.bgEnd,
    accent: meta.accent,
  });
  const url = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  cachedAssetUrls.set(asset.id, url);
  return url;
}

export function searchVisualAssets(
  query: string,
  domain: VisualAssetDomainId | 'all' = 'all',
  limit = 72,
  offset = 0
): { items: VisualAssetItem[]; total: number } {
  const q = normalizeArabicSearch(query);
  const tokens = q ? q.split(' ').filter(Boolean) : [];

  const filtered = VISUAL_ASSETS_CATALOG.filter((item) => {
    if (domain !== 'all' && item.domain !== domain) return false;
    if (!tokens.length) return true;
    return tokens.every((tk) => item.searchBlob.includes(tk));
  });

  if (q) {
    filtered.sort((a, b) => {
      const aPrimary = normalizeArabicSearch(`${a.labelAr} ${a.labelEn} ${a.countryRef?.capitalAr || ''}`);
      const bPrimary = normalizeArabicSearch(`${b.labelAr} ${b.labelEn} ${b.countryRef?.capitalAr || ''}`);
      const aScore = aPrimary.includes(q) ? 1 : 0;
      const bScore = bPrimary.includes(q) ? 1 : 0;
      return bScore - aScore;
    });
  }

  return {
    items: filtered.slice(offset, offset + limit),
    total: filtered.length,
  };
}

export interface VisualAssetMentionHit {
  item: VisualAssetItem;
  matchIndex: number;
  matchRatio: number;
}

const ARABIC_PREFIXES = ['ال', 'وال', 'بال', 'لل', 'كال', 'فال', 'و', 'ب', 'ل', 'ف', 'ك'];
// Note: normalizeArabicSearch converts 'ة' -> 'ه' and 'أإآ' -> 'ا'
const ARABIC_SUFFIXES = ['ات', 'ان', 'ون', 'ين', 'ها', 'هم', 'هن', 'كم', 'نا', 'ته', 'تها', 'تهم', 'ه', 'ك', 'ي'];
const BROAD_ARABIC_KEYWORDS = new Set([
  'صحه', 'عمل', 'ماء', 'علم', 'وقت', 'قوه', 'حياه', 'نقل', 'سفر', 'طاقه',
  'خضار', 'فاكهه', 'طبخ', 'طعام', 'مدينه', 'دوله', 'عالم', 'تاريخ', 'تراث',
  'بناء', 'تصميم', 'بحث', 'دراسه', 'نمو', 'فوز', 'نجاح', 'هدف', 'فكره',
  'حمايه', 'امن', 'تعليم', 'ثقافه', 'رياضه', 'لغه', 'فن', 'صوت', 'ضوء',
]);

function findPhraseMatchIndexInNormalizedText(normText: string, phrase: string): number {
  const np = normalizeArabicSearch(phrase);
  if (!np || np.length < 3) return -1;

  const exactIdx = normText.indexOf(` ${np} `);
  if (exactIdx !== -1) return exactIdx;

  const isArabic = /[\u0600-\u06FF]/.test(np);
  if (isArabic) {
    // Build stems: strip leading "ال", and for feminine words ending in "ه" (normalized from "ة"),
    // also add the stem without "ه" so "سياره" matches "سيارات" / "السيارات" / "سيارتهم"
    const baseStem = np.startsWith('ال') && np.length >= 5 ? np.slice(2) : np;
    const stems = [baseStem];
    if (baseStem.length >= 4 && baseStem.endsWith('ه') && !baseStem.includes(' ')) {
      stems.push(baseStem.slice(0, -1));
    }
    for (const stem of stems) {
      for (const pre of ['', ...ARABIC_PREFIXES]) {
        const idx = normText.indexOf(` ${pre}${stem} `);
        if (idx !== -1) return idx;
        if (stem.length >= 3 && !stem.includes(' ')) {
          for (const suf of ARABIC_SUFFIXES) {
            const sIdx = normText.indexOf(` ${pre}${stem}${suf} `);
            if (sIdx !== -1) return sIdx;
          }
        }
      }
    }
  } else {
    // Simple English plural tolerance
    const pluralIdx = normText.indexOf(` ${np}s `);
    if (pluralIdx !== -1) return pluralIdx;
  }
  return -1;
}

/**
 * Automatically detects any domain entities (vegetables, fruits, foods, human organs, professions, tools,
 * landmarks, real estate, vehicles, world countries & capitals/flags) mentioned in scene text,
 * returning exact character offset & 0..1 ratio so icons can appear right as each word is spoken.
 */
export function findMentionedAssetsWithPositions(text: string, limit = 6): VisualAssetMentionHit[] {
  const normCore = normalizeArabicSearch(text);
  const normText = ` ${normCore} `;
  if (normCore.length < 2) return [];

  const hits: Array<{ item: VisualAssetItem; weight: number; matchIndex: number }> = [];

  for (const item of VISUAL_ASSETS_CATALOG) {
    let bestWeight = 0;
    let bestIndex = Number.MAX_SAFE_INTEGER;
    const phrases: Array<{ text: string; w: number }> = [
      { text: item.labelAr, w: 14 },
      { text: item.labelEn, w: 13 },
    ];
    if (item.countryRef) {
      phrases.push({ text: item.countryRef.nameAr, w: 15 });
      phrases.push({ text: item.countryRef.nameEn, w: 13 });
      phrases.push({ text: item.countryRef.capitalAr, w: 14 });
      phrases.push({ text: item.countryRef.capitalEn, w: 12 });
    } else {
      for (const kw of item.keywords) {
        const normKw = normalizeArabicSearch(kw);
        const kwWeight = BROAD_ARABIC_KEYWORDS.has(normKw) ? 4.2 : 8.5;
        phrases.push({ text: kw, w: kwWeight });
      }
    }

    for (const p of phrases) {
      const idx = findPhraseMatchIndexInNormalizedText(normText, p.text);
      if (idx !== -1) {
        const w = p.w + normalizeArabicSearch(p.text).length * 0.25;
        if (w > bestWeight || (w === bestWeight && idx < bestIndex)) {
          bestWeight = w;
          bestIndex = idx;
        }
      }
    }

    if (bestWeight > 0) {
      hits.push({ item, weight: bestWeight, matchIndex: Math.max(0, bestIndex) });
    }
  }

  // Sort primarily by relevance weight, breaking ties by spoken appearance order; keep domain diversity
  hits.sort((a, b) => b.weight - a.weight || a.matchIndex - b.matchIndex);
  const chosen: Array<{ item: VisualAssetItem; matchIndex: number }> = [];
  const usedIds = new Set<string>();
  const domainCounts = new Map<string, number>();

  for (const hit of hits) {
    if (usedIds.has(hit.item.id)) continue;
    const dc = domainCounts.get(hit.item.domain) || 0;
    if (dc >= 2 && hits.length > limit) continue;
    usedIds.add(hit.item.id);
    domainCounts.set(hit.item.domain, dc + 1);
    chosen.push({ item: hit.item, matchIndex: hit.matchIndex });
    if (chosen.length >= limit) break;
  }

  // Order final selected assets chronologically by when they are spoken in the sentence
  const denom = Math.max(1, normCore.length);
  return chosen
    .sort((a, b) => a.matchIndex - b.matchIndex)
    .map((h) => ({
      item: h.item,
      matchIndex: h.matchIndex,
      matchRatio: Math.min(1, Math.max(0, h.matchIndex / denom)),
    }));
}

/**
 * Automatically detects any domain entities (vegetables, fruits, foods, human organs, professions, tools,
 * landmarks, real estate, vehicles, world countries & capitals/flags) mentioned in scene text.
 */
export function findMentionedAssetsInText(text: string, limit = 6): VisualAssetItem[] {
  return findMentionedAssetsWithPositions(text, limit).map((h) => h.item);
}

// =========================================================================
// LUCIDE 1,638+ VECTOR ICONS DYNAMIC BRIDGE (Lazy chunk-safe)
// =========================================================================
type LucideIconNode = Array<[string, Record<string, string>]>;
type DynamicImportMap = Record<string, () => Promise<{ __iconNode?: LucideIconNode }>>;

let cachedLucideImportsMap: DynamicImportMap | null = null;
let cachedLucideNames: string[] | null = null;
const lucideDataUrlCache = new Map<string, string>();

async function ensureLucideMap(): Promise<DynamicImportMap> {
  if (cachedLucideImportsMap) return cachedLucideImportsMap;
  const mod = (await import('lucide-react/dynamicIconImports')) as { default?: DynamicImportMap };
  cachedLucideImportsMap = (mod.default || mod) as unknown as DynamicImportMap;
  cachedLucideNames = Object.keys(cachedLucideImportsMap).sort();
  return cachedLucideImportsMap;
}

export async function searchLucideIcons(
  query: string,
  limit = 72,
  offset = 0
): Promise<{ names: string[]; total: number }> {
  await ensureLucideMap();
  const all = cachedLucideNames || [];
  const q = query.trim().toLowerCase();
  const filtered = q ? all.filter((n) => n.includes(q.replace(/\s+/g, '-'))) : all;
  return {
    names: filtered.slice(offset, offset + limit),
    total: filtered.length,
  };
}

function escapeXmlAttr(v: string): string {
  return String(v || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

export async function renderLucideIconToDataUrl(
  kebabName: string,
  accentColor = '#38bdf8',
  bgColor = '#0f172a'
): Promise<string | null> {
  const key = `${kebabName}:${accentColor}:${bgColor}`;
  const cached = lucideDataUrlCache.get(key);
  if (cached) return cached;

  try {
    const map = await ensureLucideMap();
    const loader = map[kebabName];
    if (!loader) return null;
    const mod = await loader();
    const nodes = mod.__iconNode || [];
    const inner = nodes
      .map(([tag, attrs]) => {
        const attrStr = Object.entries(attrs || {})
          .filter(([k]) => k !== 'key')
          .map(([k, v]) => `${k}="${escapeXmlAttr(v)}"`)
          .join(' ');
        return `<${tag} ${attrStr}/>`;
      })
      .join('');

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">
  <rect x="4" y="4" width="88" height="88" rx="22" fill="${escapeXmlAttr(bgColor)}" stroke="${escapeXmlAttr(accentColor)}" stroke-width="2.5"/>
  <g transform="translate(22, 22) scale(2.16)" fill="none" stroke="${escapeXmlAttr(accentColor)}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
    ${inner}
  </g>
</svg>`;
    const url = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    lucideDataUrlCache.set(key, url);
    return url;
  } catch {
    return null;
  }
}
