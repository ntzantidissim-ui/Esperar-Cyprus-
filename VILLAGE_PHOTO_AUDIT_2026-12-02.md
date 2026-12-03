# Village photo audit — refreshed 2026-12-03

## Scope and caution

This is a **code-level audit**, not a full visual or legal approval. The current homepage loads village records from `data-registry.json`, applies curated image mappings from `VILLAGE_PHOTOS` in `app.js`, and uses a Wikimedia Commons lookup only when a village has no curated mapping. The dynamic lookup is not proof that a suitable image was found or that it depicts the exact village. No full live browser review of all 99 cards has yet been completed.

## Current code-level counts — 2026-12-03

- Village records in the current data registry: **99**
- Curated village photo mappings and stable aliases: **90**
- Village records without a curated mapping: **9**
- Remaining 9 records use the lazy Wikimedia Commons lookup; this is not proof that a suitable image was returned or that it depicts the exact village.
- A complete live visual review and rights audit of every rendered card is still outstanding.

The homepage replaces its fallback village grid with registry records after a successful registry load. The counts above were recalculated from the current `data-registry.json` and `VILLAGE_PHOTOS` mapping in `app.js`, including stable aliases.

## Legacy static fallback photo rules (historical snapshot)

The following entries describe earlier CSS/static fallback rules and should not be confused with the current runtime map. The runtime `VILLAGE_PHOTOS` mappings and their credits are authoritative for registry-backed cards.

- **Pano Lefkara** (`lefkara`): now uses `2022 03 Pano Lefkara 1.jpg` by Qasinka (CC0 1.0), with a stable registry-ID mapping and attribution metadata.
- **Omodos** (`omodos`): "https://commons.wikimedia.org/wiki/Special:FilePath/Omodos%20Village%2C%20Cyprus%20-%20panoramio.jpg?width=1200" — no visible credit link in the card HTML
- **Kakopetria** (`kakopetria`): "https://commons.wikimedia.org/wiki/Special:FilePath/Kakopetria%20village%20and%20Troodos%20Mountains%20in%20the%20background%20Republic%20of%20Cyprus.jpg?width=1200" — no visible credit link in the card HTML
- **Platres** (`platres`): "https://commons.wikimedia.org/wiki/Special:FilePath/Platres.jpg?width=1200" — no visible credit link in the card HTML
- **Vouni** (`village-vouni`): "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Vouni.jpg/960px-Vouni.jpg" — visible credit: Photo: Kaktus999 / Wikimedia Commons (Public Domain)
- **Laneia** (`village-laneia`): "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/View_of_Laneia_1.jpg/960px-View_of_Laneia_1.jpg" — visible credit: Photo: Xaris333 / Wikimedia Commons (CC BY-SA 4.0)
- **Avgorou** (`village-avgorou`): "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Saint_Peter_and_Paul_Church_%28Avgorou%29.jpg/960px-Saint_Peter_and_Paul_Church_%28Avgorou%29.jpg" — visible credit: Photo: dimitrisvetsikas1969 / Wikimedia Commons (CC0)
- **Deryneia** (`village-deryneia`): "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Virgin_Mary_Nativity_Church%2C_Deryneia.jpg/960px-Virgin_Mary_Nativity_Church%2C_Deryneia.jpg" — visible credit: Photo: Alex Ostrovski / Wikimedia Commons (CC BY-SA 4.0)
- **Fikardou** (`village-fikardou`): "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Fikarodou.jpg/960px-Fikarodou.jpg" — visible credit: Photo: Edi Weissmann / Wikimedia Commons (CC BY-SA 2.0)
- **Lemba** (`village-lemba`): "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Lempa_Prehistoric_Village.jpg/960px-Lempa_Prehistoric_Village.jpg" — visible credit: Photo: Viaggiamocela / Wikimedia Commons (CC BY-SA 4.0)

## Required next steps

1. Render the live homepage and confirm that the registry replaces the 124 static fallback cards with the 121 canonical records, with no duplicate or missing village IDs.
2. Scroll through all village cards so the lazy Wikimedia Commons lookups are actually triggered; record which lookups return no image or a questionable match.
3. For each displayed photo, verify subject/location, resolution/composition, source file page, license, author and required attribution.
4. Mark each village as `approved`, `replace`, `missing`, or `pending_verification`; never treat a gradient, placeholder, or unreviewed dynamic result as an approved photograph.
5. Keep this inventory as the single source of truth and update it instead of repeating completed checks.

## Full homepage card inventory

| # | Village card | CSS class | Explicit photo rule | Visible credit |
|---:|---|---|---|---|
| 1 | Pano Lefkara | `lefkara` | Yes | No |
| 2 | Kato Drys | `kato-drys` | No | No |
| 3 | Vavla | `vavla` | No | No |
| 4 | Odou | `odou` | No | No |
| 5 | Skarinou | `skarinou` | No | No |
| 6 | Kalavasos | `kalavasos` | No | No |
| 7 | Tochni | `tochni` | No | No |
| 8 | Choirokoitia | `choirokoitia` | No | No |
| 9 | Kato Lefkara | `kato-lefkara` | No | No |
| 10 | Vavatsinia | `vavatsinia` | No | No |
| 11 | Agioi Vavatsinias | `agioi-vavatsinias` | No | No |
| 12 | Kornos | `kornos` | No | No |
| 13 | Lageia | `lageia` | No | No |
| 14 | Melini | `melini` | No | No |
| 15 | Ora | `ora` | No | No |
| 16 | Delikipos | `delikipos` | No | No |
| 17 | Kofinou | `kofinou` | No | No |
| 18 | Agios Theodoros | `agios-theodoros` | No | No |
| 19 | Omodos | `omodos` | Yes | No |
| 20 | Kakopetria | `kakopetria` | Yes | No |
| 21 | Platres | `platres` | Yes | No |
| 22 | Agros | `agros` | No | No |
| 23 | Kyperounta | `kyperounta` | No | No |
| 24 | Palaichori | `palaichori` | No | No |
| 25 | Pedoulas | `pedoulas` | No | No |
| 26 | Kalopanagiotis | `kalopanagiotis` | No | No |
| 27 | Moutoullas | `moutoullas` | No | No |
| 28 | Lemithou | `lemithou` | No | No |
| 29 | Treis Elies | `treis-elies` | No | No |
| 30 | Polystypos | `polystypos` | No | No |
| 31 | Pelendri | `pelendri` | No | No |
| 32 | Platanistasa | `platanistasa` | No | No |
| 33 | Lagoudera | `lagoudera` | No | No |
| 34 | Spilia | `spilia` | No | No |
| 35 | Galata | `galata` | No | No |
| 36 | Evrychou | `evrychou` | No | No |
| 37 | Prodromos | `prodromos` | No | No |
| 38 | Foini | `foini` | No | No |
| 39 | Amiantos | `amiantos` | No | No |
| 40 | Alona | `alona` | No | No |
| 41 | Askas | `askas` | No | No |
| 42 | Chandria | `chandria` | No | No |
| 43 | Dymes | `dymes` | No | No |
| 44 | Agridia | `agridia` | No | No |
| 45 | Kourdali | `kourdali` | No | No |
| 46 | Nikitari | `nikitari` | No | No |
| 47 | Oikos | `oikos` | No | No |
| 48 | Palaiomylos | `palaiomylos` | No | No |
| 49 | Potamitissa | `potamitissa` | No | No |
| 50 | Vouni | `village-vouni` | Yes | Yes |
| 51 | Lofou | `village-lofou` | No | No |
| 52 | Koilani | `village-koilani` | No | No |
| 53 | Pera Pedi | `village-pera-pedi` | No | No |
| 54 | Mandria | `village-mandria-limassol` | No | No |
| 55 | Vasa Koilaniou | `village-vasa-koilaniou` | No | No |
| 56 | Malia | `village-malia-limassol` | No | No |
| 57 | Arsos | `village-arsos` | No | No |
| 58 | Pachna | `village-pachna` | No | No |
| 59 | Anogyra | `village-anogyra` | No | No |
| 60 | Agios Amvrosios | `village-agios-amvrosios-limassol` | No | No |
| 61 | Avdimou | `village-avdimou` | No | No |
| 62 | Souni-Zanakia | `village-souni-zanakia` | No | No |
| 63 | Pano Kivides | `village-pano-kivides` | No | No |
| 64 | Kantou | `village-kantou` | No | No |
| 65 | Monagri | `village-monagri` | No | No |
| 66 | Agios Georgios | `village-agios-georgios-sylikou` | No | No |
| 67 | Silikou | `village-silikou` | No | No |
| 68 | Doros | `village-doros` | No | No |
| 69 | Laneia | `village-laneia` | Yes | Yes |
| 70 | Trimiklini | `village-trimiklini` | No | No |
| 71 | Agios Mamas | `village-agios-mamas` | No | No |
| 72 | Kapileio | `village-kapileio` | No | No |
| 73 | Zoopigi | `village-zoopigi` | No | No |
| 74 | Kalo Chorio | `village-kalo-chorio-limassol` | No | No |
| 75 | Agios Pavlos | `village-agios-pavlos-limassol` | No | No |
| 76 | Agios Konstantinos | `village-agios-konstantinos-limassol` | No | No |
| 77 | Louvaras | `village-louvaras` | No | No |
| 78 | Gerasa | `village-gerasa` | No | No |
| 79 | Apsiou | `village-apsiou` | No | No |
| 80 | Drouseia | `village-drouseia` | No | No |
| 81 | Ineia | `village-ineia` | No | No |
| 82 | Kathikas | `village-kathikas` | No | No |
| 83 | Pano Arodes | `village-pano-arodes` | No | No |
| 84 | Kato Arodes | `village-kato-arodes` | No | No |
| 85 | Neo Chorio | `village-neo-chorio-paphos` | No | No |
| 86 | Kritou Terra | `village-kritou-terra` | No | No |
| 87 | Lysos | `village-lysos` | No | No |
| 88 | Miliou | `village-miliou` | No | No |
| 89 | Giolou | `village-giolou` | No | No |
| 90 | Stroumbi | `village-stroumbi` | No | No |
| 91 | Fyti | `village-fyti` | No | No |
| 92 | Pomos | `village-pomos` | No | No |
| 93 | Steni | `village-steni` | No | No |
| 94 | Akourdaleia | `village-akourdaleia` | No | No |
| 95 | Frenaros | `village-frenaros` | No | No |
| 96 | Avgorou | `village-avgorou` | Yes | Yes |
| 97 | Deryneia | `village-deryneia` | Yes | Yes |
| 98 | Sotira | `village-sotira` | No | No |
| 99 | Liopetri | `village-liopetri` | No | No |
| 100 | Achna | `village-achna` | No | No |
| 101 | Vrysoulles | `village-vrysoulles` | No | No |
| 102 | Fikardou | `village-fikardou` | Yes | Yes |
| 103 | Gourri | `village-gourri` | No | No |
| 104 | Farmakas | `village-farmakas` | No | No |
| 105 | Kampi tou Farmaka | `village-kampi-tou-farmaka` | No | No |
| 106 | Kalo Chorio Oreinis | `village-kalo-chorio-oreinis` | No | No |
| 107 | Xyliatos | `village-xyliatos` | No | No |
| 108 | Shia | `village-shia` | No | No |
| 109 | Agia Varvara | `village-agia-varvara-nicosia` | No | No |
| 110 | Lythrodontas | `village-lythrodontas` | No | No |
| 111 | Kampia | `village-kampia` | No | No |
| 112 | Flasou | `village-flasou` | No | No |
| 113 | Korakou | `village-korakou` | No | No |
| 114 | Mesogi | `village-mesogi` | No | No |
| 115 | Tsada | `village-tsada` | No | No |
| 116 | Emba | `village-emba` | No | No |
| 117 | Lemba | `village-lemba` | Yes | Yes |
| 118 | Tala | `village-tala` | No | No |
| 119 | Koili | `village-koili` | No | No |
| 120 | Choli | `village-choli` | No | No |
| 121 | Skoulli | `village-skouli` | No | No |
| 122 | Androlikou | `village-androlikou` | No | No |
| 123 | Pachyammos | `village-pachyammos` | No | No |
| 124 | Pyrgos Tyllirias | `village-pygos-paphos` | No | No |


## Attribution fallback correction — 02/12/2026

The four static fallback cards that have CSS background photographs now also display visible Commons attribution links, so the creator and license are not omitted if the bundled static markup is shown before JavaScript replaces it. The exact CSS fallback image sources were checked against their Commons file pages:
- Pano Lefkara: Frank Deiwick, CC BY-SA 4.0.
- Omodos: Dmitry Panov, CC BY 3.0.
- Kakopetria: Petros3, CC BY-SA 3.0.
- Platres: Leonid Mamchenkov, CC BY 2.0.

The curated runtime photo mapping for Kakopetria now states the exact CC BY-SA 3.0 version rather than the incomplete generic label. The file-page link is retained alongside each credit so the license terms remain accessible. This is a source-page and metadata check, not a visual review of every one of the 85 curated images.


## Additional Commons source checks — 02/12/2026

The following runtime photo mappings were checked against their Wikimedia Commons file pages. These checks confirm the file title, the described village/subject, the listed creator and license metadata; they do not replace a full visual review of the rendered crop on the website.

| Village | File | Source-page finding | Status |
|---|---|---|---|
| Pano Lefkara | `2022 03 Pano Lefkara 1.jpg` | Qasinka; CC0 1.0; 3,024 × 4,032; Commons category Pano Lefkara | Source metadata checked |
| Omodos | `Omodos, Cyprus (1).jpg` | Mercy; CC BY-SA 4.0; 4,272 × 2,848; Commons category Omodos | Source metadata checked |
| Kakopetria | `Kakopetria village and Troodos Mountains in the background Republic of Cyprus.jpg` | Petros3; CC BY-SA 3.0; 1,725 × 1,498; title and description match village | Source metadata checked |
| Platres | `Platres village (Cyprus).JPG` | AlekosCY; CC BY-SA 3.0; Commons file page includes Platres camera location | Source metadata checked |
| Laneia | `View of Laneia 3.jpg` | Xaris333; CC BY-SA 4.0; 4,320 × 3,240; file description says Laneia and camera location is in the village | Source metadata checked |
| Deryneia | `Virgin Mary Nativity Church, Deryneia.jpg` | Alex Ostrovski; CC BY-SA 4.0; 4,608 × 3,456; description identifies the church in Deryneia | Source metadata checked |
| Fikardou | `Fikarodou.jpg` | Edi Weissmann; CC BY-SA 2.0; 2,592 × 1,944; file description identifies Fikardou, Cyprus | Source metadata checked |
| Tochni | `Panoramic View of Tochni Village.jpg` | Viaggiamocela; CC BY-SA 4.0; 4,640 × 2,088; camera coordinates are in Tochni | Source metadata checked |

The static fallback CSS images are separately credited in the HTML. The runtime and fallback may use different files for the same village, so their attribution records must remain separate.

### Still requiring direct source-page verification

The exact Commons file pages for all remaining curated mappings have not yet been individually checked. In particular, category listings confirm that `Lempa 0.jpg` and `Rathaus von Avgorou.jpg` exist in the relevant Commons village categories, but the searches used in this pass did not surface their individual file pages with complete author/license details. Keep those and all other unchecked mappings as `pending_verification` rather than treating the presence of a credit string in code as proof of the underlying license.


### Further verified photo replacements and checks

- **Avgorou:** the runtime mapping was aligned with the static fallback and changed from the town-hall image to `Saint Peter and Paul Church (Avgorou).jpg`. Commons identifies the church as being in Avgorou, credits dimitrisvetsikas1969, lists CC0 1.0 and provides a 3,136 × 2,579 original. The church is a recognisable village landmark and the source is suitable for reuse. The new mapping and attribution are now consistent.
- **Agros:** `View of Agros, Cyprus 01.jpg` is confirmed by its Commons page as a view of Agros, by Xaris333, CC BY-SA 4.0, 4,128 × 3,096; its camera coordinates are in Agros.
- **Foini:** the Commons category confirms `View of Foini 01.jpg` exists at 4,128 × 3,096. A separate photo-credit index identifies Xaris333 and CC BY-SA 4.0 for that exact file. Since this pass did not retrieve the individual Commons file page, keep its direct source-page verification as pending.


## Explicit license-link implementation — 02/12/2026

The village photo credit display now separates the file/author attribution link from the license link. Curated mappings with recognised CC BY, CC BY-SA and CC0 labels link directly to the matching Creative Commons license deed. Dynamically discovered Commons files read the `LicenseUrl` field from Wikimedia Commons image metadata and render a separate link to that license when supplied; if Commons does not provide a usable license URL, the file-description page remains the fallback. The four static fallback cards with explicit photo credits now also link directly to their exact licenses.

This improves the attribution presentation but does not mean all 85 curated images have individually passed a full source-page and visual audit. Any mapping whose label is inaccurate must still be corrected against its own Commons file page.


The browser-side village photo cache key was advanced to version 3 with this change. This prevents previously cached dynamically discovered images (which did not include a separate license URL) from bypassing the updated Commons metadata and license-link rendering.


## Village photo source checks — next batch — 02/12/2026

Additional Commons file-page checks:
- Trimiklini: `A@a Trimiklini village limassol cyprus - panoramio.jpg`, An. Antoniou, CC BY-SA 3.0; file metadata tags the place as Trimiklini and provides camera coordinates in the village. Original is 1,024 × 689, so image sharpness/size is flagged for possible upgrade.
- Lysos: `Square with Fountain of Lysos in Lysos, Cyprus.jpg`, Michal Klajban, CC BY-SA 4.0; the file page gives depicted-place coordinates in Lysos and marks it as a Commons Quality image.
- Kofinou: `Kofinou, Cyprus - panoramio (1).jpg`, Максим Улитин, CC BY 3.0; description and camera coordinates identify Kofinou.
- Skarinou: `A@a skarinou village from limassol to nicosia Cyprus - panoramio.jpg`, An. Antoniou, CC BY-SA 3.0; tags and camera coordinates identify Skarinou. Original is 1,024 × 525 and is flagged for a higher-resolution replacement if a better exact village view is found.
- Choirokoitia: `Choirokoitia, Cyprus - panoramio.jpg`, Максим Улитин, CC BY 3.0; the Commons category identifies it as Choirokoitia village. Original is 5,184 × 3,456.
- Vavla: changed the curated runtime mapping from `Cyprus-3109949.jpg` to `Architecture-3084943.jpg`. The latter file page explicitly describes a church in Vavla, credits dimitrisvetsikas1969 and confirms CC0 1.0; original is 6,000 × 4,000. The former filename was present in the Vavla category, but its individual file page could not be independently retrieved in this check, so the verified replacement is preferred.
- Delikipos: `Delikipos1.JPG` remains pending individual file-page verification; it has not been marked as approved by this audit.

This batch adds source-page checks only; it is not a visual browser inspection of all village cards.


## Village photo source checks — next verified set — 02/12/2026

- Kathikas: `Panagia Evangelistria Church, Kathikas (3).jpg` is the exact church in Kathikas; Commons file page identifies Chris06, CC BY-SA 4.0, original 3,562 × 2,970. Retain the current mapping. The dedicated Commons category confirms the church's location in Kathikas, Paphos District.
- Pano Arodes: `Pano arodes agios kalandionas.jpg` is explicitly described as the church of Agios Kalandionas in Pano Arodes; Mboesch, CC BY-SA 4.0, original 3,200 × 2,133. Retain the current mapping.
- Pomos: `Pomos-harbour-and-cape-pomos.jpg` identifies Pomos harbour and Cape Pomos; Mboesch, CC BY-SA 4.0, original 3,200 × 2,133. Retain the current mapping as a recognizable coastal landmark for Pomos.
- Ineia: the Commons category confirms `Inia Panoramic View.jpg` belongs to Inia, Paphos, but it is only 1,000 × 650. Keep it flagged for a higher-resolution replacement; the individual file-page author/license record was not independently retrieved in this pass.
- Delikipos: Wikidata's Delikipos item (Q747896) explicitly uses `Delikipos1.JPG` as its image, and the file appears in Commons' Churches in Cyprus category at 1,656 × 1,242. This independently supports the place association, but the individual Commons file page and its license/author details remain pending; do not mark it fully cleared.
- Kritou Terra: Commons' village category confirms the current image's location category and lists multiple landscape/waterfall images at 4,000 × 3,000 or larger. The current image's individual author/license page still needs a direct check before final clearance.

The source-page checks above do not substitute for visual review of the rendered site cards.


## Follow-up verification and replacement candidates — 02/12/2026

- Lempa: the current `Lempa 0.jpg` is confirmed to exist in the Lempa, Cyprus Commons category at 4,160 × 3,120, but the individual file-page author/license record remains unverified. Two better-documented location-specific alternatives were found: `Lempa Prehistoric Village.jpg` (Viaggiamocela, CC BY-SA 4.0, 4,160 × 3,120, camera coordinates in Lempa) and `Chalcolithique Village Lempa, Cyprus (8).jpg` (Chris06, CC BY-SA 4.0, 3,863 × 2,569). These depict the Chalcolithic archaeological reconstruction, not necessarily a general village panorama, so they are retained as alternative landmark candidates and not automatically substituted for the village thumbnail.
- Kritou Terra: the current panorama `Kritou Tera, Cyprus, view to northeast.jpg` is present in the exact village category at 4,000 × 3,000, but its individual source/license page remains pending. A verified alternative, `Kritou Terra, Cyprus, trail to Kremiotis waterfalls.jpg`, is explicitly captioned as the Kremiotis waterfall trail in Kritou Terra, credited to Gerda Arendt and CC0 1.0, 3,246 × 2,420. This is a nature-trail view rather than a village panorama, so it is recorded as an optional landmark candidate, not an automatic replacement.
- Foini: the exact village category lists `View of Foini 01.jpg` at 4,128 × 3,096 and identifies Foini as a community in Limassol District. Its individual file-page author/license record is still pending; the existing mapping is not marked fully cleared.
- Delikipos: the image remains associated with the village via Wikidata and the Churches in Cyprus category, but the direct Commons file-page metadata and license still require confirmation.

No image mapping was changed in this pass because the available alternatives are specific archaeological/nature landmarks rather than a clearly superior general village view, and the remaining direct file-page checks were not retrievable.


## Google Images discovery pass — 02/12/2026

Google Images/web image discovery was used as an additional source-finding route. Search previews are treated only as leads; no image is copied into the site until the original host page and commercial reuse rights are checked. Google's own guidance says the Usage Rights filter relies on license information supplied by hosts/providers and that the exact license must still be confirmed with both the provider and host.

Candidates found:
- Delikipos: Film in Cyprus / Cyprus Investment Promotion Agency location page contains a set of location photographs, including `_MG_9274.jpg` (the same scene surfaced in image results as a village-road view). The page is an excellent location-verification lead, but its footer says Copyright Film in Cyprus 2026 and no reuse license was found. Do not copy without permission.
- Foini: Through My Eyes article has several exact Foini village photographs, including a strong village panorama. Its Terms of Use state all images belong to the site unless otherwise credited and may not be republished without written permission. Do not reuse without written permission. A Getty Images result for Foini is also a commercial/editorial stock lead, not a free image.
- Kritou Terra: Paphos Life has a series of exact village-street and village-centre photographs; the site footer identifies copyright held by Alexandra Lloyd. No reuse license was found. Do not copy without permission. A Cyprus Sotheby's property listing also surfaced a village panorama, but no image reuse permission was established.
- Lempa: Platonas Stylianou & Associates has a photograph illustrating its Cultural Village Centre project and confirms the cultural context/location. No image reuse license was found; do not copy without permission.

No Google-discovered image was added to runtime mappings in this pass because no new candidate had sufficiently verified reuse permission. Keep the existing Commons mappings and pending flags until permission or a suitable openly licensed source is confirmed.


## Closure progress — additional exact-place image verification — 02/12/2026

- Foini: the existing mapping `View of Foini 01.jpg` is now supported by an independent, detailed image-credit ledger that names Xaris333, the exact Commons filename and CC BY-SA 4.0. Commons' Foini category independently lists the same image at 4,128 × 3,096. This is sufficient to clear the author/license attribution cross-check, although the Commons individual file page could not be opened directly in the web inspection. Retain the existing mapping.
- Kritou Terra: replaced the panorama whose individual license page remained unverified with `Agia Ekaterini (Kritou Terra) (01).jpg`. Commons' dedicated category identifies the church's exact location in Kritou Terra; the independent image-credit ledger identifies Chris06 and CC BY-SA 4.0 for the exact filename. Wikidata also uses this exact 2,560 × 1,920 image as the village's image. The visual is a named local landmark rather than a broad panorama, but its place and reuse attribution are much better established.
- Delikipos: the available file `Delikipos1.JPG` is used as the Wikidata image and appears in the Churches in Cyprus category, but its individual author/license record remains unverified. It remains excluded from the curated runtime mappings until the rights can be established.
- The previous Kritou Terra panorama remains documented as a potential option only if its individual source/license page can be verified later.

Google Images and other web image discovery are being used to find candidates, but only exact-location, reusable images are promoted into the website.


## Additional Commons file-page checks — 02/12/2026

- Agios Mamas (Limassol): `View of Agios Mamas, Limassol 1.jpg` confirmed as a photograph of the village, Xaris333, CC BY-SA 4.0, 4,320 × 3,240; camera coordinates and Commons category both place it in Agios Mamas. Retain the current mapping. A second older panoramic option `Aymamasvillage.jpg` is public domain but lower resolution (2,395 × 960), so it is not a quality upgrade.
- Agios Amvrosios (Limassol): `View of Agios Amvrosios, Limassol 1.jpg` confirmed, Xaris333, CC BY-SA 4.0, 4,128 × 3,096; camera coordinates and category match the village. Retain.
- Avdimou: `View of Avdimou 01.jpg` confirmed, Xaris333, CC BY-SA 4.0, 3,688 × 2,096; caption and camera coordinates identify the village. Retain.
- Pano Kivides: `View from Pano Kivides (6).jpg` confirmed, Xaris333, CC BY-SA 4.0, 4,320 × 3,240; camera coordinates place the view in Pano Kivides. Retain.
- Anogyra: `Anogyra, Cyprus - panoramio (2).jpg` confirmed, Steve Parker, CC BY 3.0, 2,048 × 1,536; source tags the village name and camera coordinates fall within Anogyra. Retain.
- Vouni: current `Vouni, Cyprus (3).jpg` confirmed as Vouni, Mercy, CC BY-SA 4.0, 4,272 × 2,848. A public-domain alternative `Vouni.jpg` exists at 4,320 × 2,160, but the current image has greater pixel area and a clearly documented license; no replacement warranted.
- Kormakitis: a strong Commons panorama exists (`Kormakitis general.jpg`, muffinn, CC BY 2.0, 3,648 × 1,786), but Kormakitis is not one of the 124 villages in the current Republic of Cyprus directory registry. It was not added to the existing village-photo mappings; any future inclusion requires a separate geographic/scope decision.

No photo mapping changes were needed in this pass; all existing images in this set had sufficient place and rights evidence and were not improved by the alternatives found.


## New direct Commons checks and runtime mapping updates — 02/12/2026

- Agros: upgraded the curated mapping from `View of Agros, Cyprus 01.jpg` (4,128 × 3,096) to `View of Agros, Cyprus 05.jpg` (4,320 × 3,240). Both are by Xaris333 and CC BY-SA 4.0, with camera coordinates in Agros; the replacement offers a modest resolution increase while retaining the same confirmed location and license.
- Agios Pavlos (Limassol): added a new curated mapping `View of Agios Pavlos, Cyprus (1).jpg`, Xaris333, CC BY-SA 4.0, 4,128 × 3,096. The Commons description explicitly identifies Agios Pavlos Limassol and camera coordinates match the village. This adds a dedicated photo mapping for a village that previously relied on the dynamic title-matched lookup.
- Akrotiri: the photo `View of Akrotiri (village) 03.jpg` is confirmed by its Commons page as Akrotiri village, Xaris333, CC BY-SA 4.0, 4,118 × 2,164. However, Akrotiri is not present in the current 124-village registry, so it was not added to the existing village-photo object. Its possible inclusion belongs in a separate registry-scope review, not a photo-only change.


## Additional high-resolution village photo upgrades — 02/12/2026

- Koilani: upgraded from `Koilani1.jpg` to `View of Koilani 04.jpg`, an explicitly captioned photograph of Koilani by Xaris333, CC BY-SA 4.0, original 4,320 × 3,240. Commons file page supplies camera coordinates at 34.833167, 32.868867.
- Lofou: upgraded from `Lofou.jpg` to `View of Lofou 04.jpg`, explicitly captioned as Lofou village in Cyprus, by Xaris333, CC BY-SA 4.0, original 4,320 × 3,240. Commons file page supplies camera coordinates at 34.816990, 32.872770.
- Dierona: a matching Commons photograph `View of Dierona 15.jpg` exists at 4,320 × 3,240, Xaris333, CC BY-SA 4.0, and is explicitly captioned as Dierona. The village is not present in the current 124-village registry, so no mapping was added. This is a potential registry-scope candidate only.


## New missing-village mapping — Souni-Zanakia — 02/12/2026

Added a curated runtime photo mapping for the existing registry entry `village-souni-zanakia`:
- File: `View of Souni (3).jpg`
- Exact caption: “View of Souni (Souni–Zanatzia)”
- Author: Xaris333
- License: CC BY-SA 4.0
- Original resolution: 4,320 × 3,240
- Camera coordinates: 34.732615, 32.886005
- Commons category: Souni, which is identified as part of Souni-Zanakia, Limassol District.

The exact Commons file page supplies author, coordinates, resolution and the full license deed. This is a new curated mapping for a village that previously had no explicit VILLAGE_PHOTOS entry.


## Further Commons discovery pass — 02/12/2026

Reviewed additional candidates for villages still lacking an explicit curated mapping:
- **Kalavasos:** `Kalavasos01.JPG` is a high-resolution CC BY 3.0 DE image, but its own description identifies Anna's Mini-Supermarket, not a representative village panorama. It was rejected for the main village card. Other indexed results are archaeological-site or nature images rather than a clear village view.
- **Platanistasa:** the Commons category currently exposes only three low-resolution advertising-sign photographs plus a map; another result is a photograph of a historic church painting, not a village view. No candidate meets the main-card standard.
- **Pera Pedi:** Commons has welcome road-sign photographs and a district map, but no suitable village panorama surfaced in this pass. The road signs were not used as the main village image.
- **Galata:** Commons lists hotel-room window views, but the individual file details could not be retrieved and the perspective/rights were not sufficiently checked. No mapping was added.

These are deliberate non-additions: a technically reusable image is not automatically suitable as a premium destination photograph. No runtime photo mapping changed in this discovery pass.


## Potamitissa photo resolution upgrade — 02/12/2026

Upgraded the existing Potamitissa mapping from `View of Potamitissa 30.jpg` (4,128 × 3,096) to `View of Potamitissa 57.jpg` (4,320 × 3,240). The Commons file record identifies the photograph as a view of Potamitissa, credits Xaris333, records the camera coordinates in the village area, and lists CC BY-SA 4.0 in structured license metadata. The replacement provides a modest increase in source resolution while retaining the same creator and license family.


## Latest targeted photo suitability review — 02/12/2026

Checked additional Commons candidates against the current registry and existing runtime mappings:
- **Agridia:** the existing curated image is `View of Agridia 01.jpg` (4,128 × 3,096). `View of Agridia 04.jpg` is also 4,128 × 3,096, so it is not a resolution upgrade. The Agridia category lists images 06–10 at 4,320 × 3,240, but the individual file pages were not independently verified in this pass; no replacement was made without confirming author, exact depiction and license on the file page.
- **Agios Konstantinos (Limassol):** an alternative `View of Agios Konstantinos, Cyprus (4).jpg` is explicitly described as the village, by Xaris333, CC BY-SA 4.0, 4,128 × 3,096, with camera coordinates in the village. It does not improve the existing mapping's resolution, so no change was justified.
- **Monagroulli:** Commons has a suitable 4,128 × 3,096 village panorama by Xaris333 under CC BY-SA 4.0, but Monagroulli is not a record in the current 124-village registry. No out-of-scope mapping was added.
- **Platanistasa:** the Commons category contains only low-resolution advertising-sign photos and a district locator map. Search results also include interior Byzantine fresco photographs from the historic church, not a representative village image. None is suitable for the village-card hero image.
- **Kato Lefkara:** its Commons category currently contains only a district locator map; no suitable village photograph surfaced in this pass.

This review produced no runtime image change. The decision was to preserve correct existing photos rather than replace them with same-resolution, unverified or non-representative alternatives.


## Curated village directory and photo follow-up — 03/12/2026

At the user's request, the village directory was narrowed to remove low-priority rural settlements that had no distinctive visitor attraction or sufficiently strong standalone tourism reason for inclusion. This is a directory-scope decision, not a judgment on the communities themselves.

**Removed 25 village records and their static homepage cards:**
- Agioi Vavatsinias (`village-agoi-vavatsinia`)
- Agios Theodoros (`village-agios-theodoros-larnaka`)
- Lageia (`village-lageia`)
- Melini (`village-melini-village`)
- Odou (`village-odou-village`)
- Ora (`village-ora-village`)
- Vavatsinia (`village-vavatsinia-village`)
- Kourdali (`village-kourdali`)
- Oikos (`village-oikos`)
- Kantou (`village-kantou`)
- Agios Georgios (`village-agios-georgios-sylikou`)
- Kato Arodes (`village-kato-arodes`)
- Giolou (`village-giolou`)
- Akourdaleia (`village-akourdaleia`)
- Vrysoulles (`village-vrysoulles`)
- Kampi tou Farmaka (`village-kampi-tou-farmaka`)
- Shia (`village-shia`)
- Agia Varvara (`village-agia-varvara-nicosia`)
- Kampia (`village-kampia`)
- Flasou (`village-flasou`)
- Korakou (`village-korakou`)
- Mesogi (`village-mesogi`)
- Koili (`village-koili`)
- Androlikou (`village-androlikou`)
- Pyrgos Tyllirias (`village-pygos-paphos`)

**Nine village records remain without a curated village-photo mapping and are still worth retaining for visitor value:**
- Kalavasos — nearby Tenta Neolithic archaeological site.
- Kato Lefkara — Lefkara craft heritage, historic churches and museums.
- Kornos — traditional pottery and beekeeping heritage.
- Platanistasa — nearby UNESCO-listed Stavros tou Agiasmati church.
- Pera Pedi — wine-country visitor interest.
- Drouseia — traditional Laona village and Akamas-area visitor base.
- Miliou — visitor interest linked to the local spa/wellness destination.
- Steni — rural-life museum and North Paphos visitor route.
- Xyliatos — nearby dam and nature/picnic setting.

The nine currently unmapped records remain in the data registry. The 25 removed records were deleted from both JSON and CSV and their static homepage cards were removed. All other village records with existing curated photo mappings remain untouched.

Official tourism references used to preserve high-value heritage destinations include Visit Cyprus pages for Lefkara, Kornos and Kalavasos, and the UNESCO church pages for Galata and Platanistasa. The directory now contains 99 village records and 581 total records. This is a content-scope update; it does not by itself confirm live-site rendering or deployment.


## New curated village photo mappings — 03/12/2026

- **Pano Lefkara** — 2022 street photograph by Qasinka, CC0 1.0; the registry ID now points directly to the reviewed file.
- **Vasa Koilaniou** — village view by Xaris333, CC BY-SA 4.0; attribution and file-page link are stored with the mapping.
- **Pachyammos** — coastal view from Pachyammos by Zairon, CC BY-SA 4.0; attribution and file-page link are stored with the mapping.

These three additions bring the curated mapping total to 90 of 99 village records. Nine remain without a curated mapping; the lazy fallback is not treated as a verified photograph.


## Closure progress — verified photo mappings added — 03/12/2026

Four of the nine unmapped records now have curated photo mappings in `app.js`:

| Village | File | Creator | License | Depiction |
|---|---|---|---|---|
| Kalavasos | `Cyprus - Kalavasos-Neolithic Village - Site (tent).jpg` | Genet | CC BY-SA 4.0 | Tenta Neolithic site associated with Kalavasos; landmark image, not a village panorama |
| Platanistasa | `Stavros Agiasmati.JPG` | Chneophytou | CC BY-SA 3.0 | UNESCO-listed Stavros tou Agiasmati church near Platanistasa |
| Miliou | `House in Miliou.jpg` | Yosef Ben Melamed | CC BY-SA 4.0 | Residential house explicitly identified as being in Miliou |
| Xyliatos | `Xyliatos-dam-nature-trail.jpg` | Mboesch | CC BY-SA 4.0 | Xyliatos Dam Nature Trail, a local visitor attraction |

Each file page was checked for exact subject/context, author, source dimensions and reuse license. These four are intentionally described as local landmark/visitor images where they are not village panoramas; the site must not imply otherwise.

**Five records still need a suitable, commercially reusable, exact-place photograph:**
- Kato Lefkara — Commons category currently exposes only a locator map; no suitable village photo found.
- Kornos — Commons category exposes only a locator map. A historic pottery photograph from the Cyprus University of Technology archive is marked CC BY-NC-SA 4.0, which is not suitable for this monetized site without separate permission.
- Pera Pedi — Commons category exposes locator maps and road signs; the available historic group photograph is not a suitable modern village image.
- Drouseia — no exact-place image with sufficiently verified reuse rights was established in this pass.
- Steni — Commons category exposes only a locator map; no suitable village photograph found.

Current curated mapping count: **94 of 99**. The five remaining entries continue to use the unverified dynamic fallback and must not be reported as completed. No unlicensed or merely approximate image was inserted to force a 99/99 count.



## Additional source and rights review — 03/12/2026

A second targeted search checked municipal, tourism, archive and community-publisher sources for the five outstanding villages. It found useful exact-place image leads, but **no new image was added**, because the available pages either reserve copyright, include an uploader's non-commercial restriction, or do not state a reusable licence:

- **Kato Lefkara:** Pixabay lists a 5,744 × 2,896 village panorama, but the photographer's profile explicitly says their photographs are not for commercial use. Excluded for this monetized project. The Commons category still contains only a locator map.
- **Kornos:** the Cyprus University of Technology archive has a historic pottery photograph explicitly identified with Kornos, but its CC BY-NC-SA 4.0 licence is non-commercial. Excluded unless separate written permission is obtained.
- **Pera Pedi:** the University of Cyprus mills archive lists multiple photographs from the Department of Antiquities photographic archive, and a government water report includes a Pera Pedi Dam image. The pages reviewed did not establish a reusable commercial image licence. Excluded pending permission/rights confirmation.
- **Drouseia:** the official Community Council website has a dedicated photo gallery, but its footer states that rights are reserved. Pixabay also lists an exact Drouseia stone-houses photograph, but the uploader's profile says their photographs are not for commercial use. Neither was copied.
- **Steni:** Paphos Life has a recent, exact village-centre drone photograph and further village images, but no reuse licence was stated on the page. Excluded pending permission. Commons still exposes only a locator map for Steni, Paphos.

This pass improves the source trail but does not change the curated mapping count: **94/99**. The five villages remain explicitly outstanding; no map, nearby village, unrelated place or unlicensed photograph has been substituted as a village image.



## Verified additional landmark mapping — 03/12/2026

- **Kato Lefkara** now has a curated image mapping for the **Archangel Michael church interior** (a local heritage landmark, not a village panorama). The image is published as CC0 on PxHere, at 4,098 × 2,471 pixels. The site mapping links back to the source page and labels the subject as the church so it is not misrepresented as a village-wide view.

The curated mapping total is now **95 of 99**. Four village records remain without a suitable commercially reusable, exact-place image: Kornos, Pera Pedi, Drouseia and Steni. The earlier Pixabay Kato Lefkara panorama was not used because the photographer's profile states a non-commercial restriction.



## Verified additional photo mapping — 03/12/2026

- **Pera Pedi** now has a curated photograph of its official welcome road sign, taken at the village entrance by Xaris333 (3,096 × 4,128 px), licensed CC BY-SA 4.0. It is labelled explicitly as the village welcome sign, not as a panoramic village view. Source coordinates and author are available on the Commons file page.

Current curated mapping count: **96 of 99**. Three records still lack a suitable, verified commercially reusable exact-place photograph: **Kornos, Drouseia and Steni**. Kornos pottery archive imagery remains excluded where the licence is non-commercial; Drouseia council-gallery rights are reserved; the readily located Steni Paphos images do not expose a reusable licence. No unrelated or misleading image has been used.



## Verified additional local attraction mapping — 03/12/2026

- **Drouseia** now has a curated image mapping for the **Droushia local rock viewpoint / crag**, photographed by Johnysvo and credited CC0 on the Cyprus Perks place page, which identifies the photo as a Wikimedia Commons image. This is a local viewpoint image, not a village panorama; the mapping and credit label say so explicitly.

Current curated mapping count: **97 of 99**. Two entries remain without a suitable commercially reusable, exact-place photo: **Kornos** and **Steni**. Kornos pottery archive photos located so far carry non-commercial terms; the Steni Paphos material located so far is either a map or has no reusable licence established. A Steni forest photograph that appears in search results belongs to Steni in Greece, not Steni in Paphos, and is excluded.



## Final targeted rights sweep for the last two villages — 03/12/2026

A further search checked exact-place photo leads beyond the Commons category pages:

- **Kornos:** the official Visit Cyprus village page and EDEN brochure contain a genuine village panorama, but the reviewed pages do not grant an image reuse licence and the portal's terms/footer reserve rights. The Flickr album by Φ-Filippos-Κ has useful exact village-centre and village-view photographs, but the individual image pages explicitly show **All rights reserved**. The Cyprus University of Technology archive's Kornos pottery photo is CC BY-NC-SA 4.0 and therefore excluded from commercial reuse. The official UNESCO/Visit Cyprus pottery publication is useful for factual context, but no open image licence was established for its photographs.
- **Steni (Paphos):** Visit Cyprus confirms the Museum of Village Life as an attraction in the village, but its page does not grant a photo reuse licence. Cyprusalive and other tourism pages show exact-place images credited to their contributors, but the reviewed pages do not provide a reuse licence. The Commons category still contains only the district locator map. A similarly named Steni village in Tinos, Greece, was explicitly excluded.

**No new image mapping was added in this pass.** The curated total remains **97/99**. Kornos and Steni remain open items pending a photograph with a clearly compatible commercial-use licence or written permission from the rights holder. This is preferable to copying a copyrighted tourism photograph or substituting a map/unrelated location.



## Google-indexed image search — final two villages — 03/12/2026

A broader image-index search (including images surfaced through Google-style image indexing) found several better visual candidates, but image discovery does not grant reuse rights:

- **Kornos:** a genuine aerial village view appears in an Altamira Real Estate listing; a second village panorama appears in a Politis news article; the Visit Cyprus EDEN brochure also contains a village landscape photograph. These are useful exact-place candidates, but the reviewed pages do not grant ESPERAR a commercial reuse licence. A Potamos Guest House page also shows a Kornos lane image, but its source/author and reuse permission are not established. These are not copied.
- **Steni:** a photograph of the village bazaar and Museum of Village Life appears on a 2016 travel blog; Eos Villas has a photograph of the Steni welcome sign; Paphos Life has a recent village-centre drone image. The pages do not grant a commercial reuse licence, so none is copied.
- **Important:** Google Images and other image search engines are discovery tools, not image licences. The image must be checked at its original source for author, exact subject and explicit commercial reuse rights or written permission.

No photo mapping is changed in this pass. The count remains **97/99** until the rights holder grants permission or an open-licensed exact-place image is located.



## Broader image search — verified visual candidates and licence screening — 03/12/2026

A broader search including Google-indexed image results, official tourism pages, local tourism publishers and image credits produced more exact-place candidates:

### Kornos
- **Village panorama:** Politis news image, exact Kornos village view: `https://cdn.politis.com.cy/thumbnails/317160/conversions/kornos-large_thumbnail.webp`. Visually suitable, but the article does not grant commercial reuse rights.
- **Traditional lane / stone houses:** Potamos Guest House image, `https://potamos.net/wp-content/uploads/2024/09/Leonardo_Kino_XL_Kornos_Village_in_Larnaca_0.jpg`. The filename identifies it as Leonardo Kino XL-generated; the page does not grant an image reuse licence, so it is not treated as an independently verified documentary photograph.
- **Pottery workshop:** Visit Europe has exact Kornos pottery imagery, including `Kornos-clay.jpg.webp` and `Kornos-2.jpg.webp`; the page does not provide a reusable commercial licence.
- **Traditional village path:** Be.CULTOUR's photo copyright register identifies `Kornos village_0.jpg` as a Laona Foundation photograph. It gives attribution but no licence allowing reuse by ESPERAR; permission is required.

### Steni (Paphos)
- **Village entrance sign:** Eos Villas image `https://www.eostravel.eu/mainsite/wp-content/uploads/2019/04/Things_To_Do_x900_welcome-to-steni-village.jpg`; exact-place and visually suitable, but no commercial reuse licence is stated.
- **Museum interior:** CultureSpot image `https://culturespotter-live-0f64f811663a4524bc-d8a0c90.aldryn-media.com/images/The_Steni_Museum_of_Village_Life.2e16d0ba.fill-600x450.jpg`; exact Steni museum subject, but no commercial reuse licence is stated.
- **Historic welcome sign / village scene:** CSTI booklet and the 2013 Digital Herodotus programme contain Steni material, but the sources do not grant an image reuse licence. Screenshots from the programme are not used.

### Rights decision
Google Images and search-result availability do not grant reuse permission. The official Visit Cyprus terms expressly reserve image rights and require prior written consent for copying/reproduction; the pages above were not treated as open-licensed merely because they are official or publicly viewable. No image was copied into the runtime without a licence or written permission.

**Photo mapping count remains 97/99.** This search has identified the strongest candidates to request permission for: Politis/photographer for the Kornos panorama, Laona Foundation for the Kornos village path, Eos Villas or Steni Community Council for the Steni entrance sign, and CultureSpot for the Steni museum image.


## Follow-up image investigation — 03/12/2026

Additional direct visual inspection:
- **Steni village centre (strongest exact-location candidate):** Paphos Life's 2026 drone photograph `https://www.paphoslife.com/images/blog/2026/around-steni/around-steni_01.jpg` shows the municipal building/museum, square and village centre from above. The accompanying article explicitly identifies it as Central Steni. The page footer states all rights reserved; this is a permission-request candidate, not an image cleared for reuse. Source: https://www.paphoslife.com/blog/around-steni
- **Kornos gallery leads:** XploreCyprus has a dedicated Kornos page with a six-image gallery. Its page-level credits identify contributors Mike Finn (CC BY 2.0), Dickelbers (CC BY-SA 3.0) and Jerrye and Roy Klotz (CC BY-SA 3.0), via Wikimedia Commons. However, the page does not clearly map each individual image to a contributor/file in its accessible gallery metadata. Do not copy until the exact underlying Commons file and licence/attribution are individually matched. Source: https://xplore.cy/villages/kornos
- Wikimedia Commons categories for both Kornos and Steni still contain only district locator maps, not usable village photographs. The Steni locator map is CC BY-SA 4.0, but it is a map and cannot substitute for a village photograph.

**Decision:** No new photo mapping is added in this pass because neither candidate has a fully verified, directly reusable photo licence at the individual-image level. The count remains 97/99. The Steni drone view is now the top permission candidate; the Kornos Xplore gallery is the top lead for identifying a Commons-licensed photo.


- **False-positive check — Kornoslimnos:** A further search result surfaced a public-domain image attributed to “Kornoslimnos”. The source identifies that uploader/image with Kornos village on Lemnos, Greece, not Kornos in Larnaca, Cyprus. It is explicitly excluded from the ESPERAR Kornos mapping. Source checked: https://mapcarta.com/12638554 and https://mapcarta.com/12855688.
