import { search } from '../../../lib/airports';
import { json } from '../../../lib/aw';

// GET /api/airports?q=santa barbara  or  ?q=SBA  ->  up to 8 matching US airports (OurAirports data)
export async function GET(req) {
  const q = (new URL(req.url).searchParams.get('q') || '').slice(0, 60);
  return json({ source: 'OurAirports', results: search(q) }, 86400);
}
