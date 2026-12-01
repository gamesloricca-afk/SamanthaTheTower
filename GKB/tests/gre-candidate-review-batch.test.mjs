import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {reviewCandidateDirectory} from '../adapter/gre-candidate-review-batch.mjs';

const here=path.dirname(fileURLToPath(import.meta.url));
const source=path.resolve(here,'../staging/gre-domain-02-enemies/TestAccount-8991fb9b/candidate-claims/gre-staging.json');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'samantha-gre-review-'));
try{
  const target=path.join(tmp,'domain','candidate-claims');
  fs.mkdirSync(target,{recursive:true});
  fs.copyFileSync(source,path.join(target,'gre-staging.json'));
  fs.writeFileSync(path.join(target,'broken.json'),'{invalid');
  fs.writeFileSync(path.join(tmp,'other.json'),JSON.stringify({ignored:true}));
  const report=reviewCandidateDirectory(tmp);
  assert.equal(report.counts.files,2);
  assert.equal(report.counts.ready,1);
  assert.equal(report.counts.needsAttention,1);
  assert.equal(report.counts.claims,7);
  assert.equal(report.counts.sources,2);
  assert.equal(report.counts.evidence,7);
  assert.equal(report.counts.evidenceLinked,7);
  assert.equal(report.counts.evidencePartial,0);
  assert.equal(report.counts.evidenceUnresolved,0);
  const validResult=report.results.find(x=>x.evidenceLinks);
  assert.ok(validResult,'valid candidate report should include evidence-link results');
  assert.ok(validResult.evidenceLinks.records.every(x=>x.status==='TRACEABLE_WITH_MANUAL_SEMANTIC_REVIEW'));
  assert.equal(report.counts.decisionsCreated,0);
  assert.equal(report.counts.automaticApprovals,0);
  assert.equal(report.counts.canonicalWrites,0);
  assert.ok(report.results.some(x=>x.issues?.some(i=>i.code==='FILE_READ_OR_PARSE_FAILED')));
  console.log(JSON.stringify({test:'GRE batch candidate review',status:'PASSED',files:report.counts.files,ready:report.counts.ready,needsAttention:report.counts.needsAttention,noDecisions:true,noCanonicalWrites:true},null,2));
}finally{fs.rmSync(tmp,{recursive:true,force:true});}
