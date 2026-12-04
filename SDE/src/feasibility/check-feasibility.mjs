import { buildEvidenceIndex, resolveEvidenceReference } from "../validation/evidence-manifest.mjs";
export function checkFeasibility(alternative,constraints,evidenceSources=[]){
 const evidenceIndex=buildEvidenceIndex(evidenceSources);
 const declared=new Map((constraints??[]).filter(c=>c.hard).map(c=>[c.id,c]));
 const checks=new Map((alternative.constraintChecks??[]).map(c=>[c.constraintId,c]));
 const outcomes=[];
 for(const [id] of declared){
  const check=checks.get(id);
  let status=check?.status??"unknown";
  let note=check?.note??null;
  if(["pass","fail"].includes(status)){
   const resolved=evidenceIndex.errors.length?{source:null,reason:"evidence manifest contains invalid or duplicate refs"}:resolveEvidenceReference(evidenceIndex,check?.evidenceRef,{requireEligible:true});
   if(!resolved.source||resolved.reason){status="unknown";note=[note,resolved.reason??"constraint evidence is unresolved"].filter(Boolean).join("; ");}
  }
  outcomes.push({constraintId:id,status,evidenceRef:check?.evidenceRef??null,note});
 }
 const extra=(alternative.constraintChecks??[]).filter(c=>!declared.has(c.constraintId));
 for(const c of extra)outcomes.push({constraintId:c.constraintId,status:c.status,evidenceRef:c.evidenceRef??null,note:c.note??null,undeclared:true});
 const hasFail=outcomes.some(x=>x.status==="fail");
 const unresolved=outcomes.some(x=>["unknown","conflicting","unsupported"].includes(x.status));
 const status=hasFail?"infeasible":unresolved?"indeterminate":"feasible";
 return {status,checks:outcomes};
}
