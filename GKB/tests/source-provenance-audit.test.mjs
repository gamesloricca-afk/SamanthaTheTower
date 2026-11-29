import assert from 'node:assert/strict';
import { auditSourceProvenance } from '../adapter/source-provenance-audit.mjs';

const report = await auditSourceProvenance();
assert.equal(report.status, 'PASSED', JSON.stringify({ errors: report.errors, snapshotErrors: report.snapshotErrors }));
assert.equal(report.registry.schemaValid, true);
assert.ok(report.registry.sourceCount >= 5);
assert.equal(report.policy.sourcesRanked, false);
assert.equal(report.policy.winnerSelected, false);
assert.equal(report.policy.canonicalClaimsModified, false);
assert.ok(report.snapshots.count > 0);
assert.equal(report.snapshots.latest.pointerMatches, true);
assert.ok(Object.keys(report.snapshots.comparisonChangeCounts).length > 0);
assert.ok(report.warnings.some(item => item.code === 'SOURCE_METADATA_UNKNOWN'));
console.log(JSON.stringify({
  test: 'Samantha GKB Canonical Source and Provenance Audit',
  status: 'PASSED',
  sourceCount: report.registry.sourceCount,
  snapshotCount: report.snapshots.count,
  provenanceRecords: report.provenance.records,
  sourceIdsAlreadyLinked: report.provenance.linked,
  sourceIdGapsReported: report.provenance.missingSourceId,
  sourceSelectionDisabled: !report.policy.sourcesRanked && !report.policy.winnerSelected
}, null, 2));
