import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  Compass,
  Edit3,
  Flame,
  GraduationCap,
  Landmark,
  Lock,
  RotateCcw,
  Scroll,
  ShieldCheck,
  Sparkles,
  Trash2,
  Trophy,
  Utensils,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { CULTURE_STUDY_MODULES } from '../data/cultureStudy';
import { QUIZ_MODES } from '../data/quizzes';
import { UI_COPY, t } from '../data/translations';
import type {
  Lang,
  UserProfileCustomization,
  UserProgressState,
} from '../types/bharat';
import {
  BADGE_TIER_COLORS,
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
  const badgeResults = useMemo(() => evaluateUserBadges(progress), [progress]);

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
      <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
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
      <section className="card-3d-elevated overflow-hidden rounded-2xl border border-indigo-200 bg-gradient-to-r from-[#0F2347] via-[#1E3A8A] to-[#B45309] p-6 text-white sm:p-8">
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
          <div className="rounded-xl border border-white/15 bg-white/10 p-4">
            <div className="flex items-center gap-1.5 text-xs text-amber-200">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_COPY.progress.completedQuizzes, lang)}</span>
            </div>
            <div className="mt-1 text-2xl font-bold tabular-nums">
              {progress.totalQuizzesCompleted}
            </div>
            <div className="text-[11px] text-white/70 tabular-nums">
              {progress.totalQuestionsAnswered} {lang === 'hi' ? 'प्रश्न हल किए' : 'questions answered'}
            </div>
          </div>

          {/* 2. Average Score & Accuracy */}
          <div className="rounded-xl border border-white/15 bg-white/10 p-4">
            <div className="flex items-center gap-1.5 text-xs text-amber-200">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_COPY.progress.averageScoreLabel, lang)}</span>
            </div>
            <div className="mt-1 text-2xl font-bold tabular-nums">
              {profileStats.averageAccuracy}%
            </div>
            <div className="text-[11px] text-white/70 tabular-nums">
              {profileStats.averageScoreOutOfSix} / 6 {lang === 'hi' ? 'औसत सही उत्तर' : 'avg per quiz'}
            </div>
          </div>

          {/* 3. Daily Streak */}
          <div className="rounded-xl border border-white/15 bg-white/10 p-4">
            <div className="flex items-center gap-1.5 text-xs text-amber-200">
              <Flame className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_COPY.progress.currentStreak, lang)}</span>
            </div>
            <div className="mt-1 text-2xl font-bold tabular-nums">
              {streakInfo.activeStreak}{' '}
              {streakInfo.activeStreak === 1
                ? t(UI_COPY.progress.oneDayUnit, lang)
                : t(UI_COPY.progress.dayUnit, lang)}
            </div>
            <div className="text-[11px] text-white/70 tabular-nums">
              {t(UI_COPY.progress.longestStreak, lang)}: {streakInfo.longestStreak} {t(UI_COPY.progress.dayUnit, lang)}
            </div>
          </div>

          {/* 4. Badges Unlocked */}
          <div className="rounded-xl border border-white/15 bg-white/10 p-4">
            <div className="flex items-center gap-1.5 text-xs text-amber-200">
              <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_COPY.progress.badgesUnlockedCount, lang)}</span>
            </div>
            <div className="mt-1 text-2xl font-bold tabular-nums">
              {badgeResults.unlockedCount} / {badgeResults.totalCount}
            </div>
            <div className="text-[11px] text-white/70 tabular-nums">
              {Math.round((badgeResults.unlockedCount / badgeResults.totalCount) * 100)}% {lang === 'hi' ? 'सम्मान अनलॉक' : 'honors earned'}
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
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredBadges.map((badge) => {
            const tierStyle = BADGE_TIER_COLORS[badge.tier];
            const isUnlocked = badge.isUnlocked;

            return (
              <Tilt3DCard key={badge.id} className="h-full rounded-2xl">
                <article
                  className={`card-3d-elevated flex h-full flex-col justify-between overflow-hidden rounded-2xl border ${
                    isUnlocked ? tierStyle.border : 'border-slate-200'
                  } ${isUnlocked ? 'bg-white' : 'bg-slate-50/70'} p-5 transition-all`}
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
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform ${
                          isUnlocked
                            ? `bg-gradient-to-br ${tierStyle.bg} ${tierStyle.text} shadow-md`
                            : 'bg-slate-200/80 text-slate-400'
                        }`}
                      >
                        {renderBadgeIcon(badge.iconName)}
                      </div>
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
                          <div
                            className="h-full bg-gradient-to-r from-amber-500 to-[#D96B12] transition-all duration-300"
                            style={{ width: `${badge.progress}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              </Tilt3DCard>
            );
          })}
        </div>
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
                      <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-slate-200/80 bg-white p-3.5 text-xs">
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

      {/* Recent Quiz Activity */}
      {progress.recentHistory.length > 0 ? (
        <section aria-labelledby="recent-activity-heading" className="mt-10">
          <h2
            id="recent-activity-heading"
            className="text-xl font-bold text-[#0F2347] sm:text-2xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t(UI_COPY.progress.recentHistoryTitle, lang)}
          </h2>
          <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            <ul className="divide-y divide-slate-200">
              {progress.recentHistory.slice(0, 8).map((entry) => {
                const modeInfo = QUIZ_MODES.find((m) => m.id === entry.mode);
                const palette = MODE_PALETTES[entry.mode];
                return (
                  <li
                    key={entry.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-sm"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-r ${palette.barGradient}`}
                        aria-hidden="true"
                      />
                      <div>
                        <div className="font-semibold text-[#0F2347]">
                          {modeInfo ? t(modeInfo.title, lang) : entry.mode}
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
        </section>
      ) : null}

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
