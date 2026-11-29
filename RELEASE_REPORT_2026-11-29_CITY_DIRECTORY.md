# Release report — City directory accuracy

**Build:** ESPERAR Cyprus integrated city-guide build  
**Date:** 29/11/2026

## Delivered
- Destination guides retain the existing premium design and open from the city cards/map markers.
- Public partner listings are requested by destination area rather than a single global limited response.
- Listings are deduplicated across aliases.
- Ayia Napa, Paralimni and Protaras no longer inherit every record in the Famagusta district through a broad district match.
- Partner `tour` and `activity` types appear in the Experiences filter.
- Public API remains publication-gated (`published` only).

## Verification
- 28 JavaScript files passed `node --check`.
- Inline JavaScript in 10 HTML pages passed syntax checks.
- 11 project validators passed, including the new city-directory validator.
- ZIP archive integrity checked after packaging.

## Not verified / still blocked
- Browser-based mobile/desktop end-to-end testing (Playwright/Puppeteer are not installed in the build environment).
- Backend integration tests against a running server (server dependencies are not installed in the build environment).
- Live deployment, real bookings, payments, email/SMS, and AI provider credentials.

This is a development release, not a production launch approval.
