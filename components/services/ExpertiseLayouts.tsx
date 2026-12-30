"use client";

import * as React from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface ExpertiseItem {
  id?: string;
  num?: string;
  title: string;
  subtitle?: string;
  description: string;
  badge?: string;
  tags?: string[];
  href?: string;
  icon?: React.ReactNode;
}

/* -------------------------------------------------------------------------- */
/* 1. BENTO SHOWCASE GRID                                                     */
/* -------------------------------------------------------------------------- */
export function BentoShowcaseGrid({
  items,
  className,
}: {
  items: ExpertiseItem[];
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const shouldReduceMotion = useReducedMotion();

  const isFour = items.length === 4;

  return (
    <div
      ref={ref}
      className={cn(
        "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5",
        className
      )}
    >
      {items.map((item, idx) => {
        const isHero = idx === 0;
        const isWideBottom = !isFour && idx === items.length - 1 && items.length === 6;

        // Balanced bento spans
        const spanClass = isFour
          ? isHero
            ? "md:col-span-2 lg:col-span-6 lg:row-span-2"
            : idx === 1
              ? "lg:col-span-6"
              : "lg:col-span-3"
          : isHero
            ? "md:col-span-2 lg:col-span-6 lg:row-span-2"
            : isWideBottom
              ? "md:col-span-2 lg:col-span-6"
              : "lg:col-span-3";

        const isDarkFeature = isHero;

        const cardBody = (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            animate={
              shouldReduceMotion || isInView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 18 }
            }
            transition={{
              duration: 0.48,
              delay: shouldReduceMotion ? 0 : idx * 0.07,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            className={cn(
              "group relative h-full overflow-hidden rounded-2xl border p-5 sm:p-6 transition-all duration-300 flex flex-col justify-between text-left",
              isDarkFeature
                ? "bg-[#16221D] text-white border-[#2E936F]/40 shadow-[0_18px_38px_-14px_rgba(22,34,29,0.4)] hover:border-[#F15E1C]"
                : "bg-white dark:bg-[#1B2823] border-[#F7D7B0] dark:border-[#2E936F]/25 shadow-xs hover:border-[#F15E1C] hover:shadow-[0_12px_28px_-12px_rgba(241,94,28,0.22)]"
            )}
          >
            {/* Subtle radial corner highlight on hero card */}
            {isDarkFeature && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#F15E1C]/20 blur-2xl"
              />
            )}

            <div className="relative z-10 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  {item.num && (
                    <span
                      className={cn(
                        "text-xs font-mono font-bold tracking-wider px-2.5 py-0.5 rounded-full",
                        isDarkFeature
                          ? "bg-[#F15E1C] text-white"
                          : "bg-[#FEFAF5] dark:bg-[#16221D] text-[#F15E1C] border border-[#F7D7B0] dark:border-[#F15E1C]/30"
                      )}
                    >
                      {item.num}
                    </span>
                  )}
                  {item.badge && (
                    <span
                      className={cn(
                        "text-[11px] font-mono font-bold uppercase tracking-wider",
                        isDarkFeature ? "text-[#D3EEE4]" : "text-[#2E936F]"
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>

                {item.icon && (
                  <div
                    className={cn(
                      "p-2.5 rounded-xl border transition-transform duration-300 group-hover:scale-110",
                      isDarkFeature
                        ? "bg-white/10 border-white/15 text-white"
                        : "bg-[#FEFAF5] dark:bg-[#16221D] border-[#F7D7B0] dark:border-[#2E936F]/30"
                    )}
                  >
                    {item.icon}
                  </div>
                )}
              </div>

              <h3
                className={cn(
                  "font-extrabold font-display tracking-tight transition-colors",
                  isDarkFeature
                    ? "text-xl sm:text-2xl text-white group-hover:text-[#FFEC69]"
                    : "text-base sm:text-lg text-[#16221D] dark:text-white group-hover:text-[#F15E1C]"
                )}
              >
                {item.title}
              </h3>

              {item.subtitle && (
                <p
                  className={cn(
                    "text-xs font-mono font-bold",
                    isDarkFeature ? "text-[#F7D7B0]" : "text-[#2E936F]"
                  )}
                >
                  {item.subtitle}
                </p>
              )}

              <p
                className={cn(
                  "leading-relaxed font-medium",
                  isDarkFeature
                    ? "text-sm text-[#D3EEE4] max-w-lg"
                    : "text-xs sm:text-[13px] text-[#4A5C55] dark:text-[#D3EEE4]/90"
                )}
              >
                {item.description}
              </p>
            </div>

            {(item.tags && item.tags.length > 0) || item.href ? (
              <div className="relative z-10 pt-4 mt-3 border-t border-current/10 flex flex-wrap items-center justify-between gap-2">
                {item.tags && (
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className={cn(
                          "text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md",
                          isDarkFeature
                            ? "bg-white/10 text-white"
                            : "bg-[#FEFAF5] dark:bg-[#16221D] text-[#4A5C55] dark:text-[#D3EEE4] border border-[#F7D7B0]/70 dark:border-[#2E936F]/25"
                        )}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                {item.href && (
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 text-xs font-mono font-bold ml-auto",
                      isDarkFeature ? "text-[#FFEC69]" : "text-[#F15E1C]"
                    )}
                  >
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                )}
              </div>
            ) : null}
          </motion.div>
        );

        return (
          <div key={idx} className={spanClass}>
            {item.href ? (
              <Link href={item.href} className="block h-full">
                {cardBody}
              </Link>
            ) : (
              cardBody
            )}
          </div>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. ASYMMETRIC FEATURE SHOWCASE                                             */
/* -------------------------------------------------------------------------- */
export function AsymmetricFeatureShowcase({
  items,
  spotlightLabel = "CAPABILITY SPOTLIGHT",
  className,
}: {
  items: ExpertiseItem[];
  spotlightLabel?: string;
  className?: string;
}) {
  const [activeIdx, setActiveIdx] = React.useState(0);
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();

  const active = items[activeIdx] ?? items[0];

  return (
    <div
      ref={ref}
      className={cn(
        "grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch",
        className
      )}
    >
      {/* Left Prominent Interactive Spotlight */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        animate={
          shouldReduceMotion || isInView
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 18 }
        }
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="lg:col-span-5 relative overflow-hidden rounded-3xl bg-[#16221D] text-white border border-[#2E936F]/35 p-6 sm:p-8 flex flex-col justify-between shadow-[0_22px_44px_-16px_rgba(22,34,29,0.45)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#F15E1C]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-56 h-56 rounded-full bg-[#2E936F]/20 blur-3xl"
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={activeIdx}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 space-y-5"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold tracking-widest uppercase text-[#FFEC69] bg-white/10 px-3 py-1 rounded-full border border-white/10">
                <Sparkles className="w-3 h-3 text-[#F15E1C]" />
                {spotlightLabel}
              </span>
              <span className="text-3xl font-extrabold font-display text-white/25">
                {active.num || `0${activeIdx + 1}`}
              </span>
            </div>

            {active.icon && (
              <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center">
                {active.icon}
              </div>
            )}

            <div className="space-y-2.5">
              <h3 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight text-white">
                {active.title}
              </h3>
              <p className="text-sm sm:text-base text-[#D3EEE4] leading-relaxed font-medium">
                {active.description}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Progress indicator dots */}
        <div className="relative z-10 pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
          <span className="text-[11px] font-mono text-[#D3EEE4]/80">
            Select an item to inspect
          </span>
          <div className="flex items-center gap-1.5">
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveIdx(i)}
                aria-label={`Select item ${i + 1}`}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                  i === activeIdx
                    ? "w-6 bg-[#F15E1C]"
                    : "w-2 bg-white/25 hover:bg-white/50"
                )}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Right Supporting Stacked Editorial Rows */}
      <div className="lg:col-span-7 flex flex-col justify-between gap-3">
        {items.map((item, idx) => {
          const isSelected = idx === activeIdx;
          return (
            <motion.button
              key={idx}
              type="button"
              onClick={() => setActiveIdx(idx)}
              onMouseEnter={() => setActiveIdx(idx)}
              initial={
                shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 14 }
              }
              animate={
                shouldReduceMotion || isInView
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: 14 }
              }
              transition={{
                duration: 0.4,
                delay: shouldReduceMotion ? 0 : idx * 0.08,
              }}
              className={cn(
                "group relative w-full rounded-2xl border p-4 sm:p-5 text-left transition-all duration-250 flex items-start gap-4 cursor-pointer",
                isSelected
                  ? "bg-white dark:bg-[#1B2823] border-[#F15E1C] shadow-[0_10px_24px_-10px_rgba(241,94,28,0.25)]"
                  : "bg-[#FEFAF5] dark:bg-[#0f1814] border-[#F7D7B0] dark:border-[#2E936F]/25 hover:border-[#2E936F]"
              )}
            >
              <span
                className={cn(
                  "shrink-0 text-lg font-extrabold font-display transition-colors pt-0.5",
                  isSelected
                    ? "text-[#F15E1C]"
                    : "text-[#4A5C55]/50 dark:text-[#D3EEE4]/40 group-hover:text-[#2E936F]"
                )}
              >
                {item.num || `0${idx + 1}`}
              </span>

              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h4
                    className={cn(
                      "text-base font-extrabold font-display transition-colors",
                      isSelected
                        ? "text-[#16221D] dark:text-white"
                        : "text-[#16221D] dark:text-white/90"
                    )}
                  >
                    {item.title}
                  </h4>
                  <ArrowRight
                    className={cn(
                      "w-4 h-4 shrink-0 transition-all",
                      isSelected
                        ? "text-[#F15E1C] translate-x-0.5"
                        : "text-[#4A5C55]/40 group-hover:text-[#2E936F]"
                    )}
                  />
                </div>
                <p className="text-xs sm:text-[13px] text-[#4A5C55] dark:text-[#D3EEE4]/85 leading-relaxed line-clamp-2 font-medium">
                  {item.description}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. HORIZONTAL DRAG / SCROLL TRACK                                          */
/* -------------------------------------------------------------------------- */
export function HorizontalDragTrack({
  items,
  className,
}: {
  items: ExpertiseItem[];
  className?: string;
}) {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const scrollByAmount = (dir: "prev" | "next") => {
    if (!scrollRef.current) return;
    const width = scrollRef.current.clientWidth;
    const offset = Math.max(300, width * 0.65);
    scrollRef.current.scrollBy({
      left: dir === "next" ? offset : -offset,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <div className={cn("space-y-4", className)}>
      {/* Navigation controls */}
      <div className="flex items-center justify-between gap-4">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#2E936F]">
          Swipe or scroll to explore all {items.length} workstreams
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByAmount("prev")}
            aria-label="Scroll previous"
            className="p-2 rounded-xl bg-white dark:bg-[#1B2823] border border-[#F7D7B0] dark:border-[#2E936F]/30 text-[#16221D] dark:text-white hover:border-[#F15E1C] hover:text-[#F15E1C] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount("next")}
            aria-label="Scroll next"
            className="p-2 rounded-xl bg-white dark:bg-[#1B2823] border border-[#F7D7B0] dark:border-[#2E936F]/30 text-[#16221D] dark:text-white hover:border-[#F15E1C] hover:text-[#F15E1C] transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal snap track */}
      <div
        ref={scrollRef}
        className="flex gap-4 sm:gap-5 overflow-x-auto px-1 py-2 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-[#F7D7B0] scrollbar-track-transparent"
      >
        {items.map((item, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <motion.div
              key={idx}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.2 }}
              className={cn(
                "snap-start shrink-0 w-[280px] sm:w-[310px] rounded-2xl border p-5 sm:p-6 flex flex-col justify-between text-left transition-all duration-300 group",
                isEven
                  ? "bg-white dark:bg-[#1B2823] border-[#F7D7B0] dark:border-[#2E936F]/25 hover:border-[#F15E1C]"
                  : "bg-[#FEFAF5] dark:bg-[#121D18] border-[#F7D7B0] dark:border-[#2E936F]/25 hover:border-[#2E936F]"
              )}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "text-xs font-mono font-bold px-2.5 py-0.5 rounded-full",
                      isEven
                        ? "bg-[#F15E1C]/10 text-[#F15E1C]"
                        : "bg-[#2E936F]/10 text-[#2E936F]"
                    )}
                  >
                    {item.num || `0${idx + 1}`}
                  </span>
                  {item.icon && (
                    <div className="p-2 rounded-xl bg-white dark:bg-[#16221D] border border-[#F7D7B0] dark:border-[#2E936F]/25 group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                  )}
                </div>

                <h3 className="text-base font-extrabold font-display text-[#16221D] dark:text-white group-hover:text-[#F15E1C] transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-[13px] text-[#4A5C55] dark:text-[#D3EEE4]/90 leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-[#F7D7B0]/50 dark:border-[#2E936F]/20 flex items-center justify-between text-[11px] font-mono font-bold text-[#2E936F]">
                <span>Enterprise Ready</span>
                <span className="h-1.5 w-8 rounded-full bg-[#F7D7B0] group-hover:bg-[#F15E1C] transition-colors" />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. NUMBERED EDITORIAL LIST                                                 */
/* -------------------------------------------------------------------------- */
export function NumberedEditorialList({
  items,
  className,
}: {
  items: ExpertiseItem[];
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      ref={ref}
      className={cn(
        "grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6",
        className
      )}
    >
      {items.map((item, idx) => (
        <motion.div
          key={idx}
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          animate={
            shouldReduceMotion || isInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 14 }
          }
          transition={{
            duration: 0.42,
            delay: shouldReduceMotion ? 0 : idx * 0.06,
          }}
          className="group relative border-t-2 border-[#F7D7B0] dark:border-[#2E936F]/30 pt-5 pb-2 flex items-start gap-5 text-left transition-colors hover:border-[#F15E1C]"
        >
          <span className="text-3xl sm:text-4xl font-extrabold font-display tracking-tighter text-[#F15E1C]/35 group-hover:text-[#F15E1C] transition-colors select-none leading-none pt-0.5">
            {item.num || String(idx + 1).padStart(2, "0")}
          </span>

          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base sm:text-lg font-extrabold font-display text-[#16221D] dark:text-white group-hover:text-[#2E936F] transition-colors">
                {item.title}
              </h3>
              {item.badge && (
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FEFAF5] dark:bg-[#1B2823] text-[#F15E1C] border border-[#F7D7B0] dark:border-[#F15E1C]/30 shrink-0">
                  {item.badge}
                </span>
              )}
              {!item.badge && item.icon && (
                <span className="shrink-0 opacity-80 group-hover:scale-110 transition-transform">
                  {item.icon}
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-[#4A5C55] dark:text-[#D3EEE4]/90 leading-relaxed font-medium">
              {item.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. CONNECTED HUB SECTION (Metrics / Telemetry)                             */
/* -------------------------------------------------------------------------- */
export function ConnectedHubSection({
  items,
  hubTitle,
  hubSubtitle,
  className,
}: {
  items: ExpertiseItem[];
  hubTitle: string;
  hubSubtitle: string;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();

  const half = Math.ceil(items.length / 2);
  const leftItems = items.slice(0, half);
  const rightItems = items.slice(half);

  return (
    <div
      ref={ref}
      className={cn(
        "relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-center",
        className
      )}
    >
      {/* Left connected metrics */}
      <div className="lg:col-span-4 space-y-4">
        {leftItems.map((item, idx) => (
          <motion.div
            key={idx}
            initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -14 }}
            animate={
              shouldReduceMotion || isInView
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: -14 }
            }
            transition={{
              duration: 0.42,
              delay: shouldReduceMotion ? 0 : 0.15 + idx * 0.08,
            }}
            whileHover={shouldReduceMotion ? undefined : { x: 4 }}
            className="group relative rounded-2xl bg-white dark:bg-[#1B2823] border border-[#F7D7B0] dark:border-[#2E936F]/25 p-4 hover:border-[#F15E1C] transition-all flex items-start gap-3.5 text-left"
          >
            {item.icon && (
              <div className="shrink-0 p-2 rounded-xl bg-[#FEFAF5] dark:bg-[#16221D] border border-[#F7D7B0] dark:border-[#2E936F]/25 group-hover:scale-105 transition-transform">
                {item.icon}
              </div>
            )}
            <div className="space-y-1">
              <h3 className="text-sm sm:text-base font-extrabold font-display text-[#16221D] dark:text-white group-hover:text-[#F15E1C] transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-[#4A5C55] dark:text-[#D3EEE4]/90 leading-relaxed font-medium">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Center Hub Visual */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
        animate={
          shouldReduceMotion || isInView
            ? { opacity: 1, scale: 1 }
            : { opacity: 0, scale: 0.96 }
        }
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="lg:col-span-4 flex flex-col items-center justify-center py-4"
      >
        <div className="relative w-44 h-44 sm:w-64 sm:h-64 flex items-center justify-center">
          {/* Outer dashed orbit */}
          <motion.div
            aria-hidden="true"
            animate={shouldReduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border border-dashed border-[#F7D7B0] dark:border-[#2E936F]/40"
          />
          {/* Inner solid ring */}
          <div
            aria-hidden="true"
            className="absolute inset-5 rounded-full border border-[#F15E1C]/40"
          />

          {/* Hub Card */}
          <div className="relative z-10 w-36 h-36 sm:w-48 sm:h-48 rounded-full bg-[#fefaf5] dark:bg-[#1B2823] text-[#16221D] dark:text-white border-2 border-[#F15E1C]/45 shadow-[0_14px_34px_-10px_rgba(241,94,28,0.2)] p-4 sm:p-5 flex flex-col items-center justify-center text-center space-y-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F15E1C] animate-pulse" />
            <h4 className="text-sm sm:text-base font-extrabold font-display leading-tight text-[#16221D] dark:text-white">
              {hubTitle}
            </h4>
            <p className="text-[11px] text-[#4A5C55] dark:text-[#D3EEE4] leading-snug">
              {hubSubtitle}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Right connected metrics */}
      <div className="lg:col-span-4 space-y-4">
        {rightItems.map((item, idx) => (
          <motion.div
            key={idx}
            initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 14 }}
            animate={
              shouldReduceMotion || isInView
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: 14 }
            }
            transition={{
              duration: 0.42,
              delay: shouldReduceMotion ? 0 : 0.15 + idx * 0.08,
            }}
            whileHover={shouldReduceMotion ? undefined : { x: -4 }}
            className="group relative rounded-2xl bg-white dark:bg-[#1B2823] border border-[#F7D7B0] dark:border-[#2E936F]/25 p-4 hover:border-[#2E936F] transition-all flex items-start gap-3.5 text-left"
          >
            {item.icon && (
              <div className="shrink-0 p-2 rounded-xl bg-[#FEFAF5] dark:bg-[#16221D] border border-[#F7D7B0] dark:border-[#2E936F]/25 group-hover:scale-105 transition-transform">
                {item.icon}
              </div>
            )}
            <div className="space-y-1">
              <h3 className="text-sm sm:text-base font-extrabold font-display text-[#16221D] dark:text-white group-hover:text-[#2E936F] transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-[#4A5C55] dark:text-[#D3EEE4]/90 leading-relaxed font-medium">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. INTERACTIVE DETAIL PANEL (Engagement Models / Tech Layers)              */
/* -------------------------------------------------------------------------- */
export function InteractiveDetailPanel({
  items,
  className,
}: {
  items: ExpertiseItem[];
  className?: string;
}) {
  const [selectedIdx, setSelectedIdx] = React.useState(0);
  const shouldReduceMotion = useReducedMotion();
  const active = items[selectedIdx] ?? items[0];

  return (
    <div
      className={cn(
        "grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch",
        className
      )}
    >
      {/* Left Selector Tabs */}
      <div className="lg:col-span-5 flex flex-col gap-3">
        {items.map((item, idx) => {
          const isSelected = idx === selectedIdx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={cn(
                "w-full rounded-2xl border p-4 sm:p-5 text-left transition-all duration-250 flex items-center justify-between gap-4 cursor-pointer",
                isSelected
                  ? "bg-[#fef5eb] dark:bg-[#1f2e28] text-[#16221D] dark:text-white border-[#F15E1C] shadow-[0_10px_24px_-12px_rgba(241,94,28,0.28)]"
                  : "bg-white dark:bg-[#1B2823] border-[#F7D7B0] dark:border-[#2E936F]/25 text-[#16221D] dark:text-white hover:border-[#F15E1C] hover:bg-[#fefaf5]"
              )}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                {item.icon && (
                  <div
                    className={cn(
                      "shrink-0 p-2 rounded-xl border transition-colors",
                      isSelected
                        ? "bg-[#fcebd7]/70 dark:bg-[#F15E1C]/15 border-[#F15E1C]/35"
                        : "bg-[#FEFAF5] dark:bg-[#16221D] border-[#F7D7B0] dark:border-[#2E936F]/25"
                    )}
                  >
                    {item.icon}
                  </div>
                )}
                <div className="min-w-0">
                  {item.badge && (
                    <span
                      className={cn(
                        "block text-[10px] font-mono font-bold uppercase tracking-wider",
                        isSelected ? "text-[#F15E1C]" : "text-[#2E936F]"
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                  <span className="block text-sm sm:text-base font-extrabold font-display truncate">
                    {item.title}
                  </span>
                </div>
              </div>
              <ArrowRight
                className={cn(
                  "w-4 h-4 shrink-0 transition-transform duration-200",
                  isSelected ? "text-[#F15E1C] translate-x-1" : "opacity-40"
                )}
              />
            </button>
          );
        })}
      </div>

      {/* Right Contextual Detail Panel */}
      <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#1B2823] border border-[#F7D7B0] dark:border-[#2E936F]/30 p-6 sm:p-8 flex flex-col justify-between shadow-sm">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedIdx}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="space-y-5 text-left"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#F7D7B0]/60 dark:border-[#2E936F]/20 pb-4">
              <div>
                {active.badge && (
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#F15E1C]">
                    {active.badge}
                  </span>
                )}
                <h3 className="text-xl sm:text-2xl font-extrabold font-display text-[#16221D] dark:text-white">
                  {active.subtitle || active.title}
                </h3>
              </div>
              {active.icon && (
                <div className="p-3 rounded-2xl bg-[#FEFAF5] dark:bg-[#16221D] border border-[#F7D7B0] dark:border-[#2E936F]/25">
                  {active.icon}
                </div>
              )}
            </div>

            <p className="text-sm sm:text-base text-[#4A5C55] dark:text-[#D3EEE4] leading-relaxed font-medium">
              {active.description}
            </p>

            {active.tags && active.tags.length > 0 && (
              <div className="space-y-2.5 pt-2">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#2E936F]">
                  Key Scope &amp; Deliverables
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {active.tags.map((tag, tIdx) => (
                    <div
                      key={tIdx}
                      className="flex items-center gap-2 p-3 rounded-xl bg-[#FEFAF5] dark:bg-[#16221D] border border-[#F7D7B0]/70 dark:border-[#2E936F]/25 text-xs font-semibold text-[#16221D] dark:text-white"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#2E936F] shrink-0" />
                      <span>{tag}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. INTERACTIVE TIMELINE LIST (Methodology / Process Comparison)            */
/* -------------------------------------------------------------------------- */
export interface TimelineStepItem {
  num: string;
  name: string;
  whatWeDo: string;
  clientOutcome: string;
}

export function InteractiveTimelineList({
  steps,
  className,
}: {
  steps: TimelineStepItem[];
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const shouldReduceMotion = useReducedMotion();

  return (
    <div ref={ref} className={cn("relative pl-6 sm:pl-10 space-y-5", className)}>
      {/* Animated vertical spine */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
        animate={shouldReduceMotion || isInView ? { scaleY: 1 } : { scaleY: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "top" }}
        className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#F15E1C] via-[#2E936F] to-[#F7D7B0]"
      />

      {steps.map((step, idx) => (
        <motion.div
          key={idx}
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          animate={
            shouldReduceMotion || isInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 16 }
          }
          transition={{
            duration: 0.45,
            delay: shouldReduceMotion ? 0 : idx * 0.08,
          }}
          className="relative group"
        >
          {/* Timeline node */}
          <span
            aria-hidden="true"
            className="absolute -left-[22px] sm:-left-[30px] top-6 w-4 h-4 rounded-full bg-[#FEFAF5] dark:bg-[#16221D] border-2 border-[#F15E1C] group-hover:scale-125 transition-transform"
          />

          <div className="rounded-2xl bg-white dark:bg-[#1B2823] border border-[#F7D7B0] dark:border-[#2E936F]/25 p-5 sm:p-6 hover:border-[#F15E1C] transition-colors grid grid-cols-1 lg:grid-cols-12 gap-4 items-center text-left">
            <div className="lg:col-span-4 space-y-1">
              <span className="text-xs font-mono font-bold text-[#F15E1C]">
                PHASE {step.num}
              </span>
              <h3 className="text-base sm:text-lg font-extrabold font-display text-[#16221D] dark:text-white">
                {step.name}
              </h3>
            </div>

            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#F7D7B0]/60 dark:border-[#2E936F]/20 pt-3 lg:pt-0 lg:pl-4">
              <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-[#4A5C55] dark:text-[#D3EEE4]/70">
                What We Do
              </span>
              <p className="text-xs sm:text-[13px] text-[#4A5C55] dark:text-[#D3EEE4] font-medium leading-relaxed mt-1">
                {step.whatWeDo}
              </p>
            </div>

            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#F7D7B0]/60 dark:border-[#2E936F]/20 pt-3 lg:pt-0 lg:pl-4">
              <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-[#2E936F]">
                Client Outcome
              </span>
              <p className="text-xs sm:text-[13px] text-[#16221D] dark:text-white font-semibold leading-relaxed mt-1">
                {step.clientOutcome}
              </p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
