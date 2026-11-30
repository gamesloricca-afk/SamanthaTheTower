/**
 * Read-only pre-ingestion duplicate guard.
 *
 * Compares incoming batch claims with canonical GKB and optional existing staging
 * envelopes. It never merges, deletes, approves, changes verification status, or
 * writes canonical data. Every match is a review classification only.
 */
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';

const HERE=path.dirname(fileURLToPath(import.meta.url));
const GKB_ROOT=path.resolve(HERE,'..');
const DEFAULT_DOMAINS_ROOT=path.join(GKB_ROOT,'domains');

function normalizeText(value){
  return String(value??'').normalize('NFKC').toLocaleLowerCase('en-US')
    .replace(/[’‘]/gu,"'")
    .replace(/[^\p{L}\p{N}]+/gu,' ')
    .trim().replace(/\s+/gu,' ');
}
function normalizeVersion(value){
  if(value===undefined||value===null||String(value).trim()==='')return null;
  const normalized=String(value).normalize('NFKC').trim().toLocaleLowerCase('en-US');
  if(['unknown','not stated','not established','n/a'].includes(normalized))return null;
  return normalized;
}
function sha256(value){return createHash('sha256').update(value).digest('hex');}
function tokens(value){return new Set(normalizeText(value).split(' ').filter(Boolean));}
function jaccard(a,b){
  const left=tokens(a),right=tokens(b);
  if(!left.size||!right.size)return 0;
  let intersection=0;
  for(const token of left)if(right.has(token))intersection++;
  return intersection/(left.size+right.size-intersection);
}
function numericTokens(value){return (String(value??'').match(/\d+(?:\.\d+)?%?/gu)??[]).map(x=>x.toLowerCase()).sort();}
function domainValues(record){
  const values=[record.domain,record.domainCandidate,...(Array.isArray(record.domainCandidates)?record.domainCandidates:[])];
  return [...new Set(values.filter(value=>typeof value==='string'&&value.trim()).map(value=>value.trim()))];
}
function toComparable(record,origin='INCOMING'){
  if(!record||typeof record!=='object')return null;
  if(record.recordKind==='GRE_CONFLICT')return null;
  const domains=domainValues(record);
  const subject=record.subject;
  const claim=record.claim??record.claimText;
  if(!domains.length||typeof subject!=='string'||!subject.trim()||typeof claim!=='string'||!claim.trim())return null;
  return {
    claimId:record.claimId??record.sourceClaimId??record.stagingId??null,
    domain:domains,
    subject:subject.trim(),
    claim:claim.trim(),
    gameVersion:normalizeVersion(record.applicableGameVersion??record.sourceGameVersion),
    verificationStatus:record.verificationStatus??record.provisionalVerificationStatus??null,
    provenance:Array.isArray(record.provenance)?record.provenance:
      (Array.isArray(record.resolvedSources)?record.resolvedSources:[]),
    sourceSnapshot:record.sourceSnapshot??null,
    origin
  };
}
function walkCanonical(domainsRoot){
  const output=[];
  if(!fs.existsSync(domainsRoot))return output;
  for(const domainEntry of fs.readdirSync(domainsRoot,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))){
    if(domainEntry.isSymbolicLink())throw new Error('Canonical domain directory is a symbolic link: '+domainEntry.name);
    if(!domainEntry.isDirectory())continue;
    const claimsDir=path.join(domainsRoot,domainEntry.name,'claims');
    if(!fs.existsSync(claimsDir))continue;
    const stat=fs.lstatSync(claimsDir);
    if(stat.isSymbolicLink()||!stat.isDirectory())throw new Error('Canonical claims path is not a regular directory: '+claimsDir);
    for(const entry of fs.readdirSync(claimsDir,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))){
      const file=path.join(claimsDir,entry.name);
      if(entry.isSymbolicLink()||entry.isDirectory())throw new Error('Unexpected canonical claims entry: '+file);
      if(!entry.isFile()||!entry.name.endsWith('.json'))continue;
      const record=JSON.parse(fs.readFileSync(file,'utf8'));
      const comparable=toComparable(record,'CANONICAL');
      if(comparable)output.push(comparable);
    }
  }
  return output;
}
function readJson(file){return JSON.parse(fs.readFileSync(file,'utf8'));}
function collectRecords(value,origin){
  if(Array.isArray(value))return value.map(record=>toComparable(record,origin)).filter(Boolean);
  if(!value||typeof value!=='object')return [];
  if(Array.isArray(value.records))return value.records.map(record=>toComparable(record,origin)).filter(Boolean);
  const one=toComparable(value,origin);
  return one?[one]:[];
}
function walkJsonFiles(directory){
  const files=[];
  if(!fs.existsSync(directory))return files;
  for(const entry of fs.readdirSync(directory,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))){
    const full=path.join(directory,entry.name);
    if(entry.isSymbolicLink())throw new Error('Staging symlink is not allowed: '+full);
    if(entry.isDirectory())files.push(...walkJsonFiles(full));
    else if(entry.isFile()&&entry.name.endsWith('.json'))files.push(full);
  }
  return files;
}
function fingerprint(record,domain){
  return sha256(JSON.stringify([
    domain,normalizeText(record.subject),normalizeText(record.claim),record.gameVersion
  ]));
}
const STOP_WORDS=new Set(['the','and','for','with','from','that','this','into','are','was','were','will','has','have','does','not']);
function pushIndex(index,key,candidate){
  if(!index.has(key))index.set(key,[]);
  index.get(key).push(candidate);
}
function addComparableToIndex(index,candidate){
  const normalizedSubject=normalizeText(candidate.subject);
  const normalizedClaim=normalizeText(candidate.claim);
  for(const domain of candidate.domain){
    pushIndex(index.bySubject,domain+'::'+normalizedSubject,candidate);
    pushIndex(index.byExact,JSON.stringify([domain,normalizedSubject,normalizedClaim,candidate.gameVersion]),candidate);
    for(const token of tokens(candidate.claim)){
      if(token.length<3||STOP_WORDS.has(token))continue;
      pushIndex(index.byToken,domain+'::'+token,candidate);
    }
  }
}
function buildMatchIndex(existing){
  const index={byExact:new Map(),bySubject:new Map(),byToken:new Map()};
  for(const candidate of existing)addComparableToIndex(index,candidate);
  return index;
}
export function readCanonicalKnowledge({domainsRoot=DEFAULT_DOMAINS_ROOT}={}){
  return walkCanonical(domainsRoot);
}
export function readStagedKnowledge({stagingRoot=path.join(GKB_ROOT,'staging')}={}){
  const records=[];
  for(const file of walkJsonFiles(stagingRoot)){
    const relative=path.relative(stagingRoot,file).split(path.sep);
    const name=path.basename(file);
    const isCandidateQueue=relative.includes('candidate-claims');
    const isStagingEnvelope=/(?:staging|claims|assertions)\.json$/iu.test(name);
    if(!isCandidateQueue&&!isStagingEnvelope)continue;
    records.push(...collectRecords(readJson(file),'STAGING'));
  }
  return records;
}
function classifyOne(incoming,index,{similarityThreshold=0.82}={}){
  const candidates=new Map();
  const add=(candidate,domain)=>{
    if(!candidates.has(candidate))candidates.set(candidate,new Set());
    candidates.get(candidate).add(domain);
  };
  const normalizedSubject=normalizeText(incoming.subject);
  const normalizedClaim=normalizeText(incoming.claim);
  const incomingTokens=[...tokens(incoming.claim)].filter(token=>token.length>=3&&!STOP_WORDS.has(token));
  for(const domain of incoming.domain){
    const exactKey=JSON.stringify([domain,normalizedSubject,normalizedClaim,incoming.gameVersion]);
    for(const candidate of index.byExact.get(exactKey)??[])add(candidate,domain);
    for(const candidate of index.bySubject.get(domain+'::'+normalizedSubject)??[])add(candidate,domain);
    const rareTokens=incomingTokens
      .map(token=>({token,count:(index.byToken.get(domain+'::'+token)??[]).length}))
      .filter(item=>item.count>0)
      .sort((a,b)=>a.count-b.count||a.token.localeCompare(b.token))
      .slice(0,8);
    for(const item of rareTokens)
      for(const candidate of index.byToken.get(domain+'::'+item.token)??[])add(candidate,domain);
  }
  const matches=[];
  let comparisons=0;
  for(const [candidate,sharedDomainSet] of candidates){
    comparisons++;
    const sameSubject=normalizedSubject===normalizeText(candidate.subject);
    const sameClaim=normalizedClaim===normalizeText(candidate.claim);
    const sameVersion=incoming.gameVersion===candidate.gameVersion;
    const versionKnown=incoming.gameVersion!==null&&candidate.gameVersion!==null;
    let matchType=null,score=1;
    if(sameSubject&&sameClaim&&sameVersion&&versionKnown)matchType='EXACT_DUPLICATE';
    // A missing game version is an unknown historical context, not a wildcard
    // that proves equality. Keep it as a version variant when compared with a
    // version-scoped record; do not collapse either claim.
    else if(sameSubject&&(!sameVersion)&&(incoming.gameVersion!==null||candidate.gameVersion!==null))matchType='VERSION_VARIANT';
    else if(sameSubject)matchType='SAME_SUBJECT_REVIEW';
    else {
      score=jaccard(incoming.claim,candidate.claim);
      const sameNumbers=JSON.stringify(numericTokens(incoming.claim))===JSON.stringify(numericTokens(candidate.claim));
      if(score>=similarityThreshold&&sameNumbers)matchType='POTENTIAL_TEXT_MATCH';
    }
    if(matchType){
      matches.push({
        matchType,
        score:Number(score.toFixed(4)),
        sharedDomains:[...sharedDomainSet].sort(),
        claimId:candidate.claimId,
        subject:candidate.subject,
        claim:candidate.claim,
        gameVersion:candidate.gameVersion,
        verificationStatus:candidate.verificationStatus,
        origin:candidate.origin
      });
    }
  }
  const priority={EXACT_DUPLICATE:0,VERSION_VARIANT:1,SAME_SUBJECT_REVIEW:2,POTENTIAL_TEXT_MATCH:3};
  matches.sort((a,b)=>priority[a.matchType]-priority[b.matchType]||b.score-a.score||
    String(a.claimId??'').localeCompare(String(b.claimId??'')));
  const primary=matches[0]??null;
  const status=primary?.matchType??'NEW_CANDIDATE';
  return {
    result:{
      incomingId:incoming.claimId,
      domainCandidates:incoming.domain,
      subject:incoming.subject,
      claim:incoming.claim,
      applicableGameVersion:incoming.gameVersion,
      fingerprintByDomain:Object.fromEntries(incoming.domain.map(domain=>[domain,fingerprint(incoming,domain)])),
      classification:status,
      action:status==='NEW_CANDIDATE'?'STAGE_AS_NEW':
        status==='EXACT_DUPLICATE'?'LINK_PROVENANCE_REVIEW':
        status==='VERSION_VARIANT'?'REVIEW_VERSION_CHANGE':
        status==='SAME_SUBJECT_REVIEW'?'REVIEW_SCOPE_OR_CONFLICT':
        'REVIEW_POSSIBLE_DUPLICATE',
      matches,
      candidateComparisons:comparisons
    },
    comparisons
  };
}

export function matchIncomingKnowledge({
  incomingRecords,
  canonicalRecords=[],
  stagingRecords=[],
  similarityThreshold=0.82
}={}){
  if(!Array.isArray(incomingRecords))throw new TypeError('incomingRecords must be an array');
  if(!Number.isFinite(similarityThreshold)||similarityThreshold<0.5||similarityThreshold>1)
    throw new RangeError('similarityThreshold must be between 0.5 and 1');
  const incoming=incomingRecords.map(record=>toComparable(record,'INCOMING_BATCH'));
  const invalidCount=incoming.filter(record=>!record).length;
  const validIncoming=incoming.filter(Boolean);
  const existing=[
    ...canonicalRecords.map(record=>record?.origin?record:toComparable(record,'CANONICAL')).filter(Boolean),
    ...stagingRecords.map(record=>record?.origin?record:toComparable(record,'STAGING')).filter(Boolean)
  ];
  const index=buildMatchIndex(existing);
  let candidateComparisons=0;
  const results=[];
  for(const record of validIncoming){
    const matched=classifyOne(record,index,{similarityThreshold});
    candidateComparisons+=matched.comparisons;
    results.push(matched.result);
    // Later records in the same batch must also be checked against earlier
    // records; this prevents duplicates hidden inside a single import batch.
    addComparableToIndex(index,record);
  }
  const counts={NEW_CANDIDATE:0,EXACT_DUPLICATE:0,VERSION_VARIANT:0,SAME_SUBJECT_REVIEW:0,POTENTIAL_TEXT_MATCH:0};
  for(const result of results)counts[result.classification]++;
  return {
    format:'SAMANTHA_GKB_PRE_INGESTION_MATCH_REPORT',
    formatVersion:1,
    readOnly:true,
    automaticMerges:0,
    automaticApprovals:0,
    canonicalWrites:0,
    summary:{
      incomingCount:incomingRecords.length,
      comparableCount:validIncoming.length,
      invalidOrUnsupportedCount:invalidCount,
      existingCount:existing.length,
      batchIndexing:true,
      candidateComparisons,
      naiveComparisonCount:validIncoming.length*existing.length+(validIncoming.length*(validIncoming.length-1))/2,
      indexBucketCounts:{exact: index.byExact.size,subject:index.bySubject.size,tokens:index.byToken.size},
      counts
    },
    results
  };
}

function parseArgs(args){
  const options={batch:null,staging:[],domainsRoot:DEFAULT_DOMAINS_ROOT,output:null,similarityThreshold:0.82};
  for(let i=0;i<args.length;i++){
    const key=args[i],value=args[++i];
    if(!value)throw new Error('Missing value for '+key);
    if(key==='--batch')options.batch=value;
    else if(key==='--staging')options.staging.push(value);
    else if(key==='--canonical-root')options.domainsRoot=value;
    else if(key==='--output')options.output=value;
    else if(key==='--similarity-threshold')options.similarityThreshold=Number(value);
    else throw new Error('Unknown argument: '+key);
  }
  if(!options.batch)throw new Error('Usage: node ../adapter/pre-ingestion-duplicate-guard.mjs --batch <json-file> [--staging <json-file-or-dir>] [--canonical-root <dir>] [--output <report.json>]');
  return options;
}
function main(){
  const options=parseArgs(process.argv.slice(2));
  const batch=readJson(options.batch);
  const incomingRecords=Array.isArray(batch)?batch:(Array.isArray(batch.records)?batch.records:null);
  if(!incomingRecords)throw new Error('Batch must be a JSON array or an object with a records array');
  const canonicalRecords=walkCanonical(options.domainsRoot);
  const stagingRecords=[];
  for(const item of options.staging){
    const files=fs.existsSync(item)&&fs.statSync(item).isDirectory()?walkJsonFiles(item):[item];
    for(const file of files){
      try{stagingRecords.push(...collectRecords(readJson(file),'STAGING'));}
      catch(error){throw new Error('Cannot parse staging file '+file+': '+error.message);}
    }
  }
  const report=matchIncomingKnowledge({incomingRecords,canonicalRecords,stagingRecords,similarityThreshold:options.similarityThreshold});
  const output=JSON.stringify({...report,generatedAt:new Date().toISOString()},null,2)+'\n';
  if(options.output)fs.writeFileSync(options.output,output,'utf8');
  console.log(output);
}
const isDirect=process.argv[1]&&import.meta.url===new URL('file://'+path.resolve(process.argv[1])).href;
if(isDirect)main();
