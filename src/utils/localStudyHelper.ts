import { KNOWLEDGE_ARTICLES } from '../data/articles';
import { CULTURE_STUDY_MODULES } from '../data/cultureStudy';
import type { Lang } from '../types/bharat';

interface FactEntry {
  keywords: string[];
  reply: {
    en: string;
    hi: string;
  };
}

const INDIA_QUICK_FACTS: FactEntry[] = [
  {
    keywords: ['taj mahal', 'tajmahal', 'agra', 'mumtaz', 'shah jahan', 'ताजमहल', 'आगरा'],
    reply: {
      en: 'The Taj Mahal is located in Agra, Uttar Pradesh, along the southern bank of the Yamuna River. Built between 1632 and 1648 by Mughal emperor Shah Jahan using Makrana marble and pietra dura inlay, it is a UNESCO World Heritage Site. (Fun fact: its four outer minarets tilt slightly outward to protect the main tomb during earthquakes.)',
      hi: 'ताजमहल उत्तर प्रदेश के आगरा शहर में यमुना नदी के दक्षिणी तट पर स्थित है। 1632 से 1648 के बीच मुगल सम्राट शाहजहां द्वारा मकराना संगमरमर से निर्मित यह यूनेस्को विश्व धरोहर स्थल है। (रोचक तथ्य: भूकंप से मुख्य गुंबद को सुरक्षित रखने के लिए इसकी चारों बाहरी मीनारें हल्की बाहर की ओर झुकी हैं।)',
    },
  },
  {
    keywords: ['hawa mahal', 'jaipur', 'jharokha', 'हवा महल', 'जयपुर'],
    reply: {
      en: 'Hawa Mahal stands in Jaipur, Rajasthan. Built in 1799 by Maharaja Sawai Pratap Singh and designed by Lal Chand Ustad in the shape of Krishna’s crown, its 953 honeycomb jharokhas draw cool desert breezes inward via the Venturi effect.',
      hi: 'हवा महल जयपुर, राजस्थान में स्थित है। 1799 में महाराजा सवाई प्रताप सिंह द्वारा निर्मित और लाल चंद उस्ताद द्वारा कृष्ण के मुकुट के आकार में डिज़ाइन की गई इस पांच मंजिला इमारत के 953 झरोखे भीतर प्राकृतिक ठंडक बनाए रखते हैं।',
    },
  },
  {
    keywords: ['konark', 'sun temple', 'odisha', 'चक्र', 'कोणार्क', 'सूर्य मंदिर'],
    reply: {
      en: 'The 13th-century Konark Sun Temple is located in Konark, Odisha (built ~1250 CE by King Narasimhadeva I). Designed as Surya’s stone chariot with seven horses and 24 carved wheels, its wheels function as accurate sundials—and appear on India’s ₹10 note.',
      hi: '13वीं सदी का कोणार्क सूर्य मंदिर ओडिशा के कोणार्क में स्थित है (लगभग 1250 ईस्वी, राजा नरसिंहदेव प्रथम)। सात घोड़ों और 24 नक्काशीदार पहियों वाले पत्थर के रथ के रूप में बने इस मंदिर के पहिये धूपघड़ी का कार्य करते हैं और भारतीय ₹10 के नोट पर भी अंकित हैं।',
    },
  },
  {
    keywords: ['qutub', 'qutb', 'minar', 'mehrauli', 'iron pillar', 'कुतुब', 'लौह स्तंभ'],
    reply: {
      en: 'Qutub Minar is in Mehrauli, New Delhi. Standing 72.5 metres tall in red sandstone and marble, it is the world’s tallest brick minaret, and its courtyard houses the 4th-century rust-resistant Gupta Iron Pillar.',
      hi: 'कुतुब मीनार नई दिल्ली के महरौली में स्थित है। 72.5 मीटर ऊंची यह ईंटों की विश्व की सबसे ऊंची मीनार है, और इसके प्रांगण में चौथी सदी का जंग-रहित गुप्तकालीन लौह स्तंभ भी खड़ा है।',
    },
  },
  {
    keywords: ['ajanta', 'ellora', 'caves', 'aurangabad', 'sambhajinagar', 'अजंता', 'एलोरा'],
    reply: {
      en: 'The Ajanta and Ellora Caves are in Chhatrapati Sambhajinagar district, Maharashtra. Ajanta features 30 rock-cut Buddhist caves famous for mineral-pigment Jataka murals dating back to the 2nd century BCE.',
      hi: 'अजंता और एलोरा की गुफाएं महाराष्ट्र के छत्रपति संभाजीनगर जिले में स्थित हैं। अजंता की 30 शैलकृत बौद्ध गुफाएं दूसरी सदी ईसा पूर्व तक के खनिज रंगों वाले जातक भित्तिचित्रों के लिए विश्व प्रसिद्ध हैं।',
    },
  },
  {
    keywords: ['brihadisvara', 'brihadeeswarar', 'thanjavur', 'chola', 'बृहदीश्वर', 'चोल', 'तंजावुर'],
    reply: {
      en: 'Brihadisvara Temple is in Thanjavur, Tamil Nadu. Completed in 1010 CE under Raja Raja Chola I, it is built entirely of interlocking granite without mortar and crowned by a 66-metre Dravidian vimana.',
      hi: 'बृहदीश्वर मंदिर तमिलनाडु के तंजावुर में स्थित है। 1010 ईस्वी में राजराजा चोल प्रथम द्वारा पूर्णतः ग्रेनाइट पत्थर से बिना गारे के बना यह मंदिर 66 मीटर ऊंचे द्रविड़ विमान के लिए प्रसिद्ध है।',
    },
  },
  {
    keywords: ['capital', 'states', '28 states', 'uttarakhand', 'himachal', 'dispur', 'jaipur', 'gandhinagar', 'राजधानी', 'राज्य'],
    reply: {
      en: 'India has 28 States and 8 Union Territories. Study tip: group capitals by shared or seasonal pairs first—Chandigarh serves both Punjab and Haryana; Himachal Pradesh uses Shimla (summer) & Dharamshala (winter); Rajasthan is the largest state by area (capital: Jaipur); Assam’s capital is Dispur.',
      hi: 'भारत में 28 राज्य और 8 केंद्र शासित प्रदेश हैं। याद रखने की आसान ट्रिक: पहले साझा व मौसमी राजधानियां अलग करें—चंडीगढ़ (पंजाब और हरियाणा की साझा राजधानी), हिमाचल प्रदेश (शिमला ग्रीष्म व धर्मशाला शीत), राजस्थान (क्षेत्रफल में सबसे बड़ा, राजधानी जयपुर) और असम (दिसपुर)।',
    },
  },
  {
    keywords: ['constitution', '26 november', '26 january', 'ambedkar', 'संविधान', 'अंबेडकर'],
    reply: {
      en: 'The Constituent Assembly formally adopted the Constitution of India on 26 November 1949 (Constitution Day), and it came into full effect on 26 January 1950 (Republic Day).',
      hi: 'संविधान सभा ने 26 नवंबर 1949 को भारत का संविधान अपनाया (संविधान दिवस), और यह 26 जनवरी 1950 को पूर्णतः लागू हुआ (गणतंत्र दिवस)।',
    },
  },
  {
    keywords: ['godavari', 'dakshin ganga', 'river', 'rivers', 'गोदावरी', 'दक्षिण गंगा', 'नदी'],
    reply: {
      en: 'The Godavari River is called "Dakshin Ganga" and is Peninsular India’s longest river (~1,465 km), flowing from Maharashtra to the Bay of Bengal. Remember: Narmada and Tapi are major west-flowing rivers into the Arabian Sea.',
      hi: 'गोदावरी को "दक्षिण गंगा" कहा जाता है और यह प्रायद्वीपीय भारत की सबसे लंबी नदी (~1,465 किमी) है। वहीं नर्मदा और तापी भ्रंश घाटियों से होते हुए पश्चिम की ओर अरब सागर में गिरती हैं।',
    },
  },
  {
    keywords: ['dance', 'bharatanatyam', 'kathak', 'kathakali', 'sattriya', 'odissi', 'kuchipudi', 'manipuri', 'mohiniyattam', 'नृत्य', 'भरतनाट्यम', 'कथक', 'सत्त्रिया'],
    reply: {
      en: 'India’s 8 recognized classical dances are Bharatanatyam (Tamil Nadu), Kathak (North India), Kathakali & Mohiniyattam (Kerala), Kuchipudi (Andhra Pradesh), Odissi (Odisha), Manipuri (Manipur), and Sattriya (Assam).',
      hi: 'भारत के 8 शास्त्रीय नृत्य हैं: भरतनाट्यम (तमिलनाडु), कथक (उत्तर भारत), कथकली और मोहिनीअट्टम (केरल), कुचिपुड़ी (आंध्र प्रदेश), ओडिसी (ओडिशा), मणिपुरी (मणिपुर) और सत्त्रिया (असम)।',
    },
  },
  {
    keywords: ['food', 'dosa', 'biryani', 'dhokla', 'litti', 'rogan', 'mishti', 'cuisine', 'व्यंजन', 'डोसा', 'बिरयानी', 'ढोकला', 'लिट्टी'],
    reply: {
      en: 'Quick cuisine map: Masala Dosa (Udupi, Karnataka), Hyderabadi Dum Biryani (Telangana), Litti Chokha (Bihar & Jharkhand), Khaman Dhokla (Gujarat), Rogan Josh (Kashmir), and terracotta-set Mishti Doi (West Bengal).',
      hi: 'भारतीय व्यंजन मानचित्र: मसाला डोसा (उडुपी, कर्नाटक), हैदराबादी दम बिरयानी (तेलंगाना), लिट्टी चोखा (बिहार व झारखंड), खमण ढोकला (गुजरात), रोगन जोश (कश्मीर) और मिष्टी दोई (पश्चिम बंगाल)।',
    },
  },
  {
    keywords: ['chandrayaan', 'isro', 'space', 'moon', 'चंद्रयान', 'इसरो'],
    reply: {
      en: 'On 23 August 2023, ISRO’s Chandrayaan-3 Vikram lander made India the first country to soft-land near the lunar south pole (Shiv Shakti Point)—now celebrated as National Space Day.',
      hi: '23 अगस्त 2023 को इसरो के चंद्रयान-3 के विक्रम लैंडर ने चंद्रमा के दक्षिणी ध्रुव के पास (शिव शक्ति पॉइंट) सफल लैंडिंग कर भारत को यह उपलब्धि हासिल करने वाला पहला देश बनाया।',
    },
  },
];

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2);
}

/**
 * Generates an accurate bilingual study answer from Bharat QuizVerse's curated knowledge base
 * when the live Gemini endpoint is unavailable (e.g., static preview or missing API key).
 */
export function answerFromLocalStudyKnowledge(
  prompt: string,
  lang: Lang,
  context?: { pageTitle?: string; quizTitle?: string },
): string {
  const normalized = prompt.toLowerCase().trim();

  // 1. Direct fact dictionary match
  let bestFact: FactEntry | null = null;
  let bestFactScore = 0;

  for (const fact of INDIA_QUICK_FACTS) {
    let score = 0;
    for (const kw of fact.keywords) {
      if (normalized.includes(kw)) {
        score += kw.length + 3;
      }
    }
    if (score > bestFactScore) {
      bestFactScore = score;
      bestFact = fact;
    }
  }

  if (bestFact && bestFactScore >= 3) {
    return bestFact.reply[lang];
  }

  // 2. Search across Indian Culture Study modules and Knowledge Hub articles
  const tokens = tokenize(prompt);
  let bestContentReply: string | null = null;
  let bestContentScore = 0;

  for (const mod of CULTURE_STUDY_MODULES) {
    const termsText = mod.keyTerms.map((k) => `${k.term[lang]} ${k.meaning[lang]}`).join(' ');
    const haystack = `${mod.title[lang]} ${mod.region[lang]} ${mod.stateFocus?.[lang] ?? ''} ${mod.summary[lang]} ${mod.detailedNotes[lang].join(' ')} ${termsText} ${mod.deepInsight[lang]} ${mod.title.en} ${mod.summary.en}`.toLowerCase();
    let score = 0;
    for (const token of tokens) {
      if (haystack.includes(token)) {
        score += 1;
      }
    }
    if (score > bestContentScore) {
      bestContentScore = score;
      bestContentReply = `${mod.title[lang]}: ${mod.summary[lang]} ${mod.detailedNotes[lang][0] ?? mod.deepInsight[lang]}`;
    }
  }

  for (const article of KNOWLEDGE_ARTICLES) {
    const secText = article.sections
      .map((s) => `${s.h2[lang]} ${s.paragraphs[lang].join(' ')}`)
      .join(' ');
    const haystack = `${article.title[lang]} ${article.subtitle[lang]} ${article.intro[lang]} ${article.keyFacts[lang].join(' ')} ${secText} ${article.title.en} ${article.intro.en}`.toLowerCase();
    let score = 0;
    for (const token of tokens) {
      if (haystack.includes(token)) {
        score += 1;
      }
    }
    if (score > bestContentScore) {
      bestContentScore = score;
      bestContentReply = `${article.title[lang]} — ${article.intro[lang]} (${article.keyFacts[lang][0]})`;
    }
  }

  if (bestContentReply && bestContentScore >= 1) {
    return bestContentReply;
  }

  // 3. Helpful contextual guidance fallback
  const activeScreen = context?.quizTitle || context?.pageTitle;
  if (lang === 'hi') {
    return activeScreen
      ? `मैं ${activeScreen} से जुड़े भारतीय राज्यों, स्मारकों (जैसे ताजमहल, हवा महल, कोणार्क), शास्त्रीय नृत्य-संगीत, त्योहारों, भूगोल और व्यंजनों में आपकी मदद कर सकता हूँ। कृपया कोई स्पष्ट विषय या स्मारक का नाम पूछें!`
      : 'मैं भारत के 28 राज्यों और राजधानियों, प्रसिद्ध स्मारकों (ताजमहल, हवा महल, कोणार्क, अजंता), भारतीय संस्कृति, त्योहारों, नदियों और क्षेत्रीय व्यंजनों के बारे में तुरंत जानकारी दे सकता हूँ। कोई भी विषय पूछें!';
  }

  return activeScreen
    ? `I can help with facts while you explore ${activeScreen}—ask me about any Indian state capital, monument (like Taj Mahal, Hawa Mahal, or Konark), classical dance, festival, river, or regional dish!`
    : 'I can help you study India’s 28 states & capitals, famous monuments (Taj Mahal, Konark, Hawa Mahal, Ajanta), classical culture, festivals, geography, and cuisine. Ask about any Indian topic!';
}
