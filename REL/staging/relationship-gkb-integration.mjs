import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { searchCanonicalClaims } from '../../gkb-source/GKB/adapter/canonical-search.mjs';
import { createCanonicalGkbProvider } from './gkb-canonical-provider.mjs';
import { traverseRelationships } from './relationship-traversal.mjs';
import { createRelRuntimeCaller } from './rel-runtime-caller.mjs';

const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'samantha-rel-gkb-integration-'));
const domainsRoot = path.join(temporary, 'domains');
const stagingRoot = path.join(temporary, 'staging');
const base = {
  domain: 'enemies',
  classification: 'OBJECTIVE',
  verificationStatus: 'EXTERNAL-UNVERIFIED',
  applicableGameVersion: 'v28.3',
  provenance: [{
    sourceType: 'COMMUNITY',
    sourceName: 'REL integration fixture',
    sourceReference: 'fixture://rel-gkb-integration',
    sourceVersion: 'fixture-1',
    publicationDate: null,
    retrievedAt: '2026-12-04',
    evidence: 'Synthetic integration fixture only.',
    limitations: ['Not evidence of game behavior.']
  }]
};

function writeClaim(id, extra = {}) {
  const directory = path.join(domainsRoot, 'enemies', 'claims');
  fs.mkdirSync(directory, { recursive: true });
  const record = {
    ...base,
    claimId: id,
    subject: 'Integration fixture ' + id,
    claim: 'Synthetic claim ' + id,
    ...extra
  };
  const file = path.join(directory, id + '.json');
  fs.writeFileSync(file, JSON.stringify(record, null, 2));
  return { file, record };
}

const a = writeClaim('REL-INT-A', {
  relationships: [
    { type: 'GATES', targetClaimId: 'REL-INT-B' },
    { type: 'SCALES', targetClaimId: 'REL-INT-MISSING' }
  ],
  sourceRecord: { rawPayload: { original: true, nestedUnknown: 73 } },
  unknownTopLevelField: { retain: ['all', 'values'] }
});
const b = writeClaim('REL-INT-B', {
  relationships: [{ type: 'CAPS', targetClaimId: 'REL-INT-C' }],
  conflict: {
    conflictId: 'REL-INT-CONFLICT-1',
    relatedClaimIds: ['REL-INT-X', 'REL-INT-CONFLICT-MISSING'],
    status: 'OPEN',
    note: 'Keep both source claims.'
  }
});
const c = writeClaim('REL-INT-C', {
  relationships: [{ type: 'DERIVED_FROM', targetClaimId: 'REL-INT-A' }]
});
const d = writeClaim('REL-INT-D', {
  relationships: [{ type: 'APPLIED_BEFORE', targetClaimId: 'REL-INT-B' }]
});
const x = writeClaim('REL-INT-X', {
  verificationStatus: 'CONFLICTING',
  conflict: {
    conflictId: 'REL-INT-CONFLICT-1',
    relatedClaimIds: ['REL-INT-B'],
    status: 'OPEN',
    note: 'Alternative source claim.'
  }
});

fs.mkdirSync(stagingRoot, { recursive: true });
fs.writeFileSync(path.join(stagingRoot, 'not-canonical.json'), JSON.stringify({
  claimId: 'REL-STAGED-NOT-CANONICAL', domain: 'enemies', subject: 'Staged',
  claim: 'Must never be returned by canonical retrieval.'
}));

const before = [a, b, c, d, x].map(item => fs.readFileSync(item.file, 'utf8'));

test('actual GKB canonical search is adapted as a paginated read-only REL provider', async () => {
  const provider = createCanonicalGkbProvider({
    searchCanonicalClaims,
    domainsRoot,
    pageSize: 2
  });

  const snapshot = await provider.getSnapshotInfo();
  assert.equal(snapshot.source, 'GKB_CANONICAL_SEARCH');
  assert.equal(snapshot.totalCanonicalClaims, 5);
  assert.equal(snapshot.pageSize, 2);

  const fetched = await provider.getClaimsByIds(['REL-INT-B', 'REL-INT-A', 'DOES-NOT-EXIST']);
  assert.deepEqual(fetched.map(item => item.claimId), ['REL-INT-B', 'REL-INT-A']);
  assert.deepEqual(fetched[1].sourceRecord, a.record.sourceRecord);
  assert.deepEqual(fetched[1].unknownTopLevelField, a.record.unknownTopLevelField);
  assert.deepEqual(fetched[1].provenance, a.record.provenance);

  const incoming = await provider.findIncomingClaims(['REL-INT-B']);
  assert.deepEqual(new Set(incoming.map(item => item.claimId)),
    new Set(['REL-INT-A', 'REL-INT-D']));

  const conflictMembers = await provider.getConflictGroupMembers(['REL-INT-CONFLICT-1']);
  assert.deepEqual(new Set(conflictMembers.map(item => item.claimId)),
    new Set(['REL-INT-B', 'REL-INT-X']));

  const everyRecord = await provider.getClaimsByIds([
    'REL-INT-A', 'REL-INT-B', 'REL-INT-C', 'REL-INT-D', 'REL-INT-X',
    'REL-STAGED-NOT-CANONICAL'
  ]);
  assert.equal(everyRecord.length, 5, 'staging records are excluded by GKB canonical search');
});

test('REL traversal runs end-to-end against the actual GKB canonical-search adapter', async () => {
  const provider = createCanonicalGkbProvider({
    searchCanonicalClaims,
    domainsRoot,
    pageSize: 2
  });
  const result = await traverseRelationships({
    seedClaimIds: ['REL-INT-B'],
    provider,
    direction: 'both',
    maxDepth: 2,
    maxClaims: 50
  });

  const ids = new Set(result.claims.map(item => item.claimId));
  for (const id of ['REL-INT-A', 'REL-INT-B', 'REL-INT-C', 'REL-INT-D', 'REL-INT-X']) {
    assert.ok(ids.has(id), 'expected canonical claim ' + id);
  }
  assert.equal(ids.has('REL-STAGED-NOT-CANONICAL'), false);
  assert.equal(result.status, 'PARTIAL');
  assert.ok(result.missingReferences.some(item =>
    item.targetClaimId === 'REL-INT-MISSING' && item.claimId === 'REL-INT-A'));
  assert.ok(result.missingReferences.some(item =>
    item.targetClaimId === 'REL-INT-CONFLICT-MISSING' && item.direction === 'conflict'));
  assert.deepEqual(
    result.claims.find(item => item.claimId === 'REL-INT-A').sourceRecord,
    a.record.sourceRecord
  );
  assert.deepEqual(
    result.claims.find(item => item.claimId === 'REL-INT-A').unknownTopLevelField,
    a.record.unknownTopLevelField
  );
  assert.deepEqual(result.conflicts, [{
    conflictId: 'REL-INT-CONFLICT-1',
    memberClaimIds: ['REL-INT-B', 'REL-INT-X']
  }]);
});

test('GKB canonical records are not mutated by provider or REL traversal', async () => {
  const provider = createCanonicalGkbProvider({ searchCanonicalClaims, domainsRoot, pageSize: 2 });
  await traverseRelationships({
    seedClaimIds: ['REL-INT-B'],
    provider,
    direction: 'both'
  });
  const after = [a, b, c, d, x].map(item => fs.readFileSync(item.file, 'utf8'));
  assert.deepEqual(after, before);
});


test('revision-aware runtime caller invokes REL through the actual GKB canonical-search module', async () => {
  const gkbRevision = 'e0edb39b562f510e51ba25f79dde5cca84fbf760';
  const caller = createRelRuntimeCaller({
    getCurrentGkbRevision: async () => gkbRevision,
    loadGkbRuntime: async ({ revision }) => ({
      revision,
      searchCanonicalClaims,
      domainsRoot
    }),
    maxSnapshotAgeMs: 60_000,
    pageSize: 2
  });

  const response = await caller.invoke({
    seedClaimIds: ['REL-INT-A'],
    direction: 'both',
    maxDepth: 2
  });

  assert.equal(response.format, 'SAMANTHA_REL_RUNTIME_RESPONSE');
  assert.equal(response.runtime.gkbRevision, gkbRevision);
  assert.equal(response.runtime.refreshReason, 'INITIAL_LOAD');
  assert.equal(response.runtime.providerSnapshot.totalCanonicalClaims, 5);
  assert.ok(response.result.claims.some(record => record.claimId === 'REL-INT-B'));
  assert.equal(response.result.claims.some(record =>
    record.claimId === 'REL-STAGED-NOT-CANONICAL'), false);
});
