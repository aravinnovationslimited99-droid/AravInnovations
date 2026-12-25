-- ============================================================================
-- Arav Innovations — Centralized CMS, Media Library, Offers, Interviews & Audit
-- Migration: 20261225010000_create_centralized_cms_and_offers.sql
-- Safe, additive migration (does not modify or drop existing tables).
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. Centralized CMS Content Blocks (Draft / Publish / Versioned)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.cms_content_blocks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  content_key text NOT NULL,
  content_type text NOT NULL,
  locale text NOT NULL DEFAULT 'en',
  draft_payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  published_payload jsonb,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  version integer NOT NULL DEFAULT 1,
  updated_by text,
  published_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (content_key, locale)
);

CREATE INDEX IF NOT EXISTS idx_cms_blocks_key_locale ON public.cms_content_blocks(content_key, locale);
CREATE INDEX IF NOT EXISTS idx_cms_blocks_status ON public.cms_content_blocks(status);

-- ----------------------------------------------------------------------------
-- 2. CMS Content Version History
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.cms_content_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  block_id uuid NOT NULL REFERENCES public.cms_content_blocks(id) ON DELETE CASCADE,
  version integer NOT NULL,
  payload jsonb NOT NULL,
  changed_by text NOT NULL,
  change_note text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_cms_versions_block ON public.cms_content_versions(block_id, version DESC);

-- ----------------------------------------------------------------------------
-- 3. Centralized Media Library Metadata
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.cms_media_assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  storage_path text NOT NULL UNIQUE,
  public_url text,
  title text NOT NULL DEFAULT '',
  alt_text text NOT NULL DEFAULT '',
  description text,
  mime_type text NOT NULL,
  size_bytes integer NOT NULL CHECK (size_bytes > 0),
  width integer,
  height integer,
  usage_refs jsonb NOT NULL DEFAULT '[]'::jsonb,
  uploaded_by text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_cms_media_created ON public.cms_media_assets(created_at DESC);

-- ----------------------------------------------------------------------------
-- 4. Recruitment Offers (Confidential — Admin Only)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.recruitment_offers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id uuid NOT NULL REFERENCES public.recruitment_applications(id) ON DELETE CASCADE,
  designation text NOT NULL,
  department text NOT NULL,
  compensation_amount numeric(14, 2) NOT NULL CHECK (compensation_amount >= 0),
  currency text NOT NULL DEFAULT 'INR',
  compensation_period text NOT NULL DEFAULT 'annual' CHECK (compensation_period IN ('annual', 'monthly')),
  fixed_component numeric(14, 2),
  variable_component numeric(14, 2),
  offer_date date,
  expiry_date date,
  joining_date date,
  offer_status text NOT NULL DEFAULT 'Draft' CHECK (
    offer_status IN ('Draft', 'Offered', 'Offer Accepted', 'Offer Declined', 'Withdrawn', 'Joined')
  ),
  internal_notes text,
  created_by text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_recruitment_offers_app ON public.recruitment_offers(application_id);

-- ----------------------------------------------------------------------------
-- 5. Recruitment Interviews (Confidential — Admin Only)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.recruitment_interviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id uuid NOT NULL REFERENCES public.recruitment_applications(id) ON DELETE CASCADE,
  round_name text NOT NULL,
  interview_type text NOT NULL DEFAULT 'Video',
  interview_date date,
  interview_time text,
  interviewer text,
  result text,
  feedback text,
  internal_notes text,
  next_interview_date date,
  created_by text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_recruitment_interviews_app ON public.recruitment_interviews(application_id);

-- ----------------------------------------------------------------------------
-- 6. Admin Audit Log
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.admin_audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_user_id text NOT NULL,
  admin_email text NOT NULL,
  action text NOT NULL,
  entity_type text NOT NULL,
  entity_id text,
  details jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON public.admin_audit_logs(created_at DESC);

-- ----------------------------------------------------------------------------
-- 7. Row Level Security (RLS)
-- ----------------------------------------------------------------------------
ALTER TABLE public.cms_content_blocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cms_content_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cms_media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recruitment_offers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recruitment_interviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_audit_logs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read published CMS blocks" ON public.cms_content_blocks;
CREATE POLICY "Public can read published CMS blocks"
  ON public.cms_content_blocks
  FOR SELECT
  USING (status = 'published');

DROP POLICY IF EXISTS "No public access to CMS versions" ON public.cms_content_versions;
CREATE POLICY "No public access to CMS versions"
  ON public.cms_content_versions FOR ALL USING (false) WITH CHECK (false);

DROP POLICY IF EXISTS "No public access to offers" ON public.recruitment_offers;
CREATE POLICY "No public access to offers"
  ON public.recruitment_offers FOR ALL USING (false) WITH CHECK (false);

DROP POLICY IF EXISTS "No public access to interviews" ON public.recruitment_interviews;
CREATE POLICY "No public access to interviews"
  ON public.recruitment_interviews FOR ALL USING (false) WITH CHECK (false);

DROP POLICY IF EXISTS "No public access to audit logs" ON public.admin_audit_logs;
CREATE POLICY "No public access to audit logs"
  ON public.admin_audit_logs FOR ALL USING (false) WITH CHECK (false);
