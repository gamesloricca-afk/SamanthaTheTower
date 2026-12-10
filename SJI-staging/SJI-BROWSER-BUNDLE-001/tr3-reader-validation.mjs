import assert from "node:assert/strict";
import { readFile, stat, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const FIXTURE_PATH = resolve(
  process.env.FIXTURE_PATH ?? "../../fixtures/player-saves/tr3.json"
);
const BUNDLE_PATH = resolve(process.env.BUNDLE_PATH ?? "dist/sji-towersdk-browser.mjs");
const REPORT_PATH = resolve(process.env.REPORT_PATH ?? "tr3-reader-validation-report.json");
const EXPECTED_READER_COUNT = 17;

function summarizeShape(value) {
  if (value === null) return { kind: "null" };
  if (value === undefined) return { kind: "undefined" };
  if (Array.isArray(value)) return { kind: "array", itemCount: value.length };
  if (typeof value !== "object") return { kind: typeof value };
  const keys = Object.keys(value);
  let arrayFieldCount = 0;
  let nestedObjectCount = 0;
  for (const key of keys) {
    const child = value[key];
    if (Array.isArray(child)) arrayFieldCount += 1;
    else if (child !== null && typeof child === "object") nestedObjectCount += 1;
  }
  return { kind: "object", fieldCount: keys.length, arrayFieldCount, nestedObjectCount };
}

const report = {
  test: "SJI 17-reader single-fixture read-only validation",
  version: "1.0.0",
  status: "FAILED",
  runtime: { node: process.version },
  sdk: null,
  input: { status: "NOT_READ", byteCount: null },
  parser: { status: "NOT_RUN", rootFieldCount: null },
  readerCoverage: null,
  readers: {},
  battleHistory: null,
  privacy: {
    fixtureValuesIncluded: false,
    rawJsonIncluded: false,
    playerIdentifiersIncluded: false,
    errorMessagesIncluded: false,
    outputContainsAggregateMetadataOnly: true
  },
  limitations: [
    "One selected fixture only; no claim of universal account or game-version compatibility.",
    "Extractor return values are shape summaries; this test does not establish semantic correctness.",
    "SDK output remains supporting evidence and does not decide Player-Declared Authority.",
    "This GitHub Actions run is a validation harness, not the ChatGPT-hosted Samantha runtime."
  ]
};

try {
  const [bytes, fileStats] = await Promise.all([
    readFile(FIXTURE_PATH),
    stat(FIXTURE_PATH)
  ]);
  report.input = { status: "READ", byteCount: fileStats.size };

  const api = await import(pathToFileURL(BUNDLE_PATH).href);
  const file = new Blob([bytes], { type: "application/json" });
  const parsed = await api.readSjiBrowserExport(file, {
    snapshotRef: "SJI:TestAccount:Tr3:readonly-validation",
    observedAt: null
  });

  assert.equal(parsed.sdk?.name, "thetowersdk");
  assert.equal(parsed.sdk?.version, "0.14.1");
  assert.equal(parsed.source?.format, "official-tool-export-json");
  assert.equal(parsed.sourceAuthority, "SUPPORTING_ONLY");
  assert.equal(parsed.compatibilityStatus, "UNVERIFIED_GAME_VERSION");
  assert.equal(api.EXTRACTOR_NAMES.length, EXPECTED_READER_COUNT);
  assert.equal(parsed.readerCoverage?.requested, EXPECTED_READER_COUNT);

  report.sdk = { name: parsed.sdk.name, version: parsed.sdk.version };
  report.parser = {
    status: "PASSED",
    rootFieldCount: Object.keys(parsed.sdkRoot ?? {}).length
  };
  report.readerCoverage = parsed.readerCoverage;

  for (const domain of api.EXTRACTOR_NAMES) {
    const state = parsed.readerStates?.[domain];
    assert.ok(state, "Reader state missing");
    const value = parsed.extracts?.[domain];
    report.readers[domain] = {
      status: state.status,
      resultShape: summarizeShape(value),
      ...(Number.isInteger(state.itemCount) ? { itemCount: state.itemCount } : {})
    };
  }

  const failed = Object.values(parsed.readerStates).filter(
    state => state.status === "error" || state.status === "unavailable"
  ).length;
  assert.equal(Object.keys(parsed.readerStates).length, EXPECTED_READER_COUNT);
  assert.equal(Object.keys(parsed.extracts).length, EXPECTED_READER_COUNT);
  assert.equal(failed, 0);

  report.battleHistory = {
    status: parsed.sjiBattleHistory?.status ?? "MISSING",
    runCount: parsed.sjiBattleHistory?.battleRunCount ?? null
  };
  assert.equal(report.battleHistory.status, "adapted");

  report.status = "PASSED";
} catch (error) {
  // Deliberately do not serialize error.message or stack: parser errors may
  // contain fragments of source data. Keep only a generic failure class.
  report.failure = {
    name: typeof error?.name === "string" ? error.name : "Error",
    code: typeof error?.code === "string" ? error.code : null
  };
}

report.finishedAt = new Date().toISOString();
await writeFile(REPORT_PATH, JSON.stringify(report, null, 2) + "\n", "utf8");
console.log(JSON.stringify(report, null, 2));
if (report.status !== "PASSED") process.exitCode = 1;
