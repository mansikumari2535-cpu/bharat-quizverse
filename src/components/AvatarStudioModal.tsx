import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  FileCode2,
  Grid,
  Palette,
  RotateCcw,
  Search,
  Share2,
  Shuffle,
  Sliders,
  X,
} from 'lucide-react';
import type { Lang } from '../types/bharat';
import { USER_AVATARS } from '../utils/achievementBadges';
import {
  buildAvatarShareUrl,
  downloadAvatarPng,
  downloadAvatarSvg,
  shareCustomAvatar,
} from '../utils/avatarExport';
import {
  AVATAR_ACCESSORIES,
  AVATAR_BACKGROUNDS,
  AVATAR_COLLECTIONS,
  AVATAR_EYES,
  AVATAR_FRAMES,
  AVATAR_HAIRS,
  AVATAR_HAIR_COLORS,
  AVATAR_MOUTHS,
  AVATAR_OUTFITS,
  AVATAR_OUTFIT_COLORS,
  AVATAR_SKINS,
  DEFAULT_CUSTOM_AVATAR,
  PRESET_AVATAR_COUNT,
  decodeAvatarCode,
  describeAvatarValue,
  encodeAvatarCode,
  getPresetAvatarCatalog,
  isCustomAvatarCode,
  randomizeAvatarConfig,
  searchPresetAvatars,
  type CustomAvatarConfig,
} from '../utils/avatarStudio';
import { playMenuCloseSound, playMenuOpenSound } from '../utils/soundEffects';
import { AvatarDisplay } from './AvatarDisplay';

interface AvatarStudioModalProps {
  isOpen: boolean;
  lang: Lang;
  initialTab?: 'gallery' | 'custom';
  initialAvatar?: string;
  playerName?: string;
  onSelectAvatar: (avatarValue: string) => void;
  onClose: () => void;
}

type StudioTab = 'gallery' | 'custom';
type TraitSection = 'backdrop' | 'hair' | 'face' | 'outfit' | 'accessory';

const PAGE_SIZE = 48;

export function AvatarStudioModal({
  isOpen,
  lang,
  initialTab = 'gallery',
  initialAvatar = '🦚',
  playerName,
  onSelectAvatar,
  onClose,
}: AvatarStudioModalProps) {
  const [studioTab, setStudioTab] = useState<StudioTab>(initialTab);
  const [traitSection, setTraitSection] = useState<TraitSection>('backdrop');

  // Gallery state
  const [collectionId, setCollectionId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);

  // Active avatar selection (either preset av1:..., custom av1:..., or legacy emoji)
  const [selectedValue, setSelectedValue] = useState<string>(initialAvatar);
  const [customConfig, setCustomConfig] = useState<CustomAvatarConfig>(() => {
    return decodeAvatarCode(initialAvatar) ?? DEFAULT_CUSTOM_AVATAR;
  });

  // Feedback state for export & share actions
  const [actionStatus, setActionStatus] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [busyExport, setBusyExport] = useState(false);

  // Sync props when modal opens
  useEffect(() => {
    if (!isOpen) return;
    playMenuOpenSound();
    setStudioTab(initialTab);
    setSelectedValue(initialAvatar || '🦚');
    const decoded = decodeAvatarCode(initialAvatar);
    setCustomConfig(decoded ?? DEFAULT_CUSTOM_AVATAR);
    setActionStatus(null);
    setActionError(null);
  }, [isOpen, initialTab, initialAvatar]);

  // Escape closes only this overlay
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        playMenuCloseSound();
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown, true);
    return () => document.removeEventListener('keydown', onKeyDown, true);
  }, [isOpen, onClose]);

  const filteredPresets = useMemo(() => {
    if (collectionId === 'classic-emojis') return [];
    return searchPresetAvatars({ collectionId, query: searchQuery });
  }, [collectionId, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredPresets.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  useEffect(() => {
    setPage(1);
  }, [collectionId, searchQuery]);

  const pagedPresets = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredPresets.slice(start, start + PAGE_SIZE);
  }, [filteredPresets, safePage]);

  const customCode = useMemo(() => encodeAvatarCode(customConfig), [customConfig]);
  const previewAvatar = studioTab === 'custom' ? customCode : selectedValue;

  const updateTrait = <K extends keyof CustomAvatarConfig>(key: K, value: number) => {
    setCustomConfig((prev) => {
      const next = { ...prev, [key]: value };
      setSelectedValue(encodeAvatarCode(next));
      return next;
    });
    setActionStatus(null);
    setActionError(null);
  };

  const handleRandomCustom = () => {
    const next = randomizeAvatarConfig();
    setCustomConfig(next);
    setSelectedValue(encodeAvatarCode(next));
    setActionStatus(null);
    setActionError(null);
  };

  const handleResetCustom = () => {
    setCustomConfig(DEFAULT_CUSTOM_AVATAR);
    setSelectedValue(encodeAvatarCode(DEFAULT_CUSTOM_AVATAR));
    setActionStatus(null);
    setActionError(null);
  };

  const handleSurpriseGallery = () => {
    const catalog = getPresetAvatarCatalog();
    const randomItem = catalog[Math.floor(Math.random() * catalog.length)];
    if (!randomItem) return;
    setSelectedValue(randomItem.code);
    const decoded = decodeAvatarCode(randomItem.code);
    if (decoded) setCustomConfig(decoded);
    const idx = filteredPresets.findIndex((item) => item.code === randomItem.code);
    if (idx >= 0) {
      setPage(Math.floor(idx / PAGE_SIZE) + 1);
    } else {
      setCollectionId('all');
      setSearchQuery('');
      setPage(Math.floor((randomItem.index - 1) / PAGE_SIZE) + 1);
    }
    setActionStatus(
      lang === 'hi'
        ? `${randomItem.name.hi} चुना गया!`
        : `Picked ${randomItem.name.en}!`,
    );
  };

  const handleRemixSelected = () => {
    const decoded = decodeAvatarCode(selectedValue);
    setCustomConfig(decoded ?? randomizeAvatarConfig());
    setStudioTab('custom');
    setActionStatus(null);
  };

  const handleDownloadPng = async () => {
    setBusyExport(true);
    setActionStatus(null);
    setActionError(null);
    try {
      const filename = await downloadAvatarPng(previewAvatar, 512);
      setActionStatus(
        lang === 'hi'
          ? `PNG छवि डाउनलोड हो गई (${filename})`
          : `Exported 512×512 PNG (${filename})`,
      );
    } catch (err) {
      setActionError(
        err instanceof Error
          ? err.message
          : lang === 'hi'
            ? 'PNG निर्यात नहीं हो सका।'
            : 'Could not export PNG image.',
      );
    } finally {
      setBusyExport(false);
    }
  };

  const handleDownloadSvg = () => {
    setActionStatus(null);
    setActionError(null);
    try {
      const filename = downloadAvatarSvg(previewAvatar, 512);
      setActionStatus(
        lang === 'hi'
          ? `वेक्टर SVG डाउनलोड हो गई (${filename})`
          : `Exported vector SVG (${filename})`,
      );
    } catch {
      setActionError(lang === 'hi' ? 'SVG निर्यात नहीं हो सका।' : 'Could not export SVG.');
    }
  };

  const handleShare = async () => {
    setBusyExport(true);
    setActionStatus(null);
    setActionError(null);
    try {
      const { outcome, shareUrl } = await shareCustomAvatar({
        avatarValue: previewAvatar,
        playerName,
        lang,
      });
      if (outcome === 'shared-file') {
        setActionStatus(
          lang === 'hi'
            ? 'अवतार छवि सफलतापूर्वक साझा की गई!'
            : 'Avatar image shared successfully!',
        );
      } else if (outcome === 'shared-link') {
        setActionStatus(
          lang === 'hi'
            ? 'अवतार लिंक सफलतापूर्वक साझा किया गया!'
            : 'Avatar link shared successfully!',
        );
      } else if (outcome === 'copied-link') {
        setActionStatus(
          lang === 'hi'
            ? 'साझा करने का लिंक क्लिपबोर्ड पर कॉपी हो गया!'
            : 'Shareable avatar link copied to clipboard!',
        );
      } else {
        setActionStatus(
          lang === 'hi' ? `साझा लिंक: ${shareUrl}` : `Share link ready: ${shareUrl}`,
        );
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        // User cancelled share sheet
      } else {
        setActionError(
          lang === 'hi' ? 'अवतार साझा करने में समस्या आई।' : 'Could not share avatar right now.',
        );
      }
    } finally {
      setBusyExport(false);
    }
  };

  const handleCopyShareLink = async () => {
    setActionStatus(null);
    setActionError(null);
    const url = buildAvatarShareUrl(previewAvatar);
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(url);
        setActionStatus(
          lang === 'hi' ? 'अवतार लिंक कॉपी हो गया!' : 'Avatar share link copied!',
        );
        return;
      } catch {
        // fallback below
      }
    }
    setActionStatus(url);
  };

  const handleSaveAndApply = () => {
    onSelectAvatar(previewAvatar);
    playMenuCloseSound();
    onClose();
  };

  const handleClose = () => {
    playMenuCloseSound();
    onClose();
  };

  const traitTabs: Array<{ id: TraitSection; en: string; hi: string }> = [
    { id: 'backdrop', en: 'Backdrop', hi: 'पृष्ठभूमि' },
    { id: 'hair', en: 'Hair & Crown', hi: 'बाल व मुकुट' },
    { id: 'face', en: 'Eyes & Smile', hi: 'आंखें व भाव' },
    { id: 'outfit', en: 'Outfit', hi: 'पोशाक' },
    { id: 'accessory', en: 'Extras', hi: 'आभूषण' },
  ];

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="avatar-studio-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="avatar-studio-title"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#091730]/70 p-2.5 backdrop-blur-sm sm:p-4"
        >
          <motion.div
            key="avatar-studio-panel"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-amber-200 bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#0F2347] via-[#1E3A8A] to-[#B45309] px-5 py-4 text-white sm:px-6">
              <div className="flex items-start justify-between gap-4 pr-10">
                <div>
                  <div className="text-xs font-medium text-amber-200">
                    {lang === 'hi'
                      ? `${PRESET_AVATAR_COUNT.toLocaleString()}+ अवतार गैलरी · कस्टम स्टूडियो`
                      : `${PRESET_AVATAR_COUNT.toLocaleString()}+ Avatar Library · Custom Creator`}
                  </div>
                  <h2
                    id="avatar-studio-title"
                    className="mt-0.5 text-xl font-bold tracking-tight sm:text-2xl"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {lang === 'hi' ? 'अवतार गैलरी और कस्टम स्टूडियो' : 'Avatar Gallery & Custom Studio'}
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label={lang === 'hi' ? 'अवतार स्टूडियो बंद करें' : 'Close avatar studio'}
                className="absolute right-3.5 top-3.5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              {/* Mode Switcher */}
              <div
                role="tablist"
                aria-label={lang === 'hi' ? 'अवतार मोड' : 'Avatar studio modes'}
                className="mt-3.5 grid grid-cols-2 gap-1.5 rounded-xl bg-black/25 p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={studioTab === 'gallery'}
                  onClick={() => setStudioTab('gallery')}
                  className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors sm:text-sm ${
                    studioTab === 'gallery'
                      ? 'bg-white text-[#0F2347] shadow-xs'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  <Grid className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {lang === 'hi'
                      ? `2,400+ अवतार गैलरी`
                      : `2,400+ Avatar Gallery`}
                  </span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={studioTab === 'custom'}
                  onClick={() => {
                    const decoded = decodeAvatarCode(selectedValue);
                    if (decoded) setCustomConfig(decoded);
                    setStudioTab('custom');
                  }}
                  className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors sm:text-sm ${
                    studioTab === 'custom'
                      ? 'bg-white text-[#0F2347] shadow-xs'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  <Palette className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {lang === 'hi' ? 'अपना कस्टम अवतार बनाएं' : 'Create Custom Avatar'}
                  </span>
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto bg-[#FFFBF5] p-4 sm:p-6">
              {actionError ? (
                <div
                  role="alert"
                  className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800"
                >
                  {actionError}
                </div>
              ) : null}
              {actionStatus ? (
                <div
                  role="status"
                  className="mb-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800"
                >
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="break-all">{actionStatus}</span>
                </div>
              ) : null}

              {studioTab === 'gallery' ? (
                <div className="space-y-4">
                  {/* Search & Randomize Bar */}
                  <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                    <div className="relative flex-1">
                      <Search
                        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                        aria-hidden="true"
                      />
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={
                          lang === 'hi'
                            ? 'खोजें: शैली, नाम या #नंबर (जैसे Royal, #1205, Safa)...'
                            : 'Search style, theme, or #number (e.g. Royal, Safa, #1205)...'
                        }
                        className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm text-[#0F2347] focus:border-[#D96B12] focus:outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleSurpriseGallery}
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-xs font-bold text-[#9A3412] whitespace-nowrap hover:bg-amber-100"
                    >
                      <Shuffle className="h-4 w-4" aria-hidden="true" />
                      <span>{lang === 'hi' ? 'रैंडम चुनें' : 'Surprise Me'}</span>
                    </button>
                  </div>

                  {/* Theme Filters */}
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setCollectionId('all')}
                      className={`min-h-[34px] rounded-lg px-3 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
                        collectionId === 'all'
                          ? 'bg-[#0F2347] text-white'
                          : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {lang === 'hi'
                        ? `सभी (${PRESET_AVATAR_COUNT.toLocaleString()})`
                        : `All (${PRESET_AVATAR_COUNT.toLocaleString()})`}
                    </button>
                    {AVATAR_COLLECTIONS.map((col) => (
                      <button
                        key={col.id}
                        type="button"
                        onClick={() => setCollectionId(col.id)}
                        className={`min-h-[34px] rounded-lg px-3 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
                          collectionId === col.id
                            ? 'bg-[#D96B12] text-white'
                            : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {col.label[lang]}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setCollectionId('classic-emojis')}
                      className={`min-h-[34px] rounded-lg px-3 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
                        collectionId === 'classic-emojis'
                          ? 'bg-[#0F2347] text-white'
                          : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {lang === 'hi' ? 'क्लासिक इमोजी (6)' : 'Classic Emojis (6)'}
                    </button>
                  </div>

                  {/* Selected Preview Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5">
                    <div className="flex min-w-0 items-center gap-3">
                      <AvatarDisplay
                        avatar={selectedValue}
                        size={52}
                        alt={describeAvatarValue(selectedValue, lang)}
                      />
                      <div className="min-w-0">
                        <div className="truncate text-sm font-bold text-[#0F2347]">
                          {describeAvatarValue(selectedValue, lang)}
                        </div>
                        <div className="truncate text-xs text-slate-500 tabular-nums">
                          {isCustomAvatarCode(selectedValue)
                            ? `${selectedValue} · ${lang === 'hi' ? 'कस्टम-सक्षम वेक्टर' : 'Vector portrait'}`
                            : lang === 'hi'
                              ? 'क्लासिक विरासत प्रतीक'
                              : 'Classic heritage emblem'}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleRemixSelected}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-[#0F2347] whitespace-nowrap hover:bg-slate-100"
                      >
                        <Sliders className="h-3.5 w-3.5 text-[#D96B12]" aria-hidden="true" />
                        <span>{lang === 'hi' ? 'कस्टमाइज़ करें' : 'Customize This'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDownloadPng()}
                        disabled={busyExport}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2347] whitespace-nowrap hover:bg-slate-50"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{lang === 'hi' ? 'PNG' : 'PNG'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleShare()}
                        disabled={busyExport}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2347] whitespace-nowrap hover:bg-slate-50"
                      >
                        <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{lang === 'hi' ? 'साझा करें' : 'Share'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Avatar Grid */}
                  {collectionId === 'classic-emojis' ? (
                    <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
                      {USER_AVATARS.map((av) => {
                        const active = selectedValue === av.emoji;
                        return (
                          <button
                            key={av.id}
                            type="button"
                            onClick={() => setSelectedValue(av.emoji)}
                            className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl border p-3 transition-all ${
                              active
                                ? 'border-[#D96B12] bg-amber-50 ring-2 ring-amber-300/60'
                                : 'border-slate-200 bg-white hover:border-slate-300'
                            }`}
                          >
                            <span className="text-3xl">{av.emoji}</span>
                            <span className="text-center text-[11px] font-semibold text-[#0F2347]">
                              {av.label[lang]}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  ) : pagedPresets.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
                      {lang === 'hi'
                        ? 'इस खोज से कोई अवतार नहीं मिला। कोई अन्य शब्द आज़माएं।'
                        : 'No avatars matched that search. Try another keyword or collection.'}
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8">
                        {pagedPresets.map((item) => {
                          const active = selectedValue === item.code;
                          return (
                            <button
                              key={item.code}
                              type="button"
                              onClick={() => setSelectedValue(item.code)}
                              title={item.name[lang]}
                              aria-label={item.name[lang]}
                              aria-pressed={active}
                              className={`group flex flex-col items-center rounded-xl border p-1.5 transition-all ${
                                active
                                  ? 'border-[#D96B12] bg-amber-50 ring-2 ring-amber-300/70'
                                  : 'border-slate-200 bg-white hover:border-amber-300 hover:bg-amber-50/40'
                              }`}
                            >
                              <AvatarDisplay
                                avatar={item.code}
                                size={56}
                                alt={item.name[lang]}
                              />
                              <span className="mt-1 text-[10px] font-semibold text-slate-600 tabular-nums">
                                #{String(item.index).padStart(4, '0')}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Pagination */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-slate-600">
                        <span className="tabular-nums">
                          {lang === 'hi'
                            ? `पृष्ठ ${safePage} / ${totalPages} · ${filteredPresets.length.toLocaleString()} अवतार`
                            : `Page ${safePage} of ${totalPages} · ${filteredPresets.length.toLocaleString()} avatars`}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setPage((p) => Math.max(1, p - 1))}
                            disabled={safePage <= 1}
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-semibold text-[#0F2347] disabled:opacity-45 hover:bg-slate-50"
                          >
                            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{lang === 'hi' ? 'पिछला' : 'Prev'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                            disabled={safePage >= totalPages}
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-semibold text-[#0F2347] disabled:opacity-45 hover:bg-slate-50"
                          >
                            <span>{lang === 'hi' ? 'अगला' : 'Next'}</span>
                            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                /* Custom Avatar Creator Two-Zone Sandbox */
                <div className="grid gap-6 lg:grid-cols-12">
                  {/* Left Stage: Live Preview + Export & Share */}
                  <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-5">
                    <div className="rounded-3xl border border-amber-200 bg-[#FFFBF5] p-4 shadow-inner">
                      <AvatarDisplay
                        avatar={customCode}
                        size={176}
                        alt={
                          lang === 'hi'
                            ? 'आपका कस्टम अवतार पूर्वावलोकन'
                            : 'Your custom avatar preview'
                        }
                      />
                    </div>
                    <div className="mt-3 text-center">
                      <div className="text-sm font-bold text-[#0F2347]">
                        {playerName || (lang === 'hi' ? 'आपका कस्टम अवतार' : 'Your Custom Avatar')}
                      </div>
                      <div className="mt-0.5 font-mono text-xs text-slate-500 tabular-nums">
                        {customCode}
                      </div>
                    </div>

                    <div className="mt-4 flex w-full gap-2">
                      <button
                        type="button"
                        onClick={handleRandomCustom}
                        className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-bold text-[#9A3412] whitespace-nowrap hover:bg-amber-100"
                      >
                        <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{lang === 'hi' ? 'रैंडम मिक्स' : 'Randomize'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleResetCustom}
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap hover:bg-slate-100"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{lang === 'hi' ? 'रीसेट' : 'Reset'}</span>
                      </button>
                    </div>

                    {/* Export & Share Bar */}
                    <div className="mt-4 w-full border-t border-slate-100 pt-4">
                      <div className="mb-2 text-xs font-bold text-[#0F2347]">
                        {lang === 'hi' ? 'छवि निर्यात व साझा करें' : 'Export Image & Share Avatar'}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => void handleDownloadPng()}
                          disabled={busyExport}
                          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-[#0F2347] whitespace-nowrap hover:bg-slate-50 disabled:opacity-50"
                        >
                          <Download className="h-3.5 w-3.5 text-[#D96B12]" aria-hidden="true" />
                          <span>{lang === 'hi' ? 'PNG डाउनलोड' : 'Export PNG'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleDownloadSvg}
                          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-[#0F2347] whitespace-nowrap hover:bg-slate-50"
                        >
                          <FileCode2 className="h-3.5 w-3.5 text-indigo-700" aria-hidden="true" />
                          <span>{lang === 'hi' ? 'SVG डाउनलोड' : 'Export SVG'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleShare()}
                          disabled={busyExport}
                          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-[#0F2347] px-3 py-2 text-xs font-bold text-white whitespace-nowrap hover:bg-[#1E3A8A] disabled:opacity-50"
                        >
                          <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{lang === 'hi' ? 'अवतार साझा करें' : 'Share Avatar'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleCopyShareLink()}
                          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-bold text-[#0F2347] whitespace-nowrap hover:bg-slate-100"
                        >
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{lang === 'hi' ? 'लिंक कॉपी' : 'Copy Link'}</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right Controls: 5 Clean Trait Sections */}
                  <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 lg:col-span-7">
                    <div className="flex flex-wrap gap-1.5 border-b border-slate-100 pb-3">
                      {traitTabs.map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setTraitSection(tab.id)}
                          className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                            traitSection === tab.id
                              ? 'bg-[#D96B12] text-white'
                              : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {lang === 'hi' ? tab.hi : tab.en}
                        </button>
                      ))}
                    </div>

                    {traitSection === 'backdrop' ? (
                      <div className="space-y-4">
                        <div>
                          <div className="mb-2 text-xs font-bold text-[#0F2347]">
                            {lang === 'hi' ? 'पृष्ठभूमि रंग' : 'Background Gradient'}
                          </div>
                          <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
                            {AVATAR_BACKGROUNDS.map((bg, idx) => (
                              <button
                                key={bg.id}
                                type="button"
                                onClick={() => updateTrait('bg', idx)}
                                title={bg.label[lang]}
                                aria-label={bg.label[lang]}
                                aria-pressed={customConfig.bg === idx}
                                className={`h-10 rounded-xl border transition-transform ${
                                  customConfig.bg === idx
                                    ? 'scale-105 border-[#0F2347] ring-2 ring-[#D96B12]'
                                    : 'border-slate-200'
                                }`}
                                style={{
                                  background: `linear-gradient(135deg, ${bg.from}, ${bg.to})`,
                                }}
                              />
                            ))}
                          </div>
                        </div>

                        <div>
                          <div className="mb-2 text-xs font-bold text-[#0F2347]">
                            {lang === 'hi' ? 'फ्रेम और अलंकरण' : 'Frame & Border'}
                          </div>
                          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                            {AVATAR_FRAMES.map((fr, idx) => (
                              <button
                                key={fr.id}
                                type="button"
                                onClick={() => updateTrait('frame', idx)}
                                className={`min-h-[40px] rounded-xl border px-2.5 py-2 text-xs font-semibold transition-colors ${
                                  customConfig.frame === idx
                                    ? 'border-[#D96B12] bg-amber-50 text-[#0F2347]'
                                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                                }`}
                              >
                                {fr.label[lang]}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <div className="mb-2 text-xs font-bold text-[#0F2347]">
                            {lang === 'hi' ? 'त्वचा / आभा टोन' : 'Skin & Spirit Tone'}
                          </div>
                          <div className="grid grid-cols-6 gap-2 sm:grid-cols-12">
                            {AVATAR_SKINS.map((sk, idx) => (
                              <button
                                key={sk.id}
                                type="button"
                                onClick={() => updateTrait('skin', idx)}
                                title={sk.label[lang]}
                                aria-label={sk.label[lang]}
                                aria-pressed={customConfig.skin === idx}
                                className={`h-9 rounded-full border transition-transform ${
                                  customConfig.skin === idx
                                    ? 'scale-110 border-[#0F2347] ring-2 ring-[#D96B12]'
                                    : 'border-slate-300'
                                }`}
                                style={{ backgroundColor: sk.hex }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : null}

                    {traitSection === 'hair' ? (
                      <div className="space-y-4">
                        <div>
                          <div className="mb-2 text-xs font-bold text-[#0F2347]">
                            {lang === 'hi' ? 'केश शैली / पगड़ी / मुकुट (20)' : 'Hairstyle & Headwear (20)'}
                          </div>
                          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                            {AVATAR_HAIRS.map((hr, idx) => (
                              <button
                                key={hr.id}
                                type="button"
                                onClick={() => updateTrait('hair', idx)}
                                className={`min-h-[38px] rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                                  customConfig.hair === idx
                                    ? 'border-[#D96B12] bg-amber-50 text-[#0F2347]'
                                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                                }`}
                              >
                                {hr.label[lang]}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <div className="mb-2 text-xs font-bold text-[#0F2347]">
                            {lang === 'hi' ? 'बाल / पगड़ी का रंग' : 'Hair & Turban Color'}
                          </div>
                          <div className="grid grid-cols-6 gap-2 sm:grid-cols-12">
                            {AVATAR_HAIR_COLORS.map((hc, idx) => (
                              <button
                                key={hc.id}
                                type="button"
                                onClick={() => updateTrait('hairColor', idx)}
                                title={hc.label[lang]}
                                aria-label={hc.label[lang]}
                                aria-pressed={customConfig.hairColor === idx}
                                className={`h-9 rounded-full border transition-transform ${
                                  customConfig.hairColor === idx
                                    ? 'scale-110 border-[#0F2347] ring-2 ring-[#D96B12]'
                                    : 'border-slate-300'
                                }`}
                                style={{ backgroundColor: hc.hex }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : null}

                    {traitSection === 'face' ? (
                      <div className="space-y-4">
                        <div>
                          <div className="mb-2 text-xs font-bold text-[#0F2347]">
                            {lang === 'hi' ? 'आंखें व चश्मा (12)' : 'Eyes & Eyewear (12)'}
                          </div>
                          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                            {AVATAR_EYES.map((ey, idx) => (
                              <button
                                key={ey.id}
                                type="button"
                                onClick={() => updateTrait('eyes', idx)}
                                className={`min-h-[38px] rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                                  customConfig.eyes === idx
                                    ? 'border-[#D96B12] bg-amber-50 text-[#0F2347]'
                                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                                }`}
                              >
                                {ey.label[lang]}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <div className="mb-2 text-xs font-bold text-[#0F2347]">
                            {lang === 'hi' ? 'मुस्कान व मुखभाव (12)' : 'Mouth & Expression (12)'}
                          </div>
                          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                            {AVATAR_MOUTHS.map((mo, idx) => (
                              <button
                                key={mo.id}
                                type="button"
                                onClick={() => updateTrait('mouth', idx)}
                                className={`min-h-[38px] rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                                  customConfig.mouth === idx
                                    ? 'border-[#D96B12] bg-amber-50 text-[#0F2347]'
                                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                                }`}
                              >
                                {mo.label[lang]}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : null}

                    {traitSection === 'outfit' ? (
                      <div className="space-y-4">
                        <div>
                          <div className="mb-2 text-xs font-bold text-[#0F2347]">
                            {lang === 'hi' ? 'परिधान शैली (12)' : 'Outfit Style (12)'}
                          </div>
                          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                            {AVATAR_OUTFITS.map((of, idx) => (
                              <button
                                key={of.id}
                                type="button"
                                onClick={() => updateTrait('outfit', idx)}
                                className={`min-h-[38px] rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                                  customConfig.outfit === idx
                                    ? 'border-[#D96B12] bg-amber-50 text-[#0F2347]'
                                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                                }`}
                              >
                                {of.label[lang]}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <div className="mb-2 text-xs font-bold text-[#0F2347]">
                            {lang === 'hi' ? 'परिधान का रंग' : 'Outfit Color'}
                          </div>
                          <div className="grid grid-cols-6 gap-2 sm:grid-cols-12">
                            {AVATAR_OUTFIT_COLORS.map((oc, idx) => (
                              <button
                                key={oc.id}
                                type="button"
                                onClick={() => updateTrait('outfitColor', idx)}
                                title={oc.label[lang]}
                                aria-label={oc.label[lang]}
                                aria-pressed={customConfig.outfitColor === idx}
                                className={`h-9 rounded-full border transition-transform ${
                                  customConfig.outfitColor === idx
                                    ? 'scale-110 border-[#0F2347] ring-2 ring-[#D96B12]'
                                    : 'border-slate-300'
                                }`}
                                style={{ backgroundColor: oc.hex }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : null}

                    {traitSection === 'accessory' ? (
                      <div>
                        <div className="mb-2 text-xs font-bold text-[#0F2347]">
                          {lang === 'hi' ? 'तिलक, चश्मा और प्रतीक (16)' : 'Accessories & Emblems (16)'}
                        </div>
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                          {AVATAR_ACCESSORIES.map((acc, idx) => (
                            <button
                              key={acc.id}
                              type="button"
                              onClick={() => updateTrait('accessory', idx)}
                              className={`min-h-[40px] rounded-xl border px-2.5 py-2 text-xs font-semibold transition-colors ${
                                customConfig.accessory === idx
                                  ? 'border-[#D96B12] bg-amber-50 text-[#0F2347]'
                                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                              }`}
                            >
                              {acc.label[lang]}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>
              )}
            </div>

            {/* Footer Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-5 py-3.5 sm:px-6">
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <AvatarDisplay avatar={previewAvatar} size={32} />
                <span className="font-semibold text-[#0F2347]">
                  {describeAvatarValue(previewAvatar, lang)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {lang === 'hi' ? 'बंद करें' : 'Cancel'}
                </button>
                <button
                  type="button"
                  onClick={handleSaveAndApply}
                  className="btn-3d-saffron inline-flex min-h-[40px] items-center gap-2 rounded-xl px-5 py-2 text-xs font-bold text-white whitespace-nowrap sm:text-sm"
                >
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {lang === 'hi' ? 'अवतार चुनें और सहेजें' : 'Use & Save Avatar'}
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
