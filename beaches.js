/* ESPERAR Cyprus – beach directory.
   Blue Flag status is based on the 2026 awards announcement (12 June 2026).
   Accessibility details are explicitly dated to the Deputy Ministry of Tourism 2025 guide.
   Locality is the physical town/community/coastal area, not just the district.
*/
const BLUE_FLAG_2026 = 'Blue Flag 2026';
const ACCESS_GUIDE = 'Deputy Ministry of Tourism – Accessible Cyprus, 2025';
const PHOTO_CACHE_KEY='esperar-cyprus-commons-photos-v4';
const photoMemory=new Map(),photoPending=new Map(),photoCredits=new Map();
let savedPhotoCache={};try{savedPhotoCache=JSON.parse(localStorage.getItem(PHOTO_CACHE_KEY)||'{}')||{};}catch(e){}
const photoText=s=>String(s||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
function commonsPhotoMatchScore(title,query){
 const clean=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const ignored=new Set(['cyprus','beach','beaches','coast','coastal','historic','history','attraction','landmark','park','national','forest','view','views','photo','image','the','of','and','at','in','on','by','near','greco','roman','archaeology','archaeological','site','settlement','ancient','monument','monuments','ruins','island']);
 const wanted=clean(query).split(/\s+/).filter(token=>token.length>2&&!ignored.has(token));
 const available=new Set(clean(title).split(/\s+/));
 const matches=wanted.filter(token=>available.has(token)).length;
 return {matches,ratio:wanted.length?matches/wanted.length:0,area:0,wanted:wanted.length};
}
async function findCommonsPhoto(query){
 const key=String(query||'').trim();if(photoMemory.has(key))return photoMemory.get(key);if(savedPhotoCache[key]){photoMemory.set(key,savedPhotoCache[key]);return savedPhotoCache[key];}if(photoPending.has(key))return photoPending.get(key);
 const task=(async()=>{const params=new URLSearchParams({action:'query',generator:'search',gsrsearch:key,gsrnamespace:'6',gsrlimit:'6',prop:'imageinfo',iiprop:'url|extmetadata',iiurlwidth:'1100',format:'json',origin:'*'});const response=await fetch('https://commons.wikimedia.org/w/api.php?'+params.toString(),{headers:{Accept:'application/json'}});if(!response.ok)throw new Error('Commons search failed');const data=await response.json();const candidates=Object.values(data.query?.pages||{}).map(page=>{const info=page.imageinfo?.[0];if(!info||!(info.thumburl||info.url)||+(info.width||0)<700||+(info.height||0)<450)return null;const score=commonsPhotoMatchScore(page.title,key);score.area=(info.width||0)*(info.height||0);return {page,score};}).filter(x=>x&&x.score.matches>=Math.min(2,x.score.wanted)&&x.score.ratio>=0.65).sort((a,b)=>b.score.ratio-a.score.ratio||b.score.matches-a.score.matches||b.score.area-a.score.area);const page=candidates[0]?.page;if(!page)return null;const info=page.imageinfo[0],meta=info.extmetadata||{};const photo={image:info.thumburl||info.url,page:info.descriptionurl||('https://commons.wikimedia.org/wiki/'+encodeURIComponent(page.title.replace(/ /g,'_'))),title:page.title,artist:photoText(meta.Artist?.value||meta.Credit?.value||'Wikimedia Commons contributor'),license:photoText(meta.LicenseShortName?.value||'See file page')};photoMemory.set(key,photo);savedPhotoCache[key]=photo;try{localStorage.setItem(PHOTO_CACHE_KEY,JSON.stringify(savedPhotoCache));}catch(e){}return photo;})().catch(error=>{console.warn('Photo lookup failed:',key,error);return null;}).finally(()=>photoPending.delete(key));photoPending.set(key,task);return task;
}
function addPhotoCredit(photo){if(!photo||!photo.page||photoCredits.has(photo.page))return;photoCredits.set(photo.page,photo);let details=document.getElementById('photoCredits');if(!details){details=document.createElement('details');details.id='photoCredits';details.className='photo-credits';details.innerHTML='<summary>'+(document.documentElement.lang==='el'?'Φωτογραφίες και άδειες χρήσης':'Photo credits & licences')+'</summary><ul></ul>';const footer=document.querySelector('footer');(footer?.parentNode||document.body).insertBefore(details,footer||null);}const li=document.createElement('li'),link=document.createElement('a');link.href=photo.page;link.target='_blank';link.rel='noopener';link.textContent=document.documentElement.lang==='el'?'Λεπτομέρειες φωτογραφίας και άδειας':'Photo and licence details';li.append(document.createTextNode(photo.title+' — '+photo.artist+' — '+photo.license+' · '),link);details.querySelector('ul').appendChild(li);}
async function loadDirectoryPhotos(items,kind){let cursor=0;const worker=async()=>{while(cursor<items.length){const item=items[cursor++];const id=String(item.id||''),card=[...document.querySelectorAll('[data-photo-id]')].find(el=>el.dataset.photoId===id),img=card?.querySelector('img');if(!img||img.dataset.loaded==='1')continue;img.dataset.loaded='1';const query=String(item.photoQuery||item.map||((item.name||'')+' '+(item.locality||'')+' Cyprus')).trim();let photo=(kind==='beach'?BEACH_STATIC_PHOTOS[id]:null)||await findCommonsPhoto(query);if(!photo)photo=await findCommonsPhoto(String(item.name||'')+' '+String(item.locality||'')+' Cyprus '+(kind==='beach'?'coast beach':'historic attraction landmark'));if(!photo){img.dataset.loaded='';continue;}if(!document.body.contains(img))continue;img.alt=item.name||query;img.onload=()=>{card.classList.add('has-photo');card.classList.remove('photo-pending');};img.onerror=()=>{img.remove();card.classList.remove('has-photo');card.classList.remove('photo-pending');};img.src=photo.image;addPhotoCredit(photo);}};await Promise.all(Array.from({length:4},worker));}
const BEACH_STATIC_PHOTOS={
 'fig-tree':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Fig_Tree_Bay.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Fig_Tree_Bay.jpg',title:'Fig Tree Bay.jpg',artist:'Catauggie',license:'CC BY-SA 4.0'},
 'nissi':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Nissi_Beach_at_Ayia_Napa,_Cyprus_-_panoramio.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Nissi_Beach_at_Ayia_Napa,_Cyprus_-_panoramio.jpg',title:'Nissi Beach at Ayia Napa, Cyprus - panoramio.jpg',artist:'Dmitry Panov',license:'CC BY 3.0'},
 'konnos':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Konnos_Beach_1.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Konnos_Beach_1.jpg',title:'Konnos Beach 1.jpg',artist:'kallerna',license:'CC BY-SA 4.0'},
 'coral-bay':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Coral_Bay_Pegeia.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Coral_Bay_Pegeia.jpg',title:'Coral Bay Pegeia.jpg',artist:'David Bull Liverpool',license:'CC0 1.0'},
 'mackenzie':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Mackenzie%2C_Larnaca%2C_Cyprus_-_panoramio.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Mackenzie,_Larnaca,_Cyprus_-_panoramio.jpg',title:'Mackenzie, Larnaca, Cyprus - panoramio.jpg',artist:'Andris Malygin',license:'CC BY 3.0'},
 'finikoudes':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Foinikoudes_beach_in_Larnaca_Republic_of_Cyprus.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Foinikoudes_beach_in_Larnaca_Republic_of_Cyprus.jpg',title:'Foinikoudes beach in Larnaca Republic of Cyprus.jpg',artist:'Petros3',license:'CC BY-SA 3.0'},
 'lara':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Lara_Beach%2C_Akamas_Peninsula%2C_Cyprus_-_panoramio_%281%29.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Lara_Beach,_Akamas_Peninsula,_Cyprus_-_panoramio_(1).jpg',title:'Lara Beach, Akamas Peninsula, Cyprus - panoramio (1).jpg',artist:'Dm Bsg',license:'CC BY 3.0'},
 'latchi':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Latchi_beach_9737_-_panoramio.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Latchi_beach_9737_-_panoramio.jpg',title:'Latchi beach 9737 - panoramio.jpg',artist:'Paul Lakin',license:'CC BY 3.0'},
 'pissouri':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Pissouri_Beach.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Pissouri_Beach.jpg',title:'Pissouri Beach.jpg',artist:'Valentina Powers',license:'CC BY 2.0'},
 'kourion-beach':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Kourion_Beach_Cyprus.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Kourion_Beach_Cyprus.jpg',title:'Kourion Beach Cyprus.jpg',artist:'Radosław Botev',license:'CC BY 3.0 PL'},
 'makronissos':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/03_Cyprus_beach_-_Makronissos_Beach_in_Ayia_Napa_-_sandy_Cyprus_beach_-_Zypern_Urlaubsgebiet.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:03_Cyprus_beach_-_Makronissos_Beach_in_Ayia_Napa_-_sandy_Cyprus_beach_-_Zypern_Urlaubsgebiet.jpg',title:'03 Cyprus beach - Makronissos Beach in Ayia Napa - sandy Cyprus beach - Zypern Urlaubsgebiet.jpg',artist:'Marek Ślusarczyk',license:'CC BY 3.0'},
 'agia-thekla':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/02_Cyprus_vacation%2C_sandy_beach_of_Ayia_Thekla%2C_Sotira%2C_Cyprus.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:02_Cyprus_vacation,_sandy_beach_of_Ayia_Thekla,_Sotira,_Cyprus.jpg',title:'02 Cyprus vacation, sandy beach of Ayia Thekla, Sotira, Cyprus.jpg',artist:'Marek Ślusarczyk',license:'CC BY 3.0'},
 'vathia-gonia':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Vathia_Gonia_Beach_in_November_2021.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Vathia_Gonia_Beach_in_November_2021.jpg',title:'Vathia Gonia Beach in November 2021.jpg',artist:'Marsupium',license:'CC0 1.0'},
 'dasoudi':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/YermasoyiaBeach-Dasoudi_1247.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:YermasoyiaBeach-Dasoudi_1247.jpg',title:'YermasoyiaBeach-Dasoudi 1247.jpg',artist:'DrReload',license:'CC BY-SA 4.0'},
 'ladys-mile':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Lady_Mile_Beach_-_panoramio_%281%29.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Lady_Mile_Beach_-_panoramio_(1).jpg',title:'Lady Mile Beach - panoramio (1).jpg',artist:'Ray Ok',license:'CC BY 3.0'},
 'kapparis':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Kapparis_Beach_Cyprus_%2843722873931%29.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Kapparis_Beach_Cyprus_(43722873931).jpg',title:'Kapparis Beach Cyprus (43722873931).jpg',artist:'dronepicr',license:'CC BY 2.0'},
 'pernera-pro':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Pernera_beach_Cyprus_%2843675191702%29.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Pernera_beach_Cyprus_(43675191702).jpg',title:'Pernera beach Cyprus (43675191702).jpg',artist:'dronepicr',license:'CC BY 2.0'},
 'glyki-nero':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Glyki_Nero_Beach%2C_Agia_Napa%2C_Cyprus.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Glyki_Nero_Beach,_Agia_Napa,_Cyprus.jpg',title:'Glyki Nero Beach, Agia Napa, Cyprus.jpg',artist:'Fry72, Karel Frydrýšek',license:'CC BY-SA 4.0'},
 'limnara':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Agia-napa-limnara-beach.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Agia-napa-limnara-beach.jpg',title:'Agia-napa-limnara-beach.jpg',artist:'Mboesch',license:'CC BY-SA 4.0'},
 'katsarka':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Katsarka_Beach_in_November_2021.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Katsarka_Beach_in_November_2021.jpg',title:'Katsarka Beach in November 2021.jpg',artist:'Marsupium',license:'CC0 1.0'},
 'pernera-ayia':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Pernera_Beach_in_November_2021.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Pernera_Beach_in_November_2021.jpg',title:'Pernera Beach in November 2021.jpg',artist:'Marsupium',license:'CC0 1.0'},
 'landa':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Landa_Golden_Beach_-_Ayia_Napa_-_panoramio.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Landa_Golden_Beach_-_Ayia_Napa_-_panoramio.jpg',title:'Landa Golden Beach - Ayia Napa - panoramio.jpg',artist:'ant0ni0c',license:'CC BY-SA 3.0'},
 'loukkos-manti':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Loukkos_tou_Mandi_Beach.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Loukkos_tou_Mandi_Beach.jpg',title:'Loukkos tou Mandi Beach.jpg',artist:'Marsupium',license:'CC0 1.0'},
 'toxeftra':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Toxeftra_Beach_kz01.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Toxeftra_Beach_kz01.jpg',title:'Toxeftra Beach kz01.jpg',artist:'Krzysztof Ziarnek, Kenraiz',license:'CC BY-SA 4.0'},
 'white-river':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/White_River_Beach%2C_Peyia%2C_Cyprus_01.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:White_River_Beach,_Peyia,_Cyprus_01.jpg',title:'White River Beach, Peyia, Cyprus 01.jpg',artist:'Fry72, Karel Frydrýšek',license:'CC BY-SA 4.0'},
 'palaiokastro':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Venus_Beach_and_Coastal_Broadway_from_Tombs_of_the_Kings%2C_Cyprus.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Venus_Beach_and_Coastal_Broadway_from_Tombs_of_the_Kings,_Cyprus.jpg',title:'Venus Beach and Coastal Broadway from Tombs of the Kings, Cyprus.jpg',artist:'Fry72, Karel Frydrýšek',license:'CC BY-SA 4.0'},
 'alykes-paphos':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Alykes_Beach%2C_Paphos%2C_Cyprus_01.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Alykes_Beach,_Paphos,_Cyprus_01.jpg',title:'Alykes Beach, Paphos, Cyprus 01.jpg',artist:'Fry72, Karel Frydrýšek',license:'CC BY-SA 4.0'},
 'vrysoudi-a':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Vrysoudia_Beach%2C_Paphos%2C_Cyprus_2.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Vrysoudia_Beach,_Paphos,_Cyprus_2.jpg',title:'Vrysoudia Beach, Paphos, Cyprus 2.jpg',artist:'Fry72, Karel Frydrýšek',license:'CC BY-SA 4.0'},
 'vrysoudi-b':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Vrysoudia_II_Beach%2C_Paphos%2C_Cyprus_2.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Vrysoudia_II_Beach,_Paphos,_Cyprus_2.jpg',title:'Vrysoudia II Beach, Paphos, Cyprus 2.jpg',artist:'Fry72, Karel Frydrýšek',license:'CC BY-SA 4.0'},
 'pachyammos-1':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Pachyammos_A%27_Municipal_Beach%2C_Pafos%2C_Kypr_01.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Pachyammos_A%27_Municipal_Beach,_Pafos,_Kypr_01.jpg',title:'Pachyammos A\' Municipal Beach, Pafos, Kypr 01.jpg',artist:'Fry72, Karel Frydrýšek',license:'CC BY-SA 4.0'},
 'faros-paphos':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Paphos%2C_Cyprus_-_panoramio_%28108%29.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Paphos,_Cyprus_-_panoramio_(108).jpg',title:'Paphos, Cyprus - panoramio (108).jpg',artist:'Dm Bsg',license:'CC BY 3.0'},
 'agia-triada':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Chypre_Agia_Trias_Trinity_Beach_13062014_-_panoramio.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Chypre_Agia_Trias_Trinity_Beach_13062014_-_panoramio.jpg',title:'Chypre Agia Trias Trinity Beach 13062014 - panoramio.jpg',artist:'rene boulay',license:'CC BY-SA 3.0'},
 'pantachou':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Agia-napa-beach-01.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Agia-napa-beach-01.jpg',title:'Agia-napa-beach-01.jpg',artist:'Mboesch',license:'CC BY-SA 4.0'},
 'vrysoudi-pro':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Vrysoudion%2C_Paralimni%2C_Cyprus_-_panoramio_%282%29.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Vrysoudion,_Paralimni,_Cyprus_-_panoramio_(2).jpg',title:'Vrysoudion, Paralimni, Cyprus - panoramio (2).jpg',artist:'Максим Улитин',license:'CC BY 3.0'},
 'kastella':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Kastella_Beach_-_panoramio.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Kastella_Beach_-_panoramio.jpg',title:'Kastella Beach - panoramio.jpg',artist:'Georgy Papantoniou',license:'CC BY 3.0'},
 'polis-municipal':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/PolisChrysochousBeach.JPG?width=1100',page:'https://commons.wikimedia.org/wiki/File:PolisChrysochousBeach.JPG',title:'PolisChrysochousBeach.JPG',artist:'Savvas Alexandrou',license:'CC BY-SA 4.0'},
 'governors':{image:'https://commons.wikimedia.org/wiki/Special:FilePath/Governor%27s_Beach%2C_Cyprus_-_panoramio_%2841%29.jpg?width=1100',page:'https://commons.wikimedia.org/wiki/File:Governor%27s_Beach,_Cyprus_-_panoramio_(41).jpg',title:'Governor’s Beach, Cyprus - panoramio (41).jpg',artist:'Dm Bsg',license:'CC BY 3.0'}
};
const BEACH_PHOTO_QUERIES={
 'akti-olympion-a':undefined,
 'akti-olympion-b':undefined,
 'columbia':undefined,
 'amathounta':undefined,
 'ama':undefined,
 'panagies':undefined,
 'melanda':undefined,
 'avdimou':undefined,
 'aoratoi':undefined,
 'kalymnos':undefined,
 'santa-barbara':undefined,
 'vouppa':undefined,
 'armonia':undefined,
 'aphrodite-agios-tychonas':undefined,
 'loures':undefined,
 'onisilos':undefined,
 'catella-limassol':undefined,
 'miami':undefined,
 'steratzia-dog':"Steratzia Dog Beach Kato Pyrgos Tylliria Cyprus coastline",
 'kassianes-spyros':"Kassianes Spyros Dog Beach south of Larnaca Airport Cyprus",
 'karavopetra-dog':"Karavopetra Dog Beach Monagroulli Limassol Cyprus",
 'prolimnos-dog':"Prolimnos Dog Beach west of Pissouri Limassol Cyprus",
 'aphrodite-neo-chorio':'Aphrodite Beach Neo Chorio Baths of Aphrodite Akamas Cyprus rocky pebble cove',
 'pitili':'Pitili Beach east of Platani river mouth Neo Chorio Paphos rocky bay Cyprus',
 'acheleia-dog':'Acheleia dog beach Ezousa river mouth northwest Paphos airport Cyprus shoreline',
 'timi-beach':'Timi Beach small bay near Paphos International Airport eucalyptus grove Cyprus',
 'kafizis':'Kafizis Maniki Beach Pegeia Agios Georgios Cyprus',
 'agios-georgios-fishermans-bay':'Agios Georgios Fishermans Bay beach fishing harbour Pegeia Cape Drepano Cyprus',
 'laourou':'Laourou Corallia Beach Pegeia Cyprus',
 'coral-bay':'Coral Bay Pegeia Cyprus beach',
 'kotsiatis':'Kotzias Beach Lemba Paphos Cyprus',
 'palaiokastro':'Venus Beach Tombs of the Kings Lighthouse coastal broadwalk Paphos Cyprus',
 'faros-paphos':'Faros Beach Kato Paphos Cyprus lighthouse',
 'municipal-baths':'Paphos Municipal Baths Cyprus',
 'alykes-paphos':'Alykes Beach Kato Paphos Cyprus',
 'vrysoudi-b':'Vrysoudia B Beach Paphos Cyprus',
 'vrysoudi-a':'Vrysoudia A Sodap Beach Paphos Cyprus',
 'pachyammos-1':'Pachyammos 1 Beach Paphos Cyprus',
 'pachyammos-2':'Pachyammos 2 Beach Paphos Cyprus',
 'polis-municipal':'Polis Chrysochous Municipal Beach Cyprus',
 'dasoudi-polis':'Camping Site Dasoudi Beach Polis Chrysochous Paphos Cyprus',
 'geroskipou-public':'Geroskipou Public Beach Cyprus',
 'mandria-municipal':'Mandria Municipal Beach Paphos Cyprus',
 'asprokremmos':'Asprokremmos Beach Kouklia Paphos Cyprus',
 'pissouri':'Pissouri Beach Cyprus bay',
 'kourion-beach':'Kourion Beach Episkopi Cyprus',
 'parekklisia':'Parekklisia Community Beach Cyprus',
 'governors':'Governor’s Beach Pentakomo Cyprus',
 'mackenzie':'Mackenzie Beach Larnaca Cyprus',
 'kastella':'Kastella Beach Larnaca Cyprus',
 'finikoudes':'Finikoudes Beach Larnaca Cyprus',
 'yiannades':'Yiannades Beach Oroklini Larnaca Cyprus',
 'agia-thekla':'Agia Thekla Beach Sotira Cyprus',
 'louma-ayia':'Louma Beach Ayia Napa Cyprus',
 'ziatzi':'Ziatzi Beach Ayia Napa Cyprus',
 'makronissos':'Makronissos Beach Ayia Napa Cyprus',
 'landa':'Landa Beach Ayia Napa Cyprus',
 'nissi-bay':'Nissi Bay Beach Ayia Napa Cyprus',
 'nissi':'Nissi Beach Ayia Napa Cyprus',
 'vathia-gonia':'Vathia Gonia Beach Ayia Napa Cyprus',
 'pernera-ayia':'Pernera Beach Ayia Napa Cyprus',
 'katsarka':'Katsarka Beach Ayia Napa Cyprus',
 'loukkos-manti':'Loukkos tou Manti Beach Ayia Napa Cyprus',
 'pantachou':'Pantachou Beach Ayia Napa Cyprus',
 'glyki-nero':'Glyki Nero Beach Ayia Napa Cyprus',
 'ammos-kambouri':'Ammos tou Kambouri Beach Ayia Napa Cyprus',
 'limnara':'Limnara Kermia Beach Ayia Napa Cyprus',
 'konnos':'Konnos Bay Protaras Cyprus beach',
 'nissia-gardens':'Nissia Gardens Beach Protaras Cyprus',
 'nisia':'Nisia Beach Protaras Cyprus',
 'vyzakia':'Vyzakia Beach Cavo Maris Protaras Cyprus',
 'lombardi':'Lombardi Beach Protaras Cyprus',
 'fig-tree':'Fig Tree Bay Protaras Cyprus beach',
 'vrysi-a':'Vrysi A Beach Protaras Cyprus',
 'vrysi-b':'Vrysi B Beach Protaras Cyprus',
 'vrysi-c':'Vrysi C Beach Protaras Cyprus',
 'vrysi-d':'Vrysi D Beach Protaras Cyprus',
 'pernera-pro':'Pernera Beach Protaras Cyprus',
 'louma-pro':'Louma Beach Golden Coast Pernera Protaras Cyprus',
 'mina':'Mina Beach Pernera Protaras Cyprus',
 'vrysoudi-pro':'Vrysoudia Beach Pernera Protaras Cyprus',
 'agia-triada':'Agia Triada Beach Paralimni Cyprus',
 'skoutarospilioi':'Skoutarospilioi Beach Protaras Cyprus',
 'kapparis':'Kapparis Beach Paralimni Cyprus',
 'armyropigado':'Armyropigado Beach Paralimni Cyprus',
 'hadjixenis-valley':'Hadjixenis Valley Beach Paralimni Cyprus',
 'glyfades':'Glyfades Beach Paralimni Cyprus',
 'glyki-nero-pro':'Glyki Nero Beach Protaras Cyprus',
 'potami':'Potami Potamia Dog Friendly Beach Kapparis Cyprus',
 'ladys-mile':'Lady’s Mile Beach Limassol Cyprus',
 'dasoudi':'Dasoudi Beach Germasogeia Limassol Cyprus',
 'latchi':'Latchi Beach Polis Chrysochous Cyprus',
 'lara':'Lara Beach Akamas Pegeia Cyprus',
 'toxeftra':'Toxeftra Beach Akamas Pegeia Cyprus',
 'paramali':'Paramali Beach Cyprus',
 'white-river':'White River Beach Pegeia Akamas Cyprus',
 'polys-latchi-cove':'Yialos Beach west of Latchi Harbour Cyprus',
 'xistarokampos':'Xistarokampos Beach Neo Chorio Akamas Cyprus',
 'chalavro':'Chalavro Beach Neo Chorio Polis Cyprus',
 'souli':'Souli Beach Neo Chorio Polis Cyprus',
 'akrotiri-pomou':'Akrotiri Pomou Koskinas Beach Pomos Cyprus',
 'argaka':'Argaka Beach Kato Argaka Cyprus',
 'limni':'Limni Beach Polis Argaka Cyprus former copper mine',
 'mavralis':'Mavralis Beach Argaka Cyprus',
 'ttakkas-bay':'Ttakkas Bay Neo Chorio Cyprus',
 'pomos-village':'Kanali Pomou Beach Pomos fishing shelter Cyprus',
 'pachyammos-tillyria':'Pachyammos Beach Tillyria Nicosia District Cyprus',
 'paradise-pomos':'Paradise Beach south of Pomos Tillyria Cyprus',
 'tpoulorotsos':'Tpoulorotsos Beach south of Pomos Cyprus',
 'omega-kato-pyrgos':'Omega Beach Pigenia Kato Pyrgos Cyprus',
 'apothikes-kato-pyrgos':'Apothikes Beach Kato Pyrgos Cyprus',
 'kryoneri-kato-pyrgos':'Kryoneri Beach Kato Pyrgos Cyprus',
 'karafa-kato-pyrgos':'Karafa Beach east of Kato Pyrgos fishing shelter Cyprus'
};
const beaches = [
 ["steratzia-dog","Παραλία Στερατζιά (Steratzia Dog Beach)","Κάτω Πύργος Τηλλυρίας – τοποθεσία Στερατζιά","Λευκωσία","Δεν επιβεβαιώνεται βράβευση Blue Flag 2026","Δεν αναφέρεται","Επίσημα καθορισμένη παραλία για λούσιμο σκύλων στην τοποθεσία Στερατζιά, εντός των ορίων του Κάτω Πύργου Τηλλυρίας. Η οριοθετημένη ζώνη είναι συγκεκριμένο τμήμα της ακτής· οι επισκέπτες πρέπει να ακολουθούν τις πινακίδες και τους ισχύοντες κανόνες για σκύλους.","Steratzia Dog Beach Kato Pyrgos Tylliria Cyprus coastline"],
 ["kassianes-spyros","Παραλία Κασσιανές (Spyros Dog Beach)","Λάρνακα – νότια του αεροδρομίου","Λάρνακα","Δεν επιβεβαιώνεται βράβευση Blue Flag 2026","Δεν αναφέρεται","Η καθορισμένη παραλία λουσίματος σκύλων στην περιοχή Κασσιανές, γνωστή και ως Spyros Beach, νότια του αεροδρομίου Λάρνακας. Ο Δήμος Λάρνακας έχει ανακοινώσει οργανωμένη λειτουργία της παραλίας κατά τη θερινή περίοδο· χρησιμοποιείται μόνο το ειδικά οριοθετημένο τμήμα.","Kassianes Spyros Dog Beach south of Larnaca Airport Cyprus"],
 ["karavopetra-dog","Παραλία Καραβόπετρα (Karavopetra Dog Beach)","Μοναγρούλλι – περιοχή Καραβόπετρα","Λεμεσός","Δεν επιβεβαιώνεται βράβευση Blue Flag 2026","Δεν αναφέρεται","Επίσημα καθορισμένη περιοχή λουσίματος σκύλων στην Καραβόπετρα, εντός των ορίων της κοινότητας Μοναγρουλλίου. Η θέση περιγράφεται κοντά στο Parklane και περιλαμβάνει βραχώδη σημεία που σχηματίζουν μικρές φυσικές πισίνες· απαιτείται προσοχή στις συνθήκες της θάλασσας.","Karavopetra Dog Beach Monagroulli Limassol Cyprus"],
 ["prolimnos-dog","Παραλία Πρόλιμνος (Prolimnos Dog Beach)","Πισσούρι – δυτικά της κοινότητας","Λεμεσός","Δεν επιβεβαιώνεται βράβευση Blue Flag 2026","Δεν αναφέρεται","Επίσημα καθορισμένη παραλία λουσίματος σκύλων δυτικά του Πισσουρίου. Η ακτή είναι απομονωμένη, με βότσαλα και πρόσβαση από χωμάτινο δρόμο· η θάλασσα μπορεί να έχει έντονο κυματισμό, γι’ αυτό χρειάζεται έλεγχος των συνθηκών πριν από την επίσκεψη.","Prolimnos Dog Beach west of Pissouri Limassol Cyprus"],
 ['aphrodite-neo-chorio','Παραλία Αφροδίτη (Aphrodite Beach)','Νέο Χωριό – περιοχή Λουτρών Αφροδίτης','Πάφος','Δεν επιβεβαιώνεται βράβευση Blue Flag 2026','Δεν αναφέρεται','Μικρή, απομονωμένη ακτή με βράχια και βότσαλα στην περιοχή Νέου Χωριού, κοντά στα Λουτρά της Αφροδίτης. Καταγράφεται ξεχωριστά ως Aphrodite Beach από τον τουριστικό οδηγό του Δήμου Ακάμα. Δεν πρέπει να συγχέεται με την παραλία Aphrodite στον Άγιο Τύχωνα της Λεμεσού. Η πρόσβαση, η κατάσταση της θάλασσας και οι παροχές χρειάζονται επιτόπια επιβεβαίωση.','Aphrodite Beach Neo Chorio Baths of Aphrodite Akamas Cyprus rocky pebble shore'],
 ['pitili','Παραλία Πιτίλι (Pitili Dog Beach)','Νέο Χωριό – ανατολικά των εκβολών του ποταμού Πλατανιά','Πάφος','Δεν επιβεβαιώνεται βράβευση Blue Flag 2026','Δεν αναφέρεται','Απομονωμένη, φυσική και βραχώδης ακτή ανατολικά των εκβολών του ποταμού Πλατανιά, εντός της κοινότητας Νέου Χωριού. Αναφέρεται ως καθορισμένη παραλία για σκύλους. Η πρόσβαση είναι δύσκολη, η ακτή έχει βράχια και πέτρες και η θάλασσα μπορεί να είναι επικίνδυνη· δεν πρέπει να παρουσιάζεται ως οργανωμένη ή εύκολη παραλία κολύμβησης. Να ελέγχονται οι τοπικές πινακίδες και οι ισχύοντες κανόνες πριν από την επίσκεψη.','Pitili dog beach east of Platani river mouth Neo Chorio Akamas Cyprus rocky coast'],
 ['acheleia-dog','Παραλία Αχέλειας (Acheleia Dog Beach)','Αχέλεια – εκβολές ποταμού Έζουσα, βορειοδυτικά του αεροδρομίου Πάφου','Πάφος','Δεν επιβεβαιώνεται βράβευση Blue Flag 2026','Δεν αναφέρεται','Καθορισμένη παραλία για σκύλους από την Κεντρική Επιτροπή Παραλιών. Βρίσκεται βορειοδυτικά του αεροδρομίου Πάφου, κοντά στις εκβολές του ποταμού Έζουσα, εντός των ορίων της κοινότητας Αχέλειας. Να μη συγχέεται με την παραλία Τίμης, που βρίσκεται ανατολικότερα. Οι επισκέπτες πρέπει να τηρούν τους κανόνες για λουρί, βιβλιάριο υγείας και καθαριότητα.','Acheleia designated dog beach Ezousa river mouth northwest Paphos airport Cyprus'],
 ['timi-beach','Παραλία Τίμης (Timi Beach)','Τίμη – ανατολικά του αεροδρομίου Πάφου','Πάφος','Δεν επιβεβαιώνεται βράβευση Blue Flag 2026','Δεν αναφέρεται','Μικρός φυσικός όρμος και παραλία κοντά στο αεροδρόμιο Πάφου, δίπλα στον ευκαλυπτώνα της Τίμης. Η επίσημη ποδηλατική διαδρομή Visit Cyprus περιγράφει ρητά το σημείο ως Timi beach. Δεν συγχέεται με τη μεγαλύτερη παράκτια ζώνη Τίμη–Μανδριών.','Timi Beach Paphos airport eucalyptus grove Cyprus'],
// Paphos district – 14 Blue Flag beaches
['kafizis','Παραλία Καφίζη (Kafizis / Maniki)','Πέγεια – Άγιος Γεώργιος','Πάφος','Blue Flag 2026','Μερική','Η παραλία είναι επίσης γνωστή ως Maniki. Βρίσκεται στην περιοχή Πέγειας–Αγίου Γεωργίου. Συντεταγμένες επίσημου Visit Cyprus: 34.894748, 32.323020. Ο οδηγός προσβασιμότητας 2025 την καταγράφει ως μερικώς προσβάσιμη.','Kafizis Maniki Beach Pegeia Agios Georgios Cyprus'],
['agios-georgios-fishermans-bay','Παραλία Αγίου Γεωργίου – Fisherman’s Bay','Πέγεια – Ακρωτήριο Δρέπανο, αλιευτικό καταφύγιο','Πάφος','Δεν επιβεβαιώνεται βράβευση Blue Flag 2026','Δεν αναφέρεται','Μικρή αμμώδης παραλία δίπλα στο αλιευτικό καταφύγιο Αγίου Γεωργίου, στο Ακρωτήριο Δρέπανο, βόρεια του Κόλπου Κοραλλίων. Η επίσημη τουριστική αρχή Πάφου την αναφέρει ως Fisherman’s Bay. Διακρίνεται από την παραλία Καφίζης / Maniki, η οποία βρίσκεται σε διαφορετικό σημείο της ακτής. Το καταφύγιο είναι καταγεγραμμένο από το Τμήμα Αλιείας ως αλιευτικό καταφύγιο.','Agios Georgios Fishermans Bay beach fishing harbour Pegeia Cape Drepano Cyprus'],
['laourou','Παραλία Λαούρου / Κοραλλιά (Laourou / Corallia)','Πέγεια – Κόλπος Κοραλλίων','Πάφος','Blue Flag 2026','Δεν αναφέρεται','Η Laourou είναι επίσης γνωστή ως Corallia Beach. Είναι ξεχωριστή καταχώριση από την κύρια παραλία Coral Bay, παρότι βρίσκεται δίπλα της.','Laourou Corallia Beach Pegeia Cyprus'],
['coral-bay','Κόλπος Κοραλλίων (Coral Bay)','Πέγεια','Πάφος','Blue Flag 2026','Πλήρης','Δημοφιλής αμμώδης κόλπος στην Πέγεια. Ο οδηγός προσβασιμότητας 2025 αναφέρει Seatrac και πλωτό αμαξίδιο.','Coral Bay Pegeia Cyprus'],
['kotsiatis','Παραλία Κοτζιά (Kotzias – Sandy Beach)','Λέμπα','Πάφος','Blue Flag 2026','Δεν αναφέρεται','Η επίσημη ονομασία Blue Flag είναι Kotzias. Η παραλία καταγράφεται στην περιοχή της Λέμπας.','Kotzias Beach Lemba Paphos Cyprus'],
['palaiokastro','Παραλία Venus (Venus Beach)','Πάφος – περιοχή Τάφων των Βασιλέων / Φάρου','Πάφος','Blue Flag 2026','Δεν αναφέρεται','Η παραλία Venus βρίσκεται στην παραλιακή ζώνη της Πάφου, κοντά στους Τάφους των Βασιλέων και στον παραλιακό πεζόδρομο του Φάρου. Η φωτογραφία της καταχώρισης απεικονίζει τη συγκεκριμένη ακτή από ψηλότερο σημείο. Δεν πρέπει να συγχέεται με τον αρχαιολογικό χώρο Maa–Palaiokastro στην περιοχή Coral Bay.','Venus Beach Tombs of the Kings Lighthouse coastal broadwalk Paphos Cyprus'],
['faros-paphos','Παραλία Φάρος','Πάφος – Κάτω Πάφος','Πάφος','Blue Flag 2026','Πλήρης','Παραλία κοντά στον φάρο της Πάφου. Ο οδηγός προσβασιμότητας 2025 αναφέρει πλωτό αμαξίδιο.','Faros Beach Paphos Cyprus'],
['municipal-baths','Δημοτικά Μπάνια Πάφου','Πάφος – Κάτω Πάφος','Πάφος','Blue Flag 2026','Πλήρης','Παραθαλάσσιο σημείο στο κέντρο της Πάφου. Ο οδηγός προσβασιμότητας 2025 αναφέρει πλωτό αμαξίδιο.','Paphos Municipal Baths Cyprus'],
['alykes-paphos','Παραλία Αλυκές','Πάφος – Κάτω Πάφος','Πάφος','Blue Flag 2026','Πλήρης','Παραλία στην τουριστική περιοχή της Κάτω Πάφου. Ο οδηγός προσβασιμότητας 2025 αναφέρει πλωτό αμαξίδιο.','Alykes Beach Paphos Cyprus'],
['vrysoudi-b','Παραλία Βρυσούδια Β΄','Πάφος – Κάτω Πάφος','Πάφος','Blue Flag 2026','Δεν αναφέρεται','Μέρος της παράκτιας ζώνης Βρυσούδια.','Vrysoudia B Beach Paphos Cyprus'],
['vrysoudi-a','Παραλία Βρυσούδια Α΄ (Sodap)','Πάφος – Κάτω Πάφος','Πάφος','Blue Flag 2026','Πλήρης','Παραλία κοντά στο λιμανάκι και στην τουριστική ζώνη της Πάφου. Ο οδηγός προσβασιμότητας 2025 αναφέρει πλωτό αμαξίδιο.','Vrysoudia A Sodap Beach Paphos Cyprus'],
['pachyammos-1','Παραλία Παχύαμμος 1','Πάφος – παραλιακή περιοχή','Πάφος','Blue Flag 2026','Μερική','Ο οδηγός προσβασιμότητας 2025 καταγράφει την Παχύαμμο ως μερικώς προσβάσιμη, χωρίς πρόσβαση μέχρι τη θάλασσα. Δεν διευκρινίζει αν αφορά το τμήμα 1 ή 2.','Pachyammos 1 Beach Paphos Cyprus'],
['pachyammos-2','Παραλία Παχύαμμος 2','Γεροσκήπου','Πάφος','Blue Flag 2026','Δεν αναφέρεται','Πρόκειται για την ξεχωριστή καταχώριση Pachyammos 2 της Γεροσκήπου, όχι για την Παχύαμμο της Κάτω Πάφου. Η επίσημη ιστορική λίστα Blue Flag τη διαχωρίζει από την Παχύαμμο της Πάφου.','Pachyammos 2 Geroskipou Cyprus'],
['polis-municipal','Δημοτική Παραλία Πόλης Χρυσοχούς','Πόλη Χρυσοχούς','Πάφος','Blue Flag 2026','Πλήρης','Ο οδηγός προσβασιμότητας 2025 αναφέρει Seatrac και πλωτό αμαξίδιο.','Polis Chrysochous Municipal Beach Cyprus'],
['dasoudi-polis','Παραλία Δασούδι (Camping Site) – Πόλη Χρυσοχούς','Πόλη Χρυσοχούς – δημοτικός κατασκηνωτικός χώρος','Πάφος','Δεν επιβεβαιώνεται βράβευση Blue Flag 2026','Πλήρης','Ξεχωριστή καταχώριση από τη Δημοτική Παραλία Πόλης Χρυσοχούς, σύμφωνα με τον επίσημο κατάλογο παραλιών Visit Cyprus. Βρίσκεται στον δημοτικό κατασκηνωτικό χώρο, με άμμο και βότσαλο, φυσικό πράσινο και ρηχά νερά. Επίσημες συντεταγμένες: 35.043168, 32.417484. Δεν πρέπει να συγχέεται με την παραλία Δασούδι της Γερμασόγειας στη Λεμεσό.','Camping Site Dasoudi Beach Polis Chrysochous Paphos Cyprus'],
['geroskipou-public','Δημόσια Παραλία Γεροσκήπου','Γεροσκήπου','Πάφος','Blue Flag 2026','Πλήρης','Ο οδηγός προσβασιμότητας 2025 αναφέρει Seatrac και πλωτό αμαξίδιο.','Geroskipou Public Beach Cyprus'],
['mandria-municipal','Δημοτική Παραλία Μανδριών (Mandria Municipal Beach)','Μανδριά – παραλιακή περιοχή','Πάφος','Δεν επιβεβαιώνεται βράβευση Blue Flag 2026','Δεν αναφέρεται','Οργανωμένη δημόσια παραλία της κοινότητας Μανδριών, η οποία άνοιξε το 2024. Η πρώτη φάση περιλάμβανε ξαπλώστρες και ομπρέλες, με επιπλέον έργα υποδομής να προβλέπονται σε επόμενες φάσεις. Έλεγξε ποιες παροχές λειτουργούν πριν από την επίσκεψη.','Mandria Municipal Beach Paphos Cyprus'],
['asprokremmos','Παραλία Ασπρόκρεμμου (Asprokremmos Beach)','Ακτή Ασπρόκρεμμου – περιοχή Κουκλιών','Πάφος','Δεν επιβεβαιώνεται βράβευση Blue Flag 2026','Δεν αναφέρεται','Εκτεταμένη παράκτια ζώνη περίπου 2 χιλιομέτρων με αμμώδη και βοτσαλωτά τμήματα, κατάλληλη για κολύμβηση. Η τουριστική αρχή Πάφου την αναφέρει ως Asprokremmos Beach και σημειώνει ότι στην περιοχή βρίσκονται τα ξενοδοχεία Anassa και Aphrodite. Οι παροχές και τα ακριβή σημεία πρόσβασης διαφέρουν κατά μήκος της ακτής.','Asprokremmos Beach Kouklia Paphos Cyprus'],
// Limassol district – 4 beaches; marina is listed separately
['pissouri','Παραλία Πισσουρίου','Πισσούρι','Λεμεσός','Blue Flag 2026','Μερική','Μεγάλη παραλία στον κόλπο Πισσουρίου. Ο οδηγός προσβασιμότητας 2025 αναφέρει μερική προσβασιμότητα στη δημοτική παραλία.','Pissouri Beach Cyprus'],
['kourion-beach','Παραλία Κουρίου','Επισκοπή','Λεμεσός','Blue Flag 2026','Πλήρης','Παραλία κάτω από τον αρχαιολογικό χώρο Κουρίου. Ο οδηγός προσβασιμότητας 2025 αναφέρει πλωτό αμαξίδιο.','Kourion Beach Episkopi Cyprus'],
['parekklisia','Κοινοτική Παραλία Παρεκκλησιάς','Παρεκκλησιά','Λεμεσός','Blue Flag 2026','Πλήρης','Ο οδηγός προσβασιμότητας 2025 καταγράφει την κοινοτική παραλία και εγκατάσταση πλωτού αμαξιδίου στην περιοχή.','Parekklisia Community Beach Cyprus'],
['governors','Παραλία Governor’s Beach','Πεντάκωμο','Λεμεσός','Blue Flag 2026','Πλήρης','Γνωστή για τους λευκούς βραχώδεις σχηματισμούς και τους μικρούς όρμους. Ο οδηγός προσβασιμότητας 2025 αναφέρει πλωτό αμαξίδιο.','Governors Beach Pentakomo Cyprus'],
// Larnaca – 4 Blue Flag beaches
['mackenzie','Παραλία Μακένζι (Mackenzie)','Λάρνακα','Λάρνακα','Blue Flag 2026','Πλήρης','Παραλία κοντά στο αεροδρόμιο και στην παραλιακή ζώνη της Λάρνακας. Ο οδηγός 2025 αναφέρει πλωτό αμαξίδιο.','Mackenzie Beach Larnaca Cyprus'],
['kastella','Παραλία Καστέλλα','Λάρνακα – περιοχή Ψαρολίμανου','Λάρνακα','Blue Flag 2026','Πλήρης','Παραλία στην παράκτια ζώνη της Λάρνακας. Ο οδηγός 2025 αναφέρει πλωτό αμαξίδιο.','Kastella Beach Larnaca Cyprus'],
['finikoudes','Παραλία Φοινικούδων','Λάρνακα – κέντρο','Λάρνακα','Blue Flag 2026','Πλήρης','Κεντρική οργανωμένη παραλία της Λάρνακας. Ο οδηγός 2025 αναφέρει πλωτό αμαξίδιο.','Finikoudes Beach Larnaca Cyprus'],
['yiannades','Παραλία Γιαννάδες (Yiannades)','Ορόκλινη','Λάρνακα','Blue Flag 2026','Πλήρης','Παραλία στην τουριστική περιοχή της Ορόκλινης. Ο οδηγός 2025 αναφέρει πλωτό αμαξίδιο σε δημοτική παραλία της περιοχής· επιβεβαίωσε την ακριβή θέση με τον δήμο.','Yiannades Beach Oroklini Cyprus'],
// Ayia Napa – 16 Blue Flag beaches
['agia-thekla','Παραλία Αγία Θέκλα','Αγία Θέκλα – Σωτήρα','Αμμόχωστος','Blue Flag 2026','Πλήρης','Παραλία δυτικά της Αγίας Νάπας. Ο οδηγός προσβασιμότητας 2025 αναφέρει πλωτό αμαξίδιο.','Agia Thekla Beach Cyprus'],
['louma-ayia','Παραλία Λούμα (Ayia Napa)','Αγία Νάπα – ανατολική ακτή','Αμμόχωστος','Blue Flag 2026','Δεν αναφέρεται','Καταγράφεται στη λίστα Blue Flag 2026. Μην τη συγχέεις με τη Λούμα/Golden Coast του Πρωταρά.','Louma Beach Ayia Napa Cyprus'],
['ziatzi','Παραλία Ζιάτζι (Ziatzi)','Αγία Νάπα','Αμμόχωστος','Blue Flag 2026','Δεν αναφέρεται','Παραλία που περιλαμβάνεται στη λίστα Blue Flag 2026. Επιβεβαίωσε την ακριβή πρόσβαση με τον τοπικό φορέα.','Ziatzi Beach Ayia Napa Cyprus'],
['makronissos','Παραλία Μακρόνησος (Makronissos)','Αγία Νάπα – Μακρόνησος','Αμμόχωστος','Blue Flag 2026','Πλήρης','Σύμπλεγμα αμμωδών όρμων. Ο οδηγός προσβασιμότητας 2025 αναφέρει πλωτό αμαξίδιο. Κοντά βρίσκονται οι Τάφοι Μακρονήσου.','Makronissos Beach Ayia Napa Cyprus'],
['landa','Παραλία Λάντα (Landa)','Αγία Νάπα – δυτική ακτή','Αμμόχωστος','Blue Flag 2026','Πλήρης','Αμμώδης παραλία δυτικά του κέντρου της Αγίας Νάπας. Ο οδηγός 2025 αναφέρει πλωτό αμαξίδιο.','Landa Beach Ayia Napa Cyprus'],
['nissi-bay','Παραλία Nissi Bay','Αγία Νάπα – δυτική ακτή','Αμμόχωστος','Blue Flag 2026','Δεν αναφέρεται','Διακριτή καταχώριση στη λίστα βραβεύσεων 2026 από την παραλία Nissi. Έλεγξε την ακριβή σήμανση επί τόπου.','Nissi Bay Ayia Napa Cyprus'],
['nissi','Παραλία Νησί (Nissi Beach)','Αγία Νάπα – δυτική ακτή','Αμμόχωστος','Blue Flag 2026','Μερική','Μία από τις πιο γνωστές παραλίες της Κύπρου. Ο οδηγός προσβασιμότητας 2025 την καταγράφει ως μερικώς προσβάσιμη, χωρίς πρόσβαση μέχρι τη θάλασσα.','Nissi Beach Ayia Napa Cyprus'],
['vathia-gonia','Παραλία Βαθιά Γωνιά','Αγία Νάπα','Αμμόχωστος','Blue Flag 2026','Πλήρης','Ο οδηγός προσβασιμότητας 2025 αναφέρει σύστημα Seatrac.','Vathia Gonia Beach Ayia Napa Cyprus'],
['pernera-ayia','Παραλία Περνέρα (Ayia Napa)','Αγία Νάπα','Αμμόχωστος','Blue Flag 2026','Δεν αναφέρεται','Καταγράφεται στη λίστα Blue Flag 2026. Διαφέρει από τις παραλίες Περνέρα του Πρωταρά.','Pernera Beach Ayia Napa Cyprus'],
['katsarka','Παραλία Κατσαρκά','Αγία Νάπα – κέντρο','Αμμόχωστος','Blue Flag 2026','Δεν αναφέρεται','Παραλιακό σημείο στην περιοχή της Αγίας Νάπας.','Katsarka Beach Ayia Napa Cyprus'],
['loukkos-manti','Παραλία Λούκκος του Μάντη','Αγία Νάπα','Αμμόχωστος','Blue Flag 2026','Δεν αναφέρεται','Καταγράφεται στη λίστα Blue Flag 2026.','Loukkos tou Manti Beach Ayia Napa Cyprus'],
['pantachou','Παραλία Πανταχού','Αγία Νάπα – λιμάνι','Αμμόχωστος','Blue Flag 2026','Μερική','Μεγάλη παραλία ανατολικά του λιμανιού. Ο οδηγός προσβασιμότητας 2025 την καταγράφει ως μερικώς προσβάσιμη.','Pantachou Beach Ayia Napa Cyprus'],
['glyki-nero','Παραλία Γλυκύ Νερό','Αγία Νάπα – ανατολική ακτή','Αμμόχωστος','Blue Flag 2026','Δεν αναφέρεται','Παραλιακή ζώνη ανατολικά του λιμανιού της Αγίας Νάπας.','Glyki Nero Beach Ayia Napa Cyprus'],
['ammos-kambouri','Παραλία Άμμος του Καμπούρη','Αγία Νάπα – ανατολική ακτή','Αμμόχωστος','Blue Flag 2026','Δεν αναφέρεται','Μικρός όρμος κοντά σε θαλάσσιες σπηλιές, ανατολικά του κέντρου της Αγίας Νάπας.','Ammos tou Kambouri Beach Cyprus'],
['limnara','Παραλία Λιμνάρα (Κερμία)','Αγία Νάπα – Κερμία','Αμμόχωστος','Blue Flag 2026','Δεν αναφέρεται','Παραλία στην περιοχή Κερμίας, ανατολικά της Αγίας Νάπας.','Limnara Kermia Beach Ayia Napa Cyprus'],
['konnos','Κόλπος Κόννος (Konnos Bay)','Μεταξύ Αγίας Νάπας και Πρωταρά','Αμμόχωστος','Blue Flag 2026','Δεν αναφέρεται','Προστατευμένος κόλπος κοντά στο Κάβο Γκρέκο. Ο Δήμος Παραλιμνίου–Δερύνειας και ο τουριστικός οδηγός τον καταγράφουν ως σημαντική παραλία της περιοχής.','Konnos Bay Cyprus'],
// Protaras / Paralimni-Deryneia – 18 Blue Flag beaches
['nissia-gardens','Παραλία Nissia Gardens','Πρωταράς','Αμμόχωστος','Blue Flag 2026','Δεν αναφέρεται','Καταγράφεται στη λίστα Blue Flag 2026. Έλεγξε την ακριβή πρόσβαση και ονομασία στις τοπικές πινακίδες.','Nissia Gardens Beach Protaras Cyprus'],
['nisia','Παραλία Νησιά (Nisia)','Πρωταράς','Αμμόχωστος','Blue Flag 2026','Δεν αναφέρεται','Παραλία στην παράκτια ζώνη Πρωταρά.','Nisia Beach Protaras Cyprus'],
['vyzakia','Παραλία Βυζάκια (Vyzakia)','Πρωταράς – περιοχή Κάβο Μάρις','Αμμόχωστος','Blue Flag 2026','Πλήρης','Ο οδηγός προσβασιμότητας 2025 αναφέρει Seatrac και πλωτό αμαξίδιο στην περιοχή Βυζάκια/Κάβο Μάρις.','Vyzakia Cavo Maris Beach Protaras Cyprus'],
['lombardi','Παραλία Λομπάρδι (Lombardi)','Πρωταράς','Αμμόχωστος','Blue Flag 2026','Δεν αναφέρεται','Παραλία στην τουριστική ζώνη Πρωταρά.','Lombardi Beach Protaras Cyprus'],
['fig-tree','Παραλία Fig Tree Bay','Πρωταράς','Αμμόχωστος','Blue Flag 2026','Πλήρης','Γνωστή αμμώδης παραλία με ρηχά νερά. Ο οδηγός προσβασιμότητας 2025 αναφέρει πλωτό αμαξίδιο.','Fig Tree Bay Protaras Cyprus'],
['vrysi-a','Παραλία Βρυσί Α΄','Πρωταράς – κέντρο','Αμμόχωστος','Blue Flag 2026','Πλήρης','Ο οδηγός προσβασιμότητας 2025 αναφέρει πλωτό αμαξίδιο.','Vrysi A Beach Protaras Cyprus'],
['vrysi-b','Παραλία Βρυσί Β΄','Πρωταράς – κέντρο','Αμμόχωστος','Blue Flag 2026','Πλήρης','Ο οδηγός προσβασιμότητας 2025 αναφέρει πλωτό αμαξίδιο.','Vrysi B Beach Protaras Cyprus'],
['vrysi-c','Παραλία Βρυσί Γ΄','Πρωταράς – κέντρο','Αμμόχωστος','Blue Flag 2026','Πλήρης','Ο οδηγός προσβασιμότητας 2025 αναφέρει Seatrac και πλωτό αμαξίδιο.','Vrysi C Beach Protaras Cyprus'],
['vrysi-d','Παραλία Βρυσί Δ΄','Πρωταράς – βόρειο τμήμα της παραλίας Βρυσί','Αμμόχωστος','Αναφέρεται στον τουριστικό οδηγό του Δήμου· η ετήσια βράβευση χρειάζεται επιβεβαίωση','Δεν αναφέρεται','Το τέταρτο τμήμα της ενιαίας παραλίας Βρυσί. Ο Δήμος περιγράφει την ακτή ως τέσσερα διακριτά τμήματα A, B, C και D.','Vrysi D Beach Protaras Cyprus'],
['pernera-pro','Παραλία Περνέρα (Protaras)','Περνέρα – Πρωταράς','Αμμόχωστος','Blue Flag 2026','Πλήρης','Ο οδηγός προσβασιμότητας 2025 αναφέρει πλωτό αμαξίδιο.','Pernera Beach Protaras Cyprus'],
['louma-pro','Παραλία Λούμα / Golden Coast','Περνέρα – Πρωταράς','Αμμόχωστος','Blue Flag 2026','Πλήρης','Ο οδηγός προσβασιμότητας 2025 αναφέρει Seatrac και πλωτό αμαξίδιο.','Louma Golden Coast Beach Protaras Cyprus'],
['mina','Παραλία Μίνα (Mina)','Πρωταράς – περιοχή Περνέρα','Αμμόχωστος','Blue Flag 2026','Δεν αναφέρεται','Καταγράφεται στη λίστα Blue Flag 2026.','Mina Beach Protaras Cyprus'],
['vrysoudi-pro','Παραλία Βρυσούδια','Πρωταράς – περιοχή Περνέρα','Αμμόχωστος','Blue Flag 2026','Μερική','Ο οδηγός προσβασιμότητας 2025 καταγράφει παραλία Βρυσούδια στο Παραλίμνι ως μερικώς προσβάσιμη. Επιβεβαίωσε ότι η ένδειξη αφορά το συγκεκριμένο τμήμα της Περνέρας.','Vrysoudia Beach Protaras Cyprus'],
['agia-triada','Παραλία Αγία Τριάδα','Παραλίμνι – Αγία Τριάδα','Αμμόχωστος','Blue Flag 2026','Πλήρης','Παραλία κοντά στο εκκλησάκι της Αγίας Τριάδας. Ο οδηγός 2025 αναφέρει Seatrac και πλωτό αμαξίδιο.','Agia Triada Beach Paralimni Cyprus'],
['skoutarospilioi','Παραλία Σκουταρόσπηλιοι','Παραλίμνι – περιοχή Πρωταρά','Αμμόχωστος','Blue Flag 2026','Δεν αναφέρεται','Καταγράφεται στην αρχική λίστα Blue Flag 2026. Δεν εντοπίστηκε ξεχωριστή αναφορά για την προσβασιμότητά της στον οδηγό 2025.','Skoutarospilioi Beach Cyprus'],
['kapparis','Παραλία Καππαρής','Παραλίμνι – Καππαρής','Αμμόχωστος','Blue Flag 2026','Πλήρης','Παραλία στην περιοχή Καππαρή. Ο οδηγός 2025 αναφέρει πλωτό αμαξίδιο.','Kapparis Beach Paralimni Cyprus'],
['armyropigado','Παραλία Αρμυροπήγαδο','Παραλίμνι – ανατολική ακτή','Αμμόχωστος','Blue Flag 2026','Δεν αναφέρεται','Καταγράφεται στη λίστα Blue Flag 2026.','Armyropigado Beach Paralimni Cyprus'],
['hadjixenis-valley','Παραλία Βάλι του Χατζηξένη','Δήμος Παραλιμνίου–Δερύνειας – ακριβές παράκτιο σημείο προς επιβεβαίωση','Αμμόχωστος','Αναφέρεται στον επίσημο κατάλογο του Δήμου ως Blue Flag','Δεν αναφέρεται','Νέα καταχώριση από τον επίσημο κατάλογο παραλιών του Δήμου. Η ακριβής θέση και η φωτογραφία χρειάζονται επιτόπια/χαρτογραφική ταυτοποίηση.','Hadjixenis Valley Beach Paralimni Cyprus'],
['glyfades','Παραλία Γλυφάδες (Glyfades)','Δήμος Παραλιμνίου–Δερύνειας – ακριβές παράκτιο σημείο προς επιβεβαίωση','Αμμόχωστος','Αναφέρεται στον επίσημο κατάλογο του Δήμου ως Blue Flag','Δεν αναφέρεται','Νέα καταχώριση από τον επίσημο κατάλογο παραλιών του Δήμου. Η ακριβής θέση και η φωτογραφία χρειάζονται επιτόπια/χαρτογραφική ταυτοποίηση.','Glyfades Beach Paralimni Cyprus'],
['glyki-nero-pro','Παραλία Γλυκύ Νερό (Πρωταράς)','Πρωταράς – ανατολική ακτή','Αμμόχωστος','Blue Flag 2026','Δεν αναφέρεται','Διακριτή καταχώριση στη λίστα βραβεύσεων 2026.','Glyki Nero Beach Protaras Cyprus'],
['potami','Παραλία Ποτάμι (Potamia – παραλία φιλική για σκύλους)','Παραλίμνι – περιοχή Καππαρή','Αμμόχωστος','Blue Flag 2026','Δεν αναφέρεται','Η παραλία Ποτάμι, γνωστή και ως Potamia στην ανακοίνωση του Δήμου, είναι η καθορισμένη παραλία φιλική για σκύλους. Ο Δήμος αναφέρει δωρεάν ξαπλώστρες, ομπρέλες και τουαλέτες. Η πρόσβαση και το μπάνιο σκύλων επιτρέπονται μόνο στη συγκεκριμένη παραλία και ισχύουν κανόνες λουριού, εμβολιασμού και καθαριότητας.','Potami Potamia Dog Friendly Beach Kapparis Cyprus'],
// Other notable beaches – not listed among 2026 Blue Flag awards in the cited announcement
['ladys-mile','Παραλία Lady’s Mile','Ακρωτήρι – Λεμεσός','Λεμεσός','Δεν περιλαμβάνεται στη λίστα 2026','Δεν αναφέρεται','Μεγάλη παράκτια ζώνη νότια της Λεμεσού με αμμώδη και ρηχά τμήματα. Δεν αποδίδεται Blue Flag 2026 με βάση την αναφερόμενη λίστα.','Ladies Mile Beach Limassol Cyprus'],
['dasoudi','Παραλία Δασούδι Γερμασόγειας','Γερμασόγεια – Λεμεσός','Λεμεσός','Δεν περιλαμβάνεται στη λίστα 2026','Πλήρης','Η γνωστή παραλία Δασούδι στη Γερμασόγεια της Λεμεσού, με παραθαλάσσιο άλσος. Ο οδηγός προσβασιμότητας 2025 αναφέρει πλωτό αμαξίδιο. Δεν πρέπει να συγχέεται με τη διαφορετική παραλία Δασούδι στην Πόλη Χρυσοχούς. Δεν αποδίδεται Blue Flag 2026 με βάση την αναφερόμενη λίστα.','Dasoudi Beach Germasogeia Limassol Cyprus'],
['latchi','Παραλία Λατσιού (Latchi Harbour Beach)','Λατσί – περιοχή λιμανιού','Πάφος','Δεν περιλαμβάνεται στη λίστα 2026','Πλήρης','Η κύρια παραλία εκατέρωθεν του λιμανιού του Λατσιού, με άμμο και βότσαλο, ξαπλώστρες, ομπρέλες και θαλάσσια σπορ. Ο Δήμος αναφέρει σύστημα πρόσβασης στη θάλασσα για άτομα με αναπηρία. Δεν συγχέεται με τη γειτονική ακτή Γιάλος.','Latchi Harbour Beach Cyprus'],
['lara','Παραλία Λάρας','Ακάμας – Ίνεια / Πέγεια','Πάφος','Δεν περιλαμβάνεται στη λίστα 2026','Δεν αναφέρεται','Σημαντική περιοχή ωοτοκίας θαλάσσιων χελωνών. Ισχύουν εποχικοί κανόνες προστασίας και περιορισμοί πρόσβασης. Δεν είναι οργανωμένη παραλία με συνήθεις παροχές.','Lara Beach Akamas Cyprus'],
['toxeftra','Παραλία Τοξεύτρας','Ακάμας – Πέγεια','Πάφος','Δεν περιλαμβάνεται στη λίστα 2026','Δεν αναφέρεται','Προστατευόμενη παράκτια περιοχή χελωνών. Τήρησε τις απαγορεύσεις και τη σήμανση.','Toxeftra Beach Akamas Cyprus'],
['paramali','Παραλία Παραμαλίου','Παραμάλι – περιοχή Ακρωτηρίου','Λεμεσός','Δεν περιλαμβάνεται στη λίστα 2026','Δεν αναφέρεται','Παράκτια περιοχή που χρησιμοποιείται και για θαλάσσια αθλήματα όταν το επιτρέπουν οι συνθήκες. Έλεγξε τοπικούς περιορισμούς και πρόσβαση.','Paramali Beach Cyprus'],
['white-river','Παραλία White River','Πέγεια – Ακάμας','Πάφος','Δεν περιλαμβάνεται στη λίστα 2026','Δεν αναφέρεται','Φυσική παραλία στην περιοχή της Πέγειας. Η πρόσβαση μπορεί να είναι δύσκολη και οι υποδομές περιορισμένες.','White River Beach Pegeia Cyprus'],
['polys-latchi-cove','Παραλία Γιάλος (Yialos Beach)','Λατσί – δυτικά του λιμανιού, προς Νέο Χωριό','Πάφος','Δεν περιλαμβάνεται στη λίστα 2026','Δεν αναφέρεται','Διακριτή ακτή δυτικά του λιμανιού του Λατσιού, προς Νέο Χωριό. Έχει άμμο και βότσαλο, λιγότερο κόσμο από την κεντρική παραλία και περιορισμένη σκιά. Δεν επιβεβαιώνονται οργανωμένες παροχές στο συγκεκριμένο τμήμα.','Yialos Beach west of Latchi Harbour Cyprus'],
['xistarokampos','Παραλία Ξισταρόκαμπος (Xistarokampos)','Νέο Χωριό – Ακάμας','Πάφος','Δεν επιβεβαιώνεται βράβευση Blue Flag 2026','Πλήρης','Η επίσημη τουριστική καταγραφή προσβασιμότητας 2025 περιλαμβάνει την παραλία Ξισταρόκαμπος στο Νέο Χωριό και αναφέρει πλωτό αμαξίδιο. Η ακριβής θέση και οι εποχικές υπηρεσίες χρειάζονται επιτόπια επιβεβαίωση.','Xistarokampos beach Neo Chorio Cyprus'],
['chalavro','Παραλία Χαλάβρο (Chalavro Beach)','Νέο Χωριό – περιοχή Πόλης Χρυσοχούς','Πάφος','Blue Flag 2026','Δεν αναφέρεται','Επίσημα καταγεγραμμένη παραλία στο Νέο Χωριό, με άμμο και βότσαλο. Η τουριστική αρχή Πάφου αναφέρει θαλάσσια σπορ, ξαπλώστρες και ομπρέλες κατά τη θερινή περίοδο, καθώς και ναυαγοσώστη από 15 Απριλίου έως 31 Οκτωβρίου.','Chalavro Beach Neo Chorio Polis Cyprus'],
['souli','Παραλία Σούλι (Souli Beach)','Νέο Χωριό – περιοχή Πόλης Χρυσοχούς','Πάφος','Blue Flag 2026','Δεν αναφέρεται','Επίσημα καταγεγραμμένη αμμώδης παραλία με βότσαλο στο Νέο Χωριό. Η τουριστική αρχή Πάφου αναφέρει θαλάσσια σπορ, ξαπλώστρες και ομπρέλες κατά τη θερινή περίοδο, καθώς και ναυαγοσώστη από 15 Απριλίου έως 31 Οκτωβρίου.','Souli Beach Neo Chorio Polis Cyprus'],
['akrotiri-pomou','Παραλία Ακρωτήρι Πωμού – Κοσκινάς','Πωμός','Πάφος','Δεν επιβεβαιώνεται βράβευση Blue Flag 2026','Πλήρης','Η επίσημη τουριστική καταγραφή προσβασιμότητας 2025 αναφέρει την παραλία Akrotiri Pomou – Koskinas με πλωτό αμαξίδιο. Δεν συγχέεται με τις μικρές παραλίες/κολπίσκους του χωριού Πωμός.','Akrotiri Pomou Koskinas beach Pomos Cyprus'],
['argaka','Παραλία Αργάκας (Argaka Beach)','Κάτω Αργάκα','Πάφος','Δεν επιβεβαιώνεται βράβευση Blue Flag 2026','Δεν αναφέρεται','Εκτεταμένη ακτή με άμμο και βότσαλο, δίπλα σε φυτείες μπανάνας και λίγες ταβέρνες. Συνήθως πιο ήσυχη από το Λατσί. Η σκιά είναι περιορισμένη· στην περιοχή υπάρχουν θέσεις ωοτοκίας θαλάσσιων χελωνών.','Argaka Beach Cyprus'],
['limni','Παραλία Λίμνης (Limni Beach)','Μεταξύ Πόλης Χρυσοχούς και Αργάκας','Πάφος','Δεν επιβεβαιώνεται βράβευση Blue Flag 2026','Δεν αναφέρεται','Μεγάλη, ανοιχτή ακτή στην περιοχή του παλιού μεταλλείου χαλκού, ανάμεσα στην Πόλη Χρυσοχούς και την Αργάκα. Συνήθως ήσυχη, με ελάχιστες παροχές και περιορισμένη σκιά.','Limni Beach Polis Argaka Cyprus'],
['mavralis','Παραλία Μαυραλής (Mavralis Beach)','Μεταξύ Λίμνης και Αργάκας','Πάφος','Δεν επιβεβαιώνεται βράβευση Blue Flag 2026','Δεν αναφέρεται','Μικρότερη ακτή ανάμεσα στη Λίμνη και την Αργάκα, με δέντρα πίσω από την παραλία. Βρίσκεται κοντά στον παραλιακό δρόμο.','Mavralis Beach Argaka Cyprus'],
['ttakkas-bay','Κόλπος Ττακκά (Ttakkas Bay)','Νέο Χωριό – δρόμος προς Λουτρά Αφροδίτης','Πάφος','Δεν επιβεβαιώνεται βράβευση Blue Flag 2026','Δεν αναφέρεται','Μικρός προστατευμένος όρμος στον δρόμο προς τα Λουτρά της Αφροδίτης, με βραχώδη και αμμώδη βυθό. Η τοπική τουριστική καταγραφή αναφέρει ταβέρνα και ξαπλώστρες στην περιοχή.','Ttakkas Bay Neo Chorio Akamas Cyprus'],
['pomos-village','Παραλία Κανάλι Πωμού (Kanali Pomou)','Πωμός – δίπλα στο αλιευτικό καταφύγιο','Πάφος','Δεν επιβεβαιώνεται βράβευση Blue Flag 2026','Δεν αναφέρεται','Η παραλία Κανάλι Πωμού βρίσκεται δίπλα στο αλιευτικό καταφύγιο και είναι γνωστή και ως δημοτική παραλία Πωμού. Έχει βότσαλο και μήκος ακτής περίπου 300 μέτρα. Διακρίνεται από τους μικρούς ονομασμένους κολπίσκους νοτιότερα, όπως Paradise και Tpoulorotsos. Η επίσημη παρακολούθηση νερών κολύμβησης την καταγράφει ως Kanali Pomou.','Kanali Pomou Beach Pomos fishing shelter Cyprus'],
['pachyammos-tillyria','Παραλία Παχύαμμος Τηλλυρίας (Pachyammos)','Παχύαμμος – Τηλλυρία','Λευκωσία','Δεν επιβεβαιώνεται βράβευση Blue Flag 2026','Δεν αναφέρεται','Αμμώδης όρμος ανατολικά του ακρωτηρίου Πωμού, έξω από τον κόλπο Χρυσοχούς και στην Τηλλυρία. Διοικητικά ανήκει στην επαρχία Λευκωσίας, παρότι η οδική πρόσβαση γίνεται από την περιοχή Πάφου. Διαφέρει από τις παραλίες Παχύαμμος της Κάτω Πάφου και Παχύαμμος 2 της Γεροσκήπου. Διαθέτει χώρο στάθμευσης, χωρίς επιβεβαιωμένες ξαπλώστρες ή σκιά.','Pachyammos Beach Tillyria Nicosia District Cyprus'],
['paradise-pomos','Παραλία Paradise (Paradise Beach)','Νότια του Πωμού – Τηλλυρία','Πάφος','Δεν επιβεβαιώνεται βράβευση Blue Flag 2026','Δεν αναφέρεται','Ονομασμένος μικρός κολπίσκος στη στροφώδη ακτή νότια του χωριού Πωμός. Η πρόσβαση γίνεται από τον παράκτιο δρόμο· δεν αναφέρονται οργανωμένες παροχές ή σκιά.','Paradise Beach south of Pomos Tillyria Cyprus'],
['tpoulorotsos','Παραλία Τπουλορότσος (Tpoulorotsos Beach)','Νότια του Πωμού – Τηλλυρία','Πάφος','Δεν επιβεβαιώνεται βράβευση Blue Flag 2026','Δεν αναφέρεται','Μικρός απομονωμένος κολπίσκος νότια του χωριού Πωμός, γνωστός με την ονομασία Tpoulorotsos στους χάρτες. Δεν αναφέρονται οργανωμένες παροχές· χρειάζεται προσοχή στην πρόσβαση και κατάλληλα παπούτσια.','Tpoulorotsos Beach south of Pomos Cyprus'],
['omega-kato-pyrgos','Παραλία Ωμέγα (Omega Beach)','Πηγένια – Κάτω Πύργος','Λευκωσία','Δεν επιβεβαιώνεται βράβευση Blue Flag 2026','Δεν αναφέρεται','Μία από τις τρεις γνωστές παραλίες της περιοχής Κάτω Πύργου. Το σχήμα της ακτής θυμίζει το ελληνικό γράμμα Ω. Το επίσημο σημείο παρακολούθησης νερών κολύμβησης βρίσκεται στις συντεταγμένες 35.1923, 32.6653.','Omega Beach Pigenia Kato Pyrgos Cyprus'],
['apothikes-kato-pyrgos','Παραλία Αποθήκες (Apothikes Beach)','Κάτω Πύργος','Λευκωσία','Δεν επιβεβαιώνεται βράβευση Blue Flag 2026','Δεν αναφέρεται','Μία από τις τρεις γνωστές παραλίες του Κάτω Πύργου. Πήρε το όνομά της από κτίριο αποθήκης αγροτικών προϊόντων της δεκαετίας του 1920. Τοπικές τουριστικές πληροφορίες αναφέρουν αμμουδιά, ομπρέλες και ξαπλώστρες· έλεγξε τη λειτουργία τους ανά εποχή.','Apothikes Beach Kato Pyrgos Cyprus'],
['kryoneri-kato-pyrgos','Παραλία Κρυονέρι (Kryoneri Beach)','Κάτω Πύργος','Λευκωσία','Δεν επιβεβαιώνεται βράβευση Blue Flag 2026','Δεν αναφέρεται','Εκτεταμένη παραλία με βότσαλο, περίπου 560 μέτρα, περίπου 2 χλμ. δυτικά του λιμανιού Κάτω Πύργου. Το όνομα συνδέεται με τα κρύα νερά από πηγή που καταλήγει στη θάλασσα. Το επίσημο σημείο παρακολούθησης νερών βρίσκεται στις συντεταγμένες 35.1844, 32.6911.','Kryoneri Beach Kato Pyrgos Cyprus'],
['karafa-kato-pyrgos','Παραλία Καράφα (Karafa Beach)','Κάτω Πύργος – ανατολικά του αλιευτικού καταφυγίου','Λευκωσία','Δεν επιβεβαιώνεται βράβευση Blue Flag 2026','Δεν αναφέρεται','Μικρή παραλία με βότσαλα, μήκους περίπου 470 μέτρων, ανατολικά του αλιευτικού καταφυγίου του Κάτω Πύργου. Η πρόσβαση γίνεται από τον παραλιακό δρόμο μέσω μικρού παρακαμπτηρίου. Το επίσημο προφίλ νερών κολύμβησης αναφέρει ότι παρέμεινε κλειστή κατά την τελευταία κολυμβητική περίοδο λόγω λιμενικών έργων· η τρέχουσα κατάσταση λειτουργίας χρειάζεται επιβεβαίωση πριν από επίσκεψη.','Karafa Beach east of Kato Pyrgos fishing shelter Cyprus']
 ["santa-barbara","Παραλία Αγίας Βαρβάρας (Santa Barbara Beach)","Άγιος Τύχωνας – ανατολική ακτή Λεμεσού","Λεμεσός","Δεν επιβεβαιώνεται βράβευση Blue Flag 2026","Προσβάσιμη (οδηγός 2025)","Ήρεμη παραλία με άμμο και βραχώδη σημεία, κοντά στον αρχαίο λιμένα της Αμαθούντας. Ο τεχνητός ύφαλος και η γειτνίαση με τον αρχαιολογικό χώρο προσφέρουν δυνατότητες για κολύμβηση με μάσκα. Διαθέτει βασικές οργανωμένες εγκαταστάσεις.","Santa Barbara Beach Agios Tychonas Limassol Cyprus"],
 ["vouppa","Παραλία Βούππα (Vouppa Beach)","Άγιος Τύχωνας – παραλιακή ζώνη ξενοδοχείων","Λεμεσός","Δεν επιβεβαιώνεται βράβευση Blue Flag 2026","Προσβάσιμη (οδηγός 2025)","Αμμώδης παραλία με καθαρά, συνήθως ήρεμα νερά, προστατευμένα από τους ανέμους. Η ακτή διαθέτει οργανωμένα τμήματα με εγκαταστάσεις και θαλάσσια σπορ, ενώ λειτουργούν ναυαγοσωστικές υπηρεσίες κατά την καθορισμένη περίοδο.","Vouppa Beach Agios Tychonas Limassol Cyprus"],
 ["armonia","Παραλία Αρμονία (Armonia Beach)","Άγιος Τύχωνας – παραλιακή ζώνη Λεμεσού","Λεμεσός","Δεν επιβεβαιώνεται βράβευση Blue Flag 2026","Δεν αναφέρεται","Παραλία της ακτογραμμής του Αγίου Τύχωνα, καταγεγραμμένη στον επίσημο τουριστικό οδηγό Λεμεσού. Προσφέρει οργανωμένες επιλογές ξεκούρασης με θέα στη θάλασσα και εύκολη πρόσβαση από την παραλιακή ζώνη.","Armonia Beach Agios Tychonas Limassol Cyprus"],
 ["aphrodite-agios-tychonas","Παραλία Αφροδίτη (Aphrodite Beach – Agios Tychonas)","Άγιος Τύχωνας – ανατολική ακτή Λεμεσού","Λεμεσός","Δεν επιβεβαιώνεται βράβευση Blue Flag 2026","Προσβάσιμη (οδηγός 2025)","Μεγάλη ακτή με βότσαλα και σκούρα γκρίζα άμμο, παράκτιο μονοπάτι και βλάστηση από ακακίες, ευκαλύπτους και πικροδάφνες. Διαθέτει οργανωμένες εγκαταστάσεις και σημεία εστίασης. Είναι διαφορετική παραλία από την Aphrodite Beach στο Νέο Χωριό του Ακάμα.","Aphrodite Beach Agios Tychonas Limassol Cyprus"],
 ["loures","Παραλία Λούρες (Loures Beach)","Άγιος Τύχωνας – ανατολική παραλιακή ζώνη","Λεμεσός","Δεν επιβεβαιώνεται βράβευση Blue Flag 2026","Δεν αναφέρεται","Παραλία της ανατολικής ακτογραμμής του Αγίου Τύχωνα, καταγεγραμμένη από τον επίσημο τουριστικό φορέα Λεμεσού. Η ονομασία χρησιμοποιείται για συγκεκριμένο τμήμα της παραλιακής ζώνης κοντά στις ξενοδοχειακές εγκαταστάσεις της περιοχής.","Loures Beach Agios Tychonas Limassol Cyprus"],
 ["onisilos","Παραλία Ονήσιλος (Onisilos Beach)","Άγιος Τύχωνας – παραλιακή ζώνη Λεμεσού","Λεμεσός","Δεν επιβεβαιώνεται βράβευση Blue Flag 2026","Δεν αναφέρεται","Παραλία της περιοχής Αγίου Τύχωνα, καταχωρισμένη στον επίσημο τουριστικό οδηγό Λεμεσού. Αποτελεί ξεχωριστή ονομασμένη ακτή της ανατολικής παραλιακής ζώνης και όχι γενική αναφορά σε ολόκληρη την ακτογραμμή.","Onisilos Beach Agios Tychonas Limassol Cyprus"],
 ["catella-limassol","Παραλία Κατέλλα (Catella Beach – Limassol)","Άγιος Τύχωνας – ανατολική ακτή Λεμεσού","Λεμεσός","Δεν επιβεβαιώνεται βράβευση Blue Flag 2026","Δεν αναφέρεται","Ξεχωριστή ονομασμένη παραλία της περιοχής Αγίου Τύχωνα, καταχωρισμένη στον επίσημο τουριστικό οδηγό Λεμεσού. Δεν πρέπει να συγχέεται με την παραλία Καστέλλα στη Λάρνακα.","Catella Beach Agios Tychonas Limassol Cyprus"],
 ["miami","Παραλία Μιάμι (Miami Beach)","Άγιος Αθανάσιος – παραλιακή ζώνη Λεμεσού","Λεμεσός","Δεν επιβεβαιώνεται βράβευση Blue Flag 2026","Προσβάσιμη (οδηγός 2025)","Παραλία της παράκτιας περιοχής του Αγίου Αθανασίου, καταγεγραμμένη με την ονομασία Miami στον κατάλογο Blue Flag 2025 και στον επίσημο οδηγό προσβάσιμων παραλιών. Αποτελεί ξεχωριστή καταχώριση από τις παραλίες του Αγίου Τύχωνα.","Miami Beach Agios Athanasios Limassol Cyprus"],
 ["akti-olympion-a","Ακτή Ολυμπίων Α (Akti Olympion A)","Λεμεσός – κεντρική παραλιακή ζώνη","Λεμεσός","Δεν επιβεβαιώνεται βράβευση Blue Flag 2026","Προσβάσιμη – Seatrac και πλωτό αμαξίδιο (οδηγός 2025)","Κεντρικό τμήμα της αστικής παραλίας της Λεμεσού, κατά μήκος της παραλιακής λεωφόρου. Η επίσημη λίστα προσβάσιμων παραλιών αναφέρει Seatrac και πλωτό αμαξίδιο για το 2025.","Akti Olympion A Beach Limassol Cyprus"],
 ["akti-olympion-b","Ακτή Ολυμπίων Β (Akti Olympion B)","Λεμεσός – κεντρική παραλιακή ζώνη","Λεμεσός","Δεν επιβεβαιώνεται βράβευση Blue Flag 2026","Δεν αναφέρεται","Το ανατολικό τμήμα της αστικής παραλίας της Λεμεσού, ξεχωριστά καταγεγραμμένο από την Ακτή Ολυμπίων Α στον επίσημο τουριστικό οδηγό. Να διατηρείται ως ξεχωριστή εγγραφή για σωστή πλοήγηση και πληροφόρηση.","Akti Olympion B Beach Limassol Cyprus"],
 ["columbia","Παραλία Κολούμπια (Columbia Beach)","Γερμασόγεια – παραλιακή ζώνη Λεμεσού","Λεμεσός","Δεν επιβεβαιώνεται βράβευση Blue Flag 2026","Δεν αναφέρεται","Παραλία της περιοχής Γερμασόγειας, καταχωρισμένη με το όνομα Columbia στον επίσημο οδηγό παραλιών της Λεμεσού. Διατηρείται ως ξεχωριστή ονομασμένη ακτή και όχι ως γενική αναφορά στο Δασούδι.","Columbia Beach Germasogeia Limassol Cyprus"],
 ["amathounta","Παραλία Αμαθούντας (Amathounta Beach)","Άγιος Τύχωνας – αρχαιολογικός χώρος Αμαθούντας","Λεμεσός","Δεν επιβεβαιώνεται βράβευση Blue Flag 2026","Δεν αναφέρεται","Παραλία στην περιοχή του αρχαιολογικού χώρου της Αμαθούντας, καταχωρισμένη χωριστά από τις γειτονικές παραλίες Αγίου Τύχωνα στον επίσημο τουριστικό οδηγό Λεμεσού.","Amathounta Beach Amathus archaeological site Agios Tychonas Cyprus"],
 ["ama","Παραλία Ama (Ama Beach)","Άγιος Τύχωνας – ανατολική ακτή","Λεμεσός","Δεν επιβεβαιώνεται βράβευση Blue Flag 2026","Δεν αναφέρεται","Ξεχωριστή ονομασμένη παραλία στην περιοχή Αγίου Τύχωνα, καταχωρισμένη στον επίσημο κατάλογο παραλιών τουρισμού Λεμεσού. Δεν συγχωνεύεται με την Aphrodite ή τη Loures.","Ama Beach Agios Tychonas Limassol Cyprus"],
 ["panagies","Παραλία Παναγιές (Panagies Beach)","Πύργος – ανατολικά της Λεμεσού","Λεμεσός","Δεν επιβεβαιώνεται βράβευση Blue Flag 2026","Προσβάσιμη (οδηγός 2025)","Οργανωμένη παραλία στην περιοχή Πύργου, ανατολικά της πόλης της Λεμεσού. Ο επίσημος τουριστικός οδηγός αναφέρει ότι συνδέεται ομαλά με την κεντρική παραλιακή ζώνη, ενώ ο οδηγός προσβάσιμων παραλιών 2025 την περιλαμβάνει στις προσβάσιμες.","Panagies Beach Pyrgos Limassol Cyprus"],
 ["melanda","Παραλία Μελάντα (Melanda Beach)","Αυδήμου – δυτική ακτή Λεμεσού","Λεμεσός","Δεν επιβεβαιώνεται βράβευση Blue Flag 2026","Δεν αναφέρεται","Ήσυχη ακτή κοντά στην Αυδήμου, με χαρακτηριστικούς κόκκινους ψαμμιτικούς βράχους. Η παραλία είναι κυρίως αμμώδης με τμήματα από βότσαλα και περιορισμένες εγκαταστάσεις· η περιοχή έχει φυσικό χαρακτήρα.","Melanda Beach Avdimou red sandstone cliffs Limassol Cyprus"],
 ["avdimou","Παραλία Αυδήμου (Avdimou Beach)","Αυδήμου – δυτική ακτή Λεμεσού","Λεμεσός","Δεν επιβεβαιώνεται βράβευση Blue Flag 2026","Δεν αναφέρεται","Εκτεταμένη αμμώδης ακτή κοντά στο χωριό Αυδήμου. Διαθέτει κοντινό παραθαλάσσιο εστιατόριο και βραχώδη σημεία κατάλληλα για παρατήρηση του υποθαλάσσιου τοπίου με μάσκα.","Avdimou Beach Limassol Cyprus sandy coast"],
 ["aoratoi","Παραλία Αόρατοι (Aoratoi Beach)","Πύργος – ανατολική ακτή Λεμεσού","Λεμεσός","Δεν επιβεβαιώνεται βράβευση Blue Flag 2026","Δεν αναφέρεται","Αμμώδης παραλία στην περιοχή Πύργου, με οργανωμένες παροχές, ξαπλώστρες, θαλάσσια σπορ και καταλύματα στην ευρύτερη περιοχή. Καταγράφεται ως ξεχωριστή παραλία στον επίσημο τουριστικό κατάλογο.","Aoratoi Beach Pyrgos Limassol Cyprus"],
 ["kalymnos","Παραλία Καλύμνος (Kalymnos Beach)","Πεντάκωμο – περιοχή Governor’s Beach","Λεμεσός","Δεν επιβεβαιώνεται βράβευση Blue Flag 2026","Δεν αναφέρεται","Παραλία της παράκτιας ζώνης Πεντακώμου, κοντά στην περιοχή Governor’s Beach. Καταγράφεται ως ξεχωριστό σημείο στην ευρύτερη ακτογραμμή, με αμμώδη τμήματα και σημεία κατάλληλα για οικογενειακή επίσκεψη.","Kalymnos Beach Pentakomo Limassol Cyprus"],
];
const marinas = [
 {name:'Μαρίνα Αγίας Νάπας',locality:'Αγία Νάπα',district:'Αμμόχωστος'},
 {name:'Μαρίνα Λεμεσού',locality:'Λεμεσός',district:'Λεμεσός'}
];
const rows = beaches.map(([id,name,locality,district,award,accessibility,summary,map])=>({id,name,locality,district,award,accessibility,summary,map}));
const $ = id => document.getElementById(id);
const norm = s => String(s||'').toLocaleLowerCase('el').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function ui(key,vars={}){return window.BelovedCyprusI18n?.t(key,vars)||({loading:'Φόρτωση…',noBeaches:'Δεν βρέθηκαν παραλίες. Καθάρισε τα φίλτρα ή δοκίμασε άλλη αναζήτηση.'}[key]||key);}
// Reviewed English display data for the first beach batch.
// Original Greek records and filter values remain unchanged.
const BEACH_ENGLISH = {
 'akti-olympion-a':{name:"Akti Olympion A Beach",locality:"Limassol – central seafront",district:"Limassol",summary:"A central section of Limassol's urban beach along the seafront. The 2025 accessible beaches guide lists Seatrac and a floating wheelchair here."},
 'akti-olympion-b':{name:"Akti Olympion B Beach",locality:"Limassol – central seafront",district:"Limassol",summary:"The eastern section of Limassol's urban beach, listed separately from Akti Olympion A in the official Limassol tourism guide."},
 'columbia':{name:"Columbia Beach",locality:"Germasogeia – Limassol seafront",district:"Limassol",summary:"A named beach in the Germasogeia coastal area, listed separately in the official Limassol tourism beach guide."},
 'amathounta':{name:"Amathounta Beach",locality:"Agios Tychonas – Amathus archaeological area",district:"Limassol",summary:"A beach in the coastal area by the Amathus archaeological site, listed separately from neighbouring Agios Tychonas beaches in the official Limassol tourism guide."},
 'ama':{name:"Ama Beach",locality:"Agios Tychonas – eastern coast",district:"Limassol",summary:"A separately named beach in Agios Tychonas, listed in the official Limassol tourism beach directory."},
 'panagies':{name:"Panagies Beach",locality:"Pyrgos – east of Limassol",district:"Limassol",summary:"An organized beach in the Pyrgos area east of Limassol. The official tourism guide describes it as connected to the wider central coastal promenade; it is included in the 2025 accessible beaches guide."},
 'melanda':{name:"Melanda Beach",locality:"Avdimou – western Limassol coast",district:"Limassol",summary:"A quiet beach near Avdimou, framed by distinctive red sandstone cliffs. It is mainly sandy with pebbly sections and limited facilities."},
 'avdimou':{name:"Avdimou Beach",locality:"Avdimou – western Limassol coast",district:"Limassol",summary:"A wide sandy beach near Avdimou village, with a nearby waterfront restaurant and rocky spots suitable for snorkelling."},
 'aoratoi':{name:"Aoratoi Beach",locality:"Pyrgos – eastern Limassol coast",district:"Limassol",summary:"A sandy beach in the Pyrgos area, with organized facilities, sunbeds, watersports and accommodation nearby."},
 'kalymnos':{name:"Kalymnos Beach",locality:"Pentakomo – Governor's Beach area",district:"Limassol",summary:"A beach on the Pentakomo coast near Governor's Beach, listed as a distinct location in the wider coastal area."},
 'santa-barbara':{name:"Santa Barbara Beach",locality:"Agios Tychonas – eastern Limassol coast",district:"Limassol",summary:"A peaceful sandy and rocky beach near the ancient port of Amathounta. Its artificial reef offers snorkelling opportunities; facilities include showers, toilets and changing rooms."},
 'vouppa':{name:"Vouppa Beach",locality:"Agios Tychonas – hotel beachfront",district:"Limassol",summary:"A sandy beach known for clean, calm waters sheltered from winds. It has organized facilities, water sports and seasonal lifeguard services."},
 'armonia':{name:"Armonia Beach",locality:"Agios Tychonas – Limassol coastline",district:"Limassol",summary:"A named beach on the Agios Tychonas coast, listed by the official Limassol tourism guide. It offers a relaxed seaside setting with organized options and convenient access."},
 'aphrodite-agios-tychonas':{name:"Aphrodite Beach (Agios Tychonas)",locality:"Agios Tychonas – eastern Limassol coast",district:"Limassol",summary:"A long shore of pebbles and dark grey sand, with a coastal path lined by acacias, eucalyptus and oleanders. It has organized facilities and nearby cafés. This is distinct from Aphrodite Beach in Neo Chorio, Akamas."},
 'loures':{name:"Loures Beach",locality:"Agios Tychonas – eastern coastal zone",district:"Limassol",summary:"A named beach on the eastern Agios Tychonas coastline, listed by the official Limassol tourism authority. The name refers to a distinct section of the beachfront near the area's hotels."},
 'onisilos':{name:"Onisilos Beach",locality:"Agios Tychonas – Limassol coastline",district:"Limassol",summary:"A named beach in Agios Tychonas, included in the official Limassol tourism guide as a distinct section of the eastern coastline."},
 'catella-limassol':{name:"Catella Beach (Limassol)",locality:"Agios Tychonas – eastern Limassol coast",district:"Limassol",summary:"A separately named beach in Agios Tychonas, listed by the official Limassol tourism guide. Do not confuse it with Kastella Beach in Larnaca."},
 'miami':{name:"Miami Beach",locality:"Agios Athanasios – Limassol coast",district:"Limassol",summary:"A named beach in the Agios Athanasios coastal area, listed in the 2025 Blue Flag and accessible-beach guides."},
 'steratzia-dog':{name:"Steratzia Dog Beach",locality:"Kato Pyrgos Tyllirias – Steratzia location",district:"Nicosia",summary:"An officially designated dog-bathing beach at Steratzia, within Kato Pyrgos Tyllirias. The designated zone is a specific section of the shore; visitors should follow local signs and current dog-beach rules."},
 'kassianes-spyros':{name:"Kassianes (Spyros Dog Beach)",locality:"Larnaca – south of Larnaca Airport",district:"Larnaca",summary:"The designated dog-bathing beach at Kassianes, also known as Spyros Beach, south of Larnaca Airport. Larnaca Municipality has announced organized seasonal operation; use only the specifically marked section."},
 'karavopetra-dog':{name:"Karavopetra Dog Beach",locality:"Monagroulli – Karavopetra area",district:"Limassol",summary:"An officially designated dog-bathing area at Karavopetra, within Monagroulli community. It is described as near Parklane, with rocky features forming small natural pools; check sea conditions carefully."},
 'prolimnos-dog':{name:"Prolimnos Dog Beach",locality:"Pissouri – west of the community",district:"Limassol",summary:"An officially designated dog-bathing beach west of Pissouri. The shore is secluded and pebbly, reached by a dirt road; the sea can be rough, so check conditions before visiting."},

 'aphrodite-neo-chorio':{name:'Aphrodite Beach',locality:'Neo Chorio – Baths of Aphrodite area',district:'Paphos',summary:'A small, secluded rocky and pebbly shore in Neo Chorio near the Baths of Aphrodite. Listed separately as Aphrodite Beach by the Akamas tourism guide. Do not confuse it with Aphrodite Beach in Agios Tychonas, Limassol. Access, sea conditions and facilities require on-site confirmation.'},

 'pitili':{name:'Pitili Dog Beach',locality:'Neo Chorio – east of the Platani river mouth',district:'Paphos',summary:'A remote, natural and rocky shore east of the Platani river mouth, within Neo Chorio. It is reported as a designated dog beach. Access is difficult, the shore is rocky and stony, and sea conditions can be dangerous. Do not present it as an organised or easy swimming beach. Check local signs and current rules before visiting.'},

 'acheleia-dog':{name:'Acheleia Dog Beach',locality:'Acheleia – Ezousa river mouth, northwest of Paphos Airport',district:'Paphos',summary:'A designated dog beach appointed by the Central Beaches Committee. It lies northwest of Paphos Airport near the mouth of the Ezousa River, within the Acheleia community. Distinct from Timi Beach to the east. Visitors must follow leash, health-book and cleanliness rules.'},

 'timi-beach':{name:'Timi Beach',locality:'Timi – east of Paphos Airport',district:'Paphos',summary:'A small natural bay and beach near Paphos Airport, beside the Timi eucalyptus grove. The official Visit Cyprus cycling route explicitly identifies the spot as Timi beach. Distinct from the longer Timi–Mandria coastal stretch.'},

 'kafizis':{name:'Kafizis Beach (Maniki)',locality:'Pegeia – Agios Georgios',district:'Paphos',summary:'Also known as Maniki. Official Visit Cyprus coordinates: 34.894748, 32.323020. The 2025 accessibility guide classifies it as partially accessible.'},
 'agios-georgios-fishermans-bay':{name:'Agios Georgios Beach (Fisherman’s Bay)',locality:'Pegeia – Cape Drepano, fishing harbour',district:'Paphos',summary:'A small sandy beach beside the Agios Georgios fishing harbour on Cape Drepano, north of Coral Bay. The Pafos tourism authority identifies it as Fisherman’s Bay. Distinct from Kafizis / Maniki Beach, which lies at a different point along the coast. The harbour is officially listed by the Department of Fisheries as a fishing shelter.'},
 'laourou':{name:'Laourou / Corallia Beach',locality:'Pegeia – adjacent to Coral Bay',district:'Paphos',summary:'Also known as Corallia Beach. It is a distinct beach next to, but separate from, the main Coral Bay beach.'},
 'coral-bay':{name:'Coral Bay',locality:'Pegeia',district:'Paphos',summary:'A popular sandy bay in Pegeia. The 2025 accessibility guide lists Seatrac and a floating wheelchair.'},
 'kotsiatis':{name:'Kotzias Beach (Sandy Beach)',locality:'Lemba',district:'Paphos',summary:'The official Blue Flag spelling is Kotzias. The beach is listed in the Lemba area.'},
 'palaiokastro':{name:'Venus Beach',locality:'Paphos – Tombs of the Kings / Lighthouse coastal area',district:'Paphos',summary:'Located on the Paphos coast near the Tombs of the Kings and the Lighthouse coastal broadwalk. The listing photo depicts this beach from an elevated viewpoint. It is not the Maa–Palaiokastro archaeological site near Coral Bay.'},
 'faros-paphos':{name:'Faros Beach',locality:'Paphos – Kato Paphos',district:'Paphos',summary:'A beach near the Paphos lighthouse. The 2025 accessibility guide lists a floating wheelchair.'},
 'municipal-baths':{name:'Paphos Municipal Baths',locality:'Paphos – Kato Paphos',district:'Paphos',summary:'A seaside swimming area in central Paphos. The 2025 accessibility guide lists a floating wheelchair.'},
 'alykes-paphos':{name:'Alykes Beach',locality:'Paphos – Kato Paphos',district:'Paphos',summary:'A beach in the Kato Paphos tourist area. The 2025 accessibility guide lists a floating wheelchair.'},
 'vrysoudi-b':{name:'Vrysoudia B Beach',locality:'Paphos – Kato Paphos',district:'Paphos',summary:'Part of the Vrysoudia coastal area.'},
 'vrysoudi-a':{name:'Vrysoudia A Beach (Sodap)',locality:'Paphos – Kato Paphos',district:'Paphos',summary:'A beach near the small harbour and Paphos tourist area. The 2025 accessibility guide lists a floating wheelchair.'},
 'pachyammos-1':{name:'Pachyammos 1 Beach',locality:'Paphos – coastal area',district:'Paphos',summary:'The 2025 accessibility guide classifies Pachyammos as partially accessible, without access all the way to the sea. It does not specify whether this refers to section 1 or 2.'},
 'pachyammos-2':{name:'Pachyammos 2 Beach',locality:'Geroskipou',district:'Paphos',summary:'A distinct Geroskipou beach entry, separate from Pachyammos Beach in Kato Paphos. The official historical Blue Flag list places Pachyammos 2 under Geroskipou.'},
 'polis-municipal':{name:'Polis Chrysochous Municipal Beach',locality:'Polis Chrysochous',district:'Paphos',summary:'The 2025 accessibility guide lists Seatrac and a floating wheelchair.'},
 'dasoudi-polis':{name:'Dasoudi Beach (Camping Site), Polis',locality:'Polis Chrysochous – municipal camping site',district:'Paphos',summary:'A distinct entry in the official Visit Cyprus beach directory, at the municipal campsite. Sandy and pebbly shore, greenery and shallow water. Official coordinates: 35.043168, 32.417484. Not to be confused with Dasoudi Beach in Germasogeia, Limassol.'},
 'geroskipou-public':{name:'Geroskipou Public Beach',locality:'Geroskipou',district:'Paphos',summary:'The 2025 accessibility guide lists Seatrac and a floating wheelchair.'},
 'mandria-municipal':{name:'Mandria Municipal Beach',locality:'Mandria – coastal area',district:'Paphos',summary:'An organised public beach opened in 2024. The first phase included sunbeds and umbrellas, with further infrastructure planned in later phases. Check which facilities are operating before visiting.'},
 'asprokremmos':{name:'Asprokremmos Beach',locality:'Asprokremmos coast – Kouklia area',district:'Paphos',summary:'A roughly 2-kilometre stretch of sandy and pebbly coastline suitable for swimming. The Pafos tourism authority lists it as Asprokremmos Beach and notes the Anassa and Aphrodite hotels in the area. Facilities and access points vary along the coast.'},
 'pissouri':{name:'Pissouri Beach',locality:'Pissouri',district:'Limassol',summary:'A long beach in Pissouri Bay. The 2025 accessibility guide lists partial accessibility at the municipal beach.'},
 'kourion-beach':{name:'Kourion Beach',locality:'Episkopi',district:'Limassol',summary:'A beach below the Kourion archaeological site. The 2025 accessibility guide lists a floating wheelchair.'},
 'parekklisia':{name:'Parekklisia Community Beach',locality:'Parekklisia',district:'Limassol',summary:'The 2025 accessibility guide lists the community beach and a floating-wheelchair facility in the area.'},
 'governors':{name:'Governor’s Beach',locality:'Pentakomo',district:'Limassol',summary:'Known for its white rock formations and small coves. The 2025 accessibility guide lists a floating wheelchair.'},
 'mackenzie':{name:'Mackenzie Beach',locality:'Larnaca',district:'Larnaca',summary:'A beach near the airport and Larnaca’s seafront. The 2025 accessibility guide lists a floating wheelchair.'},
 'yiannades':{name:'Yiannades Beach',locality:'Oroklini',district:'Larnaca',summary:'A beach in the Oroklini resort area. The 2025 guide lists a floating wheelchair at a municipal beach in the area; confirm the exact location with the municipality.'},
 'agia-thekla':{name:'Agia Thekla Beach',locality:'Agia Thekla – Sotira',district:'Famagusta',summary:'A beach west of Ayia Napa. The 2025 accessibility guide lists a floating wheelchair.'},
 'louma-ayia':{name:'Louma Beach (Ayia Napa)',locality:'Ayia Napa – east coast',district:'Famagusta',summary:'Listed among the 2026 Blue Flag awards. Do not confuse it with Louma / Golden Coast in Protaras.'},
 'ziatzi':{name:'Ziatzi Beach',locality:'Ayia Napa',district:'Famagusta',summary:'A beach included in the 2026 Blue Flag awards. Confirm the exact access point with the local authority.'},
 'makronissos':{name:'Makronissos Beach',locality:'Ayia Napa – Makronissos',district:'Famagusta',summary:'A group of sandy coves. The 2025 accessibility guide lists a floating wheelchair. The Makronissos Tombs are nearby.'},
 'landa':{name:'Landa Beach',locality:'Ayia Napa – west coast',district:'Famagusta',summary:'A sandy beach west of Ayia Napa town centre. The 2025 guide lists a floating wheelchair.'},
 'nissi-bay':{name:'Nissi Bay Beach',locality:'Ayia Napa – west coast',district:'Famagusta',summary:'A separate entry in the 2026 awards list from Nissi Beach. Check the on-site signage to confirm the exact section.'},
 'nissi':{name:'Nissi Beach',locality:'Ayia Napa – west coast',district:'Famagusta',summary:'One of Cyprus’s best-known beaches. The 2025 accessibility guide classifies it as partially accessible, without access all the way to the sea.'},
 'vathia-gonia':{name:'Vathia Gonia Beach',locality:'Ayia Napa',district:'Famagusta',summary:'The 2025 accessibility guide lists a Seatrac system.'},
 'pernera-ayia':{name:'Pernera Beach (Ayia Napa)',locality:'Ayia Napa',district:'Famagusta',summary:'Listed among the 2026 Blue Flag awards. This is different from the Pernera beaches in Protaras.'},
 'katsarka':{name:'Katsarka Beach',locality:'Ayia Napa – town centre',district:'Famagusta',summary:'A coastal spot in the Ayia Napa area.'},
 'loukkos-manti':{name:'Loukkos tou Manti Beach',locality:'Ayia Napa',district:'Famagusta',summary:'Listed among the 2026 Blue Flag awards.'},
 'pantachou':{name:'Pantachou Beach',locality:'Ayia Napa – harbour',district:'Famagusta',summary:'A long beach east of the harbour. The 2025 accessibility guide classifies it as partially accessible.'},
 'glyki-nero':{name:'Glyki Nero Beach',locality:'Ayia Napa – east coast',district:'Famagusta',summary:'A coastal stretch east of Ayia Napa harbour.'},
 'ammos-kambouri':{name:'Ammos tou Kambouri Beach',locality:'Ayia Napa – east coast',district:'Famagusta',summary:'A small cove near sea caves, east of Ayia Napa town centre.'},
 'limnara':{name:'Limnara Beach (Kermia)',locality:'Ayia Napa – Kermia',district:'Famagusta',summary:'A beach in the Kermia area, east of Ayia Napa.'},
 'konnos':{name:'Konnos Bay',locality:'Between Ayia Napa and Protaras',district:'Famagusta',summary:'A sheltered bay near Cape Greco. The Paralimni-Deryneia Municipality and the tourism guide identify it as a notable beach in the area.'},
 'nissia-gardens':{name:'Nissia Gardens Beach',locality:'Protaras',district:'Famagusta',summary:'Listed among the 2026 Blue Flag awards. Check the local signs to confirm the exact access point and name.'},
 'nisia':{name:'Nisia Beach',locality:'Protaras',district:'Famagusta',summary:'A beach along the Protaras coastline.'},
 'vyzakia':{name:'Vyzakia Beach',locality:'Protaras – Cavo Maris area',district:'Famagusta',summary:'The 2025 accessibility guide lists Seatrac and a floating wheelchair in the Vyzakia / Cavo Maris area.'},
 'finikoudes':{name:'Finikoudes Beach',locality:'Larnaca – city centre',district:'Larnaca',summary:'Larnaca’s central organised beach. The 2025 accessibility guide lists a floating wheelchair.'},
 'kastella':{name:'Kastella Beach',locality:'Larnaca – Psarolimano area',district:'Larnaca',summary:'A beach along the Larnaca coast. The 2025 accessibility guide lists a floating wheelchair.'}
,
 'lombardi':{name:'Lombardi Beach',locality:'Protaras',district:'Famagusta',summary:'A beach in the Protaras resort area.'},
 'fig-tree':{name:'Fig Tree Bay Beach',locality:'Protaras',district:'Famagusta',summary:'A well-known sandy beach with shallow water. The 2025 accessibility guide lists a floating wheelchair.'},
 'vrysi-a':{name:'Vrysi A Beach',locality:'Protaras – town centre',district:'Famagusta',summary:'The 2025 accessibility guide lists a floating wheelchair.'},
 'vrysi-b':{name:'Vrysi B Beach',locality:'Protaras – town centre',district:'Famagusta',summary:'The 2025 accessibility guide lists a floating wheelchair.'},
 'vrysi-c':{name:'Vrysi C Beach',locality:'Protaras – town centre',district:'Famagusta',summary:'The 2025 accessibility guide lists Seatrac and a floating wheelchair.'},
 'vrysi-d':{name:'Vrysi D Beach',locality:'Protaras – Vrysi shoreline',district:'Famagusta',summary:'The fourth section of the Vrysi shoreline. The municipality tourism guide describes Vrysi as four sections, A through D. Current-year Blue Flag status should be checked separately.'},
 'pernera-pro':{name:'Pernera Beach (Protaras)',locality:'Pernera – Protaras',district:'Famagusta',summary:'The 2025 accessibility guide lists a floating wheelchair.'},
 'louma-pro':{name:'Louma Beach / Golden Coast',locality:'Pernera – Protaras',district:'Famagusta',summary:'The 2025 accessibility guide lists Seatrac and a floating wheelchair.'},
 'mina':{name:'Mina Beach',locality:'Protaras – Pernera area',district:'Famagusta',summary:'Listed among the 2026 Blue Flag awards.'},
 'vrysoudi-pro':{name:'Vrysoudia Beach',locality:'Protaras – Pernera area',district:'Famagusta',summary:'The 2025 accessibility guide lists a Vrysoudia beach in Paralimni as partially accessible. Confirm that this applies to this specific section of Pernera.'},
 'agia-triada':{name:'Agia Triada Beach',locality:'Paralimni – Agia Triada',district:'Famagusta',summary:'A beach near the small church of Agia Triada. The 2025 guide lists Seatrac and a floating wheelchair.'},
 'skoutarospilioi':{name:'Skoutarospilioi Beach',locality:'Paralimni – Protaras area',district:'Famagusta',summary:'Included in the original 2026 Blue Flag list. No separate accessibility entry was identified in the 2025 guide.'},
 'kapparis':{name:'Kapparis Beach',locality:'Paralimni – Kapparis',district:'Famagusta',summary:'A beach in the Kapparis area. The 2025 guide lists a floating wheelchair.'},
 'armyropigado':{name:'Armyropigado Beach',locality:'Paralimni – east coast',district:'Famagusta',summary:'Listed among the 2026 Blue Flag awards.'},
 'hadjixenis-valley':{name:'Hadjixenis Valley Beach',locality:'Paralimni-Deryneia Municipality – exact coastal segment to verify',district:'Famagusta',summary:'Listed on the municipality beach page as a Blue Flag beach. Exact map position and photo still require verification.'},
 'glyfades':{name:'Glyfades Beach',locality:'Paralimni-Deryneia Municipality – exact coastal segment to verify',district:'Famagusta',summary:'Listed on the municipality beach page as a Blue Flag beach. Exact map position and photo still require verification.'},
 'glyki-nero-pro':{name:'Glyki Nero Beach (Protaras)',locality:'Protaras – east coast',district:'Famagusta',summary:'A separate entry in the 2026 Blue Flag awards list.'},
 'potami':{name:'Potami (Potamia) Dog-Friendly Beach',locality:'Kapparis – Paralimni',district:'Famagusta',summary:'The municipality designates this specific beach as dog-friendly. Free sunbeds, umbrellas and toilets are provided. Dogs must be registered and vaccinated, kept on a leash, and owners must carry health documents and clean up after them.'},
 'ladys-mile':{name:'Lady’s Mile Beach',locality:'Akrotiri – Limassol',district:'Limassol',summary:'A long coastal stretch south of Limassol, with sandy and shallow sections. It is not listed as a 2026 Blue Flag beach in the referenced awards list.'},
 'dasoudi':{name:'Dasoudi Beach – Germasogeia',locality:'Germasogeia – Limassol',district:'Limassol',summary:'The well-known Dasoudi Beach in Germasogeia, Limassol, with a coastal woodland park. The 2025 accessibility guide lists a floating wheelchair. Do not confuse it with the separate Dasoudi beach in Polis Chrysochous. It is not listed as a 2026 Blue Flag beach in the referenced awards list.'},
 'latchi':{name:'Latchi Beach',locality:'Latchi – Polis Chrysochous',district:'Paphos',summary:'A beach near Latchi harbour. The 2025 accessibility guide lists Latchi A, B and C beaches with different facilities.'},
 'lara':{name:'Lara Beach',locality:'Akamas – Ineia / Pegeia',district:'Paphos',summary:'An important sea turtle nesting area. Seasonal protection rules and access restrictions apply. It is not an organised beach with standard facilities.'},
 'toxeftra':{name:'Toxeftra Beach',locality:'Akamas – Pegeia',district:'Paphos',summary:'A protected coastal turtle area. Follow all restrictions and posted signs.'},
 'paramali':{name:'Paramali Beach',locality:'Paramali – Akrotiri area',district:'Limassol',summary:'A coastal area also used for water sports when conditions permit. Check local access rules and restrictions.'},
 'white-river':{name:'White River Beach',locality:'Pegeia – Akamas',district:'Paphos',summary:'A natural beach in the Pegeia area. Access may be difficult and facilities are limited.'},
 'polys-latchi-cove':{name:'Yialos Beach',locality:'Latchi – west of the harbour towards Neo Chorio',district:'Paphos',summary:'A distinct stretch immediately west of Latchi harbour towards Neo Chorio. Mixed sand and pebble, generally quieter than the harbour beach, with limited shade. Organised facilities are not confirmed for this stretch.'},
 'xistarokampos':{name:'Xistarokampos Beach',locality:'Neo Chorio – Akamas',district:'Paphos',summary:'Listed in the 2025 official accessible-beaches guide with a floating wheelchair. Exact pin and seasonal facilities should be confirmed locally.'},
 'chalavro':{name:'Chalavro Beach',locality:'Neo Chorio – Polis Chrysochous area',district:'Paphos',summary:'An officially listed sandy-and-pebble beach in Neo Chorio. The Pafos tourism authority lists watersports, sunbeds and umbrellas in summer, and lifeguards from 15 April to 31 October.'},
 'souli':{name:'Souli Beach',locality:'Neo Chorio – Polis Chrysochous area',district:'Paphos',summary:'An officially listed sandy-and-pebble beach in Neo Chorio. The Pafos tourism authority lists watersports, sunbeds and umbrellas in summer, and lifeguards from 15 April to 31 October.'},
 'akrotiri-pomou':{name:'Akrotiri Pomou – Koskinas Beach',locality:'Pomos',district:'Paphos',summary:'Listed in the 2025 official accessible-beaches guide with a floating wheelchair. Distinct from the smaller coves around Pomos village.'},
 'argaka':{name:'Argaka Beach',locality:'Kato Argaka',district:'Paphos',summary:'A long mixed sand-and-pebble beach backed by banana plantations, with a few tavernas and limited shade. The coast is used by nesting turtles in summer; avoid lights on the sand and respect marked nests.'},
 'limni':{name:'Limni Beach',locality:'Between Polis Chrysochous and Argaka',district:'Paphos',summary:'A long, quiet stretch near the former copper mine, with mixed sand and pebble and very few facilities.'},
 'mavralis':{name:'Mavralis Beach',locality:'Between Limni and Argaka',district:'Paphos',summary:'A small coastal stretch backed by trees, just off the coast road.'},
 'ttakkas-bay':{name:'Ttakkas Bay',locality:'Neo Chorio – road to the Baths of Aphrodite',district:'Paphos',summary:'A small sheltered cove with rock and sand, on the road towards the Baths of Aphrodite. Local listings mention sunbeds and a taverna above the cove.'},
 'pomos-village':{name:'Kanali Pomou (Pomos Municipal Beach)',locality:'Pomos – beside the fishing shelter',district:'Paphos',summary:'The pebble beach beside Pomos fishing shelter, also known as the municipal beach. The shoreline is about 300 metres long. Distinct from the named coves farther south, including Paradise and Tpoulorotsos. Official bathing-water monitoring lists it as Kanali Pomou.'},
 'pachyammos-tillyria':{name:'Pachyammos Beach (Tillyria)',locality:'Pachyammos – Tillyria',district:'Nicosia',summary:'A sandy bay east of Pomos Point, beyond Chrysochou Bay proper. Administratively in Nicosia district, although road access is via Paphos. Parking is available; sunbeds and shade are not confirmed. Distinct from Pachyammos in Kato Paphos and Pachyammos 2 in Geroskipou.'},
 'paradise-pomos':{name:'Paradise Beach',locality:'South of Pomos – Tillyria',district:'Paphos',summary:'A named small cove on the winding coastal stretch south of Pomos village. Access is from the coast road; no organised facilities or shade are listed.'},
 'tpoulorotsos':{name:'Tpoulorotsos Beach',locality:'South of Pomos – Tillyria',district:'Paphos',summary:'A named, quiet cove just south of Pomos village. No facilities are listed; take care on the access and wear suitable footwear.'},
 'omega-kato-pyrgos':{name:'Omega Beach',locality:'Pigenia – Kato Pyrgos',district:'Nicosia',summary:'One of the three best-known Kato Pyrgos beaches. Its shoreline forms a shape resembling the Greek letter omega. Official bathing-water monitoring point: 35.1923, 32.6653.'},
 'apothikes-kato-pyrgos':{name:'Apothikes Beach',locality:'Kato Pyrgos',district:'Nicosia',summary:'One of the three best-known Kato Pyrgos beaches, named after a 1920s agricultural warehouse. Local tourism information describes a sandy shore with seasonal sunbeds and umbrellas.'},
 'kryoneri-kato-pyrgos':{name:'Kryoneri Beach',locality:'Kato Pyrgos',district:'Nicosia',summary:'A pebble beach about 560 metres long, around 2 km west of Kato Pyrgos harbour. Its name refers to cold spring water flowing into the sea. Official bathing-water monitoring point: 35.1844, 32.6911.'},
 'karafa-kato-pyrgos':{name:'Karafa Beach',locality:'Kato Pyrgos – east of the fishing shelter',district:'Nicosia',summary:'A small pebble beach about 470 metres long, east of Kato Pyrgos fishing shelter. Access is via a short turn-off from the coastal road. The official bathing-water profile reported a closure during the last bathing season due to harbour works; current access status should be confirmed before visiting.'}};
const hasGreekBeachText = value => /[\u0370-\u03FF\u1F00-\u1FFF]/.test(String(value||''));
const isTylliriaNicosiaCoast = b => ['pachyammos-tillyria','omega-kato-pyrgos','apothikes-kato-pyrgos','kryoneri-kato-pyrgos','karafa-kato-pyrgos'].includes(b.id);
const districtContextNote = b => {
 if(!isTylliriaNicosiaCoast(b))return '';
 return document.documentElement.lang==='el'
  ? '<div class="district-context" role="note">Σημείωση: Η επαρχία Λευκωσίας έχει ακτογραμμή στην Τηλλυρία. Αυτή η παραλία βρίσκεται στον Κάτω Πύργο / στην περιοχή Τηλλυρίας — όχι στην πόλη της Λευκωσίας.</div>'
  : '<div class="district-context" role="note">Geographical note: Nicosia District has a coastline in Tylliria. This beach is in Kato Pyrgos / the Tylliria area, not in Nicosia city.</div>';
};
const displayBeach = b => {
 if(document.documentElement.lang==='el')return b;
 const t=BEACH_ENGLISH[b.id]||{},out={...b};
 for(const field of ['name','locality','district','summary'])if(hasGreekBeachText(b[field])&&t[field])out[field]=t[field];
 return out;
};
function render(){
 const q=norm($('search').value.trim()), district=$('district').value, locality=$('locality').value, award=$('award').value, access=$('access').value;
 const found=rows.filter(b=>(!district||b.district===district)&&(!locality||b.locality===locality)&&(!award||b.award===award)&&(!access||b.accessibility===access)&&(!q||norm([b.name,b.locality,b.district,b.summary,BEACH_ENGLISH[b.id]?.name,BEACH_ENGLISH[b.id]?.locality,BEACH_ENGLISH[b.id]?.summary].filter(Boolean).join(' ')).includes(q)));
 const shown=found.map(displayBeach);
 $('count').textContent=ui('beachCount',{n:found.length,total:rows.length});
 $('cards').innerHTML=shown.length?shown.map(b=>{const original=rows.find(x=>x.id===b.id)||b;return `<article class="beach-card"><div class="beach-art photo-pending" data-photo-id="${b.id}"><img alt="${b.name}" loading="lazy" decoding="async"><small>${b.district}</small></div><div class="beach-body"><div class="badges"><span class="badge ${b.award===BLUE_FLAG_2026?'blue':'neutral'}">${b.award===BLUE_FLAG_2026?ui('award'):ui('notAwarded')}</span><span class="badge neutral">${ui('access')}: ${b.accessibility==='Δεν αναφέρεται'?ui('notListed'):ui(b.accessibility==='Πλήρης'?'full':'partial')+' · 2025'}</span></div><h2>${b.name}</h2><div class="locality">⌖ ${b.locality}</div>${districtContextNote(b)}<p>${b.summary}</p><div class="card-actions"><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(original.map+' Cyprus')}" target="_blank" rel="noopener">Google Maps ↗</a></div><div class="save-action">${window.ESPERAR_Favorites?.button(b.id,'beach',b.name,b.locality+', '+b.district,b.summary,'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(original.map+' Cyprus'))||''}</div></div></article>`}).join(''):`<p class="empty">${ui('noBeaches')}</p>`;
 loadDirectoryPhotos(found.map(b=>({...b,photoQuery:BEACH_PHOTO_QUERIES[b.id]||b.map})), 'beach');
}
$('totalCount').textContent=rows.length;
$('blueCount').textContent=rows.filter(x=>x.award===BLUE_FLAG_2026).length;
$('accessibleCount').textContent=rows.filter(x=>x.accessibility==='Πλήρης'||x.accessibility==='Μερική').length;
const localityValues=[...new Set(rows.map(x=>x.locality))].sort((a,b)=>a.localeCompare(b,'el'));
localityValues.forEach(x=>{const o=document.createElement('option');o.value=x;o.textContent=x;$('locality').appendChild(o);});
['search','district','locality','award','access'].forEach(id=>$(id).addEventListener(id==='search'?'input':'change',render));
$('reset').addEventListener('click',()=>{['search','district','locality','award','access'].forEach(id=>$(id).value='');render();});
render();
const cmsSafe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function applyPublishedBeaches(){
 try{
  const lang=localStorage.getItem('belovedCyprusLanguage')||document.documentElement.lang||'el';
  const response=await fetch(`/api/public/content?category=beach&lang=${encodeURIComponent(lang)}`,{headers:{Accept:'application/json'}});
  if(!response.ok)return;
  const data=await response.json();
  const hidden=new Set(data.hiddenIds||[]);for(let i=rows.length-1;i>=0;i--)if(hidden.has(rows[i].id))rows.splice(i,1);
  for(const r of data.records||[]){
   const fields=new Set(r.translated_fields||[]);
   const use=(field,value)=>lang==='el'||fields.has(field)?cmsSafe(value):undefined;
   const mapped={id:r.id,name:use('name',r.name),locality:use('locality',r.locality),district:use('district',r.district),summary:use('description',r.description),map:cmsSafe(r.map_search||r.name),award:cmsSafe(r.award||''),accessibility:cmsSafe(r.accessibility||'Δεν αναφέρεται')};
   Object.keys(mapped).forEach(key=>{if(mapped[key]===undefined)delete mapped[key]});
   const i=rows.findIndex(x=>x.id===r.id); if(i>=0)rows[i]={...rows[i],...mapped}; else rows.push({...mapped});
  }
  const select=$('locality'),existing=new Set([...select.options].map(o=>o.value));
  for(const value of [...new Set(rows.map(x=>x.locality))].filter(Boolean).sort((a,b)=>a.localeCompare(b,'el')))if(!existing.has(value)){const o=document.createElement('option');o.value=value;o.textContent=value;select.appendChild(o)}
  $('totalCount').textContent=rows.length;$('blueCount').textContent=rows.filter(x=>x.award===BLUE_FLAG_2026).length;$('accessibleCount').textContent=rows.filter(x=>x.accessibility==='Πλήρης'||x.accessibility==='Μερική').length;render();
 }catch(error){console.warn('Published beach content unavailable; using bundled directory.',error)}
}
applyPublishedBeaches();
document.addEventListener('beloved:languagechange',applyPublishedBeaches);


function applyBeachesLanguage(){
 const en=document.documentElement.lang!=='el',set=(s,v)=>{const e=document.querySelector(s);if(e)e.textContent=v;};
 set('.hero h1',en?'Beaches of Cyprus':'Οι παραλίες της Κύπρου');
 const toolbar=document.querySelector('.toolbar');if(toolbar)toolbar.setAttribute('aria-label',en?'Beach filters':'Φίλτρα παραλιών');
 const search=document.getElementById('search');if(search)search.placeholder=en?'e.g. Nissi, Protaras, Latchi':'π.χ. Νήσι, Πρωταράς, Λατσί';
 const translateOptions=(select,names)=>{if(!select)return;[...select.options].forEach(o=>{if(!o.dataset.originalLabel){o.dataset.originalLabel=o.textContent;o.dataset.originalValue=o.value;}o.value=o.dataset.originalValue;o.textContent=en?(names[o.dataset.originalLabel]||o.dataset.originalLabel):o.dataset.originalLabel;});};
 translateOptions(document.getElementById('district'),{'Αμμόχωστος':'Famagusta','Λάρνακα':'Larnaca','Λεμεσός':'Limassol','Πάφος':'Paphos','Λευκωσία':'Nicosia'});
 const localityEnglish={};for(const b of rows){const translated=BEACH_ENGLISH[b.id]?.locality;if(translated)localityEnglish[b.locality]=translated;}translateOptions(document.getElementById('locality'),localityEnglish);
 translateOptions(document.getElementById('award'),{'Όλες οι παραλίες':'All beaches','Αρχική απονομή 2026':'Initial 2026 award','Δεν περιλαμβάνεται στη λίστα 2026':'Not included in the 2026 list'});
 translateOptions(document.getElementById('access'),{'Όλες':'All','Πλήρης':'Full','Μερική':'Partial','Δεν αναφέρεται':'Not listed'});
 set('.hero > p',en?'Discover beaches by their actual town, community or coastal area — from Nissi and Makronissos to Paphos, Larnaca, Limassol and Akamas. Awards and accessibility information always show their reference year.':'Ανακάλυψε παραλίες ανά πραγματική πόλη, κοινότητα ή παράκτια περιοχή — από τη Νήσι και τον Μακρόνησο μέχρι την Πάφο, τη Λάρνακα, τη Λεμεσό και τον Ακάμα. Οι βραβεύσεις και οι πληροφορίες προσβασιμότητας εμφανίζουν πάντα το έτος αναφοράς τους.');
 set('.stats div:nth-child(1) span',en?'beach listings':'καταχωρίσεις παραλιών');set('.stats div:nth-child(2) span',en?'Blue Flag 2026':'Blue Flag 2026');set('.stats div:nth-child(3) span',en?'2025 accessibility references':'αναφορές προσβασιμότητας 2025');
 set('.note b',en?'How to read the information':'Πώς να διαβάζεις τα στοιχεία');
 set('.note p',en?'The initial 2026 announcement listed 56 beaches. On 17 July 2026, CYMEPA reported that 46 beaches were still flying the Blue Flag. The later update did not identify which individual listings had changed, so the blue label here records the initial 2026 award list and does not confirm that a flag remained active throughout the season. Accessibility information is based on the Deputy Ministry of Tourism 2025 guide. “Not listed” does not mean inaccessible.':'Η αρχική ανακοίνωση του 2026 περιλάμβανε 56 παραλίες. Στις 17 Ιουλίου 2026 η CYMEPA ανέφερε ότι 46 παραλίες εξακολουθούσαν να φέρουν τη Γαλάζια Σημαία. Επειδή η μεταγενέστερη ενημέρωση δεν προσδιορίζει ποιες καταχωρίσεις άλλαξαν, η μπλε ένδειξη εδώ δηλώνει την αρχική λίστα απονομών και όχι επιβεβαίωση ότι η σημαία παρέμεινε ενεργή. Οι ενδείξεις προσβασιμότητας βασίζονται στον οδηγό του Υφυπουργείου Τουρισμού του 2025. «Δεν αναφέρεται» δεν σημαίνει ότι μια παραλία είναι μη προσβάσιμη.');
 const labels=[...document.querySelectorAll('.toolbar label')];if(labels[3])labels[3].childNodes[0].textContent=en?'Initial 2026 award ':'Αρχική απονομή ';if(labels[4])labels[4].childNodes[0].textContent=en?'Accessibility ':'Προσβασιμότητα ';
 set('.resultbar > span',en?'Location is shown separately from the district.':'Η τοποθεσία αναφέρεται ξεχωριστά από την επαρχία.');
 set('.marinas h2',en?'Marinas are not beaches':'Μαρίνες που δεν είναι παραλίες');
 set('.marina-grid article:nth-child(1) b',en?'Ayia Napa Marina':'Μαρίνα Αγίας Νάπας');set('.marina-grid article:nth-child(1) span',en?'Ayia Napa · Famagusta':'Αγία Νάπα · Αμμόχωστος');
 set('.marina-grid article:nth-child(2) b',en?'Limassol Marina':'Μαρίνα Λεμεσού');set('.marina-grid article:nth-child(2) span',en?'Limassol · Limassol':'Λεμεσός · Λεμεσός');
 set('.sources .source-grid a:nth-child(1) b',en?'Visit Cyprus – Beaches':'Visit Cyprus – Παραλίες');set('.sources .source-grid a:nth-child(1) span',en?'Official beach directory and facility filters ↗':'Επίσημος τουριστικός κατάλογος και φίλτρα παροχών ↗');
 set('.sources .source-grid a:nth-child(3) b',en?'Department of Environment':'Τμήμα Περιβάλλοντος');set('.sources .source-grid a:nth-child(3) span',en?'Bathing water quality monitoring ↗':'Παρακολούθηση ποιότητας νερών κολύμβησης ↗');
 set('.sources .source-grid a:nth-child(4) b',en?'Paralimni–Deryneia Municipality':'Δήμος Παραλιμνίου–Δερύνειας');set('.sources .source-grid a:nth-child(4) span',en?'Local guide to Protaras and Paralimni beaches ↗':'Τοπικός οδηγός παραλιών Πρωταρά και Παραλιμνίου ↗');
 set('.marinas p',en?'The two marinas in the 2026 Blue Flag announcement are listed separately and are not included in the beach count.':'Οι δύο μαρίνες που αναφέρονται στην ανακοίνωση Blue Flag 2026 εμφανίζονται χωριστά, ώστε να μην προσμετρώνται στον αριθμό παραλιών.');
 document.querySelectorAll('.marina-grid article a').forEach(a=>{if(en)a.textContent='Map ↗';});
 set('.sources h2',en?'Official information and safety':'Επίσημες πληροφορίες και ασφάλεια');
 set('.disclaimer',en?'Facilities, lifeguards, access, restrictions and water quality may change. Check official updates and beach signs on the day of your visit. Blue Flag does not guarantee that every service operates year-round.':'Οι εγκαταστάσεις, οι ναυαγοσώστες, η πρόσβαση, οι περιορισμοί και η ποιότητα νερού μπορεί να μεταβάλλονται. Έλεγξε την επίσημη ενημέρωση και τις πινακίδες στην παραλία την ημέρα της επίσκεψης. Η Γαλάζια Σημαία δεν εγγυάται ότι κάθε υπηρεσία λειτουργεί όλο το έτος.');
 const footer=document.querySelector('footer');if(footer)footer.textContent=en?'♡ ESPERAR Cyprus · Beach guide with dated sources and clear location distinctions.':'♡ ESPERAR Cyprus · Οδηγός παραλιών με χρονολογημένες πηγές και σαφή διάκριση τοποθεσίας.';
}
document.addEventListener('beloved:languagechange',()=>{applyBeachesLanguage();render();});
applyBeachesLanguage();
