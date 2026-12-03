const commonsFile=name=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(name)+'?width=1400';
const IMG={
 nicosia:'IMG_9220(4).WEBP',
 limassol:'IMG_9221.JPG',
 larnaca:'IMG_9218(1).JPG',
 paphos:'IMG_9222.JPG',
 'ayia-napa':'IMG_9223.JPG',
 troodos:'IMG_9232(1).jpeg',
 paralimni:commonsFile('FamagustaDistrict 01-2017 img03 Paralimni StDemetrius Church.jpg'),
 protaras:'IMG_9231.JPG',
 kyrenia:'assets/kyrenia-harbour.jpg',
 famagusta:commonsFile('Famagusta - Gazimagusa Geisterstadt Varosha 01.jpg')
};
const fallback=(a,b)=>`linear-gradient(135deg,${a},${b})`;
const cityTranslations={fr:{"nicosia":{"type":"Capitale • Histoire • Culture","intro":"La capitale de Chypre mêle remparts vénitiens, musées, cafés et histoire riche de la vieille ville.","history":"Nicosie est un centre majeur de l’île depuis des siècles. La vieille ville est entourée de fortifications vénitiennes remarquables, tandis que ses rues témoignent des influences byzantines, lusignaniennes, vénitiennes, ottomanes et modernes.","highlights":["Remparts vénitiens et porte de Famagouste","Musée municipal Leventis","Rue Ledra et vieille ville","Musée de Chypre"],"beaches":["Ville sans accès à la mer, idéale comme base pour découvrir la culture et faire des excursions","Accès facile au Troodos et aux villes côtières"],"food":"Tavernes traditionnelles, cuisine chypriote moderne, culture du café et vie nocturne animée dans la vieille ville et les quartiers centraux."},"limassol":{"type":"Front de mer • Vin • Vie nocturne","intro":"Une ville balnéaire cosmopolite avec une longue promenade, une marina, de nombreux restaurants et des sites antiques à proximité.","history":"Limassol s’est développée autour d’un important port du sud. Aujourd’hui, elle associe un front de mer moderne à des quartiers historiques. Les sites archéologiques voisins témoignent des anciens royaumes et de l’histoire médiévale de Chypre.","highlights":["Marina de Limassol","Vieille ville et quartier du château","Site archéologique de Kourion","Promenade du front de mer"],"beaches":["Lady’s Mile","Région de Governor’s Beach","Zone de Dasoudi"],"food":"Nombreux restaurants, fruits de mer, bars à vin et vie nocturne animée, avec des villages viticoles dans les environs."},"larnaca":{"type":"Culture • Plage • Plongée","intro":"Une vie paisible en bord de mer, des églises historiques, des paysages de lac salé et des sites réputés pour la plongée.","history":"Larnaca se trouve sur le site de l’ancienne Kition et possède une longue histoire liée au commerce, à la religion et à la mer. Son centre compact permet de découvrir facilement de nombreux sites à pied.","highlights":["Promenade de Finikoudes","Église Saint-Lazare","Lac salé de Larnaca","Hala Sultan Tekke"],"beaches":["Finikoudes","Plage de Mackenzie","Littoral de Dhekelia"],"food":"Restaurants en bord de mer, mezze traditionnels et bars autour de Finikoudes et de Mackenzie."},"paphos":{"type":"Patrimoine UNESCO • Littoral • Romance","intro":"Archéologie, mosaïques, promenades dans le port et paysages côtiers parmi les plus beaux de l’ouest de Chypre.","history":"Paphos possède une importance archéologique exceptionnelle et fut un ancien centre lié au culte d’Aphrodite. Villas romaines, mosaïques, tombeaux et quartier du port préservent les différentes périodes de son histoire.","highlights":["Parc archéologique de Kato Paphos","Tombeaux des Rois","Château et port de Paphos","Région du rocher d’Aphrodite"],"beaches":["Coral Bay","Plages municipales du littoral","Excursions à Akamas et au Lagon Bleu"],"food":"Restaurants de poissons dans le port, tavernes traditionnelles et bars à cocktails décontractés, avec davantage de vie nocturne à Kato Paphos."},"ayia-napa":{"type":"Plages • Vie nocturne • Grottes marines","intro":"Eaux turquoise réputées, plages de sable, vie nocturne et paysages côtiers spectaculaires.","history":"Ayia Napa est passée d’un petit village autour de son monastère médiéval à l’une des stations balnéaires les plus connues de Chypre, tout en conservant des sites culturels et des paysages naturels à proximité.","highlights":["Monastère d’Ayia Napa","Parc de sculptures","Grottes marines","Cap Greco à proximité"],"beaches":["Nissi Beach","Plage de Makronissos","Baie de Konnos à proximité"],"food":"Clubs de plage, restaurants internationaux, cuisine traditionnelle et vie nocturne réputée."},"kyrenia":{"type":"Port • Histoire • Culture","intro":"Kyrenia se trouve dans la partie nord de Chypre, sous contrôle turc depuis 1974. Elle ne fait pas partie des zones administrées par la République de Chypre.","history":"Kyrenia se trouve dans la partie nord de la République de Chypre et est sous occupation turque depuis 1974. L’opération militaire turque à Chypre a commencé le 20 juillet 1974; les Nations Unies indiquent que cette opération a conduit à l’occupation de territoires comprenant Kyrenia. La ville reste hors du contrôle effectif du gouvernement de la République de Chypre. Son port historique et son château comptent parmi ses sites les plus connus.","highlights":["Port de Kyrenia","Château de Kyrenia","Vieille ville historique"],"beaches":["Zones côtières de la région"],"food":"Tavernes, cafés et restaurants autour du vieux port."},"troodos":{"type":"Montagnes • Nature • Villages","intro":"Une région montagneuse aux forêts de pins, sentiers, villages traditionnels et églises historiques.","history":"Le massif du Troodos conserve un patrimoine culturel et religieux remarquable. Ses églises peintes, ses monastères et ses villages témoignent de siècles d’histoire chypriote.","highlights":["Églises peintes du Troodos (UNESCO)","Monastère de Kykkos","Villages traditionnels","Sentiers forestiers"],"beaches":["Région montagneuse sans plages; idéale pour les promenades et les excursions dans la nature"],"food":"Auberges de montagne, cuisine chypriote traditionnelle, produits locaux et vins des villages environnants."},"paralimni":{"type":"Ville traditionnelle • Culture • Région côtière","intro":"Une ville de l’est de Chypre qui associe traditions locales, patrimoine et accès aux stations balnéaires voisines.","history":"Paralimni est un centre historique et culturel de la région de Famagouste. Ses églises, son centre traditionnel et ses musées racontent l’histoire et les traditions locales.","highlights":["Musée municipal d’histoire nationale","Centre historique de Paralimni","Maison traditionnelle et musée folklorique"],"beaches":["Accès facile aux plages de Protaras et de la région de Famagouste"],"food":"Tavernes traditionnelles, cafés et restaurants proposant des spécialités chypriotes."},"protaras":{"type":"Plages • Mer • Vacances en famille","intro":"Une destination balnéaire réputée pour ses eaux claires, ses plages de sable et ses paysages côtiers.","history":"Protaras est surtout connue comme station balnéaire moderne. La région environnante conserve des sites naturels et culturels liés à l’histoire de la péninsule de Famagouste.","highlights":["Fig Tree Bay","Église de Profitis Elias","Parc forestier national du cap Greco","Grottes marines"],"beaches":["Fig Tree Bay","Plage de Konnos","Plage de Green Bay"],"food":"Restaurants en bord de mer, tavernes chypriotes et cafés familiaux."}}};
const cityEnglishNames={nicosia:'Nicosia',limassol:'Limassol',larnaca:'Larnaca',paphos:'Paphos','ayia-napa':'Ayia Napa',kyrenia:'Kyrenia',famagusta:'Famagusta',troodos:'Troodos',paralimni:'Paralimni',protaras:'Protaras'};
const cityEnglishCopy={
nicosia:{food:'Nicosia has an urban, year-round evening scene. Start around the old town, Ledra Street and Onasagorou Street for bars and relaxed courtyard venues; the central business district and Stasikratous Street offer a more contemporary cocktail-bar atmosphere. The existing Nightlife directory highlights selected venues. Check each venue’s current opening hours and programme before visiting.'},
limassol:{food:'Limassol offers one of Cyprus’ broadest year-round nightlife scenes. The Old Town, especially the Saripolou Square area and nearby streets, is known for bars, music and late-evening socialising; the Marina and seafront offer waterfront lounges and a more polished atmosphere. Summer beach clubs add a seasonal option. Check event schedules and venue hours directly.'},
larnaca:{food:'Larnaca is suited to relaxed evenings by the sea. Finikoudes has a central promenade atmosphere with cafés and bars, while Mackenzie is known for beachside venues and a livelier summer evening scene. The pace is generally more laid-back than Ayia Napa. Check seasonal opening and transport options before heading out.'},
paphos:{food:'Paphos has a relaxed nightlife scene centred on Kato Paphos, the harbour and the streets around the main visitor area. You will find casual pubs, cocktail bars and places for live music, with a livelier late-night feel in the summer season. Coral Bay offers another resort-area option. Check current programmes and opening hours directly.'},
'ayia-napa':{food:'Ayia Napa is Cyprus’ best-known resort destination for high-energy nightlife, especially in the summer season. The main square around the medieval monastery is the central hub for bars and clubs, with further beach-club activity around Nissi Avenue. The atmosphere and opening patterns change considerably outside peak season; check current event listings and venue information.'},
paralimni:{food:'Paralimni town itself is generally quieter in the evening, with local cafés and relaxed places around the central square. For a livelier night, visitors often head towards nearby Protaras or Ayia Napa. Plan transport in advance, particularly if travelling between resort areas late at night.'},
protaras:{food:'Protaras offers a more relaxed resort-style evening scene than nearby Ayia Napa. The main resort strip has cocktail bars, pubs and venues with live music, making it suitable for couples and families who want an evening out without a full clubbing atmosphere. Many venues are seasonal, so check opening dates and entertainment schedules.'},
troodos:{food:'Nightlife in the Troodos region is generally quiet and village-based rather than club-focused. Evenings are better suited to traditional tavernas, local wine, village cafés and seasonal events in places such as Platres, Kakopetria and Omodos. Opening hours can be limited outside weekends and holiday periods, so check ahead.'},
kyrenia:{type:'Harbour • Heritage • Mountain Views',intro:'A historic harbour town on the north coast of Cyprus, framed by the Five Finger Mountains and known for its castle, old streets and waterfront.',history:'Kyrenia’s horseshoe-shaped harbour and castle preserve layers of Byzantine, Lusignan, Venetian and Ottoman history. The castle houses the famous Kyrenia Shipwreck Museum, while the nearby mountain foothills are home to Bellapais Abbey and St Hilarion Castle. Kyrenia is in the northern part of the Republic of Cyprus and has remained under Turkish occupation since 1974. Turkey’s military invasion of Cyprus began on 20 July 1974; the United Nations records that the operation led to the occupation of areas including Kyrenia. The city remains outside the effective control of the Government of the Republic of Cyprus.',highlights:['Kyrenia Harbour & Old Town','Kyrenia Castle & Shipwreck Museum','Bellapais Abbey','St Hilarion Castle','Bandabulya Old Market','The Round Tower'],beaches:['Alagadi Turtle Beach','Escape Beach','Nearby coastal bays'],food:'The historic harbour and old-town lanes offer cafés, restaurants, gift shops and craft stops. Kyrenia is in the northern part of Cyprus, outside the areas administered by the Republic of Cyprus; check current crossing, travel and local conditions before planning a visit.'}
};
function cityText(city,key,lang=document.documentElement.lang||'en'){
 if(lang==='el')return city[key]||'';
 if(key==='name')return cityEnglishNames[city.id]||city.name;
 const translated=cityTranslations[lang]?.[city.id]?.[key];if(translated)return translated;
 const english=cityEnglishCopy[city.id]?.[key];if(english)return english;
 return city[key]||'';
}
const cities=[
{id:'nicosia',name:'Λευκωσία',type:'Capital • History • Culture',intro:'Cyprus’ capital blends Venetian walls, museums, cafés and a layered old-city story.',history:'Nicosia has been a major centre of the island for centuries. Its old city is enclosed by distinctive Venetian fortifications, while its streets reflect Byzantine, Lusignan, Venetian, Ottoman and modern influences.',highlights:['Venetian Walls & Famagusta Gate','Leventis Municipal Museum','Ledra Street and the old city','Cyprus Museum'],beaches:['A landlocked city — ideal as a base for culture and day trips','Easy access toward Troodos and coastal cities'],food:'Η Λευκωσία έχει ζωντανή βραδινή ζωή όλο τον χρόνο. Η παλιά πόλη, η Λήδρας και η Ονασαγόρου συγκεντρώνουν μπαρ και χαλαρούς χώρους σε αυλές, ενώ η Στασικράτους και το κέντρο προσφέρουν πιο σύγχρονα cocktail bars. Δες τις καταχωρίσεις Nightlife και επιβεβαίωσε το ωράριο και το πρόγραμμα κάθε χώρου πριν πας.',img:IMG.nicosia,bg:fallback('#8a735f','#d6b58a')},
{id:'larnaca',name:'Λάρνακα',type:'Culture • Beach • Diving',intro:'Relaxed seafront living, historic churches, salt-lake scenery and a famous diving scene.',history:'Larnaca stands on the site of ancient Kition and has deep links to trade, religion and maritime history. Its compact centre makes many attractions easy to combine on foot.',highlights:['Finikoudes promenade','Church of Saint Lazarus','Larnaca Salt Lake','Hala Sultan Tekke'],beaches:['Finikoudes','Mackenzie Beach','Dhekelia coastal strip'],food:'Η Λάρνακα προσφέρει πιο χαλαρές βραδιές δίπλα στη θάλασσα. Οι Φοινικούδες έχουν παραλιακή ατμόσφαιρα με καφέ και μπαρ, ενώ η περιοχή Μακένζι είναι γνωστή για τα beach venues και πιο έντονη καλοκαιρινή κίνηση. Η νυχτερινή ζωή είναι συνήθως πιο ήρεμη από την Αγία Νάπα. Έλεγξε την εποχική λειτουργία και τη μετακίνησή σου.',img:IMG.larnaca,bg:fallback('#4d8aa8','#d7bd78')},
{id:'limassol',name:'Λεμεσός',type:'Seafront • Wine • Nightlife',intro:'A cosmopolitan seaside city with a long promenade, marina, dining and easy access to ancient sites.',history:'Limassol grew around an important southern harbour and today combines a modern seafront with historic quarters. Nearby archaeological landscapes connect the area with the ancient kingdoms and medieval history of Cyprus.',highlights:['Limassol Marina','Old Town & Castle area','Kourion archaeological site','Seafront promenade'],beaches:['Lady’s Mile','Governor’s Beach region','Dasoudi area'],food:'Η Λεμεσός έχει έντονη βραδινή ζωή όλο τον χρόνο. Η παλιά πόλη, ιδιαίτερα η πλατεία Σαριπόλου και οι γύρω δρόμοι, είναι γνωστή για μπαρ, μουσική και βραδινή έξοδο. Η Μαρίνα και η παραλιακή προσφέρουν χώρους δίπλα στη θάλασσα, ενώ το καλοκαίρι λειτουργούν και beach clubs. Έλεγξε απευθείας τα ωράρια και τις εκδηλώσεις.',img:IMG.limassol,bg:fallback('#267c8d','#83c5be')},
{id:'paphos',name:'Πάφος',type:'UNESCO Heritage • Coast • Romance',intro:'Archaeology, mosaics, harbour walks and some of western Cyprus’ most beautiful coastal scenery.',history:'Paphos has exceptional archaeological importance and was an ancient centre associated with the cult of Aphrodite. Roman villas, mosaics, tombs and the harbour area preserve layers of the city’s past.',highlights:['Kato Paphos Archaeological Park','Tombs of the Kings','Paphos Castle & harbour','Aphrodite’s Rock region'],beaches:['Coral Bay','Municipal beaches along the coast','Akamas & Blue Lagoon day trips'],food:'Η Πάφος έχει πιο χαλαρή νυχτερινή ζωή, με επίκεντρο την Κάτω Πάφο, το λιμάνι και τους δρόμους της τουριστικής περιοχής. Υπάρχουν pubs, cocktail bars και χώροι με ζωντανή μουσική, με περισσότερη κίνηση τους καλοκαιρινούς μήνες. Η Coral Bay προσφέρει επίσης επιλογές στην ευρύτερη περιοχή. Επιβεβαίωσε το πρόγραμμα και τα ωράρια.',img:IMG.paphos},
{id:'ayia-napa',name:'Αγία Νάπα',type:'Beaches • Nightlife • Sea Caves',intro:'Famous turquoise water, sandy beaches, nightlife and dramatic coastal landscapes.',history:'Ayia Napa developed from a small settlement around its medieval monastery into one of Cyprus’ best-known seaside resorts, while still retaining cultural sites and nearby natural landmarks.',highlights:['Ayia Napa Monastery','Sculpture Park','Sea Caves','Cape Greco nearby'],beaches:['Nissi Beach','Makronissos Beach','Konnos Bay nearby'],food:'Η Αγία Νάπα είναι ο πιο γνωστός προορισμός της Κύπρου για έντονη νυχτερινή διασκέδαση, ιδιαίτερα το καλοκαίρι. Κέντρο της δράσης είναι η πλατεία γύρω από το μεσαιωνικό μοναστήρι, με μπαρ και clubs, ενώ στην οδό Νissi Avenue υπάρχουν και beach venues. Εκτός υψηλής σεζόν η κίνηση και τα ωράρια αλλάζουν σημαντικά· έλεγξε τις τρέχουσες εκδηλώσεις.',img:IMG['ayia-napa'],bg:fallback('#0f9fa8','#8ce1de')},
{id:'protaras',name:'Πρωταράς',type:'Beaches • Nature • Sea',intro:'A coastal resort area known for sandy beaches, clear waters and access to Cape Greco landscapes.',history:'Protaras forms part of the Paralimni holiday area. The official tourism map identifies coastal promenades, bays, chapels, nature trails and points of interest around the resort.',highlights:['Fig Tree Bay','Konnos Bay','Coastal Promenade','Cyclops Cave'],beaches:['Fig Tree Bay','Pernera Beach','Konnos Bay','Agia Triada Beach'],food:'Ο Πρωταράς προσφέρει πιο χαλαρή βραδινή διασκέδαση σε σχέση με την κοντινή Αγία Νάπα. Στον κεντρικό δρόμο της περιοχής υπάρχουν cocktail bars, pubs και χώροι με ζωντανή μουσική, κατάλληλοι για ζευγάρια και οικογένειες που θέλουν μια όμορφη έξοδο χωρίς έντονο clubbing. Πολλά μαγαζιά λειτουργούν εποχικά, γι’ αυτό έλεγξε ημερομηνίες και πρόγραμμα.',img:IMG.protaras,bg:fallback('#269aa1','#b9e0d6')},
{id:'paralimni',name:'Παραλίμνι',type:'Local Heritage • Coast • Family',intro:'A historic town in the Famagusta region that includes the popular resort area of Protaras.',history:'Paralimni is a principal holiday area in the Ammochostos region and includes the Protaras subdistrict. Its wider area combines local traditions, churches, beaches and natural landscapes.',highlights:['Paralimni Municipal National History Museum','Agios Georgios square','Traditional House / Folkloric Museum','Paralimni Lake'],beaches:['The Protaras coastline is nearby','Fig Tree Bay, Pernera and Kapparis are in the wider area'],food:'Το Παραλίμνι έχει γενικά πιο ήρεμη βραδινή ζωή, με τοπικά καφέ και χαλαρούς χώρους γύρω από το κέντρο. Για πιο έντονη έξοδο, οι επισκέπτες κατευθύνονται συχνά προς τον Πρωταρά ή την Αγία Νάπα. Οργάνωσε από πριν τη μετακίνησή σου, ειδικά για αργά το βράδυ.',img:IMG.paralimni,bg:fallback('#b58b59','#e0cda8')},
{id:'troodos',name:'Τρόοδος',type:'Mountains • Nature • Villages',intro:'Pine forests, Byzantine heritage, walking trails and mountain villages in the heart of Cyprus.',history:'The Troodos range has sheltered communities, monasteries and painted churches for centuries. Its landscapes preserve traditional architecture, wine culture and religious heritage.',highlights:['Kykkos Monastery region','Painted churches of Troodos','Caledonia & Millomeris waterfall areas','Mountain wine routes'],beaches:['Mountain nature rather than beaches','Forest trails, waterfalls and panoramic viewpoints'],food:'Η νυχτερινή ζωή στο Τρόοδος είναι ήσυχη και βασίζεται κυρίως στα χωριά, όχι στα clubs. Οι βραδιές ταιριάζουν περισσότερο σε παραδοσιακές ταβέρνες, τοπικό κρασί, καφέ και εποχικές εκδηλώσεις σε χωριά όπως οι Πλάτρες, η Κακοπετριά και το Όμοδος. Επειδή αρκετοί χώροι έχουν περιορισμένο ωράριο εκτός Σαββατοκύριακου, καλό είναι να τηλεφωνήσεις πριν πας.',img:IMG.troodos,bg:fallback('#325d50','#95b88b')},
{id:'famagusta',name:'Αμμόχωστος',type:'Ghost Town • History • Coastal Heritage',intro:'Famagusta is a historic walled port city on the east coast of Cyprus. Its Varosha district, once a celebrated Mediterranean resort, became a fenced-off and abandoned area during the events of August 1974.',history:'Varosha is the seaside district of Famagusta that became a ghost town after the Turkish military advance in August 1974. On 14 August 1974, during the second phase of the Turkish invasion, residents fled as Turkish forces advanced. The area was subsequently fenced off by the Turkish military and declared a restricted military zone. Homes, hotels, shops, schools and public buildings were left behind, and the former resort gradually deteriorated without its civilian community. The term “ghost town” describes this extraordinary abandonment: a once busy holiday district became largely empty, with buildings and streets left unused for decades. Limited parts were opened to visitors from 2020, but this did not restore Varosha as a functioning residential community; substantial areas remain restricted. UN Security Council Resolution 550 (1984) considers attempts to settle any part of Varosha by people other than its inhabitants inadmissible and calls for the transfer of the area to UN administration. Resolution 789 (1992) calls for the UN-controlled area to be extended to include Varosha.',highlights:['Varosha / Maraş – the former resort district','Famagusta Walled City','Othello Castle','Lala Mustafa Pasha Mosque (former St Nicholas Cathedral)','Historic harbour and Venetian fortifications'],beaches:['Varosha beachfront – access is subject to restrictions and current local arrangements','Famagusta coastline'],food:'Famagusta’s historic walled city has cafés, restaurants and local shops. Access to Varosha is subject to the rules and restrictions in force at the time of a visit; check current official travel information and respect all barriers and restricted areas.',img:IMG.famagusta,bg:fallback('#687b80','#c8b69b'),gallery:[{src:commonsFile('Famagusta - Gazimagusa Geisterstadt Varosha 01.jpg'),alt:'Abandoned buildings in Varosha, Famagusta',credit:'Photo: Zairon · CC BY-SA 4.0',href:'https://commons.wikimedia.org/wiki/File:Famagusta_-_Gazimagusa_Geisterstadt_Varosha_01.jpg'},{src:commonsFile('Abandoned High-Rises along Beachfront - in the Forbidden Zone - District of Varosha (Maras) - Magusa (Famagusta) - Turkish Republic of Northern Cyprus (28600579306).jpg'),alt:'Abandoned high-rise buildings along the Varosha beachfront',credit:'Photo: Adam Jones · CC BY-SA 2.0',href:'https://commons.wikimedia.org/wiki/File:Abandoned_High-Rises_along_Beachfront_-_in_the_Forbidden_Zone_-_District_of_Varosha_(Maras)_-_Magusa_(Famagusta)_-_Turkish_Republic_of_Northern_Cyprus_(28600579306).jpg'},{src:commonsFile('Hotel Ruins in Varosha Ghost Town.JPG'),alt:'Ruined hotel building in Varosha ghost town',credit:'Photo: Libresocietycy · CC BY-SA 4.0',href:'https://commons.wikimedia.org/wiki/File:Hotel_Ruins_in_Varosha_Ghost_Town.JPG'}]},
{id:'kyrenia',name:'Κερύνεια',type:'Λιμάνι • Ιστορία • Πολιτισμός',intro:'Η Κερύνεια βρίσκεται στην κατεχόμενη περιοχή της Κύπρου και δεν ανήκει στις ελεύθερες περιοχές. Ιστορική παραθαλάσσια πόλη με γραφικό λιμάνι και μεσαιωνικό κάστρο.',history:'Η Κερύνεια βρίσκεται στο βόρειο τμήμα της Κυπριακής Δημοκρατίας και παραμένει υπό τουρκική κατοχή από το 1974. Η τουρκική στρατιωτική εισβολή στην Κύπρο άρχισε στις 20 Ιουλίου 1974· σύμφωνα με τα Ηνωμένα Έθνη, η στρατιωτική επιχείρηση οδήγησε στην κατοχή περιοχών που περιλαμβάνουν και την Κερύνεια. Η πόλη εξακολουθεί να βρίσκεται εκτός του αποτελεσματικού ελέγχου της Κυβέρνησης της Κυπριακής Δημοκρατίας. Είναι γνωστή για το ιστορικό λιμάνι και το κάστρο της.',highlights:['Λιμάνι Κερύνειας','Κάστρο Κερύνειας','Ιστορική παλιά πόλη'],beaches:['Παράκτιες περιοχές της ευρύτερης περιοχής'],food:'Η περιοχή του ιστορικού λιμανιού έχει καφέ, μπαρ και επιλογές για βραδινή έξοδο. Η Κερύνεια βρίσκεται στο βόρειο τμήμα της Κύπρου, υπό τουρκικό έλεγχο από το 1974· έλεγξε τις συνθήκες μετακίνησης, διέλευσης και τις τοπικές πληροφορίες πριν προγραμματίσεις επίσκεψη.',img:IMG.kyrenia,bg:fallback('#287b91','#a7c8d0')},
];
const i18n={
en:{navHome:'Home',navCities:'Cities',navVillages:'Hidden Gems',navTransport:'Transport',navTaxi:'Private Transfers & Tours',navConsular:'Embassies & Consulates',navEmergency:'Emergency Help',fEmergency:'Emergency Help',fEmergencySub:'Hospitals & useful numbers',emergencyTitle:'Emergency Help in Cyprus',emergencyIntro:'Important emergency numbers, public hospital A&E departments and a live directory of on-duty pharmacies.',emergencyImmediate:'IMMEDIATE DANGER OR SERIOUS EMERGENCY',or:'or',emergencyCallText:'Police · Ambulance · Fire Service — available across Cyprus. Call only when immediate help is needed.',call112:'Call 112',ambulance:'Ambulance Control Centre',ambulanceNote:'Direct line; for life-threatening emergencies call 112.',poison:'Cyprus Poison Centre',poisonNote:'Free emergency number for medical / poisoning incidents.',policeInfo:'Police — non-emergency information',policeNote:'Do not use for incidents requiring immediate response.',hospitalTitle:'Public Hospital Emergency Departments (A&E)',hospitalIntro:'Choose the area you are staying in to see the relevant public hospital emergency department.',emergencyChooseCity:'Your area',pharmacyTitle:'On-duty pharmacies',pharmacyText:'Pharmacy duty rosters change daily. Open the live directory, select your district and call the pharmacy before travelling.',pharmacyLink:'Find an on-duty pharmacy ↗',emergencyDisclaimer:'This directory is for guidance and does not replace emergency services or medical advice. In a serious or life-threatening situation, call 112 / 199 and follow the operator’s instructions. Hospital A&E departments listed by SHSO operate 24/7; call before travelling if the situation is not an emergency.',emergencySources:'Official information:',eyebrow:'YOUR COMPLETE CYPRUS GUIDE',heroTitle:'Discover Cyprus. Experience More.',heroText:'Cities, beaches, ancient history, traditional villages, nightlife and practical travel tools — all in one place.',searchPlaceholder:'Where do you want to go?',search:'Search',fMap:'Explore Cyprus',fMapSub:'Cities & regions',fBus:'Bus Routes',fBusSub:'Official transport links',fTaxi:'Private Transfers',fTaxiSub:'Airport, city & tours',fEmb:'Consular Help',fEmbSub:'Embassies & consulates',fHidden:'Hidden Gems',fHiddenSub:'Traditional villages',citiesTitle:'The Island & Its History',citiesIntro:'Open a destination to see its story, highlights, beaches, food and nightlife.',mapTitle:'Explore Cyprus Map',mapText:'Tap a marker to open the destination guide.',villagesTitle:'Hidden Gems of Cyprus',villagesIntro:'Stone-built villages, mountain traditions and local crafts.',transportTitle:'Transport in Cyprus',transportText:'Use official operators for current timetables and live information.',intercityDesc:'Routes between Nicosia, Limassol, Larnaca, Paphos and Famagusta region.',pameDesc:'Journey planning, urban routes and real-time passenger information.',taxiTitle:'Private Transfers & Tours',taxiText:'Explore the private transfer and tour services that will be bookable online through verified local providers.',from:'From',to:'To',date:'Date',passengers:'Passengers',serviceType:'Service',time:'Time',flight:'Flight number (optional)',luggage:'Luggage',notes:'Notes / Tour request',contact:'Email / Phone / WhatsApp',quote:'Request Private Quote',bookingSoonTitle:'Online booking is being prepared',bookingSoonText:'We are building a secure booking flow with verified local providers. No booking request or personal data is collected on this page yet.',bookingSoonStatus:'Bookings not active yet',consularTitle:'Embassies & Consulates',consularText:'For authoritative contact details, use the Republic of Cyprus Ministry of Foreign Affairs diplomatic resources.',consularFind:'Find official diplomatic information',consularNote:'Mission details can change, so ESPERAR Cyprus links visitors to the official source instead of storing potentially outdated contacts.',openMfa:'Open Ministry of Foreign Affairs ↗',consularChooseCity:'Choose the city you are visiting',consularSearchLabel:'Search by country or embassy',consularSearchPlaceholder:'e.g. Greece, Germany, UK…',consularSourceNote:'Official source: Cyprus Ministry of Foreign Affairs diplomatic list. Always call or check the mission’s website before visiting; services and opening hours may change. Honorary consulates may offer limited services.',openDiplomaticList:'Open official Diplomatic List (November 2026) ↗',history:'History',highlights:'Highlights',beaches:'Beaches / Nature',foodNightlife:'Food & Nightlife',footerText:'A modern visitor guide for discovering Cyprus.',navPlanner:"Trip Planner",navBusinessDirectory:"Business Directory",navAttractions:"Attractions",navBeaches:"Beaches",navExperiences:"Experiences & information",featureAttractions:"Attractions & Experiences",featureAttractionsSub:"Monuments, museums, nature & villages",featureBeaches:"Beaches of Cyprus",featureBeachesSub:"By area, Blue Flag & accessibility",featureExperiences:"Experiences & useful information",featureExperiencesSub:"Trails, wine routes, diving & family activities",cmsMapNote:"New destinations and villages appear here after publication in the content system. The map shows verified locations only; new locations will be added once their coordinates have been checked.",cityDirectoryTitle:"Explore places & local services",cityDirectoryIntro:"Discover attractions, beaches and useful local services in the area.",cityDirectoryDisclaimer:"Listings come from the content registry or published partner listings. A listed source does not guarantee current operation, opening hours or availability. Please confirm directly before visiting.",partnerLanguageNote:"Partner-provided details may appear in the language supplied by the business unless an English version has been added.",backToTop:"Back to top",partnerPortal:"Partner portal"},
el:{navHome:'Αρχική',navCities:'Πόλεις',navVillages:'Κρυμμένοι Θησαυροί',navTransport:'Μεταφορές',navTaxi:'Ιδιωτικές Μεταφορές & Tours',navConsular:'Πρεσβείες & Προξενεία',navEmergency:'Έκτακτη Ανάγκη',fEmergency:'Έκτακτη Ανάγκη',fEmergencySub:'Νοσοκομεία & χρήσιμα τηλέφωνα',emergencyTitle:'Έκτακτη Ανάγκη στην Κύπρο',emergencyIntro:'Σημαντικοί αριθμοί έκτακτης ανάγκης, Τμήματα Πρώτων Βοηθειών δημόσιων νοσοκομείων και ζωντανός κατάλογος εφημερευόντων φαρμακείων.',emergencyImmediate:'ΑΜΕΣΟΣ ΚΙΝΔΥΝΟΣ Ή ΣΟΒΑΡΟ ΠΕΡΙΣΤΑΤΙΚΟ',or:'ή',emergencyCallText:'Αστυνομία · Ασθενοφόρο · Πυροσβεστική — σε όλη την Κύπρο. Κάλεσε μόνο όταν χρειάζεται άμεση βοήθεια.',call112:'Κάλεσε 112',ambulance:'Κέντρο Ελέγχου Ασθενοφόρων',ambulanceNote:'Απευθείας γραμμή· σε απειλητικό για τη ζωή περιστατικό κάλεσε 112.',poison:'Κέντρο Δηλητηριάσεων Κύπρου',poisonNote:'Δωρεάν αριθμός έκτακτης ανάγκης για ιατρικά περιστατικά / δηλητηριάσεις.',policeInfo:'Αστυνομία — πληροφορίες μη έκτακτης ανάγκης',policeNote:'Μην το χρησιμοποιείς για περιστατικά που απαιτούν άμεση ανταπόκριση.',hospitalTitle:'Τμήματα Πρώτων Βοηθειών Δημόσιων Νοσοκομείων',hospitalIntro:'Επίλεξε την περιοχή διαμονής σου για να δεις το σχετικό δημόσιο τμήμα επειγόντων περιστατικών.',emergencyChooseCity:'Περιοχή',pharmacyTitle:'Εφημερεύοντα φαρμακεία',pharmacyText:'Οι κατάλογοι εφημερίας αλλάζουν καθημερινά. Άνοιξε τον ζωντανό κατάλογο, επίλεξε επαρχία και τηλεφώνησε στο φαρμακείο πριν μεταβείς.',pharmacyLink:'Βρες εφημερεύον φαρμακείο ↗',emergencyDisclaimer:'Ο κατάλογος παρέχεται ενημερωτικά και δεν αντικαθιστά τις υπηρεσίες έκτακτης ανάγκης ή την ιατρική συμβουλή. Σε σοβαρό ή απειλητικό για τη ζωή περιστατικό, κάλεσε 112 / 199 και ακολούθησε τις οδηγίες του τηλεφωνητή. Τα Τμήματα Πρώτων Βοηθειών του ΟΚΥπΥ λειτουργούν 24/7· τηλεφώνησε πριν μεταβείς εάν δεν πρόκειται για έκτακτη ανάγκη.',emergencySources:'Επίσημες πληροφορίες:',eyebrow:'Ο ΠΛΗΡΗΣ ΟΔΗΓΟΣ ΤΗΣ ΚΥΠΡΟΥ',heroTitle:'Ανακάλυψε το Νησί της Αγάπης',heroText:'Πόλεις, παραλίες, αρχαία ιστορία, παραδοσιακά χωριά, νυχτερινή ζωή και χρήσιμα εργαλεία ταξιδιού — όλα σε ένα μέρος.',searchPlaceholder:'Πού θέλεις να πας;',search:'Αναζήτηση',fMap:'Εξερεύνησε την Κύπρο',fMapSub:'Πόλεις & περιοχές',fBus:'Λεωφορεία',fBusSub:'Επίσημα δρομολόγια',fTaxi:'Ιδιωτικές Μεταφορές',fTaxiSub:'Αεροδρόμια, πόλεις & tours',fEmb:'Προξενική Βοήθεια',fEmbSub:'Πρεσβείες & προξενεία',fHidden:'Κρυμμένοι Θησαυροί',fHiddenSub:'Παραδοσιακά χωριά',citiesTitle:'Το Νησί & η Ιστορία του',citiesIntro:'Ανακάλυψε τις ομορφότερες πόλεις και περιοχές της Κύπρου',mapTitle:'Εξερεύνησε τον Χάρτη της Κύπρου',mapText:'Πάτησε σε μία πόλη για να ανοίξει ο οδηγός.',villagesTitle:'Κρυμμένοι Θησαυροί της Κύπρου',villagesIntro:'Πέτρινα χωριά, ορεινές παραδόσεις και τοπικές τέχνες.',transportTitle:'Μεταφορές στην Κύπρο',transportText:'Χρησιμοποίησε τους επίσημους παρόχους για τα τρέχοντα δρομολόγια και ζωντανές πληροφορίες.',intercityDesc:'Δρομολόγια μεταξύ Λευκωσίας, Λεμεσού, Λάρνακας, Πάφου και Αμμοχώστου.',pameDesc:'Σχεδιασμός διαδρομής, αστικά λεωφορεία και πληροφορίες σε πραγματικό χρόνο.',taxiTitle:'Ιδιωτικές Μεταφορές & Tours',taxiText:'Ανακάλυψε υπηρεσίες ιδιωτικής μεταφοράς και εκδρομών που θα μπορείς να κλείνεις online μέσω επαληθευμένων τοπικών συνεργατών.',from:'Από',to:'Προς',date:'Ημερομηνία',passengers:'Επιβάτες',serviceType:'Υπηρεσία',time:'Ώρα',flight:'Αριθμός πτήσης (προαιρετικό)',luggage:'Αποσκευές',notes:'Σημειώσεις / Αίτημα tour',contact:'Email / Τηλέφωνο / WhatsApp',quote:'Ζήτησε Ιδιωτική Προσφορά',bookingSoonTitle:'Οι online κρατήσεις ετοιμάζονται',bookingSoonText:'Δημιουργούμε ένα ασφαλές σύστημα κρατήσεων με επαληθευμένους τοπικούς συνεργάτες. Προς το παρόν, αυτή η σελίδα δεν δέχεται αιτήματα κρατήσεων ούτε συλλέγει προσωπικά δεδομένα.',bookingSoonStatus:'Οι κρατήσεις δεν είναι ακόμη ενεργές',consularTitle:'Πρεσβείες & Προξενεία',consularText:'Για έγκυρα στοιχεία επικοινωνίας χρησιμοποιούμε τις επίσημες πηγές του Υπουργείου Εξωτερικών της Κυπριακής Δημοκρατίας.',consularFind:'Βρες επίσημες διπλωματικές πληροφορίες',consularNote:'Τα στοιχεία αποστολών μπορεί να αλλάζουν, γι’ αυτό το ESPERAR Cyprus κατευθύνει τον επισκέπτη στην επίσημη πηγή.',openMfa:'Άνοιγμα Υπουργείου Εξωτερικών ↗',consularChooseCity:'Επίλεξε την πόλη που επισκέπτεσαι',consularSearchLabel:'Αναζήτηση ανά χώρα ή πρεσβεία',consularSearchPlaceholder:'π.χ. Ελλάδα, Γερμανία, Ηνωμένο Βασίλειο…',consularSourceNote:'Επίσημη πηγή: Διπλωματικός Κατάλογος του Υπουργείου Εξωτερικών της Κύπρου. Πριν από την επίσκεψη, τηλεφώνησε ή έλεγξε την ιστοσελίδα της αποστολής, καθώς οι υπηρεσίες και το ωράριο μπορεί να αλλάξουν. Τα επίτιμα προξενεία ενδέχεται να παρέχουν περιορισμένες υπηρεσίες.',openDiplomaticList:'Άνοιγμα επίσημου Διπλωματικού Καταλόγου (Νοέμβριος 2026) ↗',history:'Ιστορία',highlights:'Αξιοθέατα',beaches:'Παραλίες / Φύση',foodNightlife:'Φαγητό & Νυχτερινή ζωή',footerText:'Ένας σύγχρονος ταξιδιωτικός οδηγός για την Κύπρο.',navPlanner:"Σχεδιαστής ταξιδιού"},
es:{heroTitle:'Descubre la Isla del Amor',search:'Buscar',navHome:'Inicio',navCities:'Ciudades',navVillages:'Joyas ocultas',navTransport:'Transporte',navTaxi:'Private Transfers & Tours',navConsular:'Embajadas y consulados',navPlanner:"Planificador de viajes",navEmergency:"Emergencias",fEmergency:"Emergencias",fEmergencySub:"Hospitales y teléfonos útiles",emergencyTitle:"Emergencias en Chipre",eyebrow:"TU GUÍA COMPLETA DE CHIPRE",heroText:"Ciudades, playas, historia antigua, pueblos tradicionales, vida nocturna y consejos prácticos para viajar, todo en un solo lugar.",searchPlaceholder:"¿Adónde quieres ir?",fMap:"Explora Chipre",fMapSub:"Ciudades y regiones",fBus:"Rutas de autobús",fBusSub:"Enlaces oficiales de transporte",fTaxi:"Traslados privados",fTaxiSub:"Aeropuerto, ciudad y excursiones",fEmb:"Ayuda consular",fEmbSub:"Embajadas y consulados",fHidden:"Joyas ocultas",fHiddenSub:"Pueblos tradicionales",citiesTitle:"Ciudades y centros turísticos",citiesIntro:"Abre un destino para descubrir su historia, lugares destacados, playas, gastronomía y vida nocturna.",mapTitle:"Mapa de Chipre",mapText:"Pulsa un marcador para abrir la guía del destino.",villagesTitle:"Joyas ocultas de Chipre",villagesIntro:"Pueblos de piedra, tradiciones de montaña y artesanía local.",transportTitle:"Transporte en Chipre",transportText:"Utiliza operadores oficiales para consultar horarios e información actualizados.",taxiTitle:"Traslados privados y excursiones",consularTitle:"Embajadas y consulados",history:"Historia",highlights:"Lugares destacados",beaches:"Playas y naturaleza",foodNightlife:"Gastronomía y vida nocturna",footerText:"Una guía moderna para descubrir Chipre."},
it:{heroTitle:"Scopri l'Isola dell'Amore",search:'Cerca',navHome:'Home',navCities:'Città',navVillages:'Gemme nascoste',navTransport:'Trasporti',navTaxi:'Private Transfers & Tours',navConsular:'Ambasciate e consolati',navPlanner:"Pianificatore di viaggio",navEmergency:"Emergenze",fEmergency:"Emergenze",fEmergencySub:"Ospedali e numeri utili",emergencyTitle:"Emergenze a Cipro",eyebrow:"LA TUA GUIDA COMPLETA DI CIPRO",heroText:"Città, spiagge, storia antica, villaggi tradizionali, vita notturna e consigli pratici di viaggio, tutto in un unico posto.",searchPlaceholder:"Dove vuoi andare?",fMap:"Esplora Cipro",fMapSub:"Città e regioni",fBus:"Linee autobus",fBusSub:"Collegamenti ufficiali dei trasporti",fTaxi:"Trasferimenti privati",fTaxiSub:"Aeroporto, città ed escursioni",fEmb:"Assistenza consolare",fEmbSub:"Ambasciate e consolati",fHidden:"Gemme nascoste",fHiddenSub:"Villaggi tradizionali",citiesTitle:"Città e località turistiche",citiesIntro:"Apri una destinazione per scoprirne la storia, i luoghi principali, le spiagge, la cucina e la vita notturna.",mapTitle:"Mappa di Cipro",mapText:"Seleziona un indicatore per aprire la guida della destinazione.",villagesTitle:"Tesori nascosti di Cipro",villagesIntro:"Villaggi in pietra, tradizioni montane e artigianato locale.",transportTitle:"Trasporti a Cipro",transportText:"Utilizza gli operatori ufficiali per orari e informazioni aggiornati.",taxiTitle:"Trasferimenti privati ed escursioni",consularTitle:"Ambasciate e consolati",history:"Storia",highlights:"Luoghi d’interesse",beaches:"Spiagge e natura",foodNightlife:"Cibo e vita notturna",footerText:"Una guida moderna per scoprire Cipro."},
zh:{heroTitle:'探索爱之岛',search:'搜索',navHome:'首页',navCities:'城市',navVillages:'隐藏瑰宝',navTransport:'交通',navTaxi:'出租车',navConsular:'使馆与领事馆',navPlanner:"行程规划",navEmergency:"紧急求助",fEmergency:"紧急求助",fEmergencySub:"医院与实用电话",emergencyTitle:"塞浦路斯紧急求助",eyebrow:"塞浦路斯完整旅行指南",heroText:"城市、海滩、古代历史、传统村庄、夜生活和实用旅行信息，尽在一处。",searchPlaceholder:"你想去哪里？",fMap:"探索塞浦路斯",fMapSub:"城市与地区",fBus:"公交线路",fBusSub:"官方交通链接",fTaxi:"私人接送",fTaxiSub:"机场、城市与旅行团",fEmb:"领事协助",fEmbSub:"大使馆与领事馆",fHidden:"隐藏瑰宝",fHiddenSub:"传统村庄",citiesTitle:"城市与度假胜地",citiesIntro:"打开目的地，了解当地历史、亮点、海滩、美食和夜生活。",mapTitle:"塞浦路斯地图",mapText:"点击地图标记，打开目的地指南。",villagesTitle:"塞浦路斯隐藏瑰宝",villagesIntro:"石砌村庄、山区传统与当地手工艺。",transportTitle:"塞浦路斯交通",transportText:"请使用官方运营商获取最新时刻表和实时信息。",taxiTitle:"私人接送与旅行团",consularTitle:"大使馆与领事馆",history:"历史",highlights:"景点亮点",beaches:"海滩与自然",foodNightlife:"美食与夜生活",footerText:"探索塞浦路斯的现代旅行指南。"},
ja:{heroTitle:'愛の島キプロスを発見',search:'検索',navHome:'ホーム',navCities:'都市',navVillages:'穴場',navTransport:'交通',navTaxi:'タクシー',navConsular:'大使館・領事館',navPlanner:"旅行プランナー"},
ar:{heroTitle:'اكتشف جزيرة الحب',search:'بحث',navHome:'الرئيسية',navCities:'المدن',navVillages:'الجواهر الخفية',navTransport:'المواصلات',navTaxi:'تاكسي',navConsular:'السفارات والقنصليات',navPlanner:"مخطط الرحلة",navEmergency:"حالات الطوارئ",fEmergency:"حالات الطوارئ",fEmergencySub:"المستشفيات والأرقام المهمة",emergencyTitle:"حالات الطوارئ في قبرص",eyebrow:"دليلك الشامل إلى قبرص",heroText:"المدن والشواطئ والتاريخ القديم والقرى التقليدية والحياة الليلية ونصائح السفر العملية، كل ذلك في مكان واحد.",searchPlaceholder:"إلى أين تريد الذهاب؟",fMap:"استكشف قبرص",fMapSub:"المدن والمناطق",fBus:"مسارات الحافلات",fBusSub:"روابط النقل الرسمية",fTaxi:"النقل الخاص",fTaxiSub:"المطار والمدينة والجولات",fEmb:"المساعدة القنصلية",fEmbSub:"السفارات والقنصليات",fHidden:"جواهر خفية",fHiddenSub:"القرى التقليدية",citiesTitle:"المدن والمنتجعات",citiesIntro:"افتح وجهة لاكتشاف تاريخها وأبرز معالمها وشواطئها ومأكولاتها وحياتها الليلية.",mapTitle:"خريطة قبرص",mapText:"اضغط على علامة لفتح دليل الوجهة.",villagesTitle:"كنوز قبرص الخفية",villagesIntro:"قرى حجرية وتقاليد جبلية وحرف محلية.",transportTitle:"المواصلات في قبرص",transportText:"استخدم شركات النقل الرسمية للاطلاع على الجداول والمعلومات الحالية.",taxiTitle:"النقل الخاص والجولات",consularTitle:"السفارات والقنصليات",history:"التاريخ",highlights:"أبرز المعالم",beaches:"الشواطئ والطبيعة",foodNightlife:"الطعام والحياة الليلية",footerText:"دليل عصري لاكتشاف قبرص."},
tr:{heroTitle:'Aşk Adası Kıbrıs’ı Keşfedin',search:'Ara',navHome:'Ana Sayfa',navCities:'Şehirler',navVillages:'Gizli Cevherler',navTransport:'Ulaşım',navTaxi:'Taksi',navConsular:'Elçilikler ve Konsolosluklar',navPlanner:"Seyahat planlayıcı"},
de:{navHome:'Startseite',navCities:'Städte',navVillages:'Geheimtipps',navTransport:'Verkehr',navTaxi:'Private Transfers & Touren',navConsular:'Botschaften & Konsulate',navEmergency:'Notfallhilfe',fEmergency:'Notfallhilfe',fEmergencySub:'Krankenhäuser & wichtige Telefonnummern',emergencyTitle:'Notfallhilfe in Zypern',eyebrow:'DEIN KOMPLETTER ZYPERN-REISEFÜHRER',heroTitle:'Entdecke die Insel der Liebe',heroText:'Städte, Strände, antike Geschichte, traditionelle Dörfer, Nachtleben und praktische Reisetipps – alles an einem Ort.',searchPlaceholder:'Wohin möchtest du reisen?',search:'Suchen',fMap:'Zypern entdecken',fMapSub:'Städte & Regionen',fBus:'Buslinien',fBusSub:'Offizielle Verkehrslinks',fTaxi:'Private Transfers',fTaxiSub:'Flughafen, Stadt & Touren',fEmb:'Konsularische Hilfe',fEmbSub:'Botschaften & Konsulate',fHidden:'Geheimtipps',fHiddenSub:'Traditionelle Dörfer',citiesTitle:'Städte & Ferienorte',citiesIntro:'Öffne ein Reiseziel und entdecke Geschichte, Highlights, Strände, Essen und Nachtleben.',mapTitle:'Zypern-Karte entdecken',mapText:'Wähle eine Markierung, um den Reiseführer des Ortes zu öffnen.',villagesTitle:'Verborgene Schätze Zyperns',villagesIntro:'Steindörfer, Bergtraditionen und lokales Kunsthandwerk.',transportTitle:'Verkehr in Zypern',transportText:'Nutze offizielle Anbieter für aktuelle Fahrpläne und Live-Informationen.',taxiTitle:'Private Transfers & Touren',consularTitle:'Botschaften & Konsulate',history:'Geschichte',highlights:'Sehenswürdigkeiten',beaches:'Strände',foodNightlife:'Essen & Nachtleben',footerText:'Entdecke die Insel der Liebe.',navPlanner:"Reiseplaner"},
fr:{navHome:'Accueil',navCities:'Villes',navVillages:'Pépites cachées',navTransport:'Transports',navTaxi:'Transferts privés & excursions',navConsular:'Ambassades & consulats',navEmergency:'Urgences',fEmergency:'Urgences',fEmergencySub:'Hôpitaux & numéros utiles',emergencyTitle:'Aide d’urgence à Chypre',eyebrow:'VOTRE GUIDE COMPLET DE CHYPRE',heroTitle:'Découvrez l’île de l’amour',heroText:'Villes, plages, histoire ancienne, villages traditionnels, vie nocturne et conseils pratiques — tout au même endroit.',searchPlaceholder:'Où souhaitez-vous aller ?',search:'Rechercher',fMap:'Explorer Chypre',fMapSub:'Villes & régions',fBus:'Lignes de bus',fBusSub:'Liens officiels des transports',fTaxi:'Transferts privés',fTaxiSub:'Aéroport, ville & excursions',fEmb:'Aide consulaire',fEmbSub:'Ambassades & consulats',fHidden:'Pépites cachées',fHiddenSub:'Villages traditionnels',citiesTitle:'Villes & stations balnéaires',citiesIntro:'Ouvrez une destination pour découvrir son histoire, ses incontournables, ses plages, sa gastronomie et sa vie nocturne.',mapTitle:'Explorer la carte de Chypre',mapText:'Sélectionnez un repère pour ouvrir le guide de la destination.',villagesTitle:'Les trésors cachés de Chypre',villagesIntro:'Villages en pierre, traditions montagnardes et artisanat local.',transportTitle:'Se déplacer à Chypre',transportText:'Consultez les opérateurs officiels pour les horaires à jour et les informations en temps réel.',taxiTitle:'Transferts privés & excursions',consularTitle:'Ambassades & consulats',history:'Histoire',highlights:'À voir',beaches:'Plages',foodNightlife:'Gastronomie & vie nocturne',footerText:'Découvrez l’île de l’amour.',navPlanner:"Planificateur de voyage"},
pt:{navHome:'Início',navCities:'Cidades',navVillages:'Tesouros escondidos',navTransport:'Transportes',navTaxi:'Transfers privados e excursões',navConsular:'Embaixadas e consulados',navEmergency:'Ajuda de emergência',fEmergency:'Ajuda de emergência',fEmergencySub:'Hospitais e números úteis',emergencyTitle:'Ajuda de emergência em Chipre',eyebrow:'O SEU GUIA COMPLETO DE CHIPRE',heroTitle:'Descubra a Ilha do Amor',heroText:'Cidades, praias, história antiga, aldeias tradicionais, vida noturna e dicas práticas de viagem — tudo num só lugar.',searchPlaceholder:'Para onde quer ir?',search:'Pesquisar',fMap:'Explore Chipre',fMapSub:'Cidades e regiões',fBus:'Rotas de autocarro',fBusSub:'Ligações oficiais de transportes',fTaxi:'Transfers privados',fTaxiSub:'Aeroporto, cidade e excursões',fEmb:'Apoio consular',fEmbSub:'Embaixadas e consulados',fHidden:'Tesouros escondidos',fHiddenSub:'Aldeias tradicionais',citiesTitle:'Cidades e estâncias',citiesIntro:'Abra um destino para conhecer a sua história, destaques, praias, gastronomia e vida noturna.',mapTitle:'Explore o mapa de Chipre',mapText:'Selecione um marcador para abrir o guia do destino.',villagesTitle:'Tesouros escondidos de Chipre',villagesIntro:'Aldeias de pedra, tradições das montanhas e artesanato local.',transportTitle:'Transportes em Chipre',transportText:'Consulte os operadores oficiais para horários atualizados e informações em tempo real.',taxiTitle:'Transfers privados e excursões',consularTitle:'Embaixadas e consulados',history:'História',highlights:'Destaques',beaches:'Praias',foodNightlife:'Gastronomia e vida noturna',footerText:'Descubra a Ilha do Amor.',navPlanner:"Planeador de viagem"},
hi:{navHome:'मुखपृष्ठ',navCities:'शहर',navVillages:'छिपे हुए रत्न',navTransport:'परिवहन',navTaxi:'निजी ट्रांसफर और टूर',navConsular:'दूतावास और वाणिज्य दूतावास',navEmergency:'आपातकालीन सहायता',fEmergency:'आपातकालीन सहायता',fEmergencySub:'अस्पताल और उपयोगी फ़ोन नंबर',emergencyTitle:'साइप्रस में आपातकालीन सहायता',eyebrow:'साइप्रस के लिए आपकी संपूर्ण यात्रा गाइड',heroTitle:'प्रेम के द्वीप की खोज करें',heroText:'शहर, समुद्र तट, प्राचीन इतिहास, पारंपरिक गाँव, रात्रि जीवन और उपयोगी यात्रा जानकारी — सब एक ही जगह।',searchPlaceholder:'आप कहाँ जाना चाहते हैं?',search:'खोजें',fMap:'साइप्रस देखें',fMapSub:'शहर और क्षेत्र',fBus:'बस मार्ग',fBusSub:'आधिकारिक परिवहन लिंक',fTaxi:'निजी ट्रांसफर',fTaxiSub:'हवाई अड्डा, शहर और टूर',fEmb:'वाणिज्य दूतावास सहायता',fEmbSub:'दूतावास और वाणिज्य दूतावास',fHidden:'छिपे हुए रत्न',fHiddenSub:'पारंपरिक गाँव',citiesTitle:'शहर और पर्यटन स्थल',citiesIntro:'किसी गंतव्य को खोलकर उसका इतिहास, मुख्य आकर्षण, समुद्र तट, भोजन और रात्रि जीवन देखें।',mapTitle:'साइप्रस का नक्शा देखें',mapText:'गंतव्य गाइड खोलने के लिए किसी मानचित्र चिह्न को चुनें।',villagesTitle:'साइप्रस के छिपे हुए रत्न',villagesIntro:'पत्थर के गाँव, पहाड़ी परंपराएँ और स्थानीय हस्तशिल्प।',transportTitle:'साइप्रस में परिवहन',transportText:'नवीनतम समय-सारणी और लाइव जानकारी के लिए आधिकारिक ऑपरेटरों का उपयोग करें।',taxiTitle:'निजी ट्रांसफर और टूर',consularTitle:'दूतावास और वाणिज्य दूतावास',history:'इतिहास',highlights:'मुख्य आकर्षण',beaches:'समुद्र तट',foodNightlife:'भोजन और रात्रि जीवन',footerText:'प्रेम के द्वीप की खोज करें.',navPlanner:"यात्रा योजनाकार"},
fi:{navHome:'Etusivu',navCities:'Kaupungit',navVillages:'Piilotetut helmet',navTransport:'Liikenne',navTaxi:'Yksityiskuljetukset ja retket',navConsular:'Suurlähetystöt ja konsulaatit',navEmergency:'Hätäapu',fEmergency:'Hätäapu',fEmergencySub:'Sairaalat ja tärkeät puhelinnumerot',emergencyTitle:'Hätäapu Kyproksella',eyebrow:'KOKO KYPROKSEN MATKAOPPAASI',heroTitle:'Tutustu rakkauden saareen',heroText:'Kaupungit, rannat, muinainen historia, perinteiset kylät, yöelämä ja käytännön matkavinkit – kaikki yhdessä paikassa.',searchPlaceholder:'Minne haluat mennä?',search:'Hae',fMap:'Tutustu Kyprokseen',fMapSub:'Kaupungit ja alueet',fBus:'Bussireitit',fBusSub:'Viralliset liikennelinkit',fTaxi:'Yksityiskuljetukset',fTaxiSub:'Lentokenttä, kaupunki ja retket',fEmb:'Konsulipalvelut',fEmbSub:'Suurlähetystöt ja konsulaatit',fHidden:'Piilotetut helmet',fHiddenSub:'Perinteiset kylät',citiesTitle:'Kaupungit ja lomakohteet',citiesIntro:'Avaa kohde ja tutustu sen historiaan, nähtävyyksiin, rantoihin, ruokaan ja yöelämään.',mapTitle:'Tutustu Kyproksen karttaan',mapText:'Avaa kohdeopas valitsemalla karttamerkki.',villagesTitle:'Kyproksen piilotetut helmet',villagesIntro:'Kivikylät, vuoristoperinteet ja paikalliset käsityöt.',transportTitle:'Liikkuminen Kyproksella',transportText:'Tarkista ajantasaiset aikataulut ja reaaliaikaiset tiedot virallisilta liikennöitsijöiltä.',taxiTitle:'Yksityiskuljetukset ja retket',consularTitle:'Suurlähetystöt ja konsulaatit',history:'Historia',highlights:'Nähtävyydet',beaches:'Rannat',foodNightlife:'Ruoka ja yöelämä',footerText:'Tutustu rakkauden saareen.',navPlanner:"Matkasuunnittelija"},
sv:{navHome:'Hem',navCities:'Städer',navVillages:'Dolda pärlor',navTransport:'Transport',navTaxi:'Privata transfer och utflykter',navConsular:'Ambassader och konsulat',navEmergency:'Akuthjälp',fEmergency:'Akuthjälp',fEmergencySub:'Sjukhus och viktiga telefonnummer',emergencyTitle:'Akuthjälp på Cypern',eyebrow:'DIN KOMPLETTA GUIDE TILL CYPERN',heroTitle:'Upptäck kärlekens ö',heroText:'Städer, stränder, antik historia, traditionella byar, nattliv och praktiska resetips – allt på ett ställe.',searchPlaceholder:'Vart vill du åka?',search:'Sök',fMap:'Utforska Cypern',fMapSub:'Städer och regioner',fBus:'Busslinjer',fBusSub:'Officiella transportlänkar',fTaxi:'Privata transfer',fTaxiSub:'Flygplats, stad och utflykter',fEmb:'Konsulär hjälp',fEmbSub:'Ambassader och konsulat',fHidden:'Dolda pärlor',fHiddenSub:'Traditionella byar',citiesTitle:'Städer och semesterorter',citiesIntro:'Öppna en destination för att se dess historia, höjdpunkter, stränder, mat och nattliv.',mapTitle:'Utforska Cyperns karta',mapText:'Välj en markör för att öppna destinationsguiden.',villagesTitle:'Cyperns dolda pärlor',villagesIntro:'Stenbyggda byar, bergstraditioner och lokalt hantverk.',transportTitle:'Transport på Cypern',transportText:'Använd officiella operatörer för aktuella tidtabeller och information i realtid.',taxiTitle:'Privata transfer och utflykter',consularTitle:'Ambassader och konsulat',history:'Historia',highlights:'Höjdpunkter',beaches:'Stränder',foodNightlife:'Mat och nattliv',footerText:'Upptäck kärlekens ö.',navPlanner:"Reseplanerare"},
da:{navHome:'Forside',navCities:'Byer',navVillages:'Skjulte perler',navTransport:'Transport',navTaxi:'Private transfers og udflugter',navConsular:'Ambassader og konsulater',navEmergency:'Nødhjælp',fEmergency:'Nødhjælp',fEmergencySub:'Hospitaler og vigtige telefonnumre',emergencyTitle:'Nødhjælp på Cypern',eyebrow:'DIN KOMPLETTE GUIDE TIL CYPERN',heroTitle:'Oplev kærlighedens ø',heroText:'Byer, strande, oldtidshistorie, traditionelle landsbyer, natteliv og praktiske rejsetips – alt samlet ét sted.',searchPlaceholder:'Hvor vil du gerne hen?',search:'Søg',fMap:'Udforsk Cypern',fMapSub:'Byer og regioner',fBus:'Busruter',fBusSub:'Officielle transportlinks',fTaxi:'Private transfers',fTaxiSub:'Lufthavn, by og udflugter',fEmb:'Konsulær hjælp',fEmbSub:'Ambassader og konsulater',fHidden:'Skjulte perler',fHiddenSub:'Traditionelle landsbyer',citiesTitle:'Byer og ferieområder',citiesIntro:'Åbn en destination for at se dens historie, højdepunkter, strande, mad og natteliv.',mapTitle:'Udforsk Cyperns kort',mapText:'Vælg en markør for at åbne destinationsguiden.',villagesTitle:'Cyperns skjulte perler',villagesIntro:'Stenbyggede landsbyer, bjergtraditioner og lokalt håndværk.',transportTitle:'Transport på Cypern',transportText:'Brug officielle operatører for aktuelle køreplaner og information i realtid.',taxiTitle:'Private transfers og udflugter',consularTitle:'Ambassader og konsulater',history:'Historie',highlights:'Højdepunkter',beaches:'Strande',foodNightlife:'Mad og natteliv',footerText:'Oplev kærlighedens ø.',navPlanner:"Rejseplanlægger"},
ru:{navHome:'Главная',navCities:'Города',navVillages:'Скрытые жемчужины',navTransport:'Транспорт',navTaxi:'Частные трансферы и экскурсии',navConsular:'Посольства и консульства',navEmergency:'Экстренная помощь',fEmergency:'Экстренная помощь',fEmergencySub:'Больницы и важные телефоны',emergencyTitle:'Экстренная помощь на Кипре',eyebrow:'ВАШ ПОЛНЫЙ ПУТЕВОДИТЕЛЬ ПО КИПРУ',heroTitle:'Откройте для себя остров любви',heroText:'Города, пляжи, древняя история, традиционные деревни, ночная жизнь и полезные советы для путешествий — всё в одном месте.',searchPlaceholder:'Куда вы хотите отправиться?',search:'Поиск',fMap:'Исследуйте Кипр',fMapSub:'Города и регионы',fBus:'Автобусные маршруты',fBusSub:'Официальные транспортные ссылки',fTaxi:'Частные трансферы',fTaxiSub:'Аэропорт, город и экскурсии',fEmb:'Консульская помощь',fEmbSub:'Посольства и консульства',fHidden:'Скрытые жемчужины',fHiddenSub:'Традиционные деревни',citiesTitle:'Города и курорты',citiesIntro:'Выберите направление, чтобы узнать его историю, главные места, пляжи, кухню и ночную жизнь.',mapTitle:'Карта Кипра',mapText:'Нажмите на маркер, чтобы открыть путеводитель по месту.',villagesTitle:'Скрытые сокровища Кипра',villagesIntro:'Каменные деревни, горные традиции и местные ремёсла.',transportTitle:'Транспорт на Кипре',transportText:'Используйте официальных перевозчиков для актуального расписания и информации.',taxiTitle:'Частные трансферы и экскурсии',consularTitle:'Посольства и консульства',history:'История',highlights:'Главные достопримечательности',beaches:'Пляжи и природа',foodNightlife:'Еда и ночная жизнь',footerText:'Современный путеводитель для знакомства с Кипром.',navPlanner:'Планировщик поездки'},
pl:{navHome:'Strona główna',navCities:'Miasta',navVillages:'Ukryte perełki',navTransport:'Transport',navTaxi:'Prywatne transfery i wycieczki',navConsular:'Ambasady i konsulaty',navEmergency:'Pomoc w nagłych wypadkach',fEmergency:'Pomoc w nagłych wypadkach',fEmergencySub:'Szpitale i ważne numery telefonów',emergencyTitle:'Pomoc w nagłych wypadkach na Cyprze',eyebrow:'TWÓJ KOMPLETNY PRZEWODNIK PO CYPRZE',heroTitle:'Odkryj wyspę miłości',heroText:'Miasta, plaże, starożytna historia, tradycyjne wioski, życie nocne i praktyczne wskazówki podróżne — wszystko w jednym miejscu.',searchPlaceholder:'Dokąd chcesz pojechać?',search:'Szukaj',fMap:'Odkryj Cypr',fMapSub:'Miasta i regiony',fBus:'Trasy autobusowe',fBusSub:'Oficjalne informacje o transporcie',fTaxi:'Prywatne transfery',fTaxiSub:'Lotnisko, miasto i wycieczki',fEmb:'Pomoc konsularna',fEmbSub:'Ambasady i konsulaty',fHidden:'Ukryte perełki',fHiddenSub:'Tradycyjne wioski',citiesTitle:'Miasta i kurorty',citiesIntro:'Otwórz miejsce, aby poznać jego historię, atrakcje, plaże, kuchnię i życie nocne.',mapTitle:'Odkryj mapę Cypru',mapText:'Wybierz znacznik, aby otworzyć przewodnik po miejscu.',villagesTitle:'Ukryte perełki Cypru',villagesIntro:'Kamienne wioski, górskie tradycje i lokalne rzemiosło.',transportTitle:'Transport na Cyprze',transportText:'Korzystaj z oficjalnych przewoźników, aby sprawdzić aktualne rozkłady i informacje na żywo.',taxiTitle:'Prywatne transfery i wycieczki',consularTitle:'Ambasady i konsulaty',history:'Historia',highlights:'Atrakcje',beaches:'Plaże',foodNightlife:'Jedzenie i życie nocne',footerText:'Odkryj wyspę miłości.',navPlanner:"Planer podróży"},
ro:{navHome:'Acasă',navCities:'Orașe',navVillages:'Comori ascunse',navTransport:'Transport',navTaxi:'Transferuri private și excursii',navConsular:'Ambasade și consulate',navEmergency:'Ajutor de urgență',fEmergency:'Ajutor de urgență',fEmergencySub:'Spitale și numere utile',emergencyTitle:'Ajutor de urgență în Cipru',eyebrow:'GHIDUL TĂU COMPLET PENTRU CIPRU',heroTitle:'Descoperă Insula Iubirii',heroText:'Orașe, plaje, istorie antică, sate tradiționale, viață de noapte și informații practice de călătorie — toate într-un singur loc.',searchPlaceholder:'Unde dorești să mergi?',search:'Caută',fMap:'Explorează Cipru',fMapSub:'Orașe și regiuni',fBus:'Trasee de autobuz',fBusSub:'Linkuri oficiale de transport',fTaxi:'Transferuri private',fTaxiSub:'Aeroport, oraș și excursii',fEmb:'Asistență consulară',fEmbSub:'Ambasade și consulate',fHidden:'Comori ascunse',fHiddenSub:'Sate tradiționale',citiesTitle:'Orașe și stațiuni',citiesIntro:'Deschide o destinație pentru a-i descoperi istoria, atracțiile, plajele, gastronomia și viața de noapte.',mapTitle:'Explorează harta Ciprului',mapText:'Selectează un marcator pentru a deschide ghidul destinației.',villagesTitle:'Comorile ascunse ale Ciprului',villagesIntro:'Sate de piatră, tradiții montane și meșteșuguri locale.',transportTitle:'Transport în Cipru',transportText:'Folosește operatorii oficiali pentru orare actualizate și informații în timp real.',taxiTitle:'Transferuri private și excursii',consularTitle:'Ambasade și consulate',history:'Istorie',highlights:'Atracții',beaches:'Plaje',foodNightlife:'Gastronomie și viață de noapte',footerText:'Descoperă Insula Iubirii.',navPlanner:"Planificator de călătorie"},
bg:{navHome:'Начало',navCities:'Градове',navVillages:'Скрити съкровища',navTransport:'Транспорт',navTaxi:'Частни трансфери и екскурзии',navConsular:'Посолства и консулства',navEmergency:'Спешна помощ',fEmergency:'Спешна помощ',fEmergencySub:'Болници и важни телефони',emergencyTitle:'Спешна помощ в Кипър',eyebrow:'ВАШИЯТ ПЪЛЕН ПЪТЕВОДИТЕЛ ЗА КИПЪР',heroTitle:'Открийте острова на любовта',heroText:'Градове, плажове, древна история, традиционни села, нощен живот и полезна туристическа информация — всичко на едно място.',searchPlaceholder:'Къде искате да отидете?',search:'Търси',fMap:'Разгледайте Кипър',fMapSub:'Градове и региони',fBus:'Автобусни маршрути',fBusSub:'Официални транспортни връзки',fTaxi:'Частни трансфери',fTaxiSub:'Летище, град и екскурзии',fEmb:'Консулска помощ',fEmbSub:'Посолства и консулства',fHidden:'Скрити съкровища',fHiddenSub:'Традиционни села',citiesTitle:'Градове и курорти',citiesIntro:'Отворете дестинация, за да видите нейната история, забележителности, плажове, храна и нощен живот.',mapTitle:'Разгледайте картата на Кипър',mapText:'Изберете маркер, за да отворите пътеводителя за мястото.',villagesTitle:'Скритите съкровища на Кипър',villagesIntro:'Каменни села, планински традиции и местни занаяти.',transportTitle:'Транспорт в Кипър',transportText:'Използвайте официалните оператори за актуални разписания и информация в реално време.',taxiTitle:'Частни трансфери и екскурзии',consularTitle:'Посолства и консулства',history:'История',highlights:'Забележителности',beaches:'Плажове',foodNightlife:'Храна и нощен живот',footerText:'Открийте острова на любовта.',navPlanner:"Планировчик на пътуване"},
fil:{navHome:'Home',navCities:'Mga Lungsod',navVillages:'Mga Nakatagong Hiyas',navTransport:'Transportasyon',navTaxi:'Pribadong Transfer at mga Tour',navConsular:'Mga Embahada at Konsulado',navEmergency:'Tulong sa Emergency',fEmergency:'Tulong sa Emergency',fEmergencySub:'Mga ospital at mahahalagang numero',emergencyTitle:'Tulong sa Emergency sa Cyprus',eyebrow:'ANG IYONG KUMPLETONG GABAY SA CYPRUS',heroTitle:'Tuklasin ang Isla ng Pag-ibig',heroText:'Mga lungsod, dalampasigan, sinaunang kasaysayan, tradisyonal na nayon, nightlife at praktikal na impormasyon sa paglalakbay — lahat sa iisang lugar.',searchPlaceholder:'Saan mo gustong pumunta?',search:'Maghanap',fMap:'Tuklasin ang Cyprus',fMapSub:'Mga lungsod at rehiyon',fBus:'Mga ruta ng bus',fBusSub:'Mga opisyal na link sa transportasyon',fTaxi:'Pribadong Transfer',fTaxiSub:'Paliparan, lungsod at mga tour',fEmb:'Tulong Konsular',fEmbSub:'Mga embahada at konsulado',fHidden:'Mga Nakatagong Hiyas',fHiddenSub:'Mga tradisyonal na nayon',citiesTitle:'Mga Lungsod at Resort',citiesIntro:'Buksan ang isang destinasyon upang makita ang kasaysayan, mga tampok, dalampasigan, pagkain at nightlife nito.',mapTitle:'Tuklasin ang Mapa ng Cyprus',mapText:'Pumili ng marker upang buksan ang gabay ng destinasyon.',villagesTitle:'Mga Nakatagong Hiyas ng Cyprus',villagesIntro:'Mga nayong bato, tradisyon sa kabundukan at lokal na likhang-kamay.',transportTitle:'Transportasyon sa Cyprus',transportText:'Gamitin ang mga opisyal na operator para sa pinakabagong iskedyul at real-time na impormasyon.',taxiTitle:'Pribadong Transfer at mga Tour',consularTitle:'Mga Embahada at Konsulado',history:'Kasaysayan',highlights:'Mga Tampok',beaches:'Mga Dalampasigan',foodNightlife:'Pagkain at Nightlife',footerText:'Tuklasin ang Isla ng Pag-ibig.',navPlanner:"Tagaplano ng biyahe"}

};
const escapeHTML=value=>String(value??'').replace(/[&<>\"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',"'":'&#39;'}[ch]));

const cityDirectoryCategories=[
 {id:'all',label:'Όλα',en:'All',fr:'Tout',icon:'✦'},
 {id:'village',label:'Χωριά & Ορεινοί Προορισμοί',en:'Villages & Mountain Destinations',de:'Dörfer & Bergziele',fr:'Villages et destinations de montagne',es:'Pueblos y destinos de montaña',it:'Villaggi e destinazioni montane',ru:'Деревни и горные направления',ar:'القرى والوجهات الجبلية',pl:'Wsie i górskie destynacje',zh:'村庄与山区目的地',icon:'🏡'},
 {id:'attraction',label:'Αξιοθέατα',en:'Attractions',fr:'Sites touristiques',icon:'🏛️'},
 {id:'beach',label:'Παραλίες',en:'Beaches',fr:'Plages',icon:'🏖️'},
 {id:'restaurant',label:'Εστιατόρια',en:'Restaurants',de:'Restaurants',fr:'Restaurants',es:'Restaurantes',it:'Ristoranti',ru:'Рестораны',ar:'مطاعم',pl:'Restauracje',zh:'餐厅',icon:'🍽️'},
 {id:'cafe',label:'Coffee & Brunch',en:'Coffee & Brunch',de:'Café & Brunch',fr:'Cafés & Brunch',es:'Café y brunch',it:'Caffè e brunch',ru:'Кофе и бранч',ar:'قهوة وبرنش',pl:'Kawa i brunch',zh:'咖啡与早午餐',icon:'☕'},
 {id:'bar',label:'Νυχτερινή ζωή',en:'Nightlife',de:'Nachtleben',fr:'Vie nocturne',es:'Vida nocturna',it:'Vita notturna',ru:'Ночная жизнь',ar:'الحياة الليلية',pl:'Życie nocne',zh:'夜生活',icon:'🌙'},
 {id:'shop',label:'Καταστήματα',en:'Shops',de:'Geschäfte',fr:'Boutiques',es:'Tiendas',it:'Negozi',ru:'Магазины',ar:'المتاجر',pl:'Sklepy',zh:'商店',icon:'🛍️'},
 {id:'shop_souvenir',label:'Τουριστικά & Σουβενίρ',en:'Souvenir Shops',de:'Souvenirgeschäfte',fr:'Souvenirs',es:'Tiendas de recuerdos',it:'Souvenir',ru:'Сувенирные магазины',ar:'متاجر الهدايا التذكارية',pl:'Sklepy z pamiątkami',zh:'纪念品商店',icon:'🎁'},
 {id:'shop_clothing',label:'Ρουχισμός',en:'Clothing Stores',de:'Bekleidungsgeschäfte',fr:'Vêtements',es:'Ropa',it:'Abbigliamento',ru:'Одежда',ar:'ملابس',pl:'Odzież',zh:'服装店',icon:'👕'},
 {id:'shop_electronics',label:'Ηλεκτρονικά',en:'Electronics Stores',de:'Elektronikgeschäfte',fr:'Électronique',es:'Electrónica',it:'Elettronica',ru:'Электроника',ar:'إلكترونيات',pl:'Elektronika',zh:'电子产品',icon:'💻'},
 {id:'shop_mall',label:'Εμπορικά Κέντρα',en:'Shopping Malls',de:'Einkaufszentren',fr:'Centres commerciaux',es:'Centros comerciales',it:'Centri commerciali',ru:'Торговые центры',ar:'مراكز التسوق',pl:'Centra handlowe',zh:'购物中心',icon:'🏬'},
 {id:'accommodation',label:'Διαμονή',en:'Accommodation',fr:'Hébergement',icon:'🏨'},
 {id:'transport',label:'Μεταφορές',en:'Transport',fr:'Transports',icon:'🚕'},
 {id:'experience',label:'Εμπειρίες',en:'Experiences',fr:'Expériences',icon:'🌿'}
];
let belovedRegistryRecords=[];
let belovedPartnerListings=[];
let belovedDirectoryReady=Promise.resolve();
async function loadBelovedCityDirectory(){
 try{
  const registryRes=await fetch('/data-registry.json',{headers:{Accept:'application/json'}});
  if(registryRes.ok){const d=await registryRes.json();belovedRegistryRecords=Array.isArray(d.records)?d.records:[];}
  // Overlay editor-approved CMS translations without hiding the curated registry.
  const language=document.documentElement.lang||'en';
  if(language!=='el'){
   // Apply the bundled English fallback only in English mode; other languages
   // use their own reviewed CMS translations when available.
   if(language==='en')for(const record of belovedRegistryRecords){const english=record.english||{};for(const field of ['name','locality','district','kind','description','address'])if(english[field])record[field]=english[field];}
   try{
    const url=new URL('/api/public/content',location.origin);url.searchParams.set('lang',language);
    const res=await fetch(url,{headers:{Accept:'application/json'}});
    if(res.ok){
     const data=await res.json(),byId=new Map(belovedRegistryRecords.map(r=>[String(r.id),r]));
     for(const translated of data.records||[]){
      const original=byId.get(String(translated.id));if(!original)continue;
      const patch={};
      if(translated.name&&translated.name!==translated.base_name)patch.name=translated.name;
      for(const field of ['locality','district','kind','description','address']){
       if(translated[field]&&translated[field]!==original[field])patch[field]=translated[field];
      }
      Object.assign(original,patch);
     }
    }
   }catch(e){console.warn('CMS translations unavailable; showing original directory text.',e);}
  }
  // Localize registry fields without exposing Greek source text in non-Greek modes.
  // Priority: published CMS translation, reviewed registry translation, then curated English.
  if(language!=='el'){
   const hasGreek=value=>/[\u0370-\u03FF\u1F00-\u1FFF]/.test(String(value||''));
   for(const record of belovedRegistryRecords){
    const localized=record.translations?.[language]||{};
    const english=record.english||{};
    for(const field of ['name','locality','district','kind','description','address','coverage_scope']){
     if(!hasGreek(record[field]))continue;
     if(localized[field])record[field]=localized[field];
     else if(english[field])record[field]=english[field];
    }
   }
  }
  // Query the public, owner-approved directory by destination area so one global
  // page limit cannot silently hide listings in less-popular towns.
  const areaNames=[...new Set(cities.flatMap(c=>[c.name,...cityAliases(c.id)]))];
  const responses=await Promise.all(areaNames.map(async area=>{
   try{const url=new URL('/api/public/listings',location.origin);url.searchParams.set('area',area);url.searchParams.set('limit','60');url.searchParams.set('lang',document.documentElement.lang||'en');
    const res=await fetch(url,{headers:{Accept:'application/json'}});if(!res.ok)return [];
    const data=await res.json();return Array.isArray(data.listings)?data.listings:[];
   }catch{return [];}
  }));
  const unique=new Map();for(const item of responses.flat())unique.set(String(item.id),item);
  belovedPartnerListings=[...unique.values()];
 }catch(e){console.warn('City directory data unavailable; city pages remain usable.',e);}
 // The destination panel can be opened before this asynchronous data load finishes.
 // Refresh its information sections once the registry and partner listings are ready.
 const openPanel=document.querySelector('#destination');
 if(openPanel&&!openPanel.hidden&&openPanel.dataset.cityId){
  renderTouristInformation(openPanel.dataset.cityId);
  renderCityDirectory(openPanel.dataset.cityId);
 }
}
function cityAliases(id){
 const map={
  nicosia:['Λευκωσία','Nicosia','Φικάρδου','Fikardou','Γούρρι','Gourri','Φαρμακάς','Farmakas','Καμπί του Φαρμακά','Kampi tou Farmaka','Καλό Χωριό Ορεινής','Kalo Chorio Oreinis','Ξυλιάτος','Xyliatos','Σιά','Shia','Αγία Βαρβάρα','Agia Varvara','Λυθροδόντας','Lythrodontas','Καμπιά','Kampia','Φλάσου','Flasou','Κοράκου','Korakou'],limassol:['Λεμεσός','Limassol','Φασούλα','Fasoula','Άγιος Αθανάσιος','Agios Athanasios','Πεντάκωμο','Pentakomo','Γερμασόγεια','Germasogeia','Λόφου','Lofou','Βουνί','Vouni','Λόφου','Lofou','Κοιλάνι','Koilani','Πέρα Πεδί','Pera Pedi','Μανδριά','Mandria','Βάσα Κοιλανίου','Vasa Koilaniou','Μαλιά','Malia','Άρσος','Arsos','Πάχνα','Pachna','Ανώγυρα','Anogyra','Άγιος Αμβρόσιος','Agios Amvrosios','Αυδήμου','Avdimou','Σούνι-Ζανατζιά','Souni-Zanakia','Πάνω Κυβίδες','Pano Kivides','Καντού','Kantou','Μονάγρι','Monagri','Άγιος Γεώργιος','Agios Georgios','Σιλίκου','Silikou','Δωρός','Doros','Λάνεια','Laneia','Τριμίκλινη','Trimiklini','Άγιος Μάμας','Agios Mamas','Καπηλειό','Kapileio','Ζωοπηγή','Zoopigi','Καλό Χωριό','Kalo Chorio','Άγιος Παύλος','Agios Pavlos','Άγιος Κωνσταντίνος','Agios Konstantinos','Λουβαράς','Louvaras','Γεράσα','Gerasa','Αψιού','Apsiou'],larnaca:['Λάρνακα','Larnaca','Πύλα','Pyla','Ζύγι','Zygi','Περβόλια','Pervolia','Πάνω Λεύκαρα','Pano Lefkara','Κάτω Λεύκαρα','Kato Lefkara','Κάτω Δρυς','Kato Drys','Βάβλα','Vavla','Οδού','Odou','Σκαρίνου','Skarinou','Καλαβασός','Kalavasos','Τόχνη','Tochni','Χοιροκοιτία','Choirokoitia','Βαβατσινιά','Vavatsinia','Άγιοι Βαβατσινιάς','Agioi Vavatsinias','Κοφίνου','Kofinou','Κόρνος','Kornos','Λάγεια','Lageia','Μελίνη','Melini','Ορά','Ora','Δελίκηπος','Delikipos','Άγιος Θεόδωρος','Agios Theodoros'],
  paphos:['Πάφος','Paphos','Δρούσεια','Drouseia','Ίνεια','Ineia','Καθικάς','Kathikas','Πάνω Αρόδες','Pano Arodes','Κάτω Αρόδες','Kato Arodes','Νέο Χωριό','Neo Chorio','Κρήτου Τέρρα','Kritou Terra','Λυσός','Lysos','Μηλιού','Miliou','Γιόλου','Giolou','Στρουμπί','Stroumbi','Φύτη','Fyti','Πωμός','Pomos','Στενή','Steni','Ακουρδάλεια','Akourdaleia','Μεσόγη','Mesogi','Τσάδα','Tsada','Έμπα','Emba','Λέμπα','Lemba','Τάλα','Tala','Κοίλη','Koili','Χόλη','Choli','Σκούλλι','Skoulli','Ανδρολίκου','Androlikou','Παχύαμμος','Pachyammos','Πύργος Τηλλυρίας','Pyrgos Tyllirias'], kyrenia:['Κερύνεια','Kyrenia','Girne','Girne/Kyrenia','Ζεϊτινλίκ','Zeytinlik','Ντογάνκιοϊ','Dogankoy','Μπελαπάις','Bellapais'], 'ayia-napa':['Αγία Νάπα','Ayia Napa'],paralimni:['Παραλίμνι','Paralimni','Δερύνεια','Deryneia','Derynia','Σωτήρα','Sotira','Αυγόρου','Avgorou','Λιοπέτρι','Liopetri','Φρέναρος','Frenaros','Άχνα','Achna','Βρυσούλλες','Vrysoulles'],
  protaras:['Πρωταράς','Protaras'],troodos:['Τρόοδος','Troodos']
 };
 return map[id]||[id];
}
function cityRecordMatches(record,id){
 const aliases=cityAliases(id).map(x=>x.toLocaleLowerCase());
 const locality=String(record.locality||'').toLocaleLowerCase();
 const area=String(record.area||'').toLocaleLowerCase();
 const district=String(record.district||'').toLocaleLowerCase();
 const name=String(record.name||record.title||'').toLocaleLowerCase();
 const matches=(value)=>aliases.some(a=>value===a||value.includes(a));
 if(id==='troodos')return /τροόδ|troodos/.test([locality,area,name].join(' '))||district==='troodos';
 // Prefer the actual locality/partner area. District fallback is limited to
 // the major city itself; never spread all Famagusta-district records across
 // Ayia Napa, Paralimni and Protaras.
 if(matches(locality)||matches(area)||matches(name))return true;
 return !['ayia-napa','paralimni','protaras'].includes(id)&&matches(district);
}
function cityCategoryFor(record){
 const c=String(record.category||record.listing_type||'').toLowerCase();
 const k=String(record.kind||'').toLowerCase();
 if(c.includes('attraction')||/αξιοθέα|αρχαιο|μουσε|μνημ|μοναστ/.test(k))return 'attraction';
 if(c.includes('beach')||/παραλία|beach/.test(k))return 'beach';
 if(c.includes('restaurant'))return 'restaurant';
 if(c.includes('cafe'))return 'cafe';
 if(c.includes('bar')||c==='nightlife')return 'bar';
 if(c.includes('shop')){const sub=String(record.shop_subcategory||'').toLowerCase();return ['souvenir','clothing','electronics','mall'].includes(sub)?'shop_'+sub:'shop';}
 if(c.includes('accommodation'))return 'accommodation';
 if(c.includes('transport'))return 'transport';
 if(c.includes('experience')||c==='tour'||c==='activity'||/μονοπάτι|κατάδυ|οινικ|δραστηρι/.test(k))return 'experience';
 return c;
}
function renderTouristInformation(id){
 const section=document.querySelector('#touristInformationSection');
 const results=document.querySelector('#touristInformationResults');
 if(!section||!results)return;
 const offices=belovedRegistryRecords.filter(r=>r.category==='tourist_information_office'&&cityRecordMatches(r,id));
 section.hidden=offices.length===0;
 if(!offices.length){results.replaceChildren();return;}
 results.innerHTML=offices.map(r=>{
  const lang=document.documentElement.lang||'en';const hasGreek=value=>/[\u0370-\u03FF\u1F00-\u1FFF]/.test(String(value||''));const reviewed=r.english||{};const localized=r.translations?.[lang]||{};const rawAddress=r.address||[r.locality,r.district].filter(Boolean).join(' · ');const address=localized.address||localized.locality||((lang!=='el'&&hasGreek(rawAddress))?(reviewed.address||'Contact the office for address details'):rawAddress);
  const phone=r.phone?'<a class="tourist-information-phone" href="tel:'+escapeHTML(String(r.phone).replace(/[^+0-9]/g,''))+'">☎ '+escapeHTML(r.phone)+'</a>':'';
  const mapQuery=r.map_search||address||r.name||'';
  const words={fr:{info:'Informations',source:'Source à vérifier',map:'Carte'},en:{info:'Information',source:'Source to verify',map:'Map'}}[lang]||{info:'Information',source:'Source to verify',map:'Map'};const officeName=localized.name||((lang!=='el'&&hasGreek(r.name)&&reviewed.name)?reviewed.name:r.name||'');const officeDescription=localized.description||((lang!=='el'&&hasGreek(r.description)&&reviewed.description)?reviewed.description:r.description||'');return '<article class="tourist-information-card"><div class="tourist-information-card-top"><span>'+words.info+'</span><small>'+words.source+'</small></div><h4>'+escapeHTML(officeName)+'</h4><p>'+escapeHTML(officeDescription)+'</p>'+(address?'<p class="tourist-information-location">📍 '+escapeHTML(address)+'</p>':'')+'<div class="tourist-information-actions"><a href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(mapQuery)+'" target="_blank" rel="noopener noreferrer">Google Maps ↗</a>'+phone+'</div></article>';
 }).join('');
}
function renderCityDirectory(id){
 const filters=document.querySelector('#cityDirectoryFilters'),results=document.querySelector('#cityDirectoryResults');
 if(!filters||!results)return;
 const records=belovedRegistryRecords.filter(r=>r.category!=='tourist_information_office'&&cityRecordMatches(r,id));
 const partners=belovedPartnerListings.filter(r=>cityRecordMatches(r,id));
 const all=[...records,...partners].map(r=>({...r,_category:cityCategoryFor(r)}));
 let active='all';
 function draw(){
  const lang=document.documentElement.lang||'en';const english=lang==='en';filters.innerHTML=cityDirectoryCategories.map(c=>`<button type="button" class="${active===c.id?'active':''}" data-category="${c.id}">${c.icon} ${c[lang]||c.en}</button>`).join('');
  filters.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{active=b.dataset.category;draw()}));
  const visible=all.filter(r=>active==='all'||(active==='shop'?['shop','shop_souvenir','shop_clothing','shop_electronics','shop_mall'].includes(r._category):r._category===active));
  if(!visible.length){
   const empty=lang==='fr'?{title:'De nouvelles adresses arrivent bientôt',body:'Aucune adresse publiée dans cette catégorie pour le moment. Consultez la carte ou revenez plus tard.'}:{title:'More listings are on the way',body:'There are no published listings in this category for this area yet. Explore the map or check back later.'};results.innerHTML=`<div class="city-directory-empty"><strong>${empty.title}</strong><p>${empty.body}</p></div>`;
   return;
  }
  results.innerHTML=visible.map(r=>{
   const status=r.status||r.verification_status||'pending_verification';
   const hasGreek=value=>/[\u0370-\u03FF\u1F00-\u1FFF]/.test(String(value||''));
   // Curated registry records carry reviewed English fields. Read those fields
   // directly at render time so a CMS/base-language value cannot replace them.
   const reviewed=r.english||{};const localized=r.translations?.[lang]||{};
   const rawName=localized.name||((lang!=='el'&&hasGreek(r.name||r.title)&&reviewed.name)||((english&&reviewed.name)||r.name||r.title||''));
   const rawDescription=localized.description||((lang!=='el'&&hasGreek(r.description||r.kind||r.listing_type)&&reviewed.description)||((english&&reviewed.description)||r.description||r.kind||r.listing_type||''));
   const locality=localized.locality||((lang!=='el'&&hasGreek(r.locality)&&reviewed.locality)?reviewed.locality:((english&&reviewed.locality)||r.locality));
   const district=localized.district||((lang!=='el'&&hasGreek(r.district)&&reviewed.district)?reviewed.district:((english&&reviewed.district)||r.district));
   const rawLocation=[locality,r.area,district].filter(Boolean).join(' · ');
   // Only use a neutral fallback for partner entries that genuinely lack
   // an English version; curated attractions and places use reviewed copy above.
   const displayName=english&&hasGreek(rawName)?'Local listing':rawName;
   const desc=english&&hasGreek(rawDescription)?'English description coming soon. Please contact the provider for details.':(rawDescription||(lang!=='el'?'Local listing':'Τοπική καταχώριση'));
   const details=localized.notes||((lang!=='el'&&reviewed.notes)||r.notes||'');
   const loc=lang!=='el'&&hasGreek(rawLocation)?'Contact the provider for location details':rawLocation;
   const rawAddress=localized.address||((lang!=='el'&&hasGreek(r.address))?(reviewed.address&&!hasGreek(reviewed.address)?reviewed.address:''):r.address||'');
   const addressText=rawAddress||(r.category==='nightlife'&&lang!=='el'?'Contact the venue for address details':'');
   const phoneText=(r.category==='nightlife'||r.category==='restaurant'||r.category==='shop')?(r.phone||''):'';
   const phoneNumber=phoneText.split('/')[0].replace(/[^+0-9]/g,'');
   const contactLabels={en:{address:'Address',phone:'Phone',whatsapp:'WhatsApp'},el:{address:'Διεύθυνση',phone:'Τηλέφωνο',whatsapp:'WhatsApp'},de:{address:'Adresse',phone:'Telefon',whatsapp:'WhatsApp'},fr:{address:'Adresse',phone:'Téléphone',whatsapp:'WhatsApp'},es:{address:'Dirección',phone:'Teléfono',whatsapp:'WhatsApp'},it:{address:'Indirizzo',phone:'Telefono',whatsapp:'WhatsApp'},ru:{address:'Адрес',phone:'Телефон',whatsapp:'WhatsApp'},ar:{address:'العنوان',phone:'الهاتف',whatsapp:'واتساب'},pl:{address:'Adres',phone:'Telefon',whatsapp:'WhatsApp'},zh:{address:'地址',phone:'电话',whatsapp:'WhatsApp'}};
   const contactWords=contactLabels[lang]||contactLabels.en;
   const phoneLabel=r.contact_method==='whatsapp'?contactWords.whatsapp:contactWords.phone;
   const phoneHref=r.contact_method==='whatsapp'?'https://wa.me/'+phoneNumber.replace(/[^0-9]/g,''):'tel:'+phoneNumber;
   const mapQuery=r.map_search||[rawName,locality,district,'Cyprus'].filter(Boolean).join(' ');
   const category=localized.kind||cityDirectoryCategories.find(c=>c.id===r._category)?.[lang]||cityDirectoryCategories.find(c=>c.id===r._category)?.en||((english&&reviewed.kind)||r.kind)||(lang!=='el'?'Information':'Πληροφορία');const linkWords={el:{partner:'Συνεργάτης',source:'Πηγή προς επιβεβαίωση',map:'Χάρτης',website:'Ιστοσελίδα / Social'},en:{partner:'Partner',source:'Source to verify',map:'Map',website:'Website / Social'},de:{partner:'Partner',source:'Quelle prüfen',map:'Karte',website:'Website / Social'},fr:{partner:'Partenaire',source:'Source à vérifier',map:'Carte',website:'Site web / Réseaux'},es:{partner:'Socio',source:'Fuente por verificar',map:'Mapa',website:'Web / Redes'},it:{partner:'Partner',source:'Fonte da verificare',map:'Mappa',website:'Sito / Social'},ru:{partner:'Партнёр',source:'Источник проверить',map:'Карта',website:'Сайт / Соцсети'},ar:{partner:'شريك',source:'تحقق من المصدر',map:'الخريطة',website:'الموقع / التواصل'},pl:{partner:'Partner',source:'Źródło do sprawdzenia',map:'Mapa',website:'Strona / Social'},zh:{partner:'合作商家',source:'来源待核实',map:'地图',website:'网站 / 社交媒体'}};const words=linkWords[lang]||linkWords.en;
   const nightlifeStatusText={
    en:{closed:'Reported temporarily closed · check reopening',official:'Official details listed · confirm before visiting',unverified:'Confirm current opening before visiting'},
    el:{closed:'Αναφέρεται προσωρινά κλειστό · έλεγξε αν άνοιξε',official:'Υπάρχουν επίσημα στοιχεία · επιβεβαίωσε πριν την επίσκεψη',unverified:'Επιβεβαίωσε ότι λειτουργεί πριν την επίσκεψη'},
    de:{closed:'Als vorübergehend geschlossen gemeldet · Wiedereröffnung prüfen',official:'Offizielle Angaben vorhanden · Besuch vorher bestätigen',unverified:'Öffnung vor dem Besuch bestätigen'},
    fr:{closed:'Fermeture temporaire signalée · vérifier la réouverture',official:'Informations officielles disponibles · confirmer avant la visite',unverified:'Confirmer l’ouverture avant la visite'},
    es:{closed:'Se informa de cierre temporal · comprobar reapertura',official:'Datos oficiales disponibles · confirmar antes de visitar',unverified:'Confirmar que está abierto antes de visitar'},
    it:{closed:'Segnalato come temporaneamente chiuso · verificare la riapertura',official:'Dati ufficiali disponibili · confermare prima della visita',unverified:'Confermare l’apertura prima della visita'},
    ru:{closed:'Сообщается о временном закрытии · проверьте возобновление работы',official:'Есть официальные сведения · уточните перед посещением',unverified:'Уточните, работает ли место, перед посещением'},
    ar:{closed:'ورد أنه مغلق مؤقتاً · تحقق من إعادة الافتتاح',official:'تتوفر معلومات رسمية · يرجى التأكد قبل الزيارة',unverified:'يرجى التأكد من أن المكان مفتوح قبل الزيارة'},
    pl:{closed:'Zgłoszono tymczasowe zamknięcie · sprawdź ponowne otwarcie',official:'Dostępne są oficjalne informacje · potwierdź przed wizytą',unverified:'Potwierdź otwarcie przed wizytą'},
    zh:{closed:'据报暂时关闭 · 请确认是否重新营业',official:'有官方信息 · 到访前请确认',unverified:'到访前请确认目前是否营业'}
   };
   const statusText=r.category==='nightlife'
    ?(nightlifeStatusText[lang]||nightlifeStatusText.en)[status==='temporarily_closed_status_reported_not_reconfirmed'?'closed':status.startsWith('official_website_')?'official':'unverified']
    :(status==='published'?words.partner:words.source);
   const sourceLinkLabels={en:'Source / Details',el:'Πηγή / Λεπτομέρειες',de:'Quelle / Details',fr:'Source / Détails',es:'Fuente / Detalles',it:'Fonte / Dettagli',ru:'Источник / Подробности',ar:'المصدر / التفاصيل',pl:'Źródło / Szczegóły',zh:'来源 / 详情'};
   const sourceLinkLabel=r.category==='nightlife'?(sourceLinkLabels[lang]||sourceLinkLabels.en):words.website;
   return `<article class="city-directory-card">${r.image_url?`<img class="city-directory-card-image" src="${escapeHTML(r.image_url)}" alt="${escapeHTML(displayName)}" loading="lazy" decoding="async">`:``}<div class="city-directory-card-top"><span>${category}</span><small>${statusText}</small></div><h4>${escapeHTML(displayName)}</h4><p>${escapeHTML(desc)}</p>${details?`<p class="city-record-details">${escapeHTML(details)}</p>`:''}${loc?`<p class="city-record-location">📍 ${escapeHTML(loc)}</p>`:''}${addressText?`<p class="city-record-location">📍 ${contactWords.address}: ${escapeHTML(addressText)}</p>`:''}${phoneText?`<p class="city-record-location">☎ ${phoneLabel}: <a href="${escapeHTML(phoneHref)}" ${r.contact_method==='whatsapp'?'target="_blank" rel="noopener noreferrer"':''}>${escapeHTML(phoneText)}</a></p>`:''}<div class="city-record-links">${r.source_url?`<a href="${escapeHTML(r.source_url)}" target="_blank" rel="noopener noreferrer">${sourceLinkLabel} ↗</a>`:''}<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}" target="_blank" rel="noopener noreferrer">Google Maps ↗</a></div></article>`;
  }).join('');
 }
 draw();
}

function renderCities(){
 const grid=document.querySelector('#cityGrid');if(!grid)return;
 const order=['nicosia','larnaca','limassol','paphos','ayia-napa','protaras','paralimni','troodos','kyrenia','famagusta'];
 const orderedCities=[...order.map(id=>cities.find(c=>c.id===id)).filter(Boolean),...cities.filter(c=>!order.includes(c.id))];
 grid.innerHTML=orderedCities.map(c=>{
  const image=c.img?'<img src="'+escapeHTML(c.img)+'" alt="'+escapeHTML(cityText(c,'name'))+'" loading="lazy" decoding="async" onerror="this.remove();this.parentElement.classList.add(\'image-fallback\')">':'';
  return '<article class="city-card" data-city="'+escapeHTML(c.id)+'" tabindex="0" role="button" aria-label="Open '+escapeHTML(cityText(c,'name'))+' destination guide"><div class="city-image" style="background:'+(c.bg||fallback('#4d8aa8','#d7bd78'))+'">'+image+'</div><div class="content"><h3>📍 '+escapeHTML(cityText(c,'name'))+'</h3><p>'+escapeHTML(cityText(c,'type')||'Destination')+'</p><span class="tag">Open destination guide →</span></div></article>';
 }).join('');
 grid.querySelectorAll('[data-city]').forEach(el=>{el.addEventListener('click',()=>openCity(el.dataset.city));el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openCity(el.dataset.city)}})});

}
function openCity(id){
 const c=cities.find(x=>x.id===id);if(!c)return;
 const panel=document.querySelector('#destination');panel.dataset.viewType='city';panel.dataset.cityId=id;delete panel.dataset.villageId;
 const backButton=document.querySelector('#backToDistrict');if(backButton){backButton.hidden=false;backButton.textContent='← Back to destinations';}
 const isFamagusta=id==='famagusta';
 const columns=document.querySelector('.destination-columns');
 const articles=columns?.querySelectorAll(':scope > article')||[];
 articles.forEach((article,index)=>{article.hidden=isFamagusta&&index>0;});
 const first=columns?.querySelector(':scope > article');const heading=first?.querySelector('h3');if(heading)heading.innerHTML='📜 <span data-i18n="history">History</span>';
 if(columns)columns.classList.toggle('famagusta-history-only',isFamagusta);
 const tourist=document.querySelector('#touristInformationSection');if(tourist)tourist.hidden=isFamagusta;
 const directory=document.querySelector('#cityDirectorySection');if(directory)directory.hidden=isFamagusta;
 document.querySelectorAll('.dest-actions a').forEach(link=>link.hidden=isFamagusta);
 const cityMap=document.querySelector('#destGoogleMap');if(cityMap)cityMap.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(cityText(c,'name')+', Cyprus');
 if(!isFamagusta){renderTouristInformation(id);renderCityDirectory(id);}
 panel.hidden=false;document.body.style.overflow='hidden';panel.scrollTop=0;
 const hero=document.querySelector('#destHero');hero.style.background=c.img?('center/cover url("'+c.img+'")'):c.bg||fallback('#4d8aa8','#d7bd78');hero.style.backgroundColor='#477b78';
 const creditLink=document.querySelector('#destPhotoCredit');if(creditLink){creditLink.hidden=true;creditLink.textContent='';}
  const gallery=document.querySelector('#destPhotoGallery');
  if(gallery){
   gallery.hidden=!c.gallery?.length;
   gallery.innerHTML=c.gallery?.length?'<div class="dest-photo-gallery-grid">'+c.gallery.map(photo=>'<figure><img src="'+escapeHTML(photo.src)+'" alt="'+escapeHTML(photo.alt)+'" loading="lazy" decoding="async"><figcaption>'+escapeHTML(photo.credit)+' · <a href="'+escapeHTML(photo.href)+'" target="_blank" rel="noopener noreferrer">Image details & licence</a></figcaption></figure>').join('')+'</div><p class="varosha-source-links">Historical references: <a href="https://pace.coe.int/en/files/33554/html" target="_blank" rel="noopener noreferrer">Council of Europe report on Varosha (2024)</a> · <a href="https://digitallibrary.un.org/record/819048/files/HRI_CORE_CYP_2011-EN.pdf" target="_blank" rel="noopener noreferrer">UN Security Council Resolution 550 (1984)</a> · <a href="https://digitallibrary.un.org/record/170147/files/S_26026-EN.pdf" target="_blank" rel="noopener noreferrer">UN Security Council Resolution 789 (1992)</a></p>':'';
  }
 document.querySelector('#destType').textContent=cityText(c,'type')||'Destination';
 document.querySelector('#destName').textContent=cityText(c,'name');
 document.querySelector('#destIntro').textContent=cityText(c,'intro');
 const source=document.querySelector('#destSource');if(source){source.hidden=!c.source_url;if(c.source_url)source.href=c.source_url;}
 document.querySelector('#destHistory').textContent=cityText(c,'history');
 document.querySelector('#destHighlights').replaceChildren(...(cityText(c,'highlights')||[]).map(x=>{const li=document.createElement('li');li.textContent=x;return li}));
 document.querySelector('#destBeaches').replaceChildren(...(cityText(c,'beaches')||[]).map(x=>{const li=document.createElement('li');li.textContent=x;return li}));
 document.querySelector('#destFood').textContent=cityText(c,'food');
}
const VILLAGE_PHOTOS={
 lefkara:{image:commonsFile('2022 03 Pano Lefkara 1.jpg'),credit:'Photo: Qasinka · CC0',url:'https://commons.wikimedia.org/wiki/File:2022_03_Pano_Lefkara_1.jpg'},
 omodos:{image:commonsFile('Omodos, Cyprus (1).jpg'),credit:'Photo: Mercy · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Omodos,_Cyprus_(1).jpg'},
 kakopetria:{image:commonsFile('Kakopetria village and Troodos Mountains in the background Republic of Cyprus.jpg'),credit:'Photo: Petros3 · CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:Kakopetria_village_and_Troodos_Mountains_in_the_background_Republic_of_Cyprus.jpg'},
 platres:{image:commonsFile('Platres village (Cyprus).JPG'),credit:'Photo: AlekosCY · CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:Platres_village_(Cyprus).JPG'},
 'village-agros':{image:commonsFile('View of Agros, Cyprus 05.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Agros,_Cyprus_05.jpg'},
 'village-foini':{image:commonsFile('View of Foini 01.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Foini_01.jpg'},
 'village-kyperounta':{image:commonsFile('Scenic view of Kyperounta 3.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Scenic_view_of_Kyperounta_3.jpg'},
 'village-lofou':{image:commonsFile('View of Lofou 04.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Lofou_04.jpg'},
 'village-kalopanagiotis':{image:commonsFile('Kalopanagiotis Dorf Kalopanagiotis 1.jpg'),credit:'Photo: Zairon · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Kalopanagiotis_Dorf_Kalopanagiotis_1.jpg'},
 'village-tochni-village':{image:commonsFile('Panoramic View of Tochni Village.jpg'),credit:'Photo: Viaggiamocela · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Panoramic_View_of_Tochni_Village.jpg'},
 'village-pedoulas':{image:commonsFile('Pedoulas panorama.JPG'),credit:'Photo: Aliosha Bielenberg · CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:Pedoulas_panorama.JPG'},
 'village-vouni':{image:commonsFile('Vouni, Cyprus (3).jpg'),credit:'Photo: Mercy · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Vouni,_Cyprus_(3).jpg'},
 'village-fikardou':{image:commonsFile('Fikarodou.jpg'),credit:'Photo: Edi Weissmann · CC BY-SA 2.0',url:'https://commons.wikimedia.org/wiki/File:Fikarodou.jpg'},
 'village-pelendri':{image:commonsFile('View of Pelendri 01.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Pelendri_01.jpg'},
 'village-kato-drys-village':{image:commonsFile('Kato-drys-view-b.jpg'),credit:'Photo: Mboesch · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Kato-drys-view-b.jpg'},
 'village-alona':{image:commonsFile('A@a alona village 1 cyprus - panoramio.jpg'),credit:'Photo: An. Antoniou · CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:A@a_alona_village_1_cyprus_-_panoramio.jpg'},
 'village-askas':{image:commonsFile('A@a panoramic view Askas cy - panoramio.jpg'),credit:'Photo: An. Antoniou · CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:A@a_panoramic_view_Askas_cy_-_panoramio.jpg'},
 'village-laneia':{image:commonsFile('View of Laneia 3.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Laneia_3.jpg'},
 'village-farmakas':{image:commonsFile('A@a farmakas village cyprus - panoramio (3).jpg'),credit:'Photo: An. Antoniou · CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:A@a_farmakas_village_cyprus_-_panoramio_(3).jpg'},
 'village-doros':{image:commonsFile('View of Doros, Cyprus 1.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Doros,_Cyprus_1.jpg'},
 'village-trimiklini':{image:commonsFile('A@a Trimiklini village limassol cyprus - panoramio.jpg'),credit:'Photo: An. Antoniou · CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:A@a_Trimiklini_village_limassol_cyprus_-_panoramio.jpg'},
 'village-lysos':{image:commonsFile('Square with Fountain of Lysos in Lysos, Cyprus.jpg'),credit:'Photo: Michal Klajban · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Square_with_Fountain_of_Lysos_in_Lysos,_Cyprus.jpg'},
 'village-kofinou':{image:commonsFile('Kofinou, Cyprus - panoramio (1).jpg'),credit:'Photo: Максим Улитин · CC BY 3.0',url:'https://commons.wikimedia.org/wiki/File:Kofinou,_Cyprus_-_panoramio_(1).jpg'},
 'village-delikipos':{image:commonsFile('Delikipos1.JPG'),credit:'Photo: Varneycon · CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:Delikipos1.JPG'},
 'village-vavla-village':{image:commonsFile('Architecture-3084943.jpg'),credit:'Photo: dimitrisvetsikas1969 · CC0 1.0',url:'https://commons.wikimedia.org/wiki/File:Architecture-3084943.jpg'},
 'village-skarinou-village':{image:commonsFile('A@a skarinou village from limassol to nicosia Cyprus - panoramio.jpg'),credit:'Photo: An. Antoniou · CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:A@a_skarinou_village_from_limassol_to_nicosia_Cyprus_-_panoramio.jpg'},
 'village-choirokoitia-village':{image:commonsFile('Choirokoitia, Cyprus - panoramio.jpg'),credit:'Photo: Максим Улитин · CC BY 3.0',url:'https://commons.wikimedia.org/wiki/File:Choirokoitia,_Cyprus_-_panoramio.jpg'},
 'village-ineia':{image:commonsFile('Inia Panoramic View.jpg'),credit:'Photo: David Bull Liverpool · CC0 1.0',url:'https://commons.wikimedia.org/wiki/File:Inia_Panoramic_View.jpg'},
 'village-kathikas':{image:commonsFile('Panagia Evangelistria Church, Kathikas (3).jpg'),credit:'Photo: Chris06 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Panagia_Evangelistria_Church,_Kathikas_(3).jpg'},
 'village-pano-arodes':{image:commonsFile('Pano arodes agios kalandionas.jpg'),credit:'Photo: Mboesch · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Pano_arodes_agios_kalandionas.jpg'},
 'village-pomos':{image:commonsFile('Pomos-harbour-and-cape-pomos.jpg'),credit:'Photo: Mboesch · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Pomos-harbour-and-cape-pomos.jpg'},
 'village-kritou-terra':{image:commonsFile('Agia Ekaterini (Kritou Terra) (01).jpg'),credit:'Photo: Chris06 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Agia_Ekaterini_(Kritou_Terra)_(01).jpg'},
 'village-neo-chorio-paphos':{image:commonsFile('View from Neo Chorio - panoramio (1).jpg'),credit:'Photo: Богдан Митронов-Слободской · CC BY 3.0',url:'https://commons.wikimedia.org/wiki/File:View_from_Neo_Chorio_-_panoramio_(1).jpg'},
 'village-agridia':{image:commonsFile('View of Agridia 01.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Agridia_01.jpg'},
 'village-arsos':{image:commonsFile('View of Arsos, Limassol 01.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Arsos,_Limassol_01.jpg'},
 'village-koilani':{image:commonsFile('View of Koilani 04.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Koilani_04.jpg'},
 'village-moutoullas':{image:commonsFile('Výhled na Moutoulas, pohoří Troodos, Kypr.jpg'),credit:'Photo: Fry72, Karel Frydrýšek · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Výhled_na_Moutoulas,_pohoří_Troodos,_Kypr.jpg'},
 'village-gourri':{image:commonsFile('2022 03 Gourri 1.jpg'),credit:'Photo: Qasinka · CC0 1.0',url:'https://commons.wikimedia.org/wiki/File:2022_03_Gourri_1.jpg'},
 'village-palaichori':{image:commonsFile('Sunrise over the valley, Palaichori, Cyprus (PPL1-Corrected) julesvernex2-2.jpg'),credit:'Photo: Jules Verne Times Two · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Sunrise_over_the_valley,_Palaichori,_Cyprus_(PPL1-Corrected)_julesvernex2-2.jpg'},
 'village-polystypos':{image:commonsFile('ZyPolystypos.jpg'),credit:'Photo: Ziegler175 · CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:ZyPolystypos.jpg'},
 'village-deryneia':{image:commonsFile('Virgin Mary Nativity Church, Deryneia.jpg'),credit:'Photo: Alex Ostrovski · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Virgin_Mary_Nativity_Church,_Deryneia.jpg'},
 'village-avgorou':{image:commonsFile('Saint Peter and Paul Church (Avgorou).jpg'),credit:'Photo: dimitrisvetsikas1969 · CC0 1.0',url:'https://commons.wikimedia.org/wiki/File:Saint_Peter_and_Paul_Church_(Avgorou).jpg'},
 'village-liopetri':{image:commonsFile('Liopreti von der E309.jpg'),credit:'Photo: Knowledge2need · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Liopreti_von_der_E309.jpg'},
 'village-treis-elies':{image:commonsFile('View of Treis Elies 01.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Treis_Elies_01.jpg'},
 'village-lemithou':{image:commonsFile('View of Lemithou 01.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Lemithou_01.jpg'},
 'village-prodromos':{image:commonsFile('View of Prodromos, Cyprus 01.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Prodromos,_Cyprus_01.jpg'},
 'village-potamitissa':{image:commonsFile('View of Potamitissa 57.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Potamitissa_57.jpg'},
 'village-pachna':{image:commonsFile('View of Pachna 01.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Pachna_01.jpg'},
 'village-silikou':{image:commonsFile('View of Silikou 1.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Silikou_1.jpg'},
 'village-zoopigi':{image:commonsFile('View of Zoopigi 01.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Zoopigi_01.jpg'},
 'village-malia-limassol':{image:commonsFile('View of Malia, Cyprus (1).jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Malia,_Cyprus_(1).jpg'},
 'village-monagri':{image:commonsFile('View of Monagri 1.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Monagri_1.jpg'},
 'village-louvaras':{image:commonsFile('View of Louvaras 01.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Louvaras_01.jpg'},
 'village-amiantos':{image:commonsFile('View of Amiantos 05.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Amiantos_05.jpg'},
 'village-agios-mamas':{image:commonsFile('View of Agios Mamas, Limassol 1.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Agios_Mamas,_Limassol_1.jpg'},
 'village-apsiou':{image:commonsFile('View of Apsiou, Cyprus (2).jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Apsiou,_Cyprus_(2).jpg'},
 'village-skouli':{image:commonsFile('Cyprus IMG 9439 - panoramio.jpg'),credit:'Photo: Paul Lakin · CC BY 3.0',url:'https://commons.wikimedia.org/wiki/File:Cyprus_IMG_9439_-_panoramio.jpg'},
 'village-achna':{image:commonsFile('Achna main-street.jpg'),credit:'Photo: ChristosV · CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:Achna_main-street.jpg'},
 'village-sotira':{image:commonsFile('A@a sotira village famagusta cy - panoramio.jpg'),credit:'Photo: An. Antoniou · CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:A@a_sotira_village_famagusta_cy_-_panoramio.jpg'},
 'village-kalo-chorio-oreinis':{image:commonsFile('Kalo Chorio Klirou.jpg'),credit:'Photo: Pavlos1988 · CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:Kalo_Chorio_Klirou.jpg'},
 'village-evrychou':{image:commonsFile('Evrychou - panoramio.jpg'),credit:'Photo: Georgy Papantoniou · CC BY 3.0',url:'https://commons.wikimedia.org/wiki/File:Evrychou_-_panoramio.jpg'},
 'village-chandria':{image:commonsFile('View of Chandria 01.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Chandria_01.jpg'},
 'village-dymes':{image:commonsFile('View of Dymes 01.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Dymes_01.jpg'},
 'village-palaiomylos':{image:commonsFile('View of Palaiomylos 01.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Palaiomylos_01.jpg'},
 'village-mandria-limassol':{image:commonsFile('View of Mandria, Limassol 07.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Mandria,_Limassol_07.jpg'},
 'village-anogyra':{image:commonsFile('Anogyra, Cyprus - panoramio (2).jpg'),credit:'Photo: Steve Parker · CC BY 3.0',url:'https://commons.wikimedia.org/wiki/File:Anogyra,_Cyprus_-_panoramio_(2).jpg'},
 'village-agios-amvrosios-limassol':{image:commonsFile('View of Agios Amvrosios, Limassol 1.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Agios_Amvrosios,_Limassol_1.jpg'},
 'village-avdimou':{image:commonsFile('View of Avdimou 01.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Avdimou_01.jpg'},
 'village-pano-kivides':{image:commonsFile('View from Pano Kivides (6).jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_from_Pano_Kivides_(6).jpg'},
 'village-kapileio':{image:commonsFile('View of Kapilio 1.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Kapilio_1.jpg'},
 'village-kalo-chorio-limassol':{image:commonsFile('View of Kalo Chorio, Limassol (1).jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Kalo_Chorio,_Limassol_(1).jpg'},
 'village-gerasa':{image:commonsFile('View of Gerasa, Cyprus 01.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Gerasa,_Cyprus_01.jpg'},
 'village-agios-konstantinos-limassol':{image:commonsFile('View of Agios Konstantinos, Cyprus (1).jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Agios_Konstantinos,_Cyprus_(1).jpg'},
 'village-spilia':{image:commonsFile('Spilia-village.jpg'),credit:'Photo: Mboesch · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Spilia-village.jpg'},
 'village-lagoudera':{image:commonsFile('Lagoudera-panaiya-tou-arakou.jpg'),credit:'Photo: Mboesch · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Lagoudera-panaiya-tou-arakou.jpg'},
 'village-nikitari':{image:commonsFile('Nikitari Kirche Panagia Asinou Südseite 1.jpg'),credit:'Photo: Zairon · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Nikitari_Kirche_Panagia_Asinou_Südseite_1.jpg'},
 'village-lythrodontas':{image:commonsFile('View of Lythrodontas village.jpg'),credit:'Photo: Lithrodontiatis · CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Lythrodontas_village.jpg'},
 'village-lemba':{image:commonsFile('Lempa 0.jpg'),credit:'Photo: Tony Esopi · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Lempa_0.jpg'},
 'village-fyti':{image:commonsFile('Phyti-gebaeude.jpg'),credit:'Photo: Mboesch · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Phyti-gebaeude.jpg'},
 'village-frenaros':{image:commonsFile('Old Archangel Michael church, Frenaros.jpg'),credit:'Photo: Alex Ostrovski · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Old_Archangel_Michael_church,_Frenaros.jpg'},
 'village-choli':{image:commonsFile('Church of Archangel Michael (Choli) (1).jpg'),credit:'Photo: Chris06 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Church_of_Archangel_Michael_(Choli)_(1).jpg'},
 'village-stroumbi':{image:commonsFile('Church of Saint George – Stoumpi.jpg'),credit:'Photo: Viaggiamocela · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Church_of_Saint_George_–_Stoumpi.jpg'},
 'village-tala':{image:commonsFile('01 Tala, Cyprus.jpg'),credit:'Photo: Chris06 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:01_Tala,_Cyprus.jpg'},
 'village-tsada':{image:commonsFile('Tsada, Paphos, Cyprus.jpg'),credit:'Photo: Silvanus Forest · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Tsada,_Paphos,_Cyprus.jpg'},
 'village-emba':{image:commonsFile('Emba, Cyprus - panoramio.jpg'),credit:'Photo: greglaskiewicz · CC BY 3.0',url:'https://commons.wikimedia.org/wiki/File:Emba,_Cyprus_-_panoramio.jpg'},
 'village-agios-pavlos-limassol':{image:commonsFile('View of Agios Pavlos, Cyprus (1).jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Agios_Pavlos,_Cyprus_(1).jpg'},
 'village-souni-zanakia':{image:commonsFile('View of Souni (3).jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Souni_(3).jpg'},
};
VILLAGE_PHOTOS['village-pano-lefkara-village']={image:commonsFile('2022 03 Pano Lefkara 1.jpg'),credit:'Photo: Qasinka · CC0',url:'https://commons.wikimedia.org/wiki/File:2022_03_Pano_Lefkara_1.jpg'};
VILLAGE_PHOTOS['village-omodos-village']=VILLAGE_PHOTOS.omodos;
VILLAGE_PHOTOS['village-kakopetria-village']=VILLAGE_PHOTOS.kakopetria;
VILLAGE_PHOTOS['village-platres-village']=VILLAGE_PHOTOS.platres;
VILLAGE_PHOTOS['village-vasa-koilaniou']={image:commonsFile('View of Vasa Koilaniou 05.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:View_of_Vasa_Koilaniou_05.jpg'};
VILLAGE_PHOTOS['village-pachyammos']={image:commonsFile('Pachyammos Blick von Pachyammos 1.jpg'),credit:'Photo: Zairon · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Pachyammos_Blick_von_Pachyammos_1.jpg'};

VILLAGE_PHOTOS['village-kalavasos-village']={image:commonsFile('Cyprus - Kalavasos-Neolithic Village - Site (tent).jpg'),credit:'Photo: Genet · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Cyprus_-_Kalavasos-Neolithic_Village_-_Site_(tent).jpg'};
VILLAGE_PHOTOS['village-platanistasa']={image:commonsFile('Stavros Agiasmati.JPG'),credit:'Photo: Chneophytou · CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:Stavros_Agiasmati.JPG'};
VILLAGE_PHOTOS['village-miliou']={image:commonsFile('House in Miliou.jpg'),credit:'Photo: Yosef Ben Melamed · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:House_in_Miliou.jpg'};
VILLAGE_PHOTOS['village-xyliatos']={image:commonsFile('Xyliatos-dam-nature-trail.jpg'),credit:'Photo: Mboesch · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Xyliatos-dam-nature-trail.jpg'};
VILLAGE_PHOTOS['village-kato-lefkara-village']={image:'https://c.pxhere.com/photos/ad/36/holy_handkerchief_jesus_christ_icon_painting_iconography_church_archangel_michael_12th_century-552059.jpg!d',credit:'Photo: PxHere · CC0 (Archangel Michael church, Kato Lefkara)',url:'https://pxhere.com/en/photo/552059'};
VILLAGE_PHOTOS['village-pera-pedi']={image:commonsFile('Pera Pedi Road Sign 01.jpg'),credit:'Photo: Xaris333 · CC BY-SA 4.0 (Pera Pedi welcome sign)',url:'https://commons.wikimedia.org/wiki/File:Pera_Pedi_Road_Sign_01.jpg'};
VILLAGE_PHOTOS['village-drouseia']={image:commonsFile('Droushia crag 1.jpg'),credit:'Photo: Johnysvo · CC0 (Droushia local rock viewpoint)',url:'https://commons.wikimedia.org/wiki/File:Droushia_crag_1.jpg'};
VILLAGE_PHOTOS['village-galata']={image:commonsFile('Galata Blick aus unserem Hotelzimmer am Morgen 1.jpg'),credit:'Photo: Zairon · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Galata_Blick_aus_unserem_Hotelzimmer_am_Morgen_1.jpg'};
function renderVillages(records){
 const host=document.querySelector('#villageGrid');if(!host)return;
 const lang=document.documentElement.lang||'en';
 const visible=(Array.isArray(records)?records:[]).filter(r=>r&&r.category==='village');
 if(!visible.length){host.innerHTML='<p class="directory-empty">Village information is being updated. Please check back soon.</p>';return;}
 const regions=[
  {id:'Larnaca',names:{en:'Larnaca District',el:'Επαρχία Λάρνακας',de:'Bezirk Larnaka',fr:'District de Larnaca',es:'Distrito de Lárnaca',it:'Distretto di Larnaca',ru:'Район Ларнаки',ar:'منطقة لارنكا',pl:'Dystrykt Larnaka',zh:'拉纳卡区'}},
  {id:'Limassol',names:{en:'Limassol District',el:'Επαρχία Λεμεσού',de:'Bezirk Limassol',fr:'District de Limassol',es:'Distrito de Limassol',it:'Distretto di Limassol',ru:'Район Лимассола',ar:'منطقة ليماسول',pl:'Dystrykt Limassol',zh:'利马索尔区'}},
  {id:'Nicosia',names:{en:'Nicosia District',el:'Επαρχία Λευκωσίας',de:'Bezirk Nikosia',fr:'District de Nicosie',es:'Distrito de Nicosia',it:'Distretto di Nicosia',ru:'Район Никосии',ar:'منطقة نيقوسيا',pl:'Dystrykt Nikozja',zh:'尼科西亚区'}},
  {id:'Famagusta',names:{en:'Famagusta District · Ayia Napa · Protaras',el:'Επαρχία Αμμοχώστου · Αγία Νάπα · Πρωταράς',de:'Bezirk Famagusta · Ayia Napa · Protaras',fr:'District de Famagouste · Ayia Napa · Protaras',es:'Distrito de Famagusta · Ayia Napa · Protaras',it:'Distretto di Famagosta · Ayia Napa · Protaras',ru:'Район Фамагусты · Айя-Напа · Протарас',ar:'منطقة فاماغوستا · أيا نابا · بروταράς',pl:'Dystrykt Famagusta · Ayia Napa · Protaras',zh:'法马古斯塔区 · 阿依纳帕 · 普罗塔拉斯'}},
  {id:'Paphos',names:{en:'Paphos District',el:'Επαρχία Πάφου',de:'Bezirk Paphos',fr:'District de Paphos',es:'Distrito de Pafos',it:'Distretto di Paphos',ru:'Район Пафоса',ar:'منطقة بافوس',pl:'Dystrykt Pafos',zh:'帕福斯区'}}
 ];
 const labels={en:{choose:'Choose a district to explore its hidden gems',all:'Choose a district',close:'Close',back:'← All districts',backCities:'← Back to destinations'},el:{choose:'Επίλεξε επαρχία για να ανακαλύψεις τους κρυμμένους θησαυρούς της',all:'Επίλεξε επαρχία',close:'Κλείσιμο',back:'← Όλες οι επαρχίες',backCities:'← Πίσω στις πόλεις'},de:{choose:'Wähle einen Bezirk und entdecke seine verborgenen Schätze',all:'Bezirk auswählen',close:'Schließen',back:'← Alle Bezirke',backCities:'← Zurück zu den Städten'},fr:{choose:'Choisissez un district pour découvrir ses trésors cachés',all:'Choisir un district',close:'Fermer',back:'← Tous les districts',backCities:'← Retour aux destinations'},es:{choose:'Elige un distrito para descubrir sus tesoros ocultos',all:'Elegir distrito',close:'Cerrar',back:'← Todos los distritos',backCities:'← Volver a destinos'},it:{choose:'Scegli un distretto per scoprirne i tesori nascosti',all:'Scegli un distretto',close:'Chiudi',back:'← Tutti i distretti',backCities:'← Torna alle destinazioni'},ru:{choose:'Выберите район, чтобы открыть его скрытые сокровища',all:'Выберите район',close:'Закрыть',back:'← Все районы',backCities:'← Назад к направлениям'},ar:{choose:'اختر منطقة لاكتشاف كنوزها المخفية',all:'اختر المنطقة',close:'إغلاق',back:'← جميع المناطق',backCities:'← العودة إلى الوجهات'},pl:{choose:'Wybierz dystrykt i odkryj jego ukryte skarby',all:'Wybierz dystrykt',close:'Zamknij',back:'← Wszystkie dystrykty',backCities:'← Wróć do miejsc'},zh:{choose:'选择一个区，探索当地隐藏的瑰宝',all:'选择地区',close:'关闭',back:'← 所有地区',backCities:'← 返回目的地'}};
 const language=labels[lang]?lang:'en',copy=labels[language];
 const regionLabel=region=>region.names[language]||region.names.en;
 const districtAliases={larnaka:'Larnaca',larnaca:'Larnaca',λαρνακα:'Larnaca',λαρνακας:'Larnaca',λαρνακασ:'Larnaca',lefkosia:'Nicosia',nicosia:'Nicosia',λευκωσια:'Nicosia',λευκωσιας:'Nicosia',lemesos:'Limassol',limassol:'Limassol',λεμεσος:'Limassol',λεμεσου:'Limassol',pafos:'Paphos',paphos:'Paphos',παφος:'Paphos',παφου:'Paphos',ammoxostos:'Famagusta',ammochostos:'Famagusta',famagusta:'Famagusta',αμμοχωστος:'Famagusta',αμμοχωστου:'Famagusta','ayia napa':'Famagusta','αγια ναπα':'Famagusta',protaras:'Famagusta',πρωταρας:'Famagusta'};
 const normalizeDistrict=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\b(district|province|region|eparchia)\b/g,' ').replace(/επαρχια/g,' ').replace(/[·,()]/g,' ').replace(/\s+/g,' ').trim();
 const cardsByRegion={};
 visible.forEach(r=>{
  const raw=r.english?.district||r.translations?.en?.district||r.district||r.translations?.el?.district||'';
  const normalized=normalizeDistrict(raw);
  const regionId=districtAliases[normalized]||Object.entries(districtAliases).find(([alias])=>alias.length>=5&&normalized.includes(alias))?.[1]||raw;
  const region=regions.find(x=>x.id.toLowerCase()===String(regionId).toLowerCase());
  if(region)(cardsByRegion[region.id]||(cardsByRegion[region.id]=[])).push(r);
 });
 regions.forEach(region=>(cardsByRegion[region.id]||[]).sort((a,b)=>String(a.english?.name||a.name||'').localeCompare(String(b.english?.name||b.name||''),'en')));
 const valueFor=(r,field)=>{
  const english=r.english||{},translated=r.translations?.[lang]||{};
  return lang==='en'?(english[field]||r[field]||r.translations?.en?.[field]||''):(translated[field]||english[field]||r[field]||'');
 };
 const photoFor=r=>VILLAGE_PHOTOS[r.id]||VILLAGE_PHOTOS[String(r.id||'').replace(/^village-/,'')]||VILLAGE_PHOTOS[String(r.id||'').replace(/-village$/,'')];
 const getModal=()=>{
  let modal=document.getElementById('hiddenGemDistrictModal');
  if(modal)return modal;
  modal=document.createElement('div');modal.id='hiddenGemDistrictModal';modal.className='hidden-gem-modal';modal.hidden=true;
  modal.innerHTML='<div class="hidden-gem-modal-backdrop" data-close-district></div><section class="hidden-gem-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="hiddenGemModalTitle"><button type="button" class="hidden-gem-modal-close" aria-label="'+copy.close+'">×</button><button type="button" class="hidden-gem-modal-back" data-close-district>'+copy.back+'</button><p class="eyebrow">ESPERAR CYPRUS · HIDDEN GEMS</p><h2 id="hiddenGemModalTitle"></h2><div class="hidden-gem-modal-villages"></div></section>';
  document.body.appendChild(modal);
  modal.addEventListener('click',event=>{if(event.target.closest('[data-close-district]')||event.target.closest('.hidden-gem-modal-close')){modal.hidden=true;document.body.style.overflow='';}});
  modal.addEventListener('keydown',event=>{if(event.key==='Escape'){modal.hidden=true;document.body.style.overflow='';}});
  return modal;
 };
 const openVillage=(r)=>{
  const name=valueFor(r,'name'),description=valueFor(r,'description'),locality=valueFor(r,'locality'),district=valueFor(r,'district');
  const photo=photoFor(r),panel=document.querySelector('#destination');
  if(!panel)return;
  panel.dataset.viewType='village';panel.dataset.villageId=String(r.id||'');
  const backButton=document.querySelector('#backToDistrict');if(backButton){backButton.hidden=false;backButton.textContent=copy.back;}
  const hero=document.querySelector('#destHero');
  hero.style.background=photo?('center/cover url("'+photo.image+'")'):fallback('#547c70','#c2d6c4');
  hero.style.backgroundColor='#547c70';
  const credit=document.querySelector('#destPhotoCredit');
  if(credit){credit.hidden=!photo;credit.textContent=photo?(photo.credit||'Photo: Wikimedia Commons'):'';if(photo){credit.href=photo.url||'https://commons.wikimedia.org/';credit.target='_blank';credit.rel='noopener noreferrer';}}
  document.querySelector('#destType').textContent='HIDDEN GEM · '+(district||'CYPRUS');
  document.querySelector('#destName').textContent=name;
  document.querySelector('#destIntro').textContent=[locality,district].filter(Boolean).join(' · ')+' · Cyprus';
  const source=document.querySelector('#destSource');if(source){source.hidden=!r.source_url;if(r.source_url)source.href=r.source_url;}
  const columns=document.querySelector('.destination-columns');
  const articles=columns?[...columns.querySelectorAll(':scope > article')]:[];
  articles.forEach((article,index)=>{article.hidden=index!==0;});
  const first=articles[0];if(first){const heading=first.querySelector('h3');if(heading)heading.textContent='✦ About the village';}
  document.querySelector('#destHistory').textContent=description;
  document.querySelector('#destHighlights').replaceChildren();
  document.querySelector('#destBeaches').replaceChildren();
  document.querySelector('#destFood').textContent='';
  const tourist=document.querySelector('#touristInformationSection');if(tourist)tourist.hidden=true;
  const directory=document.querySelector('#cityDirectorySection');if(directory)directory.hidden=true;
  document.querySelectorAll('.dest-actions a').forEach((link,index)=>{link.hidden=index!==0;});
  const map=document.querySelector('#destGoogleMap');
  if(map){const query=r.map_search||[name,district,'Cyprus'].filter(Boolean).join(', ');map.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(query);}
  panel.hidden=false;document.body.style.overflow='hidden';panel.scrollTop=0;
 };
 const modal=getModal();
 modal.querySelector('.hidden-gem-modal-villages').onclick=event=>{
  const button=event.target.closest('[data-village-index]');if(!button)return;
  const record=visible[Number(button.dataset.villageIndex)];if(!record)return;
  modal.hidden=true;openVillage(record);
 };
 const buttons=regions.filter(region=>(cardsByRegion[region.id]||[]).length).map(region=>'<button type="button" class="hidden-gem-region-btn" data-village-region="'+region.id+'" aria-haspopup="dialog">'+regionLabel(region)+' <span>'+(cardsByRegion[region.id]||[]).length+'</span></button>').join('');
 host.innerHTML='<div class="hidden-gem-region-picker"><p>'+copy.choose+'</p><div class="hidden-gem-region-buttons" role="group" aria-label="'+copy.all+'">'+buttons+'</div></div>';
 host.onclick=event=>{
  const button=event.target.closest('[data-village-region]');if(!button)return;
  const region=regions.find(item=>item.id===button.dataset.villageRegion);if(!region)return;
  const records=cardsByRegion[region.id]||[],dialog=getModal();
  dialog.querySelector('#hiddenGemModalTitle').textContent=regionLabel(region);
  dialog.querySelector('.hidden-gem-modal-villages').innerHTML=records.map(record=>{
   const index=visible.indexOf(record);
   return '<button type="button" class="cms-village-toggle" data-village-index="'+index+'"><span>'+escapeHTML(valueFor(record,'name'))+'</span><span class="cms-village-toggle-icon" aria-hidden="true">→</span></button>';
  }).join('');
  dialog.hidden=false;document.body.style.overflow='hidden';
 };
}
function commonsLicenseUrl(label){
 const value=String(label||'').toUpperCase().replace(/\\s+/g,' ').trim();
 const licenses={
  'CC BY-SA 4.0':'https://creativecommons.org/licenses/by-sa/4.0/',
  'CC BY-SA 3.0':'https://creativecommons.org/licenses/by-sa/3.0/',
  'CC BY-SA 2.0':'https://creativecommons.org/licenses/by-sa/2.0/',
  'CC BY 4.0':'https://creativecommons.org/licenses/by/4.0/',
  'CC BY 3.0':'https://creativecommons.org/licenses/by/3.0/',
  'CC BY 2.0':'https://creativecommons.org/licenses/by/2.0/',
  'CC0':'https://creativecommons.org/publicdomain/zero/1.0/',
  'CC0 1.0':'https://creativecommons.org/publicdomain/zero/1.0/'
 };
 return licenses[value]||'';
}
const VILLAGE_PHOTO_CACHE_KEY='esperar-village-photo-cache-v3';
let villagePhotoCache={};
try{villagePhotoCache=JSON.parse(localStorage.getItem(VILLAGE_PHOTO_CACHE_KEY)||'{}')||{};}catch(e){}
const villagePhotoPending=new Map(),villagePhotoQueue=[];
let villagePhotoActive=0;
const villagePhotoText=value=>String(value||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
const villagePhotoTokens=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').split(/\s+/).filter(x=>x.length>2&&!['the','and','village','cyprus','community','of','saint','agios','agia'].includes(x));
async function findVillagePhoto(record){
 const id=String(record.id||'');if(villagePhotoCache[id])return villagePhotoCache[id];if(villagePhotoPending.has(id))return villagePhotoPending.get(id);
 const name=record.english?.name||record.name||'',district=record.english?.district||record.district||'',query=(name+' '+district+' Cyprus village').trim();
 const task=(async()=>{
  const params=new URLSearchParams({action:'query',generator:'search',gsrsearch:query,gsrnamespace:'6',gsrlimit:'12',prop:'imageinfo',iiprop:'url|extmetadata',iiurlwidth:'1200',format:'json',origin:'*'});
  const response=await fetch('https://commons.wikimedia.org/w/api.php?'+params.toString(),{headers:{Accept:'application/json'}});if(!response.ok)throw new Error('Village photo search failed');
  const data=await response.json(),tokens=villagePhotoTokens(name);
  if(!tokens.length)return null;
  const candidates=Object.values(data.query?.pages||{}).map(page=>{const info=page.imageinfo?.[0],title=String(page.title||'');if(!info||!(info.thumburl||info.url)||+(info.width||0)<700||+(info.height||0)<450)return null;if(/\b(map|district|locator|road sign|welcome sign|population|flag|logo|school|mine)\b/i.test(title))return null;const titleTokens=new Set(villagePhotoTokens(title));const matches=tokens.filter(token=>titleTokens.has(token)).length;const viewLike=/\b(view|panoramic|panorama|village|town|landscape|street)\b/i.test(title);return {page,matches,ratio:matches/tokens.length,area:(info.width||0)*(info.height||0),viewLike};}).filter(x=>x&&x.viewLike&&x.matches>=tokens.length&&x.ratio>=0.85).sort((a,b)=>b.ratio-a.ratio||b.area-a.area);
  const best=candidates[0];if(!best)return null;
  const info=best.page.imageinfo[0],meta=info.extmetadata||{};
  const licenseRaw=String(meta.LicenseUrl?.value||'');const licenseUrl=licenseRaw.match(/href=[\"']([^\"']+)/i)?.[1]||licenseRaw;return {image:info.thumburl||info.url,page:info.descriptionurl||'',title:best.page.title,artist:villagePhotoText(meta.Artist?.value||meta.Credit?.value||'Wikimedia Commons contributor'),license:villagePhotoText(meta.LicenseShortName?.value||'See file page'),licenseUrl:licenseUrl.startsWith('https://')?licenseUrl:''};
 })().then(photo=>{if(photo){villagePhotoCache[id]=photo;try{localStorage.setItem(VILLAGE_PHOTO_CACHE_KEY,JSON.stringify(villagePhotoCache));}catch(e){}}return photo;}).catch(error=>{console.warn('Village photo lookup failed:',id,error);return null;}).finally(()=>villagePhotoPending.delete(id));
 villagePhotoPending.set(id,task);return task;
}
function pumpVillagePhotoQueue(){
 while(villagePhotoActive<3&&villagePhotoQueue.length){
  const card=villagePhotoQueue.shift();villagePhotoActive++;
  const record={id:card.dataset.villagePhotoId,english:{name:card.dataset.villagePhotoName}};
  Promise.resolve(record?findVillagePhoto(record):null).then(photo=>{
   if(!photo||!document.body.contains(card))return;const safeUrl=String(photo.image||'');if(!safeUrl.startsWith('https://'))return;
   card.style.backgroundImage='url("'+safeUrl.replace(/["\\]/g,'')+'")';card.classList.add('has-village-photo');
   const creditWrap=document.createElement('span');creditWrap.className='village-photo-credit-wrap';const credit=document.createElement('a');credit.className='village-photo-credit';credit.textContent='Photo: '+photo.artist+' · Wikimedia Commons';credit.title=photo.title||'Wikimedia Commons';credit.href=String(photo.page||'https://commons.wikimedia.org/');credit.target='_blank';credit.rel='noopener noreferrer';creditWrap.appendChild(credit);const license=document.createElement('a');license.className='village-photo-license';license.textContent=photo.license||'See file page';license.href=String(photo.licenseUrl||photo.page||'https://commons.wikimedia.org/');license.target='_blank';license.rel='noopener noreferrer';creditWrap.appendChild(license);card.appendChild(creditWrap);
  }).finally(()=>{villagePhotoActive--;pumpVillagePhotoQueue();});
 }
}
function loadVillagePhotos(host){
 const cards=[...host.querySelectorAll('[data-village-photo-id]')];if(!cards.length)return;
 const enqueue=card=>{if(card.dataset.photoQueued)return;card.dataset.photoQueued='1';villagePhotoQueue.push(card);pumpVillagePhotoQueue();};
 if(typeof IntersectionObserver==='undefined'){cards.slice(0,18).forEach(enqueue);return;}
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){observer.unobserve(entry.target);enqueue(entry.target);}}),{rootMargin:'500px 0px'});
 cards.forEach(card=>observer.observe(card));
}
async function loadHomepageCMS(){
 const lang=document.documentElement.lang||'en';
 try{
  const [destRes,villageRes,registryRes]=await Promise.all([
   fetch(`/api/public/content?category=destination&lang=${encodeURIComponent(lang)}`,{headers:{Accept:'application/json'}}),
   fetch(`/api/public/content?category=village&lang=${encodeURIComponent(lang)}`,{headers:{Accept:'application/json'}}),
   fetch('/data-registry.json',{headers:{Accept:'application/json'}})
  ]);
  const [destData,villageData,registryData]=await Promise.all([
   destRes.ok?destRes.json():Promise.resolve({records:[]}),
   villageRes.ok?villageRes.json():Promise.resolve({records:[]}),
   registryRes.ok?registryRes.json():Promise.resolve({records:[]})
  ]);
  const published=Array.isArray(destData.records)?destData.records:[];
  for(const record of published){
   const id=String(record.id||'');if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)||!record.name)continue;
   const existing=cities.find(c=>c.id===id);
   const next={id,name:record.name,type:record.kind||'Destination',intro:record.description||'',history:'',highlights:[],beaches:[],food:'',locality:record.locality||'',district:record.district||'',source_url:record.source_url||'',bg:fallback('#477b78','#b8d8ca'),cms:true};
   if(existing)Object.assign(existing,{name:next.name,type:next.type,intro:next.intro,locality:next.locality,district:next.district,source_url:next.source_url,cms:true});else cities.push(next);
   const pin=Array.from(document.querySelectorAll('.cyprus-map [data-city]')).find(el=>el.dataset.city===id);
   if(pin){pin.textContent=record.name;pin.setAttribute('aria-label',`Open ${record.name} destination guide`)}
  }
  renderCities();
  // The curated registry is the reliable baseline; reviewed CMS records override it when published.
  const baseVillages=(Array.isArray(registryData.records)?registryData.records:[]).filter(r=>r.category==='village');
  const villageById=new Map(baseVillages.map(r=>[String(r.id),r]));
  for(const record of (Array.isArray(villageData.records)?villageData.records:[])){
   const id=String(record.id||'');if(!id)continue;
   const previous=villageById.get(id)||{};
   villageById.set(id,{...previous,...record,english:previous.english||record.english,translations:{...(previous.translations||{}),...(record.translations||{})}});
  }
  renderVillages([...villageById.values()]);
 }catch(error){
  // If the CMS is unavailable, the curated registry still supplies the village directory.
  try{
   const res=await fetch('/data-registry.json',{headers:{Accept:'application/json'}});
   if(res.ok){const data=await res.json();renderVillages((data.records||[]).filter(r=>r.category==='village'))}
  }catch(fallbackError){/* Keep the page usable when both feeds are unavailable. */}
 }
}
function closeCity(){const panel=document.querySelector('#destination');panel.hidden=true;panel.dataset.viewType='';document.body.style.overflow='';const districtModal=document.getElementById('hiddenGemDistrictModal');if(districtModal)districtModal.hidden=true;const hero=document.querySelector('.hero');hero?.classList.remove('search-active','search-open');const results=document.querySelector('#searchResults');if(results){results.hidden=true;results.innerHTML='';}document.querySelector('.header-search')?.setAttribute('aria-expanded','false');}
// Keep the primary navigation complete in every language offered by the homepage.
Object.assign(i18n.el,{navCities:'Προορισμοί',navExperiences:'Εμπειρίες'});
Object.assign(i18n.es,{navBusinessDirectory:'Directorio de empresas',navAttractions:'Lugares de interés',navBeaches:'Playas',navExperiences:'Experiencias e información'});
Object.assign(i18n.it,{navBusinessDirectory:'Elenco attività',navAttractions:'Attrazioni',navBeaches:'Spiagge',navExperiences:'Esperienze e informazioni'});
Object.assign(i18n.zh,{navBusinessDirectory:'商家目录',navAttractions:'景点',navBeaches:'海滩',navExperiences:'体验与信息'});
Object.assign(i18n.ja,{navBusinessDirectory:'ビジネス一覧',navAttractions:'観光名所',navBeaches:'ビーチ',navExperiences:'体験・情報'});
Object.assign(i18n.ar,{navBusinessDirectory:'دليل الأعمال',navAttractions:'المعالم السياحية',navBeaches:'الشواطئ',navExperiences:'التجارب والمعلومات'});
Object.assign(i18n.tr,{navBusinessDirectory:'İşletme Rehberi',navAttractions:'Gezilecek Yerler',navBeaches:'Plajlar',navExperiences:'Deneyimler ve Bilgiler'});
Object.assign(i18n.de,{navBusinessDirectory:'Branchenverzeichnis',navAttractions:'Sehenswürdigkeiten',navBeaches:'Strände',navExperiences:'Erlebnisse & Informationen'});
Object.assign(i18n.fr,{navBusinessDirectory:'Annuaire des entreprises',navAttractions:'Sites à visiter',navBeaches:'Plages',navExperiences:'Expériences et informations'});
Object.assign(i18n.fr,{touristInformationOffice:'Office de tourisme',cityDirectoryTitle:'Explorer les lieux et les services locaux',cityDirectoryIntro:'Découvrez les attractions, les plages et les services utiles de la région.',cityDirectoryDisclaimer:'Les annonces proviennent du registre de contenu ou de partenaires publiés. Vérifiez directement les horaires, la disponibilité et le fonctionnement avant votre visite.',partnerLanguageNote:'Les informations fournies par les partenaires peuvent apparaître dans la langue communiquée par l’établissement lorsqu’aucune version française n’est disponible.',visitorInformation:'INFORMATIONS AUX VISITEURS',discoverCity:'DÉCOUVRIR LA VILLE',cityCategories:'Catégories de la ville'});
Object.assign(i18n.pt,{navBusinessDirectory:'Diretório de empresas',navAttractions:'Atrações',navBeaches:'Praias',navExperiences:'Experiências e informações'});
Object.assign(i18n.hi,{navBusinessDirectory:'व्यवसाय निर्देशिका',navAttractions:'दर्शनीय स्थल',navBeaches:'समुद्र तट',navExperiences:'अनुभव और जानकारी'});
Object.assign(i18n.fi,{navBusinessDirectory:'Yrityshakemisto',navAttractions:'Nähtävyydet',navBeaches:'Rannat',navExperiences:'Kokemukset ja tiedot'});
Object.assign(i18n.sv,{navBusinessDirectory:'Företagskatalog',navAttractions:'Sevärdheter',navBeaches:'Stränder',navExperiences:'Upplevelser och information'});
Object.assign(i18n.da,{navBusinessDirectory:'Virksomhedskatalog',navAttractions:'Seværdigheder',navBeaches:'Strande',navExperiences:'Oplevelser og information'});
Object.assign(i18n.pl,{navBusinessDirectory:'Katalog firm',navAttractions:'Atrakcje',navBeaches:'Plaże',navExperiences:'Atrakcje i informacje'});
Object.assign(i18n.ro,{navBusinessDirectory:'Director de afaceri',navAttractions:'Atracții',navBeaches:'Plaje',navExperiences:'Experiențe și informații'});
Object.assign(i18n.bg,{navBusinessDirectory:'Бизнес каталог',navAttractions:'Забележителности',navBeaches:'Плажове',navExperiences:'Преживявания и информация'});
Object.assign(i18n.fil,{navBusinessDirectory:'Direktoryo ng Negosyo',navAttractions:'Mga Atraksyon',navBeaches:'Mga Dalampasigan',navExperiences:'Mga Karanasan at Impormasyon'});

Object.assign(i18n.en,{navPartner:'Become a partner',navCityAreas:'Cities & areas',navTraditionalVillages:'Traditional villages',navCyprusMap:'Cyprus map',navAttractions:'Attractions',navBeaches:'Beaches',navActivities:'Activities',navAccommodation:'Accommodation',navRestaurants:'Restaurants',navMap:'Map',heroSubtitle:'Beaches · Culture · Nature · Food · Experiences',featureNature:'Nature & Mountains',featureCulture:'Culture',experienceShowcaseTitle:'Experience Cyprus your way',featureFood:'Food & Flavours',touristInformationOffice:'Tourist Information Office',cityCategories:'City categories'});
Object.assign(i18n.el,{partnerLanguageNote:'Ορισμένες πληροφορίες που υποβάλλουν οι συνεργάτες μπορεί να εμφανίζονται στην αρχική γλώσσα τους, εάν δεν έχει προστεθεί αγγλική έκδοση.',navPartner:'Γίνε συνεργάτης',navCityAreas:'Πόλεις & περιοχές',navTraditionalVillages:'Παραδοσιακά χωριά',navCyprusMap:'Χάρτης Κύπρου',navAttractions:'Αξιοθέατα',navBeaches:'Παραλίες',navActivities:'Δραστηριότητες',navAccommodation:'Διαμονή',navRestaurants:'Εστιατόρια',navMap:'Χάρτης',heroSubtitle:'Παραλίες · Πολιτισμός · Φύση · Γεύσεις · Εμπειρίες',featureNature:'Φύση & Βουνά',featureCulture:'Πολιτισμός',experienceShowcaseTitle:'Ζήσε την Κύπρο με τον δικό σου τρόπο',featureFood:'Γεύσεις',touristInformationOffice:'Γραφείο Τουριστικών Πληροφοριών',cityCategories:'Κατηγορίες πόλης'});
function translate(lang){const base=i18n.en, t={...base,...(i18n[lang]||{})};document.documentElement.lang=lang;document.body.dir=lang==='ar'?'rtl':'ltr';try{localStorage.setItem('belovedCyprusLanguage',lang)}catch(e){}document.querySelectorAll('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;if(t[k])el.textContent=t[k]});document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{const k=el.dataset.i18nPlaceholder;if(t[k])el.placeholder=t[k]});
 const cityLabels=lang==='el'?{nicosia:'Λευκωσία',limassol:'Λεμεσός',larnaca:'Λάρνακα',paphos:'Πάφος','ayia-napa':'Αγία Νάπα',paralimni:'Παραλίμνι',protaras:'Πρωταράς',troodos:'Τρόοδος'}:{nicosia:'Nicosia',limassol:'Limassol',larnaca:'Larnaca',paphos:'Paphos','ayia-napa':'Ayia Napa',paralimni:'Paralimni',protaras:'Protaras',troodos:'Troodos'};
 ['consularCity','emergencyCity'].forEach(id=>{const select=document.getElementById(id);if(select)[...select.options].forEach(option=>{if(cityLabels[option.value])option.textContent=cityLabels[option.value]})});
  document.dispatchEvent(new CustomEvent('beloved:languagechange',{detail:{language:lang}}));
}
function normalizeSearchText(value){return String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();}
function searchCategoryLabel(record,lang){
 const raw=String(record.category||record.listing_type||record.kind||'').toLowerCase();
 const labels={en:{accommodation:'Accommodation',restaurant:'Restaurant',cafe:'Cafe & brunch',nightlife:'Nightlife',beach:'Beach',attraction:'Attraction',experience:'Experience',village:'Village',shop:'Shop',tourist_information_office:'Tourist information',consulate:'Consulate',embassy:'Embassy'},el:{accommodation:'Κατάλυμα',restaurant:'Εστιατόριο',cafe:'Καφέ & brunch',nightlife:'Νυχτερινή ζωή',beach:'Παραλία',attraction:'Αξιοθέατο',experience:'Εμπειρία',village:'Χωριό',shop:'Κατάστημα',tourist_information_office:'Τουριστικές πληροφορίες',consulate:'Προξενείο',embassy:'Πρεσβεία'}};
 const d=labels[lang]||labels.en;
 if(raw.includes('hotel')||raw.includes('accommodation')||raw.includes('lodging'))return d.accommodation;
 if(raw.includes('restaurant'))return d.restaurant;if(raw.includes('cafe')||raw.includes('coffee'))return d.cafe;
 if(raw.includes('nightlife')||raw.includes('bar')||raw.includes('club'))return d.nightlife;
 if(raw.includes('beach'))return d.beach;if(raw.includes('attraction')||raw.includes('archaeological')||raw.includes('museum'))return d.attraction;
 if(raw.includes('experience')||raw.includes('activity'))return d.experience;if(raw.includes('village'))return d.village;
 if(raw.includes('shop')||raw.includes('store'))return d.shop;if(raw.includes('tourist_information'))return d.tourist_information_office;
 if(raw.includes('consul'))return d.consulate;if(raw.includes('embass'))return d.embassy;
 return raw?raw.replace(/_/g,' '):(lang==='el'?'Καταχώριση':'Listing');
}
function searchEditDistance(a,b){
 if(a===b)return 0;if(Math.abs(a.length-b.length)>1)return 2;
 let i=0,j=0,edits=0;
 while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue;}if(++edits>1)return 2;if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++;}}
 if(i<a.length||j<b.length)edits++;return edits;
}
function searchNameScore(query,name){
 const q=normalizeSearchText(query),n=normalizeSearchText(name);if(!q||!n)return 0;
 if(n===q)return 100;if(n.startsWith(q))return 85;if(n.includes(q))return 75;
 const qt=q.split(' ').filter(Boolean),nt=n.split(' ').filter(Boolean);let score=0;
 for(const token of qt){let best=0;for(const candidate of nt){
  if(candidate===token)best=4;else if(candidate.startsWith(token)||token.startsWith(candidate))best=Math.max(best,3);
  else if(token.length>=4&&candidate.length>=4&&searchEditDistance(token,candidate)===1)best=Math.max(best,2);
 }if(!best)return 0;score+=best;}return score;
}
function detectarCategoriaBusca(query){
 const q=normalizeSearchText(query);
 const groups=[
 ['zoo',['zoo','zoos','animal park','animal parks','farm park','farm parks','wildlife park','ζωολογικος κηπος','ζωολογικοι κηποι']],
 ['waterpark',['water park','water parks','waterpark','waterparks','υδροπαρκο','υδροπαρκα']],
 ['hotel',['hotel','hotels','ξενοδοχειο','ξενοδοχεια']],
 ['accommodation',['accommodation','accommodations','lodging','guesthouse','guest houses','καταλυματα','διαμονη']],
 ['restaurant',['restaurant','restaurants','εστιατοριο','εστιατορια']],
 ['cafe',['cafe','cafes','coffee shop','coffee shops','καφε','καφετερια']],
 ['nightlife',['nightlife','bar','bars','club','clubs','μπαρ','νυχτερινη ζωη']],
 ['beach',['beach','beaches','παραλια','παραλιες']],
 ['attraction',['attraction','attractions','sightseeing','αξιοθεατο','αξιοθεατα']]
 ];
 for(const group of groups){for(const term of group[1]){const t=normalizeSearchText(term);if(q===t||q.startsWith(t+' ')||q.endsWith(' '+t)||q.includes(' '+t+' ')){let location=q.replace(t,' ').split(' ').filter(word=>!['park','parks','in','near','at','the','of','στη','στην','στο','σε'].includes(word)).join(' ').trim();return {type:group[0],location};}}}
 return null;
}
function matchesSearchCategory(record,type){
 // Match the listing taxonomy and searchable labels in every supported language.
 const localized=Object.values(record.translations||{}).flatMap(t=>t&&typeof t==='object'?Object.values(t):[]);
 const english=record.english&&typeof record.english==='object'?Object.values(record.english):[];
 const keywords=Array.isArray(record.keywords)?record.keywords:[];
 const tags=Array.isArray(record.tags)?record.tags:[];
 const rawCategory=normalizeSearchText([record.category,record.listing_type,record.classification,record.type,record.subcategory,record.kind].filter(Boolean).join(' '));
 const text=normalizeSearchText([
  record.name,record.title,record.english?.name,record.english?.title,
  ...localized,...english,...keywords,...tags,
  record.description,record.short_description,record.coverage_scope
 ].filter(Boolean).join(' '));
 const categoryWords={
  zoo:['zoo','zoos','zoological','zoological park','animal park','animal parks','animal','animals','camel park','farm park','wildlife park','wildlife','ζωολογ','ζωα','καμηλ','παρκο ζωων'],
  waterpark:['water park','water parks','waterpark','waterparks','watermania','waterworld','aphrodite waterpark','υδροπαρκ'],
  accommodation:['hotel','hotels','hotel resort','resort hotel','accommodation','accommodations','lodging','guesthouse','guest house','apartment','villa','ξενοδοχ','καταλυμ','διαμον'],
  restaurant:['restaurant','restaurants','taverna','tavern','eatery','εστιατορ','ταβερν'],
  cafe:['cafe','cafes','coffee','coffee shop','brunch','καφε'],
  nightlife:['nightlife','bar','bars','club','clubs','lounge','pub','μπαρ','νυχτεριν'],
  beach:['beach','beaches','shore','coast','παραλι'],
  attraction:['attraction','attractions','sight','sights','museum','archaeolog','monument','landmark','αξιοθεατ','μουσει','αρχαιολογ']
 };
 const words=categoryWords[type]||[];
 const categoryMatch=words.some(word=>text.includes(normalizeSearchText(word)));
 if(type==='hotel'){
  const hotelFields=normalizeSearchText([
   record.name,record.title,record.english?.name,record.english?.title,
   record.classification,record.property_type,record.kind,
   ...localized
  ].filter(Boolean).join(' '));
  return /\\bhotel\\b|\\bhotels\\b|\\bresort\\b|ξενοδοχ/.test(hotelFields);
 }
 const taxonomyMatch=type==='accommodation'
  ? /accommodation|hotel|lodging|stay|διαμον|καταλυμ|ξενοδοχ/.test(rawCategory)
  : type==='zoo'
   ? /zoo|animal|wildlife|family|experience|attraction/.test(rawCategory)&&categoryMatch
   : rawCategory.includes(normalizeSearchText(type));
 return categoryMatch||taxonomyMatch;
}
function matchesSearchArea(record,area){
 if(!area)return true;
 const q=normalizeSearchText(area);
 const cityEntries=cities.flatMap(city=>[city.name,cityEnglishNames[city.id]||'',...cityAliases(city.id)].map(normalizeSearchText).filter(Boolean));
 const target=cityEntries.find(name=>name===q||q===name||q.includes(name)||name.includes(q));
 if(!target)return false;
 const areaText=normalizeSearchText([
  record.locality,record.area,record.district,record.address,record.coverage_scope,
  record.english?.locality,record.english?.district,record.english?.address,record.english?.coverage_scope,
  record.translations?.el?.locality,record.translations?.el?.district,record.translations?.el?.area,
  ...Object.values(record.translations||{}).flatMap(t=>t&&typeof t==='object'?[t.locality,t.district,t.area,t.address,t.coverage_scope]:[])
 ].filter(Boolean).join(' '));
 return areaText.includes(target);
}
function searchableRecordText(record){
 const values=[];const seen=new Set();
 function walk(value,depth){
  if(value==null||depth>4)return;
  if(typeof value==='string'||typeof value==='number'){const text=String(value).trim();if(text.length>1&&text.length<1200&&!/^https?:\/\//i.test(text))values.push(text);return;}
  if(Array.isArray(value)){value.slice(0,100).forEach(item=>walk(item,depth+1));return;}
  if(typeof value==='object'){if(seen.has(value))return;seen.add(value);Object.entries(value).forEach(([key,item])=>{if(/url|image|photo|source|license|credit|id|slug|coordinates|latitude|longitude/i.test(key))return;walk(item,depth+1);});}
 }
 walk(record,0);return normalizeSearchText(values.join(' '));
}
function doSearch(queryOverride){
 const input=document.querySelector('#searchInput'),q=String(queryOverride??input?.value??'').trim();
 const host=document.getElementById('searchResults'),hero=document.querySelector('.hero'),cards=[...document.querySelectorAll('.city-card')];
 if(!q){if(host){host.hidden=true;host.innerHTML='';}hero?.classList.remove('search-open');cards.forEach(card=>card.classList.remove('hidden-search'));return;}
 const query=normalizeSearchText(q);if(!query)return;
 const lang=document.documentElement.lang||'en',isGreek=lang==='el';
 const intent=detectarCategoriaBusca(q);
 const cityMatches=cities.filter(c=>[c.name,cityEnglishNames[c.id]||'',...cityAliases(c.id)].map(normalizeSearchText).some(name=>name===query||name.startsWith(query)));
 const allRecords=[...(belovedRegistryRecords||[]),...(belovedPartnerListings||[]),...(window.ESPERAR_CURATED_ACCOMMODATION||[])],seen=new Set();
 const matches=allRecords.map(r=>{
  const id=String(r.id||r.listing_id||''),key=id||normalizeSearchText([r.name,r.title,r.address].join('|'));if(seen.has(key))return null;seen.add(key);
  const primary=[r.name,r.title,r.english?.name,...Object.values(r.translations||{}).map(t=>t?.name||t?.title)].filter(Boolean);
  const fullText=searchableRecordText(r);
  const nameScore=Math.max(0,...primary.map(name=>searchNameScore(q,name)));
  const tokens=query.split(' ').filter(Boolean);
  const phraseScore=fullText.includes(query)?72:0;
  const tokenScore=tokens.length&&tokens.every(token=>fullText.includes(token))?46:0;
  const fuzzyTokenScore=tokens.length&&tokens.every(token=>fullText.split(' ').some(word=>word.startsWith(token)||token.length>=4&&word.length>=4&&searchEditDistance(token,word)===1))?28:0;
  if(intent){
   const categoryMatch=matchesSearchCategory(r,intent.type);
   if(!categoryMatch)return null;
   if(intent.location&&!matchesSearchArea(r,intent.location))return null;
   return {record:r,score:180+nameScore+phraseScore+tokenScore};
  }
  const score=Math.max(nameScore,phraseScore,tokenScore,fuzzyTokenScore);
  return score>0?{record:r,score}:null;
 }).filter(Boolean).sort((a,b)=>b.score-a.score);
 cards.forEach(card=>card.classList.toggle('hidden-search',cityMatches.length>0&&!cityMatches.some(c=>c.id===card.dataset.city)));
 if(!cityMatches.length)cards.forEach(card=>card.classList.add('hidden-search'));
 const recordItems=matches.map(({record:r})=>{
  const name=r.name||r.title||r.english?.name||'Place',place=[r.locality||r.area,r.district].filter(Boolean).join(', ');
  const category=searchCategoryLabel(r,lang),mapQuery=[name,r.address,place,'Cyprus'].filter(Boolean).join(', ');
  const url=String(r.website||r.website_url||r.url||''),hasUrl=url.startsWith('https://')||url.startsWith('http://');
  const action=hasUrl?url:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(mapQuery);
  const actionLabel=hasUrl?(isGreek?'Ιστότοπος ↗':'Website ↗'):'Google Maps ↗';
  return '<a class="search-result-item" href="'+escapeHTML(action)+'" target="_blank" rel="noopener noreferrer"><strong>'+escapeHTML(name)+'</strong><span>'+escapeHTML([category,place].filter(Boolean).join(' · '))+'</span><b>'+actionLabel+'</b></a>';
 }).join('');
 const cityItems=cityMatches.map(c=>'<button type="button" class="search-result-item search-city-result" data-search-city="'+escapeHTML(c.id)+'"><strong>'+escapeHTML(cityText(c,'name'))+'</strong><span>'+escapeHTML(c.type||'Destination')+'</span><b>'+(isGreek?'Άνοιγμα οδηγού':'Open guide')+' ↗</b></button>').join('');
 if(host){const title=isGreek?'Αποτελέσματα αναζήτησης':'Search results',mapLabel=isGreek?'Αναζήτηση στο Google Maps':'Search on Google Maps';const results=recordItems+cityItems;const google='<a class="search-result-map" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q+' Cyprus')+'" target="_blank" rel="noopener noreferrer">'+mapLabel+' ↗</a>';host.innerHTML='<div class="search-results-heading">'+title+' <button type="button" id="closeSearchResults" aria-label="Close search results">×</button></div>'+(results||'<p class="search-no-local">'+(isGreek?'Δεν βρέθηκε σχετική καταχώριση στον οδηγό.':'No relevant listing was found in the guide.')+'</p>')+google;host.hidden=false;hero?.classList.add('search-open');host.querySelectorAll('[data-search-city]').forEach(button=>button.addEventListener('click',()=>{openCity(button.dataset.searchCity);host.hidden=true;hero?.classList.remove('search-open','search-active');document.querySelector('.header-search')?.setAttribute('aria-expanded','false');}));host.querySelectorAll('a.search-result-item,a.search-result-map').forEach(link=>link.addEventListener('click',()=>{host.hidden=true;hero?.classList.remove('search-open','search-active');document.querySelector('.header-search')?.setAttribute('aria-expanded','false');}));host.querySelector('#closeSearchResults')?.addEventListener('click',()=>{host.hidden=true;hero?.classList.remove('search-open','search-active');document.querySelector('.header-search')?.setAttribute('aria-expanded','false');cards.forEach(card=>card.classList.remove('hidden-search'));});host.scrollIntoView({behavior:'smooth',block:'nearest'});}
}
function runSearchWhenReady(){
 const input=document.getElementById('searchInput');
 const query=String(input?.value||'').trim();
 if(!query){doSearch('');return;}
 // Search immediately, then refresh when the local directory has finished loading.
 // Keep the submitted query separately so the visible input can be cleared.
 if(input)input.dataset.searchQuery=query;
 doSearch(query);
 if(input)input.value='';
 const pending=belovedDirectoryReady;
 if(pending&&typeof pending.then==='function'){
  pending.then(()=>{
   // Ignore stale completions if a newer search was submitted.
   if(input?.dataset.searchQuery===query)doSearch(query);
  }).catch(error=>console.warn('Search directory load failed',error));
 }
}
renderCities();const languageSelect=document.querySelector('#lang');let initialLanguage='en';try{initialLanguage=localStorage.getItem('belovedCyprusLanguage')||'en'}catch(e){}if(languageSelect){languageSelect.value=i18n[initialLanguage]?initialLanguage:'en'}translate(languageSelect?.value||'en');loadHomepageCMS();belovedDirectoryReady=loadBelovedCityDirectory();
document.querySelector('#closeDestination').onclick=closeCity;document.querySelector('#backToDistrict').onclick=()=>{const panel=document.querySelector('#destination');const view=panel.dataset.viewType;if(view==='village'){panel.hidden=true;panel.dataset.viewType='';const modal=document.getElementById('hiddenGemDistrictModal');if(modal){modal.hidden=false;document.body.style.overflow='hidden';}else{document.body.style.overflow='';}return;}if(view==='city'){panel.hidden=true;panel.dataset.viewType='';document.body.style.overflow='';document.querySelector('#cities')?.scrollIntoView({behavior:'smooth',block:'start'});}};document.querySelector('#lang').onchange=e=>{translate(e.target.value);loadHomepageCMS();loadBelovedCityDirectory();const panel=document.querySelector('#destination');if(panel&&!panel.hidden&&panel.dataset.cityId)openCity(panel.dataset.cityId)};document.querySelector('#searchBtn').onclick=runSearchWhenReady;document.querySelector('#searchInput').addEventListener('keydown',e=>{if(e.key==='Enter')runSearchWhenReady()});document.querySelectorAll('.quick-pills [data-target]').forEach(b=>b.onclick=()=>openCity(b.dataset.target));const menuButton=document.querySelector('.menu-btn');
const mainNav=document.querySelector('.site-header .nav');
menuButton?.addEventListener('click',event=>{
 event.preventDefault();
 event.stopPropagation();
 if(!mainNav)return;
 const opened=!mainNav.classList.contains('open');
 mainNav.classList.toggle('open',opened);
 menuButton.setAttribute('aria-expanded',String(opened));
 menuButton.setAttribute('aria-label',opened?'Close menu':'Open menu');
});
const headerSearch=document.querySelector('.header-search');
headerSearch?.addEventListener('click',event=>{
 event.preventDefault();
 event.stopPropagation();
 const hero=document.querySelector('.hero');
 const input=document.querySelector('#searchInput');
 if(!hero||!input)return;
 const active=hero.classList.contains('search-active');
 if(active&&input.value.trim()){
   runSearchWhenReady();
   headerSearch.setAttribute('aria-expanded','true');
   return;
 }
 hero.classList.add('search-active');
 headerSearch.setAttribute('aria-expanded','true');
 input.focus({preventScroll:true});
});
document.querySelectorAll('.nav a').forEach(a=>a.onclick=()=>{document.querySelector('.nav').classList.remove('open');document.querySelector('.menu-btn')?.setAttribute('aria-expanded','false')});



// City-aware consular directory. Details transcribed from official mission sources.
const consularMissions = [
  {country:'Armenia',city:'nicosia',kind:'Embassy',address:'6 Akadimou Str., 2412 Engomi, Nicosia',phone:'+35722321585',email:'armcyprusembassy@mfa.am',website:'https://cyprus.mfa.am/en',source:'mfa'},
  {country:'Australia',city:'nicosia',kind:'High Commission',address:'27 Pindarou Str., Block A, Level 7, Alpha Business Centre, 1060 Nicosia',phone:'+35722697555',email:'nicosia.ahc@dfat.gov.au',website:'https://cyprus.embassy.gov.au',source:'mfa'},
  {country:'Austria',city:'nicosia',kind:'Embassy',address:'34 Dimosthenous Severi Ave., Floor 1, Office 101, 1080 Nicosia',phone:'+35722410151',email:'nicosia-ob@bmeia.gv.at',website:'https://www.bmeia.gv.at/nikosia',source:'mfa'},
  {country:'China',city:'nicosia',kind:'Embassy / Consular Office',address:'30 Archimidous Str., 2411 Engomi, Nicosia',phone:'+35722352184',emergency:'+35799561148',email:'nicosia@csm.mfa.gov.cn',website:'http://cy.china-embassy.cn/eng/',source:'mfa'},
  {country:'France',city:'nicosia',kind:'Embassy',address:'14–16 Saktouri Street, Floor 2, Agioi Omologites, 1080 Nicosia',phone:'+35722585300',emergency:'+35799678107',email:'contact.nicosie-amba@diplomatie.gouv.fr',website:'https://cy.diplomatie.gouv.fr/fr',source:'mfa'},
  {country:'Germany',city:'nicosia',kind:'Embassy',address:'10 Nikitaras Str., 1080 Nicosia',phone:'+35722790000',email:'info@nikosia.diplo.de',website:'https://www.nikosia.diplo.de',source:'mfa'},
  {country:'Greece',city:'nicosia',kind:'Embassy / Consular Office',address:'8–10 Vyronos Ave., 1096 Nicosia',phone:'+35722445111',consular:'+35722445050',emergency:'+35797700529',email:'gremb.nic@mfa.gr',website:'https://www.mfa.gr/cyprus/en/',source:'greece'},
  {country:'Italy',city:'nicosia',kind:'Embassy / Consular Section',address:'11, 25th March Street, 2408 Engomi, Nicosia',phone:'+35722357635',emergency:'+35799611910',email:'ambnico.mail@esteri.it',website:'https://ambnicosia.esteri.it',source:'mfa'},
  {country:'Palestine',city:'nicosia',kind:'Embassy',address:'19 Theodosi Pieridi, 2411 Engomi, Nicosia',phone:'+35722770809',emergency:'+35796606604',email:'palstate.emb@cytanet.com.cy',website:'https://www.facebook.com/PalestinianEmbassyinCyprus/',source:'mfa'},
  {country:'Sweden',city:'nicosia',kind:'Embassy',address:'9 Arch. Makarios III Ave., Severis Building, Floor 2, 1065 Nicosia',phone:'+35722458088',email:'ambassaden.nicosia@gov.se',website:'https://www.swedenabroad.se/nicosia',source:'mfa'},
  {country:'Switzerland',city:'nicosia',kind:'Embassy',address:'Prodromou / 2 Dimitrakopoulou Str., Floor 2, 1090 Nicosia',phone:'+35722466800',email:'nicosia@eda.admin.ch',website:'https://www.eda.admin.ch/nicosia',source:'mfa'},
  {country:'Ukraine',city:'nicosia',kind:'Embassy / Consular Section',address:'10 Andrea Miaouli Str., Engomi, 2415 Nicosia',phone:'+35722464380',consular:'+35722464383',emergency:'+35794595951',email:'emb_cy@mfa.gov.ua',website:'https://www.cyprus.mfa.gov.ua/en',source:'mfa'},
  {country:'United States',city:'nicosia',kind:'Embassy / American Citizen Services',address:'Metochiou & Ploutarchou Street, 2407 Engomi, Nicosia',phone:'+35722393939',emergency:'+35722393939 (press 0 after the message)',email:'infonicosia@state.gov',website:'https://cy.usembassy.gov/',source:'state.gov'},
  {country:'United Arab Emirates',city:'nicosia',kind:'Embassy',address:'39–41 Evagorou Ave., 1066 Nicosia',phone:'+35722375777',email:'nicosiaemb.amo@mofa.gov.ae',source:'mfa'},
  {country:'United Kingdom',city:'nicosia',kind:'High Commission / Consular Section',address:'Alexander Pallis Street, PO Box 21978, Nicosia 1587',phone:'+35722861100',website:'https://www.gov.uk/world/organisations/british-high-commission-nicosia',source:'uk'},
  {country:'Belgium',city:'limassol',kind:'Honorary Consulate',address:'21 Arch. Kyprianos Str., 3036 Limassol',phone:'+35725341861',emergency:'+35799449151',email:'belgianconsulate.limassol@lanitis.com',jurisdiction:'Limassol',source:'mfa'},
  {country:'Georgia',city:'limassol',kind:'Honorary Consulate',address:'6 Karaiskakis Str., 3032 Limassol',phone:'+35799486805',email:'Georgia.h.consult@gmail.com',jurisdiction:'Limassol only',source:'mfa'},
  {country:'Germany',city:'limassol',kind:'Honorary Consulate',address:'21 Archbishop Kyprianou Str., 3036 Limassol',phone:'+35799440120',email:'elanitis@lanitis.com',jurisdiction:'Limassol and Paphos',source:'mfa'},
  {country:'Italy',city:'larnaca',kind:'Honorary Consulate',address:'9 Stasinou, Pavlimpeis House, 6023 Larnaca',phone:'+35724843434',email:'larnaca.onorario@esteri.it',jurisdiction:'Larnaca',source:'mfa'},
  {country:'Italy',city:'limassol',kind:'Honorary Consulate',address:'43 Grigori Afxentiou, Mesa Geitonia, Hadjiconstantas Building, Ground Floor, 3600 Limassol',phone:'+35725362045',email:'antonela@logosnet.cy',jurisdiction:'Limassol and Paphos',source:'mfa'},
  {country:'Malta',city:'limassol',kind:'Honorary Consulate General',address:'101A Spyros Araouzou Str., 3601 Limassol',phone:'+35725359852',emergency:'+35799638335',email:'maltaconsul.limassol@gov.mt',jurisdiction:'Limassol',source:'mfa'},
  {country:'Netherlands',city:'limassol',kind:'Honorary Consulate',address:'21 Arch. Kyprianou Str., Floor 1, 3603 Limassol',phone:'+35725820840',email:'netherlandsconsulate.limassol@lanitis.com',jurisdiction:'Limassol and Paphos',source:'mfa'},
  {country:'Portugal',city:'larnaca',kind:'Honorary Consulate',address:'16 Artemidos Ave., 6030 Larnaca',phone:'+35799314970',email:'p.dimitriou@outlook.com',jurisdiction:'Larnaca',source:'mfa'},
  {country:'Portugal',city:'limassol',kind:'Honorary Consulate',address:'14 Sfaktirias Str., 3120 Limassol',phone:'+35799308095',email:'mmnicolatos@gmail.com',jurisdiction:'Limassol and Paphos',source:'mfa'},
  {country:'Romania',city:'limassol',kind:'Honorary Consulate',address:'Lophitis Business Center, corner of 28th October and Emiliou Chourmouzidou Str., 3035 Limassol',phone:'+35725591515',email:'limassol@bakertilly.com.cy',jurisdiction:'Limassol and Paphos',source:'mfa'}
];
const consularCityLabels={nicosia:'Nicosia',limassol:'Limassol',larnaca:'Larnaca',paphos:'Paphos', 'ayia-napa':'Ayia Napa',paralimni:'Paralimni',protaras:'Protaras',troodos:'Troodos'};
function renderConsularDirectory(){
 const city=document.getElementById('consularCity')?.value||'nicosia';
 const query=(document.getElementById('consularSearch')?.value||'').trim().toLowerCase();
 const localCity=['ayia-napa','paralimni','protaras'].includes(city)?'larnaca':city==='troodos'?'nicosia':city;
 let list=consularMissions.filter(m=>m.city===localCity);
 if(city==='paphos') list=consularMissions.filter(m=>m.jurisdiction?.toLowerCase().includes('paphos'));
 if(['ayia-napa','paralimni','protaras'].includes(city)) list=list.concat(consularMissions.filter(m=>m.city==='nicosia'&&['Greece','United Kingdom','Germany','France'].includes(m.country)));
 if(city==='troodos') list=list.filter(m=>['Greece','United Kingdom','Germany','France','Italy','Switzerland'].includes(m.country));
 if(query)list=list.filter(m=>(m.country+' '+m.kind+' '+m.address+' '+(m.jurisdiction||'')).toLowerCase().includes(query));
 const host=document.getElementById('consularResults'); if(!host)return;
 const notice=document.getElementById('consularCityNotice');
 if(notice){notice.textContent=city==='ayia-napa'?'Ayia Napa: no resident embassies are listed in the resort. Showing consular contacts in Larnaca and selected embassies in Nicosia.':city==='paralimni'?'Paralimni: no resident embassies are listed in the area. Showing consular contacts in Larnaca and selected embassies in Nicosia. Paralimni is close to Ayia Napa and Protaras.':city==='protaras'?'Protaras: no resident embassies are listed in the resort. Showing consular contacts in Larnaca and selected embassies in Nicosia. Paralimni is the nearby town.':city==='troodos'?'Troodos: no resident embassies are listed in the mountain region. Showing selected embassies in Nicosia.':city==='paphos'?'Paphos: showing honorary consulates based in Limassol whose official consular jurisdiction includes Paphos. Confirm the service area before travelling.':city==='nicosia'?'Most resident foreign embassies and high commissions in Cyprus are located in Nicosia.':'Showing missions with an office in this city.';}
 if(!list.length){host.innerHTML='<div class="consular-empty">No matching mission is listed for this city. Check the official diplomatic list or contact your country’s foreign ministry for assistance.</div>';return;}
 host.innerHTML=list.map(m=>{
  const map='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(m.country+' '+m.address+', Cyprus');
  const phone=m.phone?`<p><b>Phone:</b> <a href="tel:${m.phone.replace(/[^+0-9]/g,'')}">${m.phone}</a></p>`:'';
  const emergency=m.emergency?`<p><b>Emergency:</b> <a href="tel:${m.emergency.replace(/[^+0-9]/g,'')}">${m.emergency}</a></p>`:'';
  const consular=m.consular?`<p><b>Consular office:</b> ${m.consular}</p>`:'';
  const email=m.email?`<p><b>Email:</b> <a href="mailto:${m.email}">${m.email}</a></p>`:'';
  const website=m.website?`<a href="${m.website}" target="_blank" rel="noopener">Official website ↗</a>`:'';
  const jurisdiction=m.jurisdiction?`<p><b>Jurisdiction:</b> ${m.jurisdiction}</p>`:'';
  return `<article class="consular-card"><span class="mission-type">${m.kind}</span><h3>${m.country}</h3><p>${m.address}</p>${phone}${consular}${emergency}${email}${jurisdiction}<div class="mission-actions"><a href="${map}" target="_blank" rel="noopener" >Google Maps ↗</a>${website}</div></article>`;
 }).join('');
}
const consularOpenButton=document.getElementById('consularOpen');
const consularContent=document.getElementById('consularContent');
consularOpenButton?.addEventListener('click',()=>{
 const isOpen=consularOpenButton.getAttribute('aria-expanded')==='true';
 consularOpenButton.setAttribute('aria-expanded',String(!isOpen));
 if(consularContent)consularContent.hidden=isOpen;
 if(!isOpen)consularContent?.scrollIntoView({behavior:'smooth',block:'start'});
});
document.getElementById('consularCity')?.addEventListener('change',renderConsularDirectory);
document.getElementById('consularSearch')?.addEventListener('input',renderConsularDirectory);
renderConsularDirectory();

// Emergency services and SHSO public A&E directory. Phone/address details sourced from SHSO.
const emergencyHospitals={
 nicosia:{name:'Nicosia General Hospital — A&E',address:'Old Nicosia–Limassol Road 215, Strovolos, Nicosia',phone:'+35722604011',map:'Nicosia General Hospital, Nicosia, Cyprus'},
 limassol:{name:'Limassol General Hospital — A&E',address:'1 Nikaia Street, Kato Polemidia, Limassol',phone:'+35725801207',map:'Limassol General Hospital, Cyprus'},
 larnaca:{name:'Larnaca General Hospital — A&E',address:'United States Avenue, Larnaca',phone:'+35724800370',map:'Larnaca General Hospital, Cyprus'},
 paphos:{name:'Paphos General Hospital — A&E',address:'Achepans Street, Anavargos, Paphos',phone:'+35726803266',map:'Paphos General Hospital, Cyprus'},
 ammochostos:{name:'Famagusta General Hospital — A&E',address:'Hippocrates Street, Paralimni',phone:'+35723200213',map:'Famagusta General Hospital, Paralimni, Cyprus'},
 troodos:{name:'Troodos Hospital — A&E',address:'115 Louka Papachristodoulou Street, Kyperounta',phone:'+35725806700',map:'Troodos Hospital, Kyperounta, Cyprus'}
};
function renderEmergencyHospital(){
 const city=document.getElementById('emergencyCity')?.value||'nicosia';
 const key=['ayia-napa','paralimni','protaras'].includes(city)?'ammochostos':city;
 const h=emergencyHospitals[key]||emergencyHospitals.nicosia;
 const note=['ayia-napa','paralimni','protaras'].includes(city)?'For Ayia Napa, Paralimni and Protaras, the public A&E listed here is Famagusta General Hospital in Paralimni.':'For life-threatening emergencies call 112 / 199 rather than travelling to hospital yourself.';
 const host=document.getElementById('emergencyHospitalResults');if(!host)return;
 const map='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(h.map);
 host.innerHTML=`<article class="emergency-hospital-card"><div><span class="hospital-badge">24/7 A&E</span><h4>${h.name}</h4><p>${h.address}</p><p class="hospital-phone">A&E: <a href="tel:${h.phone}">${h.phone}</a></p><small>${note}</small></div><div class="hospital-actions"><a class="call-hospital" href="tel:${h.phone}">Call A&E</a><a href="${map}" target="_blank" rel="noopener" >Google Maps ↗</a></div></article>`;
}
document.getElementById('emergencyCity')?.addEventListener('change',renderEmergencyHospital);
renderEmergencyHospital();


// ESPERAR AI: frontend client for the secure backend. No API keys in browser code.
(()=>{
  const launcher=document.getElementById('aiLauncher');
  const panel=document.getElementById('aiPanel');
  const close=document.getElementById('aiClose');
  const form=document.getElementById('aiForm');
  const input=document.getElementById('aiInput');
  const messages=document.getElementById('aiMessages');
  if(!launcher||!panel||!form||!input||!messages)return;
  const open=()=>{panel.hidden=false;launcher.setAttribute('aria-expanded','true');};
  const shut=()=>{panel.hidden=true;launcher.setAttribute('aria-expanded','false');launcher.focus();};
  launcher.addEventListener('click',()=>panel.hidden?open():shut());
  close.addEventListener('click',shut);
  const add=(text,who)=>{const el=document.createElement('div');el.className=`ai-message ${who}`;el.textContent=text;messages.appendChild(el);messages.scrollTop=messages.scrollHeight;return el;};
  const send=async(value)=>{
    const q=value.trim();if(!q)return;
    add(q,'user');
    const english=document.documentElement.lang==='en';
    const waiting=add(english?'Preparing your answer…':'Ετοιμάζω την απάντησή σου…','assistant');
    const submit=form.querySelector('button[type="submit"]');if(submit)submit.disabled=true;
    try{
      const response=await fetch('/api/chat',{
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({message:q,language:document.documentElement.lang||'auto'})
      });
      const data=await response.json().catch(()=>({}));
      if(!response.ok)throw new Error(data.error||(english?'The service is not available right now.':'Η υπηρεσία δεν είναι διαθέσιμη αυτή τη στιγμή.'));
      waiting.textContent=data.answer||(english?'No answer was available.':'Δεν υπήρξε διαθέσιμη απάντηση.');
      if(data.escalated)waiting.textContent+='\\n\\n'+(english?'Your request has been submitted for review. Reference: ':'Το αίτημά σου καταχωρίστηκε για έλεγχο. Κωδικός: ')+(data.ticketId||(english?'pending':'σε εκκρεμότητα'))+'.';
    }catch(err){
      waiting.textContent=english?'ESPERAR AI is not connected yet or is temporarily unavailable. No booking or request was submitted. Please try again later.':'Ο ESPERAR AI δεν είναι ακόμη συνδεδεμένος ή δεν είναι προσωρινά διαθέσιμος. Δεν καταχωρίστηκε κράτηση ή αίτημα. Μπορείς να δοκιμάσεις ξανά αργότερα.';
    }finally{if(submit)submit.disabled=false;}
  };
  form.addEventListener('submit',e=>{e.preventDefault();const q=input.value;input.value='';send(q);});
  document.querySelectorAll('[data-ai-question]').forEach(b=>b.addEventListener('click',()=>{open();send(b.dataset.aiQuestion);}));
})();

// Floating back-to-top button: support both the page and the scrollable destination window.
(()=>{
 const button=document.getElementById('backToTop');
 const destination=document.getElementById('destination');
 if(!button)return;
 const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const behavior=()=>reduced()?'auto':'smooth';
 const destinationOpen=()=>!!destination&&!destination.hidden;
 const update=()=>{
   const innerScroll=destinationOpen()&&destination.scrollTop>400;
   const pageScroll=!destinationOpen()&&window.scrollY>400;
   button.classList.toggle('is-visible',innerScroll||pageScroll);
 };
 window.addEventListener('scroll',update,{passive:true});
 destination?.addEventListener('scroll',update,{passive:true});
 button.addEventListener('click',()=>{
   if(destinationOpen())destination.scrollTo({top:0,behavior:behavior()});
   else window.scrollTo({top:0,behavior:behavior()});
   update();
 });
 const observer=destination?new MutationObserver(update):null;
 observer?.observe(destination,{attributes:true,attributeFilter:['hidden']});
 update();
})();
