import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
const root = path.dirname(fileURLToPath(import.meta.url));
const languages = ['en','el','de','fr','es','it','ru','ar','pl','zh'];
const requiredKeys = ['loading','attractionCount','beachCount','noAttractions','noBeaches','searching','listingOne','listingMany','noListings','serverError','map','source','official','access','full','partial','notListed','award','notAwarded','accommodation','restaurant','transport','tour','activity','other'];
const ui = fs.readFileSync(path.join(root,'language-ui.js'),'utf8');
const mainUi = fs.readFileSync(path.join(root,'language.js'),'utf8');
const homepage = fs.readFileSync(path.join(root,'index.html'),'utf8');
const server = fs.readFileSync(path.join(root,'server.js'),'utf8');
const app = fs.readFileSync(path.join(root,'app.js'),'utf8');
const registry = JSON.parse(fs.readFileSync(path.join(root,'data-registry.json'),'utf8'));
const errors=[];
const expectedCodes = languages;
const hasGreek = value => /[\u0370-\u03FF\u1F00-\u1FFF]/.test(String(value || ''));
const registryRecords = Array.isArray(registry.records) ? registry.records : [];
if (!registryRecords.length) errors.push('City directory registry is missing or empty');
for (const record of registryRecords) {
  if (!record.english?.name || !record.english?.description) errors.push(`Registry record ${record.id} is missing reviewed English name/description`);
  if (record.category === 'nightlife' && !hasGreek(record.translations?.el?.description)) errors.push(`Nightlife record ${record.id} is missing a Greek-language description`);
  if (record.category === 'nightlife' && !record.address) errors.push(`Nightlife record ${record.id} is missing a structured address`);
  if (record.category === 'cafe' && (!record.locality || !record.address || !record.english?.address || !record.map_search)) errors.push(`Coffee & Brunch record ${record.id} is missing locality, structured address, English address, or map search`);
  if (record.category === 'nightlife' && /(?:Τηλέφωνο|Τηλέφωνα|Κρατήσεις|Πληροφορίες|WhatsApp)[^:]{0,45}:\s*[^.]*\+?357[\s-]*\d{2}[\s-]*\d{6}/i.test(record.notes || '') && !record.phone) errors.push(`Nightlife record ${record.id} has a phone number in notes but no structured phone field`);
  for (const field of ['name','locality','district','kind','description','address','coverage_scope']) {
    if (hasGreek(record[field]) && !record.english?.[field] && !languages.every(code => record.translations?.[code]?.[field])) {
      errors.push(`Registry record ${record.id}.${field} has Greek source text but no English or complete language fallback`);
    }
  }
}
if (!app.includes("const localized=record.translations?.[language]||{};") ||
    !app.includes("else if(english[field])record[field]=english[field];")) {
  errors.push('City directory is missing reviewed translation / English fallback handling');
}
const mainCodesMatch = mainUi.match(/const langNames=\[([^\]]+)\];/);
const mainCodes = mainCodesMatch ? [...mainCodesMatch[1].matchAll(/'([a-z]+)'/g)].map(m=>m[1]) : [];
if (JSON.stringify(mainCodes) !== JSON.stringify(expectedCodes)) errors.push('Main language runtime allowlist does not exactly match the approved languages');
const homeSelector = homepage.match(/<select id="lang"[^>]*>([\s\S]*?)<\/select>/);
const homeCodes = homeSelector ? [...homeSelector[1].matchAll(/<option\b[^>]*value="([a-z]+)"/g)].map(m=>m[1]) : [];
if (!/<script src="app\.js(?:\?[^\"]*)?"><\/script>/.test(homepage)) errors.push('Homepage is missing its application runtime');
if (!app.includes('const i18n={') || !app.includes('function translate(lang)') || !app.includes("document.querySelector('#lang').onchange")) errors.push('Homepage is missing its native language selection runtime');
const homepageI18n = app.slice(app.indexOf('const i18n={'), app.indexOf('function translate(lang)'));
const cafeCategory = app.match(/\{id:'cafe',[^\n]+/);
if (!cafeCategory) errors.push('Coffee & Brunch category definition is missing');
else for (const [code,label] of Object.entries({en:'Coffee & Brunch',de:'Café & Brunch',fr:'Cafés & Brunch',es:'Café y brunch',it:'Caffè e brunch',ru:'Кофе и бранч',ar:'قهوة وبرنش',pl:'Kawa i brunch',zh:'咖啡与早午餐'})) {
  if (!cafeCategory[0].includes(`${code}:'${label}'`)) errors.push(`Coffee & Brunch category label is missing or incorrect for ${code}`);
}
for (const code of expectedCodes) if (!new RegExp(`\\n${code}:\\{`).test(homepageI18n)) errors.push(`Homepage translations are missing the approved language: ${code}`);
const homepageCoreKeys = ['navHome','navCities','navVillages','navTransport','navTaxi','navConsular','navEmergency','fEmergency','fEmergencySub','emergencyTitle','eyebrow','heroTitle','heroText','searchPlaceholder','search','fMap','fMapSub','fBus','fBusSub','fTaxi','fTaxiSub','fEmb','fEmbSub','fHidden','fHiddenSub','citiesTitle','citiesIntro','mapTitle','mapText','villagesTitle','villagesIntro','transportTitle','transportText','taxiTitle','consularTitle','history','highlights','beaches','foodNightlife','footerText','navPlanner'];
for (const code of expectedCodes) {
  const line = homepageI18n.split('\n').find(value => value.startsWith(`${code}:{`)) || '';
  for (const key of homepageCoreKeys) if (!new RegExp(`(?:^|[,\\{])${key}:`).test(line)) errors.push(`Homepage ${code} translation is missing ${key}`);
}
if (JSON.stringify(homeCodes) !== JSON.stringify(expectedCodes)) errors.push('Homepage language menu does not exactly match the approved languages');
for (const test of [{code:'ru',dir:'ltr'},{code:'ar',dir:'rtl'}]) {
  try {
    const runtimeContext = {
      document: {documentElement:{},body:{},querySelectorAll:()=>[],getElementById:()=>null,dispatchEvent:()=>{}},
      window: {},
      localStorage: {getItem:()=>test.code,setItem:()=>{}},
      CustomEvent: class { constructor(type, options) { this.type=type; this.detail=options?.detail; } }
    };
    vm.runInNewContext(mainUi, runtimeContext, {timeout:1000});
    if (runtimeContext.window.BelovedCyprusLanguage !== test.code) errors.push(`Main language runtime failed its ${test.code} initialization smoke test`);
    if (runtimeContext.document.documentElement.lang !== test.code) errors.push(`Main language runtime did not set document language to ${test.code}`);
    if (runtimeContext.document.body.dir !== test.dir) errors.push(`Main language runtime set an incorrect text direction for ${test.code}`);
  } catch (error) {
    errors.push(`Main language runtime ${test.code} smoke test failed: ` + error.message);
  }
}
for (const code of languages) {
  const marker = new RegExp(`${code}:\\{`);
  if (!marker.test(ui)) errors.push(`Missing language block: ${code}`);
  const start = ui.indexOf(`${code}:{`);
  if (start < 0) continue;
  const end = ui.indexOf('},\n', start);
  const block = ui.slice(start, end < 0 ? ui.length : end);
  for (const key of requiredKeys) if (!new RegExp(`(?:^|[,{])${key}:`).test(block)) errors.push(`${code}: missing ${key}`);
}
for (const code of languages) {
  if (!new RegExp(`\\b${code}: \"`).test(server) && !server.includes(`${code}: \"`)) errors.push(`AI server language allowlist missing: ${code}`);
}
if (!server.includes('function normalizeLanguage') || !server.includes('SUPPORTED_LANGUAGES[language]')) errors.push('AI server language normalization/prompt missing');
if (!server.includes('const CHAT_ERRORS = {')) errors.push('AI chat error translations missing');
for (const code of languages) if (!server.includes(`${code}: { short:`)) errors.push(`AI chat error translations missing: ${code}`);
if (!server.includes('function classifyEscalation') || !server.includes('[\"privacy\"')) errors.push('AI server multilingual privacy escalation missing');
for (const page of ['attractions.html','beaches.html','catalog.html','experiences.html','partner.html','partner-portal.html','partner-listings.html']) {
  const html=fs.readFileSync(path.join(root,page),'utf8');
  if (!html.includes('language-ui.js')) errors.push(`${page}: missing shared language runtime`);
  const selector=html.match(/<select id="pageLanguage"[^>]*>([\s\S]*?)<\/select>/);
  const matches=selector?[...selector[1].matchAll(/<option\b[^>]*value="([a-z]+)"/g)].map(m=>m[1]):[];
  if (JSON.stringify(matches) !== JSON.stringify(expectedCodes)) errors.push(page + ': language menu does not exactly match the approved languages');
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(JSON.stringify({languages:languages.length,requiredDynamicKeys:requiredKeys.length,pagesChecked:7,status:'PASS'},null,2));
