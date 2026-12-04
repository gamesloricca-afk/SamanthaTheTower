import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {validateRequest,evaluateDecision} from "../../src/index.mjs";
const fixture=JSON.parse(fs.readFileSync(new URL("../fixtures/third-uw-request.json",import.meta.url),"utf8"));
fixture.schemaVersion="3.0.0";
fixture.accountContext.facts[0].provenance={ref:"fixture:SJI:account",owner:"SJI",status:"verified"};
const src=(ref,owner="GKB",status="verified")=>({ref,owner,status});
function validAllPaths(){
 const r=structuredClone(fixture);
 r.alternatives[0].criteria=[{criterionId:"account_fit",assessment:"positive",evidenceRef:"fixture:SJI:account"}];
 r.alternatives[0].costs=[{resource:"Stones",amount:10,unit:"Stones",costType:"direct",provenance:{ref:"fixture:GKB:cost"}}];
 r.alternatives[0].benefits=[{metric:"damage",state:"known",baseline:100,expected:120,unit:"damage",formula:"expected - baseline",provenance:{ref:"fixture:GKB:benefit"}}];
 r.alternatives[0].risks=[{description:"Synthetic risk",severity:"moderate",likelihood:"low",evidenceRef:"fixture:GKB:risk"}];
 r.evidence.sources.push(src("fixture:GKB:cost"),src("fixture:GKB:benefit"),src("fixture:GKB:risk"));
 return r;
}
test("PV-01 rejects known benefit with missing, null or empty provenance",()=>{
 for(const provenance of [undefined,null,{}]){
  const r=structuredClone(fixture);r.alternatives[0].benefits=[{metric:"damage",state:"known",baseline:1,expected:2,unit:"damage",formula:"expected - baseline",...(provenance===undefined?{}:{provenance})}];
  assert.ok(validateRequest(r).some(e=>e.includes("/benefits/0/provenance")));
 }
});
test("PV-02 rejects a dangling known-benefit ref",()=>{
 const r=validAllPaths();r.alternatives[0].benefits[0].provenance.ref="fixture:GKB:missing";
 assert.ok(validateRequest(r).some(e=>e.includes("does not resolve")));
});
test("PV-03 rejects known-benefit refs with ineligible source status",()=>{
 for(const status of ["source_reported","unverified","conflicting","stale","unsupported"]){
  const r=validAllPaths();r.evidence.sources.find(s=>s.ref==="fixture:GKB:benefit").status=status;
  assert.ok(validateRequest(r).some(e=>e.includes("ineligible source status")));
 }
});
test("PV-04 rejects cost provenance that is null, empty or dangling",()=>{
 for(const provenance of [null,{}, {ref:"fixture:GKB:missing"}]){
  const r=validAllPaths();r.alternatives[0].costs[0].provenance=provenance;
  assert.ok(validateRequest(r).some(e=>e.includes("/costs/0/provenance")));
 }
});
test("PV-05 rejects positive, neutral or negative criteria without a ref",()=>{
 for(const assessment of ["positive","neutral","negative"]){
  const r=structuredClone(fixture);r.alternatives[0].criteria=[{criterionId:"account_fit",assessment}];
  assert.ok(validateRequest(r).some(e=>e.includes("/criteria/0/evidenceRef")));
 }
});
test("PV-06 rejects criterion refs that are dangling or ineligible",()=>{
 const dangling=validAllPaths();dangling.alternatives[0].criteria[0].evidenceRef="fixture:missing";
 assert.ok(validateRequest(dangling).some(e=>e.includes("does not resolve")));
 const stale=validAllPaths();stale.evidence.sources[0].status="stale";
 assert.ok(validateRequest(stale).some(e=>e.includes("ineligible source status")));
});
test("PV-07 rejects hard-constraint pass/fail without evidence refs",()=>{
 for(const status of ["pass","fail"]){
  const r=structuredClone(fixture);r.alternatives[0].constraintChecks=[{constraintId:"account_valid",status}];
  assert.ok(validateRequest(r).some(e=>e.includes("/constraintChecks/0/evidenceRef")));
 }
});
test("PV-08 rejects hard-constraint refs that are dangling or ineligible",()=>{
 const dangling=structuredClone(fixture);dangling.alternatives[0].constraintChecks[0].evidenceRef="fixture:missing";
 assert.ok(validateRequest(dangling).some(e=>e.includes("does not resolve")));
 const stale=structuredClone(fixture);stale.evidence.sources[0].status="stale";
 assert.ok(validateRequest(stale).some(e=>e.includes("ineligible source status")));
});
test("PV-09 known SJI account facts require registered SJI-owned evidence",()=>{
 const missing=structuredClone(fixture);delete missing.accountContext.facts[0].provenance;
 assert.ok(validateRequest(missing).some(e=>e.includes("/accountContext/facts/0/provenance")));
 const wrongOwner=structuredClone(fixture);wrongOwner.evidence.sources[0].owner="GKB";
 assert.ok(validateRequest(wrongOwner).some(e=>e.includes('expected SJI')));
});
test("PV-10 asserted risks require registered evidence refs",()=>{
 const r=validAllPaths();r.alternatives[0].risks[0].evidenceRef="fixture:missing";
 assert.ok(validateRequest(r).some(e=>e.includes("/risks/0/evidenceRef")));
});
test("PV-11 duplicate manifest refs are rejected",()=>{
 const r=structuredClone(fixture);r.evidence.sources.push({...r.evidence.sources[0]});
 assert.ok(validateRequest(r).some(e=>e.includes("duplicates registered ref")));
});
test("PV-12 provenance owner/status declarations cannot contradict the manifest",()=>{
 const r=validAllPaths();r.alternatives[0].benefits[0].provenance.owner="SJI";
 assert.ok(validateRequest(r).some(e=>e.includes("/owner must match")));
 const status=validAllPaths();status.alternatives[0].benefits[0].provenance.status="supported";
 assert.ok(validateRequest(status).some(e=>e.includes("/status must match")));
});
test("PV-13 registered eligible provenance across decision-bearing paths is accepted",()=>{
 const r=validAllPaths();assert.deepEqual(validateRequest(r),[]);
 const result=evaluateDecision(r);assert.notEqual(result.status,"invalid_input");
 assert.equal(result.costBenefit[0].incremental.status,"calculated");
});
test("PV-14 unknown, missing, conflicting and unsupported states remain representable without fabricated refs",()=>{
 for(const state of ["unknown","missing","conflicting","unsupported","stale"]){
  const r=structuredClone(fixture);
  r.accountContext.facts[0]={field:"ownedUltimateWeapons",state};
  r.alternatives[0].criteria=[{criterionId:"account_fit",assessment:state==="conflicting"?"conflicting":state==="unsupported"?"unsupported":"unknown"}];
  r.alternatives[0].constraintChecks=[{constraintId:"account_valid",status:state==="conflicting"?"conflicting":state==="unsupported"?"unsupported":"unknown"}];
  r.alternatives[0].benefits=[{metric:"damage",state:state==="unsupported"?"unsupported":state==="conflicting"?"conflicting":"unknown"}];
  r.alternatives[0].risks=[{description:"Unresolved risk",severity:"unknown",likelihood:"unknown"}];
  assert.deepEqual(validateRequest(r),[]);
 }
});
test("direct feasibility check fails closed when a pass/fail ref is not registered",()=>{
 const result=evaluateDecision({...fixture,alternatives:fixture.alternatives.map((a,i)=>({...a,constraintChecks:[{constraintId:"account_valid",status:i===0?"pass":"fail",evidenceRef:"fixture:missing"}]}))});
 assert.equal(result.status,"invalid_input");
});
