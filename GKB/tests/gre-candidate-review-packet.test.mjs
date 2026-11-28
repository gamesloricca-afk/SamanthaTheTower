import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {generateGreCandidateReviewPackets,renderGreCandidateReviewPacket} from '../adapter/gre-candidate-review-packet.mjs';
const here=path.dirname(fileURLToPath(import.meta.url));
const input=path.resolve(here,'../staging/gre-domain-02-enemies/TestAccount-8991fb9b/candidate-claims/gre-staging.json');
const envelope=JSON.parse(fs.readFileSync(input,'utf8'));
const packet=renderGreCandidateReviewPacket(envelope);
assert.match(packet,/GRE-D02-ENEMYTYPE-DECLARATION-01/);
assert.match(packet,/traceability/i);
assert.match(packet,/LINKED/);
assert.match(packet,/Type #317/);
assert.match(packet,/Type #318/);
assert.match(packet,/DamageReductionResult/);
assert.match(packet,/MiniBossController/);
assert.match(packet,/NOT ASSESSED/);
assert.match(packet,/PENDING HUMAN REVIEW/);
assert.match(packet,/Classification: OBJECTIVE/);
assert.match(packet,/does not mean the evidence semantically proves the full claim/i);
assert.match(packet,/metadata v39/);
assert.match(packet,/Type index source\(s\):/);
assert.match(packet,/SRC-GRE-D02-TESTACCOUNT-8991FB9B/);
assert.match(packet,/GRE Domain 02 Enemies metadata export/);
const missingTypeEnvelope=structuredClone(envelope);
missingTypeEnvelope.records[0].evidence=['GRE Audit 03, section 2: declaration. Type #999.'];
const missingTypePacket=renderGreCandidateReviewPacket(missingTypeEnvelope);
assert.match(missingTypePacket,/Type index source\(s\): not found in referenced source records/);
const conflictEnvelope=structuredClone(envelope);
const sourceA=conflictEnvelope.records[0],sourceB=conflictEnvelope.records[1];
sourceA.resolvedSources[0].sourceName='Fan Wiki A';
sourceB.resolvedSources[0].sourceName='Fan Wiki B';
conflictEnvelope.records.push({
  recordKind:'GRE_CONFLICT',sourceConflictId:'CNF-D02-TEST-001',stagingId:'GRE-D02-CONFLICT-TEST',
  conflictState:'OPEN',relatedSourceClaimIds:[sourceA.sourceClaimId,sourceB.sourceClaimId],
  sourceReferences:[],resolvedSources:[],evidence:[],limitations:[]
});
const conflictPacket=renderGreCandidateReviewPacket(conflictEnvelope);
assert.match(conflictPacket,/Source conflict reports \(kept separately\)/);
assert.match(conflictPacket,/Fan Wiki A/);
assert.match(conflictPacket,/Fan Wiki B/);
assert.match(conflictPacket,/No source is selected as correct/);
assert.ok(conflictPacket.indexOf(sourceA.claimText)<conflictPacket.indexOf(sourceB.claimText));
const deferred={stagingRecordId:envelope.records[0].stagingId,decision:'DEFER',reviewer:'packet-test-reviewer',reviewedAt:'2026-11-29',note:'Need a second source check.'};
const decidedPacket=renderGreCandidateReviewPacket(envelope,[deferred]);
assert.match(decidedPacket,/Latest review decision: \*\*DEFER\*\*/);
assert.match(decidedPacket,/packet-test-reviewer/);
assert.match(decidedPacket,/Need a second source check/);
assert.match(decidedPacket,/Deferred decisions: 1/);

const temp=fs.mkdtempSync(path.join(os.tmpdir(),'gre-candidate-packets-'));
try{
  const staging=path.join(temp,'staging');
  const candidateDir=path.join(staging,'domain-02','candidate-claims');
  const output=path.join(temp,'output');
  fs.mkdirSync(candidateDir,{recursive:true});
  fs.writeFileSync(path.join(candidateDir,'valid.json'),JSON.stringify(envelope));
  fs.writeFileSync(path.join(candidateDir,'review-decisions.jsonl'),JSON.stringify(deferred)+'\n');
  fs.writeFileSync(path.join(candidateDir,'malformed.json'),'{invalid');
  fs.writeFileSync(path.join(staging,'unrelated.json'),'{}');
  const report=generateGreCandidateReviewPackets(staging,output);
  assert.equal(report.counts.files,2);
  assert.equal(report.counts.generated,1);
  assert.equal(report.counts.needsAttention,1);
  assert.equal(report.counts.claims,4);
  assert.equal(report.counts.decisions,1);
  const generatedPath=path.join(output,'domain-02','candidate-claims','valid.md');
  assert.ok(fs.existsSync(generatedPath));
  assert.match(fs.readFileSync(generatedPath,'utf8'),/Latest review decision: \*\*DEFER\*\*/);
  assert.ok(fs.existsSync(path.join(output,'index.json')));
  const saved=JSON.parse(fs.readFileSync(path.join(output,'index.json'),'utf8'));
  assert.equal(saved.counts.generated,1);
  assert.equal(saved.counts.decisions,1);
}finally{fs.rmSync(temp,{recursive:true,force:true});}
console.log(JSON.stringify({test:'GRE candidate review packet',status:'PASSED',claims:envelope.records.length,batchFiles:2,generated:1,malformedHandled:1,unrelatedFilesIgnored:true,currentDecisionIncluded:true,containsSourceSections:true,containsTraceability:true,semanticReviewRequired:true,decisionsCreated:0,canonicalWrites:0},null,2));
