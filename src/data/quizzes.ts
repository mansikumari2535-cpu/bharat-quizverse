import type { QuizModeMeta, QuizQuestion } from '../types/bharat';

export const QUIZ_MODES: QuizModeMeta[] = [
  {
    id: 'daily',
    title: {
      en: 'Daily India Challenge',
      hi: 'दैनिक भारत चैलेंज',
    },
    shortTitle: {
      en: 'Daily Challenge',
      hi: 'दैनिक चैलेंज',
    },
    description: {
      en: '6 curated questions refreshed daily across GK, states, monuments, and regional food.',
      hi: 'सामान्य ज्ञान, राज्यों, स्मारकों और क्षेत्रीय भोजन पर प्रतिदिन 6 चुनिंदा प्रश्न।',
    },
    seoTitle: {
      en: 'Daily India Challenge Quiz – Bharat QuizVerse',
      hi: 'दैनिक भारत चैलेंज क्विज़ – भारत क्विज़वर्स',
    },
    seoDescription: {
      en: 'Play today’s 6-question Daily India Challenge covering Indian states, monuments, food, and general knowledge.',
      hi: 'भारतीय राज्यों, स्मारकों, व्यंजनों और सामान्य ज्ञान पर आधारित आज का 6-प्रश्नीय दैनिक भारत चैलेंज खेलें।',
    },
    motif: 'india-heritage',
    image: '/src/assets/images/hero_india_heritage_1795925508911.jpg',
    imageAlt: {
      en: 'Sandstone Indian heritage arches glowing in morning light',
      hi: 'सुबह की रोशनी में चमकते भारतीय विरासत मेहराब',
    },
  },
  {
    id: 'india-gk',
    title: {
      en: 'India GK Quiz',
      hi: 'भारत सामान्य ज्ञान क्विज़',
    },
    shortTitle: {
      en: 'India GK',
      hi: 'भारत GK',
    },
    description: {
      en: 'Test your grasp of the Indian Constitution, ISRO milestones, rivers, classical arts, and national honours.',
      hi: 'भारतीय संविधान, इसरो की उपलब्धियों, नदियों, शास्त्रीय कलाओं और राष्ट्रीय सम्मानों पर अपना ज्ञान जांचें।',
    },
    seoTitle: {
      en: 'India GK Quiz (English & Hindi) – Bharat QuizVerse',
      hi: 'भारत सामान्य ज्ञान क्विज़ (हिंदी और अंग्रेजी) – भारत क्विज़वर्स',
    },
    seoDescription: {
      en: 'Answer multiple-choice India GK questions with instant explanations in English and Hindi.',
      hi: 'हिंदी और अंग्रेजी में तुरंत व्याख्या के साथ भारत सामान्य ज्ञान के बहुविकल्पीय प्रश्न हल करें।',
    },
    motif: 'gk-constitution',
  },
  {
    id: 'guess-state',
    title: {
      en: 'Guess the Indian State',
      hi: 'भारतीय राज्य पहचानें',
    },
    shortTitle: {
      en: 'Guess the State',
      hi: 'राज्य पहचानें',
    },
    description: {
      en: 'Identify Indian states from cultural clues, capitals, rivers, festivals, and geographic landmarks.',
      hi: 'सांस्कृतिक संकेतों, राजधानियों, नदियों, त्योहारों और भौगोलिक पहचान से भारतीय राज्यों को पहचानें।',
    },
    seoTitle: {
      en: 'Guess the Indian State Quiz – Bharat QuizVerse',
      hi: 'भारतीय राज्य पहचानो क्विज़ – भारत क्विज़वर्स',
    },
    seoDescription: {
      en: 'Identify Indian states using regional clues and discover fascinating state facts in English and Hindi.',
      hi: 'क्षेत्रीय संकेतों की मदद से भारतीय राज्यों को पहचानें और रोचक तथ्य जानें।',
    },
    motif: 'state-rajasthan',
  },
  {
    id: 'guess-monument',
    title: {
      en: 'Guess the Monument',
      hi: 'प्रसिद्ध स्मारक पहचानें',
    },
    shortTitle: {
      en: 'Guess the Monument',
      hi: 'स्मारक पहचानें',
    },
    description: {
      en: 'Recognize India’s architectural marvels from stone chariots to rock-cut caves and uncover their history.',
      hi: 'रथ मंदिरों से लेकर शैलकृत गुफाओं तक भारत के स्थापत्य चमत्कारों को पहचानें और उनका इतिहास जानें।',
    },
    seoTitle: {
      en: 'Guess the Indian Monument Quiz – Bharat QuizVerse',
      hi: 'भारतीय स्मारक पहचानो क्विज़ – भारत क्विज़वर्स',
    },
    seoDescription: {
      en: 'Identify iconic Indian monuments with architectural photos and historical facts in English and Hindi.',
      hi: 'ऐतिहासिक तस्वीरों और तथ्यों के साथ भारत के प्रसिद्ध स्मारकों को पहचानने की क्विज़ खेलें।',
    },
    motif: 'taj-mahal',
    image: '/src/assets/images/monument_taj_mahal_1795925510297.jpg',
    imageAlt: {
      en: 'White marble dome and reflecting pool of Taj Mahal in Agra',
      hi: 'आगरा में ताजमहल का सफेद संगमरमर गुंबद और प्रतिबिंब कुंड',
    },
  },
  {
    id: 'indian-food',
    title: {
      en: 'Indian Food Quiz',
      hi: 'भारतीय व्यंजन क्विज़',
    },
    shortTitle: {
      en: 'Indian Food',
      hi: 'भारतीय व्यंजन',
    },
    description: {
      en: 'Match signature regional dishes to their home states and explore India’s rich culinary traditions.',
      hi: 'प्रसिद्ध क्षेत्रीय व्यंजनों को उनके मूल राज्य से मिलाएं और भारत की समृद्ध पाक परंपरा को जानें।',
    },
    seoTitle: {
      en: 'Indian Food & Regional Cuisine Quiz – Bharat QuizVerse',
      hi: 'भारतीय व्यंजन और क्षेत्रीय भोजन क्विज़ – भारत क्विज़वर्स',
    },
    seoDescription: {
      en: 'Test your knowledge of famous Indian dishes, states of origin, and culinary heritage.',
      hi: 'प्रसिद्ध भारतीय व्यंजनों, उनके मूल राज्यों और पाक विरासत पर आधारित क्विज़ खेलें।',
    },
    motif: 'masala-dosa',
    image: '/src/assets/images/food_masala_dosa_1795925511083.jpg',
    imageAlt: {
      en: 'Golden Masala Dosa served on a banana leaf with chutneys and sambar',
      hi: 'केले के पत्ते पर चटनी और सांभर के साथ परोसा गया मसाला डोसा',
    },
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // ================= INDIA GK QUIZ (6 questions) =================
  {
    id: 'gk-1',
    mode: 'india-gk',
    category: 'history',
    motif: 'gk-constitution',
    metaLabel: { en: 'Indian Polity & History', hi: 'भारतीय राजव्यवस्था एवं इतिहास' },
    prompt: {
      en: 'On which date was the Constitution of India formally adopted by the Constituent Assembly?',
      hi: 'संविधान सभा द्वारा भारत का संविधान औपचारिक रूप से किस तिथि को अपनाया गया था?',
    },
    options: {
      en: ['15 August 1947', '26 November 1949', '26 January 1950', '9 December 1946'],
      hi: ['15 अगस्त 1947', '26 नवंबर 1949', '26 जनवरी 1950', '9 दिसंबर 1946'],
    },
    correctIndex: 1,
    explanation: {
      en: 'The Constituent Assembly adopted the Constitution on 26 November 1949 (now celebrated as Constitution Day), and it came into full effect on 26 January 1950.',
      hi: 'संविधान सभा ने 26 नवंबर 1949 को संविधान को अंगीकृत किया (जिसे अब संविधान दिवस के रूप में मनाया जाता है), और यह 26 जनवरी 1950 को पूर्णतः लागू हुआ।',
    },
    relatedArticleSlug: 'milestones-of-indian-history',
  },
  {
    id: 'gk-2',
    mode: 'india-gk',
    category: 'geography',
    motif: 'gk-rivers',
    metaLabel: { en: 'Indian Geography', hi: 'भारत का भूगोल' },
    prompt: {
      en: 'Which river is known as the "Dakshin Ganga" (Ganga of the South) and is the longest river of Peninsular India?',
      hi: 'किस नदी को "दक्षिण गंगा" कहा जाता है और जो प्रायद्वीपीय भारत की सबसे लंबी नदी है?',
    },
    options: {
      en: ['Krishna River', 'Kaveri River', 'Godavari River', 'Mahanadi River'],
      hi: ['कृष्णा नदी', 'कावेरी नदी', 'गोदावरी नदी', 'महानदी'],
    },
    correctIndex: 2,
    explanation: {
      en: 'Originating near Trimbakeshwar in Maharashtra and flowing roughly 1,465 km to the Bay of Bengal, the Godavari is Peninsular India’s longest river.',
      hi: 'महाराष्ट्र के त्र्यंबकेश्वर के पास से निकलकर लगभग 1,465 किमी बहते हुए बंगाल की खाड़ी में मिलने वाली गोदावरी प्रायद्वीपीय भारत की सबसे लंबी नदी है।',
    },
    relatedArticleSlug: 'geography-of-india',
  },
  {
    id: 'gk-3',
    mode: 'india-gk',
    category: 'culture',
    motif: 'gk-dance',
    metaLabel: { en: 'Classical Performing Arts', hi: 'शास्त्रीय प्रदर्शन कला' },
    prompt: {
      en: 'Sattriya, recognized by the Sangeet Natak Akademi as a classical dance form of India, originated in which state?',
      hi: 'संगीत नाटक अकादमी द्वारा मान्यता प्राप्त शास्त्रीय नृत्य "सत्त्रिया" की उत्पत्ति किस राज्य में हुई?',
    },
    options: {
      en: ['Manipur', 'Assam', 'Odisha', 'West Bengal'],
      hi: ['मणिपुर', 'असम', 'ओडिशा', 'पश्चिम बंगाल'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Sattriya originated in the 15th-century Vaishnava monasteries (Sattras) of Assam, shaped by the scholar-saint Srimanta Sankardeva.',
      hi: 'सत्त्रिया नृत्य की उत्पत्ति 15वीं शताब्दी में असम के वैष्णव मठों (सत्त्रों) में हुई, जिसे संत श्रीमंत शंकरदेव ने समृद्ध किया।',
    },
    relatedArticleSlug: 'indian-culture-and-traditions',
  },
  {
    id: 'gk-4',
    mode: 'india-gk',
    category: 'history',
    motif: 'gk-space',
    metaLabel: { en: 'Science & Space', hi: 'विज्ञान एवं अंतरिक्ष' },
    prompt: {
      en: 'With Chandrayaan-3 in August 2023, India became the first country to successfully soft-land near which region of the Moon?',
      hi: 'अगस्त 2023 में चंद्रयान-3 के साथ भारत चंद्रमा के किस क्षेत्र के पास सफल सॉफ्ट लैंडिंग करने वाला पहला देश बना?',
    },
    options: {
      en: ['Lunar Equator', 'Sea of Tranquility', 'Lunar South Pole Region', 'Lunar North Pole Crater'],
      hi: ['चंद्र भूमध्य रेखा', 'सी ऑफ ट्रैंक्विलिटी', 'चंद्र दक्षिणी ध्रुव क्षेत्र', 'चंद्र उत्तरी ध्रुव क्रेटर'],
    },
    correctIndex: 2,
    explanation: {
      en: 'ISRO’s Chandrayaan-3 Vikram lander touched down near the lunar south pole at Shiv Shakti Point on 23 August 2023, celebrated as National Space Day.',
      hi: 'इसरो के चंद्रयान-3 के विक्रम लैंडर ने 23 अगस्त 2023 को चंद्र दक्षिणी ध्रुव के पास शिव शक्ति पॉइंट पर लैंडिंग की, जिसे राष्ट्रीय अंतरिक्ष दिवस के रूप में मनाया जाता है।',
    },
    relatedArticleSlug: 'milestones-of-indian-history',
  },
  {
    id: 'gk-5',
    mode: 'india-gk',
    category: 'culture',
    motif: 'gk-awards',
    metaLabel: { en: 'National Honours', hi: 'राष्ट्रीय सम्मान' },
    prompt: {
      en: 'Who among the following was a recipient of the very first Bharat Ratna awards conferred in 1954?',
      hi: 'निम्नलिखित में से किन्हें 1954 में प्रदान किए गए पहले भारत रत्न सम्मान से नवाज़ा गया था?',
    },
    options: {
      en: ['Dr. C. V. Raman', 'Dr. A. P. J. Abdul Kalam', 'Lal Bahadur Shastri', 'Mother Teresa'],
      hi: ['डॉ. सी. वी. रमन', 'डॉ. ए. पी. जे. अब्दुल कलाम', 'लाल बहादुर शास्त्री', 'मदर टेरेसा'],
    },
    correctIndex: 0,
    explanation: {
      en: 'In 1954, the inaugural Bharat Ratna was conferred upon C. Rajagopalachari, Dr. Sarvepalli Radhakrishnan, and physicist Dr. C. V. Raman.',
      hi: '1954 में प्रथम भारत रत्न सी. राजगोपालाचारी, डॉ. सर्वपल्ली राधाकृष्णन और भौतिक विज्ञानी डॉ. सी. वी. रमन को प्रदान किया गया था।',
    },
    relatedArticleSlug: 'indian-culture-and-traditions',
  },
  {
    id: 'gk-6',
    mode: 'india-gk',
    category: 'festivals',
    motif: 'gk-heritage',
    metaLabel: { en: 'Festivals & Heritage', hi: 'त्योहार एवं विरासत' },
    prompt: {
      en: 'Hornbill Festival, often called the "Festival of Festivals", is celebrated annually in which Northeastern state?',
      hi: '"त्योहारों का त्योहार" कहा जाने वाला हॉर्नबिल महोत्सव प्रतिवर्ष किस पूर्वोत्तर राज्य में मनाया जाता है?',
    },
    options: {
      en: ['Meghalaya', 'Nagaland', 'Mizoram', 'Arunachal Pradesh'],
      hi: ['मेघालय', 'नागालैंड', 'मिज़ोरम', 'अरुणाचल प्रदेश'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Held every December at Kisama Heritage Village near Kohima, Nagaland’s Hornbill Festival showcases the folk dances, crafts, and music of its Naga tribes.',
      hi: 'हर वर्ष दिसंबर में कोहिमा के पास किसामा हेरिटेज विलेज में आयोजित होने वाला नागालैंड का हॉर्नबिल महोत्सव नागा जनजातियों की कला, नृत्य और संस्कृति को दर्शाता है।',
    },
    relatedArticleSlug: 'major-indian-festivals',
  },

  // ================= GUESS THE STATE (6 questions) =================
  {
    id: 'state-1',
    mode: 'guess-state',
    category: 'states',
    motif: 'state-rajasthan',
    metaLabel: { en: 'Western India · State Clue', hi: 'पश्चिम भारत · राज्य संकेत' },
    clue: {
      en: 'Home to the Thar Desert, the Aravalli Range, Jaipur’s Pink City, and the annual Pushkar Camel Fair.',
      hi: 'थार मरुस्थल, अरावली पर्वतमाला, जयपुर के गुलाबी नगर और वार्षिक पुष्कर मेले के लिए प्रसिद्ध।',
    },
    prompt: {
      en: 'Which Indian state is India’s largest state by land area?',
      hi: 'क्षेत्रफल की दृष्टि से भारत का सबसे बड़ा राज्य कौन-सा है?',
    },
    options: {
      en: ['Madhya Pradesh', 'Maharashtra', 'Rajasthan', 'Gujarat'],
      hi: ['मध्य प्रदेश', 'महाराष्ट्र', 'राजस्थान', 'गुजरात'],
    },
    correctIndex: 2,
    explanation: {
      en: 'Rajasthan covers about 342,239 sq km, making it India’s largest state by area. Its capital is Jaipur, and it is renowned for hill forts and desert heritage.',
      hi: 'लगभग 3,42,239 वर्ग किमी क्षेत्रफल के साथ राजस्थान भारत का सबसे बड़ा राज्य है। इसकी राजधानी जयपुर है और यह पहाड़ी किलों व मरुस्थलीय विरासत के लिए जाना जाता है।',
    },
    factHighlight: {
      en: 'Capital: Jaipur · Region: Western India',
      hi: 'राजधानी: जयपुर · क्षेत्र: पश्चिम भारत',
    },
    relatedArticleSlug: 'indian-states-and-capitals',
  },
  {
    id: 'state-2',
    mode: 'guess-state',
    category: 'states',
    motif: 'state-kerala',
    metaLabel: { en: 'Southern Coast · State Clue', hi: 'दक्षिण तट · राज्य संकेत' },
    clue: {
      en: 'Famous for serene backwaters, Kathakali dance-drama, spice plantations, and the harvest festival of Onam.',
      hi: 'शांत बैकवाटर्स, कथकली नृत्य-नाटिका, मसालों के बागानों और ओणम फसल उत्सव के लिए प्रसिद्ध।',
    },
    prompt: {
      en: 'Identify this coastal state whose capital is Thiruvananthapuram.',
      hi: 'इस तटीय राज्य को पहचानें जिसकी राजधानी तिरुवनंतपुरम है।',
    },
    options: {
      en: ['Tamil Nadu', 'Kerala', 'Karnataka', 'Goa'],
      hi: ['तमिलनाडु', 'केरल', 'कर्नाटक', 'गोवा'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Kerala sits along the Malabar Coast in southwestern India. Known for high literacy, Ayurvedic heritage, and Vembanad Lake backwaters, its official language is Malayalam.',
      hi: 'केरल दक्षिण-पश्चिम भारत के मालाबार तट पर स्थित है। उच्च साक्षरता, आयुर्वेद परंपरा और वेम्बनाड झील के बैकवाटर्स के लिए प्रसिद्ध इस राज्य की भाषा मलयालम है।',
    },
    factHighlight: {
      en: 'Capital: Thiruvananthapuram · Coast: Malabar Coast',
      hi: 'राजधानी: तिरुवनंतपुरम · तट: मालाबार तट',
    },
    relatedArticleSlug: 'indian-states-and-capitals',
  },
  {
    id: 'state-3',
    mode: 'guess-state',
    category: 'states',
    motif: 'state-assam',
    metaLabel: { en: 'Northeast India · State Clue', hi: 'पूर्वोत्तर भारत · राज्य संकेत' },
    clue: {
      en: 'Nurtured by the Brahmaputra River, famous for single-origin tea, Majuli river island, and the one-horned rhinoceros of Kaziranga.',
      hi: 'ब्रह्मपुत्र नदी से सिंचित, चाय बागानों, माजुली नदी द्वीप और काजीरंगा के एक सींग वाले गैंडे के लिए विख्यात।',
    },
    prompt: {
      en: 'Which state celebrates Bohag Bihu every spring and has Dispur as its capital?',
      hi: 'कौन-सा राज्य हर वसंत में बोहाग बिहू मनाता है और जिसकी राजधानी दिसपुर है?',
    },
    options: {
      en: ['Assam', 'Sikkim', 'Tripura', 'Arunachal Pradesh'],
      hi: ['असम', 'सिक्किम', 'त्रिपुरा', 'अरुणाचल प्रदेश'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Assam is the gateway to Northeast India. Its capital Dispur is located within Guwahati, and Kaziranga National Park shelters two-thirds of the world’s greater one-horned rhinos.',
      hi: 'असम पूर्वोत्तर भारत का प्रवेश द्वार है। इसकी राजधानी दिसपुर गुवाहाटी में स्थित है, और काजीरंगा राष्ट्रीय उद्यान एक सींग वाले गैंडों का प्रमुख आश्रय स्थल है।',
    },
    factHighlight: {
      en: 'Capital: Dispur · River: Brahmaputra',
      hi: 'राजधानी: दिसपुर · प्रमुख नदी: ब्रह्मपुत्र',
    },
    relatedArticleSlug: 'indian-states-and-capitals',
  },
  {
    id: 'state-4',
    mode: 'guess-state',
    category: 'states',
    motif: 'state-gujarat',
    metaLabel: { en: 'Western Coast · State Clue', hi: 'पश्चिमी तट · राज्य संकेत' },
    clue: {
      en: 'Possesses India’s longest coastline among states, the Rann of Kutch salt marsh, and Gir Forest—the sole wild habitat of Asiatic lions.',
      hi: 'राज्यों में सबसे लंबी तटरेखा, कच्छ का सफेद रण और एशियाई शेरों का एकमात्र प्राकृतिक निवास गिर वन यहीं स्थित है।',
    },
    prompt: {
      en: 'Which state has Gandhinagar as its capital and is renowned for Navratri Garba?',
      hi: 'किस राज्य की राजधानी गांधीनगर है और जो नवरात्रि के गरबा नृत्य के लिए प्रसिद्ध है?',
    },
    options: {
      en: ['Maharashtra', 'Gujarat', 'Haryana', 'Madhya Pradesh'],
      hi: ['महाराष्ट्र', 'गुजरात', 'हरियाणा', 'मध्य प्रदेश'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Gujarat has roughly 1,600 km of coastline along the Arabian Sea, historic Harappan sites like Lothal and Dholavira, and vibrant textile crafts.',
      hi: 'गुजरात के पास अरब सागर से लगी लगभग 1,600 किमी लंबी तटरेखा है, साथ ही लोथल व धोलावीरा जैसे हड़प्पा कालीन ऐतिहासिक स्थल भी यहीं हैं।',
    },
    factHighlight: {
      en: 'Capital: Gandhinagar · Heritage: Dholavira & Gir',
      hi: 'राजधानी: गांधीनगर · विरासत: धोलावीरा एवं गिर',
    },
    relatedArticleSlug: 'geography-of-india',
  },
  {
    id: 'state-5',
    mode: 'guess-state',
    category: 'states',
    motif: 'state-maharashtra',
    metaLabel: { en: 'Deccan & Konkan · State Clue', hi: 'दक्कन एवं कोंकण · राज्य संकेत' },
    clue: {
      en: 'Stretches from the Konkan coast and Western Ghats across the Deccan Plateau, housing Lonar crater lake and the Ajanta-Ellora caves.',
      hi: 'कोंकण तट और पश्चिमी घाट से दक्कन पठार तक फैला, जहाँ लोनार क्रेटर झील और अजंता-एलोरा की गुफाएं स्थित हैं।',
    },
    prompt: {
      en: 'Identify this state whose cultural heritage includes Lavani folk music and Ganesh Chaturthi.',
      hi: 'इस राज्य को पहचानें जिसकी सांस्कृतिक विरासत में लावणी लोक संगीत और गणेश चतुर्थी शामिल हैं।',
    },
    options: {
      en: ['Karnataka', 'Telangana', 'Maharashtra', 'Chhattisgarh'],
      hi: ['कर्नाटक', 'तेलंगाना', 'महाराष्ट्र', 'छत्तीसगढ़'],
    },
    correctIndex: 2,
    explanation: {
      en: 'Maharashtra is India’s second-most populous state, with Mumbai as its capital and Nagpur as its winter legislative capital.',
      hi: 'महाराष्ट्र भारत का दूसरा सबसे अधिक आबादी वाला राज्य है, जिसकी राजधानी मुंबई और शीतकालीन राजधानी नागपुर है।',
    },
    factHighlight: {
      en: 'Capital: Mumbai · Landmarks: Ajanta, Ellora, Sahyadri',
      hi: 'राजधानी: मुंबई · प्रमुख स्थल: अजंता, एलोरा, सह्याद्री',
    },
    relatedArticleSlug: 'indian-states-and-capitals',
  },
  {
    id: 'state-6',
    mode: 'guess-state',
    category: 'states',
    motif: 'state-himachal',
    metaLabel: { en: 'Western Himalayas · State Clue', hi: 'पश्चिमी हिमालय · राज्य संकेत' },
    clue: {
      en: 'Known as "Dev Bhumi", famed for apple orchards, the Kalka–Shimla mountain railway, and high-altitude valleys like Spiti and Kullu.',
      hi: '"देव भूमि" के नाम से प्रसिद्ध, सेब के बागानों, कालका-शिमला पर्वतीय रेल और स्पीति व कुल्लू घाटियों के लिए जाना जाता है।',
    },
    prompt: {
      en: 'Which Himalayan state has Shimla as its summer capital and Dharamshala as its winter capital?',
      hi: 'किस हिमालयी राज्य की ग्रीष्मकालीन राजधानी शिमला और शीतकालीन राजधानी धर्मशाला है?',
    },
    options: {
      en: ['Uttarakhand', 'Himachal Pradesh', 'Sikkim', 'Arunachal Pradesh'],
      hi: ['उत्तराखंड', 'हिमाचल प्रदेश', 'सिक्किम', 'अरुणाचल प्रदेश'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Himachal Pradesh lies in the Western Himalayas and is drained by major rivers including the Sutlej, Beas, Chenab, and Ravi.',
      hi: 'हिमाचल प्रदेश पश्चिमी हिमालय में स्थित है और सतलुज, ब्यास, चिनाब तथा रावी जैसी प्रमुख नदियों से सिंचित होता है।',
    },
    factHighlight: {
      en: 'Capitals: Shimla & Dharamshala · Region: Western Himalayas',
      hi: 'राजधानियां: शिमला व धर्मशाला · क्षेत्र: पश्चिमी हिमालय',
    },
    relatedArticleSlug: 'geography-of-india',
  },

  // ================= GUESS THE MONUMENT (6 questions) =================
  {
    id: 'mon-1',
    mode: 'guess-monument',
    category: 'monuments',
    motif: 'taj-mahal',
    image: '/src/assets/images/monument_taj_mahal_1795925510297.jpg',
    imageAlt: {
      en: 'Ivory-white marble mausoleum with four minarets and a central symmetrical reflecting pool',
      hi: 'चार मीनारों और सामने प्रतिबिंब कुंड वाला सफेद संगमरमर का मकबरा',
    },
    metaLabel: { en: 'Agra, Uttar Pradesh', hi: 'आगरा, उत्तर प्रदेश' },
    prompt: {
      en: 'Built on the southern bank of the Yamuna River between 1632 and 1648, identify this UNESCO World Heritage monument.',
      hi: '1632 से 1648 के बीच यमुना नदी के दक्षिणी तट पर निर्मित इस यूनेस्को विश्व धरोहर स्मारक को पहचानें।',
    },
    options: {
      en: ['Humayun’s Tomb', 'Taj Mahal', 'Bibi Ka Maqbara', 'Safdarjung Tomb'],
      hi: ['हुमायूं का मकबरा', 'ताजमहल', 'बीबी का मकबरा', 'सफदरजंग मकबरा'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Commissioned by Mughal emperor Shah Jahan, the Taj Mahal uses Makrana marble from Rajasthan inlaid with semi-precious stones in pietra dura craftsmanship.',
      hi: 'मुगल सम्राट शाहजहां द्वारा निर्मित ताजमहल में राजस्थान के मकराना संगमरमर और पिएत्रा ड्यूरा जड़ाऊ कला का अद्वितीय उपयोग हुआ है।',
    },
    factHighlight: {
      en: 'Architectural Fact: Its four outer minarets tilt slightly outward to protect the main tomb during earthquakes.',
      hi: 'स्थापत्य तथ्य: इसकी चारों बाहरी मीनारें भूकंप से मुख्य गुंबद को सुरक्षित रखने के लिए हल्की बाहर की ओर झुकी हैं।',
    },
    relatedArticleSlug: 'famous-monuments-of-india',
  },
  {
    id: 'mon-2',
    mode: 'guess-monument',
    category: 'monuments',
    motif: 'hawa-mahal',
    image: '/src/assets/images/monument_hawa_mahal_1795925510269.jpg',
    imageAlt: {
      en: 'Five-storey pink and red sandstone facade with honeycomb lattice windows in Jaipur',
      hi: 'जयपुर में लाल और गुलाबी बलुआ पत्थर की पांच मंजिला झरोखा युक्त इमारत',
    },
    metaLabel: { en: 'Jaipur, Rajasthan', hi: 'जयपुर, राजस्थान' },
    prompt: {
      en: 'Built in 1799 by Maharaja Sawai Pratap Singh with 953 small lattice windows (jharokhas), name this landmark.',
      hi: '1799 में महाराजा सवाई प्रताप सिंह द्वारा 953 झरोखों के साथ बनवाए गए इस प्रसिद्ध स्मारक का नाम बताएं।',
    },
    options: {
      en: ['Amer Fort', 'Hawa Mahal', 'Umaid Bhawan Palace', 'Jaisalmer Fort'],
      hi: ['आमेर किला', 'हवा महल', 'उम्मेद भवन पैलेस', 'जैसलमेर किला'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Designed by architect Lal Chand Ustad in the shape of Krishna’s crown, Hawa Mahal uses the Venturi effect through its 953 jharokhas to keep interiors naturally cool.',
      hi: 'वास्तुकार लाल चंद उस्ताद द्वारा भगवान कृष्ण के मुकुट के आकार में डिज़ाइन किए गए हवा महल के 953 झरोखे वेंचुरी प्रभाव से भीतर प्राकृतिक ठंडक बनाए रखते हैं।',
    },
    factHighlight: {
      en: 'Engineering Fact: This five-storey structure stands 15 metres tall without a deep traditional foundation.',
      hi: 'स्थापत्य तथ्य: यह पांच मंजिला इमारत बिना किसी गहरी पारंपरिक नींव के लगभग 15 मीटर ऊंची खड़ी है।',
    },
    relatedArticleSlug: 'famous-monuments-of-india',
  },
  {
    id: 'mon-3',
    mode: 'guess-monument',
    category: 'monuments',
    motif: 'konark',
    image: '/src/assets/images/monument_konark_wheel_1795925511377.jpg',
    imageAlt: {
      en: 'Intricately carved ancient sandstone chariot wheel with spokes at a temple base',
      hi: 'मंदिर के आधार पर तराशा गया प्राचीन बलुआ पत्थर का नक्काशीदार रथ चक्र',
    },
    metaLabel: { en: 'Konark, Odisha', hi: 'कोणार्क, ओडिशा' },
    prompt: {
      en: 'Conceived as a colossal stone chariot with 24 carved wheels drawn by seven horses, which 13th-century temple is this?',
      hi: 'सात घोड़ों द्वारा खींचे जाने वाले 24 नक्काशीदार पहियों वाले विशाल पत्थर के रथ के रूप में निर्मित यह 13वीं सदी का मंदिर कौन-सा है?',
    },
    options: {
      en: ['Lingaraja Temple', 'Konark Sun Temple', 'Modhera Sun Temple', 'Martand Sun Temple'],
      hi: ['लिंगराज मंदिर', 'कोणार्क सूर्य मंदिर', 'मोढेरा सूर्य मंदिर', 'मार्तंड सूर्य मंदिर'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Built around 1250 CE by King Narasimhadeva I of the Eastern Ganga dynasty, Konark Sun Temple’s 24 stone wheels also function as remarkably accurate sundials.',
      hi: 'लगभग 1250 ईस्वी में पूर्वी गंग वंश के राजा नरसिंहदेव प्रथम द्वारा निर्मित कोणार्क सूर्य मंदिर के 24 चक्र धूपघड़ी के रूप में सटीक समय बताते हैं।',
    },
    factHighlight: {
      en: 'Cultural Note: A Konark chariot wheel appears on the reverse of the Indian ₹10 currency note.',
      hi: 'सांस्कृतिक तथ्य: कोणार्क रथ चक्र का चित्र भारतीय 10 रुपये के नोट के पीछे अंकित है।',
    },
    relatedArticleSlug: 'famous-monuments-of-india',
  },
  {
    id: 'mon-4',
    mode: 'guess-monument',
    category: 'monuments',
    motif: 'monument-qutub',
    metaLabel: { en: 'Mehrauli, New Delhi', hi: 'महरौली, नई दिल्ली' },
    clue: {
      en: 'A 72.5-metre tapering sandstone and marble victory tower standing next to an ancient rust-resistant Iron Pillar.',
      hi: '72.5 मीटर ऊंची लाल बलुआ पत्थर और संगमरमर की मीनार, जिसके परिसर में जंग-रोधी प्राचीन लौह स्तंभ स्थित है।',
    },
    prompt: {
      en: 'Name this UNESCO World Heritage tower in Delhi begun in 1199 CE.',
      hi: '1199 ईस्वी में शुरू की गई दिल्ली की इस यूनेस्को विश्व धरोहर मीनार का नाम बताएं।',
    },
    options: {
      en: ['Charminar', 'Qutub Minar', 'Chand Minar', 'Vijay Stambh'],
      hi: ['चारमीनार', 'कुतुब मीनार', 'चांद मीनार', 'विजय स्तंभ'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Qutub Minar is the tallest brick minaret in the world. Its courtyard also houses the 4th-century Gupta-era Iron Pillar famous for resisting corrosion for over 1,600 years.',
      hi: 'कुतुब मीनार ईंटों से बनी विश्व की सबसे ऊंची मीनार है। इसके प्रांगण में चौथी सदी का गुप्तकालीन लौह स्तंभ भी है जो 1,600 से अधिक वर्षों से जंग-मुक्त है।',
    },
    factHighlight: {
      en: 'Structure: Five distinct storeys marked by projecting balconies and intricate calligraphic bands.',
      hi: 'संरचना: उभरे हुए छज्जों और बारीक नक्काशी वाली पांच अलग-अलग मंजिलें।',
    },
    relatedArticleSlug: 'famous-monuments-of-india',
  },
  {
    id: 'mon-5',
    mode: 'guess-monument',
    category: 'monuments',
    motif: 'monument-ajanta',
    metaLabel: { en: 'Chhatrapati Sambhajinagar, Maharashtra', hi: 'छत्रपति संभाजीनगर, महाराष्ट्र' },
    clue: {
      en: 'A horseshoe-shaped basalt cliff overlooking the Waghora River containing 30 rock-cut Buddhist caves adorned with Jataka murals.',
      hi: 'वाघोरा नदी के किनारे घोड़े की नाल के आकार की चट्टान में तराशी गई 30 बौद्ध गुफाएं, जो जातक कथाओं के भित्तिचित्रों के लिए प्रसिद्ध हैं।',
    },
    prompt: {
      en: 'Which ancient rock-cut cave complex dates from the 2nd century BCE to around 480 CE?',
      hi: 'दूसरी शताब्दी ईसा पूर्व से लगभग 480 ईस्वी के बीच बनी यह शैलकृत गुफा श्रृंखला कौन-सी है?',
    },
    options: {
      en: ['Elephanta Caves', 'Ajanta Caves', 'Badami Caves', 'Udayagiri Caves'],
      hi: ['एलीफेंटा की गुफाएं', 'अजंता की गुफाएं', 'बादामी गुफाएं', 'उदयगिरि गुफाएं'],
    },
    correctIndex: 1,
    explanation: {
      en: 'The Ajanta Caves showcase India’s finest surviving ancient murals painted with mineral pigments, depicting scenes from the life of the Buddha and Jataka tales.',
      hi: 'अजंता की गुफाएं खनिज रंगों से बने प्राचीन भारतीय भित्तिचित्रों का सर्वश्रेष्ठ उदाहरण हैं, जिनमें बुद्ध के जीवन और जातक कथाओं का चित्रण है।',
    },
    factHighlight: {
      en: 'Heritage Fact: Rediscovered in 1819 after centuries hidden by dense forest cover.',
      hi: 'विरासत तथ्य: सदियों तक घने जंगल में छिपी रहने के बाद 1819 में इनकी पुनः खोज हुई।',
    },
    relatedArticleSlug: 'famous-monuments-of-india',
  },
  {
    id: 'mon-6',
    mode: 'guess-monument',
    category: 'monuments',
    motif: 'monument-brihadisvara',
    metaLabel: { en: 'Thanjavur, Tamil Nadu', hi: 'तंजावुर, तमिलनाडु' },
    clue: {
      en: 'Built entirely of granite in 1010 CE under Raja Raja Chola I, crowned by a towering 66-metre vimana.',
      hi: '1010 ईस्वी में राजराजा चोल प्रथम द्वारा पूर्णतः ग्रेनाइट पत्थर से निर्मित और 66 मीटर ऊंचे विमान शिखर वाला मंदिर।',
    },
    prompt: {
      en: 'Which iconic Chola temple is part of the UNESCO "Great Living Chola Temples"?',
      hi: 'यह प्रसिद्ध चोल मंदिर यूनेस्को के "महान जीवंत चोल मंदिर" समूह का हिस्सा है—इसे पहचानें।',
    },
    options: {
      en: ['Meenakshi Amman Temple', 'Brihadisvara Temple', 'Shore Temple', 'Ramanathaswamy Temple'],
      hi: ['मीनाक्षी अम्मन मंदिर', 'बृहदीश्वर मंदिर', 'शोर मंदिर', 'रामनाथस्वामी मंदिर'],
    },
    correctIndex: 1,
    explanation: {
      en: 'The Brihadisvara Temple (Peruvudaiyar Kovil) in Thanjavur is a pinnacle of Dravidian granite architecture, constructed with interlocking stone blocks without mortar.',
      hi: 'तंजावुर का बृहदीश्वर मंदिर द्रविड़ ग्रेनाइट वास्तुकला का शिखर है, जिसे बिना किसी चूने या गारे के इंटरलॉकिंग पत्थरों से बनाया गया।',
    },
    factHighlight: {
      en: 'Engineering Fact: Its monolithic Nandi bull statue is carved from a single massive block of granite.',
      hi: 'स्थापत्य तथ्य: इसके प्रांगण में स्थित विशाल नंदी की मूर्ति एक ही ग्रेनाइट चट्टान को तराशकर बनाई गई है।',
    },
    relatedArticleSlug: 'famous-monuments-of-india',
  },

  // ================= INDIAN FOOD QUIZ (6 questions) =================
  {
    id: 'food-1',
    mode: 'indian-food',
    category: 'food',
    motif: 'masala-dosa',
    image: '/src/assets/images/food_masala_dosa_1795925511083.jpg',
    imageAlt: {
      en: 'Crispy golden Masala Dosa on a banana leaf accompanied by coconut chutney and sambar',
      hi: 'केले के पत्ते पर नारियल चटनी और सांभर के साथ क्रिस्पी मसाला डोसा',
    },
    metaLabel: { en: 'South Indian Heritage', hi: 'दक्षिण भारतीय व्यंजन' },
    prompt: {
      en: 'Which famous fermented rice-and-lentil crepe stuffed with spiced potatoes has strong historical roots in Udupi, Karnataka?',
      hi: 'चावल और उड़द दाल के किण्वित घोल से बनने वाला और मसालेदार आलू से भरा यह प्रसिद्ध व्यंजन कर्नाटक के उडुपी से जुड़ा है—इसे पहचानें।',
    },
    options: {
      en: ['Appam', 'Masala Dosa', 'Pesarattu', 'Rava Idli'],
      hi: ['अप्पम', 'मसाला डोसा', 'पेसरट्टू', 'रवा इडली'],
    },
    correctIndex: 1,
    explanation: {
      en: 'While plain dosa dates back centuries in South Indian culinary texts, the crisp spiced-potato Masala Dosa rose to nationwide fame through Udupi restaurants of coastal Karnataka.',
      hi: 'सादा डोसा सदियों से दक्षिण भारत का हिस्सा रहा है, लेकिन मसालेदार आलू भराव वाले क्रिस्पी मसाला डोसा को तटीय कर्नाटक के उडुपी भोजनालयों से देशव्यापी लोकप्रियता मिली।',
    },
    factHighlight: {
      en: 'State of Origin: Karnataka (Udupi) · Served with: Sambar & Coconut Chutney',
      hi: 'मूल राज्य: कर्नाटक (उडुपी) · संगत: सांभर एवं नारियल चटनी',
    },
    relatedArticleSlug: 'regional-cuisines-of-india',
  },
  {
    id: 'food-2',
    mode: 'indian-food',
    category: 'food',
    motif: 'biryani',
    image: '/src/assets/images/food_hyderabadi_biryani_1795925512561.jpg',
    imageAlt: {
      en: 'Saffron basmati rice dish with herbs and spices in a traditional hammered copper handi',
      hi: 'पारंपरिक तांबे की हांडी में केसर और मसालों से सजी सुगंधित बिरयानी',
    },
    metaLabel: { en: 'Deccan Royal Kitchen', hi: 'दक्कन का शाही व्यंजन' },
    prompt: {
      en: 'Slow-cooked in a sealed clay or copper pot ("dum pukht") with saffron, mint, and basmati rice, identify this signature dish of Telangana.',
      hi: 'केसर, पुदीना और बासमती चावल के साथ सीलबंद हांडी में धीमी आंच (दम पुख्त) पर पकाया जाने वाला तेलंगाना का यह प्रसिद्ध व्यंजन कौन-सा है?',
    },
    options: {
      en: ['Tehri', 'Hyderabadi Dum Biryani', 'Bisi Bele Bath', 'Pulihora'],
      hi: ['तहरी', 'हैदराबादी दम बिरयानी', 'बिसी बेले बाथ', 'पुलिहोरा'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Developed in the kitchens of the Asaf Jahi Nizams of Hyderabad, Hyderabadi Dum Biryani blends Deccan spices with aromatic basmati rice sealed with dough to trap steam.',
      hi: 'हैदराबाद के आसफ जाही निज़ामों की रसोई में विकसित हैदराबादी दम बिरयानी में दक्कनी मसालों और सुगंधित बासमती चावल को आटे की सील लगाकर भाप में पकाया जाता है।',
    },
    factHighlight: {
      en: 'State of Origin: Telangana · Technique: Kacchi or Pakki Dum',
      hi: 'मूल राज्य: तेलंगाना · तकनीक: कच्ची या पक्की दम विधि',
    },
    relatedArticleSlug: 'regional-cuisines-of-india',
  },
  {
    id: 'food-3',
    mode: 'indian-food',
    category: 'food',
    motif: 'food-litti',
    metaLabel: { en: 'Eastern Gangetic Plain', hi: 'पूर्वी गंगा मैदान' },
    clue: {
      en: 'Whole-wheat dough balls stuffed with roasted chickpea flour (sattu), baked over coal or cow-dung cakes and served with mashed smoked eggplant.',
      hi: 'सत्तू से भरे गेहूं के आटे के गोले, जिन्हें आग पर सेककर भुने बैंगन व आलू के चोखे के साथ परोसा जाता है।',
    },
    prompt: {
      en: 'Name this iconic rustic dish strongly associated with Bihar and Jharkhand.',
      hi: 'बिहार और झारखंड से जुड़े इस पारंपरिक व्यंजन का नाम बताएं।',
    },
    options: {
      en: ['Dal Baati', 'Litti Chokha', 'Pakhala Bhata', 'Chhena Poda'],
      hi: ['दाल बाटी', 'लिट्टी चोखा', 'पखाला भात', 'छेना पोड़ा'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Litti Chokha is prized across Bihar and Jharkhand for its nutrition and long shelf life—historically favored by travelers and farmers for being filling and portable.',
      hi: 'लिट्टी चोखा बिहार और झारखंड में अपने पोषण और स्वाद के लिए लोकप्रिय है—ऐतिहासिक रूप से यह यात्रियों और किसानों का ऊर्जावान भोजन रहा है।',
    },
    factHighlight: {
      en: 'States of Origin: Bihar & Jharkhand · Key Ingredient: Roasted Sattu',
      hi: 'मूल राज्य: बिहार एवं झारखंड · मुख्य सामग्री: भुना चना सत्तू',
    },
    relatedArticleSlug: 'regional-cuisines-of-india',
  },
  {
    id: 'food-4',
    mode: 'indian-food',
    category: 'food',
    motif: 'food-dhokla',
    metaLabel: { en: 'Western India · Farsan', hi: 'पश्चिम भारत · फरसाण' },
    clue: {
      en: 'Light, spongy steamed squares made from fermented rice and split chickpeas, tempered with mustard seeds, curry leaves, and green chillies.',
      hi: 'किण्वित चावल व चना दाल से भाप में पकाया गया स्पंजी व्यंजन, जिस पर राई, करी पत्ता और हरी मिर्च का तड़का लगाया जाता है।',
    },
    prompt: {
      en: 'Which savory steamed snack is a staple of Gujarat?',
      hi: 'भाप में पकाया जाने वाला यह प्रसिद्ध नमकीन व्यंजन किस राज्य का प्रमुख हिस्सा है?',
    },
    options: {
      en: ['Khaman Dhokla (Gujarat)', 'Misal Pav (Maharashtra)', 'Poha Jalebi (Madhya Pradesh)', 'Ghevar (Rajasthan)'],
      hi: ['खमण ढोकला (गुजरात)', 'मिसल पाव (महाराष्ट्र)', 'पोहा जलेबी (मध्य प्रदेश)', 'घेवर (राजस्थान)'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Dhokla (and its yellow gram-flour cousin Khaman) comes from Gujarat, offering a healthy, oil-light steamed snack balanced with sweet, tangy, and spicy tempering.',
      hi: 'ढोकला (और बेसन से बनने वाला खमण) गुजरात का प्रसिद्ध स्वास्थ्यवर्धक स्नैक है, जो खट्टे, मीठे और हल्के तीखे तड़के का संतुलित संगम है।',
    },
    factHighlight: {
      en: 'State of Origin: Gujarat · Cooking Method: Steaming & Tempering',
      hi: 'मूल राज्य: गुजरात · विधि: भाप में पकाना एवं तड़का',
    },
    relatedArticleSlug: 'regional-cuisines-of-india',
  },
  {
    id: 'food-5',
    mode: 'indian-food',
    category: 'food',
    motif: 'food-rogan',
    metaLabel: { en: 'Kashmir Valley', hi: 'कश्मीर घाटी' },
    clue: {
      en: 'An aromatic crimson curry colored naturally by Kashmiri red chillies and alkanet root (ratan jot), flavored with fennel and dry ginger.',
      hi: 'कश्मीरी लाल मिर्च और रतन जोत से प्राकृतिक लाल रंग तथा सौंफ व सोंठ की खुशबू वाली पारंपरिक करी।',
    },
    prompt: {
      en: 'Identify this signature dish of Kashmiri Wazwan cuisine.',
      hi: 'कश्मीरी वाज़वान परंपरा के इस प्रसिद्ध व्यंजन को पहचानें।',
    },
    options: {
      en: ['Laal Maas', 'Rogan Josh', 'Chettinad Curry', 'Vindaloo'],
      hi: ['लाल मांस', 'रोगन जोश', 'चेट्टीनाड करी', 'विंडालू'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Rogan Josh is a cornerstone of Kashmir’s celebratory Wazwan feast. Despite its deep red hue from Kashmiri chillies, it is prized for warmth and aroma rather than extreme heat.',
      hi: 'रोगन जोश कश्मीरी वाज़वान दावत का प्रमुख व्यंजन है। कश्मीरी मिर्च से मिलने वाले गहरे लाल रंग के बावजूद यह अत्यधिक तीखेपन के बजाय अपनी सुगंध के लिए जाना जाता है।',
    },
    factHighlight: {
      en: 'Region of Origin: Jammu & Kashmir · Spice Hero: Kashmiri Chilli & Saunf',
      hi: 'मूल क्षेत्र: जम्मू एवं कश्मीर · प्रमुख मसाला: कश्मीरी मिर्च एवं सौंफ',
    },
    relatedArticleSlug: 'regional-cuisines-of-india',
  },
  {
    id: 'food-6',
    mode: 'indian-food',
    category: 'food',
    motif: 'food-mishti',
    metaLabel: { en: 'Eastern Sweets Heritage', hi: 'पूर्वी मिठाई विरासत' },
    clue: {
      en: 'Caramelized sweet fermented yogurt traditionally set in earthen clay pots (matkas) that absorb excess moisture for a velvety texture.',
      hi: 'मिट्टी के कुल्हड़ में जमाया जाने वाला कैरामलाइज्ड मीठा दही, जिसकी सोंधी खुशबू मिट्टी के बर्तन से आती है।',
    },
    prompt: {
      en: 'Which beloved dessert hails from West Bengal?',
      hi: 'पश्चिम बंगाल की इस प्रसिद्ध मिठाई का नाम क्या है?',
    },
    options: {
      en: ['Mysore Pak', 'Mishti Doi', 'Puran Poli', 'Bebinca'],
      hi: ['मैसूर पाक', 'मिष्टी दोई', 'पूरन पोली', 'बेबिन्का'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Mishti Doi is made by reducing milk with palm jaggery (nolen gur) or caramelized sugar and culturing it inside unglazed terracotta pots across West Bengal.',
      hi: 'मिष्टी दोई दूध को खजूर के गुड़ (नोलेन गुड़) या कैरामल चीनी के साथ पकाकर मिट्टी के बर्तन में जमाया जाता है, जो पश्चिम बंगाल की पहचान है।',
    },
    factHighlight: {
      en: 'State of Origin: West Bengal · Key Vessel: Unglazed Terracotta Pot',
      hi: 'मूल राज्य: पश्चिम बंगाल · पारंपरिक बर्तन: मिट्टी का कुल्हड़',
    },
    relatedArticleSlug: 'regional-cuisines-of-india',
  },
];
