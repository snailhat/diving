---
allowed-tools: Read, Edit, Write, Glob, Grep, Bash(git status:*), Bash(git diff:*), Bash(bunx *), Bash(bun *), Bash(curl *), Bash(uv run *), Bash(rm *)
description: Audit the codebase for consistency, readability, maintainability, and best-practice issues; present a prioritized plan, apply approved fixes, and verify
---

## Context

- Monorepo with three subprojects: `app/` (Bun + React 19 + TypeScript + MUI), `admin/` (Streamlit + firebase-admin), `cron/` (Firebase scheduled functions)
- Verification commands live in each subproject's `CLAUDE.md` (root CLAUDE.md has the master list)
- Bun serves `BUN_PUBLIC_*` env vars to the browser in both dev (`bunfig.toml` → `serve.static env`) and build (`--env='BUN_PUBLIC_*'`) — use that prefix for any client-exposed config

## Your Task

Run a code-quality pass over the whole monorepo. Work in five steps.

### Step 1: Survey

Read every source file across the subprojects — for `app/` that's everything under `src/`; for `admin/` and `cron/` all `.py` files plus `pyproject.toml`. Also read root `README.md`, `CLAUDE.md`, `.gitignore`, and `app/package.json` / `tsconfig.json`. The codebase is small enough to read in full — don't sample.

### Step 2: Identify issues

For each file, check against these categories:

1. **Duplication** — near-identical components/functions that should share a base (maps, tables, page headers, fetch logic, firebase init)
2. **Type safety** — disabled strict flags in `tsconfig.json`, inline `import("...")` types instead of `import type`, any-typed data from Firestore, NaN-unsafe numeric conversion
3. **Correctness** — write/read mismatches in the data model (e.g., a form writing a document that a query filters on a field the form never sets)
4. **Config hygiene** — hardcoded API keys or client config that belong in env vars, template placeholder names/metadata (`bun-react-template`, `Add your description here`), unused template assets
5. **Consistency** — mixed import styles, types defined deep in hooks instead of a `types.ts`, hooks not under a `hooks/` folder, plain `<div>`/CSS where MUI theme components are used elsewhere, duplicated magic values (nav bar height, colors that the theme already defines)
6. **Python quality** — unguarded `firebase_admin.initialize_app()`, params shadowing builtins (`long`), missing validation on forms, bare placeholder pages, missing `[tool.ruff]` config, placeholder pyproject metadata
7. **Docs** — template/empty READMEs, CLAUDE.md drift from actual code

### Step 3: Re-check the known-findings backlog

Findings from the 2026-12-19 audit are below. **Re-verify each against the current code before including it** — the codebase may have moved on. Drop any that no longer apply, and add new findings from Step 2.

**Bug:**
- `NewDive.tsx` never writes a `user` field, but `useUserDives.ts` queries `where("user", "==", user.uid)` — form-created dives never appear in the dive log. Fix: write `user: user.uid` (needs `useAuthState` in the form), and navigate to `/dives` after submit.
- `toNumber` in `NewDive.tsx` doesn't guard NaN (`"" → null` but `"abc"` → NaN via number inputs isn't validated).

**TypeScript:**
- `tsconfig.json` has `noUnusedLocals` / `noUnusedParameters` disabled — enable both and fix fallout (known: unused `navigate`/`useNavigate` in `Locations.tsx`).
- `useAuthState.ts` uses inline `import("firebase/auth").User`; lives at `features/auth/useAuthState.ts` instead of `features/auth/hooks/` (dives has `hooks/` — be consistent).

**React deduplication (app/):**
- `DivesMap.tsx` / `LocationsMap.tsx`: duplicated `MAP_CONTAINER_STYLE`, Map setup (center/zoom/colorScheme/gestureHandling), marker hover state pattern, InfoWindow list styling → extract `shared/components/MapView.tsx`, `shared/hooks/useHoveredMarker.ts`, `shared/components/MapInfoList.tsx`.
- `DivesTable.tsx` / `LocationsTable.tsx`: duplicated MUI table scaffold → generic `shared/components/DataTable.tsx` (columns config + rows).
- `Dives.tsx` / `Locations.tsx`: duplicated page header (title + subtitle + action) → `shared/components/PageHeader.tsx`.
- Locations fetch duplicated in `Locations.tsx` and `DivesMap.tsx` → `features/locations/hooks/useLocations.ts`.
- `Dive` interface buried in `useUserDives.ts`; `DiveMarker` in `DivesMap.tsx` re-declares its fields → `features/dives/types.ts`; `formatTimestamp`/`timeValue` → shared utils.
- `TopNav` and `BottomNav` hardcode overlapping nav items → single `shared/navConfig.ts`.
- `ContentBox` hardcodes `pb: "56px"` duplicating `BottomNav.css` height → shared constant; move `BottomNav.css` styles to `sx` and delete the CSS file.
- `index.css` body styles duplicate MUI theme colors (and use a different white than `theme.text.primary`) — let `CssBaseline` + theme own body colors; keep only scrollbar/link styles.
- Plain `<div>` empty state in `DivesTable` vs styled empty states elsewhere → shared `LoadingIndicator` / `EmptyState` components.

**Config hygiene (app/):**
- Firebase web config hardcoded in `firebase.ts` and Maps API key hardcoded (empty string) in `App.tsx` → `BUN_PUBLIC_FIREBASE_*` / `BUN_PUBLIC_GOOGLE_MAPS_API_KEY` env vars + `app/.env.example`.
- `package.json` name is `bun-react-template` → `diving-app`.
- `react.svg` unused template asset → delete.
- Root `README.md` is the default Bun template; `admin/README.md` is empty → write real content.

**Python (admin/):**
- `firebase.py`: unguarded `initialize_app()` → check `firebase_admin._apps` first.
- `pages/locations.py`: `long` param shadows builtin → rename `lng`; defaults to lat/lng 0,0 (mid-ocean) when the map wasn't clicked → require a click and validate site_id/name before writing.
- `pages/users.py` is a bare `st.title` placeholder → skeleton content or drop the page.
- `pyproject.toml`: placeholder description/author, no `[tool.ruff]` config → fix both.

**Python (cron/):**
- `main.py` / `debug_local.py` duplicate init; unguarded `initialize_app()` → guarded init.
- `pyproject.toml`: placeholder description, no `[tool.ruff]` config → fix both.
- Note: `stats.py` uses `where(filter=FieldFilter(...))` — this is the **current** google-cloud-firestore API, do not "fix" it to the deprecated positional form.

### Step 4: Present findings and confirm scope

Present a prioritized table (finding, file, category, severity). Then use `AskUserQuestion` to confirm:

1. **Scope** — full refactor vs. dedupe + type fixes vs. minimal formatting
2. **Env vars** — move Firebase/Maps config to env vars?
3. **TS strictness** — enable `noUnusedLocals`/`noUnusedParameters`?

Incorporate the answers; don't relitigate them afterwards.

### Step 5: Implement and verify

Implement in dependency order: shared types/utils/hooks → shared components → feature pages → config/env → Python → docs. One logical change at a time; prefer small edits over rewrites.

Verify everything you touched:

```bash
cd app && bunx tsc --noEmit          # type-check, must exit 0 (with strict flags on)
cd app && bun run fmt                # Prettier clean
cd app && bun run dev &              # then: curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ → 200
cd admin && uv run ruff check . && uv run ruff format --check .
cd cron && uv run ruff check . && uv run ruff format --check .
```

If the dev server was started, kill it when done. Report results faithfully — say which checks passed and which didn't.

Finish by suggesting the `/commit` skill (it asks about pairing) and update the relevant `CLAUDE.md` files if architecture changed (new shared components, env vars, strict flags).
