# SDE-STRATEGIC-INVESTMENT-DECISION-CYCLE-001

**Owner:** SDE  
**Working branch:** TestAccount  
**Staging root:** SDE-staging  
**Status:** Audit and architecture specification complete; dependency-package prototype staged; 11/11 synthetic tests passed in a temporary local Node.js harness (not GitHub Actions).

## Purpose
Extend the existing SDE foundation toward a general Strategic Investment Decision Engine. This task does not replace the existing evaluator. It stages the first bounded missing capability: reconstructing a required investment package from explicit action dependencies and aggregating costs without mixing resources or hiding unknown amounts.

## Files
- audit-findings.md — evidence-based audit of current SDE implementation and gaps.
- strategic-investment-decision-cycle.md — general architecture and data-model specification.
- project-progress.md, project-checkpoint.md, project-changelog.md — task-level records.
- src/dependency-package.mjs — stage-only dependency closure and cost aggregation prototype.
- tests/dependency-package.test.mjs — synthetic tests for graph and cost semantics.

## Guardrails
- No changes to SDE, AUDIT, or other owner branches.
- No new branch.
- Synthetic data only.
- No new SDE request/result contract version or policy version.
- No arbitrary resource conversion, scalar score, probability, or ranking.
- No claim of runtime integration or Samantha operational readiness.
- Promotion of staged code into SDE requires separate explicit authorization.
