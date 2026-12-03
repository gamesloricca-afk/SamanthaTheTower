# STRATEGIC DECISION FRAMEWORK

Project: Samantha — The Tower  
Module: Strategic Decision Engine (SDE)  
Document ID: SDE-FRAMEWORK-002  
Version: 2.1.0  
Date: 2026-12-03  
Status: Implemented candidate; policy and owner governance approval remain separate.

## 1. Purpose and ownership

SDE evaluates strategic choices using validated context; it does not own upstream facts.

| Module | Authoritative responsibility |
|---|---|
| GKB | Canonical universal game knowledge, claims, provenance, conflicts |
| SJI | Player save/account parsing, validation, raw data, and UAP |
| REL | Relationship retrieval and traversal |
| SDE | Decision evaluation, feasibility, trade-offs, risk, uncertainty, and recommendation/abstention |
| SOP | Evidence governance, confidence, review, and operating controls |

Legacy references to SSD, PAI, PPI, ESER, SBD, and PER are not treated as current core dependencies. They may represent future or separate domains only when separately governed. SDE does not recreate their ownership.

## 2. Evaluation criteria

The framework retains nine distinct dimensions:
1. Account Fit
2. Objective Fit
3. Existing Synergy
4. Resource Cost
5. Opportunity Cost
6. Immediate Value
7. Long-Term Value
8. Reliability
9. Flexibility

Each assessment must retain its evidence reference and state. Missing, unknown, conflicting, stale, and unsupported are distinct states. They must never be silently converted to zero, false, or neutral.

## 3. Hard constraints and soft criteria

Hard constraints are feasibility gates. A failed hard constraint makes an alternative infeasible. An unknown, conflicting, or unsupported hard constraint makes feasibility indeterminate. Only explicit passing evidence permits a hard constraint to pass.

Soft criteria remain multidimensional. The current policy defines no numeric weights, normalization, tie-break score, or scalar ranking. An equal-weight default is prohibited. A future weighting model requires a separately versioned and explicitly approved policy.

## 4. Cost, benefit, and opportunity cost

Costs retain their original units (for example Stones, Coins, Lab time, module shards, or reroll resources). No cross-resource conversion is permitted without an evidenced and approved conversion model.

A benefit calculation requires an explicit baseline, expected value or measured delta, unit, declared formula where calculated, and source/provenance with applicable version/context.

Opportunity cost identifies the real alternative delayed or displaced. It is not assumed to be equal to the nominal cost of an option. If no supported alternative or conversion exists, preserve the cost dimensions separately and report the unknown.

## 5. Risk, uncertainty, and confidence

Risk severity and likelihood are reported as qualitative source-supported categories. The engine does not infer numerical probabilities.

Decision confidence reuses SOP categories: **High**, **Moderate**, **Low**, **Insufficient**. The engine does not calibrate or manufacture these labels; the request must supply the assessed category and evidence. Conflicting, stale, unsupported, or incomplete material context can require abstention.

## 6. Recommendation and abstention

The engine may recommend only when the request is valid, context is complete, material criteria are sufficiently assessed, evidence is at least supported, and exactly one alternative remains feasible against all declared hard constraints. This is a sole-feasible-option rule, not a weighted winner.

If there are multiple feasible alternatives and no approved ranking policy, return a multidimensional comparison. If no alternative is feasible or material context is unresolved, abstain. A caller must not present a comparative-only result as a definitive recommendation.

## 7. Required decision explanation

Every successful evaluation result carries:
1. Decision objective.
2. Input summary.
3. Source references and status.
4. Account context and its status.
5. Alternatives and feasibility.
6. Costs and benefits.
7. Opportunity cost.
8. Risk and uncertainty.
9. Criteria and explicit weighting status.
10. Confidence.
11. Reasoning.
12. Conditions that could change the result.

It additionally includes a deterministic calculation trace and limitations.

## 8. Initial regression scenario

The third-UW scenario (GT and BH owned; SM, PS, ILM candidates) is a regression fixture only. It intentionally marks candidate-specific mechanics, cost, and benefits unknown where no verified values are supplied. The expected result is comparison without a fabricated winner. It does not encode a permanent preference for any UW.

## 9. Implementation boundary

This standalone implementation consumes a versioned decision request. It does not parse SJI data, retrieve GKB claims, traverse REL, mutate canonical records, publish data, or connect to Samantha runtime. Those interfaces require separate verified contracts and approvals.

## 10. Change control

Any future numeric weighting, normalization, resource conversion, confidence calibration, or expanded integration requires a new policy version, explicit definitions and provenance, positive/negative/boundary/conflict/stale/dependency-failure tests, review against MasterPrompt and SOP, and Project Owner approval where required.

**Status note:** implementation files and standalone tests are supplied on the SDE branch. This does not mean SOP approval, upstream integration, end-to-end acceptance, or Samantha operational status.


## 11. Sensitivity analysis — contract v2

SDE supports optional one-factor-at-a-time analysis of source-supported numeric assumptions. Each range must target an existing numeric input in one alternative, preserve its unit and base value, and supply finite ordered low/base/high values. Benefit analysis reports incremental benefit ranges and the break-even baseline; cost analysis reports range width only in the original unit. Provenance status must be caller-declared `verified` or `supported` and must match a source reference/status entry in the request evidence manifest; SDE validates this in-request linkage but does not independently retrieve or authenticate upstream evidence.

Sensitivity requires complete context, validated account context, and sufficient evidence. Otherwise it returns a non-computable state. Sensitivity does not create numeric weights, utility, scalar scores, ranking, probabilities, cross-resource conversion, or changes to feasibility/selection. Request/result schemas and policy v2 define this capability; v1 schema artifacts remain available.
