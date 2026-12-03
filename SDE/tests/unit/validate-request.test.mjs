import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { validateRequest } from "../../src/index.mjs";
const fixture = JSON.parse(fs.readFileSync(new URL("../fixtures/third-uw-request.json", import.meta.url), "utf8"));

test("accepts a structurally valid supported request", () => assert.deepEqual(validateRequest(fixture), []));
test("rejects unsupported schema and policy versions", () => {
  const bad = structuredClone(fixture); bad.schemaVersion = "9.0.0"; bad.policyVersion = "9.0.0";
  assert.ok(validateRequest(bad).some(x => x.includes("unsupported schemaVersion")));
  assert.ok(validateRequest(bad).some(x => x.includes("unsupported policyVersion")));
});
test("rejects duplicate alternative identifiers", () => {
  const bad = structuredClone(fixture); bad.alternatives[1].id = "SM";
  assert.ok(validateRequest(bad).some(x => x.includes("unique")));
});
test("rejects missing objective", () => {
  const bad = structuredClone(fixture); bad.objective.description = "";
  assert.ok(validateRequest(bad).some(x => x.includes("objective.description")));
});
