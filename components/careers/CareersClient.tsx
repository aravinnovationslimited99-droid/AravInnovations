"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import {
  ArrowLeft,
  ArrowRight,
  AlertCircle,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Code2,
  FileText,
  FileUp,
  Heart,
  Laptop,
  Loader2,
  Mountain,
  PlayCircle,
  Rocket,
  Search,
  Sprout,
  Star,
  Target,
  TrendingUp,
  Users2,
  X,
} from "lucide-react";
import type { JobListing } from "@/lib/recruitment";
import { LocationAutocomplete } from "@/components/careers/LocationAutocomplete";

interface CareersClientProps {
  initialJobs: JobListing[];
  storageConfigured: boolean;
  locale: string;
}

const CULTURE_IMAGES = [
  {
    src: "/images/careers/team-collaboration.jpg",
    alt: "Arav Innovations engineering team collaborating at a modern office desk",
    label: "Team Collaboration",
  },
  {
    src: "/images/careers/team-learning.jpg",
    alt: "Technical knowledge-sharing session at Arav Innovations",
    label: "Learning & Innovation",
  },
  {
    src: "/images/careers/team-culture.jpg",
    alt: "Team members enjoying a recreation break together in the office",
    label: "Team Culture",
  },
  {
    src: "/images/careers/careers-hero.jpg",
    alt: "Four Arav Innovations professionals working together around a laptop",
    label: "Working Together",
  },
  {
    src: "/images/careers/team-brainstorming.jpg",
    alt: "Arav Innovations team brainstorming around a glass whiteboard",
    label: "Brainstorming & Strategy",
  },
  {
    src: "/images/careers/team-lounge.jpg",
    alt: "Engineers having a coffee discussion in the sunlit office lounge",
    label: "Conversations & Culture",
  },
];

export function CareersClient({
  initialJobs,
  storageConfigured,
  locale,
}: CareersClientProps) {
  const { tPhrase } = useI18n();
  const searchParams = useSearchParams();
  const preselectedSlug = searchParams?.get("job") || "";
  const galleryRef = React.useRef<HTMLDivElement | null>(null);

  // Filters
  const [query, setQuery] = React.useState("");
  const [department, setDepartment] = React.useState("");
  const [employmentType, setEmploymentType] = React.useState("");
  const [workMode, setWorkMode] = React.useState("");
  const [experienceLevel, setExperienceLevel] = React.useState("");
  const [showFilters, setShowFilters] = React.useState(false);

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

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleApplyForJob = (job: JobListing) => {
    setSelectedJobId(job.id);
    setSuccessMsg(null);
    setErrorMsg(null);
    scrollTo("apply");
  };

  const scrollGallery = (dir: "prev" | "next") => {
    if (!galleryRef.current) return;
    const delta = dir === "next" ? 320 : -320;
    galleryRef.current.scrollBy({ left: delta, behavior: "smooth" });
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

  const advantages = [
    { icon: Rocket, title: "Build & Innovate", desc: "Work on meaningful products with real impact.", color: "text-[#f15e1c]" },
    { icon: Users2, title: "Collaborative Culture", desc: "Learn, share, and grow with talented peers.", color: "text-[#f15e1c]" },
    { icon: TrendingUp, title: "Own & Lead", desc: "Take responsibility and drive outcomes.", color: "text-[#f15e1c]" },
    { icon: Sprout, title: "Continuous Growth", desc: "Upskill with mentorship, resources, and new challenges.", color: "text-[#2e936f]" },
    { icon: Target, title: "Real-World Impact", desc: "Solve industry problems at scale.", color: "text-[#f15e1c]" },
  ];

  const perks = [
    { icon: Laptop, label: "Flexible Work", color: "text-[#f15e1c]" },
    { icon: BookOpen, label: "Learning & Development", color: "text-[#2e936f]" },
    { icon: Heart, label: "Health & Wellness", color: "text-[#f15e1c]" },
    { icon: Mountain, label: "Team Offsites & Events", color: "text-[#2e936f]" },
    { icon: Star, label: "Performance Rewards", color: "text-[#f15e1c]" },
  ];

  const hiringSteps = [
    { num: "1", title: "Apply", desc: "Submit your application for a role that fits you.", icon: FileText },
    { num: "2", title: "Review", desc: "Our team reviews your profile and experience.", icon: Search },
    { num: "3", title: "Interview", desc: "Connect with the team and showcase your skills.", icon: Users2 },
    { num: "4", title: "Join", desc: "Welcome aboard and start building with us!", icon: Rocket },
  ];

  const hasFilters = Boolean(query || department || employmentType || workMode || experienceLevel);

  return (
    <div className="bg-[#FEFAF5] dark:bg-[#16221d] text-[#16221D] dark:text-white transition-colors duration-300 overflow-x-hidden">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14 pt-3 sm:pt-4 pb-6 sm:pb-8 space-y-5 sm:space-y-6">
        {/* SECTION 2 — HERO */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <ScrollReveal direction="up">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fcebd7] dark:bg-[#f15e1c]/15 border border-[#f7d7b0] dark:border-[#f15e1c]/30 text-[11px] font-bold uppercase tracking-[0.14em] text-[#16221D] dark:text-[#f7d7b0]">
                <Users2 className="w-3.5 h-3.5 text-[#f15e1c]" />
                <span>{tPhrase("CAREERS AT ARAV INNOVATIONS")}</span>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.05}>
              <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-extrabold font-display tracking-tight leading-[1.06] text-[#16221D] dark:text-white">
                {tPhrase("Join")} <span className="text-[#f15e1c]">{tPhrase("Our Team")}</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.1}>
              <p className="text-base sm:text-lg text-[#4a5c55] dark:text-[#d3eee4] max-w-lg leading-relaxed">
                {tPhrase("Build impactful products, solve real-world problems, and grow with a team that values innovation, ownership, and impact.")}
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.15}>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => scrollTo("open-positions")}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#f15e1c] hover:bg-[#d8480d] text-white text-sm font-bold shadow-md shadow-[#f15e1c]/25 transition-all cursor-pointer"
                >
                  <span>{tPhrase("Explore Open Roles")}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo("culture-gallery")}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/80 dark:bg-white/5 border border-[#16221D]/25 dark:border-white/25 hover:border-[#f15e1c] text-[#16221D] dark:text-white text-sm font-semibold transition-all cursor-pointer"
                >
                  <PlayCircle className="w-4 h-4 text-[#2e936f]" />
                  <span>{tPhrase("Life at Arav")}</span>
                </button>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-6 relative">
            <ScrollReveal direction="up" delay={0.12}>
              <div className="relative mx-auto max-w-[580px]">
                {/* Subtle organic brand accent shapes behind hero image */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-3 -start-3 w-28 h-28 rounded-[2.5rem] bg-[#f15e1c]/35 -rotate-12"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3 -end-3 w-24 h-24 rounded-[2rem] bg-[#2e936f]/45 rotate-12"
                />
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2rem] sm:rounded-[3rem] rounded-tr-[4.5rem] rounded-bl-[4.5rem] border-4 border-white dark:border-[#1e2d27] shadow-2xl bg-white">
                  <Image
                    src="/images/careers/careers-hero.jpg"
                    alt="Four Arav Innovations technology professionals collaborating around a laptop"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 580px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* SECTION 3 — WHY WORK WITH US? */}
        <section className="space-y-5 sm:space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-end">
            <div className="lg:col-span-6 space-y-1">
              <p className="text-[11px] font-mono font-bold tracking-[0.2em] uppercase text-[#f15e1c]">
                {tPhrase("THE ARAV ADVANTAGE")}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight">
                {tPhrase("Why Work With Us?")}
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4] leading-relaxed">
                {tPhrase("A culture where ideas turn into products, people grow into leaders, and technology creates real impact.")}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 text-center">
            {advantages.map((item, idx) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.title} direction="up" delay={idx * 0.05}>
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-14 h-14 rounded-full bg-[#fcebd7] dark:bg-white/10 flex items-center justify-center transition-transform hover:-translate-y-1">
                      <Icon className={`w-6 h-6 ${item.color}`} />
                    </div>
                    <h3 className="text-sm sm:text-base font-extrabold font-display">{tPhrase(item.title)}</h3>
                    <p className="text-xs text-[#4a5c55] dark:text-[#d3eee4] leading-relaxed max-w-[190px]">
                      {tPhrase(item.desc)}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* SECTION 4 — BENEFITS & PERKS */}
        <section className="rounded-3xl bg-[#fef1e2] dark:bg-[#1e2d27] border border-[#f7d7b0]/70 dark:border-white/10 p-5 sm:p-6 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-3 space-y-1">
              <p className="text-[11px] font-mono font-bold tracking-[0.2em] uppercase text-[#f15e1c]">
                {tPhrase("PEOPLE FIRST")}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-display leading-tight">
                {tPhrase("Benefits & Perks")}
              </h2>
            </div>

            <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
              {perks.map((perk) => {
                const Icon = perk.icon;
                return (
                  <div
                    key={perk.label}
                    className="rounded-2xl bg-white dark:bg-[#16221d] border border-[#f7d7b0]/60 dark:border-white/10 p-4 text-center flex flex-col items-center justify-center gap-2.5 shadow-2xs"
                  >
                    <Icon className={`w-6 h-6 ${perk.color}`} />
                    <span className="text-xs font-bold leading-snug">{tPhrase(perk.label)}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 5 — OPEN POSITIONS */}
        <section id="open-positions" className="scroll-mt-24 space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-[11px] font-mono font-bold tracking-[0.2em] uppercase text-[#f15e1c]">
                {tPhrase("JOIN OUR TEAM")}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-display">
                {tPhrase("Open Positions")}
              </h2>
            </div>
            <div className="flex items-center gap-4">
              {initialJobs.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowFilters((p) => !p)}
                  className="text-xs font-semibold text-[#4a5c55] dark:text-[#d3eee4] hover:text-[#f15e1c] cursor-pointer"
                >
                  {showFilters ? tPhrase("Hide Filters") : tPhrase("Filter Roles")}
                </button>
              )}
              <a
                href="#apply"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#f15e1c] hover:underline"
              >
                {tPhrase("View All Roles")} <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {showFilters && initialJobs.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 p-4 rounded-2xl bg-white dark:bg-[#1e2d27] border border-[#f7d7b0] dark:border-white/10">
              <div className="relative">
                <Search className="w-4 h-4 text-[#4a5c55] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={tPhrase("Search roles...")}
                  className="w-full ps-9 pe-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-xs"
                />
              </div>
              <select value={department} onChange={(e) => setDepartment(e.target.value)} className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-xs">
                <option value="">{tPhrase("All Departments")}</option>
                {departments.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
              <select value={employmentType} onChange={(e) => setEmploymentType(e.target.value)} className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-xs">
                <option value="">{tPhrase("All Employment Types")}</option>
                {employmentTypes.map((et) => <option key={et} value={et}>{et}</option>)}
              </select>
              <select value={workMode} onChange={(e) => setWorkMode(e.target.value)} className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-xs">
                <option value="">{tPhrase("All Work Modes")}</option>
                {workModes.map((wm) => <option key={wm} value={wm}>{wm}</option>)}
              </select>
              <select value={experienceLevel} onChange={(e) => setExperienceLevel(e.target.value)} className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-xs">
                <option value="">{tPhrase("All Experience Levels")}</option>
                {experienceLevels.map((el) => <option key={el} value={el}>{el}</option>)}
              </select>
              {hasFilters && (
                <button
                  type="button"
                  onClick={() => { setQuery(""); setDepartment(""); setEmploymentType(""); setWorkMode(""); setExperienceLevel(""); }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#f15e1c] sm:col-span-2 lg:col-span-5 w-fit"
                >
                  <X className="w-3.5 h-3.5" /> {tPhrase("Clear filters")}
                </button>
              )}
            </div>
          )}

          <div className="rounded-3xl bg-white dark:bg-[#1e2d27] border border-[#f7d7b0]/80 dark:border-white/10 shadow-sm overflow-hidden divide-y divide-[#f7d7b0]/60 dark:divide-white/10">
            {filteredJobs.length === 0 ? (
              <div className="p-8 sm:p-10 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#fcebd7] dark:bg-white/10 text-[#f15e1c] flex items-center justify-center mx-auto">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold font-display">
                  {initialJobs.length === 0
                    ? tPhrase("No Active Vacancies Right Now")
                    : tPhrase("No Positions Match Your Filters")}
                </h3>
                <p className="text-xs sm:text-sm text-[#4a5c55] dark:text-[#d3eee4] max-w-lg mx-auto">
                  {tPhrase("Submit a general application below and our recruitment team will review your profile for upcoming opportunities.")}
                </p>
                <div className="pt-1">
                  <Button variant="primary" size="sm" onClick={() => scrollTo("apply")} rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                    {tPhrase("Submit General Application")}
                  </Button>
                </div>
              </div>
            ) : (
              filteredJobs.map((job) => {
                const skills = Array.isArray(job.required_skills) ? job.required_skills.filter(Boolean) : [];
                const visibleSkills = skills.slice(0, 6);
                const extraSkills = skills.length - visibleSkills.length;
                return (
                  <div
                    key={job.id}
                    className="px-5 sm:px-7 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 hover:bg-[#FEFAF5] dark:hover:bg-white/5 transition-colors group"
                  >
                    <div className="flex items-start gap-4 min-w-0 flex-1">
                      <div className="w-10 h-10 rounded-full bg-[#fcebd7] dark:bg-white/10 text-[#f15e1c] flex items-center justify-center shrink-0 mt-0.5">
                        <Code2 className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <h3 className="text-sm sm:text-base font-bold font-display">
                          <Link href={`/${locale}/careers/${job.slug}`} className="hover:text-[#f15e1c] transition-colors">
                            {job.title}
                          </Link>
                        </h3>
                        {job.short_description && (
                          <p className="text-xs sm:text-sm text-[#4a5c55] dark:text-[#d3eee4] line-clamp-2">
                            {job.short_description}
                          </p>
                        )}
                        <p className="text-xs text-[#4a5c55] dark:text-[#d3eee4]">
                          {job.department} &bull; {job.employment_type} &bull; {job.work_mode} / {job.location}
                          {job.experience_level ? <> &bull; <span className="font-semibold text-[#1b2823] dark:text-white">{job.experience_level}</span></> : null}
                          {job.openings ? <> &bull; {job.openings} {job.openings === 1 ? "Opening" : "Openings"}</> : null}
                        </p>
                        {visibleSkills.length > 0 && (
                          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                            {visibleSkills.map((skill) => (
                              <span
                                key={skill}
                                className="px-2 py-0.5 rounded-full bg-[#fcebd7]/60 dark:bg-white/10 text-[#1b2823] dark:text-[#ffffff] border border-[#f7d7b0] dark:border-white/15 text-[11px] font-medium"
                              >
                                {skill}
                              </span>
                            ))}
                            {extraSkills > 0 && (
                              <Link
                                href={`/${locale}/careers/${job.slug}`}
                                className="px-2 py-0.5 rounded-full bg-[#FEFAF5] dark:bg-white/5 text-[#f15e1c] border border-[#f7d7b0] dark:border-white/15 text-[11px] font-semibold hover:underline"
                              >
                                +{extraSkills} more
                              </Link>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-4 shrink-0 self-start sm:self-center">
                      <Link
                        href={`/${locale}/careers/${job.slug}`}
                        className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#4a5c55] dark:text-[#d3eee4] hover:text-[#f15e1c] transition-colors"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleApplyForJob(job)}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#f15e1c] hover:underline shrink-0 cursor-pointer"
                      >
                        <span>{tPhrase("Apply Now")}</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* SECTION 6 — LIFE AT ARAV / CULTURE GALLERY */}
        <section id="culture-gallery" className="scroll-mt-24 space-y-4">
          <div className="flex items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-[11px] font-mono font-bold tracking-[0.2em] uppercase text-[#f15e1c]">
                {tPhrase("LIFE AT ARAV")}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-display">
                {tPhrase("A Glimpse of Our Culture")}
              </h2>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollGallery("prev")}
                aria-label="Previous culture photo"
                className="w-10 h-10 rounded-full bg-white dark:bg-[#1e2d27] border border-[#f7d7b0] dark:border-white/15 flex items-center justify-center hover:border-[#f15e1c] cursor-pointer transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollGallery("next")}
                aria-label="Next culture photo"
                className="w-10 h-10 rounded-full bg-[#f15e1c] hover:bg-[#d8480d] text-white flex items-center justify-center cursor-pointer transition-colors shadow-sm"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={galleryRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 scrollbar-none"
          >
            {CULTURE_IMAGES.map((img) => (
              <div
                key={img.src}
                className="relative min-w-[82%] sm:min-w-[46%] lg:min-w-[31%] xl:min-w-[24%] aspect-[4/3] rounded-2xl overflow-hidden border border-[#f7d7b0]/70 dark:border-white/10 shadow-sm snap-start bg-white shrink-0"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 82vw, (max-width: 1024px) 46vw, 25vw"
                  className="object-cover object-top hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 7 — OUR HIRING PROCESS */}
        <section className="space-y-5">
          <div className="space-y-1">
            <p className="text-[11px] font-mono font-bold tracking-[0.2em] uppercase text-[#f15e1c]">
              {tPhrase("HOW TO JOIN")}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display">
              {tPhrase("Our Hiring Process")}
            </h2>
          </div>

          <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {hiringSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.num} className="relative z-10 flex flex-col items-center text-center gap-3">
                  <div className="w-14 h-14 rounded-full bg-[#fcebd7] dark:bg-[#1e2d27] border-2 border-[#FEFAF5] dark:border-[#16221d] text-[#f15e1c] flex items-center justify-center shadow-xs">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-extrabold font-display">
                    {step.num}. {tPhrase(step.title)}
                  </h3>
                  <p className="text-xs text-[#4a5c55] dark:text-[#d3eee4] max-w-[200px] leading-relaxed">
                    {tPhrase(step.desc)}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 8 — FINAL ORANGE CTA BANNER */}
        <section className="rounded-3xl bg-gradient-to-r from-[#f15e1c] via-[#f46b28] to-[#ff8b42] text-white p-5 sm:p-7 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold font-display leading-tight">
                {tPhrase("Ready to Build What's Next?")}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-white/95 leading-relaxed">
                {tPhrase("Explore opportunities, work on impactful products, and grow your career with Arav Innovations.")}
              </p>
            </div>
            <div className="lg:col-span-3 flex lg:justify-end">
              <button
                type="button"
                onClick={() => scrollTo("open-positions")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#f15e1c] hover:bg-[#fef4e8] text-sm font-bold shadow-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{tPhrase("Explore Open Roles")}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* APPLICATION FORM (Preserves full Phase 2 recruitment backend) */}
        <section id="apply" className="scroll-mt-24 rounded-3xl bg-white dark:bg-[#1e2d27] border border-[#f7d7b0] dark:border-white/10 p-5 sm:p-7 shadow-sm">
          <div className="max-w-3xl space-y-2 mb-5">
            <p className="text-[11px] font-mono font-bold tracking-[0.2em] uppercase text-[#f15e1c]">
              {tPhrase("APPLY NOW")}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display">
              {tPhrase("Submit Your Application")}
            </h2>
            <p className="text-sm text-[#4a5c55] dark:text-[#d3eee4]">
              {tPhrase("Complete the form below and attach your resume (PDF, DOC, or DOCX, max 5 MB).")}
            </p>
          </div>

          {!storageConfigured && (
            <div role="alert" className="mb-6 p-4 rounded-2xl bg-[#f7d7b0]/40 dark:bg-[#f15e1c]/10 border border-[#f15e1c]/40 flex items-start gap-3 text-sm">
              <AlertCircle className="w-5 h-5 text-[#f15e1c] shrink-0 mt-0.5" />
              <p>
                {tPhrase("Online resume storage is awaiting final environment configuration. Please check back shortly or reach out via our contact page.")}
              </p>
            </div>
          )}

          {successMsg && (
            <div role="status" aria-live="polite" className="mb-6 p-5 rounded-2xl bg-[#2e936f]/10 border border-[#2e936f]/40 flex items-start gap-3 text-sm">
              <CheckCircle2 className="w-5 h-5 text-[#2e936f] shrink-0 mt-0.5" />
              <p className="font-medium leading-relaxed">{successMsg}</p>
            </div>
          )}

          {errorMsg && (
            <div role="alert" aria-live="assertive" className="mb-6 p-4 rounded-2xl bg-[#f15e1c]/10 border border-[#f15e1c]/40 flex items-start gap-3 text-sm">
              <AlertCircle className="w-5 h-5 text-[#f15e1c] shrink-0 mt-0.5" />
              <p className="font-medium">{errorMsg}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="career-full-name" className="block text-xs font-bold mb-1.5">
                  {tPhrase("Full Name")} <span className="text-[#f15e1c]">*</span>
                </label>
                <input id="career-full-name" type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-sm focus:outline-none focus:ring-2 focus:ring-[#f15e1c]" />
              </div>
              <div>
                <label htmlFor="career-email" className="block text-xs font-bold mb-1.5">
                  {tPhrase("Email Address")} <span className="text-[#f15e1c]">*</span>
                </label>
                <input id="career-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-sm focus:outline-none focus:ring-2 focus:ring-[#f15e1c]" />
              </div>
              <div>
                <label htmlFor="career-phone" className="block text-xs font-bold mb-1.5">
                  {tPhrase("Phone Number (with country code)")} <span className="text-[#f15e1c]">*</span>
                </label>
                <input id="career-phone" type="tel" required placeholder="+91 9876543210" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-sm focus:outline-none focus:ring-2 focus:ring-[#f15e1c]" />
              </div>
              <div>
                <label htmlFor="career-position" className="block text-xs font-bold mb-1.5">
                  {tPhrase("Position Applied For")} <span className="text-[#f15e1c]">*</span>
                </label>
                <select id="career-position" required value={selectedJobId} onChange={(e) => setSelectedJobId(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-sm focus:outline-none focus:ring-2 focus:ring-[#f15e1c]">
                  {initialJobs.length === 0 ? (
                    <option value="">{tPhrase("No active vacancies available")}</option>
                  ) : (
                    <>
                      <option value="" disabled>{tPhrase("Select an available position")}</option>
                      {initialJobs.map((j) => (
                        <option key={j.id} value={j.id}>{j.title} ({j.department})</option>
                      ))}
                    </>
                  )}
                </select>
              </div>
              <div>
                <label htmlFor="career-location" className="block text-xs font-bold mb-1.5">
                  {tPhrase("Current Location")} <span className="text-[#f15e1c]">*</span>
                </label>
                <LocationAutocomplete
                  id="career-location"
                  value={location}
                  onChange={(formatted) => setLocation(formatted)}
                  required
                />
              </div>
              <div>
                <label htmlFor="career-experience" className="block text-xs font-bold mb-1.5">
                  {tPhrase("Total Experience / Fresher Status")} <span className="text-[#f15e1c]">*</span>
                </label>
                <input id="career-experience" type="text" required placeholder="e.g., Fresher or 4 years" value={experience} onChange={(e) => setExperience(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-sm focus:outline-none focus:ring-2 focus:ring-[#f15e1c]" />
              </div>
            </div>

            <div>
              <label htmlFor="career-resume" className="block text-xs font-bold mb-1.5">
                {tPhrase("Resume Upload (PDF, DOC, DOCX — max 5 MB)")} <span className="text-[#f15e1c]">*</span>
              </label>
              <label htmlFor="career-resume" className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-4 rounded-2xl border-2 border-dashed border-[#f7d7b0] dark:border-white/20 bg-[#FEFAF5] dark:bg-[#16221d] hover:border-[#f15e1c] transition-colors cursor-pointer">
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
              <input id="career-resume" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={handleFileChange} className="sr-only" />
            </div>

            <div>
              <label htmlFor="career-intro" className="block text-xs font-bold mb-1.5">
                {tPhrase("Short Introduction / Cover Letter")} <span className="text-[#f15e1c]">*</span>
              </label>
              <textarea id="career-intro" required rows={4} value={introduction} onChange={(e) => setIntroduction(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-sm focus:outline-none focus:ring-2 focus:ring-[#f15e1c]" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="career-linkedin" className="block text-xs font-bold mb-1.5">{tPhrase("LinkedIn Profile URL")}</label>
                <input id="career-linkedin" type="url" placeholder="https://linkedin.com/in/..." value={linkedinUrl} onChange={(e) => setLinkedinUrl(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-sm focus:outline-none focus:ring-2 focus:ring-[#f15e1c]" />
              </div>
              <div>
                <label htmlFor="career-portfolio" className="block text-xs font-bold mb-1.5">{tPhrase("Portfolio / Website URL")}</label>
                <input id="career-portfolio" type="url" placeholder="https://..." value={portfolioUrl} onChange={(e) => setPortfolioUrl(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-sm focus:outline-none focus:ring-2 focus:ring-[#f15e1c]" />
              </div>
              <div>
                <label htmlFor="career-github" className="block text-xs font-bold mb-1.5">{tPhrase("GitHub Profile URL")}</label>
                <input id="career-github" type="url" placeholder="https://github.com/..." value={githubUrl} onChange={(e) => setGithubUrl(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-sm focus:outline-none focus:ring-2 focus:ring-[#f15e1c]" />
              </div>
            </div>

            <div>
              <label htmlFor="career-extra" className="block text-xs font-bold mb-1.5">{tPhrase("Additional Information")}</label>
              <textarea id="career-extra" rows={2} value={additionalInfo} onChange={(e) => setAdditionalInfo(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-sm focus:outline-none focus:ring-2 focus:ring-[#f15e1c]" />
            </div>

            <label className="flex items-start gap-3 text-xs text-[#4a5c55] dark:text-[#d3eee4] cursor-pointer">
              <input type="checkbox" checked={privacyAccepted} onChange={(e) => setPrivacyAccepted(e.target.checked)} className="mt-0.5 accent-[#f15e1c] w-4 h-4 shrink-0" />
              <span>
                {tPhrase("I understand that my application details and uploaded resume will be processed solely for recruitment review and stored securely with restricted administrator access.")}{" "}
                <Link href={`/${locale}/privacy-policy`} className="text-[#f15e1c] underline">{tPhrase("Privacy Policy")}</Link>
              </span>
            </label>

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
          </form>
        </section>
      </div>
    </div>
  );
}
