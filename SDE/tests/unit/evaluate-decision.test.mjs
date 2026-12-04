import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { evaluateDecision, checkFeasibility } from "../../src/index.mjs";
const fixture = JSON.parse(fs.readFileSync(new URL("../fixtures/third-uw-request.json", import.meta.url), "utf8"));
fixture.schemaVersion = "3.0.0";
fixture.accountContext.facts[0].provenance = { ref: "fixture:SJI:account", owner: "SJI", status: "verified" };

test("third-UW regression abstains from inventing a winner", () => {
  const result = evaluateDecision(fixture);
  assert.equal(result.status, "comparative_only");
  assert.equal(result.recommendation, null);
  assert.equal(result.criteriaAndWeights.weighting, "not_configured_no_scalar_score");
});
test("hard constraint failure makes an alternative infeasible", () => {
  const result = checkFeasibility({constraintChecks:[{constraintId:"ready",status:"fail",evidenceRef:"fixture:ready"}]}, [{id:"ready",hard:true}], [{ref:"fixture:ready",owner:"SJI",status:"verified"}]);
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
    constraintChecks:[{constraintId:"account_valid",status:i===0?"pass":"fail",evidenceRef:"fixture:SJI:account"}],
    criteria:["account_fit","objective_fit","existing_synergy","resource_cost","opportunity_cost","immediate_value","long_term_value","reliability","flexibility"].map(criterionId=>({criterionId,assessment:"neutral",evidenceRef:"fixture:SJI:account"}))
  }));
  request.evidence.confidence = "Moderate";
  const result = evaluateDecision(request);
  assert.equal(result.status, "recommendation");
  assert.equal(result.recommendation.alternativeId, "SM");
});
test("stale or conflicting material context forces abstention", () => {
  for (const state of ["stale","conflicting"]) {
    const request = structuredClone(fixture);
    request.contextStatus = state;
    request.accountContext.status = state;
    assert.equal(evaluateDecision(request).status, "abstained");
  }
});
test("unknown hard constraint blocks a forced selection", () => {
  const request = structuredClone(fixture);
  request.alternatives[0].constraintChecks[0].status = "unknown";
  request.alternatives[1].constraintChecks[0].status = "fail";
  request.alternatives[2].constraintChecks[0].status = "fail";
  const result = evaluateDecision(request);
  assert.equal(result.status, "abstained");
  assert.equal(result.recommendation, null);
});
test("resource units are retained separately without conversion", () => {
  const request = structuredClone(fixture);
  request.alternatives[0].costs = [
    {resource:"Power Stones",amount:15,unit:"Stones",costType:"direct",timeHorizon:"immediate",provenance:{ref:"source:cost-a"}},
    {resource:"Coins",amount:2.5,unit:"T",costType:"direct",timeHorizon:"immediate",provenance:{ref:"source:cost-b"}}
  ];
  request.evidence.sources.push({ref:"source:cost-a",owner:"GKB",status:"verified"},{ref:"source:cost-b",owner:"GKB",status:"supported"});
  const result = evaluateDecision(request);
  const costs = result.alternatives[0].costs;
  assert.deepEqual(costs.map(x=>x.unit), ["Stones","T"]);
  assert.deepEqual(costs.map(x=>x.amount), [15,2.5]);
});
test("evaluation does not mutate the caller's request", () => {
  const request = structuredClone(fixture);
  const before = structuredClone(request);
  evaluateDecision(request);
  assert.deepEqual(request,before);
});

test("explicit opportunity-cost entries remain separate from direct costs", () => {
  const request = structuredClone(fixture);
  request.alternatives[0].costs = [
    {resource:"Stones",amount:15,unit:"Stones",costType:"direct",provenance:{ref:"source:direct"}},
    {resource:"Coins",amount:100,unit:"M",costType:"opportunity",provenance:{ref:"source:opportunity"}}
  ];
  request.evidence.sources.push({ref:"source:direct",owner:"GKB",status:"verified"},{ref:"source:opportunity",owner:"GKB",status:"supported"});
  const result = evaluateDecision(request);
  assert.equal(result.opportunityCost.length,1);
  assert.equal(result.opportunityCost[0].costType,"opportunity");
});
test("known benefit requires a baseline, expected value, and unit", () => {
  const request = structuredClone(fixture);
  request.alternatives[0].benefits = [{metric:"damage",state:"known"}];
  assert.equal(evaluateDecision(request).status,"invalid_input");
});

test("incremental benefit is calculated only with explicit formula and provenance", () => {
  const request = structuredClone(fixture);
  request.alternatives[0].benefits = [{
    metric:"coins_per_hour",state:"known",baseline:100,expected:125,unit:"M/hour",
    formula:"expected - baseline",provenance:{ref:"GKB:claim:example"}
  }];
  request.evidence.sources.push({ref:"GKB:claim:example",owner:"GKB",status:"verified"});
  const result = evaluateDecision(request);
  assert.deepEqual(result.costBenefit[0].incremental,{status:"calculated",value:25,unit:"M/hour",formula:"expected - baseline",provenance:{ref:"GKB:claim:example"}});
  assert.equal(result.sensitivity.status,"not_computed");
});
test("known benefit without registered provenance is rejected", () => {
  const request = structuredClone(fixture);
  request.alternatives[0].benefits = [{metric:"damage",state:"known",baseline:100,expected:150,unit:"damage",formula:"expected - baseline"}];
  assert.equal(evaluateDecision(request).status,"invalid_input");
});
test("unknown benefit remains uncalculated without invented provenance", () => {
  const request = structuredClone(fixture);
  request.alternatives[0].benefits = [{metric:"damage",state:"unknown"}];
  const result = evaluateDecision(request);
  assert.equal(result.costBenefit[0].incremental.status,"not_calculated");
});
