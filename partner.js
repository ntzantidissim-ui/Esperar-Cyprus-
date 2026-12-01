const form=document.getElementById("partnerForm");
const statusEl=document.getElementById("formStatus");
const submitBtn=document.getElementById("submitBtn");
const gateNotice=document.getElementById("applicationGateNotice");
submitBtn.disabled=true;
(async()=>{
 try{
  const response=await fetch("/api/public/config",{cache:"no-store"});
  if(!response.ok) throw new Error("config unavailable");
  const config=await response.json();
  if(config.partnerApplicationsEnabled){
   submitBtn.disabled=false;
   gateNotice.textContent=document.documentElement.lang==="el"?"Οι αιτήσεις συνεργατών είναι διαθέσιμες. Διάβασε την ενημέρωση απορρήτου πριν από την υποβολή.":"Partner applications are open. Please read the privacy notice before submitting.";
  }else{
   gateNotice.textContent=document.documentElement.lang==="el"?"Οι αιτήσεις συνεργατών δεν έχουν ανοίξει ακόμη. Η φόρμα θα ενεργοποιηθεί μετά την ολοκλήρωση και δημοσίευση της ενημέρωσης απορρήτου και των όρων συνεργασίας.":"Partner applications are not open yet. The form will be enabled once the privacy notice and partnership terms are finalised and published.";
  }
 }catch{
  gateNotice.textContent=document.documentElement.lang==="el"?"Η υπηρεσία αιτήσεων δεν είναι διαθέσιμη. Δεν έχει αποσταλεί κανένα στοιχείο.":"The application service is unavailable. No information has been submitted.";
 }
})();
form.addEventListener("submit",async event=>{
 event.preventDefault(); if(submitBtn.disabled)return; statusEl.textContent=""; submitBtn.disabled=true; submitBtn.textContent=document.documentElement.lang==="el"?"Υποβολή…":"Submitting…";
 const data=Object.fromEntries(new FormData(form).entries()); data.privacyAccepted=form.elements.privacyAccepted.checked;
 try{
  const response=await fetch("/api/partners/apply",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
  const result=await response.json(); if(!response.ok) throw new Error(result.error||(document.documentElement.lang==="el"?"Η υποβολή απέτυχε.":"Submission failed."));
  statusEl.textContent=document.documentElement.lang==="el"?result.message+" Κωδικός αίτησης: "+result.applicationId:(result.message||"Your application was submitted.")+" Application reference: "+result.applicationId; statusEl.style.color="#147b73"; form.reset();
 }catch(error){
  statusEl.textContent=error.message.includes("Failed to fetch")?"The application service is not connected yet. Nothing was submitted.":error.message; statusEl.style.color="#a33b32";
 }finally{
  try{const r=await fetch("/api/public/config",{cache:"no-store"});const c=await r.json();submitBtn.disabled=!c.partnerApplicationsEnabled;}catch{submitBtn.disabled=true;}
  submitBtn.textContent=document.documentElement.lang==="el"?"Υποβολή αίτησης":"Submit application";
 }
});
