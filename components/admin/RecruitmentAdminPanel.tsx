"use client";

import * as React from "react";
import Link from "next/link";
import {
  Briefcase,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileText,
  Loader2,
  Plus,
  Search,
  Trash2,
  Users2,
  X,
  AlertCircle,
  ArrowLeft,
  Edit3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  APPLICATION_STATUSES,
  EMPLOYMENT_TYPES,
  WORK_MODES,
  type ApplicationStatus,
  type InternalNote,
  type JobApplication,
  type JobListing,
  type RecruitmentStats,
  type StatusHistoryEntry,
} from "@/lib/recruitment";

interface RecruitmentAdminPanelProps {
  locale: string;
  adminEmail: string;
}

export function RecruitmentAdminPanel({ locale, adminEmail }: RecruitmentAdminPanelProps) {
  const [tab, setTab] = React.useState<"applications" | "jobs">("applications");
  const [configured, setConfigured] = React.useState(true);
  const [loading, setLoading] = React.useState(true);
  const [toast, setToast] = React.useState<string | null>(null);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  const [stats, setStats] = React.useState<RecruitmentStats>({
    totalApplications: 0,
    newApplications: 0,
    shortlisted: 0,
    interviewed: 0,
    rejected: 0,
    offered: 0,
    activeJobs: 0,
  });

  // Applications state
  const [applications, setApplications] = React.useState<JobApplication[]>([]);
  const [totalApps, setTotalApps] = React.useState(0);
  const [page, setPage] = React.useState(1);
  const [appSearch, setAppSearch] = React.useState("");
  const [appStatusFilter, setAppStatusFilter] = React.useState("");
  const [appJobFilter, setAppJobFilter] = React.useState("");
  const [appDateFrom, setAppDateFrom] = React.useState("");
  const [sortAsc, setSortAsc] = React.useState(false);

  // Selected candidate drawer
  const [selectedApp, setSelectedApp] = React.useState<JobApplication | null>(null);
  const [appHistory, setAppHistory] = React.useState<StatusHistoryEntry[]>([]);
  const [appNotes, setAppNotes] = React.useState<InternalNote[]>([]);
  const [appInterviews, setAppInterviews] = React.useState<Array<{
    id: string;
    round_name: string;
    scheduled_at: string;
    interviewer_name: string;
    interview_mode: string;
    meeting_link?: string;
    status: string;
  }>>([]);
  const [appOffers, setAppOffers] = React.useState<Array<{
    id: string;
    offered_role: string;
    fixed_component: number;
    variable_component: number;
    currency: string;
    joining_date: string;
    status: string;
  }>>([]);
  const [interviewForm, setInterviewForm] = React.useState({
    round_name: "Technical Round 1",
    scheduled_at: "",
    interviewer_name: "",
    interview_mode: "Video",
    meeting_link: "",
  });
  const [offerForm, setOfferForm] = React.useState({
    offered_role: "",
    fixed_component: "",
    variable_component: "0",
    currency: "INR",
    joining_date: "",
  });
  const [statusNote, setStatusNote] = React.useState("");
  const [newStatus, setNewStatus] = React.useState<ApplicationStatus>("New Application");
  const [newNote, setNewNote] = React.useState("");
  const [resumeLoading, setResumeLoading] = React.useState(false);

  // Jobs state
  const [jobs, setJobs] = React.useState<JobListing[]>([]);
  const [showJobForm, setShowJobForm] = React.useState(false);
  const [editingJobId, setEditingJobId] = React.useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = React.useState<string | null>(null);
  const [jobForm, setJobForm] = React.useState({
    title: "",
    department: "",
    employment_type: "Full-Time",
    work_mode: "Hybrid",
    location: "",
    experience_level: "",
    short_description: "",
    full_description: "",
    responsibilities: "",
    required_skills: "",
    qualifications: "",
    openings: "",
    application_deadline: "",
    status: "draft",
    linkedin_url: "",
  });

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  const loadJobs = React.useCallback(async () => {
    try {
      const res = await fetch("/api/admin/recruitment/jobs");
      if (!res.ok) return;
      const data = await res.json();
      setJobs(data.jobs || []);
      if (data.configured === false) setConfigured(false);
    } catch {
      // ignore
    }
  }, []);

  const loadApplications = React.useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const params = new URLSearchParams({
        page: String(page),
        page_size: "15",
        sort: sortAsc ? "asc" : "desc",
      });
      if (appSearch.trim()) params.set("q", appSearch.trim());
      if (appStatusFilter) params.set("status", appStatusFilter);
      if (appJobFilter) params.set("job_id", appJobFilter);
      if (appDateFrom) params.set("date_from", appDateFrom);

      const res = await fetch(`/api/admin/recruitment/applications?${params.toString()}`);
      if (!res.ok) {
        setErrorMsg("Failed to load applications. Ensure you are signed in as an administrator.");
        return;
      }
      const data = await res.json();
      setApplications(data.applications || []);
      setTotalApps(data.total || 0);
      if (data.stats) setStats(data.stats);
      if (data.configured === false) setConfigured(false);
    } catch {
      setErrorMsg("Network error loading applications.");
    } finally {
      setLoading(false);
    }
  }, [page, sortAsc, appSearch, appStatusFilter, appJobFilter, appDateFrom]);

  React.useEffect(() => {
    loadJobs();
  }, [loadJobs]);

  React.useEffect(() => {
    loadApplications();
  }, [loadApplications]);

  const openCandidateDetail = async (app: JobApplication) => {
    setSelectedApp(app);
    setNewStatus(app.application_status);
    setStatusNote("");
    setNewNote("");
    try {
      const [detailRes, intRes, offRes] = await Promise.all([
        fetch(`/api/admin/recruitment/applications/${app.id}`),
        fetch(`/api/admin/recruitment/applications/${app.id}/interviews`),
        fetch(`/api/admin/recruitment/applications/${app.id}/offers`),
      ]);
      if (detailRes.ok) {
        const data = await detailRes.json();
        setSelectedApp(data.application);
        setAppHistory(data.history || []);
        setAppNotes(data.notes || []);
      }
      if (intRes.ok) {
        const intData = await intRes.json();
        setAppInterviews(intData.interviews || []);
      }
      if (offRes.ok) {
        const offData = await offRes.json();
        setAppOffers(offData.offers || []);
      }
    } catch {
      // ignore
    }
  };

  const handleStatusUpdate = async () => {
    if (!selectedApp) return;
    try {
      const res = await fetch(`/api/admin/recruitment/applications/${selectedApp.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus, notes: statusNote }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setErrorMsg(err.error || "Failed to update status.");
        return;
      }
      const data = await res.json();
      setSelectedApp(data.application);
      if (data.historyEntry) setAppHistory((prev) => [data.historyEntry, ...prev]);
      setStatusNote("");
      notify("Application status updated.");
      loadApplications();
    } catch {
      setErrorMsg("Network error updating status.");
    }
  };

  const handleAddNote = async () => {
    if (!selectedApp || !newNote.trim()) return;
    try {
      const res = await fetch(`/api/admin/recruitment/applications/${selectedApp.id}/notes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ note: newNote.trim() }),
      });
      if (!res.ok) {
        setErrorMsg("Failed to save internal note.");
        return;
      }
      const saved = await res.json();
      setAppNotes((prev) => [saved, ...prev]);
      setNewNote("");
      notify("Internal note saved.");
    } catch {
      setErrorMsg("Network error saving note.");
    }
  };

  const handleScheduleInterview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedApp || !interviewForm.scheduled_at || !interviewForm.interviewer_name.trim()) return;
    try {
      const res = await fetch(`/api/admin/recruitment/applications/${selectedApp.id}/interviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(interviewForm),
      });
      if (!res.ok) {
        setErrorMsg("Failed to schedule interview.");
        return;
      }
      const data = await res.json();
      if (data.interview) setAppInterviews((prev) => [data.interview, ...prev]);
      setInterviewForm({
        round_name: "Technical Round 1",
        scheduled_at: "",
        interviewer_name: "",
        interview_mode: "Video",
        meeting_link: "",
      });
      notify("Interview scheduled.");
    } catch {
      setErrorMsg("Network error scheduling interview.");
    }
  };

  const handleCreateOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedApp || !offerForm.offered_role.trim() || !offerForm.fixed_component) return;
    try {
      const res = await fetch(`/api/admin/recruitment/applications/${selectedApp.id}/offers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          offered_role: offerForm.offered_role.trim(),
          fixed_component: Number(offerForm.fixed_component),
          variable_component: Number(offerForm.variable_component || 0),
          currency: offerForm.currency,
          joining_date: offerForm.joining_date || undefined,
        }),
      });
      if (!res.ok) {
        setErrorMsg("Failed to create offer.");
        return;
      }
      const data = await res.json();
      if (data.offer) setAppOffers((prev) => [data.offer, ...prev]);
      setOfferForm({
        offered_role: "",
        fixed_component: "",
        variable_component: "0",
        currency: "INR",
        joining_date: "",
      });
      notify("Offer created.");
    } catch {
      setErrorMsg("Network error creating offer.");
    }
  };

  const handleOpenResume = async () => {
    if (!selectedApp) return;
    setResumeLoading(true);
    try {
      const res = await fetch(`/api/admin/recruitment/applications/${selectedApp.id}/resume`);
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) {
        setErrorMsg(data.error || "Could not generate secure resume link.");
        return;
      }
      window.open(data.url, "_blank", "noopener,noreferrer");
    } catch {
      setErrorMsg("Network error fetching resume link.");
    } finally {
      setResumeLoading(false);
    }
  };

  const openCreateJob = () => {
    setEditingJobId(null);
    setJobForm({
      title: "",
      department: "",
      employment_type: "Full-Time",
      work_mode: "Hybrid",
      location: "",
      experience_level: "",
      short_description: "",
      full_description: "",
      responsibilities: "",
      required_skills: "",
      qualifications: "",
      openings: "",
      application_deadline: "",
      status: "draft",
      linkedin_url: "",
    });
    setShowJobForm(true);
  };

  const openEditJob = (job: JobListing) => {
    setEditingJobId(job.id);
    setJobForm({
      title: job.title,
      department: job.department,
      employment_type: job.employment_type,
      work_mode: job.work_mode,
      location: job.location,
      experience_level: job.experience_level,
      short_description: job.short_description,
      full_description: job.full_description,
      responsibilities: job.responsibilities.join("\n"),
      required_skills: job.required_skills.join("\n"),
      qualifications: job.qualifications.join("\n"),
      openings: job.openings !== null ? String(job.openings) : "",
      application_deadline: job.application_deadline || "",
      status: job.status,
      linkedin_url: job.linkedin_url || "",
    });
    setShowJobForm(true);
  };

  const handleSaveJob = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const url = editingJobId
      ? `/api/admin/recruitment/jobs/${editingJobId}`
      : "/api/admin/recruitment/jobs";
    const method = editingJobId ? "PATCH" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(jobForm),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data.error || "Failed to save job listing.");
        return;
      }
      setShowJobForm(false);
      notify(editingJobId ? "Job updated." : "Job created.");
      loadJobs();
      loadApplications();
    } catch {
      setErrorMsg("Network error saving job listing.");
    }
  };

  const handleQuickJobStatus = async (job: JobListing, status: "draft" | "published" | "closed") => {
    try {
      const res = await fetch(`/api/admin/recruitment/jobs/${job.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) {
        setErrorMsg("Failed to update job status.");
        return;
      }
      notify(`Job marked as ${status}.`);
      loadJobs();
      loadApplications();
    } catch {
      setErrorMsg("Network error updating job.");
    }
  };

  const handleDeleteJob = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/recruitment/jobs/${id}`, { method: "DELETE" });
      if (!res.ok) {
        setErrorMsg("Failed to delete job.");
        return;
      }
      setConfirmDeleteId(null);
      notify("Job deleted.");
      loadJobs();
    } catch {
      setErrorMsg("Network error deleting job.");
    }
  };

  const copyJobForLinkedIn = (job: JobListing) => {
    const text = [
      `We're hiring: ${job.title}`,
      `Department: ${job.department}`,
      `Location: ${job.location} (${job.work_mode})`,
      `Type: ${job.employment_type} | Experience: ${job.experience_level}`,
      "",
      job.short_description,
      "",
      `Apply now: https://www.aravinnovations.com/${locale}/careers/${job.slug}`,
    ].join("\n");
    navigator.clipboard?.writeText(text).then(() => notify("Job details copied for LinkedIn."));
  };

  const statusBadgeColor = (status: ApplicationStatus) => {
    switch (status) {
      case "Shortlisted":
        return "bg-[#fab60a]/20 text-[#16221d] dark:text-[#ffec69] border-[#fab60a]/40";
      case "Interviewed":
        return "bg-[#f7d7b0]/60 text-[#16221d] border-[#f15e1c]/40";
      case "Offered":
        return "bg-[#2e936f]/20 text-[#16221d] dark:text-[#d3eee4] border-[#2e936f]/40";
      case "Rejected / Not Selected":
        return "bg-black/5 dark:bg-white/10 text-[#4a5c55] dark:text-white/70 border-black/10 dark:border-white/15";
      default:
        return "bg-[#f15e1c]/15 text-[#f15e1c] border-[#f15e1c]/40";
    }
  };

  const kpis = [
    { label: "Total Applications", value: stats.totalApplications },
    { label: "New Applications", value: stats.newApplications },
    { label: "Shortlisted", value: stats.shortlisted },
    { label: "Interviewed", value: stats.interviewed },
    { label: "Rejected / Not Selected", value: stats.rejected },
    { label: "Offered", value: stats.offered },
    { label: "Active Jobs", value: stats.activeJobs },
  ];

  return (
    <div className="min-h-screen bg-[#FEFAF5] dark:bg-[#16221d] text-[#16221D] dark:text-white px-4 sm:px-6 lg:px-10 py-8">
      <div className="max-w-[1440px] mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#f7d7b0] dark:border-white/10 pb-5">
          <div className="space-y-1">
            <Link
              href={`/${locale}/admin`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4a5c55] dark:text-[#d3eee4] hover:text-[#f15e1c]"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Admin Center
            </Link>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display">
              Recruitment & Applicant Management
            </h1>
            <p className="text-xs text-[#4a5c55] dark:text-[#d3eee4]">
              Signed in as {adminEmail}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant={tab === "applications" ? "primary" : "secondary"}
              size="sm"
              onClick={() => setTab("applications")}
              leftIcon={<Users2 className="w-4 h-4" />}
            >
              Applications
            </Button>
            <Button
              variant={tab === "jobs" ? "primary" : "secondary"}
              size="sm"
              onClick={() => setTab("jobs")}
              leftIcon={<Briefcase className="w-4 h-4" />}
            >
              Jobs ({jobs.length})
            </Button>
          </div>
        </div>

        {!configured && (
          <div role="alert" className="p-4 rounded-2xl bg-[#f7d7b0]/40 dark:bg-[#f15e1c]/10 border border-[#f15e1c]/40 flex items-start gap-3 text-sm">
            <AlertCircle className="w-5 h-5 text-[#f15e1c] shrink-0 mt-0.5" />
            <p>
              Supabase service role credentials are not configured yet. Run{" "}
              <code className="font-mono text-xs">supabase/migrations/20261225000000_create_recruitment_system.sql</code>{" "}
              and set <code className="font-mono text-xs">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
              <code className="font-mono text-xs">SUPABASE_SERVICE_ROLE_KEY</code> to enable live persistence.
            </p>
          </div>
        )}

        {toast && (
          <div role="status" className="p-3 rounded-xl bg-[#2e936f]/15 border border-[#2e936f]/40 text-sm flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#2e936f]" /> {toast}
          </div>
        )}
        {errorMsg && (
          <div role="alert" className="p-3 rounded-xl bg-[#f15e1c]/15 border border-[#f15e1c]/40 text-sm flex items-center justify-between gap-2">
            <span>{errorMsg}</span>
            <button type="button" onClick={() => setErrorMsg(null)} aria-label="Dismiss error"><X className="w-4 h-4" /></button>
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {kpis.map((k) => (
            <div key={k.label} className="p-4 rounded-2xl bg-white dark:bg-[#1e2d27] border border-[#f7d7b0] dark:border-white/10">
              <p className="text-[11px] font-medium text-[#4a5c55] dark:text-[#d3eee4]">{k.label}</p>
              <p className="text-2xl font-extrabold font-display text-[#16221D] dark:text-white mt-1">{k.value}</p>
            </div>
          ))}
        </div>

        {/* APPLICATIONS TAB */}
        {tab === "applications" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 p-4 rounded-2xl bg-white dark:bg-[#1e2d27] border border-[#f7d7b0] dark:border-white/10">
              <div className="relative">
                <Search className="w-4 h-4 absolute top-1/2 -translate-y-1/2 start-3 text-[#4a5c55]" />
                <input
                  type="text"
                  value={appSearch}
                  onChange={(e) => { setPage(1); setAppSearch(e.target.value); }}
                  placeholder="Search name or email..."
                  className="w-full ps-9 pe-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-xs"
                />
              </div>
              <select
                value={appStatusFilter}
                onChange={(e) => { setPage(1); setAppStatusFilter(e.target.value); }}
                className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-xs"
              >
                <option value="">All Statuses</option>
                {APPLICATION_STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <select
                value={appJobFilter}
                onChange={(e) => { setPage(1); setAppJobFilter(e.target.value); }}
                className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-xs"
              >
                <option value="">All Positions</option>
                {jobs.map((j) => (
                  <option key={j.id} value={j.id}>{j.title}</option>
                ))}
              </select>
              <input
                type="date"
                value={appDateFrom}
                onChange={(e) => { setPage(1); setAppDateFrom(e.target.value); }}
                aria-label="Filter from date"
                className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-xs"
              />
              <button
                type="button"
                onClick={() => setSortAsc((p) => !p)}
                className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#16221d] text-xs font-semibold hover:border-[#f15e1c]"
              >
                Date: {sortAsc ? "Oldest First" : "Newest First"}
              </button>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#1e2d27] border border-[#f7d7b0] dark:border-white/10 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#f7d7b0] dark:border-white/10 bg-[#FEFAF5] dark:bg-[#16221d]">
                  <tr>
                    <th className="px-4 py-3 font-bold">Candidate</th>
                    <th className="px-4 py-3 font-bold">Position</th>
                    <th className="px-4 py-3 font-bold">Email</th>
                    <th className="px-4 py-3 font-bold">Experience</th>
                    <th className="px-4 py-3 font-bold">Applied</th>
                    <th className="px-4 py-3 font-bold">Status</th>
                    <th className="px-4 py-3 font-bold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f7d7b0]/40 dark:divide-white/10">
                  {loading ? (
                    <tr>
                      <td colSpan={7} className="px-4 py-8 text-center">
                        <Loader2 className="w-5 h-5 animate-spin inline text-[#f15e1c]" />
                      </td>
                    </tr>
                  ) : applications.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-4 py-10 text-center text-[#4a5c55] dark:text-[#d3eee4]">
                        No applications found.
                      </td>
                    </tr>
                  ) : (
                    (() => {
                      const normEmail = (v?: string) => (v || "").trim().toLowerCase();
                      const normPhone = (v?: string) => (v || "").replace(/\D/g, "");
                      const byEmail = new Map<string, JobApplication[]>();
                      const byPhone = new Map<string, JobApplication[]>();
                      for (const a of applications) {
                        const e = normEmail(a.email);
                        if (e) byEmail.set(e, [...(byEmail.get(e) || []), a]);
                        const p = normPhone(a.phone);
                        if (p.length >= 7) byPhone.set(p, [...(byPhone.get(p) || []), a]);
                      }
                      return applications.map((app) => {
                        const matches = new Set<JobApplication>([
                          ...(byEmail.get(normEmail(app.email)) || []),
                          ...(normPhone(app.phone).length >= 7 ? byPhone.get(normPhone(app.phone)) || [] : []),
                        ]);
                        const otherMatches = Array.from(matches).filter((m) => m.id !== app.id);
                        const isReturning = otherMatches.length > 0;
                        const wasRejected = otherMatches.some((m) => m.application_status === "Rejected / Not Selected");
                        return (
                          <tr key={app.id} className="hover:bg-[#FEFAF5]/60 dark:hover:bg-white/5">
                            <td className="px-4 py-3 font-semibold">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span>{app.full_name}</span>
                                {isReturning && (
                                  <span className="px-1.5 py-0.5 rounded bg-[#f7d7b0]/60 text-[#1b2823] text-[10px] font-bold">
                                    Returning ({matches.size})
                                  </span>
                                )}
                                {wasRejected && (
                                  <span className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 text-[10px] font-bold">
                                    Prev. Rejected
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="px-4 py-3">{app.position_title}</td>
                            <td className="px-4 py-3">{app.email}</td>
                            <td className="px-4 py-3">{app.experience}</td>
                            <td className="px-4 py-3">{new Date(app.created_at).toLocaleDateString()}</td>
                            <td className="px-4 py-3">
                              <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-semibold ${statusBadgeColor(app.application_status)}`}>
                                {app.application_status}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-right">
                              <Button variant="secondary" size="sm" onClick={() => openCandidateDetail(app)}>
                                View Details
                              </Button>
                            </td>
                          </tr>
                        );
                      });
                    })()
                  )}
                </tbody>
              </table>
            </div>

            {totalApps > 15 && (
              <div className="flex items-center justify-end gap-2">
                <Button variant="secondary" size="sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
                  Previous
                </Button>
                <span className="text-xs font-medium">Page {page}</span>
                <Button variant="secondary" size="sm" disabled={page * 15 >= totalApps} onClick={() => setPage((p) => p + 1)}>
                  Next
                </Button>
              </div>
            )}
          </div>
        )}

        {/* JOBS TAB */}
        {tab === "jobs" && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <Button variant="primary" size="sm" onClick={openCreateJob} leftIcon={<Plus className="w-4 h-4" />}>
                Create Job Listing
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {jobs.length === 0 ? (
                <div className="md:col-span-2 p-10 text-center rounded-2xl bg-white dark:bg-[#1e2d27] border border-[#f7d7b0] dark:border-white/10 text-sm text-[#4a5c55] dark:text-[#d3eee4]">
                  No job listings yet. Click &ldquo;Create Job Listing&rdquo; to add a real vacancy.
                </div>
              ) : (
                jobs.map((job) => (
                  <div key={job.id} className="p-5 rounded-2xl bg-white dark:bg-[#1e2d27] border border-[#f7d7b0] dark:border-white/10 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Badge variant="secondary" size="sm">{job.status.toUpperCase()}</Badge>
                        <h3 className="text-lg font-bold font-display mt-1">{job.title}</h3>
                        <p className="text-xs text-[#4a5c55] dark:text-[#d3eee4]">
                          {job.department} • {job.location} • {job.work_mode}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => openEditJob(job)}
                        aria-label={`Edit ${job.title}`}
                        className="p-2 rounded-lg hover:bg-[#FEFAF5] dark:hover:bg-white/10"
                      >
                        <Edit3 className="w-4 h-4 text-[#f15e1c]" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#f7d7b0]/40 dark:border-white/10">
                      {job.status !== "published" && (
                        <Button variant="primary" size="sm" onClick={() => handleQuickJobStatus(job, "published")}>
                          Publish
                        </Button>
                      )}
                      {job.status === "published" && (
                        <Button variant="secondary" size="sm" onClick={() => handleQuickJobStatus(job, "draft")}>
                          Unpublish
                        </Button>
                      )}
                      {job.status !== "closed" && (
                        <Button variant="secondary" size="sm" onClick={() => handleQuickJobStatus(job, "closed")}>
                          Close
                        </Button>
                      )}
                      <Button variant="secondary" size="sm" onClick={() => copyJobForLinkedIn(job)} leftIcon={<Copy className="w-3.5 h-3.5" />}>
                        Copy for LinkedIn
                      </Button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(job.id)}
                        aria-label={`Delete ${job.title}`}
                        className="ms-auto p-2 rounded-lg text-[#f15e1c] hover:bg-[#f15e1c]/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* CANDIDATE DETAIL DRAWER */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-end" role="dialog" aria-modal="true">
          <div className="w-full max-w-2xl bg-white dark:bg-[#16221d] h-full overflow-y-auto p-6 space-y-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#f7d7b0] dark:border-white/10 pb-4">
              <div>
                <h2 className="text-2xl font-extrabold font-display">{selectedApp.full_name}</h2>
                <p className="text-sm text-[#f15e1c] font-semibold">{selectedApp.position_title}</p>
              </div>
              <button type="button" onClick={() => setSelectedApp(null)} aria-label="Close candidate details" className="p-2 rounded-lg hover:bg-[#FEFAF5] dark:hover:bg-white/10">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <p><strong>Email:</strong> {selectedApp.email}</p>
              <p><strong>Phone:</strong> {selectedApp.phone}</p>
              <p><strong>Location:</strong> {selectedApp.location}</p>
              <p><strong>Experience:</strong> {selectedApp.experience}</p>
              <p><strong>Applied:</strong> {new Date(selectedApp.created_at).toLocaleString()}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button variant="primary" size="sm" onClick={handleOpenResume} disabled={resumeLoading} leftIcon={<FileText className="w-4 h-4" />}>
                {resumeLoading ? "Generating Link..." : "Secure Resume Access"}
              </Button>
              {selectedApp.linkedin_url && (
                <a href={selectedApp.linkedin_url} target="_blank" rel="noopener noreferrer">
                  <Button variant="secondary" size="sm" rightIcon={<ExternalLink className="w-3.5 h-3.5" />}>LinkedIn</Button>
                </a>
              )}
              {selectedApp.portfolio_url && (
                <a href={selectedApp.portfolio_url} target="_blank" rel="noopener noreferrer">
                  <Button variant="secondary" size="sm" rightIcon={<ExternalLink className="w-3.5 h-3.5" />}>Portfolio</Button>
                </a>
              )}
              {selectedApp.github_url && (
                <a href={selectedApp.github_url} target="_blank" rel="noopener noreferrer">
                  <Button variant="secondary" size="sm" rightIcon={<ExternalLink className="w-3.5 h-3.5" />}>GitHub</Button>
                </a>
              )}
            </div>

            <div className="space-y-1">
              <h3 className="text-sm font-bold">Candidate Introduction</h3>
              <p className="text-xs leading-relaxed p-4 rounded-xl bg-[#FEFAF5] dark:bg-[#1e2d27] whitespace-pre-line">
                {selectedApp.introduction}
              </p>
            </div>

            {/* Status Update */}
            <div className="p-4 rounded-2xl border border-[#f7d7b0] dark:border-white/10 space-y-3">
              <h3 className="text-sm font-bold">Update Application Status</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as ApplicationStatus)}
                  className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#1e2d27] text-xs"
                >
                  {APPLICATION_STATUSES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="Optional status change note..."
                  value={statusNote}
                  onChange={(e) => setStatusNote(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#1e2d27] text-xs"
                />
              </div>
              <Button variant="primary" size="sm" onClick={handleStatusUpdate}>
                Save Status Change
              </Button>
            </div>

            {/* Status History */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold">Status History</h3>
              <div className="space-y-2">
                {appHistory.map((h) => (
                  <div key={h.id} className="p-3 rounded-xl bg-[#FEFAF5] dark:bg-[#1e2d27] text-xs">
                    <p className="font-semibold">
                      {h.previous_status ? `${h.previous_status} → ` : ""}{h.new_status}
                    </p>
                    <p className="text-[11px] text-[#4a5c55] dark:text-[#d3eee4]">
                      By {h.changed_by} • {new Date(h.created_at).toLocaleString()}
                    </p>
                    {h.notes && <p className="mt-1">{h.notes}</p>}
                  </div>
                ))}
              </div>
            </div>

            {/* Internal Recruiter Notes */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold">Private Internal Recruiter Notes</h3>
              <div className="flex gap-2">
                <textarea
                  rows={2}
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Add a private note (never visible to candidates)..."
                  className="flex-1 px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#1e2d27] text-xs"
                />
                <Button variant="secondary" size="sm" onClick={handleAddNote}>
                  Add Note
                </Button>
              </div>
              <div className="space-y-2">
                {appNotes.map((n) => (
                  <div key={n.id} className="p-3 rounded-xl bg-[#f7d7b0]/25 dark:bg-[#1e2d27] text-xs">
                    <p>{n.note}</p>
                    <p className="text-[11px] text-[#4a5c55] dark:text-[#d3eee4] mt-1">
                      {n.admin_email} • {new Date(n.created_at).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Interview Management */}
            <div className="space-y-3 pt-2 border-t border-[#f7d7b0]/60 dark:border-white/10">
              <h3 className="text-sm font-bold">Interview Rounds ({appInterviews.length})</h3>
              <form onSubmit={handleScheduleInterview} className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <input
                  type="text"
                  required
                  value={interviewForm.round_name}
                  onChange={(e) => setInterviewForm((p) => ({ ...p, round_name: e.target.value }))}
                  placeholder="Round name"
                  className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#1e2d27]"
                />
                <input
                  type="datetime-local"
                  required
                  value={interviewForm.scheduled_at}
                  onChange={(e) => setInterviewForm((p) => ({ ...p, scheduled_at: e.target.value }))}
                  className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#1e2d27]"
                />
                <input
                  type="text"
                  required
                  value={interviewForm.interviewer_name}
                  onChange={(e) => setInterviewForm((p) => ({ ...p, interviewer_name: e.target.value }))}
                  placeholder="Interviewer name"
                  className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#1e2d27]"
                />
                <input
                  type="url"
                  value={interviewForm.meeting_link}
                  onChange={(e) => setInterviewForm((p) => ({ ...p, meeting_link: e.target.value }))}
                  placeholder="Meeting link (optional)"
                  className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#1e2d27]"
                />
                <Button type="submit" variant="secondary" size="sm" className="sm:col-span-2">
                  Schedule Interview
                </Button>
              </form>
              <div className="space-y-2">
                {appInterviews.map((iv) => (
                  <div key={iv.id} className="p-3 rounded-xl bg-[#FEFAF5] dark:bg-[#1e2d27] text-xs flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{iv.round_name} • {iv.interviewer_name}</p>
                      <p className="text-[11px] text-[#4a5c55] dark:text-[#d3eee4]">
                        {new Date(iv.scheduled_at).toLocaleString()} ({iv.interview_mode})
                      </p>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-orange-100 text-[#F15E1C] text-[10px] font-bold uppercase">
                      {iv.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Offers */}
            <div className="space-y-3 pt-2 border-t border-[#f7d7b0]/60 dark:border-white/10">
              <h3 className="text-sm font-bold">Offers ({appOffers.length})</h3>
              <form onSubmit={handleCreateOffer} className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <input
                  type="text"
                  required
                  value={offerForm.offered_role}
                  onChange={(e) => setOfferForm((p) => ({ ...p, offered_role: e.target.value }))}
                  placeholder="Offered role"
                  className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#1e2d27]"
                />
                <input
                  type="number"
                  required
                  value={offerForm.fixed_component}
                  onChange={(e) => setOfferForm((p) => ({ ...p, fixed_component: e.target.value }))}
                  placeholder="Fixed compensation"
                  className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#1e2d27]"
                />
                <input
                  type="text"
                  value={offerForm.currency}
                  onChange={(e) => setOfferForm((p) => ({ ...p, currency: e.target.value }))}
                  placeholder="Currency (INR/AED/USD)"
                  className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#1e2d27]"
                />
                <input
                  type="date"
                  value={offerForm.joining_date}
                  onChange={(e) => setOfferForm((p) => ({ ...p, joining_date: e.target.value }))}
                  className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#1e2d27]"
                />
                <Button type="submit" variant="primary" size="sm" className="sm:col-span-2">
                  Issue Offer
                </Button>
              </form>
              <div className="space-y-2">
                {appOffers.map((of) => (
                  <div key={of.id} className="p-3 rounded-xl bg-[#FEFAF5] dark:bg-[#1e2d27] text-xs flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{of.offered_role}</p>
                      <p className="text-[11px] text-[#4a5c55] dark:text-[#d3eee4]">
                        {of.currency} {of.fixed_component.toLocaleString()} {of.joining_date ? `• Joining ${of.joining_date}` : ""}
                      </p>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-[#2E936F] text-[10px] font-bold uppercase">
                      {of.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* JOB CREATE/EDIT MODAL */}
      {showJobForm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <form
            onSubmit={handleSaveJob}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#16221d] p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#f7d7b0] dark:border-white/10 pb-3">
              <h2 className="text-xl font-bold font-display">
                {editingJobId ? "Edit Job Listing" : "Create Job Listing"}
              </h2>
              <button type="button" onClick={() => setShowJobForm(false)} aria-label="Close job form">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <input required placeholder="Job Title *" value={jobForm.title} onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })} className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#1e2d27]" />
              <input required placeholder="Department *" value={jobForm.department} onChange={(e) => setJobForm({ ...jobForm, department: e.target.value })} className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#1e2d27]" />
              <select value={jobForm.employment_type} onChange={(e) => setJobForm({ ...jobForm, employment_type: e.target.value })} className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#1e2d27]">
                {EMPLOYMENT_TYPES.map((et) => <option key={et} value={et}>{et}</option>)}
              </select>
              <select value={jobForm.work_mode} onChange={(e) => setJobForm({ ...jobForm, work_mode: e.target.value })} className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#1e2d27]">
                {WORK_MODES.map((wm) => <option key={wm} value={wm}>{wm}</option>)}
              </select>
              <input required placeholder="Location *" value={jobForm.location} onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })} className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#1e2d27]" />
              <input required placeholder="Experience Level *" value={jobForm.experience_level} onChange={(e) => setJobForm({ ...jobForm, experience_level: e.target.value })} className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#1e2d27]" />
              <input type="number" min={0} placeholder="Openings (optional)" value={jobForm.openings} onChange={(e) => setJobForm({ ...jobForm, openings: e.target.value })} className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#1e2d27]" />
              <input type="date" placeholder="Deadline" value={jobForm.application_deadline} onChange={(e) => setJobForm({ ...jobForm, application_deadline: e.target.value })} className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#1e2d27]" />
              <select value={jobForm.status} onChange={(e) => setJobForm({ ...jobForm, status: e.target.value })} className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#1e2d27]">
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="closed">Closed</option>
              </select>
              <input type="url" placeholder="LinkedIn Job URL (optional)" value={jobForm.linkedin_url} onChange={(e) => setJobForm({ ...jobForm, linkedin_url: e.target.value })} className="px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#1e2d27]" />
            </div>
            <textarea required rows={2} placeholder="Short description *" value={jobForm.short_description} onChange={(e) => setJobForm({ ...jobForm, short_description: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#1e2d27] text-xs" />
            <textarea rows={3} placeholder="Full description" value={jobForm.full_description} onChange={(e) => setJobForm({ ...jobForm, full_description: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#1e2d27] text-xs" />
            <textarea rows={3} placeholder="Responsibilities (one per line)" value={jobForm.responsibilities} onChange={(e) => setJobForm({ ...jobForm, responsibilities: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#1e2d27] text-xs" />
            <textarea rows={2} placeholder="Required skills (one per line)" value={jobForm.required_skills} onChange={(e) => setJobForm({ ...jobForm, required_skills: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#1e2d27] text-xs" />
            <textarea rows={2} placeholder="Qualifications (one per line)" value={jobForm.qualifications} onChange={(e) => setJobForm({ ...jobForm, qualifications: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-[#f7d7b0] dark:border-white/15 bg-[#FEFAF5] dark:bg-[#1e2d27] text-xs" />
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="secondary" size="sm" onClick={() => setShowJobForm(false)}>Cancel</Button>
              <Button type="submit" variant="primary" size="sm">Save Job</Button>
            </div>
          </form>
        </div>
      )}

      {/* DELETE CONFIRMATION */}
      {confirmDeleteId && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#16221d] p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold font-display">Delete Job Listing?</h3>
            <p className="text-xs text-[#4a5c55] dark:text-[#d3eee4]">
              Existing applications referencing this role will be preserved with their position title intact.
            </p>
            <div className="flex justify-end gap-2">
              <Button variant="secondary" size="sm" onClick={() => setConfirmDeleteId(null)}>Cancel</Button>
              <Button variant="primary" size="sm" onClick={() => handleDeleteJob(confirmDeleteId)}>Confirm Delete</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
