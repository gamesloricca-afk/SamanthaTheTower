import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {summarizeCandidateReviewQueues} from '../adapter/gre-candidate-review-queue.mjs';

const root=fs.mkdtempSync(path.join(os.tmpdir(),'samantha-gre-queue-'));
const candidateDir=path.join(root,'domain-02','candidate-claims');
fs.mkdirSync(candidateDir,{recursive:true});
const staging={
  format:'SAMANTHA_GKB_GRE_STAGING',formatVersion:1,
  sourceSnapshot:{repository:'test/repo',branch:'test',commit:'abc',retrievedAt:'2026-11-29'},
  records:[
    {recordKind:'GRE_CLAIM',stagingId:'stage-a',sourceClaimId:'claim-a',domainCandidates:['enemies'],subject:'A',claimText:'A test claim',classificationCandidate:'OBJECTIVE',sourceReferences:['src-a'],evidence:['test'],resolvedSources:[{sourceId:'src-a',sourceName:'Test source',sourceType:'UNKNOWN',sourceVersion:'v1',sourceRecord:{rawMarkdown:'test'}}],sourceSnapshot:{repository:'test/repo',branch:'test',commit:'abc',retrievedAt:'2026-11-29'},limitations:[]},
    {recordKind:'GRE_CLAIM',stagingId:'stage-b',sourceClaimId:'claim-b',domainCandidates:['enemies'],subject:'B',claimText:'Another test claim',classificationCandidate:'OBJECTIVE',sourceReferences:['src-a'],evidence:['test'],resolvedSources:[{sourceId:'src-a',sourceName:'Test source',sourceType:'UNKNOWN',sourceVersion:'v1',sourceRecord:{rawMarkdown:'test'}}],sourceSnapshot:{repository:'test/repo',branch:'test',commit:'abc',retrievedAt:'2026-11-29'},limitations:[]}
  ]
};
fs.writeFileSync(path.join(candidateDir,'staging.json'),JSON.stringify(staging));
const report=summarizeCandidateReviewQueues(root);
assert.equal(report.counts.files,1);
assert.equal(report.counts.pending,2);
assert.equal(report.counts.approved,0);
assert.equal(report.counts.canonicalWrites,0);

const decisions=[
  {stagingRecordId:'stage-a',decision:'DEFER',reviewer:'tester',reviewedAt:'2026-11-29',note:'follow up'}
];
fs.writeFileSync(path.join(candidateDir,'review-decisions.jsonl'),decisions.map(x=>JSON.stringify(x)).join('\n')+'\n');
const after=summarizeCandidateReviewQueues(root);
assert.equal(after.counts.pending,1);
assert.equal(after.counts.deferred,1);
assert.equal(after.counts.decisionHistory,1);
assert.equal(after.results[0].decisionLog,'domain-02/candidate-claims/review-decisions.jsonl');

fs.writeFileSync(path.join(candidateDir,'review-decisions.jsonl'),'{bad json\n');
const malformed=summarizeCandidateReviewQueues(root);
assert.equal(malformed.counts.needsAttention,1);
assert.equal(malformed.counts.canonicalWrites,0);
fs.rmSync(root,{recursive:true,force:true});
console.log(JSON.stringify({test:'GRE candidate review queue summary',status:'PASSED',readOnly:true,latestDecisionProjection:true,malformedLogReported:true,canonicalWrites:0},null,2));
