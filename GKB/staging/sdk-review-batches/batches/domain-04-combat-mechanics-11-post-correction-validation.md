# Domain 04 — Final provenance correction and validation run

- Branch: `GKB`
- Date: 2026-11-30
- SDK: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`

The two Protector Thorns claims were corrected to use node 000098 assertions 006 and 007. Their full source assertions and staging envelopes are now preserved in canonical `sourceRecord`; embedded review statuses match the top-level `CONFLICTING` status. `CNF-D04-TH-001` remains OPEN.

Node 000095 assertion 006 is Orb total 14 and is an exact duplicate of `CLM-D04-OR-001`. Node 000095 assertion 007 is Free Upgrade chance 0.9075 and remains in same-subject review with node 000099 assertion 001.

This validation-only batch contains two DEFER decisions and zero approvals. It is intended to run the existing full canonical validator against the corrected files without republishing existing claim IDs.

## Final validation result

- Canonical HEAD after validation: `bd031e1d36a25f6e422061e262e21ccdef109e04`
- Canonical claims: **3,934 total**, **72 Combat Mechanics**
- Controlled publisher: **0 created, 0 skipped, 0 rejected** (validation-only batch)
- Canonical integrity audit: **PASSED**
- Full canonical validation: **46/46 checks passed, 0 failed**
- Repository audit: `PASSED_WITH_WARNINGS`, 0 errors, 6,053 warnings, 3,676 informational findings
- Protector Thorns conflict: `CNF-D04-TH-001` remains OPEN with both corrected source records persisted.
