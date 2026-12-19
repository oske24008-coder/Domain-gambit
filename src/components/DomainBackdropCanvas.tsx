import React, { useEffect, useRef } from 'react';
import type { ActiveDomain } from '../game/types';

interface StarStreak {
  angle: number;
  dist: number;
  speed: number;
  len: number;
  hue: string;
}

export function DomainBackdropCanvas({
  activeDomains,
  timeStopMovesRemaining,
}: {
  activeDomains: ActiveDomain[];
  timeStopMovesRemaining: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hasInfiniteVoid = activeDomains.some((d) => d.type === 'infinite_void');
  const hasShrine = activeDomains.some((d) => d.type === 'malevolent_shrine');
  const isActive = hasInfiniteVoid || hasShrine || timeStopMovesRemaining > 0;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !isActive) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const stars: StarStreak[] = Array.from({ length: 90 }, (_, i) => ({
      angle: (Math.PI * 2 * i) / 90 + Math.random() * 0.2,
      dist: 60 + Math.random() * 520,
      speed: 90 + Math.random() * 190,
      len: 14 + Math.random() * 34,
      hue: i % 3 === 0 ? '#38bdf8' : i % 3 === 1 ? '#e0f2fe' : '#a855f7',
    }));

    let t = 0;
    let last = performance.now();
    let rafId = 0;

    const frame = (now: number) => {
      const dt = Math.min(Math.max((now - last) / 1000, 0.001), 0.05);
      last = now;
      t += dt;

      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.48;
      const maxR = Math.max(width, height) * 0.65;

      if (hasInfiniteVoid) {
        // Cosmic Infinite Void (Muryokusho) background swirl + black hole singularity behind board
        const bgGrad = ctx.createRadialGradient(cx, cy, 40, cx, cy, maxR);
        bgGrad.addColorStop(0, 'rgba(56, 189, 248, 0.22)');
        bgGrad.addColorStop(0.35, 'rgba(15, 23, 42, 0.72)');
        bgGrad.addColorStop(0.75, 'rgba(3, 7, 18, 0.92)');
        bgGrad.addColorStop(1, 'rgba(2, 4, 10, 0.98)');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, width, height);

        // Starlight streaks rushing across Infinite Void
        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          s.dist += s.speed * dt;
          s.angle += 0.14 * dt;
          if (s.dist > maxR) s.dist = 50;
          const x1 = cx + Math.cos(s.angle) * s.dist;
          const y1 = cy + Math.sin(s.angle) * s.dist;
          const x2 = cx + Math.cos(s.angle) * (s.dist + s.len);
          const y2 = cy + Math.sin(s.angle) * (s.dist + s.len);
          ctx.strokeStyle = s.hue;
          ctx.globalAlpha = Math.min(0.85, (s.dist / maxR) * 0.95);
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;

        // Glowing White-Cyan Singularity Halo behind chessboard (fast layered glow, zero shadowBlur lag)
        const ringRadius = Math.min(width, height) * 0.36 + Math.sin(t * 2.4) * 8;
        ctx.save();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.arc(cx, cy, ringRadius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(56, 189, 248, 0.32)';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, ringRadius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(224, 242, 254, 0.55)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, ringRadius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(168, 85, 247, 0.4)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(cx, cy, ringRadius * 1.15, t * 0.6, t * 0.6 + Math.PI * 1.3);
        ctx.stroke();
        ctx.restore();
      } else if (hasShrine) {
        // Malevolent Shrine Crimson Backdrop
        const grad = ctx.createRadialGradient(cx, cy, 40, cx, cy, maxR);
        grad.addColorStop(0, 'rgba(185, 28, 28, 0.34)');
        grad.addColorStop(0.65, 'rgba(24, 6, 10, 0.85)');
        grad.addColorStop(1, 'rgba(11, 13, 19, 0.96)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);

        // Ambient floating crimson slash streaks
        ctx.strokeStyle = 'rgba(248, 113, 113, 0.38)';
        ctx.lineWidth = 2;
        for (let i = 0; i < 8; i++) {
          const phase = (t * 0.8 + i * 0.37) % 1;
          const sx = ((i * 193) % width);
          const sy = phase * height;
          ctx.beginPath();
          ctx.moveTo(sx - 45, sy - 20);
          ctx.lineTo(sx + 45, sy + 20);
          ctx.stroke();
        }
      } else if (timeStopMovesRemaining > 0) {
        // DIO Za Warudo Rotating Golden Clockwork Backdrop
        const grad = ctx.createRadialGradient(cx, cy, 60, cx, cy, maxR);
        grad.addColorStop(0, 'rgba(245, 158, 11, 0.16)');
        grad.addColorStop(1, 'rgba(12, 10, 6, 0.94)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-t * 0.25);
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.22)';
        ctx.lineWidth = 3;
        const r = Math.min(width, height) * 0.42;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
          const a = (i * Math.PI) / 6;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * r * 0.86, Math.sin(a) * r * 0.86);
          ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
          ctx.stroke();
        }
        ctx.restore();
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [isActive, hasInfiniteVoid, hasShrine, timeStopMovesRemaining]);

  if (!isActive) return null;

  return (
    <canvas
      ref={canvasRef}
      data-testid="domain-backdrop-canvas"
      className="pointer-events-none fixed inset-0 z-0 w-full h-full"
    />
  );
}
