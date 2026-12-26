import { useEffect, useRef } from 'react';

/**
 * Lightweight cyber particle-net canvas + ambient gradient backdrop.
 * Replaces external Three.js/Vanta bundles and respects `prefers-reduced-motion`.
 */
export default function CyberBackdrop() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let animationId = null;
    let width = 0;
    let height = 0;
    let particles = [];

    const createParticles = (w, h) => {
      const count = Math.min(48, Math.max(18, Math.floor((w * h) / 36000)));
      return Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.38,
        vy: (Math.random() - 0.5) * 0.38,
        radius: 1.4 + (idx % 3) * 0.5,
        color: idx % 3 === 0 ? 'rgba(167, 139, 250, 0.55)' : 'rgba(34, 211, 238, 0.55)',
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
    };

    const drawFrame = (animate) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (animate) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const other = particles[j];
          const dx = p.x - other.x;
          const dy = p.y - other.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140) {
            const alpha = (1 - dist / 140) * 0.16;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(34, 211, 238, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
    };

    const start = () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }

      if (motionQuery.matches) {
        drawFrame(false);
        return;
      }

      const tick = () => {
        drawFrame(true);
        animationId = requestAnimationFrame(tick);
      };
      animationId = requestAnimationFrame(tick);
    };

    resize();
    start();

    window.addEventListener('resize', resize);
    const handleMotionChange = () => start();
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 18% 22%, rgba(34, 211, 238, 0.12), transparent 36%), radial-gradient(circle at 82% 72%, rgba(167, 139, 250, 0.12), transparent 38%)',
        }}
      />
      <div className="cyber-grid-overlay absolute inset-0" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
