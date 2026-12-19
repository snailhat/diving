---
allowed-tools: Bash(git log:*), Bash(git diff:*), Bash(git status:*), mcp__plugin_github_github__list_issues
description: Summarize the last pairing session, changes since then, and suggested next steps
---

## Context

- **Repo:** `snailhat/diving` (origin)
- **Current branch:** !`git branch --show-current`
- **Last 10 commits:** !`git log --oneline -10`
- **Open GitHub issues:** !`mcp__plugin_github_github__list_issues --owner snailhat --repo diving --state OPEN`

## Your Task

Generate a pairing session summary with three sections:

### 1. Last Pairing Session (what we did)

Identify the last "pairing session" from git history. A pairing session is:
- A group of commits on the same day (or within a few hours)
- Look for commits with **either** co-author pattern:
  - `Co-Authored-By: Tom Burnside` (Tom Reilly authored, Burnside co-authored)
  - `Co-Authored-By: Tom Reilly` (Tom Burnside authored, Reilly co-authored)
  - Also check author name: commits by `TBurn2` with Reilly as co-author, or commits by `Tom Reilly` with Burnside as co-author
- If no co-authored commits, use the most recent day with commits as the "last session"

Show:
- Date/time of the session
- Commits made (with messages)
- Files changed (summary from `git diff`)
- Who participated (author + co-authors) — note both pairing directions

### 2. Changes Since Last Session (what's new)

Compare current state vs. end of last pairing session:
- New commits since then (if any)
- Uncommitted changes (`git status`)
- Any work in progress

### 3. Suggested Next Steps (what to do next)

Based on open GitHub issues, suggest 2-3 priority items:
- Issues assigned to the current sprint/milestone
- Issues with "good first issue" or similar labels
- Blockers or follow-ups from the last session

---

## Output Format

```
## 📅 Last Pairing Session: [Date]

**Participants:** [Author] + [Co-authors if any]

### Commits:
- `[sha]` [type]: [message]

### Files changed:
- [summary of key changes]

---

## 🔄 Since Last Session

### New commits:
- `[sha]` [type]: [message]

### Uncommitted changes:
- [git status summary]

---

## 🎯 Suggested Next Steps

1. **[Issue #X] [Title]** - [Why this is next priority]
2. **[Issue #Y] [Title]** - [Why this is next priority]
3. **[Issue #Z] [Title]** - [Why this is next priority]
```

---

## Implementation Notes

- Use `git log --all --oneline --since="2026-12-01" --format="%h|%an|%ad|%s|%b" --date=short` to find recent commits with body (for co-authors)
- Check for `Co-Authored-By:` in commit bodies — pairing can go either direction:
  - Author `Tom Reilly` + co-author `Tom Burnside`
  - Author `TBurn2` / `Tom Burnside` + co-author `Tom Reilly`
- Group commits by date to identify "sessions"
- Use GitHub MCP to fetch open issues with labels
- If no clear pairing session found, default to "most recent day with commits"
- Tom Burnside's GitHub identity: `TBurn2 <43250044+TBurn2@users.noreply.github.com>`; Tom Reilly: `Tom Reilly <treilly94@live.com>` / GitHub login `treilly94`