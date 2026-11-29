import type { ArticleCategory, KnowledgeArticle, LocalizedText } from '../types/bharat';

export const ARTICLE_CATEGORIES: Array<{
  id: ArticleCategory;
  label: LocalizedText;
  description: LocalizedText;
}> = [
  {
    id: 'states',
    label: { en: 'States & Capitals', hi: 'राज्य एवं राजधानियां' },
    description: {
      en: 'Administrative geography, state capitals, and regional identities across India’s 28 states and 8 union territories.',
      hi: 'भारत के 28 राज्यों और 8 केंद्र शासित प्रदेशों का प्रशासनिक भूगोल, राजधानियां और क्षेत्रीय पहचान।',
    },
  },
  {
    id: 'monuments',
    label: { en: 'Famous Monuments', hi: 'प्रसिद्ध स्मारक' },
    description: {
      en: 'Architectural history of India’s temples, forts, stepwells, caves, and UNESCO World Heritage sites.',
      hi: 'भारत के मंदिरों, किलों, बावड़ियों, गुफाओं और यूनेस्को विश्व धरोहर स्थलों का स्थापत्य इतिहास।',
    },
  },
  {
    id: 'festivals',
    label: { en: 'Indian Festivals', hi: 'भारतीय त्योहार' },
    description: {
      en: 'Harvest celebrations, seasonal calendars, and cultural festivals observed across every region of India.',
      hi: 'भारत के हर क्षेत्र में मनाए जाने वाले फसल उत्सव, ऋतु पर्व और सांस्कृतिक त्योहार।',
    },
  },
  {
    id: 'culture',
    label: { en: 'Culture & Traditions', hi: 'संस्कृति एवं परंपराएं' },
    description: {
      en: 'Classical dances, Hindustani and Carnatic music traditions, handloom textiles, and living folk arts.',
      hi: 'शास्त्रीय नृत्य, हिंदुस्तानी एवं कर्नाटक संगीत, हथकरघा वस्त्र और जीवंत लोक कलाएं।',
    },
  },
  {
    id: 'geography',
    label: { en: 'Indian Geography', hi: 'भारत का भूगोल' },
    description: {
      en: 'Physiographic divisions from the Himalayan ranges and Gangetic plains to the Deccan plateau and coastal ghats.',
      hi: 'हिमालय पर्वत श्रृंखला और गंगा के मैदान से दक्कन पठार और तटीय घाटों तक भौगोलिक विभाजन।',
    },
  },
  {
    id: 'history',
    label: { en: 'Indian History', hi: 'भारतीय इतिहास' },
    description: {
      en: 'Major civilizational milestones from Harappan urbanism and classical empires to the freedom movement.',
      hi: 'हड़प्पा सभ्यता और प्राचीन साम्राज्यों से लेकर स्वतंत्रता संग्राम तक भारतीय इतिहास के प्रमुख मोड़।',
    },
  },
  {
    id: 'food',
    label: { en: 'Regional Foods', hi: 'क्षेत्रीय व्यंजन' },
    description: {
      en: 'Culinary traditions shaped by climate, harvests, spices, and local cooking vessels across Indian states.',
      hi: 'जलवायु, फसलों, मसालों और पारंपरिक बर्तनों से बनी विभिन्न भारतीय राज्यों की पाक परंपराएं।',
    },
  },
];

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    slug: 'indian-states-and-capitals',
    category: 'states',
    categoryLabel: { en: 'States & Capitals', hi: 'राज्य एवं राजधानियां' },
    publishedDate: '2026-11-10',
    readMinutes: 6,
    motif: 'state-rajasthan',
    imageAlt: {
      en: 'Illustration representing Indian states and regional heritage',
      hi: 'भारतीय राज्यों और क्षेत्रीय विरासत को दर्शाता चित्रण',
    },
    seoTitle: {
      en: 'Indian States, Union Territories & Capitals Guide | Bharat QuizVerse',
      hi: 'भारत के राज्य, केंद्र शासित प्रदेश और राजधानियां | भारत क्विज़वर्स',
    },
    seoDescription: {
      en: 'A structured bilingual guide to India’s 28 states and 8 union territories, their capitals, dual seasonal capitals, and regional groupings.',
      hi: 'भारत के 28 राज्यों और 8 केंद्र शासित प्रदेशों, उनकी राजधानियों और क्षेत्रीय विभाजन की सुव्यवस्थित द्विभाषी मार्गदर्शिका।',
    },
    title: {
      en: 'Indian States, Union Territories, and Their Capitals: A Complete Regional Guide',
      hi: 'भारत के राज्य, केंद्र शासित प्रदेश और उनकी राजधानियां: एक संपूर्ण क्षेत्रीय मार्गदर्शिका',
    },
    subtitle: {
      en: 'How India’s federal map is organized across 28 states and 8 union territories—including shared and seasonal capitals.',
      hi: 'भारत का संघीय मानचित्र 28 राज्यों और 8 केंद्र शासित प्रदेशों में कैसे विभाजित है—साझा और मौसमी राजधानियों सहित।',
    },
    intro: {
      en: 'India is a federal union comprising 28 states and 8 union territories. Understanding state capitals alongside linguistic, historical, and geographic regions makes memorization intuitive rather than rote.',
      hi: 'भारत 28 राज्यों और 8 केंद्र शासित प्रदेशों का एक संघ है। राज्यों की राजधानियों को उनकी भाषाई, ऐतिहासिक और भौगोलिक विशेषताओं के साथ जोड़कर समझना उन्हें याद रखना बेहद आसान बना देता है।',
    },
    keyFacts: {
      en: [
        'India currently has 28 States and 8 Union Territories.',
        'Rajasthan is the largest state by area, while Goa is the smallest.',
        'Chandigarh serves as the shared capital of both Punjab and Haryana.',
        'Several states maintain seasonal or judicial sub-capitals, such as Shimla/Dharamshala in Himachal Pradesh.',
      ],
      hi: [
        'भारत में वर्तमान में 28 राज्य और 8 केंद्र शासित प्रदेश हैं।',
        'क्षेत्रफल की दृष्टि से राजस्थान सबसे बड़ा राज्य और गोवा सबसे छोटा राज्य है।',
        'चंडीगढ़ पंजाब और हरियाणा दोनों राज्यों की साझा राजधानी है।',
        'कई राज्यों की मौसमी या उप-राजधानियां भी हैं, जैसे हिमाचल प्रदेश की शिमला और धर्मशाला।',
      ],
    },
    sections: [
      {
        h2: {
          en: 'Northern and Himalayan States',
          hi: 'उत्तरी और हिमालयी राज्य',
        },
        paragraphs: {
          en: [
            'The northern belt spans snow-fed Himalayan valleys and the fertile Indo-Gangetic plain. Himachal Pradesh operates two capitals: Shimla in summer and Dharamshala in winter, while Uttarakhand uses Dehradun alongside Gairsain as its summer capital.',
          ],
          hi: [
            'उत्तरी क्षेत्र हिमालय की बर्फीली घाटियों से लेकर उपजाऊ सिंधु-गंगा मैदान तक फैला है। हिमाचल प्रदेश की दो राजधानियां हैं—ग्रीष्मकाल में शिमला और शीतकाल में धर्मशाला, जबकि उत्तराखंड की राजधानी देहरादून और ग्रीष्मकालीन राजधानी गैरसैंण है।',
          ],
        },
        subsections: [
          {
            h3: {
              en: 'Key Northern Capitals at a Glance',
              hi: 'प्रमुख उत्तरी राजधानियां एक नज़र में',
            },
            paragraphs: {
              en: [
                'Punjab and Haryana share the planned city of Chandigarh (designed by Le Corbusier). Uttar Pradesh—India’s most populous state—is governed from Lucknow, known historically as the city of Nawabs and classical Kathak patronage.',
              ],
              hi: [
                'पंजाब और हरियाणा की साझा राजधानी चंडीगढ़ एक सुव्यवस्थित आधुनिक शहर है। भारत के सर्वाधिक जनसंख्या वाले राज्य उत्तर प्रदेश की राजधानी लखनऊ है, जो अपनी तहज़ीब और स्थापत्य कला के लिए विख्यात है।',
              ],
            },
          },
        ],
      },
      {
        h2: {
          en: 'Western, Central, and Eastern States',
          hi: 'पश्चिमी, मध्य और पूर्वी राज्य',
        },
        paragraphs: {
          en: [
            'Western and central India include Rajasthan (Jaipur), Gujarat (Gandhinagar), Maharashtra (Mumbai), Madhya Pradesh (Bhopal), and Chhattisgarh (Raipur). In the east, Bihar (Patna), Jharkhand (Ranchi), West Bengal (Kolkata), and Odisha (Bhubaneswar) anchor mineral-rich plateaus and fertile river deltas.',
          ],
          hi: [
            'पश्चिमी और मध्य भारत में राजस्थान (जयपुर), गुजरात (गांधीनगर), महाराष्ट्र (मुंबई), मध्य प्रदेश (भोपाल) और छत्तीसगढ़ (रायपुर) शामिल हैं। पूर्व में बिहार (पटना), झारखंड (रांची), पश्चिम बंगाल (कोलकाता) और ओडिशा (भुवनेश्वर) समृद्ध नदी डेल्टा और खनिज पठारों का प्रतिनिधित्व करते हैं।',
          ],
        },
      },
      {
        h2: {
          en: 'Southern States and the Seven Sisters of the Northeast',
          hi: 'दक्षिणी राज्य और पूर्वोत्तर की सात बहनें',
        },
        paragraphs: {
          en: [
            'Peninsular India comprises Andhra Pradesh (Amaravati), Telangana (Hyderabad), Karnataka (Bengaluru), Kerala (Thiruvananthapuram), and Tamil Nadu (Chennai), alongside coastal Goa (Panaji).',
            'In the Northeast, Sikkim (Gangtok) and the Seven Sister states—Assam (Dispur), Arunachal Pradesh (Itanagar), Meghalaya (Shillong), Manipur (Imphal), Mizoram (Aizawl), Nagaland (Kohima), and Tripura (Agartala)—form one of Asia’s richest ecological and linguistic mosaics.',
          ],
          hi: [
            'प्रायद्वीपीय भारत में आंध्र प्रदेश (अमरावती), तेलंगाना (हैदराबाद), कर्नाटक (बेंगलुरु), केरल (तिरुवनंतपुरम) और तमिलनाडु (चेन्नई) के साथ तटीय गोवा (पणजी) शामिल हैं।',
            'पूर्वोत्तर में सिक्किम (गंगटोक) और "सेवन सिस्टर्स"—असम (दिसपुर), अरुणाचल प्रदेश (ईटानगर), मेघालय (शिलांग), मणिपुर (इंफाल), मिज़ोरम (आइजोल), नागालैंड (कोहिमा) और त्रिपुरा (अगरतला)—जैव-विविधता और सांस्कृतिक समृद्धि के केंद्र हैं।',
          ],
        },
      },
    ],
    relatedQuizMode: 'guess-state',
    relatedArticleSlugs: ['geography-of-india', 'famous-monuments-of-india'],
  },
  {
    slug: 'famous-monuments-of-india',
    category: 'monuments',
    categoryLabel: { en: 'Famous Monuments', hi: 'प्रसिद्ध स्मारक' },
    publishedDate: '2026-11-12',
    readMinutes: 6,
    image: '/src/assets/images/monument_taj_mahal_1795925510297.jpg',
    imageAlt: {
      en: 'Taj Mahal marble mausoleum and garden reflecting pool in Agra',
      hi: 'आगरा में ताजमहल का संगमरमर मकबरा और प्रतिबिंब कुंड',
    },
    motif: 'taj-mahal',
    seoTitle: {
      en: 'Famous Monuments of India & Architectural Heritage | Bharat QuizVerse',
      hi: 'भारत के प्रसिद्ध स्मारक और स्थापत्य विरासत | भारत क्विज़वर्स',
    },
    seoDescription: {
      en: 'Discover the history and architectural engineering of India’s iconic monuments including Taj Mahal, Konark Sun Temple, Hawa Mahal, Ajanta Caves, and Brihadisvara Temple.',
      hi: 'ताजमहल, कोणार्क सूर्य मंदिर, हवा महल, अजंता गुफाओं और बृहदीश्वर मंदिर सहित भारत के प्रमुख स्मारकों का इतिहास और वास्तुकला जानें।',
    },
    title: {
      en: 'Architectural Wonders of India: Monuments Across Dynasties and Eras',
      hi: 'भारत के स्थापत्य चमत्कार: विभिन्न राजवंशों और युगों के प्रसिद्ध स्मारक',
    },
    subtitle: {
      en: 'From rock-cut Buddhist sanctuaries and Chola granite temples to Rajput wind palaces and Mughal marble geometry.',
      hi: 'शैलकृत बौद्ध विहारों और चोल ग्रेनाइट मंदिरों से लेकर राजपूत हवा महल और मुगल संगमरमर वास्तुकला तक।',
    },
    intro: {
      en: 'India’s built heritage spans more than two millennia of stone, brick, marble, and rock-cut engineering. Every monument reflects local geology, climate adaptation, and artistic cross-pollination.',
      hi: 'भारत की स्थापत्य विरासत दो हजार से अधिक वर्षों के पत्थर, ईंट, संगमरमर और चट्टानी शिल्प का प्रमाण है। प्रत्येक स्मारक स्थानीय भूविज्ञान, जलवायु अनुकूलन और कलात्मक कौशल को दर्शाता है।',
    },
    keyFacts: {
      en: [
        'Ajanta Caves preserve mineral-pigment Buddhist murals dating back to the 2nd century BCE.',
        'Brihadisvara Temple (1010 CE) in Thanjavur was built from interlocking granite blocks without mortar.',
        'Konark Sun Temple’s 24 carved wheels serve as functional sundials.',
        'Hawa Mahal’s 953 lattice jharokhas naturally cool the facade using air-pressure science.',
      ],
      hi: [
        'अजंता की गुफाओं में दूसरी सदी ईसा पूर्व तक के खनिज रंगों वाले बौद्ध भित्तिचित्र सुरक्षित हैं।',
        'तंजावुर का बृहदीश्वर मंदिर (1010 ईस्वी) बिना गारे के आपस में जुड़े ग्रेनाइट पत्थरों से निर्मित है।',
        'कोणार्क सूर्य मंदिर के 24 नक्काशीदार पहिये वास्तविक धूपघड़ी का कार्य करते हैं।',
        'हवा महल के 953 झरोखे वायु दबाव के सिद्धांत से भीतर प्राकृतिक शीतलता बनाए रखते हैं।',
      ],
    },
    sections: [
      {
        h2: {
          en: 'Rock-Cut Sanctuaries and Dravidian Stone Mastery',
          hi: 'शैलकृत गुफाएं और द्रविड़ पाषाण वास्तुकला',
        },
        paragraphs: {
          en: [
            'Long before structural domes, artisans carved entire monasteries and prayer halls (chaityas) directly out of living volcanic basalt cliffs in western India. At Ajanta and Ellora in Maharashtra, sculptors worked from ceiling down to floor, leaving zero margin for error.',
          ],
          hi: [
            'गुंबदों के निर्माण से बहुत पहले शिल्पकारों ने पश्चिमी भारत की विशाल बेसाल्ट चट्टानों को ऊपर से नीचे की ओर तराशकर पूरे विहार और चैत्यगृह बनाए। महाराष्ट्र के अजंता और एलोरा इसके अद्वितीय उदाहरण हैं।',
          ],
        },
        subsections: [
          {
            h3: {
              en: 'Chola Granite Architecture and Kalinga Temples',
              hi: 'चोल ग्रेनाइट वास्तुकला और कलिंग मंदिर शैली',
            },
            paragraphs: {
              en: [
                'In Tamil Nadu, Raja Raja Chola I commissioned the Brihadisvara Temple in 1010 CE, crowned by an 80-tonne monolithic capstone. On the eastern coast in Odisha, the 13th-century Konark Sun Temple reimagined an entire sanctuary as Surya’s twelve-paired-wheel stone chariot.',
              ],
              hi: [
                'तमिलनाडु में राजराजा चोल प्रथम द्वारा 1010 ईस्वी में निर्मित बृहदीश्वर मंदिर के शिखर पर लगभग 80 टन का एकल पाषाण स्थापित है। वहीं ओडिशा में 13वीं सदी का कोणार्क सूर्य मंदिर भगवान सूर्य के विशाल पत्थर के रथ के रूप में तराशा गया है।',
              ],
            },
          },
        ],
      },
      {
        h2: {
          en: 'Rajput Forts and Indo-Islamic Symmetry',
          hi: 'राजपूत किले और इंडो-इस्लामिक समरूपता',
        },
        paragraphs: {
          en: [
            'Across Rajasthan, hill forts such as Chittorgarh, Amer, and Jaisalmer combined defensive bastions with rainwater harvesting stepwells. In Jaipur, Maharaja Sawai Pratap Singh erected Hawa Mahal in 1799 to channel cooling desert breezes.',
            'In Agra, the Taj Mahal perfected charbagh garden symmetry and pietra dura floral inlay on luminous Makrana marble, standing today as one of the world’s most studied works of proportion.',
          ],
          hi: [
            'राजस्थान में चित्तौड़गढ़, आमेर और जैसलमेर जैसे पहाड़ी किलों ने सुरक्षा प्राचीरों के साथ वर्षा जल संचयन की बावड़ियों को जोड़ा। जयपुर में 1799 में महाराजा सवाई प्रताप सिंह ने हवा महल बनवाया जो मरुस्थलीय हवाओं को ठंडा कर भीतर प्रवाहित करता था।',
            'आगरा में ताजमहल ने चारबाग उद्यान समरूपता और मकराना संगमरमर पर पिएत्रा ड्यूरा जड़ाऊ कला को चरम उत्कृष्टता तक पहुंचाया।',
          ],
        },
      },
    ],
    relatedQuizMode: 'guess-monument',
    relatedArticleSlugs: ['milestones-of-indian-history', 'indian-states-and-capitals'],
  },
  {
    slug: 'major-indian-festivals',
    category: 'festivals',
    categoryLabel: { en: 'Indian Festivals', hi: 'भारतीय त्योहार' },
    publishedDate: '2026-11-14',
    readMinutes: 5,
    motif: 'gk-heritage',
    imageAlt: {
      en: 'Traditional Indian festival lamp and heritage motif',
      hi: 'पारंपरिक भारतीय उत्सव दीप और सांस्कृतिक प्रतीक',
    },
    seoTitle: {
      en: 'Major Festivals of India: Harvest, Seasons & Traditions | Bharat QuizVerse',
      hi: 'भारत के प्रमुख त्योहार: फसल उत्सव और सांस्कृतिक परंपराएं | भारत क्विज़वर्स',
    },
    seoDescription: {
      en: 'Explore India’s diverse festivals including Makar Sankranti, Pongal, Bihu, Onam, Diwali, Holi, Eid, and Hornbill Festival across regions.',
      hi: 'मकर संक्रांति, पोंगल, बिहू, ओणम, दिवाली, होली, ईद और हॉर्नबिल महोत्सव सहित भारत के प्रमुख त्योहारों के बारे में जानें।',
    },
    title: {
      en: 'Festivals of India: Harvest Cycles, Astronomical Calendars, and Shared Joy',
      hi: 'भारत के प्रमुख त्योहार: फसल चक्र, खगोलीय पंचांग और सामूहिक उल्लास',
    },
    subtitle: {
      en: 'How solar transitions, monsoon harvests, and regional storytelling unite India’s festive calendar.',
      hi: 'सौर संक्रांति, फसल कटाई और क्षेत्रीय लोक कथाएं किस प्रकार भारत के उत्सव पंचांग को एक सूत्र में पिरोती हैं।',
    },
    intro: {
      en: 'Indian festivals follow a rich interplay of lunar and solar calendars. Nearly every season is anchored by community gatherings, seasonal foods, folk music, and gratitude for nature’s abundance.',
      hi: 'भारतीय त्योहार चंद्र और सौर पंचांगों के सुंदर तालमेल पर आधारित हैं। हर ऋतु सामुदायिक मिलन, मौसमी व्यंजनों, लोक संगीत और प्रकृति के प्रति कृतज्ञता के साथ मनाई जाती है।',
    },
    keyFacts: {
      en: [
        'January’s solar transition is celebrated simultaneously as Makar Sankranti, Pongal, Lohri, and Magh Bihu.',
        'Onam in Kerala honors harvest abundance with Vallam Kali snake-boat races and Pookkalam floral carpets.',
        'Nagaland’s Hornbill Festival brings together all major Naga tribes every December.',
      ],
      hi: [
        'जनवरी का सूर्य उत्तरायण एक साथ मकर संक्रांति, पोंगल, लोहड़ी और माघ बिहू के रूप में मनाया जाता है।',
        'केरल का ओणम वल्लम कली नौका दौड़ और पूक्कलम पुष्प रंगोली के साथ फसल समृद्धि का उत्सव है।',
        'नागालैंड का हॉर्नबिल महोत्सव हर दिसंबर में प्रमुख नागा जनजातियों की संस्कृति को एक मंच पर लाता है।',
      ],
    },
    sections: [
      {
        h2: {
          en: 'One Harvest Sky, Many Regional Names',
          hi: 'एक फसल आकाश, अनेक क्षेत्रीय नाम',
        },
        paragraphs: {
          en: [
            'Around mid-January, as the sun enters Makara (Capricorn) and begins its northward journey, farmers across India celebrate the winter harvest. In Tamil Nadu it becomes four-day Pongal, in Punjab bonfires light up Lohri, in Assam communities gather for Magh Bihu feasts, and in Gujarat colorful kites fill the sky for Uttarayan.',
          ],
          hi: [
            'जनवरी के मध्य में जब सूर्य मकर राशि में प्रवेश कर उत्तरायण होता है, तब पूरे भारत में किसान शीतकालीन फसल का उत्सव मनाते हैं। तमिलनाडु में यह चार दिवसीय पोंगल है, पंजाब में लोहड़ी की आग जलती है, असम में माघ बिहू की दावतें होती हैं, और गुजरात में उत्तरायण पर पतंगों से आसमान रंगीन हो जाता है।',
          ],
        },
      },
      {
        h2: {
          en: 'Festivals of Light, Spring, and Regional Heritage',
          hi: 'प्रकाश, वसंत और क्षेत्रीय विरासत के पर्व',
        },
        paragraphs: {
          en: [
            'Autumn brings Durga Puja in West Bengal, Navratri Garba across Gujarat, Dussehra pageants, and Diwali—where clay diyas illuminate homes across faiths and regions. Spring ushers in Holi, Vasant Panchami, Ugadi, Gudi Padwa, and Bohag Bihu.',
            'Alongside these, Eid-ul-Fitr, Gurpurab, Christmas, Buddha Purnima, Mahavir Jayanti, and cultural showcases like Nagaland’s Hornbill Festival reflect India’s pluralistic civic fabric.',
          ],
          hi: [
            'शरद ऋतु में पश्चिम बंगाल की दुर्गा पूजा, गुजरात का नवरात्रि गरबा, दशहरा और दिवाली आती है—जहां मिट्टी के दीये हर घर को आलोकित करते हैं। वसंत में होली, बसंत पंचमी, उगादि, गुड़ी पड़वा और बोहाग बिहू का उल्लास छाया रहता है।',
            'इनके साथ ईद-उल-फितर, गुरुपुरब, क्रिसमस, बुद्ध पूर्णिमा, महावीर जयंती और नागालैंड का हॉर्नबिल महोत्सव भारत की विविधतापूर्ण सांस्कृतिक एकता को दर्शाते हैं।',
          ],
        },
      },
    ],
    relatedQuizMode: 'india-gk',
    relatedArticleSlugs: ['indian-culture-and-traditions', 'regional-cuisines-of-india'],
  },
  {
    slug: 'indian-culture-and-traditions',
    category: 'culture',
    categoryLabel: { en: 'Culture & Traditions', hi: 'संस्कृति एवं परंपराएं' },
    publishedDate: '2026-11-16',
    readMinutes: 6,
    motif: 'gk-dance',
    imageAlt: {
      en: 'Classical Indian performing arts and textile heritage emblem',
      hi: 'भारतीय शास्त्रीय प्रदर्शन कला और वस्त्र विरासत का प्रतीक',
    },
    seoTitle: {
      en: 'Indian Culture, Classical Dances & Craft Traditions | Bharat QuizVerse',
      hi: 'भारतीय संस्कृति, शास्त्रीय नृत्य और शिल्प परंपराएं | भारत क्विज़वर्स',
    },
    seoDescription: {
      en: 'Understand India’s classical dance forms, Hindustani and Carnatic music systems, and GI-tagged handloom weaves across states.',
      hi: 'भारत के शास्त्रीय नृत्यों, हिंदुस्तानी व कर्नाटक संगीत पद्धतियों और विभिन्न राज्यों की हथकरघा परंपराओं को समझें।',
    },
    title: {
      en: 'Living Traditions of India: Classical Dances, Music, and Handloom Heritage',
      hi: 'भारत की जीवंत परंपराएं: शास्त्रीय नृत्य, संगीत और हथकरघा विरासत',
    },
    subtitle: {
      en: 'Tracing the Natyashastra roots of Indian performing arts alongside regional weaving crafts.',
      hi: 'नाट्यशास्त्र से जुड़ी भारतीय प्रदर्शन कलाओं और क्षेत्रीय बुनाई शिल्प की यात्रा।',
    },
    intro: {
      en: 'Indian cultural heritage thrives because classical treatises and village artisans continuously converse with one another. From temple dance stages to handloom pits, living traditions evolve while preserving centuries-old grammar.',
      hi: 'भारतीय सांस्कृतिक विरासत इसलिए जीवंत है क्योंकि शास्त्रीय ग्रंथ और ग्रामीण शिल्पकार निरंतर संवाद में रहे हैं। मंदिर के नृत्य मंचों से लेकर हथकरघे तक, परंपराएं समय के साथ विकसित होते हुए भी अपनी मूल आत्मा को संजोए रखती हैं।',
    },
    keyFacts: {
      en: [
        'Sangeet Natak Akademi recognizes 8 classical dances: Bharatanatyam, Kathak, Kathakali, Kuchipudi, Odissi, Manipuri, Mohiniyattam, and Sattriya.',
        'Indian classical music divides into two major streams: Hindustani (North) and Carnatic (South).',
        'Every region holds signature textiles such as Banarasi silk, Kanjeevaram, Chanderi, Patola, and Muga silk.',
      ],
      hi: [
        'संगीत नाटक अकादमी 8 शास्त्रीय नृत्यों को मान्यता देती है: भरतनाट्यम, कथक, कथकली, कुचिपुड़ी, ओडिसी, मणिपुरी, मोहिनीअट्टम और सत्त्रिया।',
        'भारतीय शास्त्रीय संगीत की दो प्रमुख धाराएं हैं: हिंदुस्तानी (उत्तर) और कर्नाटक (दक्षिण)।',
        'हर क्षेत्र की अपनी विशिष्ट बुनाई परंपरा है—जैसे बनारसी सिल्क, कांजीवरम, चंदेरी, पाटोला और असम का मूगा सिल्क।',
      ],
    },
    sections: [
      {
        h2: {
          en: 'The Classical Dance Traditions of India',
          hi: 'भारत की शास्त्रीय नृत्य परंपराएं',
        },
        paragraphs: {
          en: [
            'Drawing aesthetic grammar from Bharata Muni’s ancient Natyashastra and Abhinaya Darpana, Indian classical dances balance pure rhythmic movement (nritta) with expressive storytelling (abhinaya).',
          ],
          hi: [
            'भरत मुनि के प्राचीन नाट्यशास्त्र और अभिनय दर्पण से प्रेरित भारतीय शास्त्रीय नृत्य शुद्ध तालबद्ध गति (नृत्त) और भावात्मक कथावाचन (अभिनय) का अद्भुत संतुलन प्रस्तुत करते हैं।',
          ],
        },
        subsections: [
          {
            h3: {
              en: 'From Temple Courts to Monastery Halls',
              hi: 'मंदिर प्रांगणों से वैष्णव मठों तक',
            },
            paragraphs: {
              en: [
                'Bharatanatyam (Tamil Nadu), Odissi (Odisha), Kuchipudi (Andhra Pradesh), and Mohiniyattam (Kerala) flourish across southern and eastern India, while Kathak blends storytelling and rapid footwork in northern courts. Manipuri and Assam’s Sattriya bring devotional grace from the Northeast.',
              ],
              hi: [
                'भरतनाट्यम (तमिलनाडु), ओडिसी (ओडिशा), कुचिपुड़ी (आंध्र प्रदेश) और मोहिनीअट्टम (केरल) दक्षिण और पूर्व में विकसित हुए, जबकि कथक ने उत्तर भारत में कथावाचन और चक्करदार पदसंचालन को निखारा। मणिपुरी और असम के सत्त्रिया ने पूर्वोत्तर से भक्तिमय लालित्य जोड़ा।',
              ],
            },
          },
        ],
      },
      {
        h2: {
          en: 'Music Systems and Handloom Crafts',
          hi: 'संगीत पद्धतियां और हथकरघा शिल्प',
        },
        paragraphs: {
          en: [
            'Both Hindustani and Carnatic music share the twin pillars of raga (melodic framework) and tala (rhythmic cycle), yet differ in improvisation style, vocal ornamentation, and instruments like sitar, tabla, sarod versus veena, mridangam, and violin.',
            'Equally iconic are India’s handlooms: golden Muga silk from Assam, double-ikat Patan Patola from Gujarat, Pochampally ikat from Telangana, and Kanjeevaram brocades from Tamil Nadu.',
          ],
          hi: [
            'हिंदुस्तानी और कर्नाटक संगीत दोनों ही राग और ताल की नींव पर टिके हैं, किंतु गायन शैली, अलंकरण और वाद्ययंत्रों (सितार, तबला बनाम वीणा, मृदंगम) में अपनी विशिष्ट पहचान रखते हैं।',
            'इसी प्रकार भारतीय हथकरघा परंपरा में असम का सुनहरा मूगा सिल्क, गुजरात का पाटण पाटोला, तेलंगाना की पोचमपल्ली इकत और तमिलनाडु की कांजीवरम साड़ियां विश्व प्रसिद्ध हैं।',
          ],
        },
      },
    ],
    relatedQuizMode: 'india-gk',
    relatedArticleSlugs: ['major-indian-festivals', 'famous-monuments-of-india'],
  },
  {
    slug: 'geography-of-india',
    category: 'geography',
    categoryLabel: { en: 'Indian Geography', hi: 'भारत का भूगोल' },
    publishedDate: '2026-11-18',
    readMinutes: 6,
    motif: 'gk-rivers',
    imageAlt: {
      en: 'Map-inspired illustration of India’s mountain ranges, river basins, and coastlines',
      hi: 'भारत की पर्वत श्रृंखलाओं, नदी घाटियों और तटरेखा को दर्शाता भूगोल चित्रण',
    },
    seoTitle: {
      en: 'Geography of India: Mountains, Rivers & Plateaus | Bharat QuizVerse',
      hi: 'भारत का भूगोल: पर्वत, नदियां और पठार | भारत क्विज़वर्स',
    },
    seoDescription: {
      en: 'A clear guide to India’s six physiographic divisions, Himalayan and Peninsular river systems, Western & Eastern Ghats, and island territories.',
      hi: 'भारत के छह प्रमुख भौतिक विभागों, हिमालयी व प्रायद्वीपीय नदी तंत्रों, पश्चिमी व पूर्वी घाट और द्वीप समूहों का स्पष्ट परिचय।',
    },
    title: {
      en: 'From the Himalayas to the Indian Ocean: Understanding India’s Geography',
      hi: 'हिमालय से हिंद महासागर तक: भारत के भूगोल की संपूर्ण समझ',
    },
    subtitle: {
      en: 'Six major physiographic divisions and two contrasting river systems that shape climate, agriculture, and culture.',
      hi: 'छह प्रमुख भौतिक विभाग और दो विपरीत नदी तंत्र जो भारत की जलवायु, कृषि और संस्कृति को आकार देते हैं।',
    },
    intro: {
      en: 'Spanning 3.287 million square kilometers across latitudes 8°4′ N to 37°6′ N, India encapsulates alpine glaciers, arid deserts, alluvial river basins, volcanic plateaus, and tropical island archipelagos within a single subcontinent.',
      hi: '32.87 लाख वर्ग किलोमीटर क्षेत्र में फैला भारत एक ही उपमहाद्वीप में बर्फीले ग्लेशियरों, शुष्क मरुस्थलों, जलोढ़ नदी मैदानों, ज्वालामुखी पठारों और उष्णकटिबंधीय द्वीपों को समेटे हुए है।',
    },
    keyFacts: {
      en: [
        'India has a 7,516.6 km coastline including the Andaman & Nicobar and Lakshadweep islands.',
        'The Tropic of Cancer (23°30′ N) passes through 8 Indian states from Gujarat to Mizoram.',
        'Himalayan rivers (Indus, Ganga, Brahmaputra) are perennial, whereas Peninsular rivers are primarily monsoon-fed.',
      ],
      hi: [
        'द्वीप समूहों सहित भारत की कुल तटरेखा लगभग 7,516.6 किलोमीटर है।',
        'कर्क रेखा (23°30′ उत्तरी अक्षांश) गुजरात से मिज़ोरम तक भारत के 8 राज्यों से होकर गुजरती है।',
        'हिमालयी नदियां (सिंधु, गंगा, ब्रह्मपुत्र) बारहमासी हैं, जबकि प्रायद्वीपीय नदियां मुख्यतः मानसून पर निर्भर हैं।',
      ],
    },
    sections: [
      {
        h2: {
          en: 'Physiographic Divisions of India',
          hi: 'भारत के प्रमुख भौतिक विभाग',
        },
        paragraphs: {
          en: [
            'Geographers group India into six broad physiographic regions: the Northern Himalayan Mountains, the Northern Plains, the Peninsular Plateau, the Great Indian (Thar) Desert, the Coastal Plains, and the Islands.',
          ],
          hi: [
            'भूगोलवेत्ता भारत को छह प्रमुख भौतिक विभागों में बांटते हैं: उत्तरी हिमालय पर्वत, उत्तरी विशाल मैदान, प्रायद्वीपीय पठार, थार मरुस्थल, तटीय मैदान और द्वीप समूह।',
          ],
        },
        subsections: [
          {
            h3: {
              en: 'Western Ghats vs. Eastern Ghats',
              hi: 'पश्चिमी घाट बनाम पूर्वी घाट',
            },
            paragraphs: {
              en: [
                'Flanking the Deccan Plateau, the Western Ghats (Sahyadri) form a continuous escarpment and a global biodiversity hotspot that captures the southwest monsoon. The Eastern Ghats are older, discontinuous hills cut across by the Godavari, Krishna, Mahanadi, and Kaveri deltas.',
              ],
              hi: [
                'दक्कन पठार के दोनों किनारों पर पश्चिमी घाट (सह्याद्री) एक निरंतर पर्वत श्रृंखला है जो दक्षिण-पश्चिम मानसून को रोककर भारी वर्षा कराती है। वहीं पूर्वी घाट अपेक्षाकृत प्राचीन और कटी-फटी पहाड़ियां हैं जिन्हें गोदावरी, कृष्णा, महानदी और कावेरी नदियां काटती हैं।',
              ],
            },
          },
        ],
      },
      {
        h2: {
          en: 'Perennial and Peninsular River Basins',
          hi: 'हिमालयी एवं प्रायद्वीपीय नदी तंत्र',
        },
        paragraphs: {
          en: [
            'Northern rivers—Indus, Ganga, and Brahmaputra—are fed by both snowmelt and monsoon rains. In contrast, the Godavari (longest Peninsular river, called Dakshin Ganga), Krishna, Kaveri, Narmada, and Tapi rely heavily on seasonal rainfall. Notably, Narmada and Tapi flow westward into the Arabian Sea through rift valleys.',
          ],
          hi: [
            'उत्तर की सिंधु, गंगा और ब्रह्मपुत्र नदियां ग्लेशियर पिघलने और वर्षा दोनों से जल प्राप्त करती हैं। इसके विपरीत गोदावरी (प्रायद्वीपीय भारत की सबसे लंबी नदी, "दक्षिण गंगा"), कृष्णा, कावेरी, नर्मदा और तापी मानसूनी वर्षा पर आधारित हैं। विशेष रूप से नर्मदा और तापी भ्रंश घाटियों से होते हुए पश्चिम की ओर अरब सागर में गिरती हैं।',
          ],
        },
      },
    ],
    relatedQuizMode: 'guess-state',
    relatedArticleSlugs: ['indian-states-and-capitals', 'regional-cuisines-of-india'],
  },
  {
    slug: 'milestones-of-indian-history',
    category: 'history',
    categoryLabel: { en: 'Indian History', hi: 'भारतीय इतिहास' },
    publishedDate: '2026-11-20',
    readMinutes: 7,
    motif: 'gk-constitution',
    imageAlt: {
      en: 'Editorial motif representing milestones in Indian history and constitutional heritage',
      hi: 'भारतीय इतिहास और संवैधानिक विरासत के प्रमुख पड़ावों का प्रतीक',
    },
    seoTitle: {
      en: 'Milestones of Indian History: Ancient to Modern Republic | Bharat QuizVerse',
      hi: 'भारतीय इतिहास के प्रमुख पड़ाव: प्राचीन काल से आधुनिक गणराज्य तक | भारत क्विज़वर्स',
    },
    seoDescription: {
      en: 'Trace the major eras of Indian history from the Indus Valley Civilization and Mauryan Empire to Independence, the Constitution, and ISRO milestones.',
      hi: 'सिंधु घाटी सभ्यता और मौर्य साम्राज्य से लेकर स्वतंत्रता संग्राम, भारतीय संविधान और इसरो की उपलब्धियों तक का ऐतिहासिक सफर पढ़ें।',
    },
    title: {
      en: 'Key Turning Points in Indian History: From Harappan Cities to Modern Spaceflight',
      hi: 'भारतीय इतिहास के प्रमुख मोड़: हड़प्पा नगरों से आधुनिक अंतरिक्ष यात्रा तक',
    },
    subtitle: {
      en: 'A concise chronological synthesis of ancient urbanism, classical learning, constitutional democracy, and scientific milestones.',
      hi: 'प्राचीन नगरीय सभ्यता, ज्ञान परंपरा, संवैधानिक लोकतंत्र और वैज्ञानिक उपलब्धियों का संक्षिप्त कालक्रम।',
    },
    intro: {
      en: 'Few civilizations exhibit as continuous a historical arc as India. Spanning Bronze Age planned towns to 21st-century lunar landings, each era left enduring institutions, ideas, and monuments.',
      hi: 'विश्व में बहुत कम सभ्यताओं के पास भारत जैसी निरंतर ऐतिहासिक धारा है। कांस्य युग के सुनियोजित नगरों से लेकर 21वीं सदी की चंद्र लैंडिंग तक, प्रत्येक युग ने स्थायी संस्थाएं, विचार और स्मारक छोड़े हैं।',
    },
    keyFacts: {
      en: [
        'Indus Valley cities like Dholavira and Lothal featured grid streets, covered drainage, and dockyards (~2600–1900 BCE).',
        'Ashoka’s rock and pillar edicts spread messages of dhamma and civic ethics across the Mauryan Empire.',
        'India adopted its Constitution on 26 November 1949 and became a Republic on 26 January 1950.',
        'In August 2023, Chandrayaan-3 achieved the first soft landing near the Moon’s south pole.',
      ],
      hi: [
        'धोलावीरा और लोथल जैसे सिंधु घाटी नगरों में ग्रिड सड़कें, ढकी नालियां और गोदीबाड़ा (~2600–1900 ईसा पूर्व) थे।',
        'अशोक के शिलालेखों और स्तंभ लेखों ने मौर्य साम्राज्य में धम्म और नैतिक शासन का संदेश प्रसारित किया।',
        'भारत ने 26 नवंबर 1949 को संविधान अपनाया और 26 जनवरी 1950 को गणराज्य बना।',
        'अगस्त 2023 में चंद्रयान-3 ने चंद्रमा के दक्षिणी ध्रुव के पास पहली सफल सॉफ्ट लैंडिंग की।',
      ],
    },
    sections: [
      {
        h2: {
          en: 'Ancient Urbanism and Classical Empires',
          hi: 'प्राचीन नगरीकरण और शास्त्रीय साम्राज्य',
        },
        paragraphs: {
          en: [
            'The Indus Valley (Harappan) Civilization pioneered standardized bricks, urban sanitation, and maritime trade across western India. Later centuries saw the rise of Magadha, the Mauryan Empire under Chandragupta and Ashoka, and the Gupta period—widely noted for advances in astronomy, mathematics (including zero and decimal notation), and Sanskrit literature.',
          ],
          hi: [
            'सिंधु घाटी (हड़प्पा) सभ्यता ने मानकीकृत ईंटों, नगरीय स्वच्छता और समुद्री व्यापार की नींव रखी। आगे चलकर मगध, चंद्रगुप्त व अशोक के अधीन मौर्य साम्राज्य और गुप्त काल ने खगोल विज्ञान, गणित (शून्य और दशमलव प्रणाली) तथा साहित्य में उल्लेखनीय योगदान दिया।',
          ],
        },
      },
      {
        h2: {
          en: 'Constitutional Democracy and Scientific Self-Reliance',
          hi: 'संवैधानिक लोकतंत्र और वैज्ञानिक आत्मनिर्भरता',
        },
        paragraphs: {
          en: [
            'Following the non-violent and mass-participation freedom struggle, India gained independence in August 1947. Under the drafting leadership of Dr. B. R. Ambedkar and the Constituent Assembly, India adopted a democratic Constitution on 26 November 1949.',
            'Post-independence institutions such as ISRO transformed India into a global spacefaring nation—marked by Aryabhata (1975), Mangalyaan (2013), and Chandrayaan-3’s historic 2023 lunar south-pole landing.',
          ],
          hi: [
            'व्यापक जन-आंदोलनों के बाद अगस्त 1947 में भारत स्वतंत्र हुआ। डॉ. बी. आर. अंबेडकर की अध्यक्षता वाली प्रारूप समिति और संविधान सभा के प्रयासों से 26 नवंबर 1949 को लोकतांत्रिक संविधान अंगीकृत हुआ।',
            'स्वतंत्रता के बाद इसरो जैसी संस्थाओं ने भारत को प्रमुख अंतरिक्ष शक्ति बनाया—जिसके प्रमुख मील के पत्थर आर्यभट्ट (1975), मंगलयान (2013) और चंद्रयान-3 (2023) रहे हैं।',
          ],
        },
      },
    ],
    relatedQuizMode: 'india-gk',
    relatedArticleSlugs: ['famous-monuments-of-india', 'indian-states-and-capitals'],
  },
  {
    slug: 'regional-cuisines-of-india',
    category: 'food',
    categoryLabel: { en: 'Regional Foods', hi: 'क्षेत्रीय व्यंजन' },
    publishedDate: '2026-11-24',
    readMinutes: 6,
    image: '/src/assets/images/food_hyderabadi_biryani_1795925512561.jpg',
    imageAlt: {
      en: 'Traditional Hyderabadi Dum Biryani served in a copper handi with herbs and raita',
      hi: 'पारंपरिक तांबे की हांडी में रायते के साथ परोसी गई हैदराबादी दम बिरयानी',
    },
    motif: 'biryani',
    seoTitle: {
      en: 'Regional Cuisines of India: Famous Dishes by State | Bharat QuizVerse',
      hi: 'भारत के क्षेत्रीय व्यंजन: राज्यों के प्रसिद्ध पकवान | भारत क्विज़वर्स',
    },
    seoDescription: {
      en: 'Explore India’s regional dishes by state—from Karnataka’s Masala Dosa and Telangana’s Hyderabadi Biryani to Gujarat’s Dhokla, Bihar’s Litti Chokha, and Bengal’s Mishti Doi.',
      hi: 'कर्नाटक के मसाला डोसा और हैदराबादी बिरयानी से लेकर गुजरात के ढोकला, बिहार के लिट्टी चोखा और बंगाल के मिष्टी दोई तक भारतीय व्यंजनों का परिचय।',
    },
    title: {
      en: 'A Culinary Atlas of India: Famous Foods Across Indian States',
      hi: 'भारत का पाक मानचित्र: विभिन्न राज्यों के प्रसिद्ध पारंपरिक व्यंजन',
    },
    subtitle: {
      en: 'How monsoon harvests, coastal coconuts, Himalayan spices, and regional cooking methods created India’s food diversity.',
      hi: 'मानसूनी फसलें, तटीय नारियल, हिमालयी मसाले और पारंपरिक पाक विधियां किस प्रकार भारतीय स्वाद को विविध बनाती हैं।',
    },
    intro: {
      en: 'Indian cuisine is never a single monolith—change state borders or even districts, and the base oil, grain, spice blend, and cooking vessel shift completely. Knowing the geography behind each dish explains why it tastes the way it does.',
      hi: 'भारतीय भोजन कोई एक समान प्रणाली नहीं है—राज्य या जिले की सीमा बदलते ही तेल, अनाज, मसालों का मिश्रण और पकाने का बर्तन बदल जाता है। हर व्यंजन के पीछे का भूगोल उसके स्वाद की कहानी कहता है।',
    },
    keyFacts: {
      en: [
        'Cooking fats vary by region: mustard oil in the East, coconut oil along the Malabar coast, groundnut oil in the West, and ghee in the North.',
        'Steaming and fermentation power nutrient-rich foods like Karnataka’s Masala Dosa and Gujarat’s Khaman Dhokla.',
        'Clay-pot setting gives West Bengal’s Mishti Doi its characteristic thick, earthy texture.',
      ],
      hi: [
        'क्षेत्र के अनुसार खाना पकाने का माध्यम बदलता है: पूर्व में सरसों तेल, केरल तट पर नारियल तेल, पश्चिम में मूंगफली तेल और उत्तर में घी।',
        'भाप और किण्वन (फर्मेंटेशन) से कर्नाटक का मसाला डोसा और गुजरात का ढोकला जैसे सुपाच्य व्यंजन बनते हैं।',
        'मिट्टी के कुल्हड़ में जमाने से पश्चिम बंगाल के मिष्टी दोई को उसका खास गाढ़ापन और सोंधी खुशबू मिलती है।',
      ],
    },
    sections: [
      {
        h2: {
          en: 'North, West, and Himalayan Flavors',
          hi: 'उत्तर, पश्चिम और हिमालयी स्वाद',
        },
        paragraphs: {
          en: [
            'In the Kashmir Valley, the royal Wazwan feast celebrates slow-simmered dishes like Rogan Josh, colored with mild Kashmiri chillies and fragrant fennel. Moving west into Gujarat, vegetarian farsan traditions shine through steamed Dhokla, Khandvi, and Khakra.',
            'Across Rajasthan, water-scarce desert traditions birthed durable, rich dishes like Dal Baati Churma and Ker Sangri.',
          ],
          hi: [
            'कश्मीर घाटी में वाज़वान दावत के अंतर्गत रोगन जोश जैसे व्यंजन कश्मीरी मिर्च और सौंफ की सुगंध के साथ धीमी आंच पर पकाए जाते हैं। पश्चिम में गुजरात की फरसाण परंपरा ढोकला, खांडवी और खाखरा जैसे हल्के स्नैक्स में झलकती है।',
            'राजस्थान में जल-संरक्षण आधारित मरुस्थलीय जीवन ने दाल बाटी चूरमा और केर सांगरी जैसे स्वादिष्ट व्यंजन दिए।',
          ],
        },
      },
      {
        h2: {
          en: 'South and East India: Fermentation, Dum, and Coastal Spice',
          hi: 'दक्षिण और पूर्व भारत: किण्वन, दम और तटीय मसाले',
        },
        paragraphs: {
          en: [
            'Along the southern coast, fermented rice-lentil batters produce crisp Masala Dosa (popularized globally from Udupi, Karnataka) and pillowy Idli. Further inland in Telangana, Hyderabadi Dum Biryani pairs Deccan spices with saffron-kissed basmati rice.',
            'In eastern India, Bihar’s coal-roasted Litti Chokha celebrates nutty sattu, while West Bengal closes celebratory meals with terracotta-set Mishti Doi.',
          ],
          hi: [
            'दक्षिणी तट पर चावल और उड़द दाल के किण्वित घोल से कुरकुरा मसाला डोसा (जिसे कर्नाटक के उडुपी से विशेष पहचान मिली) और नरम इडली तैयार होती है। तेलंगाना में हैदराबादी दम बिरयानी दक्कनी मसालों और केसरिया बासमती चावल का संगम है।',
            'पूर्वी भारत में बिहार का लिट्टी चोखा भुने सत्तू के पोषण को दर्शाता है, जबकि पश्चिम बंगाल में भोजन का समापन मिट्टी के बर्तन में जमे मिष्टी दोई से होता है।',
          ],
        },
      },
    ],
    relatedQuizMode: 'indian-food',
    relatedArticleSlugs: ['major-indian-festivals', 'geography-of-india'],
  },
];
