# `.sdlc/` — project playbooks for PAIECC / AI SDLC

This folder is the **source of truth** for how agents behave in this repository.
Copied from the platform `templates/.sdlc/` during onboarding. Edit freely; agents
reload on each run.

| Path | Purpose |
|------|---------|
| `playbooks/` | Stage prompts and acceptance criteria |
| `standards/` | Coding / design / security / testing rules |
| `templates/` | Story, task, and PR body skeletons |
| `repo.yaml` | Repo profile (stack, paths, gates) |

## Companion kit

Specialised agents, path-scoped instructions, skills, and hooks are installed
alongside under `.github/` (see platform `agent-kit/` and `templates/.github/`).
Use them for deeper role guidance (e.g. React frontend engineer, Playwright QA,
security reviewer). **This `.sdlc/` tree and platform `AGENTS.md` win on conflicts.**
