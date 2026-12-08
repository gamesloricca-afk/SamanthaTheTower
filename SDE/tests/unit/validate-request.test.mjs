import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { validateRequest } from "../../src/index.mjs";
const fixture = JSON.parse(fs.readFileSync(new URL("../fixtures/third-uw-request.json", import.meta.url), "utf8"));

test("accepts a structurally valid supported request", () => assert.deepEqual(validateRequest(fixture), []));
test("rejects unsupported schema and policy versions", () => {
  const bad = structuredClone(fixture); bad.schemaVersion = "9.0.0"; bad.policyVersion = "9.0.0";
  const errors = validateRequest(bad);
  assert.ok(errors.some(x => x.includes("/schemaVersion")));
  assert.ok(errors.some(x => x.includes("/policyVersion")));
});
test("rejects duplicate alternative identifiers", () => {
  const bad = structuredClone(fixture); bad.alternatives[1].id = "SM";
  assert.ok(validateRequest(bad).some(x => x.includes("unique")));
});
test("rejects missing objective", () => {
  const bad = structuredClone(fixture); bad.objective.description = "";
  assert.ok(validateRequest(bad).some(x => x.includes("/objective/description")));
});
test("rejects undeclared request fields", () => {
  const bad = structuredClone(fixture); bad.unexpected = true;
  assert.ok(validateRequest(bad).some(x => x.includes("must NOT have additional properties")));
});
test("preserves unknown account fact payloads while validating its envelope", () => {
  const withUnknown = structuredClone(fixture);
  withUnknown.accountContext.facts[0].futureField = { raw: "preserve-me" };
  assert.deepEqual(validateRequest(withUnknown), []);
  assert.deepEqual(withUnknown.accountContext.facts[0].futureField, { raw: "preserve-me" });
});

test("cost entries require an explicit cost type and provenance slot", () => {
  const bad = structuredClone(fixture);
  bad.alternatives[0].costs = [{resource:"Stones",amount:10,unit:"Stones",costType:"direct"}];
  assert.ok(validateRequest(bad).some(x => x.includes("provenance")));
});


test("provisional GKB Lab costs remain usable for hypothesis evaluation", () => {
  const request = structuredClone(fixture);
  request.alternatives[0].label = "Chrono Field Duration Lab";
  request.alternatives[0].costs = [{
    resource:"Coins",amount:1000000000,unit:"Coins",costType:"direct",
    provenance:{ref:"fixture:GKB:lab-cost",owner:"GKB",status:"unverified"}
  }];
  request.evidence.sources.push({ref:"fixture:GKB:lab-cost",owner:"GKB",status:"unverified"});
  assert.deepEqual(validateRequest(request),[]);
});
