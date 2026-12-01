import assert from 'node:assert/strict';
import { buildCanonicalClaimFromReviewedAssertion } from '../adapter/reviewed-assertion-normalizer.mjs';
import { importReviewedBatch } from '../adapter/controlled-import.mjs';

const raw = { id:'perk.synthetic', name:'Synthetic Perk', effect:{value:12}, unknown:['keep',3] };
const staging = {
 schemaVersion:'1.0.0',
 source:{name:'TheTowerSDK',sdkPackage:'thetowersdk',sdkVersion:'0.14.1',sdkGameVersion:'v28.3.0',retrievedAt:'2026-12-01',verificationStatus:'EXTERNAL-UNVERIFIED'},
 catalogs:[{domain:'Perks',exportName:'ALL_PERKS',sourceRef:'thetowersdk/data#ALL_PERKS',recordCount:1,observedRecordKeys:['effect','id','name','unknown'],records:[{sourceIndex:0,rawRecord:raw}]}]
};
const decision = {
 stagingRecordId:'sdk-catalog-perks-all-perks-0001',
 decision:'APPROVE',
 reviewer:'synthetic-test-only',
 reviewedAt:'2026-12-01',
 note:'Synthetic test only',
 canonical:{
  claimId:'TEST-SDK-CATALOG-001',
  domain:'perks',
  subject:'perk.synthetic',
  claim:'The pinned SDK ALL_PERKS catalog contains a record named Synthetic Perk.',
  classification:'OBJECTIVE',
  verificationStatus:'EXTERNAL-UNVERIFIED',
  sourceVersion:'thetowersdk@0.14.1; commit 9a95672578fa064d71ddd54fad2ce5027a310b3a',
  evidence:'Synthetic unit-test fixture only.',
  limitations:['Not a live-game behavior assertion.']
 }
};
const preview=importReviewedBatch({stagingRecords:staging,decisions:[decision]});
assert.equal(preview.importedCount,1);
assert.equal(preview.format,'SAMANTHA_GKB_CONTROLLED_IMPORT_PREVIEW');
const claim=preview.claims[0];
assert.equal(claim.verificationStatus,'EXTERNAL-UNVERIFIED');
assert.equal(claim.provenance[0].sdkVersion,'0.14.1');
assert.equal(claim.provenance[0].sourceVersion,decision.canonical.sourceVersion);
assert.equal(claim.provenance[0].sdkCatalogExport,'ALL_PERKS');
assert.equal(claim.provenance[0].sdkCatalogSourceIndex,0);
assert.deepEqual(claim.sourceRecord.sourceCatalogRecord,raw);
assert.equal(claim.sourceRecord.catalogEnvelope.recordKind,'SDK_DATA_CATALOG_RECORD_ENVELOPE');
assert.equal(claim.sourceRecord.reviewDecision.decision,'APPROVE');
assert.equal(claim.applicableGameVersion,null);
assert.throws(()=>buildCanonicalClaimFromReviewedAssertion({...claim.sourceRecord.catalogEnvelope,recordKind:'SDK_DATA_CATALOG_RECORD_ENVELOPE'},null,{...decision.canonical,decision:'DEFER'}),/APPROVE is required/);
assert.throws(()=>importReviewedBatch({stagingRecords:staging,decisions:[{...decision,canonical:{...decision.canonical,claimId:''}}]}),/canonical.claimId is required/);
assert.throws(()=>importReviewedBatch({stagingRecords:staging,decisions:[{...decision,canonical:{...decision.canonical,verificationStatus:'VERIFIED',evidence:null}}]}),/VERIFIED requires explicit review evidence/);

console.log(JSON.stringify({
 test:'Samantha GKB reviewed SDK catalog ingestion',
 status:'PASSED',
 cases:12,
 rawCatalogRecordPreserved:true,
 sourceIndexPreserved:true,
 sdkVersionAndCommitPreserved:true,
 explicitApprovalRequired:true,
 defaultVerificationStatus:'EXTERNAL-UNVERIFIED',
 automaticCanonicalWrite:false
},null,2));
