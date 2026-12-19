# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Default branch

Work on the `main` branch by default. Do not create feature branches unless explicitly asked.

## Product vision

A website for people to log their scuba dives and explore diving locations. It must be usable on desktop and mobile. Goals:

1. **Dive logging** — users log dives (depth, duration, gas, temperature, visibility, buddy, comments) and view their **dive history**
2. **Stats** — see stats about their dives (totals, depth, duration, gas usage, etc.)
3. **Locations** — a browsable list of diving locations
4. **Location insights** — use people's dive log data to provide info about dive locations (typical conditions, popular times)
5. **Weather & tides** — show weather and tide data for locations
6. **Condition forecasting** — forecast dive conditions from historical dive data
7. **Maps** — plot dive sites, routes, and things to see on a map
8. **Admin** — manage diving locations and users via an admin page in the main React app (replaces the separate Streamlit panel)
9. **Physical logbook OCR** — upload a photo of a paper logbook and have AI parse it to autofill the dive form
10. **Bulk dive operations** — bulk upload and edit multiple dives at once
11. **Import / export** — import and export dives in various formats (CSV, JSON, etc.)
12. **PWA** — installable Progressive Web App with offline support
13. **Community stats** — summary stats across all users (global totals, popular sites, etc.)
14. **Buddy sharing** — share dive info with buddies and see their dives
15. **Dive planning** — plan upcoming dives with buddies (schedule, coordinate, share plans)
16. **Light mode** — light theme option alongside the default dark theme
17. **Ratings** — rate dives and dive sites

## Repository structure

This is a monorepo with three independent subprojects sharing one Firebase project (`divingshizz`):

| Path | Stack | Purpose |
|------|-------|---------|
| `app/` | Bun + React 19 + TypeScript + MUI | User-facing dive logging web app (includes admin pages) |
| `admin/` | Python 3.12 + Streamlit + Folium + firebase-admin | Admin panel — planned migration to app/ in progress |
| `cron/` | Python 3.12 + firebase-functions | Scheduled Cloud Functions for daily dive stats |

Each subproject has its own `CLAUDE.md` with setup, commands, and architecture details:

- [`app/CLAUDE.md`](app/CLAUDE.md) — React web app
- [`admin/CLAUDE.md`](admin/CLAUDE.md) — Streamlit admin panel
- [`cron/CLAUDE.md`](cron/CLAUDE.md) — Firebase Functions cron jobs

## Shared context

- **Firebase project:** `divingshizz` (Firestore database)
- **`firebase.json`** (repo root, gitignored): service account key. Required locally for `admin/` and `cron/` to authenticate; it is **not committed**.
- **No test framework** is configured in any subproject.
- **VS Code workspace:** `.vscode/diving-app.code-workspace` opens all three folders at once.

Data model shared across subprojects:

```
locations/{id}: { name, address, geopoint (GeoPoint), stats: { total_dives } }
dives/{id}:   { diveNumber, location, startTime, endTime, duration, gasIn, gasOut, gasUsed, maxDepth, temperature, visibility, buddy, comments }
```

## Verification commands

- `cd app && bunx tsc --noEmit` — app type-check (exit 0 = clean)
- `cd app && bun run dev` — dev server at http://localhost:3000/ (verify HTTP 200)
- `cd app && bun run fmt` — Prettier formatting

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/):
- `feat:` new feature
- `fix:` bug fix
- `perf:`, `refactor:`, `docs:`, `chore:`, `test:`, `style:` for other change types
- Breaking changes: append `!` to the type (e.g. `feat!:`), or add a `BREAKING CHANGE:` footer
- No version bumping or git tags are required

## When to edit what

- UI changes, new routes/forms → `app/`
- Admin panel pages/flows → `admin/`
- Scheduled Firestore aggregation → `cron/`
- Auth/config/keys shared by all → repo-root `firebase.json` (local only)
