const $=id=>document.getElementById(id);
const escapeHtml=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const categoryNames={accommodation:"accommodation",restaurant:"restaurant",transport:"transport",tour:"tour",activity:"activity",other:"other"};
const ui=(key,vars={})=>window.BelovedCyprusI18n?.t(key,vars)||key;
let timer;
function localized(item){
 const lang=document.documentElement.lang||"en";
 const t=item.translations?.[lang]||(lang==="el"?null:item.translations?.en)||{};
 return {...item,...t,title:t.title||item.title,area:t.area||item.area,description:t.description||item.description,price_note:t.price_note||item.price_note};
}
function card(raw){
 const item=localized(raw),image=item.images?.[0];
 const photo=image?'<img src="'+escapeHtml(image.thumbUrl)+'" srcset="'+escapeHtml(image.thumbUrl)+' 480w, '+escapeHtml(image.imageUrl)+' 1200w" sizes="(max-width:540px) 100vw, (max-width:800px) 50vw, 33vw" alt="'+escapeHtml(item.title)+'" loading="lazy" decoding="async">':'<div class="no-photo" aria-label="No photo available">♡</div>';
 const website=item.website_url?'<p class="source-link"><a href="'+escapeHtml(item.website_url)+'" target="_blank" rel="noopener noreferrer">Official website ↗</a></p>':"";
 const phone=item.phone?'<p class="contact">'+escapeHtml(item.phone)+'</p>':"";
 const address=item.address?'<p class="contact">'+escapeHtml(item.address)+'</p>':"";
 return '<article class="listing-card"><div class="photo">'+photo+'</div><div class="card-body"><span class="tag">'+escapeHtml(ui(categoryNames[item.listing_type]||"other"))+'</span><h2>'+escapeHtml(item.title)+'</h2><p class="location">📍 '+escapeHtml(item.area)+'</p><p class="desc">'+escapeHtml(item.description)+'</p>'+(item.price_note?'<p class="price">'+escapeHtml(item.price_note)+'</p>':"")+address+phone+website+'</div></article>';
}
function curatedMatches(){
 const q=$("q").value.trim().toLocaleLowerCase(),type=$("type").value,area=$("area").value;
 return (window.ESPERAR_CURATED_ACCOMMODATION||[]).filter(raw=>{
  const item=localized(raw);
  if(type&&item.listing_type!==type)return false;
  if(area&&item.area!==area&&item.area!==catalogAreaLabels[area])return false;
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
async function load(){
 const params=new URLSearchParams();params.set("lang",document.documentElement.lang||"en");
 if($("q").value.trim())params.set("q",$("q").value.trim());
 if($("type").value)params.set("type",$("type").value);
 if($("area").value){params.set("area",$("area").value);params.set("area_en",catalogAreaLabels[$("area").value]||$("area").value);}
 $("results").innerHTML='<p class="empty">'+ui("searching")+'</p>';
 const curated=curatedMatches();let partner=[];
 try{
  const response=await fetch("/api/public/listings?"+params,{headers:{Accept:"application/json"}});
  if(!response.ok)throw new Error(ui("serverError"));
  const data=await response.json();partner=Array.isArray(data.listings)?data.listings:[];
 }catch(error){
  if(!curated.length){$("resultCount").textContent="";$("results").innerHTML='<p class="empty">'+escapeHtml(error.message)+'</p>';return;}
 }
 const results=mergeUnique(curated,partner);
 $("resultCount").textContent=results.length+" "+ui(results.length===1?"listingOne":"listingMany");
 $("results").innerHTML=results.length?results.map(card).join(""):'<p class="empty">'+ui("noListings")+'</p>';
}
const catalogAreaLabels={"Λευκωσία":"Nicosia","Λεμεσός":"Limassol","Λάρνακα":"Larnaca","Πάφος":"Paphos","Αγία Νάπα":"Ayia Napa","Παραλίμνι":"Paralimni","Πρωταράς":"Protaras","Τρόοδος":"Troodos"};
function applyCatalogAreaLabels(){const english=document.documentElement.lang!=="el";[...$("area").options].forEach(option=>{if(catalogAreaLabels[option.value])option.textContent=english?catalogAreaLabels[option.value]:option.value;});}
applyCatalogAreaLabels();
function delayedLoad(){clearTimeout(timer);timer=setTimeout(load,250);}
$("q").addEventListener("input",delayedLoad);$("type").addEventListener("change",load);$("area").addEventListener("change",load);$("clear").addEventListener("click",()=>{$("q").value="";$("type").value="";$("area").value="";load();});load();
document.addEventListener("beloved:languagechange",()=>{applyCatalogAreaLabels();load();});
