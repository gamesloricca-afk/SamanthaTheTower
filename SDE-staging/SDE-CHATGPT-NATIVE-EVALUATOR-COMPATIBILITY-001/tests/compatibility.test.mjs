import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const here = path.dirname(new URL(import.meta.url).pathname);
const readJson = (name) => JSON.parse(fs.readFileSync(path.join(here, "..", "fixtures", name), "utf8"));
const manifest = readJson("../evaluator-source-manifest.json");
const request = readJson("sde-v3-request.json");
const expected = readJson("chatgpt-native-projection.json");
const sourceRoot = process.env.SDE_SOURCE_DIR;

function sha1(file) {
  // Git blob SHA-1: "blob <byte length>\\0<bytes>"
  const { createHash } = awaitImportCrypto;
  const bytes = fs.readFileSync(file);
  return createHash("sha1").update(`blob ${bytes.length}\\0`).update(bytes).digest("hex");
}
import { createHash } from "node:crypto";
const awaitImportCrypto = { createHash };

function projectValidation(errors) {
  return errors;
}
function projectResult(result) {
  const alternatives = result.alternatives ?? [];
  const criteria = alternatives.flatMap(a => a.criteria ?? []);
  const counts = { unknown: 0, conflicting: 0, unsupported: 0, positive: 0, neutral: 0, negative: 0 };
  for (const item of criteria) if (Object.hasOwn(counts, item.assessment)) counts[item.assessment]++;
  return {
    schemaVersion: result.schemaVersion,
    requestId: result.requestId,
    policyVersion: result.policyVersion,
    status: result.status,
    recommendation: result.recommendation,
    objective: result.objective,
    contextStatus: result.inputs?.contextStatus ?? null,
    alternativeIds: alternatives.map(a => a.id),
    constraintCount: result.inputs?.constraintCount ?? null,
    alternativeFeasibility: alternatives.map(a => ({ alternativeId: a.id, status: a.feasibility?.status })),
    criteriaAssessmentCounts: counts,
    costBenefitCount: result.costBenefit?.length ?? 0,
    opportunityCostCount: result.opportunityCost?.length ?? 0,
    riskCount: result.riskAndUncertainty?.length ?? 0,
    weighting: result.criteriaAndWeights?.weighting ?? null,
    sensitivityStatus: result.sensitivity?.status ?? null,
    sensitivityAnalysis: result.sensitivity?.analysis ?? null,
    confidence: result.confidence,
    reasoning: result.reasoning,
    traceSteps: (result.calculationTrace ?? []).map(x => x.step),
    limitationsCount: result.limitations?.length ?? 0
  };
}

test("load exact SDE source and verify immutable source blob identities", async () => {
  assert.ok(sourceRoot, "Set SDE_SOURCE_DIR to the SDE package directory from the SDE branch worktree");
  for (const item of manifest.sourceFiles) {
    const relative = item.path.replace(/^SDE\//, "");
    const full = path.join(sourceRoot, relative);
    assert.ok(fs.existsSync(full), `missing source file: ${full}`);
    const actual = createHash("sha1").update(`blob ${fs.statSync(full).size}\\0`).update(fs.readFileSync(full)).digest("hex");
    assert.equal(actual, item.blobSha, `source SHA mismatch: ${item.path}`);
  }
  const api = await import(pathToFileURL(path.join(sourceRoot, "src", "index.mjs")).href);
  assert.equal(typeof api.validateRequest, "function");
  assert.equal(typeof api.evaluateDecision, "function");
});

test("actual SDE validator matches ChatGPT-native validation result", async () => {
  const api = await import(pathToFileURL(path.join(sourceRoot, "src", "index.mjs")).href);
  assert.deepEqual(projectValidation(api.validateRequest(request)), expected.validationErrors);
});

test("actual SDE evaluator matches ChatGPT-native semantic projection", async () => {
  const api = await import(pathToFileURL(path.join(sourceRoot, "src", "index.mjs")).href);
  const actual = api.evaluateDecision(request);
  assert.deepEqual(projectResult(actual), expected.result);
});

test("unknown account fact may retain unverified SJI provenance without becoming eligible evidence", async () => {
  const api = await import(pathToFileURL(path.join(sourceRoot, "src", "index.mjs")).href);
  const errors = api.validateRequest(request);
  assert.deepEqual(errors, []);
  assert.equal(request.accountContext.facts[0].state, "unknown");
  assert.equal(request.accountContext.facts[0].provenance.status, "unverified");
});

test("known account fact with unverified SJI provenance is rejected", async () => {
  const api = await import(pathToFileURL(path.join(sourceRoot, "src", "index.mjs")).href);
  const altered = structuredClone(request);
  altered.accountContext.facts[0].state = "known";
  altered.accountContext.facts[0].value = 0;
  assert.ok(api.validateRequest(altered).some(x => x.includes("ineligible source status")));
});

test("duplicate evidence references are rejected", async () => {
  const api = await import(pathToFileURL(path.join(sourceRoot, "src", "index.mjs")).href);
  const altered = structuredClone(request);
  altered.evidence.sources.push(structuredClone(altered.evidence.sources[0]));
  assert.ok(api.validateRequest(altered).some(x => x.includes("duplicates registered ref")));
});

test("unsupported request schema version is rejected by the real dispatcher", async () => {
  const api = await import(pathToFileURL(path.join(sourceRoot, "src", "index.mjs")).href);
  const altered = { ...request, schemaVersion: "99.0.0" };
  const result = api.evaluateDecision(altered);
  assert.equal(result.status, "invalid_input");
  assert.equal(result.recommendation, null);
});
