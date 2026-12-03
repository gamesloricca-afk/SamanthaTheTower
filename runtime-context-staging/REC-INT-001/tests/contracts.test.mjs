import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const json=p=>JSON.parse(fs.readFileSync(path.join(root,p),"utf8"));
const fx=json("fixtures/valid-fixtures.json");
const ajv=new Ajv2020({allErrors:true,strict:false,allowUnionTypes:true}); addFormats(ajv);
const refs=["references/gkb-claim.schema.snapshot.json","references/sde-decision-request.v2.schema.snapshot.json","references/sde-decision-result.v2.schema.snapshot.json"].map(json);
const contracts=json("schemas/contracts.schema.json");
for(const s of [...refs,contracts]) ajv.addSchema(s);
const validate=key=>ajv.compile({$ref:contracts.$id+"#/$defs/"+key});
test("all pinned schemas and contract definitions compile",()=>{for(const s of [...refs,contracts])assert.ok(ajv.getSchema(s.$id),s.$id);for(const k of ["sjiUapSlice","gkbRetrievalResult","relTraversalResult","unifiedContextBundle","sdeDecisionRequestAdapter"])assert.doesNotThrow(()=>validate(k));});
test("valid SJI, GKB, REL and Context Bundle fixtures conform",()=>{assert.equal(validate("sjiUapSlice")(fx.sji),true);assert.equal(validate("gkbRetrievalResult")(fx.gkb),true);assert.equal(validate("relTraversalResult")(fx.rel),true);assert.equal(validate("unifiedContextBundle")(fx.bundle),true);});
test("SDE adapter request and result match pinned v2 schemas",()=>{assert.equal(validate("sdeDecisionRequestAdapter")(fx.adapter),true);assert.equal(fx.adapter.contextBundleRequestId,fx.adapter.request.requestId);assert.equal(ajv.getSchema("https://samantha.invalid/sde/contracts/decision-result.v2.schema.json")(fx.sdeResult),true);});
test("unknown major contract versions fail closed",()=>{for(const [key,name] of [["sjiUapSlice","sji"],["gkbRetrievalResult","gkb"],["relTraversalResult","rel"],["unifiedContextBundle","bundle"]]){const x=structuredClone(fx[name]);x.contractVersion="2.0.0";assert.equal(validate(key)(x),false,key);}});
test("SJI slice excludes raw account data, raw saves and credentials",()=>{for(const k of ["rawAccountData","rawSave","credentials"]){const x=structuredClone(fx.sji);x[k]={synthetic:true};assert.equal(validate("sjiUapSlice")(x),false,k);}});
test("REL seed, depth and result bounds are enforced",()=>{const a=structuredClone(fx.rel);a.seedClaimIds=Array.from({length:11},(_,i)=>String(i));assert.equal(validate("relTraversalResult")(a),false);const b=structuredClone(fx.rel);b.limits.maxDepth=4;assert.equal(validate("relTraversalResult")(b),false);const c=structuredClone(fx.rel);c.claims=Array.from({length:51},(_,i)=>({...fx.rel.claims[0],claimId:String(i)}));assert.equal(validate("relTraversalResult")(c),false);});
test("GKB NO_RESULTS is distinct from FAILED",()=>{const a=structuredClone(fx.gkb);a.status="NO_RESULTS";a.claims=[];a.errors=[];assert.equal(validate("gkbRetrievalResult")(a),true);a.claims=[fx.gkb.claims[0]];assert.equal(validate("gkbRetrievalResult")(a),false);const b=structuredClone(fx.gkb);b.status="FAILED";b.errors=[];assert.equal(validate("gkbRetrievalResult")(b),false);b.claims=[];b.errors=[{code:"DEPENDENCY_UNAVAILABLE",message:"Synthetic failure."}];assert.equal(validate("gkbRetrievalResult")(b),true);});
test("canonical sourceRecord and unknown fields survive serialization",()=>{const x=fx.gkb.claims[0].record,y=JSON.parse(JSON.stringify(x));assert.deepEqual(y.sourceRecord,x.sourceRecord);assert.deepEqual(y.unknownTopLevel,x.unknownTopLevel);});
test("conflict members stay together without a winner",()=>{const g=fx.gkb.conflictGroups[0];assert.deepEqual(new Set(g.claimIds),new Set(fx.gkb.claims.map(c=>c.claimId)));assert.equal(Object.hasOwn(g,"winnerClaimId"),false);});
test("incoming REL edge keeps stored source-to-target orientation",()=>{const e=fx.rel.edges[0],source=fx.rel.claims.find(c=>c.claimId===e.fromClaimId);assert.equal(e.traversalDirection,"INCOMING");assert.ok(source.record.relationships.some(r=>r.targetClaimId===e.toClaimId&&r.type===e.relationshipType));});
test("GKB and REL use the same immutable canonical snapshot",()=>{assert.equal(fx.bundle.snapshots.gkb.commitSha,fx.bundle.snapshots.rel.commitSha);assert.equal(fx.bundle.knowledge.snapshot.commitSha,fx.bundle.relationships.snapshot.commitSha);});
test("partial and conflicting native statuses are not promoted",()=>{assert.equal(fx.bundle.accountSlice.status,"PARTIAL");assert.equal(fx.bundle.componentStatus.SJI,"PARTIAL");assert.equal(fx.bundle.knowledge.claims[0].record.verificationStatus,"CONFLICTING");assert.equal(fx.bundle.evidenceLedger[1].nativeStatus,"CONFLICTING");assert.equal(fx.bundle.evidenceLedger[1].eligibility,"UNKNOWN");});
test("unknown bundle fields and unknown/zero/null/absent values remain distinct",()=>{const y=JSON.parse(JSON.stringify(fx.bundle));assert.deepEqual(y.extraUnknownBundleField,fx.bundle.extraUnknownBundleField);assert.equal(fx.sji.uap.research.Damage,"UNKNOWN");assert.equal(fx.sji.uap.workshop.Damage,0);assert.equal(Object.hasOwn(fx.sji.uap.emptyDomain,"emptyValue"),false);assert.equal(fx.sji.snapshot.gameVersion,null);});
test("SDE adapter retains request identity and exact evidence ref/status",()=>{const r=fx.adapter.request;assert.equal(r.contextStatus,"partial");assert.equal(r.accountContext.status,"partial");assert.equal(r.evidence.status,"conflicting");assert.equal(r.evidence.sources[0].ref,fx.gkb.claims[0].claimId);assert.equal(r.evidence.sources[0].status,"conflicting");});

test("REL output reports missing relationship targets explicitly",()=>{
  assert.deepEqual(fx.rel.missingTargetIds,["claim:synthetic-missing-target"]);
  assert.ok(fx.rel.warnings.some(w=>w.code==="MISSING_RELATIONSHIP_TARGET"));
});
test("REL cycle fixture keeps a bounded, deduplicated claim set",()=>{
  const ids=fx.rel.claims.map(c=>c.claimId);
  assert.equal(new Set(ids).size,ids.length);
  assert.equal(fx.rel.edges.length,2);
  assert.ok(fx.rel.edges.some(e=>e.fromClaimId==="claim:synthetic-uw"&&e.toClaimId==="claim:synthetic-bh-a"));
  assert.ok(fx.rel.edges.some(e=>e.fromClaimId==="claim:synthetic-bh-a"&&e.toClaimId==="claim:synthetic-uw"));
});
test("malformed module payloads fail schema validation",()=>{
  const bad=structuredClone(fx.sji);bad.uap=[];assert.equal(validate("sjiUapSlice")(bad),false);
  const badGkb=structuredClone(fx.gkb);badGkb.producer="SJI";assert.equal(validate("gkbRetrievalResult")(badGkb),false);
});
test("REL accepts the ten-seed boundary and rejects eleven",()=>{
  const x=structuredClone(fx.rel);x.seedClaimIds=Array.from({length:10},(_,i)=>"seed:"+i);
  assert.equal(validate("relTraversalResult")(x),true);
  x.seedClaimIds.push("seed:11");assert.equal(validate("relTraversalResult")(x),false);
});
