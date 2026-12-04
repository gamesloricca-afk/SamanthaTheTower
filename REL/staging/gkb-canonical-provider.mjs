/**
 * Read-only adapter from the GKB canonical-search module to the REL provider contract.
 *
 * The GKB module is injected by the caller. This keeps REL Staging independent of
 * a copied GKB implementation and allows CI to test against a pinned GKB snapshot.
 */
function validateSearchFunction(searchCanonicalClaims) {
  if (typeof searchCanonicalClaims !== 'function') {
    throw new TypeError('searchCanonicalClaims must be the GKB canonical-search function');
  }
}

function validatePage(result, expectedOffset) {
  if (!result || result.format !== 'SAMANTHA_GKB_CANONICAL_SEARCH_RESULTS' ||
      result.formatVersion !== 1 || !Array.isArray(result.results)) {
    throw new TypeError('GKB canonical search returned an unsupported result envelope');
  }
  if (result.offset !== expectedOffset || !Number.isInteger(result.totalMatches) ||
      !Number.isInteger(result.returnedCount) || result.returnedCount !== result.results.length ||
      typeof result.hasMore !== 'boolean') {
    throw new Error('GKB canonical search returned inconsistent pagination metadata');
  }
  for (const record of result.results) {
    if (!record || typeof record !== 'object' || Array.isArray(record) ||
        typeof record.claimId !== 'string' || !record.claimId.trim()) {
      throw new TypeError('GKB canonical search returned a malformed canonical record');
    }
  }
}

export function createCanonicalGkbProvider({
  searchCanonicalClaims,
  domainsRoot,
  pageSize = 1000
} = {}) {
  validateSearchFunction(searchCanonicalClaims);
  if (typeof domainsRoot !== 'string' || !domainsRoot.trim()) {
    throw new TypeError('domainsRoot must be an explicit canonical GKB domains path');
  }
  if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > 1000) {
    throw new RangeError('pageSize must be an integer from 1 to 1000');
  }

  let snapshotPromise;
  let snapshotInfo = null;

  async function loadSnapshot() {
    if (!snapshotPromise) {
      snapshotPromise = (async () => {
        const records = [];
        const ids = new Set();
        let offset = 0;
        let expectedTotal = null;
        while (true) {
          const page = searchCanonicalClaims({ domainsRoot, limit: pageSize, offset });
          validatePage(page, offset);
          if (expectedTotal === null) expectedTotal = page.totalMatches;
          if (page.totalMatches !== expectedTotal) {
            throw new Error('GKB canonical corpus changed while REL was loading its read snapshot');
          }
          for (const record of page.results) {
            if (ids.has(record.claimId)) {
              throw new Error('Duplicate canonical claimId across GKB search pages: ' + record.claimId);
            }
            ids.add(record.claimId);
            records.push(structuredClone(record));
          }
          if (!page.hasMore) {
            if (records.length !== expectedTotal) {
              throw new Error('GKB canonical search pagination ended before all canonical claims were loaded');
            }
            break;
          }
          if (page.returnedCount === 0 || page.nextOffset !== offset + page.returnedCount) {
            throw new Error('GKB canonical search pagination did not advance');
          }
          offset = page.nextOffset;
        }
        snapshotInfo = Object.freeze({
          source: 'GKB_CANONICAL_SEARCH',
          formatVersion: 1,
          domainsRoot,
          totalCanonicalClaims: records.length,
          pageSize
        });
        return new Map(records.map(record => [record.claimId, record]));
      })().catch(error => {
        snapshotPromise = null;
        throw error;
      });
    }
    return snapshotPromise;
  }

  return Object.freeze({
    async getClaimsByIds(claimIds) {
      if (!Array.isArray(claimIds)) throw new TypeError('claimIds must be an array');
      const snapshot = await loadSnapshot();
      return [...new Set(claimIds)].map(id => snapshot.get(id)).filter(Boolean).map(record => structuredClone(record));
    },

    async findIncomingClaims(targetClaimIds) {
      if (!Array.isArray(targetClaimIds)) throw new TypeError('targetClaimIds must be an array');
      const targets = new Set(targetClaimIds);
      const snapshot = await loadSnapshot();
      return [...snapshot.values()]
        .filter(record => Array.isArray(record.relationships) &&
          record.relationships.some(edge => edge && typeof edge === 'object' &&
            typeof edge.targetClaimId === 'string' && targets.has(edge.targetClaimId)))
        .map(record => structuredClone(record));
    },

    async getConflictGroupMembers(conflictIds) {
      if (!Array.isArray(conflictIds)) throw new TypeError('conflictIds must be an array');
      const groups = new Set(conflictIds);
      const snapshot = await loadSnapshot();
      return [...snapshot.values()]
        .filter(record => groups.has(record.conflict?.conflictId))
        .map(record => structuredClone(record));
    },

    async getSnapshotInfo() {
      await loadSnapshot();
      return { ...snapshotInfo };
    }
  });
}
