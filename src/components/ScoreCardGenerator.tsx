import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Award,
  Check,
  Copy,
  Download,
  Eye,
  Flame,
  Link2,
  Palette,
  Share2,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { UI_COPY, t } from '../data/translations';
import type {
  AchievementBadge,
  Lang,
  QuizMode,
} from '../types/bharat';
import { OFFICIAL_SITE_ORIGIN, type QuizScoreSummary } from '../utils/quizEngine';
import { loadUserProgress } from '../utils/userProgress';

export type ScoreCardTheme = 'festive' | 'saffron' | 'peacock' | 'royal';

interface ScoreCardGeneratorProps {
  quizTitle: string;
  mode: QuizMode;
  summary: QuizScoreSummary;
  lang: Lang;
  dateKey: string;
  streakInfo: {
    activeStreak: number;
    longestStreak: number;
  };
  unlockedBadge?: AchievementBadge | null;
}

const THEME_CONFIGS: Record<
  ScoreCardTheme,
  {
    name: { en: string; hi: string };
    canvasBgStart: string;
    canvasBgMid: string;
    canvasBgEnd: string;
    canvasAccent: string;
    canvasGold: string;
    cardGradient: string;
    cardBorder: string;
    badgePill: string;
  }
> = {
  festive: {
    name: { en: 'Diwali Utsav', hi: 'दीपावली उत्सव' },
    canvasBgStart: '#7C2D12',
    canvasBgMid: '#B91C1C',
    canvasBgEnd: '#D97706',
    canvasAccent: '#F59E0B',
    canvasGold: '#FDE047',
    cardGradient: 'from-[#7C2D12] via-[#B91C1C] to-[#D97706]',
    cardBorder: 'border-yellow-300/60',
    badgePill: 'bg-yellow-400/20 text-yellow-100 border-yellow-300/50',
  },
  saffron: {
    name: { en: 'Saffron Heritage', hi: 'केसरिया विरासत' },
    canvasBgStart: '#0F2347',
    canvasBgMid: '#1E3A8A',
    canvasBgEnd: '#9A3412',
    canvasAccent: '#F97316',
    canvasGold: '#FBBF24',
    cardGradient: 'from-[#0F2347] via-[#1E3A8A] to-[#9A3412]',
    cardBorder: 'border-amber-400/40',
    badgePill: 'bg-amber-400/20 text-amber-200 border-amber-300/40',
  },
  peacock: {
    name: { en: 'Peacock Jewel', hi: 'मयूर नीलम' },
    canvasBgStart: '#064E3B',
    canvasBgMid: '#0F766E',
    canvasBgEnd: '#1E3A8A',
    canvasAccent: '#14B8A6',
    canvasGold: '#34D399',
    cardGradient: 'from-[#064E3B] via-[#0F766E] to-[#1E3A8A]',
    cardBorder: 'border-emerald-400/40',
    badgePill: 'bg-emerald-400/20 text-emerald-200 border-emerald-300/40',
  },
  royal: {
    name: { en: 'Royal Gold', hi: 'शाही स्वर्ण' },
    canvasBgStart: '#4C1D95',
    canvasBgMid: '#312E81',
    canvasBgEnd: '#831843',
    canvasAccent: '#A855F7',
    canvasGold: '#FDE047',
    cardGradient: 'from-[#4C1D95] via-[#312E81] to-[#831843]',
    cardBorder: 'border-yellow-400/40',
    badgePill: 'bg-yellow-400/20 text-yellow-200 border-yellow-300/40',
  },
};

export function ScoreCardGenerator({
  quizTitle,
  mode,
  summary,
  lang,
  dateKey,
  streakInfo,
  unlockedBadge,
}: ScoreCardGeneratorProps) {
  const [selectedTheme, setSelectedTheme] = useState<ScoreCardTheme>('festive');
  const [copiedText, setCopiedText] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isGeneratingPng, setIsGeneratingPng] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [showOgPreview, setShowOgPreview] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const theme = THEME_CONFIGS[selectedTheme];
  const bandLabel = t(UI_COPY.scoreCard.bandLabels[summary.band], lang);
  // Always share the official production URL rather than any dev/studio preview origin
  const shareUrlOrigin = OFFICIAL_SITE_ORIGIN;
  const previewApiOrigin =
    typeof window !== 'undefined' ? window.location.origin : OFFICIAL_SITE_ORIGIN;

  const challengerName =
    typeof window !== 'undefined'
      ? (loadUserProgress().profile?.displayName ?? '').replace(/\s+/g, ' ').trim().slice(0, 30)
      : '';

  // Dynamic shared URL containing quiz challenge, score, and optional challenger name
  const sharePath = lang === 'hi' ? `/hi/quiz/${mode}` : `/quiz/${mode}`;
  const challengeQuery = new URLSearchParams({
    challenge: mode,
    score: String(summary.correctCount),
    total: String(summary.totalQuestions),
    band: summary.band,
    streak: String(streakInfo.activeStreak),
    lang,
  });
  if (challengerName) {
    challengeQuery.set('challenger', challengerName);
  }
  const shareUrl = `${shareUrlOrigin}${sharePath}?${challengeQuery.toString()}`;

  // Dynamic Open Graph image preview URL (uses current origin so preview works immediately)
  const ogParams = new URLSearchParams({
    mode,
    score: String(summary.correctCount),
    total: String(summary.totalQuestions),
    band: summary.band,
    streak: String(streakInfo.activeStreak),
    lang,
    theme: selectedTheme,
  });
  if (challengerName) {
    ogParams.set('challenger', challengerName);
  }
  const ogImageUrl = `${previewApiOrigin}/api/og-image?${ogParams.toString()}`;

  // Custom pre-formatted message tailored for WhatsApp with markdown & emojis
  const challengePoints = summary.correctCount * 10 + 25;
  const whatsAppMessage =
    lang === 'hi'
      ? `🇮🇳 *भारत क्विज़वर्स चुनौती* 🇮🇳\n🎯 श्रेणी: *${quizTitle}*\n📊 स्कोर: *${summary.correctCount}/${summary.totalQuestions} (${summary.percentage}%)* · *+${challengePoints} पॉइंट्स*\n🏆 स्तर: *${bandLabel}*\n🔥 दैनिक स्ट्रीक: *${streakInfo.activeStreak} दिन*${
          unlockedBadge ? `\n✨ नई उपलब्धि: *${t(unlockedBadge.title, lang)}* 🏅` : ''
        }\n\n${
          unlockedBadge
            ? 'क्या आप मेरे पॉइंट्स और उपलब्धि को पीछे छोड़ सकते हैं? अभी चुनौती स्वीकार करें:'
            : 'क्या आप मेरे पॉइंट्स को पीछे छोड़ सकते हैं? अभी चुनौती स्वीकार करें:'
        }\n👉 ${shareUrl}`
      : `🇮🇳 *Bharat QuizVerse Challenge* 🇮🇳\n🎯 Quiz Arena: *${quizTitle}*\n📊 Score: *${summary.correctCount}/${summary.totalQuestions} (${summary.percentage}%)* · *+${challengePoints} pts*\n🏆 Mastery Band: *${bandLabel}*\n🔥 Daily Streak: *${streakInfo.activeStreak} days*${
          unlockedBadge ? `\n✨ Achievement Unlocked: *${t(unlockedBadge.title, lang)}* 🏅` : ''
        }\n\n${
          unlockedBadge
            ? 'Think you can beat my points & achievement? Accept the challenge now:'
            : 'Think you can beat my points? Accept the challenge now:'
        }\n👉 ${shareUrl}`;

  // Custom pre-formatted text for Twitter / X with hashtags
  const twitterTweet =
    lang === 'hi'
      ? `🎯 मैंने #BharatQuizVerse के ${quizTitle} में +${challengePoints} पॉइंट्स (${summary.correctCount}/${summary.totalQuestions}, ${summary.percentage}%) हासिल किए!${
          unlockedBadge ? ` 🏅 उपलब्धि: ${t(unlockedBadge.title, lang)}।` : ''
        } क्या आप मेरे पॉइंट्स${unlockedBadge ? ' और उपलब्धि' : ''} को पीछे छोड़ सकते हैं? #IncredibleIndia`
      : `🎯 I earned +${challengePoints} pts (${summary.correctCount}/${summary.totalQuestions}, ${summary.percentage}%) on ${quizTitle} in #BharatQuizVerse!${
          unlockedBadge ? ` 🏅 Achievement: ${t(unlockedBadge.title, lang)}.` : ''
        } Can you beat my points${unlockedBadge ? ' & achievement' : ''}? #IncredibleIndia #QuizIndia`;

  // Custom pre-formatted quote for Facebook sharer
  const facebookQuote =
    lang === 'hi'
      ? `🎯 मैंने भारत क्विज़वर्स के ${quizTitle} में +${challengePoints} पॉइंट्स (${summary.correctCount}/${summary.totalQuestions}) स्कोर किया!${
          unlockedBadge ? ` नई उपलब्धि: ${t(unlockedBadge.title, lang)}।` : ''
        } क्या आप मेरे पॉइंट्स${unlockedBadge ? ' और उपलब्धि' : ''} को पीछे छोड़ सकते हैं?`
      : `🎯 I earned +${challengePoints} pts (${summary.correctCount}/${summary.totalQuestions}) on ${quizTitle} in Bharat QuizVerse!${
          unlockedBadge ? ` Achievement unlocked: ${t(unlockedBadge.title, lang)}.` : ''
        } Can you beat my points${unlockedBadge ? ' & achievement' : ''}?`;

  // Renders canvas score card image at high resolution (1200 x 675)
  const renderCanvas = useCallback((): HTMLCanvasElement | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const width = 1200;
    const height = 675;
    canvas.width = width;
    canvas.height = height;

    // 1. Background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    bgGrad.addColorStop(0, theme.canvasBgStart);
    bgGrad.addColorStop(0.5, theme.canvasBgMid);
    bgGrad.addColorStop(1, theme.canvasBgEnd);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // 2. Decorative concentric rings in background
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1.5;
    for (let r = 80; r <= 600; r += 70) {
      ctx.beginPath();
      ctx.arc(width - 150, height / 2, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // 3. Elegant border with inner gold border
    ctx.save();
    ctx.strokeStyle = theme.canvasGold;
    ctx.lineWidth = 4;
    ctx.strokeRect(32, 32, width - 64, height - 64);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1;
    ctx.strokeRect(42, 42, width - 84, height - 84);
    ctx.restore();

    // 4. Corner decorative brackets
    const bracketSize = 24;
    const corners = [
      [32, 32, 1, 1],
      [width - 32, 32, -1, 1],
      [32, height - 32, 1, -1],
      [width - 32, height - 32, -1, -1],
    ];
    ctx.fillStyle = theme.canvasGold;
    corners.forEach(([x, y, dx, dy]) => {
      ctx.fillRect(x, y, dx * bracketSize, dy * 4);
      ctx.fillRect(x, y, dx * 4, dy * bracketSize);
    });

    // 5. Header Brand Mark & Kicker
    ctx.fillStyle = theme.canvasGold;
    ctx.font = 'bold 24px system-ui, -apple-system, sans-serif';
    ctx.fillText('☸️  BHARAT QUIZVERSE', 80, 95);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.font = '500 18px system-ui, -apple-system, sans-serif';
    ctx.fillText(`Official Quiz Scorecard · ${dateKey}`, width - 360, 95);

    // 6. Quiz Arena Title
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 44px Georgia, serif';
    ctx.fillText(quizTitle, 80, 170);

    // 7. Large Score Display
    ctx.fillStyle = theme.canvasGold;
    ctx.font = '900 100px system-ui, -apple-system, sans-serif';
    ctx.fillText(`${summary.correctCount} / ${summary.totalQuestions}`, 80, 290);

    // 8. Percentage Pill
    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.beginPath();
    ctx.roundRect(440, 210, 220, 64, 32);
    ctx.fill();
    ctx.strokeStyle = theme.canvasGold;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 30px system-ui, -apple-system, sans-serif';
    ctx.fillText(`${summary.percentage}% Accuracy`, 465, 254);
    ctx.restore();

    // 9. Badges & Metrics Row
    // Pill 1: Band
    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.beginPath();
    ctx.roundRect(80, 340, 280, 56, 16);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#FDE68A';
    ctx.font = 'bold 22px system-ui, -apple-system, sans-serif';
    ctx.fillText(`🏆 ${bandLabel}`, 105, 376);
    ctx.restore();

    // Pill 2: Streak
    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.beginPath();
    ctx.roundRect(380, 340, 280, 56, 16);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#FDBA74';
    ctx.font = 'bold 22px system-ui, -apple-system, sans-serif';
    ctx.fillText(`🔥 ${streakInfo.activeStreak} Day Streak`, 405, 376);
    ctx.restore();

    // 10. Unlocked Badge Highlight (if present)
    if (unlockedBadge) {
      ctx.save();
      const badgeGrad = ctx.createLinearGradient(80, 420, 700, 480);
      badgeGrad.addColorStop(0, 'rgba(245, 158, 11, 0.3)');
      badgeGrad.addColorStop(1, 'rgba(251, 191, 36, 0.1)');
      ctx.fillStyle = badgeGrad;
      ctx.beginPath();
      ctx.roundRect(80, 420, 640, 60, 16);
      ctx.fill();
      ctx.strokeStyle = theme.canvasGold;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 22px system-ui, -apple-system, sans-serif';
      ctx.fillText(
        `✨ Unlocked Honor: ${t(unlockedBadge.title, lang)} (${unlockedBadge.tier.toUpperCase()})`,
        105,
        458,
      );
      ctx.restore();
    } else {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
      ctx.font = 'italic 20px Georgia, serif';
      ctx.fillText(
        lang === 'hi'
          ? 'सत्यमेव जयते · भारत की समृद्ध सांस्कृतिक विरासत का अन्वेषण'
          : 'Satyameva Jayate · Exploring the rich cultural tapestry of Incredible India',
        80,
        455,
      );
    }

    // 11. Footer Watermark & URL
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.font = '600 20px system-ui, -apple-system, sans-serif';
    ctx.fillText('Test your knowledge at bharat-quizverse.vercel.app', 80, height - 70);

    ctx.fillStyle = theme.canvasGold;
    ctx.font = 'bold 18px system-ui, -apple-system, sans-serif';
    ctx.fillText('English & हिंदी · 28 States · Heritage · Culture', width - 490, height - 70);

    return canvas;
  }, [quizTitle, dateKey, summary, streakInfo, unlockedBadge, theme, bandLabel, lang]);

  useEffect(() => {
    renderCanvas();
  }, [renderCanvas]);

  // Handle Download PNG
  const handleDownloadPng = async () => {
    setIsGeneratingPng(true);
    try {
      const canvas = renderCanvas();
      if (!canvas) return;

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `bharat-quizverse-score-${mode}-${dateKey}.png`;
      link.href = dataUrl;
      link.click();
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3000);
    } catch {
      // Ignore download errors
    } finally {
      setIsGeneratingPng(false);
    }
  };

  // Handle WhatsApp Share
  const handleShareWhatsApp = () => {
    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(whatsAppMessage)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  // Handle Twitter / X Share
  const handleShareTwitter = () => {
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      twitterTweet,
    )}&url=${encodeURIComponent(shareUrl)}`;
    window.open(twitterUrl, '_blank', 'noopener,noreferrer');
  };

  // Handle Facebook Share
  const handleShareFacebook = () => {
    const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      shareUrl,
    )}&quote=${encodeURIComponent(facebookQuote)}`;
    window.open(fbUrl, '_blank', 'noopener,noreferrer');
  };

  // Handle Copy Score Text
  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(whatsAppMessage);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2600);
    } catch {
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2600);
    }
  };

  // Handle Copy Challenge Link (with Open Graph parameters)
  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2600);
    } catch {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2600);
    }
  };

  // Handle Device Share (Web Share API)
  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        const canvas = renderCanvas();
        if (canvas && navigator.canShare) {
          canvas.toBlob(async (blob) => {
            if (blob) {
              const file = new File([blob], `bharat-score-${mode}.png`, { type: 'image/png' });
              if (navigator.canShare({ files: [file] })) {
                await navigator.share({
                  title: quizTitle,
                  text: whatsAppMessage,
                  files: [file],
                });
                return;
              }
            }
            await navigator.share({
              title: quizTitle,
              text: whatsAppMessage,
              url: shareUrl,
            });
          }, 'image/png');
          return;
        }

        await navigator.share({
          title: quizTitle,
          text: whatsAppMessage,
          url: shareUrl,
        });
      } catch {
        handleCopyText();
      }
    } else {
      handleCopyText();
    }
  };

  return (
    <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      {/* Offscreen Canvas for crisp high-DPI image generation */}
      <canvas ref={canvasRef} className="hidden" aria-hidden="true" />

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D96B12]">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>{t(UI_COPY.scoreCard.generatorTitle, lang)}</span>
          </div>
          <h3
            className="mt-1 text-xl font-bold text-[#0F2347] sm:text-2xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t(UI_COPY.scoreCard.generatorTitle, lang)}
          </h3>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
            {t(UI_COPY.scoreCard.generatorSubtitle, lang)}
          </p>
        </div>

        {/* Theme Palette Switcher & OG Card Preview Toggle */}
        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-1.5">
            <Palette className="ml-1 h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span className="text-[11px] font-medium text-slate-500">
              {t(UI_COPY.scoreCard.cardTheme, lang)}:
            </span>
            {(['festive', 'saffron', 'peacock', 'royal'] as const).map((thKey) => {
              const isSelected = selectedTheme === thKey;
              const th = THEME_CONFIGS[thKey];
              return (
                <button
                  key={thKey}
                  type="button"
                  onClick={() => setSelectedTheme(thKey)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                    isSelected
                      ? 'bg-[#0F2347] text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {th.name[lang]}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowOgPreview((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
              showOgPreview
                ? 'border-[#0F2347] bg-[#0F2347] text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t(UI_COPY.scoreCard.previewOgCard, lang)}</span>
          </button>
        </div>
      </div>

      {/* Live Preview Card */}
      <div
        className={`card-3d-elevated mt-6 overflow-hidden rounded-2xl border-2 ${theme.cardBorder} bg-gradient-to-br ${theme.cardGradient} p-6 text-white sm:p-8`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-4 text-xs font-semibold">
          <div className="flex items-center gap-2 text-amber-300">
            <Award className="h-4 w-4" aria-hidden="true" />
            <span className="tracking-wide">BHARAT QUIZVERSE</span>
          </div>
          <span className="text-white/80 tabular-nums">{dateKey}</span>
        </div>

        <div className="mt-5 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="text-xs font-medium text-amber-200">{quizTitle}</div>
            <div className="mt-1 text-4xl font-black tracking-tight sm:text-5xl tabular-nums text-white">
              {summary.correctCount} / {summary.totalQuestions}
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold ${theme.badgePill}`}>
                <Trophy className="h-3 w-3" aria-hidden="true" />
                <span>{summary.percentage}% Accuracy</span>
              </span>
              <span className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold ${theme.badgePill}`}>
                <span>{bandLabel}</span>
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-orange-400/40 bg-orange-500/20 px-3 py-1 text-xs font-bold text-orange-200">
                <Flame className="h-3 w-3" aria-hidden="true" />
                <span className="tabular-nums">
                  {streakInfo.activeStreak} {lang === 'hi' ? 'दिन स्ट्रीक' : 'Day Streak'}
                </span>
              </span>
            </div>
          </div>

          {unlockedBadge ? (
            <div className="rounded-xl border border-amber-300/40 bg-white/15 p-4 backdrop-blur-xs sm:max-w-xs">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t(UI_COPY.scoreCard.unlockedBadgeNotice, lang)}</span>
              </div>
              <div className="mt-1 text-sm font-bold text-white">
                {t(unlockedBadge.title, lang)}
              </div>
              <div className="mt-0.5 text-xs text-white/85">
                {t(unlockedBadge.description, lang)}
              </div>
            </div>
          ) : (
            <div className="hidden sm:block text-right text-xs text-white/70 italic">
              {lang === 'hi' ? 'सत्यमेव जयते · भारत ज्ञान यात्रा' : 'Satyameva Jayate · India Knowledge Quest'}
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-4 text-[11px] text-white/75">
          <span>bharat-quizverse.vercel.app</span>
          <span>{lang === 'hi' ? 'द्विभाषी ज्ञान एवं प्रश्नोत्तरी मंच' : 'Bilingual Knowledge & Quiz Arena'}</span>
        </div>
      </div>

      {/* Dynamic Open Graph Card Live Preview (When toggled) */}
      {showOgPreview ? (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-700">
            <div className="flex items-center gap-1.5">
              <Eye className="h-4 w-4 text-[#D96B12]" aria-hidden="true" />
              <span>{t(UI_COPY.scoreCard.previewOgCard, lang)} (1200 × 630 Open Graph Image)</span>
            </div>
            <span className="text-[11px] font-normal text-slate-500">
              Live crawler / social link image generated dynamically
            </span>
          </div>
          <div className="mt-3 overflow-hidden rounded-xl border border-slate-300 shadow-md">
            <img
              src={ogImageUrl}
              alt="Dynamic Open Graph Social Share Card"
              className="w-full aspect-[1200/630] object-cover"
              loading="lazy"
            />
          </div>
          <p className="mt-2 text-xs text-slate-500">
            When friends click your shared link on WhatsApp, Facebook, or Twitter, their platform will automatically render this dynamic Open Graph image card.
          </p>
        </div>
      ) : null}

      {/* Social Sharing Action Buttons: WhatsApp, Twitter, Facebook, Download PNG, Copy Text, Copy Link */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        {/* WhatsApp Button */}
        <button
          type="button"
          onClick={handleShareWhatsApp}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#1EBE5D] transition-colors"
        >
          <Share2 className="h-4 w-4" aria-hidden="true" />
          <span>{t(UI_COPY.scoreCard.shareWhatsApp, lang)}</span>
        </button>

        {/* Twitter / X Button */}
        <button
          type="button"
          onClick={handleShareTwitter}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-black px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-slate-800 transition-colors"
        >
          <span className="font-bold">𝕏</span>
          <span>{t(UI_COPY.scoreCard.shareTwitter, lang)}</span>
        </button>

        {/* Facebook Button */}
        <button
          type="button"
          onClick={handleShareFacebook}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1877F2] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#166fe5] transition-colors"
        >
          <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
          <span>{t(UI_COPY.scoreCard.shareFacebook, lang)}</span>
        </button>

        {/* Download Scorecard PNG */}
        <button
          type="button"
          onClick={handleDownloadPng}
          disabled={isGeneratingPng}
          className="btn-3d-saffron inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white"
        >
          {downloadSuccess ? (
            <Check className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Download className="h-4 w-4" aria-hidden="true" />
          )}
          <span>
            {downloadSuccess
              ? t(UI_COPY.scoreCard.downloaded, lang)
              : isGeneratingPng
                ? t(UI_COPY.scoreCard.downloading, lang)
                : t(UI_COPY.scoreCard.downloadCard, lang)}
          </span>
        </button>

        {/* Copy Challenge Link */}
        <button
          type="button"
          onClick={handleCopyShareLink}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50/70 px-4 py-2.5 text-xs font-bold text-indigo-950 hover:bg-indigo-100 transition-colors"
        >
          {copiedLink ? (
            <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          ) : (
            <Link2 className="h-4 w-4 text-indigo-700" aria-hidden="true" />
          )}
          <span>
            {copiedLink
              ? t(UI_COPY.scoreCard.shareUrlCopied, lang)
              : t(UI_COPY.scoreCard.copyShareLink, lang)}
          </span>
        </button>

        {/* Copy Score Text */}
        <button
          type="button"
          onClick={handleCopyText}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-[#0F2347] hover:bg-slate-50 transition-colors"
        >
          {copiedText ? (
            <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4 text-slate-500" aria-hidden="true" />
          )}
          <span>
            {copiedText
              ? t(UI_COPY.scoreCard.copiedText, lang)
              : t(UI_COPY.scoreCard.copyText, lang)}
          </span>
        </button>

        {/* Native Web Share button (if supported) */}
        {typeof navigator !== 'undefined' && typeof navigator.share === 'function' ? (
          <button
            type="button"
            onClick={handleNativeShare}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <Share2 className="h-4 w-4 text-slate-600" aria-hidden="true" />
            <span>{t(UI_COPY.scoreCard.nativeShare, lang)}</span>
          </button>
        ) : null}
      </div>
    </div>
  );
}
