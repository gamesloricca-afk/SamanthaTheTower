import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {stageKnowledgeGraphAssertions} from '../adapter/sdk-assertion-staging.mjs';
import {importReviewedBatch} from '../adapter/controlled-import.mjs';
import {buildGreStaging} from '../adapter/gre-staging.mjs';
import {buildGreControlledImportPreview} from '../adapter/gre-controlled-import-preview.mjs';
import {publishCanonicalPreview} from '../adapter/canonical-publisher.mjs';

const here=path.dirname(fileURLToPath(import.meta.url));
const temporary=fs.mkdtempSync(path.join(os.tmpdir(),'samantha-canonical-publish-'));
const domainsRoot=path.join(temporary,'domains');
const registry={registryVersion:'1.0.0',gameVersion:'v25',sdk:{package:'thetowersdk',version:'0.14.1'},sources:[{id:'sdk-knowledge-graph'}]};
const node={id:'node.publish',claimType:'objective',assertions:[{
  subject:'enemy.fleet',predicate:'hasSeparateSupportSpawnCap',value:true,
  provenance:{origin:'wiki',readAgainstVersion:'v28.3',verifiedAt:'2026-11-27'}
}]};
const graph={schemaVersion:1,graphVersion:1,generatedFor:'2026-11-27',nodes:[node],edges:[]};
const staged=stageKnowledgeGraphAssertions(graph,{sdkVersion:'0.14.1',registry,retrievedAt:'2026-11-27'}).records;
const sdkDecision={
  stagingRecordId:staged[0].stagingId,decision:'APPROVE',reviewer:'synthetic-publisher-test',
  reviewedAt:'2026-11-27',note:'Synthetic test approval',
  canonical:{
    claimId:'TEST-PUBLISH-SDK-001',domain:'Enemies',subject:'enemy.fleet',
    claim:'Synthetic SDK claim for publisher tests.',classification:'OBJECTIVE',
    verificationStatus:'EXTERNAL-UNVERIFIED'
  }
};
const sdkPreview=importReviewedBatch({stagingRecords:staged,decisions:[sdkDecision]});
assert.equal(sdkPreview.format,'SAMANTHA_GKB_CONTROLLED_IMPORT_PREVIEW');

const first=publishCanonicalPreview({preview:sdkPreview,domainsRoot});
assert.deepEqual(first.summary,{created:1,skipped:0,rejected:0,exactSemanticDuplicatesRejected:0});
const sdkFile=path.join(domainsRoot,'enemies','claims','TEST-PUBLISH-SDK-001.json');
assert.ok(fs.existsSync(sdkFile));
const savedSdk=JSON.parse(fs.readFileSync(sdkFile,'utf8'));
assert.equal(savedSdk.domain,'enemies','registered domain labels normalize to canonical domain IDs');
assert.equal(savedSdk.verificationStatus,'EXTERNAL-UNVERIFIED','publishing does not promote verification');
assert.equal(savedSdk.sourceRecord.reviewDecision.reviewer,'synthetic-publisher-test');
assert.equal(savedSdk.sourceRecord.publisherDomainMapping.submittedDomain,'Enemies');

const repeated=publishCanonicalPreview({preview:sdkPreview,domainsRoot});
assert.deepEqual(repeated.summary,{created:0,skipped:1,rejected:0,exactSemanticDuplicatesRejected:0});
assert.equal(fs.readFileSync(sdkFile,'utf8'),JSON.stringify(savedSdk,null,2)+'\n','existing canonical file is not overwritten');
const semanticDuplicate=JSON.parse(JSON.stringify(sdkPreview));
semanticDuplicate.claims[0].claimId='TEST-PUBLISH-SDK-SEMANTIC-DUPLICATE';
semanticDuplicate.claims[0].sourceRecord.reviewDecision.canonical.claimId='TEST-PUBLISH-SDK-SEMANTIC-DUPLICATE';
const semanticDuplicateReport=publishCanonicalPreview({preview:semanticDuplicate,domainsRoot});
assert.equal(semanticDuplicateReport.summary.created,0);
assert.equal(semanticDuplicateReport.summary.rejected,1);
assert.equal(semanticDuplicateReport.summary.exactSemanticDuplicatesRejected,1);
assert.equal(semanticDuplicateReport.records[0].preIngestionMatch.classification,'EXACT_DUPLICATE');
assert.ok(!fs.existsSync(path.join(domainsRoot,'enemies','claims','TEST-PUBLISH-SDK-SEMANTIC-DUPLICATE.json')));

const tampered=JSON.parse(JSON.stringify(sdkPreview));
tampered.claims[0].claim='A modified claim not supported by the approval record.';
const tamperedReport=publishCanonicalPreview({preview:tampered,domainsRoot});
assert.equal(tamperedReport.summary.rejected,1);
assert.match(tamperedReport.records[0].reason,/differs from the claim rebuilt/);

const unapproved=JSON.parse(JSON.stringify(sdkPreview));
unapproved.claims[0].sourceRecord.reviewDecision.decision='DEFER';
const unapprovedReport=publishCanonicalPreview({preview:unapproved,domainsRoot});
assert.equal(unapprovedReport.summary.rejected,1);
assert.match(unapprovedReport.records[0].reason,/APPROVE/);

const duplicateBatch=JSON.parse(JSON.stringify(sdkPreview));
duplicateBatch.claims.push(JSON.parse(JSON.stringify(duplicateBatch.claims[0])));
duplicateBatch.importedCount=2;
const duplicateReport=publishCanonicalPreview({preview:duplicateBatch,domainsRoot});
assert.equal(duplicateReport.summary.rejected,2,'all duplicate IDs in one batch are rejected together');
assert.equal(fs.readdirSync(path.join(domainsRoot,'enemies','claims')).length,1);

const snapshot=path.resolve(here,'../staging/gre-source-snapshot/TestAccount-b338cc2b');
const greStaging=buildGreStaging({snapshotDir:snapshot,retrievedAt:'2026-11-27'});
const greRecord=greStaging.records.find(item=>item.recordKind==='GRE_CLAIM'&&item.sourceClaimId==='CLM-D04-DR-002');
const greDecision={
  stagingRecordId:greRecord.stagingId,decision:'APPROVE',reviewer:'synthetic-gre-publisher-test',
  reviewedAt:'2026-11-27',note:'Synthetic GRE approval',
  canonical:{
    claimId:'TEST-PUBLISH-GRE-001',domain:'combat-mechanics',subject:'synthetic.gre',
    claim:'Synthetic GRE claim for publisher tests.',classification:'OBJECTIVE',
    verificationStatus:'EXTERNAL-UNVERIFIED'
  }
};
const grePreview=buildGreControlledImportPreview({staging:greStaging,decisions:[greDecision]});
const greReport=publishCanonicalPreview({preview:grePreview,domainsRoot});
assert.deepEqual(greReport.summary,{created:1,skipped:0,rejected:0,exactSemanticDuplicatesRejected:0});
const greFile=path.join(domainsRoot,'combat-mechanics','claims','TEST-PUBLISH-GRE-001.json');
assert.ok(fs.existsSync(greFile));
assert.equal(JSON.parse(fs.readFileSync(greFile,'utf8')).sourceRecord.reviewDecision.reviewer,'synthetic-gre-publisher-test');

assert.throws(()=>publishCanonicalPreview({preview:{format:'UNKNOWN',formatVersion:1,claims:[]},domainsRoot}),/Unsupported preview format/);
assert.throws(()=>publishCanonicalPreview({preview:{...sdkPreview,importedCount:99},domainsRoot}),/claim count/);
assert.throws(()=>publishCanonicalPreview({preview:{...sdkPreview,claims:Array(26).fill(sdkPreview.claims[0]),importedCount:26},domainsRoot}),/limited to 25/);

fs.rmSync(temporary,{recursive:true,force:true});
console.log(JSON.stringify({
  test:'Samantha GKB Canonical Publisher',
  status:'PASSED',
  sdkPreviewPublishing:true,
  grePreviewPublishing:true,
  approvalRebuiltFromSource:true,
  schemaValidation:true,
  domainLabelNormalization:true,
  verificationStatusPreserved:true,
  noOverwrite:true,
  duplicateBatchRejectedTogether:true,
  tamperedPreviewRejected:true,
  unapprovedPreviewRejected:true,
  batchLimit:25
},null,2));
