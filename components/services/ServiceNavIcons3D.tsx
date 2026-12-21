"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface IconProps {
  className?: string;
}

export function renderService3DIcon(iconName: string, className?: string) {
  const cls = cn("w-6 h-6 shrink-0", className);
  switch (iconName) {
    case "TrendingUp": // Digital Marketing & Brand Development
      return (
        <svg viewBox="0 0 40 40" className={cls} fill="none" aria-hidden="true">
          <path d="M5 17L24 8V26L5 20V17Z" fill="#F15E1C" />
          <ellipse cx="24.5" cy="17" rx="3" ry="9" fill="#FEFAF5" stroke="#F15E1C" strokeWidth="1.8" />
          <rect x="9" y="20" width="4.5" height="9" rx="1.8" transform="rotate(14 9 20)" fill="#2E936F" />
          <circle cx="30" cy="29.5" r="5.8" fill="#F15E1C" />
          <circle cx="30" cy="29.5" r="3.2" fill="#FEFAF5" />
          <circle cx="30" cy="29.5" r="1.4" fill="#2E936F" />
          <path d="M30 12L34.5 9.5M31 17H36M30 21.5L34.5 23.5" stroke="#FAB60A" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );
    case "Compass": // IT Strategy & Implementation
      return (
        <svg viewBox="0 0 40 40" className={cls} fill="none" aria-hidden="true">
          <path d="M18 11C18 8.5 20 6.5 22.8 6.5C25 6.5 26.8 7.8 27.5 9.6C29.8 9.8 31.5 11.6 31.5 13.8C31.5 16 29.8 17.8 27.5 17.8H19.5C17.6 17.8 16 16.3 16 14.4C16 12.7 16.8 11.5 18 11Z" fill="#F7D7B0" stroke="#F15E1C" strokeWidth="1.6" />
          <rect x="7" y="16" width="22" height="5.5" rx="2.5" fill="#2E936F" />
          <circle cx="24" cy="18.75" r="1.2" fill="#FFEC69" />
          <rect x="7" y="23" width="22" height="5.5" rx="2.5" fill="#F15E1C" />
          <circle cx="24" cy="25.75" r="1.2" fill="#FFFFFF" />
          <rect x="7" y="30" width="22" height="5.5" rx="2.5" fill="#2E936F" />
          <circle cx="24" cy="32.75" r="1.2" fill="#FFEC69" />
        </svg>
      );
    case "Code2": // Web & Application Development
      return (
        <svg viewBox="0 0 40 40" className={cls} fill="none" aria-hidden="true">
          <rect x="4" y="9" width="25" height="17" rx="3" fill="#2E936F" />
          <rect x="6" y="11" width="21" height="13" rx="1.5" fill="#FEFAF5" />
          <path d="M12.5 15L9.5 17.5L12.5 20M20.5 15L23.5 17.5L20.5 20M17.5 14L15.5 21" stroke="#F15E1C" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="2" y="26.5" width="27" height="3" rx="1.5" fill="#2E936F" />
          <rect x="25" y="15" width="11" height="19" rx="2.5" fill="#F15E1C" stroke="#FEFAF5" strokeWidth="1.2" />
          <rect x="27" y="17.5" width="7" height="13" rx="1" fill="#FEFAF5" />
          <circle cx="30.5" cy="24" r="2.2" fill="#2E936F" />
        </svg>
      );
    case "ShieldCheck": // Risk, Compliance & Governance
      return (
        <svg viewBox="0 0 40 40" className={cls} fill="none" aria-hidden="true">
          <rect x="6" y="7" width="18" height="24" rx="3" fill="#FEFAF5" stroke="#F7D7B0" strokeWidth="1.6" />
          <rect x="9.5" y="12" width="4" height="4" rx="1" fill="#2E936F" />
          <path d="M15.5 14H20.5" stroke="#F15E1C" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="9.5" y="19" width="4" height="4" rx="1" fill="#2E936F" />
          <path d="M15.5 21H20.5" stroke="#F15E1C" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M26 14L35 17.5V24.5C35 29.8 31 33.8 26 35.5C21 33.8 17 29.8 17 24.5V17.5L26 14Z" fill="#2E936F" stroke="#F15E1C" strokeWidth="2.2" />
          <path d="M22.2 24.8L24.8 27.4L30 22" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "BarChart3": // Audit & Improvement
      return (
        <svg viewBox="0 0 40 40" className={cls} fill="none" aria-hidden="true">
          <rect x="6" y="25" width="5.5" height="9" rx="1.6" fill="#2E936F" />
          <rect x="14" y="20" width="5.5" height="14" rx="1.6" fill="#FAB60A" />
          <rect x="22" y="15" width="5.5" height="19" rx="1.6" fill="#2E936F" />
          <path d="M6 19L14 13.5L20 15.5L28 8M28 8H22.5M28 8V13" stroke="#F15E1C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="27.5" cy="25.5" r="5.5" fill="#FEFAF5" stroke="#F15E1C" strokeWidth="2.2" />
          <path d="M31.5 29.5L35.5 33.5" stroke="#F15E1C" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case "Users2": // Training & Staff Augmentation
      return (
        <svg viewBox="0 0 40 40" className={cls} fill="none" aria-hidden="true">
          <path d="M20 5L30 9.5L20 14L10 9.5L20 5Z" fill="#2E936F" />
          <path d="M28 10.5V15" stroke="#F15E1C" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="10.5" cy="21" r="3.4" fill="#2E936F" />
          <path d="M5 32.5C5 28.8 7.5 26.8 10.5 26.8C13.5 26.8 16 28.8 16 32.5V34H5V32.5Z" fill="#2E936F" />
          <circle cx="29.5" cy="21" r="3.4" fill="#2E936F" />
          <path d="M24 32.5C24 28.8 26.5 26.8 29.5 26.8C32.5 26.8 35 28.8 35 32.5V34H24V32.5Z" fill="#2E936F" />
          <circle cx="20" cy="20" r="4.2" fill="#F15E1C" />
          <path d="M13 33.5C13 29.2 16.2 26.5 20 26.5C23.8 26.5 27 29.2 27 33.5V35H13V33.5Z" fill="#F15E1C" />
        </svg>
      );
    case "Search": // SEO Services
      return (
        <svg viewBox="0 0 40 40" className={cls} fill="none" aria-hidden="true">
          <rect x="5" y="8" width="26" height="20" rx="3.5" fill="#FEFAF5" stroke="#F7D7B0" strokeWidth="1.6" />
          <path d="M5 11.5C5 9.6 6.6 8 8.5 8H27.5C29.4 8 31 9.6 31 11.5V14H5V11.5Z" fill="#2E936F" />
          <text x="15" y="22.5" textAnchor="middle" fill="#2E936F" fontSize="7.5" fontWeight="800" fontFamily="sans-serif">
            SEO
          </text>
          <rect x="11" y="27" width="3.5" height="6" rx="1" fill="#F15E1C" />
          <rect x="16" y="25" width="3.5" height="8" rx="1" fill="#F15E1C" />
          <rect x="21" y="23" width="3.5" height="10" rx="1" fill="#F15E1C" />
          <circle cx="27" cy="21" r="5.5" fill="#FEFAF5" stroke="#F15E1C" strokeWidth="2.3" />
          <path d="M31 25L35.5 29.5" stroke="#F15E1C" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case "Cpu": // AI Solutions
      return (
        <svg viewBox="0 0 40 40" className={cls} fill="none" aria-hidden="true">
          <path
            d="M15 4V9M20 4V9M25 4V9M15 31V36M20 31V36M25 31V36M4 15H9M4 20H9M4 25H9M31 15H36M31 20H36M31 25H36"
            stroke="#F15E1C"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <rect x="9.5" y="9.5" width="21" height="21" rx="4.5" fill="#F15E1C" stroke="#2E936F" strokeWidth="2.2" />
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
    default:
      return null;
  }
}

export function ServiceNavIconBadge({
  iconName,
  isActive,
  className,
}: IconProps & { iconName: string; isActive?: boolean }) {
  return (
    <span
      className={cn(
        "flex items-center justify-center w-9 h-9 rounded-full shrink-0 transition-all duration-300 border",
        isActive
          ? "bg-[#F7D7B0]/65 border-[#F15E1C] shadow-[0_4px_14px_rgba(241,94,28,0.3)] scale-110"
          : "bg-[#FEFAF5] dark:bg-[#1e2d27] border-[#F7D7B0] dark:border-[#ffffff]/15 group-hover:scale-105 group-hover:border-[#F15E1C]/60",
        className
      )}
    >
      {renderService3DIcon(iconName)}
    </span>
  );
}
