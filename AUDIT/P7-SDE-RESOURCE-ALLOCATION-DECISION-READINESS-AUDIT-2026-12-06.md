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


---

## 13. Follow-up audit — Economic affordability must be evaluated, not inherited

- Follow-up date: 2026-12-06
- Scope: SJI economic-data readiness and SDE economic evaluation/feasibility.
- Inspection status: Repository source, contracts, policy, and selected tests inspected. The Node.js test suite and evaluator were not executed in this follow-up.
- SJI protocol inspected at branch snapshot: `SJI`, file `SJI_PROTOCOL.md`, blob SHA `4dd0643fd03d3299f28a81701e44673529ca30d1`.
- SDE source/contracts inspected at branch snapshot: `SDE`; relevant blob SHAs are listed below.

### 13.1 Executive conclusion

The current inspected artifacts do not establish that SDE can make a valid SAVE versus SPEND NOW decision from player economics. SDE has useful request validation, evidence-reference checks, hard-constraint evaluation, multidimensional criteria, cost/benefit representation, opportunity-cost handling, and sensitivity analysis. However, the inspected evaluator does not itself calculate player balances, income rates, shortfalls, time-to-afford, or resource accumulation across the permitted saving horizon.

The central gap is a missing mandatory economic verification layer between account reconstruction and strategic evaluation. SDE can receive alternatives whose constraint checks have already been marked `pass`; checking that a referenced evidence item exists and is eligible does not independently prove that the player can afford the action.

**Auditor decision: NOT READY for verified economic resource-allocation decisions.** This is not a finding that all SDE functionality is absent. It is a scoped finding that economic affordability and saving-versus-spending capability are not established by the inspected implementation.

### 13.2 SJI upstream readiness

The inspected `SJI_PROTOCOL.md` explicitly says its implementation status is a behavioral requirement, not evidence that a parser, validator, schema registry, or runtime integration exists. Its operational-status rule says documentation alone is insufficient and SJI remains `DOCUMENTATION-ONLY / NOT VERIFIED` until parser, validator, schema/version registry, UAP representation, and runtime handoff are implemented and tested.

The protocol's intended handoff is sound: UAP/relevant account subset, processing and validation status, provenance, game/schema compatibility, missing/unknown/unsupported/invalid/conflicted fields, extraction limitations, and separation of raw, user-reported, and derived values. It also requires downstream analysis to use only suitably validated account fields and to disclose insufficient data.

But the protocol is not proof that these capabilities are implemented. Consequently, SDE must not infer economic readiness from the existence of the protocol or from an upstream `validated` label alone.

### 13.3 SDE feasibility is not economic affordability

Inspected source: `SDE/src/feasibility/check-feasibility.mjs`.

The function evaluates supplied constraint checks against supplied constraints and resolves evidence references. It distinguishes failed, unknown/indeterminate, and passing hard constraints. This is useful for validating declared conditions.

It does not calculate:
- Current available or reserved resource balances.
- Target cost shortfall.
- Net income after existing commitments.
- Coins earned per hour/day over a stated measurement window.
- Keys or Stones earned per Tournament run.
- Number of runs/days required to afford a target.
- Whether the target is reachable within the Coins 7-day or Keys/Stones 10-run horizon.
- The effect of spending now on later affordability or future income.

Therefore, a caller-provided `constraintChecks.status = pass` is not an economic proof. An evidence reference may be valid and eligible while the referenced evidence still does not establish affordability.

A further logic risk exists when a candidate has no applicable hard-constraint checks: a feasibility routine that sees no failed or unknown hard constraint can return a passing/feasible result without any economic test having been supplied. This is a vacuous-feasibility risk. The contract and evaluator should require explicit economic checks for resource-consuming decisions rather than treating an empty constraint set as proof of affordability.

### 13.4 Request contract does not require a complete economic packet

Inspected contract: `SDE/contracts/decision-request.v3.schema.json`, blob SHA `e93081c5ec6973de0d701423c0aec621a56293f5`.

The request requires `accountContext.owner` and `accountContext.status`; `facts` is optional. It does not require an economic-domain completeness declaration or mandatory balance, income, measurement-window, existing-commitment, shortfall, or time-to-afford fields.

Alternative `costs` carry resource, amount, unit, cost type, and provenance, but the amount schema permits number, string, or null. This supports representing incomplete information, but it does not guarantee that a resource decision has a computable cost. No required structure in the inspected request contract establishes a player-specific resource balance plus income rate and saving horizon.

The contract can therefore admit a structurally valid request that is insufficient to establish affordability. Schema validity must not be confused with economic sufficiency.

### 13.5 Evaluator calculates supplied benefit deltas, not player affordability

Inspected source: `SDE/src/evaluation/evaluate-decision-v3.mjs`.

The evaluator can calculate an incremental benefit from supplied baseline and expected values (expected minus baseline). It does not derive those values from the save, and it does not calculate the resource accumulation needed to purchase an alternative.

The inspected sensitivity implementation likewise varies supplied low/base/high assumptions. It does not discover income, calculate time-to-afford, or simulate a resource budget from account observations.

Thus the current components are downstream evaluators of prepared claims and assumptions, not a demonstrated economic-analysis engine.

### 13.6 Formula/calculation consistency gap

The request contract accepts a non-empty formula string for a known benefit. The inspected evaluator performs its defined baseline/expected calculation; the formula text is not itself executed as an arbitrary expression or proven equivalent to the calculation performed.

The unit test demonstrates the expected-minus-baseline case, but does not establish rejection of a deliberately mismatched formula string. This creates a traceability risk: the returned formula description may not accurately describe the operation used.

Required correction: replace free-form formula as the authoritative calculation definition with a finite, versioned calculation type or formula identifier, validate its parameters and units, execute that defined calculation, and emit a trace that can be independently reproduced. If free text remains for explanation, it must not override the executable calculation definition.

### 13.7 SAVE / SPEND NOW / PARTIAL SAVE assessment

The inspected SDE artifacts do not establish a dedicated economic comparison for these three strategies. Generic alternatives can represent them, but that alone does not ensure that the three options are constructed or compared using the same verified account state and economic assumptions.

| Required capability | Follow-up finding |
|---|---|
| Verify spend-now affordability | Not established |
| Calculate Coins time-to-afford within 7 days | Not found in inspected evaluator/contracts |
| Calculate Keys time-to-afford within 10 Tournament runs | Not found in inspected evaluator/contracts |
| Calculate Stones time-to-afford within 10 Tournament runs | Not found in inspected evaluator/contracts |
| Compare SAVE against SPEND NOW using opportunity cost | Fields exist; end-to-end economic calculation not established |
| Compute PARTIAL SAVE allocation | Not found in inspected evaluator |
| Recalculate future income after an intermediate upgrade | Not found |
| Return indeterminate when required income data is missing | General abstention exists; economic-specific completeness gate not established |

The saving horizons must be represented as machine-checkable decision constraints, not only narrative prompt instructions. These horizons are maximum evaluation windows, not automatic spend deadlines. Any proposal beyond the horizon requires explicit Player approval.

### 13.8 Required economic-analysis handoff

Before SDE evaluates a resource-consuming alternative, upstream analysis must provide a traceable economic packet for each relevant resource:

1. Current balance and timestamp/source.
2. Reserved or committed balance and known future obligations.
3. Target cost, unit, and source.
4. Net available income and its measurement window.
5. Income variability or confidence range where material.
6. Shortfall after available balance.
7. Time-to-afford or Tournament runs-to-afford.
8. Saving horizon and whether the target is reachable within it.
9. Prerequisites and competing resource uses.
10. Whether an intermediate purchase changes future income or the target cost.
11. Provenance for every material input and derived value.
12. Explicit unknown/conflicting/stale states.

SDE must verify the packet's structural and semantic sufficiency, resource/unit consistency, provenance eligibility, calculation trace, and horizon compliance. It must not accept a caller's `feasible` flag as a substitute for this verification.

### 13.9 Minimum economic calculation requirements

For a simple stable-income case, the calculation may begin with:

`shortfall = max(0, target_cost - available_balance)`

`time_to_afford = shortfall / net_income_per_time_unit`

For Tournament-derived resources:

`runs_to_afford = ceil(shortfall / net_resource_per_tournament_run)`

These are only valid when the income/rate assumptions are evidenced and applicable to the selected horizon. Existing spending, reserved balances, variability, and dynamic income must be considered. A static rate must not be assumed when evidence indicates material variation or an intervening upgrade changes the rate.

The calculation trace must record inputs, units, formula/calculation identifier, provenance, intermediate values, rounding rule, horizon comparison, and result. Unknown or conflicting material inputs must lead to `indeterminate` or a targeted clarification, not a fabricated numeric estimate.

### 13.10 Additional acceptance tests required

Add tests specifically proving economic sufficiency, not just request shape or hard-constraint status:

- ECO-01: Candidate is affordable from current available balance.
- ECO-02: Candidate becomes affordable within the Coins 7-day horizon.
- ECO-03: Candidate is not affordable within 7 days and cannot be marked horizon-feasible.
- ECO-04: Coins boundary exactly at 7 days.
- ECO-05: Keys target exactly at 10 Tournament runs.
- ECO-06: Keys target beyond 10 runs.
- ECO-07: Stones target exactly at 10 Tournament runs.
- ECO-08: Stones target beyond 10 runs.
- ECO-09: Missing income rate produces indeterminate, not feasible.
- ECO-10: Existing commitments/reserved balance reduce available balance.
- ECO-11: Variable income is represented with a supported range or explicit uncertainty.
- ECO-12: Intermediate upgrade changes future income and triggers recalculation.
- ECO-13: PARTIAL SAVE is explicitly constructed and compared with both extremes.
- ECO-14: A caller-supplied pass with no economic evidence cannot prove affordability.
- ECO-15: Empty hard-constraint list cannot silently prove economic feasibility for a resource-consuming action.
- ECO-16: Mismatched formula identifier/parameters are rejected.
- ECO-17: JSON observation conflicts with Player declaration and is not silently substituted.
- ECO-18: A valid evidence reference that does not prove the claimed balance/income is rejected for that economic claim.
- ECO-19: Calculation trace reproduces the returned amount and time/run estimate.
- ECO-20: Farming and Tournament impacts remain separately visible in the integrated comparison.

Run these at unit, contract, and end-to-end levels. Record runtime version, exact command, commit, test output, and fixture provenance. No PASS claim is allowed before execution.

### 13.11 Source artifact references for this follow-up

- `SJI/SJI_PROTOCOL.md` — blob `4dd0643fd03d3299f28a81701e44673529ca30d1`.
- `SDE/src/evaluation/evaluate-decision.mjs` — blob `931a529f6ba208f01a274086179e07f32fd20c6c`.
- `SDE/src/validation/validate-request.mjs` — blob `5d5b91a97383015853591a55792cede27cd1b9d9`.
- `SDE/src/validation/validate-result.mjs` — blob `2b10ba53944db2045b2213189598cfa22e26811a`.
- `SDE/src/validation/evidence-manifest.mjs` — blob `c811bdfa95fdc25e55f0b699a95b1beb81ce9065`.
- `SDE/src/sensitivity/analyze-sensitivity.mjs` — blob `d7f0b85fb1aa0e8441065dfb23d1370bec810e62`.
- `SDE/contracts/decision-request.v3.schema.json` — blob `e93081c5ec6973de0d701423c0aec621a56293f5`.
- `SDE/tests/unit/evaluate-decision.test.mjs` — blob `4b02773fbda2798f180d31a35865948d7f3b6cf0`.
- `SDE/tests/unit/validate-request.test.mjs` — blob `8e1345a1de0b9056e54ce639e597f8df4e63eb0a`.

### 13.12 Final follow-up assessment

SDE has a useful decision-evaluation foundation, but the inspected implementation does not prove that SAVE, SPEND NOW, or PARTIAL SAVE is evaluated against the player's actual economic capacity. SJI's inspected protocol also explicitly remains unverified as an implementation. The critical work is to establish a validated economic handoff and require SDE to verify affordability and horizon constraints before it can accept a resource-consuming alternative as feasible.

**Status remains NOT READY for economic resource-allocation decisions until the economic packet, affordability verification, horizon enforcement, calculation trace, and ECO acceptance tests are implemented and executed.**


---

## 14. Follow-up finding — CF/CPH decision must be evidence- and economy-gated

- Follow-up date: 2026-12-08
- Related acceptance case: `CF-ECON-REGRESSION-001` in P8.
- Status: AUDIT FINDING / REQUIRED DESIGN CHANGE / NOT IMPLEMENTED OR EXECUTED.

### 14.1 Specific failure mode

The CF/CPH discussion demonstrates that a plausible mechanical recommendation can still be invalid when the account's actual economic state and source values have not been reconstructed first. The failure sequence included premature cost characterization and Duration/Range prioritization before validating BattleHistory, CPH, base-versus-total Duration, Lab-level interpretation, and competing survival alternatives.

Required decision order: Observe → Validate → Reconstruct → Calculate → Evaluate → Compare → Recommend.

### 14.2 SDE must independently verify economic sufficiency

The inspected SDE evaluator and feasibility layer provide useful downstream decision machinery, but caller-supplied `constraintChecks.status = pass` is not proof of affordability. Provenance eligibility proves that a referenced item is available under the evidence policy; it does not prove that the referenced evidence supports the economic claim or that the arithmetic is correct.

For every resource-consuming alternative, SDE must require and verify:
- Observed balance, timestamp, source, and resource unit.
- Reserved/committed balance and known obligations.
- Candidate cost and version-applicable source.
- Net income rate, measurement window, sample quality, and uncertainty.
- Shortfall and time/run-to-afford calculation.
- Applicable saving horizon.
- Reproducible calculation trace.
- Explicit unknown/conflict/stale state handling.

A resource-consuming alternative with absent economic checks, an empty hard-constraint list, or only a caller-provided PASS must not be accepted as economically feasible. SDE must distinguish structurally valid evidence from semantically sufficient evidence for the exact claim.

### 14.3 Distinguish the economic quantities

`SpendableBalance = ObservedBalance - ReservedBalance`

`AffordableNow = SpendableBalance >= CandidateCost`

`FarmTimeEquivalent = CandidateCost / NetCPH`

`EconomicPaybackTime = CandidateCost / IncrementalCPH`

These quantities are not interchangeable. Farm-time equivalent estimates the time needed to generate an amount equal to a cost under a defined net income rate. Economic payback estimates recovery through incremental income and is UNKNOWN if incremental income is not evidenced. A generic Coins-per-hour rate does not prove that an upgrade pays for itself.

For CF Labs, Coin affordability and research-slot opportunity cost are separate dimensions. Do not convert Lab time to Coins or label a research as expensive without an explicit, supported comparison.

### 14.4 Required cross-module responsibilities

- SJI: validate and reconstruct account observations, BattleHistory, resource balances, units, timestamps, freshness, contradictions, and CPH evidence.
- GKB: supply versioned universal upgrade costs, research duration, formulas, and mechanics with provenance. Do not store Player-specific CPH as canonical knowledge.
- REL: explain conditional relationships among Duration, Cooldown, Range, Damage Reduction, modules, UW, and Battle Conditions. Do not invent survival benefit.
- SDE: independently validate economic packet completeness, recalculate affordability and time-to-afford, compare alternatives and opportunity costs, and abstain when material inputs are unknown.
- SOP: block unsupported priority recommendations while permitting clearly bounded partial analysis.
- AUDIT: retain decision trace and verify regression evidence.

### 14.5 Required acceptance delta

P8 test case `CF-ECON-REGRESSION-001` is the authoritative regression specification for this failure pattern. P7 ECO-01..ECO-20 remain required where applicable. The CF-specific assertions must additionally cover Duration reconstruction, Lab-level conflict handling, farming/Tournament separation, median versus mean, CPH sample quality, independent affordability, Coin versus Lab-slot cost, FarmTimeEquivalent versus EconomicPaybackTime, CF alternative comparison, and UNKNOWN survival benefit.

**Disposition:** P0 cross-module requirement. SDE remains NOT READY for economic resource-allocation decisions until independent affordability verification and its acceptance evidence are implemented and executed. The CF regression plan itself is PROPOSED, not a test result.



## 15. Implementation follow-up — 2026-12-09

**Status:** SDE economic feasibility and recovery calculations implemented in the SDE owner branch; synthetic regression suite PASS.

### Changes verified on SDE

- `SDE/src/feasibility/check-feasibility.mjs` independently calculates direct coin affordability from observed account coins minus reserved coins, then compares spendable coins with eligible GKB upgrade cost evidence.
- Caller-supplied constraint PASS does not override the independently calculated affordability result.
- Missing balance/reservation evidence, conflicting facts, invalid amounts, unregistered/ineligible provenance, or mismatched units produce INDETERMINATE rather than a positive feasibility result.
- `decision-request.v3.schema.json` and `validate-request-v3.mjs` now permit a separate `baselineProvenance` for measured CPH. SJI owns the account-specific baseline; GKB evidence supports the expected effect/formula.
- `evaluate-decision-v3.mjs` reports farm-time equivalent separately from incremental economic payback. Payback is calculated only for positive, source-supported incremental CPH. The existing decision-result v2 envelope is preserved for compatibility.

### Validation

- SDE Standalone Tests: **56/56 PASS**, GitHub Actions run 54, commit `6820fcc594a6277cc23a5eadf615f0843ee99317`.
- Synthetic coverage includes insufficient spendable coins despite caller PASS, missing reservations, non-coin opportunity cost, and distinct 2-hour farm-time-equivalent versus 4-hour incremental payback example.
- This is module-level synthetic acceptance, not a live CF account execution or end-to-end Samantha runtime test.

### Remaining boundary

SDE still relies on validated SJI facts and source-supported GKB costs/effects supplied in its request. It does not independently parse raw player JSON or execute an upstream GKB/SJI/REL runtime. Full CF Duration/Range/DR/Save comparison remains an end-to-end acceptance gate.


## 16. Follow-up implementation — official BattleHistory adapter and CF abstention — 2026-12-09

### SJI adapter

SJI now exposes adaptTheTowerSdkOfficialExport(parsedRoot), pinned to TheTowerSDK 0.14.1 commit 9a95672578fa064d71ddd54fad2ce5027a310b3a. It consumes the parsed root returned by the SDK official External Tools JSON decoder; it is not a private-save decoder and does not claim to parse raw bytes itself.

- Reads only live BattleHistory entries. Serialized _items requires a valid _size; stale backing-array capacity is ignored.
- Maps coinsEarned / coinsEarnedThisRound, realTime / realTimeThisRound / gameplayTimeThisRound, tier, battleDate, and boolean isTournament.
- Only explicit isTournament:false is classified as Farming; missing/non-boolean values remain UNKNOWN and are excluded.
- Preserves the raw parsed snapshot and save versionNumber; it does not equate that integer to a semantic game version.
- Projects an SDE v3 accountContext. It preserves reservedCoins as missing because the pinned SDK player-data field catalog has no such field.

### SDE CF regression

The SDE regression now compares CF Duration, CF Range, CF Damage Reduction, and Save/Defer against the same synthetic account/farming context. It rejects a direct cost whose GKB provenance is ineligible and abstains when CF cost/affordability or survival effects remain unknown.

### Validation

- SJI: 10/10 PASS, run 48122102048, commit 242cc71a2cbd29259de6cb1ca1168d71389264b8.
- SDE: 59/59 PASS, run 48122943681, commit 3405201c69ebb4e5cd480cab6d889dce8907cde3.
- SOP v1.8: appended the TowerSDK BattleHistory and CF source-eligibility gates.
- GKB: the four CF Lab claims remain EXTERNAL-UNVERIFIED, applicableGameVersion=null, and source-divergent. This is a deliberate block on economic claims, not a missing bypass.

### Decision

Synthetic module acceptance PASS; complete integrated runtime acceptance NOT PASSED. No live player export was supplied or parsed. Reserved coin observations, eligible CF costs, game-version resolution, and evidenced CF survival effects remain blockers.


## 16. Follow-up implementation verification — 2026-12-09

### SJI adapter hardening

- Numeric save values now accept the wrapper forms used by the pinned SDK's parsed-save readers (`__value`, `value__`, mantissa/exponent, and BigInt-compatible values).
- Tournament flags are normalized conservatively from boolean or numeric 0/1 values; all other forms remain UNKNOWN.
- Source-field attribution now records the actual alias selected, not merely the first possible alias.
- Successful adaptation carries the explicit `snapshotRef`; missing/blank snapshot identity is rejected rather than fabricating an SJI evidence reference.
- The adapter remains pinned to TheTowerSDK 0.14.1 / commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`. It accepts an already-decoded official-export root; it is not a private-save decoder.
- SJI intentionally rejects serialized BattleHistory lists with missing/invalid `_size`, stricter than the SDK helper's fallback to the backing array. This is a fail-closed safety choice to avoid treating unused capacity as played runs.

### Same-snapshot CF affordability regression

The cross-branch SDE test now uses the actual SJI adapter and CPH calculator, then sends the resulting account context into the SDE v3 evaluator. Synthetic-only reservation and candidate costs exercise the calculation:

| Alternative | Synthetic cost | Spendable coins | Independent result |
|---|---:|---:|---|
| CF Duration | 850,000,000 | 800,000,000 | INFEASIBLE |
| CF Range | 750,000,000 | 800,000,000 | FEASIBLE |
| CF Damage Reduction | 1,200,000,000 | 800,000,000 | INFEASIBLE |
| Save / Defer | 0 immediate | 800,000,000 | FEASIBLE |

The caller marks the paid alternatives PASS deliberately; SDE's independent calculation still rejects Duration and DR and accepts Range only for affordability. The test ends as `comparative_only` with no recommendation because survival effects and decision criteria remain UNKNOWN. The synthetic costs are test values only and are not claims about actual game costs.

### Current validation

- SJI: **12/12 PASS**, run `48124661902`, commit `ce10fa1969cf986f28e01fa101cc504e7c7e2fb2`.
- SDE: **59/59 PASS**, run `48124427955`, commit `7bff03b6ea2abde3be244d2200fecb8ca736632c`.
- GKB PR Regression, GRE Structural Metadata Inventory, and Origin/SDK Compatibility: **all SUCCESS** on GKB commit `57a701bf033b2415392667cbcad79c7e48f5ffd1`.

### Audit disposition

The SJI → SDE module handoff and same-snapshot synthetic affordability comparison are now exercised by CI. This is stronger than the prior uncertainty-only comparison, but it remains a synthetic module integration test. Actual GKB CF costs are still ineligible, the real account's reserved coin amount is not present in the pinned SDK field catalog, and CF survival effects remain unproven. No live account decision is authorized by this regression.


## 17. TowerSDK duration-reader parity follow-up — 2026-12-09

A further SJI adapter review found that BattleHistory duration conversion was locally implemented but did not fully preserve the pinned SDK's duration candidate selection rules. The adapter has now been aligned with the upstream `src/save/battle/duration.ts` logic, including raw-seconds, decoder-milliseconds, and .NET TimeSpan tick candidates, with the exact pinned source URL added to the adapter provenance list.

A regression covers 180,000 ms → 180 seconds, ordinary 3,600-second values, TimeSpan ticks, BigInt ticks, and explicit totalSeconds. This avoids silently drifting from the selected SDK decoder semantics.

- SJI current HEAD: `c17187c7b42dc58b8b2a4ff4653cfac1cdb6a621`.
- SJI CI: **13/13 PASS**, run `48129323010`.
- SDE cross-branch workflow rerun: **59/59 PASS**, run `48124427955`, attempt 2. Job log confirms it checked out exact SJI HEAD `c17187c7b42dc58b8b2a4ff4653cfac1cdb6a621` and passed the cross-branch SJI → SDE regression.
- This remains synthetic adapter validation. No official player export was supplied.


## 18. 2026-12-09 — Simplified Lab purchase decision rule (superseding clarification)

The player clarified that Lab purchase guidance must not depend on a full balance/reservation reconstruction or an economic-payback model. For this specific decision, compare the GKB Lab Coin price directly with the SJI farming rate from the ten newest eligible farming runs.

- Per-run CPH = CoinsEarned / RealTimeSeconds × 3600.
- Purchase CPH = arithmetic mean of up to the ten newest eligible farming-run CPH values (BattleHistory source order is newest-first).
- Purchase ratio = GKB Lab Coin cost / Purchase CPH.
- If ratio is **10× or higher**, suggest another priced Lab alternative; if none is available, advise deferring/reviewing rather than inventing an alternative.
- This ratio is a prioritization heuristic, not proof that the current wallet balance can pay the price and not an investment-payback calculation.
- A missing Purchase CPH or missing Lab cost makes this particular comparison unavailable, but must not block unrelated decision analysis.
- Provisional GKB costs with registered unverified source status may be used for explicitly provisional/hypothesis-based price comparisons. Preserve source status and disclose uncertainty; never relabel them verified.
- Coin reservations and wallet affordability are not inputs to this ten-run Lab price/CPH heuristic. Keep any separate wallet-affordability feature separate and optional.

Implementation recorded: SJI exposes coins_per_hour_10_run; SDE emits labPurchaseAssessment and accepts registered provisional GKB cost evidence for hypothesis evaluation. The assessment is guidance alongside the broader decision result; it does not assert strategic superiority from price alone.

Validation: SJI CI run 48132082594 passed **14/14**. SDE CI run for latest validator/test commit 70f1cbeb098ca773d7e08bca295442f7e9c73e99 is recorded separately after completion. No live player export was used; no end-to-end Samantha runtime is claimed.


### 18.1 Final CI confirmation

- SJI HEAD: 5a7e4323ad72b9824a5c505ec5a42cd71e346e7a — run 48132082594 **14/14 PASS**.
- SDE HEAD: c5f8686c05602ab1df5dfd20847b4fc8085cef0a — run 48133243973 **62/62 PASS**.
- The SDE test includes a cross-branch SJI → SDE handoff assertion for the ten-run CPH fact and the ≥10× alternative Lab suggestion.
- The SDE test also confirms an unverified GKB cost is accepted as a provisional hypothesis while feasibility remains indeterminate; this does not convert that cost into a verified fact or falsely declare it affordable.
- These are CI/synthetic results only. No real player export, live Samantha workflow, or production acceptance is claimed.


### 18.2 Recency ordering correction and final rerun

TowerSDK source confirms it reads the serialized BattleHistory live list but does not document that the list is newest-first. SJI therefore must not assume array order represents recency. It now sorts the purchase window by the actual BattleHistory battleDate field when all eligible runs have valid dates; otherwise it preserves source order but marks ordering as source_order_unverified. Snapshot/import time is not substituted for a run's battle date.

- SJI HEAD 320675bd8e167c38f10211a5ebaf5013e7cb7146: run 48134058668, **14/14 PASS**.
- SDE HEAD 819ae48c55554b23c907ba6f7fd0fb28bb244f39: rerun 48133792482, **62/62 PASS**. Job log confirms it checked out exact SJI HEAD 320675bd8e167c38f10211a5ebaf5013e7cb7146.
- Where BattleHistory dates are absent, the CPH result is explicitly marked ordering-unverified; the recommendation remains a provisional hypothesis rather than a false claim of exact recency.


### 18.3 Objective-driven Lab detection and current SDE head

SDE now detects a Lab-purchase decision from the request objective and evaluates the priced Coin alternatives supplied for that Lab decision, even when the individual Lab name does not contain the word “Lab”. Explicit Lab category/domain/label metadata is also accepted. SDE CI run 48134713574 passed **62/62** on HEAD cd954587cef9f20461df8aa7d09ddb27b64aa4f3; its job log confirms checkout of SJI HEAD 320675bd8e167c38f10211a5ebaf5013e7cb7146.

Important integration boundary: SDE consumes GKB-sourced cost records included in the decision request; this change does not make the standalone SDE process fetch the GKB branch itself. Samantha's upstream request-construction/runtime bridge must still read the current applicable Lab records from GKB and pass them through. That live bridge remains an acceptance item.
