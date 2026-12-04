# SJI-LABS-WORKSHOP-ADAPTER-001 — Project Progress

**Current status:** IMPLEMENTED — awaiting synthetic CI validation.

| Workstream | Status | Notes |
|---|---|---|
| Owner authorization | COMPLETE | Authorized 2026-12-05 |
| Scope | COMPLETE | Existing TestAccount/SJI-staging only |
| SDK input envelope | IMPLEMENTED | Pinned version, commit, producer and required output shapes |
| Labs mapping | IMPLEMENTED | Delegates to existing report contract |
| Workshop mapping | IMPLEMENTED | Preserves active and preset separation |
| Preset comparison | IMPLEMENTED | Uses selected preset index when valid |
| Negative validation | IMPLEMENTED | Rejects wrong version, commit, producer and malformed shapes |
| Input mutation | TEST AUTHORED | Test asserts caller input remains unchanged |
| Synthetic CI | PENDING | Workflow update and execution |
| Player-save validation | NOT IN SCOPE | No player fixtures used |
| ChatGPT runtime | NOT IMPLEMENTED | Adapter is repository-side Python code only |

## Evidence boundary

The adapter validates a declared envelope and maps SDK-shaped results. The metadata is caller-supplied, not proof of SDK execution. It does not run TowerSDK or parse raw saves.
