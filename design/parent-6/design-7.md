# Design: [Epic]  Create a Node JS Project

Parent: #6
Design issue: #7

## Goal
[paiecc:planning] Produce a coding-ready UX/UI design for:

[Story] [Epic]  Create a Node JS Project

Parent: #6

Include layout hierarchy, components, tokens, states, interactions, a11y, and a Figma-ready design-spec (HTML only as fallback).

## Tokens
- `--color-bg`: #0f1419
- `--color-surface`: #1a222c
- `--color-text`: #e8eef4
- `--color-muted`: #9aa8b5
- `--color-accent`: #3d9a6a
- `--space-4`: 16px
- `--space-6`: 40px
- `--font-display`: "Source Serif 4", Georgia, serif
- `--font-body`: "IBM Plex Sans", system-ui, sans-serif

## Accessibility
- Contrast ≥ 4.5:1; visible focus; keyboard reachable CTAs

## Layout hierarchy
- App shell → header / main / optional footer
- Primary composition matches frame `ui-primary`

## Frames
- **Primary screen** (`ui-primary`, page *UI*, 1280×800): [paiecc:planning] Produce a coding-ready UX/UI design for:

[Story] [Epic]  Create a Node JS Project

Parent: #6

Include layout hierarchy, components, tokens, states, interactions, a11y, and a Figma-ready design-spec (HTML only as fallback).
- **Empty state** (`state-empty`, page *States*, 1280×800): Empty / zero-data state
- **Mobile (<640px)** (`responsive-mobile`, page *Responsive*, 390×844): Stacked CTA group; reduced padding

## Components
- Brand mark, primary/secondary buttons, content canvas

## Design tokens (CSS variables)
- `--color-bg`: #0f1419
- `--color-surface`: #1a222c
- `--color-text`: #e8eef4
- `--color-muted`: #9aa8b5
- `--color-accent`: #3d9a6a
- `--space-4`: 16px
- `--space-6`: 40px
- `--font-display`: "Source Serif 4", Georgia, serif
- `--font-body`: "IBM Plex Sans", system-ui, sans-serif

## States
- Default / hover / focus-visible / disabled / empty / error

## Accessibility
- Contrast ≥ WCAG AA (4.5:1 body text)
- Visible :focus-visible rings
- Do not convey status by color alone
- Keyboard-reachable primary actions
### Revision from guidance
<!-- ai-sdlc:classifier-ask -->
[paiecc:orchestrator] I noticed approval candidate language.
To proceed, please reply with an explicit command: `/approve` (or `/agent approve`),
or a short unambiguous phrase like `approved` / `go ahead` / `yes` / `next` (when NL approval is enabled).
Ambiguous comments never change workflow state.
<!-- /ai-sdlc:classifier-ask -->

## Layout hierarchy
- App shell → header / main / optional footer
- Primary composition matches frame `ui-primary`

## Frames
- **Primary screen** (`ui-primary`, page *UI*, 1280×800): [paiecc:planning] Produce a coding-ready UX/UI design for:

[Story] [Epic]  Create a Node JS Project

Parent: #6

Include layout hierarchy, components, tokens, states, interactions, a11y, and a Figma-ready design-spec (HTML only as fallback).
- **Empty state** (`state-empty`, page *States*, 1280×800): Empty / zero-data state
- **Mobile (<640px)** (`responsive-mobile`, page *Responsive*, 390×844): Stacked CTA group; reduced padding

## Components
- Brand mark, primary/secondary buttons, content canvas

## Design tokens (CSS variables)
- `--color-bg`: #0f1419
- `--color-surface`: #1a222c
- `--color-text`: #e8eef4
- `--color-muted`: #9aa8b5
- `--color-accent`: #3d9a6a
- `--space-4`: 16px
- `--space-6`: 40px
- `--font-display`: "Source Serif 4", Georgia, serif
- `--font-body`: "IBM Plex Sans", system-ui, sans-serif

## States
- Default / hover / focus-visible / disabled / empty / error

## Accessibility
- Contrast ≥ WCAG AA (4.5:1 body text)
- Visible :focus-visible rings
- Do not convey status by color alone
- Keyboard-reachable primary actions
