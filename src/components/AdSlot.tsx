import { UI_COPY, t } from '../data/translations';
import type { Lang } from '../types/bharat';

interface AdSlotProps {
  lang: Lang;
  variant?: 'leaderboard' | 'rectangle';
  slotName: string;
}

/**
 * Clean, AdSense-ready responsive advertisement container.
 * Uses transparent labelling and reserved height to avoid cumulative layout shift (CLS).
 * No fake ads or invented publisher IDs are rendered.
 */
export function AdSlot({ lang, variant = 'leaderboard', slotName }: AdSlotProps) {
  const heightClass = variant === 'leaderboard' ? 'min-h-[96px]' : 'min-h-[250px]';
  const note =
    variant === 'leaderboard' ? UI_COPY.ads.slotNoteLeaderboard : UI_COPY.ads.slotNoteRectangle;

  return (
    <aside
      aria-label={`${t(UI_COPY.ads.label, lang)} — ${slotName}`}
      data-ad-slot={slotName}
      className="my-8"
    >
      <div className="mx-auto w-full rounded-lg border border-dashed border-slate-300 bg-[#FAFAF8] px-4 py-3 text-center">
        <div className="text-[11px] font-semibold tracking-wide text-slate-500">
          {t(UI_COPY.ads.label, lang)}
        </div>
        <div className={`flex flex-col items-center justify-center ${heightClass}`}>
          <p className="text-xs text-slate-500">{t(note, lang)}</p>
        </div>
      </div>
    </aside>
  );
}
