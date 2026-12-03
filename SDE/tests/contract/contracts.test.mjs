import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Ajv2020 from "ajv/dist/2020.js";
import { evaluateDecision, validateRequest, validateResult } from "../../src/index.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../contracts");
const requestSchema = JSON.parse(fs.readFileSync(path.join(root,"decision-request.schema.json"),"utf8"));
const resultSchema = JSON.parse(fs.readFileSync(path.join(root,"decision-result.schema.json"),"utf8"));
const fixture = JSON.parse(fs.readFileSync(new URL("../fixtures/third-uw-request.json", import.meta.url),"utf8"));

test("request and result schemas compile as JSON Schema draft 2020-12", () => {
  const ajv = new Ajv2020({strict:false,validateFormats:false,allErrors:true});
  assert.doesNotThrow(() => ajv.compile(requestSchema));
  assert.doesNotThrow(() => ajv.compile(resultSchema));
});
test("request and result contract versions are aligned", () => {
  assert.equal(requestSchema.properties.schemaVersion.const,resultSchema.properties.schemaVersion.const);
  assert.equal(requestSchema.properties.policyVersion.const,"1.0.0");
});
test("regression fixture conforms to request schema", () => assert.deepEqual(validateRequest(fixture), []));
test("normal and invalid-input results conform to result schema", () => {
  assert.deepEqual(validateResult(evaluateDecision(fixture)), []);
  assert.deepEqual(validateResult(evaluateDecision({schemaVersion:"bad"})), []);
});
