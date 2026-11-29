/**
 * Compact terminal presentation for canonical source-comparison groups.
 * Read-only: reports source statements side by side in separate blocks and
 * never ranks sources, reconciles values, or selects a winner.
 */
const display = value => value === null || value === undefined || value === ''
  ? 'Not specified'
  : String(value);

export function renderSourceComparisons(groups) {
  if (!Array.isArray(groups) || groups.length === 0) return '';

  const lines = [];
  for (const group of groups) {
    lines.push(
      '',
      '=== SOURCE COMPARISON: ' + display(group.conflictId) + ' [' + display(group.status) + '] ==='
    );
    if (group.note) lines.push('Context: ' + group.note);
    lines.push('Comparison policy: source reports are preserved separately; no winner is selected.');

    const reports = Array.isArray(group.reports) ? group.reports : [];
    if (reports.length === 0) {
      lines.push('No source reports are available for this conflict group.');
      continue;
    }

    reports.forEach((report, index) => {
      lines.push(
        '',
        '--- Report ' + (index + 1) + ': ' + display(report.sourceName) +
          ' (' + display(report.sourceType) + ')' +
          (report.matched === false ? ' [conflict context; not matched by filter]' : '') + ' ---',
        'Claim ID: ' + display(report.claimId),
        'Subject: ' + display(report.subject),
        'Claim: ' + display(report.claim),
        'Classification: ' + display(report.classification),
        'Verification status: ' + display(report.verificationStatus),
        'Applicable game version: ' + display(report.applicableGameVersion),
        'Source version: ' + display(report.sourceVersion),
        'SDK: ' + (report.sdkPackage
          ? report.sdkPackage + ' ' + display(report.sdkVersion)
          : display(report.sdkVersion)),
        'Published: ' + display(report.publicationDate),
        'Retrieved: ' + display(report.retrievedAt),
        'Reference: ' + display(report.sourceReference),
        'Evidence: ' + display(report.evidence)
      );
      for (const item of report.sourceLimitations ?? []) lines.push('Source limitation: ' + item);
      for (const item of report.claimLimitations ?? []) lines.push('Claim limitation: ' + item);
    });
  }
  return lines.join('\n');
}

/**
 * Displays claims sharing a subject but lacking one common declared conflict ID.
 * This is a discovery aid only; it does not assert that the claims disagree.
 */
export function renderSameSubjectCandidates(groups) {
  if (!Array.isArray(groups) || groups.length === 0) return '';
  const lines = ['', '=== SAME-SUBJECT CANDIDATES (NOT CONFIRMED CONFLICTS) ==='];
  lines.push('These claims share a domain and normalized subject. Review their statements; no conflict is inferred.');
  for (const group of groups) {
    lines.push('', '--- ' + display(group.domain) + ' / ' + display(group.subject) + ' ---');
    lines.push('Candidate type: ' + display(group.candidateType));
    lines.push('Existing conflict IDs: ' + (group.declaredConflictIds?.length ? group.declaredConflictIds.join(', ') : 'None'));
    for (const claim of group.claims ?? []) {
      lines.push(
        '',
        'Claim ID: ' + display(claim.claimId) + (claim.matched === false ? ' [context; not matched by filter]' : ''),
        'Claim: ' + display(claim.claim),
        'Classification: ' + display(claim.classification),
        'Verification status: ' + display(claim.verificationStatus),
        'Applicable game version: ' + display(claim.applicableGameVersion)
      );
      for (const source of claim.provenance ?? []) {
        lines.push('Source: ' + display(source.sourceName) + ' (' + display(source.sourceType) + ')');
        lines.push('Reference: ' + display(source.sourceReference));
        lines.push('Source version: ' + display(source.sourceVersion));
        lines.push('SDK: ' + display(source.sdkPackage ? source.sdkPackage + ' ' + display(source.sdkVersion) : source.sdkVersion));
        lines.push('Evidence: ' + display(source.evidence));
      }
    }
  }
  return lines.join('\n');
}

/**
 * Lists canonical claims with no same-subject peer and no declared conflict.
 * Absence of a match is scoped to the current canonical corpus and is not a
 * statement that no external source or differently named claim exists.
 */
export function renderUnpairedClaims(claims) {
  if (!Array.isArray(claims) || claims.length === 0) return '';
  const lines = ['', '=== CLAIMS WITHOUT A SAME-SUBJECT MATCH ==='];
  lines.push('No other canonical claim with the same normalized subject was found in this domain.');
  for (const claim of claims) {
    lines.push(
      '',
      '[' + display(claim.claimId) + '] ' + display(claim.domain),
      'Subject: ' + display(claim.subject),
      'Claim: ' + display(claim.claim),
      'Classification: ' + display(claim.classification),
      'Verification status: ' + display(claim.verificationStatus),
      'Applicable game version: ' + display(claim.applicableGameVersion)
    );
    for (const source of claim.provenance ?? []) {
      lines.push('Source: ' + display(source.sourceName) + ' (' + display(source.sourceType) + ')');
      lines.push('Reference: ' + display(source.sourceReference));
      lines.push('Source version: ' + display(source.sourceVersion));
      lines.push('SDK: ' + display(source.sdkPackage ? source.sdkPackage + ' ' + display(source.sdkVersion) : source.sdkVersion));
    }
    for (const limitation of claim.limitations ?? []) lines.push('Limitation: ' + limitation);
  }
  return lines.join('\\n');
}
