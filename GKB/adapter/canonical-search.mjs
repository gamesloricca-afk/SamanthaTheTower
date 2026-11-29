/**
 * Read-only search over canonical GKB claim files.
 * Staging, review queues, previews, and reports are intentionally excluded.
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {renderSourceComparisons,renderSameSubjectCandidates,renderUnpairedClaims} from './source-comparison-view.mjs';

const HERE=path.dirname(fileURLToPath(import.meta.url));
const ROOT=path.resolve(HERE,'..');
const DEFAULT_DOMAINS_ROOT=path.join(ROOT,'domains');

function walkCanonicalClaims(domainsRoot){
  const files=[];
  if(!fs.existsSync(domainsRoot))return files;
  const domainEntries=fs.readdirSync(domainsRoot,{withFileTypes:true})
    .filter(entry=>entry.isDirectory()&&!entry.isSymbolicLink())
    .sort((a,b)=>a.name.localeCompare(b.name));
  for(const domainEntry of domainEntries){
    const claimsDir=path.join(domainsRoot,domainEntry.name,'claims');
    if(!fs.existsSync(claimsDir))continue;
    const stat=fs.lstatSync(claimsDir);
    if(stat.isSymbolicLink()||!stat.isDirectory())
      throw new Error('Canonical claims path must be a real directory: '+claimsDir);
    const entries=fs.readdirSync(claimsDir,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name));
    for(const entry of entries){
      if(entry.isSymbolicLink())throw new Error('Symbolic links are not allowed in canonical claims: '+path.join(claimsDir,entry.name));
      if(entry.isDirectory())throw new Error('Unexpected nested directory in canonical claims: '+path.join(claimsDir,entry.name));
      if(entry.isFile()&&entry.name.endsWith('.json'))files.push({
        file:path.join(claimsDir,entry.name),
        relativeFile:path.relative(domainsRoot,path.join(claimsDir,entry.name)).split(path.sep).join('/')
      });
    }
  }
  return files;
}
function normalize(value){return String(value??'').toLocaleLowerCase();}
function queryTerms(value){return normalize(value).split(/\s+/).filter(Boolean);}
function matches(record,filters){
  if(filters.domain&&normalize(record.domain)!==normalize(filters.domain))return false;
  if(filters.subject&&!normalize(record.subject).includes(normalize(filters.subject)))return false;
  if(filters.source){
    const sourceText=JSON.stringify(record.provenance??[]);
    if(!normalize(sourceText).includes(normalize(filters.source)))return false;
  }
  if(filters.status&&normalize(record.verificationStatus)!==normalize(filters.status))return false;
  if(filters.classification&&normalize(record.classification)!==normalize(filters.classification))return false;
  if(filters.gameVersion&&normalize(record.applicableGameVersion)!==normalize(filters.gameVersion))return false;
  if(filters.conflictId&&normalize(record.conflict?.conflictId)!==normalize(filters.conflictId))return false;
  if(filters.relationshipType&&!((record.relationships??[]).some(item=>normalize(item.type)===normalize(filters.relationshipType))))return false;
  if(filters.relatedClaimId){
    const related=[...(record.relatedClaims??[]),...(record.conflict?.relatedClaimIds??[]),...(record.relationships??[]).map(item=>item.targetClaimId)];
    if(!related.some(id=>normalize(id)===normalize(filters.relatedClaimId)))return false;
  }
  if(filters.query){
    const searchable=JSON.stringify(record);
    const haystack=normalize(searchable);
    if(!queryTerms(filters.query).every(term=>haystack.includes(term)))return false;
  }
  return true;
}
function projectResult(record,relativeFile){
  return {
    ...record,
    applicableGameVersion:record.applicableGameVersion??null,
    conflict:record.conflict??null,
    relatedClaims:record.relatedClaims??[],
    relationships:record.relationships??[],
    limitations:record.limitations??[],
    file:relativeFile
  };
}
export function searchCanonicalClaims({
  domainsRoot=DEFAULT_DOMAINS_ROOT,
  query='',
  domain='',
  subject='',
  source='',
  status='',
  classification='',
  gameVersion='',
  conflictId='',
  relationshipType='',
  relatedClaimId='',
  limit=100,
  offset=0
}={}){
  for(const [name,value] of Object.entries({query,domain,subject,source,status,classification,gameVersion,conflictId,relationshipType,relatedClaimId})){
    if(typeof value!=='string')throw new TypeError(name+' filter must be a string');
  }
  if(!Number.isInteger(limit)||limit<1||limit>1000)throw new RangeError('limit must be an integer from 1 to 1000');
  if(!Number.isInteger(offset)||offset<0)throw new RangeError('offset must be a non-negative integer');
  const matchesFound=[];
  const allRecords=[];
  const ids=new Set();
  for(const item of walkCanonicalClaims(domainsRoot)){
    let record;
    try{record=JSON.parse(fs.readFileSync(item.file,'utf8'));}
    catch(error){throw new Error('Cannot read canonical claim '+item.relativeFile+': '+error.message);}
    for(const key of ['claimId','domain','subject','claim','classification','verificationStatus','provenance']){
      if(record?.[key]===undefined)throw new Error('Canonical record '+item.relativeFile+' is missing required field '+key);
    }
    if(record.domain!==item.relativeFile.split('/')[0])
      throw new Error('Canonical record domain does not match its directory: '+item.relativeFile);
    if(!item.relativeFile.endsWith('/'+record.claimId+'.json'))
      throw new Error('Canonical filename does not match claimId: '+item.relativeFile);
    if(ids.has(record.claimId))throw new Error('Duplicate canonical claimId found during search: '+record.claimId);
    ids.add(record.claimId);
    const projected=projectResult(record,item.relativeFile);
    allRecords.push(projected);
    if(matches(record,{query,domain,subject,source,status,classification,gameVersion,conflictId,relationshipType,relatedClaimId}))matchesFound.push(projected);
  }
  const sortClaims=(a,b)=>a.domain.localeCompare(b.domain)||a.claimId.localeCompare(b.claimId);
  matchesFound.sort(sortClaims);
  allRecords.sort(sortClaims);
  const results=matchesFound.slice(offset,offset+limit);
  const matchedIds=new Set(results.map(record=>record.claimId));
  const conflictIds=new Set(results.map(record=>record.conflict?.conflictId).filter(Boolean));
  const conflictGroups=[...conflictIds].sort().map(conflictId=>{
    const claims=allRecords.filter(record=>record.conflict?.conflictId===conflictId);
    const referencedIds=new Set(claims.flatMap(record=>record.conflict?.relatedClaimIds??[]));
    const presentIds=new Set(claims.map(record=>record.claimId));
    return {
      conflictId,
      status:claims[0]?.conflict?.status??'UNKNOWN',
      note:claims[0]?.conflict?.note??null,
      matchedClaimIds:claims.filter(record=>matchedIds.has(record.claimId)).map(record=>record.claimId),
      claims:claims.map(record=>({...record,matched:matchedIds.has(record.claimId)})),
      missingRelatedClaimIds:[...referencedIds].filter(id=>!presentIds.has(id)).sort()
    };
  });
  const sourceComparisons=conflictGroups.map(group=>({
    conflictId:group.conflictId,
    status:group.status,
    note:group.note,
    winnerSelected:false,
    reports:group.claims.flatMap(record=>{
      const sources=Array.isArray(record.provenance)&&record.provenance.length?record.provenance:[null];
      return sources.map((source,sourceIndex)=>({
        claimId:record.claimId,
        subject:record.subject,
        claim:record.claim,
        classification:record.classification,
        verificationStatus:record.verificationStatus,
        applicableGameVersion:record.applicableGameVersion??null,
        sourceIndex,
        sourceType:source?.sourceType??'UNKNOWN',
        sourceName:source?.sourceName??'Unknown source',
        sourceReference:source?.sourceReference??null,
        sourceVersion:source?.sourceVersion??null,
        sdkPackage:source?.sdkPackage??null,
        sdkVersion:source?.sdkVersion??null,
        publicationDate:source?.publicationDate??null,
        retrievedAt:source?.retrievedAt??null,
        evidence:source?.evidence??null,
        sourceLimitations:source?.limitations??[],
        claimLimitations:record.limitations??[],
        sourceRecord:record.sourceRecord??null,
        matched:matchedIds.has(record.claimId)
      }));
    })
  }));
  const subjectBuckets=new Map();
  for(const record of allRecords){
    const subjectKey=normalize(record.subject).trim().replace(/\s+/g,' ');
    if(!subjectKey)continue;
    const key=record.domain+'::'+subjectKey;
    if(!subjectBuckets.has(key))subjectBuckets.set(key,[]);
    subjectBuckets.get(key).push(record);
  }
  const sameSubjectGroups=[...subjectBuckets.entries()]
    .filter(([,claims])=>claims.length>1&&claims.some(record=>matchedIds.has(record.claimId)))
    .map(([key,claims])=>{
      const declaredConflictIds=[...new Set(claims.map(record=>record.conflict?.conflictId).filter(Boolean))].sort();
      const allShareOneDeclaredConflict=declaredConflictIds.length===1&&
        claims.every(record=>record.conflict?.conflictId===declaredConflictIds[0]);
      return {key,domain:claims[0].domain,subject:claims[0].subject,
        candidateType:'SAME_SUBJECT_UNLINKED',
        declaredConflictIds,
        claims:claims.map(record=>({...record,matched:matchedIds.has(record.claimId)}))};
    })
    .filter(group=>group.claims.length>1&&
      !(group.declaredConflictIds.length===1&&group.claims.every(record=>record.conflict?.conflictId===group.declaredConflictIds[0])))
    .sort((a,b)=>a.domain.localeCompare(b.domain)||a.subject.localeCompare(b.subject));
  const sameSubjectClaimIds=new Set(sameSubjectGroups.flatMap(group=>group.claims.map(record=>record.claimId)));
  const unpairedClaims=results.filter(record=>
    !record.conflict?.conflictId&&!sameSubjectClaimIds.has(record.claimId)&&
    (subjectBuckets.get(record.domain+'::'+normalize(record.subject).trim().replace(/\\s+/g,' '))??[]).length===1
  ).map(record=>({...record,comparisonStatus:'NO_SAME_SUBJECT_MATCH'}));

  return {
    format:'SAMANTHA_GKB_CANONICAL_SEARCH_RESULTS',
    formatVersion:1,
    filters:{query,domain,subject,source,status,classification,gameVersion,conflictId,relationshipType,relatedClaimId},
    totalMatches:matchesFound.length,
    returnedCount:results.length,
    offset,
    limit,
    hasMore:offset+results.length<matchesFound.length,
    nextOffset:offset+results.length<matchesFound.length?offset+results.length:null,
    truncated:offset+results.length<matchesFound.length,
    results,
    conflictGroups,
    sourceComparisons,
    sameSubjectGroups,
    unpairedClaims
  };
}
function parseArgs(args){
  const filters={};
  let json=false;
  for(let index=0;index<args.length;index++){
    const arg=args[index];
    if(arg==='--json'){json=true;continue;}
    const map={'--query':'query','--domain':'domain','--subject':'subject','--source':'source','--status':'status','--classification':'classification','--game-version':'gameVersion','--conflict':'conflictId','--relationship':'relationshipType','--related-claim':'relatedClaimId','--limit':'limit','--offset':'offset'};
    const key=map[arg];
    if(!key)throw new Error('Unknown argument: '+arg);
    const value=args[++index];
    if(value===undefined||value.startsWith('--'))throw new Error('Missing value for '+arg);
    filters[key]=(key==='limit'||key==='offset')?Number(value):value;
  }
  return {filters,json};
}
function usage(){
  console.log([
    'Samantha GKB canonical search (read-only)',
    'Usage: node ../adapter/canonical-search.mjs [filters] [--json]',
    '  --query <text>    Search claim text and source/evidence metadata',
    '  --domain <id>     Exact canonical domain ID',
    '  --subject <text>  Subject contains text',
    '  --source <text>   Source name/reference/version contains text',
    '  --status <status> Exact verification status',
    '  --classification <type> Exact OBJECTIVE or SENTIMENT',
    '  --game-version <version> Exact applicable game version',
    '  --conflict <id>   Exact conflict ID',
    '  --relationship <type> Exact relationship type',
    '  --related-claim <id> Exact related/target claim ID',
    '  --limit <number>  Page size (1-1000; default 100)',
    '  --offset <number> Zero-based result offset (default 0)',
    '  --json            Emit the complete result object as JSON'
  ].join('\n'));
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{
    const {filters,json}=parseArgs(process.argv.slice(2));
    const result=searchCanonicalClaims(filters);
    if(json)console.log(JSON.stringify(result,null,2));
    else if(result.results.length===0)console.log('No canonical claims matched the supplied filters.');
    else{
      console.log('Canonical claims: '+result.returnedCount+'/'+result.totalMatches+' (offset '+result.offset+', limit '+result.limit+')'+(result.hasMore?' — more results available':''));
      const printRecord=(record,contextOnly=false)=>{
        console.log('\n['+record.claimId+'] '+record.domain+' — '+record.verificationStatus+(contextOnly?' (conflict context)':''));
        console.log('Subject: '+record.subject);
        console.log('Claim: '+record.claim);
        console.log('Classification: '+record.classification);
        console.log('Game version: '+(record.applicableGameVersion??'Not specified'));
        for(const source of record.provenance){
          console.log('Source: '+source.sourceName+' ('+source.sourceType+')');
          if(source.sourceReference)console.log('Reference: '+source.sourceReference);
          if(source.sourceVersion)console.log('Source version: '+source.sourceVersion);
          if(source.sdkPackage)console.log('SDK package: '+source.sdkPackage);
          if(source.sdkVersion)console.log('SDK version: '+source.sdkVersion);
          if(source.publicationDate)console.log('Published: '+source.publicationDate);
          if(source.retrievedAt)console.log('Retrieved: '+source.retrievedAt);
          if(source.evidence)console.log('Evidence: '+source.evidence);
          for(const limitation of source.limitations??[])console.log('Source limitation: '+limitation);
        }
        if(record.conflict?.relatedClaimIds?.length)console.log('Related claims: '+record.conflict.relatedClaimIds.join(', '));
        if(record.relatedClaims.length&&!record.conflict)console.log('Related claims: '+record.relatedClaims.join(', '));
        for(const limitation of record.limitations)console.log('Limitation: '+limitation);
        console.log('File: '+record.file);
      };
      const groupedIds=new Set();
      for(const group of result.conflictGroups){
        for(const record of group.claims)groupedIds.add(record.claimId);
      }
      const comparisonText=renderSourceComparisons(result.sourceComparisons);
      if(comparisonText)console.log(comparisonText);
      const subjectCandidateText=renderSameSubjectCandidates(result.sameSubjectGroups);
      if(subjectCandidateText)console.log(subjectCandidateText);
      const unpairedText=renderUnpairedClaims(result.unpairedClaims);
      if(unpairedText)console.log(unpairedText);
      for(const group of result.conflictGroups){
        if(group.missingRelatedClaimIds.length)
          console.log('Referenced claims not found in canonical storage: '+group.missingRelatedClaimIds.join(', '));
      }
      for(const record of result.results)if(!groupedIds.has(record.claimId))printRecord(record);
      if(result.hasMore)console.log('\nNext page: repeat the search with --offset '+result.nextOffset+'.');
    }
  }catch(error){
    console.error(error.message);
    usage();
    process.exitCode=1;
  }
}
