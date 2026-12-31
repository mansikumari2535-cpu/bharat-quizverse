import {
  FESTIVAL_SCHEDULE_SUMMARIES,
  type FestivalScheduleSummary,
} from '../data/festivalScheduleMeta';
import type { Lang, LocalizedText } from '../types/bharat';
import { getScheduledEvents, type ScheduledFestivalEvent } from './eventSchedule';
import { getLocalDateKey } from './quizEngine';

export type LightingThemeId =
  | 'starlight-garland'
  | 'tricolor-lights'
  | 'gulal-lights'
  | 'festive-lanterns'
  | 'garba-lights'
  | 'sunbeam-sky'
  | 'moonlight-glow';

export type AmbientParticleShape = 'sparkle' | 'confetti' | 'petal' | 'orb' | 'kite';

export interface FestivalAtmosphereSpec {
  festivalId: string;
  festivalName: LocalizedText;
  themeId: LightingThemeId;
  environmentTitle: LocalizedText;
  wishTitle: LocalizedText;
  wishSubtitle: LocalizedText;
  iconSymbol: string;
  bulbColors: [string, string, string, string, string];
  bannerGradientClass: string;
  pageGlowTopLeft: string;
  pageGlowBottomRight: string;
  particleShape: AmbientParticleShape;
  particleColors: string[];
}

export interface ActiveFestivalAtmosphere {
  spec: FestivalAtmosphereSpec;
  event: FestivalScheduleSummary;
  schedule: ScheduledFestivalEvent<FestivalScheduleSummary>;
  isCelebrationDay: boolean;
  isLiveToday: boolean;
}

const THEME_VISUALS: Record<
  LightingThemeId,
  {
    bulbColors: [string, string, string, string, string];
    bannerGradientClass: string;
    pageGlowTopLeft: string;
    pageGlowBottomRight: string;
    particleShape: AmbientParticleShape;
    particleColors: string[];
  }
> = {
  'starlight-garland': {
    bulbColors: ['#FBBF24', '#38BDF8', '#A78BFA', '#34D399', '#F472B6'],
    bannerGradientClass: 'from-[#0F2347] via-[#3730A3] to-[#0D9488]',
    pageGlowTopLeft: 'rgba(56, 189, 248, 0.16)',
    pageGlowBottomRight: 'rgba(251, 191, 36, 0.18)',
    particleShape: 'sparkle',
    particleColors: ['#FBBF24', '#38BDF8', '#A78BFA', '#34D399', '#F472B6'],
  },
  'tricolor-lights': {
    bulbColors: ['#F97316', '#FFFFFF', '#16A34A', '#F97316', '#38BDF8'],
    bannerGradientClass: 'from-[#C2410C] via-[#0F2347] to-[#15803D]',
    pageGlowTopLeft: 'rgba(249, 115, 22, 0.17)',
    pageGlowBottomRight: 'rgba(22, 163, 74, 0.16)',
    particleShape: 'petal',
    particleColors: ['#F97316', '#E2E8F0', '#16A34A', '#FBBF24'],
  },
  'gulal-lights': {
    bulbColors: ['#EC4899', '#FACC15', '#14B8A6', '#8B5CF6', '#F97316'],
    bannerGradientClass: 'from-[#BE185D] via-[#7C3AED] to-[#0D9488]',
    pageGlowTopLeft: 'rgba(236, 72, 153, 0.18)',
    pageGlowBottomRight: 'rgba(20, 184, 166, 0.17)',
    particleShape: 'confetti',
    particleColors: ['#EC4899', '#FACC15', '#14B8A6', '#8B5CF6', '#F97316'],
  },
  'festive-lanterns': {
    bulbColors: ['#F59E0B', '#FB7185', '#FDE047', '#F97316', '#EC4899'],
    bannerGradientClass: 'from-[#9A3412] via-[#C2410C] to-[#B45309]',
    pageGlowTopLeft: 'rgba(245, 158, 11, 0.2)',
    pageGlowBottomRight: 'rgba(244, 63, 94, 0.15)',
    particleShape: 'sparkle',
    particleColors: ['#F59E0B', '#FDE047', '#FB7185', '#F97316'],
  },
  'garba-lights': {
    bulbColors: ['#E11D48', '#FBBF24', '#06B6D4', '#A855F7', '#F97316'],
    bannerGradientClass: 'from-[#9F1239] via-[#BE185D] to-[#B45309]',
    pageGlowTopLeft: 'rgba(225, 29, 72, 0.17)',
    pageGlowBottomRight: 'rgba(245, 158, 11, 0.18)',
    particleShape: 'petal',
    particleColors: ['#E11D48', '#FBBF24', '#06B6D4', '#F472B6'],
  },
  'sunbeam-sky': {
    bulbColors: ['#FBBF24', '#0EA5E9', '#10B981', '#F97316', '#FDE047'],
    bannerGradientClass: 'from-[#B45309] via-[#0F766E] to-[#0369A1]',
    pageGlowTopLeft: 'rgba(251, 191, 36, 0.18)',
    pageGlowBottomRight: 'rgba(14, 165, 233, 0.16)',
    particleShape: 'kite',
    particleColors: ['#FBBF24', '#0EA5E9', '#10B981', '#F97316'],
  },
  'moonlight-glow': {
    bulbColors: ['#93C5FD', '#E2E8F0', '#C084FC', '#FDE68A', '#38BDF8'],
    bannerGradientClass: 'from-[#091730] via-[#1E3A8A] to-[#6D28D9]',
    pageGlowTopLeft: 'rgba(99, 102, 241, 0.18)',
    pageGlowBottomRight: 'rgba(56, 189, 248, 0.16)',
    particleShape: 'orb',
    particleColors: ['#93C5FD', '#E2E8F0', '#C084FC', '#FDE68A'],
  },
};

interface FestivalThemeSeed {
  themeId: LightingThemeId;
  iconSymbol: string;
  environmentTitle: LocalizedText;
  wishTitle: LocalizedText;
  wishSubtitle: LocalizedText;
}

const FESTIVAL_SEEDS: Record<string, FestivalThemeSeed> = {
  'new-year-events': {
    themeId: 'starlight-garland',
    iconSymbol: '✨',
    environmentTitle: { en: 'Starlight Celebration Lights', hi: 'तारों भरी नववर्ष प्रकाश सज्जा' },
    wishTitle: { en: 'Happy New Year & Joyful Beginnings!', hi: 'नववर्ष की हार्दिक शुभकामनाएं!' },
    wishSubtitle: {
      en: 'Wishing you curiosity, bright milestones, and festive light across the year ahead.',
      hi: 'नए वर्ष में ज्ञान, उत्साह, सुख और नई उपलब्धियों की मंगल कामना!',
    },
  },
  'makar-sankranti': {
    themeId: 'sunbeam-sky',
    iconSymbol: '🪁',
    environmentTitle: { en: 'Uttarayana Sunbeam & Kite Glow', hi: 'उत्तरायण सूर्य एवं पतंग आभा' },
    wishTitle: { en: 'Happy Makar Sankranti & Uttarayana!', hi: 'मकर संक्रांति की हार्दिक शुभकामनाएं!' },
    wishSubtitle: {
      en: 'May your aspirations soar like colorful kites into clear sunlit skies.',
      hi: 'तिल-गुड़ की मिठास और सूर्य देव की कृपा से आपका जीवन प्रकाशमान हो।',
    },
  },
  'vasant-panchami': {
    themeId: 'sunbeam-sky',
    iconSymbol: '🌼',
    environmentTitle: { en: 'Golden Mustard Spring Glow', hi: 'वसंत पीत पुष्प आलोक' },
    wishTitle: { en: 'Happy Vasant Panchami!', hi: 'वसंत पंचमी की शुभकामनाएं!' },
    wishSubtitle: {
      en: 'May Goddess Saraswati bless your learning journey with music, wisdom, and spring warmth.',
      hi: 'माँ सरस्वती की कृपा से विद्या, संगीत और सृजन का उजास सदैव बना रहे।',
    },
  },
  'republic-day': {
    themeId: 'tricolor-lights',
    iconSymbol: '🇮🇳',
    environmentTitle: { en: 'Tricolor Heritage Illumination', hi: 'तिरंगा राष्ट्रीय प्रकाश सज्जा' },
    wishTitle: { en: 'Happy Republic Day of India!', hi: 'गणतंत्र दिवस की हार्दिक शुभकामनाएं!' },
    wishSubtitle: {
      en: 'Honoring the Constitution of India, unity in diversity, and proud democratic spirit.',
      hi: 'भारतीय संविधान, एकता और लोकतांत्रिक गौरव को नमन। जय हिंद!',
    },
  },
  'maha-shivratri': {
    themeId: 'moonlight-glow',
    iconSymbol: '🌙',
    environmentTitle: { en: 'Sacred Crescent Moonlight Glow', hi: 'पावन चंद्र-ज्योति रात्रि आभा' },
    wishTitle: { en: 'Har Har Mahadev — Happy Maha Shivratri!', hi: 'महाशिवरात्रि की पावन शुभकामनाएं!' },
    wishSubtitle: {
      en: 'May serenity, strength, and meditative peace illuminate your night and new dawn.',
      hi: 'भगवान शिव की कृपा से शांति, शक्ति और सकारात्मक ऊर्जा का संचार हो।',
    },
  },
  holi: {
    themeId: 'gulal-lights',
    iconSymbol: '🎨',
    environmentTitle: { en: 'Vibrant Gulal Festival Lights', hi: 'इंद्रधनुषी गुलाल रंग-प्रकाश' },
    wishTitle: { en: 'Happy Holi — Festival of Colors!', hi: 'होली रंगोत्सव की हार्दिक शुभकामनाएं!' },
    wishSubtitle: {
      en: 'Let vibrant gulal, folk melodies, and sweet gujiya fill your day with laughter.',
      hi: 'अबीर-गुलाल के रंग, मधुर लोकगीत और स्नेह से आपका जीवन सदैव रंगीन रहे।',
    },
  },
  'gudi-padwa': {
    themeId: 'festive-lanterns',
    iconSymbol: '🚩',
    environmentTitle: { en: 'Marigold & Silk Toran Lights', hi: 'गेंदा व रेशमी तोरण आलोक' },
    wishTitle: { en: 'Subh Gudi Padwa!', hi: 'गुड़ी पड़वा की मंगलमय शुभकामनाएं!' },
    wishSubtitle: {
      en: 'Welcoming a prosperous Chaitra New Year with vibrant rangoli and joyous hope.',
      hi: 'चैत्र नववर्ष और गुड़ी पड़वा आपके घर सुख, स्वास्थ्य और समृद्धि लेकर आए।',
    },
  },
  ugadi: {
    themeId: 'sunbeam-sky',
    iconSymbol: '🥭',
    environmentTitle: { en: 'Mango-Leaf & Marigold Glow', hi: 'आम्रपल्लव व गेंदा प्रकाश सज्जा' },
    wishTitle: { en: 'Happy Ugadi — Yuga Adi Greetings!', hi: 'उगादि नववर्ष की शुभकामनाएं!' },
    wishSubtitle: {
      en: 'Celebrating every flavor of life with fresh blossoms, optimism, and warm wishes.',
      hi: 'जीवन के हर मधुर-खट्टे अनुभव के साथ नववर्ष मंगलमय और आनंददायक हो।',
    },
  },
  gangaur: {
    themeId: 'gulal-lights',
    iconSymbol: '🌺',
    environmentTitle: { en: 'Rajasthani Royal Rose & Gold Lights', hi: 'राजस्थानी गुलाबी व स्वर्ण आभा' },
    wishTitle: { en: 'Happy Gangaur Festival!', hi: 'गणगौर पर्व की हार्दिक शुभकामनाएं!' },
    wishSubtitle: {
      en: 'Celebrating folk melodies, floral grace, and joyful heritage across Rajasthan & beyond.',
      hi: 'लोकगीतों की मिठास और पावन सौभाग्य से परिपूर्ण गणगौर उत्सव की बधाई।',
    },
  },
  navratri: {
    themeId: 'garba-lights',
    iconSymbol: '💃',
    environmentTitle: { en: 'Garba & Festive Pandal Lights', hi: 'गरबा व नवदुर्गा प्रकाश सज्जा' },
    wishTitle: { en: 'Shubh Navratri!', hi: 'शुभ नवरात्रि की हार्दिक शुभकामनाएं!' },
    wishSubtitle: {
      en: 'Nine bright nights of devotion, rhythmic Garba circles, and renewed inner strength.',
      hi: 'माँ दुर्गा के नौ पावन स्वरूप आपके जीवन को शक्ति, आनंद और उजास से भर दें।',
    },
  },
  'ram-navami': {
    themeId: 'festive-lanterns',
    iconSymbol: '🏹',
    environmentTitle: { en: 'Warm Saffron Temple Glow', hi: 'पावन केसरिया मंदिर आलोक' },
    wishTitle: { en: 'Happy Ram Navami!', hi: 'श्री रामनवमी की पावन शुभकामनाएं!' },
    wishSubtitle: {
      en: 'Honoring compassion, truth, and harmonious spirit across every home.',
      hi: 'मर्यादा पुरुषोत्तम श्रीराम के आदर्श आपके जीवन को सदा आलोकित करें।',
    },
  },
  'hanuman-jayanti': {
    themeId: 'festive-lanterns',
    iconSymbol: '🙏',
    environmentTitle: { en: 'Sindoor & Golden Devotion Lights', hi: 'सिंदूरी व स्वर्ण भक्ति आलोक' },
    wishTitle: { en: 'Happy Hanuman Jayanti!', hi: 'हनुमान जयंती की मंगलमय शुभकामनाएं!' },
    wishSubtitle: {
      en: 'Wishing you fearless courage, clarity of mind, and selfless strength.',
      hi: 'अतुलित बल, बुद्धि और निर्भयता की पावन ऊर्जा सदैव आपके साथ रहे।',
    },
  },
  baisakhi: {
    themeId: 'sunbeam-sky',
    iconSymbol: '🌾',
    environmentTitle: { en: 'Golden Harvest Sunlit Glow', hi: 'सुनहरी फसल व बैसाखी प्रकाश' },
    wishTitle: { en: 'Happy Baisakhi!', hi: 'बैसाखी पर्व की लख-लख बधाइयाँ!' },
    wishSubtitle: {
      en: 'Celebrating abundant harvests, joyful Bhangra beats, and bright solar New Year spirit.',
      hi: 'सुनहरी फसलों, ढोल-नगाड़ों और खुशहाली से भरा बैसाखी का पर्व मंगलमय हो।',
    },
  },
  vishu: {
    themeId: 'sunbeam-sky',
    iconSymbol: '🌻',
    environmentTitle: { en: 'Kanikkonna Golden Morning Glow', hi: 'कनिक्कोन्ना स्वर्ण प्रभात आभा' },
    wishTitle: { en: 'Vishu Ashamsakal — Happy Vishu!', hi: 'विशु नववर्ष की हार्दिक शुभकामनाएं!' },
    wishSubtitle: {
      en: 'May your first morning glimpse bring golden abundance and peaceful smiles all year.',
      hi: 'विशुकनि के पावन दर्शन से पूरा वर्ष समृद्धि और मुस्कान से भरा रहे।',
    },
  },
  'akshaya-tritiya': {
    themeId: 'festive-lanterns',
    iconSymbol: '🪙',
    environmentTitle: { en: 'Radiant Prosperity Lights', hi: 'अक्षय स्वर्ण एवं मंगल आलोक' },
    wishTitle: { en: 'Happy Akshaya Tritiya!', hi: 'अक्षय तृतीया की मंगल कामनाएं!' },
    wishSubtitle: {
      en: 'Wishing you everlasting kindness, auspicious starts, and abundant learning.',
      hi: 'शुभ संकल्पों, दान-पुण्य और अक्षय समृद्धि से आपका जीवन परिपूर्ण रहे।',
    },
  },
  teej: {
    themeId: 'sunbeam-sky',
    iconSymbol: '🌿',
    environmentTitle: { en: 'Emerald Monsoon & Swing Glow', hi: 'सावन हरियाली व तीज प्रकाश' },
    wishTitle: { en: 'Happy Teej!', hi: 'हरियाली एवं कजरी तीज की शुभकामनाएं!' },
    wishSubtitle: {
      en: 'Celebrating lush monsoon greens, joyful swings, and timeless folk songs.',
      hi: 'सावन की रिमझिम फुहारें और लोकगीतों की मिठास खुशियां लेकर आएं।',
    },
  },
  'raksha-bandhan': {
    themeId: 'gulal-lights',
    iconSymbol: '🧵',
    environmentTitle: { en: 'Festive Silk & Saffron Lights', hi: 'रेशमी राखी व मंगल आलोक' },
    wishTitle: { en: 'Happy Raksha Bandhan!', hi: 'रक्षा बंधन की स्नेहभरी शुभकामनाएं!' },
    wishSubtitle: {
      en: 'Celebrating cherished sibling bonds, shared memories, and lifelong protection.',
      hi: 'भाई-बहन के अटूट विश्वास, प्रेम और मुस्कान से भरा यह पर्व मंगलमय हो।',
    },
  },
  'independence-day': {
    themeId: 'tricolor-lights',
    iconSymbol: '🇮🇳',
    environmentTitle: { en: 'Tricolor Celebration Lights', hi: 'स्वतंत्रता दिवस तिरंगा सज्जा' },
    wishTitle: { en: 'Happy Independence Day!', hi: 'स्वतंत्रता दिवस की हार्दिक शुभकामनाएं!' },
    wishSubtitle: {
      en: 'Saluting India’s freedom fighters and celebrating vibrant culture from Kashmir to Kanyakumari.',
      hi: 'स्वतंत्रता सेनानियों को शत-शत नमन और भारत के उज्ज्वल भविष्य की शुभकामनाएं!',
    },
  },
  'hartalika-teej': {
    themeId: 'garba-lights',
    iconSymbol: '💐',
    environmentTitle: { en: 'Crimson & Emerald Vrat Glow', hi: 'हरतालिका पावन दीप सज्जा' },
    wishTitle: { en: 'Happy Hartalika Teej!', hi: 'हरतालिका तीज की हार्दिक शुभकामनाएं!' },
    wishSubtitle: {
      en: 'May devotion, grace, and household warmth bless every family gathering.',
      hi: 'श्रद्धा, भक्ति और पारिवारिक स्नेह से परिपूर्ण मंगलमय तीज उत्सव।',
    },
  },
  janmashtami: {
    themeId: 'moonlight-glow',
    iconSymbol: '🦚',
    environmentTitle: { en: 'Peacock Sapphire & Flute Moonlight', hi: 'मयूरपंख व बंसी चांदनी आभा' },
    wishTitle: { en: 'Happy Krishna Janmashtami!', hi: 'श्रीकृष्ण जन्माष्टमी की बधाई!' },
    wishSubtitle: {
      en: 'Nand Gher Anand Bhayo — wishing you melody, wisdom, and festive cheer.',
      hi: 'नंद घर आनंद भयो! बाल गोपाल की कृपा से जीवन संगीत और आनंद से भर जाए।',
    },
  },
  'ganesh-chaturthi': {
    themeId: 'festive-lanterns',
    iconSymbol: '🐘',
    environmentTitle: { en: 'Marigold Pandal Warm Glow', hi: 'गेंदा व गणेशोत्सव प्रकाश सज्जा' },
    wishTitle: { en: 'Ganpati Bappa Morya — Happy Ganesh Chaturthi!', hi: 'गणेश चतुर्थी की मंगल शुभकामनाएं!' },
    wishSubtitle: {
      en: 'Welcoming wisdom, joyful dhol-tasha rhythms, and obstacle-free endeavors.',
      hi: 'विघ्नहर्ता श्री गणेश आपके हर नए प्रयास को सफलता और शुभता प्रदान करें।',
    },
  },
  'durga-puja': {
    themeId: 'garba-lights',
    iconSymbol: '🪷',
    environmentTitle: { en: 'Chandannagar Pandal Light Art', hi: 'उत्सवी पूजा पंडाल प्रकाश सज्जा' },
    wishTitle: { en: 'Shubho Durga Puja!', hi: 'शुभ दुर्गा पूजा की हार्दिक बधाई!' },
    wishSubtitle: {
      en: 'May dhaak beats, radiant pandal artistry, and community warmth fill every heart.',
      hi: 'ढाक की गूंज, कलात्मक सज्जा और माँ दुर्गा के आशीर्वाद से सब मंगलमय हो।',
    },
  },
  dussehra: {
    themeId: 'festive-lanterns',
    iconSymbol: '✨',
    environmentTitle: { en: 'Vijayadashami Royal Lights', hi: 'विजयादशमी शाही प्रकाश सज्जा' },
    wishTitle: { en: 'Happy Dussehra & Vijayadashami!', hi: 'दशहरा व विजयादशमी की शुभकामनाएं!' },
    wishSubtitle: {
      en: 'Celebrating the triumph of truth, knowledge, and courage over all odds.',
      hi: 'असत्य पर सत्य और अज्ञान पर ज्ञान की विजय का पावन पर्व मंगलमय हो।',
    },
  },
  'gandhi-jayanti': {
    themeId: 'tricolor-lights',
    iconSymbol: '🕊️',
    environmentTitle: { en: 'Serene Peace & Tricolor Glow', hi: 'शांति, सत्य और अहिंसा आलोक' },
    wishTitle: { en: 'Respectful Gandhi Jayanti Tributes!', hi: 'गांधी जयंती पर सादर नमन!' },
    wishSubtitle: {
      en: 'Remembering Mahatma Gandhi’s timeless message of truth, peace, and community service.',
      hi: 'राष्ट्रपिता महात्मा गांधी के सत्य, अहिंसा और स्वच्छता के आदर्श सदैव मार्गदर्शक रहें।',
    },
  },
  'karwa-chauth': {
    themeId: 'moonlight-glow',
    iconSymbol: '🌕',
    environmentTitle: { en: 'Silver Moonrise & Crimson Glow', hi: 'शरद चंद्रोदय व पावन आलोक' },
    wishTitle: { en: 'Happy Karwa Chauth!', hi: 'करवा चौथ की हार्दिक शुभकामनाएं!' },
    wishSubtitle: {
      en: 'May the evening moonlight bring harmony, lasting affection, and joyful togetherness.',
      hi: 'चांदनी रात की तरह आपका जीवन स्नेह, स्वास्थ्य और खुशियों से दमकता रहे।',
    },
  },
  dhanteras: {
    themeId: 'festive-lanterns',
    iconSymbol: '✨',
    environmentTitle: { en: 'Golden Prosperity Corridor Lights', hi: 'धनतेरस स्वर्ण मंगल प्रकाश' },
    wishTitle: { en: 'Happy Dhanteras!', hi: 'धनतेरस की हार्दिक शुभकामनाएं!' },
    wishSubtitle: {
      en: 'Opening the festive corridor of health, Ayurveda wisdom, and glowing homes.',
      hi: 'भगवान धन्वंतरि और माँ लक्ष्मी की कृपा से उत्तम स्वास्थ्य एवं समृद्धि प्राप्त हो।',
    },
  },
  'naraka-chaturdashi': {
    themeId: 'festive-lanterns',
    iconSymbol: '✨',
    environmentTitle: { en: 'Twilight Festival Dawn Lights', hi: 'छोटी दिवाली उषाकाल आलोक' },
    wishTitle: { en: 'Happy Chhoti Diwali & Naraka Chaturdashi!', hi: 'छोटी दिवाली की मंगल शुभकामनाएं!' },
    wishSubtitle: {
      en: 'Brightening courtyards with joyful glow and fresh energy before Diwali night.',
      hi: 'आंगन में आलोक और मन में नई ऊर्जा के साथ छोटी दिवाली की अनंत शुभकामनाएं।',
    },
  },
  diwali: {
    themeId: 'festive-lanterns',
    iconSymbol: '✨',
    environmentTitle: { en: 'Festival of Lights Golden Environment', hi: 'दीपोत्सव स्वर्ण प्रकाश वातावरण' },
    wishTitle: { en: 'Shubh Deepavali — Happy Diwali!', hi: 'शुभ दीपावली की हार्दिक शुभकामनाएं!' },
    wishSubtitle: {
      en: 'May glowing lamps brighten every courtyard with peace, wisdom, and festive joy.',
      hi: 'प्रकाश का यह महापर्व आपके जीवन में सुख, शांति, ज्ञान और अपार खुशियां लाए।',
    },
  },
  'govardhan-puja': {
    themeId: 'sunbeam-sky',
    iconSymbol: '⛰️',
    environmentTitle: { en: 'Nature & Annakut Harvest Glow', hi: 'प्रकृति व अन्नकूट उत्सव आलोक' },
    wishTitle: { en: 'Happy Govardhan Puja & Annakut!', hi: 'गोवर्धन पूजा व अन्नकूट की बधाई!' },
    wishSubtitle: {
      en: 'Celebrating gratitude toward nature, hills, and abundant seasonal harvests.',
      hi: 'प्रकृति के प्रति कृतज्ञता और अन्नकूट के स्वाद से भरा शुभ पर्व मंगलमय हो।',
    },
  },
  'bhai-dooj': {
    themeId: 'festive-lanterns',
    iconSymbol: '✨',
    environmentTitle: { en: 'Warm Family Tilak Lights', hi: 'भाई दूज स्नेह एवं मंगल प्रकाश' },
    wishTitle: { en: 'Happy Bhai Dooj!', hi: 'भाई दूज की स्नेहभरी शुभकामनाएं!' },
    wishSubtitle: {
      en: 'Warm blessings of lifelong kinship, joy, and festive hospitality.',
      hi: 'भाई-बहन के पावन स्नेह और दीर्घायु की कामना से भरा यह पर्व शुभ हो।',
    },
  },
  'chhath-puja': {
    themeId: 'sunbeam-sky',
    iconSymbol: '🌅',
    environmentTitle: { en: 'Golden Sunrise Riverbank Glow', hi: 'उदीयमान सूर्य व घाट स्वर्ण आलोक' },
    wishTitle: { en: 'Happy Chhath Puja!', hi: 'छठ महापर्व की पावन शुभकामनाएं!' },
    wishSubtitle: {
      en: 'Offering gratitude to Surya Dev and Chhathi Maiya with eco-friendly river light.',
      hi: 'सूर्य देव और छठी मैया की असीम कृपा से घर-आंगन सदा स्वच्छ, स्वस्थ और आलोकित रहे।',
    },
  },
};

export function buildFestivalAtmosphereSpec(item: {
  id: string;
  name: LocalizedText;
  summary?: LocalizedText;
}): FestivalAtmosphereSpec {
  const seed = FESTIVAL_SEEDS[item.id] ?? {
    themeId: 'festive-lanterns' as LightingThemeId,
    iconSymbol: '✨',
    environmentTitle: { en: 'Festive Lights Theme', hi: 'उत्सव प्रकाश वातावरण' },
    wishTitle: { en: `Happy ${item.name.en}!`, hi: `${item.name.hi} की शुभकामनाएं!` },
    wishSubtitle: {
      en: item.summary?.en ?? `Celebrate ${item.name.en} with cultural learning and festive spirit.`,
      hi: item.summary?.hi ?? `${item.name.hi} के पावन अवसर पर सांस्कृतिक ज्ञान और उत्सव की शुभकामनाएं।`,
    },
  };
  const visual = THEME_VISUALS[seed.themeId];
  return {
    festivalId: item.id,
    festivalName: item.name,
    themeId: seed.themeId,
    environmentTitle: seed.environmentTitle,
    wishTitle: seed.wishTitle,
    wishSubtitle: seed.wishSubtitle,
    iconSymbol: seed.iconSymbol,
    ...visual,
  };
}

export function resolveFestivalAtmosphere(
  todayKey: string = getLocalDateKey(),
): ActiveFestivalAtmosphere {
  const scheduledList = getScheduledEvents(FESTIVAL_SCHEDULE_SUMMARIES, todayKey);
  const liveMatch = scheduledList.find((s) => s.isLive) ?? scheduledList[0];

  return {
    spec: buildFestivalAtmosphereSpec(liveMatch.event),
    event: liveMatch.event,
    schedule: liveMatch,
    isCelebrationDay: liveMatch.status === 'active-today',
    isLiveToday: liveMatch.isLive,
  };
}

export function formatWishStatusLabel(
  atmosphere: ActiveFestivalAtmosphere,
  lang: Lang,
): string {
  const { schedule } = atmosphere;
  if (schedule.status === 'active-today') {
    return lang === 'hi' ? 'आज मुख्य पर्व दिवस!' : 'Celebration Day Today!';
  }
  if (schedule.status === 'active-early') {
    return lang === 'hi'
      ? `उत्सव प्रारंभ (मुख्य तिथि में ${schedule.daysUntilEvent} दिन)`
      : `Live Now (${schedule.daysUntilEvent}d to main day)`;
  }
  return lang === 'hi'
    ? `आगामी उत्सव (${schedule.daysUntilEvent} दिन में)`
    : `Upcoming (${schedule.daysUntilEvent}d away)`;
}
