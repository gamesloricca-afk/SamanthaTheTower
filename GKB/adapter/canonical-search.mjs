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
  limit=100
}={}){
  for(const [name,value] of Object.entries({query,domain,subject,source,status})){
    if(typeof value!=='string')throw new TypeError(name+' filter must be a string');
  }
  if(!Number.isInteger(limit)||limit<1||limit>1000)throw new RangeError('limit must be an integer from 1 to 1000');
  const matchesFound=[];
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
    if(matches(record,{query,domain,subject,source,status}))
      matchesFound.push(projectResult(record,item.relativeFile));
  }
  matchesFound.sort((a,b)=>a.domain.localeCompare(b.domain)||a.claimId.localeCompare(b.claimId));
  return {
    format:'SAMANTHA_GKB_CANONICAL_SEARCH_RESULTS',
    formatVersion:1,
    filters:{query,domain,subject,source,status},
    totalMatches:matchesFound.length,
    returnedCount:Math.min(matchesFound.length,limit),
    truncated:matchesFound.length>limit,
    results:matchesFound.slice(0,limit)
  };
}
function parseArgs(args){
  const filters={};
  let json=false;
  for(let index=0;index<args.length;index++){
    const arg=args[index];
    if(arg==='--json'){json=true;continue;}
    const map={'--query':'query','--domain':'domain','--subject':'subject','--source':'source','--status':'status','--limit':'limit'};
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
      for(const record of result.results){
        console.log('\n['+record.claimId+'] '+record.domain+' — '+record.verificationStatus);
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
        if(record.conflict){
          console.log('Conflict: '+record.conflict.conflictId+' ['+record.conflict.status+']');
          if(record.conflict.note)console.log('Conflict note: '+record.conflict.note);
          console.log('Related claims: '+record.conflict.relatedClaimIds.join(', '));
        }
        if(record.relatedClaims.length&&!record.conflict)console.log('Related claims: '+record.relatedClaims.join(', '));
        for(const limitation of record.limitations)console.log('Limitation: '+limitation);
        console.log('File: '+record.file);
      }
      if(result.truncated)console.log('\nUse --limit to display more results.');
    }
  }catch(error){
    console.error(error.message);
    usage();
    process.exitCode=1;
  }
}
