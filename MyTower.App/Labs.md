# MyTower.app — Labs and Masteries

**Inspection date:** 2026-12-05  
**Coverage:** 25 selected lab tables (18 MyTower tables / 134 rows and 7 external cross-reference tables / 91 rows; 225 rows total), plus one 9-row Berserker Mastery value summary. The complete TheTowerSDK 0.14.1 reference catalog is in [LabCatalog.SDK.md](LabCatalog.SDK.md): 234 unique lab records and 6,170 level rows. These are separate provenance streams.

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

## Complete SDK lab catalog

The complete per-level SDK snapshot is maintained separately in [LabCatalog.SDK.md](LabCatalog.SDK.md). It contains **234 unique lab records and 6,170 level rows** from `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`. The SDK describes its catalog as hand-maintained data checked against a community Effective Paths sheet, not as a live game API. Treat its values as supporting reference data, not automatic proof of in-game behavior.

The 18 MyTower tables among the 25 selected tables below retain richer page-specific columns (including rendered coin totals, time, and gems) and their captured page inputs. Seven other tables are explicitly external cross-references. Do not overwrite MyTower snapshots with SDK cost/duration values. Tower Hub's current overview separately reports 230 labs / 6,037 levels, which differs from the SDK 0.14.1 count; preserve this as an unresolved cross-source discrepancy rather than selecting a winner.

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
- The SDK 0.14.1 catalog snapshot is fully transcribed in LabCatalog.SDK.md (234 records / 6,170 level rows). Exhaustive direct inspection of every individual MyTower lab route and its page-specific rendered columns remains separate work; the 25 MyTower page tables here are not presented as 234 direct MyTower inspections.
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

**Batch extraction count:** 35 level rows and 426 displayed table fields across seven distinct lab pages. Thunder Bot Linger Time is 20 levels; the other six pages are fully captured at their displayed maxima.


## Seven further complete lab tables — external cross-reference sources

**Provenance separation:** the next seven tables are not MyTower snapshots. They are transcribed from the named independent reference pages. The two Poison Swamp tables are generated from TheTowerSDK data and explicitly identify game data version v29.2.0; Tower Hub and Tower Companion tables retain their own source provenance. Do not merge these into a single versionless dataset or treat them as official in-game verification.

### Swamp Stun Chance — complete 30-level SDK-generated table

Source page identifies the data as generated from TheTowerSDK LAB_CATALOG and LAB_UNLOCKS, game data v29.2.0.

| Level | Value (%) | Research time | Coin cost |
|---:|---:|---:|---:|
| 1 | 7.5 | 19:59:00 | 250,000 |
| 2 | 10.0 | 23:21:00 | 285,000 |
| 3 | 12.5 | 26:53:00 | 496,980 |
| 4 | 15.0 | 30:54:00 | 1.45M |
| 5 | 17.5 | 35:49:00 | 4.23M |
| 6 | 20.0 | 42:06:00 | 10.5M |
| 7 | 22.5 | 50:17:00 | 22.58M |
| 8 | 25.0 | 60:58:00 | 43.47M |
| 9 | 27.5 | 74:49:00 | 76.88M |
| 10 | 30.0 | 92:31:00 | 127.31M |
| 11 | 32.5 | 114:49:00 | 200.03M |
| 12 | 35.0 | 142:30:00 | 301.12M |
| 13 | 37.5 | 176:23:00 | 437.55M |
| 14 | 40.0 | 217:21:00 | 617.11M |
| 15 | 42.5 | 266:18:00 | 848.51M |
| 16 | 45.0 | 324:09:00 | 1.14B |
| 17 | 47.5 | 391:54:00 | 1.51B |
| 18 | 50.0 | 470:32:00 | 1.95B |
| 19 | 52.5 | 561:06:00 | 2.50B |
| 20 | 55.0 | 664:40:00 | 3.15B |
| 21 | 57.5 | 782:19:00 | 3.93B |
| 22 | 60.0 | 915:12:00 | 4.85B |
| 23 | 62.5 | 1064:27:00 | 5.92B |
| 24 | 65.0 | 1231:16:00 | 7.17B |
| 25 | 67.5 | 1416:50:00 | 8.61B |
| 26 | 70.0 | 1622:25:00 | 10.26B |
| 27 | 72.5 | 1849:17:00 | 12.15B |
| 28 | 75.0 | 2098:41:00 | 14.29B |
| 29 | 77.5 | 2371:58:00 | 16.70B |
| 30 | 80.0 | 2670:28:00 | 19.42B |

Source: https://github-wiki-see.page/m/BeardedUnicorn/TheTowerSDK/wiki/Lab-Swamp-Stun-Chance

### Swamp Stun Time — complete 30-level SDK-generated table

Source page identifies the data as generated from TheTowerSDK LAB_CATALOG and LAB_UNLOCKS, game data v29.2.0.

| Level | Value (seconds) | Research time | Coin cost |
|---:|---:|---:|---:|
| 1 | 1.3 | 19:59:00 | 250,000 |
| 2 | 1.6 | 23:21:00 | 285,000 |
| 3 | 1.9 | 26:53:00 | 496,980 |
| 4 | 2.2 | 30:54:00 | 1.45M |
| 5 | 2.5 | 35:49:00 | 4.23M |
| 6 | 2.8 | 42:06:00 | 10.5M |
| 7 | 3.1 | 50:17:00 | 22.58M |
| 8 | 3.4 | 60:58:00 | 43.47M |
| 9 | 3.7 | 74:49:00 | 76.88M |
| 10 | 4.0 | 92:31:00 | 127.31M |
| 11 | 4.3 | 114:49:00 | 200.03M |
| 12 | 4.6 | 142:30:00 | 301.12M |
| 13 | 4.9 | 176:23:00 | 437.55M |
| 14 | 5.2 | 217:21:00 | 617.11M |
| 15 | 5.5 | 266:18:00 | 848.51M |
| 16 | 5.8 | 324:09:00 | 1.14B |
| 17 | 6.1 | 391:54:00 | 1.51B |
| 18 | 6.4 | 470:32:00 | 1.95B |
| 19 | 6.7 | 561:06:00 | 2.50B |
| 20 | 7.0 | 664:40:00 | 3.15B |
| 21 | 7.3 | 782:19:00 | 3.93B |
| 22 | 7.6 | 915:12:00 | 4.85B |
| 23 | 7.9 | 1064:27:00 | 5.92B |
| 24 | 8.2 | 1231:16:00 | 7.17B |
| 25 | 8.5 | 1416:50:00 | 8.61B |
| 26 | 8.8 | 1622:25:00 | 10.26B |
| 27 | 9.1 | 1849:17:00 | 12.15B |
| 28 | 9.4 | 2098:41:00 | 14.29B |
| 29 | 9.7 | 2371:58:00 | 16.70B |
| 30 | 10.0 | 2670:28:00 | 19.42B |

Source: https://github-wiki-see.page/m/BeardedUnicorn/TheTowerSDK/wiki/Lab-Swamp-Stun-Time

### Garlic Thorns — complete 10-level Tower Hub table

| Level | Value | Time | Coin cost |
|---:|---:|---:|---:|
| 1 | 0.5 | 1d 3h 13m | 4,500 |
| 2 | 1.0 | 1d 6h 5m | 7,100 |
| 3 | 1.5 | 1d 9h 49m | 13,300 |
| 4 | 2.0 | 1d 15h 0m | 26,700 |
| 5 | 2.5 | 1d 22h 6m | 50,900 |
| 6 | 3.0 | 2d 7h 33m | 89,500 |
| 7 | 3.5 | 2d 19h 46m | 146,100 |
| 8 | 4.0 | 3d 11h 5m | 224,300 |
| 9 | 4.5 | 4d 5h 54m | 327,700 |
| 10 | 5.0 | 5d 4h 33m | 459,900 |

Source: https://www.tower-hub.com/wiki/lab/lab-garlic-thorns

### First Perk Choice — complete 1-level Tower Hub table

| Level | Value | Time | Coin cost |
|---:|---|---|---:|
| 1 | Unlocked | 4d 15h 7m | 1.00B |

Source: https://www.tower-hub.com/wiki/system/perks

### Unlock Perks — complete 1-level Tower Hub table

| Level | Value | Time | Coin cost |
|---:|---|---|---:|
| 1 | Unlocked | 3d 11h 20m | 1.50M |

Source: https://www.tower-hub.com/wiki/system/perks

### Improve Trade-Off Perks — complete 10-level Tower Hub table

| Level | Value | Time | Coin cost |
|---:|---:|---:|---:|
| 1 | 1% | 1d 1h 0m | 600.00M |
| 2 | 2% | 1d 14h 54m | 700.03M |
| 3 | 3% | 2d 5h 1m | 801.181904M |
| 4 | 4% | 2d 19h 41m | 910.135936M |
| 5 | 5% | 3d 11h 25m | 1.05B |
| 6 | 6% | 4d 4h 50m | 1.25B |
| 7 | 7% | 5d 0h 38m | 1.60B |
| 8 | 8% | 5d 23h 40m | 2.20B |
| 9 | 9% | 7d 2h 47m | 3.23B |
| 10 | 10% | 8d 10h 58m | 4.92B |

Source: https://www.tower-hub.com/wiki/lab/perk-labs

### Cash Mastery — complete 9-level Tower Companion table

This reference table reports the mastery value and per-level coin list price. It does not provide research duration, so no duration column is inferred here.

| Lab level | Value | Coin cost |
|---:|---:|---:|
| 1 | 0.8% | 1.10q |
| 2 | 1.2% | 1.30q |
| 3 | 1.6% | 2.00q |
| 4 | 2.0% | 3.40q |
| 5 | 2.4% | 5.60q |
| 6 | 2.8% | 7.70q |
| 7 | 3.2% | 9.10q |
| 8 | 3.6% | 9.80q |
| 9 | 4.0% | 10.00q |

Source: https://towercompanion.info/game/masteries/cash-mastery/

**Batch extraction count:** 91 level rows across seven distinct lab tables. SDK-generated rows retain their v29.2.0 provenance; Tower Hub and Tower Companion rows are external cross-references and are not represented as MyTower data.


## 25-lab extraction milestone

This file now contains **25 distinct lab tables with all source-displayed levels transcribed**: 18 tables from MyTower indexed pages and 7 separately labelled external cross-reference tables (2 TheTowerSDK-generated pages at game data v29.2.0, 4 Tower Hub tables, and 1 Tower Companion table). These sources are intentionally not collapsed into one provenance class.

Coverage is table-complete for those 25 selected labs, not a claim that the full in-game lab catalogue has been exhausted. MyTower coin/time/gem columns are calculator snapshots; SDK-generated and community-reference tables use their own field sets and version/provenance. Where a source omits a field (for example Cash Mastery research duration), it remains omitted rather than inferred.
