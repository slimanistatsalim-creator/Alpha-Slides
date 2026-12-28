/**
 * Rich catalog of Arabic dialects (with dedicated Algerian regional varieties)
 * and expressive voice emotions / dramatic situations for storytelling TTS.
 *
 * Shared cleanly between browser UI and server-side Express routes.
 */

export type ArabicDialectId =
  // Standard
  | 'msa'
  | 'msa_classical'
  // Algerian regional varieties (الجزائرية)
  | 'dz_algiers'
  | 'dz_oran'
  | 'dz_constantine'
  | 'dz_sahara'
  | 'dz_kabyle_fr'
  // Maghreb
  | 'ma_darija'
  | 'tn_derja'
  | 'ly_libyan'
  // Egypt & Levant
  | 'eg_cairo'
  | 'eg_saidi'
  | 'sy_damascus'
  | 'lb_beirut'
  | 'jo_amman'
  | 'ps_palestinian'
  // Gulf, Iraq, Yemen, Sudan
  | 'sa_najdi'
  | 'sa_hijazi'
  | 'ae_emirati'
  | 'kw_kuwaiti'
  | 'iq_baghdadi'
  | 'ye_yemeni'
  | 'sd_sudanese';

export type ArabicDialectGroup = 'algerian' | 'standard' | 'maghreb' | 'egypt_levant' | 'gulf_iraq';

export interface ArabicDialectMeta {
  id: ArabicDialectId;
  group: ArabicDialectGroup;
  labelAr: string;
  labelEn: string;
  bcp47: string;
  edgeFemale: string;
  edgeMale: string;
  /** Instruction for Gemini TTS pronunciation, accent, rhythm, and melody */
  ttsDirective: string;
  /** Instruction for Gemini story writer to write natural dialogue/narration in this dialect */
  writerDirective: string;
  /** Authentic short sample phrase for voice testing */
  sampleAr: string;
}

export const ARABIC_DIALECT_GROUPS: Array<{ id: ArabicDialectGroup; labelAr: string; labelEn: string }> = [
  { id: 'algerian', labelAr: 'اللهجات الجزائرية (DZ)', labelEn: 'Algerian Dialects (DZ)' },
  { id: 'standard', labelAr: 'العربية الفصحى', labelEn: 'Modern & Classical Standard' },
  { id: 'maghreb', labelAr: 'المغاربية', labelEn: 'Maghreb' },
  { id: 'egypt_levant', labelAr: 'المصرية والشامية', labelEn: 'Egypt & Levant' },
  { id: 'gulf_iraq', labelAr: 'الخليجية والعراقية واليمنية والسودانية', labelEn: 'Gulf, Iraq, Yemen & Sudan' },
];

export const ARABIC_DIALECTS: ArabicDialectMeta[] = [
  // ---- ALGERIAN REGIONAL VARIETIES ----
  {
    id: 'dz_algiers',
    group: 'algerian',
    labelAr: 'الجزائرية العاصمية (الدارجة — العاصمة)',
    labelEn: 'Algerian — Algiers (Darja)',
    bcp47: 'ar-DZ',
    edgeFemale: 'ar-DZ-AminaNeural - ar-DZ (Female)',
    edgeMale: 'ar-DZ-IsmaelNeural - ar-DZ (Male)',
    ttsDirective:
      'a real native human speaker from Algiers, Algeria speaking natural Algiers Darja (العاصمية): warm intimate neighborhood storytelling cadence, fluid consonant clusters, authentic Maghrebi elided short vowels, natural melody on words like واش، راك، بصح، دروك، مليح، بزاف، دير، كاش، تاع، بلي، and natural ma-...-sh negation stress. Pronounce Arabic throat letters (ع، ح، خ، غ، ق) authentically without reading like stiff news anchor Arabic or rushing syllables evenly',
    writerDirective:
      'Write ALL spoken narration, subtitles, and speech bubbles in PURE, natural, lived-in Algiers Algerian Darja (الدارجة العاصمية الأصيلة) as a gifted Algerian storyteller talks to close friends over coffee. NEVER mix stiff textbook MSA grammar or literal translations into Darja sentences. Use authentic natural syntax, connectors, and expressions such as: واش راك، يا خويا/خاوتي، والله غير، بصح، بزاف، دروك، شوف، غير بشوية، تاع، بلي، ماكانش، واش صرا، كاش، هايل، الحمد لله، زعما، من قلب القلب. Add light tashkeel only where needed to prevent misreading ambiguous Algerian words (like دَرْوَك، بَلِّي، قَالّو). Vary sentence length with rhetorical questions, warm pauses (...), and human feeling so it flows like real speech, NOT a robot.',
    sampleAr: 'وَاللَّه يا خاوتي... كاين حكايات كي تسمعهم، تسكت وتخمم بزاف! اليوم راح نحكيلكم قِصّة من قلب العاصمة، بصح فيها عبرة تمسّ القلب... تبعوها معايا بشوية.',
  },
  {
    id: 'dz_oran',
    group: 'algerian',
    labelAr: 'الجزائرية الوهرانية / الغرب (وهران، تلمسان)',
    labelEn: 'Algerian — Oran / West',
    bcp47: 'ar-DZ',
    edgeFemale: 'ar-DZ-AminaNeural - ar-DZ (Female)',
    edgeMale: 'ar-DZ-IsmaelNeural - ar-DZ (Male)',
    ttsDirective:
      'a real native human speaker from Oran / Western Algeria (الوهرانية): warm, buoyant, expressive western Algerian cadence typical of Oran and Tlemcen, natural melodic lift at phrase starts and gentle settled cadence at endings, soft authentic flow on كي راك، غايا، صاحبي، بزاف، دروك، شوف، والو، واه، معليش. Sound genuinely human and heartfelt, never stiff or mechanical',
    writerDirective:
      'Write ALL spoken narration, subtitles, and speech bubbles in PURE, warm, expressive Western Algerian Orani dialect (الوهرانية الأصيلة: وهران/تلمسان/سيدي بلعباس). NEVER blend in formal MSA newsroom phrasing. Use authentic everyday rhythm and idioms such as: كي راكم، غايا، صاحبي، خويا، واه، والو، معليش، راه، راهي، بزاف، دروك، شوف، عاقل، شابّ، نبغي، غير بالعقل، تاع الصح. Use natural storytelling pauses (...), rhetorical questions, and heartfelt warmth.',
    sampleAr: 'كي راكم صحابي... إن شاء الله تكونو غايا! شوف، عندي ليكم اليوم حكاية شابّة بزاف من وهران، تاع الصح تمسّ الروح... غير اسمعوها بالعقل!',
  },
  {
    id: 'dz_constantine',
    group: 'algerian',
    labelAr: 'الجزائرية القسنطينية / الشرق (قسنطينة، عنابة، سطيف)',
    labelEn: 'Algerian — Constantine / East',
    bcp47: 'ar-DZ',
    edgeFemale: 'ar-DZ-AminaNeural - ar-DZ (Female)',
    edgeMale: 'ar-DZ-IsmaelNeural - ar-DZ (Male)',
    ttsDirective:
      'a real native human speaker from Constantine / Eastern Algeria (القسنطينية): dignified, melodic, soulful eastern Algerian storytelling rhythm typical of Constantine, Annaba, and Setif, crisp warm consonants and graceful emphatic phrasing on واش راك، باهي، أرواح، ماكانش، يسلمك، يعطيك الصحة، درك، بالصح. Speak with lived-in humanity and measured breathing pauses',
    writerDirective:
      'Write ALL spoken narration, subtitles, and speech bubbles in PURE, dignified, soulful Eastern Algerian dialect (الشرق الجزائري: قسنطينة/عنابة/سطيف). Avoid formal textbook MSA constructions. Use authentic expressions such as: واش راك، باهي، أرواح، ماكانش، يسلمك، يعطيك الصحة، درك، بالصح، يا خويا، مليحة بزاف، حاجة كبيرة، يرحم والديك. Weave gentle wisdom, natural questions, and unhurried breathing pauses (...).',
    sampleAr: 'واش راكم يا جماعة... أرواحو نقعدو شوية ونحكيلكم حكاية باهية ومؤثرة بزاف. كل كلمة فيها عندها معنى... وحكمة تعيش معاك طول العمر.',
  },
  {
    id: 'dz_sahara',
    group: 'algerian',
    labelAr: 'الجزائرية الصحراوية / الجنوب (غرداية، بسكرة، ورقلة، تمنراست)',
    labelEn: 'Algerian — Sahara / South',
    bcp47: 'ar-DZ',
    edgeFemale: 'ar-DZ-AminaNeural - ar-DZ (Female)',
    edgeMale: 'ar-DZ-IsmaelNeural - ar-DZ (Male)',
    ttsDirective:
      'a real native elder/storyteller from Southern Algeria (الصحراوية الجزائرية): exceptionally warm, serene, unhurried desert storytelling voice with clear resonant Bedouin-Maghrebi cadence, authentic throat and emphatic consonants (ق/g, ص, ض, ط), long peaceful pauses between thoughts, deep soulful sincerity',
    writerDirective:
      'Write ALL spoken narration, subtitles, and speech bubbles in PURE, poetic, warm Southern Algerian Saharan Arabic (الصحراوية: بسكرة، غرداية، ورقلة، تمنراست، أدرار، الوادي). Keep the phrasing dignified, grounded, and rich with desert wisdom and natural proverbs, using expressions like: لاباس عليكم، زين، هاكا، شحال، يا خويا، الدنيا، بالصبر، نرويلكم، ربي يحفظكم، اللي فات مات. Let every sentence breathe like a calm evening tale around warm firelight.',
    sampleAr: 'لاباس عليكم يا خوتي... اسمعو مني هاد الحكاية الزينة من قلب الصحراء. الدنيا يا خويا... بالصبر والحكمة، كلّ عسير يرجع يسير.',
  },
  {
    id: 'dz_kabyle_fr',
    group: 'algerian',
    labelAr: 'الجزائرية اليومية العصرية (شبابية بلمسات خفيفة)',
    labelEn: 'Algerian — Modern Urban Youth',
    bcp47: 'ar-DZ',
    edgeFemale: 'ar-DZ-AminaNeural - ar-DZ (Female)',
    edgeMale: 'ar-DZ-IsmaelNeural - ar-DZ (Male)',
    ttsDirective:
      'a real young adult Algerian speaking casual modern urban Algerian Arabic: relaxed, conversational, relatable everyday pace like a great Algerian YouTuber/podcaster talking straight to a friend, effortless flow with light everyday expressions, subtle smiles and genuine thoughtful pauses — zero newsreader stiffness',
    writerDirective:
      'Write in natural, conversational modern urban Algerian Arabic (دارجة شبابية معاصرة طبيعية) spoken like a charismatic Algerian creator talking directly to the viewer. Keep everything in smooth Arabic script so TTS pronounces it cleanly (avoid raw Latin acronyms). Use natural everyday connectors like: زعما، بالاك، ديجا، نورمال، كوراج، بصح، بصراحة، تخيّل معايا، على بالك، الحاجة اللي تهم.',
    sampleAr: 'بصراحة يا خاوتي... ساعات تصرالك حاجة تبانلك صعيبة بزاف، بصح كي ترجع خطوة لورا... تفهم بلي كانت درس غالي يعاونك تكمل لقدام.',
  },

  // ---- STANDARD ARABIC ----
  {
    id: 'msa',
    group: 'standard',
    labelAr: 'العربية الفصحى المعاصرة (سرد احترافي)',
    labelEn: 'Modern Standard Arabic (MSA)',
    bcp47: 'ar-SA',
    edgeFemale: 'ar-SA-ZariyahNeural - ar-SA (Female)',
    edgeMale: 'ar-SA-HamedNeural - ar-SA (Male)',
    ttsDirective:
      'a master lively human Arab voiceover narrator (not a sleepy reader or robot) speaking vibrant, expressive Modern Standard Arabic (الفصحى البليغة الحيّة): articulate every Arabic phoneme and EVERY written grammatical i\'rab ending (الضمة، الفتحة، الكسرة، التنوين، الشدّة) crisply inside connected speech, pause with gentle sukoon (الوقف بالسكون) ONLY at commas and sentence ends, and radiate bright engaging human energy with natural breathing',
    writerDirective:
      'Write in deeply eloquent, lively, vivid Modern Standard Arabic (عربية فصحى بليغة وحيوية عالية الطاقة) worthy of a flagship Arab documentary narrator. Use rich rhetoric (بلاغة عربية أصيلة): vivid imagery, rhythmic cadence, contrast (طباق), rhetorical questions, and heartfelt energy. Add FULL ACCURATE GRAMMATICAL I\'RAB (تشكيل إعرابي كامل ودقيق لأواخر الكلمات: رفع الفاعل والمبتدأ والخبر، نصب المفعول واسم إنّ، جرّ المجرور والمضاف إليه، والشدّات والتنوين) so every word is pronounced with spotless Arabic grammar, keeping natural pauses with (،) and (...).',
    sampleAr: 'فِي لَحْظَةٍ مُشْرِقَةٍ مِنْ ذَٰلِكَ الصَّبَاحِ... انْطَلَقَتِ الرِّحْلَةُ الكُبْرَى، وَلَمْ يَكُنِ الأَمْرُ مُجَرَّدَ حُلُمٍ، بَلْ كَانَ وَعْدًا صَادِقًا يَصْنَعُ الفَارِقَ!',
  },
  {
    id: 'msa_classical',
    group: 'standard',
    labelAr: 'الفصحى التراثية الكلاسيكية (قصص تاريخية وأدبية)',
    labelEn: 'Classical Literary Arabic',
    bcp47: 'ar-SA',
    edgeFemale: 'ar-SA-ZariyahNeural - ar-SA (Female)',
    edgeMale: 'ar-SA-HamedNeural - ar-SA (Male)',
    ttsDirective:
      'a deeply resonant, vibrant Classical Arabic literary storyteller (حكواتي عربي فصيح متمكن وحيوي): majestic mastery of Classical Arabic pronunciation, STRICT preservation of EVERY written i\'rab vowel ending (حركات الإعراب) inside connected phrases, graceful sukoon rests at clause endings, energetic dynamic breath support, poignant cadence, timeless human gravitas — zero monotone',
    writerDirective:
      'Write in soaring, immaculate, vibrant Classical Literary Arabic (فصحى أدبية تراثية جزلة اللفظ رفيعة البلاغة وحيّة الإلقاء) inspired by great Arab prose masters. Employ authentic eloquence: strong idiomatic verbs, noble imagery, balanced cadence, meaningful repetition (توكيد), poetic aphorisms, and FULL ACCURATE GRAMMATICAL I\'RAB (تشكيل إعرابي كامل ودقيق لأواخر الكلمات والأفعال والشدّات والتنوين) so TTS articulates every syllable and case ending flawlessly. Use (...) for dramatic silences.',
    sampleAr: 'يُحْكَى أَنَّ حَكِيمًا وَقَفَ عِنْدَ بَوَّابَةِ المَدِينَةِ وَقْتَ الغُرُوبِ... يَتَأَمَّلُ مَسَارَ الأَيَّامِ بِعَيْنٍ مُطْمَئِنَّةٍ وَقَلْبٍ نَابِضٍ، ثُمَّ قَالَ: لَا يُضِيعُ اللَّهُ خُطْوَةً سُعِيَتْ بِالصِّدْقِ.',
  },

  // ---- MAGHREB ----
  {
    id: 'ma_darija',
    group: 'maghreb',
    labelAr: 'المغربية (الدارجة المغربية)',
    labelEn: 'Moroccan (Darija)',
    bcp47: 'ar-MA',
    edgeFemale: 'ar-MA-MounaNeural - ar-MA (Female)',
    edgeMale: 'ar-MA-JamalNeural - ar-MA (Male)',
    ttsDirective: 'a real native Moroccan storyteller speaking authentic Moroccan Darija (الدارجة المغربية): lively melodic cadence, natural vowel reductions, crisp authentic consonants, warm human charm and expressive pacing — never stiff or robotic',
    writerDirective: 'Write in PURE, authentic, vivid Moroccan Darija (الدارجة المغربية الأصيلة) using natural everyday syntax and warmth (كيداير، مزيان، دابا، بزاف، واخا، غادي، حيت، شوية، آش هاد الشي، تبارك الله، بيني وبينك). NEVER mix formal textbook MSA grammar into Darija; include natural pauses (...) and heartfelt storytelling rhythm.',
    sampleAr: 'كيدايرين الخوت... والله إلا عندي ليكم اليوم واحد القصة واعرة بزاف، ماشي غير حكاية... فيها عبرة كتحل العينين وكتهز القلب.',
  },
  {
    id: 'tn_derja',
    group: 'maghreb',
    labelAr: 'التونسية (الدارجة التونسية)',
    labelEn: 'Tunisian (Derja)',
    bcp47: 'ar-TN',
    edgeFemale: 'ar-TN-ReemNeural - ar-TN (Female)',
    edgeMale: 'ar-TN-HediNeural - ar-TN (Male)',
    ttsDirective: 'a real native Tunisian storyteller speaking authentic Tunisian Derja (التونسية): musical expressive intonation, soft crisp consonants, warm inviting rhythm, natural human pauses and genuine emotional warmth',
    writerDirective: 'Write in PURE, natural Tunisian Derja (الدارجة التونسية الأصيلة) with authentic everyday expressions (شنوة أحوالك، باهي، برشا، توا، يعيشك، متاع، خاطر، فما، ملا، ريت). Keep it vivid, warm, and genuinely spoken without textbook stiffness.',
    sampleAr: 'أهلاً بيكم، شنوة أحوالكم... اليوم باش نحكيلكم حكاية باهية برشا، أما فيها لحظة تخليك تسكت وتتأثر من قلبك.',
  },
  {
    id: 'ly_libyan',
    group: 'maghreb',
    labelAr: 'الليبية',
    labelEn: 'Libyan Arabic',
    bcp47: 'ar-LY',
    edgeFemale: 'ar-LY-ImanNeural - ar-LY (Female)',
    edgeMale: 'ar-LY-OmarNeural - ar-LY (Male)',
    ttsDirective: 'a real native Libyan storyteller speaking authentic Libyan Arabic: warm, steady, grounded North African cadence typical of Tripoli and Benghazi, natural authentic pronunciation and unhurried human pacing',
    writerDirective: 'Write in PURE, authentic Libyan Arabic using natural everyday warmth and phrasing (شن حالك، باهي، هلبة، توا، صحيت، هكي، قاعد، راهو، يا خوي). No stiff MSA hybrid wording.',
    sampleAr: 'شن حالكم يا جماعة الخير... اليوم بنحكيلكم قصة جميلة هلبة، فيها حكمة وموقف ما يتنساش بالكل.',
  },

  // ---- EGYPT & LEVANT ----
  {
    id: 'eg_cairo',
    group: 'egypt_levant',
    labelAr: 'المصرية (القاهرية)',
    labelEn: 'Egyptian (Cairene)',
    bcp47: 'ar-EG',
    edgeFemale: 'ar-EG-SalmaNeural - ar-EG (Female)',
    edgeMale: 'ar-EG-ShakirNeural - ar-EG (Male)',
    ttsDirective: 'a charismatic real native Egyptian storyteller speaking authentic Cairene Arabic (المصرية القاهرية): unmistakable hard G (ج), smooth soft hamza for ق where natural, warm theatrical storytelling charm, spontaneous smiles, rhythmic human pauses and zero robotic flatness',
    writerDirective: 'Write in PURE, vivid, charismatic Cairene Egyptian Arabic (المصرية القاهرية الأصيلة) as a beloved Egyptian storyteller speaks: إزيكم، كده، أوي، عشان، أصل، دلوقتي، تخيّل، يا سيدي، بس الحقيقة. Never mix formal MSA into spoken Egyptian; use lively timing and expressive pauses (...).',
    sampleAr: 'إزيكم يا جماعة... استنّوا بس، النهاردة هحكيلكم حكاية حلوة أوي، بس فيها لحظة هتوقف الزمن وتلمس قلبكم بجد!',
  },
  {
    id: 'eg_saidi',
    group: 'egypt_levant',
    labelAr: 'المصرية الصعيدية (جنوب مصر)',
    labelEn: 'Egyptian (Saidi / Upper Egypt)',
    bcp47: 'ar-EG',
    edgeFemale: 'ar-EG-SalmaNeural - ar-EG (Female)',
    edgeMale: 'ar-EG-ShakirNeural - ar-EG (Male)',
    ttsDirective: 'a real native Upper Egyptian Saidi storyteller (الصعيدية): deep, warm, noble, resonant storytelling voice with grounded dignified cadence, authentic southern Egyptian consonants and unhurried heartfelt pauses',
    writerDirective: 'Write in PURE, respectful, authentic Upper Egyptian Saidi Arabic (الصعيدية الأصيلة): كيفكم، يا ولد عمي، زين، عاد، بجد، واصل، حديت، مليح. Avoid stiff MSA hybrids; use noble proverbs and natural pauses (...).',
    sampleAr: 'كيفكم يا أهلي وناسي... اسمعوا مني الحديت ده زين، فيه رجولة وأصل وكلمة حق تفضل في القلب.',
  },
  {
    id: 'sy_damascus',
    group: 'egypt_levant',
    labelAr: 'السورية (الشامية)',
    labelEn: 'Syrian (Damascene)',
    bcp47: 'ar-SY',
    edgeFemale: 'ar-SY-AmanyNeural - ar-SY (Female)',
    edgeMale: 'ar-SY-LaithNeural - ar-SY (Male)',
    ttsDirective: 'a real native Damascene Syrian storyteller (الشامية الدمشقية): soft velvety melodic rise-and-fall, gentle elongated warm vowels, tender heartfelt charm and natural breathing pauses — never mechanical',
    writerDirective: 'Write in PURE, warm, lyrical Damascene Syrian Arabic (الشامية الأصيلة): كيفكن، هلأ، منيح، كتير، شو، مشان، هيك، يقبرني/يا روحي، تخيّل، والله. Avoid textbook MSA syntax; keep it musical and deeply human.',
    sampleAr: 'مرحبا يا جماعة، كيفكن... والله اليوم رح إحكيلكن قصة كتير حلوة ومؤثرة، من النوع يلي بيعلق بالقلب وما بينتسى.',
  },
  {
    id: 'lb_beirut',
    group: 'egypt_levant',
    labelAr: 'اللبنانية',
    labelEn: 'Lebanese Arabic',
    bcp47: 'ar-LB',
    edgeFemale: 'ar-LB-LaylaNeural - ar-LB (Female)',
    edgeMale: 'ar-LB-RamiNeural - ar-LB (Male)',
    ttsDirective: 'a real native Beirut Lebanese storyteller: musical, smooth, expressive warm intonation with soft natural phrasing, fluid relaxed rhythm and authentic warmth',
    writerDirective: 'Write in PURE, authentic Lebanese Arabic (اللبنانية الأصيلة): كيفكن، هلق، منيح، كتير، شو القصة، عن جد، يلا، يعني، كتير حلوة. Avoid stiff MSA phrasing; write with effortless conversational charm and pauses (...).',
    sampleAr: 'كيفكن جميعاً... عن جد اليوم عندي إلكن خبرية بتهزّ القلب وبتزرع فيكن أمل كبير، اسمعوها منيح.',
  },
  {
    id: 'jo_amman',
    group: 'egypt_levant',
    labelAr: 'الأردنية',
    labelEn: 'Jordanian Arabic',
    bcp47: 'ar-JO',
    edgeFemale: 'ar-JO-SanaNeural - ar-JO (Female)',
    edgeMale: 'ar-JO-TaimNeural - ar-JO (Male)',
    ttsDirective: 'a real native Jordanian storyteller: warm, steady, grounded Levantine delivery with authentic clear consonants, heartfelt sincerity and natural human cadence',
    writerDirective: 'Write in PURE, authentic Jordanian Arabic: كيفكم، هسا، مليح، كثير، عشانه، هيك، والله، يا زلمة، جد. Avoid dry MSA phrasing; sound genuine and relatable with gentle pauses (...).',
    sampleAr: 'كيفكم جميعاً... هسا بدي أحكيلكم قصة واقعية مؤثرة كثير، موقف واحد فيها غيّر حياة ناس بحالها.',
  },
  {
    id: 'ps_palestinian',
    group: 'egypt_levant',
    labelAr: 'الفلسطينية',
    labelEn: 'Palestinian Arabic',
    bcp47: 'ar-PS',
    edgeFemale: 'ar-JO-SanaNeural - ar-JO (Female)',
    edgeMale: 'ar-JO-TaimNeural - ar-JO (Male)',
    ttsDirective: 'a real native Palestinian storyteller: warm, dignified, deeply soulful Levantine cadence, tender breathing pauses and authentic emotional depth',
    writerDirective: 'Write in PURE, authentic Palestinian Arabic: كيفكم، هلقيت، منيح، كثير، عشان، يما، بالقلب، عن جد، يا سيدي. Keep it heartfelt, dignified, and genuinely spoken without textbook stiffness.',
    sampleAr: 'يسعد أوقاتكم جميعاً... هلقيت رح أحكيلكم حكاية من صميم القلب، كلها صبر وأمل وكرامة ما بتنكسر.',
  },

  // ---- GULF, IRAQ, YEMEN, SUDAN ----
  {
    id: 'sa_najdi',
    group: 'gulf_iraq',
    labelAr: 'السعودية (النجدية)',
    labelEn: 'Saudi — Najdi',
    bcp47: 'ar-SA',
    edgeFemale: 'ar-SA-ZariyahNeural - ar-SA (Female)',
    edgeMale: 'ar-SA-HamedNeural - ar-SA (Male)',
    ttsDirective: 'a real native Najdi Saudi storyteller (النجدية): confident, grounded, warm Arabian cadence with crisp authentic consonants, resonant majlis storytelling rhythm and calm sincere pauses',
    writerDirective: 'Write in PURE, authentic Najdi Saudi Arabic (النجدية الأصيلة): وش أخباركم، زين، مره، الحين، ترا، سالفة، يا طويل العمر، والله، صدق. Write like a warm majlis storyteller without stiff newsroom MSA.',
    sampleAr: 'يا هلا وغلا... اليوم بسولف لكم عن سالفة عظيمة، والله إنها تغيّر نظرتك لأشياء كثير... اسمعوها زين.',
  },
  {
    id: 'sa_hijazi',
    group: 'gulf_iraq',
    labelAr: 'السعودية (الحجازية)',
    labelEn: 'Saudi — Hijazi',
    bcp47: 'ar-SA',
    edgeFemale: 'ar-SA-ZariyahNeural - ar-SA (Female)',
    edgeMale: 'ar-SA-HamedNeural - ar-SA (Male)',
    ttsDirective: 'a real native Hijazi Saudi storyteller (الحجازية): warm, welcoming, smooth melodic western Arabian rhythm with soft effortless warmth and natural human pauses',
    writerDirective: 'Write in PURE, authentic Hijazi Saudi Arabic (الحجازية الأصيلة): إيش أخباركم، تمام، دحين، مره، طيب، عشان، يا سيدي، بصراحة. Keep it warm, smiling, and naturally spoken.',
    sampleAr: 'يا هلا وسهلا فيكم... دحين أحكيكم حكاية مره حلوة ومؤثرة، صارت في يوم ما يتنسي أبداً.',
  },
  {
    id: 'ae_emirati',
    group: 'gulf_iraq',
    labelAr: 'الإماراتية',
    labelEn: 'Emirati Arabic',
    bcp47: 'ar-AE',
    edgeFemale: 'ar-AE-FatimaNeural - ar-AE (Female)',
    edgeMale: 'ar-AE-HamdanNeural - ar-AE (Male)',
    ttsDirective: 'a real native Emirati Gulf storyteller (الإماراتية): polished, warm, refined Gulf cadence with gentle melodic emphasis and calm heartfelt presence',
    writerDirective: 'Write in PURE, authentic Emirati Gulf Arabic (الإماراتية الأصيلة): شحالكم، زين، وايد، الحين، فالك طيب، السالفة، يا خوي، الصدق. Avoid stiff MSA hybrids.',
    sampleAr: 'شحالكم يا جماعة الخير... اليوم بخبركم قصة وايد مؤثرة، فيها حكمة ورسالة جميلة تبقى بالخاطر.',
  },
  {
    id: 'kw_kuwaiti',
    group: 'gulf_iraq',
    labelAr: 'الكويتية',
    labelEn: 'Kuwaiti Arabic',
    bcp47: 'ar-KW',
    edgeFemale: 'ar-KW-NouraNeural - ar-KW (Female)',
    edgeMale: 'ar-KW-FahedNeural - ar-KW (Male)',
    ttsDirective: 'a real native Kuwaiti Gulf storyteller (الكويتية): lively, warm, charismatic conversational Gulf storytelling tone with authentic melodic lift and natural timing',
    writerDirective: 'Write in PURE, authentic Kuwaiti Arabic (الكويتية الأصيلة): شلونكم، خوش، وايد، الحين، صج، السالفة، عاد، يعني. Write warmly and spontaneously without formal stiffness.',
    sampleAr: 'شلونكم جميعاً... عندي لكم اليوم خوش قصة، صج فيها موقف إنساني رائع ومؤثر وايد!',
  },
  {
    id: 'iq_baghdadi',
    group: 'gulf_iraq',
    labelAr: 'العراقية (البغدادية)',
    labelEn: 'Iraqi (Baghdadi)',
    bcp47: 'ar-IQ',
    edgeFemale: 'ar-IQ-RanaNeural - ar-IQ (Female)',
    edgeMale: 'ar-IQ-BasselNeural - ar-IQ (Male)',
    ttsDirective: 'a real native Baghdadi Iraqi storyteller (البغدادية): deeply warm, poetic, soulful Mesopotamian storytelling rhythm with tender heartfelt inflection and authentic Iraqi consonants (چ/گ naturally)',
    writerDirective: 'Write in PURE, poetic, warm Baghdadi Iraqi Arabic (البغدادية الأصيلة): شلونكم، زين، هواية، هسه، عيني، لعد، شغلة، فد، والله، يا قلبي. Avoid stiff MSA hybrids; let the warmth and poetry flow naturally.',
    sampleAr: 'شلونكم حبايبي... اليوم راح أحجيلكم قصة حلوة هواية، بيها مواقف تبقى محفورة بالقلب طول العمر.',
  },
  {
    id: 'ye_yemeni',
    group: 'gulf_iraq',
    labelAr: 'اليمنية',
    labelEn: 'Yemeni Arabic',
    bcp47: 'ar-YE',
    edgeFemale: 'ar-YE-MaryamNeural - ar-YE (Female)',
    edgeMale: 'ar-YE-SalehNeural - ar-YE (Male)',
    ttsDirective: 'a real native Yemeni storyteller: rich, warm, dignified, lyrical traditional storytelling voice with clear authentic Arabic consonants and soulful unhurried pauses',
    writerDirective: 'Write in PURE, warm, authentic Yemeni Arabic: كيف حالكم، مليح، قوي، ذحين، سالفة طيبة، يا خوي، ما شاء الله. Rich with sincerity and timeless wisdom.',
    sampleAr: 'كيف حالكم يا إخوتي... اليوم بانرويلكم قصة طيبة قوي، فيها حكمة وأخلاق وأصالة تشرّف القلب.',
  },
  {
    id: 'sd_sudanese',
    group: 'gulf_iraq',
    labelAr: 'السودانية',
    labelEn: 'Sudanese Arabic',
    bcp47: 'ar-SD',
    edgeFemale: 'ar-SD-ReemNeural - ar-SD (Female)',
    edgeMale: 'ar-SD-HasanNeural - ar-SD (Male)',
    ttsDirective: 'a real native Sudanese storyteller (السودانية): exceptionally warm, gentle, dignified, calm melodic storytelling cadence full of genuine human kindness and unhurried breathing pauses',
    writerDirective: 'Write in PURE, warm, authentic Sudanese Arabic (السودانية الأصيلة): كيفنكم، تمام، شديد، هسي، يا زول، حكاية سمحة، والله، ما قصّرت. Warm, gentle, sincere, zero stiffness.',
    sampleAr: 'كيفنكم يا ناس الخير... اليوم بحكي ليكم قصة سمحة شديد، فيها محبة وكرم وطيبة قلب نادرة.',
  },
];

export const VALID_ARABIC_DIALECT_IDS = new Set<ArabicDialectId>(ARABIC_DIALECTS.map((d) => d.id));

export function getArabicDialectMeta(id?: string | null): ArabicDialectMeta {
  return ARABIC_DIALECTS.find((d) => d.id === id) || ARABIC_DIALECTS.find((d) => d.id === 'msa')!;
}

// ============================================================================
// EXPRESSIVE VOICE EMOTIONS & DRAMATIC SITUATIONS
// ============================================================================
export type VoiceEmotionId =
  | 'auto'
  | 'storyteller_warm'
  | 'sad_emotional'
  | 'crying_broken'
  | 'scared_tense'
  | 'angry_intense'
  | 'shocked_gasp'
  | 'happy_joyful'
  | 'excited_epic'
  | 'suspense_whisper'
  | 'praying_reverent'
  | 'comforting_tender'
  | 'determined_heroic'
  | 'worried_anxious'
  | 'curious_intrigued'
  | 'proud_dignified'
  | 'comedy_sarcastic'
  | 'tired_exhausted'
  | 'news_anchor'
  | 'field_reporter'
  | 'interview_host'
  | 'press_conference'
  | 'breaking_urgent'
  | 'natgeo_abudhabi_doc'
  | 'natgeo_america_doc'
  | 'aljazeera_news'
  | 'aljazeera_doc'
  | 'bbc_news';

export interface VoiceEmotionMeta {
  id: VoiceEmotionId;
  labelAr: string;
  labelEn: string;
  /** Detailed vocal acting & prosody direction sent to Gemini TTS speech_metadata.style */
  actingDirective: string;
}

export const VOICE_EMOTION_OPTIONS: VoiceEmotionMeta[] = [
  {
    id: 'auto',
    labelAr: 'تلقائي ذكي (يتغير حسب مشاعر وموقف كل مشهد)',
    labelEn: 'Auto (Adapts to each scene emotion & situation)',
    actingDirective: '',
  },
  {
    id: 'storyteller_warm',
    labelAr: 'راوٍ دافئ ومشوّق',
    labelEn: 'Warm Storyteller',
    actingDirective:
      'warm, captivating master storyteller with rich human resonance, natural breathing pauses, and engaging vocal melody',
  },
  {
    id: 'sad_emotional',
    labelAr: 'حزين ومؤثر',
    labelEn: 'Sad & Heartfelt',
    actingDirective:
      'deeply sorrowful, poignant, quiet voice heavy with emotion, slower tempo, soft sighing breaths, and tender mournful pauses',
  },
  {
    id: 'crying_broken',
    labelAr: 'باكي ومتأثر بشدة',
    labelEn: 'Tearful & Broken',
    actingDirective:
      'trembling, choked-up, tearful voice on the verge of crying, fragile soft volume, emotional hesitation and heavy grieving pauses',
  },
  {
    id: 'scared_tense',
    labelAr: 'خائف ومتوتر (همس وجزع)',
    labelEn: 'Scared & Tense',
    actingDirective:
      'frightened, hushed, trembling voice full of dread and urgency, slightly breathless rushed phrases interrupted by tense silences',
  },
  {
    id: 'angry_intense',
    labelAr: 'غاضب وحازم',
    labelEn: 'Angry & Intense',
    actingDirective:
      'firm, intense, sharp angry delivery with clenched energy, forceful emphasis on key words, tense dramatic cadence',
  },
  {
    id: 'shocked_gasp',
    labelAr: 'مصدوم ومذهول',
    labelEn: 'Shocked & Stunned',
    actingDirective:
      'stunned, breathless disbelief with sharp sudden pauses, rising surprised intonation, stunned stillness right after key revelations',
  },
  {
    id: 'happy_joyful',
    labelAr: 'سعيد ومبتسم',
    labelEn: 'Happy & Smiling',
    actingDirective:
      'genuinely smiling, warm joyful voice filled with sunlit happiness, relaxed buoyant melody, crisp lively delivery',
  },
  {
    id: 'excited_epic',
    labelAr: 'متحمس وملحمي',
    labelEn: 'Excited & Epic',
    actingDirective:
      'thrilling, high-energy dramatic storytelling with rising crescendo, vivid exhilaration, and powerful inspiring momentum',
  },
  {
    id: 'suspense_whisper',
    labelAr: 'غموض وتشويق (نبرة منخفضة)',
    labelEn: 'Suspenseful Whisper',
    actingDirective:
      'intimate, low, mysterious hushed tone building creeping suspense, deliberate dramatic pauses before every reveal',
  },
  {
    id: 'praying_reverent',
    labelAr: 'خاشع / دعاء وتأمل روحي',
    labelEn: 'Reverent & Prayerful',
    actingDirective:
      'deeply serene, humble, reverent spiritual tone full of peace and devotion, slow gentle rhythm with respectful quiet pauses',
  },
  {
    id: 'comforting_tender',
    labelAr: 'مواساة وحنان ودفء عائلي',
    labelEn: 'Comforting & Tender',
    actingDirective:
      'exceptionally gentle, compassionate, reassuring voice wrapping the listener in warmth and kindness, soft unhurried pacing',
  },
  {
    id: 'determined_heroic',
    labelAr: 'عزم وشجاعة وإصرار',
    labelEn: 'Determined & Heroic',
    actingDirective:
      'steady, courageous, resolute voice radiating unwavering willpower, grounded rhythmic strength, heroic rising conviction',
  },
  {
    id: 'worried_anxious',
    labelAr: 'قلق وحذر',
    labelEn: 'Worried & Anxious',
    actingDirective:
      'uneasy, concerned, carefully hesitant tone with subtle vocal tension, slightly quickened phrases conveying worry',
  },
  {
    id: 'curious_intrigued',
    labelAr: 'فضولي ومتسائل',
    labelEn: 'Curious & Intrigued',
    actingDirective:
      'intrigued, thoughtful, inquisitive voice leaning forward into a mystery, playful upward inflection on questions',
  },
  {
    id: 'proud_dignified',
    labelAr: 'فخور ووقور',
    labelEn: 'Proud & Dignified',
    actingDirective:
      'noble, poised, proud tone radiating earned confidence and quiet warmth, measured authoritative articulation',
  },
  {
    id: 'comedy_sarcastic',
    labelAr: 'كوميدي خفيف وساخر',
    labelEn: 'Playful / Light Comedy',
    actingDirective:
      'witty, amused, warm comedic storyteller with crisp punchline timing, expressive eyebrow-raised intonation, playful lightness',
  },
  {
    id: 'tired_exhausted',
    labelAr: 'متعب ومرهق',
    labelEn: 'Tired & Weary',
    actingDirective:
      'weary, low-energy exhausted voice speaking softly and slowly, heavy tired pauses and gentle exhalations',
  },
  {
    id: 'news_anchor',
    labelAr: 'مذيع نشرة أخبار (رصين وواضح)',
    labelEn: 'News Anchor (Poised Broadcast)',
    actingDirective:
      'authoritative yet deeply warm flagship TV news anchor delivering headlines with impeccable broadcast clarity, balanced rhythm, grounded gravitas, and crisp natural clause pauses — human journalism, never stiff robotic reading',
  },
  {
    id: 'field_reporter',
    labelAr: 'مراسل ميداني مباشر (حيوي وواقعي)',
    labelEn: 'Field Reporter (Live On-Location)',
    actingDirective:
      'engaging live on-location TV correspondent reporting smoothly from the scene with observant immediacy, authentic human breath pauses, crisp enunciation, and vivid eyewitness presence',
  },
  {
    id: 'interview_host',
    labelAr: 'محاور صحفي (حواري متفاعل)',
    labelEn: 'Journalist Interview Host',
    actingDirective:
      'thoughtful, sharp, empathetic broadcast journalist conducting a compelling interview with attentive conversational warmth, natural inquisitive inflection, and smooth unhurried cadence',
  },
  {
    id: 'press_conference',
    labelAr: 'مؤتمر صحفي (رسمي ودبلوماسي)',
    labelEn: 'Press Conference Podium',
    actingDirective:
      'composed, dignified official speaker addressing journalists from a press podium with measured clarity, persuasive pauses after key announcements, and poised human resonance',
  },
  {
    id: 'breaking_urgent',
    labelAr: 'خبر عاجل (حاسم ومشحون بالأهمية)',
    labelEn: 'Breaking News Urgent',
    actingDirective:
      'alert, high-stakes breaking news anchor delivering critical updates with heightened urgency, clean staccato emphasis on facts, and tight purposeful pauses without rushing syllables',
  },
  {
    id: 'natgeo_abudhabi_doc',
    labelAr: 'وثائقي — أسلوب ناشيونال جيوغرافيك أبوظبي (عميق ومشوّق)',
    labelEn: 'Documentary — National Geographic Abu Dhabi Style',
    actingDirective:
      'deep, velvety, awe-inspiring Arabic science and nature documentary narrator in the classic prestige Abu Dhabi documentary broadcast style: resonant baritone warmth, heightened wonder on discoveries, crisp classical Arabic i\'rab pronunciation, deliberate dramatic pauses before revelations, zero robotic stiffness',
  },
  {
    id: 'natgeo_america_doc',
    labelAr: 'وثائقي — أسلوب ناشيونال جيوغرافيك أمريكا (سينمائي وحماسي)',
    labelEn: 'Documentary — National Geographic America Style',
    actingDirective:
      'commanding, cinematic prestige American wildlife and expedition documentary narrator style: bold resonant chest voice, taut forward momentum, crisp dramatic emphasis on turning points and scale, awe-filled lingering silence before key reveals',
  },
  {
    id: 'aljazeera_news',
    labelAr: 'نشرة أخبار — أسلوب الجزيرة (حاسم وبليغ)',
    labelEn: 'News Anchor — Al Jazeera Broadcast Style',
    actingDirective:
      'crisp, authoritative flagship pan-Arab newsroom anchor style: commanding clear projection, razor-sharp Classical Arabic i\'rab endings, energetic purposeful journalism rhythm, taut factual cadence with clean authoritative rests at clause endings',
  },
  {
    id: 'aljazeera_doc',
    labelAr: 'وثائقي استقصائي — أسلوب الجزيرة الوثائقية (دافئ ومتأمّل)',
    labelEn: 'Documentary — Al Jazeera Documentary Style',
    actingDirective:
      'deeply human, reflective investigative documentary narrator style: warm intimate gravitas, eloquent literary phrasing, spotless Arabic i\'rab articulation, soulful pacing with evocative pauses letting real human stories resonate',
  },
  {
    id: 'bbc_news',
    labelAr: 'نشرة أخبار — أسلوب بي بي سي BBC (رصين ومتوازن)',
    labelEn: 'News Anchor — BBC World Broadcast Style',
    actingDirective:
      'poised, impartial, impeccably articulate international broadcast news anchor style: calm measured authority, crystal-clear crisp diction, strict grammatical clarity, steady reassuring newsroom cadence with zero sensationalism or stiffness',
  },
];

export interface BroadcastVoicePreset {
  id: string;
  labelAr: string;
  labelEn: string;
  edgeAr: string;
  edgeEn: string;
  edgeFr: string;
  geminiVoice: string;
  defaultEmotion: VoiceEmotionId;
  rateOverride: number;
  pitchOverride: number;
  preserveIrab: boolean;
  actingStyle: string;
}

export const BROADCAST_VOICE_PRESETS: BroadcastVoicePreset[] = [
  {
    id: 'preset:natgeo_abudhabi_m',
    labelAr: 'ناشيونال جيوغرافيك أبوظبي — معلّق وثائقي (رجل عميق)',
    labelEn: 'NatGeo Abu Dhabi Style — Documentary Male',
    edgeAr: 'ar-AE-HamdanNeural - ar-AE (Male)',
    edgeEn: 'en-US-ChristopherNeural - en-US (Male)',
    edgeFr: 'fr-FR-HenriNeural - fr-FR (Male)',
    geminiVoice: 'Charon',
    defaultEmotion: 'natgeo_abudhabi_doc',
    rateOverride: -4,
    pitchOverride: -2,
    preserveIrab: true,
    actingStyle: 'deep, awe-inspiring Arabic prestige science & nature documentary narrator (Abu Dhabi style), crisp i\'rab, resonant warmth, dramatic pauses before discoveries',
  },
  {
    id: 'preset:natgeo_abudhabi_f',
    labelAr: 'ناشيونال جيوغرافيك أبوظبي — معلّقة وثائقية (أنثى فخمة)',
    labelEn: 'NatGeo Abu Dhabi Style — Documentary Female',
    edgeAr: 'ar-AE-FatimaNeural - ar-AE (Female)',
    edgeEn: 'en-US-AriaNeural - en-US (Female)',
    edgeFr: 'fr-FR-DeniseNeural - fr-FR (Female)',
    geminiVoice: 'Aoede',
    defaultEmotion: 'natgeo_abudhabi_doc',
    rateOverride: -3,
    pitchOverride: -1,
    preserveIrab: true,
    actingStyle: 'poised, wonder-filled female documentary narrator (Abu Dhabi style), eloquent Arabic i\'rab, warm velvety tone, deliberate breathing pauses',
  },
  {
    id: 'preset:natgeo_america_m',
    labelAr: 'ناشيونال جيوغرافيك أمريكا — معلّق سينمائي (رجل)',
    labelEn: 'NatGeo America Style — Cinematic Male',
    edgeAr: 'ar-OM-AbdullahNeural - ar-OM (Male)',
    edgeEn: 'en-US-ChristopherNeural - en-US (Male)',
    edgeFr: 'fr-FR-AlainNeural - fr-FR (Male)',
    geminiVoice: 'Fenrir',
    defaultEmotion: 'natgeo_america_doc',
    rateOverride: -2,
    pitchOverride: -2,
    preserveIrab: true,
    actingStyle: 'commanding cinematic expedition documentary narrator (American prestige wildlife style), bold chest resonance, taut pacing, vivid awe on reveals',
  },
  {
    id: 'preset:natgeo_america_f',
    labelAr: 'ناشيونال جيوغرافيك أمريكا — معلّقة سينمائية (أنثى)',
    labelEn: 'NatGeo America Style — Cinematic Female',
    edgeAr: 'ar-QA-AmalNeural - ar-QA (Female)',
    edgeEn: 'en-US-AriaNeural - en-US (Female)',
    edgeFr: 'fr-FR-YvetteNeural - fr-FR (Female)',
    geminiVoice: 'Kore',
    defaultEmotion: 'natgeo_america_doc',
    rateOverride: -1,
    pitchOverride: -1,
    preserveIrab: true,
    actingStyle: 'vivid cinematic female documentary narrator (American prestige style), clear crisp authority, engaging forward momentum',
  },
  {
    id: 'preset:aljazeera_anchor_m',
    labelAr: 'الجزيرة الإخبارية — مذيع نشرة رئيسي (رجل)',
    labelEn: 'Al Jazeera Style — Flagship News Anchor Male',
    edgeAr: 'ar-QA-MoazNeural - ar-QA (Male)',
    edgeEn: 'en-US-GuyNeural - en-US (Male)',
    edgeFr: 'fr-FR-HenriNeural - fr-FR (Male)',
    geminiVoice: 'Fenrir',
    defaultEmotion: 'aljazeera_news',
    rateOverride: 1,
    pitchOverride: -1,
    preserveIrab: true,
    actingStyle: 'authoritative pan-Arab flagship newsroom anchor (Al Jazeera style), crisp commanding projection, razor-sharp grammatical i\'rab, taut journalistic rhythm',
  },
  {
    id: 'preset:aljazeera_anchor_f',
    labelAr: 'الجزيرة الإخبارية — مذيعة نشرة رئيسية (أنثى)',
    labelEn: 'Al Jazeera Style — Flagship News Anchor Female',
    edgeAr: 'ar-QA-AmalNeural - ar-QA (Female)',
    edgeEn: 'en-US-EmmaNeural - en-US (Female)',
    edgeFr: 'fr-FR-DeniseNeural - fr-FR (Female)',
    geminiVoice: 'Zephyr',
    defaultEmotion: 'aljazeera_news',
    rateOverride: 1,
    pitchOverride: 0,
    preserveIrab: true,
    actingStyle: 'sharp confident pan-Arab female news anchor (Al Jazeera style), impeccable Arabic i\'rab and lively urgent clarity',
  },
  {
    id: 'preset:aljazeera_doc_m',
    labelAr: 'الجزيرة الوثائقية — راوٍ استقصائي (رجل دافئ)',
    labelEn: 'Al Jazeera Doc Style — Investigative Male',
    edgeAr: 'ar-BH-AliNeural - ar-BH (Male)',
    edgeEn: 'en-US-BrianMultilingualNeural - en-US (Male)',
    edgeFr: 'fr-FR-YvesNeural - fr-FR (Male)',
    geminiVoice: 'Charon',
    defaultEmotion: 'aljazeera_doc',
    rateOverride: -5,
    pitchOverride: -1,
    preserveIrab: true,
    actingStyle: 'deeply human reflective investigative documentary narrator (Al Jazeera Documentary style), literary elegance, spotless Arabic i\'rab, warm poignant silences',
  },
  {
    id: 'preset:bbc_news_m',
    labelAr: 'بي بي سي BBC — مذيع نشرة رصين (رجل)',
    labelEn: 'BBC Style — Broadcast News Anchor Male',
    edgeAr: 'ar-SA-HamedNeural - ar-SA (Male)',
    edgeEn: 'en-GB-OliverNeural - en-GB (Male)',
    edgeFr: 'fr-FR-YvesNeural - fr-FR (Male)',
    geminiVoice: 'Charon',
    defaultEmotion: 'bbc_news',
    rateOverride: -2,
    pitchOverride: -1,
    preserveIrab: true,
    actingStyle: 'impartial poised BBC-style news anchor, crisp measured articulation, calm reassuring broadcast authority, immaculate grammar and i\'rab',
  },
  {
    id: 'preset:bbc_news_f',
    labelAr: 'بي بي سي BBC — مذيعة نشرة رصينة (أنثى)',
    labelEn: 'BBC Style — Broadcast News Anchor Female',
    edgeAr: 'ar-SA-ZariyahNeural - ar-SA (Female)',
    edgeEn: 'en-GB-HollieNeural - en-GB (Female)',
    edgeFr: 'fr-FR-YvetteNeural - fr-FR (Female)',
    geminiVoice: 'Kore',
    defaultEmotion: 'bbc_news',
    rateOverride: -2,
    pitchOverride: 0,
    preserveIrab: true,
    actingStyle: 'poised impartial BBC-style female broadcast anchor, crystal-clear crisp diction, measured authoritative cadence, spotless Arabic i\'rab',
  },
];

export function getBroadcastVoicePreset(voiceId?: string | null): BroadcastVoicePreset | undefined {
  if (!voiceId) return undefined;
  return BROADCAST_VOICE_PRESETS.find((p) => p.id === voiceId);
}

export const VALID_VOICE_EMOTION_IDS = new Set<VoiceEmotionId>(VOICE_EMOTION_OPTIONS.map((e) => e.id));

export function getVoiceEmotionMeta(id?: string | null): VoiceEmotionMeta {
  return VOICE_EMOTION_OPTIONS.find((e) => e.id === id) || VOICE_EMOTION_OPTIONS[0];
}

/** Maps a visual stickman actor mood + action into the best matching vocal acting emotion. */
export function mapMoodAndActionToVoiceEmotion(
  mood?: string,
  action?: string
): VoiceEmotionId {
  if (action === 'praying') return 'praying_reverent';
  if (action === 'crying') return 'crying_broken';
  if (action === 'comforting') return 'comforting_tender';
  if (action === 'scared') return 'scared_tense';
  if (action === 'sad_slump') return 'sad_emotional';
  if (action === 'pleading') return 'worried_anxious';
  if (action === 'inspecting') return 'curious_intrigued';
  if (action === 'determined') return 'determined_heroic';
  if (action === 'warning') return 'angry_intense';

  switch (mood) {
    case 'crying':
      return 'crying_broken';
    case 'sad':
      return 'sad_emotional';
    case 'scared':
      return 'scared_tense';
    case 'shocked':
      return 'shocked_gasp';
    case 'angry':
    case 'urgent':
      return 'angry_intense';
    case 'worried':
      return 'worried_anxious';
    case 'grateful':
      return 'praying_reverent';
    case 'loving':
      return 'comforting_tender';
    case 'determined':
      return 'determined_heroic';
    case 'proud':
      return 'proud_dignified';
    case 'curious':
    case 'suspicious':
      return 'curious_intrigued';
    case 'excited':
      return 'excited_epic';
    case 'happy':
      return 'happy_joyful';
    case 'sleepy':
      return 'tired_exhausted';
    case 'calm':
      return 'storyteller_warm';
    default:
      return 'storyteller_warm';
  }
}

/** Builds a concise dramatic situation phrase for TTS voice acting from scene context. */
export function describeSceneSituation(opts: {
  setting?: string;
  action?: string;
  mood?: string;
  tone?: string;
}): string {
  const parts: string[] = [];
  if (opts.setting === 'mosque_courtyard' || opts.setting === 'church_square' || opts.setting === 'temple_garden') {
    parts.push('in a hushed sacred courtyard setting');
  } else if (opts.setting === 'home_interior' || opts.setting === 'home_kitchen' || opts.setting === 'home') {
    parts.push('in an intimate warm family home');
  } else if (opts.setting === 'home_exterior') {
    parts.push('outside a neighborhood home');
  } else if (opts.setting === 'ocean') {
    parts.push('aboard a voyage facing open sea waves');
  } else if (opts.setting === 'desert') {
    parts.push('across a vast quiet desert horizon');
  } else if (opts.setting === 'forest') {
    parts.push('inside a deep atmospheric forest');
  } else if (opts.setting === 'space') {
    parts.push('in awe-inspiring outer space');
  } else if (opts.setting === 'city' || opts.setting === 'market') {
    parts.push('amid a lively city street');
  }
  if (opts.action === 'run') parts.push('moving urgently at speed');
  else if (opts.action === 'praying') parts.push('speaking in sincere quiet prayer');
  else if (opts.action === 'crying') parts.push('overwhelmed with raw tears and grief');
  else if (opts.action === 'comforting') parts.push('gently consoling a loved one');
  else if (opts.action === 'warning') parts.push('urging someone to stop before danger');
  else if (opts.action === 'greeting_respect') parts.push('offering a warm respectful greeting');
  else if (opts.action === 'reading') parts.push('thoughtfully reading aloud');
  return parts.join(', ');
}

// ============================================================================
// RHETORIC / ELOQUENCE LEVELS & TTS HUMANIZATION HELPERS
// ============================================================================
export type RhetoricLevelId =
  | 'natural_human'
  | 'eloquent_literary'
  | 'poetic_epic'
  | 'conversational_warm';

export interface RhetoricLevelMeta {
  id: RhetoricLevelId;
  labelAr: string;
  labelEn: string;
  writerDirective: string;
  ttsDirective: string;
}

export const RHETORIC_LEVEL_OPTIONS: RhetoricLevelMeta[] = [
  {
    id: 'natural_human',
    labelAr: 'طبيعي بشري (تلقائي ودافئ — موصى به)',
    labelEn: 'Natural Human (Warm & Spontaneous)',
    writerDirective:
      'Write as a gifted, deeply human storyteller speaking straight to the listener’s heart — natural rhythm, varied short and medium sentences, authentic idioms, rhetorical questions, and gentle breathing pauses (...). Avoid stiff encyclopedic prose, robotic transitions, and exaggerated fluff.',
    ttsDirective:
      'Speak like a genuine, living human being sharing something meaningful face-to-face: natural breathing, micro-pauses on commas and ellipses, subtle organic variations in pace and pitch, warm relaxed timbre, never reading mechanically word-by-word',
  },
  {
    id: 'eloquent_literary',
    labelAr: 'بليغ وأدبي راقٍ (بلاغة وتشبيهات عالية)',
    labelEn: 'Eloquent Literary (High Rhetoric)',
    writerDirective:
      'Elevate the script with masterful literary eloquence (بلاغة عربية أصيلة بمستوى الوثائقيات الكبرى): vivid concrete metaphors, crisp contrast (طباق), balanced musical cadence, poignant openings, rhetorical questions (استفهام بلاغي), and unforgettable closing aphorisms. For MSA/Classical Arabic include accurate strategic tashkeel (تشكيل دقيق للأفعال والكلمات الملتبسة والشدّات) to guarantee impeccable articulation. Place (...) purposefully right before revelations and contrasts so the voiceover breathes with gravitas.',
    ttsDirective:
      'Deliver with refined, velvety Arabic documentary mastery: resonant warm chest tone, deliberate poetic silence before powerful images and contrasts, crisp articulation of emphatic Arabic letters (ض، ص، ط، ظ، ق، ع، ح), graceful downward inflection with gentle sukoon (الوقف بالسكون) at phrase endings, and deeply felt eloquence without sounding stiff or pompous',
  },
  {
    id: 'poetic_epic',
    labelAr: 'شاعري وملحمي مؤثّر (حماس وتأمل عميق)',
    labelEn: 'Poetic & Epic (Deeply Moving)',
    writerDirective:
      'Craft moving, cinematic, poetic storytelling with emotional crescendos, memorable symbolic imagery, rhythmic parallelism, purposeful repetition (توكيد بلاغي), and dramatic silence cues (...). Every sentence should feel alive when read aloud, building awe toward the climax and peaceful resonance at the end. Include light strategic tashkeel on ambiguous Arabic words for immaculate pronunciation.',
    ttsDirective:
      'Perform with deeply moving cinematic humanity and soaring Arab eloquence: quiet awe-filled openings, swelling heartfelt intensity at turning points, tender breath control, crisp articulation, poignant lingering pauses after key metaphors, truly felt emotion in every syllable',
  },
  {
    id: 'conversational_warm',
    labelAr: 'عفوي وحميمي (كأنك تحكي لصديقك)',
    labelEn: 'Intimate Conversational (Friend-to-Friend)',
    writerDirective:
      'Write warmly and spontaneously as if sitting across from a close friend sharing a true story — simple crystal-clear phrasing, relatable expressions, genuine empathy, occasional gentle rhetorical checks ("تخيّل"، "تصدق"، "شوف معايا"), and relaxed natural cadence.',
    ttsDirective:
      'Speak softly and spontaneously like a close friend telling a gripping real-life story over tea: effortless relaxed pacing, gentle smiles where fitting, natural hesitation before surprises, zero announcer stiffness',
  },
];

export const VALID_RHETORIC_LEVEL_IDS = new Set<RhetoricLevelId>(RHETORIC_LEVEL_OPTIONS.map((r) => r.id));

export function getRhetoricLevelMeta(id?: string | null): RhetoricLevelMeta {
  return RHETORIC_LEVEL_OPTIONS.find((r) => r.id === id) || RHETORIC_LEVEL_OPTIONS[0];
}

/**
 * Cleans markdown, emojis, repeated punctuation, and spacing artifacts so TTS
 * reads Arabic/Latin prose smoothly with real human breathing pauses while
 * preserving Arabic tashkeel (diacritics) that guide accurate pronunciation.
 */
export function prepareSpokenTextForTts(
  rawText: string,
  opts?: { allowVocalTags?: boolean; maxLen?: number }
): string {
  let text = String(rawText || '');
  if (!text.trim()) return '';

  // Remove URLs & markdown noise that sounds robotic when read aloud
  text = text
    .replace(/https?:\/\/\S+/gi, ' ')
    .replace(/\*\*|__|~~|`|#+/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ' ');

  // Remove inline vocal tags (<breath>, <gasp>, <laugh>, etc.) for models that read markup aloud
  if (!opts?.allowVocalTags) {
    text = text.replace(/<\s*(breath|gasp|laugh|sigh|chuckle|pause|sob|cry|whisper)[^>]*>/gi, ' ');
    text = text.replace(/\|[a-zA-Z]{1,10}\|/g, ' ');
  }

  // Collapse exaggerated punctuation while keeping expressive rhythm
  text = text
    .replace(/!{2,}/g, '!')
    .replace(/؟{2,}/g, '؟')
    .replace(/\?{2,}/g, '?')
    .replace(/\.{4,}/g, '...')
    .replace(/…+/g, '...')
    .replace(/[•▪▸►◆◇★☆]+/g, '، ')
    .replace(/\s*\n+\s*/g, ' ... ')
    // Normalize spacing around Arabic & Latin punctuation for crisp breath timing
    .replace(/\s+([،؛؟!.،,:])/g, '$1')
    .replace(/([،؛])([^\s])/g, '$1 $2')
    .replace(/([.]{3})([^\s])/g, '$1 $2')
    .replace(/\s{2,}/g, ' ')
    .trim();

  if (opts?.maxLen && opts.maxLen > 0 && text.length > opts.maxLen) {
    text = text.slice(0, opts.maxLen);
  }
  return text;
}

/**
 * Normalizes UI language into a Gemini 3.8 TTS-compatible speech_config language code.
 * Regional Arabic tags like 'ar-DZ' or 'ar-LY' are omitted (undefined) because Gemini 3.8
 * auto-detects Arabic script natively and derives exact regional accent from speech_metadata.style,
 * avoiding HTTP 400 INVALID_ARGUMENT rejections on regional BCP-47 sub-tags.
 */
export function resolveGeminiTtsLanguage(language: string): string | undefined {
  if (language === 'fr') return 'fr-FR';
  if (language === 'en') return 'en-US';
  return undefined;
}

/**
 * Inserts gentle <breath> tags (supported by flagship gemini-3.8-flash-tts) at long ellipsis breaks
 * when no vocal direction tag is present yet, creating natural human storyteller breathing.
 */
export function enrichHumanBreathPauses(text: string): string {
  const clean = prepareSpokenTextForTts(text, { allowVocalTags: true, maxLen: 1450 });
  if (!clean || /<(breath|gasp|laugh|sigh)>/i.test(clean)) return clean;
  let injected = 0;
  return clean.replace(/\s*\.\.\.\s+/g, (m) => {
    if (injected >= 2) return m;
    injected++;
    return ' ... <breath> ';
  });
}

const ARABIC_DIACRITICS_REGEX = /[\u064B-\u065F\u0670\u06D6-\u06ED]/g;
const ARABIC_LETTERS_REGEX = /[\u0621-\u064A]/g;

/**
 * Computes the ratio of Arabic diacritics/harakat relative to Arabic base letters
 * to detect whether text already carries grammatical i'rab.
 */
export function computeArabicDiacriticRatio(text: string): number {
  const letters = (String(text || '').match(ARABIC_LETTERS_REGEX) || []).length;
  if (letters === 0) return 0;
  const marks = (String(text || '').match(ARABIC_DIACRITICS_REGEX) || []).length;
  return marks / letters;
}

/**
 * Verifies that an auto-vocalized Arabic string preserves the exact same base
 * words and consonants as the original text (only adding/adjusting harakat).
 */
export function hasSameArabicWordSkeleton(original: string, candidate: string): boolean {
  const norm = (s: string) =>
    String(s || '')
      .replace(ARABIC_DIACRITICS_REGEX, '')
      .replace(/[\u0640]/g, '')
      .replace(/[^\u0621-\u064Aa-zA-Z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  const a = norm(original);
  const b = norm(candidate);
  return a.length > 0 && a === b;
}

/**
 * Returns subtle lively vocal energy boost for expressive/youthful Arabic Edge Neural voices
 * while preserving organic natural tone (never metallic).
 */
export function getEdgeVoiceVibrancyBoost(edgeVoice?: string | null): { rateDelta: number; pitchDelta: number } {
  const v = String(edgeVoice || '');
  if (/ar-JO-TaimNeural|ar-LB-RamiNeural|ar-LB-LaylaNeural|ar-JO-SanaNeural/.test(v)) {
    return { rateDelta: 3, pitchDelta: 1 };
  }
  if (/ar-SY-LaithNeural|ar-SY-AmanyNeural|ar-EG-SalmaNeural|ar-AE-FatimaNeural|ar-AE-HamdanNeural/.test(v)) {
    return { rateDelta: 2, pitchDelta: 1 };
  }
  if (/ar-QA-MoazNeural|ar-QA-AmalNeural|ar-DZ-IsmaelNeural|ar-DZ-AminaNeural|ar-EG-ShakirNeural/.test(v)) {
    return { rateDelta: 2, pitchDelta: 0 };
  }
  return { rateDelta: 0, pitchDelta: 0 };
}

/**
 * Enhances Arabic spoken prose with natural rhetorical breathing breaks (...)
 * before pivotal discourse turns and balanced clauses so TTS reads with genuine
 * eloquence, rhythm, and emphasis while strictly preserving EVERY tashkeel & i'rab mark.
 */
export function enhanceArabicEloquenceForTts(
  rawText: string,
  rhetoricLevel?: string | null
): string {
  let text = String(rawText || '').trim();
  if (!text) return '';
  if (!/[\u0600-\u06FF]/.test(text)) return text;

  const isHighRhetoric = rhetoricLevel === 'eloquent_literary' || rhetoricLevel === 'poetic_epic';
  const maxBreaks = isHighRhetoric ? 4 : 2;
  const pivotSet = new Set([
    'ولكن', 'لكن', 'غير', 'إلا', 'حينها', 'عندها', 'فجأة',
    'تخيل', 'تأمل', 'تذكر', 'واعلم', 'الحقيقة', 'وهكذا', 'بل',
  ]);
  const multiWordPivots = ['غير أن', 'إلا أن', 'ومع ذلك', 'في المقابل', 'في نهاية المطاف', 'بل إن'];

  const stripMarks = (w: string) =>
    w
      .replace(ARABIC_DIACRITICS_REGEX, '')
      .replace(/\u0640/g, '')
      .replace(/^[«»"'()]+|[.,،؛:!؟…»"'()]+$/g, '');

  const tokens = text.split(/\s+/);
  let inserted = 0;
  const out: string[] = [];

  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (i > 0 && inserted < maxBreaks) {
      const prev = tokens[i - 1];
      const alreadyPaused = /[،؛:.!؟…]$/.test(prev) || prev === '...';
      const baseCur = stripMarks(tok);
      const baseNext = i + 1 < tokens.length ? stripMarks(tokens[i + 1]) : '';
      const pair = baseNext ? `${baseCur} ${baseNext}` : '';
      const isSinglePivot =
        baseCur.length >= 2 &&
        pivotSet.has(baseCur) &&
        !(baseCur === 'غير' || baseCur === 'إلا' || baseCur === 'بل' || baseCur === 'الحقيقة');
      const isMultiPivot = Boolean(pair && multiWordPivots.includes(pair));

      if (!alreadyPaused && out.length >= 3 && (isSinglePivot || isMultiPivot)) {
        out.push(isHighRhetoric ? '...' : '،');
        inserted += 1;
      }
    }
    out.push(tok);
  }

  // Normalize punctuation spacing cleanly while leaving ALL harakat untouched
  text = out
    .join(' ')
    .replace(/\s+،/g, '،')
    .replace(/،\s*\.\.\./g, ' ...')
    .replace(/\.\.\.\s*،/g, '... ')
    .replace(/\.{4,}/g, '...')
    .replace(/\s{2,}/g, ' ')
    .trim();

  return text;
}

export interface EloquentPhraseChunk {
  text: string;
  gapAfterMs: number;
}

/**
 * Splits spoken text along rhetorical ellipses (...) and strong sentence endings
 * so neural TTS voices deliver deliberate dramatic pauses rather than rushing
 * through whole paragraphs monotonically.
 */
export function splitTextIntoEloquentPhrases(
  text: string,
  maxChunkLen = 220,
  rhetoricLevel?: string | null
): EloquentPhraseChunk[] {
  const clean = String(text || '').trim();
  if (!clean) return [];

  const isPoetic = rhetoricLevel === 'poetic_epic';
  const isEloquent = rhetoricLevel === 'eloquent_literary';
  const ellipsisGapMs = isPoetic ? 290 : isEloquent ? 240 : 185;
  const sentenceGapMs = isPoetic ? 220 : isEloquent ? 180 : 135;

  // Prefer natural ellipsis beats first if present
  const rawSegments = clean
    .split(/(\s*\.\.\.\s*)/)
    .reduce<Array<{ text: string; isEllipsis: boolean }>>((acc, part) => {
      if (!part) return acc;
      if (/^\s*\.\.\.\s*$/.test(part)) {
        if (acc.length > 0) acc[acc.length - 1].isEllipsis = true;
        return acc;
      }
      const trimmed = part.trim();
      if (trimmed) acc.push({ text: trimmed, isEllipsis: false });
      return acc;
    }, []);

  const refined: EloquentPhraseChunk[] = [];
  for (const seg of rawSegments) {
    const subParts = seg.text
      .split(/(?<=[.!؟؛])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);

    if (subParts.length <= 1 && seg.text.length <= maxChunkLen) {
      refined.push({
        text: seg.text,
        gapAfterMs: seg.isEllipsis ? ellipsisGapMs : sentenceGapMs,
      });
      continue;
    }

    subParts.forEach((sp, idx) => {
      const isLast = idx === subParts.length - 1;
      const gap = isLast && seg.isEllipsis ? ellipsisGapMs : sentenceGapMs;
      if (sp.length <= maxChunkLen) {
        refined.push({ text: sp, gapAfterMs: gap });
      } else {
        // Long single sentence: split softly at Arabic/English commas if needed
        const clauses = sp.split(/(?<=[،,])\s+/).map((c) => c.trim()).filter(Boolean);
        let buf = '';
        clauses.forEach((cl, cIdx) => {
          const cand = buf ? `${buf} ${cl}` : cl;
          if (cand.length > maxChunkLen && buf) {
            refined.push({ text: buf, gapAfterMs: Math.round(sentenceGapMs * 0.75) });
            buf = cl;
          } else {
            buf = cand;
          }
          if (cIdx === clauses.length - 1 && buf) {
            refined.push({ text: buf, gapAfterMs: gap });
          }
        });
      }
    });
  }

  // Merge ultra-tiny orphaned fragments (< 14 chars) so prosody stays smooth
  const merged: EloquentPhraseChunk[] = [];
  for (const item of refined) {
    if (merged.length > 0 && item.text.length < 14 && merged[merged.length - 1].text.length + item.text.length < maxChunkLen) {
      merged[merged.length - 1].text = `${merged[merged.length - 1].text} ... ${item.text}`;
      merged[merged.length - 1].gapAfterMs = item.gapAfterMs;
    } else if (merged.length > 0 && merged[merged.length - 1].text.length < 12) {
      merged[merged.length - 1].text = `${merged[merged.length - 1].text} ... ${item.text}`;
      merged[merged.length - 1].gapAfterMs = item.gapAfterMs;
    } else {
      merged.push(item);
    }
  }

  return merged.slice(0, 6);
}

/**
 * Returns subtle rate (%) and pitch (Hz) adjustments for Edge Neural TTS fallback
 * so even fallback voices avoid flat (0, 0) robotic monotone across emotions and rhetoric levels.
 */
export function getEdgeProsodyForEmotion(
  emotionId?: string | null,
  rhetoricLevel?: string | null
): { ratePct: number; pitchHz: number } {
  // Keep pitchHz gentle (-2..+2 Hz) so Edge Neural synthesis stays organically human
  // and avoids metallic pitch-warping artifacts.
  let ratePct = -3;
  let pitchHz = 0;

  switch (emotionId) {
    case 'crying_broken':
      ratePct = -11;
      pitchHz = -2;
      break;
    case 'sad_emotional':
      ratePct = -9;
      pitchHz = -1;
      break;
    case 'praying_reverent':
      ratePct = -10;
      pitchHz = -1;
      break;
    case 'suspense_whisper':
      ratePct = -8;
      pitchHz = -2;
      break;
    case 'comforting_tender':
      ratePct = -6;
      pitchHz = -1;
      break;
    case 'tired_exhausted':
      ratePct = -9;
      pitchHz = -2;
      break;
    case 'scared_tense':
      ratePct = 4;
      pitchHz = 1;
      break;
    case 'worried_anxious':
      ratePct = 2;
      pitchHz = 1;
      break;
    case 'shocked_gasp':
      ratePct = 3;
      pitchHz = 2;
      break;
    case 'angry_intense':
      ratePct = 3;
      pitchHz = -1;
      break;
    case 'excited_epic':
      ratePct = 4;
      pitchHz = 1;
      break;
    case 'happy_joyful':
      ratePct = 2;
      pitchHz = 1;
      break;
    case 'comedy_sarcastic':
      ratePct = 2;
      pitchHz = 1;
      break;
    case 'determined_heroic':
      ratePct = -2;
      pitchHz = -1;
      break;
    case 'proud_dignified':
      ratePct = -4;
      pitchHz = -1;
      break;
    case 'curious_intrigued':
      ratePct = -1;
      pitchHz = 1;
      break;
    case 'news_anchor':
      ratePct = -3;
      pitchHz = -1;
      break;
    case 'field_reporter':
      ratePct = 2;
      pitchHz = 1;
      break;
    case 'interview_host':
      ratePct = -2;
      pitchHz = 0;
      break;
    case 'press_conference':
      ratePct = -5;
      pitchHz = -1;
      break;
    case 'breaking_urgent':
      ratePct = 5;
      pitchHz = 1;
      break;
    case 'natgeo_abudhabi_doc':
      ratePct = -4;
      pitchHz = -2;
      break;
    case 'natgeo_america_doc':
      ratePct = -2;
      pitchHz = -2;
      break;
    case 'aljazeera_news':
      ratePct = 1;
      pitchHz = -1;
      break;
    case 'aljazeera_doc':
      ratePct = -5;
      pitchHz = -1;
      break;
    case 'bbc_news':
      ratePct = -2;
      pitchHz = -1;
      break;
    case 'storyteller_warm':
    default:
      ratePct = -3;
      pitchHz = 0;
      break;
  }

  // Refine cadence organically for rhetoric level while keeping bounds natural
  if (rhetoricLevel === 'eloquent_literary') {
    ratePct = Math.max(-14, ratePct - 2);
    if (pitchHz >= 0 && emotionId !== 'shocked_gasp') pitchHz = Math.max(-2, pitchHz - 1);
  } else if (rhetoricLevel === 'poetic_epic') {
    ratePct = Math.max(-14, ratePct - 3);
  } else if (rhetoricLevel === 'conversational_warm') {
    ratePct = Math.min(6, ratePct + 2);
  }

  return { ratePct, pitchHz };
}

/**
 * Infers an expressive vocal emotion directly from narration text when neither
 * the scene nor user explicitly selected one, preventing flat monotone defaults.
 */
export function inferEmotionFromText(text?: string | null): VoiceEmotionId {
  const s = String(text || '').trim();
  if (!s) return 'storyteller_warm';
  if (/(عاجل|خبر عاجل|قبل قليل|تحذير|إنذار|خطر|breaking|urgent|alert)/i.test(s)) {
    return 'breaking_urgent';
  }
  if (/(مأساة|بكاء|وداع|ألم|حزن|فراق|دموع|رحيل|غادر|مات|tragedy|grief|tears|loss)/i.test(s)) {
    return 'sad_emotional';
  }
  if (/(سرّ|سر |غامض|اختفى|في منتصف الليل|فجأة|ظلال|لغز|صمت مريب|mystery|secret|shadow|vanished|whisper)/i.test(s)) {
    return 'suspense_whisper';
  }
  if (/(انتصر|بطولة|مجد|قمة|إنجاز|انطلق|تحدي|فوز|victory|triumph|champion|heroic)/i.test(s)) {
    return 'excited_epic';
  }
  if (/(لا يصدق|مذهل|انفجار|صدمة|هزّ|مفاجأة|معجزة|مدهش|unbelievable|shocking|explode|miracle)/i.test(s)) {
    return 'shocked_gasp';
  }
  if (/(هل |لماذا |كيف |ماذا |أتصدق|تخيل|\?|؟)/.test(s)) {
    return 'curious_intrigued';
  }
  if (/(الحمد لله|يا رب|دعاء|طمأنينة|سكينة|أمل|ابتسامة|فرح|hope|smile|peace)/i.test(s)) {
    return 'happy_joyful';
  }
  if (/(حكمة|تأمل|عبرة|في النهاية|الدرس|تذكر|وهكذا|wisdom|lesson|remember)/i.test(s)) {
    return 'proud_dignified';
  }
  return 'storyteller_warm';
}

export interface PhraseProsodyResult {
  ratePct: number;
  pitchHz: number;
  gapAfterMs: number;
}

/**
 * Computes organic per-phrase rate, pitch, and breathing pause variations so
 * neural TTS avoids flat identical monotone across questions, exclamations,
 * dramatic ellipsis beats, and closing cadence.
 */
export function computePhraseProsody(
  phraseText: string,
  baseRatePct: number,
  basePitchHz: number,
  index: number,
  total: number,
  emotionId?: string | null,
  defaultGapMs = 175
): PhraseProsodyResult {
  const s = String(phraseText || '').trim();
  let rate = baseRatePct;
  let pitch = basePitchHz;
  let gap = defaultGapMs;

  const isQuestion = /[؟?]$/.test(s) || /(?:^|\s)(هل|ألم|كيف|لماذا|ماذا|من الذي|متى|أين)(?:\s|$)/.test(s);
  const isExclaim = /!$/.test(s) || /(فجأة|عاجل|لا يصدق|مذهل|انطلق|بوووم|خطر|تحذير)/.test(s);
  const isGravityPivot = /(ولكن|لكن|غير أن|إلا أن|الحقيقة|وهكذا|في النهاية|تذكّر|تذكر|تأمل|اعلم)/.test(s);
  const isWarmEmotion =
    emotionId === 'sad_emotional' ||
    emotionId === 'crying_broken' ||
    emotionId === 'praying_reverent' ||
    emotionId === 'comforting_tender';

  if (isQuestion) {
    // Curious lifted inflection + expectant pause so the listener reflects
    pitch += 2;
    rate -= 1;
    gap = Math.max(gap, 260);
  } else if (isExclaim) {
    // Energetic punch & bright lift
    rate += 3;
    pitch += 2;
    gap = Math.max(gap, 200);
  } else if (isGravityPivot) {
    // Measured deliberate pacing for rhetorical weight
    rate -= 3;
    pitch -= 1;
    gap = Math.max(gap, 240);
  } else if (total > 1 && index === 0) {
    // Inviting, alert opening hook
    rate += 1;
    pitch += isWarmEmotion ? 0 : 1;
  } else if (total > 1 && index === total - 1) {
    // Grounded warm resolution at the end of a thought
    rate -= 3;
    pitch -= 1;
    gap = Math.max(gap, 220);
  } else if (total > 2 && index % 2 === 1) {
    // Gentle rhythmic sway across consecutive mid-passage phrases
    rate += 1;
    pitch += 1;
  }

  // Keep bounds organic to avoid metallic warping
  return {
    ratePct: Math.max(-16, Math.min(10, Math.round(rate))),
    pitchHz: Math.max(-4, Math.min(4, Math.round(pitch))),
    gapAfterMs: Math.max(95, Math.min(390, Math.round(gap))),
  };
}


