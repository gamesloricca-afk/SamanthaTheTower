import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { evaluateDecision } from "../../src/index.mjs";
const fixture = JSON.parse(fs.readFileSync(new URL("../fixtures/third-uw-request.json", import.meta.url), "utf8"));

test("GT plus BH third-UW scenario does not assume unsupported mechanics or rank SM/PS/ILM", () => {
  const result=evaluateDecision(fixture);
  assert.equal(result.status,"comparative_only");
  assert.equal(result.recommendation,null);
  assert.equal(result.alternatives.length,3);
  assert.equal(result.calculationTrace.find(x=>x.step==="scoring").result,"not_performed");
});
