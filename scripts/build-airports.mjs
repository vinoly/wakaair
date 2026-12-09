// Builds lib/airports-us.json, a compact index of US airports from OurAirports (public domain).
// Runs before every build (npm "prebuild"), so each Vercel deploy picks up fresh data.
// If the download fails, the committed file is kept, so builds never break on it.
import { writeFileSync, readFileSync, existsSync } from 'node:fs';

const OUT = new URL('../lib/airports-us.json', import.meta.url);
const SOURCES = [
  'https://davidmegginson.github.io/ourairports-data/airports.csv',
  'https://ourairports.com/data/airports.csv',
];
const KEEP = new Set(['small_airport', 'medium_airport', 'large_airport', 'seaplane_base']);
const SIZE = { large_airport: 3, medium_airport: 2, small_airport: 1, seaplane_base: 0 };

export function parseCSV(text) {
  const rows = [];
  let row = [], f = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; }
      else f += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; }
    else if (c !== '\r') f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  const [head, ...body] = rows;
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])));
}

// Row layout: [ident, gps, local, iata, name, city, state, lat, lon, elevFt, size]
export function compact(list) {
  return list
    .filter((a) => a.iso_country === 'US' && KEEP.has(a.type))
    .map((a) => [
      a.ident, a.gps_code || '', a.local_code || '', a.iata_code || '', a.name, a.municipality || '',
      (a.iso_region || '').replace('US-', ''), +(+a.latitude_deg).toFixed(4), +(+a.longitude_deg).toFixed(4),
      a.elevation_ft === '' ? null : +a.elevation_ft, SIZE[a.type],
    ]);
}

async function main() {
  for (const url of SOURCES) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': 'WakaAir/0.1 build' } });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const rows = compact(parseCSV(await r.text()));
      if (rows.length < 5000) throw new Error(`only ${rows.length} rows`);
      writeFileSync(OUT, JSON.stringify(rows));
      console.log(`airports: wrote ${rows.length} US airports from ${url}`);
      return;
    } catch (e) {
      console.warn(`airports: ${url} failed (${e.message})`);
    }
  }
  const n = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')).length : 0;
  console.warn(`airports: keeping the committed index (${n} airports)`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
