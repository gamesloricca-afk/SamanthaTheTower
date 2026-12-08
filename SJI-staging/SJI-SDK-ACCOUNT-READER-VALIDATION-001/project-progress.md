# Project Progress — SJI-SDK-ACCOUNT-READER-VALIDATION-001

**As of:** 2026-12-08

| Work item | Status | Evidence / next action |
|---|---|---|
| Locate pinned TowerSDK 0.14.1 bundle | COMPLETE | Existing GitHub Actions artifact retrieved |
| Execute SDK against Loricca fixture | COMPLETE | `readSjiBrowserExport(Blob)` returned successfully |
| Verify normalized root shape | COMPLETE | 456 top-level fields in Loricca fixture |
| Execute seven typed extractors on Loricca | COMPLETE | All seven domains returned; zero warnings in reported warning arrays |
| Verify Loricca Battle History count | COMPLETE | 17 records |
| Locate four player-save fixtures in TestAccount | COMPLETE | Loricca, Tr3, Tom, and VX files found |
| Define generic multi-account target | COMPLETE | Reader must derive account data from input, without player-specific hardcoding |
| Define multi-account fixture matrix | COMPLETE | Existing four fixtures are candidates; classify actual state from SDK output |
| SDK execution against Tr3 | NOT YET EXECUTED | Run pinned SDK when an approved execution facility is available |
| SDK execution against Tom | NOT YET EXECUTED | Run pinned SDK when an approved execution facility is available |
| SDK execution against VX | NOT YET EXECUTED | Run pinned SDK when an approved execution facility is available |
| Compare normalized field coverage across four accounts | NOT STARTED | Requires successful SDK outputs for all four |
| Field-by-field 16-section UAP reconciliation | IN PROGRESS | Compare exact normalized SDK field paths and typed outputs |
| Tier/highest-wave index semantics | OPEN | Verify SDK/source index contract |
| Workshop preset content | OPEN | Typed preset output is partial relative to root preset labels |
| Cards named-preset contents | OPEN | Preset names present; typed presetSlots empty |
| Module Primary/Assist preset resolution | OPEN | Reconcile references and typed module records locally |
| Guardian preset usability | OPEN | Distinguish saved, unlocked, selected, and usable states |
| Tournament record-level mapping | OPEN | Verify record identity/date/league/rank source |
| Game-version compatibility | UNVERIFIED | Preserve SDK compatibility status for each fixture |
| Generic multi-account acceptance | NOT PASSED | Requires execution and semantic checks across fixtures |
| Full UAP acceptance | NOT PASSED | Blocked by unresolved mappings |

## Current conclusion

TowerSDK 0.14.1 successfully processed the initial Loricca fixture. Three additional player-save fixtures (Tr3, Tom, VX) are present in the existing TestAccount repository, but discovery is not execution. Cross-account validation remains pending until the same pinned reader is run against each file and the resulting normalized outputs are compared. No player-save files were modified or copied into this task folder.
