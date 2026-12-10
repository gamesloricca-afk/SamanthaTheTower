# SDE Audit Findings — Strategic Investment Decision Cycle

**Task:** SDE-STRATEGIC-INVESTMENT-DECISION-CYCLE-001  
**Audit date:** 2026-12-10  
**Read-only sources:** AUDIT, SDE; staging outputs are stored only on TestAccount.

## 1. Executive conclusion
The current SDE is not a blank design. It has a substantial standalone evaluator with versioned request/result contracts, evidence-manifest validation, hard-feasibility checks, nine separate criteria, economic calculations, sensitivity analysis, and regression tests. The right direction is incremental extension, not replacement.

The broader proposal is valid as a strategic direction, but several proposed capabilities are not yet general capabilities of the current evaluator. This task stages only the first bounded addition: required dependency-package reconstruction and resource-safe cost aggregation.

## 2. Audited owner-branch baseline

| Area | Current evidence | Assessment |
|---|---|---|
| Request contract | decision-request.v3.schema.json | Active request contract documented as v3.0.0 |
| Result contract | decision-result.v2.schema.json | Active result contract documented as v2.0.0 |
| Evaluation policy | evaluation-policy.v2.json | No weights, no scalar ranking, no cross-resource conversion |
| Validation | validate-request-v3.mjs, evidence manifest | Validates schema, references, provenance status/owner, and sensitivity targets |
| Feasibility | check-feasibility.mjs | Hard constraints plus independent direct-Coin affordability calculation |
| Evaluation | evaluate-decision-v3.mjs | Nine criteria, alternatives, benefit deltas, opportunity costs, risks, confidence, trace, sensitivity |
| Sensitivity | Called by evaluator; documented in README | Caller-supplied, provenance-linked one-factor-at-a-time ranges |
| Tests | unit, contract, regression folders | README documents 59/59 passing; not rerun in this audit session |
| Runtime boundary | README and MasterPrompt | Standalone Node.js artifact; not invoked by ChatGPT and not deployed as Samantha runtime |

## 3. Existing capabilities to preserve
1. Nine separate criteria: Account Fit, Objective Fit, Existing Synergy, Resource Cost, Opportunity Cost, Immediate Value, Long-Term Value, Reliability, Flexibility.
2. Hard constraints are feasibility gates; unknown or unresolved hard constraints do not pass.
3. Costs retain native units; no unsupported exchange rate is permitted.
4. Benefits require baselines, expected values, units, formula, and provenance.
5. Evidence status and confidence are explicit; unknown, missing, conflicting, stale, and unsupported are not zero or false.
6. Sensitivity analysis is descriptive and must not affect selection.
7. Evaluation result status is recommendation, comparative_only, abstained, or invalid_input.
8. The current recommendation basis is the sole-feasible-option rule. It is not a general package optimizer.

## 4. Material gaps against the proposed general engine

| Capability | Current state | Audit conclusion |
|---|---|---|
| Goal hierarchy and success metrics | Objective description, horizon, priority context exist; no complete primary/secondary/constraint/long-term goal model | Partial |
| Action/dependency graph | Alternatives and constraints exist; no general investment dependency graph/package closure | Missing as a general capability |
| Package cost reconstruction | Costs are evaluated per supplied alternative; prerequisite package cost is not generally reconstructed | Missing |
| Feasibility vs strategic value | Feasibility exists; multidimensional criteria exist | Partial separation exists; action policy remains unspecified |
| Multi-resource cost dimensions | Native-unit cost records exist | Preserve; package aggregation across dependency graph is missing |
| Scenario projection | Sensitivity ranges exist for selected numeric assumptions; no general resource/time projection | Missing |
| No-action/save/defer alternatives | Caller may supply alternatives; no guaranteed built-in no-action alternative | Missing as a standard decision baseline |
| Pareto comparison | No general dominance filter in current evaluator | Missing |
| Action recommendation | Result status is separate from a specific player action taxonomy | Missing as an explicit output layer |
| Outcome feedback | No complete decision-to-measurement-to-re-evaluation contract | Missing |
| Causal attribution | Evidence boundaries exist; no outcome attribution model | Missing |

## 5. Concrete finding: Lab purchase assessment provenance

In SDE/src/evaluation/evaluate-decision-v3.mjs, evaluateLabPurchaseOptions():
- selects a known coins_per_hour_10_run account fact;
- reads numeric direct-Coin costs;
- computes cost/CPH ratios and farming-hour equivalents;
- labels the source as GKB_cost_and_SJI_recent_10_run_CPH.

Unlike checkFeasibility() and calculateEconomicRecovery(), this helper does not independently resolve each Lab cost reference to eligible GKB evidence or the CPH fact to eligible SJI evidence before computing the ratio. The request validator performs some reference validation, but the helper itself is not an independent provenance gate. This is a concrete hardening candidate; it is not changed in this task because owner-branch edits are outside scope.

## 6. Architectural correction

Evaluation status and action recommendation must remain separate.

- Evaluation status: recommendation | comparative_only | abstained | invalid_input.
- Action recommendation: SAVE | SPEND_NOW | PARTIAL_SAVE | DEFER | INDETERMINATE, if supported.

A recommendation status does not automatically imply SPEND_NOW; the sole feasible alternative may itself be a save/defer action. Comparative-only may still explain feasible actions without declaring a winner.

## 7. Disposition
- Retain the existing evaluator and contracts as the foundation.
- Stage dependency-package capability independently.
- Keep goal hierarchy, projection, Pareto, and outcome-feedback work in the specification for separate bounded phases.
- Do not change SDE, AUDIT, canonical data, or other module branches under this task.
- Do not claim that SDE is operational inside Samantha.
