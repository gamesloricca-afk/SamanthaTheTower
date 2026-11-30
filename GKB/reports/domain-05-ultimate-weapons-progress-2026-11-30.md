# Domain 05 — Ultimate Weapons progress report

- Status: **IN PROGRESS** — SDK graph review and canonical publication completed; GRE declaration review completed; GRE canonical ingestion remains blocked by the current D04-specific publisher workflow.
- Report date: 2026-11-30
- Canonical branch: `GKB`
- GKB HEAD before this report: `bef62c9b6cfd4c08262912e0872d019fc26e92da`
- GRE development branch: `TestAccount`
- TestAccount HEAD inspected: `d1918c66c4a2d88656800515ef648124816680ec`
- SDK: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`

## Canonical result

- Ultimate Weapons claims before this continuation: **69**.
- Ultimate Weapons claims now persisted: **120**.
- Net new canonical claims in this continuation: **+51**.
- Total canonical claim files on GKB at inspection: **4,054**.
- New claim range: `CLM-D05-UW-070` through `CLM-D05-UW-120` includes previously staged batches published during this continuation; the 51 new files added in this continuation are `CLM-D05-UW-070`–`CLM-D05-UW-120`.
- All SDK-derived claims retain source provenance and `applicableGameVersion: null`. No SDK declaration was promoted to live-game `VERIFIED`.

### SDK reconciliation

| Scope | Assertions | APPROVE | DEFER | REJECT | Canonical additions |
|---|---:|---:|---:|---:|---:|
| Base Ultimate Weapon catalog, nodes 000067–000081 | 99 | 96 | 3 | 0 | 96 |
| UW+ compartment, nodes 000249–000259 | 59 | 23 | 36 | 0 | 23 |
| Additional catalog row-count semantics assertion, node 000073 | 1 | 1 | 0 | 0 | 1 |
| **Total reviewed** | **159** | **120** | **39** | **0** | **120** |

The base UW batches 01–04B were already present as review records; batches 04A and 04B were published during this continuation, bringing the base catalog from 69 to 96 canonical claims. UW+ batch 05 then published 24 additional claims, including the separate `levelCount` clarification, bringing Domain 05 to 120.

### Publication and validation

- Batch 04A: 18 claims persisted, `CLM-D05-UW-070`–`087`; workflow run [46443755654](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46443755654).
- Batch 04B: 9 claims persisted, `CLM-D05-UW-088`–`096`; workflow run [46443919269](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46443919269).
- Batch 05: 24 claims persisted, `CLM-D05-UW-097`–`120`; publisher report: created 24, skipped 0, rejected 0; workflow run [46445422916](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46445422916).
- Full canonical validation in the successful batch-05 run: **46/46 checks passed**.
- Publisher persistence verification: all 24 approved claim files were confirmed on `GKB`.
- A self-reference in the pre-publish draft of `CLM-D05-UW-111` was corrected before the successful run. The final canonical record has no self-reference.

## Open canonical conflict

`CNF-D05-UW-001` remains **OPEN**.

The pinned SDK knowledge compartment defines `UW_PLUS_MAX_TIER = 15` and describes 15 upgrade tiers above unlock. The same SDK maps the fourth stat row in each base UW catalog to the corresponding UW+ ability, but the arrays contain 20, 15, 15, 15, 14, 15, 15, 12, and 12 rows, including level 0 (`Unlock`). The SDK tests verify the fourth-stat-to-ability mapping but do not reconcile these row counts with the global max-tier declaration. `CLM-D05-UW-106` remains `CONFLICTING`; no winner is selected and no live-game behavior is inferred.

The separate Golden Combo helper is an SDK reference model. Its exponential formula and float32 behavior are preserved as source-scoped implementation facts; the GRE metadata exposes only the `GoldenTower.HandleGoldenTowerPlusReward` declaration, not its method body. The SDK table's “X% per combo” wording remains a follow-up interpretation question, not a separately published canonical conflict in this batch.

## GRE inspection

### Source identity

- GRE JSON: `GRE/1/05_ultimate_weapons.json`
- JSON blob SHA: `20b2d026a673e499737b659b1a858fd102bcff6d`
- Companion Markdown: `GRE/1/05_ultimate_weapons.md`
- Binary source: `DOC-20261127-WA0002.bin`
- Binary SHA-256: `8266355fab717d91b51482122b66551afc62502b0f62fd8527930962cbefe81c`
- Metadata format: v39 — **not** a verified game release version.
- GRE evidence label: `DIRECT_METADATA_DECLARATIONS; behavioral meaning unverified`.

### Verified structural inventory

The actual Domain 05 JSON was parsed and cross-checked against the audit:

- 70 type records: 33 named and 37 compiler-generated/helper records.
- 1,401 fields, 904 methods, 136 properties.
- 68 decoded default candidates; decoded numeric values remain candidates, not verified gameplay values.
- `UltimateWeaponID` declares nine named UW identifiers plus `None`; numeric values -1 and 0–8 remain `DECODED_CANDIDATE`.
- `Main` declares 29 UW getter/index/cost methods. The per-UW benefit getters use `includeInBattleModifiers: bool` and return `double`; this is an interface declaration, not a formula.
- `SmartMissileType` declares `UltimateWeapon`, `UltimateWeaponPlus`, `Barrage`, and `TacticalBarrage`; numeric values 0–3 remain candidates.
- `UltimateWeaponPlusStats` declares ten fields, including `SmiteDamage`, `CoverFireCooldown`, `KillWallDamage`, `ChronoLoopBonus`, `ChargedMinesDamage`, `GoldenComboBonus`, `DeathCreepDamage`, `ConsumeDamage`, `LightRangeBonus`, and `GoldenComboCost`. The fields have no decoded defaults in this domain export.
- `BlackHoleController` declares two group transforms, two black-hole collections, and `usingSecondGroup`; their runtime semantics are not established.
- `GoldenTower` declares `HandleGoldenTowerPlusReward()`; no method body is present in this GRE evidence.
- `UltimateWeaponVFXToggleType` contains six VFX-toggle names; this is not the complete UW catalog.

The audit does not establish formulas, cooldowns, durations, target selection, hit counts, damage application, stacking, or live-game behavior. The metadata manifest explicitly lacks native method bodies, runtime type registration, serialized assets, remote configuration, and a call graph.

## GRE ingestion blocker

The current GRE workflow is not domain-agnostic:

- `.github/workflows/gkb-gre-staging.yml` is staging-only and points to the pinned `TestAccount-b338cc2b` snapshot and D04 decision log.
- `.github/workflows/gkb-publish-approved-gre-batch.yml` listens only for the D04 publish marker, asserts the 12 D04 claim IDs, and rebuilds the D04 snapshot.
- No D05 GRE snapshot, D05 decision log, or D05 canonical-publish path is present.

Therefore no new GRE metadata claims were promoted in this continuation. This is a workflow-configuration blocker, not a branch-permission failure. Do not bypass the canonical publisher by writing GRE-derived claims directly into canonical claim folders.

## Remaining gaps and next priority

1. Generalize the existing GRE controlled-publish workflow to accept a pinned D05 source snapshot and explicit D05 decisions while retaining the current D04 safeguards; do not change the canonical schema.
2. Stage narrow GRE declaration claims only where they add distinct value: the `Main` UW getter interface, the four `SmartMissileType` names, the ten `UltimateWeaponPlusStats` field declarations, and the `GoldenTower.HandleGoldenTowerPlusReward` declaration.
3. Cross-reference those declaration claims to the SDK catalog/model claims without inferring method behavior or numeric gameplay values.
4. Keep Domain 05 active until the GRE candidates are either published through the existing canonical publisher or their publication blocker is explicitly accepted and documented.

No Domain 06 work is started in this report.
