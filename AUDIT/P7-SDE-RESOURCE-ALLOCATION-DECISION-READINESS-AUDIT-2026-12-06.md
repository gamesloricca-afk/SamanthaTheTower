# P7 — SDE Decision Readiness & Resource Allocation Audit

- Task ID: P7-SDE-RESOURCE-ALLOCATION-DECISION-READINESS-AUDIT-2026-12-06
- Date: 2026-12-06
- Repository: gamesloricca-afk/SamanthaTheTower
- Report branch: AUDIT
- Owner area: SDE, with upstream SJI/account-analysis dependency
- Status: Requirements and recorded implementation-gap assessment; no SDE implementation changed or executed.

## 1. Executive finding

Samantha must explicitly decide between saving resources for a stronger target and spending immediately on an available upgrade. A third alternative, partial saving, must also be evaluated. The best theoretical upgrade may be unaffordable, may require waiting, or may sacrifice a more valuable near-term opportunity.

The P4 audit found SDE to be documentation/specification-only in the inspected SDE branch snapshot: no executable source, machine-readable contracts, fixtures, tests, or verified runtime integration were found in that inspected tree. A later inspection in this project conversation found SDE v3 contracts and evaluator artifacts. The two inspection snapshots must not be conflated: this P7 report uses the later v3 findings as current recorded evidence and preserves the older P4 result as historical context.

The later SDE artifacts demonstrate stronger contracts and evaluation concepts, but do not prove the full account-economy decision workflow. This report is a specification and acceptance target, not a claim of current SDE capability.

## 2. Evidence boundary and source references

Existing audit:
- AUDIT/P4-SDE-AUDIT-2026-12-03.md (blob SHA a0bbf08cff4d44641f6799e705b40339534666ec).
- AUDIT/MasterPrompt.md (blob SHA de1bce65266864127f454c1c0badcb497d985dc9).
- Updated main/SamanthaClientPrompt.md, commit 4dca3d58284c37ddebd7dd18ed6066112c54c152.

Later SDE v3 artifacts inspected in the current project conversation:
- SDE/README.md.
- SDE/package.json.
- SDE/src/index.mjs.
- SDE/src/validation/validate-request-v3.mjs.
- SDE/src/evaluation/evaluate-decision-v3.mjs.
- SDE/src/feasibility/check-feasibility.mjs.
- SDE/contracts/decision-request.v3.schema.json.
- SDE/contracts/decision-result.v2.schema.json.
- SDE/policies/evaluation-policy.v2.json.
- SDE/src/sensitivity/analyze-sensitivity.mjs.
- Selected evaluator, feasibility, and request-contract tests.

Recorded later findings:
- Node.js >=20 is required.
- SDE consumes a pre-prepared decision request; it does not read save JSON, fetch GKB, run REL, or connect itself to Samantha runtime.
- Request contract v3.0.0, result contract v2.0.0, and evaluation policy 2.0.0 were present in the inspected artifact set.
- Hard constraints, feasibility states, evidence provenance, multidimensional criteria, cost/opportunity-cost separation, benefit baseline comparison, sensitivity low/base/high, and abstention concepts exist.
- SDE does not calculate account CPH, Cells/hour, resource balances, income, time-to-afford, or competing resource demands from raw account data.
- The validator's known account-fact owner policy was recorded as allowing SJI only, while evidence schema owner values also included user; this conflicts with Player-Declared Authority unless declarations are modeled separately.
- accountContext requiring owner/status does not prove complete account reconstruction.
- Formula strings were not enforced against the actual benefit calculation.
- Current policy disallows numeric weights, scalar score, normalization, and arbitrary resource conversion; multiple feasible alternatives can remain comparative-only.
- The inspected test set did not establish CPH affordability, Cells/hour, Tournament Stone income, complete account reconstruction, or saving-versus-spending behavior.
- The actual JS evaluator and end-to-end flow were not executed during the recorded audit.

## 3. Decision responsibility boundary

SJI owns account ingestion and observed data. Upstream account analysis must reconstruct the account and prepare economic and strategic alternatives. SDE evaluates those alternatives.

SDE must not pretend to parse raw save JSON, infer unprovided balances or income, treat an account status flag as proof of complete analysis, silently replace Player declarations with JSON observations, assume theoretical benefits are affordable, or claim runtime execution without evidence.

Required sequence:
SJI → Account Reconstruction → Economy Analysis → Farming/Tournament Analysis → Candidate Construction → SDE → Integrated Plan.

## 4. Mandatory resource decision model

For every material recommendation involving Coins, Keys, or Stones, upstream analysis must construct:
1. SAVE: withhold expenditure for a specific higher-value target.
2. SPEND NOW: buy the best currently affordable candidate.
3. PARTIAL SAVE: spend a portion while preserving progress toward a stronger target.

The comparison must use the Player's actual account, objectives, income, prerequisites, and competing demands.

### 4.1 Saving horizon limits

- Coins: maximum 7 days.
- Keys: maximum 10 Tournament runs.
- Stones: maximum 10 Tournament runs.

These are maximum evaluation horizons, not mandatory spend deadlines. Saving beyond the limit requires explicit Player approval. If the target cannot be reached or is not worthwhile within the limit, present alternatives; do not fabricate attainability.

### 4.2 Required candidate data

Each alternative must carry:
- Candidate/action identifier and description.
- Resource type and amount.
- Current balance.
- Verified income rate and measurement period.
- Cost and prerequisites.
- Resource shortfall.
- Estimated time or Tournament runs to affordability.
- Baseline account condition.
- Expected incremental benefit and calculation method.
- Farming impact.
- Tournament impact.
- Opportunity cost.
- Risks, assumptions, uncertainty, and evidence.
- Player preference constraints.
- Whether income changes during the saving period.

A target must not be evaluated as if income is static when an intervening upgrade would materially change income.

## 5. Feasibility and affordability

Feasibility must distinguish:
- Affordable now.
- Affordable within the permitted saving horizon.
- Not affordable within the horizon.
- Indeterminate due to missing or unreliable income/cost data.
- Blocked by prerequisites or Player constraints.

For Coins, time-to-afford requires a defensible income/spending model over no more than seven days. If income is variable, state the model and uncertainty.

For Keys and Stones, acquisition estimates must use observed Tournament run counts/income where available. Do not assume fixed per-Tournament income unless supported by Player history or a verified applicable rule.

Do not treat a candidate as feasible merely because an upstream boolean says pass if economic evidence is missing or invalid.

## 6. Comparative value and opportunity cost

Compare resulting account states, not only nominal item costs.

Show:
- Benefit received by spending immediately.
- Additional benefit gained by waiting for the saving target.
- Benefit lost during the waiting period.
- Upgrade opportunities delayed by immediate spending.
- Whether partial allocation preserves progress toward the stronger target.
- How each alternative changes future income and resource flexibility.
- Farming and Tournament consequences.

Avoid arbitrary conversion among Coins, Keys, Stones, Lab time, gems, or other unlike resources. Preserve separate dimensions unless a formally supported model defines the comparison.

## 7. Decision outcomes

SDE should support:
- SAVE.
- SPEND NOW.
- PARTIAL SAVE.
- DEFER.
- PLAYER CHOICE.
- INDETERMINATE.

A forced single winner is inappropriate when evidence is insufficient, alternatives have materially incomparable benefits, Player objective/risk preference determines the choice, or results are sensitive to uncertain income/mechanics.

Explain what evidence or preference would change the decision.

## 8. SDE contract implications

Request/result contracts should represent:
- Player objective and preference.
- Separate Player declarations and JSON observations.
- Validated account context and domain completeness.
- Resource balances, rates, measurement windows, and provenance.
- Candidate alternatives and prerequisites.
- Cost and benefit with units and calculation traces.
- Saving horizon and acquisition estimate.
- Opportunity costs and cross-mode effects.
- Hard constraints, risks, unknowns, and sensitivity.
- Abstention or indeterminate outcome.

The result must preserve separate resource dimensions and explain its rationale. The formula field must be consistent with the actual calculation, not merely a non-empty descriptive string.

Preserve the current avoidance of unsupported scalar scoring and arbitrary resource conversion. Explainable multidimensional comparison is preferable to an invented universal score.

## 9. Farming and Tournament decision dimensions

Each alternative must be evaluated for Farming (CPH, Cells/hour, run efficiency, survival, progression) and Tournament (wave/placement, survival/damage/control, Stone income, consistency).

Classify impact as both modes, Farming-primary, Tournament-primary, trade-off, or low/uncertain. An upgrade that improves one mode while materially harming the other must disclose that trade-off.

## 10. Testing requirements

Tests must cover:
1. SAVE beats SPEND NOW when incremental benefit justifies waiting.
2. SPEND NOW wins when delay opportunity cost is greater.
3. PARTIAL SAVE beats both extremes where split allocation is superior.
4. Target reachable within the Coins horizon.
5. Target not reachable within seven days.
6. Keys target at and beyond ten Tournament runs.
7. Stones target at and beyond ten Tournament runs.
8. Variable income changes after an intermediate upgrade.
9. Competing resource uses and prerequisites.
10. Missing CPH, Cells/hour, or Stone income produces indeterminate/measurement request.
11. Contradictory Player declaration and JSON observation.
12. Unaffordable candidate rejected even if strategic value is high.
13. Baseline/expected benefit formula consistency.
14. Sensitivity to low/base/high assumptions.
15. Player preference produces PLAYER CHOICE where appropriate.
16. Farming and Tournament impacts reported separately.
17. No arbitrary resource conversion or unsupported scalar ranking.
18. Deterministic results and reproducible calculation traces.

## 11. Recommendations

- Preserve SDE as a downstream decision evaluator.
- Require upstream economic analysis to calculate affordability and time-to-afford from evidence.
- Extend request/result contracts to carry saving, immediate-spending, and partial-saving alternatives.
- Make horizon limits explicit and machine-validated.
- Keep Player declarations separate from JSON observations.
- Enforce consistency between benefit formula and computed result.
- Preserve multidimensional criteria and abstention; do not invent scalar scores.
- Add targeted unit, contract, regression, and end-to-end tests.
- Do not mark SDE operational until the actual evaluator and handoff are executed and acceptance evidence is recorded.

## 12. Closure criteria

This capability is ready only when SJI and upstream analysis provide traceable decision context; resource balances, income, costs, and prerequisites are evidenced; saving horizons are enforced; SAVE/SPEND NOW/PARTIAL SAVE are compared; Farming and Tournament effects are evaluated separately; opportunity cost and dynamic income are modeled; missing/contradictory evidence triggers abstention or clarification; calculations are reproducible; tests pass in a verified environment; and the Player receives rationale and conditions that could change the decision.

Final assessment: Saving-versus-spending is explicit in the client prompt and audit specification. SDE's ability to perform it remains unverified and depends on decision-ready upstream context plus contract and test work.
