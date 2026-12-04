# Project progress — SJI-STAGING-002

## Completed in this package
- [x] Isolated test package under SJI-staging.
- [x] Aggregate-only runner for the four existing player saves.
- [x] Regression tests for player-save structural outcomes.
- [x] Manual UAP, hybrid conflict, unsafe path, and input-size test cases.
- [x] CI workflow proposal documented without modifying `.github/workflows`.

## Pending
- [ ] Execute package scripts with Node.js 20+ in a normal Node runtime.
- [ ] Capture actual results in the report.
- [ ] Design and implement cross-reference checks after authoritative relationship rules are supplied.
- [ ] Complete nested validation coverage against an authoritative schema.
- [ ] Align field-state/provenance lifecycle with the approved UAP protocol.
- [ ] Obtain separate authorization before modifying parser source or installing a workflow.

## Explicitly out of scope
Production backend, authentication, database persistence, tenant isolation, live game validation, and edits to any branch other than TestAccount.
