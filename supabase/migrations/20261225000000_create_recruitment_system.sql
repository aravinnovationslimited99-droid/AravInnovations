-- ============================================================================
-- Arav Innovations — Phase 2: Careers, Recruitment & Applicant Management
-- Migration: 20261225000000_create_recruitment_system.sql
-- Safe, additive migration (does not modify or drop existing tables).
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. Job Listings
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.recruitment_jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  department text NOT NULL,
  employment_type text NOT NULL DEFAULT 'Full-Time',
  work_mode text NOT NULL CHECK (work_mode IN ('Remote', 'Hybrid', 'On-site')),
  location text NOT NULL,
  experience_level text NOT NULL,
  short_description text NOT NULL,
  full_description text NOT NULL DEFAULT '',
  responsibilities jsonb NOT NULL DEFAULT '[]'::jsonb,
  required_skills jsonb NOT NULL DEFAULT '[]'::jsonb,
  qualifications jsonb NOT NULL DEFAULT '[]'::jsonb,
  openings integer CHECK (openings IS NULL OR openings >= 0),
  application_deadline date,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'closed')),
  linkedin_url text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_recruitment_jobs_status ON public.recruitment_jobs(status);
CREATE INDEX IF NOT EXISTS idx_recruitment_jobs_department ON public.recruitment_jobs(department);
CREATE INDEX IF NOT EXISTS idx_recruitment_jobs_slug ON public.recruitment_jobs(slug);

-- ----------------------------------------------------------------------------
-- 2. Candidate Applications
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.recruitment_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id uuid REFERENCES public.recruitment_jobs(id) ON DELETE SET NULL,
  position_title text NOT NULL,
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  location text NOT NULL,
  experience text NOT NULL,
  introduction text NOT NULL,
  linkedin_url text,
  portfolio_url text,
  github_url text,
  additional_information text,
  resume_storage_path text NOT NULL,
  resume_original_name text NOT NULL,
  resume_mime_type text NOT NULL,
  resume_size_bytes integer NOT NULL CHECK (resume_size_bytes > 0 AND resume_size_bytes <= 5242880),
  application_status text NOT NULL DEFAULT 'New Application' CHECK (
    application_status IN (
      'New Application',
      'Shortlisted',
      'Interviewed',
      'Rejected / Not Selected',
      'Offered'
    )
  ),
  idempotency_key text UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_recruitment_apps_job_id ON public.recruitment_applications(job_id);
CREATE INDEX IF NOT EXISTS idx_recruitment_apps_status ON public.recruitment_applications(application_status);
CREATE INDEX IF NOT EXISTS idx_recruitment_apps_email ON public.recruitment_applications(lower(email));
CREATE INDEX IF NOT EXISTS idx_recruitment_apps_created_at ON public.recruitment_applications(created_at DESC);

-- ----------------------------------------------------------------------------
-- 3. Application Status History (Audit Trail)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.recruitment_status_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id uuid NOT NULL REFERENCES public.recruitment_applications(id) ON DELETE CASCADE,
  previous_status text,
  new_status text NOT NULL CHECK (
    new_status IN (
      'New Application',
      'Shortlisted',
      'Interviewed',
      'Rejected / Not Selected',
      'Offered'
    )
  ),
  changed_by text NOT NULL,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_recruitment_history_app_id ON public.recruitment_status_history(application_id, created_at DESC);

-- ----------------------------------------------------------------------------
-- 4. Private Internal Recruiter Notes
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.recruitment_notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id uuid NOT NULL REFERENCES public.recruitment_applications(id) ON DELETE CASCADE,
  admin_user_id text NOT NULL,
  admin_email text NOT NULL,
  note text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_recruitment_notes_app_id ON public.recruitment_notes(application_id, created_at DESC);

-- ----------------------------------------------------------------------------
-- 5. Automatic updated_at Trigger
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.set_recruitment_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_recruitment_jobs_updated_at ON public.recruitment_jobs;
CREATE TRIGGER trg_recruitment_jobs_updated_at
  BEFORE UPDATE ON public.recruitment_jobs
  FOR EACH ROW EXECUTE FUNCTION public.set_recruitment_updated_at();

DROP TRIGGER IF EXISTS trg_recruitment_apps_updated_at ON public.recruitment_applications;
CREATE TRIGGER trg_recruitment_apps_updated_at
  BEFORE UPDATE ON public.recruitment_applications
  FOR EACH ROW EXECUTE FUNCTION public.set_recruitment_updated_at();

DROP TRIGGER IF EXISTS trg_recruitment_notes_updated_at ON public.recruitment_notes;
CREATE TRIGGER trg_recruitment_notes_updated_at
  BEFORE UPDATE ON public.recruitment_notes
  FOR EACH ROW EXECUTE FUNCTION public.set_recruitment_updated_at();

-- ----------------------------------------------------------------------------
-- 6. Row Level Security (RLS)
-- Public users can ONLY read published jobs. All applications, status history,
-- and internal notes are strictly restricted to server-side service_role access.
-- ----------------------------------------------------------------------------
ALTER TABLE public.recruitment_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recruitment_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recruitment_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recruitment_notes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read published jobs" ON public.recruitment_jobs;
CREATE POLICY "Public can read published jobs"
  ON public.recruitment_jobs
  FOR SELECT
  USING (status = 'published');

-- Explicitly deny public direct reads/writes on sensitive tables (service_role bypasses RLS)
DROP POLICY IF EXISTS "No public access to applications" ON public.recruitment_applications;
CREATE POLICY "No public access to applications"
  ON public.recruitment_applications
  FOR ALL
  USING (false)
  WITH CHECK (false);

DROP POLICY IF EXISTS "No public access to status history" ON public.recruitment_status_history;
CREATE POLICY "No public access to status history"
  ON public.recruitment_status_history
  FOR ALL
  USING (false)
  WITH CHECK (false);

DROP POLICY IF EXISTS "No public access to internal notes" ON public.recruitment_notes;
CREATE POLICY "No public access to internal notes"
  ON public.recruitment_notes
  FOR ALL
  USING (false)
  WITH CHECK (false);

-- ----------------------------------------------------------------------------
-- 7. Private Storage Bucket for Resumes (Run in Supabase SQL Editor)
-- Bucket must remain PRIVATE (public = false). Admin access uses signed URLs.
-- ----------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'recruitment-resumes',
  'recruitment-resumes',
  false,
  5242880,
  ARRAY[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]
)
ON CONFLICT (id) DO NOTHING;
