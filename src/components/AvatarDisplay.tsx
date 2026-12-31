import { useMemo } from 'react';
import { buildAvatarDataUrl, isCustomAvatarCode } from '../utils/avatarStudio';

interface AvatarDisplayProps {
  avatar: string | undefined;
  size?: number;
  alt?: string;
  className?: string;
}

/**
 * Renders any avatar cleanly across leaderboards, podium cards, and profiles:
 * - `av1:...` tokens render crisp vector portraits via SVG data URI
 * - Legacy emojis (`🦚`, `🪔`, etc.) render inside a matched warm heritage emblem
 */
export function AvatarDisplay({
  avatar,
  size = 40,
  alt = 'Player avatar',
  className = '',
}: AvatarDisplayProps) {
  const safeVal = (avatar || '🦚').trim() || '🦚';
  const isCustom = isCustomAvatarCode(safeVal);

  const dataUrl = useMemo(() => {
    if (!isCustom) return '';
    return buildAvatarDataUrl(safeVal, Math.max(64, size * 2));
  }, [isCustom, safeVal, size]);

  if (isCustom) {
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
      {safeVal}
    </span>
  );
}
