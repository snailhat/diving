# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in the `cron/` subproject.

## Overview

Firebase scheduled functions (Python 3.12 + firebase-functions) that generate daily dive statistics per location.

Product vision is documented in the root [`CLAUDE.md`](../../CLAUDE.md) ("Product vision").

## Commands (run in `cron/`)

```bash
uv sync                                  # install dependencies (uv)
uv run python debug_local.py             # run stats generation locally
# Deploy: firebase deploy --only functions (from repo root with firebase-tools)
```

Lint/format: Ruff (dev dependency) — `uv run ruff check .` / `uv run ruff format .`

## Architecture

- **`main.py`:** Cloud Scheduler function `location_stats` (`schedule="every day 00:00"`) → calls `stats.run_location_stats(db)`
- **`stats.py`:** For each location id in `locations`, counts docs in `dives` where `location == id` (`query.count()`), then writes `locations/{id}.stats = { total_dives }`
- **`debug_local.py`:** Initializes firebase-admin locally and runs `run_location_stats(db)` when executed directly

## Firestore data touched

- Read: `dives` collection (filtered by `location` field)
- Read: `locations` collection (iterate ids)
- Write: `locations/{id}.stats.total_dives`

## Credentials

Local runs need the repo-root `firebase.json` service account key (gitignored, not committed) as `GOOGLE_APPLICATION_CREDENTIALS`.

## Notes

- No test framework configured.
- Uses `uv` for dependency management (`pyproject.toml` + `uv.lock`).
