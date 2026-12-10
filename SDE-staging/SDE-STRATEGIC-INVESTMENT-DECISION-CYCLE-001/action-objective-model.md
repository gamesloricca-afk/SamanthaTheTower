# Action & Objective Model — Staging Design

**Document ID:** SDE-AOM-001  
**Version:** 0.1.0-draft  
**Status:** Staging design; not an owner-branch contract.

## 1. Purpose and boundary
Define a reusable, domain-neutral representation of player objectives, measurable success criteria, candidate actions, action effects, and evidence references. The model supplies typed context for later dependency, projection, evaluation, and feedback phases. It does not calculate strategic value, affordability, projections, recommendations, or causal attribution.

## 2. Ownership and evidence boundaries
- Player declarations own intent: objectives, priorities, constraints, target values, and time horizon.
- SJI remains authoritative for account-state observations.
- GKB remains authoritative for general game mechanics and supported cost/effect knowledge.
- SDE consumes evidence references and evaluates decisions; it must not silently promote a declaration into a verified account fact.
- Evidence quality/status is separate from evidence type and source owner.

## 3. Objective context
A decision context contains:
- `decisionId`: stable identifier for this decision.
- `observedAt`: ISO-8601 timestamp for the context snapshot.
- `timeHorizon`: positive duration and explicit unit.
- `objectives.primary[]`: principal player goals.
- `objectives.secondary[]`: supporting player goals.
- `objectives.longTerm[]`: durable development goals.
- `constraints[]`: declared constraints; hard constraints must be explicit.
- `successMetrics[]`: measurable outcomes with unit, baseline, target, direction, observation window, and evidence references.

Objective entries carry `objectiveId`, `statement`, optional `priorityLabel` (player-declared only), and evidence references where relevant. Priority labels are descriptive and are not numeric weights.

A success metric uses `metricId`, `name`, `unit`, `direction` (`increase`, `decrease`, or `target_range`), optional baseline and target values, optional lower/upper bounds for target ranges, `measurementWindow`, and evidence references. A metric without a baseline or target remains structurally valid when marked `measurementStatus: "not_yet_measurable"`; the validator does not invent values.

## 4. Action model
Each candidate action contains:
- `actionId`, `domain`, `actionType`, and `target`;
- `currentState` and `desiredState` (descriptive state objects);
- `costs[]` with resource, unit, and either a known non-negative amount or explicit unknown state;
- `effects[]` describing the affected metric, direction, value/unit when known, effect status, and evidence references;
- `duration` with amount/unit/status;
- `completionConditions[]`;
- `evidenceRefs[]`;
- `reversibility` and `risks[]`.

The model intentionally does not enumerate every game domain or upgrade. Domain and action type are non-empty identifiers, allowing new game-specific values without changing the generic model. Domain-specific registries may be added only under separate scope.

## 5. Effects and unknowns
Effect status is one of `supported`, `hypothetical`, or `unknown`. Supported effects require at least one evidence reference. Hypothetical effects must be clearly labelled and must not be presented as measured outcomes. Unknown effects carry no fabricated numeric value. Values are not converted across units.

## 6. Constraints
A constraint has `constraintId`, `statement`, `kind` (`hard` or `soft`), optional subject/threshold/unit, and evidence references. A player-declared hard constraint is a decision rule supplied by the player, not proof that the account currently satisfies it. Feasibility requires a separate check against eligible account evidence.

## 7. Validation and non-goals
The staging validator checks structural consistency, identifiers, enum values, references, finite non-negative amounts where applicable, timestamp/duration shape, and metric/effect linkage. It does not verify evidence authenticity, source freshness, game mechanics, formula correctness, feasibility, objective compatibility, or action desirability.

No scalar objective score, numeric priority weight, resource exchange rate, forecast, Pareto result, action recommendation, or causal claim is produced.

## 8. Example
The synthetic example in `examples/action-objective-context.example.json` illustrates a declared farming objective, a coins-per-hour metric, a resource constraint, and a candidate action with one evidence-linked effect. All identifiers and values are illustrative only.

## 9. Next integration gates
1. Map model fields to existing Decision Request v3 without changing that contract.
2. Identify any fields that cannot be represented; propose a separately versioned additive contract only if required.
3. Validate SJI/GKB evidence references against their actual contracts before integration.
4. Add projection and outcome schemas only in separately scoped work.
5. Obtain authorization before promotion to the SDE owner branch.
