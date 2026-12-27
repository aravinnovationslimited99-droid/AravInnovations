"use client";

import * as React from "react";
import { useI18n } from "@/lib/i18n/I18nProvider";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Compass,
  TrendingUp,
  Code2,
  ShieldCheck,
  BarChart3,
  Users2,
  Search,
  Cpu,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ServicesGlobe3D } from "./ServicesGlobe3D";
import { renderService3DIcon } from "./ServiceNavIcons3D";
import { MobileExpertiseView } from "./MobileExpertiseView";
import { getLocalizedServices } from "@/data/localized-services";

export interface ServiceCategoryGroup {
  groupName: string;
  description: string;
  services: ServiceItem[];
}

export interface ServiceItem {
  id: number;
  number: string;
  groupCategory: string;
  category: string;
  name: string;
  shortName: string;
  description: string;
  image: string;
  tone: string;
  href: string;
  iconName: string;
  outcomes: string[];
}

export const groupedServicesData: ServiceCategoryGroup[] = [
  {
    groupName: "Digital Engineering & Growth (Secondary Division)",
    description: "Custom web and mobile application development, enterprise platforms, and performance marketing—delivered through our dedicated digital services unit.",
    services: [
      {
        id: 0,
        number: "01",
        groupCategory: "Digital Engineering & Growth (Secondary Division)",
        category: "B2B Demand Gen",
        name: "Digital Marketing & Brand Development",
        shortName: "Digital Marketing & Brand Development",
        description: "Build a stronger digital presence and turn attention into meaningful business opportunities.",
        image: "/images/Homepage/Globe Images/Digital Marketing & Brand Development.png",
        tone: "#f15e1c",
        href: "/services/digital-marketing-brand-development",
        iconName: "TrendingUp",
        outcomes: [
          "B2B Demand Generation",
          "Brand Strategy & Positioning",
          "Conversion Funnel Optimization",
        ],
      },
      {
        id: 1,
        number: "02",
        groupCategory: "Digital Engineering & Growth (Secondary Division)",
        category: "Search & AEO",
        name: "SEO Services",
        shortName: "SEO Services",
        description: "Improve search visibility, attract higher-intent visitors and build sustainable organic growth.",
        image: "/images/Homepage/Globe Images/SEO Services.png",
        tone: "#2e936f",
        href: "/services/seo-services",
        iconName: "Search",
        outcomes: [
          "Technical SEO Audits",
          "High-Intent Organic Keyword Strategy",
          "AI Search Engine Optimization (AEO)",
        ],
      },
    ],
  },
  {
    groupName: "Cloud Security & IT Strategy",
    description: "Security architecture and transformation roadmaps across AWS, Azure, and GCP, along with M&A security due diligence and Transition & Transformation (T&T) advisory.",
    services: [
      {
        id: 2,
        number: "03",
        groupCategory: "Cloud Security & IT Strategy",
        category: "Strategy & Architecture",
        name: "IT Strategy & Implementation",
        shortName: "IT Strategy & Implementation",
        description: "Turn technology complexity into a clear, practical roadmap for your business.",
        image: "/images/Homepage/Globe Images/IT Strategy and Implementation.png",
        tone: "#f15e1c",
        href: "/services/it-strategy-implementation",
        iconName: "Compass",
        outcomes: [
          "Enterprise Tech Roadmaps",
          "Legacy Modernization",
          "Cloud & FinOps Optimization",
        ],
      },
      {
        id: 3,
        number: "04",
        groupCategory: "Digital Engineering & Growth (Secondary Division)",
        category: "Software & Web Platforms",
        name: "Web & Application Development",
        shortName: "Web & Application Development",
        description: "Build scalable websites, applications and digital platforms around your business workflow.",
        image: "/images/Homepage/Globe Images/Web & Application Development.png",
        tone: "#fab60a",
        href: "/services/web-app-development",
        iconName: "Code2",
        outcomes: [
          "Custom SaaS & Web Apps",
          "Business Portals & Platforms",
          "High-Performance Frontend & API Architecture",
        ],
      },
      {
        id: 4,
        number: "05",
        groupCategory: "Cybersecurity Consulting & Advisory",
        category: "AI & Automation",
        name: "AI Portfolio / AI Solutions",
        shortName: "AI Solutions",
        description: "Apply AI, intelligent workflows, and RAG (AI that uses relevant information from a knowledge source) to improve business processes.",
        image: "/images/Homepage/Globe Images/AI Solutions.png",
        tone: "#f15e1c",
        href: "/services/ai-portfolio",
        iconName: "Cpu",
        outcomes: [
          "Workflow Automation",
          "Custom Conversational AI & RAG",
          "Enterprise LLM Pipelines",
        ],
      },
    ],
  },
  {
    groupName: "GRC & Regulatory Compliance",
    description: "End-to-end readiness and advisory for FSRA, ADGM, ISO 27001, ISO 42001, NIST CSF, SP 800-53, PCI DSS, and HIPAA—helping you pass audits faster and maintain continuous compliance.",
    services: [
      {
        id: 5,
        number: "06",
        groupCategory: "GRC & Regulatory Compliance",
        category: "GRC & Privacy",
        name: "Risk, Compliance & Governance",
        shortName: "Risk, Compliance & Governance",
        description: "Strengthen governance, manage technology risk and build practical compliance frameworks.",
        image: "/images/Homepage/Globe Images/Risk, Compliance & Governance Dashboard.png",
        tone: "#f15e1c",
        href: "/services/risk-compliance-governance",
        iconName: "ShieldCheck",
        outcomes: [
          "India DPDP Act Readiness",
          "SOC-2 & ISO 27001 Preparation",
          "Security & Third-Party Risk Audits",
        ],
      },
      {
        id: 6,
        number: "07",
        groupCategory: "GRC & Regulatory Compliance",
        category: "System Audits",
        name: "Audit & Improvement",
        shortName: "Audit & Improvement",
        description: "Identify gaps, optimize system performance and cloud spending (FinOps), and strengthen operational foundation.",
        image: "/images/Homepage/Globe Images/Audit and Imprrovement.png",
        tone: "#2e936f",
        href: "/services/audit-improvement",
        iconName: "BarChart3",
        outcomes: [
          "Cloud FinOps & Bill Audits",
          "Software Architecture Review",
          "Process Efficiency Benchmarking",
        ],
      },
    ],
  },
  {
    groupName: "Cybersecurity Consulting & Advisory",
    description: "Strategic security architecture, risk assessments, Vulnerability Assessment & Penetration Testing (VAPT), data security, and privileged access governance aligned with enterprise requirements.",
    services: [
      {
        id: 7,
        number: "08",
        groupCategory: "Cybersecurity Consulting & Advisory",
        category: "Talent Pods",
        name: "Training & Staff Augmentation",
        shortName: "Training & Staff Augmentation",
        description: "Extend your team's capabilities with targeted training and skilled technology support.",
        image: "/images/Homepage/Globe Images/Training & Staff Augmentation.png",
        tone: "#fab60a",
        href: "/services/training-staff-augmentation",
        iconName: "Users2",
        outcomes: [
          "Dedicated Senior Developer Pods",
          "Specialized Tech Roles",
          "Team Technical Upskilling",
        ],
      },
    ],
  },
];

// Ordered list for the semicircular orbital navigation
const ORDERED_SERVICES: ServiceItem[] = [
  groupedServicesData[0].services[0], // Digital Marketing & Brand Development
  groupedServicesData[1].services[0], // IT Strategy & Implementation
  groupedServicesData[1].services[1], // Web & Application Development
  groupedServicesData[2].services[0], // Risk, Compliance & Governance
  groupedServicesData[2].services[1], // Audit & Improvement
  groupedServicesData[3].services[0], // Training & Staff Augmentation
  groupedServicesData[0].services[1], // SEO Services
  groupedServicesData[1].services[2], // AI Portfolio / AI Solutions
];

const renderServiceIcon = (iconName: string, className?: string) => {
  return renderService3DIcon(iconName, className);
};

// Semicircular arc offsets (x-indent in px) so items follow a smooth curve around the globe
const ARC_OFFSETS_PX = [48, 22, 6, 0, 0, 6, 22, 48];

export function InteractiveServiceStack3D() {
  const { tPhrase, locale } = useI18n();
  const mobileServices = React.useMemo(
    () => getLocalizedServices(locale),
    [locale]
  );
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = React.useState<number>(0);
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);
  const [isAutoRotating, setIsAutoRotating] = React.useState<boolean>(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState<boolean>(false);

  const activeService = ORDERED_SERVICES[activeIndex];
  const totalServices = ORDERED_SERVICES.length;

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Preload all 8 service detail images once on mount for instant switching
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    ORDERED_SERVICES.forEach((service) => {
      const img = new window.Image();
      img.decoding = "async";
      img.src = service.image;
    });
  }, []);

  // Single managed 4.5-second round-robin timer; pauses on manual selection
  React.useEffect(() => {
    if (!isAutoRotating || prefersReducedMotion) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalServices);
    }, 4500);
    return () => clearInterval(timer);
  }, [totalServices, isAutoRotating, prefersReducedMotion]);

  // Resume automatic rotation when clicking outside the Services interactive section
  React.useEffect(() => {
    if (isAutoRotating) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (sectionRef.current && !sectionRef.current.contains(event.target as Node)) {
        setIsAutoRotating(true);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isAutoRotating]);

  const handleSelect = (idx: number) => {
    setActiveIndex(idx);
    setIsAutoRotating(false);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalServices) % totalServices);
    setIsAutoRotating(false);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalServices);
    setIsAutoRotating(false);
  };

  return (
    <>
      {/* Mobile & Tablet Experience (< 1024px) */}
      <MobileExpertiseView
        services={mobileServices}
        locale={locale}
        embedded
      />

      {/* Desktop Experience (1024px+) — Preserved Intact */}
      <section
        ref={sectionRef}
        aria-labelledby="what-we-do-heading"
        className="hidden lg:block relative w-full py-3 sm:py-4 lg:py-5 px-4 sm:px-8 lg:px-12 xl:px-16 bg-[#ffffff] dark:bg-[#16221d] text-[#1b2823] dark:text-[#ffffff] overflow-hidden"
      >
      {/* Subtle warm ambient glow behind the section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[520px] rounded-full bg-[#f7d7b0]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 w-[440px] h-[440px] rounded-full bg-[#ffec69]/15 blur-3xl"
      />

      <div className="relative z-10 max-w-[1480px] mx-auto">
        {/* Centered Heading */}
        <div className="text-center max-w-5xl mx-auto mb-4 sm:mb-5">
          <div className="inline-flex items-center gap-3 mb-1.5">
            <span className="hidden sm:inline-block w-10 h-[1px] bg-[#f15e1c]/40" />
            <span className="px-4 py-1 rounded-full bg-[#f7d7b0]/45 border border-[#f15e1c]/20 text-[11px] font-bold tracking-[0.2em] uppercase text-[#1b2823] dark:text-[#ffffff]">
              {tPhrase("OUR SERVICES")}
            </span>
            <span className="hidden sm:inline-block w-10 h-[1px] bg-[#f15e1c]/40" />
          </div>

          <h2
            id="what-we-do-heading"
            className="font-display font-extrabold text-2xl sm:text-4xl lg:text-[42px] tracking-tight text-[#16221d] dark:text-[#ffffff] leading-[1.1] lg:whitespace-nowrap"
          >
            {tPhrase("Advisory & Consulting Built")}{" "}
            <span className="text-[#f15e1c]">{tPhrase("for Regulated Enterprises")}</span>
          </h2>

          <p className="mt-1.5 text-sm sm:text-base text-[#1b2823]/75 dark:text-[#ffffff]/75 leading-snug lg:whitespace-nowrap">
            {tPhrase("Practical, audit-ready cybersecurity and technology strategy tailored for the GCC and global markets.")}
          </p>
        </div>

        {/* Mobile & Tablet Horizontal Service Selector (< lg) */}
        <div className="lg:hidden mb-6">
          <div
            role="tablist"
            aria-label="Our Services"
            className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar"
          >
            {ORDERED_SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={service.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelect(idx)}
                  className={cn(
                    "shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold transition-all duration-200 border cursor-pointer",
                    isActive
                      ? "bg-[#f15e1c] text-[#ffffff] border-[#f15e1c] shadow-sm"
                      : "bg-[#ffffff] dark:bg-[#1e2d27] text-[#1b2823] dark:text-[#ffffff] border-[#f7d7b0] dark:border-[#ffffff]/15 hover:border-[#f15e1c]/60"
                  )}
                >
                  {renderServiceIcon(
                    service.iconName,
                    isActive ? "text-[#ffffff]" : "text-[#f15e1c]"
                  )}
                  <span>{service.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main 2-Column Composition: Left (Semicircular Nav + 3D Globe) | Right (Detail Panel) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* LEFT: Semicircular Navigation + 3D Globe */}
          <div className="lg:col-span-6 relative flex flex-col lg:flex-row items-center justify-center lg:justify-start min-h-[340px] lg:min-h-[470px]">
            {/* Desktop Semicircular Service Navigation */}
            <nav
              aria-label="Service pillars"
              className="hidden lg:flex flex-col justify-between relative z-20 w-[265px] xl:w-[285px] h-[440px] py-2"
            >
              {ORDERED_SERVICES.map((service, idx) => {
                const isActive = idx === activeIndex;
                const isHovered = idx === hoveredIndex;
                const indent = ARC_OFFSETS_PX[idx] ?? 0;

                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => handleSelect(idx)}
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    style={{ marginLeft: `${indent}px` }}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "group relative flex items-center gap-3 text-left rounded-full py-1.5 pl-1.5 pr-4 transition-all duration-300 cursor-pointer",
                      isActive
                        ? "bg-gradient-to-r from-[#f15e1c]/15 via-[#f7d7b0]/45 to-[#f7d7b0]/15 shadow-sm"
                        : "hover:bg-[#f7d7b0]/25"
                    )}
                  >
                    {/* 3D Icon Circle */}
                    <span
                      className={cn(
                        "flex items-center justify-center w-10 h-10 rounded-full shrink-0 transition-all duration-300 border",
                        isActive
                          ? "bg-[#F7D7B0]/70 border-[#F15E1C] shadow-[0_4px_14px_rgba(241,94,28,0.3)] scale-110"
                          : isHovered
                          ? "bg-[#FEFAF5] border-[#F15E1C]/60 shadow-sm scale-105"
                          : "bg-[#FEFAF5] dark:bg-[#1e2d27] border-[#F7D7B0] dark:border-[#ffffff]/15"
                      )}
                    >
                      {renderServiceIcon(service.iconName)}
                    </span>

                    {/* Label */}
                    <span
                      className={cn(
                        "text-[13px] leading-snug transition-colors duration-200 line-clamp-2",
                        isActive
                          ? "font-bold text-[#1b2823] dark:text-[#ffffff]"
                          : isHovered
                          ? "font-semibold text-[#f15e1c]"
                          : "font-medium text-[#1b2823]/80 dark:text-[#ffffff]/80"
                      )}
                    >
                      {service.shortName}
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Curved Orbital Arc SVG (Desktop) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 440"
              className="hidden lg:block pointer-events-none absolute left-[215px] xl:left-[230px] top-1/2 -translate-y-1/2 w-[110px] h-[430px] z-10"
              fill="none"
            >
              <path
                d="M 18 18 C 92 105, 92 335, 18 422"
                stroke="#f15e1c"
                strokeOpacity="0.35"
                strokeWidth="1.5"
              />
              {ORDERED_SERVICES.map((service, idx) => {
                const t = idx / (ORDERED_SERVICES.length - 1);
                // Cubic Bezier approximation along M(18,18) C(92,105) C(92,335) (18,422)
                const u = 1 - t;
                const x =
                  u * u * u * 18 +
                  3 * u * u * t * 92 +
                  3 * u * t * t * 92 +
                  t * t * t * 18;
                const y =
                  u * u * u * 18 +
                  3 * u * u * t * 105 +
                  3 * u * t * t * 335 +
                  t * t * t * 422;

                const isActive = idx === activeIndex;
                const isHovered = idx === hoveredIndex;

                return (
                  <g key={service.id}>
                    {isActive && (
                      <circle
                        cx={x}
                        cy={y}
                        r={8}
                        fill="#f15e1c"
                        fillOpacity="0.22"
                      />
                    )}
                    <circle
                      cx={x}
                      cy={y}
                      r={isActive ? 4.5 : isHovered ? 3.5 : 2.5}
                      fill={isActive || isHovered ? "#f15e1c" : "#fab60a"}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Central 3D Globe */}
            <div className="relative z-10 lg:ml-6 xl:ml-8 flex items-center justify-center lg:scale-110 xl:scale-115 transition-transform">
              <ServicesGlobe3D isPaused={!isAutoRotating} />
            </div>
          </div>

          {/* RIGHT: Service-Detail Panel */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl bg-[#ffffff] dark:bg-[#1e2d27] border border-[#f7d7b0]/70 dark:border-[#ffffff]/10 shadow-[0_20px_50px_rgba(27,40,35,0.08)] p-6 sm:p-8 lg:p-10 xl:p-11 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
                >
                  {/* Text & CTAs */}
                  <div className="md:col-span-7 flex flex-col">
                    <span className="inline-flex self-start items-center px-3 py-1 rounded-full bg-[#f7d7b0]/45 text-[10px] font-bold tracking-[0.16em] uppercase text-[#f15e1c] mb-3">
                      {activeService.groupCategory}
                    </span>

                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#1b2823] dark:text-[#ffffff] leading-snug">
                      {activeService.name}
                    </h3>

                    <p className="mt-2.5 text-sm text-[#1b2823]/75 dark:text-[#ffffff]/75 leading-relaxed">
                      {activeService.description}
                    </p>

                    {/* Key Capabilities / Outcomes */}
                    <ul className="mt-4 space-y-2">
                      {activeService.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="flex items-start gap-2.5 text-xs sm:text-[13px] font-medium text-[#1b2823]/90 dark:text-[#ffffff]/90"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#f15e1c] shrink-0 mt-0.5" />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Functional CTAs */}
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <Link
                        href={activeService.href}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f15e1c] hover:bg-[#d94e10] text-[#ffffff] text-xs sm:text-sm font-semibold shadow-sm transition-colors duration-200"
                      >
                        <span>{tPhrase("Explore Service")}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>

                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#1b2823]/20 dark:border-[#ffffff]/25 hover:border-[#f15e1c] text-[#1b2823] dark:text-[#ffffff] hover:text-[#f15e1c] text-xs sm:text-sm font-semibold transition-colors duration-200"
                      >
                        <span>{tPhrase("Book a Consultation")}</span>
                      </Link>
                    </div>
                  </div>

                  {/* Service Visual */}
                  <div className="md:col-span-5">
                    <div className="relative w-full aspect-[16/10] md:aspect-auto rounded-2xl overflow-hidden bg-transparent border-0 shadow-none">
                      <Image
                        src={activeService.image}
                        alt={activeService.name}
                        width={800}
                        height={1000}
                        priority
                        loading="eager"
                        decoding="async"
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="w-full h-full md:h-auto object-cover object-center block rounded-2xl"
                      />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Bottom Controls & Progress */}
              <div className="mt-6 pt-4 border-t border-[#f7d7b0]/40 dark:border-[#ffffff]/10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous service"
                    className="w-8 h-8 rounded-full border border-[#f7d7b0] dark:border-[#ffffff]/20 flex items-center justify-center text-[#1b2823] dark:text-[#ffffff] hover:border-[#f15e1c] hover:text-[#f15e1c] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next service"
                    className="w-8 h-8 rounded-full border border-[#f7d7b0] dark:border-[#ffffff]/20 flex items-center justify-center text-[#1b2823] dark:text-[#ffffff] hover:border-[#f15e1c] hover:text-[#f15e1c] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex-1 max-w-[200px] h-1.5 rounded-full bg-[#f7d7b0]/40 overflow-hidden">
                  {!isAutoRotating || prefersReducedMotion ? (
                    <div
                      className="h-full rounded-full bg-[#f15e1c] transition-all duration-300"
                      style={{
                        width: `${((activeIndex + 1) / totalServices) * 100}%`,
                      }}
                    />
                  ) : (
                    <motion.div
                      key={`auto-${activeIndex}`}
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 3, ease: "linear" }}
                      className="h-full rounded-full bg-[#f15e1c]"
                    />
                  )}
                </div>

                <span className="text-xs font-semibold text-[#1b2823]/60 dark:text-[#ffffff]/60 tabular-nums">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(totalServices).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      </section>
    </>
  );
}
