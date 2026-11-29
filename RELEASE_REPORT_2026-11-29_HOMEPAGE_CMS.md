# ESPERAR Cyprus — Homepage CMS integration release report

Date: 29 November 2026

## Implemented
- Homepage requests published CMS `destination` and `village` records using the currently selected language.
- Published destinations merge into the city/resort cards. Existing matching city records are updated; new destinations appear as additional cards.
- Existing map marker labels are updated only when the CMS ID matches a marker already present in the map.
- New destinations are not assigned arbitrary map coordinates or positions.
- Published village records replace the static village cards; static cards remain the fallback when no published CMS villages are returned or the API is unavailable.
- Destination modal shows the CMS description and source link where supplied.
- CMS content is escaped before insertion into homepage cards.
- Added Greek operating guide, changelog and automated homepage CMS validator.

## Validation
- `node --check app.js`: PASS.
- `node --check dashboard.js`: PASS.
- `node --check server/src/server.js`: PASS.
- `node validate-languages.js`: PASS (19 languages).
- `node validate-registry.js`: PASS (136 records, no duplicate IDs).
- `node validate-release.js`: PASS.
- `node validate-cms-publication.js`: PASS (14 checks).
- `node validate-homepage-cms.js`: PASS (10 checks).
- ZIP integrity: PASS.

## Not verified
- No live Express HTTP end-to-end test; npm dependencies are not installed in this build environment.
- No browser visual or mobile device test.
- No real hosting/reverse-proxy test.
- No destination or village records were auto-published. The CMS categories exist, but new entries require an editor to add an official source, review them and explicitly publish them.
- The map remains a stylized map with eight fixed markers. New destinations appear as cards until verified coordinates and a proper geographic map integration are implemented.

## Production prerequisites
- Host frontend and backend on the same origin or configure reverse proxy for `/api`.
- Set exact `FRONTEND_ORIGIN`, production `ADMIN_API_TOKEN`, database path, HTTPS and persistent storage.
- Test public content feeds in the deployed environment.
