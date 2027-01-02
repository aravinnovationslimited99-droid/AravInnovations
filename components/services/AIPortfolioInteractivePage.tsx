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
  NumberedEditorialList,
} from "@/components/services/ExpertiseLayouts";
import {
  AIIntelligenceWorkflow,
  AILayeredSchematic,
} from "@/components/services/ExpertiseVisualDiagrams";
import { BlogCardImage } from "@/components/insights/BlogCardImage";
import {
  Cpu,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Database,
  Workflow,
  ShieldCheck,
  Zap,
  Layers,
  Activity,
  Code2,
  Bot,
  FileText,
  Users,
  RefreshCw,
  ArrowUpRight,
  Sparkles,
  Search,
  Compass,
  TrendingUp,
  BarChart3,
  Users2,
  Lock,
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

interface AIPortfolioPageProps {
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
          id="ai-dot-matrix-pattern"
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1" fill="#f15e1c" opacity="0.6" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#ai-dot-matrix-pattern)" />
      </svg>
    </div>
  );
}

const keywordTags = [
  "LLM Integration",
  "AI Workflow Automation",
  "Document Intelligence",
  "Enterprise RAG Systems",
  "AI Governance",
  "Pragmatic AI",
];

const realWorkCapabilities = [
  {
    num: "01",
    title: "Custom LLM Solutions & Integrations",
    description:
      "Domain-tailored Large Language Models securely connected to proprietary enterprise data and knowledge repositories.",
    icon: <Bot className="w-5 h-5 text-[#f15e1c]" />,
  },
  {
    num: "02",
    title: "AI Workflow Automation",
    description:
      "Reduce operational overhead and accelerate decision-making across departments with structured AI pipelines.",
    icon: <Workflow className="w-5 h-5 text-[#2e936f]" />,
  },
  {
    num: "03",
    title: "Intelligent Data Processing",
    description:
      "Automated extraction, classification, and structured insights from high-volume documents and unstructured data.",
    icon: <Database className="w-5 h-5 text-[#fab60a]" />,
  },
  {
    num: "04",
    title: "AI Consulting & Governance",
    description:
      "Strategic roadmaps to adopt safe, scalable AI tools that boost productivity while maintaining strict security controls.",
    icon: <Cpu className="w-5 h-5 text-[#f15e1c]" />,
  },
];

const intelligenceFlowNodes = [
  {
    id: "DATA",
    num: "01",
    title: "DATA",
    subtitle: "Enterprise Signals & Repository",
    desc: "Ingest structured databases, documents, CRM records, and telemetry into privacy-compliant storage.",
    deliverables: ["Data Source Pipeline", "Privacy Controls Setup", "Ingestion Connectors"],
  },
  {
    id: "CONTEXT",
    num: "02",
    title: "CONTEXT",
    subtitle: "RAG & Knowledge Indexing",
    desc: "Index business information into semantic vector databases so AI models retrieve accurate context.",
    deliverables: ["Vector Database Index", "Semantic Search Setup", "Knowledge Base Graph"],
  },
  {
    id: "INTELLIGENCE",
    num: "03",
    title: "INTELLIGENCE",
    subtitle: "Model Reasoning & Prompts",
    desc: "LLMs analyze query context, evaluate intent, and generate structured responses grounded in enterprise data.",
    deliverables: ["Custom Model Prompting", "LLM Fine-Tuning Setup", "Guardrail Architecture"],
  },
  {
    id: "ACTION",
    num: "04",
    title: "ACTION",
    subtitle: "Workflow Execution",
    desc: "AI assistants and agents execute tasks, update CRM records, or generate drafted output for human review.",
    deliverables: ["API Task Execution", "Workflow Automation Setup", "Output Draft Generation"],
  },
  {
    id: "OVERSIGHT",
    num: "05",
    title: "OVERSIGHT",
    subtitle: "Human-in-the-Loop Validation",
    desc: "Human operators review critical actions, approve outputs, and maintain oversight of automated decisions.",
    deliverables: ["Human Approval Thresholds", "Audit Event Logging", "Role-Based Access Control"],
  },
  {
    id: "LEARNING",
    num: "06",
    title: "LEARNING",
    subtitle: "Continuous Improvement",
    desc: "User feedback and operational telemetry continuously refine model accuracy and system efficiency.",
    deliverables: ["Feedback Loop Pipeline", "Model Accuracy Benchmarks", "System Performance Telemetry"],
  },
];

const systemArchitectureLayers = [
  { layer: "01", name: "User Interface", desc: "Custom React/Next.js interfaces, web copilots, and embedded AI widgets.", icon: <Users className="w-5 h-5 text-[#f15e1c]" /> },
  { layer: "02", name: "Application Gateway", desc: "API routes, prompt controllers, rate limiting, and session security.", icon: <Code2 className="w-5 h-5 text-[#2e936f]" /> },
  { layer: "03", name: "LLM & Agent Layer", desc: "Model routing across OpenAI, Anthropic Claude, Gemini, or self-hosted open models.", icon: <Bot className="w-5 h-5 text-[#fab60a]" /> },
  { layer: "04", name: "Vector & RAG Database", desc: "Pinecone, Qdrant, or PostgreSQL pgvector providing semantic context retrieval.", icon: <Database className="w-5 h-5 text-[#2e936f]" /> },
  { layer: "05", name: "Enterprise Data Connectors", desc: "Secure connections to ERP, CRM, cloud storage, and internal APIs.", icon: <Workflow className="w-5 h-5 text-[#f15e1c]" /> },
  { layer: "06", name: "Security & Guardrails", desc: "PII masking, access control, audit logging, and output safety boundaries.", icon: <ShieldCheck className="w-5 h-5 text-[#fab60a]" /> },
];

const applicableMarkets = [
  { title: "Enterprise & Corporate", desc: "Knowledge retrieval, document processing, and internal team copilots.", icon: <Database className="w-4 h-4 text-[#f15e1c]" /> },
  { title: "Financial & Professional Services", desc: "Contract analysis, compliance document audit, and decision support.", icon: <ShieldCheck className="w-4 h-4 text-[#2e936f]" /> },
  { title: "Technology & SaaS Companies", desc: "Embedded AI features, automated customer support, and API integrations.", icon: <Bot className="w-4 h-4 text-[#fab60a]" /> },
  { title: "Healthcare & Organizations", desc: "Secure data extraction, research search engines, and administrative automation.", icon: <Activity className="w-4 h-4 text-[#2e936f]" /> },
];

const whatWeMeasureList = [
  { title: "Task Time Reduction", desc: "Quantitative reduction in hours spent on manual document processing and research.", icon: <Zap className="w-5 h-5 text-[#f15e1c]" /> },
  { title: "Retrieval Accuracy (RAG)", desc: "Precision and recall scores of AI knowledge retrieval against ground truth sources.", icon: <CheckCircle2 className="w-5 h-5 text-[#2e936f]" /> },
  { title: "Human Review Pass Rate", desc: "Percentage of AI-generated drafts approved by human operators without major edit.", icon: <Users className="w-5 h-5 text-[#fab60a]" /> },
  { title: "System Response Latency", desc: "Fast response times for real-time web copilots and conversational interfaces.", icon: <Activity className="w-5 h-5 text-[#2e936f]" /> },
  { title: "Data Security Compliance", desc: "Zero data leakage, encrypted vector storage, and full audit logging.", icon: <ShieldCheck className="w-5 h-5 text-[#f15e1c]" /> },
  { title: "ROI & Operational Velocity", desc: "Measurable commercial ROI derived from automated workflows and decision speed.", icon: <TrendingUp className="w-5 h-5 text-[#fab60a]" /> },
];

const faqList = [
  {
    q: "What AI solutions does Arav Innovations build?",
    a: "We engineer custom LLM integrations, enterprise Retrieval-Augmented Generation (RAG) knowledge systems, document intelligence tools, internal AI copilots, and automated workflow agents.",
  },
  {
    q: "How do you ensure enterprise data privacy and security with AI?",
    a: "We implement strict data isolation, PII redaction, encryption, and private vector storage. Your proprietary data is never used to train public third-party AI models.",
  },
  {
    q: "What is Retrieval-Augmented Generation (RAG)?",
    a: "RAG connects Large Language Models to your internal company databases and documents. When a user asks a question, the system retrieves exact relevant context from your files before generating an accurate, cited response.",
  },
  {
    q: "Can AI solutions connect with our existing software?",
    a: "Yes. We design secure API connectors that integrate AI models directly into your Next.js applications, CRM platforms (Salesforce, HubSpot), ERP systems, and webhooks.",
  },
  {
    q: "Do you keep human oversight in AI workflows?",
    a: "Yes. We advocate a 'Human-in-the-Loop' architecture. AI automates routine research and drafting, while human operators retain final review and approval authority for critical actions.",
  },
];

const internalServices = [
  { name: "IT Strategy & Implementation", href: "/services/it-strategy-implementation", icon: <Compass className="w-4 h-4 text-[#f15e1c]" /> },
  { name: "Digital Marketing & Brand", href: "/services/digital-marketing-brand-development", icon: <TrendingUp className="w-4 h-4 text-[#2e936f]" /> },
  { name: "Web & Application Development", href: "/services/web-app-development", icon: <Code2 className="w-4 h-4 text-[#2e936f]" /> },
  { name: "Risk, Compliance & Governance", href: "/services/risk-compliance-governance", icon: <ShieldCheck className="w-4 h-4 text-[#2e936f]" /> },
  { name: "Audit & Improvement", href: "/services/audit-improvement", icon: <BarChart3 className="w-4 h-4 text-[#f15e1c]" /> },
  { name: "Training & Staff Augmentation", href: "/services/training-staff-augmentation", icon: <Users2 className="w-4 h-4 text-[#fab60a]" /> },
  { name: "SEO Services", href: "/services/seo-services", icon: <Search className="w-4 h-4 text-[#2e936f]" /> },
];

export function AIPortfolioInteractivePage({ service, relatedPosts }: AIPortfolioPageProps) {
  const { tPhrase } = useI18n();
  const [activeStageIdx, setActiveStageIdx] = React.useState<number>(0);
  const [openFaqIdx, setOpenFaqIdx] = React.useState<number | null>(0);

  const displayPosts = React.useMemo(() => {
    if (relatedPosts && relatedPosts.length > 0) {
      return relatedPosts.slice(0, 3);
    }
    return wordpressPostsData.slice(0, 3);
  }, [relatedPosts]);

  const activeStage = intelligenceFlowNodes[activeStageIdx];

  return (
    <div className="min-h-screen bg-[#FFFDF9] dark:bg-[#16221d] text-[#3A2E27] dark:text-[#FAF5EE] transition-colors duration-300 overflow-x-hidden selection:bg-[#f15e1c]/20 selection:text-[#f15e1c] relative">
      
      <AnimatedDotGrid />

      {/* 1. HERO */}
      <section className="relative pt-6 sm:pt-8 lg:pt-8 pb-8 sm:pb-12 lg:pb-14 lg:min-h-[440px] xl:min-h-[480px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 bg-[#FFFDF9] dark:bg-[#16221d]  overflow-hidden select-none flex flex-col justify-start">
        
        <div className="absolute inset-0 pointer-events-none hidden lg:block select-none overflow-hidden">
          <Image
            src="/images/ai-portfolio-hero-bg.webp"
            alt="AI Portfolio & Enterprise Solutions"
            fill
            priority
            className="object-contain object-right-bottom opacity-95 dark:opacity-90 transition-opacity duration-500"
            sizes="(min-width: 1024px) 100vw, 1px"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FFFDF9] via-[#FFFDF9]/80 via-45% to-transparent dark:from-[#16221d] dark:via-[#16221d]/80 dark:via-45% dark:to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFFDF9]/10 via-transparent to-[#FFFDF9]/10 dark:from-[#16221d]/10 dark:via-transparent dark:to-[#16221d]/10 pointer-events-none" />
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
                    src="/images/ai-portfolio-mobile-cropped.webp"
                    alt="AI Portfolio and Enterprise Solutions"
                    fill
                    priority
                    className="object-contain object-center"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.14} className="space-y-2">
                <p className="text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4] font-medium leading-relaxed max-w-2xl">
                  Deploy pragmatic AI tools that solve real operational challenges. We build secure RAG knowledge systems, document intelligence pipelines, and automated workflow agents connected to your data.
                </p>
              </AnimatedSection>

              <AnimatedSection delay={0.16} className="pt-1 flex flex-wrap items-center gap-3">
                <Link href="/contact">
                  <MagneticButton>
                    <Button3D
                      variant="primary"
                      size="md"
                      rightIcon={<ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1.5" />}
                      className="shadow-md shadow-[#f15e1c]/20 hover:-translate-y-0.5 transition-all duration-300"
                    >
                      Explore AI Architecture
                    </Button3D>
                  </MagneticButton>
                </Link>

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
                      className="px-3 py-1 rounded-lg bg-[#fefaf5]/90 dark:bg-[#0a0a0a]/90 border border-[#f7d7b0] dark:border-[#1a1a1a] text-xs font-mono font-bold text-[#7A6A5F] dark:text-[#B8ACA0] hover:text-[#f15e1c] hover:border-[#f15e1c]/40 transition-all duration-200 cursor-default"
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
                  className="relative w-full aspect-[16/9] rounded-2xl border border-[#f7d7b0] dark:border-[#1a1a1a] overflow-hidden bg-white dark:bg-[#1b2823] shadow-md hover:shadow-xl hover:border-[#f15e1c]/50 transition-all duration-300 group"
                >
                  <Image
                    src="/images/ai-portfolio-main.webp"
                    alt="Arav Innovations AI Solutions & LLM Integration"
                    fill
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </motion.div>
              </AnimatedSection>
            </div>

            <div className="lg:col-span-7 space-y-4 text-left">
              <AnimatedSection delay={0.12} className="space-y-2">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-[#1b2823] dark:text-[#ffffff] leading-tight">
                  Connecting Artificial Intelligence With Business Workflows
                </h2>
                <p className="text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4] font-medium leading-relaxed">
                  AI generates commercial value when it is grounded in your company’s data, integrated into operational workflows, and governed by strict privacy guardrails. We focus on pragmatic tools that save time and improve accuracy.
                </p>
              </AnimatedSection>

              <AnimatedSection delay={0.16}>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <motion.div
                    whileHover={{ y: -2 }}
                    className="p-3 rounded-2xl bg-[#fefaf5] dark:bg-[#0a0a0a] border border-[#f7d7b0] dark:border-[#1a1a1a] hover:border-[#f15e1c]/40 space-y-1 transition-all duration-200 cursor-default group"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold font-mono text-[#f15e1c]">
                      <Bot className="w-4 h-4" />
                      <span>LLM INTEGRATION</span>
                    </div>
                    <p className="text-[11px] text-[#4a5c55] dark:text-[#d3eee4] font-medium leading-normal">
                      Secure RAG &amp; domain knowledge retrieval.
                    </p>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -2 }}
                    className="p-3 rounded-2xl bg-[#fefaf5] dark:bg-[#0a0a0a] border border-[#f7d7b0] dark:border-[#1a1a1a] hover:border-[#2e936f]/40 space-y-1 transition-all duration-200 cursor-default group"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold font-mono text-[#2e936f]">
                      <Workflow className="w-4 h-4" />
                      <span>WORKFLOW AGENTS</span>
                    </div>
                    <p className="text-[11px] text-[#4a5c55] dark:text-[#d3eee4] font-medium leading-normal">
                      Automated task pipelines &amp; document processing.
                    </p>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -2 }}
                    className="p-3 rounded-2xl bg-[#fefaf5] dark:bg-[#0a0a0a] border border-[#f7d7b0] dark:border-[#1a1a1a] hover:border-[#fab60a]/40 space-y-1 transition-all duration-200 cursor-default group"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold font-mono text-[#fab60a]">
                      <ShieldCheck className="w-4 h-4" />
                      <span>PRIVACY &amp; GUARDRAILS</span>
                    </div>
                    <p className="text-[11px] text-[#4a5c55] dark:text-[#d3eee4] font-medium leading-normal">
                      Enterprise security &amp; human-in-the-loop controls.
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
                Enterprise AI Capability Areas
              </h2>
              <p className="text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4] leading-relaxed font-normal">
                Pragmatic AI solutions engineered around domain-tailored LLMs, workflow automation, document processing, and strategic consulting.
              </p>
            </div>
          </AnimatedSection>

          <AIIntelligenceWorkflow
            items={realWorkCapabilities.map((cap) => ({
              num: cap.num,
              title: cap.title,
              description: cap.description,
              icon: cap.icon,
            }))}
          />
        </div>
      </section>

      <SystemScanTransition />

      {/* 4. INTELLIGENCE FLOW PIPELINE */}
      <section id="process" className="relative py-3 sm:py-5 lg:py-20 px-4 sm:px-6 lg:px-12  bg-[#ffffff] dark:bg-[#16221d]">
        <div className="max-w-[1536px] mx-auto space-y-8 sm:space-y-10">
          
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-[#1b2823] dark:text-[#ffffff] leading-tight">
                6-Stage Intelligence Flow Architecture
              </h2>
              <p className="text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4]">
                A disciplined AI progression connecting data ingestion to context indexing, LLM reasoning, workflow execution, human oversight, and continuous feedback learning.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.08}>
            <div className="rounded-2xl sm:rounded-3xl bg-[#fefaf5] dark:bg-[#0a0a0a] border border-[#f7d7b0] dark:border-[#1a1a1a] shadow-lg p-4 sm:p-6 lg:p-8 space-y-6">
              
              <div className="grid grid-cols-2 xs:grid-cols-3 lg:grid-cols-6 gap-2 relative">
                {intelligenceFlowNodes.map((stg, idx) => {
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
                    <span className="text-xs font-mono font-bold text-[#f15e1c] uppercase tracking-wider block">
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
                      Core Stage Deliverables:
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

      {/* 5. ARCHITECTURE LAYERS */}
      <section id="architecture" className="relative py-3 sm:py-5 px-4 sm:px-6 lg:px-12 ">
        <div className="max-w-[1536px] mx-auto space-y-8 sm:space-y-10">
          
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-[#1b2823] dark:text-[#ffffff]">
                Enterprise AI Architecture Layers
              </h2>
              <p className="text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4]">
                Clean separation across user interfaces, API gateways, LLM routers, vector databases, and enterprise security guardrails.
              </p>
            </div>
          </AnimatedSection>

          <AILayeredSchematic
            items={systemArchitectureLayers.map((lyr) => ({
              num: lyr.layer,
              badge: `LAYER ${lyr.layer}`,
              title: lyr.name,
              description: lyr.desc,
              icon: lyr.icon,
            }))}
          />
        </div>
      </section>

      <SystemScanTransition />

      {/* 6. APPLICABLE MARKETS */}
      <section id="markets" className="relative py-3 sm:py-5 px-4 sm:px-6 lg:px-12  bg-[#ffffff] dark:bg-[#16221d]">
        <div className="max-w-[1536px] mx-auto space-y-8">
          
          <AnimatedSection>
            <div className="max-w-3xl space-y-3 text-left">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-[#1b2823] dark:text-[#ffffff]">
                Tailored Sector AI Applications
              </h2>
              <p className="text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4] leading-relaxed">
                Pragmatic AI configurations designed around specific operational needs:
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

            {/* 7. WHAT WE MEASURE — AI METRICS */}
      <section
        id="what-we-measure"
        className="relative overflow-hidden py-8 sm:py-10 px-4 sm:px-6 lg:px-10 bg-[#FFFDF9] dark:bg-[#16221d]"
      >
        <div className="max-w-[1080px] mx-auto relative z-10">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto space-y-2 mb-6 sm:mb-8">
              <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#FDE8D2] border border-[#f7d7b0] text-[#1b2823] text-[11px] font-mono font-bold tracking-[0.14em] uppercase">
                AI METRICS
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold font-display tracking-tight text-[#1b2823] dark:text-[#ffffff] leading-tight">
                Transparent Performance &amp; Accuracy Metrics
              </h2>
              <p className="text-xs sm:text-sm text-[#4a5c55] dark:text-[#d3eee4] max-w-xl mx-auto leading-relaxed">
                We measure AI implementation success by task time savings, retrieval accuracy, pass rates, and security compliance.
              </p>
            </div>
          </AnimatedSection>

          {/* DESKTOP LAYOUT — CENTRAL AI RELIABILITY DASHBOARD (lg+) */}
          <div className="hidden lg:block relative">
            <svg viewBox="0 0 1000 320" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
              {[
                { d: "M 308 58 Q 362 58 386 118", cx: 386, cy: 118 },
                { d: "M 308 160 L 372 160", cx: 372, cy: 160 },
                { d: "M 308 262 Q 362 262 386 202", cx: 386, cy: 202 },
                { d: "M 692 58 Q 638 58 614 118", cx: 614, cy: 118 },
                { d: "M 692 160 L 628 160", cx: 628, cy: 160 },
                { d: "M 692 262 Q 638 262 614 202", cx: 614, cy: 202 },
              ].map((conn, i) => (
                <g key={i}>
                  <motion.path d={conn.d} fill="none" stroke="#f15e1c" strokeWidth="1.75" strokeOpacity="0.6" initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.55, delay: 0.1 + i * 0.06 }} />
                  <motion.circle cx={conn.cx} cy={conn.cy} r="4.5" fill={i % 2 === 0 ? "#f15e1c" : "#2e936f"} initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.3, delay: 0.25 + i * 0.06 }} />
                </g>
              ))}
            </svg>

            <div className="grid grid-cols-[1fr_250px_1fr] gap-8 items-center relative z-10">
              <div className="space-y-4">
                {[
                  { title: "Task Time Reduction", desc: "Reduction in manual processing hours.", icon: <Zap className="w-5 h-5 text-[#f15e1c]" />, iconBg: "bg-[#f15e1c]/10" },
                  { title: "Retrieval Accuracy (RAG)", desc: "Precision and recall of AI knowledge retrieval.", icon: <CheckCircle2 className="w-5 h-5 text-[#2e936f]" />, iconBg: "bg-[#2e936f]/10" },
                  { title: "Human Review Pass Rate", desc: "Percentage of AI-generated drafts approved without major edits.", icon: <Users className="w-5 h-5 text-[#f15e1c]" />, iconBg: "bg-[#f15e1c]/10" },
                ].map((item, i) => (
                  <motion.div key={item.title} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.45, delay: i * 0.08 }} whileHover={{ y: -3, boxShadow: "0 12px 26px -12px rgba(241,94,28,0.18)" }} className="rounded-2xl bg-white/95 dark:bg-[#1a2923] border border-[#f7d7b0] dark:border-[#2e936f]/30 hover:border-[#f15e1c]/50 shadow-[0_6px_20px_-12px_rgba(27,40,35,0.14)] px-4 py-3.5 flex items-start gap-3.5 transition-all">
                    <div className={cn("w-10 h-10 rounded-xl shrink-0 flex items-center justify-center", item.iconBg)}>{item.icon}</div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[#1b2823] dark:text-white leading-snug">{item.title}</h3>
                      <p className="text-xs text-[#4a5c55] dark:text-[#d3eee4] mt-0.5 leading-snug">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.55, ease: "easeOut" }} className="relative w-[240px] h-[240px] mx-auto rounded-full bg-[#FFFDF9] dark:bg-[#1a2923] border-2 border-[#f15e1c]/45 shadow-[0_12px_32px_-14px_rgba(241,94,28,0.22)] flex flex-col items-center justify-center text-center px-6">
                <span className="absolute -inset-2.5 rounded-full border border-[#f7d7b0]/75 pointer-events-none" />
                <BarChart3 className="w-8 h-8 text-[#f15e1c] mb-1.5" />
                <div className="text-lg font-extrabold font-display text-[#1b2823] dark:text-white leading-tight">AI Reliability</div>
                <span className="w-8 h-0.5 bg-[#f15e1c] rounded-full my-2" />
                <p className="text-xs text-[#4a5c55] dark:text-[#d3eee4] leading-snug">Retrieval accuracy, latency &amp; governance pass rates.</p>
              </motion.div>

              <div className="space-y-4">
                {[
                  { title: "System Response Latency", desc: "Fast response times for web copilots and real-time interfaces.", icon: <Activity className="w-5 h-5 text-[#2e936f]" />, iconBg: "bg-[#2e936f]/10" },
                  { title: "Data Security Compliance", desc: "Zero data leakage, encrypted vector storage, and full audit logging.", icon: <ShieldCheck className="w-5 h-5 text-[#f15e1c]" />, iconBg: "bg-[#f15e1c]/10" },
                  { title: "ROI & Operational Velocity", desc: "Measurable ROI from automated workflows and faster decisions.", icon: <TrendingUp className="w-5 h-5 text-[#2e936f]" />, iconBg: "bg-[#2e936f]/10" },
                ].map((item, i) => (
                  <motion.div key={item.title} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.45, delay: i * 0.08 }} whileHover={{ y: -3, boxShadow: "0 12px 26px -12px rgba(241,94,28,0.18)" }} className="rounded-2xl bg-white/95 dark:bg-[#1a2923] border border-[#f7d7b0] dark:border-[#2e936f]/30 hover:border-[#f15e1c]/50 shadow-[0_6px_20px_-12px_rgba(27,40,35,0.14)] px-4 py-3.5 flex items-start gap-3.5 transition-all">
                    <div className={cn("w-10 h-10 rounded-xl shrink-0 flex items-center justify-center", item.iconBg)}>{item.icon}</div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[#1b2823] dark:text-white leading-snug">{item.title}</h3>
                      <p className="text-xs text-[#4a5c55] dark:text-[#d3eee4] mt-0.5 leading-snug">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* MOBILE & TABLET LAYOUT (< lg) */}
          <div className="lg:hidden space-y-2.5 max-w-md mx-auto">
            <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.45 }} className="rounded-2xl bg-[#FFFDF9] dark:bg-[#1a2923] border border-[#f15e1c]/40 shadow-[0_8px_22px_-12px_rgba(241,94,28,0.2)] p-4 flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#f15e1c]/10 flex items-center justify-center shrink-0">
                <BarChart3 className="w-6 h-6 text-[#f15e1c]" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-extrabold font-display text-[#1b2823] dark:text-white">AI Reliability</div>
                <p className="text-xs text-[#4a5c55] dark:text-[#d3eee4] leading-snug">Retrieval accuracy, latency &amp; governance pass rates.</p>
              </div>
            </motion.div>

            {[
              { title: "Task Time Reduction", desc: "Reduction in manual processing hours.", icon: <Zap className="w-4 h-4 text-[#f15e1c]" />, iconBg: "bg-[#f15e1c]/10" },
              { title: "Retrieval Accuracy (RAG)", desc: "Precision and recall of AI knowledge retrieval.", icon: <CheckCircle2 className="w-4 h-4 text-[#2e936f]" />, iconBg: "bg-[#2e936f]/10" },
              { title: "Human Review Pass Rate", desc: "AI drafts approved without major edits.", icon: <Users className="w-4 h-4 text-[#f15e1c]" />, iconBg: "bg-[#f15e1c]/10" },
              { title: "System Response Latency", desc: "Fast response times for web copilots.", icon: <Activity className="w-4 h-4 text-[#2e936f]" />, iconBg: "bg-[#2e936f]/10" },
              { title: "Data Security Compliance", desc: "Zero data leakage and full audit logging.", icon: <ShieldCheck className="w-4 h-4 text-[#f15e1c]" />, iconBg: "bg-[#f15e1c]/10" },
              { title: "ROI & Operational Velocity", desc: "Measurable ROI and faster decisions.", icon: <TrendingUp className="w-4 h-4 text-[#2e936f]" />, iconBg: "bg-[#2e936f]/10" },
            ].map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.35, delay: i * 0.06 }} whileTap={{ scale: 0.98 }} className="rounded-xl bg-white/95 dark:bg-[#1a2923] border border-[#f7d7b0] dark:border-[#2e936f]/30 shadow-xs px-3.5 py-3 flex items-center gap-3">
                <div className={cn("w-9 h-9 rounded-xl shrink-0 flex items-center justify-center", item.iconBg)}>{item.icon}</div>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold text-[#1b2823] dark:text-white leading-snug">{item.title}</div>
                  <p className="text-[11.5px] text-[#4a5c55] dark:text-[#d3eee4] leading-snug">{item.desc}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-[#f15e1c] shrink-0 rtl:rotate-180" />
              </motion.div>
            ))}
          </div>
        </div>

        <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full h-11 sm:h-14 pointer-events-none opacity-80" aria-hidden="true">
          <defs>
            <linearGradient id="aiMetricsWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f7d7b0" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#FFFDF9" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#2e936f" stopOpacity="0.22" />
            </linearGradient>
          </defs>
          <path d="M0,36 C260,70 520,8 780,38 C1040,68 1240,14 1440,40 L1440,70 L0,70 Z" fill="url(#aiMetricsWave)" />
        </svg>
      </section>

      <SystemScanTransition />

      {/* 8. BLOGS & INSIGHTS */}
      <section id="insights" className="relative py-3 sm:py-5 px-4 sm:px-6 lg:px-12  bg-[#ffffff] dark:bg-[#16221d]">
        <div className="max-w-[1536px] mx-auto space-y-8">
          
          <AnimatedSection>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#f7d7b0] dark:border-[#1a1a1a] pb-4">
              <div className="space-y-2 text-left">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-[#1b2823] dark:text-[#ffffff]">
                  Enterprise AI Insights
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

      <SystemScanTransition />

      {/* CEO LEADERSHIP */}
      <CEOLeadershipSection serviceContext="His perspective connects artificial intelligence with practical enterprise execution." />

      <SystemScanTransition />

      {/* 9. FAQ */}
      <section id="faq" className="relative py-3 sm:py-5 px-4 sm:px-6 lg:px-12 ">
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
                  <div className="rounded-2xl bg-[#fefaf5] dark:bg-[#0a0a0a] border border-[#f7d7b0] dark:border-[#1a1a1a] hover:border-[#f15e1c]/60 overflow-hidden transition-all shadow-xs">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full p-5 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer group select-none"
                    >
                      <span className="text-sm sm:text-base font-extrabold font-display text-[#1b2823] dark:text-[#ffffff] group-hover:text-[#f15e1c] transition-colors">
                        {faq.q}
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

      {/* 10. CONNECTED ECOSYSTEM */}
      <section className="relative py-3 sm:py-5 px-4 sm:px-6 lg:px-12  bg-[#ffffff] dark:bg-[#16221d]">
        <div className="max-w-[1536px] mx-auto space-y-4 sm:space-y-6 text-left">
          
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
            {internalServices.map((item, idx) => (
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
                      {item.name}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#f15e1c] group-hover:translate-x-1 transition-transform shrink-0 ml-2" />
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
          <div className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-br from-[#f15e1c] via-[#e55215] to-[#d8480d] text-white p-8 sm:p-14 border-2 border-[#fab60a] shadow-2xl space-y-6 text-center relative overflow-hidden">
            <div className="relative z-10 max-w-3xl mx-auto space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 border border-white/40 text-xs font-mono font-bold text-white">
                <Sparkles className="w-3.5 h-3.5 text-[#ffec69]" />
                <span>BUILD SECURE ENTERPRISE AI SOLUTIONS</span>
              </div>

              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight text-white leading-tight">
                Turn Artificial Intelligence Into Practical Workflow Value
              </h2>

              <p className="text-xs sm:text-sm font-medium text-white/90 leading-relaxed max-w-2xl mx-auto">
                Discuss your AI integration use cases, RAG context requirements, and workflow automation priorities with our AI engineering leads.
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
                    Build AI Architecture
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
                <CheckCircle2 className="w-4 h-4 text-[#ffec69]" /> Secure Enterprise RAG &amp; Vector Databases
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#ffec69]" /> Human-in-the-Loop Governance
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#ffec69]" /> Engineering Teams in Gurgaon &amp; Dubai
              </span>
            </div>
          </div>
        </AnimatedSection>
      </section>

    </div>
  );
}

export default AIPortfolioInteractivePage;
