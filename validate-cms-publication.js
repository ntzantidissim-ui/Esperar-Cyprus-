import fs from "node:fs";
const server = fs.readFileSync("server/src/server.js", "utf8");
const dashboard = fs.readFileSync("dashboard.html", "utf8");
const adminJs = fs.readFileSync("dashboard.js", "utf8");
const pages = Object.fromEntries(["attractions.js", "beaches.js", "experiences.js"].map(f => [f, fs.readFileSync(f, "utf8")]));
const homepage = fs.readFileSync("app.js", "utf8");
const checks = {
 publicFeedExists: server.includes('app.get("/api/public/content"'),
 publicFeedOnlyPublished: server.includes('row.status === "published"') && server.includes("OR status='archived'"),
 unpublishedRecordsCanBeHidden: server.includes('const hiddenIds = hiddenRows.map(row => row.id)') && server.includes('const hiddenNames = hiddenRows.map(row => JSON.parse(row.data_json).name)'),
 publishRequiresReview: server.includes('!["reviewed", "published"].includes(current.status)'),
 publishRequiresSourceAndDescription: server.includes('!data.source_url') && server.includes('!data.description'),
 publishedStatePersisted: server.includes(`published_once=CASE WHEN ?='published' THEN 1 ELSE published_once END`),
 publicFeedDoesNotExposeInternalNotes: !server.slice(server.indexOf('app.get("/api/public/content"'), server.indexOf('app.post("/api/chat"')).includes('notes: data.notes'),
 dashboardHasPublishedState: dashboard.includes('option value="published"'),
 dashboardSavesEditorialState: adminJs.includes("status:$('#cStatus').value"),
 attractionsFetchPublicFeed: pages["attractions.js"].includes('/api/public/content?category=attraction'),
 beachesFetchPublicFeed: pages["beaches.js"].includes('/api/public/content?category=beach'),
 experiencesFetchPublicFeed: pages["experiences.js"].includes('/api/public/content?category=experience'),
 homepageDestinationsFetchPublicFeed: homepage.includes('/api/public/content?category=destination&lang='),
 homepageVillagesFetchPublicFeed: homepage.includes('/api/public/content?category=village&lang=')
};
const failed = Object.entries(checks).filter(([,v]) => !v).map(([k]) => k);
console.log(JSON.stringify({checks,status:failed.length?"FAIL":"PASS",failed},null,2));
if (failed.length) process.exit(1);
