# Release report — Security & Marketplace Launch Gate

Date: 29 November 2026

## Scope
Hardening of the existing ESPERAR Cyprus partner/admin API and prevention of premature personal-data collection or transaction claims.

## Delivered
- Dedicated rate limits: partner login/activation (8 failed attempts / 15 minutes), partner applications (5 / hour), failed admin authentication (60 / 15 minutes). Limits are IP-based and successful requests are skipped for failed-attempt counters.
- Private API responses for admin and partner routes use `Cache-Control: no-store`.
- Unknown partner email login attempts perform a dummy scrypt hash.
- Logout clears the session cookie with `Secure` in production.
- Public feature config endpoint reports partner applications, AI configuration, bookings and payments.
- Partner applications default to closed and are blocked server-side unless `PARTNER_APPLICATIONS_ENABLED=true`.
- Partner UI waits for the public config and keeps submission disabled when the feature is closed or the API is unavailable.
- Internal Cyprus marketplace legal/commercial gate document added.

## Automated validation
- `validate-security-hardening.js`: PASS.
- `validate-release.js`: PASS.
- All existing registry, language, CMS publication, content version, homepage CMS, geospatial, operations and trip-planner validators: PASS.
- JavaScript syntax checks: PASS.
- ZIP integrity: checked after packaging.

## Not performed / not claimed
- No live server integration test: dependencies are not installed in this workspace and no production environment is configured.
- No penetration test, external vulnerability scan, browser matrix, accessibility audit or load test.
- No live AI, partner email, booking engine, payment checkout, marketplace payouts or production deployment.
- No final privacy notice or terms: legal entity/contact details and retention decisions have not been supplied.

## Launch decision
**NO-GO for live bookings, payments and public partner applications.** The code includes explicit feature gates. They must remain closed until legal, provider, privacy, security and end-to-end operational gates are completed.
