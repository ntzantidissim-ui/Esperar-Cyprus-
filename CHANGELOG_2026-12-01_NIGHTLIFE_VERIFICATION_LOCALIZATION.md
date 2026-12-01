# Changelog — Nightlife directory verification and localization — 2026-12-01

- Added The Meeting Bar, Rum & Jam and Monara Live Music Sports Bar in Paphos, using the venues' official websites for address, contact and published hours/programming.
- Localized the 17 most recently added nightlife records into the nine supported non-English languages (Greek, German, French, Spanish, Italian, Russian, Arabic, Polish and Chinese); brand names remain unchanged where appropriate.
- Corrected Beeroom's official address to Alfredou 4 & 6 and removed a phone number not present in the official tourism directory.
- Updated Chernobyl Cocktail Bar hours from its official FAQ (closed Wednesday; 20:00–01:00) and updated The Castle Club's official seasonal operation and wheelchair-accessibility information.
- Nightlife records: 35. Total registry records: 270. No new restaurant records were added.

## 1 December 2026 — Nightlife source and hours accuracy

- Updated the verification status for Guaba Beach Bar, Lush Beach Bar Resto, Chernobyl Cocktail Bar, The Castle Club and Ghetto Cocktail Bar to indicate that official venue websites list address/contact details; this does not certify that a venue is open at the time of a visit.
- Corrected Chernobyl Cocktail Bar's English and Greek descriptions and notes: its official FAQ lists 20:00–01:00 with Wednesdays closed, while its contact page lists daily 18:30–01:00. The directory now flags this discrepancy and advises visitors to confirm directly instead of presenting one schedule as definitive.
- Synchronized `data-registry.json` and `data-registry.csv`; no venues or restaurants were added.

## 2 December 2026 — Greek Nightlife description QA

- Rewrote 17 Nightlife descriptions that had been incorrectly left in English in the Greek language field; the Greek source description and `translations.el.description` now match.
- Synchronized the 17 corrected descriptions in `data-registry.csv` with `data-registry.json`.
- Strengthened `validate-languages.js` so future Nightlife entries fail validation if their Greek description is not actually written in Greek.


## 2 December 2026 — Nightlife final quality assurance

- Completed a focused QA pass across all 38 Nightlife records (20 outside Nicosia).
- Confirmed that every Nightlife record has a structured address, reviewed English address, map-search query and source URL.
- Confirmed that all 38 records contain name, locality, district, kind, description and notes in all nine approved non-English languages: Greek, German, French, Spanish, Italian, Russian, Arabic, Polish and Chinese.
- Confirmed that the 273-row JSON registry and CSV registry match across the checked source fields, including all 38 Nightlife records.
- Confirmed that the existing city-directory UI maps the `nightlife` registry category to the existing `bar` / Nightlife filter. No additional top-level section was introduced.
- Confirmed that 34 of 38 records have a sourced phone number; no unsupported phone numbers were added.
- No coordinates were invented. All 38 records retain a map-search query; verified coordinates remain empty until supported by a reliable geospatial source.
- Strengthened `validate-registry.js` to fail if a Nightlife record lacks its structured address, map-search query or any of the six required fields in one of the nine approved languages.
- Refreshed `DATA_REGISTRY_QA_REPORT.json` and `DATA_REGISTRY_GUIDE_EL.md` to reflect the 273-record registry and current Nightlife QA results.
- Official licensing cross-reference: the Deputy Ministry of Tourism's Catering and Entertainment Establishments List, published 22/06/2026, with the referenced district PDFs dated 19/06/2026: https://www.gov.cy/tourism/en/documents/catering-and-entertainment-establishments-list/
- Operational caveat retained: source-linked information and licensing-directory inclusion do not independently confirm that a venue is currently open. Opening hours, seasonal operation and availability must be confirmed directly.


## 2 December 2026 — Ten curated Nightlife additions

- Added ten new venues across Nicosia, Limassol, Larnaca, Paphos and Ayia Napa: Neverland Rock Bar, Ella Music House, Summer Breeze Club, 7seas, Columbia Beach, ETKO, Ammos Beach Bar & Restaurant, Antasia Beach Club, Kaliva On The Beach and Aqua Club.
- Selection focused on venues with official websites/current event information, with Ella Music House supported by recent Cyprus Mail coverage and event listings. Each record includes a source link, structured Greek and English addresses, a map-search query and the required language fields.
- Added the nine approved language fields (Greek, German, French, Spanish, Italian, Russian, Arabic, Polish and Chinese) for every new record.
- Recorded seasonal/operational caveats rather than implying guaranteed current opening: Summer Breeze's official site announces a summer 2027 return; Antasia's current contact page lists its rooftop and beach areas as closed; ETKO is classified as an event venue/music space.
- Phone numbers were included only where supported by source evidence. No coordinates were invented and no restaurant records were added.
- Synchronized the JSON and CSV registries. Latest totals: 48 Nightlife records and 283 total records.
