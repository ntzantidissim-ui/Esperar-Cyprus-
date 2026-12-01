(() => {
  const MEASUREMENT_ID = 'G-1NVFGL5LGJ';
  const STORAGE_KEY = 'esperar_cookie_consent_v1';
  function getCopy() {
    const language = (document.documentElement.lang || 'en').toLowerCase().startsWith('el') ? 'el' : 'en';
    return ({
      el: {
        title:'Η ιδιωτικότητά σου έχει σημασία',
        body:'Χρησιμοποιούμε απαραίτητη αποθήκευση για να λειτουργεί σωστά η ιστοσελίδα. Με την άδειά σου, χρησιμοποιούμε επίσης το Google Analytics για να καταλαβαίνουμε πώς χρησιμοποιείται το ESPERAR Cyprus και να το βελτιώνουμε.',
        accept:'Αποδοχή όλων', reject:'Απόρριψη προαιρετικών', settings:'Ρυθμίσεις', save:'Αποθήκευση επιλογής',
        analytics:'Στατιστικά επισκεψιμότητας (Google Analytics)', necessary:'Απαραίτητη αποθήκευση επιλογής (πάντα ενεργή)',
        privacy:'Πολιτική Απορρήτου & Cookies', close:'Κλείσιμο', reopen:'Ρυθμίσεις cookies'
      },
      en: {
        title:'Your privacy matters',
        body:'We use essential storage to make this website work. With your permission, we also use Google Analytics to understand how ESPERAR Cyprus is used and improve it.',
        accept:'Accept all', reject:'Reject optional', settings:'Settings', save:'Save my choice',
        analytics:'Visitor statistics (Google Analytics)', necessary:'Essential preference storage (always active)',
        privacy:'Privacy & Cookie Policy', close:'Close', reopen:'Cookie settings'
      }
    })[language];
  }
  let saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (_) {}
  function loadAnalytics() {
    if (window.__esperarAnalyticsLoaded) return;
    window.__esperarAnalyticsLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', MEASUREMENT_ID);
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + MEASUREMENT_ID;
    document.head.appendChild(script);
  }
  function storeChoice(analytics) {
    const value = JSON.stringify({necessary:true, analytics:!!analytics, updatedAt:new Date().toISOString()});
    try { localStorage.setItem(STORAGE_KEY, value); } catch (_) {}
    saved = value;
    if (analytics) loadAnalytics();
    render(false);
  }
  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = 'consent.css';
  document.head.appendChild(style);
  function render(show) {
    const copy = getCopy();
    document.getElementById('esperar-consent-root')?.remove();
    const root = document.createElement('div');
    root.id = 'esperar-consent-root';
    root.innerHTML = `
      <button class="ec-reopen" type="button" aria-label="${copy.reopen}">${copy.reopen}</button>
      <div class="ec-backdrop" hidden>
        <section class="ec-dialog" role="dialog" aria-modal="true" aria-labelledby="ec-title">
          <button class="ec-x" type="button" aria-label="${copy.close}">×</button>
          <div class="ec-mark">♡ <span>ESPERAR Cyprus</span></div>
          <h2 id="ec-title">${copy.title}</h2>
          <p>${copy.body}</p>
          <div class="ec-options" hidden>
            <label><input type="checkbox" checked disabled> <span>${copy.necessary}</span></label>
            <label><input class="ec-analytics" type="checkbox"> <span>${copy.analytics}</span></label>
          </div>
          <a class="ec-policy" href="privacy.html">${copy.privacy}</a>
          <div class="ec-actions">
            <button class="ec-primary" type="button" data-action="accept">${copy.accept}</button>
            <button class="ec-secondary" type="button" data-action="reject">${copy.reject}</button>
            <button class="ec-text" type="button" data-action="settings">${copy.settings}</button>
            <button class="ec-primary" type="button" data-action="save" hidden>${copy.save}</button>
          </div>
        </section>
      </div>`;
    document.body.appendChild(root);
    const backdrop = root.querySelector('.ec-backdrop');
    const options = root.querySelector('.ec-options');
    const analytics = root.querySelector('.ec-analytics');
    const reopen = root.querySelector('.ec-reopen');
    const open = () => { backdrop.hidden = false; };
    const close = () => { backdrop.hidden = true; };
    reopen.addEventListener('click', open);
    root.querySelector('.ec-x').addEventListener('click', close);
    root.querySelector('[data-action="accept"]').addEventListener('click', () => storeChoice(true));
    root.querySelector('[data-action="reject"]').addEventListener('click', () => storeChoice(false));
    root.querySelector('[data-action="settings"]').addEventListener('click', () => {
      options.hidden = false;
      root.querySelector('[data-action="accept"]').hidden = true;
      root.querySelector('[data-action="reject"]').hidden = true;
      root.querySelector('[data-action="settings"]').hidden = true;
      root.querySelector('[data-action="save"]').hidden = false;
      try { analytics.checked = !!JSON.parse(saved || '{}').analytics; } catch (_) {}
    });
    root.querySelector('[data-action="save"]').addEventListener('click', () => storeChoice(analytics.checked));
    if (show) open();
  }
  document.addEventListener('beloved:languagechange', () => {
    const root = document.getElementById('esperar-consent-root');
    const backdrop = root?.querySelector('.ec-backdrop');
    const wasOpen = !!backdrop && !backdrop.hidden;
    const settingsOpen = !!root?.querySelector('.ec-options:not([hidden])');
    const analyticsChecked = !!root?.querySelector('.ec-analytics')?.checked;
    render(wasOpen);
    if (settingsOpen) {
      const settingsButton = document.querySelector('#esperar-consent-root [data-action="settings"]');
      settingsButton?.click();
      const analytics = document.querySelector('#esperar-consent-root .ec-analytics');
      if (analytics) analytics.checked = analyticsChecked;
    }
  });
  let hasChoice = false;
  try { hasChoice = !!saved && typeof JSON.parse(saved).analytics === 'boolean'; } catch (_) {}
  if (hasChoice) {
    try { if (JSON.parse(saved).analytics) loadAnalytics(); } catch (_) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => render(!hasChoice));
  else render(!hasChoice);
})();