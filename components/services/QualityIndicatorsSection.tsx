"use client";

import * as React from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  BarChart3,
  Code2,
  Filter,
  Layers,
  ShieldCheck,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface MetricItem {
  id: string;
  title: string;
  description: string;
  accent: "orange" | "green";
  icon: React.ComponentType<{ className?: string }>;
}

const LEFT_METRICS: MetricItem[] = [
  {
    id: "ux-quality",
    title: "User Experience Quality",
    description:
      "Intuitive user journeys, task completion efficiency, and interface usability.",
    accent: "orange",
    icon: Users,
  },
  {
    id: "feature-utilization",
    title: "Feature Utilization",
    description:
      "User interaction with core tools, portal activity, and feature adoption.",
    accent: "green",
    icon: Layers,
  },
  {
    id: "codebase-maintainability",
    title: "Codebase Maintainability",
    description:
      "Clean component structure, automated test coverage, and documentation.",
    accent: "orange",
    icon: Code2,
  },
];

const RIGHT_METRICS: MetricItem[] = [
  {
    id: "performance-speed",
    title: "Performance Speed",
    description:
      "Fast client-side rendering, asset delivery, and low page load times.",
    accent: "green",
    icon: Zap,
  },
  {
    id: "conversion-journeys",
    title: "Conversion Journeys",
    description:
      "Form completion rates, workflow velocity, and user retention.",
    accent: "orange",
    icon: Filter,
  },
  {
    id: "application-reliability",
    title: "Application Reliability",
    description:
      "Uptime monitoring, error-free session completion, and platform stability.",
    accent: "green",
    icon: ShieldCheck,
  },
];

const BOTTOM_METRIC: MetricItem = {
  id: "operational-efficiency",
  title: "Operational Efficiency",
  description:
    "Automated business workflows and reduced manual processing steps.",
  accent: "orange",
  icon: Workflow,
};

const ALL_METRICS: MetricItem[] = [
  LEFT_METRICS[0],
  RIGHT_METRICS[0],
  LEFT_METRICS[1],
  RIGHT_METRICS[1],
  LEFT_METRICS[2],
  RIGHT_METRICS[2],
  BOTTOM_METRIC,
];

interface ConnectorPath {
  id: string;
  d: string;
  color: string;
  nodeX: number;
  nodeY: number;
  delay: number;
  dotBegin: string;
}

const CONNECTOR_PATHS: ConnectorPath[] = [
  {
    id: "conn-ux",
    d: "M 498 138 C 455 110, 425 74, 384 74",
    color: "#F15E1C",
    nodeX: 498,
    nodeY: 138,
    delay: 0.75,
    dotBegin: "1.4s",
  },
  {
    id: "conn-perf",
    d: "M 702 138 C 745 110, 775 74, 816 74",
    color: "#2E936F",
    nodeX: 702,
    nodeY: 138,
    delay: 0.9,
    dotBegin: "1.8s",
  },
  {
    id: "conn-feature",
    d: "M 472 218 C 440 218, 412 218, 384 218",
    color: "#2E936F",
    nodeX: 472,
    nodeY: 218,
    delay: 1.05,
    dotBegin: "2.2s",
  },
  {
    id: "conn-conversion",
    d: "M 728 218 C 760 218, 788 218, 816 218",
    color: "#F15E1C",
    nodeX: 728,
    nodeY: 218,
    delay: 1.2,
    dotBegin: "2.6s",
  },
  {
    id: "conn-code",
    d: "M 498 298 C 455 326, 425 362, 384 362",
    color: "#F15E1C",
    nodeX: 498,
    nodeY: 298,
    delay: 1.35,
    dotBegin: "3.0s",
  },
  {
    id: "conn-reliability",
    d: "M 702 298 C 745 326, 775 362, 816 362",
    color: "#2E936F",
    nodeX: 702,
    nodeY: 298,
    delay: 1.5,
    dotBegin: "3.4s",
  },
  {
    id: "conn-ops",
    d: "M 600 346 L 600 474",
    color: "#F15E1C",
    nodeX: 600,
    nodeY: 346,
    delay: 1.65,
    dotBegin: "3.8s",
  },
];

function MetricCard({
  item,
  delay,
  isInView,
  shouldReduceMotion,
  className,
}: {
  item: MetricItem;
  delay: number;
  isInView: boolean;
  shouldReduceMotion: boolean | null;
  className?: string;
}) {
  const Icon = item.icon;
  const isOrange = item.accent === "orange";

  return (
    <motion.article
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      animate={
        shouldReduceMotion || isInView
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 18 }
      }
      transition={{
        duration: 0.48,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -5 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
      className={cn(
        "group relative overflow-hidden rounded-2xl bg-white dark:bg-[#1B2823] border border-[#F7D7B0] dark:border-[#2E936F]/25 p-5 shadow-[0_8px_24px_-12px_rgba(22,34,29,0.08)] transition-colors duration-300 flex items-center gap-4 text-left",
        isOrange
          ? "hover:border-[#F15E1C] hover:shadow-[0_14px_30px_-12px_rgba(241,94,28,0.22)]"
          : "hover:border-[#2E936F] hover:shadow-[0_14px_30px_-12px_rgba(46,147,111,0.22)]",
        className
      )}
    >
      {/* Top-left subtle brand corner accent */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-0 left-0 w-7 h-2 rounded-br-xl transition-all duration-300 group-hover:w-9",
          isOrange ? "bg-[#F15E1C]" : "bg-[#2E936F]"
        )}
      />

      {/* Icon container */}
      <div
        className={cn(
          "shrink-0 w-13 h-13 rounded-xl border flex items-center justify-center transition-all duration-300",
          isOrange
            ? "bg-[#FEFAF5] dark:bg-[#16221D] border-[#F7D7B0] dark:border-[#F15E1C]/30 text-[#F15E1C] group-hover:bg-[#F15E1C]/10 group-hover:border-[#F15E1C]/50"
            : "bg-[#FEFAF5] dark:bg-[#16221D] border-[#F7D7B0] dark:border-[#2E936F]/30 text-[#2E936F] group-hover:bg-[#2E936F]/10 group-hover:border-[#2E936F]/50"
        )}
      >
        <Icon className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
      </div>

      {/* Text content */}
      <div className="min-w-0 space-y-1">
        <h3
          className={cn(
            "text-base font-extrabold font-display tracking-tight text-[#16221D] dark:text-white transition-colors duration-300",
            isOrange
              ? "group-hover:text-[#F15E1C]"
              : "group-hover:text-[#2E936F]"
          )}
        >
          {item.title}
        </h3>
        <p className="text-xs sm:text-[13px] leading-relaxed text-[#4A5C55] dark:text-[#D3EEE4]/90 font-medium">
          {item.description}
        </p>
      </div>
    </motion.article>
  );
}

function CentralDashboard({
  isInView,
  shouldReduceMotion,
}: {
  isInView: boolean;
  shouldReduceMotion: boolean | null;
}) {
  const bars = [
    { x: 24, y: 68, width: 12, height: 18, delay: 0.35 },
    { x: 42, y: 56, width: 12, height: 30, delay: 0.45 },
    { x: 60, y: 44, width: 12, height: 42, delay: 0.55 },
    { x: 78, y: 30, width: 12, height: 56, delay: 0.65 },
  ];

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? { opacity: 1, scale: 1 }
          : { opacity: 0, scale: 0.88 }
      }
      animate={
        shouldReduceMotion || isInView
          ? { opacity: 1, scale: 1 }
          : { opacity: 0, scale: 0.88 }
      }
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex flex-col items-center justify-center select-none"
    >
      {/* Subtle orange glow pulse after chart completes */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={
            isInView
              ? {
                  opacity: [0.22, 0.45, 0.22],
                  scale: [0.96, 1.05, 0.96],
                }
              : { opacity: 0 }
          }
          transition={{
            delay: 1.3,
            duration: 3.6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute w-52 h-52 rounded-full bg-[#F15E1C]/20 blur-2xl pointer-events-none"
        />
      )}

      {/* Gentle floating container */}
      <motion.div
        animate={
          shouldReduceMotion || !isInView
            ? { y: 0 }
            : { y: [0, -5, 0] }
        }
        transition={{
          delay: 1.1,
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative flex flex-col items-center"
      >
        {/* 3D Floating Dashboard Card */}
        <div className="relative z-20 w-36 h-36 sm:w-40 sm:h-40 rounded-3xl bg-white dark:bg-[#1B2823] border border-[#F7D7B0] dark:border-[#F15E1C]/35 shadow-[0_18px_38px_-12px_rgba(241,94,28,0.28),0_4px_12px_rgba(22,34,29,0.06)] flex items-center justify-center p-4">
          {/* Inner subtle cream frame */}
          <div className="w-full h-full rounded-2xl bg-[#FEFAF5] dark:bg-[#16221D] border border-[#F7D7B0]/60 dark:border-[#2E936F]/25 flex items-center justify-center">
            <svg
              viewBox="0 0 112 100"
              className="w-28 h-24 overflow-visible"
              aria-label="Animated upward performance bar chart"
              role="img"
            >
              {/* Animated bars growing from zero height */}
              {bars.map((bar, idx) => (
                <motion.rect
                  key={idx}
                  x={bar.x}
                  y={bar.y}
                  width={bar.width}
                  height={bar.height}
                  rx={3.5}
                  fill="#F15E1C"
                  style={{
                    transformOrigin: `${bar.x + bar.width / 2}px ${bar.y + bar.height}px`,
                  }}
                  initial={shouldReduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
                  animate={
                    shouldReduceMotion || isInView
                      ? { scaleY: 1 }
                      : { scaleY: 0 }
                  }
                  transition={{
                    duration: 0.45,
                    delay: shouldReduceMotion ? 0 : bar.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              ))}

              {/* Upward trend line drawing left to right */}
              <motion.path
                d="M 22 52 Q 55 46 86 14"
                fill="none"
                stroke="#F15E1C"
                strokeWidth="4.5"
                strokeLinecap="round"
                initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={
                  shouldReduceMotion || isInView
                    ? { pathLength: 1 }
                    : { pathLength: 0 }
                }
                transition={{
                  duration: 0.65,
                  delay: shouldReduceMotion ? 0 : 0.72,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />

              {/* Arrowhead */}
              <motion.path
                d="M 76 14 L 87 13 L 86 24"
                fill="none"
                stroke="#F15E1C"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, pathLength: 1 }
                    : { opacity: 0, pathLength: 0 }
                }
                animate={
                  shouldReduceMotion || isInView
                    ? { opacity: 1, pathLength: 1 }
                    : { opacity: 0, pathLength: 0 }
                }
                transition={{
                  duration: 0.3,
                  delay: shouldReduceMotion ? 0 : 1.18,
                  ease: "easeOut",
                }}
              />
            </svg>
          </div>
        </div>

        {/* 3D Isometric Pedestal Base */}
        <div
          aria-hidden="true"
          className="relative z-10 -mt-5 w-40 h-14 flex items-center justify-center"
        >
          <div className="w-32 h-16 rounded-2xl rotate-45 scale-y-50 bg-gradient-to-br from-white via-[#FEFAF5] to-[#F7D7B0]/80 dark:from-[#1B2823] dark:to-[#16221D] border border-[#F7D7B0] dark:border-[#F15E1C]/30 shadow-[0_14px_24px_-8px_rgba(241,94,28,0.28)]" />
        </div>

        {/* Ground Shadow Ring */}
        <div
          aria-hidden="true"
          className="-mt-1 w-44 h-6 rounded-full bg-gradient-to-r from-transparent via-[#F7D7B0]/65 to-transparent dark:via-[#F15E1C]/20 blur-[1px]"
        />
      </motion.div>
    </motion.div>
  );
}

export function QualityIndicatorsSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      ref={sectionRef}
      id="what-we-measure"
      className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-10 border-b border-[#F7D7B0]/60 dark:border-[#1a1a1a] bg-[#FEFAF5] dark:bg-[#16221D] overflow-hidden"
    >
      {/* Subtle warm radial backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(241,94,28,0.06),transparent_60%)]"
      />

      <div className="relative max-w-[1280px] mx-auto space-y-10 lg:space-y-12">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          animate={
            shouldReduceMotion || isInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 16 }
          }
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#1B2823] border border-[#F7D7B0] dark:border-[#F15E1C]/35 shadow-xs">
            <BarChart3 className="w-3.5 h-3.5 text-[#F15E1C]" />
            <span className="text-[11px] font-bold tracking-widest uppercase text-[#16221D] dark:text-white">
              ENGINEERING METRICS
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-[#16221D] dark:text-white">
            Product Quality &amp; Performance{" "}
            <span className="text-[#F15E1C]">Indicators</span>
          </h2>

          <p className="text-sm sm:text-base text-[#4A5C55] dark:text-[#D3EEE4] font-medium">
            We measure engineering success through user experience quality,
            application speed, uptime, and workflow efficiency.
          </p>
        </motion.div>

        {/* DESKTOP COMPOSITION (lg+): Central Dashboard + 6 Flanking Cards + 7th Bottom Card + SVG Connectors */}
        <div className="hidden lg:block relative">
          {/* Lightweight SVG Connecting Lines Overlay */}
          <svg
            viewBox="0 0 1200 620"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full z-0"
          >
            {/* Outer subtle dashed orbit */}
            <circle
              cx="600"
              cy="218"
              r="168"
              fill="none"
              stroke="#F7D7B0"
              strokeWidth="1.25"
              strokeDasharray="5 6"
              opacity="0.7"
            />
            {/* Inner solid hub ring */}
            <circle
              cx="600"
              cy="218"
              r="128"
              fill="none"
              stroke="#F15E1C"
              strokeWidth="1.5"
              opacity="0.45"
            />

            {/* Connecting paths + animated travelling dots */}
            {CONNECTOR_PATHS.map((conn) => (
              <g key={conn.id}>
                <motion.path
                  id={conn.id}
                  d={conn.d}
                  fill="none"
                  stroke={conn.color}
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeOpacity="0.65"
                  initial={
                    shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }
                  }
                  animate={
                    shouldReduceMotion || isInView
                      ? { pathLength: 1 }
                      : { pathLength: 0 }
                  }
                  transition={{
                    duration: 0.55,
                    delay: shouldReduceMotion ? 0 : conn.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />

                {/* Ring junction node */}
                <motion.circle
                  cx={conn.nodeX}
                  cy={conn.nodeY}
                  r="5.5"
                  className="fill-[#FEFAF5] dark:fill-[#16221D]"
                  stroke={conn.color}
                  strokeWidth="2.5"
                  initial={
                    shouldReduceMotion ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }
                  }
                  animate={
                    shouldReduceMotion || isInView
                      ? { scale: 1, opacity: 1 }
                      : { scale: 0, opacity: 0 }
                  }
                  transition={{
                    duration: 0.3,
                    delay: shouldReduceMotion ? 0 : conn.delay - 0.08,
                  }}
                />

                {/* Travelling glowing dot along each path */}
                {!shouldReduceMotion && isInView && (
                  <circle r="3.5" fill={conn.color} opacity="0.95">
                    <animateMotion
                      dur="3.2s"
                      begin={conn.dotBegin}
                      repeatCount="indefinite"
                      path={conn.d}
                    />
                  </circle>
                )}
              </g>
            ))}
          </svg>

          {/* 3-Column + Bottom Center Grid matching the 1200x620 SVG coordinate space */}
          <div className="relative z-10 grid grid-cols-[1fr_340px_1fr] xl:grid-cols-[1fr_380px_1fr] gap-x-8 items-start">
            {/* Left Column: 3 equal-height cards */}
            <div className="grid grid-rows-3 gap-5">
              {LEFT_METRICS.map((item, idx) => (
                <MetricCard
                  key={item.id}
                  item={item}
                  delay={0.95 + idx * 0.28}
                  isInView={isInView}
                  shouldReduceMotion={shouldReduceMotion}
                  className="min-h-[138px] xl:h-[132px]"
                />
              ))}
            </div>

            {/* Center Column: Central 3D Dashboard */}
            <div className="min-h-[436px] flex items-center justify-center">
              <CentralDashboard
                isInView={isInView}
                shouldReduceMotion={shouldReduceMotion}
              />
            </div>

            {/* Right Column: 3 equal-height cards */}
            <div className="grid grid-rows-3 gap-5">
              {RIGHT_METRICS.map((item, idx) => (
                <MetricCard
                  key={item.id}
                  item={item}
                  delay={1.08 + idx * 0.28}
                  isInView={isInView}
                  shouldReduceMotion={shouldReduceMotion}
                  className="min-h-[138px] xl:h-[132px]"
                />
              ))}
            </div>

            {/* 7th Card: Centered beneath the central dashboard */}
            <div className="col-span-3 flex justify-center mt-10">
              <MetricCard
                item={BOTTOM_METRIC}
                delay={1.82}
                isInView={isInView}
                shouldReduceMotion={shouldReduceMotion}
                className="w-full max-w-[400px] min-h-[132px]"
              />
            </div>
          </div>
        </div>

        {/* TABLET & MOBILE COMPOSITION (< lg): Central Dashboard followed by responsive card grid */}
        <div className="lg:hidden space-y-4">
          <div className="flex flex-col items-center pt-2">
            <CentralDashboard
              isInView={isInView}
              shouldReduceMotion={shouldReduceMotion}
            />
            <div
              aria-hidden="true"
              className="w-px h-8 bg-gradient-to-b from-[#F15E1C] to-[#2E936F]/40 mt-2"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {ALL_METRICS.map((item, idx) => (
              <MetricCard
                key={item.id}
                item={item}
                delay={0.25 + idx * 0.08}
                isInView={isInView}
                shouldReduceMotion={shouldReduceMotion}
                className={cn(
                  "h-full min-h-[118px]",
                  idx === ALL_METRICS.length - 1 &&
                    "md:col-span-2 md:max-w-[420px] md:mx-auto md:w-full"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
