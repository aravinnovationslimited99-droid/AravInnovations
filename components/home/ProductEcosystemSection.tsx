"use client";

import * as React from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { productsData } from "@/data/products";
import {
  ExternalLink,
  ArrowRight,
  CheckCircle2,
  Layers,
} from "lucide-react";
import {
  OmniGrcIllustration,
  AstravIllustration,
  AstroBeamsAiIllustration,
  AstroBeamsIllustration,
  FashIllustration,
} from "./PlatformIllustrations";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] },
  },
};

function getIllustration(slug: string) {
  switch (slug) {
    case "omnigrc":
      return <OmniGrcIllustration className="w-full h-full" />;
    case "getastrav":
      return <AstravIllustration className="w-full h-full" />;
    case "astrobeams-store":
      return <AstroBeamsAiIllustration className="w-full h-full" />;
    case "astrobeams-in":
      return <AstroBeamsIllustration className="w-full h-full" />;
    case "fashai":
      return <FashIllustration className="w-full h-full" />;
    default:
      return null;
  }
}

export function ProductEcosystemSection() {
  // Strict order: 1. OMNiGRC, 2. Astrav, 3. AstroBeams AI, 4. AstroBeams, 5. Fash
  const order = ["omnigrc", "getastrav", "astrobeams-store", "astrobeams-in", "fashai"];
  const orderedProducts = [...productsData].sort((a, b) => {
    const idxA = order.indexOf(a.slug);
    const idxB = order.indexOf(b.slug);
    return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
  });

  const flagship = orderedProducts[0]; // OMNiGRC
  const secondary = orderedProducts[1]; // Astrav
  const bottomRow = orderedProducts.slice(2, 5); // AstroBeams AI, AstroBeams, Fash

  return (
    <section
      id="products"
      aria-labelledby="platforms-heading"
      className="relative w-full py-8 sm:py-10 lg:py-12 px-4 sm:px-8 lg:px-12 xl:px-16 bg-[#fefaf5] dark:bg-[#16221d] text-[#1b2823] dark:text-[#ffffff] overflow-hidden"
    >
      {/* Subtle decorative peach/orange curves */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 w-[380px] h-[380px] rounded-full bg-[#f7d7b0]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-16 w-[420px] h-[420px] rounded-full bg-[#f15e1c]/10 blur-3xl"
      />

      <div className="relative z-10 max-w-[1360px] mx-auto">
        {/* Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-9">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f7d7b0]/50 border border-[#f15e1c]/20 text-[11px] font-bold tracking-[0.18em] uppercase text-[#1b2823] dark:text-[#ffffff] mb-3">
            <Layers className="w-3.5 h-3.5 text-[#f15e1c]" />
            <span>OUR PLATFORMS</span>
          </div>

          <h2
            id="platforms-heading"
            className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold font-display tracking-tight text-[#1b2823] dark:text-[#ffffff] leading-tight"
          >
            Platforms Engineered by <span className="text-[#f15e1c]">Arav</span>
          </h2>

          <p className="mt-2.5 text-sm sm:text-[15px] text-[#1b2823]/75 dark:text-[#ffffff]/75 leading-relaxed">
            Beyond client advisory, we architect and operate mission-critical SaaS platforms, AI workflow frameworks, and governance engines.
          </p>

          <div
            aria-hidden="true"
            className="mt-3 mx-auto w-14 h-1 rounded-full bg-[#f15e1c]/70"
          />
        </div>

        {/* Two-Row Product Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6"
        >
          {/* TOP ROW — 1. OMNiGRC (Flagship ~60%) */}
          {flagship && (
            <motion.div variants={cardVariants} className="lg:col-span-7">
              <div className="group h-full flex flex-col justify-between p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-[#ffffff] via-[#fffaf4] to-[#f7d7b0]/35 dark:from-[#1b2823] dark:to-[#22332c] border-[1.5px] border-[#f15e1c]/45 hover:border-[#f15e1c] shadow-[0_14px_36px_-12px_rgba(241,94,28,0.16)] hover:shadow-[0_20px_44px_-12px_rgba(241,94,28,0.24)] transition-all duration-300 hover:-translate-y-1">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                  {/* Left Text */}
                  <div className="md:col-span-7 flex flex-col">
                    <span className="inline-flex self-start items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold font-mono uppercase tracking-wider bg-[#2e936f]/12 text-[#2e936f] border border-[#2e936f]/25 mb-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2e936f] animate-pulse" />
                      {flagship.badge || "LIVE PLATFORM"}
                    </span>

                    <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                      <h3 className="text-2xl sm:text-[26px] font-extrabold font-display text-[#1b2823] dark:text-[#ffffff] group-hover:text-[#f15e1c] transition-colors">
                        {flagship.name}
                      </h3>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[#f7d7b0]/60 text-[#1b2823] border border-[#f15e1c]/25">
                        FLAGSHIP GRC
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm font-semibold text-[#f15e1c] mb-2">
                      {flagship.tagline}
                    </p>

                    <p className="text-xs sm:text-[13px] text-[#1b2823]/75 dark:text-[#ffffff]/80 leading-relaxed mb-4">
                      {flagship.description}
                    </p>

                    {flagship.features && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-[#f7d7b0]/60 dark:border-[#ffffff]/10">
                        {flagship.features.slice(0, 4).map((feat, fIdx) => (
                          <div
                            key={fIdx}
                            className="flex items-center gap-2 text-xs text-[#1b2823]/85 dark:text-[#ffffff]/85"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#2e936f] shrink-0" />
                            <span className="truncate">{feat}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right Illustration */}
                  <div className="md:col-span-5 flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.03]">
                    <div className="w-full max-w-[300px] h-[195px] sm:h-[210px] flex items-center justify-center">
                      {getIllustration(flagship.slug)}
                    </div>
                  </div>
                </div>

                {/* CTAs */}
                <div className="mt-5 pt-4 border-t border-[#f7d7b0]/60 dark:border-[#ffffff]/10 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/products/${flagship.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#f15e1c] hover:text-[#d94e10] transition-colors"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>

                  <a
                    href={flagship.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f15e1c] hover:bg-[#d94e10] text-[#ffffff] text-xs font-semibold shadow-sm transition-colors"
                  >
                    <span>Visit {flagship.name}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}

          {/* TOP ROW — 2. Astrav (Secondary ~40%) */}
          {secondary && (
            <motion.div variants={cardVariants} className="lg:col-span-5">
              <div className="group h-full flex flex-col justify-between p-6 rounded-3xl bg-[#ffffff] dark:bg-[#1b2823] border border-[#f7d7b0] dark:border-[#2a3c35] hover:border-[#f15e1c]/70 shadow-sm hover:shadow-[0_18px_36px_-12px_rgba(241,94,28,0.14)] transition-all duration-300 hover:-translate-y-1">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold font-mono uppercase tracking-wider bg-[#2e936f]/12 text-[#2e936f] border border-[#2e936f]/25">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2e936f] animate-pulse" />
                      {secondary.badge || "LIVE PLATFORM"}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-[#1b2823]/60 dark:text-[#ffffff]/60">
                      {secondary.domain}
                      <ExternalLink className="w-3 h-3" />
                    </span>
                  </div>

                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-7 sm:col-span-8">
                      <h3 className="text-xl sm:text-2xl font-extrabold font-display text-[#1b2823] dark:text-[#ffffff] group-hover:text-[#f15e1c] transition-colors mb-1">
                        {secondary.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#f15e1c] mb-2">
                        {secondary.tagline}
                      </p>
                      <p className="text-xs text-[#1b2823]/75 dark:text-[#ffffff]/80 leading-relaxed">
                        {secondary.description}
                      </p>
                    </div>
                    <div className="col-span-5 sm:col-span-4 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                      <div className="w-[130px] h-[110px] sm:w-[155px] sm:h-[130px] flex items-center justify-center">
                        {getIllustration(secondary.slug)}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#f7d7b0]/60 dark:border-[#ffffff]/10 flex items-center justify-between gap-3">
                  <Link
                    href={`/products/${secondary.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#f15e1c] hover:text-[#d94e10] transition-colors"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>

                  <a
                    href={secondary.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#f15e1c] hover:text-[#d94e10] transition-colors"
                  >
                    <span>Visit {secondary.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}

          {/* BOTTOM ROW — 3 Equal Cards: AstroBeams AI, AstroBeams, Fash */}
          {bottomRow.map((product) => (
            <motion.div key={product.slug} variants={cardVariants} className="lg:col-span-4">
              <div className="group h-full flex flex-col justify-between p-6 rounded-3xl bg-[#ffffff] dark:bg-[#1b2823] border border-[#f7d7b0] dark:border-[#2a3c35] hover:border-[#f15e1c]/70 shadow-sm hover:shadow-[0_18px_36px_-12px_rgba(241,94,28,0.14)] transition-all duration-300 hover:-translate-y-1">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold font-mono uppercase tracking-wider bg-[#2e936f]/12 text-[#2e936f] border border-[#2e936f]/25">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2e936f] animate-pulse" />
                      {product.badge || "LIVE"}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#1b2823]/60 dark:text-[#ffffff]/60 truncate">
                      {product.domain}
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </span>
                  </div>

                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-7">
                      <h3 className="text-lg sm:text-xl font-extrabold font-display text-[#1b2823] dark:text-[#ffffff] group-hover:text-[#f15e1c] transition-colors mb-1">
                        {product.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#f15e1c] mb-2">
                        {product.tagline}
                      </p>
                      <p className="text-xs text-[#1b2823]/75 dark:text-[#ffffff]/80 leading-relaxed">
                        {product.description}
                      </p>
                    </div>
                    <div className="col-span-5 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                      <div className="w-[125px] h-[108px] sm:w-[145px] sm:h-[125px] flex items-center justify-center">
                        {getIllustration(product.slug)}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#f7d7b0]/60 dark:border-[#ffffff]/10 flex items-center justify-between gap-2">
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#f15e1c] hover:text-[#d94e10] transition-colors"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>

                  <a
                    href={product.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#f15e1c] hover:text-[#d94e10] transition-colors"
                  >
                    <span>Visit {product.domain || product.name}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
