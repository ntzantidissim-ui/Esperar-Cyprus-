import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const read = p => fs.readFileSync(path.join(root,p),'utf8');
const pkg = JSON.parse(read('server/package.json'));
const server = read('server/src/server.js');
const backup = read('server/scripts/backup-db.js');
const restore = read('server/scripts/restore-db.js');
const envCheck = read('server/scripts/check-production-env.js');
const docs = read('server/BACKUP_AND_RECOVERY_EL.md');
const checks = {
  backupScriptCommand: pkg.scripts.backup === 'node scripts/backup-db.js',
  restoreScriptCommand: pkg.scripts.restore === 'node scripts/restore-db.js',
  envCheckCommand: pkg.scripts['check:env'] === 'node scripts/check-production-env.js',
  sqliteConsistentBackup: backup.includes('await liveDb.backup(') && backup.includes("integrity_check"),
  uploadAssetsIncluded: backup.includes("path.join(backupDir, 'uploads')"),
  backupManifestAndHash: backup.includes('manifest.json') && backup.includes('sha256'),
  restoreVerifiesBackup: restore.includes("integrity_check") && restore.includes('manifest.sqliteIntegrity'),
  restoreMakesSafetyCopy: restore.includes('pre-restore-') && restore.includes("safetyDir, 'beloved.sqlite'"),
  productionSecretGuard: server.includes('Production requires a unique ADMIN_API_TOKEN') && envCheck.includes('at least 32 characters'),
  productionHttpsOriginGuard: server.includes('exact HTTPS origin(s), not wildcard'),
  healthChecksDatabase: server.includes('quick_check') && server.includes('database === "ok" ? 200 : 503'),
  gracefulShutdown: server.includes('process.once("SIGTERM"') && server.includes('db.close()'),
  recoveryGuide: docs.includes('Επαναφορά') && docs.includes('κρυπτογραφημένο')
};
const failed = Object.entries(checks).filter(([,v])=>!v).map(([k])=>k);
console.log(JSON.stringify({checks,status:failed.length?'FAIL':'PASS',failed},null,2));
if(failed.length) process.exitCode=1;
