-- =========================================================================
-- ARAV INNOVATIONS — ADMIN CONTROL CENTER ENHANCEMENTS
-- Extends existing submissions, admin_profiles, CMS, and audit logging.
-- =========================================================================

-- 1. Extend public.submissions for Unified Operations Inbox workflow
ALTER TABLE public.submissions
  ADD COLUMN IF NOT EXISTS is_read BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS priority TEXT NOT NULL DEFAULT 'normal'
    CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
  ADD COLUMN IF NOT EXISTS assigned_to TEXT,
  ADD COLUMN IF NOT EXISTS assigned_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS responded_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS responded_by TEXT,
  ADD COLUMN IF NOT EXISTS resolved_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS internal_notes JSONB NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS reference_code TEXT;

-- Backfill reference_code for existing rows
UPDATE public.submissions
SET reference_code = 'ARV-' || UPPER(SUBSTRING(MD5(id) FROM 1 FOR 6))
WHERE reference_code IS NULL;

CREATE INDEX IF NOT EXISTS idx_submissions_unread_date
  ON public.submissions (is_read, submitted_at DESC);
CREATE INDEX IF NOT EXISTS idx_submissions_priority_date
  ON public.submissions (priority, submitted_at DESC);
CREATE INDEX IF NOT EXISTS idx_submissions_assigned
  ON public.submissions (assigned_to);

-- 2. Extend public.admin_profiles for granular RBAC & Employee Administration
ALTER TABLE public.admin_profiles
  DROP CONSTRAINT IF EXISTS admin_profiles_role_check;

ALTER TABLE public.admin_profiles
  ADD CONSTRAINT admin_profiles_role_check
  CHECK (role IN (
    'superadmin',
    'admin',
    'hr_admin',
    'content_manager',
    'marketing_manager',
    'operations_manager',
    'editor',
    'employee'
  ));

ALTER TABLE public.admin_profiles
  ADD COLUMN IF NOT EXISTS department TEXT DEFAULT 'Operations',
  ADD COLUMN IF NOT EXISTS is_active BOOLEAN NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS permissions JSONB NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS invited_by TEXT,
  ADD COLUMN IF NOT EXISTS last_active_at TIMESTAMPTZ;

-- 3. Employee Invitations & Access Requests
CREATE TABLE IF NOT EXISTS public.employee_invitations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  department TEXT NOT NULL DEFAULT 'Engineering',
  role TEXT NOT NULL DEFAULT 'employee',
  permissions JSONB NOT NULL DEFAULT '[]'::jsonb,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'revoked', 'expired')),
  invited_by TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.employee_invitations ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Deny all public access on employee_invitations" ON public.employee_invitations;
CREATE POLICY "Deny all public access on employee_invitations"
  ON public.employee_invitations FOR ALL USING (false) WITH CHECK (false);

-- 4. Dismissed Recommended Actions (persists dismissals without deleting records)
CREATE TABLE IF NOT EXISTS public.admin_dismissed_recommendations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recommendation_key TEXT NOT NULL UNIQUE,
  dismissed_by TEXT NOT NULL,
  dismissed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.admin_dismissed_recommendations ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Deny all public access on admin_dismissed_recommendations" ON public.admin_dismissed_recommendations;
CREATE POLICY "Deny all public access on admin_dismissed_recommendations"
  ON public.admin_dismissed_recommendations FOR ALL USING (false) WITH CHECK (false);

-- 5. Missing indexes & updated_at triggers on existing CMS & Recruitment tables
CREATE INDEX IF NOT EXISTS idx_cms_blocks_updated
  ON public.cms_content_blocks (updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_recruitment_jobs_status_created
  ON public.recruitment_jobs (status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_admin_audit_entity
  ON public.admin_audit_logs (entity_type, entity_id);

CREATE OR REPLACE FUNCTION public.touch_updated_at_generic()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_cms_blocks_updated_at ON public.cms_content_blocks;
CREATE TRIGGER trg_cms_blocks_updated_at
  BEFORE UPDATE ON public.cms_content_blocks
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at_generic();

DROP TRIGGER IF EXISTS trg_recruitment_offers_updated_at ON public.recruitment_offers;
CREATE TRIGGER trg_recruitment_offers_updated_at
  BEFORE UPDATE ON public.recruitment_offers
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at_generic();

DROP TRIGGER IF EXISTS trg_employee_invitations_updated_at ON public.employee_invitations;
CREATE TRIGGER trg_employee_invitations_updated_at
  BEFORE UPDATE ON public.employee_invitations
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at_generic();

-- 6. Public CMS Media Storage Bucket (Images & Videos managed via Admin Media Library)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'cms-media',
  'cms-media',
  true,
  52428800,
  ARRAY[
    'image/webp',
    'image/png',
    'image/jpeg',
    'image/svg+xml',
    'video/mp4',
    'video/webm'
  ]
)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public read access on cms-media" ON storage.objects;
CREATE POLICY "Public read access on cms-media"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'cms-media');
