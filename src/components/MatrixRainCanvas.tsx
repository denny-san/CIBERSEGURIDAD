import React, { useEffect, useRef } from 'react';

interface MatrixRainCanvasProps {
  className?: string;
  opacity?: number;
}

const GLYPHS = '010101ABCDEF0123456789#$*><';

export const MatrixRainCanvas: React.FC<MatrixRainCanvasProps> = ({
  className = '',
  opacity = 0.24,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    const fontSize = 14;
    let drops: number[] = [];
    let speeds: number[] = [];
    let frame = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.max(10, Math.floor(width / fontSize));
      drops = Array.from({ length: cols }, () => Math.random() * (height / fontSize));
      speeds = Array.from({ length: cols }, () => 0.35 + Math.random() * 0.55);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      frame++;
      // Throttle subtly to keep CPU ultra-light and trails silky
      if (frame % 2 === 0) {
        ctx.fillStyle = 'rgba(11, 12, 13, 0.16)';
        ctx.fillRect(0, 0, width, height);
        ctx.font = `500 ${fontSize}px "IBM Plex Mono", monospace`;

        for (let i = 0; i < drops.length; i++) {
          const x = i * fontSize;
          const y = drops[i] * fontSize;
          const char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          const isEmerald = i % 5 === 0;
          const isHead = Math.random() > 0.95;

          if (isHead) {
            ctx.fillStyle = '#00ff88';
          } else if (isEmerald) {
            ctx.fillStyle = 'rgba(0, 255, 136, 0.55)';
          } else {
            ctx.fillStyle = 'rgba(180, 190, 198, 0.45)';
          }

          ctx.fillText(char, x, y);

          if (y > height && Math.random() > 0.975) {
            drops[i] = 0;
          } else {
            drops[i] += speeds[i];
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{ opacity }}
    />
  );
};
