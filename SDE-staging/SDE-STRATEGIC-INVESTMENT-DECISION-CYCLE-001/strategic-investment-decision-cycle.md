# Strategic Investment Decision Cycle — General SDE Specification

**Document ID:** SDE-SIDC-SPEC-001  
**Version:** 0.1.0-draft  
**Date:** 2026-12-10  
**Status:** Staging specification; not an approved owner-branch contract or policy.

## 1. Purpose
SDE should answer a broader question than “which upgrade should be purchased?”:

> Which available investment action or package best contributes to the player's declared development objectives, given validated account state, supported game knowledge, dependencies, resource constraints, uncertainty, and measurable outcomes?

An upgrade is one kind of action. The model must also represent saving, waiting, deferring, rescheduling, changing configuration, and taking no action.

This specification extends the current SDE design conceptually. It does not replace Decision Request v3, Decision Result v2, or Evaluation Policy v2.

## 2. Operating cycle
1. **OBSERVE — establish facts.** Collect account facts, player declarations, relevant mechanics, costs, evidence, source status, freshness, and conflicts.
2. **INTERPRET — understand objectives.** Separate primary objectives, secondary objectives, hard constraints, long-term objectives, time horizon, and measurable success metrics.
3. **RECONSTRUCT — build the action model.** Represent candidate actions, packages, prerequisites, supporting actions, completion conditions, and typed dependencies.
4. **CALCULATE — establish feasibility and projections.** Compute affordability separately from strategic value. Preserve each resource unit. Project only when formulas, inputs, and assumptions are supported.
5. **EVALUATE — assess contribution.** Evaluate the existing nine criteria and declared success metrics, keeping direct observed effects separate from hypothetical or inferred effects.
6. **COMPARE — examine alternatives.** Compare individual actions, complete packages, sequences, and a no-action/save/wait/defer baseline. Use Pareto dominance only for comparable, evidence-backed dimensions.
7. **DECIDE — express the action.** Keep evaluator status separate from player action. State rationale, conditions, confidence, unresolved evidence, and limitations.
8. **LEARN — measure outcomes.** Compare predicted and observed results, record confounding changes, and feed qualified observations into a later OBSERVE cycle.

The cycle is iterative. New evidence can change the objective model, package graph, feasibility, or evaluation.

## 3. Objective hierarchy
A decision context should eventually support:
- primaryObjectives[]: principal target or outcome;
- secondaryObjectives[]: supporting outcomes;
- hardConstraints[]: conditions that must not be violated;
- longTermObjectives[]: durable development direction;
- successMetrics[]: metric, unit, baseline, target, observation method, time window, and evidence reference;
- timeHorizon: the period over which costs and outcomes are evaluated.

A player-declared goal is a valid declaration of intent, not proof of an account fact or game mechanic. SJI remains the owner of account observations. GKB remains the owner of universal game knowledge. Evidence status must be represented independently from source type.

Conflicting objectives must remain visible. Do not invent weights or silently convert a multi-objective decision into one scalar.

## 4. Evidence model
Every material input should carry stable evidence identifier/reference, subject and value, unit, evidence type and owning module, provenance and source status, observation/publication time, applicable game/version/context, freshness, validation state, and conflict/limitation references.

Suggested states include verified, supported, unverified, unknown, missing, conflicting, stale, and unsupported. These are not interchangeable. A player declaration can be authoritative for the player's stated preference while remaining unverified as a game/account fact.

## 5. Investment action and package model
Each action should identify actionId, domain, action type, target, current and desired state, prerequisites and supporting actions, direct and supporting costs, expected effects and affected metrics, completion conditions, duration/time requirements, evidence references, reversibility, and known risks.

Typed relationships:
- REQUIRES: mandatory prerequisite; included in dependency closure.
- SUPPORTS: optional supporting relationship; not automatically included.
- ENABLES: establishes access to a capability; only mandatory when expressed as a prerequisite.
- ENHANCES: modifies an effect; not automatically a prerequisite.
- CONFLICTS_WITH: alternatives cannot be selected together unless explicitly resolved.
- REPLACES: supersession/replacement relation.
- PRODUCES: action-to-outcome relation.
- DEPENDS_ON: conditional relation; must be resolved into explicit conditions before package closure.

The staging prototype currently implements only REQUIRES closure. Conditional dependencies and other relation semantics remain future work.

## 6. Resource and time accounting
Affordability and strategic desirability are separate questions.

- Feasibility: feasible | infeasible | indeterminate, based on hard constraints and evidence-backed spendable resources.
- Strategic evaluation: favorable | unfavorable | mixed | indeterminate, based on objective contribution and the approved evaluation method.

Do not collapse these into one result.

Resource dimensions may include Stones, Coins, Gems, Cells, module shards, reroll shards, lab slots, research time, player time, and other supported resources. Costs are grouped only when both resource identity and unit match. Do not add or convert unlike resources without a separately approved and evidenced exchange model.

Unknown prerequisite costs remain explicit and make the affected package total indeterminate. Known subtotals may be displayed, but must not be mislabeled as complete totals.

## 7. Projections and scenarios
A future projection layer may support conservative, expected, and optimistic scenarios only when each scenario's assumptions and source references are explicit. Unknown values remain UNKNOWN; do not infer ranges.

Projection inputs should distinguish current observed resource income, incremental income after the action, periodic income, competition-dependent income, costs/reservations/commitments, action duration and research time, target milestone, and time horizon.

Sensitivity analysis already exists in current SDE as a bounded one-factor-at-a-time feature. It is not equivalent to a general cash-flow, multi-resource, or dependency-aware projection engine.

## 8. Alternatives and comparison
Every decision should consider a defensible baseline such as NO_ACTION, SAVE, WAIT, or DEFER. These may be explicit alternatives with their own costs, benefits, constraints, and opportunity costs. Waiting is not automatically optimal; its opportunity cost should be explained when evidence supports it.

Pareto comparison may remove a dominated alternative only if all compared dimensions are relevant and comparable, units and directionality are explicit, evidence quality is sufficient, one alternative is no worse in every compared dimension and strictly better in at least one, and no hard constraint or uncertainty invalidates the conclusion.

Non-dominated alternatives remain candidates. No arbitrary weighted sum, rank score, or hidden tie-break is introduced.

## 9. Decision output
Keep two independent axes.

**Evaluation status** (existing vocabulary):
- recommendation
- comparative_only
- abstained
- invalid_input

**Action recommendation** (proposed separate vocabulary):
- SAVE
- SPEND_NOW
- PARTIAL_SAVE
- DEFER
- INDETERMINATE

Action recommendation is optional and must be absent or INDETERMINATE when evidence does not support an action. Do not replace the existing evaluation status enum with action labels. A recommendation status does not necessarily mean spending; the recommended alternative could be SAVE or DEFER.

The final explanation should include objectives, context, alternatives/packages, complete and unknown costs, benefit baseline and delta, opportunity costs, risks, evidence, feasibility, strategic assessment, confidence, conditions that could change the result, and calculation trace.

## 10. Outcome feedback
An outcome record should contain decision and alternative/package identifiers, decision timestamp and account-context reference, predicted metric values/ranges and measurement window, actual metric observations and evidence, player-reported action completion, other changes during the window (modules, perks, tournament conditions, build, labs, etc.), expected-versus-actual difference, confidence in measurement, and attribution classification.

A purchase record is not an outcome. A before/after change alone does not establish causation. Feedback must distinguish observed correlation from supported causal attribution and avoid training a causal rule from confounded observations.

## 11. Relationship to current SDE contracts
No contract change is made in this task. Active request v3 and result v2 remain authoritative on the owner branch. Any future mapping should be additive and versioned separately. The current result status remains distinct from any future actionRecommendation field.

A staged capability must not be presented as active in the SDE owner-branch evaluator until separately authorized implementation, compatibility review, regression tests, and owner-branch validation are completed.

## 12. Staged implementation sequence
1. Dependency package reconstruction — bounded prototype now staged.
2. Action/effect model and objective metrics — draft staged in action-objective-model.md with a structural validator and synthetic example; integration mapping remains pending.
3. Resource/time projection — only with validated formulas and scenario assumptions.
4. No-action alternatives and Pareto comparison — comparable dimensions only; no scalar score.
5. Outcome feedback — measurement and causal-attribution guardrails.
6. Contract integration — separate versioning and compatibility tests.
7. Operational acceptance — prove the actual ChatGPT + GitHub workflow; no third runtime environment.

## 13. Non-goals and prohibited shortcuts
- Rebuilding the existing evaluator.
- Taking ownership of SJI parsing, GKB knowledge, REL traversal, or SOP governance.
- Numeric weights or a universal utility score without a separately approved model.
- Cross-resource exchange rates without evidence and approval.
- Treating missing/unknown values as zero.
- Automatically turning SUPPORTS into a mandatory dependency.
- Treating a projection as a fact or a scenario as a probability.
- Treating correlation as causal proof.
- Claiming Samantha is operational because a staging test passes.
