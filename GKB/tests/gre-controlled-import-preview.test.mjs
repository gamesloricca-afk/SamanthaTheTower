import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {fileURLToPath} from 'node:url';
import {buildGreStaging} from '../adapter/gre-staging.mjs';
import {buildGreControlledImportPreview,parseGreDecisionLog} from '../adapter/gre-controlled-import-preview.mjs';

const here=path.dirname(fileURLToPath(import.meta.url));
const snapshot=path.resolve(here,'../staging/gre-source-snapshot/TestAccount-b338cc2b');
const staging=buildGreStaging({snapshotDir:snapshot,retrievedAt:'2026-11-27'});
const record=staging.records.find(item=>item.recordKind==='GRE_CLAIM'&&item.sourceClaimId==='CLM-D04-DR-002');
const canonical={
  claimId:'TEST-GRE-CONTROLLED-001',
  domain:'combat-mechanics',
  subject:'Synthetic GRE controlled preview',
  claim:'Synthetic claim used only to test the GRE controlled import preview.',
  classification:'OBJECTIVE',
  verificationStatus:'EXTERNAL-UNVERIFIED'
};
const approve={
  stagingRecordId:record.stagingId,decision:'APPROVE',reviewer:'synthetic-test-only',
  reviewedAt:'2026-11-27',note:'Synthetic test only',canonical
};
const defer={stagingRecordId:record.stagingId,decision:'DEFER',reviewer:'synthetic-test-only',reviewedAt:'2026-11-28',note:'Supersedes synthetic approval'};
const rejectRecord=staging.records.find(item=>item.recordKind==='GRE_CLAIM'&&item.sourceClaimId==='CLM-D04-DR-003');
const reject={stagingRecordId:rejectRecord.stagingId,decision:'REJECT',reviewer:'synthetic-test-only',reviewedAt:'2026-11-28',note:'Synthetic rejection'};
const log=[approve,defer,reject].map(item=>JSON.stringify(item)).join('\n')+'\n';
const parsed=parseGreDecisionLog(log);
assert.equal(parsed.length,3);
const preview=buildGreControlledImportPreview({staging,decisions:parsed});
assert.equal(preview.format,'SAMANTHA_GKB_GRE_CONTROLLED_IMPORT_PREVIEW');
assert.equal(preview.decisionHistoryCount,3);
assert.equal(preview.latestDecisionCount,2);
assert.equal(preview.approvedCount,0,'latest DEFER supersedes earlier APPROVE');
assert.equal(preview.deferredCount,1);
assert.equal(preview.rejectedCount,1);
assert.equal(preview.pendingCount,staging.records.length-2);
assert.deepEqual(preview.claims,[]);
assert.equal(preview.canonicalWrites,0);
assert.equal(preview.automaticApprovals,0);

const approved=buildGreControlledImportPreview({staging,decisions:[approve]});
assert.equal(approved.approvedCount,1);
assert.equal(approved.claims[0].claimId,canonical.claimId);
assert.equal(approved.claims[0].verificationStatus,'EXTERNAL-UNVERIFIED');
assert.equal(approved.claims[0].provenance[0].sourceType,'UNKNOWN');
assert.equal(approved.canonicalWrites,0);

const conflict=staging.records.find(item=>item.recordKind==='GRE_CONFLICT');
const badConflictApproval={...approve,stagingRecordId:conflict.stagingId,canonical:{...canonical,claimId:'TEST-GRE-CONFLICT-001'}};
assert.throws(()=>buildGreControlledImportPreview({staging,decisions:[badConflictApproval]}),/GRE_CONFLICT records cannot enter/);
assert.throws(()=>buildGreControlledImportPreview({staging,decisions:[{...approve,stagingRecordId:'missing'}]}),/references missing GRE staging record/);
assert.throws(()=>parseGreDecisionLog('{"broken":\n'),/Invalid GRE decision JSONL at line 1/);
assert.throws(()=>buildGreControlledImportPreview({staging,decisions:[{...approve,reviewedAt:'2026-02-30'}]}),/Invalid reviewedAt date/);
const secondRecord=staging.records.find(item=>item.recordKind==='GRE_CLAIM'&&item.sourceClaimId==='CLM-D04-DR-003');
const secondApprove={...approve,stagingRecordId:secondRecord.stagingId};
assert.throws(()=>buildGreControlledImportPreview({staging,decisions:[approve,secondApprove]}),/Duplicate canonical claimId/);

const batchRecords=Array.from({length:26},(_,index)=>({...record,stagingId:'synthetic-stage-'+index}));
const batchStaging={...staging,records:batchRecords};
const batchDecisions=batchRecords.map((item,index)=>({...approve,stagingRecordId:item.stagingId,canonical:{...canonical,claimId:'SYNTHETIC-BATCH-'+index}}));
assert.throws(()=>buildGreControlledImportPreview({staging:batchStaging,decisions:batchDecisions}),/exceeds limit of 25/);
assert.throws(()=>buildGreControlledImportPreview({staging,decisions:[approve],maxBatchSize:26}),/between 1 and 25/);

const temp=fs.mkdtempSync(path.join(os.tmpdir(),'samantha-gre-import-preview-'));
const decisionPath=path.join(temp,'decisions.jsonl');
fs.writeFileSync(decisionPath,log);
assert.equal(parseGreDecisionLog(fs.readFileSync(decisionPath,'utf8')).length,3);
fs.rmSync(temp,{recursive:true,force:true});

console.log(JSON.stringify({
  test:'GRE controlled import preview',
  status:'PASSED',
  appendOnlyHistoryProjectedToLatestDecision:true,
  latestApproveOnlyIncluded:true,
  conflictEnvelopeBlocked:true,
  batchLimit:25,
  canonicalWrites:0,
  automaticApprovals:0
},null,2));
