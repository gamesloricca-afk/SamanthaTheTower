# Domain 06 — Workshop Progress Report

- Status: **COMPLETE — GRE and SDK candidate ingestion published; runtime/gameplay verification gaps remain open**
- Report date: 2026-11-30
- Canonical repository: `gamesloricca-afk/SamanthaTheTower`
- Canonical branch: `GKB`
- Source branch: `TestAccount`
- SDK: `thetowersdk@0.14.1`
- SDK commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- GRE inspected commit: `d1918c66c4a2d88656800515ef648124816680ec`
- GKB head before this report update: `9f56e9f1228243fcf50419bae65bbcb9eb0740e3`

## Objective

Complete the Domain 06 Workshop review using the current GRE TestAccount export and the pinned TheTowerSDK 0.14.1 source, reconcile candidates, publish eligible claims through the existing GRE and SDK controlled-publish workflows, and validate canonical persistence.

## Inspection

### Repository state and canonical counts

- GKB branch before Domain 06 publication: 4,059 canonical claim files; no `workshop` domain claim files.
- After GRE publication: 4,064 canonical claim files; 5 Workshop claims.
- After the initial SDK publication: 4,070 canonical claim files; 11 Workshop claims.
- After the cross-domain discount correction: 4,071 canonical claim files; 12 Workshop claims.
- Net Domain 06 growth: **+12 persisted claims** (5 GRE + 7 SDK).
- No schema changes were made. All canonical writes targeted `GKB`; `main` was not modified.

### GRE files reviewed

- `GRE/1/06_workshop.json`
- `GRE/1/06_workshop.md`
- `GRE/AUDIT/07_domain_06_workshop.md`
- `GRE/AUDIT/45_domain_06_workshop_complete_structural_inventory.md`

GRE structural inventory:
- 35 type records: 9 named and 26 compiler-generated/helper records.
- 1,904 fields, 2,296 methods, 931 properties.
- Field type references resolved: 0/1,904.
- Method return references resolved: 2,105/2,296.
- Method parameter references resolved: 892/1,143.
- 42 decoded candidate fields remain candidates; their numeric values were not promoted.
- GRE audit status: content reviewed; behavioral verification incomplete.

The metadata format label `v39` is not a verified game release/build version.

### SDK files and tests reviewed

Pinned SDK package version and commit were checked against `package.json` and the repository commit:
- `thetowersdk@0.14.1`
- `9a95672578fa064d71ddd54fad2ce5027a310b3a`

Workshop-related source and tests reviewed include:
- `src/knowledge/compartments/workshop.ts`
- `src/data/workshop/table.json`
- `src/data/workshop/costs.ts`
- `src/data/workshop/discounted-costs.ts`
- `src/data/workshop/progress-definitions.ts`
- `src/mechanics/workshop/damage.ts`
- `src/mechanics/workshop/overcap.ts`
- `tests/data/workshop-cost-bounds.test.ts`
- `tests/data/workshop-cost-conventions.test.ts`
- `tests/data/workshop-reference.test.ts`
- `tests/mechanics/workshop-damage.test.ts`
- `tests/mechanics/workshop-overcap.test.ts`

The SDK knowledge graph is version 3, generated for 2026-10-15. Where present, `readAgainstVersion: v28.3.0` remains SDK source context and was not mapped to Samantha `applicableGameVersion`.

## Reconciliation

### GRE batch

- 5 claims staged from the pinned GRE snapshot.
- 5 classified `NEW_CANDIDATE`.
- 5 explicitly approved.
- 0 exact duplicates, 0 conflicts, 0 invalid records, 0 unresolved source references.
- 0 conflicts were parsed for this Domain 06 GRE snapshot.

### SDK Workshop batch

The SDK full graph audit reports 125 assertions in the Workshop compartment. The Domain 06 review selected 22 base-Workshop/Interest/table/ceiling assertions for explicit disposition: 21 from the base Workshop nodes plus one cross-domain base-Workshop discount assertion found in the enhancement-system node.
- 7 approved as new canonical claims (6 in the initial batch and 1 in the cross-domain correction).
- 4 deferred as duplicate/corroborating SDK assertions.
- 10 deferred because their evidence was aggregated into the approved atomic claims.
- 1 deferred to Domain 07 because it concerns Workshop Enhancements.
- 0 rejected.
- No SDK source verification label was mapped to Samantha `VERIFIED`; all seven SDK claims remain `EXTERNAL-UNVERIFIED`.

The 18 individual enhancement records and enhancement-specific catalog claims were kept outside Domain 06 for the Domain 07 review.

## New canonical knowledge persisted

### GRE claims — declaration facts only

- `CLM-D06-GRE-001` — nine named `UpgradeType` category declarations.
- `CLM-D06-GRE-002` — four `WorkshopPanelTabs` label declarations.
- `CLM-D06-GRE-003` — Main workshop cost and multi-buy method declarations.
- `CLM-D06-GRE-004` — Main workshop tier, respec, and preset method declarations.
- `CLM-D06-GRE-005` — PlayerData workshop progression, tier, multiplier, spending, preset, tutorial, and orb-distance field declarations.

For these claims, `VERIFIED` applies only to the presence of the declarations in the inspected GRE metadata. It does not verify method behavior, purchase formulas, UI behavior, or save semantics. `applicableGameVersion` remains null.

### SDK claims — external source statements

- `CLM-D06-SDK-001` — SDK description of the three base Workshop categories and coin/cash purchase contexts.
- `CLM-D06-SDK-002` — Interest / Wave table curve: levels 0–99, approximately 0.06 percentage points per purchased level, approximately 5.94% at the final row.
- `CLM-D06-SDK-003` — SDK Wiki-derived Interest formula and application description.
- `CLM-D06-SDK-004` — 48 base Workshop stat tables; two decreasing value curves and one non-monotonic curve, identified in the pinned SDK as Shockwave Frequency, Wall Rebuild, and Knockback Force.
- `CLM-D06-SDK-005` — level-indexed `value`, `cash`, and `coins` table layout; level 0 is a starting row; final-row coin cost is zero for all 48 tables and final-row cash is zero for 17.
- `CLM-D06-SDK-006` — selected Workshop-only terminal values: Defense Percent 49.5, Thorns 99, Orbs 4, Shockwave Frequency 14.0 seconds.
- `CLM-D06-SDK-007` — base Workshop section discount ceiling 49.5%, in 0.5 percentage-point steps; explicitly distinct from Enhancement section and Enhancement Vault discounts.

All seven remain `EXTERNAL-UNVERIFIED`. These claims describe the pinned SDK source/model and are not independent proof of current live-game behavior. No SDK claim was assigned a game version.

## Conflicts and limitations

- No new Domain 06 conflict record was identified.
- GRE does not include native method bodies or a complete runtime call graph.
- GRE method declarations do not establish purchase-cost formulas, multi-buy rounding, transaction order, tier unlock rules, free-upgrade interactions, respec refund behavior, or preset runtime behavior.
- PlayerData declarations do not establish serialization details, save migration rules, or actual player account values.
- SDK table values and helper implementations remain external source evidence; the current live-game client was not independently executed or validated.
- The Interest formula/application order is Wiki-derived SDK knowledge and remains external-unverified.
- Workshop terminal values are not global stat hard caps.
- Enhancement-specific assertions are intentionally deferred to Domain 07.
- The base Workshop section discount assertion (49.5% in 0.5-point steps) is separate from the Enhancement section discount (30%) and Enhancement Vault discount (25%); no combined/global discount cap was inferred.

## Implementation and publication

### GRE publication

- Existing workflow: `.github/workflows/gkb-publish-approved-gre-d06-batch.yml`
- Workflow run: [46450780140](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46450780140)
- Canonical publisher: 5 created, 0 skipped, 0 rejected, 0 exact semantic duplicates rejected.
- Canonical publish commit: `eee046a742af08a1bce71b0e42205b113c9c653a`

### SDK publication

- Existing workflow: `.github/workflows/gkb-d01-sdk-controlled-publish.yml`
- Workflow run: [46452140823](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46452140823)
- Initial canonical publisher: 6 created, 0 skipped, 0 rejected, 0 exact semantic duplicates rejected; commit `9388a4c7ecae9dc2218edb3b6181fa7bde185d87`.
- Cross-domain correction publisher: 1 created, 0 skipped, 0 rejected, 0 exact semantic duplicates rejected; report `GKB/reports/sdk-domain-06-base-workshop-discount-publish-report.json`; commit `71c23ea41d6f6d14fa162d9414a927ce5eda7608`.
- Cross-domain correction workflow: [46454006251](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/46454006251) — SUCCESS.

## Validation

### GRE batch

- GRE staging: 5 claims parsed, 1 source parsed, 0 conflicts, 0 invalid, 0 unresolved references.
- Canonical record/schema and search checks passed.
- Integrity audit: `PASSED_WITH_WARNINGS`; 0 errors, 6,223 warnings, 3,806 informational findings (10,029 total).
- All five new GRE claims were found by canonical Workshop-domain retrieval.

### SDK batch

- Canonical publisher verified all six approved decisions and all six persisted files.
- Canonical search and claim-schema checks passed.
- Initial full GKB validation suite: **46 passed, 0 failed**; integrity audit `PASSED_WITH_WARNINGS`, 0 errors, 6,229 warnings, 3,812 informational findings (10,041 total; 4,070 records).
- Cross-domain correction full GKB validation suite: **46 passed, 0 failed**; integrity audit `PASSED_WITH_WARNINGS`, 0 errors, 6,230 warnings, 3,813 informational findings (10,043 total; 4,071 records).
- Both SDK publication workflows concluded SUCCESS.

Integrity warnings are retained and reported; they are not described as a warning-free validation.

## Canonical result

| Metric | Before Domain 06 | After Domain 06 | Net |
|---|---:|---:|---:|
| Canonical claim files | 4,059 | 4,071 | +12 |
| Workshop-domain claim files | 0 | 12 | +12 |
| GRE claims | 0 | 5 | +5 |
| SDK claims | 0 | 7 | +7 |

Persisted IDs: `CLM-D06-GRE-001` through `CLM-D06-GRE-005`, and `CLM-D06-SDK-001` through `CLM-D06-SDK-007`.

## Remaining gaps

1. No verified game release/build identity is available for the GRE metadata v39 snapshot.
2. Workshop cost curves, discounts, cost rounding, multi-buy behavior, and purchase transaction order require version-matched runtime/native evidence before promotion beyond SDK-only status.
3. Tier gates, free-upgrade interactions, respec refunds, preset application, and PlayerData save/migration semantics remain unresolved.
4. SDK-derived Interest timing/formula statements need independent confirmation.
5. Workshop-only maxima must remain distinct from global stat caps.
6. Domain 07 must separately review enhancement count, unlock requirements, per-enhancement caps, cost curves, discounts, and the 18 enhancement records.
7. Cross-domain candidates must be reviewed in their owning roadmap domains rather than silently duplicated here.

## Next priority

Proceed to **Domain 07 — Workshop Enhancements**. Preserve the Domain 06 boundary: enhancement-specific claims deferred from this batch are not treated as Domain 06 facts.


## Additional direct inspection and provenance notes

### GRE JSON cross-check

The raw `GRE/1/06_workshop.json` blob was parsed directly at the pinned `TestAccount` commit, not inferred only from the audit summary. The relevant declarations are:

- `UpgradeType`, type index 589: `value__`, `Attack`, `Defense`, `Utility`, `WorkshopAttack`, `WorkshopDefense`, `WorkshopUtility`, `EnhancementAttack`, `EnhancementDefense`, `EnhancementUtility`.
- `WorkshopPanelTabs`, type index 1047: `value__`, `Attack`, `Defense`, `Utility`, `UltimateWeapon`.
- `Main`, type index 618: 946 fields, 487 methods, 62 properties. Directly inspected method names include `AddUpgradeCostMultiplier`, `GetUpgradeCostMultiplier`, `MultBuyCalc`, `MultBuySpecial`, `UpgradeCostCalc`, `UpgradeDefenseCostCalc`, `UpgradeUtilityCostCalc`, `UpgradeWorkshopCostCalc`, `WorkshopUpgradeTier`, `WorkshopRespec`, `Button_WorkshopPresetSelect`, `CanApplyWorkshopPresetForBattle`, and `FreeWorkshopRespec`.
- `PlayerData`, type index 873: 836 fields, 1,674 methods, 835 properties. Directly inspected examples include `upgradeWorkshopLevel`, `upgradeWorkshopDefenseLevel`, `upgradeWorkshopUtilityLevel`, `upgradeTierUnlocked`, `upgradeAttackTierEverUnlocked`, `totalFreeAttackUpgrades`, `totalWorkshopUpgradesBought`, `totalCoinsSpentWorkshop`, `currentWorkshopPreset`, `presetUpgradeWorkshopLevel`, `workshopOrbDistance`, and `savedWorkshopOrbDistance`.

The source-version parser did not populate the canonical `provenance.sourceVersion` field for the five GRE claims (`null`). The GRE metadata format v39 and exact source commit remain preserved in the source snapshot and claim evidence; this is recorded as a provenance-parser gap, not a missing source pin. No game version was inferred.

### SDK table and mechanics cross-check

The pinned `WORKSHOP_DATA` and `WORKSHOP_IMPORT_CATALOG` were parsed directly:

- 48 base Workshop stat tables and 48 unique import-catalog indices (0–47), distributed across Attack, Defense, and Utility.
- Decreasing value curves: Shockwave Frequency and Wall Rebuild.
- Non-monotonic value curve: Knockback Force.
- `Interest / Wave`: 100 rows (levels 0–99), from 0 at level 0 to approximately 5.94 at level 99.
- Selected terminal table values: Defense Percent 49.5, Thorns 99, Orbs 4, and Shockwave Frequency 14.0 seconds at level 40.

The SDK also contains two distinct Damage calculation contexts:

1. `src/mechanics/workshop/damage.ts` implements `workshopDamageAtLevel`, with a 0.077 quadratic term and threshold bands. Its SDK test compares the result against all 6,001 rows of the shipped Damage table and reports a worst relative difference of approximately 4.15e-7 (the table's rounding). It also defines the effective Damage level as the bought level minus the nonnegative `damageDecayPenalty`, floored at zero.
2. `src/mechanics/workshop/attack-stats.ts` implements a separate `workshopDamageCurve` for the out-of-round preview path. It uses a 1e-6 quadratic core and then multiplies by catalog, card, and relic factors; the mechanics test checks the core at level 100. The SDK map labels this file as attack preview stats, distinct from the table-matching Damage implementation.

These functions are not treated as a confirmed conflict because they serve different documented contexts and are not directly comparable without tracing the preview call sites and the meaning of `catalogMult`. No Damage formula claim was added from this code-only comparison. The effective Damage level, overcap path, and preview/formula reconciliation remain appropriate follow-up work for Domain 17 — Formulas and Calculations.

The SDK `overcap.ts` separately defines a normal in-run Workshop cap of 6,000 and scales Health/Health Regen above it using the Damage-curve ratio. This is recorded as an SDK model observation, not promoted as independently verified live-game behavior.


## Cross-domain assertion routed back to Domain 06

A direct review of the SDK enhancement-system graph node found one assertion whose actual subject is `workshop`, not `workshopEnhancement`:

- Staging record: `sdk-graph-node-000193-assertion-014`.
- Assertion: `subject = workshop`, `predicate = sectionDiscountMaxPct`, `value = 49.5`.
- Source: pinned `src/knowledge/compartments/workshop.ts` at SDK commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.
- The source distinguishes the base Workshop section discount (49.5%, 0.5-point steps), Enhancement section discount (30%, 0.3-point steps), and Enhancement Vault discount (25%, 2.5-point steps).
- The assertion was routed to Domain 06 and persisted as `CLM-D06-SDK-007`, status `EXTERNAL-UNVERIFIED`. It is a section-discount ceiling, not a global combined-discount cap.

The Workshop compartment therefore contains 125 assertions overall: 22 were assigned to Domain 06 (21 base Workshop assertions plus this one cross-domain assertion); 103 enhancement assertions remain in Domain 07 (90 across 18 enhancement records plus 13 enhancement-system assertions). The Domain 07 review separately included the cross-domain assertion in its initial 104-record decision file as deferred, then routed it to this Domain 06 batch.
