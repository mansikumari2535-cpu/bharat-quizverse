/**
 * Lightweight, high-performance festive celebratory petal & confetti burst.
 * Emits vibrant marigold petals, golden sparks, and festive jewel-toned confetti.
 * Completely zero-dependency and respects prefers-reduced-motion.
 */

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  color: string;
  type: 'petal' | 'spark' | 'disc';
  opacity: number;
}

const FESTIVE_PALETTE = [
  '#F59E0B', // Marigold Yellow
  '#F97316', // Deep Saffron
  '#E11D48', // Kumkum Ruby
  '#059669', // Auspicious Green
  '#FDE047', // Golden Shimmer
  '#7C3AED', // Royal Indigo
  '#EA580C', // Kesariya
];

export function triggerFestiveCelebration(originX = 0.5, originY = 0.4, count = 55) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  // Check prefers-reduced-motion
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) {
    return;
  }

  const canvas = document.createElement('canvas');
  canvas.id = 'festive-celebration-canvas';
  canvas.style.position = 'fixed';
  canvas.style.inset = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '99999';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    canvas.remove();
    return;
  }

  const context = ctx;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const handleResize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };
  window.addEventListener('resize', handleResize);

  const startX = width * originX;
  const startY = height * originY;

  const particles: Particle[] = [];
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 3 + Math.random() * 8;
    const type: Particle['type'] =
      Math.random() > 0.4 ? 'petal' : Math.random() > 0.5 ? 'spark' : 'disc';

    particles.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 2,
      vy: Math.sin(angle) * speed - 3.5, // gentle upward burst
      size: type === 'petal' ? 8 + Math.random() * 8 : 4 + Math.random() * 5,
      rotation: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 8,
      color: FESTIVE_PALETTE[Math.floor(Math.random() * FESTIVE_PALETTE.length)],
      type,
      opacity: 1,
    });
  }

  const startTime = performance.now();
  const DURATION = 2600; // ms

  function animate(now: number) {
    const elapsed = now - startTime;
    if (elapsed > DURATION) {
      window.removeEventListener('resize', handleResize);
      canvas.remove();
      return;
    }

    context.clearRect(0, 0, width, height);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.18; // gentle gravity
      p.vx *= 0.985; // air resistance
      p.rotation += p.vRot;

      const progress = elapsed / DURATION;
      p.opacity = Math.max(0, 1 - progress * 1.2);

      context.save();
      context.translate(p.x, p.y);
      context.rotate((p.rotation * Math.PI) / 180);
      context.globalAlpha = p.opacity;
      context.fillStyle = p.color;

      if (p.type === 'petal') {
        // Draw organic teardrop/oval marigold petal
        context.beginPath();
        context.ellipse(0, 0, p.size * 0.55, p.size, 0, 0, Math.PI * 2);
        context.fill();
      } else if (p.type === 'spark') {
        // 4-pointed golden sparkle
        context.beginPath();
        const s = p.size;
        context.moveTo(0, -s);
        context.quadraticCurveTo(0, 0, s, 0);
        context.quadraticCurveTo(0, 0, 0, s);
        context.quadraticCurveTo(0, 0, -s, 0);
        context.quadraticCurveTo(0, 0, 0, -s);
        context.fill();
      } else {
        // Diamond confetti
        context.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      }

      context.restore();
    }

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
}
