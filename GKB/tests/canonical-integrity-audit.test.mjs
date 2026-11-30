import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {auditCanonicalIntegrity} from '../adapter/canonical-integrity-audit.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const temporary=fs.mkdtempSync(path.join(os.tmpdir(),'samantha-gkb-integrity-'));
const domainsRoot=path.join(temporary,'domains');
const registryPath=path.join(domainsRoot,'canonical-domain-registry.json');
const schemaPath=path.join(temporary,'claim.schema.json');
fs.mkdirSync(domainsRoot,{recursive:true});
fs.copyFileSync(path.join(root,'schema/claim.schema.json'),schemaPath);
fs.copyFileSync(path.join(root,'domains/canonical-domain-registry.json'),registryPath);
function write(domain,fileName,record){
  const directory=path.join(domainsRoot,domain,'claims');
  fs.mkdirSync(directory,{recursive:true});
  fs.writeFileSync(path.join(directory,fileName),JSON.stringify(record,null,2));
}
const source={
  sourceType:'COMMUNITY',sourceName:'Example community source',
  sourceReference:null,sourceVersion:'page snapshot',
  sdkVersion:'0.14.1',publicationDate:'2026-12-01',retrievedAt:'2026-11-29',
  evidence:null,limitations:[]
};
const base={
  domain:'enemies',subject:'Example subject',claim:'A source reports an example statement.',
  classification:'OBJECTIVE',verificationStatus:'CONFLICTING',
  applicableGameVersion:null,lastReviewedAt:'2026-11-29',provenance:[source]
};
write('enemies','AUDIT-A.json',{
  ...base,claimId:'AUDIT-A',
  relatedClaims:['AUDIT-B','AUDIT-B','AUDIT-A','MISSING-RELATED'],
  supersedesClaimIds:['MISSING-SUPERSEDED'],
  relationships:[{type:'SCALES',targetClaimId:'AUDIT-A'},{type:'GATES',targetClaimId:'MISSING-EDGE'}],
  conflict:{conflictId:'AUDIT-CONFLICT',status:'OPEN',note:'Source A note',relatedClaimIds:['AUDIT-B','AUDIT-B','AUDIT-A','MISSING-CONFLICT']}
});
write('enemies','AUDIT-B.json',{
  ...base,claimId:'AUDIT-B',subject:'  EXAMPLE   SUBJECT ',verificationStatus:'CONFLICTING',
  conflict:{conflictId:'AUDIT-CONFLICT',status:'OPEN',note:'Source A note',relatedClaimIds:['AUDIT-A']}
});
write('workshop','AUDIT-C.json',{
  ...base,domain:'workshop',subject:'Another subject',claimId:'AUDIT-C',
  conflict:{conflictId:'AUDIT-CONFLICT',status:'UNDER_REVIEW',note:'Different source note',relatedClaimIds:['AUDIT-A']}
});
write('enemies','DUPLICATE.json',{...base,subject:'Duplicate ID subject',claimId:'AUDIT-A',classification:'UNSUPPORTED',conflict:undefined});
write('unregistered','AUDIT-E.json',{...base,domain:'unregistered',subject:'Unregistered subject',domain:'unregistered',claimId:'AUDIT-E',conflict:undefined});
const invalidDir=path.join(domainsRoot,'enemies','claims');
fs.writeFileSync(path.join(invalidDir,'BROKEN.json'),'{not valid json');
fs.writeFileSync(path.join(invalidDir,'unexpected.txt'),'not a canonical claim file');
fs.symlinkSync(path.join(domainsRoot,'enemies'),path.join(domainsRoot,'linked-enemies'),'dir');

const before=new Map();
function snapshot(directory){
  for(const entry of fs.readdirSync(directory,{withFileTypes:true})){
    const full=path.join(directory,entry.name);
    if(entry.isDirectory())snapshot(full);
    else if(entry.isFile())before.set(full,fs.readFileSync(full,'utf8'));
  }
}
snapshot(domainsRoot);
const report=auditCanonicalIntegrity({domainsRoot,registryPath,schemaPath});
assert.equal(report.format,'SAMANTHA_GKB_CANONICAL_INTEGRITY_AUDIT');
assert.equal(report.readOnly,true);
assert.equal(report.status,'FAILED');
assert.ok(report.sourceCount>=5);
const codes=new Set(report.findings.map(item=>item.code));
for(const code of [
  'JSON_READABILITY','CLAIM_SCHEMA','CLAIM_ID_UNIQUENESS','CLAIM_SUBJECT_DUPLICATES',
  'DOMAIN_AND_STORAGE_MAPPING','PROVENANCE_COMPLETENESS',
  'DATE_AND_VERSION_CONTEXT','REFERENCE_SELF_AND_DUPLICATE',
  'REFERENCE_RESOLUTION','CONFLICT_GROUP_CONSISTENCY','CANONICAL_STORAGE_LAYOUT'
])assert.ok(codes.has(code),'expected audit finding category '+code);
assert.ok(report.findings.some(item=>item.code==='CLAIM_SUBJECT_DUPLICATES'&&
  item.severity==='WARNING'&&item.claimIds.includes('AUDIT-A')&&item.claimIds.includes('AUDIT-B')),
  'case and whitespace variants of the same subject must be grouped for human review');
assert.ok(report.findings.some(item=>item.code==='REFERENCE_SELF_AND_DUPLICATE'&&item.severity==='ERROR'));
assert.ok(report.findings.some(item=>item.code==='REFERENCE_RESOLUTION'&&item.targetClaimId==='MISSING-RELATED'));
assert.ok(report.findings.some(item=>item.code==='CONFLICT_GROUP_CONSISTENCY'&&item.severity==='WARNING'));
assert.ok(report.findings.some(item=>item.code==='PROVENANCE_COMPLETENESS'&&item.severity==='WARNING'));
assert.ok(report.findings.some(item=>item.code==='DATE_AND_VERSION_CONTEXT'&&item.message.includes('publication date')));
assert.ok(report.findings.some(item=>item.code==='DATE_AND_VERSION_CONTEXT'&&item.severity==='INFO'&&item.message.includes('Applicable game version')),'null game version must be surfaced as an explicit knowledge gap');
assert.ok(report.findings.some(item=>item.code==='CANONICAL_STORAGE_LAYOUT'&&item.message.includes('symbolic link')),'symlinked domain directories must not be silently skipped');
const after=new Map();
for(const [file] of before)after.set(file,fs.readFileSync(file,'utf8'));
assert.deepEqual([...after], [...before], 'audit must not modify canonical claim files or registry');
const repositoryReport=auditCanonicalIntegrity();
assert.equal(repositoryReport.summary.errors,0,'current canonical repository records must have no structural errors: '+JSON.stringify(repositoryReport.findings.filter(item=>item.severity==='ERROR')));
fs.rmSync(temporary,{recursive:true,force:true});
console.log(JSON.stringify({
  test:'Samantha GKB Canonical Integrity Audit',
  status:'PASSED',
  readOnly:true,
  issueCategoriesCovered:10,
  duplicateIds:true,
  domainAndStorageMapping:true,
  provenanceAndDateChecks:true,
  selfDuplicateAndMissingReferences:true,
  conflictDifferencesReportedWithoutResolution:true,
  repositoryAudit: {sourceCount:repositoryReport.sourceCount,status:repositoryReport.status,summary:repositoryReport.summary}
},null,2));
