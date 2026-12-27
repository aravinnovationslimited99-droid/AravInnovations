"use client";

import * as React from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CinematicBrandIntro } from "./CinematicBrandIntro";
import { HeroServicesOrbit3D } from "./HeroServicesOrbit3D";
import { HeroFluidWaves } from "./HeroFluidWaves";
import { ArrowRight, Rocket, TrendingUp, Layers } from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nProvider";

const lineVariants: Variants = {
  hidden: { y: "110%", opacity: 0 },
  visible: (customDelay: number) => ({
    y: "0%",
    opacity: 1,
    transition: {
      duration: 0.52,
      delay: customDelay,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: (customDelay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.48,
      delay: customDelay,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export function Hero() {
  const { tPhrase } = useI18n();
  const [introPopped, setIntroPopped] = React.useState<boolean>(false);

  const handleIntroComplete = React.useCallback(() => {
    setIntroPopped(true);
  }, []);

  return (
    <section className="relative w-full min-h-[calc(100dvh-72px)] flex flex-col justify-start overflow-hidden bg-[#fefaf5] dark:bg-[#16221d] transition-colors duration-300 pt-2 sm:pt-4 pb-8 sm:pb-10">
      <CinematicBrandIntro onComplete={handleIntroComplete} />

      {/* Warm ambient peach glow behind orbit */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 right-0 w-[680px] h-[680px] rounded-full bg-[#f7d7b0]/32 blur-3xl"
      />

      {/* Organic Procedural Liquid Flowing Waves */}
      <HeroFluidWaves />

      {/* Main Two-Column Hero Content — full width starting ~3.2% from left edge */}
      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-[3.2%]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          {/* LEFT: Heading, Description, CTAs & Value Indicators */}
          <motion.div
            initial={false}
            animate={
              introPopped
                ? { scale: [1.05, 1], y: [-8, 0] }
                : { scale: 1, y: 0 }
            }
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 lg:self-start lg:pt-10 xl:pt-12 text-left flex flex-col items-start"
          >
            <h1 className="w-full text-left font-display font-extrabold text-[36px] sm:text-[52px] lg:text-[54px] xl:text-[62px] 2xl:text-[70px] text-[#16221d] dark:text-[#ffffff] tracking-[-0.03em] leading-[1.02] mb-5">
              <span className="block overflow-hidden py-0.5">
                <motion.span
                  custom={0.12}
                  initial="hidden"
                  animate="visible"
                  variants={lineVariants}
                  className="block"
                >
                  {tPhrase("Enterprise Cybersecurity")}
                </motion.span>
              </span>
              <span className="block overflow-hidden py-0.5">
                <motion.span
                  custom={0.22}
                  initial="hidden"
                  animate="visible"
                  variants={lineVariants}
                  className="block"
                >
                  {tPhrase("Advisory & Purpose")}
                </motion.span>
              </span>
              <span className="block overflow-hidden py-0.5">
                <motion.span
                  custom={0.32}
                  initial="hidden"
                  animate="visible"
                  variants={lineVariants}
                  className="block text-[#f15e1c]"
                >
                  {tPhrase("Built GRC Software")}
                </motion.span>
              </span>
            </h1>

            <motion.p
              custom={0.4}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              className="text-left text-base sm:text-lg lg:text-[20px] xl:text-[21px] text-[#4a5c55] dark:text-[#d3eee4] max-w-[620px] leading-[1.5] mb-8"
            >
              {tPhrase("Arav Innovations helps regulated enterprises and high-growth organizations achieve continuous compliance, strengthen cloud security, and execute strategic initiatives—backed by our own B2B SaaS platforms, OMNiGRC and Astrav.")}
            </motion.p>

            {/* CTAs */}
            <motion.div
              custom={0.5}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              className="flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto mb-9"
            >
              <Link href="/contact" className="w-full sm:w-auto">
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto rounded-full px-8 py-3.5 text-sm sm:text-base font-bold bg-[#f15e1c] hover:bg-[#d94e10] text-white shadow-lg shadow-[#f15e1c]/28 min-h-[52px] justify-center group"
                  rightIcon={
                    <ArrowRight className="w-4 h-4 ml-1 transition-transform duration-200 group-hover:translate-x-1" />
                  }
                >
                  {tPhrase("Schedule a Discovery Call")}
                </Button>
              </Link>

              <Link
                href="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full px-8 py-3.5 text-sm sm:text-base font-semibold bg-white/95 dark:bg-[#1b2823]/90 border-[1.5px] border-[#f15e1c]/50 text-[#16221d] dark:text-[#ffffff] hover:bg-[#fef3eb] hover:text-[#f15e1c] hover:border-[#f15e1c] dark:hover:bg-[#f15e1c]/15 dark:hover:text-[#ffffff] shadow-xs transition-all duration-200 hover:-translate-y-0.5 min-h-[52px]"
              >
                {tPhrase("Explore Our Products")}
              </Link>
            </motion.div>

            {/* Bottom Value Indicators: Build | Grow | Scale */}
            <motion.div
              custom={0.62}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              className="flex flex-wrap items-center justify-start gap-7 sm:gap-0 sm:divide-x sm:divide-[#f7d7b0] dark:sm:divide-[#2a3c35]"
            >
              <div className="flex items-center gap-3.5 sm:pr-8">
                <Rocket className="w-8 h-8 text-[#f15e1c] shrink-0" />
                <div className="text-left">
                  <span className="block text-base sm:text-lg font-extrabold text-[#16221d] dark:text-[#ffffff] leading-tight">
                    {tPhrase("Build")}
                  </span>
                  <span className="block text-xs sm:text-[13px] font-medium text-[#4a5c55] dark:text-[#d3eee4]">
                    {tPhrase("Modern Solutions")}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3.5 sm:px-8">
                <TrendingUp className="w-8 h-8 text-[#f15e1c] shrink-0" />
                <div className="text-left">
                  <span className="block text-base sm:text-lg font-extrabold text-[#16221d] dark:text-[#ffffff] leading-tight">
                    {tPhrase("Grow")}
                  </span>
                  <span className="block text-xs sm:text-[13px] font-medium text-[#4a5c55] dark:text-[#d3eee4]">
                    {tPhrase("Business Value")}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3.5 sm:pl-8">
                <Layers className="w-8 h-8 text-[#f15e1c] shrink-0" />
                <div className="text-left">
                  <span className="block text-base sm:text-lg font-extrabold text-[#16221d] dark:text-[#ffffff] leading-tight">
                    {tPhrase("Scale")}
                  </span>
                  <span className="block text-xs sm:text-[13px] font-medium text-[#4a5c55] dark:text-[#d3eee4]">
                    {tPhrase("with Technology")}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT: 3D Rotating Services Orbit */}
          <div className="lg:col-span-6 flex items-center justify-center lg:justify-end">
            <HeroServicesOrbit3D />
          </div>
        </div>
      </div>
    </section>
  );
}
