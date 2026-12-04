import fs from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
const schema=JSON.parse(fs.readFileSync(new URL("../../contracts/decision-request.v2.schema.json",import.meta.url),"utf8"));
const ajv=new Ajv2020({strict:false,validateFormats:false,allErrors:true}),validateSchema=ajv.compile(schema);
export function validateRequest(request){
 if(!request||typeof request!=="object"||Array.isArray(request))return ["request must be an object"];
 const errors=[];if(!validateSchema(request))for(const e of validateSchema.errors??[])errors.push(`${e.instancePath||"/"} ${e.message}`);
 if(Array.isArray(request.alternatives)){const ids=new Set();for(const [i,a] of request.alternatives.entries())if(typeof a?.id==="string"){if(ids.has(a.id))errors.push(`/alternatives/${i}/id must be unique`);ids.add(a.id);}}
 const cfg=request.sensitivity;
 if(cfg?.enabled&&Array.isArray(cfg.assumptions)){const ids=new Set(),targets=new Set();for(const [i,x] of cfg.assumptions.entries()){
  if(!x||typeof x!=="object")continue;const p=`/sensitivity/assumptions/${i}`;
  if(ids.has(x.id))errors.push(`${p}/id must be unique`);ids.add(x.id);
  const target=`${x.alternativeId}|${x.valueKind}|${x.metric}`;if(targets.has(target))errors.push(`${p} duplicates a sensitivity target`);targets.add(target);
  if(![x.low,x.base,x.high].every(Number.isFinite)||x.low>x.base||x.base>x.high)errors.push(`${p} must provide finite ordered low <= base <= high values`);
  if(x.valueKind==="cost_amount"&&x.low<0)errors.push(`${p}/low must not be negative for a cost amount`);
  const source=request.evidence?.sources?.find(s=>s.ref===x.provenance?.ref);if(!["verified","supported"].includes(x.provenance?.status)||!x.provenance?.ref||!source||source.status!==x.provenance.status)errors.push(`${p}/provenance must match a verified/supported evidence source ref and status`);
  const alt=request.alternatives.find(a=>a.id===x.alternativeId);if(!alt){errors.push(`${p}/alternativeId must reference an existing alternative`);continue;}
  if(x.valueKind==="benefit_expected"){const m=alt.benefits.filter(b=>b.metric===x.metric);if(m.length!==1||m[0].state!=="known"||typeof m[0].baseline!=="number"||typeof m[0].expected!=="number"||m[0].baseline!==x.baseline||m[0].expected!==x.base||m[0].unit!==x.unit)errors.push(`${p} must match one known numeric benefit baseline, expected base, and unit`);}
  if(x.valueKind==="cost_amount"){const m=alt.costs.filter(c=>c.resource===x.metric);if(m.length!==1||typeof m[0].amount!=="number"||m[0].amount!==x.base||m[0].unit!==x.unit)errors.push(`${p} must match one numeric cost amount and unit`);}
 }}
 return errors;
}
