(()=>{'use strict';
const $=id=>document.getElementById(id);
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let records=[];
const lang=()=>document.documentElement.lang||'en';
const field=(r,key)=>r.translations?.[lang()]?.[key]||((lang()!=='el'&&r.english?.[key])?r.english[key]:r[key])||'';
function category(r){return r.category==='restaurant'?'restaurant':r.category==='cafe'?'cafe':''}
function render(){
 const q=$('foodSearch').value.trim().toLocaleLowerCase();
 const type=$('foodCategory').value,area=$('foodArea').value;
 const found=records.filter(r=>{
  if(type!=='all'&&category(r)!==type)return false;
  if(area!=='all'&&String(field(r,'locality')||r.locality||'')!==area)return false;
  const hay=[field(r,'name'),field(r,'description'),field(r,'kind'),field(r,'locality'),field(r,'district'),field(r,'address'),field(r,'notes')].join(' ').toLocaleLowerCase();
  return !q||hay.includes(q);
 });
 $('foodCount').textContent=found.length+' places found';
 $('foodResults').innerHTML=found.length?found.map(r=>{
  const name=field(r,'name')||r.name||'Local venue';
  const desc=field(r,'description')||field(r,'kind')||'Venue information';
  const locality=field(r,'locality')||r.locality||'Cyprus';
  const kind=field(r,'kind')||(category(r)==='restaurant'?'Restaurant':'Café & brunch');
  const address=field(r,'address')||r.address||'';
  const notes=field(r,'notes')||r.notes||'';
  const mapQuery=r.map_search||[name,address,locality,'Cyprus'].filter(Boolean).join(', ');
  const phone=r.phone?'<a href="tel:'+esc(String(r.phone).replace(/[^+0-9]/g,''))+'">Call venue</a>':'';
  const website=r.source_url?'<a href="'+esc(r.source_url)+'" target="_blank" rel="noopener noreferrer">Venue / source ↗</a>':'';
  return '<article class="food-card">'+(r.image_url?'<img class="food-card-image" src="'+esc(r.image_url)+'" alt="'+esc(name)+'" loading="lazy" decoding="async">':'')+'<div class="food-card-top"><span class="food-kind">'+esc(kind)+'</span><span class="food-district">'+esc(field(r,'district')||r.district||'')+'</span></div><h2>'+esc(name)+'</h2><p class="food-location">📍 '+esc(locality)+'</p><p>'+esc(desc)+'</p>'+(address?'<p>'+esc(address)+'</p>':'')+(notes?'<p>'+esc(notes)+'</p>':'')+'<div class="food-actions"><a href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(mapQuery)+'" target="_blank" rel="noopener noreferrer">Google Maps ↗</a>'+phone+website+'</div></article>';
 }).join(''):'<p class="food-empty">No places match these filters. Try another search or clear the filters.</p>';
}
async function init(){
 try{
  const response=await fetch('data-registry.json',{cache:'no-cache'});
  if(!response.ok)throw new Error('Directory data could not be loaded.');
  const data=await response.json();
  records=(data.records||[]).filter(r=>['restaurant','cafe'].includes(r.category));
  const areas=[...new Set(records.map(r=>field(r,'locality')||r.locality).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
  $('foodArea').innerHTML='<option value="all">All Cyprus</option>'+areas.map(a=>'<option value="'+esc(a)+'">'+esc(a)+'</option>').join('');
  render();
 }catch(error){$('foodCount').textContent='Directory unavailable';$('foodResults').innerHTML='<p class="food-empty">The food directory could not be loaded. Please refresh the page shortly.</p>';console.error(error);}
}
['foodSearch','foodCategory','foodArea'].forEach(id=>$(id).addEventListener(id==='foodSearch'?'input':'change',render));
$('foodClear').addEventListener('click',()=>{$('foodSearch').value='';$('foodCategory').value='all';$('foodArea').value='all';render();});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();