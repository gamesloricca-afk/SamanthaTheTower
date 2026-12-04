import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { runPlayerSaveValidation } from "./sji-validation-runner.mjs";

const require = createRequire(import.meta.url);
const { STATUS, FIELD_STATE, parseAccountJson, createManualUap, mergeHybrid } = require("../src/sji.js");

function firstLeaf(node, prefix = "") {
  for (const [key, value] of Object.entries(node)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      const nested = firstLeaf(value, path);
      if (nested) return nested;
    } else {
      return { path, value };
    }
  }
  return null;
}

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

test("player declaration is the decision value when it differs from JSON", async () => {
  const fixturePath = fileURLToPath(new URL("../../fixtures/player-saves/loricca.json", import.meta.url));
  const raw = await readFile(fixturePath, "utf8");
  const parsed = parseAccountJson(raw);
  const leaf = firstLeaf(parsed.uap.workshop, "workshop");
  assert.ok(leaf, "fixture must map at least one workshop leaf field");
  const fieldPath = leaf.path;
  const jsonObservedValue = leaf.value;
  const playerDeclaredValue = "__synthetic_player_declaration__";
  const merged = mergeHybrid(parsed, { [fieldPath]: { value: playerDeclaredValue, observedAt: "2026-12-04T00:00:00.000Z" } });
  assert.equal(merged.status, STATUS.PARTIALLY_AVAILABLE);
  assert.deepEqual(merged.discrepancies.map((item) => item.path), [fieldPath]);
  assert.equal(fieldPath.split(".").reduce((node, key) => node[key], merged.uap), playerDeclaredValue);
  assert.equal(merged.uap.provenance[fieldPath].decisionSource, "PLAYER_DECLARATION");
  assert.equal(merged.uap.provenance[fieldPath].fieldState, FIELD_STATE.PLAYER_DECLARED_JSON_DISCREPANCY);
  assert.deepEqual(merged.uap.provenance[fieldPath].jsonObservedValue, jsonObservedValue);
  assert.deepEqual(merged.discrepancies[0].decisionValue, playerDeclaredValue);
  assert.deepEqual(merged.discrepancies[0].jsonValue, jsonObservedValue);
});

test("manual declaration fills a field absent from JSON and remains authoritative", async () => {
  const fixturePath = fileURLToPath(new URL("../../fixtures/player-saves/loricca.json", import.meta.url));
  const parsed = parseAccountJson(await readFile(fixturePath, "utf8"));
  const path = "workshop.player_declared_only";
  const merged = mergeHybrid(parsed, { [path]: { value: 200, observedAt: "2026-12-04T00:00:00.000Z" } });
  assert.equal(merged.uap.workshop.player_declared_only, 200);
  assert.equal(merged.uap.provenance[path].decisionSource, "PLAYER_DECLARATION");
  assert.equal(merged.uap.provenance[path].fieldState, FIELD_STATE.PRESENT_USER_REPORTED);
  assert.equal(merged.discrepancies.length, 0);
});

test("latest player declaration replaces the prior decision value and records correction history", async () => {
  const fixturePath = fileURLToPath(new URL("../../fixtures/player-saves/loricca.json", import.meta.url));
  const parsed = parseAccountJson(await readFile(fixturePath, "utf8"));
  const leaf = firstLeaf(parsed.uap.workshop, "workshop");
  assert.ok(leaf, "fixture must map at least one workshop leaf field");
  const path = leaf.path;
  const first = mergeHybrid(parsed, { [path]: { value: 200 } });
  const second = mergeHybrid(first, { [path]: { value: 250, observedAt: "2026-12-04T00:05:00.000Z" } });
  assert.equal(path.split(".").reduce((node, key) => node[key], second.uap), 250);
  assert.deepEqual(second.uap.provenance[path].jsonObservedValue, leaf.value);
  assert.equal(second.uap.provenance[path].playerDeclaredValue, 250);
  assert.equal(second.uap.correction_history.length, 1);
  assert.equal(second.uap.correction_history[0].previousPlayerDeclaration, 200);
  assert.equal(second.uap.correction_history[0].newPlayerDeclaration, 250);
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
