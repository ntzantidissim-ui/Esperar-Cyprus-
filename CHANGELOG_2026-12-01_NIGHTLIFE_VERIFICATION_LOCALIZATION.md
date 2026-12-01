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
