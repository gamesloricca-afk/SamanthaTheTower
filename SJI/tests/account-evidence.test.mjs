import test from "node:test";
import assert from "node:assert/strict";
import { extractMappedFacts, reconcileDeclaredValue, reconcileCfDuration } from "../src/account-evidence.mjs";
import { calculateFarmingEconomy } from "../src/farming-economy.mjs";

test("mapped extraction preserves zero, null, missing, and original unknown fields", () => {
  const raw = { saveVersion:"v1", coins: 0, reservedCoins: null, extraFutureField: { keep: true } };
  const result = extractMappedFacts(raw, [
    {field:"coins",path:"coins",unit:"Coins",saveVersion:"v1",provenance:{ref:"GKB:field-map:coins",status:"supported"}},
    {field:"reservedCoins",path:"reservedCoins",unit:"Coins",saveVersion:"v1",provenance:{ref:"GKB:field-map:reserved",status:"supported"}},
    {field:"gems",path:"gems",unit:"Gems",saveVersion:"v1",provenance:{ref:"GKB:field-map:gems",status:"supported"}}
  ]);
  assert.deepEqual(result.facts.map(x=>x.state),["known","null","missing"]);
  assert.equal(result.facts[0].value,0);
  assert.deepEqual(result.raw.extraFutureField,{keep:true});
  assert.equal(result.rawPreserved,true);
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
  const consistent = reconcileCfDuration({
    baseSeconds:5,totalSeconds:18,declaredLabLevel:13,saveVersion:"v29.0",
    labContributionMapping:{...mapping,byLevel:{"13":13}}
  });
  const mismatch = reconcileCfDuration({
    baseSeconds:5,totalSeconds:18,declaredLabLevel:14,saveVersion:"v29.0",
    labContributionMapping:{...mapping,byLevel:{"14":14}}
  });
  assert.equal(consistent.status,"consistent");
  assert.equal(mismatch.status,"conflicting");
  assert.equal(mismatch.derivedLabContributionSeconds,13);
});

test("farming CPH excludes tournament and invalid runs and reports median, mean, dispersion", () => {
  const result = calculateFarmingEconomy([
    {runId:"farm-a",runType:"FARMING",tier:10,coinsEarned:1000,realTimeSeconds:3600},
    {runId:"farm-b",runType:"FARMING",tier:10,coinsEarned:3000,realTimeSeconds:3600},
    {runId:"tourney",runType:"TOURNAMENT",tier:10,coinsEarned:9000,realTimeSeconds:3600},
    {runId:"zero-time",runType:"FARMING",tier:10,coinsEarned:100,realTimeSeconds:0},
    {runId:"unknown",runType:"UNKNOWN",tier:10,coinsEarned:200,realTimeSeconds:3600}
  ]);
  const h = result.historical;
  assert.equal(h.sampleCount,2);
  assert.equal(h.median,2000);
  assert.equal(h.mean,2000);
  assert.equal(h.standardDeviation,1000);
  assert.equal(h.excludedRunCount,3);
  assert.equal(h.baselineStatistic,"median");
});

test("tier comparison is explicit and forecast remains separate from measured history", () => {
  const result = calculateFarmingEconomy([
    {runId:"a",runType:"FARMING",tier:9,coinsEarned:100,realTimeSeconds:3600},
    {runId:"b",runType:"FARMING",tier:10,coinsEarned:200,realTimeSeconds:3600}
  ],{forecast:{coinsPerHour:500,assumption:"synthetic forecast"}});
  assert.deepEqual(result.historical.tierComparison.map(x=>x.tier),["9","10"]);
  assert.equal(result.historical.median,150);
  assert.equal(result.forecast.status,"separate_forecast_input");
  assert.equal(result.forecast.value.coinsPerHour,500);
});
