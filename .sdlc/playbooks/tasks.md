# Task Agent Playbook

## Goal
Break an approved Story into ordered, mergeable Task Issues.

## Rules
- Prefer vertical slices (UI + API + tests) over horizontal layers alone.
- Mark dependencies explicitly (`blocked_by:`).
- Keep each task ≤ ~1–2 PR-sized units.
- Tag UI tasks with `area-frontend` so Design Agent runs first.

## Output
Create Task Issues from `.sdlc/templates/task_issue.md`.
Post plan comment with marker `<!-- ai-sdlc:task-plan -->`.
