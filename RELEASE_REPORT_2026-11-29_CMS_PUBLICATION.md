# ESPERAR Cyprus — CMS publication integration

Date: 29 November 2026

## Implemented
- Public read-only `/api/public/content` feed with category and language selection.
- Explicit publication workflow: `draft` → `reviewed` → `published`.
- Publication requires a description and an HTTP(S) source URL.
- Previously published and archived records can be hidden from public pages using persistent publication history and hidden IDs/names.
- Public API returns only presentation fields; internal editorial notes and drafts are not exposed.
- Attraction, beach, experience and tourist information office CMS fields now include relevant metadata such as address, phone, coverage scope, beach award and accessibility.
- Attraction, beach and experience pages merge published CMS content into the existing bundled directory and keep the bundled content if the API is unavailable.
- Public API cache is limited to 60 seconds. Global API rate limit was raised to accommodate normal page navigation, while chat has a separate 10 requests/minute limit.

## Verification
- JavaScript syntax checks: PASS.
- Language validator: PASS (19 languages).
- Registry validator: PASS (136 entries; no duplicate IDs).
- Existing release validator: PASS.
- CMS publication validator: PASS (12 checks).
- SQLite migration and publication workflow test: PASS (draft hidden; reviewed→published visible; archived hidden).
- ZIP integrity: PASS.

## Not yet verified
- No live HTTP end-to-end test with Express and installed npm dependencies.
- No browser visual test on desktop/mobile.
- No deployment/reverse-proxy test. Frontend and API must share an origin or `/api` must be reverse-proxied to Express.
- No independent security penetration test.

## Remaining production work
- Connect CMS destination/village records to homepage destination/map sections.
- Build version history and rollback for content edits.
- Complete and linguistically review all translations.
- Configure managed admin authentication and MFA.
- Configure email notifications, AI credentials, bookings and payment providers only after separate testing and legal review.
