# SJI-LABS-WORKSHOP-ADAPTER-001 — Project Progress

**Current status:** END-TO-END SYNTHETIC ADAPTER PATH PASSED — GitHub Actions run 47388040015 SUCCESS.

| Workstream | Status | Notes |
|---|---|---|
| Owner authorization | COMPLETE | Authorized 2026-12-05 |
| Scope | COMPLETE | Existing TestAccount/SJI-staging only |
| SDK input envelope | IMPLEMENTED | Pinned version, commit, producer and required output shapes |
| Labs mapping | IMPLEMENTED | Delegates to existing report contract |
| Workshop mapping | IMPLEMENTED | Preserves active and preset separation |
| Preset comparison | IMPLEMENTED | Uses selected preset index when valid |
| Negative validation | PASS | Wrong version, commit, producer and malformed shapes rejected |
| Input mutation | PASS | Input remains unchanged |
| Synthetic unit tests | PASS | Adapter tests passed in run 47388040015 |
| SDK-to-adapter integration | PASS | Actual TowerSDK 0.14.1 synthetic oracle JSON passed through adapter in run 47388040015 |
| Player-save validation | NOT IN SCOPE | No player fixtures used |
| ChatGPT runtime | NOT IMPLEMENTED | Adapter is repository-side Python code only |

## Validation evidence — 2026-12-05

- Run **47387241595** completed SUCCESS.
- All adapter unit tests passed; adapter step was successful.
- Existing parser, Module Effects, Labs/Workshop report tests and TowerSDK synthetic oracle checks in the same workflow also passed.
- Initial run **47387146658** exposed a Python sibling-module import path issue. The adapter now resolves the shared report contract from the adjacent report folder; the next run passed.

## Integration evidence — 2026-12-05

The CI workflow executes the pinned SDK readers on an in-memory synthetic save root, writes a temporary oracle envelope, then passes that exact file to the adapter integration test. Labs research and queue mappings, Workshop active snapshot and preset records, and selected-preset comparison all passed. The oracle remains runner-temporary and is not committed.

## Evidence boundary

The adapter validates a declared envelope and maps SDK-shaped results. Metadata is caller-supplied, not proof of SDK execution. It does not run TowerSDK or parse raw saves. Actual player-save parity and ChatGPT upload runtime remain untested.
