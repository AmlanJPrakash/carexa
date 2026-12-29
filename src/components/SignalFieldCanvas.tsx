import { useEffect, useRef } from 'react';

interface SignalFieldCanvasProps {
  density?: number;
  interactive?: boolean;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  baseSize: number;
  phase: number;
  hue: 'cyan' | 'blue' | 'ice';
}

/**
 * Lightweight, 60fps interactive 3D-projected particle & signal-field canvas
 * inspired by atmospheric point-cloud labs (Amaterasu.ai style).
 * Responds organically to mouse movement while staying gentle on GPU/battery.
 */
export function SignalFieldCanvas({
  density = 95,
  interactive = true,
  className = '',
}: SignalFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let time = 0;

    const pointer = {
      x: 0.5,
      y: 0.5,
      targetX: 0.5,
      targetY: 0.5,
      active: false,
    };

    const particles: Particle[] = [];

    const createParticles = () => {
      particles.length = 0;
      const count = width < 640 ? Math.round(density * 0.55) : density;
      for (let i = 0; i < count; i++) {
        const pick = Math.random();
        const hue: Particle['hue'] =
          pick < 0.45 ? 'cyan' : pick < 0.8 ? 'blue' : 'ice';
        particles.push({
          x: (Math.random() - 0.5) * width * 1.15,
          y: (Math.random() - 0.5) * height * 1.15,
          z: 0.25 + Math.random() * 0.95,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.18,
          baseSize: 0.9 + Math.random() * 2.1,
          phase: Math.random() * Math.PI * 2,
          hue,
        });
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth || window.innerWidth;
      height = parent.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.targetX = (e.clientX - rect.left) / Math.max(rect.width, 1);
      pointer.targetY = (e.clientY - rect.top) / Math.max(rect.height, 1);
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.targetX = 0.5;
      pointer.targetY = 0.5;
    };

    const drawFrame = () => {
      time += reduceMotion ? 0 : 0.008;
      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Subtle atmospheric core halo reacting softly to cursor
      const cx = width * (0.62 + (pointer.x - 0.5) * 0.14);
      const cy = height * (0.48 + (pointer.y - 0.5) * 0.12);
      const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(width, height) * 0.48);
      halo.addColorStop(0, 'rgba(117, 205, 214, 0.13)');
      halo.addColorStop(0.35, 'rgba(0, 94, 184, 0.11)');
      halo.addColorStop(0.7, 'rgba(8, 27, 57, 0.05)');
      halo.addColorStop(1, 'rgba(3, 9, 22, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, width, height);

      const centerX = width * 0.5;
      const centerY = height * 0.5;
      const projected: { x: number; y: number; z: number; alpha: number; hue: Particle['hue'] }[] = [];

      const linkDist = width < 640 ? 90 : 132;
      const mx = pointer.x * width;
      const my = pointer.y * height;

      // Update + draw orbital signal nodes
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reduceMotion) {
          p.x += p.vx * p.z;
          p.y += p.vy * p.z;

          const boundX = width * 0.6;
          const boundY = height * 0.6;
          if (p.x > boundX) p.x = -boundX;
          if (p.x < -boundX) p.x = boundX;
          if (p.y > boundY) p.y = -boundY;
          if (p.y < -boundY) p.y = boundY;
        }

        const parallaxX = (pointer.x - 0.5) * 44 * p.z;
        const parallaxY = (pointer.y - 0.5) * 32 * p.z;
        const waveY = Math.sin(time * 1.4 + p.phase) * 8 * p.z;

        let sx = centerX + p.x + parallaxX;
        let sy = centerY + p.y + parallaxY + waveY;

        // Gentle cursor deflection ripple
        if (interactive && pointer.active && !reduceMotion) {
          const dx = sx - mx;
          const dy = sy - my;
          const dist = Math.hypot(dx, dy);
          if (dist < 150 && dist > 1) {
            const push = ((150 - dist) / 150) * 18;
            sx += (dx / dist) * push;
            sy += (dy / dist) * push;
          }
        }

        const pulse = 0.72 + Math.sin(time * 2.1 + p.phase) * 0.28;
        const alpha = (0.28 + p.z * 0.52) * pulse;
        const size = p.baseSize * (0.65 + p.z * 0.65);

        projected.push({ x: sx, y: sy, z: p.z, alpha, hue: p.hue });

        ctx.beginPath();
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        if (p.hue === 'cyan') {
          ctx.fillStyle = `rgba(117, 205, 214, ${alpha.toFixed(3)})`;
        } else if (p.hue === 'blue') {
          ctx.fillStyle = `rgba(56, 189, 248, ${(alpha * 0.85).toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(226, 232, 240, ${(alpha * 0.75).toFixed(3)})`;
        }
        ctx.fill();
      }

      // Draw crisp, low-opacity signal connections
      ctx.lineWidth = 0.75;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < linkDist) {
            const strength = (1 - d / linkDist) * 0.16 * Math.min(a.alpha, b.alpha) * 1.8;
            ctx.strokeStyle =
              a.hue === 'cyan' || b.hue === 'cyan'
                ? `rgba(117, 205, 214, ${strength.toFixed(3)})`
                : `rgba(56, 189, 248, ${strength.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw subtle architectural orbital rings inspired by spatial telemetry
      const ringBaseX = width * 0.68 + (pointer.x - 0.5) * 18;
      const ringBaseY = height * 0.5 + (pointer.y - 0.5) * 12;
      const maxR = Math.min(width, height) * 0.42;
      ctx.lineWidth = 0.7;
      for (let r = 1; r <= 3; r++) {
        const radius = maxR * (0.42 + r * 0.22) + Math.sin(time * 0.8 + r) * 6;
        ctx.strokeStyle = `rgba(117, 205, 214, ${(0.09 - r * 0.018).toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(
          ringBaseX,
          ringBaseY,
          radius,
          radius * 0.78,
          time * 0.08 * (r % 2 === 0 ? 1 : -1),
          0,
          Math.PI * 2
        );
        ctx.stroke();
      }

      if (!reduceMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    resize();
    drawFrame();

    window.addEventListener('resize', resize);
    if (interactive) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      canvas.addEventListener('pointerleave', onPointerLeave);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      if (interactive) {
        window.removeEventListener('pointermove', onPointerMove);
        canvas.removeEventListener('pointerleave', onPointerLeave);
      }
    };
  }, [density, interactive]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}
