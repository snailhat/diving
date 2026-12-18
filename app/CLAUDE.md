# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in the `app/` subproject.

## Product vision

See "Product vision" in the root [`CLAUDE.md`](../../CLAUDE.md). Summary: dive logging web app — log dives, view dive history and stats, browse diving locations, derive location insights from dive data, show weather/tide, forecast conditions from historical data, and plot dive sites/routes/POIs. Must work on desktop and mobile.

## Overview

Bun + React 19 + TypeScript + MUI web app for logging scuba dives. Served by Bun with hot module replacement in dev.

## Commands (run in `app/`)

```bash
bun install       # install dependencies
bun dev           # dev server with HMR (src/index.ts) — serves http://localhost:3000/
bun build         # production build to dist/
bun start         # production server (NODE_ENV=production bun src/index.ts)
bun run fmt       # format with Prettier
bunx tsc --noEmit # type-check (exit 0 = clean)
```

### Verification checks

- `curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/` — dev server responds 200
- `bunx tsc --noEmit` — type-check passes
- `bun run fmt` — Prettier formatting clean

## Architecture

Entry chain: `src/index.ts` (Bun server + HMR) → `src/frontend.tsx` (React root) → `src/App.tsx` (routing + providers).

- **Routing** (react-router-dom v7): `/` Home, `/locations`, `/dives`, `/new-dive`, `/login`
- **Providers:** `FirebaseUIProvider` (auth), `APIProvider` (Google Maps), `ThemeProvider` (MUI dark theme), `BrowserRouter`
- **Layout:** `TopNav` (title + Login link) + `BottomNav` (4 tabs: Home, Dives, Locations, New Dive) + `ContentBox` (bottom padding so nav doesn't overlap content) + `MapToggle` (map/table switch)
- **Path alias:** `@/*` → `src/*` (tsconfig.json)

### Features

| Feature    | Files                                                                                                    | What it does                                                                                                          |
| ---------- | -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Auth       | `features/auth/pages/SignIn.tsx`                                                                         | Firebase UI sign-in (email/password, Google, Facebook)                                                                |
| Dives list | `features/dives/pages/Dives.tsx`, `components/DivesTable.tsx`, `components/DivesMap.tsx`                 | Toggle between table and Google Maps view; table fetches real dives from Firestore, sorted newest-first               |
| New dive   | `features/dives/pages/NewDive.tsx`                                                                       | Form → `addDoc(collection(db, "dives"), …)`; numeric fields converted to numbers, blanks to null; datetimes to `Date` |
| Locations  | `features/locations/pages/Locations.tsx`, `components/LocationsTable.tsx`, `components/LocationsMap.tsx` | Fetch locations from Firestore; table or map with markers                                                             |
| Home       | `features/home/pages/Home.tsx`                                                                           | Placeholder                                                                                                           |

### Firebase (shared)

`src/firebase.ts`: initializes Firebase app (`divingshizz`), exports `db` (Firestore) and `ui` (FirebaseUI auth config).

## Notes

- Google Maps API key in `App.tsx` is an empty string — maps need a real key to render.
- No test framework configured.
