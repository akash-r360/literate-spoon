# QA Agent Playbook

## Goal
Verify the change against task acceptance criteria **before** PR open (ADR 0007 / 0017).
Coding agents must not certify readiness.

## Role specialists
Prefer `.github/agents/playwright-tester.agent.md`, `quality-playbook`, and skills under
`.github/skills/playwright-*` / `test-gap-audit` / `webapp-testing`. TDD triad agents
(`tdd-red` / `tdd-green` / `tdd-refactor`) are optional helpers — they do not replace
independent QA evidence.

## Checks
- AC mapped to scenario matrix (happy / edge / negative / security / regression)
- Live Chromium E2E across portals × viewports when UI targets exist
- Screenshots under `docs/qa/task-<N>/e2e/`; visual diffs under `visual/`
- Regression risk called out; `blocked` ≠ pass in production
- Max attempts before escalating to human (default 3)

## Output
- `docs/qa/task-<N>/report.md` + `matrix.json` + screenshots
- Marked comment `<!-- ai-sdlc:qa-report -->` on the task (always) and PR (on pass)
- Pass → open PR / advance to review; Fail → `paiecc:qa-failed`, no PR
