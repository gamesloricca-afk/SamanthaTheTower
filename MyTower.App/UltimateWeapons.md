# MyTower.app — Ultimate Weapons

**Source theme:** UW unlocks, stone-cost tables, ordinary upgrades, Plus upgrades  
**Inspection date:** 2026-12-05  
**Coverage:** Unlock table plus two individual UW examples; not a complete nine-UW and UW+ table extraction.

## UW unlock order

MyTower's dedicated unlock table states that cost is positional: the price depends on how many UWs the player already owns, not on which weapon is selected from the draw.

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

The Help article also lists positional UW Plus unlock costs as 500, 625, 750, 975, 1,250, 1,650, 2,200, 2,900, and 3,800 stones. These are Help article statements; the separate Plus unlock table was not directly inspected in this pass.

## Individual UW upgrade page structure

The inspected individual UW pages expose:
- Upgrades / Plus tab
- Use current progress input
- Value mode
- Tier selector
- Apply relevant perks option
- Table / Graph display
- Expandable columns
- Separate per-level stats, stone costs, cumulative costs, and remaining totals

## Chrono Field — selected table snapshot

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

## Poison Swamp — selected table snapshot

| Level | Damage | Damage stones | Duration | Duration stones | Cooldown | Cooldown stones |
|---:|---:|---:|---:|---:|---:|---:|
| 0 | ×10 | — | 30s | — | 125s | — |
| 1 | ×11 | 5 | 35s | 10 | 120s | 8 |
| 2 | ×13 | 11 | 40s | 20 | 115s | 26 |
| 3 | ×16 | 17 | 45s | 35 | 110s | 44 |
| 4 | ×20 | 23 | 50s | 55 | 105s | 62 |
| 5 | ×26 | 29 | 55s | 100 | 100s | 80 |

Source: https://mytower.app/uws/Poison%20Swamp

## Coverage gaps

- Individual pages for all nine UWs not yet enumerated.
- Complete ordinary upgrade tables not yet extracted for any UW.
- Plus unlock and Plus upgrade tables not yet extracted.
- Tier/value mode differences and relevant perk effects need separate snapshots.
- Need to inspect whether table totals change with imported save/current progress and which values are static reference values.


## Mechanics reference — separate from upgrade tables

For weapon operation, damage order, cooldown behavior, synchronization, weapon switching, perk-granted UWs, UW perks, and Simulator testing, see [Help.md](Help.md), sourced from [MyTower Help — Ultimate Weapons](https://mytower.app/help/ultimate-weapons).

This file remains focused on unlock and upgrade table structure. The Help article supplies explanatory mechanics; its values and behavior statements are not independent verification of current game behavior. The nine individual UW tables and all Plus tables remain incomplete in this document.
