import fs from 'node:fs';
import vm from 'node:vm';
const app=fs.readFileSync('app.js','utf8');
const server=fs.readFileSync('server/src/server.js','utf8');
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
 registryHasExpectedRecords:registry.record_count===144&&registry.records.length===144
};
const failed=Object.entries(checks).filter(([,v])=>!v).map(([k])=>k);
console.log(JSON.stringify({checks,status:failed.length?'FAIL':'PASS',failed},null,2));
if(failed.length)process.exit(1);
