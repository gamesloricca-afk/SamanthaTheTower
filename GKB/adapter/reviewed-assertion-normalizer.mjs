/**
 * Samantha GKB — reviewed assertion normalizer.
 * Requires explicit Samantha review input; never promotes SDK records automatically.
 */
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(path.join(ROOT, 'runtime/package.json'));
const Ajv2020 = require('ajv/dist/2020.js').default;
const claimSchema = JSON.parse(require('node:fs').readFileSync(path.join(ROOT, 'schema/claim.schema.json'), 'utf8'));
const validateClaim = new Ajv2020({ allErrors: true, strict: true, validateFormats: false }).compile(claimSchema);
const clone = value => JSON.parse(JSON.stringify(value));

function isValidDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function buildCanonicalClaimFromReviewedAssertion(stagingRecord, sourceNodeRecord, review) {
  if (stagingRecord?.recordKind === 'SDK_DATA_CATALOG_RECORD_ENVELOPE') {
    return buildCanonicalClaimFromReviewedCatalogRecord(stagingRecord, review);
  }
  if (!stagingRecord || stagingRecord.recordKind !== 'SDK_GRAPH_ASSERTION_ENVELOPE') {
    throw new TypeError('A valid SDK assertion staging record is required');
  }
  if (!review || typeof review !== 'object' || review.decision !== 'APPROVE') {
    throw new Error('Explicit Samantha review decision APPROVE is required');
  }
  const requiredStrings = ['claimId','domain','subject','claim'];
  for (const key of requiredStrings) {
    if (typeof review[key] !== 'string' || review[key].trim().length === 0) {
      throw new TypeError(`review.${key} must be a non-empty string`);
    }
  }
  if (!['OBJECTIVE','SENTIMENT'].includes(review.classification)) {
    throw new TypeError('review.classification must be OBJECTIVE or SENTIMENT');
  }
  if (!isValidDate(review.reviewedAt)) {
    throw new TypeError('review.reviewedAt must be a valid YYYY-MM-DD calendar date');
  }
  const retrievedAt = stagingRecord.provenance?.retrievedAt;
  if (!isValidDate(retrievedAt)) {
    throw new TypeError('stagingRecord provenance retrievedAt is missing or invalid');
  }

  const verificationStatus = review.verificationStatus ?? 'EXTERNAL-UNVERIFIED';
  const allowedStatuses = ['VERIFIED','USER-PROVIDED','EXTERNAL-UNVERIFIED','HYPOTHESIS','CONFLICTING','SUPERSEDED'];
  if (!allowedStatuses.includes(verificationStatus)) {
    throw new TypeError('review.verificationStatus is not a canonical status');
  }
  if (verificationStatus === 'VERIFIED' && !(typeof review.evidence === 'string' && review.evidence.trim())) {
    throw new Error('VERIFIED requires explicit review evidence');
  }
  if (verificationStatus === 'CONFLICTING' && !review.conflict) {
    throw new Error('CONFLICTING requires explicit conflict metadata');
  }

  const sdkProvenance = stagingRecord.provenance;
  const sourceReference = review.sourceReference ??
    sdkProvenance.sdkSourceReference ??
    sdkProvenance.sourceReference ??
    'thetowersdk/knowledge-graph.json';

  const provenance = {
    sourceType: review.sourceType ?? 'UNKNOWN',
    sourceName: review.sourceName ?? 'TheTowerSDK Knowledge Graph',
    sourceReference,
    sourceVersion: review.sourceVersion ?? null,
    sdkPackage: sdkProvenance.sdkPackage,
    sdkVersion: sdkProvenance.sdkVersion,
    publicationDate: review.publicationDate ?? null,
    retrievedAt,
    evidence: review.evidence ?? null,
    limitations: Array.isArray(review.provenanceLimitations) ? clone(review.provenanceLimitations) : [],
    registryVersion: sdkProvenance.registryVersion,
    sdkGraphReference: sdkProvenance.sourceReference,
    sdkGraphVersion: sdkProvenance.sdkGraphVersion,
    sdkSchemaVersion: sdkProvenance.sdkSchemaVersion,
    sdkGraphGeneratedFor: sdkProvenance.sdkGraphGeneratedFor,
    sdkSourceReference: sdkProvenance.sdkSourceReference,
    sdkReadAgainstVersion: sdkProvenance.sdkReadAgainstVersion,
    sdkVerifiedAt: sdkProvenance.sdkVerifiedAt,
    rawOrigin: clone(sdkProvenance.rawOrigin),
    rawOrigins: clone(sdkProvenance.rawOrigins),
    originMappingStatus: sdkProvenance.originMappingStatus
  };

  const claim = {
    claimId: review.claimId,
    domain: review.domain,
    subject: review.subject,
    claim: review.claim,
    classification: review.classification,
    verificationStatus,
    applicableGameVersion: review.applicableGameVersion ?? null,
    lastReviewedAt: review.reviewedAt,
    provenance: [provenance],
    relatedClaims: Array.isArray(review.relatedClaims) ? clone(review.relatedClaims) : [],
    relationships: Array.isArray(review.relationships) ? clone(review.relationships) : [],
    limitations: [
      'Created only after explicit Samantha review approval.',
      'SDK verification labels remain in sourceRecord and are not automatically mapped.',
      'Game version and source version are only populated from explicit review input.',
      ...(Array.isArray(review.limitations) ? clone(review.limitations) : [])
    ],
    sourceRecord: {
      sourceAssertion: clone(stagingRecord.sourceRecord),
      sourceNode: sourceNodeRecord ? clone(sourceNodeRecord) : null,
      stagingEnvelope: clone(stagingRecord),
      reviewDecision: clone(review)
    }
  };
  if (review.conflict) claim.conflict = clone(review.conflict);
  if (Array.isArray(review.supersedesClaimIds)) claim.supersedesClaimIds = clone(review.supersedesClaimIds);

  const valid = validateClaim(claim);
  if (!valid) {
    const error = new Error('Canonical claim schema validation failed');
    error.validationErrors = (validateClaim.errors ?? []).map(item => ({
      instancePath: item.instancePath,
      keyword: item.keyword,
      message: item.message
    }));
    throw error;
  }
  return claim;
}


/**
 * Normalize one explicitly approved raw SDK data-catalog record.
 * The catalog record remains distinct from a graph assertion and is never
 * interpreted as a game-mechanics assertion without reviewer-authored text.
 */
export function buildCanonicalClaimFromReviewedCatalogRecord(stagingRecord, review) {
  if (!stagingRecord || stagingRecord.recordKind !== 'SDK_DATA_CATALOG_RECORD_ENVELOPE') {
    throw new TypeError('A valid SDK data-catalog staging record is required');
  }
  if (!review || typeof review !== 'object' || review.decision !== 'APPROVE') {
    throw new Error('Explicit Samantha review decision APPROVE is required');
  }
  for (const key of ['claimId', 'domain', 'subject', 'claim']) {
    if (typeof review[key] !== 'string' || !review[key].trim()) {
      throw new TypeError(`review.${key} must be a non-empty string`);
    }
  }
  if (!['OBJECTIVE', 'SENTIMENT'].includes(review.classification)) {
    throw new TypeError('review.classification must be OBJECTIVE or SENTIMENT');
  }
  if (!isValidDate(review.reviewedAt)) {
    throw new TypeError('review.reviewedAt must be a valid YYYY-MM-DD calendar date');
  }
  const source = stagingRecord.provenance;
  if (!source || source.sdkPackage !== 'thetowersdk' ||
      typeof source.sdkVersion !== 'string' || !source.sdkVersion ||
      !isValidDate(source.retrievedAt)) {
    throw new TypeError('Catalog staging provenance must include the pinned SDK identity and retrievedAt date');
  }
  const verificationStatus = review.verificationStatus ?? 'EXTERNAL-UNVERIFIED';
  const allowedStatuses = ['VERIFIED','USER-PROVIDED','EXTERNAL-UNVERIFIED','HYPOTHESIS','CONFLICTING','SUPERSEDED'];
  if (!allowedStatuses.includes(verificationStatus)) {
    throw new TypeError('review.verificationStatus is not a canonical status');
  }
  if (verificationStatus === 'VERIFIED' && !(typeof review.evidence === 'string' && review.evidence.trim())) {
    throw new Error('VERIFIED requires explicit review evidence');
  }
  if (verificationStatus === 'CONFLICTING' && !review.conflict) {
    throw new Error('CONFLICTING requires explicit conflict metadata');
  }

  const catalog = stagingRecord.catalog;
  if (!catalog || typeof catalog.domain !== 'string' || typeof catalog.exportName !== 'string' ||
      typeof catalog.sourceRef !== 'string' || !Number.isInteger(catalog.sourceIndex) ||
      catalog.sourceIndex < 0 || !Object.hasOwn(catalog, 'rawRecord')) {
    throw new TypeError('Catalog envelope must preserve domain, exportName, sourceRef, sourceIndex and rawRecord');
  }
  const sourceReference = review.sourceReference ??
    `${catalog.sourceRef}#record[${catalog.sourceIndex}]`;
  const sourceVersion = review.sourceVersion ??
    `${source.sdkPackage}@${source.sdkVersion}${source.sdkCommit ? `; commit ${source.sdkCommit}` : ''}`;
  const limitations = [
    'This claim records a pinned third-party SDK data-catalog entry; it is not independent proof of live-game behavior.',
    'The complete raw catalog record and source index are preserved in sourceRecord.',
    'No gameplay mechanics, runtime effect, or game-version applicability is inferred from the catalog record.',
    ...(Array.isArray(review.limitations) ? clone(review.limitations) : [])
  ];
  const claim = {
    claimId: review.claimId,
    domain: review.domain,
    subject: review.subject,
    claim: review.claim,
    classification: review.classification,
    verificationStatus,
    applicableGameVersion: review.applicableGameVersion ?? null,
    lastReviewedAt: review.reviewedAt,
    provenance: [{
      sourceType: review.sourceType ?? 'OTHER',
      sourceName: review.sourceName ?? `TheTowerSDK ${source.sdkVersion} data catalog — ${catalog.exportName}`,
      sourceReference,
      sourceVersion,
      sdkPackage: source.sdkPackage,
      sdkVersion: source.sdkVersion,
      publicationDate: review.publicationDate ?? null,
      retrievedAt: source.retrievedAt,
      evidence: review.evidence ?? null,
      limitations: Array.isArray(review.provenanceLimitations) ? clone(review.provenanceLimitations) : [
        'SDK catalog data is supporting evidence only; it is not independently verified game behavior.'
      ],
      sdkGameVersion: source.sdkGameVersion ?? null,
      sdkCatalogDomain: catalog.domain,
      sdkCatalogExport: catalog.exportName,
      sdkCatalogSourceRef: catalog.sourceRef,
      sdkCatalogSourceIndex: catalog.sourceIndex
    }],
    relatedClaims: Array.isArray(review.relatedClaims) ? clone(review.relatedClaims) : [],
    relationships: Array.isArray(review.relationships) ? clone(review.relationships) : [],
    limitations,
    sourceRecord: {
      sourceCatalogRecord: clone(catalog.rawRecord),
      catalogEnvelope: clone(stagingRecord),
      stagingEnvelope: clone(stagingRecord),
      reviewDecision: clone(review)
    }
  };
  if (review.conflict) claim.conflict = clone(review.conflict);
  if (Array.isArray(review.supersedesClaimIds)) claim.supersedesClaimIds = clone(review.supersedesClaimIds);

  const valid = validateClaim(claim);
  if (!valid) {
    const error = new Error('Canonical claim schema validation failed');
    error.validationErrors = (validateClaim.errors ?? []).map(item => ({
      instancePath: item.instancePath,
      keyword: item.keyword,
      message: item.message
    }));
    throw error;
  }
  return claim;
}
