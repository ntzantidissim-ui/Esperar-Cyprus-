# Changelog — CMS publication integration — 2026-11-29

- Added a public read-only content API for explicitly published CMS records.
- Added editorial status `published`; publication requires prior `reviewed` state and a description plus HTTP(S) source URL.
- Added `published_once` migration so records that are later unpublished/archived can be hidden from public pages.
- Public API applies selected-language fields when an editor has entered them and falls back to the base language for missing fields.
- Attraction, beach and experience pages now merge published CMS records into their existing directories and retain bundled content if the API is unavailable.
- CMS editor now supports office address/phone, experience coverage scope and beach award/accessibility fields.
- Added a release validator and Greek publication guide.

- Added the existing server-supported `restaurant` and `nightlife` categories to both CMS category selectors so seeded entries can be filtered and edited.
- Updated the publication guide to distinguish CMS/API support from public-page integration for restaurants and nightlife.
