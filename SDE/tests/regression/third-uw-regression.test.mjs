import test from "node:test";
import assert from "node:assert/strict";
import { evaluateDecision } from "../../src/index.mjs";
import fixture from "../fixtures/third-uw-request.json" with { type:"json" };

test("GT plus BH third-UW scenario does not assume unsupported mechanics or rank SM/PS/ILM", () => {
  const result=evaluateDecision(fixture);
  assert.equal(result.status,"comparative_only");
  assert.equal(result.recommendation,null);
  assert.equal(result.alternatives.length,3);
  assert.equal(result.calculationTrace.find(x=>x.step==="scoring").result,"not_performed");
});
