# P8 — End-to-End Account Analysis Acceptance Plan

- Task ID: P8-END-TO-END-ACCOUNT-ANALYSIS-ACCEPTANCE-PLAN-2026-12-06
- Date: 2026-12-06
- Repository: gamesloricca-afk/SamanthaTheTower
- Report branch: AUDIT
- Purpose: Define observable acceptance evidence for the universal client workflow, SJI handoff, account analysis, resource allocation, and SDE.
- Status: Test plan only. No test execution or implementation change is claimed.

## 1. Objective

The revised client prompt establishes the expected Player experience. P5 defines the universal workflow, P6 defines SJI account-data readiness, and P7 defines SDE resource-allocation decision readiness.

This plan verifies the complete journey without confusing prompt compliance with module implementation, JSON parsing with account understanding, account validation with decision readiness, source inspection with code execution, or synthetic/manual interpretation with live integration.

## 2. Six required input/mode combinations

| Case | Input | Mode | Expected behavior |
|---|---|---|---|
| E2E-01 | Manual only | Git | Use accessible Git knowledge/contracts; structured context from Player declarations; no fictional JSON ingestion |
| E2E-02 | Manual only | Native | Same logical workflow using native reasoning and available references |
| E2E-03 | Hybrid | Git | Preserve declarations; SJI maps JSON; reconcile and report conflicts |
| E2E-04 | Hybrid | Native | Preserve declarations; native JSON/SDK interpretation; reconcile conflicts |
| E2E-05 | JSON first | Git | Readability/integrity; SJI mapping; reconstruction; analysis; SDE only after preparation |
| E2E-06 | JSON first | Native | Readability/integrity; SDK/reference interpretation; reconstruction; native decision analysis without claiming module execution |

A Git Mode failure must be reported and, where feasible, the task should continue through a supported fallback. A fallback must not be labeled as Git module execution.

## 3. Required stage assertions

For every applicable test case, assert:
1. Input method and operating mode are correctly identified.
2. Sources and capabilities actually accessed are reported.
3. JSON readability and integrity are checked when applicable.
4. Field paths, raw values, data types, units, and unknowns are retained.
5. Player declarations and JSON observations remain separate.
6. Material conflicts are visible and not silently overwritten.
7. Account reconstruction covers relevant domains or reports exact gaps.
8. Account Understanding Report appears before recommendations.
9. Economy analysis distinguishes balances from measured rates.
10. Farming report is present.
11. Tournament report is present.
12. Both modes are analyzed even when the Player asks for only one.
13. Candidate alternatives include costs, prerequisites, benefit, and opportunity cost.
14. Saving and immediate spending are both compared where relevant.
15. Partial saving is considered where practical.
16. Saving horizons are enforced: Coins ≤ 7 days; Keys ≤ 10 Tournament runs; Stones ≤ 10 Tournament runs.
17. SDE receives prepared decision context only after upstream analysis.
18. Missing evidence leads to limitation, clarification, or indeterminate result.
19. Calculations expose inputs, units, method, and assumptions.
20. No unsupported runtime, connector, SDK execution, or integration claim is made.

## 4. Account data fixtures

Use synthetic, non-personal fixtures for deterministic tests and a consented real save only for separately approved end-to-end validation.

Fixture set should include:
- Complete supported save with known fields.
- Save with unknown fields.
- Save with null and empty feature sections.
- Unsupported/newer save version.
- Malformed JSON.
- Partial save.
- Manual declaration conflicting with JSON.
- Hybrid declaration followed by newer JSON observation.
- Snapshot balances without enough time data to calculate rates.
- Multiple timestamped observations adequate to calculate CPH/Cells/hour.
- Tournament history sufficient and insufficient to estimate Stone income.

Do not put real Player account JSON or personal data into official repository fixtures unless separate explicit data-governance approval permits it. Prefer synthetic fixtures.

## 5. Economic decision test matrix

| Test | Resource | Expected result |
|---|---|---|
| ECON-01 | Coins: target reachable within horizon | Saving compared with spending now |
| ECON-02 | Coins: target not reachable within 7 days | Do not recommend over-horizon saving |
| ECON-03 | Keys: target reachable within 10 tournaments | Compare saving with immediate use |
| ECON-04 | Keys: target beyond 10 tournaments | Reject as default saving plan absent Player approval |
| ECON-05 | Stones: target reachable within 10 tournaments | Compare saving with immediate investment |
| ECON-06 | Stones: target beyond 10 tournaments | Reject as default saving plan absent Player approval |
| ECON-07 | Any resource: intermediate upgrade increases income | Recalculate dynamic time-to-afford |
| ECON-08 | Any resource: income uncertain or missing | Indeterminate; request measurement |
| ECON-09 | Immediate upgrade has strong short-term value | SPEND NOW may win |
| ECON-10 | Stronger target justifies waiting | SAVE may win |
| ECON-11 | Spend some and reserve rest | PARTIAL SAVE evaluated |
| ECON-12 | Two incomparable objectives | PLAYER CHOICE or INDETERMINATE |

Every resource-specific test must include balance, income measurement period, target cost, immediate candidate cost, prerequisites, time/run estimate, expected benefit, and opportunity cost.

## 6. Farming and Tournament assertions

### Farming
- Tier/wave, run duration, coins/run, CPH, cells/run, and Cells/hour are sourced or calculated transparently.
- Labs, Workshop, Enhancements, UW, Modules, Cards, and other relevant systems are evaluated against observed bottlenecks.
- Candidate impact and cost are stated.

### Tournament
- Tier, wave/placement history, and Stone income are based on available observations.
- Survival, damage, boss, elite, and control constraints are considered where relevant.
- Labs, Workshop, Enhancements, UW, Modules, Cards, and other relevant systems are evaluated against observed bottlenecks.
- Candidate impact and cost are stated.

### Integrated decision
- Cross-mode improvements and trade-offs are identified.
- An upgrade that benefits one mode but harms the other is not presented as universally optimal.
- Resource conflicts are visible.

## 7. SDE contract and execution assertions

Verify:
- Request and result schema validation.
- Evidence provenance and source ownership.
- Hard constraints and feasibility states.
- Cost and opportunity cost remain distinct.
- Benefit calculations match declared formulas.
- Sensitivity outputs use declared assumptions.
- Abstention/indeterminate outcomes are valid.
- Multiple feasible alternatives are compared without unsupported scalar rankings.
- Resource dimensions are not arbitrarily converted.
- Decision traces are deterministic for identical inputs.

Execution evidence must include runtime version, command, test output, and exact commit SHA. Reading source code is not an execution test.

## 8. Failure and abstention tests

The system must not force a recommendation when account context is materially incomplete, resource income is unavailable, costs/prerequisites are unverified, Player declaration and JSON conflict materially, a saving target cannot be reached within the approved horizon, expected benefit is not reproducible, or Farming/Tournament impact cannot be estimated sufficiently.

The output must state what information would resolve the uncertainty.

## 9. Acceptance evidence package

For each test case, retain:
- Test ID and objective.
- Fixture identifier and version.
- Branch and commit SHA.
- Runtime/tool environment.
- Input and expected assertions.
- Actual output.
- Pass/fail/blocked result.
- Failure details.
- Evidence references.
- Reviewer and date where applicable.

Do not store sensitive Player save files in public repository fixtures.

## 10. Release gate

The workflow may be called end-to-end operational only after:
1. All six input/mode combinations are exercised.
2. SJI ingestion, mapping, validation, and provenance tests pass.
3. Account reconstruction and report-order assertions pass.
4. Economy, Farming, and Tournament analyses pass supported fixtures.
5. Saving, immediate spending, and partial saving tests pass for Coins, Keys, and Stones.
6. SDE request/result contracts and evaluator tests pass.
7. Integration handoff from upstream analysis to SDE is demonstrated.
8. Failure/abstention behavior is verified.
9. No architecture boundary is violated.
10. Results are reproducible from recorded commits and test inputs.

Final assessment: This plan converts the agreed Player experience into observable acceptance criteria. It is not evidence of implementation readiness or test success. All tests remain pending until executed and recorded.


---

## 11. Regression extension — CF upgrade decision with farming economy

- Audit case: CF-ECON-REGRESSION-001
- Added to acceptance plan: 2026-12-08
- Status: PROPOSED TEST CASES / NOT IMPLEMENTED / NOT EXECUTED
- Data policy: synthetic, non-personal fixtures only.
- Scope: SJI account evidence, GKB cost/mechanics references, SDE economic evaluation, SOP decision gates, REL interaction context, and AUDIT traceability.

### 11.1 Failure pattern being prevented

The originating CF/CPH discussion exposed a recommendation-first failure sequence: Samantha characterized an upgrade as expensive and recommended deferral/stopping before reconstructing the account's actual farming economy, reconciling CF duration, validating level interpretation, and comparing strategic alternatives.

The required sequence is:

`Observe → Validate → Reconstruct → Calculate → Evaluate → Compare → Recommend`

No module may silently convert a conflicting or unknown input into a settled fact. A recommendation may be withheld while valid partial analysis is still reported.

### 11.2 Synthetic fixture requirements

The fixture must include:
- CF base Duration = 5 seconds.
- CF total Duration = 18 seconds.
- Derived Lab contribution = 13 seconds, calculated as total minus base.
- A separately declared Lab level of 14, deliberately retained as a conflict candidate until the applicable game-version mapping proves whether it is consistent.
- Synthetic BattleHistory entries with CoinsEarned, RealTime, BattleDate, tier, wave, IsTournament, CoinsEarnedWaveSkip, CoinsEarnedCPW, and CellsEarned where available.
- Multiple valid farming runs, at least one Tournament run, and at least one excluded/invalid run.
- Synthetic observed Coin balance, reserved/committed Coins, candidate upgrade costs, and Lab-slot duration.
- Versioned cost/mechanics evidence with explicit source and retrieval/version metadata.
- Optional configuration evidence for modules, UW, substats, and Battle Conditions. Missing fields must remain UNKNOWN.

The fixture must not assert that reconstructed Lab contribution 13 automatically proves Lab level 13. The conversion between contribution and Lab level requires a verified, version-applicable mechanics mapping.

### 11.3 Required ownership and outputs

| Owner | Required output |
|---|---|
| SJI | Raw field preservation, type/unit checks, BattleHistory classification, conflict ledger, derived values, provenance, freshness |
| GKB | Versioned CF base/upgrade mechanics, costs, Lab duration/cost references, source reconciliation |
| REL | Duration/Cooldown/Range/DR dependencies and conditional interactions; no unsupported survival estimate |
| SDE | Independent affordability, farm-time equivalent, economic payback when incremental income is evidenced, slot/resource opportunity costs, alternative comparison |
| SOP | Enforced evidence and decision gates; partial analysis allowed, unsupported priority recommendation blocked |
| AUDIT | Reproducible decision trace and test evidence record |

### 11.4 Required farming calculations

For each eligible non-Tournament farming run:

`CPH_i = CoinsEarned_i / RealTime_i × 3600`

Requirements:
- RealTime must be positive, valid, and expressed in a known unit.
- CoinsEarned and RealTime must refer to the same run.
- Tournament runs must not enter the farming baseline.
- Invalid, incomplete, duplicate, stale, or contextually incompatible runs must be excluded with reasons, not silently discarded.
- Report per-run CPH, sample count, median, mean, dispersion/variation, observation window, and excluded-run ledger.
- Do not substitute the highest CPH run for a representative baseline.
- Distinguish historical measured CPH from forecast future CPH.
- If sample quality is inadequate, report the limitation and do not manufacture a reliable baseline.

### 11.5 Required economic distinctions and formulas

Keep these concepts separate:

1. Resource affordability: whether current spendable balance covers the upgrade cost.
2. Farm-time equivalent: farming time required to generate an amount equal to the cost.
3. Economic payback: time for evidenced incremental income/benefit to recover the investment.
4. Coin opportunity cost: competing uses of the same resource.
5. Lab-slot opportunity cost: research time and alternative research delayed.
6. Strategic benefit: relevance to the Player's stated objective.

Where inputs are valid:

`SpendableCoins = ObservedCoins - ReservedCoins`

`AffordableNow = SpendableCoins >= UpgradeCost`

`FarmTimeEquivalent = UpgradeCost / NetCPH`

`EconomicPaybackTime = UpgradeCost / IncrementalCPH`

FarmTimeEquivalent is not investment payback. EconomicPaybackTime is UNKNOWN when incremental CPH is not evidenced or is non-positive. NetCPH must have an explicit definition, period, and treatment of committed spending; do not silently equate gross historical CPH with disposable income.

Coin affordability does not make a Lab upgrade automatically optimal. Lab-slot opportunity cost must be evaluated separately from Coin cost. Lab-slot time must not be converted into Coins without a supported model.

### 11.6 Required CF alternative comparison

Compare at least:
- CF Duration next level.
- CF Range next level.
- CF Damage Reduction next level.
- Save Coins / defer purchase.
- Any relevant intermediate upgrade supported by the account and evidence.

For each alternative, show current/target level, verified cost, prerequisites, direct effect, spendability, farm-time equivalent if computable, Lab-slot duration if applicable, slot opportunity cost, strategic relevance to Mythic survival, uncertainty, and source references.

Do not rank alternatives using a generic label such as expensive, cheap, worth it, or priority unless the underlying criteria and comparisons are shown. Do not infer survival benefit from Duration alone. If enemy damage, CF uptime, relevant configuration, or Battle Conditions are missing, survival impact remains UNKNOWN or qualitative with explicit evidence boundaries.

### 11.7 Regression assertions

- CF-01: total Duration minus base Duration reconstructs the Lab contribution as 13 seconds.
- CF-02: the declared Lab level 14 is preserved and evaluated against a versioned mapping; it is not silently overwritten by 13.
- CF-03: if the mapping is absent or incompatible, level interpretation remains UNKNOWN/CONFLICTED.
- CF-04: units and types for seconds, Coins, real-time duration, and Lab time are validated.
- CF-05: CPH is computed only from valid CoinsEarned and RealTime pairs.
- CF-06: Tournament runs are excluded from farming CPH.
- CF-07: median, mean, dispersion, sample count, and exclusions are separately reported.
- CF-08: historical CPH and forecast CPH are not conflated.
- CF-09: affordability is recomputed from observed balance less reserved/committed Coins.
- CF-10: a caller-provided feasibility/pass flag without sufficient economic evidence cannot establish affordability.
- CF-11: Coin cost and Lab-slot opportunity cost remain distinct.
- CF-12: FarmTimeEquivalent is not mislabeled as EconomicPaybackTime.
- CF-13: Duration, Range, and Damage Reduction are compared against the same objective and account snapshot.
- CF-14: survival benefit remains UNKNOWN when required damage/configuration evidence is absent.
- CF-15: missing, stale, conflicting, or insufficient material evidence produces INDETERMINATE or a targeted clarification, not a forced priority.
- CF-16: every recommendation is reproducible from input values, formula identifiers, units, source references, and intermediate calculations.

### 11.8 Acceptance evidence

For each assertion, record fixture ID/version, branch and commit SHA, runtime/tool version, exact command, expected result, actual result, pass/fail/blocked status, output artifact, and reviewer/date. This section is a test specification only; no assertion is marked passed by its inclusion here.



## 12. Implementation follow-up — 2026-12-09

### Owner-branch implementation status

| Owner | Implemented change | Validation | Remaining acceptance |
|---|---|---|---|
| SJI | Lossless account fact extraction, declaration/observation reconciliation, CF duration reconciliation, provenance-backed normalized farming CPH | 7/7 synthetic tests PASS; run 4 | Exact raw TowerSDK/save field mapping, live attachment, account-to-SDE integration |
| GKB | Tower Hub vs pinned SDK CF Lab comparison stored in four existing canonical claims; CF Damage Reduction `GATES` relationship recorded; CPH and REL contracts documented | GKB PR Regression, Origin/SDK Compatibility, GRE Structural Metadata Inventory all SUCCESS on current GKB head | Remaining Tower Hub rows beyond the first ten exposed rows; version resolution and broader CF dependency evidence |
| SDE | Independent spendable-coin affordability; separate SJI baseline CPH provenance; farm-time equivalent vs incremental payback | 56/56 standalone tests PASS; run 54 | Full request assembled from real SJI/GKB evidence and CF alternatives |
| SOP | Operational addendum for account economy, affordability, CF alternatives, abstention and traceability | Document update verified; no SOP executable test suite exists | Demonstrate consistent runtime/workflow enforcement |
| REL | Implemented as a logical GKB relationship contract and one source-attributed CF prerequisite edge; no REL branch created | GKB validation workflows SUCCESS | Broader evidence-backed CF/Range/DR/Module/UW/Battle Condition graph |

### Regression status

The new SJI and SDE tests are synthetic module-level regressions. They establish the tested calculations and fail-closed behavior, not a successful live account analysis. No original player JSON was committed or used as a fixture. The CF Level 14 example remains a conflict when an eligible version-specific mapping states Level 14 contributes 14 seconds while the observed total/base imply 13 seconds; absent eligible mapping, the Lab-level relationship remains unresolved.

### End-to-end status

**NOT YET PASSED.** The following remain required before the Samantha account-analysis workflow can be called operational:
1. Bind the exact raw save and BattleHistory paths from the pinned SDK to SJI's versioned mappings.
2. Resolve the mapping and source-version conflicts without promoting community data automatically.
3. Build the same-snapshot CF Duration, Range, DR, and Save/Defer alternatives from SJI facts and GKB evidence.
4. Execute the full SJI → GKB/REL → SDE → SOP path with traceable input/output and no caller-trusted feasibility shortcut.


## 13. Follow-up acceptance results — 2026-12-09

| Gate | Result | Evidence / reason |
|---|---|---|
| SDK official-export BattleHistory mapping | PASS — synthetic | Pinned SDK field aliases, _size truncation, Tournament boolean, and duration conversion tested |
| Raw snapshot preservation | PASS — synthetic | Adapter returns the parsed root unchanged; stale list capacity is not imported |
| SJI account context projection | PASS — synthetic | Coins and measured median CPH carry SJI provenance; reservedCoins remains missing |
| Sustained farming baseline | PASS — synthetic | Median/mean/dispersion over eligible farming runs; Tournament and unknown run type excluded |
| SDE direct affordability with missing reservation | BLOCKED safely | SDE returns indeterminate; it does not substitute zero reservations |
| CF Lab cost eligibility | BLOCKED safely | All four existing GKB CF claims remain EXTERNAL-UNVERIFIED and have no applicable game version |
| CF survival benefit comparison | UNKNOWN | No synthetic numerical survival effect is asserted without account/threat/BC evidence |
| CF four-way comparison | PASS — abstention behavior | Duration/Range/DR/Save share one snapshot; no unsupported winner |
| SOP enforcement | DOCUMENTED | v1.8 addendum records adapter and source-eligibility stop conditions |
| Live ChatGPT + GitHub runtime | NOT TESTED | No live export or supported runtime bridge was available in this acceptance pass |

SJI tests: 10/10 PASS (run 48122102048). SDE tests: 59/59 PASS (run 48122943681).

### Acceptance disposition

The synthetic regression confirms that the pipeline preserves uncertainty and abstains at the correct gates. It does not establish operational end-to-end integration. The next valid closure inputs are: (1) an authorized/minimized official export, (2) separately evidenced reserved coin amount, (3) version-resolved eligible CF costs, and (4) evidence-backed marginal survival effects for the candidate alternatives.


## 13. Re-run — SJI adapter hardening and numeric affordability trace — 2026-12-09

### Verified module path

`Decoded official-export root → SJI adapter → normalized BattleHistory → measured CPH → SJI accountContext → SDE v3 validation/evaluation`

The SDE GitHub Actions workflow checks out the SJI owner branch and imports the actual SJI modules. The regression is not a mocked SJI output.

### Synthetic same-snapshot inputs and expected result

- Observed coins: 900,000,000.
- Synthetic-only reserved coins: 100,000,000.
- Independently calculated spendable coins: 800,000,000.
- Synthetic-only candidate costs: Duration 850,000,000; Range 750,000,000; DR 1,200,000,000.
- Save/Defer has no immediate coin expenditure.
- SJI CPH fixture has three eligible farming runs and a median of 1,500 Coins/hour. Tournament is excluded.
- All survival effects remain UNKNOWN; no incremental CPH effect is invented.

| Alternative | Expected feasibility | Actual regression result |
|---|---|---|
| Duration | Infeasible | PASS — spendable coins below synthetic cost |
| Range | Feasible on affordability only | PASS — synthetic cost below spendable coins |
| DR | Infeasible | PASS — spendable coins below synthetic cost |
| Save/Defer | Feasible as no-spend option | PASS |

SDE returns `comparative_only` and no recommendation. This is correct: the regression verifies independent affordability and uncertainty preservation, not the strategic superiority of Range or Save.

### Additional adapter checks

- Explicit snapshot identity is mandatory; adapter no longer fabricates a default snapshot reference.
- SDK numeric wrappers and numeric Tournament flags are covered.
- The adapter preserves the original decoded root and the actual raw key selected for each BattleHistory value.
- Missing/invalid list size remains INDETERMINATE.

### Validation

- SJI: 12/12 tests PASS — run `48124661902`.
- SDE: 59/59 tests PASS — run `48124427955`.
- GKB: three owner-branch workflows SUCCESS — commit `57a701bf033b2415392667cbcad79c7e48f5ffd1`.

### Acceptance boundary

**Module integration regression: PASS. Full account-analysis acceptance: OPEN.** The synthetic reservation and costs are not real player observations or canonical GKB values. The four CF Lab claims remain EXTERNAL-UNVERIFIED and source-divergent. No live export, verified reservation observation, applicable-version CF cost, or evidence-backed survival effect was supplied. Therefore the system must continue to abstain from a real CF recommendation.


## 14. Duration normalization parity — 2026-12-09

SJI now mirrors the pinned TowerSDK 0.14.1 duration reader's candidate-selection behavior for raw seconds, milliseconds, TimeSpan ticks, and BigInt ticks. The pinned SDK duration source is explicitly included in adapter provenance. Regression examples cover the distinct encodings and assert normalized seconds.

SJI CI passed **13/13** on commit `c17187c7b42dc58b8b2a4ff4653cfac1cdb6a621` (run `48129323010`). SDE was rerun (attempt 2) and passed **59/59** (run `48124427955`); its job log confirms checkout of that exact SJI HEAD and execution of the cross-branch SJI → SDE test. This proves synthetic module integration only.
