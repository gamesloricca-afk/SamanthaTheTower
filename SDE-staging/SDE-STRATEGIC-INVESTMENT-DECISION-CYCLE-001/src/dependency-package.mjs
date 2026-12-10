const EDGE_TYPES = new Set([
  "REQUIRES", "SUPPORTS", "ENABLES", "ENHANCES",
  "CONFLICTS_WITH", "REPLACES", "PRODUCES", "DEPENDS_ON"
]);

/**
 * Reconstruct the mandatory action package for a target action.
 * Edge direction: { from: dependentActionId, to: prerequisiteActionId,
 * type: "REQUIRES" }. Only REQUIRES edges enter the mandatory closure.
 * Costs aggregate by exact (resource, unit) pair; unknown costs are never
 * coerced to zero and unlike resources/units are never combined.
 */
export function buildDependencyPackage({ targetActionId, actions, dependencies = [] } = {}) {
  if (typeof targetActionId !== "string" || !targetActionId.trim() || !Array.isArray(actions) || !Array.isArray(dependencies)) {
    return invalid("invalid_input_shape");
  }

  const actionById = new Map();
  for (const action of actions) {
    if (!action || typeof action.id !== "string" || !action.id.trim() || actionById.has(action.id)) {
      return invalid("missing_or_duplicate_action_id");
    }
    if (action.costs !== undefined && !Array.isArray(action.costs)) return invalid("action_costs_must_be_array");
    actionById.set(action.id, action);
  }
  if (!actionById.has(targetActionId)) return invalid("target_action_not_found");

  const requires = new Map([...actionById.keys()].map(id => [id, []]));
  const excludedRelationships = [];
  for (const edge of dependencies) {
    if (!edge || !EDGE_TYPES.has(edge.type) || !actionById.has(edge.from) || !actionById.has(edge.to)) {
      return invalid("invalid_dependency_edge");
    }
    if (edge.type === "REQUIRES") requires.get(edge.from).push(edge.to);
    else excludedRelationships.push({ from: edge.from, to: edge.to, type: edge.type, packageEffect: "not_mandatory" });
  }

  const state = new Map();
  const ordered = [];
  const visit = id => {
    if (state.get(id) === "visiting") return false;
    if (state.get(id) === "visited") return true;
    state.set(id, "visiting");
    for (const prerequisiteId of requires.get(id)) {
      if (!visit(prerequisiteId)) return false;
    }
    state.set(id, "visited");
    ordered.push(id);
    return true;
  };
  if (!visit(targetActionId)) return invalid("required_dependency_cycle");

  const totals = new Map();
  const unresolvedCosts = [];
  for (const actionId of ordered) {
    const action = actionById.get(actionId);
    for (const [index, cost] of (action.costs ?? []).entries()) {
      if (!cost || typeof cost.resource !== "string" || !cost.resource.trim() || typeof cost.unit !== "string" || !cost.unit.trim()) {
        return invalid("cost_resource_and_unit_required");
      }
      const key = JSON.stringify([cost.resource, cost.unit]);
      if (!totals.has(key)) totals.set(key, {
        resource: cost.resource, unit: cost.unit, knownSubtotal: 0,
        unknownCount: 0, status: "complete", actionIds: []
      });
      const total = totals.get(key);
      if (!total.actionIds.includes(actionId)) total.actionIds.push(actionId);
      if (cost.state !== undefined && !["known", "unknown"].includes(cost.state)) {
        return invalid("unsupported_cost_state");
      }
      if (cost.state === "unknown" || cost.amount === null || cost.amount === undefined) {
        total.unknownCount += 1;
        total.status = "indeterminate";
        unresolvedCosts.push({ actionId, costIndex: index, resource: cost.resource, unit: cost.unit, state: "unknown" });
      } else if (typeof cost.amount !== "number" || !Number.isFinite(cost.amount) || cost.amount < 0) {
        return invalid("cost_amount_must_be_nonnegative_finite_or_unknown");
      } else {
        total.knownSubtotal += cost.amount;
      }
    }
  }

  return {
    status: unresolvedCosts.length ? "indeterminate" : "complete",
    targetActionId,
    requiredActionOrder: ordered,
    requiredActionIds: ordered,
    costsByResourceUnit: [...totals.values()],
    unresolvedCosts,
    excludedRelationships,
    rules: {
      dependencyClosure: "REQUIRES_only",
      prerequisiteOrder: "before_dependent",
      sharedPrerequisites: "included_once",
      resourceAggregation: "exact_resource_and_unit_only",
      unknownCostHandling: "preserve_unknown_and_mark_indeterminate",
      recommendation: "not_evaluated"
    }
  };
}

function invalid(reason) {
  return {
    status: "invalid", reason, targetActionId: null,
    requiredActionOrder: [], requiredActionIds: [],
    costsByResourceUnit: [], unresolvedCosts: [], excludedRelationships: [],
    rules: {
      dependencyClosure: "REQUIRES_only",
      resourceAggregation: "exact_resource_and_unit_only",
      recommendation: "not_evaluated"
    }
  };
}
