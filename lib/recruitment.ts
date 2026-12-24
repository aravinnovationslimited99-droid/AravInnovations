import { randomUUID } from "crypto";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { isSupabaseServiceConfigured } from "@/lib/supabase/config";

export const APPLICATION_STATUSES = [
  "New Application",
  "Shortlisted",
  "Interviewed",
  "Rejected / Not Selected",
  "Offered",
] as const;

export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export const WORK_MODES = ["Remote", "Hybrid", "On-site"] as const;
export type WorkMode = (typeof WORK_MODES)[number];

export const EMPLOYMENT_TYPES = [
  "Full-Time",
  "Part-Time",
  "Contract",
  "Internship",
] as const;

export const RESUME_BUCKET = "recruitment-resumes";
export const MAX_RESUME_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export const ALLOWED_RESUME_EXTENSIONS = [".pdf", ".doc", ".docx"] as const;
export const ALLOWED_RESUME_MIMES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
] as const;

export interface JobListing {
  id: string;
  title: string;
  slug: string;
  department: string;
  employment_type: string;
  work_mode: WorkMode;
  location: string;
  experience_level: string;
  short_description: string;
  full_description: string;
  responsibilities: string[];
  required_skills: string[];
  qualifications: string[];
  openings: number | null;
  application_deadline: string | null;
  status: "draft" | "published" | "closed";
  linkedin_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface JobApplication {
  id: string;
  job_id: string | null;
  position_title: string;
  full_name: string;
  email: string;
  phone: string;
  location: string;
  experience: string;
  introduction: string;
  linkedin_url: string | null;
  portfolio_url: string | null;
  github_url: string | null;
  additional_information: string | null;
  resume_storage_path: string;
  resume_original_name: string;
  resume_mime_type: string;
  resume_size_bytes: number;
  application_status: ApplicationStatus;
  idempotency_key: string | null;
  created_at: string;
  updated_at: string;
}

export interface StatusHistoryEntry {
  id: string;
  application_id: string;
  previous_status: string | null;
  new_status: ApplicationStatus;
  changed_by: string;
  notes: string | null;
  created_at: string;
}

export interface InternalNote {
  id: string;
  application_id: string;
  admin_user_id: string;
  admin_email: string;
  note: string;
  created_at: string;
  updated_at: string;
}

export interface RecruitmentStats {
  totalApplications: number;
  newApplications: number;
  shortlisted: number;
  interviewed: number;
  rejected: number;
  offered: number;
  activeJobs: number;
}

export function slugifyJobTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

export function sanitizeHttpUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function validateResumeFile(file: File): { ok: true; ext: string } | { ok: false; error: string } {
  if (!file || typeof file.size !== "number" || file.size === 0) {
    return { ok: false, error: "Please attach a valid resume file." };
  }
  if (file.size > MAX_RESUME_SIZE_BYTES) {
    return { ok: false, error: "Resume file size must be 5 MB or less." };
  }

  const originalName = (file.name || "").toLowerCase();
  const ext = ALLOWED_RESUME_EXTENSIONS.find((e) => originalName.endsWith(e));
  if (!ext) {
    return { ok: false, error: "Unsupported file format. Please upload a PDF, DOC, or DOCX file." };
  }

  const mime = (file.type || "").toLowerCase();
  if (mime && !(ALLOWED_RESUME_MIMES as readonly string[]).includes(mime)) {
    return { ok: false, error: "Invalid resume MIME type. Please upload a PDF, DOC, or DOCX document." };
  }

  return { ok: true, ext };
}

export function generateSafeResumePath(ext: string): string {
  return `resumes/${randomUUID()}${ext}`;
}

export async function getPublishedJobs(filters?: {
  department?: string;
  employment_type?: string;
  work_mode?: string;
  experience_level?: string;
  q?: string;
}): Promise<{ jobs: JobListing[]; configured: boolean }> {
  if (!isSupabaseServiceConfigured()) {
    return { jobs: [], configured: false };
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return { jobs: [], configured: false };
  }

  try {
    let query = supabase
      .from("recruitment_jobs")
      .select("*")
      .eq("status", "published")
      .order("created_at", { ascending: false });

    if (filters?.department) query = query.eq("department", filters.department);
    if (filters?.employment_type) query = query.eq("employment_type", filters.employment_type);
    if (filters?.work_mode) query = query.eq("work_mode", filters.work_mode);
    if (filters?.experience_level) query = query.eq("experience_level", filters.experience_level);

    const { data, error } = await query;
    if (error || !data) {
      return { jobs: [], configured: true };
    }

    let jobs = (data as JobListing[]).map(normalizeJob);
    if (filters?.q) {
      const needle = filters.q.toLowerCase().trim();
      jobs = jobs.filter(
        (j) =>
          j.title.toLowerCase().includes(needle) ||
          j.department.toLowerCase().includes(needle) ||
          j.short_description.toLowerCase().includes(needle) ||
          j.location.toLowerCase().includes(needle) ||
          j.required_skills.some((s) => s.toLowerCase().includes(needle))
      );
    }

    return { jobs, configured: true };
  } catch {
    return { jobs: [], configured: true };
  }
}

export async function getPublishedJobBySlug(slug: string): Promise<JobListing | null> {
  if (!isSupabaseServiceConfigured()) return null;
  const supabase = getSupabaseAdmin();
  if (!supabase) return null;

  try {
    const { data, error } = await supabase
      .from("recruitment_jobs")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle();

    if (error || !data) return null;
    return normalizeJob(data as JobListing);
  } catch {
    return null;
  }
}

export function normalizeJob(raw: any): JobListing {
  return {
    id: String(raw.id),
    title: String(raw.title || ""),
    slug: String(raw.slug || ""),
    department: String(raw.department || ""),
    employment_type: String(raw.employment_type || "Full-Time"),
    work_mode: (WORK_MODES.includes(raw.work_mode) ? raw.work_mode : "Hybrid") as WorkMode,
    location: String(raw.location || ""),
    experience_level: String(raw.experience_level || ""),
    short_description: String(raw.short_description || ""),
    full_description: String(raw.full_description || ""),
    responsibilities: Array.isArray(raw.responsibilities) ? raw.responsibilities.map(String) : [],
    required_skills: Array.isArray(raw.required_skills) ? raw.required_skills.map(String) : [],
    qualifications: Array.isArray(raw.qualifications) ? raw.qualifications.map(String) : [],
    openings: typeof raw.openings === "number" ? raw.openings : null,
    application_deadline: raw.application_deadline ? String(raw.application_deadline) : null,
    status: raw.status === "published" || raw.status === "closed" ? raw.status : "draft",
    linkedin_url: raw.linkedin_url ? String(raw.linkedin_url) : null,
    created_at: String(raw.created_at || new Date().toISOString()),
    updated_at: String(raw.updated_at || new Date().toISOString()),
  };
}

export async function createResumeSignedUrl(storagePath: string, expiresInSeconds = 300): Promise<string | null> {
  if (!isSupabaseServiceConfigured()) return null;
  const supabase = getSupabaseAdmin();
  if (!supabase) return null;

  try {
    const { data, error } = await supabase.storage
      .from(RESUME_BUCKET)
      .createSignedUrl(storagePath, expiresInSeconds);

    if (error || !data?.signedUrl) return null;
    return data.signedUrl;
  } catch {
    return null;
  }
}

export async function getRecruitmentStats(): Promise<RecruitmentStats> {
  const empty: RecruitmentStats = {
    totalApplications: 0,
    newApplications: 0,
    shortlisted: 0,
    interviewed: 0,
    rejected: 0,
    offered: 0,
    activeJobs: 0,
  };
  if (!isSupabaseServiceConfigured()) return empty;
  const supabase = getSupabaseAdmin();
  if (!supabase) return empty;

  try {
    const [appsRes, jobsRes] = await Promise.all([
      supabase.from("recruitment_applications").select("application_status"),
      supabase.from("recruitment_jobs").select("id").eq("status", "published"),
    ]);

    const rows = (appsRes.data || []) as Array<{ application_status: ApplicationStatus }>;
    return {
      totalApplications: rows.length,
      newApplications: rows.filter((r) => r.application_status === "New Application").length,
      shortlisted: rows.filter((r) => r.application_status === "Shortlisted").length,
      interviewed: rows.filter((r) => r.application_status === "Interviewed").length,
      rejected: rows.filter((r) => r.application_status === "Rejected / Not Selected").length,
      offered: rows.filter((r) => r.application_status === "Offered").length,
      activeJobs: (jobsRes.data || []).length,
    };
  } catch {
    return empty;
  }
}
