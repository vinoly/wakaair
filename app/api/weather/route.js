import { AW, cleanIds, getJSON, json, NOTE } from '../../../lib/aw';

// GET /api/weather?ids=KSQL,KPAO  ->  latest METAR and TAF per airport (aviationweather.gov)
export async function GET(req) {
  const ids = cleanIds(new URL(req.url).searchParams.get('ids'));
  if (!ids.length) return json({ error: 'Pass ?ids= with 1 to 10 airport codes' }, 60, 400);
  try {
    const q = ids.join(',');
    const [metars, tafs] = await Promise.all([
      getJSON(`${AW}/metar?ids=${q}&format=json`, 300),
      getJSON(`${AW}/taf?ids=${q}&format=json`, 900).catch(() => []),
    ]);
    const out = {};
    for (const id of ids) {
      const m = metars.find((x) => x.icaoId === id);
      const t = tafs.find((x) => x.icaoId === id);
      out[id] = {
        metar: m ? m.rawOb : null,
        category: m ? m.fltCat || null : null,
        observed: m ? m.reportTime || m.obsTime || null : null,
        taf: t ? t.rawTAF : null,
      };
    }
    return json({ source: 'aviationweather.gov', note: NOTE, airports: out }, 300);
  } catch (e) {
    return json({ error: String(e.message || e) }, 30, 502);
  }
}
