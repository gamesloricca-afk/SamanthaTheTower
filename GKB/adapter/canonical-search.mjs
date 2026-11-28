/**
 * Read-only search over canonical GKB claim files.
 * Staging, review queues, previews, and reports are intentionally excluded.
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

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
function matches(record,filters){
  if(filters.domain&&normalize(record.domain)!==normalize(filters.domain))return false;
  if(filters.subject&&!normalize(record.subject).includes(normalize(filters.subject)))return false;
  if(filters.source){
    const sourceText=(record.provenance??[]).map(source=>[
      source.sourceName,source.sourceReference,source.sourceVersion,source.sdkPackage,source.sdkVersion
    ].join(' ')).join(' ');
    if(!normalize(sourceText).includes(normalize(filters.source)))return false;
  }
  if(filters.status&&normalize(record.verificationStatus)!==normalize(filters.status))return false;
  if(filters.gameVersion&&normalize(record.applicableGameVersion)!==normalize(filters.gameVersion))return false;
  if(filters.query){
    const provenance=(record.provenance??[]).map(source=>[
      source.sourceName,source.sourceReference,source.sourceVersion,source.sdkPackage,
      source.sdkVersion,source.evidence,(source.limitations??[]).join(' ')
    ].join(' ')).join(' ');
    const searchable=[
      record.claimId,record.domain,record.subject,record.claim,record.classification,
      record.verificationStatus,record.applicableGameVersion,provenance,
      (record.limitations??[]).join(' '),record.conflict?.conflictId,record.conflict?.note
    ].join(' ');
    if(!normalize(searchable).includes(normalize(filters.query)))return false;
  }
  return true;
}
function projectResult(record,relativeFile){
  return {
    claimId:record.claimId,
    domain:record.domain,
    subject:record.subject,
    claim:record.claim,
    classification:record.classification,
    verificationStatus:record.verificationStatus,
    applicableGameVersion:record.applicableGameVersion??null,
    provenance:record.provenance,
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
  gameVersion='',
  limit=100
}={}){
  for(const [name,value] of Object.entries({query,domain,subject,source,status,gameVersion})){
    if(typeof value!=='string')throw new TypeError(name+' filter must be a string');
  }
  if(!Number.isInteger(limit)||limit<1||limit>1000)throw new RangeError('limit must be an integer from 1 to 1000');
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
    if(matches(record,{query,domain,subject,source,status,gameVersion}))matchesFound.push(projected);
  }
  const sortClaims=(a,b)=>a.domain.localeCompare(b.domain)||a.claimId.localeCompare(b.claimId);
  matchesFound.sort(sortClaims);
  allRecords.sort(sortClaims);
  const results=matchesFound.slice(0,limit);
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
  return {
    format:'SAMANTHA_GKB_CANONICAL_SEARCH_RESULTS',
    formatVersion:1,
    filters:{query,domain,subject,source,status,gameVersion},
    totalMatches:matchesFound.length,
    returnedCount:results.length,
    truncated:matchesFound.length>limit,
    results,
    conflictGroups
  };
}
function parseArgs(args){
  const filters={};
  let json=false;
  for(let index=0;index<args.length;index++){
    const arg=args[index];
    if(arg==='--json'){json=true;continue;}
    const map={'--query':'query','--domain':'domain','--subject':'subject','--source':'source','--status':'status','--game-version':'gameVersion','--limit':'limit'};
    const key=map[arg];
    if(!key)throw new Error('Unknown argument: '+arg);
    const value=args[++index];
    if(value===undefined||value.startsWith('--'))throw new Error('Missing value for '+arg);
    filters[key]=key==='limit'?Number(value):value;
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
    '  --game-version <version> Exact applicable game version',
    '  --limit <number>  Maximum results (1-1000; default 100)',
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
      console.log('Canonical claims: '+result.returnedCount+'/'+result.totalMatches+(result.truncated?' (limited)':''));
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
        console.log('\n=== SOURCE CONFLICT: '+group.conflictId+' ['+group.status+'] ===');
        if(group.note)console.log(group.note);
        console.log('Each source report is shown separately; no source is selected as correct.');
        for(const record of group.claims){
          groupedIds.add(record.claimId);
          printRecord(record,!record.matched);
        }
        if(group.missingRelatedClaimIds.length)
          console.log('Referenced claims not found in canonical storage: '+group.missingRelatedClaimIds.join(', '));
      }
      for(const record of result.results)if(!groupedIds.has(record.claimId))printRecord(record);
      if(result.truncated)console.log('\nUse --limit to display more results.');
    }
  }catch(error){
    console.error(error.message);
    usage();
    process.exitCode=1;
  }
}
