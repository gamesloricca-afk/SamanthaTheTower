# SDE-STRATEGIC-INVESTMENT-DECISION-CYCLE-001 — Changelog

## 2026-12-10 — Action & Objective Model
- Added a draft general-purpose Action & Objective Model.
- Added objective hierarchy (primary, secondary, long-term), player-declared constraints, and measurable success metrics.
- Added candidate action representation for state transitions, native-unit costs, metric-linked effects, duration, completion conditions, evidence references, reversibility, and risks.
- Added a structural validator that checks identifiers, model shape, metric references, evidence presence for supported effects, and explicit unknown states.
- Added a synthetic example and 11 validator tests.
- Corrected optional metric-bound validation after the first test run exposed a defect; reran the suite with 11/11 passing.
- Kept the model disconnected from the canonical evaluator and active contracts.

## Earlier 2026-12-10 — Strategic Investment Decision Cycle
- Completed read-only audit of SDE owner-branch implementation and AUDIT governance records.
- Drafted the general Strategic Investment Decision Cycle.
- Added stage-only dependency-package prototype and 11 synthetic tests.
- No files on owner branches were changed.
