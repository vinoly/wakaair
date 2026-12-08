// Server-side helpers for public aviation data. These run on Vercel, never in the browser,
// because aviationweather.gov blocks browser calls and asks for a custom User-Agent.
const UA = 'WakaAir/0.1 (pilot social app prototype)';

export const ICAO = /^[A-Z0-9]{3,4}$/;

export function cleanIds(raw) {
  return String(raw || '')
    .toUpperCase()
    .split(/[,\s]+/)
    .filter((s) => ICAO.test(s))
    .slice(0, 10);
}

export async function getJSON(url, revalidate) {
  const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' }, next: { revalidate } });
  if (r.status === 204) return [];
  if (!r.ok) throw new Error(`${new URL(url).host} answered ${r.status}`);
  const t = await r.text();
  return t.trim() ? JSON.parse(t) : [];
}

export const AW = 'https://aviationweather.gov/api/data';

export function json(data, maxAge, status = 200) {
  return Response.json(data, {
    status,
    headers: { 'Cache-Control': `public, s-maxage=${maxAge}, stale-while-revalidate=${maxAge * 4}` },
  });
}

export const NOTE = 'For reference only, not for flight planning.';
