const EFFECT_STATUSES = new Set(["supported", "hypothetical", "unknown"]);
const DIRECTIONS = new Set(["increase", "decrease", "target_range"]);
const CONSTRAINT_KINDS = new Set(["hard", "soft"]);
const REVERSIBILITY = new Set(["reversible", "partially_reversible", "irreversible", "unknown"]);

export function validateActionObjectiveContext(input) {
  const errors = [];
  const add = (path, code) => errors.push({ path, code });
  if (!isObject(input)) return { status: "invalid", errors: [{ path: "$", code: "object_required" }] };

  nonEmpty(input.decisionId, "$.decisionId", add);
  if (typeof input.observedAt !== "string" || !Number.isFinite(Date.parse(input.observedAt)) || !/^\d{4}-\d{2}-\d{2}T/.test(input.observedAt)) {
    add("$.observedAt", "iso_timestamp_required");
  }
  validateDuration(input.timeHorizon, "$.timeHorizon", add, false);

  const objectiveIds = new Set();
  const objectives = input.objectives;
  if (!isObject(objectives)) add("$.objectives", "object_required");
  else {
    for (const group of ["primary", "secondary", "longTerm"]) {
      if (!Array.isArray(objectives[group])) add(`$.objectives.${group}`, "array_required");
      else objectives[group].forEach((item, i) => validateObjective(item, `$.objectives.${group}[${i}]`, objectiveIds, add));
    }
  }

  const constraintIds = new Set();
  if (!Array.isArray(input.constraints)) add("$.constraints", "array_required");
  else input.constraints.forEach((item, i) => validateConstraint(item, `$.constraints[${i}]`, constraintIds, add));

  const metricIds = new Set();
  if (!Array.isArray(input.successMetrics)) add("$.successMetrics", "array_required");
  else input.successMetrics.forEach((metric, i) => {
    const path = `$.successMetrics[${i}]`;
    if (!isObject(metric)) return add(path, "object_required");
    uniqueId(metric.metricId, metricIds, `${path}.metricId`, add);
    nonEmpty(metric.name, `${path}.name`, add);
    nonEmpty(metric.unit, `${path}.unit`, add);
    if (!DIRECTIONS.has(metric.direction)) add(`${path}.direction`, "unsupported_direction");
    if (!["measurable", "not_yet_measurable"].includes(metric.measurementStatus)) add(`${path}.measurementStatus`, "unsupported_measurement_status");
    optionalFinite(metric.baseline, `${path}.baseline`, add);
    optionalFinite(metric.target, `${path}.target`, add);
    optionalFinite(metric.lowerBound, `${path}.lowerBound`, add);
    optionalFinite(metric.upperBound, `${path}.upperBound`, add);
    if (metric.direction === "target_range") {
      if (!Number.isFinite(metric.lowerBound) || !Number.isFinite(metric.upperBound) || metric.lowerBound > metric.upperBound) add(path, "valid_target_range_required");
    }
    validateDuration(metric.measurementWindow, `${path}.measurementWindow`, add, false);
    validateStringArray(metric.evidenceRefs, `${path}.evidenceRefs`, add);
    if (metric.measurementStatus === "measurable" && metric.target === undefined && metric.direction !== "target_range") add(path, "measurable_metric_requires_target");
  });

  const actionIds = new Set();
  if (!Array.isArray(input.actions)) add("$.actions", "array_required");
  else input.actions.forEach((action, i) => validateAction(action, `$.actions[${i}]`, metricIds, actionIds, add));

  return { status: errors.length ? "invalid" : "valid", errors };
}

function validateObjective(item, path, seen, add) {
  if (!isObject(item)) return add(path, "object_required");
  uniqueId(item.objectiveId, seen, `${path}.objectiveId`, add);
  nonEmpty(item.statement, `${path}.statement`, add);
  if (item.priorityLabel !== undefined) nonEmpty(item.priorityLabel, `${path}.priorityLabel`, add);
  validateStringArray(item.evidenceRefs, `${path}.evidenceRefs`, add);
}
function validateConstraint(item, path, seen, add) {
  if (!isObject(item)) return add(path, "object_required");
  uniqueId(item.constraintId, seen, `${path}.constraintId`, add);
  nonEmpty(item.statement, `${path}.statement`, add);
  if (!CONSTRAINT_KINDS.has(item.kind)) add(`${path}.kind`, "unsupported_constraint_kind");
  if (item.threshold !== undefined) optionalFinite(item.threshold, `${path}.threshold`, add);
  if (item.unit !== undefined) nonEmpty(item.unit, `${path}.unit`, add);
  validateStringArray(item.evidenceRefs, `${path}.evidenceRefs`, add);
}
function validateAction(action, path, metricIds, actionIds, add) {
  if (!isObject(action)) return add(path, "object_required");
  uniqueId(action.actionId, actionIds, `${path}.actionId`, add);
  for (const key of ["domain", "actionType", "target"]) nonEmpty(action[key], `${path}.${key}`, add);
  if (!isObject(action.currentState)) add(`${path}.currentState`, "object_required");
  if (!isObject(action.desiredState)) add(`${path}.desiredState`, "object_required");
  if (!Array.isArray(action.costs)) add(`${path}.costs`, "array_required");
  else action.costs.forEach((cost, i) => {
    const p = `${path}.costs[${i}]`;
    if (!isObject(cost)) return add(p, "object_required");
    nonEmpty(cost.resource, `${p}.resource`, add);
    nonEmpty(cost.unit, `${p}.unit`, add);
    if (cost.state === "unknown") {
      if (cost.amount !== undefined && cost.amount !== null) add(p, "unknown_cost_must_not_have_amount");
    } else if (cost.state === "known") {
      if (!Number.isFinite(cost.amount) || cost.amount < 0) add(`${p}.amount`, "known_cost_requires_nonnegative_finite_amount");
    } else add(`${p}.state`, "unsupported_cost_state");
  });
  if (!Array.isArray(action.effects)) add(`${path}.effects`, "array_required");
  else action.effects.forEach((effect, i) => {
    const p = `${path}.effects[${i}]`;
    if (!isObject(effect)) return add(p, "object_required");
    nonEmpty(effect.metricId, `${p}.metricId`, add);
    if (typeof effect.metricId === "string" && !metricIds.has(effect.metricId)) add(`${p}.metricId`, "unknown_metric_reference");
    if (!DIRECTIONS.has(effect.direction)) add(`${p}.direction`, "unsupported_direction");
    if (!EFFECT_STATUSES.has(effect.status)) add(`${p}.status`, "unsupported_effect_status");
    if (effect.value !== undefined) optionalFinite(effect.value, `${p}.value`, add);
    if (effect.unit !== undefined) nonEmpty(effect.unit, `${p}.unit`, add);
    validateStringArray(effect.evidenceRefs, `${p}.evidenceRefs`, add);
    if (effect.status === "supported" && (!Array.isArray(effect.evidenceRefs) || effect.evidenceRefs.length === 0)) add(p, "supported_effect_requires_evidence");
    if (effect.status === "unknown" && effect.value !== undefined) add(p, "unknown_effect_must_not_have_value");
  });
  validateDuration(action.duration, `${path}.duration`, add, true);
  validateStringArray(action.completionConditions, `${path}.completionConditions`, add);
  validateStringArray(action.evidenceRefs, `${path}.evidenceRefs`, add);
  if (!REVERSIBILITY.has(action.reversibility)) add(`${path}.reversibility`, "unsupported_reversibility");
  validateStringArray(action.risks, `${path}.risks`, add);
}
function validateDuration(value, path, add, allowUnknown) {
  if (!isObject(value)) return add(path, "duration_object_required");
  nonEmpty(value.unit, `${path}.unit`, add);
  if (allowUnknown && value.state === "unknown") return;
  if (value.state !== "known") return add(`${path}.state`, "unsupported_duration_state");
  if (!Number.isFinite(value.amount) || value.amount <= 0) add(`${path}.amount`, "positive_finite_duration_required");
}
function validateStringArray(value, path, add) {
  if (!Array.isArray(value)) return add(path, "array_required");
  value.forEach((item, i) => nonEmpty(item, `${path}[${i}]`, add));
}
function uniqueId(value, seen, path, add) {
  nonEmpty(value, path, add);
  if (typeof value !== "string" || !value.trim()) return;
  if (seen.has(value)) add(path, "duplicate_identifier");
  seen.add(value);
}
function nonEmpty(value, path, add) {
  if (typeof value !== "string" || !value.trim()) add(path, "nonempty_string_required");
}
function optionalFinite(value, path, add) {
  if (value !== undefined && !Number.isFinite(value)) add(path, "finite_number_required");
}
function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
