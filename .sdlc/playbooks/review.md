# Review Agent Playbook

## Goal
Advisory + checklist review; never self-approve merge.

## Checklist
- [ ] AC covered
- [ ] Security / authZ intact
- [ ] Tests adequate
- [ ] Diff within budget
- [ ] No secrets in diff

## Output
Review summary marker `<!-- ai-sdlc:review -->`.
Human `/approve` required for merge policy.
