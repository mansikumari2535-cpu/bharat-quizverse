import type { Lang } from '../types/bharat.ts';
import {
  buildAvatarDataUrl,
  buildAvatarSvgString,
  describeAvatarValue,
  isCustomAvatarCode,
} from './avatarStudio.ts';

export const AVATAR_STUDIO_OPEN_EVENT = 'bharat-avatar-studio-open';

export interface OpenAvatarStudioPayload {
  initialTab?: 'gallery' | 'custom';
  initialAvatar?: string;
  onSelect?: (avatarValue: string) => void;
}

export function openAvatarStudio(payload?: OpenAvatarStudioPayload): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent<OpenAvatarStudioPayload>(AVATAR_STUDIO_OPEN_EVENT, {
      detail: payload ?? {},
    }),
  );
}

export function subscribeToAvatarStudioOpen(
  handler: (payload: OpenAvatarStudioPayload) => void,
): () => void {
  if (typeof window === 'undefined') return () => {};
  const listener = (event: Event) => {
    const custom = event as CustomEvent<OpenAvatarStudioPayload>;
    handler(custom.detail ?? {});
  };
  window.addEventListener(AVATAR_STUDIO_OPEN_EVENT, listener);
  return () => window.removeEventListener(AVATAR_STUDIO_OPEN_EVENT, listener);
}

export function buildAvatarShareUrl(avatarValue: string, origin?: string): string {
  const baseOrigin =
    origin ??
    (typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : 'https://bharat-quizverse.vercel.app');
  const params = new URLSearchParams();
  params.set('avatar', avatarValue.trim());
  return `${baseOrigin}/?${params.toString()}`;
}

export function parseSharedAvatarFromSearch(search: string): string | null {
  try {
    const params = new URLSearchParams(search);
    const val = params.get('avatar')?.trim();
    if (!val) return null;
    if (isCustomAvatarCode(val)) return val;
    return null;
  } catch {
    return null;
  }
}

export function sanitizeAvatarFilename(avatarValue: string): string {
  const safe = avatarValue
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase();
  return `bharat-quizverse-avatar-${safe || 'custom'}`;
}

/**
 * Renders an avatar SVG directly into an offscreen 512x512 HTMLCanvasElement
 * and returns a crisp high-resolution PNG Blob.
 */
export async function renderAvatarToPngBlob(
  avatarValue: string,
  size = 512,
): Promise<Blob> {
  if (typeof document === 'undefined' || typeof Image === 'undefined') {
    throw new Error('Canvas export is only available in browser environments.');
  }
  const dataUrl = buildAvatarDataUrl(avatarValue, size);

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Could not render SVG avatar into image buffer.'));
    el.src = dataUrl;
  });

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('2D Canvas context unavailable.');
  }
  ctx.clearRect(0, 0, size, size);
  ctx.drawImage(img, 0, 0, size, size);

  return await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error('Could not encode PNG blob.'));
        }
      },
      'image/png',
      1.0,
    );
  });
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = 'noopener';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export async function downloadAvatarPng(avatarValue: string, size = 512): Promise<string> {
  const blob = await renderAvatarToPngBlob(avatarValue, size);
  const filename = `${sanitizeAvatarFilename(avatarValue)}.png`;
  triggerBlobDownload(blob, filename);
  return filename;
}

export function downloadAvatarSvg(avatarValue: string, size = 512): string {
  const svg = buildAvatarSvgString(avatarValue, size);
  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const filename = `${sanitizeAvatarFilename(avatarValue)}.svg`;
  triggerBlobDownload(blob, filename);
  return filename;
}

export type AvatarShareOutcome = 'shared-file' | 'shared-link' | 'copied-link' | 'unsupported';

export async function shareCustomAvatar(options: {
  avatarValue: string;
  playerName?: string;
  lang: Lang;
}): Promise<{ outcome: AvatarShareOutcome; shareUrl: string }> {
  const { avatarValue, playerName, lang } = options;
  const shareUrl = buildAvatarShareUrl(avatarValue);
  const avatarLabel = describeAvatarValue(avatarValue, lang);
  const title =
    lang === 'hi'
      ? `${playerName ? `${playerName} का ` : ''}भारत क्विज़वर्स अवतार`
      : `${playerName ? `${playerName}'s ` : ''}Bharat QuizVerse Avatar`;
  const text =
    lang === 'hi'
      ? `मेरा कस्टम भारत क्विज़वर्स अवतार (${avatarLabel}) देखें और अपना अवतार बनाएं!`
      : `Check out my custom Bharat QuizVerse avatar (${avatarLabel}) — remix or create yours!`;

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      const pngBlob = await renderAvatarToPngBlob(avatarValue, 512);
      const file = new File([pngBlob], `${sanitizeAvatarFilename(avatarValue)}.png`, {
        type: 'image/png',
      });
      if (
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [file] })
      ) {
        await navigator.share({
          title,
          text,
          url: shareUrl,
          files: [file],
        });
        return { outcome: 'shared-file', shareUrl };
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw err;
      }
      // Fall through to link-only Web Share API
    }

    try {
      await navigator.share({ title, text, url: shareUrl });
      return { outcome: 'shared-link', shareUrl };
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw err;
      }
    }
  }

  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(`${text}\n${shareUrl}`);
      return { outcome: 'copied-link', shareUrl };
    } catch {
      // Fall through
    }
  }

  return { outcome: 'unsupported', shareUrl };
}
