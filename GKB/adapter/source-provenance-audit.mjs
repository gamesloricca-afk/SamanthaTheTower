/**
 * Samantha GKB — canonical source and provenance audit.
 * Read-only: no claim mutation, source ranking, conflict resolution, or baseline update.
 */
import { createRequire } from 'node:module';
import { readFile, readdir, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const require = createRequire(path.join(ROOT, 'runtime/package.json'));
const Ajv2020 = require('ajv/dist/2020.js').default;

const validDate = value => {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00.000Z');
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
};
const normalize = value => String(value ?? '').trim().toLowerCase().replace(/\s+/g, ' ');
const readJson = async file => JSON.parse(await readFile(file, 'utf8'));

async function walkJson(directory) {
  const found = [];
  let entries;
  try { entries = await readdir(directory, { withFileTypes: true }); }
  catch (error) { if (error.code === 'ENOENT') return found; throw error; }
  for (const entry of entries.sort((a,b) => a.name.localeCompare(b.name))) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) found.push(...await walkJson(full));
    else if (entry.isFile() && entry.name.endsWith('.json')) found.push(full);
  }
  return found;
}

export async function auditSourceProvenance({ root = ROOT } = {}) {
  const registryPath = path.join(root, 'sources/source-registry.json');
  const schemaPath = path.join(root, 'schema/source-registry.schema.json');
  const registry = await readJson(registryPath);
  const schema = await readJson(schemaPath);
  const ajv = new Ajv2020({ allErrors: true, strict: true, validateFormats: true });
  ajv.addFormat('date', { type: 'string', validate: validDate });
  const validate = ajv.compile(schema);
  const schemaValid = validate(registry);
  const errors = (validate.errors ?? []).map(item => ({
    instancePath: item.instancePath, keyword: item.keyword, message: item.message
  }));
  const warnings = [];

  const ids = new Set();
  const aliasOwners = new Map();
  const sourceById = new Map();
  for (const source of registry.sources ?? []) {
    if (ids.has(source.sourceId)) errors.push({ code: 'DUPLICATE_SOURCE_ID', sourceId: source.sourceId });
    ids.add(source.sourceId);
    sourceById.set(source.sourceId, source);
    const labels = [source.sourceName, ...(source.aliases ?? [])];
    for (const label of labels) {
      const key = normalize(label);
      const owners = aliasOwners.get(key) ?? [];
      owners.push(source.sourceId);
      aliasOwners.set(key, owners);
    }
    for (const field of ['publisher', 'platform', 'canonicalReference', 'license', 'attribution']) {
      if (source[field] === null || source[field] === undefined || source[field] === '') {
        warnings.push({ code: 'SOURCE_METADATA_UNKNOWN', sourceId: source.sourceId, field });
      }
    }
  }
  for (const [alias, owners] of aliasOwners) {
    if (new Set(owners).size > 1) errors.push({ code: 'AMBIGUOUS_SOURCE_ALIAS', alias, sourceIds: [...new Set(owners)] });
  }
  if (registry.comparisonPolicy?.rankSources !== false || registry.comparisonPolicy?.selectWinner !== false) {
    errors.push({ code: 'SOURCE_SELECTION_POLICY_MUST_REMAIN_DISABLED' });
  }

  const claimsRoot = path.join(root, 'domains');
  const claimFiles = await walkJson(claimsRoot);
  const coverage = Object.fromEntries([...sourceById.keys()].sort().map(id => [id, 0]));
  const provenance = { records: 0, linked: 0, missingSourceId: 0, unknownSourceId: 0, nameSuggestions: 0 };
  const unresolvedSourceNames = [];
  for (const file of claimFiles) {
    const claim = await readJson(file);
    for (const [index, record] of (Array.isArray(claim.provenance) ? claim.provenance : []).entries()) {
      provenance.records++;
      const sourceId = record?.sourceId;
      if (sourceId) {
        if (!sourceById.has(sourceId)) {
          provenance.unknownSourceId++;
          errors.push({ code: 'UNKNOWN_PROVENANCE_SOURCE_ID', claimId: claim.claimId ?? null, sourceIndex: index, sourceId });
        } else {
          provenance.linked++;
          coverage[sourceId]++;
        }
      } else {
        provenance.missingSourceId++;
        const key = normalize(record?.sourceName);
        const candidates = aliasOwners.get(key) ?? [];
        if (candidates.length === 1) {
          provenance.nameSuggestions++;
          warnings.push({ code: 'SOURCE_ID_SUGGESTION_ONLY', claimId: claim.claimId ?? null,
            sourceIndex: index, sourceName: record?.sourceName ?? null, suggestedSourceId: candidates[0],
            actionTaken: 'NONE' });
        } else {
          unresolvedSourceNames.push({ claimId: claim.claimId ?? null, sourceIndex: index,
            sourceName: record?.sourceName ?? null, candidateSourceIds: candidates });
        }
      }
    }
  }
  if (provenance.missingSourceId) warnings.push({
    code: 'PROVENANCE_SOURCE_ID_GAP', count: provenance.missingSourceId,
    note: 'Suggestions are informational only; canonical claims were not rewritten.'
  });
  if (unresolvedSourceNames.length) warnings.push({
    code: 'SOURCE_NAME_NEEDS_MANUAL_REGISTRATION_OR_REVIEW', count: unresolvedSourceNames.length,
    examples: unresolvedSourceNames.slice(0, 20)
  });

  const snapshotsRoot = path.join(root, 'staging/snapshots');
  const snapshotDirs = (await readdir(snapshotsRoot, { withFileTypes: true }).catch(error => {
    if (error.code === 'ENOENT') return [];
    throw error;
  })).filter(entry => entry.isDirectory()).map(entry => entry.name).sort();
  const snapshotIds = new Set(snapshotDirs);
  const snapshots = [];
  const snapshotErrors = [];
  const changeCounts = {};
  for (const runId of snapshotDirs) {
    const manifestPath = path.join(snapshotsRoot, runId, 'manifest.json');
    let manifest;
    try { manifest = await readJson(manifestPath); }
    catch (error) {
      snapshotErrors.push({ code: 'SNAPSHOT_MANIFEST_UNREADABLE', runId, message: error.message });
      continue;
    }
    if (manifest.runId !== runId) snapshotErrors.push({ code: 'SNAPSHOT_RUN_ID_MISMATCH', runId, manifestRunId: manifest.runId });
    if (!validDate(manifest.retrievedAt)) snapshotErrors.push({ code: 'SNAPSHOT_RETRIEVAL_DATE_INVALID', runId });
    const names = new Set();
    for (const file of manifest.files ?? []) {
      if (names.has(file.name)) snapshotErrors.push({ code: 'DUPLICATE_SNAPSHOT_FILE', runId, name: file.name });
      names.add(file.name);
      if (!/^[a-f0-9]{64}$/.test(file.contentSha256 ?? '')) snapshotErrors.push({ code: 'INVALID_CONTENT_HASH', runId, name: file.name });
      if (file.objectPath !== \`objects/\${file.contentSha256}.json\`) {
        snapshotErrors.push({ code: 'OBJECT_PATH_HASH_MISMATCH', runId, name: file.name, objectPath: file.objectPath });
      }
    }
    for (const item of manifest.comparison ?? []) {
      const change = item.change ?? 'UNKNOWN';
      changeCounts[change] = (changeCounts[change] ?? 0) + 1;
    }
    if (manifest.previousRunId && !snapshotIds.has(String(manifest.previousRunId))) {
      warnings.push({ code: 'SNAPSHOT_PREDECESSOR_NOT_IN_CURRENT_TREE', runId, previousRunId: manifest.previousRunId });
    }
    snapshots.push({ runId, retrievedAt: manifest.retrievedAt, previousRunId: manifest.previousRunId ?? null,
      fileCount: manifest.files?.length ?? 0, comparisonCount: manifest.comparison?.length ?? 0 });
  }
  let latestSnapshot = null;
  try {
    const pointer = await readJson(path.join(root, 'staging/latest-snapshot.json'));
    const manifest = await readJson(path.join(root, 'staging', pointer.manifest));
    latestSnapshot = { runId: pointer.runId, manifestRunId: manifest.runId, pointerMatches: pointer.runId === manifest.runId };
    if (!latestSnapshot.pointerMatches) snapshotErrors.push({ code: 'LATEST_SNAPSHOT_POINTER_MISMATCH', ...latestSnapshot });
  } catch (error) {
    snapshotErrors.push({ code: 'LATEST_SNAPSHOT_POINTER_UNREADABLE', message: error.message });
  }

  return {
    test: 'Samantha GKB Canonical Source and Provenance Audit',
    status: schemaValid && errors.length === 0 && snapshotErrors.length === 0 ? 'PASSED' : 'FAILED',
    registry: { version: registry.registryVersion, sourceCount: registry.sources?.length ?? 0,
      uniqueSourceIds: ids.size, schemaValid, sourceCoverage: coverage },
    provenance,
    snapshots: { count: snapshots.length, latest: latestSnapshot, history: snapshots,
      comparisonChangeCounts: changeCounts, errors: snapshotErrors },
    policy: { sourcesRanked: false, winnerSelected: false, conflictsResolved: false,
      canonicalClaimsModified: false, sourceIdsAutoAssigned: false, snapshotBaselinesUpdated: false },
    warnings, errors, snapshotErrors,
    limitations: [
      'Source registry coverage is intentionally incremental; unknown sources remain visible for manual registration.',
      'Source aliases produce suggestions only and never rewrite canonical provenance.',
      'Snapshot audit validates manifest structure and references; it does not recalculate normalized content hashes.',
      'License and attribution fields remain unknown until checked against each source.'
    ]
  };
}

async function main() {
  const report = await auditSourceProvenance();
  const output = path.join(ROOT, 'reports/source-provenance-audit.json');
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, JSON.stringify(report, null, 2) + '\\n', 'utf8');
  console.log(JSON.stringify(report, null, 2));
  if (report.status !== 'PASSED') process.exitCode = 1;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(error => { console.error(JSON.stringify({ status: 'FAILED', error: error.message }, null, 2)); process.exitCode = 1; });
}
