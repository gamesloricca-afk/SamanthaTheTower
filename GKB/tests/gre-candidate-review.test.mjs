import assert from 'node:assert/strict';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {validateGreCandidateEnvelope} from '../adapter/gre-candidate-review.mjs';

const here=path.dirname(fileURLToPath(import.meta.url));
const input=path.resolve(here,'../staging/gre-domain-02-enemies/TestAccount-8991fb9b/candidate-claims/gre-staging.json');
const envelope=JSON.parse(fs.readFileSync(input,'utf8'));
const report=validateGreCandidateEnvelope(envelope);
assert.notEqual(report.status,'NEEDS_ATTENTION',JSON.stringify(report.issues,null,2));
assert.equal(report.metrics.claims,6);
assert.equal(report.metrics.sources,2);
assert.equal(report.decisionsCreated,0);
assert.equal(report.automaticApprovals,0);
assert.equal(report.automaticRejections,0);
assert.equal(report.canonicalWrites,0);

const missingSource=structuredClone(envelope);
missingSource.records[0].sourceReferences=['SRC-MISSING'];
assert.ok(validateGreCandidateEnvelope(missingSource).issues.some(x=>x.code==='SOURCE_REFERENCE_UNRESOLVED'));

const duplicate=structuredClone(envelope);
duplicate.records[1].sourceClaimId=duplicate.records[0].sourceClaimId;
assert.ok(validateGreCandidateEnvelope(duplicate).issues.some(x=>x.code==='DUPLICATE_CLAIM_IDS'));

const badHash=structuredClone(envelope);
badHash.records[0].resolvedSources[0].binaryIdentitySha256='0'.repeat(64);
assert.ok(validateGreCandidateEnvelope(badHash).issues.some(x=>x.code==='BINARY_IDENTITY_MISMATCH'));

const autoVerified=structuredClone(envelope);
autoVerified.records[0].provisionalVerificationStatus='VERIFIED';
assert.ok(validateGreCandidateEnvelope(autoVerified).issues.some(x=>x.code==='AUTO_VERIFIED_CANDIDATE'));

const unknown=structuredClone(envelope);
unknown.records[0].futureField={keep:true};
const unknownReport=validateGreCandidateEnvelope(unknown);
assert.ok(unknownReport.issues.some(x=>x.code==='UNKNOWN_CANDIDATE_FIELD'));
assert.equal(unknown.records[0].futureField.keep,true,'unknown fields are not mutated or discarded');

console.log(JSON.stringify({test:'GRE candidate structural review',status:'PASSED',claims:report.metrics.claims,sources:report.metrics.sources,checks:['source references','duplicate IDs','binary identity consistency','no automatic VERIFIED','unknown field preservation','no decisions or canonical writes']},null,2));
