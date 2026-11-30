# Domain 04 — Final top-level provenance alignment

- Branch: `GKB`
- Date: 2026-11-30
- Claim corrected: `CLM-D04-TH-008`
- Conflict: `CNF-D04-TH-001` (remains OPEN)

## Correction

A final source-record consistency check found that the canonical claim's top-level provenance for `CLM-D04-TH-008` still contained the code-origin metadata from its paired 30% claim, while the actual source assertion, staging envelope, and embedded review decision correctly identified the 60% assertion as wiki-origin.

The top-level provenance has now been aligned with the preserved source assertion:

- `rawOrigin`: `wiki` (was incorrectly `code`)
- `rawOrigins[0].value`: `wiki` (was incorrectly `code`)
- `sdkSourceReference`: `Thorn Damage` (was incorrectly the generic SDK reference-model note)
- `sdkVerifiedAt`: `2026-08-16` (was incorrectly the graph's generic 2026-10-15 date)

The following remain unchanged and consistent:
- `sourceType`: `COMMUNITY`
- source name and SDK source-file reference
- source version and `readAgainstVersion: v28.3.0`
- full `sourceRecord.sourceAssertion`
- `sourceRecord.stagingEnvelope.provenance`
- embedded review decision and conflict links

## Conflict handling

`CLM-D04-TH-007` remains the code-origin 30% assertion.
`CLM-D04-TH-008` remains the wiki-origin 60% assertion.
Both retain `verificationStatus: CONFLICTING` and `CNF-D04-TH-001` remains OPEN. No value is selected as the live-game winner.

## Validation

The correction is a provenance-only edit to one canonical claim; no claim content, domain, game version, conflict status, or schema was changed. The push-triggered GKB regression and origin-compatibility workflows are being used to revalidate the corrected GKB branch.
