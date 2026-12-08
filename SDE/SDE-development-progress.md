# SDE Development Progress & Audit

**Repository:** `gamesloricca-afk/SamanthaTheTower`  
**Branch:** `SDE`  
**Path:** `SDE/SDE-development-progress.md`  
**Audit snapshot:** 9 December 2026  
**Document status:** Development and integration assessment; not an implementation sign-off.

---

## 1. Executive assessment

SDE has a substantial standalone decision-evaluation core. Its contracts, request validation, evidence/provenance checks, feasibility assessment, multi-criteria evaluation, economic-recovery calculations, and sensitivity analysis are present in the owner branch. The documented standalone test status is 59/59 passing, and the branch documentation reports a synthetic cross-branch integration check.

That does **not** establish that Samantha is operational end to end.

The central remaining gap is the connection between upstream evidence and the SDE evaluator: the runtime must assemble a decision request from current account facts, GKB knowledge/cost evidence, SJI economic measurements, and REL context, then preserve provenance and uncertainty through to the user-facing recommendation. The TestAccount staging work contains a relevant orchestration design, but the available evidence does not establish a live, real-account execution path.

### Current status

| Area | Assessment | Meaning |
|---|---|---|
| SDE contracts and standalone evaluator | Implemented candidate | Core modules and versioned contracts exist |
| Standalone tests | Documented PASS (59/59) | Reported by owner-branch documentation; not rerun as part of this document update |
| Synthetic cross-branch check | Documented PASS | A synthetic integration trace is documented |
| ChatGPT-native manual acceptance | PASS, limited scope | Demonstrates interpretation of a synthetic request/result |
| Evaluator compatibility harness | NOT VERIFIED | Harness exists; successful execution against exact owner-branch code is not established |
| Live GKB/SJI request assembly | NOT PROVEN | No verified real-account end-to-end request path |
| Player-facing end-to-end acceptance | NOT ACCEPTED | No complete acceptance evidence |
| Samantha operational readiness | NOT OPERATIONAL / NOT ACCEPTED | Do not describe Samantha as fully integrated or production-ready |

**Auditor conclusion:** retain and extend the existing SDE core. Prioritize integration and evidence-flow closure rather than rebuilding decision infrastructure or introducing another parallel context builder.

---

## 2. SDE architecture and responsibility boundary

SDE is a decision evaluator, not the owner of every upstream data acquisition task.

Its intended boundary is:

1. Receive a structured Decision Request.
2. Validate contract shape, versions, provenance, ownership, and evidence references.
3. Assess hard feasibility constraints.
4. Evaluate feasible alternatives against the declared decision criteria.
5. Assess economic recovery and sensitivity where sufficient evidence exists.
6. Return a structured Decision Result with a recommendation, comparative-only result, abstention, or invalid-input outcome as appropriate.

SDE does not, by itself:

- parse a raw player save or Battle History export;
- query GKB or decide which knowledge sources should be retrieved;
- traverse REL relationships;
- calculate all upstream account facts;
- assemble the complete Samantha runtime context;
- render the final conversational response;
- prove that a recommendation was executed or accepted by the player.

Those responsibilities must be connected through the existing orchestration and adapter work. Do not duplicate them inside SDE.

### Main owner-branch implementation surface

The SDE branch contains the following principal components:

| Component | Responsibility |
|---|---|
| `SDE/README.md` | Current module overview, contracts, capabilities, and test status |
| `SDE/STRATEGIC_DECISION_FRAMEWORK.md` | Decision principles and evaluation framework |
| `SDE/contracts/decision-request.v3.schema.json` | Current v3 request contract |
| `SDE/contracts/decision-request.v2.schema.json` | Previous request contract retained for compatibility/history |
| `SDE/contracts/decision-result.v2.schema.json` | Current documented result contract |
| `SDE/policies/evaluation-policy.v2.json` | Evaluation policy |
| `SDE/src/validation/validate-request-v3.mjs` | Request validation |
| `SDE/src/validation/evidence-manifest.mjs` | Evidence-manifest handling |
| `SDE/src/feasibility/check-feasibility.mjs` | Hard feasibility and affordability checks |
| `SDE/src/evaluation/evaluate-decision-v3.mjs` | Main decision evaluation and economic assessment |
| `SDE/src/sensitivity/analyze-sensitivity.mjs` | Sensitivity analysis |
| `SDE/tests/` | Contract, unit, provenance, and regression tests |

The active request/result versions and compatibility expectations must continue to be taken from the actual schemas and README. Do not silently introduce a new contract version as part of integration work.

---

## 3. Decision model

The documented framework uses nine decision criteria:

1. Account Fit
2. Objective Fit
3. Existing Synergy
4. Resource Cost
5. Opportunity Cost
6. Immediate Value
7. Long-Term Value
8. Reliability
9. Flexibility

The framework intentionally avoids arbitrary numeric weights, forced normalization, and a single scalar score that hides trade-offs.

The evaluator's outcomes distinguish between:

- **Recommendation:** only when the evaluator's conditions for a defensible single choice are met;
- **Comparative-only:** when multiple alternatives remain feasible and the evidence does not justify collapsing them into one winner;
- **Abstained:** when the evaluator cannot responsibly recommend;
- **Invalid input:** when the request fails required validation.

This is an important design boundary. Integration must not convert a comparative-only or abstained result into a confident recommendation merely to make the interface appear decisive.

---

## 4. Existing economic and Lab-purchase logic

### 4.1 Direct coin affordability

The feasibility layer evaluates coin affordability using eligible evidence for:

- observed coin balance from SJI;
- reserved coins, when supported by eligible reservation evidence;
- direct purchase cost from GKB;
- compatible units and non-negative values.

The basic relationship is:

`SpendableCoins = ObservedCoins - ReservedCoins`

If reserved coins are unknown or unavailable, the evaluator must not silently treat the value as zero. Affordability should remain indeterminate where the missing reservation value is material.

### 4.2 Economic recovery

The economic-recovery calculation in the v3 evaluator includes:

- farming-time equivalent: `LabCost / BaselineCPH`;
- economic payback: `LabCost / (ExpectedCPH - BaselineCPH)`, when the expected CPH increase is positive.

These are different measures and must not be conflated. Farming-time equivalent expresses the amount of farming time represented by the purchase cost at the baseline earning rate. Economic payback estimates the time required for an incremental earning rate to recover the cost.

The calculations depend on eligible evidence. Missing, ineligible, or incompatible evidence must not be turned into a false precision.

### 4.3 Ten-run CPH and alternative Lab suggestions

The current Lab-purchase option logic consumes the SJI `coins_per_hour_10_run` value and compares supplied Lab costs against a default threshold of 10. It can return statuses such as:

- `unavailable`;
- `within_threshold`;
- `alternative_suggested`.

The intended operational rule is straightforward: use the recent ten-run CPH as the economic reference, compare it with the direct coin price of the Lab, and when the Lab price is approximately ten times CPH or higher, surface another lower-cost Lab option for consideration.

This is a **cost-screening heuristic**, not proof that the cheaper Lab is strategically superior. Strategic preference must still be evaluated in the wider decision context.

### 4.4 Critical evidence-eligibility gap

The Lab-purchase suggestion path must be checked for a critical consistency issue: the general request-validation path can preserve unresolved evidence for downstream handling, and the feasibility layer performs its own eligibility checks; however, the Lab alternative-selection function has been identified as consuming supplied cost/CPH numbers without independently enforcing GKB price-evidence eligibility.

**Required correction:** an unresolved or ineligible GKB price may remain visible as an informational fact, but it must not drive an actionable purchase recommendation or alternative selection. The function must either consume a verified eligible-cost projection or explicitly gate actionability on the relevant evidence eligibility result.

This is a priority defect because a plausible-looking numeric price is not equivalent to a verified price.

### 4.5 Naming and unit semantics

The field/name `purchaseRatio` is misleading if it represents:

`Coins / (Coins per hour) = hours`

That result is a duration, not a dimensionless ratio. Rename or document the value as a farming-time equivalent (or equivalent-hours measure) and ensure downstream UI labels use hours. Do not change the underlying unit silently.

---

## 5. SJI evidence dependency: ten-run CPH

SJI's adapter work maps official TheTowerSDK BattleHistory information into Samantha's run model. The reviewed mapping includes fields such as:

- `coinsEarned` / `coinsEarnedThisRound`;
- `realTime` / `realTimeThisRound` / `gameplayTimeThisRound`;
- tournament classification;
- tier;
- battle date;
- coin balance.

Tournament runs are excluded from ordinary farming calculations, and unknown run types should not automatically be treated as farming runs. Source snapshots and run trace information are retained.

For each eligible run:

`CPH_i = CoinsEarned_i / RealTimeSeconds_i * 3600`

The ten-run metric is the average of the eligible per-run CPH values across the selected ten runs. It is not a claim that every run has identical duration.

### Ordering and sample-quality concern

The SJI path can fall back to source-array order when usable timestamps are unavailable. In that case, the selected records may be the last ten in source order, but they are not proven to be the ten most recent chronologically.

Required behavior:

- preserve the number of eligible runs actually used;
- preserve whether chronological ordering was verified or only source order was available;
- expose the quality/qualification of the metric to SDE;
- do not claim a verified “latest ten” when timestamps do not support that claim;
- avoid excessive validation that blocks a useful decision when the evidence is otherwise adequate—qualify the result rather than invent certainty.

SDE currently consumes the numeric `coins_per_hour_10_run` value but does not, by itself, establish all of this upstream sample-count and chronology quality. The adapter contract must carry those semantics.

---

## 6. TestAccount: existing work to reuse

The TestAccount branch already contains related staging work. These artifacts should be treated as the integration starting point, not as a reason to create a duplicate subsystem.

### 6.1 `runtime-context-staging/REC-INT-001/`

This is the most relevant orchestration reference. It describes ChatGPT-native context orchestration and contracts for:

- SJI UAP Slice;
- GKB Retrieval Result;
- REL Traversal Result;
- Unified Context Bundle;
- SDE Decision Request Adapter;
- SDE Decision Result.

The documented logical sequence includes:

`routeRequest()` → `getAccountSlice()` → `retrieveKnowledge()` → `traverseRelationships()` → `assembleContext()` → `buildSdeRequest()` → `evaluateDecision()` → `renderRecommendation()`

This is the correct integration seam to develop and verify. It is staging architecture and synthetic evidence, not proof of a live production runtime.

### 6.2 `SDE-staging/SDE-CHATGPT-NATIVE-ACCEPTANCE-001/`

This is a bounded manual acceptance exercise using a synthetic v3 request. It demonstrates that the ChatGPT-native flow can interpret the request and preserve a comparative-only outcome when two alternatives remain feasible.

Its limits must remain explicit: it does not execute the JavaScript evaluator, formally validate the JSON Schema, or invoke live SJI/GKB/REL modules.

### 6.3 `SDE-staging/SDE-CHATGPT-NATIVE-EVALUATOR-COMPATIBILITY-001/`

This harness is intended to import the exact owner-branch validator/evaluator and compare its semantic output with the ChatGPT-native projection. It also targets source-blob identity and negative provenance/version cases.

The harness being present is not a PASS. Successful execution against the exact owner-branch code has not been verified in the available evidence. Keep its status as **NOT VERIFIED** until a reproducible run produces evidence.

### 6.4 Staging documentation hygiene

The parent `SDE-staging` progress/README material has been observed to lag or differ from some child staging artifacts. Reconcile status labels and links so that the parent does not imply a test or integration is complete when the child artifact only defines a plan or harness.

---

## 7. Tower Hub, MyTower, and TheTowerSDK reference boundary

The external resources are useful as domain references and evidence sources, but they must not be represented as Samantha-owned implementations.

| Reference | Useful contribution | Boundary |
|---|---|---|
| [Tower Hub](https://www.tower-hub.com/) | Community game reference, terminology, progression and build context | External knowledge; verify freshness and applicability before treating values as authoritative |
| [MyTower](https://mytower.app/) | Farming tracker, Lab planners, upgrade paths, calculators and simulations | External tools/heuristics; not SDE's decision engine |
| [TheTowerSDK](https://github.com/TmRxJD/TheTowerSDK) | Official-export data model and BattleHistory structure used by adapters | Source-format reference; adapter must preserve provenance and avoid unsupported assumptions |

Relevant MyTower documentation reviewed in TestAccount includes:

- **Farm.md:** cross-run farming tracker, imported saves/manual Battle Reports, run lists, tier/type filters, archived runs, live-run pinning, coins/cells and community-reported metrics;
- **Paths.md:** Lab Damage Path, Lab EHP Path, Stone EHP Path, and ILM+ Path, including stepwise costs and progression metrics;
- **Tools.md:** Lab Planner, Gem Calculator, Advanced Enemy Stats, Perk Monte Carlo, Ultimate Weapon timing/simulator and coverage calculators;
- **Labs.md**, **LabBacklog-Crosswalk-2026-12-07.md**, and **Priority-Roadmap.md**: supporting Lab reference and prioritization material.

These references can inform candidate generation, price/upgrade facts, expected effects, and comparison context. They should not be copied into SDE as parallel calculators unless a clear missing contract or capability is demonstrated. A path planner's greedy step selection is not automatically a globally optimal whole-budget plan; preserve that limitation when its output is used as evidence.

---

## 8. Development blockers and required work

### SDE-DEV-001 — GKB price evidence must gate actionable Lab advice

**Priority:** P0  
**Problem:** Lab option selection may consume numeric GKB prices without enforcing the same evidence eligibility required elsewhere.  
**Impact:** An unverified price can influence an actionable alternative suggestion.  
**Required work:**
1. Carry the GKB evidence eligibility state into the Lab option evaluation.
2. Allow unresolved prices to remain visible as informational data.
3. Prevent unresolved/ineligible prices from being used to select or recommend a purchase.
4. Add positive and negative tests for eligible, unresolved, stale, and mismatched-source price evidence.
5. Ensure the final result explains when a cost comparison is unavailable because evidence is not eligible.

**Acceptance:** no actionable Lab alternative is selected using an ineligible GKB price.

### SDE-DEV-002 — CPH sample and chronology quality must survive the SJI→SDE boundary

**Priority:** P1  
**Problem:** A numeric ten-run CPH can hide whether ten eligible runs were actually present and whether “latest” was chronologically verified.  
**Required work:**
1. Include eligible sample count.
2. Include ordering method/status.
3. Include metric window and unit.
4. Preserve source/run trace references.
5. Let SDE qualify or withhold economic conclusions when sample quality is insufficient.

**Acceptance:** SDE never labels source-order fallback as verified chronological recency.

### SDE-DEV-003 — Clarify farming-time field semantics

**Priority:** P1  
**Problem:** `purchaseRatio` can be read as a dimensionless ratio although the calculation yields hours.  
**Required work:** use an explicit duration field/name and hour unit in contracts, output, tests, and presentation. If compatibility requires retaining the old field, deprecate it explicitly and document its unit.

**Acceptance:** consumers cannot reasonably interpret the value as a unitless ratio.

### SDE-DEV-004 — Complete the request adapter from unified context

**Priority:** P0  
**Problem:** SDE accepts a structured request, but live assembly from GKB, SJI, REL, and account context is not proven.  
**Required work:**
1. Reuse `REC-INT-001` contracts and orchestration sequence.
2. Build the v3 request from the Unified Context Bundle.
3. Preserve source ownership, timestamps, units, evidence IDs, and eligibility.
4. Do not duplicate retrieval or relationship traversal inside SDE.
5. Add negative tests for missing, conflicting, stale, and ineligible upstream facts.

**Acceptance:** a reproducible real-account or approved representative integration produces a schema-valid request with traceable evidence.

### SDE-DEV-005 — Verify evaluator compatibility harness

**Priority:** P1  
**Problem:** The compatibility harness exists, but execution against exact owner-branch code is not verified.  
**Required work:** run the harness in a supported environment, record exact branch/commit/blob identities, capture output, and test negative provenance/version cases.

**Acceptance:** reproducible PASS evidence is attached to the staging record; otherwise status remains NOT VERIFIED.

### SDE-DEV-006 — Player-facing result rendering and action semantics

**Priority:** P1  
**Problem:** Structured evaluation output is not equivalent to a safe and useful player-facing answer.  
**Required work:**
- render recommendation, comparative-only, abstention, and invalid-input distinctly;
- explain the decisive constraints and economic assumptions;
- state uncertainty and evidence freshness;
- distinguish a cost-screening suggestion from a strategic winner;
- never imply a purchase was made or that the player must follow the suggestion.

**Acceptance:** the response layer preserves the evaluator's result semantics and does not manufacture certainty.

### SDE-DEV-007 — Reconcile staging status and acceptance evidence

**Priority:** P2  
**Problem:** Parent staging progress can lag child artifacts, and planned harnesses can be mistaken for completed tests.  
**Required work:** reconcile status tables, test evidence, branch references, and owner responsibilities. Separate “implemented”, “documented”, “executed”, and “accepted”.

**Acceptance:** every claimed PASS links to reproducible evidence and identifies the tested commit.

---

## 9. Recommended development sequence

### Phase 1 — Close decision correctness risks

1. Fix SDE-DEV-001: gate Lab price-based advice on eligible GKB evidence.
2. Clarify farming-time units and field semantics (SDE-DEV-003).
3. Add regression tests for both changes.
4. Preserve the existing decision framework; do not add arbitrary weights or scalar ranking.

### Phase 2 — Harden upstream economic evidence

1. Extend the SJI→SDE contract with sample count and chronology quality.
2. Preserve run-level traceability and the exact metric window.
3. Test tournament exclusion, unknown run types, missing durations, invalid timestamps, and fewer than ten eligible runs.
4. Qualify the result instead of blocking all decisions for non-critical metadata gaps.

### Phase 3 — Connect the existing orchestration

1. Reuse `REC-INT-001` as the integration architecture.
2. Implement/verify the Unified Context Bundle → Decision Request v3 adapter.
3. Verify GKB cost retrieval and SJI CPH arrive in the same decision snapshot.
4. Verify REL context is used where relevant without making it a substitute for direct evidence.
5. Run the evaluator on the assembled request and preserve the result unchanged through rendering.

### Phase 4 — Establish compatibility and end-to-end acceptance

1. Execute the evaluator compatibility harness against the exact SDE branch commit.
2. Record source blob identities and reproducible test output.
3. Execute a real-account or approved representative scenario.
4. Verify a Lab price/CPH comparison, direct affordability, and at least one uncertainty/abstention case.
5. Complete player-facing acceptance and update the parent staging status.

---

## 10. Acceptance criteria

| ID | Acceptance criterion | Required evidence |
|---|---|---|
| AC-01 | Ineligible GKB price cannot drive actionable Lab advice | Regression tests |
| AC-02 | Eligible GKB price can be used with traceable provenance | Positive test and evidence reference |
| AC-03 | Ten-run CPH includes sample count and metric window | SJI adapter output/contract test |
| AC-04 | Chronological ordering is distinguished from source-order fallback | SJI tests and SDE consumer test |
| AC-05 | Farming-time equivalent is explicitly expressed in hours | Contract/output/test review |
| AC-06 | Spendable coins account for eligible reservations | Feasibility tests |
| AC-07 | Unknown reservation balance does not silently become zero | Negative feasibility test |
| AC-08 | Unified Context Bundle maps to a valid Request v3 | Adapter integration test |
| AC-09 | Evidence owner, source, timestamp, units, and eligibility survive adaptation | Provenance assertions |
| AC-10 | Compatibility harness executes against exact owner-branch code | Reproducible harness output and commit/blob IDs |
| AC-11 | Comparative-only and abstained outcomes remain unchanged in rendering | Response acceptance tests |
| AC-12 | At least one representative end-to-end scenario is reproducible | Trace from upstream facts to final response |
| AC-13 | Staging status accurately reflects implementation, execution, and acceptance | Reconciled status documentation |

---

## 11. Non-goals and guardrails

- Do not rebuild SDE from scratch.
- Do not create a second context orchestrator inside SDE.
- Do not copy MyTower planners or calculators into SDE without a demonstrated gap.
- Do not turn a cheaper Lab into an automatic strategic winner.
- Do not treat unknown reservations as zero.
- Do not turn unresolved evidence into an actionable fact.
- Do not claim a verified latest-ten window when source timestamps do not prove it.
- Do not introduce arbitrary numeric weights or scalar ranking to force a single answer.
- Do not mark a harness PASS merely because its files exist.
- Do not claim Samantha is operational until the complete request-to-response path is accepted.

---

## 12. Final development assessment

SDE's strongest asset is that a meaningful decision core and its contracts already exist. The next increment of value is not another framework layer; it is closing the evidence and runtime connections.

The order matters:

1. **Correctness first:** ensure GKB prices are eligible before they influence Lab advice.
2. **Economic evidence second:** carry ten-run CPH sample and chronology quality from SJI.
3. **Integration third:** assemble the request from the existing unified context architecture.
4. **Verification fourth:** execute the compatibility harness against exact code.
5. **Acceptance last:** prove a complete, reproducible player-facing flow.

Until those gates are met, the appropriate status is:

**SDE core: implemented candidate. Samantha end-to-end: not yet accepted as operational.**

---

## 13. Reference links

- [SamanthaTheTower — SDE branch](https://github.com/gamesloricca-afk/SamanthaTheTower/tree/SDE)
- [SamanthaTheTower — TestAccount branch](https://github.com/gamesloricca-afk/SamanthaTheTower/tree/TestAccount)
- [Tower Hub](https://www.tower-hub.com/)
- [MyTower](https://mytower.app/)
- [TheTowerSDK](https://github.com/TmRxJD/TheTowerSDK)

*This document records an audit/development assessment. Status labels distinguish documented results from independently verified execution; no unverified integration is represented as complete.*
