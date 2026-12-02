# Testing Standards

- Unit tests for pure domain logic.
- Adversarial cases: injection, permission leakage, stale approvals, replay.
- Coverage targets: ≥ 80% line overall; ≥ 90% on changed lines when measurable.
- Deterministic fixtures; no live network in unit tests.
