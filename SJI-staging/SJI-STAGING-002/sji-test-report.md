# SJI-STAGING-002 test report

## Execution summary — 2026-12-04

<badge>ISOLATED HARNESS: PASS</badge>

The committed parser, manifest, registry, and four existing player-save files were fetched from the `TestAccount` branch and executed together in an isolated JavaScript harness. The harness supplied a minimal byte-length shim because its runtime does not provide Node's `Buffer` or `TextEncoder`.

| Check | Result |
|---|---:|
| Player-save structural integration | 4/4 pass |
| Root fields checked per save | 437 |
| Missing / unknown root fields per save | 0 / 0 |
| Array contracts checked per save | 38 |
| Structural errors per save | 0 |
| Nested contract checks | 239, 102, 61, 60 |
| Cross-reference checks | 0 |
| Manual input provenance check | PASS |
| Hybrid conflict preservation check | PASS |
| Unsafe path rejection check | PASS |
| Input size limit check | PASS |
| Aggregate assertions | 6/6 pass |

All four saves returned `VALID_WITH_WARNINGS`, with the warning `SCHEMA_REGISTRY_NOT_VERIFIED` and schema support `STRUCTURAL_ONLY`.

## Native Node.js execution — BLOCKED

Attempted to clone the `TestAccount` branch to run:

```sh
npm test
npm run validate:players
```

The execution environment could not resolve `github.com` (DNS/network unavailable), so the repository could not be cloned and the native Node.js scripts were **not run**. This is an environment limitation, not a passing npm test. Re-run both commands in a Node.js 20+ environment with repository access.

## Interpretation and remaining gaps

- Isolated execution confirms the committed parser and current schemas still accept the four fixtures structurally.
- Cross-reference validation remains unimplemented (`crossReferences=0`).
- Nested validation remains partial and module-focused.
- The schema registry is still structural-only and pending runtime/semantic verification.
- This does not establish production readiness, tenant isolation, backend integration, or downstream handoff.
- No player JSON content or account field values are included in this report.

## Next actions
1. Run native Node.js 20+ commands in an environment with repository access.
2. Design cross-reference rules from an authoritative relationship specification.
3. Obtain separate written authorization before changing parser source, adding workflow files outside this folder, or expanding scope.

## Player-Declared Authority implementation update

Implemented in the staging parser and added regression tests. The new behavior makes the latest player declaration the UAP decision value, retains the JSON observation separately in provenance, emits `PLAYER_DECLARED_JSON_DISCREPANCY` when values differ, and records later declaration changes in `correction_history`. A player declaration also populates fields absent from JSON.

Three regression cases were added for (1) conflicting JSON/player values, (2) player-only fields absent from JSON, and (3) subsequent player declaration updates. These tests have been added but **have not yet been executed under native Node.js**. Existing baseline results in the earlier section remain isolated-harness results and do not validate this new implementation.


## Player-Declared Authority isolated regression verification

The exact committed parser source was executed in an isolated V8 harness using the committed manifest and registry, with a minimal UTF-8 byte-length compatibility shim. The four existing player save files were read in place and not copied into the staging package. No player values were included in the output.

| Fixture | Parser status | Structural errors | Root fields | Player-authority assertions |
|---|---:|---:|---:|---:|
| loricca | VALID_WITH_WARNINGS | 0 | 437 | 6/6 PASS |
| tom | VALID_WITH_WARNINGS | 0 | 437 | 6/6 PASS |
| tr3 | VALID_WITH_WARNINGS | 0 | 437 | 6/6 PASS |
| vxibes | VALID_WITH_WARNINGS | 0 | 437 | 6/6 PASS |

**Isolated harness result: 24/24 assertions passed, 0 failed.** Assertions covered player declaration precedence, preservation of the JSON observation, explicit discrepancy reporting, latest declaration selection, correction history, and a player-declared field absent from JSON.

This is an isolated V8 harness result, **not** a native Node.js `npm test` execution and not a GitHub Actions CI result. Native Node.js 20+ execution remains outstanding. The registry still reports structural-only support and cross-reference validation remains unimplemented.


## GitHub Actions workflow installed — 2026-12-04

The authorized workflow `.github/workflows/sji-staging-tests.yml` has been added on the `TestAccount` branch. It provisions Node.js 20 and runs both `npm test` and `npm run validate:players` from this package. Triggers cover relevant pushes, pull requests targeting `TestAccount`, and manual dispatch.

**Execution status: pending first run.** Workflow installation is not a test result. The 24/24 Player-Declared Authority result above remains an isolated V8 harness result; native Node.js and GitHub Actions outcomes must be recorded only after the workflow actually completes.


## First GitHub Actions execution — 2026-12-04

<badge color="danger">INITIAL RUN: FAILED</badge>

GitHub Actions run `47284725796` checked out the authorized `TestAccount` branch and provisioned Node.js 20.20.2. The `npm test` command executed 8 tests: 7 passed and 1 failed. The failing case was the declaration-correction regression test; the assertion compared the retained JSON-observed value using reference equality even when the value was an array. This was a test assertion defect, not evidence of a parser failure.

The test was corrected to use deep equality for that retained JSON observation. Only `sji-integration-tests.mjs` was changed; parser implementation and player JSON fixtures were not changed. The next workflow run must confirm the fix. The validation runner was skipped in the initial run because the preceding test command failed.


## Native GitHub Actions verification — 2026-12-04

<badge color="success">PASS — RUN 47284932145</badge>

[Open GitHub Actions run 47284932145](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47284932145)

The corrected workflow completed successfully on Node.js 20.20.2. The native `npm test` suite reports **8 passed, 0 failed**. The `npm run validate:players` command then processed all four existing player fixtures in place:

| Fixture label | Result | Structural errors | Root fields | Array contracts | Nested checks |
|---|---|---:|---:|---:|---:|
| loricca | VALID_WITH_WARNINGS | 0 | 437 | 38 | 239 |
| tom | VALID_WITH_WARNINGS | 0 | 437 | 38 | 102 |
| tr3 | VALID_WITH_WARNINGS | 0 | 437 | 38 | 61 |
| vxibes | VALID_WITH_WARNINGS | 0 | 437 | 38 | 60 |

Each fixture retains the warning `SCHEMA_REGISTRY_NOT_VERIFIED`. Each also reports `crossRefs=0`; cross-reference validation is not implemented and must not be inferred from the successful structural checks. The successful run confirms the current package test suite and current structural validation path only; it does not establish production readiness, runtime integration, tenant isolation, or registry authenticity. No player-save content was printed, copied, or modified.


## TowerSDK compatibility and cross-reference implementation — 2026-12-04

The authorized Stage 1/2 implementation is now present on TestAccount.

### TowerSDK adapter
- Added `sji-sdk-adapter.mjs` for TowerSDK 0.14.1 module-extract normalization.
- Output is a supporting-only sidecar, not a replacement for the original JSON projection or player declarations.
- The adapter marks the SDK/game export tuple relationship as `UNVERIFIED_GAME_VERSION`; the current export tuple has not been proven compatible with this SDK snapshot.
- SDK warnings and skipped-unknown-inventory signals are retained as warnings. No SDK runtime dependency or automatic extraction path was introduced.

### Cross-reference validator
- Module GUID uniqueness: enforced as an error across inventory, equipped, and non-null assist-equipped records.
- Module preset GUID resolution: advisory warning only, with completeness caveat.
- Global preset indexes: validated only when the target root collection is explicitly known; otherwise an unavailable-target warning is emitted.
- Current global/module/guardian/bot preset indexes: validated where the target collection exists; otherwise warning-only.
- Assigned card slots: IDs checked only where the corresponding AssignedBool is true.
- ProfileRelics, CompletedLabs, PerksPicked, and BannedPerksIndex: range/type checks implemented from manifest rules.

### Test status
Synthetic tests were added for adapter conversion, unsupported SDK versions, GUID duplication, preset bounds, assigned card references, relic/lab/perk references, and warning-only module preset resolution. **Native CI execution is pending.** The previous 8/8 CI result predates these additions and must not be treated as validation of this expanded implementation.

No player-save values are reproduced in this report. Existing fixtures remain read in place only.


## Expanded CI attempt and test-source correction — 2026-12-04

The first run of the expanded suite, [47291013281](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47291013281), failed before test discovery because a newline was accidentally written as a literal escape sequence in the integration test source. This was a test-file syntax defect; it did not indicate a validator assertion failure. The test source was corrected in commit `5fd897a57e0ffcbb608ac54a6ba5eadc5b7b59ba`. The expanded suite must be re-run on that corrected commit before any pass is reported.


## Expanded native GitHub Actions verification — 2026-12-04

<badge color="success">PASS — RUN 47291256176</badge>

[Open GitHub Actions run 47291256176](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47291256176)

The corrected expanded workflow completed successfully on Node.js 20.20.2.

| Check | Result |
|---|---:|
| Native integration tests | 10 passed, 0 failed |
| Existing player fixtures | 4/4 validated |
| Structural errors | 0 for each fixture |
| Root fields | 437 per fixture |
| Array contracts | 38 per fixture |
| Cross-reference checks | 2,309 / 1,614 / 2,918 / 1,073 |

All four fixture results remain `VALID_WITH_WARNINGS`. Warnings include unavailable global/current preset target collections and `SCHEMA_REGISTRY_NOT_VERIFIED`. Those unavailable index targets are not treated as validated. The SDK adapter test confirms safe sidecar mapping and authority labelling only; it does not prove runtime compatibility with the current export tuple or perform SDK extraction against player saves.

The workflow's aggregate output does not disclose player JSON content. Existing fixture files were read in place only and were not modified or copied.

