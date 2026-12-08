import test from "node:test";
import assert from "node:assert/strict";
import { extractMappedFacts, reconcileDeclaredValue, reconcileCfDuration } from "../src/account-evidence.mjs";
import { calculateFarmingEconomy } from "../src/farming-economy.mjs";

test("mapped extraction preserves zero, null, missing, and original unknown fields", () => {
  const raw = { saveVersion:"v1", coins: 0, reservedCoins: null, extraFutureField: { keep: true } };
  const evidenceSources = [
    {ref:"GKB:field-map:coins",owner:"GKB",status:"supported"},
    {ref:"GKB:field-map:reserved",owner:"GKB",status:"supported"},
    {ref:"GKB:field-map:gems",owner:"GKB",status:"supported"}
  ];
  const result = extractMappedFacts(raw, [
    {field:"coins",path:"coins",unit:"Coins",saveVersion:"v1",provenance:{ref:"GKB:field-map:coins",status:"supported"}},
    {field:"reservedCoins",path:"reservedCoins",unit:"Coins",saveVersion:"v1",provenance:{ref:"GKB:field-map:reserved",status:"supported"}},
    {field:"gems",path:"gems",unit:"Gems",saveVersion:"v1",provenance:{ref:"GKB:field-map:gems",status:"supported"}}
  ],{evidenceSources});
  assert.deepEqual(result.facts.map(x=>x.state),["known","null","missing"]);
  assert.equal(result.facts[0].value,0);
  assert.deepEqual(result.raw.extraFutureField,{keep:true});
  assert.equal(result.rawPreserved,true);
});


test("unregistered field mapping provenance is unsupported, not trusted", () => {
  const result = extractMappedFacts(
    {saveVersion:"v1",coins:500},
    [{field:"coins",path:"coins",unit:"Coins",saveVersion:"v1",provenance:{ref:"GKB:missing",status:"supported"}}],
    {evidenceSources:[]}
  );
  assert.equal(result.facts[0].state,"unsupported");
  assert.equal(result.facts[0].value,500);
});

test("declared and observed values remain explicitly conflicting", () => {
  const result = reconcileDeclaredValue({
    field:"coins",declaredPresent:true,declaredValue:120,
    observedPresent:true,observedValue:100,unit:"M"
  });
  assert.equal(result.status,"conflicting");
  assert.equal(result.declared.value,120);
  assert.equal(result.observed.value,100);
});

test("CF base 5 and total 18 derives 13 seconds without misreading Lab level 14", () => {
  const result = reconcileCfDuration({baseSeconds:5,totalSeconds:18,declaredLabLevel:14});
  assert.equal(result.derivedLabContributionSeconds,13);
  assert.equal(result.declaredLabLevel,14);
  assert.equal(result.labLevelMappingStatus,"unresolved");
  assert.equal(result.status,"partially_reconciled");
});

test("CF Lab level mapping can reconcile or expose a real mismatch", () => {
  const mapping = {provenance:{ref:"GKB:claim:cf-duration-level-values",status:"supported"},applicableGameVersion:"v29.0"};
  const evidenceSources = [{ref:"GKB:claim:cf-duration-level-values",owner:"GKB",status:"supported"}];
  const consistent = reconcileCfDuration({
    baseSeconds:5,totalSeconds:18,declaredLabLevel:13,saveVersion:"v29.0",
    labContributionMapping:{...mapping,byLevel:{"13":13}},evidenceSources
  });
  const mismatch = reconcileCfDuration({
    baseSeconds:5,totalSeconds:18,declaredLabLevel:14,saveVersion:"v29.0",
    labContributionMapping:{...mapping,byLevel:{"14":14}},evidenceSources
  });
  assert.equal(consistent.status,"consistent");
  assert.equal(mismatch.status,"conflicting");
  assert.equal(mismatch.derivedLabContributionSeconds,13);
});

test("farming CPH excludes tournament and invalid runs and reports median, mean, dispersion", () => {
  const result = calculateFarmingEconomy([
    {runId:"farm-a",runType:"FARMING",tier:10,coinsEarned:1000,realTimeSeconds:3600,provenanceRef:"SJI:battle-history"},
    {runId:"farm-b",runType:"FARMING",tier:10,coinsEarned:3000,realTimeSeconds:3600,provenanceRef:"SJI:battle-history"},
    {runId:"tourney",runType:"TOURNAMENT",tier:10,coinsEarned:9000,realTimeSeconds:3600},
    {runId:"zero-time",runType:"FARMING",tier:10,coinsEarned:100,realTimeSeconds:0,provenanceRef:"SJI:battle-history"},
    {runId:"unknown",runType:"UNKNOWN",tier:10,coinsEarned:200,realTimeSeconds:3600},
    {runId:"unverified-history",runType:"FARMING",tier:10,coinsEarned:500,realTimeSeconds:3600,provenanceRef:"SJI:missing-history"}
  ],{evidenceSources:[{ref:"SJI:battle-history",owner:"SJI",status:"verified"}]});
  const h = result.historical;
  assert.equal(h.sampleCount,2);
  assert.equal(h.median,2000);
  assert.equal(h.mean,2000);
  assert.equal(h.standardDeviation,1000);
  assert.equal(h.excludedRunCount,4);
  assert.equal(h.baselineStatistic,"median");
});

test("tier comparison is explicit and forecast remains separate from measured history", () => {
  const result = calculateFarmingEconomy([
    {runId:"a",runType:"FARMING",tier:9,coinsEarned:100,realTimeSeconds:3600,provenanceRef:"SJI:battle-history"},
    {runId:"b",runType:"FARMING",tier:10,coinsEarned:200,realTimeSeconds:3600,provenanceRef:"SJI:battle-history"}
  ],{forecast:{coinsPerHour:500,assumption:"synthetic forecast"},evidenceSources:[{ref:"SJI:battle-history",owner:"SJI",status:"verified"}]});
  assert.deepEqual(result.historical.tierComparison.map(x=>x.tier),["9","10"]);
  assert.equal(result.historical.median,150);
  assert.equal(result.forecast.status,"separate_forecast_input");
  assert.equal(result.forecast.value.coinsPerHour,500);
});
