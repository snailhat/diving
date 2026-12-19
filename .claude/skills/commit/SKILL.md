---
allowed-tools: Bash(git status:*), Bash(git diff:*), Bash(git add:*), Bash(git commit:*)
description: Create a conventional commit for the diving app
---

## Context

- Current git status: !`git status`
- Current git diff: !`git diff HEAD`
- Current branch: !`git branch --show-current`
- Recent commits: !`git log --oneline -5`

## Your task

Create a single conventional commit following [Conventional Commits](https://www.conventionalcommits.org/):

### Step 1: Determine pairing status

**Before committing, ask the user:**

> "Is this a pairing session? If so, who is the other person authoring?"
>
> Options:
> - "No, solo work" → add only `Co-Authored-By: Claude Code <noreply@anthropic.com>`
> - "Yes, Tom Reilly authoring + Tom Burnside co-authoring" → add both Burnside + Claude Code
> - "Yes, Tom Burnside authoring + Tom Reilly co-authoring" → add both Reilly + Claude Code

Use `AskUserQuestion` to get this info before proceeding.

### Step 2: Stage and commit

1. Stage all changed/new files with `git add -A`
2. Commit with an appropriate message: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, etc.
3. End the commit message with the appropriate co-author trailer(s):
   - Solo: `Co-Authored-By: Claude Code <noreply@anthropic.com>`
   - Reilly + Burnside: add `Co-Authored-By: Tom Burnside <43250044+TBurn2@users.noreply.github.com>` then `Co-Authored-By: Claude Code <noreply@anthropic.com>`
   - Burnside + Reilly: add `Co-Authored-By: Tom Reilly <treilly94@live.com>` then `Co-Authored-By: Claude Code <noreply@anthropic.com>`

Do not push or open a PR unless explicitly asked. Use Conventional Commits prefixes.
