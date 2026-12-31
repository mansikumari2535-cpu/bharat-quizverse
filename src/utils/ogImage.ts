export interface OgImageOptions {
  mode?: string;
  score?: number | string;
  total?: number | string;
  band?: 'master' | 'explorer' | 'learner' | string;
  streak?: number | string;
  challenger?: string;
  lang?: 'en' | 'hi';
  theme?: 'saffron' | 'peacock' | 'royal' | 'festive';
  title?: string;
}

const MODE_LABELS: Record<string, { en: string; hi: string }> = {
  daily: { en: 'Daily India Challenge', hi: 'दैनिक भारत चैलेंज' },
  'india-gk': { en: 'India GK Quiz', hi: 'भारत सामान्य ज्ञान क्विज़' },
  'guess-state': { en: 'Guess the Indian State', hi: 'भारतीय राज्य पहचानें' },
  'guess-monument': { en: 'Guess the Monument', hi: 'प्रसिद्ध स्मारक पहचानें' },
  'indian-food': { en: 'Indian Food Quiz', hi: 'भारतीय व्यंजन क्विज़' },
  'indian-culture': { en: 'Indian Culture Quiz', hi: 'भारतीय संस्कृति क्विज़' },
};

const BAND_LABELS: Record<string, { en: string; hi: string }> = {
  master: { en: 'Heritage Master', hi: 'विरासत मर्मज्ञ' },
  explorer: { en: 'Heritage Explorer', hi: 'विरासत अन्वेषक' },
  learner: { en: 'Heritage Learner', hi: 'विरासत शिक्षार्थी' },
};

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function generateOgImageSvg(options: OgImageOptions = {}): string {
  const lang = options.lang === 'hi' ? 'hi' : 'en';
  const theme = options.theme || 'saffron';

  // Theme Gradients
  let bgGradientStart = '#0F2347';
  let bgGradientMid = '#1E3A8A';
  let bgGradientEnd = '#9A3412';
  let accentGold = '#FBBF24';
  let pillBg = 'rgba(251, 191, 36, 0.2)';
  let pillBorder = '#FBBF24';

  if (theme === 'peacock') {
    bgGradientStart = '#064E3B';
    bgGradientMid = '#0F766E';
    bgGradientEnd = '#1E3A8A';
    accentGold = '#34D399';
    pillBg = 'rgba(52, 211, 153, 0.2)';
    pillBorder = '#34D399';
  } else if (theme === 'royal') {
    bgGradientStart = '#4C1D95';
    bgGradientMid = '#312E81';
    bgGradientEnd = '#831843';
    accentGold = '#FDE047';
    pillBg = 'rgba(253, 224, 71, 0.2)';
    pillBorder = '#FDE047';
  } else if (theme === 'festive') {
    bgGradientStart = '#7C2D12';
    bgGradientMid = '#B91C1C';
    bgGradientEnd = '#D97706';
    accentGold = '#FDE047';
    pillBg = 'rgba(253, 224, 71, 0.22)';
    pillBorder = '#FDE047';
  }

  const scoreNum =
    options.score !== undefined && options.score !== null ? Number(options.score) : null;
  const totalNum =
    options.total !== undefined && options.total !== null ? Number(options.total) : null;
  const hasScore = scoreNum !== null && totalNum !== null && !Number.isNaN(scoreNum) && !Number.isNaN(totalNum);

  const percentage = hasScore && totalNum > 0 ? Math.round((scoreNum / totalNum) * 100) : 0;
  const bandKey = options.band || (percentage >= 80 ? 'master' : percentage >= 50 ? 'explorer' : 'learner');
  const bandLabel = BAND_LABELS[bandKey]?.[lang] || (lang === 'hi' ? 'विरासत अन्वेषक' : 'Heritage Explorer');

  const modeKey = options.mode || 'india-gk';
  const modeTitle = options.title || MODE_LABELS[modeKey]?.[lang] || (lang === 'hi' ? 'भारत क्विज़वर्स' : 'Bharat QuizVerse');
  const streakNum = options.streak ? Number(options.streak) : 0;
  const challengerName =
    typeof options.challenger === 'string'
      ? options.challenger.replace(/\s+/g, ' ').trim().slice(0, 28)
      : '';
  const hasChallenger = challengerName.length > 0;

  // 24 Ashoka chakra spokes SVG
  let spokesSvg = '';
  for (let i = 0; i < 24; i++) {
    const angle = (i * 360) / 24;
    const rad = (angle * Math.PI) / 180;
    const x2 = 980 + 130 * Math.cos(rad);
    const y2 = 315 + 130 * Math.sin(rad);
    spokesSvg += `<line x1="980" y1="315" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#FBBF24" stroke-width="1.8" stroke-opacity="0.18"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${bgGradientStart}"/>
      <stop offset="50%" stop-color="${bgGradientMid}"/>
      <stop offset="100%" stop-color="${bgGradientEnd}"/>
    </linearGradient>
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FDE68A"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
  </defs>

  <!-- Background -->
  <rect width="1200" height="630" fill="url(#bgGrad)"/>

  <!-- Decorative Chakra Backdrop Motif -->
  <g opacity="0.85">
    <circle cx="980" cy="315" r="170" fill="none" stroke="#FBBF24" stroke-width="1.5" stroke-opacity="0.12"/>
    <circle cx="980" cy="315" r="130" fill="none" stroke="#FBBF24" stroke-width="2.5" stroke-opacity="0.2"/>
    <circle cx="980" cy="315" r="28" fill="none" stroke="#FBBF24" stroke-width="3" stroke-opacity="0.25"/>
    <circle cx="980" cy="315" r="10" fill="#FBBF24" fill-opacity="0.3"/>
    ${spokesSvg}
    <circle cx="980" cy="315" r="240" fill="none" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.05"/>
    <circle cx="980" cy="315" r="320" fill="none" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.04"/>
  </g>

  <!-- Elegant Inner Border -->
  <rect x="36" y="36" width="1128" height="558" rx="24" fill="none" stroke="${accentGold}" stroke-width="3" stroke-opacity="0.45"/>
  <rect x="46" y="46" width="1108" height="538" rx="18" fill="none" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.15"/>

  <!-- Corner Accents -->
  <path d="M 36 64 L 36 36 L 64 36" fill="none" stroke="${accentGold}" stroke-width="6"/>
  <path d="M 1164 64 L 1164 36 L 1136 36" fill="none" stroke="${accentGold}" stroke-width="6"/>
  <path d="M 36 566 L 36 594 L 64 594" fill="none" stroke="${accentGold}" stroke-width="6"/>
  <path d="M 1164 566 L 1164 594 L 1136 594" fill="none" stroke="${accentGold}" stroke-width="6"/>

  <!-- Top Brand Header -->
  <g transform="translate(80, 92)">
    <text x="0" y="0" font-family="system-ui, -apple-system, 'Noto Sans Devanagari', sans-serif" font-size="24" font-weight="900" fill="${accentGold}" letter-spacing="2">☸ BHARAT QUIZVERSE</text>
    <text x="1040" y="0" text-anchor="end" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="600" fill="#FFFFFF" fill-opacity="0.8">${
      hasChallenger
        ? 'FRIEND CHALLENGE · OFFICIAL QUIZ SCORECARD'
        : hasScore
          ? 'OFFICIAL QUIZ SCORECARD'
          : 'BILINGUAL INDIAN KNOWLEDGE'
    }</text>
  </g>

  <!-- Main Content -->
  ${
    hasScore
      ? `
  <!-- Quiz Title -->
  <text x="80" y="170" font-family="Georgia, 'Noto Sans Devanagari', serif" font-size="44" font-weight="bold" fill="#FFFFFF">
    ${escapeXml(modeTitle)}
  </text>

  <!-- Big Score Display -->
  <g transform="translate(80, 290)">
    <text x="0" y="0" font-family="system-ui, -apple-system, sans-serif" font-size="105" font-weight="900" fill="url(#goldGrad)">
      ${scoreNum} / ${totalNum}
    </text>

    <!-- Percentage Pill -->
    <rect x="360" y="-80" width="230" height="66" rx="33" fill="${pillBg}" stroke="${pillBorder}" stroke-width="2"/>
    <text x="475" y="-36" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="30" font-weight="800" fill="#FFFFFF">
      ${percentage}% Accuracy
    </text>
  </g>

  <!-- Badges Row -->
  <g transform="translate(80, 345)">
    <!-- Band Pill -->
    <rect x="0" y="0" width="280" height="54" rx="16" fill="rgba(0,0,0,0.3)" stroke="rgba(255,255,255,0.25)" stroke-width="1.5"/>
    <text x="140" y="34" text-anchor="middle" font-family="system-ui, -apple-system, 'Noto Sans Devanagari', sans-serif" font-size="20" font-weight="bold" fill="#FDE68A">
      🏆 ${escapeXml(bandLabel)}
    </text>

    <!-- Streak Pill -->
    <rect x="300" y="0" width="250" height="54" rx="16" fill="rgba(0,0,0,0.3)" stroke="rgba(255,255,255,0.25)" stroke-width="1.5"/>
    <text x="425" y="34" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="bold" fill="#FDBA74">
      🔥 ${streakNum > 0 ? `${streakNum} Day Streak` : 'Daily Challenge'}
    </text>

    ${
      hasChallenger
        ? `
    <!-- Challenger Pill -->
    <rect x="570" y="0" width="380" height="54" rx="16" fill="${pillBg}" stroke="${pillBorder}" stroke-width="1.5"/>
    <text x="760" y="34" text-anchor="middle" font-family="system-ui, -apple-system, 'Noto Sans Devanagari', sans-serif" font-size="20" font-weight="bold" fill="#FFFFFF">
      ⚔️ ${lang === 'hi' ? `${escapeXml(challengerName)} की चुनौती` : `Challenge by ${escapeXml(challengerName)}`}
    </text>
    `
        : ''
    }
  </g>

  <!-- Social Challenge Message -->
  <text x="80" y="460" font-family="Georgia, 'Noto Sans Devanagari', serif" font-size="24" font-style="italic" fill="#FFFFFF" fill-opacity="0.92">
    ${
      hasChallenger
        ? lang === 'hi'
          ? `क्या आप ${escapeXml(challengerName)} का ${scoreNum}/${totalNum} स्कोर तोड़ सकते हैं? अभी खेलें!`
          : `Can you beat ${escapeXml(challengerName)}’s ${scoreNum}/${totalNum} score? Play &amp; prove it!`
        : lang === 'hi'
          ? 'क्या आप मेरा स्कोर पीछे छोड़ सकते हैं? भारत के इतिहास, राज्यों और संस्कृति पर खेलें!'
          : 'Can you beat my score? Test your knowledge of India’s states, monuments &amp; culture!'
    }
  </text>
  `
      : `
  <!-- Generic Hub Card -->
  <text x="80" y="175" font-family="Georgia, 'Noto Sans Devanagari', serif" font-size="48" font-weight="bold" fill="#FFFFFF">
    ${lang === 'hi' ? 'भारत को जानें। अपना ज्ञान परखें।' : 'Explore India. Test Your Knowledge.'}
  </text>
  <text x="80" y="230" font-family="system-ui, -apple-system, 'Noto Sans Devanagari', sans-serif" font-size="22" fill="#E2E8F0" fill-opacity="0.9">
    ${
      lang === 'hi'
        ? 'भारतीय राज्यों, स्मारकों, संस्कृति, भूगोल और व्यंजनों पर स्तरवार क्विज़ एवं ज्ञान केंद्र।'
        : 'Interactive bilingual quizzes on states, monuments, geography, history, and cuisine.'
    }
  </text>

  <!-- Feature Pills -->
  <g transform="translate(80, 290)">
    <rect x="0" y="0" width="250" height="50" rx="14" fill="rgba(255,255,255,0.12)" stroke="${accentGold}" stroke-width="1.5"/>
    <text x="125" y="32" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="bold" fill="#FFFFFF">🏛️ 28 States &amp; 8 UTs</text>

    <rect x="270" y="0" width="250" height="50" rx="14" fill="rgba(255,255,255,0.12)" stroke="${accentGold}" stroke-width="1.5"/>
    <text x="395" y="32" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="bold" fill="#FFFFFF">🏰 Heritage Sites</text>

    <rect x="540" y="0" width="250" height="50" rx="14" fill="rgba(255,255,255,0.12)" stroke="${accentGold}" stroke-width="1.5"/>
    <text x="665" y="32" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="bold" fill="#FFFFFF">🍛 Regional Cuisine</text>
  </g>

  <g transform="translate(80, 360)">
    <rect x="0" y="0" width="250" height="50" rx="14" fill="rgba(255,255,255,0.12)" stroke="${accentGold}" stroke-width="1.5"/>
    <text x="125" y="32" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="bold" fill="#FFFFFF">🇮🇳 Constitution &amp; GK</text>

    <rect x="270" y="0" width="250" height="50" rx="14" fill="rgba(255,255,255,0.12)" stroke="${accentGold}" stroke-width="1.5"/>
    <text x="395" y="32" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="bold" fill="#FFFFFF">🪔 Festivals &amp; Arts</text>

    <rect x="540" y="0" width="250" height="50" rx="14" fill="rgba(255,255,255,0.12)" stroke="${accentGold}" stroke-width="1.5"/>
    <text x="665" y="32" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="bold" fill="#FFFFFF">⚡ Daily Challenge</text>
  </g>
  `
  }

  <!-- Footer Watermark & Motto -->
  <g transform="translate(80, 545)">
    <text x="0" y="0" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="bold" fill="#FFFFFF" fill-opacity="0.9">
      bharat-quizverse.vercel.app
    </text>
    <text x="1040" y="0" text-anchor="end" font-family="Georgia, 'Noto Sans Devanagari', serif" font-size="18" font-weight="600" fill="${accentGold}">
      सत्यमेव जयते · Incredible India
    </text>
  </g>
</svg>`;
}
