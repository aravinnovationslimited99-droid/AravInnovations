"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n/I18nProvider";

interface ServiceOrbitCard {
  label: string;
  href: string;
  angleDeg: number;
  illustration: React.ReactNode;
}

function SeoIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" fill="none" aria-hidden="true">
      <rect x="21" y="25" width="4.5" height="9" rx="1.5" fill="#F15E1C" />
      <rect x="27" y="21" width="4.5" height="13" rx="1.5" fill="#F7D7B0" />
      <rect x="33" y="16" width="4.5" height="18" rx="1.5" fill="#F15E1C" />
      <circle cx="15.5" cy="16.5" r="8.5" stroke="#16221D" strokeWidth="2.8" fill="#FFFFFF" />
      <path d="M9.5 22.5L4.5 28" stroke="#16221D" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

function AiIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" fill="none" aria-hidden="true">
      <path
        d="M15 4V8M20 4V8M25 4V8M15 32V36M20 32V36M25 32V36M4 15H8M4 20H8M4 25H8M32 15H36M32 20H36M32 25H36"
        stroke="#F15E1C"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <rect x="10" y="10" width="20" height="20" rx="4.5" fill="#F15E1C" />
      <text
        x="20"
        y="24"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="11.5"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        AI
      </text>
    </svg>
  );
}

function MarketingIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" fill="none" aria-hidden="true">
      <path d="M7 18L26 10V28L7 21V18Z" fill="#F15E1C" />
      <rect x="11" y="21" width="4.5" height="9" rx="1.5" transform="rotate(14 11 21)" fill="#16221D" />
      <path d="M30 14L34 11.5M31 19H35.5M30 24L34 26.5" stroke="#F15E1C" strokeWidth="2.3" strokeLinecap="round" />
    </svg>
  );
}

function StrategyIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" fill="none" aria-hidden="true">
      <path d="M20 22L33 27.5L20 33L7 27.5L20 22Z" fill="#16221D" />
      <path d="M20 15.5L33 21L20 26.5L7 21L20 15.5Z" fill="#F7D7B0" />
      <path d="M20 9L33 14.5L20 20L7 14.5L20 9Z" fill="#F15E1C" />
    </svg>
  );
}

function WebAppIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" fill="none" aria-hidden="true">
      <rect x="5" y="8" width="30" height="24" rx="4" fill="#FFFFFF" stroke="#F15E1C" strokeWidth="2.4" />
      <path d="M5 12C5 9.8 6.8 8 9 8H31C33.2 8 35 9.8 35 12V15H5V12Z" fill="#16221D" />
      <circle cx="9.5" cy="11.5" r="1.2" fill="#F7D7B0" />
      <circle cx="13.5" cy="11.5" r="1.2" fill="#F15E1C" />
      <path
        d="M15 21L11.5 24.5L15 28M25 21L28.5 24.5L25 28M21.5 19.5L18.5 29.5"
        stroke="#F15E1C"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GovernanceIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" fill="none" aria-hidden="true">
      <path
        d="M20 5L32 9.8V19.5C32 26.8 26.8 32.5 20 35C13.2 32.5 8 26.8 8 19.5V9.8L20 5Z"
        fill="#FFFFFF"
        stroke="#F15E1C"
        strokeWidth="2.8"
      />
      <path
        d="M14.5 20.5L18.2 24.2L25.5 16.5"
        stroke="#2E936F"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AuditIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" fill="none" aria-hidden="true">
      <rect x="7" y="25" width="5.5" height="9" rx="1.5" fill="#16221D" />
      <rect x="16" y="20" width="5.5" height="14" rx="1.5" fill="#16221D" />
      <rect x="25" y="14" width="5.5" height="20" rx="1.5" fill="#16221D" />
      <path
        d="M7 19L15 13L21 16L31 8M31 8H25.5M31 8V13.5"
        stroke="#F15E1C"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StaffIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" fill="none" aria-hidden="true">
      <circle cx="10.5" cy="15.5" r="3.5" fill="#F15E1C" />
      <path d="M5 27.5C5 23.6 7.5 21.5 10.5 21.5C13.5 21.5 16 23.6 16 27.5V29H5V27.5Z" fill="#F15E1C" />
      <circle cx="29.5" cy="15.5" r="3.5" fill="#F15E1C" />
      <path d="M24 27.5C24 23.6 26.5 21.5 29.5 21.5C32.5 21.5 35 23.6 35 27.5V29H24V27.5Z" fill="#F15E1C" />
      <circle cx="20" cy="13.5" r="4.5" fill="#16221D" />
      <path d="M12.5 28.5C12.5 23.8 15.8 21 20 21C24.2 21 27.5 23.8 27.5 28.5V30H12.5V28.5Z" fill="#16221D" />
    </svg>
  );
}

const SERVICE_CARDS: ServiceOrbitCard[] = [
  { label: "Web & App Development", href: "/services/web-app-development", angleDeg: -90, illustration: <WebAppIcon /> },
  { label: "Risk, Compliance & Governance", href: "/services/risk-compliance-governance", angleDeg: -45, illustration: <GovernanceIcon /> },
  { label: "Audit & Improvement", href: "/services/audit-improvement", angleDeg: 0, illustration: <AuditIcon /> },
  { label: "Training & Staff Augmentation", href: "/services/training-staff-augmentation", angleDeg: 45, illustration: <StaffIcon /> },
  { label: "SEO Services", href: "/services/seo-services", angleDeg: 90, illustration: <SeoIcon /> },
  { label: "AI Solutions", href: "/services/ai-portfolio", angleDeg: 135, illustration: <AiIcon /> },
  { label: "Digital Marketing & Brand", href: "/services/digital-marketing-brand-development", angleDeg: 180, illustration: <MarketingIcon /> },
  { label: "IT Strategy & Implementation", href: "/services/it-strategy-implementation", angleDeg: 225, illustration: <StrategyIcon /> },
];

// Nodes sit exactly halfway between consecutive cards (22.5° offset)
const NODE_ANGLES = [-67.5, -22.5, 22.5, 67.5, 112.5, 157.5, 202.5, 247.5];

export function HeroServicesOrbit3D({ className }: { className?: string }) {
  const { tPhrase } = useI18n();
  const [isOrbitPaused, setIsOrbitPaused] = React.useState(false);

  return (
    <div
      className={cn(
        "relative flex items-center justify-center select-none max-w-full overflow-visible",
        "w-[min(calc(100vw-8px),400px)] aspect-square sm:aspect-auto sm:w-[500px] sm:h-[500px] lg:w-[600px] lg:h-[600px] xl:w-[650px] xl:h-[650px]",
        className
      )}
      onMouseLeave={() => setIsOrbitPaused(false)}
    >
      {/* Subtle Concentric Depth Rings */}
      <div className="absolute inset-0 rounded-full bg-radial from-[#F7D7B0]/30 via-[#F7D7B0]/10 to-transparent pointer-events-none" />
      <div className="absolute inset-[4%] rounded-full border border-[#F7D7B0]/45 pointer-events-none" />
      <div className="absolute inset-[15%] sm:inset-[14%] rounded-full border-[1.5px] border-[#F15E1C]/45 shadow-[0_0_24px_rgba(241,94,28,0.12)] pointer-events-none" />
      <div className="absolute inset-[25%] rounded-full border border-[#F7D7B0]/70 pointer-events-none" />

      {/* Rotating Orbit Track with 8 Nodes & 8 Upright Horizontal Service Cards */}
      <div
        style={{ animationPlayState: isOrbitPaused ? "paused" : "running" }}
        className="absolute inset-[15%] sm:inset-[14%] rounded-full will-change-transform animate-[orbitSpin_52s_linear_infinite] motion-reduce:animate-none pointer-events-none"
      >
        {/* Small Glowing Orange Nodes between cards */}
        {NODE_ANGLES.map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const left = 50 + 50 * Math.cos(rad);
          const top = 50 + 50 * Math.sin(rad);
          return (
            <span
              key={`node-${deg}`}
              style={{
                left: `${left}%`,
                top: `${top}%`,
                transform: "translate(-50%, -50%)",
              }}
              className="absolute w-2.5 h-2.5 rounded-full bg-[#F15E1C] shadow-[0_0_10px_rgba(241,94,28,0.65)]"
            />
          );
        })}

        {/* 8 Horizontal Rounded White Service Cards — clickable links */}
        {SERVICE_CARDS.map((card) => {
          const rad = (card.angleDeg * Math.PI) / 180;
          const left = 50 + 50 * Math.cos(rad);
          const top = 50 + 50 * Math.sin(rad);

          return (
            <div
              key={card.label}
              style={{
                left: `${left}%`,
                top: `${top}%`,
                transform: "translate(-50%, -50%)",
              }}
              className="absolute pointer-events-auto"
            >
              {/* Counter-rotation keeps card & text upright at all times */}
              <div
                style={{ animationPlayState: isOrbitPaused ? "paused" : "running" }}
                className="will-change-transform animate-[orbitCounterSpin_52s_linear_infinite] motion-reduce:animate-none"
              >
                <Link
                  href={card.href}
                  aria-label={tPhrase(card.label)}
                  onMouseEnter={() => setIsOrbitPaused(true)}
                  onFocus={() => setIsOrbitPaused(true)}
                  onBlur={() => setIsOrbitPaused(false)}
                  onClick={() => setIsOrbitPaused(true)}
                  className="group flex items-center gap-1.5 sm:gap-2.5 px-2 sm:px-3.5 rounded-xl sm:rounded-2xl bg-[#FFFFFF] dark:bg-[#1b2823] border border-[#F7D7B0]/85 dark:border-[#2a3c35] shadow-[0_10px_24px_-8px_rgba(22,34,29,0.12)] w-[112px] min-[375px]:w-[120px] min-[414px]:w-[128px] h-[48px] min-[375px]:h-[50px] sm:w-[162px] sm:h-[64px] lg:w-[178px] lg:h-[68px] transition-all duration-250 hover:-translate-y-0.5 hover:bg-[#FFF5EC] hover:border-[#F15E1C] hover:shadow-[0_14px_28px_-10px_rgba(241,94,28,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F15E1C]"
                >
                  <div className="w-6 h-6 sm:w-9 sm:h-9 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full transition-transform duration-250 group-hover:scale-105">
                    {card.illustration}
                  </div>
                  <span className="h-5 sm:h-7 w-[1px] bg-[#F7D7B0]/80 shrink-0" aria-hidden="true" />
                  <span className="text-[8.5px] min-[375px]:text-[9px] sm:text-[11px] lg:text-[11.5px] font-extrabold text-[#16221D] dark:text-[#FFFFFF] group-hover:text-[#F15E1C] leading-[1.15] text-left transition-colors">
                    {tPhrase(card.label)}
                  </span>
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Stationary Central Official Arav Innovations Logo Hub */}
      <div className="relative z-10 w-[112px] h-[112px] min-[375px]:w-[126px] min-[375px]:h-[126px] sm:w-[178px] sm:h-[178px] lg:w-[204px] lg:h-[204px] rounded-full bg-gradient-to-br from-[#FFFFFF] via-[#FEFAF5] to-[#F7D7B0]/35 dark:from-[#1b2823] dark:to-[#16221d] border border-[#F7D7B0]/80 dark:border-[#F15E1C]/40 shadow-[0_20px_48px_-12px_rgba(241,94,28,0.2)] flex items-center justify-center p-3.5 sm:p-6">
        <div className="relative w-full h-full">
          <Image
            src="/logos/arav-logo.png"
            alt="Arav Innovations"
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 640px) 120px, 186px"
            className="object-contain"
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
