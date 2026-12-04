import test from 'node:test';
import assert from 'node:assert/strict';
import { createRelRuntimeCaller } from './rel-runtime-caller.mjs';

const SHA_A = 'a'.repeat(40);
const SHA_B = 'b'.repeat(40);
const records = [
  { claimId: 'A', domain: 'test', relationships: [{ type: 'LINKS', targetClaimId: 'B' }] },
  { claimId: 'B', domain: 'test', relationships: [] }
];

function makeSearch() {
  return ({ limit, offset }) => {
    const results = records.slice(offset, offset + limit);
    return {
      format: 'SAMANTHA_GKB_CANONICAL_SEARCH_RESULTS',
      formatVersion: 1,
      offset,
      totalMatches: records.length,
      returnedCount: results.length,
      hasMore: offset + results.length < records.length,
      nextOffset: offset + results.length,
      results
    };
  };
}

function harness({ maxSnapshotAgeMs = 100, initialRevision = SHA_A } = {}) {
  let revision = initialRevision;
  let clock = 1000;
  let loads = 0;
  const caller = createRelRuntimeCaller({
    getCurrentGkbRevision: async () => revision,
    loadGkbRuntime: async ({ revision: requested }) => {
      loads += 1;
      return { revision: requested, searchCanonicalClaims: makeSearch(), domainsRoot: '/fixture/GKB/domains' };
    },
    maxSnapshotAgeMs,
    pageSize: 1,
    now: () => clock
  });
  return {
    caller,
    setRevision(value) { revision = value; },
    advance(ms) { clock += ms; },
    getLoads() { return loads; }
  };
}

test('loads one snapshot and reuses it while revision and TTL remain valid', async () => {
  const h = harness();
  const first = await h.caller.invoke({ seedClaimIds: ['A'], direction: 'outgoing' });
  const second = await h.caller.invoke({ seedClaimIds: ['A'], direction: 'outgoing' });
  assert.equal(h.getLoads(), 1);
  assert.equal(first.runtime.gkbRevision, SHA_A);
  assert.equal(second.runtime.refreshReason, 'INITIAL_LOAD');
  assert.equal(second.result.claims.length, 2);
});

test('refreshes immediately when the GKB branch HEAD changes', async () => {
  const h = harness();
  await h.caller.invoke({ seedClaimIds: ['A'] });
  h.setRevision(SHA_B);
  const result = await h.caller.invoke({ seedClaimIds: ['A'] });
  assert.equal(h.getLoads(), 2);
  assert.equal(result.runtime.gkbRevision, SHA_B);
  assert.equal(result.runtime.refreshReason, 'GKB_HEAD_CHANGED');
});

test('refreshes when the maximum snapshot age expires', async () => {
  const h = harness({ maxSnapshotAgeMs: 50 });
  await h.caller.invoke({ seedClaimIds: ['A'] });
  h.advance(50);
  const result = await h.caller.invoke({ seedClaimIds: ['A'] });
  assert.equal(h.getLoads(), 2);
  assert.equal(result.runtime.refreshReason, 'TTL_EXPIRED');
});

test('supports explicit refresh independent of TTL', async () => {
  const h = harness();
  await h.caller.invoke({ seedClaimIds: ['A'] });
  const refreshed = await h.caller.refreshSnapshot();
  assert.equal(h.getLoads(), 2);
  assert.equal(refreshed.revision, SHA_A);
});

test('fails closed if the loaded GKB checkout is not the requested commit', async () => {
  const caller = createRelRuntimeCaller({
    getCurrentGkbRevision: async () => SHA_A,
    loadGkbRuntime: async () => ({
      revision: SHA_B, searchCanonicalClaims: makeSearch(), domainsRoot: '/fixture/GKB/domains'
    })
  });
  await assert.rejects(() => caller.invoke({ seedClaimIds: ['A'] }), /does not match/);
});

test('fails closed when GitHub HEAD cannot be resolved', async () => {
  const caller = createRelRuntimeCaller({
    getCurrentGkbRevision: async () => null,
    loadGkbRuntime: async () => {
      throw new Error('must not load without a verified revision');
    }
  });
  await assert.rejects(() => caller.invoke({ seedClaimIds: ['A'] }), /Git commit SHA/);
});

test('forceRefresh replaces the cached provider snapshot', async () => {
  const h = harness();
  await h.caller.invoke({ seedClaimIds: ['A'] });
  const result = await h.caller.invoke({ seedClaimIds: ['A'], forceRefresh: true });
  assert.equal(h.getLoads(), 2);
  assert.equal(result.runtime.refreshReason, 'FORCED');
});


test('releases the exact-revision checkout after the provider snapshot is materialized', async () => {
  let cleanups = 0;
  const caller = createRelRuntimeCaller({
    getCurrentGkbRevision: async () => SHA_A,
    loadGkbRuntime: async ({ revision }) => ({
      revision,
      searchCanonicalClaims: makeSearch(),
      domainsRoot: '/fixture/GKB/domains',
      cleanup: async () => { cleanups += 1; }
    })
  });
  await caller.invoke({ seedClaimIds: ['A'], direction: 'outgoing' });
  assert.equal(cleanups, 1);
});

test('releases the exact-revision checkout when snapshot materialization fails', async () => {
  let cleanups = 0;
  const caller = createRelRuntimeCaller({
    getCurrentGkbRevision: async () => SHA_A,
    loadGkbRuntime: async ({ revision }) => ({
      revision,
      searchCanonicalClaims: () => { throw new Error('synthetic GKB read failure'); },
      domainsRoot: '/fixture/GKB/domains',
      cleanup: async () => { cleanups += 1; }
    })
  });
  await assert.rejects(() => caller.invoke({ seedClaimIds: ['A'] }), /synthetic GKB read failure/);
  assert.equal(cleanups, 1);
});
