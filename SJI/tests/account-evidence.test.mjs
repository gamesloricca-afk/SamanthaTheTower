import test from "node:test";
import assert from "node:assert/strict";
import { extractMappedFacts, reconcileDeclaredValue, reconcileCfDuration, adaptTheTowerSdkOfficialExport, buildDecisionAccountContext } from "../src/account-evidence.mjs";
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

test("official TowerSDK export adapter maps exact BattleHistory fields and excludes stale list capacity", () => {
  const adapted = adaptTheTowerSdkOfficialExport({
    versionNumber:39,
    coins:900,
    battleHistory:{
      _size:4,
      _items:[
        {tier:10,isTournament:false,coinsEarnedThisRound:1000,realTimeThisRound:3600,battleDate:"2026-12-01T00:00:00Z"},
        {tier:10,isTournament:false,coinsEarned:3000,realTime:7200,battleDate:"2026-12-02T00:00:00Z"},
        {tier:11,isTournament:true,coinsEarnedThisRound:9000,realTimeThisRound:3600},
        {tier:10,isTournament:false,coinsEarnedThisRound:90,realTimeThisRound:180000},
        {tier:99,isTournament:false,coinsEarnedThisRound:999999,realTimeThisRound:3600}
      ]
    }
  },{snapshotRef:"SJI:fixture:official-export"});
  assert.equal(adapted.status,"adapted");
  assert.equal(adapted.saveFormatVersion,"39");
  assert.equal(adapted.battleRunCount,4);
  assert.deepEqual(adapted.history.map(x=>x.runType),["FARMING","FARMING","TOURNAMENT","FARMING"]);
  assert.equal(adapted.history[0].coinsEarned,1000);
  assert.equal(adapted.history[0].realTimeSeconds,3600);
  assert.equal(adapted.history[1].coinsEarned,3000);
  assert.equal(adapted.history[1].realTimeSeconds,7200);
  assert.equal(adapted.history[3].realTimeSeconds,180);
  assert.equal(adapted.history[3].sourceFields.realTime,"realTimeThisRound");
  assert.equal(adapted.accountFacts[0].value,900);
  assert.equal(adapted.accountFacts[1].state,"missing");
  assert.equal(adapted.rawPreserved,true);
  assert.equal(adapted.raw.battleHistory._items.length,5);
  const economy = calculateFarmingEconomy(adapted.history,{evidenceSources:adapted.evidenceSources});
  assert.equal(economy.historical.sampleCount,3);
  assert.equal(economy.historical.median,1500);
  assert.equal(economy.historical.excludedRunCount,1);
  const accountContext = buildDecisionAccountContext(adapted,economy);
  assert.equal(accountContext.owner,"SJI");
  assert.equal(accountContext.status,"partial");
  assert.equal(accountContext.facts.find(x=>x.field==="coins_per_hour").value,1500);
  assert.equal(accountContext.facts.find(x=>x.field==="reservedCoins").state,"missing");
  assert.ok(accountContext.evidenceSources.some(x=>x.ref===adapted.accountEvidenceRef&&x.owner==="SJI"));
});


test("official export adapter coerces SDK numeric wrappers and retains the snapshot reference", () => {
  const adapted = adaptTheTowerSdkOfficialExport({
    versionNumber:{value__:"39"},
    coins:{__value:"123456"},
    battleHistory:[
      {tier:{value__:"10"},isTournament:{value__:0},coinsEarnedThisRound:{__value:"7200"},realTimeThisRound:{value__:"3600"},battleDate:"2026-12-08T00:00:00Z"},
      {tier:10,isTournament:{value__:1},coinsEarnedThisRound:9000,realTimeThisRound:3600}
    ]
  },{snapshotRef:"SJI:fixture:wrapped-export",observedAt:"2026-12-09T00:00:00Z"});
  assert.equal(adapted.status,"adapted");
  assert.equal(adapted.snapshotRef,"SJI:fixture:wrapped-export");
  assert.equal(adapted.saveFormatVersion,"39");
  assert.equal(adapted.accountFacts[0].value,123456);
  assert.equal(adapted.history[0].runType,"FARMING");
  assert.equal(adapted.history[0].tier,10);
  assert.equal(adapted.history[0].coinsEarned,7200);
  assert.equal(adapted.history[0].realTimeSeconds,3600);
  assert.equal(adapted.history[0].sourceFields.coinsEarned,"coinsEarnedThisRound");
  assert.equal(adapted.history[0].sourceFields.realTime,"realTimeThisRound");
  assert.equal(adapted.history[1].runType,"TOURNAMENT");
  const economy = calculateFarmingEconomy(adapted.history,{evidenceSources:adapted.evidenceSources});
  assert.equal(economy.historical.sampleCount,1);
  assert.equal(economy.historical.median,7200);
  const accountContext = buildDecisionAccountContext(adapted,economy);
  assert.equal(accountContext.accountRef,"SJI:fixture:wrapped-export");
});


test("official export adapter refuses to invent a snapshot identity", () => {
  const adapted = adaptTheTowerSdkOfficialExport({versionNumber:39,battleHistory:[]});
  assert.equal(adapted.status,"invalid_input");
  assert.equal(adapted.reason,"explicit_snapshot_reference_required");
  assert.deepEqual(adapted.evidenceSources,[]);
});

test("official export adapter fails closed when serialized BattleHistory size is absent", () => {
  const adapted = adaptTheTowerSdkOfficialExport({
    versionNumber:39,
    battleHistory:{_items:[{tier:10,isTournament:false,coinsEarned:100,realTime:3600}]}
  },{snapshotRef:"SJI:fixture:missing-list-size"});
  assert.equal(adapted.status,"indeterminate");
  assert.equal(adapted.reason,"battle_history_live_size_missing_or_invalid");
  assert.equal(adapted.history.length,0);
});

test("official export adapter does not assume an unclassified run is farming", () => {
  const adapted = adaptTheTowerSdkOfficialExport({
    versionNumber:39,
    battleHistory:[{tier:10,coinsEarned:100,realTime:3600}]
  },{snapshotRef:"SJI:fixture:unclassified-run"});
  assert.equal(adapted.history[0].runType,"UNKNOWN");
  const economy = calculateFarmingEconomy(adapted.history,{evidenceSources:adapted.evidenceSources});
  assert.equal(economy.historical.sampleCount,0);
  assert.equal(economy.historical.excludedRuns[0].reason,"run_type_missing_or_unclassified");
});

test("official export adapter follows pinned SDK duration normalization for milliseconds and TimeSpan ticks", () => {
  const adapted = adaptTheTowerSdkOfficialExport({
    versionNumber:39,
    battleHistory:[
      {isTournament:false,coinsEarned:100,realTime:180000},
      {isTournament:false,coinsEarned:100,realTime:3600},
      {isTournament:false,coinsEarned:100,realTime:{typeName:"System.TimeSpan",value__:"90000000000"}},
      {isTournament:false,coinsEarned:100,realTime:{__type:"BigInt",__value:"36000000000"}},
      {isTournament:false,coinsEarned:100,realTime:{totalSeconds:7200}}
    ]
  },{snapshotRef:"SJI:fixture:duration-units"});
  assert.equal(adapted.status,"adapted");
  assert.deepEqual(adapted.history.map(run=>run.realTimeSeconds),[180,3600,9000,3600,7200]);
  assert.ok(adapted.sourceUrls.some(url=>url.endsWith("/src/save/battle/duration.ts")));
});


test("purchase CPH uses the mean of the ten newest eligible farming runs", () => {
  const history = Array.from({length:12},(_,index)=>({
    runId:`run-${index+1}`,runType:"FARMING",tier:10,
    battleDate:new Date(Date.UTC(2026,11,index+1)).toISOString(),
    coinsEarned:(index+1)*3600,realTimeSeconds:3600,provenanceRef:"SJI:recent-history"
  }));
  const economy = calculateFarmingEconomy(history,{
    evidenceSources:[{ref:"SJI:recent-history",owner:"SJI",status:"verified"}]
  });
  assert.equal(economy.historical.recent10.sampleCount,10);
  assert.equal(economy.historical.recent10.mean,7.5*3600);
  assert.deepEqual(economy.historical.recent10.runIds,history.slice(2).reverse().map(x=>x.runId));
  assert.equal(economy.historical.recent10.ordering,"battle_date_descending");
  assert.equal(economy.historical.recent10.statistic,"arithmetic_mean");
});
