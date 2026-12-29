import type { LocalizedList, LocalizedText, QuizMode, VisualMotif } from '../types/bharat';

export type FestivalEventCategory =
  | 'new-year'
  | 'national'
  | 'major-festival'
  | 'harvest-solar'
  | 'devotional-vrat';

export type FestivalCalendarSystem = 'gregorian' | 'solar' | 'lunisolar';

export interface FestivalEventItem {
  id: string;
  name: LocalizedText;
  category: FestivalEventCategory;
  monthNumber: number;
  fixedMonthDay?: string;
  occurrenceDates?: string[];
  dateWindow: LocalizedText;
  calendarSystem: FestivalCalendarSystem;
  regions: LocalizedText;
  summary: LocalizedText;
  traditions: LocalizedList;
  signatureFoods: LocalizedText;
  quizMode: QuizMode;
  relatedArticleSlug: string;
}

export const FESTIVAL_CATEGORY_META: Record<
  FestivalEventCategory,
  { label: LocalizedText; textClass: string; barGradient: string; surfaceClass: string }
> = {
  'new-year': {
    label: { en: 'New Year Events', hi: 'नववर्ष उत्सव' },
    textClass: 'text-indigo-700',
    barGradient: 'from-indigo-600 via-blue-500 to-teal-500',
    surfaceClass: 'border-indigo-200 bg-gradient-to-br from-[#EEF2FF] via-white to-[#F0FDFA]',
  },
  national: {
    label: { en: 'National Days', hi: 'राष्ट्रीय पर्व' },
    textClass: 'text-[#0F2347]',
    barGradient: 'from-[#F97316] via-slate-300 to-[#15803D]',
    surfaceClass: 'border-slate-200 bg-gradient-to-br from-[#FFF7ED] via-white to-[#F0FDF4]',
  },
  'major-festival': {
    label: { en: 'Major Festivals', hi: 'प्रमुख त्योहार' },
    textClass: 'text-[#C2410C]',
    barGradient: 'from-[#F97316] via-[#EC4899] to-[#F59E0B]',
    surfaceClass: 'border-amber-200 bg-gradient-to-br from-[#FFF7ED] via-white to-[#FDF2F8]',
  },
  'harvest-solar': {
    label: { en: 'Harvest & Solar', hi: 'फसल एवं संक्रांति' },
    textClass: 'text-emerald-700',
    barGradient: 'from-emerald-500 via-amber-500 to-orange-500',
    surfaceClass: 'border-emerald-200 bg-gradient-to-br from-[#ECFDF5] via-white to-[#FFFBEB]',
  },
  'devotional-vrat': {
    label: { en: 'Devotional & Vrat', hi: 'व्रत एवं आध्यात्मिक पर्व' },
    textClass: 'text-violet-700',
    barGradient: 'from-violet-600 via-fuchsia-500 to-rose-500',
    surfaceClass: 'border-violet-200 bg-gradient-to-br from-[#F5F3FF] via-white to-[#FFF1F2]',
  },
};

export const CALENDAR_SYSTEM_LABELS: Record<FestivalCalendarSystem, LocalizedText> = {
  gregorian: { en: 'Fixed Date (Gregorian)', hi: 'निश्चित तिथि (ग्रेगोरियन)' },
  solar: { en: 'Solar Transition (Sankranti)', hi: 'सौर संक्रांति पंचांग' },
  lunisolar: { en: 'Lunisolar Panchanga', hi: 'चंद्र-सौर पंचांग' },
};

export const FESTIVALS_AND_EVENTS: FestivalEventItem[] = [
  {
    id: 'new-year-events',
    name: { en: 'New Year Events & Regional Celebrations', hi: 'नववर्ष उत्सव एवं क्षेत्रीय आयोजन' },
    category: 'new-year',
    monthNumber: 1,
    fixedMonthDay: '01-01',
    dateWindow: { en: '1 January & Spring Equinoxes', hi: '1 जनवरी और वसंत नववर्ष श्रृंखला' },
    calendarSystem: 'gregorian',
    regions: { en: 'Pan-India (Urban & Regional Calendars)', hi: 'संपूर्ण भारत (ग्रेगोरियन व क्षेत्रीय पंचांग)' },
    summary: {
      en: 'From January 1st midnight countdowns, cultural concerts, and charity drives to India’s regional traditional New Years—Gudi Padwa, Ugadi, Vishu, Baisakhi, Pohela Boishakh, and Bohag Bihu.',
      hi: '1 जनवरी के नववर्ष स्वागत, सांस्कृतिक संध्या और संकल्प आयोजनों से लेकर भारत के पारंपरिक क्षेत्रीय नववर्षों—गुड़ी पड़वा, उगादि, विशु, बैसाखी, पोइला बैसाख और बोहाग बिहू तक का उत्सव।',
    },
    traditions: {
      en: [
        'Midnight bell chimes, heritage light shows, and community gatherings on New Year’s Eve and 1 January',
        'Morning temple visits, floral thresholds, and family resolutions for harmony and learning',
        'Year-round seasonal New Year observances across lunar and solar Indian calendars',
      ],
      hi: [
        'नववर्ष की पूर्व संध्या और 1 जनवरी को सांस्कृतिक कार्यक्रम, प्रकाश सज्जा व सामुदायिक मिलन',
        'प्रातःकालीन देव दर्शन, पुष्प सज्जा और नए वर्ष के लिए शुभ संकल्प',
        'चंद्र और सौर पंचांग के अनुसार देश के विभिन्न राज्यों में मनाए जाने वाले क्षेत्रीय नववर्ष',
      ],
    },
    signatureFoods: {
      en: 'Festive cakes, dry-fruit kheer, sweets & regional New Year platters',
      hi: 'नववर्ष केक, मेवे की खीर, मिठाइयाँ और पारंपरिक क्षेत्रीय व्यंजन',
    },
    quizMode: 'indian-culture',
    relatedArticleSlug: 'major-indian-festivals',
  },
  {
    id: 'makar-sankranti',
    name: { en: 'Makar Sankranti', hi: 'मकर संक्रांति' },
    category: 'harvest-solar',
    monthNumber: 1,
    fixedMonthDay: '01-14',
    dateWindow: { en: '14–15 January', hi: '14–15 जनवरी' },
    calendarSystem: 'solar',
    regions: { en: 'Pan-India (Gujarat, UP, Bihar, Maharashtra, South India)', hi: 'संपूर्ण भारत (गुजरात, उत्तर प्रदेश, बिहार, महाराष्ट्र, दक्षिण भारत)' },
    summary: {
      en: 'Marks the Sun’s northward journey (Uttarayana) into Capricorn (Makara) and celebrates the winter harvest with kites, holy river dips, and sesame-jaggery treats.',
      hi: 'सूर्य के मकर राशि में प्रवेश (उत्तरायण) और शीतकालीन फसल कटाई का पावन सौर पर्व, जिसे पतंग उत्सव, पवित्र स्नान और तिल-गुड़ के साथ मनाया जाता है।',
    },
    traditions: {
      en: [
        'Colorful kite flying across Gujarat and Rajasthan skies (Uttarayan International Kite Festival)',
        'Sacred morning dips at Prayagraj Sangam, Haridwar, and Ganga Sagar',
        'Exchanging sesame-jaggery sweets while saying "Tilgul ghya, god god bola" in Maharashtra',
      ],
      hi: [
        'गुजरात और राजस्थान में रंग-बिरंगी पतंगबाजी (अंतरराष्ट्रीय पतंग महोत्सव)',
        'प्रयागराज संगम, हरिद्वार और गंगासागर में पावन माघ स्नान व दान-पुण्य',
        'महाराष्ट्र में "तिलगुड़ घ्या, गोड़-गोड़ बोला" कहकर स्नेह और मिठास बांटना',
      ],
    },
    signatureFoods: {
      en: 'Til-gud laddoo, khichdi, chikki, and undhiyu',
      hi: 'तिल-गुड़ लड्डू, खिचड़ी, चिक्की और उंधियू',
    },
    quizMode: 'indian-culture',
    relatedArticleSlug: 'major-indian-festivals',
  },
  {
    id: 'vasant-panchami',
    name: { en: 'Vasant Panchami', hi: 'वसंत पंचमी' },
    category: 'major-festival',
    monthNumber: 1,
    occurrenceDates: ['2026-01-23', '2027-02-11', '2028-01-31'],
    dateWindow: { en: 'January–February (Magha Shukla Panchami)', hi: 'जनवरी–फरवरी (माघ शुक्ल पंचमी)' },
    calendarSystem: 'lunisolar',
    regions: { en: 'North, East & Central India', hi: 'उत्तर, पूर्व एवं मध्य भारत' },
    summary: {
      en: 'Heralds the arrival of spring and honors Goddess Saraswati—patron of knowledge, music, arts, and wisdom—celebrated in vibrant yellow attire.',
      hi: 'वसंत ऋतु के आगमन और ज्ञान, संगीत व कला की देवी माँ सरस्वती की आराधना का पर्व, जिसमें पीले वस्त्र और वाद्य-पुस्तक पूजन प्रमुख हैं।',
    },
    traditions: {
      en: [
        'Worship of Goddess Saraswati alongside books, pens, and musical instruments in schools and homes',
        'Wearing golden-yellow clothes symbolizing mustard fields in full winter bloom',
        'Vidyarambham initiation ceremonies introducing young children to writing their first letters',
      ],
      hi: [
        'विद्यालयों और घरों में पुस्तकों, कलम व वाद्ययंत्रों के साथ माँ सरस्वती का पूजन',
        'सरसों के खिले पीले खेतों के प्रतीक रूप में पीले वस्त्र धारण करना',
        'छोटे बच्चों के अक्षर-आरंभ (विद्यारंभ) संस्कार का शुभ आयोजन',
      ],
    },
    signatureFoods: {
      en: 'Saffron meetha chawal (kesar bhaat), boondi laddoo & rajbhog',
      hi: 'केसरिया मीठे चावल, बूंदी लड्डू और राजभोग',
    },
    quizMode: 'indian-culture',
    relatedArticleSlug: 'indian-culture-and-traditions',
  },
  {
    id: 'republic-day',
    name: { en: 'Republic Day', hi: 'गणतंत्र दिवस' },
    category: 'national',
    monthNumber: 1,
    fixedMonthDay: '01-26',
    dateWindow: { en: '26 January', hi: '26 जनवरी' },
    calendarSystem: 'gregorian',
    regions: { en: 'All States & Union Territories of India', hi: 'संपूर्ण भारत के सभी राज्य व केंद्रशासित प्रदेश' },
    summary: {
      en: 'Commemorates January 26, 1950, when the Constitution of India came into effect, establishing India as a sovereign democratic republic.',
      hi: '26 जनवरी 1950 को भारतीय संविधान के लागू होने और भारत के एक संप्रभु लोकतांत्रिक गणराज्य बनने का गौरवशाली राष्ट्रीय पर्व।',
    },
    traditions: {
      en: [
        'Grand ceremonial parade on Kartavya Path, New Delhi, featuring state cultural tableaux and defense contingents',
        'Flag hoisting by the President of India, followed by Gallantry and Padma award ceremonies',
        'Beating Retreat ceremony on 29 January concluding the national celebrations at Vijay Chowk',
      ],
      hi: [
        'नई दिल्ली के कर्तव्य पथ पर राज्यों की सांस्कृतिक झांकियों और सैन्य टुकड़ियों की भव्य परेड',
        'राष्ट्रपति द्वारा ध्वजारोहण तथा वीरता व पद्म पुरस्कारों का सम्मान',
        '29 जनवरी को विजय चौक पर बीटिंग रिट्रीट समारोह के साथ समापन',
      ],
    },
    signatureFoods: {
      en: 'Tricolor barfi, jalebi, and school distribution sweets',
      hi: 'तिरंगा बर्फी, जलेबी और पारंपरिक मिठाइयाँ',
    },
    quizMode: 'india-gk',
    relatedArticleSlug: 'indian-constitution-and-science',
  },
  {
    id: 'maha-shivratri',
    name: { en: 'Maha Shivratri', hi: 'महाशिवरात्रि' },
    category: 'devotional-vrat',
    monthNumber: 2,
    occurrenceDates: ['2026-02-15', '2027-03-06', '2028-02-23'],
    dateWindow: { en: 'February–March (Phalguna Krishna Chaturdashi)', hi: 'फरवरी–मार्च (फाल्गुन कृष्ण चतुर्दशी)' },
    calendarSystem: 'lunisolar',
    regions: { en: 'Pan-India (Varanasi, Ujjain, Somanth, Kedarnath, Coimbatore)', hi: 'संपूर्ण भारत (वाराणसी, उज्जैन, सोमनाथ, श्रीशैलम, कोयंबटूर)' },
    summary: {
      en: 'The Great Night of Shiva—observed with night-long vigils (jagran), meditative chanting, fasting, and sacred abhishekam at Jyotirlinga and local temples.',
      hi: 'भगवान शिव की आराधना की पावन रात्रि, जिसे रात्रि जागरण, मंत्र जाप, उपवास और ज्योतिर्लिंग व शिवालयों में जलाभिषेक के साथ मनाया जाता है।',
    },
    traditions: {
      en: [
        'Offering bilva (bael) leaves, milk, honey, and sacred water to the Shiva Lingam',
        'All-night vigil featuring classical music, dance festivals (like Khajuraho & Chidambaram), and bhajans',
        'Processions commemorating the cosmic wedding of Shiva and Parvati',
      ],
      hi: [
        'शिवलिंग पर बेलपत्र, दूध, शहद और गंगाजल से पवित्र अभिषेक',
        'संपूर्ण रात्रि जागरण, भजन-कीर्तन तथा शास्त्रीय नृत्य-संगीत महोत्सव',
        'शिव-पार्वती विवाह के उपलक्ष्य में भव्य शिव बारात शोभायात्रा',
      ],
    },
    signatureFoods: {
      en: 'Thandai, sabudana khichdi, makhana kheer & fruit platters',
      hi: 'ठंडाई, साबूदाना खिचड़ी, मखाना खीर और फलाहार',
    },
    quizMode: 'indian-culture',
    relatedArticleSlug: 'famous-monuments-of-india',
  },
  {
    id: 'holi',
    name: { en: 'Holi', hi: 'होली' },
    category: 'major-festival',
    monthNumber: 3,
    occurrenceDates: ['2026-03-04', '2027-03-22', '2028-03-11'],
    dateWindow: { en: 'February–March (Phalguna Purnima)', hi: 'फरवरी–मार्च (फाल्गुन पूर्णिमा)' },
    calendarSystem: 'lunisolar',
    regions: { en: 'Pan-India (Mathura-Vrindavan, Barsana, Shantiniketan, Rajasthan)', hi: 'संपूर्ण भारत (मथुरा-वृंदावन, बरसाना, शांतिनिकेतन, राजस्थान)' },
    summary: {
      en: 'India’s exuberant Festival of Colors celebrating the triumph of devotion over arrogance (Holika Dahan) and welcoming the warmth of spring.',
      hi: 'अहंकार पर भक्ति की विजय (होलिका दहन) और वसंत ऋतु के उल्लास का रंगों भरा पावन उत्सव।',
    },
    traditions: {
      en: [
        'Holika Dahan evening bonfires roasted with new harvest grains on Phalguna Purnima night',
        'Dhulandi & Rangwali Holi filled with natural gulal colors, pichkari splashes, and folk songs',
        'Regional icons: Barsana’s Lathmar Holi, Bengal’s Dol Jatra, and Punjab’s Hola Mohalla',
      ],
      hi: [
        'फाल्गुन पूर्णिमा की संध्या को होलिका दहन और नई फसल की बालियों का अर्पण',
        'धुलेंडी व रंगवाली होली पर प्राकृतिक गुलाल, पिचकारी और फाग लोकगीतों की धूम',
        'बरसाना की लट्ठमार होली, बंगाल की डोल जात्रा और पंजाब का होला मोहल्ला',
      ],
    },
    signatureFoods: {
      en: 'Gujiya, malpua, dahi vada, kanji & saffron thandai',
      hi: 'गुजिया, मालपुआ, दही वड़ा, कांजी और केसरिया ठंडाई',
    },
    quizMode: 'indian-culture',
    relatedArticleSlug: 'major-indian-festivals',
  },
  {
    id: 'gudi-padwa',
    name: { en: 'Gudi Padwa', hi: 'गुड़ी पड़वा' },
    category: 'new-year',
    monthNumber: 3,
    occurrenceDates: ['2026-03-19', '2027-04-07', '2028-03-27'],
    dateWindow: { en: 'March–April (Chaitra Shukla Pratipada)', hi: 'मार्च–अप्रैल (चैत्र शुक्ल प्रतिपदा)' },
    calendarSystem: 'lunisolar',
    regions: { en: 'Maharashtra, Goa & Konkan Coast', hi: 'महाराष्ट्र, गोवा एवं कोंकण क्षेत्र' },
    summary: {
      en: 'Marks the traditional Maharashtrian and Konkani New Year on the first day of Chaitra, welcoming spring harvests and new beginnings.',
      hi: 'चैत्र मास के प्रथम दिन महाराष्ट्र और कोंकण क्षेत्र का पारंपरिक नववर्ष, जो समृद्धि, विजय और नई शुरुआत का प्रतीक है।',
    },
    traditions: {
      en: [
        'Hoisting the Gudi—a bamboo pole adorned with a bright silk cloth, neem-mango leaves, sugar garland, and upturned silver/copper kalash',
        'Drawing intricate rangoli thresholds outside homes before sunrise',
        'Eating a bittersweet neem-jaggery paste first thing in the morning for good health',
      ],
      hi: [
        'घर के द्वार पर रेशमी वस्त्र, नीम-आम के पत्तों, बताशे की माला और तांबे-चांदी के कलश से सजी "गुड़ी" फहराना',
        'सूर्योदय से पूर्व आंगन में रंगोली और तोरण सजाना',
        'अच्छे स्वास्थ्य के लिए प्रातः नीम की पत्तियां और गुड़ का सेवन करना',
      ],
    },
    signatureFoods: {
      en: 'Puran poli, shrikhand-puri & sunth-pak',
      hi: 'पूरन पोली, श्रीखंड-पूरी और सोंठ पाक',
    },
    quizMode: 'guess-state',
    relatedArticleSlug: 'major-indian-festivals',
  },
  {
    id: 'ugadi',
    name: { en: 'Ugadi', hi: 'उगादि' },
    category: 'new-year',
    monthNumber: 3,
    occurrenceDates: ['2026-03-19', '2027-04-07', '2028-03-27'],
    dateWindow: { en: 'March–April (Chaitra Shukla Pratipada)', hi: 'मार्च–अप्रैल (चैत्र शुक्ल प्रतिपदा)' },
    calendarSystem: 'lunisolar',
    regions: { en: 'Andhra Pradesh, Telangana & Karnataka', hi: 'आंध्र प्रदेश, तेलंगाना एवं कर्नाटक' },
    summary: {
      en: 'The Deccan and South Indian lunisolar New Year ("Yuga-Adi"—beginning of a new age), famous for its six-flavor Ugadi Pachadi symbolizing life’s emotions.',
      hi: 'आंध्र प्रदेश, तेलंगाना और कर्नाटक का पारंपरिक नववर्ष ("युगादि"—नए युग का आरंभ), जो जीवन के छह भावों की प्रतीक "उगादि पचड़ी" के लिए प्रसिद्ध है।',
    },
    traditions: {
      en: [
        'Preparing Ugadi Pachadi (Bevu-Bella) blending sweet jaggery, sour tamarind, bitter neem flowers, spicy chili, tangy raw mango, and salt',
        'Panchanga Sravanam—listening to the almanac reading for the new year’s rains and harvest prospects',
        'Decorating doorways with fresh green mango-leaf torans and marigold garlands',
      ],
      hi: [
        'गुड़, इमली, नीम के फूल, कच्चे आम, मिर्च और नमक के छह स्वादों वाली "उगादि पचड़ी" तैयार करना',
        'नए वर्ष के खगोलीय व कृषि फल जानने के लिए पंचांग श्रवण करना',
        'दरवाजों पर ताजे आम के पत्तों और गेंदे के फूलों का तोरण बांधना',
      ],
    },
    signatureFoods: {
      en: 'Ugadi pachadi, bobbatlu / obbattu (holige) & pulihora',
      hi: 'उगादि पचड़ी, बोब्बाटलू / ओब्बट्टू (होलीगे) और पुलिहोरा',
    },
    quizMode: 'indian-food',
    relatedArticleSlug: 'major-indian-festivals',
  },
  {
    id: 'gangaur',
    name: { en: 'Gangaur', hi: 'गणगौर' },
    category: 'major-festival',
    monthNumber: 3,
    occurrenceDates: ['2026-03-21', '2027-04-09', '2028-03-29'],
    dateWindow: { en: 'March–April (Chaitra Shukla Tritiya)', hi: 'मार्च–अप्रैल (चैत्र शुक्ल तृतीया)' },
    calendarSystem: 'lunisolar',
    regions: { en: 'Rajasthan, Madhya Pradesh (Malwa/Nimar) & Parts of Haryana', hi: 'राजस्थान, मध्य प्रदेश (मालवा-निमाड़) एवं हरियाणा' },
    summary: {
      en: 'A 16-day spring festival celebrating Gauri (Parvati) and Isar (Shiva) as emblems of marital harmony, devotion, and Rajasthani folk artistry.',
      hi: 'राजस्थान और मध्य प्रदेश का 16 दिवसीय पावन वसंत उत्सव, जो माँ गौरी (पार्वती) और ईसर (शिव) के अखंड सौभाग्य व लोक संस्कृति को समर्पित है।',
    },
    traditions: {
      en: [
        'Handcrafting and painting wooden/clay idols of Isar and Gauri adorned in traditional Rajasthani attire',
        'Grand royal-heritage Gangaur processions in Jaipur and Udaipur with folk musicians and decorated boats on Lake Pichola',
        'Girls carrying earthen pots (Ghudliya) lit with lamps while singing regional folk songs',
      ],
      hi: [
        'पारंपरिक राजस्थानी परिधान में ईसर और गणगौर की कलात्मक मूर्तियों का श्रृंगार व पूजन',
        'जयपुर व उदयपुर (पिछोला झील) में शाही गणगौर सवारी और लोक नृत्य-संगीत',
        'गीत गाती कन्याओं द्वारा दीपक जले छिद्रित घड़े (घुड़ला) लेकर भ्रमण',
      ],
    },
    signatureFoods: {
      en: 'Ghevar, guna (sweet fried rings) & churma',
      hi: 'घेवर, गुने (मीठे पारंपरिक पकवान) और चूरमा',
    },
    quizMode: 'guess-state',
    relatedArticleSlug: 'indian-culture-and-traditions',
  },
  {
    id: 'navratri',
    name: { en: 'Navratri', hi: 'नवरात्रि' },
    category: 'major-festival',
    monthNumber: 4,
    occurrenceDates: ['2026-10-11', '2027-04-07', '2027-09-30', '2028-03-27', '2028-09-19'],
    dateWindow: { en: 'March–April (Chaitra) & Sep–Oct (Sharad)', hi: 'मार्च–अप्रैल (चैत्र) व सितंबर–अक्टूबर (शारदीय)' },
    calendarSystem: 'lunisolar',
    regions: { en: 'Pan-India (Gujarat, North, South & West India)', hi: 'संपूर्ण भारत (गुजरात, उत्तर, दक्षिण एवं पश्चिम भारत)' },
    summary: {
      en: 'Nine sacred nights honoring the nine manifestations of Goddess Durga (Navadurga), celebrated through fasting, Kanya Pujan, Garba circles, and Bommai Golu displays.',
      hi: 'माँ दुर्गा के नौ स्वरूपों (नवदुर्गा) की उपासना की नौ पावन रात्रियाँ, जिन्हें उपवास, कन्या पूजन, गुजरात के गरबा नृत्य और दक्षिण भारत के बोम्मई गोलू के रूप में मनाया जाता है।',
    },
    traditions: {
      en: [
        'UNESCO-inscribed Garba and Dandiya Raas dances circling an illuminated earthen Garbo lamp in Gujarat',
        'South Indian homes arranging tiered doll exhibitions known as Bommai Golu / Kolu',
        'Sowing sacred barley sprouts (Khetri/Jowara) and honoring young girls during Ashtami/Navami Kanya Pujan',
      ],
      hi: [
        'गुजरात में प्रकाशित गरबो दीप के चारों ओर यूनेस्को-सूचीबद्ध गरबा और डांडिया रास नृत्य',
        'दक्षिण भारत में घरों में कलात्मक गुड़ियों की सजावट—बोम्मई गोलू / गोलु',
        'घटस्थापना, जवारे बोना तथा अष्टमी-नवमी पर कन्या पूजन',
      ],
    },
    signatureFoods: {
      en: 'Kuttu puri, singhara halwa, sundal & makhana kheer',
      hi: 'कुट्टू की पूरी, सिंघाड़े का हलवा, सुंडल और मखाना खीर',
    },
    quizMode: 'indian-culture',
    relatedArticleSlug: 'major-indian-festivals',
  },
  {
    id: 'ram-navami',
    name: { en: 'Ram Navami', hi: 'रामनवमी' },
    category: 'devotional-vrat',
    monthNumber: 4,
    occurrenceDates: ['2026-03-26', '2027-04-15', '2028-04-03'],
    dateWindow: { en: 'March–April (Chaitra Shukla Navami)', hi: 'मार्च–अप्रैल (चैत्र शुक्ल नवमी)' },
    calendarSystem: 'lunisolar',
    regions: { en: 'Pan-India (Ayodhya, Mithila, Bhadrachalam, Rameswaram)', hi: 'संपूर्ण भारत (अयोध्या, मिथिला, भद्राचलम, रामेश्वरम)' },
    summary: {
      en: 'Celebrates the birth anniversary of Lord Rama on the ninth day of Chaitra Navratri, honoring righteousness (dharma), compassion, and classical Ramayana recitations.',
      hi: 'चैत्र नवरात्रि के नौवें दिन मर्यादा पुरुषोत्तम श्रीराम के जन्मोत्सव का पावन पर्व, जिसे रामायण पाठ, भजन और रथ यात्राओं से मनाया जाता है।',
    },
    traditions: {
      en: [
        'Midday cradle hymns ("Bhaye Pragat Kripala") celebrating Lord Rama’s noon birth hour',
        'Continuous Ramcharitmanas and Valmiki Ramayana recitations in Ayodhya and temples nationwide',
        'Shobha Yatra chariot processions and community distribution of cooling panakam drinks',
      ],
      hi: [
        'दोपहर 12 बजे श्रीराम जन्मोत्सव आरती और "भए प्रगट कृपाला" स्तुति गान',
        'अयोध्या सहित देश भर के मंदिरों में अखंड रामायण एवं रामचरितमानस पाठ',
        'भव्य शोभायात्राएं और श्रद्धालुओं को शीतल पनाकम व प्रसाद वितरण',
      ],
    },
    signatureFoods: {
      en: 'Panakam (spiced jaggery drink), kosambari & dhania panjiri',
      hi: 'पनाकम, धनिया पंजीरी और कोसंबरी प्रसाद',
    },
    quizMode: 'indian-culture',
    relatedArticleSlug: 'indian-culture-and-traditions',
  },
  {
    id: 'hanuman-jayanti',
    name: { en: 'Hanuman Jayanti', hi: 'हनुमान जयंती' },
    category: 'devotional-vrat',
    monthNumber: 4,
    occurrenceDates: ['2026-04-02', '2027-04-20', '2028-04-09'],
    dateWindow: { en: 'March–April (Chaitra Purnima)', hi: 'मार्च–अप्रैल (चैत्र पूर्णिमा)' },
    calendarSystem: 'lunisolar',
    regions: { en: 'Pan-India (North, Central & Western India; regional dates in South/East)', hi: 'संपूर्ण भारत' },
    summary: {
      en: 'Honors the birth of Lord Hanuman, revered emblem of selfless devotion, immense strength, and wisdom, observed on Chaitra Purnima.',
      hi: 'अतुलित बल, बुद्धि और निष्काम भक्ति के प्रतीक श्री हनुमान जी के जन्मोत्सव का पर्व, जो चैत्र पूर्णिमा को मनाया जाता है।',
    },
    traditions: {
      en: [
        'Reciting Hanuman Chalisa and Sundarkand before dawn in temples and community halls',
        'Applying vermilion (sindoor) and offering jasmine oil and red hibiscus garlands',
        'Organizing community bhandaras (free feasts) and devotional processions',
      ],
      hi: [
        'प्रातःकाल से ही मंदिरों में हनुमान चालीसा और सुंदरकांड का सामूहिक पाठ',
        'हनुमान जी को सिंदूर चोला, चमेली का तेल और लाल पुष्प अर्पित करना',
        'सार्वजनिक भंडारे व भव्य संकीर्तन शोभायात्राओं का आयोजन',
      ],
    },
    signatureFoods: {
      en: 'Boondi laddoo, besan laddoo & roasted gram prasad',
      hi: 'बूंदी लड्डू, बेसन लड्डू और चना-गुड़ प्रसाद',
    },
    quizMode: 'indian-culture',
    relatedArticleSlug: 'indian-culture-and-traditions',
  },
  {
    id: 'baisakhi',
    name: { en: 'Baisakhi (Vaisakhi)', hi: 'बैसाखी' },
    category: 'harvest-solar',
    monthNumber: 4,
    fixedMonthDay: '04-14',
    dateWindow: { en: '13–14 April', hi: '13–14 अप्रैल' },
    calendarSystem: 'solar',
    regions: { en: 'Punjab, Haryana, Himachal Pradesh & North India', hi: 'पंजाब, हरियाणा, हिमाचल प्रदेश एवं उत्तर भारत' },
    summary: {
      en: 'Celebrates the golden Rabi wheat harvest, the Punjabi Solar New Year, and the historic founding of the Khalsa Panth by Guru Gobind Singh Ji in 1699.',
      hi: 'रबी की सुनहरी गेहूँ फसल की कटाई, पंजाबी सौर नववर्ष और 1699 में गुरु गोबिंद सिंह जी द्वारा खालसा पंथ की स्थापना का पावन पर्व।',
    },
    traditions: {
      en: [
        'Nagar Kirtan processions, Gatka martial art displays, and Langar community kitchens at Gurudwaras',
        'Energetic Bhangra and Giddha folk dances celebrating bountiful golden wheat fields',
        'Sacred river baths and joyful spring harvest fairs across North Indian towns',
      ],
      hi: [
        'गुरुद्वारों में नगर कीर्तन, गतका प्रदर्शन और सामूहिक लंगर सेवा',
        'फसल कटाई की खुशी में पारंपरिक भांगड़ा और गिद्दा लोक नृत्य',
        'पवित्र सरोवरों में स्नान और ग्रामीण बैसाखी मेलों का आयोजन',
      ],
    },
    signatureFoods: {
      en: 'Kada prasad, sarson ka saag, makki roti & sweet peele chawal',
      hi: 'कड़ा प्रसाद, मीठे पीले चावल, लस्सी और पारंपरिक व्यंजन',
    },
    quizMode: 'guess-state',
    relatedArticleSlug: 'major-indian-festivals',
  },
  {
    id: 'vishu',
    name: { en: 'Vishu', hi: 'विशु' },
    category: 'new-year',
    monthNumber: 4,
    occurrenceDates: ['2026-04-14', '2027-04-15', '2028-04-14'],
    dateWindow: { en: '14–15 April (Medam 1)', hi: '14–15 अप्रैल (मेदम 1)' },
    calendarSystem: 'solar',
    regions: { en: 'Kerala, Tulu Nadu & Bordering Tamil Nadu', hi: 'केरल, तुलुनाडु एवं सीमावर्ती तमिलनाडु' },
    summary: {
      en: 'Kerala’s solar New Year greeting the vernal harvest season with the auspicious morning ritual of Vishukkani—seeing symbols of abundance as one’s first sight of the year.',
      hi: 'केरल का सौर नववर्ष, जिसका शुभारंभ प्रातःकाल समृद्धि के प्रतीक "विशुकनि" दर्शन से होता है।',
    },
    traditions: {
      en: [
        'Arranging the Vishukkani—a brass uruli vessel with golden Kanikkonna (Cassia fistula) flowers, raw rice, jackfruit, coconut, mirror, and oil lamp',
        'Vishukkaineettam—elders gifting auspicious coins to children and younger family members',
        'Sharing the balanced sweet-sour-savory Vishu Sadhya lunch on fresh banana leaves',
      ],
      hi: [
        'पीतल के उरुली पात्र में सुनहरे कनिक्कोन्ना (अमलतास) के फूल, चावल, नारियल, फल, दर्पण और दीपक से "विशुकनि" सजाना',
        'विशुक्कइनीट्टम—बड़ों द्वारा बच्चों को शुभ सिक्के और आशीर्वाद देना',
        'केले के पत्ते पर पारंपरिक विशु साद्या भोज का आनंद लेना',
      ],
    },
    signatureFoods: {
      en: 'Vishu katta, vishu sadhya & mango pachadi',
      hi: 'विशु कट्टा, विशु साद्या और आम की पचड़ी',
    },
    quizMode: 'guess-state',
    relatedArticleSlug: 'major-indian-festivals',
  },
  {
    id: 'akshaya-tritiya',
    name: { en: 'Akshaya Tritiya', hi: 'अक्षय तृतीया' },
    category: 'major-festival',
    monthNumber: 5,
    occurrenceDates: ['2026-04-19', '2027-05-09', '2028-04-27'],
    dateWindow: { en: 'April–May (Vaishakha Shukla Tritiya)', hi: 'अप्रैल–मई (वैशाख शुक्ल तृतीया)' },
    calendarSystem: 'lunisolar',
    regions: { en: 'Pan-India', hi: 'संपूर्ण भारत' },
    summary: {
      en: 'Known as an eternally auspicious day ("Akshaya" meaning imperishable) when good deeds, charity, and new ventures—from starting businesses to buying gold or land—are believed to multiply.',
      hi: 'अक्षय (जिसका कभी क्षय न हो) पुण्य, दान, नए व्यवसाय, विद्या और शुभ कार्यों के आरंभ के लिए सर्वसिद्ध अबूझ मुहूर्त पर्व।',
    },
    traditions: {
      en: [
        'Charitable donations of earthen water pots, fans, grains, and cooling drinks during peak summer',
        'Inaugurating new business ledgers, agricultural sowing, and the start of Puri’s Rath Yatra chariot building',
        'Commemorating Parashurama Jayanti and the opening of the seasonal Char Dham yatra portals',
      ],
      hi: [
        'ग्रीष्म ऋतु में शीतल जल के मिट्टी के घड़े, पंखे और अन्न का पुण्य दान',
        'नए व्यापार, कृषि कार्य और पुरी की रथ यात्रा के रथ निर्माण का शुभारंभ',
        'परशुराम जयंती पूजन तथा उत्तराखंड के चार धाम कपाट खुलने का पावन समय',
      ],
    },
    signatureFoods: {
      en: 'Sattu, bel sherbet, mango desserts & panchamrit',
      hi: 'सत्तू, बेल का शरबत, आम के पकवान और पंचामृत',
    },
    quizMode: 'indian-culture',
    relatedArticleSlug: 'indian-culture-and-traditions',
  },
  {
    id: 'teej',
    name: { en: 'Teej (Hariyali & Kajari Teej)', hi: 'तीज (हरियाली व कजरी तीज)' },
    category: 'devotional-vrat',
    monthNumber: 7,
    occurrenceDates: ['2026-08-15', '2027-08-04', '2028-07-24'],
    dateWindow: { en: 'July–August (Shravana & Bhadrapada)', hi: 'जुलाई–अगस्त (श्रावण एवं भाद्रपद)' },
    calendarSystem: 'lunisolar',
    regions: { en: 'Rajasthan, Uttar Pradesh, Bihar, Haryana & Punjab', hi: 'राजस्थान, उत्तर प्रदेश, बिहार, हरियाणा एवं पंजाब' },
    summary: {
      en: 'Monsoon festival celebrating greenery, marital joy, and the reunion of Goddess Parvati and Lord Shiva through swings, henna, and rain-soaked folk songs.',
      hi: 'सावन की हरियाली, शिव-पार्वती के मिलन और दांपत्य सुख का उत्सव, जिसमें पेड़ों पर झूले, मेहंदी और कजरी-मल्हार लोकगीतों की गूंज होती है।',
    },
    traditions: {
      en: [
        'Tying decorated wooden swings (jhulas) to neem and mango trees while singing monsoon folk songs',
        'Applying intricate mehndi (henna), wearing green bangles and leheriya sarees',
        'Exchanging Sindhara gift baskets filled with sweets and bangles between families',
      ],
      hi: [
        'आम और नीम के पेड़ों पर सजे झूले डालकर सावन के कजरी और मल्हार गीत गाना',
        'हाथों में मेहंदी रचाना तथा हरे वस्त्र और लहरिया साड़ी पहनना',
        'मायके से विवाहिताओं के लिए मिठाई और श्रृंगार का "सिंधारा" भेजना',
      ],
    },
    signatureFoods: {
      en: 'Ghevar, feni, malpua & dal-baati',
      hi: 'घेवर, फेनी, मालपुआ और दाल-बाटी',
    },
    quizMode: 'indian-culture',
    relatedArticleSlug: 'indian-culture-and-traditions',
  },
  {
    id: 'raksha-bandhan',
    name: { en: 'Raksha Bandhan', hi: 'रक्षा बंधन' },
    category: 'major-festival',
    monthNumber: 8,
    occurrenceDates: ['2026-08-28', '2027-08-17', '2028-08-05'],
    dateWindow: { en: 'August (Shravana Purnima)', hi: 'अगस्त (श्रावण पूर्णिमा)' },
    calendarSystem: 'lunisolar',
    regions: { en: 'Pan-India (also celebrated as Narali Purnima along western coast)', hi: 'संपूर्ण भारत (पश्चिमी तट पर नारली पूर्णिमा के रूप में भी)' },
    summary: {
      en: 'Celebrates the lifelong bond of protection, affection, and mutual care between brothers and sisters, alongside coastal Narali Purnima gratitude to the sea.',
      hi: 'भाई-बहन के अटूट स्नेह, विश्वास और रक्षा के वचन का पावन पर्व, जिसे तटीय क्षेत्रों में नारली पूर्णिमा के रूप में भी मनाया जाता है।',
    },
    traditions: {
      en: [
        'Sisters tying a sacred silk or handcrafted Rakhi thread on their brothers’ wrists with tilak and aarti',
        'Exchanging sweets, thoughtful gifts, and pledges of lifelong support',
        'In coastal Maharashtra, fishermen offering coconuts to the Arabian Sea on Narali Purnima',
      ],
      hi: [
        'बहनों द्वारा भाई के माथे पर तिलक कर कलाई पर स्नेह की राखी बांधना व आरती उतारना',
        'मिठाई खिलाकर उपहार और आजीवन साथ निभाने का वचन देना',
        'कोंकण तट पर समुद्र देवता को नारियल अर्पित कर नारली पूर्णिमा मनाना',
      ],
    },
    signatureFoods: {
      en: 'Ghevar, kaju katli, coconut barfi & narali bhaat',
      hi: 'घेवर, काजू कतली, नारियल बर्फी और नारली भात',
    },
    quizMode: 'indian-culture',
    relatedArticleSlug: 'major-indian-festivals',
  },
  {
    id: 'independence-day',
    name: { en: 'Independence Day', hi: 'स्वतंत्रता दिवस' },
    category: 'national',
    monthNumber: 8,
    fixedMonthDay: '08-15',
    dateWindow: { en: '15 August', hi: '15 अगस्त' },
    calendarSystem: 'gregorian',
    regions: { en: 'All States & Union Territories of India', hi: 'संपूर्ण भारत के सभी राज्य व केंद्रशासित प्रदेश' },
    summary: {
      en: 'Marks India’s historic independence on August 15, 1947, honoring freedom fighters and celebrating unity in diversity across every town, school, and institution.',
      hi: '15 अगस्त 1947 को भारत की ऐतिहासिक स्वतंत्रता की वर्षगांठ, जब देश के स्वतंत्रता सेनानियों को नमन करते हुए एकता और तिरंगे का गौरव मनाया जाता है।',
    },
    traditions: {
      en: [
        'Prime Minister hoisting the National Tricolor at the historic Red Fort (Lal Qila), Delhi, followed by the address to the nation',
        'Morning flag-hoisting ceremonies, Jana Gana Mana, and patriotic cultural programs in schools and neighborhoods',
        'Traditional kite flying across Old Delhi and North India symbolizing the spirit of freedom',
      ],
      hi: [
        'नई दिल्ली के ऐतिहासिक लाल किले की प्राचीर से प्रधानमंत्री द्वारा ध्वजारोहण और राष्ट्र के नाम संबोधन',
        'विद्यालयों और संस्थानों में ध्वजारोहण, राष्ट्रगान और देशभक्ति सांस्कृतिक कार्यक्रम',
        'पुरानी दिल्ली व उत्तर भारत में स्वतंत्रता के उल्लास में पतंगबाजी',
      ],
    },
    signatureFoods: {
      en: 'Motichoor laddoo, tricolor sweets & jalebi',
      hi: 'मोतीचूर लड्डू, तिरंगा मिठाई और जलेबी',
    },
    quizMode: 'india-gk',
    relatedArticleSlug: 'milestones-of-indian-history',
  },
  {
    id: 'hartalika-teej',
    name: { en: 'Hartalika Teej', hi: 'हरतालिका तीज' },
    category: 'devotional-vrat',
    monthNumber: 8,
    occurrenceDates: ['2026-09-14', '2027-09-03', '2028-08-22'],
    dateWindow: { en: 'August–September (Bhadrapada Shukla Tritiya)', hi: 'अगस्त–सितंबर (भाद्रपद शुक्ल तृतीया)' },
    calendarSystem: 'lunisolar',
    regions: { en: 'Uttar Pradesh, Bihar, Jharkhand, Madhya Pradesh, Rajasthan & Maharashtra', hi: 'उत्तर प्रदेश, बिहार, झारखंड, मध्य प्रदेश, राजस्थान एवं महाराष्ट्र' },
    summary: {
      en: 'A deeply revered day-and-night fast honoring Goddess Parvati’s unwavering penance to unite with Lord Shiva, celebrated with sculpted clay idols and night-long bhajans.',
      hi: 'माँ पार्वती की कठोर तपस्या और भगवान शिव से मिलन को समर्पित अत्यंत निष्ठावान व्रत पर्व, जिसमें बालू-मिट्टी की मूर्तियों की पूजा और रात्रि जागरण होता है।',
    },
    traditions: {
      en: [
        'Crafting fresh idols of Shiva, Parvati, and Ganesha out of river sand or clay (Phulera decoration)',
        'Observing a strict nirjala (waterless) fast with night-long devotional singing and storytelling',
        'Morning ritual immersion and breaking the fast with seasonal sweets after sunrise',
      ],
      hi: [
        'काली मिट्टी या रेत से शिव-पार्वती व गणेश की पार्थिव प्रतिमा बनाकर फुलेरा से सजाना',
        'दिन-रात निर्जला व्रत रखकर रात्रि भर कथा श्रवण और भजन-कीर्तन',
        'अगले दिन प्रातःकालीन आरती व विसर्जन के बाद पारण करना',
      ],
    },
    signatureFoods: {
      en: 'Peda, gujiya, thekua & cucumber-curd prasad',
      hi: 'पेड़ा, गुजिया, ठेकुआ और खीरा-दही प्रसाद',
    },
    quizMode: 'indian-culture',
    relatedArticleSlug: 'indian-culture-and-traditions',
  },
  {
    id: 'janmashtami',
    name: { en: 'Krishna Janmashtami', hi: 'कृष्ण जन्माष्टमी' },
    category: 'major-festival',
    monthNumber: 8,
    occurrenceDates: ['2026-09-04', '2027-08-25', '2028-08-13'],
    dateWindow: { en: 'August–September (Bhadrapada Krishna Ashtami)', hi: 'अगस्त–सितंबर (भाद्रपद कृष्ण अष्टमी)' },
    calendarSystem: 'lunisolar',
    regions: { en: 'Pan-India (Mathura, Vrindavan, Dwarka, Maharashtra, Manipur)', hi: 'संपूर्ण भारत (मथुरा, वृंदावन, द्वारका, महाराष्ट्र, मणिपुर)' },
    summary: {
      en: 'Celebrates the midnight birth of Lord Krishna with temple cradles, Raslila dance-dramas, tiny butter-footsteps at thresholds, and towering Dahi Handi human pyramids.',
      hi: 'भगवान श्रीकृष्ण के मध्यरात्रि जन्मोत्सव का पावन पर्व, जिसमें झूला-पालना सज्जा, रासलीला, नन्हे पगचिह्न और दही-हांडी उत्सव प्रमुख हैं।',
    },
    traditions: {
      en: [
        'Midnight birth celebration ("Nand ke Anand Bhayo") with conch shells, bells, and rocking Laddu Gopal in silver cradles',
        'Maharashtra’s thrilling Dahi Handi teams forming multi-tier human pyramids to break suspended curd pots',
        'Artistic Jhanki tableaux in Mathura, Vrindavan, and traditional Raas dances in Manipur and Gujarat',
      ],
      hi: [
        'मध्यरात्रि 12 बजे शंख-घंटा ध्वनि के बीच "नंद के आनंद भयो" के साथ बाल गोपाल को झूला झुलाना',
        'महाराष्ट्र में गोविंदा टोलियों द्वारा मानव पिरामिड बनाकर दही-हांडी फोड़ने का उत्सव',
        'मथुरा-वृंदावन में सुंदर झांकियां तथा मणिपुर व गुजरात में पारंपरिक रास नृत्य',
      ],
    },
    signatureFoods: {
      en: 'Makhan mishri, dhania panjiri, charnamrit & 56-item Chhappan Bhog',
      hi: 'माखन-मिश्री, धनिया पंजीरी, चरणामृत और छप्पन भोग',
    },
    quizMode: 'indian-culture',
    relatedArticleSlug: 'indian-culture-and-traditions',
  },
  {
    id: 'ganesh-chaturthi',
    name: { en: 'Ganesh Chaturthi', hi: 'गणेश चतुर्थी' },
    category: 'major-festival',
    monthNumber: 9,
    occurrenceDates: ['2026-09-14', '2027-09-04', '2028-08-23'],
    dateWindow: { en: 'August–September (Bhadrapada Shukla Chaturthi)', hi: 'अगस्त–सितंबर (भाद्रपद शुक्ल चतुर्थी)' },
    calendarSystem: 'lunisolar',
    regions: { en: 'Maharashtra, Goa, Karnataka, Telangana, Andhra Pradesh & Pan-India', hi: 'महाराष्ट्र, गोवा, कर्नाटक, तेलंगाना, आंध्र प्रदेश एवं संपूर्ण भारत' },
    summary: {
      en: 'A 10-day festival honoring Lord Ganesha—harbinger of wisdom and remover of obstacles—through neighborhood Sarvajanik pandals, eco-friendly clay idols, and joyous Visarjan.',
      hi: 'बुद्धि और शुभता के देवता श्री गणेश के स्वागत का 10 दिवसीय महोत्सव, जिसमें सार्वजनिक पंडाल, पर्यावरण-अनुकूल मिट्टी की प्रतिमाएं और भव्य विसर्जन शामिल हैं।',
    },
    traditions: {
      en: [
        'Welcoming handcrafted idols of Ganesha into homes and community pandals (pioneered as a public unity festival by Lokmanya Tilak)',
        'Morning and evening Sukhakarta Dukhaharta aarti accompanied by dhol-tasha rhythms',
        'Grand Anant Chaturdashi Visarjan immersion processions echoing "Ganpati Bappa Morya"',
      ],
      hi: [
        'घरों और सार्वजनिक पंडालों में श्री गणेश की स्थापना (जिसे लोकमान्य तिलक ने जन-जागरण उत्सव बनाया)',
        'सुबह-शाम ढोल-ताशा के बीच "सुखकर्ता दुखहर्ता" आरती और सांस्कृतिक कार्यक्रम',
        'अनंत चतुर्दशी पर "गणपति बप्पा मोरया" के जयघोष के साथ भव्य विसर्जन शोभायात्रा',
      ],
    },
    signatureFoods: {
      en: 'Ukadiche modak, fried modak & karanji',
      hi: 'उकडीचे मोदक, तले हुए मोदक और करंजी',
    },
    quizMode: 'guess-state',
    relatedArticleSlug: 'major-indian-festivals',
  },
  {
    id: 'durga-puja',
    name: { en: 'Durga Puja', hi: 'दुर्गा पूजा' },
    category: 'major-festival',
    monthNumber: 10,
    occurrenceDates: ['2026-10-17', '2027-10-05', '2028-09-24'],
    dateWindow: { en: 'September–October (Ashwin Shukla Shashthi–Dashami)', hi: 'सितंबर–अक्टूबर (आश्विन शुक्ल षष्ठी–दशमी)' },
    calendarSystem: 'lunisolar',
    regions: { en: 'West Bengal, Assam, Tripura, Odisha, Bihar & Pan-India', hi: 'पश्चिम बंगाल, असम, त्रिपुरा, ओडिशा, बिहार एवं संपूर्ण भारत' },
    summary: {
      en: 'Recognized by UNESCO as Intangible Cultural Heritage, Durga Puja celebrates Goddess Durga’s victory over Mahishasura with extraordinary themed pandals, dhaak drums, and community arts.',
      hi: 'यूनेस्को की अमूर्त सांस्कृतिक विरासत में शामिल दुर्गा पूजा, माँ दुर्गा की महिषासुर पर विजय, कलात्मक थीम पंडालों, ढाक की गूंज और सामुदायिक उल्लास का महापर्व है।',
    },
    traditions: {
      en: [
        'Visiting architecturally themed Sarbojanin pandals illuminated by Chandannagar light-art',
        'Rhythmic Dhunuchi dance performed with earthen incense burners to resonant dhaak percussion',
        'Sindoor Khela on Vijayadashami bidding farewell to the Goddess with warmth and hope',
      ],
      hi: [
        'कलात्मक थीम वाले सार्वजनिक पूजा पंडालों और चंदननगर की प्रकाश सज्जा का दर्शन',
        'ढाक की थाप पर मिट्टी की धुनूची के साथ पारंपरिक "धुनूची नाच"',
        'विजयादशमी पर सिंदूर खेला और शुभो बिजोया की शुभकामनाएं',
      ],
    },
    signatureFoods: {
      en: 'Bhoger khichuri, labra, luchi-alur dom, sandesh & rosogolla',
      hi: 'भोग की खिचड़ी, लाबड़ा, लुची-आलू दम, संदेश और रसगुल्ला',
    },
    quizMode: 'indian-culture',
    relatedArticleSlug: 'major-indian-festivals',
  },
  {
    id: 'dussehra',
    name: { en: 'Dussehra (Vijayadashami)', hi: 'दशहरा (विजयादशमी)' },
    category: 'major-festival',
    monthNumber: 10,
    occurrenceDates: ['2026-10-20', '2027-10-09', '2028-09-27'],
    dateWindow: { en: 'September–October (Ashwin Shukla Dashami)', hi: 'सितंबर–अक्टूबर (आश्विन शुक्ल दशमी)' },
    calendarSystem: 'lunisolar',
    regions: { en: 'Pan-India (Delhi, Varanasi, Mysuru, Kullu, Kota)', hi: 'संपूर्ण भारत (दिल्ली, वाराणसी, मैसूर, कुल्लू, कोटा)' },
    summary: {
      en: 'Celebrates the victory of truth and dharma over evil—marking Lord Rama’s triumph over Ravana and Goddess Durga’s triumph over Mahishasura.',
      hi: 'अधर्म पर धर्म और असत्य पर सत्य की विजय का महापर्व—जो श्रीराम की रावण पर और माँ दुर्गा की महिषासुर पर विजय का प्रतीक है।',
    },
    traditions: {
      en: [
        'Ten-day UNESCO-recognized Ramlila dramatic performances culminating in Ravan Dahan effigies',
        'Royal Mysuru Dasara Jumbo Savari procession and Kullu’s week-long international valley festival',
        'Ayudha Puja honoring tools, books, musical instruments, and vehicles, plus Vidyarambham',
      ],
      hi: [
        'दस दिवसीय रामलीला मंचन और विजयादशमी पर रावण, कुंभकर्ण व मेघनाद दहन',
        'मैसूर का शाही दसरा उत्सव (जंबो सवारी) और हिमाचल प्रदेश का प्रसिद्ध कुल्लू दशहरा',
        'आयुध पूजा—औजारों, पुस्तकों, वाद्ययंत्रों व वाहनों का पूजन तथा शमी पत्र भेंट',
      ],
    },
    signatureFoods: {
      en: 'Jalebi-fafda (Gujarat), mysore pak & festive sweets',
      hi: 'जलेबी-फाफड़ा, मैसूर पाक और पारंपरिक मिठाइयाँ',
    },
    quizMode: 'indian-culture',
    relatedArticleSlug: 'major-indian-festivals',
  },
  {
    id: 'gandhi-jayanti',
    name: { en: 'Gandhi Jayanti', hi: 'गांधी जयंती' },
    category: 'national',
    monthNumber: 10,
    fixedMonthDay: '10-02',
    dateWindow: { en: '2 October', hi: '2 अक्टूबर' },
    calendarSystem: 'gregorian',
    regions: { en: 'All States & Union Territories of India (UN International Day of Non-Violence)', hi: 'संपूर्ण भारत (संयुक्त राष्ट्र अंतरराष्ट्रीय अहिंसा दिवस)' },
    summary: {
      en: 'Honors the birth anniversary of Mahatma Gandhi—Father of the Nation—and is observed globally as the UN International Day of Non-Violence.',
      hi: 'राष्ट्रपिता महात्मा गांधी की जयंती, जिसे सत्य, अहिंसा और स्वच्छता के संदेश के साथ विश्व भर में अंतरराष्ट्रीय अहिंसा दिवस के रूप में मनाया जाता है।',
    },
    traditions: {
      en: [
        'Interfaith prayer meetings and floral tributes at Raj Ghat, New Delhi, and Sabarmati Ashram, Ahmedabad',
        'Singing Gandhiji’s cherished bhajans ("Vaishnava Jana To" and "Raghupati Raghav Raja Ram")',
        'Nationwide Swachhata cleanliness drives, khadi exhibitions, and community service pledges',
      ],
      hi: [
        'राजघाट (नई दिल्ली) और साबरमती आश्रम (अहमदाबाद) में सर्वधर्म प्रार्थना सभाएं व श्रद्धांजलि',
        '"वैष्णव जन तो तेने कहिये" और "रघुपति राघव राजा राम" भजनों का गायन',
        'राष्ट्रव्यापी स्वच्छता अभियान, खादी प्रदर्शनी और जनसेवा संकल्प',
      ],
    },
    signatureFoods: {
      en: 'Simple community prasad & seasonal fruits',
      hi: 'सात्विक सामुदायिक प्रसाद एवं ऋतु फल',
    },
    quizMode: 'india-gk',
    relatedArticleSlug: 'milestones-of-indian-history',
  },
  {
    id: 'karwa-chauth',
    name: { en: 'Karwa Chauth', hi: 'करवा चौथ' },
    category: 'devotional-vrat',
    monthNumber: 10,
    occurrenceDates: ['2026-10-29', '2027-10-18', '2028-10-06'],
    dateWindow: { en: 'October–November (Kartik Krishna Chaturthi)', hi: 'अक्टूबर–नवंबर (कार्तिक कृष्ण चतुर्थी)' },
    calendarSystem: 'lunisolar',
    regions: { en: 'Punjab, Haryana, Uttar Pradesh, Rajasthan, Delhi & Himachal Pradesh', hi: 'पंजाब, हरियाणा, उत्तर प्रदेश, राजस्थान, दिल्ली एवं हिमाचल प्रदेश' },
    summary: {
      en: 'A heartfelt sunrise-to-moonrise fast observed across northern and western India for the wellbeing, longevity, and togetherness of one’s spouse.',
      hi: 'उत्तर एवं पश्चिम भारत में सूर्योदय से चंद्रोदय तक रखा जाने वाला पावन निर्जला व्रत, जो जीवनसाथी की दीर्घायु, सुख-समृद्धि और दांपत्य स्नेह को समर्पित है।',
    },
    traditions: {
      en: [
        'Pre-dawn Sargi meal lovingly prepared and gifted by mothers-in-law before sunrise',
        'Afternoon group Katha storytelling while exchanging painted earthen karwa pots in circles',
        'Sighting the evening moon through a sieve (chalni) and offering arghya water before breaking the fast',
      ],
      hi: [
        'सूर्योदय से पहले सास द्वारा दी गई प्रेमपूर्ण "सरगी" के साथ व्रत की शुरुआत',
        'दोपहर में सामूहिक रूप से थाली फेरने व करवा चौथ कथा श्रवण की परंपरा',
        'रात्रि में छलनी से चंद्रमा के दर्शन व अर्घ्य अर्पित कर व्रत का पारण',
      ],
    },
    signatureFoods: {
      en: 'Sargi pheni, mathri, halwa & festive thali dinner',
      hi: 'सरगी फेनी, मठरी, सूजी-आटा हलवा और उत्सव भोजन',
    },
    quizMode: 'indian-culture',
    relatedArticleSlug: 'indian-culture-and-traditions',
  },
  {
    id: 'dhanteras',
    name: { en: 'Dhanteras', hi: 'धनतेरस' },
    category: 'major-festival',
    monthNumber: 10,
    occurrenceDates: ['2026-11-06', '2027-10-27', '2028-10-15'],
    dateWindow: { en: 'October–November (Kartik Krishna Trayodashi)', hi: 'अक्टूबर–नवंबर (कार्तिक कृष्ण त्रयोदशी)' },
    calendarSystem: 'lunisolar',
    regions: { en: 'Pan-India', hi: 'संपूर्ण भारत' },
    summary: {
      en: 'Opens the five-day Diwali festival corridor—honoring Lord Dhanvantari (symbol of Ayurveda and health) alongside Goddess Lakshmi and auspicious purchases of utensils or precious metals.',
      hi: 'पांच दिवसीय दीपोत्सव का प्रथम दिन—जो आयुर्वेद के जनक भगवान धन्वंतरि (आरोग्य) व माँ लक्ष्मी के पूजन तथा शुभ धातु-बर्तन क्रय के लिए प्रसिद्ध है।',
    },
    traditions: {
      en: [
        'Observing National Ayurveda Day in honor of Lord Dhanvantari, divine physician of well-being',
        'Cleaning and illuminating homes, buying brass/steel utensils, silver coins, or gold for good fortune',
        'Lighting a Yamadeep facing south at dusk to ward off negativity and pray for family health',
      ],
      hi: [
        'स्वास्थ्य व आयुर्वेद के देवता भगवान धन्वंतरि की आराधना (राष्ट्रीय आयुर्वेद दिवस)',
        'घर की साफ-सफाई के साथ पीतल-तांबे के बर्तन, चांदी के सिक्के या स्वर्ण खरीदना',
        'संध्या समय परिवार के उत्तम स्वास्थ्य के लिए दक्षिण दिशा में यमदीप प्रज्वलित करना',
      ],
    },
    signatureFoods: {
      en: 'Kheel-batasha, coriander jaggery prasad & dry-fruit sweets',
      hi: 'खील-बताशे, धनिया-गुड़ प्रसाद और मेवा मिठाई',
    },
    quizMode: 'indian-culture',
    relatedArticleSlug: 'major-indian-festivals',
  },
  {
    id: 'naraka-chaturdashi',
    name: { en: 'Naraka Chaturdashi (Chhoti Diwali)', hi: 'नरक चतुर्दशी (छोटी दिवाली)' },
    category: 'major-festival',
    monthNumber: 10,
    occurrenceDates: ['2026-11-07', '2027-10-28', '2028-10-16'],
    dateWindow: { en: 'October–November (Kartik Krishna Chaturdashi)', hi: 'अक्टूबर–नवंबर (कार्तिक कृष्ण चतुर्दशी)' },
    calendarSystem: 'lunisolar',
    regions: { en: 'Pan-India (Goa, Maharashtra, South & North India)', hi: 'संपूर्ण भारत (गोवा, महाराष्ट्र, दक्षिण एवं उत्तर भारत)' },
    summary: {
      en: 'Also called Chhoti Diwali or Roop Chaudas, this morning commemorates Lord Krishna’s victory over Narakasura and celebrates renewal before the main Diwali night.',
      hi: 'छोटी दिवाली या रूप चौदस के नाम से प्रसिद्ध यह पर्व श्रीकृष्ण द्वारा नरकासुर वध की विजय और दीपावली से पूर्व आलोक-शोधन का प्रतीक है।',
    },
    traditions: {
      en: [
        'Pre-dawn Abhyanga Snan—sacred herbal oil and sandalwood ubtan bath before sunrise',
        'In Goa and Karnataka, parading and burning symbolic effigies of Narakasura at dawn',
        'Lighting rows of fourteen earthen oil lamps around courtyards and doorways at twilight',
      ],
      hi: [
        'सूर्योदय से पूर्व सुगंधित तेल और उबटन के साथ पारंपरिक "अभ्यंग स्नान"',
        'गोवा व कर्नाटक में प्रातःकाल नरकासुर के प्रतीकात्मक पुतले का दहन',
        'संध्या को घर के आंगन और चौखट पर चौदह दीयों की माला सजाना',
      ],
    },
    signatureFoods: {
      en: 'Goan poha dishes (fovu), sesame sweets & warm kheer',
      hi: 'पोहा व्यंजन, तिल मिठाई और केसरिया खीर',
    },
    quizMode: 'indian-culture',
    relatedArticleSlug: 'major-indian-festivals',
  },
  {
    id: 'diwali',
    name: { en: 'Diwali (Deepavali)', hi: 'दीपावली (दिवाली)' },
    category: 'major-festival',
    monthNumber: 11,
    occurrenceDates: ['2026-11-08', '2027-10-29', '2028-10-17'],
    dateWindow: { en: 'October–November (Kartik Amavasya)', hi: 'अक्टूबर–नवंबर (कार्तिक अमावस्या)' },
    calendarSystem: 'lunisolar',
    regions: { en: 'Pan-India & Global Indian Diaspora', hi: 'संपूर्ण भारत एवं विश्व भर में' },
    summary: {
      en: 'India’s iconic Festival of Lights celebrating the victory of light over darkness and knowledge over ignorance—honoring Lord Rama’s return to Ayodhya, Goddess Lakshmi, and Lord Mahavira’s Nirvana.',
      hi: 'अंधकार पर प्रकाश और अज्ञान पर ज्ञान की विजय का महापर्व—श्रीराम के अयोध्या लौटने, माँ लक्ष्मी व श्री गणेश के पूजन तथा भगवान महावीर के निर्वाण दिवस का पावन उत्सव।',
    },
    traditions: {
      en: [
        'Illuminating homes, balconies, and river ghats (Dev Deepavali & Ayodhya Deepotsav) with earthen oil lamps',
        'Creating geometric rangoli patterns using colored rice flour and marigold petals to welcome prosperity',
        'Evening Lakshmi-Ganesh Puja, Kali Puja in Bengal, and sharing boxes of sweets with neighbors',
      ],
      hi: [
        'मिट्टी के दीयों से घरों, आंगन और घाटों (अयोध्या दीपोत्सव) को आलोकित करना',
        'द्वार पर चावल के आटे, रंगों व गेंदे के फूलों से मनमोहक रंगोली सजाना',
        'संध्या को लक्ष्मी-गणेश पूजन (बंगाल में काली पूजा) और मित्रों-पड़ोसियों को मिठाई भेंट करना',
      ],
    },
    signatureFoods: {
      en: 'Kaju katli, besan laddoo, gulab jamun, chakli & namakpare',
      hi: 'काजू कतली, बेसन लड्डू, गुलाब जामुन, चकली और मठरी-नमकीन',
    },
    quizMode: 'indian-culture',
    relatedArticleSlug: 'major-indian-festivals',
  },
  {
    id: 'govardhan-puja',
    name: { en: 'Govardhan Puja (Annakut)', hi: 'गोवर्धन पूजा (अन्नकूट)' },
    category: 'major-festival',
    monthNumber: 11,
    occurrenceDates: ['2026-11-09', '2027-10-30', '2028-10-18'],
    dateWindow: { en: 'October–November (Kartik Shukla Pratipada)', hi: 'अक्टूबर–नवंबर (कार्तिक शुक्ल प्रतिपदा)' },
    calendarSystem: 'lunisolar',
    regions: { en: 'Braj Region, North India, Gujarat (Bestu Varas) & Maharashtra (Balipratipada)', hi: 'ब्रज क्षेत्र, उत्तर भारत, गुजरात (बेस्तु वरस) एवं महाराष्ट्र (बलिप्रतिपदा)' },
    summary: {
      en: 'Honors Lord Krishna lifting Govardhan Hill to shelter villagers—celebrating gratitude toward nature, mountains, cattle, and abundant seasonal harvests through Annakut feasts.',
      hi: 'प्रकृति, पर्वतों और गौवंश के प्रति कृतज्ञता का पर्व, जब श्रीकृष्ण द्वारा गोवर्धन पर्वत उठाकर ब्रजवासियों की रक्षा की स्मृति में अन्नकूट (56 भोग) अर्पित किया जाता है।',
    },
    traditions: {
      en: [
        'Sculpting a symbolic Govardhan Hill in courtyards, decorating it with flowers, and offering prayers',
        'Preparing Annakut ("mountain of food")—dozens of fresh autumn vegetables, grains, and sweets offered at temples',
        'Celebrated simultaneously as Gujarati New Year (Bestu Varas) and Balipratipada in Maharashtra',
      ],
      hi: [
        'आंगन में प्रतीकात्मक गोवर्धन पर्वत की आकृति बनाकर पुष्पों से श्रृंगार और परिक्रमा',
        'मंदिरों में विविध मौसमी सब्जियों, अनाज व मिठाइयों का विशाल "अन्नकूट" भोग',
        'गुजरात में नववर्ष "बेस्तु वरस" और महाराष्ट्र में "बलिप्रतिपदा" के रूप में उत्सव',
      ],
    },
    signatureFoods: {
      en: 'Annakut mixed sabzi, bajra khichdi, kadhi & warm halwa',
      hi: 'अन्नकूट की मिक्स सब्जी, बाजरा खिचड़ी, कढ़ी और गरमागरम हलवा',
    },
    quizMode: 'indian-food',
    relatedArticleSlug: 'regional-cuisines-of-india',
  },
  {
    id: 'bhai-dooj',
    name: { en: 'Bhai Dooj', hi: 'भाई दूज' },
    category: 'major-festival',
    monthNumber: 11,
    occurrenceDates: ['2026-11-11', '2027-10-31', '2028-10-19'],
    dateWindow: { en: 'October–November (Kartik Shukla Dwitiya)', hi: 'अक्टूबर–नवंबर (कार्तिक शुक्ल द्वितीया)' },
    calendarSystem: 'lunisolar',
    regions: { en: 'Pan-India (Bhai Phonta in Bengal, Bhau Beej in Maharashtra, Bhai Tika)', hi: 'संपूर्ण भारत (बंगाल में भाई फोंटा, महाराष्ट्र में भाऊ बीज)' },
    summary: {
      en: 'Concludes the five-day Diwali festival by celebrating the bond between brothers and sisters through ceremonial tilak, prayers for long life, and shared family meals.',
      hi: 'पांच दिवसीय दीपावली पर्व का समापन दिवस, जो भाई-बहन के स्नेह और दीर्घायु की कामना के पावन तिलक और सहभोज का प्रतीक है।',
    },
    traditions: {
      en: [
        'Sisters applying an auspicious tilak (or sandalwood paste during Bengal’s Bhai Phonta) on their brother’s forehead',
        'Performing aarti and sharing festive homemade dishes prepared with care',
        'Brothers gifting tokens of love and committing to always stand by their sisters',
      ],
      hi: [
        'बहनों द्वारा भाई के माथे पर मंगल तिलक (बंगाल में चंदन व काजल से भाई फोंटा) लगाना',
        'आरती उतारकर भाइयों को स्नेहपूर्वक घर के बने पारंपरिक पकवान खिलाना',
        'भाइयों द्वारा उपहार भेंट करना और सदैव सहयोग का वचन देना',
      ],
    },
    signatureFoods: {
      en: 'Basundi, kheer, rasmalai & festive home lunch',
      hi: 'बासुंदी, खीर, रसमलाई और पारंपरिक पारिवारिक भोजन',
    },
    quizMode: 'indian-culture',
    relatedArticleSlug: 'major-indian-festivals',
  },
  {
    id: 'chhath-puja',
    name: { en: 'Chhath Puja', hi: 'छठ पूजा' },
    category: 'harvest-solar',
    monthNumber: 11,
    occurrenceDates: ['2026-11-15', '2027-11-04', '2028-10-23'],
    dateWindow: { en: 'October–November (Kartik Shukla Shashthi)', hi: 'अक्टूबर–नवंबर (कार्तिक शुक्ल षष्ठी)' },
    calendarSystem: 'lunisolar',
    regions: { en: 'Bihar, Jharkhand, Eastern Uttar Pradesh, Delhi & Terai', hi: 'बिहार, झारखंड, पूर्वी उत्तर प्रदेश एवं देश भर के नदी घाट' },
    summary: {
      en: 'A remarkably eco-conscious four-day solar festival offering gratitude to Surya Dev (Sun God) and Chhathi Maiya along clean riverbanks at both sunset and sunrise.',
      hi: 'प्रकृति और सूर्य उपासना का अत्यंत अनुशासित चार दिवसीय महापर्व, जिसमें नदी घाटों पर अस्ताचलगामी और उदीयमान सूर्य को अर्घ्य अर्पित किया जाता है।',
    },
    traditions: {
      en: [
        'Four structured phases: Nahay-Khay (purification bath), Kharna (kheer-roti fast), Sandhya Arghya (setting sun), and Usha Arghya (rising sun)',
        'Carrying woven bamboo soop and daura baskets filled with sugarcane, seasonal fruits, and thekua to riverbanks',
        'Observing strict cleanliness, simplicity, and eco-friendly offerings without idols or lavish display',
      ],
      hi: [
        'चार पावन चरण: नहाय-खाय, खरना, संध्या अर्घ्य (डूबते सूर्य को) और उषा अर्घ्य (उगते सूर्य को)',
        'बांस के सूप और दउरा में गन्ना, ऋतु फल और ठेकुआ सजाकर घाटों तक मंगल गीत गाते हुए जाना',
        'संपूर्ण स्वच्छता, सादगी और प्रकृति-संपर्क के साथ सामूहिक सूर्य उपासना',
      ],
    },
    signatureFoods: {
      en: 'Thekua (crisp wheat-jaggery cookies), rasiya kheer & sugarcane',
      hi: 'ठेकुआ, रसियाव (गुड़ की खीर), कद्दू-भात और ऋतु फल',
    },
    quizMode: 'guess-state',
    relatedArticleSlug: 'regional-cuisines-of-india',
  },
];

export interface FestivalVisualMeta {
  image: string;
  alt: LocalizedText;
  motif: VisualMotif;
}

const FESTIVAL_VISUAL_BY_ID: Record<string, FestivalVisualMeta> = {
  'new-year-events': {
    image: '/src/assets/images/indian_new_year_utsav_1798475791469.jpg',
    alt: {
      en: 'Traditional Indian New Year kalash with marigold garlands and mango leaves',
      hi: 'गेंदे के फूलों की माला, आम के पत्तों और कलश से सजा भारतीय नववर्ष उत्सव',
    },
    motif: 'gk-heritage',
  },
  'gudi-padwa': {
    image: '/src/assets/images/indian_new_year_utsav_1798475791469.jpg',
    alt: {
      en: 'Festive New Year courtyard decorated with marigold toran and brass kalash',
      hi: 'गेंदे के तोरण और पीतल के कलश से सजा पारंपरिक गुड़ी पड़वा नववर्ष उत्सव',
    },
    motif: 'state-maharashtra',
  },
  ugadi: {
    image: '/src/assets/images/indian_new_year_utsav_1798475791469.jpg',
    alt: {
      en: 'Mango-leaf doorway toran, marigold blooms, and rangoli welcoming Ugadi',
      hi: 'उगादि नववर्ष के स्वागत में आम के पत्तों का तोरण, गेंदे के फूल और रंगोली',
    },
    motif: 'gk-heritage',
  },
  vishu: {
    image: '/src/assets/images/indian_geography_backwaters_1797079774881.jpg',
    alt: {
      en: 'Lush palm-fringed Kerala backwaters celebrating solar New Year Vishu',
      hi: 'विशु सौर नववर्ष के अवसर पर केरल के हरे-भरे बैकवाटर और नारियल के वृक्ष',
    },
    motif: 'state-kerala',
  },
  'makar-sankranti': {
    image: '/src/assets/images/indian_spices_thali_1798475791563.jpg',
    alt: {
      en: 'Festive Indian brass harvest platter accompanied by regional winter sweets',
      hi: 'मकर संक्रांति फसल पर्व के पारंपरिक भारतीय पकवान और उत्सव थाली',
    },
    motif: 'biryani',
  },
  baisakhi: {
    image: '/src/assets/images/indian_spices_thali_1798475791563.jpg',
    alt: {
      en: 'Rich traditional festive harvest thali celebrated during Baisakhi',
      hi: 'बैसाखी फसल कटाई उत्सव पर सजाई गई पारंपरिक भारतीय थाली',
    },
    motif: 'biryani',
  },
  'vasant-panchami': {
    image: '/src/assets/images/indian_culture_dance_1797079776595.jpg',
    alt: {
      en: 'Classical music, silk attire, and brass lamp honoring Goddess Saraswati on Vasant Panchami',
      hi: 'वसंत पंचमी पर माँ सरस्वती की आराधना का प्रतीक शास्त्रीय कला और पीतल का दीप',
    },
    motif: 'gk-dance',
  },
  'akshaya-tritiya': {
    image: '/src/assets/images/indian_new_year_utsav_1798475791469.jpg',
    alt: {
      en: 'Auspicious brass kalash and fresh marigold blossoms for Akshaya Tritiya',
      hi: 'अक्षय तृतीया के शुभ अवसर पर पीतल का कलश और गेंदे के पुष्प',
    },
    motif: 'gk-heritage',
  },
  'republic-day': {
    image: '/src/assets/images/republic_day_parade_1798475790340.jpg',
    alt: {
      en: 'Ceremonial Kartavya Path boulevard in New Delhi adorned for Republic Day',
      hi: 'गणतंत्र दिवस समारोह के लिए सजा नई दिल्ली का भव्य कर्तव्य पथ मार्ग',
    },
    motif: 'gk-constitution',
  },
  'independence-day': {
    image: '/src/assets/images/india_gk_heritage_1797079774812.jpg',
    alt: {
      en: 'India Gate monument bathed in golden sunrise light for Independence Day',
      hi: 'स्वतंत्रता दिवस की सुनहरी सुबह में आलोकित इंडिया गेट स्मारक',
    },
    motif: 'gk-constitution',
  },
  'gandhi-jayanti': {
    image: '/src/assets/images/india_gk_heritage_1797079774812.jpg',
    alt: {
      en: 'Peaceful morning light at New Delhi memorial honoring Gandhi Jayanti',
      hi: 'गांधी जयंती पर नई दिल्ली के ऐतिहासिक स्मारक की शांत प्रभात छवि',
    },
    motif: 'gk-constitution',
  },
  'maha-shivratri': {
    image: '/src/assets/images/monument_konark_wheel_1795925511377.jpg',
    alt: {
      en: 'Intricately carved ancient stone temple heritage glowing softly on Maha Shivratri',
      hi: 'महाशिवरात्रि पर प्राचीन पत्थर मंदिर की भव्य नक्काशी और आध्यात्मिक आभा',
    },
    motif: 'konark',
  },
  holi: {
    image: '/src/assets/images/holi_festival_colors_1798475789468.jpg',
    alt: {
      en: 'Vibrant crimson, yellow, and emerald gulal color bowls prepared for Holi',
      hi: 'होली रंगोत्सव के लिए सजाए गए गुलाल के चटख लाल, पीले और हरे रंग',
    },
    motif: 'gk-heritage',
  },
  gangaur: {
    image: '/src/assets/images/monument_hawa_mahal_1795925510269.jpg',
    alt: {
      en: 'Jaipur Hawa Mahal facade where Rajasthan hosts royal Gangaur processions',
      hi: 'जयपुर का हवा महल जहाँ राजस्थान का भव्य गणगौर उत्सव मनाया जाता है',
    },
    motif: 'hawa-mahal',
  },
  teej: {
    image: '/src/assets/images/indian_states_rajasthan_1797079775870.jpg',
    alt: {
      en: 'Colorful Rajasthani fort hills during lush monsoon Teej celebrations',
      hi: 'सावन तीज के अवसर पर राजस्थान के हरे-भरे पर्वतीय दुर्ग का दृश्य',
    },
    motif: 'state-rajasthan',
  },
  navratri: {
    image: '/src/assets/images/durga_puja_navratri_1798475790273.jpg',
    alt: {
      en: 'Glowing Garba earthen lamps, decorated dandiya sticks, and festive marigold petals for Navratri',
      hi: 'नवरात्रि गरबा के लिए सजाए गए मिट्टी के दीप, डांडिया और गेंदे की पंखुड़ियाँ',
    },
    motif: 'gk-heritage',
  },
  'durga-puja': {
    image: '/src/assets/images/durga_puja_navratri_1798475790273.jpg',
    alt: {
      en: 'Illuminated ceremonial pandal lamps and marigold flowers for Durga Puja',
      hi: 'दुर्गा पूजा उत्सव के लिए प्रज्वलित आरती दीप और गेंदे के फूलों की सज्जा',
    },
    motif: 'gk-heritage',
  },
  dussehra: {
    image: '/src/assets/images/hero_india_heritage_1795925508911.jpg',
    alt: {
      en: 'Grand heritage palace courtyard illuminated for autumn Dussehra celebrations',
      hi: 'दशहरा विजयादशमी उत्सव के अवसर पर सजा भव्य भारतीय विरासत प्रांगण',
    },
    motif: 'india-heritage',
  },
  'ram-navami': {
    image: '/src/assets/images/hero_india_heritage_1795925508911.jpg',
    alt: {
      en: 'Warm sandstone Indian temple arches at sunrise on Ram Navami',
      hi: 'रामनवमी के प्रातःकाल में बलुआ पत्थर के भव्य भारतीय मंदिर मेहराब',
    },
    motif: 'india-heritage',
  },
  'hanuman-jayanti': {
    image: '/src/assets/images/indian_monument_qutub_1797079777146.jpg',
    alt: {
      en: 'Carved Indian sandstone heritage archways illuminated in morning glow',
      hi: 'प्रातःकालीन आभा में नक्काशीदार भारतीय विरासत स्थापत्य',
    },
    motif: 'monument-qutub',
  },
  janmashtami: {
    image: '/src/assets/images/indian_culture_dance_1797079776595.jpg',
    alt: {
      en: 'Classical silk attire and ceremonial lamp celebrating Krishna Janmashtami music and dance',
      hi: 'कृष्ण जन्माष्टमी के रास-नृत्य और भक्ति संगीत का प्रतीक पारंपरिक वेशभूषा व दीप',
    },
    motif: 'gk-dance',
  },
  'ganesh-chaturthi': {
    image: '/src/assets/images/indian_festivals_diwali_1797079774338.jpg',
    alt: {
      en: 'Marigold garlands and glowing oil lamps welcoming Ganesh Chaturthi',
      hi: 'गणेश चतुर्थी के स्वागत में गेंदे की मालाएं और प्रज्वलित मिट्टी के दीये',
    },
    motif: 'state-maharashtra',
  },
  'raksha-bandhan': {
    image: '/src/assets/images/holi_festival_colors_1798475789468.jpg',
    alt: {
      en: 'Vibrant festive colors and celebration sweets marking Raksha Bandhan',
      hi: 'रक्षा बंधन के शुभ अवसर पर उत्सव के चटख रंग और पारंपरिक मिठास',
    },
    motif: 'gk-heritage',
  },
  'hartalika-teej': {
    image: '/src/assets/images/indian_new_year_utsav_1798475791469.jpg',
    alt: {
      en: 'Ceremonial floral rangoli and brass vessels prepared for Hartalika Teej',
      hi: 'हरतालिका तीज व्रत पूजन के लिए सजी पुष्प रंगोली और पारंपरिक कलश',
    },
    motif: 'gk-heritage',
  },
  'karwa-chauth': {
    image: '/src/assets/images/indian_festivals_diwali_1797079774338.jpg',
    alt: {
      en: 'Warm glowing earthen lamps and marigold petals during Karwa Chauth twilight',
      hi: 'करवा चौथ की संध्या में प्रज्वलित दीये और गेंदे की सजावट',
    },
    motif: 'gk-heritage',
  },
  dhanteras: {
    image: '/src/assets/images/indian_festivals_diwali_1797079774338.jpg',
    alt: {
      en: 'Earthen oil lamps illuminating thresholds for auspicious Dhanteras',
      hi: 'धनतेरस के शुभ अवसर पर घर की देहरी पर जगमगाते मिट्टी के दीये',
    },
    motif: 'gk-heritage',
  },
  'naraka-chaturdashi': {
    image: '/src/assets/images/indian_festivals_diwali_1797079774338.jpg',
    alt: {
      en: 'Rows of warm glowing clay diyas for Chhoti Diwali night',
      hi: 'नरक चतुर्दशी (छोटी दिवाली) पर कतारबद्ध जगमगाते मिट्टी के दीये',
    },
    motif: 'gk-heritage',
  },
  diwali: {
    image: '/src/assets/images/indian_festivals_diwali_1797079774338.jpg',
    alt: {
      en: 'Traditional Diwali clay diyas glowing over colorful rangoli and marigold flowers',
      hi: 'रंगोली और गेंदे के फूलों के बीच जगमगाते दीपावली के पारंपरिक मिट्टी के दीये',
    },
    motif: 'gk-heritage',
  },
  'govardhan-puja': {
    image: '/src/assets/images/indian_spices_thali_1798475791563.jpg',
    alt: {
      en: 'Traditional vegetarian feast platter celebrating Annakut and Govardhan Puja',
      hi: 'गोवर्धन पूजा और अन्नकूट महाभोज को समर्पित पारंपरिक शाकाहारी थाली',
    },
    motif: 'biryani',
  },
  'bhai-dooj': {
    image: '/src/assets/images/indian_spices_thali_1798475791563.jpg',
    alt: {
      en: 'Festive home-cooked Indian platter celebrating Bhai Dooj hospitality',
      hi: 'भाई दूज के पारिवारिक सहभोज के लिए सजा पारंपरिक भारतीय पकवान थाल',
    },
    motif: 'biryani',
  },
  'chhath-puja': {
    image: '/src/assets/images/chhath_puja_sunrise_1798475792092.jpg',
    alt: {
      en: 'Golden sunrise over tranquil riverbanks with bamboo baskets and lamps during Chhath Puja',
      hi: 'छठ पूजा पर पावन नदी घाट, सूर्य अर्घ्य, बांस के सूप और सूर्योदय की स्वर्णिम छटा',
    },
    motif: 'gk-rivers',
  },
};

export function getFestivalVisual(item: FestivalEventItem): FestivalVisualMeta {
  return (
    FESTIVAL_VISUAL_BY_ID[item.id] ?? {
      image: '/src/assets/images/indian_festivals_diwali_1797079774338.jpg',
      alt: item.name,
      motif: 'gk-heritage',
    }
  );
}

