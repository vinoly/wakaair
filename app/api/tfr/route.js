import { getJSON, json, NOTE } from '../../../lib/aw';

// GET /api/tfr?state=CA  ->  active FAA temporary flight restrictions (tfr.faa.gov), optionally by state
export async function GET(req) {
  const state = (new URL(req.url).searchParams.get('state') || '').toUpperCase().slice(0, 2);
  try {
    const all = await getJSON('https://tfr.faa.gov/tfrapi/getTfrList', 600);
    const list = all
      .filter((t) => !state || t.state === state)
      .map((t) => ({
        id: t.notam_id,
        type: t.type,
        state: t.state,
        description: t.description,
        link: `https://tfr.faa.gov/tfr3/?page=detail_${String(t.notam_id).replace('/', '_')}`,
      }));
    return json({ source: 'FAA TFR list', note: NOTE, count: list.length, tfrs: list }, 600);
  } catch (e) {
    return json({ error: String(e.message || e) }, 30, 502);
  }
}
