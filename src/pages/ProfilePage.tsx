import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  Compass,
  Edit3,
  Flame,
  GraduationCap,
  History,
  Landmark,
  Lock,
  RotateCcw,
  Scroll,
  ShieldCheck,
  Sparkles,
  Trash2,
  TrendingUp,
  Trophy,
  Utensils,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DailyCheckInWidget } from '../components/DailyCheckInWidget';
import { openGlobalLeaderboard } from '../utils/leaderboard';
import {
  AnimatedNumber,
  MotionReveal,
  MotionStaggerGrid,
  MotionStaggerItem,
} from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { CULTURE_STUDY_MODULES } from '../data/cultureStudy';
import { QUIZ_MODES } from '../data/quizzes';
import { UI_COPY, t } from '../data/translations';
import type {
  Lang,
  QuizMode,
  UserProfileCustomization,
  UserProgressState,
} from '../types/bharat';
import {
  BADGE_TIER_COLORS,
  computeHistoricalStats,
  computeProfileStats,
  evaluateUserBadges,
  USER_AVATARS,
  USER_TITLES,
} from '../utils/achievementBadges';
import { getLocalDateKey } from '../utils/quizEngine';
import { buildPath } from '../utils/routing';
import { LEVEL_ACCENTS, MODE_PALETTES } from '../utils/themeColors';
import {
  clearUserProgress,
  getDisplayStreak,
  getRecentStreakDays,
  loadUserProgress,
  saveUserProfile,
  subscribeToUserProgress,
} from '../utils/userProgress';

const CULTURE_STUDIED_KEY = 'bharat_culture_studied_v1';

function loadStudiedCultureIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CULTURE_STUDIED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string')
      : [];
  } catch {
    return [];
  }
}

interface ProfilePageProps {
  lang: Lang;
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function ProfilePage({ lang, currentPath, onNavigate }: ProfilePageProps) {
  const [progress, setProgress] = useState<UserProgressState>(() => loadUserProgress());
  const [studiedCultureIds] = useState<string[]>(() => loadStudiedCultureIds());
  const [confirmReset, setConfirmReset] = useState(false);
  const [badgeFilter, setBadgeFilter] = useState<'all' | 'unlocked' | 'locked'>('all');
  const [historyModeFilter, setHistoryModeFilter] = useState<'all' | QuizMode>('all');

  // Profile Customization state
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileNameInput, setProfileNameInput] = useState(
    progress.profile?.displayName || (lang === 'hi' ? 'भारत जिज्ञासु' : 'Bharat Explorer'),
  );
  const [selectedAvatar, setSelectedAvatar] = useState(progress.profile?.avatarId || 'peacock');
  const [selectedTitle, setSelectedTitle] = useState<UserProfileCustomization['titleKey']>(
    progress.profile?.titleKey || 'explorer',
  );
  const [profileSaveToast, setProfileSaveToast] = useState(false);

  const dateKey = getLocalDateKey();
  useEffect(() => {
    return subscribeToUserProgress(() => {
      setProgress(loadUserProgress());
    });
  }, []);

  const streakInfo = getDisplayStreak(progress, dateKey);
  const recentStreakDays = useMemo(
    () => getRecentStreakDays(progress, dateKey, 14),
    [progress, dateKey],
  );
  const profileStats = useMemo(() => computeProfileStats(progress), [progress]);
  const historicalStats = useMemo(() => computeHistoricalStats(progress), [progress]);
  const badgeResults = useMemo(() => evaluateUserBadges(progress), [progress]);

  const filteredHistory = useMemo(() => {
    if (historyModeFilter === 'all') {
      return progress.recentHistory;
    }
    return progress.recentHistory.filter((entry) => entry.mode === historyModeFilter);
  }, [progress.recentHistory, historyModeFilter]);

  const cultureSummary = useMemo(() => {
    const studiedSet = new Set(studiedCultureIds);
    const total = CULTURE_STUDY_MODULES.length;
    const done = CULTURE_STUDY_MODULES.filter((m) => studiedSet.has(m.id)).length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    const byLevel = (['beginner', 'intermediate', 'advanced'] as const).map((lvl) => {
      const levelMods = CULTURE_STUDY_MODULES.filter((m) => m.level === lvl);
      const levelDone = levelMods.filter((m) => studiedSet.has(m.id)).length;
      return { level: lvl, done: levelDone, total: levelMods.length };
    });
    return { done, total, pct, byLevel };
  }, [studiedCultureIds]);

  const filteredBadges = useMemo(() => {
    if (badgeFilter === 'unlocked') {
      return badgeResults.badges.filter((b) => b.isUnlocked);
    }
    if (badgeFilter === 'locked') {
      return badgeResults.badges.filter((b) => !b.isUnlocked);
    }
    return badgeResults.badges;
  }, [badgeResults.badges, badgeFilter]);

  const currentAvatar =
    USER_AVATARS.find((a) => a.id === (progress.profile?.avatarId || selectedAvatar)) ||
    USER_AVATARS[0];
  const currentTitleKey = progress.profile?.titleKey || selectedTitle;
  const currentTitleText = USER_TITLES[currentTitleKey] || USER_TITLES.explorer;

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const handleConfirmClear = () => {
    const empty = clearUserProgress();
    setProgress(empty);
    setConfirmReset(false);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = saveUserProfile({
      displayName: profileNameInput.trim().slice(0, 30) || (lang === 'hi' ? 'भारत जिज्ञासु' : 'Bharat Explorer'),
      avatarId: selectedAvatar,
      titleKey: selectedTitle,
    });
    setProgress(updated);
    setIsEditingProfile(false);
    setProfileSaveToast(true);
    setTimeout(() => setProfileSaveToast(false), 2600);
  };

  const renderBadgeIcon = (iconName: string) => {
    switch (iconName) {
      case 'Scroll':
        return <Scroll className="h-6 w-6" aria-hidden="true" />;
      case 'Utensils':
        return <Utensils className="h-6 w-6" aria-hidden="true" />;
      case 'Landmark':
        return <Landmark className="h-6 w-6" aria-hidden="true" />;
      case 'Compass':
        return <Compass className="h-6 w-6" aria-hidden="true" />;
      case 'Sparkles':
        return <Sparkles className="h-6 w-6" aria-hidden="true" />;
      case 'Flame':
        return <Flame className="h-6 w-6" aria-hidden="true" />;
      case 'Trophy':
        return <Trophy className="h-6 w-6" aria-hidden="true" />;
      case 'ShieldCheck':
        return <ShieldCheck className="h-6 w-6" aria-hidden="true" />;
      case 'GraduationCap':
        return <GraduationCap className="h-6 w-6" aria-hidden="true" />;
      default:
        return <Award className="h-6 w-6" aria-hidden="true" />;
    }
  };

  const title =
    lang === 'hi'
      ? 'मेरी प्रगति और उपलब्धि पदक – भारत क्विज़वर्स'
      : 'My Profile, Badges & Quiz Progress – Bharat QuizVerse';
  const desc = t(UI_COPY.progress.pageSubtitle, lang);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead title={title} description={desc} lang={lang} pathname={currentPath} />
      <Breadcrumbs
        lang={lang}
        items={[{ label: t(UI_COPY.nav.progress, lang) }]}
        onNavigate={onNavigate}
      />

      {/* User Identity Banner */}
      <section className="mb-6 rounded-2xl border border-pink-200 bg-gradient-to-r from-[#FFF7ED] via-[#FDF2F8]/85 to-[#E0F2FE]/80 p-5 shadow-xs sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-100 via-orange-100 to-amber-200 text-3xl shadow-inner border border-amber-300/40">
              {currentAvatar.emoji}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-bold text-[#0F2347]">
                  {progress.profile?.displayName || (lang === 'hi' ? 'भारत जिज्ञासु' : 'Bharat Explorer')}
                </h2>
                <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                  {t(currentTitleText, lang)}
                </span>
                {profileSaveToast ? (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t(UI_COPY.progress.profileSaved, lang)}</span>
                  </span>
                ) : null}
              </div>
              <p className="mt-0.5 text-xs text-slate-500">
                {lang === 'hi'
                  ? 'स्थानीय ब्राउज़र प्रोफ़ाइल · कोई पासवर्ड या लॉगिन आवश्यक नहीं'
                  : 'Private browser profile · Saved in local storage, no login required'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsEditingProfile((prev) => !prev)}
            className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-[#0F2347] hover:border-[#D96B12] hover:bg-white transition-colors sm:self-auto"
          >
            <Edit3 className="h-3.5 w-3.5 text-[#D96B12]" aria-hidden="true" />
            <span>
              {isEditingProfile
                ? t(UI_COPY.progress.cancelReset, lang)
                : t(UI_COPY.progress.profileCustomizerTitle, lang)}
            </span>
          </button>
        </div>

        {/* Profile Customization Drawer */}
        {isEditingProfile ? (
          <form
            onSubmit={handleSaveProfile}
            className="mt-5 border-t border-slate-200 pt-5 text-sm"
          >
            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <label
                  htmlFor="explorer-name"
                  className="block text-xs font-bold text-slate-700"
                >
                  {lang === 'hi' ? 'नाम / उपनाम' : 'Explorer Name'}
                </label>
                <input
                  id="explorer-name"
                  type="text"
                  maxLength={30}
                  value={profileNameInput}
                  onChange={(e) => setProfileNameInput(e.target.value)}
                  placeholder={t(UI_COPY.progress.customNamePlaceholder, lang)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-[#0F2347] focus:border-[#D96B12] focus:ring-1 focus:ring-[#D96B12] outline-hidden"
                />
              </div>

              <div>
                <span className="block text-xs font-bold text-slate-700">
                  {t(UI_COPY.progress.chooseAvatar, lang)}
                </span>
                <div className="mt-1 flex flex-wrap gap-2">
                  {USER_AVATARS.map((av) => (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => setSelectedAvatar(av.id)}
                      title={t(av.label, lang)}
                      className={`flex h-9 w-9 items-center justify-center rounded-xl text-lg transition-all ${
                        selectedAvatar === av.id
                          ? 'border-2 border-[#D96B12] bg-amber-50 shadow-xs'
                          : 'border border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      {av.emoji}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="explorer-title"
                  className="block text-xs font-bold text-slate-700"
                >
                  {t(UI_COPY.progress.chooseTitle, lang)}
                </label>
                <select
                  id="explorer-title"
                  value={selectedTitle}
                  onChange={(e) =>
                    setSelectedTitle(e.target.value as UserProfileCustomization['titleKey'])
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#0F2347] focus:border-[#D96B12] focus:ring-1 focus:ring-[#D96B12] outline-hidden"
                >
                  {Object.entries(USER_TITLES).map(([k, text]) => (
                    <option key={k} value={k}>
                      {t(text, lang)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-4 flex justify-end gap-2">
              <button
                type="submit"
                className="btn-3d-saffron inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold text-white"
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t(UI_COPY.progress.saveProfile, lang)}</span>
              </button>
            </div>
          </form>
        ) : null}
      </section>

      {/* Colorful Streak & KPI Strip */}
      <section className="card-3d-elevated overflow-hidden rounded-2xl border border-fuchsia-300/60 bg-gradient-to-r from-[#1E1B4B] via-[#7E22CE] via-[#BE185D] to-[#EA580C] p-6 text-white sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-amber-300">
              <Flame className="h-4 w-4" aria-hidden="true" />
              <span>{t(UI_COPY.home.dailyKicker, lang)}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{dateKey}</span>
            </div>
            <h1
              className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t(UI_COPY.progress.pageTitle, lang)}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">{desc}</p>
          </div>

          <div className="shrink-0">
            <a
              href={buildPath('/quiz/daily', lang)}
              onClick={(e) => handleNav(e, buildPath('/quiz/daily', lang))}
              className="btn-3d-saffron inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-white whitespace-nowrap"
            >
              <span>
                {streakInfo.completedToday
                  ? t(UI_COPY.home.completedToday, lang)
                  : t(UI_COPY.home.startDaily, lang)}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* KPI Metrics Strip: Total Quizzes Taken, Average Score, Streak, Badges */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {/* 1. Total Quizzes Taken */}
          <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
            <div className="flex items-center gap-1.5 text-xs text-amber-200">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_COPY.progress.completedQuizzes, lang)}</span>
            </div>
            <div className="mt-1 text-2xl font-bold tabular-nums">
              <AnimatedNumber value={progress.totalQuizzesCompleted} />
            </div>
            <div className="text-[11px] text-white/70 tabular-nums">
              <AnimatedNumber value={progress.totalQuestionsAnswered} />{' '}
              {lang === 'hi' ? 'प्रश्न हल किए' : 'questions answered'}
            </div>
          </div>

          {/* 2. Average Score & Accuracy */}
          <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
            <div className="flex items-center gap-1.5 text-xs text-amber-200">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_COPY.progress.averageScoreLabel, lang)}</span>
            </div>
            <div className="mt-1 text-2xl font-bold tabular-nums">
              <AnimatedNumber value={profileStats.averageAccuracy} suffix="%" />
            </div>
            <div className="text-[11px] text-white/70 tabular-nums">
              <AnimatedNumber value={profileStats.averageScoreOutOfSix} decimals={1} /> / 6{' '}
              {lang === 'hi' ? 'औसत सही उत्तर' : 'avg per quiz'}
            </div>
          </div>

          {/* 3. Daily Streak */}
          <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
            <div className="flex items-center gap-1.5 text-xs text-amber-200">
              <Flame className="animate-flame-pulse h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_COPY.progress.currentStreak, lang)}</span>
            </div>
            <div className="mt-1 text-2xl font-bold tabular-nums">
              <AnimatedNumber value={streakInfo.activeStreak} />{' '}
              {streakInfo.activeStreak === 1
                ? t(UI_COPY.progress.oneDayUnit, lang)
                : t(UI_COPY.progress.dayUnit, lang)}
            </div>
            <div className="text-[11px] text-white/70 tabular-nums">
              {t(UI_COPY.progress.longestStreak, lang)}: {streakInfo.longestStreak}{' '}
              {t(UI_COPY.progress.dayUnit, lang)}
            </div>
          </div>

          {/* 4. Badges Unlocked */}
          <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
            <div className="flex items-center gap-1.5 text-xs text-amber-200">
              <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_COPY.progress.badgesUnlockedCount, lang)}</span>
            </div>
            <div className="mt-1 text-2xl font-bold tabular-nums">
              <AnimatedNumber value={badgeResults.unlockedCount} /> / {badgeResults.totalCount}
            </div>
            <div className="text-[11px] text-white/70 tabular-nums">
              <AnimatedNumber
                value={Math.round((badgeResults.unlockedCount / badgeResults.totalCount) * 100)}
                suffix="%"
              />{' '}
              {lang === 'hi' ? 'सम्मान अनलॉक' : 'honors earned'}
            </div>
          </div>
        </div>

        {/* 14-Day Daily Challenge Streak Calendar */}
        <div className="mt-5 rounded-xl border border-white/15 bg-black/20 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-amber-200">
              {lang === 'hi'
                ? 'पिछले 14 दिनों की दैनिक चैलेंज स्ट्रीक गतिविधि'
                : '14-Day Daily Challenge Streak Tracker'}
            </span>
            <span className="text-[11px] text-white/75 tabular-nums">
              {streakInfo.completedToday
                ? lang === 'hi'
                  ? '✓ आज का दैनिक चैलेंज पूर्ण'
                  : '✓ Today Completed'
                : lang === 'hi'
                  ? 'आज का दैनिक चैलेंज शेष है'
                  : 'Today Pending'}
            </span>
          </div>
          <div
            role="list"
            aria-label={lang === 'hi' ? '14-दिन स्ट्रीक कैलेंडर' : '14-day streak calendar'}
            className="mt-3 grid grid-cols-7 gap-1.5 sm:grid-cols-14"
          >
            {recentStreakDays.map((day) => (
              <div
                key={day.dateKey}
                role="listitem"
                title={`${day.dateKey}${day.isCompleted ? ' ✓' : ''}`}
                className={`flex flex-col items-center justify-center rounded-lg border px-1 py-2 text-center transition-colors ${
                  day.isCompleted
                    ? 'border-amber-300/70 bg-gradient-to-b from-amber-400/35 to-orange-500/30 text-white'
                    : day.isToday
                      ? 'border-dashed border-amber-300/70 bg-white/10 text-amber-200'
                      : 'border-white/10 bg-white/5 text-white/50'
                }`}
              >
                <span className="text-[10px] font-medium opacity-85">
                  {lang === 'hi' ? day.weekdayHi : day.weekdayEn}
                </span>
                <span className="mt-0.5 text-xs font-bold tabular-nums">{day.dayNumber}</span>
                <span className="mt-0.5 text-[11px]" aria-hidden="true">
                  {day.isCompleted ? '🔥' : day.isToday ? '·' : '–'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MotionReveal className="mt-8">
        <DailyCheckInWidget lang={lang} />
      </MotionReveal>

      <MotionReveal className="mt-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-indigo-200 bg-gradient-to-r from-[#EEF2FF] via-white to-[#ECFEFF] p-5 shadow-xs sm:p-6">
          <div className="flex items-center gap-3.5">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F2347] to-[#1E3A8A] text-amber-300 shadow-sm">
              <Trophy className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h2
                className="text-lg font-bold text-[#0F2347]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {lang === 'hi' ? 'वैश्विक लीडरबोर्ड' : 'Global Leaderboard'}
              </h2>
              <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
                {lang === 'hi'
                  ? 'अन्य खिलाड़ियों के साथ अपने क्विज़ स्कोर, दैनिक स्ट्रीक और XP की तुलना करें।'
                  : 'Compare your quiz scores, daily streaks, and XP with players worldwide.'}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-sound="custom"
              onClick={() => openGlobalLeaderboard('streak')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-bold text-[#9A3412] hover:bg-amber-100"
            >
              <Flame className="h-4 w-4 text-[#D96B12]" aria-hidden="true" />
              <span>{lang === 'hi' ? 'स्ट्रीक रैंक' : 'Streak Ranks'}</span>
            </button>
            <button
              type="button"
              data-sound="custom"
              onClick={() => openGlobalLeaderboard('score')}
              className="btn-3d-navy inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white"
            >
              <Trophy className="h-4 w-4 text-amber-300" aria-hidden="true" />
              <span>{lang === 'hi' ? 'लीडरबोर्ड खोलें' : 'Open Leaderboard'}</span>
            </button>
          </div>
        </div>
      </MotionReveal>

      {/* Achievement Badges Showcase Section */}
      <section aria-labelledby="achievement-badges-heading" className="mt-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D96B12]">
              <Trophy className="h-4 w-4" aria-hidden="true" />
              <span>{t(UI_COPY.progress.badgesTitle, lang)}</span>
            </div>
            <h2
              id="achievement-badges-heading"
              className="mt-1 text-2xl font-bold text-[#0F2347]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t(UI_COPY.progress.badgesTitle, lang)}
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              {t(UI_COPY.progress.badgesSubtitle, lang)}
            </p>
          </div>

          {/* Badge Filter Controls */}
          <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1 shadow-xs">
            <button
              type="button"
              onClick={() => setBadgeFilter('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                badgeFilter === 'all'
                  ? 'bg-[#0F2347] text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t(UI_COPY.progress.badgeFilterAll, lang)} ({badgeResults.totalCount})
            </button>
            <button
              type="button"
              onClick={() => setBadgeFilter('unlocked')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                badgeFilter === 'unlocked'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t(UI_COPY.progress.badgeFilterUnlocked, lang)} ({badgeResults.unlockedCount})
            </button>
            <button
              type="button"
              onClick={() => setBadgeFilter('locked')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                badgeFilter === 'locked'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t(UI_COPY.progress.badgeFilterLocked, lang)} (
              {badgeResults.totalCount - badgeResults.unlockedCount})
            </button>
          </div>
        </div>

        {/* Badges Grid */}
        <MotionStaggerGrid className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredBadges.map((badge) => {
            const tierStyle = BADGE_TIER_COLORS[badge.tier];
            const isUnlocked = badge.isUnlocked;

            return (
              <MotionStaggerItem key={badge.id}>
                <Tilt3DCard className="h-full rounded-2xl">
                  <article
                    className={`card-3d-elevated flex h-full flex-col justify-between overflow-hidden rounded-2xl border ${
                      isUnlocked
                        ? `${tierStyle.border} ${badge.tier === 'gold' || badge.tier === 'diamond' ? 'card-shine-effect' : ''} bg-white`
                        : 'border-slate-200 bg-slate-50/70'
                    } p-5 transition-all`}
                  >
                    <div>
                      {/* Header: Tier & Category */}
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                            isUnlocked ? tierStyle.badgeBg : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {t(tierStyle.label, lang)}
                        </span>

                        {isUnlocked ? (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            <span>{lang === 'hi' ? 'अनलॉक' : 'Unlocked'}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400">
                            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t(UI_COPY.progress.lockedBadge, lang)}</span>
                          </span>
                        )}
                      </div>

                      {/* Icon & Title */}
                      <div className="mt-4 flex items-center gap-3.5">
                        <motion.div
                          whileHover={isUnlocked ? { rotate: [0, -8, 8, 0], scale: 1.08 } : undefined}
                          transition={{ duration: 0.35 }}
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform ${
                            isUnlocked
                              ? `bg-gradient-to-br ${tierStyle.bg} ${tierStyle.text} shadow-md`
                              : 'bg-slate-200/80 text-slate-400'
                          }`}
                        >
                          {renderBadgeIcon(badge.iconName)}
                        </motion.div>
                        <div>
                          <h3 className="text-base font-bold text-[#0F2347]">
                            {t(badge.title, lang)}
                          </h3>
                          <p className="text-xs text-slate-500">{t(badge.requirementText, lang)}</p>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="mt-3 text-xs leading-relaxed text-slate-600">
                        {t(badge.description, lang)}
                      </p>
                    </div>

                    {/* Footer: Progress Meter or Unlock Date */}
                    <div className="mt-5 border-t border-slate-100 pt-3">
                      {isUnlocked ? (
                        <div className="flex items-center justify-between text-[11px] text-slate-500">
                          <span>{t(UI_COPY.progress.unlockedOn, lang)}</span>
                          <span className="font-semibold text-slate-700 tabular-nums">
                            {badge.unlockedAt ? badge.unlockedAt.slice(0, 10) : dateKey}
                          </span>
                        </div>
                      ) : (
                        <div>
                          <div className="flex items-center justify-between text-[11px] text-slate-500">
                            <span>{t(badge.metricLabel, lang)}</span>
                            <span className="font-bold text-[#0F2347] tabular-nums">
                              {badge.currentMetric} / {badge.targetMetric}
                            </span>
                          </div>
                          <div
                            role="progressbar"
                            aria-valuenow={badge.progress}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200"
                          >
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${badge.progress}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                              className="h-full bg-gradient-to-r from-amber-500 to-[#D96B12]"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </article>
                </Tilt3DCard>
              </MotionStaggerItem>
            );
          })}
        </MotionStaggerGrid>
      </section>

      {/* Indian Culture Study Studio Mastery Card */}
      <section
        aria-labelledby="culture-mastery-heading"
        className="mt-10 rounded-2xl border border-violet-200 bg-gradient-to-r from-[#F5F3FF] via-white to-[#FFF7ED] p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6D28D9]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_COPY.nav.cultureStudy, lang)}</span>
            </div>
            <h2
              id="culture-mastery-heading"
              className="mt-1 text-xl font-bold text-[#0F2347]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t(UI_COPY.progress.cultureProgressTitle, lang)}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right tabular-nums">
              <div className="text-xl font-bold text-[#0F2347]">
                {cultureSummary.done} / {cultureSummary.total}
              </div>
              <div className="text-xs text-slate-500">
                {cultureSummary.pct}% {t(UI_COPY.cultureStudy.modulesStudied, lang)}
              </div>
            </div>
            <a
              href={buildPath('/culture-study', lang)}
              onClick={(e) => handleNav(e, buildPath('/culture-study', lang))}
              className="btn-3d-navy inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-white whitespace-nowrap"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_COPY.knowledge.cultureStudioBtn, lang)}</span>
            </a>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {cultureSummary.byLevel.map((item) => {
            const accent = LEVEL_ACCENTS[item.level];
            return (
              <div
                key={item.level}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs"
              >
                <span className={`font-bold ${accent.text}`}>
                  {t(UI_COPY.levels[item.level], lang)}
                </span>
                <span className="font-bold text-[#0F2347] tabular-nums">
                  {item.done} / {item.total}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Performance by Quiz Arena */}
      <section aria-labelledby="arena-breakdown-heading" className="mt-10">
        <h2
          id="arena-breakdown-heading"
          className="text-xl font-bold text-[#0F2347] sm:text-2xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {t(UI_COPY.progress.modeBreakdownTitle, lang)}
        </h2>

        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {QUIZ_MODES.map((mode) => {
            const palette = MODE_PALETTES[mode.id];
            const stat = progress.modeStats[mode.id];
            const path = buildPath(`/quiz/${mode.id}`, lang);

            return (
              <Tilt3DCard key={mode.id} className="h-full rounded-2xl">
                <article
                  className={`card-3d-elevated flex h-full flex-col justify-between overflow-hidden rounded-2xl border ${palette.border} ${palette.softBg}`}
                >
                  <div className={`h-1.5 w-full bg-gradient-to-r ${palette.barGradient}`} />
                  <div className="flex flex-1 flex-col p-5">
                    <div className={`text-xs font-bold ${palette.accentText}`}>
                      {t(mode.shortTitle, lang)}
                    </div>
                    <h3 className="mt-1 text-lg font-bold text-[#0F2347]">
                      {t(mode.title, lang)}
                    </h3>

                    {stat ? (
                      <div className="mt-4 space-y-2 rounded-xl border border-slate-200/80 bg-white p-3.5 text-xs">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <div className="text-slate-500">
                              {t(UI_COPY.progress.bestScoreLabel, lang)}
                            </div>
                            <div className="mt-0.5 text-base font-bold text-[#0F2347] tabular-nums">
                              {stat.bestScore}/{stat.bestTotal} ({stat.bestPercentage}%)
                            </div>
                          </div>
                          <div>
                            <div className="text-slate-500">
                              {t(UI_COPY.progress.attemptsLabel, lang)}
                            </div>
                            <div className="mt-0.5 text-base font-bold text-[#0F2347] tabular-nums">
                              {stat.attempts}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-[11px] text-slate-600 tabular-nums">
                          <span>
                            {t(UI_COPY.progress.lastScoreLabel, lang)}:{' '}
                            <strong className="text-[#0F2347]">
                              {stat.lastScore}/{stat.lastTotal}
                            </strong>
                          </span>
                          {stat.lastPlayedAt ? (
                            <span className="text-slate-400">{stat.lastPlayedAt.slice(0, 10)}</span>
                          ) : null}
                        </div>
                      </div>
                    ) : (
                      <p className="mt-4 text-xs text-slate-500">
                        {t(UI_COPY.progress.noAttemptsYet, lang)}
                      </p>
                    )}

                    <div className="mt-5">
                      <a
                        href={path}
                        onClick={(e) => handleNav(e, path)}
                        className={`${palette.buttonClass} inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold`}
                      >
                        <span>
                          {stat
                            ? t(UI_COPY.quiz.playAgain, lang)
                            : t(UI_COPY.home.playQuiz, lang)}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </Tilt3DCard>
            );
          })}
        </div>
      </section>

      {/* Historical Performance Analytics, Score Trend & Attempt Log */}
      <MotionReveal className="mt-10">
        <section
          aria-labelledby="historical-stats-heading"
          className="rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-white via-[#F8FAFC] to-[#FFF7ED]/70 p-5 shadow-xs sm:p-6"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8]">
                <History className="h-4 w-4" aria-hidden="true" />
                <span>
                  {lang === 'hi' ? 'ऐतिहासिक विश्लेषण एवं स्कोर ग्राफ' : 'Historical Stats & Score Trend'}
                </span>
              </div>
              <h2
                id="historical-stats-heading"
                className="mt-1 text-xl font-bold text-[#0F2347] sm:text-2xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {lang === 'hi' ? 'आपका ऐतिहासिक प्रदर्शन रिकॉर्ड' : 'Your Historical Quiz Stats'}
              </h2>
            </div>

            {progress.recentHistory.length > 0 ? (
              <div className="flex items-center gap-2">
                <label htmlFor="history-mode-filter" className="text-xs font-semibold text-slate-600">
                  {lang === 'hi' ? 'फ़िल्टर:' : 'Arena:'}
                </label>
                <select
                  id="history-mode-filter"
                  value={historyModeFilter}
                  onChange={(e) => setHistoryModeFilter(e.target.value as 'all' | QuizMode)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2347] focus:border-[#D96B12] focus:outline-none"
                >
                  <option value="all">{lang === 'hi' ? 'सभी श्रेणियां' : 'All Quiz Arenas'}</option>
                  {QUIZ_MODES.map((m) => (
                    <option key={m.id} value={m.id}>
                      {t(m.shortTitle, lang)}
                    </option>
                  ))}
                </select>
              </div>
            ) : null}
          </div>

          {progress.recentHistory.length > 0 ? (
            <>
              {/* Historical Summary KPI Row */}
              <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#B45309]">
                    <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'hi' ? 'सर्वकालिक सर्वश्रेष्ठ' : 'Best Recorded Run'}</span>
                  </div>
                  <div className="mt-1 text-lg font-bold text-[#0F2347] tabular-nums">
                    {historicalStats.bestAttempt
                      ? `${historicalStats.bestAttempt.correctCount}/${historicalStats.bestAttempt.totalQuestions} (${historicalStats.bestAttempt.percentage}%)`
                      : '–'}
                  </div>
                  <div className="truncate text-[11px] text-slate-600">
                    {historicalStats.bestAttempt
                      ? t(
                          QUIZ_MODES.find((m) => m.id === historicalStats.bestAttempt?.mode)
                            ?.shortTitle ?? { en: historicalStats.bestAttempt.mode, hi: historicalStats.bestAttempt.mode },
                          lang,
                        )
                      : ''}
                  </div>
                </div>

                <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-blue-800">
                    <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'hi' ? 'सबसे अधिक खेला गया' : 'Most Played Arena'}</span>
                  </div>
                  <div className="mt-1 truncate text-lg font-bold text-[#0F2347]">
                    {historicalStats.mostPlayedMode
                      ? t(
                          QUIZ_MODES.find((m) => m.id === historicalStats.mostPlayedMode?.mode)
                            ?.shortTitle ?? { en: historicalStats.mostPlayedMode.mode, hi: historicalStats.mostPlayedMode.mode },
                          lang,
                        )
                      : '–'}
                  </div>
                  <div className="text-[11px] text-slate-600 tabular-nums">
                    {historicalStats.mostPlayedMode
                      ? `${historicalStats.mostPlayedMode.attempts} ${t(UI_COPY.progress.attemptsLabel, lang)}`
                      : ''}
                  </div>
                </div>

                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-800">
                    <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'hi' ? 'मास्टर स्तर (80%+)' : 'Master Runs (80%+)'}</span>
                  </div>
                  <div className="mt-1 text-lg font-bold text-[#0F2347] tabular-nums">
                    <AnimatedNumber value={historicalStats.bandCounts.master} />{' '}
                    <span className="text-xs font-medium text-slate-600">
                      / {progress.recentHistory.length}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-600 tabular-nums">
                    {historicalStats.recentTrendDelta !== null
                      ? `${lang === 'hi' ? 'हालिया रुझान:' : 'Recent trend:'} ${historicalStats.recentTrendDelta >= 0 ? '+' : ''}${historicalStats.recentTrendDelta}%`
                      : lang === 'hi'
                        ? 'सभी ऐतिहासिक प्रयास'
                        : 'Recorded sessions'}
                  </div>
                </div>

                <div className="rounded-xl border border-violet-200 bg-violet-50/70 p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-violet-800">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'hi' ? 'सक्रिय अध्ययन दिवस' : 'Active Calendar Days'}</span>
                  </div>
                  <div className="mt-1 text-lg font-bold text-[#0F2347] tabular-nums">
                    <AnimatedNumber value={historicalStats.activeDaysCount} />{' '}
                    <span className="text-xs font-medium text-slate-600">
                      {t(UI_COPY.progress.dayUnit, lang)}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-600 tabular-nums">
                    {progress.totalCorrectAnswers} {lang === 'hi' ? 'कुल सही उत्तर' : 'total correct'}
                  </div>
                </div>
              </div>

              {/* Animated Score History Trend Chart */}
              {historicalStats.chronologicalTrend.length > 0 ? (
                <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#0F2347]">
                      {lang === 'hi'
                        ? `पिछले ${historicalStats.chronologicalTrend.length} क्विज़ स्कोर का रुझान (%)`
                        : `Score History Trend (Last ${historicalStats.chronologicalTrend.length} Quizzes)`}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      {lang === 'hi' ? 'बाएं से दाएं (नवीनतम दाईं ओर)' : 'Oldest → Latest'}
                    </span>
                  </div>

                  <div
                    role="list"
                    aria-label={lang === 'hi' ? 'स्कोर इतिहास चार्ट' : 'Score history bar chart'}
                    className="mt-4 flex h-36 items-end gap-2 border-b border-slate-200 px-1 pb-1"
                  >
                    {historicalStats.chronologicalTrend.map((point, idx) => {
                      const modeInfo = QUIZ_MODES.find((m) => m.id === point.mode);
                      const barColor =
                        point.percentage >= 80
                          ? 'from-emerald-500 to-teal-600'
                          : point.percentage >= 50
                            ? 'from-amber-400 to-orange-500'
                            : 'from-rose-400 to-red-500';
                      const heightPct = Math.max(12, point.percentage);

                      return (
                        <div
                          key={point.id}
                          role="listitem"
                          title={`${modeInfo ? t(modeInfo.shortTitle, lang) : point.mode} (${point.dateKey}): ${point.correctCount}/${point.totalQuestions} (${point.percentage}%)`}
                          className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1"
                        >
                          <span className="text-[10px] font-bold text-[#0F2347] tabular-nums">
                            {point.percentage}%
                          </span>
                          <div className="flex w-full max-w-[34px] flex-1 items-end">
                            <motion.div
                              initial={{ height: '0%' }}
                              whileInView={{ height: `${heightPct}%` }}
                              viewport={{ once: true }}
                              transition={{
                                duration: 0.55,
                                delay: idx * 0.04,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className={`w-full rounded-t-md bg-gradient-to-t ${barColor} shadow-xs`}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-1.5 flex gap-2 px-1 text-center text-[10px] text-slate-500">
                    {historicalStats.chronologicalTrend.map((point) => (
                      <div key={`${point.id}-lbl`} className="min-w-0 flex-1 truncate tabular-nums">
                        {point.dateKey.slice(5)}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* Filterable Complete Quiz History Log */}
              <div className="mt-6">
                <h3 className="text-sm font-bold text-[#0F2347]">
                  {t(UI_COPY.progress.recentHistoryTitle, lang)} ({filteredHistory.length})
                </h3>
                {filteredHistory.length > 0 ? (
                  <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-white">
                    <ul className="divide-y divide-slate-200">
                      {filteredHistory.slice(0, 20).map((entry) => {
                        const modeInfo = QUIZ_MODES.find((m) => m.id === entry.mode);
                        const palette = MODE_PALETTES[entry.mode];
                        const bandBadge =
                          entry.band === 'master'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : entry.band === 'explorer'
                              ? 'bg-amber-50 text-amber-800 border-amber-200'
                              : 'bg-slate-100 text-slate-700 border-slate-200';
                        const bandText =
                          entry.band === 'master'
                            ? lang === 'hi'
                              ? 'मास्टर'
                              : 'Master'
                            : entry.band === 'explorer'
                              ? lang === 'hi'
                                ? 'एक्सप्लोरर'
                                : 'Explorer'
                              : lang === 'hi'
                                ? 'लर्नर'
                                : 'Learner';

                        return (
                          <li
                            key={entry.id}
                            className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm transition-colors hover:bg-slate-50/70"
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className={`h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-r ${palette.barGradient}`}
                                aria-hidden="true"
                              />
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-semibold text-[#0F2347]">
                                    {modeInfo ? t(modeInfo.title, lang) : entry.mode}
                                  </span>
                                  <span
                                    className={`rounded-md border px-1.5 py-0.5 text-[10px] font-bold uppercase ${bandBadge}`}
                                  >
                                    {bandText}
                                  </span>
                                </div>
                                <div className="flex items-center gap-1.5 text-xs text-slate-500 tabular-nums">
                                  <Calendar className="h-3 w-3" aria-hidden="true" />
                                  <span>{entry.dateKey}</span>
                                </div>
                              </div>
                            </div>
                            <div className="text-right font-bold text-[#0F2347] tabular-nums">
                              {entry.correctCount}/{entry.totalQuestions}{' '}
                              <span className={`ml-1 text-xs ${palette.accentText}`}>
                                ({entry.percentage}%)
                              </span>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ) : (
                  <p className="mt-3 rounded-xl border border-dashed border-slate-300 bg-white p-4 text-xs text-slate-600">
                    {lang === 'hi'
                      ? 'इस श्रेणी में अभी तक कोई क्विज़ प्रयास दर्ज नहीं है।'
                      : 'No historical attempts recorded yet for this quiz arena.'}
                  </p>
                )}
              </div>
            </>
          ) : (
            <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center">
              <p className="text-sm font-semibold text-[#0F2347]">
                {t(UI_COPY.progress.emptyTitle, lang)}
              </p>
              <p className="mt-1 text-xs text-slate-600">{t(UI_COPY.progress.emptyDesc, lang)}</p>
              <a
                href={buildPath('/quiz', lang)}
                onClick={(e) => handleNav(e, buildPath('/quiz', lang))}
                className="btn-3d-saffron mt-4 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold text-white"
              >
                <span>{t(UI_COPY.home.playQuiz, lang)}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </section>
      </MotionReveal>

      {/* Reset Local Progress */}
      <section className="mt-10 rounded-2xl border border-slate-200 bg-[#FAFAF8] p-5 sm:p-6">
        {!confirmReset ? (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-slate-600">{t(UI_COPY.progress.emptyDesc, lang)}</p>
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-red-300 bg-white px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 transition-colors"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_COPY.progress.resetProgress, lang)}</span>
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm font-semibold text-red-900">
              {t(UI_COPY.progress.resetConfirmPrompt, lang)}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleConfirmClear}
                className="inline-flex items-center gap-1.5 rounded-lg bg-red-700 px-4 py-2 text-xs font-semibold text-white hover:bg-red-800 transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t(UI_COPY.progress.confirmReset, lang)}</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                {t(UI_COPY.progress.cancelReset, lang)}
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
