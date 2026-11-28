/**
 * Read-only structural triage for GRE candidate-claim envelopes.
 * It never approves/rejects claims, changes verification status, or writes canonical records.
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const VALID_CLASSIFICATIONS=new Set(['OBJECTIVE','SENTIMENT']);
const VALID_STATUSES=new Set(['VERIFIED','USER-PROVIDED','EXTERNAL-UNVERIFIED','HYPOTHESIS','CONFLICTING','SUPERSEDED']);
const KNOWN_RECORD_KEYS=new Set([
  'recordKind','sourceClaimId','stagingId','domainSourceLabel','domainCandidate','domainCandidates','domainLabel',
  'subject','claimText','classificationCandidate','sourceVerificationLabel','provisionalVerificationStatus',
  'reviewStatus','sourceGameVersion','sourceSdkVersion','sourceMetadataVersion','sourceVersionRef',
  'sourcePublicationDate','sourceAccessDate','sourceReferences','evidence','relatedSourceClaimIds',
  'sourceConflictIds','limitations','unknownMetadataFields','sourceRecord','resolvedSources','resolvedConflicts',
  'sourceSnapshot','stagingStatus'
]);
const KNOWN_SOURCE_KEYS=new Set([
  'sourceId','sourceName','sourceType','sourceReference','sourceVersion','metadataFormatVersion','branchRef',
  'inspectedCommit','binaryIdentitySha256','publicationDate','retrievedAt','gameVersion','sourceRecord','limitations'
]);
function issue(list,severity,code,pathName,message){list.push({severity,code,path:pathName,message});}
function isNonEmpty(value){return typeof value==='string'&&value.trim().length>0;}
function unique(values){return new Set(values).size===values.length;}

export function validateGreCandidateEnvelope(envelope){
  const issues=[];
  const metrics={sources:0,claims:0,sourceReferences:0,unknownFields:0};
  if(!envelope||typeof envelope!=='object'||Array.isArray(envelope)){
    return {format:'SAMANTHA_GKB_CANDIDATE_REVIEW_REPORT',formatVersion:1,status:'NEEDS_ATTENTION',metrics,issues:[{severity:'ERROR',code:'ENVELOPE_NOT_OBJECT',path:'$',message:'Input must be a JSON object.'}],decisionsCreated:0,automaticApprovals:0,canonicalWrites:0};
  }
  if(envelope.format!=='SAMANTHA_GKB_GRE_STAGING')issue(issues,'ERROR','FORMAT_UNSUPPORTED','/format','Expected SAMANTHA_GKB_GRE_STAGING.');
  if(envelope.formatVersion!==1)issue(issues,'ERROR','FORMAT_VERSION_UNSUPPORTED','/formatVersion','Expected formatVersion 1.');
  const snapshot=envelope.sourceSnapshot;
  if(!snapshot||!isNonEmpty(snapshot.repository)||!isNonEmpty(snapshot.branch)||!isNonEmpty(snapshot.commit)||!isNonEmpty(snapshot.retrievedAt))
    issue(issues,'ERROR','SOURCE_SNAPSHOT_INCOMPLETE','/sourceSnapshot','Repository, branch, commit, and retrieval date are required.');
  if(!Array.isArray(envelope.sources)||envelope.sources.length===0)issue(issues,'ERROR','SOURCES_MISSING','/sources','At least one source record is required.');
  if(!Array.isArray(envelope.records)||envelope.records.length===0)issue(issues,'ERROR','CLAIMS_MISSING','/records','At least one candidate record is required.');
  const sources=Array.isArray(envelope.sources)?envelope.sources:[];
  const records=Array.isArray(envelope.records)?envelope.records:[];
  metrics.sources=sources.length; metrics.claims=records.length;
  const sourceById=new Map();
  sources.forEach((source,index)=>{
    const p='/sources/'+index;
    if(!isNonEmpty(source?.sourceId))issue(issues,'ERROR','SOURCE_ID_MISSING',p+'/sourceId','Source ID is required.');
    else if(sourceById.has(source.sourceId))issue(issues,'ERROR','DUPLICATE_SOURCE_ID',p+'/sourceId','Duplicate source ID: '+source.sourceId);
    else sourceById.set(source.sourceId,source);
    for(const key of ['sourceName','sourceReference','sourceVersion','sourceType'])
      if(!isNonEmpty(source?.[key]))issue(issues,'ERROR','SOURCE_FIELD_MISSING',p+'/'+key,'Required source field is missing.');
    if(source?.sourceType&&!['OFFICIAL','COMMUNITY','PLAYER_TESTING','OTHER','UNKNOWN'].includes(source.sourceType))
      issue(issues,'ERROR','SOURCE_TYPE_INVALID',p+'/sourceType','Unsupported source type.');
    if(!source?.sourceRecord||!isNonEmpty(source.sourceRecord.rawMarkdown))
      issue(issues,'ERROR','RAW_SOURCE_MISSING',p+'/sourceRecord/rawMarkdown','Original source text must be preserved.');
    if(source?.binaryIdentitySha256&&!/^[a-f0-9]{64}$/i.test(source.binaryIdentitySha256))
      issue(issues,'ERROR','BINARY_HASH_INVALID',p+'/binaryIdentitySha256','Binary identity must be a 64-character SHA-256 hex string.');
    if(source?.metadataFormatVersion&&source?.gameVersion&&source.metadataFormatVersion===source.gameVersion)
      issue(issues,'WARNING','VERSION_FIELDS_POSSIBLY_CONFLATED',p,'Metadata format and game version appear identical; confirm they are distinct concepts.');
    for(const key of Object.keys(source??{}))if(!KNOWN_SOURCE_KEYS.has(key)){metrics.unknownFields++;issue(issues,'WARNING','UNKNOWN_SOURCE_FIELD',p+'/'+key,'Unknown field is preserved; inspect its meaning before mapping.');}
  });
  const claimIds=[],stagingIds=[];
  records.forEach((record,index)=>{
    const p='/records/'+index;
    if(record?.recordKind!=='GRE_CLAIM')issue(issues,'ERROR','RECORD_KIND_UNSUPPORTED',p+'/recordKind','Only GRE_CLAIM candidate records are supported by this triage.');
    if(!isNonEmpty(record?.sourceClaimId))issue(issues,'ERROR','CLAIM_ID_MISSING',p+'/sourceClaimId','Source claim ID is required.');
    else claimIds.push(record.sourceClaimId);
    if(!isNonEmpty(record?.stagingId))issue(issues,'ERROR','STAGING_ID_MISSING',p+'/stagingId','Staging ID is required.');
    else stagingIds.push(record.stagingId);
    if(!isNonEmpty(record?.subject)||!isNonEmpty(record?.claimText))issue(issues,'ERROR','CLAIM_TEXT_INCOMPLETE',p,'Subject and claimText are required.');
    if(!VALID_CLASSIFICATIONS.has(record?.classificationCandidate))issue(issues,'ERROR','CLASSIFICATION_INVALID',p+'/classificationCandidate','Classification must be OBJECTIVE or SENTIMENT.');
    if(!VALID_STATUSES.has(record?.provisionalVerificationStatus))issue(issues,'ERROR','PROVISIONAL_STATUS_INVALID',p+'/provisionalVerificationStatus','Unsupported provisional verification status.');
    if(record?.provisionalVerificationStatus==='VERIFIED')issue(issues,'ERROR','AUTO_VERIFIED_CANDIDATE','/records/'+index+'/provisionalVerificationStatus','Candidate intake cannot automatically set VERIFIED.');
    if(record?.reviewStatus!=='PENDING_REVIEW'||record?.stagingStatus!=='PENDING_REVIEW')
      issue(issues,'ERROR','REVIEW_STATE_NOT_PENDING',p,'Candidate intake must remain PENDING_REVIEW.');
    if(!isNonEmpty(record?.domainCandidate)&&!(Array.isArray(record?.domainCandidates)&&record.domainCandidates.length))
      issue(issues,'ERROR','DOMAIN_UNMAPPED',p+'/domainCandidate','No canonical domain candidate is supplied.');
    if(!Array.isArray(record?.sourceReferences)||record.sourceReferences.length===0)
      issue(issues,'ERROR','SOURCE_REFERENCES_MISSING',p+'/sourceReferences','At least one source reference is required.');
    else for(const sourceId of record.sourceReferences){
      metrics.sourceReferences++;
      if(!sourceById.has(sourceId))issue(issues,'ERROR','SOURCE_REFERENCE_UNRESOLVED',p+'/sourceReferences','Unknown source ID: '+sourceId);
    }
    if(!Array.isArray(record?.resolvedSources)||record.resolvedSources.length===0)
      issue(issues,'ERROR','RESOLVED_SOURCES_MISSING',p+'/resolvedSources','Resolved source details are required.');
    else {
      const resolvedIds=record.resolvedSources.map(item=>item?.sourceId);
      for(const id of record.sourceReferences??[])if(!resolvedIds.includes(id))
        issue(issues,'ERROR','RESOLVED_SOURCE_MISMATCH',p+'/resolvedSources','Resolved source details do not include '+id+'.');
      for(const source of record.resolvedSources){
        const registered=sourceById.get(source?.sourceId);
        if(!registered)issue(issues,'ERROR','RESOLVED_SOURCE_UNREGISTERED',p+'/resolvedSources','Resolved source is not in source registry: '+String(source?.sourceId));
        else if(registered.binaryIdentitySha256&&source.binaryIdentitySha256&&registered.binaryIdentitySha256!==source.binaryIdentitySha256)
          issue(issues,'ERROR','BINARY_IDENTITY_MISMATCH',p+'/resolvedSources','Source binary identity differs from registered source: '+source.sourceId);
      }
    }
    if(!Array.isArray(record?.evidence)||record.evidence.length===0||!record.evidence.every(isNonEmpty))
      issue(issues,'ERROR','EVIDENCE_MISSING',p+'/evidence','At least one non-empty evidence item is required.');
    if(!Array.isArray(record?.limitations)||record.limitations.length===0)
      issue(issues,'WARNING','LIMITATIONS_NOT_RECORDED',p+'/limitations','No limitations are recorded; confirm whether the claim has scope or interpretation limits.');
    if(!record?.sourceRecord||!isNonEmpty(record.sourceRecord.binaryIdentitySha256)||!Number.isInteger(record.sourceRecord.typeIndex))
      issue(issues,'ERROR','SOURCE_LOCATOR_INCOMPLETE',p+'/sourceRecord','Binary identity hash and integer typeIndex are required for this GRE candidate format.');
    if(record?.sourceMetadataVersion&&!isNonEmpty(record.sourceVersionRef))
      issue(issues,'WARNING','METADATA_VERSION_CONTEXT_MISSING',p+'/sourceVersionRef','Metadata format version has no source-version context.');
    if(Array.isArray(record?.unknownMetadataFields)&&record.unknownMetadataFields.length){
      metrics.unknownFields+=record.unknownMetadataFields.length;
      issue(issues,'WARNING','UNKNOWN_METADATA_FIELDS',p+'/unknownMetadataFields','Unknown source metadata fields are retained and need inspection.');
    }
    for(const key of Object.keys(record??{}))if(!KNOWN_RECORD_KEYS.has(key)){metrics.unknownFields++;issue(issues,'WARNING','UNKNOWN_CANDIDATE_FIELD',p+'/'+key,'Unknown field is preserved; inspect its meaning before mapping.');}
  });
  if(!unique(claimIds))issue(issues,'ERROR','DUPLICATE_CLAIM_IDS','/records','Duplicate sourceClaimId values were found.');
  if(!unique(stagingIds))issue(issues,'ERROR','DUPLICATE_STAGING_IDS','/records','Duplicate stagingId values were found.');
  const errors=issues.filter(item=>item.severity==='ERROR').length;
  const warnings=issues.filter(item=>item.severity==='WARNING').length;
  return {
    format:'SAMANTHA_GKB_CANDIDATE_REVIEW_REPORT',formatVersion:1,
    status:errors?'NEEDS_ATTENTION':warnings?'READY_FOR_HUMAN_REVIEW_WITH_NOTES':'READY_FOR_HUMAN_REVIEW',
    metrics,issues,summary:{errors,warnings},
    decisionsCreated:0,automaticApprovals:0,automaticRejections:0,canonicalWrites:0,
    note:'Structural triage only. This report does not assess whether a source claim is true, does not select between fan-made sources, and does not approve or reject any candidate.'
  };
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{
    const [inputPath,outputPath]=process.argv.slice(2);
    if(!inputPath)throw new Error('Usage: node ../adapter/gre-candidate-review.mjs <candidate-staging.json> [report.json]');
    const envelope=JSON.parse(fs.readFileSync(inputPath,'utf8'));
    const report=validateGreCandidateEnvelope(envelope);
    const output=JSON.stringify(report,null,2)+'\\n';
    if(outputPath){fs.mkdirSync(path.dirname(path.resolve(outputPath)),{recursive:true});fs.writeFileSync(outputPath,output);}
    console.log(output);
    if(report.status==='NEEDS_ATTENTION')process.exitCode=1;
  }catch(error){console.error(error.message);process.exitCode=1;}
}
