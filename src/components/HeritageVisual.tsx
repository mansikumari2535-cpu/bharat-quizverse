import { useEffect, useState } from 'react';
import { BookOpen, Compass, Landmark, MapPin, Utensils } from 'lucide-react';
import type { VisualMotif } from '../types/bharat';

interface HeritageVisualProps {
  image?: string;
  alt: string;
  motif: VisualMotif;
  caption?: string;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
}

const MOTIF_STYLES: Record<
  VisualMotif,
  { bg: string; accent: string; kind: 'landmark' | 'state' | 'food' | 'gk' }
> = {
  'india-heritage': { bg: 'from-[#0F2347] to-[#173363]', accent: '#D96B12', kind: 'landmark' },
  'taj-mahal': { bg: 'from-[#0F2347] to-[#1E3A6D]', accent: '#FDBA74', kind: 'landmark' },
  'hawa-mahal': { bg: 'from-[#7C2D12] to-[#C2410C]', accent: '#FEF3C7', kind: 'landmark' },
  konark: { bg: 'from-[#1E293B] to-[#0F2347]', accent: '#F59E0B', kind: 'landmark' },
  'monument-qutub': { bg: 'from-[#0F2347] via-[#173363] to-[#1E3A5F]', accent: '#EA580C', kind: 'landmark' },
  'monument-ajanta': { bg: 'from-[#1F2937] to-[#0F2347]', accent: '#D96B12', kind: 'landmark' },
  'monument-brihadisvara': { bg: 'from-[#31180E] to-[#0F2347]', accent: '#F59E0B', kind: 'landmark' },
  'masala-dosa': { bg: 'from-[#14532D] to-[#0F2347]', accent: '#FBBF24', kind: 'food' },
  biryani: { bg: 'from-[#431407] to-[#0F2347]', accent: '#F59E0B', kind: 'food' },
  'food-dhokla': { bg: 'from-[#713F12] to-[#0F2347]', accent: '#FDE047', kind: 'food' },
  'food-litti': { bg: 'from-[#3F2E21] to-[#0F2347]', accent: '#FB923C', kind: 'food' },
  'food-rogan': { bg: 'from-[#7F1D1D] to-[#0F2347]', accent: '#FCA5A5', kind: 'food' },
  'food-mishti': { bg: 'from-[#7C2D12] to-[#1E293B]', accent: '#FDBA74', kind: 'food' },
  'state-rajasthan': { bg: 'from-[#9A3412] to-[#0F2347]', accent: '#FDBA74', kind: 'state' },
  'state-kerala': { bg: 'from-[#064E3B] to-[#0F2347]', accent: '#6EE7B7', kind: 'state' },
  'state-assam': { bg: 'from-[#14532D] to-[#0F2347]', accent: '#FDE68A', kind: 'state' },
  'state-gujarat': { bg: 'from-[#1E3A8A] to-[#0F2347]', accent: '#FDBA74', kind: 'state' },
  'state-maharashtra': { bg: 'from-[#312E81] to-[#0F2347]', accent: '#F59E0B', kind: 'state' },
  'state-himachal': { bg: 'from-[#0C4A6E] to-[#0F2347]', accent: '#BAE6FD', kind: 'state' },
  'gk-constitution': { bg: 'from-[#0F2347] to-[#1E3A8A]', accent: '#F59E0B', kind: 'gk' },
  'gk-space': { bg: 'from-[#091730] to-[#1E293B]', accent: '#FDBA74', kind: 'gk' },
  'gk-rivers': { bg: 'from-[#0F2347] to-[#0E7490]', accent: '#E0F2FE', kind: 'gk' },
  'gk-dance': { bg: 'from-[#581C87] to-[#0F2347]', accent: '#FDBA74', kind: 'gk' },
  'gk-awards': { bg: 'from-[#0F2347] to-[#78350F]', accent: '#FDE68A', kind: 'gk' },
  'gk-heritage': { bg: 'from-[#7C2D12] to-[#0F2347]', accent: '#FDBA74', kind: 'gk' },
};

function MotifArtwork({ kind, accent }: { kind: 'landmark' | 'state' | 'food' | 'gk'; accent: string }) {
  if (kind === 'landmark') {
    return (
      <svg viewBox="0 0 240 140" className="w-40 h-24 opacity-90" fill="none" aria-hidden="true">
        <path
          d="M24 122H216M44 122V68C44 48 64 36 80 36C96 36 116 48 116 68V122M124 122V68C124 48 144 36 160 36C176 36 196 48 196 68V122"
          stroke={accent}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M90 122V86C90 70 104 58 120 48C136 58 150 70 150 86V122"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="120" cy="24" r="6" stroke={accent} strokeWidth="2" />
      </svg>
    );
  }
  if (kind === 'state') {
    return (
      <svg viewBox="0 0 240 140" className="w-40 h-24 opacity-90" fill="none" aria-hidden="true">
        <circle cx="120" cy="70" r="46" stroke={accent} strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="120" cy="70" r="28" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.65" />
        <path d="M120 18V122M68 70H172" stroke={accent} strokeWidth="1.4" strokeOpacity="0.7" />
        <circle cx="120" cy="70" r="5" fill={accent} />
      </svg>
    );
  }
  if (kind === 'food') {
    return (
      <svg viewBox="0 0 240 140" className="w-40 h-24 opacity-90" fill="none" aria-hidden="true">
        <circle cx="120" cy="70" r="44" stroke={accent} strokeWidth="2" />
        <circle cx="120" cy="70" r="32" stroke="#FFFFFF" strokeWidth="1.4" strokeDasharray="3 3" />
        <circle cx="102" cy="60" r="8" stroke={accent} strokeWidth="1.8" />
        <circle cx="136" cy="60" r="8" stroke={accent} strokeWidth="1.8" />
        <circle cx="120" cy="86" r="10" stroke="#FFFFFF" strokeWidth="1.8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 240 140" className="w-40 h-24 opacity-90" fill="none" aria-hidden="true">
      <rect x="64" y="28" width="112" height="84" rx="8" stroke={accent} strokeWidth="2" />
      <path d="M84 52H156M84 70H156M84 88H132" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      <circle cx="154" cy="88" r="6" fill={accent} />
    </svg>
  );
}

export function HeritageVisual({
  image,
  alt,
  motif,
  caption,
  className = '',
  aspectClass = 'aspect-[4/3]',
  priority = false,
}: HeritageVisualProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [image]);

  const style = MOTIF_STYLES[motif] ?? MOTIF_STYLES['india-heritage'];

  const KindIcon =
    style.kind === 'landmark'
      ? Landmark
      : style.kind === 'state'
        ? MapPin
        : style.kind === 'food'
          ? Utensils
          : style.kind === 'gk'
            ? BookOpen
            : Compass;

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${style.bg} ${aspectClass} ${className}`}
    >
      {image && !imgError ? (
        <img
          src={image}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-white"
          role="img"
          aria-label={alt}
        >
          <MotifArtwork kind={style.kind} accent={style.accent} />
          {caption ? (
            <div className="mt-3 flex items-center gap-2 text-xs font-medium tracking-wide text-white/90">
              <KindIcon className="h-3.5 w-3.5 shrink-0" style={{ color: style.accent }} />
              <span>{caption}</span>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
