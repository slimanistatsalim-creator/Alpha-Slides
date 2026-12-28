export type WorldRegionId = 'arab' | 'africa' | 'asia' | 'europe' | 'americas' | 'oceania';

export type FlagPatternKind =
  | 'h3' // 3 horizontal stripes
  | 'h2' // 2 horizontal stripes
  | 'v3' // 3 vertical stripes
  | 'h3_triangle' // 3 horizontal stripes + left triangle (PS, JO, SD, KW...)
  | 'h2_triangle' // 2 horizontal stripes + left triangle (CZ, PH...)
  | 'canton_stars' // stripes + top-left canton box (US, MY, LR, GR...)
  | 'cross_nordic' // nordic cross (SE, NO, FI, DK, IS...)
  | 'cross_center' // centered cross (CH, GB, GE...)
  | 'saltire' // diagonal X cross (JM, SC...)
  | 'circle_center' // solid bg + center disk (JP, BD, PW...)
  | 'solid_symbol' // solid bg + crescent/star/emblem (TN, TR, MA, VN, CN, SO, SA...)
  | 'v2' // 2 vertical stripes (PT, DZ, MT...)
  | 'diag3'; // 3 diagonal stripes (CD, CG, TZ, NA...)

export interface WorldCountryMeta {
  code: string;
  nameAr: string;
  nameEn: string;
  capitalAr: string;
  capitalEn: string;
  region: WorldRegionId;
  pattern: FlagPatternKind;
  colors: string[]; // primary colors for stripes / bg / accent
  symbol?: 'crescent_star' | 'star' | 'stars5' | 'sun' | 'cross' | 'sword' | 'cedar' | 'maple' | 'eagle' | 'diamond' | 'circle' | 'none';
  symbolColor?: string;
}

type RawCountryTuple = [
  string, // code
  string, // nameAr
  string, // nameEn
  string, // capitalAr
  string, // capitalEn
  WorldRegionId,
  FlagPatternKind,
  string[], // colors
  WorldCountryMeta['symbol']?,
  string? // symbolColor
];

const RAW_COUNTRIES: RawCountryTuple[] = [
  // Arab World
  ['DZ', 'الجزائر', 'Algeria', 'الجزائر العاصمة', 'Algiers', 'arab', 'v2', ['#006233', '#FFFFFF'], 'crescent_star', '#D21034'],
  ['MA', 'المغرب', 'Morocco', 'الرباط', 'Rabat', 'arab', 'solid_symbol', ['#C1272D'], 'star', '#006233'],
  ['TN', 'تونس', 'Tunisia', 'تونس', 'Tunis', 'arab', 'solid_symbol', ['#E70013'], 'crescent_star', '#FFFFFF'],
  ['EG', 'مصر', 'Egypt', 'القاهرة', 'Cairo', 'arab', 'h3', ['#CE1126', '#FFFFFF', '#000000'], 'eagle', '#C09300'],
  ['SA', 'السعودية', 'Saudi Arabia', 'الرياض', 'Riyadh', 'arab', 'solid_symbol', ['#006C35'], 'sword', '#FFFFFF'],
  ['AE', 'الإمارات', 'United Arab Emirates', 'أبوظبي', 'Abu Dhabi', 'arab', 'h3_triangle', ['#00732F', '#FFFFFF', '#000000', '#FF0000'], 'none'],
  ['PS', 'فلسطين', 'Palestine', 'القدس', 'Jerusalem', 'arab', 'h3_triangle', ['#000000', '#FFFFFF', '#007A3D', '#CE1126'], 'none'],
  ['JO', 'الأردن', 'Jordan', 'عمّان', 'Amman', 'arab', 'h3_triangle', ['#000000', '#FFFFFF', '#007A3D', '#CE1126'], 'star', '#FFFFFF'],
  ['IQ', 'العراق', 'Iraq', 'بغداد', 'Baghdad', 'arab', 'h3', ['#CE1126', '#FFFFFF', '#000000'], 'star', '#007A3D'],
  ['SY', 'سوريا', 'Syria', 'دمشق', 'Damascus', 'arab', 'h3', ['#007A3D', '#FFFFFF', '#000000'], 'star', '#CE1126'],
  ['LB', 'لبنان', 'Lebanon', 'بيروت', 'Beirut', 'arab', 'h3', ['#EE161F', '#FFFFFF', '#EE161F'], 'cedar', '#00A651'],
  ['KW', 'الكويت', 'Kuwait', 'مدينة الكويت', 'Kuwait City', 'arab', 'h3_triangle', ['#007A3D', '#FFFFFF', '#CE1126', '#000000'], 'none'],
  ['QA', 'قطر', 'Qatar', 'الدوحة', 'Doha', 'arab', 'v2', ['#FFFFFF', '#8D1B3D'], 'none'],
  ['BH', 'البحرين', 'Bahrain', 'المنامة', 'Manama', 'arab', 'v2', ['#FFFFFF', '#CE1126'], 'none'],
  ['OM', 'عُمان', 'Oman', 'مسقط', 'Muscat', 'arab', 'h3_triangle', ['#FFFFFF', '#DB161B', '#008000', '#DB161B'], 'none'],
  ['YE', 'اليمن', 'Yemen', 'صنعاء', 'Sanaa', 'arab', 'h3', ['#CE1126', '#FFFFFF', '#000000'], 'none'],
  ['LY', 'ليبيا', 'Libya', 'طرابلس', 'Tripoli', 'arab', 'h3', ['#E70013', '#000000', '#239E46'], 'crescent_star', '#FFFFFF'],
  ['SD', 'السودان', 'Sudan', 'الخرطوم', 'Khartoum', 'arab', 'h3_triangle', ['#D21034', '#FFFFFF', '#000000', '#007229'], 'none'],
  ['MR', 'موريتانيا', 'Mauritania', 'نواكشوط', 'Nouakchott', 'arab', 'h3', ['#D01C1F', '#00A95C', '#D01C1F'], 'crescent_star', '#FFD700'],
  ['SO', 'الصومال', 'Somalia', 'مقديشو', 'Mogadishu', 'arab', 'solid_symbol', ['#4189DD'], 'star', '#FFFFFF'],
  ['DJ', 'جيبوتي', 'Djibouti', 'جيبوتي', 'Djibouti', 'arab', 'h2_triangle', ['#6AB2E7', '#12AD2B', '#FFFFFF'], 'star', '#D7141A'],
  ['KM', 'جزر القمر', 'Comoros', 'موروني', 'Moroni', 'arab', 'h3_triangle', ['#FFC61E', '#FFFFFF', '#3D8E33', '#3D8E33'], 'crescent_star', '#FFFFFF'],

  // Europe
  ['FR', 'فرنسا', 'France', 'باريس', 'Paris', 'europe', 'v3', ['#0055A4', '#FFFFFF', '#EF4135'], 'none'],
  ['GB', 'المملكة المتحدة', 'United Kingdom', 'لندن', 'London', 'europe', 'cross_center', ['#012169', '#FFFFFF', '#C8102E'], 'none'],
  ['DE', 'ألمانيا', 'Germany', 'برلين', 'Berlin', 'europe', 'h3', ['#000000', '#DD0000', '#FFCE00'], 'none'],
  ['IT', 'إيطاليا', 'Italy', 'روما', 'Rome', 'europe', 'v3', ['#009246', '#FFFFFF', '#CE2B37'], 'none'],
  ['ES', 'إسبانيا', 'Spain', 'مدريد', 'Madrid', 'europe', 'h3', ['#AA151B', '#F1BF00', '#AA151B'], 'eagle', '#AA151B'],
  ['PT', 'البرتغال', 'Portugal', 'لشبونة', 'Lisbon', 'europe', 'v2', ['#006600', '#FF0000'], 'circle', '#FFCC00'],
  ['NL', 'هولندا', 'Netherlands', 'أمستردام', 'Amsterdam', 'europe', 'h3', ['#AE1C28', '#FFFFFF', '#21468B'], 'none'],
  ['BE', 'بلجيكا', 'Belgium', 'بروكسل', 'Brussels', 'europe', 'v3', ['#000000', '#FAE042', '#ED2939'], 'none'],
  ['CH', 'سويسرا', 'Switzerland', 'برن', 'Bern', 'europe', 'cross_center', ['#D52B1E', '#FFFFFF'], 'none'],
  ['AT', 'النمسا', 'Austria', 'فيينا', 'Vienna', 'europe', 'h3', ['#ED2939', '#FFFFFF', '#ED2939'], 'none'],
  ['SE', 'السويد', 'Sweden', 'ستوكهولم', 'Stockholm', 'europe', 'cross_nordic', ['#006AA7', '#FECC00'], 'none'],
  ['NO', 'النرويج', 'Norway', 'أوسلو', 'Oslo', 'europe', 'cross_nordic', ['#BA0C2F', '#00205B', '#FFFFFF'], 'none'],
  ['DK', 'الدنمارك', 'Denmark', 'كوبنهاغن', 'Copenhagen', 'europe', 'cross_nordic', ['#C60C30', '#FFFFFF'], 'none'],
  ['FI', 'فنلندا', 'Finland', 'هلسنكي', 'Helsinki', 'europe', 'cross_nordic', ['#FFFFFF', '#003580'], 'none'],
  ['IS', 'آيسلندا', 'Iceland', 'ريكيافيك', 'Reykjavik', 'europe', 'cross_nordic', ['#02529C', '#DC1E35', '#FFFFFF'], 'none'],
  ['IE', 'أيرلندا', 'Ireland', 'دبلن', 'Dublin', 'europe', 'v3', ['#169B62', '#FFFFFF', '#FF883E'], 'none'],
  ['PL', 'بولندا', 'Poland', 'وارسو', 'Warsaw', 'europe', 'h2', ['#FFFFFF', '#DC143C'], 'none'],
  ['CZ', 'التشيك', 'Czechia', 'براغ', 'Prague', 'europe', 'h2_triangle', ['#FFFFFF', '#D7141A', '#11457E'], 'none'],
  ['SK', 'سلوفاكيا', 'Slovakia', 'براتيسلافا', 'Bratislava', 'europe', 'h3', ['#FFFFFF', '#0B4EA2', '#EE1C25'], 'none'],
  ['HU', 'المجر', 'Hungary', 'بودابست', 'Budapest', 'europe', 'h3', ['#CD2A3E', '#FFFFFF', '#436F4D'], 'none'],
  ['RO', 'رومانيا', 'Romania', 'بوخارست', 'Bucharest', 'europe', 'v3', ['#002B7F', '#FCD116', '#CE1126'], 'none'],
  ['BG', 'بلغاريا', 'Bulgaria', 'صوفيا', 'Sofia', 'europe', 'h3', ['#FFFFFF', '#00966E', '#D62612'], 'none'],
  ['GR', 'اليونان', 'Greece', 'أثينا', 'Athens', 'europe', 'canton_stars', ['#0D5EAF', '#FFFFFF'], 'cross', '#FFFFFF'],
  ['RU', 'روسيا', 'Russia', 'موسكو', 'Moscow', 'europe', 'h3', ['#FFFFFF', '#0039A6', '#D52B1E'], 'none'],
  ['UA', 'أوكرانيا', 'Ukraine', 'كييف', 'Kyiv', 'europe', 'h2', ['#005BBB', '#FFD500'], 'none'],
  ['BY', 'بيلاروس', 'Belarus', 'مينسك', 'Minsk', 'europe', 'h2', ['#C8313E', '#4AA657'], 'none'],
  ['RS', 'صربيا', 'Serbia', 'بلغراد', 'Belgrade', 'europe', 'h3', ['#C6363C', '#0C4076', '#FFFFFF'], 'none'],
  ['HR', 'كرواتيا', 'Croatia', 'زغرب', 'Zagreb', 'europe', 'h3', ['#FF0000', '#FFFFFF', '#171796'], 'none'],
  ['SI', 'سلوفينيا', 'Slovenia', 'ليوبليانا', 'Ljubljana', 'europe', 'h3', ['#FFFFFF', '#005DA4', '#ED1C24'], 'none'],
  ['BA', 'البوسنة والهرسك', 'Bosnia and Herzegovina', 'سراييفو', 'Sarajevo', 'europe', 'v2', ['#002395', '#FECB00'], 'stars5', '#FFFFFF'],
  ['ME', 'الجبل الأسود', 'Montenegro', 'بودغوريتسا', 'Podgorica', 'europe', 'solid_symbol', ['#C40308'], 'eagle', '#D4AF37'],
  ['AL', 'ألبانيا', 'Albania', 'تيرانا', 'Tirana', 'europe', 'solid_symbol', ['#E41E20'], 'eagle', '#000000'],
  ['MK', 'مقدونيا الشمالية', 'North Macedonia', 'سكوبيه', 'Skopje', 'europe', 'solid_symbol', ['#D20000'], 'sun', '#FFE600'],
  ['LT', 'ليتوانيا', 'Lithuania', 'فيلنيوس', 'Vilnius', 'europe', 'h3', ['#FDB913', '#006A44', '#C1272D'], 'none'],
  ['LV', 'لاتفيا', 'Latvia', 'ريغا', 'Riga', 'europe', 'h3', ['#9E3039', '#FFFFFF', '#9E3039'], 'none'],
  ['EE', 'إستونيا', 'Estonia', 'تالين', 'Tallinn', 'europe', 'h3', ['#0072CE', '#000000', '#FFFFFF'], 'none'],
  ['MD', 'مولدوفا', 'Moldova', 'كيشيناو', 'Chisinau', 'europe', 'v3', ['#0046AE', '#FFD200', '#CC092F'], 'eagle', '#966126'],
  ['LU', 'لوكسمبورغ', 'Luxembourg', 'لوكسمبورغ', 'Luxembourg City', 'europe', 'h3', ['#EA141D', '#FFFFFF', '#00A1DE'], 'none'],
  ['MT', 'مالطا', 'Malta', 'فاليتا', 'Valletta', 'europe', 'v2', ['#FFFFFF', '#CF142B'], 'cross', '#9CA3AF'],
  ['CY', 'قبرص', 'Cyprus', 'نيقوسيا', 'Nicosia', 'europe', 'solid_symbol', ['#FFFFFF'], 'cedar', '#D57800'],
  ['MC', 'موناكو', 'Monaco', 'موناكو', 'Monaco', 'europe', 'h2', ['#CE1126', '#FFFFFF'], 'none'],
  ['AD', 'أندورا', 'Andorra', 'أندورا لا فيلا', 'Andorra la Vella', 'europe', 'v3', ['#10069F', '#FEDD00', '#D50032'], 'none'],
  ['SM', 'سان مارينو', 'San Marino', 'سان مارينو', 'San Marino', 'europe', 'h2', ['#FFFFFF', '#5EB6E4'], 'none'],
  ['LI', 'ليختنشتاين', 'Liechtenstein', 'فادوتس', 'Vaduz', 'europe', 'h2', ['#002B7F', '#CE1126'], 'none'],
  ['VA', 'الفاتيكان', 'Vatican City', 'الفاتيكان', 'Vatican City', 'europe', 'v2', ['#FFE000', '#FFFFFF'], 'none'],

  // Asia
  ['TR', 'تركيا', 'Turkey', 'أنقرة', 'Ankara', 'asia', 'solid_symbol', ['#E30A17'], 'crescent_star', '#FFFFFF'],
  ['JP', 'اليابان', 'Japan', 'طوكيو', 'Tokyo', 'asia', 'circle_center', ['#FFFFFF', '#BC002D'], 'circle'],
  ['CN', 'الصين', 'China', 'بكين', 'Beijing', 'asia', 'solid_symbol', ['#DE2910'], 'stars5', '#FFDE00'],
  ['KR', 'كوريا الجنوبية', 'South Korea', 'سيول', 'Seoul', 'asia', 'circle_center', ['#FFFFFF', '#CD2E3A'], 'circle'],
  ['KP', 'كوريا الشمالية', 'North Korea', 'بيونغيانغ', 'Pyongyang', 'asia', 'h3', ['#024FA2', '#ED1C27', '#024FA2'], 'star', '#FFFFFF'],
  ['IN', 'الهند', 'India', 'نيودلهي', 'New Delhi', 'asia', 'h3', ['#FF9933', '#FFFFFF', '#138808'], 'circle', '#000080'],
  ['PK', 'باكستان', 'Pakistan', 'إسلام أباد', 'Islamabad', 'asia', 'v2', ['#FFFFFF', '#01411C'], 'crescent_star', '#FFFFFF'],
  ['BD', 'بنغلاديش', 'Bangladesh', 'دكا', 'Dhaka', 'asia', 'circle_center', ['#006A4E', '#F42A41'], 'circle'],
  ['ID', 'إندونيسيا', 'Indonesia', 'جاكرتا', 'Jakarta', 'asia', 'h2', ['#FF0000', '#FFFFFF'], 'none'],
  ['MY', 'ماليزيا', 'Malaysia', 'كوالالمبور', 'Kuala Lumpur', 'asia', 'canton_stars', ['#CC0001', '#FFFFFF', '#010066'], 'crescent_star', '#FFCC00'],
  ['SG', 'سنغافورة', 'Singapore', 'سنغافورة', 'Singapore', 'asia', 'h2', ['#EF3340', '#FFFFFF'], 'crescent_star', '#FFFFFF'],
  ['TH', 'تايلاند', 'Thailand', 'بانكوك', 'Bangkok', 'asia', 'h3', ['#A51931', '#FFFFFF', '#2D2A4A'], 'none'],
  ['VN', 'فيتنام', 'Vietnam', 'هانوي', 'Hanoi', 'asia', 'solid_symbol', ['#DA251D'], 'star', '#FFFF00'],
  ['PH', 'الفلبين', 'Philippines', 'مانيلا', 'Manila', 'asia', 'h2_triangle', ['#0038A8', '#CE1126', '#FFFFFF'], 'sun', '#FCD116'],
  ['IR', 'إيران', 'Iran', 'طهران', 'Tehran', 'asia', 'h3', ['#239F40', '#FFFFFF', '#DA0000'], 'none'],
  ['AF', 'أفغانستان', 'Afghanistan', 'كابل', 'Kabul', 'asia', 'h3', ['#000000', '#BF0000', '#009900'], 'none'],
  ['KZ', 'كازاخستان', 'Kazakhstan', 'أستانا', 'Astana', 'asia', 'solid_symbol', ['#00AFCA'], 'sun', '#FEC50C'],
  ['UZ', 'أوزبكستان', 'Uzbekistan', 'طشقند', 'Tashkent', 'asia', 'h3', ['#0099B5', '#FFFFFF', '#1EB53A'], 'crescent_star', '#FFFFFF'],
  ['AZ', 'أذربيجان', 'Azerbaijan', 'باكو', 'Baku', 'asia', 'h3', ['#00B5E2', '#EF3340', '#509E2F'], 'crescent_star', '#FFFFFF'],
  ['GE', 'جورجيا', 'Georgia', 'تبليسي', 'Tbilisi', 'asia', 'cross_center', ['#FFFFFF', '#FF0000'], 'cross', '#FF0000'],
  ['AM', 'أرمينيا', 'Armenia', 'يريفان', 'Yerevan', 'asia', 'h3', ['#D90012', '#0033A0', '#F2A800'], 'none'],
  ['TM', 'تركمانستان', 'Turkmenistan', 'عشق أباد', 'Ashgabat', 'asia', 'solid_symbol', ['#00843D'], 'crescent_star', '#FFFFFF'],
  ['KG', 'قيرغيزستان', 'Kyrgyzstan', 'بشكيك', 'Bishkek', 'asia', 'solid_symbol', ['#E8112D'], 'sun', '#FFEF00'],
  ['TJ', 'طاجيكستان', 'Tajikistan', 'دوشنبه', 'Dushanbe', 'asia', 'h3', ['#CC0000', '#FFFFFF', '#006600'], 'stars5', '#F8C300'],
  ['MN', 'منغوليا', 'Mongolia', 'أولان باتور', 'Ulaanbaatar', 'asia', 'v3', ['#C4272F', '#015197', '#C4272F'], 'sun', '#F9CF02'],
  ['NP', 'نيبال', 'Nepal', 'كاتماندو', 'Kathmandu', 'asia', 'solid_symbol', ['#DC143C'], 'sun', '#FFFFFF'],
  ['LK', 'سريلانكا', 'Sri Lanka', 'سري جاياواردينيبورا كوتي', 'Sri Jayawardenepura Kotte', 'asia', 'v2', ['#FFBE29', '#8D153A'], 'none'],
  ['MM', 'ميانمار', 'Myanmar', 'نايبيداو', 'Naypyidaw', 'asia', 'h3', ['#FECB00', '#34B233', '#EA2839'], 'star', '#FFFFFF'],
  ['KH', 'كمبوديا', 'Cambodia', 'بنوم بنه', 'Phnom Penh', 'asia', 'h3', ['#032EA1', '#E00025', '#032EA1'], 'none'],
  ['LA', 'لاوس', 'Laos', 'فيينتيان', 'Vientiane', 'asia', 'h3', ['#CE1126', '#002868', '#CE1126'], 'circle', '#FFFFFF'],
  ['BN', 'بروناي', 'Brunei', 'بندر سري بكاوان', 'Bandar Seri Begawan', 'asia', 'diag3', ['#F7E017', '#FFFFFF', '#000000'], 'crescent_star', '#CF1126'],
  ['MV', 'المالديف', 'Maldives', 'ماليه', 'Male', 'asia', 'solid_symbol', ['#D21034'], 'crescent_star', '#FFFFFF'],
  ['BT', 'بوتان', 'Bhutan', 'تيمفو', 'Thimphu', 'asia', 'diag3', ['#FFD520', '#FF4E12', '#FF4E12'], 'none'],
  ['TL', 'تيمور الشرقية', 'Timor-Leste', 'ديلي', 'Dili', 'asia', 'h2_triangle', ['#DC241F', '#DC241F', '#000000'], 'star', '#FFFFFF'],

  // Africa (non-Arab League + full continent)
  ['NG', 'نيجيريا', 'Nigeria', 'أبوجا', 'Abuja', 'africa', 'v3', ['#008751', '#FFFFFF', '#008751'], 'none'],
  ['ZA', 'جنوب أفريقيا', 'South Africa', 'بريتوريا', 'Pretoria', 'africa', 'h3_triangle', ['#E03C31', '#007749', '#001489', '#000000'], 'none'],
  ['KE', 'كينيا', 'Kenya', 'نيروبي', 'Nairobi', 'africa', 'h3', ['#000000', '#BB0000', '#006600'], 'shield' as never],
  ['ET', 'إثيوبيا', 'Ethiopia', 'أديس أبابا', 'Addis Ababa', 'africa', 'h3', ['#078930', '#FCDD09', '#DA121A'], 'star', '#0F47AF'],
  ['GH', 'غانا', 'Ghana', 'أكرا', 'Accra', 'africa', 'h3', ['#CF0921', '#FCD20F', '#006B3D'], 'star', '#000000'],
  ['SN', 'السنغال', 'Senegal', 'داكار', 'Dakar', 'africa', 'v3', ['#00853F', '#FDEF42', '#E31B23'], 'star', '#00853F'],
  ['CI', 'ساحل العاج', 'Ivory Coast', 'ياموسوكرو', 'Yamoussoukro', 'africa', 'v3', ['#F77F00', '#FFFFFF', '#009E60'], 'none'],
  ['CM', 'الكاميرون', 'Cameroon', 'ياوندي', 'Yaounde', 'africa', 'v3', ['#007A5E', '#CE1126', '#FCD116'], 'star', '#FCD116'],
  ['TZ', 'تنزانيا', 'Tanzania', 'دودوما', 'Dodoma', 'africa', 'diag3', ['#1EB53A', '#000000', '#00A3DD'], 'none'],
  ['UG', 'أوغندا', 'Uganda', 'كامبالا', 'Kampala', 'africa', 'h3', ['#000000', '#FCDC04', '#D90000'], 'circle', '#FFFFFF'],
  ['RW', 'رواندا', 'Rwanda', 'كيغالي', 'Kigali', 'africa', 'h3', ['#00A1DE', '#FAD201', '#20603D'], 'sun', '#FAD201'],
  ['ML', 'مالي', 'Mali', 'باماكو', 'Bamako', 'africa', 'v3', ['#14B53A', '#FCD116', '#CE1126'], 'none'],
  ['NE', 'النيجر', 'Niger', 'نيامي', 'Niamey', 'africa', 'h3', ['#E05206', '#FFFFFF', '#0DB02B'], 'circle', '#E05206'],
  ['BF', 'بوركينا فاسو', 'Burkina Faso', 'واغادوغو', 'Ouagadougou', 'africa', 'h2', ['#EF2B2D', '#009E49'], 'star', '#FCD116'],
  ['TD', 'تشاد', 'Chad', 'نجامينا', "N'Djamena", 'africa', 'v3', ['#002664', '#FECB00', '#C60C30'], 'none'],
  ['GN', 'غينيا', 'Guinea', 'كوناكري', 'Conakry', 'africa', 'v3', ['#CE1126', '#FCD116', '#009460'], 'none'],
  ['BJ', 'بنين', 'Benin', 'بورتو نوفو', 'Porto-Novo', 'africa', 'h2_triangle', ['#FCD116', '#E8112D', '#008751'], 'none'],
  ['TG', 'توغو', 'Togo', 'لومي', 'Lome', 'africa', 'canton_stars', ['#006A4E', '#FFCE00', '#D21034'], 'star', '#FFFFFF'],
  ['CD', 'الكونغو الديمقراطية', 'DR Congo', 'كينشاسا', 'Kinshasa', 'africa', 'diag3', ['#007FFF', '#CE1021', '#007FFF'], 'star', '#F7D618'],
  ['CG', 'الكونغو', 'Republic of the Congo', 'برازافيل', 'Brazzaville', 'africa', 'diag3', ['#009543', '#FBDE4A', '#DC241F'], 'none'],
  ['AO', 'أنغولا', 'Angola', 'لواندا', 'Luanda', 'africa', 'h2', ['#CC092F', '#000000'], 'star', '#FFCB00'],
  ['MZ', 'موزمبيق', 'Mozambique', 'مابوتو', 'Maputo', 'africa', 'h3_triangle', ['#007168', '#000000', '#FCE100', '#D21034'], 'star', '#FCE100'],
  ['ZM', 'زامبيا', 'Zambia', 'لوساكا', 'Lusaka', 'africa', 'solid_symbol', ['#198A00'], 'eagle', '#EF7D00'],
  ['ZW', 'زيمبابوي', 'Zimbabwe', 'هراري', 'Harare', 'africa', 'h3_triangle', ['#006400', '#FFD200', '#D40000', '#FFFFFF'], 'star', '#D40000'],
  ['BW', 'بوتسوانا', 'Botswana', 'غابورون', 'Gaborone', 'africa', 'h3', ['#75AADB', '#000000', '#75AADB'], 'none'],
  ['NA', 'ناميبيا', 'Namibia', 'ويندهوك', 'Windhoek', 'africa', 'diag3', ['#003580', '#D21034', '#009543'], 'sun', '#FFCE00'],
  ['MG', 'مدغشقر', 'Madagascar', 'أنتاناناريفو', 'Antananarivo', 'africa', 'h2_triangle', ['#FC3D32', '#007E3A', '#FFFFFF'], 'none'],
  ['MU', 'موريشيوس', 'Mauritius', 'بورت لويس', 'Port Louis', 'africa', 'h3', ['#EA2839', '#1A206D', '#00A551'], 'none'],
  ['SC', 'سيشل', 'Seychelles', 'فيكتوريا', 'Victoria', 'africa', 'diag3', ['#003F87', '#FCD856', '#007A3D'], 'none'],
  ['GA', 'الغابون', 'Gabon', 'ليبرفيل', 'Libreville', 'africa', 'h3', ['#009E60', '#FCD116', '#3A75C4'], 'none'],
  ['GQ', 'غينيا الاستوائية', 'Equatorial Guinea', 'مالابو', 'Malabo', 'africa', 'h3_triangle', ['#3E9A00', '#FFFFFF', '#E32118', '#0073CE'], 'none'],
  ['GM', 'غامبيا', 'Gambia', 'بانجول', 'Banjul', 'africa', 'h3', ['#CE1126', '#0C1C8C', '#3A7728'], 'none'],
  ['SL', 'سيراليون', 'Sierra Leone', 'فريتاون', 'Freetown', 'africa', 'h3', ['#1EB53A', '#FFFFFF', '#0072C6'], 'none'],
  ['LR', 'ليبيريا', 'Liberia', 'مونروفيا', 'Monrovia', 'africa', 'canton_stars', ['#BF0A30', '#FFFFFF', '#002868'], 'star', '#FFFFFF'],
  ['GW', 'غينيا بيساو', 'Guinea-Bissau', 'بيساو', 'Bissau', 'africa', 'h2_triangle', ['#FCD116', '#009E49', '#CE1126'], 'star', '#000000'],
  ['CV', 'الرأس الأخضر', 'Cabo Verde', 'برايا', 'Praia', 'africa', 'h3', ['#003893', '#CF2027', '#003893'], 'stars5', '#F7D116'],
  ['MW', 'مالاوي', 'Malawi', 'ليلونغوي', 'Lilongwe', 'africa', 'h3', ['#000000', '#CE1126', '#339E35'], 'sun', '#CE1126'],
  ['BI', 'بوروندي', 'Burundi', 'غيتيغا', 'Gitega', 'africa', 'saltire', ['#CE1126', '#1EB53A', '#FFFFFF'], 'stars5', '#CE1126'],
  ['ER', 'إريتريا', 'Eritrea', 'أسمرة', 'Asmara', 'africa', 'h2_triangle', ['#12AD2B', '#4189DD', '#EA0437'], 'none'],
  ['SS', 'جنوب السودان', 'South Sudan', 'جوبا', 'Juba', 'africa', 'h3_triangle', ['#000000', '#DA121A', '#078930', '#0F47AF'], 'star', '#FCDD09'],
  ['CF', 'أفريقيا الوسطى', 'Central African Republic', 'بانغي', 'Bangui', 'africa', 'h3', ['#003082', '#FFFFFF', '#289728'], 'star', '#FFCE00'],
  ['LS', 'ليسوتو', 'Lesotho', 'ماسيرو', 'Maseru', 'africa', 'h3', ['#00209F', '#FFFFFF', '#009543'], 'none'],
  ['SZ', 'إسواتيني', 'Eswatini', 'مباباني', 'Mbabane', 'africa', 'h3', ['#3E5EB9', '#B10C0C', '#3E5EB9'], 'none'],
  ['ST', 'ساو تومي وبرينسيب', 'Sao Tome and Principe', 'ساو تومي', 'Sao Tome', 'africa', 'h3_triangle', ['#12AD2B', '#FFCE00', '#12AD2B', '#D21034'], 'star', '#000000'],

  // Americas
  ['US', 'الولايات المتحدة', 'United States', 'واشنطن العاصمة', 'Washington, D.C.', 'americas', 'canton_stars', ['#B22234', '#FFFFFF', '#3C3B6E'], 'stars5', '#FFFFFF'],
  ['CA', 'كندا', 'Canada', 'أوتاوا', 'Ottawa', 'americas', 'v3', ['#FF0000', '#FFFFFF', '#FF0000'], 'maple', '#FF0000'],
  ['MX', 'المكسيك', 'Mexico', 'مكسيكو سيتي', 'Mexico City', 'americas', 'v3', ['#006847', '#FFFFFF', '#CE1126'], 'eagle', '#6B4226'],
  ['BR', 'البرازيل', 'Brazil', 'برازيليا', 'Brasilia', 'americas', 'solid_symbol', ['#009C3B'], 'diamond', '#FFDF00'],
  ['AR', 'الأرجنتين', 'Argentina', 'بوينس آيرس', 'Buenos Aires', 'americas', 'h3', ['#74ACDF', '#FFFFFF', '#74ACDF'], 'sun', '#F6B40E'],
  ['CO', 'كولومبيا', 'Colombia', 'بوغوتا', 'Bogota', 'americas', 'h3', ['#FCD116', '#003893', '#CE1126'], 'none'],
  ['CL', 'تشيلي', 'Chile', 'سانتياغو', 'Santiago', 'americas', 'canton_stars', ['#D52B1E', '#FFFFFF', '#0039A6'], 'star', '#FFFFFF'],
  ['PE', 'بيرو', 'Peru', 'ليما', 'Lima', 'americas', 'v3', ['#D91023', '#FFFFFF', '#D91023'], 'none'],
  ['VE', 'فنزويلا', 'Venezuela', 'كاراكاس', 'Caracas', 'americas', 'h3', ['#FFCC00', '#00247D', '#CF142B'], 'stars5', '#FFFFFF'],
  ['EC', 'الإكوادور', 'Ecuador', 'كيتو', 'Quito', 'americas', 'h3', ['#FFD100', '#0033A0', '#EF3340'], 'none'],
  ['BO', 'بوليفيا', 'Bolivia', 'سوكري', 'Sucre', 'americas', 'h3', ['#D52B1E', '#F9E300', '#007934'], 'none'],
  ['PY', 'باراغواي', 'Paraguay', 'أسونسيون', 'Asuncion', 'americas', 'h3', ['#D52B1E', '#FFFFFF', '#0038A8'], 'circle', '#FCD116'],
  ['UY', 'أوروغواي', 'Uruguay', 'مونتيفيديو', 'Montevideo', 'americas', 'canton_stars', ['#0038A8', '#FFFFFF', '#FFFFFF'], 'sun', '#FCD116'],
  ['CU', 'كوبا', 'Cuba', 'هافانا', 'Havana', 'americas', 'h3_triangle', ['#002A8F', '#FFFFFF', '#002A8F', '#CF142B'], 'star', '#FFFFFF'],
  ['DO', 'الدومينيكان', 'Dominican Republic', 'سانتو دومينغو', 'Santo Domingo', 'americas', 'cross_center', ['#002D62', '#FFFFFF', '#CE1126'], 'none'],
  ['JM', 'جامايكا', 'Jamaica', 'كينغستون', 'Kingston', 'americas', 'saltire', ['#009B3A', '#000000', '#FED100'], 'none'],
  ['HT', 'هايتي', 'Haiti', 'بورت أو برنس', 'Port-au-Prince', 'americas', 'h2', ['#00209F', '#D21034'], 'none'],
  ['PA', 'بنما', 'Panama', 'بنما سيتي', 'Panama City', 'americas', 'cross_center', ['#FFFFFF', '#072357', '#DA121A'], 'star', '#072357'],
  ['CR', 'كوستاريكا', 'Costa Rica', 'سان خوسيه', 'San Jose', 'americas', 'h3', ['#002B7F', '#CE1126', '#002B7F'], 'none'],
  ['GT', 'غواتيمالا', 'Guatemala', 'غواتيمالا سيتي', 'Guatemala City', 'americas', 'v3', ['#4997D0', '#FFFFFF', '#4997D0'], 'none'],
  ['HN', 'هندوراس', 'Honduras', 'تيغوسيغالبا', 'Tegucigalpa', 'americas', 'h3', ['#00BCE4', '#FFFFFF', '#00BCE4'], 'stars5', '#00BCE4'],
  ['SV', 'السلفادور', 'El Salvador', 'سان سلفادور', 'San Salvador', 'americas', 'h3', ['#0047AB', '#FFFFFF', '#0047AB'], 'circle', '#D4AF37'],
  ['NI', 'نيكاراغوا', 'Nicaragua', 'ماناغوا', 'Managua', 'americas', 'h3', ['#0067C6', '#FFFFFF', '#0067C6'], 'none'],
  ['TT', 'ترينيداد وتوباغو', 'Trinidad and Tobago', 'بورت أوف سبين', 'Port of Spain', 'americas', 'diag3', ['#CE1126', '#000000', '#CE1126'], 'none'],
  ['BB', 'باربادوس', 'Barbados', 'بريدجتاون', 'Bridgetown', 'americas', 'v3', ['#00267F', '#FFC726', '#00267F'], 'none'],
  ['BS', 'الباهاماس', 'Bahamas', 'ناساو', 'Nassau', 'americas', 'h3_triangle', ['#00778B', '#FFC72C', '#00778B', '#000000'], 'none'],
  ['BZ', 'بليز', 'Belize', 'بلموبان', 'Belmopan', 'americas', 'h3', ['#D90F19', '#171696', '#D90F19'], 'circle', '#FFFFFF'],
  ['GY', 'غيانا', 'Guyana', 'جورجتاون', 'Georgetown', 'americas', 'h2_triangle', ['#009E49', '#009E49', '#CE1126'], 'none'],
  ['SR', 'سورينام', 'Suriname', 'باراماريبو', 'Paramaribo', 'americas', 'h3', ['#377E3F', '#B40A2D', '#377E3F'], 'star', '#ECC81D'],

  // Oceania
  ['AU', 'أستراليا', 'Australia', 'كانبيرا', 'Canberra', 'oceania', 'canton_stars', ['#00008B', '#FFFFFF', '#FF0000'], 'stars5', '#FFFFFF'],
  ['NZ', 'نيوزيلندا', 'New Zealand', 'ويلينغتون', 'Wellington', 'oceania', 'canton_stars', ['#00247D', '#FFFFFF', '#CC142B'], 'stars5', '#CC142B'],
  ['PG', 'بابوا غينيا الجديدة', 'Papua New Guinea', 'بورت مورسبي', 'Port Moresby', 'oceania', 'diag3', ['#CE1126', '#000000', '#000000'], 'stars5', '#FFFFFF'],
  ['FJ', 'فيجي', 'Fiji', 'سوفا', 'Suva', 'oceania', 'canton_stars', ['#68BFE5', '#FFFFFF', '#CE1126'], 'none'],
  ['WS', 'ساموا', 'Samoa', 'أبيا', 'Apia', 'oceania', 'canton_stars', ['#CE1126', '#002B7F', '#002B7F'], 'stars5', '#FFFFFF'],
  ['TO', 'تونغا', 'Tonga', 'نوكو ألوفا', "Nuku'alofa", 'oceania', 'canton_stars', ['#C10000', '#FFFFFF', '#FFFFFF'], 'cross', '#C10000'],
  ['VU', 'فانواتو', 'Vanuatu', 'بورت فيلا', 'Port Vila', 'oceania', 'h2_triangle', ['#D21034', '#009543', '#000000'], 'none'],
  ['SB', 'جزر سليمان', 'Solomon Islands', 'هونيارا', 'Honiara', 'oceania', 'diag3', ['#0051BA', '#FCD116', '#215B33'], 'stars5', '#FFFFFF'],
  ['PW', 'بالاو', 'Palau', 'نغيرولمود', 'Ngerulmud', 'oceania', 'circle_center', ['#0085CA', '#FFD100'], 'circle'],
  ['FM', 'ميكرونيزيا', 'Micronesia', 'باليكير', 'Palikir', 'oceania', 'solid_symbol', ['#75B2DD'], 'stars5', '#FFFFFF'],
  ['MH', 'جزر مارشال', 'Marshall Islands', 'ماجورو', 'Majuro', 'oceania', 'diag3', ['#003893', '#DD7500', '#003893'], 'sun', '#FFFFFF'],
  ['KI', 'كيريباتي', 'Kiribati', 'تاراوا', 'Tarawa', 'oceania', 'h2', ['#CE1126', '#003F87'], 'sun', '#FCD116'],
  ['NR', 'ناورو', 'Nauru', 'يارين', 'Yaren', 'oceania', 'h3', ['#002B7F', '#FFC61E', '#002B7F'], 'star', '#FFFFFF'],
  ['TV', 'توفالو', 'Tuvalu', 'فونافوتي', 'Funafuti', 'oceania', 'canton_stars', ['#009CDE', '#FFFFFF', '#CE1126'], 'stars5', '#FFCE00'],
];

export const WORLD_COUNTRIES_AND_CAPITALS: WorldCountryMeta[] = RAW_COUNTRIES.map((row) => ({
  code: row[0],
  nameAr: row[1],
  nameEn: row[2],
  capitalAr: row[3],
  capitalEn: row[4],
  region: row[5],
  pattern: row[6],
  colors: row[7],
  symbol: row[8] || 'none',
  symbolColor: row[9] || '#FFFFFF',
}));

const flagSvgCache = new Map<string, string>();

function renderFlagSymbolSvg(symbol: WorldCountryMeta['symbol'], color: string): string {
  if (!symbol || symbol === 'none') return '';
  if (symbol === 'crescent_star') {
    return `<g fill="${color}">
      <path d="M52 24 A13 13 0 1 0 52 46 A10 10 0 1 1 52 24 Z"/>
      <polygon points="58,31 59.5,35 63.5,35 60.2,37.4 61.4,41.2 58,38.9 54.6,41.2 55.8,37.4 52.5,35 56.5,35"/>
    </g>`;
  }
  if (symbol === 'star') {
    return `<polygon fill="${color}" points="50,24 52.8,32 61,32 54.4,36.8 56.9,44.8 50,39.9 43.1,44.8 45.6,36.8 39,32 47.2,32"/>`;
  }
  if (symbol === 'stars5') {
    return `<g fill="${color}">
      <circle cx="24" cy="18" r="2.2"/><circle cx="32" cy="14" r="1.8"/><circle cx="36" cy="21" r="1.8"/><circle cx="31" cy="27" r="1.8"/><circle cx="22" cy="25" r="1.8"/>
    </g>`;
  }
  if (symbol === 'sun') {
    return `<g fill="${color}">
      <circle cx="50" cy="35" r="7.5"/>
      <circle cx="50" cy="35" r="11" fill="none" stroke="${color}" stroke-width="2" stroke-dasharray="2.5 3"/>
    </g>`;
  }
  if (symbol === 'cross') {
    return `<path fill="${color}" d="M46 25 H54 V31 H60 V39 H54 V45 H46 V39 H40 V31 H46 Z"/>`;
  }
  if (symbol === 'maple') {
    return `<path fill="${color}" d="M50 20 L53 28 L61 27 L56 34 L61 39 L51 39 L51 48 H49 L49 39 L39 39 L44 34 L39 27 L47 28 Z"/>`;
  }
  if (symbol === 'cedar') {
    return `<g fill="${color}">
      <polygon points="50,21 60,34 55,34 62,42 38,42 45,34 40,34"/>
      <rect x="48.5" y="42" width="3" height="5"/>
    </g>`;
  }
  if (symbol === 'sword') {
    return `<g fill="${color}">
      <rect x="26" y="38" width="48" height="3" rx="1.5"/>
      <path d="M31 28 H69" stroke="${color}" stroke-width="2.5" stroke-dasharray="6 4"/>
    </g>`;
  }
  if (symbol === 'eagle') {
    return `<path fill="${color}" d="M50 26 L56 31 L61 29 L55 37 L53 44 L50 41 L47 44 L45 37 L39 29 L44 31 Z"/>`;
  }
  if (symbol === 'diamond') {
    return `<g>
      <polygon fill="${color}" points="50,14 82,35 50,56 18,35"/>
      <circle cx="50" cy="35" r="10.5" fill="#002776"/>
      <path d="M40 35 Q50 31 60 36" fill="none" stroke="#FFFFFF" stroke-width="2"/>
    </g>`;
  }
  if (symbol === 'circle') {
    return `<circle cx="50" cy="35" r="13" fill="${color}"/>`;
  }
  return '';
}

export function renderCountryFlagSvg(country: WorldCountryMeta): string {
  const c0 = country.colors[0] || '#1E293B';
  const c1 = country.colors[1] || '#FFFFFF';
  const c2 = country.colors[2] || c0;
  const c3 = country.colors[3] || c2;
  let body = '';

  switch (country.pattern) {
    case 'h2':
      body = `<rect width="100" height="35" fill="${c0}"/><rect y="35" width="100" height="35" fill="${c1}"/>`;
      break;
    case 'h3':
      body = `<rect width="100" height="23.4" fill="${c0}"/><rect y="23.3" width="100" height="23.4" fill="${c1}"/><rect y="46.6" width="100" height="23.4" fill="${c2}"/>`;
      break;
    case 'v2':
      body = `<rect width="50" height="70" fill="${c0}"/><rect x="50" width="50" height="70" fill="${c1}"/>`;
      break;
    case 'v3':
      body = `<rect width="33.4" height="70" fill="${c0}"/><rect x="33.3" width="33.4" height="70" fill="${c1}"/><rect x="66.6" width="33.4" height="70" fill="${c2}"/>`;
      break;
    case 'h3_triangle':
      body = `<rect width="100" height="23.4" fill="${c0}"/><rect y="23.3" width="100" height="23.4" fill="${c1}"/><rect y="46.6" width="100" height="23.4" fill="${c2}"/><polygon points="0,0 44,35 0,70" fill="${c3}"/>`;
      break;
    case 'h2_triangle':
      body = `<rect width="100" height="35" fill="${c0}"/><rect y="35" width="100" height="35" fill="${c1}"/><polygon points="0,0 46,35 0,70" fill="${c2}"/>`;
      break;
    case 'canton_stars':
      body = `<rect width="100" height="70" fill="${c1}"/>
        <rect y="0" width="100" height="10" fill="${c0}"/>
        <rect y="20" width="100" height="10" fill="${c0}"/>
        <rect y="40" width="100" height="10" fill="${c0}"/>
        <rect y="60" width="100" height="10" fill="${c0}"/>
        <rect width="46" height="36" fill="${c2}"/>`;
      break;
    case 'cross_nordic':
      body = `<rect width="100" height="70" fill="${c0}"/>
        ${c2 ? `<rect x="27" width="16" height="70" fill="${c2}"/><rect y="27" width="100" height="16" fill="${c2}"/>` : ''}
        <rect x="30" width="10" height="70" fill="${c1}"/><rect y="30" width="100" height="10" fill="${c1}"/>`;
      break;
    case 'cross_center':
      body = `<rect width="100" height="70" fill="${c0}"/>
        <rect x="43" width="14" height="70" fill="${c1}"/><rect y="28" width="100" height="14" fill="${c1}"/>
        ${country.colors[2] ? `<rect x="46" width="8" height="70" fill="${c2}"/><rect y="31" width="100" height="8" fill="${c2}"/>` : ''}`;
      break;
    case 'saltire':
      body = `<rect width="100" height="70" fill="${c0}"/>
        <path d="M0 0 L100 70 M100 0 L0 70" stroke="${c2 || c1}" stroke-width="12"/>
        <path d="M0 0 L100 70 M100 0 L0 70" stroke="${c1}" stroke-width="6"/>`;
      break;
    case 'diag3':
      body = `<rect width="100" height="70" fill="${c0}"/>
        <polygon points="0,70 100,0 100,26 26,70" fill="${c2}"/>
        <path d="M0 70 L100 0" stroke="${c1}" stroke-width="16"/>`;
      break;
    case 'circle_center':
      body = `<rect width="100" height="70" fill="${c0}"/><circle cx="50" cy="35" r="17" fill="${c1}"/>`;
      break;
    case 'solid_symbol':
    default:
      body = `<rect width="100" height="70" fill="${c0}"/>`;
      break;
  }

  const symbolSvg = country.pattern === 'circle_center' ? '' : renderFlagSymbolSvg(country.symbol, country.symbolColor || '#FFFFFF');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 70" width="200" height="140">
    <defs><clipPath id="fc"><rect x="2" y="2" width="96" height="66" rx="7"/></clipPath></defs>
    <g clip-path="url(#fc)">${body}${symbolSvg}</g>
    <rect x="2" y="2" width="96" height="66" rx="7" fill="none" stroke="rgba(15,23,42,0.22)" stroke-width="2.5"/>
  </svg>`;
}

export function getCountryFlagDataUrl(country: WorldCountryMeta): string {
  const key = country.code;
  const cached = flagSvgCache.get(key);
  if (cached) return cached;
  const svg = renderCountryFlagSvg(country);
  const uri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  flagSvgCache.set(key, uri);
  return uri;
}
