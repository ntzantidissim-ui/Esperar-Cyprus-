const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.search);
const inviteToken=params.get("token");
const partnerMessages={
"Χρειάζεται σύνδεση συνεργάτη.":"Partner sign-in is required.",
"Η σύνδεση έληξε. Συνδέσου ξανά.":"Your session has expired. Please sign in again.",
"Δεν βρέθηκε ο λογαριασμός.":"The partner account could not be found.",
"Λάθος email ή κωδικός.":"Incorrect email or password.",
"Ο σύνδεσμος ενεργοποίησης δεν είναι έγκυρος ή έχει λήξει.":"This activation link is invalid or has expired.",
"Η αίτηση δεν είναι εγκεκριμένη.":"The application has not been approved.",
"Ο λογαριασμός έχει ήδη ενεργοποιηθεί.":"This account has already been activated.",
"Ο λογαριασμός ενεργοποιήθηκε. Μπορείς τώρα να συνδεθείς.":"Your account is now active. You can sign in.",
"Έλεγξε τα στοιχεία και τα όρια χαρακτήρων.":"Please check the information and field length limits.",
"Ο ιστότοπος πρέπει να αρχίζει με https:// ή http://.":"The website address must start with https:// or http://.",
"Δεν υπάρχουν αλλαγές.":"There are no changes to save."
};
const localizePartnerMessage=message=>{
 if(document.documentElement.lang==="el")return message;
 const value=String(message||"");
 return partnerMessages[value]||(/[\u0370-\u03ff\u1f00-\u1fff]/.test(value)?"Something went wrong. Please try again or contact ESPERAR Cyprus support.":value);
};
const api=async(path,options={})=>{
 const response=await fetch(path,{...options,headers:{"Content-Type":"application/json",...(options.headers||{})},credentials:"same-origin"});
 const data=await response.json().catch(()=>({}));
 if(!response.ok) throw new Error(localizePartnerMessage(data.error||(document.documentElement.lang==="el"?"Παρουσιάστηκε σφάλμα.":"An error occurred.")));
 if(data.message)data.message=localizePartnerMessage(data.message);
 return data;
};
const show=(el,on)=>el.hidden=!on;
function setMessage(id,message,ok=false){$(id).textContent=message;$(id).style.color=ok?"#147b73":"#a33b32";}
async function loadProfile(){
 const {profile}=await api("/api/partner/me");
 $("businessName").textContent=profile.business_name;
 $("approvalStatus").textContent=(document.documentElement.lang==="el"?"Κατάσταση συνεργασίας: ":"Partnership status: ")+(profile.status==="approved"?(document.documentElement.lang==="el"?"Εγκεκριμένη":"Approved"):(document.documentElement.lang==="el"?"Σε έλεγχο":"Under review"));
 const form=$("profileForm");
 for(const key of ["contact_name","location","website","services","description"]) form.elements[key].value=profile[key]||"";
 show($("loginPanel"),false);show($("activationPanel"),false);show($("profilePanel"),true);
}
if(inviteToken){show($("activationPanel"),true);show($("loginPanel"),false);}
$("activateForm").addEventListener("submit",async e=>{
 e.preventDefault();const password=e.currentTarget.elements.password.value;
 try{const result=await api("/api/partner/activate",{method:"POST",body:JSON.stringify({token:inviteToken,password})});setMessage("activateStatus",result.message,true);history.replaceState({}, "", location.pathname);show($("activationPanel"),false);show($("loginPanel"),true);}
 catch(err){setMessage("activateStatus",err.message);}
});
$("loginForm").addEventListener("submit",async e=>{
 e.preventDefault();const form=e.currentTarget;
 try{await api("/api/partner/login",{method:"POST",body:JSON.stringify({email:form.elements.email.value,password:form.elements.password.value})});await loadProfile();}
 catch(err){setMessage("loginStatus",err.message);}
});
$("profileForm").addEventListener("submit",async e=>{
 e.preventDefault();const form=e.currentTarget;const payload=Object.fromEntries(["contact_name","location","website","services","description"].map(k=>[k,form.elements[k].value]));
 try{await api("/api/partner/me",{method:"PATCH",body:JSON.stringify(payload)});setMessage("saveStatus",document.documentElement.lang==="el"?"Οι αλλαγές αποθηκεύτηκαν.":"Your changes have been saved.",true);}
 catch(err){setMessage("saveStatus",err.message);}
});
$("logoutBtn").addEventListener("click",async()=>{try{await api("/api/partner/logout",{method:"POST",body:"{}"});}catch{}show($("profilePanel"),false);show($("loginPanel"),true);});
if(!inviteToken){api("/api/partner/me").then(loadProfile).catch(()=>{});}
