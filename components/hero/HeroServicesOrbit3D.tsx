"use client";

import * as React from "react";
import Image from "next/image";
import {
  TrendingUp,
  Compass,
  Code2,
  ShieldCheck,
  BarChart3,
  Users2,
  Search,
  Cpu,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface OrbitTile {
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
  accent: string;
  angleDeg: number;
}

const ORBIT_TILES: OrbitTile[] = [
  { label: "AI Solutions", Icon: Cpu, accent: "#f15e1c", angleDeg: -115 },
  { label: "Digital Marketing & Brand", Icon: TrendingUp, accent: "#f15e1c", angleDeg: -70 },
  { label: "IT Strategy & Implementation", Icon: Compass, accent: "#2e936f", angleDeg: -25 },
  { label: "Web & App Development", Icon: Code2, accent: "#2e936f", angleDeg: 20 },
  { label: "Risk, Compliance & Governance", Icon: ShieldCheck, accent: "#f15e1c", angleDeg: 65 },
  { label: "Audit & Improvement", Icon: BarChart3, accent: "#2e936f", angleDeg: 110 },
  { label: "Training & Staff Augmentation", Icon: Users2, accent: "#f15e1c", angleDeg: 155 },
  { label: "SEO Services", Icon: Search, accent: "#f15e1c", angleDeg: 200 },
];

export function HeroServicesOrbit3D({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center select-none pointer-events-none",
        "w-[330px] h-[330px] sm:w-[460px] sm:h-[460px] lg:w-[560px] lg:h-[560px] xl:w-[610px] xl:h-[610px]",
        className
      )}
      style={{ perspective: "1300px" }}
      aria-hidden="true"
    >
      {/* Rich warm ambient peach/orange aura */}
      <div className="absolute inset-0 rounded-full bg-radial from-[#f7d7b0]/70 via-[#f15e1c]/18 to-transparent blur-3xl" />

      {/* Outer translucent perimeter halo */}
      <div className="absolute inset-[1%] rounded-full border border-[#f7d7b0]/80 shadow-[0_0_60px_rgba(241,94,28,0.14)]" />

      {/* Animated glowing orange outer orbital track with traveling nodes */}
      <div className="absolute inset-[8%] rounded-full border-[2px] border-[#f15e1c]/55 shadow-[0_0_28px_rgba(241,94,28,0.22),inset_0_0_24px_rgba(247,215,176,0.35)] will-change-transform animate-[orbitSpin_34s_linear_infinite] motion-reduce:animate-none">
        <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#ffffff] shadow-[0_0_16px_4px_rgba(241,94,28,0.65)]" />
        <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#ffec69] shadow-[0_0_14px_3px_rgba(250,182,10,0.7)]" />
        <span className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-3 h-3 rounded-full bg-[#ffffff] shadow-[0_0_14px_3px_rgba(241,94,28,0.6)]" />
        <span className="absolute top-1/2 -right-2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#ffec69] shadow-[0_0_16px_4px_rgba(241,94,28,0.65)]" />
      </div>

      {/* Inner concentric glowing peach ring */}
      <div className="absolute inset-[20%] rounded-full border-[1.5px] border-[#f15e1c]/35 shadow-[inset_0_0_40px_rgba(241,94,28,0.18)] animate-[orbitCounterSpin_24s_linear_infinite] motion-reduce:animate-none" />

      {/* Thick translucent 3D orange Saturn-style ribbon (back layer) */}
      <div
        className="absolute w-[90%] h-[36%] rounded-full border-[10px] sm:border-[14px] border-[#f15e1c]/35 shadow-[0_0_38px_rgba(241,94,28,0.32),inset_0_0_30px_rgba(255,236,105,0.35)]"
        style={{
          background:
            "linear-gradient(100deg, rgba(241,94,28,0.06) 0%, rgba(250,182,10,0.28) 48%, rgba(241,94,28,0.18) 100%)",
          transform: "rotate(-18deg) rotateX(64deg)",
        }}
      />

      {/* Crisp bright inner orbital edge ribbon */}
      <div
        className="absolute w-[74%] h-[30%] rounded-full border-[2px] border-[#ffec69]/75 shadow-[0_0_18px_rgba(250,182,10,0.45)]"
        style={{ transform: "rotate(-18deg) rotateX(64deg)" }}
      />

      {/* Continuous 360-degree rotating ring with 8 labeled glass service tiles */}
      <div className="absolute inset-[7%] rounded-full will-change-transform animate-[orbitSpin_48s_linear_infinite] motion-reduce:animate-none">
        {ORBIT_TILES.map(({ label, Icon, accent, angleDeg }) => {
          const rad = (angleDeg * Math.PI) / 180;
          const radiusPct = 50;
          const left = 50 + radiusPct * Math.cos(rad);
          const top = 50 + radiusPct * Math.sin(rad);

          return (
            <div
              key={label}
              style={{
                left: `${left}%`,
                top: `${top}%`,
                transform: "translate(-50%, -50%)",
              }}
              className="absolute pointer-events-auto"
            >
              <div className="will-change-transform animate-[orbitCounterSpin_48s_linear_infinite] motion-reduce:animate-none">
                <div className="w-[88px] h-[74px] sm:w-[108px] sm:h-[86px] rounded-2xl bg-[#ffffff]/94 dark:bg-[#1b2823]/94 backdrop-blur-md border border-[#f7d7b0]/70 dark:border-[#f15e1c]/30 shadow-[0_14px_30px_rgba(241,94,28,0.14),0_2px_6px_rgba(22,34,29,0.06)] flex flex-col items-center justify-center gap-1 px-1.5 text-center transition-transform duration-300 hover:scale-108">
                  <span style={{ color: accent }}>
                    <Icon className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                  </span>
                  <span className="text-[8.5px] sm:text-[9.5px] font-bold leading-tight text-[#16221d] dark:text-[#ffffff]">
                    {label}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Central Stationary 3D Glass Sphere with Official Arav Innovations Logo */}
      <div className="relative z-10 w-[150px] h-[150px] sm:w-[192px] sm:h-[192px] rounded-full bg-gradient-to-br from-[#ffffff] via-[#fffaf4] to-[#f7d7b0]/55 dark:from-[#1b2823] dark:to-[#16221d] border-[1.5px] border-[#ffffff] dark:border-[#f15e1c]/40 shadow-[0_24px_56px_rgba(241,94,28,0.24),inset_0_-10px_28px_rgba(241,94,28,0.14),inset_0_8px_20px_rgba(255,255,255,0.95)] flex items-center justify-center p-4 sm:p-5">
        {/* Specular highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-3 left-5 w-14 h-7 rounded-full bg-white/75 blur-sm rotate-[-24deg]"
        />
        <div className="relative w-full h-full z-10">
          <Image
            src="/logos/arav-logo.png"
            alt="Arav Innovations"
            fill
            priority
            sizes="(max-width: 640px) 150px, 192px"
            className="object-contain scale-[1.08]"
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes orbitSpin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes orbitCounterSpin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(-360deg);
          }
        }
      `}</style>
    </div>
  );
}
