// Look up US airports by any code pilots use (ICAO like KSBA, FAA like SBA or 0Q5, IATA) or by name and city.
import rows from './airports-us.json';

let byCode;
function index() {
  if (byCode) return byCode;
  byCode = new Map();
  // Larger airports first, so a shared code resolves to the one pilots most likely mean.
  const sorted = [...rows].sort((a, b) => b[10] - a[10]);
  for (const r of sorted) for (const c of [r[0], r[1], r[2], r[3]]) if (c && !byCode.has(c)) byCode.set(c, r);
  return byCode;
}

export const toAirport = (r) => ({
  id: r[1] || r[0], faa: r[2] || null, iata: r[3] || null, name: r[4], city: r[5], state: r[6],
  lat: r[7], lon: r[8], elevFt: r[9],
});

export function resolve(code) {
  const c = String(code || '').trim().toUpperCase();
  const m = index();
  return m.get(c) || (c.length === 3 ? m.get('K' + c) : null) || null;
}

const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export function search(q, limit = 8) {
  const s = norm(q).trim();
  if (s.length < 2) return [];
  const exact = resolve(s);
  const out = [];
  for (const r of rows) {
    if (r === exact) continue;
    const name = norm(r[4]), city = norm(r[5]);
    let score = -1;
    if (name.startsWith(s) || city.startsWith(s)) score = 2;
    else if (name.includes(' ' + s) || city.includes(' ' + s)) score = 1;
    else if (name.includes(s) || city.includes(s)) score = 0;
    if (score >= 0) out.push([score * 10 + r[10], r]);
  }
  out.sort((a, b) => b[0] - a[0]);
  return [...(exact ? [exact] : []), ...out.slice(0, limit - (exact ? 1 : 0)).map((x) => x[1])].map(toAirport);
}
