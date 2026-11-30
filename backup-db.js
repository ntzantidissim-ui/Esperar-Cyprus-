import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const serverRoot = path.resolve(here, '..');
const dataDir = path.resolve(serverRoot, 'data');
const dbPath = process.env.DATABASE_PATH ? path.resolve(serverRoot, process.env.DATABASE_PATH) : path.join(dataDir, 'beloved.sqlite');
const backupRoot = process.env.BACKUP_DIR ? path.resolve(serverRoot, process.env.BACKUP_DIR) : path.join(serverRoot, 'backups');
const retentionDays = Math.max(1, Math.min(365, Number(process.env.BACKUP_RETENTION_DAYS || 30)));
const stamp = new Date().toISOString().replaceAll(':', '-').replaceAll('.', '-');
const backupDir = path.join(backupRoot, `backup-${stamp}`);
const uploadsDir = path.join(dataDir, 'uploads');

function copyDirectory(source, target) {
  if (!fs.existsSync(source)) { fs.mkdirSync(target, { recursive: true }); return; }
  fs.cpSync(source, target, { recursive: true, errorOnExist: true, force: false });
}
function sha256(file) {
  const hash = crypto.createHash('sha256');
  hash.update(fs.readFileSync(file));
  return hash.digest('hex');
}

if (!fs.existsSync(dbPath)) throw new Error(`Database not found: ${dbPath}`);
if (backupRoot === dataDir || backupRoot.startsWith(`${dataDir}${path.sep}`) || backupRoot === uploadsDir || backupRoot.startsWith(`${uploadsDir}${path.sep}`)) {
  throw new Error('BACKUP_DIR must be outside the live data/uploads directory.');
}
fs.mkdirSync(backupDir, { recursive: true });
try {
  const liveDb = new Database(dbPath);
  liveDb.pragma('wal_checkpoint(FULL)');
  await liveDb.backup(path.join(backupDir, 'beloved.sqlite'));
  liveDb.close();

  const checkDb = new Database(path.join(backupDir, 'beloved.sqlite'), { readonly: true, fileMustExist: true });
  const integrity = checkDb.pragma('integrity_check', { simple: true });
  const tableCount = checkDb.prepare("SELECT COUNT(*) AS n FROM sqlite_master WHERE type='table'").get().n;
  checkDb.close();
  if (integrity !== 'ok') throw new Error(`SQLite integrity check failed: ${integrity}`);

  copyDirectory(uploadsDir, path.join(backupDir, 'uploads'));
  const dbFile = path.join(backupDir, 'beloved.sqlite');
  const manifest = {
    createdAt: new Date().toISOString(),
    databaseFile: 'beloved.sqlite',
    databaseSha256: sha256(dbFile),
    databaseBytes: fs.statSync(dbFile).size,
    sqliteIntegrity: integrity,
    tableCount,
    uploadsDirectory: 'uploads',
    uploadsFileCount: fs.existsSync(path.join(backupDir, 'uploads'))
      ? countFiles(path.join(backupDir, 'uploads')) : 0,
    note: 'Store an encrypted copy outside this server. This backup may contain personal data.'
  };
  fs.writeFileSync(path.join(backupDir, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`, { flag: 'wx' });

  const cutoff = Date.now() - retentionDays * 86400000;
  for (const name of fs.readdirSync(backupRoot)) {
    if (!name.startsWith('backup-')) continue;
    const candidate = path.join(backupRoot, name);
    try {
      if (fs.statSync(candidate).isDirectory() && fs.statSync(candidate).mtimeMs < cutoff && candidate !== backupDir) {
        fs.rmSync(candidate, { recursive: true, force: true });
      }
    } catch {}
  }
  console.log(JSON.stringify({ ok: true, backupDir, ...manifest }, null, 2));
} catch (error) {
  fs.rmSync(backupDir, { recursive: true, force: true });
  throw error;
}

function countFiles(dir) {
  let count = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) count += countFiles(full);
    else if (entry.isFile()) count++;
  }
  return count;
}
