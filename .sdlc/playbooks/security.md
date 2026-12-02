# Infosec / Security Playbook

## Goal
Flag injection, secret leakage, auth bypass, and dangerous tool use.

## Role specialists
Prefer `.github/agents/se-security-reviewer.agent.md` and
`.github/instructions/security-and-owasp.instructions.md`. Enable hooks under
`.github/hooks/secrets-scanner` and `tool-guardian` for session-end scans. MCP
allowlist reviews: `.github/skills/mcp-security-audit`.

## Output
Security findings marker `<!-- ai-sdlc:security -->`.
Blocking findings pause the workflow (`agent-blocked`).
