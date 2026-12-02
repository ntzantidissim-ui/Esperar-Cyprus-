# Village photo audit baseline — 2026-12-02

## Scope and caution

This is a **code-level baseline**, not a visual or legal approval. The source files were inspected on the repository default branch. The audit identifies village cards in `index.html`, village records in `data-registry.json`, and explicit village photo background rules in `styles.css`. It does not yet verify that remote image URLs load, depict the correct village, meet quality standards, or carry valid reuse rights.

## Counts

- Village records in data registry: **121**
- Village cards in homepage static HTML: **124**
- Cards with explicit CSS photo background rules: **10**
- Cards without an explicit CSS photo background rule: **114**
- Cards with a visible photo-credit link: **6**

The registry and static homepage counts differ by **3**; reconcile before treating the homepage list as the canonical 121-village set.

## Explicit photo rules found

- **Pano Lefkara** (`lefkara`): "https://commons.wikimedia.org/wiki/Special:FilePath/Lefkara%20-%20Street.jpg?width=1200" — no visible credit link in the card HTML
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

1. Reconcile the 121 registry records against the 124 homepage cards by stable village identity.
2. Render the live homepage and inspect each village card; CSS-only inspection cannot rule out dynamically supplied imagery.
3. For each displayed photo, verify subject/location, resolution/composition, source file page, license, author and required attribution.
4. Mark each village as `approved`, `replace`, `missing`, or `pending_verification`; never treat a gradient or placeholder as an approved photograph.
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
