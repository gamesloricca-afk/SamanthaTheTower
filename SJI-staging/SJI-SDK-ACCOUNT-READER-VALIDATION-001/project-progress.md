# Project Progress — SJI-SDK-ACCOUNT-READER-VALIDATION-001

**As of:** 2026-12-08

| Work item | Status | Evidence / next action |
|---|---|---|
| Locate pinned TowerSDK 0.14.1 bundle | COMPLETE | Existing GitHub Actions artifact retrieved |
| Execute SDK against supplied JSON | COMPLETE | `readSjiBrowserExport(Blob)` returned successfully |
| Verify normalized root shape | COMPLETE | 456 top-level fields |
| Execute seven typed extractors | COMPLETE | All seven domains returned; zero warnings in reported warning arrays |
| Verify Battle History count | COMPLETE | 17 records |
| Field-by-field 16-section UAP reconciliation | IN PROGRESS | Compare exact normalized SDK field paths and typed outputs |
| Tier/highest-wave index semantics | OPEN | Verify SDK/source index contract |
| Workshop preset content | OPEN | Typed preset output is partial relative to root preset labels |
| Cards Min Range preset contents | OPEN | Preset names present; typed presetSlots empty |
| Module Primary/Assist preset resolution | OPEN | Reconcile GUID references and typed module records locally |
| Guardian preset usability | OPEN | Distinguish saved, unlocked, selected, and usable states |
| Tournament record-level mapping | OPEN | Verify record identity/date/league/rank source |
| Game-version compatibility | UNVERIFIED | Preserve SDK compatibility status |
| Full UAP acceptance | NOT PASSED | Blocked by unresolved mappings |

## Current conclusion

The previous claim that TowerSDK had not been executed against this attachment is now superseded: execution has succeeded. This does not close the broader UAP acceptance task. The next work is semantic reconciliation, not another unverified claim of SDK execution.
