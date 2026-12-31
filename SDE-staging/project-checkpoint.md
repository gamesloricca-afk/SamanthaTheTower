# SDE Staging — Project Checkpoint

**Checkpoint date:** 2026-12-31  
**Branch:** TestAccount  
**Folder:** SDE-staging

## Current checkpoint
The SDE audit and general decision-cycle specification are complete. The staging folder contains prior dependency-package and Action & Objective Model prototypes, plus the newly authorized Chain Lightning pilot.

## Current boundary
The Action & Objective Model remains a structural staging model. It does not authenticate evidence, verify SJI/GKB references against their canonical schemas, calculate feasibility, estimate strategic effects, project resources, rank alternatives, or make recommendations.

## Governance
No new branch. No owner-branch promotion authorized. The Chain Lightning pilot is isolated under TestAccount/SDE-staging and uses synthetic fixtures only.

## 2026-12-10 — Compatibility audit checkpoint
- AOM to active Decision Request v3: PARTIAL_COMPATIBILITY; not lossless.
- SJI facts can populate accountContext with evidence-source references, but top-level evidence.sources assembly still needs a verified adapter path.
- GKB claims retain richer claim/provenance/version/conflict context than v3's compact evidence manifest; mapping needs explicit conservative rules.
- Several AOM fields have no typed v3 destination. Preserve them upstream or propose a separately versioned contract only after owner review.
- No owner branch was changed. Next projection specification requires separate authorization.

## 2026-12-10 — Projection design checkpoint
- AOM-to-v3 projection rules and evidence normalization matrix drafted in the SDE task folder.
- Synthetic request fixtures were checked against actual v3 schema/validator source rules by inspection, not executed.
- The negative fixture is designed to pass schema shape but fail semantic evidence eligibility due to unverified SJI source status.
- No new runtime behavior, evaluator change, or owner-branch modification.

## 2026-12-10 — Validator integration checkpoint
- Authorized integration test investigated; status BLOCKED_BY_EXECUTION_ENVIRONMENT.
- Active SDE validator source inspected read-only; actual fixture execution not achieved.
- No owner branch, workflow, or branch structure changed. See task-level checkpoint for exact SHAs and environment details.

## 2026-12-10 — SDE workflow exception checkpoint
- Workflow `.github/workflows/sde-v3-fixture-integration.yml` added to SDE under explicit, narrow Project Owner authorization.
- It tests both TestAccount fixtures through the actual SDE v3 dispatcher; intended assertions are explicit in the workflow.
- First run `48527565309` failed at dependency setup due a nonexistent npm lockfile cache path; corrected workflow removes caching.
- Corrected workflow is verified at SDE HEAD `c320582e35a6e0faea092a244c2dd581f896769b`. No runtime result yet.
- The workflow-only exception does not authorize source, schema, policy, evaluator, or canonical-data changes.

## 2026-12-10 — Runtime result
- **PASS:** GitHub Actions run `48527703959`.
- Valid fixture: accepted (zero errors).
- Negative fixture: rejected semantically due to unverified SJI evidence.
- SDE branch delta from the inspected pre-task head is limited to the authorized workflow file.
- No SDE source/contract or other owner-branch files changed.

## 2026-12-10 — AOM-to-v3 adapter readiness checkpoint
- Assessment: SDE-STRATEGIC-INVESTMENT-DECISION-CYCLE-001/adapter-readiness-assessment.md.
- Conservative adapter feasible; lossless mapping is not. Production readiness blocked by upstream evidence contracts, status normalization, sidecar persistence/security and objective-selection decisions.
- A 24-case acceptance matrix is specified but not executed.
- No code or owner-branch contracts changed; implementation requires separate authorization.

## 2026-12-31 — Chain Lightning pilot checkpoint
- Created `SDE-CHAIN-LIGHTNING-PILOT-001` under the existing SDE staging root.
- Added a fail-closed SJI/GKB-to-Decision-Request-v3 projection adapter and synthetic fixtures for affordable and unaffordable cases.
- Added adapter unit tests and a workflow to invoke the actual SDE evaluator from a separate checkout of branch SDE.
- Current SDE policy is expected to return `comparative_only` when SAVE and DEFER remain feasible; no scalar ranking is introduced.
- **Pending:** GitHub Actions run `52885115664` was queued at checkpoint time. Do not record a runtime pass until its final conclusion and job steps are inspected.
- **Live-data gate remains blocked:** current SDK/game-version compatibility and canonical GKB positional UW unlock-cost evidence are unresolved.


## 2026-12-31 — Chain Lightning synthetic integration result
- **PASS:** GitHub Actions run `52885294017` against exact TestAccount commit `dcab7a494bf975edf5922687f38681efb55725b4`.
- Adapter tests: 9/9 passed. Canonical SDE v3 integration scenarios: 2/2 passed.
- Affordable synthetic case: BUY_NOW feasible; result `comparative_only`; no recommendation.
- Unaffordable synthetic case: BUY_NOW infeasible; result `comparative_only`; no recommendation.
- Native reasoning NR-01–NR-08 passed in one manual pass.
- Live-game evidence gates remain open; see `SDE-CHAIN-LIGHTNING-PILOT-001/project-checkpoint.md`.


## 2026-12-31 — Actual TowerSDK/SJI bridge checkpoint
- **PASS:** GitHub Actions run `52885638568` tested exact TestAccount commit `0cb78db3b1579a269a248204f92522cc2a7af876`.
- Actual TowerSDK 0.14.1 parsed the synthetic save; the existing SJI bridge returned the UW domain as `read`.
- The adapter and canonical SDE v3 completed the synthetic affordable/unaffordable scenarios successfully.
- This does not close the live SDK/game-version compatibility or GKB evidence gates.


## 2026-12-31 — Latest full Chain Lightning CI
- **PASS:** GitHub Actions run `52885760558` on TestAccount commit `8d9fd1a10bc053705d5c089926974a897a25ceac`.
- All steps passed, including 9 adapter tests, actual TowerSDK 0.14.1/SJI bridge execution, and 2 canonical SDE v3 scenarios.
- Live game-version compatibility and canonical GKB cost evidence remain unresolved.


## 2026-12-31 — SJI account-evidence mapper integration
- **PASS:** GitHub Actions run `52886030187` against TestAccount commit `8b722fb757bc02f424830f76d68c4b18edbdc989`.
- The run executed TowerSDK 0.14.1, the current 17-reader SJI bridge, canonical SJI `extractMappedFacts()`, the staging adapter, and canonical SDE v3.
- The Power Stones mapping used a synthetic GKB field-map evidence record. A canonical live-game field mapping remains unresolved.
