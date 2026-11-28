/**
 * GRE controlled-import preview.
 * Consumes the append-only GRE decision history and projects the latest decision per staging record.
 * Produces a validated preview only; it never writes canonical GKB domain files.
 */
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {buildCanonicalClaimFromReviewedGreRecord} from './gre-reviewed-claim-normalizer.mjs';

const HERE=path.dirname(fileURLToPath(import.meta.url));
const ROOT=path.resolve(HERE,'..');
const require=createRequire(path.join(ROOT,'runtime/package.json'));
const Ajv2020=require('ajv/dist/2020.js').default;
const decisionSchema=JSON.parse(fs.readFileSync(path.join(ROOT,'schema/review-decision.schema.json'),'utf8'));
const validateDecision=new Ajv2020({allErrors:true,strict:false,validateFormats:false}).compile(decisionSchema);

function validDate(value){
  if(typeof value!=='string'||!/^\\d{4}-\\d{2}-\\d{2}$/.test(value))return false;
  const date=new Date(value+'T00:00:00.000Z');
  return !Number.isNaN(date.getTime())&&date.toISOString().slice(0,10)===value;
}
export function parseGreDecisionLog(text){
  if(typeof text!=='string')throw new TypeError('Decision log must be UTF-8 text');
  return text.split(/\\r?\\n/).filter(line=>line.trim()).map((line,index)=>{
    try{return JSON.parse(line);}
    catch(error){throw new Error('Invalid GRE decision JSONL at line '+(index+1)+': '+error.message);}
  });
}
function latestByStagingId(decisions){
  const latest=new Map();
  for(const decision of decisions)latest.set(decision.stagingRecordId,decision);
  return latest;
}
export function buildGreControlledImportPreview({staging,decisions,maxBatchSize=25}){
  if(!staging||staging.format!=='SAMANTHA_GKB_GRE_STAGING'||!Array.isArray(staging.records))
    throw new TypeError('A valid SAMANTHA_GKB_GRE_STAGING envelope is required');
  if(!Array.isArray(decisions))throw new TypeError('decisions must be an array');
  if(!Number.isInteger(maxBatchSize)||maxBatchSize<1||maxBatchSize>25)
    throw new RangeError('maxBatchSize must be between 1 and 25');
  const recordsById=new Map();
  for(const record of staging.records){
    if(typeof record?.stagingId!=='string'||!record.stagingId)throw new TypeError('Every GRE staging record requires a stagingId');
    if(recordsById.has(record.stagingId))throw new Error('Duplicate GRE stagingId: '+record.stagingId);
    recordsById.set(record.stagingId,record);
  }
  for(const [index,decision] of decisions.entries()){
    if(!decision||!validateDecision(decision)){
      const errors=(validateDecision.errors??[]).map(item=>item.instancePath+' '+item.message).join('; ');
      throw new Error('Invalid GRE review decision at index '+index+': '+errors);
    }
    if(!validDate(decision.reviewedAt))throw new TypeError('Invalid reviewedAt date for '+decision.stagingRecordId);
    if(!recordsById.has(decision.stagingRecordId))throw new Error('Review decision references missing GRE staging record: '+decision.stagingRecordId);
  }
  const latest=latestByStagingId(decisions);
  const approved=[...latest.values()].filter(item=>item.decision==='APPROVE');
  if(approved.length>maxBatchSize)throw new RangeError('Latest approved GRE batch exceeds limit of '+maxBatchSize);
  const claimIds=new Set();
  const claims=[];
  for(const decision of approved){
    const record=recordsById.get(decision.stagingRecordId);
    if(record.recordKind!=='GRE_CLAIM')throw new Error('GRE_CONFLICT records cannot enter canonical claim preview');
    const claimId=decision.canonical?.claimId;
    if(typeof claimId!=='string'||!claimId.trim())throw new TypeError('Approved GRE decision requires canonical.claimId');
    if(claimIds.has(claimId))throw new Error('Duplicate canonical claimId in GRE batch: '+claimId);
    claimIds.add(claimId);
    claims.push(buildCanonicalClaimFromReviewedGreRecord(record,decision));
  }
  return {
    format:'SAMANTHA_GKB_GRE_CONTROLLED_IMPORT_PREVIEW',
    formatVersion:1,
    sourceSnapshot:staging.sourceSnapshot,
    decisionHistoryCount:decisions.length,
    latestDecisionCount:latest.size,
    approvedCount:approved.length,
    rejectedCount:[...latest.values()].filter(item=>item.decision==='REJECT').length,
    deferredCount:[...latest.values()].filter(item=>item.decision==='DEFER').length,
    pendingCount:recordsById.size-latest.size,
    claims,
    canonicalWrites:0,
    automaticApprovals:0,
    note:'Preview only. A separate authorized ingestion step is required to write canonical GKB domain files.'
  };
}
function readJson(file){return JSON.parse(fs.readFileSync(file,'utf8'));}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{
    const [stagingPath,decisionsPath,outputPath]=process.argv.slice(2);
    if(!stagingPath||!decisionsPath||!outputPath)
      throw new Error('Usage: node ../adapter/gre-controlled-import-preview.mjs <gre-staging.json> <decisions.jsonl> <preview.json>');
    const staging=readJson(stagingPath);
    const decisions=parseGreDecisionLog(fs.readFileSync(decisionsPath,'utf8'));
    const preview=buildGreControlledImportPreview({staging,decisions});
    fs.mkdirSync(path.dirname(path.resolve(outputPath)),{recursive:true});
    fs.writeFileSync(outputPath,JSON.stringify(preview,null,2)+'\\n');
    console.log(JSON.stringify({
      status:'PREVIEW_READY',decisionHistoryCount:preview.decisionHistoryCount,
      latestDecisionCount:preview.latestDecisionCount,approvedCount:preview.approvedCount,
      rejectedCount:preview.rejectedCount,deferredCount:preview.deferredCount,
      pendingCount:preview.pendingCount,canonicalWrites:0,automaticApprovals:0,outputPath
    },null,2));
  }catch(error){console.error(error.message);process.exitCode=1;}
}
