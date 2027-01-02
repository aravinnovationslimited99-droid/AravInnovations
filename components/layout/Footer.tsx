"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Mail,
  MapPin,
  Sparkles,
  Phone,
  ArrowUpRight,
} from "lucide-react";
import { useSiteConfig } from "@/lib/site-config";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { BrandLogo } from "./BrandLogo";
import { cn } from "@/lib/utils";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.285-.143-1.689-.834-1.951-.929-.262-.095-.453-.143-.643.143-.19.286-.737.929-.904 1.119-.167.19-.333.214-.618.071-.285-.143-1.207-.445-2.299-1.419-.85-.758-1.424-1.694-1.591-1.98-.167-.286-.018-.44.125-.582.129-.128.285-.333.428-.5.143-.167.19-.286.285-.476.095-.19.048-.357-.024-.5-.071-.143-.643-1.547-.88-2.118-.231-.557-.465-.482-.643-.491l-.547-.01c-.19 0-.5.071-.761.357-.262.286-1.001.977-1.001 2.38 0 1.404 1.023 2.76 1.166 2.951.143.19 2.013 3.074 4.877 4.311.681.294 1.213.47 1.627.601.684.217 1.307.186 1.8.113.55-.082 1.689-.69 1.927-1.357.238-.667.238-1.238.167-1.357-.07-.119-.262-.19-.547-.333z" />
    </svg>
  );
}

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

/**
 * Perimeter White Border Draw Interactive Wrapper Component
 * Progressively draws a crisp white border line around the entire 4-side perimeter on hover (500-800ms)
 */
function BorderDrawWrapper({
  children,
  className = "",
  roundedClass = "rounded-xl",
  rx = 12,
  as: Component = "div",
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  roundedClass?: string;
  rx?: number;
  as?: any;
  [key: string]: any;
}) {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <Component
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn("relative group overflow-hidden transition-all duration-300", roundedClass, className)}
      {...props}
    >
      {/* SVG Perimeter Line Draw Animation (Desktop Only: hidden on mobile to prevent touch scroll lag) */}
      <svg
        className={cn("hidden sm:block absolute inset-0 w-full h-full pointer-events-none z-20", roundedClass)}
        style={{ width: "100%", height: "100%" }}
      >
        <rect
          x="1"
          y="1"
          width="calc(100% - 2px)"
          height="calc(100% - 2px)"
          rx={rx}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          pathLength="100"
          strokeDasharray="100"
          strokeDashoffset={isHovered ? "0" : "100"}
          style={{
            transition: "stroke-dashoffset 650ms cubic-bezier(0.4, 0, 0.2, 1), stroke-opacity 300ms ease",
            strokeOpacity: isHovered ? 1 : 0,
          }}
        />
      </svg>
      {children}
    </Component>
  );
}

function AnimatedFooterSection({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return <div className={className}>{children}</div>;
}

// 8 Verified Enterprise Services
const serviceLinks = [
  {
    title: "IT Strategy & Implementation",
    href: "/services/it-strategy-implementation",
  },
  {
    title: "Digital Marketing & Brand Development",
    href: "/services/digital-marketing-brand-development",
  },
  {
    title: "Web & Application Development",
    href: "/services/web-app-development",
  },
  {
    title: "Risk, Compliance & Governance",
    href: "/services/risk-compliance-governance",
  },
  {
    title: "Audit & Improvement",
    href: "/services/audit-improvement",
  },
  {
    title: "Training & Staff Augmentation",
    href: "/services/training-staff-augmentation",
  },
  {
    title: "SEO Services",
    href: "/services/seo-services",
  },
  {
    title: "AI Portfolio",
    href: "/services/ai-portfolio",
  },
];

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Work", href: "/case-studies" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

const exploreLinks = [
  { label: "Blog / Insights", href: "/insights" },
  { label: "Case Studies / Our Work", href: "/case-studies" },
  { label: "OMNiGRC", href: "https://omnigrc.co", external: true },
  { label: "Astrav", href: "https://getastrav.com", external: true },
  { label: "FAQs", href: "/#faq" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Security & DPDP", href: "/security-dpdp" },
];

export function Footer() {
  const pathname = usePathname();
  const { config } = useSiteConfig();
  const { tPhrase } = useI18n();
  const footerConfig = config.footerConfig;
  const shouldReduceMotion = useReducedMotion();

  // Do not render footer on admin routes
  if (pathname?.includes("/admin")) {
    return null;
  }

  return (
    <div className="w-full relative pt-2 sm:pt-6 bg-[#FFFDF9] dark:bg-[#16221d]">
      {/* Visual Section Boundary Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#f15e1c]/40 to-transparent mb-3 sm:mb-6" />

      {/* Static Enterprise Footer Panel — GPU-stable gradient, zero repaint flickering on Android Chrome */}
      <footer
        className="w-full relative text-white pt-6 sm:pt-10 pb-6 sm:pb-8 overflow-hidden select-none rounded-t-[2rem] sm:rounded-t-[3rem] shadow-[0_-16px_42px_rgba(241,94,28,0.18)] border-t border-white/40 bg-[#e65a1b] isolate"
        style={{
          backgroundImage:
            "linear-gradient(135deg, #d84a0d 0%, #f15e1c 35%, #f58a58 68%, #f8c4aa 100%)",
        }}
      >
        {/* Subtle Animated Orange & White Background (Desktop only — static on mobile to prevent Android Chrome tile flickering) */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 80% 60% at 88% 100%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.08) 45%, rgba(255,255,255,0) 75%)",
            }}
          />
          <motion.div
            aria-hidden="true"
            className="hidden sm:block absolute -top-24 -left-24 w-[28rem] h-[28rem] rounded-full bg-white/[0.07] blur-3xl will-change-transform"
            animate={
              shouldReduceMotion
                ? undefined
                : { x: [0, 32, 0], y: [0, 16, 0], scale: [1, 1.04, 1] }
            }
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            aria-hidden="true"
            className="hidden sm:block absolute -bottom-28 -right-20 w-[30rem] h-[30rem] rounded-full bg-[#ffec69]/[0.06] blur-3xl will-change-transform"
            animate={
              shouldReduceMotion
                ? undefined
                : { x: [0, -28, 0], y: [0, -14, 0], scale: [1, 1.03, 1] }
            }
            transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        {/* Main Centered Content Container (STATIC & STABLE Z-10) */}
        <div className="max-w-[1760px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 relative z-10 space-y-8 sm:space-y-12">
          
          {/* =========================================================================
              LAYER 1: COMPACT TOP CTA AREA (Vibrant Brand Gradient CTA Card)
              ========================================================================= */}
          <AnimatedFooterSection delay={0.03}>
            <BorderDrawWrapper
              roundedClass="rounded-2xl"
              rx={16}
              className="p-5 sm:p-8 bg-gradient-to-r from-white/25 via-white/15 to-white/20 border border-white/45 shadow-lg sm:backdrop-blur-md flex flex-col md:flex-row items-start md:items-center justify-between gap-5 sm:gap-6 relative overflow-hidden text-white"
            >
              {/* Soft Ambient Inner Glow */}
              <div className="absolute -top-12 -left-12 w-48 h-48 bg-white/20 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-[#ffec69]/30 rounded-full blur-2xl pointer-events-none" />

              <div className="space-y-1.5 sm:space-y-2 text-left max-w-2xl relative z-10">
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/20 border border-white/40 text-[11px] font-mono font-bold text-white shadow-xs">
                  <Sparkles className="w-3.5 h-3.5 text-[#ffec69]" />
                  <span>{tPhrase("START YOUR TRANSFORMATION")}</span>
                </div>
                <h2 className="text-base sm:text-2xl lg:text-3xl font-extrabold font-display tracking-tight text-white leading-tight sm:leading-snug">
                  {footerConfig.ctaHeading}
                </h2>
                <p className="text-xs sm:text-sm text-white/95 font-medium leading-relaxed">
                  {footerConfig.ctaDescription}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 w-full md:w-auto shrink-0 relative z-10">
                <BorderDrawWrapper roundedClass="rounded-xl" rx={12}>
                  <Link
                    href={footerConfig.ctaPrimaryHref}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white text-[#d84a0d] hover:bg-[#fff5ee] text-xs font-mono font-bold uppercase tracking-wider shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-all duration-200 group cursor-pointer"
                  >
                    <span>{footerConfig.ctaPrimaryText}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  </Link>
                </BorderDrawWrapper>

                <BorderDrawWrapper roundedClass="rounded-xl" rx={12}>
                  <Link
                    href={footerConfig.ctaSecondaryHref}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/20 hover:bg-white text-white hover:text-[#d84a0d] border border-white/40 sm:backdrop-blur-md text-xs font-mono font-bold uppercase tracking-wider shadow-xs hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-all duration-200 group cursor-pointer"
                  >
                    <span>{footerConfig.ctaSecondaryHref === "/services" ? "EXPLORE SERVICES" : footerConfig.ctaSecondaryText}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  </Link>
                </BorderDrawWrapper>
              </div>
            </BorderDrawWrapper>
          </AnimatedFooterSection>

          {/* =========================================================================
              LAYER 2: MAIN FOOTER NAVIGATION (STRUCTURED MULTI-COLUMN)
              ========================================================================= */}
          <AnimatedFooterSection delay={0.08} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 text-left border-b border-white/25 pb-10">
            
            {/* COLUMN 1: SERVICES (5 Cols on Large screens - Interactive Tag Grid) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="space-y-1">
                <h3 className="text-xs font-mono font-black text-[#ffec69] uppercase tracking-widest">
                  {tPhrase("SERVICES")}
                </h3>
                <p className="text-[11px] text-white/90 font-mono">
                  Enterprise Technology &amp; Growth Practices
                </p>
              </div>

              <ul className="space-y-2">
                {serviceLinks.map((service) => (
                  <li key={service.href}>
                    <BorderDrawWrapper roundedClass="rounded-lg" rx={8}>
                      <Link
                        href={service.href}
                        className="group flex items-center justify-between py-2 px-3 rounded-lg bg-white/10 hover:bg-white/20 sm:backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                      >
                        <span className="text-xs sm:text-sm font-sans font-semibold text-white/95 group-hover:text-white group-hover:translate-x-1 transition-all duration-200">
                          {service.title}
                        </span>

                        <ArrowRight className="w-3.5 h-3.5 text-[#ffec69] group-hover:text-white group-hover:translate-x-1 transition-all duration-200 shrink-0 ml-2" />
                      </Link>
                    </BorderDrawWrapper>
                  </li>
                ))}
              </ul>
            </div>

            {/* COLUMN 2: COMPANY (2 Cols) */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-xs font-mono font-black text-[#ffec69] uppercase tracking-widest">
                {tPhrase("COMPANY")}
              </h3>
              <ul className="space-y-2 text-xs font-semibold text-white/95">
                {companyLinks.map((item) => (
                  <li key={item.label}>
                    <BorderDrawWrapper roundedClass="rounded-md" rx={6}>
                      <Link
                        href={item.href}
                        className="w-full py-1.5 px-2.5 rounded-md bg-white/10 hover:bg-white/20 inline-block transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                      >
                        {item.label}
                      </Link>
                    </BorderDrawWrapper>
                  </li>
                ))}
              </ul>
            </div>

            {/* COLUMN 3: EXPLORE (2 Cols) */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-xs font-mono font-black text-[#ffec69] uppercase tracking-widest">
                {tPhrase("EXPLORE")}
              </h3>
              <ul className="space-y-2 text-xs font-semibold text-white/95">
                {exploreLinks.map((item) => (
                  <li key={item.label}>
                    <BorderDrawWrapper roundedClass="rounded-md" rx={6}>
                      {"external" in item && item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-1.5 px-2.5 rounded-md bg-white/10 hover:bg-white/20 inline-block transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          prefetch={item.href === "/insights" ? false : undefined}
                          className="w-full py-1.5 px-2.5 rounded-md bg-white/10 hover:bg-white/20 inline-block transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                        >
                          {item.label}
                        </Link>
                      )}
                    </BorderDrawWrapper>
                  </li>
                ))}
              </ul>
            </div>

            {/* COLUMN 4: CONNECT (3 Cols) */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-xs font-mono font-black text-[#ffec69] uppercase tracking-widest">
                {tPhrase("CONNECT")}
              </h3>
              
              <ul className="space-y-2 text-xs font-medium text-white/95">
                <li>
                  <BorderDrawWrapper roundedClass="rounded-md" rx={6}>
                    <Link
                      href="/contact"
                      className="w-full py-1.5 px-2.5 rounded-md bg-white/15 hover:bg-white/25 inline-flex items-center justify-between font-bold text-white transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                    >
                      <span>{tPhrase("Start a Conversation")}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#ffec69]" />
                    </Link>
                  </BorderDrawWrapper>
                </li>
                <li>
                  <BorderDrawWrapper roundedClass="rounded-md" rx={6}>
                    <a
                      href="mailto:aryan@aravinnovations.com"
                      className="w-full py-1.5 px-2.5 rounded-md bg-white/10 hover:bg-white/20 inline-flex items-center gap-2 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#ffec69] shrink-0" />
                      <span className="truncate">aryan@aravinnovations.com</span>
                    </a>
                  </BorderDrawWrapper>
                </li>
                <li>
                  <BorderDrawWrapper roundedClass="rounded-md" rx={6}>
                    <a
                      href={`tel:${footerConfig.phoneIndia.replace(/\s+/g, '')}`}
                      className="w-full py-1.5 px-2.5 rounded-md bg-white/10 hover:bg-white/20 inline-flex items-center gap-2 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#ffec69] shrink-0" />
                      <span>{footerConfig.phoneIndia} (India)</span>
                    </a>
                  </BorderDrawWrapper>
                </li>
                <li>
                  <BorderDrawWrapper roundedClass="rounded-md" rx={6}>
                    <a
                      href={`tel:${footerConfig.phoneUAE.replace(/\s+/g, '')}`}
                      className="w-full py-1.5 px-2.5 rounded-md bg-white/10 hover:bg-white/20 inline-flex items-center gap-2 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#ffec69] shrink-0" />
                      <span>{footerConfig.phoneUAE} (UAE)</span>
                    </a>
                  </BorderDrawWrapper>
                </li>
              </ul>

              {/* Social Media Row with Perimeter Border Draw */}
              <div className="pt-2 space-y-2">
                <span className="text-[10px] font-mono text-white/90 uppercase tracking-wider block">
                  {tPhrase("FOLLOW US")}
                </span>
                <div className="flex items-center gap-2">
                  {[
                    { name: "LinkedIn", href: config.linkedinUrl || "https://www.linkedin.com/company/aravinnovations/", icon: <LinkedInIcon className="w-4 h-4" /> },
                    { name: "Instagram", href: config.instagramUrl || "https://www.instagram.com/aravinnovations", icon: <InstagramIcon className="w-4 h-4" /> },
                    { name: "Facebook", href: config.facebookUrl || "https://www.facebook.com/profile.php?id=61566419637071", icon: <FacebookIcon className="w-4 h-4" /> },
                    { name: "WhatsApp", href: config.whatsappUrl || "https://api.whatsapp.com/send?phone=971521555792", icon: <WhatsAppIcon className="w-4 h-4" /> },
                    { name: "Twitter", href: config.twitterUrl || "https://x.com/AravInnovations", icon: <TwitterIcon className="w-4 h-4" /> },
                    { name: "YouTube", href: config.youtubeUrl || "https://www.youtube.com/@AravInnovations", icon: <YoutubeIcon className="w-4 h-4" /> },
                  ].map((soc) => (
                    <BorderDrawWrapper key={soc.name} roundedClass="rounded-xl" rx={12}>
                      <a
                        href={soc.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={soc.name}
                        className="w-9 h-9 rounded-xl bg-white/20 hover:bg-white text-white hover:text-[#d84a0d] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 shadow-sm cursor-pointer"
                      >
                        {soc.icon}
                      </a>
                    </BorderDrawWrapper>
                  ))}
                </div>
              </div>
            </div>

          </AnimatedFooterSection>

          {/* =========================================================================
              LAYER 3: REGIONAL PRESENCE & BRAND STATEMENT
              ========================================================================= */}
          <AnimatedFooterSection delay={0.12} className="space-y-8 text-left">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              
              {/* BRAND STATEMENT (4 Cols) */}
              <div className="lg:col-span-4 flex flex-col justify-between space-y-3">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-3 rounded-xl bg-white/30 backdrop-blur-xs px-3.5 py-2 border border-white/35">
                    <div className="relative w-12 h-12 sm:w-14 sm:h-14 shrink-0">
                      <Image
                        src="/logos/Arav'sLogo.png"
                        alt="Arav Innovations Emblem"
                        fill
                        sizes="(max-width: 640px) 48px, 56px"
                        className="object-contain object-center"
                      />
                    </div>
                    <div className="relative w-40 sm:w-48 h-12 sm:h-14 shrink-0">
                      <Image
                        src="/logos/arav-logo.png"
                        alt="Arav Innovations"
                        fill
                        sizes="(max-width: 640px) 160px, 192px"
                        className="object-contain object-left"
                      />
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-white/95 leading-relaxed font-sans max-w-sm font-medium">
                    {footerConfig.brandStatement}
                  </p>
                </div>

                <div className="text-[11px] font-mono text-[#ffec69] font-bold leading-relaxed uppercase tracking-wider">
                  Technology &bull; AI &bull; Digital Growth &bull; Governance
                </div>
              </div>

              {/* REGIONAL PRESENCE (8 Cols - Office Cards with White Perimeter Border Draw) */}
              <div className="lg:col-span-8 space-y-3">
                <h3 className="text-xs font-mono font-black text-[#ffec69] uppercase tracking-widest">
                  {tPhrase("Our Office Locations")}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 items-stretch">
                  
                  {/* INDIA HQ CARD */}
                  <BorderDrawWrapper roundedClass="rounded-xl" rx={12} className="h-full">
                    <div className="p-4 sm:p-5 rounded-xl bg-white/15 border border-white/30 flex flex-col justify-between h-full space-y-3 transition-all duration-300 hover:bg-white/25 hover:-translate-y-1 shadow-xs group">
                      <a
                        href={footerConfig.mapsUrlIndia || "https://www.google.com/maps/search/?api=1&query=Platinum+Floor%2C+14%2F23%2C+Ardee+City%2C+Sector+52%2C+Gurgaon%2C+122002"}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="View Arav Innovations India office on Google Maps"
                        className="space-y-1.5 block group/link focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffec69] rounded-lg p-1 -m-1 transition-all cursor-pointer"
                      >
                        <div className="font-extrabold font-display text-white text-xs flex items-center justify-between gap-2 group-hover/link:text-[#ffec69] transition-colors">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-3.5 h-3.5 text-[#ffec69] group-hover/link:scale-110 transition-transform shrink-0" />
                            <span>INDIA HQ</span>
                          </div>
                          <span className="text-[10px] font-mono text-white/80 group-hover/link:text-[#ffec69] flex items-center gap-0.5 opacity-90 group-hover/link:opacity-100 transition-all font-semibold">
                            <span>{tPhrase("View Map")}</span>
                            <ArrowUpRight className="w-3 h-3 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                          </span>
                        </div>
                        <p className="text-xs text-white/95 leading-relaxed font-sans group-hover/link:text-white group-hover/link:underline decoration-[#ffec69]/60 underline-offset-2 transition-colors">
                          {footerConfig.addressIndia}
                        </p>
                      </a>
                      <div className="pt-2 border-t border-white/30 flex items-center justify-between text-xs">
                        <a
                          href={`tel:${footerConfig.phoneIndia.replace(/\s+/g, '')}`}
                          className="font-mono font-bold text-white hover:underline focus:outline-none focus-visible:ring-1 focus-visible:ring-[#ffec69] rounded-xs"
                        >
                          {footerConfig.phoneIndia}
                        </a>
                        <span className="text-[10px] font-mono text-[#ffec69] font-bold">INDIA</span>
                      </div>
                    </div>
                  </BorderDrawWrapper>

                  {/* UAE OFFICE – DUBAI SILICON OASIS CARD */}
                  <BorderDrawWrapper roundedClass="rounded-xl" rx={12} className="h-full">
                    <div className="p-4 rounded-xl bg-white/15 border border-white/30 flex flex-col justify-between h-full space-y-2.5 transition-all duration-300 hover:bg-white/25 hover:-translate-y-1 shadow-xs group">
                      <a
                        href={footerConfig.mapsUrlUAE || "https://www.google.com/maps/search/?api=1&query=IFZA+Business+Park+Building+A1+Dubai+Silicon+Oasis+Dubai+UAE"}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="View Arav Innovations Dubai Silicon Oasis office on Google Maps"
                        className="space-y-1.5 block group/link focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffec69] rounded-lg p-1 -m-1 transition-all cursor-pointer"
                      >
                        <div className="font-extrabold font-display text-white text-[11px] flex items-center justify-between gap-2 group-hover/link:text-[#ffec69] transition-colors">
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#ffec69] group-hover/link:scale-110 transition-transform shrink-0" />
                            <span>DUBAI – SILICON OASIS</span>
                          </div>
                          <span className="text-[10px] font-mono text-white/80 group-hover/link:text-[#ffec69] flex items-center gap-0.5 shrink-0 font-semibold">
                            <span>{tPhrase("View Map")}</span>
                            <ArrowUpRight className="w-3 h-3 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                          </span>
                        </div>
                        <p className="text-xs text-white/95 leading-relaxed font-sans group-hover/link:text-white group-hover/link:underline decoration-[#ffec69]/60 underline-offset-2 transition-colors">
                          {footerConfig.addressUAE}
                        </p>
                      </a>
                      <div className="pt-2 border-t border-white/30 flex items-center justify-between text-xs">
                        <a
                          href={`tel:${footerConfig.phoneUAE.replace(/\s+/g, '')}`}
                          className="font-mono font-bold text-white hover:underline focus:outline-none focus-visible:ring-1 focus-visible:ring-[#ffec69] rounded-xs"
                        >
                          {footerConfig.phoneUAE}
                        </a>
                        <span className="text-[10px] font-mono text-[#ffec69] font-bold">UAE</span>
                      </div>
                    </div>
                  </BorderDrawWrapper>

                  {/* UAE OFFICE – DIFC CARD */}
                  <BorderDrawWrapper roundedClass="rounded-xl" rx={12} className="h-full">
                    <div className="p-4 rounded-xl bg-white/15 border border-white/30 flex flex-col justify-between h-full space-y-2.5 transition-all duration-300 hover:bg-white/25 hover:-translate-y-1 shadow-xs group">
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=Innovation+One%2C+Dubai+International+Financial+Centre+(DIFC)%2C+Dubai%2C+UAE"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="View Arav Innovations DIFC office on Google Maps"
                        className="space-y-1.5 block group/link focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffec69] rounded-lg p-1 -m-1 transition-all cursor-pointer"
                      >
                        <div className="font-extrabold font-display text-white text-[11px] flex items-center justify-between gap-2 group-hover/link:text-[#ffec69] transition-colors">
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#ffec69] group-hover/link:scale-110 transition-transform shrink-0" />
                            <span>DUBAI – DIFC</span>
                          </div>
                          <span className="text-[10px] font-mono text-white/80 group-hover/link:text-[#ffec69] flex items-center gap-0.5 shrink-0 font-semibold">
                            <span>{tPhrase("View Map")}</span>
                            <ArrowUpRight className="w-3 h-3 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                          </span>
                        </div>
                        <p className="text-xs text-white/95 leading-relaxed font-sans group-hover/link:text-white group-hover/link:underline decoration-[#ffec69]/60 underline-offset-2 transition-colors">
                          IH-00-01-03-OF-05, Level 3, Innovation One, Dubai International Financial Centre (DIFC), Dubai, UAE.
                        </p>
                      </a>
                      <div className="pt-2 border-t border-white/30 flex items-center justify-between text-xs">
                        <a
                          href="tel:+971525921387"
                          className="font-mono font-bold text-white hover:underline focus:outline-none focus-visible:ring-1 focus-visible:ring-[#ffec69] rounded-xs"
                        >
                          +971 525921387
                        </a>
                        <span className="text-[10px] font-mono text-[#ffec69] font-bold">UAE</span>
                      </div>
                    </div>
                  </BorderDrawWrapper>

                </div>
              </div>

            </div>

          </AnimatedFooterSection>

          {/* =========================================================================
              LEGAL BAR & COPYRIGHT
              ========================================================================= */}
          <div className="pt-6 border-t border-white/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-white/95">
            
            {/* Legal Links */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-5">
              {legalLinks.map((link, idx) => (
                <React.Fragment key={link.label}>
                  <BorderDrawWrapper roundedClass="rounded-xs" rx={4}>
                    <Link
                      href={link.href}
                      className="hover:text-white px-1.5 py-0.5 rounded-xs transition-colors text-[11px] cursor-pointer"
                    >
                      {link.label}
                    </Link>
                  </BorderDrawWrapper>
                  {idx < legalLinks.length - 1 && (
                    <span className="text-white/40 text-[9px]">&bull;</span>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Copyright */}
            <div className="font-mono text-center sm:text-right text-white/90 text-[11px]">
              &copy; 2024-26 Arav Innovations. All rights reserved.
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}

export default Footer;
