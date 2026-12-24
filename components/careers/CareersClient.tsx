"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  ExternalLink,
  FileUp,
  Globe2,
  Layers,
  Loader2,
  MapPin,
  Search,
  Sparkles,
  Users2,
  X,
  Zap,
  AlertCircle,
} from "lucide-react";
import type { JobListing } from "@/lib/recruitment";
import { companyContactInfo } from "@/data/navigation";

interface CareersClientProps {
  initialJobs: JobListing[];
  storageConfigured: boolean;
  locale: string;
}

const LINKEDIN_CAREERS_URL = "https://www.linkedin.com/company/arav-innovations/jobs/";

export function CareersClient({
  initialJobs,
  storageConfigured,
  locale,
}: CareersClientProps) {
  const { tPhrase } = useI18n();
  const searchParams = useSearchParams();
  const preselectedSlug = searchParams?.get("job") || "";

  // Filters
  const [query, setQuery] = React.useState("");
  const [department, setDepartment] = React.useState("");
  const [employmentType, setEmploymentType] = React.useState("");
  const [workMode, setWorkMode] = React.useState("");
  const [experienceLevel, setExperienceLevel] = React.useState("");

  // Derived filter options from actual published jobs
  const departments = React.useMemo(
    () => Array.from(new Set(initialJobs.map((j) => j.department).filter(Boolean))),
    [initialJobs]
  );
  const employmentTypes = React.useMemo(
    () => Array.from(new Set(initialJobs.map((j) => j.employment_type).filter(Boolean))),
    [initialJobs]
  );
  const workModes = React.useMemo(
    () => Array.from(new Set(initialJobs.map((j) => j.work_mode).filter(Boolean))),
    [initialJobs]
  );
  const experienceLevels = React.useMemo(
    () => Array.from(new Set(initialJobs.map((j) => j.experience_level).filter(Boolean))),
    [initialJobs]
  );

  const filteredJobs = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return initialJobs.filter((job) => {
      if (department && job.department !== department) return false;
      if (employmentType && job.employment_type !== employmentType) return false;
      if (workMode && job.work_mode !== workMode) return false;
      if (experienceLevel && job.experience_level !== experienceLevel) return false;
      if (q) {
        const hay = `${job.title} ${job.department} ${job.location} ${job.short_description} ${job.required_skills.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [initialJobs, query, department, employmentType, workMode, experienceLevel]);

  // Application form state
  const [selectedJobId, setSelectedJobId] = React.useState<string>(() => {
    if (!preselectedSlug) return "";
    const match = initialJobs.find((j) => j.slug === preselectedSlug);
    return match ? match.id : "";
  });
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [location, setLocation] = React.useState("");
  const [experience, setExperience] = React.useState("");
  const [introduction, setIntroduction] = React.useState("");
  const [linkedinUrl, setLinkedinUrl] = React.useState("");
  const [portfolioUrl, setPortfolioUrl] = React.useState("");
  const [githubUrl, setGithubUrl] = React.useState("");
  const [additionalInfo, setAdditionalInfo] = React.useState("");
  const [resumeFile, setResumeFile] = React.useState<File | null>(null);
  const [privacyAccepted, setPrivacyAccepted] = React.useState(false);

  const [submitting, setSubmitting] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [successMsg, setSuccessMsg] = React.useState<string | null>(null);
  const [idempotencyKey, setIdempotencyKey] = React.useState<string>(() =>
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`
  );

  React.useEffect(() => {
    if (preselectedSlug) {
      const match = initialJobs.find((j) => j.slug === preselectedSlug);
      if (match) setSelectedJobId(match.id);
    }
  }, [preselectedSlug, initialJobs]);

  const handleApplyForJob = (job: JobListing) => {
    setSelectedJobId(job.id);
    setSuccessMsg(null);
    setErrorMsg(null);
    const el = document.getElementById("apply");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setErrorMsg(null);
    if (!file) {
      setResumeFile(null);
      return;
    }
    const lower = file.name.toLowerCase();
    if (!lower.endsWith(".pdf") && !lower.endsWith(".doc") && !lower.endsWith(".docx")) {
      setErrorMsg(tPhrase("Unsupported file format. Please upload a PDF, DOC, or DOCX file."));
      e.target.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg(tPhrase("Resume file size must be 5 MB or less."));
      e.target.value = "";
      return;
    }
    setResumeFile(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!fullName.trim() || fullName.trim().length < 2) {
      setErrorMsg(tPhrase("Please enter your full name."));
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setErrorMsg(tPhrase("Please enter a valid email address."));
      return;
    }
    if (!phone.trim() || phone.trim().length < 7) {
      setErrorMsg(tPhrase("Please enter a valid phone number with country code."));
      return;
    }
    if (!location.trim()) {
      setErrorMsg(tPhrase("Please enter your current location."));
      return;
    }
    if (!experience.trim()) {
      setErrorMsg(tPhrase("Please specify your experience level or fresher status."));
      return;
    }
    if (!resumeFile) {
      setErrorMsg(tPhrase("Please upload your resume (PDF, DOC, or DOCX)."));
      return;
    }
    if (!introduction.trim() || introduction.trim().length < 20) {
      setErrorMsg(tPhrase("Please include a short introduction or cover letter (at least 20 characters)."));
      return;
    }
    if (!privacyAccepted) {
      setErrorMsg(tPhrase("Please acknowledge the privacy notice before submitting your application."));
      return;
    }

    const selectedJob = initialJobs.find((j) => j.id === selectedJobId);
    const fd = new FormData();
    fd.append("full_name", fullName.trim());
    fd.append("email", email.trim());
    fd.append("phone", phone.trim());
    fd.append("job_id", selectedJob ? selectedJob.id : "");
    fd.append("position_title", selectedJob ? selectedJob.title : "General Application");
    fd.append("location", location.trim());
    fd.append("experience", experience.trim());
    fd.append("introduction", introduction.trim());
    if (linkedinUrl.trim()) fd.append("linkedin_url", linkedinUrl.trim());
    if (portfolioUrl.trim()) fd.append("portfolio_url", portfolioUrl.trim());
    if (githubUrl.trim()) fd.append("github_url", githubUrl.trim());
    if (additionalInfo.trim()) fd.append("additional_information", additionalInfo.trim());
    fd.append("idempotency_key", idempotencyKey);
    fd.append("resume", resumeFile);

    setSubmitting(true);
    try {
      const res = await fetch("/api/careers/apply", {
        method: "POST",
        body: fd,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data?.error || tPhrase("We could not submit your application. Please try again."));
        return;
      }

      setSuccessMsg(
        data?.message ||
          "Your application has been submitted successfully. Thank you for your interest in Arav Innovations. Our recruitment team will review your application."
      );
      setFullName("");
      setEmail("");
      setPhone("");
      setLocation("");
      setExperience("");
      setIntroduction("");
      setLinkedinUrl("");
      setPortfolioUrl("");
      setGithubUrl("");
      setAdditionalInfo("");
      setResumeFile(null);
      setPrivacyAccepted(false);
      setIdempotencyKey(
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2)}`
      );
    } catch {
      setErrorMsg(tPhrase("Network error while submitting your application. Please check your connection and try again."));
    } finally {
      setSubmitting(false);
    }
  };

  const whyWorkItems = [
    {
      icon: Code2,
      title: "Real-World Technology Projects",
      desc: "Work directly on production systems, enterprise platforms, and scalable digital architectures.",
    },
    {
      icon: Sparkles,
      title: "AI & Emerging Tech Exposure",
      desc: "Build and apply practical AI automation, analytics, and modern web engineering capabilities.",
    },
    {
      icon: Users2,
      title: "Collaborative Engineering",
      desc: "Partner closely with strategists, designers, and engineers across India and the UAE.",
    },
    {
      icon: Compass,
      title: "Continuous Learning",
      desc: "Structured upskilling, technical mentorship, and exposure to modern cloud and governance stacks.",
    },
    {
      icon: Zap,
      title: "Ownership & Responsibility",
      desc: "High-agency roles where your architectural and product decisions directly shape outcomes.",
    },
    {
      icon: Globe2,
      title: "Impactful Solutions",
      desc: "Deliver measurable business value across fintech, SaaS, healthcare, and enterprise sectors.",
    },
  ];

  const hasFilters = Boolean(query || department || employmentType || workMode || experienceLevel);

  return (
    <div className="pt-2 sm:pt-4 pb-12 sm:pb-20 bg-[#FEFAF5] dark:bg-[#16221d] transition-colors duration-300 overflow-x-hidden">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 space-y-12 sm:space-y-16">
        {/* A. CAREERS HERO */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-2">
          <div className="lg:col-span-7 space-y-5">
            <ScrollReveal direction="up">
              <Breadcrumb items={[{ label: tPhrase("Careers") }]} />
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.05}>
              <Badge variant="secondary" size="md">
                {tPhrase("Careers at Arav Innovations")}
              </Badge>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.1}>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-display text-[#16221D] dark:text-white tracking-tight leading-[1.06]">
                {tPhrase("Build What's Next")} <span className="text-[#f15e1c]">{tPhrase("With Us.")}</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.15}>
              <p className="text-base sm:text-lg text-[#4a5c55] dark:text-[#d3eee4] max-w-2xl leading-relaxed">
                {tPhrase("Join engineers, strategists, and problem-solvers building AI, technology, digital transformation, and governance solutions for ambitious businesses.")}
              </p>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.2}>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <a href="#open-positions">
                  <Button variant="primary" size="lg" className="w-full sm:w-auto" rightIcon={<ArrowRight className="w-4 h-4" />}>
                    {tPhrase("Explore Opportunities")}
                  </Button>
                </a>
                <a href="#apply">
                  <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                    {tPhrase("Submit Your Application")}
                  </Button>
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Right visual panel — brand-consistent architectural grid */}
          <div className="lg:col-span-5">
            <ScrollReveal direction="up" delay={0.15}>
              <div className="relative rounded-3xl bg-[#16221D] text-white p-7 sm:p-9 border border-[#f7d7b0]/20 shadow-xl overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[#f15e1c]/25 blur-3xl"
                />
                <div className="relative space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#f7d7b0] text-xs font-semibold">
                    <Layers className="w-3.5 h-3.5 text-[#f15e1c]" />
                    <span>{tPhrase("India • Dubai (UAE) • Remote")}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                      <p className="text-2xl font-extrabold font-display text-[#f15e1c]">7+</p>
                      <p className="text-xs text-white/80 mt-1">{tPhrase("Core Technology Practices")}</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                      <p className="text-2xl font-extrabold font-display text-[#f7d7b0]">5</p>
                      <p className="text-xs text-white/80 mt-1">{tPhrase("Proprietary Products")}</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 col-span-2">
                      <p className="text-sm font-bold text-white">{tPhrase("AI • Cloud • Full-Stack • Security • Growth")}</p>
                      <p className="text-xs text-white/75 mt-1">{tPhrase("Multidisciplinary teams delivering practical, measurable outcomes.")}</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* B. WHY WORK WITH ARAV INNOVATIONS */}
        <section className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#f15e1c]">
              {tPhrase("Why Join Us")}
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-[#16221D] dark:text-white tracking-tight">
              {tPhrase("Why Work With Arav Innovations?")}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6 border-t border-[#f7d7b0] dark:border-white/10 pt-8">
            {whyWorkItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#f15e1c]/10 text-[#f15e1c] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold font-display text-[#16221D] dark:text-white">
                      {tPhrase(item.title)}
                    </h3>
                    <p className="text-sm text-[#4a5c55] dark:text-[#d3eee4] leading-relaxed">
                      {tPhrase(item.desc)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* C. LIFE AT ARAV INNOVATIONS */}
        <section className="rounded-3xl bg-white dark:bg-[#1e2d27] border border-[#f7d7b0] dark:border-white/10 p-6 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#f15e1c]">
                {tPhrase("Culture & Environment")}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-[#16221D] dark:text-white">
                {tPhrase("Life at Arav Innovations")}
              </h2>
              <p className="text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4] leading-relaxed">
                {tPhrase("We operate with clarity, craftsmanship, and mutual respect—combining focused engineering sprints with room to learn, experiment, and grow.")}
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: "Innovation", detail: "Practical experimentation with modern AI, automation, and cloud tooling." },
                { label: "Collaboration", detail: "Direct teamwork across engineering, product, strategy, and client leadership." },
                { label: "Growth", detail: "Clear ownership, constructive feedback, and continuous technical development." },
              ].map((pillar, i) => (
                <div key={i} className="p-5 rounded-2xl bg-[#FEFAF5] dark:bg-[#16221d] border border-[#f7d7b0]/70 dark:border-white/10 space-y-2">
                  <span className="text-xs font-mono font-bold text-[#f15e1c]">0{i + 1}</span>
                  <h3 className="text-base font-bold font-display text-[#16221D] dark:text-white">
                    {tPhrase(pillar.label)}
                  </h3>
                  <p className="text-xs text-[#4a5c55] dark:text-[#d3eee4] leading-relaxed">
                    {tPhrase(pillar.detail)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* D. OPEN POSITIONS */}
        <section id="open-positions" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#f15e1c]">
                {tPhrase("Open Positions")}
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-[#16221D] dark:text-white">
                {tPhrase("Current Opportunities")}
              </h2>
            </div>
            <a
              href={LINKEDIN_CAREERS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f15e1c] hover:underline"
            >
              {tPhrase("Follow openings on LinkedIn")}
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* Search & Filters (shown whenever published jobs exist) */}
          {initialJobs.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 p-4 rounded-2xl bg-white dark:bg-[#1e2d27] border border-[#f7d7b0] dark:border-white/10">
              <div className="relative sm:col-span-2 lg:col-span-1">
                <Search className="w-4 h-4 text-[#4a5c55] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={tPhrase("Search roles or skills...")}
                  aria-label={tPhrase("Search job title or keyword")}
                  className="w-full ps-9 pe-3 py-2.5 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-sm text-[#16221D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#f15e1c]"
                />
              </div>

              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                aria-label={tPhrase("Filter by department")}
                className="w-full px-3 py-2.5 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-sm text-[#16221D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#f15e1c]"
              >
                <option value="">{tPhrase("All Departments")}</option>
                {departments.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>

              <select
                value={employmentType}
                onChange={(e) => setEmploymentType(e.target.value)}
                aria-label={tPhrase("Filter by employment type")}
                className="w-full px-3 py-2.5 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-sm text-[#16221D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#f15e1c]"
              >
                <option value="">{tPhrase("All Employment Types")}</option>
                {employmentTypes.map((et) => (
                  <option key={et} value={et}>{et}</option>
                ))}
              </select>

              <select
                value={workMode}
                onChange={(e) => setWorkMode(e.target.value)}
                aria-label={tPhrase("Filter by work mode")}
                className="w-full px-3 py-2.5 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-sm text-[#16221D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#f15e1c]"
              >
                <option value="">{tPhrase("All Work Modes")}</option>
                {workModes.map((wm) => (
                  <option key={wm} value={wm}>{wm}</option>
                ))}
              </select>

              <select
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(e.target.value)}
                aria-label={tPhrase("Filter by experience level")}
                className="w-full px-3 py-2.5 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-sm text-[#16221D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#f15e1c]"
              >
                <option value="">{tPhrase("All Experience Levels")}</option>
                {experienceLevels.map((el) => (
                  <option key={el} value={el}>{el}</option>
                ))}
              </select>

              {hasFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setDepartment("");
                    setEmploymentType("");
                    setWorkMode("");
                    setExperienceLevel("");
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#f15e1c] hover:underline sm:col-span-2 lg:col-span-5 w-fit"
                >
                  <X className="w-3.5 h-3.5" /> {tPhrase("Clear filters")}
                </button>
              )}
            </div>
          )}

          {/* Job Cards or Professional Empty State */}
          {filteredJobs.length === 0 ? (
            <div className="rounded-3xl bg-white dark:bg-[#1e2d27] border border-[#f7d7b0] dark:border-white/10 p-8 sm:p-12 text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-[#f15e1c]/10 text-[#f15e1c] flex items-center justify-center mx-auto">
                <Briefcase className="w-6 h-6" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-display text-[#16221D] dark:text-white">
                {initialJobs.length === 0
                  ? tPhrase("No Active Vacancies Right Now")
                  : tPhrase("No Positions Match Your Filters")}
              </h3>
              <p className="text-sm text-[#4a5c55] dark:text-[#d3eee4] max-w-xl mx-auto">
                {initialJobs.length === 0
                  ? tPhrase("We are always glad to hear from talented engineers, consultants, and strategists. Submit a general application below and our recruitment team will keep your profile on file.")
                  : tPhrase("Try adjusting your search or clearing the active filters, or submit a general application below.")}
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <a href="#apply">
                  <Button variant="primary" size="md" rightIcon={<ArrowRight className="w-4 h-4" />}>
                    {tPhrase("Submit General Application")}
                  </Button>
                </a>
                <a
                  href={`mailto:${companyContactInfo.careersEmail}`}
                  className="text-sm font-semibold text-[#16221D] dark:text-white hover:text-[#f15e1c] underline underline-offset-4"
                >
                  {companyContactInfo.careersEmail}
                </a>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredJobs.map((job) => (
                <article
                  key={job.id}
                  className="rounded-3xl bg-white dark:bg-[#1e2d27] border border-[#f7d7b0] dark:border-white/10 p-6 sm:p-7 shadow-sm hover:shadow-lg hover:border-[#f15e1c]/50 transition-all flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="secondary" size="sm">{job.department}</Badge>
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#FEFAF5] dark:bg-[#16221d] border border-[#f7d7b0] dark:border-white/10 text-[#16221D] dark:text-white">
                        {job.work_mode}
                      </span>
                      <span className="text-xs text-[#4a5c55] dark:text-[#d3eee4]">
                        {job.employment_type}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold font-display text-[#16221D] dark:text-white">
                      <Link href={`/${locale}/careers/${job.slug}`} className="hover:text-[#f15e1c] transition-colors">
                        {job.title}
                      </Link>
                    </h3>

                    <p className="text-sm text-[#4a5c55] dark:text-[#d3eee4] line-clamp-2">
                      {job.short_description}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#4a5c55] dark:text-[#d3eee4]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#f15e1c]" /> {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5 text-[#f15e1c]" /> {job.experience_level}
                      </span>
                      {job.application_deadline && (
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#f15e1c]" /> {tPhrase("Apply by")} {job.application_deadline}
                        </span>
                      )}
                    </div>

                    {job.required_skills.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {job.required_skills.slice(0, 5).map((skill) => (
                          <span
                            key={skill}
                            className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#FEFAF5] dark:bg-[#16221d] text-[#16221D] dark:text-[#d3eee4] border border-[#f7d7b0]/60 dark:border-white/10"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#f7d7b0]/60 dark:border-white/10">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleApplyForJob(job)}
                      rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                    >
                      {tPhrase("Apply Now")}
                    </Button>
                    <Link href={`/${locale}/careers/${job.slug}`}>
                      <Button variant="secondary" size="sm">
                        {tPhrase("View Details")}
                      </Button>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* E. CANDIDATE APPLICATION FORM */}
        <section id="apply" className="scroll-mt-24 rounded-3xl bg-white dark:bg-[#1e2d27] border border-[#f7d7b0] dark:border-white/10 p-6 sm:p-10 shadow-md">
          <div className="max-w-3xl space-y-2 mb-8">
            <p className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#f15e1c]">
              {tPhrase("Apply Now")}
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-[#16221D] dark:text-white">
              {tPhrase("Submit Your Application")}
            </h2>
            <p className="text-sm text-[#4a5c55] dark:text-[#d3eee4]">
              {tPhrase("Complete the form below and attach your resume (PDF, DOC, or DOCX, max 5 MB). All required fields are marked with an asterisk.")}
            </p>
          </div>

          {!storageConfigured && (
            <div role="alert" className="mb-6 p-4 rounded-2xl bg-[#f7d7b0]/40 dark:bg-[#f15e1c]/10 border border-[#f15e1c]/40 flex items-start gap-3 text-sm text-[#16221D] dark:text-white">
              <AlertCircle className="w-5 h-5 text-[#f15e1c] shrink-0 mt-0.5" />
              <p>
                {tPhrase("Online resume storage is awaiting final environment configuration. If submission is unavailable, you may email your application directly to")}{" "}
                <a href={`mailto:${companyContactInfo.careersEmail}`} className="font-bold text-[#f15e1c] underline">
                  {companyContactInfo.careersEmail}
                </a>.
              </p>
            </div>
          )}

          {successMsg && (
            <div role="status" aria-live="polite" className="mb-6 p-5 rounded-2xl bg-[#2e936f]/10 border border-[#2e936f]/40 flex items-start gap-3 text-sm text-[#16221D] dark:text-white">
              <CheckCircle2 className="w-5 h-5 text-[#2e936f] shrink-0 mt-0.5" />
              <p className="font-medium leading-relaxed">{successMsg}</p>
            </div>
          )}

          {errorMsg && (
            <div role="alert" aria-live="assertive" className="mb-6 p-4 rounded-2xl bg-[#f15e1c]/10 border border-[#f15e1c]/40 flex items-start gap-3 text-sm text-[#16221D] dark:text-white">
              <AlertCircle className="w-5 h-5 text-[#f15e1c] shrink-0 mt-0.5" />
              <p className="font-medium">{errorMsg}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* 1. Full name */}
              <div>
                <label htmlFor="career-full-name" className="block text-xs font-bold text-[#16221D] dark:text-white mb-1.5">
                  {tPhrase("Full Name")} <span className="text-[#f15e1c]">*</span>
                </label>
                <input
                  id="career-full-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-sm text-[#16221D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#f15e1c]"
                />
              </div>

              {/* 2. Email */}
              <div>
                <label htmlFor="career-email" className="block text-xs font-bold text-[#16221D] dark:text-white mb-1.5">
                  {tPhrase("Email Address")} <span className="text-[#f15e1c]">*</span>
                </label>
                <input
                  id="career-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-sm text-[#16221D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#f15e1c]"
                />
              </div>

              {/* 3. Phone */}
              <div>
                <label htmlFor="career-phone" className="block text-xs font-bold text-[#16221D] dark:text-white mb-1.5">
                  {tPhrase("Phone Number (with country code)")} <span className="text-[#f15e1c]">*</span>
                </label>
                <input
                  id="career-phone"
                  type="tel"
                  required
                  placeholder="+91 9876543210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-sm text-[#16221D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#f15e1c]"
                />
              </div>

              {/* 4. Position applied for */}
              <div>
                <label htmlFor="career-position" className="block text-xs font-bold text-[#16221D] dark:text-white mb-1.5">
                  {tPhrase("Position Applied For")} <span className="text-[#f15e1c]">*</span>
                </label>
                <select
                  id="career-position"
                  value={selectedJobId}
                  onChange={(e) => setSelectedJobId(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-sm text-[#16221D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#f15e1c]"
                >
                  <option value="">{tPhrase("General Application")}</option>
                  {initialJobs.map((j) => (
                    <option key={j.id} value={j.id}>
                      {j.title} ({j.department})
                    </option>
                  ))}
                </select>
              </div>

              {/* 5. Current location */}
              <div>
                <label htmlFor="career-location" className="block text-xs font-bold text-[#16221D] dark:text-white mb-1.5">
                  {tPhrase("Current Location")} <span className="text-[#f15e1c]">*</span>
                </label>
                <input
                  id="career-location"
                  type="text"
                  required
                  placeholder="City, Country"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-sm text-[#16221D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#f15e1c]"
                />
              </div>

              {/* 6. Experience */}
              <div>
                <label htmlFor="career-experience" className="block text-xs font-bold text-[#16221D] dark:text-white mb-1.5">
                  {tPhrase("Total Experience / Fresher Status")} <span className="text-[#f15e1c]">*</span>
                </label>
                <input
                  id="career-experience"
                  type="text"
                  required
                  placeholder="e.g., Fresher or 4 years"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-sm text-[#16221D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#f15e1c]"
                />
              </div>
            </div>

            {/* 7. Resume upload */}
            <div>
              <label htmlFor="career-resume" className="block text-xs font-bold text-[#16221D] dark:text-white mb-1.5">
                {tPhrase("Resume Upload (PDF, DOC, DOCX — max 5 MB)")} <span className="text-[#f15e1c]">*</span>
              </label>
              <label
                htmlFor="career-resume"
                className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-4 rounded-2xl border-2 border-dashed border-[#f7d7b0] dark:border-white/20 bg-[#FEFAF5] dark:bg-[#16221d] hover:border-[#f15e1c] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 text-sm text-[#4a5c55] dark:text-[#d3eee4]">
                  <FileUp className="w-5 h-5 text-[#f15e1c] shrink-0" />
                  <span className="truncate max-w-[260px] sm:max-w-md font-medium">
                    {resumeFile ? `${resumeFile.name} (${(resumeFile.size / 1024).toFixed(0)} KB)` : tPhrase("Choose a PDF, DOC, or DOCX file")}
                  </span>
                </div>
                <span className="text-xs font-bold px-3 py-1.5 rounded-lg bg-[#f15e1c]/10 text-[#f15e1c]">
                  {tPhrase("Browse File")}
                </span>
              </label>
              <input
                id="career-resume"
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={handleFileChange}
                className="sr-only"
              />
            </div>

            {/* 8. Introduction / Cover letter */}
            <div>
              <label htmlFor="career-intro" className="block text-xs font-bold text-[#16221D] dark:text-white mb-1.5">
                {tPhrase("Short Introduction / Cover Letter")} <span className="text-[#f15e1c]">*</span>
              </label>
              <textarea
                id="career-intro"
                required
                rows={4}
                value={introduction}
                onChange={(e) => setIntroduction(e.target.value)}
                placeholder={tPhrase("Tell us briefly about your experience, strengths, and why you'd like to join Arav Innovations.")}
                className="w-full px-4 py-2.5 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-sm text-[#16221D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#f15e1c]"
              />
            </div>

            {/* Optional URLs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <label htmlFor="career-linkedin" className="block text-xs font-bold text-[#16221D] dark:text-white mb-1.5">
                  {tPhrase("LinkedIn Profile URL")}
                </label>
                <input
                  id="career-linkedin"
                  type="url"
                  placeholder="https://linkedin.com/in/..."
                  value={linkedinUrl}
                  onChange={(e) => setLinkedinUrl(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-sm text-[#16221D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#f15e1c]"
                />
              </div>
              <div>
                <label htmlFor="career-portfolio" className="block text-xs font-bold text-[#16221D] dark:text-white mb-1.5">
                  {tPhrase("Portfolio / Website URL")}
                </label>
                <input
                  id="career-portfolio"
                  type="url"
                  placeholder="https://..."
                  value={portfolioUrl}
                  onChange={(e) => setPortfolioUrl(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-sm text-[#16221D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#f15e1c]"
                />
              </div>
              <div>
                <label htmlFor="career-github" className="block text-xs font-bold text-[#16221D] dark:text-white mb-1.5">
                  {tPhrase("GitHub Profile URL")}
                </label>
                <input
                  id="career-github"
                  type="url"
                  placeholder="https://github.com/..."
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-sm text-[#16221D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#f15e1c]"
                />
              </div>
            </div>

            {/* 12. Additional information */}
            <div>
              <label htmlFor="career-extra" className="block text-xs font-bold text-[#16221D] dark:text-white mb-1.5">
                {tPhrase("Additional Information")}
              </label>
              <textarea
                id="career-extra"
                rows={2}
                value={additionalInfo}
                onChange={(e) => setAdditionalInfo(e.target.value)}
                placeholder={tPhrase("Notice period, preferred work mode, or anything else you'd like to share.")}
                className="w-full px-4 py-2.5 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-sm text-[#16221D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#f15e1c]"
              />
            </div>

            {/* Privacy consent */}
            <label className="flex items-start gap-3 text-xs text-[#4a5c55] dark:text-[#d3eee4] cursor-pointer">
              <input
                type="checkbox"
                checked={privacyAccepted}
                onChange={(e) => setPrivacyAccepted(e.target.checked)}
                className="mt-0.5 accent-[#f15e1c] w-4 h-4 shrink-0"
              />
              <span>
                {tPhrase("I understand that my application details and uploaded resume will be processed solely for recruitment review and stored securely with restricted administrator access.")}{" "}
                <Link href={`/${locale}/privacy-policy`} className="text-[#f15e1c] underline">
                  {tPhrase("Privacy Policy")}
                </Link>
              </span>
            </label>

            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={submitting}
                className="w-full sm:w-auto min-w-[240px]"
                rightIcon={submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
              >
                {submitting ? tPhrase("Submitting Application...") : tPhrase("Submit Application")}
              </Button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
