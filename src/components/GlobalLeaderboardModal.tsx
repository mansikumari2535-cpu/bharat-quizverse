import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  type User,
} from 'firebase/auth';
import { AnimatePresence, motion } from 'motion/react';
import {
  Calendar,
  Check,
  Crown,
  Flame,
  Globe,
  Grid,
  LogIn,
  LogOut,
  MapPin,
  Palette,
  RefreshCw,
  Sparkles,
  Trash2,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import type { Lang } from '../types/bharat';
import { USER_AVATARS } from '../utils/achievementBadges';
import {
  PRESET_AVATAR_COUNT,
  describeAvatarValue,
  resolveStoredAvatarValue,
} from '../utils/avatarStudio';
import { getCheckInSummary, loadCheckInState } from '../utils/dailyCheckIn';
import { auth, googleProvider } from '../utils/firebase';
import { AvatarDisplay } from './AvatarDisplay';
import {
  LEADERBOARD_REGIONS,
  computeLocalLeaderboardMetrics,
  formatRegionBadge,
  getEffectiveWeeklyXp,
  getRegionOption,
  sanitizeDisplayName,
  sanitizeRegionTag,
  sortLeaderboardEntries,
  subscribeToLeaderboardOpen,
  type LeaderboardEntry,
  type LeaderboardSortKey,
} from '../utils/leaderboard';
import {
  fetchMyLeaderboardEntry,
  fetchPublicLeaderboard,
  removeMyLeaderboardEntry,
  upsertMyLeaderboardEntry,
} from '../utils/leaderboardService';
import { getLocalDateKey } from '../utils/quizEngine';
import { playMenuCloseSound, playMenuOpenSound } from '../utils/soundEffects';
import {
  getDisplayStreak,
  getIsoWeekKey,
  loadUserProgress,
  saveUserProfile,
} from '../utils/userProgress';

interface GlobalLeaderboardModalProps {
  lang: Lang;
  initialOpen?: boolean;
  initialTab?: LeaderboardSortKey;
}

const LazyAvatarStudioModal = lazy(() =>
  import('./AvatarStudioModal').then((m) => ({ default: m.AvatarStudioModal })),
);

const TABS: Array<{ key: LeaderboardSortKey; en: string; hi: string; icon: typeof Trophy }> = [
  { key: 'score', en: 'Top Score', hi: 'शीर्ष स्कोर', icon: Trophy },
  { key: 'weekly', en: 'Weekly XP', hi: 'साप्ताहिक XP', icon: Calendar },
  { key: 'streak', en: 'Streaks', hi: 'स्ट्रीक', icon: Flame },
  { key: 'xp', en: 'Total XP', hi: 'कुल XP', icon: Sparkles },
];

const REDIRECT_PENDING_KEY = 'bharat_lb_redirect_pending';

function getErrorCode(err: unknown): string {
  if (err && typeof err === 'object' && 'code' in err && typeof err.code === 'string') {
    return err.code;
  }
  const raw = err instanceof Error ? err.message : String(err);
  const match = raw.match(/\b((?:auth|firestore|permission)\/[a-z0-9-]+)\b/i);
  return match ? match[1].toLowerCase() : '';
}

function getCurrentHost(): string {
  if (typeof window === 'undefined') return 'your domain';
  return window.location.hostname || 'your domain';
}

function extractReadableError(err: unknown, lang: Lang): string {
  const raw = err instanceof Error ? err.message : String(err);
  const code = getErrorCode(err);
  const host = getCurrentHost();

  if (raw.toLowerCase().includes('quota exceeded')) {
    return lang === 'hi'
      ? 'आज की निःशुल्क डेटाबेस सीमा पूरी हो गई है। कृपया कल (पैसिफिक मध्यरात्रि के बाद) पुनः प्रयास करें।'
      : 'Daily free-tier database quota reached. Quota resets tomorrow at midnight Pacific.';
  }
  if (
    code === 'auth/unauthorized-domain' ||
    raw.includes('auth/unauthorized-domain')
  ) {
    return lang === 'hi'
      ? `यह डोमेन (${host}) Firebase Google साइन-इन के लिए अधिकृत नहीं है। Firebase Console → Authentication → Settings → Authorized domains में "${host}" जोड़ें।`
      : `This domain (${host}) is not authorized for Google Sign-In in Firebase yet. Add "${host}" under Firebase Console → Authentication → Settings → Authorized domains.`;
  }
  if (
    code === 'auth/popup-blocked' ||
    raw.includes('auth/popup-blocked')
  ) {
    return lang === 'hi'
      ? 'ब्राउज़र ने साइन-इन पॉपअप ब्लॉक कर दिया। कृपया पॉपअप की अनुमति दें या Brave Shields में इस साइट के लिए पॉपअप चालू करें।'
      : 'Your browser blocked the Google sign-in popup. Please allow popups for this site (or relax Brave Shields) and try again.';
  }
  if (
    code === 'auth/popup-closed-by-user' ||
    code === 'auth/cancelled-popup-request' ||
    raw.includes('popup-closed-by-user') ||
    raw.includes('cancelled-popup-request')
  ) {
    return lang === 'hi' ? 'साइन-इन रद्द कर दिया गया।' : 'Sign-in cancelled.';
  }
  if (
    code === 'auth/operation-not-allowed' ||
    raw.includes('auth/operation-not-allowed')
  ) {
    return lang === 'hi'
      ? 'Firebase में Google साइन-इन सक्षम नहीं है। कृपया Authentication → Sign-in method में Google चालू करें।'
      : 'Google Sign-In is not enabled in Firebase Authentication → Sign-in method.';
  }
  if (
    code === 'auth/network-request-failed' ||
    raw.includes('auth/network-request-failed')
  ) {
    return lang === 'hi'
      ? 'Google साइन-इन से नेटवर्क कनेक्शन नहीं हो सका। अपना इंटरनेट या Brave Shields/ऐड-ब्लॉकर जाँचकर पुनः प्रयास करें।'
      : 'Network error while contacting Google Sign-In. Check your connection or Brave Shields/ad-blocker and try again.';
  }
  if (
    code === 'auth/operation-not-supported-in-this-environment' ||
    code === 'auth/web-storage-unsupported' ||
    raw.includes('operation-not-supported-in-this-environment') ||
    raw.includes('web-storage-unsupported')
  ) {
    return lang === 'hi'
      ? 'यह ब्राउज़र वातावरण पॉपअप साइन-इन या स्टोरेज का समर्थन नहीं कर रहा है। कृपया कुकीज़/स्टोरेज चालू करें या सामान्य ब्राउज़र टैब में खोलें।'
      : 'This browser mode restricts sign-in storage or popups. Enable cookies/site storage or open the site in a standard browser tab.';
  }
  if (
    code === 'auth/invalid-api-key' ||
    code === 'auth/app-not-authorized' ||
    raw.includes('auth/invalid-api-key') ||
    raw.includes('auth/app-not-authorized')
  ) {
    return lang === 'hi'
      ? 'Firebase साइन-इन कॉन्फ़िगरेशन मेल नहीं खा रहा है। कृपया डोमेन और API कुंजी सेटिंग्स जाँचें।'
      : 'Firebase sign-in configuration mismatch. Please check the domain and API key settings.';
  }
  if (
    code === 'auth/user-disabled' ||
    raw.includes('auth/user-disabled')
  ) {
    return lang === 'hi'
      ? 'यह Google खाता इस ऐप के लिए अक्षम कर दिया गया है।'
      : 'This account has been disabled.';
  }
  if (
    code === 'permission-denied' ||
    raw.includes('Missing or insufficient permissions') ||
    raw.includes('permission-denied')
  ) {
    return lang === 'hi'
      ? 'लॉगिन की अनुमति सत्यापित नहीं हो सकी। कृपया सत्यापित Google खाते से साइन इन करें।'
      : 'Permission denied. Please sign in with a verified Google account.';
  }
  if (code.startsWith('auth/')) {
    return lang === 'hi'
      ? `Google साइन-इन पूरा नहीं हो सका (${code})। कृपया पुनः प्रयास करें।`
      : `Could not complete Google Sign-In (${code}). Please try again.`;
  }
  return lang === 'hi'
    ? `लीडरबोर्ड लोड करने में समस्या आई${code ? ` (${code})` : ''}। कृपया पुनः प्रयास करें।`
    : `Could not reach the leaderboard right now${code ? ` (${code})` : ''}. Please try again.`;
}

export function GlobalLeaderboardModal({
  lang,
  initialOpen = false,
  initialTab,
}: GlobalLeaderboardModalProps) {
  const [isOpen, setIsOpen] = useState(initialOpen);
  const [activeTab, setActiveTab] = useState<LeaderboardSortKey>(initialTab ?? 'score');
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [myEntry, setMyEntry] = useState<LeaderboardEntry | null>(null);
  const [loading, setLoading] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  // Editable player settings
  const [nickname, setNickname] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState('🦚');
  const [selectedRegion, setSelectedRegion] = useState('IN');
  const [regionFilter, setRegionFilter] = useState<'ALL' | 'INDIA' | string>('ALL');
  const [isPublic, setIsPublic] = useState(true);
  const [avatarStudioOpen, setAvatarStudioOpen] = useState(false);
  const [avatarStudioTab, setAvatarStudioTab] = useState<'gallery' | 'custom'>('gallery');

  const todayKey = getLocalDateKey();
  const currentWeekKey = getIsoWeekKey(todayKey);
  const langRef = useRef(lang);
  langRef.current = lang;

  const localMetrics = useMemo(() => {
    const progress = loadUserProgress();
    const checkIn = loadCheckInState();
    const quizStreak = getDisplayStreak(progress, todayKey).activeStreak;
    const checkInStreak = getCheckInSummary(checkIn, todayKey).activeStreak;
    return computeLocalLeaderboardMetrics(progress, checkIn, quizStreak, checkInStreak, todayKey);
  }, [isOpen, todayKey]);

  // Listen to Firebase Auth state and complete any redirect sign-in on mobile browsers
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });

    let active = true;
    getRedirectResult(auth)
      .then((result) => {
        if (!active) return;
        let wasPending = false;
        try {
          wasPending = window.sessionStorage.getItem(REDIRECT_PENDING_KEY) === '1';
          window.sessionStorage.removeItem(REDIRECT_PENDING_KEY);
        } catch {
          // ignore storage errors
        }
        if (result?.user) {
          setIsOpen(true);
          setStatusMsg(
            langRef.current === 'hi'
              ? 'Google से साइन-इन सफल! अब अपना स्कोर सिंक करें।'
              : 'Signed in with Google! Click Sync Score & Streak to appear on the board.',
          );
        } else if (wasPending) {
          setIsOpen(true);
        }
      })
      .catch((err) => {
        if (!active) return;
        try {
          window.sessionStorage.removeItem(REDIRECT_PENDING_KEY);
        } catch {
          // ignore storage errors
        }
        setIsOpen(true);
        setErrorMsg(extractReadableError(err, langRef.current));
      });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  // Pre-fill nickname/avatar/region from local progress or Google account when opening
  useEffect(() => {
    if (!isOpen) return;
    const progress = loadUserProgress();
    const localAvatar = resolveStoredAvatarValue(progress.profile?.avatarId);
    if (myEntry) {
      setNickname(myEntry.displayName);
      setSelectedEmoji(myEntry.avatarEmoji);
      setSelectedRegion(sanitizeRegionTag(myEntry.regionTag ?? progress.profile?.regionTag, 'IN'));
      setIsPublic(myEntry.isPublic);
    } else {
      const preferredName =
        progress.profile?.displayName?.trim() ||
        user?.displayName?.split(' ')[0]?.trim() ||
        'Bharat Learner';
      setNickname((prev) => prev || sanitizeDisplayName(preferredName));
      if (progress.profile?.avatarId) {
        setSelectedEmoji(localAvatar);
      }
      if (progress.profile?.regionTag) {
        setSelectedRegion(sanitizeRegionTag(progress.profile.regionTag, 'IN'));
      }
      setIsPublic(true);
    }
  }, [isOpen, myEntry, user]);

  const handleOpenAvatarStudio = (tab: 'gallery' | 'custom') => {
    setAvatarStudioTab(tab);
    setAvatarStudioOpen(true);
  };

  const handleSelectStudioAvatar = (avatarValue: string) => {
    setSelectedEmoji(avatarValue);
    const progress = loadUserProgress();
    saveUserProfile({
      displayName: progress.profile?.displayName || nickname || 'Bharat Explorer',
      titleKey: progress.profile?.titleKey || 'explorer',
      avatarId: avatarValue,
      regionTag: selectedRegion,
    });
    setStatusMsg(
      user
        ? lang === 'hi'
          ? 'नया अवतार चुना गया! लीडरबोर्ड पर दिखाने के लिए "स्कोर और स्ट्रीक सिंक करें" दबाएं।'
          : 'Avatar updated! Click "Sync Score & Streak" to publish it on the Global Leaderboard.'
        : lang === 'hi'
          ? 'नया अवतार आपकी स्थानीय प्रोफ़ाइल में सहेज लिया गया!'
          : 'Avatar saved to your profile and ready for the Global Leaderboard!',
    );
  };

  const loadLeaderboard = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const publicEntries = await fetchPublicLeaderboard();
      setEntries(publicEntries);
      if (auth.currentUser) {
        const own = await fetchMyLeaderboardEntry(auth.currentUser.uid);
        setMyEntry(own);
      } else {
        setMyEntry(null);
      }
    } catch (err) {
      setErrorMsg(extractReadableError(err, lang));
    } finally {
      setLoading(false);
    }
  }, [lang]);

  // Subscribe to global open trigger
  useEffect(() => {
    return subscribeToLeaderboardOpen((requestedTab) => {
      if (requestedTab) setActiveTab(requestedTab);
      setStatusMsg(null);
      setErrorMsg(null);
      setIsOpen(true);
      playMenuOpenSound();
    });
  }, []);

  // Fetch data when modal opens (and after auth initializes while open)
  useEffect(() => {
    if (!isOpen || !authReady) return;
    void loadLeaderboard();
  }, [isOpen, authReady, user?.uid, loadLeaderboard]);

  // Escape key closes modal
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playMenuCloseSound();
        setIsOpen(false);
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  const filteredEntries = useMemo(() => {
    if (regionFilter === 'ALL') return entries;
    if (regionFilter === 'INDIA') {
      return entries.filter((item) => item.regionTag === 'IN' || item.regionTag.startsWith('IN-'));
    }
    return entries.filter((item) => item.regionTag === regionFilter);
  }, [entries, regionFilter]);

  const sortedEntries = useMemo(
    () => sortLeaderboardEntries(filteredEntries, activeTab, currentWeekKey),
    [filteredEntries, activeTab, currentWeekKey],
  );

  const topThree = sortedEntries.slice(0, 3);
  const myRank = useMemo(() => {
    if (!user) return -1;
    return sortedEntries.findIndex((item) => item.userId === user.uid);
  }, [sortedEntries, user]);

  const handleClose = () => {
    playMenuCloseSound();
    setIsOpen(false);
  };

  const handleSignIn = async () => {
    if (signingIn) return;
    setSigningIn(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      await signInWithPopup(auth, googleProvider);
      setStatusMsg(
        lang === 'hi'
          ? 'Google से साइन-इन सफल! अब अपना स्कोर सिंक करें।'
          : 'Signed in with Google! Click Sync Score & Streak to appear on the board.',
      );
    } catch (err) {
      const code = getErrorCode(err);
      const isTopLevelWindow =
        typeof window !== 'undefined' && window.self === window.top;
      if (
        isTopLevelWindow &&
        (code === 'auth/popup-blocked' ||
          code === 'auth/operation-not-supported-in-this-environment')
      ) {
        try {
          window.sessionStorage.setItem(REDIRECT_PENDING_KEY, '1');
        } catch {
          // ignore storage errors
        }
        try {
          await signInWithRedirect(auth, googleProvider);
          return;
        } catch (redirectErr) {
          try {
            window.sessionStorage.removeItem(REDIRECT_PENDING_KEY);
          } catch {
            // ignore storage errors
          }
          setErrorMsg(extractReadableError(redirectErr, lang));
          return;
        }
      }
      setErrorMsg(extractReadableError(err, lang));
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      await signOut(auth);
      setMyEntry(null);
    } catch (err) {
      setErrorMsg(extractReadableError(err, lang));
    }
  };

  const handleSyncScore = async () => {
    if (!user) return;
    setSyncing(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const cleanRegion = sanitizeRegionTag(selectedRegion, 'IN');
      const progress = loadUserProgress();
      saveUserProfile({
        displayName: sanitizeDisplayName(nickname, progress.profile?.displayName || 'Bharat Learner').slice(0, 30),
        titleKey: progress.profile?.titleKey || 'explorer',
        avatarId: selectedEmoji,
        regionTag: cleanRegion,
      });
      const saved = await upsertMyLeaderboardEntry({
        displayName: nickname,
        avatarEmoji: selectedEmoji,
        regionTag: cleanRegion,
        isPublic,
        metrics: localMetrics,
      });
      setMyEntry(saved);
      await loadLeaderboard();
      setStatusMsg(
        saved.isPublic
          ? lang === 'hi'
            ? 'आपका स्कोर, साप्ताहिक XP और दैनिक स्ट्रीक ग्लोबल लीडरबोर्ड पर अपडेट हो गए!'
            : 'Your score, weekly XP, and streak are live on the global leaderboard!'
          : lang === 'hi'
            ? 'आपकी प्रोफ़ाइल सहेज ली गई (सार्वजनिक सूची से छिपी हुई)।'
            : 'Saved privately (hidden from the public leaderboard).',
      );
    } catch (err) {
      setErrorMsg(extractReadableError(err, lang));
    } finally {
      setSyncing(false);
    }
  };

  const handleRemoveEntry = async () => {
    if (!user || !myEntry) return;
    setSyncing(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      await removeMyLeaderboardEntry();
      setMyEntry(null);
      await loadLeaderboard();
      setStatusMsg(
        lang === 'hi'
          ? 'आपकी प्रविष्टि ग्लोबल लीडरबोर्ड से हटा दी गई।'
          : 'Your entry has been removed from the global leaderboard.',
      );
    } catch (err) {
      setErrorMsg(extractReadableError(err, lang));
    } finally {
      setSyncing(false);
    }
  };

  const getPrimaryValueLabel = (entry: LeaderboardEntry): string => {
    if (activeTab === 'score') {
      return `${entry.bestPercentage}%`;
    }
    if (activeTab === 'weekly') {
      return `${getEffectiveWeeklyXp(entry, currentWeekKey).toLocaleString()} XP`;
    }
    if (activeTab === 'streak') {
      const best = Math.max(entry.currentStreak, entry.checkInStreak);
      return `${best}d`;
    }
    return `${entry.totalXp.toLocaleString()} XP`;
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="leaderboard-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="global-leaderboard-heading"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#091730]/60 p-3 backdrop-blur-sm sm:p-4"
        >
          <motion.div
            key="leaderboard-panel"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-amber-200/90 bg-white shadow-2xl"
          >
            {/* Header Banner */}
            <div className="relative bg-gradient-to-r from-[#0F2347] via-[#1E3A8A] to-[#0F766E] px-5 py-4 text-white sm:px-6 sm:py-5">
              <div className="flex items-start justify-between gap-4 pr-10">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200">
                    <Crown className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'hi' ? 'लाइव ग्लोबल रैंकिंग' : 'Live Global Rankings'}</span>
                  </div>
                  <h2
                    id="global-leaderboard-heading"
                    className="mt-1.5 text-xl font-bold tracking-tight sm:text-2xl"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {lang === 'hi' ? 'वैश्विक लीडरबोर्ड' : 'Global Leaderboard'}
                  </h2>
                  <p className="mt-0.5 text-xs text-white/80">
                    {lang === 'hi'
                      ? 'दुनिया भर के खिलाड़ियों से अपने क्विज़ स्कोर, दैनिक स्ट्रीक और XP की तुलना करें।'
                      : 'Compare your best quiz scores, daily streaks, and XP with other learners.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void loadLeaderboard()}
                  disabled={loading}
                  aria-label={lang === 'hi' ? 'लीडरबोर्ड ताज़ा करें' : 'Refresh leaderboard'}
                  title={lang === 'hi' ? 'ताज़ा करें' : 'Refresh'}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 disabled:opacity-50"
                >
                  <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
                </button>
              </div>
              <button
                type="button"
                data-sound="custom"
                onClick={handleClose}
                aria-label={lang === 'hi' ? 'लीडरबोर्ड बंद करें' : 'Close leaderboard'}
                className="absolute right-3.5 top-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              {/* Category Tabs */}
              <div
                role="tablist"
                aria-label={lang === 'hi' ? 'लीडरबोर्ड श्रेणियाँ' : 'Leaderboard categories'}
                className="mt-4 grid grid-cols-2 gap-1.5 rounded-xl bg-black/20 p-1 sm:grid-cols-4"
              >
                {TABS.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tab.key)}
                      className={`relative z-10 inline-flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                        active ? 'text-[#0F2347]' : 'text-white/85 hover:text-white'
                      }`}
                    >
                      {active ? (
                        <motion.span
                          layoutId="leaderboard-tab-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-lg bg-white shadow-sm"
                        />
                      ) : null}
                      <Icon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                      <span className="truncate">{lang === 'hi' ? tab.hi : tab.en}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto bg-[#FFFBF5] px-4 py-4 sm:px-6 sm:py-5">
              {/* Alerts */}
              {errorMsg ? (
                <div
                  role="alert"
                  className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800"
                >
                  {errorMsg}
                </div>
              ) : null}
              {statusMsg ? (
                <div
                  role="status"
                  className="mb-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800"
                >
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{statusMsg}</span>
                </div>
              ) : null}

              {/* Your Standing & Sync Panel */}
              <div className="mb-5 rounded-2xl border border-amber-200 bg-white p-4 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleOpenAvatarStudio('gallery')}
                      title={lang === 'hi' ? 'अवतार बदलें (2,400+)' : 'Change Avatar (2,400+)'}
                      className="group relative rounded-full focus-visible:outline-2 focus-visible:outline-[#D96B12]"
                    >
                      <AvatarDisplay
                        avatar={selectedEmoji}
                        size={48}
                        alt={describeAvatarValue(selectedEmoji, lang)}
                        className="ring-2 ring-amber-200 transition-transform group-hover:scale-105"
                      />
                    </button>
                    <div>
                      <div className="text-sm font-bold text-[#0F2347]">
                        {user
                          ? myEntry
                            ? `${lang === 'hi' ? 'आपकी रैंक' : 'Your Rank'}: ${
                                myRank >= 0 ? `#${myRank + 1}` : lang === 'hi' ? 'निजी' : 'Hidden'
                              }`
                            : lang === 'hi'
                              ? 'बोर्ड से जुड़ें'
                              : 'Join the Leaderboard'
                          : lang === 'hi'
                            ? 'आपका स्थानीय स्कोर'
                            : 'Your Local Stats'}
                      </div>
                      <div className="text-xs text-slate-600 tabular-nums">
                        {localMetrics.bestPercentage}% {lang === 'hi' ? 'सर्वश्रेष्ठ' : 'best'} ·{' '}
                        {localMetrics.weeklyXp.toLocaleString()} {lang === 'hi' ? 'साप्ताहिक XP' : 'wk XP'} ·{' '}
                        {localMetrics.totalXp.toLocaleString()} XP
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleOpenAvatarStudio('gallery')}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-[#9A3412] whitespace-nowrap hover:bg-amber-100"
                    >
                      <Grid className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {lang === 'hi'
                          ? `${PRESET_AVATAR_COUNT.toLocaleString()}+ अवतार`
                          : `${PRESET_AVATAR_COUNT.toLocaleString()}+ Avatars`}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenAvatarStudio('custom')}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-[#0F2347] whitespace-nowrap hover:bg-slate-50"
                    >
                      <Palette className="h-3.5 w-3.5 text-[#D96B12]" aria-hidden="true" />
                      <span>{lang === 'hi' ? 'कस्टम अवतार' : 'Custom Studio'}</span>
                    </button>

                    {!user ? (
                      <button
                        type="button"
                        onClick={() => void handleSignIn()}
                        disabled={signingIn}
                        className="btn-3d-saffron inline-flex min-h-[38px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-white whitespace-nowrap disabled:opacity-65 sm:text-sm"
                      >
                        {signingIn ? (
                          <RefreshCw className="h-4 w-4 animate-spin" aria-hidden="true" />
                        ) : (
                          <LogIn className="h-4 w-4" aria-hidden="true" />
                        )}
                        <span>
                          {signingIn
                            ? lang === 'hi'
                              ? 'साइन इन हो रहा है...'
                              : 'Signing in...'
                            : lang === 'hi'
                              ? 'Google से जुड़ें'
                              : 'Sign in with Google'}
                        </span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => void handleSignOut()}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600 whitespace-nowrap hover:bg-slate-100"
                      >
                        <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{lang === 'hi' ? 'साइन आउट' : 'Sign Out'}</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Signed-in customization & sync controls */}
                {user ? (
                  <div className="mt-4 space-y-3 border-t border-slate-100 pt-3">
                    <div className="grid gap-3 sm:grid-cols-12">
                      <div className="sm:col-span-4">
                        <label
                          htmlFor="leaderboard-nickname"
                          className="block text-[11px] font-semibold text-slate-600"
                        >
                          {lang === 'hi' ? 'सार्वजनिक उपनाम' : 'Public Nickname'}
                        </label>
                        <input
                          id="leaderboard-nickname"
                          type="text"
                          maxLength={40}
                          value={nickname}
                          onChange={(e) => setNickname(e.target.value)}
                          placeholder={lang === 'hi' ? 'आपका नाम' : 'Enter your nickname'}
                          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0F2347] focus:border-[#D96B12] focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-4">
                        <label
                          htmlFor="leaderboard-region"
                          className="block text-[11px] font-semibold text-slate-600"
                        >
                          {lang === 'hi' ? 'राज्य / देश टैग' : 'State / Country Tag'}
                        </label>
                        <select
                          id="leaderboard-region"
                          value={selectedRegion}
                          onChange={(e) => setSelectedRegion(e.target.value)}
                          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-[#0F2347] focus:border-[#D96B12] focus:outline-none"
                        >
                          <optgroup label={lang === 'hi' ? 'भारत (राज्य व केंद्र शासित प्रदेश)' : 'India States & UTs'}>
                            {LEADERBOARD_REGIONS.filter((r) => r.group === 'india').map((region) => (
                              <option key={region.code} value={region.code}>
                                {region.flag} {region.label[lang]}
                              </option>
                            ))}
                          </optgroup>
                          <optgroup label={lang === 'hi' ? 'अंतर्राष्ट्रीय व प्रवासी' : 'Global & Diaspora'}>
                            {LEADERBOARD_REGIONS.filter((r) => r.group === 'global').map((region) => (
                              <option key={region.code} value={region.code}>
                                {region.flag} {region.label[lang]}
                              </option>
                            ))}
                          </optgroup>
                        </select>
                      </div>
                      <div className="sm:col-span-4">
                        <span className="block text-[11px] font-semibold text-slate-600">
                          {lang === 'hi' ? 'अवतार (2,400+ व कस्टम)' : 'Avatar (2,400+ & Custom)'}
                        </span>
                        <div className="mt-1 flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleOpenAvatarStudio('gallery')}
                            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-2.5 text-xs font-bold text-[#9A3412] hover:bg-amber-100"
                          >
                            <AvatarDisplay avatar={selectedEmoji} size={22} />
                            <span>{lang === 'hi' ? 'गैलरी' : 'Browse'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOpenAvatarStudio('custom')}
                            className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#0F2347] hover:bg-slate-50"
                          >
                            <Palette className="h-3.5 w-3.5 text-[#D96B12]" aria-hidden="true" />
                            <span>{lang === 'hi' ? 'कस्टम' : 'Custom'}</span>
                          </button>
                          {USER_AVATARS.slice(0, 2).map((av) => (
                            <button
                              key={av.id}
                              type="button"
                              onClick={() => setSelectedEmoji(av.emoji)}
                              aria-label={av.label[lang]}
                              aria-pressed={selectedEmoji === av.emoji}
                              className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border text-lg transition-transform ${
                                selectedEmoji === av.emoji
                                  ? 'scale-105 border-[#D96B12] bg-amber-50 ring-2 ring-amber-300/60'
                                  : 'border-slate-200 bg-white hover:bg-slate-50'
                              }`}
                            >
                              {av.emoji}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
                        <input
                          type="checkbox"
                          checked={isPublic}
                          onChange={(e) => setIsPublic(e.target.checked)}
                          className="h-4 w-4 rounded border-slate-300 accent-[#D96B12]"
                        />
                        <span>
                          {lang === 'hi'
                            ? 'मुझे सार्वजनिक लीडरबोर्ड पर दिखाएं'
                            : 'Show me on the public leaderboard'}
                        </span>
                      </label>

                      <div className="flex flex-wrap items-center gap-2">
                        {myEntry ? (
                          <button
                            type="button"
                            onClick={() => void handleRemoveEntry()}
                            disabled={syncing}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 disabled:opacity-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{lang === 'hi' ? 'हटाएं' : 'Remove'}</span>
                          </button>
                        ) : null}
                        <button
                          type="button"
                          onClick={() => void handleSyncScore()}
                          disabled={syncing}
                          className="btn-3d-navy inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold text-white disabled:opacity-60"
                        >
                          <RefreshCw
                            className={`h-3.5 w-3.5 ${syncing ? 'animate-spin' : ''}`}
                            aria-hidden="true"
                          />
                          <span>
                            {syncing
                              ? lang === 'hi'
                                ? 'सिंक हो रहा है...'
                                : 'Syncing...'
                              : lang === 'hi'
                                ? 'स्कोर और स्ट्रीक सिंक करें'
                                : 'Sync Score & Streak'}
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Weekly Period Info & Region Filter Bar */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs">
                <div className="flex items-center gap-2 font-semibold text-[#0F2347]">
                  <Calendar className="h-3.5 w-3.5 text-[#D96B12]" aria-hidden="true" />
                  <span>
                    {activeTab === 'weekly'
                      ? lang === 'hi'
                        ? `सक्रिय सप्ताह: ${currentWeekKey} (हर सोमवार रीसेट)`
                        : `Active Sprint: ${currentWeekKey} · Resets Mondays`
                      : lang === 'hi'
                        ? `${sortedEntries.length} खिलाड़ी सक्रिय`
                        : `${sortedEntries.length} ranked learners`}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                  <label htmlFor="leaderboard-region-filter" className="sr-only">
                    {lang === 'hi' ? 'क्षेत्र के अनुसार फ़िल्टर करें' : 'Filter by region'}
                  </label>
                  <select
                    id="leaderboard-region-filter"
                    value={regionFilter}
                    onChange={(e) => setRegionFilter(e.target.value)}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-[#0F2347] focus:border-[#D96B12] focus:outline-none"
                  >
                    <option value="ALL">
                      {lang === 'hi' ? '🌍 सभी देश व राज्य' : '🌍 Global + All India'}
                    </option>
                    <option value="INDIA">
                      {lang === 'hi' ? '🇮🇳 केवल भारत' : '🇮🇳 India Only'}
                    </option>
                    {LEADERBOARD_REGIONS.map((region) => (
                      <option key={region.code} value={region.code}>
                        {region.flag} {region.label[lang]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Leaderboard List / Empty / Loading */}
              {loading && sortedEntries.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white py-12 text-center">
                  <RefreshCw className="h-6 w-6 animate-spin text-[#D96B12]" aria-hidden="true" />
                  <p className="mt-2 text-sm font-medium text-slate-600">
                    {lang === 'hi' ? 'रैंकिंग लोड हो रही है...' : 'Loading live rankings...'}
                  </p>
                </div>
              ) : sortedEntries.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-amber-300 bg-white px-6 py-10 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-[#D96B12]">
                    <Users className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 text-base font-bold text-[#0F2347]">
                    {regionFilter !== 'ALL'
                      ? lang === 'hi'
                        ? 'इस क्षेत्र में अभी कोई खिलाड़ी नहीं मिला'
                        : 'No players ranked in this region yet'
                      : lang === 'hi'
                        ? 'अभी तक कोई खिलाड़ी नहीं है'
                        : 'Be the first player on the board!'}
                  </h3>
                  <p className="mx-auto mt-1 max-w-sm text-xs leading-relaxed text-slate-600">
                    {lang === 'hi'
                      ? 'Google से साइन इन करें और अपना राज्य/देश चुनकर स्कोर सिंक करें।'
                      : 'Sign in with Google, choose your state or country tag, and sync your stats to claim #1.'}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Top 3 Podium Cards */}
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    {topThree.map((entry, idx) => {
                      const isMe = user?.uid === entry.userId;
                      const badgeMeta =
                        idx === 0
                          ? { medal: '👑', bg: 'from-amber-100 via-yellow-50 to-white border-amber-400' }
                          : idx === 1
                            ? { medal: '🥈', bg: 'from-slate-100 via-slate-50 to-white border-slate-300' }
                            : { medal: '🥉', bg: 'from-orange-100 via-amber-50 to-white border-orange-300' };
                      const regionOpt = getRegionOption(entry.regionTag);
                      return (
                        <div
                          key={entry.userId}
                          className={`rounded-2xl border bg-gradient-to-br p-3.5 text-center shadow-xs ${badgeMeta.bg} ${
                            isMe ? 'ring-2 ring-[#D96B12]/60' : ''
                          }`}
                        >
                          <div className="text-lg" aria-hidden="true">
                            {badgeMeta.medal}
                          </div>
                          <div className="mt-1 flex justify-center">
                            <AvatarDisplay
                              avatar={entry.avatarEmoji}
                              size={46}
                              alt={`${entry.displayName} avatar`}
                              className="ring-2 ring-white"
                            />
                          </div>
                          <div className="mt-1.5 truncate text-sm font-bold text-[#0F2347]">
                            {entry.displayName}
                          </div>
                          <div className="mt-0.5 truncate text-[11px] font-medium text-slate-600">
                            {regionOpt.flag} {regionOpt.label[lang]}
                          </div>
                          <div className="mt-1 text-lg font-extrabold text-[#D96B12] tabular-nums">
                            {getPrimaryValueLabel(entry)}
                          </div>
                          <div className="mt-0.5 text-[11px] text-slate-600 tabular-nums">
                            {entry.totalQuizzes} {lang === 'hi' ? 'क्विज़' : 'quizzes'} ·{' '}
                            {Math.max(entry.currentStreak, entry.checkInStreak)}d 🔥
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Full Ranking Rows */}
                  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[500px] text-left text-sm">
                        <thead className="border-b border-slate-100 bg-slate-50 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                          <tr>
                            <th className="px-3.5 py-2.5">#</th>
                            <th className="px-3.5 py-2.5">
                              {lang === 'hi' ? 'खिलाड़ी व क्षेत्र' : 'Player & Region'}
                            </th>
                            <th className="px-3.5 py-2.5 text-right">
                              {lang === 'hi' ? 'सर्वश्रेष्ठ' : 'Best'}
                            </th>
                            <th className="px-3.5 py-2.5 text-right">
                              {activeTab === 'weekly'
                                ? lang === 'hi'
                                  ? 'साप्ताहिक XP'
                                  : 'Weekly XP'
                                : lang === 'hi'
                                  ? 'स्ट्रीक'
                                  : 'Streak'}
                            </th>
                            <th className="px-3.5 py-2.5 text-right">
                              {lang === 'hi' ? 'कुल XP' : 'Total XP'}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {sortedEntries.map((entry, index) => {
                            const isMe = user?.uid === entry.userId;
                            const activeStreak = Math.max(
                              entry.currentStreak,
                              entry.checkInStreak,
                            );
                            const weeklyVal = getEffectiveWeeklyXp(entry, currentWeekKey);
                            return (
                              <tr
                                key={entry.userId}
                                className={
                                  isMe
                                    ? 'bg-amber-50/75 font-semibold'
                                    : 'transition-colors hover:bg-slate-50/70'
                                }
                              >
                                <td className="px-3.5 py-2.5 text-xs font-bold text-slate-500 tabular-nums">
                                  {index + 1}
                                </td>
                                <td className="px-3.5 py-2.5">
                                  <div className="flex items-center gap-2.5">
                                    <AvatarDisplay
                                      avatar={entry.avatarEmoji}
                                      size={30}
                                      alt={`${entry.displayName} avatar`}
                                    />
                                    <div className="min-w-0">
                                      <div className="flex items-center gap-1.5">
                                        <span className="truncate font-semibold text-[#0F2347]">
                                          {entry.displayName}
                                        </span>
                                        {isMe ? (
                                          <span className="rounded-md bg-[#D96B12] px-1.5 py-0.5 text-[10px] font-bold text-white">
                                            {lang === 'hi' ? 'आप' : 'YOU'}
                                          </span>
                                        ) : null}
                                      </div>
                                      <div className="flex items-center gap-1 text-[11px] text-slate-500">
                                        <MapPin className="h-3 w-3 shrink-0 text-slate-400" aria-hidden="true" />
                                        <span className="truncate">
                                          {formatRegionBadge(entry.regionTag, lang)}
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-3.5 py-2.5 text-right text-sm font-bold text-[#0F2347] tabular-nums">
                                  {entry.bestPercentage}%
                                  <span className="ml-1 text-[11px] font-normal text-slate-500">
                                    ({entry.totalQuizzes})
                                  </span>
                                </td>
                                <td className="px-3.5 py-2.5 text-right text-xs font-bold text-[#D96B12] tabular-nums">
                                  {activeTab === 'weekly'
                                    ? `${weeklyVal.toLocaleString()} XP`
                                    : `${activeStreak}d 🔥`}
                                </td>
                                <td className="px-3.5 py-2.5 text-right text-xs font-semibold text-teal-800 tabular-nums">
                                  {entry.totalXp.toLocaleString()}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
          {avatarStudioOpen ? (
            <Suspense fallback={null}>
              <LazyAvatarStudioModal
                isOpen={avatarStudioOpen}
                lang={lang}
                initialTab={avatarStudioTab}
                initialAvatar={selectedEmoji}
                playerName={nickname}
                onSelectAvatar={handleSelectStudioAvatar}
                onClose={() => setAvatarStudioOpen(false)}
              />
            </Suspense>
          ) : null}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
