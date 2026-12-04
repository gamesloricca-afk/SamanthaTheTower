# Project changelog — SJI-STAGING-002

## 2026-12-04
- Created isolated validation-hardening subfolder under `TestAccount/SJI-staging`.
- Added a Node.js 20+ runner that reads the four existing player saves in place; no raw saves copied into this package.
- Added automated integration tests for parser outcomes, manual observations, hybrid merge conflicts, unsafe paths, and input-size bounds.
- Added a validation plan, aggregate report template, and CI installation proposal.
- No changes to SJI-STAGING-001 parser implementation, other branches, production systems, or workflow files.

- Implemented Player-Declared Authority in the hybrid merger: latest player declarations now become downstream decision values; JSON values are retained as supporting observations and discrepancies are explicitly reported.
- Added regression coverage for conflicting values, JSON-missing fields, and updated player declarations with correction history.
