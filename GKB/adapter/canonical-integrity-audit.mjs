/**
 * Read-only structural integrity audit for canonical GKB claim files.
 * It reports issues; it never edits claims, chooses sources, or resolves conflicts.
 */
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';

const HERE=path.dirname(fileURLToPath(import.meta.url));
const ROOT=path.resolve(HERE,'..');
const require=createRequire(path.join(ROOT,'runtime/package.json'));
const Ajv2020=require('ajv/dist/2020.js').default;

const CHECKS=[
  'JSON_READABILITY',
  'CLAIM_SCHEMA',
  'CLAIM_ID_UNIQUENESS',
  'CLAIM_SUBJECT_DUPLICATES',
  'DOMAIN_AND_STORAGE_MAPPING',
  'PROVENANCE_COMPLETENESS',
  'DATE_AND_VERSION_CONTEXT',
  'REFERENCE_SELF_AND_DUPLICATE',
  'REFERENCE_RESOLUTION',
  'CONFLICT_GROUP_CONSISTENCY',
  'CANONICAL_STORAGE_LAYOUT'
];

function normalizeSubject(value){
  if(typeof value!=='string')return '';
  return value.normalize('NFKC').trim().replace(/\\s+/gu,' ').toLocaleLowerCase('en-US');
}
function validDate(value){
  if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
  const date=new Date(value+'T00:00:00.000Z');
  return !Number.isNaN(date.getTime())&&date.toISOString().slice(0,10)===value;
}
function walkClaims(domainsRoot){
  const files=[];
  if(!fs.existsSync(domainsRoot))return files;
  for(const domainEntry of fs.readdirSync(domainsRoot,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))){
    if(domainEntry.isSymbolicLink()){
      files.push({domainDirectory:domainEntry.name,file:path.join(domainsRoot,domainEntry.name),layoutError:'domain directory is a symbolic link'});
      continue;
    }
    if(!domainEntry.isDirectory())continue;
    const claimsDir=path.join(domainsRoot,domainEntry.name,'claims');
    if(!fs.existsSync(claimsDir))continue;
    const stat=fs.lstatSync(claimsDir);
    if(stat.isSymbolicLink()||!stat.isDirectory()){
      files.push({domainDirectory:domainEntry.name,file:claimsDir,layoutError:'claims path is not a regular directory'});
      continue;
    }
    for(const entry of fs.readdirSync(claimsDir,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))){
      const file=path.join(claimsDir,entry.name);
      if(entry.isSymbolicLink())files.push({domainDirectory:domainEntry.name,file,layoutError:'symbolic link is not allowed'});
      else if(entry.isDirectory())files.push({domainDirectory:domainEntry.name,file,layoutError:'nested directory is not allowed'});
      else if(entry.isFile()&&entry.name.endsWith('.json'))files.push({domainDirectory:domainEntry.name,file});
      else if(entry.isFile())files.push({domainDirectory:domainEntry.name,file,layoutError:'non-JSON file in canonical claims directory'});
    }
  }
  return files;
}
function dateFields(record){
  const output=[];
  if(record.lastReviewedAt!==undefined&&record.lastReviewedAt!==null)output.push({path:'lastReviewedAt',value:record.lastReviewedAt});
  for(let i=0;i<(record.provenance??[]).length;i++){
    const source=record.provenance[i]??{};
    for(const key of ['publicationDate','retrievedAt']){
      if(source[key]!==undefined&&source[key]!==null)output.push({path:'provenance['+i+'].'+key,value:source[key]});
    }
  }
  return output;
}
function references(record){
  const groups=[
    ['relatedClaims',record.relatedClaims??[]],
    ['supersedesClaimIds',record.supersedesClaimIds??[]],
    ['conflict.relatedClaimIds',record.conflict?.relatedClaimIds??[]],
    ['relationships.targetClaimId',(record.relationships??[]).map(item=>item?.targetClaimId).filter(value=>value!==undefined)]
  ];
  return groups;
}
export function auditCanonicalIntegrity({
  domainsRoot=path.join(ROOT,'domains'),
  registryPath=path.join(ROOT,'domains','canonical-domain-registry.json'),
  schemaPath=path.join(ROOT,'schema','claim.schema.json')
}={}){
  const findings=[];
  const counts=Object.fromEntries(CHECKS.map(code=>[code,{issues:0,errors:0,warnings:0,info:0}]));
  const add=(code,severity,message,context={})=>{
    findings.push({code,severity,message,...context});
    const count=counts[code];count.issues++;
    if(severity==='ERROR')count.errors++;
    else if(severity==='WARNING')count.warnings++;
    else count.info++;
  };
  const registry=JSON.parse(fs.readFileSync(registryPath,'utf8'));
  const schema=JSON.parse(fs.readFileSync(schemaPath,'utf8'));
  const ajv=new Ajv2020({allErrors:true,strict:true,validateFormats:true});
  ajv.addFormat('date',{type:'string',validate:validDate});
  const validate=ajv.compile(schema);
  const domainIds=new Set((registry.domains??[]).map(item=>item.domainId));
  const discovered=walkClaims(domainsRoot);
  const records=[];
  const idFiles=new Map();

  for(const item of discovered){
    const relativeFile=path.relative(domainsRoot,item.file).split(path.sep).join('/');
    if(item.layoutError){
      add('CANONICAL_STORAGE_LAYOUT','ERROR',item.layoutError,{file:relativeFile});
      continue;
    }
    let record;
    try{record=JSON.parse(fs.readFileSync(item.file,'utf8'));}
    catch(error){
      add('JSON_READABILITY','ERROR','Canonical claim file is not valid JSON: '+error.message,{file:relativeFile});
      continue;
    }
    records.push({record,file:relativeFile,domainDirectory:item.domainDirectory});
    if(!validate(record)){
      add('CLAIM_SCHEMA','ERROR','Claim does not satisfy canonical claim schema.',{
        file:relativeFile,claimId:record?.claimId??null,details:(validate.errors??[]).map(error=>({path:error.instancePath,keyword:error.keyword,message:error.message}))
      });
    }
    if(typeof record?.claimId==='string'&&record.claimId.length){
      const existing=idFiles.get(record.claimId)??[];
      existing.push(relativeFile);idFiles.set(record.claimId,existing);
      if(record.claimId+'.json'!==path.posix.basename(relativeFile)){
        add('DOMAIN_AND_STORAGE_MAPPING','ERROR','Filename does not match claimId.',{file:relativeFile,claimId:record.claimId});
      }
    }
    if(!domainIds.has(record?.domain)){
      add('DOMAIN_AND_STORAGE_MAPPING','ERROR','Claim domain is not present in canonical domain registry.',{file:relativeFile,claimId:record?.claimId??null,domain:record?.domain??null});
    }
    if(record?.domain!==item.domainDirectory){
      add('DOMAIN_AND_STORAGE_MAPPING','ERROR','Claim domain does not match its storage directory.',{file:relativeFile,claimId:record?.claimId??null,domain:record?.domain??null,domainDirectory:item.domainDirectory});
    }
    const sources=Array.isArray(record?.provenance)?record.provenance:[];
    if(sources.length===0){
      add('PROVENANCE_COMPLETENESS','ERROR','Claim has no provenance record.',{file:relativeFile,claimId:record?.claimId??null});
    }
    for(let index=0;index<sources.length;index++){
      const source=sources[index]??{};
      for(const key of ['sourceType','sourceName']){
        if(source[key]===undefined||source[key]===null||source[key]===''){
          add('PROVENANCE_COMPLETENESS','ERROR','Required provenance field is missing: '+key,{file:relativeFile,claimId:record?.claimId??null,sourceIndex:index});
        }
      }
      for(const key of ['sourceReference','sourceVersion','publicationDate','retrievedAt','evidence']){
        if(source[key]===undefined||source[key]===null||source[key]===''){
          add('PROVENANCE_COMPLETENESS','WARNING','Optional provenance detail is not supplied: '+key,{file:relativeFile,claimId:record?.claimId??null,sourceIndex:index});
        }
      }
    }
    for(const itemDate of dateFields(record)){
      if(!validDate(itemDate.value)){
        add('DATE_AND_VERSION_CONTEXT','ERROR','Date field is not a real YYYY-MM-DD date: '+itemDate.path,{file:relativeFile,claimId:record?.claimId??null,value:itemDate.value});
      }
    }
    for(let index=0;index<sources.length;index++){
      const source=sources[index]??{};
      if(validDate(source.publicationDate)&&validDate(source.retrievedAt)&&source.publicationDate>source.retrievedAt){
        add('DATE_AND_VERSION_CONTEXT','WARNING','Source publication date is later than retrieval date; check source metadata.',{file:relativeFile,claimId:record?.claimId??null,sourceIndex:index,publicationDate:source.publicationDate,retrievedAt:source.retrievedAt});
      }
      if(source.sdkVersion&&!source.sdkPackage){
        add('DATE_AND_VERSION_CONTEXT','WARNING','SDK version is present without an SDK package identifier.',{file:relativeFile,claimId:record?.claimId??null,sourceIndex:index});
      }
    }
    if(record?.applicableGameVersion===undefined||record?.applicableGameVersion===null||record?.applicableGameVersion===''){
      add('DATE_AND_VERSION_CONTEXT','INFO','Applicable game version is not recorded; unknown version is preserved as a knowledge gap.',{file:relativeFile,claimId:record?.claimId??null});
    }
    const recordReferences=references(record);
    for(const [kind,values] of recordReferences){
      const seen=new Set();
      for(const target of values){
        if(typeof target!=='string'||!target)continue;
        if(target===record.claimId){
          add('REFERENCE_SELF_AND_DUPLICATE','ERROR','Claim contains a self-reference: '+kind,{file:relativeFile,claimId:record.claimId,referenceType:kind});
        }
        if(seen.has(target)){
          add('REFERENCE_SELF_AND_DUPLICATE','WARNING','Duplicate reference within '+kind+'.',{file:relativeFile,claimId:record.claimId,targetClaimId:target,referenceType:kind});
        }
        seen.add(target);
      }
    }
    if(!Array.isArray(record?.relationships)&&record?.relationships!==undefined){
      add('REFERENCE_SELF_AND_DUPLICATE','ERROR','relationships must be an array.',{file:relativeFile,claimId:record?.claimId??null});
    }
  }
  for(const [claimId,files] of idFiles){
    if(files.length>1)add('CLAIM_ID_UNIQUENESS','ERROR','Duplicate claimId appears in multiple canonical files.',{claimId,files});
  }
  const subjectGroups=new Map();
  for(const item of records){
    const subject=item.record?.subject;
    const normalizedSubject=normalizeSubject(subject);
    if(!normalizedSubject)continue;
    const group=subjectGroups.get(normalizedSubject)??[];
    group.push(item);
    subjectGroups.set(normalizedSubject,group);
  }
  for(const group of subjectGroups.values()){
    if(group.length<2)continue;
    add(
      'CLAIM_SUBJECT_DUPLICATES',
      'WARNING',
      'Multiple canonical claims share the same normalized subject; review whether they are distinct sourced claims, duplicates, or conflicts. No records were changed.',
      {
        subject:group[0].record.subject,
        normalizedSubject:normalizeSubject(group[0].record.subject),
        claimIds:group.map(item=>item.record.claimId??null),
        files:group.map(item=>item.file)
      }
    );
  }
  const byId=new Map();
  for(const item of records)if(typeof item.record?.claimId==='string'&&!byId.has(item.record.claimId))byId.set(item.record.claimId,item);
  for(const item of records){
    const record=item.record;
    for(const [kind,values] of references(record)){
      for(const target of values){
        if(typeof target==='string'&&target&&!byId.has(target)){
          add('REFERENCE_RESOLUTION','WARNING','Referenced claim ID is not present in canonical storage.',{file:item.file,claimId:record.claimId??null,targetClaimId:target,referenceType:kind});
        }
      }
    }
  }
  const conflictGroups=new Map();
  for(const item of records){
    const conflict=item.record?.conflict;
    if(!conflict?.conflictId)continue;
    const group=conflictGroups.get(conflict.conflictId)??[];
    group.push(item);conflictGroups.set(conflict.conflictId,group);
  }
  for(const [conflictId,group] of conflictGroups){
    const statuses=new Set(group.map(item=>item.record.conflict?.status??'UNKNOWN'));
    const notes=new Set(group.map(item=>item.record.conflict?.note??null));
    if(statuses.size>1)add('CONFLICT_GROUP_CONSISTENCY','WARNING','Claims sharing a conflict ID report different conflict statuses; preserve and review the differing records.',{conflictId,claimIds:group.map(item=>item.record.claimId),statuses:[...statuses]});
    if(notes.size>1)add('CONFLICT_GROUP_CONSISTENCY','INFO','Claims sharing a conflict ID contain different notes.',{conflictId,claimIds:group.map(item=>item.record.claimId)});
    const memberIds=new Set(group.map(item=>item.record.claimId));
    for(const item of group){
      for(const target of item.record.conflict?.relatedClaimIds??[]){
        const targetItem=byId.get(target);
        if(targetItem&&targetItem.record.conflict?.conflictId!==conflictId){
          add('CONFLICT_GROUP_CONSISTENCY','WARNING','Conflict-linked claim belongs to a different conflict group.',{conflictId,claimId:item.record.claimId,targetClaimId:target,targetConflictId:targetItem.record.conflict?.conflictId??null});
        }
        if(targetItem&&!memberIds.has(target)){
          add('CONFLICT_GROUP_CONSISTENCY','WARNING','Conflict reference points outside the claims carrying this conflict ID.',{conflictId,claimId:item.record.claimId,targetClaimId:target});
        }
      }
    }
  }
  const checkResults=CHECKS.map(code=>({code,...counts[code]}));
  const errors=findings.filter(item=>item.severity==='ERROR').length;
  const warnings=findings.filter(item=>item.severity==='WARNING').length;
  const infos=findings.filter(item=>item.severity==='INFO').length;
  return {
    format:'SAMANTHA_GKB_CANONICAL_INTEGRITY_AUDIT',
    formatVersion:1,
    readOnly:true,
    sourceCount:records.length,
    checks:checkResults,
    summary:{totalFindings:findings.length,errors,warnings,info:infos},
    status:errors?'FAILED':warnings?'PASSED_WITH_WARNINGS':'PASSED',
    findings
  };
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{
    const report=auditCanonicalIntegrity();
    console.log(JSON.stringify(report,null,2));
    if(report.status==='FAILED')process.exitCode=1;
  }catch(error){
    console.error(error.message);
    process.exitCode=1;
  }
}
