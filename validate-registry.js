#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(fs.readFileSync(path.join(root, 'data-registry.json'), 'utf8'));
const errors = [];
const csvText = fs.readFileSync(path.join(root, 'data-registry.csv'), 'utf8');
function parseCsvRows(text) {
  const rows = []; let row = []; let field = ''; let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { row.push(field); field = ''; }
    else if (ch === '\\n') { row.push(field.replace(/\\r$/, '')); if (row.some(value => value !== '')) rows.push(row); row = []; field = ''; }
    else field += ch;
  }
  if (field || row.length) { row.push(field.replace(/\\r$/, '')); if (row.some(value => value !== '')) rows.push(row); }
  return rows;
}
const csvRows = parseCsvRows(csvText);
const csvIds = csvRows.slice(1).map(row => row[0]);
if (csvRows.length !== data.records.length + 1) errors.push(`CSV export row count mismatch: expected ${data.records.length}, found ${Math.max(0, csvRows.length - 1)}`);
if (JSON.stringify(csvIds) !== JSON.stringify(data.records.map(r => r.id))) errors.push('CSV export IDs/order do not match the curated JSON registry');
const seen = new Set();
for (const r of data.records) {
  if (!r.id || seen.has(r.id)) errors.push(`Missing or duplicate id: ${r.id || '(empty)'}`);
  seen.add(r.id);
  for (const key of ['category','name','source_url','verification_status','last_checked']) if (!r[key]) errors.push(`${r.id}: missing ${key}`);
  if (['attraction','beach','restaurant','tourist_information_office'].includes(r.category) && !r.locality) errors.push(`${r.id}: missing physical locality`);
  if (r.category === 'experience' && !r.coverage_scope) errors.push(`${r.id}: missing coverage_scope`);
  if (r.category === 'nightlife' && /(?:ωράριο|opening hours|published hours)/i.test(r.address || '')) errors.push(`${r.id}: structured address contains opening-hours text`);
  if (r.category === 'nightlife' && !r.address) errors.push(`${r.id}: missing structured address`);
  if (r.category === 'nightlife' && !r.english?.address) errors.push(`${r.id}: missing reviewed English address`);
  if (r.category === 'nightlife' && !r.map_search) errors.push(`${r.id}: missing map search query`);
  if (r.category === 'nightlife') {
    for (const language of ['el','de','fr','es','it','ru','ar','pl','zh']) {
      for (const field of ['name','locality','district','kind','description','notes']) {
        if (!r.translations?.[language]?.[field]) errors.push(`${r.id}: missing Nightlife translation ${language}.${field}`);
      }
    }
  }
  if (r.category === 'restaurant') {
    const sourceNotes = `${r.notes || ''} ${r.english?.notes || ''}`;
    const hasAddressSource = /(?:Διεύθυνση|Τοποθεσία|Address|Location)\s*:/i.test(sourceNotes);
    const hasPhoneSource = /(?<!\d)(?:\+?357[\s().-]*)?(?:(?:[2-9]\d|7\d)[\s().-]*\d{6}|7\d{3}[\s().-]*\d{4})(?!\d)/.test(sourceNotes);
    if (hasAddressSource && (!r.address || !r.english?.address)) errors.push(`${r.id}: restaurant address from notes must be structured in Greek and English fields`);
    if (hasPhoneSource && (!r.phone || !r.english?.phone)) errors.push(`${r.id}: restaurant phone from notes must be structured in Greek and English fields`);
  }
  if (r.category === 'cafe') {
    if (!r.locality) errors.push(`${r.id}: café missing physical locality`);
    if (!r.address || !r.english?.address) errors.push(`${r.id}: café address must be structured in Greek and English fields`);
    if (!r.english?.name || !r.english?.description) errors.push(`${r.id}: café missing reviewed English name or description`);
    if (!r.map_search) errors.push(`${r.id}: café missing map search query`);
    const sourceNotes = `${r.notes || ''} ${r.english?.notes || ''}`;
    const hasPhoneSource = /(?<!\d)(?:\+?357[\s().-]*)?(?:(?:[2-9]\d|7\d)[\s().-]*\d{6}|7\d{3}[\s().-]*\d{4})(?!\d)/.test(sourceNotes);
    if (hasPhoneSource && (!r.phone || !r.english?.phone)) errors.push(`${r.id}: café phone from notes must be structured in Greek and English fields`);
  }
  if (r.contact_method && !['phone','whatsapp'].includes(r.contact_method)) errors.push(`${r.id}: invalid contact_method`);
  if (r.contact_method === 'whatsapp' && !/^\+?\d{8,15}$/.test(String(r.phone || '').replace(/[\s()-]/g,''))) errors.push(`${r.id}: WhatsApp contact must contain one valid international number`);
  if (r.coordinates !== null && (!r.coordinates || !Number.isFinite(r.coordinates.lat) || !Number.isFinite(r.coordinates.lon) || r.coordinates.lat < 34 || r.coordinates.lat > 36 || r.coordinates.lon < 31.5 || r.coordinates.lon > 35.5)) errors.push(`${r.id}: invalid coordinates`);
  if (r.coordinate_status === 'verified' && (!r.coordinates || !/^https:\/\//i.test(r.coordinate_source_url || '') || !/^\d{4}-\d{2}-\d{2}$/.test(r.coordinate_verified_at || ''))) errors.push(`${r.id}: verified coordinates missing evidence`);
  if (r.source_url && !/^https:\/\//.test(r.source_url)) errors.push(`${r.id}: source URL must use HTTPS`);
}
const report = {record_count:data.records.length, categories:Object.fromEntries([...new Set(data.records.map(x=>x.category))].map(k=>[k,data.records.filter(x=>x.category===k).length])), duplicate_ids:seen.size!==data.records.length, errors};
console.log(JSON.stringify(report,null,2));
if(errors.length) process.exit(1);
