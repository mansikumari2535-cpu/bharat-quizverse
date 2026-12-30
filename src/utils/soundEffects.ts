type SoundListener = () => void;
const listeners = new Set<SoundListener>();

let cachedCtx: AudioContext | null = null;
let lastClickAt = 0;

export const STREAK_MILESTONES = [3, 5, 7, 10, 14, 21, 30, 50, 100] as const;

export function isStreakMilestoneCount(streakCount: number): boolean {
  if (!Number.isFinite(streakCount) || streakCount < 3) return false;
  return (STREAK_MILESTONES as readonly number[]).includes(Math.round(streakCount));
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!cachedCtx) {
    try {
      cachedCtx = new AudioCtx();
    } catch {
      return null;
    }
  }
  if (cachedCtx.state === 'suspended') {
    void cachedCtx.resume().catch(() => {
      // Ignore autoplay resume errors until user gesture
    });
  }
  return cachedCtx;
}

export function loadSoundEnabled(): boolean {
  return true;
}

export function setSoundEnabled(_enabled: boolean): void {
  // Sound mute toggle removed by request; sound effects remain always enabled.
  for (const listener of listeners) {
    listener();
  }
}

export function subscribeToSoundPref(listener: SoundListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function playTone(
  ctx: AudioContext,
  options: {
    freq: number;
    endFreq?: number;
    duration: number;
    delay?: number;
    gain: number;
    type?: OscillatorType;
  },
): void {
  const start = ctx.currentTime + (options.delay ?? 0);
  const stop = start + options.duration;

  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const amp = ctx.createGain();

  osc.type = options.type ?? 'sine';
  osc.frequency.setValueAtTime(options.freq, start);
  if (options.endFreq && options.endFreq !== options.freq) {
    osc.frequency.exponentialRampToValueAtTime(options.endFreq, stop);
  }

  // Gentle low-pass filtering keeps synthesized chimes warm and subtle
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(2400, start);

  amp.gain.setValueAtTime(0.0001, start);
  amp.gain.linearRampToValueAtTime(options.gain, start + Math.min(0.014, options.duration * 0.25));
  amp.gain.exponentialRampToValueAtTime(0.0001, stop);

  osc.connect(filter);
  filter.connect(amp);
  amp.connect(ctx.destination);
  osc.start(start);
  osc.stop(stop + 0.02);
}

function canPlay(): AudioContext | null {
  if (!loadSoundEnabled()) return null;
  return getAudioContext();
}

/** Subtle crisp tactile tap for buttons and navigation links */
export function playClickSound(): void {
  const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
  if (now - lastClickAt < 45) return;
  lastClickAt = now;

  const ctx = canPlay();
  if (!ctx) return;
  playTone(ctx, { freq: 520, endFreq: 310, duration: 0.048, gain: 0.042, type: 'sine' });
}

/** Gentle rising chime when opening a dropdown, mobile menu, or chat drawer */
export function playMenuOpenSound(): void {
  const ctx = canPlay();
  if (!ctx) return;
  playTone(ctx, { freq: 440, endFreq: 640, duration: 0.095, gain: 0.045, type: 'sine' });
  playTone(ctx, { freq: 659.25, duration: 0.11, delay: 0.04, gain: 0.032, type: 'triangle' });
}

/** Soft descending pop when closing a menu or drawer */
export function playMenuCloseSound(): void {
  const ctx = canPlay();
  if (!ctx) return;
  playTone(ctx, { freq: 500, endFreq: 310, duration: 0.08, gain: 0.038, type: 'sine' });
}

/** Airy two-note harp chime when opening a new page */
export function playPageSwitchSound(): void {
  const ctx = canPlay();
  if (!ctx) return;
  playTone(ctx, { freq: 523.25, duration: 0.12, gain: 0.032, type: 'sine' });
  playTone(ctx, { freq: 783.99, duration: 0.16, delay: 0.05, gain: 0.026, type: 'sine' });
}

/** Light bubble pop when sending a message in Bharat WebBot */
export function playSendMessageSound(): void {
  const ctx = canPlay();
  if (!ctx) return;
  playTone(ctx, { freq: 420, endFreq: 720, duration: 0.085, gain: 0.045, type: 'sine' });
}

/** Subtle ascending chime when answering a quiz question correctly */
export function playCorrectSound(comboCount = 1): void {
  const ctx = canPlay();
  if (!ctx) return;
  const shift = comboCount > 1 ? Math.min(comboCount - 1, 3) * 0.035 : 0;
  const mult = 1 + shift;
  playTone(ctx, { freq: 523.25 * mult, duration: 0.12, gain: 0.052, type: 'sine' });
  playTone(ctx, { freq: 659.25 * mult, duration: 0.14, delay: 0.065, gain: 0.055, type: 'sine' });
  playTone(ctx, {
    freq: 783.99 * mult,
    duration: 0.24,
    delay: 0.13,
    gain: 0.058,
    type: 'triangle',
  });
}

/** Subtle sparkling ascending bell flourish for quiz & daily streak milestones */
export function playStreakMilestoneSound(): void {
  const ctx = canPlay();
  if (!ctx) return;
  const notes = [587.33, 739.99, 880, 1174.66];
  notes.forEach((freq, idx) => {
    playTone(ctx, {
      freq,
      duration: idx === notes.length - 1 ? 0.38 : 0.15,
      delay: idx * 0.068,
      gain: idx === notes.length - 1 ? 0.062 : 0.048,
      type: idx === notes.length - 1 ? 'sine' : 'triangle',
    });
  });
}

/** Soft muted descending tone when answering a quiz question incorrectly */
export function playWrongSound(): void {
  const ctx = canPlay();
  if (!ctx) return;
  playTone(ctx, { freq: 280, endFreq: 215, duration: 0.14, gain: 0.048, type: 'triangle' });
  playTone(ctx, { freq: 205, endFreq: 165, duration: 0.17, delay: 0.095, gain: 0.042, type: 'sine' });
}

/** Festive ascending arpeggio fanfare when completing a quiz */
export function playVictorySound(): void {
  const ctx = canPlay();
  if (!ctx) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, idx) => {
    playTone(ctx, {
      freq,
      duration: idx === notes.length - 1 ? 0.36 : 0.16,
      delay: idx * 0.08,
      gain: 0.056,
      type: idx === notes.length - 1 ? 'sine' : 'triangle',
    });
  });
}

/** Warm temple-bell chime + bright rising sparkle when claiming daily check-in reward */
export function playCheckInSound(): void {
  const ctx = canPlay();
  if (!ctx) return;
  playTone(ctx, { freq: 587.33, duration: 0.2, gain: 0.055, type: 'triangle' });
  playTone(ctx, { freq: 880, duration: 0.25, delay: 0.075, gain: 0.052, type: 'sine' });
  playTone(ctx, { freq: 1174.66, duration: 0.32, delay: 0.15, gain: 0.05, type: 'sine' });
}

/** Radiant celebratory fanfare when an interactive badge unlock popup appears */
export function playBadgeUnlockSound(): void {
  const ctx = canPlay();
  if (!ctx) return;
  const chord = [523.25, 659.25, 783.99, 987.77, 1318.51];
  chord.forEach((freq, idx) => {
    playTone(ctx, {
      freq,
      duration: idx >= 3 ? 0.42 : 0.18,
      delay: idx * 0.068,
      gain: idx === chord.length - 1 ? 0.06 : 0.048,
      type: idx % 2 === 0 ? 'triangle' : 'sine',
    });
  });
}
