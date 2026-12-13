import { useEffect, useRef } from 'react';

export default function SpaceBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId = null;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: width / 2, y: height / 2, targetX: width / 2, targetY: height / 2 };

    // Pre-render soft blue glow sprite once to avoid extra arc+fill calls every frame
    const glowCanvas = document.createElement('canvas');
    glowCanvas.width = 24;
    glowCanvas.height = 24;
    const gCtx = glowCanvas.getContext('2d');
    if (gCtx) {
      const grad = gCtx.createRadialGradient(12, 12, 0, 12, 12, 12);
      grad.addColorStop(0, 'rgba(44, 103, 237, 0.35)');
      grad.addColorStop(1, 'rgba(44, 103, 237, 0)');
      gCtx.fillStyle = grad;
      gCtx.fillRect(0, 0, 24, 24);
    }

    const createStars = (w, h) => {
      const count = Math.min(140, Math.max(45, Math.floor((w * h) / 11000)));
      return Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        radius: Math.random() * 1.5 + 0.35,
        depth: Math.random() * 0.8 + 0.2,
        alpha: Math.random() * 0.65 + 0.25,
        twinkleSpeed: Math.random() * 0.03 + 0.01,
        twinklePhase: Math.random() * Math.PI * 2,
        isBlueTinted: Math.random() > 0.72,
      }));
    };

    let stars = createStars(width, height);
    const meteors = [];

    const spawnMeteor = () => {
      const startX = Math.random() * width * 0.8 + width * 0.1;
      const startY = Math.random() * height * 0.35;
      meteors.push({
        x: startX,
        y: startY,
        len: Math.random() * 90 + 70,
        speed: Math.random() * 6 + 7,
        angle: Math.PI / 4 + (Math.random() - 0.5) * 0.18,
        alpha: 1,
      });
    };

    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        stars = createStars(width, height);
      }, 150);
    };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let lastMeteorTime = performance.now();
    let lastFrameTime = 0;
    let isPaused = document.hidden;

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        ctx.globalAlpha = star.alpha;
        ctx.fillStyle = star.isBlueTinted ? '#6ea0ff' : '#f1f5f9';
        const size = star.radius * 2;
        ctx.fillRect(star.x, star.y, size, size);
      }
      ctx.globalAlpha = 1;
    };

    if (prefersReducedMotion) {
      drawStatic();
      return () => {
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('mousemove', handleMouseMove);
      };
    }

    const render = (time) => {
      if (isPaused) return;
      animationFrameId = requestAnimationFrame(render);

      // Cap at ~30fps when no meteor is active, ~60fps when meteors are flying
      const minInterval = meteors.length > 0 ? 16 : 33;
      if (time - lastFrameTime < minInterval) return;
      lastFrameTime = time;

      ctx.clearRect(0, 0, width, height);

      // Smooth mouse interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;
      const offsetX = (mouse.x - width / 2) * 0.018;
      const offsetY = (mouse.y - height / 2) * 0.018;

      // Draw stars (no per-star string allocation)
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        star.twinklePhase += star.twinkleSpeed;
        const twinkle = 0.55 + 0.45 * Math.sin(star.twinklePhase);
        const currentAlpha = star.alpha * twinkle;

        const drawX = (star.x - offsetX * star.depth + width) % width;
        const drawY = (star.y - offsetY * star.depth + height) % height;

        ctx.globalAlpha = currentAlpha;
        ctx.fillStyle = star.isBlueTinted ? '#6ea0ff' : '#f1f5f9';

        if (star.radius <= 1.2) {
          const d = star.radius * 2;
          ctx.fillRect(drawX - star.radius, drawY - star.radius, d, d);
        } else {
          ctx.beginPath();
          ctx.arc(drawX, drawY, star.radius, 0, Math.PI * 2);
          ctx.fill();

          if (star.radius > 1.45) {
            ctx.globalAlpha = currentAlpha * 0.55;
            const glowSize = star.radius * 5;
            ctx.drawImage(
              glowCanvas,
              drawX - glowSize / 2,
              drawY - glowSize / 2,
              glowSize,
              glowSize
            );
          }
        }
      }
      ctx.globalAlpha = 1;

      // Spawn meteor periodically
      if (time - lastMeteorTime > 3800 + Math.random() * 3500) {
        spawnMeteor();
        lastMeteorTime = time;
      }

      // Draw & update meteors
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += Math.cos(m.angle) * m.speed;
        m.y += Math.sin(m.angle) * m.speed;
        m.alpha -= 0.018;

        if (m.alpha <= 0) {
          meteors.splice(i, 1);
          continue;
        }

        const tailX = m.x - Math.cos(m.angle) * m.len;
        const tailY = m.y - Math.sin(m.angle) * m.len;

        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${m.alpha})`);
        grad.addColorStop(0.35, `rgba(44, 103, 237, ${m.alpha * 0.85})`);
        grad.addColorStop(1, 'rgba(44, 103, 237, 0)');

        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(m.x, m.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${m.alpha})`;
        ctx.fill();
      }
    };

    const handleVisibilityChange = () => {
      isPaused = document.hidden;
      if (!isPaused) {
        lastMeteorTime = performance.now();
        lastFrameTime = 0;
        animationFrameId = requestAnimationFrame(render);
      } else if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    animationFrameId = requestAnimationFrame(render);

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      clearTimeout(resizeTimer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#03050a]">
      {/* Subtle grid */}
      <div className="cosmic-grid absolute inset-0 opacity-45" />

      {/* Nebula glow orbs using radial-gradient (no heavy filter: blur) */}
      <div
        className="animate-nebula-1 absolute -top-48 left-1/4 h-[680px] w-[680px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(44, 103, 237, 0.24) 0%, rgba(44, 103, 237, 0.08) 42%, transparent 70%)',
        }}
      />
      <div
        className="animate-nebula-2 absolute top-1/2 -right-44 h-[640px] w-[640px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(79, 70, 229, 0.2) 0%, rgba(79, 70, 229, 0.06) 44%, transparent 70%)',
        }}
      />
      <div
        className="animate-nebula-3 absolute -bottom-48 left-1/3 h-[600px] w-[600px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(44, 103, 237, 0.18) 0%, rgba(44, 103, 237, 0.05) 42%, transparent 70%)',
        }}
      />

      {/* Interactive starfield & meteors */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
