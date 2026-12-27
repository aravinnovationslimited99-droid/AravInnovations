"use client";

import * as React from "react";
import Image from "next/image";
import gsap from "gsap";

interface CinematicBrandIntroProps {
  onComplete?: () => void;
}

export function CinematicBrandIntro({ onComplete }: CinematicBrandIntroProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const humanHandRef = React.useRef<HTMLDivElement | null>(null);
  const robotHandRef = React.useRef<HTMLDivElement | null>(null);
  const pulseRef = React.useRef<HTMLDivElement | null>(null);
  const ringRef = React.useRef<HTMLDivElement | null>(null);

  const [isVisible, setIsVisible] = React.useState<boolean>(false);

  const finishIntro = React.useCallback(() => {
    setIsVisible(false);
    onComplete?.();
  }, [onComplete]);

  React.useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      onComplete?.();
      return;
    }

    setIsVisible(true);
  }, [onComplete]);

  React.useEffect(() => {
    if (!isVisible || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: finishIntro,
      });

      // Start hands well off the left & right viewport edges
      gsap.set(humanHandRef.current, {
        xPercent: -68,
        y: 12,
        z: -140,
        rotateY: 18,
        rotateX: 4,
        scale: 1.0,
        opacity: 1,
        force3D: true,
      });
      gsap.set(robotHandRef.current, {
        xPercent: 68,
        y: -12,
        z: -140,
        rotateY: -18,
        rotateX: -4,
        scale: 1.0,
        opacity: 1,
        force3D: true,
      });
      gsap.set([pulseRef.current, ringRef.current], {
        scale: 0,
        opacity: 0,
        force3D: true,
      });

      // Smooth continuous 3D motion: enter → touch precisely at center → brief hold → exit
      tl.to(
        humanHandRef.current,
        {
          keyframes: [
            {
              xPercent: -6,
              y: 2,
              z: -15,
              rotateY: 4,
              rotateX: 1,
              scale: 1.02,
              duration: 0.62,
              ease: "power2.out",
            },
            {
              xPercent: 11,
              y: 0,
              z: 35,
              rotateY: 0,
              rotateX: 0,
              rotateZ: 0,
              scale: 1.04,
              duration: 0.38,
              ease: "sine.inOut",
            },
            {
              xPercent: 11.4,
              y: 0,
              z: 36,
              rotateZ: 0.4,
              scale: 1.035,
              duration: 0.14,
              ease: "sine.inOut",
            },
            {
              xPercent: -68,
              y: 12,
              z: -120,
              rotateY: -14,
              rotateX: -2,
              rotateZ: -2.2,
              scale: 0.98,
              opacity: 0,
              duration: 0.86,
              ease: "power2.in",
            },
          ],
        },
        0
      )
        .to(
          robotHandRef.current,
          {
            keyframes: [
              {
                xPercent: 6,
                y: -2,
                z: -15,
                rotateY: -4,
                rotateX: -1,
                scale: 1.02,
                duration: 0.62,
                ease: "power2.out",
              },
              {
                xPercent: -11,
                y: 0,
                z: 35,
                rotateY: 0,
                rotateX: 0,
                rotateZ: 0,
                scale: 1.04,
                duration: 0.38,
                ease: "sine.inOut",
              },
              {
                xPercent: -11.4,
                y: 0,
                z: 36,
                rotateZ: -0.4,
                scale: 1.035,
                duration: 0.14,
                ease: "sine.inOut",
              },
              {
                xPercent: 68,
                y: -12,
                z: -120,
                rotateY: 14,
                rotateX: 2,
                rotateZ: 2.2,
                scale: 0.98,
                opacity: 0,
                duration: 0.86,
                ease: "power2.in",
              },
            ],
          },
          0
        )
        // Subtle warm orange-white contact illumination at fingertip touch (~0.98s)
        .to(
          pulseRef.current,
          {
            keyframes: [
              { scale: 1.35, opacity: 0.95, duration: 0.18, ease: "power2.out" },
              { scale: 2.1, opacity: 0, duration: 0.38, ease: "power2.in" },
            ],
          },
          0.98
        )
        .to(
          ringRef.current,
          {
            keyframes: [
              { scale: 2.0, opacity: 0.55, duration: 0.32, ease: "power2.out" },
              { scale: 3.1, opacity: 0, duration: 0.42, ease: "power2.out" },
            ],
          },
          1.0
        )
        // Smoothly clear the background blur and reveal homepage
        .to(
          containerRef.current,
          {
            backdropFilter: "blur(0px)",
            opacity: 0,
            duration: 0.45,
            ease: "power2.out",
          },
          1.6
        );
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, [isVisible, finishIntro]);

  if (!isVisible) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[90] flex items-center justify-center overflow-hidden bg-[#fefaf5]/35 backdrop-blur-[8px] select-none pointer-events-auto"
      style={{ perspective: "1400px" }}
    >
      {/* Full-width edge-to-edge 3D Hand Interaction Stage */}
      <div
        className="relative w-full h-[380px] sm:h-[480px] md:h-[560px] flex items-center justify-center"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Human Hand (Left) */}
        <div
          ref={humanHandRef}
          className="absolute -left-[6vw] sm:-left-[4vw] w-[62vw] sm:w-[56vw] max-w-[780px] h-full will-change-transform drop-shadow-[0_24px_36px_rgba(22,34,29,0.18)]"
        >
          <Image
            src="/images/intro/human-hand.png"
            alt=""
            fill
            decoding="async"
            sizes="(max-width: 768px) 62vw, 56vw"
            className="object-contain object-left scale-[1.08] origin-left"
          />
        </div>

        {/* Robotic Hand (Right) */}
        <div
          ref={robotHandRef}
          className="absolute -right-[6vw] sm:-right-[4vw] w-[62vw] sm:w-[56vw] max-w-[780px] h-full will-change-transform drop-shadow-[0_24px_36px_rgba(22,34,29,0.18)]"
        >
          <Image
            src="/images/intro/robot-hand.png"
            alt=""
            fill
            decoding="async"
            sizes="(max-width: 768px) 62vw, 56vw"
            className="object-contain object-right scale-[1.08] origin-right"
          />
        </div>

        {/* Subtle Contact Light Pulse & Expanding Ring */}
        <div
          ref={pulseRef}
          className="pointer-events-none absolute w-16 h-16 rounded-full bg-radial from-[#ffffff] via-[#ffec69] to-[#f15e1c]/0"
        />
        <div
          ref={ringRef}
          className="pointer-events-none absolute w-24 h-24 rounded-full border border-[#f15e1c]/55"
        />
      </div>
    </div>
  );
}
