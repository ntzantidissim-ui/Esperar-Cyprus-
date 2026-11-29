import fs from "node:fs";
const server=fs.readFileSync("server/src/server.js","utf8");
const dashboard=fs.readFileSync("dashboard.js","utf8");
const html=fs.readFileSync("dashboard.html","utf8");
const checks={
 versionTableExists:server.includes("CREATE TABLE IF NOT EXISTS content_versions"),
 versionIndexExists:server.includes("idx_content_versions_content_created"),
 patchSnapshotsBeforeUpdate:server.includes("saveVersion.run(versionId, req.params.id") && server.includes("updateRecord.run("),
 historyEndpointProtected:server.includes('app.get("/api/admin/content/:id/versions", requireAdmin'),
 restoreEndpointProtected:server.includes('app.post("/api/admin/content/:id/restore", requireAdmin'),
 restoreLimitedToSameRecord:server.includes("WHERE version_id=? AND content_id=?"),
 restoreKeepsEditorialStatus:server.includes("UPDATE content_records SET data_json=?, translations_json=?, updated_at=? WHERE id=?"),
 restoreCreatesPreRestoreSnapshot:server.includes("Αυτόματο αντίγραφο πριν από επαναφορά"),
 historyUiPresent:html.includes('id="contentVersionPanel"') && html.includes('id="contentVersionList"'),
 restoreUiCallsProtectedApi:dashboard.includes("/restore`,{method:") && dashboard.includes("data-restore-version"),
 historyRetentionBounded:server.includes("LIMIT 100)")
};
const failed=Object.entries(checks).filter(([,v])=>!v).map(([k])=>k);
console.log(JSON.stringify({checks,status:failed.length?"FAIL":"PASS",failed},null,2));
if(failed.length)process.exit(1);
