import assert from 'node:assert/strict';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {buildGreStaging} from '../adapter/gre-staging.mjs';
import {buildCanonicalClaimFromReviewedGreRecord} from '../adapter/gre-reviewed-claim-normalizer.mjs';

const here=path.dirname(fileURLToPath(import.meta.url));
const snapshot=path.resolve(here,'../staging/gre-source-snapshot/TestAccount-b338cc2b');
const staging=buildGreStaging({snapshotDir:snapshot,retrievedAt:'2026-11-27'});
const record=staging.records.find(x=>x.sourceClaimId==='CLM-D04-DR-002');
const preview=buildCanonicalClaimFromReviewedGreRecord(record,{
  decision:'APPROVE',
  reviewer:'synthetic-test-only',
  reviewedAt:'2026-11-27',
  canonical:{
    claimId:'TEST-GRE-APPROVAL-PREVIEW-001',
    domain:'combat-mechanics',
    subject:'Synthetic approval fixture',
    claim:'Synthetic claim used only to test the explicit GRE approval preview path.',
    classification:'OBJECTIVE',
    verificationStatus:'EXTERNAL-UNVERIFIED'
  }
});
assert.equal(preview.claimId,'TEST-GRE-APPROVAL-PREVIEW-001');
assert.ok(preview.limitations.some(x=>x.includes('canonical publication is tracked separately')));
assert.ok(!preview.limitations.some(x=>x.includes('no canonical file was written')));
assert.equal(preview.verificationStatus,'EXTERNAL-UNVERIFIED');
assert.equal(preview.provenance[0].sourceType,'UNKNOWN');
assert.equal(preview.provenance[0].sourceId,'thetowersdk');
assert.equal(preview.sourceRecord.greStagingEnvelope.resolvedSources[0].sourceId,'SRC-SDK-THETOWERSDK-0141');
assert.equal(preview.provenance[0].sourceVersion,'thetowersdk@0.14.1');
assert.equal(preview.provenance[0].sdkPackage,'thetowersdk');
assert.equal(preview.provenance[0].sdkVersion,'thetowersdk@0.14.1');
assert.equal(preview.sourceRecord.greStagingEnvelope.sourceClaimId,'CLM-D04-DR-002');
const spaceDisplacerRecord=staging.records.find(x=>x.sourceClaimId==='CLM-D04-LM-001');
const spaceDisplacerPreview=buildCanonicalClaimFromReviewedGreRecord(spaceDisplacerRecord,{
  decision:'APPROVE',reviewer:'synthetic-test-only',reviewedAt:'2026-11-27',
  canonical:{claimId:'TEST-GRE-SPACE-DISPLACER-001',domain:'combat-mechanics',subject:'Synthetic Space Displacer provenance fixture',claim:'Synthetic fixture for independent SDK and TowerLoop provenance.',classification:'OBJECTIVE',verificationStatus:'VERIFIED',evidence:'Synthetic test evidence for separate SDK and community provenance.',sourceTypeOverrides:{'SRC-SDK-THETOWERSDK-0141':'OTHER','SRC-TOWERLOOP-SPACE-DISPLACER-V29-1-3':'COMMUNITY'}}
});
assert.equal(spaceDisplacerPreview.provenance.length,2);
assert.equal(spaceDisplacerPreview.provenance.find(x=>x.sourceId==='thetowersdk').sdkPackage,'thetowersdk');
assert.equal(spaceDisplacerPreview.provenance.find(x=>x.sourceId==='thetowersdk').sdkVersion,'thetowersdk@0.14.1');
assert.equal(spaceDisplacerPreview.provenance.find(x=>x.sourceId==='towerloop').sdkVersion,null);
assert.throws(()=>buildCanonicalClaimFromReviewedGreRecord(record,{decision:'APPROVE',reviewer:'test',reviewedAt:'2026-11-27',canonical:{claimId:'X',domain:'combat-mechanics',subject:'X',claim:'X',classification:'OBJECTIVE',verificationStatus:'VERIFIED'}}),/requires reviewer-supplied evidence/);
const conflictLinked=staging.records.find(x=>x.sourceClaimId==='CLM-D04-DR-001');
const conflictId=conflictLinked.sourceConflictIds[0];
const linkedConflict=conflictLinked.resolvedConflicts.find(x=>x.sourceConflictId===conflictId);
const conflictPreview=buildCanonicalClaimFromReviewedGreRecord(conflictLinked,{
  decision:'APPROVE',reviewer:'synthetic-conflict-test',reviewedAt:'2026-11-27',
  canonical:{claimId:'TEST-GRE-CONFLICT-PREVIEW-001',domain:'combat-mechanics',subject:'Synthetic conflict fixture',claim:'Synthetic claim retaining the linked source conflict.',classification:'OBJECTIVE',verificationStatus:'CONFLICTING',evidence:'Synthetic reviewer evidence',conflict:{conflictId,relatedClaimIds:linkedConflict.relatedSourceClaimIds.filter(id=>id!==conflictLinked.sourceClaimId),status:'OPEN'}}
});
assert.equal(conflictPreview.conflict.conflictId,conflictId);
assert.ok(!conflictPreview.conflict.relatedClaimIds.includes(conflictLinked.sourceClaimId),'a claim must not list itself as a competing claim');
assert.throws(()=>buildCanonicalClaimFromReviewedGreRecord(conflictLinked,{
  decision:'APPROVE',reviewer:'synthetic-conflict-test',reviewedAt:'2026-11-27',
  canonical:{claimId:'TEST-GRE-CONFLICT-RELATED-BAD-001',domain:'combat-mechanics',subject:'Bad related claims fixture',claim:'Bad related claims fixture.',classification:'OBJECTIVE',verificationStatus:'CONFLICTING',evidence:'Synthetic evidence',conflict:{conflictId,relatedClaimIds:['CLM-D04-DR-001'],status:'OPEN'}}
}),/relatedClaimIds must list the other linked GRE conflict claims/);
assert.throws(()=>buildCanonicalClaimFromReviewedGreRecord(conflictLinked,{
  decision:'APPROVE',reviewer:'synthetic-conflict-test',reviewedAt:'2026-11-27',
  canonical:{claimId:'TEST-GRE-CONFLICT-BAD-001',domain:'combat-mechanics',subject:'Bad conflict fixture',claim:'Bad conflict fixture.',classification:'OBJECTIVE',verificationStatus:'CONFLICTING',evidence:'Synthetic evidence',conflict:{conflictId:'CNF-WRONG',relatedClaimIds:linkedConflict.relatedSourceClaimIds,status:'OPEN'}}
}),/must match the linked GRE source conflict/);
const sourceOverridePreview=buildCanonicalClaimFromReviewedGreRecord(record,{
  decision:'APPROVE',reviewer:'synthetic-source-type-test',reviewedAt:'2026-11-27',
  canonical:{claimId:'TEST-GRE-SOURCE-TYPE-001',domain:'combat-mechanics',subject:'Synthetic source type fixture',claim:'Synthetic claim for source type override.',classification:'OBJECTIVE',verificationStatus:'EXTERNAL-UNVERIFIED',sourceTypeOverrides:{'SRC-SDK-THETOWERSDK-0141':'OTHER'}}
});
assert.equal(sourceOverridePreview.provenance[0].sourceType,'OTHER');
assert.throws(()=>buildCanonicalClaimFromReviewedGreRecord(record,{
  decision:'APPROVE',reviewer:'synthetic-source-type-test',reviewedAt:'2026-11-27',
  canonical:{claimId:'TEST-GRE-SOURCE-TYPE-BAD-001',domain:'combat-mechanics',subject:'Bad source type fixture',claim:'Bad source type fixture.',classification:'OBJECTIVE',sourceTypeOverrides:{'SRC-NOT-LINKED':'COMMUNITY'}}
}),/unknown sourceId/);
assert.throws(()=>buildCanonicalClaimFromReviewedGreRecord(record,{decision:'PENDING',reviewer:'test',reviewedAt:'2026-11-27',canonical:{}}),/Explicit review decision APPROVE/);
console.log(JSON.stringify({test:'GRE explicit approval preview',status:'PASSED',syntheticOnly:true,canonicalWrites:0,automaticApprovals:0},null,2));
