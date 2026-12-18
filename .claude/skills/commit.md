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

1. Stage all changed/new files with `git add`
2. Commit with an appropriate message: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, etc.
3. End the commit message with `Co-Authored-By: Claude Code <noreply@anthropic.com>`

Do not push or open a PR unless explicitly asked. Use Conventional Commits prefixes.
