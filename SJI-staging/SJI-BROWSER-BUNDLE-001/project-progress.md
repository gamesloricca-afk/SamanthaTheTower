# SJI Browser Bundle Prototype 001 — Project Progress

## Current status

**The 17-reader SDK bridge is wired into the browser entrypoint. The new browser build and synthetic smoke test are awaiting GitHub Actions verification.**

| Workstream | Status | Notes |
|---|---|---|
| Authorization and branch preflight | COMPLETE | Explicit approval; TestAccount only |
| Existing SJI staging review | COMPLETE | Reused existing SJI-staging parent; no new folder |
| TowerSDK source/version pin | COMPLETE | 0.14.1 and exact upstream commit recorded |
| Public browser-safe API selection | COMPLETE | Public thetowersdk/save entry point |
| Existing SJI bridge integration | IMPLEMENTED | Imported bridge from sibling existing traceability folder |
| SDK reader invocation | IMPLEMENTED / CI PENDING | 17 named reader exports passed to bridge |
| Bots, Guardians, Ultimate Weapons | IMPLEMENTED / CI PENDING | First-class typed reader calls included |
| Battle History duration | IMPLEMENTED / CI PENDING | SDK listImportableBattleRuns + readDurationSecondsFromSave |
| Raw root and per-reader states | IMPLEMENTED / CI PENDING | sdkRoot retained; statuses and coverage returned |
| Provenance identity | GUARDED | SJI adapter requires caller-supplied snapshotRef |
| Browser ESM build | PENDING | New GitHub Actions run required |
| Synthetic smoke tests | PENDING | Expanded from seven to 17 reader domains |
| GitHub Actions CI | PENDING | Historical run 47312335500 covers only the previous seven-reader prototype |
| Real browser execution | NOT TESTED | Not claimed |
| ChatGPT upload runtime | NOT TESTED / BLOCKED | No supported execution surface established |
| Semantic/game-version compatibility | UNVERIFIED | Outside this prototype's acceptance |
| Samantha end-to-end operation | NOT PROVEN | Separate full pipeline acceptance required |

## Changes made on 2026-12-10

- Browser entrypoint now imports the 17 reader functions by explicit public names.
- The existing traceability bridge orchestrates those SDK readers and records per-domain state/coverage.
- SDK Battle History normalization and duration interpretation are wired to the SJI adapter.
- Build report and smoke test now describe/verify the 17-reader bridge.
- No personal account fixtures or other branches were used.

## Next actions

1. Wait for and inspect the new GitHub Actions run; correct any build/test failures within this authorized scope.
2. If CI passes, record the exact run and artifact evidence here.
3. Keep the bundle as a TestAccount prototype; do not deploy or describe it as Samantha's active upload runtime.
4. A real-browser test harness or ChatGPT upload integration requires a separately scoped authorization and a demonstrated supported execution surface.
5. Verify the SDK/game-version tuple and semantic extraction accuracy before relying on extracted values for gameplay recommendations.
6. Preserve Player-Declared Authority and keep account-specific data separate from GKB.
