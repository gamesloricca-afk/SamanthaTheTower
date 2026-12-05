# MyTower.app — Labs and Masteries

**Inspection date:** 2026-12-05  
**Coverage:** Lab page schema and selected ordinary/Mastery pages. Not a complete research index or full extraction of every lab's levels.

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
| /labs/Flame%20Bot%20-%20Burn%20Stack | Lab | 5 |
| /labs/Thunder%20Bot%20-%20Linger%20Time | Lab | 20 |
| /labs/Spotlight%20Coin%20Bonus | Lab | 20 |
| /labs/Energy%20Shield%20Extra%20Hit | Lab | 2 |
| /labs/More%20Round%20Stats | Lab | 1 |
| /labs/Berserker%20Mastery | Mastery | 9 |
| /labs/Energy%20Net%20Mastery | Mastery | 9 |
| /labs/Free%20Upgrades%20Mastery | Mastery | 9 |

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

These three indexed Mastery pages show the same visible coin/time/gem cost progression for levels 1–9 in the default snapshot: 1.10q, 1.30q, 2.00q, 3.40q, 5.60q, 7.70q, 9.10q, 9.80q, and 10.00q coins. Total shown: 50.00q coins, 1 year 197 days 12 hours, and 53,110 gems. This is the displayed snapshot, not a general Mastery cost formula.

Sources:
- https://mytower.app/labs/Berserker%20Mastery
- https://mytower.app/labs/Energy%20Net%20Mastery
- https://mytower.app/labs/Free%20Upgrades%20Mastery

## Interpretation and limits

- Lab Speed, relic bonus, lab discount, Gold Boxes, and speedup are independent page inputs and can change displayed duration/cost outputs.
- Do not compare gem totals across different snapshots unless their speedup and other inputs match.
- Do not infer a formula from a handful of level rows.
- Full lab catalogue, every mastery, every maximum level, and all complete level tables remain to be enumerated.
- Mastery pages are not interchangeable: the level values/effects are card-specific even when their cost tables look alike.
