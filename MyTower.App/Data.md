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


## Ultimate Weapon unlock and upgrade tables

The dedicated Ultimate Weapon unlock page confirms that unlock cost is positional: the stone price depends on how many UWs are already owned, not which weapon is selected from the draw.

| Unlock number | Stones | Cumulative stones | Remaining to all nine |
|---:|---:|---:|---:|
| 1 | 5 | 5 | 9,700 |
| 2 | 50 | 55 | 9,650 |
| 3 | 150 | 205 | 9,500 |
| 4 | 300 | 505 | 9,200 |
| 5 | 800 | 1,305 | 8,400 |
| 6 | 1,250 | 2,555 | 7,150 |
| 7 | 1,750 | 4,305 | 5,400 |
| 8 | 2,400 | 6,705 | 3,000 |
| 9 | 3,000 | 9,705 | 0 |

Source: https://mytower.app/uws/unlocks

Individual UW pages expose a three-stat table (weapon-specific), a separate Plus tab, current-progress controls, value mode, tier selection, and an option to apply relevant perks.

Example — Chrono Field levels 0–6:

| Level | Duration | Duration stones | Slow | Slow stones | Cooldown | Cooldown stones |
|---:|---:|---:|---:|---:|---:|---:|
| 0 | 5s | — | 20% | — | 180s | — |
| 1 | 6s | 5 | 25% | 15 | 170s | 10 |
| 2 | 7s | 14 | 30% | 25 | 160s | 31 |
| 3 | 8s | 23 | 35% | 40 | 150s | 52 |
| 4 | 9s | 32 | 40% | 60 | 140s | 73 |
| 5 | 10s | 41 | 45% | 120 | 130s | 94 |
| 6 | 11s | 50 | 50% | 150 | 120s | 115 |

Source: https://mytower.app/uws/Chrono%20Field

Example — Poison Swamp levels 0–5:

| Level | Damage | Damage stones | Duration | Duration stones | Cooldown | Cooldown stones |
|---:|---:|---:|---:|---:|---:|---:|
| 0 | ×10 | — | 30s | — | 125s | — |
| 1 | ×11 | 5 | 35s | 10 | 120s | 8 |
| 2 | ×13 | 11 | 40s | 20 | 115s | 26 |
| 3 | ×16 | 17 | 45s | 35 | 110s | 44 |
| 4 | ×20 | 23 | 50s | 55 | 105s | 62 |
| 5 | ×26 | 29 | 55s | 100 | 100s | 80 |

Source: https://mytower.app/uws/Poison%20Swamp

These are selected page snapshots. They are not complete upgrade tables, and the displayed remaining totals depend on the currently selected table state.


## Elite spawn reference table

The Elite Spawns page presents single-spawn and double-spawn percentages alongside tier-specific cell ranges and threshold waves. The table is keyed by spawn percentage, with separate values for Single Spawn and Double Spawn. It is a lookup table, not a claim that every run reaches every threshold.

The page currently shows tier cell ranges:
- T1–T13: 1 to tier number (for example T1 = 1–1, T13 = 1–13)
- T14: 7–14; T15: 11–15; T16: 12–16; T17: 12–17
- T18: 12–18; T19: 15–19; T20: 15–20; T21: 15–21
- T22: 18–22; T23: 18–23; T24: 18–24

Selected threshold examples from the visible table:

| Single spawn | Double spawn | T1 threshold wave | T10 threshold wave | T17 threshold wave | T24 threshold wave |
|---:|---:|---:|---:|---:|---:|
| 0% | 0% | 1 | 1 | 1 | — |
| 1% | 0% | 500 | 194 | 37 | 1 |
| 4% | 0% | 1,000 | 387 | 93 | 18 |
| 9% | 0% | 1,500 | 581 | 185 | 44 |
| 16% | 0% | 2,000 | 775 | 371 | 89 |
| 25% | 0% | 3,000 | 1,162 | 556 | 177 |
| 49% | 0% | 5,000 | 1,937 | 927 | 355 |
| 100% | 1% | 9,000 | 3,099 | 1,482 | 709 |

Source: https://mytower.app/data/elite-spawns

The table contains additional thresholds and tier columns; this is a deliberately selected sample. Do not extrapolate missing cells from the examples.

## Battle Conditions — Tournament Heat

The Battle Conditions data page exposes a Tournament Heat table. Each condition is shown with the heat level at which a value applies. The visible table includes Orb Resistance, Death Ray Resistance, Thorns Resistance, Knockback Resistance, Enemy Speed, Armored Enemies, Enemy Attack Speed, More Enemies, Plasma Cannon Resistance, Energy Shields Down, Death Defy Down, Boss's Ultimate, Basic's Ultimate, and Fast's Ultimate.

Selected examples:

| Condition | Heat 20 | Heat 100 | Heat 500 | Heat 1,000 |
|---|---|---|---|---|
| Orb Resistance | L10, 90% dmg | L30, 70% dmg | L80, 20% dmg | L95, 5% dmg |
| Death Ray Resistance | L15, 85% dmg | L35, 65% dmg | L75, 25% dmg | L99, 1% dmg |
| Enemy Speed | L15, 30% faster | L35, 70% faster | L75, 150% faster | L95, 190% faster |
| More Enemies | L5, 5% more | L25, 25% more | L70, 70% more | L100, 100% more |
| Energy Shields Down | L5, 5% recharge | L25, 25% recharge | L70, 70% recharge | L100, 100% recharge |
| Death Defy Down | L2, 2% defy | L5, 5% defy | L20, 20% defy | L30, 30% defy |

Source: https://mytower.app/data/battle-conditions?tab=tournament-heat

Important source note: the page explicitly reports that only the Battle Condition Reduction lab shortens Ranged Ultimate silence; Ranged Ultimate reduction lab currently has no effect (bug reported). Treat this as a MyTower page note at inspection time, not an independently verified game-code fact.


## Enemy and Battle Condition interactions referenced by Ultimate Weapons Help

Source: https://mytower.app/help/ultimate-weapons (inspected 2026-12-05).

The UW Help article contains enemy-specific exceptions that should be cross-referenced with the relevant enemy and Battle Condition data rather than folded into generic UW formulas.

### Enemy interaction index

- **Armored Enemies:** Help says armor blocks Smite hits and prevents Smart Missile, Inner Land Mine, and Poison Swamp hits from critting an enemy that still has armor.
- **Saboteur:** Each landed attack removes one level from the first upgrade of an owned UW (including switched-off weapons); at zero, it disables that weapon while its cooldown continues. Removed levels return when the Saboteur dies or leaves.
- **Commanders and Overcharge:** Help says both receive half Chrono Field slow. Overcharge is also listed among enemies that Black Hole cannot catch.
- **Ranged enemies:** Ranged enemies caught in Black Hole can still shoot unless the corresponding disable-Ranged-Enemies lab is researched. A ranged enemy that stops short of the Inner Land Mine ring does not trigger a mine.
- **Bosses, Vampires, Scatters, Rays, Saboteurs, Commanders, and Overcharge:** Listed as not caught by Black Hole. Tanks, Fast, and Ranged enemies are also not caught while their Ultimate is active. Protectors can be caught.
- **Protector:** Help says Protectors can be caught by Black Hole, while Chrono Loop does not move enemies under a Protector shield.
- **Fleet leaders:** Inner Mine Stun duration is stated to be half for fleet leaders.
- **Elites:** Death Wave Cells Bonus applies to cells from tagged elite kills.

### Battle Condition interactions

- **Ultimate Weapon Durations:** Help says this condition shortens Golden Tower, Black Hole, Chrono Field, and Poison Swamp duration, with minimums of 15 s, 15 s, 5 s, and 2 s respectively. Duration is fixed when an activation begins. The condition does not shorten Death Wave.
- **Armored Enemies:** See the armor-specific hit and crit restrictions above.
- **Ranged Ultimate:** Help's Black Hole and Chrono Field descriptions include Ranged enemies/Ultimate-specific behavior, but the exact BC level table is a separate Data-page source and should not be inferred from these Help statements.

These are Help-derived cross-references, not a replacement for the Battle Conditions tables. Preserve the enemy class, condition, and exception context; do not flatten them into universal enemy properties.


### Poison Swamp Rend enemy coverage — Help cross-reference

The Ultimate Weapons Help article describes Swamp Rend research as applying stronger poison hits, with a stronger effect on enemies that have Rend Armor stacks. Its stated Additional Enemies progression is Ranged, Fast, Tank, Protector, Boss, Vampire, Scatter children (level 7), Scatter itself (level 8), then Saboteur, Commander, and Overcharge.

The same Help text says the level-8 lab wording mentions “Scatter and Ray” but explicitly states that Rays never receive Swamp Rend and refers to Known bugs. Keep this as a source-text qualification; do not record Ray as a confirmed affected enemy. The Help article's Swamp Stun note separately says Bosses can be stunned and fleet leaders receive half stun duration.

Source: [MyTower Help — Ultimate Weapons](https://mytower.app/help/ultimate-weapons), rechecked 2026-12-05. These are Help-derived enemy interactions, not independent game verification or a complete enemy/lab catalogue.


## Direct recheck — Data tables, 2026-12-05

### Elite Spawns: expanded table structure

Route: https://mytower.app/data/elite-spawns

The current indexed page exposes:
- Separate **Single Spawn** and **Double Spawn** percentage columns.
- Spawn-threshold rows from 0% through 100% Single Spawn, with a second Double Spawn threshold column.
- Threshold-wave values for each tier T1 through T24.
- A tier-specific cell-range header (T1–T13 follow 1 through tier number; higher tiers use the displayed nonuniform ranges already recorded above).

The page includes a 0% / 0% row with wave 1 for T1–T21 and no displayed threshold for T22–T24. At 1% Single / 0% Double, the displayed thresholds range from 500 on T1 down to 1 on T22–T24. Later rows include 100% Single Spawn with Double Spawn thresholds increasing from 0% to 100%. The table is a direct lookup by tier and spawn percentages; preserve both percentage columns and the tier when copying a cell.

Do not interpolate missing cells or infer a universal wave formula from the displayed table. A dash is a missing/not-displayed cell, not a zero.

### Tournament Heat: expanded condition inventory

Route: https://mytower.app/data/battle-conditions?tab=tournament-heat

The current indexed Tournament Heat table has columns for Start, Heat 20, 40, 60, 80, 100, 150, 200, 250, 300, 350, 400, 450, 500, 600, 700, 800, 900, and 1,000.

The visible condition rows include:
- Orb Resistance
- Death Ray Resistance
- Thorns Resistance
- Knockback Resistance
- Enemy Speed
- Armored Enemies
- Enemy Attack Speed
- More Enemies
- Plasma Cannon Resistance
- Energy Shields Down
- Death Defy Down
- Protector's Ultimate
- Tank's Ultimate
- Boss's Ultimate
- Basic's Ultimate
- Fast's Ultimate
- Ranged Ultimate

The table's displayed value units are condition-specific: examples include percent damage, faster movement, hits, attack speed, recharge, defy, duration/cooldown, overheal, and enemy buff counts. Do not flatten these into one common unit or compare numeric levels across different conditions as though they were equivalent.

Selected source examples:
- At Heat 20, Orb Resistance is L10 / 90% damage; at Heat 1,000 it is L95 / 5% damage.
- At Heat 20, Death Ray Resistance is L15 / 85% damage; at Heat 1,000 it is L99 / 1% damage.
- Enemy Speed is L15 / 30% faster at Heat 20 and L99 / 198% faster at Heat 1,000.
- Armored Enemies progresses from L0 / 0 hits at Start to L20 / 20 hits at Heat 1,000.
- Enemy Attack Speed reaches L100 / 500% attack speed at Heat 1,000.
- More Enemies reaches L100 / 100% more at Heat 1,000.
- Energy Shields Down reaches L100 / 100% recharge at Heat 1,000.
- Death Defy Down reaches L30 / 30% defy at Heat 1,000.
- Protector's Ultimate and Tank's Ultimate each show L100 / 300s / 300s at Heat 1,000.
- Boss's Ultimate shows L100 / 100% overheal at Heat 1,000.
- Basic's Ultimate shows L100 / 10/10/5/1/1% at Heat 1,000.
- Fast's Ultimate shows L100 / 10 buffed at Heat 1,000.
- Ranged Ultimate shows L100 / 1.0s at Heat 1,000.

MyTower's note on this page says only Battle Condition Reduction shortens Ranged Ultimate silence; it reports that Ranged Ultimate reduction currently has no effect (bug reported). Preserve this as a dated MyTower page note, not independent game-code verification.

Source: https://mytower.app/data/battle-conditions?tab=tournament-heat

### Data inventory status after recheck

Directly indexed Data pages in the current inspection:
- /data/elite-spawns
- /data/battle-conditions?tab=tournament-heat

The Data landing page did not reveal a complete route list. Fleet drop-rate and milestone pages remain community-discovery leads only; the guessed /data/enemies, /data/fleets, and /data/milestones paths remain unconfirmed by direct page content.


## External enemy data cross-reference — Tower Hub and TheTowerSDK

The source-separated supplements now hold the external enemy datasets:

- [TowerHub.md](TowerHub.md) captures the Tower Hub v29 Enemy Stats example, Tier 1–24 base-stat comparison, and the calculator's exclusions (enemy labs, Vault and battle conditions).
- [TheTowerSDK.md](TheTowerSDK.md) captures the SDK 0.14.1 source-derived boss cadence, Fleet spawn rows, Fleet reward rows and enemy-type summaries at commit 9a95672578fa064d71ddd54fad2ce5027a310b3a.

These references extend the MyTower Battle Conditions and Elite Spawns snapshots; they do not replace them. Compare tier, wave, league, level skips, labs, Vault, battle conditions and game version before treating differing enemy values as a conflict. Tower Hub calculator values, SDK source declarations and MyTower page snapshots must retain their own provenance.


## SDK Battle Condition reference cross-check — pinned 0.14.1 — 2026-12-07

The pinned SDK contains a generated v28.3 Battle Condition index and separate tournament-heat calculation code. These are reference/index and formula layers, not a replacement for the MyTower Tournament Heat table above.

**SDK provenance:** `src/data/generated/heat-bc-index.generated.ts`, `src/data/battle-conditions/names.ts`, `src/mechanics/battle-conditions/tournament-heat-bc.ts`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.

### Generated heat-condition index — 30 entries

| SDK condition key | Index | MyTower display name / closest label |
|---|---:|---|
| orbResistance | 0 | Orb Resistance |
| deathRayResistance | 1 | Death Ray Resistance |
| thornsResistance | 2 | Thorns Resistance |
| knockbackResistance | 3 | Knockback Resistance |
| enemySpeed | 4 | Enemy Speed |
| armoredEnemies | 5 | Armored Enemies |
| enemyAttackSpeed | 6 | Enemy Attack Speed |
| moreEnemies | 7 | More Enemies |
| plasmaCannonResistance | 8 | Plasma Cannon Resistance |
| energyShieldsDown | 12 | Energy Shields Down |
| deathDefyDown | 13 | Death Defy Down |
| protectorUltimate | 14 | Protector's Ultimate |
| tankUltimate | 15 | Tank's Ultimate |
| ultimateWeaponDurations | 17 | Ultimate Weapon Durations |
| bossUltimate | 18 | Boss's Ultimate |
| basicUltimate | 19 | Basic's Ultimate |
| fastUltimate | 20 | Fast's Ultimate |
| rangedUltimate | 21 | Ranged Ultimate |
| elsReduction | 22 | ELS Reduction / Skip Reduction - Subtract alias |
| rayUltimate | 23 | Ray's Ultimate |
| scatterUltimate | 24 | Scatter's Ultimate |
| vampireUltimate | 25 | Vampire's Ultimate |
| massEnforcement | 26 | Mass Enforcement |
| skipDecay | 27 | Skip Decay |
| elsReductionMultiply | 28 | Skip Reduction - Multiply |
| damageDecay | 29 | Damage Decay |
| healthDecay | 30 | Health Decay |
| saboteurUltimate | 33 | Saboteur's Ultimate |
| commanderUltimate | 34 | Commander's Ultimate |
| overchargeUltimate | 35 | Overcharge's Ultimate |

This index has 30 named keys; it is not a count of condition rows shown on every MyTower page. The MyTower Tournament Heat snapshot lists 17 condition rows. Differences in coverage should be reconciled by condition index/name and page context, not by assuming the MyTower table is expected to show all 30 generated index entries.

### SDK tournament-heat model excerpt

The pinned SDK's `TOURNAMENT_HEAT_WAVE_TABLE` stores wave breakpoints and resistance-effectiveness percentages in two source columns:

| Wave | t11 effectiveness | t14 effectiveness |
|---:|---:|---:|
| 0 | 95% | 95% |
| 20 | 90% | 90% |
| 40 | 80% | 80% |
| 60 | 75% | 75% |
| 80 | 70% | 70% |
| 100 | 65% | 65% |
| 150 | 60% | 60% |
| 200 | 58% | 58% |
| 250 | 56% | 56% |
| 300 | 54% | 54% |
| 350 | 52% | 50% |
| 400 | 50% | 45% |
| 450 | 48% | 40% |
| 500 | 46% | 35% |
| 600 | 44% | 30% |
| 700 | 40% | 25% |
| 800 | 35% | 20% |
| 900 | 30% | 15% |
| 1,000 | 20% | 5% |

The SDK test notes clarify that this table is **effectiveness**, while heat ramp is its complement; the two should not be read as the same quantity. The columns are selected by tournament league profile, not directly by the tier number implied by their names.

### ELS Reduction alias and cap discrepancy inside SDK

The SDK name resolver maps `ELS Reduction`, `Enemy Level Skip Reduction` and `Enemy Level Skip Reduction - Subtract` to `Skip Reduction - Subtract`. `Energy Shields Down` is a separate condition and must not be treated as an alias.

The SDK's current `GUARANTEED_ELS_REDUCTION_MAX` constant sets the tournament cap to **0 for every league**. Its source comments say the older 10/20/30/50 values were invented/misassigned and must not be restored. However, the test file `tests/mechanics/tournament-heat-claims.test.ts` retains stale explanatory comments referring to 10/20/30/50, while its actual assertions expect 0 for every league. Preserve this as an SDK source-comment inconsistency; the executable constant and assertions in the pinned commit agree on zero.

The SDK formula for ELS Reduction subtract is `bcModifier209 × heatLevelField × 0.005`; it is not a percentage of stored ELS chance. Do not compare it directly with the MyTower page's displayed condition value without aligning the condition level, reduction lab modifier and tournament context.

### Cross-source disposition

- MyTower Tournament Heat: 17 directly indexed condition rows and selected heat checkpoints; the complete 19-column heat table remains represented only by the page's captured structure and selected examples in this file.
- SDK: 30 generated heat-condition index keys, name aliases, tournament heat profile logic and a 19-row wave-effectiveness table.
- Tower Hub: its Enemy Stats calculator is a separate enemy-stat reference; it does not replace the MyTower Tournament Heat level table.
- No missing MyTower Tournament Heat cell has been filled from SDK or Tower Hub. The SDK index and formula tables above remain separately labelled reference data.

Source links: [SDK generated heat BC index](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/generated/heat-bc-index.generated.ts) · [SDK tournament heat model](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/mechanics/battle-conditions/tournament-heat-bc.ts) · [SDK BC name aliases](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/battle-conditions/names.ts).


## Tower Hub enemy and tier refresh — 2026-12-07

The current indexed Tower Hub sources now add a version-labelled enemy/tier cross-check in [TowerHub.md](TowerHub.md#enemy-and-tier-reference-refresh--current-indexed-snapshots--2026-12-07):

- Enemy Stats Calculator: v29 scenario outputs by tier/league/wave, explicitly before enemy labs, Vault and battle conditions; level skips and trade-off perks are input-dependent.
- Enemies wiki: 16 data tables, last verified 2026-11-01. Its Tier 16–24 wave tables are stated to be v29.1.2 defaults, server-overridable, and only Tier 18 is said to have been checked against real runs.
- Tiers wiki: 24 tiers, static farming Battle Conditions from Tier 14, and a v29.1.2 label. The retrieved text exposes only part of the tier and Battle Condition tables.

The pinned SDK 0.14.1 source separately declares 24 campaign tiers, Tier 1–24 data/conditions, enemy behavior, boss cadence, Fleet spawn/reward rows and elite spawn calculations. Those code/data declarations are not a substitute for the missing MyTower page cells. The existing MyTower Tournament Heat coverage remains 17 directly indexed condition rows with selected heat checkpoints; no missing MyTower value has been filled from Tower Hub or SDK.

**Open:** full MyTower heat table, complete Data route inventory, all currently unexposed Tower Hub tier/enemy rows, and version/context-aligned numeric comparisons. Keep the reported 150-enemy on-screen cap marked community-reported/unconfirmed.


## Enemy Types and Enemy Effects — Help reference copy

A full owner-provided transcription attributed to **MyTower Help — Enemy Types and Enemy Effects** is recorded in [Help.md](Help.md#enemy-types-and-enemy-effects--owner-provided-help-transcription), with the supplied source URL https://mytower.app/help/enemies.md.

The supplied transcription covers:
- 13 enemy types, their stated health/contact-damage multipliers, groups, and behavior notes;
- per-enemy affected / partly affected / not affected lists, including each enemy's Ultimate condition;
- a quick immunity matrix for Plasma Cannon, Energy Net, Orbs, Death Ray, Thunder Bot stun, Guardian effects, Black Hole capture, and Shockwave push.

**Provenance boundary:** the full text was supplied by the repository owner; the live Help URL was not independently readable in this pass. These statements are recorded as user-provided, external-unverified reference text, not as direct MyTower page capture or verified game behavior. The supplied note says exact health/damage at a tier and wave should be obtained from https://mytower.app/tools/enemy-stats. Do not infer missing values from SDK or Tower Hub records, and do not treat the existing Elite Spawns table as a substitute for per-enemy stats.
---

## Tower Stats — Help reference

The repository owner supplied the full article text attributed to [MyTower Help — Tower Stats](https://mytower.app/help/tower-stats). The earlier condensed notes remain in [Help.md](Help.md#tower-stats--condensed-owner-provided-notes); a detailed structured summary of the full supplied article is recorded in [Help.md](Help.md#tower-stats--detailed-owner-provided-help-summary--2026-12-08).

**Provenance:** USER-PROVIDED / EXTERNAL-UNVERIFIED. The live URL was not independently retrieved during this update. This is not a direct page capture or independent gameplay verification. Preserve its formulas and numbers as source-attributed notes; do not substitute SDK/Tower Hub values or use these notes for account-specific save-derived outputs.


## Glossary — Help reference

The repository owner supplied the glossary text attributed to [MyTower Help — Glossary](https://mytower.app/help/glossary). The transcription in [Help.md](Help.md#glossary--owner-provided-transcription) covers notation conventions and short forms across Ultimate Weapons, Bots/Guardians, Workshop/stats, Cards, Modules, Perks, Enemies/Battle Conditions, Resources, Runs/build styles, site terms, common misnamings and condensed lab-name words.

**Provenance:** USER-PROVIDED / EXTERNAL-UNVERIFIED. The live URL was not independently retrieved in this update. The text is not a direct page capture or independent gameplay verification. Save-dependent costs, rankings and run outcomes must be queried from the player's live save and current game version.


## The Dome — Ultimate Weapons Help update

The repository owner supplied an updated transcription attributed to [MyTower Help — Ultimate Weapons](https://mytower.app/help/ultimate-weapons). The updated ten-weapon unlock sequence is 5, 50, 150, 300, 800, 1,250, 1,750, 2,400, 3,000 and 3,650 stones; Plus unlock prices are 500, 625, 750, 975, 1,250, 1,650, 2,200, 2,900, 3,800 and 4,800 stones. Plus unlocks are stated to become available after owning nine weapons.

The newly supplied tenth-weapon details are indexed in [Help.md](Help.md#the-dome-and-300-ultimate-weapons-update--owner-provided-help-transcription):
- The Dome's always-on Block %, cooldown-driven accumulating Amplification, and the formula for remaining hit damage.
- Base Block %, Amplification and Cooldown progression; Core substat modifiers; 85% Block % cap; and the The Dome Cooldown perk.
- Hit-resolution order, health-cost reset conditions and exceptions, Saboteur interaction, Vampire-drain exception, wave-skip activations, switch behavior and Damage Blocked statistic.
- The Dome+ / Preservation retention of up to eleven activations.

**Provenance:** USER-PROVIDED / EXTERNAL-UNVERIFIED. The live Help URL was not independently retrieved in this update. These are source-attributed Help statements, not direct page capture or independent gameplay verification. Do not promote them to verified game behavior or use SDK/Tower Hub values to fill gaps.



## Perks — Help reference update

The repository owner supplied the article text attributed to [MyTower Help — Perks](https://mytower.app/help/perks). The detailed source-attributed summary is recorded in [Help.md](Help.md#perks--owner-provided-help-transcription--2026-12-08).

Coverage includes:
- Pick schedule and wave-step rules, including Waves Required, Perk Wave Requirement, Standard Perks Bonus, Wave Skip and Intro Sprint interactions.
- Offer-generation probabilities and group fallback behavior; standard, Ultimate Weapon and trade-off groups; eligibility filters and copy limits.
- Perk labs, auto-pick ranking window, priority list, bans and First Perk Choice slots.
- Stacking/value examples, Defense % 98% offer cutoff, Increase Max Game Speed and Unlock Random Ultimate Weapon.
- Tournament exclusion and Perk Monte-Carlo / Simulator testing modes.

**Provenance:** USER-PROVIDED / EXTERNAL-UNVERIFIED. The live Help page was not independently retrieved in this update. Preserve the supplied numbers and mechanics as attributed documentation, not verified game behavior. No SDK/Tower Hub values were substituted and no canonical GKB claims were created or published.


## Enemies and Waves — Help reference update — 2026-12-08

- Owner-provided article: https://mytower.app/help/enemies-and-waves.
- Coverage: wave clock, tier/tournament scaling, enemy health/damage/speed/mass, attacks, enemy types, spawn table/caps, Boss/Protector/Elite/Fleet schedules, Wave Skip, Intro Sprint, Enemy Level Skip, Battle Conditions, knockback/stuns and Simulator workflow.
- Key figures preserved in Help.md include 26-second spawn interval, 8 rolls/second (208/wave), cooldowns, tier thresholds, spawn percentages, mass/speed rules and type multiples.
- Provenance: USER-PROVIDED / EXTERNAL-UNVERIFIED; no live page retrieval or game-version applicability is claimed.

## Tower Stats — full Help reference update — 2026-12-08

- Expanded the earlier condensed notes with the owner-provided article: https://mytower.app/help/tower-stats.
- Coverage: damage/attack-speed products, targeting, Rapid Fire, Multishot, crit formula, Range, Damage/Meter, Bounce Shot, shot-trigger sequence, Rend Armor, hit resolution, Orbs, Land Mines, Thorns, Knockback, Shockwave, Frame Rate, Health, Health Regen, damage-taken order, Defense %, Defense Absolute, reductions, Wall, Lifesteal, Recovery Packages, life-saving order, eHP/eRec.
- Protector Thorns and damage-reduction ordering statements remain source-specific against existing conflicts; no winner is selected.
- Provenance: USER-PROVIDED / EXTERNAL-UNVERIFIED; no live page retrieval or game-version applicability is claimed.
