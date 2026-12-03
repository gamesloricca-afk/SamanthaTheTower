import test from "node:test";
import assert from "node:assert/strict";
import { evaluateDecision, checkFeasibility } from "../../src/index.mjs";
import fixture from "../fixtures/third-uw-request.json" with { type:"json" };

test("third-UW regression abstains from inventing a winner", () => {
  const result = evaluateDecision(fixture);
  assert.equal(result.status, "comparative_only");
  assert.equal(result.recommendation, null);
  assert.equal(result.criteriaAndWeights.weighting, "not_configured_no_scalar_score");
});
test("hard constraint failure makes an alternative infeasible", () => {
  const result = checkFeasibility({constraintChecks:[{constraintId:"ready",status:"fail"}]}, [{id:"ready",hard:true}]);
  assert.equal(result.status, "infeasible");
});
test("missing hard constraint evidence is indeterminate, not pass", () => {
  const result = checkFeasibility({constraintChecks:[]}, [{id:"ready",hard:true}]);
  assert.equal(result.status, "indeterminate");
});
test("same request produces deterministic output", () => {
  assert.deepEqual(evaluateDecision(fixture), evaluateDecision(fixture));
});
test("sole feasible option can be recommended only with complete evidence", () => {
  const request = structuredClone(fixture);
  request.alternatives = request.alternatives.map((a,i) => ({
    ...a,
    constraintChecks:[{constraintId:"account_valid",status:i===0?"pass":"fail"}],
    criteria:["account_fit","objective_fit","existing_synergy","resource_cost","opportunity_cost","immediate_value","long_term_value","reliability","flexibility"].map(criterionId=>({criterionId,assessment:"neutral"}))
  }));
  request.evidence.confidence = "Moderate";
  const result = evaluateDecision(request);
  assert.equal(result.status, "recommendation");
  assert.equal(result.recommendation.alternativeId, "SM");
});
