// Lightweight article index derived from articlesPart1/2 so Home, Hub, Quiz & Footer avoid bundling 238 KB of full article bodies.
import type { ArticleCategory, KnowledgeArticleSummary, LocalizedText } from "../types/bharat";

export const ARTICLE_CATEGORIES: Array<{
  id: ArticleCategory;
  label: LocalizedText;
  description: LocalizedText;
}> = [
  {
    "id": "states",
    "label": {
      "en": "States & Capitals",
      "hi": "राज्य एवं राजधानियां"
    },
    "description": {
      "en": "Administrative geography, state capitals, and regional identities across India’s 28 states and 8 union territories.",
      "hi": "भारत के 28 राज्यों और 8 केंद्र शासित प्रदेशों का प्रशासनिक भूगोल, राजधानियां और क्षेत्रीय पहचान।"
    }
  },
  {
    "id": "monuments",
    "label": {
      "en": "Famous Monuments",
      "hi": "प्रसिद्ध स्मारक"
    },
    "description": {
      "en": "Architectural history of India’s temples, forts, stepwells, caves, and UNESCO World Heritage sites.",
      "hi": "भारत के मंदिरों, किलों, बावड़ियों, गुफाओं और यूनेस्को विश्व धरोहर स्थलों का स्थापत्य इतिहास।"
    }
  },
  {
    "id": "festivals",
    "label": {
      "en": "Indian Festivals",
      "hi": "भारतीय त्योहार"
    },
    "description": {
      "en": "Harvest celebrations, seasonal calendars, and cultural festivals observed across every region of India.",
      "hi": "भारत के हर क्षेत्र में मनाए जाने वाले फसल उत्सव, ऋतु पर्व और सांस्कृतिक त्योहार।"
    }
  },
  {
    "id": "culture",
    "label": {
      "en": "Culture & Traditions",
      "hi": "संस्कृति एवं परंपराएं"
    },
    "description": {
      "en": "Classical dances, Hindustani and Carnatic music traditions, handloom textiles, and living folk arts.",
      "hi": "शास्त्रीय नृत्य, हिंदुस्तानी एवं कर्नाटक संगीत, हथकरघा वस्त्र और जीवंत लोक कलाएं।"
    }
  },
  {
    "id": "geography",
    "label": {
      "en": "Indian Geography",
      "hi": "भारत का भूगोल"
    },
    "description": {
      "en": "Physiographic divisions from the Himalayan ranges and Gangetic plains to the Deccan plateau and coastal ghats.",
      "hi": "हिमालय पर्वत श्रृंखला और गंगा के मैदान से दक्कन पठार और तटीय घाटों तक भौगोलिक विभाजन।"
    }
  },
  {
    "id": "history",
    "label": {
      "en": "Indian History & Civics",
      "hi": "भारतीय इतिहास एवं संविधान"
    },
    "description": {
      "en": "Major civilizational milestones from Harappan urbanism and classical empires to the Constitution and ISRO.",
      "hi": "हड़प्पा सभ्यता और प्राचीन साम्राज्यों से लेकर भारतीय संविधान और इसरो तक के प्रमुख मोड़।"
    }
  },
  {
    "id": "food",
    "label": {
      "en": "Regional Foods",
      "hi": "क्षेत्रीय व्यंजन"
    },
    "description": {
      "en": "Culinary traditions shaped by climate, harvests, spices, and local cooking vessels across Indian states.",
      "hi": "जलवायु, फसलों, मसालों और पारंपरिक बर्तनों से बनी विभिन्न भारतीय राज्यों की पाक परंपराएं।"
    }
  }
];

export const KNOWLEDGE_ARTICLE_SUMMARIES: KnowledgeArticleSummary[] = [
  {
    "slug": "indian-states-and-capitals",
    "category": "states",
    "level": "beginner",
    "categoryLabel": {
      "en": "States & Capitals",
      "hi": "राज्य एवं राजधानियां"
    },
    "publishedDate": "2026-11-10",
    "readMinutes": 14,
    "image": "/src/assets/images/indian_states_rajasthan_1797079775870.jpg",
    "motif": "state-rajasthan",
    "imageAlt": {
      "en": "Amer Fort in Rajasthan overlooking Maota Lake representing India’s regional heritage",
      "hi": "मावठा झील के किनारे स्थित राजस्थान का आमेर किला जो भारत की क्षेत्रीय विरासत दर्शाता है"
    },
    "seoTitle": {
      "en": "28 Indian States & 8 UTs Capitals Study Guide | Bharat QuizVerse",
      "hi": "28 भारतीय राज्य व 8 UT राजधानियां अध्ययन गाइड | Bharat QuizVerse"
    },
    "seoDescription": {
      "en": "Complete guide to all 28 Indian states and 8 union territories, their capitals, dual seasonal capitals, and regional groupings in English & Hindi.",
      "hi": "भारत के सभी 28 राज्यों और 8 केंद्र शासित प्रदेशों, उनकी राजधानियों, मौसमी राजधानियों, पुनर्गठन इतिहास और क्षेत्रीय समूहों की संपूर्ण द्विभाषी मार्गदर्शिका।"
    },
    "title": {
      "en": "All 28 States, 8 Union Territories, and Their Capitals: Complete Regional Guide",
      "hi": "भारत के सभी 28 राज्य, 8 केंद्र शासित प्रदेश और राजधानियां: संपूर्ण क्षेत्रीय मार्गदर्शिका"
    },
    "subtitle": {
      "en": "How India’s federal map evolved and how to master every state capital, shared capital, and union territory by geographic zone.",
      "hi": "भारत के संघीय मानचित्र का विकास कैसे हुआ और भौगोलिक क्षेत्रों के आधार पर हर राज्य व केंद्र शासित प्रदेश की राजधानी आसानी से कैसे याद रखें।"
    },
    "intro": {
      "en": "India is a sovereign federal union governed under the Constitution as 28 States and 8 Union Territories, spanning everything from glaciated Himalayan borderlands to tropical coral atolls. Rather than memorizing 36 isolated names, grouping them into six geographic zones—alongside the historical logic of linguistic reorganization, shared capitals, and dual seasonal seats of government—turns India’s political map into a vivid, memorable story of rivers, mountain passes, coastlines, and living heritage.",
      "hi": "संविधान के अंतर्गत भारत 28 राज्यों और 8 केंद्र शासित प्रदेशों का एक संप्रभु संघीय गणराज्य है, जिसका विस्तार बर्फीली हिमालयी सीमाओं से लेकर उष्णकटिबंधीय प्रवाल द्वीपों तक है। 36 नामों को अलग-अलग रटने के बजाय उन्हें छह भौगोलिक क्षेत्रों, भाषाई पुनर्गठन के इतिहास, साझा राजधानियों और मौसमी प्रशासनिक केंद्रों के क्रम में समझने से भारत का पूरा राजनीतिक मानचित्र नदियों, दर्रों, तटरेखाओं और जीवंत संस्कृति की स्पष्ट कहानी बन जाता है।"
    },
    "relatedQuizMode": "guess-state",
    "relatedArticleSlugs": [
      "geography-of-india",
      "famous-monuments-of-india"
    ],
    "sectionCount": 5
  },
  {
    "slug": "famous-monuments-of-india",
    "category": "monuments",
    "level": "intermediate",
    "categoryLabel": {
      "en": "Famous Monuments",
      "hi": "प्रसिद्ध स्मारक"
    },
    "publishedDate": "2026-11-12",
    "readMinutes": 13,
    "image": "/src/assets/images/monument_taj_mahal_1795925510297.jpg",
    "imageAlt": {
      "en": "Taj Mahal marble mausoleum and garden reflecting pool in Agra",
      "hi": "आगरा में ताजमहल का संगमरमर मकबरा और प्रतिबिंब कुंड"
    },
    "motif": "taj-mahal",
    "seoTitle": {
      "en": "Famous Monuments of India Study Guide | Bharat QuizVerse",
      "hi": "भारत के प्रसिद्ध स्मारक व विरासत अध्ययन गाइड | Bharat QuizVerse"
    },
    "seoDescription": {
      "en": "Explore India’s iconic monuments: Ajanta-Ellora, Konark Sun Temple, Brihadisvara, Hampi, Hawa Mahal, Qutub Minar, Rani ki Vav, and Taj Mahal.",
      "hi": "अजंता-एलोरा, कोणार्क सूर्य मंदिर, बृहदीश्वर, हम्पी, हवा महल, कुतुब मीनार, रानी की वाव और ताजमहल सहित भारत के प्रमुख स्मारकों की संपूर्ण स्थापत्य मार्गदर्शिका।"
    },
    "title": {
      "en": "Architectural Wonders of India: Monuments Across Dynasties and Eras",
      "hi": "भारत के स्थापत्य चमत्कार: विभिन्न राजवंशों और युगों के प्रसिद्ध स्मारक"
    },
    "subtitle": {
      "en": "From rock-cut Buddhist sanctuaries and Chola granite temples to Rajput wind palaces, stepwells, and Mughal marble geometry.",
      "hi": "शैलकृत बौद्ध विहारों और चोल ग्रेनाइट मंदिरों से लेकर राजपूत हवा महल, बावड़ियों और मुगल संगमरमर वास्तुकला तक का संपूर्ण परिचय।"
    },
    "intro": {
      "en": "India’s built heritage spans more than two millennia of stone, brick, sandstone, lime-plaster, and marble engineering. Every iconic monument tells a practical story about how master guilds responded to local geology, fierce summer heat, monsoon drainage, sacred geometry, and royal patronage—producing over 40 UNESCO World Heritage sites celebrated worldwide for both artistry and durability.",
      "hi": "भारत की स्थापत्य विरासत दो सहस्राब्दियों से अधिक की पाषाण, ईंट, बलुआ पत्थर, चूना-सुर्खी और संगमरमर अभियांत्रिकी का जीवंत प्रमाण है। प्रत्येक प्रसिद्ध स्मारक यह दर्शाता है कि प्राचीन शिल्पियों ने स्थानीय भूविज्ञान, भीषण ग्रीष्म, मानसूनी जल निकासी, ज्यामिति और राज्याश्रय का समन्वय कैसे किया—जिससे भारत में 40 से अधिक यूनेस्को विश्व धरोहर स्थल निर्मित हुए।"
    },
    "relatedQuizMode": "guess-monument",
    "relatedArticleSlugs": [
      "milestones-of-indian-history",
      "indian-states-and-capitals"
    ],
    "sectionCount": 4
  },
  {
    "slug": "major-indian-festivals",
    "category": "festivals",
    "level": "beginner",
    "categoryLabel": {
      "en": "Indian Festivals",
      "hi": "भारतीय त्योहार"
    },
    "publishedDate": "2026-11-14",
    "readMinutes": 12,
    "image": "/src/assets/images/holi_festival_colors_1798475789468.jpg",
    "motif": "gk-heritage",
    "imageAlt": {
      "en": "Vibrant crimson, turmeric, and emerald Holi gulal bowls arranged on marigold petals",
      "hi": "गेंदे की पंखुड़ियों के साथ सजे होली के लाल, पीले और हरे रंगों के गुलाल कटोरे"
    },
    "seoTitle": {
      "en": "Major Festivals of India Study Guide | Bharat QuizVerse",
      "hi": "भारत के प्रमुख त्योहार व पंचांग अध्ययन गाइड | Bharat QuizVerse"
    },
    "seoDescription": {
      "en": "Guide to major Indian festivals: Makar Sankranti, Pongal, Lohri, Bihu, Holi, Ugadi, Onam, Durga Puja, Navratri, Diwali, Eid, Gurpurab, and Hornbill.",
      "hi": "मकर संक्रांति, पोंगल, लोहड़ी, बिहू, होली, उगादि, ओणम, दुर्गा पूजा, नवरात्रि, दिवाली, ईद, गुरुपुरब और हॉर्नबिल महोत्सव सहित भारत के त्योहारों का विवरण।"
    },
    "title": {
      "en": "Festivals of India: Harvest Cycles, Astronomical Calendars, and Shared Joy",
      "hi": "भारत के प्रमुख त्योहार: फसल चक्र, खगोलीय पंचांग और सामूहिक उल्लास"
    },
    "subtitle": {
      "en": "How solar transitions, monsoon harvests, regional New Years, and pluralistic traditions shape India’s year-round festive calendar.",
      "hi": "सौर संक्रांति, मानसूनी फसल कटाई, क्षेत्रीय नववर्ष और विविध सांस्कृतिक परंपराएं किस प्रकार पूरे वर्ष भारत के उत्सव पंचांग को जीवंत रखती हैं।"
    },
    "intro": {
      "en": "Indian festivals follow a finely tuned dialogue between astronomy, agriculture, regional poetry, and shared community warmth. While lunisolar and lunar calendars determine the shifting annual dates of Holi, Diwali, Onam, and Eid, solar transitions anchor harvest milestones like Makar Sankranti, Pongal, and Baisakhi—turning India’s calendar into a living mirror of the seasons across every plateau, coast, and valley.",
      "hi": "भारतीय त्योहार खगोल विज्ञान, कृषि चक्र, लोक साहित्य और सामूहिक बंधुत्व के गहरे समन्वय से जुड़े हैं। जहाँ चंद्र-सौर और चंद्र पंचांग होली, दिवाली, ओणम और ईद जैसी तिथियों का निर्धारण करते हैं, वहीं सौर संक्रांति मकर संक्रांति, पोंगल और बैसाखी जैसे फसल उत्सवों को तय करती है—जिससे पूरा भारतीय कैलेंडर ऋतु परिवर्तन का जीवंत दर्पण बन जाता है।"
    },
    "relatedQuizMode": "indian-culture",
    "relatedArticleSlugs": [
      "indian-culture-and-traditions",
      "regional-cuisines-of-india"
    ],
    "sectionCount": 3
  },
  {
    "slug": "indian-culture-and-traditions",
    "category": "culture",
    "level": "intermediate",
    "categoryLabel": {
      "en": "Culture & Traditions",
      "hi": "संस्कृति एवं परंपराएं"
    },
    "publishedDate": "2026-11-16",
    "readMinutes": 14,
    "image": "/src/assets/images/indian_culture_dance_1797079776595.jpg",
    "motif": "gk-dance",
    "imageAlt": {
      "en": "Classical Indian performing arts costume and ceremonial brass lamp on stage",
      "hi": "मंच पर भारतीय शास्त्रीय नृत्य वेशभूषा और पारंपरिक पीतल का दीप"
    },
    "seoTitle": {
      "en": "Indian Culture, Dances & Crafts Study Guide | Bharat QuizVerse",
      "hi": "भारतीय संस्कृति, नृत्य व शिल्प अध्ययन गाइड | Bharat QuizVerse"
    },
    "seoDescription": {
      "en": "Complete bilingual guide to India’s 8 classical dances, Hindustani and Carnatic music, GI-tagged handlooms, folk painting schools, and classical languages.",
      "hi": "भारत के 8 शास्त्रीय नृत्यों, हिंदुस्तानी व कर्नाटक संगीत, GI-टैग हथकरघा वस्त्रों, लोक चित्रकला और शास्त्रीय भाषाओं की संपूर्ण मार्गदर्शिका।"
    },
    "title": {
      "en": "Living Traditions of India: Classical Dances, Music, Textiles, and Languages",
      "hi": "भारत की जीवंत परंपराएं: शास्त्रीय नृत्य, संगीत, हथकरघा और भाषाई विरासत"
    },
    "subtitle": {
      "en": "Tracing the Natyashastra roots of Indian performing arts alongside classical music lineages, GI weaves, and regional folk painting.",
      "hi": "नाट्यशास्त्र से जुड़ी भारतीय प्रदर्शन कलाओं के साथ हिंदुस्तानी-कर्नाटक संगीत, हथकरघा बुनाई और लोक चित्रकला की विस्तृत यात्रा।"
    },
    "intro": {
      "en": "Indian culture endures with remarkable vitality because scholarly theory and village craftsmanship continually nourish one another. Whether admiring the mathematical footwork and subtle eye movements of a classical temple dance, watching a master weaver align silk threads on a double-ikat loom in Gujarat, or examining a natural-pigment Mithila painting on a mud wall in Bihar, every living art form preserves centuries of regional poetry, philosophy, and community memory.",
      "hi": "भारतीय संस्कृति इसलिए निरंतर जीवंत बनी हुई है क्योंकि यहां शास्त्रीय सिद्धांत और ग्रामीण शिल्प कला सदैव एक-दूसरे को पोषित करते रहे हैं। चाहे मंदिर नृत्य का सटीक पदसंचालन और सूक्ष्म नेत्र अभिनय हो, गुजरात के हथकरघे पर डबल-इकत रेशम की बुनाई हो, या बिहार की दीवारों पर प्राकृतिक रंगों से बनी मधुबनी चित्रकला—हर कला रूप सदियों की काव्य परंपरा, दर्शन और सामुदायिक स्मृति को संजोए हुए है।"
    },
    "relatedQuizMode": "indian-culture",
    "relatedArticleSlugs": [
      "major-indian-festivals",
      "famous-monuments-of-india"
    ],
    "sectionCount": 3
  },
  {
    "slug": "geography-of-india",
    "category": "geography",
    "level": "intermediate",
    "categoryLabel": {
      "en": "Indian Geography",
      "hi": "भारत का भूगोल"
    },
    "publishedDate": "2026-11-18",
    "readMinutes": 13,
    "image": "/src/assets/images/indian_geography_backwaters_1797079774881.jpg",
    "motif": "gk-rivers",
    "imageAlt": {
      "en": "Emerald backwaters, rivers, and coastal palms representing Indian geography",
      "hi": "भारत के भूगोल को दर्शाते हरे-भरे बैकवाटर, नदियां और तटीय क्षेत्र"
    },
    "seoTitle": {
      "en": "Geography of India Study Guide | Bharat QuizVerse",
      "hi": "भारत का भूगोल अध्ययन गाइड | Bharat QuizVerse"
    },
    "seoDescription": {
      "en": "Study India’s six physiographic divisions, Himalayan and Peninsular rivers, Western & Eastern Ghats, mountain passes, Tropic of Cancer, and islands.",
      "hi": "भारत के छह भौतिक विभागों, हिमालयी व प्रायद्वीपीय नदियों, पश्चिमी व पूर्वी घाट, पर्वतीय दर्रों, कर्क रेखा के 8 राज्यों और द्वीप समूहों का संपूर्ण विवरण।"
    },
    "title": {
      "en": "From the Himalayas to the Indian Ocean: Complete Geography of India",
      "hi": "हिमालय से हिंद महासागर तक: भारत के भूगोल का संपूर्ण अध्ययन"
    },
    "subtitle": {
      "en": "Six physiographic zones, contrasting perennial and monsoon river basins, and the winds that govern life across the subcontinent.",
      "hi": "छह प्रमुख भौतिक विभाग, बारहमासी व मानसूनी नदी तंत्र, और भारतीय मानसून प्रणाली की संपूर्ण व्याख्या।"
    },
    "intro": {
      "en": "Covering 3.287 million square kilometers—about 2.4% of Earth’s land area—India is the seventh-largest country in the world, stretching between latitudes 8°4′ N and 37°6′ N and longitudes 68°7′ E and 97°25′ E. Within one remarkable landmass lie towering glaciated Himalayan ridges, the world’s largest alluvial river plain, ancient volcanic plateaus, wind-carved desert dunes, lush tropical rainforests, and sunlit coral-ringed archipelagos.",
      "hi": "32.87 लाख वर्ग किलोमीटर क्षेत्रफल (पृथ्वी के कुल भूभाग का लगभग 2.4%) में फैला भारत विश्व का सातवां सबसे बड़ा देश है, जो 8°4′ उत्तरी से 37°6′ उत्तरी अक्षांश और 68°7′ पूर्वी से 97°25′ पूर्वी देशांतर तक विस्तृत है। एक ही भूभाग में गगनचुंबी बर्फीली हिमालयी चोटियां, विश्व के सबसे बड़े उपजाऊ जलोढ़ मैदान, प्राचीन ज्वालामुखी पठार, थार मरुस्थल, सदाबहार वर्षा वन और प्रवाल द्वीप समूह समाहित हैं।"
    },
    "relatedQuizMode": "guess-state",
    "relatedArticleSlugs": [
      "indian-states-and-capitals",
      "regional-cuisines-of-india"
    ],
    "sectionCount": 4
  },
  {
    "slug": "milestones-of-indian-history",
    "category": "history",
    "level": "advanced",
    "categoryLabel": {
      "en": "Indian History",
      "hi": "भारतीय इतिहास"
    },
    "publishedDate": "2026-11-20",
    "readMinutes": 14,
    "image": "/src/assets/images/india_gk_heritage_1797079774812.jpg",
    "motif": "gk-constitution",
    "imageAlt": {
      "en": "India Gate memorial at golden sunrise symbolizing India’s historic journey",
      "hi": "भारत की ऐतिहासिक यात्रा का प्रतीक — सूर्योदय के समय इंडिया गेट स्मारक"
    },
    "seoTitle": {
      "en": "Milestones of Indian History Study Guide | Bharat QuizVerse",
      "hi": "भारतीय इतिहास प्रमुख पड़ाव अध्ययन गाइड | Bharat QuizVerse"
    },
    "seoDescription": {
      "en": "Chronological guide to Indian history from the Indus Valley, Mauryan & Gupta empires, and medieval eras to Independence, Constitution, and ISRO.",
      "hi": "सिंधु घाटी सभ्यता, मौर्य व गुप्त युग, मध्यकालीन साम्राज्यों से लेकर स्वतंत्रता संग्राम, भारतीय संविधान और इसरो की उपलब्धियों तक इतिहास का कालक्रम।"
    },
    "title": {
      "en": "Key Turning Points in Indian History: From Harappan Cities to Modern Spaceflight",
      "hi": "भारतीय इतिहास के प्रमुख मोड़: हड़प्पा नगरों से आधुनिक अंतरिक्ष यात्रा तक"
    },
    "subtitle": {
      "en": "A chronological synthesis of Bronze Age urban planning, classical empires, freedom milestones, and constitutional democracy.",
      "hi": "कांस्य युगीन नगर नियोजन, प्राचीन व मध्यकालीन साम्राज्यों, स्वतंत्रता संग्राम और संवैधानिक गणराज्य का सुव्यवस्थित कालक्रम।"
    },
    "intro": {
      "en": "Few civilizations in human history trace an unbroken cultural continuum spanning five millennia. From the grid-planned rainwater reservoirs of Dholavira and tidal dockyards of Lothal to the ethical rock edicts of Ashoka, Nalanda’s international residential university, India’s 1947 independence, and 21st-century landings near the lunar south pole, every era reshaped how society organized cities, science, trade, and democratic governance.",
      "hi": "पांच सहस्राब्दियों की निरंतर सांस्कृतिक धारा वाली सभ्यताएं विश्व इतिहास में विरली हैं। धोलावीरा के वर्षा-जल कुंडों और लोथल के प्राचीन समुद्री गोदीबाड़े से लेकर सम्राट अशोक के अभिलेख, नालंदा विश्वविद्यालय, 1947 की स्वतंत्रता और 21वीं सदी में चंद्रमा के दक्षिणी ध्रुव पर लैंडिंग तक हर युग ने नगर योजना, विज्ञान, व्यापार और लोकतांत्रिक शासन को नया आयाम दिया।"
    },
    "relatedQuizMode": "india-gk",
    "relatedArticleSlugs": [
      "indian-constitution-and-science",
      "famous-monuments-of-india"
    ],
    "sectionCount": 3
  },
  {
    "slug": "regional-cuisines-of-india",
    "category": "food",
    "level": "beginner",
    "categoryLabel": {
      "en": "Regional Foods",
      "hi": "क्षेत्रीय व्यंजन"
    },
    "publishedDate": "2026-11-24",
    "readMinutes": 12,
    "image": "/src/assets/images/indian_spices_thali_1798475791563.jpg",
    "motif": "biryani",
    "imageAlt": {
      "en": "Royal brass Indian thali surrounded by aromatic whole spices, curries, and saffron desserts",
      "hi": "सुगंधित साबुत मसालों, व्यंजनों और मिठाइयों से सजी पारंपरिक पीतल की भारतीय थाली"
    },
    "seoTitle": {
      "en": "Regional Cuisines of India Study Guide | Bharat QuizVerse",
      "hi": "भारत के क्षेत्रीय व्यंजन अध्ययन गाइड | Bharat QuizVerse"
    },
    "seoDescription": {
      "en": "Culinary atlas of India featuring cooking oils, spices, Masala Dosa, Hyderabadi Biryani, Dhokla, Litti Chokha, Rogan Josh, Mishti Doi, and more.",
      "hi": "खाना पकाने के तेल, मसालों, मसाला डोसा, हैदराबादी बिरयानी, ढोकला, लिट्टी चोखा, रोगन जोश, मिष्टी दोई और पूर्वोत्तर के व्यंजनों सहित भारत का संपूर्ण पाक मानचित्र।"
    },
    "title": {
      "en": "A Culinary Atlas of India: Famous Dishes Across Every Region",
      "hi": "भारत का पाक मानचित्र: उत्तर से दक्षिण और पूर्व से पश्चिम तक प्रसिद्ध व्यंजन"
    },
    "subtitle": {
      "en": "How climate, staple grains, cooking fats, and traditional clay or brass vessels shaped India’s diverse food heritage.",
      "hi": "जलवायु, स्थानीय अनाज, खाना पकाने के तेल और पारंपरिक बर्तनों ने किस प्रकार भारत की विविध पाक परंपराओं को जन्म दिया।"
    },
    "intro": {
      "en": "Indian food is never a single homogeneous flavor profile—travel just a hundred kilometers across the subcontinent and the staple grain, tempering oil, spice blend, cooking vessel, and festive sweet shift dramatically. Exploring India’s regional cuisines reveals a fascinating living map connecting monsoon harvests, ancient coastal spice trade routes, Ayurvedic seasonal balance, and family hospitality passed lovingly from kitchen to kitchen.",
      "hi": "भारतीय भोजन कभी एक ही स्वाद के सांचे में बंधा नहीं रहा—देश में हर सौ किलोमीटर की यात्रा पर मुख्य अनाज, तड़के का तेल, मसालों का संयोजन, मिट्टी या पीतल के बर्तन और पारंपरिक मिठाइयां बदल जाती हैं। भारत के क्षेत्रीय व्यंजनों को जानना दरअसल मानसूनी फसलों, प्राचीन तटीय मसाला मार्गों, आयुर्वेदिक ऋतु-संतुलन और पीढ़ी दर पीढ़ी चली आ रही रसोई परंपराओं की जीवंत यात्रा करना है।"
    },
    "relatedQuizMode": "indian-food",
    "relatedArticleSlugs": [
      "major-indian-festivals",
      "geography-of-india"
    ],
    "sectionCount": 3
  },
  {
    "slug": "indian-constitution-and-science",
    "category": "history",
    "level": "advanced",
    "categoryLabel": {
      "en": "Constitution & Science",
      "hi": "संविधान एवं विज्ञान"
    },
    "publishedDate": "2026-11-28",
    "readMinutes": 13,
    "image": "/src/assets/images/republic_day_parade_1798475790340.jpg",
    "motif": "gk-space",
    "imageAlt": {
      "en": "Grand Kartavya Path ceremonial avenue in New Delhi symbolizing India’s democratic Republic",
      "hi": "भारतीय गणराज्य की भव्यता का प्रतीक नई दिल्ली का कर्तव्य पथ समारोह मार्ग"
    },
    "seoTitle": {
      "en": "Constitution, Symbols & ISRO Study Guide | Bharat QuizVerse",
      "hi": "संविधान, राष्ट्रीय प्रतीक व इसरो अध्ययन गाइड | Bharat QuizVerse"
    },
    "seoDescription": {
      "en": "Master India’s Constitutional framework, Preamble ideals, Fundamental Rights, National Symbols, and ISRO missions from Aryabhata to Chandrayaan-3 and Aditya-L1.",
      "hi": "भारतीय संविधान की प्रस्तावना, मौलिक अधिकार, राष्ट्रीय प्रतीकों और आर्यभट्ट से चंद्रयान-3 व आदित्य-L1 तक इसरो के अभियानों की संपूर्ण जानकारी।"
    },
    "title": {
      "en": "The Republic of India: Constitution, National Symbols, and Space Milestones",
      "hi": "भारतीय गणराज्य: संविधान, राष्ट्रीय प्रतीक और अंतरिक्ष विज्ञान की उड़ान"
    },
    "subtitle": {
      "en": "Understanding the pillars of Indian democracy, national emblems, and how ISRO turned frugal engineering into planetary exploration.",
      "hi": "भारतीय लोकतंत्र के संवैधानिक आधार, राष्ट्रीय चिह्नों और इसरो की अंतरिक्ष यात्रा का संपूर्ण अध्ययन।"
    },
    "intro": {
      "en": "Modern India stands proudly on twin foundations: a visionary democratic Constitution crafted over 2 years, 11 months, and 18 days to safeguard liberty and equality for a billion-plus citizens, and a fearless scientific temper that carried India from transporting early sounding-rocket nose cones on bicycles in Thumba to landing gracefully near the uncharted south pole of the Moon.",
      "hi": "आधुनिक भारत दो सशक्त स्तंभों पर खड़ा है: 2 वर्ष, 11 माह और 18 दिनों के गहन विमर्श से रचा गया दूरदर्शी लोकतांत्रिक संविधान जो करोड़ों नागरिकों को स्वतंत्रता और समानता की गारंटी देता है, तथा अदम्य वैज्ञानिक जिज्ञासा—जिसने थुम्बा में साइकिल पर रॉकेट के पुर्जे ले जाने से लेकर चंद्रमा के दक्षिणी ध्रुव पर सफल सॉफ्ट लैंडिंग तक का प्रेरणादायी सफर तय किया।"
    },
    "relatedQuizMode": "india-gk",
    "relatedArticleSlugs": [
      "milestones-of-indian-history",
      "indian-states-and-capitals"
    ],
    "sectionCount": 3
  }
];
