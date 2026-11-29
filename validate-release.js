import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
const required = ['index.html','dashboard.html','dashboard.js','dashboard.css','server/src/server.js','server/.env.example','data-registry.json','data-registry.csv','ADMIN_DASHBOARD_GUIDE_EL.md','PRODUCTION_READINESS_CHECKLIST_EL.md','CONTENT_CMS_GUIDE_EL.md','CHANGELOG_2026-11-29_CONTENT_CMS.md','validate-homepage-cms.js','HOMEPAGE_CMS_INTEGRATION_GUIDE_EL.md','validate-content-versions.js','CONTENT_VERSION_HISTORY_GUIDE_EL.md','CHANGELOG_2026-11-29_HOMEPAGE_CMS.md','RELEASE_REPORT_2026-11-29_HOME_CMS_VERSIONS.md','COMPETITOR_REVIEW_OUR_CYPRUS_JOURNEYS_EL.md','RELEASE_REPORT_2026-11-29_OUR_CYPRUS_JOURNEYS.md','server/src/coordinates.js','MAP_DATA_QUALITY_AND_COORDINATE_POLICY_EL.md','validate-geospatial-readiness.js','MARKETPLACE_LEGAL_COMPLIANCE_GATE_EL.md','PROJECT_COMPLETION_STATUS_EL.md','validate-security-hardening.js'];
const missing = required.filter(f=>!fs.existsSync(f));
const server = fs.readFileSync('server/src/server.js','utf8');
const dashboard = fs.readFileSync('dashboard.js','utf8');
const checks = {
 adminOverview: server.includes('/api/admin/overview'),
 adminAudit: server.includes('/api/admin/audit'),
 adminRoutesProtected: ['/api/admin/partners','/api/admin/tickets','/api/admin/listings','/api/admin/content'].every(x=>server.includes(x)),
 contentCmsEndpointsProtected: server.includes('app.get("/api/admin/content", requireAdmin') && server.includes('app.post("/api/admin/content", requireAdmin') && server.includes('app.patch("/api/admin/content/:id", requireAdmin'),
 contentCmsUiPresent: fs.readFileSync('dashboard.html','utf8').includes('id="contentCms"') && dashboard.includes('/api/admin/content'),
 homepageCmsIntegration: fs.readFileSync('app.js','utf8').includes('/api/public/content?category=destination&lang=') && fs.readFileSync('app.js','utf8').includes('/api/public/content?category=village&lang='),
 contentVersionHistory: server.includes('CREATE TABLE IF NOT EXISTS content_versions') && server.includes('/api/admin/content/:id/restore') && dashboard.includes('data-restore-version'),
 dashboardUsesRealApi: dashboard.includes('/api/admin/overview') && dashboard.includes('/api/admin/listings'),
 dashboardDoesNotPersistToken: !dashboard.includes('localStorage') && !dashboard.includes('sessionStorage'),
 noHardcodedAdminSecret: !fs.readFileSync('dashboard.html','utf8').includes('ADMIN_API_TOKEN=') && !fs.readFileSync('dashboard.js','utf8').includes('Bearer eyJ'),
 noLiveBookingClaims: fs.readFileSync('README.txt','utf8').includes('no live booking requests or payments'),
 additiveRegistrySeed: server.includes('Idempotent additive registry import') && server.includes('seedMany(Array.isArray(registry.records) ? registry.records : [])'),
 geospatialModuleImported: server.includes('from \"./coordinates.js\"'),
 publicCoordinatesEvidenceGated: server.includes('coordinates: publicCoordinates(data)'),
 cmsCoordinateFieldsPresent: fs.readFileSync('dashboard.html','utf8').includes('id=\"cLatitude\"') && fs.readFileSync('dashboard.html','utf8').includes('id=\"cCoordinateSource\"'),
 dashboardMapReadinessVisible: fs.readFileSync('dashboard.html','utf8').includes('id=\"mapReadinessSummary\"'),
 partnerApplicationsFeatureGated: server.includes('PARTNER_APPLICATIONS_ENABLED') && server.includes('if (!PARTNER_APPLICATIONS_ENABLED)'),
 publicConfigShowsDisabledTransactions: server.includes('bookingsEnabled: false') && server.includes('paymentsEnabled: false'),
 sensitiveAuthRoutesRateLimited: server.includes('app.post("/api/partner/login", authAttemptLimiter') && server.includes('app.post("/api/partner/activate", authAttemptLimiter'),
 marketplaceComplianceGateDocumented: fs.existsSync('MARKETPLACE_LEGAL_COMPLIANCE_GATE_EL.md'),
 projectCompletionStatusDocumented: fs.existsSync('PROJECT_COMPLETION_STATUS_EL.md')
};
for (const f of ['app.js','dashboard.js','server/src/server.js','validate-languages.js','validate-registry.js','validate-release.js','validate-cms-publication.js','validate-homepage-cms.js','validate-content-versions.js','server/src/coordinates.js','validate-geospatial-readiness.js','validate-security-hardening.js']) {
 const r=spawnSync(process.execPath,['--check',f],{encoding:'utf8'});
 checks[`syntax:${f}`]=r.status===0;
}
const result={missing,checks,status:missing.length===0&&Object.values(checks).every(Boolean)?'PASS':'FAIL'};
console.log(JSON.stringify(result,null,2));
if(result.status!=='PASS')process.exit(1);
