# ARAV INNOVATIONS — ADMIN CONTROL CENTER AUDIT REPORT

> **Audit Scope:** Complete inspection of Admin routes, UI components, API endpoints, authentication/authorization, Supabase database schemas/migrations, storage buckets, and public website CMS consumption.

---

## 1. Executive Summary & Classification

The existing Admin system has strong foundational backend infrastructure (Supabase PostgreSQL, `service_role` admin client, `recruitment_*` workflow tables, `cms_content_blocks`, `cms_content_versions`, `cms_media_assets`, and `admin_audit_logs`), **but the UI and public website are largely disconnected from those backend tables**:

1. **Fully Implemented & Verified**:
   - `app/[locale]/admin/recruitment/page.tsx` (server-side `getAdminSession()` guard)
   - `/api/admin/recruitment/jobs/**` & `/api/admin/recruitment/applications/**` (jobs CRUD, paginated applications, status history, notes, signed resume URLs)
   - `/api/admin/submissions/**` (Supabase `submissions` read, status update, delete)
   - `ChatbotInquiriesAdminPanel.tsx` (reads chatbot submissions from `/api/admin/submissions` with conversation transcript modal)
2. **Implemented but Incomplete**:
   - `SubmissionsAdminPanel.tsx` (connects to `/api/admin/submissions` for non-chatbot leads, but lacks detail drawer, internal notes, assignment, priority, read/unread tracking, and response workflow; contact phone editor writes to `localStorage` only)
   - `RecruitmentAdminPanel.tsx` (applications + jobs tabs work, but Interviews & Offers backend endpoints exist without UI)
3. **Present in UI but Not Connected to Real Data**:
   - `app/[locale]/admin/page.tsx` Design Colors (`brandColorsForm` only triggers a toast), Media Library (`mediaItems` ephemeral `useState`), Products (`productsList` ephemeral `useState`)
   - `AdminVerificationPanel.tsx` (`casestudies` and `testimonials` verification status edits update ephemeral `useState` only; `signoff` is static)
4. **Backend Exists but Admin UI Is Missing**:
   - `/api/admin/cms/blocks` (`cms_content_blocks`, `cms_content_versions`, `admin_audit_logs`) — never called by any Admin or public component
   - `/api/admin/recruitment/applications/[id]/interviews` & `/offers` — no UI in `RecruitmentAdminPanel.tsx`
   - `public.cms_media_assets` table — no storage bucket or upload/list/delete API
   - `public.admin_audit_logs` — no Admin viewer UI
5. **UI Exists but Save/Update/Delete Operations Are Missing**:
   - `HeroAdminPanel.tsx`, `NavbarAdminPanel.tsx`, `SEOAdminPanel.tsx`, and `admin/page.tsx` CMS editors persist **only to browser `localStorage`** (`arav_site_config`, `arav_site_content`), so changes never reach other visitors or server-side metadata.
6. **Completely Missing**:
   - Unified Operations Inbox combining all submission sources (`submissions` + `recruitment_applications`) with red `NEW` badges, unread counts, priority, assignment, internal notes, and response tracking
   - Real-data Recommended Actions queue on Dashboard
   - Employee & granular RBAC management UI
   - Video Library & Media upload/replace UI
   - Typography & Design Token live theme sync
   - Draft / Preview / Publish / Version Restore workflow UI
7. **Duplicated or Inconsistent Functionality**:
   - `AdminSidebar.tsx` has duplicate `id: "legal"` entries under two groups.
   - `SubmissionsAdminPanel.tsx` uses statuses `qualified`/`archived` while `ChatbotInquiriesAdminPanel.tsx` uses `in_progress`/`converted`/`closed`.
   - `admin/page.tsx` passes hardcoded `adminEmail="admin@aravinnovations.com"` to `RecruitmentAdminPanel` instead of the authenticated session user's email.
8. **Security or Permission Issues**:
   - `app/[locale]/admin/page.tsx` and `app/[locale]/admin/seo/page.tsx` rely on client-side `isAuthenticated` redirects rather than server-side `getAdminSession()`.
   - `getAdminSession()` defaults role to `"admin"` if no `admin_profiles` row exists, and `/api/admin/**` routes do not enforce granular role/permission checks (`editor` has full access).
   - `app/api/admin/recruitment/applications/route.ts` interpolates `q` directly into PostgREST `.or()` filter.
   - `app/api/admin/recruitment/applications/[id]/offers/route.ts` does not validate `Number.isFinite` on optional numeric components.

---

## 2. Existing Inventory

### A. Admin Routes
- `app/[locale]/admin/login/page.tsx` — Login UI (`POST /api/auth/login`)
- `app/[locale]/admin/page.tsx` — Main 17-tab Admin shell (client-rendered)
- `app/[locale]/admin/seo/page.tsx` — Standalone SEO wrapper
- `app/[locale]/admin/recruitment/page.tsx` — Server-protected Recruitment page

### B. API Endpoints
- Auth: `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/session`
- CMS: `GET/POST /api/admin/cms/blocks`
- Submissions: `GET /api/admin/submissions`, `PATCH/DELETE /api/admin/submissions/[id]`
- Recruitment: `GET/POST /api/admin/recruitment/jobs`, `PATCH/DELETE /api/admin/recruitment/jobs/[id]`, `GET /api/admin/recruitment/applications`, `GET/PATCH /api/admin/recruitment/applications/[id]`, `GET/POST .../interviews`, `POST .../notes`, `GET/POST .../offers`, `GET .../resume`

### C. Supabase Database Tables (`kdcahuwkkpjhdgwmplcb`)
- `public.admin_profiles`
- `public.submissions`
- `public.recruitment_jobs`, `public.recruitment_applications`, `public.recruitment_status_history`, `public.recruitment_notes`, `public.recruitment_interviews`, `public.recruitment_offers`
- `public.cms_content_blocks`, `public.cms_content_versions`, `public.cms_media_assets`
- `public.admin_audit_logs`
- Storage: `recruitment-resumes` (private bucket, 5 MB limit)

---

## 3. Recommended Unified Architecture

1. **Extend existing tables** (`public.submissions`, `public.admin_profiles`) rather than creating duplicate tables:
   - Add `is_read`, `priority`, `assigned_to`, `responded_at`, `responded_by`, `resolved_at`, `internal_notes`, `reference_code` to `public.submissions`.
   - Add `department`, `is_active`, `permissions`, `last_active_at` to `public.admin_profiles`.
   - Add `public.admin_dismissed_recommendations` and `cms-media` storage bucket.
2. **Centralize CMS & Design Tokens** through `public.cms_content_blocks` + `public.cms_content_versions`:
   - `GET /api/cms/published` feeds `SiteConfigProvider` and `SiteContentProvider` on public pages with safe fallback to hardcoded defaults.
   - Admin Draft/Preview/Publish/Restore uses `/api/admin/cms/blocks` and `/api/admin/cms/versions`.
3. **Unify Operations Inbox & Recommended Actions**:
   - `GET/PATCH /api/admin/inbox` combines `submissions` + `recruitment_applications` with server-side filtering, pagination, and real `NEW` unread counts.
   - `GET /api/admin/recommendations` surfaces real prioritized actions from unread/new records.
4. **Harden RBAC & Input Validation**:
   - Enforce granular permissions in `lib/admin-auth.ts`, escape PostgREST `.or()` filters, validate numeric/JSON inputs, and audit all Admin mutations.
