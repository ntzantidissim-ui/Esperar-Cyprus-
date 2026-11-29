# City Guide & Directory — Implementation

## What changed
- Removed the homepage quick-city pills; the hero keeps the search bar as the main entry point.
- Replaced the decorative island diagram with Leaflet + OpenStreetMap tiles.
- Added approximate city-centre markers for the main destinations; markers open the existing city guide modal.
- Expanded the city guide modal with a category filter and registry-driven results.
- Reads the local `data-registry.json` for attractions, beaches, villages and experiences.
- Reads `/api/public/listings` for owner-approved published partner listings only.
- Shows source links and map-search handoff; does not invent hours, prices, ratings or availability.

## Directory data rules
- Registry records with source links are not automatically considered operationally verified.
- Partner listings appear only when the public API returns them as `published`.
- Category chips with no matching entries show an explicit empty state.
- Approximate town-centre pins are for orientation, not turn-by-turn navigation.
- OSM tiles load only when the homepage map is opened; visitor IP is shared with the tile provider.

## Verification
- `node --check` run against all root and server source JavaScript files.
- Run all `validate-*.js` scripts before release.
- Production browser, accessibility, API integration and hosting tests remain required.
