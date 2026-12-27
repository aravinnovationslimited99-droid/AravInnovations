"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Laptop,
  Megaphone,
  Search,
  Server,
  ShieldCheck,
  Target,
  TrendingUp,
  Users2,
} from "lucide-react";
import type { Service } from "@/data/services";
import { cn } from "@/lib/utils";

const ORDERED_SLUGS = [
  "ai-portfolio",
  "digital-marketing-brand-development",
  "it-strategy-implementation",
  "web-app-development",
  "risk-compliance-governance",
  "audit-improvement",
  "training-staff-augmentation",
  "seo-services",
] as const;

const SERVICE_IMAGES: Record<string, string> = {
  "ai-portfolio": "/images/Homepage/Globe Images/AI Solutions.png",
  "digital-marketing-brand-development":
    "/images/Homepage/Globe Images/Digital Marketing & Brand Development.png",
  "it-strategy-implementation":
    "/images/Homepage/Globe Images/IT Strategy and Implementation.png",
  "web-app-development":
    "/images/Homepage/Globe Images/Web & Application Development.png",
  "risk-compliance-governance":
    "/images/Homepage/Globe Images/Risk, Compliance & Governance Dashboard.png",
  "audit-improvement":
    "/images/Homepage/Globe Images/Audit and Imprrovement.png",
  "training-staff-augmentation":
    "/images/Homepage/Globe Images/Training & Staff Augmentation.png",
  "seo-services": "/images/Homepage/Globe Images/SEO Services.png",
};

function ServiceIcon({
  slug,
  isOpen,
  shouldReduceMotion,
}: {
  slug: string;
  isOpen: boolean;
  shouldReduceMotion: boolean | null;
}) {
  const iconMap: Record<string, React.ReactNode> = {
    "ai-portfolio": <Cpu className="w-5 h-5 text-[#f15e1c]" />,
    "digital-marketing-brand-development": (
      <Megaphone className="w-5 h-5 text-[#f15e1c]" />
    ),
    "it-strategy-implementation": (
      <Server className="w-5 h-5 text-[#2e936f]" />
    ),
    "web-app-development": <Laptop className="w-5 h-5 text-[#2e936f]" />,
    "risk-compliance-governance": (
      <ShieldCheck className="w-5 h-5 text-[#f15e1c]" />
    ),
    "audit-improvement": <TrendingUp className="w-5 h-5 text-[#f15e1c]" />,
    "training-staff-augmentation": (
      <Users2 className="w-5 h-5 text-[#2e936f]" />
    ),
    "seo-services": <Search className="w-5 h-5 text-[#2e936f]" />,
  };

  const getAnimate = () => {
    if (shouldReduceMotion || !isOpen) return { scale: 1, rotate: 0, y: 0 };
    switch (slug) {
      case "ai-portfolio":
        return { scale: [1, 1.14, 1] };
      case "digital-marketing-brand-development":
        return { rotate: [0, -10, 6, 0] };
      case "it-strategy-implementation":
      case "audit-improvement":
        return { y: [0, -3, 0] };
      case "training-staff-augmentation":
        return { y: [0, -2.5, 0] };
      case "seo-services":
        return { scale: [1, 1.14, 1], rotate: [0, -6, 0] };
      default:
        return { scale: [1, 1.12, 1] };
    }
  };

  return (
    <motion.span
      key={isOpen ? `${slug}-open` : slug}
      animate={getAnimate()}
      transition={{ duration: 0.42, ease: "easeOut" }}
      className="inline-flex items-center justify-center"
    >
      {iconMap[slug] ?? <Cpu className="w-5 h-5 text-[#f15e1c]" />}
    </motion.span>
  );
}

export function MobileExpertiseView({
  services,
  locale,
  embedded = false,
}: {
  services: Service[];
  locale: string;
  embedded?: boolean;
}) {
  const t = useTranslations("ServicesPage");
  const shouldReduceMotion = useReducedMotion();
  const [expandedSlug, setExpandedSlug] = React.useState<string | null>(
    "ai-portfolio"
  );

  // Order all 8 services to match the approved mobile specification
  const orderedServices = React.useMemo(() => {
    const map = new Map(services.map((s) => [s.slug, s]));
    const list: Service[] = [];
    for (const slug of ORDERED_SLUGS) {
      const found = map.get(slug);
      if (found) list.push(found);
    }
    return list;
  }, [services]);

  const toggleService = (slug: string) => {
    setExpandedSlug((prev) => (prev === slug ? null : slug));
  };

  return (
    <div
      className={cn(
        "lg:hidden bg-[#FEFAF5] dark:bg-[#16221D] text-[#16221D] dark:text-white overflow-x-hidden",
        embedded ? "py-4 pb-6" : "min-h-screen pb-10"
      )}
    >
      <div className="w-full max-w-2xl mx-auto px-4 pt-2 space-y-6">
        {/* HERO SECTION */}
        <motion.section
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-center space-y-3"
        >
          <h1 className="font-extrabold font-display tracking-tight leading-[1.15] text-[clamp(1.625rem,6.5vw,2.25rem)] text-[#16221D] dark:text-white px-1">
            {t("mobileHeroPrefix")}{" "}
            <span className="text-[#f15e1c]">{t("mobileHeroHighlight")}</span>
          </h1>

          <p className="text-[clamp(0.84rem,3.4vw,0.96rem)] text-[#4A5C55] dark:text-[#D3EEE4] leading-relaxed max-w-md mx-auto font-medium">
            {t("mobileHeroDesc")}
          </p>
        </motion.section>

        {/* OUR SERVICES ACCORDION SECTION */}
        <section aria-labelledby="mobile-services-heading" className="space-y-3.5">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-between gap-3"
          >
            <h2
              id="mobile-services-heading"
              className="text-[clamp(1.2rem,4.8vw,1.45rem)] font-extrabold font-display tracking-tight text-[#16221D] dark:text-white"
            >
              {t("ourServices")}
            </h2>
            <span className="shrink-0 text-xs font-semibold px-3 py-1 rounded-full bg-white dark:bg-[#1B2823] border border-[#F7D7B0] dark:border-[#2e936f]/30 text-[#4A5C55] dark:text-[#D3EEE4] shadow-2xs">
              {t("servicesCount")}
            </span>
          </motion.div>

          <div className="space-y-2.5">
            {orderedServices.map((service, svcIdx) => {
              const isOpen = expandedSlug === service.slug;
              const panelId = `service-panel-${service.slug}`;
              const buttonId = `service-trigger-${service.slug}`;
              const displayTitle =
                service.slug === "ai-portfolio"
                  ? t("aiSolutionsTitle")
                  : service.shortTitle || service.title;
              const keyCapabilities =
                service.capabilities?.[0]?.items?.slice(0, 4) ?? [];
              const imageSrc =
                SERVICE_IMAGES[service.slug] ||
                service.mobileImage ||
                service.desktopImage ||
                "/images/it-strategy-main.webp";

              return (
                <motion.div
                  key={service.slug}
                  initial={
                    shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: shouldReduceMotion ? 0 : Math.min(svcIdx * 0.035, 0.25),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn(
                    "rounded-2xl border transition-[border-color,box-shadow] duration-250 overflow-hidden",
                    isOpen
                      ? "bg-white dark:bg-[#1B2823] border-[#f15e1c]/55 dark:border-[#f15e1c]/50 shadow-[0_10px_26px_-10px_rgba(241,94,28,0.2)]"
                      : "bg-white dark:bg-[#1B2823] border-[#F7D7B0] dark:border-[#2e936f]/25 shadow-xs"
                  )}
                >
                  {/* Accordion Header Trigger */}
                  <motion.button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                    transition={{ duration: 0.15 }}
                    onClick={() => toggleService(service.slug)}
                    className={cn(
                      "w-full min-h-[54px] px-3.5 py-3 flex items-center justify-between gap-3 text-start transition-colors duration-250 cursor-pointer",
                      isOpen
                        ? "bg-[#FCE3D3]/45 dark:bg-[#24332D]"
                        : "hover:bg-[#FEFAF5] dark:hover:bg-[#16221D]/60"
                    )}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="shrink-0 w-9 h-9 rounded-xl bg-[#FEFAF5] dark:bg-[#16221D] border border-[#F7D7B0] dark:border-[#2e936f]/30 flex items-center justify-center">
                        <ServiceIcon
                          slug={service.slug}
                          isOpen={isOpen}
                          shouldReduceMotion={shouldReduceMotion}
                        />
                      </span>
                      <span className="text-[14px] sm:text-[15px] font-bold font-display text-[#16221D] dark:text-white leading-snug">
                        {displayTitle}
                      </span>
                    </span>

                    <motion.span
                      animate={
                        shouldReduceMotion
                          ? { rotate: isOpen ? 180 : 0 }
                          : { rotate: isOpen ? 180 : 0 }
                      }
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="shrink-0 inline-flex items-center justify-center"
                    >
                      <ChevronDown
                        className={cn(
                          "w-4 h-4 transition-colors duration-250",
                          isOpen
                            ? "text-[#f15e1c]"
                            : "text-[#4A5C55] dark:text-[#D3EEE4]"
                        )}
                      />
                    </motion.span>
                  </motion.button>

                  {/* Accordion Expanded Panel */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={
                          shouldReduceMotion
                            ? { opacity: 1, height: "auto" }
                            : { opacity: 0, height: 0 }
                        }
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{
                          height: { duration: 0.42, ease: [0.4, 0, 0.2, 1] },
                          opacity: { duration: 0.28, ease: "easeInOut" },
                        }}
                        className="overflow-hidden"
                      >
                        <motion.div
                          initial={
                            shouldReduceMotion
                              ? { opacity: 1, y: 0 }
                              : { opacity: 0, y: 10 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.3,
                            delay: shouldReduceMotion ? 0 : 0.08,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="p-3.5 pt-3 space-y-3.5 border-t border-[#F7D7B0]/60 dark:border-[#2e936f]/20"
                        >
                          {/* Image + Description + Capabilities */}
                          <div className="grid grid-cols-1 min-[420px]:grid-cols-12 gap-3.5 items-start">
                            <div className="min-[420px]:col-span-5 relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#F7D7B0]/80 dark:border-[#2e936f]/25 bg-[#FEFAF5] dark:bg-[#16221D]">
                              <Image
                                src={imageSrc}
                                alt={displayTitle}
                                fill
                                sizes="(max-width: 419px) 100vw, (max-width: 640px) 45vw, 240px"
                                className="object-contain object-center"
                              />
                            </div>

                            <div className="min-[420px]:col-span-7 space-y-2.5 text-start">
                              <p className="text-xs leading-relaxed text-[#4A5C55] dark:text-[#D3EEE4] font-medium line-clamp-3">
                                {service.description}
                              </p>

                              {keyCapabilities.length > 0 && (
                                <ul className="space-y-1.5">
                                  {keyCapabilities.slice(0, 3).map((cap, idx) => (
                                    <li
                                      key={idx}
                                      className="flex items-start gap-2 text-xs font-semibold text-[#16221D] dark:text-white leading-snug"
                                    >
                                      <CheckCircle2 className="w-3.5 h-3.5 text-[#f15e1c] shrink-0 mt-0.5" />
                                      <span>{cap}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          </div>

                          {/* CTA Buttons */}
                          <div className="grid grid-cols-1 min-[350px]:grid-cols-2 gap-2.5 pt-1">
                            <Link
                              href={`/${locale}/services/${service.slug}`}
                              className="min-h-[42px] px-3.5 py-2.5 rounded-full bg-[#f15e1c] hover:bg-[#d8480d] active:scale-[0.98] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-xs transition-all"
                            >
                              <span>{t("exploreService")}</span>
                              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180 shrink-0" />
                            </Link>

                            <Link
                              href={`/${locale}/contact`}
                              className="min-h-[42px] px-3.5 py-2.5 rounded-full bg-white dark:bg-[#16221D] border border-[#2e936f] text-[#2e936f] dark:text-[#D3EEE4] hover:bg-[#2e936f]/10 active:scale-[0.98] text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all"
                            >
                              <Calendar className="w-3.5 h-3.5 shrink-0" />
                              <span>{t("bookConsultation")}</span>
                            </Link>
                          </div>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* FINAL CTA SECTION */}
        <motion.section
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : 0.2 }}
        >
          <Link
            href={`/${locale}/contact`}
            className="group flex items-center justify-between gap-3.5 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#f15e1c] to-[#e04f0f] text-white shadow-[0_14px_30px_-10px_rgba(241,94,28,0.45)] active:scale-[0.99] transition-transform"
          >
            <div className="flex items-center gap-3.5 min-w-0 text-start">
              <div className="shrink-0 w-11 h-11 rounded-full bg-white/20 border border-white/25 flex items-center justify-center">
                <Target className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0 space-y-0.5">
                <h3 className="text-base sm:text-lg font-extrabold font-display leading-tight">
                  {t("readyTitle")}
                </h3>
                <p className="text-xs text-white/90 leading-snug font-medium">
                  {t("readyDesc")}
                </p>
              </div>
            </div>

            <span className="shrink-0 w-10 h-10 rounded-xl bg-white text-[#f15e1c] flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </span>
          </Link>
        </motion.section>
      </div>
    </div>
  );
}
