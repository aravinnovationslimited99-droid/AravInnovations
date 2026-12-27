"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TiltCard } from "@/components/motion/TiltCard";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { BreadcrumbSchema } from "@/components/seo/StructuredData";
import { industriesData } from "@/data/industries";
import {
  Building2,
  Cpu,
  HeartPulse,
  Briefcase,
  ShoppingBag,
  GraduationCap,
  Factory,
  Home,
  Truck,
  Rocket,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Zap,
  ShieldCheck,
  ChevronRight,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
  Building2,
  Cpu,
  HeartPulse,
  Briefcase,
  ShoppingBag,
  GraduationCap,
  Factory,
  Home,
  Truck,
  Rocket,
};

const INDUSTRY_MEDIA: Record<
  string,
  { image: string; headline: string; capabilities: string }
> = {
  "fintech-financial-services": {
    image: "/images/industries/fintech-financial-services.jpg",
    headline: "Secure Financial Infrastructure",
    capabilities: "Digital Banking • Compliance • Risk • Security",
  },
  "b2b-saas-enterprise-tech": {
    image: "/images/industries/b2b-saas-enterprise-tech.jpg",
    headline: "Build, Scale & Modernize Enterprise-Grade Platforms",
    capabilities: "Cloud • SaaS • Integration • Automation",
  },
  "healthcare-healthtech": {
    image: "/images/industries/healthcare-healthtech.jpg",
    headline: "Build Secure Connected Healthcare",
    capabilities: "Patient Data • Telehealth • Privacy • Automation",
  },
  "professional-services-consulting": {
    image: "/images/industries/professional-services-consulting.jpg",
    headline: "Transform Professional Service Delivery",
    capabilities: "Advisory • Client Portals • Strategy • Automation",
  },
  "ecommerce-retail": {
    image: "/images/industries/retail-ecommerce.jpg",
    headline: "Accelerate Digital Commerce",
    capabilities: "E-Commerce • Omnichannel • Inventory • Growth",
  },
  "retail-ecommerce": {
    image: "/images/industries/retail-ecommerce.jpg",
    headline: "Accelerate Digital Commerce",
    capabilities: "E-Commerce • Omnichannel • Inventory • Growth",
  },
  "education-edtech": {
    image: "/images/industries/education-edtech.jpg",
    headline: "Power the Future of Digital Learning",
    capabilities: "LMS • Digital Learning • Analytics • Integration",
  },
  "manufacturing-industrial-tech": {
    image: "/images/industries/manufacturing-industrial-tech.jpg",
    headline: "Connect and Modernize Industrial Operations",
    capabilities: "IoT • IT/OT Security • Telemetry • Cloud Migration",
  },
  "realestate-proptech": {
    image: "/images/industries/real-estate-proptech.jpg",
    headline: "Digitize Property Experiences",
    capabilities: "Property Portals • Virtual Tours • CRM • Automation",
  },
  "real-estate-proptech": {
    image: "/images/industries/real-estate-proptech.jpg",
    headline: "Digitize Property Experiences",
    capabilities: "Property Portals • Virtual Tours • CRM • Automation",
  },
  "logistics-supply-chain": {
    image: "/images/industries/logistics-supply-chain.jpg",
    headline: "Build Smarter Connected Supply Chains",
    capabilities: "Tracking • Dispatch • Fleet • Optimization",
  },
  "startups-scaleups": {
    image: "/images/industries/startups-scaleups.jpg",
    headline: "Turn Ambitious Ideas into Scalable Products",
    capabilities: "MVPs • Architecture • Fractional CTO • Engineering",
  },
};

export default function IndustriesPage() {
  const [activeSlug, setActiveSlug] = React.useState<string | null>(null);

  const selectedIndustry = React.useMemo(() => {
    if (!activeSlug) return null;
    return industriesData.find((ind) => ind.slug === activeSlug) || null;
  }, [activeSlug]);

  const handleToggleIndustry = (slug: string) => {
    setActiveSlug((prev) => (prev === slug ? null : slug));
  };

  return (
    <div className="pt-2 sm:pt-4 pb-8 sm:pb-12 bg-[#FEFAF5] dark:bg-[#16221d] transition-colors duration-300 overflow-x-hidden">
      <BreadcrumbSchema items={[{ name: "Industries", url: "/industries" }]} />
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 space-y-3 sm:space-y-4">
        {/* Header */}
        <div className="w-full space-y-2">
          <ScrollReveal direction="up">
            <Breadcrumb items={[{ label: "Industries" }]} />
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.05}>
            <div className="inline-flex items-center gap-2">
              <Badge variant="secondary" size="md">
                Enterprise Sector Solutions
              </Badge>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.1}>
            <h1 className="text-[clamp(1.65rem,3.1vw,2.9rem)] font-extrabold font-display text-[#16221D] dark:text-[#ffffff] tracking-tight leading-[1.1] xl:whitespace-nowrap">
              Technology &amp; Growth Solutions Aligned With Your Sector
            </h1>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.15}>
            <p className="text-sm sm:text-base lg:text-[17px] text-[#4a5c55] dark:text-[#d3eee4] leading-snug max-w-5xl">
              We apply enterprise engineering, governance, and digital growth capabilities to solve specific operational, regulatory, and scalability demands across 10 core industries.
            </p>
          </ScrollReveal>
        </div>

        {/* Responsive 10-Sector Selector Grid (2-col mobile, 3-col tablet, 5-col desktop) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3">
          {industriesData.map((ind) => {
            const isActive = ind.slug === activeSlug;
            const thumb = INDUSTRY_MEDIA[ind.slug]?.image;
            return (
              <button
                key={ind.slug}
                type="button"
                aria-expanded={isActive}
                aria-controls="featured-industry-panel"
                onClick={() => handleToggleIndustry(ind.slug)}
                className={cn(
                  "flex items-center justify-between gap-2 px-2.5 py-2 sm:px-3 sm:py-2.5 rounded-xl text-left transition-all duration-200 cursor-pointer border min-h-[60px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f15e1c]/50",
                  isActive
                    ? "bg-[#f15e1c] text-white border-[#f15e1c] shadow-md shadow-[#f15e1c]/20"
                    : "bg-white dark:bg-[#0a0a0a] border-[#f7d7b0]/80 dark:border-[#1f1f1f] text-[#1b2823] dark:text-[#ffffff] hover:border-[#f15e1c]/60 hover:-translate-y-0.5 hover:bg-[#fefaf5] dark:hover:bg-[#161616]"
                )}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={cn(
                      "relative w-11 h-11 md:w-12 md:h-12 xl:w-14 xl:h-14 rounded-[10px] overflow-hidden shrink-0 border transition-colors",
                      isActive
                        ? "border-white/40"
                        : "border-[#f7d7b0]/70 dark:border-white/10"
                    )}
                  >
                    {thumb && (
                      <Image
                        src={thumb}
                        alt=""
                        fill
                        sizes="(max-width: 767px) 44px, (max-width: 1279px) 48px, 56px"
                        className="object-cover object-center"
                      />
                    )}
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[11px] sm:text-xs font-bold leading-tight line-clamp-2">
                      {ind.name}
                    </span>
                  </div>
                </div>
                <ChevronDown
                  className={cn(
                    "w-3.5 h-3.5 shrink-0 transition-transform duration-200",
                    isActive ? "rotate-180 text-white" : "text-[#4a5c55] dark:text-[#d3eee4]"
                  )}
                />
              </button>
            );
          })}
        </div>

        {/* Single Shared Click-to-Expand Featured Industry Panel */}
        <AnimatePresence initial={false}>
          {selectedIndustry && (
            <motion.div
              id="featured-industry-panel"
              key={selectedIndustry.slug}
              initial={{ opacity: 0, y: -8, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -8, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="rounded-2xl bg-white dark:bg-[#0a0a0a] border border-[#f7d7b0] dark:border-[#1f1f1f] p-4 sm:p-6 shadow-md space-y-3 sm:space-y-4">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-[#f7d7b0]/50 dark:border-[#1f1f1f]">
                  <div className="space-y-1 max-w-2xl">
                    <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-mono font-bold text-[#f15e1c] uppercase tracking-wider">
                      <span>FEATURED SECTOR</span>
                    </div>
                    <h2 className="text-lg sm:text-2xl font-bold font-display text-[#1b2823] dark:text-[#ffffff]">
                      {selectedIndustry.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#4a5c55] dark:text-[#d3eee4] leading-snug">
                      {selectedIndustry.description}
                    </p>
                  </div>

                  <div className="shrink-0 flex items-center gap-3">
                    <Link href={`/industries/${selectedIndustry.slug}`} className="w-full sm:w-auto">
                      <Button
                        variant="primary"
                        size="md"
                        className="w-full sm:w-auto bg-[#f15e1c] hover:bg-[#d8480d] text-white min-h-[42px]"
                        rightIcon={<ArrowRight className="w-4 h-4" />}
                      >
                        View Full {selectedIndustry.name} Solutions
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Capabilities Pills */}
                <div className="flex flex-wrap gap-2">
                  {selectedIndustry.capabilities.map((cap, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-lg bg-[#fefaf5] dark:bg-[#161616] text-[#1b2823] dark:text-[#ffffff] text-xs font-medium border border-[#f7d7b0]/60 dark:border-[#1f1f1f] flex items-center gap-1.5"
                    >
                      <Zap className="w-3 h-3 text-[#f15e1c]" />
                      {cap}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* All 10 Sector Cards Overview Grid (Reference Image 3 Design + Hover Overlay) */}
        <div className="space-y-4 sm:space-y-6 pt-4">
          <div className="space-y-1.5">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#f15e1c] block">
              OUR INDUSTRY EXPERTISE
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-[#16221d] dark:text-[#ffffff] tracking-tight">
              All 10 <span className="text-[#f15e1c]">Enterprise Sectors</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#4a5c55] dark:text-[#d3eee4]">
              Select any industry card below to navigate to dedicated sector solutions, challenges, capabilities, and consultation links.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {industriesData.map((ind, idx) => {
              const IconComponent = iconMap[ind.icon] || Building2;
              const media = INDUSTRY_MEDIA[ind.slug];

              return (
                <ScrollReveal key={ind.slug} delay={idx * 0.04} direction="up">
                  <Link href={`/industries/${ind.slug}`} className="block h-full group focus:outline-hidden">
                    <div className="h-full rounded-2xl overflow-hidden bg-white dark:bg-[#0a0a0a] border border-[#f7d7b0] dark:border-[#1f1f1f] shadow-sm transition-all duration-300 group-hover:border-[#f15e1c] group-hover:shadow-[0_14px_34px_-10px_rgba(241,94,28,0.28)] group-focus-visible:border-[#f15e1c] group-focus-visible:ring-2 group-focus-visible:ring-[#f15e1c]/40 flex flex-col justify-between">
                      {/* Upper Image Section with Hover Overlay */}
                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#f7d7b0]/20">
                        {media && (
                          <Image
                            src={media.image}
                            alt={ind.name}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                          />
                        )}
                        {/* Subtle bottom blend gradient */}
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white/70 via-white/20 to-transparent dark:from-[#0a0a0a]/80 dark:via-[#0a0a0a]/20" />

                        {/* Hover Overlay (strictly inside upper image area) */}
                        {media && (
                          <div className="absolute inset-0 bg-[#16221d]/72 flex flex-col items-center justify-center text-center px-5 gap-2.5 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 ease-out motion-reduce:transition-none">
                            <p className="text-sm sm:text-base font-extrabold font-display text-white leading-snug translate-y-2 group-hover:translate-y-0 group-focus-visible:translate-y-0 transition-transform duration-300 ease-out">
                              {media.headline}
                            </p>
                            <p className="text-[11px] font-medium text-white/90 tracking-wide translate-y-2 group-hover:translate-y-0 group-focus-visible:translate-y-0 transition-transform duration-300 delay-75 ease-out">
                              {media.capabilities}
                            </p>
                            <span className="mt-1 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#f15e1c] text-white shadow-md scale-75 group-hover:scale-100 group-focus-visible:scale-100 transition-transform duration-300 delay-100 ease-out">
                              <ArrowRight className="w-4 h-4" />
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Lower Content Section */}
                      <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-0 flex-1 flex flex-col justify-between space-y-2.5 sm:space-y-4">
                        <div className="space-y-2 sm:space-y-3">
                          <div className="flex items-center justify-between -mt-5 relative z-10">
                            <div className="w-11 h-11 rounded-xl bg-[#fefaf5] dark:bg-[#161616] border border-[#f7d7b0] dark:border-[#262626] shadow-xs flex items-center justify-center text-[#f15e1c] group-hover:bg-[#f15e1c] group-hover:text-white group-hover:border-[#f15e1c] transition-colors duration-300">
                              <IconComponent className="w-5 h-5" />
                            </div>
                            <span className="mt-5 text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#fefaf5] dark:bg-[#111111] text-[#f15e1c] font-bold border border-[#f7d7b0]/70 dark:border-[#1f1f1f]">
                              ENTERPRISE SECTOR
                            </span>
                          </div>

                          <h4 className="text-base sm:text-lg font-bold font-display text-[#1b2823] dark:text-[#ffffff] group-hover:text-[#f15e1c] transition-colors">
                            {ind.name}
                          </h4>
                          <p className="text-xs sm:text-sm text-[#4a5c55] dark:text-[#d3eee4] leading-relaxed line-clamp-2">
                            {ind.description}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[#f7d7b0]/50 dark:border-[#1f1f1f] flex items-center justify-between text-xs font-mono font-bold text-[#f15e1c]">
                          <span>Explore Industry Solution</span>
                          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
