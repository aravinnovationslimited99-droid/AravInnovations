"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface WaveLayer {
  baseY: number; // 0..1 ratio from top of wave canvas
  amp1: number;
  freq1: number;
  speed1: number;
  amp2: number;
  freq2: number;
  speed2: number;
  phase: number;
  colors: [string, string, string];
  highlight?: string;
}

const WAVE_LAYERS: WaveLayer[] = [
  {
    baseY: 0.42,
    amp1: 26,
    freq1: 0.0022,
    speed1: 0.38,
    amp2: 14,
    freq2: 0.0046,
    speed2: -0.24,
    phase: 0.0,
    colors: ["rgba(247,215,176,0.32)", "rgba(249,201,159,0.22)", "rgba(241,94,28,0.18)"],
  },
  {
    baseY: 0.52,
    amp1: 30,
    freq1: 0.0019,
    speed1: -0.32,
    amp2: 16,
    freq2: 0.0041,
    speed2: 0.28,
    phase: 1.4,
    colors: ["rgba(249,201,159,0.38)", "rgba(250,182,10,0.22)", "rgba(241,94,28,0.26)"],
    highlight: "rgba(255,255,255,0.45)",
  },
  {
    baseY: 0.61,
    amp1: 24,
    freq1: 0.0027,
    speed1: 0.46,
    amp2: 12,
    freq2: 0.0054,
    speed2: -0.36,
    phase: 2.8,
    colors: ["rgba(241,94,28,0.42)", "rgba(247,215,176,0.30)", "rgba(241,94,28,0.52)"],
    highlight: "rgba(255,236,105,0.48)",
  },
  {
    baseY: 0.72,
    amp1: 20,
    freq1: 0.0024,
    speed1: -0.52,
    amp2: 10,
    freq2: 0.0051,
    speed2: 0.34,
    phase: 4.1,
    colors: ["rgba(241,94,28,0.62)", "rgba(250,182,10,0.32)", "rgba(241,94,28,0.72)"],
    highlight: "rgba(255,255,255,0.38)",
  },
  {
    baseY: 0.82,
    amp1: 15,
    freq1: 0.0031,
    speed1: 0.42,
    amp2: 8,
    freq2: 0.0062,
    speed2: -0.28,
    phase: 5.5,
    colors: ["rgba(241,94,28,0.78)", "rgba(247,215,176,0.25)", "rgba(241,94,28,0.85)"],
  },
];

export function HeroFluidWaves({ className }: { className?: string }) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);

      const step = width < 640 ? 18 : 14;

      WAVE_LAYERS.forEach((layer) => {
        const yBase = height * layer.baseY;

        const grad = ctx.createLinearGradient(0, 0, width, height);
        grad.addColorStop(0, layer.colors[0]);
        grad.addColorStop(0.5, layer.colors[1]);
        grad.addColorStop(1, layer.colors[2]);

        ctx.beginPath();
        ctx.moveTo(0, height);

        for (let x = 0; x <= width + step; x += step) {
          const y =
            yBase +
            Math.sin(x * layer.freq1 + timeSec * layer.speed1 + layer.phase) * layer.amp1 +
            Math.sin(x * layer.freq2 + timeSec * layer.speed2 + layer.phase * 0.7) * layer.amp2;
          ctx.lineTo(x, y);
        }

        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();

        if (layer.highlight) {
          ctx.beginPath();
          for (let x = 0; x <= width + step; x += step) {
            const y =
              yBase +
              Math.sin(x * layer.freq1 + timeSec * layer.speed1 + layer.phase) * layer.amp1 +
              Math.sin(x * layer.freq2 + timeSec * layer.speed2 + layer.phase * 0.7) * layer.amp2;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = layer.highlight;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
      });
    };

    if (prefersReducedMotion) {
      draw(0);
      return () => {
        window.removeEventListener("resize", resize);
      };
    }

    const start = performance.now();
    const tick = (now: number) => {
      draw((now - start) / 1000);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute bottom-0 left-0 w-full h-28 sm:h-40 lg:h-48 z-0",
        className
      )}
    />
  );
}
