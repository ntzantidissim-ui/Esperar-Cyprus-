ESPERAR CYPRUS — WEBSITE MVP

Current version
- Responsive static website (HTML, CSS, JavaScript)
- Six destination guides and a stylized clickable Cyprus map
- Four village highlights
- Official transport and Ministry of Foreign Affairs links
- 10 approved language options; core interface labels are translated to varying degrees, while full editorial translation remains incomplete
- Pre-launch status: no live booking requests or payments; public partner applications are disabled by default until the privacy notice and partner terms are ready

Important limitations
- This is a frontend prototype, not a live booking marketplace.
- No database, CMS, partner accounts, admin dashboard, real booking, payment, email delivery or booking API is connected.
- Do not publish claims of live availability, confirmed prices, ratings or partnerships unless verified.

Files
- index.html
- styles.css
- app.js
- DEVELOPMENT_PLAN_EL.md — product scope, automation model and staged roadmap

Preview
Open index.html in a modern browser. External images and fonts require an internet connection.

Publishing options
1) Netlify Drop: drag the whole esperar-cyprus folder (or ZIP) into Netlify Drop.
2) GitHub Pages: upload all files to a repository and enable Pages.
3) Any web host: place all files in the public web directory.

Before accepting public bookings
Implement and test a secure backend, privacy/legal pages, partner verification, booking notifications, cancellation/refund handling and a payment-provider integration. See DEVELOPMENT_PLAN_EL.md.


AI communication roadmap
- The product plan now includes a 24/7 AI Agent for website chat and written support.
- The current ZIP does NOT contain a connected/live AI Agent.
- A secure backend, knowledge base, email/ticket integration and AI provider credentials are required before launch.
- The AI must disclose that it is AI, use verified information, and escalate sensitive or uncertain cases.


ESPERAR AI preview
- A front-end chat widget is included as a UI/FAQ prototype.
- It uses deterministic local responses only; it is NOT connected to an AI model or backend.
- No chat data is sent or saved. Do not enter personal/payment information.
- See DEVELOPMENT_PLAN_EL.md for the secure live-agent implementation requirements.


Dashboard prototype
- Open dashboard.html locally to preview the owner control center.
- Static interactive prototype with sample data only; not connected to real users, bookings, email or AI.
- See AI_AGENT_SPEC_EL.md for secure production architecture and escalation rules.


Backend starter
- See server/README_EL.md for setup instructions.
- Configure the backend and API key privately before testing the live chat. The site chat now calls /api/chat and will not answer with canned fallback messages if the server is unavailable.

Consular directory (new)
- The Embassies & Consulates section now filters by Nicosia, Limassol, Larnaca, Paphos, Ayia Napa and Troodos.
- It distinguishes embassies/high commissions from honorary consulates and shows address, phone, emergency phone where officially listed, email, official website and map directions.
- Paphos results are honorary consulates whose published jurisdiction includes Paphos; their physical office may be in Limassol. Ayia Napa and Troodos show nearby/relevant options rather than implying an embassy is located in the resort/region.
- Selected contact details are based on the Cyprus Ministry of Foreign Affairs Diplomatic List, November 2026 (data as of 19 November 2026), plus the official Greek MFA and GOV.UK mission pages. See EMBASSIES_CONSULATES_SOURCES_EL.md.
- The list is not exhaustive. Honorary consulates may provide limited services. Visitors should call or check the official mission website before travelling.


Emergency assistance directory (new)
- Emergency numbers: 112 / 199, direct ambulance control 22887171, Poison Centre 1401, police non-emergency information 1460.
- City/area selector shows the relevant public hospital A&E department, including Famagusta General Hospital in Paralimni for Ayia Napa, Paralimni and Protaras.
- Hospital A&E contact numbers and addresses are based on SHSO official pages.
- On-duty pharmacy list opens an external live directory; no daily rota is hard-coded. Call before travelling.
- See EMERGENCY_SERVICES_SOURCES_EL.md for sources, details and limitations.


PUBLIC BUSINESS DIRECTORY (NEW)
-------------------------------
- Open catalog.html to view the public business directory.
- The directory calls GET /api/public/listings.
- Only listings with status=published are returned; pending/rejected partner listings remain private.
- Visitors can search by title/description/area and filter by category and area.
- Images use generated WebP thumbnail/display variants when available; original uploads remain preserved.
- Ensure catalog.html, catalog.css and catalog.js are deployed with the main frontend.
- Ensure the frontend and API share the same origin or configure a same-origin reverse proxy for /api and /media.
- Public directory currently displays only the fields collected by the existing partner listing form: title, category, area, description, price note and images. It does not invent phone numbers, addresses, availability or booking links.


ATTRACTIONS & CONTENT QUALITY (NEW)
-----------------------------------
- Open attractions.html for the curated directory of attractions, museums, heritage places, villages, nature sites and Akamas camping information, with locality and district filters.
- Search by keyword and filter by region/category. Each item links to an official Visit Cyprus source and a Google Maps search.
- No static opening hours or ticket prices are shown because they can change. The Google Maps link is a search, not a verified coordinate pin.
- This is an initial curated selection, not yet an exhaustive list of every attraction in Cyprus.
- DATA_QUALITY_POLICY_EL.md defines how businesses and public information must be sourced, reviewed, labelled and rechecked.
- ATTRACTIONS_SOURCES_EL.md records the sources, exact locality/district classification, Akamas protection status, camping restrictions and data limitations.
- The existing `published` partner listing status still means owner-approved for display only; it does NOT certify that a statutory operating licence was independently verified.
- Add attractions.html, attractions.css and attractions.js to the same frontend deployment as index.html.
- MEDIA_RIGHTS_POLICY_EL.md explains the image licensing checks required before commercial launch. Existing prototype image URLs need a rights review; public availability is not permission to republish.

BEACH DIRECTORY (NEW)
---------------------
- Open beaches.html for the beach directory, with 56 beaches named in the 2026 Blue Flag awards announcement plus 8 additional notable coastlines that are not listed in that announcement.
- Beaches are classified by actual locality/coastal area and district, with filters for locality, Blue Flag award year and accessibility.
- Blue Flag 2026 data is dated to the 12 June 2026 announcement. The two marinas are listed separately and are not counted as beaches.
- Accessibility labels refer to the Deputy Ministry of Tourism's Accessible Cyprus 2025 guide. “Not listed” does not mean inaccessible; current equipment and availability must be reconfirmed with the municipality/beach operator.
- No unverified lifeguard, shower, toilet, parking or sunbed claims are made. Bathing-water quality is linked to the Department of Environment because it is seasonal/current information.
- See BEACHES_DATA_SOURCES_EL.md for sources, limitations and production verification tasks.
- Add beaches.html, beaches.css and beaches.js to the same frontend deployment as index.html. The home page and attractions page link to the beach directory.


OFFICIAL VISIT CYPRUS CONTENT REVIEW (NEW)
-----------------------------------------
- Open experiences.html for additional official tourism themes and visitor support.
- Added official links for 52 nature trails, seven wine routes, religious and cultural routes, diving sites/safety/certified providers, cycling and outdoor sports, family activities, accessibility, accommodation, licensed guides, travel agencies, tour operators, events and destination quality labels.
- Added eight official Tourist Information Office locations with phone numbers, including the temporary Larnaca office notice and the Protaras-Paralimni office.
- Dynamic schedules, events, prices and operator status are not hard-coded as verified facts. Check VISIT_CYPRUS_REVIEW_EL.md.

CONTENT REGISTRY & DATA QA (NEW)
--------------------------------
- data-registry.json is the normalized source registry for the existing attraction, beach, experience and Tourist Information Office entries.
- data-registry.csv is the spreadsheet-friendly export of the same 144 records.
- DATA_REGISTRY_GUIDE_EL.md documents field meanings, verification states, publication rules and limitations.
- Run `node validate-registry.js` to check IDs, required source metadata, locality/scope fields, HTTPS sources and coordinate shape.
- Attractions and beaches keep physical locality separate from district. Pan-Cypriot thematic experiences use `coverage_scope` and do not pretend to have one exact location.
- Coordinates remain null unless supported by a verified geospatial source. Map-search text is not a coordinate or a verified map pin.
- This is a registry of existing curated content, not a complete inventory of every place, village, attraction or business in Cyprus.


LANGUAGE EXPANSION (12 LANGUAGES)
See LANGUAGE_EXPANSION_STATUS_EL.md. German (de), French (fr), Portuguese (pt) and Hindi (hi) have been added to the homepage language selector. Core homepage labels are translated; remaining content still needs full localization.


LANGUAGE EXPANSION UPDATE: The homepage selector now includes 19 language codes: en, el, es, it, zh, ja, ar, tr, de, fr, pt, hi, fi, sv, da, pl, ro, bg, fil. See LANGUAGE_EXPANSION_STATUS_EL.md for translation coverage and remaining localization work.

LANGUAGE SELECTOR: 19 languages are now available on the homepage: en, el, es, it, zh, ja, ar, tr, de, fr, pt, hi, fi, sv, da, pl, ro, bg, fil. See LANGUAGE_EXPANSION_STATUS_EL.md for coverage limits.


LANGUAGE UI UPDATE (19 LANGUAGES)
--------------------------------
- The shared language runtime now provides English fallback for missing UI keys and supports translated placeholders, titles and accessibility labels.
- Dynamic attraction, beach and business-directory result states/categories are localized in all 19 language options.
- Content descriptions and partner-submitted text remain in their source language until reviewed translations are prepared. No automatic machine translation is presented as verified.
- Run `node validate-languages.js` to check the 19-language dynamic UI dictionary and page selectors.
- See LANGUAGE_EXPANSION_STATUS_EL.md for the exact localization coverage and limitations.


OWNER DASHBOARD — LIVE API INTEGRATION
--------------------------------------
- dashboard.html now uses the protected admin API instead of sample/demo records.
- With a configured ADMIN_API_TOKEN, it shows live pending partner applications, pending listings, open AI tickets, service status and recent admin actions.
- Partner applications can be approved/rejected; approved applications can receive a one-time 72-hour activation link. Email is not sent automatically.
- Partner listings can be published/rejected. AI tickets can be closed.
- Admin token is entered by the owner and kept in page memory only; it is not stored in localStorage/sessionStorage or shipped in frontend code.
- See ADMIN_DASHBOARD_GUIDE_EL.md and PRODUCTION_READINESS_CHECKLIST_EL.md.
- This remains a pre-production MVP: shared admin token (no MFA/roles), no email provider, no real booking/payment, no dynamic CMS for the destination registry.


CONTENT CMS (29/11/2026)
The owner dashboard includes an internal CMS for the 144-record Cyprus content registry. On first backend start with an empty content_records table, records are seeded from data-registry.json. Admins can search, create and edit entries and save per-language translations in SQLite. See CONTENT_CMS_GUIDE_EL.md. CMS edits do not yet publish to the static public website or write back to the JSON/CSV registry.

Trip planner: open trip-planner.html to build a 1–14 day suggested Cyprus itinerary. See TRIP_PLANNER_GUIDE_EL.md for accuracy, map privacy and current limitations.


SECURITY & MARKETPLACE LAUNCH GATES (29/11/2026)
------------------------------------------------
- Partner login and activation now have dedicated IP-based failed-attempt limits; public partner applications have an hourly limit; admin failed authentication is rate-limited.
- Private admin and partner API responses are marked Cache-Control: no-store. Unknown partner email login attempts run a dummy password hash to reduce timing-based account enumeration.
- PARTNER_APPLICATIONS_ENABLED defaults to false. The public config endpoint reports partner application, booking and payment feature states. The application form stays disabled until the final privacy notice and partner terms are published and the flag is intentionally enabled.
- Real bookings and payments remain disabled. See MARKETPLACE_LEGAL_COMPLIANCE_GATE_EL.md for Cyprus travel-agency licensing, self-service accommodation registration, GDPR, consumer and marketplace payout launch gates.
- Run `node validate-security-hardening.js` with the other validators.
