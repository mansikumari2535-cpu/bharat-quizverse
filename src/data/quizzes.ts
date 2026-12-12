import type { QuizModeMeta } from '../types/bharat';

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
    image: '/src/assets/images/india_gk_heritage_1797079774812.jpg',
    imageAlt: {
      en: 'India Gate monument framed by vibrant marigold flowers at sunrise',
      hi: 'सूर्योदय के समय रंगीन गेंदे के फूलों के साथ इंडिया गेट का दृश्य',
    },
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
    image: '/src/assets/images/indian_states_rajasthan_1797079775870.jpg',
    imageAlt: {
      en: 'Amer Fort in Jaipur reflecting in Maota Lake beneath Aravalli hills',
      hi: 'जयपुर में अरावली की पहाड़ियों के बीच मावठा झील में आमेर किले का प्रतिबिंब',
    },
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
  {
    id: 'indian-culture',
    title: {
      en: 'Indian Culture Quiz',
      hi: 'भारतीय संस्कृति क्विज़',
    },
    shortTitle: {
      en: 'Indian Culture',
      hi: 'भारतीय संस्कृति',
    },
    description: {
      en: 'Explore classical dances, Hindustani and Carnatic music, GI-tagged handlooms, aesthetics, and UNESCO living traditions.',
      hi: 'शास्त्रीय नृत्य, हिंदुस्तानी एवं कर्नाटक संगीत, हथकरघा शिल्प, नवरस और यूनेस्को सांस्कृतिक विरासत पर अपना ज्ञान परखें।',
    },
    seoTitle: {
      en: 'Indian Culture & Classical Arts Quiz – Bharat QuizVerse',
      hi: 'भारतीय संस्कृति और शास्त्रीय कला क्विज़ – भारत क्विज़वर्स',
    },
    seoDescription: {
      en: 'Play our leveled Indian Culture quiz on Bharatanatyam, Patan Patola, Carnatic music, Navarasa, and UNESCO heritage in English and Hindi.',
      hi: 'भरतनाट्यम, पाटण पाटोला, कर्नाटक संगीत, नवरस और यूनेस्को विरासत पर स्तरवार भारतीय संस्कृति क्विज़ खेलें।',
    },
    motif: 'gk-dance',
    image: '/src/assets/images/indian_culture_dance_1797079776595.jpg',
    imageAlt: {
      en: 'Classical Indian dance silk costume and ceremonial brass lamp on stage',
      hi: 'मंच पर पारंपरिक रेशमी वस्त्र और पीतल के दीप के साथ शास्त्रीय भारतीय नृत्य',
    },
  },
];
