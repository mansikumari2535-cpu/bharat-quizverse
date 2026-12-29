import { Calendar, Lightbulb, Sparkles, X } from 'lucide-react';
import { motion } from 'motion/react';
import { t } from '../data/translations';
import type { Lang } from '../types/bharat';
import { buildPath } from '../utils/routing';
import {
  formatWishStatusLabel,
  type ActiveFestivalAtmosphere,
  type AmbientParticleShape,
} from '../utils/festivalAtmosphere';

interface FestivalLightsGarlandProps {
  atmosphere: ActiveFestivalAtmosphere;
  lightsEnabled: boolean;
}

const BULB_COUNT = 16;

export function FestivalLightsGarland({
  atmosphere,
  lightsEnabled,
}: FestivalLightsGarlandProps) {
  if (!lightsEnabled) return null;

  const { bulbColors } = atmosphere.spec;

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
      className="pointer-events-none relative z-30 -mt-px h-8 w-full overflow-hidden select-none"
    >
      {/* Scalloped wire across viewport */}
      <svg
        viewBox="0 0 1200 28"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-0 h-5 w-full"
      >
        <path
          d="M0,2 Q75,18 150,2 T300,2 T450,2 T600,2 T750,2 T900,2 T1050,2 T1200,2"
          fill="none"
          stroke="rgba(15, 35, 71, 0.38)"
          strokeWidth="2"
        />
      </svg>

      {/* Row of animated glowing LED bulbs */}
      <div className="mx-auto flex max-w-6xl items-start justify-between px-3 sm:px-6">
        {Array.from({ length: BULB_COUNT }).map((_, idx) => {
          const color = bulbColors[idx % bulbColors.length];
          const dipOffset = idx % 2 === 0 ? 'mt-1.5' : 'mt-2.5';
          const delay = `${(idx * 0.18).toFixed(2)}s`;
          return (
            <div key={idx} className={`flex flex-col items-center ${dipOffset}`}>
              <span className="h-1.5 w-1.5 rounded-t-xs bg-[#0F2347]/70" />
              <span
                className="festival-bulb-twinkle h-3.5 w-2.5 rounded-b-full rounded-t-sm"
                style={{
                  backgroundColor: color,
                  boxShadow: `0 0 12px 3px ${color}, 0 0 22px 3px ${color}88`,
                  animationDelay: delay,
                }}
              />
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

interface ParticleConfig {
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
}

const PARTICLE_POSITIONS: ParticleConfig[] = [
  { left: '4%', top: '20%', size: 10, delay: '0s', duration: '7.0s' },
  { left: '11%', top: '58%', size: 12, delay: '0.9s', duration: '8.2s' },
  { left: '19%', top: '34%', size: 8, delay: '2.1s', duration: '6.8s' },
  { left: '28%', top: '76%', size: 11, delay: '0.4s', duration: '7.6s' },
  { left: '37%', top: '24%', size: 10, delay: '3.0s', duration: '8.1s' },
  { left: '46%', top: '66%', size: 12, delay: '1.6s', duration: '7.4s' },
  { left: '55%', top: '28%', size: 9, delay: '3.8s', duration: '8.4s' },
  { left: '64%', top: '72%', size: 11, delay: '2.0s', duration: '7.1s' },
  { left: '73%', top: '39%', size: 12, delay: '0.8s', duration: '8.0s' },
  { left: '82%', top: '59%', size: 10, delay: '3.4s', duration: '7.5s' },
  { left: '90%', top: '26%', size: 11, delay: '1.3s', duration: '6.9s' },
  { left: '95%', top: '70%', size: 9, delay: '2.8s', duration: '7.9s' },
  { left: '16%', top: '86%', size: 9, delay: '4.2s', duration: '8.0s' },
  { left: '49%', top: '88%', size: 11, delay: '2.5s', duration: '7.7s' },
  { left: '69%', top: '18%', size: 10, delay: '1.5s', duration: '7.3s' },
  { left: '86%', top: '84%', size: 10, delay: '0.5s', duration: '8.3s' },
  { left: '32%', top: '48%', size: 8, delay: '3.6s', duration: '7.2s' },
  { left: '61%', top: '50%', size: 9, delay: '4.6s', duration: '7.8s' },
];

function getParticleShapeStyle(shape: AmbientParticleShape, color: string, size: number) {
  switch (shape) {
    case 'confetti':
      return {
        width: `${size}px`,
        height: `${Math.round(size * 0.6)}px`,
        backgroundColor: color,
        borderRadius: '2px',
        boxShadow: `0 0 8px ${color}66`,
      };
    case 'petal':
      return {
        width: `${size}px`,
        height: `${size}px`,
        backgroundColor: color,
        borderRadius: '70% 10% 70% 10%',
        boxShadow: `0 0 8px ${color}55`,
      };
    case 'kite':
      return {
        width: `${size}px`,
        height: `${size}px`,
        backgroundColor: color,
        borderRadius: '2px',
        transform: 'rotate(45deg)',
        boxShadow: `0 0 8px ${color}66`,
      };
    case 'orb':
      return {
        width: `${size + 4}px`,
        height: `${size + 4}px`,
        backgroundColor: color,
        borderRadius: '9999px',
        boxShadow: `0 0 14px 3px ${color}77`,
      };
    case 'sparkle':
    default:
      return {
        width: `${size}px`,
        height: `${size}px`,
        backgroundColor: color,
        borderRadius: '9999px',
        boxShadow: `0 0 12px 2px ${color}99`,
      };
  }
}

interface FestivalAmbientBackdropProps {
  atmosphere: ActiveFestivalAtmosphere;
  lightsEnabled: boolean;
}

export function FestivalAmbientBackdrop({
  atmosphere,
  lightsEnabled,
}: FestivalAmbientBackdropProps) {
  if (!lightsEnabled) return null;

  const { pageGlowTopLeft, pageGlowBottomRight, particleShape, particleColors } = atmosphere.spec;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Atmospheric Festival Color Wash */}
      <div
        className="animate-float-gentle absolute -top-24 -left-24 h-80 w-80 rounded-full blur-3xl transition-colors duration-500"
        style={{ background: pageGlowTopLeft }}
      />
      <div
        className="animate-float-gentle absolute -right-24 -bottom-24 h-96 w-96 rounded-full blur-3xl transition-colors duration-500"
        style={{ background: pageGlowBottomRight, animationDelay: '1.6s' }}
      />

      {/* Subtle Floating Festive Elements */}
      {PARTICLE_POSITIONS.map((pos, idx) => {
        const color = particleColors[idx % particleColors.length];
        const shapeStyle = getParticleShapeStyle(particleShape, color, pos.size);
        return (
          <span
            key={idx}
            className="festival-particle-drift absolute opacity-0"
            style={{
              left: pos.left,
              top: pos.top,
              animationDelay: pos.delay,
              animationDuration: pos.duration,
              ...shapeStyle,
            }}
          />
        );
      })}
    </div>
  );
}

interface FestivalWishBannerProps {
  lang: Lang;
  atmosphere: ActiveFestivalAtmosphere;
  lightsEnabled: boolean;
  dismissed: boolean;
  onToggleLights: () => void;
  onDismiss: () => void;
  onNavigate: (path: string) => void;
}

export function FestivalWishBanner({
  lang,
  atmosphere,
  lightsEnabled,
  dismissed,
  onToggleLights,
  onDismiss,
  onNavigate,
}: FestivalWishBannerProps) {
  if (dismissed) return null;

  const { spec, event } = atmosphere;
  const statusLabel = formatWishStatusLabel(atmosphere, lang);
  const eventsPath = buildPath('/events', lang);
  const quizPath = buildPath(`/quiz/${event.quizMode}`, lang);

  return (
    <motion.section
      key={spec.festivalId}
      initial={{ opacity: 0, y: -10, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      aria-label={lang === 'hi' ? 'उत्सव शुभकामना एवं प्रकाश वातावरण' : 'Festival Greeting and Ambient Lights'}
      className="mx-auto max-w-6xl px-4 pt-4 sm:px-6"
    >
      <div
        className={`card-shine-effect relative overflow-hidden rounded-2xl bg-gradient-to-r ${spec.bannerGradientClass} p-4 text-white shadow-lg sm:px-6 sm:py-4`}
      >
        <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
          {/* Greeting Text */}
          <div className="min-w-0 flex-1 pr-6 sm:pr-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold tracking-wide text-amber-200 uppercase">
              <motion.span
                aria-hidden="true"
                animate={{ rotate: [0, 12, -10, 0], scale: [1, 1.15, 1] }}
                transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 2 }}
                className="inline-block text-base leading-none"
              >
                {spec.iconSymbol}
              </motion.span>
              <span>{t(spec.festivalName, lang)}</span>
              <span className="rounded-md bg-white/15 px-2 py-0.5 text-[11px] font-semibold text-white">
                {statusLabel}
              </span>
              <span className="hidden items-center gap-1 text-[11px] font-medium text-amber-100 sm:inline-flex">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                <span>{t(spec.environmentTitle, lang)}</span>
              </span>
            </div>

            <h2
              className="mt-1 text-lg font-bold tracking-tight text-white sm:text-xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t(spec.wishTitle, lang)}
            </h2>
            <p className="mt-0.5 max-w-2xl text-xs leading-relaxed text-white/90 sm:text-sm">
              {t(spec.wishSubtitle, lang)}
            </p>
          </div>

          {/* Interactive Environment & Navigation Controls */}
          <div className="flex flex-wrap items-center gap-2 lg:pr-8">
            <button
              type="button"
              onClick={onToggleLights}
              aria-pressed={lightsEnabled}
              className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                lightsEnabled
                  ? 'border-amber-200/70 bg-amber-400/20 text-amber-100 hover:bg-amber-400/30'
                  : 'border-white/30 bg-white/10 text-white/85 hover:bg-white/20'
              }`}
            >
              <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {lightsEnabled
                  ? lang === 'hi'
                    ? 'रोशनी चालू'
                    : 'Lights On'
                  : lang === 'hi'
                    ? 'रोशनी बंद'
                    : 'Lights Off'}
              </span>
            </button>

            <a
              href={quizPath}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(quizPath);
              }}
              className="inline-flex min-h-9 items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-[#0F2347] shadow-xs transition-transform hover:-translate-y-0.5"
            >
              <span>{lang === 'hi' ? 'पर्व क्विज़ खेलें' : 'Play Festival Quiz'}</span>
            </a>

            <a
              href={eventsPath}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(eventsPath);
              }}
              className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-white/30 bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
            >
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{lang === 'hi' ? 'सभी पर्व' : 'All 31 Events'}</span>
            </a>
          </div>
        </div>

        {/* Dismiss Greeting Banner Button */}
        <button
          type="button"
          onClick={onDismiss}
          aria-label={lang === 'hi' ? 'शुभकामना पट्टी छिपाएं' : 'Hide festival greeting banner'}
          className="absolute top-2.5 right-2.5 inline-flex h-7 w-7 items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/15 hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </motion.section>
  );
}
