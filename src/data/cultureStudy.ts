import type { CultureStudyModule } from '../types/bharat';

export const CULTURE_STUDY_MODULES: CultureStudyModule[] = [
  {
    id: 'culture-beg-1',
    level: 'beginner',
    region: { en: 'Pan-Indian Traditions', hi: 'अखिल भारतीय परंपराएं' },
    stateFocus: {
      en: 'Maharashtra, Tamil Nadu, Bengal, Kerala & Uttarakhand',
      hi: 'महाराष्ट्र, तमिलनाडु, बंगाल, केरल एवं उत्तराखंड',
    },
    title: {
      en: 'Atithi Devo Bhava & Sacred Floor Art Traditions',
      hi: 'अतिथि देवो भव और आंगन की पारंपरिक लोक कलाएं',
    },
    summary: {
      en: 'Across India, welcoming thresholds feature hand-drawn geometric or floral art—known regionally as Rangoli, Kolam, Alpana, Pookkalam, Aipan, and Mandana.',
      hi: 'भारत के हर हिस्से में अतिथियों के स्वागत और पर्वों पर घर के आंगन में कलाकारी की जाती है—जिसे रंगोली, कोलम, अल्पना, पूक्कलम, ऐपण और मांडणा कहा जाता है।',
    },
    detailedNotes: {
      en: [
        'In Tamil Nadu and Karnataka, women draw symmetrical Kolam patterns every dawn using dry rice flour around grid dots (pulli).',
        'In West Bengal and Assam, Alpana uses liquid rice-paste motifs (lotus, conch, footprints) painted freehand with cotton swabs.',
        'In Uttarakhand’s Kumaon hills, Aipan is painted on terracotta red-ochre backgrounds (geru) with white rice paste (bisvar).',
      ],
      hi: [
        'तमिलनाडु और कर्नाटक में प्रतिदिन सूर्योदय पर बिंदुओं (पुल्ली) के चारों ओर सूखे चावल के आटे से सममित "कोलम" बनाया जाता है।',
        'पश्चिम बंगाल और असम में "अल्पना" चावल के घोल से रुई या उंगली द्वारा कमल, शंख और लक्ष्मी पदचिह्नों की आकृति में बनाई जाती है।',
        'उत्तराखंड के कुमाऊं क्षेत्र में लाल गेरू की पृष्ठभूमि पर सफेद चावल के लेप (बिस्वर) से "ऐपण" चित्रित किया जाता है।',
      ],
    },
    keyTerms: [
      {
        term: { en: 'Kolam / Pulli', hi: 'कोलम / पुल्ली' },
        meaning: {
          en: 'Continuous-loop rice-flour threshold patterns traced around grid dots.',
          hi: 'बिंदु-जाल के चारों ओर चावल के आटे से बनी निरंतर रेखाओं की आकृति।',
        },
      },
      {
        term: { en: 'Pookkalam', hi: 'पूक्कलम' },
        meaning: {
          en: 'Ten-day layered flower-petal carpet laid in Kerala during Onam.',
          hi: 'केरल में ओणम पर ताजे फूलों की पंखुड़ियों से सजाई जाने वाली रंगोली।',
        },
      },
    ],
    deepInsight: {
      en: 'Traditionally crafted with edible rice flour or petals, Kolam and Alpana nourish ants and birds—expressing a daily ecological pact alongside artistic beauty.',
      hi: 'पारंपरिक रूप से चावल के आटे और फूलों से बनी ये कलाएं चींटियों और पक्षियों को भोजन प्रदान करती हैं—जो कला और प्रकृति-संरक्षण का सुंदर संगम है।',
    },
    recallPrompt: {
      en: 'Self-Check: What is the floral carpet created in Kerala during Onam called?',
      hi: 'स्वयं जांचें: केरल में ओणम के दौरान फूलों से बनाई जाने वाली रंगोली को क्या कहते हैं?',
    },
    recallAnswer: {
      en: 'Pookkalam ("poo" = flower, "kalam" = artwork).',
      hi: 'पूक्कलम ("पू" अर्थात् फूल, "कलम" अर्थात् कलाकृति)।',
    },
    image: '/src/assets/images/indian_festivals_diwali_1797079774338.jpg',
    imageAlt: {
      en: 'Festive rangoli floor art illuminated with clay lamps and marigold petals',
      hi: 'मिट्टी के दीयों और गेंदे की पंखुड़ियों से सजी उत्सव रंगोली',
    },
    relatedArticleSlug: 'major-indian-festivals',
  },
  {
    id: 'culture-beg-2',
    level: 'beginner',
    region: { en: 'Harvest & Solar Calendar', hi: 'फसल एवं सौर पंचांग' },
    stateFocus: {
      en: 'Tamil Nadu, Punjab, Assam, Gujarat & Pan-India',
      hi: 'तमिलनाडु, पंजाब, असम, गुजरात एवं संपूर्ण भारत',
    },
    title: {
      en: 'One Harvest Transition, Five Regional Festivals',
      hi: 'एक सौर संक्रांति और पांच क्षेत्रीय फसल उत्सव',
    },
    summary: {
      en: 'Around January 14–15, communities celebrate the sun’s northward transition (Uttarayana) simultaneously as Makar Sankranti, Thai Pongal, Lohri, Magh Bihu, and Gujarat’s Uttarayan.',
      hi: '14–15 जनवरी के आसपास सूर्य के उत्तरायण होने पर पूरे देश में फसल उत्सव मनाए जाते हैं—मकर संक्रांति, थाई पोंगल, लोहड़ी, माघ बिहू और गुजरात का उत्तरायण पतंग पर्व।',
    },
    detailedNotes: {
      en: [
        'Thai Pongal spans four days in Tamil Nadu: Bhogi, Surya Pongal (boiling rice-milk outdoors), Mattu Pongal (honoring cattle), and Kaanum Pongal.',
        'Assam marks three Bihu cycles across the agricultural year: Bohag (spring New Year), Kati (autumn lamp-lighting), and Magh (winter harvest feast).',
        'Sesame (til) and sugarcane jaggery (gur) appear in festive sweets nationwide because both mature during the winter harvest.',
      ],
      hi: [
        'तमिलनाडु में पोंगल चार दिनों तक चलता है: भोगी, सूर्य पोंगल (नए चावल-दूध का उबलना), मट्टू पोंगल (पशुओं का सम्मान) और कानुम पोंगल।',
        'असम में कृषि चक्र के तीन बिहू मनाए जाते हैं: बोहाग (वसंत नववर्ष), काटी (शरद दीपदान) और माघ (शीत फसल दावत)।',
        'इसी ऋतु में तिल और गुड़ की नई फसल तैयार होने से देश भर में तिल-गुड़ के पारंपरिक व्यंजन बनाए जाते हैं।',
      ],
    },
    keyTerms: [
      {
        term: { en: 'Uttarayana', hi: 'उत्तरायण' },
        meaning: {
          en: 'Astronomical northward journey of the sun beginning in mid-January.',
          hi: 'जनवरी के मध्य में सूर्य की उत्तर दिशा की ओर खगोलीय गति का आरंभ।',
        },
      },
      {
        term: { en: 'Bhelaghar', hi: 'भेलाघर' },
        meaning: {
          en: 'Temporary bamboo-and-thatch feast pavilion built during Assam’s Magh Bihu.',
          hi: 'असम के माघ बिहू में बांस और पुआल से बना सामुदायिक दावत मंडप।',
        },
      },
    ],
    deepInsight: {
      en: 'Though spoken languages and songs differ from Chennai to Guwahati, farmers across India honor the exact same solar milestone with identical seasonal ingredients.',
      hi: 'चेन्नई से गुवाहाटी तक भाषा और लोकगीत भले ही अलग हों, लेकिन पूरे भारत के किसान एक ही सौर खगोलीय घटना को समान फसल सामग्री से मनाते हैं।',
    },
    recallPrompt: {
      en: 'Self-Check: Which Northeastern state celebrates Bohag Bihu and Magh Bihu?',
      hi: 'स्वयं जांचें: किस पूर्वोत्तर राज्य में बोहाग बिहू और माघ बिहू मनाया जाता है?',
    },
    recallAnswer: {
      en: 'Assam — with Bohag Bihu heralding the spring New Year in April and Magh Bihu celebrating winter harvest in January.',
      hi: 'असम — जहाँ बोहाग बिहू अप्रैल में वसंत नववर्ष और माघ बिहू जनवरी में फसल कटाई का उत्सव है।',
    },
    image: '/src/assets/images/indian_new_year_utsav_1798475791469.jpg',
    imageAlt: {
      en: 'Traditional brass kalash, mango leaves, and marigold blossoms celebrating harvest New Years',
      hi: 'फसल नववर्ष के स्वागत में पारंपरिक पीतल का कलश, आम के पत्ते और गेंदे के पुष्प',
    },
    relatedArticleSlug: 'major-indian-festivals',
  },
  {
    id: 'culture-beg-3',
    level: 'beginner',
    region: { en: 'Classical Performing Arts', hi: 'शास्त्रीय प्रदर्शन कला' },
    stateFocus: {
      en: 'Tamil Nadu, Kerala, Andhra, Odisha, North India, Manipur & Assam',
      hi: 'तमिलनाडु, केरल, आंध्र, ओडिशा, उत्तर भारत, मणिपुर एवं असम',
    },
    title: {
      en: 'India’s Eight Classical Dances at a Glance',
      hi: 'भारत के आठ शास्त्रीय नृत्य: एक संपूर्ण परिचय',
    },
    summary: {
      en: 'The Sangeet Natak Akademi recognizes eight classical dances rooted in regional temple, court, and monastery traditions: Bharatanatyam, Kathak, Kathakali, Kuchipudi, Odissi, Manipuri, Mohiniyattam, and Sattriya.',
      hi: 'संगीत नाटक अकादमी भारत के आठ शास्त्रीय नृत्यों को मान्यता देती है: भरतनाट्यम, कथक, कथकली, कुचिपुड़ी, ओडिसी, मणिपुरी, मोहिनीअट्टम और सत्त्रिया।',
    },
    detailedNotes: {
      en: [
        'South & East: Bharatanatyam (Tamil Nadu), Kathakali & Mohiniyattam (Kerala), Kuchipudi (Andhra Pradesh), and Odissi (Odisha).',
        'North & Northeast: Kathak (Uttar Pradesh & Rajasthan courts), Manipuri (Manipur), and Sattriya (Assam Vaishnava monasteries).',
        'Every classical dance balances Nritta (rhythmic geometry), Nritya (mood & hand mudras), and Natya (character drama).',
      ],
      hi: [
        'दक्षिण व पूर्व: भरतनाट्यम (तमिलनाडु), कथकली व मोहिनीअट्टम (केरल), कुचिपुड़ी (आंध्र प्रदेश) और ओडिसी (ओडिशा)।',
        'उत्तर व पूर्वोत्तर: कथक (उत्तर भारत), मणिपुरी (मणिपुर) और सत्त्रिया (असम के वैष्णव मठ)।',
        'हर शैली में नृत्त (शुद्ध ताल-लय), नृत्य (मुद्रा व भाव) और नाट्य (कथा-अभिनय) का संतुलन होता है।',
      ],
    },
    keyTerms: [
      {
        term: { en: 'Hasta Mudra', hi: 'हस्त मुद्रा' },
        meaning: {
          en: 'Codified single-hand (Asamyuta) and two-hand (Samyuta) symbolic gestures.',
          hi: 'कथा व भाव दर्शाने वाली शास्त्रीय एक-हाथ (असंयुक्त) और दो-हाथ (संयुक्त) मुद्राएं।',
        },
      },
      {
        term: { en: 'Abhinaya', hi: 'अभिनय' },
        meaning: {
          en: 'Four-fold expression via body (Angika), voice (Vachika), costume (Aharya), and emotion (Sattvika).',
          hi: 'आंगिक, वाचिक, आहार्य और सात्विक माध्यमों से की जाने वाली भावाभिव्यक्ति।',
        },
      },
    ],
    deepInsight: {
      en: 'Notice that two coastal states share strong monastic and temple links: Kerala uniquely nurtured both Kathakali (Tandava vigor) and Mohiniyattam (Lasya grace).',
      hi: 'केरल एकमात्र ऐसा राज्य है जहाँ से दो शास्त्रीय नृत्य विकसित हुए: तांडव-प्रधान नाटकीय कथकली और लास्य-प्रधान कोमल मोहिनीअट्टम।',
    },
    recallPrompt: {
      en: 'Self-Check: Which two classical dances come from the state of Kerala?',
      hi: 'स्वयं जांचें: केरल राज्य से कौन-से दो शास्त्रीय नृत्य जुड़े हैं?',
    },
    recallAnswer: {
      en: 'Kathakali (dramatic storytelling with elaborate headgear) and Mohiniyattam (graceful lasya dance in white-and-gold kasavu).',
      hi: 'कथकली (नाटकीय भव्य वेशभूषा) और मोहिनीअट्टम (सफेद-सुनहरी कसावू साड़ी में लास्य शैली)।',
    },
    image: '/src/assets/images/indian_culture_dance_1797079776595.jpg',
    imageAlt: {
      en: 'Classical Indian silk dance costume and ceremonial brass lamp on stage',
      hi: 'मंच पर पारंपरिक रेशमी वस्त्र और पीतल के दीप के साथ शास्त्रीय भारतीय नृत्य',
    },
    relatedArticleSlug: 'indian-culture-and-traditions',
  },
  {
    id: 'culture-beg-4',
    level: 'beginner',
    region: { en: 'Culinary & Hospitality Customs', hi: 'पाक एवं आतिथ्य परंपरा' },
    stateFocus: {
      en: 'Pan-India · Banana Leaf Sadya to Royal Thali',
      hi: 'संपूर्ण भारत · केले के पत्ते पर साद्या से शाही थाली तक',
    },
    title: {
      en: 'Sacred Geometry of the Indian Thali & Spice Wisdom',
      hi: 'भारतीय थाली का षड्रस संतुलन और आतिथ्य संस्कृति',
    },
    summary: {
      en: 'Traditional Indian meals—from Kerala’s banana-leaf Sadya to Gujarati and Rajasthani thalis—follow Ayurveda’s six tastes (Shadrasa) and seasonal digestion science.',
      hi: 'केरल के केले के पत्ते पर परोसे जाने वाले साद्या से लेकर गुजराती और राजस्थानी थाली तक, भारतीय भोजन आयुर्वेद के छह स्वादों (षड्रस) के संतुलन पर आधारित है।',
    },
    detailedNotes: {
      en: [
        'Shadrasa pairs sweet (madhura), sour (amla), salty (lavana), pungent (katu), bitter (tikta), and astringent (kashaya) flavors in one meal.',
        'Tadka (tempering spices in warm ghee or oil) unlocks fat-soluble antioxidants in turmeric, cumin, mustard seeds, and curry leaves.',
        'Serving on fresh banana leaves in South and East India is hygienic, biodegradable, and gently warms aromatic rice dishes.',
      ],
      hi: [
        'षड्रस सिद्धांत एक ही थाली में मीठा, खट्टा, नमकीन, तीखा, कड़वा और कसैला—सभी छह स्वादों का संतुलन करता है।',
        'गर्म घी या तेल में जीरा, राई, हल्दी और करी पत्ते का तड़का मसालों के पोषक तत्वों को सक्रिय करता है।',
        'दक्षिण और पूर्व भारत में केले के पत्ते पर भोजन परोसना स्वच्छ, पर्यावरण-अनुकूल और सुगंध बढ़ाने वाली परंपरा है।',
      ],
    },
    keyTerms: [
      {
        term: { en: 'Shadrasa', hi: 'षड्रस' },
        meaning: {
          en: 'The six classical Ayurvedic tastes balanced on a single traditional plate.',
          hi: 'आयुर्वेद में वर्णित छह मूल स्वाद जिनका संतुलन पारंपरिक भोजन में रहता है।',
        },
      },
      {
        term: { en: 'Panch Phoron', hi: 'पंच फोरन' },
        meaning: {
          en: 'Eastern India’s whole five-spice tempering blend: cumin, mustard, fenugreek, nigella, and fennel.',
          hi: 'पूर्वी भारत का पांच साबुत मसालों (जीरा, राई, मेथी, कलौंजी, सौंफ) का तड़का मिश्रण।',
        },
      },
    ],
    deepInsight: {
      en: 'Closing meals with buttermilk (chaas), fennel seeds (saunf), or earthen-pot yogurt supports cooling and digestion across warm tropical climates.',
      hi: 'भोजन के अंत में छाछ, सौंफ या मिट्टी के बर्तन का दही भारतीय उष्ण जलवायु में शीतलता और पाचन को संतुलित रखने का पारंपरिक विज्ञान है।',
    },
    recallPrompt: {
      en: 'Self-Check: Name the five spices in Eastern India’s famous Panch Phoron blend.',
      hi: 'स्वयं जांचें: पूर्वी भारत के प्रसिद्ध "पंच फोरन" में कौन-से पांच साबुत मसाले होते हैं?',
    },
    recallAnswer: {
      en: 'Cumin (jeera), black mustard/radhuni (rai), fenugreek (methi), nigella (kalonji), and fennel (saunf).',
      hi: 'जीरा, राई (या राधुनी), मेथी दाना, कलौंजी और सौंफ।',
    },
    image: '/src/assets/images/indian_spices_thali_1798475791563.jpg',
    imageAlt: {
      en: 'Balanced six-taste traditional Indian brass thali surrounded by whole spices',
      hi: 'साबुत मसालों के साथ छह स्वादों (षड्रस) से सजी पारंपरिक भारतीय पीतल थाली',
    },
    relatedArticleSlug: 'regional-cuisines-of-india',
  },
  {
    id: 'culture-int-1',
    level: 'intermediate',
    region: { en: 'North & South Music Traditions', hi: 'उत्तर एवं दक्षिण संगीत परंपरा' },
    stateFocus: {
      en: 'Hindustani (Gwalior, Varanasi, Agra) & Carnatic (Thanjavur, Mysuru)',
      hi: 'हिंदुस्तानी (ग्वालियर, वाराणसी, आगरा) एवं कर्नाटक (तंजावुर, मैसूर)',
    },
    title: {
      en: 'Hindustani and Carnatic Classical Music Systems',
      hi: 'हिंदुस्तानी और कर्नाटक शास्त्रीय संगीत पद्धतियां',
    },
    summary: {
      en: 'Both traditions share Raga and Tala, yet Hindustani music emphasizes extended improvisational alap and Gharanas, while Carnatic music centers on structured kriti compositions and gamaka ornamentation.',
      hi: 'दोनों पद्धतियों की नींव राग और ताल पर है, लेकिन उत्तर में हिंदुस्तानी संगीत में विस्तृत आलाप व घरानों का विकास हुआ, जबकि दक्षिण में कर्नाटक संगीत कृति रचनाओं व गमक अलंकरण पर केंद्रित रहा।',
    },
    detailedNotes: {
      en: [
        'Hindustani ragas follow a Samay Chakra (time-of-day alignment) such as morning Bhairav and evening Yaman, performed in Dhrupad or Khayal styles.',
        'Carnatic music organizes scales scientifically under the 72 Melakarta raga system codified by Venkatamakhin.',
        'Purandara Dasa (1484–1564) is revered as Carnatic music’s Pitamaha; Amir Khusrau and Miyan Tansen shaped Hindustani lineages.',
      ],
      hi: [
        'हिंदुस्तानी राग "समय चक्र" से जुड़े हैं—जैसे प्रातःकालीन भैरव और सायंकालीन यमन, जिन्हें ध्रुपद या ख्याल शैली में गाया जाता है।',
        'कर्नाटक संगीत वेंकटमखिन द्वारा वर्गीकृत 72 मेलकर्ता राग पद्धति पर सुव्यवस्थित रूप से आधारित है।',
        'पुरंदर दास को कर्नाटक संगीत का "पितामह" कहा जाता है, वहीं अमीर खुसरो और तानसेन ने हिंदुस्तानी परंपरा को नई ऊंचाई दी।',
      ],
    },
    keyTerms: [
      {
        term: { en: 'Gharana', hi: 'घराना' },
        meaning: {
          en: 'Regional hereditary or stylistic school of Hindustani music (e.g., Gwalior, Kirana, Patiala).',
          hi: 'हिंदुस्तानी संगीत की विशिष्ट गायन या वादन परंपरा (जैसे ग्वालियर, किराना, पटियाला)।',
        },
      },
      {
        term: { en: '72 Melakarta', hi: '72 मेलकर्ता' },
        meaning: {
          en: 'Systematic parent-scale taxonomy of Carnatic music using seven-note ragas.',
          hi: 'कर्नाटक संगीत के 72 जनक रागों की वैज्ञानिक वर्गीकरण प्रणाली।',
        },
      },
    ],
    deepInsight: {
      en: 'Despite distinct regional idioms, concerts called "Jugalbandi" routinely pair Hindustani sitar or vocal artists with Carnatic flute or violin masters on one stage.',
      hi: 'भिन्न शैलियों के बावजूद "जुगलबंदी" समारोहों में हिंदुस्तानी सितार/गायन और कर्नाटक बांसुरी/वायलिन कलाकार एक ही मंच पर संवाद करते हैं।',
    },
    recallPrompt: {
      en: 'Self-Check: Name two signature instruments primarily associated with Carnatic concerts.',
      hi: 'स्वयं जांचें: कर्नाटक संगीत में प्रमुख रूप से बजने वाले दो वाद्यों के नाम बताएं।',
    },
    recallAnswer: {
      en: 'Saraswati Veena and Mridangam (alongside Carnatic flute, ghatam, and violin).',
      hi: 'सरस्वती वीणा और मृदंगम (बांसुरी, घटम व वायलिन के साथ)।',
    },
    image: '/src/assets/images/india_gk_heritage_1797079774812.jpg',
    imageAlt: {
      en: "India's historic heritage monument bathed in golden sunrise light",
      hi: 'सुनहरी सुबह की रोशनी में नहाया भारत का ऐतिहासिक विरासत स्मारक',
    },
    relatedArticleSlug: 'indian-culture-and-traditions',
  },
  {
    id: 'culture-int-2',
    level: 'intermediate',
    region: { en: 'Weaving & GI-Tagged Handlooms', hi: 'हथकरघा एवं GI टैग वस्त्र' },
    stateFocus: {
      en: 'Gujarat, Assam, Telangana, Tamil Nadu & Uttar Pradesh',
      hi: 'गुजरात, असम, तेलंगाना, तमिलनाडु एवं उत्तर प्रदेश',
    },
    title: {
      en: 'India’s Living Textiles: From Patan Patola to Golden Muga',
      hi: 'भारत की बुनाई विरासत: पाटण पाटोला से सुनहरे मूगा सिल्क तक',
    },
    summary: {
      en: 'Each ecological belt shapes a distinct GI-protected weave: Assam’s naturally golden Muga silk, Gujarat’s geometric Patan Patola double-ikat, Telangana’s Pochampally ikat, and Tamil Nadu’s Kanjeevaram.',
      hi: 'हर भौगोलिक क्षेत्र की अपनी अद्वितीय GI-संरक्षित बुनाई है: असम का सुनहरा मूगा सिल्क, गुजरात का पाटण पाटोला डबल-इकत, तेलंगाना की पोचमपल्ली इकत और तमिलनाडु की कांजीवरम साड़ी।',
    },
    detailedNotes: {
      en: [
        'In Patan Patola double-ikat, artisans resist-dye both warp and weft threads prior to weaving so motifs align identically on both faces.',
        'Assam’s golden Muga silk is produced exclusively by the semi-domesticated silkworm Antheraea assamensis and becomes more lustrous with gentle washing.',
        'Kanjeevaram silk weaves three-ply mulberry threads interlocked with korvai temple borders spun in pure silver-gold zari.',
      ],
      hi: [
        'पाटण पाटोला की डबल-इकत तकनीक में बुनाई से पहले ताने और बाने दोनों के धागों को बांधकर रंगा जाता है, जिससे कपड़े के दोनों ओर समान डिज़ाइन उभरता है।',
        'असम का सुनहरा मूगा सिल्क "एंथेरिया असमेंसिस" रेशमकीट से प्राप्त होता है और समय व धुलाई के साथ इसकी चमक बढ़ती है।',
        'कांजीवरम साड़ी में तीन-परत वाले शहतूत रेशम के साथ "कोरवई" विधि से जरी के मंदिर बॉर्डर जोड़े जाते हैं।',
      ],
    },
    keyTerms: [
      {
        term: { en: 'Double-Ikat', hi: 'डबल-इकत' },
        meaning: {
          en: 'Precision resist-dyeing of both warp and weft yarns before loom weaving.',
          hi: 'बुनाई से पहले ताने और बाने दोनों धागों को बांधकर रंगने की जटिल कला।',
        },
      },
      {
        term: { en: 'GI Tag', hi: 'भौगोलिक संकेतक (GI टैग)' },
        meaning: {
          en: 'Legal certification protecting regional crafts tied to a specific Indian locality.',
          hi: 'किसी विशेष क्षेत्र से जुड़े पारंपरिक शिल्प या उत्पाद की प्रामाणिक कानूनी पहचान।',
        },
      },
    ],
    deepInsight: {
      en: 'Over 40 Indian handloom traditions hold Geographical Indication (GI) protection, preserving rural livelihoods alongside mathematical weaving mastery.',
      hi: 'भारत में 40 से अधिक हथकरघा परंपराओं को GI टैग प्राप्त है, जो ग्रामीण कारीगरों की आजीविका और गणितीय बुनाई कौशल दोनों की रक्षा करता है।',
    },
    recallPrompt: {
      en: 'Self-Check: Which Northeastern state produces wild golden Muga silk exclusively?',
      hi: 'स्वयं जांचें: सुनहरा मूगा सिल्क मुख्य रूप से किस पूर्वोत्तर राज्य की विशेषता है?',
    },
    recallAnswer: {
      en: 'Assam — where golden Muga silk actually grows more luminous with every gentle wash.',
      hi: 'असम — जहाँ मूगा सिल्क की सुनहरी चमक समय और धुलाई के साथ और निखरती है।',
    },
    image: '/src/assets/images/indian_states_rajasthan_1797079775870.jpg',
    imageAlt: {
      en: 'Colorful heritage architecture and craft traditions of western India',
      hi: 'पश्चिमी भारत की रंगीन विरासत वास्तुकला और शिल्प परंपरा',
    },
    relatedArticleSlug: 'indian-culture-and-traditions',
  },
  {
    id: 'culture-int-3',
    level: 'intermediate',
    region: { en: 'Eastern, Western & Central Folk Arts', hi: 'पूर्वी, पश्चिमी एवं मध्य लोक कलाएं' },
    stateFocus: {
      en: 'Bihar, Odisha, Maharashtra, Rajasthan & Madhya Pradesh',
      hi: 'बिहार, ओडिशा, महाराष्ट्र, राजस्थान एवं मध्य प्रदेश',
    },
    title: {
      en: 'Storytelling Scrolls, Folk Painting & Mask Traditions',
      hi: 'लोक चित्रकला, कथावाचन पट और मुखौटा परंपराएं',
    },
    summary: {
      en: 'Before print culture, rural artists preserved epics using mineral pigments and cloth scrolls: Madhubani (Bihar), Pattachitra (Odisha), Warli (Maharashtra), Gond (MP), and Phad (Rajasthan).',
      hi: 'मुद्रण युग से पहले लोक कलाकारों ने प्राकृतिक रंगों से महाकाव्यों को जीवित रखा: मधुबनी (बिहार), पट्टचित्र (ओडिशा), वारली (महाराष्ट्र), गोंड (मध्य प्रदेश) और फड़ (राजस्थान)।',
    },
    detailedNotes: {
      en: [
        'Madhubani paintings use double-line outlines filled with bamboo twigs, rice paste, turmeric, indigo, and lamp soot, leaving almost zero blank space.',
        'Warli art of Maharashtra’s Sahyadri communities constructs dynamic harvest scenes exclusively from white rice paste triangles, circles, and squares on red mud walls.',
        'Rajasthan’s Bhopa storytellers unroll 30-foot Phad cloth scrolls at night, singing ballads of folk heroes like Pabuji and Devnarayan.',
      ],
      hi: [
        'मधुबनी चित्रकला में बांस की कूँची से दोहरी रेखाओं के भीतर हल्दी, नील, काजल और चावल के पेस्ट के रंग भरे जाते हैं और पूरा स्थान आकृतियों से सजा होता है।',
        'महाराष्ट्र की वारली कला में लाल गेरू की दीवारों पर सफेद चावल के लेप से केवल त्रिभुज, वृत्त और वर्गों के द्वारा जीवन के दृश्य उकेरे जाते हैं।',
        'राजस्थान के भोपा गायक रात में लगभग 30 फुट लंबे "फड़" कपड़े के पट खोलकर पाबूजी व देवनारायण की लोकगाथाएं गाते हैं।',
      ],
    },
    keyTerms: [
      {
        term: { en: 'Pattachitra', hi: 'पट्टचित्र' },
        meaning: {
          en: 'Traditional Odisha/Bengal painting on tamarind-glue-treated cloth canvas ("patta").',
          hi: 'इमली-बीज की गोंद से तैयार कपड़े ("पट") पर बनी ओडिशा व बंगाल की पारंपरिक चित्रकला।',
        },
      },
      {
        term: { en: 'Majuli Masks (Mukha)', hi: 'माजुली मुखौटे (मुखा)' },
        meaning: {
          en: 'Lightweight bamboo-and-clay theatrical masks crafted in Assam’s river island Sattras.',
          hi: 'असम के माजुली नदी द्वीप के सत्रों में बांस व मिट्टी से बने नाट्य मुखौटे।',
        },
      },
    ],
    deepInsight: {
      en: 'Almost all pigments are locally harvested—crushed conch shell for white, lamp soot for black, turmeric for yellow, and vermilion or terracotta for crimson.',
      hi: 'लगभग सभी पारंपरिक रंग प्रकृति से प्राप्त होते हैं—शंख भस्म से सफेद, काजल से काला, हल्दी से पीला और गेरू या सिंदूर से लाल रंग।',
    },
    recallPrompt: {
      en: 'Self-Check: Which state is famous for Madhubani (Mithila) wall and paper paintings?',
      hi: 'स्वयं जांचें: मधुबनी (मिथिला) चित्रकला किस राज्य की प्रसिद्ध लोक कला है?',
    },
    recallAnswer: {
      en: 'Bihar (Mithila region), traditionally painted using bamboo twigs, natural rice paste, and turmeric or indigo pigments.',
      hi: 'बिहार (मिथिला क्षेत्र), जिसमें बांस की कूँची, चावल के लेप और हल्दी-नील जैसे प्राकृतिक रंगों का प्रयोग होता है।',
    },
    image: '/src/assets/images/indian_monument_qutub_1797079777146.jpg',
    imageAlt: {
      en: 'Carved sandstone arches showcasing fine Indian decorative motifs',
      hi: 'भारतीय अलंकरण कला को दर्शाते नक्काशीदार बलुआ पत्थर के मेहराब',
    },
    relatedArticleSlug: 'famous-monuments-of-india',
  },
  {
    id: 'culture-int-4',
    level: 'intermediate',
    region: { en: 'Northeast & Tribal Heritage', hi: 'पूर्वोत्तर एवं जनजातीय विरासत' },
    stateFocus: {
      en: 'Meghalaya, Nagaland, Mizoram, Manipur & Jharkhand',
      hi: 'मेघालय, नागालैंड, मिज़ोरम, मणिपुर एवं झारखंड',
    },
    title: {
      en: 'Living Root Bridges, Bamboo Arts & Northeastern Festivals',
      hi: 'जीवित जड़ पुल, बांस शिल्प और पूर्वोत्तर की जीवंत परंपराएं',
    },
    summary: {
      en: 'India’s Northeastern and tribal communities model sustainable bio-engineering and vibrant collective art—from Meghalaya’s Living Root Bridges to Mizoram’s Cheraw bamboo dance and Nagaland’s Hornbill Festival.',
      hi: 'भारत के पूर्वोत्तर और जनजातीय समुदाय टिकाऊ जैव-अभियांत्रिकी और सामूहिक कला के अनूठे उदाहरण हैं—मेघालय के जीवित जड़ पुल से लेकर मिज़ोरम के चेराव बांस नृत्य और नागालैंड के हॉर्नबिल महोत्सव तक।',
    },
    detailedNotes: {
      en: [
        'Khasi and Jaintia communities in Meghalaya patiently guide aerial roots of Ficus elastica (rubber fig) across monsoon streams over decades to grow Jingkieng Jri living bridges.',
        'Mizoram’s Cheraw dance requires rhythmic precision as performers step cleanly between criss-crossed clapping bamboo staves.',
        'Manipur’s Keibul Lamjao National Park on Loktak Lake shelters unique phumdis (floating biomass islands) closely tied to Meitei folklore.',
      ],
      hi: [
        'मेघालय के खासी और जयंतिया समुदाय दशकों तक रबड़ अंजीर (Ficus elastica) की जड़ों को मोड़कर नदियों के ऊपर मजबूत "जीवित जड़ पुल" (जिंगकिएंग ज्री) बनाते हैं।',
        'मिज़ोरम के "चेराव" नृत्य में कलाकार आपस में टकराते बांसों के बीच तालबद्ध गति से नृत्य करते हैं।',
        'मणिपुर की लोकटक झील के तैरते हुए "फुमडी" द्वीप और केबुल लामजाओ राष्ट्रीय उद्यान स्थानीय संस्कृति से गहराई से जुड़े हैं।',
      ],
    },
    keyTerms: [
      {
        term: { en: 'Jingkieng Jri', hi: 'जिंगकिएंग ज्री' },
        meaning: {
          en: 'Khasi term for living root bridges woven across Meghalaya’s mountain rivers.',
          hi: 'मेघालय की नदियों पर पेड़ों की जीवित जड़ों से बने पुलों का स्थानीय खासी नाम।',
        },
      },
      {
        term: { en: 'Cheraw', hi: 'चेराव' },
        meaning: {
          en: 'Traditional Mizo bamboo dance synchronized to percussive bamboo claps.',
          hi: 'बांस की लयबद्ध थाप पर किया जाने वाला मिज़ोरम का पारंपरिक लोक नृत्य।',
        },
      },
    ],
    deepInsight: {
      en: 'Unlike concrete bridges that weaken in floods, living root bridges actually grow stronger over centuries as the host trees mature.',
      hi: 'कंक्रीट के पुल बाढ़ में कमजोर होते हैं, लेकिन मेघालय के जीवित जड़ पुल वृक्षों के बढ़ने के साथ सदियों तक और मजबूत होते जाते हैं।',
    },
    recallPrompt: {
      en: 'Self-Check: Which state is home to the Khasi and Jaintia Living Root Bridges?',
      hi: 'स्वयं जांचें: खासी और जयंतिया समुदायों के "जीवित जड़ पुल" किस भारतीय राज्य में स्थित हैं?',
    },
    recallAnswer: {
      en: 'Meghalaya (notably around Cherrapunji / Sohra and Nongriat).',
      hi: 'मेघालय (विशेष रूप से चेरापूंजी / सोहरा और नोंग्रियाट क्षेत्र में)।',
    },
    image: '/src/assets/images/indian_geography_backwaters_1797079774881.jpg',
    imageAlt: {
      en: 'Lush green river landscape illustrating India’s rich ecological heritage',
      hi: 'भारत की समृद्ध पारिस्थितिक विरासत को दर्शाता हरा-भरा नदी परिदृश्य',
    },
    relatedArticleSlug: 'indian-states-and-capitals',
  },
  {
    id: 'culture-adv-1',
    level: 'advanced',
    region: { en: 'Classical Sanskrit Aesthetics', hi: 'शास्त्रीय संस्कृत सौंदर्यशास्त्र' },
    stateFocus: {
      en: 'Natyashastra · Bharata Muni & Abhinavagupta',
      hi: 'नाट्यशास्त्र · भरत मुनि एवं आचार्य अभिनवगुप्त',
    },
    title: {
      en: 'Bharata Muni’s Natyashastra and the Theory of Navarasa',
      hi: 'भरत मुनि का नाट्यशास्त्र और नवरस सिद्धांत',
    },
    summary: {
      en: 'Composed between 200 BCE and 200 CE, the Natyashastra is an encyclopedic manual on theatre, music, and poetics whose Rasa theory classifies nine universal aesthetic emotions (Navarasa).',
      hi: 'लगभग 200 ईसा पूर्व से 200 ईस्वी के बीच रचित नाट्यशास्त्र रंगमंच, नृत्य, काव्य और संगीत का विश्वकोश है, जिसका रस सिद्धांत नवरस के माध्यम से नौ मानवीय भावों को समझाता है।',
    },
    detailedNotes: {
      en: [
        'Bharata’s famous Rasa Sutra explains how Vibhava (determinants), Anubhava (physical reactions), and Vyabhicharibhava (transitory states) awaken Sthayibhava (latent emotion) into Rasa.',
        'The original eight rasas are Shringara (love), Hasya (joy/comedy), Karuna (compassion), Raudra (fury), Veera (heroism), Bhayanaka (fear), Bibhatsa (disgust), and Adbhuta (wonder).',
        'Kashmiri philosopher Abhinavagupta (10th–11th century CE) championed Shanta Rasa (peace/serenity) as the culminating ninth rasa.',
      ],
      hi: [
        'भरत मुनि के प्रसिद्ध "रस सूत्र" (विभावानुभावव्यभिचारिसंयोगाद्रसनिष्पत्तिः) के अनुसार विभाव, अनुभाव और संचारी भाव मिलकर स्थायी भाव को रस रूप में प्रकट करते हैं।',
        'मूल आठ रस हैं: शृंगार, हास्य, करुण, रौद्र, वीर, भयानक, वीभत्स और अद्भुत।',
        '10वीं–11वीं सदी के कश्मीरी दार्शनिक आचार्य अभिनवगुप्त ने नौवें "शांत रस" की प्रतिष्ठा कर नवरस सिद्धांत को पूर्ण किया।',
      ],
    },
    keyTerms: [
      {
        term: { en: 'Sthayibhava', hi: 'स्थायी भाव' },
        meaning: {
          en: 'Dominant latent human emotion inside a spectator transformed into aesthetic Rasa.',
          hi: 'सहृदय दर्शक के मन में स्थित मूल स्थायी भावना जो कला से रस में परिणत होती है।',
        },
      },
      {
        term: { en: 'Shanta Rasa', hi: 'शांत रस' },
        meaning: {
          en: 'The ninth rasa representing inner equanimity and contemplative serenity.',
          hi: 'आंतरिक समभाव, शांति और आध्यात्मिक तृप्ति का प्रतीक नौवां रस।',
        },
      },
    ],
    deepInsight: {
      en: 'Rasa literally means "sap" or "nectar"—implying that art is not merely observed intellectually, but savored empathetically by a receptive viewer (Sahridaya).',
      hi: 'संस्कृत में "रस" का शाब्दिक अर्थ आनंद या सार है—जिसका आशय है कि कला को केवल बुद्धि से नहीं, बल्कि संवेदनशील मन (सहृदय) से आस्वादित किया जाता है।',
    },
    recallPrompt: {
      en: 'Self-Check: Which ninth emotion was added by later aestheticians like Abhinavagupta to complete the Navarasa?',
      hi: 'स्वयं जांचें: अभिनवगुप्त जैसे आचार्यों ने नवरस को पूर्ण करने के लिए कौन-सा नौवां रस जोड़ा?',
    },
    recallAnswer: {
      en: 'Shanta Rasa (inner tranquility and contemplative peace).',
      hi: 'शांत रस (आंतरिक शांति और समभाव की अनुभूति)।',
    },
    image: '/src/assets/images/monument_konark_wheel_1795925511377.jpg',
    imageAlt: {
      en: 'Carved sandstone temple sculpture depicting rhythmic Indian classical heritage',
      hi: 'शास्त्रीय भारतीय विरासत को दर्शाती नक्काशीदार बलुआ पत्थर की मंदिर कला',
    },
    relatedArticleSlug: 'indian-culture-and-traditions',
  },
  {
    id: 'culture-adv-2',
    level: 'advanced',
    region: { en: 'Sacred Architecture', hi: 'मंदिर स्थापत्य कला' },
    stateFocus: {
      en: 'Odisha, Madhya Pradesh, Tamil Nadu & Karnataka',
      hi: 'ओडिशा, मध्य प्रदेश, तमिलनाडु एवं कर्नाटक',
    },
    title: {
      en: 'Nagara, Dravida, and Vesara: Three Schools of Temple Architecture',
      hi: 'नागर, द्रविड़ और वेसर: भारतीय मंदिर स्थापत्य की तीन शैलियां',
    },
    summary: {
      en: 'Vastu Shilpa treatises classify Indian stone temple architecture into three primary schools: curvilinear Nagara shikharas in the North, stepped Dravida vimanas in the South, and star-plan Vesara in the Deccan.',
      hi: 'वास्तु-शिल्प ग्रंथ भारतीय पाषाण मंदिर स्थापत्य को तीन प्रमुख शैलियों में बांटते हैं: उत्तर की वक्र शिखर नागर शैली, दक्षिण की पिरामिडनुमा द्रविड़ शैली और दक्कन की मिश्रित वेसर शैली।',
    },
    detailedNotes: {
      en: [
        'Nagara Style (Khajuraho, Konark, Modhera): Raised stone platform (jagati), curving Rekha-Prasada shikhara, ribbed stone Amalaka disc, and Kalasha finial.',
        'Dravida Style (Brihadisvara, Mamallapuram, Madurai): Compound enclosure wall with monumental Gopuram gateways, stepped pyramidal Vimana, and octagonal Stupika.',
        'Vesara / Hoysala Style (Pattadakal, Belur, Halebidu): Blends Nagara elevation details with Dravida tiering, often set on soapstone stellate (star-shaped) plinths.',
      ],
      hi: [
        'नागर शैली (खजुराहो, कोणार्क, मोढेरा): ऊंचे जगती चबूतरे पर वक्र रेखीय शिखर, ऊपर खांजेदार "आमलक" और सबसे ऊपर "कलश"।',
        'द्रविड़ शैली (बृहदीश्वर, महाबलीपुरम, मदुरै): चारदीवारी, भव्य प्रवेश द्वार "गोपुरम", सीढ़ीदार "विमान" और अष्टकोणीय स्तूपिका।',
        'वेसर / होयसल शैली (पट्टदकल, बेलूर, हलेबिडु): नागर और द्रविड़ का समन्वय, तथा तारे के आकार की सोपस्टोन (स्टेलाइट) आधार पीठिका।',
      ],
    },
    keyTerms: [
      {
        term: { en: 'Garbhagriha & Shikhara', hi: 'गर्भगृह एवं शिखर' },
        meaning: {
          en: 'Innermost sanctuary chamber and the rising tower directly aligned above it.',
          hi: 'मंदिर का मुख्य आंतरिक गर्भगृह कक्ष और ठीक उसके ऊपर उठती शिखर संरचना।',
        },
      },
      {
        term: { en: 'Gopuram vs. Vimana', hi: 'गोपुरम बनाम विमान' },
        meaning: {
          en: 'Gopuram is the monumental outer gateway; Vimana is the tower directly above the sanctum.',
          hi: 'गोपुरम मंदिर का विशाल बाहरी प्रवेश द्वार होता है, जबकि विमान मुख्य गर्भगृह के ऊपर की मीनार है।',
        },
      },
    ],
    deepInsight: {
      en: 'Pattadakal in Karnataka is an architectural laboratory where 7th–8th century Chalukya artisans built Nagara and Dravida shrines side by side within a single complex.',
      hi: 'कर्नाटक का पट्टदकल एक अनूठी स्थापत्य प्रयोगशाला है जहाँ 7वीं–8वीं सदी के चालुक्य शिल्पियों ने एक ही परिसर में नागर और द्रविड़ दोनों शैलियों के मंदिर बनाए।',
    },
    recallPrompt: {
      en: 'Self-Check: Which hybrid style blends Nagara and Dravida features under Chalukya and Hoysala patronage?',
      hi: 'स्वयं जांचें: चालुक्य और होयसल काल में नागर व द्रविड़ के समन्वय से बनी शैली कौन-सी है?',
    },
    recallAnswer: {
      en: 'Vesara style — seen notably at Pattadakal, Belur, and Halebidu.',
      hi: 'वेसर शैली — जिसके उत्कृष्ट उदाहरण पट्टदकल, बेलूर और हलेबिडु में दिखाई देते हैं।',
    },
    image: '/src/assets/images/monument_hawa_mahal_1795925510269.jpg',
    imageAlt: {
      en: 'Intricate carved sandstone architecture representing Indian heritage craftsmanship',
      hi: 'भारतीय शिल्प कौशल को दर्शाती बारीक नक्काशीदार बलुआ पत्थर वास्तुकला',
    },
    relatedArticleSlug: 'famous-monuments-of-india',
  },
  {
    id: 'culture-adv-3',
    level: 'advanced',
    region: { en: 'UNESCO Intangible Heritage', hi: 'यूनेस्को अमूर्त सांस्कृतिक धरोहर' },
    stateFocus: {
      en: 'Kerala, West Bengal, Gujarat, Rajasthan & Pan-India',
      hi: 'केरल, पश्चिम बंगाल, गुजरात, राजस्थान एवं संपूर्ण भारत',
    },
    title: {
      en: 'India on UNESCO’s Living Intangible Cultural Heritage List',
      hi: 'यूनेस्को की जीवंत अमूर्त सांस्कृतिक धरोहर सूची में भारत',
    },
    summary: {
      en: 'Beyond physical monuments, UNESCO recognizes 15 Indian living knowledge systems—including Kutiyattam, Vedic chanting, Ramlila, Kalbelia, Yoga, Kumbh Mela, Kolkata’s Durga Puja (2021), and Gujarat’s Garba (2023).',
      hi: 'भौतिक स्मारकों के साथ यूनेस्को ने भारत की 15 जीवंत परंपराओं को मान्यता दी है—कुटियाट्टम, वैदिक मंत्रोच्चार, रामलीला, कालबेलिया, योग, कुंभ मेला, कोलकाता की दुर्गा पूजा (2021) और गुजरात का गरबा (2023)।',
    },
    detailedNotes: {
      en: [
        '2008 inscriptions: Kutiyattam (2,000-year-old Sanskrit theatre of Kerala), Vedic chanting tradition, and Ramlila performance cycles.',
        'Regional folk & craft recognitions: Ramman festival (Garhwal Himalayas), Mudiyettu (Kerala), Chhau dance (Jharkhand, Odisha, West Bengal), Kalbelia folk songs (Rajasthan), and Thatheras brass-copper craft (Jandiala Guru, Punjab).',
        'Recent recognitions: Kumbh Mela (2017), Kolkata’s Durga Puja (2021), and Garba of Gujarat (2023).',
      ],
      hi: [
        '2008 में शामिल: केरल का कुटियाट्टम (2,000 वर्ष प्राचीन संस्कृत रंगमंच), वैदिक मंत्रोच्चार और रामलीला।',
        'प्रमुख क्षेत्रीय परंपराएं: उत्तराखंड का रम्माण उत्सव, केरल का मुडियेट्टू, छऊ नृत्य (झारखंड-ओडिशा-बंगाल), राजस्थान का कालबेलिया और पंजाब के ठठेरा शिल्प।',
        'नवीनतम मान्यताएं: कुंभ मेला (2017), कोलकाता की दुर्गा पूजा (2021) और गुजरात का गरबा (2023)।',
      ],
    },
    keyTerms: [
      {
        term: { en: 'Kutiyattam', hi: 'कुटियाट्टम' },
        meaning: {
          en: 'Oldest continuously staged Sanskrit theatre art preserved in Kerala temple Koothambalams.',
          hi: 'केरल के मंदिर कूट्टम्बलमों में संरक्षित विश्व की सबसे प्राचीन जीवित संस्कृत नाट्य परंपरा।',
        },
      },
      {
        term: { en: 'Garbo', hi: 'गरबो' },
        meaning: {
          en: 'Perforated clay lamp pot placed at the center of a Garba circle symbolizing cosmic light.',
          hi: 'गरबा वृत्त के केंद्र में रखा जाने वाला छिद्रयुक्त मिट्टी का दीप-कलश जो जीवन ज्योति का प्रतीक है।',
        },
      },
    ],
    deepInsight: {
      en: 'Chhau dance bridges martial training and classical aesthetics across three eastern states—Purulia (West Bengal), Seraikela (Jharkhand), and Mayurbhanj (Odisha).',
      hi: 'छऊ नृत्य युद्ध कला और शास्त्रीय सौंदर्य का अद्भुत मेल है जो तीन पूर्वी क्षेत्रों—पुरुलिया (बंगाल), सरायकेला (झारखंड) और मयूरभंज (ओडिशा)—में फलता-फूलता है।',
    },
    recallPrompt: {
      en: 'Self-Check: Which living art form was recognized in 2023 after Kolkata’s Durga Puja in 2021?',
      hi: 'स्वयं जांचें: 2021 में दुर्गा पूजा के बाद 2023 में भारत की किस परंपरा को यूनेस्को सूची में स्थान मिला?',
    },
    recallAnswer: {
      en: 'Garba of Gujarat — inscribed in December 2023 for fostering community inclusivity and devotion.',
      hi: 'गुजरात का गरबा — दिसंबर 2023 में सामुदायिक समरसता और भक्तिमय नृत्य परंपरा के रूप में शामिल।',
    },
    image: '/src/assets/images/durga_puja_navratri_1798475790273.jpg',
    imageAlt: {
      en: 'Illuminated Garba earthen lamps, dandiya sticks, and ceremonial blooms honoring UNESCO heritage',
      hi: 'यूनेस्को अमूर्त विरासत गरबा और दुर्गा पूजा का प्रतीक प्रकाशित दीप और पुष्प सज्जा',
    },
    relatedArticleSlug: 'major-indian-festivals',
  },
  {
    id: 'culture-adv-4',
    level: 'advanced',
    region: { en: 'Classical Languages & Wellness Systems', hi: 'शास्त्रीय भाषाएं एवं योग-आयुर्वेद' },
    stateFocus: {
      en: '11 Classical Languages · Yoga, Ayurveda & Kalaripayattu',
      hi: '11 शास्त्रीय भाषाएं · योग, आयुर्वेद एवं कलरिपयट्टु',
    },
    title: {
      en: 'Classical Languages, Epigraphic Scripts, and Wellness Traditions',
      hi: 'शास्त्रीय भाषाएं, प्राचीन लिपियां और योग-आयुर्वेद परंपरा',
    },
    summary: {
      en: 'India’s intellectual heritage spans 11 officially recognized Classical Languages, ancient Brahmi-derived writing scripts, and holistic mind-body sciences like Yoga, Ayurveda, and Kalaripayattu.',
      hi: 'भारत की बौद्धिक विरासत में 11 आधिकारिक शास्त्रीय भाषाएं, ब्राह्मी से विकसित प्राचीन लिपियां तथा योग, आयुर्वेद व कलरिपयट्टु जैसी समग्र जीवन पद्धतियां शामिल हैं।',
    },
    detailedNotes: {
      en: [
        'India’s 11 Classical Languages: Tamil (2004), Sanskrit (2005), Kannada & Telugu (2008), Malayalam (2013), Odia (2014), and Marathi, Pali, Prakrit, Assamese, & Bengali (October 2024).',
        'Patanjali’s Yoga Sutras codified Ashtanga Yoga (eight limbs from Yama & Niyama ethics to Dhyana & Samadhi), while Charaka Samhita and Sushruta Samhita anchored classical Ayurveda and surgery.',
        'Indigenous martial arts such as Kerala’s Kalaripayattu, Manipur’s Thang-Ta, Punjab’s Gatka, and Maharashtra’s Mallakhamb train agility alongside breath control.',
      ],
      hi: [
        'भारत की 11 शास्त्रीय भाषाएं: तमिल (2004), संस्कृत (2005), कन्नड़ व तेलुगु (2008), मलयालम (2013), ओडिया (2014) तथा अक्टूबर 2024 में जुड़ीं मराठी, पाली, प्राकृत, असमिया और बंगाली।',
        'महर्षि पतंजलि के योगसूत्र ने अष्टांग योग (यम-नियम से ध्यान-समाधि तक) की रचना की, जबकि चरक संहिता और सुश्रुत संहिता ने आयुर्वेद व शल्य चिकित्सा की नींव रखी।',
        'केरल का कलरिपयट्टु, मणिपुर का थांग-टा, पंजाब का गतका और महाराष्ट्र का मल्लखंभ श्वास-नियंत्रण और शारीरिक संतुलन की पारंपरिक युद्ध कलाएं हैं।',
      ],
    },
    keyTerms: [
      {
        term: { en: 'Brahmi Script', hi: 'ब्राह्मी लिपि' },
        meaning: {
          en: 'Ancient Ashokan-era writing system ancestral to Devanagari, Tamil, Bengali, and Southeast Asian scripts.',
          hi: 'अशोक काल की प्राचीन लिपि जिससे देवनागरी, तमिल, बंगाली सहित अधिकांश भारतीय लिपियां विकसित हुईं।',
        },
      },
      {
        term: { en: 'Kalaripayattu', hi: 'कलरिपयट्टु' },
        meaning: {
          en: 'Ancient martial and healing discipline of Kerala combining fluid footwork, weapons, and marma points.',
          hi: 'केरल की प्राचीन युद्ध एवं चिकित्सा कला जिसमें चपल पदसंचालन और मर्म चिकित्सा का ज्ञान शामिल है।',
        },
      },
    ],
    deepInsight: {
      en: 'Nearly every major modern South and Southeast Asian alphabet—from Devanagari and Gurmukhi to Kannada, Thai, and Tibetan—traces back geometrically to ancient Brahmi.',
      hi: 'देवनागरी और गुरुमुखी से लेकर कन्नड़, तमिल और तिब्बती तक अधिकांश आधुनिक भारतीय व दक्षिण-पूर्व एशियाई लिपियों की जड़ें प्राचीन ब्राह्मी लिपि में मिलती हैं।',
    },
    recallPrompt: {
      en: 'Self-Check: Which ancient Indian script is the common ancestor of Devanagari, Bengali, Tamil, and Kannada writing systems?',
      hi: 'स्वयं जांचें: देवनागरी, बंगाली, तमिल और कन्नड़ लिपियों की प्राचीन जननी किस लिपि को माना जाता है?',
    },
    recallAnswer: {
      en: 'Brahmi script (deciphered in 1837 by James Prinsep from Ashokan pillar inscriptions).',
      hi: 'ब्राह्मी लिपि (जिसे 1837 में जेम्स प्रिंसेप ने अशोक के अभिलेखों से पढ़ा था)।',
    },
    image: '/src/assets/images/hero_india_heritage_1795925508911.jpg',
    imageAlt: {
      en: 'Golden sandstone heritage colonnade representing timeless Indian classical knowledge',
      hi: 'भारत की चिरंतन शास्त्रीय ज्ञान परंपरा का प्रतीक सुनहरे बलुआ पत्थर का स्थापत्य',
    },
    relatedArticleSlug: 'indian-constitution-and-science',
  },
];
