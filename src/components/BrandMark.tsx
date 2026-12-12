import { useId } from 'react';

export function BrandMark({ className = 'w-8 h-8' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const gradRing = `bqv-ring-${uid}`;
  const gradLotus = `bqv-lotus-${uid}`;

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={gradRing} x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F97316" />
          <stop offset="50%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#0D9488" />
        </linearGradient>
        <linearGradient id={gradLotus} x1="12" y1="22" x2="28" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#F97316" />
        </linearGradient>
      </defs>

      {/* Deep Navy Heritage Shield Medallion */}
      <circle cx="20" cy="20" r="18.5" fill="#0F2347" stroke={`url(#${gradRing})`} strokeWidth="2.5" />

      {/* Outer Chakra Dashed Aura */}
      <circle
        cx="20"
        cy="18"
        r="11.5"
        stroke="#FDE68A"
        strokeWidth="1.2"
        strokeDasharray="2.2 2.4"
        strokeOpacity="0.85"
      />

      {/* 8-Spoked Dharma Wisdom Wheel */}
      <circle cx="20" cy="18" r="8.2" stroke="#14B8A6" strokeWidth="1.6" />
      <path
        d="M20 9.8V26.2M11.8 18H28.2M14.2 12.2L25.8 23.8M25.8 12.2L14.2 23.8"
        stroke="#FBBF24"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="20" cy="18" r="2.6" fill="#F97316" stroke="#FFFFFF" strokeWidth="0.9" />

      {/* Sculpted Golden Lotus Knowledge Base */}
      <path
        d="M11.5 29.5C14.2 26.8 17 26.2 20 26.2C23 26.2 25.8 26.8 28.5 29.5C25.5 31.6 22.8 32.5 20 32.5C17.2 32.5 14.5 31.6 11.5 29.5Z"
        fill={`url(#${gradLotus})`}
      />
      <path
        d="M20 24.4C21.5 26.4 22.1 28.5 20 31.5C17.9 28.5 18.5 26.4 20 24.4Z"
        fill="#FEF3C7"
      />
    </svg>
  );
}
