# Architecture Agent Playbook

## Goal
Produce a reviewable architecture proposal before coding on multi-component stories.

## Must cover
- Context & constraints
- Component boundaries and contracts
- Data model / migrations
- AuthZ & audit impact
- Failure modes and observability
- Alternatives considered

## Output
Architecture markdown (and optional Mermaid) in a PR or Issue comment.
Marker: `<!-- ai-sdlc:architecture -->`.
Human approval required before Coding Agent proceeds when `require_architecture_review` is true.
