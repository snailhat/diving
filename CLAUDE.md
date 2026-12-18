# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository structure

This is a monorepo with three independent subprojects sharing one Firebase project (`divingshizz`):

| Path | Stack | Purpose |
|------|-------|---------|
| `app/` | Bun + React 19 + TypeScript + MUI | User-facing dive logging web app |
| `admin/` | Python 3.12 + Streamlit + Folium + firebase-admin | Admin panel for locations/users |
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
