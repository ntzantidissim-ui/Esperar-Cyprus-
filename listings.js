const $=id=>document.getElementById(id);
const listingMessages={
"Χρειάζεται σύνδεση συνεργάτη.":"Partner sign-in is required.",
"Η σύνδεση έληξε. Συνδέσου ξανά.":"Your session has expired. Please sign in again.",
"Δεν βρέθηκε η καταχώριση.":"The listing could not be found.",
"Έλεγξε τα πεδία και τα όρια χαρακτήρων.":"Please check the fields and character limits.",
"Δεν υπάρχουν αλλαγές.":"There are no changes to save.",
"Μπορείς να ανεβάσεις έως 5 φωτογραφίες κάθε φορά.":"You can upload up to 5 photos at a time.",
"Μπορείς να έχεις έως 10 φωτογραφίες ανά καταχώριση.":"You can have up to 10 photos per listing.",
"Η καταχώριση υποβλήθηκε για έλεγχο. Δεν εμφανίζεται δημόσια πριν εγκριθεί.":"Your listing has been submitted for review. It will not be public until approved.",
"Οι αλλαγές υποβλήθηκαν ξανά για έλεγχο.":"Your changes have been resubmitted for review.",
"Οι φωτογραφίες προστέθηκαν. Η καταχώριση χρειάζεται ξανά έγκριση.":"Photos were added. The listing must be approved again."
};
const localizeListingMessage=message=>{
 if(document.documentElement.lang==="el")return message;
 const value=String(message||"");
 return listingMessages[value]||(/[\u0370-\u03ff\u1f00-\u1fff]/.test(value)?"Something went wrong. Please try again or sign in again.":value);
};
const api=async(path,options={})=>{
 const headers={...(options.headers||{})};
 if(!(options.body instanceof FormData)) headers["Content-Type"]="application/json";
 const response=await fetch(path,{...options,headers,credentials:"same-origin"});
 const data=await response.json().catch(()=>({}));
 if(!response.ok) throw new Error(localizeListingMessage(data.error||(document.documentElement.lang==="el"?"Παρουσιάστηκε σφάλμα.":"An error occurred.")));
 if(data.message)data.message=localizeListingMessage(data.message);
 return data;
};
const esc=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const statusName=s=>{const en=document.documentElement.lang!=="el";return ({pending_review:en?"Under review":"Σε έλεγχο",published:en?"Published":"Δημοσιευμένη",rejected:en?"Changes required":"Χρειάζεται διόρθωση"}[s]||s)};
const listingTypeName=type=>{const en=document.documentElement.lang!=="el";return ({accommodation:en?"Accommodation":"Διαμονή",restaurant:en?"Restaurant / Café":"Εστιατόριο / Καφέ",transport:en?"Transport":"Μεταφορές",tour:en?"Tour":"Εκδρομή",activity:en?"Activity":"Δραστηριότητα",other:en?"Other":"Άλλο"}[type]||type)};
async function loadListings(){
 $("listingItems").innerHTML=`<p class="muted">${document.documentElement.lang==="el"?"Φόρτωση…":"Loading…"}</p>`;
 try{
  const {listings}=await api("/api/partner/listings");
  if(!listings.length){$("listingItems").innerHTML=`<p class="muted">${document.documentElement.lang==="el"?"Δεν έχεις δημιουργήσει ακόμη καταχωρίσεις.":"You have not created any listings yet."}</p>`;return;}
  $("listingItems").innerHTML=listings.map(item=>{const en=item.translations?.en||{},english=document.documentElement.lang!=="el";const displayTitle=english?(en.title||item.title):item.title,displayArea=english?(en.area||item.area):item.area,displayDescription=english?(en.description||item.description):item.description,displayPrice=english?(en.price_note||item.price_note):item.price_note;return `
   <article class="listing" data-id="${esc(item.id)}">
    <div class="listing-head"><div><h3>${esc(displayTitle)}</h3><p class="muted">${esc(displayArea)} · ${esc(listingTypeName(item.listing_type))}</p></div><span class="pill ${esc(item.status)}">${statusName(item.status)}</span></div>
    <p>${esc(displayDescription)}</p><p class="muted">${esc(displayPrice)}</p>
    <div class="photos">${item.images.map(img=>`<figure><a href="${esc(img.originalUrl||img.largeUrl||img.url)}" target="_blank" rel="noopener" aria-label="${document.documentElement.lang==="el"?"Άνοιγμα πρωτότυπης φωτογραφίας":"Open original photo"}"><img src="${esc(img.thumbUrl||img.url)}" alt="${document.documentElement.lang==="el"?"Φωτογραφία καταχώρισης":"Listing photo"}" loading="lazy" decoding="async"></a><button type="button" data-delete-image="${esc(img.id)}" aria-label="${document.documentElement.lang==="el"?"Διαγραφή φωτογραφίας":"Delete photo"}">×</button></figure>`).join("")}</div>
    <div class="actions"><button type="button" data-edit="${esc(item.id)}">${document.documentElement.lang==="el"?"Επεξεργασία":"Edit"}</button><button type="button" class="secondary" data-add-images="${esc(item.id)}">${document.documentElement.lang==="el"?"Προσθήκη φωτογραφιών":"Add photos"}</button><button type="button" class="danger" data-delete="${esc(item.id)}">${document.documentElement.lang==="el"?"Διαγραφή":"Delete"}</button></div>
    <form class="editbox" data-edit-form="${esc(item.id)}" hidden>
     <label>${document.documentElement.lang==="el"?"Τίτλος":"Title"}<input name="title" maxlength="120" value="${esc(item.title)}" required></label>
     <label>${document.documentElement.lang==="el"?"Περιοχή":"Area"}<input name="area" maxlength="120" value="${esc(item.area)}" required></label>
     <label>${document.documentElement.lang==="el"?"Περιγραφή":"Description"}<textarea name="description" maxlength="2000" rows="4" required>${esc(item.description)}</textarea></label>
     <div class="translation-editor"><h4>${english?"English version (optional)":"Αγγλική έκδοση (προαιρετικά)"}</h4>
      <label>${english?"English title":"Αγγλικός τίτλος"}<input name="title_en" maxlength="120" value="${esc(en.title||"")}"></label>
      <label>${english?"English area":"Αγγλική περιοχή"}<input name="area_en" maxlength="120" value="${esc(en.area||"")}"></label>
      <label>${english?"English description":"Αγγλική περιγραφή"}<textarea name="description_en" maxlength="2000" rows="4">${esc(en.description||"")}</textarea></label>
      <label>${english?"English price / note":"Αγγλική τιμή / σημείωση"}<input name="price_note_en" maxlength="160" value="${esc(en.price_note||"")}"></label>
     </div>
     <label>${document.documentElement.lang==="el"?"Τιμή / σημείωση":"Price / note"}<input name="price_note" maxlength="160" value="${esc(item.price_note)}"></label>
     <div class="actions"><button>${document.documentElement.lang==="el"?"Αποθήκευση αλλαγών":"Save changes"}</button><button type="button" class="secondary" data-cancel="${esc(item.id)}">${document.documentElement.lang==="el"?"Άκυρο":"Cancel"}</button></div>
    </form>
    <form hidden data-image-form="${esc(item.id)}"><input type="file" name="images" accept="image/jpeg,image/png,image/webp" multiple><button>${document.documentElement.lang==="el"?"Ανέβασμα φωτογραφιών":"Upload photos"}</button></form>
   </article>`;}).join("");
  bindListingActions();
 }catch(error){
  $("listingItems").innerHTML=`<p class="status">${esc(error.message)} ${document.documentElement.lang==="el"?"Αν δεν έχεις συνδεθεί, άνοιξε πρώτα την πύλη συνεργατών.":"If you are not signed in, open the partner portal first."}</p>`;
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
  if(!confirm(document.documentElement.lang==="el"?"Να διαγραφεί οριστικά αυτή η καταχώριση και οι φωτογραφίες της?":"Permanently delete this listing and its photos?"))return;
  try{await api(`/api/partner/listings/${b.dataset.delete}`,{method:"DELETE"});await loadListings();}catch(err){alert(err.message);}
 });
 document.querySelectorAll("[data-add-images]").forEach(b=>b.onclick=()=>{const f=document.querySelector(`[data-image-form="${b.dataset.addImages}"]`);f.hidden=!f.hidden;});
 document.querySelectorAll("[data-image-form]").forEach(form=>form.onsubmit=async e=>{
  e.preventDefault();const id=form.dataset.imageForm;const fd=new FormData(form);
  try{await api(`/api/partner/listings/${id}/images`,{method:"POST",body:fd});await loadListings();}catch(err){alert(err.message);}
 });
 document.querySelectorAll("[data-delete-image]").forEach(b=>b.onclick=async()=>{
  const article=b.closest(".listing");const id=article.dataset.id;
  if(!confirm(document.documentElement.lang==="el"?"Να διαγραφεί αυτή η φωτογραφία;":"Delete this photo?"))return;
  try{await api(`/api/partner/listings/${id}/images/${b.dataset.deleteImage}`,{method:"DELETE"});await loadListings();}catch(err){alert(err.message);}
 });
}
$("listingForm").elements.images.addEventListener("change",e=>{
 $("fileNames").textContent=[...e.target.files].map(f=>f.name).join(" · ")||(document.documentElement.lang==="el"?"Δεν έχουν επιλεγεί φωτογραφίες.":"No photos selected.");
});
$("listingForm").addEventListener("submit",async e=>{
 e.preventDefault();const form=e.currentTarget;const files=form.elements.images.files;
 if(files.length>5){$("createStatus").textContent=document.documentElement.lang==="el"?"Επίλεξε έως 5 φωτογραφίες κάθε φορά.":"Select up to 5 photos at a time.";return;}
 const fd=new FormData(form);
 $("submitListing").disabled=true;
 try{const result=await api("/api/partner/listings",{method:"POST",body:fd});$("createStatus").textContent=localizeListingMessage(result.message);$("createStatus").style.color="#147b73";form.reset();$("fileNames").textContent=document.documentElement.lang==="el"?"Δεν έχουν επιλεγεί φωτογραφίες.":"No photos selected.";await loadListings();}
 catch(err){$("createStatus").textContent=err.message;$("createStatus").style.color="#a33b32";}
 finally{$("submitListing").disabled=false;}
});
$("refreshBtn").onclick=loadListings;
loadListings();
