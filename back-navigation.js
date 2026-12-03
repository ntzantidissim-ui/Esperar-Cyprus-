/* ESPERAR shared back navigation: return to the homepage or close the active destination window. */
(()=> {
 const init=()=>{
  if(document.getElementById('esperarBackHome'))return;
  const isHome=!!document.getElementById('destination');
  const button=document.createElement('button');
  button.id='esperarBackHome';button.type='button';button.className='esperar-back-home';
  button.textContent='← Back to home';button.setAttribute('aria-label','Back to homepage or close the current window');
  const style=document.createElement('style');
  style.textContent='.esperar-back-home{position:fixed;left:16px;right:auto;bottom:calc(92px + env(safe-area-inset-bottom));z-index:1200;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:12px 18px;border:1px solid #d5e0e3;border-radius:999px;background:#fff;color:#123b50;font:700 14px/1.2 Arial,sans-serif;box-shadow:0 6px 22px rgba(8,35,48,.18);cursor:pointer;opacity:1;visibility:visible;transition:opacity .18s,transform .18s}.esperar-back-home:hover,.esperar-back-home:focus-visible{background:#f1f6f5;border-color:#b8cbd0;outline:3px solid #d9b66f;outline-offset:2px}.esperar-back-home[hidden]{display:none!important}@media(max-width:600px){.esperar-back-home{left:12px;right:auto;bottom:calc(92px + env(safe-area-inset-bottom));min-height:46px;padding:11px 15px;font-size:13px}}';
  document.head.append(style);document.body.append(button);
  const destination=document.getElementById('destination');
  const district=document.getElementById('hiddenGemDistrictModal');
  const update=()=>{
   if(!isHome){button.hidden=false;return;}
   const open=!!(destination&&!destination.hidden||district&&!district.hidden);
   button.hidden=!open;
   button.textContent=destination&&!destination.hidden&&destination.dataset.viewType==='village'?'← Back to villages':'← Back to home';
  };
  button.addEventListener('click',()=>{
   if(destination&&!destination.hidden){
    if(destination.dataset.viewType==='village'&&document.getElementById('backToDistrict'))document.getElementById('backToDistrict').click();
    else if(document.getElementById('closeDestination'))document.getElementById('closeDestination').click();
    else {destination.hidden=true;document.body.style.overflow='';}
   }else if(district&&!district.hidden){
    const close=district.querySelector('.hidden-gem-modal-close,[data-close]');
    if(close)close.click();else{district.hidden=true;document.body.style.overflow='';}
   }else location.href=new URL('index.html',location.href).href;
   update();
  });
  document.addEventListener('keydown',event=>{
   if(event.key!=='Escape')return;
   if(destination&&!destination.hidden){if(document.getElementById('closeDestination'))document.getElementById('closeDestination').click();else destination.hidden=true;}
   else if(district&&!district.hidden){const close=district.querySelector('.hidden-gem-modal-close,[data-close]');if(close)close.click();else district.hidden=true;}
   else {const nav=document.querySelector('.site-header .nav.open,.top .nav.open');if(nav){nav.classList.remove('open');document.querySelector('.menu-btn')?.setAttribute('aria-expanded','false');}}
   update();
  });
  if(isHome){
   [destination,district].filter(Boolean).forEach(el=>new MutationObserver(update).observe(el,{attributes:true,attributeFilter:['hidden','data-view-type']}));
   document.addEventListener('click',event=>{if(event.target.closest('.city-card,[data-city],.cms-village-toggle,.hidden-gem-modal-close'))setTimeout(update,0);});
   update();
  }
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();