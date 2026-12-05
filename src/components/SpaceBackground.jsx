import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function SpaceBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: width / 2, y: height / 2, targetX: width / 2, targetY: height / 2 };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    // Create multi-layered stars
    const STAR_COUNT = Math.min(220, Math.floor((width * height) / 7500));
    const stars = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.6 + 0.3,
      depth: Math.random() * 0.8 + 0.2,
      alpha: Math.random() * 0.7 + 0.2,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      twinklePhase: Math.random() * Math.PI * 2,
      isBlueTinted: Math.random() > 0.72,
    }));

    // Shooting stars
    const meteors = [];
    const spawnMeteor = () => {
      const startX = Math.random() * width * 0.8 + width * 0.1;
      const startY = Math.random() * height * 0.35;
      meteors.push({
        x: startX,
        y: startY,
        len: Math.random() * 90 + 70,
        speed: Math.random() * 7 + 8,
        angle: Math.PI / 4 + (Math.random() - 0.5) * 0.18,
        alpha: 1,
      });
    };

    let lastMeteorTime = performance.now();

    const render = (time) => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.04;
      mouse.y += (mouse.targetY - mouse.y) * 0.04;
      const offsetX = (mouse.x - width / 2) * 0.018;
      const offsetY = (mouse.y - height / 2) * 0.018;

      // Draw stars
      for (const star of stars) {
        star.twinklePhase += star.twinkleSpeed;
        const twinkle = 0.55 + 0.45 * Math.sin(star.twinklePhase);
        const currentAlpha = star.alpha * twinkle;

        const drawX = (star.x - offsetX * star.depth + width) % width;
        const drawY = (star.y - offsetY * star.depth + height) % height;

        ctx.beginPath();
        ctx.arc(drawX, drawY, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = star.isBlueTinted
          ? `rgba(110, 160, 255, ${currentAlpha})`
          : `rgba(241, 245, 249, ${currentAlpha})`;
        ctx.fill();

        if (star.radius > 1.45) {
          ctx.beginPath();
          ctx.arc(drawX, drawY, star.radius * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(44, 103, 237, ${currentAlpha * 0.16})`;
          ctx.fill();
        }
      }

      // Spawn meteor periodically
      if (time - lastMeteorTime > 3800 + Math.random() * 3500) {
        spawnMeteor();
        lastMeteorTime = time;
      }

      // Draw & update meteors
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        const dx = Math.cos(m.angle) * m.speed;
        const dy = Math.sin(m.angle) * m.speed;
        m.x += dx;
        m.y += dy;
        m.alpha -= 0.015;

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

        // Meteor head glow
        ctx.beginPath();
        ctx.arc(m.x, m.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${m.alpha})`;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#03050a]">
      {/* Subtle grid */}
      <div className="cosmic-grid absolute inset-0 opacity-45" />

      {/* Animated nebula glow orbs */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.22, 0.34, 0.22],
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-[#2c67ed]/25 blur-[140px]"
      />
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.28, 0.15],
          x: [0, -40, 0],
          y: [0, 30, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute top-1/2 -right-32 h-[480px] w-[480px] rounded-full bg-indigo-600/20 blur-[150px]"
      />
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.14, 0.24, 0.14],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
        className="absolute -bottom-40 left-1/3 h-[440px] w-[440px] rounded-full bg-[#2c67ed]/20 blur-[140px]"
      />

      {/* Interactive starfield & meteors */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
