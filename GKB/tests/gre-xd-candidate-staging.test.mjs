import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {buildGreControlledImportPreview} from '../adapter/gre-controlled-import-preview.mjs';
import {renderGreReviewPacket,summarizeGreReviewQueue} from '../adapter/gre-review.mjs';
import {buildCanonicalClaimFromReviewedGreRecord} from '../adapter/gre-reviewed-claim-normalizer.mjs';

const here=path.dirname(fileURLToPath(import.meta.url));
const root=path.resolve(here,'..');
const require=createRequire(new URL('../runtime/package.json',import.meta.url));
const Ajv2020=require('ajv/dist/2020.js').default;
const schema=JSON.parse(fs.readFileSync(path.join(root,'schema/gre-staging.schema.json'),'utf8'));
const validate=new Ajv2020({allErrors:true,strict:true,validateFormats:false}).compile(schema);
const staging=JSON.parse(fs.readFileSync(path.join(root,'staging/gre-xd-candidates/xd-candidate-staging.json'),'utf8'));

assert.equal(validate(staging),true,JSON.stringify(validate.errors,null,2));
assert.equal(staging.sourceSnapshot.branch,'TestAccount');
assert.equal(staging.sourceSnapshot.commit,'74e7fd6b24fdc4e140328f9d3d08c3eb05d2b94f');
assert.equal(staging.records.length,3);
assert.equal(staging.sources.length,1);
assert.equal(new Set(staging.records.map(x=>x.sourceClaimId)).size,3);
assert.equal(new Set(staging.records.map(x=>x.stagingId)).size,3);

const expected=[
 ['GKB-CANDIDATE-XD-001','game-fundamentals'],
 ['GKB-CANDIDATE-XD-002','strategies-and-build-interactions'],
 ['GKB-CANDIDATE-XD-003','modules']
];
for(let i=0;i<expected.length;i++){
 const record=staging.records[i];
 assert.equal(record.sourceClaimId,expected[i][0]);
 assert.equal(record.domainCandidate,expected[i][1]);
 assert.equal(record.classificationCandidate,'OBJECTIVE');
 assert.equal(record.sourceVerificationLabel.includes('VERIFIED'),true);
 assert.equal(record.provisionalVerificationStatus,'EXTERNAL-UNVERIFIED');
 assert.equal(record.reviewStatus,'PENDING_REVIEW');
 assert.equal(record.stagingStatus,'PENDING_REVIEW');
 assert.equal(record.sourceGameVersion,'UNKNOWN');
 assert.equal(record.sourceMetadataVersion,'v39');
 assert.equal(record.resolvedSources.length,1);
 assert.equal(record.resolvedSources[0].sourceType,'UNKNOWN');
 assert.ok(record.sourceRecord.rawMarkdown.length>0);
 assert.deepEqual(record.sourceConflictIds,[]);
 assert.deepEqual(record.relatedSourceClaimIds,[]);
}

const preview=buildGreControlledImportPreview({staging,decisions:[]});
assert.equal(preview.approvedCount,0);
assert.equal(preview.pendingCount,3);
assert.equal(preview.canonicalWrites,0);
assert.equal(preview.automaticApprovals,0);
assert.deepEqual(preview.claims,[]);

const queue=summarizeGreReviewQueue(staging,[]);
assert.equal(queue.length,3);
assert.ok(queue.every(x=>x.decision==='PENDING'));
const packet=renderGreReviewPacket(staging,[]);
for(const [id] of expected)assert.ok(packet.includes(id));
assert.ok(packet.includes('EXTERNAL-UNVERIFIED'));

const syntheticReview={
 stagingRecordId:staging.records[0].stagingId,decision:'APPROVE',
 reviewer:'SYNTHETIC TEST ONLY',reviewedAt:'2026-11-29',
 canonical:{
  claimId:'SYNTHETIC-XD-001',domain:'game-fundamentals',
  subject:staging.records[0].subject,claim:staging.records[0].claimText,
  classification:'OBJECTIVE',verificationStatus:'EXTERNAL-UNVERIFIED',
  applicableGameVersion:null,evidence:staging.records[0].evidence.join('\n'),
  relationships:[],limitations:staging.records[0].limitations
 }
};
const syntheticClaim=buildCanonicalClaimFromReviewedGreRecord(staging.records[0],syntheticReview);
assert.equal(syntheticClaim.verificationStatus,'EXTERNAL-UNVERIFIED');
assert.equal(syntheticClaim.applicableGameVersion,null);
assert.equal(syntheticClaim.relationships.length,0);
assert.equal(syntheticClaim.provenance.length,1);
assert.equal(syntheticClaim.provenance[0].sourceType,'UNKNOWN');
assert.equal(syntheticClaim.provenance[0].sourceVersion,'GRE metadata format v39');
assert.equal(syntheticClaim.provenance[0].retrievedAt,'2026-11-29');
assert.equal(syntheticClaim.provenance[0].publicationDate,null);

console.log(JSON.stringify({
 test:'GRE cross-domain candidate staging integration',status:'PASSED',
 candidates:staging.records.length,sourceRecords:staging.sources.length,
 syntheticCanonicalPreview:'PASSED',pending:preview.pendingCount,
 canonicalWrites:preview.canonicalWrites,automaticApprovals:preview.automaticApprovals,
 relationshipsAsserted:0
},null,2));
