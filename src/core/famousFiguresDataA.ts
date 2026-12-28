// Part A of 2,000+ Famous Figures & Scientists Catalog
// Format: id|nameAr|nameEn|aliases|field|era|years|titleAr|countryAr|wikiSlug
export const RAW_FIGURES_PART_A = `
ibn_sina|ابن سينا|Ibn Sina|Avicenna,أبو علي الحسين بن سينا,الشيخ الرئيس|medicine|islamic_golden|980-1037|طبيب وفيلسوف ومؤلف القانون في الطب|بخارى|Avicenna
al_khwarizmi|الخوارزمي|Al-Khwarizmi|محمد بن موسى الخوارزمي,مؤسس الجبر|math_cs|islamic_golden|780-850|عالم رياضيات وفلك ومؤسس علم الجبر|بغداد|Muhammad_ibn_Musa_al-Khwarizmi
ibn_al_haytham|ابن الهيثم|Ibn al-Haytham|Alhazen,الحسن بن الهيثم,عالم البصريات|science|islamic_golden|965-1040|عالم فيزياء وبصريات ومؤسس المنهج التجريبي|البصرة|Ibn_al-Haytham
al_biruni|البيروني|Al-Biruni|أبو الريحان البيروني|science|islamic_golden|973-1048|عالم فلك ورياضيات وجغرافيا|خوارزم|Al-Biruni
jabir_ibn_hayyan|جابر بن حيان|Jabir ibn Hayyan|Geber,أبو الكيمياء|science|islamic_golden|721-815|عالم كيمياء ومؤسس الكيمياء التجريبية|الكوفة|Jabir_ibn_Hayyan
al_razi|أبو بكر الرازي|Abu Bakr al-Razi|Rhazes,الرازي|medicine|islamic_golden|865-925|طبيب وكيميائي وفيلسوف|الري|Abu_Bakr_al-Razi
ibn_khaldun|ابن خلدون|Ibn Khaldun|عبد الرحمن بن خلدون,مؤسس علم الاجتماع|philosophy|islamic_golden|1332-1406|مؤرخ ومؤسس علم الاجتماع|تونس|Ibn_Khaldun
ibn_rushd|ابن رشد|Ibn Rushd|Averroes,أبو الوليد ابن رشد|philosophy|islamic_golden|1126-1198|فيلسوف وطبيب وقاضٍ أندلسي|الأندلس|Averroes
al_zahrawi|الزهراوي|Al-Zahrawi|Abulcasis,أبو القاسم الزهراوي|medicine|islamic_golden|936-1013|رائد الجراحة الحديثة|الأندلس|Al-Zahrawi
ibn_al_nafis|ابن النفيس|Ibn al-Nafis|علاء الدين بن النفيس|medicine|islamic_golden|1213-1288|مكتشف الدورة الدموية الصغرى|دمشق|Ibn_al-Nafis
al_jazari|الجزري|Al-Jazari|بديع الزمان الجزري|inventor_tech|islamic_golden|1136-1206|مهندس ومخترع الساعات والآلات الآلية|الجزيرة الفراتية|Ismail_al-Jazari
al_idrisi|الإدريسي|Al-Idrisi|الشريف الإدريسي|science|islamic_golden|1100-1165|جغرافي ورسام خرائط|سبتة|Muhammad_al-Idrisi
abbas_ibn_firnas|عباس بن فرناس|Abbas ibn Firnas|ابن فرناس|inventor_tech|islamic_golden|810-887|عالم ومخترع ورائد الطيران|الأندلس|Abbas_ibn_Firnas
omar_khayyam|عمر الخيام|Omar Khayyam|غياث الدين عمر الخيام|math_cs|islamic_golden|1048-1131|عالم رياضيات وفلك وشاعر|نيسابور|Omar_Khayyam
al_farabi|الفارابي|Al-Farabi|أبو نصر الفارابي,المعلم الثاني|philosophy|islamic_golden|872-950|فيلسوف وعالم موسيقى ومنطق|فاراب|Al-Farabi
al_kindi|الكندي|Al-Kindi|أبو يوسف يعقوب الكندي|philosophy|islamic_golden|801-873|فيلسوف العرب وعالم رياضيات وكيمياء|الكوفة|Al-Kindi
al_battani|البتاني|Al-Battani|Albategnius,أبو عبد الله البتاني|science|islamic_golden|858-929|عالم فلك ورياضيات|حران|Al-Battani
thabit_ibn_qurra|ثابت بن قرة|Thabit ibn Qurra|ثابت بن قرة الحراني|math_cs|islamic_golden|826-901|عالم رياضيات وفلك ومترجم|حران|Thabit_ibn_Qurra
banu_musa|بنو موسى|Banu Musa|أبناء موسى بن شاكر|inventor_tech|islamic_golden|803-873|علماء هندسة ورياضيات|بغداد|Banu_Musa
al_sufi|عبد الرحمن الصوفي|Abd al-Rahman al-Sufi|Azophi,الصوفي|science|islamic_golden|903-986|عالم فلك وموثق مجرة المرأة المسلسلة|الري|Abd_al-Rahman_al-Sufi
ibn_yunus|ابن يونس|Ibn Yunus|أبو الحسن علي بن يونس|science|islamic_golden|950-1009|عالم فلك ورياضيات|مصر|Ibn_Yunus_astronomer
nasir_al_din_al_tusi|نصير الدين الطوسي|Nasir al-Din al-Tusi|الطوسي|math_cs|islamic_golden|1201-1274|عالم فلك ورياضيات|طوس|Nasir_al-Din_al-Tusi
al_kashi|غياث الدين الكاشي|Jamshid al-Kashi|الكاشي|math_cs|islamic_golden|1380-1429|عالم رياضيات وحاسب نسبة ط|كاشان|Jamshid_al-Kashi
ulugh_beg|أولوغ بك|Ulugh Beg|أولوغ بيك|science|islamic_golden|1394-1449|عالم فلك وحاكم سمرقند|سمرقند|Ulugh_Beg
ibn_battuta|ابن بطوطة|Ibn Battuta|شمس الدين بن بطوطة|space_explore|islamic_golden|1304-1369|رحالة ومؤرخ عالمي|طنجة|Ibn_Battuta
al_masudi|المسعودي|Al-Masudi|أبو الحسن المسعودي|history_leader|islamic_golden|896-956|مؤرخ وجغرافي ملقب بهيرودوت العرب|بغداد|Al-Masudi
al_jahiz|الجاحظ|Al-Jahiz|أبو عثمان الجاحظ|literature|islamic_golden|776-868|أديب وعالم طبيعة ومؤلف الحيوان|البصرة|Al-Jahiz
ibn_al_baytar|ابن البيطار|Ibn al-Baytar|ضياء الدين ابن البيطار|medicine|islamic_golden|1197-1248|عالم نبات وصيدلي|مالقة|Ibn_al-Baytar
ibn_zuhr|ابن زهر|Ibn Zuhr|Avenzoar,أبو مروان ابن زهر|medicine|islamic_golden|1094-1162|طبيب وجراح أندلسي|إشبيلية|Ibn_Zuhr
ibn_bajjah|ابن باجة|Ibn Bajjah|Avempace|philosophy|islamic_golden|1085-1138|فيلسوف وعالم أندلسي|سرقسطة|Ibn_Bajjah
ibn_tufail|ابن طفيل|Ibn Tufail|مؤلف حي بن يقظان|philosophy|islamic_golden|1105-1185|فيلسوف وطبيب أندلسي|غرناطة|Ibn_Tufail
al_ghazali|أبو حامد الغزالي|Al-Ghazali|الإمام الغزالي|philosophy|islamic_golden|1058-1111|فيلسوف وفقيه ومفكر|طوس|Al-Ghazali
ibn_hazm|ابن حزم|Ibn Hazm|ابن حزم الأندلسي|philosophy|islamic_golden|994-1064|فقيه وأديب ومفكر أندلسي|قرطبة|Ibn_Hazm
al_karaji|الكرجي|Al-Karaji|أبو بكر الكرجي|math_cs|islamic_golden|953-1029|عالم رياضيات وهندسة|بغداد|Al-Karaji
al_khazini|الخازني|Al-Khazini|عبد الرحمن الخازني|science|islamic_golden|1077-1155|عالم فيزياء وفلك وميزان الحكمة|مرو|Al-Khazini
ibn_al_shatir|ابن الشاطر|Ibn al-Shatir|علاء الدين بن الشاطر|science|islamic_golden|1304-1375|عالم فلك ومصمم الساعات الشمسية|دمشق|Ibn_al-Shatir
al_farghani|الفرغاني|Al-Farghani|Alfraganus|science|islamic_golden|805-870|عالم فلك ومهندس مقياس النيل|فرغانة|Al-Farghani
al_zarqali|الزرقالي|Al-Zarqali|Arzachel,إبراهيم الزرقالي|science|islamic_golden|1029-1087|عالم فلك ومخترع الصفيحة الزرقالية|طليطلة|Al-Zarqali
al_khujandi|الخجندي|Al-Khujandi|أبو محمود الخجندي|science|islamic_golden|940-1000|عالم فلك ورياضيات|خجند|Al-Khujandi
al_buzjani|أبو الوفاء البوزجاني|Abu al-Wafa Buzjani|البوزجاني|math_cs|islamic_golden|940-998|عالم رياضيات وعلم المثلثات|نيسابور|Abu_al-Wafa%27_Buzjani
al_umayyad_al_samawal|السموأل المغربي|Al-Samawal al-Maghribi|السموأل|math_cs|islamic_golden|1130-1180|عالم رياضيات وطبيب|بغداد|Al-Samawal_al-Maghribi
ibn_jubayr|ابن جبير|Ibn Jubayr|محمد بن جبير|space_explore|islamic_golden|1145-1217|رحالة وجغرافي وأديب|بلنسية|Ibn_Jubayr
al_dimashqi|شمس الدين الدمشقي|Al-Dimashqi|شيخ الربوة|science|islamic_golden|1256-1327|جغرافي ومؤرخ|دمشق|Al-Dimashqi
ahmad_ibn_majid|أحمد بن ماجد|Ahmad ibn Majid|أسد البحار|space_explore|islamic_golden|1421-1500|ملاح وجغرافي عربي|جلفار|Ahmad_ibn_Majid
fatima_al_fihri|فاطمة الفهرية|Fatima al-Fihri|أم البنين|history_leader|islamic_golden|800-880|مؤسسة جامعة القرويين|فاس|Fatima_al-Fihri
maryam_al_asturlabi|مريم الأسطرلابي|Mariam al-Astrulabi|مريم الإسطرلابية|science|islamic_golden|944-967|صانعة الإسطرلابات وعالمة فلك|حلب|Al-Ijliyyah
lubna_of_cordoba|لبنى القرطبية|Lubna of Cordoba|لبنى|math_cs|islamic_golden|930-984|عالمة رياضيات وخطاطة وأمينة مكتبة قرطبة|قرطبة|Lubna_of_C%C3%B3rdoba
sutayta_al_mahamili|ستيتة المحاملي|Sutayta al-Mahamili|ستيتة|math_cs|islamic_golden|940-987|عالمة رياضيات وفقيهة|بغداد|Sutayta_al-Mahamili
taqi_al_din|تقي الدين بن معروف|Taqi ad-Din Muhammad ibn Ma'ruf|تقي الدين الشامي|inventor_tech|islamic_golden|1526-1585|عالم فلك ومهندس ومخترع التوربين البخاري المبكر|دمشق|Taqi_ad-Din_Muhammad_ibn_Ma%27ruf
al_damiri|الدميري|Al-Damiri|كمال الدين الدميري|science|islamic_golden|1341-1405|عالم حيوان وفقيه|القاهرة|Al-Damiri
al_qalqashandi|القلقشندي|Al-Qalqashandi|أحمد القلقشندي|literature|islamic_golden|1355-1418|مؤلف موسوعة صبح الأعشى|القاهرة|Al-Qalqashandi
ibn_al_awam|ابن العوام|Ibn al-Awwam|أبو زكريا بن العوام|science|islamic_golden|1150-1200|عالم زراعة ونبات|إشبيلية|Ibn_al-Awwam
al_dinawari|الدينوري|Al-Dinawari|أبو حنيفة الدينوري|science|islamic_golden|828-896|عالم نبات وفلك ولغة|الدينور|Al-Dinawari
ibn_al_qayyim|ابن القيم|Ibn Qayyim al-Jawziyya|ابن قيم الجوزية|philosophy|islamic_golden|1292-1350|عالم وفقيه ومفكر|دمشق|Ibn_Qayyim_al-Jawziyya
ibn_taymiyyah|ابن تيمية|Ibn Taymiyyah|تقي الدين ابن تيمية|philosophy|islamic_golden|1263-1328|فقيه ومفكر إسلامي|حران|Ibn_Taymiyyah
al_shafii|الإمام الشافعي|Al-Shafi'i|محمد بن إدريس الشافعي|philosophy|islamic_golden|767-820|فقيه وأديب ومؤسس أصول الفقه|غزة|Al-Shafi%27i
al_bukhari|الإمام البخاري|Al-Bukhari|محمد بن إسماعيل البخاري|history_leader|islamic_golden|810-870|محدث ومؤرخ إسلامي|بخارى|Muhammad_al-Bukhari
sibawayh|سيبويه|Sibawayh|عمرو بن عثمان|literature|islamic_golden|760-796|إمام النحاة ومؤلف الكتاب|البصرة|Sibawayh
al_khalil_ibn_ahmad|الخليل بن أحمد الفراهيدي|Al-Khalil ibn Ahmad al-Farahidi|الفراهيدي|literature|islamic_golden|718-786|مؤسس علم العروض ومؤلف معجم العين|البصرة|Al-Khalil_ibn_Ahmad_al-Farahidi
al_mutanabbi|المتنبي|Al-Mutanabbi|أبو الطيب المتنبي|literature|islamic_golden|915-965|شاعر العربية الأكبر|الكوفة|Al-Mutanabbi
abu_al_ala_al_maarri|أبو العلاء المعري|Al-Ma'arri|المعري|literature|islamic_golden|973-1057|شاعر وفيلسوف عربي|معرة النعمان|Al-Ma%27arri
imru_al_qais|امرؤ القيس|Imru' al-Qais|الملك الضليل|literature|ancient|501-544|شاعر المعلقات الجاهلي|نجد|Imru%27_al-Qais
antara_ibn_shaddad|عنترة بن شداد|Antarah ibn Shaddad|عنترة|literature|ancient|525-608|فارس وشاعر المعلقات|نجد|Antarah_ibn_Shaddad
khansa|الخنساء|Al-Khansa|تماضر بنت عمرو|literature|ancient|575-645|شاعرة عربية مخضرمة|نجد|Al-Khansa
ibn_muqaffa|ابن المقفع|Ibn al-Muqaffa'|عبد الله بن المقفع|literature|islamic_golden|724-759|مترجم كليلة ودمنة وأديب|فارس|Ibn_al-Muqaffa%27
al_hariri|الحريري|Al-Hariri of Basra|أبو محمد القاسم الحريري|literature|islamic_golden|1054-1122|صاحب المقامات الحريرية|البصرة|Al-Hariri_of_Basra
wallada|ولادة بنت المستكفي|Wallada bint al-Mustakfi|ولادة|literature|islamic_golden|1001-1091|شاعرة وأديبة أندلسية|قرطبة|Wallada_bint_al-Mustakfi
ibn_zaydun|ابن زيدون|Ibn Zaydun|أبو الوليد بن زيدون|literature|islamic_golden|1003-1071|شاعر ووزير أندلسي|قرطبة|Ibn_Zaydun
lisana_al_din_ibn_al_khatib|لسان الدين بن الخطيب|Ibn al-Khatib|ابن الخطيب|history_leader|islamic_golden|1313-1374|وزير ومؤرخ وشاعر أندلسي|غرناطة|Ibn_al-Khatib
archimedes|أرخميدس|Archimedes|أرشميدس|math_cs|ancient|287BC-212BC|عالم رياضيات وفيزياء ومهندس إغريقي|اليونان|Archimedes
euclid|إقليدس|Euclid|أقليدس الإسكندري|math_cs|ancient|325BC-265BC|أبو الهندسة ومؤلف الأصول|الإسكندرية|Euclid
pythagoras|فيثاغورس|Pythagoras|بيثاغورس|math_cs|ancient|570BC-495BC|فيلسوف وعالم رياضيات إغريقي|اليونان|Pythagoras
aristotle|أرسطو|Aristotle|أرسطوطاليس,المعلم الأول|philosophy|ancient|384BC-322BC|فيلسوف وعالم ومؤسس المنطق|اليونان|Aristotle
plato|أفلاطون|Plato|فيلسوف الجمهورية|philosophy|ancient|428BC-348BC|فيلسوف إغريقي ومؤسس الأكاديمية|أثينا|Plato
socrates|سقراط|Socrates|الحكيم سقراط|philosophy|ancient|470BC-399BC|فيلسوف إغريقي مؤسس الفلسفة الأخلاقية|أثينا|Socrates
hippocrates|أبقراط|Hippocrates|أبو الطب|medicine|ancient|460BC-370BC|طبيب إغريقي مؤسس الطب السريري|اليونان|Hippocrates
galen|جالينوس|Galen|كلوديوس جالينوس|medicine|ancient|129-216|طبيب وباحث في التشريح|روما|Galen
eratosthenes|إراتوستينس|Eratosthenes|مقيس محيط الأرض|science|ancient|276BC-194BC|عالم رياضيات وجغرافيا وقيس محيط الأرض|الإسكندرية|Eratosthenes
ptolemy|بطليموس|Ptolemy|كلوديوس بطليموس|science|ancient|100-170|عالم فلك وجغرافيا في الإسكندرية|مصر|Ptolemy
hypatia|هيباتيا|Hypatia|هيباتيا الإسكندرية|math_cs|ancient|355-415|عالمة رياضيات وفلك وفلسفة|الإسكندرية|Hypatia
thales|طاليس|Thales of Miletus|طاليس الملطي|philosophy|ancient|624BC-546BC|أول فلاسفة الطبيعة والرياضيات|اليونان|Thales_of_Miletus
democritus|ديموقريطوس|Democritus|صاحب نظرية الذرة|science|ancient|460BC-370BC|فيلسوف الذرة الإغريقي|اليونان|Democritus
heron_of_alexandria|هيرون الإسكندري|Hero of Alexandria|هيرون|inventor_tech|ancient|10-70|مخترع أول محرك بخاري أولي|الإسكندرية|Hero_of_Alexandria
diophantus|ديوفانتوس|Diophantus|ديوفنطس|math_cs|ancient|200-284|عالم جبر إغريقي|الإسكندرية|Diophantus
apollonius_of_perga|أبولونيوس البرغاوي|Apollonius of Perga|عالم القطوع المخروطية|math_cs|ancient|240BC-190BC|عالم هندسة ورياضيات|اليونان|Apollonius_of_Perga
hipparchus|هيبارخوس|Hipparchus|أبو علم الفلك|science|ancient|190BC-120BC|مؤسس علم المثلثات والفلك القديم|اليونان|Hipparchus
aristarchus|أرسطرخوس|Aristarchus of Samos|أرسطرخوس الساموسي|science|ancient|310BC-230BC|أول من اقترح مركزية الشمس|اليونان|Aristarchus_of_Samos
herodotus|هيرودوت|Herodotus|أبو التاريخ|history_leader|ancient|484BC-425BC|مؤرخ إغريقي|اليونان|Herodotus
thucydides|ثوكيديدس|Thucydides|مؤرخ حرب البيلوبونيز|history_leader|ancient|460BC-400BC|مؤرخ وعسكري إغريقي|أثينا|Thucydides
imhotep|إمحوتب|Imhotep|إيمحوتب|medicine|ancient|2667BC-2600BC|مهندس وطبيب ومعماري مصري قديم|مصر|Imhotep
merit_ptah|ميريت بتاح|Merit-Ptah|أول طبيبة في التاريخ|medicine|ancient|2700BC|طبيبة مصرية قديمة|مصر|Merit-Ptah
zhang_heng|تشانغ هنغ|Zhang Heng|مخترع كاشف الزلازل|inventor_tech|ancient|78-139|عالم فلك ومخترع السيزموسكوب|الصين|Zhang_Heng
zu_chongzhi|تسو تشونغتشي|Zu Chongzhi|حاسب قيمة باي|math_cs|ancient|429-500|عالم رياضيات وفلك صيني|الصين|Zu_Chongzhi
aryabhata|أريابهاتا|Aryabhata|أرياباتا|math_cs|ancient|476-550|عالم رياضيات وفلك هندي|الهند|Aryabhata
brahmagupta|براهماغوبتا|Brahmagupta|مؤسس قواعد الصفر|math_cs|ancient|598-668|عالم رياضيات أدخل الصفر الحسابي|الهند|Brahmagupta
sushruta|سوشروتا|Sushruta|أبو الجراحة الهندية|medicine|ancient|600BC|طبيب وجراح هندي قديم|الهند|Sushruta
confucius|كونفوشيوس|Confucius|كونغ فو تسي|philosophy|ancient|551BC-479BC|فيلسوف ومصلح اجتماعي صيني|الصين|Confucius
laozi|لاو تزو|Laozi|لاوتسه|philosophy|ancient|600BC|فيلسوف صيني مؤسس الطاوية|الصين|Laozi
sun_tzu|سون تزو|Sun Tzu|مؤلف فن الحرب|history_leader|ancient|544BC-496BC|مفكر عسكري وفيلسوف صيني|الصين|Sun_Tzu
cai_lun|تساي لون|Cai Lun|مخترع الورق|inventor_tech|ancient|50-121|مخترع صناعة الورق الحديث|الصين|Cai_Lun
shen_kuo|شين كو|Shen Kuo|عالم صيني موسوعي|science|islamic_golden|1031-1095|عالم فلك وبوصلة مغناطيسية|الصين|Shen_Kuo
albert_einstein|ألبرت أينشتاين|Albert Einstein|أينشتاين,اينشتاين,النسبية|science|modern|1879-1955|عالم فيزياء نظرية واضع النسبية ونوبل 1921|ألمانيا|Albert_Einstein
isaac_newton|إسحاق نيوتن|Isaac Newton|نيوتن,اسحاق نيوتن,الجاذبية|science|modern|1643-1727|عالم فيزياء ورياضيات ومكتشف الجاذبية|بريطانيا|Isaac_Newton
marie_curie|ماري كوري|Marie Curie|مدام كوري,ماريا سكودوفسكا|science|modern|1867-1934|عالمة فيزياء وكيمياء فائزة بنوبل مرتين|بولندا/فرنسا|Marie_Curie
pierre_curie|بيير كوري|Pierre Curie|بيير كوري|science|modern|1859-1906|عالم فيزياء ومكتشف النشاط الإشعاعي|فرنسا|Pierre_Curie
nikola_tesla|نيكولا تسلا|Nikola Tesla|تسلا,تيسلا|inventor_tech|modern|1856-1943|مهندس كهربائي ومخترع التيار المتردد|صربيا/أمريكا|Nikola_Tesla
galileo_galilei|غاليليو غاليلي|Galileo Galilei|جاليليو,غاليليو|science|modern|1564-1642|عالم فلك وفيزياء ورائد التلسكوب|إيطاليا|Galileo_Galilei
charles_darwin|تشارلز داروين|Charles Darwin|داروين|science|modern|1809-1882|عالم أحياء وطبيعة|بريطانيا|Charles_Darwin
leonardo_da_vinci|ليوناردو دا فينشي|Leonardo da Vinci|دافنشي,دا فينشي|art_music|modern|1452-1519|فنان ومخترع وعالم موسوعي|إيطاليا|Leonardo_da_Vinci
stephen_hawking|ستيفن هوكينغ|Stephen Hawking|هوكينغ,هوكينج|science|contemporary|1942-2018|عالم فيزياء نظرية وكونيات|بريطانيا|Stephen_Hawking
richard_feynman|ريتشارد فاينمان|Richard Feynman|فاينمان|science|modern|1918-1988|عالم فيزياء كمية وحائز نوبل|أمريكا|Richard_Feynman
max_planck|ماكس بلانك|Max Planck|بلانك|science|modern|1858-1947|مؤسس ميكانيكا الكم ونوبل 1918|ألمانيا|Max_Planck
niels_bohr|نيلز بور|Niels Bohr|نيلس بور|science|modern|1885-1962|عالم ذرة وفيزياء كم ونوبل 1922|الدنمارك|Niels_Bohr
werner_heisenberg|فيرنر هايزنبرغ|Werner Heisenberg|هايزنبرغ|science|modern|1901-1976|واضع مبدأ عدم اليقين ونوبل 1932|ألمانيا|Werner_Heisenberg
erwin_schrodinger|إرفين شرودنغر|Erwin Schrödinger|شرودنجر|science|modern|1887-1961|عالم فيزياء كمية ونوبل 1933|النمسا|Erwin_Schr%C3%B6dinger
paul_dirac|بول ديراك|Paul Dirac|ديراك|science|modern|1902-1984|عالم فيزياء كمية ومادة مضادة|بريطانيا|Paul_Dirac
michael_faraday|مايكل فاراداي|Michael Faraday|فاراداي|science|modern|1791-1867|مكتشف الحث الكهرومغناطيسي|بريطانيا|Michael_Faraday
james_clerk_maxwell|جيمس كليرك ماكسويل|James Clerk Maxwell|ماكسويل|science|modern|1831-1879|مؤسس معادلات الكهرومغناطيسية|اسكتلندا|James_Clerk_Maxwell
nicolaus_copernicus|نيكولاس كوبرنيكوس|Nicolaus Copernicus|كوبرنيكوس|science|modern|1473-1543|مؤسس نظرية مركزية الشمس|بولندا|Nicolaus_Copernicus
johannes_kepler|يوهانس كبلر|Johannes Kepler|كبلر|science|modern|1571-1630|واضع قوانين حركة الكواكب|ألمانيا|Johannes_Kepler
tycho_brahe|تيخو براهي|Tycho Brahe|براهي|science|modern|1546-1601|عالم فلك راصد|الدنمارك|Tycho_Brahe
edwin_hubble|إدوين هابل|Edwin Hubble|هابل|science|modern|1889-1953|مكتشف توسع الكون والمجرات|أمريكا|Edwin_Hubble
carl_sagan|كارل ساغان|Carl Sagan|ساغان|science|contemporary|1934-1996|عالم فلك ومؤلف كتاب الكون|أمريكا|Carl_Sagan
ahmed_zewail|أحمد زويل|Ahmed Zewail|الدكتور أحمد زويل|science|contemporary|1946-2016|عالم كيمياء الفيمتو وحائز نوبل 1999|مصر|Ahmed_Zewail
farouk_el_baz|فاروق الباز|Farouk El-Baz|الدكتور فاروق الباز|science|contemporary|1938-|عالم جيولوجيا وفضاء في ناسا|مصر|Farouk_El-Baz
magdi_yacoub|مجدي يعقوب|Magdi Yacoub|السير مجدي يعقوب|medicine|contemporary|1935-|جراح قلب عالمي|مصر|Magdi_Yacoub
mostafa_el_sayed|مصطفى السيد|Mostafa El-Sayed|عالم النانو|science|contemporary|1933-|عالم كيمياء وفيزياء نانو|مصر|Mostafa_El-Sayed
samira_moussa|سميرة موسى|Samira Moussa|عالمة الذرة المصرية|science|modern|1917-1952|أول عالمة ذرة مصرية|مصر|Samira_Moussa
ali_moustafa_mosharafa|علي مصطفى مشرفة|Ali Moustafa Mosharafa|أينشتاين العرب|science|modern|1898-1950|عالم فيزياء نظرية مصري|مصر|Ali_Moustafa_Mosharafa
issam_heggy|عصام حجي|Essam Heggy|عالم ناسا|science|contemporary|1975-|عالم فضاء وجيولوجيا كوكبية|مصر|Essam_Heggy
hassan_kamel_al_sabbah|حسن كامل الصباح|Hassan Kamel Al-Sabbah|أديسون الشرق|inventor_tech|modern|1894-1935|مهندس كهرباء ومخترع الخلايا الشمسية|لبنان|Hassan_Kamel_Al-Sabbah
rachid_yazami|رشيد اليزمي|Rachid Yazami|مخترع أنود بطارية الليثيوم|inventor_tech|contemporary|1953-|مهندس وعالم بطاريات الليثيوم|المغرب|Rachid_Yazami
moncef_slaoui|منصف السلاوي|Moncef Slaoui|عالم اللقاحات|medicine|contemporary|1959-|عالم مناعة ولقاحات|المغرب|Moncef_Slaoui
adel_el_imam|عبد الجبار عبد الله|Abdul Jabbar Abdullah|عالم أرصاد ورياح|science|modern|1911-1969|عالم فيزياء وأرصاد جوية|العراق|Abdul_Jabbar_Abdullah
munir_nayfeh|منير نايفه|Munir Nayfeh|عالم النانو|science|contemporary|1945-|عالم فيزياء ذرية ونانو تكنولوجي|فلسطين|Munir_Nayfeh
omar_yaghi|عمر ياغي|Omar M. Yaghi|عمر مونس ياغي|science|contemporary|1965-|عالم كيمياء شبكية وأطر معدنية عضوية|الأردن|Omar_M._Yaghi
elias_corey|إلياس جيمس خوري|Elias James Corey|خوري|science|contemporary|1928-|عالم كيمياء عضوية وحائز نوبل 1990|أمريكا/لبنان|Elias_James_Corey
peter_medawar|بيتر مدور|Peter Medawar|سير بيتر مدور|medicine|modern|1915-1987|طبيب ومناعي حائز نوبل 1960|لبنان/بريطانيا|Peter_Medawar
michael_atiyah|مايكل عطية|Michael Atiyah|سير مايكل عطية|math_cs|contemporary|1929-2019|عالم رياضيات حائز فيلدز وآبل|لبنان/بريطانيا|Michael_Atiyah
charles_elachi|شارل العشي|Charles Elachi|عالم مختبر الدفع النفاث|science|contemporary|1947-|مهندس فضاء ومدير JPL سابقا|لبنان|Charles_Elachi
shadia_habbal|شادية حبال|Shadia Habbal|شادية الرفاعي حبال|science|contemporary|1950-|عالمة فيزياء شمسية وفضاء|سوريا|Shadia_Habbal
rasha_al_sabah|حياة سندي|Hayat Sindi|الدكتورة حياة سندي|medicine|contemporary|1967-|عالمة تقنية حيوية وتشخيص طبي|السعودية|Hayat_Sindi
ghada_al_mutairi|غادة المطيري|Ghadah Al-Mutairi|عالمة النانو|science|contemporary|1976-|عالمة كيمياء ونانو طب|السعودية|Adah_Almutairi
salwa_al_huzza|سلوى الهزاع|Salwa Al-Hazzaa|طبيبة عيون|medicine|contemporary|1957-|طبيبة عيون وباحثة وراثة|السعودية|Salwa_Al-Hazzaa
rayyanah_barnawi|ريانة برناوي|Rayyanah Barnawi|أول رائدة فضاء عربية|space_explore|contemporary|1992-|باحثة ورائدة فضاء|السعودية|Rayyanah_Barnawi
ali_alqarni|علي القرني|Ali AlQarni|رائد الفضاء علي القرني|space_explore|contemporary|1992-|رائد فضاء وطيار|السعودية|Ali_AlQarni
sultan_al_neyadi|سلطان النيادي|Sultan Al Neyadi|رائد الفضاء سلطان النيادي|space_explore|contemporary|1981-|رائد فضاء قضى 6 أشهر بالمحطة الدولية|الإمارات|Sultan_Al_Neyadi
hazza_al_mansouri|هزاع المنصوري|Hazza Al Mansouri|أول رائد فضاء إماراتي|space_explore|contemporary|1983-|رائد فضاء إماراتي|الإمارات|Hazza_Al_Mansouri
sultan_bin_salman|سلطان بن سلمان|Sultan bin Salman Al Saud|أول رائد فضاء عربي|space_explore|contemporary|1956-|أول رائد فضاء عربي ومسلم 1985|السعودية|Sultan_bin_Salman_Al_Saud
muhammed_faris|محمد فارس|Muhammed Faris|رائد الفضاء السوري|space_explore|contemporary|1951-2024|رائد فضاء سوري 1987|سوريا|Muhammed_Faris
nidal_guessoum|نضال قسوم|Nidhal Guessoum|عالم الفيزياء الفلكية|science|contemporary|1960-|عالم فيزياء فلكية|الجزائر|Nidhal_Guessoum
belkacem_haba|بلقاسم حبة|Belgacem Haba|عالم أشباه الموصلات|inventor_tech|contemporary|1957-|مخترع وعالم إلكترونيات بأكثر من 1500 براءة|الجزائر|Belgacem_Haba
elias_zerhouni|إلياس زرهوني|Elias Zerhouni|مدير المعاهد الوطنية للصحة سابقا|medicine|contemporary|1951-|طبيب أشعة وباحث طبي|الجزائر|Elias_Zerhouni
mabrouk_al_mansouri|كمال يوسف التومي|Kamal Youcef-Toumi|عالم الروبوتات MIT|inventor_tech|contemporary|1954-|أستاذ الهندسة الميكانيكية والروبوتات|تونس|Kamal_Youcef-Toumi
meriem_merad|مريم مراد|Miriam Merad|عالمة مناعة|medicine|contemporary|1969-|عالمة مناعة وأورام رائدة|الجزائر|Miriam_Merad
abdel_aziz_al_mansoor|طارق شوقي|Tarek Shawki|مهندس ميكانيك|science|contemporary|1957-|أستاذ هندسة وباحث|مصر|Tarek_Shawki
tarek_hegagy|زاهي حواس|Zahi Hawass|عالم الآثار المصرية|history_leader|contemporary|1947-|عالم آثار ومصريات|مصر|Zahi_Hawass
mohamed_salah_science|عصام الدين خليل|Boutros Ghali|دبلوماسي|history_leader|contemporary|1922-2016|أمين عام الأمم المتحدة الأسبق|مصر|Boutros_Boutros-Ghali
alan_turing|آلان تورينغ|Alan Turing|تورينغ,مؤسس الحوسبة|math_cs|modern|1912-1954|مؤسس علوم الحاسوب والذكاء الاصطناعي|بريطانيا|Alan_Turing
ada_lovelace|آدا لوفلايس|Ada Lovelace|أول مبرمجة|math_cs|modern|1815-1852|أول مبرمجة حاسوب في التاريخ|بريطانيا|Ada_Lovelace
grace_hopper|غريس هوبر|Grace Hopper|هوبر|math_cs|modern|1906-1992|رائدة المترجمات ولغة كوبول|أمريكا|Grace_Hopper
john_von_neumann|جون فون نيومان|John von Neumann|فون نيومان|math_cs|modern|1903-1957|مؤسس معمارية الحاسوب ونظرية الألعاب|المجر/أمريكا|John_von_Neumann
claude_shannon|كلود شانون|Claude Shannon|مؤسس نظرية المعلومات|math_cs|modern|1916-2001|مؤسس نظرية المعلومات الرقمية|أمريكا|Claude_Shannon
tim_berners_lee|تيم بيرنرز لي|Tim Berners-Lee|مخترع الويب|math_cs|contemporary|1955-|مخترع الشبكة العنكبوتية العالمية|بريطانيا|Tim_Berners-Lee
dennis_ritchie|دينيس ريتشي|Dennis Ritchie|مبتكر لغة سي|math_cs|contemporary|1941-2011|مبتكر لغة C ونظام يونكس|أمريكا|Dennis_Ritchie
ken_thompson|كين تومسون|Ken Thompson|مطور يونكس|math_cs|contemporary|1943-|مطور نظام يونكس ولغة جو|أمريكا|Ken_Thompson
linus_torvalds|لينوس تورفالدس|Linus Torvalds|مبتكر لينكس|math_cs|contemporary|1969-|مبتكر نواة لينكس ونظام جيت|فنلندا|Linus_Torvalds
donald_knuth|دونالد كانوث|Donald Knuth|فن برمجة الحاسوب|math_cs|contemporary|1938-|مؤلف فن برمجة الحاسوب ومبتكر TeX|أمريكا|Donald_Knuth
edsger_dijkstra|إدسخر ديكسترا|Edsger W. Dijkstra|خوارزمية ديكسترا|math_cs|contemporary|1930-2002|رائد الخوارزميات وهندسة البرمجيات|هولندا|Edsger_W._Dijkstra
vint_cerf|فينت سيرف|Vint Cerf|أبو الإنترنت|math_cs|contemporary|1943-|أحد مؤسسي بروتوكول TCP/IP والإنترنت|أمريكا|Vint_Cerf
bob_kahn|بوب كان|Bob Kahn|روبرت كان|math_cs|contemporary|1938-|أحد مؤسسي بروتوكول TCP/IP|أمريكا|Bob_Kahn
katherine_johnson|كاثرين جونسون|Katherine Johnson|حاسبة ناسا|math_cs|contemporary|1918-2020|عالمة رياضيات حسبت مسارات أبولو|أمريكا|Katherine_Johnson
margaret_hamilton|مارغريت هاميلتون|Margaret Hamilton|مهندسة أبولو|math_cs|contemporary|1936-|رائدة برمجيات الهبوط على القمر|أمريكا|Margaret_Hamilton
geoffrey_hinton|جيفري هينتون|Geoffrey Hinton|عراب الذكاء الاصطناعي|math_cs|contemporary|1947-|رائد التعلم العميق ونوبل فيزياء 2024|كندا/بريطانيا|Geoffrey_Hinton
yann_lecun|يان ليكون|Yann LeCun|الشبكات الالتفافية|math_cs|contemporary|1960-|رائد الشبكات العصبية الالتفافية|فرنسا|Yann_LeCun
yoshua_bengio|يوشوا بنجيو|Yoshua Bengio|التعلم العميق|math_cs|contemporary|1964-|أحد رواد التعلم العميق وحائز تورينغ|كندا|Yoshua_Bengio
fei_fei_li|في في لي|Fei-Fei Li|إيمج نت|math_cs|contemporary|1976-|رائدة الرؤية الحاسوبية وإيمج نت|أمريكا|Fei-Fei_Li
demis_hassabis|ديميس هاسابيس|Demis Hassabis|ديب مايند|math_cs|contemporary|1976-|عالم ذكاء اصطناعي وحائز نوبل كيمياء 2024|بريطانيا|Demis_Hassabis
john_mccarthy|جون مكارثي|John McCarthy|صائغ مصطلح الذكاء الاصطناعي|math_cs|modern|1927-2011|مبتكر لغة ليسب وصائغ مصطلح AI|أمريكا|John_McCarthy
marvin_minsky|مارفين مينسكي|Marvin Minsky|معمل MIT|math_cs|modern|1927-2016|أحد مؤسسي أبحاث الذكاء الاصطناعي|أمريكا|Marvin_Minsky
gordon_moore|غوردون مور|Gordon Moore|قانون مور|inventor_tech|contemporary|1929-2023|مؤسس إنتل وصاحب قانون مور|أمريكا|Gordon_Moore
robert_noyce|روبرت نويس|Robert Noyce|الدائرة المتكاملة|inventor_tech|modern|1927-1990|مشارك في اختراع الدائرة المتكاملة|أمريكا|Robert_Noyce
jack_kilby|جاك كيلبي|Jack Kilby|الدائرة المتكاملة|inventor_tech|modern|1923-2005|مخترع الدائرة المتكاملة ونوبل 2000|أمريكا|Jack_Kilby
john_bardeen|جون باردين|John Bardeen|الترانزستور|science|modern|1908-1991|الوحيد الحائز على نوبل في الفيزياء مرتين|أمريكا|John_Bardeen
walter_brattain|والتر براتين|Walter Brattain|الترانزستور|science|modern|1902-1987|مشارك في اختراع الترانزستور|أمريكا|Walter_Houser_Brattain
william_shockley|ويليام شوكلي|William Shockley|الترانزستور|science|modern|1910-1989|مشارك في اختراع الترانزستور|أمريكا|William_Shockley
bjarne_stroustrup|بيارن ستروستروب|Bjarne Stroustrup|مبتكر C++|math_cs|contemporary|1950-|مبتكر لغة البرمجة C++|الدنمارك|Bjarne_Stroustrup
james_gosling|جيمس غوسلينغ|James Gosling|مبتكر جافا|math_cs|contemporary|1955-|مبتكر لغة البرمجة جافا|كندا|James_Gosling
guido_van_rossum|غويدو فان روسم|Guido van Rossum|مبتكر بايثون|math_cs|contemporary|1956-|مبتكر لغة بايثون|هولندا|Guido_van_Rossum
brendan_eich|بريندان آيك|Brendan Eich|مبتكر جافاسكربت|math_cs|contemporary|1961-|مبتكر لغة JavaScript|أمريكا|Brendan_Eich
anders_hejlsberg|أندرس هيلسبرغ|Anders Hejlsberg|تايب سكربت وسي شارب|math_cs|contemporary|1960-|مبتكر TypeScript وC#|الدنمارك|Anders_Hejlsberg
yukihiro_matsumoto|يوكيهيرو ماتسوموتو|Yukihiro Matsumoto|ماتز|math_cs|contemporary|1965-|مبتكر لغة روبي|اليابان|Yukihiro_Matsumoto
barbara_liskov|باربرا ليسكوف|Barbara Liskov|مبدأ ليسكوف|math_cs|contemporary|1939-|رائدة هندسة البرمجيات وحائزة تورينغ|أمريكا|Barbara_Liskov
shafi_goldwasser|شافي غولدواسر|Shafi Goldwasser|التشفير|math_cs|contemporary|1959-|عالمة تشفير حائزة جائزة تورينغ|أمريكا|Shafi_Goldwasser
whitfield_diffie|ويتفيلد ديفي|Whitfield Diffie|ديفي هيلمان|math_cs|contemporary|1944-|رائد تشفير المفتاح العام|أمريكا|Whitfield_Diffie
martin_hellman|مارتن هيلمان|Martin Hellman|ديفي هيلمان|math_cs|contemporary|1945-|رائد تشفير المفتاح العام|أمريكا|Martin_Hellman
ron_rivest|رونالد ريفست|Ron Rivest|RSA|math_cs|contemporary|1947-|مشارك في اختراع تشفير RSA|أمريكا|Ron_Rivest
adi_shamir|آدي شامير|Adi Shamir|RSA|math_cs|contemporary|1952-|مشارك في اختراع تشفير RSA|فرنسا|Adi_Shamir
leonard_adleman|ليونارد أدليمان|Leonard Adleman|RSA|math_cs|contemporary|1945-|مشارك في اختراع تشفير RSA وحوسبة DNA|أمريكا|Leonard_Adleman
carl_friedrich_gauss|كارل فريدريش غاوس|Carl Friedrich Gauss|أمير الرياضيات|math_cs|modern|1777-1855|عالم رياضيات وفيزياء ألماني|ألمانيا|Carl_Friedrich_Gauss
leonhard_euler|ليونارد أويلر|Leonhard Euler|أويلر|math_cs|modern|1707-1783|أغزر علماء الرياضيات إنتاجا في التاريخ|سويسرا|Leonhard_Euler
bernhard_riemann|برنارد ريمان|Bernhard Riemann|فرضية ريمان|math_cs|modern|1826-1866|عالم رياضيات والهندسة الريمانية|ألمانيا|Bernhard_Riemann
pierre_de_fermat|بيير دي فيرما|Pierre de Fermat|مبرهنة فيرما|math_cs|modern|1607-1665|عالم رياضيات ونظرية الأعداد|فرنسا|Pierre_de_Fermat
blaise_pascal|بليز باسكال|Blaise Pascal|مثلث باسكال|math_cs|modern|1623-1662|عالم رياضيات وفيزياء وفيلسوف|فرنسا|Blaise_Pascal
rene_descartes|رينيه ديكارت|René Descartes|ديكارت,أبو الفلسفة الحديثة|philosophy|modern|1596-1650|فيلسوف ومؤسس الهندسة التحليلية|فرنسا|Ren%C3%A9_Descartes
gottfried_leibniz|غوتفريد لايبنتس|Gottfried Wilhelm Leibniz|لايبنتس|math_cs|modern|1646-1716|فيلسوف ومشارك في ابتكار التفاضل والنظام الثنائي|ألمانيا|Gottfried_Wilhelm_Leibniz
henri_poincare|هنري بوانكاريه|Henri Poincaré|بوانكاريه|math_cs|modern|1854-1912|عالم رياضيات وفيزياء نظرية|فرنسا|Henri_Poincar%C3%A9
david_hilbert|ديفيد هيلبرت|David Hilbert|مسائل هيلبرت|math_cs|modern|1862-1943|عالم رياضيات ومؤثر في القرن العشرين|ألمانيا|David_Hilbert
emmy_noether|إيمي نويثر|Emmy Noether|مبرهنة نويثر|math_cs|modern|1882-1935|عالمة جبر مجرد وفيزياء نظرية|ألمانيا|Emmy_Noether
sophie_germain|صوفي جيرمان|Sophie Germain|أعداد جيرمان|math_cs|modern|1776-1831|عالمة رياضيات وفيزياء|فرنسا|Sophie_Germain
srinivasa_ramanujan|سرينيفاسا رامانوجان|Srinivasa Ramanujan|رامانوجان|math_cs|modern|1887-1920|عبقري الرياضيات الهندي|الهند|Srinivasa_Ramanujan
evariste_galois|إيفاريست غالوا|Évariste Galois|نظرية الزمر|math_cs|modern|1811-1832|مؤسس نظرية غالوا والجبر الحديث|فرنسا|Evariste_Galois
niels_henrik_abel|نيلز هنريك أبل|Niels Henrik Abel|المجموعات الآبلية|math_cs|modern|1802-1829|عالم رياضيات نرويجي|النرويج|Niels_Henrik_Abel
kurt_godel|كورت غودل|Kurt Gödel|مبرهنة عدم الاكتمال|math_cs|modern|1906-1978|عالم منطق ورياضيات|النمسا|Kurt_G%C3%B6del
georg_cantor|جورج كانتور|Georg Cantor|نظرية المجموعات|math_cs|modern|1845-1918|مؤسس نظرية المجموعات واللانهاية|ألمانيا|Georg_Cantor
augustin_cauchy|أوغستين لوي كوشي|Augustin-Louis Cauchy|كوشي|math_cs|modern|1789-1857|رائد التحليل المركب والرياضيات|فرنسا|Augustin-Louis_Cauchy
joseph_fourier|جوزيف فورييه|Joseph Fourier|متسلسلة فورييه|math_cs|modern|1768-1830|عالم رياضيات وفيزياء حرارية|فرنسا|Joseph_Fourier
pierre_simon_laplace|بيير سيمون لابلاس|Pierre-Simon Laplace|لابلاس|math_cs|modern|1749-1827|عالم فلك ورياضيات واحتمالات|فرنسا|Pierre-Simon_Laplace
joseph_louis_lagrange|جوزيف لوي لاغرانج|Joseph-Louis Lagrange|لاغرانج|math_cs|modern|1736-1813|عالم رياضيات وميكانيكا تحليلية|إيطاليا/فرنسا|Joseph-Louis_Lagrange
andrew_wiles|أندرو وايلز|Andrew Wiles|حل مبرهنة فيرما|math_cs|contemporary|1953-|حلال مبرهنة فيرما الأخيرة|بريطانيا|Andrew_Wiles
grigori_perelman|غريغوري بيرلمان|Grigori Perelman|حدسية بوانكاريه|math_cs|contemporary|1966-|حلال حدسية بوانكاريه|روسيا|Grigori_Perelman
terence_tao|تيرينس تاو|Terence Tao|تاو|math_cs|contemporary|1975-|عالم رياضيات حائز فيلدز|أستراليا/أمريكا|Terence_Tao
maryam_mirzakhani|مريم ميرزاخاني|Maryam Mirzakhani|ميرزاخاني|math_cs|contemporary|1977-2017|أول امرأة تفوز بوسام فيلدز|إيران|Maryam_Mirzakhani
sophia_kovalevskaya|صوفيا كوفاليفسكايا|Sofya Kovalevskaya|أول أستاذة رياضيات|math_cs|modern|1850-1891|عالمة رياضيات ومعادلات تفاضلية|روسيا|Sofya_Kovalevskaya
benoit_mandelbrot|بنوا ماندلبروت|Benoit Mandelbrot|الهندسة الكسيرية|math_cs|contemporary|1924-2010|مؤسس الهندسة الكسيرية الفركتلات|فرنسا/أمريكا|Benoit_Mandelbrot
john_nash|جون فوربس ناش|John Forbes Nash Jr.|العقل الجميل|math_cs|contemporary|1928-2015|عالم رياضيات ونظرية الألعاب ونوبل 1994|أمريكا|John_Forbes_Nash_Jr.
antoine_lavoisier|أنطوان لافوازييه|Antoine Lavoisier|أبو الكيمياء الحديثة|science|modern|1743-1794|واضع قانون حفظ الكتلة|فرنسا|Antoine_Lavoisier
dmitri_mendeleev|ديمتري مندليف|Dmitri Mendeleev|الجدول الدوري|science|modern|1834-1907|واضع الجدول الدوري للعناصر|روسيا|Dmitri_Mendeleev
robert_boyle|روبرت بويل|Robert Boyle|قانون بويل|science|modern|1627-1691|رائد الكيمياء الحديثة والغازات|أيرلندا/بريطانيا|Robert_Boyle
john_dalton|جون دالتون|John Dalton|النظرية الذرية|science|modern|1766-1844|واضع النظرية الذرية الحديثة|بريطانيا|John_Dalton
amedeo_avogadro|أميديو أفوغادرو|Amedeo Avogadro|عدد أفوغادرو|science|modern|1776-1856|صاحب قانون أفوغادرو الجزيئي|إيطاليا|Amedeo_Avogadro
alfred_nobel|ألفرد نوبل|Alfred Nobel|مؤسس جائزة نوبل|inventor_tech|modern|1833-1896|كيميائي ومؤسس جوائز نوبل|السويد|Alfred_Nobel
linus_pauling|لينوس باولنغ|Linus Pauling|باولنغ|science|modern|1901-1994|فائز بنوبل كيمياء ونوبل سلام|أمريكا|Linus_Pauling
fritz_haber|فريتز هابر|Fritz Haber|عملية هابر|science|modern|1868-1934|عالم كيمياء صناعية ونوبل 1918|ألمانيا|Fritz_Haber
rosalind_franklin|روزاليند فرانكلين|Rosalind Franklin|صورة 51 DNA|science|modern|1920-1958|عالمة كيمياء حيوية ساهمت بكشف بنية DNA|بريطانيا|Rosalind_Franklin
dorothy_hodgkin|دوروثي هودجكين|Dorothy Hodgkin|علم البلورات بالأشعة|science|modern|1910-1994|رائدة علم البلورات ونوبل كيمياء 1964|بريطانيا|Dorothy_Hodgkin
jennifer_doudna|جينيفر دودنا|Jennifer Doudna|كريسبر|science|contemporary|1964-|رائدة تقنية كريسبر ونوبل 2020|أمريكا|Jennifer_Doudna
emmanuelle_charpentier|إيمانويل شاربنتييه|Emmanuelle Charpentier|كريسبر|science|contemporary|1968-|رائدة تقنية كريسبر ونوبل 2020|فرنسا|Emmanuelle_Charpentier
svante_arrhenius|سفانتي أرهينيوس|Svante Arrhenius|أرهينيوس|science|modern|1859-1927|مؤسس الكيمياء الفيزيائية ونوبل 1903|السويد|Svante_Arrhenius
michael_smith|عزيز سنجار|Aziz Sancar|إصلاح الحمض النووي|science|contemporary|1946-|عالم كيمياء حيوية حائز نوبل 2015|تركيا|Aziz_Sancar
lise_meitner|ليز مايتنر|Lise Meitner|الانشطار النووي|science|modern|1878-1968|مكتشفة الانشطار النووي|النمسا|Lise_Meitner
otto_hahn|أوتو هان|Otto Hahn|أبو الكيمياء النووية|science|modern|1879-1968|عالم كيمياء نووية ونوبل 1944|ألمانيا|Otto_Hahn
ernest_rutherford|إرنست رذرفورد|Ernest Rutherford|مكتشف نواة الذرة|science|modern|1871-1937|أبو الفيزياء النووية ونوبل 1908|نيوزيلندا/بريطانيا|Ernest_Rutherford
j_j_thomson|جوزيف جون طومسون|J. J. Thomson|مكتشف الإلكترون|science|modern|1856-1940|مكتشف الإلكترون ونوبل 1906|بريطانيا|J._J._Thomson
james_chadwick|جيمس تشادويك|James Chadwick|مكتشف النيوترون|science|modern|1891-1974|مكتشف النيوترون ونوبل 1935|بريطانيا|James_Chadwick
enrico_fermi|إنريكو فيرمي|Enrico Fermi|مؤسس أول مفاعل نووي|science|modern|1901-1954|عالم فيزياء نووية ونوبل 1938|إيطاليا/أمريكا|Enrico_Fermi
j_robert_oppenheimer|روبرت أوبنهايمر|J. Robert Oppenheimer|أوبنهايمر|science|modern|1904-1967|عالم فيزياء نظرية|أمريكا|J._Robert_Oppenheimer
chien_shiung_wu|شين شيونغ وو|Chien-Shiung Wu|السيدة الأولى للفيزياء|science|modern|1912-1997|عالمة فيزياء تجريبية|الصين/أمريكا|Chien-Shiung_Wu
subrahmanyan_chandrasekhar|سابرامانيان تشاندراسيخار|Subrahmanyan Chandrasekhar|حد تشاندراسيخار|science|modern|1910-1995|عالم فيزياء فلكية ونوبل 1983|الهند/أمريكا|Subrahmanyan_Chandrasekhar
c_v_raman|تشاندراسيخارا رامان|C. V. Raman|تشتت رامان|science|modern|1888-1970|عالم فيزياء وبصريات ونوبل 1930|الهند|C._V._Raman
abdus_salam|عبد السلام|Abdus Salam|محمد عبد السلام|science|modern|1926-1996|عالم فيزياء نظرية وحائز نوبل 1979|باكستان|Abdus_Salam
peter_higgs|بيتر هيغز|Peter Higgs|بوزون هيغز|science|contemporary|1929-2024|متنبئ بوزون هيغز ونوبل 2013|بريطانيا|Peter_Higgs
francois_englert|فرانسوا إنغليرت|François Englert|بوزون هيغز|science|contemporary|1932-|عالم فيزياء نظرية ونوبل 2013|بلجيكا|Fran%C3%A7ois_Englert
kip_thorne|كيب ثورن|Kip Thorne|موجات الجاذبية|science|contemporary|1940-|عالم فيزياء فلكية ونوبل 2017|أمريكا|Kip_Thorne
rainer_weiss|راينر فايس|Rainer Weiss|مرصد ليغو|science|contemporary|1932-|فيزيائي ومبتكر ليغو ونوبل 2017|ألمانيا/أمريكا|Rainer_Weiss
barry_barish|باري باريش|Barry Barish|ليغو|science|contemporary|1936-|عالم فيزياء فلكية ونوبل 2017|أمريكا|Barry_Barish
roger_penrose|روجر بنروز|Roger Penrose|الثقوب السوداء|science|contemporary|1931-|عالم رياضيات وفيزياء ونوبل 2020|بريطانيا|Roger_Penrose
reinhard_genzel|راينهارد غينتسل|Reinhard Genzel|ثقب مجرة درب التبانة|science|contemporary|1952-|عالم فلك ونوبل 2020|ألمانيا|Reinhard_Genzel
andrea_ghez|أندريا غيز|Andrea Ghez|الثقب الأسود المركزي|science|contemporary|1965-|عالمة فلك ونوبل 2020|أمريكا|Andrea_M._Ghez
donna_strickland|دونا ستريكلاند|Donna Strickland|فيزياء الليزر|science|contemporary|1959-|عالمة ليزر وبصريات ونوبل 2018|كندا|Donna_Strickland
gerard_mourou|جيرار مورو|Gérard Mourou|الليزر فائق القصر|science|contemporary|1944-|عالم ليزر ونوبل 2018|فرنسا|G%C3%A9rard_Mourou
arthur_ashkin|آرثر أشكين|Arthur Ashkin|الملاقط البصرية|science|contemporary|1922-2020|مبتكر الملاقط البصرية ونوبل 2018|أمريكا|Arthur_Ashkin
steven_chu|ستيفن تشو|Steven Chu|تبريد الذرات بالليزر|science|contemporary|1948-|عالم فيزياء ونوبل 1997|أمريكا|Steven_Chu
claude_cohen_tannoudji|كلود كوهين تانودجي|Claude Cohen-Tannoudji|الفيزياء الذرية|science|contemporary|1933-|عالم فيزياء جزائري المولد ونوبل 1997|فرنسا|Claude_Cohen-Tannoudji
serge_haroche|سيرج هاروش|Serge Haroche|بصريات الكم|science|contemporary|1944-|عالم فيزياء كم ونوبل 2012|المغرب/فرنسا|Serge_Haroche
alain_aspect|آلان أسبيكت|Alain Aspect|التشابك الكمي|science|contemporary|1947-|عالم تشابك كمي ونوبل 2022|فرنسا|Alain_Aspect
john_clauser|جون كلاوزر|John Clauser|التشابك الكمي|science|contemporary|1942-|عالم فيزياء كم ونوبل 2022|أمريكا|John_Clauser
anton_zeilinger|أنطون تسايلينغر|Anton Zeilinger|الانتقال الكمي|science|contemporary|1945-|عالم فيزياء كم ونوبل 2022|النمسا|Anton_Zeilinger
pierre_agostini|بيير أغوستيني|Pierre Agostini|نبضات الأتوثانية|science|contemporary|1941-|عالم بصريات فائقة السرعة ونوبل 2023|فرنسا|Pierre_Agostini
ferenc_krausz|فيرينك كراوس|Ferenc Krausz|الأتوثانية|science|contemporary|1962-|عالم فيزياء ونوبل 2023|المجر|Ferenc_Krausz
anne_lhuillier|آن لويلييه|Anne L'Huillier|الأتوثانية|science|contemporary|1958-|عالمة فيزياء ذرية ونوبل 2023|فرنسا/السويد|Anne_L%27Huillier
john_hopfield|جون هوبفيلد|John Hopfield|شبكات هوبفيلد|science|contemporary|1933-|عالم فيزياء حيوية ونوبل 2024|أمريكا|John_Hopfield
hendrik_lorentz|هندريك لورنتز|Hendrik Lorentz|تحويلات لورنتز|science|modern|1853-1928|عالم فيزياء نظرية ونوبل 1902|هولندا|Hendrik_Lorentz
wilhelm_rontgen|فيلهلم رونتغن|Wilhelm Röntgen|الأشعة السينية|science|modern|1845-1923|مكتشف الأشعة السينية وأول نوبل فيزياء|ألمانيا|Wilhelm_R%C3%B6ntgen
henri_becquerel|هنري بيكريل|Henri Becquerel|النشاط الإشعاعي|science|modern|1852-1908|مكتشف النشاط الإشعاعي ونوبل 1903|فرنسا|Henri_Becquerel
guglielmo_marconi|غولييلمو ماركوني|Guglielmo Marconi|اختراع الراديو|inventor_tech|modern|1874-1937|رائد الاتصالات اللاسلكية ونوبل 1909|إيطاليا|Guglielmo_Marconi
max_born|ماكس بورن|Max Born|فيزياء الكم|science|modern|1882-1970|عالم فيزياء كم ونوبل 1954|ألمانيا|Max_Born
wolfgang_pauli|فولفغانغ باولي|Wolfgang Pauli|مبدأ الاستبعاد|science|modern|1900-1958|واضع مبدأ باولي للاستبعاد ونوبل 1945|النمسا|Wolfgang_Pauli
louis_de_broglie|لوي دي برولي|Louis de Broglie|الموجات المادية|science|modern|1892-1987|مؤسس ميكانيكا الموجات ونوبل 1929|فرنسا|Louis_de_Broglie
murray_gell_mann|موري غيل مان|Murray Gell-Mann|الكواركات|science|contemporary|1929-2019|مكتشف الكواركات ونوبل 1969|أمريكا|Murray_Gell-Mann
sheldon_glashow|شيلدون غلاشو|Sheldon Glashow|النموذج القياسي|science|contemporary|1932-|عالم فيزياء الجسيمات ونوبل 1979|أمريكا|Sheldon_Glashow
steven_weinberg|ستيفن واينبرغ|Steven Weinberg|النموذج القياسي|science|contemporary|1933-2021|عالم فيزياء نظرية ونوبل 1979|أمريكا|Steven_Weinberg
vera_rubin|فيرا روبين|Vera Rubin|المادة المظلمة|science|contemporary|1928-2016|عالمة فلك أثبتت المادة المظلمة|أمريكا|Vera_Rubin
jocelyn_bell_burnell|جوسلين بيل بورنيل|Jocelyn Bell Burnell|النجوم النابضة|science|contemporary|1943-|مكتشفة النجوم النابضة البولسار|بريطانيا|Jocelyn_Bell_Burnell
cecilia_payne|سيسيليا باين|Cecilia Payne-Gaposchkin|تركيب النجوم|science|modern|1900-1979|أثبتت أن النجوم مكونة من الهيدروجين|بريطانيا/أمريكا|Cecilia_Payne-Gaposchkin
henrietta_swan_leavitt|هنريتا سوان ليفيت|Henrietta Swan Leavitt|قياس المسافات الكونية|science|modern|1868-1921|مكتشفة علاقة لمعان النجوم القيفاوية|أمريكا|Henrietta_Swan_Leavitt
annie_jump_cannon|آني جامب كانون|Annie Jump Cannon|تصنيف النجوم|science|modern|1863-1941|مصنفة أطياف النجوم|أمريكا|Annie_Jump_Cannon
halton_arp|كارل شوارزشيلد|Karl Schwarzschild|نصف قطر شوارزشيلد|science|modern|1873-1916|أول حل دقيق لمعادلات أينشتاين|ألمانيا|Karl_Schwarzschild
georges_lemaitre|جورج لوميتر|Georges Lemaître|الانفجار العظيم|science|modern|1894-1966|صاحب نظرية الانفجار العظيم|بلجيكا|Georges_Lema%C3%AEtre
george_gamow|جورج غاموف|George Gamow|فيزياء الكون|science|modern|1904-1968|رائد علم الكونيات والاصطناع النووي|أوكرانيا/أمريكا|George_Gamow
arthur_eddington|آرثر إدينغتون|Arthur Eddington|إثبات النسبية|science|modern|1882-1944|أثبت انحناء الضوء بالجاذبية|بريطانيا|Arthur_Eddington
william_herschel|ويليام هيرشل|William Herschel|مكتشف أورانوس|science|modern|1738-1822|مكتشف كوكب أورانوس والأشعة تحت الحمراء|ألمانيا/بريطانيا|William_Herschel
caroline_herschel|كارولين هيرشل|Caroline Herschel|عالمة فلك|science|modern|1750-1848|مكتشفة مذنبات وسدم عديدة|ألمانيا/بريطانيا|Caroline_Herschel
christiaan_huygens|كريستيان هويغنز|Christiaan Huygens|حلقات زحل|science|modern|1629-1695|مخترع الساعة البندولية ومكتشف تيتان|هولندا|Christiaan_Huygens
giovanni_cassini|جيوفاني كاسيني|Giovanni Domenico Cassini|مسبار كاسيني|science|modern|1625-1712|عالم فلك رصد فجوة حلقات زحل|إيطاليا/فرنسا|Giovanni_Domenico_Cassini
edmond_halley|إدموند هالي|Edmond Halley|مذنب هالي|science|modern|1656-1742|متنبئ عودة مذنب هالي|بريطانيا|Edmond_Halley
ole_romer|أوله رومر|Ole Rømer|قياس سرعة الضوء|science|modern|1644-1710|أول من قاس سرعة الضوء|الدنمارك|Ole_R%C3%B8mer
robert_hooke|روبرت هوك|Robert Hooke|مكتشف الخلية الحية|science|modern|1635-1703|أول من وصف الخلية النباتية وقانون هوك|بريطانيا|Robert_Hooke
antonie_van_leeuwenhoek|أنطوني فان ليفينهوك|Antonie van Leeuwenhoek|أبو علم الأحياء الدقيقة|science|modern|1632-1723|رائد المجهر ومكتشف البكتيريا|هولندا|Antonie_van_Leeuwenhoek
carl_linnaeus|كارل لينيوس|Carl Linnaeus|نظام التصنيف العلمي|science|modern|1707-1778|مؤسس التسمية الثنائية للكائنات|السويد|Carl_Linnaeus
gregor_mendel|غريغور مندل|Gregor Mendel|مؤسس علم الوراثة|science|modern|1822-1884|مؤسس علم الجينات والوراثة|النمسا|Gregor_Mendel
louis_pasteur|لويس باستور|Louis Pasteur|البسترة واللقاحات|medicine|modern|1822-1895|رائد علم الأحياء الدقيقة واللقاحات|فرنسا|Louis_Pasteur
robert_koch|روبرت كوخ|Robert Koch|ميكروب السل|medicine|modern|1843-1910|مؤسس علم الجراثيم ونوبل 1905|ألمانيا|Robert_Koch
alexander_fleming|ألكسندر فلمنج|Alexander Fleming|مكتشف البنسلين|medicine|modern|1881-1955|مكتشف البنسلين والمضادات الحيوية|اسكتلندا|Alexander_Fleming
edward_jenner|إدوارد جينر|Edward Jenner|مبتكر لقاح الجدري|medicine|modern|1749-1823|رائد علم المناعة والتطعيم|بريطانيا|Edward_Jenner
joseph_lister|جوزيف ليستر|Joseph Lister|رائد الجراحة المعقمة|medicine|modern|1827-1912|مبتكر التعقيم الجراحي|بريطانيا|Joseph_Lister
florence_nightingale|فلورنس نايتينغيل|Florence Nightingale|مؤسسة التمريض الحديث|medicine|modern|1820-1910|رائدة التمريض الحديث والإحصاء الطبي|بريطانيا|Florence_Nightingale
william_harvey|ويليام هارفي|William Harvey|مكتشف الدورة الدموية الكبرى|medicine|modern|1578-1657|وصف الدورة الدموية الكاملة|بريطانيا|William_Harvey
andreas_vesalius|أندرياس فيزاليوس|Andreas Vesalius|مؤسس التشريح الحديث|medicine|modern|1514-1564|مؤلف بنية جسم الإنسان|بلجيكا|Andreas_Vesalius
ignaz_semmelweis|إيغناز سيملويس|Ignaz Semmelweis|رائد غسل اليدين الطبي|medicine|modern|1818-1865|رائد الوقاية من العدوى الطبية|المجر|Ignaz_Semmelweis
ivan_pavlov|إيفان بافلوف|Ivan Pavlov|الإشراط الكلاسيكي|medicine|modern|1849-1936|عالم وظائف أعضاء ونوبل 1904|روسيا|Ivan_Pavlov
sigmund_freud|سيغموند فرويد|Sigmund Freud|التحليل النفسي|medicine|modern|1856-1939|مؤسس التحليل النفسي|النمسا|Sigmund_Freud
carl_jung|كارل يونغ|Carl Jung|علم النفس التحليلي|medicine|modern|1875-1961|مؤسس علم النفس التحليلي|سويسرا|Carl_Jung
jean_piaget|جان بياجيه|Jean Piaget|نمو الطفل المعرفي|philosophy|modern|1896-1980|عالم نفس تطوري ومعرفي|سويسرا|Jean_Piaget
lev_vygotsky|ليف فيغوتسكي|Lev Vygotsky|علم النفس التربوي|philosophy|modern|1896-1934|عالم نفس تطوري|روسيا|Lev_Vygotsky
jonas_salk|جوناس سولك|Jonas Salk|مطور لقاح شلل الأطفال|medicine|modern|1914-1995|مبتكر لقاح شلل الأطفال|أمريكا|Jonas_Salk
albert_sabin|ألبرت سابين|Albert Sabin|لقاح شلل الأطفال الفموي|medicine|modern|1906-1993|مطور اللقاح الفموي لشلل الأطفال|أمريكا|Albert_Sabin
james_watson|جيمس واتسون|James Watson|بنية DNA|science|contemporary|1928-|مشارك في اكتشاف اللولب المزدوج DNA|أمريكا|James_Watson
francis_crick|فرانسيس كريك|Francis Crick|بنية DNA|science|modern|1916-2004|مشارك في اكتشاف بنية DNA ونوبل 1962|بريطانيا|Francis_Crick
frederick_banting|فريدريك بانتينغ|Frederick Banting|مكتشف الإنسولين|medicine|modern|1891-1941|مشارك في اكتشاف الإنسولين ونوبل 1923|كندا|Frederick_Banting
charles_best|تشارلز بيست|Charles Best|الإنسولين|medicine|modern|1899-1978|عالم طب مشارك في اكتشاف الإنسولين|كندا|Charles_Best_(medical_scientist)
karl_landsteiner|كارل لاندشتاينر|Karl Landsteiner|فصائل الدم|medicine|modern|1868-1943|مكتشف فصائل الدم ABO ونوبل 1930|النمسا|Karl_Landsteiner
santiago_ramon_y_cajal|سانتياغو رامون إي كاخال|Santiago Ramón y Cajal|أبو علم الأعصاب|medicine|modern|1852-1934|رائد علم الأعصاب ونوبل 1906|إسبانيا|Santiago_Ram%C3%B3n_y_Cajal
christiaan_barnard|كريستيان برنارد|Christiaan Barnard|أول زراعة قلب|medicine|contemporary|1922-2001|أجرى أول عملية زراعة قلب بشري|جنوب أفريقيا|Christiaan_Barnard
katalin_kariko|كاتالين كاريكو|Katalin Karikó|لقاحات mRNA|medicine|contemporary|1955-|عالمة كيمياء حيوية ونوبل طب 2023|المجر|Katalin_Karik%C3%B3
drew_weissman|درو وايزمان|Drew Weissman|لقاحات mRNA|medicine|contemporary|1959-|عالم مناعة ونوبل طب 2023|أمريكا|Drew_Weissman
tu_youyou|تو يويو|Tu Youyou|مكتشفة الأرتيميسينين|medicine|contemporary|1930-|عالمة صيدلة مكتشفة دواء الملاريا ونوبل 2015|الصين|Tu_Youyou
rita_levi_montalcini|ريتا ليفي مونتالشيني|Rita Levi-Montalcini|عامل نمو الأعصاب|medicine|contemporary|1909-2012|عالمة أعصاب ونوبل 1986|إيطاليا|Rita_Levi-Montalcini
barbara_mcclintock|باربرا مكلينتوك|Barbara McClintock|الجينات القافزة|science|modern|1902-1992|عالمة وراثة خلوية ونوبل 1983|أمريكا|Barbara_McClintock
jane_goodall|جين غودال|Jane Goodall|عالمة الرئيسيات|science|contemporary|1934-|عالمة سلوك الحيوان وحماية الطبيعة|بريطانيا|Jane_Goodall
david_attenborough|ديفيد أتينبورو|David Attenborough|راوي الطبيعة|science|contemporary|1926-|مذيع وخبير تاريخ طبيعي|بريطانيا|David_Attenborough
rachel_carson|راشيل كارسون|Rachel Carson|الربيع الصامت|science|modern|1907-1964|عالمة أحياء بحرية ومؤلفة بيئية|أمريكا|Rachel_Carson
e_o_wilson|إدوارد أوسبورن ويلسون|E. O. Wilson|التنوع البيولوجي|science|contemporary|1929-2021|عالم أحياء وتنوع حيوي|أمريكا|E._O._Wilson
norman_borlaug|نورمان بورلوغ|Norman Borlaug|أبو الثورة الخضراء|science|modern|1914-2009|عالم زراعة ونوبل سلام 1970|أمريكا|Norman_Borlaug
george_washington_carver|جورج واشنطن كارفر|George Washington Carver|عالم النبات والزراعة|science|modern|1864-1943|عالم نبات ومبتكر زراعي|أمريكا|George_Washington_Carver
shinya_yamanaka|شينيا ياماناكا|Shinya Yamanaka|الخلايا الجذعية|medicine|contemporary|1962-|مبتكر الخلايا الجذعية المحفزة ونوبل 2012|اليابان|Shinya_Yamanaka
yoshinori_ohsumi|يوشينوري أوسومي|Yoshinori Ohsumi|الالتهام الذاتي|medicine|contemporary|1945-|عالم خلية ونوبل طب 2016|اليابان|Yoshinori_Ohsumi
tasuku_honjo|تاسوكو هونجو|Tasuku Honjo|علاج السرطان المناعي|medicine|contemporary|1942-|عالم مناعة ونوبل 2018|اليابان|Tasuku_Honjo
james_allison|جيمس أليسون|James P. Allison|علاج السرطان المناعي|medicine|contemporary|1948-|عالم مناعة ونوبل 2018|أمريكا|James_P._Allison
svante_paabo|سفانتي بابو|Svante Pääbo|الجينوم البشري القديم|medicine|contemporary|1955-|عالم وراثة تطورية ونوبل 2022|السويد|Svante_P%C3%A4%C3%A4bo
victor_ambros|فيكتور أمبروس|Victor Ambros|الرنا الميكروي|medicine|contemporary|1953-|مكتشف microRNA ونوبل 2024|أمريكا|Victor_Ambros
gary_ruvkun|غاري روفكون|Gary Ruvkun|الرنا الميكروي|medicine|contemporary|1952-|مكتشف microRNA ونوبل 2024|أمريكا|Gary_Ruvkun
harvey_alter|هارفي ألتر|Harvey J. Alter|التهاب الكبد سي|medicine|contemporary|1935-|باحث فيروسات ونوبل 2020|أمريكا|Harvey_J._Alter
michael_houghton|مايكل هوتون|Michael Houghton|التهاب الكبد سي|medicine|contemporary|1949-|باحث فيروسات ونوبل 2020|بريطانيا|Michael_Houghton
charles_rice|تشارلز رايس|Charles M. Rice|التهاب الكبد سي|medicine|contemporary|1952-|باحث فيروسات ونوبل 2020|أمريكا|Charles_M._Rice
paul_ehrlich|بول إرليخ|Paul Ehrlich|العلاج الكيميائي المناعي|medicine|modern|1854-1915|رائد المناعة ونوبل 1908|ألمانيا|Paul_Ehrlich
elias_metchnikoff|إيليا ميتشنيكوف|Élie Metchnikoff|الخلايا البلعمية|medicine|modern|1845-1916|مكتشف البلعمة ونوبل 1908|روسيا|Elie_Metchnikoff
camillo_golgi|كاميلو غولجي|Camillo Golgi|جهاز غولجي|medicine|modern|1843-1926|عالم خلية وأعصاب ونوبل 1906|إيطاليا|Camillo_Golgi
wilhelm_wundt|فيلهلم فونت|Wilhelm Wundt|أبو علم النفس التجريبي|philosophy|modern|1832-1920|مؤسس أول مختبر علم نفس|ألمانيا|Wilhelm_Wundt
b_f_skinner|بورهوس فريدريك سكينر|B. F. Skinner|السلوكية|philosophy|modern|1904-1990|رائد علم النفس السلوكي|أمريكا|B._F._Skinner
daniel_kahneman|دانيال كانمان|Daniel Kahneman|التفكير السريع والبطيء|philosophy|contemporary|1934-2024|عالم نفس واقتصاد سلوكي ونوبل 2002|أمريكا|Daniel_Kahneman
noam_chomsky|نعوم تشومسكي|Noam Chomsky|علم اللسانيات|philosophy|contemporary|1928-|عالم لسانيات ومفكر وفيلسوف|أمريكا|Noam_Chomsky
immanuel_kant|إيمانويل كانط|Immanuel Kant|نقد العقل الخالص|philosophy|modern|1724-1804|فيلسوف عصر التنوير الألماني|ألمانيا|Immanuel_Kant
john_locke|جون لوك|John Locke|أبو الليبرالية الكلاسيكية|philosophy|modern|1632-1704|فيلسوف تجريبي إنجليزي|بريطانيا|John_Locke
david_hume|ديفيد هيوم|David Hume|الفلسفة التجريبية|philosophy|modern|1711-1776|فيلسوف ومؤرخ اسكتلندي|اسكتلندا|David_Hume
baruch_spinoza|باروخ سبينوزا|Baruch Spinoza|فلسفة الأخلاق|philosophy|modern|1632-1677|فيلسوف عقلاني هولندي|هولندا|Baruch_Spinoza
jean_jacques_rousseau|جان جاك روسو|Jean-Jacques Rousseau|العقد الاجتماعي|philosophy|modern|1712-1778|فيلسوف ومفكر تربوي|سويسرا/فرنسا|Jean-Jacques_Rousseau
voltaire|فولتير|Voltaire|فرانسوا ماري أرويه|philosophy|modern|1694-1778|فيلسوف وكاتب عصر التنوير|فرنسا|Voltaire
montesquieu|مونتسكيو|Montesquieu|روح الشرائع|philosophy|modern|1689-1755|فيلسوف ومفكر فصل السلطات|فرنسا|Montesquieu
georg_hegel|غورغ فيلهلم فريدريش هيغل|Georg Wilhelm Friedrich Hegel|هيغل|philosophy|modern|1770-1831|فيلسوف المثالية الألمانية|ألمانيا|Georg_Wilhelm_Friedrich_Hegel
arthur_schopenhauer|أرتور شوبنهاور|Arthur Schopenhauer|شوبنهاور|philosophy|modern|1788-1860|فيلسوف ألماني|ألمانيا|Arthur_Schopenhauer
friedrich_nietzsche|فريدريك نيتشه|Friedrich Nietzsche|نيتشه|philosophy|modern|1844-1900|فيلسوف وكاتب ألماني|ألمانيا|Friedrich_Nietzsche
soren_kierkegaard|سورين كيركغور|Søren Kierkegaard|أبو الوجودية|philosophy|modern|1813-1855|فيلسوف دنماركي|الدنمارك|S%C3%B8ren_Kierkegaard
john_stuart_mill|جون ستيوارت مل|John Stuart Mill|عن الحرية|philosophy|modern|1806-1873|فيلسوف واقتصادي بريطاني|بريطانيا|John_Stuart_Mill
adam_smith|آدم سميث|Adam Smith|ثروة الأمم|philosophy|modern|1723-1790|أبو علم الاقتصاد الحديث|اسكتلندا|Adam_Smith
david_ricardo|ديفيد ريكاردو|David Ricardo|الميزة النسبية|philosophy|modern|1772-1823|عالم اقتصاد كلاسيكي|بريطانيا|David_Ricardo
john_maynard_keynes|جون مينارد كينز|John Maynard Keynes|الاقتصاد الكلي|philosophy|modern|1883-1946|مؤسس الاقتصاد الكينزي|بريطانيا|John_Maynard_Keynes
milton_friedman|ميلتون فريدمان|Milton Friedman|المدرسة النقدية|philosophy|contemporary|1912-2006|عالم اقتصاد ونوبل 1976|أمريكا|Milton_Friedman
amartya_sen|أمارتيا سن|Amartya Sen|اقتصاد التنمية|philosophy|contemporary|1933-|عالم اقتصاد وفيلسوف ونوبل 1998|الهند|Amartya_Sen
joseph_stiglitz|جوزيف ستيغليتز|Joseph Stiglitz|اقتصاد المعلومات|philosophy|contemporary|1943-|عالم اقتصاد ونوبل 2001|أمريكا|Joseph_Stiglitz
abdul_rahmane_al_kawakibi|عبد الرحمن الكواكبي|Abd al-Rahman al-Kawakibi|طبائع الاستبداد|philosophy|modern|1855-1902|مفكر ورائد نهضة عربي|سوريا|Abd_al-Rahman_al-Kawakibi
rifaa_al_tahtawi|رفاعة الطهطاوي|Rifa'a al-Tahtawi|تخليص الإبريز|philosophy|modern|1801-1873|مفكر ومترجم ورائد تعليم مصري|مصر|Rifa%27a_al-Tahtawi
muhammad_abduh|الإمام محمد عبده|Muhammad Abduh|رائد الإصلاح الفكري|philosophy|modern|1849-1905|مفكر ومصلح مصري|مصر|Muhammad_Abduh
jamal_al_din_al_afghani|جمال الدين الأفغاني|Jamal al-Din al-Afghani|الأفغاني|philosophy|modern|1838-1897|مفكر ومصلح شرقي|إيران|Jamal_al-Din_al-Afghani
taha_hussein|طه حسين|Taha Hussein|عميد الأدب العربي|literature|modern|1889-1973|أديب ومفكر ووزير معارف مصري|مصر|Taha_Hussein
abbas_mahmoud_al_aqqad|عباس محمود العقاد|Abbas Mahmoud al-Aqqad|صاحب العبقريات|literature|modern|1889-1964|أديب ومفكر وشاعر مصري|مصر|Abbas_Mahmoud_al-Aqqad
malik_bennabi|مالك بن نبي|Malek Bennabi|شروط النهضة|philosophy|modern|1905-1973|مفكر وفيلسوف حضارة جزائري|الجزائر|Malek_Bennabi
abd_el_hamid_ben_badis|عبد الحميد بن باديس|Abdelhamid Ben Badis|ابن باديس|history_leader|modern|1889-1940|مصلح وعالم ومؤسس جمعية العلماء|الجزائر|Abdelhamid_Ben_Badis
ali_al_wardi|علي الوردي|Ali Al-Wardi|رائد علم الاجتماع العراقي|philosophy|modern|1913-1995|عالم اجتماع ومؤرخ عراقي|العراق|Ali_Al-Wardi
karl_popper|كارل بوبر|Karl Popper|فلسفة العلم|philosophy|modern|1902-1994|فيلسوف العلم ومبدأ قابلية الدحض|النمسا/بريطانيا|Karl_Popper
thomas_kuhn|توماس كون|Thomas Kuhn|بنية الثورات العلمية|philosophy|modern|1922-1996|فيلسوف ومؤرخ علوم|أمريكا|Thomas_Kuhn
bertrand_russell|برتراند راسل|Bertrand Russell|مبادئ الرياضيات|philosophy|modern|1872-1970|فيلسوف وعالم منطق ونوبل أدب 1950|بريطانيا|Bertrand_Russell
ludwig_wittgenstein|لودفيغ فيتغنشتاين|Ludwig Wittgenstein|فلسفة اللغة|philosophy|modern|1889-1951|فيلسوف المنطق واللغة|النمسا|Ludwig_Wittgenstein
jean_paul_sartre|جان بول سارتر|Jean-Paul Sartre|الوجودية|philosophy|modern|1905-1980|فيلسوف وأديب وجودي|فرنسا|Jean-Paul_Sartre
simone_de_beauvoir|سيمون دي بوفوار|Simone de Beauvoir|فيلسوفة وأديبة|philosophy|modern|1908-1986|فيلسوفة وكاتبة فرنسية|فرنسا|Simone_de_Beauvoir
albert_camus|ألبير كامو|Albert Camus|الغريب|literature|modern|1913-1960|روائي وفيلسوف حائز نوبل 1957|الجزائر/فرنسا|Albert_Camus
michel_foucault|ميشال فوكو|Michel Foucault|تاريخ المعرفة|philosophy|contemporary|1926-1984|فيلسوف ومؤرخ أفكار|فرنسا|Michel_Foucault
jacques_derrida|جاك دريدا|Jacques Derrida|التفكيكية|philosophy|contemporary|1930-2004|فيلسوف فرنسي جزائري المولد|الجزائر/فرنسا|Jacques_Derrida
hannah_arendt|حنة أرندت|Hannah Arendt|الفلسفة السياسية|philosophy|modern|1906-1975|فيلسوفة ومنظرة سياسية|ألمانيا/أمريكا|Hannah_Arendt
john_rawls|جون رولز|John Rawls|نظرية في العدالة|philosophy|contemporary|1921-2002|فيلسوف سياسي وأخلاقي|أمريكا|John_Rawls
jurgen_habermas|يورغن هابرماس|Jürgen Habermas|الفعل التواصلي|philosophy|contemporary|1929-|فيلسوف وعالم اجتماع ألماني|ألمانيا|J%C3%BCrgen_Habermas
thomas_aquinas|توما الأكويني|Thomas Aquinas|الخلاصة اللاهوتية|philosophy|islamic_golden|1225-1274|فيلسوف ولاهوتي إيطالي|إيطاليا|Thomas_Aquinas
roger_bacon|روجر بيكون|Roger Bacon|المنهج التجريبي|science|islamic_golden|1219-1292|فيلسوف وعالم إنجليزي|بريطانيا|Roger_Bacon
francis_bacon|فرانسيس بيكون|Francis Bacon|الاستقراء العلمي|philosophy|modern|1561-1626|فيلسوف ومؤسس المنهج التجريبي الحديث|بريطانيا|Francis_Bacon
thomas_hobbes|توماس هوبز|Thomas Hobbes|اللفياثان|philosophy|modern|1588-1679|فيلسوف سياسي إنجليزي|بريطانيا|Thomas_Hobbes
niccolo_machiavelli|نيكولو مكيافيلي|Niccolò Machiavelli|الأمير|philosophy|modern|1469-1527|مفكر سياسي ومؤرخ إيطالي|إيطاليا|Niccol%C3%B2_Machiavelli
marcus_aurelius|ماركوس أوريليوس|Marcus Aurelius|التأملات|philosophy|ancient|121-180|إمبراطور وفيلسوف رواقي|روما|Marcus_Aurelius
seneca|سينيكا|Seneca the Younger|الرواقية|philosophy|ancient|4BC-65|فيلسوف وكاتب مسرحي روماني|روما|Seneca_the_Younger
cicero|شيشرون|Cicero|خطيب روما|philosophy|ancient|106BC-43BC|فيلسوف وخطيب وقانوني روماني|روما|Cicero
lucretius|لوكريتيوس|Lucretius|في طبيعة الأشياء|philosophy|ancient|99BC-55BC|شاعر وفيلسوف روماني|روما|Lucretius
epicurus|إبيقور|Epicurus|الإبيقورية|philosophy|ancient|341BC-270BC|فيلسوف إغريقي|اليونان|Epicurus
zeno_of_citium|زينون الرواقي|Zeno of Citium|مؤسس الرواقية|philosophy|ancient|334BC-262BC|مؤسس الفلسفة الرواقية|قبرص|Zeno_of_Citium
heraclitus|هيراقليطس|Heraclitus|فيلسوف التغير الدائم|philosophy|ancient|535BC-475BC|فيلسوف إغريقي|اليونان|Heraclitus
parmenides|بارمينيدس|Parmenides|الوجود الثابت|philosophy|ancient|515BC|فيلسوف إغريقي|إيطاليا|Parmenides
anaxagoras|أناكساجوراس|Anaxagoras|العقل الكوني|science|ancient|500BC-428BC|فيلسوف وعالم فلك إغريقي|اليونان|Anaxagoras
empedocles|إمبيدوقليس|Empedocles|العناصر الأربعة|philosophy|ancient|494BC-434BC|فيلسوف وطبيب إغريقي|صقلية|Empedocles
plutarch|بلوتارخ|Plutarch|الحياة المتوازية|history_leader|ancient|46-119|مؤرخ وكاتب سير إغريقي|اليونان|Plutarch
strabo|سترابو|Strabo|الجغرافيا|science|ancient|64BC-24|جغرافي ومؤرخ إغريقي|تركيا|Strabo
pliny_the_elder|بلينيوس الأكبر|Pliny the Elder|التاريخ الطبيعي|science|ancient|23-79|موسوعي ومؤلف التاريخ الطبيعي|روما|Pliny_the_Elder
vitruvius|فيتروفيوس|Vitruvius|في العمارة|inventor_tech|ancient|80BC-15BC|مهندس معماري روماني|روما|Vitruvius
al_masih_ibn_hakam|حنين بن إسحاق|Hunayn ibn Ishaq|شيخ المترجمين|medicine|islamic_golden|809-873|طبيب ومترجم بيت الحكمة|الحيرة|Hunayn_ibn_Ishaq
qutb_al_din_al_shirazi|قطب الدين الشيرازي|Qutb al-Din al-Shirazi|تفسير قوس قزح|science|islamic_golden|1236-1311|عالم فلك وفيزياء وطب|شيراز|Qutb_al-Din_al-Shirazi
kamal_al_din_al_farisi|كمال الدين الفارسي|Kamal al-Din al-Farisi|تنقيح المناظر|science|islamic_golden|1267-1319|عالم بصريات ورياضيات فسر قوس قزح|تبريز|Kamal_al-Din_al-Farisi
ibn_al_majdi|ابن المجدي|Ibn al-Majdi|شهاب الدين بن المجدي|math_cs|islamic_golden|1359-1447|عالم فلك ورياضيات وميقاتي الأزهر|القاهرة|Ibn_al-Majdi
baha_al_din_al_amili|بهاء الدين العاملي|Baha' al-din al-'Amili|الشيخ البهائي|math_cs|islamic_golden|1547-1621|عالم رياضيات ومهندس معماري|لبنان/إيران|Baha%27_al-din_al-%27Amili
ali_qushji|علي القوشجي|Ali Qushji|علاء الدين القوشجي|science|islamic_golden|1403-1474|عالم فلك ورياضيات عثماني|سمرقند|Ali_Qushji
mirim_celebi|ميريم جلبي|Mirim Çelebi|حفيد القوشجي|science|islamic_golden|1475-1525|عالم فلك ورياضيات عثماني|تركيا|Mirim_%C3%87elebi
ibn_abi_usaybia|ابن أبي أصيبعة|Ibn Abi Usaybi'a|عيون الأنباء في طبقات الأطباء|medicine|islamic_golden|1203-1270|طبيب ومؤرخ تاريخ الطب|دمشق|Ibn_Abi_Usaybi%27a
al_qazwini|زكريا القزويني|Zakariya al-Qazwini|عجائب المخلوقات|science|islamic_golden|1203-1283|جغرافي وعالم طبيعة|قزوين|Zakariya_al-Qazwini
al_yaqubi|اليعقوبي|Al-Ya'qubi|أحمد اليعقوبي|history_leader|islamic_golden|830-897|مؤرخ وجغرافي عباسي|بغداد|Al-Ya%27qubi
al_tabari|الطبري|Al-Tabari|محمد بن جرير الطبري|history_leader|islamic_golden|839-923|مؤرخ ومفسر كبير|طبرستان|Al-Tabari
ibn_al_athir|ابن الأثير|Ali ibn al-Athir|الكامل في التاريخ|history_leader|islamic_golden|1160-1233|مؤرخ عربي كبير|الموصل|Ali_ibn_al-Athir
ibn_kathir|ابن كثير|Ibn Kathir|البداية والنهاية|history_leader|islamic_golden|1300-1373|مؤرخ ومفسر شامي|دمشق|Ibn_Kathir
al_maqrizi|المقريزي|Al-Maqrizi|تقي الدين المقريزي|history_leader|islamic_golden|1364-1442|مؤرخ مصر ومؤلف الخطط|القاهرة|Al-Maqrizi
al_suyuti|جلال الدين السيوطي|Al-Suyuti|السيوطي|literature|islamic_golden|1445-1505|عالم موسوعي وأديب ومؤرخ|القاهرة|Al-Suyuti
ibn_manzur|ابن منظور|Ibn Manzur|لسان العرب|literature|islamic_golden|1233-1311|مؤلف معجم لسان العرب|تونس/مصر|Ibn_Manzur
al_firuzabadi|الفيروزآبادي|Al-Firuzabadi|القاموس المحيط|literature|islamic_golden|1329-1414|لغوي ومؤلف القاموس المحيط|شيراز|Al-Firuzabadi
al_zamakhshari|الزمخشري|Al-Zamakhshari|أساس البلاغة|literature|islamic_golden|1075-1144|عالم لغة وأدب|خوارزم|Al-Zamakhshari
ibn_faris|ابن فارس|Ibn Faris|مقاييس اللغة|literature|islamic_golden|941-1004|عالم لغة عربي|قزوين|Ibn_Faris
al_asfahani|أبو الفرج الأصفهاني|Abu al-Faraj al-Isfahani|كتاب الأغاني|literature|islamic_golden|897-967|مؤرخ وأديب وموسيقي|أصفهان|Abu_al-Faraj_al-Isfahani
yaqut_al_hamawi|ياقوت الحموي|Yaqut al-Hamawi|معجم البلدان|science|islamic_golden|1179-1229|جغرافي ومؤلف معجم البلدان|حلب|Yaqut_al-Hamawi
al_bakri|أبو عبيد البكري|Abu Abdullah al-Bakri|جغرافي أندلسي|science|islamic_golden|1014-1094|جغرافي ومؤرخ أندلسي|قرطبة|Abu_Abdullah_al-Bakri
ibn_al_raqqam|ابن الرقام|Ibn al-Raqqam|عالم فلك أندلسي|science|islamic_golden|1250-1315|عالم فلك ورياضيات|مرسية|Ibn_al-Raqqam
ibn_al_banna|ابن البناء المراكشي|Ibn al-Banna' al-Marrakushi|تلخيص أعمال الحساب|math_cs|islamic_golden|1256-1321|عالم رياضيات وفلك مغربي|مراكش|Ibn_al-Banna%27_al-Marrakushi
al_qalasadi|القلصادي|Al-Qalasadi|مطور الرموز الجبرية|math_cs|islamic_golden|1412-1486|عالم رياضيات ومبتكر رموز الجبر|الأندلس/تونس|Al-Qalasadi
ibn_hamdis|ابن حمديس|Ibn Hamdis|شاعر صقلية|literature|islamic_golden|1056-1133|شاعر عربي من صقلية|صقلية|Ibn_Hamdis
al_sharif_al_radi|الشريف الرضي|Al-Sharif al-Radi|شاعر ومفكر|literature|islamic_golden|970-1015|شاعر وأديب بغدادي|بغداد|Al-Sharif_al-Radi
badi_al_zaman_al_hamadhani|بديع الزمان الهمذاني|Badi' al-Zaman al-Hamadani|مؤسس المقامات|literature|islamic_golden|969-1007|مبتكر فن المقامات الأدبي|همذان|Badi%27_al-Zaman_al-Hamadani
abu_tammam|أبو تمام|Abu Tammam|حبيب بن أوس|literature|islamic_golden|788-845|شاعر عباسي وجامع الحماسة|جاسم|Abu_Tammam
al_buhturi|البحتري|Al-Buhturi|أبو عبادة البحتري|literature|islamic_golden|820-897|شاعر عباسي|منبج|Al-Buhturi
abu_nuwas|أبو نواس|Abu Nuwas|الحسن بن هانئ|literature|islamic_golden|756-814|شاعر عباسي مجدد|الأهواز|Abu_Nuwas
bashshar_ibn_burd|بشار بن برد|Bashshar ibn Burd|شاعر مخضرم|literature|islamic_golden|714-784|شاعر عباسي|البصرة|Bashshar_ibn_Burd
jarir|جرير|Jarir ibn Atiyah|جرير بن عطية|literature|islamic_golden|650-728|شاعر أموي|اليمامة|Jarir_ibn_Atiyah
al_farazdaq|الفرزدق|Al-Farazdaq|همام بن غالب|literature|islamic_golden|641-728|شاعر أموي|البصرة|Al-Farazdaq
al_akhtal|الأخطل|Al-Akhtal|غياث التغلبي|literature|islamic_golden|640-710|شاعر أموي|الحيرة|Al-Akhtal
qays_ibn_al_mulawwah|قيس بن الملوح|Qays ibn al-Mulawwah|مجنون ليلى|literature|islamic_golden|645-688|شاعر غزل أموي|نجد|Layla_and_Majnun
jamil_buthayna|جميل بثينة|Jamil ibn Ma'mar|جميل بن معمر|literature|islamic_golden|660-701|شاعر غزل عذري|وادي القرى|Jamil_ibn_Ma%27mar
tarafa_ibn_al_abd|طرفة بن العبد|Tarafa|شاعر معلقة|literature|ancient|543-569|شاعر جاهلي من أصحاب المعلقات|البحرين|Tarafa
zuhayr_ibn_abi_sulma|زهير بن أبي سلمى|Zuhayr bin Abi Sulma|شاعر الحكمة|literature|ancient|520-609|شاعر جاهلي من أصحاب المعلقات|نجد|Zuhayr_bin_Abi_Sulma
amr_ibn_kulthum|عمرو بن كلثوم|Amr ibn Kulthum|صاحب المعلقة|literature|ancient|526-584|شاعر وسيد تغلب|الجزيرة|Amr_ibn_Kulthum
labid_ibn_rabiah|لبيد بن ربيعة|Labid|شاعر مخضرم|literature|ancient|560-661|شاعر من أصحاب المعلقات|نجد|Labid
hassan_ibn_thabit|حسان بن ثابت|Hassan ibn Thabit|شاعر الرسول|literature|ancient|563-674|شاعر صحابي وأديب|المدينة المنورة|Hassan_ibn_Thabit
al_nabigha|النابغة الذبياني|Al-Nabigha|زياد بن معاوية|literature|ancient|535-604|شاعر جاهلي وحكم سوق عكاظ|نجد|Al-Nabigha
al_asha|الأعشى|Al-A'sha|صناجة العرب|literature|ancient|570-629|شاعر جاهلي من كبار الشعراء|اليمامة|Al-A%27sha
harun_al_rashid|هارون الرشيد|Harun al-Rashid|الخليفة الرشيد|history_leader|islamic_golden|763-809|الخليفة العباسي راعي العلم والترجمة|بغداد|Harun_al-Rashid
al_mamun|المأمون|Al-Ma'mun|مؤسس بيت الحكمة|history_leader|islamic_golden|786-833|الخليفة العباسي راعي بيت الحكمة|بغداد|Al-Ma%27mun
umar_ibn_al_khattab|عمر بن الخطاب|Umar|الفاروق عمر|history_leader|islamic_golden|584-644|ثاني الخلفاء الراشدين ورمز العدل|المدينة المنورة|Umar
ali_ibn_abi_talib|علي بن أبي طالب|Ali|الإمام علي|history_leader|islamic_golden|600-661|رابع الخلفاء الراشدين وخطيب بليغ|مكة|Ali
abu_bakr|أبو بكر الصديق|Abu Bakr|الصديق|history_leader|islamic_golden|573-634|أول الخلفاء الراشدين|مكة|Abu_Bakr
uthman_ibn_affan|عثمان بن عفان|Uthman|ذو النورين|history_leader|islamic_golden|576-656|ثالث الخلفاء الراشدين|مكة|Uthman
salah_al_din|صلاح الدين الأيوبي|Saladin|الناصر صلاح الدين|history_leader|islamic_golden|1137-1193|قائد عسكري ومؤسس الدولة الأيوبية|تكريت|Saladin
tariq_ibn_ziyad|طارق بن زياد|Tariq ibn Ziyad|فاتح الأندلس|history_leader|islamic_golden|670-720|قائد عسكري أمازيغي مسلم|المغرب|Tariq_ibn_Ziyad
musa_ibn_nusayr|موسى بن نصير|Musa ibn Nusayr|فاتح المغرب والأندلس|history_leader|islamic_golden|640-716|قائد ووالٍ أموي|الشام|Musa_ibn_Nusayr
khalid_ibn_al_walid|خالد بن الوليد|Khalid ibn al-Walid|سيف الله المسلول|history_leader|islamic_golden|585-642|قائد عسكري فذ|مكة|Khalid_ibn_al-Walid
amr_ibn_al_as|عمرو بن العاص|Amr ibn al-As|داهية العرب|history_leader|islamic_golden|573-664|قائد ودبلوماسي ووالٍ|مكة|Amr_ibn_al-As
abd_al_rahman_al_dakhil|عبد الرحمن الداخل|Abd al-Rahman I|صقر قريش|history_leader|islamic_golden|731-788|مؤسس الدولة الأموية في الأندلس|قرطبة|Abd_al-Rahman_I
abd_al_rahman_iii|عبد الرحمن الناصر|Abd al-Rahman III|الناصر لدين الله|history_leader|islamic_golden|891-961|خليفة قرطبة وراعي نهضتها|قرطبة|Abd_al-Rahman_III
umar_ibn_abd_al_aziz|عمر بن عبد العزيز|Umar II|خامس الخلفاء الراشدين|history_leader|islamic_golden|680-720|خليفة أموي عادل|دمشق|Umar_II
baibars|الظاهر بيبرس|Baibars|الملك الظاهر|history_leader|islamic_golden|1223-1277|سلطان المماليك وقائد عين جالوت|القاهرة|Baibars
qutuz|سيف الدين قطز|Qutuz|المظفر قطز|history_leader|islamic_golden|1221-1260|سلطان المماليك بطل عين جالوت|القاهرة|Qutuz
nur_ad_din|نور الدين زنكي|Nur ad-Din Zangi|الملك العادل|history_leader|islamic_golden|1118-1174|سلطان وموحد الشام ومصر|حلب|Nur_ad-Din_Zangi
yusuf_ibn_tashfin|يوسف بن تاشفين|Yusuf ibn Tashfin|أمير المرابطين|history_leader|islamic_golden|1009-1106|قائد المرابطين ومؤسس مراكش|المغرب|Yusuf_ibn_Tashfin
abd_al_mumin|عبد المؤمن بن علي|Abd al-Mu'min|مؤسس الموحدين|history_leader|islamic_golden|1094-1163|موحد المغرب الكبير والأندلس|الجزائر/المغرب|Abd_al-Mu%27min
mehmed_ii|محمد الفاتح|Mehmed II|السلطان الفاتح|history_leader|islamic_golden|1432-1481|سلطان عثماني فاتح القسطنطينية|تركيا|Mehmed_II
suleiman_magnificent|سليمان القانوني|Suleiman the Magnificent|السلطان سليمان|history_leader|modern|1494-1566|سلطان عثماني ومشرع قوانين|تركيا|Suleiman_the_Magnificent
zaynab_al_nafzawiya|زينب النفزاوية|Zaynab an-Nafzawiyyat|ملكة مراكش|history_leader|islamic_golden|1039-1072|شخصية سياسية مؤثرة في دولة المرابطين|المغرب|Zaynab_an-Nafzawiyyat
shajar_al_durr|شجر الدر|Shajar al-Durr|سلطانة مصر|history_leader|islamic_golden|1220-1257|سلطانة مصر المملوكية|القاهرة|Shajar_al-Durr
arwa_al_sulayhi|الملكة أروى الصليحي|Arwa al-Sulayhi|السيدة الحرة|history_leader|islamic_golden|1048-1138|ملكة اليمن الصليحية|اليمن|Arwa_al-Sulayhi
sayyida_al_hurra|السيدة الحرة|Sayyida al-Hurra|حاكمة تطوان|history_leader|modern|1485-1561|حاكمة تطوان والبحرية المغربية|المغرب|Sayyida_al-Hurra
zubayda_bint_jafar|زبيدة بنت جعفر|Zubaidah bint Ja'far|راعية درب زبيدة|history_leader|islamic_golden|762-831|أميرة عباسية راعية للعلم والهندسة المائية|بغداد|Zubaidah_bint_Ja%27far
kahina|الكاهنة ديهيا|Dihya|ديهيا الأوراسية|history_leader|islamic_golden|650-702|قائدة أمازيغية في جبال الأوراس|الجزائر|Dihya
tariq_juba_ii|يوبا الثاني|Juba II|الملك العالم|history_leader|ancient|48BC-23|ملك موريتانيا ومؤلف علمي وجغرافي|الجزائر|Juba_II
masinissa|ماسينيسا|Masinissa|موحد نوميديا|history_leader|ancient|238BC-148BC|ملك نوميديا الموحدة|الجزائر|Masinissa
jugurtha|يوغرطة|Jugurtha|الملك يوغرطة|history_leader|ancient|160BC-104BC|ملك نوميديا|الجزائر|Jugurtha
hannibal|حنبعل|Hannibal|هانيبال القرطاجي|history_leader|ancient|247BC-183BC|قائد عسكري قرطاجي أسطوري|تونس|Hannibal
elissa_dido|عليسة القرطاجية|Dido|مؤسسة قرطاج|history_leader|ancient|814BC|مؤسسة مدينة قرطاج|تونس|Dido
zenobia|زنوبيا|Zenobia|ملكة تدمر|history_leader|ancient|240-274|ملكة مملكة تدمر|سوريا|Zenobia
cleopatra|كليوباترا|Cleopatra|كليوباترا السابعة|history_leader|ancient|69BC-30BC|آخر ملوك البطالمة في مصر|مصر|Cleopatra
ramses_ii|رمسيس الثاني|Ramesses II|رمسيس الأكبر|history_leader|ancient|1303BC-1213BC|فرعون مصر العظيم|مصر|Ramesses_II
tutankhamun|توت عنخ آمون|Tutankhamun|الفرعون الذهبي|history_leader|ancient|1341BC-1323BC|فرعون مصر من الأسرة الثامنة عشرة|مصر|Tutankhamun
hatshepsut|حتشبسوت|Hatshepsut|الملكة حتشبسوت|history_leader|ancient|1507BC-1458BC|إحدى أعظم ملكات مصر القديمة|مصر|Hatshepsut
nefertiti|نفرتيتي|Nefertiti|الملكة نفرتيتي|history_leader|ancient|1370BC-1330BC|ملكة مصر القديمة|مصر|Nefertiti
akhenaten|أخناتون|Akhenaten|أمنحتب الرابع|history_leader|ancient|1353BC-1336BC|فرعون مصر|مصر|Akhenaten
thutmose_iii|تحتمس الثالث|Thutmose III|إمبراطور مصر|history_leader|ancient|1481BC-1425BC|قائد عسكري وفرعون مصري|مصر|Thutmose_III
khufu|خوفو|Khufu|باني الهرم الأكبر|history_leader|ancient|2589BC-2566BC|فرعون مصر باني الهرم الأكبر|مصر|Khufu
hammurabi|حمورابي|Hammurabi|صاحب شريعة حمورابي|history_leader|ancient|1810BC-1750BC|ملك بابل ومشرع أول مدونة قوانين|العراق|Hammurabi
nebuchadnezzar_ii|نبوخذ نصر الثاني|Nebuchadnezzar II|ملك بابل|history_leader|ancient|634BC-562BC|ملك بابل وباني حدائقها المعلقة|العراق|Nebuchadnezzar_II
gilgamesh|جلجامش|Gilgamesh|ملك أوروك|history_leader|ancient|2800BC|بطل أقدم ملحمة في التاريخ|العراق|Gilgamesh
sargon_of_akkad|سرجون الأكدي|Sargon of Akkad|مؤسس الإمبراطورية الأكدية|history_leader|ancient|2334BC-2279BC|مؤسس أول إمبراطورية تاريخية|العراق|Sargon_of_Akkad
ashurbanipal|آشوربانيبال|Ashurbanipal|صاحب مكتبة نينوى|history_leader|ancient|669BC-631BC|ملك آشور ومؤسس مكتبة نينوى|العراق|Ashurbanipal
alexander_the_great|الإسكندر الأكبر|Alexander the Great|الإسكندر المقدوني|history_leader|ancient|356BC-323BC|قائد عسكري ومؤسس إمبراطورية كبرى|مقدونيا|Alexander_the_Great
julius_caesar|يوليوس قيصر|Julius Caesar|غايوس يوليوس قيصر|history_leader|ancient|100BC-44BC|قائد وكاتب ورجل دولة روماني|روما|Julius_Caesar
augustus|أغسطس قيصر|Augustus|أوكتافيان|history_leader|ancient|63BC-14|أول إمبراطور روماني|روما|Augustus
constantine_great|قسطنطين العظيم|Constantine the Great|قسطنطين الأول|history_leader|ancient|272-337|إمبراطور روماني باني القسطنطينية|روما|Constantine_the_Great
justinian_i|جستنيان الأول|Justinian I|المشرع البيزنطي|history_leader|ancient|482-565|إمبراطور بيزنطة صاحب قانون جستنيان|بيزنطة|Justinian_I
cyrus_the_great|كورش الكبير|Cyrus the Great|مؤسس الإمبراطورية الأخمينية|history_leader|ancient|600BC-530BC|مؤسس فارس الأخمينية|فارس|Cyrus_the_Great
ashoka|أشوكا|Ashoka|الإمبراطور أشوكا|history_leader|ancient|304BC-232BC|إمبراطور ماوريا في الهند|الهند|Ashoka
qin_shi_huang|تشين شي هوانغ|Qin Shi Huang|موحد الصين|history_leader|ancient|259BC-210BC|أول إمبراطور موحد للصين|الصين|Qin_Shi_Huang
bilqis|بلقيس ملكة سبأ|Queen of Sheba|ملكة سبأ|history_leader|ancient|1000BC|ملكة مملكة سبأ التاريخية|اليمن|Queen_of_Sheba
hendrik_kamerlingh|هايكه كامرلينغ أونس|Heike Kamerlingh Onnes|الموصلية الفائقة|science|modern|1853-1926|مكتشف الموصلية الفائقة ونوبل 1913|هولندا|Heike_Kamerlingh_Onnes
john_bardeen_2|ليون كوبر|Leon Cooper|الموصلية الفائقة|science|contemporary|1930-2024|مشارك في نظرية BCS ونوبل 1972|أمريكا|Leon_Cooper
robert_schrieffer|روبرت شريفر|John Robert Schrieffer|نظرية BCS|science|contemporary|1931-2019|مشارك في نظرية الموصلية الفائقة|أمريكا|John_Robert_Schrieffer
stephen_weinberg_2|سوبرامانيان|Venki Ramakrishnan|الريبوسوم|science|contemporary|1952-|عالم بيولوجيا بنيوية ونوبل 2009|الهند/بريطانيا|Venki_Ramakrishnan
ada_yonath|عادا يوناث|Ada Yonath|بنية الريبوسوم|science|contemporary|1939-|عالمة بلورات ونوبل كيمياء 2009|فلسطين/أوروبا|Ada_Yonath
frances_arnold|فرانسيس أرنولد|Frances Arnold|التطور الموجه|science|contemporary|1956-|عالمة هندسة كيميائية ونوبل 2018|أمريكا|Frances_Arnold
carolyn_bertozzi|كارولين بيرتوزي|Carolyn Bertozzi|الكيمياء الحيوية المتعامدة|science|contemporary|1966-|عالمة كيمياء ونوبل 2022|أمريكا|Carolyn_Bertozzi
barry_sharpless|باري شاربلس|K. Barry Sharpless|الكيمياء النقرية|science|contemporary|1941-|فائز بنوبل كيمياء مرتين|أمريكا|Karl_Barry_Sharpless
moungi_bawendi|منجي الباوندي|Moungi Bawendi|النقاط الكمومية|science|contemporary|1961-|مكتشف النقاط الكمومية ونوبل 2023|تونس/أمريكا|Moungi_Bawendi
louis_brus|لويس بروس|Louis E. Brus|النقاط الكمومية|science|contemporary|1943-|مشارك في اكتشاف النقاط الكمومية ونوبل 2023|أمريكا|Louis_E._Brus
alexei_ekimov|أليكسي إيكيموف|Alexey Ekimov|النقاط الكمومية|science|contemporary|1945-|مشارك في اكتشاف النقاط الكمومية ونوبل 2023|روسيا|Alexey_Ekimov
david_baker|ديفيد بيكر|David Baker|تصميم البروتينات|science|contemporary|1962-|عالم كيمياء حيوية ونوبل 2024|أمريكا|David_Baker_(biochemist)
john_jumper|جون جمبر|John Jumper|ألفا فولد|science|contemporary|1985-|مطور AlphaFold ونوبل كيمياء 2024|أمريكا|John_Jumper
akira_yoshino|أكيرا يوشينو|Akira Yoshino|بطارية الليثيوم|inventor_tech|contemporary|1948-|مطور بطارية الليثيوم أيون ونوبل 2019|اليابان|Akira_Yoshino
john_goodenough|جون غوديناف|John B. Goodenough|بطارية الليثيوم|science|contemporary|1922-2023|أكبر فائز بنوبل سنا 2019|أمريكا|John_B._Goodenough
stanley_whittingham|ستانلي ويتينغهام|M. Stanley Whittingham|بطارية الليثيوم|science|contemporary|1941-|مشارك في ابتكار بطارية الليثيوم|بريطانيا/أمريكا|M._Stanley_Whittingham
ben_feringa|بن فيرينغا|Ben Feringa|الآلات الجزيئية|science|contemporary|1951-|مطور المحركات النانوية ونوبل 2016|هولندا|Ben_Feringa
fraser_stoddart|فريزر ستودارت|Fraser Stoddart|الآلات الجزيئية|science|contemporary|1942-2024|رائد الكيمياء فوق الجزيئية ونوبل 2016|اسكتلندا|Fraser_Stoddart
jean_pierre_sauvage|جان بيير سوفاج|Jean-Pierre Sauvage|الآلات الجزيئية|science|contemporary|1944-|عالم كيمياء ونوبل 2016|فرنسا|Jean-Pierre_Sauvage
dan_shechtman|روجر تسيان|Roger Y. Tsien|البروتين الفلوري الأخضر|science|contemporary|1952-2016|عالم كيمياء حيوية ونوبل 2008|أمريكا|Roger_Y._Tsien
osamu_shimomura|أوسامو شيمومورا|Osamu Shimomura|GFP|science|contemporary|1928-2018|مكتشف البروتين المتألق ونوبل 2008|اليابان|Osamu_Shimomura
harry_kroto|هارولد كروتو|Harold Kroto|الفوليرين|science|contemporary|1939-2016|مكتشف الفوليرين ونوبل 1996|بريطانيا|Harold_Kroto
richard_smalley|ريتشارد سمولي|Richard Smalley|النانو|science|contemporary|1943-2005|مشارك باكتشاف كرة بوكي ونوبل 1996|أمريكا|Richard_Smalley
andre_geim|أندريه غيم|Andre Geim|الجرافين|science|contemporary|1958-|مكتشف الجرافين ونوبل 2010|روسيا/بريطانيا|Andre_Geim
konstantin_novoselov|كونستانتين نوفوسيلوف|Konstantin Novoselov|الجرافين|science|contemporary|1974-|مكتشف الجرافين ونوبل 2010|روسيا/بريطانيا|Konstantin_Novoselov
charles_kao|تشارلز كاو|Charles K. Kao|الألياف البصرية|inventor_tech|contemporary|1933-2018|رائد الألياف الضوئية ونوبل 2009|هونغ كونغ|Charles_K._Kao
willard_boyle|ويلارد بويل|Willard Boyle|حساس CCD|inventor_tech|contemporary|1924-2011|مشارك باختراع حساس التصوير CCD ونوبل 2009|كندا|Willard_Boyle
george_smith|جورج سميث|George E. Smith|حساس CCD|inventor_tech|contemporary|1930-|مشارك باختراع حساس التصوير CCD ونوبل 2009|أمريكا|George_E._Smith
shuji_nakamura|شوجي ناكامورا|Shuji Nakamura|الديود الأزرق LED|inventor_tech|contemporary|1954-|مخترع مصباح LED الأزرق ونوبل 2014|اليابان|Shuji_Nakamura
isamu_akasaki|إيسامو أكاساكي|Isamu Akasaki|LED الأزرق|science|contemporary|1929-2021|مبتكر LED الأزرق ونوبل 2014|اليابان|Isamu_Akasaki
hiroshi_amano|هيروشي أمانو|Hiroshi Amano|LED الأزرق|science|contemporary|1960-|مبتكر LED الأزرق ونوبل 2014|اليابان|Hiroshi_Amano
syukuro_manabe|سيوكورو مانابي|Syukuro Manabe|نمذجة المناخ|science|contemporary|1931-|عالم أرصاد ومناخ ونوبل 2021|اليابان/أمريكا|Syukuro_Manabe
klaus_hasselmann|كلاوس هاسيلمان|Klaus Hasselmann|المناخ العالمي|science|contemporary|1931-|عالم محيطات ومناخ ونوبل 2021|ألمانيا|Klaus_Hasselmann
giorgio_parisi|جورجيو باريزي|Giorgio Parisi|الأنظمة المعقدة|science|contemporary|1948-|عالم فيزياء نظرية ونوبل 2021|إيطاليا|Giorgio_Parisi
didier_queloz|ديدييه كيلو|Didier Queloz|الكواكب الخارجية|science|contemporary|1966-|مكتشف أول كوكب خارج المجموعة ونوبل 2019|سويسرا|Didier_Queloz
michel_mayor|ميشيل مايور|Michel Mayor|الكواكب الخارجية|science|contemporary|1942-|مكتشف أول كوكب خارج المجموعة ونوبل 2019|سويسرا|Michel_Mayor
james_peebles|جيمس بيبلز|James Peebles|علم الكونيات الفيزيائي|science|contemporary|1935-|رائد علم الكون ونوبل 2019|كندا/أمريكا|James_Peebles
takaaki_kajita|تاكاكي كاجيتا|Takaaki Kajita|تذبذب النيوترينو|science|contemporary|1959-|عالم فيزياء جسيمات ونوبل 2015|اليابان|Takaaki_Kajita
arthur_mcdonald|آرثر ماكدونالد|Arthur B. McDonald|تذبذب النيوترينو|science|contemporary|1943-|عالم فيزياء فلكية ونوبل 2015|كندا|Arthur_B._McDonald
albert_fert|ألبرت فيرت|Albert Fert|المقاومة المغناطيسية العملاقة|science|contemporary|1938-|مكتشف GMR ونوبل 2007|فرنسا|Albert_Fert
peter_grunberg|بيتر غرونبيرغ|Peter Grünberg|الأقراص الصلبة|science|contemporary|1939-2018|مكتشف GMR ونوبل 2007|ألمانيا|Peter_Gr%C3%BCnberg
john_mather|جون ماذر|John C. Mather|إشعاع الخلفية الكونية|science|contemporary|1946-|عالم فلك في ناسا ونوبل 2006|أمريكا|John_C._Mather
george_smoot|جورج سموت|George Smoot|خلفية الكون|science|contemporary|1945-|عالم فلك وكونيات ونوبل 2006|أمريكا|George_Smoot
roy_glauber|روي غلوبر|Roy J. Glauber|البصريات الكمية|science|contemporary|1925-2018|رائد البصريات الكمية ونوبل 2005|أمريكا|Roy_J._Glauber
theodor_hansch|تيودور هانش|Theodor W. Hänsch|مشط التردد الليزري|science|contemporary|1941-|عالم ليزر ونوبل 2005|ألمانيا|Theodor_W._H%C3%A4nsch
david_gross|ديفيد غروس|David Gross|القوة النووية القوية|science|contemporary|1941-|عالم فيزياء جسيمات ونوبل 2004|أمريكا|David_Gross
frank_wilczek|فرانك ويلكزك|Frank Wilczek|الكواركات والبلورات الزمنية|science|contemporary|1951-|عالم فيزياء نظرية ونوبل 2004|أمريكا|Frank_Wilczek
anthony_leggett|أنتوني ليغيت|Anthony James Leggett|الميوعة الفائقة|science|contemporary|1938-|عالم فيزياء نظرية ونوبل 2003|بريطانيا|Anthony_James_Leggett
vitaly_ginzburg|فيتالي غينزبورغ|Vitaly Ginzburg|الموصلية الفائقة|science|contemporary|1916-2009|عالم فيزياء نظرية ونوبل 2003|روسيا|Vitaly_Ginzburg
riccardo_giacconi|ريكاردو جياكوني|Riccardo Giacconi|فلك الأشعة السينية|science|contemporary|1931-2018|رائد فلك الأشعة السينية ونوبل 2002|إيطاليا/أمريكا|Riccardo_Giacconi
wolfgang_ketterle|فولفغانغ كيترلي|Wolfgang Ketterle|تكاثف بوز أينشتاين|science|contemporary|1957-|عالم ذرات فائقة التبريد ونوبل 2001|ألمانيا|Wolfgang_Ketterle
eric_cornell|إريك كورنيل|Eric Allin Cornell|تكاثف بوز أينشتاين|science|contemporary|1961-|عالم فيزياء ذرية ونوبل 2001|أمريكا|Eric_Allin_Cornell
carl_wieman|كارل ويمان|Carl Wieman|تكاثف بوز أينشتاين|science|contemporary|1951-|عالم فيزياء وتعليم ونوبل 2001|أمريكا|Carl_Wieman
zhores_alfyorov|جوريس ألفيروف|Zhores Alferov|أشباه الموصلات|science|contemporary|1930-2019|عالم إلكترونيات ضوئية ونوبل 2000|روسيا|Zhores_Alferov
gerard_t_hooft|جيرارد هوفت|Gerard 't Hooft|نظرية المقياس|science|contemporary|1946-|عالم فيزياء نظرية ونوبل 1999|هولندا|Gerard_%27t_Hooft
robert_laughlin|روبرت لافلين|Robert B. Laughlin|تأثير هول الكمي|science|contemporary|1950-|عالم فيزياء ونوبل 1998|أمريكا|Robert_B._Laughlin
william_phillips|ويليام فيليبس|William Daniel Phillips|تبريد الليزر|science|contemporary|1948-|عالم ذرة وليزر ونوبل 1997|أمريكا|William_Daniel_Phillips
david_lee|ديفيد لي|David Lee|الميوعة الفائقة|science|contemporary|1931-|عالم فيزياء درجات منخفضة ونوبل 1996|أمريكا|David_Lee_(physicist)
frederick_reines|فريدريك راينس|Frederick Reines|مكتشف النيوترينو|science|modern|1918-1998|مكتشف النيوترينو ونوبل 1995|أمريكا|Frederick_Reines
martin_perl|مارتن بيرل|Martin Lewis Perl|جسيم تاو|science|contemporary|1927-2014|مكتشف لبتون تاو ونوبل 1995|أمريكا|Martin_Lewis_Perl
russell_hulse|راسل هالس|Russell Alan Hulse|النجوم النابضة المزدوجة|science|contemporary|1950-|عالم فلك راديوي ونوبل 1993|أمريكا|Russell_Alan_Hulse
joseph_taylor|جوزيف تايلور|Joseph Hooton Taylor Jr.|النجم النابض|science|contemporary|1941-|عالم فيزياء فلكية ونوبل 1993|أمريكا|Joseph_Hooton_Taylor_Jr.
georges_charpak|جورج شارباك|Georges Charpak|كواشف الجسيمات|science|contemporary|1924-2010|مبتكر كواشف الجسيمات ونوبل 1992|فرنسا|Georges_Charpak
pierre_gilles_de_gennes|بيير جيل دي جين|Pierre-Gilles de Gennes|البلورات السائلة|science|contemporary|1932-2007|عالم مادة ناعمة وبوليمرات ونوبل 1991|فرنسا|Pierre-Gilles_de_Gennes
jerome_friedman|جيروم فريدمان|Jerome Isaac Friedman|بنية البروتون|science|contemporary|1930-|مكتشف بنية الكوارك بالبروتون ونوبل 1990|أمريكا|Jerome_Isaac_Friedman
norman_ramsey|نورمان رامزي|Norman Foster Ramsey Jr.|الساعات الذرية|science|modern|1915-2011|رائد الساعات الذرية ونوبل 1989|أمريكا|Norman_Foster_Ramsey_Jr.
leon_lederman|ليون ليدرمان|Leon M. Lederman|فيزياء الجسيمات|science|contemporary|1922-2018|مكتشف نيوترينو الميون ونوبل 1988|أمريكا|Leon_M._Lederman
heinrich_rohrer|هاينريش روهرير|Heinrich Rohrer|مجهر المسح النفقي|inventor_tech|contemporary|1933-2013|مبتكر مجهر الذرات ونوبل 1986|سويسرا|Heinrich_Rohrer
gerd_binnig|جيرد بينيج|Gerd Binnig|مجهر القوة الذرية|inventor_tech|contemporary|1947-|مبتكر المجهر النفقي ونوبل 1986|ألمانيا|Gerd_Binnig
ernst_ruska|إرنست روسكا|Ernst Ruska|المجهر الإلكتروني|inventor_tech|modern|1906-1988|مخترع المجهر الإلكتروني ونوبل 1986|ألمانيا|Ernst_Ruska
klaus_von_klitzing|كلاوس فون كليتزينغ|Klaus von Klitzing|تأثير هول الكمي|science|contemporary|1943-|مكتشف تأثير هول الكمي ونوبل 1985|ألمانيا|Klaus_von_Klitzing
carlo_rubbia|كارلو روبيا|Carlo Rubbia|جسيمات W و Z|science|contemporary|1934-|عالم فيزياء جسيمات ونوبل 1984|إيطاليا|Carlo_Rubbia
simon_van_der_meer|سيمون فان دير مير|Simon van der Meer|مسرع سيرن|inventor_tech|contemporary|1925-2011|مهندس مسرعات الجسيمات ونوبل 1984|هولندا|Simon_van_der_Meer
kenneth_wilson|كينيث ويلسون|Kenneth G. Wilson|تحولات الطور|science|contemporary|1936-2013|عالم فيزياء نظرية ونوبل 1982|أمريكا|Kenneth_G._Wilson
nicolaas_bloembergen|نيكولاس بلومبرغن|Nicolaas Bloembergen|الليزر غير الخطي|science|contemporary|1920-2017|رائد التحليل الطيفي بالليزر ونوبل 1981|هولندا/أمريكا|Nicolaas_Bloembergen
arno_penzias|آرنو بينزياس|Arno Allan Penzias|إشعاع الانفجار العظيم|science|contemporary|1933-2024|مشارك باكتشاف خلفية الميكروويف الكونية|ألمانيا/أمريكا|Arno_Allan_Penzias
robert_woodrow_wilson|روبرت ويلسون|Robert Woodrow Wilson|إشعاع الخلفية|science|contemporary|1936-|مشارك باكتشاف خلفية الميكروويف ونوبل 1978|أمريكا|Robert_Woodrow_Wilson
pyotr_kapitsa|بيوتر كابيتسا|Pyotr Kapitsa|فيزياء درجات الحرارة المنخفضة|science|modern|1894-1984|مكتشف ميوعة الهيليوم الفائقة ونوبل 1978|روسيا|Pyotr_Kapitsa
philip_anderson|فيليب أندرسون|Philip W. Anderson|فيزياء الحالة الصلبة|science|contemporary|1923-2020|عالم فيزياء مواد ونوبل 1977|أمريكا|Philip_W._Anderson
samuel_ting|صمويل تينغ|Samuel C. C. Ting|كوارك السحر|science|contemporary|1936-|مكتشف جسيم J/psi ونوبل 1976|أمريكا|Samuel_C._C._Ting
martin_ryle|مارتن رايل|Martin Ryle|علم الفلك الراديوي|science|modern|1918-1984|مبتكر التلسكوب التركيبي ونوبل 1974|بريطانيا|Martin_Ryle
antony_hewish|أنتوني هيويش|Antony Hewish|النجوم النابضة|science|contemporary|1924-2021|عالم فلك راديوي ونوبل 1974|بريطانيا|Antony_Hewish
brian_josephson|بريان جوزيفسون|Brian Josephson|تأثير جوزيفسون|science|contemporary|1940-|فيزيائي نفق الكم ونوبل 1973|بريطانيا|Brian_Josephson
leo_esaki|ليو إيساكي|Leo Esaki|النفق الكمي|science|contemporary|1925-|مبتكر صمام النفق ونوبل 1973|اليابان|Leo_Esaki
dennis_gabor|دينيس غابور|Dennis Gabor|مخترع الهولوغرام|inventor_tech|modern|1900-1979|مخترع التصوير المجسم الهولوغرافي ونوبل 1971|المجر|Dennis_Gabor
hannes_alfven|هانيس ألفين|Hannes Alfvén|فيزياء البلازما|science|modern|1908-1995|مؤسس الهيدروديناميكا المغناطيسية ونوبل 1970|السويد|Hannes_Alfv%C3%A9n
luis_alvarez|لويس ألفاريز|Luis Walter Alvarez|أسباب انقراض الديناصورات|science|modern|1911-1988|فيزيائي جسيمات وكشف أثر النيزك|أمريكا|Luis_Walter_Alvarez
hans_bethe|هانز بيته|Hans Bethe|اندماج النجوم|science|modern|1906-2005|مفسر التفاعلات النووية بالنجوم ونوبل 1967|ألمانيا/أمريكا|Hans_Bethe
sin_itiro_tomonaga|شينيتشيرو توموناغا|Sin-Itiro Tomonaga|الكهروديناميكا الكمية|science|modern|1906-1979|مشارك بوضع QED ونوبل 1965|اليابان|Sin-Itiro_Tomonaga
julian_schwinger|جوليان شوينغر|Julian Schwinger|الكهروديناميكا الكمية|science|modern|1918-1994|مشارك بوضع QED ونوبل 1965|أمريكا|Julian_Schwinger
charles_townes|تشارلز تاونز|Charles H. Townes|مبتكر الميزر والليزر|inventor_tech|modern|1915-2015|مخترع الميزر ونوبل 1964|أمريكا|Charles_H._Townes
nikolay_basov|نيكولاي باسوف|Nikolay Basov|مخترع الليزر|inventor_tech|modern|1922-2001|رائد الليزر ونوبل 1964|روسيا|Nikolay_Basov
aleksandr_prokhorov|ألكسندر بروخوروف|Alexander Prokhorov|مخترع الليزر|inventor_tech|modern|1916-2002|رائد الليزر ونوبل 1964|روسيا|Alexander_Prokhorov
maria_goeppert_mayer|ماريا غوبرت ماير|Maria Goeppert Mayer|نموذج القشرة النووية|science|modern|1906-1972|عالمة فيزياء نووية ونوبل 1963|ألمانيا/أمريكا|Maria_Goeppert_Mayer
eugene_wigner|يوجين ويغنر|Eugene Wigner|التناظر الفيزيائي|science|modern|1902-1995|عالم فيزياء رياضية ونوبل 1963|المجر/أمريكا|Eugene_Wigner
lev_landau|ليف لانداو|Lev Landau|المادة المكثفة|science|modern|1908-1968|عالم فيزياء نظرية سوفيتي ونوبل 1962|أذربيجان/روسيا|Lev_Landau
donald_glaser|دونالد غلاسر|Donald A. Glaser|غرفة الفقاعات|inventor_tech|modern|1926-2013|مخترع غرفة الفقاعات ونوبل 1960|أمريكا|Donald_A._Glaser
emilio_segre|إميليو سيغري|Emilio Segrè|البروتون المضاد|science|modern|1905-1989|مكتشف البروتون المضاد ونوبل 1959|إيطاليا/أمريكا|Emilio_Segr%C3%A8
pavel_cherenkov|بافيل شيرينكوف|Pavel Cherenkov|إشعاع شيرينكوف|science|modern|1904-1990|مكتشف إشعاع شيرينكوف ونوبل 1958|روسيا|Pavel_Cherenkov
chen_ning_yang|تشين نينغ يانغ|Chen-Ning Yang|كسر التكافؤ|science|modern|1922-|عالم فيزياء نظرية ونوبل 1957|الصين/أمريكا|Chen-Ning_Yang
tsung_dao_lee|تسونغ داو لي|Tsung-Dao Lee|كسر التكافؤ|science|modern|1926-2024|عالم فيزياء نظرية ونوبل 1957|الصين/أمريكا|Tsung-Dao_Lee
isidor_isaac_rabi|إيزيدور رابي|Isidor Isaac Rabi|الرنين النووي المغناطيسي|science|modern|1898-1988|مكتشف الرنين المغناطيسي النووي ونوبل 1944|النمسا/أمريكا|Isidor_Isaac_Rabi
carl_david_anderson|كارل ديفيد أندرسون|Carl David Anderson|مكتشف البوزيترون|science|modern|1905-1991|مكتشف المادة المضادة البوزيترون ونوبل 1936|أمريكا|Carl_David_Anderson
victor_hess|فيكتور هيس|Victor Francis Hess|الأشعة الكونية|science|modern|1883-1964|مكتشف الأشعة الكونية ونوبل 1936|النمسا|Victor_Francis_Hess
robert_millikan|روبرت ميليكان|Robert Andrews Millikan|شحنة الإلكترون|science|modern|1868-1953|قاس شحنة الإلكترون ونوبل 1923|أمريكا|Robert_Andrews_Millikan
johannes_stark|بيتر زيمان|Pieter Zeeman|تأثير زيمان|science|modern|1865-1943|مكتشف تأثير المغناطيس على الضوء ونوبل 1902|هولندا|Pieter_Zeeman
john_strutt_rayleigh|لورد رايلي|Lord Rayleigh|تشتت رايلي ولون السماء|science|modern|1842-1919|مفسر زرقة السماء ومكتشف الأرغون|بريطانيا|Lord_Rayleigh
albert_michelson|ألبرت ميكلسون|Albert A. Michelson|تجربة ميكلسون ومورلي|science|modern|1852-1931|قاس سرعة الضوء بدقة ونوبل 1907|أمريكا|Albert_A._Michelson
gabriel_lippmann|غابرييل ليبمان|Gabriel Lippmann|التصوير الفوتوغرافي الملون|inventor_tech|modern|1845-1921|مبتكر التصوير الملون التداخلي ونوبل 1908|فرنسا|Gabriel_Lippmann
william_henry_bragg|ويليام هنري براغ|William Henry Bragg|حيود الأشعة السينية|science|modern|1862-1942|رائد تحليل البلورات بالأشعة ونوبل 1915|بريطانيا|William_Henry_Bragg
lawrence_bragg|لورنس براغ|Lawrence Bragg|أصغر فائز بنوبل فيزياء|science|modern|1890-1971|عالم بلورات ونوبل 1915 بعمر 25|أستراليا/بريطانيا|Lawrence_Bragg
charles_wilson|تشارلز ويلسون|Charles Thomson Rees Wilson|غرفة السحاب|inventor_tech|modern|1869-1959|مخترع غرفة السحاب ونوبل 1927|اسكتلندا|Charles_Thomson_Rees_Wilson
owen_richardson|أوين ريتشاردسون|Owen Willans Richardson|الانبعاث الحراري|science|modern|1879-1959|عالم إلكترونيات ونوبل 1928|بريطانيا|Owen_Willans_Richardson
hideki_yukawa|هيديكي يوكاوا|Hideki Yukawa|الميزون|science|modern|1907-1981|متنبئ الميزون وأول ياباني ينال نوبل 1949|اليابان|Hideki_Yukawa
cecil_powell|سيسيل باول|Cecil Frank Powell|البيون|science|modern|1903-1969|مكتشف البيون ونوبل 1950|بريطانيا|Cecil_Frank_Powell
walther_bothe|والتر بوثه|Walther Bothe|طريقة التطابق|science|modern|1891-1957|عالم فيزياء نووية ونوبل 1954|ألمانيا|Walther_Bothe
polykarp_kusch|بوليكارب كوش|Polykarp Kusch|العزم المغناطيسي للإلكترون|science|modern|1911-1993|عالم فيزياء ذرية ونوبل 1955|أمريكا|Polykarp_Kusch
emilio_fermi_2|لويجي جلفاني|Luigi Galvani|الكهرباء الحيوية|science|modern|1737-1798|مكتشف الكهرباء الحيوية في الأعصاب|إيطاليا|Luigi_Galvani
alessandro_volta|أليساندرو فولتا|Alessandro Volta|مخترع البطارية|inventor_tech|modern|1745-1827|مخترع العمود الفولتي البطارية|إيطاليا|Alessandro_Volta
andre_marie_ampere|أندريه ماري أمبير|André-Marie Ampère|وحدة الأمبير|science|modern|1775-1836|مؤسس الكهروديناميكا|فرنسا|Andr%C3%A9-Marie_Amp%C3%A8re
georg_ohm|غيورغ أوم|Georg Ohm|قانون أوم|science|modern|1789-1854|مكتشف قانون المقاومة الكهربائية|ألمانيا|Georg_Ohm
hans_christian_orsted|هانز كريستيان أورستد|Hans Christian Ørsted|المجال المغناطيسي للتيار|science|modern|1777-1851|مكتشف علاقة الكهرباء بالمغناطيسية|الدنمارك|Hans_Christian_%C3%98rsted
heinrich_hertz|هاينريش هيرتز|Heinrich Hertz|مكتشف الموجات الكهرومغناطيسية|science|modern|1857-1894|أثبت وجود الموجات الراديوية|ألمانيا|Heinrich_Hertz
joseph_henry|جوزيف هنري|Joseph Henry|المحرك الكهرومغناطيسي|inventor_tech|modern|1797-1878|مكتشف الحث الذاتي ووحدة الهنري|أمريكا|Joseph_Henry
charles_coulomb|تشارلز أوغستين دي كولوم|Charles-Augustin de Coulomb|قانون كولوم|science|modern|1736-1806|واضع قانون القوى الكهربائية|فرنسا|Charles-Augustin_de_Coulomb
henry_cavendish|هنري كافنديش|Henry Cavendish|مكتشف الهيدروجين|science|modern|1731-1810|قاس كتلة الأرض ومكتشف الهيدروجين|بريطانيا|Henry_Cavendish
joseph_priestley|جوزيف بريستلي|Joseph Priestley|مكتشف الأكسجين|science|modern|1733-1804|مشارك باكتشاف الأكسجين|بريطانيا|Joseph_Priestley
carl_wilhelm_scheele|كارل فيلهلم شيله|Carl Wilhelm Scheele|مكتشف الأكسجين والكلور|science|modern|1742-1786|كيميائي مكتشف عدة عناصر|السويد|Carl_Wilhelm_Scheele
humphry_davy|همفري ديفي|Humphry Davy|مكتشف الصوديوم والبوتاسيوم|science|modern|1778-1829|كيميائي ومخترع مصباح الأمان|بريطانيا|Humphry_Davy
jons_jacob_berzelius|يونس ياكوب برسيليوس|Jöns Jacob Berzelius|الرموز الكيميائية|science|modern|1779-1848|واضع الرموز الكيميائية الحديثة|السويد|J%C3%B6ns_Jacob_Berzelius
justus_von_liebig|يوستوس فون ليبيغ|Justus von Liebig|الأسمدة والكيمياء العضوية|science|modern|1803-1873|رائد الكيمياء الزراعية والعضوية|ألمانيا|Justus_von_Liebig
friedrich_wohler|فريدريش فولر|Friedrich Wöhler|تخليق اليوريا|science|modern|1800-1882|مؤسس التخليق الكيميائي العضوي|ألمانيا|Friedrich_W%C3%B6hler
august_kekule|أوغست كيكوله|August Kekulé|بنية البنزين|science|modern|1829-1896|مكتشف التركيب الحلقي للبنزين|ألمانيا|August_Kekul%C3%A9
stanislao_cannizzaro|ستانيسلاو كانيزارو|Stanislao Cannizzaro|الأوزان الذرية|science|modern|1826-1910|ميز بين الذرة والجزيء|إيطاليا|Stanislao_Cannizzaro
henry_moseley|هنري موزلي|Henry Moseley|العدد الذري|science|modern|1887-1915|ربط الطيف بالعدد الذري|بريطانيا|Henry_Moseley
glenn_seaborg|غلين سيبورغ|Glenn T. Seaborg|العناصر فائقة الثقل|science|modern|1912-1999|مكتشف البلوتونيوم وعناصر ما بعد اليورانيوم|أمريكا|Glenn_T._Seaborg
frederick_sanger|فريدريك سانغر|Frederick Sanger|تسلسل البروتين وDNA|science|modern|1918-2013|الوحيد الحائز على نوبل كيمياء مرتين|بريطانيا|Frederick_Sanger
kary_mullis|كاري موليس|Kary Mullis|مخترع تفاعل PCR|inventor_tech|contemporary|1944-2019|مخترع تقنية تضخيم الحمض النووي PCR|أمريكا|Kary_Mullis
ahmed_al_rayyes|فاروق شوقي|Shoukry Sarhan|فتى الشاشة|art_music|modern|1925-1997|ممثل سينمائي مصري قدير|مصر|Shoukry_Sarhan
ahmed_zaki|أحمد زكي|Ahmed Zaki|النمر الأسود|art_music|contemporary|1949-2005|ممثل مصري قدير|مصر|Ahmed_Zaki
omar_sharif|عمر الشريف|Omar Sharif|لورانس العرب ودكتور جيفاغو|art_music|modern|1932-2015|ممثل مصري عالمي حائز غولدن غلوب|مصر|Omar_Sharif
faten_hamama|فاتن حمامة|Faten Hamama|سيدة الشاشة العربية|art_music|modern|1931-2015|ممثلة مصرية أيقونية|مصر|Faten_Hamama
adel_emam|عادل إمام|Adel Emam|الزعيم|art_music|contemporary|1940-|ممثل كوميدي ودرامي عربي كبير|مصر|Adel_Emam
youssef_chahine|يوسف شاهين|Youssef Chahine|مخرج باب الحديد|art_music|modern|1926-2008|مخرج سينمائي مصري عالمي|مصر|Youssef_Chahine
naguib_mahfouz|نجيب محفوظ|Naguib Mahfouz|ثلاثية القاهرة|literature|modern|1911-2006|أديب وروائي عربي حائز نوبل 1988|مصر|Naguib_Mahfouz
mahmoud_darwish|محمود درويش|Mahmoud Darwish|شاعر فلسطين|literature|contemporary|1941-2008|شاعر المقاومة والإنسانية الفلسطيني|فلسطين|Mahmoud_Darwish
nizar_qabbani|نزار قباني|Nizar Qabbani|شاعر دمشق|literature|modern|1923-1998|شاعر ودبلوماسي سوري|سوريا|Nizar_Qabbani
gibran_khalil_gibran|جبران خليل جبران|Kahlil Gibran|مؤلف النبي|literature|modern|1883-1931|فيلسوف وشاعر ورسام لبناني|لبنان|Kahlil_Gibran
mikhail_naimy|ميخائيل نعيمة|Mikhail Naimy|أديب المهجر|literature|modern|1889-1988|أديب وفيلسوف لبناني|لبنان|Mikhail_Naimy
elia_abu_madi|إيليا أبو ماضي|Elia Abu Madi|شاعر المهجر|literature|modern|1890-1957|شاعر لبناني من شعراء المهجر|لبنان|Elia_Abu_Madi
ahmed_shawqi|أحمد شوقي|Ahmed Shawqi|أمير الشعراء|literature|modern|1868-1932|شاعر مصري ملقب بأمير الشعراء|مصر|Ahmed_Shawqi
hafez_ibrahim|حافظ إبراهيم|Hafez Ibrahim|شاعر النيل|literature|modern|1872-1932|شاعر مصري|مصر|Hafez_Ibrahim
abu_al_qasim_al_shabbi|أبو القاسم الشابي|Aboul-Qacem Echebbi|شاعر الخضراء|literature|modern|1909-1934|شاعر تونسي صاحب إرادة الحياة|تونس|Aboul-Qacem_Echebbi
badr_shakir_al_sayyab|بدر شاكر السياب|Badr Shakir al-Sayyab|رائد الشعر الحر|literature|modern|1926-1964|شاعر عراقي رائد الشعر الحر|العراق|Badr_Shakir_al-Sayyab
nazik_al_malaika|نازك الملائكة|Nazik Al-Malaika|رائدة الشعر الحر|literature|modern|1923-2007|شاعرة وناقدة عراقية|العراق|Nazik_Al-Malaika
adunis|أدونيس|Adonis|علي أحمد سعيد إسبر|literature|contemporary|1930-|شاعر ومفكر سوري|سوريا|Adonis_(poet)
fadwa_tuqan|فدوى طوقان|Fadwa Tuqan|شاعرة فلسطين|literature|modern|1917-2003|شاعرة فلسطينية|فلسطين|Fadwa_Tuqan
ghassan_kanafani|غسان كنفاني|Ghassan Kanafani|عائد إلى حيفا|literature|modern|1936-1972|روائي وصحفي فلسطيني|فلسطين|Ghassan_Kanafani
emile_habibi|إميل حبيبي|Emile Habibi|المتشائل|literature|contemporary|1922-1996|روائي وسياسي فلسطيني|فلسطين|Emile_Habibi
tayeb_salih|الطيب صالح|Tayeb Salih|موسم الهجرة إلى الشمال|literature|contemporary|1929-2009|روائي سوداني عالمي|السودان|Tayeb_Salih
tawfiq_al_hakim|توفيق الحكيم|Tawfiq al-Hakim|رائد المسرح الذهني|literature|modern|1898-1987|كاتب وروائي ومسرحي مصري|مصر|Tawfiq_al-Hakim
youssef_idris|يوسف إدريس|Yusuf Idris|رائد القصة القصيرة|literature|modern|1927-1991|كاتب وقاص وطبيب مصري|مصر|Yusuf_Idris
ihsan_abdel_quddous|إحسان عبد القدوس|Ihsan Abdel Quddous|روائي مصري|literature|modern|1919-1990|روائي وصحفي مصري|مصر|Ihsan_Abdel_Quddous
mustafa_lutfi_al_manfaluti|مصطفى لطفي المنفلوطي|Mustafa Lutfi al-Manfaluti|النظرات والعبرات|literature|modern|1876-1924|أديب وكاتب مصري|مصر|Mustafa_Lutfi_al-Manfaluti
mustafa_sadiq_al_rafii|مصطفى صادق الرافعي|Mustafa Sadiq al-Rafi'i|وحي القلم|literature|modern|1880-1937|أديب وشاعر مصري|مصر|Mustafa_Sadiq_al-Rafi%27i
ali_al_tantawi|علي الطنطاوي|Ali Al-Tantawi|أديب الفقهاء|literature|modern|1909-1999|أديب وعالم سوري|سوريا|Ali_Al-Tantawi
abdelrahman_munif|عبد الرحمن منيف|Abdul Rahman Munif|مدن الملح|literature|contemporary|1933-2004|روائي عربي|السعودية/الأردن|Abdul_Rahman_Munif
ghazi_al_gosaibi|غازي القصيبي|Ghazi Abdul Rahman Al Gosaibi|شقة الحرية|literature|contemporary|1940-2010|شاعر وروائي ودبلوماسي سعودي|السعودية|Ghazi_Abdul_Rahman_Al_Gosaibi
ahlam_mosteghanemi|أحلام مستغانمي|Ahlam Mosteghanemi|ذاكرة الجسد|literature|contemporary|1953-|روائية وشاعرة جزائرية|الجزائر|Ahlam_Mosteghanemi
assia_djebar|آسيا جبار|Assia Djebar|روائية أكاديمية الفرنسية|literature|contemporary|1936-2015|روائية ومخرجة جزائرية|الجزائر|Assia_Djebar
kateb_yacine|كاتب ياسين|Kateb Yacine|نجمة|literature|modern|1929-1989|كاتب ومسرحي جزائري|الجزائر|Kateb_Yacine
mouloud_feraoun|مولود فرعون|Mouloud Feraoun|ابن الفقير|literature|modern|1913-1962|كاتب ومعلم جزائري|الجزائر|Mouloud_Feraoun
mohammed_choukri|محمد شكري|Mohamed Choukri|الخبز الحافي|literature|contemporary|1935-2003|كاتب وروائي مغربي|المغرب|Mohamed_Choukri
tahar_ben_jelloun|الطاهر بن جلون|Tahar Ben Jelloun|طفل الرمال|literature|contemporary|1947-|روائي وشاعر مغربي حائز غونكور|المغرب|Tahar_Ben_Jelloun
umm_kulthum|أم كلثوم|Umm Kulthum|كوكب الشرق|art_music|modern|1898-1975|سيدة الغناء العربي|مصر|Umm_Kulthum
fairuz|فيروز|Fairuz|جارة القمر|art_music|contemporary|1934-|مطربة لبنانية أيقونية|لبنان|Fairuz
abdel_halim_hafez|عبد الحليم حافظ|Abdel Halim Hafez|العندليب الأسمر|art_music|modern|1929-1977|مطرب وممثل مصري|مصر|Abdel_Halim_Hafez
mohammed_abdel_wahab|محمد عبد الوهاب|Mohammed Abdel Wahab|موسيقار الأجيال|art_music|modern|1902-1991|ملحن ومطرب مصري|مصر|Mohammed_Abdel_Wahab
farid_al_atrash|فريد الأطرش|Farid al-Atrash|ملك العود|art_music|modern|1917-1974|موسيقار ومطرب وممثل|سوريا/مصر|Farid_al-Atrash
asmahan|أسمهان|Asmahan|آمال الأطرش|art_music|modern|1912-1944|مطربة وممثلة|سوريا/مصر|Asmahan
sayed_darwish|سيد درويش|Sayed Darwish|فنان الشعب|art_music|modern|1892-1923|مجدد الموسيقى العربية|مصر|Sayed_Darwish
riyad_al_sunbati|رياض السنباطي|Riad Al Sunbati|عميد التلحين|art_music|modern|1906-1981|ملحن وموسيقار مصري|مصر|Riad_Al_Sunbati
baligh_hamdi|بليغ حمدي|Baligh Hamdi|ملك الموسيقى|art_music|contemporary|1931-1993|ملحن عربي شهير|مصر|Baligh_Hamdi
rahbani_brothers|الأخوان رحباني|Rahbani brothers|عاصي ومنصور الرحباني|art_music|modern|1923-1986|ملحنان ومؤلفا المسرح الغنائي|لبنان|Rahbani_brothers
ziad_rahbani|زياد الرحباني|Ziad Rahbani|موسيقي ومسرحي|art_music|contemporary|1956-|ملحن ومسرحي لبناني|لبنان|Ziad_Rahbani
marcel_khalife|مارسيل خليفة|Marcel Khalife|عازف العود|art_music|contemporary|1950-|ملحن ومطرب وعازف عود لبناني|لبنان|Marcel_Khalife
naseer_shamma|نصير شمة|Naseer Shamma|سفير العود|art_music|contemporary|1963-|عازف عود ومؤلف موسيقي عراقي|العراق|Naseer_Shamma
sabah_fakhri|صباح فخري|Sabah Fakhri|حافظ القدود الحلبية|art_music|contemporary|1933-2021|مطرب سوري قدير|سوريا|Sabah_Fakhri
wadih_el_safi|وديع الصافي|Wadih El Safi|عملاق الغناء|art_music|modern|1921-2013|مطرب وملحن لبناني|لبنان|Wadih_El_Safi
warda_al_jazairia|وردة الجزائرية|Warda Al-Jazairia|أميرة الطرب|art_music|contemporary|1939-2012|مطربة جزائرية عربية كبيرة|الجزائر|Warda_Al-Jazairia
talal_maddah|طلال مداح|Talal Maddah|صوت الأرض|art_music|contemporary|1940-2000|مطرب وملحن سعودي رائد|السعودية|Talal_Maddah
mohammed_abdu|محمد عبده|Mohammed Abdu|فنان العرب|art_music|contemporary|1949-|مطرب وملحن سعودي|السعودية|Mohammed_Abdu_(singer)
kadim_al_sahir|كاظم الساهر|Kadim Al Sahir|القيصر|art_music|contemporary|1957-|مطرب وملحن عراقي|العراق|Kadim_Al_Sahir
mahmoud_mokhtar|محمود مختار|Mahmoud Mokhtar|نحات نهضة مصر|art_music|modern|1891-1934|نحات مصري رائد|مصر|Mahmoud_Mokhtar
mahmoud_said|محمود سعيد|Mahmoud Saïd|رائد التصوير الحديث|art_music|modern|1897-1964|فنان تشكيلي مصري|مصر|Mahmoud_Sa%C3%AFd
zaha_hadid|زها حديد|Zaha Hadid|العمارة التفكيكية|art_music|contemporary|1950-2016|مهندسة معمارية عالمية حائزة بريتزكر|العراق/بريطانيا|Zaha_Hadid
hassan_fathy|حسن فتحي|Hassan Fathy|عمارة الفقراء|art_music|modern|1900-1989|مهندس معماري مصري رائد العمارة البيئية|مصر|Hassan_Fathy
rasem_badran|راسم بدران|Rasem Badran|معماري عربي|art_music|contemporary|1945-|مهندس معماري أردني فلسطيني|الأردن|Rasem_Badran
rifat_chadirji|رفعت الجادرجي|Rifat Chadirji|رائد العمارة العراقية|art_music|contemporary|1926-2020|مهندس معماري ومصور عراقي|العراق|Rifat_Chadirji
ismail_shammout|إسماعيل شموط|Ismail Shammout|فنان تشكيلي|art_music|modern|1930-2006|فنان تشكيلي فلسطيني|فلسطين|Ismail_Shammout
louay_kayyali|لؤي كيالي|Louay Kayyali|رسام سوري|art_music|modern|1934-1978|فنان تشكيلي سوري|سوريا|Louay_Kayyali
baya_mahieddine|باية محيي الدين|Baya Mahieddine|فنانة تشكيلية|art_music|modern|1931-1998|فنانة تشكيلية جزائرية|الجزائر|Baya_Mahieddine
etel_adnan|إيتيل عدنان|Etel Adnan|رسامة وشاعرة|art_music|contemporary|1925-2021|فنانة تشكيلية وشاعرة لبنانية|لبنان|Etel_Adnan
saloua_raouda_choucair|سلوى روضة شقير|Saloua Raouda Choucair|رائدة التجريد|art_music|contemporary|1916-2017|نحاتة ورسامة لبنانية|لبنان|Saloua_Raouda_Choucair
`;
