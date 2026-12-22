"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface IllustrationProps {
  className?: string;
}

export function OmniGrcIllustration({ className }: IllustrationProps) {
  return (
    <div className={cn("relative w-full h-full flex items-center justify-center", className)}>
      <Image
        src="/images/platforms/omnigrc.jpg"
        alt="OMNiGRC Compliance Dashboard"
        fill
        sizes="(max-width: 768px) 280px, 320px"
        className="object-contain mix-blend-multiply dark:mix-blend-normal rounded-xl"
      />
    </div>
  );
}

export function AstravIllustration({ className }: IllustrationProps) {
  return (
    <div className={cn("relative w-full h-full flex items-center justify-center", className)}>
      <Image
        src="/images/platforms/astrav.jpg"
        alt="Astrav Goal-Driven Organization OS"
        fill
        sizes="(max-width: 768px) 140px, 170px"
        className="object-contain mix-blend-multiply dark:mix-blend-normal rounded-xl"
      />
    </div>
  );
}

export function AstroBeamsAiIllustration({ className }: IllustrationProps) {
  return (
    <div className={cn("relative w-full h-full flex items-center justify-center", className)}>
      <Image
        src="/images/platforms/astrobeams-ai.jpg"
        alt="AstroBeams AI Zodiac Consultation"
        fill
        sizes="(max-width: 768px) 130px, 160px"
        className="object-contain mix-blend-multiply dark:mix-blend-normal rounded-xl"
      />
    </div>
  );
}

export function AstroBeamsIllustration({ className }: IllustrationProps) {
  return (
    <div className={cn("relative w-full h-full flex items-center justify-center", className)}>
      <Image
        src="/images/platforms/astrobeams.jpg"
        alt="AstroBeams Cosmic Guidance Reports"
        fill
        sizes="(max-width: 768px) 130px, 160px"
        className="object-contain mix-blend-multiply dark:mix-blend-normal rounded-xl"
      />
    </div>
  );
}

export function FashIllustration({ className }: IllustrationProps) {
  return (
    <div className={cn("relative w-full h-full flex items-center justify-center", className)}>
      <Image
        src="/images/platforms/fash.jpg"
        alt="FashAI Universal Runway & Event Production"
        fill
        sizes="(max-width: 768px) 130px, 160px"
        className="object-contain mix-blend-multiply dark:mix-blend-normal rounded-xl"
      />
    </div>
  );
}
