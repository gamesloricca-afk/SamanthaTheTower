# Domain 12 — Guardians: ingestion closure

- Review date: 2026-12-02
- Canonical repository/branch: `gamesloricca-afk/SamanthaTheTower` / `GKB`
- GRE repository/branch: `gamesloricca-afk/SamanthaTheTower` / `TestAccount`
- GRE HEAD: `d1918c66c4a2d88656800515ef648124816680ec`
- GRE metadata: Assembly-CSharp.dll metadata v39 (metadata format, not a public game release)
- SDK: `thetowersdk@0.14.1`, pinned commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- GKB HEAD at inspection: `00e2a614026bbaa5284b559e681afaec9e989106`

## 1. Closure decision

**D12 — Guardians: CLOSED FOR THIS INGESTION PASS, WITH DOCUMENTED SOURCE AND SEMANTIC GAPS.**

The canonical domain is populated with the reviewed GRE declarations and SDK source-scoped assertions. Closure does not establish that every declaration or SDK catalog statement describes current live-game behavior.

## 2. Sources inspected

### GRE — TestAccount

Reviewed the pinned D12 export and audit inventory, including:
- `GRE/2/12_guardians.json` and `GRE/2/12_guardians.md`.
- `GRE/AUDIT/25_domain_12_guardians_complete_type_inventory.md`.
- The pinned source snapshot and claim/source records under `GKB/staging/gre-domain-12-guardians-source-snapshot/TestAccount-d1918c66/`.
- GRE staging, review queue, controlled preview, publisher report, and integrity audit.

The five published GRE claims cover:
1. ChipType enum member labels.
2. GuardianPresetData and GuardianPresetsUI declarations.
3. GuardianChips manager fields, properties, and method signatures.
4. Guardian chip/slot/modifier/respec UI declarations.
5. TowerBuddy and TowerBuddyAbility declarations.

The claims preserve declaration-level scope. Decoded enum values remain candidates; unresolved field types remain unresolved; method signatures do not prove implementation behavior.

### TheTowerSDK

Reviewed three explicit decision batches:
- `domain-12-guardians-01-2026-11-30.json`: 24 APPROVE.
- `domain-12-guardians-02-2026-12-01.json`: 25 APPROVE.
- `domain-12-guardians-03-2026-12-01.json`: 7 APPROVE.

Total: 56 approved SDK assertions, with no DEFER or REJECT decisions in these three packets. Their canonical IDs are `CLM-D12-SDK-001` through `CLM-D12-SDK-056`.

The reviewed SDK claims retain source-scoped provenance and remain EXTERNAL-UNVERIFIED. For example, the SDK's 10 chip-type entries describe a benefit catalog count, not released chips or equipped slots.

## 3. Reconciliation and persistence

| Classification / disposition | Count |
|---|---:|
| GRE declaration claims published | 5 |
| SDK assertions approved and persisted | 56 |
| SDK decisions deferred in the three packets | 0 |
| SDK decisions rejected in the three packets | 0 |
| Total canonical Guardians claims | 61 |

The canonical tree on branch GKB contains all 61 claim files:
- `CLM-D12-GRE-001`–`005`.
- `CLM-D12-SDK-001`–`056`.

The GRE publisher report records 5 created, 0 skipped, and 0 rejected. The SDK review decisions and canonical claim files are both present; the claims were not counted from staging alone.

## 4. Evidence boundaries and remaining gaps

1. GRE `ChipType` contains a `Repair` label, but this declaration does not prove that Repair is released, player-accessible, or included in every SDK/save/import mapping.
2. The GRE enum and the SDK save/import enum are separate source models with different membership. Do not merge them into one universal enum.
3. `GuardianPresetData` has unresolved types for `ChipSlot` and `ChipLevel`; these remain unknown.
4. GRE manager/UI signatures establish declared interfaces, not the implementation or execution order of chip upgrade, slot purchase, preset selection, respec, or buddy ability behavior.
5. The SDK statement that the chip benefit catalog contains 10 entries is not a count of released chips or simultaneously equipped slots.
6. The final SDK claim `CLM-D12-SDK-056` records a historical Guardian wiki statement that an additional chip slot is purchased separately from the chip placed in it. Its direct wiki page URL is not recorded; this provenance limitation remains visible.
7. No current version-matched independent gameplay measurement is established by this ingestion pass.
8. GRE metadata v39 is retained as metadata format context, not as a game release version.

## 5. Validation

The preserved D12 canonical integrity audit reports:
- Status: `PASSED_WITH_WARNINGS`.
- Errors: 0.
- Warnings: 6,416.
- Informational findings: 3,988.

These totals are repository-wide audit findings in the saved report, not D12-specific defect counts. Warnings and missing optional provenance details remain visible; the result is not described as warning-free.

## 6. Canonical result

At the inspected GKB HEAD:
- Total canonical claims: 5,266.
- Guardians claims: 61.
- New claims created by this closure report: 0.

No schema change was made. Branch `main` was not modified.

**D12 ingestion pass is closed.** Next roadmap domain: D13 — Perks.
