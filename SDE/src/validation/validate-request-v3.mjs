import fs from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
import { buildEvidenceIndex, resolveEvidenceReference } from "./evidence-manifest.mjs";
const schema=JSON.parse(fs.readFileSync(new URL("../../contracts/decision-request.v3.schema.json",import.meta.url),"utf8"));
const ajv=new Ajv2020({strict:false,validateFormats:false,allErrors:true}),validateSchema=ajv.compile(schema);
const DECISION_CRITERIA=new Set(["positive","neutral","negative"]);
const DECISION_CONSTRAINTS=new Set(["pass","fail"]);
const DECISION_RISK_SEVERITIES=new Set(["low","moderate","high"]);
function validateReference(index,ref,path,errors,{required=false,allowedOwners,requireEligible=true,provenance}={}){
 if(typeof ref!=="string"||!ref.trim()){
  if(required)errors.push(`${path} must reference a registered evidence source`);
  return null;
 }
 const result=resolveEvidenceReference(index,ref,{allowedOwners,requireEligible});
 if(!result.source||result.reason){errors.push(`${path} ${result.reason??"must resolve to a registered evidence source"}`);return result.source??null;}
 if(provenance?.status&&provenance.status!==result.source.status)errors.push(`${path}/status must match the registered evidence source status`);
 if(provenance?.owner&&provenance.owner!==result.source.owner)errors.push(`${path}/owner must match the registered evidence source owner`);
 return result.source;
}
export function validateRequest(request){
 if(!request||typeof request!=="object"||Array.isArray(request))return ["request must be an object"];
 const errors=[];
 if(!validateSchema(request))for(const e of validateSchema.errors??[])errors.push(`${e.instancePath||"/"} ${e.message}`);
 const sources=request.evidence?.sources;
 const evidenceIndex=buildEvidenceIndex(sources);
 errors.push(...evidenceIndex.errors);
 const hasDirectCoinCost=(request.alternatives??[]).some(a=>(a.costs??[]).some(c=>c?.costType==="direct"&&/^coins?$/i.test(String(c?.resource??"").trim())));
 if(hasDirectCoinCost){
  const facts=Array.isArray(request.accountContext?.facts)?request.accountContext.facts:[];
  for(const field of ["coins","coinBalance","reservedCoins","coinsReserved"]){
   const matches=facts.filter(f=>f?.field===field);
   if(matches.length>1)errors.push(`/accountContext/facts contains duplicate ${field} observations`);
   for(const fact of matches){
    if(fact.state==="known"&&(typeof fact.value!=="number"||!Number.isFinite(fact.value)||fact.value<0))errors.push(`/accountContext/facts/${field} must be a nonnegative finite number when known`);
   }
  }
 }
 if(Array.isArray(request.alternatives)){
  const ids=new Set();
  for(const [i,a] of request.alternatives.entries()){
   if(typeof a?.id==="string"){if(ids.has(a.id))errors.push(`/alternatives/${i}/id must be unique`);ids.add(a.id);}
   const base=`/alternatives/${i}`;
   for(const [j,f] of (Array.isArray(request.accountContext?.facts)?request.accountContext.facts:[]).entries()){
    if(f?.state==="known"||f?.provenance?.ref)validateReference(evidenceIndex,f?.provenance?.ref,`/accountContext/facts/${j}/provenance/ref`,errors,{required:f?.state==="known",allowedOwners:["SJI"],requireEligible:f?.state==="known",provenance:f?.provenance});
   }
   for(const [j,c] of (Array.isArray(a?.criteria)?a.criteria:[]).entries()){
    const required=DECISION_CRITERIA.has(c?.assessment);
    if(required||c?.evidenceRef)validateReference(evidenceIndex,c?.evidenceRef,`${base}/criteria/${j}/evidenceRef`,errors,{required,requireEligible:required});
   }
   for(const [j,c] of (Array.isArray(a?.constraintChecks)?a.constraintChecks:[]).entries()){
    const required=DECISION_CONSTRAINTS.has(c?.status);
    if(required||c?.evidenceRef)validateReference(evidenceIndex,c?.evidenceRef,`${base}/constraintChecks/${j}/evidenceRef`,errors,{required,requireEligible:required});
   }
   for(const [j,c] of (Array.isArray(a?.costs)?a.costs:[]).entries()){
    validateReference(evidenceIndex,c?.provenance?.ref,`${base}/costs/${j}/provenance/ref`,errors,{required:true,requireEligible:false,allowedOwners:["GKB"],provenance:c?.provenance});
    if(c?.costType==="direct"&&/^coins?$/i.test(String(c?.resource??"").trim())&&(typeof c?.amount!=="number"||!Number.isFinite(c.amount)||c.amount<0))errors.push(`${base}/costs/${j}/amount must be a nonnegative finite number for direct coin costs`);
   }
   for(const [j,b] of (Array.isArray(a?.benefits)?a.benefits:[]).entries()){
    const required=b?.state==="known";
    if(required||b?.provenance?.ref)validateReference(evidenceIndex,b?.provenance?.ref,`${base}/benefits/${j}/provenance/ref`,errors,{required,requireEligible:required,provenance:b?.provenance});
    if(b?.baselineProvenance?.ref)validateReference(evidenceIndex,b.baselineProvenance.ref,`${base}/benefits/${j}/baselineProvenance/ref`,errors,{required:true,requireEligible:true,allowedOwners:["SJI"],provenance:b.baselineProvenance});
   }
   for(const [j,r] of (Array.isArray(a?.risks)?a.risks:[]).entries()){
    const required=DECISION_RISK_SEVERITIES.has(r?.severity);
    if(required||r?.evidenceRef)validateReference(evidenceIndex,r?.evidenceRef,`${base}/risks/${j}/evidenceRef`,errors,{required,requireEligible:required});
   }
  }
 }
 const cfg=request.sensitivity;
 if(cfg?.enabled&&Array.isArray(cfg.assumptions)){
  const ids=new Set(),targets=new Set(),alternatives=Array.isArray(request.alternatives)?request.alternatives:[];
  for(const [i,x] of cfg.assumptions.entries()){
   if(!x||typeof x!=="object")continue;const p=`/sensitivity/assumptions/${i}`;
   if(ids.has(x.id))errors.push(`${p}/id must be unique`);ids.add(x.id);
   const target=`${x.alternativeId}|${x.valueKind}|${x.metric}`;if(targets.has(target))errors.push(`${p} duplicates a sensitivity target`);targets.add(target);
   if(![x.low,x.base,x.high].every(Number.isFinite)||x.low>x.base||x.base>x.high)errors.push(`${p} must provide finite ordered low <= base <= high values`);
   if(x.valueKind==="cost_amount"&&x.low<0)errors.push(`${p}/low must not be negative for a cost amount`);
   const source=validateReference(evidenceIndex,x.provenance?.ref,`${p}/provenance/ref`,errors,{required:true,requireEligible:true,provenance:x.provenance});
   if(source&&x.provenance?.status!==source.status)errors.push(`${p}/provenance/status must match the registered evidence source status`);
   const targetAlt=alternatives.find(a=>a.id===x.alternativeId);if(!targetAlt){errors.push(`${p}/alternativeId must reference an existing alternative`);continue;}
   if(x.valueKind==="benefit_expected"){const m=(targetAlt.benefits??[]).filter(b=>b.metric===x.metric);if(m.length!==1||m[0].state!=="known"||typeof m[0].baseline!=="number"||typeof m[0].expected!=="number"||m[0].baseline!==x.baseline||m[0].expected!==x.base||m[0].unit!==x.unit)errors.push(`${p} must match one known numeric benefit baseline, expected base, and unit`);}
   if(x.valueKind==="cost_amount"){const m=(targetAlt.costs??[]).filter(c=>c.resource===x.metric);if(m.length!==1||typeof m[0].amount!=="number"||m[0].amount!==x.base||m[0].unit!==x.unit)errors.push(`${p} must match one numeric cost amount and unit`);}
  }
 }
 return errors;
}
