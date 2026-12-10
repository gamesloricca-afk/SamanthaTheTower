import test from "node:test";
import assert from "node:assert/strict";
import { validateActionObjectiveContext } from "../src/action-objective-model.mjs";

const valid = () => ({
  decisionId: "DEC-001",
  observedAt: "2026-12-10T10:00:00Z",
  timeHorizon: { amount: 7, unit: "days", state: "known" },
  objectives: {
    primary: [{ objectiveId: "OBJ-1", statement: "Improve farming income", priorityLabel: "player-primary", evidenceRefs: [] }],
    secondary: [],
    longTerm: []
  },
  constraints: [{ constraintId: "CON-1", statement: "Do not spend reserved Stones", kind: "hard", evidenceRefs: [] }],
  successMetrics: [{
    metricId: "CPH", name: "Coins per hour", unit: "Coins/hour", direction: "increase",
    measurementStatus: "measurable", baseline: 100, target: 120,
    measurementWindow: { amount: 10, unit: "runs", state: "known" }, evidenceRefs: ["SJI-EV-1"]
  }],
  actions: [{
    actionId: "ACT-1", domain: "Labs", actionType: "start", target: "Lab X",
    currentState: { level: 0 }, desiredState: { level: 1 },
    costs: [{ resource: "Coins", unit: "count", state: "known", amount: 500 }],
    effects: [{ metricId: "CPH", direction: "increase", status: "supported", value: 20, unit: "Coins/hour", evidenceRefs: ["GKB-EV-1"] }],
    duration: { amount: 5, unit: "hours", state: "known" },
    completionConditions: ["Research completes"], evidenceRefs: ["GKB-EV-1"],
    reversibility: "unknown", risks: []
  }]
});

test("accepts a structurally valid objective and action context", () => {
  assert.deepEqual(validateActionObjectiveContext(valid()), { status: "valid", errors: [] });
});
test("rejects duplicate objective metric and action identifiers", () => {
  const x = valid();
  x.successMetrics.push({ ...x.successMetrics[0] });
  x.actions.push({ ...x.actions[0] });
  const result = validateActionObjectiveContext(x);
  assert.ok(result.errors.some(e => e.code === "duplicate_identifier"));
});
test("rejects supported effects without evidence", () => {
  const x = valid();
  x.actions[0].effects[0].evidenceRefs = [];
  assert.ok(validateActionObjectiveContext(x).errors.some(e => e.code === "supported_effect_requires_evidence"));
});
test("rejects effects referencing undeclared metrics", () => {
  const x = valid();
  x.actions[0].effects[0].metricId = "UNKNOWN";
  assert.ok(validateActionObjectiveContext(x).errors.some(e => e.code === "unknown_metric_reference"));
});
test("does not permit unknown effect values", () => {
  const x = valid();
  x.actions[0].effects[0].status = "unknown";
  assert.ok(validateActionObjectiveContext(x).errors.some(e => e.code === "unknown_effect_must_not_have_value"));
});
test("preserves unknown costs without fabricating zero", () => {
  const x = valid();
  x.actions[0].costs = [{ resource: "Stones", unit: "count", state: "unknown" }];
  assert.equal(validateActionObjectiveContext(x).status, "valid");
});
test("rejects negative known costs", () => {
  const x = valid();
  x.actions[0].costs[0].amount = -1;
  assert.ok(validateActionObjectiveContext(x).errors.some(e => e.code === "known_cost_requires_nonnegative_finite_amount"));
});
test("allows an unmeasurable metric without invented baseline or target", () => {
  const x = valid();
  Object.assign(x.successMetrics[0], { measurementStatus: "not_yet_measurable", baseline: undefined, target: undefined });
  assert.equal(validateActionObjectiveContext(x).status, "valid");
});
test("requires valid target bounds for target_range metrics", () => {
  const x = valid();
  Object.assign(x.successMetrics[0], { direction: "target_range", lowerBound: 130, upperBound: 120 });
  assert.ok(validateActionObjectiveContext(x).errors.some(e => e.code === "valid_target_range_required"));
});
test("rejects malformed timestamps and missing objective groups", () => {
  const x = valid();
  x.observedAt = "yesterday";
  delete x.objectives.secondary;
  const result = validateActionObjectiveContext(x);
  assert.ok(result.errors.some(e => e.code === "iso_timestamp_required"));
  assert.ok(result.errors.some(e => e.path === "$.objectives.secondary"));
});

test("rejects duplicate objective and constraint identifiers", () => {
  const x = valid();
  x.objectives.secondary.push({ ...x.objectives.primary[0] });
  x.constraints.push({ ...x.constraints[0] });
  const result = validateActionObjectiveContext(x);
  assert.equal(result.errors.filter(e => e.code === "duplicate_identifier").length, 2);
});
