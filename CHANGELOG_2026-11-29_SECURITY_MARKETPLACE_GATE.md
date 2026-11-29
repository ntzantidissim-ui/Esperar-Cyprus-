# Changelog — Security & Marketplace Launch Gate

## Backend security
- Added dedicated IP-based rate limits for partner login and activation, public partner applications, and failed admin authentication attempts.
- Marked private admin and partner API responses `Cache-Control: no-store`.
- Added dummy scrypt work for unknown partner emails to reduce timing-based account enumeration.
- Ensured the production logout cookie-clearing header retains the `Secure` attribute.

## Safe pre-launch behavior
- Added `GET /api/public/config` for explicit public feature availability.
- Added `PARTNER_APPLICATIONS_ENABLED=false` by default.
- The partner application endpoint returns HTTP 503 until intentionally enabled.
- The partner form remains disabled until it reads the server feature flag.
- Public config explicitly reports that real bookings and payments are disabled.

## Legal and commercial readiness
- Added `MARKETPLACE_LEGAL_COMPLIANCE_GATE_EL.md` with Cyprus tourism licensing, self-service accommodation registration, GDPR, consumer-contract, and marketplace-payment gates.
- Added a clear NO-GO decision for real bookings, payment collection, and partner intake until the missing legal and operational prerequisites are approved.

## Validation
- Added `validate-security-hardening.js` and `npm run validate:security`.
- Extended `validate-release.js` to check the feature gates and compliance document.
