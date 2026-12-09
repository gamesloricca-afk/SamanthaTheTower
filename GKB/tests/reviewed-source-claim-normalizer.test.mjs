import assert from 'node:assert/strict';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import {buildCanonicalClaimFromReviewedSourceEvidence} from '../adapter/reviewed-source-claim-normalizer.mjs';import {buildReviewedExternalSourceBatchPreview} from '../adapter/reviewed-external-source-batch-preview.mjs';import {publishCanonicalPreview} from '../adapter/canonical-publisher.mjs';
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'srcclaim-')),root=path.join(tmp,'domains'),env={formatVersion:1,recordKind:'REVIEWED_EXTERNAL_SOURCE_ENVELOPE',source:{sourceType:'OFFICIAL',sourceName:'Tech Tree Games — v28.0.0 Patch Notes',sourceReference:'https://techtreegames.zendesk.com/hc/en-us/articles/50090926690715-v28-0-0-Patch-Notes-2026-04-07',sourceVersion:'v28.0.0',publicationDate:'2026-04-07',retrievedAt:'2026-12-01',evidence:'Official notes describe Wave 4500 Overheat panel reveal and four tournament-only conditions with specified intervals.',limitations:['Historical v28.0.0 source only.']}};
const review={decision:'APPROVE',reviewer:'test',reviewedAt:'2026-12-01',canonical:{claimId:'TEST-D03-OH',domain:'battle-conditions',subject:'v28.0.0 Overheat',claim:'v28.0.0 introduces the Wave 4500 Overheat panel and four tournament-only Overheat conditions.',classification:'OBJECTIVE',verificationStatus:'VERIFIED',applicableGameVersion:'v28.0.0',evidence:'Official developer patch notes.'}};
const claim=buildCanonicalClaimFromReviewedSourceEvidence(env,review),preview={format:'SAMANTHA_GKB_REVIEWED_SOURCE_EVIDENCE_PREVIEW',formatVersion:1,sourceApprovedCount:1,claims:[claim]};
assert.equal(publishCanonicalPreview({preview,domainsRoot:root}).summary.created,1);assert.equal(JSON.parse(fs.readFileSync(path.join(root,'battle-conditions/claims/TEST-D03-OH.json'),'utf8')).verificationStatus,'VERIFIED');assert.throws(()=>buildCanonicalClaimFromReviewedSourceEvidence(env,{...review,decision:'DEFER'}),/APPROVE/);
const enemyReview={...review,canonical:{...review.canonical,claimId:'TEST-D02-FLEET-EXT',domain:'enemies',subject:'Fleet normal spawn cap',claim:'Towerstats reports that Fleet enemies count toward the normal enemy spawn cap.',verificationStatus:'EXTERNAL-UNVERIFIED',evidence:'Towerstats Enemies guide reports Fleet enemies count toward the normal cap.',applicableGameVersion:null}};
const enemyEnv={...env,source:{...env.source,sourceType:'COMMUNITY',sourceId:'towerstats',sourceName:'Towerstats — Enemies guide',sourceReference:'https://towerstats.org/guide/enemies/',sourceVersion:'Page updated 2026-11-19',publicationDate:null,retrievedAt:'2026-12-02',evidence:'Towerstats reports Fleet enemies count toward the normal spawn cap.',limitations:['Community-maintained guide; statement is preserved as a source report, not independently verified game behavior.']}};
const enemyClaim=buildCanonicalClaimFromReviewedSourceEvidence(enemyEnv,enemyReview);
assert.equal(enemyClaim.domain,'enemies');
assert.equal(enemyClaim.provenance[0].sourceId,'towerstats');
const playerEnv={...env,source:{...env.source,sourceType:'PLAYER_TESTING',sourceId:'player-testing-report',sourceName:'Player testing — owner-provided research reports',sourceReference:'User-provided Mythic Tournament report in this conversation',sourceVersion:'Mythic Tournament; pre-v30 and post-v30 samples; exact build/configuration not supplied',publicationDate:null,retrievedAt:'2026-12-09',evidence:'The owner-provided report records a recurring W5 + 10n Fleet schedule and repeated Mythic Tournament observations.',limitations:['Raw run-by-run logs were not supplied.','Exact game build and complete test configuration were not supplied.','USER-PROVIDED observations are not independent proof of universal game behavior.']}};
const playerReview={...enemyReview,reviewedAt:'2026-12-09',canonical:{...enemyReview.canonical,claimId:'TEST-D02-PLAYER-TESTING',subject:'Mythic Tournament Fleet spawn schedule',claim:'The player reports Fleet spawns on waves W5 + 10n in the tested Mythic Tournament configuration.',verificationStatus:'USER-PROVIDED',evidence:'The owner-provided report describes repeated observations; no raw run-by-run logs were supplied.'}};
const playerClaim=buildCanonicalClaimFromReviewedSourceEvidence(playerEnv,playerReview);
assert.equal(playerClaim.verificationStatus,'USER-PROVIDED');
assert.equal(playerClaim.provenance[0].sourceType,'PLAYER_TESTING');
assert.equal(playerClaim.provenance[0].sourceId,'player-testing-report');

const followupBatch={
  format:'SAMANTHA_GKB_REVIEWED_SOURCE_FOLLOWUP_BATCH',
  formatVersion:1,
  batches:[{
    domainNumber:2,domainId:'enemies',key:'test-d02',
    publishAuthorization:{
      format:'SAMANTHA_GKB_EXPLICIT_PUBLISH_AUTHORIZATION',formatVersion:1,
      branch:'GKB',batchKey:'test-d02',claimCount:1,claimIds:['TEST-D02-FLEET-EXT']
    },
    records:[{envelope:enemyEnv,review:enemyReview}]
  }]
};
const generalizedPreview=buildReviewedExternalSourceBatchPreview(followupBatch,{batchKey:'test-d02'});
assert.equal(generalizedPreview.format,'SAMANTHA_GKB_REVIEWED_SOURCE_EVIDENCE_PREVIEW');
assert.equal(generalizedPreview.sourceApprovedCount,1);
assert.equal(generalizedPreview.sourceBatchKey,'test-d02');
assert.equal(generalizedPreview.claims[0].claimId,'TEST-D02-FLEET-EXT');
assert.equal(generalizedPreview.claims[0].domain,'enemies');
assert.throws(()=>buildReviewedExternalSourceBatchPreview(followupBatch,{batchKey:'missing'}),/exactly one/);
assert.throws(()=>buildReviewedExternalSourceBatchPreview(followupBatch,{batchKey:'test-d02-wrong'}),/exactly one/);
assert.throws(()=>buildReviewedExternalSourceBatchPreview({...followupBatch,batches:[{...followupBatch.batches[0],publishAuthorization:{...followupBatch.batches[0].publishAuthorization,branch:'main'}}]},{batchKey:'test-d02'}),/explicit GKB/);

fs.rmSync(tmp,{recursive:true,force:true});console.log(JSON.stringify({test:'Reviewed Source Claim',status:'PASSED',versionScoped:true,publisher:true}));
