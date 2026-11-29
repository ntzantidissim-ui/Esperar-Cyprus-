# ESPERAR Cyprus — Homepage CMS + version history release report

Date: 29 November 2026

## Implemented
- Homepage reads published destination and village records from CMS.
- Published destinations merge into city/resort cards. Existing map markers are relabelled only for matching IDs; new locations do not receive guessed coordinates.
- Published village records replace the static village cards, with static fallback if the API is unavailable or no records are published.
- Destination details show the CMS description and official source link.
- CMS content is escaped before insertion into cards.
- Added content version snapshots, protected history and restore endpoints, dashboard version history UI, and pre-restore snapshots.
- Rollback restores content and translations but deliberately preserves current editorial status. Up to 100 versions are retained per record.

## Validation
- JavaScript syntax checks: PASS (`app.js`, `dashboard.js`, `server/src/server.js`, validators).
- Language validator: PASS (19 languages).
- Registry validator: PASS (136 records, no duplicate IDs).
- Release validator: PASS.
- CMS publication validator: PASS (14 checks).
- Homepage CMS validator: PASS (10 checks).
- Content version validator: PASS (11 checks).
- SQLite version snapshot/restore simulation: PASS.
- ZIP integrity: PASS.

## Not verified
- No live HTTP end-to-end test against an installed Express deployment.
- No browser/mobile visual test.
- No reverse-proxy or hosting test.
- No independent security penetration test.
- No actual destination/village records were auto-published; content requires source verification and editorial approval.

## Production requirements
- Same-origin frontend/API or reverse proxy `/api` to Express.
- HTTPS, persistent SQLite storage, secure admin token and exact CORS origin.
- Encrypted external backups and tested restore procedure. CMS version history is not a substitute for database backups.
