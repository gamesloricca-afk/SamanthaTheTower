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

## 2026-12-10 — Decision Request v3 compatibility audit
- Added `decision-request-v3-compatibility-report.md` with field-by-field mapping, SJI/GKB evidence compatibility, unresolved gaps, safe projection rules, and next-step proposal.
- Confirmed partial rather than lossless compatibility with active Decision Request v3.
- No owner-branch, schema, policy, evaluator, adapter, test, or canonical-data changes.

## 2026-12-10 — AOM-to-v3 projection specification
- Added `aom-to-v3-projection-spec.md` defining conservative field projection and projection blockers.
- Added `evidence-normalization-matrix.md` for SJI facts, GKB claims, AOM refs, and SDE v3 evidence-use rules.
- Added synthetic v3 valid-shaped and ineligible-evidence request fixtures, plus a preserved AOM sidecar example.
- Added `synthetic-fixture-validation-notes.md` documenting source-level checks and explicitly recording that Ajv/Node runtime validation has not been run.
- No adapter, schema, evaluator, policy, result, canonical claim, or owner-branch change.


## SDE-AOM-V3-VALIDATOR-INTEGRATION-TEST-001 — 2026-12-10
- **Authorization:** Project Owner authorized bounded validator integration testing in TestAccount/SDE-staging.
- **Outcome:** BLOCKED — actual runtime execution could not be performed within the permitted repository boundaries and available environment.
- **Read-only source inspection:** SDE HEAD `9f62654ccd8eb31aa5a5a2c0d0b6dff7a773b140`; `validate-request.mjs` dispatches schemaVersion `3.0.0` to `validate-request-v3.mjs`; v3 validator imports Ajv 2020 and `evidence-manifest.mjs`. Eligible evidence statuses are `verified` or `supported`; known account facts require an eligible registered SJI source.
- **TestAccount HEAD inspected:** `f825858b7a1af93b24191c9b66bb8719fa787788`.
- **Local environment:** Node.js `v22.16.0`, npm `10.9.2`; `ajv/dist/2020.js` is not installed (`ERR_MODULE_NOT_FOUND`). A read-only `git clone --depth 1 --branch SDE` attempt failed because `github.com` could not be resolved (DNS/network unavailable).
- **Workflow boundary:** `.github/workflows/sde-tests.yml` is on SDE and triggers only on push/pull_request to SDE for `SDE/**` or that workflow file. It does not consume TestAccount fixtures. Latest inspected SDE run `48137816686` succeeded on the SDE HEAD above, but is not evidence that these fixtures were run.
- **Not performed:** No Ajv execution, no `validateRequest()` execution against either fixture, no cross-branch workflow dispatch, no changes to SDE/AUDIT/SJI/GKB/SOP/main, no workflow addition outside the staging folder, and no branch creation.
- **Disposition:** Keep fixture expectations as source-derived hypotheses only. Valid fixture is expected to be accepted; ineligible-evidence fixture is expected to be rejected semantically, but neither outcome is runtime-confirmed.


## 2026-12-10 — Authorized SDE workflow exception
- Added `.github/workflows/sde-v3-fixture-integration.yml` directly to branch SDE under explicit Project Owner authorization.
- Workflow checks out SDE validator code and TestAccount fixtures read-only, then asserts valid-fixture acceptance and semantic rejection of unverified SJI evidence.
- Corrected setup-node configuration after the first run failed because the branch has no package-lock file for npm caching.
- Refined push path filters to run when SDE source or this workflow changes.
- First run `48527565309` failed at setup-node; at this interim entry the corrected run had not yet appeared. The subsequent successful run is recorded below.
- Runtime fixture results were pending at this interim entry; superseded by the successful run recorded below.
- No validator/schema/policy/evaluator/canonical data changes, no other owner-branch edits, and no branch creation.


## 2026-12-10 — Runtime validator integration passed
- Corrected workflow run `48527703959` completed successfully.
- Valid v3 fixture passed through the actual SDE dispatcher with zero errors.
- Ineligible-evidence fixture was rejected for the expected semantic reason (`unverified` SJI evidence source).
- Confirmed all workflow steps completed, including SDE/TestAccount checkout and pinned dependency installation.
- Compared SDE branch changes: exactly one file added, the explicitly authorized integration workflow.


## 2026-12-10 — AOM-to-v3 adapter readiness assessment
- Added adapter-readiness-assessment.md with feasibility decision, proposed pure-adapter boundary, source-provider/sidecar separation, projection behavior, P0/P1 blockers, and a 24-case future acceptance matrix.
- Determined that a conservative projection adapter is feasible but not production-ready and cannot be lossless under the closed v3 schema.
- No implementation, tests, source integrations, SDE contracts, evaluator, policy, or runtime wiring changed.
