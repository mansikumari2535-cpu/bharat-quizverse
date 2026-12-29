const SOUND_PREF_KEY = 'bharat_sound_enabled_v1';

type SoundListener = () => void;
const listeners = new Set<SoundListener>();

let cachedCtx: AudioContext | null = null;
let lastClickAt = 0;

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
  if (typeof window === 'undefined') return true;
  try {
    const raw = window.localStorage.getItem(SOUND_PREF_KEY);
    if (raw === null) return true;
    return raw === 'true';
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SOUND_PREF_KEY, String(enabled));
  } catch {
    // Ignore storage quota errors
  }
  for (const listener of listeners) {
    listener();
  }
  if (enabled) {
    playClickSound();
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
  const amp = ctx.createGain();
  osc.type = options.type ?? 'sine';
  osc.frequency.setValueAtTime(options.freq, start);
  if (options.endFreq && options.endFreq !== options.freq) {
    osc.frequency.exponentialRampToValueAtTime(options.endFreq, stop);
  }

  amp.gain.setValueAtTime(0.0001, start);
  amp.gain.linearRampToValueAtTime(options.gain, start + Math.min(0.015, options.duration * 0.25));
  amp.gain.exponentialRampToValueAtTime(0.0001, stop);

  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start(start);
  osc.stop(stop + 0.02);
}

function canPlay(): AudioContext | null {
  if (!loadSoundEnabled()) return null;
  return getAudioContext();
}

/** Crisp tactile marimba-like click/tap for buttons & links */
export function playClickSound(): void {
  const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
  if (now - lastClickAt < 45) return;
  lastClickAt = now;

  const ctx = canPlay();
  if (!ctx) return;
  playTone(ctx, { freq: 560, endFreq: 340, duration: 0.065, gain: 0.075, type: 'triangle' });
}

/** Gentle rising chime when opening a dropdown, mobile menu, or chat drawer */
export function playMenuOpenSound(): void {
  const ctx = canPlay();
  if (!ctx) return;
  playTone(ctx, { freq: 440, endFreq: 660, duration: 0.11, gain: 0.07, type: 'sine' });
  playTone(ctx, { freq: 659.25, duration: 0.12, delay: 0.045, gain: 0.045, type: 'triangle' });
}

/** Soft descending pop when closing a menu or drawer */
export function playMenuCloseSound(): void {
  const ctx = canPlay();
  if (!ctx) return;
  playTone(ctx, { freq: 520, endFreq: 320, duration: 0.09, gain: 0.055, type: 'sine' });
}

/** Airy two-note harp chime when opening a new page */
export function playPageSwitchSound(): void {
  const ctx = canPlay();
  if (!ctx) return;
  playTone(ctx, { freq: 523.25, duration: 0.14, gain: 0.05, type: 'sine' });
  playTone(ctx, { freq: 783.99, duration: 0.19, delay: 0.055, gain: 0.04, type: 'triangle' });
}

/** Light bubble pop when sending a message in Bharat WebBot */
export function playSendMessageSound(): void {
  const ctx = canPlay();
  if (!ctx) return;
  playTone(ctx, { freq: 420, endFreq: 760, duration: 0.095, gain: 0.065, type: 'sine' });
}

/** Bright ascending triad (Sa-Ga-Pa) when answering a quiz question correctly */
export function playCorrectSound(): void {
  const ctx = canPlay();
  if (!ctx) return;
  playTone(ctx, { freq: 523.25, duration: 0.14, gain: 0.085, type: 'triangle' });
  playTone(ctx, { freq: 659.25, duration: 0.16, delay: 0.075, gain: 0.085, type: 'triangle' });
  playTone(ctx, { freq: 783.99, duration: 0.28, delay: 0.15, gain: 0.09, type: 'sine' });
}

/** Soft muted descending tone when answering a quiz question incorrectly */
export function playWrongSound(): void {
  const ctx = canPlay();
  if (!ctx) return;
  playTone(ctx, { freq: 290, endFreq: 220, duration: 0.16, gain: 0.075, type: 'triangle' });
  playTone(ctx, { freq: 210, endFreq: 165, duration: 0.2, delay: 0.11, gain: 0.065, type: 'sine' });
}

/** Festive ascending arpeggio fanfare when completing a quiz or unlocking badges */
export function playVictorySound(): void {
  const ctx = canPlay();
  if (!ctx) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, idx) => {
    playTone(ctx, {
      freq,
      duration: idx === notes.length - 1 ? 0.42 : 0.18,
      delay: idx * 0.085,
      gain: 0.085,
      type: idx === notes.length - 1 ? 'sine' : 'triangle',
    });
  });
}

/** Warm temple-bell chime + bright rising sparkle when claiming daily check-in reward */
export function playCheckInSound(): void {
  const ctx = canPlay();
  if (!ctx) return;
  playTone(ctx, { freq: 587.33, duration: 0.22, gain: 0.08, type: 'triangle' });
  playTone(ctx, { freq: 880, duration: 0.28, delay: 0.08, gain: 0.075, type: 'sine' });
  playTone(ctx, { freq: 1174.66, duration: 0.36, delay: 0.16, gain: 0.07, type: 'sine' });
}

/** Radiant celebratory fanfare when an interactive badge unlock popup appears */
export function playBadgeUnlockSound(): void {
  const ctx = canPlay();
  if (!ctx) return;
  const chord = [523.25, 659.25, 783.99, 987.77, 1318.51];
  chord.forEach((freq, idx) => {
    playTone(ctx, {
      freq,
      duration: idx >= 3 ? 0.48 : 0.2,
      delay: idx * 0.07,
      gain: idx === chord.length - 1 ? 0.09 : 0.07,
      type: idx % 2 === 0 ? 'triangle' : 'sine',
    });
  });
}
