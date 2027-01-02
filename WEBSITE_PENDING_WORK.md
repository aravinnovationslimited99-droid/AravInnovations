# Arav Innovations — Prioritized Pending Work

## Critical
- None currently blocking build (`npx tsc --noEmit` and `npm run build` pass cleanly with `895/895` static pages).

## High
1. **Deploy latest `main` to Vercel & verify apex-to-WWW redirect**
   - Issue: Live production previously served an older build; confirm `aravinnovations.com` redirects (`301`/`308`) to `https://www.aravinnovations.com`.
   - Action: Commit/push approved changes, then verify Vercel deployment status and live HTML.
2. **End-to-end live Contact form delivery test**
   - Route: `/contact`, `/api/contact`, `/api/lead`
   - Action: Run one controlled test submission with an approved test recipient to verify Supabase persistence and email delivery.

## Medium
3. **Confirm `/dev-mobile` route disposition**
   - Route: `app/[locale]/dev-mobile/page.tsx`
   - Action: Confirm whether it should remain internal/non-indexable or be removed.
4. **Verify duplicate service route canonicals**
   - Routes: `/services/web-app-development` vs `/services/web-application-development`
   - Action: Confirm single canonical URL to prevent duplicate indexing.
5. **Company confirmation: emails & India legal entity**
   - Emails found: `Info@`, `aryan@`, `connect@`, `sales@` (`support@` not in code).
   - India legal entity name not stored in repo (UAE entity `ARAVINNOVATIONS CONSULTANCY - FZCO` is present).
6. **Fresh multi-viewport & Arabic RTL browser QA**
   - Scope: Verify key pages across mobile (`360–430px`), tablet (`768–1024px`), desktop (`1280–1920px`), and all 6 locales.

## Low
7. **Legal page explicit canonical metadata**
   - Routes: `/privacy-policy`, `/refund-policy`, `/terms-and-conditions`, `/security-dpdp`
   - Action: Add explicit page-level canonical/OG metadata if desired.
8. **Shared rate limiter for serverless API routes**
   - Route: `app/api/lead/route.ts`
   - Action: Current in-memory rate limit is per serverless instance.
