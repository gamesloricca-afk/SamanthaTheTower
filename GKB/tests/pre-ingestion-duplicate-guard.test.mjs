import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {matchIncomingKnowledge} from '../adapter/pre-ingestion-duplicate-guard.mjs';

const existing=[
  {claimId:'CAN-001',domain:'enemies',subject:'Fleet normal enemy cap',claim:'Fleets count toward the 120 normal enemy cap.',applicableGameVersion:'v25',verificationStatus:'CONFLICTING'},
  {claimId:'CAN-002',domain:'enemies',subject:'Boss spawn interval',claim:'Bosses spawn every 10 waves.',applicableGameVersion:'v25'},
  {claimId:'STG-001',domainCandidate:'enemies',subject:'Fleet normal enemy cap',claimText:'Fleets do not count toward the 120 normal enemy cap.',sourceGameVersion:'v25',provisionalVerificationStatus:'EXTERNAL-UNVERIFIED'}
];
const incoming=[
  {claimId:'NEW-EXACT',domain:'enemies',subject:'  FLEET NORMAL ENEMY CAP ',claim:'Fleets count toward the 120 normal enemy cap.',applicableGameVersion:'v25'},
  {claimId:'NEW-VERSION',domain:'enemies',subject:'Boss spawn interval',claim:'Bosses spawn every 10 waves.',applicableGameVersion:'v26'},
  {claimId:'NEW-SUBJECT',domain:'enemies',subject:'Fleet normal enemy cap',claim:'Fleets are excluded from the normal enemy population cap.',applicableGameVersion:'v25'},
  {claimId:'NEW-FRESH',domain:'workshop',subject:'Workshop cost scaling',claim:'Workshop upgrade costs increase with each purchase.',applicableGameVersion:'v25'},
  {claimId:'NEW-MULTI',domainCandidates:['enemies','combat-mechanics'],subject:'Fleet normal enemy cap',claim:'Fleets count toward the 120 normal enemy cap.',applicableGameVersion:'v25'},
  {claimId:'NEW-TEXT',domain:'enemies',subject:'Boss interval rule',claim:'Bosses spawn every 10 waves.',applicableGameVersion:'v25'}
];
const report=matchIncomingKnowledge({incomingRecords:incoming,canonicalRecords:existing.slice(0,2),stagingRecords:existing.slice(2)});
assert.equal(report.format,'SAMANTHA_GKB_PRE_INGESTION_MATCH_REPORT');
assert.equal(report.readOnly,true);
assert.equal(report.automaticMerges,0);
assert.equal(report.automaticApprovals,0);
assert.equal(report.canonicalWrites,0);
assert.equal(report.summary.incomingCount,6);
assert.ok(report.summary.candidateComparisons<report.summary.naiveComparisonCount, 'indexed matching should avoid a full incoming-by-existing scan');
assert.equal(report.summary.counts.EXACT_DUPLICATE,2);
assert.equal(report.summary.counts.VERSION_VARIANT,1);
assert.equal(report.summary.counts.SAME_SUBJECT_REVIEW,1);
assert.equal(report.summary.counts.POTENTIAL_TEXT_MATCH,1);
assert.equal(report.summary.counts.NEW_CANDIDATE,1);
assert.equal(report.results[0].matches[0].origin,'CANONICAL');
assert.ok(report.results[2].matches.some(match=>match.origin==='STAGING'));
assert.equal(report.results[5].classification,'POTENTIAL_TEXT_MATCH');
assert.deepEqual(Object.keys(report.results[4].fingerprintByDomain).sort(),['combat-mechanics','enemies']);

const missingVersion=matchIncomingKnowledge({
  incomingRecords:[{domain:'enemies',subject:'Boss spawn interval',claim:'Bosses spawn every 10 waves.'}],
  canonicalRecords:[existing[1]]
});
assert.equal(missingVersion.results[0].classification,'VERSION_VARIANT',
  'unknown version must not silently become an exact match');

const unknownLabel=matchIncomingKnowledge({
  incomingRecords:[{domain:'enemies',subject:'Boss spawn interval',claim:'Bosses spawn every 10 waves.',sourceGameVersion:'UNKNOWN'}],
  canonicalRecords:[existing[1]]
});
assert.equal(unknownLabel.results[0].classification,'VERSION_VARIANT',
  'literal UNKNOWN must not be interpreted as a real game version');

const historicalCap=matchIncomingKnowledge({
  canonicalRecords:[{claimId:'CAP-UNKNOWN',domain:'enemies',subject:'Normal enemy population cap',claim:'Normal enemies cap is 120.',applicableGameVersion:null}],
  incomingRecords:[{claimId:'CAP-124500',domain:'enemies',subject:'Normal enemy population cap',claim:'Normal enemies cap is 125.',applicableGameVersion:'1.24.500'}]
});
assert.equal(historicalCap.results[0].classification,'VERSION_VARIANT',
  'an unknown-version baseline and a later version-specific value must both remain visible');
assert.equal(historicalCap.results[0].matches[0].gameVersion,null);
assert.equal(historicalCap.results[0].matches[0].claim,'Normal enemies cap is 120.');

const intraBatch=matchIncomingKnowledge({
  incomingRecords:[
    {claimId:'BATCH-A',domain:'workshop',subject:'Workshop discount',claim:'Workshop discount reduces upgrade costs by 10 percent.',applicableGameVersion:'v25'},
    {claimId:'BATCH-B',domain:'workshop',subject:'Workshop discount',claim:'Workshop discount reduces upgrade costs by 10 percent.',applicableGameVersion:'v25'}
  ]
});
assert.equal(intraBatch.results[0].classification,'NEW_CANDIDATE');
assert.equal(intraBatch.results[1].classification,'EXACT_DUPLICATE');
assert.equal(intraBatch.results[1].matches[0].origin,'INCOMING_BATCH');
assert.equal(intraBatch.summary.batchIndexing,true);

assert.throws(()=>matchIncomingKnowledge({incomingRecords:{}}),/incomingRecords must be an array/);
assert.throws(()=>matchIncomingKnowledge({incomingRecords:[],similarityThreshold:0.2}),/between 0.5 and 1/);

console.log(JSON.stringify({
  test:'Samantha GKB pre-ingestion duplicate guard',
  status:'PASSED',
  classifications:['EXACT_DUPLICATE','VERSION_VARIANT','SAME_SUBJECT_REVIEW','POTENTIAL_TEXT_MATCH','NEW_CANDIDATE'],
  checks:['canonical matching','staging matching','multi-domain fingerprint','unknown-version safety','read-only guarantees']
},null,2));
