import test from "node:test";
import assert from "node:assert/strict";
import {
  SJI_SDK_READER_BINDINGS,
  readSjiSdkDomains,
  adaptSjiBattleHistoryFromSdk
} from "./sji-sdk-reader-bridge.mjs";

function fakeSdkApi(overrides = {}) {
  const api = {};
  for (const { reader } of SJI_SDK_READER_BINDINGS) {
    api[reader] = root => ({ reader, rootVersion: root.versionNumber });
  }
  return { ...api, ...overrides };
}

test("bridge invokes all 17 pinned SDK domain readers and preserves their exact outputs", () => {
  const root = { versionNumber: 39, unknownFutureField: { keep: true } };
  const api = fakeSdkApi();
  const result = readSjiSdkDomains(root, api);

  assert.equal(result.sdk.version, "0.14.1");
  assert.equal(result.sdkRoot, root);
  assert.equal(result.readerCoverage.requested, 17);
  assert.equal(result.readerCoverage.returned, 17);
  assert.equal(result.readerCoverage.counts.read, 17);
  for (const { domain, reader } of SJI_SDK_READER_BINDINGS) {
    assert.deepEqual(result.extracts[domain], { reader, rootVersion: 39 });
    assert.equal(result.readerStates[domain].reader, reader);
  }
});

test("Bots, Guardians and Ultimate Weapons are first-class typed domains", () => {
  const expected = {
    readBotsFromSaveRoot: { bots: [{ name: "Golden Bot" }] },
    readGuardiansFromSaveRoot: { chips: [{ slotIndex: 0 }] },
    readUltimateWeaponsFromSaveRoot: { slots: [{ slotIndex: 0 }] }
  };
  const result = readSjiSdkDomains({ versionNumber: 39 }, fakeSdkApi(
    Object.fromEntries(Object.entries(expected).map(([name, value]) => [name, () => value]))
  ));

  assert.equal(result.extracts.bots.bots[0].name, "Golden Bot");
  assert.equal(result.extracts.guardians.chips[0].slotIndex, 0);
  assert.equal(result.extracts.ultimateWeapons.slots[0].slotIndex, 0);
});

test("null and empty SDK outputs remain distinguishable from missing reader exports", () => {
  const api = fakeSdkApi({
    readBotsFromSaveRoot: () => null,
    readGuardiansFromSaveRoot: () => [],
    readUltimateWeaponsFromSaveRoot: undefined
  });
  const result = readSjiSdkDomains({ versionNumber: 39 }, api);

  assert.equal(result.readerStates.bots.status, "no_data");
  assert.equal(result.readerStates.guardians.status, "empty");
  assert.equal(result.readerStates.ultimateWeapons.status, "unavailable");
  assert.equal(result.readerCoverage.counts.no_data, 1);
  assert.equal(result.readerCoverage.counts.empty, 1);
  assert.equal(result.readerCoverage.counts.unavailable, 1);
});

test("one SDK reader failure is isolated and reported without dropping other domains", () => {
  const result = readSjiSdkDomains({ versionNumber: 39 }, fakeSdkApi({
    readGuardiansFromSaveRoot: () => { throw new Error("synthetic reader failure"); }
  }));
  assert.equal(result.readerStates.guardians.status, "error");
  assert.equal(result.readerStates.guardians.reason, "synthetic reader failure");
  assert.ok(result.extracts.bots);
});

test("invalid root or SDK API fails closed", () => {
  assert.throws(() => readSjiSdkDomains([], fakeSdkApi()), /sdkRoot_must_be_an_object/);
  assert.throws(() => readSjiSdkDomains({}, null), /sdk_save_api_must_be_an_object/);
});

test("Battle History adapter consumes SDK-normalized rows and delegates duration parsing to SDK", () => {
  const sdkRows = [
    { tier: 10, isTournament: false, coinsEarned: { __value: "7200" }, realTime: 180000, battleDate: "2026-12-01T00:00:00Z" },
    { tier: 11, isTournament: true, coinsEarned: 9000, realTime: 3600 },
    { tier: 10, coinsEarned: 300, realTime: 3600 }
  ];
  const durationCalls = [];
  const result = adaptSjiBattleHistoryFromSdk(sdkRows, {
    snapshotRef: "SJI:synthetic:snapshot",
    observedAt: "2026-12-10T00:00:00Z",
    readDurationSecondsFromSave(value) {
      durationCalls.push(value);
      return value === 180000 ? 180 : value;
    }
  });

  assert.equal(result.status, "adapted");
  assert.equal(result.battleRunCount, 3);
  assert.deepEqual(result.history.map(run => run.runType), ["FARMING", "TOURNAMENT", "UNKNOWN"]);
  assert.equal(result.history[0].coinsEarned, 7200);
  assert.equal(result.history[0].realTimeSeconds, 180);
  assert.equal(result.history[0].sourceFields.sdkReader, "listImportableBattleRuns");
  assert.equal(result.history[0].provenanceRef, "SJI:synthetic:snapshot:battleHistory");
  assert.deepEqual(durationCalls, [180000, 3600, 3600]);
  assert.equal(result.rawSdkRunsPreserved, sdkRows);
});

test("Battle History adapter does not invent missing snapshot identity or duration semantics", () => {
  assert.equal(adaptSjiBattleHistoryFromSdk([], {}).status, "invalid_input");
  assert.equal(adaptSjiBattleHistoryFromSdk([], {
    snapshotRef: "SJI:synthetic:no-duration-reader"
  }).status, "unsupported");
  assert.equal(adaptSjiBattleHistoryFromSdk(null, {
    snapshotRef: "SJI:synthetic:bad-history",
    readDurationSecondsFromSave: () => null
  }).status, "indeterminate");
});

test("Battle History preserves unknown tournament classification and null durations", () => {
  const result = adaptSjiBattleHistoryFromSdk(
    [{ coinsEarned: 0, realTime: null }],
    { snapshotRef: "SJI:synthetic:unknown", readDurationSecondsFromSave: () => null }
  );
  assert.equal(result.history[0].runType, "UNKNOWN");
  assert.equal(result.history[0].coinsEarned, 0);
  assert.equal(result.history[0].realTimeSeconds, null);
});
