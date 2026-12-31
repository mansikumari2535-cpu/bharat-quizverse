import { useEffect, useState } from 'react';

interface AvatarDisplayProps {
  avatar: string | undefined;
  size?: number;
  alt?: string;
  className?: string;
}

const AVATAR_URI_CACHE = new Map<string, string>();

/**
 * Renders any avatar cleanly across leaderboards, podium cards, and profiles:
 * - `av1:...` tokens lazy-load vector portrait generation via SVG data URI
 * - Legacy emojis (`🦚`, `🪔`, etc.) render instantly with zero extra JS weight
 */
export function AvatarDisplay({
  avatar,
  size = 40,
  alt = 'Player avatar',
  className = '',
}: AvatarDisplayProps) {
  const safeVal = (avatar || '🦚').trim() || '🦚';
  const isCustom = safeVal.startsWith('av1:');
  const cacheKey = isCustom ? `${safeVal}:${Math.max(64, size * 2)}` : '';
  const [dataUrl, setDataUrl] = useState<string>(() =>
    cacheKey ? (AVATAR_URI_CACHE.get(cacheKey) ?? '') : '',
  );

  useEffect(() => {
    if (!isCustom || !cacheKey) {
      setDataUrl('');
      return;
    }
    const existing = AVATAR_URI_CACHE.get(cacheKey);
    if (existing) {
      setDataUrl(existing);
      return;
    }
    let active = true;
    void import('../utils/avatarStudio').then((mod) => {
      const generated = mod.buildAvatarDataUrl(safeVal, Math.max(64, size * 2));
      AVATAR_URI_CACHE.set(cacheKey, generated);
      if (active) {
        setDataUrl(generated);
      }
    });
    return () => {
      active = false;
    };
  }, [isCustom, cacheKey, safeVal, size]);

  if (isCustom && dataUrl) {
    return (
      <img
        src={dataUrl}
        alt={alt}
        width={size}
        height={size}
        loading="lazy"
        decoding="async"
        className={`inline-block shrink-0 rounded-full object-cover shadow-xs ${className}`}
        style={{ width: size, height: size }}
      />
    );
  }

  const fontSize = Math.max(14, Math.round(size * 0.56));
  return (
    <span
      role="img"
      aria-label={alt}
      className={`inline-flex shrink-0 items-center justify-center rounded-full border border-amber-200/80 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 select-none ${className}`}
      style={{ width: size, height: size, fontSize }}
    >
      {isCustom ? '🎨' : safeVal}
    </span>
  );
}
