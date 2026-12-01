import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {checkGreEvidenceLinks} from '../adapter/gre-evidence-link-check.mjs';

const here=path.dirname(fileURLToPath(import.meta.url));
const input=path.resolve(here,'../staging/gre-domain-02-enemies/TestAccount-8991fb9b/candidate-claims/gre-staging.json');
const envelope=JSON.parse(fs.readFileSync(input,'utf8'));
const report=checkGreEvidenceLinks(envelope);
assert.equal(report.counts.claims,7);
assert.equal(report.counts.evidence,7);
assert.equal(report.counts.linked,7,JSON.stringify(report.records,null,2));
assert.equal(report.counts.partial,0);
assert.equal(report.counts.unresolved,0);
assert.ok(report.records.every(record=>record.status==='TRACEABLE_WITH_MANUAL_SEMANTIC_REVIEW'));

const missingSection=structuredClone(envelope);
missingSection.records[0].evidence=['GRE Audit 03, section 99: missing. Type #317.'];
const missingReport=checkGreEvidenceLinks(missingSection);
assert.equal(missingReport.records[0].evidence[0].status,'UNRESOLVED');

const missingType=structuredClone(envelope);
missingType.records[0].evidence=['GRE Audit 03, section 2: declaration. Type #999.'];
assert.equal(checkGreEvidenceLinks(missingType).records[0].evidence[0].status,'PARTIAL');

const missingSubject=structuredClone(envelope);
missingSubject.records[0].subject='NonexistentSubject';
assert.equal(checkGreEvidenceLinks(missingSubject).records[0].evidence[0].status,'PARTIAL');

const unparseable=structuredClone(envelope);
unparseable.records[0].evidence=['General note without section/type locator'];
assert.equal(checkGreEvidenceLinks(unparseable).records[0].evidence[0].status,'MANUAL_REVIEW_REQUIRED');

assert.match(report.note,/does not mean.*semantically proves/i);
console.log(JSON.stringify({test:'GRE evidence link checker',status:'PASSED',claims:report.counts.claims,evidence:report.counts.evidence,linked:report.counts.linked,checks:['source and section locator','type index','subject and technical term overlap','missing section','missing type','missing subject','unparseable locator','semantic review boundary']},null,2));
