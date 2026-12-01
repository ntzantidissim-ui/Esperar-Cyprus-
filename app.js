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
 kyrenia:''
};
const fallback=(a,b)=>`linear-gradient(135deg,${a},${b})`;
const cityEnglishNames={nicosia:'Nicosia',limassol:'Limassol',larnaca:'Larnaca',paphos:'Paphos','ayia-napa':'Ayia Napa',kyrenia:'Kyrenia',troodos:'Troodos',paralimni:'Paralimni',protaras:'Protaras'};
const cityEnglishCopy={kyrenia:{type:'Harbour • History • Culture',intro:'Kyrenia is in the northern part of Cyprus, an area under Turkish control since 1974. It is not in the areas administered by the Republic of Cyprus.',history:'Kyrenia has been under Turkish control since 1974. Its historic harbour and castle are among the best-known landmarks of the town.',highlights:['Kyrenia Harbour','Kyrenia Castle','Historic Old Town'],beaches:['Coastal areas around the wider region'],food:'Tavernas, cafés and restaurants around the old harbour.'}};
function cityText(city,key,lang=document.documentElement.lang||'en'){
 if(lang==='el')return city[key]||'';
 const translated=cityEnglishCopy[city.id]?.[key];
 if(translated)return translated;
 if(key==='name')return cityEnglishNames[city.id]||city.name;
 return city[key]||'';
}
const cities=[
{id:'nicosia',name:'Λευκωσία',type:'Capital • History • Culture',intro:'Cyprus’ capital blends Venetian walls, museums, cafés and a layered old-city story.',history:'Nicosia has been a major centre of the island for centuries. Its old city is enclosed by distinctive Venetian fortifications, while its streets reflect Byzantine, Lusignan, Venetian, Ottoman and modern influences.',highlights:['Venetian Walls & Famagusta Gate','Leventis Municipal Museum','Ledra Street and the old city','Cyprus Museum'],beaches:['A landlocked city — ideal as a base for culture and day trips','Easy access toward Troodos and coastal cities'],food:'Traditional tavernas, modern Cypriot cuisine, coffee culture and a lively evening scene around the old city and central neighbourhoods.',img:IMG.nicosia,bg:fallback('#8a735f','#d6b58a')},
{id:'limassol',name:'Λεμεσός',type:'Seafront • Wine • Nightlife',intro:'A cosmopolitan seaside city with a long promenade, marina, dining and easy access to ancient sites.',history:'Limassol grew around an important southern harbour and today combines a modern seafront with historic quarters. Nearby archaeological landscapes connect the area with the ancient kingdoms and medieval history of Cyprus.',highlights:['Limassol Marina','Old Town & Castle area','Kourion archaeological site','Seafront promenade'],beaches:['Lady’s Mile','Governor’s Beach region','Dasoudi area'],food:'Strong restaurant scene, seafood, wine bars and energetic nightlife, with wine villages in the surrounding region.',img:IMG.limassol,bg:fallback('#267c8d','#83c5be')},
{id:'larnaca',name:'Λάρνακα',type:'Culture • Beach • Diving',intro:'Relaxed seafront living, historic churches, salt-lake scenery and a famous diving scene.',history:'Larnaca stands on the site of ancient Kition and has deep links to trade, religion and maritime history. Its compact centre makes many attractions easy to combine on foot.',highlights:['Finikoudes promenade','Church of Saint Lazarus','Larnaca Salt Lake','Hala Sultan Tekke'],beaches:['Finikoudes','Mackenzie Beach','Dhekelia coastal strip'],food:'Beachfront restaurants, traditional meze and bars around Finikoudes and Mackenzie.',img:IMG.larnaca,bg:fallback('#4d8aa8','#d7bd78')},
{id:'paphos',name:'Πάφος',type:'UNESCO Heritage • Coast • Romance',intro:'Archaeology, mosaics, harbour walks and some of western Cyprus’ most beautiful coastal scenery.',history:'Paphos has exceptional archaeological importance and was an ancient centre associated with the cult of Aphrodite. Roman villas, mosaics, tombs and the harbour area preserve layers of the city’s past.',highlights:['Kato Paphos Archaeological Park','Tombs of the Kings','Paphos Castle & harbour','Aphrodite’s Rock region'],beaches:['Coral Bay','Municipal beaches along the coast','Akamas & Blue Lagoon day trips'],food:'Harbour seafood, traditional tavernas and relaxed cocktail bars, with more nightlife in Kato Paphos.',img:IMG.paphos},
{id:'ayia-napa',name:'Αγία Νάπα',type:'Beaches • Nightlife • Sea Caves',intro:'Famous turquoise water, sandy beaches, nightlife and dramatic coastal landscapes.',history:'Ayia Napa developed from a small settlement around its medieval monastery into one of Cyprus’ best-known seaside resorts, while still retaining cultural sites and nearby natural landmarks.',highlights:['Ayia Napa Monastery','Sculpture Park','Sea Caves','Cape Greco nearby'],beaches:['Nissi Beach','Makronissos Beach','Konnos Bay nearby'],food:'Beach clubs, international dining, traditional options and the island’s most famous resort nightlife.',img:IMG['ayia-napa'],bg:fallback('#0f9fa8','#8ce1de')},
{id:'kyrenia',name:'Κερύνεια',type:'Λιμάνι • Ιστορία • Πολιτισμός',intro:'Η Κερύνεια βρίσκεται στην κατεχόμενη περιοχή της Κύπρου και δεν ανήκει στις ελεύθερες περιοχές. Ιστορική παραθαλάσσια πόλη με γραφικό λιμάνι και μεσαιωνικό κάστρο.',history:'Η Κερύνεια βρίσκεται υπό τουρκική κατοχή από το 1974. Δεν βρίσκεται στις ελεύθερες περιοχές της Κυπριακής Δημοκρατίας. Είναι γνωστή για το ιστορικό λιμάνι και το κάστρο της.',highlights:['Λιμάνι Κερύνειας','Κάστρο Κερύνειας','Ιστορική παλιά πόλη'],beaches:['Παράκτιες περιοχές της ευρύτερης περιοχής'],food:'Ταβέρνες, καφέ και εστιατόρια γύρω από το παλιό λιμάνι.',img:IMG.kyrenia,bg:fallback('#287b91','#a7c8d0')},
{id:'troodos',name:'Τρόοδος',type:'Mountains • Nature • Villages',intro:'Pine forests, Byzantine heritage, walking trails and mountain villages in the heart of Cyprus.',history:'The Troodos range has sheltered communities, monasteries and painted churches for centuries. Its landscapes preserve traditional architecture, wine culture and religious heritage.',highlights:['Kykkos Monastery region','Painted churches of Troodos','Caledonia & Millomeris waterfall areas','Mountain wine routes'],beaches:['Mountain nature rather than beaches','Forest trails, waterfalls and panoramic viewpoints'],food:'Village tavernas, local wines, sweets and seasonal mountain cooking.',img:IMG.troodos,bg:fallback('#325d50','#95b88b')},
{id:'paralimni',name:'Παραλίμνι',type:'Local Heritage • Coast • Family',intro:'A historic town in the Famagusta region that includes the popular resort area of Protaras.',history:'Paralimni is a principal holiday area in the Ammochostos region and includes the Protaras subdistrict. Its wider area combines local traditions, churches, beaches and natural landscapes.',highlights:['Paralimni Municipal National History Museum','Agios Georgios square','Traditional House / Folkloric Museum','Paralimni Lake'],beaches:['The Protaras coastline is nearby','Fig Tree Bay, Pernera and Kapparis are in the wider area'],food:'Local tavernas, cafés and seasonal restaurants across Paralimni and its coastal resort area.',img:IMG.paralimni,bg:fallback('#b58b59','#e0cda8')},
{id:'protaras',name:'Πρωταράς',type:'Beaches • Nature • Sea',intro:'A coastal resort area known for sandy beaches, clear waters and access to Cape Greco landscapes.',history:'Protaras forms part of the Paralimni holiday area. The official tourism map identifies coastal promenades, bays, chapels, nature trails and points of interest around the resort.',highlights:['Fig Tree Bay','Konnos Bay','Coastal Promenade','Cyclops Cave'],beaches:['Fig Tree Bay','Pernera Beach','Konnos Bay','Agia Triada Beach'],food:'Seafront restaurants, cafés and family-oriented resort dining. Seasonal services and opening times should be checked directly.',img:IMG.protaras,bg:fallback('#269aa1','#b9e0d6')}
];
const i18n={
en:{navHome:'Home',navCities:'Cities',navVillages:'Hidden Gems',navTransport:'Transport',navTaxi:'Private Transfers & Tours',navConsular:'Embassies & Consulates',navEmergency:'Emergency Help',fEmergency:'Emergency Help',fEmergencySub:'Hospitals & useful numbers',emergencyTitle:'Emergency Help in Cyprus',emergencyIntro:'Important emergency numbers, public hospital A&E departments and a live directory of on-duty pharmacies.',emergencyImmediate:'IMMEDIATE DANGER OR SERIOUS EMERGENCY',or:'or',emergencyCallText:'Police · Ambulance · Fire Service — available across Cyprus. Call only when immediate help is needed.',call112:'Call 112',ambulance:'Ambulance Control Centre',ambulanceNote:'Direct line; for life-threatening emergencies call 112.',poison:'Cyprus Poison Centre',poisonNote:'Free emergency number for medical / poisoning incidents.',policeInfo:'Police — non-emergency information',policeNote:'Do not use for incidents requiring immediate response.',hospitalTitle:'Public Hospital Emergency Departments (A&E)',hospitalIntro:'Choose the area you are staying in to see the relevant public hospital emergency department.',emergencyChooseCity:'Your area',pharmacyTitle:'On-duty pharmacies',pharmacyText:'Pharmacy duty rosters change daily. Open the live directory, select your district and call the pharmacy before travelling.',pharmacyLink:'Find an on-duty pharmacy ↗',emergencyDisclaimer:'This directory is for guidance and does not replace emergency services or medical advice. In a serious or life-threatening situation, call 112 / 199 and follow the operator’s instructions. Hospital A&E departments listed by SHSO operate 24/7; call before travelling if the situation is not an emergency.',emergencySources:'Official information:',eyebrow:'YOUR COMPLETE CYPRUS GUIDE',heroTitle:'Discover Cyprus. Experience More.',heroText:'Cities, beaches, ancient history, traditional villages, nightlife and practical travel tools — all in one place.',searchPlaceholder:'Where do you want to go?',search:'Search',fMap:'Explore Cyprus',fMapSub:'Cities & regions',fBus:'Bus Routes',fBusSub:'Official transport links',fTaxi:'Private Transfers',fTaxiSub:'Airport, city & tours',fEmb:'Consular Help',fEmbSub:'Embassies & consulates',fHidden:'Hidden Gems',fHiddenSub:'Traditional villages',citiesTitle:'Cities & Resorts',citiesIntro:'Open a destination to see its story, highlights, beaches, food and nightlife.',mapTitle:'Explore Cyprus Map',mapText:'Tap a marker to open the destination guide.',villagesTitle:'Hidden Gems of Cyprus',villagesIntro:'Stone-built villages, mountain traditions and local crafts.',transportTitle:'Transport in Cyprus',transportText:'Use official operators for current timetables and live information.',intercityDesc:'Routes between Nicosia, Limassol, Larnaca, Paphos and Famagusta region.',pameDesc:'Journey planning, urban routes and real-time passenger information.',taxiTitle:'Private Transfers & Tours',taxiText:'Explore the private transfer and tour services that will be bookable online through verified local providers.',from:'From',to:'To',date:'Date',passengers:'Passengers',serviceType:'Service',time:'Time',flight:'Flight number (optional)',luggage:'Luggage',notes:'Notes / Tour request',contact:'Email / Phone / WhatsApp',quote:'Request Private Quote',bookingSoonTitle:'Online booking is being prepared',bookingSoonText:'We are building a secure booking flow with verified local providers. No booking request or personal data is collected on this page yet.',bookingSoonStatus:'Bookings not active yet',consularTitle:'Embassies & Consulates',consularText:'For authoritative contact details, use the Republic of Cyprus Ministry of Foreign Affairs diplomatic resources.',consularFind:'Find official diplomatic information',consularNote:'Mission details can change, so ESPERAR Cyprus links visitors to the official source instead of storing potentially outdated contacts.',openMfa:'Open Ministry of Foreign Affairs ↗',consularChooseCity:'Choose the city you are visiting',consularSearchLabel:'Search by country or embassy',consularSearchPlaceholder:'e.g. Greece, Germany, UK…',consularSourceNote:'Official source: Cyprus Ministry of Foreign Affairs diplomatic list. Always call or check the mission’s website before visiting; services and opening hours may change. Honorary consulates may offer limited services.',openDiplomaticList:'Open official Diplomatic List (November 2026) ↗',history:'History',highlights:'Highlights',beaches:'Beaches / Nature',foodNightlife:'Food & Nightlife',footerText:'A modern visitor guide for discovering Cyprus.',navPlanner:"Trip Planner",navBusinessDirectory:"Business Directory",navAttractions:"Attractions",navBeaches:"Beaches",navExperiences:"Experiences & information",featureAttractions:"Attractions & Experiences",featureAttractionsSub:"Monuments, museums, nature & villages",featureBeaches:"Beaches of Cyprus",featureBeachesSub:"By area, Blue Flag & accessibility",featureExperiences:"Experiences & useful information",featureExperiencesSub:"Trails, wine routes, diving & family activities",cmsMapNote:"New destinations and villages appear here after publication in the content system. The map shows verified locations only; new locations will be added once their coordinates have been checked.",cityDirectoryTitle:"Explore places & local services",cityDirectoryIntro:"Discover attractions, beaches and useful local services in the area.",cityDirectoryDisclaimer:"Listings come from the content registry or published partner listings. A listed source does not guarantee current operation, opening hours or availability. Please confirm directly before visiting.",partnerLanguageNote:"Partner-provided details may appear in the language supplied by the business unless an English version has been added.",backToTop:"Back to top",partnerPortal:"Partner portal"},
el:{navHome:'Αρχική',navCities:'Πόλεις',navVillages:'Κρυμμένοι Θησαυροί',navTransport:'Μεταφορές',navTaxi:'Ιδιωτικές Μεταφορές & Tours',navConsular:'Πρεσβείες & Προξενεία',navEmergency:'Έκτακτη Ανάγκη',fEmergency:'Έκτακτη Ανάγκη',fEmergencySub:'Νοσοκομεία & χρήσιμα τηλέφωνα',emergencyTitle:'Έκτακτη Ανάγκη στην Κύπρο',emergencyIntro:'Σημαντικοί αριθμοί έκτακτης ανάγκης, Τμήματα Πρώτων Βοηθειών δημόσιων νοσοκομείων και ζωντανός κατάλογος εφημερευόντων φαρμακείων.',emergencyImmediate:'ΑΜΕΣΟΣ ΚΙΝΔΥΝΟΣ Ή ΣΟΒΑΡΟ ΠΕΡΙΣΤΑΤΙΚΟ',or:'ή',emergencyCallText:'Αστυνομία · Ασθενοφόρο · Πυροσβεστική — σε όλη την Κύπρο. Κάλεσε μόνο όταν χρειάζεται άμεση βοήθεια.',call112:'Κάλεσε 112',ambulance:'Κέντρο Ελέγχου Ασθενοφόρων',ambulanceNote:'Απευθείας γραμμή· σε απειλητικό για τη ζωή περιστατικό κάλεσε 112.',poison:'Κέντρο Δηλητηριάσεων Κύπρου',poisonNote:'Δωρεάν αριθμός έκτακτης ανάγκης για ιατρικά περιστατικά / δηλητηριάσεις.',policeInfo:'Αστυνομία — πληροφορίες μη έκτακτης ανάγκης',policeNote:'Μην το χρησιμοποιείς για περιστατικά που απαιτούν άμεση ανταπόκριση.',hospitalTitle:'Τμήματα Πρώτων Βοηθειών Δημόσιων Νοσοκομείων',hospitalIntro:'Επίλεξε την περιοχή διαμονής σου για να δεις το σχετικό δημόσιο τμήμα επειγόντων περιστατικών.',emergencyChooseCity:'Περιοχή',pharmacyTitle:'Εφημερεύοντα φαρμακεία',pharmacyText:'Οι κατάλογοι εφημερίας αλλάζουν καθημερινά. Άνοιξε τον ζωντανό κατάλογο, επίλεξε επαρχία και τηλεφώνησε στο φαρμακείο πριν μεταβείς.',pharmacyLink:'Βρες εφημερεύον φαρμακείο ↗',emergencyDisclaimer:'Ο κατάλογος παρέχεται ενημερωτικά και δεν αντικαθιστά τις υπηρεσίες έκτακτης ανάγκης ή την ιατρική συμβουλή. Σε σοβαρό ή απειλητικό για τη ζωή περιστατικό, κάλεσε 112 / 199 και ακολούθησε τις οδηγίες του τηλεφωνητή. Τα Τμήματα Πρώτων Βοηθειών του ΟΚΥπΥ λειτουργούν 24/7· τηλεφώνησε πριν μεταβείς εάν δεν πρόκειται για έκτακτη ανάγκη.',emergencySources:'Επίσημες πληροφορίες:',eyebrow:'Ο ΠΛΗΡΗΣ ΟΔΗΓΟΣ ΤΗΣ ΚΥΠΡΟΥ',heroTitle:'Ανακάλυψε το Νησί της Αγάπης',heroText:'Πόλεις, παραλίες, αρχαία ιστορία, παραδοσιακά χωριά, νυχτερινή ζωή και χρήσιμα εργαλεία ταξιδιού — όλα σε ένα μέρος.',searchPlaceholder:'Πού θέλεις να πας;',search:'Αναζήτηση',fMap:'Εξερεύνησε την Κύπρο',fMapSub:'Πόλεις & περιοχές',fBus:'Λεωφορεία',fBusSub:'Επίσημα δρομολόγια',fTaxi:'Ιδιωτικές Μεταφορές',fTaxiSub:'Αεροδρόμια, πόλεις & tours',fEmb:'Προξενική Βοήθεια',fEmbSub:'Πρεσβείες & προξενεία',fHidden:'Κρυμμένοι Θησαυροί',fHiddenSub:'Παραδοσιακά χωριά',citiesTitle:'Δημοφιλείς Προορισμοί',citiesIntro:'Ανακάλυψε τις ομορφότερες πόλεις και περιοχές της Κύπρου',mapTitle:'Εξερεύνησε τον Χάρτη της Κύπρου',mapText:'Πάτησε σε μία πόλη για να ανοίξει ο οδηγός.',villagesTitle:'Κρυμμένοι Θησαυροί της Κύπρου',villagesIntro:'Πέτρινα χωριά, ορεινές παραδόσεις και τοπικές τέχνες.',transportTitle:'Μεταφορές στην Κύπρο',transportText:'Χρησιμοποίησε τους επίσημους παρόχους για τα τρέχοντα δρομολόγια και ζωντανές πληροφορίες.',intercityDesc:'Δρομολόγια μεταξύ Λευκωσίας, Λεμεσού, Λάρνακας, Πάφου και Αμμοχώστου.',pameDesc:'Σχεδιασμός διαδρομής, αστικά λεωφορεία και πληροφορίες σε πραγματικό χρόνο.',taxiTitle:'Ιδιωτικές Μεταφορές & Tours',taxiText:'Ανακάλυψε υπηρεσίες ιδιωτικής μεταφοράς και εκδρομών που θα μπορείς να κλείνεις online μέσω επαληθευμένων τοπικών συνεργατών.',from:'Από',to:'Προς',date:'Ημερομηνία',passengers:'Επιβάτες',serviceType:'Υπηρεσία',time:'Ώρα',flight:'Αριθμός πτήσης (προαιρετικό)',luggage:'Αποσκευές',notes:'Σημειώσεις / Αίτημα tour',contact:'Email / Τηλέφωνο / WhatsApp',quote:'Ζήτησε Ιδιωτική Προσφορά',bookingSoonTitle:'Οι online κρατήσεις ετοιμάζονται',bookingSoonText:'Δημιουργούμε ένα ασφαλές σύστημα κρατήσεων με επαληθευμένους τοπικούς συνεργάτες. Προς το παρόν, αυτή η σελίδα δεν δέχεται αιτήματα κρατήσεων ούτε συλλέγει προσωπικά δεδομένα.',bookingSoonStatus:'Οι κρατήσεις δεν είναι ακόμη ενεργές',consularTitle:'Πρεσβείες & Προξενεία',consularText:'Για έγκυρα στοιχεία επικοινωνίας χρησιμοποιούμε τις επίσημες πηγές του Υπουργείου Εξωτερικών της Κυπριακής Δημοκρατίας.',consularFind:'Βρες επίσημες διπλωματικές πληροφορίες',consularNote:'Τα στοιχεία αποστολών μπορεί να αλλάζουν, γι’ αυτό το ESPERAR Cyprus κατευθύνει τον επισκέπτη στην επίσημη πηγή.',openMfa:'Άνοιγμα Υπουργείου Εξωτερικών ↗',consularChooseCity:'Επίλεξε την πόλη που επισκέπτεσαι',consularSearchLabel:'Αναζήτηση ανά χώρα ή πρεσβεία',consularSearchPlaceholder:'π.χ. Ελλάδα, Γερμανία, Ηνωμένο Βασίλειο…',consularSourceNote:'Επίσημη πηγή: Διπλωματικός Κατάλογος του Υπουργείου Εξωτερικών της Κύπρου. Πριν από την επίσκεψη, τηλεφώνησε ή έλεγξε την ιστοσελίδα της αποστολής, καθώς οι υπηρεσίες και το ωράριο μπορεί να αλλάξουν. Τα επίτιμα προξενεία ενδέχεται να παρέχουν περιορισμένες υπηρεσίες.',openDiplomaticList:'Άνοιγμα επίσημου Διπλωματικού Καταλόγου (Νοέμβριος 2026) ↗',history:'Ιστορία',highlights:'Αξιοθέατα',beaches:'Παραλίες / Φύση',foodNightlife:'Φαγητό & Νυχτερινή ζωή',footerText:'Ένας σύγχρονος ταξιδιωτικός οδηγός για την Κύπρο.',navPlanner:"Σχεδιαστής ταξιδιού"},
es:{heroTitle:'Descubre la Isla del Amor',search:'Buscar',navHome:'Inicio',navCities:'Ciudades',navVillages:'Joyas ocultas',navTransport:'Transporte',navTaxi:'Private Transfers & Tours',navConsular:'Embajadas y consulados',navPlanner:"Planificador de viajes"},
it:{heroTitle:"Scopri l'Isola dell'Amore",search:'Cerca',navHome:'Home',navCities:'Città',navVillages:'Gemme nascoste',navTransport:'Trasporti',navTaxi:'Private Transfers & Tours',navConsular:'Ambasciate e consolati',navPlanner:"Pianificatore di viaggio"},
zh:{heroTitle:'探索爱之岛',search:'搜索',navHome:'首页',navCities:'城市',navVillages:'隐藏瑰宝',navTransport:'交通',navTaxi:'出租车',navConsular:'使馆与领事馆',navPlanner:"行程规划"},
ja:{heroTitle:'愛の島キプロスを発見',search:'検索',navHome:'ホーム',navCities:'都市',navVillages:'穴場',navTransport:'交通',navTaxi:'タクシー',navConsular:'大使館・領事館',navPlanner:"旅行プランナー"},
ar:{heroTitle:'اكتشف جزيرة الحب',search:'بحث',navHome:'الرئيسية',navCities:'المدن',navVillages:'الجواهر الخفية',navTransport:'المواصلات',navTaxi:'تاكسي',navConsular:'السفارات والقنصليات',navPlanner:"مخطط الرحلة"},
tr:{heroTitle:'Aşk Adası Kıbrıs’ı Keşfedin',search:'Ara',navHome:'Ana Sayfa',navCities:'Şehirler',navVillages:'Gizli Cevherler',navTransport:'Ulaşım',navTaxi:'Taksi',navConsular:'Elçilikler ve Konsolosluklar',navPlanner:"Seyahat planlayıcı"},
de:{navHome:'Startseite',navCities:'Städte',navVillages:'Geheimtipps',navTransport:'Verkehr',navTaxi:'Private Transfers & Touren',navConsular:'Botschaften & Konsulate',navEmergency:'Notfallhilfe',fEmergency:'Notfallhilfe',fEmergencySub:'Krankenhäuser & wichtige Telefonnummern',emergencyTitle:'Notfallhilfe in Zypern',eyebrow:'DEIN KOMPLETTER ZYPERN-REISEFÜHRER',heroTitle:'Entdecke die Insel der Liebe',heroText:'Städte, Strände, antike Geschichte, traditionelle Dörfer, Nachtleben und praktische Reisetipps – alles an einem Ort.',searchPlaceholder:'Wohin möchtest du reisen?',search:'Suchen',fMap:'Zypern entdecken',fMapSub:'Städte & Regionen',fBus:'Buslinien',fBusSub:'Offizielle Verkehrslinks',fTaxi:'Private Transfers',fTaxiSub:'Flughafen, Stadt & Touren',fEmb:'Konsularische Hilfe',fEmbSub:'Botschaften & Konsulate',fHidden:'Geheimtipps',fHiddenSub:'Traditionelle Dörfer',citiesTitle:'Städte & Ferienorte',citiesIntro:'Öffne ein Reiseziel und entdecke Geschichte, Highlights, Strände, Essen und Nachtleben.',mapTitle:'Zypern-Karte entdecken',mapText:'Wähle eine Markierung, um den Reiseführer des Ortes zu öffnen.',villagesTitle:'Verborgene Schätze Zyperns',villagesIntro:'Steindörfer, Bergtraditionen und lokales Kunsthandwerk.',transportTitle:'Verkehr in Zypern',transportText:'Nutze offizielle Anbieter für aktuelle Fahrpläne und Live-Informationen.',taxiTitle:'Private Transfers & Touren',consularTitle:'Botschaften & Konsulate',history:'Geschichte',highlights:'Sehenswürdigkeiten',beaches:'Strände',foodNightlife:'Essen & Nachtleben',footerText:'Entdecke die Insel der Liebe.',navPlanner:"Reiseplaner"},
fr:{navHome:'Accueil',navCities:'Villes',navVillages:'Pépites cachées',navTransport:'Transports',navTaxi:'Transferts privés & excursions',navConsular:'Ambassades & consulats',navEmergency:'Urgences',fEmergency:'Urgences',fEmergencySub:'Hôpitaux & numéros utiles',emergencyTitle:'Aide d’urgence à Chypre',eyebrow:'VOTRE GUIDE COMPLET DE CHYPRE',heroTitle:'Découvrez l’île de l’amour',heroText:'Villes, plages, histoire ancienne, villages traditionnels, vie nocturne et conseils pratiques — tout au même endroit.',searchPlaceholder:'Où souhaitez-vous aller ?',search:'Rechercher',fMap:'Explorer Chypre',fMapSub:'Villes & régions',fBus:'Lignes de bus',fBusSub:'Liens officiels des transports',fTaxi:'Transferts privés',fTaxiSub:'Aéroport, ville & excursions',fEmb:'Aide consulaire',fEmbSub:'Ambassades & consulats',fHidden:'Pépites cachées',fHiddenSub:'Villages traditionnels',citiesTitle:'Villes & stations balnéaires',citiesIntro:'Ouvrez une destination pour découvrir son histoire, ses incontournables, ses plages, sa gastronomie et sa vie nocturne.',mapTitle:'Explorer la carte de Chypre',mapText:'Sélectionnez un repère pour ouvrir le guide de la destination.',villagesTitle:'Les trésors cachés de Chypre',villagesIntro:'Villages en pierre, traditions montagnardes et artisanat local.',transportTitle:'Se déplacer à Chypre',transportText:'Consultez les opérateurs officiels pour les horaires à jour et les informations en temps réel.',taxiTitle:'Transferts privés & excursions',consularTitle:'Ambassades & consulats',history:'Histoire',highlights:'À voir',beaches:'Plages',foodNightlife:'Gastronomie & vie nocturne',footerText:'Découvrez l’île de l’amour.',navPlanner:"Planificateur de voyage"},
pt:{navHome:'Início',navCities:'Cidades',navVillages:'Tesouros escondidos',navTransport:'Transportes',navTaxi:'Transfers privados e excursões',navConsular:'Embaixadas e consulados',navEmergency:'Ajuda de emergência',fEmergency:'Ajuda de emergência',fEmergencySub:'Hospitais e números úteis',emergencyTitle:'Ajuda de emergência em Chipre',eyebrow:'O SEU GUIA COMPLETO DE CHIPRE',heroTitle:'Descubra a Ilha do Amor',heroText:'Cidades, praias, história antiga, aldeias tradicionais, vida noturna e dicas práticas de viagem — tudo num só lugar.',searchPlaceholder:'Para onde quer ir?',search:'Pesquisar',fMap:'Explore Chipre',fMapSub:'Cidades e regiões',fBus:'Rotas de autocarro',fBusSub:'Ligações oficiais de transportes',fTaxi:'Transfers privados',fTaxiSub:'Aeroporto, cidade e excursões',fEmb:'Apoio consular',fEmbSub:'Embaixadas e consulados',fHidden:'Tesouros escondidos',fHiddenSub:'Aldeias tradicionais',citiesTitle:'Cidades e estâncias',citiesIntro:'Abra um destino para conhecer a sua história, destaques, praias, gastronomia e vida noturna.',mapTitle:'Explore o mapa de Chipre',mapText:'Selecione um marcador para abrir o guia do destino.',villagesTitle:'Tesouros escondidos de Chipre',villagesIntro:'Aldeias de pedra, tradições das montanhas e artesanato local.',transportTitle:'Transportes em Chipre',transportText:'Consulte os operadores oficiais para horários atualizados e informações em tempo real.',taxiTitle:'Transfers privados e excursões',consularTitle:'Embaixadas e consulados',history:'História',highlights:'Destaques',beaches:'Praias',foodNightlife:'Gastronomia e vida noturna',footerText:'Descubra a Ilha do Amor.',navPlanner:"Planeador de viagem"},
hi:{navHome:'मुखपृष्ठ',navCities:'शहर',navVillages:'छिपे हुए रत्न',navTransport:'परिवहन',navTaxi:'निजी ट्रांसफर और टूर',navConsular:'दूतावास और वाणिज्य दूतावास',navEmergency:'आपातकालीन सहायता',fEmergency:'आपातकालीन सहायता',fEmergencySub:'अस्पताल और उपयोगी फ़ोन नंबर',emergencyTitle:'साइप्रस में आपातकालीन सहायता',eyebrow:'साइप्रस के लिए आपकी संपूर्ण यात्रा गाइड',heroTitle:'प्रेम के द्वीप की खोज करें',heroText:'शहर, समुद्र तट, प्राचीन इतिहास, पारंपरिक गाँव, रात्रि जीवन और उपयोगी यात्रा जानकारी — सब एक ही जगह।',searchPlaceholder:'आप कहाँ जाना चाहते हैं?',search:'खोजें',fMap:'साइप्रस देखें',fMapSub:'शहर और क्षेत्र',fBus:'बस मार्ग',fBusSub:'आधिकारिक परिवहन लिंक',fTaxi:'निजी ट्रांसफर',fTaxiSub:'हवाई अड्डा, शहर और टूर',fEmb:'वाणिज्य दूतावास सहायता',fEmbSub:'दूतावास और वाणिज्य दूतावास',fHidden:'छिपे हुए रत्न',fHiddenSub:'पारंपरिक गाँव',citiesTitle:'शहर और पर्यटन स्थल',citiesIntro:'किसी गंतव्य को खोलकर उसका इतिहास, मुख्य आकर्षण, समुद्र तट, भोजन और रात्रि जीवन देखें।',mapTitle:'साइप्रस का नक्शा देखें',mapText:'गंतव्य गाइड खोलने के लिए किसी मानचित्र चिह्न को चुनें।',villagesTitle:'साइप्रस के छिपे हुए रत्न',villagesIntro:'पत्थर के गाँव, पहाड़ी परंपराएँ और स्थानीय हस्तशिल्प।',transportTitle:'साइप्रस में परिवहन',transportText:'नवीनतम समय-सारणी और लाइव जानकारी के लिए आधिकारिक ऑपरेटरों का उपयोग करें।',taxiTitle:'निजी ट्रांसफर और टूर',consularTitle:'दूतावास और वाणिज्य दूतावास',history:'इतिहास',highlights:'मुख्य आकर्षण',beaches:'समुद्र तट',foodNightlife:'भोजन और रात्रि जीवन',footerText:'प्रेम के द्वीप की खोज करें.',navPlanner:"यात्रा योजनाकार"},
fi:{navHome:'Etusivu',navCities:'Kaupungit',navVillages:'Piilotetut helmet',navTransport:'Liikenne',navTaxi:'Yksityiskuljetukset ja retket',navConsular:'Suurlähetystöt ja konsulaatit',navEmergency:'Hätäapu',fEmergency:'Hätäapu',fEmergencySub:'Sairaalat ja tärkeät puhelinnumerot',emergencyTitle:'Hätäapu Kyproksella',eyebrow:'KOKO KYPROKSEN MATKAOPPAASI',heroTitle:'Tutustu rakkauden saareen',heroText:'Kaupungit, rannat, muinainen historia, perinteiset kylät, yöelämä ja käytännön matkavinkit – kaikki yhdessä paikassa.',searchPlaceholder:'Minne haluat mennä?',search:'Hae',fMap:'Tutustu Kyprokseen',fMapSub:'Kaupungit ja alueet',fBus:'Bussireitit',fBusSub:'Viralliset liikennelinkit',fTaxi:'Yksityiskuljetukset',fTaxiSub:'Lentokenttä, kaupunki ja retket',fEmb:'Konsulipalvelut',fEmbSub:'Suurlähetystöt ja konsulaatit',fHidden:'Piilotetut helmet',fHiddenSub:'Perinteiset kylät',citiesTitle:'Kaupungit ja lomakohteet',citiesIntro:'Avaa kohde ja tutustu sen historiaan, nähtävyyksiin, rantoihin, ruokaan ja yöelämään.',mapTitle:'Tutustu Kyproksen karttaan',mapText:'Avaa kohdeopas valitsemalla karttamerkki.',villagesTitle:'Kyproksen piilotetut helmet',villagesIntro:'Kivikylät, vuoristoperinteet ja paikalliset käsityöt.',transportTitle:'Liikkuminen Kyproksella',transportText:'Tarkista ajantasaiset aikataulut ja reaaliaikaiset tiedot virallisilta liikennöitsijöiltä.',taxiTitle:'Yksityiskuljetukset ja retket',consularTitle:'Suurlähetystöt ja konsulaatit',history:'Historia',highlights:'Nähtävyydet',beaches:'Rannat',foodNightlife:'Ruoka ja yöelämä',footerText:'Tutustu rakkauden saareen.',navPlanner:"Matkasuunnittelija"},
sv:{navHome:'Hem',navCities:'Städer',navVillages:'Dolda pärlor',navTransport:'Transport',navTaxi:'Privata transfer och utflykter',navConsular:'Ambassader och konsulat',navEmergency:'Akuthjälp',fEmergency:'Akuthjälp',fEmergencySub:'Sjukhus och viktiga telefonnummer',emergencyTitle:'Akuthjälp på Cypern',eyebrow:'DIN KOMPLETTA GUIDE TILL CYPERN',heroTitle:'Upptäck kärlekens ö',heroText:'Städer, stränder, antik historia, traditionella byar, nattliv och praktiska resetips – allt på ett ställe.',searchPlaceholder:'Vart vill du åka?',search:'Sök',fMap:'Utforska Cypern',fMapSub:'Städer och regioner',fBus:'Busslinjer',fBusSub:'Officiella transportlänkar',fTaxi:'Privata transfer',fTaxiSub:'Flygplats, stad och utflykter',fEmb:'Konsulär hjälp',fEmbSub:'Ambassader och konsulat',fHidden:'Dolda pärlor',fHiddenSub:'Traditionella byar',citiesTitle:'Städer och semesterorter',citiesIntro:'Öppna en destination för att se dess historia, höjdpunkter, stränder, mat och nattliv.',mapTitle:'Utforska Cyperns karta',mapText:'Välj en markör för att öppna destinationsguiden.',villagesTitle:'Cyperns dolda pärlor',villagesIntro:'Stenbyggda byar, bergstraditioner och lokalt hantverk.',transportTitle:'Transport på Cypern',transportText:'Använd officiella operatörer för aktuella tidtabeller och information i realtid.',taxiTitle:'Privata transfer och utflykter',consularTitle:'Ambassader och konsulat',history:'Historia',highlights:'Höjdpunkter',beaches:'Stränder',foodNightlife:'Mat och nattliv',footerText:'Upptäck kärlekens ö.',navPlanner:"Reseplanerare"},
da:{navHome:'Forside',navCities:'Byer',navVillages:'Skjulte perler',navTransport:'Transport',navTaxi:'Private transfers og udflugter',navConsular:'Ambassader og konsulater',navEmergency:'Nødhjælp',fEmergency:'Nødhjælp',fEmergencySub:'Hospitaler og vigtige telefonnumre',emergencyTitle:'Nødhjælp på Cypern',eyebrow:'DIN KOMPLETTE GUIDE TIL CYPERN',heroTitle:'Oplev kærlighedens ø',heroText:'Byer, strande, oldtidshistorie, traditionelle landsbyer, natteliv og praktiske rejsetips – alt samlet ét sted.',searchPlaceholder:'Hvor vil du gerne hen?',search:'Søg',fMap:'Udforsk Cypern',fMapSub:'Byer og regioner',fBus:'Busruter',fBusSub:'Officielle transportlinks',fTaxi:'Private transfers',fTaxiSub:'Lufthavn, by og udflugter',fEmb:'Konsulær hjælp',fEmbSub:'Ambassader og konsulater',fHidden:'Skjulte perler',fHiddenSub:'Traditionelle landsbyer',citiesTitle:'Byer og ferieområder',citiesIntro:'Åbn en destination for at se dens historie, højdepunkter, strande, mad og natteliv.',mapTitle:'Udforsk Cyperns kort',mapText:'Vælg en markør for at åbne destinationsguiden.',villagesTitle:'Cyperns skjulte perler',villagesIntro:'Stenbyggede landsbyer, bjergtraditioner og lokalt håndværk.',transportTitle:'Transport på Cypern',transportText:'Brug officielle operatører for aktuelle køreplaner og information i realtid.',taxiTitle:'Private transfers og udflugter',consularTitle:'Ambassader og konsulater',history:'Historie',highlights:'Højdepunkter',beaches:'Strande',foodNightlife:'Mad og natteliv',footerText:'Oplev kærlighedens ø.',navPlanner:"Rejseplanlægger"},
pl:{navHome:'Strona główna',navCities:'Miasta',navVillages:'Ukryte perełki',navTransport:'Transport',navTaxi:'Prywatne transfery i wycieczki',navConsular:'Ambasady i konsulaty',navEmergency:'Pomoc w nagłych wypadkach',fEmergency:'Pomoc w nagłych wypadkach',fEmergencySub:'Szpitale i ważne numery telefonów',emergencyTitle:'Pomoc w nagłych wypadkach na Cyprze',eyebrow:'TWÓJ KOMPLETNY PRZEWODNIK PO CYPRZE',heroTitle:'Odkryj wyspę miłości',heroText:'Miasta, plaże, starożytna historia, tradycyjne wioski, życie nocne i praktyczne wskazówki podróżne — wszystko w jednym miejscu.',searchPlaceholder:'Dokąd chcesz pojechać?',search:'Szukaj',fMap:'Odkryj Cypr',fMapSub:'Miasta i regiony',fBus:'Trasy autobusowe',fBusSub:'Oficjalne informacje o transporcie',fTaxi:'Prywatne transfery',fTaxiSub:'Lotnisko, miasto i wycieczki',fEmb:'Pomoc konsularna',fEmbSub:'Ambasady i konsulaty',fHidden:'Ukryte perełki',fHiddenSub:'Tradycyjne wioski',citiesTitle:'Miasta i kurorty',citiesIntro:'Otwórz miejsce, aby poznać jego historię, atrakcje, plaże, kuchnię i życie nocne.',mapTitle:'Odkryj mapę Cypru',mapText:'Wybierz znacznik, aby otworzyć przewodnik po miejscu.',villagesTitle:'Ukryte perełki Cypru',villagesIntro:'Kamienne wioski, górskie tradycje i lokalne rzemiosło.',transportTitle:'Transport na Cyprze',transportText:'Korzystaj z oficjalnych przewoźników, aby sprawdzić aktualne rozkłady i informacje na żywo.',taxiTitle:'Prywatne transfery i wycieczki',consularTitle:'Ambasady i konsulaty',history:'Historia',highlights:'Atrakcje',beaches:'Plaże',foodNightlife:'Jedzenie i życie nocne',footerText:'Odkryj wyspę miłości.',navPlanner:"Planer podróży"},
ro:{navHome:'Acasă',navCities:'Orașe',navVillages:'Comori ascunse',navTransport:'Transport',navTaxi:'Transferuri private și excursii',navConsular:'Ambasade și consulate',navEmergency:'Ajutor de urgență',fEmergency:'Ajutor de urgență',fEmergencySub:'Spitale și numere utile',emergencyTitle:'Ajutor de urgență în Cipru',eyebrow:'GHIDUL TĂU COMPLET PENTRU CIPRU',heroTitle:'Descoperă Insula Iubirii',heroText:'Orașe, plaje, istorie antică, sate tradiționale, viață de noapte și informații practice de călătorie — toate într-un singur loc.',searchPlaceholder:'Unde dorești să mergi?',search:'Caută',fMap:'Explorează Cipru',fMapSub:'Orașe și regiuni',fBus:'Trasee de autobuz',fBusSub:'Linkuri oficiale de transport',fTaxi:'Transferuri private',fTaxiSub:'Aeroport, oraș și excursii',fEmb:'Asistență consulară',fEmbSub:'Ambasade și consulate',fHidden:'Comori ascunse',fHiddenSub:'Sate tradiționale',citiesTitle:'Orașe și stațiuni',citiesIntro:'Deschide o destinație pentru a-i descoperi istoria, atracțiile, plajele, gastronomia și viața de noapte.',mapTitle:'Explorează harta Ciprului',mapText:'Selectează un marcator pentru a deschide ghidul destinației.',villagesTitle:'Comorile ascunse ale Ciprului',villagesIntro:'Sate de piatră, tradiții montane și meșteșuguri locale.',transportTitle:'Transport în Cipru',transportText:'Folosește operatorii oficiali pentru orare actualizate și informații în timp real.',taxiTitle:'Transferuri private și excursii',consularTitle:'Ambasade și consulate',history:'Istorie',highlights:'Atracții',beaches:'Plaje',foodNightlife:'Gastronomie și viață de noapte',footerText:'Descoperă Insula Iubirii.',navPlanner:"Planificator de călătorie"},
bg:{navHome:'Начало',navCities:'Градове',navVillages:'Скрити съкровища',navTransport:'Транспорт',navTaxi:'Частни трансфери и екскурзии',navConsular:'Посолства и консулства',navEmergency:'Спешна помощ',fEmergency:'Спешна помощ',fEmergencySub:'Болници и важни телефони',emergencyTitle:'Спешна помощ в Кипър',eyebrow:'ВАШИЯТ ПЪЛЕН ПЪТЕВОДИТЕЛ ЗА КИПЪР',heroTitle:'Открийте острова на любовта',heroText:'Градове, плажове, древна история, традиционни села, нощен живот и полезна туристическа информация — всичко на едно място.',searchPlaceholder:'Къде искате да отидете?',search:'Търси',fMap:'Разгледайте Кипър',fMapSub:'Градове и региони',fBus:'Автобусни маршрути',fBusSub:'Официални транспортни връзки',fTaxi:'Частни трансфери',fTaxiSub:'Летище, град и екскурзии',fEmb:'Консулска помощ',fEmbSub:'Посолства и консулства',fHidden:'Скрити съкровища',fHiddenSub:'Традиционни села',citiesTitle:'Градове и курорти',citiesIntro:'Отворете дестинация, за да видите нейната история, забележителности, плажове, храна и нощен живот.',mapTitle:'Разгледайте картата на Кипър',mapText:'Изберете маркер, за да отворите пътеводителя за мястото.',villagesTitle:'Скритите съкровища на Кипър',villagesIntro:'Каменни села, планински традиции и местни занаяти.',transportTitle:'Транспорт в Кипър',transportText:'Използвайте официалните оператори за актуални разписания и информация в реално време.',taxiTitle:'Частни трансфери и екскурзии',consularTitle:'Посолства и консулства',history:'История',highlights:'Забележителности',beaches:'Плажове',foodNightlife:'Храна и нощен живот',footerText:'Открийте острова на любовта.',navPlanner:"Планировчик на пътуване"},
fil:{navHome:'Home',navCities:'Mga Lungsod',navVillages:'Mga Nakatagong Hiyas',navTransport:'Transportasyon',navTaxi:'Pribadong Transfer at mga Tour',navConsular:'Mga Embahada at Konsulado',navEmergency:'Tulong sa Emergency',fEmergency:'Tulong sa Emergency',fEmergencySub:'Mga ospital at mahahalagang numero',emergencyTitle:'Tulong sa Emergency sa Cyprus',eyebrow:'ANG IYONG KUMPLETONG GABAY SA CYPRUS',heroTitle:'Tuklasin ang Isla ng Pag-ibig',heroText:'Mga lungsod, dalampasigan, sinaunang kasaysayan, tradisyonal na nayon, nightlife at praktikal na impormasyon sa paglalakbay — lahat sa iisang lugar.',searchPlaceholder:'Saan mo gustong pumunta?',search:'Maghanap',fMap:'Tuklasin ang Cyprus',fMapSub:'Mga lungsod at rehiyon',fBus:'Mga ruta ng bus',fBusSub:'Mga opisyal na link sa transportasyon',fTaxi:'Pribadong Transfer',fTaxiSub:'Paliparan, lungsod at mga tour',fEmb:'Tulong Konsular',fEmbSub:'Mga embahada at konsulado',fHidden:'Mga Nakatagong Hiyas',fHiddenSub:'Mga tradisyonal na nayon',citiesTitle:'Mga Lungsod at Resort',citiesIntro:'Buksan ang isang destinasyon upang makita ang kasaysayan, mga tampok, dalampasigan, pagkain at nightlife nito.',mapTitle:'Tuklasin ang Mapa ng Cyprus',mapText:'Pumili ng marker upang buksan ang gabay ng destinasyon.',villagesTitle:'Mga Nakatagong Hiyas ng Cyprus',villagesIntro:'Mga nayong bato, tradisyon sa kabundukan at lokal na likhang-kamay.',transportTitle:'Transportasyon sa Cyprus',transportText:'Gamitin ang mga opisyal na operator para sa pinakabagong iskedyul at real-time na impormasyon.',taxiTitle:'Pribadong Transfer at mga Tour',consularTitle:'Mga Embahada at Konsulado',history:'Kasaysayan',highlights:'Mga Tampok',beaches:'Mga Dalampasigan',foodNightlife:'Pagkain at Nightlife',footerText:'Tuklasin ang Isla ng Pag-ibig.',navPlanner:"Tagaplano ng biyahe"}

};
const escapeHTML=value=>String(value??'').replace(/[&<>\"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',"'":'&#39;'}[ch]));

const cityDirectoryCategories=[
 {id:'all',label:'Όλα',en:'All',fr:'Tout',icon:'✦'},
 {id:'attraction',label:'Αξιοθέατα',en:'Attractions',fr:'Sites touristiques',icon:'🏛️'},
 {id:'beach',label:'Παραλίες',en:'Beaches',fr:'Plages',icon:'🏖️'},
 {id:'restaurant',label:'Εστιατόρια',en:'Restaurants',fr:'Restaurants',icon:'🍽️'},
 {id:'cafe',label:'Καφετέριες',en:'Cafés',fr:'Cafés',icon:'☕'},
 {id:'bar',label:'Μπαρ',en:'Bars',fr:'Bars',icon:'🍸'},
 {id:'shop',label:'Καταστήματα',en:'Shops',fr:'Boutiques',icon:'🛍️'},
 {id:'accommodation',label:'Διαμονή',en:'Accommodation',fr:'Hébergement',icon:'🏨'},
 {id:'transport',label:'Μεταφορές',en:'Transport',fr:'Transports',icon:'🚕'},
 {id:'experience',label:'Εμπειρίες',en:'Experiences',fr:'Expériences',icon:'🌿'}
];
let belovedRegistryRecords=[];
let belovedPartnerListings=[];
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
  // Fill any remaining Greek source fields with the curated English fallback.
  // Editor-approved CMS translations take precedence when they are available.
  if(language==='en'){
   const hasGreek=value=>/[\u0370-\u03FF\u1F00-\u1FFF]/.test(String(value||''));
   for(const record of belovedRegistryRecords){
    const english=record.english||{};
    for(const field of ['name','locality','district','kind','description','address','coverage_scope']){
     if(hasGreek(record[field])&&english[field])record[field]=english[field];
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
  nicosia:['Λευκωσία','Nicosia'],limassol:['Λεμεσός','Limassol'],larnaca:['Λάρνακα','Larnaca'],
  paphos:['Πάφος','Paphos'], 'ayia-napa':['Αγία Νάπα','Ayia Napa'],paralimni:['Παραλίμνι','Paralimni'],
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
 if(id==='troodos')return /τροόδ|troodos|πλάτρ|platres|κακοπετρ|kakopetr|όμοδ|omodos|αγρός|agros|πέδουλ|pedoul/.test([locality,area,district,name].join(' '));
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
 if(c.includes('bar'))return 'bar';
 if(c.includes('shop'))return 'shop';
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
  const lang=document.documentElement.lang||'en';const hasGreek=value=>/[\u0370-\u03FF\u1F00-\u1FFF]/.test(String(value||''));const reviewed=r.english||{};const rawAddress=r.address||[r.locality,r.district].filter(Boolean).join(' · ');const address=lang!=='el'&&hasGreek(rawAddress)?(reviewed.address||'Contact the office for address details'):rawAddress;
  const phone=r.phone?'<a class="tourist-information-phone" href="tel:'+escapeHTML(String(r.phone).replace(/[^+0-9]/g,''))+'">☎ '+escapeHTML(r.phone)+'</a>':'';
  const mapQuery=r.map_search||address||r.name||'';
  const words={fr:{info:'Informations',source:'Source à vérifier',map:'Carte'},en:{info:'Information',source:'Source to verify',map:'Map'}}[lang]||{info:'Information',source:'Source to verify',map:'Map'};const officeName=(lang!=='el'&&hasGreek(r.name)&&reviewed.name)?reviewed.name:r.name||'';const officeDescription=(lang!=='el'&&hasGreek(r.description)&&reviewed.description)?reviewed.description:r.description||'';return '<article class="tourist-information-card"><div class="tourist-information-card-top"><span>'+words.info+'</span><small>'+words.source+'</small></div><h4>'+escapeHTML(officeName)+'</h4><p>'+escapeHTML(officeDescription)+'</p>'+(address?'<p class="tourist-information-location">📍 '+escapeHTML(address)+'</p>':'')+'<div class="tourist-information-actions"><a href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(mapQuery)+'" target="_blank" rel="noopener noreferrer">'+words.map+' ↗</a>'+phone+'</div></article>';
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
  const visible=all.filter(r=>active==='all'||r._category===active);
  if(!visible.length){
   const empty=lang==='fr'?{title:'De nouvelles adresses arrivent bientôt',body:'Aucune adresse publiée dans cette catégorie pour le moment. Consultez la carte ou revenez plus tard.'}:{title:'More listings are on the way',body:'There are no published listings in this category for this area yet. Explore the map or check back later.'};results.innerHTML=`<div class="city-directory-empty"><strong>${empty.title}</strong><p>${empty.body}</p></div>`;
   return;
  }
  results.innerHTML=visible.map(r=>{
   const status=r.status||r.verification_status||'pending_verification';
   const hasGreek=value=>/[\u0370-\u03FF\u1F00-\u1FFF]/.test(String(value||''));
   // Curated registry records carry reviewed English fields. Read those fields
   // directly at render time so a CMS/base-language value cannot replace them.
   const reviewed=r.english||{};
   const rawName=(lang!=='el'&&hasGreek(r.name||r.title)&&reviewed.name)||((english&&reviewed.name)||r.name||r.title||'');
   const rawDescription=(lang!=='el'&&hasGreek(r.description||r.kind||r.listing_type)&&reviewed.description)||((english&&reviewed.description)||r.description||r.kind||r.listing_type||'');
   const locality=(lang!=='el'&&hasGreek(r.locality)&&reviewed.locality)?reviewed.locality:((english&&reviewed.locality)||r.locality);
   const district=(lang!=='el'&&hasGreek(r.district)&&reviewed.district)?reviewed.district:((english&&reviewed.district)||r.district);
   const rawLocation=[locality,r.area,district].filter(Boolean).join(' · ');
   // Only use a neutral fallback for partner entries that genuinely lack
   // an English version; curated attractions and places use reviewed copy above.
   const displayName=english&&hasGreek(rawName)?'Local listing':rawName;
   const desc=english&&hasGreek(rawDescription)?'English description coming soon. Please contact the provider for details.':(rawDescription||(lang!=='el'?'Local listing':'Τοπική καταχώριση'));
   const loc=lang!=='el'&&hasGreek(rawLocation)?'Contact the provider for location details':rawLocation;
   const mapQuery=r.map_search||[rawName,locality,district,'Cyprus'].filter(Boolean).join(' ');
   const category=cityDirectoryCategories.find(c=>c.id===r._category)?.[lang]||cityDirectoryCategories.find(c=>c.id===r._category)?.en||((english&&reviewed.kind)||r.kind)||(lang!=='el'?'Information':'Πληροφορία');const words=lang==='fr'?{partner:'Partenaire',source:'Source à vérifier',map:'Carte'}:{partner:'Partner',source:'Source to verify',map:'Map'};
   return `<article class="city-directory-card"><div class="city-directory-card-top"><span>${category}</span><small>${status==='published'?(lang==='el'?'Συνεργάτης':words.partner):(lang==='el'?'Πηγή προς επιβεβαίωση':words.source)}</small></div><h4>${escapeHTML(displayName)}</h4><p>${escapeHTML(desc)}</p>${loc?`<p class="city-record-location">📍 ${escapeHTML(loc)}</p>`:''}<div class="city-record-links"><a href="https://www.openstreetmap.org/search?query=${encodeURIComponent(mapQuery)}" target="_blank" rel="noopener noreferrer">${lang==='el'?'Χάρτης':words.map} ↗</a></div></article>`;
  }).join('');
 }
 draw();
}

function renderCities(){
 const grid=document.querySelector('#cityGrid');if(!grid)return;
 const order=['paphos','limassol','larnaca','nicosia','ayia-napa','protaras','kyrenia','troodos'];
 const orderedCities=[...order.map(id=>cities.find(c=>c.id===id)).filter(Boolean),...cities.filter(c=>!order.includes(c.id))];
 grid.innerHTML=orderedCities.map(c=>{
  const image=c.img?'<img src="'+escapeHTML(c.img)+'" alt="'+escapeHTML(cityText(c,'name'))+'" loading="lazy" decoding="async" onerror="this.remove();this.parentElement.classList.add(\'image-fallback\')">':'';
  return '<article class="city-card" data-city="'+escapeHTML(c.id)+'" tabindex="0" role="button" aria-label="Open '+escapeHTML(cityText(c,'name'))+' destination guide"><div class="city-image" style="background:'+(c.bg||fallback('#4d8aa8','#d7bd78'))+'">'+image+'</div><div class="content"><h3>📍 '+escapeHTML(cityText(c,'name'))+'</h3><p>'+escapeHTML(cityText(c,'type')||'Destination')+'</p><span class="tag">Open destination guide →</span></div></article>';
 }).join('');
 grid.querySelectorAll('[data-city]').forEach(el=>{el.addEventListener('click',()=>openCity(el.dataset.city));el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openCity(el.dataset.city)}})});

}
function openCity(id){const c=cities.find(x=>x.id===id);if(!c)return;const panel=document.querySelector('#destination');panel.dataset.cityId=id;renderTouristInformation(id);renderCityDirectory(id);panel.hidden=false;document.body.style.overflow='hidden';const hero=document.querySelector('#destHero');hero.style.background=c.img?`center/cover url('${c.img}')`:c.bg||fallback('#4d8aa8','#d7bd78');hero.style.backgroundColor='#477b78';const creditLink=document.querySelector('#destPhotoCredit');if(creditLink){creditLink.hidden=true;creditLink.textContent='';}document.querySelector('#destType').textContent=cityText(c,'type')||'Destination';document.querySelector('#destName').textContent=cityText(c,'name');document.querySelector('#destIntro').textContent=cityText(c,'intro');const source=document.querySelector('#destSource');if(source){source.hidden=!c.source_url;if(c.source_url)source.href=c.source_url;}document.querySelector('#destHistory').textContent=cityText(c,'history');document.querySelector('#destHighlights').replaceChildren(...(cityText(c,'highlights')||[]).map(x=>{const li=document.createElement('li');li.textContent=x;return li}));document.querySelector('#destBeaches').replaceChildren(...(cityText(c,'beaches')||[]).map(x=>{const li=document.createElement('li');li.textContent=x;return li}));document.querySelector('#destFood').textContent=cityText(c,'food')}
const VILLAGE_PHOTOS={
 lefkara:{image:commonsFile('2022 03 Pano Lefkara 1.jpg'),credit:'Photo: Qasinka · CC0',url:'https://commons.wikimedia.org/wiki/File:2022_03_Pano_Lefkara_1.jpg'},
 omodos:{image:commonsFile('Omodos, Cyprus (2).jpg'),credit:'Photo: Mercy · CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Omodos,_Cyprus_(2).jpg'},
 kakopetria:{image:commonsFile('Kakopetria village and Troodos Mountains in the background Republic of Cyprus.jpg'),credit:'Photo: Petros3 · CC BY-SA',url:'https://commons.wikimedia.org/wiki/File:Kakopetria_village_and_Troodos_Mountains_in_the_background_Republic_of_Cyprus.jpg'},
 platres:{image:commonsFile('Platres village (Cyprus).JPG'),credit:'Photo: AlekosCY · CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:Platres_village_(Cyprus).JPG'}
};
function renderVillages(records){
 const host=document.querySelector('#villageGrid');if(!host||!records.length)return;
 host.innerHTML=records.map(r=>{
  const slug=String(r.id||r.slug||r.name||'').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const photo=VILLAGE_PHOTOS[slug];
  const style=photo?' style="background-image:url(\''+photo.image+'\')"':'';
  const credit=photo?'<span class="village-photo-credit">'+photo.credit+'</span>':'';
  return '<article class="cms-village-card"><div class="mini-photo cms-village-photo '+(photo?slug:'')+'"'+style+' role="img" aria-label="'+escapeHTML(r.name)+' village photograph"></div><h3>'+escapeHTML(r.name)+'</h3><p>'+escapeHTML(r.description||[r.locality,r.district].filter(Boolean).join(' · '))+'</p>'+credit+(r.source_url?'<a href="'+escapeHTML(r.source_url)+'" target="_blank" rel="noopener noreferrer">Official information ↗</a>':'')+'</article>';
 }).join('');
}
async function loadHomepageCMS(){const lang=document.documentElement.lang||'en';try{const [destRes,villageRes]=await Promise.all([fetch(`/api/public/content?category=destination&lang=${encodeURIComponent(lang)}`,{headers:{Accept:'application/json'}}),fetch(`/api/public/content?category=village&lang=${encodeURIComponent(lang)}`,{headers:{Accept:'application/json'}})]);if(!destRes.ok||!villageRes.ok)throw new Error('CMS feed unavailable');const [destData,villageData]=await Promise.all([destRes.json(),villageRes.json()]);const published=Array.isArray(destData.records)?destData.records:[];for(const record of published){const id=String(record.id||'');if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)||!record.name)continue;const existing=cities.find(c=>c.id===id);const next={id,name:record.name,type:record.kind||'Destination',intro:record.description||'',history:'',highlights:[],beaches:[],food:'',locality:record.locality||'',district:record.district||'',source_url:record.source_url||'',bg:fallback('#477b78','#b8d8ca'),cms:true};if(existing)Object.assign(existing,{name:next.name,type:next.type,intro:next.intro,locality:next.locality,district:next.district,source_url:next.source_url,cms:true});else cities.push(next);const pin=Array.from(document.querySelectorAll('.cyprus-map [data-city]')).find(el=>el.dataset.city===id);if(pin){pin.textContent=record.name;pin.setAttribute('aria-label',`Open ${record.name} destination guide`)}}renderCities();renderVillages(Array.isArray(villageData.records)?villageData.records:[])}catch(error){/* Bundled city and village content remains available when the CMS is offline. */}}
function closeCity(){document.querySelector('#destination').hidden=true;document.body.style.overflow=''}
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
function doSearch(){const input=document.querySelector('#searchInput');const q=input.value.trim().toLowerCase();const cards=[...document.querySelectorAll('.city-card')];if(!q){cards.forEach(card=>card.classList.remove('hidden-search'));document.querySelector('#cities')?.scrollIntoView({behavior:'smooth',block:'start'});return}let found=false;cards.forEach(card=>{const c=cities.find(x=>x.id===card.dataset.city);const searchable=!!c?[c.name,cityEnglishNames[c.id]||'',...cityAliases(c.id),c.type,c.intro,c.locality||'',c.district||''].join(' ').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLocaleLowerCase():'';const query=q.normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');const ok=!!c&&searchable.includes(query);card.classList.toggle('hidden-search',!ok);if(ok)found=true});document.querySelector('#cities')?.scrollIntoView({behavior:'smooth',block:'start'});if(!found)alert(document.documentElement.lang==='el'?'Δεν βρέθηκε προορισμός. Δοκίμασε Λευκωσία, Λεμεσό, Λάρνακα, Πάφο, Αγία Νάπα, Κερύνεια ή Τρόοδος.':'No destination found. Try Nicosia, Limassol, Larnaca, Paphos, Ayia Napa, Kyrenia or Troodos.');}
renderCities();const languageSelect=document.querySelector('#lang');let initialLanguage='en';try{initialLanguage=localStorage.getItem('belovedCyprusLanguage')||'en'}catch(e){}if(languageSelect){languageSelect.value=i18n[initialLanguage]?initialLanguage:'en'}translate(languageSelect?.value||'en');loadHomepageCMS();loadBelovedCityDirectory();
document.querySelector('#closeDestination').onclick=closeCity;document.querySelector('#lang').onchange=e=>{translate(e.target.value);loadHomepageCMS();loadBelovedCityDirectory();const panel=document.querySelector('#destination');if(panel&&!panel.hidden&&panel.dataset.cityId)openCity(panel.dataset.cityId)};document.querySelector('#searchBtn').onclick=doSearch;document.querySelector('#searchInput').addEventListener('keydown',e=>{if(e.key==='Enter')doSearch()});document.querySelectorAll('.quick-pills [data-target]').forEach(b=>b.onclick=()=>openCity(b.dataset.target));document.querySelector('.menu-btn').onclick=()=>{const nav=document.querySelector('.nav');const opened=nav.classList.toggle('open');document.querySelector('.menu-btn').setAttribute('aria-expanded',String(opened))};document.querySelectorAll('.nav a').forEach(a=>a.onclick=()=>{document.querySelector('.nav').classList.remove('open');document.querySelector('.menu-btn')?.setAttribute('aria-expanded','false')});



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
  return `<article class="consular-card"><span class="mission-type">${m.kind}</span><h3>${m.country}</h3><p>${m.address}</p>${phone}${consular}${emergency}${email}${jurisdiction}<div class="mission-actions"><a href="${map}" target="_blank" rel="noopener">Directions ↗</a>${website}</div></article>`;
 }).join('');
}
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
 host.innerHTML=`<article class="emergency-hospital-card"><div><span class="hospital-badge">24/7 A&E</span><h4>${h.name}</h4><p>${h.address}</p><p class="hospital-phone">A&E: <a href="tel:${h.phone}">${h.phone}</a></p><small>${note}</small></div><div class="hospital-actions"><a class="call-hospital" href="tel:${h.phone}">Call A&E</a><a href="${map}" target="_blank" rel="noopener">Directions ↗</a></div></article>`;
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
  const open=()=>{panel.hidden=false;launcher.setAttribute('aria-expanded','true');input.focus();};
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
