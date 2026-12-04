import { createCanonicalGkbProvider } from './gkb-canonical-provider.mjs';
import { traverseRelationships } from './relationship-traversal.mjs';

const DEFAULT_MAX_SNAPSHOT_AGE_MS = 5 * 60 * 1000;

function assertRevision(value, label) {
  if (typeof value !== 'string' || !/^[a-f0-9]{7,64}$/i.test(value)) {
    throw new TypeError(label + ' must be a Git commit SHA (7-64 hexadecimal characters)');
  }
}

function assertRuntime(runtime, expectedRevision) {
  if (!runtime || typeof runtime !== 'object') {
    throw new TypeError('loadGkbRuntime() must return a runtime descriptor');
  }
  assertRevision(runtime.revision, 'runtime.revision');
  if (runtime.revision.toLowerCase() !== expectedRevision.toLowerCase()) {
    throw new Error('GKB runtime revision does not match the current branch HEAD');
  }
  if (typeof runtime.searchCanonicalClaims !== 'function') {
    throw new TypeError('runtime.searchCanonicalClaims must be the GKB canonical-search function');
  }
  if (typeof runtime.domainsRoot !== 'string' || !runtime.domainsRoot.trim()) {
    throw new TypeError('runtime.domainsRoot must identify the canonical GKB domains directory');
  }
}

export function createRelRuntimeCaller({
  getCurrentGkbRevision,
  loadGkbRuntime,
  maxSnapshotAgeMs = DEFAULT_MAX_SNAPSHOT_AGE_MS,
  pageSize = 1000,
  now = () => Date.now()
} = {}) {
  if (typeof getCurrentGkbRevision !== 'function') {
    throw new TypeError('getCurrentGkbRevision must be an async GitHub HEAD resolver');
  }
  if (typeof loadGkbRuntime !== 'function') {
    throw new TypeError('loadGkbRuntime must load the GKB module and canonical data for a pinned revision');
  }
  if (!Number.isInteger(maxSnapshotAgeMs) || maxSnapshotAgeMs < 1) {
    throw new RangeError('maxSnapshotAgeMs must be a positive integer');
  }
  if (typeof now !== 'function') throw new TypeError('now must be a clock function');

  let activeSnapshot = null;
  let refreshPromise = null;

  async function resolveCurrentRevision() {
    const revision = await getCurrentGkbRevision();
    assertRevision(revision, 'current GKB revision');
    return revision;
  }

  async function buildSnapshot(revision, reason) {
    const runtime = await loadGkbRuntime({ revision });
    try {
      assertRuntime(runtime, revision);
      const provider = createCanonicalGkbProvider({
        searchCanonicalClaims: runtime.searchCanonicalClaims,
        domainsRoot: runtime.domainsRoot,
        pageSize
      });
      // Materialize and validate the complete read-only snapshot while the
      // exact-revision worktree is still mounted. The provider then owns clones.
      const providerInfo = await provider.getSnapshotInfo();
      const loadedAtMs = now();
      return Object.freeze({
        revision,
        provider,
        providerInfo,
        loadedAtMs,
        loadedAt: new Date(loadedAtMs).toISOString(),
        refreshReason: reason
      });
    } finally {
      // A host loader may allocate an immutable checkout/worktree for this load.
      // It is safe to release it only after the provider has materialized records.
      if (typeof runtime?.cleanup === 'function') await runtime.cleanup();
    }
  }

  async function ensureSnapshot({ revision, forceRefresh, checkedAtMs }) {
    const ageMs = activeSnapshot ? checkedAtMs - activeSnapshot.loadedAtMs : Infinity;
    const expired = !Number.isFinite(ageMs) || ageMs < 0 || ageMs >= maxSnapshotAgeMs;
    const revisionChanged = Boolean(activeSnapshot &&
      activeSnapshot.revision.toLowerCase() !== revision.toLowerCase());
    const reason = forceRefresh ? 'FORCED'
      : !activeSnapshot ? 'INITIAL_LOAD'
      : revisionChanged ? 'GKB_HEAD_CHANGED'
      : expired ? 'TTL_EXPIRED' : null;

    if (!reason) return activeSnapshot;
    if (refreshPromise) {
      const pending = await refreshPromise;
      if (pending.revision.toLowerCase() !== revision.toLowerCase()) {
        return ensureSnapshot({ revision, forceRefresh, checkedAtMs });
      }
      return pending;
    }

    refreshPromise = buildSnapshot(revision, reason)
      .then(snapshot => {
        activeSnapshot = snapshot;
        return snapshot;
      })
      .finally(() => {
        refreshPromise = null;
      });
    return refreshPromise;
  }

  return Object.freeze({
    async invoke({
      seedClaimIds,
      direction = 'both',
      maxDepth = 3,
      maxClaims = 50,
      forceRefresh = false
    } = {}) {
      const checkedAtMs = now();
      // Resolve the branch tip on every invocation; a cached snapshot is never
      // treated as current merely because its TTL has not elapsed.
      const revision = await resolveCurrentRevision();
      const snapshot = await ensureSnapshot({ revision, forceRefresh, checkedAtMs });
      const result = await traverseRelationships({
        seedClaimIds,
        provider: snapshot.provider,
        direction,
        maxDepth,
        maxClaims
      });
      const completedAtMs = now();
      return {
        format: 'SAMANTHA_REL_RUNTIME_RESPONSE',
        formatVersion: 1,
        runtime: {
          gkbRevision: snapshot.revision,
          revisionCheckedAt: new Date(checkedAtMs).toISOString(),
          snapshotLoadedAt: snapshot.loadedAt,
          snapshotAgeMs: Math.max(0, completedAtMs - snapshot.loadedAtMs),
          maxSnapshotAgeMs,
          freshness: 'REVISION_CHECKED_AT_INVOCATION',
          snapshotWithinTtlAtSelection: true,
          refreshReason: snapshot.refreshReason,
          providerSnapshot: snapshot.providerInfo
        },
        result
      };
    },

    async refreshSnapshot() {
      const checkedAtMs = now();
      const revision = await resolveCurrentRevision();
      const snapshot = await ensureSnapshot({
        revision,
        forceRefresh: true,
        checkedAtMs
      });
      return {
        revision: snapshot.revision,
        loadedAt: snapshot.loadedAt,
        providerSnapshot: snapshot.providerInfo
      };
    }
  });
}
