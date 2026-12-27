"use client";

import { useI18n } from "@/lib/i18n/I18nProvider";
import * as React from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeaturedProductItem {
  id: string;
  name: string;
  subtitle: string;
  bullets: string[];
  image: string;
  ctaLabel: string;
  externalUrl: string;
  accent: "orange" | "green";
}

const FEATURED_PRODUCTS: FeaturedProductItem[] = [
  {
    id: "omnigrc",
    name: "OMNiGRC",
    subtitle: "Continuous Governance, Risk & Compliance for Enterprises and MSSPs",
    bullets: [
      "Replace fragmented spreadsheets & manual evidence",
      "Multi-tenant GRC platform for compliance tracking",
      "Audit readiness across multiple frameworks",
    ],
    image: "/images/Homepage/Featured Products/OMNiGRC GRC Dashboard with Security Cards.png",
    ctaLabel: "Visit omnigrc.co →",
    externalUrl: "https://omnigrc.co",
    accent: "green",
  },
  {
    id: "astrav",
    name: "Astrav",
    subtitle: "Executive Command & Project Execution Platform",
    bullets: [
      "Real-time visibility into strategic initiatives",
      "Cross-functional execution & accountability",
      "One unified executive workspace",
    ],
    image: "/images/Homepage/Featured Products/Astrav Executive Office Dashboard at Sunset.png",
    ctaLabel: "Visit getastrav.com →",
    externalUrl: "https://getastrav.com",
    accent: "orange",
  },
  {
    id: "astrobeams",
    name: "AstroBeams",
    subtitle: "AI-Powered Astrology & Spiritual Guidance",
    bullets: [
      "Personalized astrology experiences",
      "Spiritual insights & guidance",
      "Accessible digital astrology platform",
    ],
    image: "/images/Homepage/Featured Products/Astrobeams.png",
    ctaLabel: "Visit AstroBeams",
    externalUrl: "https://astrobeams.in",
    accent: "green",
  },
  {
    id: "astrobeams-ai",
    name: "AstroBeams AI",
    subtitle: "AI-Powered Astrology & Guidance Platform",
    bullets: [
      "AI-powered astrology insights",
      "Personalized guidance & recommendations",
      "Intelligent user experiences",
    ],
    image: "/images/Homepage/Featured Products/AstroBeams AI Cosmic Guide.png",
    ctaLabel: "Explore AstroBeams AI",
    externalUrl: "https://astrobeams.store",
    accent: "orange",
  },
  {
    id: "fash",
    name: "FashAI Universal",
    subtitle: "International Luxury Fashion & Events Platform",
    bullets: [
      "Luxury fashion discovery",
      "Fashion events & experiences",
      "International fashion ecosystem",
    ],
    image: "/images/Homepage/Featured Products/FashAI Universal.png",
    ctaLabel: "Explore FashAI Universal",
    externalUrl: "https://www.fashaiuniversal.com/",
    accent: "orange",
  },
];

function getRelativeOffset(idx: number, activeIdx: number, total: number): number {
  let diff = idx - activeIdx;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export function ProductEcosystemSection() {
  const { tPhrase } = useI18n();
  const [activeIndex, setActiveIndex] = React.useState<number>(2);
  const [isPaused, setIsPaused] = React.useState<boolean>(false);
  const total = FEATURED_PRODUCTS.length;

  React.useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (isPaused || prefersReducedMotion) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 2500);

    return () => clearInterval(timer);
  }, [isPaused, total]);

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section
      id="products"
      aria-labelledby="featured-products-heading"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full py-3 sm:py-4 px-4 sm:px-8 lg:px-12 bg-[#fefaf5] dark:bg-[#16221d] text-[#16221d] dark:text-[#ffffff] overflow-hidden"
    >
      {/* Subtle decorative corner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 w-64 h-64 rounded-full bg-[#f7d7b0]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-[#f15e1c]/10 blur-3xl"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto">
        {/* Compact Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-3 sm:mb-4">
          <div className="inline-flex items-center gap-3 mb-2">
            <span className="w-10 h-[1px] bg-[#f15e1c]/60" />
            <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#f15e1c]">
              {tPhrase("Explore Our Product Ecosystem")}
            </span>
            <span className="w-10 h-[1px] bg-[#f15e1c]/60" />
          </div>

          <h2
            id="featured-products-heading"
            className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[46px] text-[#16221d] dark:text-[#ffffff] tracking-tight leading-[1.08]"
          >
            {tPhrase("Featured")} <span className="text-[#f15e1c]">{tPhrase("Products")}</span>
          </h2>

          <p className="mt-1.5 text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4]">
            {tPhrase("Explore our flagship products built by Arav Innovations")}
          </p>
        </div>

        {/* 5-Card Overlapping 3D Carousel */}
        <div
          className="relative flex items-center justify-center h-[450px] sm:h-[475px] lg:h-[505px]"
          style={{ perspective: "1400px" }}
        >
          {/* Left Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous product"
            className="hidden sm:flex absolute left-0 lg:left-2 z-40 w-10 h-10 rounded-full bg-[#ffffff] dark:bg-[#1b2823] border border-[#f7d7b0] dark:border-[#2a3c35] shadow-md items-center justify-center text-[#f15e1c] hover:bg-[#f15e1c] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Cards Stage */}
          <div className="relative w-full h-full flex items-center justify-center">
            {FEATURED_PRODUCTS.map((product, idx) => {
              const offset = getRelativeOffset(idx, activeIndex, total);
              const isActive = offset === 0;
              const absOffset = Math.abs(offset);
              const isGreen = product.accent === "green";

              const translateX = offset * 285;
              const scale = isActive ? 1.05 : absOffset === 1 ? 0.89 : 0.76;
              const rotateY = offset * -10;
              const zIndex = 30 - absOffset * 10;
              const opacity = isActive ? 1 : absOffset === 1 ? 0.94 : 0.78;

              return (
                <div
                  key={product.id}
                  onClick={() => {
                    if (!isActive) setActiveIndex(idx);
                  }}
                  style={{
                    transform: `translate3d(${translateX}px, ${isActive ? -6 : 6}px, ${
                      -absOffset * 70
                    }px) scale(${scale}) rotateY(${rotateY}deg)`,
                    zIndex,
                    opacity,
                  }}
                  className={cn(
                    "absolute w-[290px] sm:w-[330px] lg:w-[365px] xl:w-[385px] transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
                    absOffset >= 2 ? "hidden md:block" : "block"
                  )}
                >
                  <div
                    className={cn(
                      "group flex flex-col justify-between rounded-[22px] bg-[#ffffff] dark:bg-[#1b2823] p-5 transition-all duration-300",
                      isActive
                        ? "border-[1.5px] border-[#f15e1c]/55 shadow-[0_22px_48px_-12px_rgba(241,94,28,0.26)]"
                        : "border border-[#f7d7b0] dark:border-[#2a3c35] shadow-[0_12px_28px_-12px_rgba(22,34,29,0.14)] hover:border-[#f15e1c]/60"
                    )}
                  >
                    {/* Title & Bullets */}
                    <div>
                      <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#16221d] dark:text-[#ffffff] leading-tight">
                        {product.name}
                      </h3>
                      <p className="mt-0.5 text-[11px] font-semibold text-[#f15e1c]">
                        {tPhrase(product.subtitle)}
                      </p>

                      <ul className="mt-2.5 space-y-1">
                        {product.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-1.5 text-[11px] text-[#4a5c55] dark:text-[#d3eee4] leading-snug"
                          >
                            <CheckCircle2
                              className={cn(
                                "w-3.5 h-3.5 shrink-0 mt-0.5",
                                isGreen ? "text-[#2e936f]" : "text-[#f15e1c]"
                              )}
                            />
                            <span>{tPhrase(bullet)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Product Visual */}
                    <div className="relative my-2.5 w-full h-[180px] sm:h-[200px] lg:h-[220px] rounded-xl overflow-hidden bg-[#fefaf5] dark:bg-[#16221d] border border-[#f7d7b0]/50 dark:border-[#2a3c35]">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 290px, (max-width: 1024px) 330px, 385px"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>

                    {/* Direct External Website CTA */}
                    <a
                      href={product.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${product.ctaLabel} (opens in a new tab)`}
                      onClick={(e) => e.stopPropagation()}
                      className={cn(
                        "w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold text-white transition-all duration-200",
                        isGreen
                          ? "bg-[#2e936f] hover:bg-[#247a5b] shadow-sm shadow-[#2e936f]/25"
                          : "bg-[#f15e1c] hover:bg-[#d94e10] shadow-sm shadow-[#f15e1c]/25"
                      )}
                    >
                      <span>{tPhrase(product.ctaLabel)}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next product"
            className="hidden sm:flex absolute right-0 lg:right-2 z-40 w-10 h-10 rounded-full bg-[#ffffff] dark:bg-[#1b2823] border border-[#f7d7b0] dark:border-[#2a3c35] shadow-md items-center justify-center text-[#f15e1c] hover:bg-[#f15e1c] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="mt-2.5 flex items-center justify-center gap-2">
          {FEATURED_PRODUCTS.map((product, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={product.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show ${product.name}`}
                className={cn(
                  "h-2 rounded-full transition-all duration-300 cursor-pointer",
                  isActive
                    ? "w-7 bg-[#f15e1c]"
                    : "w-2 bg-[#f7d7b0] hover:bg-[#f15e1c]/50"
                )}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
