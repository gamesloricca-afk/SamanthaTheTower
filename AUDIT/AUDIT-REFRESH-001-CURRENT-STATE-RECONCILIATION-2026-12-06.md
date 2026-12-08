# AUDIT-REFRESH-001 — Current Repository State & Governance Reconciliation

**Recorded:** 2026-12-06 WIB (exact minute not captured)  
**Task ID:** AUDIT-REFRESH-001  
**Status:** COMPLETED — AUDIT DOCUMENTATION UPDATED / READ-ONLY CROSS-BRANCH INSPECTION  
**Write scope:** Branch `AUDIT` only. No other branch, source code, schema, fixture, workflow, player data, canonical GKB data, PR, merge, deployment, or runtime was changed.

## 1. Objective and method

Reconcile the central AUDIT tracking records with the repository state visible on 2026-12-06, prevent stale checkpoints from being treated as current, and identify the next evidence-based work.

Actions:
1. Refreshed the AUDIT branch ref and recent commit history.
2. Re-read `AUDIT/MasterPrompt.md` in full.
3. Re-fetched checkpoint, progress, changelog, decision log, recommendation backlog, and P5–P8 / MyTower audit reports.
4. Refreshed all official branch heads.
5. Compared TestAccount from its previously recorded baseline to its current HEAD.
6. Reviewed the current TestAccount staging summaries and available GitHub Actions run metadata.
7. Updated only the AUDIT report and central tracking documents.

## 2. Verified repository facts

### 2.1 AUDIT identity

- Repository: `gamesloricca-afk/SamanthaTheTower`
- Branch: `AUDIT`
- Pre-write HEAD: `a3ac1fc8dd3c5be656483d2196422235cbc24c02`
- MasterPrompt blob: `de1bce65266864127f454c1c0badcb497d985dc9`
- Recent AUDIT commits:
  - `a3ac1fc8dd3c5be656483d2196422235cbc24c02` — append SJI-to-SDE economic feasibility findings to P7.
  - `aae6251f695222cab44d4779803e50f8bd9edfe7` — MyTower data coverage/source reconciliation.
  - `314832c50cb92e4d386e99f25972937d4e281ff1` — P8 end-to-end acceptance plan.
  - `26801734771761b6d1404ea042e3648b5bb80fd2` — P7 SDE resource allocation decision audit.
  - `b8565a412be092670c5922fb4349f04efa58c25f` — P6 SJI reconstruction readiness audit.
  - `edddb44e36d77ea91f4504082008d72672cc6afc` — P5 universal account workflow audit.
- Comparison against the previously recorded baseline `a92dd8762d6aee55ebb8c1749de57963926e0d0d`: 225 commits ahead, 0 behind. This is a historical comparison baseline, not a claim that the baseline is the current parent of every branch.

### 2.2 Refreshed official branch heads

| Branch | HEAD |
|---|---|
| AUDIT | `a3ac1fc8dd3c5be656483d2196422235cbc24c02` |
| GKB | `71790b472e5865f2a81cb91318d3296202613d2b` |
| SDE | `db9b0c3824fab7d65005085da2f4637d7d262ddd` |
| SJI | `cc87bc078dc250b456cddef898664c8b34db5eb0` |
| SOP | `c6b9a2b6bb705f5ebccb7fe27a67feff28ccc4c3` |
| TestAccount | `9b1948721f349fbf32aefab5024b86edd84ce4f4` |
| main | `4dca3d58284c37ddebd7dd18ed6066112c54c152` |

GitHub branch metadata reported `protected=false` for all seven branches. This field alone does not establish whether repository rulesets or other enforcement exist; ruleset enforcement was not inspected in this task.

### 2.3 TestAccount delta since the prior recorded final REC-INT-001 baseline

Comparison:
- Base: `8b700a6d8d81bc5d3ad477015827c725269f8ce7`
- Head: `9b1948721f349fbf32aefab5024b86edd84ce4f4`
- Result: 319 commits ahead, 0 behind.

The comparison shows substantial additions beyond the older REC-INT-001 work, including:
- `MyTower.App/` domain documentation for Workshop, Enhancements/Labs, Vault, Relics, Bots, Cards, Modules, Data, Paths, Tools, Farm, Profile, Inventory, Help, Ultimate Weapons, TowerSDK and TowerHub references.
- SJI staging work for upload probing, Labs/Workshop adapters and report contracts.
- SDE staging work for a bounded ChatGPT-native manual acceptance exercise and a source-bound evaluator compatibility harness.
- A workflow change for the SJI Python parser.

These are repository artifacts and scoped staging work. Their presence does not by itself establish complete module integration or player-facing runtime.

## 3. Current workstream dispositions

### 3.1 P5 — Universal account understanding workflow

**Verified report state:** the P5 audit defines six input/mode combinations, account reconstruction before recommendations, mandatory Economy/Farming/Tournament reporting, Player-Declared Authority, and traceable resource decisions.

**Remaining:** all six combinations still require acceptance evidence. The report states that the revised client prompt specification was updated on `main`; this task refreshed the main branch HEAD but did not independently inspect every client prompt artifact. Do not treat the P5 specification as runtime acceptance.

**Disposition:** SPECIFICATION DOCUMENTED / END-TO-END ACCEPTANCE PENDING.

### 3.2 P6 — SJI account reconstruction

The older P6 assessment correctly records that SJI must preserve raw fields, unknowns, version, provenance, units, validation status, Player Declarations, and resource-rate evidence. The TestAccount branch has since advanced materially and the old P6 conclusion must not be read as a complete description of all current staging artifacts.

Current inspected staging evidence includes:
- `SJI-CHATGPT-UPLOAD-RUNTIME-001`: a synthetic JSON file-inspection probe in a ChatGPT Python session; report records 10/10 helper unit tests passing. Actual uploaded attachment handoff was not tested; TowerSDK execution remains blocked/unavailable in that probe.
- `SJI-LABS-WORKSHOP-ADAPTER-001`: a narrow SDK-output-to-report adapter; report records synthetic CI run `47388040015` successful. It consumes supplied SDK extraction output and does not parse raw player saves or prove SDK execution by ChatGPT.
- `SJI-LABS-WORKSHOP-REPORT-001`: report contract; report records CI run `47385734096` successful with 6/6 tests. It does not prove raw-save parsing or full SJI operation.
- The broader Python compatibility reader and Module Effects crosswalk remain partial according to the current TestAccount documentation; full Python/TowerSDK parity is explicitly NOT PROVEN.

**Disposition:** PARTIAL SYNTHETIC CAPABILITY EVIDENCE / FULL ACCOUNT RECONSTRUCTION AND LIVE ATTACHMENT HANDOFF NOT VERIFIED.

### 3.3 P7 — SDE decision readiness and economic feasibility

The P7 follow-up is materially more specific than the earlier SDE readiness notes. It identifies that contract-level feasibility is not the same as player affordability and that an evaluator accepting caller-supplied feasibility does not prove affordability.

Required economic handoff includes observed balance, reserved/committed balance, income rates and uncertainty, candidate costs, horizon, intermediate-upgrade income changes, and reproducible calculation traces. ECO-01..ECO-20 are proposed acceptance assertions; they are not test results.

Current TestAccount SDE staging contains:
- `SDE-CHATGPT-NATIVE-ACCEPTANCE-001`: a bounded manual synthetic ChatGPT interpretation marked PASS for a comparative-only outcome with no unsupported scalar winner. The report explicitly says no JavaScript evaluator, formal JSON Schema validator, or live SJI/GKB/REL handoff was executed.
- `SDE-CHATGPT-NATIVE-EVALUATOR-COMPATIBILITY-001`: source-bound harness prepared to compare ChatGPT's semantic projection against actual SDE JavaScript modules. Its README says execution is pending and no parity PASS is claimed.

**Disposition:** BOUNDED MANUAL SYNTHETIC INTERPRETATION PASS / ECONOMIC AFFORDABILITY AND JAVASCRIPT PARITY NOT VERIFIED / NOT READY FOR RESOURCE-ALLOCATION DECISIONS.

### 3.4 P8 — End-to-end acceptance

P8 defines six input/mode combinations, stage assertions, fixture requirements, economy tests, Farming/Tournament assertions, SDE checks, abstention tests, and a release gate.

The plan itself explicitly says all tests remain pending until executed and recorded.

**Disposition:** ACCEPTANCE PLAN DOCUMENTED / EXECUTION NOT ESTABLISHED.

### 3.5 MyTower data coverage

The MyTower audit records incomplete catalogues and unresolved source discrepancies. Important open risks include:
- Workshop and Enhancement level/cost coverage.
- Labs inventory mismatch (230 vs 217).
- Vault tree/node/version mismatch between SDK and Tower Hub.
- Relics aggregate conflict (71%, 79%, 92%).
- Incomplete Bots, Cards/Mastery, Modules/substats, Data routes, calculator schemas and Farm/Profile contracts.
- Greedy path optimization not proven globally optimal.

These are findings and source claims recorded in the MyTower audit, not independently re-extracted data in this task. No source conflict was resolved by choosing a winner.

**Disposition:** PARTIALLY DOCUMENTED / SOURCE-VERSION ALIGNMENT AND DATASET COMPLETENESS OPEN.

## 4. Consolidated project status

| Area | Current disposition |
|---|---|
| Governance / MasterPrompt | Current authority re-read; tracking records refreshed by this task |
| GKB | Existing branch HEAD refreshed; no new canonical-data audit performed here |
| SJI | Partial synthetic reader/adapter/report evidence; complete account reconstruction not proven |
| REL | Live ChatGPT handoff not demonstrated by the inspected evidence |
| SDE | Bounded manual comparative-only exercise passed; economic affordability and JS parity remain open |
| SOP | Branch HEAD refreshed; no SOP implementation audit performed here |
| MyTower | Broad documentation added; multiple catalogues and source conflicts remain open |
| P8 end-to-end | Plan exists; full execution and acceptance pending |
| Samantha overall | **NOT OPERATIONAL** |

## 5. Source classification

### Verified facts
- Branch refs and SHAs listed in this report were returned by GitHub during this task.
- The cited file blobs were fetched from the named branch.
- TestAccount comparison returned 319 commits ahead / 0 behind and the listed changed paths.
- The current staging READMEs explicitly state the boundaries and validation claims summarized above.

### Source claims
- CI outcomes and ChatGPT-session probe results are reported by the relevant TestAccount staging documents. They were not re-executed in this audit task.
- MyTower catalogue totals and discrepancies are reproduced from the MyTower audit report and were not independently re-scraped here.

### Inferences
- The 319-commit TestAccount delta means the older checkpoint and P6/P7 summaries are incomplete as a description of current staging activity; the newer staging evidence must be reflected without overstating operational readiness.
- A manual ChatGPT-native comparative-only PASS is useful evidence for that narrow scenario, but it does not establish evaluator parity or full Samantha integration.

### Unknown / not verified
- Actual uploaded player attachment handoff in the current session.
- TowerSDK execution against an actual player save in ChatGPT.
- Full SJI semantic validation and domain reconstruction.
- Live GKB/REL/SJI-to-SDE handoff.
- Execution of the SDE source-bound compatibility harness.
- Full P8 six-combination acceptance.
- Repository ruleset enforcement beyond the branch metadata `protected` field.
- Whether all P5 client prompt changes on `main` match every current AUDIT requirement.

### Conflicts retained
- Labs inventory 230 vs 217.
- Vault SDK 0.14.1 vs Tower Hub v29 structure.
- Relics aggregate 71% vs 79% vs 92%.
- Any unresolved source/version discrepancy must remain explicit until item-level evidence resolves it.

## 6. Work performed and validation

- Read-only cross-branch inspection completed.
- No Node.js, AJV, Python project test, CI workflow, SDK parser, or live account parser was executed as part of this task.
- No player JSON was opened or modified.
- No non-AUDIT branch was written.
- This report and the five central tracking documents are the only intended write scope.

## 7. Next work — ordered

1. **UAP golden-output validation (UO-11):** synthetic fixtures first; compare raw/display values, label status, provenance, units, zero/missing/empty/unknown/unsupported/conflicted states, coverage and derived calculations against the output contract.
2. **SJI acceptance delta:** reconcile current TestAccount reader, upload-probe, Labs/Workshop adapter, report, and Module Effects crosswalk; separate tests that passed from actual attachment and semantic acceptance still missing.
3. **SDE evaluator compatibility:** execute the source-bound harness in an authorized supported runtime if available; otherwise record the runtime blocker. Do not infer parity from the manual ChatGPT acceptance.
4. **Economic packet and ECO tests:** define and validate balance, reservations, income rates/ranges, horizon, candidate costs, intermediate-upgrade effects, and calculation trace.
5. **P8 end-to-end matrix:** run all six combinations with synthetic/non-sensitive fixtures and retain exact evidence.
6. **MyTower Phase A:** standardize provenance/version metadata and create an item-level discrepancy register before expanding catalog extraction.
7. **Governance hardening review:** inspect repository rulesets and actual permissions separately; do not change settings without a dedicated approval.

## 8. Closeout

**AUDIT-REFRESH-001 is complete for the bounded AUDIT documentation refresh.** It does not close P5, P6, P7, P8, MyTower data work, or Samantha operational acceptance.

No non-AUDIT branch was changed. No tests were executed in this task. Samantha remains **NOT OPERATIONAL**.


---

## 9. AUDIT update — CF/CPH evidence-gated decision regression

- Update date: 2026-12-08
- Scope: documentation-only update on AUDIT; existing files reused, no new files created.
- Related documents updated:
  - `AUDIT/P7-SDE-RESOURCE-ALLOCATION-DECISION-READINESS-AUDIT-2026-12-06.md`: added Section 14, recording the CF/CPH failure mode, independent SDE economic verification requirement, distinction between farm-time equivalent and economic payback, cross-module ownership, and required acceptance delta.
  - `AUDIT/P8-END-TO-END-ACCOUNT-ANALYSIS-ACCEPTANCE-PLAN-2026-12-06.md`: added Section 11, defining `CF-ECON-REGRESSION-001`, synthetic fixture requirements, CPH calculations, CF alternatives, economic distinctions, ownership, and 16 regression assertions.
- This tracking entry: records the documentation update and its validation boundary.

### 9.1 Principal audit requirements

1. Preserve the evidence-first sequence: Observe → Validate → Reconstruct → Calculate → Evaluate → Compare → Recommend.
2. Reconstruct CF Lab contribution from total minus base, but do not equate the derived contribution to a Lab level without a verified version-applicable mapping.
3. Calculate farming CPH from valid non-Tournament BattleHistory runs; report per-run values, median, mean, variation, sample quality, and exclusions.
4. Require SDE to independently verify spendable balance, reserved resources, candidate cost, income evidence, time-to-afford, horizon, units, and calculation trace. A caller-provided PASS or empty constraint set is not economic proof.
5. Keep Coin affordability, farm-time equivalent, economic payback, Coin opportunity cost, and Lab-slot opportunity cost separate.
6. Require REL-backed conditional mechanical analysis; do not assert Mythic survival improvement without adequate evidence.
7. Permit partial analysis, but block unsupported priority recommendations and return INDETERMINATE when material inputs are unresolved.

### 9.2 Updated status

| Item | Status |
|---|---|
| P7 CF/CPH follow-up finding documented | COMPLETE — documentation only |
| P8 CF regression specification documented | COMPLETE — test plan only |
| Existing AUDIT files reused | VERIFIED |
| New repository files created | NONE |
| SJI/GKB/SDE/SOP/REL implementation changed | NO |
| Regression tests executed | NO |
| End-to-end acceptance executed | NO |
| SDE economic readiness | NOT READY |
| Samantha operational status | NOT OPERATIONAL (no change established by this documentation update) |

### 9.3 Validation boundary

The two document updates were committed to the AUDIT branch. This update did not execute Node.js, Python, schema validation, CI, account parsing, TowerSDK, or any regression assertion. No assertion in `CF-ECON-REGRESSION-001` is marked PASS. No non-AUDIT branch was changed.

The CF/CPH work is therefore recorded as a P0 cross-module requirement and a proposed regression case, not as implementation or operational acceptance.


## 10. Implementation status overlay — 2026-12-09

The previously recorded **NOT OPERATIONAL** disposition remains in force. Owner-branch code and documentation were improved, but no player-facing runtime or end-to-end integration has been demonstrated.

| Branch | Current head | Work recorded | Test / validation |
|---|---|---|---|
| SJI | `8b69271d218878b97260b34112bc8931d3525ffa` | Account evidence, CF duration reconciliation, provenance-backed farming CPH utilities | 7/7 synthetic tests PASS on code commit `0013a0b3ec7e1429529ad423c9ad9b5a7fe34fca` |
| SDE | `6820fcc594a6277cc23a5eadf615f0843ee99317` | Independent coin affordability, distinct measured CPH provenance, separate recovery metrics | 56/56 standalone tests PASS |
| GKB | `99df354be90ead49801720d9e22983255cb6ca59` | CF Lab source comparison, typed CF prerequisite relationship, farming-economy/REL evidence contract | GKB PR Regression, Origin/SDK Compatibility, and GRE Structural Metadata Inventory SUCCESS |
| SOP | `2c793b68cf2b148a7d2ef29af7bcf5208f8b9cbb` | Operational account-economy and CF decision addendum in existing v1.8 document | Documentation review only |

### Verified limits

- The first ten exposed Tower Hub rows for CF Duration and Range were compared with pinned TheTowerSDK 0.14.1 catalog rows. Differences are preserved as source divergence, not resolved live-game values.
- The SJI CPH utility accepts normalized, provenance-backed BattleHistory rows; exact raw SDK/save field mapping is still open.
- REL remains a logical capability, not a separate branch.
- No new branch was created. `main` was not changed by this work. No TestAccount implementation or player-data fixture was changed by this work.
- No live player attachment, full account report, end-to-end Samantha runtime, or production readiness test was executed.

**Disposition:** Module-level improvements PARTIALLY VERIFIED; integrated account-analysis acceptance OPEN; Samantha remains **NOT OPERATIONAL**.


## 11. 2026-12-09 — TowerSDK adapter and CF same-snapshot regression

| Component | Implementation result | Validation | Current blocker |
|---|---|---|---|
| SJI | Pinned official-export parsed-root adapter; exact BattleHistory aliases; live list size guard; raw snapshot preservation; SDE accountContext projection | 10/10 synthetic tests PASS | No live export; reservedCoins absent in SDK field catalog |
| SDE | Four-way CF Duration/Range/DR/Save regression; ineligible GKB cost rejected; no recommendation under unresolved feasibility/effects | 59/59 synthetic tests PASS | Current CF costs remain unverified; direct affordability blocked without reservations |
| GKB | Existing CF claims retain Tower Hub/SDK source divergence and unverified status | Status inspected on current branch | No resolved applicable game version or independently validated costs |
| SOP | v1.8 source eligibility and BattleHistory gates appended | Document change verified | Runtime enforcement not demonstrated |
| REL | Remains a logical capability with limited evidence-backed edge | No complete graph acceptance | Survival/dependency graph incomplete |

The pinned SDK reports its own CPH as the mean of the three best runs. SJI deliberately uses median CPH over all eligible classified farming runs as the sustained baseline and treats the SDK's top-three mean as a separate peak comparator.

Disposition: SJI/SDE synthetic acceptance PASS; integrated runtime remains OPEN; Samantha remains NOT OPERATIONAL.


## 12. 2026-12-09 — Numeric SJI-to-SDE CF regression rerun

| Component | Latest verification | Finding |
|---|---|---|
| SJI | 12/12 PASS; run 48124661902; head `ce10fa1969cf986f28e01fa101cc504e7c7e2fb2` | Explicit snapshot identity, SDK wrapper coercion, conservative Tournament classification, raw alias trace |
| SDE | 59/59 PASS; run 48124427955; head `7bff03b6ea2abde3be244d2200fecb8ca736632c` | Same-snapshot synthetic Duration/Range/DR/Save comparison with independent balance-minus-reservations affordability |
| GKB | Three workflows SUCCESS; head `57a701bf033b2415392667cbcad79c7e48f5ffd1` | Existing CF claim values remain source-divergent and EXTERNAL-UNVERIFIED |
| SOP | v1.8 gates present | Documentary control only; runtime enforcement still unproven |
| REL | Partial logical capability | No complete account-specific survival/dependency graph |

Synthetic account: 900M coins, 100M synthetic reservation, 800M spendable. Synthetic candidate costs deliberately straddle the balance. SDE independently returns Duration INFEASIBLE, Range FEASIBLE on affordability, DR INFEASIBLE, Save/Defer FEASIBLE. The overall result is comparative_only with no winner because survival effects remain UNKNOWN.

The reservation and costs are synthetic test data, not player facts or approved game-economy claims. The adapter's real projection continues to leave reservedCoins missing. The SJI-to-SDE module integration test passes, but full account acceptance remains OPEN and Samantha remains **NOT OPERATIONAL**.


### GKB branch-head note at audit closure

After the three GKB validation workflows passed on code commit `57a701bf033b2415392667cbcad79c7e48f5ffd1`, GKB advanced through two documentation-only commits: `cc58fe0b48da2ec5e0ce499de3a47a4be7b05fa4` (Tournament reward review changelog) and current HEAD `d0a7e3b9bdf1d5987508ac4fc81153320f434a98` (source review progress for claims 0681–0730). Neither commit changes the CF claims or adapter code. GKB subsequently advanced again to `a104b86c2568eb31917de1e1107fade19bab7f19` with a single CSV evidence-review ledger update (currency/Event claims 0861–0920); no CF claim or adapter code changed. The last checked workflows on prior documentation-only HEAD `d0a7e3b` had Origin/SDK Compatibility and GRE Structural Metadata Inventory SUCCESS and PR Regression cancelled. The three-workflow SUCCESS set remains on validated code head `57a701b`. GKB has since advanced to `5f20bef08de8cff7156eebfdfc73c62e98827ad8` through a single CSV-only Cash Bonus source-review ledger update; CF claims and adapter code are unchanged.


## 13. 2026-12-09 — TowerSDK duration-reader parity

SJI adapter duration normalization has been aligned to pinned TowerSDK 0.14.1 `src/save/battle/duration.ts`, including milliseconds, TimeSpan ticks, and BigInt ticks. SJI CI run `48129323010` passed **13/13** on `c17187c7b42dc58b8b2a4ff4653cfac1cdb6a621`.

This is synthetic adapter validation, not a live player import. The SDE was rerun (attempt 2) after the SJI update and passed **59/59** (run `48124427955`). Its job log explicitly records checkout of SJI HEAD `c17187c7b42dc58b8b2a4ff4653cfac1cdb6a621`; the cross-branch SJI → SDE regression passed.


## 14. 2026-12-09 — Ten-run Lab purchase guidance implementation

- SJI calculateFarmingEconomy now exposes historical.recent10: arithmetic mean CPH over up to ten newest eligible farming runs, with run IDs and sample count. Existing all-run median/mean statistics remain available for other analyses.
- SJI buildDecisionAccountContext now emits coins_per_hour_10_run for SDE.
- SDE evaluateLabPurchaseOptions compares GKB direct Coin Lab costs with this SJI CPH. A purchase ratio ≥10 produces a suggestion for the lowest-ratio other priced Lab; if no alternative exists, it suggests deferring. Missing CPH/cost does not block unrelated analysis.
- SDE result contract now allows the optional labPurchaseAssessment field.
- SDE request validation permits a registered GKB cost with unverified status to be used provisionally for hypothesis comparison; the original status remains visible and is not promoted to verified.
- This rule is distinct from wallet affordability, reservations, and investment payback. No reservation data is required for the 10-run price/CPH heuristic.

Validation evidence: SJI run 48132082594 **14/14 PASS**. SDE latest run must be confirmed against head 70f1cbeb098ca773d7e08bca295442f7e9c73e99. Live export and full Samantha runtime remain unverified.


### 14.1 Final validation result — 2026-12-09

SJI run 48132082594 passed **14/14** on HEAD 5a7e4323ad72b9824a5c505ec5a42cd71e346e7a. SDE run 48133243973 passed **62/62** on HEAD c5f8686c05602ab1df5dfd20847b4fc8085cef0a. The SDE cross-branch test confirms the SJI ten-run CPH fact reaches the Lab purchase assessment and that the ≥10× threshold selects a lower-ratio priced alternative. An unverified GKB price remains provisional and does not pass wallet affordability. This is synthetic CI validation, not live account acceptance.


### 14.2 BattleHistory recency and latest-head CI

The pinned TowerSDK BattleHistory reader exposes the live list but does not document its ordering. The SJI purchase CPH window now sorts by actual per-run battleDate when complete; it does not use import time as a substitute. Without complete run dates, the output marks ordering as source_order_unverified.

Latest validation: SJI HEAD 320675bd8e167c38f10211a5ebaf5013e7cb7146 — run 48134058668 **14/14 PASS**. SDE HEAD 819ae48c55554b23c907ba6f7fd0fb28bb244f39 — rerun 48133792482 **62/62 PASS**; log confirms exact SJI HEAD checkout 320675bd8e167c38f10211a5ebaf5013e7cb7146. Synthetic module acceptance only; live account and full runtime remain open.


### 14.3 Objective-driven Lab decision and GKB handoff boundary

SDE now uses the request objective to recognize a Lab-purchase task and compares the GKB-sourced direct Coin prices supplied in its alternatives against SJI ten-run CPH. Latest SDE HEAD cd954587cef9f20461df8aa7d09ddb27b64aa4f3 passed **62/62** in run 48134713574; job log confirms SJI checkout 320675bd8e167c38f10211a5ebaf5013e7cb7146.

The standalone SDE does not fetch the GKB branch itself. The Samantha request builder/runtime must still retrieve applicable GKB Lab records and pass their cost/provenance/status into SDE. This direct runtime handoff is not yet demonstrated. Samantha remains NOT OPERATIONAL.
