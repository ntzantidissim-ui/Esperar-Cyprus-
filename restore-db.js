import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const serverRoot = path.resolve(here, '..');
const dataDir = path.resolve(serverRoot, 'data');
const dbPath = process.env.DATABASE_PATH ? path.resolve(serverRoot, process.env.DATABASE_PATH) : path.join(dataDir, 'beloved.sqlite');
const backupRoot = process.env.BACKUP_DIR ? path.resolve(serverRoot, process.env.BACKUP_DIR) : path.join(serverRoot, 'backups');
const backupDir = process.argv[2] ? path.resolve(process.argv[2]) : '';
const sourceDbPath = path.join(backupDir, 'beloved.sqlite');
const sourceUploads = path.join(backupDir, 'uploads');
const manifestPath = path.join(backupDir, 'manifest.json');

if (!backupDir || !fs.existsSync(manifestPath) || !fs.existsSync(sourceDbPath)) {
  throw new Error('Usage: npm run restore -- <absolute-or-relative-backup-directory>');
}
if (backupDir === path.dirname(dbPath) || dbPath.startsWith(`${backupDir}${path.sep}`)) {
  throw new Error('The selected backup directory cannot be the live database directory.');
}
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const source = new Database(sourceDbPath, { readonly: true, fileMustExist: true });
const integrity = source.pragma('integrity_check', { simple: true });
source.close();
if (integrity !== 'ok' || manifest.sqliteIntegrity !== 'ok') throw new Error('Backup database failed integrity verification.');

const stamp = new Date().toISOString().replaceAll(':', '-').replaceAll('.', '-');
const safetyDir = path.join(backupRoot, `pre-restore-${stamp}`);
fs.mkdirSync(safetyDir, { recursive: true });
fs.mkdirSync(path.dirname(dbPath), { recursive: true });
if (fs.existsSync(dbPath)) {
  const current = new Database(dbPath);
  current.pragma('wal_checkpoint(FULL)');
  await current.backup(path.join(safetyDir, 'beloved.sqlite'));
  current.close();
}
const liveUploads = path.join(dataDir, 'uploads');
if (fs.existsSync(liveUploads)) fs.cpSync(liveUploads, path.join(safetyDir, 'uploads'), { recursive: true });

const stagedUploads = path.join(dataDir, `.uploads-restore-${stamp}`);
const oldUploads = path.join(dataDir, `.uploads-before-restore-${stamp}`);
if (fs.existsSync(stagedUploads)) fs.rmSync(stagedUploads, { recursive: true, force: true });
if (fs.existsSync(sourceUploads)) fs.cpSync(sourceUploads, stagedUploads, { recursive: true });
else fs.mkdirSync(stagedUploads, { recursive: true });

let movedOldUploads = false;
let databaseRestoreAttempted = false;
try {
  if (fs.existsSync(liveUploads)) { fs.renameSync(liveUploads, oldUploads); movedOldUploads = true; }
  fs.renameSync(stagedUploads, liveUploads);
  const restoreSource = new Database(sourceDbPath, { readonly: true, fileMustExist: true });
  databaseRestoreAttempted = true;
  await restoreSource.backup(dbPath);
  restoreSource.close();
  if (movedOldUploads) fs.rmSync(oldUploads, { recursive: true, force: true });
  const verify = new Database(dbPath, { readonly: true, fileMustExist: true });
  const after = verify.pragma('integrity_check', { simple: true });
  verify.close();
  if (after !== 'ok') throw new Error('Restored database failed integrity verification. Keep the pre-restore backup for recovery.');
  console.log(JSON.stringify({ ok: true, restoredFrom: backupDir, safetyCopy: safetyDir, sqliteIntegrity: after }, null, 2));
} catch (error) {
  if (databaseRestoreAttempted && fs.existsSync(path.join(safetyDir, 'beloved.sqlite'))) {
    try {
      const safetyDb = new Database(path.join(safetyDir, 'beloved.sqlite'), { readonly: true, fileMustExist: true });
      await safetyDb.backup(dbPath);
      safetyDb.close();
    } catch (rollbackError) { console.error('Database rollback also failed; keep safety copy:', safetyDir, rollbackError.message); }
  }
  if (fs.existsSync(liveUploads)) fs.rmSync(liveUploads, { recursive: true, force: true });
  if (movedOldUploads && fs.existsSync(oldUploads)) fs.renameSync(oldUploads, liveUploads);
  if (fs.existsSync(stagedUploads)) fs.rmSync(stagedUploads, { recursive: true, force: true });
  throw error;
}
