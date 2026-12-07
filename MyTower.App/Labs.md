# MyTower.app — Labs and Masteries

**Original inspection date:** 2026-12-05  
**Latest structural and cross-source audit:** 2026-12-07  
**Coverage:** Partial MyTower page extraction: 18 complete direct page tables / 134 level rows, plus one partial table (Enemy Health Level Skip, 5/20 rows) and a separate 9-row Berserker Mastery value summary. This is not a complete lab catalogue. See [LabIndex.md](LabIndex.md) for the 230-name first-party discovery list and outstanding page-capture candidates.

## Current audit status — 2026-12-07

- Complete MyTower page tables: **18**, covering **134 level rows**.
- Partial MyTower page table: **Enemy Health Level Skip, 5/20 rows**.
- Additional summary view: **Berserker Mastery, 9 value rows**; not counted as a separate page table.
- Discovery candidates: **230** in LabIndex.md; the existing audit records **211 candidates without complete page tables**. This count is a page-capture backlog, not proof that the pages are inaccessible or absent.
- The “Directly surfaced pages” table above was an earlier discovery checkpoint. The five additional complete routes appended during later extraction are Death Wave Cells Bonus, Generator Effect Bans, Light Speed Shots, Swamp Stun, and Shatter Shards.
- All displayed cost, time, and gem totals remain dependent on the calculator's captured inputs. The tables are not official-game verification and do not establish universal formulas.
- A pinned SDK level-reference appendix now enumerates all 234 runtime SDK records (6,043 positive level rows). It is a separate external reference and does not increase MyTower direct-page coverage.
- SDK/Tower Hub comparisons later in this file remain supporting catalogue evidence only; they do not increase the count of MyTower-observed page tables.

## Lab page structure

Individual lab pages use `/labs/{lab-name}`. The indexed pages expose:
- Current level, target level, max level, and Mastery level where applicable
- Speedup selector
- Lab speed, relic bonus %, lab discount, and Gold Boxes inputs
- Total speed and Gold Box bonus summary
- Table / Graph and expandable columns
- Level, Value, Coins, Total Coins, Remaining Coins
- Coins/hr and Next Level Coins/hr where shown
- Time, Total Time, Remaining Time
- Gems, Total Gems, Remaining Gems

The displayed cost/time/gem totals depend on the current page inputs. A static scrape is a snapshot, not a canonical value for every account.

## Directly surfaced pages

| Route | Type | Max level shown |
|---|---|---:|
| /labs/Ban%20Perks | Lab | 8 |
| /labs/Perk%20Option%20Quantity | Lab | 2 |
| /labs/Auto%20Pick%20Perks | Lab | 1 |
| /labs/Flame%20Bot%20-%20Burn%20Stack | Bot lab | 5 |
| /labs/Thunder%20Bot%20-%20Linger%20Time | Bot lab | 20 |
| /labs/Spotlight%20Coin%20Bonus | UW lab | 20 |
| /labs/Energy%20Shield%20Extra%20Hit | Lab | 2 |
| /labs/More%20Round%20Stats | Lab | 1 |
| /labs/Berserker%20Mastery | Mastery | 9 |
| /labs/Energy%20Net%20Mastery | Mastery | 9 |
| /labs/Free%20Upgrades%20Mastery | Mastery | 9 |
| /labs/Enemy%20Health%20Level%20Skip | Lab | Identified; partial initial inspection |
| /labs/Swamp%20Rend%20-%20Additional%20Enemies | Lab | Indexed route identified |
| /labs/Demon%20Mode%20Mastery | Mastery | 9 |
| /labs/Range%20Mastery | Mastery | 9 |
| /labs/Death%20Wave%20Cells%20Bonus | Lab | 20 |
| /labs/Generator%20Effect%20Bans | Lab | 3 |
| /labs/Light%20Speed%20Shots | Lab | 1 |
| /labs/Swamp%20Stun | Lab | 1 |
| /labs/Shatter%20Shards | Lab | 5 |

## Selected numeric snapshots

### Ban Perks

The page shows 8 levels, with values 1–8. At the indexed default state, the level costs shown are 10M, 100M, 1B, 15B, 100B, 1T, 100T, and 1q coins. The displayed max total is 1.10q coins, 1 year 297 days 50 minutes 59 seconds, and 52,873 gems. These are default-input snapshot values.

Source: https://mytower.app/labs/Ban%20Perks

### Perk Option Quantity

Two levels are shown, values 1 and 2. The indexed default state lists 200M and 2B coins, cumulative 2.20B, and 2,072 total gems.

Source: https://mytower.app/labs/Perk%20Option%20Quantity

### Auto Pick Perks

One level is shown, value 1. The indexed default state lists 100M coins and 718 gems.

Source: https://mytower.app/labs/Auto%20Pick%20Perks

### Flame Bot — Burn Stack

Five levels are shown, values 3, 4, 5, 6, 7. The indexed default state lists 43T, 64.50T, 96.75T, 145.13T, and 217.69T coins; total 567.07T and 29,443 gems.

Source: https://mytower.app/labs/Flame%20Bot%20-%20Burn%20Stack

### Thunder Bot — Linger Time

The page is a 20-level lab. The visible first four values are 3.5, 4.0, 4.5, and 5.0; visible costs are 100B, 150B, 225B, and 337.50B. The page reports 664.84T total coins and 84,558 gems to max in its indexed default state.

Source: https://mytower.app/labs/Thunder%20Bot%20-%20Linger%20Time

### Mastery examples

- Berserker Mastery: max level 9; values 60, 90, 120, 150, 180, 210, 240, 270, 300.
- Energy Net Mastery: max level 9; values 4, 6, 8, 10, 12, 14, 16, 18, 20.
- Free Upgrades Mastery: max level 9; values 2 through 10.
- Demon Mode Mastery: max level 9; values 2.00, 2.50, 3.00, 3.50, 4.00, 4.50, 5.00, 5.50, 6.00.
- Range Mastery: max level 9; values 1.40, 1.60, 1.80, 2.00, 2.20, 2.40, 2.60, 2.80, 3.00.

The indexed pages for these Masteries show the same visible coin/time/gem cost progression for levels 1–9 in the default snapshot: 1.10q, 1.30q, 2.00q, 3.40q, 5.60q, 7.70q, 9.10q, 9.80q, and 10.00q coins. Total shown: 50.00q coins, 1 year 197 days 12 hours, and 53,110 gems. This is the displayed snapshot, not a general Mastery cost formula.

Sources:
- https://mytower.app/labs/Berserker%20Mastery
- https://mytower.app/labs/Energy%20Net%20Mastery
- https://mytower.app/labs/Free%20Upgrades%20Mastery
- https://mytower.app/labs/Demon%20Mode%20Mastery
- https://mytower.app/labs/Range%20Mastery

## Interpretation and limits

- Lab Speed, relic bonus, lab discount, Gold Boxes, and speedup are independent page inputs and can change displayed duration/cost outputs.
- Do not compare gem totals across different snapshots unless their speedup and other inputs match.
- Do not infer a formula from a handful of level rows.
- MyTower's own Lab EHP path provides the candidate inventory in LabIndex.md. The 18 direct page tables here are a partial capture; every remaining candidate route still needs individual page inspection.
- Mastery pages are not interchangeable: the level values/effects are card-specific even when their cost tables look alike.

## Ultimate Weapon labs referenced in the Help article

Source: https://mytower.app/help/ultimate-weapons (inspected 2026-12-05).

The Help article names the following lab effects. This is an interaction index, not a complete lab catalogue or complete level-by-level extraction.

| Lab / research name | Help-described effect |
|---|---|
| Light Speed Shots | Groups hits on the same enemy within one frame for Chain Lightning chance rolls; at most one cast per enemy per frame, while the cast carries grouped hit damage |
| Chain Lightning Shock / Shock Chance / Shock Multiplier | Chain Lightning bolts can apply Shock, increasing damage the affected enemy takes |
| Chain Thunder | Reduces damage dealt by an enemy that survives Chain Lightning; Help gives formula 5/3 × (Chain Lightning and Smite damage taken ÷ max health) and a lab-level cap |
| Lightning Amplifier - Scatter | Each Chain Lightning bolt after the first hits Scatter enemies harder |
| Missile Despawn Time | Adds 1 second per level to the 30-second missile search/despawn lifetime |
| Missiles Explosion | Adds a small-area explosion around Smart Missile impact |
| Missile Amplifier | Tracks hits per enemy and increases subsequent Smart Missile damage; Help describes ×1, ×s, ×2s, ×3s progression |
| Missile Barrage Quantity | Adds five missiles per level to the Missile Barrage volley |
| Recharge Missile Barrage | Restores the one Missile Barrage charge after a wave interval |
| Spotlight Missiles | Launches a missile periodically at a random enemy in Spotlight, using Smart Missile Damage and Amplifier |
| Death Wave Damage Amplifier | Sets the first tag's amplifier and adds that amount for subsequent tags |
| Death Wave Armor Stripping | Each Death Wave tag strips armor layers according to lab level |
| Death Wave Health | Sets the cap for the Tower max-health multiplier gained from tagged kills |
| Death Wave Coin Bonus | Multiplies coins from tagged kills |
| Death Wave Cells Bonus | Multiplies cells from tagged elite kills |
| Chrono Field Range | Expands Chrono Field and also changes spawn-ring, Tower/Wall, Poison Swamp, and ILM placement; Help says it does not change Tower Range |
| Chrono Field Damage Reduction | Reduces damage dealt by enemies inside Chrono Field; Help gives 10% baseline and up to 25% with Chrono Field Reduction % |
| Inner Mine Blast Radius | Widens Inner Land Mine blast radius |
| Inner Mine Stun | Stuns enemies hit by an Inner Land Mine blast; Help gives 2.4 seconds and half duration for fleet leaders |
| Inner Mine Rotation Speed | Rotates the Inner Land Mine ring; Help gives about 14 degrees per second at the top |
| Golden Tower Bonus | Adds to Golden Tower Bonus before the perk and Vault ordering described in Help |
| Golden Tower Duration | Adds one second per level to Golden Tower duration |
| Swamp Radius | Increases Poison Swamp radius |
| Swamp Stun Chance / Swamp Stun Duration | Sets chance and duration for swamp stun |
| Black Hole Damage | Removes a percentage of caught enemy max health each second; armor blocks it |
| Black Hole Coin Bonus | Multiplies coins for enemies that have touched a Black Hole; does not raise cash |
| Disable Ranged Enemies in Black Hole | Prevents ranged enemies caught in Black Hole from shooting |
| Extra Black Hole | Adds another Black Hole |
| Spotlight Coin Bonus | Adds coins for kills of lit enemies |

### Reading limits

- The table preserves Help's names and descriptions; it does not claim every named lab route was individually opened.
- Some effects are described with interactions, prerequisites, or Plus requirements. Preserve those dependencies when extracting individual lab pages.
- Do not infer missing max levels, costs, research times, or values from the Help article. Those require the corresponding lab detail page and its selected inputs.
- The current Labs.md remains a partial page sample, not a full lab inventory.

### Additional Poison Swamp lab details from Help

The Help article names two additional research entries:
- **Swamp Rend - Basic Enemies:** poison hits harder against Basic enemies and is more effective when the enemy has Rend Armor stacks.
- **Swamp Rend - Additional Enemies:** extends the Swamp Rend effect by enemy type in this stated order: Ranged, Fast, Tank, Protector, Boss, Vampire, Scatter children (level 7), Scatter itself (level 8), then Saboteur, Commander, and Overcharge.

The same Help text says the level-8 description mentions “Scatter and Ray” but explicitly says Rays never receive Swamp Rend and refers to Known bugs. This apparent text/behavior exception is preserved as written, not reconciled.

For Swamp Stun, Help states 5% base chance plus 2.5% per level and 1 s base duration plus 0.3 s per level; Bosses can be stunned and fleet leaders take half duration. It also says the feature has its own in-run switch.

Source: [MyTower Help — Ultimate Weapons](https://mytower.app/help/ultimate-weapons), rechecked 2026-12-05. No individual lab routes, costs, max levels, or full value tables were inspected here.
## Berserker Mastery — expanded direct table snapshot

Route: https://mytower.app/labs/Berserker%20Mastery

The indexed page exposes a 9-level Mastery table with Value, Coins, cumulative/remaining Coins, Coins/hr, Time, cumulative/remaining Time, and Gems columns. The displayed value progression is:

| Mastery level | Value |
|---:|---:|
| 1 | 60 |
| 2 | 90 |
| 3 | 120 |
| 4 | 150 |
| 5 | 180 |
| 6 | 210 |
| 7 | 240 |
| 8 | 270 |
| 9 | 300 |

The indexed default snapshot shows the following per-level coin costs: 1.10q, 1.30q, 2.00q, 3.40q, 5.60q, 7.70q, 9.10q, 9.80q, and 10.00q. The page reports 50.00q coins, 1 year 197 days 12 hours, and 53,110 gems to max in that snapshot. These are displayed input-dependent values, not a universal cost formula.

The Lab Damage Path says Berserker Mastery is treated as always active for its peak end-of-run damage model when owned and when the card is equipped. That is a MyTower model assumption, not a claim of permanent activity in every actual run.

Sources:
- https://mytower.app/labs/Berserker%20Mastery
- https://mytower.app/paths/lab-damage


## Death Wave Cells Bonus — complete indexed level table snapshot

**Direct route:** https://mytower.app/labs/Death%20Wave%20Cells%20Bonus  
**Source snapshot:** indexed page rechecked 2026-12-05. The page shows a 20-level lab. The table below transcribes five numeric fields per level (level, multiplier, per-level coin cost, cumulative coin cost, per-level gem cost): 100 displayed data points. Values are MyTower page output, not a universal cost formula or official-game verification.

| Level | Value | Coins | Total coins | Gems |
|---:|---:|---:|---:|---:|
| 1 | 1.10 | 1.00B | 1.00B | 476 |
| 2 | 1.20 | 1.50B | 2.50B | 530 |
| 3 | 1.30 | 2.25B | 4.75B | 591 |
| 4 | 1.40 | 3.38B | 8.13B | 659 |
| 5 | 1.50 | 5.06B | 13.19B | 735 |
| 6 | 1.60 | 7.59B | 20.78B | 821 |
| 7 | 1.70 | 11.39B | 32.17B | 916 |
| 8 | 1.80 | 17.09B | 49.26B | 1,019 |
| 9 | 1.90 | 25.63B | 74.89B | 1,114 |
| 10 | 2.00 | 38.44B | 113.33B | 1,221 |
| 11 | 2.10 | 57.67B | 171.00B | 1,340 |
| 12 | 2.20 | 86.50B | 257.50B | 1,474 |
| 13 | 2.30 | 129.75B | 387.25B | 1,624 |
| 14 | 2.40 | 194.62B | 581.87B | 1,792 |
| 15 | 2.50 | 291.93B | 873.80B | 1,980 |
| 16 | 2.60 | 437.89B | 1.31T | 2,191 |
| 17 | 2.70 | 656.84B | 1.97T | 2,427 |
| 18 | 2.80 | 985.26B | 2.95T | 2,691 |
| 19 | 2.90 | 1.48T | 4.43T | 2,987 |
| 20 | 3.00 | 2.22T | 6.65T | 3,319 |

### Displayed max summary and input context

- Maximum value: 3.00 at level 20.
- Remaining to max in the captured default state: 6.65T coins, 233 days 12 hours 4 minutes 33 seconds, and 29,907 gems.
- The page exposed controls for speedup, lab speed, relic bonus %, lab discount, and Gold Boxes; the captured table is one displayed input state.
- The source page's total-time and gem figures must not be generalized to another account or settings state.
- This is the Cells Bonus lab's displayed progression. Do not conflate it with Death Wave Damage Amplifier, Armor Stripping, Health, or Coin Bonus labs.



## Spotlight Coin Bonus — complete indexed level table snapshot

**Direct route:** https://mytower.app/labs/Spotlight%20Coin%20Bonus  
**Source snapshot:** indexed page rechecked 2026-12-05. The page exposes 20 levels. The following table records five fields per level (level, value, per-level coin cost, cumulative coin cost, per-level gem cost): exactly 100 displayed numeric data points. Values are the page's displayed default-input snapshot, not an official-game verification or universal cost formula.

| Level | Value | Coins | Total coins | Gems |
|---:|---:|---:|---:|---:|
| 1 | 1.10 | 20.00M | 20.00M | 256 |
| 2 | 1.20 | 21.41M | 41.41M | 305 |
| 3 | 1.30 | 23.12M | 64.53M | 355 |
| 4 | 1.40 | 26.63M | 91.16M | 407 |
| 5 | 1.50 | 35.84M | 126.99M | 465 |
| 6 | 1.60 | 58.25M | 185.24M | 530 |
| 7 | 1.70 | 106.16M | 291.41M | 607 |
| 8 | 1.80 | 197.87M | 489.28M | 698 |
| 9 | 1.90 | 358.88M | 848.15M | 808 |
| 10 | 2.00 | 623.09M | 1.47B | 940 |
| 11 | 2.10 | 1.03B | 2.50B | 1,078 |
| 12 | 2.20 | 1.64B | 4.14B | 1,229 |
| 13 | 2.30 | 2.52B | 6.66B | 1,409 |
| 14 | 2.40 | 3.74B | 10.40B | 1,621 |
| 15 | 2.50 | 5.41B | 15.81B | 1,870 |
| 16 | 2.60 | 7.63B | 23.44B | 2,161 |
| 17 | 2.70 | 10.52B | 33.96B | 2,497 |
| 18 | 2.80 | 14.23B | 48.19B | 2,883 |
| 19 | 2.90 | 18.93B | 67.12B | 3,325 |
| 20 | 3.00 | 24.80B | 91.92B | 3,735 |

### Displayed max summary and input context

- Maximum value: 3.00 at level 20.
- Remaining to max in the captured default state: 91.92B coins, 214 days 1 hour 18 minutes 31 seconds, and 27,179 gems.
- The table exposes speedup, lab speed, relic bonus %, lab discount, and Gold Boxes inputs. These time/cost outputs are specific to the captured 1× total-speed and 1.000× Gold Box bonus state.
- Do not apply this table to Death Wave or another lab; it is specifically Spotlight Coin Bonus.
- The Help article separately describes Spotlight Coin Bonus as adding ×1 plus 0.1 per lab level, up to ×3, for kills on lit enemies. That mechanics description and this cost table are distinct evidence statements.

Source: https://mytower.app/labs/Spotlight%20Coin%20Bonus


## Additional Mastery lab tables — full 9-level indexed snapshots

This batch preserves three separate Mastery pages. Their cost/time columns share the same displayed default snapshot, but their Value columns are distinct. No value is copied between Masteries.

### Free Upgrades Mastery — complete indexed 9-level snapshot

**Route:** https://mytower.app/labs/Free%20Upgrades%20Mastery  
**Page state:** default indexed snapshot, total speed 1× and Gold Box bonus 1.000×. All nine rows are shown. Each row retains 13 displayed fields: level, value, per-level coins, cumulative coins, remaining coins, coins/hour, next-level coins/hour, per-level time, cumulative time, remaining time, per-level gems, cumulative gems, and remaining gems.

| Level | Value | Coins | Total Coins | Remaining Coins | Coins/hr | Next Level Coins/hr | Time | Total Time | Remaining Time | Gems | Total Gems | Remaining Gems |
|---:|---:|---:|---:|---:|---:|---:|---|---|---|---:|---:|---:|
| 1 | 2.00 | 1.10q | 1.10q | 48.90q | 2.20T | 2.60T | 20 days, 20h | 20 days, 20h | 1 year, 176 days, 16h | 2,534 | 2,534 | 50,576 |
| 2 | 3.00 | 1.30q | 2.40q | 47.60q | 1.73T | 2.67T | 31 days, 6h | 52 days, 2h | 1 year, 145 days, 10h | 3,643 | 6,177 | 46,933 |
| 3 | 4.00 | 2.00q | 4.40q | 45.60q | 2.00T | 3.40T | 41 days, 16h | 93 days, 18h | 1 year, 103 days, 18h | 4,416 | 10,593 | 42,517 |
| 4 | 5.00 | 3.40q | 7.80q | 42.20q | 2.72T | 4.48T | 52 days, 2h | 145 days, 20h | 1 year, 51 days, 16h | 5,188 | 15,781 | 37,329 |
| 5 | 6.00 | 5.60q | 13.40q | 36.60q | 3.73T | 5.13T | 62 days, 12h | 208 days, 8h | 354 days, 4h | 5,961 | 21,742 | 31,368 |
| 6 | 7.00 | 7.70q | 21.10q | 28.90q | 4.40T | 5.20T | 72 days, 22h | 281 days, 6h | 281 days, 6h | 6,733 | 28,475 | 24,635 |
| 7 | 8.00 | 9.10q | 30.20q | 19.80q | 4.55T | 4.90T | 83 days, 8h | 364 days, 14h | 197 days, 22h | 7,506 | 35,981 | 17,129 |
| 8 | 9.00 | 9.80q | 40.00q | 10.00q | 4.36T | 4.44T | 93 days, 18h | 1 year, 93 days, 8h | 104 days, 4h | 8,237 | 44,218 | 8,892 |
| 9 | 10.00 | 10.00q | 50.00q | 0 | 4.00T | — | 104 days, 4h | 1 year, 197 days, 12h | 0s | 8,892 | 53,110 | 0 |

Source: https://mytower.app/labs/Free%20Upgrades%20Mastery. This is the page's configurable cost/time snapshot, not a universal formula or official-game verification.

### Energy Net Mastery — complete indexed 9-level snapshot

**Route:** https://mytower.app/labs/Energy%20Net%20Mastery  
**Page state:** default indexed snapshot, total speed 1× and Gold Box bonus 1.000×. All nine rows are shown. Each row retains 13 displayed fields: level, value, per-level coins, cumulative coins, remaining coins, coins/hour, next-level coins/hour, per-level time, cumulative time, remaining time, per-level gems, cumulative gems, and remaining gems.

| Level | Value | Coins | Total Coins | Remaining Coins | Coins/hr | Next Level Coins/hr | Time | Total Time | Remaining Time | Gems | Total Gems | Remaining Gems |
|---:|---:|---:|---:|---:|---:|---:|---|---|---|---:|---:|---:|
| 1 | 4.00 | 1.10q | 1.10q | 48.90q | 2.20T | 2.60T | 20 days, 20h | 20 days, 20h | 1 year, 176 days, 16h | 2,534 | 2,534 | 50,576 |
| 2 | 6.00 | 1.30q | 2.40q | 47.60q | 1.73T | 2.67T | 31 days, 6h | 52 days, 2h | 1 year, 145 days, 10h | 3,643 | 6,177 | 46,933 |
| 3 | 8.00 | 2.00q | 4.40q | 45.60q | 2.00T | 3.40T | 41 days, 16h | 93 days, 18h | 1 year, 103 days, 18h | 4,416 | 10,593 | 42,517 |
| 4 | 10.00 | 3.40q | 7.80q | 42.20q | 2.72T | 4.48T | 52 days, 2h | 145 days, 20h | 1 year, 51 days, 16h | 5,188 | 15,781 | 37,329 |
| 5 | 12.00 | 5.60q | 13.40q | 36.60q | 3.73T | 5.13T | 62 days, 12h | 208 days, 8h | 354 days, 4h | 5,961 | 21,742 | 31,368 |
| 6 | 14.00 | 7.70q | 21.10q | 28.90q | 4.40T | 5.20T | 72 days, 22h | 281 days, 6h | 281 days, 6h | 6,733 | 28,475 | 24,635 |
| 7 | 16.00 | 9.10q | 30.20q | 19.80q | 4.55T | 4.90T | 83 days, 8h | 364 days, 14h | 197 days, 22h | 7,506 | 35,981 | 17,129 |
| 8 | 18.00 | 9.80q | 40.00q | 10.00q | 4.36T | 4.44T | 93 days, 18h | 1 year, 93 days, 8h | 104 days, 4h | 8,237 | 44,218 | 8,892 |
| 9 | 20.00 | 10.00q | 50.00q | 0 | 4.00T | — | 104 days, 4h | 1 year, 197 days, 12h | 0s | 8,892 | 53,110 | 0 |

Source: https://mytower.app/labs/Energy%20Net%20Mastery. This is the page's configurable cost/time snapshot, not a universal formula or official-game verification.

### Berserker Mastery — complete indexed 9-level snapshot

**Route:** https://mytower.app/labs/Berserker%20Mastery  
**Page state:** default indexed snapshot, total speed 1× and Gold Box bonus 1.000×. All nine rows are shown. Each row retains 13 displayed fields: level, value, per-level coins, cumulative coins, remaining coins, coins/hour, next-level coins/hour, per-level time, cumulative time, remaining time, per-level gems, cumulative gems, and remaining gems.

| Level | Value | Coins | Total Coins | Remaining Coins | Coins/hr | Next Level Coins/hr | Time | Total Time | Remaining Time | Gems | Total Gems | Remaining Gems |
|---:|---:|---:|---:|---:|---:|---:|---|---|---|---:|---:|---:|
| 1 | 60.00 | 1.10q | 1.10q | 48.90q | 2.20T | 2.60T | 20 days, 20h | 20 days, 20h | 1 year, 176 days, 16h | 2,534 | 2,534 | 50,576 |
| 2 | 90.00 | 1.30q | 2.40q | 47.60q | 1.73T | 2.67T | 31 days, 6h | 52 days, 2h | 1 year, 145 days, 10h | 3,643 | 6,177 | 46,933 |
| 3 | 120.00 | 2.00q | 4.40q | 45.60q | 2.00T | 3.40T | 41 days, 16h | 93 days, 18h | 1 year, 103 days, 18h | 4,416 | 10,593 | 42,517 |
| 4 | 150.00 | 3.40q | 7.80q | 42.20q | 2.72T | 4.48T | 52 days, 2h | 145 days, 20h | 1 year, 51 days, 16h | 5,188 | 15,781 | 37,329 |
| 5 | 180.00 | 5.60q | 13.40q | 36.60q | 3.73T | 5.13T | 62 days, 12h | 208 days, 8h | 354 days, 4h | 5,961 | 21,742 | 31,368 |
| 6 | 210.00 | 7.70q | 21.10q | 28.90q | 4.40T | 5.20T | 72 days, 22h | 281 days, 6h | 281 days, 6h | 6,733 | 28,475 | 24,635 |
| 7 | 240.00 | 9.10q | 30.20q | 19.80q | 4.55T | 4.90T | 83 days, 8h | 364 days, 14h | 197 days, 22h | 7,506 | 35,981 | 17,129 |
| 8 | 270.00 | 9.80q | 40.00q | 10.00q | 4.36T | 4.44T | 93 days, 18h | 1 year, 93 days, 8h | 104 days, 4h | 8,237 | 44,218 | 8,892 |
| 9 | 300.00 | 10.00q | 50.00q | 0 | 4.00T | — | 104 days, 4h | 1 year, 197 days, 12h | 0s | 8,892 | 53,110 | 0 |

Source: https://mytower.app/labs/Berserker%20Mastery. This is the page's configurable cost/time snapshot, not a universal formula or official-game verification.

**Extraction count:** 3 pages × 9 levels × 13 displayed fields = **351 numeric/table field entries**. Dashes are source-rendered missing next-level values, not zeros. Time and coin-per-hour columns depend on the indexed default input state; do not reuse them as invariant game mechanics.


## Further Mastery lab tables — two more complete snapshots


### Range Mastery — complete indexed 9-level snapshot

**Route:** https://mytower.app/labs/Range%20Mastery  
**Page state:** default indexed snapshot, total speed 1× and Gold Box bonus 1.000×. All nine displayed levels are retained. Each row has 13 fields, including next-level coins/hour.

| Level | Value | Coins | Total Coins | Remaining Coins | Coins/hr | Next Level Coins/hr | Time | Total Time | Remaining Time | Gems | Total Gems | Remaining Gems |
|---:|---:|---:|---:|---:|---:|---:|---|---|---|---:|---:|---:|
| 1 | 1.40 | 1.10q | 1.10q | 48.90q | 2.20T | 2.60T | 20 days, 20h | 20 days, 20h | 1 year, 176 days, 16h | 2,534 | 2,534 | 50,576 |
| 2 | 1.60 | 1.30q | 2.40q | 47.60q | 1.73T | 2.67T | 31 days, 6h | 52 days, 2h | 1 year, 145 days, 10h | 3,643 | 6,177 | 46,933 |
| 3 | 1.80 | 2.00q | 4.40q | 45.60q | 2.00T | 3.40T | 41 days, 16h | 93 days, 18h | 1 year, 103 days, 18h | 4,416 | 10,593 | 42,517 |
| 4 | 2.00 | 3.40q | 7.80q | 42.20q | 2.72T | 4.48T | 52 days, 2h | 145 days, 20h | 1 year, 51 days, 16h | 5,188 | 15,781 | 37,329 |
| 5 | 2.20 | 5.60q | 13.40q | 36.60q | 3.73T | 5.13T | 62 days, 12h | 208 days, 8h | 354 days, 4h | 5,961 | 21,742 | 31,368 |
| 6 | 2.40 | 7.70q | 21.10q | 28.90q | 4.40T | 5.20T | 72 days, 22h | 281 days, 6h | 281 days, 6h | 6,733 | 28,475 | 24,635 |
| 7 | 2.60 | 9.10q | 30.20q | 19.80q | 4.55T | 4.90T | 83 days, 8h | 364 days, 14h | 197 days, 22h | 7,506 | 35,981 | 17,129 |
| 8 | 2.80 | 9.80q | 40.00q | 10.00q | 4.36T | 4.44T | 93 days, 18h | 1 year, 93 days, 8h | 104 days, 4h | 8,237 | 44,218 | 8,892 |
| 9 | 3.00 | 10.00q | 50.00q | 0 | 4.00T | — | 104 days, 4h | 1 year, 197 days, 12h | 0s | 8,892 | 53,110 | 0 |

**Extraction count:** 117 displayed field entries. These cost/time/throughput values are configurable page snapshots, not universal formulas or official-game verification.

Source: https://mytower.app/labs/Range%20Mastery



### Demon Mode Mastery — complete indexed 9-level snapshot

**Route:** https://mytower.app/labs/Demon%20Mode%20Mastery  
**Page state:** default indexed snapshot, total speed 1× and Gold Box bonus 1.000×. All nine displayed levels are retained. Each row has 12 displayed fields; the page excerpt does not show a next-level coins/hour column.

| Level | Value | Coins | Total Coins | Remaining Coins | Coins/hr | Time | Total Time | Remaining Time | Gems | Total Gems | Remaining Gems |
|---:|---:|---:|---:|---:|---:|---|---|---|---:|---:|---:|
| 1 | 2.00 | 1.10q | 1.10q | 48.90q | 2.20T | 20 days, 20h | 20 days, 20h | 1 year, 176 days, 16h | 2,534 | 2,534 | 50,576 |
| 2 | 2.50 | 1.30q | 2.40q | 47.60q | 1.73T | 31 days, 6h | 52 days, 2h | 1 year, 145 days, 10h | 3,643 | 6,177 | 46,933 |
| 3 | 3.00 | 2.00q | 4.40q | 45.60q | 2.00T | 41 days, 16h | 93 days, 18h | 1 year, 103 days, 18h | 4,416 | 10,593 | 42,517 |
| 4 | 3.50 | 3.40q | 7.80q | 42.20q | 2.72T | 52 days, 2h | 145 days, 20h | 1 year, 51 days, 16h | 5,188 | 15,781 | 37,329 |
| 5 | 4.00 | 5.60q | 13.40q | 36.60q | 3.73T | 62 days, 12h | 208 days, 8h | 354 days, 4h | 5,961 | 21,742 | 31,368 |
| 6 | 4.50 | 7.70q | 21.10q | 28.90q | 4.40T | 72 days, 22h | 281 days, 6h | 281 days, 6h | 6,733 | 28,475 | 24,635 |
| 7 | 5.00 | 9.10q | 30.20q | 19.80q | 4.55T | 83 days, 8h | 364 days, 14h | 197 days, 22h | 7,506 | 35,981 | 17,129 |
| 8 | 5.50 | 9.80q | 40.00q | 10.00q | 4.36T | 93 days, 18h | 1 year, 93 days, 8h | 104 days, 4h | 8,237 | 44,218 | 8,892 |
| 9 | 6.00 | 10.00q | 50.00q | 0 | 4.00T | 104 days, 4h | 1 year, 197 days, 12h | 0s | 8,892 | 53,110 | 0 |

**Extraction count:** 108 displayed field entries. These cost/time/throughput values are configurable page snapshots, not universal formulas or official-game verification.

Source: https://mytower.app/labs/Demon%20Mode%20Mastery



## Additional complete lab tables — indexed default snapshots

The following pages were directly re-opened and their complete visible rows transcribed. Costs, time, and gem columns are the page's configurable default-state outputs (total speed 1×; Gold Box bonus 1.000×), not universal constants. A dash is retained as a source-rendered absent next-level value; it is not zero.

### Ban Perks — all 8 displayed levels

| Level | Value | Coins | Total Coins | Remaining Coins | Coins/hr | Next Level Coins/hr | Time | Total Time | Remaining Time | Gems | Total Gems | Remaining Gems |
|---:|---:|---:|---:|---:|---:|---:|---|---|---|---:|---:|---:|
| 1 | 1.00 | 10.00M | 10.00M | 1.10q | 180.02K | 1.80M | 2 days, 7h, 33m | 2 days, 7h, 33m | 1 year, 294 days, 17h, 17m, 59s | 347 | 347 | 52,526 |
| 2 | 2.00 | 100.00M | 110.00M | 1.10q | 900.09K | 9.00M | 4 days, 15h, 6m | 6 days, 22h, 39m | 1 year, 290 days, 2h, 11m, 59s | 670 | 1,017 | 51,856 |
| 3 | 3.00 | 1.00B | 1.11B | 1.10q | 4.50M | 67.50M | 9 days, 6h, 13m | 16 days, 4h, 52m | 1 year, 280 days, 19h, 58m, 59s | 1,251 | 2,268 | 50,605 |
| 4 | 4.00 | 15.00B | 16.11B | 1.10q | 30.00M | 200.01M | 20 days, 19h, 59m | 37 days, 51m | 1 year, 259 days, 23h, 59m, 59s | 2,534 | 4,802 | 48,071 |
| 5 | 5.00 | 100.00B | 116.11B | 1.10q | 100.00M | 1.00B | 41 days, 16h | 78 days, 16h, 51m | 1 year, 218 days, 7h, 59m, 59s | 4,416 | 9,218 | 43,655 |
| 6 | 6.00 | 1.00T | 1.12T | 1.10q | 500.00M | 50.00B | 83 days, 8h | 162 days, 51m | 1 year, 134 days, 23h, 59m, 59s | 7,506 | 16,724 | 36,149 |
| 7 | 7.00 | 100.00T | 101.12T | 1.00q | 25.00B | 250.00B | 166 days, 15h, 59m, 59s | 328 days, 16h, 50m, 59s | 333 days, 8h | 12,828 | 29,552 | 23,321 |
| 8 | 8.00 | 1.00q | 1.10q | 0 | 125.00B | — | 333 days, 8h | 1 year, 297 days, 50m, 59s | 0s | 23,321 | 52,873 | 0 |

Source: https://mytower.app/labs/Ban%20Perks

### Perk Option Quantity — all 2 displayed levels

| Level | Value | Coins | Total Coins | Remaining Coins | Coins/hr | Next Level Coins/hr | Time | Total Time | Remaining Time | Gems | Total Gems | Remaining Gems |
|---:|---:|---:|---:|---:|---:|---:|---|---|---|---:|---:|---:|
| 1 | 1.00 | 200.00M | 200.00M | 2.00B | 1.67M | 16.75M | 4 days, 23h, 26m | 4 days, 23h, 26m | 10 days, 4h, 26m | 718 | 718 | 1,354 |
| 2 | 2.00 | 2.00B | 2.20B | 0 | 8.18M | — | 10 days, 4h, 26m | 15 days, 3h, 52m | 0s | 1,354 | 2,072 | 0 |

Source: https://mytower.app/labs/Perk%20Option%20Quantity

### Generator Effect Bans — all 3 displayed levels

| Level | Value | Coins | Total Coins | Remaining Coins | Coins/hr | Time | Total Time | Remaining Time | Gems | Total Gems | Remaining Gems |
|---:|---:|---:|---:|---:|---:|---|---|---|---:|---:|---:|
| 1 | 1.00 | 5.00T | 5.00T | 50.50q | 3.33B | 62 days, 12h | 62 days, 12h | 1 year, 1 day, 16h | 5,961 | 5,961 | 27,754 |
| 2 | 2.00 | 500.00T | 505.00T | 50.00q | 128.21B | 162 days, 12h | 225 days | 204 days, 4h | 12,565 | 18,526 | 15,189 |
| 3 | 3.00 | 50.00q | 50.51q | 0 | 10.20T | 204 days, 4h | 1 year, 64 days, 4h | 0s | 15,189 | 33,715 | 0 |

Source: https://mytower.app/labs/Generator%20Effect%20Bans

### More Round Stats — single displayed level

| Level | Value | Coins | Total Coins | Remaining Coins | Coins/hr | Next Level Coins/hr | Time | Total Time | Remaining Time | Gems | Total Gems | Remaining Gems |
|---:|---:|---:|---:|---:|---:|---:|---|---|---|---:|---:|---:|
| 1 | 1 | 250.00K | 250.00K | 0 | 20.86K | — | 11h, 59m | 11h, 59m | 0s | 82 | 82 | 0 |

Source: https://mytower.app/labs/More%20Round%20Stats

**Extraction count for this batch:** 8 × 13 + 2 × 13 + 3 × 12 + 1 × 13 = **179 displayed field entries** across 14 level rows. Existing short summaries earlier in this file are retained as historical notes; these tables provide the complete indexed row-level snapshots.


## Seven further complete lab tables — MyTower indexed snapshots

All seven tables below were re-opened from MyTower's indexed pages. Their page state shows total speed 1× and Gold Box bonus 1.000×. Columns and rows are transcribed as displayed; no missing levels are extrapolated. Cost/time/gem figures remain third-party calculator snapshots.

### Auto Pick Perks — complete 1-level table

| Level | Value | Coins | Total Coins | Remaining Coins | Coins/hr | Next Level Coins/hr | Time | Total Time | Remaining Time | Gems | Total Gems | Remaining Gems |
|---:|---:|---:|---:|---:|---:|---:|---|---|---|---:|---:|---:|
| 1 | 1.00 | 100.00M | 100.00M | 0 | 837.29K | — | 4 days, 23h, 26m | 4 days, 23h, 26m | 0s | 718 | 718 | 0 |

Source: https://mytower.app/labs/Auto%20Pick%20Perks

### Energy Shield Extra Hit — complete 2-level table

| Level | Value | Coins | Total Coins | Remaining Coins | Coins/hr | Time | Total Time | Remaining Time | Gems | Total Gems | Remaining Gems |
|---:|---:|---:|---:|---:|---:|---|---|---|---:|---:|---:|
| 1 | 1.00 | 40.00B | 40.00B | 850.00B | 144.01M | 11 days, 13h, 46m | 11 days, 13h, 46m | 32 days, 9h, 46m | 1,508 | 1,508 | 3,729 |
| 2 | 2.00 | 850.00B | 890.00B | 0 | 1.09B | 32 days, 9h, 46m | 43 days, 23h, 32m | 0s | 3,729 | 5,237 | 0 |

Source: https://mytower.app/labs/Energy%20Shield%20Extra%20Hit

### Flame Bot — Burn Stack — complete 5-level table

| Level | Value | Coins | Total Coins | Remaining Coins | Coins/hr | Time | Total Time | Remaining Time | Gems | Total Gems | Remaining Gems |
|---:|---:|---:|---:|---:|---:|---|---|---|---:|---:|---:|
| 1 | 3.00 | 43.00T | 43.00T | 524.07T | 39.27B | 45 days, 15h | 45 days, 15h | 261 days, 23h, 54m, 23s | 4,709 | 4,709 | 24,734 |
| 2 | 4.00 | 64.50T | 107.50T | 459.57T | 51.22B | 52 days, 11h, 15m | 98 days, 2h, 15m | 209 days, 12h, 39m, 23s | 5,217 | 9,926 | 19,517 |
| 3 | 5.00 | 96.75T | 204.25T | 362.82T | 66.81B | 60 days, 8h, 8m | 158 days, 10h, 23m, 14s | 149 days, 4h, 31m, 9s | 5,801 | 15,727 | 13,716 |
| 4 | 6.00 | 145.13T | 349.38T | 217.69T | 87.15B | 69 days, 9h, 21m, 28s | 227 days, 19h, 44m, 42s | 79 days, 19h, 9m, 41s | 6,472 | 22,199 | 7,244 |
| 5 | 7.00 | 217.69T | 567.07T | 0 | 113.67B | 79 days, 19h, 9m, 41s | 307 days, 14h, 54m, 23s | 0s | 7,244 | 29,443 | 0 |

Source: https://mytower.app/labs/Flame%20Bot%20-%20Burn%20Stack

### Light Speed Shots — complete 1-level table

| Level | Value | Coins | Total Coins | Remaining Coins | Coins/hr | Time | Total Time | Remaining Time | Gems | Total Gems | Remaining Gems |
|---:|---:|---:|---:|---:|---:|---|---|---|---:|---:|---:|
| 1 | 1.00 | 3.00M | 3.00M | 0 | 150.13K | 19h, 59m | 19h, 59m | 0s | 136 | 136 | 0 |

Source: https://mytower.app/labs/Light%20Speed%20Shots

### Swamp Stun — complete 1-level table

| Level | Value | Coins | Total Coins | Remaining Coins | Coins/hr | Time | Total Time | Remaining Time | Gems | Total Gems | Remaining Gems |
|---:|---:|---:|---:|---:|---:|---|---|---|---:|---:|---:|
| 1 | 1.00 | 700.00K | 700.00K | 0 | 35.03K | 19h, 59m | 19h, 59m | 0s | 136 | 136 | 0 |

Source: https://mytower.app/labs/Swamp%20Stun

### Shatter Shards — complete 5-level table

| Level | Value | Coins | Total Coins | Remaining Coins | Coins/hr | Next Level Coins/hr | Time | Total Time | Remaining Time | Gems | Total Gems | Remaining Gems |
|---:|---:|---:|---:|---:|---:|---:|---|---|---|---:|---:|---:|
| 1 | 0.20 | 10.00T | 10.00T | 2.05q | 2.92B | 25.42B | 142 days, 14h, 13m, 19s | 142 days, 14h, 13m, 19s | 3 years, 235 days, 6h, 16m, 4s | 11,312 | 11,312 | 82,813 |
| 2 | 0.40 | 87.00T | 97.00T | 1.97q | 18.96B | 49.95B | 191 days, 4h, 53m, 19s | 333 days, 19h, 6m, 38s | 3 years, 44 days, 1h, 22m, 45s | 14,373 | 25,685 | 68,440 |
| 3 | 0.60 | 229.20T | 326.20T | 1.74q | 37.24B | 88.93B | 256 days, 10h, 58m, 35s | 1 year, 225 days, 6h, 5m, 13s | 2 years, 152 days, 14h, 24m, 10s | 18,481 | 44,166 | 49,959 |
| 4 | 0.80 | 547.36T | 873.56T | 1.19q | 63.47B | 137.98B | 359 days, 8h, 9m, 7s | 2 years, 219 days, 14h, 14m, 20s | 1 year, 158 days, 6h, 15m, 3s | 24,959 | 69,125 | 25,000 |
| 5 | 1.00 | 1.19q | 2.06q | 0 | 94.76B | — | 1 year, 158 days, 6h, 15m, 3s | 4 years, 12 days, 20h, 29m, 23s | 0s | 25,000 | 94,125 | 0 |

Source: https://mytower.app/labs/Shatter%20Shards

### Thunder Bot — Linger Time — complete 20-level table

| Level | Value | Coins | Total Coins | Remaining Coins | Coins/hr | Time | Total Time | Remaining Time | Gems | Total Gems | Remaining Gems |
|---:|---:|---:|---:|---:|---:|---|---|---|---:|---:|---:|
| 1 | 3.50 | 100.00B | 100.00B | 664.74T | 500.00M | 8 days, 8h | 8 days, 8h | 2 years, 115 days, 8h, 42m, 25s | 1,148 | 1,148 | 83,410 |
| 2 | 4.00 | 150.00B | 250.00B | 664.59T | 652.17M | 9 days, 14h | 17 days, 22h | 2 years, 105 days, 18h, 42m, 25s | 1,287 | 2,435 | 82,123 |
| 3 | 4.50 | 225.00B | 475.00B | 664.36T | 850.66M | 11 days, 29m, 59s | 28 days, 22h, 29m, 59s | 2 years, 94 days, 18h, 12m, 26s | 1,446 | 3,881 | 80,677 |
| 4 | 5.00 | 337.50B | 812.50B | 664.03T | 1.11B | 12 days, 16h, 10m, 29s | 41 days, 14h, 40m, 28s | 2 years, 82 days, 2h, 1m, 57s | 1,630 | 5,511 | 79,047 |
| 5 | 5.50 | 506.25B | 1.32T | 663.52T | 1.45B | 14 days, 13h, 48m, 4s | 56 days, 4h, 28m, 32s | 2 years, 67 days, 12h, 13m, 53s | 1,840 | 7,351 | 77,207 |
| 6 | 6.00 | 759.38B | 2.08T | 662.76T | 1.89B | 16 days, 18h, 16m, 16s | 72 days, 22h, 44m, 48s | 2 years, 50 days, 17h, 57m, 37s | 2,083 | 9,434 | 75,124 |
| 7 | 6.50 | 1.14T | 3.22T | 661.62T | 2.46B | 19 days, 6h, 36m, 43s | 92 days, 5h, 21m, 31s | 2 years, 31 days, 11h, 20m, 54s | 2,361 | 11,795 | 72,763 |
| 8 | 7.00 | 1.71T | 4.93T | 659.91T | 3.21B | 22 days, 4h, 13s | 114 days, 9h, 21m, 44s | 2 years, 9 days, 7h, 20m, 41s | 2,682 | 14,477 | 70,081 |
| 9 | 7.50 | 2.56T | 7.49T | 657.35T | 4.18B | 25 days, 11h, 48m, 16s | 139 days, 21h, 10m | 1 year, 348 days, 19h, 32m, 25s | 3,051 | 17,528 | 67,030 |
| 10 | 8.00 | 3.84T | 11.33T | 653.51T | 5.46B | 29 days, 7h, 34m, 30s | 169 days, 4h, 44m, 30s | 1 year, 319 days, 11h, 57m, 55s | 3,475 | 21,003 | 63,555 |
| 11 | 8.50 | 5.77T | 17.10T | 647.74T | 7.13B | 33 days, 17h, 6m, 40s | 202 days, 21h, 51m, 10s | 1 year, 285 days, 18h, 51m, 15s | 3,826 | 24,829 | 59,729 |
| 12 | 9.00 | 8.65T | 25.75T | 639.09T | 9.30B | 38 days, 18h, 28m, 41s | 241 days, 16h, 19m, 51s | 1 year, 247 days, 22m, 34s | 4,201 | 29,030 | 55,528 |
| 13 | 9.50 | 12.97T | 38.72T | 626.12T | 12.12B | 44 days, 14h, 2m, 59s | 286 days, 6h, 22m, 50s | 1 year, 202 days, 10h, 19m, 35s | 4,632 | 33,662 | 50,896 |
| 14 | 10.00 | 19.46T | 58.18T | 606.66T | 15.81B | 51 days, 6h, 33m, 25s | 337 days, 12h, 56m, 15s | 1 year, 151 days, 3h, 46m, 10s | 5,128 | 38,790 | 45,768 |
| 15 | 10.50 | 29.19T | 87.37T | 577.47T | 20.63B | 58 days, 23h, 8m, 26s | 1 year, 31 days, 12h, 4m, 41s | 1 year, 92 days, 4h, 37m, 44s | 5,699 | 44,489 | 40,069 |
| 16 | 11.00 | 43.79T | 131.16T | 533.68T | 26.91B | 67 days, 19h, 24m, 42s | 1 year, 99 days, 7h, 29m, 23s | 1 year, 24 days, 9h, 13m, 2s | 6,355 | 50,844 | 33,714 |
| 17 | 11.50 | 65.68T | 196.84T | 468.00T | 35.09B | 77 days, 23h, 31m, 24s | 1 year, 177 days, 7h, 47s | 311 days, 9h, 41m, 38s | 7,109 | 57,953 | 26,605 |
| 18 | 12.00 | 98.53T | 295.37T | 369.47T | 45.78B | 89 days, 16h, 15m, 6s | 1 year, 266 days, 23h, 15m, 53s | 221 days, 17h, 26m, 32s | 7,977 | 65,930 | 18,628 |
| 19 | 12.50 | 147.79T | 443.16T | 221.68T | 59.71B | 103 days, 3h, 5m, 22s | 2 years, 5 days, 2h, 21m, 15s | 118 days, 14h, 21m, 10s | 8,827 | 74,757 | 9,801 |
| 20 | 13.00 | 221.68T | 664.84T | 0 | 77.88B | 118 days, 14h, 21m, 10s | 2 years, 123 days, 16h, 42m, 25s | 0s | 9,801 | 84,558 | 0 |

Source: https://mytower.app/labs/Thunder%20Bot%20-%20Linger%20Time

**Cross-reference:** See [Bots.md](Bots.md) for how this MyTower research track compares with Tower Hub's Tier Guide and TheTowerSDK 0.14.1 metadata. The final displayed value here is `13.00`; this table does not label that value with a time unit. Do not silently restate it as seconds solely from the numeric table.

**Batch extraction count:** 35 level rows and 426 displayed table fields across seven distinct lab pages. Thunder Bot Linger Time is 20 levels; the other six pages are fully captured at their displayed maxima.


## MyTower-only coverage status

The numeric page tables and Help-derived mechanics notes in this file are MyTower-sourced. The later cross-source audit section is explicitly a separate comparison layer using the pinned TheTowerSDK 0.14.1 catalogue and Tower Hub reference; those sources are not being represented as MyTower page observations.

**Direct MyTower page tables retained:** 18 complete lab/mastery tables, 134 level rows, plus one partial table (Enemy Health Level Skip: 5/20 rows). The separate 9-row Berserker Mastery value summary is a duplicate summary view, not an additional page table. This is a verified partial set, not the full MyTower lab catalogue.

**Discovery index:** see [LabIndex.md](LabIndex.md). Its names are transcribed from MyTower's own Lab EHP path page, which shows analyzed labs and other labs. That path is useful as a first-party discovery inventory, but it is not itself a complete page-by-page level-table export. Every candidate still needs its individual MyTower lab page opened and its rendered table captured.

MyTower's individual lab tables include input-dependent outputs (lab speed, relic bonus, lab discount, Gold Boxes and speedup settings). Preserve the displayed input state and do not treat coin/time/gem columns as universal constants. Missing or unindexed page data remains explicitly unfilled.


## Enemy Health Level Skip — partial MyTower index extract

**Route:** https://mytower.app/labs/Enemy%20Health%20Level%20Skip  
**Page state shown by MyTower:** `C 0 T 20 M 20` (20 levels). The search-index extract exposes the first five rows only; rows 6–20 are not available in the current readable extract and are intentionally not inferred.

| Level | Value | Coins | Total Coins | Remaining Coins | Coins/hr | Time | Total Time | Remaining Time | Gems | Total Gems | Remaining Gems |
|---:|---:|---:|---:|---:|---:|---|---|---|---:|---:|---:|
| 1 | 0.10 | 900.00M | 900.00M | 744.33B | 54.05M | 16h, 39m | 16h, 39m | 129 days, 14h, 35m | 114 | 114 | 17,460 |
| 2 | 0.20 | 1.01B | 1.91B | 743.32B | 40.37M | 1 day, 1h, 1m | 1 day, 17h, 40m | 128 days, 13h, 34m | 169 | 283 | 17,291 |
| 3 | 0.30 | 1.16B | 3.07B | 742.16B | 34.63M | 1 day, 9h, 30m | 3 days, 3h, 10m | 127 days, 4h, 4m | 219 | 502 | 17,072 |
| 4 | 0.40 | 1.43B | 4.50B | 740.73B | 33.79M | 1 day, 18h, 19m | 4 days, 21h, 29m | 125 days, 9h, 45m | 270 | 772 | 16,802 |
| 5 | 0.50 | 1.94B | 6.44B | 738.79B | 37.57M | 2 days, 3h, 38m | 7 days, 1h, 7m | 123 days, 6h, 7m | 324 | 1,096 | 16,478 |

**Status:** PARTIAL — 5/20 rows visible. This does not count as a complete lab table.


## Cross-source catalogue audit — MyTower, Tower Hub and TheTowerSDK 0.14.1 — 2026-12-07

This section compares *catalogue identities and source coverage*. It does not convert SDK/Tower Hub rows into MyTower page observations.

### Source counts are not interchangeable

Tower Hub exposes two different lab surfaces: its calculator states 217 labs (v29), while its Labs wiki index states 230 labs and 6,037 levels. They are recorded separately below; neither count is substituted for the other.

| Source | Source snapshot | Count | What the count means |
|---|---|---:|---|
| MyTower Lab EHP path / LabIndex.md | 2026-12-05 | 230 | Unique first-party discovery names (34 Analyzed + 196 Other before deduplication) |
| TheTowerSDK hand-owned `LAB_CATALOG` | 0.14.1, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a` | 230 | Named level-table definitions with level costs and durations |
| TheTowerSDK generated research index | Same pinned commit | 260 slots | Save/research index slots; not 260 complete level tables |
| Tower Hub Lab Calculator | v29, rechecked 2026-12-07 | 217 | Calculator surface; all levels for its listed scope |
| Tower Hub Labs wiki | retrieved 2026-12-07 | 230 labs / 6,037 levels | Separate wiki index; aggregate base-time and coin totals |
| MyTower individual tables captured here | 2026-12-05 | 18 complete + 1 partial | Direct page evidence: 134 complete table rows plus Enemy Health Level Skip 5/20 rows |

The SDK generated research index contains 260 indexed slots, including blank/unresolved identity rows; its slot count must not be described as 260 complete labs. The SDK's runtime level catalogue contains 234 records when the four separately defined Primary Module Bonus labs are included. A comment in `research.ts` still describes the hand catalogue as 231 of 253 labs, which does not match the current 230 + 4 source composition; treat that comment as stale or unresolved, not as a replacement count. Its source comment says the research identity index and hand catalogue are different layers: stable save index/identity versus level cost/time data.

### SDK level-catalogue category distribution

The pinned SDK runtime `LAB_CATALOG` contains 234 records: 230 literal records in `catalog.data.ts` plus four Primary Module Bonus records spread in from `primary-module-bonus.ts`. The category distribution below includes those four records:

| Bots | 10 |
| Card Mastery | 32 |
| Modules | 24 |
| Battle Condition (Enemy/Spawn Buffs) | 4 |
| Attack | 9 |
| Perks | 9 |
| Battle Condition (Enemy Ultimates) | 6 |
| Main | 23 |
| Ultimate Weapon | 39 |
| Enemies | 31 |
| Cards | 10 |
| Utility | 12 |
| Battle Condition (Durations/Reductions) | 4 |
| Battle Condition (Resistances) | 5 |
| Defense | 16 |

This is a catalogue taxonomy, not a count of MyTower detail pages or a claim that each category is exposed as a separate MyTower navigation section.

### Name-level comparison against MyTower's 230 discovery candidates

A case-insensitive comparison after normalizing punctuation, spaces, apostrophes and hyphens yields:
- 220 names in common.
- 10 MyTower discovery names without an exact normalized SDK catalogue-name match.
- 14 SDK catalogue names without an exact normalized MyTower discovery-name match.

The unmatched sets are not proof of missing labs. They contain likely naming/alias differences, such as singular/plural, legacy display names, Ultimate Weapon shorthand, and a few potentially different records. They must be reconciled by stable research index/slug or individual source page rather than fuzzy name replacement.

**MyTower-only unmatched discovery labels:**
- Overcharge Enemy Attack
- Presets
- Missile Despawn Time
- Missile Radius
- Berserker Mastery
- Basic's Ultimate
- Fast's Ultimate
- Boss's Ultimate
- Tank's Ultimate
- Protector's Ultimate

**SDK-only unmatched catalogue labels:**
- Basic
- Fast
- Boss
- Tank
- Protector
- Card Presets
- Missiles Despawn Time
- Missiles Radius
- Overcharge Enemy Damage
- Ray Enemy Defense
- Scatter Enemy Defense
- Vampire Enemy Defense
- Card Mastery
- Berzerker Mastery

The list above is a raw normalized-name diff. Several pairs are plausible aliases (for example, MyTower's "Berserker Mastery" vs SDK's "Berzerker Mastery", and MyTower's "Missile Despawn Time" vs SDK's "Missiles Despawn Time"). Do not count those as substantive catalogue gaps until the research index confirms identity. The four Primary Module Bonus labels also require exact recheck against the pinned catalog; a parser-level diff is not sufficient to infer absence.

### SDK data-model rules relevant to MyTower reconciliation

The pinned SDK lab catalogue explicitly defines:
- `slug`: stable research/save lookup identity; use it rather than display text for joins.
- `name`: player-facing display name.
- `category`: catalogue grouping.
- `base` and `value`: lab effect model; for linear labs the SDK describes value as `base + value × level`.
- `levels[]`: per-level absolute coin cost and duration.
- `cost`: absolute coins, not a pre-scaled B/T/q suffix. Formatting is a display concern.
- `duration`: may use both `HH:MM:SS` and `Xd Yh Zm` strings; parse both forms rather than assuming a single format.

The SDK source explicitly says this catalogue is hand-owned/front-end data and that there is no lab API to refresh it. It references the community Effective Paths sheet as a check for costs/times. This makes the pinned SDK catalogue useful as a third-party software dataset, but not independent official-game confirmation.

### Formula and data-quality cautions

1. MyTower page cost/time/gem columns depend on Lab Speed, relic bonus, lab discount, Gold Boxes and speedup state. SDK's neutral `LAB_CATALOG` cost/time rows should not be compared directly to modified MyTower output without matching those inputs.
2. MyTower page output includes gems and remaining-to-max summaries; SDK's hand-owned level catalogue stores base coin cost and duration, not necessarily the same display-derived gem and cumulative fields.
3. Tower Hub's 217-lab calculator count, SDK's 230 hand catalogue records, and MyTower's 230 discovery names have different inclusion rules. Equal counts do not establish identical coverage.
4. The four Primary Module Bonus labs in SDK are version-labelled game 29.1.0, with levels 1–30; their costs are extreme and their durations are expressed in days. They are a distinct Modules category and should not be mixed with Assist Module Bonus/Substats labs.
5. The 18 direct MyTower tables captured remain the only complete MyTower page tables documented here. The 211 outstanding discovery candidates remain outstanding until direct page tables are captured.

### Audit disposition

| Dimension | Result |
|---|---|
| SDK runtime level-table catalogue | **234/234 enumerated (230 literal + 4 Primary Module Bonus; 6,043 positive levels)** |
| SDK full level-reference appendix | **6,043/6,043 positive level rows** |
| MyTower↔SDK per-level coin comparison | **139 rows; 130 exact, 9 Spotlight Coin Bonus rounded-display differences** |
| SDK catalogue category distribution | **15 categories enumerated** |
| MyTower discovery names | **230/230 retained in LabIndex.md** |
| Normalized name intersection | **220/230 MyTower names** |
| Name differences requiring identity resolution | **10 MyTower-only; 14 SDK-only** |
| Tower Hub Lab Calculator | **217 reference count; separate scope** |
| Tower Hub Labs wiki | **230 labs / 6,037 levels; separate index scope** |
| MyTower complete page tables | **18** |
| MyTower partial page tables | **1 (Enemy Health Level Skip 5/20)** |
| MyTower remaining candidates | **211 without complete page tables** |

**Disposition:** the SDK/Tower Hub comparison improves the lab discovery map, but it does not close the MyTower page-capture backlog. Do not mark Labs or LabIndex complete.

## Cross-source reconciliation for every direct MyTower table — 2026-12-07

This comparison covers all 18 complete direct MyTower tables plus the one partial Enemy Health Level Skip table. SDK values below are summed from the pinned level arrays at neutral modifiers. Tower Hub totals are the displayed aggregate values from its all-labs wiki index; they are rounded display values. The Tower Hub Lab Calculator separately reports 217 labs (v29), while the wiki index reports 230 labs / 6,037 levels. Do not merge these two Tower Hub surfaces into one count.

| Lab | MyTower page rows | SDK max | SDK total coins | SDK base time | Tower Hub max | Tower Hub total coins | Tower Hub base time | Reconciliation |
|---|---:|---:|---:|---|---:|---:|---|---|
| Ban Perks | 8/8 | 8 | 1.10111611q | 662d 51m | 8 | 1.10q | 662d | rounding |
| Perk Option Quantity | 2/2 | 2 | 2.20B | 15d 3h 52m | 2 | 2.20B | 15d 3h | rounding |
| Auto Pick Perks | 1/1 | 1 | 100M | 4d 23h 26m | 1 | 100M | 4d 23h | rounding |
| Flame Bot - Burn Stack | 5/5 | 5 | 567.07T | 307d 14h 54m | 5 | 567.06T | 308d | small cost display difference; time rounds |
| Thunder Bot - Linger Time | 20/20 | 20 | 664.83813T | 853d 16h 42m | 20 | 664.85T | 854d | small total-cost difference; time rounds |
| Spotlight Coin Bonus | 20/20 | 20 | 91.921243243B | 214d 1h 18m | 20 | 92B | 214d | rounded cost/time |
| Energy Shield Extra Hit | 2/2 | 2 | 890B | 43d 23h 32m | 2 | 890B | 43d 23h | rounding |
| More Round Stats | 1/1 | 1 | 250K | 11h 59m | 1 | 250K | 12h | rounding |
| Berserker Mastery (SDK: Berzerker) | 9/9 | 9 | 50q | 562d 12h | 9 | 50q | 563d | display-name spelling variant; rounding |
| Energy Net Mastery | 9/9 | 9 | 50q | 562d 12h | 9 | 50q | 563d | rounding |
| Free Upgrades Mastery | 9/9 | 9 | 50q | 562d 12h | 9 | 50q | 563d | rounding |
| Demon Mode Mastery | 9/9 | 9 | 50q | 562d 12h | 9 | 50q | 563d | rounding |
| Range Mastery | 9/9 | 9 | 50q | 562d 12h | 9 | 50q | 563d | rounding |
| Death Wave Cells Bonus | 20/20 | 20 | 6.65379T | 230d 15h 22m | 20 | 6.65T | 234d | research-time discrepancy; retain both |
| Generator Effect Bans | 3/3 | 3 | 50.505q | 429d 4h | 3 | 50.5q | 392d | research-time discrepancy; retain both |
| Light Speed Shots | 1/1 | 1 | 3M | 19h 59m | 1 | 3M | 20h | rounding |
| Swamp Stun | 1/1 | 1 | 700K | 19h 59m | 1 | 700K | 20h | rounding |
| Shatter Shards | 5/5 | 5 | 2.06356q | 1472d 20h 29m | 5 | 2.06q | 1473d | rounded cost/time |
| Enemy Health Level Skip | 5/20 | 20 | 745.23B | 130d 7h 14m | 20 | 745.21B | 130d 7h | small coin-total difference; time rounds |

**Interpretation:** The 18 complete MyTower tables remain direct page captures. Their row counts and values are not replaced by this aggregate comparison. For most rows, SDK and Tower Hub total costs agree to the precision shown; the visible cost differences are generally display rounding. Two material base-time disagreements stand out: Death Wave Cells Bonus (SDK 230d 15h vs Tower Hub 234d) and Generator Effect Bans (SDK 429d 4h vs Tower Hub 392d). These are preserved as unresolved source differences, not silently reconciled. Tower Hub and SDK base times are not MyTower account-adjusted durations.

**Per-level coin cross-check:** All 139 cost rows present in the 18 complete MyTower tables plus the 5-row Enemy Health Level Skip extract were compared against the pinned SDK levels. **130 rows match exactly**; the other **9 rows are all Spotlight Coin Bonus**, where MyTower's displayed two-decimal-million values differ from the SDK's unrounded coin integers by only 1,351–4,595 coins. No other per-level coin mismatch was found. This checks coin-cost transcription only; it does not make SDK data official or validate every effect-value interpretation. Tower Hub's 230-lab wiki index is used here for aggregate totals, not as a claim that every one of its 6,037 individual rows was independently re-scraped.

## Enemy Health Level Skip — completed external reference, MyTower capture still partial

MyTower's direct page extract still contains only levels 1–5. The following completes the **external SDK reference** through level 20; it does not claim MyTower directly displayed levels 6–20. SDK base costs and durations are shown for all levels. The first five per-level costs align with the partial MyTower extract.

| Level | SDK base coins | SDK cumulative coins | SDK base duration | MyTower direct row |
|---:|---:|---:|---|---|
| 1 | 900M | 900M | 16:39:00 | Yes |
| 2 | 1.01B | 1.91B | 25:01:00 | Yes |
| 3 | 1.16B | 3.07B | 33:30:00 | Yes |
| 4 | 1.43B | 4.5B | 42:19:00 | Yes |
| 5 | 1.94B | 6.44B | 51:38:00 | Yes |
| 6 | 2.8B | 9.24B | 61:41:00 | No — SDK only |
| 7 | 4.15B | 13.39B | 72:40:00 | No — SDK only |
| 8 | 6.14B | 19.53B | 84:50:00 | No — SDK only |
| 9 | 8.94B | 28.47B | 98:25:00 | No — SDK only |
| 10 | 12.73B | 41.2B | 113:39:00 | No — SDK only |
| 11 | 17.71B | 58.91B | 130:49:00 | No — SDK only |
| 12 | 24.07B | 82.98B | 150:08:00 | No — SDK only |
| 13 | 32.03B | 115.01B | 171:53:00 | No — SDK only |
| 14 | 41.81B | 156.82B | 196:21:00 | No — SDK only |
| 15 | 53.64B | 210.46B | 223:46:00 | No — SDK only |
| 16 | 67.76B | 278.22B | 254:27:00 | No — SDK only |
| 17 | 84.42B | 362.64B | 288:40:00 | No — SDK only |
| 18 | 103.88B | 466.52B | 326:41:00 | No — SDK only |
| 19 | 126.42B | 592.94B | 368:48:00 | No — SDK only |
| 20 | 152.29B | 745.23B | 415:19:00 | No — SDK only |

SDK total to max: **745.23B coins** and **130d 7h 14m** base time. Tower Hub's wiki aggregate reports **745.21B** and **130d 7h**. The coin difference is consistent with the displayed rounding precision; the direct MyTower snapshot remains 5/20 rows.

## Updated catalogue scope and source accounting — 2026-12-07

| Source surface | Count | Meaning |
|---|---:|---|
| MyTower Lab EHP / LabIndex.md | 230 | Unique first-party discovery names; not 230 opened detail pages |
| TheTowerSDK literal `catalog.data.ts` | 230 records / 5,959 stored level entries | Stored entries include 36 level-0 Mastery baseline rows; excluding those, 5,923 positive levels |
| TheTowerSDK runtime catalogue | 234 records / 6,043 positive levels | Adds four separate Primary Module Bonus records (30 levels each) |
| Tower Hub Lab Calculator | 217 labs | Calculator surface, values labelled v29; advertises every level for those 217 |
| Tower Hub Labs wiki | 230 labs / 6,037 levels | Separate wiki index; aggregate base-time and coin totals before lab-speed/relic/discount modifiers |
| MyTower direct detail tables in this file | 18 complete + 1 partial | 134 complete rows plus 5/20 Enemy Health Level Skip rows |

The SDK runtime positive-level count exceeds the Tower Hub wiki count by 6, despite having four more runtime records; these are not proven to be the same identity set. The raw MyTower↔SDK name diff (220 common, 10 MyTower-only, 14 SDK-only) remains a naming/identity reconciliation task, not a count of missing mechanics. See the complete pinned SDK level data in [SDK-Lab-Catalog-0.14.1.md](SDK-Lab-Catalog-0.14.1.md).

**Sources:** [TheTowerSDK package and lab catalog at pinned commit](https://github.com/TmRxJD/TheTowerSDK/tree/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/labs), [Tower Hub all-labs wiki](https://www.tower-hub.com/wiki/lab), [Tower Hub lab calculator](https://www.tower-hub.com/tools/lab-calculator). Tower Hub is an unofficial community reference; its aggregate values are rounded. The SDK catalogue is hand-owned software data, not an official game API.

## LabIndex backlog crosswalk — 2026-12-07

The remaining 211 MyTower Lab EHP candidates are now mapped one-by-one to the pinned SDK identity/catalogue and Tower Hub wiki index. The mapping is stored in [LabBacklog-Crosswalk-2026-12-07.md](LabBacklog-Crosswalk-2026-12-07.md) and linked from [LabIndex.md](LabIndex.md).

- 34 candidates are in MyTower's Analyzed list; 177 are in Other.
- SDK provides per-level arrays for 205 candidates (including four Primary Module Bonus records from a separate SDK source file); four additional records have identity/cap data only; two need explicit label/subject review; no candidate is unmatched to SDK identity data.
- Tower Hub wiki crosswalk: 197 direct/normalized name matches, 12 wiki-only rows outside the 217-lab calculator scope, one Presets/Card Presets label variant, and one Overcharge Enemy Attack/Damage subject review.
- Recommended page-capture order: P1 34 Analyzed, P2 52 Module/Enemy/Battle Condition candidates, P3 125 remaining candidates.

This crosswalk does not increase the count of direct MyTower page captures. External SDK/Tower Hub rows remain separately sourced. The MyTower page-capture backlog is still open.


## Version-aware review of material lab-time discrepancies — 2026-12-07

This follow-up checks the two base-time differences already identified in the 2026-12-07 aggregate reconciliation. It adds later, explicitly versioned reference evidence; it does not rewrite the pinned `thetowersdk@0.14.1` catalogue or retroactively change the 2026-12-05 MyTower page snapshots.

### Death Wave Cells Bonus — 0.14.1 vs MyTower and later v29.2.0 reference

The 20-level MyTower indexed table above records the full value/coin/gem rows. Its displayed remaining-to-max time is 233 days 12 hours 4 minutes 33 seconds. The indexed first-level row is 3 days 5 hours 46 minutes 39 seconds (77:46:39).

The pinned SDK 0.14.1 appendix records a different base-time ladder: level 1 is 77:05:46, level 2 is 91:15:07, and its summed base time is 230d 15h 22m. A later generated TheTowerSDK wiki page explicitly labels its data as game v29.2.0 and gives level 1 as 77:46:40, level 2 as 87:06:40, and level 20 as 669:52:54. Its level-1 time agrees with the MyTower indexed row to one second; the pinned 0.14.1 level-1 time is 40m53s shorter. The later v29.2.0 wiki and MyTower page are therefore a close match for that first row, but this does not establish the entire 20-row MyTower time ladder from the page snippet alone.

| Source | Version / snapshot | Level 1 | Level 2 | Total / scope |
|---|---|---:|---:|---|
| MyTower direct indexed page | 2026-12-05 capture | 77:46:39 | Page table time column not retained in the five-field transcription | Remaining-to-max summary 233d 12h 4m 33s |
| TheTowerSDK pinned catalogue | 0.14.1, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a` | 77:05:46 | 91:15:07 | 230d 15h 22m base-time sum |
| Generated TheTowerSDK wiki | Game v29.2.0 | 77:46:40 | 87:06:40 | Later-version rows; not the pinned 0.14.1 package |
| Tower Hub Labs wiki | Retrieved 2026-12-07 | Aggregate only | Aggregate only | 234d displayed total |

**Disposition:** retain the 0.14.1 time values as the historical pinned package dataset and the later v29.2.0 / Tower Hub values as separate later-version evidence. The direct MyTower first row supports the later value, but the exact full MyTower time ladder remains untranscribed in this document. Coin costs are a separate comparison and are not affected by this time discrepancy.

### Generator Effect Bans — isolated level-2 time conflict

The pinned SDK 0.14.1 catalogue lists three base durations: level 1 = 1,500 hours (62d 12h), level 2 = 3,900 hours (162d 12h), and level 3 = 4,900 hours (204d 4h). Their sum is 429d 4h.

Tower Hub's Module Labs table lists level 1 = 62d 12h, level 2 = 125d, and level 3 = 204d 4h; the separate Tower Hub all-labs index reports 392d total. The endpoints (levels 1 and 3) agree, while level 2 differs by 37d 12h. This localizes the previously reported aggregate conflict to the level-2 duration rather than a general conversion or rounding difference.

| Level | SDK 0.14.1 base duration | Tower Hub Module Labs | Difference |
|---:|---:|---:|---:|
| 1 | 62d 12h | 62d 12h | 0 |
| 2 | 162d 12h | 125d | SDK +37d 12h |
| 3 | 204d 4h | 204d 4h | 0 |
| **Total** | **429d 4h** | **391d 16h** (index displays 392d) | **SDK +37d 12h** |

**Disposition:** preserve the 0.14.1 SDK level-2 duration and the Tower Hub value as a source conflict. No source in this review proves which duration is the in-game value. The MyTower direct table exists in the 18-table set, but its page transcription above does not retain the time column needed to resolve this per-level conflict.

### Source references and version boundaries

- Pinned package: [TheTowerSDK 0.14.1 source commit](https://github.com/TmRxJD/TheTowerSDK/tree/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/labs).
- Later generated SDK wiki: [Death Wave Cells Bonus, game v29.2.0](https://github-wiki-see.page/m/BeardedUnicorn/TheTowerSDK/wiki/Lab-Death-Wave-Cells-Bonus). This is not a replacement for the pinned 0.14.1 source.
- Tower Hub: [Labs wiki aggregate](https://www.tower-hub.com/wiki/lab) and [Module Labs detail](https://www.tower-hub.com/wiki/module/module-labs). Tower Hub is an unofficial community reference; the aggregate index rounds durations to whole days.
- MyTower: [Death Wave Cells Bonus direct page](https://mytower.app/labs/Death%20Wave%20Cells%20Bonus). Its indexed snapshot remains first-party page evidence, but only the fields transcribed in the table above are retained here.

**Audit effect:** this adds version/level localization for two known timing conflicts. It does not add a direct MyTower table, change the 18 complete + 1 partial count, reduce the 211-candidate backlog, or certify any SDK/Tower Hub value as official game truth.


## Tower Hub detail-page fallback — selected backlog sample tables — 2026-12-07

This section adds individual Tower Hub lab rows for selected candidates in the 211-row MyTower backlog. The set spans priority classes P1, P2 and P3 as recorded in the crosswalk. These are **Tower Hub external-reference snapshots**, not MyTower page captures. The opened pages identify their own last-verification dates (mostly 2026-07-29; Chain Lightning 2026-08-02). Tables below retain only the first 10 rows where Tower Hub exposes “Show all N rows”; they are deliberately marked partial when the cap exceeds 10. SDK comparisons use the pinned `thetowersdk@0.14.1` appendix at commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.

### Health — Tower Hub rows 1–10 of 100

Source: [Tower Hub Health](https://www.tower-hub.com/wiki/workshop/health), page last verified 2026-07-29; lab table lines 75–91 of the opened snapshot.

| Level | Time | Coins | Value |
|---:|---|---:|---:|
| 1 | 0d 0h 0m | 30 | 1.03 |
| 2 | 0d 0h 6m | 71 | 1.06 |
| 3 | 0d 0h 16m | 178 | 1.09 |
| 4 | 0d 0h 31m | 398 | 1.12 |
| 5 | 0d 0h 52m | 772 | 1.15 |
| 6 | 0d 1h 20m | 1,340 | 1.18 |
| 7 | 0d 1h 56m | 2,120 | 1.21 |
| 8 | 0d 2h 39m | 3,170 | 1.24 |
| 9 | 0d 3h 31m | 4,510 | 1.27 |
| 10 | 0d 4h 32m | 6,170 | 1.30 |

### Wall Health — Tower Hub rows 1–10 of 50

Source: [Tower Hub Wall Labs](https://www.tower-hub.com/wiki/lab/wall-labs), page last verified 2026-07-29. Tower Hub's localized cost formatting is normalized here (for example, “1,2B” → 1.20B); the numeric SDK values provide the cross-check.

| Level | Time | Coins | Value |
|---:|---|---:|---:|
| 1 | 0d 5h 33m | 1.00B | +2% |
| 2 | 0d 5h 37m | 1.20B | +4% |
| 3 | 0d 5h 46m | 1.40B | +6% |
| 4 | 0d 5h 59m | 1.60B | +8% |
| 5 | 0d 6h 19m | 1.81B | +10% |
| 6 | 0d 6h 45m | 2.02B | +12% |
| 7 | 0d 7h 19m | 2.24B | +14% |
| 8 | 0d 8h 1m | 2.46B | +16% |
| 9 | 0d 8h 51m | 2.70B | +18% |
| 10 | 0d 9h 50m | 2.94B | +20% |

### Wall Fortification — Tower Hub rows 1–10 of 60

Source: [Tower Hub Wall Labs](https://www.tower-hub.com/wiki/lab/wall-labs), page last verified 2026-07-29.

| Level | Time | Coins | Value |
|---:|---|---:|---:|
| 1 | 2d 7h 33m | 300.00B | 20% |
| 2 | 2d 10h 4m | 300.07B | 40% |
| 3 | 2d 12h 40m | 300.44B | 60% |
| 4 | 2d 15h 25m | 301.41B | 80% |
| 5 | 2d 18h 22m | 303.28B | 100% |
| 6 | 2d 21h 33m | 306.35B | 120% |
| 7 | 3d 1h 0m | 310.92B | 140% |
| 8 | 3d 4h 46m | 317.29B | 160% |
| 9 | 3d 8h 53m | 325.76B | 180% |
| 10 | 3d 13h 23m | 336.62B | 200% |

### Protector Health — Tower Hub rows 1–10 of 30

Source: [Tower Hub Protector Labs](https://www.tower-hub.com/wiki/enemy/protector-labs), page last verified 2026-07-29.

| Level | Time | Coins | Value |
|---:|---|---:|---:|
| 1 | 2d 7h 33m | 40.00B | -0.30% |
| 2 | 2d 15h 54m | 80.01B | -0.60% |
| 3 | 3d 0h 27m | 120.07B | -0.90% |
| 4 | 3d 9h 34m | 160.33B | -1.20% |
| 5 | 3d 19h 44m | 200.97B | -1.50% |
| 6 | 4d 7h 36m | 242.26B | -1.80% |
| 7 | 4d 21h 51m | 284.53B | -2.10% |
| 8 | 5d 15h 19m | 328.13B | -2.40% |
| 9 | 6d 12h 53m | 373.51B | -2.70% |
| 10 | 7d 15h 31m | 421.14B | -3.00% |

### Protector Damage Reduction — Tower Hub rows 1–10 of 20

Source: [Tower Hub Protector Labs](https://www.tower-hub.com/wiki/enemy/protector-labs), page last verified 2026-07-29.

| Level | Time | Coins | Value |
|---:|---|---:|---:|
| 1 | 2d 18h 39m | 80.00B | -0.30% |
| 2 | 3d 3h 1m | 150.00B | -0.60% |
| 3 | 3d 11h 34m | 220.07B | -0.90% |
| 4 | 3d 20h 40m | 290.33B | -1.20% |
| 5 | 4d 6h 51m | 360.97B | -1.50% |
| 6 | 4d 18h 43m | 432.26B | -1.80% |
| 7 | 5d 8h 58m | 504.53B | -2.10% |
| 8 | 6d 2h 26m | 578.13B | -2.40% |
| 9 | 7d 0h 0m | 653.51B | -2.70% |
| 10 | 8d 2h 38m | 731.14B | -3.00% |

### Chain Thunder — Tower Hub rows 1–10 of 30

Source: [Tower Hub Chain Lightning](https://www.tower-hub.com/wiki/uw/chain-lightning), page last verified 2026-08-02.

| Level | Time | Coins | Value |
|---:|---|---:|---:|
| 1 | 8d 7h 59m | 100.00B | 3% |
| 2 | 9d 8h 0m | 150.00B | 6% |
| 3 | 10d 10h 52m | 225.00B | 9% |
| 4 | 11d 16h 59m | 337.50B | 12% |
| 5 | 13d 2h 42m | 506.25B | 15% |
| 6 | 14d 16h 28m | 759.38B | 18% |
| 7 | 16d 10h 45m | 1.14T | 21% |
| 8 | 18d 10h 8m | 1.71T | 24% |
| 9 | 20d 15h 11m | 2.56T | 27% |
| 10 | 23d 2h 36m | 3.84T | 30% |

### Chrono Field Damage Reduction — Tower Hub complete one-level table

Source: [Tower Hub Chrono Field](https://www.tower-hub.com/wiki/uw/chrono-field), page last verified 2026-07-29.

| Level | Time | Coins | Value |
|---:|---|---:|---|
| 1 | 0d 16h 40m | 750,000 | Unlocked |

### Chrono Field Reduction % — Tower Hub rows 1–10 of 30

Source: [Tower Hub Chrono Field](https://www.tower-hub.com/wiki/uw/chrono-field), page last verified 2026-07-29.

| Level | Time | Coins | Value |
|---:|---|---:|---:|
| 1 | 0d 20h 0m | 250,000 | 10.50% |
| 2 | 0d 23h 21m | 285,000 | 11.00% |
| 3 | 1d 2h 53m | 496,983 | 11.50% |
| 4 | 1d 6h 55m | 1,451,215 | 12.00% |
| 5 | 1d 11h 49m | 4,230,235 | 12.50% |
| 6 | 1d 18h 6m | 10,504,107 | 13.00% |
| 7 | 2d 2h 17m | 22,584,546 | 13.50% |
| 8 | 2d 12h 59m | 43,469,902 | 14.00% |
| 9 | 3d 2h 50m | 76,884,092 | 14.50% |
| 10 | 3d 20h 32m | 127,311,123 | 15.00% |

### Chrono Field Range — Tower Hub rows 1–10 of 20

Source: [Tower Hub Chrono Field](https://www.tower-hub.com/wiki/uw/chrono-field), page last verified 2026-07-29.

| Level | Time | Coins | Value |
|---:|---|---:|---:|
| 1 | 0d 20h 0m | 250,000 | 3 |
| 2 | 1d 4h 21m | 560,000 | 6 |
| 3 | 1d 12h 53m | 1,101,067 | 9 |
| 4 | 1d 21h 55m | 2,804,299 | 12 |
| 5 | 2d 7h 49m | 7,753,460 | 15 |
| 6 | 2d 19h 6m | 19,541,418 | 18 |
| 7 | 3d 8h 17m | 43,583,965 | 21 |
| 8 | 3d 23h 59m | 87,406,201 | 24 |
| 9 | 4d 18h 50m | 160,909,043 | 27 |
| 10 | 5d 17h 32m | 276,620,352 | 30 |

### Death Wave Health — Tower Hub rows 1–10 of 30

Source: [Tower Hub Death Wave](https://www.tower-hub.com/wiki/uw/death-wave), page last verified 2026-07-29.

| Level | Time | Coins | Value |
|---:|---|---:|---:|
| 1 | 0d 19h 59m 59s | 250,000 | 525% |
| 2 | 1d 4h 21m 9s | 560,000 | 550% |
| 3 | 1d 12h 53m 11s | 1,100,000 | 575% |
| 4 | 1d 21h 54m 33s | 2,800,000 | 600% |
| 5 | 2d 7h 49m 19s | 7,750,000 | 625% |
| 6 | 2d 19h 6m 5s | 19,540,000 | 650% |
| 7 | 3d 8h 17m 16s | 43,580,000 | 675% |
| 8 | 3d 23h 58m 44s | 87,410,000 | 700% |
| 9 | 4d 18h 49m 30s | 160,910,000 | 725% |
| 10 | 5d 17h 31m 29s | 276,620,000 | 750% |

### Death Wave Coin Bonus — Tower Hub rows 1–10 of 20

Source: [Tower Hub Death Wave](https://www.tower-hub.com/wiki/uw/death-wave), page last verified 2026-07-29.

| Level | Time | Coins | Value |
|---:|---|---:|---:|
| 1 | 0d 20h 0m 0s | 250,000 | 1.55 |
| 2 | 1d 4h 21m 9s | 560,000 | 1.60 |
| 3 | 1d 12h 53m 11s | 1,100,000 | 1.65 |
| 4 | 1d 21h 54m 33s | 2,800,000 | 1.70 |
| 5 | 2d 7h 49m 19s | 7,750,000 | 1.75 |
| 6 | 2d 19h 6m 5s | 19,540,000 | 1.80 |
| 7 | 3d 8h 17m 16s | 43,580,000 | 1.85 |
| 8 | 3d 23h 58m 44s | 87,410,000 | 1.90 |
| 9 | 4d 18h 49m 30s | 160,910,000 | 1.95 |
| 10 | 5d 17h 31m 29s | 276,620,000 | 2.00 |

### Reconciliation and limits of this supplement

- The first 10 level values and coin costs in these tables agree with the corresponding pinned SDK level rows at the precision shown. Tower Hub's duration columns are commonly rounded to the nearest minute; the SDK preserves second-level base durations, so minute-only displays must not be treated as exact duration equality.
- The tables above add external reference rows for 11 backlog candidates. They do **not** increase MyTower direct coverage, because none of these rows was observed on a MyTower detail page in this pass.
- For Health, Wall Health, Wall Fortification, Protector Health, Protector Damage Reduction, Chain Thunder, Chrono Field Reduction %, Chrono Field Range, Death Wave Health and Death Wave Coin Bonus, only the first 10 of the stated maximum rows are transcribed. The remaining levels are already present in the complete pinned SDK appendix, but remain absent from the Tower Hub page extracts retained here.
- Chrono Field Damage Reduction is a one-level table and is fully represented in the Tower Hub snapshot.
- This is a selected P1 supplement, not a full re-scrape of every Tower Hub page or a replacement for the 211-row MyTower capture backlog. Do not relabel any table above as MyTower data.


## Additional Tower Hub P1 fallback tables — Defense, Echo and Recovery — 2026-12-07

This continuation adds four more P1 candidates. These remain Tower Hub external references. Search-index snapshots and opened HTML snapshots are kept distinct where their verification labels differ.

### Defense Absolute — Tower Hub rows 1–10 of 100

Source: [Tower Hub Defense Absolute](https://www.tower-hub.com/wiki/workshop/defense-absolute), opened HTML last verified 2026-07-29.

| Level | Time | Coins | Value |
|---:|---|---:|---:|
| 1 | 0d 0h 0m | 30 | 1.03 |
| 2 | 0d 0h 6m | 71 | 1.06 |
| 3 | 0d 0h 16m | 178 | 1.09 |
| 4 | 0d 0h 31m | 398 | 1.12 |
| 5 | 0d 0h 52m | 772 | 1.15 |
| 6 | 0d 1h 20m | 1,340 | 1.18 |
| 7 | 0d 1h 56m | 2,120 | 1.21 |
| 8 | 0d 2h 39m | 3,170 | 1.24 |
| 9 | 0d 3h 31m | 4,510 | 1.27 |
| 10 | 0d 4h 32m | 6,170 | 1.30 |

### Defense % — Tower Hub rows 1–10 of 50

Source: [Tower Hub Defense Percent](https://www.tower-hub.com/wiki/workshop/defense-percent). The current search-index extract labels the page last verified 2026-11-01; the opened HTML snapshot reports 2026-07-29. The first 10 rows below are identical in both retrieved representations.

| Level | Time | Coins | Value |
|---:|---|---:|---:|
| 1 | 0d 0h 59m | 5,000 | 0.20 |
| 2 | 0d 1h 51m | 7,500 | 0.40 |
| 3 | 0d 2h 51m | 24,000 | 0.60 |
| 4 | 0d 4h 13m | 90,500 | 0.80 |
| 5 | 0d 6h 13m | 267,000 | 1.00 |
| 6 | 0d 9h 6m | 637,500 | 1.20 |
| 7 | 0d 13h 11m | 1,310,000 | 1.40 |
| 8 | 0d 18h 47m | 2,420,000 | 1.60 |
| 9 | 1d 2h 14m | 4,110,000 | 1.80 |
| 10 | 1d 11h 54m | 6,580,000 | 2.00 |

Tower Hub describes this lab as additive to Workshop Defense % and gives a 50-level cap. Its 98% total Defense % cap is a separate mechanic boundary, not the lab's own cap.

### Dissonant Echo — Defense — Tower Hub rows 1–10 of 20

Source: [Tower Hub Echo Lab](https://www.tower-hub.com/wiki/lab/echo-lab). The current search-index extract labels the page last verified 2026-11-19; the opened HTML snapshot reports 2026-07-29. The visible level progression is consistent between the retrieved snapshots.

| Level | Time | Coins | Value |
|---:|---|---:|---:|
| 1 | 20d 20h | 1.00q | 1.0% |
| 2 | 41d 16h | 2.25q | 1.5% |
| 3 | 62d 12h | 5.06q | 2.0% |
| 4 | 83d 8h | 11.39q | 2.5% |
| 5 | 104d 4h | 25.63q | 3.0% |
| 6 | 125d 0h | 57.67q | 3.5% |
| 7 | 145d 20h | 129.75q | 4.0% |
| 8 | 166d 16h | 291.93q | 4.5% |
| 9 | 187d 12h | 656.84q | 5.0% |
| 10 | 208d 8h | 1.48Q | 5.5% |

Tower Hub says the four Dissonant Echo labs share this progression and use level-0 Lab Speed, no Labs Coin Discount and no cost-reducing relics for the displayed reference. The lab's level 1 value is 1.0% in this table; the page separately describes the unresearched starting echo as 0.5%.

### Recovery Package Max — Tower Hub rows 1–10 of 20

Source: [Tower Hub Recovery Packages](https://www.tower-hub.com/wiki/workshop/recovery-packages), search-index extract last verified 2026-11-01. The page body could not be reopened in this pass; the following is explicitly a search-indexed text capture, not a live page read.

| Level | Time | Coins | Value |
|---:|---|---:|---:|
| 1 | 2d 7h 33m | 20.00B | 1.00% |
| 2 | 2d 15h 54m | 25.00B | 2.00% |
| 3 | 3d 0h 27m | 30.07B | 3.00% |
| 4 | 3d 9h 34m | 35.33B | 4.00% |
| 5 | 3d 19h 45m | 40.97B | 5.00% |
| 6 | 4d 7h 36m | 47.26B | 6.00% |
| 7 | 4d 21h 52m | 54.53B | 7.00% |
| 8 | 5d 15h 20m | 63.13B | 8.00% |
| 9 | 6d 12h 53m | 73.51B | 9.00% |
| 10 | 7d 15h 32m | 86.14B | 10.00% |

### Reconciliation update

- The selected Tower Hub fallback set now covers **15 MyTower backlog candidates**: 11 P1, 2 P2 and 2 P3. Fourteen are multi-level tables with the first 10 rows transcribed; Chrono Field Damage Reduction is a complete one-level table.
- The first-10 coin costs and effect values for Defense Absolute, Defense %, Dissonant Echo - Defense and Recovery Package Max agree with the pinned SDK 0.14.1 rows at the precision shown. Duration values are Tower Hub display snapshots; do not force exact equality where the SDK retains seconds or the Tower Hub page rounds to minutes/hours.
- Recovery Package Max is based on a search-indexed extract because its page body could not be reopened; this provenance is weaker than the opened HTML tables above and must remain labelled accordingly.
- No MyTower page was newly captured. The MyTower direct-table count remains 18 complete + 1 partial, and 211 candidates remain without complete MyTower detail tables.


## MyTower individual-route search retry — 2026-12-07

A fresh site-restricted search pass retried 10 P1 names: Health Mastery, Standard Perks Bonus, Assist Module Bonus - Armor, Primary Module Bonus - Armor, Recovery Package Max, Dissonant Echo - Defense, Overcharge Enemy Health, Commander Enemy Health, Saboteur Enemy Health and Enemy Attack Level Skip. The only relevant MyTower result returned was the Lab EHP discovery/index page; it did not expose individual `/labs/{name}` detail tables for those candidates.

The Lab EHP search result includes save-derived current levels, unlock states and other account-specific context. Those personal values were intentionally not copied into this repository. The page's lab-name inventory is already represented by LabIndex.md; this retry adds no new MyTower numeric rows.

**Disposition:** no direct MyTower table count changes. The result is a search/index access limitation, not proof that the individual routes are absent. Continue using the pinned SDK and Tower Hub only as separately labelled external fallbacks for missing detail tables.


## Exact SDK identity-only candidates — 2026-12-07

The 211-row crosswalk's four SDK identity-only records have now been checked against the actual row-level disposition in [LabBacklog-Crosswalk-2026-12-07.md](LabBacklog-Crosswalk-2026-12-07.md):

| MyTower discovery label | SDK research identity | SDK research-index cap | Per-level cost/time array |
|---|---|---:|---|
| Overcharge Exponent Reducer | `overcharge_exponent_reducer` | 30 | Not present in `LAB_CATALOG` |
| Commander Radius | `commander_radius` | 30 | Not present in `LAB_CATALOG` |
| Saboteur Attack Speed | `saboteur_attack_speed` | 30 | Not present in `LAB_CATALOG` |
| Global Presets | `global_presets` | 1 | Not present in `LAB_CATALOG` |

These are not zero-cost or zero-duration labs. The research index supplies identity and a cap, but the hand-owned level catalogue has no corresponding per-level cost/time rows. Do not fabricate rows from neighbouring labs or from a matching cap.

The two remaining review cases are distinct:
- **Presets** (MyTower discovery label) vs **Card Presets** (SDK/Tower Hub calculator/wiki label): name/identity review; keep **Global Presets** as a separate record.
- **Overcharge Enemy Attack** (MyTower discovery label) vs **Overcharge Enemy Damage** (SDK/Tower Hub label): subject review; do not equate attack and damage without an authoritative identity/effect join.

Accounting remains: 205 of 211 candidates have SDK per-level arrays (including four Primary Module Bonus arrays from a separate SDK file); four are research-index identity-only; two remain name/subject review. This is the exact 211-candidate partition and not a MyTower direct-page completion count.

## Health Mastery — Tower Hub effect values — 2026-12-07

**Source:** [Tower Hub Health Card](https://www.tower-hub.com/wiki/card/cards-health), last verified 2026-11-01. This is a card mastery effect table, not a MyTower individual lab-page capture. Tower Hub states that Card Mastery requires 30 maxed cards and the Tier 16, Wave 100 Card Mastery milestone; the mastery applies only while the Health card is equipped.

| Mastery level | Value |
|---:|---:|
| 0 | x1.2 |
| 1 | x1.4 |
| 2 | x1.6 |
| 3 | x1.8 |
| 4 | x2.0 |
| 5 | x2.2 |
| 6 | x2.4 |
| 7 | x2.6 |
| 8 | x2.8 |
| 9 | x3.0 |

The pinned SDK 0.14.1 catalogue identifies `Health Mastery` (`health_mastery`) as a 9-level Card Mastery record. The SDK level catalogue's cost/time schedule is separate from this effect-value table; the shared Card Mastery schedule is already documented in [Cards.md](Cards.md). Do not treat this Tower Hub effect table as evidence that MyTower's individual `/labs/Health%20Mastery` route has been opened or captured.


## P1 — Vampire Enemy Attack — Tower Hub first-10-level fallback — 2026-12-07

**MyTower discovery candidate:** Vampire Enemy Attack (P1, candidate #31 in [LabBacklog-Crosswalk-2026-12-07.md](LabBacklog-Crosswalk-2026-12-07.md)).

**Tower Hub source:** [Enemies — Enemy Details: Vampire Enemy Attack](https://www.tower-hub.com/wiki/enemy/enemies), page last verified 2026-07-29. The page identifies this as a 30-level lab unlocked at Tier 19, Wave 60, and says it reduces Vampire attack by a percentage per level but does not affect the drain effect. The following are the first 10 of 30 displayed rows; the remaining 20 are not exposed in the retrieved page text.

| Level | Time | Cost (Q) | Value |
|---:|---:|---:|---:|
| 1 | 10d 19h 11m | 0.25 | -0.40% |
| 2 | 21d 14h 22m | 0.50 | -0.80% |
| 3 | 32d 9h 33m | 0.75 | -1.20% |
| 4 | 43d 4h 45m | 1.00 | -1.60% |
| 5 | 53d 23h 56m | 1.25 | -2.00% |
| 6 | 64d 19h 7m | 1.50 | -2.40% |
| 7 | 75d 14h 19m | 1.75 | -2.80% |
| 8 | 86d 9h 30m | 2.00 | -3.20% |
| 9 | 97d 4h 41m | 2.25 | -3.60% |
| 10 | 107d 23h 53m | 2.50 | -4.00% |

**Pinned SDK comparison:** thetowerSDK 0.14.1, commit 9a95672578fa064d71ddd54fad2ce5027a310b3a, record vampire_enemy_attack. The first 10 base durations and costs match Tower Hub at the displayed precision; SDK values are raw decimal fractions (-0.004 to -0.040), corresponding to Tower Hub's -0.40% to -4.00%. SDK absolute coin costs are preserved in [SDK-Lab-Catalog-0.14.1.md](SDK-Lab-Catalog-0.14.1.md).

**Limits:** This is an external Tower Hub/SDK cross-check, not a direct MyTower page capture or independent in-game verification. The 20 unexposed Tower Hub rows remain untranscribed.


## Direct MyTower route access retry — P1/P3 sample — 2026-12-07

Four exact individual routes were retried through the current page reader to test whether the priority backlog can advance from external references to direct MyTower captures:

| Priority | Route | Result |
|---|---|---|
| P1 | https://mytower.app/labs/Standard%20Perks%20Bonus | Not accessible through the page reader |
| P1 | https://mytower.app/labs/Assist%20Module%20Bonus%20-%20Armor | Not accessible through the page reader |
| P1 | https://mytower.app/labs/Basic%20Enemy%20Attack | Not accessible through the page reader |
| P3 | https://mytower.app/labs/Damage | Not accessible through the page reader |

These failures do not establish that the routes are absent. They do establish that this pass could not inspect their individual page tables. Do not substitute SDK or Tower Hub rows into MyTower columns. **P1–P3 direct-page capture is therefore still open; only cross-source reference reconciliation is complete.**
