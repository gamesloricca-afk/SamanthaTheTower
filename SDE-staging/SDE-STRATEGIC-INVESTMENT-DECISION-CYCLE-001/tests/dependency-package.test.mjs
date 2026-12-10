import test from "node:test";
import assert from "node:assert/strict";
import { buildDependencyPackage } from "../src/dependency-package.mjs";

const action = (id, costs = []) => ({ id, costs });

test("builds prerequisite-first closure", () => {
  const result = buildDependencyPackage({
    targetActionId: "C",
    actions: [action("A"), action("B"), action("C")],
    dependencies: [
      { from: "C", to: "B", type: "REQUIRES" },
      { from: "B", to: "A", type: "REQUIRES" }
    ]
  });
  assert.equal(result.status, "complete");
  assert.deepEqual(result.requiredActionOrder, ["A", "B", "C"]);
});

test("includes shared prerequisites once", () => {
  const result = buildDependencyPackage({
    targetActionId: "Target",
    actions: ["Base", "Left", "Right", "Target"].map(id => action(id)),
    dependencies: [
      { from: "Left", to: "Base", type: "REQUIRES" },
      { from: "Right", to: "Base", type: "REQUIRES" },
      { from: "Target", to: "Left", type: "REQUIRES" },
      { from: "Target", to: "Right", type: "REQUIRES" }
    ]
  });
  assert.deepEqual(result.requiredActionIds, ["Base", "Left", "Right", "Target"]);
});

test("detects a required dependency cycle", () => {
  const result = buildDependencyPackage({
    targetActionId: "A",
    actions: [action("A"), action("B")],
    dependencies: [
      { from: "A", to: "B", type: "REQUIRES" },
      { from: "B", to: "A", type: "REQUIRES" }
    ]
  });
  assert.equal(result.status, "invalid");
  assert.equal(result.reason, "required_dependency_cycle");
});

test("rejects missing dependency endpoints", () => {
  const result = buildDependencyPackage({
    targetActionId: "A",
    actions: [action("A")],
    dependencies: [{ from: "A", to: "Missing", type: "REQUIRES" }]
  });
  assert.equal(result.status, "invalid");
  assert.equal(result.reason, "invalid_dependency_edge");
});

test("rejects duplicate action IDs", () => {
  const result = buildDependencyPackage({
    targetActionId: "A",
    actions: [action("A"), action("A")]
  });
  assert.equal(result.status, "invalid");
  assert.equal(result.reason, "missing_or_duplicate_action_id");
});

test("aggregates only identical resource and unit pairs", () => {
  const result = buildDependencyPackage({
    targetActionId: "B",
    actions: [
      action("A", [{ resource: "Stones", unit: "count", amount: 100 }]),
      action("B", [
        { resource: "Stones", unit: "count", amount: 50 },
        { resource: "Coins", unit: "count", amount: 900 },
        { resource: "Lab time", unit: "hours", amount: 12 }
      ])
    ],
    dependencies: [{ from: "B", to: "A", type: "REQUIRES" }]
  });
  assert.equal(result.status, "complete");
  assert.deepEqual(
    result.costsByResourceUnit.map(x => [x.resource, x.unit, x.knownSubtotal]),
    [["Stones", "count", 150], ["Coins", "count", 900], ["Lab time", "hours", 12]]
  );
});

test("preserves unknown cost and makes package indeterminate", () => {
  const result = buildDependencyPackage({
    targetActionId: "A",
    actions: [action("A", [
      { resource: "Stones", unit: "count", amount: 100 },
      { resource: "Stones", unit: "count", state: "unknown" }
    ])]
  });
  assert.equal(result.status, "indeterminate");
  assert.equal(result.costsByResourceUnit[0].knownSubtotal, 100);
  assert.equal(result.costsByResourceUnit[0].unknownCount, 1);
  assert.equal(result.costsByResourceUnit[0].status, "indeterminate");
});

test("does not include SUPPORTS edges in mandatory closure", () => {
  const result = buildDependencyPackage({
    targetActionId: "Target",
    actions: [action("Target"), action("Support")],
    dependencies: [{ from: "Target", to: "Support", type: "SUPPORTS" }]
  });
  assert.deepEqual(result.requiredActionIds, ["Target"]);
  assert.equal(result.excludedRelationships[0].packageEffect, "not_mandatory");
});

test("rejects unsupported relationship types", () => {
  const result = buildDependencyPackage({
    targetActionId: "A",
    actions: [action("A"), action("B")],
    dependencies: [{ from: "A", to: "B", type: "UNKNOWN_EDGE" }]
  });
  assert.equal(result.status, "invalid");
  assert.equal(result.reason, "invalid_dependency_edge");
});

test("rejects negative and non-finite costs", () => {
  for (const amount of [-1, Number.NaN, Number.POSITIVE_INFINITY]) {
    const result = buildDependencyPackage({
      targetActionId: "A",
      actions: [action("A", [{ resource: "Coins", unit: "count", amount }])]
    });
    assert.equal(result.status, "invalid");
  }
});

test("rejects unsupported cost states instead of treating them as unknown", () => {
  const result = buildDependencyPackage({
    targetActionId: "A",
    actions: [action("A", [{ resource: "Coins", unit: "count", state: "unsupported" }])]
  });
  assert.equal(result.status, "invalid");
  assert.equal(result.reason, "unsupported_cost_state");
});
