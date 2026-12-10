# SDE-STRATEGIC-INVESTMENT-DECISION-CYCLE-001 — Progress

**Last updated:** 2026-12-10  
**Status:** AOM_TO_V3_VALIDATOR_INTEGRATION_RUNTIME_PASS_2_FIXTURES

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
- [ ] Runtime execution through Ajv and the actual SDE Node.js validator remains blocked; no fixture runtime pass/fail is claimed.

## Findings / safeguards
- Unknown AOM cost remains outside v3 costs; it is not emitted as zero because v3 requires costType and provenance.
- Unknown effect maps to unknown benefit. Hypothetical effect is not promoted to known.
- A known benefit requires baseline, expected value, unit, formula, and eligible provenance; account-specific baseline provenance must be SJI.
- SJI evidenceSources must be explicitly merged into top-level evidence.sources.
- GKB claim status requires owner-approved conservative normalization; original status/version/conflict details stay traceable in the sidecar.

## Next
- [x] Inspected the active SDE v3 dispatcher, Ajv 2020 schema validator, and evidence-manifest resolver read-only.
- [x] Checked the available execution environment and GitHub workflow constraints.
- [ ] Re-run both fixtures through the actual `validateRequest()` dispatcher when an approved cross-branch harness or SDE checkout becomes available.
- [ ] Any adapter implementation, contract change, or owner-branch promotion requires separate authorization.


## SDE-AOM-V3-VALIDATOR-INTEGRATION-TEST-001 — 2026-12-10
- **Authorization:** Project Owner authorized bounded validator integration testing in TestAccount/SDE-staging.
- **Outcome:** BLOCKED — actual runtime execution could not be performed within the permitted repository boundaries and available environment.
- **Read-only source inspection:** SDE HEAD `9f62654ccd8eb31aa5a5a2c0d0b6dff7a773b140`; `validate-request.mjs` dispatches schemaVersion `3.0.0` to `validate-request-v3.mjs`; v3 validator imports Ajv 2020 and `evidence-manifest.mjs`. Eligible evidence statuses are `verified` or `supported`; known account facts require an eligible registered SJI source.
- **TestAccount HEAD inspected:** `f825858b7a1af93b24191c9b66bb8719fa787788`.
- **Local environment:** Node.js `v22.16.0`, npm `10.9.2`; `ajv/dist/2020.js` is not installed (`ERR_MODULE_NOT_FOUND`). A read-only `git clone --depth 1 --branch SDE` attempt failed because `github.com` could not be resolved (DNS/network unavailable).
- **Workflow boundary:** `.github/workflows/sde-tests.yml` is on SDE and triggers only on push/pull_request to SDE for `SDE/**` or that workflow file. It does not consume TestAccount fixtures. Latest inspected SDE run `48137816686` succeeded on the SDE HEAD above, but is not evidence that these fixtures were run.
- **Not performed:** No Ajv execution, no `validateRequest()` execution against either fixture, no cross-branch workflow dispatch, no changes to SDE/AUDIT/SJI/GKB/SOP/main, no workflow addition outside the staging folder, and no branch creation.
- **Disposition:** Keep fixture expectations as source-derived hypotheses only. Valid fixture is expected to be accepted; ineligible-evidence fixture is expected to be rejected semantically, but neither outcome is runtime-confirmed.


## 2026-12-10 — SDE branch workflow exception and fixture integration
- **Authorization:** Project Owner explicitly authorized the narrowly scoped exception to add one integration workflow directly to branch SDE.
- **Added:** `.github/workflows/sde-v3-fixture-integration.yml` on SDE. It checks out the SDE owner branch and TestAccount fixture branch separately, installs the pinned SDE package dependency, and calls the actual `validateRequest()` dispatcher for both synthetic fixtures.
- **Assertions:** the valid fixture must return no validation errors; the ineligible-evidence fixture must be rejected for the semantic reason that its SJI source status is `unverified`.
- **Workflow commits:** initial `a8da3c0deef0b9290f4881c20c5859a5860cde74`; cache setup correction `45998a49d677c4522b37696d5e1df1ef94f7030e`; trigger refinement `c320582e35a6e0faea092a244c2dd581f896769b`.
- **First run:** GitHub Actions run `48527565309` failed during setup-node because the SDE branch has no `SDE/package-lock.json` for the configured npm cache. The workflow was corrected to remove npm caching.
- **Status at initial documentation checkpoint:** workflow file was verified at SDE HEAD `c320582e35a6e0faea092a244c2dd581f896769b`; the corrected run had not yet appeared. This interim status was superseded by the successful runtime result recorded below.
- **Boundary:** only the authorized workflow file was added/updated on SDE. No SDE validator, schema, policy, evaluator, or canonical data was changed; no other owner branch was modified; no new branch was created.


### Runtime integration result — 2026-12-10
- **PASS:** GitHub Actions run `48527703959` completed successfully.
- The actual SDE v3 dispatcher `validateRequest()` ran against both fixtures from the TestAccount branch.
- Valid fixture: accepted with zero validation errors.
- Ineligible-evidence fixture: rejected for the expected semantic reason, `unverified` SJI source status.
- All checkout, Node setup, dependency installation, and assertion steps completed successfully.
- The earlier run `48527565309` failed only at setup-node due the nonexistent npm cache path; the cache configuration was removed before the successful run.
- SDE changes are limited to the single authorized workflow file. Compare from pre-task SDE HEAD `9f62654ccd8eb31aa5a5a2c0d0b6dff7a773b140` to final HEAD `c320582e35a6e0faea092a244c2dd581f896769b` reports exactly one added file: `.github/workflows/sde-v3-fixture-integration.yml`.


## SDE-AOM-V3-ADAPTER-READINESS-001 — 2026-12-10
- **Status:** DESIGN ASSESSMENT COMPLETE; adapter implementation NOT AUTHORIZED by this task.
- [x] Re-inspected the AOM structural validator and tests, projection spec, evidence normalization matrix, SDE v3 schema, actual semantic validator/evidence resolver, and AUDIT REC-SDE-002 status.
- [x] Assessed a pure deterministic projection boundary, external source-provider responsibilities, and separate AOM sidecar persistence.
- [x] Recorded P0 owner blockers (SJI source handoff, GKB status normalization, evidence resolution, sidecar security/persistence, primary-objective selection).
- [x] Added a 24-case proposed adapter acceptance matrix.
- **Conclusion:** Technically feasible as a conservative projection plus sidecar; not production-ready and not lossless. No adapter code, adapter tests, source integration, contract/evaluator changes, or runtime wiring were created.
- **Next gate:** obtain SJI/GKB/SDE owner decisions on evidence handoff and status normalization. Adapter implementation requires separate explicit authorization.
