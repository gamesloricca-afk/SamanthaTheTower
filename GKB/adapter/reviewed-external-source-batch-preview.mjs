import fs from 'node:fs';
import {buildCanonicalClaimFromReviewedSourceEvidence} from './reviewed-source-claim-normalizer.mjs';

export function buildReviewedExternalSourceBatchPreview(input,{batchKey=null}={}){
  let records,domainId=null,sourceBatchKey=null;
  if(input?.format==='SAMANTHA_GKB_REVIEWED_EXTERNAL_SOURCE_BATCH'){
    if(input.targetBranch!=='GKB')throw new Error('Reviewed external-source batch must target GKB');
    records=input.records;
  }else if(input?.format==='SAMANTHA_GKB_REVIEWED_SOURCE_FOLLOWUP_BATCH'&&input.formatVersion===1){
    if(typeof batchKey!=='string'||!batchKey.trim())throw new Error('A batch key is required for reviewed-source follow-up batches');
    const matches=(input.batches??[]).filter(item=>item?.key===batchKey);
    if(matches.length!==1)throw new Error('Expected exactly one reviewed-source follow-up batch for key '+batchKey);
    const selected=matches[0],authorization=selected.publishAuthorization;
    if(!authorization||authorization.format!=='SAMANTHA_GKB_EXPLICIT_PUBLISH_AUTHORIZATION'||authorization.formatVersion!==1||authorization.branch!=='GKB')
      throw new Error('Reviewed-source follow-up batch requires explicit GKB publish authorization');
    if(!Number.isInteger(selected.domainNumber)||typeof selected.domainId!=='string'||!selected.domainId)
      throw new Error('Reviewed-source follow-up batch requires a registered domain identity');
    if(authorization.batchKey!==batchKey||authorization.claimCount!==selected.records?.length)
      throw new Error('Publish authorization does not match the selected batch');
    const claimIds=(selected.records??[]).map(item=>item?.review?.canonical?.claimId);
    if(!Array.isArray(authorization.claimIds)||JSON.stringify([...authorization.claimIds].sort())!==JSON.stringify([...claimIds].sort()))
      throw new Error('Publish authorization claim IDs do not match the selected batch');
    records=selected.records;domainId=selected.domainId;sourceBatchKey=batchKey;
  }else{
    throw new Error('Unsupported reviewed external-source batch format');
  }
  if(!Array.isArray(records)||records.length===0||records.length>100)
    throw new Error('Reviewed external-source batch must contain between 1 and 100 records');
  const claims=records.map(({envelope,review})=>buildCanonicalClaimFromReviewedSourceEvidence(envelope,review));
  if(domainId&&claims.some(claim=>claim.domain!==domainId))
    throw new Error('Reviewed claim domain does not match the selected batch domain');
  const ids=claims.map(claim=>claim.claimId);
  if(new Set(ids).size!==ids.length)throw new Error('Duplicate claim IDs');
  return {
    format:'SAMANTHA_GKB_REVIEWED_SOURCE_EVIDENCE_PREVIEW',
    formatVersion:1,
    sourceApprovedCount:claims.length,
    ...(sourceBatchKey?{sourceBatchKey}:{}),
    claims
  };
}

function main(){
  const [inputPath,outputPath,...args]=process.argv.slice(2);
  if(!inputPath||!outputPath)throw new Error('Usage: node ../adapter/reviewed-external-source-batch-preview.mjs <input.json> <preview.json> [--key <batch-key>]');
  let batchKey=null;
  for(let i=0;i<args.length;i++){
    if(args[i]==='--key'&&args[i+1])batchKey=args[++i];
    else throw new Error('Unknown argument '+args[i]);
  }
  const input=JSON.parse(fs.readFileSync(inputPath,'utf8'));
  const preview=buildReviewedExternalSourceBatchPreview(input,{batchKey});
  fs.writeFileSync(outputPath,JSON.stringify(preview,null,2)+String.fromCharCode(10),{flag:'wx'});
  console.log(JSON.stringify({status:'PREVIEW_READY',approved:preview.sourceApprovedCount,sourceBatchKey:preview.sourceBatchKey??null,claimIds:preview.claims.map(claim=>claim.claimId)}));
}
if(process.argv[1]&&new URL('file://'+process.argv[1]).href===import.meta.url)main();
