/**
 * REL staging traversal core.
 * This module consumes a read-only GKB provider; it never writes canonical data.
 */

const DIRECTIONS = new Set(['incoming', 'outgoing', 'both']);

function assertClaimId(value, label = 'claimId') {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new TypeError(label + ' must be a non-empty string');
  }
}

function cloneRecord(record) {
  return structuredClone(record);
}

function validateProvider(provider) {
  for (const method of ['getClaimsByIds', 'findIncomingClaims', 'getConflictGroupMembers']) {
    if (typeof provider?.[method] !== 'function') {
      throw new TypeError('Read-only GKB provider must implement ' + method + '()');
    }
  }
}

function validateRecords(records, methodName) {
  if (!Array.isArray(records)) {
    throw new TypeError('GKB provider ' + methodName + '() must return an array');
  }
  for (const record of records) {
    if (!record || typeof record !== 'object' || Array.isArray(record)) {
      throw new TypeError('GKB provider ' + methodName + '() returned a non-object record');
    }
    assertClaimId(record.claimId, 'record.claimId');
  }
  return records;
}

function relationshipEntries(record, warnings) {
  if (record.relationships === undefined || record.relationships === null) return [];
  if (!Array.isArray(record.relationships)) {
    warnings.push({
      code: 'MALFORMED_RELATIONSHIPS',
      claimId: record.claimId,
      reason: 'relationships must be an array'
    });
    return [];
  }
  const valid = [];
  for (let index = 0; index < record.relationships.length; index += 1) {
    const relationship = record.relationships[index];
    if (!relationship || typeof relationship !== 'object' || Array.isArray(relationship) ||
        typeof relationship.type !== 'string' || relationship.type.trim() === '' ||
        typeof relationship.targetClaimId !== 'string' || relationship.targetClaimId.trim() === '') {
      warnings.push({
        code: 'MALFORMED_RELATIONSHIP',
        claimId: record.claimId,
        relationshipIndex: index,
        reason: 'relationship requires non-empty type and targetClaimId'
      });
      continue;
    }
    valid.push(relationship);
  }
  return valid;
}

/**
 * @param {object} options
 * @param {string[]} options.seedClaimIds 1-10 unique canonical claim IDs.
 * @param {object} options.provider Read-only provider with three async methods.
 * @param {'incoming'|'outgoing'|'both'} [options.direction='both']
 * @param {number} [options.maxDepth=3] MasterPrompt default; hard range 1-3.
 * @param {number} [options.maxClaims=50] Includes seed claims; hard range 1-50.
 */
export async function traverseRelationships({
  seedClaimIds,
  provider,
  direction = 'both',
  maxDepth = 3,
  maxClaims = 50
} = {}) {
  if (!Array.isArray(seedClaimIds) || seedClaimIds.length < 1 || seedClaimIds.length > 10) {
    throw new RangeError('seedClaimIds must contain 1-10 unique claim IDs');
  }
  for (const id of seedClaimIds) assertClaimId(id, 'seedClaimIds item');
  if (new Set(seedClaimIds).size !== seedClaimIds.length) {
    throw new RangeError('seedClaimIds must be unique');
  }
  if (!DIRECTIONS.has(direction)) throw new RangeError('direction must be incoming, outgoing, or both');
  if (!Number.isInteger(maxDepth) || maxDepth < 1 || maxDepth > 3) {
    throw new RangeError('maxDepth must be an integer from 1 to 3');
  }
  if (!Number.isInteger(maxClaims) || maxClaims < seedClaimIds.length || maxClaims > 50) {
    throw new RangeError('maxClaims must be from seed count to 50 and includes seeds');
  }
  validateProvider(provider);

  const claims = new Map();
  const reasons = new Map();
  const missingReferences = [];
  const warnings = [];
  const queue = [];
  const queued = new Set();
  const expanded = new Set();
  const conflictGroups = new Set();
  let truncated = false;

  const addRecord = (record, reason, depth, expand = true) => {
    if (claims.has(record.claimId)) {
      const current = reasons.get(record.claimId);
      if (!current.includes(reason)) current.push(reason);
      return false;
    }
    if (claims.size >= maxClaims) {
      truncated = true;
      return false;
    }
    claims.set(record.claimId, cloneRecord(record));
    reasons.set(record.claimId, [reason]);
    if (expand && !queued.has(record.claimId) && !expanded.has(record.claimId)) {
      queue.push({ record, depth });
      queued.add(record.claimId);
    }
    return true;
  };

  const fetchByIds = async (ids, reason, depth, expand = true, directionLabel = 'outgoing', sourceClaimId = null) => {
    const unique = [...new Set(ids)];
    if (unique.length === 0) return;
    const found = validateRecords(await provider.getClaimsByIds(unique), 'getClaimsByIds');
    const foundIds = new Set(found.map(item => item.claimId));
    for (const id of unique) {
      if (!foundIds.has(id)) {
        missingReferences.push({
          claimId: sourceClaimId,
          targetClaimId: id,
          direction: directionLabel,
          reason: 'TARGET_NOT_FOUND'
        });
      }
    }
    for (const record of found) addRecord(record, reason, depth, expand);
  };

  const seeds = validateRecords(await provider.getClaimsByIds(seedClaimIds), 'getClaimsByIds');
  const seedMap = new Map(seeds.map(record => [record.claimId, record]));
  for (const id of seedClaimIds) {
    const record = seedMap.get(id);
    if (!record) {
      missingReferences.push({ claimId: null, targetClaimId: id, direction: 'seed', reason: 'SEED_NOT_FOUND' });
      continue;
    }
    addRecord(record, 'SEED', 0, true);
  }

  while (queue.length > 0) {
    const { record, depth } = queue.shift();
    queued.delete(record.claimId);
    if (expanded.has(record.claimId)) continue;
    expanded.add(record.claimId);
    if (depth >= maxDepth) continue;

    const outgoingIds = [];
    if (direction === 'outgoing' || direction === 'both') {
      for (const relationship of relationshipEntries(record, warnings)) {
        outgoingIds.push(relationship.targetClaimId);
      }
    }
    await fetchByIds(outgoingIds, 'OUTGOING_RELATIONSHIP', depth + 1, true, 'outgoing', record.claimId);

    if (direction === 'incoming' || direction === 'both') {
      const incoming = validateRecords(
        await provider.findIncomingClaims([record.claimId]),
        'findIncomingClaims'
      );
      for (const candidate of incoming) {
        const edges = relationshipEntries(candidate, warnings);
        if (edges.some(edge => edge.targetClaimId === record.claimId)) {
          addRecord(candidate, 'INCOMING_RELATIONSHIP', depth + 1, true);
        } else {
          warnings.push({
            code: 'PROVIDER_INCOMING_MISMATCH',
            claimId: candidate.claimId,
            targetClaimId: record.claimId,
            reason: 'provider returned a record without the requested stored directed edge'
          });
        }
      }
    }

    const conflictId = record.conflict?.conflictId;
    if (typeof conflictId === 'string' && conflictId.trim() !== '' && !conflictGroups.has(conflictId)) {
      conflictGroups.add(conflictId);
      const members = validateRecords(
        await provider.getConflictGroupMembers([conflictId]),
        'getConflictGroupMembers'
      );
      const referencedIds = Array.isArray(record.conflict?.relatedClaimIds)
        ? record.conflict.relatedClaimIds.filter(id => typeof id === 'string' && id.trim() !== '')
        : [];
      const referenced = referencedIds.length
        ? validateRecords(await provider.getClaimsByIds(referencedIds), 'getClaimsByIds')
        : [];
      const referencedFound = new Set(referenced.map(item => item.claimId));
      for (const id of referencedIds) {
        if (!referencedFound.has(id)) {
          missingReferences.push({
            claimId: record.claimId,
            targetClaimId: id,
            direction: 'conflict',
            reason: 'CONFLICT_MEMBER_NOT_FOUND'
          });
        }
      }
      for (const member of [...members, ...referenced]) {
        addRecord(member, 'CONFLICT_GROUP', depth, false);
      }
    }
  }

  const orderedClaims = [...claims.values()];
  return {
    format: 'SAMANTHA_REL_TRAVERSAL_RESULT',
    formatVersion: 1,
    status: truncated || missingReferences.length || warnings.length ? 'PARTIAL' : 'COMPLETE',
    parameters: { seedClaimIds: [...seedClaimIds], direction, maxDepth, maxClaims },
    claims: orderedClaims,
    retrievalReasons: Object.fromEntries([...reasons.entries()].map(([id, values]) => [id, values])),
    conflicts: [...conflictGroups].sort().map(conflictId => ({
      conflictId,
      memberClaimIds: orderedClaims
        .filter(record => record.conflict?.conflictId === conflictId)
        .map(record => record.claimId)
    })),
    missingReferences,
    limits: {
      maxDepth,
      maxClaims,
      returnedClaims: orderedClaims.length,
      truncated,
      truncationReason: truncated ? 'MAX_CLAIMS_REACHED' : null
    },
    warnings,
    errors: []
  };
}
