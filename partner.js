const form=document.getElementById("partnerForm");
const statusEl=document.getElementById("formStatus");
const submitBtn=document.getElementById("submitBtn");
const gateNotice=document.getElementById("applicationGateNotice");
submitBtn.disabled=true;
let partnerConfig=null,partnerConfigError=false;
function renderApplicationGate(){
 const el=document.documentElement.lang==="el";
 if(partnerConfigError){
  gateNotice.textContent=el?"Η υπηρεσία αιτήσεων δεν είναι διαθέσιμη. Δεν έχει αποσταλεί κανένα στοιχείο.":"The application service is unavailable. No information has been submitted.";
 }else if(partnerConfig?.partnerApplicationsEnabled){
  gateNotice.textContent=el?"Οι αιτήσεις συνεργατών είναι διαθέσιμες. Διάβασε την ενημέρωση απορρήτου πριν από την υποβολή.":"Partner applications are open. Please read the privacy notice before submitting.";
 }else if(partnerConfig){
  gateNotice.textContent=el?"Οι αιτήσεις συνεργατών δεν έχουν ανοίξει ακόμη. Η φόρμα θα ενεργοποιηθεί μετά την ολοκλήρωση και δημοσίευση της ενημέρωσης απορρήτου και των όρων συνεργασίας.":"Partner applications are not open yet. The form will be enabled once the privacy notice and partnership terms are finalised and published.";
 }
 if(partnerConfig)submitBtn.disabled=!partnerConfig.partnerApplicationsEnabled;
}
document.addEventListener("beloved:languagechange",renderApplicationGate);
(async()=>{
 try{
  const response=await fetch("/api/public/config",{cache:"no-store"});
  if(!response.ok) throw new Error("config unavailable");
  partnerConfig=await response.json();
 }catch{partnerConfigError=true;}
 renderApplicationGate();
})();
form.addEventListener("submit",async event=>{
 event.preventDefault(); if(submitBtn.disabled)return; statusEl.textContent=""; submitBtn.disabled=true; submitBtn.textContent=document.documentElement.lang==="el"?"Υποβολή…":"Submitting…";
 const data=Object.fromEntries(new FormData(form).entries()); data.privacyAccepted=form.elements.privacyAccepted.checked;
 try{
  const response=await fetch("/api/partners/apply",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
  const result=await response.json(); if(!response.ok) throw new Error(result.error||(document.documentElement.lang==="el"?"Η υποβολή απέτυχε.":"Submission failed."));
  const isGreek=document.documentElement.lang==="el";
  const englishSuccessMessages={"Η αίτησή σου καταχωρίστηκε για έλεγχο. Η υποβολή δεν σημαίνει αυτόματη έγκριση.":"Your application has been submitted for review. Submission does not mean automatic approval."};
  const safeMessage=isGreek?(result.message||"Η αίτηση υποβλήθηκε."):(englishSuccessMessages[result.message]||"Your application has been submitted for review. Submission does not mean automatic approval.");
  statusEl.textContent=isGreek?safeMessage+" Κωδικός αίτησης: "+result.applicationId:safeMessage+" Application reference: "+result.applicationId; statusEl.style.color="#147b73"; form.reset();
 }catch(error){
  const isGreek=document.documentElement.lang==="el";
  const message=String(error.message||"");
  statusEl.textContent=isGreek?(message.includes("Failed to fetch")?"Η υπηρεσία αιτήσεων δεν είναι συνδεδεμένη. Δεν υποβλήθηκε κανένα στοιχείο.":message):(/^[\u0370-\u03ff\u1f00-\u1fff]/.test(message)?"The application could not be submitted. Please try again later.":message.includes("Failed to fetch")?"The application service is not connected yet. Nothing was submitted.":message); statusEl.style.color="#a33b32";
 }finally{
  try{const r=await fetch("/api/public/config",{cache:"no-store"});const c=await r.json();submitBtn.disabled=!c.partnerApplicationsEnabled;}catch{submitBtn.disabled=true;}
  submitBtn.textContent=document.documentElement.lang==="el"?"Υποβολή αίτησης":"Submit application";
 }
});
