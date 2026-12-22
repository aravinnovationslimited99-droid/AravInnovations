"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, Quote, Star, MapPin } from "lucide-react";
import type { Testimonial } from "@/data/testimonials";
import { cn } from "@/lib/utils";

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || "")
    .join("");
}

export function TestimonialsShowcaseClient({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const total = testimonials.length;
  const [featuredIdx, setFeaturedIdx] = React.useState(0);
  const [carouselStart, setCarouselStart] = React.useState(0);
  const [isFeaturedPaused, setIsFeaturedPaused] = React.useState(false);
  const [isCarouselPaused, setIsCarouselPaused] = React.useState(false);

  // Featured auto-rotate every 3s
  React.useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (isFeaturedPaused || prefersReducedMotion || total <= 1) return;
    const timer = setInterval(() => {
      setFeaturedIdx((prev) => (prev + 1) % total);
    }, 3000);
    return () => clearInterval(timer);
  }, [isFeaturedPaused, total]);

  // Bottom carousel auto-advance every 3s
  React.useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (isCarouselPaused || prefersReducedMotion || total <= 1) return;
    const timer = setInterval(() => {
      setCarouselStart((prev) => (prev + 1) % total);
    }, 3000);
    return () => clearInterval(timer);
  }, [isCarouselPaused, total]);

  if (total === 0) return null;

  const active = testimonials[featuredIdx];
  const visibleCards = Array.from({ length: Math.min(4, total) }, (_, i) => {
    return testimonials[(carouselStart + i) % total];
  });

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Compact Centered Header */}
      <div className="text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-3 mb-2">
          <span className="w-10 h-[1px] bg-[#F15E1C]/50" />
          <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#F15E1C]">
            TESTIMONIALS
          </span>
          <span className="w-10 h-[1px] bg-[#F15E1C]/50" />
        </div>

        <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[46px] text-[#16221D] dark:text-[#FFFFFF] tracking-tight leading-[1.08]">
          Trusted by Innovators, Teams and{" "}
          <span className="text-[#F15E1C]">Businesses</span>
        </h1>

        <p className="mt-2 text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4]">
          Read verified feedback from engineering leaders, CTOs, and growth executives who have partnered with Arav Innovations across India and the United Arab Emirates.
        </p>
      </div>

      {/* Featured Testimonial Highlight Card */}
      <div
        className="relative flex items-center justify-center gap-3 sm:gap-5"
        onMouseEnter={() => setIsFeaturedPaused(true)}
        onMouseLeave={() => setIsFeaturedPaused(false)}
      >
        <button
          type="button"
          onClick={() => setFeaturedIdx((p) => (p - 1 + total) % total)}
          aria-label="Previous testimonial"
          className="hidden sm:flex shrink-0 w-11 h-11 rounded-full bg-white dark:bg-[#1b2823] border border-[#F7D7B0] dark:border-[#2a3c35] shadow-md items-center justify-center text-[#F15E1C] hover:bg-[#F15E1C] hover:text-white transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="w-full rounded-[30px] bg-white dark:bg-[#1b2823] border-[1.5px] border-[#F7D7B0] dark:border-[#2a3c35] shadow-[0_22px_56px_-14px_rgba(241,94,28,0.18)] p-7 sm:p-10 lg:p-12 min-h-[310px] sm:min-h-[340px] flex items-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-center w-full"
            >
              {/* Left Initials Avatar */}
              <div className="md:col-span-3 flex justify-center md:justify-start">
                <div className="relative w-40 h-40 sm:w-52 sm:h-52 lg:w-56 lg:h-56 rounded-[28px] bg-gradient-to-br from-[#F15E1C] via-[#F48A55] to-[#F7D7B0] shadow-[0_20px_42px_-12px_rgba(241,94,28,0.38)] flex items-center justify-center rotate-[-3deg]">
                  <div className="w-full h-full rounded-[28px] bg-gradient-to-tr from-[#16221D]/10 to-transparent flex items-center justify-center rotate-[3deg]">
                    <span className="font-display font-extrabold text-5xl sm:text-6xl text-white tracking-tight">
                      {getInitials(active.author)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Quote & Author */}
              <div className="md:col-span-9 flex flex-col justify-between space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <Quote className="w-9 h-9 text-[#F7D7B0] fill-[#F7D7B0]/40" />
                  {active.rating > 0 && (
                    <div className="flex items-center gap-1 text-[#F15E1C]">
                      {Array.from({ length: active.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  )}
                </div>

                <blockquote className="text-base sm:text-lg lg:text-[21px] font-semibold text-[#16221D] dark:text-[#FFFFFF] leading-relaxed">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>

                <div className="pt-3 border-t border-[#F7D7B0]/60 dark:border-[#2a3c35] flex flex-wrap items-center justify-between gap-3">
                  <div className="pl-3 border-l-[3px] border-[#F15E1C]">
                    <div className="font-display font-extrabold text-base sm:text-lg text-[#16221D] dark:text-[#FFFFFF]">
                      {active.author}
                    </div>
                    <div className="text-xs sm:text-sm text-[#4a5c55] dark:text-[#d3eee4]">
                      {active.designation} &bull;{" "}
                      <span className="font-semibold text-[#16221D] dark:text-[#FFFFFF]">
                        {active.company}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-xs font-semibold">
                    <span className="px-3 py-1 rounded-full bg-[#F7D7B0]/45 text-[#F15E1C]">
                      {active.service}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#4a5c55] dark:text-[#d3eee4]">
                      <MapPin className="w-3.5 h-3.5 text-[#F15E1C]" />
                      {active.location}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={() => setFeaturedIdx((p) => (p + 1) % total)}
          aria-label="Next testimonial"
          className="hidden sm:flex shrink-0 w-11 h-11 rounded-full bg-white dark:bg-[#1b2823] border border-[#F7D7B0] dark:border-[#2a3c35] shadow-md items-center justify-center text-[#F15E1C] hover:bg-[#F15E1C] hover:text-white transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="flex items-center justify-center gap-2">
        {testimonials.map((tItem, idx) => (
          <button
            key={tItem.id}
            type="button"
            onClick={() => setFeaturedIdx(idx)}
            aria-label={`Show testimonial from ${tItem.author}`}
            className={cn(
              "h-2 rounded-full transition-all duration-300 cursor-pointer",
              idx === featuredIdx
                ? "w-7 bg-[#F15E1C]"
                : "w-2 bg-[#F7D7B0] hover:bg-[#F15E1C]/60"
            )}
          />
        ))}
      </div>

      {/* Bottom Auto-Scrolling Carousel: More Customer Experiences */}
      <div
        className="space-y-4 pt-2"
        onMouseEnter={() => setIsCarouselPaused(true)}
        onMouseLeave={() => setIsCarouselPaused(false)}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#16221D] dark:text-[#FFFFFF]">
              More Customer Experiences
            </h2>
            <span className="px-3 py-1 rounded-full bg-[#F7D7B0]/55 text-[#F15E1C] text-xs font-bold tabular-nums">
              {total} Total &bull; {carouselStart + 1}/{total}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsCarouselPaused((p) => !p)}
              aria-label={isCarouselPaused ? "Resume auto-scroll" : "Pause auto-scroll"}
              className="w-9 h-9 rounded-full bg-[#F7D7B0]/55 hover:bg-[#F15E1C] text-[#F15E1C] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              {isCarouselPaused ? (
                <Play className="w-4 h-4 ml-0.5" />
              ) : (
                <Pause className="w-4 h-4" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setCarouselStart((p) => (p - 1 + total) % total)}
              aria-label="Previous cards"
              className="w-9 h-9 rounded-full bg-white dark:bg-[#1b2823] border border-[#F7D7B0] dark:border-[#2a3c35] text-[#16221D] dark:text-[#FFFFFF] hover:border-[#F15E1C] hover:text-[#F15E1C] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setCarouselStart((p) => (p + 1) % total)}
              aria-label="Next cards"
              className="w-9 h-9 rounded-full bg-white dark:bg-[#1b2823] border border-[#F7D7B0] dark:border-[#2a3c35] text-[#16221D] dark:text-[#FFFFFF] hover:border-[#F15E1C] hover:text-[#F15E1C] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleCards.map((item, idx) => (
            <motion.div
              key={`${item.id}-${carouselStart}-${idx}`}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => {
                const realIdx = testimonials.findIndex((t) => t.id === item.id);
                if (realIdx !== -1) setFeaturedIdx(realIdx);
              }}
              className="group h-full min-h-[290px] sm:min-h-[310px] rounded-2xl bg-white dark:bg-[#1b2823] border border-[#F7D7B0] dark:border-[#2a3c35] p-6 flex flex-col justify-between shadow-sm hover:shadow-xl hover:border-[#F15E1C]/60 transition-all duration-300 cursor-pointer"
            >
              <div>
                {item.rating > 0 && (
                  <div className="flex items-center gap-0.5 text-[#F15E1C] mb-3">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                )}
                <p className="text-[13px] sm:text-sm font-medium text-[#16221D]/90 dark:text-[#FFFFFF]/90 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#F7D7B0]/50 dark:border-[#2a3c35] flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#F15E1C] to-[#FAB60A] text-white font-display font-extrabold text-xs flex items-center justify-center shrink-0">
                  {getInitials(item.author)}
                </div>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-[#16221D] dark:text-[#FFFFFF] truncate">
                    {item.author}
                  </div>
                  <div className="text-[11px] text-[#4a5c55] dark:text-[#d3eee4] truncate">
                    {item.designation} &bull; {item.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Complete All Testimonials Grid — All 12 reviews visibly rendered */}
      <div className="space-y-4 pt-4 border-t border-[#F7D7B0]/60 dark:border-[#2a3c35]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#16221D] dark:text-[#FFFFFF]">
            All Customer Reviews
          </h2>
          <span className="px-3 py-1 rounded-full bg-[#2E936F]/12 text-[#2E936F] text-xs font-bold">
            {total} Verified Reviews
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((item, idx) => (
            <div
              key={`all-${item.id}`}
              onClick={() => {
                setFeaturedIdx(idx);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="group rounded-2xl bg-white dark:bg-[#1b2823] border border-[#F7D7B0] dark:border-[#2a3c35] p-6 flex flex-col justify-between shadow-xs hover:shadow-lg hover:border-[#F15E1C]/60 transition-all duration-300 cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  {item.rating > 0 && (
                    <div className="flex items-center gap-0.5 text-[#F15E1C]">
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  )}
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#F15E1C]">
                    {item.service}
                  </span>
                </div>
                <p className="text-sm font-medium text-[#16221D]/90 dark:text-[#FFFFFF]/90 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#F7D7B0]/50 dark:border-[#2a3c35] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#F15E1C] to-[#FAB60A] text-white font-display font-extrabold text-xs flex items-center justify-center shrink-0">
                    {getInitials(item.author)}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#16221D] dark:text-[#FFFFFF] truncate">
                      {item.author}
                    </div>
                    <div className="text-[11px] text-[#4a5c55] dark:text-[#d3eee4] truncate">
                      {item.designation} &bull; {item.company}
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] text-[#4a5c55] dark:text-[#d3eee4] shrink-0">
                  <MapPin className="w-3 h-3 text-[#F15E1C]" />
                  {item.location}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
