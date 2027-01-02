"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useInView,
} from "framer-motion";
import { CEOLeadershipSection } from "@/components/services/CEOLeadershipSection";
import {
  ConnectedHubSection,
  HorizontalDragTrack,
  NumberedEditorialList,
} from "@/components/services/ExpertiseLayouts";
import {
  ComplianceFrameworkMatrix,
  GovernanceShieldOrbit,
} from "@/components/services/ExpertiseVisualDiagrams";
import { BlogCardImage } from "@/components/insights/BlogCardImage";
import {
  ShieldCheck,
  Lock,
  FileText,
  ArrowRight,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  Globe2,
  Check,
  Activity,
  Eye,
  FileCheck,
  RefreshCw,
  AlertTriangle,
  Users,
  Layers,
  ChevronDown,
  ChevronRight,
  ArrowUpRight,
  Terminal,
  Shield,
  Compass,
  TrendingUp,
  Code2,
  BarChart3,
  Users2,
  Search,
  Cpu,
} from "lucide-react";
import { Service } from "@/data/services";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { BlogPost } from "@/data/insights";
import { wordpressPostsData } from "@/data/wordpress-posts";
import { Button3D } from "@/components/ui/button-3d";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { cn } from "@/lib/utils";

interface RiskGovPageProps {
  service: Service;
  relatedPosts?: BlogPost[];
}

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

function SystemScanTransition() {
  return null;
}

function AnimatedDotGrid() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-10 dark:opacity-15 select-none">
      <svg className="w-full h-full" width="100%" height="100%">
        <pattern
          id="riskgov-control-matrix-pattern"
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1" fill="#2e936f" opacity="0.6" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#riskgov-control-matrix-pattern)" />
      </svg>
    </div>
  );
}

const keywordTags = [
  "Risk Management",
  "Compliance",
  "Governance",
  "Privacy",
  "Cybersecurity",
  "AI Governance",
];

const governanceCapabilities = [
  {
    num: "01",
    title: "IT & Cybersecurity Governance",
    description:
      "Structured governance frameworks connecting executive leadership priorities with operational security controls.",
    icon: <ShieldCheck className="w-5 h-5 text-[#2e936f]" />,
  },
  {
    num: "02",
    title: "Regulatory Compliance & Audit Readiness",
    description:
      "Compliance alignment, gap analysis, policy mapping, and audit preparation for international and local standards.",
    icon: <FileCheck className="w-5 h-5 text-[#f15e1c]" />,
  },
  {
    num: "03",
    title: "Data Protection & DPDP Compliance",
    description:
      "Privacy impact assessments, consent architecture, data inventory registers, and privacy mandate controls.",
    icon: <Lock className="w-5 h-5 text-[#fab60a]" />,
  },
  {
    num: "04",
    title: "Third-Party & Vendor Risk Management",
    description:
      "Vendor risk assessments, contract security clauses, third-party audits, and continuous risk monitoring.",
    icon: <Users className="w-5 h-5 text-[#2e936f]" />,
  },
];

const uncertaintyToControlFlow = [
  {
    id: "STAGE-01",
    num: "01",
    title: "IDENTIFY",
    subtitle: "Threat Mapping & Regulatory Obligations",
    desc: "Catalog business assets, third-party exposures, technological dependencies, and regulatory obligations.",
    deliverables: ["Asset Threat Register", "Regulatory Obligation Mapping", "Dependency Risk Inventory"],
  },
  {
    id: "STAGE-02",
    num: "02",
    title: "ASSESS",
    subtitle: "Severity Scoring & Risk Exposure",
    desc: "Evaluate threat likelihood, business impact severity, control vulnerabilities, and inherent risk ratings.",
    deliverables: ["Risk Severity Matrix", "Quantitative Exposure Ratings", "Gap Analysis Report"],
  },
  {
    id: "STAGE-03",
    num: "03",
    title: "PRIORITIZE",
    subtitle: "Executive Action Blueprint",
    desc: "Compare risk scores against leadership risk appetite to determine critical remediation focus areas.",
    deliverables: ["Executive Action Plan", "Risk Appetite Threshold Map", "Remediation Roadmap"],
  },
  {
    id: "STAGE-04",
    num: "04",
    title: "CONTROL",
    subtitle: "Safeguard Implementation",
    desc: "Design and implement preventive, detective, and corrective controls with clear operational ownership.",
    deliverables: ["Control Architecture Guide", "RACI Ownership Matrix", "Policy Standard Operating Procedures"],
  },
  {
    id: "STAGE-05",
    num: "05",
    title: "VERIFY",
    subtitle: "Operational Effectiveness Testing",
    desc: "Review control execution, test operational effectiveness, and gather continuous compliance evidence.",
    deliverables: ["Control Effectiveness Audits", "Evidence Gathering Pipeline", "Compliance Testing Log"],
  },
  {
    id: "STAGE-06",
    num: "06",
    title: "REPORT",
    subtitle: "Executive Governance Visibility",
    desc: "Provide clear risk visibility to board members, auditors, regulators, and internal stakeholders.",
    deliverables: ["Board Governance Dashboard", "Audit-Ready Evidence Binder", "Regulatory Compliance Certificate"],
  },
];

const whatWeDoServices = [
  {
    num: "01",
    title: "IT Governance Frameworks",
    description:
      "Design governance structures aligned with COBIT, ISO 27001, and NIST to ensure technology investments match business strategy.",
    icon: <Shield className="w-5 h-5 text-[#2e936f]" />,
  },
  {
    num: "02",
    title: "Regulatory Compliance",
    description:
      "Compliance readiness, gap remediation, and documentation for ISO 27001, SOC 2, HIPAA, and industry-specific regulations.",
    icon: <FileCheck className="w-5 h-5 text-[#f15e1c]" />,
  },
  {
    num: "03",
    title: "Third-Party Risk Management",
    description:
      "Assess third-party vendors, suppliers, and cloud partners to prevent supply chain security vulnerabilities.",
    icon: <Users className="w-5 h-5 text-[#fab60a]" />,
  },
  {
    num: "04",
    title: "AI Governance & Policy",
    description:
      "Establish policies, safety guardrails, and risk assessments for internal AI adoption and algorithmic accountability.",
    icon: <Cpu className="w-5 h-5 text-[#2e936f]" />,
  },
  {
    num: "05",
    title: "Data Protection & DPDP",
    description:
      "Implement requirements for the Digital Personal Data Protection (DPDP) Act, GDPR, and data governance frameworks.",
    icon: <Lock className="w-5 h-5 text-[#f15e1c]" />,
  },
  {
    num: "06",
    title: "Policy Architecture",
    description:
      "Draft, consolidate, and maintain clear operational policies, procedures, and security guidelines across the organization.",
    icon: <FileText className="w-5 h-5 text-[#fab60a]" />,
  },
  {
    num: "07",
    title: "Incident Preparedness",
    description:
      "Build incident response plans, business continuity procedures, and disaster recovery strategies tested through tabletop exercises.",
    icon: <AlertTriangle className="w-5 h-5 text-[#f15e1c]" />,
  },
  {
    num: "08",
    title: "Continuous Control Monitoring",
    description:
      "Set up continuous compliance telemetry, automated control checks, and regular internal audits.",
    icon: <Activity className="w-5 h-5 text-[#2e936f]" />,
  },
];

const supportedFrameworks = [
  { name: "ISO / IEC 27001", category: "Information Security Management", desc: "Global benchmark for information security management systems (ISMS)." },
  { name: "DPDP Act 2023", category: "Data Protection Mandate", desc: "Indian data principal privacy protection and compliance framework." },
  { name: "NIST Cybersecurity Framework", category: "Security Architecture", desc: "Identify, Protect, Detect, Respond, and Recover control guidance." },
  { name: "SOC 2 Type II", category: "Trust Services Criteria", desc: "Security, availability, processing integrity, confidentiality, and privacy." },
  { name: "COBIT / ITIL Governance", category: "IT Management", desc: "Aligning IT operational delivery with business risk and value objectives." },
  { name: "EU AI Act Guardrails", category: "AI Regulatory Compliance", desc: "Risk categorization and transparency standards for artificial intelligence." },
];

const applicableMarkets = [
  { title: "Financial & Banking Services", desc: "Strict regulatory compliance, privacy mandates, and transactional security governance.", icon: <Lock className="w-4 h-4 text-[#2e936f]" /> },
  { title: "Healthcare & Life Sciences", desc: "Patient data protection, regulatory privacy compliance, and system integrity.", icon: <ShieldCheck className="w-4 h-4 text-[#f15e1c]" /> },
  { title: "Technology & Cloud SaaS", desc: "SOC 2 audit readiness, ISO certification, and third-party vendor risk control.", icon: <Terminal className="w-4 h-4 text-[#fab60a]" /> },
  { title: "Enterprise & Manufacturing", desc: "Supply chain risk management, IT operational governance, and infrastructure security.", icon: <Layers className="w-4 h-4 text-[#2e936f]" /> },
];

const whatWeMeasureList = [
  { title: "Regulatory Compliance Coverage", desc: "Percentage of mandatory regulatory and policy controls fully verified.", icon: <FileCheck className="w-5 h-5 text-[#2e936f]" /> },
  { title: "Risk Exposure Index", desc: "Quantitative reduction in high and critical unmitigated risk items.", icon: <AlertTriangle className="w-5 h-5 text-[#f15e1c]" /> },
  { title: "Third-Party Risk Status", desc: "Percentage of active vendors evaluated and verified against security baselines.", icon: <Users className="w-5 h-5 text-[#fab60a]" /> },
  { title: "Policy Compliance Rate", desc: "Employee policy acknowledgment and operational procedure adherence.", icon: <FileText className="w-5 h-5 text-[#2e936f]" /> },
  { title: "Audit Readiness Velocity", desc: "Time required to produce verified evidence binders for external audits.", icon: <Activity className="w-5 h-5 text-[#f15e1c]" /> },
  { title: "Incident Response Time", desc: "Mean time to detect (MTTD) and mean time to respond (MTTR) to security events.", icon: <RefreshCw className="w-5 h-5 text-[#fab60a]" /> },
];

const faqList = [
  {
    q: "What is included in Risk, Compliance & Governance services?",
    a: "Our practice covers IT governance framework design, regulatory compliance readiness (ISO 27001, SOC 2, DPDP Act), third-party vendor risk management, AI governance policies, data protection architecture, and continuous control monitoring.",
  },
  {
    q: "How do you assist with the India DPDP Act 2023 compliance?",
    a: "We conduct data discovery assessments, define data principal rights handling, structure consent mechanisms, update privacy policies, and implement required technical and organizational safeguards.",
  },
  {
    q: "Can you help our company prepare for an ISO 27001 or SOC 2 audit?",
    a: "Yes. We perform gap assessments, design missing controls, draft operational policies, train staff, build audit-ready evidence binders, and guide your team through the formal audit process.",
  },
  {
    q: "How do you evaluate third-party vendor risk?",
    a: "We establish vendor risk evaluation frameworks, review supplier security posture, analyze contract safeguards, and track ongoing vendor compliance to protect your supply chain.",
  },
  {
    q: "What is AI Governance and why is it needed?",
    a: "AI Governance sets policies, risk categories, data privacy boundaries, and human oversight controls for AI adoption. It ensures your organization uses AI safely while complying with emerging regulations.",
  },
];

const internalServices = [
  { name: "IT Strategy & Implementation", href: "/services/it-strategy-implementation", icon: <Compass className="w-4 h-4 text-[#f15e1c]" /> },
  { name: "Digital Marketing & Brand", href: "/services/digital-marketing-brand-development", icon: <TrendingUp className="w-4 h-4 text-[#2e936f]" /> },
  { name: "Web & Application Development", href: "/services/web-app-development", icon: <Code2 className="w-4 h-4 text-[#2e936f]" /> },
  { name: "Audit & Improvement", href: "/services/audit-improvement", icon: <BarChart3 className="w-4 h-4 text-[#f15e1c]" /> },
  { name: "Training & Staff Augmentation", href: "/services/training-staff-augmentation", icon: <Users2 className="w-4 h-4 text-[#fab60a]" /> },
  { name: "SEO Services", href: "/services/seo-services", icon: <Search className="w-4 h-4 text-[#2e936f]" /> },
  { name: "AI Portfolio", href: "/services/ai-portfolio", icon: <Cpu className="w-4 h-4 text-[#f15e1c]" /> },
];

export function RiskGovInteractivePage({ service, relatedPosts }: RiskGovPageProps) {
  const { tPhrase } = useI18n();
  const [activeStageIdx, setActiveStageIdx] = React.useState<number>(0);
  const [openFaqIdx, setOpenFaqIdx] = React.useState<number | null>(0);

  const displayPosts = React.useMemo(() => {
    if (relatedPosts && relatedPosts.length > 0) {
      return relatedPosts.slice(0, 3);
    }
    return wordpressPostsData.slice(0, 3);
  }, [relatedPosts]);

  const activeStage = uncertaintyToControlFlow[activeStageIdx];

  return (
    <div className="min-h-screen bg-[#FFFDF9] dark:bg-[#16221d] text-[#3A2E27] dark:text-[#FAF5EE] transition-colors duration-300 overflow-x-hidden selection:bg-[#2e936f]/20 selection:text-[#2e936f] relative">
      
      <AnimatedDotGrid />

      {/* 1. HERO */}
      <section className="relative pt-6 sm:pt-8 lg:pt-8 pb-4 sm:pb-6 lg:pb-8 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 bg-[#FFFDF9] dark:bg-[#16221d]  overflow-hidden select-none flex flex-col justify-start">
        
        <div className="absolute inset-0 pointer-events-none hidden lg:block select-none overflow-hidden">
          <Image
            src="/images/risk-compliance-hero-bg.webp"
            alt="Risk, Compliance & Governance Strategy"
            fill
            priority
            className="object-contain object-right-bottom opacity-95 dark:opacity-90 transition-opacity duration-500"
            sizes="(min-width: 1024px) 100vw, 1px"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FFFDF9] via-[#FFFDF9]/80 via-45% to-transparent dark:from-[#16221d] dark:via-[#16221d]/80 dark:via-45% dark:to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFFDF9]/15 via-transparent to-[#FFFDF9]/15 dark:from-[#16221d]/15 dark:via-transparent dark:to-[#16221d]/15 pointer-events-none" />
        </div>

        <AnimatedDotGrid />

        <div className="max-w-[1536px] mx-auto w-full space-y-4 sm:space-y-6 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
            
            <div className="lg:col-span-7 xl:col-span-6 space-y-4 sm:space-y-5 text-left max-w-2xl">
              
              <AnimatedSection delay={0.05} className="space-y-2">
                <Breadcrumb
                  items={[
                    { label: tPhrase("SERVICES"), href: "/services" },
                    { label: service.title },
                  ]}
                />
              </AnimatedSection>

              <AnimatedSection delay={0.1} className="space-y-2">
                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight leading-[1.15] text-[#1b2823] dark:text-[#ffffff]">
                  {service.title}
                </h1>
              </AnimatedSection>

              <AnimatedSection delay={0.12} className="w-full lg:hidden my-2">
                <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl border border-[#f7d7b0] dark:border-[#1a1a1a] bg-white dark:bg-[#0a0a0a] overflow-hidden shadow-lg">
                  <Image
                    src="/images/risk-compliance-mobile-hero.png"
                    alt="Risk, Compliance and Governance Strategy"
                    fill
                    priority
                    className="object-contain object-center"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.14} className="space-y-2">
                <p className="text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4] font-medium leading-relaxed max-w-2xl">
                  Protect your operations, meet regulatory requirements, and establish accountability. We build pragmatic governance structures, cybersecurity risk frameworks, and audit-ready privacy systems.
                </p>
              </AnimatedSection>

              <AnimatedSection delay={0.16} className="pt-1 flex flex-wrap items-center gap-3">
                <Link href="/contact">
                  <MagneticButton>
                    <Button3D
                      variant="primary"
                      size="md"
                      rightIcon={<ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1.5" />}
                      className="shadow-md shadow-[#2e936f]/20 bg-[#2e936f] hover:bg-[#2e936f]/90 hover:-translate-y-0.5 transition-all duration-300"
                    >
                      Build Governance Framework
                    </Button3D>
                  </MagneticButton>
                </Link>

                <a
                  href="https://omnigrc.co/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block"
                  aria-label="Explore OMNiGRC platform"
                >
                  <MagneticButton>
                    <Button3D
                      variant="primary"
                      size="md"
                      rightIcon={<ExternalLink className="w-4 h-4 ml-1" />}
                      className="shadow-md shadow-[#f15e1c]/20 bg-[#f15e1c] hover:bg-[#d8480d] text-white hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                    >
                      Explore OMNiGRC
                    </Button3D>
                  </MagneticButton>
                </a>

                <Link href="#capabilities">
                  <MagneticButton>
                    <Button3D variant="outline" size="md" className="hover:-translate-y-0.5 transition-all duration-300">
                      Explore Capabilities
                    </Button3D>
                  </MagneticButton>
                </Link>
              </AnimatedSection>

              <AnimatedSection delay={0.18} className="pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  {keywordTags.map((tag, i) => (
                    <motion.span
                      key={i}
                      whileHover={{ scale: 1.04, y: -1 }}
                      transition={{ duration: 0.2 }}
                      className="px-3 py-1 rounded-lg bg-[#fefaf5]/90 dark:bg-[#0a0a0a]/90 border border-[#f7d7b0] dark:border-[#1a1a1a] text-xs font-mono font-bold text-[#7A6A5F] dark:text-[#B8ACA0] hover:text-[#2e936f] hover:border-[#2e936f]/40 transition-all duration-200 cursor-default"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </AnimatedSection>
            </div>

            <div className="hidden lg:block lg:col-span-5 xl:col-span-6 h-full min-h-[260px]" />
          </div>
        </div>
      </section>

      <SystemScanTransition />

      {/* 2. VISUAL BREAK 1 */}
      <section className="relative py-3 sm:py-5 px-4 sm:px-6 lg:px-12  bg-[#ffffff] dark:bg-[#16221d]">
        <div className="max-w-[1536px] mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
            
            <div className="lg:col-span-5 w-full flex items-center justify-center">
              <AnimatedSection delay={0.08} className="w-full">
                <motion.div
                  whileHover={{ scale: 1.01, y: -2 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-full aspect-[16/9] rounded-2xl border border-[#f7d7b0] dark:border-[#1a1a1a] overflow-hidden bg-white dark:bg-[#1b2823] shadow-md hover:shadow-xl hover:border-[#2e936f]/50 transition-all duration-300 group"
                >
                  <Image
                    src="/images/risk-gov-primary.webp"
                    alt="Arav Innovations Governance Framework"
                    fill
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </motion.div>
              </AnimatedSection>
            </div>

            <div className="lg:col-span-7 space-y-4 text-left">
              <AnimatedSection delay={0.12} className="space-y-2">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-[#1b2823] dark:text-[#ffffff] leading-tight">
                  Turning Regulatory Requirements Into Operational Confidence
                </h2>
                <p className="text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4] font-medium leading-relaxed">
                  Governance is not about generating static documentation. We design controls, operational policies, and audit evidence pipelines that give executive leadership clear visibility and peace of mind.
                </p>
              </AnimatedSection>

              <AnimatedSection delay={0.16}>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <motion.div
                    whileHover={{ y: -2 }}
                    className="p-3 rounded-2xl bg-[#fefaf5] dark:bg-[#0a0a0a] border border-[#f7d7b0] dark:border-[#1a1a1a] hover:border-[#2e936f]/40 space-y-1 transition-all duration-200 cursor-default group"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold font-mono text-[#2e936f]">
                      <ShieldCheck className="w-4 h-4" />
                      <span>GOVERNANCE</span>
                    </div>
                    <p className="text-[11px] text-[#4a5c55] dark:text-[#d3eee4] font-medium leading-normal">
                      Clear policy frameworks &amp; RACI accountability.
                    </p>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -2 }}
                    className="p-3 rounded-2xl bg-[#fefaf5] dark:bg-[#0a0a0a] border border-[#f7d7b0] dark:border-[#1a1a1a] hover:border-[#f15e1c]/40 space-y-1 transition-all duration-200 cursor-default group"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold font-mono text-[#f15e1c]">
                      <FileCheck className="w-4 h-4" />
                      <span>COMPLIANCE</span>
                    </div>
                    <p className="text-[11px] text-[#4a5c55] dark:text-[#d3eee4] font-medium leading-normal">
                      ISO 27001, SOC 2 &amp; DPDP Act audit readiness.
                    </p>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -2 }}
                    className="p-3 rounded-2xl bg-[#fefaf5] dark:bg-[#0a0a0a] border border-[#f7d7b0] dark:border-[#1a1a1a] hover:border-[#fab60a]/40 space-y-1 transition-all duration-200 cursor-default group"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold font-mono text-[#fab60a]">
                      <Users className="w-4 h-4" />
                      <span>VENDOR RISK</span>
                    </div>
                    <p className="text-[11px] text-[#4a5c55] dark:text-[#d3eee4] font-medium leading-normal">
                      Third-party supplier security evaluation.
                    </p>
                  </motion.div>
                </div>
              </AnimatedSection>
            </div>

          </div>
        </div>
      </section>

      <SystemScanTransition />

      {/* 3. CAPABILITIES */}
      <section id="capabilities" className="relative py-3 sm:py-5 px-4 sm:px-6 lg:px-12 ">
        <div className="max-w-[1536px] mx-auto space-y-8 sm:space-y-10">
          
          <AnimatedSection>
            <div className="max-w-3xl space-y-3 text-left">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-[#1b2823] dark:text-[#ffffff]">
                Core Governance &amp; Compliance Areas
              </h2>
              <p className="text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4] leading-relaxed font-normal">
                Pragmatic risk management, cybersecurity governance, data privacy controls, and vendor oversight tailored to your operational environment.
              </p>
            </div>
          </AnimatedSection>

          <GovernanceShieldOrbit
            items={governanceCapabilities.map((cap) => ({
              num: cap.num,
              title: cap.title,
              description: cap.description,
              icon: cap.icon,
            }))}
          />

          {/* OMNiGRC Platform Showcase Banner */}
          <AnimatedSection delay={0.2}>
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#ffffff] via-[#fefaf5] to-[#f7d7b0]/40 dark:from-[#0a0a0a] dark:via-[#121212] dark:to-[#1a1a1a] border-2 border-[#2e936f]/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
              <div className="space-y-2 text-left max-w-2xl relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2e936f]/10 border border-[#2e936f]/30 text-xs font-mono font-bold text-[#2e936f]">
                  <ShieldCheck className="w-4 h-4 text-[#2e936f]" />
                  <span>FLAGSHIP ENTERPRISE GRC PLATFORM</span>
                </div>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold font-display text-[#1b2823] dark:text-[#ffffff] tracking-tight">
                  Accelerate Compliance with OMNiGRC
                </h3>
                <p className="text-xs sm:text-sm text-[#4a5c55] dark:text-[#d3eee4] leading-relaxed">
                  A unified SaaS platform for continuous governance, automated compliance audits (DPDP, SOC-2, ISO 27001, GDPR), and real-time enterprise risk monitoring. Engineered to cut compliance audit preparation time by up to 70%.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 relative z-10 w-full sm:w-auto">
                <a
                  href="https://omnigrc.co/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                  aria-label="Explore OMNiGRC on omnigrc.co"
                >
                  <Button3D
                    variant="primary"
                    size="md"
                    rightIcon={<ExternalLink className="w-4 h-4 ml-1" />}
                    className="w-full sm:w-auto shadow-md bg-[#2e936f] hover:bg-[#2e936f]/90 text-white cursor-pointer"
                  >
                    Explore OMNiGRC (omnigrc.co)
                  </Button3D>
                </a>
                <Link href="/products/omnigrc" className="w-full sm:w-auto">
                  <Button3D variant="outline" size="md" className="w-full sm:w-auto">
                    View Product Details
                  </Button3D>
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <SystemScanTransition />

      {/* 4. GOVERNANCE PIPELINE */}
      <section id="process" className="relative py-3 sm:py-5 lg:py-20 px-4 sm:px-6 lg:px-12  bg-[#ffffff] dark:bg-[#16221d]">
        <div className="max-w-[1536px] mx-auto space-y-8 sm:space-y-10">
          
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-[#1b2823] dark:text-[#ffffff] leading-tight">
                6-Stage Risk &amp; Governance Framework
              </h2>
              <p className="text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4]">
                A disciplined lifecycle connecting threat identification to risk assessment, control design, evidence gathering, and board reporting.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.08}>
            <div className="rounded-2xl sm:rounded-3xl bg-[#fefaf5] dark:bg-[#0a0a0a] border border-[#f7d7b0] dark:border-[#1a1a1a] shadow-lg p-4 sm:p-6 lg:p-8 space-y-6">
              
              <div className="grid grid-cols-2 xs:grid-cols-3 lg:grid-cols-6 gap-2 relative">
                {uncertaintyToControlFlow.map((stg, idx) => {
                  const isSelected = activeStageIdx === idx;
                  return (
                    <button
                      key={stg.id}
                      type="button"
                      onClick={() => setActiveStageIdx(idx)}
                      className={cn(
                        "py-2.5 px-3 rounded-xl text-xs font-extrabold font-display transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 select-none relative z-10 border",
                        isSelected
                          ? "bg-[#2e936f] text-white border-[#2e936f] shadow-sm"
                          : "bg-white dark:bg-[#16221d] text-[#4a5c55] dark:text-[#d3eee4] border-[#f7d7b0] dark:border-[#1a1a1a] hover:border-[#2e936f] hover:bg-[#2e936f]/5"
                      )}
                    >
                      <span className={cn("font-mono text-[10px]", isSelected ? "text-white/80" : "text-[#2e936f]")}>
                        {stg.num}.
                      </span>
                      <span className="truncate">{stg.title}</span>
                    </button>
                  );
                })}
              </div>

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
                    <span className="text-xs font-mono font-bold text-[#2e936f] uppercase tracking-wider block">
                      STAGE {activeStage.num} &bull; {activeStage.title}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold font-display text-[#1b2823] dark:text-[#ffffff]">
                      {activeStage.subtitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4a5c55] dark:text-[#d3eee4] leading-relaxed">
                      {activeStage.desc}
                    </p>
                  </div>

                  <div className="lg:col-span-5 space-y-2.5 text-left border-t lg:border-t-0 lg:border-l border-[#f7d7b0]/60 dark:border-[#1a1a1a] pt-4 lg:pt-0 lg:pl-6">
                    <span className="text-xs font-mono font-bold uppercase text-[#2e936f] block">
                      Core Deliverables:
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

      <SystemScanTransition />

      {/* 5. SERVICE ITEMS */}
      <section id="what-we-do" className="relative py-3 sm:py-5 px-4 sm:px-6 lg:px-12 ">
        <div className="max-w-[1536px] mx-auto space-y-8 sm:space-y-10">
          
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-[#1b2823] dark:text-[#ffffff]">
                Governance &amp; Compliance Services
              </h2>
              <p className="text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4]">
                Structured advisory and implementation workstreams covering frameworks, privacy, vendors, and policies.
              </p>
            </div>
          </AnimatedSection>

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

      <SystemScanTransition />

      {/* 6. SUPPORTED FRAMEWORKS */}
      <section id="frameworks" className="relative py-3 sm:py-5 px-4 sm:px-6 lg:px-12  bg-[#ffffff] dark:bg-[#16221d]">
        <div className="max-w-[1536px] mx-auto space-y-8 sm:space-y-10">
          
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-[#1b2823] dark:text-[#ffffff]">
                Supported Regulatory &amp; Governance Standards
              </h2>
              <p className="text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4]">
                We align controls with recognized international frameworks and regional legal mandates.
              </p>
            </div>
          </AnimatedSection>

          <ComplianceFrameworkMatrix
            items={supportedFrameworks.map((fw, idx) => ({
              num: `0${idx + 1}`,
              title: fw.name,
              badge: fw.category,
              description: fw.desc,
            }))}
          />
        </div>
      </section>

      <SystemScanTransition />

      {/* 7. APPLICABLE MARKETS */}
      <section id="markets" className="relative py-3 sm:py-5 px-4 sm:px-6 lg:px-12 ">
        <div className="max-w-[1536px] mx-auto space-y-8">
          
          <AnimatedSection>
            <div className="max-w-3xl space-y-3 text-left">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-[#1b2823] dark:text-[#ffffff]">
                Targeted Sector Solutions
              </h2>
              <p className="text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4] leading-relaxed">
                Tailored governance architectures addressing sector-specific regulatory environments:
              </p>
            </div>
          </AnimatedSection>

          <NumberedEditorialList
            items={applicableMarkets.map((mkt, idx) => ({
              num: `0${idx + 1}`,
              title: mkt.title,
              description: mkt.desc,
              icon: mkt.icon,
            }))}
          />
        </div>
      </section>

      <SystemScanTransition />

      {/* 8. WHAT WE MEASURE — GOVERNANCE METRICS */}
      <section
        id="what-we-measure"
        className="relative overflow-hidden py-8 sm:py-10 px-4 sm:px-6 lg:px-10 bg-[#FFFDF9] dark:bg-[#16221d]"
      >
        <div className="max-w-[1080px] mx-auto relative z-10">
          {/* Header */}
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto space-y-2 mb-6 sm:mb-8">
              <div className="inline-flex items-center gap-3 text-[11px] font-mono font-bold tracking-[0.2em] uppercase text-[#f15e1c]">
                <span className="w-8 sm:w-12 h-px bg-[#f15e1c]/45" />
                <span>GOVERNANCE METRICS</span>
                <span className="w-8 sm:w-12 h-px bg-[#f15e1c]/45" />
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold font-display tracking-tight text-[#1b2823] dark:text-[#ffffff] leading-tight">
                Transparent Risk &amp; Compliance Indicators
              </h2>
              <p className="text-xs sm:text-sm text-[#4a5c55] dark:text-[#d3eee4] max-w-xl mx-auto leading-relaxed">
                Track compliance, reduce risk, and stay audit ready with clear, measurable indicators.
              </p>
            </div>
          </AnimatedSection>

          {/* DESKTOP CONNECTED LAYOUT (lg+) */}
          <div className="hidden lg:block relative">
            {/* Subtle horizontal orange connector lines with node dots */}
            <svg
              viewBox="0 0 1000 320"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              {[
                { d: "M 308 58 Q 362 58 386 118", cx: 386, cy: 118 },
                { d: "M 308 160 L 372 160", cx: 372, cy: 160 },
                { d: "M 308 262 Q 362 262 386 202", cx: 386, cy: 202 },
                { d: "M 692 58 Q 638 58 614 118", cx: 614, cy: 118 },
                { d: "M 692 160 L 628 160", cx: 628, cy: 160 },
                { d: "M 692 262 Q 638 262 614 202", cx: 614, cy: 202 },
              ].map((c, i) => (
                <g key={i}>
                  <motion.path
                    d={c.d}
                    fill="none"
                    stroke="#f15e1c"
                    strokeWidth="1.75"
                    strokeOpacity="0.65"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: 0.1 + i * 0.06 }}
                  />
                  <motion.circle
                    cx={c.cx}
                    cy={c.cy}
                    r="4.5"
                    fill="#f15e1c"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.3, delay: 0.2 + i * 0.06 }}
                  />
                </g>
              ))}
            </svg>

            <div className="grid grid-cols-[1fr_250px_1fr] gap-8 items-center relative z-10">
              {/* Left 3 Cards */}
              <div className="space-y-4">
                {[
                  {
                    title: "Regulatory Compliance",
                    desc: "Track verified regulatory controls and policies.",
                    icon: <FileCheck className="w-5 h-5 text-[#2e936f]" />,
                    iconBg: "bg-[#2e936f]/10",
                  },
                  {
                    title: "Risk Exposure",
                    desc: "Monitor and reduce high and critical risks.",
                    icon: <AlertTriangle className="w-5 h-5 text-[#f15e1c]" />,
                    iconBg: "bg-[#f15e1c]/10",
                  },
                  {
                    title: "Third-Party Risk",
                    desc: "Track and verify vendor security and compliance.",
                    icon: <Users className="w-5 h-5 text-[#2e936f]" />,
                    iconBg: "bg-[#2e936f]/10",
                  },
                ].map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: i * 0.08 }}
                    whileHover={{ y: -3, boxShadow: "0 12px 26px -12px rgba(241,94,28,0.18)" }}
                    className="rounded-2xl bg-white/95 dark:bg-[#1a2923] border border-[#f7d7b0] dark:border-[#2e936f]/30 shadow-[0_6px_20px_-12px_rgba(27,40,35,0.14)] px-4 py-3.5 flex items-start gap-3.5 transition-shadow"
                  >
                    <div className={cn("w-10 h-10 rounded-full shrink-0 flex items-center justify-center", item.iconBg)}>
                      {item.icon}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[#1b2823] dark:text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#4a5c55] dark:text-[#d3eee4] mt-0.5 leading-snug">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Center Circular GRC Control Hub */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="relative w-[240px] h-[240px] mx-auto rounded-full bg-[#FFFDF9] dark:bg-[#1a2923] border-2 border-[#f15e1c]/45 shadow-[0_12px_32px_-14px_rgba(241,94,28,0.22)] flex flex-col items-center justify-center text-center px-6"
              >
                <span className="absolute -inset-2.5 rounded-full border border-[#f7d7b0]/75 pointer-events-none" />
                <div className="w-12 h-12 rounded-2xl bg-[#f15e1c]/10 flex items-center justify-center mb-2">
                  <ShieldCheck className="w-7 h-7 text-[#f15e1c]" />
                </div>
                <div className="text-lg font-extrabold font-display text-[#1b2823] dark:text-white leading-tight">
                  GRC Control Hub
                </div>
                <span className="w-8 h-0.5 bg-[#f15e1c] rounded-full my-2" />
                <p className="text-xs text-[#4a5c55] dark:text-[#d3eee4] leading-snug">
                  Continuous risk reduction &amp; audit readiness.
                </p>
              </motion.div>

              {/* Right 3 Cards */}
              <div className="space-y-4">
                {[
                  {
                    title: "Policy Compliance",
                    desc: "Ensure employee policy adherence.",
                    icon: <FileText className="w-5 h-5 text-[#2e936f]" />,
                    iconBg: "bg-[#2e936f]/10",
                  },
                  {
                    title: "Audit Readiness",
                    desc: "Keep audit evidence organized and ready.",
                    icon: <Activity className="w-5 h-5 text-[#f15e1c]" />,
                    iconBg: "bg-[#f15e1c]/10",
                  },
                  {
                    title: "Incident Response",
                    desc: "Track time to detect and resolve security events.",
                    icon: <RefreshCw className="w-5 h-5 text-[#2e936f]" />,
                    iconBg: "bg-[#2e936f]/10",
                  },
                ].map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: i * 0.08 }}
                    whileHover={{ y: -3, boxShadow: "0 12px 26px -12px rgba(241,94,28,0.18)" }}
                    className="rounded-2xl bg-white/95 dark:bg-[#1a2923] border border-[#f7d7b0] dark:border-[#2e936f]/30 shadow-[0_6px_20px_-12px_rgba(27,40,35,0.14)] px-4 py-3.5 flex items-start gap-3.5 transition-shadow"
                  >
                    <div className={cn("w-10 h-10 rounded-full shrink-0 flex items-center justify-center", item.iconBg)}>
                      {item.icon}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[#1b2823] dark:text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#4a5c55] dark:text-[#d3eee4] mt-0.5 leading-snug">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* MOBILE & TABLET LAYOUT (< lg) */}
          <div className="lg:hidden space-y-3 max-w-md mx-auto">
            {/* Featured Horizontal GRC Control Hub Card */}
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl bg-[#FFFDF9] dark:bg-[#1a2923] border border-[#f15e1c]/40 shadow-[0_8px_22px_-12px_rgba(241,94,28,0.2)] p-4 flex items-center gap-3.5"
            >
              <div className="w-11 h-11 rounded-xl bg-[#f15e1c]/10 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6 text-[#f15e1c]" />
              </div>
              <span className="w-px h-10 bg-[#f7d7b0] shrink-0" />
              <div className="min-w-0">
                <div className="text-sm font-extrabold font-display text-[#1b2823] dark:text-white">
                  GRC Control Hub
                </div>
                <p className="text-xs text-[#4a5c55] dark:text-[#d3eee4] leading-snug">
                  Continuous risk reduction &amp; audit readiness.
                </p>
              </div>
            </motion.div>

            {/* 6 Compact Vertical Metric Rows */}
            {[
              {
                title: "Regulatory Compliance",
                desc: "Track verified regulatory controls and policies.",
                icon: <FileCheck className="w-4 h-4 text-[#2e936f]" />,
                iconBg: "bg-[#2e936f]/10",
              },
              {
                title: "Risk Exposure",
                desc: "Monitor and reduce high and critical risks.",
                icon: <AlertTriangle className="w-4 h-4 text-[#f15e1c]" />,
                iconBg: "bg-[#f15e1c]/10",
              },
              {
                title: "Third-Party Risk",
                desc: "Track and verify vendor security and compliance.",
                icon: <Users className="w-4 h-4 text-[#2e936f]" />,
                iconBg: "bg-[#2e936f]/10",
              },
              {
                title: "Policy Compliance",
                desc: "Ensure employee policy adherence.",
                icon: <FileText className="w-4 h-4 text-[#2e936f]" />,
                iconBg: "bg-[#2e936f]/10",
              },
              {
                title: "Audit Readiness",
                desc: "Keep audit evidence organized and ready.",
                icon: <Activity className="w-4 h-4 text-[#f15e1c]" />,
                iconBg: "bg-[#f15e1c]/10",
              },
              {
                title: "Incident Response",
                desc: "Track time to detect and resolve security events.",
                icon: <RefreshCw className="w-4 h-4 text-[#2e936f]" />,
                iconBg: "bg-[#2e936f]/10",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                whileTap={{ scale: 0.99 }}
                className="rounded-xl bg-white/95 dark:bg-[#1a2923] border border-[#f7d7b0] dark:border-[#2e936f]/30 shadow-xs px-3.5 py-3 flex items-center gap-3"
              >
                <div className={cn("w-9 h-9 rounded-full shrink-0 flex items-center justify-center", item.iconBg)}>
                  {item.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold text-[#1b2823] dark:text-white leading-snug">
                    {item.title}
                  </div>
                  <p className="text-[11.5px] text-[#4a5c55] dark:text-[#d3eee4] leading-snug">
                    {item.desc}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-[#f15e1c] shrink-0 rtl:rotate-180" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Decorative Wave */}
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full h-12 sm:h-16 pointer-events-none opacity-80"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="governanceMetricsWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f7d7b0" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#FFFDF9" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#2e936f" stopOpacity="0.22" />
            </linearGradient>
          </defs>
          <path
            d="M0,40 C240,80 480,10 740,42 C1000,75 1220,15 1440,44 L1440,80 L0,80 Z"
            fill="url(#governanceMetricsWave)"
          />
        </svg>
      </section>

      <SystemScanTransition />

      {/* 9. BLOGS & INSIGHTS */}
      <section id="insights" className="relative py-3 sm:py-5 px-4 sm:px-6 lg:px-12 ">
        <div className="max-w-[1536px] mx-auto space-y-8">
          
          <AnimatedSection>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#f7d7b0] dark:border-[#1a1a1a] pb-4">
              <div className="space-y-2 text-left">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-[#1b2823] dark:text-[#ffffff]">
                  Governance &amp; Compliance Insights
                </h2>
              </div>
              <Link
                href="/insights"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#2e936f] hover:underline shrink-0 group"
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
                  className="h-full p-5 rounded-2xl bg-[#fefaf5] dark:bg-[#0a0a0a] border border-[#f7d7b0] dark:border-[#1a1a1a] shadow-xs hover:border-[#2e936f] hover:shadow-lg transition-all duration-300 flex flex-col justify-between text-left space-y-4 group"
                >
                  <div className="space-y-3">
                    <div className="w-full mb-2 rounded-xl overflow-hidden border border-[#f7d7b0]/60">
                      <BlogCardImage post={post} aspectRatio="aspect-video" />
                    </div>
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold text-[#2e936f]">
                      <span className="uppercase tracking-wider">{post.category}</span>
                      <span>{post.publishedAt || post.dateFormatted}</span>
                    </div>
                    <h3 className="text-base font-extrabold font-display text-[#1b2823] dark:text-[#ffffff] group-hover:text-[#2e936f] transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-xs text-[#4a5c55] dark:text-[#d3eee4] leading-relaxed line-clamp-3 font-medium">
                      {post.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#f7d7b0] dark:border-[#1a1a1a]">
                    <Link
                      href={`/insights/${post.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#2e936f] group-hover:underline"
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

      <SystemScanTransition />

      {/* CEO LEADERSHIP */}
      <CEOLeadershipSection serviceContext="His perspective shapes governance control structures designed to support enterprise growth." />

      <SystemScanTransition />

      {/* 10. FAQ */}
      <section id="faq" className="relative py-3 sm:py-5 px-4 sm:px-6 lg:px-12  bg-[#ffffff] dark:bg-[#16221d]">
        <div className="max-w-4xl mx-auto space-y-8 text-left">
          
          <AnimatedSection>
            <div className="text-center space-y-3">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-[#1b2823] dark:text-[#ffffff]">
                Frequently Asked Questions
              </h2>
            </div>
          </AnimatedSection>

          <div className="space-y-3">
            {faqList.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <AnimatedSection key={idx} delay={idx * 0.04}>
                  <div className="rounded-2xl bg-[#fefaf5] dark:bg-[#0a0a0a] border border-[#f7d7b0] dark:border-[#1a1a1a] hover:border-[#2e936f]/60 overflow-hidden transition-all shadow-xs">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full p-5 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer group select-none"
                    >
                      <span className="text-sm sm:text-base font-extrabold font-display text-[#1b2823] dark:text-[#ffffff] group-hover:text-[#2e936f] transition-colors">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={cn(
                          "w-5 h-5 text-[#2e936f] transition-transform duration-300 shrink-0",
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
                          {faq.a}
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

      <SystemScanTransition />

      {/* 11. CONNECTED ECOSYSTEM */}
      <section className="relative py-3 sm:py-5 px-4 sm:px-6 lg:px-12 ">
        <div className="max-w-[1536px] mx-auto space-y-4 sm:space-y-6 text-left">
          
          <AnimatedSection>
            <div className="space-y-1.5">
              <span className="text-xs font-mono font-bold text-[#2e936f] uppercase tracking-wider block">
                ARAV SERVICE ECOSYSTEM
              </span>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold font-display text-[#1b2823] dark:text-[#ffffff] tracking-tight">
                Connected Enterprise Services
              </h3>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {internalServices.map((item, idx) => (
              <AnimatedSection key={idx} delay={idx * 0.04}>
                <Link
                  href={item.href}
                  className="p-3.5 rounded-xl bg-[#fefaf5] dark:bg-[#0a0a0a] border border-[#f7d7b0] dark:border-[#1a1a1a] hover:border-[#2e936f] hover:shadow-sm transition-all flex items-center justify-between group cursor-pointer min-h-[56px]"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-white dark:bg-[#16221d] border border-[#f7d7b0] dark:border-[#1a1a1a] group-hover:scale-105 transition-all shrink-0">
                      {item.icon}
                    </div>
                    <span className="text-xs sm:text-sm font-bold font-display text-[#1b2823] dark:text-[#ffffff] group-hover:text-[#2e936f] transition-colors leading-snug">
                      {item.name}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#2e936f] group-hover:translate-x-1 transition-transform shrink-0 ml-2" />
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <SystemScanTransition />

      {/* FINAL CTA */}
      <section id="contact" className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-12">
        <AnimatedSection>
          <div className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-br from-[#2e936f] via-[#247c5d] to-[#1b634a] text-white p-8 sm:p-14 border-2 border-[#fab60a] shadow-2xl space-y-6 text-center relative overflow-hidden">
            <div className="relative z-10 max-w-3xl mx-auto space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 border border-white/40 text-xs font-mono font-bold text-white">
                <Sparkles className="w-3.5 h-3.5 text-[#ffec69]" />
                <span>BUILD AN AUDIT-READY GOVERNANCE FRAMEWORK</span>
              </div>

              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight text-white leading-tight">
                Establish Operational Control &amp; Compliance Confidence
              </h2>

              <p className="text-xs sm:text-sm font-medium text-white/90 leading-relaxed max-w-2xl mx-auto">
                Discuss your regulatory obligations, risk appetite, and governance objectives with our compliance strategy team.
              </p>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link href="/contact">
                <MagneticButton>
                  <Button3D
                    variant="primary"
                    size="md"
                    rightIcon={<ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1.5" />}
                    className="w-full sm:w-auto justify-center bg-white text-[#2e936f] hover:bg-[#f7d7b0] hover:-translate-y-0.5 transition-all duration-300"
                  >
                    Build Governance Framework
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
                <CheckCircle2 className="w-4 h-4 text-[#ffec69]" /> Practical ISO &amp; DPDP Compliance
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#ffec69]" /> Audit-Ready Evidence Pipelines
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#ffec69]" /> Advisory Teams in Gurgaon &amp; Dubai
              </span>
            </div>
          </div>
        </AnimatedSection>
      </section>

    </div>
  );
}

export default RiskGovInteractivePage;
