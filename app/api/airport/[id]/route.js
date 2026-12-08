import { AW, ICAO, getJSON, json, NOTE } from '../../../../lib/aw';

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
  try {
    const [a] = await getJSON(`${AW}/airport?ids=${id}&format=json`, 86400);
    if (!a) return json({ error: `No airport found for ${id}` }, 3600, 404);
    return json(
      {
        source: 'FAA via aviationweather.gov',
        note: NOTE,
        id: a.icaoId || id,
        faa: a.faaId || null,
        name: a.name || id,
        state: a.state || null,
        country: a.country || null,
        lat: a.lat,
        lon: a.lon,
        elevFt: a.elev != null ? Math.round(a.elev) : null,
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
