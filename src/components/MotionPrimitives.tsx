import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'motion/react';
import { playClickSound, playPageSwitchSound } from '../utils/soundEffects';

interface MotionPageTransitionProps {
  pageKey: string;
  children: ReactNode;
}

export function MotionPageTransition({ pageKey, children }: MotionPageTransitionProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <>{children}</>;
  }

  return (
    <AnimatePresence mode="wait" initial={true}>
      <motion.div
        key={pageKey}
        initial={{ opacity: 0, y: 18, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -12, scale: 0.994 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

interface RouteProgressBarProps {
  routeKey: string;
}

export function RouteProgressBar({ routeKey }: RouteProgressBarProps) {
  const prefersReduced = useReducedMotion();
  const [pulseId, setPulseId] = useState(0);
  const [visible, setVisible] = useState(false);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
    } else {
      playPageSwitchSound();
    }
    if (prefersReduced) return;
    setPulseId((n) => n + 1);
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 620);
    return () => window.clearTimeout(timer);
  }, [routeKey, prefersReduced]);

  if (prefersReduced) return null;

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key={pulseId}
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-[#F97316] via-[#0D9488] to-[#DB2777] shadow-[0_0_12px_rgba(249,115,22,0.75)]"
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        />
      ) : null}
    </AnimatePresence>
  );
}

export function InitialWebPageSweep() {
  const prefersReduced = useReducedMotion();
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      setDone(true);
      return;
    }
    const timer = window.setTimeout(() => setDone(true), 780);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  if (prefersReduced || done) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[65] origin-top bg-gradient-to-b from-[#FFF7ED] via-[#FEF3C7]/70 to-transparent"
      initial={{ opacity: 0.9, scaleY: 1 }}
      animate={{ opacity: 0, scaleY: 0.12 }}
      transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}

interface ClickRippleItem {
  id: number;
  x: number;
  y: number;
}

export function GlobalButtonFeedback() {
  const prefersReduced = useReducedMotion();
  const [ripples, setRipples] = useState<ClickRippleItem[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let nextId = 1;

    const triggerInteractiveSound = (interactive: HTMLElement | null) => {
      if (!interactive) return;
      const soundMode = interactive.dataset.sound;
      if (soundMode !== 'none' && soundMode !== 'custom') {
        playClickSound();
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest(
        'button:not(:disabled), [role="button"], a[href]',
      ) as HTMLElement | null;
      if (!interactive) return;

      triggerInteractiveSound(interactive);

      if (prefersReduced) return;
      const id = nextId++;
      setRipples((prev) => [...prev.slice(-5), { id, x: e.clientX, y: e.clientY }]);

      window.setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, 560);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest(
        'button:not(:disabled), [role="button"], a[href]',
      ) as HTMLElement | null;
      triggerInteractiveSound(interactive);
    };

    document.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('keydown', handleKeyDown, { passive: true });
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [prefersReduced]);

  if (prefersReduced || ripples.length === 0) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80] overflow-hidden">
      {ripples.map((r) => (
        <span key={r.id} className="pointer-events-none">
          <span
            style={{ left: r.x, top: r.y }}
            className="animate-click-ripple fixed h-14 w-14 rounded-full bg-gradient-to-tr from-[#F97316]/35 via-[#0D9488]/30 to-[#EC4899]/35"
          />
          <span
            style={{ left: r.x, top: r.y }}
            className="animate-click-ring fixed h-12 w-12 rounded-full border-2 border-[#D96B12]/65"
          />
        </span>
      ))}
    </div>
  );
}

interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'none';
}

export function MotionReveal({
  children,
  className,
  delay = 0,
  direction = 'up',
}: MotionRevealProps) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const initialOffset =
    direction === 'up'
      ? { y: 20, x: 0 }
      : direction === 'left'
        ? { x: -20, y: 0 }
        : direction === 'right'
          ? { x: 20, y: 0 }
          : { x: 0, y: 0 };

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.44,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

const STAGGER_CONTAINER: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

const STAGGER_ITEM: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.38,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

interface MotionStaggerGridProps {
  children: ReactNode;
  className?: string;
}

export function MotionStaggerGrid({ children, className }: MotionStaggerGridProps) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={STAGGER_CONTAINER}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.06 }}
    >
      {children}
    </motion.div>
  );
}

interface MotionStaggerItemProps {
  children: ReactNode;
  className?: string;
}

export function MotionStaggerItem({ children, className }: MotionStaggerItemProps) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div className={className} variants={STAGGER_ITEM}>
      {children}
    </motion.div>
  );
}

interface AnimatedNumberProps {
  value: number;
  decimals?: number;
  suffix?: string;
  durationMs?: number;
}

export function AnimatedNumber({
  value,
  decimals = 0,
  suffix = '',
  durationMs = 650,
}: AnimatedNumberProps) {
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(value);

  useEffect(() => {
    if (prefersReduced) {
      setDisplayValue(value);
      return;
    }

    const startValue = 0;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startValue + (value - startValue) * eased;
      setDisplayValue(current);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(value);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value, durationMs, prefersReduced]);

  const formatted =
    decimals > 0 ? displayValue.toFixed(decimals) : String(Math.round(displayValue));

  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
}
