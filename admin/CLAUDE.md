# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in the `admin/` subproject.

## Overview

Streamlit admin panel (Python 3.12) for managing dive locations and users, backed by Firestore via firebase-admin.

Product vision is documented in the root [`CLAUDE.md`](../../CLAUDE.md) ("Product vision").

## Commands (run in `admin/`)

```bash
uv sync                         # install dependencies (uv)
uv run streamlit run app.py     # run admin panel locally
# VS Code debug config "Admin" (requires firebase.json at repo root as GOOGLE_APPLICATION_CREDENTIALS)
```

Lint/format: Ruff (dev dependency) — `uv run ruff check .` / `uv run ruff format .`

## Architecture

- **Entry:** `app.py` — `st.navigation` over `pages/locations.py` and `pages/users.py`
- **`firebase.py`:** `@st.cache_resource get_db()` initializes firebase-admin and exports `db` (Firestore client)
- **`pages/locations.py`:** View (dataframe), Add (form + Folium map picker → lat/lng), Edit tabs; writes `locations/{site_id}` docs with `name`, `address`, `geopoint: GeoPoint`
- **`pages/users.py`:** Placeholder ("Users" title only)

## Authentication / credentials

Local runs need `GOOGLE_APPLICATION_CREDENTIALS` pointing at the repo-root `firebase.json` (service account key, gitignored, not committed).

## Notes

- No test framework configured.
- Uses `uv` for dependency management (`pyproject.toml` + `uv.lock`).
