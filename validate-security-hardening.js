import fs from 'node:fs';
const source=fs.readFileSync(new URL('./server/src/server.js',import.meta.url),'utf8');
const checks={
 partnerLoginHasDedicatedRateLimit:/app\.post\("\/api\/partner\/login",\s*authAttemptLimiter/.test(source),
 partnerActivationHasDedicatedRateLimit:/app\.post\("\/api\/partner\/activate",\s*authAttemptLimiter/.test(source),
 partnerApplicationsHaveDedicatedRateLimit:/app\.post\("\/api\/partners\/apply",\s*applicationLimiter/.test(source),
 partnerApplicationsClosedByDefault:/process\.env\.PARTNER_APPLICATIONS_ENABLED === "true"/.test(source) && /if \(!PARTNER_APPLICATIONS_ENABLED\)/.test(source),
 publicConfigReportsDisabledBookingAndPayments:/bookingsEnabled: false/.test(source) && /paymentsEnabled: false/.test(source),
 partnerFormWaitsForServerFeatureFlag:/submitBtn\.disabled=true/.test(fs.readFileSync('partner.js','utf8')) && /applicationGateNotice/.test(fs.readFileSync('partner.html','utf8')),
 adminApiHasFailedAttemptLimit:/app\.use\("\/api\/admin",\s*adminAttemptLimiter\)/.test(source),
 partnerPrivateResponsesAreNoStore:/app\.use\("\/api\/partner",\s*\(_req,\s*res,\s*next\)\s*=>\s*\{\s*res\.setHeader\("Cache-Control",\s*"no-store"\)/.test(source),
 adminPrivateResponsesAreNoStore:/app\.use\("\/api\/admin",\s*\(_req,\s*res,\s*next\)\s*=>\s*\{\s*res\.setHeader\("Cache-Control",\s*"no-store"\)/.test(source),
 loginUsesDummyHashForUnknownAccounts:/const salt=account\?\.password_salt \|\| "beloved-cyprus-login-dummy-salt"/.test(source),
 loginUsesConstantTimeHashCompare:/if\(!account \|\| !safeEqualHex\(candidate,account\.password_hash\)\)/.test(source),
 secureCookieClearedInProduction:/Max-Age=0\$\{process\.env\.NODE_ENV === "production" \? "; Secure"/.test(source)
};
const failed=Object.entries(checks).filter(([,v])=>!v).map(([k])=>k);
console.log(JSON.stringify({checks,status:failed.length?'FAIL':'PASS',failed},null,2));
if(failed.length)process.exit(1);
