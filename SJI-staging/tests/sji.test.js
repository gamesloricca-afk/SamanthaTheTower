"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const {
  parseAccountJson,
  createManualUap,
  mergeHybrid,
  STATUS,
  FIELD_STATE
} = require("../src/sji");

const manifest = require("../schemas/uap-schema-snapshot.json");
const registry = require("../schemas/version-registry.json");
const fixture = fs.readFileSync(path.join(__dirname,"../fixtures/synthetic-valid.json"),"utf8");

test("recognizes the exact registered version and returns a structural-only partial UAP", () => {
  const result = parseAccountJson(fixture,{manifest,registry});
  assert.equal(result.status,STATUS.PARTIALLY_AVAILABLE);
  assert.equal(result.schema.supportLevel,"STRUCTURAL_ONLY");
  assert.equal(result.uap.game_version.ExportVersion,1);
  assert.equal(result.uap.account_identity.economy.Coins,123456);
  assert.equal(result.uap.provenance["account_identity.economy.Coins"].sourceType,"JSON");
  assert.equal(result.uap.provenance["account_identity.economy.Coins"].fieldState,FIELD_STATE.PRESENT_VALIDATED);
  assert.equal(result.rawSource,fixture);
  assert.equal(Object.hasOwn(result.uap,"raw_account_data"),false);
});

test("preserves unknown root values in raw source and reports their paths", () => {
  const payload = JSON.parse(fixture);
  payload.FutureField = {nested:[1,2,3]};
  const text = JSON.stringify(payload);
  const result = parseAccountJson(text,{manifest,registry});
  assert.ok(result.report.unknown.some(x=>x.path==="FutureField"));
  assert.equal(JSON.parse(result.rawSource).FutureField.nested[2],3);
});

test("returns PARSE_FAILED for malformed JSON", () => {
  const result = parseAccountJson('{"VersionNumber":', {manifest,registry});
  assert.equal(result.status,STATUS.PARSE_FAILED);
});

test("returns UNSUPPORTED_VERSION rather than guessing compatibility", () => {
  const payload = JSON.parse(fixture);
  payload.DataVersion = 999;
  const result = parseAccountJson(JSON.stringify(payload),{manifest,registry});
  assert.equal(result.status,STATUS.UNSUPPORTED_VERSION);
  assert.equal(result.uap.provenance && Object.keys(result.uap.provenance).length,0);
});

test("returns VERSION_UNKNOWN when version markers are absent", () => {
  const result = parseAccountJson(JSON.stringify({Coins:5}),{manifest,registry});
  assert.equal(result.status,STATUS.VERSION_UNKNOWN);
});

test("rejects root type mismatches", () => {
  const payload = JSON.parse(fixture);
  payload.Coins = "many";
  const result = parseAccountJson(JSON.stringify(payload),{manifest,registry});
  assert.equal(result.status,STATUS.INVALID);
  assert.ok(result.report.errors.some(x=>x.code==="ROOT_TYPE_MISMATCH"));
});

test("manual-first observations remain user-reported and do not become validated JSON facts", () => {
  const manual = createManualUap({
    "workshop.attackDamage":{value:120,approximate:true,observedAt:"2030-01-01T00:00:00.000Z"}
  });
  assert.equal(manual.status,STATUS.PARTIALLY_AVAILABLE);
  assert.equal(manual.uap.workshop.attackDamage,120);
  assert.equal(manual.uap.provenance["workshop.attackDamage"].fieldState,FIELD_STATE.PRESENT_USER_REPORTED);
  assert.equal(manual.uap.provenance["workshop.attackDamage"].valueKind,"APPROXIMATE");
});

test("player declaration is authoritative while the JSON observation remains preserved", () => {
  const json = parseAccountJson(fixture,{manifest,registry});
  const hybrid = mergeHybrid(json,{
    "account_identity.economy.Coins":{value:999,observedAt:"2030-01-03T00:00:00.000Z"}
  });
  assert.equal(hybrid.status,STATUS.PARTIALLY_AVAILABLE);
  assert.equal(hybrid.uap.account_identity.economy.Coins,999);
  assert.equal(hybrid.discrepancies.length,1);
  assert.equal(hybrid.discrepancies[0].jsonValue,123456);
  assert.equal(hybrid.discrepancies[0].manualValue,999);
  const provenance=hybrid.uap.provenance["account_identity.economy.Coins"];
  assert.equal(provenance.fieldState,FIELD_STATE.PLAYER_DECLARED_JSON_DISCREPANCY);
  assert.equal(provenance.decisionSource,"PLAYER_DECLARATION");
  assert.equal(provenance.jsonObservedValue,123456);
  assert.equal(provenance.playerDeclaredValue,999);
});

test("latest player declaration is retained and earlier declaration is recorded", () => {
  const json = parseAccountJson(fixture,{manifest,registry});
  const first = mergeHybrid(json,{
    "account_identity.economy.Coins":{value:999,observedAt:"2030-01-03T00:00:00.000Z"}
  });
  const second = mergeHybrid(first,{
    "account_identity.economy.Coins":{value:1001,observedAt:"2030-01-04T00:00:00.000Z"}
  });
  assert.equal(second.uap.account_identity.economy.Coins,1001);
  assert.equal(second.uap.provenance["account_identity.economy.Coins"].jsonObservedValue,123456);
  assert.equal(second.uap.provenance["account_identity.economy.Coins"].playerDeclaredValue,1001);
  assert.equal(second.uap.correction_history.length,1);
  assert.equal(second.uap.correction_history[0].previousPlayerDeclaration,999);
  assert.equal(second.uap.correction_history[0].newPlayerDeclaration,1001);
});

test("current Loricca export tuple remains unsupported until separately validated", () => {
  const payload=JSON.parse(fixture);
  payload.ExportVersion=1;
  payload.VersionNumber=1301;
  payload.DataVersion=35;
  const result=parseAccountJson(JSON.stringify(payload),{manifest,registry});
  assert.equal(result.status,STATUS.UNSUPPORTED_VERSION);
  assert.equal(result.schema.supportLevel,"NONE");
  assert.equal(Object.keys(result.uap.provenance).length,0);
  assert.equal(JSON.parse(result.rawSource).VersionNumber,1301);
});

test("rejects prototype-pollution paths in manual observations", () => {
  assert.throws(()=>createManualUap({"__proto__.polluted":{value:true}}),/unsafe/i);
});

test("enforces input size limit", () => {
  const result = parseAccountJson(" ".repeat(1024),{manifest,registry,maxBytes:10});
  assert.equal(result.status,STATUS.INVALID);
  assert.ok(result.report.errors.some(x=>x.code==="INPUT_TOO_LARGE"));
});

test("returns UNSUPPORTED_SCHEMA when version matches but no manifest fields match", () => {
  const payload = { ExportVersion: 1, VersionNumber: 1262, DataVersion: 32, unrelated: true };
  const result = parseAccountJson(JSON.stringify(payload), { manifest, registry });
  assert.equal(result.status, STATUS.UNSUPPORTED_SCHEMA);
});

test("rejects writes into reserved UAP metadata namespaces", () => {
  assert.throws(() => createManualUap({
    "validation_report.status": { value: "VALID" }
  }), /unsafe/i);
  assert.throws(() => createManualUap({
    "provenance.injected": { value: "not allowed" }
  }), /unsafe/i);
});
