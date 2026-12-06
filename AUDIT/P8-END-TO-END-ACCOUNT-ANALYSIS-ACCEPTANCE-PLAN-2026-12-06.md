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
