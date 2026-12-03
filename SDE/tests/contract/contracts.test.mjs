import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../contracts");
test("request and result JSON Schema documents parse and declare draft 2020-12", () => {
  for (const name of ["decision-request.schema.json","decision-result.schema.json"]) {
    const schema = JSON.parse(fs.readFileSync(path.join(root,name),"utf8"));
    assert.equal(schema.$schema,"https://json-schema.org/draft/2020-12/schema");
    assert.equal(schema.type,"object");
  }
});
test("request and result contract versions are aligned", () => {
  const req=JSON.parse(fs.readFileSync(path.join(root,"decision-request.schema.json"),"utf8"));
  const res=JSON.parse(fs.readFileSync(path.join(root,"decision-result.schema.json"),"utf8"));
  assert.equal(req.properties.schemaVersion.const,res.properties.schemaVersion.const);
  assert.equal(req.properties.policyVersion.const,"1.0.0");
});
