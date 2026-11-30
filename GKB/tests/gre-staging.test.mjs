import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {buildGreStaging,cleanDomain,findUnknownMetadataKeys} from '../adapter/gre-staging.mjs';
const require=createRequire(new URL('../runtime/package.json',import.meta.url));
const Ajv2020=require('ajv/dist/2020.js').default;
const here=path.dirname(fileURLToPath(import.meta.url));
const schema=JSON.parse(fs.readFileSync(path.resolve(here,'../schema/gre-staging.schema.json'),'utf8'));
const validateEnvelope=new Ajv2020({allErrors:true,strict:true,validateFormats:false}).compile(schema);
const snapshot=path.resolve(here,'../staging/gre-source-snapshot/TestAccount-b338cc2b');
const a=buildGreStaging({snapshotDir:snapshot,retrievedAt:'2026-11-27'});
const b=buildGreStaging({snapshotDir:snapshot,retrievedAt:'2026-11-27'});

assert.equal(a.report.status,'STAGED',JSON.stringify(a.report,null,2));
const envelope={format:a.format,formatVersion:a.formatVersion,sourceSnapshot:a.sourceSnapshot,sources:a.sources,records:a.records};
assert.equal(validateEnvelope(envelope),true,JSON.stringify(validateEnvelope.errors));
assert.equal(a.report.counts.claimsParsed,12);
assert.equal(a.report.counts.sourcesParsed,7);
assert.equal(a.report.counts.conflictsParsed,1);
assert.equal(a.report.counts.recordsStaged,13);
assert.equal(a.report.counts.automaticApprovals,0);
assert.equal(a.report.counts.canonicalWrites,0);
assert.ok(a.preIngestionMatchReport?.readOnly);
assert.equal(a.preIngestionMatchReport.summary.comparableCount+a.preIngestionMatchReport.summary.invalidOrUnsupportedCount,a.report.counts.claimsParsed, 'all GRE claims should be classified or explicitly reported as unsupported');
assert.ok(a.records.filter(x=>x.recordKind==='GRE_CLAIM'&&x.preIngestionMatch).every(x=>typeof x.preIngestionMatch.classification==='string'));
assert.deepEqual(a.report.counts.preIngestionMatchCounts,a.preIngestionMatchReport.summary.counts);
assert.equal(a.report.counts.pending,13);
assert.equal(a.report.unresolvedSourceReferences.length,0);
assert.equal(a.report.unresolvedConflictReferences.length,0);
assert.equal(a.report.unresolvedClaimConflictReferences.length,0);
assert.equal(a.report.counts.unresolvedClaimConflictReference,0);
assert.ok(a.records.filter(x=>x.recordKind==='GRE_CLAIM'&&x.sourceConflictIds.length).every(x=>x.resolvedConflicts.length===x.sourceConflictIds.length));
assert.equal(a.report.duplicateIds.length,0);
assert.equal(a.report.unmappedDomainRecords.length,0);
assert.deepEqual(a.records.map(x=>x.stagingId),b.records.map(x=>x.stagingId));

for(const record of a.records){
  assert.equal(record.reviewStatus,'PENDING_REVIEW');
  assert.equal(record.stagingStatus,'PENDING_REVIEW');
  assert.equal(record.provisionalVerificationStatus,'EXTERNAL-UNVERIFIED');
  assert.ok(record.sourceRecord.rawMarkdown.length>0);
}
const sdkClaim=a.records.find(x=>x.sourceClaimId==='CLM-D04-DR-001');
assert.equal(sdkClaim.sourceVerificationLabel,'`VERIFIED` (source-code statement only; not verified as live-game behavior)');
assert.equal(sdkClaim.sourceGameVersion,'UNKNOWN');
assert.equal(sdkClaim.sourceSdkVersion,'thetowersdk@0.14.1');
const sdkSource=a.sources.find(x=>x.sourceId==='SRC-SDK-THETOWERSDK-0141');
assert.equal(sdkSource.sourceVersion,'thetowersdk@0.14.1');
const spaceDisplacer=a.records.find(x=>x.sourceClaimId==='CLM-D04-LM-001');
assert.deepEqual(spaceDisplacer.sourceReferences,['SRC-SDK-THETOWERSDK-0141','SRC-TOWERLOOP-SPACE-DISPLACER-V29-1-3']);
assert.equal(sdkClaim.domainCandidate,'combat-mechanics');
assert.equal(sdkClaim.sourceReferences[0],'SRC-SDK-THETOWERSDK-0141');
const multiDomain=a.records.find(x=>x.sourceClaimId==='CLM-D04-DR-006');
assert.deepEqual(multiDomain.domainCandidates,['combat-mechanics','enemies']);
assert.equal(multiDomain.sourceMetadataVersion,'v39');
assert.equal(multiDomain.sourceGameVersion,'UNKNOWN');
const metadataSource=a.sources.find(x=>x.sourceId==='SRC-GRE-METADATA-V39');
assert.equal(metadataSource.metadataFormatVersion,'v39');
assert.match(metadataSource.sourceRecord.rawMarkdown,/not a game release version/);
assert.equal(multiDomain.domainCandidate,null);

const conflict=a.records.find(x=>x.recordKind==='GRE_CONFLICT');
assert.equal(conflict.sourceConflictId,'CNF-D04-DR-001');
assert.equal(conflict.conflictState,'OPEN — source disagreement preserved');
assert.ok(!conflict.sourceConflictId.includes('`'));
assert.deepEqual(new Set(conflict.relatedSourceClaimIds),new Set([
  'CLM-D04-DR-001','CLM-D04-DR-003','CLM-D04-DR-004','CLM-D04-DR-005'
]));
assert.ok(a.reviewQueue.records.every(x=>x.decision==='PENDING'&&x.canonical===null));
assert.ok(a.reviewQueue.records.every(x=>x.sourceContext.sourceRecord.rawMarkdown));

const unknownHeader=[
  '# Claim — future metadata fixture',
  '',
  '- Claim ID: `CLM-TEST-001`',
  '- Future metadata field: preserve me',
  '',
  '## Evidence',
  '- Example'
].join('\n');
assert.deepEqual(findUnknownMetadataKeys(unknownHeader,['Claim ID']),['Future metadata field']);
assert.match(unknownHeader,/Future metadata field: preserve me/);
assert.deepEqual(cleanDomain('`11 — Bots`'),{label:'11 Bots',id:'bots'});
assert.deepEqual(cleanDomain('`12 — Guardians`'),{label:'12 Guardians',id:'guardians'});
assert.equal(cleanDomain('`11 — Unknown`'),null);

const tamperDir=fs.mkdtempSync(path.join(os.tmpdir(),'samantha-gre-snapshot-'));
const tamperedSnapshot=path.join(tamperDir,'tampered');
fs.cpSync(snapshot,tamperedSnapshot,{recursive:true});
const firstClaim=fs.readdirSync(path.join(tamperedSnapshot,'claims')).filter(name=>name.endsWith('.md')).sort()[0];
fs.appendFileSync(path.join(tamperedSnapshot,'claims',firstClaim),'\n- Tampered after snapshot pin\n');
assert.throws(()=>buildGreStaging({snapshotDir:tamperedSnapshot,retrievedAt:'2026-11-27'}),/snapshot file integrity mismatch/);
const missingManifest=path.join(tamperDir,'missing-manifest');
fs.cpSync(snapshot,missingManifest,{recursive:true});
fs.unlinkSync(path.join(missingManifest,'snapshot-manifest.json'));
assert.throws(()=>buildGreStaging({snapshotDir:missingManifest,retrievedAt:'2026-11-27'}),/manifest is missing/);
const wrongManifest=path.join(tamperDir,'wrong-manifest');
fs.cpSync(snapshot,wrongManifest,{recursive:true});
const manifestPath=path.join(wrongManifest,'snapshot-manifest.json');
const manifest=JSON.parse(fs.readFileSync(manifestPath,'utf8'));
manifest.commit='0000000000000000000000000000000000000000';
fs.writeFileSync(manifestPath,JSON.stringify(manifest,null,2)+'\n');
assert.throws(()=>buildGreStaging({snapshotDir:wrongManifest,retrievedAt:'2026-11-27'}),/manifest identity mismatch/);
assert.throws(()=>buildGreStaging({snapshotDir:snapshot,retrievedAt:'2026-02-30'}),/real YYYY-MM-DD date/);
fs.rmSync(tamperDir,{recursive:true,force:true});

console.log(JSON.stringify({test:'GRE staging adapter',status:'PASSED',claims:a.report.counts.claimsParsed,sources:a.report.counts.sourcesParsed,conflicts:a.report.counts.conflictsParsed,staged:a.report.counts.recordsStaged,pending:a.report.counts.pending,canonicalWrites:0,automaticApprovals:0},null,2));
