"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { BrandLogo } from "./BrandLogo";
import { LanguageSelector } from "./LanguageSelector";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  servicesNavigation,
  workingWithUsNavigation,
} from "@/data/navigation";
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Sparkles,
  Compass,
  Code2,
  TrendingUp,
  Search,
  ShieldCheck,
  BarChart3,
  Users2,
  Cpu,
  Mail,
  Workflow,
  Quote,
  Briefcase,
  Layers,
  GraduationCap,
  Building2,
  PhoneCall,
  Phone,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { trackEvent } from "@/lib/analytics";
import { useSiteConfig, defaultNavbarConfig } from "@/lib/site-config";
import { MobileMenuButton } from "./MobileMenuButton";
import { motion, AnimatePresence } from "framer-motion";

const serviceIcons: Record<string, React.ReactNode> = {
  "/services/it-strategy-implementation": <Compass className="w-4 h-4 text-[#f15e1c]" />,
  "/services/digital-marketing-brand-development": <TrendingUp className="w-4 h-4 text-[#f15e1c]" />,
  "/services/web-app-development": <Code2 className="w-4 h-4 text-[#f15e1c]" />,
  "/services/risk-compliance-governance": <ShieldCheck className="w-4 h-4 text-[#f15e1c]" />,
  "/services/audit-improvement": <BarChart3 className="w-4 h-4 text-[#f15e1c]" />,
  "/services/training-staff-augmentation": <Users2 className="w-4 h-4 text-[#f15e1c]" />,
  "/services/seo-services": <Search className="w-4 h-4 text-[#f15e1c]" />,
  "/services/ai-portfolio": <Cpu className="w-4 h-4 text-[#f15e1c]" />,
  "/products": <Cpu className="w-4 h-4 text-[#f15e1c]" />,
  // Legacy slug mappings
  "/services/it-strategy-consulting": <Compass className="w-4 h-4 text-[#f15e1c]" />,
  "/services/web-application-development": <Code2 className="w-4 h-4 text-[#f15e1c]" />,
  "/services/digital-marketing": <TrendingUp className="w-4 h-4 text-[#f15e1c]" />,
  "/services/seo": <Search className="w-4 h-4 text-[#f15e1c]" />,
  "/services/risk-governance-compliance": <ShieldCheck className="w-4 h-4 text-[#f15e1c]" />,
};

const workingWithUsIcons: Record<string, React.ReactNode> = {
  "/contact": <Mail className="w-4 h-4 text-[#f15e1c]" />,
  "/#process": <Workflow className="w-4 h-4 text-[#f15e1c]" />,
  "/testimonials": <Quote className="w-4 h-4 text-[#f15e1c]" />,
  "/case-studies": <Layers className="w-4 h-4 text-[#f15e1c]" />,
  "/solutions": <Briefcase className="w-4 h-4 text-[#f15e1c]" />,
  "/careers": <GraduationCap className="w-4 h-4 text-[#f15e1c]" />,
  "/about": <Building2 className="w-4 h-4 text-[#f15e1c]" />,
};

export function Navbar() {
  const pathname = usePathname();
  if (pathname?.includes("/admin")) {
    return null;
  }

  const tNav = useTranslations("Navigation");
  const { config } = useSiteConfig();
  const navConfig = config?.navbarConfig || defaultNavbarConfig;

  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [activeDropdown, setActiveDropdown] = React.useState<string | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = React.useState(false);
  const [mobileWorkingWithUsOpen, setMobileWorkingWithUsOpen] = React.useState(false);

  // Global Translucent Navbar: Translucent from initial page load and throughout the site
  const initialOpacityPct = navConfig.topOpacity ?? 80;
  const scrolledOpacityPct = navConfig.scrolledOpacity ?? 85;

  const activeOpacityPct = mobileMenuOpen
    ? 96
    : isScrolled
    ? scrolledOpacityPct
    : initialOpacityPct;

  const alpha = (activeOpacityPct / 100).toFixed(2);

  // Backdrop blur active from initial page load (16px default)
  const baseBlur = navConfig.backdropBlur ?? 16;
  const blurAmount = isScrolled ? Math.min(baseBlur + 2, 20) : baseBlur;

  const borderVisible = navConfig.borderVisible !== false;
  const borderOpacityPct = isScrolled ? (navConfig.borderOpacity ?? 70) : (navConfig.borderOpacity ?? 50);
  const borderAlpha = borderVisible ? (borderOpacityPct / 100).toFixed(2) : "0";

  const transitionDuration =
    navConfig.transitionSpeed === "fast"
      ? "duration-150"
      : navConfig.transitionSpeed === "smooth"
      ? "duration-500"
      : "duration-300";

  let shadowClass = "shadow-xs";
  if (isScrolled) {
    if (navConfig.shadowVisible === false) {
      shadowClass = "shadow-none";
    } else {
      const intensity = navConfig.shadowIntensity || "sm";
      if (intensity === "sm") shadowClass = "shadow-xs sm:shadow-sm";
      else if (intensity === "md") shadowClass = "shadow-md";
      else if (intensity === "lg") shadowClass = "shadow-lg";
    }
  }

  React.useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY > 8;
          setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
          ticking = false;
        });
        ticking = true;
      }
    };

    // Check initial scroll position
    setIsScrolled(window.scrollY > 8);

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open (TASK D)
  React.useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Close mobile menu on route change
  React.useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const isWorkingWithUsActive = () => {
    return (
      pathname.startsWith("/contact") ||
      pathname.startsWith("/testimonials") ||
      pathname.startsWith("/solutions") ||
      pathname.startsWith("/case-studies") ||
      pathname.startsWith("/careers") ||
      pathname.startsWith("/about")
    );
  };

  return (
    <>
      <header
        style={
          {
            "--nav-bg-light": `rgb(255 253 249 / ${alpha})`,
            "--nav-bg-dark": `rgb(10 10 10 / ${alpha})`,
            "--nav-border-light": borderVisible ? `rgb(239 226 214 / ${borderAlpha})` : "transparent",
            "--nav-border-dark": borderVisible ? `rgb(255 255 255 / ${borderAlpha})` : "transparent",
            backdropFilter: `blur(${blurAmount}px)`,
            WebkitBackdropFilter: `blur(${blurAmount}px)`,
          } as React.CSSProperties
        }
        className={cn(
          "fixed top-0 left-0 right-0 z-50 w-full ease-in-out border-b transition-all",
          transitionDuration,
          "bg-[var(--nav-bg-light)] dark:bg-[var(--nav-bg-dark)] border-[var(--nav-border-light)] dark:border-[var(--nav-border-dark)]",
          "h-[80px] sm:h-auto flex items-center sm:block",
          isScrolled ? "sm:py-2.5" : "sm:py-3",
          shadowClass
        )}
      >
        <div className="w-full max-w-[1760px] mx-auto px-3 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="shrink-0">
              <BrandLogo />
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              {/* 1. Our Expertise Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setActiveDropdown("services")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  type="button"
                  className={cn(
                    "relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer group",
                    isActive("/services")
                      ? "text-[#f15e1c] font-semibold bg-[#FCE3D3]/30 dark:bg-[#161616]"
                      : "text-[#3A2E27] dark:text-[#FAF5EE] hover:text-[#f15e1c] dark:hover:text-[#f15e1c] hover:bg-[#FCE3D3]/40 dark:hover:bg-[#161616]"
                  )}
                  aria-expanded={activeDropdown === "services"}
                >
                  <span className="relative py-0.5">
                    {tNav("whatWeDo")}
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-full h-0.5 bg-[#f15e1c] transition-all duration-300 ease-out rounded-full" />
                  </span>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 transition-transform duration-200 text-[#5A4A3F] dark:text-[#D4C8BC]",
                      activeDropdown === "services" && "rotate-180 text-[#f15e1c] dark:text-[#f15e1c]"
                    )}
                  />
                </button>

                {/* Mega Dropdown Menu */}
                {activeDropdown === "services" && (
                  <div className="absolute top-full left-0 w-[580px] pt-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="rounded-3xl bg-[#FFFDF9]/98 dark:bg-[#0a0a0a]/98 backdrop-blur-2xl border-2 border-[#EFE2D6] dark:border-[#262626] p-4 shadow-2xl grid grid-cols-1 gap-1">
                      <div className="px-3 py-1.5 border-b border-[#EFE2D6] dark:border-[#1f1f1f] mb-1 flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#5A4A3F] dark:text-[#D4C8BC]">
                          {tNav("sevenServices")}
                        </span>
                        <Link
                          href="/services"
                          className="text-xs font-semibold text-[#f15e1c] hover:underline inline-flex items-center gap-1"
                          onClick={() => setActiveDropdown(null)}
                        >
                          {tNav("viewAllServices")} <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-1 gap-1 max-h-[420px] overflow-y-auto">
                        {servicesNavigation.map((service) => (
                          <Link
                            key={service.href}
                            href={service.href}
                            onClick={() => {
                              setActiveDropdown(null);
                              trackEvent({
                                type: "cta_click",
                                label: service.label,
                                location: "navbar_dropdown",
                                targetUrl: service.href,
                              });
                            }}
                            className={cn(
                              "flex items-start gap-3 p-2.5 rounded-2xl transition-all hover:bg-[#FBF3EA] dark:hover:bg-[#221D18] group",
                              pathname === service.href && "bg-[#FCE3D3]/40 dark:bg-[#2C221B]"
                            )}
                          >
                            <div className="p-2 rounded-xl bg-[#FCE3D3]/50 dark:bg-[#161616] group-hover:bg-[#f15e1c]/10 transition-colors shrink-0 mt-0.5 border border-[#F4A97F]/30 dark:border-[#262626]">
                              {serviceIcons[service.href] || <Sparkles className="w-4 h-4 text-[#f15e1c]" />}
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-[#3A2E27] dark:text-[#FAF5EE] group-hover:text-[#f15e1c] dark:group-hover:text-[#f15e1c] transition-colors flex items-center gap-2">
                                {service.label}
                              </div>
                              <p className="text-xs text-[#5A4A3F] dark:text-[#D4C8BC] line-clamp-1 mt-0.5">
                                {service.description}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* 2. Products */}
              <Link
                href="/products"
                className={cn(
                  "relative px-3.5 py-2 rounded-xl text-sm font-medium transition-colors group whitespace-nowrap",
                  isActive("/products")
                    ? "text-[#f15e1c] font-semibold"
                    : "text-[#3A2E27] dark:text-[#FAF5EE] hover:text-[#f15e1c] dark:hover:text-[#f15e1c] hover:bg-[#FCE3D3]/40 dark:hover:bg-[#161616]"
                )}
              >
                <span className="relative py-0.5">
                  {tNav("products")}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-full h-0.5 bg-[#f15e1c] transition-all duration-300 ease-out rounded-full" />
                </span>
              </Link>

              {/* 3. Join Our Team (Careers) */}
              <Link
                href="/careers"
                className={cn(
                  "relative px-3.5 py-2 rounded-xl text-sm font-medium transition-colors group whitespace-nowrap",
                  isActive("/careers")
                    ? "text-[#f15e1c] font-semibold"
                    : "text-[#3A2E27] dark:text-[#FAF5EE] hover:text-[#f15e1c] dark:hover:text-[#f15e1c] hover:bg-[#FCE3D3]/40 dark:hover:bg-[#161616]"
                )}
              >
                <span className="relative py-0.5">
                  Join Our Team
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-full h-0.5 bg-[#f15e1c] transition-all duration-300 ease-out rounded-full" />
                </span>
              </Link>

              {/* 4. Industry Solutions */}
              <Link
                href="/industries"
                className={cn(
                  "relative px-3.5 py-2 rounded-xl text-sm font-medium transition-colors group whitespace-nowrap",
                  isActive("/industries")
                    ? "text-[#f15e1c] font-semibold"
                    : "text-[#3A2E27] dark:text-[#FAF5EE] hover:text-[#f15e1c] dark:hover:text-[#f15e1c] hover:bg-[#FCE3D3]/40 dark:hover:bg-[#161616]"
                )}
              >
                <span className="relative py-0.5">
                  Industry Solutions
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-full h-0.5 bg-[#f15e1c] transition-all duration-300 ease-out rounded-full" />
                </span>
              </Link>

              {/* 5. Partner With Us Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setActiveDropdown("working-with-us")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  type="button"
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer group",
                    isWorkingWithUsActive()
                      ? "text-[#f15e1c] font-semibold"
                      : "text-[#3A2E27] dark:text-[#FAF5EE] hover:text-[#f15e1c] dark:hover:text-[#f15e1c] hover:bg-[#FCE3D3]/40 dark:hover:bg-[#161616]"
                  )}
                  aria-expanded={activeDropdown === "working-with-us"}
                >
                  <span className="relative py-0.5">
                    {tNav("workingWithUs")}
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-full h-0.5 bg-[#f15e1c] transition-all duration-300 ease-out rounded-full" />
                  </span>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 transition-transform duration-200 text-[#5A4A3F] dark:text-[#D4C8BC]",
                      activeDropdown === "working-with-us" && "rotate-180 text-[#f15e1c] dark:text-[#f15e1c]"
                    )}
                  />
                </button>

                {activeDropdown === "working-with-us" && (
                  <div className="absolute top-full left-0 w-[420px] pt-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="rounded-3xl bg-[#FFFDF9]/98 dark:bg-[#0a0a0a]/98 backdrop-blur-2xl border-2 border-[#EFE2D6] dark:border-[#262626] p-3 shadow-2xl space-y-1">
                      <Link
                        href="/contact"
                        onClick={() => setActiveDropdown(null)}
                        className="flex items-center justify-between p-3 rounded-2xl bg-[#FCE3D3]/70 dark:bg-[#2C221B] border border-[#F4A97F]/40 dark:border-[#f15e1c]/30 transition-all hover:shadow-sm group"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="p-1.5 rounded-lg bg-[#f15e1c] text-white">
                            <Mail className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-[#3A2E27] dark:text-[#FAF5EE] group-hover:text-[#f15e1c] transition-colors">
                              Contact & Project Inquiries
                            </div>
                            <p className="text-xs text-[#5A4A3F] dark:text-[#D4C8BC]">
                              Schedule an exploratory consultation & NDA
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#f15e1c] group-hover:translate-x-0.5 transition-transform" />
                      </Link>

                      <div className="pt-1.5 pb-1 px-3 border-b border-[#EFE2D6] dark:border-[#1f1f1f]">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#5A4A3F] dark:text-[#D4C8BC]">
                          {tNav("companyEngagements")}
                        </span>
                      </div>

                      <div className="max-h-[300px] overflow-y-auto space-y-0.5">
                        {workingWithUsNavigation.filter(item => item.href !== "/contact").map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setActiveDropdown(null)}
                            className={cn(
                              "flex items-start gap-2.5 p-2.5 rounded-xl transition-all hover:bg-[#FBF3EA] dark:hover:bg-[#221D18] group",
                              pathname === item.href && "bg-[#FCE3D3]/40 dark:bg-[#2C221B]"
                            )}
                          >
                            <div className="p-1.5 rounded-lg bg-[#FCE3D3]/50 dark:bg-[#161616] text-[#f15e1c] shrink-0 mt-0.5">
                              {workingWithUsIcons[item.href] || <Sparkles className="w-3.5 h-3.5" />}
                            </div>
                            <div>
                              <div className="text-xs font-bold text-[#3A2E27] dark:text-[#FAF5EE] group-hover:text-[#f15e1c] dark:group-hover:text-[#f15e1c] transition-colors">
                                {item.label}
                              </div>
                              <p className="text-[11px] text-[#5A4A3F] dark:text-[#D4C8BC] mt-0.5 line-clamp-1">
                                {item.description}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* 4. Blogs */}
              <Link
                href="/insights"
                prefetch={false}
                className={cn(
                  "relative px-3.5 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer group",
                  isActive("/insights") || isActive("/blog") || isActive("/blogs")
                    ? "text-[#f15e1c] font-semibold bg-[#FCE3D3]/30 dark:bg-[#161616]"
                    : "text-[#3A2E27] dark:text-[#FAF5EE] hover:text-[#f15e1c] dark:hover:text-[#f15e1c] hover:bg-[#FCE3D3]/40 dark:hover:bg-[#161616]"
                )}
              >
                <span className="relative py-0.5">
                  {tNav("insights")}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-full h-0.5 bg-[#f15e1c] transition-all duration-300 ease-out rounded-full" />
                </span>
              </Link>
            </nav>

            {/* Right Utility Cluster */}
            <div className="hidden lg:flex items-center gap-2.5">
              <LanguageSelector />
              <ThemeToggle />
            </div>

            {/* Mobile Header Right Bar */}
            <div className="flex lg:hidden items-center gap-1 min-[390px]:gap-1.5 shrink-0">
              <Link
                href="/contact"
                className="sm:hidden inline-flex items-center gap-1 px-2 min-[390px]:px-2.5 h-9 rounded-full bg-[#f15e1c] hover:bg-[#d8480d] text-white text-[11px] font-semibold whitespace-nowrap shadow-xs transition-colors shrink-0"
                aria-label="Connect with Arav Innovations"
              >
                <PhoneCall className="w-3 h-3 shrink-0" />
                <span>Connect</span>
              </Link>
              <LanguageSelector />
              <ThemeToggle className="min-w-[36px] min-h-[36px] w-9 h-9 px-0 sm:w-auto sm:h-auto sm:px-3 sm:py-2 rounded-full sm:rounded-2xl shrink-0" compactMobile />
              <MobileMenuButton
                isOpen={mobileMenuOpen}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                ariaLabel="Toggle navigation menu"
                className="min-w-[36px] min-h-[36px] w-9 h-9 min-[390px]:w-10 min-[390px]:h-10 rounded-xl sm:w-11 sm:h-11 sm:rounded-xl shrink-0"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Backdrop Overlay & Drawer with Framer Motion */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop Blur Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: "easeInOut" }}
              className="lg:hidden fixed inset-0 top-[80px] sm:top-[65px] z-40 bg-[#16221d]/50 dark:bg-[#16221d]/80 backdrop-blur-md pointer-events-auto"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />

            {/* Premium Mobile Navigation Drawer Panel */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden fixed inset-x-0 top-[80px] sm:top-[65px] bottom-0 z-50 bg-[#FFFDF9]/98 dark:bg-[#16221d]/98 backdrop-blur-xl border-t border-[#f7d7b0] dark:border-[#1a1a1a] px-4 py-3.5 pb-8 overflow-y-auto shadow-2xl pointer-events-auto"
            >
              <div className="space-y-2.5 max-w-lg mx-auto">
                {/* Mobile Utility Controls - Preferences */}
                <div className="flex items-center justify-between px-3.5 py-2 rounded-2xl bg-[#FEFAF5] dark:bg-[#1e2d27] border border-[#f7d7b0]/70 dark:border-white/10">
                  <span className="font-display text-sm font-bold text-[#3A2E27] dark:text-[#FAF5EE]">
                    Preferences
                  </span>
                  <LanguageSelector />
                </div>

                {/* Prominent Let's Connect CTA */}
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-[#f15e1c] hover:bg-[#d8480d] text-white text-sm font-bold whitespace-nowrap shadow-md transition-colors min-h-[44px]"
                >
                  <span>Let&apos;s Connect</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>

                {/* Group 1: Our Expertise */}
                <div className="border-b border-[#EFE2D6] dark:border-[#1f1f1f] pb-1.5">
                  <button
                    type="button"
                    className="flex items-center justify-between w-full min-h-[44px] py-1 focus:outline-none cursor-pointer"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setMobileServicesOpen(!mobileServicesOpen);
                    }}
                  >
                    <span className="font-display text-sm sm:text-base font-bold text-[#3A2E27] dark:text-[#FAF5EE]">
                      Our Expertise
                    </span>
                    <ChevronDown
                      className={cn(
                        "w-5 h-5 transition-transform duration-200 pointer-events-none text-[#f15e1c]",
                        mobileServicesOpen ? "rotate-180" : ""
                      )}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {mobileServicesOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-col gap-2 pt-2 pb-1">
                          {servicesNavigation.map((s) => (
                            <Link
                              key={s.href}
                              href={s.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="flex items-center gap-3 p-3 rounded-xl bg-[#FBF3EA]/80 dark:bg-[#1A1613] hover:bg-[#FCE3D3] dark:hover:bg-[#161616] active:scale-[0.98] transition-all text-xs sm:text-sm font-semibold text-[#3A2E27] dark:text-[#FAF5EE] border border-[#EFE2D6] dark:border-[#1f1f1f] min-h-[44px]"
                            >
                              <div className="shrink-0">{serviceIcons[s.href]}</div>
                              <span className="truncate">{s.label}</span>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Group 2: Products, Join Our Team & Industry Solutions */}
                <div className="border-b border-[#EFE2D6] dark:border-[#1f1f1f] pb-3 space-y-2">
                  <Link
                    href="/products"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between w-full min-h-[44px] py-1 font-display text-sm sm:text-base font-bold text-[#3A2E27] dark:text-[#FAF5EE] active:scale-[0.99] transition-transform"
                  >
                    <span>Products</span>
                    <ArrowRight className="w-4 h-4 text-[#f15e1c]/60" />
                  </Link>
                  <Link
                    href="/careers"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between w-full min-h-[44px] py-1 font-display text-sm sm:text-base font-bold text-[#3A2E27] dark:text-[#FAF5EE] active:scale-[0.99] transition-transform"
                  >
                    <span>Join Our Team</span>
                    <ArrowRight className="w-4 h-4 text-[#f15e1c]/60" />
                  </Link>
                  <Link
                    href="/industries"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between w-full min-h-[44px] py-1 font-display text-sm sm:text-base font-bold text-[#3A2E27] dark:text-[#FAF5EE] active:scale-[0.99] transition-transform"
                  >
                    <span>Industry Solutions</span>
                    <ArrowRight className="w-4 h-4 text-[#f15e1c]/60" />
                  </Link>
                </div>

                {/* Group 3: Partner With Us */}
                <div className="border-b border-[#EFE2D6] dark:border-[#1f1f1f] pb-3">
                  <button
                    type="button"
                    className="flex items-center justify-between w-full min-h-[44px] py-1 focus:outline-none cursor-pointer"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setMobileWorkingWithUsOpen(!mobileWorkingWithUsOpen);
                    }}
                  >
                    <span className="font-display text-sm sm:text-base font-bold text-[#3A2E27] dark:text-[#FAF5EE]">
                      Partner With Us
                    </span>
                    <ChevronDown
                      className={cn(
                        "w-5 h-5 transition-transform duration-200 pointer-events-none text-[#f15e1c]",
                        mobileWorkingWithUsOpen ? "rotate-180" : ""
                      )}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {mobileWorkingWithUsOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-col gap-2 pt-2 pb-1">
                          {workingWithUsNavigation.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className={cn(
                                "flex items-center gap-3 p-3 rounded-xl text-xs sm:text-sm font-medium border border-[#EFE2D6] dark:border-[#1f1f1f] min-h-[44px] active:scale-[0.98] transition-all",
                                item.href === "/contact"
                                  ? "bg-[#FCE3D3]/90 dark:bg-[#2C221B] font-bold text-[#f15e1c]"
                                  : "bg-[#FBF3EA]/80 dark:bg-[#1A1613] text-[#3A2E27] dark:text-[#FAF5EE]"
                              )}
                            >
                              <div className="shrink-0">{workingWithUsIcons[item.href]}</div>
                              <div className="truncate">{item.label}</div>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Group 4: Blogs & Insights */}
                <div className="border-b border-[#EFE2D6] dark:border-[#1f1f1f] pb-3">
                  <Link
                    href="/insights"
                prefetch={false}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between w-full min-h-[44px] py-1 font-display text-sm sm:text-base font-bold text-[#3A2E27] dark:text-[#FAF5EE] active:scale-[0.99] transition-transform"
                  >
                    <span>Blogs &amp; Insights</span>
                    <ArrowRight className="w-4 h-4 text-[#f15e1c]/60" />
                  </Link>
                </div>

                {/* Mobile Bottom Conversion CTA */}
                <div className="pt-4 border-t border-[#EFE2D6] dark:border-[#1f1f1f] space-y-3">
                  <a
                    href="tel:+971521555792"
                    className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-[#f7d7b0]/40 dark:bg-[#1a1a1a] border border-[#f15e1c]/40 text-[#f15e1c] font-bold text-xs font-mono min-h-[44px] active:scale-[0.98] transition-transform"
                  >
                    <Phone className="w-4 h-4 text-[#f15e1c]" />
                    <span>UAE Regional Office (+971 521555792)</span>
                  </a>

                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href="https://api.whatsapp.com/send?phone=971521555792&text=Hello%20Arav%20Innovations%2C%20I%27d%20like%20to%20discuss%20a%20project."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 p-2.5 rounded-2xl bg-[#2e936f] text-white text-xs font-bold shadow-xs min-h-[44px] active:scale-[0.98] transition-transform"
                    >
                      <span>Instant WhatsApp</span>
                    </a>
                    <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="block w-full">
                      <Button variant="primary" size="md" className="w-full justify-center shadow-md bg-[#f15e1c] hover:bg-[#d44e14] min-h-[44px] text-xs active:scale-[0.98]">
                        Discuss Project &rarr;
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
