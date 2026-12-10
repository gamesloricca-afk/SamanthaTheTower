# SJI Browser Bundle Prototype 001 — Project Progress

## Current status

**17-reader SDK bridge wired; browser ESM build and synthetic smoke test PASSED in GitHub Actions run 48581724624. Real-browser and ChatGPT execution remain untested.**

| Workstream | Status | Notes |
|---|---|---|
| Authorization and branch preflight | COMPLETE | Explicit approval; TestAccount only |
| Existing SJI staging review | COMPLETE | Reused existing SJI-staging parent; no new folder |
| TowerSDK source/version pin | COMPLETE | 0.14.1 and exact upstream commit recorded |
| Public browser-safe API selection | COMPLETE | Public thetowersdk/save entry point |
| Existing SJI bridge integration | COMPLETE | Imported bridge from sibling existing traceability folder |
| SDK reader invocation | PASSED | 17/17 actual SDK reader exports invoked |
| Bots, Guardians, Ultimate Weapons | PASSED | All three reader exports included and available |
| Battle History duration | PASSED | SDK listImportableBattleRuns + readDurationSecondsFromSave |
| Raw root and per-reader states | PASSED | sdkRoot retained; 17 reader states and coverage returned |
| Synthetic reader coverage | PASSED | 13 read, 2 no_data, 2 empty; zero unavailable/errors |
| Provenance identity | GUARDED | SJI adapter requires caller-supplied snapshotRef |
| Browser ESM build | PASSED | GitHub Actions run 48581724624 |
| Synthetic smoke tests | PASSED | GitHub Actions run 48581724624 |
| GitHub Actions CI | PASSED | Run 48581724624, job browser-bundle |
| Artifact | UPLOADED | ID 16422551409; 988,971 bytes; expires 2026-12-24 |
| Real browser execution | NOT TESTED | Not claimed |
| ChatGPT upload runtime | NOT TESTED / BLOCKED | No supported execution surface established |
| Semantic/game-version compatibility | UNVERIFIED | Outside this prototype's acceptance |
| Samantha end-to-end operation | NOT PROVEN | Separate full pipeline acceptance required |

## CI evidence — 2026-12-10

- Commit: bfae81d2ee20773b6882cd4e4f4dd5d94ec042ed.
- Workflow run 48581724624: SUCCESS.
- Node.js v24.22.3; npm 11.19.1; esbuild 0.25.12.
- Browser ESM bundle: 3,694,645 bytes; SHA-256 1a69b50e38a38e229fad7ccb42fc8490cf23e8a1e3657c608b2e56826e99ea8d.
- Actual pinned TowerSDK 0.14.1 package was installed and used by the build/smoke test.
- Smoke test invoked all 17 SDK reader exports: 13 returned data objects/arrays, 2 returned no_data, and 2 returned empty results. No export was unavailable and no reader threw.
- Synthetic checks passed for Bots, Guardians, UW, SDK-normalized Battle History, SDK duration helper, caller-supplied provenance reference, malformed JSON rejection, non-JSON/private input rejection, and size-limit enforcement.
- Artifact 16422551409: SJI-TowerSDK-browser-bundle-0.14.1, 988,971 bytes, 14-day retention.
- Input data was synthetic only. No player-save fixture or personal account data was read.

## Changes made on 2026-12-10

- Browser entrypoint imports the 17 reader functions by explicit public names.
- Existing traceability bridge orchestrates those SDK readers and records per-domain state/coverage.
- SDK Battle History normalization and duration interpretation are wired to the SJI adapter.
- Build report and smoke test describe/verify the 17-reader bridge.
- No personal account fixtures or other branches were used.

## Next actions

1. Keep the bundle as a TestAccount prototype; do not deploy or describe it as Samantha's active upload runtime.
2. A real-browser test harness or ChatGPT upload integration requires a separately scoped authorization and a demonstrated supported execution surface.
3. Verify the SDK/game-version tuple and semantic extraction accuracy before relying on extracted values for gameplay recommendations.
4. Run the standalone bridge unit suite and downstream SJI→SDE contract tests as a separately recorded validation pass.
5. Preserve Player-Declared Authority and keep account-specific data separate from GKB.
