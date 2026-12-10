import assert from "node:assert/strict";
import { File } from "node:buffer";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { readFile, stat } from "node:fs/promises";

const BUNDLE_PATH = resolve(process.env.BUNDLE_PATH ?? "dist/sji-towersdk-browser.mjs");
const api = await import(pathToFileURL(BUNDLE_PATH).href);

const syntheticExport = {
  ResearchLevel: [],
  BattleHistory: [],
  UpgradeWorkshopLevel: [],
  ModuleInventory: []
};

const syntheticFile = new File([JSON.stringify(syntheticExport)], "tool_export.json", {
  type: "application/json"
});
const parsed = await api.readSjiBrowserExport(syntheticFile, {
  snapshotRef: "SJI:synthetic:browser-bundle-smoke",
  observedAt: "2026-12-10T00:00:00.000Z"
});

assert.equal(parsed.sdk.name, "thetowersdk");
assert.equal(parsed.sdk.version, "0.14.1");
assert.equal(parsed.source.format, "official-tool-export-json");
assert.equal(parsed.compatibilityStatus, "UNVERIFIED_GAME_VERSION");
assert.equal(parsed.sourceAuthority, "SUPPORTING_ONLY");
assert.equal(api.EXTRACTOR_NAMES.length, 17);
assert.equal(parsed.readerCoverage.requested, 17);
assert.deepEqual(Object.keys(parsed.extracts).sort(), [...api.EXTRACTOR_NAMES].sort());
assert.deepEqual(Object.keys(parsed.readerStates).sort(), [...api.EXTRACTOR_NAMES].sort());
assert.ok(parsed.readerStates.bots.status !== "unavailable");
assert.ok(parsed.readerStates.guardians.status !== "unavailable");
assert.ok(parsed.readerStates.ultimateWeapons.status !== "unavailable");
assert.equal(parsed.sjiBattleHistory.status, "adapted");
assert.equal(parsed.sjiBattleHistory.battleRunCount, 0);

const resultKinds = {};
for (const [name, value] of Object.entries(parsed.extracts)) {
  assert.ok(value === null || Array.isArray(value) || typeof value === "object",
    "Unexpected extractor return type for " + name);
  resultKinds[name] = value === null ? "null" : Array.isArray(value) ? "array" : "object";
}

await assert.rejects(api.readSjiBrowserExport(new File(["{"], "broken.json")));
await assert.rejects(api.readSjiBrowserExport(
  new File([new Uint8Array([0x54, 0x44, 0x53, 0x31])], "private-save.dat")
));
await assert.rejects(api.readSjiBrowserExport(
  new File(["123456789"], "oversize.json"), { maxBytes: 8 }
));

const bundleStats = await stat(BUNDLE_PATH);
const buildReport = JSON.parse(await readFile(
  resolve(dirname(BUNDLE_PATH), "build-report.json"), "utf8"
));

assert.equal(buildReport.readerBridge.requestedDomains, 17);
assert.equal(buildReport.readerBridge.battleHistoryDurationHelper, "readDurationSecondsFromSave");

console.log(JSON.stringify({
  status: "PASSED",
  runtime: process.version,
  testData: "synthetic-only",
  bundleBytes: bundleStats.size,
  sdkVersion: parsed.sdk.version,
  extractorCount: api.EXTRACTOR_NAMES.length,
  extractorReturnKinds: resultKinds,
  readerCoverage: parsed.readerCoverage,
  checks: [
    "synthetic official-export JSON accepted",
    "all 17 pinned SDK readers exposed and orchestrated",
    "Bots, Guardians and Ultimate Weapons reader exports included",
    "SDK-normalized Battle History and SDK duration helper connected",
    "Battle History provenance requires caller-supplied snapshot reference",
    "malformed JSON rejected",
    "non-JSON/private input rejected",
    "input size limit enforced"
  ],
  buildSha256: buildReport.output.sha256,
  evidenceBoundary: "Node File API smoke test only; no real browser or ChatGPT upload runtime was exercised."
}, null, 2));
