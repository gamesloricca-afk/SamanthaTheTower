# MyTower.app — Data

**Source theme:** Data tables and reference material  
**Inspection date:** 2026-12-05  
**Coverage:** Expanded route inventory and selected numeric snapshots; not a complete export of every generated upgrade row.

## What the Data section is for

The MyTower home page describes Data as a place to look up game data, including cost tables and graphs for upgrades, plus references around unlocks, spawns, milestones, and other game information.

Source: https://mytower.app/

## Data route families and observed pages

### Battle Conditions

An indexed MyTower data page exposes battle-condition level/value rows, including:

- More Enemies
- Plasma Cannon Resistance
- Energy Shields Down
- Death Defy Down

The page presents discrete levels and their associated effects/values. The inspected URL selects the Tournament Heat tab; do not assume that this one tab represents all Battle Condition data.

Source: https://mytower.app/data/battle-conditions?tab=tournament-heat

### Elite spawn thresholds

The Elite Spawns data page presents spawn threshold waves with separate Single Spawn and Double Spawn columns, tier-specific cell ranges, and threshold-wave rows.

Cell ranges shown in the page header:

| Tier | Cell range | Tier | Cell range | Tier | Cell range |
|---:|---:|---:|---:|---:|---:|
| 1 | 1–1 | 9 | 1–9 | 17 | 12–17 |
| 2 | 1–2 | 10 | 1–10 | 18 | 12–18 |
| 3 | 1–3 | 11 | 1–11 | 19 | 15–19 |
| 4 | 1–4 | 12 | 1–12 | 20 | 15–20 |
| 5 | 1–5 | 13 | 1–13 | 21 | 15–21 |
| 6 | 1–6 | 14 | 7–14 | 22 | 18–22 |
| 7 | 1–7 | 15 | 11–15 | 23 | 18–23 |
| 8 | 1–8 | 16 | 12–16 | 24 | 18–24 |

Selected visible threshold rows (wave values in tier order 1 through 24):

| Single spawn | Double spawn | Tier 1–8 | Tier 9–16 | Tier 17–24 |
|---:|---:|---|---|---|
| 0% | 0% | 1, 1, 1, 1, 1, 1, 1, 1 | 1, 1, 1, 1, 1, 1, 1, 1 | 1, 1, 1, 1, 1, —, —, — |
| 1% | 0% | 500, 450, 405, 365, 328, 295, 266, 239 | 215, 194, 174, 157, 141, 127, 114, 41 | 37, 33, 30, 27, 24, 1, 1, 1 |
| 4% | 0% | 1,000, 900, 810, 729, 656, 590, 531, 478 | 430, 387, 349, 314, 282, 254, 229, 103 | 93, 83, 75, 68, 61, 22, 20, 18 |

These are values transcribed from the currently indexed table, not a claim that every threshold row has been captured. Preserve Single/Double spawn columns and tier context when extracting further rows.

Source: https://mytower.app/data/elite-spawns

### Workshop upgrade tables

Inspected Workshop pages expose per-level upgrade values and costs. A visible upgrade table can include:

- Level
- Value
- Coins for the next level
- Total Coins
- Remaining Coins
- Cash and cumulative Cash fields where applicable

Example snapshot — Max Recovery, levels 0–12:

| Level | Value | Next-level coins | Total coins |
|---:|---:|---:|---:|
| 0 | 1.50 | — | 0 |
| 1 | 1.53 | 1.00K | 1.00K |
| 2 | 1.56 | 1.05K | 2.06K |
| 3 | 1.59 | 1.16K | 3.22K |
| 4 | 1.62 | 1.45K | 4.67K |
| 5 | 1.65 | 2.09K | 6.76K |
| 6 | 1.68 | 3.33K | 10.09K |
| 7 | 1.71 | 5.47K | 15.56K |
| 8 | 1.74 | 8.83K | 24.39K |
| 9 | 1.77 | 13.83K | 38.23K |
| 10 | 1.80 | 20.90K | 59.12K |
| 11 | 1.83 | 30.52K | 89.65K |
| 12 | 1.86 | 43.24K | 132.89K |

This is the page's displayed example state: it also shows a utility discount lab of level 0 (0% off), total remaining coins of 15.77T, and cash columns. These are contextual page values, not a universal player state.

Example pages:
- [Max Recovery](https://mytower.app/workshop/upgrade/utility/Max%20Recovery)
- [Recovery Amount](https://mytower.app/workshop/upgrade/utility/Recovery%20Amount)
- [Land Mine Damage](https://mytower.app/workshop/upgrade/defense/Land%20Mine%20Damage)
- [Free Utility Upgrade](https://mytower.app/workshop/upgrade/utility/Free%20Utility%20Upgrade)

### Workshop Enhancements

Enhancement pages have separate routes from ordinary Workshop upgrades. The inspected Free Upgrades + page exposes a current-progress input, x1/x5/x10/x100 step controls, Table/Graph display, expandable columns, and a cost discount described as lab × vault.

Selected snapshot rows from the displayed table:

| Level | Value | Coins | Total coins |
|---:|---:|---:|---:|
| 0 | 1.00 | — | 0 |
| 1 | 1.01 | 5.00B | 5.00B |
| 2 | 1.02 | 6.05B | 11.05B |
| 3 | 1.03 | 22.25B | 33.30B |
| 4 | 1.04 | 95.56B | 128.85B |
| 5 | 1.05 | 299.27B | 428.12B |
| 6 | 1.06 | 739.39B | 1.17T |
| 7 | 1.07 | 1.56T | 2.72T |
| 8 | 1.08 | 2.92T | 5.65T |
| 9 | 1.09 | 5.05T | 10.69T |
| 10 | 1.10 | 8.18T | 18.87T |

Source: https://mytower.app/workshop/enhancement/utility/Free%20Upgrades%20%2B

### Lab tables

Inspected Lab pages expose level-by-level research information, including:

- Level and research value
- Coins and total coins
- Remaining coins
- Coins/hour and next-level coins/hour where shown
- Research time and cumulative time
- Gems and cumulative/remaining gems

Examples:
- [Enemy Health Level Skip](https://mytower.app/labs/Enemy%20Health%20Level%20Skip)
- [Swamp Rend - Additional Enemies](https://mytower.app/labs/Swamp%20Rend%20-%20Additional%20Enemies)
- [Auto Pick Perks](https://mytower.app/labs/Auto%20Pick%20Perks)
- [Free Upgrades Mastery](https://mytower.app/labs/Free%20Upgrades%20Mastery)
- [Flame Bot - Burn Stack](https://mytower.app/labs/Flame%20Bot%20-%20Burn%20Stack)
- [Spotlight Coin Bonus](https://mytower.app/labs/Spotlight%20Coin%20Bonus)
- [Energy Shield Extra Hit](https://mytower.app/labs/Energy%20Shield%20Extra%20Hit)

Lab table controls visible on examples include Speedup, Lab speed, Relic bonus %, Lab discount, Gold boxes, Hide maxed, Use current progress, Table/Graph, and expandable columns.

Example snapshot — Free Upgrades Mastery, as displayed with C 0 / T 9 / M 9, no speedup and a total speed of 1×:

| Level | Value | Coins | Total coins | Time | Total time | Gems |
|---:|---:|---:|---:|---|---|---:|
| 1 | 2.00 | 1.10q | 1.10q | 20d 20h | 20d 20h | 2,534 |
| 2 | 3.00 | 1.30q | 2.40q | 31d 6h | 52d 2h | 3,643 |
| 3 | 4.00 | 2.00q | 4.40q | 41d 16h | 93d 18h | 4,416 |
| 4 | 5.00 | 3.40q | 7.80q | 52d 2h | 145d 20h | 5,188 |
| 5 | 6.00 | 5.60q | 13.40q | 62d 12h | 208d 8h | 5,961 |
| 6 | 7.00 | 7.70q | 21.10q | 72d 22h | 281d 6h | 6,733 |
| 7 | 8.00 | 9.10q | 30.20q | 83d 8h | 364d 14h | 7,506 |
| 8 | 9.00 | 9.80q | 40.00q | 93d 18h | 1y 93d 8h | 8,237 |
| 9 | 10.00 | 10.00q | 50.00q | 104d 4h | 1y 197d 12h | 8,892 |

Displayed remaining-to-max totals: 50.00q coins, 1 year 197 days 12 hours, 53,110 gems. The table itself includes further remaining columns; this is a snapshot with page-selected speed and discount inputs, not a universal cost guarantee.

### Milestones and other spawn data

MyTower's homepage advertises references around unlocks, spawns, and milestones. A community announcement also reports a milestone page showing tier progression unlocks and fleet spawn/drop-rate tables. The exact route names and full page contents for those pages were not recovered in this inspection. Record them as discovery leads, not as inspected MyTower data pages.

Community discovery source: https://www.reddit.com/r/TheTowerGame/comments/1uyphf5/new_features_and_changes_to_mytowerapp/

## Data themes still to inventory

The live site advertises game data for every system. Route enumeration remains incomplete for:
- Workshop upgrade families and all their individual upgrade pages
- Workshop Enhancement families and all their individual pages
- Labs and Masteries, including every individual lab page
- Ultimate Weapon base tables and Plus tables
- Modules, cards, relics, vault, bots, perks
- Enemies, fleets, battle conditions, milestones, unlocks, and all spawn/drop tables

## Interpretation limits

- A table on MyTower is evidence of what MyTower currently displays, not by itself proof of live game behavior.
- Record table context, selected tab, inputs, and inspection date.
- Dynamic values must be distinguished from fixed reference data.
- Do not merge ordinary Workshop upgrades with Workshop Enhancements; MyTower exposes separate route families.
