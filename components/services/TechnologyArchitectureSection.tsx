"use client";

import * as React from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  AppWindow,
  Cloud,
  Code2,
  Database,
  Layers,
  Link2,
} from "lucide-react";
import { cn } from "@/lib/utils";

type LayerId = "frontend" | "application" | "data" | "integration" | "cloud";

interface ArchLayer {
  id: LayerId;
  layerNum: string;
  title: string;
  shortLabel: string;
  tech: string;
  description: string;
  accent: "orange" | "green";
  icon: React.ComponentType<{ className?: string }>;
}

const ARCH_LAYERS: Record<LayerId, ArchLayer> = {
  frontend: {
    id: "frontend",
    layerNum: "01",
    title: "Frontend Layer",
    shortLabel: "Frontend",
    tech: "React / Next.js / TypeScript / Tailwind CSS",
    description:
      "Component-driven interfaces engineered for accessibility, speed, and responsive cross-device consistency.",
    accent: "orange",
    icon: AppWindow,
  },
  application: {
    id: "application",
    layerNum: "02",
    title: "Application Layer",
    shortLabel: "Application",
    tech: "Node.js / Next.js Server Components / REST & GraphQL APIs",
    description:
      "Secure server-side business logic, authentication controllers, and scalable API endpoints.",
    accent: "green",
    icon: Code2,
  },
  data: {
    id: "data",
    layerNum: "03",
    title: "Data Layer",
    shortLabel: "Data",
    tech: "PostgreSQL / Redis / Prisma ORM",
    description:
      "Optimized relational database schemas, caching layers, and structured data queries.",
    accent: "orange",
    icon: Database,
  },
  integration: {
    id: "integration",
    layerNum: "04",
    title: "Integration Layer",
    shortLabel: "Integration",
    tech: "REST Webhooks / GraphQL / Payment Connectors / CRM Sync",
    description:
      "Third-party service connections, asynchronous message queues, and bidirectional API synchronization.",
    accent: "green",
    icon: Link2,
  },
  cloud: {
    id: "cloud",
    layerNum: "05",
    title: "Cloud & Delivery",
    shortLabel: "Cloud",
    tech: "AWS / Azure / Vercel / Docker / GitHub Actions",
    description:
      "Cloud infrastructure, automated build pipelines, production deployment, and monitoring.",
    accent: "green",
    icon: Cloud,
  },
};

const ORDERED_LAYERS_MOBILE: ArchLayer[] = [
  ARCH_LAYERS.frontend,
  ARCH_LAYERS.application,
  ARCH_LAYERS.data,
  ARCH_LAYERS.integration,
  ARCH_LAYERS.cloud,
];

interface ConnectorDef {
  id: LayerId;
  d: string;
  nodeX: number;
  nodeY: number;
  delay: number;
  dotBegin: string;
}

const DESKTOP_CONNECTORS: ConnectorDef[] = [
  {
    id: "frontend",
    d: "M 490 128 C 445 128, 425 84, 384 84",
    nodeX: 454,
    nodeY: 112,
    delay: 0.9,
    dotBegin: "1.6s",
  },
  {
    id: "application",
    d: "M 710 172 C 755 172, 775 84, 816 84",
    nodeX: 750,
    nodeY: 138,
    delay: 1.05,
    dotBegin: "2.0s",
  },
  {
    id: "integration",
    d: "M 490 264 C 445 264, 425 304, 384 304",
    nodeX: 450,
    nodeY: 280,
    delay: 1.2,
    dotBegin: "2.4s",
  },
  {
    id: "data",
    d: "M 710 220 C 755 220, 775 304, 816 304",
    nodeX: 752,
    nodeY: 256,
    delay: 1.35,
    dotBegin: "2.8s",
  },
  {
    id: "cloud",
    d: "M 600 356 L 600 444",
    nodeX: 600,
    nodeY: 368,
    delay: 1.5,
    dotBegin: "3.2s",
  },
];

interface StackSlabConfig {
  id: LayerId;
  label: string;
  yOffset: number;
  revealDelay: number;
  topGradStart: string;
  topGradEnd: string;
  sideColor: string;
  strokeColor: string;
  textColor: string;
  iconColor: string;
  glowColor: string;
}

// Ordered bottom-to-top for sequential bottom-up reveal and proper SVG painter's order
const STACK_SLABS_BOTTOM_UP: StackSlabConfig[] = [
  {
    id: "cloud",
    label: "Cloud & Delivery",
    yOffset: 280,
    revealDelay: 0.2,
    topGradStart: "#2E5E48",
    topGradEnd: "#1E4231",
    sideColor: "#16221D",
    strokeColor: "#3D7A5E",
    textColor: "#FFFFFF",
    iconColor: "#FFFFFF",
    glowColor: "rgba(46, 147, 111, 0.45)",
  },
  {
    id: "integration",
    label: "Integration",
    yOffset: 222,
    revealDelay: 0.34,
    topGradStart: "#CFE9C8",
    topGradEnd: "#A9D49F",
    sideColor: "#85B87B",
    strokeColor: "#E4F5DF",
    textColor: "#16221D",
    iconColor: "#2E936F",
    glowColor: "rgba(46, 147, 111, 0.38)",
  },
  {
    id: "data",
    label: "Data",
    yOffset: 164,
    revealDelay: 0.48,
    topGradStart: "#E2F2DB",
    topGradEnd: "#C2E3B6",
    sideColor: "#9CC98D",
    strokeColor: "#F2FAEF",
    textColor: "#16221D",
    iconColor: "#2E936F",
    glowColor: "rgba(241, 94, 28, 0.35)",
  },
  {
    id: "application",
    label: "Application",
    yOffset: 106,
    revealDelay: 0.62,
    topGradStart: "#FFE0C4",
    topGradEnd: "#F9B886",
    sideColor: "#EC9454",
    strokeColor: "#FFF0E2",
    textColor: "#16221D",
    iconColor: "#F15E1C",
    glowColor: "rgba(241, 94, 28, 0.42)",
  },
  {
    id: "frontend",
    label: "Frontend",
    yOffset: 48,
    revealDelay: 0.76,
    topGradStart: "#FFFFFF",
    topGradEnd: "#FDF1E4",
    sideColor: "#F2D0AE",
    strokeColor: "#FFFFFF",
    textColor: "#16221D",
    iconColor: "#F15E1C",
    glowColor: "rgba(241, 94, 28, 0.42)",
  },
];

function SlabIcon({ id, color }: { id: LayerId; color: string }) {
  switch (id) {
    case "frontend":
      return (
        <g stroke={color} strokeWidth="1.9" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-10" y="-8" width="20" height="16" rx="3" />
          <line x1="-10" y1="-2" x2="10" y2="-2" />
        </g>
      );
    case "application":
      return (
        <g stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="-5,-5 -10,0 -5,5" />
          <polyline points="5,-5 10,0 5,5" />
          <line x1="2" y1="-6" x2="-2" y2="6" />
        </g>
      );
    case "data":
      return (
        <g stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="-5" rx="8" ry="3.2" />
          <path d="M -8 -5 L -8 5 C -8 6.8, 8 6.8, 8 5 L 8 -5" />
          <path d="M -8 0 C -8 1.8, 8 1.8, 8 0" />
        </g>
      );
    case "integration":
      return (
        <g stroke={color} strokeWidth="1.9" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M -3 3 L -6 6 A 4.2 4.2 0 0 1 -12 0 L -8 -4 A 4.2 4.2 0 0 1 -2 -4" />
          <path d="M 3 -3 L 6 -6 A 4.2 4.2 0 0 1 12 0 L 8 4 A 4.2 4.2 0 0 1 2 4" />
          <line x1="-4" y1="4" x2="4" y2="-4" />
        </g>
      );
    case "cloud":
      return (
        <g stroke={color} strokeWidth="1.9" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M -6 5 H 6 A 4.5 4.5 0 0 0 7.2 -3.8 A 6 6 0 0 0 -4.5 -5 A 4.5 4.5 0 0 0 -6 5 Z" />
        </g>
      );
  }
}

function IsometricStack({
  isInView,
  shouldReduceMotion,
  activeLayer,
  onHoverLayer,
}: {
  isInView: boolean;
  shouldReduceMotion: boolean | null;
  activeLayer: LayerId | null;
  onHoverLayer: (id: LayerId | null) => void;
}) {
  // Rounded isometric diamond path centered at (180, 0)
  const topDiamond =
    "M 180 -44 L 284 0 Q 294 4 284 9 L 180 53 Q 170 57 160 53 L 56 9 Q 46 4 56 0 L 160 -44 Q 170 -48 180 -44 Z";
  const sideBevel =
    "M 50 5 L 50 18 Q 50 22 58 26 L 160 70 Q 170 74 180 70 L 282 26 Q 290 22 290 18 L 290 5 L 284 9 L 180 53 Q 170 57 160 53 L 56 9 Z";

  return (
    <motion.div
      animate={
        shouldReduceMotion || !isInView
          ? { y: 0 }
          : { y: [0, -5, 0] }
      }
      transition={{
        delay: 1.1,
        duration: 5.5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="relative w-full max-w-[340px] sm:max-w-[360px] mx-auto select-none"
    >
      <svg
        viewBox="0 0 340 392"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="5-Layer Isometric Technology Architecture Stack"
      >
        <defs>
          {STACK_SLABS_BOTTOM_UP.map((slab) => (
            <linearGradient
              key={`grad-${slab.id}`}
              id={`slab-grad-${slab.id}`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor={slab.topGradStart} />
              <stop offset="100%" stopColor={slab.topGradEnd} />
            </linearGradient>
          ))}
          <radialGradient id="pedestal-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F15E1C" stopOpacity="0.28" />
            <stop offset="70%" stopColor="#F7D7B0" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#F15E1C" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Glowing Base Pedestal */}
        <g transform="translate(170, 340)">
          <ellipse cx="0" cy="4" rx="140" ry="44" fill="url(#pedestal-glow)" />
          <ellipse
            cx="0"
            cy="0"
            rx="116"
            ry="34"
            fill="none"
            stroke="#F15E1C"
            strokeOpacity="0.35"
            strokeWidth="2"
          />
          <ellipse
            cx="0"
            cy="0"
            rx="98"
            ry="27"
            className="fill-[#FEFAF5]/70 dark:fill-[#1B2823]/85"
            stroke="#F7D7B0"
            strokeOpacity="0.7"
            strokeWidth="1.2"
          />
        </g>

        {/* 5 Isometric Slabs (bottom-to-top) */}
        {STACK_SLABS_BOTTOM_UP.map((slab) => {
          const isActive = activeLayer === slab.id;

          return (
            <motion.g
              key={slab.id}
              transform={`translate(0, ${slab.yOffset})`}
              initial={
                shouldReduceMotion
                  ? { opacity: 1, y: slab.yOffset }
                  : { opacity: 0, y: slab.yOffset + 22 }
              }
              animate={
                shouldReduceMotion || isInView
                  ? {
                      opacity: 1,
                      y: isActive && !shouldReduceMotion ? slab.yOffset - 6 : slab.yOffset,
                    }
                  : { opacity: 0, y: slab.yOffset + 22 }
              }
              transition={{
                opacity: {
                  duration: 0.45,
                  delay: shouldReduceMotion ? 0 : slab.revealDelay,
                },
                y: {
                  duration: isActive ? 0.25 : 0.5,
                  delay: isActive ? 0 : shouldReduceMotion ? 0 : slab.revealDelay,
                  ease: [0.22, 1, 0.36, 1],
                },
              }}
              onMouseEnter={() => onHoverLayer(slab.id)}
              onMouseLeave={() => onHoverLayer(null)}
              onClick={() => onHoverLayer(isActive ? null : slab.id)}
              style={{
                cursor: "pointer",
                filter: isActive
                  ? `drop-shadow(0 12px 18px ${slab.glowColor})`
                  : "drop-shadow(0 8px 12px rgba(22, 34, 29, 0.1))",
              }}
            >
              {/* Extruded 3D side */}
              <path d={sideBevel} fill={slab.sideColor} />

              {/* Top face */}
              <path
                d={topDiamond}
                fill={`url(#slab-grad-${slab.id})`}
                stroke={isActive ? "#F15E1C" : slab.strokeColor}
                strokeWidth={isActive ? "2" : "1.2"}
              />

              {/* Centered Icon + Label positioned in the unobstructed face of each slab */}
              <g
                transform={`translate(170, ${slab.id === "frontend" ? 5 : 22})`}
              >
                <g
                  transform={`translate(${
                    slab.id === "cloud"
                      ? -58
                      : slab.id === "application" || slab.id === "integration"
                        ? -44
                        : slab.id === "frontend"
                          ? -38
                          : -26
                  }, 0) scale(0.86)`}
                >
                  <SlabIcon id={slab.id} color={slab.iconColor} />
                </g>
                <text
                  x={
                    slab.id === "cloud"
                      ? -41
                      : slab.id === "application" || slab.id === "integration"
                        ? -26
                        : slab.id === "frontend"
                          ? -20
                          : -8
                  }
                  y="4.5"
                  fill={slab.textColor}
                  fontSize={slab.id === "cloud" ? "12" : "13"}
                  fontWeight="700"
                  fontFamily="var(--font-display), sans-serif"
                  letterSpacing="-0.01em"
                >
                  {slab.label}
                </text>
              </g>
            </motion.g>
          );
        })}
      </svg>
    </motion.div>
  );
}

function ArchitectureCard({
  layer,
  delay,
  isInView,
  shouldReduceMotion,
  isActive,
  onHover,
  className,
}: {
  layer: ArchLayer;
  delay: number;
  isInView: boolean;
  shouldReduceMotion: boolean | null;
  isActive: boolean;
  onHover: (id: LayerId | null) => void;
  className?: string;
}) {
  const Icon = layer.icon;
  const isOrange = layer.accent === "orange";

  return (
    <motion.article
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      animate={
        shouldReduceMotion || isInView
          ? { opacity: 1, y: isActive && !shouldReduceMotion ? -4 : 0 }
          : { opacity: 0, y: 18 }
      }
      transition={{
        opacity: {
          duration: 0.45,
          delay: shouldReduceMotion ? 0 : delay,
        },
        y: {
          duration: isActive ? 0.22 : 0.45,
          delay: isActive ? 0 : shouldReduceMotion ? 0 : delay,
          ease: [0.22, 1, 0.36, 1],
        },
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
      onMouseEnter={() => onHover(layer.id)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onHover(isActive ? null : layer.id)}
      onFocus={() => onHover(layer.id)}
      onBlur={() => onHover(null)}
      tabIndex={0}
      className={cn(
        "group relative overflow-hidden rounded-2xl bg-white dark:bg-[#1B2823] border p-5 transition-all duration-300 flex items-start gap-4 text-left outline-none",
        isActive
          ? isOrange
            ? "border-[#F15E1C] shadow-[0_14px_30px_-10px_rgba(241,94,28,0.28)]"
            : "border-[#2E936F] shadow-[0_14px_30px_-10px_rgba(46,147,111,0.28)]"
          : "border-[#F7D7B0] dark:border-[#2E936F]/25 shadow-[0_8px_24px_-12px_rgba(22,34,29,0.08)]",
        isOrange
          ? "hover:border-[#F15E1C] hover:shadow-[0_14px_30px_-10px_rgba(241,94,28,0.24)]"
          : "hover:border-[#2E936F] hover:shadow-[0_14px_30px_-10px_rgba(46,147,111,0.24)]",
        className
      )}
    >
      {/* Top-left corner brand accent */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-0 left-0 w-7 h-2 rounded-br-xl transition-all duration-300 group-hover:w-9",
          isOrange ? "bg-[#F15E1C]" : "bg-[#2E936F]"
        )}
      />

      {/* Icon box */}
      <div
        className={cn(
          "shrink-0 w-12 h-12 mt-1 rounded-xl border flex items-center justify-center transition-all duration-300",
          isOrange
            ? "bg-[#FEFAF5] dark:bg-[#16221D] border-[#F7D7B0] dark:border-[#F15E1C]/30 text-[#F15E1C] group-hover:bg-[#F15E1C]/10"
            : "bg-[#FEFAF5] dark:bg-[#16221D] border-[#F7D7B0] dark:border-[#2E936F]/30 text-[#2E936F] group-hover:bg-[#2E936F]/10"
        )}
      >
        <Icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
      </div>

      {/* Card body */}
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center gap-2 pb-0.5 border-b border-[#F7D7B0]/50 dark:border-[#2E936F]/20">
          <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-[#2E936F]">
            LAYER {layer.layerNum}
          </span>
        </div>

        <h3 className="text-base font-extrabold font-display tracking-tight text-[#16221D] dark:text-white pt-0.5">
          {layer.title}
        </h3>

        <p className="text-[11px] font-mono font-bold text-[#F15E1C] leading-snug">
          {layer.tech}
        </p>

        <p className="text-xs leading-relaxed text-[#4A5C55] dark:text-[#D3EEE4]/90 font-medium pt-0.5">
          {layer.description}
        </p>
      </div>
    </motion.article>
  );
}

export function TechnologyArchitectureSection({
  children,
}: {
  children?: React.ReactNode;
}) {
  const sectionRef = React.useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();
  const [activeLayer, setActiveLayer] = React.useState<LayerId | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const stackParallaxY = useTransform(scrollYProgress, [0, 1], [14, -14]);

  return (
    <section
      ref={sectionRef}
      id="technology-architecture"
      className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-10 border-b border-[#F7D7B0]/60 dark:border-[#1a1a1a] bg-[#FEFAF5] dark:bg-[#16221D] overflow-hidden"
    >
      {/* Soft radial gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(241,94,28,0.07),transparent_58%),radial-gradient(circle_at_80%_20%,rgba(46,147,111,0.05),transparent_45%)]"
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
            <Layers className="w-3.5 h-3.5 text-[#F15E1C]" />
            <span className="text-[11px] font-bold tracking-widest uppercase text-[#16221D] dark:text-white">
              TECHNOLOGY FOUNDATION
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-[#16221D] dark:text-white">
            Modern Technology{" "}
            <span className="text-[#F15E1C]">Architecture</span>
          </h2>

          <p className="text-sm sm:text-base text-[#4A5C55] dark:text-[#D3EEE4] font-medium">
            Clean separation of concerns across frontend, application logic,
            database, integrations, and cloud infrastructure.
          </p>
        </motion.div>

        {/* DESKTOP COMPOSITION (lg+): 5-Layer Isometric Stack + 5 Surrounding Cards + SVG Connectors */}
        <div className="hidden lg:block relative">
          {/* SVG Connecting Lines Overlay */}
          <svg
            viewBox="0 0 1200 620"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full z-0"
          >
            {DESKTOP_CONNECTORS.map((conn) => {
              const isHighlighted = activeLayer === conn.id;
              return (
                <g key={conn.id}>
                  <motion.path
                    d={conn.d}
                    fill="none"
                    stroke="#F15E1C"
                    strokeWidth={isHighlighted ? "2.4" : "1.6"}
                    strokeOpacity={isHighlighted ? "0.95" : "0.6"}
                    strokeLinecap="round"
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

                  {/* Glowing connection node */}
                  <motion.g
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1, scale: 1 }
                        : { opacity: 0, scale: 0 }
                    }
                    animate={
                      shouldReduceMotion || isInView
                        ? { opacity: 1, scale: isHighlighted ? 1.2 : 1 }
                        : { opacity: 0, scale: 0 }
                    }
                    transition={{
                      duration: 0.3,
                      delay: shouldReduceMotion ? 0 : conn.delay + 0.15,
                    }}
                  >
                    <circle
                      cx={conn.nodeX}
                      cy={conn.nodeY}
                      r="9"
                      fill="#F15E1C"
                      fillOpacity="0.16"
                    />
                    <circle
                      cx={conn.nodeX}
                      cy={conn.nodeY}
                      r="5"
                      className="fill-[#FEFAF5] dark:fill-[#16221D]"
                      stroke="#F15E1C"
                      strokeWidth="2.5"
                    />
                  </motion.g>

                  {/* Travelling glowing dot */}
                  {!shouldReduceMotion && isInView && (
                    <circle r="3.5" fill="#F15E1C" opacity="0.95">
                      <animateMotion
                        dur="3.4s"
                        begin={conn.dotBegin}
                        repeatCount="indefinite"
                        path={conn.d}
                      />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>

          {/* 3-Column + Bottom Center Grid */}
          <div className="relative z-10 grid grid-cols-[1fr_340px_1fr] xl:grid-cols-[1fr_380px_1fr] gap-x-8 items-start">
            {/* Left Column: Frontend (Top-Left) + Integration (Middle-Left) */}
            <div className="grid grid-rows-2 gap-8 pt-2">
              <ArchitectureCard
                layer={ARCH_LAYERS.frontend}
                delay={0.95}
                isInView={isInView}
                shouldReduceMotion={shouldReduceMotion}
                isActive={activeLayer === "frontend"}
                onHover={setActiveLayer}
                className="min-h-[172px]"
              />
              <ArchitectureCard
                layer={ARCH_LAYERS.integration}
                delay={1.25}
                isInView={isInView}
                shouldReduceMotion={shouldReduceMotion}
                isActive={activeLayer === "integration"}
                onHover={setActiveLayer}
                className="min-h-[172px]"
              />
            </div>

            {/* Center Column: 5-Layer Isometric Stack with subtle parallax */}
            <motion.div
              style={shouldReduceMotion ? undefined : { y: stackParallaxY }}
              className="h-[390px] flex items-center justify-center"
            >
              <IsometricStack
                isInView={isInView}
                shouldReduceMotion={shouldReduceMotion}
                activeLayer={activeLayer}
                onHoverLayer={setActiveLayer}
              />
            </motion.div>

            {/* Right Column: Application (Top-Right) + Data (Middle-Right) */}
            <div className="grid grid-rows-2 gap-8 pt-2">
              <ArchitectureCard
                layer={ARCH_LAYERS.application}
                delay={1.1}
                isInView={isInView}
                shouldReduceMotion={shouldReduceMotion}
                isActive={activeLayer === "application"}
                onHover={setActiveLayer}
                className="min-h-[172px]"
              />
              <ArchitectureCard
                layer={ARCH_LAYERS.data}
                delay={1.4}
                isInView={isInView}
                shouldReduceMotion={shouldReduceMotion}
                isActive={activeLayer === "data"}
                onHover={setActiveLayer}
                className="min-h-[172px]"
              />
            </div>

            {/* Bottom-Center: Cloud & Delivery */}
            <div className="col-span-3 flex justify-center mt-12">
              <ArchitectureCard
                layer={ARCH_LAYERS.cloud}
                delay={1.55}
                isInView={isInView}
                shouldReduceMotion={shouldReduceMotion}
                isActive={activeLayer === "cloud"}
                onHover={setActiveLayer}
                className="w-full max-w-[420px] min-h-[164px]"
              />
            </div>
          </div>
        </div>

        {/* TABLET & MOBILE COMPOSITION (< lg): Central Isometric Stack followed by 5 clearly numbered cards */}
        <div className="lg:hidden space-y-8">
          <div className="flex justify-center">
            <IsometricStack
              isInView={isInView}
              shouldReduceMotion={shouldReduceMotion}
              activeLayer={activeLayer}
              onHoverLayer={setActiveLayer}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {ORDERED_LAYERS_MOBILE.map((layer, idx) => (
              <ArchitectureCard
                key={layer.id}
                layer={layer}
                delay={0.25 + idx * 0.08}
                isInView={isInView}
                shouldReduceMotion={shouldReduceMotion}
                isActive={activeLayer === layer.id}
                onHover={setActiveLayer}
                className={cn(
                  "h-full",
                  idx === ORDERED_LAYERS_MOBILE.length - 1 &&
                    "md:col-span-2 md:max-w-[440px] md:mx-auto md:w-full"
                )}
              />
            ))}
          </div>
        </div>

        {/* Optional Engineering Pillars Footer */}
        {children}
      </div>
    </section>
  );
}
