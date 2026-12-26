# Arav Innovations — Admin Control Center & Intelligent Operations Dashboard Implementation Report

## 1. Architecture Summary

The Arav Innovations Admin Panel has been upgraded into a unified, database-backed **Admin Control Center** integrated with the existing Supabase project (`kdcahuwkkpjhdgwmplcb`). Existing public routes, 6-locale internationalization (`en`, `hi`, `ar` RTL, `de`, `fr`, `es`), recruitment pipeline, and Employee Portal separation are preserved.

---

## 2. Database & Storage Enhancements

**Migration File:** `supabase/migrations/20261226000000_admin_control_center_enhancements.sql`

- **`public.submissions` extensions:** `is_read`, `priority`, `assigned_to`, `assigned_at`, `responded_at`, `responded_by`, `resolved_at`, `internal_notes`, `reference_code`
- **`public.admin_profiles` extensions:** `department`, `is_active`, `permissions`, `invited_by`, `last_active_at`, expanded `role` check (`Super Admin`, `Admin`, `HR Admin`, `Content Manager`, `Marketing Manager`, `Operations Manager`, `Editor`, `Employee`)
- **New tables:** `public.employee_invitations`, `public.admin_dismissed_recommendations`
- **Storage bucket:** Public `cms-media` bucket for uploaded images and videos

---

## 3. Backend API Endpoints

| Endpoint | Purpose | Storage / Source |
|---|---|---|
| `GET /api/cms/published` | Public hydration of published CMS blocks (`global` + locale) | `cms_content_blocks` |
| `GET/POST /api/admin/cms/blocks` | Save draft or publish CMS blocks + version snapshot + audit log + `revalidatePath` | `cms_content_blocks`, `cms_content_versions`, `admin_audit_logs` |
| `GET/POST /api/admin/cms/versions` | List version history and restore/publish previous snapshots | `cms_content_versions`, `cms_content_blocks` |
| `GET/POST/PATCH/DELETE /api/admin/media` | Image/video upload to `cms-media`, SVG sanitization, external video URLs, metadata & deletion | `cms-media` bucket, `cms_media_assets` |
| `GET /api/admin/inbox` | Unified Operations Inbox across `submissions` + `recruitment_applications` with live `NEW` counts | `submissions`, `recruitment_applications` |
| `PATCH /api/admin/inbox/[id]` | Mark read/unread, assign, change priority/status, add internal notes, record response, resolve/archive | `submissions`, `recruitment_applications`, `admin_audit_logs` |
| `GET/POST /api/admin/recommendations` | Real-DB prioritized operational recommendations + persistent dismissal | `submissions`, `recruitment_applications`, `admin_dismissed_recommendations` |
| `GET/POST/PATCH /api/admin/employees` | Employee/Admin directory, invitations, role/department/permission/active-status management | `admin_profiles`, `employee_invitations`, `admin_audit_logs` |
| `GET /api/admin/system` | API & Supabase health, DB latency, SMTP readiness, and latest `admin_audit_logs` | `admin_audit_logs`, Supabase runtime |

---

## 4. Public Website Propagation

- **`lib/site-config.tsx`**: Hydrates `site_config` from `GET /api/cms/published?locale=global`, applies `designTokens` and `brandColors` to CSS variables (`--arav-primary`, `--arav-secondary`, `--arav-cream`, `--arav-charcoal`, `--arav-font-heading`, `--arav-font-body`, `--arav-base-font-size`, `--arav-container-max`), and exposes `publishConfigToCms` / `reloadPublishedConfig`.
- **`lib/site-content.tsx`**: Hydrates `site_content` and section blocks (`hero`, `footer`, `seo`, `legal`, `chatbot_kb`) from `GET /api/cms/published?locale=global`, and exposes `publishContentToCms` / `reloadPublishedContent`.

---

## 5. Admin Control Center UI Modules

| Module | File | Key Controls |
|---|---|---|
| Collapsible Sidebar & Badges | `components/admin/AdminSidebar.tsx` | Organized collapsible groups, fixed duplicate `legal` tab, live red `NEW <count>` inbox badge |
| Executive Overview | `components/admin/AdminOverviewPanel.tsx` | Live KPI cards, DB-backed Recommended Actions with dismissal, source breakdown, recent audit feed |
| Operations Inbox | `components/admin/UnifiedInboxPanel.tsx` | Source tabs (`Chatbot`, `Contact Form`, `Demo Request`, `General`, `Product`, `Waitlist`, `Recruitment`), red `NEW` badges, filters, detail drawer, transcript/resume view, assignment, priority, internal notes, response tracking |
| Design Studio | `components/admin/DesignStudioPanel.tsx` | Approved font selectors, base size & weight, brand color pickers + contrast warning, layout radius & container width, live brand preview, reset, draft/publish |
| Media & Video Library | `components/admin/MediaLibraryPanel.tsx` | Upload images/videos to Supabase Storage, register external video URLs, search/filter, copy URL, delete |
| Content & Versioning | `components/admin/ContentVersioningPanel.tsx` | Locale & key scope, desktop/mobile live hero preview, draft/publish snapshots, version history & one-click restore |
| Recruitment Interviews & Offers | `components/admin/RecruitmentAdminPanel.tsx` | Candidate Detail Drawer wired to `/interviews` and `/offers` |
| Employee & RBAC Directory | `components/admin/EmployeeManagementPanel.tsx` | Invite team members, change roles/departments, suspend/activate accounts |
| System Health & Audit Logs | `components/admin/SystemHealthPanel.tsx` | API/DB/SMTP diagnostics and live `admin_audit_logs` table |
| Main Control Center Shell | `app/[locale]/admin/page.tsx` | Top bar search, live Inbox notification shortcut, authenticated session display, unified tab routing |
