import fs from 'node:fs';
import vm from 'node:vm';
const app=fs.readFileSync('app.js','utf8');
const server=fs.readFileSync('server.js','utf8');
const registry=JSON.parse(fs.readFileSync('data-registry.json','utf8'));
const checks={
 registryIsLoaded:app.includes("fetch('/data-registry.json'"),
 partnerDirectoryUsesAreaQueries:app.includes("url.searchParams.set('area',area)"),
 partnerDirectoryUsesMaximumPageSize:app.includes("url.searchParams.set('limit','60')"),
 partnerListingsDeduplicated:app.includes('new Map()'),
 noGlobalFamagustaDistrictLeak:/return !\['ayia-napa','paralimni','protaras'\]\.includes\(id\)&&matches\(district\)/.test(app),
 troodosUsesScopedLocalityRules:app.includes("if(id==='troodos')"),
 toursAndActivitiesMapped:app.includes("c==='tour'||c==='activity'"),
 publicEndpointFiltersToPublished:server.includes("where=[\"l.status='published'\"]"),
 publicEndpointSupportsAreaAndLimit:server.includes('req.query.area')&&server.includes('req.query.limit'),
 registryCountMatchesRecords:registry.record_count===registry.records.length&&registry.records.length>=144,
 coffeeBrunchRecordsPresent:registry.records.filter(r=>r.category==='cafe').length>=16,
 coffeeBrunchCategoryLabelPresent:app.includes("label:'Coffee & Brunch'")&&app.includes("en:'Coffee & Brunch'"),
 troodosIncludesKyperounta:/κυπερούντ|kyperount/.test(app),
 kyreniaDirectoryAliases:/kyrenia:\['Κερύνεια','Kyrenia','Girne'/.test(app)
};
const failed=Object.entries(checks).filter(([,v])=>!v).map(([k])=>k);
console.log(JSON.stringify({checks,status:failed.length?'FAIL':'PASS',failed},null,2));
if(failed.length)process.exit(1);
