const official='https://www.visitcyprus.com';
const items=[
{icon:'🥾',cat:'Φύση & πεζοπορία',title:'52 σηματοδοτημένα μονοπάτια της φύσης',scope:'Παγκύπρια',desc:'Το Υφυπουργείο Τουρισμού αναφέρει 52 σηματοδοτημένα μονοπάτια. Πριν από κάθε πεζοπορία έλεγξε μήκος, βαθμό δυσκολίας, κατάσταση διαδρομής και καιρό από την επίσημη πηγή.',url:official+'/el/el-anakalypste-ten-kypro/el-physe-el-anakalypste-ten-kypro/el-monopatia-tes-physes-el-physe-el-anakalypste-ten-kypro/'},
{icon:'🍷',cat:'Οινικός τουρισμός',title:'Επτά επίσημες οινικές διαδρομές',scope:'Λεμεσός · Πάφος · Λάρνακα · Λευκωσία · Τρόοδος',desc:'Οι διαδρομές συνδέουν αμπελουργικές περιοχές, χωριά, οινοποιεία και μουσεία κρασιού. Η επίσκεψη σε κάθε οινοποιείο χρειάζεται επιβεβαίωση ωραρίου και κράτησης.',url:official+'/el/el-anakalypste-ten-kypro/el-agrotikes-topothesies-el-places-to-go-el-anakalypste-ten-kypro/wine-routes-rural-el/',details:['Βουνί Παναγιάς – Αμπελίτης','Κοιλάδα Διαρίζου','Κουμανταρία','Κρασοχώρια Λεμεσού','Λαόνα – Ακάμας','Ορεινή Λάρνακα – Λευκωσία','Πιτσιλιά']},
{icon:'⛪',cat:'Πολιτισμός & θρησκεία',title:'Θρησκευτικές διαδρομές',scope:'Σε όλη την Κύπρο',desc:'Θρησκευτικά μνημεία, μοναστήρια, εκκλησίες και διαδρομές που συνδέονται με την ιστορία του Χριστιανισμού και άλλων θρησκευτικών κοινοτήτων του νησιού.',url:official+'/el/el-anakalypste-ten-kypro/el-religion-el-anakalypste-ten-kypro/'},
{icon:'🏺',cat:'Πολιτισμός & θρησκεία',title:'Πολιτιστικές διαδρομές και ξεναγήσεις',scope:'Ανά επαρχία και θεματική',desc:'Περιλαμβάνουν διαδρομές αρχαιότητας, βυζαντινής κληρονομιάς, δυτικής Κύπρου, ανατολικής Κύπρου και περιπάτους πόλεων.',url:official+'/el/el-anakalypste-ten-kypro/el-diadromes-el-anakalypste-ten-kypro/'},
{icon:'🤿',cat:'Αθλητισμός & θάλασσα',title:'Καταδυτικά σημεία και ναυάγια',scope:'Πρωταράς · Λάρνακα · Λεμεσός · Πάφος · Ακάμας',desc:'Ο επίσημος οδηγός περιλαμβάνει στοιχεία ανά σημείο: συντεταγμένες, μέγιστο βάθος, ορατότητα, πρόσβαση και ελάχιστη πιστοποίηση. Ενδεικτικά σημεία είναι το Green Bay, το Zenobia και το Elpida. Η καταδυτική δραστηριότητα απαιτεί κατάλληλη πιστοποίηση και έλεγχο συνθηκών.',url:'https://www.visitcyprus.com/files/CYPRUS_DIVE_SITES.pdf'},
{icon:'🛟',cat:'Αθλητισμός & θάλασσα',title:'Ασφαλής κατάδυση και πιστοποιημένες επιχειρήσεις',scope:'Παγκύπρια',desc:'Πριν από κράτηση, έλεγξε τις οδηγίες ασφάλειας και τον επίσημο κατάλογο πιστοποιημένων καταδυτικών επιχειρήσεων. Μην βασίζεσαι μόνο σε διαφημιστική καταχώριση.',url:official+'/el/el-anakalypste-ten-kypro/el-athletismos-proponese-el-anakalypste-ten-kypro/sports-diving-el/'},
{icon:'🚴',cat:'Αθλητισμός & θάλασσα',title:'Ποδηλατικές διαδρομές και υπαίθριος αθλητισμός',scope:'Παγκύπρια',desc:'Ποδηλασία, θαλάσσια σπορ, ιστιοπλοΐα, γκολφ, τρέξιμο και άλλες δραστηριότητες. Οι διαδρομές και οι υπηρεσίες πρέπει να ελέγχονται για εποχικούς περιορισμούς.',url:official+'/el/el-anakalypste-ten-kypro/el-diadromes-el-anakalypste-ten-kypro/'},
{icon:'👨‍👩‍👧‍👦',cat:'Οικογένεια',title:'Δραστηριότητες για οικογένειες',scope:'Ανά πόλη και περιοχή',desc:'Επίσημη θεματική ενότητα με πάρκα, παιδικές χαρές, υδροπάρκα, ζωολογικούς κήπους, δραστηριότητες περιπέτειας και χώρους για παιδιά. Παλαιότερες καταχωρίσεις μπορεί να έχουν αλλάξει· επιβεβαίωσε λειτουργία και ωράριο.',url:official+'/el/activities-for-families-cat-el/activities-for-families/'},
{icon:'♿',cat:'Προσβασιμότητα',title:'Προσβάσιμα σημεία και εγκαταστάσεις',scope:'Ανά επαρχία',desc:'Η επίσημη αναζήτηση επιτρέπει έλεγχο για στάθμευση ΑμεΑ, σήμανση, ράμπες, ανελκυστήρες, προσβάσιμα μπάνια, συστήματα επικοινωνίας και απτικές ή Braille πληροφορίες.',url:official+'/el/el-disabled-access-points/'},
{icon:'🏨',cat:'Πρακτικές πληροφορίες',title:'Επίσημος κατάλογος καταλυμάτων',scope:'Ανά επαρχία',desc:'Χρήσιμο σημείο εκκίνησης για αναζήτηση καταλυμάτων. Για το ESPERAR Cyprus θα διασταυρώνουμε κάθε επιχείρηση με την αρμόδια άδεια και τα τρέχοντα στοιχεία της.',url:official+'/el/el-accommodation/'},
{icon:'🧭',cat:'Πρακτικές πληροφορίες',title:'Αδειοδοτημένοι ξεναγοί',scope:'Ανά επαρχία και γλώσσα',desc:'Η επίσημη σελίδα διαθέτει αναζήτηση ξεναγών με φίλτρα επαρχίας και γλώσσας. Θα χρησιμοποιείται για έλεγχο επαγγελματικής ιδιότητας, όχι ως υποκατάστατο επικοινωνίας με τον ξεναγό.',url:official+'/el/el-tourist-guides/'},
{icon:'🧳',cat:'Πρακτικές πληροφορίες',title:'Ταξιδιωτικά γραφεία και οργανωτές ταξιδίων',scope:'Κύπρος και εξωτερικό',desc:'Επίσημες λίστες και εργαλεία αναζήτησης ταξιδιωτικών γραφείων και οργανωτών ταξιδίων. Έλεγχος άδειας και όρων πριν από οποιαδήποτε πληρωμή.',url:official+'/el/el-travel-agencies/'},
{icon:'🎟️',cat:'Εκδηλώσεις & ποιότητα',title:'Ημερολόγιο εκδηλώσεων',scope:'Παγκύπρια · ανά ημερομηνία',desc:'Το επίσημο ημερολόγιο καλύπτει πολιτιστικές, μουσικές, αθλητικές και κοινωνικές εκδηλώσεις. Θα εμφανίζονται μόνο εκδηλώσεις με μελλοντική ημερομηνία και ενεργή επίσημη πηγή.',url:official+'/el/events/'},
{icon:'🏅',cat:'Εκδηλώσεις & ποιότητα',title:'Σήματα πιστοποίησης και θεματικές ποιότητας',scope:'Παγκύπρια',desc:'Η επίσημη πύλη προβάλλει Γαλάζιες Σημαίες, μονοπάτια φύσης, Γεωπάρκο Τροόδους, Heartland of Legends, Χρωματιστά Χωριά, Κυπριακό Πρόγευμα, Vegan Friendly, Taste Cyprus, Κουμανδαρία, οινικές διαδρομές, θεματικά πάρκα και Χριστουγεννιάτικα Χωριά.',url:official+'/el/destination-labels/'},
{icon:'📍',cat:'Πρακτικές πληροφορίες',title:'Γραφεία Τουριστικών Πληροφοριών',scope:'Λευκωσία · Λεμεσός · Πλάτρες · Λάρνακα · Πάφος · Πόλις · Αγία Νάπα · Πρωταράς',desc:'Φυσικά σημεία εξυπηρέτησης επισκεπτών του Υφυπουργείου Τουρισμού. Τα τηλέφωνα και οι διευθύνσεις παρατίθενται παρακάτω.',url:official+'/el/useful-info/γραφεία-τουριστικών-πληροφοριών/'}
];
const offices=[
{name:'Λευκωσία',address:'Αριστοκύπρου 11, Λαϊκή Γειτονιά, 1011 Λευκωσία',phone:'+357 22674264'},
{name:'Λεμεσός',address:'Πλατεία Μιχάλη Κακογιάννη – Παλιό Λιμάνι, 3047 Λεμεσός',phone:'+357 25362756'},
{name:'Πάνω Πλάτρες',address:'Ολύμπου 4Γ, 4820 Πάνω Πλάτρες',phone:'+357 25421316'},
{name:'Λάρνακα – προσωρινός χώρος',address:'Οικία Ματέι, Οδός Ζήνωνος Κιτέως 3, 6023 Λάρνακα',phone:'+357 24644303',note:'Προσωρινή στέγαση λόγω ανακαίνισης· η δημοσιευμένη περίοδος φτάνει έως τα μέσα Δεκεμβρίου 2026. Επιβεβαίωσε τηλεφωνικά.'},
{name:'Πάφος',address:'Γωνία Δημητράκη Παπαμιλτιάδους 31 και Κωστάκη Καρνάβαλου 27, 8010 Πάφος',phone:'+357 26932841'},
{name:'Πόλις Χρυσοχούς',address:'Βασιλέως Στασιοίκου Α΄ 2, 8020 Πόλις Χρυσοχούς',phone:'+357 26322468'},
{name:'Αγία Νάπα',address:'Λεωφόρος Κρυού Νερού 12, 5330 Αγία Νάπα',phone:'+357 23721796'},
{name:'Πρωταράς – Παραλίμνι',address:'Πρωταρά 14, 5296 Πρωταράς – Παραλίμνι',phone:'+357 23832865'}
];
const norm=s=>String(s||'').toLocaleLowerCase('el').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const cards=document.getElementById('cards'),search=document.getElementById('search'),category=document.getElementById('category');

const experienceEnglish={
'52 σηματοδοτημένα μονοπάτια της φύσης':['52 marked nature trails','Nature & hiking','Across Cyprus','The Deputy Ministry of Tourism lists 52 marked trails. Before hiking, check distance, difficulty, trail conditions and weather using the official source.'],
'Επτά επίσημες οινικές διαδρομές':['Seven official wine routes','Wine tourism','Limassol · Paphos · Larnaca · Nicosia · Troodos','The routes connect wine-growing regions, villages, wineries and wine museums. Confirm opening hours and reservations with each winery.'],
'Θρησκευτικές διαδρομές':['Religious routes','Culture & religion','Across Cyprus','Explore religious monuments, monasteries, churches and sites connected with the history of Christianity and other faith communities on the island.'],
'Πολιτιστικές διαδρομές και ξεναγήσεις':['Cultural routes and guided tours','Culture & religion','By district and theme','Discover routes covering antiquity, Byzantine heritage, western and eastern Cyprus, and city walks.'],
'Καταδυτικά σημεία και ναυάγια':['Dive sites and shipwrecks','Sport & sea','Protaras · Larnaca · Limassol · Paphos · Akamas','The official guide provides coordinates, maximum depth, visibility, access and minimum certification for each site. Diving requires suitable certification and a check of sea conditions.'],
'Ασφαλής κατάδυση και πιστοποιημένες επιχειρήσεις':['Safe diving and certified operators','Sport & sea','Across Cyprus','Before booking, check safety guidance and the official list of certified diving operators. Do not rely on an advertisement alone.'],
'Ποδηλατικές διαδρομές και υπαίθριος αθλητισμός':['Cycling routes and outdoor sports','Sport & sea','Across Cyprus','Find cycling, water sports, sailing, golf, running and other outdoor activities. Check routes and services for seasonal restrictions.'],
'Δραστηριότητες για οικογένειες':['Family activities','Family','By town and area','Explore parks, playgrounds, water parks, zoos, adventure activities and places for children. Older listings may change, so confirm operation and opening hours.'],
'Προσβάσιμα σημεία και εγκαταστάσεις':['Accessible places and facilities','Accessibility','By district','The official search covers accessible parking, signage, ramps, lifts, accessible toilets, communication systems and tactile or Braille information.'],
'Επίσημος κατάλογος καταλυμάτων':['Official accommodation directory','Practical information','By district','Use the official directory as a starting point when searching for accommodation. Check each property’s current licence and details before booking.'],
'Αδειοδοτημένοι ξεναγοί':['Licensed tourist guides','Practical information','By district and language','Search the official guide directory by district and language. Confirm the guide’s professional status and contact details directly.'],
'Ταξιδιωτικά γραφεία και οργανωτές ταξιδίων':['Travel agencies and tour operators','Practical information','Cyprus and abroad','Use official lists and search tools for travel agencies and tour operators. Check licences and terms before making any payment.'],
'Ημερολόγιο εκδηλώσεων':['Events calendar','Events & quality','Across Cyprus · by date','The official calendar covers cultural, music, sports and community events. Check that the event date is in the future and that the official listing is still active.'],
'Σήματα πιστοποίησης και θεματικές ποιότητας':['Quality labels and themed experiences','Events & quality','Across Cyprus','Explore Blue Flag beaches, nature trails, Troodos Geopark, Heartland of Legends, Colourful Villages, Cypriot Breakfast, Taste Cyprus, Commandaria, wine routes and seasonal villages.'],
'Γραφεία Τουριστικών Πληροφοριών':['Tourist information offices','Practical information','Nicosia · Limassol · Platres · Larnaca · Paphos · Polis · Ayia Napa · Protaras','Visitor information offices operated by the Deputy Ministry of Tourism. Addresses and phone numbers are listed below.']
};
const experienceDetailsEnglish={
 'Επτά επίσημες οινικές διαδρομές':['Vouni Panagias – Ampelitis','Diarizos Valley','Commandaria','Limassol Wine Villages','Laona – Akamas','Mountainous Larnaca – Nicosia','Pitsilia']
};
const categoryEnglish={'Φύση & πεζοπορία':'Nature & hiking','Οινικός τουρισμός':'Wine tourism','Πολιτισμός & θρησκεία':'Culture & religion','Αθλητισμός & θάλασσα':'Sport & sea','Οικογένεια':'Family','Προσβασιμότητα':'Accessibility','Πρακτικές πληροφορίες':'Practical information','Εκδηλώσεις & ποιότητα':'Events & quality'};
const officeEnglish={'Λευκωσία':'Nicosia','Λεμεσός':'Limassol','Πάνω Πλάτρες':'Pano Platres','Λάρνακα – προσωρινός χώρος':'Larnaca – temporary location','Πάφος':'Paphos','Πόλις Χρυσοχούς':'Polis Chrysochous','Αγία Νάπα':'Ayia Napa','Πρωταράς – Παραλίμνι':'Protaras – Paralimni'};
const officeAddressEnglish={
'Λευκωσία':'11 Aristokyprou Street, Laiki Geitonia, 1011 Nicosia',
'Λεμεσός':'Michali Kakogianni Square – Old Port, 3047 Limassol',
'Πάνω Πλάτρες':'4G Olympus Street, 4820 Pano Platres',
'Λάρνακα – προσωρινός χώρος':'Matei House, 3 Zenonos Kiteos Street, 6023 Larnaca',
'Πάφος':'Corner of 31 Dimitraki Papamiltiadous Street and 27 Kostaki Karnavalou Street, 8010 Paphos',
'Πόλις Χρυσοχούς':'2 Vasileos Stasioikou I Street, 8020 Polis Chrysochous',
'Αγία Νάπα':'12 Kryou Nerou Avenue, 5330 Ayia Napa',
'Πρωταράς – Παραλίμνι':'14 Protaras Avenue, 5296 Protaras – Paralimni'
};
const englishMode=()=>document.documentElement.lang!=='el';

function render(){
 const q=norm(search.value.trim()),c=category.value;
 const found=items.filter(x=>{const en=experienceEnglish[x.title]||[];const enDetails=experienceDetailsEnglish[x.title]||[];return (!c||x.cat===c)&&(!q||norm([x.title,x.desc,x.scope,x.cat,(x.details||[]).join(' '),...en,...enDetails].join(' ')).includes(q));});
 const view=found.map(x=>{const baseTitle=experienceEnglish[x.title]?x.title:(Object.keys(experienceEnglish).find(key=>experienceEnglish[key][0]===x.title)||x.title),en=experienceEnglish[baseTitle];return {...x,title:englishMode()&&en?en[0]:x.title,cat:englishMode()?(categoryEnglish[x.cat]||x.cat):x.cat,scope:englishMode()&&en?en[2]:x.scope,desc:englishMode()&&en?en[3]:x.desc,details:englishMode()&&experienceDetailsEnglish[baseTitle]?experienceDetailsEnglish[baseTitle]:x.details};});
 document.getElementById('count').textContent=englishMode()?found.length+' of '+items.length+' topics':found.length+' από '+items.length+' θεματικές ενότητες';
 cards.innerHTML=view.map(x=>'<article class="card"><span class="card-icon">'+x.icon+'</span><div class="meta"><span class="tag">'+x.cat+'</span><span class="scope">'+x.scope+'</span></div><h3>'+x.title+'</h3><p>'+x.desc+'</p>'+(x.details?'<ul>'+x.details.map(v=>'<li>'+v+'</li>').join('')+'</ul>':'')+'<a href="'+x.url+'" target="_blank" rel="noopener">'+(englishMode()?'Official information':'Επίσημες πληροφορίες')+' ↗</a></article>').join('')||(englishMode()?'<p>No results found.</p>':'<p>Δεν βρέθηκαν αποτελέσματα.</p>');
}
function applyStaticLanguage(){
 const en=englishMode();
 const set=(selector,value)=>{const el=document.querySelector(selector);if(el)el.textContent=value;};
 set('.translation-note',en?'Interface labels are translated. Some place names and source descriptions are shown in their original language where no reviewed translation is available.':'Οι ετικέτες διεπαφής μεταφράζονται. Ορισμένα ονόματα και περιγραφές πηγών εμφανίζονται στην αρχική τους γλώσσα όταν δεν υπάρχει ελεγμένη μετάφραση.');
 set('.hero .eyebrow',en?'OFFICIAL CYPRUS TOURISM SOURCES':'ΕΠΙΣΗΜΕΣ ΠΗΓΕΣ ΚΥΠΡΙΑΚΟΥ ΤΟΥΡΙΣΜΟΥ');
 set('.hero h1',en?'Discover more experiences in Cyprus':'Ανακάλυψε περισσότερες εμπειρίες στην Κύπρο');
 set('.hero > p',en?'Explore official tourism themes: nature trails, wine and cultural routes, religious tourism, diving, family activities, accessibility and practical information.':'Εξερεύνησε επίσημες θεματικές τουρισμού: μονοπάτια, οινικές και πολιτιστικές διαδρομές, θρησκευτικό τουρισμό, καταδύσεις, οικογενειακές δραστηριότητες, προσβασιμότητα και πρακτικές πληροφορίες.');
 set('.hero-note b',en?'Accuracy policy':'Πολιτική ακρίβειας');
 set('.hero-note span',en?'Information is organised from official sources. Confirm opening hours, prices, operation and availability directly before visiting.':'Οι πληροφορίες οργανώνονται από επίσημες πηγές. Επιβεβαίωσε ωράρια, τιμές, λειτουργία και διαθεσιμότητα πριν από την επίσκεψη.');
 set('.section-head .eyebrow',en?'DISCOVER & PLAN':'ΑΝΑΚΑΛΥΨΕ & ΣΧΕΔΙΑΣΕ');
 set('.section-head h2',en?'Experiences and themed routes':'Εμπειρίες και θεματικές διαδρομές');
 set('.section-head > p',en?'Choose a category or search for an experience. Links lead to the relevant official pages.':'Επίλεξε κατηγορία ή αναζήτησε μια εμπειρία. Οι σύνδεσμοι οδηγούν στις αντίστοιχες επίσημες σελίδες.');
 const labels=en?['All categories','Nature & hiking','Wine tourism','Culture & religion','Sport & sea','Family','Accessibility','Practical information','Events & quality']:['Όλες οι κατηγορίες','Φύση & πεζοπορία','Οινικός τουρισμός','Πολιτισμός & θρησκεία','Αθλητισμός & θάλασσα','Οικογένεια','Προσβασιμότητα','Πρακτικές πληροφορίες','Εκδηλώσεις & ποιότητα'];
 [...category.options].forEach((o,i)=>{if(labels[i])o.textContent=labels[i];});
 set('#offices .section-head h2',en?'Tourist information offices':'Γραφεία Τουριστικών Πληροφοριών');
 set('#offices .section-head > p',en?'Details published by the Deputy Ministry of Tourism. Confirm before travelling, as locations and hours may change.':'Στοιχεία που δημοσιεύει το Υφυπουργείο Τουρισμού. Επιβεβαίωσε πριν μεταβείς, καθώς χώροι και ωράρια ενδέχεται να αλλάζουν.');
 set('.office-alert',en?'Larnaca note: The official page lists a temporary office at Matei House, 3 Zenonos Kiteos Street, from 15 April 2026 until mid-December 2026 due to renovation. Call before visiting.':'Σημείωση για Λάρνακα: Η επίσημη σελίδα αναφέρει προσωρινή στέγαση του γραφείου στην Οικία Ματέι από 15/4/2026 έως τα μέσα Δεκεμβρίου 2026 λόγω ανακαίνισης. Τηλεφώνησε πριν την επίσκεψη.');
 const sourceLine=document.querySelector('.source-line');if(sourceLine)sourceLine.innerHTML=en?'Source and updates: <a href="https://www.visitcyprus.com/el/useful-info/γραφεία-τουριστικών-πληροφοριών/" target="_blank" rel="noopener">Official Tourist Information Offices page ↗</a>':'Πηγή και πιθανές ενημερώσεις: <a href="https://www.visitcyprus.com/el/useful-info/γραφεία-τουριστικών-πληροφοριών/" target="_blank" rel="noopener">Επίσημη σελίδα Γραφείων Τουριστικών Πληροφοριών ↗</a>';
 const searchInput=document.getElementById('search');if(searchInput)searchInput.placeholder=en?'e.g. Akamas, wine, diving':'π.χ. Ακάμας, κρασί, κατάδυση';
 set('.quality .eyebrow',en?'TRUST & VERIFICATION':'ΑΞΙΟΠΙΣΤΙΑ & ΕΠΑΛΗΘΕΥΣΗ');
 set('.quality h2',en?'How we use official information':'Πώς θα χρησιμοποιούμε τις επίσημες πληροφορίες');
 set('.quality p',en?'Visit Cyprus is a reference for tourism themes and visitor information. Business details, licences, hours and services should also be checked with the relevant authority or provider. Inclusion in this guide does not itself mean certification or endorsement.':'Το Visit Cyprus είναι πηγή αναφοράς για θεματικές και τουριστικές πληροφορίες. Για στοιχεία επιχειρήσεων, άδειες, ωράρια και υπηρεσίες θα ελέγχουμε και την αρμόδια αρχή ή τον ίδιο τον πάροχο. Η παρουσία σε αυτόν τον οδηγό δεν ισοδυναμεί από μόνη της με πιστοποίηση ή έγκριση.');
 const footer=document.querySelector('footer');if(footer)footer.innerHTML=en?'© 2026 ESPERAR Cyprus · Visitor guide · <a href="index.html">Home</a>':'© 2026 ESPERAR Cyprus · Οδηγός επισκεπτών · <a href="index.html">Αρχική</a>';
}
function renderOffices(){
 document.getElementById('officeGrid').innerHTML=offices.map(o=>'<article class="office"><h3>'+(englishMode()?(officeEnglish[o.name]||o.name):o.name)+'</h3><p>'+(englishMode()?(officeAddressEnglish[o.name]||o.address):o.address)+'</p>'+(o.phone?'<p><b>'+(englishMode()?'Phone:':'Τηλέφωνο:')+'</b> <a href="tel:'+o.phone.replaceAll(' ','')+'">'+o.phone+'</a></p>':'')+(o.note?'<p class="note">'+(englishMode()&&o.name==='Λάρνακα – προσωρινός χώρος'?'Temporary location due to renovation; the published period runs until mid-December 2026. Please confirm by phone.':o.note)+'</p>':'')+'<p><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(o.address+', Cyprus')+'">'+(englishMode()?'Map directions':'Οδηγίες χάρτη')+' ↗</a></p></article>').join('');
}
search.addEventListener('input',render);category.addEventListener('change',render);document.getElementById('reset').addEventListener('click',()=>{search.value='';category.value='';render();});
render();renderOffices();applyStaticLanguage();
const cmsSafe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function applyPublishedExperiences(){
 try{
  const lang=localStorage.getItem('belovedCyprusLanguage')||document.documentElement.lang||'el';
  const [expRes,officeRes]=await Promise.all([
   fetch(`/api/public/content?category=experience&lang=${encodeURIComponent(lang)}`,{headers:{Accept:'application/json'}}),
   fetch(`/api/public/content?category=tourist_information_office&lang=${encodeURIComponent(lang)}`,{headers:{Accept:'application/json'}})
  ]);
  if(expRes.ok){const data=await expRes.json();const hidden=new Set(data.hiddenIds||[]),hiddenNames=new Set(data.hiddenNames||[]);for(let i=items.length-1;i>=0;i--)if(hidden.has(items[i].id)||hiddenNames.has(items[i].title))items.splice(i,1);for(const r of data.records||[]){const item={id:r.id,icon:'📍',cat:cmsSafe(r.kind||'Πληροφορίες'),title:cmsSafe(r.name),scope:cmsSafe(r.coverage_scope||[r.locality,r.district].filter(Boolean).join(' · ')||'Κύπρος'),desc:cmsSafe(r.description),url:cmsSafe(r.source_url||official)};const i=items.findIndex(x=>x.id===r.id||x.title===r.base_name);if(i>=0){const prior=items[i],merged={...prior,...item};if(lang==="en"&&experienceEnglish[prior.title]){const hasGreek=value=>/[\u0370-\u03ff\u1f00-\u1fff]/.test(String(value||""));for(const field of ["title","cat","scope","desc"])if(hasGreek(item[field]))merged[field]=prior[field];}items[i]=merged}else items.push({...item,details:[]})}}
  if(officeRes.ok){const data=await officeRes.json();const hidden=new Set(data.hiddenIds||[]),hiddenNames=new Set(data.hiddenNames||[]);for(let i=offices.length-1;i>=0;i--)if(hidden.has(offices[i].id)||hiddenNames.has(offices[i].name))offices.splice(i,1);for(const r of data.records||[]){const item={id:r.id,name:cmsSafe(r.name),address:cmsSafe(r.address||r.locality||''),phone:cmsSafe(r.phone||''),note:cmsSafe(r.description||'')};const i=offices.findIndex(x=>x.id===r.id||x.name===r.base_name);if(i>=0){const prior=offices[i],merged={...prior,...item};if(lang==="en"&&/[\u0370-\u03ff\u1f00-\u1fff]/.test(String(item.name||""))&&officeEnglish[prior.name])merged.name=prior.name;if(lang==="en"&&/[\u0370-\u03ff\u1f00-\u1fff]/.test(String(item.note||""))&&prior.note&&/[A-Za-z]/.test(prior.note))merged.note=prior.note;offices[i]=merged}else offices.push(item)}}
  const categorySelect=document.getElementById('category'),known=new Set([...categorySelect.options].map(o=>o.value));for(const label of [...new Set(items.map(x=>x.cat))])if(label&&!known.has(label)){const o=document.createElement('option');o.value=label;o.textContent=label;categorySelect.appendChild(o)}
  render();renderOffices();applyStaticLanguage();
 }catch(error){console.warn('Published experience content unavailable; using bundled directory.',error)}
}
applyPublishedExperiences();document.addEventListener('beloved:languagechange',()=>{render();renderOffices();applyStaticLanguage();applyPublishedExperiences();});
