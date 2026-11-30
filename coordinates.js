// Geospatial quality gate for the Cyprus content registry.
// A coordinate is public only after an administrator records a source and check date.
function clean(value, max, field) {
  if (typeof value !== "string") throw new Error(`${field} must be text.`);
  const text = value.trim();
  if (text.length > max) throw new Error(`${field} exceeds ${max} characters.`);
  return text;
}

export function normalizeCoordinateFields(input = {}, previous = {}, now = Date.now()) {
  const out = {
    coordinates: previous.coordinates ?? null,
    coordinate_status: previous.coordinate_status || "unverified",
    coordinate_source_url: previous.coordinate_source_url || "",
    coordinate_verified_at: previous.coordinate_verified_at || ""
  };

  if (Object.hasOwn(input, "coordinate_source_url")) out.coordinate_source_url = clean(input.coordinate_source_url, 1000, "coordinate_source_url");
  if (Object.hasOwn(input, "coordinate_verified_at")) out.coordinate_verified_at = clean(input.coordinate_verified_at, 10, "coordinate_verified_at");

  const hasLatitude = Object.hasOwn(input, "latitude");
  const hasLongitude = Object.hasOwn(input, "longitude");
  if (hasLatitude || hasLongitude) {
    const lat = input.latitude === "" || input.latitude == null ? null : Number(input.latitude);
    const lon = input.longitude === "" || input.longitude == null ? null : Number(input.longitude);
    if (lat === null && lon === null) out.coordinates = null;
    else if (!Number.isFinite(lat) || !Number.isFinite(lon) || lat < 34 || lat > 36 || lon < 31.5 || lon > 35.5) {
      throw new Error("Οι συντεταγμένες πρέπει να είναι έγκυρες και εντός του ευρύτερου γεωγραφικού πλαισίου της Κύπρου.");
    } else {
      out.coordinates = { lat, lon };
    }
    // Editing a verified pin invalidates its previous verification until checked again.
    if (!Object.hasOwn(input, "coordinate_status")) out.coordinate_status = "needs_review";
  }

  if (Object.hasOwn(input, "coordinate_status")) {
    const status = String(input.coordinate_status || "");
    if (!["unverified", "needs_review", "verified"].includes(status)) throw new Error("Unsupported coordinate status.");
    out.coordinate_status = status;
  }

  if (out.coordinate_source_url && !/^https:\/\//i.test(out.coordinate_source_url)) {
    throw new Error("coordinate_source_url must use HTTPS.");
  }

  if (out.coordinate_status === "verified") {
    if (!out.coordinates || !out.coordinate_source_url || !/^\d{4}-\d{2}-\d{2}$/.test(out.coordinate_verified_at)) {
      throw new Error("Για επαληθευμένες συντεταγμένες απαιτούνται πλάτος/μήκος, πηγή HTTPS και ημερομηνία επαλήθευσης.");
    }
    const checked = new Date(`${out.coordinate_verified_at}T00:00:00Z`);
    if (Number.isNaN(checked.getTime()) || checked.toISOString().slice(0, 10) !== out.coordinate_verified_at || checked.getTime() > now + 86400000) {
      throw new Error("Μη έγκυρη ημερομηνία επαλήθευσης συντεταγμένων.");
    }
  }
  return out;
}

export function publicCoordinates(record) {
  if (record?.coordinate_status !== "verified") return null;
  const { lat, lon } = record.coordinates || {};
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  if (lat < 34 || lat > 36 || lon < 31.5 || lon > 35.5) return null;
  if (!/^https:\/\//i.test(record.coordinate_source_url || "") || !record.coordinate_verified_at) return null;
  return { lat, lon };
}
