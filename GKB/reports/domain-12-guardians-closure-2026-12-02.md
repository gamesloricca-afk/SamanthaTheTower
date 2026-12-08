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


## Reopening and source-snapshot revalidation addendum — 2026-12-08

The original 2026-12-02 closure remains the historical publication record. Domain 12 was re-opened for the mandatory next-domain revalidation after Bots closed; the following checks confirm the inspected source snapshot and record newly visible limitations without altering any claim.

### Current source and branch references

- GKB pre-documentation HEAD: 99df354be90ead49801720d9e22983255cb6ca59; TestAccount HEAD: 45c4992d5e696796e239b744304cb8472d8afba2; main HEAD: eecda8f5d782496286fc04be671e586ca962ff0f (not modified).
- SDK remains pinned to thetowersdk@0.14.1, commit 9a95672578fa064d71ddd54fad2ce5027a310b3a.
- GRE GRE/2/12_guardians.json blob: b90726fbdc2425c0aed6b7a7830b1d73ae3eb05c.
- GRE Audit 29 complete type inventory blob: f14d5b863c390714b7c543d6c53255ba3c1dce90; Audits 25–28 also re-read.
- SDK pinned blobs: src/data/guardians/definitions.ts b5efdd0e325a8863d168cbd8cb4e629ccc03c39f; src/data/guardians/upgrades.data.ts c63e315bf709c201fbc45e6deb220b66918fdf93; src/mechanics/guardians/compute.ts 92b7dc19f4cc60390b241611a9256f35ef67fc56; src/save/guardians/read.ts 5ac69982cd1a7e67e5093501326b7dae9e31d11a; src/save/catalogs/guardians.ts 84c60bad71d4823c9798ddcc8869d7acfda867d5; src/knowledge/compartments/guardian.ts 383d8c91ead63c977068a6776994d5ebfa63ec6c; src/data/player-stats/fields.data.ts 2c9e6855c0e3c3dc2bc1eaf431bb46fb3070aceb.

### Source reconciliation

- MyTower current TestAccount tree has no MyTower.App/Guardians.md or Guardian-named page; the relevant indexed MyTower files are Bots, Files/Bots, and Relics. No MyTower Guardian numeric or behavioral candidate was extracted.
- GRE contains 65 type records, 1,274 fields, 858 methods, and 134 properties. Audit 27 records 0/1,274 resolved field types, 847/858 resolved method return types, and 324/404 resolved method parameter types. Audit 29 confirms the full structural inventory. GRE evidence remains declaration-level; metadata v39 is not a game release.
- The existing five GRE claims and 56 SDK claims remain persisted: CLM-D12-GRE-001–005, CLM-D12-SDK-001–056. SDK review packets contain 24 + 25 + 7 = 56 explicit APPROVE decisions. Their statuses remain source-scoped (EXTERNAL-UNVERIFIED for SDK assertions; GRE VERIFIED only for declaration presence).
- Pinned SDK cross-check confirms the existing claim themes: six upgrade-table chips with three independent tracks each (18 tracks); per-track maximum levels and per-chip total Bits costs; separate Guardian unlock and paid-slot costs; chip benefit catalog versus save/import enum membership; save index labels/keys; and the distinction between source table levels (1-based) and Effective Paths fixture levels (0-based).
- The SDK save import enum contains None and entries through Scout; Repair is absent from that import catalog. The save reader separately reserves one additional native enum slot for unreleased Repair. Do not collapse the benefit catalog, import catalog, and native enum slot count into one membership claim.
- Canonical metadata issue retained: CLM-D12-SDK-014 has subject guardian.chip.saveEnumOmitsScout, while its claim text and preserved source assertion say Scout is present (saveEnumOmitsScout=false). The claim text is supported by the pinned enum; the subject key is inconsistent. The append-only publisher has no approved in-place semantic correction workflow, so this existing claim was not overwritten. Record it for a future controlled correction.
- Catalog coverage gap: src/data/guardians/upgrades.data.ts contains complete per-level value/cost rows for all 18 tracks. The selected existing sdk-domain-catalog-staging.mjs exports Research, Workshop, Cards/Masteries, and Perks catalogs only; it does not stage Guardians, and there is no existing D12 SDK catalog READY/batch workflow. No new adapter, workflow, or staging file was created. The canonical D12 claims preserve track maxima and aggregate costs, not every raw per-level row; full row-level catalog persistence remains an explicit gap.
- Several wiki-derived claims (including unlock/shop/slot facts) still lack a direct wiki page URL in the SDK's recorded provenance. No URL was invented and no independent live-game validation was inferred.

### Validation and canonical inventory

- Existing D12 integrity audit GKB/reports/gre-domain-12-integrity-audit.json: PASSED_WITH_WARNINGS, 0 errors, 6,416 warnings, 3,988 info. These are repository-wide saved-audit findings, not D12-only defects.
- The full GKB validator was subsequently run on the 5,466-claim tree during the D11 publication: 49 passed, 0 failed; its repository integrity audit had 0 errors and retained warnings. No D12 files changed during that run.
- Canonical D12 inventory remains 61 (5 GRE + 56 SDK); total canonical claim files remain 5,466. New D12 claims published in this revalidation: 0. No existing claim file was overwritten.

### Revalidation disposition

**Domain 12 — Guardians: CLOSED for the inspected source snapshots, with documented source, catalog, and metadata gaps.** Existing persisted claims were rechecked against the pinned GRE and SDK source evidence; no new MyTower Guardian source was present. Full per-level SDK table import remains blocked by the current selected catalog workflow's scope, and the CLM-D12-SDK-014 subject correction remains outstanding. No source claim is promoted to live-game VERIFIED.

Next roadmap domain: **Domain 13 — Perks**.
