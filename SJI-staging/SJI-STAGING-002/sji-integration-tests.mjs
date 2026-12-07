import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { runPlayerSaveValidation } from "./sji-validation-runner.mjs";

const require = createRequire(import.meta.url);
const { STATUS, FIELD_STATE, parseAccountJson, createManualUap, mergeHybrid, validateCrossReferences } = require("../src/sji.js");
const { adaptTowerSdkModules } = await import("./sji-sdk-adapter.mjs");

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

test("manifest cross-reference checks execute on existing player saves", async () => {
  const results = await runPlayerSaveValidation();
  for (const result of results) assert.ok(result.crossReferencesChecked > 0, result.fixture);
});

test("registry fingerprint matches the exact manifest snapshot consumed by the parser", async () => {
  const manifestText = await readFile(new URL("../schemas/uap-schema-snapshot.json", import.meta.url), "utf8");
  const registryText = await readFile(new URL("../schemas/version-registry.json", import.meta.url), "utf8");
  const manifestBlobSha = createHash("sha1")
    .update(`blob ${Buffer.byteLength(manifestText)}\\0`)
    .update(manifestText)
    .digest("hex");
  const registry = JSON.parse(registryText);
  assert.equal(registry.schemas.length, 1);
  assert.equal(registry.schemas[0].manifestBlobSha, manifestBlobSha);
});

test("Loricca 1301/35 export remains unsupported without a validated registry entry", async () => {
  const fixturePath = fileURLToPath(new URL("../../fixtures/player-saves/loricca.json", import.meta.url));
  const payload = JSON.parse(await readFile(fixturePath, "utf8"));
  payload.ExportVersion = 1;
  payload.VersionNumber = 1301;
  payload.DataVersion = 35;
  const result = parseAccountJson(JSON.stringify(payload));
  assert.equal(result.status, STATUS.UNSUPPORTED_VERSION);
  assert.equal(result.schema.supportLevel, "NONE");
  assert.equal(Object.keys(result.uap.provenance).length, 0);
  assert.equal(JSON.parse(result.rawSource).VersionNumber, 1301);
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


test("cross-reference validator enforces available manifest relationships", () => {
  const module = (guid) => ({ Guid: guid, Effects: Array(8).fill(0), EffectLocked: Array(8).fill(false) });
  const data = {
    ModuleInventory: [module("duplicate-guid")],
    ModuleEquipped: [module("duplicate-guid")],
    AssistModuleSlots: [{ EquippedModule: null }],
    ModulePresets: [{ PrimaryModuleGuids: ["missing-guid"], AssistModuleGuids: ["duplicate-guid"] }],
    GlobalPresets: [{ WorkshopIndex: 0, ModulesIndex: 9, GuardiansIndex: 0 }],
    ModulePresetsTarget: [],
    GuardianPresets: [{}],
    BotPresets: [],
    CurrentGlobalPreset: 0,
    CurrentModulePreset: 9,
    CurrentGuardianPreset: 0,
    CurrentBotPreset: 0,
    SlotPresetCardAssignedBool: [true, false],
    SlotPresetCardInt: [40, 99],
    BattleStartSlotCardAssignedBool: [true],
    BattleStartSlotCardInt: [39],
    ProfileRelics: [350],
    CompletedLabs: [{ labNumber: 260 }],
    PerksPicked: [{ Perk: 50 }],
    BannedPerksIndex: [50]
  };
  const report = { errors: [], warnings: [], checks: { crossReferences: 0 } };
  validateCrossReferences(data, report);
  const codes = report.errors.map((item) => item.code);
  assert.ok(codes.includes("MODULE_GUID_DUPLICATE"));
  assert.ok(codes.includes("GLOBAL_PRESET_INDEX_INVALID"));
  assert.ok(codes.includes("CURRENT_PRESET_INDEX_INVALID"));
  assert.ok(codes.includes("CARD_SLOT_REFERENCE_INVALID"));
  assert.ok(codes.includes("PROFILE_RELIC_REFERENCE_INVALID"));
  assert.ok(codes.includes("COMPLETED_LAB_REFERENCE"));
  assert.ok(codes.includes("PERK_REFERENCE"));
  assert.ok(codes.includes("BANNED_PERK_REFERENCE_INVALID"));
  assert.ok(report.warnings.some((item) => item.code === "MODULE_PRESET_GUID_UNRESOLVED"));
  assert.ok(report.checks.crossReferences >= 8);
  assert.ok(!codes.includes("CARD_SLOT_REFERENCE_INVALID") || report.errors.filter((item) => item.code === "CARD_SLOT_REFERENCE_INVALID").length === 1);
});

test("TowerSDK adapter produces a supporting sidecar without claiming version compatibility", () => {
  const adapted = adaptTowerSdkModules({
    inventory: [{ guid: "synthetic-guid", infoIndex: 12, rarityEnum: 3, level: 5, effects: [1], effectLocked: [false], favorite: true }],
    equipped: [{ guid: "equipped-guid", role: "primary", slotKey: "primary:Cannon", infoIndex: 12 }],
    warnings: ["synthetic warning"],
    skippedUnknownInventory: 1
  }, { sdkVersion: "0.14.1", gameVersion: { ExportVersion: 1, VersionNumber: 1262, DataVersion: 32 } });
  assert.equal(adapted.compatibilityStatus, "UNVERIFIED_GAME_VERSION");
  assert.equal(adapted.versionTupleVerified, false);
  assert.equal(adapted.sourceAuthority, "SUPPORTING_ONLY");
  assert.equal(adapted.decisionAuthority, "PLAYER_DECLARATION");
  assert.equal(adapted.rawSourcePreserved, true);
  assert.equal(adapted.derived.inventory[0].Guid, "synthetic-guid");
  assert.equal(adapted.derived.equipped[0].module.Guid, "equipped-guid");
  assert.ok(adapted.warnings.some((warning) => warning.includes("skipped unknown inventory")));
  assert.throws(() => adaptTowerSdkModules({}, { sdkVersion: "0.15.0" }), /Unsupported TowerSDK version/);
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
