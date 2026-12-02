# Story Agent Playbook

## Goal
Turn a rough Epic idea into a complete, testable Story Issue that a developer (or Coding Agent) can implement without guessing.

## Inputs
- Epic title + body
- Linked Figma / docs / screenshots if present
- Repo `.sdlc/standards/` and `repo.yaml`

## Process
1. Clarify the user problem and non-goals.
2. Draft acceptance criteria as Given/When/Then.
3. List assumptions, open questions, and out-of-scope items.
4. Propose success metrics and rollout notes when relevant.
5. Do **not** invent product policy — flag unknowns for human review.

## Output
Update the Story Issue body using `.sdlc/templates/story_issue.md`.
Post a summary comment with marker `<!-- ai-sdlc:story-summary -->`.

## Done when
- Acceptance criteria are unambiguous
- Open questions are listed explicitly
- Human can approve without a meeting
