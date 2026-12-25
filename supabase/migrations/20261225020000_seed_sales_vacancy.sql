-- ============================================================================
-- Seed initial Sales vacancy into public.recruitment_jobs
-- Idempotent (ON CONFLICT DO NOTHING) and fully editable/closable from Admin.
-- ============================================================================

INSERT INTO public.recruitment_jobs (
  title,
  slug,
  department,
  employment_type,
  work_mode,
  location,
  experience_level,
  short_description,
  full_description,
  responsibilities,
  required_skills,
  qualifications,
  openings,
  status
)
VALUES (
  'Sales Executive',
  'sales-executive',
  'Sales',
  'Full-Time',
  'Hybrid',
  'Gurgaon / Dubai / Remote',
  '1 - 5 Years',
  'Drive B2B growth by identifying opportunities, building client relationships, and presenting Arav Innovations technology and digital solutions.',
  'We are looking for a motivated Sales Executive to expand our client pipeline across technology consulting, web engineering, AI solutions, and digital growth services. You will collaborate closely with delivery and leadership teams to understand client goals and propose tailored engagements.',
  '["Identify and qualify new B2B sales opportunities", "Conduct discovery calls and present Arav Innovations solutions", "Build and maintain long-term client relationships", "Manage pipeline tracking and follow-ups effectively", "Coordinate with technical teams for proposals and scoping"]'::jsonb,
  '["B2B Sales", "Client Communication", "Pipeline Management", "Discovery & Negotiation", "CRM Tools"]'::jsonb,
  '["Bachelor''s degree in Business, Marketing, or related field (or equivalent experience)", "Strong verbal and written communication skills", "Self-driven attitude with a focus on measurable outcomes"]'::jsonb,
  1,
  'published'
)
ON CONFLICT (slug) DO NOTHING;
