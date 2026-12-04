import test from 'node:test';
import assert from 'node:assert/strict';
import { traverseRelationships } from './relationship-traversal.mjs';

function makeProvider(records) {
  const byId = new Map(records.map(record => [record.claimId, record]));
  return {
    async getClaimsByIds(ids) { return ids.map(id => byId.get(id)).filter(Boolean); },
    async findIncomingClaims(ids) {
      return [...byId.values()].filter(record =>
        (record.relationships ?? []).some(edge => ids.includes(edge.targetClaimId)));
    },
    async getConflictGroupMembers(ids) {
      return [...byId.values()].filter(record => ids.includes(record.conflict?.conflictId));
    }
  };
}
const claim = (claimId, relationships = [], extra = {}) => ({
  claimId, domain: 'test', subject: claimId, claim: 'Claim ' + claimId,
  classification: 'OBJECTIVE', verificationStatus: 'SOURCE-REPORTED',
  provenance: [{ sourceName: 'fixture', sourceReference: 'fixture://local' }],
  relationships, ...extra
});

test('supports multi-seed traversal and preserves complete records and unknown fields', async () => {
  const a = claim('A', [{ type: 'CAUSES', targetClaimId: 'B' }], {
    sourceRecord: { raw: true }, customUnknownField: { nested: 9 }
  });
  const b = claim('B', [{ type: 'AFFECTS', targetClaimId: 'C' }]);
  const c = claim('C');
  const result = await traverseRelationships({
    seedClaimIds: ['A', 'C'], provider: makeProvider([a, b, c]), direction: 'outgoing'
  });
  assert.deepEqual(result.claims.map(item => item.claimId), ['A', 'C', 'B']);
  assert.deepEqual(result.claims[0].sourceRecord, { raw: true });
  assert.deepEqual(result.claims[0].customUnknownField, { nested: 9 });
  assert.equal(result.parameters.maxDepth, 3);
});

test('supports incoming traversal without inventing reverse edges', async () => {
  const result = await traverseRelationships({
    seedClaimIds: ['B'],
    provider: makeProvider([
      claim('A', [{ type: 'CAUSES', targetClaimId: 'B' }]),
      claim('B')
    ]),
    direction: 'incoming'
  });
  assert.deepEqual(result.claims.map(item => item.claimId), ['B', 'A']);
  assert.deepEqual(result.claims[1].relationships, [{ type: 'CAUSES', targetClaimId: 'B' }]);
});

test('both direction traverses stored incoming and outgoing edges', async () => {
  const result = await traverseRelationships({
    seedClaimIds: ['B'],
    provider: makeProvider([
      claim('A', [{ type: 'CAUSES', targetClaimId: 'B' }]),
      claim('B', [{ type: 'AFFECTS', targetClaimId: 'C' }]),
      claim('C')
    ]),
    direction: 'both'
  });
  assert.deepEqual(new Set(result.claims.map(item => item.claimId)), new Set(['A', 'B', 'C']));
});

test('deduplicates and protects cycles', async () => {
  const result = await traverseRelationships({
    seedClaimIds: ['A'], provider: makeProvider([
      claim('A', [{ type: 'LINKS', targetClaimId: 'B' }]),
      claim('B', [{ type: 'LINKS', targetClaimId: 'A' }])
    ]), direction: 'both'
  });
  assert.equal(result.claims.length, 2);
});

test('includes conflict group members without choosing a winner', async () => {
  const result = await traverseRelationships({
    seedClaimIds: ['A'], provider: makeProvider([
      claim('A', [], { verificationStatus: 'CONFLICTING', conflict: {
        conflictId: 'C-1', status: 'OPEN', relatedClaimIds: ['B']
      } }),
      claim('B', [], { verificationStatus: 'CONFLICTING', conflict: {
        conflictId: 'C-1', status: 'OPEN', relatedClaimIds: ['A']
      } })
    ])
  });
  assert.equal(result.claims.length, 2);
  assert.deepEqual(result.conflicts, [{ conflictId: 'C-1', memberClaimIds: ['A', 'B'] }]);
  assert.equal(result.claims.some(item => item.winner === true), false);
});

test('reports missing relationship targets', async () => {
  const result = await traverseRelationships({
    seedClaimIds: ['A'],
    provider: makeProvider([claim('A', [{ type: 'REFERS_TO', targetClaimId: 'MISSING' }])]),
    direction: 'outgoing'
  });
  assert.equal(result.status, 'PARTIAL');
  assert.equal(result.missingReferences[0].targetClaimId, 'MISSING');
});

test('reports malformed relationships explicitly', async () => {
  const result = await traverseRelationships({
    seedClaimIds: ['A'],
    provider: makeProvider([claim('A', [{ type: 'BROKEN' }, null])]),
    direction: 'outgoing'
  });
  assert.equal(result.status, 'PARTIAL');
  assert.equal(result.warnings.filter(item => item.code === 'MALFORMED_RELATIONSHIP').length, 2);
});

test('enforces the 50-claim ceiling and reports truncation', async () => {
  const records = [claim('A', Array.from({ length: 60 }, (_, i) => ({
    type: 'LINKS', targetClaimId: 'N' + i
  }))), ...Array.from({ length: 60 }, (_, i) => claim('N' + i))];
  const result = await traverseRelationships({
    seedClaimIds: ['A'], provider: makeProvider(records), direction: 'outgoing'
  });
  assert.equal(result.claims.length, 50);
  assert.equal(result.limits.truncated, true);
  assert.equal(result.limits.truncationReason, 'MAX_CLAIMS_REACHED');
});

test('rejects invalid seed, direction, and depth boundaries', async () => {
  const provider = makeProvider([claim('A')]);
  await assert.rejects(() => traverseRelationships({ seedClaimIds: [], provider }), RangeError);
  await assert.rejects(() => traverseRelationships({ seedClaimIds: ['A', 'A'], provider }), RangeError);
  await assert.rejects(() => traverseRelationships({ seedClaimIds: ['A'], provider, direction: 'sideways' }), RangeError);
  await assert.rejects(() => traverseRelationships({ seedClaimIds: ['A'], provider, maxDepth: 4 }), RangeError);
});

test('does not mutate provider-owned canonical records', async () => {
  const original = claim('A', [{ type: 'LINKS', targetClaimId: 'B' }], { sourceRecord: { raw: 1 } });
  const before = structuredClone(original);
  await traverseRelationships({ seedClaimIds: ['A'], provider: makeProvider([original]) });
  assert.deepEqual(original, before);
});
