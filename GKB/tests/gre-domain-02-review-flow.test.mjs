import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {appendGreReviewDecision,summarizeGreReviewQueue} from '../adapter/gre-review.mjs';
import {parseGreDecisionLog,buildGreControlledImportPreview} from '../adapter/gre-controlled-import-preview.mjs';

const here=path.dirname(fileURLToPath(import.meta.url));
const stagingPath=path.resolve(here,'../staging/gre-domain-02-enemies/TestAccount-8991fb9b/candidate-claims/gre-staging.json');
const staging=JSON.parse(fs.readFileSync(stagingPath,'utf8'));
assert.equal(staging.format,'SAMANTHA_GKB_GRE_STAGING');
assert.equal(staging.records.length,7);
assert.ok(staging.records.some(item=>item.sourceClaimId==='CLM-D02-EN-004'));
assert.ok(staging.records.some(item=>item.sourceClaimId==='CLM-D02-EN-005'));
assert.ok(staging.records.some(item=>item.sourceClaimId==='GRE-D02-EN-STATUS-FIELDS-DECLARATION-01'));
assert.equal(staging.records.find(item=>item.sourceClaimId==='GRE-D02-EN-STATUS-FIELDS-DECLARATION-01').sourceRecord.fields.length,17);
const statusCandidate=staging.records.find(item=>item.sourceClaimId==='GRE-D02-EN-STATUS-FIELDS-DECLARATION-01');
assert.equal(statusCandidate.evidence.length,1);
assert.match(statusCandidate.evidence[0],/GRE Audit 03, section 3:.*type #314/i);

const dir=fs.mkdtempSync(path.join(os.tmpdir(),'samantha-domain02-review-flow-'));
const logPath=path.join(dir,'decisions.jsonl');
const approved=staging.records[0];
const deferred=staging.records[1];
const canonical={
  claimId:'TEST-GRE-D02-ENEMYTYPE-001',
  domain:'enemies',
  subject:'EnemyType',
  claim:'The inspected metadata declares EnemyType members None, Basic, Fast, Tank, Boss, Ranged, Protector, Vampire, ScatterMain, ScatterChild, Ray, Saboteur, Commander, and Overcharge.',
  classification:'OBJECTIVE',
  verificationStatus:'EXTERNAL-UNVERIFIED',
  applicableGameVersion:null,
  evidence:'GRE Audit 03 section 2 and metadata Type #317 declaration.',
  sourceType:'UNKNOWN',
  limitations:['Synthetic integration-test decision only.']
};
const approval={
  stagingRecordId:approved.stagingId,
  decision:'APPROVE',
  reviewer:'synthetic-test-only',
  reviewedAt:'2026-11-29',
  note:'Synthetic integration test; not a real review decision.',
  canonical
};
const deferDecision={
  stagingRecordId:deferred.stagingId,
  decision:'DEFER',
  reviewer:'synthetic-test-only',
  reviewedAt:'2026-11-29',
  note:'Synthetic integration test; evidence follow-up required.'
};

appendGreReviewDecision({staging,decision:approval,logPath});
appendGreReviewDecision({staging,decision:deferDecision,logPath});
const history=parseGreDecisionLog(fs.readFileSync(logPath,'utf8'));
assert.equal(history.length,2);
const queue=summarizeGreReviewQueue(staging,history);
assert.equal(queue.find(item=>item.stagingRecordId===approved.stagingId).decision,'APPROVE');
assert.equal(queue.find(item=>item.stagingRecordId===deferred.stagingId).decision,'DEFER');

const preview=buildGreControlledImportPreview({staging,decisions:history});
assert.equal(preview.approvedCount,1);
assert.equal(preview.deferredCount,1);
assert.equal(preview.claims.length,1);
assert.equal(preview.claims[0].claimId,canonical.claimId);
assert.equal(preview.claims[0].verificationStatus,'EXTERNAL-UNVERIFIED');
assert.equal(preview.claims[0].provenance[0].sourceType,'UNKNOWN');
assert.equal(preview.claims[0].provenance[0].sourceVersion,'Assembly-CSharp.dll metadata v39');
assert.equal(preview.claims[0].sourceRecord.greStagingEnvelope.stagingId,approved.stagingId);
assert.equal(preview.claims[0].sourceRecord.reviewDecision.decision,'APPROVE');
assert.equal(preview.canonicalWrites,0);
assert.equal(preview.automaticApprovals,0);

fs.rmSync(dir,{recursive:true,force:true});
console.log(JSON.stringify({
  test:'GRE Domain 02 candidate review-to-preview integration',
  status:'PASSED',
  stagedCandidates:staging.records.length,
  appendOnlyDecisionHistory:history.length,
  approvedPreviewClaims:preview.claims.length,
  deferredCount:preview.deferredCount,
  metadataVersionPreserved:preview.claims[0].provenance[0].sourceVersion,
  sourceTypeRemainsUnknown:true,
  canonicalWrites:0,
  automaticApprovals:0
},null,2));
