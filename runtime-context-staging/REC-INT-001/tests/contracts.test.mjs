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
const contracts=json("schemas/contracts.schema.json");
const gkbSchema=json("references/gkb-claim.schema.snapshot.json");
const sdeRequestV2Schema=json("references/sde-decision-request.v2.schema.snapshot.json");
const sdeRequestV3Schema=json("references/sde-decision-request.v3.schema.snapshot.json");
const sdeResultSchema=json("references/sde-decision-result.v2.schema.snapshot.json");

const contractAjv=new Ajv2020({allErrors:true,strict:true,allowUnionTypes:true});
addFormats(contractAjv);
for(const ref of [gkbSchema,sdeRequestV2Schema,sdeRequestV3Schema,sdeResultSchema]) contractAjv.addSchema({$id:ref.$id,type:"object",additionalProperties:true});
contractAjv.addSchema(contracts);

const referenceAjv=new Ajv2020({allErrors:true,strict:false,allowUnionTypes:true});
addFormats(referenceAjv);
for(const ref of [gkbSchema,sdeRequestV2Schema,sdeRequestV3Schema,sdeResultSchema]) referenceAjv.addSchema(ref);

const validateContract=key=>contractAjv.compile({$ref:contracts.$id+"#/$defs/"+key});
const validateGkbRecord=referenceAjv.getSchema(gkbSchema.$id);
const validateSdeRequestV2=referenceAjv.getSchema(sdeRequestV2Schema.$id);
const validateSdeRequestV3=referenceAjv.getSchema(sdeRequestV3Schema.$id);
const validateSdeResult=referenceAjv.getSchema(sdeResultSchema.$id);
function contractOk(key,value){const v=validateContract(key);assert.equal(v(value),true,JSON.stringify(v.errors));}
function referenceOk(v,value,label){assert.equal(v(value),true,label+": "+referenceAjv.errorsText(v.errors));}
function getPath(object,dotted){return dotted.split(".").reduce((value,key)=>value!==null&&typeof value==="object"&&Object.hasOwn(value,key)?value[key]:undefined,object);}
function assertSjiSemantics(slice){
 const selected=[...slice.selectedFields].sort(),provenance=Object.keys(slice.fieldProvenance).sort();
 assert.deepEqual(provenance,selected,"every selected field must have exactly one provenance entry");
 for(const field of selected){const entry=slice.fieldProvenance[field];assert.ok(entry.provenanceRef,field+" must have a provenance reference");if(entry.state!=="MISSING")assert.notEqual(getPath(slice.uap,field),undefined,field+" value/state distinction must be retained");}
}
function assertGkbSemantics(result){
 assert.equal(result.limits.returnedResults,result.claims.length,"returnedResults must equal claims length");
 for(const item of result.claims){assert.equal(item.claimId,item.record.claimId);referenceOk(validateGkbRecord,item.record,"GKB claim "+item.claimId);}
}
function assertRelSemantics(result){
 const ids=result.claims.map(x=>x.claimId);assert.equal(new Set(ids).size,ids.length,"REL claims must be deduplicated");
 const byId=new Map(result.claims.map(x=>[x.claimId,x]));
 for(const item of result.claims){assert.equal(item.claimId,item.record.claimId);referenceOk(validateGkbRecord,item.record,"REL canonical claim "+item.claimId);}
 const edgeKeys=result.edges.map(e=>[e.fromClaimId,e.toClaimId,e.relationshipType].join("|"));
 assert.equal(new Set(edgeKeys).size,edgeKeys.length,"REL edges must be deduplicated");
 for(const edge of result.edges){const source=byId.get(edge.fromClaimId);assert.ok(source,"stored edge source must be returned");assert.ok(source.record.relationships?.some(r=>r.targetClaimId===edge.toClaimId&&r.type===edge.relationshipType),"edge must match stored source-to-target orientation");assert.ok(byId.has(edge.toClaimId)||result.missingTargetIds.includes(edge.toClaimId),"target must be returned or reported missing");}
}
function assertBundleSemantics(bundle){
 assert.deepEqual(bundle.snapshots.gkb,bundle.snapshots.rel,"GKB and REL must use the same canonical snapshot");
 if(bundle.quality.conflicting.length>0)assert.equal(bundle.quality.status,"conflicting");
 for(const entry of bundle.evidenceLedger){assert.ok(entry.recordRef);assert.ok(entry.nativeStatus);assert.ok(entry.eligibilityStatus);}
}

test("pinned upstream schemas compile in compatibility mode and internal contracts compile in strict mode",()=>{
 for(const s of [gkbSchema,sdeRequestV2Schema,sdeRequestV3Schema,sdeResultSchema])assert.ok(referenceAjv.getSchema(s.$id),s.$id);
 for(const k of ["sjiUapSlice","gkbRetrievalResult","relTraversalResult","unifiedContextBundle","sdeDecisionRequestAdapter"])assert.doesNotThrow(()=>validateContract(k));
});
test("valid SJI, GKB, REL and Context Bundle fixtures conform to strict contracts",()=>{
 contractOk("sjiUapSlice",fx.sji);contractOk("gkbRetrievalResult",fx.gkb);contractOk("relTraversalResult",fx.rel);contractOk("unifiedContextBundle",fx.bundle);
});
test("every selected SJI field has structured provenance and a retained value/state",()=>{contractOk("sjiUapSlice",fx.sji);assertSjiSemantics(fx.sji);});
test("SJI rejects missing provenance state, provenance reference and selected-field linkage",()=>{
 const noState=clone(fx.sji);delete noState.fieldProvenance["research.Damage"].state;assert.equal(validateContract("sjiUapSlice")(noState),false);
 const noRef=clone(fx.sji);delete noRef.fieldProvenance["research.Damage"].provenanceRef;assert.equal(validateContract("sjiUapSlice")(noRef),false);
 const mismatch=clone(fx.sji);mismatch.selectedFields.push("labs.missing");contractOk("sjiUapSlice",mismatch);assert.throws(()=>assertSjiSemantics(mismatch),/exactly one provenance entry/);
});
test("SJI slice excludes raw account data, raw saves and credentials",()=>{for(const k of ["rawAccountData","rawSave","credentials"]){const x=clone(fx.sji);x[k]={synthetic:true};assert.equal(validateContract("sjiUapSlice")(x),false,k);}});
test("unknown major contract versions fail closed",()=>{for(const [key,name] of [["sjiUapSlice","sji"],["gkbRetrievalResult","gkb"],["relTraversalResult","rel"],["unifiedContextBundle","bundle"]]){const x=clone(fx[name]);x.contractVersion="2.0.0";assert.equal(validateContract(key)(x),false,key);}});
test("GKB distinguishes no-match, missing-data, dependency-failure and truncation",()=>{
 const noMatch=clone(fx.gkb);noMatch.status="NO_MATCH";noMatch.claims=[];noMatch.limits.returnedResults=0;noMatch.errors=[];contractOk("gkbRetrievalResult",noMatch);
 const missing=clone(fx.gkb);missing.status="MISSING_DATA";missing.claims=[];missing.limits.returnedResults=0;missing.missingReferences=["claim:missing"];contractOk("gkbRetrievalResult",missing);
 const failed=clone(fx.gkb);failed.status="DEPENDENCY_FAILED";failed.claims=[];failed.limits.returnedResults=0;failed.errors=[{code:"DEPENDENCY_UNAVAILABLE",message:"Synthetic dependency failure."}];contractOk("gkbRetrievalResult",failed);
 const truncated=clone(fx.gkb);truncated.status="TRUNCATED";truncated.limits.truncated=true;truncated.limits.truncationReason="MAX_RESULTS";contractOk("gkbRetrievalResult",truncated);
});
test("GKB rejects ambiguous or internally inconsistent outcome states",()=>{
 const noMatch=clone(fx.gkb);noMatch.status="NO_MATCH";noMatch.errors=[];noMatch.claims=[fx.gkb.claims[0]];assert.equal(validateContract("gkbRetrievalResult")(noMatch),false);
 const missing=clone(fx.gkb);missing.status="MISSING_DATA";missing.missingReferences=[];assert.equal(validateContract("gkbRetrievalResult")(missing),false);
 const failed=clone(fx.gkb);failed.status="DEPENDENCY_FAILED";failed.errors=[];assert.equal(validateContract("gkbRetrievalResult")(failed),false);
 const truncated=clone(fx.gkb);truncated.status="TRUNCATED";truncated.limits.truncated=false;assert.equal(validateContract("gkbRetrievalResult")(truncated),false);
});
test("legacy GKB NO_RESULTS and FAILED statuses remain explicit aliases",()=>{
 const empty=clone(fx.gkb);empty.status="NO_RESULTS";empty.claims=[];empty.limits.returnedResults=0;empty.errors=[];contractOk("gkbRetrievalResult",empty);
 const failed=clone(fx.gkb);failed.status="FAILED";failed.errors=[{code:"FAILED",message:"Synthetic legacy failure."}];contractOk("gkbRetrievalResult",failed);
});
test("GKB canonical records are schema-valid, identity-stable and lossless on serialization",()=>{assertGkbSemantics(fx.gkb);const r=fx.gkb.claims[0].record;assert.deepEqual(JSON.parse(JSON.stringify(r)),r);});
test("conflict members stay together without a winner",()=>{const g=fx.gkb.conflictGroups[0];assert.deepEqual(new Set(g.claimIds),new Set(fx.gkb.claims.map(c=>c.claimId)));assert.equal(Object.hasOwn(g,"winnerClaimId"),false);});
test("REL bounds, unique seeds, depth ceiling and maximum claim count are enforced",()=>{
 const eleven=clone(fx.rel);eleven.seedClaimIds=Array.from({length:11},(_,i)=>"seed:"+i);assert.equal(validateContract("relTraversalResult")(eleven),false);
 const overDepth=clone(fx.rel);overDepth.limits.maxDepth=4;assert.equal(validateContract("relTraversalResult")(overDepth),false);
 const overClaims=clone(fx.rel);overClaims.claims=Array.from({length:51},(_,i)=>({...fx.rel.claims[0],claimId:"claim:"+i,record:{...fx.rel.claims[0].record,claimId:"claim:"+i}}));assert.equal(validateContract("relTraversalResult")(overClaims),false);
 const duplicateSeeds=clone(fx.rel);duplicateSeeds.seedClaimIds.push(duplicateSeeds.seedClaimIds[0]);assert.equal(validateContract("relTraversalResult")(duplicateSeeds),false);
});
test("REL graph invariants preserve stored edge direction, unique nodes/edges and missing targets",()=>{
 assertRelSemantics(fx.rel);assert.deepEqual(fx.rel.missingTargetIds,["claim:synthetic-missing-target"]);
 const duplicateEdge=clone(fx.rel);duplicateEdge.edges.push(clone(duplicateEdge.edges[0]));assert.throws(()=>assertRelSemantics(duplicateEdge),/edges must be deduplicated/);
 const duplicateNode=clone(fx.rel);duplicateNode.claims.push(clone(duplicateNode.claims[0]));assert.throws(()=>assertRelSemantics(duplicateNode),/claims must be deduplicated/);
});
test("REL NO_MATCH, MISSING_DATA, DEPENDENCY_FAILED and TRUNCATED states are distinct",()=>{
 const noMatch=clone(fx.rel);noMatch.status="NO_MATCH";noMatch.claims=[];noMatch.edges=[];noMatch.seedClaimIds=["seed:unmatched"];contractOk("relTraversalResult",noMatch);
 const missing=clone(fx.rel);missing.status="MISSING_DATA";missing.missingTargetIds=["claim:missing"];contractOk("relTraversalResult",missing);
 const failed=clone(fx.rel);failed.status="DEPENDENCY_FAILED";failed.errors=[{code:"DEPENDENCY_UNAVAILABLE",message:"Synthetic REL failure."}];contractOk("relTraversalResult",failed);
 const truncated=clone(fx.rel);truncated.status="TRUNCATED";truncated.limits.truncated=true;truncated.limits.truncationReason="MAX_CLAIMS";contractOk("relTraversalResult",truncated);
});
test("REL truncation requires an explicit reason",()=>{const x=clone(fx.rel);x.limits.truncated=true;x.limits.truncationReason=null;assert.equal(validateContract("relTraversalResult")(x),false);});
test("Context Bundle requires quality status and complete evidence-ledger metadata",()=>{
 assertBundleSemantics(fx.bundle);const noStatus=clone(fx.bundle);delete noStatus.quality.status;assert.equal(validateContract("unifiedContextBundle")(noStatus),false);
 const noRecord=clone(fx.bundle);delete noRecord.evidenceLedger[0].recordRef;assert.equal(validateContract("unifiedContextBundle")(noRecord),false);
 const noEligibility=clone(fx.bundle);delete noEligibility.evidenceLedger[0].eligibilityStatus;assert.equal(validateContract("unifiedContextBundle")(noEligibility),false);
});
test("GKB and REL snapshot identity must match before bundle acceptance",()=>{
 const mismatch=clone(fx.bundle);mismatch.snapshots.rel.commitSha="ffffffffffffffffffffffffffffffffffffffff";
 assert.equal(validateContract("unifiedContextBundle")(mismatch),true,"schema shape cannot compare snapshot identity");
 assert.throws(()=>assertBundleSemantics(mismatch),/same canonical snapshot/);
});
test("partial and conflicting native statuses are never promoted to eligible evidence",()=>{
 assert.equal(fx.bundle.accountSlice.status,"PARTIAL");assert.equal(fx.bundle.componentStatus.SJI,"PARTIAL");
 assert.equal(fx.bundle.knowledge.claims[0].record.verificationStatus,"CONFLICTING");
 const e=fx.bundle.evidenceLedger.find(x=>x.owner==="GKB");assert.equal(e.nativeStatus,"CONFLICTING");assert.equal(e.eligibilityStatus,"UNKNOWN");
});
test("unknown, missing, zero, null and empty remain distinct",()=>{
 assert.equal(fx.sji.uap.research.Damage,"UNKNOWN");assert.equal(fx.sji.uap.workshop.Damage,0);
 assert.equal(Object.hasOwn(fx.sji.uap.emptyDomain,"emptyValue"),false);assert.equal(fx.sji.snapshot.gameVersion,null);
});
test("SDE adapter targets current v3 request contract and rejects mismatched versions",()=>{
 contractOk("sdeDecisionRequestAdapter",fx.adapter);assert.equal(fx.adapter.targetContractVersion,"3.0.0");assert.equal(fx.adapter.contextBundleRequestId,fx.adapter.request.requestId);
 referenceOk(validateSdeRequestV3,fx.adapter.request,"SDE Decision Request v3");
 const missingPolicy=clone(fx.adapter.request);delete missingPolicy.policyVersion;assert.equal(validateSdeRequestV3(missingPolicy),false);
 const wrongVersion=clone(fx.adapter.request);wrongVersion.schemaVersion="2.0.0";assert.equal(validateSdeRequestV3(wrongVersion),false);
});
test("SDE v2 request remains a pinned historical compatibility contract",()=>{
 const legacy=fx.adapterV2Compatibility.request;assert.equal(legacy.schemaVersion,"2.0.0");
 referenceOk(validateSdeRequestV2,legacy,"Historical SDE Decision Request v2");
 const wrongVersion=clone(legacy);wrongVersion.schemaVersion="3.0.0";assert.equal(validateSdeRequestV2(wrongVersion),false);
});
test("SDE v3 requires provenance for known account facts while preserving unknown states",()=>{
 assert.equal(fx.adapter.request.accountContext.facts[0].state,"unknown");
 const known=clone(fx.adapter.request);known.accountContext.facts[0].state="known";known.accountContext.facts[0].value="synthetic-known-value";delete known.accountContext.facts[0].provenance;
 assert.equal(validateSdeRequestV3(known),false);
 known.accountContext.facts[0].provenance={ref:"fixture:sji:001",status:"supported"};
 referenceOk(validateSdeRequestV3,known,"Synthetic known fact with provenance");
});
test("SDE adapter registers SJI provenance and preserves conservative GKB evidence mapping",()=>{
 const fact=fx.adapter.request.accountContext.facts[0];
 const accountSource=fx.adapter.request.evidence.sources.find(x=>x.ref===fact.provenance.ref);
 assert.ok(accountSource,"SJI account-fact provenance must resolve in the request evidence manifest");
 assert.equal(accountSource.owner,"SJI");assert.equal(accountSource.status,"unverified");assert.equal(fact.provenance.status,accountSource.status);
 const source=fx.adapter.request.evidence.sources.find(x=>x.ref==="claim:synthetic-bh-a"),entry=fx.bundle.evidenceLedger.find(x=>x.evidenceRef===source.ref);
 assert.ok(entry);assert.equal(entry.recordRef,source.ref);assert.equal(source.status,"conflicting");
 assert.equal(entry.nativeStatus,"CONFLICTING");assert.equal(entry.eligibilityStatus,"UNKNOWN");
});
test("SDE decision result matches pinned v2 result schema",()=>{referenceOk(validateSdeResult,fx.sdeResult,"SDE Decision Result v2");});
test("malformed module payloads fail contract validation",()=>{
 const badSji=clone(fx.sji);badSji.uap=[];assert.equal(validateContract("sjiUapSlice")(badSji),false);
 const badGkb=clone(fx.gkb);badGkb.producer="SJI";assert.equal(validateContract("gkbRetrievalResult")(badGkb),false);
});
test("unknown bundle fields and sourceRecord survive JSON round-trip",()=>{
 const y=JSON.parse(JSON.stringify(fx.bundle));assert.deepEqual(y.extraUnknownBundleField,fx.bundle.extraUnknownBundleField);
 assert.deepEqual(y.knowledge.claims[0].record.sourceRecord,fx.gkb.claims[0].record.sourceRecord);
});
function clone(x){return JSON.parse(JSON.stringify(x));}
