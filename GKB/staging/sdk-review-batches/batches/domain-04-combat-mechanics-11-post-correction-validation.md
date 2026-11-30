# Domain 04 — Final provenance correction and validation run

- Branch: `GKB`
- Date: 2026-11-30
- SDK: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`

The two Protector Thorns claims were corrected to use node 000098 assertions 006 and 007. Their full source assertions and staging envelopes are now preserved in canonical `sourceRecord`; embedded review statuses match the top-level `CONFLICTING` status. `CNF-D04-TH-001` remains OPEN.

Node 000095 assertion 006 is Orb total 14 and is an exact duplicate of `CLM-D04-OR-001`. Node 000095 assertion 007 is Free Upgrade chance 0.9075 and remains in same-subject review with node 000099 assertion 001.

This validation-only batch contains two DEFER decisions and zero approvals. It is intended to run the existing full canonical validator against the corrected files without republishing existing claim IDs.
