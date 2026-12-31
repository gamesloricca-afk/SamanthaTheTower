import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { buildChainLightningDecisionRequest } from "./src/build-chain-lightning-request.mjs";

const sdeDir = process.env.SDE_SOURCE_DIR;
if (!sdeDir) throw new Error("SDE_SOURCE_DIR must point to the checked-out SDE package directory.");
const sde = await import(pathToFileURL(resolve(sdeDir, "src/index.mjs")).href);
const { evaluateDecision, validateRequest } = sde;
if (typeof evaluateDecision !== "function" || typeof validateRequest !== "function") {
  throw new Error("Canonical SDE exports evaluateDecision and validateRequest are required.");
}

const fixturePath = resolve("SDE-staging/SDE-CHAIN-LIGHTNING-PILOT-001/fixtures/synthetic-inputs.json");
const fixtures = JSON.parse(await readFile(fixturePath, "utf8"));
const cases = [
  ["completeAffordable", "comparative_only", "BUY_NOW", "feasible"],
  ["completeUnaffordable", "comparative_only", "BUY_NOW", "infeasible"]
];

const results = [];
for (const [name, expectedStatus, targetId, expectedFeasibility] of cases) {
  const built = buildChainLightningDecisionRequest(fixtures[name]);
  assert.equal(built.status, "ready", `${name}: adapter should be ready`);
  const validationErrors = validateRequest(built.request);
  assert.deepEqual(validationErrors, [], `${name}: canonical SDE v3 validation should pass`);

  const result = evaluateDecision(built.request);
  assert.equal(result.status, expectedStatus, `${name}: unexpected SDE decision status`);
  assert.equal(result.recommendation, null, `${name}: no forced recommendation is allowed`);
  const target = result.alternatives.find(item => item.id === targetId);
  assert.ok(target, `${name}: BUY_NOW alternative must be present`);
  assert.equal(target.feasibility.status, expectedFeasibility);
  assert.equal(result.criteriaAndWeights.weighting, "not_configured_no_scalar_score");

  results.push({
    fixture: name,
    requestValidation: "PASS",
    decisionStatus: result.status,
    recommendation: result.recommendation,
    buyNowFeasibility: target.feasibility.status,
    alternativeCount: result.alternatives.length,
    scalarScoreUsed: false
  });
}

console.log(JSON.stringify({
  pilot: "SDE-CHAIN-LIGHTNING-PILOT-001",
  runtime: process.version,
  canonicalSdeSource: resolve(sdeDir),
  status: "PASS",
  results
}, null, 2));
