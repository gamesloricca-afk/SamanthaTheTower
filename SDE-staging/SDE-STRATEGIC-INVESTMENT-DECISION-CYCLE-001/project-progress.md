# SDE-STRATEGIC-INVESTMENT-DECISION-CYCLE-001 — Progress

**Last updated:** 2026-12-10  
**Status:** ACTION_OBJECTIVE_MODEL_DRAFTED; VALIDATOR_TESTS_PASS_11_OF_11

## Completed
- [x] Audited current SDE contracts, policy, evaluator, feasibility logic, and documented test status.
- [x] Compared proposed capabilities with the current implementation.
- [x] Specified the eight-stage Strategic Investment Decision Cycle.
- [x] Defined evaluation-status versus action-recommendation separation.
- [x] Defined dependency-package closure and multi-resource cost preservation.
- [x] Implemented isolated dependency-package prototype; previous staging run passed 11/11 synthetic tests.
- [x] Drafted the Action & Objective Model with objective hierarchy, constraints, success metrics, action states, costs, effects, duration, completion conditions, reversibility, risks, and evidence references.
- [x] Added a structural validator and synthetic example.
- [x] Added 11 Action & Objective Model tests; 11/11 passed in a temporary local Node.js harness.

## In progress
- [ ] Map the draft model to existing Decision Request v3 fields and identify gaps without changing the owner-branch contract.
- [ ] Review SJI/GKB evidence reference compatibility against their actual schemas before integration.

## Pending / separate scope
- [ ] Multi-scenario resource and time projection.
- [ ] Pareto dominance comparison for comparable dimensions.
- [ ] Outcome feedback and causal-attribution safeguards.
- [ ] Contract integration proposal for Decision Request v3 / Result v2, if additive fields are required.
- [ ] Any owner-branch implementation or promotion.

## Test limitation
The 11 Action & Objective Model tests were run in a temporary local Node.js harness, not GitHub Actions and not a full repository checkout. The dependency-package prototype's earlier 11/11 result is a separate prior staging test. The SDE owner-branch 59/59 result remains repository-reported and was not rerun.

## 2026-12-10 — Decision Request v3 compatibility audit
- [x] Inspected the AUDIT recommendation backlog and current REC-SDE-002 integration boundary.
- [x] Read-only mapped Action & Objective Model fields against the active SDE Decision Request v3 schema and semantic validator.
- [x] Inspected SJI account-evidence/farming-economy outputs and GKB canonical claim/search/integration contracts.
- [x] Recorded direct, partial/lossy, and unsupported field mappings plus evidence-manifest gaps in `decision-request-v3-compatibility-report.md`.
- [x] Confirmed that the current AOM is not losslessly representable in v3; no contract or policy change is justified without a separate proposal.

## Findings
- V3 supports the evaluation envelope but does not carry typed objective hierarchy, action state/lifecycle, full metric target/window semantics, constraint thresholds/evidence declarations, or reversibility.
- AOM evidenceRefs are bare strings; v3 requires a resolvable evidence manifest with owner/status and semantic provenance checks.
- SJI facts align structurally with v3 accountContext, but its evidenceSources must also be projected into top-level evidence.sources.
- GKB claim status and source provenance status require a conservative explicit mapping; do not equate every canonical claim with verified evidence.

## Next
- [ ] Prepare a bounded AOM-to-v3 projection specification and evidence normalization table. This requires separate authorization before adding new artifacts or code.
- [ ] Keep owner-branch contracts and implementations unchanged.

## 2026-12-10 — AOM-to-v3 projection specification
- [x] Drafted conservative projection rules for identity, objective selection, constraints, action eligibility, costs, benefits, criteria, risks, evidence manifest, and sidecar preservation.
- [x] Added SJI/GKB evidence normalization matrix with explicit non-equivalence between GKB claim verificationStatus and SDE source status.
- [x] Added schema-shaped synthetic v3 request fixture and a negative fixture with syntactically allowed but semantically ineligible SJI evidence.
- [x] Added synthetic AOM sidecar showing fields retained outside the closed v3 request.
- [x] Source-reviewed fixtures against the active v3 schema and semantic validator rules.
- [ ] Runtime execution through Ajv and the actual SDE Node.js validator remains pending; no test pass is claimed.

## Findings / safeguards
- Unknown AOM cost remains outside v3 costs; it is not emitted as zero because v3 requires costType and provenance.
- Unknown effect maps to unknown benefit. Hypothetical effect is not promoted to known.
- A known benefit requires baseline, expected value, unit, formula, and eligible provenance; account-specific baseline provenance must be SJI.
- SJI evidenceSources must be explicitly merged into top-level evidence.sources.
- GKB claim status requires owner-approved conservative normalization; original status/version/conflict details stay traceable in the sidecar.

## Next
- [ ] Execute fixtures with actual SDE v3 validator in an authorized cross-branch test harness or SDE checkout; record exact environment and result.
- [ ] Any adapter implementation, contract change, or owner-branch promotion requires separate authorization.
