import { useEffect, useRef } from 'react';

/**
 * Lightweight, non-blocking festive overlay:
 * - christmas: soft falling snowflakes
 * - newyear: rising/floating golden celebration sparkles & confetti
 * - christmas_newyear: snowflakes + golden New Year sparkles
 */
export default function FestiveOverlay({ themeConfig }) {
  const canvasRef = useRef(null);
  const active =
    themeConfig.enabled &&
    themeConfig.showEffects &&
    themeConfig.activeTheme !== 'default';

  useEffect(() => {
    if (!active) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const mode = themeConfig.activeTheme;
    let rafId = 0;
    let w = window.innerWidth;
    let h = window.innerHeight;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const count = w < 768 ? 28 : 48;
    const particles = Array.from({ length: count }, (_, idx) => {
      const isSparkle =
        mode === 'newyear' || (mode === 'christmas_newyear' && idx % 3 === 0);
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: isSparkle ? Math.random() * 2.4 + 1.2 : Math.random() * 2.6 + 1.2,
        vy: isSparkle ? Math.random() * 0.65 + 0.35 : Math.random() * 0.9 + 0.4,
        vx: (Math.random() - 0.5) * 0.45,
        phase: Math.random() * Math.PI * 2,
        isSparkle,
        color: isSparkle
          ? idx % 2 === 0
            ? '245, 196, 81'
            : '255, 224, 130'
          : '255, 255, 255',
      };
    });

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        p.y += p.vy;
        p.x += p.vx + Math.sin(t * 0.001 + p.phase) * 0.3;

        if (p.y > h + 10) {
          p.y = -10;
          p.x = Math.random() * w;
        }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;

        const twinkle = p.isSparkle
          ? 0.4 + 0.55 * Math.abs(Math.sin(t * 0.003 + p.phase))
          : 0.65;

        ctx.fillStyle = `rgba(${p.color}, ${twinkle})`;
        ctx.beginPath();
        if (p.isSparkle) {
          // 4-point star sparkle
          const s = p.r * 1.9;
          ctx.moveTo(p.x, p.y - s);
          ctx.lineTo(p.x + s * 0.32, p.y - s * 0.32);
          ctx.lineTo(p.x + s, p.y);
          ctx.lineTo(p.x + s * 0.32, p.y + s * 0.32);
          ctx.lineTo(p.x, p.y + s);
          ctx.lineTo(p.x - s * 0.32, p.y + s * 0.32);
          ctx.lineTo(p.x - s, p.y);
          ctx.lineTo(p.x - s * 0.32, p.y - s * 0.32);
          ctx.closePath();
        } else {
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        }
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [active, themeConfig.activeTheme]);

  if (!active) return null;

  return <canvas ref={canvasRef} className="festive-overlay-canvas" aria-hidden="true" />;
}
