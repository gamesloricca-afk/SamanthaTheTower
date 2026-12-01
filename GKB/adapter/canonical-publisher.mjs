/**
 * Explicit publisher for reviewed canonical claim previews.
 * Preview generation remains non-writing. This command is the only write step.
 */
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {randomUUID} from 'node:crypto';
import {isDeepStrictEqual} from 'node:util';
import {buildCanonicalClaimFromReviewedAssertion} from './reviewed-assertion-normalizer.mjs';
import {buildCanonicalClaimFromReviewedGreRecord} from './gre-reviewed-claim-normalizer.mjs';
import {matchIncomingKnowledge} from './pre-ingestion-duplicate-guard.mjs';
import {buildCanonicalClaimFromReviewedSourceEvidence} from './reviewed-source-claim-normalizer.mjs';
import {amendCanonicalProvenancePreview} from './canonical-provenance-amendment.mjs';

const HERE=path.dirname(fileURLToPath(import.meta.url));
const ROOT=path.resolve(HERE,'..');
const require=createRequire(path.join(ROOT,'runtime/package.json'));
const Ajv2020=require('ajv/dist/2020.js').default;
const claimSchema=JSON.parse(fs.readFileSync(path.join(ROOT,'schema/claim.schema.json'),'utf8'));
const domainRegistry=JSON.parse(fs.readFileSync(path.join(ROOT,'domains/canonical-domain-registry.json'),'utf8'));
const domainsByInput=new Map();
for(const domain of domainRegistry.domains){
  domainsByInput.set(domain.domainId,domain);
  domainsByInput.set(domain.label,domain);
}
const validateDate=value=>{
  if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
  const date=new Date(value+'T00:00:00.000Z');
  return !Number.isNaN(date.getTime())&&date.toISOString().slice(0,10)===value;
};
const ajv=new Ajv2020({allErrors:true,strict:true,validateFormats:true});
ajv.addFormat('date',{type:'string',validate:validateDate});
const validateClaim=ajv.compile(claimSchema);
const CLAIM_ID_PATTERN=/^[A-Za-z0-9][A-Za-z0-9._-]*$/;
const SUPPORTED_FORMATS=new Set([
  'SAMANTHA_GKB_CONTROLLED_IMPORT_PREVIEW',
  'SAMANTHA_GKB_GRE_CONTROLLED_IMPORT_PREVIEW',
  'SAMANTHA_GKB_REVIEWED_SOURCE_EVIDENCE_PREVIEW'
]);

function clone(value){return JSON.parse(JSON.stringify(value));}
function validatePreviewEnvelope(preview){
  if(!preview||typeof preview!=='object'||Array.isArray(preview))throw new TypeError('A preview JSON object is required');
  if(!SUPPORTED_FORMATS.has(preview.format))throw new Error('Unsupported preview format: '+String(preview.format));
  if(preview.formatVersion!==1)throw new Error('Unsupported preview formatVersion: '+String(preview.formatVersion));
  if(!Array.isArray(preview.claims))throw new TypeError('Preview claims must be an array');
  const declared=preview.format==='SAMANTHA_GKB_CONTROLLED_IMPORT_PREVIEW'?preview.importedCount:(preview.format==='SAMANTHA_GKB_REVIEWED_SOURCE_EVIDENCE_PREVIEW'?preview.sourceApprovedCount:preview.approvedCount);
  if(declared!==preview.claims.length)throw new Error('Preview claim count does not match its declared count');
  if(preview.claims.length>100)throw new RangeError('Canonical publishing is limited to 100 claims per batch');
}
function rebuildApprovedClaim(claim,previewFormat){
  const sourceRecord=claim?.sourceRecord;
  if(!sourceRecord||typeof sourceRecord!=='object'||Array.isArray(sourceRecord))
    throw new Error('Claim is missing its preserved sourceRecord');
  const decision=sourceRecord.reviewDecision;
  if(!decision||decision.decision!=='APPROVE')
    throw new Error('Only claims carrying an explicit APPROVE review decision can be published');
  if(typeof decision.reviewer!=='string'||!decision.reviewer.trim())
    throw new Error('Approved claim is missing reviewer identity');
  if(!validateDate(decision.reviewedAt))
    throw new Error('Approved claim is missing a valid review date');

  let rebuilt;
  if(previewFormat==='SAMANTHA_GKB_CONTROLLED_IMPORT_PREVIEW'){
    if(!sourceRecord.stagingEnvelope)
      throw new Error('SDK preview claim is missing its original stagingEnvelope');
    rebuilt=buildCanonicalClaimFromReviewedAssertion(
      sourceRecord.stagingEnvelope,
      sourceRecord.sourceNode??null,
      decision
    );
  }else if(previewFormat==='SAMANTHA_GKB_REVIEWED_SOURCE_EVIDENCE_PREVIEW'){
    if(!sourceRecord.sourceEvidenceEnvelope)throw new Error('External source preview missing sourceEvidenceEnvelope');
    rebuilt=buildCanonicalClaimFromReviewedSourceEvidence(sourceRecord.sourceEvidenceEnvelope,decision);
  }else{
    if(!sourceRecord.greStagingEnvelope)
      throw new Error('GRE preview claim is missing its original greStagingEnvelope');
    rebuilt=buildCanonicalClaimFromReviewedGreRecord(sourceRecord.greStagingEnvelope,decision);
  }
  if(!isDeepStrictEqual(rebuilt,claim))
    throw new Error('Preview claim differs from the claim rebuilt from its approved source record and review decision');
  return rebuilt;
}
function scanExistingClaims(domainsRoot){
  const ids=new Map();
  if(!fs.existsSync(domainsRoot))return ids;
  function walk(directory){
    for(const entry of fs.readdirSync(directory,{withFileTypes:true})){
      const full=path.join(directory,entry.name);
      if(entry.isSymbolicLink())throw new Error('Canonical storage contains a symbolic link; refusing to publish: '+full);
      if(entry.isDirectory())walk(full);
      else if(entry.isFile()&&entry.name.endsWith('.json')&&full.split(path.sep).includes('claims')){
        let record;
        try{record=JSON.parse(fs.readFileSync(full,'utf8'));}
        catch(error){throw new Error('Cannot safely inspect existing canonical file '+full+': '+error.message);}
        if(typeof record.claimId!=='string'||!record.claimId)
          throw new Error('Existing canonical file has no valid claimId: '+full);
        if(ids.has(record.claimId))
          throw new Error('Existing canonical storage already contains duplicate claimId '+record.claimId);
        ids.set(record.claimId,full);
      }
    }
  }
  walk(domainsRoot);
  return ids;
}
function prepareClaim(claim,previewFormat){
  const rebuilt=rebuildApprovedClaim(claim,previewFormat);
  if(typeof rebuilt.claimId!=='string'||!CLAIM_ID_PATTERN.test(rebuilt.claimId))
    throw new Error('claimId must contain only letters, numbers, dot, underscore, or hyphen and cannot start with punctuation');
  const domain=domainsByInput.get(rebuilt.domain);
  if(!domain)throw new Error('Claim domain is not registered: '+String(rebuilt.domain));
  const canonical=clone(rebuilt);
  if(canonical.domain!==domain.domainId){
    canonical.sourceRecord.publisherDomainMapping={
      submittedDomain:canonical.domain,
      canonicalDomainId:domain.domainId
    };
    canonical.domain=domain.domainId;
  }
  if(!validateClaim(canonical)){
    const errors=(validateClaim.errors??[]).map(item=>item.instancePath+' '+item.message).join('; ');
    throw new Error('Canonical claim schema validation failed: '+errors);
  }
  return {claim:canonical,domainId:domain.domainId};
}
function writeNewFileNoOverwrite(target,content){
  const directory=path.dirname(target);
  fs.mkdirSync(directory,{recursive:true});
  const temporary=path.join(directory,'.canonical-publish-'+randomUUID()+'.tmp');
  fs.writeFileSync(temporary,content,{encoding:'utf8',flag:'wx'});
  try{
    fs.linkSync(temporary,target);
    return true;
  }catch(error){
    if(error.code==='EEXIST')return false;
    throw error;
  }finally{
    try{fs.unlinkSync(temporary);}catch{}
  }
}
export function publishCanonicalPreview({preview,domainsRoot=path.join(ROOT,'domains')}){
  validatePreviewEnvelope(preview);
  const existing=scanExistingClaims(domainsRoot);
  const prepared=[];
  const batchIds=new Map();

  for(let index=0;index<preview.claims.length;index++){
    const input=preview.claims[index];
    try{
      const item=prepareClaim(input,preview.format);
      const id=item.claim.claimId;
      if(!batchIds.has(id))batchIds.set(id,[]);
      batchIds.get(id).push(index);
      prepared.push({index,item});
    }catch(error){
      prepared.push({index,error});
    }
  }

  const existingRecords=[...existing.values()].map(file=>JSON.parse(fs.readFileSync(file,'utf8')));
  const comparablePrepared=prepared.filter(item=>!item.error);
  const preIngestionReport=matchIncomingKnowledge({
    incomingRecords:comparablePrepared.map(item=>item.item.claim),
    canonicalRecords:existingRecords
  });
  const preIngestionByIndex=new Map();
  let preIngestionResultIndex=0;
  for(const item of prepared){
    if(!item.error)preIngestionByIndex.set(item.index,preIngestionReport.results[preIngestionResultIndex++]);
  }
  const duplicateBatchIds=new Set([...batchIds.entries()].filter(([,indices])=>indices.length>1).map(([id])=>id));
  const records=[];
  for(const item of prepared){
    if(item.error){
      records.push({index:item.index,status:'REJECTED',claimId:preview.claims[item.index]?.claimId??null,reason:item.error.message});
      continue;
    }
    const {claim,domainId}=item.item;
    const claimId=claim.claimId;
    if(duplicateBatchIds.has(claimId)){
      records.push({index:item.index,status:'REJECTED',claimId,domain:domainId,reason:'Duplicate claimId within this preview batch; none of its copies were written'});
      continue;
    }
    const preIngestionMatch=preIngestionByIndex.get(item.index)??null;
    if(existing.has(claimId)){
      records.push({index:item.index,status:'SKIPPED_DUPLICATE',claimId,domain:domainId,file:existing.get(claimId),reason:'A canonical record with this claimId already exists; existing file was not overwritten'});
      continue;
    }
    if(preIngestionMatch?.classification==='EXACT_DUPLICATE'){
      records.push({index:item.index,status:'REJECTED',claimId,domain:domainId,reason:'Exact semantic duplicate of an existing or earlier batch claim; review and attach the new provenance to the existing claim instead of publishing a second claim.',preIngestionMatch});
      continue;
    }
    const target=path.join(domainsRoot,domainId,'claims',claimId+'.json');
    const content=JSON.stringify(claim,null,2)+'\n';
    const created=writeNewFileNoOverwrite(target,content);
    if(!created){
      records.push({index:item.index,status:'SKIPPED_DUPLICATE',claimId,domain:domainId,file:target,reason:'Target file appeared during publishing; existing file was not overwritten'});
      existing.set(claimId,target);
      continue;
    }
    existing.set(claimId,target);
    records.push({index:item.index,status:'CREATED',claimId,domain:domainId,file:target,preIngestionMatch});
  }

  const summary={
    created:records.filter(item=>item.status==='CREATED').length,
    skipped:records.filter(item=>item.status==='SKIPPED_DUPLICATE').length,
    rejected:records.filter(item=>item.status==='REJECTED').length
  };
  return {
    format:'SAMANTHA_GKB_CANONICAL_PUBLISH_REPORT',
    formatVersion:1,
    publishedAt:new Date().toISOString(),
    previewFormat:preview.format,
    summary:{...summary,exactSemanticDuplicatesRejected:records.filter(item=>item.status==='REJECTED'&&item.preIngestionMatch?.classification==='EXACT_DUPLICATE').length},
    records
  };
}
function usage(){
  console.log([
    'Samantha GKB explicit canonical publisher',
    'Usage:',
    '  node ../adapter/canonical-publisher.mjs --publish <preview.json> [--report <report.json>]',
    'Only supported, explicitly approved, source-rebuildable preview claims can be written.',
    'Existing canonical claim IDs are never overwritten.'
  ].join('\n'));
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{const args=process.argv.slice(2),mode=args[0];if(!['--publish','--amend'].includes(mode))throw Error('Use --publish or --amend');const f=args[1];if(!f||f.startsWith('--'))throw Error('Preview file required');let reportPath=null;for(let i=2;i<args.length;i++){if(args[i]==='--report'&&args[i+1])reportPath=args[++i];else throw Error('Unknown argument '+args[i])}const preview=JSON.parse(fs.readFileSync(path.resolve(f),'utf8')),report=mode==='--amend'?amendCanonicalProvenancePreview({preview}):publishCanonicalPreview({preview});if(reportPath){const out=path.resolve(reportPath);fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,JSON.stringify(report,null,2)+'\\n',{flag:'wx'})}const rejected=report.summary.rejected??0;console.log(JSON.stringify({status:rejected?'WITH_REJECTIONS':(mode==='--amend'?'AMENDED':'PUBLISHED'),summary:report.summary,reportPath},null,2));if(rejected)process.exitCode=1}catch(e){console.error(e.message);process.exitCode=1}
}
