import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { readSjiSdkDomains } from "../../SJI-staging/SJI-SDK-TO-UAP-TRACEABILITY-001/sji-sdk-reader-bridge.mjs";
import { buildChainLightningDecisionRequest } from "./src/build-chain-lightning-request.mjs";

const require = createRequire(import.meta.url);
const sdkSave = require("thetowersdk/save");
assert.equal(typeof sdkSave.readToolExportJson, "function");
assert.equal(typeof sdkSave.readUltimateWeaponsFromSaveRoot, "function");
assert.equal(Number.isInteger(sdkSave.UW_CATALOG_SLOT_COUNT), true);

const sjiSourceDir = process.env.SJI_SOURCE_DIR;
if (!sjiSourceDir) throw new Error("SJI_SOURCE_DIR must point to the checked-out SJI source directory.");
const sjiSource = await import(pathToFileURL(resolve(sjiSourceDir, "src/account-evidence.mjs")).href);
assert.equal(typeof sjiSource.extractMappedFacts, "function");

const bytes = await readFile(resolve("fixtures/synthetic-save-root.json"));
const parsedRoot = sdkSave.readToolExportJson(
  new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength)
);
assert.ok(parsedRoot && typeof parsedRoot === "object" && !Array.isArray(parsedRoot));

const bridge = readSjiSdkDomains(parsedRoot, sdkSave, { sdkVersion: "0.14.1" });
const uw = bridge.extracts.ultimateWeapons;
assert.equal(bridge.readerStates.ultimateWeapons.status, "read");
assert.ok(uw && Array.isArray(uw.slots));
assert.equal(uw.slots.length, sdkSave.UW_CATALOG_SLOT_COUNT);
assert.equal(uw.slots[0].unlocked, false);
assert.equal(uw.slots.filter(slot => slot.unlocked === true).length, 3);
assert.deepEqual(uw.warnings, []);

const gameVersion = `synthetic-v${parsedRoot.versionNumber}`;
const mappingRef = "GKB:SYNTH:FIELD-MAP-STONES";
const mapped = sjiSource.extractMappedFacts(
  parsedRoot,
  [{
    field: "stones",
    path: "stones",
    saveVersion: gameVersion,
    unit: "Power Stones",
    provenance: { ref: mappingRef, status: "supported" }
  }],
  {
    saveVersion: gameVersion,
    evidenceSources: [{
      ref: mappingRef,
      owner: "GKB",
      status: "supported"
    }]
  }
);
assert.deepEqual(mapped.errors, []);
const mappedStones = mapped.facts.find(fact => fact.field === "stones");
assert.equal(mappedStones?.state, "known");
assert.equal(mappedStones?.value, 420);

const observedAt = "2026-12-31T00:00:00Z";
const sji = {
  owner: "SJI",
  evidenceSourceRegistered: true,
  sdkVersion: bridge.sdk.version,
  gameVersion,
  gameVersionCompatibility: "verified",
  expectedUwSlotCount: sdkSave.UW_CATALOG_SLOT_COUNT,
  snapshotRef: "SJI:SYNTH:SDK-READER-001",
  observedAt,
  readerStates: bridge.readerStates,
  ultimateWeapons: uw,
  accountFacts: {
    stones: {
      state: mappedStones.state,
      value: mappedStones.value,
      provenance: {
        owner: "SJI",
        ref: "SJI:SYNTH:SDK-READER-001",
        status: "supported"
      }
    }
  }
};
const input = JSON.parse(await readFile(resolve("fixtures/synthetic-inputs.json"), "utf8"));
const gkb = structuredClone(input.completeAffordable.gkb);
gkb.unlockCost.applicableGameVersion = gameVersion;
const built = buildChainLightningDecisionRequest({
  requestId: "SDE-CL-PILOT-SDK-SYNTH-001",
  playerDeclaration: input.completeAffordable.playerDeclaration,
  objective: input.completeAffordable.objective,
  sji,
  gkb
});
assert.equal(built.status, "ready", JSON.stringify(built));

const sdeDir = process.env.SDE_SOURCE_DIR;
if (!sdeDir) throw new Error("SDE_SOURCE_DIR is required.");
const sde = await import(pathToFileURL(resolve(sdeDir, "src/index.mjs")).href);
const errors = sde.validateRequest(built.request);
assert.deepEqual(errors, []);
const result = sde.evaluateDecision(built.request);
assert.equal(result.status, "comparative_only");
assert.equal(result.recommendation, null);
assert.equal(result.alternatives.find(item => item.id === "BUY_NOW").feasibility.status, "feasible");

console.log(JSON.stringify({
  pilot: "SDE-CHAIN-LIGHTNING-PILOT-001",
  test: "synthetic raw save -> TowerSDK 0.14.1 -> SJI bridge + SJI field mapper -> pilot adapter -> canonical SDE v3",
  status: "PASS",
  sdkVersion: bridge.sdk.version,
  sdkExpectedUwSlots: sdkSave.UW_CATALOG_SLOT_COUNT,
  sjiUltimateWeaponsReader: bridge.readerStates.ultimateWeapons.status,
  chainLightningSlotZeroUnlocked: uw.slots[0].unlocked,
  syntheticOwnedUwCount: uw.slots.filter(slot => slot.unlocked === true).length,
  sjiStonesMapping: mappedStones.state,
  syntheticPowerStones: mappedStones.value,
  sdeDecisionStatus: result.status,
  recommendation: result.recommendation
}, null, 2));
