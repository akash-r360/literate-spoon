# Security Standards

- Agents never approve their own work.
- No arbitrary shell / unbounded MCP / unbounded agent loops.
- Validate webhook signatures; never trust client-supplied identity.
- Content-hash human gates — stale approvals are invalid.
- Least privilege for GitHub App / tokens.
