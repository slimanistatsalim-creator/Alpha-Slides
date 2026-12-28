/**
 * Story-driven emotions, natural narrative poses/actions, facial expression renderer,
 * and automatic text-to-emotion / text-to-action matching for Stickman Motion Studio.
 *
 * Designed so characters act out the true emotional beat of each scene instead of
 * defaulting to cheerful smiling, hopping, or random dancing gestures.
 */

export type StickmanActionCategory = 'all' | 'dialogue' | 'emotion' | 'story' | 'movement';

export type StickmanActionPreset =
  // Calm & Dialogue
  | 'idle'
  | 'talking_calm'
  | 'explaining'
  | 'presenting'
  | 'listening'
  | 'nodding'
  | 'pointing'
  | 'comparing'
  | 'greeting_respect'
  | 'wave'
  // Emotional Reactions
  | 'thinking'
  | 'sad_slump'
  | 'crying'
  | 'scared'
  | 'surprised'
  | 'shrugging'
  | 'comforting'
  | 'pleading'
  | 'determined'
  | 'arms_crossed'
  | 'warning'
  // Story Activities
  | 'praying'
  | 'bowing'
  | 'reading'
  | 'typing'
  | 'sitting'
  | 'inspecting'
  // Movement & Action (used only when story calls for it)
  | 'walk'
  | 'run'
  | 'climbing'
  | 'jump'
  | 'kicking'
  | 'victory'
  | 'celebrating';

export type StickmanMood =
  | 'neutral'
  | 'calm'
  | 'happy'
  | 'proud'
  | 'loving'
  | 'grateful'
  | 'excited'
  | 'curious'
  | 'focused'
  | 'determined'
  | 'worried'
  | 'sad'
  | 'crying'
  | 'scared'
  | 'shocked'
  | 'angry'
  | 'urgent'
  | 'suspicious'
  | 'sleepy';

export interface StickmanActionMeta {
  id: StickmanActionPreset;
  labelAr: string;
  labelEn: string;
  category: Exclude<StickmanActionCategory, 'all'>;
}

export interface StickmanMoodMeta {
  id: StickmanMood;
  labelAr: string;
  labelEn: string;
  tone: 'positive' | 'neutral' | 'serious' | 'negative';
}

export const ACTION_CATEGORIES: Array<{ id: StickmanActionCategory; labelAr: string; labelEn: string }> = [
  { id: 'all', labelAr: 'الكل', labelEn: 'All' },
  { id: 'dialogue', labelAr: 'حوار', labelEn: 'Dialogue' },
  { id: 'emotion', labelAr: 'مشاعر', labelEn: 'Emotion' },
  { id: 'story', labelAr: 'أحداث القصة', labelEn: 'Story' },
  { id: 'movement', labelAr: 'حركة', labelEn: 'Movement' },
];

export const ACTION_PRESETS: StickmanActionMeta[] = [
  // Dialogue (calm, purposeful)
  { id: 'idle', labelAr: 'وقوف هادئ', labelEn: 'Calm Stand', category: 'dialogue' },
  { id: 'talking_calm', labelAr: 'يتحدث بهدوء', labelEn: 'Calm Talk', category: 'dialogue' },
  { id: 'explaining', labelAr: 'يشرح الفكرة', labelEn: 'Explain', category: 'dialogue' },
  { id: 'presenting', labelAr: 'يعرض / يقدّم', labelEn: 'Present', category: 'dialogue' },
  { id: 'listening', labelAr: 'ينصت باهتمام', labelEn: 'Listen', category: 'dialogue' },
  { id: 'nodding', labelAr: 'يومئ موافقاً', labelEn: 'Nod Agree', category: 'dialogue' },
  { id: 'pointing', labelAr: 'يشير بتركيز', labelEn: 'Point', category: 'dialogue' },
  { id: 'comparing', labelAr: 'يقارن خيارين', labelEn: 'Compare', category: 'dialogue' },
  { id: 'greeting_respect', labelAr: 'تحية احترام', labelEn: 'Respect Greet', category: 'dialogue' },
  { id: 'wave', labelAr: 'يلوّح بالسلام', labelEn: 'Wave', category: 'dialogue' },

  // Emotional Reactions
  { id: 'thinking', labelAr: 'يفكّر بعمق', labelEn: 'Think', category: 'emotion' },
  { id: 'sad_slump', labelAr: 'حزين ومنكسر', labelEn: 'Sad / Slump', category: 'emotion' },
  { id: 'crying', labelAr: 'يبكي متأثراً', labelEn: 'Crying', category: 'emotion' },
  { id: 'scared', labelAr: 'خائف ويتراجع', labelEn: 'Scared', category: 'emotion' },
  { id: 'surprised', labelAr: 'متفاجئ', labelEn: 'Surprised', category: 'emotion' },
  { id: 'shrugging', labelAr: 'متردد / محتار', labelEn: 'Shrug', category: 'emotion' },
  { id: 'comforting', labelAr: 'يواسي بلطف', labelEn: 'Comfort', category: 'emotion' },
  { id: 'pleading', labelAr: 'يرجو / يطلب بصدق', labelEn: 'Plead', category: 'emotion' },
  { id: 'determined', labelAr: 'عزم وإصرار', labelEn: 'Determined', category: 'emotion' },
  { id: 'arms_crossed', labelAr: 'واثق / متشكك', labelEn: 'Arms Crossed', category: 'emotion' },
  { id: 'warning', labelAr: 'يحذّر بحزم', labelEn: 'Warn / Stop', category: 'emotion' },

  // Story Activities
  { id: 'praying', labelAr: 'يدعو / يصلي', labelEn: 'Pray', category: 'story' },
  { id: 'bowing', labelAr: 'انحناء تقدير', labelEn: 'Bow', category: 'story' },
  { id: 'reading', labelAr: 'يقرأ كتاباً', labelEn: 'Read', category: 'story' },
  { id: 'typing', labelAr: 'يكتب / يعمل', labelEn: 'Type / Work', category: 'story' },
  { id: 'sitting', labelAr: 'جالس بهدوء', labelEn: 'Sit', category: 'story' },
  { id: 'inspecting', labelAr: 'يتفحص / يبحث', labelEn: 'Inspect', category: 'story' },

  // Movement & Action (only when narrative truly calls for them)
  { id: 'walk', labelAr: 'يمشي', labelEn: 'Walk', category: 'movement' },
  { id: 'run', labelAr: 'يركض', labelEn: 'Run', category: 'movement' },
  { id: 'climbing', labelAr: 'يتسلّق', labelEn: 'Climb', category: 'movement' },
  { id: 'jump', labelAr: 'يقفز', labelEn: 'Jump', category: 'movement' },
  { id: 'kicking', labelAr: 'يركل', labelEn: 'Kick', category: 'movement' },
  { id: 'victory', labelAr: 'إشارة نجاح', labelEn: 'Success', category: 'movement' },
  { id: 'celebrating', labelAr: 'فرح / احتفال', labelEn: 'Celebrate', category: 'movement' },
];

export const MOOD_OPTIONS: StickmanMoodMeta[] = [
  { id: 'neutral', labelAr: 'طبيعي / هادئ', labelEn: 'Neutral', tone: 'neutral' },
  { id: 'calm', labelAr: 'مطمئن / مسالم', labelEn: 'Calm', tone: 'positive' },
  { id: 'happy', labelAr: 'سعيد / مبتسم', labelEn: 'Happy', tone: 'positive' },
  { id: 'proud', labelAr: 'فخور / واثق', labelEn: 'Proud', tone: 'positive' },
  { id: 'loving', labelAr: 'ودود / حنون', labelEn: 'Loving', tone: 'positive' },
  { id: 'grateful', labelAr: 'ممتن / خاشع', labelEn: 'Grateful', tone: 'positive' },
  { id: 'excited', labelAr: 'متحمس', labelEn: 'Excited', tone: 'positive' },
  { id: 'curious', labelAr: 'متسائل / فضولي', labelEn: 'Curious', tone: 'neutral' },
  { id: 'focused', labelAr: 'مركّز', labelEn: 'Focused', tone: 'neutral' },
  { id: 'determined', labelAr: 'مصمّم / شجاع', labelEn: 'Determined', tone: 'serious' },
  { id: 'worried', labelAr: 'قلق / متوتر', labelEn: 'Worried', tone: 'negative' },
  { id: 'sad', labelAr: 'حزين', labelEn: 'Sad', tone: 'negative' },
  { id: 'crying', labelAr: 'باكي / متأثر', labelEn: 'Crying', tone: 'negative' },
  { id: 'scared', labelAr: 'خائف / مرعوب', labelEn: 'Scared', tone: 'negative' },
  { id: 'shocked', labelAr: 'مصدوم / مذهول', labelEn: 'Shocked', tone: 'serious' },
  { id: 'angry', labelAr: 'غاضب / منزعج', labelEn: 'Angry', tone: 'negative' },
  { id: 'urgent', labelAr: 'عاجل / تحذير', labelEn: 'Urgent', tone: 'serious' },
  { id: 'suspicious', labelAr: 'متشكك / حذر', labelEn: 'Suspicious', tone: 'serious' },
  { id: 'sleepy', labelAr: 'متعب / نعسان', labelEn: 'Sleepy / Tired', tone: 'neutral' },
];

export const VALID_ACTION_SET = new Set<StickmanActionPreset>(ACTION_PRESETS.map((a) => a.id));
export const VALID_MOOD_SET = new Set<StickmanMood>(MOOD_OPTIONS.map((m) => m.id));

const HIGH_ENERGY_ACTIONS = new Set<StickmanActionPreset>(['celebrating', 'jump', 'kicking', 'victory']);
const POSITIVE_MOODS = new Set<StickmanMood>(['happy', 'excited', 'proud', 'loving']);

// ============================================================================
// KEYWORD SCORING FOR AUTOMATIC EMOTION & ACTION MATCHING
// ============================================================================
interface KeywordRule<T extends string> {
  value: T;
  keywords: string[];
  weight?: number;
}

const MOOD_RULES: KeywordRule<StickmanMood>[] = [
  {
    value: 'crying',
    weight: 4.5,
    keywords: [
      'يبكي', 'تبكي', 'بكى', 'بكت', 'فبكى', 'بكاء', 'دموع', 'دمعة', 'انهمرت', 'انتحب', 'أجهش', 'ينتحب',
      'cry', 'crying', 'cried', 'tears', 'weeping', 'sobbing', 'heartbroken', 'pleure', 'larmes',
    ],
  },
  {
    value: 'sad',
    weight: 2,
    keywords: [
      'حزن', 'حزين', 'حزينة', 'فقد', 'فراق', 'وداع', 'خسارة', 'ألم', 'وجع', 'وحيد', 'وحدة', 'مات', 'وفاة',
      'رحل', 'مأساة', 'بؤس', 'خيبة', 'انكسار', 'يأس', 'ندم', 'مظلوم',
      'sad', 'sadness', 'grief', 'mourning', 'loss', 'lost', 'lonely', 'farewell', 'tragic', 'died', 'death',
      'miss', 'regret', 'disappointed', 'sorrow', 'triste', 'deuil', 'perte', 'adieu',
    ],
  },
  {
    value: 'scared',
    weight: 3,
    keywords: [
      'خوف', 'خائف', 'خائفة', 'رعب', 'مرعوب', 'يرتجف', 'مخيف', 'ذعر', 'هرب', 'وحش', 'شبح', 'ظلام دامس',
      'خطر داهم', 'فزع', 'تهديد', 'مسدس', 'ذئب',
      'scared', 'afraid', 'fear', 'terrified', 'terror', 'panic', 'monster', 'ghost', 'nightmare', 'flee', 'danger',
      'peur', 'effrayé', 'terreur', 'panique',
    ],
  },
  {
    value: 'angry',
    weight: 2.5,
    keywords: [
      'غضب', 'غاضب', 'غاضبة', 'صرخ', 'يصرخ', 'صراخ', 'مشاجرة', 'شجار', 'خلاف', 'خصام', 'عدو', 'عنف',
      'خيانة', 'ظلم', 'غادر', 'ثأر', 'مستاء', 'منزعج', 'رفض بشدة', 'محتدم',
      'angry', 'anger', 'furious', 'rage', 'shout', 'yell', 'fight', 'argue', 'betray', 'enemy', 'unfair',
      'colère', 'furieux', 'dispute', 'trahison',
    ],
  },
  {
    value: 'shocked',
    weight: 2.5,
    keywords: [
      'صدمة', 'مصدوم', 'ذهول', 'مذهول', 'فوجئ', 'تفاجأ', 'مفاجأة', 'يا إلهي', 'لا يُصدق', 'انفجار',
      'فجأة', 'انهار', 'حادث', 'زلزال', 'عاصفة مفاجئة',
      'shocked', 'shock', 'stunned', 'astonished', 'unbelievable', 'suddenly', 'explosion', 'crash', 'omg',
      'choqué', 'stupéfait', 'soudain',
    ],
  },
  {
    value: 'worried',
    weight: 2,
    keywords: [
      'قلق', 'قلقة', 'متوتر', 'توتر', 'خشي', 'يخشى', 'مشكلة', 'أزمة', 'حيرة', 'متردد', 'ضائع',
      'تأخر', 'مرض', 'مريض', 'مستشفى', 'إسعاف', 'إصابة', 'صعوبة', 'عاصفة', 'تحدي صعب',
      'worried', 'worry', 'anxious', 'anxiety', 'nervous', 'trouble', 'crisis', 'ill', 'sick', 'hospital',
      'stress', 'concerned', 'inquiet', 'anxieux', 'malade', 'crise',
    ],
  },
  {
    value: 'suspicious',
    weight: 2,
    keywords: [
      'شك', 'متشكك', 'ريبة', 'مريب', 'غامض', 'مكيدة', 'خداع', 'كذب', 'يراقب', 'خيانة', 'سر مخفي',
      'مجهول', 'مؤامرة', 'احذر',
      'suspicious', 'suspect', 'doubt', 'skeptical', 'trick', 'lie', 'deception', 'secret', 'mystery',
      'conspiracy', 'méfiant', 'doute', 'soupçon',
    ],
  },
  {
    value: 'grateful',
    weight: 2.5,
    keywords: [
      'دعاء', 'يدعو', 'صلاة', 'يصلي', 'سجود', 'مسجد', 'كنيسة', 'معبد', 'خشوع', 'شكر', 'امتنان',
      'الحمد لله', 'ممتن', 'رحمة', 'مغفرة', 'إيمان', 'بركة', 'يارب', 'اللهم',
      'pray', 'prayer', 'worship', 'grateful', 'gratitude', 'thankful', 'blessed', 'mosque', 'church', 'temple',
      'mercy', 'faith', 'prière', 'reconnaissant', 'merci', 'foi',
    ],
  },
  {
    value: 'loving',
    weight: 2.2,
    keywords: [
      'حب', 'محبة', 'حنان', 'يحتضن', 'عناق', 'يواسي', 'عائلة', 'أسرة', 'أم', 'أب', 'طفله', 'ابنه',
      'أصدقاء أوفياء', 'صداقة', 'قلب طيب', 'تعاون', 'دفء', 'رحمة', 'عطف',
      'love', 'kind', 'kindness', 'warm', 'hug', 'embrace', 'comfort', 'family', 'mother', 'father',
      'friendship', 'care', 'compassion', 'amour', 'tendresse', 'famille', 'amitié',
    ],
  },
  {
    value: 'determined',
    weight: 2.2,
    keywords: [
      'عزم', 'إصرار', 'مصمم', 'قرر', 'شجاعة', 'شجاع', 'تحدي', 'لن أستسلم', 'يواجه', 'بإرادة',
      'هدف', 'كفاح', 'نضال', 'صمود', 'قوة الإرادة', 'نهض', 'استمر', 'خطوة جريئة',
      'determined', 'resolve', 'courage', 'brave', 'fight back', 'never give up', 'persist', 'stand up',
      'willpower', 'mission', 'déterminé', 'courage', 'persévérer',
    ],
  },
  {
    value: 'proud',
    weight: 2.2,
    keywords: [
      'فخر', 'فخور', 'إنجاز', 'أتم', 'تخرج', 'بناء', 'قائد', 'حكمة', 'نجح أخيراً', 'وسام', 'شرف',
      'ثقة بالنفس', 'تقدير', 'احترام', 'تتويج',
      'proud', 'pride', 'accomplish', 'achievement', 'honor', 'dignity', 'graduate', 'milestone', 'leader',
      'fier', 'fierté', 'réussite', 'honneur',
    ],
  },
  {
    value: 'focused',
    weight: 1.8,
    keywords: [
      'تركيز', 'مركز', 'دراسة', 'يدرس', 'يقرأ', 'كتاب', 'مختبر', 'تجربة', 'حساب', 'تحليل',
      'عمل جاد', 'يخطط', 'خطة', 'دقة', 'اختراع', 'تطوير', 'هندسة', 'برمجة',
      'focus', 'focused', 'study', 'read', 'research', 'analyze', 'lab', 'experiment', 'plan', 'engineer',
      'concentré', 'étudier', 'analyse', 'projet',
    ],
  },
  {
    value: 'curious',
    weight: 1.8,
    keywords: [
      'تساءل', 'يتساءل', 'سؤال', 'لماذا', 'كيف', 'فضول', 'غريب', 'اكتشف', 'اكتشاف', 'مغامرة',
      'خريطة', 'كنز', 'بحث', 'يبحث', 'دليل', 'أثر', 'بصمة', 'رسالة غامضة', 'باب مغلق',
      'curious', 'wonder', 'question', 'why', 'how', 'strange', 'discover', 'discovery', 'clue',
      'search', 'explore', 'mystery', 'curieux', 'pourquoi', 'découvrir', 'énigme',
    ],
  },
  {
    value: 'sleepy',
    weight: 2.2,
    keywords: [
      'نوم', 'نائم', 'نعسان', 'تعب', 'متعب', 'إرهاق', 'مرهق', 'استراحة', 'ليل طويل', 'نام',
      'يستريح', 'خاملاً', 'منهك',
      'sleep', 'sleepy', 'tired', 'exhausted', 'rest', 'nap', 'weary', 'fatigué', 'dormir', 'épuisé',
    ],
  },
  {
    value: 'calm',
    weight: 1.6,
    keywords: [
      'هدوء', 'هادئ', 'سكينة', 'طمأنينة', 'سلام', 'استقرار', 'تأمل', 'نسيم', 'صباح جميل', 'شروق',
      'حديقة هادئة', 'مطمئن', 'ارتياح', 'تنفس', 'حياة بسيطة', 'بيت دافئ',
      'calm', 'peace', 'peaceful', 'serene', 'quiet', 'relief', 'relieved', 'gentle', 'still', 'tranquil',
      'calme', 'paix', 'serein', 'soulagé',
    ],
  },
  {
    value: 'excited',
    weight: 2.0,
    keywords: [
      'حماس', 'متحمس', 'رائع جدا', 'مدهش', 'انطلق', 'أخيراً وصلنا', 'مهرجان', 'حفل', 'مباراة',
      'سباق', 'فرحة عارمة', 'مغامرة كبرى', 'لا يصدق',
      'excited', 'exciting', 'thrilled', 'amazing', 'festival', 'race', 'awesome', 'enthousiaste', 'incroyable',
    ],
  },
  {
    value: 'happy',
    weight: 1.5,
    keywords: [
      'سعيد', 'سعادة', 'فرح', 'فرحة', 'مبتسم', 'ابتسم', 'ضحك', 'يضحك', 'بشرى', 'خبر سار',
      'تهنئة', 'احتفال', 'نجاح', 'فوز', 'عيد', 'هدية', 'خير', 'جميل',
      'happy', 'joy', 'smile', 'laugh', 'good news', 'celebrate', 'win', 'success', 'gift', 'cheerful',
      'heureux', 'joie', 'sourire', 'succès', 'fête',
    ],
  },
];

function matchesKeyword(lower: string, padded: string, kw: string): boolean {
  // Short keywords (<= 3 chars, e.g. 'شك', 'مات', 'رحل', 'أم', 'أب', 'حب', 'نام', 'sad', 'cry')
  // must match as complete tokens so they never fire inside unrelated words like 'مشكلة' or 'خسارة'.
  if (kw.length <= 3) {
    return padded.includes(` ${kw} `) || padded.includes(` و${kw} `) || padded.includes(` ال${kw} `);
  }
  return lower.includes(kw);
}

function scoreKeywords(lower: string, padded: string, keywords: string[], baseWeight = 1): number {
  let score = 0;
  for (const kw of keywords) {
    if (matchesKeyword(lower, padded, kw)) {
      score += baseWeight * (kw.length >= 6 ? 1.4 : 1.0);
    }
  }
  return score;
}

/**
 * Infers the most authentic storytelling facial mood from narration/scene text.
 * Defaults to 'neutral' (NOT 'happy') so serious, informative, or dramatic scenes
 * never wear a misplaced grin.
 */
export function inferMoodFromText(text: string, fallback: StickmanMood = 'neutral'): StickmanMood {
  const lower = (text || '').toLowerCase();
  if (!lower.trim()) return fallback;

  const padded = ` ${lower.replace(/[،,.;:!?؟"'()[\]{}<>\-_/\\]/g, ' ')} `;
  let bestMood: StickmanMood = fallback;
  let bestScore = 0;
  let cryingScore = 0;

  for (const rule of MOOD_RULES) {
    const sc = scoreKeywords(lower, padded, rule.keywords, rule.weight ?? 1);
    if (rule.value === 'crying') cryingScore = sc;
    if (sc > bestScore) {
      bestScore = sc;
      bestMood = rule.value;
    }
  }

  // If the scene explicitly mentions weeping/tears alongside sadness, show crying rather than generic sad
  if (cryingScore > 0 && bestMood === 'sad') return 'crying';

  return bestScore > 0 ? bestMood : fallback;
}

interface ActionInferenceOpts {
  isSpeaker?: boolean;
  isSecondActor?: boolean;
  mood?: StickmanMood;
  setting?: string;
}

/**
 * Selects a natural, story-matched pose/action rather than bouncing, dancing, or
 * generic arm-waving. Supports speaker vs. listener differentiation.
 */
export function inferActionFromText(
  text: string,
  opts: ActionInferenceOpts = {}
): StickmanActionPreset {
  const lower = (text || '').toLowerCase();
  const mood = opts.mood ?? inferMoodFromText(text, 'neutral');
  const isListener = Boolean(opts.isSecondActor && opts.isSpeaker === false);

  // Complementary listener reaction so two characters never mimic identical animations
  if (isListener) {
    if (/(يدعو|دعاء|يصلي|صلاة|خشوع|pray|worship|prière)/.test(lower)) return 'praying';
    if (mood === 'crying' || mood === 'sad' || mood === 'worried') return 'comforting';
    if (mood === 'scared' || mood === 'shocked') return 'scared';
    if (mood === 'angry' || mood === 'suspicious') return 'arms_crossed';
    if (mood === 'grateful' || mood === 'loving') return 'greeting_respect';
    if (mood === 'curious') return 'thinking';
    if (/(يقرأ|كتاب|درس|read|book|study)/.test(lower)) return 'reading';
    if (/(يمشي|رحلة|سفر|walk|journey)/.test(lower)) return 'walk';
    if (/(يركض|يهرب|مطاردة|run|escape|chase)/.test(lower)) return 'run';
    return mood === 'happy' || mood === 'proud' ? 'nodding' : 'listening';
  }

  const hasToken = (words: string[]) => {
    const padded = ` ${lower.replace(/[،,.;:!?؟"'()[\]{}<>\-_/\\]/g, ' ')} `;
    return words.some((w) =>
      w.length <= 3
        ? padded.includes(` ${w} `) || padded.includes(` و${w} `)
        : lower.includes(w)
    );
  };

  // Explicit story activity cues (highest narrative fidelity)
  if (hasToken(['يدعو', 'تدعو', 'دعاء', 'يصلي', 'تصلي', 'صلاة', 'خشوع', 'مناجاة', 'سجود', 'يارب', 'اللهم', 'pray', 'prayer', 'worship', 'prière'])) {
    return 'praying';
  }
  if (hasToken(['يبكي', 'تبكي', 'بكى', 'بكت', 'بكاء', 'دموع', 'دمعة', 'أجهش', 'ينتحب', 'cry', 'crying', 'tears', 'weep', 'sob', 'pleure', 'larmes'])) {
    return 'crying';
  }
  if (hasToken(['يواسي', 'تواسي', 'يعانق', 'عناق', 'يحتضن', 'يمسح دموع', 'يدعم', 'يساند', 'comfort', 'console', 'hug', 'embrace', 'reassure'])) {
    return 'comforting';
  }
  if (hasToken(['يتوسل', 'أرجوك', 'أرجوكم', 'رجاءً', 'توسل', 'سامحني', 'plead', 'beg', 'please forgive', 'supplie'])) {
    return 'pleading';
  }
  if (hasToken(['يقرأ', 'تقرأ', 'قراءة', 'مطالعة', 'كتاب', 'مكتبة', 'مصحف', 'read', 'reading', 'book', 'library', 'lire', 'livre'])) {
    return 'reading';
  }
  if (hasToken(['يكتب', 'تكتب', 'حاسوب', 'لابتوب', 'يرسل رسالة', 'يدوّن', 'type', 'typing', 'laptop', 'write', 'writing', 'keyboard'])) {
    return 'typing';
  }
  if (hasToken(['يتفحص', 'يفحص', 'يبحث', 'يفتش', 'مكبرة', 'دليل', 'أثر', 'يتأمل اللغز', 'يكتشف', 'inspect', 'examine', 'search', 'clue', 'investigate', 'explore'])) {
    return 'inspecting';
  }
  if (hasToken(['ينحني', 'انحناء', 'اعتذار', 'احترام كبير', 'تحية يابانية', 'معبد', 'bow', 'bowing', 'salute'])) {
    return 'bowing';
  }
  if (hasToken(['يرحب', 'رحب', 'مرحبا', 'أهلا', 'السلام عليكم', 'تحية', 'تشرفنا', 'welcome', 'greet', 'hello', 'greeting', 'salut', 'bonjour'])) {
    return 'greeting_respect';
  }
  if (hasToken(['وداعاً', 'إلى اللقاء', 'يلوح', 'مع السلامة', 'goodbye', 'farewell', 'wave'])) {
    return 'wave';
  }
  if (hasToken(['خائف', 'خائفة', 'يرتجف', 'رعب', 'مرعوب', 'وحش', 'خطر', 'يتراجع', 'فزع', 'scared', 'afraid', 'fear', 'terrified', 'recoil', 'back away'])) {
    return 'scared';
  }
  if (hasToken(['صدمة', 'مصدوم', 'تفاجأ', 'فوجئ', 'مذهول', 'مفاجأة', 'shocked', 'stunned', 'surprised', 'gasp'])) {
    return 'surprised';
  }
  if (hasToken(['محتار', 'لا يدري', 'لا يعرف', 'ربما', 'لست متأكد', 'استغراب', 'shrug', 'unsure', 'confused', "don't know", 'maybe'])) {
    return 'shrugging';
  }
  if (hasToken(['يحذر', 'انتبه', 'توقف', 'إياك', 'خطير', 'ممنوع', 'احذر', 'warn', 'warning', 'stop', 'careful', 'beware', 'watch out'])) {
    return 'warning';
  }
  if (hasToken(['يركض', 'تركض', 'ركض', 'يهرب', 'مطاردة', 'بسرعة فائقة', 'run', 'running', 'sprint', 'chase', 'escape', 'flee'])) {
    return 'run';
  }
  if (hasToken(['يتسلق', 'تسلق', 'صعود الجبل', 'climb', 'climbing', 'mountain peak'])) {
    return 'climbing';
  }
  if (hasToken(['يمشي', 'تمشي', 'سار', 'مضى', 'انطلق في الطريق', 'رحلة', 'سفر', 'تجول', 'walk', 'walking', 'stroll', 'journey', 'travel'])) {
    return 'walk';
  }
  if (hasToken(['يجلس', 'تجلس', 'جالس', 'طاولة', 'مكتب', 'أريكة', 'استراح', 'مقهى', 'sit', 'sitting', 'desk', 'sofa', 'chair', 'couch'])) {
    return 'sitting';
  }
  if (hasToken(['يقفز', 'قفز', 'jump', 'leap'])) {
    return 'jump';
  }
  if (hasToken(['يركل', 'ركلة', 'كرة القدم', 'kick', 'soccer', 'football'])) {
    return 'kicking';
  }
  if (hasToken(['يقارن', 'مقارنة', 'الفرق بين', 'خيارين', 'من جهة', 'compare', 'versus', 'difference'])) {
    return 'comparing';
  }
  if (hasToken(['يشير', 'انظر', 'هناك', 'لاحظ', 'هذا هو', 'point', 'look at', 'there it is', 'notice'])) {
    return 'pointing';
  }
  if (hasToken(['احتفال', 'يحتفل', 'عيد سعيد', 'حفلة', 'مهرجان', 'أفراح', 'مبروك', 'تهانينا', 'celebrat', 'party', 'festival', 'congrat'])) {
    return 'celebrating';
  }
  if (hasToken(['انتصار', 'فاز', 'فوز', 'حقق حلمه', 'انتصر', 'نجح أخيراً', 'victory', 'won', 'triumph', 'achieved'])) {
    return 'victory';
  }
  if (hasToken(['يرفض', 'متشكك', 'عنيد', 'مغرور', 'ينتظر', 'يراقب', 'غاضب', 'رفض', 'refuse', 'skeptical', 'stubborn', 'arms crossed', 'angry'])) {
    return 'arms_crossed';
  }
  if (hasToken(['عزم', 'إصرار', 'قرر', 'لن أستسلم', 'شجاع', 'قوي', 'يواجه', 'determined', 'resolve', 'brave', 'never give up', 'stand firm'])) {
    return 'determined';
  }

  // Setting-aware fallback before generic mood fallback
  if (
    (opts.setting === 'mosque_courtyard' || opts.setting === 'church_square' || opts.setting === 'temple_garden') &&
    (mood === 'grateful' || mood === 'calm' || mood === 'sad' || mood === 'worried')
  ) {
    return 'praying';
  }

  // Mood-based natural posture fallbacks
  switch (mood) {
    case 'crying':
      return 'crying';
    case 'sad':
      return 'sad_slump';
    case 'scared':
      return 'scared';
    case 'shocked':
      return 'surprised';
    case 'angry':
      return 'arms_crossed';
    case 'suspicious':
      return 'arms_crossed';
    case 'worried':
      return 'thinking';
    case 'grateful':
      return 'greeting_respect';
    case 'loving':
      return 'comforting';
    case 'determined':
      return 'determined';
    case 'proud':
      return 'presenting';
    case 'curious':
      return 'thinking';
    case 'focused':
      return 'explaining';
    case 'sleepy':
      return 'sitting';
    case 'calm':
      return opts.isSpeaker ? 'talking_calm' : 'idle';
    default:
      return opts.isSpeaker ? 'talking_calm' : 'listening';
  }
}

/**
 * Corrects jarring AI mood choices (like smiling 'happy' during grief, fear, or prayer).
 */
export function resolveStoryMatchedMood(
  text: string,
  aiMood: string | undefined
): StickmanMood {
  const inferred = inferMoodFromText(text, 'neutral');
  const candidate = (aiMood && VALID_MOOD_SET.has(aiMood as StickmanMood) ? (aiMood as StickmanMood) : undefined);

  if (!candidate) return inferred;

  // Prevent happy/excited/proud grins on clearly sad, fearful, angry, crying, shocked, or praying scenes
  if (
    POSITIVE_MOODS.has(candidate) &&
    (inferred === 'crying' ||
      inferred === 'sad' ||
      inferred === 'scared' ||
      inferred === 'angry' ||
      inferred === 'shocked' ||
      inferred === 'worried' ||
      inferred === 'grateful')
  ) {
    return inferred;
  }

  // Upgrade plain 'neutral' when the narration strongly signals a clear emotion
  if (candidate === 'neutral' && inferred !== 'neutral') {
    return inferred;
  }

  return candidate;
}

/**
 * Corrects jarring AI action choices (like dancing/jumping/celebrating/kicking in
 * calm, sad, praying, fearful, or dialogue scenes) while keeping appropriate AI choices.
 */
export function resolveStoryMatchedAction(
  text: string,
  aiAction: string | undefined,
  opts: ActionInferenceOpts
): StickmanActionPreset {
  const inferred = inferActionFromText(text, opts);
  const mood = opts.mood ?? inferMoodFromText(text, 'neutral');
  const candidate =
    aiAction && VALID_ACTION_SET.has(aiAction as StickmanActionPreset)
      ? (aiAction as StickmanActionPreset)
      : undefined;

  if (!candidate) return inferred;

  const isSeriousOrQuietMood =
    mood === 'sad' ||
    mood === 'crying' ||
    mood === 'scared' ||
    mood === 'worried' ||
    mood === 'angry' ||
    mood === 'suspicious' ||
    mood === 'grateful' ||
    mood === 'calm' ||
    mood === 'sleepy' ||
    mood === 'neutral';

  // Block high-energy dancing/celebrating/jumping/kicking unless the story actually supports it
  const textMentionsHighEnergy = /(احتفال|عيد|حفل|مهرجان|فوز|انتصار|نجاح باهر|يقفز|يركل|كرة|celebrat|party|victory|won|jump|kick|football|soccer)/i.test(text);
  if (HIGH_ENERGY_ACTIONS.has(candidate) && isSeriousOrQuietMood && !textMentionsHighEnergy) {
    return inferred;
  }

  // Prevent frantic waving or generic explaining when crying, praying, scared, or listening
  if (opts.isSecondActor && opts.isSpeaker === false && (candidate === 'explaining' || candidate === 'wave' || candidate === 'celebrating')) {
    return inferred;
  }
  if ((inferred === 'praying' || inferred === 'crying' || inferred === 'sad_slump' || inferred === 'scared') && (candidate === 'explaining' || candidate === 'wave' || candidate === 'idle' || candidate === 'talking_calm')) {
    return inferred;
  }

  return candidate;
}

// ============================================================================
// EXPRESSIVE FACIAL RENDERER
// ============================================================================
function drawFaceLine(
  ctx: CanvasRenderingContext2D,
  ax: number,
  ay: number,
  bx: number,
  by: number
) {
  ctx.beginPath();
  ctx.moveTo(ax, ay);
  ctx.lineTo(bx, by);
  ctx.stroke();
}

export function drawStickmanExpression(
  ctx: CanvasRenderingContext2D,
  mood: StickmanMood,
  params: {
    s: number; // scale * enterScale
    dir: number;
    stroke: string;
    accent: string;
    speaking: boolean;
    blinking: boolean;
    timeSec: number;
  }
) {
  const { s, dir, stroke, accent, speaking, blinking, timeSec } = params;
  const eyeY = -3 * s;
  const ox = dir * 4 * s;
  const lx = ox - 5.5 * s;
  const rx = ox + 5.5 * s;
  const lw = Math.max(1.4, 2.2 * s);

  ctx.fillStyle = stroke;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Soft cheek blush for loving / happy / grateful
  if (mood === 'loving' || mood === 'happy') {
    ctx.save();
    ctx.fillStyle = 'rgba(244, 114, 182, 0.32)';
    ctx.beginPath();
    ctx.ellipse(lx - 2.2 * s, eyeY + 6.5 * s, 3.8 * s, 2.2 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(rx + 2.2 * s, eyeY + 6.5 * s, 3.8 * s, 2.2 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // ---- EYES ----
  if (blinking || mood === 'sleepy') {
    drawFaceLine(ctx, lx - 3 * s, eyeY + (mood === 'sleepy' ? 0.5 * s : 0), lx + 3 * s, eyeY + (mood === 'sleepy' ? 0.5 * s : 0));
    drawFaceLine(ctx, rx - 3 * s, eyeY + (mood === 'sleepy' ? 0.5 * s : 0), rx + 3 * s, eyeY + (mood === 'sleepy' ? 0.5 * s : 0));
  } else if (mood === 'grateful' || mood === 'calm' || mood === 'loving') {
    // Gentle serene arcs
    if (mood === 'calm') {
      ctx.beginPath();
      ctx.arc(lx, eyeY, 2.2 * s, 0, Math.PI * 2);
      ctx.arc(rx, eyeY, 2.2 * s, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(lx, eyeY + 1.2 * s, 3.2 * s, Math.PI + 0.35, Math.PI * 2 - 0.35);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(rx, eyeY + 1.2 * s, 3.2 * s, Math.PI + 0.35, Math.PI * 2 - 0.35);
      ctx.stroke();
    }
  } else if (mood === 'crying') {
    // Squeezed teary chevron eyes
    drawFaceLine(ctx, lx - 3 * s, eyeY - 1 * s, lx + 2.6 * s, eyeY + 1.2 * s);
    drawFaceLine(ctx, lx - 3 * s, eyeY + 2.4 * s, lx + 2.6 * s, eyeY + 1.2 * s);
    drawFaceLine(ctx, rx + 3 * s, eyeY - 1 * s, rx - 2.6 * s, eyeY + 1.2 * s);
    drawFaceLine(ctx, rx + 3 * s, eyeY + 2.4 * s, rx - 2.6 * s, eyeY + 1.2 * s);
    // Animated tear drops
    ctx.save();
    ctx.fillStyle = '#38BDF8';
    const drop1 = ((timeSec * 1.6) % 1) * 11 * s;
    const drop2 = (((timeSec * 1.6) + 0.5) % 1) * 11 * s;
    ctx.beginPath();
    ctx.ellipse(lx - 1 * s, eyeY + 4 * s + drop1, 1.8 * s, 2.8 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(rx + 1 * s, eyeY + 4 * s + drop2, 1.8 * s, 2.8 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (mood === 'shocked' || mood === 'scared') {
    // Wide open eyes with tiny startled pupils
    const outerR = (mood === 'shocked' ? 4.6 : 4.1) * s;
    ctx.save();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(lx, eyeY, outerR, 0, Math.PI * 2);
    ctx.arc(rx, eyeY, outerR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = stroke;
    ctx.beginPath();
    ctx.arc(lx + dir * 0.4 * s, eyeY, 1.6 * s, 0, Math.PI * 2);
    ctx.arc(rx + dir * 0.4 * s, eyeY, 1.6 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (mood === 'suspicious') {
    // Squinting narrowed eyes
    drawFaceLine(ctx, lx - 3.4 * s, eyeY, lx + 3.4 * s, eyeY);
    drawFaceLine(ctx, rx - 3.4 * s, eyeY, rx + 3.4 * s, eyeY);
    ctx.beginPath();
    ctx.arc(lx + dir * 1.2 * s, eyeY + 1.4 * s, 1.7 * s, 0, Math.PI * 2);
    ctx.arc(rx + dir * 1.2 * s, eyeY + 1.4 * s, 1.7 * s, 0, Math.PI * 2);
    ctx.fill();
  } else if (mood === 'focused' || mood === 'determined') {
    ctx.beginPath();
    ctx.arc(lx, eyeY + 0.3 * s, 2.4 * s, 0, Math.PI * 2);
    ctx.arc(rx, eyeY + 0.3 * s, 2.4 * s, 0, Math.PI * 2);
    ctx.fill();
  } else {
    const eyeR = (mood === 'excited' || mood === 'urgent' ? 3.2 : 2.5) * s;
    ctx.beginPath();
    ctx.arc(lx, eyeY, eyeR, 0, Math.PI * 2);
    ctx.arc(rx, eyeY, eyeR, 0, Math.PI * 2);
    ctx.fill();
    if (mood === 'excited') {
      ctx.save();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(lx + 1 * s, eyeY - 1 * s, 1.0 * s, 0, Math.PI * 2);
      ctx.arc(rx + 1 * s, eyeY - 1 * s, 1.0 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    // Single quiet glistening tear for 'sad'
    if (mood === 'sad') {
      ctx.save();
      ctx.fillStyle = 'rgba(56, 189, 248, 0.85)';
      ctx.beginPath();
      ctx.ellipse(rx + 2 * s, eyeY + 3.8 * s, 1.3 * s, 2.1 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // ---- EYEBROWS ----
  ctx.strokeStyle = stroke;
  ctx.lineWidth = Math.max(1.3, 2.0 * s);
  if (mood === 'angry' || mood === 'determined' || mood === 'urgent') {
    const dip = mood === 'angry' || mood === 'urgent' ? 4.2 : 2.8;
    drawFaceLine(ctx, lx - 4 * s, eyeY - (6.8 + dip * 0.4) * s, lx + 3.5 * s, eyeY - (6.8 - dip * 0.5) * s);
    drawFaceLine(ctx, rx + 4 * s, eyeY - (6.8 + dip * 0.4) * s, rx - 3.5 * s, eyeY - (6.8 - dip * 0.5) * s);
  } else if (mood === 'sad' || mood === 'crying' || mood === 'worried') {
    // Inverted V — inner corners raised in empathy / sorrow / worry
    drawFaceLine(ctx, lx - 4 * s, eyeY - 5.2 * s, lx + 3.2 * s, eyeY - 8.6 * s);
    drawFaceLine(ctx, rx + 4 * s, eyeY - 5.2 * s, rx - 3.2 * s, eyeY - 8.6 * s);
  } else if (mood === 'scared' || mood === 'shocked') {
    const lift = mood === 'shocked' ? 10.6 : 9.4;
    ctx.beginPath();
    ctx.arc(lx, eyeY - (lift - 3) * s, 3.6 * s, Math.PI + 0.4, Math.PI * 2 - 0.4);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(rx, eyeY - (lift - 3) * s, 3.6 * s, Math.PI + 0.4, Math.PI * 2 - 0.4);
    ctx.stroke();
  } else if (mood === 'curious') {
    drawFaceLine(ctx, lx - 3.5 * s, eyeY - 6 * s, lx + 3 * s, eyeY - 5.8 * s);
    drawFaceLine(ctx, rx - 3 * s, eyeY - 9.8 * s, rx + 3.8 * s, eyeY - 7.8 * s);
  } else if (mood === 'suspicious') {
    drawFaceLine(ctx, lx - 3.8 * s, eyeY - 4.6 * s, lx + 3.2 * s, eyeY - 4.6 * s);
    drawFaceLine(ctx, rx - 3 * s, eyeY - 7.8 * s, rx + 3.8 * s, eyeY - 5.6 * s);
  } else if (mood === 'focused') {
    drawFaceLine(ctx, lx - 3.5 * s, eyeY - 6.4 * s, lx + 3 * s, eyeY - 5.4 * s);
    drawFaceLine(ctx, rx + 3.5 * s, eyeY - 6.4 * s, rx - 3 * s, eyeY - 5.4 * s);
  } else if (mood === 'proud') {
    drawFaceLine(ctx, lx - 3.6 * s, eyeY - 7.2 * s, lx + 3.2 * s, eyeY - 7.8 * s);
    drawFaceLine(ctx, rx - 3.2 * s, eyeY - 7.8 * s, rx + 3.6 * s, eyeY - 7.2 * s);
  }

  // Sweat drop for worried / scared
  if (mood === 'worried' || mood === 'scared') {
    ctx.save();
    ctx.fillStyle = '#38BDF8';
    const sy = -11 * s + Math.sin(timeSec * 4) * 1.2 * s;
    const sx = -dir * 14 * s;
    ctx.beginPath();
    ctx.moveTo(sx, sy - 4 * s);
    ctx.quadraticCurveTo(sx + 3.2 * s, sy + 1 * s, sx, sy + 3.2 * s);
    ctx.quadraticCurveTo(sx - 3.2 * s, sy + 1 * s, sx, sy - 4 * s);
    ctx.fill();
    ctx.restore();
  }

  // Gentle floating mini heart accent for loving
  if (mood === 'loving') {
    ctx.save();
    const hx = dir * 22 * s;
    const hy = -22 * s + Math.sin(timeSec * 2.5) * 2.5 * s;
    const hs = 4.2 * s;
    ctx.fillStyle = accent === '#000000' ? '#F43F5E' : '#F43F5E';
    ctx.beginPath();
    ctx.moveTo(hx, hy + hs * 0.6);
    ctx.bezierCurveTo(hx - hs * 1.4, hy - hs * 0.6, hx - hs * 0.6, hy - hs * 1.6, hx, hy - hs * 0.5);
    ctx.bezierCurveTo(hx + hs * 0.6, hy - hs * 1.6, hx + hs * 1.4, hy - hs * 0.6, hx, hy + hs * 0.6);
    ctx.fill();
    ctx.restore();
  }

  // ---- MOUTH / LIP-SYNC ----
  const mY = 8.5 * s;
  ctx.strokeStyle = stroke;
  ctx.fillStyle = stroke;
  const talkOpen = speaking ? Math.abs(Math.sin(timeSec * 10.5)) * 4.2 * s : 0;

  if (speaking && talkOpen > 1.3 * s) {
    ctx.beginPath();
    if (mood === 'sad' || mood === 'crying' || mood === 'worried' || mood === 'angry') {
      // Speaking in a somber/tense arc instead of a happy open oval
      ctx.ellipse(ox, mY + 1 * s, 4.6 * s, talkOpen * 0.72, 0, 0, Math.PI * 2);
    } else {
      ctx.ellipse(ox, mY, 4.8 * s, talkOpen * 0.85, 0, 0, Math.PI * 2);
    }
    ctx.fill();
  } else if (mood === 'happy' || mood === 'excited' || mood === 'loving') {
    ctx.beginPath();
    const smileR = mood === 'excited' ? 7.2 : 6.0;
    ctx.arc(ox, mY - 3.2 * s, smileR * s, 0.25, Math.PI - 0.25);
    ctx.stroke();
  } else if (mood === 'calm' || mood === 'grateful') {
    ctx.beginPath();
    ctx.arc(ox, mY - 5 * s, 6.2 * s, 0.6, Math.PI - 0.6);
    ctx.stroke();
  } else if (mood === 'proud') {
    ctx.beginPath();
    ctx.moveTo(ox - 4.5 * s, mY + 0.5 * s);
    ctx.quadraticCurveTo(ox + 1.5 * s, mY + 3.2 * s, ox + 5.5 * s, mY - 2.2 * s);
    ctx.stroke();
  } else if (mood === 'sad' || mood === 'crying') {
    ctx.beginPath();
    ctx.arc(ox, mY + 7.2 * s, (mood === 'crying' ? 6.6 : 5.6) * s, Math.PI + 0.35, Math.PI * 2 - 0.35);
    ctx.stroke();
  } else if (mood === 'worried' || mood === 'scared') {
    // Trembling wavy mouth
    ctx.beginPath();
    const jitter = mood === 'scared' ? Math.sin(timeSec * 16) * 0.8 * s : 0;
    ctx.moveTo(ox - 5.5 * s, mY + 1 * s + jitter);
    ctx.quadraticCurveTo(ox - 2.5 * s, mY - 1.8 * s, ox, mY + 1 * s - jitter);
    ctx.quadraticCurveTo(ox + 2.5 * s, mY + 3.2 * s, ox + 5.5 * s, mY + 0.5 * s + jitter);
    ctx.stroke();
  } else if (mood === 'shocked') {
    ctx.beginPath();
    ctx.ellipse(ox, mY + 1 * s, 3.8 * s, 5.2 * s, 0, 0, Math.PI * 2);
    ctx.stroke();
  } else if (mood === 'angry' || mood === 'urgent') {
    ctx.beginPath();
    ctx.arc(ox, mY + 6.5 * s, 5.5 * s, Math.PI + 0.3, Math.PI * 2 - 0.3);
    ctx.stroke();
  } else if (mood === 'curious') {
    ctx.beginPath();
    ctx.arc(ox + dir * 1.5 * s, mY + 0.5 * s, 2.2 * s, 0, Math.PI * 2);
    ctx.stroke();
  } else if (mood === 'determined' || mood === 'focused' || mood === 'suspicious') {
    drawFaceLine(ctx, ox - 5 * s, mY + 0.4 * s, ox + 5 * s, mY - (mood === 'suspicious' ? 1.2 * s : 0));
  } else {
    drawFaceLine(ctx, ox - 4.8 * s, mY, ox + 4.8 * s, mY);
  }
}
