# ESPERAR Cyprus — city directory accuracy update

## Changes
- Replaced the single global partner-listings request with area-scoped requests for the destination aliases. Each request uses the public endpoint's supported limit of 60 and results are deduplicated by listing ID.
- Tightened destination matching: locality and partner area take priority; the broad Famagusta-district fallback was removed for Ayia Napa, Paralimni and Protaras so unrelated towns are not displayed under those guides.
- Mapped partner listing types `tour` and `activity` into the existing Experiences filter.
- Kept the public directory restricted to owner-approved (`published`) listings; no private or pending partner records are exposed.

## Validation
- Added `validate-city-directory.js` to check the directory's area-query, deduplication, locality matching, category mapping and public publication gate.
- Existing release validators remain part of the verification run.
- Browser-based end-to-end testing is still pending because browser automation dependencies are not installed in this build environment.
