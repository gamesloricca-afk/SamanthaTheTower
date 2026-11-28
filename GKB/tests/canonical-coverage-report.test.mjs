import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {buildCanonicalCoverageReport} from '../adapter/canonical-coverage-report.mjs';

const root=fs.mkdtempSync(path.join(os.tmpdir(),'samantha-gkb-coverage-'));
const domainsRoot=path.join(root,'domains');
const registryPath=path.join(root,'registry.json');
const registry={schemaVersion:1,domains:[{domainId:'enemies',label:'Enemies'},{domainId:'workshop',label:'Workshop'},{domainId:'research',label:'Research'}]};
fs.writeFileSync(registryPath,JSON.stringify(registry));
function write(domain,id,record){
  const dir=path.join(domainsRoot,domain,'claims');fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(path.join(dir,id+'.json'),JSON.stringify(record));
}
const base={classification:'OBJECTIVE',applicableGameVersion:'v1',provenance:[{sourceType:'COMMUNITY',sourceName:'Source A',sourceReference:'ref-a',evidence:'Excerpt'}]};
write('enemies','COV-001',{...base,claimId:'COV-001',domain:'enemies',subject:'Fleet',claim:'Fleet fixture',verificationStatus:'CONFLICTING',conflict:{conflictId:'C-1',relatedClaimIds:['COV-001'],status:'OPEN'},relationships:[{type:'MEMBER_OF',targetClaimId:'COV-002',verificationStatus:'HYPOTHESIS'}]});
write('enemies','COV-002',{...base,claimId:'COV-002',domain:'enemies',subject:'Fleet',claim:'Fleet fixture 2',verificationStatus:'EXTERNAL-UNVERIFIED',provenance:[{sourceType:'UNKNOWN',sourceName:'Source B',sourceReference:null,evidence:null}]});
try{
  const report=buildCanonicalCoverageReport({registryPath,domainsRoot});
  assert.equal(report.totals.domains,3);
  assert.equal(report.totals.domainsWithClaims,1);
  assert.equal(report.totals.domainsWithoutClaims,2);
  assert.equal(report.totals.claims,2);
  assert.equal(report.domains.find(x=>x.domainId==='enemies').distinctSubjectCount,1);
  assert.equal(report.domains.find(x=>x.domainId==='enemies').verificationStatuses.CONFLICTING,1);
  assert.equal(report.domains.find(x=>x.domainId==='enemies').conflictClaimCount,1);
  assert.equal(report.domains.find(x=>x.domainId==='enemies').relationshipCount,1);
  assert.equal(report.domains.find(x=>x.domainId==='enemies').provenanceWithoutEvidence,1);
  assert.equal(report.domains.find(x=>x.domainId==='enemies').unknownSourceTypeEntries,1);
  assert.equal(report.domains.find(x=>x.domainId==='workshop').coverageState,'NO_CANONICAL_RECORDS');
  assert.ok(report.limitations.some(x=>x.includes('not a measure of game-knowledge completeness')));
  assert.equal(report.scope.canonicalOnly,true);
}finally{fs.rmSync(root,{recursive:true,force:true});}
console.log(JSON.stringify({test:'Canonical coverage report',status:'PASSED',domainCoverage:true,verificationBreakdown:true,provenanceGaps:true,conflictsAndRelationships:true,stagingExcluded:true,noKnowledgeCompletenessInference:true},null,2));
