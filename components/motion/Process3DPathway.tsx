"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Target, Blocks, Rocket, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  accent: "orange" | "green";
  Icon: React.ComponentType<{ className?: string }>;
}

const STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discover & Strategize",
    description:
      "Understand business challenges, define objectives and create a clear roadmap.",
    accent: "orange",
    Icon: Target,
  },
  {
    number: "02",
    title: "Build & Implement",
    description:
      "Develop the right technology solutions and bring the strategy to life.",
    accent: "green",
    Icon: Blocks,
  },
  {
    number: "03",
    title: "Launch & Verify",
    description:
      "Deploy solutions, test performance and ensure everything works as expected.",
    accent: "orange",
    Icon: Rocket,
  },
  {
    number: "04",
    title: "Optimize & Scale",
    description:
      "Continuously improve performance and support sustainable business growth.",
    accent: "green",
    Icon: TrendingUp,
  },
];

export function Process3DPathway() {
  return (
    <div className="relative w-full py-2">
      {/* Subtle horizontal connecting line (desktop) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-1/2 left-8 right-8 -translate-y-1/2 h-[2px] bg-gradient-to-r from-[#f15e1c]/20 via-[#f7d7b0] to-[#2e936f]/25 z-0"
      />

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-stretch">
        {STEPS.map((step, idx) => {
          const isGreen = step.accent === "green";
          const Icon = step.Icon;

          return (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.45,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative flex"
            >
              <div
                className={cn(
                  "group w-full h-[330px] sm:h-[345px] rounded-[22px] bg-[#ffffff] dark:bg-[#1b2823] border border-[#f7d7b0] dark:border-[#2a3c35] p-6 sm:p-7 flex flex-col justify-between shadow-[0_12px_30px_-12px_rgba(22,34,29,0.1)] hover:shadow-[0_20px_42px_-12px_rgba(241,94,28,0.18)] hover:border-[#f15e1c]/60 transition-all duration-300 hover:-translate-y-1"
                )}
              >
                {/* TOP: Numbered identifier */}
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-mono font-bold tracking-[0.14em]",
                      isGreen
                        ? "bg-[#2e936f]/12 text-[#2e936f]"
                        : "bg-[#f15e1c]/12 text-[#f15e1c]"
                    )}
                  >
                    {step.number}
                  </span>
                </div>

                {/* MIDDLE: 3D-style icon illustration medallion */}
                <div className="flex items-center justify-center my-4">
                  <div
                    className={cn(
                      "relative w-24 h-24 rounded-3xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:-translate-y-1",
                      isGreen
                        ? "bg-gradient-to-br from-[#eaf6f1] via-[#ffffff] to-[#2e936f]/15 border border-[#2e936f]/25 shadow-[0_16px_30px_-10px_rgba(46,147,111,0.28)]"
                        : "bg-gradient-to-br from-[#fef3eb] via-[#ffffff] to-[#f7d7b0]/45 border border-[#f15e1c]/20 shadow-[0_16px_30px_-10px_rgba(241,94,28,0.28)]"
                    )}
                  >
                    <Icon
                      className={cn(
                        "w-11 h-11",
                        isGreen ? "text-[#2e936f]" : "text-[#f15e1c]"
                      )}
                    />
                  </div>
                </div>

                {/* BOTTOM: Heading & description */}
                <div>
                  <h3 className="font-display font-extrabold text-lg sm:text-[19px] text-[#16221d] dark:text-[#ffffff] leading-snug mb-1.5 group-hover:text-[#f15e1c] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#4a5c55] dark:text-[#d3eee4] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Arrow indicator between cards (desktop) */}
              {idx < STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden lg:flex absolute -right-5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-[#fefaf5] dark:bg-[#16221d] border border-[#f7d7b0] dark:border-[#2a3c35] shadow-xs items-center justify-center text-[#f15e1c]"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
