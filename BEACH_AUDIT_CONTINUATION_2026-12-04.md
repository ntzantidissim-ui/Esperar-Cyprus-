# Beach audit continuation — 2026-12-04

## Checks completed in this pass

### Loukkos tou Mandi Beach — Agia Napa
- Visit Cyprus identifies the beach as west of Agia Napa harbour and publishes GPS **34.982501, 33.998285**: https://www.visitcyprus.com/discover-cyprus/sun-sea/beaches/loukkos-tou-mandi-beach-blue-flag/
- The Department of Environment bathing-water profile independently gives the representative monitoring point as **34.9822 N, 33.9983 E** (ETRS89): https://www.moa.gov.cy/moa/environment/environmentnew.nsf/036392DAF6E5C666C22580AA0029A9E2/$file/13-PROFILE_LOUKOS-MANTH.pdf
- OpenStreetMap/Mapcarta beach geometry is nearby at **34.98245, 33.9984**: https://mapcarta.com/W1079234611
- Current static image candidate in the site: `Loukkos_tou_Mandi_Beach.jpg`, listed in Commons category Agia Napa Beach (4032 × 3024): https://commons.wikimedia.org/wiki/Category:Agia_Napa_Beach
- **Status:** location confirmed by official tourism and environmental sources; candidate file exists and is categorized appropriately, but the individual Commons file page could not be inspected in this pass. Do not mark the image licence or visual content approved yet.

### Kotzias / Kotsias Beach — Lemba, Paphos
- The 2025 Blue Flag list on Visit Cyprus lists **KOTZIAS** under **LEMBA** (not Pissouri): https://www.visitcyprus.com/wp-content/uploads/2025/08/BLUE-FLAGS-2025.pdf
- Lemba Community Council confirms Kotzia Beach is a beach managed/used by the community: https://www.lemba.org.cy/alles-drastiriotites/?lang=en
- Waze identifies Kotsias Beach at **R97V+4C5, Lempa 8260, Cyprus**: https://www.waze.com/live-map/directions/cy/paphos/lempa/kotsias-beach?to=place.ChIJIWL50c4H5xQRzJHq62n4YyU
- OpenStreetMap-derived Mapcarta point for Kotsia Beach is **34.81308, 32.39384**: https://mapcarta.com/W137702796
- A separate Mapcarta viewpoint record is **34.8134, 32.39374** and is not the beach geometry: https://mapcarta.com/N4586487389
- **Important name collision:** do not confuse Lemba's Kotsias/Kotzias Beach with **Kotzias Beach Apartments**, a hotel in Pissouri (Visit Cyprus lists that accommodation at 1 Ampelonos Street, Pissouri). The hotel's coordinates must not be assigned to the Lemba beach.
- **Status:** beach identity and Lemba locality confirmed by official/community sources. Coordinates above are OSM-derived and a Waze plus code, not an authoritative GPS coordinate published by an official beach source. Keep coordinate status pending; do not write these as verified official coordinates.

## Next actions
1. Inspect the individual Wikimedia Commons file page for `Loukkos_tou_Mandi_Beach.jpg` and verify the actual image, creator, and licence before approval.
2. Seek an official GPS coordinate for Kotzias/Kotsias Beach from Visit Cyprus, the Department of Environment, or Lemba Community Council. Until then retain pending coordinate status.
3. Continue only with beach records that still lack verified coordinates; do not repeat photo checks already marked confirmed.


## Reconciliation and next checks — 2026-12-04

- `konnos` is already present in `data-registry.json` with `coordinate_status: verified`, GPS 34.983780, 34.069160 and the official Visit Cyprus beach page as its coordinate source. No duplicate record or coordinate change was made.
- `ammos-kambouri` and `limnara` are also already present with verified official Visit Cyprus coordinates. The earlier conversational check did not require a new site edit.

### Ziatzi (Dome Beach), Ayia Napa — still pending
- The 2026 Blue Flag listing includes Ziatzi under Ayia Napa: https://en.sigmalive.com/56-beaches-and-two-marinas-in-cyprus-receive-blue-flags-for-2026/
- Visit Famagusta identifies Dome/Ziatzi Beach on the western tip of Ayia Napa: https://visitfamagusta.com.cy/ayia-napa-beaches/
- A current local guide describes Ziatzi/Dome as the long beach immediately beside Makronissos: https://ayianapa.net/beaches/ziatzi-beach/
- Coordinate candidates found online are inconsistent: 34.9823, 33.9529 (Zeach) versus 34.98237, 33.94969 (older Russian-language travel listing). Neither is an official published beach GPS coordinate, and the difference is material enough not to select one by guess.
- The name also appears in older descriptions for a smaller rocky beach, so the exact extent and identity of the registry entry need to be matched to the municipal beach boundary before adding a pin.
- **Decision:** leave `ziatzi` coordinates pending. Do not copy a third-party coordinate into the production registry without an authoritative or independently corroborated beach-specific point.

### Protaras map cross-check
The official Deputy Ministry of Tourism Protaras map names Nissia Gardens Beach, Vyzakia Beach, Loumbardi Bay, Minas Bay, Skoutarospilioi Bay, Armyropigano Bay and Potami Bay, confirming these are distinct mapped coastal features in the Protaras/Paralimni area: https://visitcyprus.com/wp-content/uploads/files/MAPS/CITY_TOUR_MAPS/Protaras_Map.pdf

The map is useful for identity and relative placement, but does not publish beach-specific GPS coordinates in its searchable text. It is not sufficient by itself to mark those records' coordinates verified.

## Next safe actions
1. Continue with the remaining Protaras/Paralimni beach records whose coordinate status is pending, using official beach pages or Department of Environment bathing-water profiles.
2. Keep distinct bays/beaches separate only where official mapping or municipal records support distinct identities.
3. Do not repeat checks on Konnos, Ammos tou Kambouri or Limnara unless a specific photo or data discrepancy is found.
4. Treat a missing stored image URL as a photo-review item, not automatic proof that the rendered card is blank; inspect the runtime image fallback before changing it.


## Official coordinate additions — 2026-12-04

Three previously pending beach records now have sourced points in `data-registry.json`:

- `potami`: 35.028611, 34.046660 — beach-specific GPS published by Visit Cyprus: https://www.visitcyprus.com/discover-cyprus/sun-sea/beaches/potami-beach-blue-flag/
- `skoutarospilioi`: 35.055041, 34.016199 — beach-specific GPS published by Visit Cyprus: https://www.visitcyprus.com/discover-cyprus/sun-sea/beaches/skoutarospilioi-beach-blue-flag/
- `vrysoudi-pro`: 35.044300, 34.031300 — Department of Environment bathing-water monitoring point for Vrysoudia, Paralimni municipality: https://www.moa.gov.cy/moa/environment/environmentnew.nsf/036392DAF6E5C666C22580AA0029A9E2/$file/28-PROFILE_VRYSOUDIA.pdf. This is explicitly a monitoring/sample point, not a surveyed beach-boundary centroid.

All three now have `coordinate_status: verified`, source URLs, verification notes and date 2026-12-04. Registry commit: `9905680353683c9f087c4a855833ed39108fa2c3`.

Cross-check: the official Municipality of Paralimni–Deryneia beach directory lists Armyropigado, Lombardi, Glyky Nero, Skoutarospilioi, Mina, Vrysoudia and Potami as distinct Blue Flag beaches; the official Visit Cyprus Protaras map separately names Vyzakia and Nissia Gardens. No coordinates were inferred from map labels alone: https://pdm.org.cy/en/places-of-interest/beaches/ and https://visitcyprus.com/wp-content/uploads/files/MAPS/CITY_TOUR_MAPS/Protaras_Map.pdf.

## Current reconciliation — 2026-12-04 (latest registry state)

The previous queue below this heading was stale because it still listed three beaches that had already been updated. It has been replaced with this current, registry-derived state.

### Newly verified official beach monitoring points

- `nissia-gardens`: 34.996541, 34.068918 — Department of Environment bathing-water profile for Nissia Gardens, Paralimni. The published coordinate is the representative bathing-water monitoring point, not a surveyed beach-boundary centroid. Profile: https://www.moa.gov.cy/moa/environment/environmentnew.nsf/all/AECE37833F9E1776C22580DC002B237E/$file/PROFILE_NISIA%20GARDENS_PARALIMNI.pdf?openelement
- `armyropigado`: 35.061342, 34.007364 — Department of Environment bathing-water profile for Armyropigado, Paralimni. The published coordinate is the representative bathing-water monitoring point, not a surveyed beach-boundary centroid. Profile: https://www.moa.gov.cy/moa/environment/environmentnew.nsf/all/AECE37833F9E1776C22580DC002B237E/$file/PROFILE_Armyropigado.pdf?openelement
- `mina`: 35.040512, 34.033748 — Department of Environment bathing-water profile for Minas, Paralimni. The published coordinate is the representative bathing-water monitoring point, not a surveyed beach-boundary centroid. Profile: https://www.moa.gov.cy/moa/environment/environmentnew.nsf/all/AECE37833F9E1776C22580DC002B237E/$file/PROFILE_MINAS_PARALIMNI.pdf
- `lombardi`: 35.003360, 34.063032 — Department of Environment bathing-water profile for Lombardi, Paralimni. The published coordinate is the representative bathing-water monitoring point, not a surveyed beach-boundary centroid. Profile: https://www.moa.gov.cy/moa/environment/environmentnew.nsf/all/AECE37833F9E1776C22580DC002B237E/$file/PROFILE_LOMPARDI_PARALIMNI.pdf
- `ziatzi`: 34.982300, 33.952900 — Department of Environment bathing-water profile for Ziatzi, Ayia Napa. The profile explicitly identifies the point as the centre of the beach where most bathers gather (ETRS89). Profile: https://www.moa.gov.cy/moa/environment/environmentnew.nsf/all/AECE37833F9E1776C22580DC002B237E/$file/17_PROFILE_ZIATZH.pdf?openelement

All five records have been saved to `data-registry.json` with source URLs, verification notes and date 2026-12-04. Relevant registry commits:
- `179ce3b8f0ed1ef478fd2e480e2a4b51ee77eff7` — Nissia Gardens and Armyropigado
- `883edb3c064db89ca2dc39bca9fb50b8bdf205b4` — Mina and Lombardi
- `c8c94ed0b15f3c7f1b5e13a238761cdf1d4ef622` — Ziatzi

### Latest coordinate additions after the previous reconciliation

Five further beach records were updated in `data-registry.json`:

- `latchi`: 35.039528, 32.404330 — geotagged Commons photo explicitly titled “Latchi beach”; representative photo/beach point, not surveyed boundary. CC BY 3.0. https://commons.wikimedia.org/wiki/File:Latchi_beach_9737_-_panoramio.jpg
- `lara`: 34.919468, 32.326632 — geotagged Commons photo explicitly titled “Lara Beach, Akamas Peninsula, Cyprus”; representative shore point, not surveyed boundary. CC BY 3.0. https://commons.wikimedia.org/wiki/File:Lara_Beach,_Akamas_Peninsula,_Cyprus_-_panoramio_(1).jpg
- `toxeftra`: 34.920327, 32.326803 — geotagged Commons photo explicitly described as Toxeftra Beach north of Agios Georgios Pegeias; representative shore point, not surveyed boundary. CC BY-SA 4.0. https://commons.wikimedia.org/wiki/File:Toxeftra_Beach_kz01.jpg
- `white-river`: 34.911442, 32.326955 — geotagged Commons photo captioned White River Beach, Peyia; independently consistent with the Commons category location. CC BY-SA 4.0. https://commons.wikimedia.org/wiki/File:White_River_Beach,_Peyia,_Cyprus_01.jpg
- `glyki-nero-pro`: 35.063833, 34.005156 — published WGS84 point for the distinct artificial Glyki Nero bathing beach in Protaras. Identity and municipality are corroborated by the Department of Environment's 2026 list, code `CY0003101000000009B`. Source: https://www.eurobeachhub.com/beach/glyki-nero/799 and official identity list: https://www.moa.gov.cy/moa/environment/environmentnew.nsf/0/9e7057f0fb6b8067c2257f6200327e0d?ExpandSection=-2&OpenDocument=&print=

These five records have source URLs, coordinate notes and date 2026-12-04 in the registry. The Protaras Glyki Nero point is deliberately separate from the already-verified Ayia Napa Glyki Nero point.

### Actual remaining coordinate queue

A fresh filter of `data-registry.json` (`category === "beach"` and `coordinate_status !== "verified"`) now returns exactly three records:

1. `vyzakia` — official Visit Cyprus accessibility documentation identifies Vyzakia/Cavo Maris, but the reviewed source does not publish an exact GPS point. Do not infer one from a general map label.
2. `paramali` — a third-party coordinate candidate exists, but it has not been independently corroborated against an authoritative beach-specific source. Keep pending.
3. `polys-latchi-cove` — this record represents a broad coastline rather than one discrete beach; do not assign a single arbitrary pin. The separate Polis Chrysochous Municipal Beach record is already verified.

Do not repeat checks on any of the newly verified records or on previously verified records. The remaining queue is intentionally limited to the three unresolved cases above.


## Final continuation update — 2026-12-04

- `vyzakia`: added GPS 35.001172, 34.065281 from the Paralimni Municipality Accessibility Guide (Obstacle-free Tourism / ERMIS II), which has a dedicated Vyzakia Beach entry and beach-specific GPS coordinates. This is a municipal guide source, not a guessed point. Registry commit: `2f333a2173fae8f5105d4a7ae102c02218b49432`. Source: https://keep.eu/api/project-attachment/9908/get_file/
- `amathus-public-baths`: added a specific photograph of the Amathus Roman bathhouse to `attractions.js`. Source page identifies the subject as Amathus Roman bathhouse, creator Jona Lendering, licence CC0 1.0. Removed this record from the no-auto-photo exclusion so the exact static photo can load. Commit: `0628d151296b884d5a517ea60250f781e395d887`. Source: https://www.livius.org/pictures/cyprus/limassol-amathus/amathus-roman-bathhouse-1/

### Reconciled beach coordinate queue

The latest registry contains 64 beach records: 63 have verified coordinates, one regional entry is explicitly marked `not_applicable`, and one beach remains pending a sufficiently authoritative point source.

1. `paramali` — a third-party candidate coordinate is not independently corroborated by an authoritative beach-specific source. Keep unpinned rather than inventing precision.
2. `polys-latchi-cove` — explicitly marked `not_applicable`: this is a broad coastline record, not one discrete beach. The separate Polis Chrysochous Municipal Beach entry is already verified.

Vyzakia is verified and must not be listed as pending again. The latest photo source is retained once (duplicate object key removed in commit `d5c3d6456be1718e96e6ca656a55e49801e99c53`). Previously verified beaches are not to be rechecked absent a specific discrepancy.


## Final reconciliation — 2026-12-04

- `paramali`: verified at **34.662704, 32.798676** using the embedded Google Maps location on the Paramali community's own page for “Paramali Turtle Beach”. The page explicitly says this is also known as Paramali Beach. The point is a representative beach access/area location, not a surveyed beach-boundary centroid. Source: https://paramalivillage.com/paramali-turtle-beach/ (embedded map: https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3281.6831359728535!2d32.79867631559344!3d34.66270439275938...). Registry commit: `8942cb08b184b039e1bf6fea734a0c867b63fa6c`.
- The latest `data-registry.json` contains 64 beach records: **63 with verified coordinates, 1 regional entry marked `not_applicable`, and 0 unresolved coordinate records**.
- `polys-latchi-cove` remains intentionally unpinned because it represents a broad coastal region, not one discrete beach. The separate Polis Chrysochous Municipal Beach record remains the verified navigable beach point.
- `amathus-public-baths` now has one static photograph of the Amathus Roman bathhouse, attributed to Jona Lendering under CC0 1.0, and the explicit static mapping is allowed through the photo loader. Do not duplicate or replace it without a specific visual mismatch.


## Kotsias Beach photo verification and runtime registry connection — 2026-12-04

- `kotsiatis`: added a photo titled **“Sunset over the cliffs of Kotsias beach on Mediterranean Sea near Paphos, Cyprus, November 2018”** by Sergei Gussev. The Flickr page identifies Kotsias Beach in the title and the page's licence link resolves to **CC BY 2.0**, which permits commercial reuse with attribution. Source: https://www.flickr.com/photos/sergeigussev/48186046711
- The original photo was opened and visually inspected; it depicts the rocky Kotsias shoreline at sunset. The image is now in `BEACH_STATIC_PHOTOS` and the beach record has matching image URL, source, creator and licence metadata in `data-registry.json`.
- Updated `beaches.js` so it now prefers the curated static beach photo, then the licensed beach image from `data-registry.json` (only when source, creator and licence are all present), and only then automatic Commons lookup. This makes audited registry photos usable by the actual beach directory instead of being bypassed by its search fallback.

The other beach IDs without a static mapping remain in the audit queue; no unverified image was copied just to fill a card.


## Follow-up verification — Loukkos tou Mandi photo — 2026-12-04

The earlier open item to inspect `Loukkos_tou_Mandi_Beach.jpg` is resolved. The individual Wikimedia Commons file page was opened and checked:
- Exact subject: **Loukkos tou Mandi Beach**, Agia Napa.
- Creator: **Marsupium**; own work, captured 15 November 2021.
- Licence: **CC0 1.0**, explicitly granted by the photographer.
- Camera GPS: **34.982731, 33.997842**, consistent with the beach location and the official/environmental monitoring area.
- File page: https://commons.wikimedia.org/wiki/File:Loukkos_tou_Mandi_Beach.jpg
- The existing `beaches.js` static mapping for `loukkos-manti` already uses this exact file, creator and CC0 licence. No code change or duplicate mapping was needed.

**Status:** image subject, creator, licence and location are confirmed; remove Loukkos tou Mandi from the pending photo-review queue. This closes the earlier “inspect the individual Commons file page” action.


## Additional beach-photo candidate screening — 2026-12-04

### Laourou Beach — candidate rejected
- A third-party directory page labels its image as Laourou Beach and credits Wojciech Biegun under CC BY-SA 3.0: https://guidecyprus.com/es/laourou-beach
- Following the page's Wikimedia Commons credit leads to **“Coral Bay near Paphos (winter) - panoramio (1).jpg”**, not a Laourou-specific photograph. The Commons file description says Coral Bay near Paphos; its camera location is **34.854821, 32.363673**, materially different from the official Laourou Beach GPS **34.947941, 32.313164** published by Visit Cyprus: https://commons.wikimedia.org/wiki/File:Coral_Bay_near_Paphos_(winter)_-_panoramio_(1).jpg and https://www.visitcyprus.com/discover-cyprus/sun-sea/beaches/laourou-beach-blue-flag/.
- **Decision:** do not map this image to Laourou. Although the licence is reusable with attribution, its documented subject/location do not match the Laourou record. The current beach photo queue remains open for a correctly matched image.

### Vyzakia Beach — candidate not reusable yet
- Search found a Commons file titled **“Chypre Vysakia Eglise 16062014 - panoramio.jpg”**, CC BY-SA 3.0, but its camera point and file description identify the **Vyzakia village/church**, not Vyzakia Beach. It must not be used for the beach card: https://commons.wikimedia.org/wiki/File:Chypre_Vysakia_Eglise_16062014_-_panoramio.jpg.
- The 2025 municipal accessibility guide includes an actual Vyzakia Beach photograph and identifies the cove, but the reviewed guide does not establish a separate open image-reuse licence. Treat it as a subject reference only, not a reusable asset: https://keep.eu/api/project-attachment/9908/get_file/.
- **Decision:** no new photo mapping. Keep Vyzakia pending a correctly matched image with explicit reuse permission.

These are screening decisions only; no image URLs or photo mappings were changed.
