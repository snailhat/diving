---
allowed-tools: Read, Edit, Glob, Grep, Bash(git status:*), Bash(git log:*), mcp__plugin_github_github__list_issues, mcp__plugin_github_github__issue_read, mcp__plugin_github_github__issue_write
description: Refine GitHub issues against the product vision — update stale/duplicate issues, split large ones, create missing vision-gap tickets, and update the vision doc
---

## Context

- **Repo:** `snailhat/diving` (origin)
- **Product vision:** root `CLAUDE.md` → "Product vision" section (goals 1–8)
- **Open GitHub issues:** fetched via `mcp__plugin_github_github__list_issues` (owner `snailhat`, repo `diving`, state `OPEN`, perPage `100`)

## Your Task

Triage all open GitHub issues against the product vision and current codebase, then apply refinements. Work in this order:

### Step 1: Gather state

1. Fetch all open issues (`list_issues`)
2. Read the product vision from root `CLAUDE.md`
3. Read the relevant subproject `CLAUDE.md` files (`app/`, `admin/`, `cron/`) for architecture facts
4. Skim the code paths each issue references to verify what's already done vs. pending — **issues are often written from a stale snapshot**; trust the code over the issue body

### Step 2: Analyze each issue

For every open issue, assess:

- **Accuracy:** Does the body reflect the current code? (e.g., "X is missing" when X now exists)
- **Vision alignment:** Does it map to a numbered product-vision goal? If it's purely dev infra with no user value, flag it
- **Duplicates:** Does its scope overlap another open issue's scope?
- **Granularity:** Is it doing two separable things (candidate for split)?
- **Status:** Is it already complete in the codebase? (candidate for closure)

### Step 3: Propose refinements to the user

Present a table: issue #, current title, assessment, and proposed action. Actions can be:

- **Keep** — already accurate and aligned
- **Update** — rewrite title/body to match current reality and vision
- **Split** — close the parent, create focused child issues, and cross-reference them (`#N` links) in both directions
- **Close** — completed in code, or dev-infra not worth tracking; set `state_reason` (`completed` / `not_planned`) and note why in the body
- **Create** — vision goals with no open issue covering them

**Ask the user before applying.** They will often adjust scope (e.g., "simplify the tables", "replace Streamlit with a page in the main app") — incorporate that direction into the refined issue bodies, and if it changes the product itself, **add it to the vision** in root `CLAUDE.md` before writing the issues.

### Step 4: Apply

1. **Vision doc first:** update root `CLAUDE.md` product-vision list if the user added/changed a goal (edit the goals list and, if a subproject's role changes, the repository-structure table too)
2. Update issues (`issue_write`, method `update`) — title, body, state
3. Create new issues (method `create`) — each with a `## What's needed` scope, a `## Technical` section referencing real file paths, and a line stating which product-vision goal(s) it serves
4. Verify: re-list issues at the end and print the final open-issue table

### Issue body conventions

Every issue body should have:
- A short problem statement (what's wrong / what's missing today)
- `## What's needed` (or `## Scope`) — concrete deliverables
- `## Technical` — real file paths/components/types from the codebase, not guesses
- A closing line: `Part of product vision goal(s) N (...)` or `Applies to all product vision goals`
- Never say "Carried over from ... branch" — that's stale context; rewrite to describe the desired end state

## Output Format

End with a summary table of all open issues after refinement:

```
| # | Title | State/Note |
|---|-------|------------|
```

Note the CLAUDE.md change (if any) in the summary so it gets committed (use the `/commit` skill — it asks about pairing).
