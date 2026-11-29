# ESPERAR Cyprus — Operational resilience release report

Date: 29 November 2026

## Implemented
- Consistent SQLite backup via the SQLite backup API.
- Snapshot of partner upload assets, including derived images.
- Backup manifest with timestamp, file size, SHA-256, table count, upload file count and SQLite integrity result.
- Configurable local retention (1–365 days; default 30 days).
- Restore command validates the backup, makes a pre-restore safety copy, stages uploads and restores the database.
- Production startup guards require a long non-placeholder admin secret and exact HTTPS frontend origins.
- Added environment configuration checker, database-aware health endpoint and graceful SIGTERM/SIGINT shutdown.
- Added operational recovery guide and production checklist.

## Validation performed
- Node syntax checks for server and three operational scripts: PASS.
- Static operations validator: PASS (13 checks).
- Existing validators: languages (19), registry (136), content version history, homepage CMS, CMS publication and release checks all PASS.
- Environment checker: development configuration PASS; production HTTPS/secret configuration PASS using test-only values.
- ZIP integrity: PASS.

## Not performed / required before production
- The backup/restore scripts were not executed against a real SQLite database because the project dependencies (`better-sqlite3`) are not installed in this build environment.
- No hosting scheduler/cron or off-site encrypted storage was configured.
- No live restore drill, HTTP end-to-end test, browser test or independent penetration test was performed.
- The production configuration test used dummy test secrets, not real credentials.

## Security note
Backups contain personal data and must be encrypted, access-restricted, copied off-server and retained only as long as justified. Never expose the backup directory through static hosting.
