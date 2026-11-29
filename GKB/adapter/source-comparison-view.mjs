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
