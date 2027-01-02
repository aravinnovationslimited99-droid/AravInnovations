"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { CEOLeadershipSection } from "@/components/services/CEOLeadershipSection";
import {
  ConnectedHubSection,
  HorizontalDragTrack,
  NumberedEditorialList,
} from "@/components/services/ExpertiseLayouts";
import {
  GrowthSignalRadar,
  SteppedFlowDiagram,
} from "@/components/services/ExpertiseVisualDiagrams";
import { BlogCardImage } from "@/components/insights/BlogCardImage";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useInView,
} from "framer-motion";
import {
  TrendingUp,
  Search,
  Users2,
  BarChart3,
  ArrowRight,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  Globe2,
  Target,
  Megaphone,
  RefreshCw,
  Layers,
  ShieldCheck,
  Code2,
  Cpu,
  ChevronDown,
  ArrowUpRight,
  Compass,
  FileText,
  Check,
} from "lucide-react";
import { Service } from "@/data/services";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { BlogPost } from "@/data/insights";
import { wordpressPostsData } from "@/data/wordpress-posts";
import { Button3D } from "@/components/ui/button-3d";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { TiltCard } from "@/components/motion/TiltCard";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { cn } from "@/lib/utils";

interface DigitalMarketingPageProps {
  service: Service;
  relatedPosts?: BlogPost[];
}

// -----------------------------------------------------------------------------
// 1. Scroll-Triggered Section Wrapper Component (Optimized Mobile Viewport Entry)
// -----------------------------------------------------------------------------
function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// -----------------------------------------------------------------------------
// 2. System Scan Transition Line (Laser Beam Sweep Effect)
// -----------------------------------------------------------------------------
function SystemScanTransition() {
  return null;
}

// -----------------------------------------------------------------------------
// 3. Dot Grid Pattern Background
// -----------------------------------------------------------------------------
function AnimatedDotGrid() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-10 dark:opacity-15 select-none">
      <svg className="w-full h-full" width="100%" height="100%">
        <pattern
          id="digital-dot-matrix-pattern"
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1" fill="#f15e1c" opacity="0.6" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#digital-dot-matrix-pattern)" />
      </svg>
    </div>
  );
}

// -----------------------------------------------------------------------------
// Data Collections for Digital Marketing Page
// -----------------------------------------------------------------------------

// Section 01: 4 Core Capability Areas
const positioningCapabilities = [
  {
    num: "01",
    title: "Technical SEO & On-Page Architecture",
    description:
      "Site architecture, schema markup, crawl efficiency, and page speed structured to earn organic search dominance.",
    icon: <Search className="w-5 h-5 text-[#f15e1c]" />,
  },
  {
    num: "02",
    title: "Answer Engine Optimization (AEO)",
    description:
      "Entity structuring and topical authority that ensure AI engines (ChatGPT, Claude, Gemini) extract and cite your brand directly.",
    icon: <Cpu className="w-5 h-5 text-[#2e936f]" />,
  },
  {
    num: "03",
    title: "Google Ads & Meta Campaigns",
    description:
      "Targeted search and social campaigns with verified conversion tracking, multi-touch attribution, and disciplined ROAS.",
    icon: <Megaphone className="w-5 h-5 text-[#fab60a]" />,
  },
  {
    num: "04",
    title: "Lead Generation & CRO",
    description:
      "Convert intent traffic into qualified opportunities through optimized landing pages, simplified forms, and clear user paths.",
    icon: <BarChart3 className="w-5 h-5 text-[#f15e1c]" />,
  },
];

// Section 02: 6-Stage Process Framework
const growthEngineStages = [
  {
    id: "PHASE-01",
    stageNum: "01",
    title: "Research & Intent Mapping",
    subtitle: "Audience & Search Query Landscape",
    description:
      "We analyze commercial goals, competitive positioning, buyer behavior, and high-intent search queries before launching spend.",
    icon: <Compass className="w-5 h-5 text-[#f15e1c]" />,
    deliverables: ["Competitive Landscape Audit", "Target Buyer Profiles", "High-Intent Query Map"],
  },
  {
    id: "PHASE-02",
    stageNum: "02",
    title: "Strategy & Offer Architecture",
    subtitle: "Messaging & Acquisition Funnels",
    description:
      "We align brand positioning, value propositions, campaign structures, and conversion paths with executive business goals.",
    icon: <Target className="w-5 h-5 text-[#2e936f]" />,
    deliverables: ["Messaging Architecture", "Brand Positioning Guide", "Funnel Conversion Blueprint"],
  },
  {
    id: "PHASE-03",
    stageNum: "03",
    title: "Asset Creation & Engineering",
    subtitle: "Landing Pages & Authoritative Content",
    description:
      "We design responsive landing pages, persuasive ad creative, and structured SEO/AEO content assets built for high conversion.",
    icon: <Layers className="w-5 h-5 text-[#fab60a]" />,
    deliverables: ["High-Converting Landing Pages", "Topical Authority Content Hubs", "Multi-Format Ad Creative Sets"],
  },
  {
    id: "PHASE-04",
    stageNum: "04",
    title: "Campaign Launch & Execution",
    subtitle: "Multi-Channel Deployment",
    description:
      "We launch search, display, and social initiatives with server-side tracking, pixel validation, and first-party attribution.",
    icon: <Megaphone className="w-5 h-5 text-[#f15e1c]" />,
    deliverables: ["Search & Social Campaigns", "Server-Side Analytics Tracking", "Attribution Pipeline Setup"],
  },
  {
    id: "PHASE-05",
    stageNum: "05",
    title: "Continuous Optimization & CRO",
    subtitle: "Performance Testing & Iteration",
    description:
      "We run continuous A/B tests, landing page adjustments, and bid optimizations to lower acquisition costs and improve quality.",
    icon: <RefreshCw className="w-5 h-5 text-[#2e936f]" />,
    deliverables: ["Conversion Rate Optimization Audits", "A/B Split Test Experiments", "CPL & CAC Reduction Audits"],
  },
  {
    id: "PHASE-06",
    stageNum: "06",
    title: "Reporting & Scaling",
    subtitle: "Attribution & Expansion",
    description:
      "We deliver clear commercial reports tracking lead quality, channel return, and clear recommendations for scaling top channels.",
    icon: <TrendingUp className="w-5 h-5 text-[#fab60a]" />,
    deliverables: ["Commercial Performance Dashboard", "Lead Quality Analysis", "Channel Scale Expansion Plan"],
  },
];

// Section 03: 8 Service Capabilities
const whatWeDoServices = [
  {
    num: "01",
    title: "B2B Digital Strategy",
    description:
      "Audience research, market positioning, channel selection, campaign planning, and measurable growth roadmaps.",
    icon: <Compass className="w-5 h-5 text-[#f15e1c]" />,
  },
  {
    num: "02",
    title: "Brand Development",
    description:
      "Positioning frameworks, core messaging, visual identity direction, and consistent digital brand presentation.",
    icon: <Target className="w-5 h-5 text-[#fab60a]" />,
  },
  {
    num: "03",
    title: "Technical SEO",
    description:
      "Technical audits, crawlability, indexing, Core Web Vitals, schema markup, and clean site architecture.",
    icon: <Code2 className="w-5 h-5 text-[#2e936f]" />,
  },
  {
    num: "04",
    title: "AI Search & AEO",
    description:
      "Structured entity data and topical hubs engineered for discovery across Google SGE, ChatGPT, Claude, and Gemini.",
    icon: <Cpu className="w-5 h-5 text-[#f15e1c]" />,
  },
  {
    num: "05",
    title: "Content & Thought Leadership",
    description:
      "Executive content, industry whitepapers, case studies, and structured articles that establish category authority.",
    icon: <FileText className="w-5 h-5 text-[#2e936f]" />,
  },
  {
    num: "06",
    title: "Paid Acquisition",
    description:
      "Google Search campaigns, LinkedIn B2B targeting, retargeting, and audience expansion tied to pipeline metrics.",
    icon: <Megaphone className="w-5 h-5 text-[#fab60a]" />,
  },
  {
    num: "07",
    title: "Landing Pages & CRO",
    description:
      "Frictionless page layouts, clear messaging, form optimization, and user journey improvements that increase conversion.",
    icon: <TrendingUp className="w-5 h-5 text-[#f15e1c]" />,
  },
  {
    num: "08",
    title: "Analytics & Attribution",
    description:
      "First-party tracking setup that connects marketing activity to qualified business inquiries rather than vanity clicks.",
    icon: <BarChart3 className="w-5 h-5 text-[#2e936f]" />,
  },
];

// Section 04: Modern Growth Focus Areas
const modernGrowthPillars = [
  {
    title: "AI Search Visibility",
    description:
      "Optimize web assets for discoverability across AI engine summaries alongside traditional search engine rankings.",
    icon: <Cpu className="w-5 h-5 text-[#f15e1c]" />,
  },
  {
    title: "Entity & Topical Authority",
    description:
      "Build connected content hubs around core business capabilities rather than publishing standalone keyword posts.",
    icon: <Layers className="w-5 h-5 text-[#2e936f]" />,
  },
  {
    title: "Technical Performance",
    description:
      "Fast, accessible, and easily crawlable web foundations with valid structured data and optimized code.",
    icon: <Code2 className="w-5 h-5 text-[#fab60a]" />,
  },
  {
    title: "B2B Thought Leadership",
    description:
      "Create expert-led insights that give prospective decision-makers genuine confidence in your commercial capability.",
    icon: <Users2 className="w-5 h-5 text-[#2e936f]" />,
  },
  {
    title: "First-Party Data Tracking",
    description:
      "Capture reliable analytics using server-side pixels and first-party event tracking for privacy-compliant measurement.",
    icon: <BarChart3 className="w-5 h-5 text-[#f15e1c]" />,
  },
  {
    title: "Full-Funnel Attribution",
    description:
      "Connect brand discovery, search visits, and ad clicks directly to sales pipeline and customer acquisition cost.",
    icon: <TrendingUp className="w-5 h-5 text-[#fab60a]" />,
  },
];

// Section 05: Applicable Industry Markets
const applicableMarkets = [
  {
    title: "Technology & SaaS",
    desc: "Targeted buyer acquisition, technical SEO, and product positioning for software platforms.",
    icon: <Code2 className="w-4 h-4 text-[#f15e1c]" />,
  },
  {
    title: "Professional Services",
    desc: "Authority content, executive thought leadership, and high-intent inbound lead generation.",
    icon: <Users2 className="w-4 h-4 text-[#2e936f]" />,
  },
  {
    title: "Real Estate & Property",
    desc: "Local search dominance, high-converting digital landing pages, and targeted campaign capture.",
    icon: <Globe2 className="w-4 h-4 text-[#fab60a]" />,
  },
  {
    title: "Healthcare & Life Sciences",
    desc: "Compliant messaging, patient/client acquisition funnels, and authoritative entity search.",
    icon: <ShieldCheck className="w-4 h-4 text-[#2e936f]" />,
  },
  {
    title: "Education & Institutions",
    desc: "Student enrollment funnels, brand visibility, and multi-channel performance campaigns.",
    icon: <FileText className="w-4 h-4 text-[#f15e1c]" />,
  },
  {
    title: "Financial & Business Services",
    desc: "Trust-building digital presence, executive acquisition, and privacy-first measurement.",
    icon: <BarChart3 className="w-4 h-4 text-[#2e936f]" />,
  },
  {
    title: "Enterprise & B2B Companies",
    desc: "Multi-stakeholder messaging, LinkedIn account targeting, and integrated growth systems.",
    icon: <Target className="w-4 h-4 text-[#fab60a]" />,
  },
];

// Section 07: What We Measure
const whatWeMeasureItems = [
  {
    title: "Organic Search Visibility",
    desc: "Topical indexation, keyword footprints, and branded search coverage.",
    icon: <Search className="w-5 h-5 text-[#f15e1c]" />,
  },
  {
    title: "Qualified Traffic Volume",
    desc: "Visits from verified target decision-makers across organic and paid channels.",
    icon: <Users2 className="w-5 h-5 text-[#2e936f]" />,
  },
  {
    title: "Engagement & Dwell Time",
    desc: "Content consumption depth, key page interactions, and low bounce rates.",
    icon: <Globe2 className="w-5 h-5 text-[#fab60a]" />,
  },
  {
    title: "Inbound Pipeline Opportunities",
    desc: "High-intent form inquiries, consultation bookings, and qualified leads.",
    icon: <Target className="w-5 h-5 text-[#f15e1c]" />,
  },
  {
    title: "Cost Per Acquisition (CAC)",
    desc: "Media spend efficiency and acquisition cost discipline across campaigns.",
    icon: <TrendingUp className="w-5 h-5 text-[#2e936f]" />,
  },
  {
    title: "Content Read-Through Rates",
    desc: "Article engagement, whitepaper downloads, and topic authority reach.",
    icon: <FileText className="w-5 h-5 text-[#fab60a]" />,
  },
  {
    title: "AI Search Citation Rate",
    desc: "Brand entity presence across generative search answer boxes and summaries.",
    icon: <Cpu className="w-5 h-5 text-[#f15e1c]" />,
  },
  {
    title: "Campaign Conversion Velocity",
    desc: "Click-to-lead conversion rates, funnel velocity, and return on ad spend.",
    icon: <BarChart3 className="w-5 h-5 text-[#2e936f]" />,
  },
];

// Section 09: FAQ Items
const faqItems = [
  {
    question: "What scope is covered under Digital Marketing & Brand Development?",
    answer:
      "Our digital marketing practice integrates B2B growth strategy, brand positioning, technical SEO, Answer Engine Optimization (AEO), executive content, paid Google and LinkedIn campaigns, landing page CRO, and first-party performance tracking.",
  },
  {
    question: "How do you approach B2B lead generation?",
    answer:
      "We focus on high-intent buyer journeys rather than vanity traffic. By targeting decision-makers on Google Search and LinkedIn with clear messaging and frictionless landing pages, we generate qualified pipeline aligned with commercial goals.",
  },
  {
    question: "How does Answer Engine Optimization (AEO) differ from traditional SEO?",
    answer:
      "Traditional SEO focuses on earning organic rankings on search results pages. AEO structures entity data, topical hubs, and schema markup so AI engines (ChatGPT, Claude, Gemini, SGE) understand your business and cite your brand directly in AI answer summaries.",
  },
  {
    question: "How is campaign performance measured and reported?",
    answer:
      "We report commercial indicators: including qualified inquiries, buyer engagement quality, acquisition cost efficiency (CAC), organic visibility, and content consumption, rather than reporting impression numbers alone.",
  },
  {
    question: "Do you handle both strategy and full campaign execution?",
    answer:
      "Yes. We manage the end-to-end growth lifecycle: from initial positioning and technical site setup to content production, ad campaign management, landing page design, and ongoing CRO optimization.",
  },
];

// Service Ecosystem Links
const otherServices = [
  { title: "IT Strategy & Implementation", href: "/services/it-strategy-implementation", icon: <Compass className="w-4 h-4 text-[#f15e1c]" /> },
  { title: "Web & Application Development", href: "/services/web-app-development", icon: <Code2 className="w-4 h-4 text-[#2e936f]" /> },
  { title: "Risk, Compliance & Governance", href: "/services/risk-compliance-governance", icon: <ShieldCheck className="w-4 h-4 text-[#2e936f]" /> },
  { title: "Audit & Improvement", href: "/services/audit-improvement", icon: <BarChart3 className="w-4 h-4 text-[#f15e1c]" /> },
  { title: "Training & Staff Augmentation", href: "/services/training-staff-augmentation", icon: <Users2 className="w-4 h-4 text-[#fab60a]" /> },
  { title: "SEO Services", href: "/services/seo-services", icon: <Search className="w-4 h-4 text-[#2e936f]" /> },
  { title: "AI Portfolio", href: "/services/ai-portfolio", icon: <Cpu className="w-4 h-4 text-[#f15e1c]" /> },
];

const keywordTags = [
  "Brand Strategy",
  "B2B Lead Acquisition",
  "SEO & AEO Search",
  "Paid Media Campaigns",
  "Content Authority",
  "CRO & Conversion",
];

export function DigitalMarketingInteractivePage({ service, relatedPosts }: DigitalMarketingPageProps) {
  const { tPhrase } = useI18n();
  const [activeStageIdx, setActiveStageIdx] = React.useState<number>(0);
  const [openFaqIdx, setOpenFaqIdx] = React.useState<number | null>(0);

  // Dynamic Blog Selection
  const displayPosts = React.useMemo(() => {
    if (relatedPosts && relatedPosts.length > 0) {
      return relatedPosts.slice(0, 3);
    }
    return wordpressPostsData.slice(0, 3);
  }, [relatedPosts]);

  const activeStage = growthEngineStages[activeStageIdx];

  return (
    <div className="min-h-screen bg-[#FFFDF9] dark:bg-[#16221d] text-[#3A2E27] dark:text-[#FAF5EE] transition-colors duration-300 overflow-x-hidden selection:bg-[#f15e1c]/20 selection:text-[#f15e1c] relative">
      
      {/* Background Dot Grid Matrix Pattern */}
      <AnimatedDotGrid />

      {/* =========================================================================
          1. HERO — DIGITAL GROWTH & BRAND STRATEGY
          ========================================================================= */}
      <section className="relative pt-5 sm:pt-6 lg:pt-8 pb-4 sm:pb-5 lg:pb-6 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 bg-[#FFFDF9] dark:bg-[#16221d]  overflow-hidden select-none flex flex-col justify-start">
        
        <AnimatedDotGrid />

        {/* Ambient Glow */}
        <div className="absolute top-1/4 left-1/4 w-[380px] h-[380px] bg-radial from-[#f15e1c]/10 via-transparent to-transparent blur-3xl rounded-full pointer-events-none" />

        <div className="max-w-[1536px] mx-auto w-full space-y-4 sm:space-y-6 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
            
            {/* LEFT COLUMN: HERO COPY */}
            <div className="lg:col-span-7 xl:col-span-6 space-y-4 sm:space-y-5 text-left max-w-2xl">
              
              {/* Breadcrumb & Eyebrow Badge */}
              <AnimatedSection delay={0.05} className="space-y-2">
                <Breadcrumb
                  items={[
                    { label: tPhrase("SERVICES"), href: "/services" },
                    { label: service.title },
                  ]}
                />
              </AnimatedSection>

              {/* Main Headline */}
              <AnimatedSection delay={0.1} className="space-y-2">
                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight leading-[1.15] text-[#1b2823] dark:text-[#ffffff]">
                  {service.title}
                </h1>
              </AnimatedSection>

              {/* Mobile Hero Image Card */}
              <AnimatedSection delay={0.12} className="w-full lg:hidden my-2">
                <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl border border-[#f7d7b0] dark:border-[#1a1a1a] bg-white dark:bg-[#0a0a0a] overflow-hidden shadow-lg">
                  <Image
                    src="/images/digital-marketing-mobile-hero.png"
                    alt="Digital Marketing, SEO and AEO Strategy"
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </AnimatedSection>

              {/* Concise 5-10 Second Paragraph */}
              <AnimatedSection delay={0.14} className="space-y-2">
                <p className="text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4] font-medium leading-relaxed max-w-2xl">
                  We build digital growth systems that make your business visible, trusted, and chosen. By combining brand positioning, search optimization, technical SEO, and targeted campaigns, we connect audience intent to commercial outcomes.
                </p>
              </AnimatedSection>

              {/* CTA Buttons */}
              <AnimatedSection delay={0.16} className="pt-1 flex flex-wrap items-center gap-3">
                <Link href="/contact">
                  <MagneticButton>
                    <Button3D
                      variant="primary"
                      size="md"
                      rightIcon={<ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1.5" />}
                      className="shadow-md shadow-[#f15e1c]/20 hover:-translate-y-0.5 transition-all duration-300"
                    >
                      Build Growth Strategy
                    </Button3D>
                  </MagneticButton>
                </Link>

                <Link href="#positioning">
                  <MagneticButton>
                    <Button3D variant="outline" size="md" className="hover:-translate-y-0.5 transition-all duration-300">
                      Explore Services
                    </Button3D>
                  </MagneticButton>
                </Link>
              </AnimatedSection>

              {/* Keyword Indicators */}
              <AnimatedSection delay={0.18} className="pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  {keywordTags.map((tag, i) => (
                    <motion.span
                      key={i}
                      whileHover={{ scale: 1.04, y: -1 }}
                      transition={{ duration: 0.2 }}
                      className="px-3 py-1 rounded-lg bg-[#fefaf5]/90 dark:bg-[#0a0a0a]/90 border border-[#f7d7b0] dark:border-[#1a1a1a] text-xs font-mono font-bold text-[#7A6A5F] dark:text-[#B8ACA0] hover:text-[#f15e1c] hover:border-[#f15e1c]/40 transition-all duration-200 cursor-default"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </AnimatedSection>
            </div>

            {/* RIGHT COLUMN: PURPOSE-BUILT GROWTH DASHBOARD */}
            <AnimatedSection
              delay={0.12}
              className="hidden lg:flex lg:col-span-5 xl:col-span-6 items-center justify-end"
            >
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.28 }}
                className="relative w-full max-w-[620px] aspect-[1200/820] rounded-3xl border border-[#f7d7b0] dark:border-[#1a1a1a] overflow-hidden bg-white shadow-xl shadow-[#1b2823]/10"
              >
                <Image
                  src="/images/digital-marketing-growth-dashboard.svg"
                  alt="Digital growth dashboard showing brand discovery, campaign performance and pipeline reporting"
                  fill
                  priority
                  sizes="(min-width: 1280px) 620px, (min-width: 1024px) 42vw, 1px"
                  className="object-contain"
                />
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Laser Scan Line */}
      <SystemScanTransition />

      {/* =========================================================================
          EDITORIAL VISUAL BREAK 1: BRAND AUTHORITY & VISIBILITY
          ========================================================================= */}
      <section className="relative py-3 sm:py-4 px-4 sm:px-6 lg:px-12  bg-[#ffffff] dark:bg-[#16221d]">
        <div className="max-w-[1536px] mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
            
            {/* IMAGE 1 (~45% width) */}
            <div className="lg:col-span-5 w-full flex items-center justify-center">
              <AnimatedSection delay={0.08} className="w-full">
                <motion.div
                  whileHover={{ scale: 1.01, y: -2 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-full aspect-[16/9] rounded-2xl border border-[#f7d7b0] dark:border-[#1a1a1a] overflow-hidden bg-white dark:bg-[#1b2823] shadow-md hover:shadow-xl hover:border-[#f15e1c]/50 transition-all duration-300 group"
                >
                  <Image
                    src="/images/digital-marketing-main-1.png"
                    alt="Arav Innovations Digital Marketing Strategy Overview"
                    fill
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                </motion.div>
              </AnimatedSection>
            </div>

            {/* SUPPORTING CONTENT (~55% width) */}
            <div className="lg:col-span-7 space-y-4 text-left">
              <AnimatedSection delay={0.12} className="space-y-2">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-[#1b2823] dark:text-[#ffffff] leading-tight">
                  Connecting Brand Authority With Intent-Driven Discovery
                </h2>
                <p className="text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4] font-medium leading-relaxed">
                  In today’s multi-channel B2B landscape, decision-makers evaluate your brand across search, AI platforms, and professional channels before making contact. We structure your presence so every touchpoint reinforces credibility.
                </p>
              </AnimatedSection>

              <AnimatedSection delay={0.16}>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <motion.div
                    whileHover={{ y: -2 }}
                    className="p-3 rounded-2xl bg-[#fefaf5] dark:bg-[#0a0a0a] border border-[#f7d7b0] dark:border-[#1a1a1a] hover:border-[#f15e1c]/40 space-y-1 transition-all duration-200 cursor-default group"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold font-mono text-[#f15e1c]">
                      <Search className="w-4 h-4" />
                      <span>SEARCH &amp; AI</span>
                    </div>
                    <p className="text-[11px] text-[#4a5c55] dark:text-[#d3eee4] font-medium leading-normal">
                      Structured entity data &amp; topical authority hubs.
                    </p>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -2 }}
                    className="p-3 rounded-2xl bg-[#fefaf5] dark:bg-[#0a0a0a] border border-[#f7d7b0] dark:border-[#1a1a1a] hover:border-[#2e936f]/40 space-y-1 transition-all duration-200 cursor-default group"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold font-mono text-[#2e936f]">
                      <Target className="w-4 h-4" />
                      <span>POSITIONING</span>
                    </div>
                    <p className="text-[11px] text-[#4a5c55] dark:text-[#d3eee4] font-medium leading-normal">
                      Clear messaging for core target audiences.
                    </p>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -2 }}
                    className="p-3 rounded-2xl bg-[#fefaf5] dark:bg-[#0a0a0a] border border-[#f7d7b0] dark:border-[#1a1a1a] hover:border-[#fab60a]/40 space-y-1 transition-all duration-200 cursor-default group"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold font-mono text-[#fab60a]">
                      <Megaphone className="w-4 h-4" />
                      <span>ACQUISITION</span>
                    </div>
                    <p className="text-[11px] text-[#4a5c55] dark:text-[#d3eee4] font-medium leading-normal">
                      High-intent search &amp; targeted campaigns.
                    </p>
                  </motion.div>
                </div>
              </AnimatedSection>
            </div>

          </div>
        </div>
      </section>

      {/* Laser Scan Line */}
      <SystemScanTransition />

      {/* =========================================================================
          SECTION 01 — POSITIONING (4 CORE CAPABILITIES)
          ========================================================================= */}
      <section id="positioning" className="relative py-3 sm:py-4 px-4 sm:px-6 lg:px-12 ">
        <div className="max-w-[1536px] mx-auto space-y-5 sm:space-y-6">
          
          <AnimatedSection>
            <div className="max-w-3xl space-y-3 text-left">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-[#1b2823] dark:text-[#ffffff]">
                Growth Starts With Being Found, Trusted and Chosen
              </h2>
              <p className="text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4] leading-relaxed font-normal">
                Digital growth requires more than generic traffic. Buyers research across search engines, professional platforms, websites, and AI discovery tools before engaging. We connect these channels into a coherent growth system focused on commercial metrics.
              </p>
            </div>
          </AnimatedSection>

          {/* Stepped Demand Funnel Flow */}
          <SteppedFlowDiagram
            items={positioningCapabilities.map((cap) => ({
              num: cap.num,
              title: cap.title,
              description: cap.description,
              icon: cap.icon,
            }))}
          />
        </div>
      </section>

      {/* Laser Scan Line */}
      <SystemScanTransition />

      {/* =========================================================================
          SECTION 02 — PROCESS & METHODOLOGY PIPELINE (01 to 06)
          ========================================================================= */}
      <section id="process" className="relative py-3 sm:py-4 px-4 sm:px-6 lg:px-12  bg-[#ffffff] dark:bg-[#16221d]">
        <div className="max-w-[1536px] mx-auto space-y-5 sm:space-y-6">
          
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-[#1b2823] dark:text-[#ffffff] leading-tight">
                Our 6-Phase Growth Framework
              </h2>
              <p className="text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4]">
                A disciplined methodology connecting initial research to continuous optimization and channel scaling.
              </p>
            </div>
          </AnimatedSection>

          {/* Interactive Scroll & Tab Highlight Sequence Container */}
          <AnimatedSection delay={0.08}>
            <div className="rounded-2xl sm:rounded-3xl bg-[#fefaf5] dark:bg-[#0a0a0a] border border-[#f7d7b0] dark:border-[#1a1a1a] shadow-lg p-3 sm:p-5 lg:p-6 space-y-4">
              
              {/* Desktop / Mobile Stage Numbers Progress Indicator */}
              <div className="grid grid-cols-2 xs:grid-cols-3 lg:grid-cols-6 gap-2 relative">
                {growthEngineStages.map((stg, idx) => {
                  const isSelected = activeStageIdx === idx;
                  return (
                    <button
                      key={stg.id}
                      type="button"
                      onClick={() => setActiveStageIdx(idx)}
                      className={cn(
                        "py-2.5 px-3 rounded-xl text-xs font-extrabold font-display transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 select-none relative z-10 border",
                        isSelected
                          ? "bg-[#f15e1c] text-white border-[#f15e1c] shadow-sm"
                          : "bg-white dark:bg-[#16221d] text-[#4a5c55] dark:text-[#d3eee4] border-[#f7d7b0] dark:border-[#1a1a1a] hover:border-[#f15e1c] hover:bg-[#f15e1c]/5"
                      )}
                    >
                      <span className={cn("font-mono text-[10px]", isSelected ? "text-white/80" : "text-[#f15e1c]")}>
                        {stg.stageNum}.
                      </span>
                      <span className="truncate">{stg.title}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Stage Display Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#16221d] border border-[#f7d7b0] dark:border-[#1a1a1a] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
                >
                  <div className="lg:col-span-7 space-y-3 text-left">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-[#f15e1c]/10 text-[#f15e1c]">
                        {activeStage.icon}
                      </div>
                      <span className="text-xs font-mono font-bold text-[#f15e1c] uppercase tracking-wider">
                        STAGE {activeStage.stageNum} &bull; {activeStage.title}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-extrabold font-display text-[#1b2823] dark:text-[#ffffff]">
                      {activeStage.subtitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4a5c55] dark:text-[#d3eee4] leading-relaxed">
                      {activeStage.description}
                    </p>
                  </div>

                  <div className="lg:col-span-5 space-y-2.5 text-left border-t lg:border-t-0 lg:border-l border-[#f7d7b0]/60 dark:border-[#1a1a1a] pt-4 lg:pt-0 lg:pl-6">
                    <span className="text-xs font-mono font-bold uppercase text-[#2e936f] block">
                      Stage Deliverables:
                    </span>
                    <div className="space-y-2">
                      {activeStage.deliverables.map((item, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 text-xs font-semibold text-[#1b2823] dark:text-[#ffffff] p-2.5 rounded-xl bg-[#fefaf5] dark:bg-[#0a0a0a] border border-[#f7d7b0] dark:border-[#1a1a1a]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#2e936f] shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Laser Scan Line */}
      <SystemScanTransition />

      {/* =========================================================================
          EDITORIAL VISUAL BREAK 2: CLOSED-LOOP PERFORMANCE
          ========================================================================= */}
      <section className="relative py-3 sm:py-4 px-4 sm:px-6 lg:px-12  bg-[#FFFDF9] dark:bg-[#16221d]">
        <div className="max-w-[1536px] mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
            
            {/* LEFT COLUMN (~55% width) */}
            <div className="lg:col-span-7 space-y-4 text-left order-2 lg:order-1">
              <AnimatedSection delay={0.08} className="space-y-2">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-[#1b2823] dark:text-[#ffffff] leading-tight">
                  Turning Buyer Engagement Into Qualified Pipeline
                </h2>
                <p className="text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4] font-medium leading-relaxed">
                  Driving site visits is meaningful only when it converts into qualified sales inquiries. Our growth setup connects initial interest to clear conversion points so every campaign delivers measurable commercial return.
                </p>
              </AnimatedSection>

              <AnimatedSection delay={0.12} className="space-y-2">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-[#fefaf5] dark:bg-[#0a0a0a] border border-[#f7d7b0] dark:border-[#1a1a1a]">
                  <CheckCircle2 className="w-4 h-4 text-[#2e936f] shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-[#1b2823] dark:text-[#ffffff]">
                    Optimized Landing Page Journeys &amp; Frictionless Forms
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-[#fefaf5] dark:bg-[#0a0a0a] border border-[#f7d7b0] dark:border-[#1a1a1a]">
                  <CheckCircle2 className="w-4 h-4 text-[#2e936f] shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-[#1b2823] dark:text-[#ffffff]">
                    First-Party Attribution &amp; Closed-Loop Analytics
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-[#fefaf5] dark:bg-[#0a0a0a] border border-[#f7d7b0] dark:border-[#1a1a1a]">
                  <CheckCircle2 className="w-4 h-4 text-[#2e936f] shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-[#1b2823] dark:text-[#ffffff]">
                    Continuous Iteration Based on Qualified Pipeline Signals
                  </span>
                </div>
              </AnimatedSection>
            </div>

            {/* RIGHT COLUMN: IMAGE 2 (~45% width) */}
            <div className="lg:col-span-5 w-full flex items-center justify-center order-1 lg:order-2">
              <AnimatedSection delay={0.12} className="w-full">
                <motion.div
                  whileHover={{ scale: 1.01, y: -2 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-full aspect-[16/9] rounded-2xl border border-[#f7d7b0] dark:border-[#1a1a1a] overflow-hidden bg-white dark:bg-[#1b2823] shadow-md hover:shadow-xl hover:border-[#f15e1c] transition-all duration-300 group"
                >
                  <Image
                    src="/images/digital-marketing-brand-journey.svg"
                    alt="Brand positioning, creative identity, campaign channels and commercial value journey"
                    fill
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                </motion.div>
              </AnimatedSection>
            </div>

          </div>
        </div>
      </section>

      {/* Laser Scan Line */}
      <SystemScanTransition />

      {/* =========================================================================
          SECTION 03 — CAPABILITIES (WHAT WE ACTUALLY DO)
          ========================================================================= */}
      <section id="what-we-do" className="relative py-3 sm:py-4 px-4 sm:px-6 lg:px-12 ">
        <div className="max-w-[1536px] mx-auto space-y-5 sm:space-y-6">
          
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-[#1b2823] dark:text-[#ffffff]">
                Digital Marketing Services Focused on Outcomes
              </h2>
              <p className="text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4]">
                Practical growth workstreams covering positioning, search, content, campaigns, and conversion.
              </p>
            </div>
          </AnimatedSection>

          {/* Horizontal Scroll / Drag Track for 8 Workstreams */}
          <HorizontalDragTrack
            items={whatWeDoServices.map((svc) => ({
              num: svc.num,
              title: svc.title,
              description: svc.description,
              icon: svc.icon,
            }))}
          />
        </div>
      </section>

      {/* Laser Scan Line */}
      <SystemScanTransition />

      {/* =========================================================================
          SECTION 04 — 2026 DIGITAL GROWTH FOCUS AREAS
          ========================================================================= */}
      <section id="2026-growth" className="relative py-3 sm:py-4 px-4 sm:px-6 lg:px-12  bg-[#ffffff] dark:bg-[#16221d]">
        <div className="max-w-[1536px] mx-auto space-y-5 sm:space-y-6">
          
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-[#1b2823] dark:text-[#ffffff]">
                Built for How Decision-Makers Research Now
              </h2>
              <p className="text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4]">
                Structured search visibility, authority building, and transparent attribution across key digital touchpoints.
              </p>
            </div>
          </AnimatedSection>

          <GrowthSignalRadar
            items={modernGrowthPillars.map((plr, idx) => ({
              num: `0${idx + 1}`,
              title: plr.title,
              description: plr.description,
              icon: plr.icon,
            }))}
          />
        </div>
      </section>

      {/* Laser Scan Line */}
      <SystemScanTransition />

      {/* =========================================================================
          SECTION 05 — APPLICABLE MARKETS (CLEAN BALANCED GRID)
          ========================================================================= */}
      <section id="markets" className="relative py-3 sm:py-4 px-4 sm:px-6 lg:px-12  bg-[#fefaf5] dark:bg-[#16221d]">
        <div className="max-w-[1536px] mx-auto space-y-5 sm:space-y-6">
          
          <AnimatedSection>
            <div className="max-w-3xl space-y-2.5 text-center sm:text-left mx-auto sm:mx-0">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-[#111111] dark:text-[#ffffff]">
                Tailored Around Your Market Dynamics
              </h2>
              <p className="text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4] leading-relaxed">
                Different industries follow distinct buying cycles and discovery channels. We adapt positioning and campaign tactics to your sector.
              </p>
            </div>
          </AnimatedSection>

          {/* Mobile View: Compact Vertically Stacked Industry Rows (matches reference) */}
          <div className="sm:hidden space-y-2.5">
            {applicableMarkets.map((mkt, idx) => {
              const isGreen = idx % 2 === 1;
              return (
                <motion.div
                  key={`m-${mkt.title}`}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileTap={{ scale: 0.99 }}
                  className="flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl bg-white dark:bg-[#1b2823] border border-[#f7d7b0]/80 dark:border-[#2e936f]/30 shadow-xs"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                        isGreen
                          ? "bg-[#2e936f]/10 text-[#2e936f]"
                          : "bg-[#f15e1c]/10 text-[#f15e1c]"
                      )}
                    >
                      {mkt.icon}
                    </span>
                    <span className="text-sm font-extrabold font-display text-[#16221d] dark:text-white truncate">
                      {mkt.title}
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#f15e1c] shrink-0" />
                </motion.div>
              );
            })}
          </div>

          {/* Desktop & Tablet View: 4-col Top / 3-col Bottom Animated Grid */}
          <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
            {applicableMarkets.map((mkt, idx) => {
              const isGreen = idx % 2 === 1;
              return (
                <motion.div
                  key={mkt.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.99 }}
                  className={cn(
                    "group relative rounded-2xl p-5 bg-white dark:bg-[#1b2823] border border-[#f7d7b0]/80 dark:border-[#2e936f]/30 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between gap-4",
                    isGreen ? "hover:border-[#2e936f]" : "hover:border-[#f15e1c]"
                  )}
                >
                  <div className="space-y-3">
                    <div
                      className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-110",
                        isGreen
                          ? "bg-[#2e936f]/10 text-[#2e936f]"
                          : "bg-[#f15e1c]/10 text-[#f15e1c]"
                      )}
                    >
                      {mkt.icon}
                    </div>
                    <h3 className="text-base font-extrabold font-display text-[#16221d] dark:text-white leading-snug">
                      {mkt.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4a5c55] dark:text-[#d3eee4] leading-relaxed">
                      {mkt.desc}
                    </p>
                  </div>
                  <div className="flex items-center">
                    <span
                      className={cn(
                        "inline-flex items-center justify-center w-8 h-8 rounded-full text-white transition-transform duration-200 group-hover:translate-x-1",
                        isGreen ? "bg-[#2e936f]" : "bg-[#f15e1c]"
                      )}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Laser Scan Line */}
      <SystemScanTransition />

      {/* =========================================================================
          SECTION 06 — WHAT WE MEASURE (PROOF & METRICS)
          ========================================================================= */}
      <section
        id="what-we-measure"
        className="relative overflow-hidden pt-5 sm:pt-6 pb-6 sm:pb-8 px-4 sm:px-6 lg:px-10  bg-[#FFFDF9] dark:bg-[#16221d]"
      >
        <div className="max-w-[980px] mx-auto relative z-10">
          {/* Header: Pill + Title + Subtitle */}
          <AnimatedSection>
            <div className="text-center max-w-xl mx-auto space-y-1.5 sm:space-y-2 mb-3 sm:mb-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDE8D2] border border-[#f7d7b0] text-[#1b2823] text-[11px] sm:text-xs font-bold shadow-xs">
                <BarChart3 className="w-3.5 h-3.5 text-[#f15e1c]" />
                <span>Commercial Metrics</span>
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-[32px] font-extrabold font-display tracking-tight text-[#111815] dark:text-[#ffffff] leading-tight">
                Transparent Performance Reporting
              </h2>
              <p className="text-xs sm:text-[13px] text-[#4a5c55] dark:text-[#d3eee4] max-w-lg mx-auto leading-snug">
                We measure growth against indicators directly connected to commercial capability and pipeline health.
              </p>
            </div>
          </AnimatedSection>

          {/* DESKTOP RADIAL ARC (lg+) */}
          <div className="hidden lg:block relative mx-auto w-full max-w-[780px] h-[360px]">
            {/* Radial Connector Lines & Inner Arc SVG */}
            <svg
              viewBox="0 0 780 360"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              {/* Outer & Inner Semi-Circle Arcs */}
              <motion.path
                d="M 215 352 A 175 175 0 0 1 565 352"
                fill="none"
                stroke="#f15e1c"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0.4 }}
                whileInView={{ pathLength: 1, opacity: 0.85 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
              />
              <path
                d="M 203 352 A 187 187 0 0 1 577 352"
                fill="none"
                stroke="#f7d7b0"
                strokeWidth="1.25"
                opacity="0.7"
              />
              {/* 8 Radial Connector Spoke Lines + Nodes */}
              {[
                { x1: 221, y1: 308, x2: 102, y2: 278 },
                { x1: 241, y1: 263, x2: 138, y2: 196 },
                { x1: 278, y1: 218, x2: 204, y2: 126 },
                { x1: 334, y1: 186, x2: 302, y2: 86 },
                { x1: 446, y1: 186, x2: 478, y2: 86 },
                { x1: 502, y1: 218, x2: 576, y2: 126 },
                { x1: 539, y1: 263, x2: 642, y2: 196 },
                { x1: 559, y1: 308, x2: 678, y2: 278 },
              ].map((line, i) => (
                <g key={i}>
                  <motion.line
                    x1={line.x1}
                    y1={line.y1}
                    x2={line.x2}
                    y2={line.y2}
                    stroke="#f15e1c"
                    strokeWidth="1.75"
                    strokeOpacity="0.75"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: 0.1 + i * 0.05 }}
                  />
                  <motion.circle
                    cx={line.x1}
                    cy={line.y1}
                    r="4.5"
                    fill="#f15e1c"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.35, delay: 0.15 + i * 0.05 }}
                  />
                </g>
              ))}
            </svg>

            {/* Central Commercial Telemetry Semi-Circle */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="absolute left-1/2 bottom-1 -translate-x-1/2 w-[260px] h-[165px] flex flex-col items-center justify-center text-center px-4"
            >
              <BarChart3 className="w-8 h-8 text-[#f15e1c] mb-1.5" />
              <div className="text-[21px] font-extrabold font-display tracking-tight text-[#111815] dark:text-white leading-tight">
                Commercial
                <br />
                Telemetry
              </div>
              <p className="mt-1 text-[11.5px] text-[#4a5c55] dark:text-[#d3eee4] max-w-[185px] leading-snug">
                Unified attribution across pipeline &amp; revenue.
              </p>
            </motion.div>

            {/* 8 Surrounding Circular Metric Cards */}
            {[
              { title: "Organic Search Visibility", icon: <Search className="w-5 h-5 text-[#f15e1c]" />, style: "left-[16px] top-[222px]" },
              { title: "Qualified Traffic Volume", icon: <Users2 className="w-5 h-5 text-[#2e936f]" />, style: "left-[54px] top-[134px]" },
              { title: "Engagement & Dwell Time", icon: <Layers className="w-5 h-5 text-[#f15e1c]" />, style: "left-[132px] top-[58px]" },
              { title: "Inbound Pipeline Opportunities", icon: <Target className="w-5 h-5 text-[#2e936f]" />, style: "left-[242px] top-[18px]" },
              { title: "Cost Per Acquisition (CAC)", icon: <TrendingUp className="w-5 h-5 text-[#f15e1c]" />, style: "right-[242px] top-[18px]" },
              { title: "Content Read-Through Rates", icon: <FileText className="w-5 h-5 text-[#2e936f]" />, style: "right-[132px] top-[58px]" },
              { title: "AI Search Citation Rate", icon: <Cpu className="w-5 h-5 text-[#f15e1c]" />, style: "right-[54px] top-[134px]" },
              { title: "Campaign Conversion Velocity", icon: <BarChart3 className="w-5 h-5 text-[#2e936f]" />, style: "right-[16px] top-[222px]" },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: 0.08 + i * 0.05, ease: "easeOut" }}
                whileHover={{ y: -3, boxShadow: "0 12px 24px -10px rgba(241,94,28,0.18)" }}
                className={cn(
                  "absolute w-[114px] h-[114px] rounded-full bg-white/95 dark:bg-[#1a2923] border border-[#f7d7b0] dark:border-[#2e936f]/30 shadow-[0_6px_18px_-10px_rgba(27,40,35,0.14)] flex flex-col items-center justify-center text-center px-2.5 transition-shadow",
                  card.style
                )}
              >
                <div className="mb-1 transition-transform duration-200">{card.icon}</div>
                <span className="text-[10.5px] font-bold text-[#111815] dark:text-white leading-tight">
                  {card.title}
                </span>
              </motion.div>
            ))}
          </div>

          {/* MOBILE & TABLET LAYOUT (< lg) */}
          <div className="lg:hidden flex flex-col items-center space-y-6">
            {/* Compact Centered Commercial Telemetry Circle */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="relative w-44 h-44 rounded-full bg-white/95 dark:bg-[#1a2923] border border-[#f15e1c]/45 shadow-[0_8px_24px_-10px_rgba(241,94,28,0.16)] flex flex-col items-center justify-center text-center px-4"
            >
              {/* Subtle outer ring & node dots */}
              <span className="absolute -inset-2 rounded-full border border-[#f7d7b0]/70 pointer-events-none" />
              <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#f15e1c]" />
              <span className="absolute top-1/2 -left-2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#f15e1c]" />
              <span className="absolute top-1/2 -right-2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#f15e1c]" />
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#2e936f]" />
              <BarChart3 className="w-7 h-7 text-[#f15e1c] mb-1" />
              <div className="text-[15px] font-extrabold font-display text-[#111815] dark:text-white leading-tight">
                Commercial Telemetry
              </div>
              <p className="mt-1 text-[10.5px] text-[#4a5c55] dark:text-[#d3eee4] leading-snug">
                Unified attribution across pipeline &amp; revenue.
              </p>
            </motion.div>

            {/* 2-Column Compact Metric Grid (8 Cards) */}
            <div className="grid grid-cols-2 gap-3 w-full max-w-md">
              {[
                { title: "Organic Search Visibility", icon: <Search className="w-5 h-5 text-[#f15e1c]" /> },
                { title: "Qualified Traffic Volume", icon: <Users2 className="w-5 h-5 text-[#2e936f]" /> },
                { title: "Engagement & Dwell Time", icon: <Layers className="w-5 h-5 text-[#f15e1c]" /> },
                { title: "Inbound Pipeline Opportunities", icon: <Target className="w-5 h-5 text-[#2e936f]" /> },
                { title: "Cost Per Acquisition (CAC)", icon: <TrendingUp className="w-5 h-5 text-[#f15e1c]" /> },
                { title: "Content Read-Through Rates", icon: <FileText className="w-5 h-5 text-[#2e936f]" /> },
                { title: "AI Search Citation Rate", icon: <Cpu className="w-5 h-5 text-[#f15e1c]" /> },
                { title: "Campaign Conversion Velocity", icon: <BarChart3 className="w-5 h-5 text-[#2e936f]" /> },
              ].map((card, i) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: i * 0.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="rounded-2xl bg-white/95 dark:bg-[#1a2923] border border-[#f7d7b0] dark:border-[#2e936f]/30 shadow-xs px-3 py-4 flex flex-col items-center justify-center text-center gap-2"
                >
                  {card.icon}
                  <span className="text-[12px] font-bold text-[#111815] dark:text-white leading-snug">
                    {card.title}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Decorative Wave (warm cream/orange to restrained green) */}
        <svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full h-14 sm:h-20 pointer-events-none opacity-80"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="commercialMetricsWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f7d7b0" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#FFFDF9" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#2e936f" stopOpacity="0.22" />
            </linearGradient>
          </defs>
          <path
            d="M0,45 C220,90 420,10 680,48 C960,85 1180,15 1440,50 L1440,90 L0,90 Z"
            fill="url(#commercialMetricsWave)"
          />
        </svg>
      </section>

      {/* Laser Scan Line */}
      <SystemScanTransition />

      {/* =========================================================================
          SECTION 07 — BLOGS & INSIGHTS
          ========================================================================= */}
      <section id="insights" className="relative py-3 sm:py-4 px-4 sm:px-6 lg:px-12 ">
        <div className="max-w-[1536px] mx-auto space-y-5">
          
          <AnimatedSection>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#f7d7b0] dark:border-[#1a1a1a] pb-4">
              <div className="space-y-2 text-left">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-[#1b2823] dark:text-[#ffffff]">
                  Digital Growth Insights
                </h2>
              </div>
              <Link
                href="/insights"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#f15e1c] hover:underline shrink-0 group"
              >
                <span>Explore All Insights</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </Link>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {displayPosts.map((post, idx) => (
              <AnimatedSection key={post.slug} delay={idx * 0.08} className="h-full">
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2 }}
                  className="h-full p-5 rounded-2xl bg-[#fefaf5] dark:bg-[#0a0a0a] border border-[#f7d7b0] dark:border-[#1a1a1a] shadow-xs hover:border-[#f15e1c] hover:shadow-lg transition-all duration-300 flex flex-col justify-between text-left space-y-4 group"
                >
                  <div className="space-y-3">
                    <div className="w-full mb-2 rounded-xl overflow-hidden border border-[#f7d7b0]/60">
                      <BlogCardImage post={post} aspectRatio="aspect-video" />
                    </div>
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold text-[#2e936f]">
                      <span className="uppercase tracking-wider">{post.category}</span>
                      <span>{post.publishedAt || post.dateFormatted}</span>
                    </div>
                    <h3 className="text-base font-extrabold font-display text-[#1b2823] dark:text-[#ffffff] group-hover:text-[#f15e1c] transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-xs text-[#4a5c55] dark:text-[#d3eee4] leading-relaxed line-clamp-3 font-medium">
                      {post.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#f7d7b0] dark:border-[#1a1a1a]">
                    <Link
                      href={`/insights/${post.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#f15e1c] group-hover:underline"
                    >
                      <span>Read Article</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Laser Scan Line */}
      <SystemScanTransition />

      {/* =========================================================================
          SECTION — ABOUT OUR CEO / LEADERSHIP PERSPECTIVE
          ========================================================================= */}
      <CEOLeadershipSection serviceContext="His perspective connects digital presence with measurable business growth." />

      {/* Laser Scan Line */}
      <SystemScanTransition />

      {/* =========================================================================
          SECTION 09 — FREQUENTLY ASKED QUESTIONS
          ========================================================================= */}
      <section id="faq" className="relative py-3 sm:py-4 px-4 sm:px-6 lg:px-12  bg-[#ffffff] dark:bg-[#16221d]">
        <div className="max-w-4xl mx-auto space-y-5 text-left">
          
          <AnimatedSection>
            <div className="text-center space-y-3">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-[#1b2823] dark:text-[#ffffff]">
                Frequently Asked Questions
              </h2>
            </div>
          </AnimatedSection>

          <div className="space-y-3">
            {faqItems.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <AnimatedSection key={idx} delay={idx * 0.04}>
                  <div className="rounded-2xl bg-[#fefaf5] dark:bg-[#0a0a0a] border border-[#f7d7b0] dark:border-[#1a1a1a] hover:border-[#f15e1c]/60 overflow-hidden transition-all shadow-xs">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full p-5 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer group select-none"
                    >
                      <span className="text-sm sm:text-base font-extrabold font-display text-[#1b2823] dark:text-[#ffffff] group-hover:text-[#f15e1c] transition-colors">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={cn(
                          "w-5 h-5 text-[#f15e1c] transition-transform duration-300 shrink-0",
                          isOpen && "rotate-180"
                        )}
                      />
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                          className="px-5 pb-5 text-xs sm:text-sm text-[#4a5c55] dark:text-[#d3eee4] leading-relaxed font-medium border-t border-[#f7d7b0]/40 dark:border-[#1a1a1a] pt-3"
                        >
                          {faq.answer}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Laser Scan Line */}
      <SystemScanTransition />

      {/* =========================================================================
          SECTION 10 — CONNECTED SERVICES ECOSYSTEM
          ========================================================================= */}
      <section className="relative py-3 sm:py-4 px-4 sm:px-6 lg:px-12 ">
        <div className="max-w-[1536px] mx-auto space-y-3 sm:space-y-4 text-left">
          
          <AnimatedSection>
            <div className="space-y-1.5">
              <span className="text-xs font-mono font-bold text-[#f15e1c] uppercase tracking-wider block">
                ARAV SERVICE ECOSYSTEM
              </span>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold font-display text-[#1b2823] dark:text-[#ffffff] tracking-tight">
                Connected Enterprise Services
              </h3>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {otherServices.map((item, idx) => (
              <AnimatedSection key={idx} delay={idx * 0.04}>
                <Link
                  href={item.href}
                  className="p-3.5 rounded-xl bg-[#fefaf5] dark:bg-[#0a0a0a] border border-[#f7d7b0] dark:border-[#1a1a1a] hover:border-[#f15e1c] hover:shadow-sm transition-all flex items-center justify-between group cursor-pointer min-h-[56px]"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-white dark:bg-[#16221d] border border-[#f7d7b0] dark:border-[#1a1a1a] group-hover:scale-105 transition-all shrink-0">
                      {item.icon}
                    </div>
                    <span className="text-xs sm:text-sm font-bold font-display text-[#1b2823] dark:text-[#ffffff] group-hover:text-[#f15e1c] transition-colors leading-snug">
                      {item.title}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#f15e1c] group-hover:translate-x-1 transition-transform shrink-0 ml-2" />
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Laser Scan Line */}
      <SystemScanTransition />

      {/* =========================================================================
          FINAL CALL TO ACTION
          ========================================================================= */}
      <section id="contact" className="relative py-6 sm:py-8 px-4 sm:px-6 lg:px-12">
        <AnimatedSection>
          <div className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-br from-[#f15e1c] via-[#e55215] to-[#d8480d] text-white p-8 sm:p-14 border-2 border-[#fab60a] shadow-2xl space-y-6 text-center relative overflow-hidden">
            <div className="relative z-10 max-w-3xl mx-auto space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 border border-white/40 text-xs font-mono font-bold text-white">
                <Sparkles className="w-3.5 h-3.5 text-[#ffec69]" />
                <span>BUILD A STRONGER DIGITAL GROWTH ENGINE</span>
              </div>

              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight text-white leading-tight">
                Turn Your Digital Presence Into a Growth System
              </h2>

              <p className="text-xs sm:text-sm font-medium text-white/90 leading-relaxed max-w-2xl mx-auto">
                Discuss your business goals, target buyer profiles, and growth targets with our strategy team. We will construct a tailored digital growth roadmap for your brand.
              </p>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link href="/contact">
                <MagneticButton>
                  <Button3D
                    variant="primary"
                    size="md"
                    rightIcon={<ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1.5" />}
                    className="w-full sm:w-auto justify-center bg-white text-[#f15e1c] hover:bg-[#f7d7b0] hover:-translate-y-0.5 transition-all duration-300"
                  >
                    Build Growth Strategy
                  </Button3D>
                </MagneticButton>
              </Link>

              <Link href="/services">
                <MagneticButton>
                  <Button3D variant="outline" size="md" className="w-full sm:w-auto justify-center text-white border-white/60 hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-300">
                    Explore Services
                  </Button3D>
                </MagneticButton>
              </Link>
            </div>

            <div className="relative z-10 pt-4 border-t border-white/20 flex flex-wrap items-center justify-center gap-4 text-xs text-white/90 font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#ffec69]" /> 100% Client Ownership of Brand Assets
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#ffec69]" /> First-Party Performance Tracking
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#ffec69]" /> Strategy Teams in Gurgaon &amp; Dubai
              </span>
            </div>
          </div>
        </AnimatedSection>
      </section>

    </div>
  );
}

export default DigitalMarketingInteractivePage;
