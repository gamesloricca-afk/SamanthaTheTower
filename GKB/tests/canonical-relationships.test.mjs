import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {traverseCanonicalRelationships} from '../adapter/canonical-relationships.mjs';
const root=fs.mkdtempSync(path.join(os.tmpdir(),'samantha-canonical-relations-'));
function write(domain,id,record){const dir=path.join(root,domain,'claims');fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,id+'.json'),JSON.stringify(record,null,2));}
const base={classification:'OBJECTIVE',verificationStatus:'EXTERNAL-UNVERIFIED',applicableGameVersion:null,provenance:[{sourceType:'COMMUNITY',sourceName:'Synthetic fixture'}]};
write('enemies','REL-001',{...base,claimId:'REL-001',domain:'enemies',subject:'Enemy A',claim:'Fixture A',relationships:[{type:'GATES',targetClaimId:'REL-002',verificationStatus:'HYPOTHESIS'},{type:'MEMBER_OF',targetClaimId:'MISSING-001'}]});
write('workshop','REL-002',{...base,claimId:'REL-002',domain:'workshop',subject:'Workshop B',claim:'Fixture B',relationships:[{type:'SCALES',targetClaimId:'REL-003',verificationStatus:'VERIFIED'}]});
write('research','REL-003',{...base,claimId:'REL-003',domain:'research',subject:'Research C',claim:'Fixture C',relationships:[{type:'APPLIED_BEFORE',targetClaimId:'REL-001',verificationStatus:'USER-PROVIDED'}]});
try{
  const one=traverseCanonicalRelationships({domainsRoot:root,claimId:'REL-001'});
  assert.equal(one.counts.nodes,2);
  assert.equal(one.counts.edges,2);
  assert.equal(one.counts.missingTargets,1);
  assert.equal(one.edges[0].type,'GATES');
  assert.equal(one.edges[0].verificationStatus,'HYPOTHESIS');
  const deep=traverseCanonicalRelationships({domainsRoot:root,claimId:'REL-001',maxDepth:3});
  assert.equal(deep.counts.nodes,3);
  assert.equal(deep.counts.edges,4,'the closing edge back to an already visited node is still reported');
  assert.equal(deep.nodes.find(x=>x.claimId==='REL-003').depth,2);
  const filtered=traverseCanonicalRelationships({domainsRoot:root,claimId:'REL-001',type:'GATES'});
  assert.equal(filtered.counts.edges,1);
  const status=traverseCanonicalRelationships({domainsRoot:root,claimId:'REL-001',status:'HYPOTHESIS'});
  assert.equal(status.counts.edges,1);
  assert.throws(()=>traverseCanonicalRelationships({domainsRoot:root,claimId:'UNKNOWN'}),/not found/);
  assert.throws(()=>traverseCanonicalRelationships({domainsRoot:root,claimId:'REL-001',maxDepth:11}),/maxDepth/);
}finally{fs.rmSync(root,{recursive:true,force:true});}
console.log(JSON.stringify({test:'Canonical relationship traversal',status:'PASSED',directedTraversal:true,depthLimit:true,typeFilter:true,statusFilter:true,missingTargetVisible:true,noInferredReverseEdges:true,cycleSafe:true},null,2));
