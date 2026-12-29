import type { Lang } from '../types/bharat.ts';

export type PosterSceneTheme =
  | 'festival'
  | 'palace'
  | 'mountain'
  | 'culinary'
  | 'peacock'
  | 'cosmic'
  | 'waters'
  | 'tricolor'
  | 'mandala';

export interface LocalHeritageMatch {
  url: string;
  altEn: string;
  altHi: string;
  keywords: string[];
}

const IMAGE_INTENT_PATTERN =
  /\b(generate|create|draw|paint|sketch|design|make|render|illustrate|build|show)\b[\s\S]{0,28}\b(image|picture|photo|pic|art|artwork|illustration|poster|drawing|card|wallpaper|sketch|visual|painting|scene)\b|\b(image|picture|photo|illustration|poster|drawing)\s+(of|for|about)\b|(चित्र\s*(बनाओ|बनाएं|बनाइए|दिखाओ|दिखाएं)|तस्वीर\s*(बनाओ|बनाएं|बनाइए|दिखाओ|दिखाएं)|इमेज\s*(बनाओ|बनाएं|दिखाओ)|पोस्टर\s*(बनाओ|बनाएं)|ड्राइंग\s*(बनाओ|बनाएं)|आर्ट\s*(बनाओ|बनाएं))/i;

const IMAGE_PREFIX_PATTERN =
  /^(?:please\s+|can you\s+|could you\s+)?(?:generate|create|draw|paint|sketch|design|make|render|illustrate|show)(?:\s+me)?\s+(?:a|an|the|some)?\s*(?:beautiful|colorful|vibrant|nice|cool|cute|stunning|festive)?\s*(?:image|picture|photo|pic|art|artwork|illustration|poster|drawing|card|wallpaper|sketch|visual|painting|scene)\s*(?:of|for|about|showing|depicting)?\s*/i;

const HINDI_IMAGE_PREFIX_PATTERN =
  /^(?:कृपया\s+)?(?:एक\s+)?(.+?)\s*(?:का|की|के)?\s*(?:चित्र|तस्वीर|इमेज|पोस्टर|ड्राइंग|आर्ट)\s*(?:बनाओ|बनाएं|बनाइए|दिखाओ|दिखाएं|तैयार करो|तैयार करें)[!.\s?]*$/i;

const LOCAL_HERITAGE_ASSETS: LocalHeritageMatch[] = [
  {
    url: '/src/assets/images/monument_taj_mahal_1795925510297.jpg',
    altEn: 'Taj Mahal, Agra',
    altHi: 'ताजमहल, आगरा',
    keywords: ['taj mahal', 'taj', 'agra', 'mughal', 'ताजमहल', 'आगरा'],
  },
  {
    url: '/src/assets/images/monument_hawa_mahal_1795925510269.jpg',
    altEn: 'Hawa Mahal, Jaipur',
    altHi: 'हवा महल, जयपुर',
    keywords: ['hawa mahal', 'jaipur', 'pink city', 'jharokha', 'हवा महल', 'जयपुर'],
  },
  {
    url: '/src/assets/images/monument_konark_wheel_1795925511377.jpg',
    altEn: 'Konark Sun Temple Wheel, Odisha',
    altHi: 'कोणार्क सूर्य मंदिर चक्र, ओडिशा',
    keywords: ['konark', 'sun temple', 'odisha', 'chariot wheel', 'कोणार्क', 'सूर्य मंदिर'],
  },
  {
    url: '/src/assets/images/indian_monument_qutub_1797079777146.jpg',
    altEn: 'Qutub Minar, New Delhi',
    altHi: 'कुतुब मीनार, नई दिल्ली',
    keywords: ['qutub', 'qutb', 'minar', 'delhi', 'कुतुब', 'मीनार'],
  },
  {
    url: '/src/assets/images/indian_festivals_diwali_1797079774338.jpg',
    altEn: 'Diwali Festival Lights',
    altHi: 'दीपावली उत्सव रोशनी',
    keywords: ['diwali', 'deepavali', 'dhanteras', 'festival of lights', 'दिवाली', 'दीपावली'],
  },
  {
    url: '/src/assets/images/holi_festival_colors_1798475789468.jpg',
    altEn: 'Holi Festival of Colors',
    altHi: 'होली रंगों का पर्व',
    keywords: ['holi', 'gulal', 'colors', 'होली', 'गुलाल'],
  },
  {
    url: '/src/assets/images/durga_puja_navratri_1798475790273.jpg',
    altEn: 'Navratri and Durga Puja Celebration',
    altHi: 'नवरात्रि एवं दुर्गा पूजा उत्सव',
    keywords: ['durga puja', 'navratri', 'garba', 'dandiya', 'dussehra', 'दुर्गा पूजा', 'नवरात्रि', 'गरबा'],
  },
  {
    url: '/src/assets/images/chhath_puja_sunrise_1798475792092.jpg',
    altEn: 'Chhath Puja Sunrise Arghya',
    altHi: 'छठ पूजा सूर्योदय अर्घ्य',
    keywords: ['chhath', 'surya', 'arghya', 'bihar', 'छठ', 'अर्घ्य'],
  },
  {
    url: '/src/assets/images/republic_day_parade_1798475790340.jpg',
    altEn: 'Republic Day Parade, New Delhi',
    altHi: 'गणतंत्र दिवस परेड, नई दिल्ली',
    keywords: ['republic day', 'independence day', 'tricolor', 'tiranga', 'india gate', 'parade', 'गणतंत्र', 'स्वतंत्रता', 'तिरंगा'],
  },
  {
    url: '/src/assets/images/indian_new_year_utsav_1798475791469.jpg',
    altEn: 'Indian New Year Utsav Kalash',
    altHi: 'भारतीय नववर्ष उत्सव कलश',
    keywords: ['new year', 'gudi padwa', 'ugadi', 'vishu', 'kalash', 'नववर्ष', 'गुड़ी पड़वा', 'उगादि'],
  },
  {
    url: '/src/assets/images/food_hyderabadi_biryani_1795925512561.jpg',
    altEn: 'Hyderabadi Saffron Dum Biryani',
    altHi: 'हैदराबादी दम बिरयानी',
    keywords: ['biryani', 'hyderabad', 'pulao', 'बिरयानी', 'हैदराबादी'],
  },
  {
    url: '/src/assets/images/food_masala_dosa_1795925511083.jpg',
    altEn: 'Crispy South Indian Masala Dosa',
    altHi: 'दक्षिण भारतीय मसाला डोसा',
    keywords: ['dosa', 'idli', 'sambar', 'south indian food', 'डोसा', 'इडली'],
  },
  {
    url: '/src/assets/images/indian_spices_thali_1798475791563.jpg',
    altEn: 'Traditional Indian Festive Thali and Spices',
    altHi: 'पारंपरिक भारतीय उत्सव थाली और मसाले',
    keywords: ['thali', 'spices', 'food', 'cuisine', 'curry', 'masala', 'थाली', 'व्यंजन', 'भोजन', 'मसाले'],
  },
  {
    url: '/src/assets/images/indian_culture_dance_1797079776595.jpg',
    altEn: 'Indian Classical Dance Heritage',
    altHi: 'भारतीय शास्त्रीय नृत्य विरासत',
    keywords: ['dance', 'bharatanatyam', 'kathak', 'odissi', 'kathakali', 'classical', 'नृत्य', 'कथक', 'भरतनाट्यम'],
  },
  {
    url: '/src/assets/images/indian_geography_backwaters_1797079774881.jpg',
    altEn: 'Kerala Backwaters Houseboat',
    altHi: 'केरल बैकवॉटर हाउसबोट',
    keywords: ['kerala', 'backwaters', 'houseboat', 'river', 'boat', 'lake', 'केरल', 'नदी', 'झील'],
  },
  {
    url: '/src/assets/images/indian_states_rajasthan_1797079775870.jpg',
    altEn: 'Rajasthan Heritage Forts and Desert',
    altHi: 'राजस्थान के ऐतिहासिक किले एवं मरुभूमि',
    keywords: ['rajasthan', 'fort', 'desert', 'udaipur', 'jodhpur', 'camel', 'राजस्थान', 'किला'],
  },
  {
    url: '/src/assets/images/hero_india_heritage_1795925508911.jpg',
    altEn: 'Incredible India Heritage Panorama',
    altHi: 'अतुल्य भारत विरासत दृश्य',
    keywords: ['india heritage', 'incredible india', 'bharat', 'अतुल्य भारत'],
  },
];

const ALLOWED_HERITAGE_FILENAMES = new Set(
  LOCAL_HERITAGE_ASSETS.map((item) => item.url.replace('/src/assets/images/', '')),
);

export function isAllowedHeritageFilename(filename: string): boolean {
  return ALLOWED_HERITAGE_FILENAMES.has(filename);
}

export function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function detectImageIntent(rawQuery: string): boolean {
  return IMAGE_INTENT_PATTERN.test(rawQuery.trim());
}

export function stripImagePromptPrefix(rawQuery: string): string {
  const trimmed = rawQuery.trim();
  const hiMatch = trimmed.match(HINDI_IMAGE_PREFIX_PATTERN);
  if (hiMatch && hiMatch[1]?.trim()) {
    return hiMatch[1].trim().slice(0, 120);
  }
  const stripped = trimmed
    .replace(IMAGE_PREFIX_PATTERN, '')
    .replace(/[.?!]+$/g, '')
    .trim();
  return (stripped || trimmed).slice(0, 120);
}

export function matchLocalHeritageAsset(query: string): LocalHeritageMatch | null {
  const lower = query.toLowerCase();
  if (!lower.trim()) return null;

  let best: LocalHeritageMatch | null = null;
  let bestScore = 0;
  for (const asset of LOCAL_HERITAGE_ASSETS) {
    let score = 0;
    for (const kw of asset.keywords) {
      if (lower.includes(kw)) {
        score += kw.includes(' ') ? 6 : 3;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = asset;
    }
  }
  return bestScore > 0 ? best : null;
}

function hashSeed(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash >>> 0);
}

function nextRand(state: { value: number }): number {
  state.value = (Math.imul(state.value, 1664525) + 1013904223) >>> 0;
  return state.value / 0xffffffff;
}

export function detectPosterTheme(prompt: string): PosterSceneTheme {
  const p = prompt.toLowerCase();
  if (/(republic|independence|tiranga|tricolor|gandhi|flag|patriot|गणतंत्र|स्वतंत्रता|तिरंगा)/.test(p)) {
    return 'tricolor';
  }
  if (/(space|moon|star|planet|galaxy|rocket|isro|cosmos|sky|night|चंद्रमा|अंतरिक्ष|तारे|रात)/.test(p)) {
    return 'cosmic';
  }
  if (/(diwali|holi|festival|utsav|navratri|celebrat|lights|garland|firework|lantern|दिवाली|होली|उत्सव|त्योहार)/.test(p)) {
    return 'festival';
  }
  if (/(food|biryani|dosa|thali|spice|sweet|tea|chai|mango|curry|feast|व्यंजन|भोजन|बिरयानी|डोसा|चाय)/.test(p)) {
    return 'culinary';
  }
  if (/(taj|palace|fort|temple|monument|mahal|architecture|dome|minar|heritage|महल|मंदिर|किला|स्मारक)/.test(p)) {
    return 'palace';
  }
  if (/(mountain|himalaya|peak|sunset|sunrise|forest|valley|nature|hill|पर्वत|हिमालय|सूर्यास्त|सूर्योदय|प्रकृति)/.test(p)) {
    return 'mountain';
  }
  if (/(ocean|river|water|lake|boat|beach|kerala|ganga|backwater|नदी|समुद्र|झील|नाव|केरल)/.test(p)) {
    return 'waters';
  }
  if (/(peacock|bird|lotus|flower|dance|tiger|elephant|animal|art|मयूर|मोर|कमल|हाथी|नृत्य|फूल)/.test(p)) {
    return 'peacock';
  }
  return 'mandala';
}

interface ThemePalette {
  bg1: string;
  bg2: string;
  bg3: string;
  accent: string;
  secondary: string;
  glow: string;
  labelEn: string;
  labelHi: string;
}

const POSTER_PALETTES: Record<PosterSceneTheme, ThemePalette> = {
  festival: {
    bg1: '#1E1B4B',
    bg2: '#831843',
    bg3: '#EA580C',
    accent: '#FDE047',
    secondary: '#FB7185',
    glow: '#F59E0B',
    labelEn: 'Festive Celebration Art',
    labelHi: 'उत्सव कला चित्र',
  },
  palace: {
    bg1: '#0F2347',
    bg2: '#7C2D12',
    bg3: '#D97706',
    accent: '#FDE68A',
    secondary: '#FDBA74',
    glow: '#FBBF24',
    labelEn: 'Heritage Architecture Art',
    labelHi: 'विरासत स्थापत्य कला',
  },
  mountain: {
    bg1: '#1E293B',
    bg2: '#6D28D9',
    bg3: '#F97316',
    accent: '#FDE047',
    secondary: '#C4B5FD',
    glow: '#FB923C',
    labelEn: 'Scenic Landscape Art',
    labelHi: 'प्राकृतिक परिदृश्य चित्र',
  },
  culinary: {
    bg1: '#451A03',
    bg2: '#9A3412',
    bg3: '#B45309',
    accent: '#FDE047',
    secondary: '#86EFAC',
    glow: '#F59E0B',
    labelEn: 'Culinary Heritage Poster',
    labelHi: 'पाक विरासत पोस्टर',
  },
  peacock: {
    bg1: '#042F2E',
    bg2: '#0F766E',
    bg3: '#1D4ED8',
    accent: '#5EEAD4',
    secondary: '#FDE047',
    glow: '#2DD4BF',
    labelEn: 'Nature & Culture Art',
    labelHi: 'प्रकृति एवं संस्कृति कला',
  },
  cosmic: {
    bg1: '#090D24',
    bg2: '#1E1B4B',
    bg3: '#4C1D95',
    accent: '#E0F2FE',
    secondary: '#FDE047',
    glow: '#818CF8',
    labelEn: 'Cosmic Night Illustration',
    labelHi: 'नभ एवं रात्रि चित्र',
  },
  waters: {
    bg1: '#0C4A6E',
    bg2: '#0D9488',
    bg3: '#1E3A8A',
    accent: '#BAE6FD',
    secondary: '#FDE68A',
    glow: '#38BDF8',
    labelEn: 'River & Coastal Art',
    labelHi: 'नदी एवं तट चित्र',
  },
  tricolor: {
    bg1: '#C2410C',
    bg2: '#0F2347',
    bg3: '#15803D',
    accent: '#FFFFFF',
    secondary: '#FDE047',
    glow: '#38BDF8',
    labelEn: 'National Tribute Poster',
    labelHi: 'राष्ट्रीय गौरव पोस्टर',
  },
  mandala: {
    bg1: '#312E81',
    bg2: '#BE185D',
    bg3: '#D97706',
    accent: '#FDE68A',
    secondary: '#F9A8D4',
    glow: '#F59E0B',
    labelEn: 'Rangoli Illustrated Card',
    labelHi: 'रंगोली कला कार्ड',
  },
};

function wrapLines(text: string, maxChars: number, maxLines: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return ['Bharat QuizVerse'];
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word.length > maxChars ? `${word.slice(0, maxChars - 1)}…` : word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

function buildStarsAndBokeh(seed: number, accent: string, secondary: string): string {
  const randState = { value: seed || 42 };
  const parts: string[] = [];
  for (let i = 0; i < 24; i += 1) {
    const x = Math.round(nextRand(randState) * 900) + 30;
    const y = Math.round(nextRand(randState) * 320) + 24;
    const r = (nextRand(randState) * 2.4 + 1.0).toFixed(1);
    const op = (nextRand(randState) * 0.55 + 0.25).toFixed(2);
    const fill = i % 3 === 0 ? secondary : accent;
    parts.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" opacity="${op}" />`);
  }
  for (let i = 0; i < 6; i += 1) {
    const x = Math.round(nextRand(randState) * 860) + 50;
    const y = Math.round(nextRand(randState) * 260) + 60;
    const r = Math.round(nextRand(randState) * 26 + 14);
    parts.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${accent}" opacity="0.09" />`);
  }
  return parts.join('');
}

function buildMandalaCenter(cx: number, cy: number, radius: number, color: string): string {
  const petals: string[] = [];
  for (let i = 0; i < 12; i += 1) {
    const angle = i * 30;
    petals.push(
      `<ellipse cx="${cx}" cy="${cy - radius * 0.52}" rx="${Math.round(radius * 0.17)}" ry="${Math.round(radius * 0.4)}" transform="rotate(${angle} ${cx} ${cy})" fill="none" stroke="${color}" stroke-width="2" opacity="0.34" />`,
    );
  }
  petals.push(
    `<circle cx="${cx}" cy="${cy}" r="${Math.round(radius * 0.92)}" fill="none" stroke="${color}" stroke-width="1.5" stroke-dasharray="6 6" opacity="0.35" />`,
    `<circle cx="${cx}" cy="${cy}" r="${Math.round(radius * 0.34)}" fill="${color}" opacity="0.14" />`,
  );
  return petals.join('');
}

function buildSceneArtwork(theme: PosterSceneTheme, palette: ThemePalette, seed: number): string {
  const stars = buildStarsAndBokeh(seed, palette.accent, palette.secondary);
  const mandala = buildMandalaCenter(480, 215, 130, palette.accent);

  switch (theme) {
    case 'palace':
      return `
        ${stars}
        <circle cx="480" cy="215" r="98" fill="${palette.glow}" opacity="0.22" />
        <circle cx="480" cy="215" r="68" fill="${palette.accent}" opacity="0.26" />
        <!-- Symmetrical Heritage Dome Silhouette -->
        <g fill="#091326" opacity="0.62">
          <rect x="210" y="370" width="540" height="72" rx="4" />
          <path d="M390 370 Q390 250 480 220 Q570 250 570 370 Z" />
          <rect x="477" y="190" width="6" height="34" />
          <circle cx="480" cy="186" r="6" />
          <path d="M295 370 Q295 305 340 288 Q385 305 385 370 Z" />
          <path d="M575 370 Q575 305 620 288 Q665 305 665 370 Z" />
          <rect x="225" y="255" width="22" height="120" rx="2" />
          <path d="M221 255 Q236 226 251 255 Z" />
          <rect x="713" y="255" width="22" height="120" rx="2" />
          <path d="M709 255 Q724 226 739 255 Z" />
        </g>
        <!-- Illuminated Palace Archways -->
        <path d="M446 442 V358 Q480 322 514 358 V442 Z" fill="${palette.accent}" opacity="0.34" />
        <path d="M318 442 V390 Q340 366 362 390 V442 Z" fill="${palette.accent}" opacity="0.26" />
        <path d="M598 442 V390 Q620 366 642 390 V442 Z" fill="${palette.accent}" opacity="0.26" />
      `;
    case 'mountain':
      return `
        ${stars}
        <circle cx="480" cy="210" r="82" fill="${palette.accent}" opacity="0.85" />
        <circle cx="480" cy="210" r="126" fill="${palette.glow}" opacity="0.22" />
        <path d="M0 440 L170 250 L315 360 L495 190 L675 345 L825 235 L960 360 L960 450 L0 450 Z" fill="#1E1B4B" opacity="0.58" />
        <path d="M0 450 L220 300 L390 400 L590 275 L765 390 L960 315 L960 460 L0 460 Z" fill="#0F172A" opacity="0.72" />
        <path d="M495 190 L535 232 L505 224 L485 240 L460 225 Z" fill="#FFFFFF" opacity="0.38" />
      `;
    case 'cosmic':
      return `
        ${stars}
        <circle cx="480" cy="195" r="96" fill="${palette.glow}" opacity="0.16" />
        <circle cx="480" cy="195" r="64" fill="#F8FAFC" opacity="0.9" />
        <circle cx="508" cy="176" r="56" fill="${palette.bg2}" opacity="0.95" />
        <ellipse cx="480" cy="195" rx="158" ry="30" fill="none" stroke="${palette.secondary}" stroke-width="2" opacity="0.45" transform="rotate(-14 480 195)" />
        <circle cx="630" cy="160" r="8" fill="${palette.secondary}" opacity="0.9" />
        <path d="M0 430 Q260 370 500 415 T960 385 L960 460 L0 460 Z" fill="#020617" opacity="0.75" />
      `;
    case 'festival':
      return `
        ${stars}
        ${mandala}
        <!-- Overhead Festive Garland Lights -->
        <path d="M0 40 Q240 120 480 40 T960 40" fill="none" stroke="${palette.accent}" stroke-width="2.5" opacity="0.65" />
        ${[80, 160, 240, 320, 400, 560, 640, 720, 800, 880]
          .map(
            (x, idx) =>
              `<circle cx="${x}" cy="${idx % 2 === 0 ? 74 : 88}" r="7" fill="${idx % 2 === 0 ? '#FDE047' : '#FB7185'}" opacity="0.95" />`,
          )
          .join('')}
        <!-- Celebration Horizon -->
        <path d="M0 420 Q240 365 480 415 T960 390 L960 460 L0 460 Z" fill="#1E0A2E" opacity="0.45" />
      `;
    case 'waters':
      return `
        ${stars}
        <circle cx="480" cy="190" r="68" fill="${palette.secondary}" opacity="0.88" />
        <circle cx="480" cy="190" r="112" fill="${palette.glow}" opacity="0.2" />
        <path d="M0 320 Q240 285 480 320 T960 315 L960 460 L0 460 Z" fill="#083344" opacity="0.62" />
        <path d="M0 355 Q190 330 380 358 T760 352 T960 362" fill="none" stroke="${palette.accent}" stroke-width="2" opacity="0.48" />
        <path d="M0 395 Q210 374 430 398 T850 392 T960 402" fill="none" stroke="${palette.secondary}" stroke-width="2" opacity="0.34" />
        <!-- Simple Sailboat Silhouette -->
        <path d="M405 330 Q480 356 555 330 L535 348 L425 348 Z" fill="#091326" opacity="0.78" />
        <path d="M480 245 L480 330 L535 322 Z" fill="#FEF3C7" opacity="0.78" />
      `;
    case 'tricolor':
      return `
        ${stars}
        <rect x="0" y="0" width="960" height="190" fill="#EA580C" opacity="0.35" />
        <rect x="0" y="190" width="960" height="200" fill="#FFFFFF" opacity="0.12" />
        <rect x="0" y="390" width="960" height="210" fill="#15803D" opacity="0.38" />
        <!-- Ashoka Chakra Inspired Wheel -->
        <circle cx="480" cy="220" r="88" fill="none" stroke="#FFFFFF" stroke-width="4" opacity="0.55" />
        <circle cx="480" cy="220" r="14" fill="#FFFFFF" opacity="0.75" />
        ${Array.from({ length: 24 })
          .map((_, idx) => {
            const angle = idx * 15;
            return `<line x1="480" y1="220" x2="480" y2="136" stroke="#FFFFFF" stroke-width="2" opacity="0.45" transform="rotate(${angle} 480 220)" />`;
          })
          .join('')}
      `;
    case 'culinary':
      return `
        ${stars}
        ${mandala}
        <circle cx="480" cy="250" r="118" fill="#FDE68A" opacity="0.18" />
        <ellipse cx="480" cy="312" rx="140" ry="36" fill="#091326" opacity="0.36" />
        <path d="M350 296 Q350 375 480 375 Q610 375 610 296 Z" fill="#F59E0B" opacity="0.82" />
        <ellipse cx="480" cy="296" rx="130" ry="26" fill="#FDE047" opacity="0.88" />
        <ellipse cx="480" cy="296" rx="108" ry="18" fill="#C2410C" opacity="0.72" />
      `;
    case 'peacock':
    case 'mandala':
    default:
      return `
        ${stars}
        ${mandala}
        <!-- Stylized Lotus Petals -->
        <g fill="${palette.accent}" opacity="0.36">
          <path d="M480 290 Q440 205 480 155 Q520 205 480 290 Z" />
          <path d="M480 290 Q405 225 400 175 Q450 205 480 290 Z" />
          <path d="M480 290 Q555 225 560 175 Q510 205 480 290 Z" />
          <path d="M480 290 Q370 260 355 220 Q420 230 480 290 Z" />
          <path d="M480 290 Q590 260 605 220 Q540 230 480 290 Z" />
        </g>
      `;
  }
}

export function generateChatPosterSvg(
  rawPrompt: string,
  lang: Lang = 'en',
  seedInput?: string,
): string {
  const cleanPrompt = (rawPrompt || 'Incredible India').trim().slice(0, 120);
  const theme = detectPosterTheme(cleanPrompt);
  const palette = POSTER_PALETTES[theme];
  const seed = hashSeed(`${cleanPrompt}:${seedInput ?? ''}`);
  const sceneSvg = buildSceneArtwork(theme, palette, seed);
  const titleLines = wrapLines(cleanPrompt, lang === 'hi' ? 28 : 30, 2);
  const categoryLabel = lang === 'hi' ? palette.labelHi : palette.labelEn;
  const footerLabel =
    lang === 'hi'
      ? 'भारत क्विज़वर्स · Bharat WebBot चित्र कार्ड'
      : 'Bharat QuizVerse · Bharat WebBot Visual Card';

  const titleStartY = titleLines.length === 1 ? 470 : 454;
  const titleTextSvg = titleLines
    .map(
      (line, idx) =>
        `<text x="480" y="${titleStartY + idx * 46}" font-family="Georgia, 'Noto Sans Devanagari', serif" font-size="38" font-weight="700" fill="#FFFFFF" text-anchor="middle">${escapeXml(line)}</text>`,
    )
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="600" viewBox="0 0 960 600" role="img" aria-label="${escapeXml(cleanPrompt)}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${palette.bg1}" />
      <stop offset="52%" stop-color="${palette.bg2}" />
      <stop offset="100%" stop-color="${palette.bg3}" />
    </linearGradient>
    <linearGradient id="bottomFade" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#091326" stop-opacity="0" />
      <stop offset="100%" stop-color="#091326" stop-opacity="0.88" />
    </linearGradient>
  </defs>
  <rect width="960" height="600" fill="url(#bg)" />
  ${sceneSvg}
  <rect x="0" y="340" width="960" height="260" fill="url(#bottomFade)" />
  <!-- Decorative Border Frame -->
  <rect x="22" y="22" width="916" height="556" rx="24" fill="none" stroke="${palette.accent}" stroke-width="2" stroke-opacity="0.45" />
  <rect x="34" y="34" width="892" height="532" rx="18" fill="none" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.22" />
  <!-- Corner Accent Diamonds -->
  <g fill="${palette.accent}" opacity="0.85">
    <polygon points="480,14 488,22 480,30 472,22" />
    <polygon points="480,570 488,578 480,586 472,578" />
    <polygon points="14,300 22,292 30,300 22,308" />
    <polygon points="930,300 938,292 946,300 938,308" />
  </g>
  <!-- Top Theme Label -->
  <g transform="translate(480, 74)">
    <rect x="-150" y="-20" width="300" height="36" rx="18" fill="rgba(9,19,38,0.48)" stroke="${palette.accent}" stroke-width="1.5" stroke-opacity="0.65" />
    <text x="0" y="4" font-family="system-ui, 'Noto Sans Devanagari', sans-serif" font-size="14" font-weight="700" letter-spacing="1.2" fill="${palette.accent}" text-anchor="middle">${escapeXml(categoryLabel.toUpperCase())}</text>
  </g>
  ${titleTextSvg}
  <text x="480" y="544" font-family="system-ui, 'Noto Sans Devanagari', sans-serif" font-size="14" font-weight="600" fill="#E2E8F0" opacity="0.88" text-anchor="middle">${escapeXml(footerLabel)}</text>
</svg>`;
}
