import fs from 'node:fs';
import { normalizeCoordinateFields, publicCoordinates } from './server/src/coordinates.js';
const registry = JSON.parse(fs.readFileSync(new URL('./data-registry.json', import.meta.url), 'utf8'));
const records = registry.records || [];
const verified = records.filter(r => publicCoordinates(r));
const today = new Date().toISOString().slice(0, 10);
const valid = normalizeCoordinateFields({ latitude: '34.987654', longitude: '33.123456', coordinate_status: 'verified', coordinate_source_url: 'https://example.org/map-data', coordinate_verified_at: today });
const tests = {
  registryCountMatchesDeclaredCount: records.length === registry.record_count && records.length >= 144,
  verifiedCoordinatesHaveEvidence: verified.every(r => r.coordinates && r.coordinate_source_url && /^https:\/\//i.test(r.coordinate_source_url) && /^\d{4}-\d{2}-\d{2}$/.test(r.coordinate_verified_at)),
  twelvePriorityPinsVerified: verified.length === 12,
  keyLocalitiesPreserved: ['kato-paphos-park','tombs-kings','hala-sultan','choirokoitia','fig-tree-bay','baths-aphrodite','avakas-gorge','nissi-beach','kourion-beach','nature-trail-kavos-cape-greco','nature-trail-psilondentro-pouziaris','nature-trail-prodromos-zoumi'].every(id => records.some(r => r.id === id && r.coordinate_status === 'verified' && r.coordinates)),
  unverifiedPinsNeverPublic: publicCoordinates({ coordinates: { lat: 34.9, lon: 33.2 }, coordinate_status: 'needs_review' }) === null,
  verifiedPinRequiresEvidence: !!publicCoordinates({ ...valid, coordinate_status: 'verified' }),
  coordinateEditInvalidatesOldVerification: normalizeCoordinateFields({ latitude: '34.9', longitude: '33.2' }, { ...valid, coordinate_status: 'verified' }).coordinate_status === 'needs_review',
  outOfCyprusBoundsRejected: (() => { try { normalizeCoordinateFields({ latitude: '40', longitude: '33' }); return false; } catch { return true; } })(),
  incompleteCoordinatePairRejected: (() => { try { normalizeCoordinateFields({ latitude: '34.9' }); return false; } catch { return true; } })(),
  verifiedWithoutSourceRejected: (() => { try { normalizeCoordinateFields({ latitude: '34.9', longitude: '33.2', coordinate_status: 'verified', coordinate_verified_at: today }); return false; } catch { return true; } })(),
  invalidSourceProtocolRejected: (() => { try { normalizeCoordinateFields({ latitude: '34.9', longitude: '33.2', coordinate_status: 'verified', coordinate_source_url: 'http://example.org', coordinate_verified_at: today }); return false; } catch { return true; } })(),
  apiOnlyReturnsVerifiedCoordinates: fs.readFileSync(new URL('./server/src/server.js', import.meta.url), 'utf8').includes('coordinates: publicCoordinates(data)')
};
const failed = Object.entries(tests).filter(([, ok]) => !ok).map(([name]) => name);
console.log(JSON.stringify({ tests, existingVerifiedCoordinates: verified.length, recordsWithoutVerifiedCoordinates: records.length - verified.length, status: failed.length ? 'FAIL' : 'PASS', failed }, null, 2));
if (failed.length) process.exit(1);
