"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  variant?: "header" | "footer";
}

export function BrandLogo({ className, variant = "header" }: BrandLogoProps) {
  if (variant === "footer") {
    return (
      <Link
        href="/"
        className={cn(
          "inline-flex flex-col items-start gap-1.5 group select-none transition-transform hover:scale-[1.01] shrink-0 text-left",
          className
        )}
        aria-label="Arav Innovations - Technology & Digital Transformation"
      >
        <div className="relative w-48 sm:w-60 h-14 sm:h-16 flex items-center justify-center shrink-0">
          <Image
            src="/logos/arav-logo.png"
            alt="Arav Innovations Logo"
            fill
            sizes="(max-width: 640px) 192px, 240px"
            className="object-contain object-left"
          />
        </div>
        <div className="space-y-0.5 sm:space-y-1">
          <span className="text-xl sm:text-2xl lg:text-3xl font-extrabold font-display text-white uppercase tracking-wider block leading-none">
            ARAV INNOVATIONS
          </span>
          <span className="text-[11px] sm:text-xs font-mono text-[#ffec69] font-bold block uppercase tracking-wider">
            Architecting Tomorrow, Today
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center group select-none transition-transform hover:scale-[1.02] shrink-0 text-left",
        className
      )}
      aria-label="Arav Innovations - Technology & Digital Transformation"
    >
      <div className="relative flex items-center -ml-4 sm:ml-0 w-[132px] min-[390px]:w-[148px] min-[414px]:w-[162px] h-[60px] scale-[1.15] sm:scale-100 origin-left sm:w-52 md:w-56 sm:h-12 md:h-14">
        <Image
          src="/logos/arav-logo.png"
          alt="Arav Innovations Logo"
          fill
          sizes="(max-width: 640px) 192px, 224px"
          className="object-contain object-left"
          priority
        />
      </div>
    </Link>
  );
}
