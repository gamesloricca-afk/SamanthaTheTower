import test from "node:test";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
import fs from "node:fs";
import { evaluateDecision, checkFeasibility } from "../../src/index.mjs";
import { evaluateLabPurchaseOptions } from "../../src/evaluation/evaluate-decision-v3.mjs";
const fixture = JSON.parse(fs.readFileSync(new URL("../fixtures/third-uw-request.json", import.meta.url), "utf8"));

const sjiAdapterUrl = process.env.SJI_ADAPTER_MODULE ? pathToFileURL(process.env.SJI_ADAPTER_MODULE) : null;
const sjiEvidenceModule = sjiAdapterUrl ? await import(sjiAdapterUrl.href) : null;
const sjiFarmingModule = sjiAdapterUrl ? await import(new URL("./farming-economy.mjs",sjiAdapterUrl).href) : null;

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


test("direct coin affordability is recalculated from balance minus reservations", () => {
  const sources = [
    {ref:"fixture:SJI:coins",owner:"SJI",status:"verified"},
    {ref:"fixture:SJI:reserved",owner:"SJI",status:"verified"},
    {ref:"fixture:GKB:upgrade-cost",owner:"GKB",status:"verified"}
  ];
  const accountContext = {facts:[
    {field:"coins",state:"known",value:100,unit:"Coins",provenance:{ref:"fixture:SJI:coins"}},
    {field:"reservedCoins",state:"known",value:25,unit:"Coins",provenance:{ref:"fixture:SJI:reserved"}}
  ]};
  const alternative = {
    constraintChecks:[{constraintId:"coins_affordable",status:"pass",evidenceRef:"fixture:SJI:coins"}],
    costs:[{resource:"Coins",amount:80,unit:"Coins",costType:"direct",provenance:{ref:"fixture:GKB:upgrade-cost"}}]
  };
  const result = checkFeasibility(alternative,[{id:"coins_affordable",hard:true}],sources,accountContext);
  assert.equal(result.status,"infeasible");
  const affordability = result.checks.find(x=>x.constraintId==="__affordability__:coins");
  assert.equal(affordability.status,"fail");
  assert.equal(affordability.spendableCoins,75);
  assert.equal(affordability.upgradeCost,80);
});

test("coin affordability is indeterminate when reservations are not observed", () => {
  const sources = [
    {ref:"fixture:SJI:coins",owner:"SJI",status:"verified"},
    {ref:"fixture:GKB:upgrade-cost",owner:"GKB",status:"verified"}
  ];
  const result = checkFeasibility(
    {costs:[{resource:"Coins",amount:80,unit:"Coins",costType:"direct",provenance:{ref:"fixture:GKB:upgrade-cost"}}]},
    [],sources,
    {facts:[{field:"coins",state:"known",value:100,unit:"Coins",provenance:{ref:"fixture:SJI:coins"}}]}
  );
  assert.equal(result.status,"indeterminate");
  assert.equal(result.checks.find(x=>x.constraintId==="__affordability__:coins").note,"account_fact_missing");
});

test("opportunity costs are not treated as spendable coin expenditure", () => {
  const result = checkFeasibility(
    {costs:[{resource:"Lab slot",amount:12,unit:"hours",costType:"opportunity",provenance:{ref:"fixture:GKB:lab-slot"}}]},
    [],[{ref:"fixture:GKB:lab-slot",owner:"GKB",status:"verified"}],{facts:[]}
  );
  assert.equal(result.status,"feasible");
  assert.equal(result.checks.some(x=>x.constraintId==="__affordability__:coins"),false);
});

test("farm-time equivalent is not mislabeled as incremental economic payback", () => {
  const request = structuredClone(fixture);
  request.alternatives[0].costs = [
    {resource:"Coins",amount:200,unit:"M",costType:"direct",provenance:{ref:"fixture:GKB:cost"}}
  ];
  request.alternatives[0].benefits = [{
    metric:"coins_per_hour",state:"known",baseline:100,expected:150,unit:"M/hour",
    formula:"matched_farming_runs_expected_minus_baseline",
    provenance:{ref:"fixture:GKB:cph"},
    baselineProvenance:{ref:"fixture:SJI:measured-cph"}
  }];
  request.evidence.sources.push(
    {ref:"fixture:GKB:cost",owner:"GKB",status:"verified"},
    {ref:"fixture:GKB:cph",owner:"GKB",status:"supported"},
    {ref:"fixture:SJI:measured-cph",owner:"SJI",status:"verified"}
  );
  const result = evaluateDecision(request);
  const recovery = result.alternatives[0].economicRecovery;
  assert.equal(recovery.farmTimeEquivalent.status,"calculated");
  assert.equal(recovery.farmTimeEquivalent.hours,2);
  assert.equal(recovery.economicPayback.status,"calculated");
  assert.equal(recovery.economicPayback.hours,4);
});

test("CF same-snapshot comparison abstains when source-divergent Lab costs and effects are unverified", () => {
  const request = structuredClone(fixture);
  request.requestId = "cf-same-snapshot-unverified-cost-regression";
  request.contextStatus = "partial";
  request.accountContext.status = "partial";
  request.accountContext.facts = [
    {field:"coins",state:"known",value:900,unit:"Coins",provenance:{ref:"fixture:SJI:coins",owner:"SJI",status:"verified"}},
    {field:"reservedCoins",state:"missing",value:null,unit:"Coins",provenance:null},
    {field:"coins_per_hour",state:"known",value:1250,unit:"Coins/hour",provenance:{ref:"fixture:SJI:measured-cph",owner:"SJI",status:"verified"}}
  ];
  const criteria = ["account_fit","objective_fit","existing_synergy","resource_cost","opportunity_cost","immediate_value","long_term_value","reliability","flexibility"]
    .map(criterionId=>({criterionId,assessment:"unknown"}));
  const alternatives = [
    ["CF-DURATION","Chrono Field Duration"],
    ["CF-RANGE","Chrono Field Range"],
    ["CF-DR","Chrono Field Damage Reduction"],
    ["SAVE","Save / Defer"]
  ];
  request.alternatives = alternatives.map(([id,label])=>({
    id,label,
    constraintChecks:[{constraintId:"coin_affordability",status:id==="SAVE"?"pass":"unknown",evidenceRef:id==="SAVE"?"fixture:SJI:coins":null}],
    criteria:structuredClone(criteria),
    costs:[],
    benefits:[{metric:"survival_effect",state:"unknown"},{metric:"coins_per_hour",state:"unknown"}],
    risks:[]
  }));
  request.constraints = [{id:"coin_affordability",description:"A CF purchase must be independently affordable from verified spendable coins and eligible cost evidence",hard:true}];
  request.evidence = {
    status:"supported",
    confidence:"Moderate",
    sources:[
      {ref:"fixture:SJI:coins",owner:"SJI",status:"verified"},
      {ref:"fixture:SJI:measured-cph",owner:"SJI",status:"verified"},
      {ref:"fixture:GKB:cf-duration",owner:"GKB",status:"unverified"},
      {ref:"fixture:GKB:cf-range",owner:"GKB",status:"unverified"},
      {ref:"fixture:GKB:cf-dr",owner:"GKB",status:"unverified"}
    ]
  };
  const result = evaluateDecision(request);
  assert.equal(result.status,"abstained");
  assert.equal(result.recommendation,null);
  assert.deepEqual(result.alternatives.map(x=>x.id),["CF-DURATION","CF-RANGE","CF-DR","SAVE"]);
  assert.deepEqual(result.alternatives.slice(0,3).map(x=>x.feasibility.status),["indeterminate","indeterminate","indeterminate"]);
  assert.equal(result.alternatives[3].feasibility.status,"feasible");
  assert.ok(result.alternatives.every(x=>x.benefits.every(b=>b.state==="unknown")));
});

test("CF Lab cost with EXTERNAL-UNVERIFIED GKB provenance remains usable as a provisional hypothesis", () => {
  const request = structuredClone(fixture);
  request.alternatives = [structuredClone(request.alternatives[0]),structuredClone(request.alternatives[1])];
  request.alternatives[0].costs = [{
    resource:"Coins",amount:496983,unit:"Coins",costType:"direct",
    provenance:{ref:"fixture:GKB:cf-duration-towerhub",owner:"GKB",status:"unverified"}
  }];
  request.evidence.sources.push({ref:"fixture:GKB:cf-duration-towerhub",owner:"GKB",status:"unverified"});
  const result = evaluateDecision(request);
  assert.notEqual(result.status,"invalid_input");
  assert.equal(result.recommendation,null);
  assert.ok(!result.errors);
  assert.equal(result.alternatives[0].feasibility.status,"indeterminate");
});

(sjiEvidenceModule && sjiFarmingModule ? test : test.skip)("cross-branch SJI → SDE synthetic CF trace preserves uncertainty and abstains", () => {
  const rawExport = {
    versionNumber:39,
    coins:900000000,
    battleHistory:{_size:4,_items:[
      {tier:10,isTournament:false,coinsEarnedThisRound:1000,realTimeThisRound:3600},
      {tier:10,isTournament:false,coinsEarned:3000,realTime:7200},
      {tier:11,isTournament:true,coinsEarnedThisRound:9000,realTimeThisRound:3600},
      {tier:10,isTournament:false,coinsEarnedThisRound:90,realTimeThisRound:180000},
      {tier:99,isTournament:false,coinsEarnedThisRound:999999,realTimeThisRound:3600}
    ]}
  };
  const adapted = sjiEvidenceModule.adaptTheTowerSdkOfficialExport(rawExport,{
    snapshotRef:"SJI:cross-branch-cf-fixture",
    observedAt:"2026-12-09T00:00:00Z"
  });
  const economy = sjiFarmingModule.calculateFarmingEconomy(adapted.history,{
    evidenceSources:adapted.evidenceSources
  });
  const accountContext = sjiEvidenceModule.buildDecisionAccountContext(adapted,economy);
  assert.equal(accountContext.status,"partial");
  assert.equal(accountContext.accountRef,"SJI:cross-branch-cf-fixture");
  assert.equal(accountContext.facts.find(x=>x.field==="coins").value,900000000);
  assert.equal(accountContext.facts.find(x=>x.field==="reservedCoins").state,"missing");
  assert.equal(accountContext.facts.find(x=>x.field==="coins_per_hour").value,1500);
  assert.equal(accountContext.facts.find(x=>x.field==="coins_per_hour_10_run").value,4300/3);
  assert.equal(accountContext.facts.find(x=>x.field==="coins_per_hour_10_run").ordering,"source_order_unverified");

  // Synthetic-only reservation observation: this is deliberately not attributed
  // to the TowerSDK save schema, which has no reservedCoins field.
  const accountEvidenceRef = adapted.accountEvidenceRef;
  const reservationRef = "SJI:synthetic:reserved-coins";
  const reservedFact = accountContext.facts.find(fact=>fact.field==="reservedCoins");
  Object.assign(reservedFact,{
    state:"known",value:100000000,unit:"Coins",
    provenance:{ref:reservationRef,owner:"SJI",status:"verified"}
  });
  accountContext.evidenceSources.push({
    ref:reservationRef,owner:"SJI",status:"verified",
    description:"SYNTHETIC TEST OBSERVATION ONLY; not a TowerSDK save field"
  });
  accountContext.status = "validated";

  const criteria = ["account_fit","objective_fit","existing_synergy","resource_cost","opportunity_cost","immediate_value","long_term_value","reliability","flexibility"]
    .map(criterionId=>({criterionId,assessment:"unknown"}));
  const costFixtureRef = "GKB:synthetic:cf-costs";
  const request = structuredClone(fixture);
  request.schemaVersion = "3.0.0";
  request.requestId = "cross-branch-cf-synthetic-trace";
  request.objective.description = "Choose the next Lab to research";
  request.contextStatus = "complete";
  request.accountContext = accountContext;
  request.constraints = [{
    id:"coin_affordability",
    description:"A coin purchase requires eligible GKB cost evidence and independently calculated spendable balance",
    hard:true
  }];
  const alternatives = [
    ["CF-DURATION","Lab - Chrono Field Duration",850000000],
    ["CF-RANGE","Lab - Chrono Field Range",750000000],
    ["CF-DR","Lab - Chrono Field Damage Reduction",1200000000],
    ["SAVE","Save / Defer",null]
  ];
  request.alternatives = alternatives.map(([id,label,amount])=>({
    id,label,
    constraintChecks:[{
      constraintId:"coin_affordability",status:"pass",evidenceRef:accountEvidenceRef,
      note:"Caller PASS is deliberately not treated as proof of coin affordability"
    }],
    criteria:structuredClone(criteria),
    costs:amount===null?[]:[{
      resource:"Coins",amount,unit:"Coins",costType:"direct",
      provenance:{ref:costFixtureRef,owner:"GKB",status:"supported"}
    }],
    benefits:[{metric:"survival_effect",state:"unknown"},{metric:"coins_per_hour",state:"unknown"}],
    risks:[{description:"Survival effect is not evidenced by this fixture",severity:"unknown",likelihood:"unknown"}]
  }));
  request.evidence = {
    status:"supported",
    confidence:"Moderate",
    sources:[
      ...accountContext.evidenceSources,
      {ref:costFixtureRef,owner:"GKB",status:"supported",description:"SYNTHETIC TEST COSTS ONLY; not a canonical CF cost claim"},
      {ref:"GKB:CLM-D08-SDK-LAB-chrono_field_duration",owner:"GKB",status:"unverified"},
      {ref:"GKB:CLM-D08-SDK-LAB-chrono_field_range",owner:"GKB",status:"unverified"},
      {ref:"GKB:CLM-D08-SDK-LAB-chrono_field_damage_reduction",owner:"GKB",status:"unverified"},
      {ref:"REL:CF-survival-effect",owner:"REL",status:"unsupported"}
    ]
  };
  const result = evaluateDecision(request);
  assert.equal(result.status,"comparative_only");
  assert.equal(result.recommendation,null);
  assert.deepEqual(result.alternatives.map(x=>x.id),["CF-DURATION","CF-RANGE","CF-DR","SAVE"]);
  assert.deepEqual(result.alternatives.map(x=>x.feasibility.status),["infeasible","feasible","infeasible","feasible"]);
  const durationAffordability=result.alternatives[0].feasibility.checks.find(x=>x.constraintId==="__affordability__:coins");
  const rangeAffordability=result.alternatives[1].feasibility.checks.find(x=>x.constraintId==="__affordability__:coins");
  assert.equal(durationAffordability.spendableCoins,800000000);
  assert.equal(durationAffordability.upgradeCost,850000000);
  assert.equal(durationAffordability.status,"fail");
  assert.equal(rangeAffordability.spendableCoins,800000000);
  assert.equal(rangeAffordability.upgradeCost,750000000);
  assert.equal(rangeAffordability.status,"pass");
  assert.ok(result.alternatives.slice(0,3).every(x=>x.benefits.find(b=>b.metric==="survival_effect").state==="unknown"));
  assert.ok(result.alternatives.slice(0,3).every(x=>x.economicRecovery.economicPayback.status==="not_calculated"));
  assert.equal(result.alternatives[3].feasibility.status,"feasible");
  assert.equal(result.labPurchaseAssessment.status,"alternative_suggested");
  assert.equal(result.labPurchaseAssessment.cph,4300/3);
  assert.equal(result.labPurchaseAssessment.targetLab.alternativeId,"CF-DR");
  assert.equal(result.labPurchaseAssessment.suggestedAlternative.alternativeId,"CF-RANGE");
});


test("Lab purchase assessment suggests another Lab at ten times latest-ten-run CPH", () => {
  const assessment = evaluateLabPurchaseOptions([
    {id:"lab-a",label:"Lab A",costs:[{resource:"Coins",amount:1000,unit:"Coins",costType:"direct"}]},
    {id:"lab-b",label:"Lab B",costs:[{resource:"Coins",amount:400,unit:"Coins",costType:"direct"}]},
    {id:"lab-c",label:"Lab C",costs:[{resource:"Coins",amount:800,unit:"Coins",costType:"direct"}]}
  ],{facts:[{field:"coins_per_hour_10_run",state:"known",value:100,unit:"Coins/hour"}]});
  assert.equal(assessment.status,"alternative_suggested");
  assert.equal(assessment.targetLab.alternativeId,"lab-a");
  assert.equal(assessment.targetLab.purchaseRatio,10);
  assert.equal(assessment.suggestedAlternative.alternativeId,"lab-b");
});

test("missing ten-run CPH does not block the rest of the decision", () => {
  const assessment = evaluateLabPurchaseOptions([
    {id:"lab-a",label:"Lab A",costs:[{resource:"Coins",amount:1000,unit:"Coins",costType:"direct"}]}
  ],{facts:[]});
  assert.equal(assessment.status,"unavailable");
  assert.match(assessment.guidance,/do not block/i);
});
