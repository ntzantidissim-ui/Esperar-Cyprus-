# Esperar Cyprus — Cloudflare backend migration plan
Date: 2026-12-04
Status: architecture and compatibility review only; no production deployment or DNS change.

## Goal and non-negotiable constraints

- Keep the existing public website, content, visual design, and GitHub Pages deployment intact.
- Do not overwrite or migrate the live frontend as part of the backend work.
- First target a genuinely usable €0/month Cloudflare configuration.
- Do not activate a paid plan, paid add-on, or paid image service without the owner's explicit approval of the exact price.
- Keep the existing Node.js backend available as a rollback/reference until the replacement passes tests.

## What the repository currently contains

The root `package.json` starts `server.js` and declares Express 5, `better-sqlite3`, `multer`, `sharp`, `openai`, Helmet, CORS, and rate limiting.

The current `server.js` uses:
- Synchronous `better-sqlite3` operations and SQLite transactions.
- Local filesystem directories `data/uploads` and `data/uploads/derived`.
- `multer` memory uploads and `sharp` image processing/derivatives.
- A local `data/beloved.sqlite` database by default.
- `data-registry.json` as the initial content seed and `knowledge-base.md` for approved AI knowledge.
- Express middleware, cookies/sessions, rate limits, admin authentication, partner authentication, and a health endpoint.

Database tables identified in the current backend:
`tickets`, `partner_applications`, `partner_invites`, `partner_accounts`, `partner_sessions`, `partner_listings`, `partner_listing_images`, `admin_audit`, `content_records`, and `content_versions`.

Existing API groups include public configuration/health/content/listings, AI chat, partner applications and account/listing/image management, plus protected admin audit, overview, content/version, partner, ticket, and listing management.

## Recommended €0 architecture

1. **Frontend:** leave GitHub Pages and the current custom-domain configuration untouched.
2. **API:** implement a separate Cloudflare Worker. Initially test it on its temporary `workers.dev` address; do not change DNS until end-to-end tests pass.
3. **Database:** Cloudflare D1 for relational records and sessions. D1 uses SQLite semantics, but the current synchronous `better-sqlite3` calls must be rewritten to asynchronous D1 prepared statements.
4. **Uploads:** Cloudflare R2 for original and derived partner images. Store object keys in D1; do not write uploads to a Worker filesystem.
5. **Image handling:** `sharp` is a native Node.js addon and is not a safe Worker dependency. To retain a €0 target, prepare validated/resized image variants in the browser before upload, then store them in R2. Do not add a paid image service without approval.
6. **AI:** keep AI chat disabled until a valid OpenAI API key is deliberately configured as a Worker secret. OpenAI usage is a separate potential cost and is not included in Cloudflare's free allowances.

## Current free-tier envelope (checked against Cloudflare's published documentation on 2026-12-04)

- Workers Free: 100,000 requests per day and 10 ms CPU time per request.
- D1 Free: 5 million rows read per day, 100,000 rows written per day, and 5 GB total stored data.
- R2 Free: 10 GB-month storage, 1 million Class A operations/month, 10 million Class B operations/month, and no egress charge.

These are usage allowances, not a guarantee of unlimited free service. Usage beyond an allowance, optional paid products, or a later plan change may create charges. Configure available spending controls and monitor usage before production.

Official references:
- Workers limits: https://developers.cloudflare.com/workers/platform/limits/
- Workers pricing: https://developers.cloudflare.com/workers/platform/pricing/
- D1 pricing: https://developers.cloudflare.com/d1/platform/pricing/
- D1 SQL compatibility: https://developers.cloudflare.com/d1/sql-api/sql-statements/
- D1 import/export: https://developers.cloudflare.com/d1/best-practices/import-export-data/
- R2 pricing: https://developers.cloudflare.com/r2/pricing/
- Workers Node.js compatibility: https://developers.cloudflare.com/workers/runtime-apis/nodejs/

## Compatibility blockers that must be addressed (not bypassed)

- `better-sqlite3` is synchronous/native and cannot simply be carried into the Worker. Rewrite every query and transaction against D1's async API. D1 rejects transaction-control SQL through Worker bindings; use `DB.batch([...])` for grouped writes.
- A Worker filesystem is not a durable disk. Persist database records in D1 and uploaded image objects in R2.
- Replace `sharp` with browser-side image variant generation or obtain explicit approval for a separately priced image service.
- Replace Express-specific routing/middleware deliberately. Preserve equivalent CORS allowlists, security headers, request-size limits, rate limits, constant-time credential comparisons, cookie flags, no-store responses, and authorization checks.
- Preserve the existing closed-by-default partner application gate and the existing content publication/review rules.
- Keep the public API response shapes compatible with the existing frontend unless a separately tested frontend change is approved.
- Review all SQLite schema migrations and import data only after an actual database export is available. The repository's default database path is local runtime data; a GitHub source checkout is not proof that the live database file exists or is backed up.
- The current `validate-security-hardening.js` reads `./server/src/server.js`, while the root `package.json` starts `server.js`. Verify/fix this path mismatch before trusting that validation script.

## Safe implementation sequence

1. Create a Worker-only implementation in a separate directory/branch; do not modify the live frontend.
2. Define D1 schema migrations for all ten current tables and add indexes/constraints after inspecting all queries.
3. Port the public read-only endpoints first: health, public config, published content, and published listings.
4. Port protected admin and partner flows, preserving existing authentication and closed-by-default behavior.
5. Implement R2 upload/download with strict MIME, size, ownership, and authorization checks; create image variants client-side.
6. Add automated tests for API response compatibility, authorization, rate limits, content publication gates, rollback/version history, and upload access.
7. Import a verified database export into a test D1 database and compare record counts/content before switching traffic.
8. Test the Worker using its temporary address with the existing live frontend. Only after successful tests should a custom API hostname/DNS change be considered.
9. Keep a documented rollback path to the existing backend. Do not remove old files or data as part of the migration.

## Deployment gate

No production cutover until the test matrix passes, a recoverable backup exists, the API origin and secrets are configured safely, and the owner has approved any non-zero recurring or usage-based cost. This plan itself does not create Cloudflare resources, change DNS, publish code to production, or incur charges.
