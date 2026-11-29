# Changelog — Homepage CMS integration — 2026-11-29

- Homepage now loads published `destination` and `village` CMS records using the visitor's selected language.
- Published destinations merge into the existing city/resort cards; matching existing map marker labels are updated.
- New CMS destinations appear as cards but are not assigned unverified map coordinates or arbitrary marker positions.
- Published village records replace the static village cards; static cards remain as fallback if no published CMS villages exist or the API is unavailable.
- Destination detail panel displays the CMS description and official source link where provided.
- Added HTML escaping for CMS-derived card content.
- Added homepage CMS validator and Greek integration guide.

## Not done
- No destination/village records were auto-published or seeded from unverified copy.
- No live browser, HTTP deployment, geocoding or visual map test was performed.

## Follow-up — content version history
- Added `content_versions` SQLite table and per-record history index.
- Every update to an existing CMS record snapshots the prior data, translations and editorial state before writing.
- Added protected admin endpoints to list up to 100 versions and restore a version belonging to the same record.
- Restore snapshots the current state first, restores content and translations only, and deliberately preserves the current editorial status.
- Added dashboard version list, refresh and confirmed restore action.
- Added retention cap of 100 snapshots per record and audit-log entries for restore.
