export const ELIGIBLE_EVIDENCE_STATUSES=new Set(["verified","supported"]);
export function buildEvidenceIndex(sources){
 const byRef=new Map(),errors=[];
 if(!Array.isArray(sources))return {byRef,errors:["/evidence/sources must be an array"]};
 for(const [i,source] of sources.entries()){
  const ref=source?.ref;
  if(typeof ref!=="string"||!ref.trim()||ref!==ref.trim()){errors.push(`/evidence/sources/${i}/ref must be a non-empty trimmed string`);continue;}
  if(byRef.has(ref)){errors.push(`/evidence/sources/${i}/ref duplicates registered ref "${ref}"`);continue;}
  byRef.set(ref,source);
 }
 return {byRef,errors};
}
export function resolveEvidenceReference(index,ref,{allowedOwners,requireEligible=true}={}){
 if(typeof ref!=="string"||!ref.trim())return {source:null,reason:"must reference a registered evidence source"};
 const source=index?.byRef?.get(ref);
 if(!source)return {source:null,reason:"does not resolve to a registered evidence source"};
 if(requireEligible&&!ELIGIBLE_EVIDENCE_STATUSES.has(source.status))return {source,reason:`resolves to ineligible source status "${source.status}"`};
 if(allowedOwners&&!allowedOwners.includes(source.owner))return {source,reason:`resolves to owner "${source.owner}", expected ${allowedOwners.join(" or ")}`};
 return {source,reason:null};
}
