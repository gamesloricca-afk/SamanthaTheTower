import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { runPlayerSaveValidation } from "./sji-validation-runner.mjs";

const require = createRequire(import.meta.url);
const { STATUS, FIELD_STATE, parseAccountJson, createManualUap, mergeHybrid } = require("../src/sji.js");

test("four existing player saves satisfy the current structural contract", async () => {
  const results = await runPlayerSaveValidation();
  assert.equal(results.length, 4);
  for (const result of results) {
    assert.ok([STATUS.VALID, STATUS.VALID_WITH_WARNINGS].includes(result.status), result.fixture);
    assert.equal(result.errors, 0, result.fixture);
    assert.equal(result.rootFieldsChecked, 437, result.fixture);
    assert.equal(result.missingRootFields, 0, result.fixture);
    assert.equal(result.unknownRootFields, 0, result.fixture);
    assert.equal(result.arrayContractsChecked, 38, result.fixture);
    assert.ok(result.nestedContractsChecked > 0, result.fixture);
    assert.equal(result.schemaSupport, "STRUCTURAL_ONLY", result.fixture);
    assert.ok(result.warningCodes.includes("SCHEMA_REGISTRY_NOT_VERIFIED"), result.fixture);
  }
});

test("cross-reference gap remains visible and is not misreported as covered", async () => {
  const results = await runPlayerSaveValidation();
  for (const result of results) assert.equal(result.crossReferencesChecked, 0, result.fixture);
});

test("manual observations remain user-reported", () => {
  const manual = createManualUap({
    "workshop.staging_probe": { value: 7, approximate: true, note: "synthetic test" }
  });
  assert.equal(manual.status, STATUS.PARTIALLY_AVAILABLE);
  assert.equal(manual.uap.provenance["workshop.staging_probe"].fieldState, FIELD_STATE.PRESENT_USER_REPORTED);
  assert.equal(manual.uap.provenance["workshop.staging_probe"].validationScope, "USER_REPORTED_ONLY");
});

test("hybrid disagreement preserves JSON value and records conflict", async () => {
  const results = await runPlayerSaveValidation();
  assert.equal(results.length, 4);
  const { readFile } = await import("node:fs/promises");
  const { fileURLToPath } = await import("node:url");
  const path = await import("node:path");
  const fixturePath = fileURLToPath(new URL("../../fixtures/player-saves/loricca.json", import.meta.url));
  const raw = await readFile(path.default ? path.default.join(path.default.dirname(fixturePath), "loricca.json") : fixturePath, "utf8");
  const parsed = parseAccountJson(raw);
  const domain = Object.keys(parsed.uap.workshop)[0];
  assert.ok(domain, "fixture must map at least one workshop field");
  const fieldPath = `workshop.${domain}`;
  const original = parsed.uap.workshop[domain];
  const merged = mergeHybrid(parsed, { [fieldPath]: { value: "__synthetic_conflict__" } });
  assert.equal(merged.status, STATUS.PARTIALLY_AVAILABLE);
  assert.deepEqual(merged.conflicts.map((item) => item.path), [fieldPath]);
  assert.deepEqual(merged.uap.workshop[domain], original);
});

test("unsafe manual paths are rejected", () => {
  assert.throws(() => createManualUap({
    "__proto__.polluted": { value: true }
  }), /unsafe path/);
});

test("oversized input is rejected before parsing", () => {
  const parsed = parseAccountJson("{}", { maxBytes: 1 });
  assert.equal(parsed.status, STATUS.INVALID);
  assert.equal(parsed.report.errors[0].code, "INPUT_TOO_LARGE");
});
