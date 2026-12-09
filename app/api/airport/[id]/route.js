import { AW, ICAO, getJSON, json, NOTE } from '../../../../lib/aw';
import { resolve, toAirport } from '../../../../lib/airports';

const SURF = { A: 'Asphalt', C: 'Concrete', G: 'Grass', T: 'Turf', D: 'Dirt', W: 'Water', S: 'Gravel' };

function freqs(f) {
  if (!f) return [];
  if (Array.isArray(f)) return f.map((x) => ({ type: x.type || x.name || '', mhz: x.freq || x.frequency || '' }));
  return String(f)
    .split(';')
    .map((s) => s.split(','))
    .filter((p) => p[1])
    .map(([type, mhz]) => ({ type, mhz }));
}

// GET /api/airport/KSQL  ->  name, location, elevation, runways, frequencies (FAA data via aviationweather.gov)
export async function GET(_req, { params }) {
  const id = String((await params).id || '').toUpperCase();
  if (!ICAO.test(id)) return json({ error: 'Not an airport code' }, 3600, 400);
  // Turn SBA, 0Q5 or an IATA code into the code the weather service knows (KSBA, 0Q5).
  const known = resolve(id);
  const base = known ? toAirport(known) : null;
  const codes = [...new Set([base && base.id, base && base.faa, id, id.length === 3 ? 'K' + id : null].filter(Boolean))];
  try {
    let a = null;
    for (const c of codes) {
      try {
        [a] = await getJSON(`${AW}/airport?ids=${c}&format=json`, 86400);
      } catch (e) {
        if (!base) throw e;
      }
      if (a) break;
    }
    if (!a && !base) return json({ error: `No airport found for ${id}` }, 3600, 404);
    if (!a) a = {};
    return json(
      {
        source: a.icaoId ? 'FAA via aviationweather.gov' : 'OurAirports',
        note: NOTE,
        id: a.icaoId || (base && base.id) || id,
        faa: a.faaId || (base && base.faa) || null,
        name: base ? (base.city && !base.name.toLowerCase().includes(base.city.toLowerCase()) ? `${base.city}/${base.name}` : base.name) : a.name || id,
        state: a.state || (base && base.state) || null,
        country: a.country || 'US',
        lat: a.lat ?? (base && base.lat),
        lon: a.lon ?? (base && base.lon),
        elevFt: a.elev != null ? Math.round(a.elev) : base ? base.elevFt : null,
        tower: !!a.tower && a.tower !== 'N' && a.tower !== '-',
        runways: (a.runways || []).map((r) => ({
          id: r.id,
          size: r.dimension || null,
          surface: SURF[r.surface] || r.surface || null,
        })),
        freqs: freqs(a.freqs),
      },
      86400,
    );
  } catch (e) {
    return json({ error: String(e.message || e) }, 30, 502);
  }
}
