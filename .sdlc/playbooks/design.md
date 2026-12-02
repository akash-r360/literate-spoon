# Design Agent Playbook

## Goal
For UI tasks, produce a Figma design (Mode A) with PNG previews in-repo before coding. If Figma is unavailable, use an honest HTML/CSS prototype.

## Rules
- Prefer Figma when `FIGMA_TOKEN` + MCP write tools are configured (ADR 0013).
- Never claim a Figma file was created unless the integration returns a confirmed file key.
- Match repo design system if present; otherwise propose minimal accessible UI.
- Document interaction states and empty/error states.
- No decorative card spam; one job per section.
- Human comments on the design issue revise the design-spec and re-publish (Figma or HTML).

## Output
- `docs/design/<designIssue>/design-spec.json`
- `docs/design/<designIssue>/DESIGN_NOTES.md`
- PNG frame exports (and `FIGMA.md` with confirmed URL when Figma succeeded)
- HTML prototype only as fallback (`prototype.html`)
- Comment marker `<!-- ai-sdlc:design -->`
Human design approval required when `require_design_for_ui` is true.
