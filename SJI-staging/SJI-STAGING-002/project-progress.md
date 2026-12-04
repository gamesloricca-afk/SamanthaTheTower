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

- [x] Implement Player-Declared Authority in the hybrid merge path.
- [x] Preserve JSON-observed values separately from player decision values.
- [x] Add explicit discrepancy status/provenance and correction history for changed declarations.
- [x] Add regression tests for disagreement, JSON-absent fields, and updated declarations.
- [ ] Run the expanded suite under native Node.js 20+; no native execution claim until verified.


## GitHub Actions CI update
- [x] Obtain explicit authorization for a workflow file outside SJI-staging.
- [x] Add `.github/workflows/sji-staging-tests.yml` on TestAccount.
- [x] Configure Node.js 20 and run `npm test` plus `npm run validate:players`.
- [x] Keep output aggregate-only; no raw player data is emitted by the validation runner.
- [ ] Observe the first workflow run and record its actual conclusion.

- [x] Execute first GitHub Actions run under Node.js 20.
- [x] Fix the test-only array comparison assertion identified by the first run.
- [ ] Confirm the corrected workflow run passes both commands.


## CI verification result — 2026-12-04
- [x] Correct the array deep-equality assertion identified by first native run.
- [x] Confirm GitHub Actions run [47284932145](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47284932145) completed successfully.
- [x] Native Node.js 20 test suite: 8/8 passed.
- [x] Run validation command against all four existing player fixtures: zero structural errors.
- [ ] Verify schema registry against authoritative runtime/export evidence.
- [ ] Implement cross-reference validation after receiving an authoritative UAP field-relationship specification.


## Current progress — TowerSDK compatibility and cross references
- [x] Add version-gated TowerSDK 0.14.1 sidecar adapter in the existing SJI-STAGING-002 folder.
- [x] Preserve SDK output as supporting-only derived data; do not merge it into player decision values.
- [x] Keep SDK/game export tuple compatibility explicitly unverified.
- [x] Implement available manifest cross-reference checks and accurate check counting.
- [x] Emit warnings when preset target collections are not represented and cannot be safely bounded.
- [x] Add synthetic adapter and cross-reference regression tests.
- [ ] Confirm expanded test suite and four-fixture structural validation through GitHub Actions.
- [ ] Obtain authoritative root collection definitions for Workshop/Cards/Bots preset target ranges before completing those index checks.

Scope remains staging-only. Production runtime integration, tenant isolation, persistence, and semantic/gameplay validation remain out of scope.


## Expanded CI verification — 2026-12-04
- [x] Correct escaped-newline syntax in integration test source.
- [x] GitHub Actions run [47291256176](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47291256176) completed successfully.
- [x] Native Node.js 20 integration suite: 10 passed, 0 failed.
- [x] Four existing fixtures validated with zero structural errors.
- [x] Cross-reference validator exercised against all four existing fixtures and synthetic invalid-reference cases.
- [ ] Obtain authoritative preset target collection definitions to finish global/current preset index coverage.
- [ ] Verify TowerSDK compatibility against authoritative game export/runtime evidence before enabling any SDK-derived extraction path.

