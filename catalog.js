const $=id=>document.getElementById(id);
const escapeHtml=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const categoryNames={accommodation:"accommodation",restaurant:"restaurant",transport:"transport",tour:"tour",activity:"activity",other:"other"};
const ui=(key,vars={})=>window.BelovedCyprusI18n?.t(key,vars)||key;
let timer;
function card(item){const image=item.images?.[0];return `<article class="listing-card"><div class="photo">${image?`<img src="${escapeHtml(image.thumbUrl)}" srcset="${escapeHtml(image.thumbUrl)} 480w, ${escapeHtml(image.imageUrl)} 1200w" sizes="(max-width:540px) 100vw, (max-width:800px) 50vw, 33vw" alt="${escapeHtml(item.title)}" loading="lazy" decoding="async">`:'<div class="no-photo" aria-label="No photo available">♡</div>'}</div><div class="card-body"><span class="tag">${escapeHtml(ui(categoryNames[item.listing_type]||"other"))}</span><h2>${escapeHtml(item.title)}</h2><p class="location">📍 ${escapeHtml(item.area)}</p><p class="desc">${escapeHtml(item.description)}</p>${item.price_note?`<p class="price">${escapeHtml(item.price_note)}</p>`:""}</div></article>`;}
async function load(){const params=new URLSearchParams();params.set("lang",document.documentElement.lang||"en");if($("q").value.trim())params.set("q",$("q").value.trim());if($("type").value)params.set("type",$("type").value);if($("area").value){params.set("area",$("area").value);params.set("area_en",catalogAreaLabels[$("area").value]||$("area").value);}$("results").innerHTML=`<p class="empty">${ui('searching')}</p>`;
 try{const response=await fetch(`/api/public/listings?${params}`,{headers:{Accept:"application/json"}});if(!response.ok)throw new Error(ui("serverError"));const data=await response.json();$("resultCount").textContent=`${data.count} ${ui(data.count===1?"listingOne":"listingMany")}`;$("results").innerHTML=data.listings.length?data.listings.map(card).join(""):`<p class="empty">${ui('noListings')}</p>`;}
 catch(error){$("resultCount").textContent="";$("results").innerHTML=`<p class="empty">${escapeHtml(error.message)}</p>`;}}
const catalogAreaLabels={"Λευκωσία":"Nicosia","Λεμεσός":"Limassol","Λάρνακα":"Larnaca","Πάφος":"Paphos","Αγία Νάπα":"Ayia Napa","Παραλίμνι":"Paralimni","Πρωταράς":"Protaras","Τρόοδος":"Troodos"};
function applyCatalogAreaLabels(){const english=document.documentElement.lang!=="el";[...$("area").options].forEach(option=>{if(catalogAreaLabels[option.value])option.textContent=english?catalogAreaLabels[option.value]:option.value;});}
applyCatalogAreaLabels();
function delayedLoad(){clearTimeout(timer);timer=setTimeout(load,250);}
$("q").addEventListener("input",delayedLoad);$("type").addEventListener("change",load);$("area").addEventListener("change",load);$("clear").addEventListener("click",()=>{$("q").value="";$("type").value="";$("area").value="";load();});load();
document.addEventListener('beloved:languagechange',()=>{applyCatalogAreaLabels();load();});
