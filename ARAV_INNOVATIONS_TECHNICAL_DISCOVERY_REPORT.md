# Arav Innovations — Complete Technical Discovery & Migration Assessment

**Date:** 2026-12-24  
**Existing Website:** `https://aravinnovations.com`  
**Repository:** `d:\Projects\AravInnovation`  
**Scope:** Discovery-only assessment (no source code, config, or database modified)

---

## 1. Executive Summary

Arav Innovations is a **Next.js 16.3.1 (App Router + Turbopack)** multilingual B2B website written in **TypeScript** with **React 19.2.8**, **Tailwind CSS v4**, **Framer Motion**, and **GSAP**. It builds **858 static/SSG routes** across `en`, `hi`, and `ar` locales (via `next-intl`), backed by **Supabase** (submissions/auth), **Vercel Blob** (blog content storage), and **Nodemailer** (email delivery).

---

## 2. Existing Architecture & Technology Stack

| Layer | Technology | Evidence |
| :--- | :--- | :--- |
| Framework | Next.js `16.3.1` (App Router, Turbopack) | `package.json`, `next.config.ts` |
| UI Runtime | React `19.2.8`, TypeScript `^5` | `package.json` |
| Styling | Tailwind CSS `^4` (`@tailwindcss/postcss`), `clsx`, `tailwind-merge` | `package.json`, `app/globals.css` |
| Animation | Framer Motion `^13.1.0`, GSAP `^3.15.0`, Lenis `^1.3.26` | `package.json` |
| Icons & Fonts | `lucide-react` `^1.32.0`, Google Fonts (`Plus_Jakarta_Sans`, `Roboto`, `Noto_Sans_Arabic`, `Noto_Sans_Devanagari`) | `package.json`, `app/[locale]/layout.tsx` |
| i18n | `next-intl` `^4.13.7` (`/en`, `/hi`, `/ar`, RTL for Arabic) | `i18n/`, `proxy.ts` |
| Forms & Validation | `react-hook-form` `^7.85.0`, `zod` `^3.25.76`, `@hookform/resolvers` `^5.9.1` | `package.json`, `lib/validations.ts` |
| Database & Auth | Supabase (`@supabase/supabase-js` `^2.117.3`, `@supabase/ssr` `^0.12.7`) | `lib/supabase/`, `supabase/migrations/20261011000000_create_submissions.sql` |
| Content Storage | Vercel Blob (`@vercel/blob` `^2.8.0`) + static `data/*.ts` | `lib/vercel-blogs.ts`, `lib/cms.ts` |
| Email | `nodemailer` `^10.0.10` | `lib/email.ts` |
| Search / XML / Security | `fuse.js` `^7.5.0`, `fast-xml-parser` `^5.11.1`, `isomorphic-dompurify` `^3.19.0` | `package.json`, `lib/html-sanitizer.ts` |
| Package Manager | npm (`package-lock.json` present) | Root directory |

---

## 3. Infrastructure, Deployment & Security Headers

- **Hosting / Deployment:** Vercel (`vercel.app` / `aravinnovations.com` — live DNS/registrar settings are **Not Verified** from repo).
- **Security Headers (`next.config.ts`):** `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Content-Security-Policy-Report-Only`.
- **Image Optimization (`next.config.ts`):** `image/avif`, `image/webp`; remote patterns allow `blog.aravinnovations.com`, `aravinnovations.com`, `*.public.blob.vercel-storage.com`, `images.unsplash.com`.
- **Build & Start Commands (`package.json`):** `npm run dev`, `npm run build`, `npm run start`, `npm run lint`.
- **Verified Build:** `npm run build` exits `0` generating **858/858** static pages.

---

## 4. Environment Variable Names (No Secret Values)

From `.env.example`:
- **Supabase:** `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
- **Vercel Blob:** `BLOB_READ_WRITE_TOKEN`, `NEXT_PUBLIC_VERCEL_BLOGS_URL`
- **Email:** `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_SECURE`, `EMAIL_USER`, `EMAIL_PASSWORD`, `EMAIL_FROM`, `RESEND_API_KEY`
- **Analytics & SEO:** `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`
- **Environment:** `VERCEL_ENVIRONMENT`

---

## 5. Routes & API Inventory

- **Public Pages (`app/[locale]/`):** `/`, `/about`, `/services`, `/services/[slug]`, `/products`, `/products/[slug]`, `/solutions`, `/industries`, `/industries/[slug]`, `/case-studies`, `/case-studies/[slug]`, `/testimonials`, `/careers`, `/insights`, `/insights/[slug]`, `/blog`, `/blogs`, `/contact`, `/privacy*`, `/terms*`, `/refund*`, `/security-dpdp`.
- **Admin Pages:** `/admin`, `/admin/login`, `/admin/seo`.
- **Legacy Alias Routes:** `/audit`, `/dev-mobile`, `/digitalmarketing`, `/itstrategy`, `/riskandgovernance`, `/seo`, `/trainingandstaff`, `/webdevelopment`.
- **API Routes (`app/api/`):** `POST /api/lead`, `POST /api/contact`, `GET /api/blogs`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/session`, `GET/PATCH/DELETE /api/admin/submissions` & `/[id]`.
- **SEO Files:** `app/robots.ts`, `app/sitemap.ts`.

---

## 6. Content & Asset Inventory

- **Structured Data (`data/`):** `services.ts`, `products.ts`, `case-studies.ts`, `industries.ts`, `insights.ts`, `faqs.ts`, `testimonials.ts`, `navigation.ts`, `chatbot-knowledge.ts`, `why-arav.ts`, `clients.ts`, `wordpress-posts.ts`.
- **Media (`public/images/`):**
  - `Homepage/Globe Images/` (8 service PNGs)
  - `Homepage/Featured Products/` (5 product PNGs)
  - `Homepage/5 cards/` (5 WebP challenge cards)
  - `intro/` (transparent human & robotic hand PNGs)
  - `logos/` (`arav-logo.png`, etc.)
- **Legacy Backups (Candidate for Cleanup):** `*.bak` files in `app/[locale]/insights/`, `data/`, and `lib/cms.ts.bak`.

---

## 7. Team Access & Pre-Migration Checklist

- **A. Infrastructure:** Domain/DNS registrar access, Vercel project access, GitHub repository (`aravinnovationslimited99-droid/AravInnovations`), Supabase project access, Vercel Blob store access.
- **B. Credentials (share securely, never in docs/Git):** All keys listed in Section 4 above.
- **C. Content & Business:** Approved final copy, legal docs, verified social URLs, verified customer portraits (currently initials-based on `/testimonials`).
- **D. Roles:** Technical Owner, Design Owner, Content Owner, Infrastructure Owner, Business Approver, QA/Deployment Approver.

---

## 8. Key Migration Risks

| Risk | Severity | Mitigation |
| :--- | :--- | :--- |
| URL / SEO loss from legacy alias routes | High | Verify permanent redirects in `next.config.ts` and preserve `sitemap.ts` |
| Lead / form submission loss during cutover | Critical | Verify Supabase env vars, RLS policies, and SMTP/Resend delivery in staging |
| CSP Report-Only not yet enforced | Medium | Audit staging console violations before switching to `Content-Security-Policy` |
| Missing `*.bak` cleanup / repo bloat | Low | Archive or delete unused `.bak` files after sign-off |

---

## 9. Recommended Migration Strategy

Use a **Parallel Staging Environment + Rollback-Based Cutover** on Vercel:
1. Deploy the target build to a preview/staging environment with `X-Robots-Tag: noindex, nofollow`.
2. Configure production environment variables securely in Vercel (Supabase, Blob, SMTP/Resend, GA4).
3. Run end-to-end QA on forms (`/api/lead`, `/api/contact`), admin auth, chatbot, i18n (`en`, `hi`, `ar` RTL), and images.
4. Cut over DNS / promote Vercel production deployment with instant rollback capability to the previous deployment.
5. Monitor GA4, Google Search Console, server logs, and form delivery for 72 hours post-launch.

---

## 10. Unverified Information & Questions Requiring Input

1. **Hosting & DNS:** Who owns the domain registrar and DNS for `aravinnovations.com`, and what is the exact target TTL/cutover window?
2. **Database & Lead Data:** Are there live production submissions in Supabase that must be backed up before cutover?
3. **Email Provider:** Is production currently using Nodemailer SMTP or Resend (`RESEND_API_KEY`)?
4. **Analytics & Search Console:** Are GA4 and Google Search Console properties already active and verified?
5. **Deadline & Downtime Tolerance:** What is the target launch date and acceptable maintenance window?
6. **Legacy Routes:** Should legacy alias routes (`/seo`, `/itstrategy`, `/webdevelopment`, etc.) remain active or be 301-redirected to `/services/*`?
