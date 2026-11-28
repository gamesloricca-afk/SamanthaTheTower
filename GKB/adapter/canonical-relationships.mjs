/**
 * Read-only traversal of explicitly recorded canonical claim relationships.
 * Traversal follows stored directed edges only; it never infers reciprocal edges.
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const HERE=path.dirname(fileURLToPath(import.meta.url));
const ROOT=path.resolve(HERE,'..');
const DEFAULT_DOMAINS_ROOT=path.join(ROOT,'domains');
export const RELATIONSHIP_TYPES=['GATES','SCALES','CAPS','INDEPENDENT_OF','SEPARATE_PURCHASE_FROM','DERIVED_FROM','MEMBER_OF','APPLIED_BEFORE'];

function loadCanonicalClaims(domainsRoot){
  const records=new Map();
  if(!fs.existsSync(domainsRoot))return records;
  for(const domainEntry of fs.readdirSync(domainsRoot,{withFileTypes:true}).filter(x=>x.isDirectory()&&!x.isSymbolicLink()).sort((a,b)=>a.name.localeCompare(b.name))){
    const claimsDir=path.join(domainsRoot,domainEntry.name,'claims');
    if(!fs.existsSync(claimsDir))continue;
    const stat=fs.lstatSync(claimsDir);
    if(stat.isSymbolicLink()||!stat.isDirectory())throw new Error('Canonical claims path must be a real directory: '+claimsDir);
    for(const entry of fs.readdirSync(claimsDir,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))){
      const file=path.join(claimsDir,entry.name);
      if(entry.isSymbolicLink())throw new Error('Symbolic links are not allowed in canonical claims: '+file);
      if(entry.isDirectory())throw new Error('Unexpected nested directory in canonical claims: '+file);
      if(!entry.isFile()||!entry.name.endsWith('.json'))continue;
      let record;
      try{record=JSON.parse(fs.readFileSync(file,'utf8'));}catch(error){throw new Error('Cannot parse '+file+': '+error.message);}
      for(const key of ['claimId','domain','subject','claim','classification','verificationStatus','provenance'])if(record?.[key]===undefined)throw new Error(file+' is missing required field '+key);
      if(record.domain!==domainEntry.name)throw new Error('Domain does not match directory: '+file);
      if(entry.name!==record.claimId+'.json')throw new Error('Filename does not match claimId: '+file);
      if(records.has(record.claimId))throw new Error('Duplicate canonical claimId: '+record.claimId);
      records.set(record.claimId,{...record,_file:path.relative(domainsRoot,file).split(path.sep).join('/')});
    }
  }
  return records;
}
export function traverseCanonicalRelationships({domainsRoot=DEFAULT_DOMAINS_ROOT,claimId,type='',status='',maxDepth=1}={}){
  if(typeof claimId!=='string'||!claimId.trim())throw new TypeError('claimId is required');
  if(typeof type!=='string'||(type&&!RELATIONSHIP_TYPES.includes(type)))throw new TypeError('Unsupported relationship type: '+type);
  if(typeof status!=='string')throw new TypeError('status must be a string');
  if(!Number.isInteger(maxDepth)||maxDepth<1||maxDepth>10)throw new RangeError('maxDepth must be an integer from 1 to 10');
  const records=loadCanonicalClaims(domainsRoot);
  const start=records.get(claimId);
  if(!start)throw new Error('Canonical claim not found: '+claimId);
  const queue=[{id:claimId,depth:0,path:[]}],visited=new Set([claimId]),nodes=[],edges=[],missingTargets=[],unsupported=[];
  while(queue.length){
    const current=queue.shift(),record=records.get(current.id);
    nodes.push({claimId:record.claimId,domain:record.domain,subject:record.subject,claim:record.claim,classification:record.classification,verificationStatus:record.verificationStatus,applicableGameVersion:record.applicableGameVersion??null,provenance:record.provenance,file:record._file,depth:current.depth,path:current.path});
    if(current.depth>=maxDepth)continue;
    for(const relation of record.relationships??[]){
      const relationType=relation?.type,target=relation?.targetClaimId;
      if(!RELATIONSHIP_TYPES.includes(relationType)){unsupported.push({sourceClaimId:record.claimId,relationship:relation});continue;}
      if(type&&relationType!==type)continue;
      const relationStatus=relation.verificationStatus??'UNSPECIFIED';
      if(status&&relationStatus!==status)continue;
      const edge={sourceClaimId:record.claimId,targetClaimId:target,type:relationType,verificationStatus:relationStatus};
      edges.push(edge);
      if(!records.has(target)){missingTargets.push(edge);continue;}
      if(!visited.has(target)){
        visited.add(target);
        queue.push({id:target,depth:current.depth+1,path:[...current.path,edge]});
      }
    }
  }
  return {format:'SAMANTHA_GKB_CANONICAL_RELATIONSHIP_TRAVERSAL',formatVersion:1,rootClaimId:claimId,filters:{type,status,maxDepth},counts:{nodes:nodes.length,edges:edges.length,missingTargets:missingTargets.length,unsupportedRelationships:unsupported.length},nodes,edges,missingTargets,unsupportedRelationships:unsupported,note:'Only explicitly stored directed relationships are traversed. No reverse edge, relationship, mechanic, or truth status is inferred. Missing targets and unsupported relationship declarations remain visible.'};
}
function parseArgs(args){
  const options={};let json=false;
  const map={'--claim':'claimId','--type':'type','--status':'status','--depth':'maxDepth'};
  for(let i=0;i<args.length;i++){
    if(args[i]==='--json'){json=true;continue;}
    const key=map[args[i]];
    if(!key)throw new Error('Unknown argument: '+args[i]);
    const value=args[++i];
    if(value===undefined||value.startsWith('--'))throw new Error('Missing value for '+args[i-1]);
    options[key]=key==='maxDepth'?Number(value):value;
  }
  return {options,json};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{
    const {options,json}=parseArgs(process.argv.slice(2));
    const report=traverseCanonicalRelationships(options);
    if(json)console.log(JSON.stringify(report,null,2));
    else{
      console.log('Relationship traversal from '+report.rootClaimId+' — '+report.counts.nodes+' nodes, '+report.counts.edges+' directed edges');
      for(const node of report.nodes)console.log('\n['+node.claimId+'] depth='+node.depth+' '+node.domain+' — '+node.verificationStatus+'\n'+node.subject+'\n'+node.claim);
      for(const edge of report.edges)console.log('  '+edge.sourceClaimId+' --'+edge.type+' ['+edge.verificationStatus+']--> '+edge.targetClaimId);
      for(const edge of report.missingTargets)console.log('  MISSING TARGET: '+edge.sourceClaimId+' --'+edge.type+'--> '+edge.targetClaimId);
      for(const item of report.unsupportedRelationships)console.log('  UNSUPPORTED RELATIONSHIP: '+item.sourceClaimId+' '+JSON.stringify(item.relationship));
      console.log('\n'+report.note);
    }
  }catch(error){console.error(error.message);process.exitCode=1;}
}
