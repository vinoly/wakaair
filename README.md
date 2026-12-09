# Waka Air

A fun, photo-first social app for general aviation pilots: flights as photo stories, airports as passport stamps, a weekly streak, a self-filling logbook.

This is the first real-app version of the Waka Air prototype, built with Next.js and ready for Vercel.

## What's in this version

- Every screen from prototype v2: onboarding, feed with reactions, quiz and streak, passport, record and post a flight, logbook, profile, Wrapped, quests and club season.
- Sample pilots, flights and fictional home airports (KXMP Kestrel Field and friends). Your name, settings and "would you use it?" answers stay on your phone.
- **Live public data for any real airport.** In Passport, open Airports and type a real code (for example `KSQL`). The app shows the current METAR and TAF, runways, frequencies and active FAA TFRs in that state.
- Installable on a phone: open the site on an iPhone, tap Share, then Add to Home Screen.

## Live data routes

These run on the server (Vercel functions) and are cached, so the browser never calls the government sites directly.

| Route | Source | Cache |
| --- | --- | --- |
| `/api/weather?ids=KSQL,KPAO` | aviationweather.gov METAR and TAF | 5 min |
| `/api/airport/KSQL` | FAA airport data via aviationweather.gov | 1 day |
| `/api/tfr?state=CA` | FAA TFR list (tfr.faa.gov) | 10 min |
| `/api/airports?q=santa barbara` | US airport index from OurAirports, rebuilt on every deploy | 1 day |

All of it is labelled "for reference only, not for flight planning". No API keys are needed.

## Deploy on Vercel

1. Sign in at [vercel.com](https://vercel.com) with your GitHub account.
2. Click **Add New… → Project**, find the `wakaair` repository and click **Import**.
3. Leave every setting as it is (Vercel detects Next.js) and click **Deploy**.
4. After about a minute you get a link like `wakaair.vercel.app` (if that name is taken, Vercel adds a suffix; you can set the name under Project Settings → Domains). Every change pushed to `main` redeploys on its own.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Next steps

- Real accounts and a shared database (for example Vercel Postgres or Neon plus Auth.js sign-in) so pilots see each other's real flights.
- Tail number lookup from the FAA aircraft registry, and ForeFlight CSV import for the logbook.
- Real airports for the passport and home field, from FAA NASR or OurAirports.
