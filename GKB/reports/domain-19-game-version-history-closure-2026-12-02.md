# Domain 19 — Game Version History: ingestion closure

- Review date: 2026-12-02
- Canonical repository/branch: `gamesloricca-afk/SamanthaTheTower` / `GKB`
- GRE repository/branch: `gamesloricca-afk/SamanthaTheTower` / `TestAccount`
- GRE HEAD: `d1918c66c4a2d88656800515ef648124816680ec`
- GRE metadata: Assembly-CSharp.dll metadata v39 (metadata format, not a public game release)
- SDK: `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- SDK graph: v3, generated 2026-10-15; readAgainstVersion v28.3.0
- GKB HEAD inspected: `6841346b666a6c1e5d81e9b163c712209158fc7f`

## 1. Closure decision

**D19 — Game Version History: CLOSED FOR THIS INGESTION PASS WITH ONE MISLABELLED AGGREGATE ASSERTION DEFERRED.**

The domain records metadata declarations and SDK patch-note/archive parser behavior. It does not infer game release versions from data-schema constants, adjacent patch notes, or archive timestamps.

## 2. Sources inspected

### GRE — TestAccount

Reviewed the pinned Version History export, companion index, structural audit, source snapshot, controlled staging preview, and publisher report.

The four GRE claims are:
- `CLM-D19-GRE-001`: 23 type records, 1,072 fields, 2,127 methods, and 956 properties.
- `CLM-D19-GRE-002`: `SaveLoad` declaration and decoded candidates `VERSION_NUMBER=1301`, `VERSION_UPDATE_NOTES=642`, `CURRENT_DATA_VERSION=35`, and `BETA_BOT_PRESET_INDEX=3), alongside save/load/migration/sanitization method declarations.
- `CLM-D19-GRE-003`: `VersionLockManager` declaration with 12 fields, 23 methods, and 7 properties.
- `CLM-D19-GRE-004`: `SaveType` enum labels and decoded numeric candidates.

GRE publisher report: 4 created, 0 skipped, 0 rejected.

The inventory and VersionLockManager interface claims are VERIFIED only for declaration presence. SaveLoad constants and SaveType numeric values remain EXTERNAL-UNVERIFIED decoded candidates.

### TheTowerSDK

Reviewed the pinned SDK patch-note archive and Discord forwarded-message extraction assertions in `domain-19-version-history-01-2026-12-01.json`.

- Source assertions: 8.
- APPROVE: 7.
- DEFER: 1.
- REJECT: 0.
- Reconciliation: one same-subject/mislabelled-predicate item and one documentation mismatch.

All seven approved SDK IDs, `CLM-D19-SDK-001`–`007`, are present in canonical storage and remain EXTERNAL-UNVERIFIED.

## 3. Reconciled findings

1. The pinned SDK generated patch-note dataset contains 246 announcement records.
2. The archive's earliest recorded original post date is 2021-07-15. This is the earliest entry in that archive, not proof that no earlier game changes existed.
3. 184 archived notes explicitly state a version. The parser leaves version null when an announcement does not explicitly state one; it does not infer versions from neighboring notes.
4. The SDK's source-compartment prose comment says 232 records while its generated dataset and assertion state 246. The canonical claim records the generated dataset count and retains the stale-comment discrepancy as a limitation; the mismatch is not silently erased.
5. For forwarded Discord patch-note messages, the SDK reads the original body from `message_snapshots[0].message.content`.
6. The SDK identifies forwarded Discord carrier messages using flag 16384 (`1 << 14`).
7. For forwarded notes, the SDK takes `postedAt` from the original forwarded snapshot timestamp rather than the later carrier-message timestamp.

The deferred assertion `sdk-graph-node-000004-assertion-002` uses predicate `distinctVersions` but points to `PATCH_NOTES_SOURCE.withVersion`, which counts notes stating a version, not distinct version values. That count is already represented by `CLM-D19-SDK-003` as 184 notes. It remains deferred; no duplicate or mislabeled aggregate claim was created.

## 4. Canonical persistence

The canonical Game Version History directory contains **11 claim files**:
- 4 GRE claims: `CLM-D19-GRE-001`–`004`.
- 7 SDK claims: `CLM-D19-SDK-001`–`007`.

The four GRE claim statuses are:
- VERIFIED for the metadata inventory and VersionLockManager declared interface only.
- EXTERNAL-UNVERIFIED for decoded SaveLoad constants and SaveType numeric candidates.

All seven SDK claims remain EXTERNAL-UNVERIFIED.

## 5. Evidence boundaries and remaining gaps

1. `CURRENT_DATA_VERSION=35` is a decoded data-schema version candidate, not a public game release number.
2. `VERSION_NUMBER=1301` and `VERSION_UPDATE_NOTES=642` remain decoded candidates; this pass does not map them to a player-facing release or live server configuration.
3. `VersionLockManager` signatures do not reveal current remote version values, force-lock state, server authority, or the exact update-lock decision behavior.
4. `SaveType` labels and decoded values do not establish cloud synchronization branching or merge semantics.
5. The SDK patch-note dataset count 246 conflicts with its stale prose comment count 232. The generated dataset count is preserved as the claim, with the mismatch documented.
6. The archive's earliest post date is a property of the available SDK archive, not proof of the game's first release or earliest change.
7. The single deferred `distinctVersions` assertion is a mislabeled aggregate and must not be published as a separate distinct-version count.

## 6. Validation

The saved D19 integrity audit reports `PASSED_WITH_WARNINGS`, 0 errors, 7,422 warnings, and 4,994 informational findings, but its `sourceCount` is 5,251. The current canonical tree contains 5,266 claim files; therefore the saved D19 audit is historical and is **not** claimed as a fresh audit of the current tree.

The complete `npm run validate:gkb` suite passed in the D11 controlled SDK publisher workflow after the D11 claims were generated in the publisher working tree. No fresh post-D19 validation run is currently recorded for this report commit; the stale audit and this gap are retained explicitly.

## 7. Canonical result

At the inspected GKB HEAD:
- Total canonical claims: 5,266.
- Game Version History claims: 11.
- New claims created by this closure report: 0.

No schema change was made. Branch `main` was not modified.

**D19 ingestion pass is closed with the mislabelled aggregate assertion deferred.** Next roadmap domain: D20 — Experimental and Community Knowledge.
