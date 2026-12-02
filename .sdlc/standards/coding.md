# Coding Standards

- Typed contracts at domain boundaries; no `any` across packages.
- Prefer small pure helpers; functions ≤ 40 lines when practical.
- Files ≤ 400 lines; extract modules instead of growing gods.
- Never log secrets or put them in prompts / agent artefacts.
- Migrations for schema changes only — no ad-hoc prod data scripts.
- Feature flags for risky paths; default safe / read-only when unsure.

## Stack specialists

Path-scoped Copilot instructions under `.github/instructions/`:

- NestJS/API → `nestjs.instructions.md`
- Node tests → `nodejs-javascript-vitest.instructions.md`
- Docker → `containerization-docker-best-practices.instructions.md`
- Secrets in prompts → `exclude-prompt-data.instructions.md`
- Frontend → React agent + Tailwind / a11y instructions as applicable
