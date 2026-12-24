"use client";

import * as React from "react";
import { useI18n } from "@/lib/i18n/I18nProvider";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "framer-motion";
import {
  Layers,
  ArrowRight,
  Zap,
  ShieldCheck,
  CheckCircle2,
  TrendingUp,
  Cpu,
  BarChart3,
  Cloud,
  RefreshCw,
} from "lucide-react";
import { Button3D } from "@/components/ui/button-3d";
import { cn } from "@/lib/utils";

interface TransformationStep {
  step: string;
  title: string;
  challenge: string;
  solution: string;
  metric: string;
  metricLabel: string;
  icon: React.ReactNode;
  color: string;
}

const transformationSteps: TransformationStep[] = [
  {
    step: "01",
    title: "LEGACY RESTRUCTURE",
    challenge: "Tech debt & slow builds",
    solution: "Microservices & Next.js",
    metric: "Audit",
    metricLabel: "System Refactoring",
    icon: <RefreshCw className="w-6 h-6 text-[#f15e1c]" />,
    color: "#f15e1c",
  },
  {
    step: "02",
    title: "CLOUD MODERNIZE",
    challenge: "High cloud costs & lag",
    solution: "Edge caching & SSR",
    metric: "Speed",
    metricLabel: "Cloud Architecture Tuning",
    icon: <Cloud className="w-6 h-6 text-[#2e936f]" />,
    color: "#2e936f",
  },
  {
    step: "03",
    title: "AUTOMATE & COMPLY",
    challenge: "DPDP & UAE privacy rules",
    solution: "Auto compliance & ISO",
    metric: "Comply",
    metricLabel: "DPDP Privacy Governance",
    icon: <ShieldCheck className="w-6 h-6 text-[#fab60a]" />,
    color: "#fab60a",
  },
  {
    step: "04",
    title: "SCALABLE GROWTH",
    challenge: "Unfocused B2B demand & low lead conversion",
    solution: "Closed-loop marketing & high-intent funnel design",
    metric: "Growth",
    metricLabel: "Conversion Funnel Optimization",
    icon: <TrendingUp className="w-6 h-6 text-[#f15e1c]" />,
    color: "#f15e1c",
  },
];

export function CaseStudy3DTransformation() {
  const { tPhrase } = useI18n();
  const containerRef = React.useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = React.useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const rawProgressLine = useTransform(scrollYProgress, [0.2, 0.8], [0, 100]);
  const smoothProgressVal = useSpring(rawProgressLine, { damping: 30, stiffness: 100, mass: 0.6 });
  const progressLineWidth = useTransform(smoothProgressVal, (v) => `${v}%`);

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[1760px] mx-auto px-4 sm:px-8 lg:px-12 py-1 md:py-2 select-none"
    >
      <div className="w-full rounded-[3rem] bg-[#ffffff] dark:bg-[#0a0a0a] border border-[#f7d7b0] dark:border-[#1a1a1a] shadow-2xl p-4 sm:p-6 md:p-6 space-y-6 relative overflow-hidden transition-all duration-300">
        {/* Background Ambient Glow */}
        <div className="absolute top-0 right-0 w-full h-96 bg-radial from-[#f15e1c]/10 via-[#2e936f]/5 to-transparent rounded-full blur-3xl pointer-events-none" />

        {/* Full-Width Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#f7d7b0] dark:border-[#1a1a1a] pb-6">
          <div className="space-y-3 min-w-0 flex-1 max-w-4xl">
            <h2 className="text-2xl sm:text-3xl lg:text-[32px] xl:text-[38px] 2xl:text-[44px] font-extrabold font-display text-[#1b2823] dark:text-[#ffffff] tracking-tight leading-[1.12] lg:whitespace-nowrap">
              {tPhrase("From Legacy Friction to Modern Acceleration")}
            </h2>
            <p className="text-base sm:text-lg text-[#4a5c55] dark:text-[#d3eee4] leading-relaxed max-w-3xl">
              We systematically transition legacy infrastructure into high-performance, compliant, and revenue-accelerating digital platforms across India, UAE, and global enterprise hubs.
            </p>
          </div>
          <Link
            href="/case-studies"
            className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full whitespace-nowrap px-7 py-3.5 bg-[#f15e1c] hover:bg-[#d94e10] text-white font-bold text-sm sm:text-base shadow-md shadow-[#f15e1c]/25 transition-all duration-200 hover:-translate-y-0.5"
          >
            <span>{tPhrase("Explore Case Studies")}</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
        </div>

        {/* Full Width 4-Step Transformation Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-8 relative items-stretch">
          {/* Progress Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1.5 bg-[#f7d7b0] dark:bg-[#1a1a1a] -translate-y-1/2 z-0">
            <motion.div
              style={{ width: shouldReduceMotion ? "100%" : progressLineWidth }}
              className="h-full bg-gradient-to-r from-[#f15e1c] via-[#2e936f] to-[#fab60a]"
            />
          </div>

          {transformationSteps.map((step, idx) => {
            const isActive = activeStep === idx;
            const accentBorderClass =
              idx === 0
                ? "hover:border-[#f15e1c] hover:shadow-[#f15e1c]/15"
                : idx === 1
                ? "hover:border-[#2e936f] hover:shadow-[#2e936f]/15"
                : idx === 2
                ? "hover:border-[#fab60a] hover:shadow-[#fab60a]/15"
                : "hover:border-[#f15e1c] hover:shadow-[#f15e1c]/15";

            const accentBadgeBg =
              idx === 0
                ? "bg-[#fce3d3] text-[#f15e1c]"
                : idx === 1
                ? "bg-[#d3eee4] text-[#2e936f]"
                : idx === 2
                ? "bg-[#fff7d1] text-[#b88000]"
                : "bg-[#fce3d3] text-[#f15e1c]";

            return (
              <motion.div
                key={step.step}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                onClick={() => setActiveStep(idx)}
                className={cn(
                  "relative z-10 p-3.5 sm:p-8 rounded-2xl sm:rounded-3xl border shadow-md sm:shadow-lg transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-2.5 sm:space-y-6 h-full min-h-[168px] sm:min-h-[280px] group",
                  accentBorderClass,
                  isActive
                    ? "bg-[#fefaf5] dark:bg-[#16221d] border-[#f15e1c] ring-2 ring-[#f15e1c]/30 shadow-[#f15e1c]/20"
                    : "bg-white dark:bg-[#1a2622] border-[#f7d7b0] dark:border-[#1a1a1a] hover:bg-[#FBF3EA] dark:hover:bg-[#121c18]"
                )}
              >
                {/* Step Header */}
                <div className="flex items-center justify-between">
                  <span className={cn("text-[10px] sm:text-xs font-mono font-extrabold px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full border border-current/20 shadow-xs", accentBadgeBg)}>
                    STEP {step.step}
                  </span>
                </div>

                {/* Step Body */}
                <div className="space-y-2 sm:space-y-3">
                  <h3 className="text-sm sm:text-lg font-extrabold font-display text-[#1b2823] dark:text-[#ffffff] group-hover:text-[#f15e1c] dark:group-hover:text-[#f15e1c] transition-colors leading-snug tracking-tight">
                    {step.title}
                  </h3>
                  <div className="space-y-1.5 sm:space-y-2 text-[10.5px] sm:text-xs">
                    <div className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-red-500/10 dark:bg-red-950/20 text-[#1b2823] dark:text-[#ffffff] border border-red-500/20">
                      <span className="font-mono font-bold text-red-600 dark:text-red-400 uppercase mr-1">CHALLENGE:</span>
                      <span>{step.challenge}</span>
                    </div>
                    <div className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-[#2e936f]/10 dark:bg-[#2e936f]/20 text-[#1b2823] dark:text-[#ffffff] border border-[#2e936f]/30">
                      <span className="font-mono font-bold text-[#2e936f] uppercase mr-1">SOLUTION:</span>
                      <span>{step.solution}</span>
                    </div>
                  </div>
                </div>

                {/* Step Metric Highlight */}
                <div className="pt-2.5 sm:pt-4 border-t border-[#f7d7b0]/60 dark:border-[#1a1a1a] flex items-center justify-between gap-1">
                  <div>
                    <div className="text-lg sm:text-3xl font-extrabold font-display text-[#f15e1c] group-hover:scale-105 origin-left transition-transform duration-200">
                      {step.metric}
                    </div>
                    <div className="text-[10px] sm:text-xs font-semibold text-[#4a5c55] dark:text-[#d3eee4] mt-0.5">
                      {step.metricLabel}
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
                    <CheckCircle2 className={cn("w-4 h-4 sm:w-6 sm:h-6 shrink-0 transition-colors duration-200", isActive ? "text-[#f15e1c]" : "text-[#2e936f] group-hover:text-[#f15e1c]")} />
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-transparent group-hover:text-[#f15e1c] group-hover:translate-x-1 transition-all duration-200" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Full-Width Impact Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#fefaf5] dark:bg-[#16221d] border border-[#f7d7b0] dark:border-[#1a1a1a] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-sm sm:text-base text-[#1b2823] dark:text-[#ffffff]">
            <BarChart3 className="w-6 h-6 text-[#f15e1c] shrink-0" />
            <span className="font-semibold">
              Enterprise Transformation Practice: <strong className="text-[#c2410c] dark:text-[#f15e1c]">Architecture Modernization</strong> &amp; <strong className="text-[#1e6b50] dark:text-[#74c4ab]">Privacy Compliance Support</strong>
            </span>
          </div>
          <Link href="/contact" className="shrink-0 w-full sm:w-auto">
            <Button3D variant="primary" size="lg" className="w-full sm:w-auto" rightIcon={<ArrowRight className="w-5 h-5 ml-1" />}>
              Book a Free Consultation
            </Button3D>
          </Link>
        </div>
      </div>
    </div>
  );
}
