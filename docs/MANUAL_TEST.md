# RouteWise AI — Phase 10 manual test checklist

Use `http://localhost:5173` (client) and `http://localhost:5001/api` (API). Seed password: `SeedPass123!`.

## Auth — all three roles
- [ ] Register a new commuter (unique email, phone `+91` optional format `9876543210`).
- [ ] Login commuter `sneha@seed.routewise.test` / `SeedPass123!` → `/commuter`.
- [ ] Login driver `ravi@seed.routewise.test` / `SeedPass123!` → `/driver`.
- [ ] Login admin `admin@seed.routewise.test` / `SeedPass123!` → `/admin`.
- [ ] Wrong password shows toast + inline error, not a blank screen.
- [ ] Unknown URL `/this-is-not-a-page` shows 404, not a silent redirect loop.

## Commuter — create trip + AI
- [ ] Home: recommendations and trips show loading, empty, or error+retry.
- [ ] Plan trip: HITEC City → RGIA (or landmarks), schedule in the future.
- [ ] Optimize with AI: reasoning card appears (`source` gemini or fallback).
- [ ] Confirm trip → trip detail with map, status, disruption prediction.
- [ ] Assistant widget: send “When should I leave for RGIA?” and get a reply.

## Driver — assign is admin; execute + complete
- [ ] Admin → Trips → Assign driver (Ravi) on a planned trip.
- [ ] Driver jobs: Go online, Start trip, open execute view, simulate move, Complete.
- [ ] History shows the completed trip.

## Admin — fleet summary
- [ ] Operations dashboard KPIs, charts, live fleet map.
- [ ] AI fleet briefing loads or shows retry.
- [ ] Users and Fleet pages load with empty/error states.

## Security spot-checks
- [ ] Commuter `GET /api/trips` only returns that user’s trips.
- [ ] Commuter cannot `GET /api/ai/fleet-summary` (403).
- [ ] Driver cannot `GET /api/fleet` (403).
