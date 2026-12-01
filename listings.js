const $=id=>document.getElementById(id);
const api=async(path,options={})=>{
 const headers={...(options.headers||{})};
 if(!(options.body instanceof FormData)) headers["Content-Type"]="application/json";
 const response=await fetch(path,{...options,headers,credentials:"same-origin"});
 const data=await response.json().catch(()=>({}));
 if(!response.ok) throw new Error(data.error||(document.documentElement.lang==="el"?"Παρουσιάστηκε σφάλμα.":"An error occurred."));
 return data;
};
const esc=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const statusName=s=>{const en=document.documentElement.lang!=="el";return ({pending_review:en?"Under review":"Σε έλεγχο",published:en?"Published":"Δημοσιευμένη",rejected:en?"Changes required":"Χρειάζεται διόρθωση"}[s]||s)};
async function loadListings(){
 $("listingItems").innerHTML=`<p class="muted">${document.documentElement.lang==="el"?"Φόρτωση…":"Loading…"}</p>`;
 try{
  const {listings}=await api("/api/partner/listings");
  if(!listings.length){$("listingItems").innerHTML=`<p class="muted">${document.documentElement.lang==="el"?"Δεν έχεις δημιουργήσει ακόμη καταχωρίσεις.":"You have not created any listings yet."}</p>`;return;}
  $("listingItems").innerHTML=listings.map(item=>`
   <article class="listing" data-id="${esc(item.id)}">
    <div class="listing-head"><div><h3>${esc(item.title)}</h3><p class="muted">${esc(item.area)} · ${esc(item.listing_type)}</p></div><span class="pill ${esc(item.status)}">${statusName(item.status)}</span></div>
    <p>${esc(item.description)}</p><p class="muted">${esc(item.price_note)}</p>
    <div class="photos">${item.images.map(img=>`<figure><a href="${esc(img.originalUrl||img.largeUrl||img.url)}" target="_blank" rel="noopener" aria-label="Άνοιγμα πρωτότυπης φωτογραφίας"><img src="${esc(img.thumbUrl||img.url)}" alt="Φωτογραφία καταχώρισης" loading="lazy" decoding="async"></a><button type="button" data-delete-image="${esc(img.id)}" aria-label="Διαγραφή φωτογραφίας">×</button></figure>`).join("")}</div>
    <div class="actions"><button type="button" data-edit="${esc(item.id)}">${document.documentElement.lang==="el"?"Επεξεργασία":"Edit"}</button><button type="button" class="secondary" data-add-images="${esc(item.id)}">${document.documentElement.lang==="el"?"Προσθήκη φωτογραφιών":"Add photos"}</button><button type="button" class="danger" data-delete="${esc(item.id)}">${document.documentElement.lang==="el"?"Διαγραφή":"Delete"}</button></div>
    <form class="editbox" data-edit-form="${esc(item.id)}" hidden>
     <label>Τίτλος<input name="title" maxlength="120" value="${esc(item.title)}" required></label>
     <label>Περιοχή<input name="area" maxlength="120" value="${esc(item.area)}" required></label>
     <label>Περιγραφή<textarea name="description" maxlength="2000" rows="4" required>${esc(item.description)}</textarea></label>
     <label>Τιμή / σημείωση<input name="price_note" maxlength="160" value="${esc(item.price_note)}"></label>
     <div class="actions"><button>Αποθήκευση αλλαγών</button><button type="button" class="secondary" data-cancel="${esc(item.id)}">Άκυρο</button></div>
    </form>
    <form hidden data-image-form="${esc(item.id)}"><input type="file" name="images" accept="image/jpeg,image/png,image/webp" multiple><button>Ανέβασμα φωτογραφιών</button></form>
   </article>`).join("");
  bindListingActions();
 }catch(error){
  $("listingItems").innerHTML=`<p class="status">${esc(error.message)} Αν δεν έχεις συνδεθεί, άνοιξε πρώτα την πύλη συνεργατών.</p>`;
 }
}
function bindListingActions(){
 document.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>{const f=document.querySelector(`[data-edit-form="${b.dataset.edit}"]`);f.hidden=!f.hidden;});
 document.querySelectorAll("[data-cancel]").forEach(b=>b.onclick=()=>document.querySelector(`[data-edit-form="${b.dataset.cancel}"]`).hidden=true);
 document.querySelectorAll("[data-edit-form]").forEach(form=>form.onsubmit=async e=>{
  e.preventDefault();const id=form.dataset.editForm;const payload=Object.fromEntries(new FormData(form).entries());
  try{await api(`/api/partner/listings/${id}`,{method:"PATCH",body:JSON.stringify(payload)});await loadListings();}
  catch(err){alert(err.message);}
 });
 document.querySelectorAll("[data-delete]").forEach(b=>b.onclick=async()=>{
  if(!confirm("Να διαγραφεί οριστικά αυτή η καταχώριση και οι φωτογραφίες της;"))return;
  try{await api(`/api/partner/listings/${b.dataset.delete}`,{method:"DELETE"});await loadListings();}catch(err){alert(err.message);}
 });
 document.querySelectorAll("[data-add-images]").forEach(b=>b.onclick=()=>{const f=document.querySelector(`[data-image-form="${b.dataset.addImages}"]`);f.hidden=!f.hidden;});
 document.querySelectorAll("[data-image-form]").forEach(form=>form.onsubmit=async e=>{
  e.preventDefault();const id=form.dataset.imageForm;const fd=new FormData(form);
  try{await api(`/api/partner/listings/${id}/images`,{method:"POST",body:fd});await loadListings();}catch(err){alert(err.message);}
 });
 document.querySelectorAll("[data-delete-image]").forEach(b=>b.onclick=async()=>{
  const article=b.closest(".listing");const id=article.dataset.id;
  if(!confirm("Να διαγραφεί αυτή η φωτογραφία;"))return;
  try{await api(`/api/partner/listings/${id}/images/${b.dataset.deleteImage}`,{method:"DELETE"});await loadListings();}catch(err){alert(err.message);}
 });
}
$("listingForm").elements.images.addEventListener("change",e=>{
 $("fileNames").textContent=[...e.target.files].map(f=>f.name).join(" · ")||"Δεν έχουν επιλεγεί φωτογραφίες.";
});
$("listingForm").addEventListener("submit",async e=>{
 e.preventDefault();const form=e.currentTarget;const files=form.elements.images.files;
 if(files.length>5){$("createStatus").textContent="Επίλεξε έως 5 φωτογραφίες κάθε φορά.";return;}
 const fd=new FormData(form);
 $("submitListing").disabled=true;
 try{const result=await api("/api/partner/listings",{method:"POST",body:fd});$("createStatus").textContent=result.message;$("createStatus").style.color="#147b73";form.reset();$("fileNames").textContent="Δεν έχουν επιλεγεί φωτογραφίες.";await loadListings();}
 catch(err){$("createStatus").textContent=err.message;$("createStatus").style.color="#a33b32";}
 finally{$("submitListing").disabled=false;}
});
$("refreshBtn").onclick=loadListings;
loadListings();
