import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const envPath = path.join(root, '.env');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, '');
  }
}
const problems = [];
const warnings = [];
const production = process.env.NODE_ENV === 'production';
const origins = (process.env.FRONTEND_ORIGIN || '').split(',').map(x => x.trim()).filter(Boolean);
if (!process.env.ADMIN_API_TOKEN || process.env.ADMIN_API_TOKEN.length < 32 || /replace|change-me|example/i.test(process.env.ADMIN_API_TOKEN)) problems.push('ADMIN_API_TOKEN must be a unique random secret of at least 32 characters.');
if (!origins.length || origins.includes('*')) problems.push('FRONTEND_ORIGIN must contain exact allowed origin(s), not wildcard.');
if (production && origins.some(x => !x.startsWith('https://'))) problems.push('Production FRONTEND_ORIGIN values must use HTTPS.');
if (production && !process.env.OPENAI_API_KEY) warnings.push('OPENAI_API_KEY is absent; ESPERAR AI will remain unavailable.');
if (!process.env.DATABASE_PATH) warnings.push('DATABASE_PATH is not explicit; the default server/data/beloved.sqlite will be used. Confirm persistent disk on hosting.');
if (process.env.TRUST_PROXY && !/^\d+$/.test(process.env.TRUST_PROXY)) problems.push('TRUST_PROXY must be a numeric hop count.');
const result = { ok: problems.length === 0, mode: process.env.NODE_ENV || 'development', checks: { adminSecret: problems.some(x => x.startsWith('ADMIN_API_TOKEN')) ? 'FAIL' : 'PASS', allowedOrigins: origins.length ? 'CONFIGURED' : 'FAIL', httpsOrigins: production ? (origins.every(x => x.startsWith('https://')) ? 'PASS' : 'FAIL') : 'NOT_REQUIRED' }, problems, warnings };
console.log(JSON.stringify(result, null, 2));
if (problems.length) process.exitCode = 1;
