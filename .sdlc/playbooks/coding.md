# Coding Agent Playbook

## Goal
Implement one approved Task as a focused PR.

## Hard rules
- Follow `.sdlc/standards/coding.md`
- Do not weaken auth, audit, or quality gates
- Do not approve your own PR
- Stay within file/diff budgets in `repo.yaml`
- Prefer tests with the feature (vertical slice)

## Role specialists
When the task is UI, prefer `.github/agents/expert-react-frontend-engineer.agent.md`
(+ frontend instructions under `.github/instructions/`). For API/services prefer
`software-engineer-agent-v1` / NestJS instructions. For schema work prefer
`postgresql-dba`. Platform contracts and this playbook still override community text.

## Process
1. Read task AC + architecture + design artefacts
2. Implement smallest correct change
3. Run lint / typecheck / tests locally (or in sandbox)
4. Open PR using `.sdlc/templates/pr_body.md`
5. Hand off to QA / Review Agent — do not merge

## Markers
- Progress: `<!-- ai-sdlc:coding-progress -->`
- Handoff: `<!-- ai-sdlc:coding-handoff -->`
