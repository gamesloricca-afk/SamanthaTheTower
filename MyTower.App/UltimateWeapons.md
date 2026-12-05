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
## Further mechanics extraction from current Help article — 2026-12-05

The current indexed Help article was re-opened and the following distinct mechanics were recorded for cross-reference. They are MyTower's own explanatory statements, not independent confirmation of game-engine behavior.

| # | Finding | Exact scope / caveat |
|---:|---|---|
| 1 | Chain Lightning can trigger on a projectile hit even when that hit kills the enemy. | Trigger condition is a projectile hit, not survival of the target. |
| 2 | A Chain Lightning cast sends bolts to the nearest configured number of enemies with no range limit. | The initially hit enemy is not itself damaged unless Dimension Core is equipped. |
| 3 | Light Speed Shots groups hits on the same enemy within one frame. | At most one cast roll per enemy per frame, with grouped hit damage carried by the cast. |
| 4 | Smart Missiles begin on random headings, weave while searching, and home at three times their search speed after a target enters the search circle. | A missile explodes on touching any enemy, not only the selected target. |
| 5 | Smart Missiles can persist across waves and resume searching if their target dies before impact. | A missile that finds nothing disappears after 30 seconds plus Missile Despawn Time lab. |
| 6 | Smart Missile launches are capped at 150 missiles in flight. | Further launches are lost while the cap is reached. |
| 7 | Death Wave tagging follows each effect wave. | The Help text says enemies already certain to die to a projectile in flight are skipped. |
| 8 | Death Wave's wall uses a shared damage pool. | A surviving enemy consumes the remaining pool and ends the wall; the wall ignores armor. |
| 9 | A later Death Wave wall can add its pool to a currently live wall. | Enemies already hit by the live wall are not hit again. |
| 10 | Chrono Field Range changes more than the field circle. | Help says it also shifts the spawn ring, Tower/Wall size, Poison Swamp placement, and Inner Land Mine ring, but does not change Tower Range. |
| 11 | Chrono Field slow is halved for Saboteurs, Commanders, and Overcharge. | Enemies held in Black Hole are not slowed by Chrono Field. |
| 12 | Inner Land Mines persist in armed positions across waves. | Cooldown only rearms empty spots; a cooldown with all spots armed is wasted. |
| 13 | Golden Tower bonus applies to kill rewards during its active window. | It does not increase Coins/Wave, Cash/Wave, interest, or Fetch's coins. |
| 14 | Golden Combo counts only kills of enemies that spawned during the Golden Tower window. | Enemies already present when the window opens do not add to the combo. |
| 15 | Poison Swamp poison lasts for the enemy's remaining life. | Poison ticks continue after the enemy leaves the swamp or the swamp disappears. |
| 16 | Black Hole can catch Protectors, but not several named enemy classes. | Help lists Bosses, Vampires, Scatters, Rays, Saboteurs, Commanders, Overcharge, and certain enemies with active Ultimates as uncapturable. |
| 17 | Spotlight beams rotate at 2° per second. | Help describes a full revolution every three minutes and no beam range limit. |
| 18 | Spotlight's lit-angle check includes a Boss allowance. | The Help text says half the beam Angle plus 2°, with an additional 12° for Bosses. |
| 19 | Multiverse Nexus synchronizes Death Wave, Golden Tower, and Black Hole using the average cooldown of active members. | Rarity offsets are +20 s Epic, +10 s Legendary, +1 s Mythic, and −10 s Ancestral. |
| 20 | Turning a cooldown UW off resets its timer to full cooldown; turning it back on resumes from the frozen timer. | The article separately says Spotlight's beams continue rotating while switched off. |
| 21 | The Help article states a limit of 40 UW switches per run. | After the limit, a switch can still turn a weapon on but cannot turn one off. |
| 22 | A perk-granted UW does not receive its Plus. | Labs, substats, and Vault nodes still apply; the granted weapon's initial timer is not reset by the grant. |

Source: https://mytower.app/help/ultimate-weapons (indexed page rechecked 2026-12-05).

These rows are intentionally compact cross-reference records. More detailed descriptions and the original caveats remain in Help.md. Do not convert the Help statements into VERIFIED game claims without corroborating evidence.


## Unlock prices, stat assembly, and timer model — Help extraction

Source: https://mytower.app/help/ultimate-weapons (indexed page rechecked 2026-12-05). These are third-party Help statements, not independent game-engine verification.

### Unlock prices by owned-UW count

| Unlock order | UW unlock (stones) | UW Plus unlock (stones) |
|---:|---:|---:|
| 1 | 5 | 500 |
| 2 | 50 | 625 |
| 3 | 150 | 750 |
| 4 | 300 | 975 |
| 5 | 800 | 1,250 |
| 6 | 1,250 | 1,650 |
| 7 | 1,750 | 2,200 |
| 8 | 2,400 | 2,900 |
| 9 | 3,000 | 3,800 |

The sequence depends on how many weapons are already owned, not which weapon is selected. Each weapon has three ordinary stone-upgrade tracks; Plus has a separate level/cost table.

### Stat assembly order

MyTower Help defines this order for an upgraded stat:
1. Read the base table value at the selected level.
2. Add the applicable lab.
3. Apply the special pre-substat multipliers: Black Hole Size Vault node or Golden Tower Bonus perk, for those stats only.
4. Add Core module substats.
5. Apply Golden Tower Bonus Vault multiplier, for that stat only.
6. For damage stats, apply Ultimate Damage relics, Ultimate Damage Vault, weapon-specific damage Vault node, UW Dissonance boost, and applicable weapon damage perk.
7. Add flat perks such as Extra Smart Missiles, Death Wave Bonus Wave, Chrono Field Duration, or Black Hole Duration.
8. Clamp to the stated limit.

The page names three limits: Inner Land Mines cooldown ≥37 s, Chrono Field Slow % ≤90%, and Chain Lightning Chance % ≤100%. Its Golden Tower Bonus worked example reaches 47.38 from level-20 table value 21, lab +3.75, perk ×1.5, Core substats +8, and Vault ×1.05. Keep the example separate from general constants.

### Cooldown timing and special cases

- Cooldowns count in game time; overshoot is carried into the next cycle. The next activation is measured from the prior activation's start, not its end.
- A cooldown weapon fires on expiry even with no enemies present.
- Fresh-run timers normally begin at full cooldown. Since version 29.1, Chrono Field, Poison Swamp, Golden Tower, or Black Hole starts ready when cooldown is at or below duration; Death Wave does not, except with Multiverse Nexus. The readiness check excludes perks.
- Re-trigger behavior differs: Golden Tower/Black Hole queue; Chrono Field restarts duration; Poison Swamp overlaps; Death Wave queues effect waves; Smart Missiles/Inner Land Mines are instant.
- Galaxy Compressor removes 10/13/17/20 seconds from cooldown timers per Recovery Package by rarity; Poison Swamp is excluded.
- Tournament Ultimate Weapon Durations shortens Golden Tower, Black Hole, Chrono Field, and Poison Swamp, with floors of 15/15/5/2 seconds; duration is fixed at activation. Death Wave is not shortened.
- Resuming a saved run resumes active Black Hole, Golden Tower, Chrono Field, and an in-progress Death Wave volley.

Do not merge these timer rules into a single generic “all UWs behave the same” rule. Preserve weapon-specific queue/restart/overlap behavior and the stated version 29.1 boundary.
