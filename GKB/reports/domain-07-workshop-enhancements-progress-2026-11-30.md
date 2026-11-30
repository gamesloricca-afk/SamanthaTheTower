# Domain 07 — Workshop Enhancements Progress Report

- Status: **COMPLETE — GRE declarations and SDK reference claims published; remaining evidence gaps documented**
- Report date: 2026-11-30
- Canonical repository: `gamesloricca-afk/SamanthaTheTower`
- Canonical branch: `GKB`
- GRE source branch: `TestAccount`
- GRE commit inspected: `d1918c66c4a2d88656800515ef648124816680ec`
- SDK: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- GKB head before this report: `ed834a3c16cc96b040e656be976d701f8908f00c`

## Objective

Review Domain 07 Workshop Enhancements from GRE `TestAccount`, cross-reference the pinned SDK 0.14.1 model and implementation, reconcile all in-scope assertions against canonical GKB, publish eligible claims through the existing GRE and SDK controlled-publish workflows, and validate persistence.

## Inspection

### Repository state

- Canonical claims before Domain 07: 4,071 total.
- Existing Domain 06 Workshop claims: 12.
- Domain 07 claims before publication: 0.
- Canonical claims after Domain 07: 4,100 total.
- Domain 07 claims after publication: **29** (4 GRE + 25 SDK).
- Net Domain 07 growth: **+29 persisted claims**.
- No schema changes. All canonical writes targeted `GKB`; `main` was not modified.

### GRE source files

Reviewed and directly cross-checked:

- `GRE/1/07_workshop_enhancements.json` — blob SHA `7a87191040379798443569fd6afcd2daa12655e2`.
- `GRE/1/07_workshop_enhancements.md` — blob SHA `5fe49524e77c2378b0056d034e9d15f751c814de`.
- `GRE/AUDIT/08_domain_07_workshop_enhancements.md` — blob SHA `9e1e317705b4f0e983fdce5c49477c624ad19b71`.
- `GRE/AUDIT/46_domain_07_workshop_enhancements_complete_structural_inventory.md` — blob SHA `859c9b1c8ed22a97f8bdbe9e009da67147d0afcb`.

Structural inventory:
- 34 type records: 8 named/non-generated and 26 compiler-generated/helper records.
- 1,899 fields, 2,296 methods, 931 properties.
- Field type references resolved: 0/1,899.
- Method return references resolved: 2,105/2,296.
- Method parameter references resolved: 892/1,143.
- 38 decoded-candidate fields: 9 in `UpgradeType`, 29 in `Main`.
- `Main` is type index 618; `PlayerData` is type index 873.

The Domain 07 named-type set is a strict subset of Domain 06's named types. No dedicated Enhancement class appears. Enhancement declarations are member-level projections of the shared `Main` and `PlayerData` types; no duplicate runtime class or duplicate entity was created.

GRE identifies:
- Enhancement-related Main stat/state fields, category-specific cost and unlock fields, tier/multi-buy fields, preset copies, and `enhancementBuyMultiplier`.
- Main method declarations including `CalculateEnhancementCosts`, `UpgradeEnhancementCostCalc`, `UpgradeUltimateEnhancementCostCalc`, category unlock/purchase handlers, `WorkshopEnhancementRespec`, and `FreeWorkshopEnhancementRespec`.
- PlayerData fields for `enhancementLevel`, `enhancementDefenseLevel`, `enhancementUtilityLevel`, tier-unlock state, category spending totals, buy multiplier, and preset-specific enhancement state.

The audit marks `ATTACK_ENHANCEMENT_COUNT = 6`, `DEFENSE_ENHANCEMENT_COUNT = 6`, and `UTILITY_ENHANCEMENT_COUNT = 6` as `DECODED_CANDIDATE`. These values were preserved as a `HYPOTHESIS`, not promoted to `VERIFIED`.

### TheTowerSDK source and graph

- Package: `thetowersdk@0.14.1`.
- Exact source commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`.
- SDK knowledge graph: version 3, generated for 2026-10-15; SHA-256 pinned in the SDK staging provenance as `5208cb1ceb6051279a9da721d4b26ee5c67950eaa4c71eedba71d07233fe86d9`.
- Workshop compartment: 23 nodes, 125 assertions.
- Domain 07 enhancement scope: 18 individual enhancement nodes (90 assertions) plus 13 enhancement-system assertions = **103 Domain 07 assertions**.
- One additional assertion in the enhancement-system node has subject `workshop` and belongs to Domain 06; it was routed back and published there as `CLM-D06-SDK-007`.

SDK sources and tests reviewed:
- `src/knowledge/compartments/workshop.ts`
- `src/save/catalogs/indexes.data.ts`
- `src/data/workshop/costs.ts`
- `src/data/workshop/discounted-costs.ts`
- `src/data/workshop/enhancement-costs.json`
- `src/data/workshop/enhancement-progress-definitions.ts`
- `src/mechanics/effective-paths/enhancement-costs.ts`
- `tests/data/workshop-cost-bounds.test.ts`
- `tests/data/workshop-cost-conventions.test.ts`
- `tests/data/enhancement-ladders.test.ts`
- `tests/knowledge/enhancement-cost-curves.test.ts`
- `tests/mechanics/effective-paths-enhancement-costs.test.ts`

The SDK catalog describes 18 enhancement records, six in each of Attack, Defense, and Utility. Its shorthand labels and catalog metadata are model/source facts, not independent confirmation of the current live client. SDK `readAgainstVersion: v28.3.0` remains source context and was not mapped to Samantha `applicableGameVersion`.

## Reconciliation

### GRE

Four claims were staged and explicitly reviewed:
- 3 declaration claims approved as `VERIFIED`, where verification means only that the metadata declarations exist.
- 1 decoded-count candidate approved as `HYPOTHESIS`.
- No GRE conflict record was identified.
- The shared `Main` and `PlayerData` types were handled as shared types, not duplicated per domain.

### SDK

The Domain 07 SDK review batch contains 104 decisions:
- **25 APPROVE** — 18 enhancement shorthand identity claims and 7 system-level claims.
- **79 DEFER** — retained as supporting/source metadata rather than separate gameplay claims.
- 0 rejected.
- 0 conflicts.

The deferred assertions comprise:
- 72 per-enhancement supporting assertions: category, catalog-row resolution, SDK save-catalog index, and category-agreement metadata.
- 6 enhancement-system supporting assertions.
- 1 cross-domain base Workshop section-discount assertion, whose subject is `workshop`; this was routed to Domain 06 and published as `CLM-D06-SDK-007`.

The SDK save-catalog index assertions were not promoted as game binary offsets. The existing decisions explicitly preserve them for later integration review. No SDK source verification label was mapped to Samantha `VERIFIED`; all 25 SDK claims remain `EXTERNAL-UNVERIFIED`.

## New canonical knowledge persisted

### GRE — 4 claims

- `CLM-D07-GRE-001` — Main enhancement stat, cost, level, tier, multi-buy, preset, and multiplier field declarations.
- `CLM-D07-GRE-002` — Main enhancement-specific cost-calculation, unlock, category purchase, and respec method declarations. The GRE audit also lists `CalculateEnhancementCosts`, but that general method was not separately promoted in this canonical claim.
- `CLM-D07-GRE-003` — PlayerData enhancement progression, tier-unlock, spending, buy-multiplier, and preset field declarations.
- `CLM-D07-GRE-004` — candidate decoded values of 6 for each Attack/Defense/Utility enhancement-count constant; status `HYPOTHESIS`.

For GRE claims 001–003, `VERIFIED` applies only to declaration presence. No method behavior, formula, current UI list, save semantics, or live-game effect is inferred. The first three claims were published before the GRE source metadata `Version` key was added, so their canonical `provenance.sourceVersion` remains null; their exact GRE commit and metadata format are preserved in their pinned source snapshot. Claim 004 has `sourceVersion: GRE metadata format v39`. All four have `applicableGameVersion: null`.

### SDK — 25 claims

**Individual shorthand identity records**

| Claim | Enhancement | SDK/Wiki shorthand |
|---|---|---|
| `CLM-D07-SDK-001` | Damage | `dmg+` |
| `CLM-D07-SDK-002` | Rend Armor | `rend+` |
| `CLM-D07-SDK-003` | Critical Factor | `crit+` |
| `CLM-D07-SDK-004` | Damage/Meter | `dpm+` |
| `CLM-D07-SDK-005` | Super Crit Mult | `scrit+` |
| `CLM-D07-SDK-006` | Attack Speed | `as+` |
| `CLM-D07-SDK-007` | Health | `hp+` |
| `CLM-D07-SDK-008` | Health Regen | `regen+` |
| `CLM-D07-SDK-009` | Defense Absolute | `dabs+` |
| `CLM-D07-SDK-010` | Land Mine Damage | `lmd+` |
| `CLM-D07-SDK-011` | Wall Health | `wall+` |
| `CLM-D07-SDK-012` | Orb Size | `orb+` |
| `CLM-D07-SDK-013` | Cash Bonus | `cash+` |
| `CLM-D07-SDK-014` | Coin Bonus | `coin+` |
| `CLM-D07-SDK-015` | Cells/Kill Bonus | `cell+` |
| `CLM-D07-SDK-016` | Free Upgrades | `fu+` |
| `CLM-D07-SDK-017` | Recovery Package | `rp+` |
| `CLM-D07-SDK-018` | Enemy Level Skip | `els+` |

These are SDK/Wiki shorthand identities only; they do not assert effect values or formulas.

**System-level records**

- `CLM-D07-SDK-019` — SDK model's enhancement-system boundary and unlock prerequisites: Tier 12 Wave 60, Workshop Enhancement lab, lab cost 5 billion coins and approximately 6.7 days; later enhancements in a category are described as gated by spending in that category.
- `CLM-D07-SDK-020` — 18 modeled enhancements, six in each of Attack, Defense, and Utility.
- `CLM-D07-SDK-021` — per-stat level-cap map: Damage 400, Rend Armor 400, Critical Factor 400, Damage/Meter 400, Super Crit Mult 400, Attack Speed 75; Health 400, Health Regen 400, Defense Absolute 400, Land Mine Damage 400, Wall Health 400, Orb Size 200; Cash Bonus 300, Coin Bonus 200, Cells/Kill Bonus 200, Free Upgrades 100, Recovery Package 400, Enemy Level Skip 60.
- `CLM-D07-SDK-022` — six distinct cost curves, nine cost-table objects, 14 keys sharing a curve, and the modeled level-17 cost step.
- `CLM-D07-SDK-023` — cost-table row coverage is distinct from gameplay enhancement caps; the SDK contains arrays with 600, 300, 250, 150, 100, and 60 rows, and the helper functions expose separate concepts for cost-table coverage and per-stat cap.
- `CLM-D07-SDK-024` — every enhancement's first-level coin cost is 5,000,000,000; the SDK single-level helper applies global/Vault and category lab discounts, while its cumulative-spend helper omits the category lab discount.
- `CLM-D07-SDK-025` — Enhancement section discount maximum 30% in 0.3-point steps and Enhancement Vault discount maximum 25% in 2.5-point steps.

All 25 SDK claims are `EXTERNAL-UNVERIFIED`, retain SDK package/version/commit and source provenance, and have `applicableGameVersion: null`.

## Conflicts and limitations

- No Domain 07 conflict record was identified.
- The GRE candidate values of six per category agree with the SDK model's six-per-category catalog, but this agreement does not prove that the decoded constants represent the current live effect count. Claim `CLM-D07-GRE-004` remains `HYPOTHESIS`.
- The SDK's per-enhancement category, catalog-row resolution, and save-index assertions remain deferred. In particular, an SDK import-catalog index is not automatically a game binary offset or proof of save serialization.
- The 18 shorthand claims are Wiki-derived model labels, not proof of current in-game UI wording or enhancement effects.
- The 5-billion-coin Workshop Enhancement lab research cost in `CLM-D07-SDK-019` is a different transaction from the 5-billion-coin first-level price for each enhancement in `CLM-D07-SDK-024`. Equal numeric amounts do not make them the same cost.
- Enhancement section discount 30% and Enhancement Vault discount 25% are distinct from the base Workshop section discount 49.5% recorded in Domain 06 as `CLM-D06-SDK-007`. No global combined discount cap was inferred.
- GRE provides no native method bodies for enhancement cost calculation, unlock, purchase, or respec behavior.
- The SDK's `readAgainstVersion: v28.3.0` is not a Samantha game-version assignment. No verified live-game build was established.

## Implementation and publication

### GRE

- Pinned source snapshot: `GKB/staging/gre-source-snapshot/TestAccount-d1918c66-domain07/`.
- Review decisions: `GKB/staging/gre-import/decisions-d07-d1918c66.jsonl`.
- Controlled workflow: `.github/workflows/gkb-publish-approved-gre-d07-batch.yml`.
- First GRE publish report: `GKB/reports/gre-domain-07-publish-report.json` — 3 created.
- Follow-up report: `GKB/reports/gre-domain-07-publish-report-batch02.json` — 1 created, 3 existing IDs skipped, 0 rejected.
- Initial GRE claim commit: `75f5b21bd88c4c647e854f5f159daa0fac5ab637`.
- Final GRE publication commit: `9f56e9f1228243fcf50419bae65bbcb9eb0740e3`.
- Final GRE publish workflow: https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46457298036 — SUCCESS.

### SDK

- Reviewed batch: `GKB/staging/sdk-review-batches/batches/domain-07-workshop-enhancements-2026-11-30.json`.
- Canonical publisher report: `GKB/reports/sdk-controlled-publish-report.json` — 25 created, 0 skipped, 0 rejected.
- SDK controlled-publish commit: `ae8016d34b77d2fb5155402ba9213a865a8859a7`.
- SDK controlled-publish workflow: run `46456315187` — SUCCESS.

## Validation

- GRE follow-up publisher: 1 created, 3 skipped as existing IDs, 0 rejected, 0 exact semantic duplicates rejected.
- All 4 GRE claims were found by canonical Workshop Enhancements search; statuses returned as 3 `VERIFIED` declaration claims and 1 `HYPOTHESIS`.
- SDK controlled publisher verified 25 approved decisions and 25 persisted files.
- Final full GKB validation suite: **46 checks passed, 0 failed**.
- Final canonical integrity audit: `PASSED_WITH_WARNINGS`; 4,100 records; 10,104 findings total; 0 errors, 6,262 warnings, 3,842 informational findings.
- Post-publication repository workflows on the final Domain 06 report/Domain 07 canonical state:
  - GKB PR Regression: https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46457859969 — SUCCESS.
  - GKB Origin and SDK Compatibility: https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46457859932 — SUCCESS.
  - GRE Structural Metadata Inventory: https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46457859923 — SUCCESS.

Integrity audit warnings are retained and reported; this is not a warning-free audit.

## Canonical result

| Metric | Before Domain 07 | After Domain 07 | Net |
|---|---:|---:|---:|
| Canonical claim files | 4,071 | 4,100 | +29 |
| Domain 07 Workshop Enhancements claims | 0 | 29 | +29 |
| GRE claims | 0 | 4 | +4 |
| SDK claims | 0 | 25 | +25 |

Persisted IDs: `CLM-D07-GRE-001` through `CLM-D07-GRE-004`, and `CLM-D07-SDK-001` through `CLM-D07-SDK-025`.

## Remaining gaps

1. Version-matched live-game evidence for the effect formulas and multipliers of the 18 enhancements.
2. Whether the SDK save-catalog indices map to actual game serialization offsets; supporting assertions remain deferred.
3. Whether the GRE decoded count constants represent current effect counts, displayed rows, maximum unlocks, or another internal count.
4. Independent confirmation of Tier 12 Wave 60 unlock conditions, lab research cost/duration, and same-category spending gates.
5. Independent confirmation of the per-stat caps and cost-table behavior; cost-array row coverage must remain separate from gameplay caps.
6. Live validation of the single-level versus cumulative-spend discount calculations, rounding, and purchase transaction order.
7. Domain 08 must review the Workshop Enhancement lab and its Research data before any `GATES` relationship is added.

## Next priority

Proceed to **Domain 08 — Research**. Cross-reference the Workshop Enhancement lab and unlock prerequisites against GRE Research declarations and the pinned SDK Research source. Add relationships only where the source evidence supports them.
