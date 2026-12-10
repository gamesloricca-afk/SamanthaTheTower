# SJI Browser Bundle Prototype 001 — Project Progress

## Current status
**Synthetic 17-reader browser build/smoke CI passed (48581724624). Tr3-only read-only runner and workflow added; actual-fixture execution result pending.**

| Workstream | Status | Notes |
|---|---|---|
| TowerSDK pin and public API | COMPLETE | 0.14.1 |
| Existing SJI bridge integration | COMPLETE | Existing sibling folder |
| 17-reader synthetic invocation | PASSED | CI 48581724624 |
| Bots, Guardians, UW, Battle History helper | PASSED — SYNTHETIC | No live fixture in prior run |
| Browser ESM build and synthetic smoke | PASSED | CI 48581724624 |
| Tr3-only runner | ADDED | One fixture path only |
| Tr3-specific workflow | ADDED / PENDING | Dedicated workflow; no four-account runner |
| Tr3 actual-fixture read | PENDING | Inspect run and artifact |
| Privacy-safe report | IMPLEMENTED | No values, names, identifiers, warning/error text, or stack |
| Real browser / ChatGPT upload | NOT TESTED | Node/GitHub Actions only |
| Semantic/game-version compatibility | UNVERIFIED | Separate validation required |
| Samantha end-to-end operation | NOT PROVEN | Full pipeline acceptance remains open |

## Tr3 validation implementation — 2026-12-10
- Added Tr3-only runner and dedicated workflow.
- Workflow builds pinned TowerSDK browser bundle and executes only fixtures/player-saves/tr3.json.
- Report is aggregate-only: byte/root counts, reader states, shape counts, and Battle History run count/status.
- No raw JSON, account values, player identifiers, warning text, error messages, or stacks are emitted.
- Artifact retention seven days.
- Workflow execution and report inspection pending; no live-fixture pass claimed.

## Next actions
1. Inspect Tr3 workflow result and aggregate-only artifact.
2. If reader invocation passes, reconcile shape and field semantics against SJI mapping/provenance contract under a separately scoped task.
3. Verify SDK/game-version compatibility before using values for recommendations.
4. Keep this as a TestAccount prototype, not Samantha's active upload runtime.
5. Preserve Player-Declared Authority and keep account data separate from GKB.
