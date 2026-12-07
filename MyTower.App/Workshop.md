# MyTower.app — Workshop and Enhancements

**Original inspection:** 2026-12-05  
**Latest audit update:** 2026-12-07  
**Coverage:** Complete reference-side catalogue crosswalk for 48 base Workshop upgrades and 18 Enhancements. Historical MyTower indexed captures cover 15/48 base routes and 5/18 Enhancement routes; the 2026-12-07 direct retrieval pass attempted all 66 routes but returned 62 inaccessible results, four shell-only pages, and zero readable numeric tables. This is not a complete MyTower level-by-level extraction.



## Current audit status — 2026-12-07

- **Reference catalogue:** 48/48 base Workshop upgrades and 18/18 Enhancements cross-referenced against the pinned SDK and versioned Tower Hub references.
- **MyTower evidence:** historical indexed captures remain 15/48 base routes and 5/18 Enhancements. The latest direct retrieval attempt returned 62 `TIDAK DAPAT DIAKSES`, four page shells without readable tables, and zero usable numeric tables.
- **Shell-only routes:** base Defense Absolute and Enemy Health Level Skip; Enhancement Attack Speed + and Coin Bonus +. Shell-only means the page shell was returned but no table content was readable.
- **SDK provenance:** `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`. Preserve the auxiliary cost-array/effective-paths layer separately from the older progression-definition/test layer.
- **Version handling:** Tower Hub's 2026-07-29 snapshot and its later v29.0.5 snapshot (verified 2026-11-01) are retained as dated variants, not merged.
- **Completion:** reference catalogue complete; MyTower numeric reconciliation incomplete. Inaccessible MyTower values remain unknown and are not substituted with SDK/Tower Hub values.

**Editorial chronology:** sections dated 2026-12-05 and earlier 2026-12-06 checkpoints are retained as an audit trail. Where they state provisional gaps or next actions that differ from this current status, use the later consolidation (2026-12-06), numeric reference pass (2026-12-06), and direct-access audit (2026-12-07). In particular, the earlier Free Utility Upgrade cap interpretation of 56 is superseded by 99 purchases; its remaining cap discrepancy is resolved to the extent documented in the later cross-check.

## Route families

- Workshop upgrades: `/workshop/upgrade/{attack|defense|utility}/{upgrade-name}`
- Workshop Enhancements: `/workshop/enhancement/{attack|defense|utility}/{enhancement-name}`

Observed individual routes:
- Attack: Attack Speed, Critical Chance
- Defense: Health, Health Regen, Defense Absolute
- Utility: Recovery Amount, Max Recovery, Enemy Health Level Skip, Coins / Kill Bonus, Free Utility Upgrade
- Enhancements: Health +, Coin Bonus +, Cash Bonus +, Free Upgrades +

## Common Workshop table behavior

The individual upgrade pages expose:
- Current progress / level input
- Maximum level indicator
- Coin cost, cumulative coin cost, and remaining coin cost
- Cash cost, cumulative cash cost, and remaining cash cost (on pages where applicable)
- Lab-based discount note for the upgrade family
- Table / Graph and column controls on pages with expanded table UI

Workshop upgrade tables are not the same as in-run cash upgrades conceptually: these pages show permanent upgrade levels and their cost progression. The exact visible values depend on page, current progress, and applicable discount state.

## Sample — Attack Speed

Source: https://mytower.app/workshop/upgrade/attack/Attack%20Speed

| Level | Value | Coin cost | Cumulative coins | Cash cost | Cumulative cash |
|---:|---:|---:|---:|---:|---:|
| 0 | 1.00 | — | 0 | — | 0 |
| 1 | 1.05 | 30 | 30 | 5 | 5 |
| 2 | 1.10 | 56 | 86 | 7 | 12 |
| 3 | 1.15 | 92 | 178 | 10 | 22 |
| 4 | 1.20 | 140 | 318 | 15 | 37 |
| 5 | 1.25 | 200 | 518 | 21 | 58 |
| 6 | 1.30 | 274 | 792 | 28 | 86 |

Page max shown: 99 levels. The table note reports attack discount lab 0 (0% off) in this snapshot.

## Sample — Defense Health

Source: https://mytower.app/workshop/upgrade/defense/Health

- Page max shown: 6,000.
- The page explicitly states levels above 6,000 cannot be bought.
- It exposes current progress and a level-above-cap input.
- The displayed level-0 value is 5; level 1 is 10; level 2 is 15.08.
- Cost columns include coins and cash, both cumulative and remaining.

## Sample — Utility Recovery Amount

Source: https://mytower.app/workshop/upgrade/utility/Recovery%20Amount

| Level | Value | Coin cost | Cumulative coins | Cash cost | Cumulative cash |
|---:|---:|---:|---:|---:|---:|
| 0 | 0.14 | — | 0 | — | 0 |
| 1 | 0.14 | 1.00K | 1.00K | 30 | 30 |
| 2 | 0.15 | 1.05K | 2.06K | 41 | 71 |
| 3 | 0.15 | 1.16K | 3.22K | 57 | 128 |
| 4 | 0.16 | 1.45K | 4.67K | 80 | 208 |
| 5 | 0.16 | 2.09K | 6.76K | 112 | 320 |

The page note reports utility discount lab 0 (0% off) in this snapshot.

## Common Enhancement table behavior

Enhancement pages expose:
- Current progress
- Batch increments (x1, x5, x10, x100)
- Table / Graph and column controls
- Level, multiplier/value, per-level coin cost, cumulative coin cost, and remaining coin cost
- Coin reduction by lab × vault, shown as a percentage off

Example routes:
- Health +: https://mytower.app/workshop/enhancement/defense/Health%20%2B
- Coin Bonus +: https://mytower.app/workshop/enhancement/utility/Coin%20Bonus%20%2B
- Cash Bonus +: https://mytower.app/workshop/enhancement/utility/Cash%20Bonus%20%2B
- Free Upgrades +: https://mytower.app/workshop/enhancement/utility/Free%20Upgrades%20%2B

Selected snapshot: Coin Bonus + starts at 1.00× at level 0, 1.01× at level 1 (5.00B coins), 1.02× at level 2 (6.25B coins), and 1.03× at level 3 (12.46B coins). These are page-state values, not a universal price table for other enhancements.

Source: https://mytower.app/workshop/enhancement/utility/Coin%20Bonus%20%2B

## Coverage gaps

- All upgrade names under the three Workshop categories have not been enumerated.
- All enhancement names under Attack, Defense, and Utility have not been enumerated.
- Full level tables and exact maximums have not been captured for every item.
- Current progress, lab discounts, vault discounts, and imported-save state need controlled comparisons before deriving general cost formulas.
- No cost formula should be inferred from a handful of table rows.


## Additional Utility upgrade sample — Free Utility Upgrade

Source: https://mytower.app/workshop/upgrade/utility/Free%20Utility%20Upgrade

The page shows a maximum level of 56 and a linear value progression of +0.5 per level (level 0 = 0, level 1 = 0.5, through level 56 = 28). Its table includes per-level and cumulative Coins and Cash, plus remaining amounts. In the indexed default state, the total cost is 4.05M coins and 506.57K cash. The displayed utility discount lab is level 0 (0% off).

Selected rows:

| Level | Value | Coins | Total coins | Cash | Total cash |
|---:|---:|---:|---:|---:|---:|
| 0 | 0 | — | 0 | — | 0 |
| 1 | 0.5 | 100 | 100 | 16 | 16 |
| 2 | 1 | 143 | 243 | 21 | 37 |
| 3 | 1.5 | 196 | 439 | 29 | 66 |
| 10 | 5 | 966 | 4.45K | 147 | 668 |
| 20 | 10 | 3.66K | 27.18K | 551 | 4.11K |
| 30 | 15 | 8.63K | 89.09K | 1.26K | 13.27K |

The indexed excerpt includes selected later rows but not a complete level-by-level table. Omitted costs are intentionally not interpolated.

## Additional directly indexed Workshop samples — 2026-12-05

### Max Recovery

Route: https://mytower.app/workshop/upgrade/utility/Max%20Recovery

The indexed page shows a Utility upgrade table with per-level and cumulative Coins and Cash, plus remaining Coins and Cash. Its displayed starting value is 1.5; level 1 is 1.53 and level 12 is 1.86. The page's initial snapshot reports remaining totals of 15.77T coins and 1.04B cash. These are page-state values, not a complete max-level or universal cost record.

### Recovery Amount

Route: https://mytower.app/workshop/upgrade/utility/Recovery%20Amount

The indexed table exposes the same paired currency columns (Coins and Cash) and cumulative/remaining totals. The displayed starting value is 0.14; the first levels show 0.14, 0.15, and 0.16 after rounding. The initial snapshot reports 1.33T remaining coins and 173.15M remaining cash. Do not derive its internal precision or formula from the rounded display.

### Enemy Health Level Skip

Route: https://mytower.app/workshop/upgrade/utility/Enemy%20Health%20Level%20Skip

The indexed page exposes a current-progress control, Levels above 6000 control, x1/x5/x10/x100 purchase-step buttons, Table/Graph views, and expandable columns. Its note states that levels above 6000 cannot be bought. The displayed row values and prices are an indexed snapshot and are not copied here as a complete table.

### Enhancement samples

- Free Upgrades +: https://mytower.app/workshop/enhancement/utility/Free%20Upgrades%20%2B — table and graph controls; displayed level value rises from 1 at level 0 to 1.01 at level 1, with costs reduced by a lab × Vault discount.
- Cash Bonus +: https://mytower.app/workshop/enhancement/utility/Cash%20Bonus%20%2B — table and graph controls; displayed value rises by 0.01 per level in the visible rows. The displayed total cost is 441.24s in that page snapshot.

These are examples of page-specific columns and visible rows only. Do not infer missing max levels, all costs, discount formulas, or full category catalogues from the excerpts.

### Health upgrade cap

Route: https://mytower.app/workshop/upgrade/defense/Health

The indexed page explicitly exposes Levels above 6000 and states that levels above 6000 cannot be bought. The page includes separate coin and cash cost columns, cumulative totals, and remaining balances. This cap statement is specific to the inspected Health page; do not generalize it to every Workshop upgrade without checking the relevant page.

Sources: the direct MyTower routes listed above.


## Additional directly indexed samples — Utility and Enhancement routes

### Coins / Kill Bonus

Route: https://mytower.app/workshop/upgrade/utility/Coins%20%2F%20Kill%20Bonus

The indexed default table shows Level 0 value 1.00, Level 1 value 1.01, and Level 10 value 1.10. It exposes per-level and cumulative Coins and Cash, plus remaining totals. The visible initial snapshot reports 19.47M remaining coins and 653.64K remaining cash. Selected rows:

| Level | Value | Coins | Total coins | Cash | Total cash |
|---:|---:|---:|---:|---:|---:|
| 0 | 1.00 | — | 0 | — | 0 |
| 1 | 1.01 | 50 | 50 | 10 | 10 |
| 2 | 1.02 | 83 | 133 | 12 | 22 |
| 3 | 1.03 | 126 | 259 | 15 | 37 |
| 4 | 1.04 | 180 | 439 | 19 | 56 |
| 5 | 1.05 | 248 | 687 | 24 | 80 |
| 10 | 1.10 | 838 | 3.52K | 61 | 301 |

These are selected values from the indexed page state; no cost formula is inferred.

### Enemy Level Skip +

Route: https://mytower.app/workshop/enhancement/utility/Enemy%20Level%20Skip%20%2B

The page exposes a separate Enhancement route with current-progress control, x1/x5/x10/x100 increments, Table/Graph views, expandable columns, and a lab × Vault coin-reduction note. The visible sample starts at 1.00 at level 0, 1.01 at level 1 (5.00B coins), 1.02 at level 2 (15.50B), and 1.03 at level 3 (202.98B). Later displayed rows include level 22 at 1.22; this is not a complete table extraction.

### Coin Bonus +

Route: https://mytower.app/workshop/enhancement/utility/Coin%20Bonus%20%2B

A recheck shows a page-state table with value 1.00 at level 0, 1.01 at level 1 (5.00B coins), 1.02 at level 2 (6.25B), and 1.03 at level 3 (12.46B). The page exposes current progress, x1/x5/x10/x100 increments, Table/Graph views, and expandable columns. Its indexed initial snapshot reports 2.99S remaining; this is a page-state total, not a universal balance.

### Cash Bonus +

Route: https://mytower.app/workshop/enhancement/utility/Cash%20Bonus%20%2B

The visible table shows 1.00 at level 0, 1.01 at level 1, and increments of 0.01 through the captured rows. The page exposes the same Enhancement controls and a lab × Vault discount note. Its displayed total cost is 441.24s in this indexed snapshot. Preserve the site's suffix as displayed; no conversion or formula is inferred.

### Free Utility Upgrade — cross-check

Route: https://mytower.app/workshop/upgrade/utility/Free%20Utility%20Upgrade

The indexed page shows 56 maximum levels and value increments of 0.5 per level. It exposes paired Coins/Cash per-level, cumulative, and remaining columns. The default snapshot reports 4.05M coins and 506.57K cash to max. Selected early rows are already recorded above; the complete table was not captured.

All values in this section are MyTower-displayed table snapshots with the visible default progress/discount context. They are not independently verified game data and should not be generalized to other accounts or versions.
## Attack and Defense expansion — direct page recheck, 2026-12-05
The following individual routes were surfaced as readable MyTower pages. The rows below are page-state samples, not complete cost schedules.

### Attack — Critical Chance

Route: https://mytower.app/workshop/upgrade/attack/Critical%20Chance

- The page shows a maximum level of 79 in the indexed snapshot.
- Value progression in the visible rows is 1 at level 0, then 2, 3, 4, 5, and 6 at levels 1–5.
- Visible coin costs for levels 1–5 are 50, 76, 109, 153, and 206; cumulative coins are 50, 126, 235, 388, and 594.
- Visible cash costs for levels 1–5 are 4, 6, 9, 13, and 18.
- The page exposes the standard Attack-family discount note and table.

### Attack — Rend Armor Mult

Route: https://mytower.app/workshop/upgrade/attack/Rend%20Armor%20Mult

- The indexed page shows a maximum level of 299.
- The initial value rounds to 0 at levels 0–3 and to 0.01 at level 4; the displayed precision is therefore too coarse to infer the underlying increments at early levels.
- Level 1 costs 600.00M coins and 200 cash; level 20 shows cumulative 12.51B coins and 4.46M cash.
- The indexed default snapshot reports total cost of 15.34Q coins and 3.80q cash.
- Do not interpret the rounded display as a zero effect at levels 0–3 or derive a precision formula from it.

### Defense — Defense Absolute

Route: https://mytower.app/workshop/upgrade/defense/Defense%20Absolute

- The indexed snapshot shows a maximum level of 5,000.
- Value is 0 at level 0, 0.5 at level 1, 1.52 at level 2, 2.56 at level 3, and 3.62 at level 4.
- Level 1 costs 50 coins and 3 cash; level 2 costs 75 coins and 5 cash.
- The page exposes coin and cash per-level, cumulative, and remaining columns.
- The initial snapshot reports 1.23T remaining coins and 27.85B remaining cash.

### Defense — Lifesteal

Route: https://mytower.app/workshop/upgrade/defense/Lifesteal

- The indexed snapshot shows a maximum level of 80.
- The displayed value progresses from 0 at level 0 to 0.1, 0.2, 0.29, 0.39, and 0.48 at levels 1–5.
- Level 1 costs 60 coins and 10 cash; level 5 costs 215 coins and 31 cash.
- The table exposes per-level and cumulative/remaining coin and cash columns.

### Defense — Thorns

Route: https://mytower.app/workshop/upgrade/defense/Thorns

- The indexed snapshot shows a maximum level of 99.
- The displayed value is 0 at level 0, then 1, 2, 3, 4, and 5 at levels 1–5.
- Level 1 costs 60 coins and 10 cash; level 5 costs 206 coins and 31 cash.
- The table exposes per-level and cumulative/remaining coin and cash columns.

### Scope note

These pages expand the direct sample set for Attack and Defense but do not enumerate every upgrade in either family. The maximums and balances are specific to the indexed snapshots. No universal price curve, level cap rule, or cross-upgrade formula is inferred.

Sources:
- https://mytower.app/workshop/upgrade/attack/Critical%20Chance
- https://mytower.app/workshop/upgrade/attack/Rend%20Armor%20Mult
- https://mytower.app/workshop/upgrade/defense/Defense%20Absolute
- https://mytower.app/workshop/upgrade/defense/Lifesteal
- https://mytower.app/workshop/upgrade/defense/Thorns


## Additional indexed Workshop routes — 2026-12-05

The following MyTower routes surfaced in a targeted indexed-page pass. The excerpts expose opening rows and page controls; they are **partial table captures**, not complete level-by-level exports. All listed pages show the relevant family discount at level 0 (0% off) in the captured state. Coin/cash balances are snapshot outputs and are not reusable as universal account values.

### Attack — Multishot Chance

Route: https://mytower.app/workshop/upgrade/attack/Multishot%20Chance

Maximum shown: 99. The indexed excerpt exposes levels 0–11:

| Level | Value | Coins | Total coins | Cash | Total cash |
|---:|---:|---:|---:|---:|---:|
| 0 | 0 | — | 0 | — | 0 |
| 1 | 0.5 | 60 | 60 | 10 | 10 |
| 2 | 1 | 103 | 163 | 16 | 26 |
| 3 | 1.5 | 156 | 319 | 23 | 49 |
| 4 | 2 | 220 | 539 | 33 | 82 |
| 5 | 2.5 | 299 | 838 | 45 | 127 |
| 6 | 3 | 392 | 1.23K | 59 | 186 |
| 7 | 3.5 | 501 | 1.73K | 76 | 262 |
| 8 | 4 | 627 | 2.36K | 96 | 358 |
| 9 | 4.5 | 770 | 3.13K | 118 | 476 |
| 10 | 5 | 932 | 4.06K | 143 | 619 |
| 11 | 5.5 | 1.11K | 5.17K | 171 | 790 |

Indexed snapshot remaining balances: 4.26M coins and 548.77K cash. Rows after level 11 were not exposed in this excerpt.

### Defense — Health Regen

Route: https://mytower.app/workshop/upgrade/defense/Health%20Regen

Maximum shown: 6,000. The page states that levels above 6,000 cannot be bought. The indexed excerpt exposes levels 0–12:

| Level | Value | Coins | Total coins | Cash | Total cash |
|---:|---:|---:|---:|---:|---:|
| 0 | 0 | — | 0 | — | 0 |
| 1 | 0.04 | 30 | 30 | 5 | 5 |
| 2 | 0.09 | 55 | 85 | 7 | 12 |
| 3 | 0.15 | 87 | 172 | 10 | 22 |
| 4 | 0.23 | 127 | 299 | 14 | 36 |
| 5 | 0.34 | 176 | 475 | 18 | 54 |
| 6 | 0.47 | 234 | 709 | 23 | 77 |
| 7 | 0.63 | 301 | 1.01K | 28 | 105 |
| 8 | 0.82 | 379 | 1.39K | 34 | 139 |
| 9 | 1.04 | 467 | 1.86K | 42 | 181 |
| 10 | 1.29 | 566 | 2.42K | 49 | 230 |
| 11 | 1.58 | 676 | 3.10K | 58 | 288 |
| 12 | 1.91 | 798 | 3.90K | 67 | 355 |

Indexed snapshot remaining balances: 74.83T coins and 79.81B cash. These are page-state totals, not general player balances.

### Defense — Land Mine Damage

Route: https://mytower.app/workshop/upgrade/defense/Land%20Mine%20Damage

Maximum shown: 200. The indexed excerpt exposes levels 0–12:

| Level | Value | Coins | Total coins | Cash | Total cash |
|---:|---:|---:|---:|---:|---:|
| 0 | 100 | — | 0 | — | 0 |
| 1 | 110 | 500 | 500 | 25 | 25 |
| 2 | 120 | 755 | 1.25K | 34 | 59 |
| 3 | 130 | 1.04K | 2.30K | 43 | 102 |
| 4 | 140 | 1.41K | 3.71K | 55 | 157 |
| 5 | 150 | 1.91K | 5.62K | 68 | 225 |
| 6 | 160 | 2.59K | 8.21K | 84 | 309 |
| 7 | 170 | 3.50K | 11.71K | 101 | 410 |
| 8 | 180 | 4.71K | 16.41K | 121 | 531 |
| 9 | 190 | 6.26K | 22.68K | 143 | 674 |
| 10 | 200 | 8.24K | 30.91K | 167 | 841 |
| 11 | 210 | 10.69K | 41.60K | 194 | 1.03K |
| 12 | 220 | 13.68K | 55.28K | 223 | 1.26K |

Indexed snapshot remaining balances: 2.45q coins and 35.39M cash. The page shows the Defense discount lab at level 0 (0% off).

### Enhancement — Health +

Route: https://mytower.app/workshop/enhancement/defense/Health%20%2B

Maximum shown: 600. The page exposes current-progress input, x1/x5/x10/x100 increments, Table/Graph views, expandable columns, and a lab × Vault coin-reduction note. The indexed excerpt exposes levels 0–21. Selected checkpoints:

| Level | Value | Coins | Cumulative coins |
|---:|---:|---:|---:|
| 0 | 1.00 | — | 0 |
| 1 | 1.01 | 5.00B | 5.00B |
| 2 | 1.02 | 5.04B | 10.04B |
| 3 | 1.03 | 5.11B | 15.15B |
| 4 | 1.04 | 5.20B | 20.35B |
| 5 | 1.05 | 5.33B | 25.68B |
| 6 | 1.06 | 5.49B | 31.17B |
| 7 | 1.07 | 5.70B | 36.87B |
| 8 | 1.08 | 5.93B | 42.80B |
| 9 | 1.09 | 6.21B | 49.01B |
| 10 | 1.10 | 6.53B | 55.54B |
| 11 | 1.11 | 6.88B | 62.42B |
| 12 | 1.12 | 7.28B | 69.71B |
| 13 | 1.13 | 7.73B | 77.44B |
| 14 | 1.14 | 8.21B | 85.65B |
| 15 | 1.15 | 8.74B | 94.39B |
| 16 | 1.16 | 9.32B | 103.71B |
| 17 | 1.17 | 9.94B | 113.65B |
| 18 | 1.18 | 21.21B | 134.85B |
| 19 | 1.19 | 33.95B | 168.80B |
| 20 | 1.20 | 48.30B | 217.10B |
| 21 | 1.21 | 64.41B | 281.51B |

The indexed snapshot reports 441.24s remaining to max. Preserve the source suffix as displayed; the indexed excerpt does not define it here. The page's default lab and Vault discounts are both 0%.

### Extraction limitations and route status

These four pages were available as indexed text captures. Direct page opening through the available reader either failed or returned no readable lines, so this batch does not claim an interactive page session or a complete export. Only source-visible rows above are recorded; missing levels are not interpolated.

Sources:
- https://mytower.app/workshop/upgrade/attack/Multishot%20Chance
- https://mytower.app/workshop/upgrade/defense/Health%20Regen
- https://mytower.app/workshop/upgrade/defense/Land%20Mine%20Damage
- https://mytower.app/workshop/enhancement/defense/Health%20%2B


## Three-source reconciliation — GRE / MyTower.app / TheTowerSDK / Tower Hub — 2026-12-05

**Review scope:** this pass reconciles the MyTower rows already captured in this file against the pinned TheTowerSDK package and the relevant Tower Hub pages. It is a representative cross-check, not a complete extraction of every Workshop upgrade or every level. GRE is included as reverse-engineering context, not as a source of proven numeric behavior.

### 1. GRE source review

- `GRE/1/06_workshop.md` and `06_workshop.json`: 35 type records from `Assembly-CSharp.dll` metadata v39.
- `GRE/1/07_workshop_enhancements.md` and `07_workshop_enhancements.json`: 34 type records from the same metadata version.
- Both domain notes explicitly classify the material as direct metadata declarations with behavioral meaning unverified. The `UpgradeType` candidate constants distinguish Attack, Defense, Utility, WorkshopAttack/Defense/Utility, and EnhancementAttack/Defense/Utility. `Main` exposes method names including `CalculateEnhancementCosts`, `UpgradeCostCalc`, `UpgradeWorkshopCostCalc`, and `UpgradeEnhancementCostCalc`.
- **Interpretation limit:** names, enum candidates, offsets, fields, and method names do not reveal the complete runtime formula or prove the in-game cap. GRE therefore supports structural identification only in this pass; it does not independently verify the numeric tables below.

### 2. MyTower.app source status and comparison method

The following exact pages were attempted with the available direct page reader and returned no readable page body:

- `https://mytower.app/workshop/upgrade/attack/Multishot%20Chance` — **TIDAK DAPAT DIAKSES**
- `https://mytower.app/workshop/upgrade/defense/Health%20Regen` — **TIDAK DAPAT DIAKSES**
- `https://mytower.app/workshop/upgrade/defense/Land%20Mine%20Damage` — **TIDAK DAPAT DIAKSES**
- `https://mytower.app/workshop/enhancement/defense/Health%20%2B` — **TIDAK DAPAT DIAKSES**
The MyTower values already recorded earlier in this file are retained as **indexed text snapshots**, not re-labelled as a successful direct interactive-page inspection. No missing rows are interpolated.

**SDK row alignment used for comparison:** the SDK workshop table stores the purchase cost at zero-based index `L-1` for buying level `L`; the displayed stat value for level `L` is at index `L`. This is documented by the SDK cost helpers and asserted in `tests/data/workshop-cost-conventions.test.ts`. Comparing same-numbered indices for both value and cost would create a false one-level mismatch.

### 3. TheTowerSDK 0.14.1 comparison

**Pinned provenance**

- Repository: https://github.com/TmRxJD/TheTowerSDK
- Package: `thetowersdk@0.14.1`
- Commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- Relevant source files at that commit:
  - `src/data/workshop/table.json` — 48 raw stat tables; blob `9ff130308dcbfa9eb2655bea02278aa8ccf63d52`
  - `src/data/workshop/costs.ts` — runtime cost curves; blob `e3239029677cdee17b67c59c1ec762ca1ae2932a`
  - `src/data/workshop/progress-definitions.ts` — category/stat mapping; blob `2d4baeb68ff8ab93eeea7ff9e7b9642a212939f5`
  - `src/data/workshop/enhancement-progress-definitions.ts` — enhancement category and cap mapping; blob `c5f7e3e0bb6bdfd276011fb52b1ddcc7fbecb593`
  - `src/data/workshop/compute.ts` — max-level and value helpers; blob `706f1f6568e86e7600e7598bb7fea488f672e041`
  - `src/data/workshop/enhancement-costs.json` — auxiliary cost extract; blob `7a65a4cb83ecdfbd9f6e062c4110e27bc37d73f1`

**Representative table comparison**

| MyTower sample | SDK comparison | Result |
|---|---|---|
| Attack Speed, levels 1–6 | Values and coin/cash prices align after the documented index shift | MATCH |
| Multishot Chance, levels 1–11 | Values and coin/cash prices align | MATCH |
| Health Regen, levels 1–12 | Values align to MyTower's displayed precision; coin/cash prices align | MATCH |
| Land Mine Damage, levels 1–12 | Values and coin/cash prices align | MATCH |
| Coins / Kill Bonus, levels 1–10 | Values and coin/cash prices align | MATCH |
| Free Utility Upgrade, selected levels 1, 2, 3, 10, 20 and 30 | Values align; some large-number coin displays are rounded in MyTower | MATCH WITH DISPLAY ROUNDING |

These results validate only the listed rows and their table-index interpretation. They do not establish that every one of the 48 raw SDK tables has been compared with a MyTower page.

**Catalog coverage gap:** the SDK raw `table.json` contains 48 named tables, but `progress-definitions.ts` maps 47 of them into the public Workshop stat definitions. `Death Defy` is present in the raw table and absent from that category mapping. This is an SDK mapping gap, not evidence that the in-game upgrade is absent.

**SDK enhancement cap source conflict**

The package contains two different layers of enhancement data:

1. The runtime definitions derive caps from `src/data/workshop/costs.ts` through `enhancement-progress-definitions.ts`. The accompanying `tests/data/enhancement-ladders.test.ts` pins 18 enhancement ladders: eleven at 400 levels; Cash Bonus 300; Orb Size, Coin Bonus and Cells/Kill Bonus 200; Free Upgrades 100; Attack Speed 75; Enemy Level Skip 60.
2. The separate `src/data/workshop/enhancement-costs.json` says its source is `DVT_Workshop!I1:Z602` and its note defines index 0 as the cost to reach level 1. Its arrays are longer for several names (for example Health and Cash Bonus have 600 entries, Coin Bonus and Orb Size 300/250, Free Upgrades 150). The file is not imported by `src/data/workshop/index.ts`; the public runtime enhancement definitions use the TypeScript cost curves instead.

Therefore, the auxiliary JSON must not be silently treated as the runtime cap. It is retained as an internal SDK source-data discrepancy requiring upstream clarification.

### 4. Tower Hub comparison

**Pages opened in this pass** (all show last verified 2026-07-29):

- [Workshop Upgrades](https://www.tower-hub.com/wiki/workshop/workshop-upgrades) — structure and enhancement unlock overview; 9 data tables.
- [Workshop Enhancement](https://www.tower-hub.com/wiki/workshop/workshop-enhancement) — 18 enhancement descriptions and cost samples; 10 data tables.
- [Attack Upgrades](https://www.tower-hub.com/wiki/workshop/attack-upgrades) — 17 data tables.
- [Defense Upgrades](https://www.tower-hub.com/wiki/workshop/defense-upgrades) and [Utility Upgrades](https://www.tower-hub.com/wiki/workshop/utility-upgrades) — category descriptions and related-page links, not complete category cost tables themselves.
- [Health](https://www.tower-hub.com/wiki/workshop/health), [Health Regen](https://www.tower-hub.com/wiki/workshop/health-regen), [Land Mine](https://www.tower-hub.com/wiki/workshop/land-mine), [Coins Per Kill Bonus](https://www.tower-hub.com/wiki/workshop/coins-per-kill-bonus), and [Free Upgrades](https://www.tower-hub.com/wiki/workshop/free-upgrades) — individual detail pages used for the sample comparisons.

**Confirmed comparisons and clarifications**

- Attack Speed: Tower Hub shows 99 levels and the same opening value/cost rows as the MyTower and SDK samples.
- Health and Health Regen: Tower Hub states 6,000 base Workshop levels. Its Health Regen page displays whole-number values at some checkpoints; e.g. its level-1 value is displayed as 0, while the SDK/MyTower value is approximately 0.04. This is a precision/display difference, not evidence of a different underlying increment.
- Land Mine Damage: Tower Hub explicitly says 200 levels, starting at 100% and adding 10 percentage points per level to 2,100%. This resolves the apparent inconsistency in the MyTower excerpt: its “maximum 200” is the **level cap**, while level 12 legitimately displays 220. The SDK table has indices 0–200 and the same early rows.
- Coins Per Kill Bonus: Tower Hub states 149 purchased levels and a 1.00× to 2.49× progression. The SDK raw table has 150 zero-based rows (0–149), consistent with 149 purchases plus the base row.
- Free Utility Upgrade: MyTower's full indexed table now shows levels 0–99 and a total of 4.05M coins / 506.57K cash. Tower Hub states 99 purchased levels. SDK has 100 zero-based rows (0–99), including base row 0 and the terminal zero-cost row 99; the sum of purchase rows 0–98 is 4,051,023.92 coins and 506,575 cash, matching MyTower's displayed rounded totals. The earlier 'maximum 56' note was an incorrect interpretation and is superseded by this full-table evidence.
- Health enhancement: MyTower shows cap 600. Tower Hub's newer search-indexed v29.0.5 extract also says 600, while the HTML page body opened from the same Tower Hub URL is an older 2026-07-29 snapshot saying 400. SDK `enhancement-costs.json` has 600 costs, but SDK runtime `costs.ts` and `enhancement-ladders.test.ts` still implement/assert 400. The likely distinction is newer v29 data captured in the auxiliary JSON versus older runtime cost curves and older cached Tower Hub HTML. Keep the source-layer discrepancy explicit; do not describe the SDK runtime as supporting 600.

**Tower Hub limitations:** it is an unofficial fan project and its pages state that numbers are cross-checked against decoded save data and community wiki material. The pages inspected here were last verified 2026-07-29, earlier than this inspection date. Their statements are useful corroboration, not official developer confirmation or proof that they match a later game build.

### 5. Reconciliation register

| Item | Classification | Handling |
|---|---|---|
| Sample base-upgrade values/costs listed above | `EXACT_DUPLICATE` for the checked rows, allowing display rounding | Preserve source-specific attribution; no duplicate table copy needed |
| Land Mine Damage “200” versus level-12 value “220” | `SAME_SUBJECT_REVIEW` resolved by field meaning | 200 is level cap; 220 is level-12 stat value |
| Health + cap: MyTower 600; Tower Hub v29.0.5 indexed extract 600 vs older opened HTML 400; SDK auxiliary JSON 600 vs runtime/test 400 | `VERSION_VARIANT` + `CONFLICT` between source layers | Preserve the newer and older evidence separately; runtime API remains 400 in SDK 0.14.1 |
| SDK auxiliary enhancement JSON vs SDK runtime caps | `CONFLICT` within SDK package data layers | The JSON curves match Tower Hub's v29.0.5 caps; runtime `costs.ts` and tests retain older caps |
| Free Utility Upgrade: MyTower 99 vs SDK/Tower Hub 99 | `EXACT_DUPLICATE` for full level/cost schedule | 99 purchases plus base row; MyTower totals agree with SDK to display rounding |
| GRE metadata names and methods | `INSUFFICIENT_EVIDENCE` for numeric mechanics | Use for structure only, not gameplay verification |

### 6. Remaining gaps and completion status

- This is not a full Workshop catalogue reconciliation. Only representative MyTower rows are checked against the SDK and Tower Hub.
- Direct MyTower page bodies listed above remain **TIDAK DAPAT DIAKSES**. Obtain a readable rendered page/export before claiming full source revalidation.
- MyTower page coverage is incomplete for the complete Attack, Defense and Utility upgrade lists and all 18 enhancement tables.
- At this checkpoint, the Health + cap and Free Utility Upgrade cap/page-state discrepancies were still listed as unresolved. The later audit consolidation below supersedes the Free Utility Upgrade concern: the corrected indexed capture and SDK/Tower Hub totals support 99 purchases. The Health + source-layer/version discrepancy remains open.
- The SDK's 48 raw table keys versus 47 mapped definitions, and its auxiliary JSON versus runtime cap disagreement, remain recorded rather than silently repaired.
- No claim in this document is promoted to verified game behavior solely because GRE metadata, SDK declarations, or Tower Hub pages contain it.

**Historical checkpoint status (2026-12-05): PARTIALLY RECONCILED — NOT COMPLETE.** This checkpoint is superseded by the later audit consolidation and direct-access audit below; it is retained for chronology, not as the current status.


## Revalidation correction — current MyTower tables and v29 enhancement caps — 2026-12-05

This section supersedes the earlier provisional statements in this document where noted. A second indexed-source pass exposed both a previous MyTower cap misread and a version-layer mismatch in the pinned SDK.

### A. MyTower pages now surfaced by indexed search

The following exact pages have readable indexed table text, although direct page opening still returns an error or a page with zero readable lines:

- [Attack Speed](https://mytower.app/workshop/upgrade/attack/Attack%20Speed): level 0–11 rows surfaced; max shown 99; level 1 value 1.05, 30 coins, 5 cash; level 11 value 1.55, 879 coins, 87 cash.
- [Health](https://mytower.app/workshop/upgrade/defense/Health): max 6,000; page explicitly says levels above 6,000 cannot be bought; level 1 value 10, 30 coins, 10 cash.
- [Health Regen](https://mytower.app/workshop/upgrade/defense/Health%20Regen): max 6,000; page explicitly says levels above 6,000 cannot be bought; levels 1–12 are surfaced.
- [Free Utility Upgrade](https://mytower.app/workshop/upgrade/utility/Free%20Utility%20Upgrade): complete levels 0–99 are surfaced. Level 99 value 49.5; total 4.05M coins and 506.57K cash. The previous note claiming maximum 56 was incorrect and is superseded.
- [Health +](https://mytower.app/workshop/enhancement/defense/Health%20%2B): max 600; costs through level 21 surfaced; total 441.24s.
- [Coin Bonus +](https://mytower.app/workshop/enhancement/utility/Coin%20Bonus%20%2B): max 300; opening levels and prices surfaced.
- [Free Upgrades +](https://mytower.app/workshop/enhancement/utility/Free%20Upgrades%20%2B): max 150; opening rows surfaced.

The indexed Free Utility Upgrade total was independently checked against the SDK raw base table: 100 rows represent base index 0 plus 99 purchases. Summing purchase rows 0–98 gives 4,051,023.92 coins and 506,575 cash, which rounds to the MyTower displayed totals 4.05M and 506.57K. This is a strong schedule match, not a claim that every other MyTower table has been exhaustively checked.

Direct MyTower page opening remains **TIDAK DAPAT DIAKSES** for the pages where the reader returns an error/zero lines. Indexed text is therefore identified as indexed text, not a successful live interactive-page inspection.

### B. SDK 0.14.1: separate raw/auxiliary data from runtime implementation

Pinned package and commit are unchanged: `thetowersdk@0.14.1`, `9a95672578fa064d71ddd54fad2ce5027a310b3a`.

The package has a material internal version-layer mismatch:

| Enhancement family | `enhancement-costs.json` array length | Runtime `costs.ts` / test ladder |
|---|---:|---:|
| Twelve standard 600-level enhancements (including Health, Health Regen, Cash Bonus, Land Mine Damage, Recovery Package) | 600 each | 400 each |
| Attack Speed | 100 | 75 |
| Orb Size | 250 | 200 |
| Coin Bonus | 300 | 200 |
| Cells / Kill Bonus | 300 | 200 |
| Free Upgrades | 150 | 100 |
| Enemy Level Skips | 60 | 60 |

The auxiliary JSON identifies source range `DVT_Workshop!I1:Z602` and says index 0 is the cost to reach level 1. The runtime public module exports `costs.ts`, `computeWorkshopEnhancementMaxLevel`, and `getWorkshopEnhancementDefinitions`; those derive their caps from the older TypeScript cost curves. `tests/data/enhancement-ladders.test.ts` explicitly pins the old 400/300/200/100/75/60 ladder set and quotes an older oracle statement. It is not correct to cite the JSON as the SDK's current runtime cap behavior.

For the standard Health + line specifically, the auxiliary JSON's 600 prices include the MyTower checkpoints (levels 1–21) exactly at displayed precision, including level 18 = 21.21B, level 20 = 48.30B, and level 21 = 64.41B. The SDK runtime cap helper still returns 400 because its TypeScript curve is only 400 entries.

### C. Tower Hub: current search extract versus older opened HTML

Two retrieval versions of the Tower Hub pages were returned:

- Newer search-indexed extracts identify v29.0.5 and state the newer caps: twelve enhancements at 600, Attack Speed 100, Orb Size 250, Coin Bonus and Cells/Kill 300, Free Upgrades 150, Enemy Level Skips 60. [Workshop Upgrades](https://www.tower-hub.com/wiki/workshop/workshop-upgrades) and [Workshop Enhancement](https://www.tower-hub.com/wiki/workshop/workshop-enhancement).
- The opened HTML body for [Workshop Enhancement](https://www.tower-hub.com/wiki/workshop/workshop-enhancement) is stamped last verified 2026-07-29 and still describes the older caps: standard 400, Attack Speed 75, Orb Size 200, Coin Bonus/Cells-Kill 200, Free Upgrades 100, Enemy Level Skips 60.
- The opened HTML body for [Free Upgrades](https://www.tower-hub.com/wiki/workshop/free-upgrades) also says 99 levels for each base Free Attack/Defense/Utility Upgrade, but describes the separate Free Upgrades enhancement at 100 levels. The newer search-indexed v29 result says 150 for that enhancement.

This means the Tower Hub page's older opened HTML is not aligned with its newer v29 search-indexed text. Keep both retrieval timestamps/claims; do not collapse them into one definitive Tower Hub value. Tower Hub is unofficial community reference material, not official game confirmation.

### D. Updated reconciliation outcomes

- Base Free Utility Upgrade: **MATCH** — MyTower 99 purchases and displayed total match SDK table and Tower Hub's 99-level statement.
- Health + cap: **VERSION/DATA-LAYER CONFLICT** — MyTower 600; Tower Hub newer v29 extract 600 vs older opened HTML 400; SDK auxiliary JSON 600 vs SDK runtime/test 400.
- Free Upgrades + cap: **VERSION/DATA-LAYER CONFLICT** — MyTower 150; SDK auxiliary JSON 150 vs SDK runtime/test 100; Tower Hub newer indexed v29 text 150 vs older opened HTML 100.
- The same SDK/Tower Hub old-vs-new cap drift affects Attack Speed, Orb Size, Coin Bonus, Cells/Kill, and the twelve standard enhancements as tabulated above.
- Do not import the auxiliary JSON caps into runtime claims without a deliberate SDK update/release and tests. This repository only documents the source comparison; it does not alter TheTowerSDK.

### E. Still incomplete

- The complete base Workshop catalogue is not yet checked against MyTower page by page.
- The complete 18-enhancement catalogue is not yet checked against all 18 MyTower pages.
- MyTower direct page opening remains **TIDAK DAPAT DIAKSES** where noted; indexed page text is available for some routes only.
- GRE metadata remains structural evidence, not independent proof of these caps or costs.
- No canonical GKB claim is created or published by this MyTower documentation pass.

**Updated status: PARTIALLY RECONCILED — NOT COMPLETE.** Continue within `Workshop.md`; do not advance to another documentation file until the remaining MyTower routes and version differences are checked.


## Workshop source recheck — expanded base-upgrade matrix and Tower Hub version refresh — 2026-12-05

This pass extends the earlier representative sample comparison. It does not yet claim every MyTower route or every level was inspected.

### 1. MyTower indexed routes and access status

Direct browser/page-reader opens were retried for Attack Speed, Critical Chance, Health, Free Utility Upgrade, and Health +. Each returned an inaccessible-page error rather than readable HTML. Record those exact pages as **TIDAK DAPAT DIAKSES** by direct open. The indexed page extracts already preserved in this document remain usable as indexed captures, not as a direct interactive session.

The indexed material now supports these additional base-upgrade endpoints:
- Attack Speed: 99 purchases; level 1 value 1.05, 30 coins, 5 cash.
- Critical Chance: 79 purchases; level 1 value 2, 50 coins, 4 cash.
- Health: 6,000 purchases; level 1 value 10, 30 coins, 10 cash.
- Health Regen: 6,000 purchases; levels 1–12 extracted.
- Defense Absolute: 5,000 purchases; early rows extracted.
- Lifesteal: 80 purchases; early rows extracted.
- Thorns: 99 purchases; early rows extracted.
- Land Mine Damage: 200 purchases; levels 1–12 extracted.
- Coins / Kill Bonus: 149 purchases; selected rows extracted.
- Free Utility Upgrade: 99 purchases; indexed levels 0–99 and total 4.05M coins / 506.57K cash.
- Recovery Amount: 300 purchases; opening rows and values indexed.
- Max Recovery: 500 purchases; opening rows and values indexed.
- Enemy Health Level Skip: indexed controls and page context; complete row schedule not copied.

### 2. SDK 0.14.1 base table comparison

The SDK raw table is `src/data/workshop/table.json`, blob `9ff130308dcbfa9eb2655bea02278aa8ccf63d52`. It contains 48 named tables. For each purchased level L, the SDK row at index L contains the post-purchase value, while the purchase price comes from index L-1. This distinction is necessary to compare with MyTower's displayed Level L row.

| Upgrade | SDK rows | SDK cap represented | MyTower sample / endpoint | Comparison |
|---|---:|---:|---|---|
| Attack Speed | 100 | 99 purchases | Level 1 = 1.05; 30 coins / 5 cash; max 99 | MATCH |
| Critical Chance | 80 | 79 purchases | Level 1 = 2; 50 coins / 4 cash; max 79 | MATCH |
| Health | 6,001 | 6,000 purchases | Level 1 = 10; 30 coins / 10 cash; max 6,000 | MATCH |
| Health Regen | 6,001 | 6,000 purchases | Level 1 = 0.04; 30 coins / 5 cash; max 6,000 | MATCH to displayed precision |
| Defense Absolute | 5,001 | 5,000 purchases | Level 1 = 0.5; 50 coins / 3 cash; max 5,000 | MATCH to displayed precision |
| Lifesteal | 81 | 80 purchases | Level 1 ≈ 0.10; 60 coins / 10 cash; max 80 | MATCH to displayed precision |
| Thorns | 100 | 99 purchases | Level 1 = 1; 60 coins / 10 cash; max 99 | MATCH |
| Multishot Chance | 100 | 99 purchases | Levels 1–11, max 99 | MATCH |
| Land Mine Damage | 201 | 200 purchases | Level 1 = 110; 500 coins / 25 cash; max 200 | MATCH |
| Coins / Kill Bonus | 150 | 149 purchases | Level 1 = 1.01; 50 coins / 10 cash; max 149 | MATCH |
| Free Utility Upgrade | 100 | 99 purchases | Level 1 = 0.5; 100 coins / 16 cash; max 99 | MATCH |
| Recovery Amount | 301 | 300 purchases | Level 1 = 0.144; 1,000 coins / 30 cash; max 300 | MATCH |
| Max Recovery | 501 | 500 purchases | Level 1 = 1.53; 1,000 coins / 30 cash; max 500 | MATCH |
| Enemy Health Level Skip | 700 | 699 purchases | Indexed route exposes progress/controls; full MyTower rows not extracted | STRUCTURE/CAP MATCH; row-by-row comparison incomplete |
The values/costs above are representative row checks, not an assertion that every row in every table was compared. The SDK's 48 raw names include one table (`Death Defy`) not mapped by the 47 public Workshop progress definitions; retain that mapping gap separately.

### 3. Tower Hub base Workshop cross-check

The Tower Hub pages opened or indexed for this pass are recorded in [TowerHub.md](TowerHub.md). Representative results:

- Attack Speed: 99 purchases, base 1.00, +0.05 per level to 5.95; opening costs match MyTower and SDK.
- Critical Chance: 79 purchases, +1 percentage point per level to 80%; MyTower/SDK opening values and costs agree.
- Health and Health Regen: 6,000 purchases; SDK arrays contain 6,001 rows (base + purchases). Tower Hub's older Health Regen HTML table rounds the early level-1 value to 0, whereas SDK/MyTower preserve approximately 0.04. This is a display-precision difference.
- Defense Absolute: 5,000 purchases; matches SDK row count and MyTower's indexed maximum.
- Land Mine Damage: 200 purchases, base 100%, +10 percentage points per level to 2,100%; matches MyTower and SDK. A “200” maximum is a level count, not a stat value.
- Lifesteal: 80 purchases, maximum displayed 4.46%; matches the SDK row count and MyTower's indexed max.
- Thorns: 99 purchases, maximum 99%; matches SDK and MyTower.
- Coins Per Kill: 149 purchases, 1.00× to 2.49×; matches SDK and MyTower.
- Free Utility Upgrade: 99 purchases, +0.5 percentage points per level; matches the corrected MyTower 0–99 extract and SDK.
- Recovery Packages: Tower Hub lists Recovery Amount 300 levels, Max Recovery 500 levels, Package Chance 60 levels. SDK table lengths for Recovery Amount and Max Recovery match the first two; Package Chance was not included in the sampled SDK row table here.
- Enemy Level Skip: Tower Hub lists 699 levels per Attack/Health track, 35% maximum; SDK raw table contains 700 rows for Enemy Health Level Skip. MyTower row-level schedule remains incomplete.

### 4. Tower Hub page-version conflict — current v29 index versus older opened HTML

The opened HTML bodies for Workshop Upgrades, Workshop Enhancement, Health, Health Regen, Attack Upgrades, Attack Speed, Defense Enhancements, Free Upgrades, Land Mine, Coins Per Kill Bonus and Utility Upgrades are stamped **Last verified 2026-07-29**. The newer search-indexed pages retrieved on 2026-12-05 include individual pages marked **Last verified 2026-11-01** and a Workshop Enhancement summary explicitly labelled **v29.0.5**.

The two retrieval layers disagree on enhancement caps:

| Enhancement group | Older opened HTML (2026-07-29) | Newer indexed v29.0.5 extract (retrieved 2026-12-05) | SDK 0.14.1 runtime test | SDK auxiliary JSON |
|---|---:|---:|---:|---:|
| Twelve standard ladders | 400 | 600 | 400 | 600 |
| Attack Speed | 75 | 100 | 75 | 100 |
| Orb Size | 200 | 250 | 200 | 250 |
| Coin Bonus | 200 | 300 | 200 | 300 |
| Cells / Kill Bonus | 200 | 300 | 200 | 300 |
| Free Upgrades | 100 | 150 | 100 | 150 |
| Enemy Level Skips | 60 | 60 | 60 | 60 |

The later indexed extract also says the v29.0.5 standard 600-level curve costs 441.24s before discounts, with the listed special curves. MyTower indexed Health + (600), Coin Bonus + (300), and Free Upgrades + (150) support the newer cap family. The SDK auxiliary `enhancement-costs.json` arrays also match those lengths and the MyTower Health + early prices. However, the SDK 0.14.1 public runtime definitions and tests still assert the older ladder set. Do not represent the newer JSON arrays as the SDK runtime behavior.

### 5. Reconciliation classification update

- Base-upgrade samples listed in section 2: `EXACT_DUPLICATE` across MyTower and SDK for the checked rows, allowing displayed rounding.
- Base caps listed in section 3: `EXACT_DUPLICATE` for the checked items; do not extend this to uninspected catalogue entries.
- Enhancement caps: `VERSION_VARIANT` / `CONFLICT` across Tower Hub page revisions and SDK data layers. Preserve both versions and provenance.
- Enemy Health Level Skip: `INSUFFICIENT_EVIDENCE` for a full MyTower row-level comparison; only route/control/cap structure is available.
- SDK `Death Defy` raw-table/public-definition mapping: `SAME_SUBJECT_REVIEW`; not evidence of a missing in-game upgrade.

### 6. Remaining work in this file

- Enumerate every base Workshop route in all three categories and capture the missing tables (including Package Chance and other utility/attack/defense items not yet sampled).
- Inspect all 18 MyTower Enhancement routes individually and compare full level/cost tables, unlock thresholds and cap.
- Resolve the SDK runtime-vs-auxiliary enhancement split using a later SDK release or explicit upstream clarification; do not patch the pinned 0.14.1 package.
- Reopen MyTower in a browser/DOM-capable source if possible. Direct page reader opens listed above remain **TIDAK DAPAT DIAKSES**; indexed text must not be described as live page access.
- Keep GRE v39 as structural evidence only unless the raw evidence contains a concrete, independently corroborated value/formula.

**Status: PARTIALLY RECONCILED — NOT COMPLETE.** The active file remains Workshop.md.


## Audit consolidation and corrected source-of-truth register — 2026-12-06

This section is the current editorial summary for this file. It consolidates corrections and source-layer distinctions documented above; it does not claim that the remaining Workshop routes or every level table have been extracted.

### 1. Scope and evidence standard

The comparison is limited to the MyTower.app Workshop base upgrades and Workshop Enhancements recorded in this file, checked against:

- MyTower.app indexed page extracts and route-level observations recorded above;
- TheTowerSDK pinned at `0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`;
- Tower Hub Workshop and Enhancement references, keeping page revision/verification dates separate.

A row is classified as a match only for the specific fields and levels actually compared. A matching cap does not prove that every intermediate cost/value row matches. Display rounding is not treated as an exact underlying-value match. Snapshot balances, current progress, and discount settings are page-state data, not universal game constants.

### 2. Corrections that supersede earlier provisional notes

| Subject | Earlier/provisional statement | Current reconciled interpretation |
|---|---|---|
| Base Free Utility Upgrade cap | An early indexed note interpreted the maximum as 56 | Superseded. The corrected indexed capture contains levels 0–99: 99 purchases plus base row 0. Level 99 value is 49.5. |
| Base Free Utility Upgrade total | 4.05M coins / 506.57K cash | Retain as MyTower's rounded displayed total. SDK base table purchase rows 0–98 sum to 4,051,023.92 coins and 506,575 cash; this agrees to display rounding. |
| Health + Enhancement cap | Older sources showed 400 | MyTower indexed capture and newer Tower Hub v29.0.5 extract show 600; SDK auxiliary JSON has 600 rows, but SDK 0.14.1 runtime TypeScript and tests still implement/assert 400. This is a source-layer/version conflict, not a settled SDK runtime cap of 600. |
| Free Upgrades + Enhancement cap | Older sources showed 100 | MyTower indexed capture and newer Tower Hub v29.0.5 extract show 150; SDK auxiliary JSON has 150 rows, but SDK 0.14.1 runtime TypeScript and tests still implement/assert 100. |
| “Levels above 6000” on Health / Enemy Health Level Skip | Could be mistaken for a shared Workshop cap | It is page-specific control/limit wording. Health's page explicitly documents a 6,000 cap. The Enemy Health Level Skip control must not be interpreted as proof that EHLS itself has a 6,000 upgrade cap; the SDK/Tower Hub level catalogue records 699 purchases for the ELS tracks. |
| Land Mine Damage “200” | Could be confused with the displayed stat value | 200 is the number of purchasable levels. The level-12 displayed stat value is 220 (base 100 plus 10 per purchase in the captured display). |
| SDK table row count | Could be read as purchase count | SDK arrays include the base row. For a 99-purchase upgrade, 100 rows represent index 0 plus 99 purchases. Compare MyTower's Level L post-purchase value with the SDK value row L; the price for purchase L is represented by the preceding cost index as described in the comparison section. |

### 3. Base Workshop comparison — checked sample register

The following register summarizes only the MyTower routes with evidence recorded in this document and compared with SDK/Tower Hub data. “Match” means the stated cap and/or sampled opening rows agree to the precision available; it does not mean a complete row-by-row export was verified.

| Upgrade | MyTower evidence | SDK 0.14.1 raw table | Tower Hub cross-check | Current result |
|---|---|---:|---|---|
| Attack Speed | Max 99; L1 = 1.05; 30 coins / 5 cash | 100 rows | 99 purchases; opening costs agree | MATCH — sampled rows/cap |
| Critical Chance | Max 79; L1 = 2; 50 coins / 4 cash | 80 rows | 79 purchases; opening values/costs agree | MATCH — sampled rows/cap |
| Health | Max 6,000; L1 = 10; 30 coins / 10 cash | 6,001 rows | 6,000 purchases | MATCH — sampled row/cap |
| Health Regen | Max 6,000; L1 = 0.04; early rows captured | 6,001 rows | 6,000 purchases; older Tower Hub display rounds early value differently | MATCH — cap; value has display-precision caveat |
| Defense Absolute | Max 5,000; L1 = 0.5; 50 coins / 3 cash | 5,001 rows | 5,000 purchases | MATCH — sampled row/cap |
| Lifesteal | Max 80; L1 approximately 0.10; 60 coins / 10 cash | 81 rows | 80 purchases | MATCH — sampled row/cap |
| Thorns | Max 99; L1 = 1; 60 coins / 10 cash | 100 rows | 99 purchases | MATCH — sampled row/cap |
| Multishot Chance | Max 99; levels 0–11 captured | 100 rows | Tower Hub Attack catalogue | MATCH — cap; partial level schedule |
| Rend Armor Mult | Max 299; L1 = 600M coins / 200 cash | 300 rows | Tower Hub Attack catalogue | MATCH — cap; underlying early value is obscured by display rounding |
| Land Mine Damage | Max 200; L1 = 110; 500 coins / 25 cash | 201 rows | 200 purchases; +10 per level | MATCH — cap/opening rows |
| Coins / Kill Bonus | Max 149; L1 = 1.01; 50 coins / 10 cash | 150 rows | 149 purchases; 1.00× to 2.49× | MATCH — cap/opening rows |
| Recovery Amount | Max 300; L1 displayed about 0.14; 1,000 coins / 30 cash | 301 rows | 300 purchases | MATCH — cap/opening row; retain rounding caveat |
| Max Recovery | Max 500; L1 = 1.53; 1,000 coins / 30 cash | 501 rows | 500 purchases | MATCH — cap/opening row |
| Free Utility Upgrade | Max 99; full 0–99 indexed table; 4.05M coins / 506.57K cash | 100 rows | 99 purchases | STRONG MATCH — full schedule total reconciles to rounding |
| Enemy Health Level Skip | Route/control evidence; no complete MyTower row schedule | 700 rows for EHLS | 699 purchases per ELS track; 35% cap | STRUCTURE/CAP CORROBORATED; MyTower row-level check incomplete |

Other raw SDK base-table entries not sampled above remain outside this reconciliation register. Do not infer that omitted routes have been checked merely because the SDK or Tower Hub lists them.

### 4. Enhancement cap reconciliation — versioned evidence

The 18 Enhancement names and newer v29 cap family are recorded below. These caps are not all implemented by the pinned SDK runtime.

| Enhancement | Tower Hub newer v29.0.5 indexed cap | SDK auxiliary JSON | SDK 0.14.1 runtime / tests | MyTower indexed evidence |
|---|---:|---:|---:|---|
| Damage + | 600 | 600 | 400 | Not yet fully checked |
| Rend Armor + | 600 | 600 | 400 | Not yet fully checked |
| Critical Factor + | 600 | 600 | 400 | Not yet fully checked |
| Damage / Meter + | 600 | 600 | 400 | Not yet fully checked |
| Super Crit Mult + | 600 | 600 | 400 | Not yet fully checked |
| Attack Speed + | 100 | 100 | 75 | Not yet fully checked |
| Health + | 600 | 600 | 400 | 600 shown; opening costs through L21 captured |
| Health Regen + | 600 | 600 | 400 | Not yet fully checked |
| Defense Absolute + | 600 | 600 | 400 | Not yet fully checked |
| Land Mine Damage + | 600 | 600 | 400 | Not yet fully checked |
| Wall Health + | 600 | 600 | 400 | Not yet fully checked |
| Orb Size | 250 | 250 | 200 | Not yet fully checked |
| Cash Bonus + | 600 | 600 | 400 | 600 shown; opening values and total snapshot captured |
| Coin Bonus + | 300 | 300 | 200 | 300 shown; opening costs captured |
| Cells / Kill Bonus + | 300 | 300 | 200 | Not yet fully checked |
| Free Upgrades + | 150 | 150 | 100 | 150 shown; opening rows captured |
| Recovery Package + | 600 | 600 | 400 | Not yet fully checked |
| Enemy Level Skip + | 60 | 60 | 60 | Route and opening levels 1–3 captured; later row 22 surfaced |

**Interpretation:** Tower Hub's newer indexed v29.0.5 text and the SDK auxiliary JSON agree on the newer cap family. The opened Tower Hub HTML snapshot dated 2026-07-29 and the SDK 0.14.1 runtime TypeScript/tests preserve the older cap family. The two SDK data layers must not be merged into a single claim. Until an upstream SDK release or explicit clarification updates the runtime implementation/tests, report runtime caps using the TypeScript/test values and report the auxiliary JSON separately.

### 5. Coverage and outstanding work

| Area | Current evidence coverage | Status |
|---|---|---|
| Base Workshop route catalogue | 15 of 48 base upgrade routes recorded in the earlier route inventory | PARTIAL |
| Base upgrade numeric tables | Several routes have opening rows; Free Utility is the only route here with a full indexed 0–99 schedule reconciled to SDK totals | PARTIAL |
| Enhancement route catalogue | 5 of 18 enhancement routes were in the original route inventory; later indexed evidence adds further samples | PARTIAL — route count needs a fresh deduplicated inventory before claiming a percentage |
| Enhancement numeric tables | Selected opening rows/caps for Health +, Coin Bonus +, Cash Bonus +, Free Upgrades + and Enemy Level Skip +; no complete 18-table export | PARTIAL |
| SDK/Tower Hub version conflict | New/old cap families documented with provenance | IDENTIFIED — upstream resolution pending |
| MyTower direct page access | Direct page-reader opens failed or returned no readable lines for pages noted above; indexed text remains the evidence type | LIMITED |

The original route-coverage figures (15/48 base and 5/18 enhancements) describe the inventory at that earlier capture point. Because later indexed captures added routes, those percentages must not be reused as the current route count without deduplicating the entire file's route list first. Route presence also does not equal complete numeric-table extraction.

### 6. Audit conclusions

1. The checked MyTower base-upgrade caps and sampled opening values/costs are broadly consistent with the SDK raw base tables and Tower Hub for the routes listed above. The strongest end-to-end numeric reconciliation in this file is Free Utility Upgrade, where the complete indexed MyTower schedule total agrees with the SDK sum to display rounding.
2. The principal unresolved technical discrepancy is the Enhancement cap split: newer v29.0.5 / auxiliary JSON data versus older Tower Hub HTML / SDK runtime and tests.
3. MyTower's indexed page captures are useful evidence but are not equivalent to direct live-page inspection. Page-state balances and discounts must remain explicitly contextualized.
4. The file does not yet establish complete coverage of all 48 base upgrades or all 18 Enhancements, and it does not establish complete level-by-level cost/value agreement for the sampled routes.
5. No missing values have been interpolated, no formulas have been inferred from a few rows, and no GRE metadata has been promoted to proof of numeric gameplay behavior.

**Status at this 2026-12-06 checkpoint: PARTIALLY RECONCILED — NOT COMPLETE.** The later numeric reference completion pass and 2026-12-07 access audit below update this checkpoint. The catalogue is now complete on the reference side, while MyTower's full numeric reconciliation remains incomplete.


## Complete catalogue crosswalk — MyTower route coverage vs SDK raw catalogue — 2026-12-06

This section closes the catalogue-inventory gap left by the representative comparison. It uses the 48 keys in the pinned SDK raw `table.json` as the comparison universe, then marks whether a corresponding MyTower individual route and evidence are present in this document. **SDK presence is not MyTower verification.** A row marked “not captured” must remain unverified on the MyTower side.

### 1. Attack catalogue — 17 SDK tables

| SDK table / upgrade | SDK max purchases | MyTower route evidence in this file | Akses langsung MyTower (2026-12-07) |
|---|---:|---|---|
| Damage | 6,000 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Attack Speed | 99 | CAPTURED — opening rows and cap | TIDAK DAPAT DIAKSES |
| Critical Chance | 79 | CAPTURED — opening rows and cap | TIDAK DAPAT DIAKSES |
| Critical Factor | 150 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Range | 79 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Damage / Meter | 200 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Multishot Chance | 99 | CAPTURED — levels 0–11 and cap | TIDAK DAPAT DIAKSES |
| Multishot Targets | 7 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Rapid Fire Chance | 85 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Rapid Fire Duration | 99 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Bounce Shot Chance | 85 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Bounce Shot Targets | 7 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Bounce Shot Range | 60 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Super Crit Chance | 100 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Super Crit Mult | 120 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Rend Armor Chance | 299 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Rend Armor Mult | 299 | CAPTURED — cap and selected cost/value observations | TIDAK DAPAT DIAKSES |

### 2. Defense catalogue — 17 SDK tables

| SDK table / upgrade | SDK max purchases | MyTower route evidence in this file | Akses langsung MyTower (2026-12-07) |
|---|---:|---|---|
| Health | 6,000 | CAPTURED — opening rows and explicit cap | TIDAK DAPAT DIAKSES |
| Health Regen | 6,000 | CAPTURED — levels 0–12 and explicit cap | TIDAK DAPAT DIAKSES |
| Defense Percent | 99 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Defense Absolute | 5,000 | CAPTURED — opening rows and cap | TIDAK DAPAT DIAKSES — hanya shell; tabel tidak terbaca |
| Thorns | 99 | CAPTURED — opening rows and cap | TIDAK DAPAT DIAKSES |
| Lifesteal | 80 | CAPTURED — opening rows and cap | TIDAK DAPAT DIAKSES |
| Knockback Chance | 80 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Knockback Force | 40 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Orb Speed | 38 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Orbs | 4 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Shockwave Size | 35 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Shockwave Frequency | 40 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Land Mine Chance | 50 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Land Mine Damage | 200 | CAPTURED — levels 0–12 and cap | TIDAK DAPAT DIAKSES |
| Land Mine Radius | 50 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Wall Health | 1,800 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Wall Rebuild | 300 | NOT CAPTURED | TIDAK DAPAT DIAKSES |

### 3. Utility catalogue — 13 SDK tables

| SDK table / upgrade | SDK max purchases | MyTower route evidence in this file | Akses langsung MyTower (2026-12-07) |
|---|---:|---|---|
| Cash Bonus | 149 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Cash / Wave | 149 | NOT CAPTURED — route identified in Inventory.md, but no numeric page capture in this file | TIDAK DAPAT DIAKSES |
| Coins / Kill Bonus | 149 | CAPTURED — selected rows and cap | TIDAK DAPAT DIAKSES |
| Coins / Wave | 149 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Free Attack Upgrade | 99 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Free Defense Upgrade | 99 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Free Utility Upgrade | 99 | CAPTURED — indexed levels 0–99 and total schedule | TIDAK DAPAT DIAKSES |
| Interest / Wave | 99 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Recovery Amount | 300 | CAPTURED — opening rows and cap | TIDAK DAPAT DIAKSES |
| Max Recovery | 500 | CAPTURED — opening rows and cap | TIDAK DAPAT DIAKSES |
| Package Chance | 60 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Enemy Attack Level Skip | 699 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Enemy Health Level Skip | 699 | CAPTURED — route/control evidence; no complete MyTower numeric schedule | TIDAK DAPAT DIAKSES — hanya shell; tabel tidak terbaca |

### 4. SDK raw-only table

| SDK raw key | SDK max purchases | MyTower route evidence | Interpretation |
|---|---:|---|---|
| Death Defy | 75 | NOT CAPTURED in the Workshop route inventory | Present in the raw SDK table, but absent from the SDK's 47-entry public Workshop progress-definition mapping inspected at this commit. Do not infer that the in-game upgrade or MyTower route is absent. |

**Count reconciliation:** 17 Attack + 17 Defense + 13 Utility = 47 category-mapped Workshop definitions. The raw SDK JSON contains 48 keys because it additionally contains Death Defy. The 15 MyTower base routes captured in this document therefore leave 32 category-mapped routes without MyTower evidence, plus the raw-only Death Defy entry: 33 items not captured in this document.

SDK caps above are the maximum zero-based row indices in `src/data/workshop/table.json`; each array includes its base row at index 0. Thus, for example, max index 99 means 99 purchases and 100 rows. The cap list is a catalogue crosswalk, not a claim that the MyTower page shows the same cap.

### 5. Enhancement route crosswalk — 18 catalogue entries

| Enhancement | Newer Tower Hub v29.0.5 / SDK auxiliary JSON cap | MyTower route evidence in this file | Akses langsung MyTower (2026-12-07) |
|---|---:|---|---|
| Damage + | 600 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Rend Armor + | 600 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Critical Factor + | 600 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Damage / Meter + | 600 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Super Crit Mult + | 600 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Attack Speed + | 100 | NOT CAPTURED | TIDAK DAPAT DIAKSES — hanya shell; tabel tidak terbaca |
| Health + | 600 | CAPTURED — cap and costs through level 21 | TIDAK DAPAT DIAKSES |
| Health Regen + | 600 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Defense Absolute + | 600 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Land Mine Damage + | 600 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Wall Health + | 600 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Orb Size | 250 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Cash Bonus + | 600 | CAPTURED — visible value progression and total-cost snapshot | TIDAK DAPAT DIAKSES |
| Coin Bonus + | 300 | CAPTURED — opening levels/costs and cap | TIDAK DAPAT DIAKSES — hanya shell; tabel tidak terbaca |
| Cells / Kill Bonus + | 300 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Free Upgrades + | 150 | CAPTURED — cap and opening rows | TIDAK DAPAT DIAKSES |
| Recovery Package + | 600 | NOT CAPTURED | TIDAK DAPAT DIAKSES |
| Enemy Level Skip + | 60 | CAPTURED — route and opening levels 1–3; later level 22 surfaced | TIDAK DAPAT DIAKSES |

The five captured Enhancement routes are Health +, Cash Bonus +, Coin Bonus +, Free Upgrades + and Enemy Level Skip +. The remaining thirteen are catalogue entries only in this file; no MyTower numeric page evidence is asserted for them.

The cap column in this Enhancement crosswalk deliberately uses the newer Tower Hub v29.0.5 indexed family and SDK auxiliary JSON for inventory comparison. It does **not** replace the older SDK 0.14.1 runtime/test caps documented in section 4 of the audit consolidation above. The runtime-vs-auxiliary conflict remains open.

### 6. Evidence and completion rules for the next pass

For each route still marked NOT CAPTURED, a later update should add evidence only after a MyTower page or indexed page capture establishes at least the route identity and visible data. For a numeric comparison, capture the same fields from each source:

1. Base value and level-1 value;
2. Per-level coin cost and cash cost, where MyTower exposes both;
3. Cumulative costs at identical level checkpoints;
4. Maximum purchasable level and whether the displayed row is a base row or a purchase row;
5. Applicable lab/vault discount state and current progress context;
6. Source retrieval type (direct page body vs indexed text) and date.

For Enhancements, additionally capture the exact cap, level-1 and checkpoint costs, displayed multiplier, and lab/vault reduction context. Do not fill missing levels by interpolation or infer a formula from selected checkpoints.

**Updated route inventory status:** 15/48 base routes and 5/18 Enhancement routes have MyTower evidence recorded in this file. Numeric-table completeness is lower than route coverage: route capture alone does not mean the full level schedule has been reconciled.

**Status remains: PARTIALLY RECONCILED — NOT COMPLETE.**


## Numeric reference completion pass — full base catalogue and all 18 Enhancements — 2026-12-06

This section expands the reference-side reconciliation from a list of caps into a complete catalogue-level numeric register. It uses Tower Hub's Workshop master table (last verified 2026-10-28), Tower Hub's Enhancement tables (v29.0.5; cost reference last verified 2026-11-01), and the pinned TheTowerSDK raw table at commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`. These references provide full level schedules in their underlying data sources; the compact tables below record max value and total cost so the catalogues can be checked without copying millions of raw characters into this Markdown file.

**Important boundary:** this does not convert a reference-side value into MyTower evidence. MyTower's currently documented route capture remains 15/48 base routes and 5/18 Enhancement routes. Full MyTower per-level numeric reconciliation is still incomplete wherever the MyTower page's full table has not been captured. No missing MyTower row is filled by SDK/Tower Hub.

### A. Base Workshop — complete Tower Hub catalogue register

Coins-to-max are Tower Hub's listed totals before Workshop discount. Max level means number of purchases, with the base value at level 0 excluded from the purchase count. The SDK raw table includes level 0 and one row per purchase; for purchase L, the price is stored at index L-1 and the post-purchase value at index L.

| Category | Upgrade | Max purchases | Value at max | Coins to max | Akses langsung MyTower (2026-12-07) |
|---|---|---:|---:|---:|---|
| Attack | Damage | 6,000 | 71.11M | 816.09T | TIDAK DAPAT DIAKSES |
| Attack | Attack Speed | 99 | 5.95 | 3.60M | TIDAK DAPAT DIAKSES |
| Attack | Critical Chance | 79 | 80% | 1.41M | TIDAK DAPAT DIAKSES |
| Attack | Critical Factor | 150 | 16.20x | 259.20B | TIDAK DAPAT DIAKSES |
| Attack | Range | 79 | 69.5 m | 1.46M | TIDAK DAPAT DIAKSES |
| Attack | Damage / Meter | 200 | x0.059 | 315.60T | TIDAK DAPAT DIAKSES |
| Attack | Multishot Chance | 99 | 49.5% | 4.26M | TIDAK DAPAT DIAKSES |
| Attack | Multishot Targets | 7 | 9 | 529.95K | TIDAK DAPAT DIAKSES |
| Attack | Rapid Fire Chance | 85 | 34.0% | 2.79M | TIDAK DAPAT DIAKSES |
| Attack | Rapid Fire Duration | 99 | 5.55s | 4.63M | TIDAK DAPAT DIAKSES |
| Attack | Bounce Shot Chance | 85 | 68.0% | 3.23M | TIDAK DAPAT DIAKSES |
| Attack | Bounce Shot Targets | 7 | 8 | 970.70K | TIDAK DAPAT DIAKSES |
| Attack | Bounce Shot Range | 60 | 8 m | 3.81T | TIDAK DAPAT DIAKSES |
| Attack | Super Critical Chance | 100 | 20.00% | 5.63T | TIDAK DAPAT DIAKSES |
| Attack | Super Critical Multi | 120 | 13.20x | 214.50T | TIDAK DAPAT DIAKSES |
| Attack | Rend Armor Chance | 299 | 30.00% | 418.97q | TIDAK DAPAT DIAKSES |
| Attack | Rend Armor Mult | 299 | 0.3000x | 418.97q | TIDAK DAPAT DIAKSES |
| Defense | Health | 6,000 | 6.71B | 748.26T | TIDAK DAPAT DIAKSES |
| Defense | Health Regen | 6,000 | 10.17B | 74.83T | TIDAK DAPAT DIAKSES |
| Defense | Defense % | 99 | 49.50% | 2.77M | TIDAK DAPAT DIAKSES |
| Defense | Defense Absolute | 5,000 | 80.21M | 1.23T | TIDAK DAPAT DIAKSES — hanya shell; tabel tidak terbaca |
| Defense | Thorn Damage | 99 | 99.00% | 2.33M | TIDAK DAPAT DIAKSES |
| Defense | Lifesteal | 80 | 4.46% | 1.48M | TIDAK DAPAT DIAKSES |
| Defense | Knockback Chance | 80 | 80.00% | 1.60M | TIDAK DAPAT DIAKSES |
| Defense | Knockback Force | 40 | 6.08 | 184.33K | TIDAK DAPAT DIAKSES |
| Defense | Orb Speed | 38 | 6.10 | 342.98K | TIDAK DAPAT DIAKSES |
| Defense | Orbs | 4 | 4 | 493.00K | TIDAK DAPAT DIAKSES |
| Defense | Shockwave Size | 35 | 2.35 | 600.13K | TIDAK DAPAT DIAKSES |
| Defense | Shockwave Frequency | 40 | 14.00s | 973.74K | TIDAK DAPAT DIAKSES |
| Defense | Land Mine Chance | 50 | 30.00% | 15.46M | TIDAK DAPAT DIAKSES |
| Defense | Land Mine Damage | 200 | 2100.00% | 2.45q | TIDAK DAPAT DIAKSES |
| Defense | Land Mine Radius | 50 | 1.50 | 77.52B | TIDAK DAPAT DIAKSES |
| Defense | Death Defy | 75 | 30% | 1.72B | TIDAK DAPAT DIAKSES |
| Defense | Wall Health | 1,800 | 200.00% | 3.21q | TIDAK DAPAT DIAKSES |
| Defense | Wall Rebuild | 300 | 600s | 40.37T | TIDAK DAPAT DIAKSES |
| Utility | Cash Bonus | 149 | 2.49x | 14.82M | TIDAK DAPAT DIAKSES |
| Utility | Cash / Wave | 149 | 596 | 14.82M | TIDAK DAPAT DIAKSES |
| Utility | Coins / Kill Bonus | 149 | 2.49x | 19.47M | TIDAK DAPAT DIAKSES |
| Utility | Coins / Wave | 149 | 150 | 19.47M | TIDAK DAPAT DIAKSES |
| Utility | Free Attack Upgrade | 99 | 49.50% | 4.05M | TIDAK DAPAT DIAKSES |
| Utility | Free Defense Upgrade | 99 | 49.50% | 4.05M | TIDAK DAPAT DIAKSES |
| Utility | Free Utility Upgrade | 99 | 49.50% | 4.05M | TIDAK DAPAT DIAKSES |
| Utility | Interest / Wave | 99 | 5.94% | 7.36M | TIDAK DAPAT DIAKSES |
| Utility | Recovery Amount | 300 | 134.00% | 1.33T | TIDAK DAPAT DIAKSES |
| Utility | Max Recovery | 500 | 16.50x | 15.77T | TIDAK DAPAT DIAKSES |
| Utility | Package Chance | 60 | 30.00% | 321.28M | TIDAK DAPAT DIAKSES |
| Utility | Enemy Attack Level Skip | 699 | 35.00% | 123.43Q | TIDAK DAPAT DIAKSES |
| Utility | Enemy Health Level Skip | 699 | 35.00% | 123.43Q | TIDAK DAPAT DIAKSES — hanya shell; tabel tidak terbaca |

**Catalogue reconciliation:** Tower Hub master table contains 48 upgrades: 17 Attack, 18 Defense (including Death Defy), and 13 Utility. The pinned SDK raw `table.json` also contains 48 keys. The SDK public progress-definition map has 47 category-mapped entries; Death Defy is present in raw JSON but not in that 47-entry mapping. This is a mapping-layer difference, not proof that Death Defy is absent from the game or from Tower Hub.

### B. Opening-level cross-check — all MyTower-captured base routes

The following opening purchase prices are from the pinned SDK raw table at index 0; the post-purchase value is index 1. They are reference values for comparison against MyTower's recorded opening rows.

| MyTower-captured route | SDK base value (L0) | SDK value after L1 | SDK L1 price (coins / cash) | MyTower evidence status |
|---|---:|---:|---:|---|
| Attack Speed | 1 | 1.05 | 30 / 5 | MyTower L1 and early rows captured; agrees |
| Critical Chance | 1 | 2 | 50 / 4 | MyTower L1 and early rows captured; agrees |
| Rend Armor Mult | 0.001 | 0.002 | 600M / 200 | MyTower L1 price captured; value display precision is coarse |
| Health | 5 | 10 | 30 / 10 | MyTower L1 captured; agrees |
| Health Regen | 0.0005 | 0.04 | 30 / 5 | MyTower opening value captured rounded; precision caveat |
| Defense Absolute | 0 | 0.505 | 50 / 3 | MyTower opening value captured rounded; agrees within display precision |
| Lifesteal | 0 | 0.0992724 | 60 / 10 | MyTower L1 shown approximately 0.10 |
| Thorns | 0 | 1 | 60 / 10 | MyTower L1 captured; agrees |
| Land Mine Damage | 100 | 110 | 500 / 25 | MyTower L1 captured; agrees |
| Multishot Chance | 0 | 0.5 | 60 / 10 | MyTower early rows captured; agrees |
| Recovery Amount | 0.14 | 0.144 | 1,000 / 30 | MyTower L1 display rounds to 0.14 |
| Max Recovery | 1.5 | 1.53 | 1,000 / 30 | MyTower L1 captured; agrees |
| Coins / Kill Bonus | 1 | 1.01 | 50 / 10 | MyTower L1 captured; agrees |
| Free Utility Upgrade | 0 | 0.5 | 100 / 16 | MyTower opening rows captured; cap/table note corrected elsewhere in this file |
| Enemy Health Level Skip | 0.0005 | 0.001 | 300M / 240 | MyTower route/control evidence exists; full comparable row capture is incomplete |

The SDK stores some values as binary floating-point decimals. The displayed decimal above is rounded for readability; the source raw precision should be retained when calculating downstream effects.

### C. Enhancement — all 18 routes with v29.0.5 cap, multiplier and full-cost summary

Tower Hub's v29.0.5 table lists all prices before Enhancement Coin Discount labs and Vault discount. For 12 standard Enhancements, the per-level increment is +0.01x and the 600-purchase cap yields x7. Land Mine Damage is the exception in increment size (+0.06x), while sharing the same 600-level standard cost curve.

| Track | Enhancement | Unlock threshold in track | Max purchases | Per-level gain | Max multiplier | Coins to max | Akses langsung MyTower (2026-12-07) |
|---|---|---:|---:|---:|---:|---:|---|
| Attack | Damage + | Free with lab | 600 | +0.01x | x7 | 441.24s | TIDAK DAPAT DIAKSES |
| Attack | Rend Armor + | 50B | 600 | +0.01x | x7 | 441.24s | TIDAK DAPAT DIAKSES |
| Attack | Critical Factor + | 500B | 600 | +0.01x | x7 | 441.24s | TIDAK DAPAT DIAKSES |
| Attack | Damage / Meter + | 5T | 600 | +0.01x | x7 | 441.24s | TIDAK DAPAT DIAKSES |
| Attack | Super Crit Mult + | 50T | 600 | +0.01x | x7 | 441.24s | TIDAK DAPAT DIAKSES |
| Attack | Attack Speed + | 500T | 100 | +0.01x | x2 | 26.62s | TIDAK DAPAT DIAKSES — hanya shell; tabel tidak terbaca |
| Defense | Health + | Free with lab | 600 | +0.01x | x7 | 441.24s | TIDAK DAPAT DIAKSES |
| Defense | Health Regen + | 50B | 600 | +0.01x | x7 | 441.24s | TIDAK DAPAT DIAKSES |
| Defense | Defense Absolute + | 500B | 600 | +0.01x | x7 | 441.24s | TIDAK DAPAT DIAKSES |
| Defense | Land Mine Damage + | 5T | 600 | +0.06x | x37 | 441.24s | TIDAK DAPAT DIAKSES |
| Defense | Wall Health + | 50T | 600 | +0.01x | x7 | 441.24s | TIDAK DAPAT DIAKSES |
| Defense | Orb Size | 500T | 250 | +0.01x | x3.5 | 336.82s | TIDAK DAPAT DIAKSES |
| Utility | Cash Bonus + | Free with lab | 600 | +0.01x | x7 | 441.24s | TIDAK DAPAT DIAKSES |
| Utility | Coin Bonus + | 50B | 300 | +0.01x | x4 | 2.99S | TIDAK DAPAT DIAKSES — hanya shell; tabel tidak terbaca |
| Utility | Cells / Kill Bonus + | 500B | 300 | +0.01x | x4 | 2.99S | TIDAK DAPAT DIAKSES |
| Utility | Free Upgrades + | 5T | 150 | +0.01x | x2.5 | 734.30s | TIDAK DAPAT DIAKSES |
| Utility | Recovery Package + | 50T | 600 | +0.01x | x7 | 441.24s | TIDAK DAPAT DIAKSES |
| Utility | Enemy Level Skip + | 500T | 60 | +0.01x | x1.6 | 1.51s | TIDAK DAPAT DIAKSES |

**Enhancement cost checkpoints available in Tower Hub:** standard 600-level curve: L1 5.00B; L50 9.59T (cumulative 73.23T); L100 2.63q (34.88q); L150 32.31q (698.20q); L200 172.31q (5.13Q); L250 6.57Q (129.09Q); L300 34.88Q (1.03s); L400 330.80Q (15.29s); L500 1.65s (100.89s); L600 5.83s (441.24s). Tower Hub's dedicated Enhancement cost page additionally records the full per-level schedule in its data tables.

Special-curve checkpoints:
- Attack Speed +: L1 5.00B; L50 2.05Q; L100 2.50s; total 26.62s.
- Orb Size: L1 5.00B; L125 18.99Q; L250 17.89s; total 336.82s.
- Coin Bonus + and Cells / Kill Bonus +: L1 5.00B; L150 64.05Q; L300 106.12s; total 2.99S each.
- Free Upgrades +: L1 5.00B; L75 122.66Q; L150 42.82s; total 734.30s.
- Enemy Level Skip +: L1 5.00B; L30 271.92q; L60 289.53Q; total 1.51s.

All Enhancements together cost approximately 12.37S coins before discounts, per Tower Hub v29.0.5. Discount context must be kept separate: three independent Enhancement Coin Discount labs (Attack/Defense/Utility), each up to 100 levels and 0.30% per level, plus the Vault reduction. Do not apply a combined discount to these reference totals without the account's actual lab and Vault levels and the exact game's stacking rule.

### D. SDK raw table vs Tower Hub: interpretation of numeric agreement

1. The pinned SDK raw `table.json` contains a complete row schedule for each of its 48 keys, including level values and both coin/cash prices. The correct comparison key is not a naïve same-row price/value comparison: price for purchase L is stored at index L-1; the resulting value is stored at index L.
2. Tower Hub's base master table gives all 48 max values and total coin costs. Its totals broadly reconcile with the pinned SDK raw table when SDK purchase costs are summed from indices 0 through max-1. Differences at display precision are expected because Tower Hub rounds totals and the SDK contains decimal/floating-point values.
3. Tower Hub Enhancement references expose the full 18-route cap catalogue and full cost schedules; the pinned SDK auxiliary `enhancement-costs.json` carries a newer cost-array/cap data layer. The pinned SDK runtime TypeScript and tests still encode the older cap family (standard 400, Attack Speed 75, Orb Size 200, Coin/Cells 200, Free Upgrades 100). Do not describe the newer auxiliary JSON as proof that the SDK runtime has adopted those caps.
4. MyTower captures for 15 base routes and 5 Enhancement routes remain route-specific evidence. Where only an opening sample or page-state total is recorded, it does not prove every intermediate level or a universal no-discount price. The MyTower route's actual table must be captured at matching progress and discount state to establish row-by-row agreement.
5. In particular, the Free Utility Upgrade earlier capture claiming cap 56 is superseded by later evidence and reference data: current reconciled cap is 99 purchases, level 99 value 49.5. SDK raw purchase costs sum to approximately 4.051M coins and 506.575K cash. Tower Hub lists 4.05M coins; its master summary does not list cash. Keep the earlier indexed 4.05M / 506.57K MyTower total marked as an indexed snapshot until its complete current table is re-captured.

### E. Updated completeness statement

| Audit dimension | Completed evidence | Remaining gap |
|---|---|---|
| Base Workshop catalogue | 48/48 cross-referenced against Tower Hub master table and SDK raw keys | None for reference catalogue; Death Defy mapping-layer note retained |
| Base Workshop max value and total coin cost | 48/48 reference summary rows recorded above | MyTower values/totals still require per-route capture |
| Base Workshop opening values and L1 prices | All 15 MyTower-captured routes cross-checked against SDK L0/L1 rows | Remaining 33 routes have no MyTower route capture; several captured routes need refreshed full tables |
| Base Workshop full level-by-level costs/values | Full source schedules exist in pinned SDK raw JSON; Tower Hub has linked individual upgrade pages | Not yet transcribed/reconciled row-by-row against MyTower for all 48 routes |
| Enhancement catalogue | 18/18 cross-referenced against Tower Hub v29.0.5 and SDK data layers | Runtime/auxiliary SDK version conflict remains |
| Enhancement caps, gains, total costs | 18/18 v29.0.5 reference rows recorded above | MyTower per-route numeric proof only for 5/18; runtime SDK still old cap family |
| Enhancement full level-by-level costs/values | Tower Hub cost tables and SDK auxiliary arrays provide full reference schedules | MyTower row-by-row reconciliation still missing for all 18; no claim of parity |
| Discount reconciliation | Lab/Vault discount architecture documented | Requires actual MyTower page state and account discount levels before net prices can be compared |

**Updated status:** REFERENCE CATALOGUE COMPLETE (48/48 base; 18/18 Enhancements). **MYTOWER NUMERIC RECONCILIATION STILL PARTIAL.** In the strict meaning of “all levels,” no complete claim is made until each MyTower route's entire level table is captured and compared against the matching versioned reference schedule. This is an evidence limitation, not a reason to invent or interpolate data.

## Direct MyTower page recheck — 2026-12-07

### Method and access result

Each of the 18 Enhancement routes was attempted individually using the MyTower route family `/workshop/enhancement/{attack|defense|utility}/{name}`. The web retrieval layer did not return a readable page body or numeric table for any route.

- **16/18:** `TIDAK DAPAT DIAKSES` — the individual page request returned an access/internal error.
- **2/18:** page shell/metadata opened, but returned no readable lines or table: Attack Speed + and Coin Bonus +.
- **Usable MyTower numeric extraction in this pass: 0/18.** No missing MyTower level, price, threshold, discount, or cap is filled from SDK or Tower Hub.

| Track | Enhancement | MyTower direct recheck |
|---|---|---|
| Attack | Damage + | TIDAK DAPAT DIAKSES |
| Attack | Rend Armor | TIDAK DAPAT DIAKSES |
| Attack | Critical Factor + | TIDAK DAPAT DIAKSES |
| Attack | Damage / Meter + | TIDAK DAPAT DIAKSES |
| Attack | Super Crit Mult + | TIDAK DAPAT DIAKSES |
| Attack | Attack Speed + | PAGE SHELL ONLY — no readable table |
| Defense | Health + | TIDAK DAPAT DIAKSES |
| Defense | Health Regen + | TIDAK DAPAT DIAKSES |
| Defense | Defense Absolute + | TIDAK DAPAT DIAKSES |
| Defense | Land Mine Damage + | TIDAK DAPAT DIAKSES |
| Defense | Wall Health + | TIDAK DAPAT DIAKSES |
| Defense | Orb Size | TIDAK DAPAT DIAKSES |
| Utility | Cash Bonus + | TIDAK DAPAT DIAKSES |
| Utility | Coin Bonus + | PAGE SHELL ONLY — no readable table |
| Utility | Cells / Kill Bonus + | TIDAK DAPAT DIAKSES |
| Utility | Free Upgrades + | TIDAK DAPAT DIAKSES |
| Utility | Recovery Package + | TIDAK DAPAT DIAKSES |
| Utility | Enemy Level Skips + | TIDAK DAPAT DIAKSES |

This is a current retrieval/access result, not evidence that the routes do not exist. The five earlier indexed MyTower captures remain historical source evidence (Health +, Cash Bonus +, Coin Bonus +, Free Upgrades +, Enemy Level Skip +); they are not upgraded to full-table captures by this recheck.

### Tower Hub v29.0.5 — 18-entry catalogue cross-check

The Tower Hub Workshop Enhancement page was rechecked as a community reference. It identifies its table as v29.0.5, last verified 2026-11-01, and states that listed costs are before Enhancement Coin Discount labs and Vault reduction. The complete 18-entry catalogue, unlock thresholds, per-level gains, caps, and coins-to-max are already recorded in section **C. Enhancement — all 18 routes with v29.0.5 cap, multiplier and full-cost summary** above. The following clarifications apply:

- Unlock thresholds are cumulative coins spent **within the same category track**, not a shared global total.
- The first enhancement in each track is free after the Workshop Enhancement lab: Damage +, Health +, and Cash Bonus +.
- The next track thresholds are 50B, 500B, 5T, 50T, and 500T, in the order listed in section C.
- Tower Hub reports the Enhancement feature itself unlocks at Tier 12 Wave 60 after the Workshop Enhancement lab; the lab research cost is reported as 5B coins.
- Tower Hub's total costs are undiscounted reference values. They are not MyTower page-state prices and must not be represented as such.

### TheTowerSDK 0.14.1 — pinned data and source-layer discrepancy

SDK identity used for this pass:

- Package: `thetowersdk@0.14.1`
- Release commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- Commit message/date: `Release thetowersdk 0.14.1`, 2026-11-06
- Pinned repository copy: `TheTowerData/upstream/thetowersdk/0.14.1/`

The raw `src/data/workshop/enhancement-costs.json` file contains all 18 named coin-cost arrays. Their table lengths are: 12 arrays of 600 rows, two arrays of 300, one of 250, one of 150, one of 100, and one of 60. Every array begins with a 5.00B level-1 price. The per-level arrays remain the authoritative SDK source for the individual table prices; they are not copied or interpolated from MyTower.

**Important SDK discrepancy — do not collapse these fields into one “cap”:**

1. `enhancement-costs.json` is the price-array dataset. Its array length is the cost-table coverage.
2. `src/mechanics/effective-paths/enhancement-costs.ts` exposes `enhancementMaxLevel()` as the cost-table length and reads the newer arrays. Its tests assert Health = 600, Attack Speed = 100, and Enemy Level Skips = 60, and verify all 18 cost keys.
3. `src/data/workshop/enhancement-progress-definitions.ts` obtains its `maxLevel` through `getWorkshopMaxLevelByKey()` from `src/data/workshop/costs.ts`. The companion `tests/data/enhancement-ladders.test.ts` retains the older oracle cap family: eleven at 400, Cash Bonus 300, Orb Size/Coin Bonus/Cells per Kill 200, Free Upgrades 100, Attack Speed 75, and Enemy Level Skip 60.
4. Therefore the pinned SDK contains a **source-layer/versioned disagreement** between the newer price-array coverage/effective-paths layer and the older progression-definition/test layer. This is not evidence that all 600-row arrays are gameplay caps. Preserve the old SDK cap claim and the newer Tower Hub v29.0.5 table separately until a version-matched game observation resolves applicability.

The canonical GKB already preserves the earlier SDK statements as source-specific claims; this pass does not silently overwrite them.

### Enhancement discount reconciliation

- SDK `discount-normalize.ts`: Enhancement section lab discount maximum 30%, in 0.3-percentage-point steps; Enhancement Vault discount maximum 25%, in 2.5-percentage-point steps.
- The SDK Effective Paths single-level cost helper applies the category lab factor and Vault/global factor multiplicatively: `base × (1 − 0.003 × categoryLabLevel) × (1 − vaultDiscountPct)`.
- The SDK tests explicitly check multiplicative stacking (for example, 3% lab and 10% Vault gives 0.97 × 0.90 = 0.873 of base, not an additive 0.87).
- The SDK cumulative enhancement-spend helper deliberately applies the Vault/global factor only and omits the category lab factor. Do not calculate category unlock spend by summing the lab-discounted per-level prices.
- Tower Hub confirms that both category labs and the Vault reduction affect individual prices, but the MyTower page state could not be read in this pass. No account-specific net price is asserted.

### Workshop and Enhancement completion ledger

| Audit dimension | Reference-side result | MyTower-side result |
|---|---|---|
| Base Workshop catalogue | 48/48 cross-referenced (17 Attack, 18 Defense, 13 Utility) against Tower Hub and SDK raw table | 15/48 routes have historical indexed captures; full per-level MyTower reconciliation remains incomplete |
| Base Workshop caps and total coin costs | 48/48 reference summary rows recorded in section A | Not independently recaptured from all MyTower pages |
| Enhancement catalogue | 18/18 in Tower Hub v29.0.5 and 18/18 SDK price arrays | 18 routes attempted; 0 readable numeric tables in this direct pass |
| Enhancement unlock thresholds | 18/18 source table entries recorded in section C | No new direct MyTower threshold evidence |
| Enhancement cost schedules | Full SDK arrays exist for all 18; Tower Hub supplies reference totals and checkpoints | Full row-by-row MyTower comparison remains incomplete |
| Enhancement caps | Tower Hub v29.0.5 table recorded; SDK source-layer discrepancy preserved | No new direct MyTower cap evidence |
| Enhancement discounts | SDK lab/Vault limits and multiplicative single-level formula recorded | No readable MyTower discount state in this pass |

**Status: REFERENCE CATALOGUE COMPLETE; MYTOWER NUMERIC RECONCILIATION NOT COMPLETE.** The explicit MyTower access condition has been honored: unavailable page values remain unknown and are not filled from another source. Completion of the MyTower portion requires readable individual page tables or user-provided page captures for the inaccessible routes, followed by matching-progress and matching-discount comparison.

## Direct MyTower base Workshop page recheck — 2026-12-07

All 48 base Workshop routes in the Attack, Defense, and Utility catalogue were attempted individually using `/workshop/upgrade/{category}/{name}`. No readable page body or numeric table was returned in this pass.

- **46/48:** `TIDAK DAPAT DIAKSES` — page request returned an access/internal error.
- **2/48:** page shell/metadata opened, but no readable lines or table were available: Defense Absolute and Enemy Health Level Skip.
- **Usable MyTower numeric extraction in this pass: 0/48.**

| Category | Upgrade | MyTower direct recheck |
|---|---|---|
| Attack | Damage | TIDAK DAPAT DIAKSES |
| Attack | Attack Speed | TIDAK DAPAT DIAKSES |
| Attack | Critical Chance | TIDAK DAPAT DIAKSES |
| Attack | Critical Factor | TIDAK DAPAT DIAKSES |
| Attack | Range | TIDAK DAPAT DIAKSES |
| Attack | Damage / Meter | TIDAK DAPAT DIAKSES |
| Attack | Multishot Chance | TIDAK DAPAT DIAKSES |
| Attack | Multishot Targets | TIDAK DAPAT DIAKSES |
| Attack | Rapid Fire Chance | TIDAK DAPAT DIAKSES |
| Attack | Rapid Fire Duration | TIDAK DAPAT DIAKSES |
| Attack | Bounce Shot Chance | TIDAK DAPAT DIAKSES |
| Attack | Bounce Shot Targets | TIDAK DAPAT DIAKSES |
| Attack | Bounce Shot Range | TIDAK DAPAT DIAKSES |
| Attack | Super Crit Chance | TIDAK DAPAT DIAKSES |
| Attack | Super Crit Mult | TIDAK DAPAT DIAKSES |
| Attack | Rend Armor Chance | TIDAK DAPAT DIAKSES |
| Attack | Rend Armor Mult | TIDAK DAPAT DIAKSES |
| Defense | Health | TIDAK DAPAT DIAKSES |
| Defense | Health Regen | TIDAK DAPAT DIAKSES |
| Defense | Defense % | TIDAK DAPAT DIAKSES |
| Defense | Defense Absolute | PAGE SHELL ONLY — no readable table |
| Defense | Thorns | TIDAK DAPAT DIAKSES |
| Defense | Lifesteal | TIDAK DAPAT DIAKSES |
| Defense | Knockback Chance | TIDAK DAPAT DIAKSES |
| Defense | Knockback Force | TIDAK DAPAT DIAKSES |
| Defense | Orb Speed | TIDAK DAPAT DIAKSES |
| Defense | Orbs | TIDAK DAPAT DIAKSES |
| Defense | Shockwave Size | TIDAK DAPAT DIAKSES |
| Defense | Shockwave Frequency | TIDAK DAPAT DIAKSES |
| Defense | Land Mine Chance | TIDAK DAPAT DIAKSES |
| Defense | Land Mine Damage | TIDAK DAPAT DIAKSES |
| Defense | Land Mine Radius | TIDAK DAPAT DIAKSES |
| Defense | Death Defy | TIDAK DAPAT DIAKSES |
| Defense | Wall Health | TIDAK DAPAT DIAKSES |
| Defense | Wall Rebuild | TIDAK DAPAT DIAKSES |
| Utility | Cash Bonus | TIDAK DAPAT DIAKSES |
| Utility | Cash / Wave | TIDAK DAPAT DIAKSES |
| Utility | Coins / Kill Bonus | TIDAK DAPAT DIAKSES |
| Utility | Coins / Wave | TIDAK DAPAT DIAKSES |
| Utility | Free Attack Upgrade | TIDAK DAPAT DIAKSES |
| Utility | Free Defense Upgrade | TIDAK DAPAT DIAKSES |
| Utility | Free Utility Upgrade | TIDAK DAPAT DIAKSES |
| Utility | Interest / Wave | TIDAK DAPAT DIAKSES |
| Utility | Recovery Amount | TIDAK DAPAT DIAKSES |
| Utility | Max Recovery | TIDAK DAPAT DIAKSES |
| Utility | Package Chance | TIDAK DAPAT DIAKSES |
| Utility | Enemy Attack Level Skip | TIDAK DAPAT DIAKSES |
| Utility | Enemy Health Level Skip | PAGE SHELL ONLY — no readable table |

This records the result of the current direct retrieval attempt only. The 15/48 historical indexed MyTower route captures and their page-state samples remain preserved above; this pass does not invalidate them, but it also does not turn them into full level-by-level tables.

**Combined direct retrieval result for this pass:** 66/66 routes attempted (48 base Workshop + 18 Enhancements); 62 returned `TIDAK DAPAT DIAKSES`, four returned only page shell/metadata without readable table content, and zero returned a usable numeric table. Reference-side SDK/Tower Hub data remains separate from MyTower evidence.

## Tower Hub page snapshot reconciliation — 2026-12-07

A direct open of the Tower Hub Enhancement page returned an older page snapshot marked **Last verified 2026-07-29**. That snapshot reports the older cap family: the standard enhancements cap at 400 levels / x5 (Land Mine Damage 400 / x25), Attack Speed 75 / x1.75, Orb Size 200 / x3, Coin Bonus and Cells/Kill Bonus 200 / x3, Free Upgrades 100 / x2, and Enemy Level Skips 60 / x1.6.

The search-indexed Tower Hub content for the same canonical Enhancement page returned a later snapshot marked **Last verified 2026-11-01**, explicitly scoped to **v29.0.5**. That later table reports: twelve 600-level enhancements at x7 (Land Mine Damage x37), Attack Speed 100 / x2, Orb Size 250 / x3.5, Coin Bonus and Cells/Kill Bonus 300 / x4, Free Upgrades 150 / x2.5, and Enemy Level Skips 60 / x1.6.

These are preserved as **dated source snapshots / VERSION_VARIANT**, not silently merged. The older July page has no explicit game-version label in the retrieved page body; the later November result explicitly says v29.0.5. The later table is therefore the version-scoped reference for v29.0.5, while the July snapshot remains historical evidence. Neither source is promoted to Samantha `VERIFIED`.

The Tower Hub Workshop master page also returned a July 2026 page body on direct open, while its later search-indexed result reports an October 2026 verification date and v29 context. This reinforces the need to keep page verification date and applicable game version separate. The master page is a category/structure overview; it does not replace the per-upgrade cost schedules in the pinned SDK tables or the individual MyTower page tables.

Source snapshots:
- Tower Hub — Workshop Enhancement, direct-open page snapshot, last verified 2026-07-29: https://www.tower-hub.com/wiki/workshop/workshop-enhancement
- Tower Hub — Workshop Enhancement, later indexed page snapshot, last verified 2026-11-01 and explicitly v29.0.5: https://www.tower-hub.com/wiki/workshop/workshop-enhancement
- Tower Hub — Workshop Upgrades, direct-open page snapshot, last verified 2026-07-29: https://www.tower-hub.com/wiki/workshop/workshop-upgrades
- Tower Hub — Workshop Upgrades, later indexed page snapshot, last verified 2026-10-28: https://www.tower-hub.com/wiki/workshop/workshop-upgrades


## Full per-level SDK Workshop data artifacts — pinned 0.14.1 — 2026-12-07

The prior catalogue crosswalk and representative numeric tables did not retain every per-level base Workshop row or every Enhancement price. The pinned SDK source exposes those arrays, so both complete source artifacts have now been copied into this folder as explicitly labelled SDK references:

1. [SDK-Workshop-Catalog-0.14.1.json](SDK-Workshop-Catalog-0.14.1.json) — exact copy of SDK `src/data/workshop/table.json`, source blob `9ff130308dcbfa9eb2655bea02278aa8ccf63d52`. It contains **48 named tables and 31,155 level-indexed records**. The 48 keys comprise 47 runtime-mapped Workshop upgrades plus the raw-only `Death Defy` key. Each level row retains the source's `value`, `cash` and `coins` fields. Rows are indexed from level 0; the row count therefore includes the base row.
2. [SDK-Workshop-Enhancement-Costs-0.14.1.json](SDK-Workshop-Enhancement-Costs-0.14.1.json) — exact copy of SDK `src/data/workshop/enhancement-costs.json`, source blob `7a65a4cb83ecdfbd9f6e062c4110e27bc37d73f1`. It contains all **18 Enhancement cost arrays** and **8,360** level prices in total. Array index 0 is the price to reach Enhancement level 1; this is explicitly documented in the SDK JSON `note`. These arrays are costs only, not a full effect-value table.

### Enhancement array lengths

| Enhancement | Cost rows / purchasable levels |
|---|---:|
| Damage | 600 |
| Rend Armor | 600 |
| Critical Factor | 600 |
| Damage/Meter | 600 |
| Super Crit Mult | 600 |
| Attack Speed | 100 |
| Health | 600 |
| Health Regen | 600 |
| Defense Absolute | 600 |
| Land Mine Damage | 600 |
| Wall Health | 600 |
| Orb Size | 250 |
| Cash Bonus | 600 |
| Coin Bonus | 300 |
| Cells / Kill Bonus | 300 |
| Free Upgrades | 150 |
| Recovery Package | 600 |
| Enemy Level Skips | 60 |

The JSON arrays contain 8,360 entries in total; the per-track lengths above are the authoritative count. (No total is inferred from the number of Enhancement names.)

### Evidence boundary

These files complete the **SDK reference-value availability** for the base Workshop and Enhancement prices. They do not create missing MyTower observations, do not prove the SDK values are current in-game values, and do not supersede Tower Hub's version-labelled caps or prices. Preserve:
- MyTower direct page capture status and historical snapshots as recorded above.
- Tower Hub's v29 / v29.0.5 page version and discount assumptions.
- SDK package version 0.14.1 and commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.

Do not read the raw-only `Death Defy` key as proof that the SDK's runtime Workshop mapper exposes a normal purchasable route for it. The existing raw-only disposition remains unchanged.


## SDK Workshop JSON integrity recheck — 2026-12-07

Both stored SDK reference artifacts were re-fetched from `TestAccount` and parsed as JSON during this audit pass:

- `SDK-Workshop-Catalog-0.14.1.json`: valid JSON; 48 table objects and 31,155 level-keyed records. The raw `Death Defy` object contains 76 rows and remains distinct from the 47 runtime-mapped Workshop definitions.
- `SDK-Workshop-Enhancement-Costs-0.14.1.json`: valid JSON; 18 cost arrays and 8,360 individual prices.

The parsed counts match the totals already documented above. This is a structural/integrity check of the copied reference artifacts, not a gameplay validator and not evidence that the SDK tables match current MyTower or live in-game values.
