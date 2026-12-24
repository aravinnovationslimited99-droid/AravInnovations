"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface ServicesGlobe3DProps {
  className?: string;
  activeIndex?: number;
  isPaused?: boolean;
}

interface GlobeNode {
  lat: number;
  lon: number;
  size: number;
  phase: number;
}

// Curated global network nodes (lat/lon in degrees)
const GLOBE_NODES: GlobeNode[] = [
  { lat: 40.7, lon: -74.0, size: 2.6, phase: 0.0 },   // New York
  { lat: 51.5, lon: -0.1, size: 2.5, phase: 0.8 },    // London
  { lat: 25.2, lon: 55.3, size: 2.8, phase: 1.5 },    // Dubai
  { lat: 19.0, lon: 72.8, size: 3.0, phase: 2.1 },    // Mumbai
  { lat: 1.35, lon: 103.8, size: 2.5, phase: 2.9 },   // Singapore
  { lat: 35.6, lon: 139.7, size: 2.6, phase: 3.6 },   // Tokyo
  { lat: -33.8, lon: 151.2, size: 2.3, phase: 4.2 },  // Sydney
  { lat: -23.5, lon: -46.6, size: 2.4, phase: 4.9 },  // Sao Paulo
  { lat: 37.7, lon: -122.4, size: 2.5, phase: 5.4 },  // San Francisco
  { lat: 48.8, lon: 2.3, size: 2.3, phase: 1.1 },     // Paris
  { lat: 28.6, lon: 77.2, size: 2.7, phase: 2.5 },    // Delhi
  { lat: 22.3, lon: 114.1, size: 2.4, phase: 3.2 },   // Hong Kong
  { lat: -1.2, lon: 36.8, size: 2.2, phase: 0.4 },    // Nairobi
  { lat: 43.6, lon: -79.3, size: 2.3, phase: 5.8 },   // Toronto
];

// Pairs of node indices to draw glowing network arcs
const NETWORK_ARCS: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [0, 8],
  [1, 9],
  [2, 10],
  [4, 11],
  [7, 0],
  [9, 12],
];

function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

export const ServicesGlobe3D = React.memo(function ServicesGlobe3D({
  className,
  isPaused = false,
}: ServicesGlobe3DProps) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const isPausedRef = React.useRef(isPaused);
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false);

  React.useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let rotation = 0.4;
    let lastTime = performance.now();

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const logicalSize = 360;
    canvas.width = logicalSize * dpr;
    canvas.height = logicalSize * dpr;
    ctx.scale(dpr, dpr);

    const cx = logicalSize / 2;
    const cy = logicalSize / 2;
    const radius = 132;
    const tilt = degToRad(14);

    const project = (latDeg: number, lonDeg: number, rot: number) => {
      const lat = degToRad(latDeg);
      const lon = degToRad(lonDeg) + rot;

      const x0 = Math.cos(lat) * Math.sin(lon);
      const y0 = Math.sin(lat);
      const z0 = Math.cos(lat) * Math.cos(lon);

      // Apply axial tilt around X-axis
      const y1 = y0 * Math.cos(tilt) - z0 * Math.sin(tilt);
      const z1 = y0 * Math.sin(tilt) + z0 * Math.cos(tilt);

      return {
        x: cx + x0 * radius,
        y: cy - y1 * radius,
        z: z1,
      };
    };

    const drawFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!prefersReducedMotion && !isPausedRef.current) {
        rotation += dt * 0.22;
      }

      ctx.clearRect(0, 0, logicalSize, logicalSize);

      // 1. Soft, restrained outer atmospheric halo
      const haloGrad = ctx.createRadialGradient(cx, cy, radius * 0.72, cx, cy, radius * 1.24);
      haloGrad.addColorStop(0, "rgba(247, 215, 176, 0.28)");
      haloGrad.addColorStop(0.55, "rgba(241, 94, 28, 0.08)");
      haloGrad.addColorStop(1, "rgba(241, 94, 28, 0)");
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.24, 0, Math.PI * 2);
      ctx.fill();

      // 2. Sphere base with light peach, soft orange & warm amber 3D shading
      const sphereGrad = ctx.createRadialGradient(
        cx + radius * 0.28,
        cy - radius * 0.28,
        radius * 0.1,
        cx - radius * 0.18,
        cy + radius * 0.15,
        radius * 1.1
      );
      sphereGrad.addColorStop(0, "#ffffff");
      sphereGrad.addColorStop(0.28, "#fff1e0");
      sphereGrad.addColorStop(0.62, "#f7d7b0");
      sphereGrad.addColorStop(0.88, "#f4a373");
      sphereGrad.addColorStop(1, "#e8844c");

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      ctx.fillStyle = sphereGrad;
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

      // 3. Delicate Latitude & Longitude wireframe grid
      ctx.strokeStyle = "rgba(241, 94, 28, 0.16)";
      ctx.lineWidth = 0.75;

      // Parallels (latitude)
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 6) {
          const p = project(lat, lon, rotation);
          if (p.z > -0.05) {
            if (!started) {
              ctx.moveTo(p.x, p.y);
              started = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Meridians (longitude)
      for (let lon = 0; lon < 180; lon += 30) {
        ctx.beginPath();
        let started = false;
        for (let lat = -90; lat <= 90; lat += 5) {
          const p = project(lat, lon, rotation);
          if (p.z > -0.05) {
            if (!started) {
              ctx.moveTo(p.x, p.y);
              started = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();

        ctx.beginPath();
        started = false;
        for (let lat = -90; lat <= 90; lat += 5) {
          const p = project(lat, lon + 180, rotation);
          if (p.z > -0.05) {
            if (!started) {
              ctx.moveTo(p.x, p.y);
              started = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // 4. Network connection arcs
      const projectedNodes = GLOBE_NODES.map((n) => ({
        ...n,
        ...project(n.lat, n.lon, rotation),
      }));

      NETWORK_ARCS.forEach(([i, j]) => {
        const a = projectedNodes[i];
        const b = projectedNodes[j];
        if (a.z < -0.15 && b.z < -0.15) return;

        const midX = (a.x + b.x) / 2;
        const midY = (a.y + b.y) / 2;
        const dx = midX - cx;
        const dy = midY - cy;
        const dist = Math.hypot(dx, dy) || 1;
        const lift = 18;
        const ctrlX = midX + (dx / dist) * lift;
        const ctrlY = midY + (dy / dist) * lift;

        const alpha = Math.max(0.12, Math.min(0.45, (a.z + b.z + 1) * 0.22));
        ctx.strokeStyle = `rgba(241, 94, 28, ${alpha.toFixed(2)})`;
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(ctrlX, ctrlY, b.x, b.y);
        ctx.stroke();
      });

      // 5. Subtle glowing network nodes
      const t = now * 0.0025;
      projectedNodes.forEach((node) => {
        if (node.z < -0.08) return;
        const depthAlpha = Math.max(0.22, Math.min(0.85, (node.z + 0.2) / 1.1));
        const pulse = prefersReducedMotion ? 1 : 0.85 + 0.3 * Math.sin(t + node.phase);

        // Soft outer glow
        ctx.fillStyle = `rgba(250, 182, 10, ${(depthAlpha * 0.28).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.size * 2.1 * pulse, 0, Math.PI * 2);
        ctx.fill();

        // Crisp core
        ctx.fillStyle = `rgba(241, 94, 28, ${(depthAlpha * 0.75).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.size * 0.85, 0, Math.PI * 2);
        ctx.fill();
      });

      // 6. Soft specular highlight & delicate rim light
      const rimGrad = ctx.createRadialGradient(
        cx + radius * 0.35,
        cy - radius * 0.35,
        radius * 0.05,
        cx,
        cy,
        radius
      );
      rimGrad.addColorStop(0, "rgba(255, 255, 255, 0.55)");
      rimGrad.addColorStop(0.45, "rgba(255, 255, 255, 0)");
      rimGrad.addColorStop(0.88, "rgba(247, 215, 176, 0.15)");
      rimGrad.addColorStop(1, "rgba(241, 94, 28, 0.22)");
      ctx.fillStyle = rimGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(drawFrame);
      }
    };

    animationFrameId = requestAnimationFrame(drawFrame);
    return () => cancelAnimationFrame(animationFrameId);
  }, [prefersReducedMotion]);

  return (
    <div
      className={cn(
        "relative flex items-center justify-center select-none",
        className
      )}
    >
      {/* Gentle floating wrapper */}
      <div
        className={cn(
          "relative flex items-center justify-center",
          !prefersReducedMotion && "animate-[floatGlobe_6s_ease-in-out_infinite]"
        )}
      >
        {/* Canvas 3D Globe */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="w-[260px] h-[260px] sm:w-[310px] sm:h-[310px] lg:w-[340px] lg:h-[340px] rounded-full"
        />

        {/* Tilted Orbital Ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div
            className={cn(
              "w-[290px] h-[94px] sm:w-[344px] sm:h-[110px] lg:w-[376px] lg:h-[120px] rounded-full border border-[#fab60a]/60 shadow-[0_0_18px_rgba(250,182,10,0.35)]",
              "rotate-[-16deg]",
              !prefersReducedMotion && "animate-[pulseRing_4s_ease-in-out_infinite]"
            )}
          >
            {/* Glowing orbital satellite dot */}
            <span className="absolute -top-1.5 left-1/4 w-3 h-3 rounded-full bg-[#ffec69] shadow-[0_0_12px_#fab60a]" />
            <span className="absolute -bottom-1.5 right-1/4 w-2.5 h-2.5 rounded-full bg-[#ffffff] shadow-[0_0_10px_#f15e1c]" />
          </div>
        </div>

        {/* Centered OUR SERVICES badge */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="px-5 py-2.5 rounded-full bg-[#ffffff]/65 backdrop-blur-sm border border-[#f15e1c]/20 shadow-[0_6px_20px_rgba(241,94,28,0.12)] text-center">
            <span className="block text-[11px] sm:text-xs font-extrabold tracking-[0.22em] text-[#d94e10] leading-tight">
              OUR
              <br />
              SERVICES
            </span>
          </div>
        </div>
      </div>

      {/* Illuminated Base Platform */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3 sm:-bottom-4 left-1/2 -translate-x-1/2 w-[220px] sm:w-[270px] h-7 rounded-full bg-gradient-to-r from-transparent via-[#fab60a]/45 to-transparent blur-md"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2 sm:-bottom-3 left-1/2 -translate-x-1/2 w-[170px] sm:w-[210px] h-3 rounded-full border border-[#fab60a]/40 bg-[#ffec69]/20"
      />

      <style jsx>{`
        @keyframes floatGlobe {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-7px);
          }
        }
        @keyframes pulseRing {
          0%,
          100% {
            opacity: 0.78;
          }
          50% {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
});
