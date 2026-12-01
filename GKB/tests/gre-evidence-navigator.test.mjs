import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  buildEvidenceIndex, searchEvidence, compareEvidenceConflict,
  formatEvidenceSearch, formatEvidenceConflict
} from '../adapter/gre-evidence-navigator.mjs';

const gre = {
  format: 'SAMANTHA_GKB_GRE_STAGING', formatVersion: 1,
  sourceSnapshot: { repository: 'example/repo', branch: 'TestAccount', commit: 'abc123', retrievedAt: '2026-11-28' },
  sources: [{ sourceId: 'SRC-B', sourceName: 'Community test B metadata', sourceTypeLabel: 'Forum', sourceReference: 'https://example.invalid/b', sourceVersion: 'post B', publicationDate: '2026-11-27', retrievedAt: '2026-11-28', authorOrMaintainer: 'Maintainer B', branchRef: 'main', inspectedCommit: 'commit-b', metadataFormatVersion: 'v2', license: 'MIT' }],
  records: [
    { recordKind: 'GRE_CLAIM', sourceClaimId: 'CLM-A', stagingId: 's-a', subject: 'Land Mine Stun',
      claimText: 'Land Mine Stun affects target X', claimType: 'OBJECTIVE', sourceVerificationLabel: 'UNVERIFIED',
      sourceReferences: ['SRC-A'], resolvedSources: [{ sourceId: 'SRC-A', sourceName: 'Community test A', sourceType: 'UNKNOWN', sourceReference: 'https://example.invalid/a', sourceVersion: 'post A', sourceTypeLabel: 'Reddit', authorOrMaintainer: 'Author A', gameVersion: 'v29', publicationDate: '2026-11-26', retrievedAt: '2026-11-28', branchRef: 'wiki-main', inspectedCommit: 'commit-a', metadataFormatVersion: 'v3', license: 'CC-BY-SA' }], sourceConflictIds: ['CNF-1'], domainCandidates: ['combat-mechanics'],
      sourceRecord: { relativePath: 'claims/CLM-A.md' }, sourceSnapshot: { retrievedAt: '2026-11-28' } },
    { recordKind: 'GRE_CLAIM', sourceClaimId: 'CLM-B', stagingId: 's-b', subject: 'Land Mine Stun',
      claimText: 'Land Mine Stun does not affect target X', claimType: 'SENTIMENT',
      sourceVerificationLabel: 'UNVERIFIED', sourceReferences: ['SRC-B'], sourceConflictIds: ['CNF-1'],
      domainCandidates: ['combat-mechanics'], sourceRecord: { relativePath: 'claims/CLM-B.md' } },
    { recordKind: 'GRE_CONFLICT', sourceConflictId: 'CNF-1', stagingId: 'c-1',
      subject: 'Land Mine Stun target interaction', conflictState: 'OPEN',
      relatedSourceClaimIds: ['CLM-A','CLM-B'], domainCandidates: ['combat-mechanics'],
      sourceRecord: { relativePath: 'conflicts/CNF-1.md' } }
  ]
};
const sdk = { records: [{
  stagingId: 'sdk-1', sourceNodeId: 'node-1', subject: 'Land Mine Stun',
  predicate: 'interacts_with', value: 'Target Y', classificationCandidate: 'OBJECTIVE',
  sourceVerification: 'unverified',
  sourceRecord: { sourceId: 'SDK-SRC-1', sourceName: 'SDK source' },
  provenance: { sdkPackage: 'thetowersdk', sdkVersion: '0.14.1', registryVersion: '1.0.0', sdkGraphVersion: 3, sdkSchemaVersion: 1, sdkGraphGeneratedFor: '2026-10-15', sdkReadAgainstVersion: 'v28.3.0', sdkVerifiedAt: '2026-10-15', rawOrigin: 'wiki', rawOrigins: [{ path: '$.origin', value: 'wiki' }], originMappingStatus: 'UNMAPPED_REQUIRES_REVIEW', retrievedAt: '2026-11-28' }
}]};
const sdkTriage = {
  generatedAt: '2026-11-28T00:00:00.000Z',
  report: {
    format: 'SAMANTHA_GKB_SDK_ASSERTION_TRIAGE',
    formatVersion: 1,
    inputAssertionCount: 1, autoTriagedCount: 0, manualReviewExceptionCount: 1,
    issueCounts: { SOURCE_ORIGIN_UNRESOLVED: 1 },
    mechanicsVerificationPerformed: false, canonicalClaimsCreated: 0, canonicalWrites: 0
  },
  records: [{
    stagingId: 'sdk-1', disposition: 'REVIEW_REQUIRED', manualReviewRequired: true,
    issues: ['SOURCE_ORIGIN_UNRESOLVED'], informational: []
  }]
};
// Explicit regression for empty resolvedSources fallback to sourceReferences.
const fallbackGre = structuredClone(gre);
fallbackGre.sources.push({ sourceId: 'SRC-A', sourceName: 'Fallback source from source map', sourceType: 'WIKI', sourceReference: 'https://example.invalid/fallback' });
fallbackGre.records[0].resolvedSources = [];
const fallbackIndex = buildEvidenceIndex({ greStaging: fallbackGre });
assert.equal(fallbackIndex.entries.find(entry => entry.evidenceId === 'GRE:CLM-A').sources[0].sourceName, 'Fallback source from source map');

const index = buildEvidenceIndex({ greStaging: gre, sdkAssertions: sdk, sdkTriage });
assert.equal(index.totalEvidenceRecords, 4);
assert.equal(index.counts.GRE_CLAIM, 2);
assert.equal(index.counts.GRE_CONFLICT, 1);
assert.equal(index.counts.THETOWERSDK_ASSERTION, 1);
assert.equal(index.sdkTriageSummary.manualReviewExceptionCount, 1);
assert.equal(index.sdkTriageSummary.matchedAssertionCount, 1);
assert.equal(index.sdkTriageSummary.missingTriageRecordCount, 0);
assert.equal(index.sdkTriageSummary.unmatchedTriageRecordCount, 0);
const sdkResult = searchEvidence(index, { query: 'source origin unresolved', sourceFamily: 'sdk' });
assert.equal(sdkResult.resultCount, 1);
assert.equal(sdkResult.results[0].manualReviewRequired, true);
assert.deepEqual(sdkResult.results[0].triageIssues, ['SOURCE_ORIGIN_UNRESOLVED']);
assert.equal(sdkResult.results[0].triageLinkStatus, 'MATCHED_BY_EXACT_STAGING_ID');
const linkageGap = buildEvidenceIndex({ sdkAssertions: { records: [...sdk.records, { ...sdk.records[0], stagingId: 'sdk-unmatched' }] }, sdkTriage });
assert.equal(linkageGap.sdkTriageSummary.missingTriageRecordCount, 1);
assert.equal(searchEvidence(linkageGap, { query: 'missing triage record', sourceFamily: 'sdk' }).resultCount, 1);
const sdkEvidence = index.entries.find(entry => entry.sourceFamily === 'THETOWERSDK_ASSERTION');
assert.equal(sdkEvidence.sdkVersion, '0.14.1');
assert.equal(sdkEvidence.registryVersion, '1.0.0');
assert.equal(sdkEvidence.sdkReadAgainstVersion, 'v28.3.0');
assert.equal(sdkEvidence.originMappingStatus, 'UNMAPPED_REQUIRES_REVIEW');
assert.deepEqual(sdkEvidence.rawOrigins, [{ path: '$.origin', value: 'wiki' }]);
assert.equal(searchEvidence(index, { query: 'land mine stun' }).resultCount, 4);
assert.equal(searchEvidence(index, { query: 'stun mine land' }).resultCount, 4, 'multi-word search is order independent');
assert.equal(searchEvidence(index, { query: 'maintainer b' }).resultCount, 1, 'search includes source provenance');
assert.equal(searchEvidence(index, { query: 'commit b' }).resultCount, 1, 'search includes inspected commit');
const sourceSearchText = formatEvidenceSearch(searchEvidence(index, { query: 'maintainer b' }));
assert.match(sourceSearchText, /Author\/maintainer: Maintainer B/);
assert.match(sourceSearchText, /Inspected commit: commit-b/);
const comparison = compareEvidenceConflict(index, 'CNF-1');
assert.equal(comparison.found, true);
assert.equal(comparison.statements.length, 2);
assert.deepEqual(comparison.unresolvedClaimIds, []);
assert.equal(comparison.statements[1].classification, 'SENTIMENT');
assert.equal(comparison.statements[0].verificationStatus, 'EXTERNAL-UNVERIFIED');
assert.equal(comparison.statements[0].sources.length, 1);
assert.ok(['SRC-A','SRC-B'].includes(comparison.statements[0].sources[0].sourceId));
assert.ok(comparison.statements.some(statement => statement.sources.some(source => source.sourceId === 'SRC-B' && source.sourceName === 'Community test B metadata')));
assert.match(comparison.comparisonPolicy, /No source is ranked/);
const limited = searchEvidence(index, { query: 'land mine stun', limit: 1 });
assert.equal(limited.resultCount, 1);
const capped = searchEvidence(index, { query: 'land mine stun', limit: 999 });
assert.equal(capped.limit, 500, 'per-page result cap remains 500');
const negativeOffset = searchEvidence(index, { query: 'land mine stun', offset: -10 });
assert.equal(negativeOffset.offset, 0, 'negative offsets are normalized to zero');
const textSearch = formatEvidenceSearch(sdkResult);
assert.match(textSearch, /Manual review: required/);
assert.match(textSearch, /SOURCE_ORIGIN_UNRESOLVED/);
assert.match(textSearch, /Samantha status: EXTERNAL-UNVERIFIED/);
const textConflict = formatEvidenceConflict(comparison, 'CNF-1');
assert.match(textConflict, /Separate source statements: 2/);
assert.match(textConflict, /No source is ranked and no winner is selected/);
assert.match(textConflict, /Land Mine Stun affects target X/);
assert.match(textConflict, /Land Mine Stun does not affect target X/);
assert.match(textConflict, /Classification: SENTIMENT/);
assert.match(textConflict, /Publication date: 2026-11-27/);
assert.match(textConflict, /Retrieved at: 2026-11-28/);
assert.match(textConflict, /Author\/maintainer: Maintainer B/);
assert.match(textConflict, /Inspected commit: commit-b/);
assert.match(textConflict, /Metadata format: v2/);
assert.match(textConflict, /License: MIT/);
assert.equal(searchEvidence(index, { query: 'land mine', sourceFamily: 'sdk' }).resultCount, 1);
assert.throws(() => buildEvidenceIndex({ greStaging: { format: 'wrong', records: [] } }), /Unsupported GRE staging format/);
assert.throws(() => buildEvidenceIndex({ sdkAssertions: sdk, sdkTriage: { format: 'wrong', records: [] } }), /Unsupported SDK triage format/);
assert.throws(() => buildEvidenceIndex({
  sdkAssertions: sdk,
  sdkTriage: { ...sdkTriage, records: [{ ...sdkTriage.records[0], stagingId: '' }] }
}), /require non-empty stagingId/);
assert.throws(() => buildEvidenceIndex({
  sdkAssertions: sdk,
  sdkTriage: { ...sdkTriage, report: { ...sdkTriage.report, inputAssertionCount: 2 } }
}), /report count does not match/);
// Integration check against the committed Domain 02 GRE staging export.
// This validates navigator ingestion and provenance lookup, not game behavior.
const realGrePath = new URL('../staging/gre-domain-02-enemies/TestAccount-8991fb9b/candidate-claims/gre-staging.json', import.meta.url);
const realGre = JSON.parse(readFileSync(realGrePath, 'utf8'));
const realIndex = buildEvidenceIndex({ greStaging: realGre });
const expectedRealClaims = realGre.records.filter(record => record.recordKind === 'GRE_CLAIM').length;
assert.equal(realIndex.counts.GRE_CLAIM, expectedRealClaims);
assert.equal(realIndex.counts.GRE_CONFLICT ?? 0, 0, 'this staging envelope contains claims only');
assert.equal(realIndex.totalEvidenceRecords, expectedRealClaims);
const realSourceSearch = searchEvidence(realIndex, { query: '8991fb9bcfbe309b4d41ec17b021886cec825e58' });
assert.equal(realSourceSearch.resultCount, expectedRealClaims, 'search finds all claims by inspected source commit');
assert.equal(realSourceSearch.results[0].verificationStatus, 'EXTERNAL-UNVERIFIED');
assert.equal(realSourceSearch.results[0].sources[0].sourceType, 'UNKNOWN');
assert.equal(realSourceSearch.results[0].sources[0].gameVersion, null, 'unknown game version remains unknown');
assert.equal(realSourceSearch.results[0].sources[0].metadataFormatVersion, 'v39');
assert.equal(realSourceSearch.results[0].sources[0].branchRef, 'TestAccount');
const realText = formatEvidenceSearch(realSourceSearch);
assert.match(realText, /Metadata format: v39/);
assert.match(realText, /Inspected commit: 8991fb9bcfbe309b4d41ec17b021886cec825e58/);
const firstPage = searchEvidence(realIndex, { query: 'v39', limit: 2, offset: 0 });
const secondPage = searchEvidence(realIndex, { query: 'v39', limit: 2, offset: 2 });
const thirdPage = searchEvidence(realIndex, { query: 'v39', limit: 2, offset: 4 });
const fourthPage = searchEvidence(realIndex, { query: 'v39', limit: 2, offset: 6 });
assert.equal(firstPage.totalMatches, expectedRealClaims);
assert.equal(firstPage.resultCount, 2);
assert.equal(firstPage.hasMore, true);
assert.equal(firstPage.nextOffset, 2);
assert.equal(secondPage.resultCount, 2);
assert.equal(secondPage.hasMore, true);
assert.equal(secondPage.nextOffset, 4);
assert.equal(thirdPage.resultCount, 2);
assert.equal(thirdPage.hasMore, true);
assert.equal(thirdPage.nextOffset, 6);
assert.equal(fourthPage.resultCount, 1);
assert.equal(fourthPage.hasMore, false);
assert.equal(fourthPage.nextOffset, null);
assert.equal(new Set([...firstPage.results, ...secondPage.results, ...thirdPage.results, ...fourthPage.results].map(record => record.evidenceId)).size, expectedRealClaims);

console.log(JSON.stringify({
  test: 'GRE cross-source evidence navigator',
  status: 'PASSED',
  indexed: index.totalEvidenceRecords,
  conflictStatementsKeptSeparate: comparison.statements.length,
  sdkManualReviewExceptionsIndexed: index.sdkTriageSummary.manualReviewExceptionCount,
  canonicalClaimsCreated: 0,
  canonicalWrites: 0
}, null, 2));
