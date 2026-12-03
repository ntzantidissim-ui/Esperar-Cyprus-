const $=id=>document.getElementById(id);
const escapeHtml=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const categoryNames={accommodation:"accommodation",restaurant:"restaurant",transport:"transport",tour:"tour",activity:"activity",other:"other"};
const ui=(key,vars={})=>window.BelovedCyprusI18n?.t(key,vars)||key;
let timer;
const catalogAreaLabels={"Λευκωσία":"Nicosia","Λεμεσός":"Limassol","Λάρνακα":"Larnaca","Πάφος":"Paphos","Αγία Νάπα":"Ayia Napa","Παραλίμνι":"Paralimni","Πρωταράς":"Protaras","Τρόοδος":"Troodos","Επαρχία Λάρνακας":"Larnaca District","Επαρχία Πάφου":"Paphos District","Επαρχία Λεμεσού":"Limassol District","Επαρχία Λευκωσίας":"Nicosia District"};
const cityChoices=[
 {value:"Λευκωσία",en:"Nicosia",el:"Λευκωσία"},
 {value:"Επαρχία Λευκωσίας",en:"Nicosia District",el:"Επαρχία Λευκωσίας"},
 {value:"Λεμεσός",en:"Limassol",el:"Λεμεσός"},
 {value:"Επαρχία Λεμεσού",en:"Limassol District",el:"Επαρχία Λεμεσού"},
 {value:"Λάρνακα",en:"Larnaca",el:"Λάρνακα"},
 {value:"Επαρχία Λάρνακας",en:"Larnaca District",el:"Επαρχία Λάρνακας"},
 {value:"Πάφος",en:"Paphos",el:"Πάφος"},
 {value:"Επαρχία Πάφου",en:"Paphos District",el:"Επαρχία Πάφου"},
 {value:"Αγία Νάπα",en:"Ayia Napa",el:"Αγία Νάπα"},
 {value:"Παραλίμνι",en:"Paralimni",el:"Παραλίμνι"},
 {value:"Πρωταράς",en:"Protaras",el:"Πρωταράς"},
 {value:"Τρόοδος",en:"Troodos",el:"Τρόοδος"}
];
function localized(item){
 const lang=document.documentElement.lang||"en";
 const t=item.translations?.[lang]||(lang==="el"?null:item.translations?.en)||{};
 return {...item,...t,title:t.title||item.title,area:t.area||item.area,description:t.description||item.description,price_note:t.price_note||item.price_note};
}
function areaMatches(itemArea,selected){
 if(!selected)return true;
 const area=String(itemArea||"").toLocaleLowerCase();
 if(selected==="Επαρχία Λάρνακας")return area.includes("larnaca district")||area.includes("επαρχία λάρνακας");
 if(selected==="Επαρχία Πάφου")return area.includes("paphos district")||area.includes("επαρχία πάφου");
 if(selected==="Επαρχία Λεμεσού")return area.includes("limassol district")||area.includes("επαρχία λεμεσού");
 if(selected==="Επαρχία Λευκωσίας")return area.includes("nicosia district")||area.includes("επαρχία λευκωσίας");
 const english=(catalogAreaLabels[selected]||selected).toLocaleLowerCase();
 const greekStems={"Λευκωσία":"λευκωσ","Επαρχία Λευκωσίας":"επαρχία λευκωσίας","Λεμεσός":"λεμεσ","Λάρνακα":"λάρνακ","Πάφος":"πάφ","Αγία Νάπα":"αγία νάπα","Παραλίμνι":"παραλίμν","Πρωταράς":"πρωταρά","Τρόοδος":"τρόοδο"};
 const matches=area.includes(english)||area.includes(selected.toLocaleLowerCase())||(greekStems[selected]&&area.includes(greekStems[selected]));
 if(selected==="Λάρνακα")return matches&&!area.includes("district")&&!area.includes("επαρχία");
 if(selected==="Πάφος")return matches&&!area.includes("district")&&!area.includes("επαρχία");
 if(selected==="Λεμεσός")return matches&&!area.includes("district")&&!area.includes("επαρχία");
 if(selected==="Λευκωσία")return matches&&!area.includes("district")&&!area.includes("επαρχία");
 return matches;
}
function card(raw){
 const item=localized(raw),image=item.images?.[0];
 const photo=image?'<img src="'+escapeHtml(image.thumbUrl)+'" srcset="'+escapeHtml(image.thumbUrl)+' 480w, '+escapeHtml(image.imageUrl)+' 1200w" sizes="(max-width:540px) 100vw, (max-width:800px) 50vw, 33vw" alt="'+escapeHtml(item.title)+'" loading="lazy" decoding="async">':(item.website_url?'<div class="no-photo accommodation-photo-pending" data-photo-query="'+escapeHtml(raw.title||item.title)+'" aria-label="Photo pending verification">ESPERAR</div>':'<div class="no-photo" aria-label="No verified photo available">ESPERAR</div>');
 const website=item.website_url?'<p class="source-link"><a href="'+escapeHtml(item.website_url)+'" target="_blank" rel="noopener noreferrer">Official website ↗</a></p>':"";
 const phone=item.phone?'<p class="contact">'+escapeHtml(item.phone)+'</p>':"";
 const address=item.address?'<p class="contact">'+escapeHtml(item.address)+'</p>':"";
 const mapQuery=[item.title,item.address,item.area,"Cyprus"].filter(Boolean).join(", ");
 const mapUrl='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(mapQuery);
 const mapLink='<p class="map-link"><a href="'+mapUrl+'" target="_blank" rel="noopener noreferrer">Google Maps ↗</a></p>';
 const favId=String(item.id||[item.title,item.area].join("|"));
 const save=window.ESPERAR_Favorites?.button(favId,item.listing_type||"business",item.title,item.area,item.description,mapUrl)||"";
 return '<article class="listing-card"><div class="photo">'+photo+'</div><div class="card-body"><span class="tag">'+escapeHtml(ui(categoryNames[item.listing_type]||"other"))+'</span><h2>'+escapeHtml(item.title)+'</h2><p class="location">📍 '+escapeHtml(item.area)+'</p><p class="desc">'+escapeHtml(item.description)+'</p>'+(item.price_note?'<p class="price">'+escapeHtml(item.price_note)+'</p>':"")+address+phone+mapLink+website+'<div class="save-action">'+save+'</div></div></article>';
}
const accommodationPhotoCache=new Map(),accommodationPhotoPending=new Set();
const photoStopWords=new Set(["the","hotel","hotels","resort","resorts","boutique","deluxe","apartments","apartment","suites","suite","spa","and","by","only","adults","restaurant","restaurants","cafe","cafes","coffee","bar","bars","lounge","club","grill","kitchen","taverna","tavern","shop","store","market","cyprus","larnaca","limassol","paphos","nicosia","ayia","napa","protaras","paralimni"]);
const photoTokens=value=>String(value||"").toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9 ]/g," ").split(/\s+/).filter(x=>x.length>2&&!photoStopWords.has(x));
async function findAccommodationPhoto(name){
 if(accommodationPhotoCache.has(name))return accommodationPhotoCache.get(name);
 if(accommodationPhotoPending.has(name))return null;
 accommodationPhotoPending.add(name);
 try{
  const params=new URLSearchParams({action:"query",generator:"search",gsrsearch:name,gsrnamespace:"6",gsrlimit:"8",prop:"imageinfo",iiprop:"url|extmetadata",iiurlwidth:"1100",format:"json",origin:"*"});
  const response=await fetch("https://commons.wikimedia.org/w/api.php?"+params.toString(),{headers:{Accept:"application/json"}});
  if(!response.ok)throw new Error("Commons lookup failed");
  const data=await response.json(),tokens=photoTokens(name);
  const candidates=Object.values(data.query?.pages||{}).map(page=>{const title=photoTokens(page.title);const matched=tokens.filter(t=>title.includes(t)).length;return {page,matched,ratio:tokens.length?matched/tokens.length:0};}).filter(x=>x.matched>=Math.min(2,tokens.length)&&x.ratio>=0.6&&x.page.imageinfo?.[0]?.thumburl).sort((a,b)=>b.ratio-a.ratio||b.matched-a.matched);
  const candidate=candidates[0]?.page,info=candidate?.imageinfo?.[0];
  const photo=info?{url:info.thumburl,page:info.descriptionurl||"",title:candidate.title,artist:info.extmetadata?.Artist?.value||info.extmetadata?.Credit?.value||"Wikimedia Commons contributor",license:info.extmetadata?.LicenseShortName?.value||"See file page"}:null;
  accommodationPhotoCache.set(name,photo);return photo;
 }catch(error){console.warn("Accommodation photo lookup failed",name,error);accommodationPhotoCache.set(name,null);return null;}
 finally{accommodationPhotoPending.delete(name);}
}
function loadAccommodationPhotos(){
 document.querySelectorAll(".accommodation-photo-pending").forEach(el=>{
  if(el.dataset.photoObserved)return;el.dataset.photoObserved="1";
  const run=async()=>{const name=el.dataset.photoQuery,photo=await findAccommodationPhoto(name);if(!photo||!el.isConnected)return;const wrap=el.closest(".photo");if(!wrap)return;const img=document.createElement("img");img.src=photo.url;img.alt=name+" — verified Wikimedia Commons image";img.loading="lazy";img.decoding="async";wrap.replaceChildren(img);if(photo.page){const credit=document.createElement("a");credit.className="photo-credit";credit.href=photo.page;credit.target="_blank";credit.rel="noopener noreferrer";credit.textContent="Photo: "+photo.artist+" · "+photo.license;wrap.appendChild(credit);}};
  if("IntersectionObserver"in window){const observer=new IntersectionObserver(entries=>{if(entries.some(x=>x.isIntersecting)){observer.disconnect();run();}},{rootMargin:"180px"});observer.observe(el);}else run();
 });
}
function matchesStayCategory(item,category){
 const text=[item.classification,item.property_type,item.kind,item.title,item.description].filter(Boolean).join(" ").toLocaleLowerCase();
 const has=re=>re.test(text);
 if(category==="luxury")return has(/\\b(4|5)[- ]star\\b|\\b(4|5) star\\b|luxury|resort/);
 if(category==="boutique")return has(/boutique/);
 if(category==="apartments")return has(/apartment|aparthotel|serviced suite|serviced accommodation|suite/)&&!has(/villa/);
 if(category==="villas")return has(/villa|holiday home|holiday cottage|tourist villa|tourist village/);
 if(category==="traditional")return has(/guesthouse|guest house|traditional|agro[- ]hotel|bed ?& ?breakfast/);
 if(category==="hotel")return has(/hotel/)&&!has(/hotel apartments|hotel apartment|aparthotel|guesthouse|guest house|traditional house/);
 return true;
}
function curatedMatches(){
 const q=$("q").value.trim().toLocaleLowerCase(),type=$("type").value,area=$("area").value;
 return (window.ESPERAR_CURATED_ACCOMMODATION||[]).filter(raw=>{
  const item=localized(raw);
  if(item.listing_type!=="accommodation")return false;
  if(type&&!matchesStayCategory(item,type))return false;
  if(area&&!areaMatches(item.area,area))return false;
  if(q&&!([item.title,item.area,item.description,item.address||""].join(" ").toLocaleLowerCase().includes(q)))return false;
  return true;
 });
}
function mergeUnique(curated,partner){
 const seen=new Set(),out=[];
 for(const raw of [...curated,...partner]){
  const item=localized(raw),key=String(item.title||"").trim().toLowerCase()+"|"+String(item.area||"").trim().toLowerCase();
  if(seen.has(key))continue;
  seen.add(key);out.push(raw);
 }
 return out;
}
function renderCityPicker(){
 const box=$("accommodationCities"),isAccommodation=true,lang=document.documentElement.lang||"en";
 box.hidden=!isAccommodation;
 if(!isAccommodation)return;
 const selected=$("area").value;
 box.innerHTML='<p class="city-picker-title">'+(lang==="el"?"Επίλεξε πόλη ή περιοχή για να δεις μόνο τα αντίστοιχα καταλύματα":"Choose a city or area to see only its accommodation")+'</p><div class="city-buttons">'+cityChoices.map(city=>'<button type="button" class="city-button'+(selected===city.value?' active':'')+'" data-city="'+escapeHtml(city.value)+'" aria-pressed="'+(selected===city.value?'true':'false')+'">'+escapeHtml(lang==="el"?city.el:city.en)+'</button>').join("")+'</div>';
}
async function load(){
 renderCityPicker();
 const area=$("area").value,type=$("type").value;

 const params=new URLSearchParams();params.set("lang",document.documentElement.lang||"en");
 if($("q").value.trim())params.set("q",$("q").value.trim());
 params.set("type","accommodation");
 if(area){params.set("area",area);params.set("area_en",catalogAreaLabels[area]||area);}
 $("results").innerHTML='<p class="empty">'+ui("searching")+'</p>';
 const curated=curatedMatches();let partner=[];
 try{
  const response=await fetch("/api/public/listings?"+params,{headers:{Accept:"application/json"}});
  if(!response.ok)throw new Error(ui("serverError"));
  const data=await response.json();partner=Array.isArray(data.listings)?data.listings.filter(x=>x.listing_type==="accommodation"):[];
 }catch(error){
  if(!curated.length){$("resultCount").textContent="";$("results").innerHTML='<p class="empty">'+escapeHtml(error.message)+'</p>';return;}
 }
 let results=mergeUnique(curated,partner);
 if(area)results=results.filter(raw=>areaMatches(localized(raw).area,area));
 $("resultCount").textContent=results.length+" "+ui(results.length===1?"listingOne":"listingMany");
 $("results").innerHTML=results.length?results.map(card).join(""):'<p class="empty">'+ui("noListings")+'</p>';
 loadAccommodationPhotos();
}
function applyCatalogAreaLabels(){const english=document.documentElement.lang!=="el";[...$("area").options].forEach(option=>{if(catalogAreaLabels[option.value])option.textContent=english?catalogAreaLabels[option.value]:option.value;});}
function delayedLoad(){clearTimeout(timer);timer=setTimeout(load,250);}
$("q").addEventListener("input",delayedLoad);
$("type").addEventListener("change",load);
$("area").addEventListener("change",load);
$("accommodationCities").addEventListener("click",event=>{const button=event.target.closest("[data-city]");if(!button)return;$("area").value=button.dataset.city;load();});
$("clear").addEventListener("click",()=>{$("q").value="";$("type").value="";$("area").value="";load();});
const initialType=new URLSearchParams(window.location.search).get("type");if(["hotel","luxury","boutique","apartments","villas","traditional"].includes(initialType))$("type").value=initialType;
applyCatalogAreaLabels();load();
document.addEventListener("beloved:languagechange",()=>{applyCatalogAreaLabels();load();});
