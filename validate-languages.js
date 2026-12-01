import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.dirname(fileURLToPath(import.meta.url));
const languages = ['en','el','es','it','zh','ja','ar','tr','de','fr','pt','hi','fi','sv','da','pl','ro','bg','fil'];
const requiredKeys = ['loading','attractionCount','beachCount','noAttractions','noBeaches','searching','listingOne','listingMany','noListings','serverError','map','source','official','access','full','partial','notListed','award','notAwarded','accommodation','restaurant','transport','tour','activity','other'];
const ui = fs.readFileSync(path.join(root,'language-ui.js'),'utf8');
const server = fs.readFileSync(path.join(root,'server.js'),'utf8');
const errors=[];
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
  const matches=[...html.matchAll(/<option value="([a-z]+)">/g)].map(m=>m[1]);
  const found=languages.filter(code=>matches.includes(code));
  if (found.length !== 19) errors.push(`${page}: expected 19 language options, found ${found.length}`);
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(JSON.stringify({languages:languages.length,requiredDynamicKeys:requiredKeys.length,pagesChecked:7,status:'PASS'},null,2));
