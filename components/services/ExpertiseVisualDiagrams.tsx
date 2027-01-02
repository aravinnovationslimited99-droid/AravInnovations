"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronDown, Layers, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExpertiseItem } from "@/components/services/ExpertiseLayouts";

/* ========================================================================== */
/* 1. GROWTH SIGNAL CONSTELLATION (Digital Marketing - 6 Pillars)             */
/* ========================================================================== */
export function GrowthSignalRadar({ items }: { items: ExpertiseItem[] }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();
  const [hovered, setHovered] = React.useState<number | null>(null);
  const [expandedMobileIdx, setExpandedMobileIdx] = React.useState<number | null>(0);

  const left = items.slice(0, 3);
  const right = items.slice(3, 6);

  return (
    <div ref={ref} className="relative">
      {/* Desktop Connected Constellation */}
      <div className="hidden lg:grid grid-cols-[1fr_280px_1fr] gap-6 items-center relative">
        <svg
          viewBox="0 0 1100 400"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full z-0"
        >
          {[
            "M 420 155 C 380 120, 355 72, 320 72",
            "M 405 200 L 320 200",
            "M 420 245 C 380 280, 355 328, 320 328",
            "M 680 155 C 720 120, 745 72, 780 72",
            "M 695 200 L 780 200",
            "M 680 245 C 720 280, 745 328, 780 328",
          ].map((d, i) => (
            <g key={i}>
              <motion.path
                d={d}
                fill="none"
                stroke={i % 2 === 0 ? "#F15E1C" : "#2E936F"}
                strokeWidth={hovered === i ? "2.4" : "1.5"}
                strokeOpacity={hovered === i ? "0.95" : "0.55"}
                strokeDasharray="4 4"
                initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={shouldReduceMotion || isInView ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{ duration: 0.6, delay: shouldReduceMotion ? 0 : 0.2 + i * 0.08 }}
              />
              {!shouldReduceMotion && isInView && (
                <circle r="3" fill={i % 2 === 0 ? "#F15E1C" : "#2E936F"}>
                  <animateMotion dur="3s" begin={`${0.6 + i * 0.4}s`} repeatCount="indefinite" path={d} />
                </circle>
              )}
            </g>
          ))}
        </svg>

        <div className="space-y-4 relative z-10">
          {left.map((item, idx) => (
            <motion.div
              key={idx}
              onMouseEnter={() => setHovered(idx)}
              onMouseLeave={() => setHovered(null)}
              initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
              animate={shouldReduceMotion || isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
              transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : idx * 0.1 }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              className="group p-4 rounded-2xl bg-white dark:bg-[#1B2823] border border-[#F7D7B0] dark:border-[#2E936F]/30 hover:border-[#F15E1C] hover:shadow-md transition-all duration-300 flex items-start gap-3.5 text-left"
            >
              <div className="p-2 rounded-xl bg-[#FEFAF5] dark:bg-[#16221D] border border-[#F7D7B0] dark:border-[#2E936F]/30 shrink-0 transition-transform duration-200 group-hover:scale-110">
                {item.icon}
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-extrabold font-display text-[#16221D] dark:text-white">
                  {item.title}
                </h3>
                <p className="text-xs text-[#4A5C55] dark:text-[#D3EEE4] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Center Signal Hub */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
          animate={shouldReduceMotion || isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex flex-col items-center justify-center py-6"
        >
          <div className="relative w-52 h-52 flex items-center justify-center">
            {!shouldReduceMotion && (
              <motion.div
                animate={{ scale: [1, 1.1, 1], opacity: [0.35, 0.15, 0.35] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 rounded-full border-2 border-[#F15E1C]/40"
              />
            )}
            <motion.div
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              className="absolute inset-4 rounded-full border border-dashed border-[#2E936F]/50"
            />
            <div className="w-40 h-40 rounded-full bg-white dark:bg-[#1B2823] border-2 border-[#F15E1C]/45 shadow-[0_14px_34px_-10px_rgba(241,94,28,0.22)] flex flex-col items-center justify-center text-center p-4 gap-1.5">
              <Layers className="w-6 h-6 text-[#F15E1C] shrink-0" />
              <span className="text-sm font-extrabold font-display text-[#16221D] dark:text-white leading-tight">
                Buyer Research Orbit
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#2E936F] text-white text-[10px] font-semibold">
                6 Key Touchpoints
              </span>
            </div>
          </div>
        </motion.div>

        <div className="space-y-4 relative z-10">
          {right.map((item, idx) => (
            <motion.div
              key={idx}
              onMouseEnter={() => setHovered(idx + 3)}
              onMouseLeave={() => setHovered(null)}
              initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 16 }}
              animate={shouldReduceMotion || isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 16 }}
              transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : idx * 0.1 }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              className="group p-4 rounded-2xl bg-white dark:bg-[#1B2823] border border-[#F7D7B0] dark:border-[#2E936F]/30 hover:border-[#2E936F] hover:shadow-md transition-all duration-300 flex items-start gap-3.5 text-left"
            >
              <div className="p-2 rounded-xl bg-[#FEFAF5] dark:bg-[#16221D] border border-[#F7D7B0] dark:border-[#2E936F]/30 shrink-0 transition-transform duration-200 group-hover:scale-110">
                {item.icon}
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-extrabold font-display text-[#16221D] dark:text-white">
                  {item.title}
                </h3>
                <p className="text-xs text-[#4A5C55] dark:text-[#D3EEE4] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Tablet & Mobile Central Orbit + Vertical Expandable Rows */}
      <div className="lg:hidden space-y-4">
        {/* Centered Mobile Buyer Research Orbit */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center py-2"
        >
          <div className="relative w-44 h-44 flex items-center justify-center">
            <motion.div
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-dashed border-[#F15E1C]/40"
            />
            <div className="w-36 h-36 rounded-full bg-white dark:bg-[#1B2823] border-2 border-[#F15E1C]/45 shadow-[0_10px_26px_-10px_rgba(241,94,28,0.22)] flex flex-col items-center justify-center text-center p-3 gap-1.5">
              <Layers className="w-5 h-5 text-[#F15E1C] shrink-0" />
              <span className="text-xs font-extrabold font-display text-[#16221D] dark:text-white leading-tight">
                Buyer Research Orbit
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#2E936F] text-white text-[9.5px] font-semibold">
                6 Key Touchpoints
              </span>
            </div>
          </div>
        </motion.div>

        <div className="space-y-2.5">
        {items.map((item, idx) => {
          const isOpen = expandedMobileIdx === idx;
          return (
            <motion.div
              key={idx}
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
              className={cn(
                "rounded-2xl bg-white dark:bg-[#1B2823] border transition-colors duration-300 overflow-hidden",
                isOpen
                  ? "border-[#F15E1C] shadow-sm"
                  : "border-[#F7D7B0] dark:border-[#2E936F]/30"
              )}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setExpandedMobileIdx(isOpen ? null : idx)}
                className="w-full p-3.5 flex items-center justify-between gap-3 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2 rounded-xl bg-[#FEFAF5] dark:bg-[#16221D] border border-[#F7D7B0] shrink-0">
                    {item.icon}
                  </div>
                  <h3 className="text-sm font-extrabold font-display text-[#16221D] dark:text-white leading-snug">
                    {item.title}
                  </h3>
                </div>
                <ChevronDown
                  className={cn(
                    "w-4 h-4 text-[#F15E1C] shrink-0 transition-transform duration-300",
                    isOpen && "rotate-180"
                  )}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-3.5 pb-3.5 pl-[56px] text-xs text-[#4A5C55] dark:text-[#D3EEE4] leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
        </div>
      </div>
    </div>
  );
}

/* ========================================================================== */
/* 2. STEPPED DEMAND FUNNEL FLOW (Digital Marketing - 4 Positioning Items)    */
/* ========================================================================== */
export function SteppedFlowDiagram({ items }: { items: ExpertiseItem[] }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();

  return (
    <div ref={ref} className="relative">
      {/* Horizontal connecting track on desktop */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-10 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-[#F15E1C] via-[#FAB60A] to-[#2E936F] opacity-40"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
        {items.map((item, idx) => (
          <motion.div
            key={idx}
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            animate={shouldReduceMotion || isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : idx * 0.1 }}
            style={{ marginTop: idx % 2 === 1 ? undefined : undefined }}
            className="flex flex-col items-start text-left space-y-3"
          >
            {/* Node pill on the flow line */}
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-[#FEFAF5] dark:bg-[#1B2823] border-2 border-[#F15E1C] flex items-center justify-center text-xs font-mono font-black text-[#F15E1C] shadow-xs">
                {item.num || `0${idx + 1}`}
              </div>
              {idx < items.length - 1 && (
                <ArrowRight className="hidden lg:block w-4 h-4 text-[#F15E1C]/60" />
              )}
            </div>

            <div className="w-full flex-1 p-5 rounded-2xl bg-white dark:bg-[#1B2823] border border-[#F7D7B0] dark:border-[#2E936F]/30 hover:border-[#F15E1C] transition-colors space-y-2">
              <h3 className="text-base font-extrabold font-display text-[#16221D] dark:text-white">
                {item.title}
              </h3>
              <p className="text-xs sm:text-[13px] text-[#4A5C55] dark:text-[#D3EEE4] leading-relaxed font-medium">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ========================================================================== */
/* 3. ENTERPRISE TOPOLOGY NETWORK (IT Strategy - 6 Linked Solutions)          */
/* ========================================================================== */
export function EnterpriseTopologyDiagram({ items }: { items: ExpertiseItem[] }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const shouldReduceMotion = useReducedMotion();

  const topRow = items.slice(0, 3);
  const bottomRow = items.slice(3, 6);

  const renderNode = (item: ExpertiseItem, idx: number) => (
    <motion.div
      key={idx}
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
      animate={shouldReduceMotion || isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
      transition={{ duration: 0.42, delay: shouldReduceMotion ? 0 : idx * 0.07 }}
      className="h-full"
    >
      <Link
        href={item.href || "/contact"}
        className="group h-full p-5 rounded-2xl bg-white dark:bg-[#1B2823] border border-[#F7D7B0] dark:border-[#2E936F]/30 hover:border-[#F15E1C] shadow-xs hover:shadow-md transition-all flex flex-col justify-between text-left"
      >
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-bold text-[#F15E1C]">
              NODE {item.num || `0${idx + 1}`}
            </span>
            {item.icon && <span className="opacity-85">{item.icon}</span>}
          </div>
          <h3 className="text-base font-extrabold font-display text-[#16221D] dark:text-white group-hover:text-[#F15E1C] transition-colors">
            {item.title}
          </h3>
          <p className="text-xs text-[#4A5C55] dark:text-[#D3EEE4] leading-relaxed">
            {item.description}
          </p>
        </div>
        <div className="pt-3 mt-3 border-t border-[#F7D7B0]/50 dark:border-[#2E936F]/20 flex items-center justify-between text-[11px] font-mono font-bold text-[#F15E1C]">
          <span>Explore Capability</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </div>
      </Link>
    </motion.div>
  );

  return (
    <div ref={ref} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
        {topRow.map((item, i) => renderNode(item, i))}
      </div>

      {/* Central Enterprise Architecture Bus */}
      <div className="hidden md:flex items-center justify-center gap-3 py-1">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#F15E1C]/60 to-[#2E936F]" />
        <div className="px-4 py-1.5 rounded-full bg-[#FEFAF5] dark:bg-[#1B2823] border border-[#F15E1C]/50 text-[11px] font-mono font-bold uppercase tracking-widest text-[#16221D] dark:text-white flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#2E936F] animate-pulse" />
          <span>Integrated Enterprise Strategy Bus</span>
        </div>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#F15E1C]/60 to-[#2E936F]" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
        {bottomRow.map((item, i) => renderNode(item, i + 3))}
      </div>
    </div>
  );
}

/* ========================================================================== */
/* 4. BEFORE -> AFTER OUTCOME BRIDGE (IT Strategy - 4 Outcomes)               */
/* ========================================================================== */
export function OutcomeComparisonBridge({ items }: { items: ExpertiseItem[] }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();

  return (
    <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {items.map((item, idx) => (
        <motion.div
          key={idx}
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          animate={shouldReduceMotion || isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.42, delay: shouldReduceMotion ? 0 : idx * 0.08 }}
          className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#1B2823] border border-[#F7D7B0] dark:border-[#2E936F]/30 hover:border-[#2E936F] transition-colors flex items-start gap-4 text-left"
        >
          <div className="shrink-0 flex flex-col items-center gap-1.5 pt-0.5">
            <div className="p-2.5 rounded-xl bg-[#FEFAF5] dark:bg-[#16221D] border border-[#F7D7B0] dark:border-[#2E936F]/30">
              {item.icon}
            </div>
            <span className="text-[10px] font-mono font-bold text-[#2E936F]">
              0{idx + 1}
            </span>
          </div>

          <div className="space-y-1.5 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-extrabold uppercase tracking-wider text-[#F15E1C]">
                {item.title}
              </span>
              <span className="h-px flex-1 bg-[#F7D7B0]/60 dark:bg-[#2E936F]/25" />
              <CheckCircle2 className="w-4 h-4 text-[#2E936F] shrink-0" />
            </div>
            <p className="text-xs sm:text-sm text-[#4A5C55] dark:text-[#D3EEE4] leading-relaxed font-medium">
              {item.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* ========================================================================== */
/* 5. PRODUCT ENGINEERING BLUEPRINT (WebDev - 4 Capabilities)                 */
/* ========================================================================== */
export function ProductBlueprintDiagram({ items }: { items: ExpertiseItem[] }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      ref={ref}
      className="relative p-5 sm:p-8 rounded-3xl bg-[#FEFAF5] dark:bg-[#121D18] border border-[#F7D7B0] dark:border-[#2E936F]/30 overflow-hidden"
    >
      {/* Subtle blueprint grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25 dark:opacity-15 bg-[linear-gradient(to_right,#F7D7B0_1px,transparent_1px),linear-gradient(to_bottom,#F7D7B0_1px,transparent_1px)] bg-[size:36px_36px]"
      />

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-8">
        {items.map((item, idx) => (
          <motion.div
            key={idx}
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            animate={shouldReduceMotion || isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : idx * 0.08 }}
            className="p-5 rounded-2xl bg-white/95 dark:bg-[#1B2823]/95 border border-[#F7D7B0] dark:border-[#2E936F]/30 hover:border-[#F15E1C] transition-all flex items-start gap-4 text-left shadow-xs"
          >
            <div className="shrink-0 space-y-2 text-center">
              <div className="p-2.5 rounded-xl bg-[#FEFAF5] dark:bg-[#16221D] border border-[#F7D7B0] dark:border-[#2E936F]/30">
                {item.icon}
              </div>
              <span className="block text-[10px] font-mono font-bold text-[#F15E1C]">
                {item.num}
              </span>
            </div>

            <div className="space-y-1.5 min-w-0">
              {item.badge && (
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#2E936F] block">
                  {item.badge}
                </span>
              )}
              <h3 className="text-base sm:text-lg font-extrabold font-display text-[#16221D] dark:text-white">
                {item.title}
              </h3>
              <p className="text-xs sm:text-[13px] text-[#4A5C55] dark:text-[#D3EEE4] leading-relaxed font-medium">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ========================================================================== */
/* 6. CONCENTRIC GOVERNANCE SHIELD (Risk & Gov - 4 Capabilities)              */
/* ========================================================================== */
export function GovernanceShieldOrbit({ items }: { items: ExpertiseItem[] }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();

  return (
    <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      {/* Left Concentric Radar/Shield Diagram */}
      <div className="lg:col-span-5 flex items-center justify-center py-4">
        <div className="relative w-64 h-64 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-dashed border-[#2E936F]/45" />
          <div className="absolute inset-6 rounded-full border border-[#F7D7B0]" />
          {!shouldReduceMotion && (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              className="absolute inset-2 rounded-full border-t-2 border-[#2E936F]/60"
            />
          )}
          <div className="w-32 h-32 rounded-full bg-white dark:bg-[#1B2823] border-2 border-[#2E936F]/50 shadow-lg flex flex-col items-center justify-center text-center p-3 space-y-1">
            <span className="text-[10px] font-mono font-bold text-[#2E936F] uppercase">
              CONTROL CORE
            </span>
            <span className="text-xs font-extrabold font-display text-[#16221D] dark:text-white leading-tight">
              Risk &amp; Privacy Perimeter
            </span>
          </div>
        </div>
      </div>

      {/* Right 4 Control Quadrant Rows */}
      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {items.map((item, idx) => (
          <motion.div
            key={idx}
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            animate={shouldReduceMotion || isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : idx * 0.08 }}
            className="p-4 rounded-2xl bg-white dark:bg-[#1B2823] border border-[#F7D7B0] dark:border-[#2E936F]/30 hover:border-[#2E936F] transition-colors space-y-2 text-left"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono font-bold text-[#2E936F]">
                CONTROL {item.num || `0${idx + 1}`}
              </span>
              {item.icon}
            </div>
            <h3 className="text-sm sm:text-base font-extrabold font-display text-[#16221D] dark:text-white">
              {item.title}
            </h3>
            <p className="text-xs text-[#4A5C55] dark:text-[#D3EEE4] leading-relaxed">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ========================================================================== */
/* 7. COMPLIANCE FRAMEWORK MATRIX (Risk & Gov - 6 Frameworks)                 */
/* ========================================================================== */
export function ComplianceFrameworkMatrix({ items }: { items: ExpertiseItem[] }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      ref={ref}
      className="rounded-3xl bg-[#FEFAF5] dark:bg-[#121D18] border border-[#F7D7B0] dark:border-[#2E936F]/30 divide-y divide-[#F7D7B0]/70 dark:divide-[#2E936F]/20 overflow-hidden"
    >
      {items.map((item, idx) => (
        <motion.div
          key={idx}
          initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
          animate={shouldReduceMotion || isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
          transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : idx * 0.06 }}
          className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-center text-left hover:bg-white/70 dark:hover:bg-[#1B2823]/70 transition-colors"
        >
          <div className="md:col-span-3 flex items-center gap-3">
            <span className="text-xs font-mono font-bold text-[#2E936F]">
              {item.num || `0${idx + 1}`}
            </span>
            {item.badge && (
              <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-white dark:bg-[#16221D] border border-[#F7D7B0] dark:border-[#2E936F]/30 text-[#2E936F]">
                {item.badge}
              </span>
            )}
          </div>
          <div className="md:col-span-4">
            <h3 className="text-sm sm:text-base font-extrabold font-display text-[#16221D] dark:text-white">
              {item.title}
            </h3>
          </div>
          <div className="md:col-span-5">
            <p className="text-xs text-[#4A5C55] dark:text-[#D3EEE4] leading-relaxed font-medium">
              {item.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* ========================================================================== */
/* 8. DIAGNOSTIC LOOP DIAGRAM (Audit - 4 Capabilities)                        */
/* ========================================================================== */
export function AuditDiagnosticLoop({ items }: { items: ExpertiseItem[] }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();

  return (
    <div ref={ref} className="relative space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 relative">
        {items.map((item, idx) => (
          <motion.div
            key={idx}
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            animate={shouldReduceMotion || isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.42, delay: shouldReduceMotion ? 0 : idx * 0.08 }}
            className="relative p-5 rounded-2xl bg-white dark:bg-[#1B2823] border border-[#F7D7B0] dark:border-[#2E936F]/30 flex flex-col justify-between text-left space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-black text-[#F15E1C] bg-[#FEFAF5] dark:bg-[#16221D] px-2.5 py-0.5 rounded-full border border-[#F7D7B0]">
                DIAGNOSTIC {item.num || `0${idx + 1}`}
              </span>
              {idx < items.length - 1 && (
                <ArrowRight className="hidden lg:block w-4 h-4 text-[#F15E1C]" />
              )}
            </div>
            <div className="space-y-1.5">
              <h3 className="text-base font-extrabold font-display text-[#16221D] dark:text-white">
                {item.title}
              </h3>
              <p className="text-xs text-[#4A5C55] dark:text-[#D3EEE4] leading-relaxed font-medium">
                {item.description}
              </p>
            </div>
            {/* Progress indicator bar */}
            <div className="w-full h-1 rounded-full bg-[#FEFAF5] dark:bg-[#16221D] overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={shouldReduceMotion || isInView ? { width: `${(idx + 1) * 25}%` } : { width: 0 }}
                transition={{ duration: 0.7, delay: 0.2 + idx * 0.1 }}
                className="h-full bg-gradient-to-r from-[#F15E1C] to-[#2E936F]"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ========================================================================== */
/* 9. CAPABILITY RAMP & SQUAD POD (Training & Staff - 4 + 4)                  */
/* ========================================================================== */
export function CapabilityRampDiagram({ items }: { items: ExpertiseItem[] }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();

  return (
    <div ref={ref} className="space-y-4">
      {items.map((item, idx) => (
        <motion.div
          key={idx}
          initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
          animate={shouldReduceMotion || isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
          transition={{ duration: 0.42, delay: shouldReduceMotion ? 0 : idx * 0.08 }}
          className="p-5 rounded-2xl bg-white dark:bg-[#1B2823] border border-[#F7D7B0] dark:border-[#2E936F]/30 grid grid-cols-1 md:grid-cols-12 gap-4 items-center text-left"
        >
          <div className="md:col-span-4 flex items-center gap-3">
            <span className="text-2xl font-extrabold font-display text-[#FAB60A]">
              {item.num || `0${idx + 1}`}
            </span>
            <h3 className="text-base font-extrabold font-display text-[#16221D] dark:text-white">
              {item.title}
            </h3>
          </div>
          <div className="md:col-span-5">
            <p className="text-xs sm:text-sm text-[#4A5C55] dark:text-[#D3EEE4] leading-relaxed font-medium">
              {item.description}
            </p>
          </div>
          <div className="md:col-span-3 flex items-center gap-2">
            <div className="flex-1 h-2 rounded-full bg-[#FEFAF5] dark:bg-[#16221D] overflow-hidden border border-[#F7D7B0]/60">
              <motion.div
                initial={{ width: 0 }}
                animate={shouldReduceMotion || isInView ? { width: `${45 + idx * 18}%` } : { width: 0 }}
                transition={{ duration: 0.7, delay: 0.25 + idx * 0.1 }}
                className="h-full bg-[#FAB60A] rounded-full"
              />
            </div>
            <span className="text-[10px] font-mono font-bold text-[#2E936F] shrink-0">
              STEP {idx + 1}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export function SquadPodDiagram({ items }: { items: ExpertiseItem[] }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();

  return (
    <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-5 relative">
      {items.map((item, idx) => (
        <motion.div
          key={idx}
          initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
          animate={shouldReduceMotion || isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : idx * 0.08 }}
          className="p-5 rounded-2xl bg-[#FEFAF5] dark:bg-[#1B2823] border border-[#F7D7B0] dark:border-[#2E936F]/30 hover:border-[#F15E1C] transition-colors flex items-start gap-4 text-left"
        >
          <div className="p-2.5 rounded-xl bg-white dark:bg-[#16221D] border border-[#F7D7B0] shrink-0">
            {item.icon}
          </div>
          <div className="space-y-1">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#2E936F]">
              POD ROLE 0{idx + 1}
            </span>
            <h3 className="text-base font-extrabold font-display text-[#16221D] dark:text-white">
              {item.title}
            </h3>
            <p className="text-xs text-[#4A5C55] dark:text-[#D3EEE4] leading-relaxed">
              {item.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* ========================================================================== */
/* 10. TOPIC CLUSTER GRAPH (SEO - 6 Dimensions)                               */
/* ========================================================================== */
export function SearchClusterDiagram({ items }: { items: ExpertiseItem[] }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();

  return (
    <div ref={ref} className="space-y-6">
      {/* Central Authority Pillar */}
      <div className="flex justify-center">
        <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white dark:bg-[#1B2823] border-2 border-[#2E936F]/60 shadow-sm">
          <Sparkles className="w-4 h-4 text-[#F15E1C]" />
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#16221D] dark:text-white">
            Entity &amp; Search Authority Core
          </span>
        </div>
      </div>

      {/* 6 Connected Spoke Nodes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item, idx) => (
          <motion.div
            key={idx}
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            animate={shouldReduceMotion || isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.42, delay: shouldReduceMotion ? 0 : idx * 0.06 }}
            className="p-5 rounded-2xl bg-white dark:bg-[#1B2823] border border-[#F7D7B0] dark:border-[#2E936F]/30 hover:border-[#2E936F] transition-all flex items-start gap-3.5 text-left"
          >
            <span className="shrink-0 w-8 h-8 rounded-full bg-[#FEFAF5] dark:bg-[#16221D] border border-[#2E936F]/40 flex items-center justify-center text-xs font-mono font-bold text-[#2E936F]">
              {item.num || `0${idx + 1}`}
            </span>
            <div className="space-y-1">
              <h3 className="text-sm sm:text-base font-extrabold font-display text-[#16221D] dark:text-white">
                {item.title}
              </h3>
              <p className="text-xs text-[#4A5C55] dark:text-[#D3EEE4] leading-relaxed">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ========================================================================== */
/* 11. AI INTELLIGENCE WORKFLOW & 6-TIER SCHEMATIC (AI Portfolio)             */
/* ========================================================================== */
export function AIIntelligenceWorkflow({ items }: { items: ExpertiseItem[] }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();

  return (
    <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map((item, idx) => (
        <motion.div
          key={idx}
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          animate={shouldReduceMotion || isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.42, delay: shouldReduceMotion ? 0 : idx * 0.08 }}
          className="p-5 rounded-2xl bg-white dark:bg-[#1B2823] border border-[#F7D7B0] dark:border-[#2E936F]/30 hover:border-[#F15E1C] transition-colors flex flex-col justify-between text-left space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-[#F15E1C]">
              STAGE {item.num || `0${idx + 1}`}
            </span>
            {idx < items.length - 1 && (
              <ArrowRight className="hidden lg:block w-4 h-4 text-[#2E936F]" />
            )}
          </div>
          <div className="space-y-1.5">
            <h3 className="text-base font-extrabold font-display text-[#16221D] dark:text-white">
              {item.title}
            </h3>
            <p className="text-xs text-[#4A5C55] dark:text-[#D3EEE4] leading-relaxed font-medium">
              {item.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export function AILayeredSchematic({ items }: { items: ExpertiseItem[] }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const shouldReduceMotion = useReducedMotion();

  return (
    <div ref={ref} className="relative pl-6 sm:pl-10 space-y-3">
      {/* Vertical AI data bus */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
        animate={shouldReduceMotion || isInView ? { scaleY: 1 } : { scaleY: 0 }}
        transition={{ duration: 0.7 }}
        style={{ transformOrigin: "top" }}
        className="absolute left-2.5 sm:left-4 top-3 bottom-3 w-0.5 bg-gradient-to-b from-[#F15E1C] via-[#2E936F] to-[#16221D]"
      />

      {items.map((item, idx) => (
        <motion.div
          key={idx}
          initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 12 }}
          animate={shouldReduceMotion || isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 12 }}
          transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : idx * 0.06 }}
          className="relative p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#1B2823] border border-[#F7D7B0] dark:border-[#2E936F]/30 hover:border-[#2E936F] transition-colors grid grid-cols-1 md:grid-cols-12 gap-3 items-center text-left"
        >
          <span
            aria-hidden="true"
            className="absolute -left-[22px] sm:-left-[30px] top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#FEFAF5] dark:bg-[#16221D] border-2 border-[#2E936F]"
          />
          <div className="md:col-span-4 flex items-center gap-3">
            {item.icon && (
              <div className="p-2 rounded-xl bg-[#FEFAF5] dark:bg-[#16221D] border border-[#F7D7B0] shrink-0">
                {item.icon}
              </div>
            )}
            <div>
              <span className="block text-[10px] font-mono font-bold text-[#2E936F] uppercase">
                {item.badge || `LAYER 0${idx + 1}`}
              </span>
              <h3 className="text-sm sm:text-base font-extrabold font-display text-[#16221D] dark:text-white">
                {item.title}
              </h3>
            </div>
          </div>
          <div className="md:col-span-8">
            <p className="text-xs sm:text-[13px] text-[#4A5C55] dark:text-[#D3EEE4] leading-relaxed font-medium">
              {item.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
