// Lightweight schedule & visual index for HomePage live festival spotlight (avoids bundling 92 KB of full event guide copy).
import type { LocalizedText, QuizMode, VisualMotif } from "../types/bharat";

export interface FestivalScheduleSummary {
  id: string;
  name: LocalizedText;
  category: string;
  monthNumber: number;
  fixedMonthDay?: string;
  occurrenceDates?: string[];
  quizMode: QuizMode;
  visual: {
    image: string;
    alt: LocalizedText;
    motif: VisualMotif;
  };
}

export const FESTIVAL_SCHEDULE_SUMMARIES: FestivalScheduleSummary[] = [
  {
    "id": "new-year-events",
    "name": {
      "en": "New Year Events & Regional Celebrations",
      "hi": "नववर्ष उत्सव एवं क्षेत्रीय आयोजन"
    },
    "category": "new-year",
    "monthNumber": 1,
    "fixedMonthDay": "01-01",
    "quizMode": "indian-culture",
    "visual": {
      "image": "/src/assets/images/indian_new_year_utsav_1798475791469.jpg",
      "alt": {
        "en": "Traditional Indian New Year kalash with marigold garlands and mango leaves",
        "hi": "गेंदे के फूलों की माला, आम के पत्तों और कलश से सजा भारतीय नववर्ष उत्सव"
      },
      "motif": "gk-heritage"
    }
  },
  {
    "id": "makar-sankranti",
    "name": {
      "en": "Makar Sankranti",
      "hi": "मकर संक्रांति"
    },
    "category": "harvest-solar",
    "monthNumber": 1,
    "fixedMonthDay": "01-14",
    "quizMode": "indian-culture",
    "visual": {
      "image": "/src/assets/images/indian_spices_thali_1798475791563.jpg",
      "alt": {
        "en": "Festive Indian brass harvest platter accompanied by regional winter sweets",
        "hi": "मकर संक्रांति फसल पर्व के पारंपरिक भारतीय पकवान और उत्सव थाली"
      },
      "motif": "biryani"
    }
  },
  {
    "id": "vasant-panchami",
    "name": {
      "en": "Vasant Panchami",
      "hi": "वसंत पंचमी"
    },
    "category": "major-festival",
    "monthNumber": 1,
    "occurrenceDates": [
      "2026-01-23",
      "2027-02-11",
      "2028-01-31"
    ],
    "quizMode": "indian-culture",
    "visual": {
      "image": "/src/assets/images/indian_culture_dance_1797079776595.jpg",
      "alt": {
        "en": "Classical music, silk attire, and brass lamp honoring Goddess Saraswati on Vasant Panchami",
        "hi": "वसंत पंचमी पर माँ सरस्वती की आराधना का प्रतीक शास्त्रीय कला और पीतल का दीप"
      },
      "motif": "gk-dance"
    }
  },
  {
    "id": "republic-day",
    "name": {
      "en": "Republic Day",
      "hi": "गणतंत्र दिवस"
    },
    "category": "national",
    "monthNumber": 1,
    "fixedMonthDay": "01-26",
    "quizMode": "india-gk",
    "visual": {
      "image": "/src/assets/images/republic_day_parade_1798475790340.jpg",
      "alt": {
        "en": "Ceremonial Kartavya Path boulevard in New Delhi adorned for Republic Day",
        "hi": "गणतंत्र दिवस समारोह के लिए सजा नई दिल्ली का भव्य कर्तव्य पथ मार्ग"
      },
      "motif": "gk-constitution"
    }
  },
  {
    "id": "maha-shivratri",
    "name": {
      "en": "Maha Shivratri",
      "hi": "महाशिवरात्रि"
    },
    "category": "devotional-vrat",
    "monthNumber": 2,
    "occurrenceDates": [
      "2026-02-15",
      "2027-03-06",
      "2028-02-23"
    ],
    "quizMode": "indian-culture",
    "visual": {
      "image": "/src/assets/images/monument_konark_wheel_1795925511377.jpg",
      "alt": {
        "en": "Intricately carved ancient stone temple heritage glowing softly on Maha Shivratri",
        "hi": "महाशिवरात्रि पर प्राचीन पत्थर मंदिर की भव्य नक्काशी और आध्यात्मिक आभा"
      },
      "motif": "konark"
    }
  },
  {
    "id": "holi",
    "name": {
      "en": "Holi",
      "hi": "होली"
    },
    "category": "major-festival",
    "monthNumber": 3,
    "occurrenceDates": [
      "2026-03-04",
      "2027-03-22",
      "2028-03-11"
    ],
    "quizMode": "indian-culture",
    "visual": {
      "image": "/src/assets/images/holi_festival_colors_1798475789468.jpg",
      "alt": {
        "en": "Vibrant crimson, yellow, and emerald gulal color bowls prepared for Holi",
        "hi": "होली रंगोत्सव के लिए सजाए गए गुलाल के चटख लाल, पीले और हरे रंग"
      },
      "motif": "gk-heritage"
    }
  },
  {
    "id": "gudi-padwa",
    "name": {
      "en": "Gudi Padwa",
      "hi": "गुड़ी पड़वा"
    },
    "category": "new-year",
    "monthNumber": 3,
    "occurrenceDates": [
      "2026-03-19",
      "2027-04-07",
      "2028-03-27"
    ],
    "quizMode": "guess-state",
    "visual": {
      "image": "/src/assets/images/indian_new_year_utsav_1798475791469.jpg",
      "alt": {
        "en": "Festive New Year courtyard decorated with marigold toran and brass kalash",
        "hi": "गेंदे के तोरण और पीतल के कलश से सजा पारंपरिक गुड़ी पड़वा नववर्ष उत्सव"
      },
      "motif": "state-maharashtra"
    }
  },
  {
    "id": "ugadi",
    "name": {
      "en": "Ugadi",
      "hi": "उगादि"
    },
    "category": "new-year",
    "monthNumber": 3,
    "occurrenceDates": [
      "2026-03-19",
      "2027-04-07",
      "2028-03-27"
    ],
    "quizMode": "indian-food",
    "visual": {
      "image": "/src/assets/images/indian_new_year_utsav_1798475791469.jpg",
      "alt": {
        "en": "Mango-leaf doorway toran, marigold blooms, and rangoli welcoming Ugadi",
        "hi": "उगादि नववर्ष के स्वागत में आम के पत्तों का तोरण, गेंदे के फूल और रंगोली"
      },
      "motif": "gk-heritage"
    }
  },
  {
    "id": "gangaur",
    "name": {
      "en": "Gangaur",
      "hi": "गणगौर"
    },
    "category": "major-festival",
    "monthNumber": 3,
    "occurrenceDates": [
      "2026-03-21",
      "2027-04-09",
      "2028-03-29"
    ],
    "quizMode": "guess-state",
    "visual": {
      "image": "/src/assets/images/monument_hawa_mahal_1795925510269.jpg",
      "alt": {
        "en": "Jaipur Hawa Mahal facade where Rajasthan hosts royal Gangaur processions",
        "hi": "जयपुर का हवा महल जहाँ राजस्थान का भव्य गणगौर उत्सव मनाया जाता है"
      },
      "motif": "hawa-mahal"
    }
  },
  {
    "id": "navratri",
    "name": {
      "en": "Navratri",
      "hi": "नवरात्रि"
    },
    "category": "major-festival",
    "monthNumber": 4,
    "occurrenceDates": [
      "2026-10-11",
      "2027-04-07",
      "2027-09-30",
      "2028-03-27",
      "2028-09-19"
    ],
    "quizMode": "indian-culture",
    "visual": {
      "image": "/src/assets/images/durga_puja_navratri_1798475790273.jpg",
      "alt": {
        "en": "Glowing Garba earthen lamps, decorated dandiya sticks, and festive marigold petals for Navratri",
        "hi": "नवरात्रि गरबा के लिए सजाए गए मिट्टी के दीप, डांडिया और गेंदे की पंखुड़ियाँ"
      },
      "motif": "gk-heritage"
    }
  },
  {
    "id": "ram-navami",
    "name": {
      "en": "Ram Navami",
      "hi": "रामनवमी"
    },
    "category": "devotional-vrat",
    "monthNumber": 4,
    "occurrenceDates": [
      "2026-03-26",
      "2027-04-15",
      "2028-04-03"
    ],
    "quizMode": "indian-culture",
    "visual": {
      "image": "/src/assets/images/hero_india_heritage_1795925508911.jpg",
      "alt": {
        "en": "Warm sandstone Indian temple arches at sunrise on Ram Navami",
        "hi": "रामनवमी के प्रातःकाल में बलुआ पत्थर के भव्य भारतीय मंदिर मेहराब"
      },
      "motif": "india-heritage"
    }
  },
  {
    "id": "hanuman-jayanti",
    "name": {
      "en": "Hanuman Jayanti",
      "hi": "हनुमान जयंती"
    },
    "category": "devotional-vrat",
    "monthNumber": 4,
    "occurrenceDates": [
      "2026-04-02",
      "2027-04-20",
      "2028-04-09"
    ],
    "quizMode": "indian-culture",
    "visual": {
      "image": "/src/assets/images/indian_monument_qutub_1797079777146.jpg",
      "alt": {
        "en": "Carved Indian sandstone heritage archways illuminated in morning glow",
        "hi": "प्रातःकालीन आभा में नक्काशीदार भारतीय विरासत स्थापत्य"
      },
      "motif": "monument-qutub"
    }
  },
  {
    "id": "baisakhi",
    "name": {
      "en": "Baisakhi (Vaisakhi)",
      "hi": "बैसाखी"
    },
    "category": "harvest-solar",
    "monthNumber": 4,
    "fixedMonthDay": "04-14",
    "quizMode": "guess-state",
    "visual": {
      "image": "/src/assets/images/indian_spices_thali_1798475791563.jpg",
      "alt": {
        "en": "Rich traditional festive harvest thali celebrated during Baisakhi",
        "hi": "बैसाखी फसल कटाई उत्सव पर सजाई गई पारंपरिक भारतीय थाली"
      },
      "motif": "biryani"
    }
  },
  {
    "id": "vishu",
    "name": {
      "en": "Vishu",
      "hi": "विशु"
    },
    "category": "new-year",
    "monthNumber": 4,
    "occurrenceDates": [
      "2026-04-14",
      "2027-04-15",
      "2028-04-14"
    ],
    "quizMode": "guess-state",
    "visual": {
      "image": "/src/assets/images/indian_geography_backwaters_1797079774881.jpg",
      "alt": {
        "en": "Lush palm-fringed Kerala backwaters celebrating solar New Year Vishu",
        "hi": "विशु सौर नववर्ष के अवसर पर केरल के हरे-भरे बैकवाटर और नारियल के वृक्ष"
      },
      "motif": "state-kerala"
    }
  },
  {
    "id": "akshaya-tritiya",
    "name": {
      "en": "Akshaya Tritiya",
      "hi": "अक्षय तृतीया"
    },
    "category": "major-festival",
    "monthNumber": 5,
    "occurrenceDates": [
      "2026-04-19",
      "2027-05-09",
      "2028-04-27"
    ],
    "quizMode": "indian-culture",
    "visual": {
      "image": "/src/assets/images/indian_new_year_utsav_1798475791469.jpg",
      "alt": {
        "en": "Auspicious brass kalash and fresh marigold blossoms for Akshaya Tritiya",
        "hi": "अक्षय तृतीया के शुभ अवसर पर पीतल का कलश और गेंदे के पुष्प"
      },
      "motif": "gk-heritage"
    }
  },
  {
    "id": "teej",
    "name": {
      "en": "Teej (Hariyali & Kajari Teej)",
      "hi": "तीज (हरियाली व कजरी तीज)"
    },
    "category": "devotional-vrat",
    "monthNumber": 7,
    "occurrenceDates": [
      "2026-08-15",
      "2027-08-04",
      "2028-07-24"
    ],
    "quizMode": "indian-culture",
    "visual": {
      "image": "/src/assets/images/indian_states_rajasthan_1797079775870.jpg",
      "alt": {
        "en": "Colorful Rajasthani fort hills during lush monsoon Teej celebrations",
        "hi": "सावन तीज के अवसर पर राजस्थान के हरे-भरे पर्वतीय दुर्ग का दृश्य"
      },
      "motif": "state-rajasthan"
    }
  },
  {
    "id": "raksha-bandhan",
    "name": {
      "en": "Raksha Bandhan",
      "hi": "रक्षा बंधन"
    },
    "category": "major-festival",
    "monthNumber": 8,
    "occurrenceDates": [
      "2026-08-28",
      "2027-08-17",
      "2028-08-05"
    ],
    "quizMode": "indian-culture",
    "visual": {
      "image": "/src/assets/images/holi_festival_colors_1798475789468.jpg",
      "alt": {
        "en": "Vibrant festive colors and celebration sweets marking Raksha Bandhan",
        "hi": "रक्षा बंधन के शुभ अवसर पर उत्सव के चटख रंग और पारंपरिक मिठास"
      },
      "motif": "gk-heritage"
    }
  },
  {
    "id": "independence-day",
    "name": {
      "en": "Independence Day",
      "hi": "स्वतंत्रता दिवस"
    },
    "category": "national",
    "monthNumber": 8,
    "fixedMonthDay": "08-15",
    "quizMode": "india-gk",
    "visual": {
      "image": "/src/assets/images/india_gk_heritage_1797079774812.jpg",
      "alt": {
        "en": "India Gate monument bathed in golden sunrise light for Independence Day",
        "hi": "स्वतंत्रता दिवस की सुनहरी सुबह में आलोकित इंडिया गेट स्मारक"
      },
      "motif": "gk-constitution"
    }
  },
  {
    "id": "hartalika-teej",
    "name": {
      "en": "Hartalika Teej",
      "hi": "हरतालिका तीज"
    },
    "category": "devotional-vrat",
    "monthNumber": 8,
    "occurrenceDates": [
      "2026-09-14",
      "2027-09-03",
      "2028-08-22"
    ],
    "quizMode": "indian-culture",
    "visual": {
      "image": "/src/assets/images/indian_new_year_utsav_1798475791469.jpg",
      "alt": {
        "en": "Ceremonial floral rangoli and brass vessels prepared for Hartalika Teej",
        "hi": "हरतालिका तीज व्रत पूजन के लिए सजी पुष्प रंगोली और पारंपरिक कलश"
      },
      "motif": "gk-heritage"
    }
  },
  {
    "id": "janmashtami",
    "name": {
      "en": "Krishna Janmashtami",
      "hi": "कृष्ण जन्माष्टमी"
    },
    "category": "major-festival",
    "monthNumber": 8,
    "occurrenceDates": [
      "2026-09-04",
      "2027-08-25",
      "2028-08-13"
    ],
    "quizMode": "indian-culture",
    "visual": {
      "image": "/src/assets/images/indian_culture_dance_1797079776595.jpg",
      "alt": {
        "en": "Classical silk attire and ceremonial lamp celebrating Krishna Janmashtami music and dance",
        "hi": "कृष्ण जन्माष्टमी के रास-नृत्य और भक्ति संगीत का प्रतीक पारंपरिक वेशभूषा व दीप"
      },
      "motif": "gk-dance"
    }
  },
  {
    "id": "ganesh-chaturthi",
    "name": {
      "en": "Ganesh Chaturthi",
      "hi": "गणेश चतुर्थी"
    },
    "category": "major-festival",
    "monthNumber": 9,
    "occurrenceDates": [
      "2026-09-14",
      "2027-09-04",
      "2028-08-23"
    ],
    "quizMode": "guess-state",
    "visual": {
      "image": "/src/assets/images/indian_festivals_diwali_1797079774338.jpg",
      "alt": {
        "en": "Marigold garlands and glowing oil lamps welcoming Ganesh Chaturthi",
        "hi": "गणेश चतुर्थी के स्वागत में गेंदे की मालाएं और प्रज्वलित मिट्टी के दीये"
      },
      "motif": "state-maharashtra"
    }
  },
  {
    "id": "durga-puja",
    "name": {
      "en": "Durga Puja",
      "hi": "दुर्गा पूजा"
    },
    "category": "major-festival",
    "monthNumber": 10,
    "occurrenceDates": [
      "2026-10-17",
      "2027-10-05",
      "2028-09-24"
    ],
    "quizMode": "indian-culture",
    "visual": {
      "image": "/src/assets/images/durga_puja_navratri_1798475790273.jpg",
      "alt": {
        "en": "Illuminated ceremonial pandal lamps and marigold flowers for Durga Puja",
        "hi": "दुर्गा पूजा उत्सव के लिए प्रज्वलित आरती दीप और गेंदे के फूलों की सज्जा"
      },
      "motif": "gk-heritage"
    }
  },
  {
    "id": "dussehra",
    "name": {
      "en": "Dussehra (Vijayadashami)",
      "hi": "दशहरा (विजयादशमी)"
    },
    "category": "major-festival",
    "monthNumber": 10,
    "occurrenceDates": [
      "2026-10-20",
      "2027-10-09",
      "2028-09-27"
    ],
    "quizMode": "indian-culture",
    "visual": {
      "image": "/src/assets/images/hero_india_heritage_1795925508911.jpg",
      "alt": {
        "en": "Grand heritage palace courtyard illuminated for autumn Dussehra celebrations",
        "hi": "दशहरा विजयादशमी उत्सव के अवसर पर सजा भव्य भारतीय विरासत प्रांगण"
      },
      "motif": "india-heritage"
    }
  },
  {
    "id": "gandhi-jayanti",
    "name": {
      "en": "Gandhi Jayanti",
      "hi": "गांधी जयंती"
    },
    "category": "national",
    "monthNumber": 10,
    "fixedMonthDay": "10-02",
    "quizMode": "india-gk",
    "visual": {
      "image": "/src/assets/images/india_gk_heritage_1797079774812.jpg",
      "alt": {
        "en": "Peaceful morning light at New Delhi memorial honoring Gandhi Jayanti",
        "hi": "गांधी जयंती पर नई दिल्ली के ऐतिहासिक स्मारक की शांत प्रभात छवि"
      },
      "motif": "gk-constitution"
    }
  },
  {
    "id": "karwa-chauth",
    "name": {
      "en": "Karwa Chauth",
      "hi": "करवा चौथ"
    },
    "category": "devotional-vrat",
    "monthNumber": 10,
    "occurrenceDates": [
      "2026-10-29",
      "2027-10-18",
      "2028-10-06"
    ],
    "quizMode": "indian-culture",
    "visual": {
      "image": "/src/assets/images/indian_festivals_diwali_1797079774338.jpg",
      "alt": {
        "en": "Warm glowing earthen lamps and marigold petals during Karwa Chauth twilight",
        "hi": "करवा चौथ की संध्या में प्रज्वलित दीये और गेंदे की सजावट"
      },
      "motif": "gk-heritage"
    }
  },
  {
    "id": "dhanteras",
    "name": {
      "en": "Dhanteras",
      "hi": "धनतेरस"
    },
    "category": "major-festival",
    "monthNumber": 10,
    "occurrenceDates": [
      "2026-11-06",
      "2027-10-27",
      "2028-10-15"
    ],
    "quizMode": "indian-culture",
    "visual": {
      "image": "/src/assets/images/indian_festivals_diwali_1797079774338.jpg",
      "alt": {
        "en": "Earthen oil lamps illuminating thresholds for auspicious Dhanteras",
        "hi": "धनतेरस के शुभ अवसर पर घर की देहरी पर जगमगाते मिट्टी के दीये"
      },
      "motif": "gk-heritage"
    }
  },
  {
    "id": "naraka-chaturdashi",
    "name": {
      "en": "Naraka Chaturdashi (Chhoti Diwali)",
      "hi": "नरक चतुर्दशी (छोटी दिवाली)"
    },
    "category": "major-festival",
    "monthNumber": 10,
    "occurrenceDates": [
      "2026-11-07",
      "2027-10-28",
      "2028-10-16"
    ],
    "quizMode": "indian-culture",
    "visual": {
      "image": "/src/assets/images/indian_festivals_diwali_1797079774338.jpg",
      "alt": {
        "en": "Rows of warm glowing clay diyas for Chhoti Diwali night",
        "hi": "नरक चतुर्दशी (छोटी दिवाली) पर कतारबद्ध जगमगाते मिट्टी के दीये"
      },
      "motif": "gk-heritage"
    }
  },
  {
    "id": "diwali",
    "name": {
      "en": "Diwali (Deepavali)",
      "hi": "दीपावली (दिवाली)"
    },
    "category": "major-festival",
    "monthNumber": 11,
    "occurrenceDates": [
      "2026-11-08",
      "2027-10-29",
      "2028-10-17"
    ],
    "quizMode": "indian-culture",
    "visual": {
      "image": "/src/assets/images/indian_festivals_diwali_1797079774338.jpg",
      "alt": {
        "en": "Traditional Diwali clay diyas glowing over colorful rangoli and marigold flowers",
        "hi": "रंगोली और गेंदे के फूलों के बीच जगमगाते दीपावली के पारंपरिक मिट्टी के दीये"
      },
      "motif": "gk-heritage"
    }
  },
  {
    "id": "govardhan-puja",
    "name": {
      "en": "Govardhan Puja (Annakut)",
      "hi": "गोवर्धन पूजा (अन्नकूट)"
    },
    "category": "major-festival",
    "monthNumber": 11,
    "occurrenceDates": [
      "2026-11-09",
      "2027-10-30",
      "2028-10-18"
    ],
    "quizMode": "indian-food",
    "visual": {
      "image": "/src/assets/images/indian_spices_thali_1798475791563.jpg",
      "alt": {
        "en": "Traditional vegetarian feast platter celebrating Annakut and Govardhan Puja",
        "hi": "गोवर्धन पूजा और अन्नकूट महाभोज को समर्पित पारंपरिक शाकाहारी थाली"
      },
      "motif": "biryani"
    }
  },
  {
    "id": "bhai-dooj",
    "name": {
      "en": "Bhai Dooj",
      "hi": "भाई दूज"
    },
    "category": "major-festival",
    "monthNumber": 11,
    "occurrenceDates": [
      "2026-11-11",
      "2027-10-31",
      "2028-10-19"
    ],
    "quizMode": "indian-culture",
    "visual": {
      "image": "/src/assets/images/indian_spices_thali_1798475791563.jpg",
      "alt": {
        "en": "Festive home-cooked Indian platter celebrating Bhai Dooj hospitality",
        "hi": "भाई दूज के पारिवारिक सहभोज के लिए सजा पारंपरिक भारतीय पकवान थाल"
      },
      "motif": "biryani"
    }
  },
  {
    "id": "chhath-puja",
    "name": {
      "en": "Chhath Puja",
      "hi": "छठ पूजा"
    },
    "category": "harvest-solar",
    "monthNumber": 11,
    "occurrenceDates": [
      "2026-11-15",
      "2027-11-04",
      "2028-10-23"
    ],
    "quizMode": "guess-state",
    "visual": {
      "image": "/src/assets/images/chhath_puja_sunrise_1798475792092.jpg",
      "alt": {
        "en": "Golden sunrise over tranquil riverbanks with bamboo baskets and lamps during Chhath Puja",
        "hi": "छठ पूजा पर पावन नदी घाट, सूर्य अर्घ्य, बांस के सूप और सूर्योदय की स्वर्णिम छटा"
      },
      "motif": "gk-rivers"
    }
  }
];
