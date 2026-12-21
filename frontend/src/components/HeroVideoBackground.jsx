import { useEffect, useRef } from 'react';

/**
 * Full-bleed animated hero video-style background:
 * Combines a Ken-Burns motion photographic layer with a live 60fps HTML5 Canvas
 * rendering flowing electrical energy lines, glowing nodes, and ambient sparks.
 */
export default function HeroVideoBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let nodes = [];
    let pulses = [];

    function resize() {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect?.width || window.innerWidth));
      height = Math.max(420, Math.floor(rect?.height || 680));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 26 : 48;
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.55,
        r: Math.random() * 2.2 + 1.1,
        orange: Math.random() < 0.38,
      }));

      pulses = Array.from({ length: width < 768 ? 4 : 7 }, (_, i) => ({
        y: ((i + 1) / (width < 768 ? 5 : 8)) * height,
        x: Math.random() * width,
        speed: 1.4 + Math.random() * 1.8,
        length: 90 + Math.random() * 130,
      }));
    }

    function drawFrame(time) {
      ctx.clearRect(0, 0, width, height);

      // Subtle animated ambient energy glow
      const glowX = width * 0.72 + Math.sin(time * 0.0005) * 60;
      const glowY = height * 0.35 + Math.cos(time * 0.0004) * 40;
      const radial = ctx.createRadialGradient(glowX, glowY, 10, glowX, glowY, width * 0.45);
      radial.addColorStop(0, 'rgba(255, 94, 20, 0.20)');
      radial.addColorStop(0.5, 'rgba(255, 126, 61, 0.06)');
      radial.addColorStop(1, 'rgba(7, 25, 54, 0)');
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, width, height);

      // Horizontal power-line energy pulses
      for (const p of pulses) {
        p.x += p.speed;
        if (p.x - p.length > width) {
          p.x = -p.length;
        }
        const grad = ctx.createLinearGradient(p.x - p.length, p.y, p.x, p.y);
        grad.addColorStop(0, 'rgba(255, 94, 20, 0)');
        grad.addColorStop(0.7, 'rgba(255, 126, 61, 0.35)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0.75)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(p.x - p.length, p.y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }

      // Connected electrical network nodes
      const maxDist = width < 768 ? 110 : 145;
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.22;
            ctx.strokeStyle =
              a.orange || b.orange
                ? `rgba(255, 126, 61, ${alpha})`
                : `rgba(148, 197, 255, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = a.orange ? 'rgba(255, 126, 61, 0.85)' : 'rgba(255, 255, 255, 0.55)';
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    }

    resize();
    drawFrame(0);
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="hero-video-layer" aria-hidden="true">
      <div className="hero-kenburns-photo" />
      <canvas ref={canvasRef} className="hero-motion-canvas" />
      <div className="hero-video-vignette" />
    </div>
  );
}
